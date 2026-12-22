import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { socket } from "@/services/socket";
import {
  CallStatus,
  connectRiderCallApi,
  formatCallerIdDisplay,
  getCallStatusApi,
  getMsg91CallConfigApi,
  Msg91CallConfig,
  normalizeTenDigitPhone,
  RiderCallLog,
  RiderCallTarget,
  TERMINAL_CALL_STATUSES,
} from "@/services/api/callService";

const RIDER_CALL_PHONE_KEY = "DRYDASH_RIDER_CALL_PHONE";

const STATUS_COLORS: Record<CallStatus, { bg: string; fg: string }> = {
  initiated: { bg: "#DBEAFE", fg: "#1D4ED8" },
  queued: { bg: "#FEF3C7", fg: "#B45309" },
  ringing: { bg: "#FEF3C7", fg: "#B45309" },
  in_progress: { bg: "#DCFCE7", fg: "#15803D" },
  completed: { bg: "#DCFCE7", fg: "#15803D" },
  busy: { bg: "#FEF3C7", fg: "#B45309" },
  no_answer: { bg: "#FEF3C7", fg: "#B45309" },
  failed: { bg: "#FEE2E2", fg: "#B91C1C" },
  cancelled: { bg: "#F1F5F9", fg: "#475569" },
};

interface Msg91CallModalProps {
  visible: boolean;
  onClose: () => void;
  target: RiderCallTarget | null;
}

export default function Msg91CallModal({
  visible,
  onClose,
  target,
}: Msg91CallModalProps) {
  const { theme, isDark } = useTheme();
  const { user } = useAuth();
  const { t } = useTranslation();
  const c = t.msg91Call;

  const [confirmed, setConfirmed] = useState(false);
  const [riderPhone, setRiderPhone] = useState("");
  const [editingPhone, setEditingPhone] = useState(false);
  const [callConfig, setCallConfig] = useState<Msg91CallConfig | null>(null);
  const [configLoading, setConfigLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeCall, setActiveCall] = useState<RiderCallLog | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const getStatusMeta = useCallback(
    (status: CallStatus) => {
      const colors = STATUS_COLORS[status] || {
        bg: "#F1F5F9",
        fg: "#334155",
      };
      const localized = c.statuses[status];
      return {
        label: localized?.label || status,
        hint: localized?.hint || c.processingCall,
        bg: colors.bg,
        fg: colors.fg,
      };
    },
    [c]
  );

  const triggerMsg91Call = useCallback(
    async (phoneOverride?: string) => {
      if (!target) return;
      const cleanRider = normalizeTenDigitPhone(
        phoneOverride ?? riderPhone ?? user?.phone
      );

      if (!cleanRider || cleanRider.length !== 10) {
        setEditingPhone(true);
        setErrorMsg(c.invalidRiderPhoneError);
        return;
      }

      setErrorMsg("");
      setEditingPhone(false);
      setSubmitting(true);

      try {
        await AsyncStorage.setItem(RIDER_CALL_PHONE_KEY, cleanRider);
        const res = await connectRiderCallApi({
          taskType: target.taskType || "general",
          pickupId: target.pickupId || null,
          orderId: target.orderId || null,
          orderCode: target.orderCode || null,
          customerName: target.customerName || c.customerFallback,
          customerPhone: target.customerPhone || "",
          riderId: user?._id || null,
          riderEmail: user?.email || "",
          riderName: user?.name || "Rider",
          riderPhone: cleanRider,
          note: target.note || "",
        });

        if (res?.call) {
          setActiveCall(res.call);
        }
        if (!res?.success) {
          setErrorMsg(res?.message || c.couldNotStartError);
        }
      } catch (err: any) {
        const data = err?.response?.data;
        if (data?.call) {
          setActiveCall(data.call);
        }
        setErrorMsg(data?.message || err?.message || c.failedInitiateError);
      } finally {
        setSubmitting(false);
      }
    },
    [target, riderPhone, user?._id, user?.email, user?.name, user?.phone, c]
  );

  // Reset state whenever modal opens/closes
  useEffect(() => {
    if (!visible) {
      setConfirmed(false);
      setErrorMsg("");
      setActiveCall(null);
      setEditingPhone(false);
      setSubmitting(false);
      setConfigLoading(false);
    }
  }, [visible]);

  // Once rider confirms, load config + initiate MSG91 call
  useEffect(() => {
    if (!visible || !confirmed || !target) return;

    let cancelled = false;
    setErrorMsg("");
    setActiveCall(null);
    setEditingPhone(false);

    const startCallFlow = async () => {
      setConfigLoading(true);
      try {
        const [savedPhone, cfgRes] = await Promise.all([
          AsyncStorage.getItem(RIDER_CALL_PHONE_KEY),
          getMsg91CallConfigApi().catch(() => null),
        ]);

        if (cancelled) return;

        const initialPhone = normalizeTenDigitPhone(savedPhone || user?.phone);
        setRiderPhone(initialPhone);
        if (cfgRes) setCallConfig(cfgRes);

        if (cfgRes && !cfgRes.configured) {
          const details =
            (cfgRes.missingEnv || []).join(", ") || "missing config";
          setErrorMsg(c.missingConfigError.replace("{details}", details));
          return;
        }

        if (initialPhone && initialPhone.length === 10) {
          await triggerMsg91Call(initialPhone);
        } else {
          setEditingPhone(true);
        }
      } finally {
        if (!cancelled) setConfigLoading(false);
      }
    };

    startCallFlow();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, confirmed]);

  // Listen to Socket.IO real-time call status updates
  useEffect(() => {
    if (!visible || !confirmed) return;

    const handleStatusUpdate = (payload: any) => {
      if (!payload?.callId) return;
      setActiveCall((prev) => {
        if (!prev || prev.callId !== payload.callId) return prev;
        return {
          ...prev,
          status: payload.status || prev.status,
          msg91: { ...(prev.msg91 || {}), ...(payload.msg91 || {}) },
        };
      });
    };

    socket.on("riderCallStatusUpdated", handleStatusUpdate);
    socket.on("adminCallStatusUpdated", handleStatusUpdate);

    return () => {
      socket.off("riderCallStatusUpdated", handleStatusUpdate);
      socket.off("adminCallStatusUpdated", handleStatusUpdate);
    };
  }, [visible, confirmed]);

  // Poll active call status until terminal state
  useEffect(() => {
    if (!visible || !confirmed || !activeCall?.callId) return;
    if (TERMINAL_CALL_STATUSES.includes(activeCall.status)) return;

    const timer = setInterval(async () => {
      try {
        const res = await getCallStatusApi(activeCall.callId);
        if (res?.call) {
          setActiveCall(res.call);
        }
      } catch {
        // ignore transient poll error
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [visible, confirmed, activeCall?.callId, activeCall?.status]);

  if (!visible || !target) return null;

  const isCallInFlight =
    submitting ||
    (Boolean(activeCall) &&
      !TERMINAL_CALL_STATUSES.includes(activeCall!.status));

  const statusMeta = activeCall ? getStatusMeta(activeCall.status) : null;

  const maskedCustomerDisplay = (() => {
    const clean = normalizeTenDigitPhone(target.customerPhone);
    if (!clean || clean.length < 4) return c.protectedViaMsg91;
    return `+91 ••••••${clean.slice(-4)}`;
  })();

  const rawCallerId = activeCall?.callerId || callConfig?.callerId;
  const callerIdDisplay = rawCallerId
    ? formatCallerIdDisplay(rawCallerId)
    : c.defaultCallerName;

  const taskSubtitle =
    target.taskType === "pickup"
      ? c.pickupTask
      : target.taskType === "delivery"
      ? c.deliveryTask
      : c.customerTask;

  const handleDirectFallback = () => {
    const raw = target.customerPhone;
    if (!raw) return;
    Linking.openURL(`tel:${raw}`);
  };

  // Step 1: Confirmation Modal before connecting call
  if (!confirmed) {
    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={onClose}
      >
        <Pressable style={styles.confirmOverlay} onPress={onClose}>
          <Pressable
            style={[
              styles.confirmCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.confirmHeader}>
              <View
                style={[
                  styles.confirmIcon,
                  { backgroundColor: theme.primarySoft },
                ]}
              >
                <Ionicons name="call" size={20} color={theme.primary} />
              </View>
              <Text style={[styles.confirmTitle, { color: theme.text }]}>
                {c.confirmPromptTitle}
              </Text>
            </View>

            <Text style={[styles.confirmMessage, { color: theme.subText }]}>
              {c.confirmPromptMessage.replace(
                "{customer}",
                target.customerName || c.customerFallback
              )}
            </Text>

            <View style={styles.confirmActions}>
              <TouchableOpacity
                style={[
                  styles.confirmCancelBtn,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.background,
                  },
                ]}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <Text style={[styles.confirmCancelText, { color: theme.text }]}>
                  {c.cancel}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.confirmCallBtn,
                  { backgroundColor: theme.primary },
                ]}
                onPress={() => setConfirmed(true)}
                activeOpacity={0.85}
              >
                <Ionicons name="call-outline" size={16} color="#FFFFFF" />
                <Text style={styles.confirmCallText}>{c.callViaMsg91}</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    );
  }

  // Step 2: Compact MSG91 Masked Call Modal (only relevant data)
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[
            styles.sheet,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Compact Header */}
          <View
            style={[
              styles.header,
              {
                borderBottomColor: theme.border,
                backgroundColor: isDark ? "#0F172A" : theme.primarySoft,
              },
            ]}
          >
            <View style={styles.headerLeft}>
              <View
                style={[styles.headerIcon, { backgroundColor: theme.primary }]}
              >
                <Ionicons name="call" size={16} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>
                  {c.title}
                </Text>
                <Text style={[styles.headerSub, { color: theme.subText }]}>
                  {taskSubtitle}
                  {target.orderCode ? ` • ${target.orderCode}` : ""}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              hitSlop={8}
            >
              <Ionicons name="close" size={22} color={theme.subText} />
            </TouchableOpacity>
          </View>

          <View style={styles.body}>
            {/* Relevant Call Info: Customer, MSG91 Number, Your Phone */}
            <View
              style={[
                styles.infoCard,
                {
                  backgroundColor: isDark ? "#1E293B" : "#F8FAFC",
                  borderColor: theme.border,
                },
              ]}
            >
              <View style={styles.infoRow}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.infoLabel, { color: theme.subText }]}>
                    {c.customerLabel}
                  </Text>
                  <Text style={[styles.infoValue, { color: theme.text }]}>
                    {target.customerName || c.customerFallback}
                  </Text>
                  <Text style={[styles.infoMuted, { color: theme.subText }]}>
                    {maskedCustomerDisplay}
                  </Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={[styles.infoLabel, { color: theme.subText }]}>
                    {c.msg91NumberLabel}
                  </Text>
                  <Text style={[styles.callerIdText, { color: theme.primary }]}>
                    {callerIdDisplay}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.divider,
                  { backgroundColor: theme.border },
                ]}
              />

              <View style={styles.riderInlineRow}>
                <Text style={[styles.infoLabel, { color: theme.subText, marginBottom: 0 }]}>
                  {c.yourReceivingPhoneLabel}:
                </Text>

                {editingPhone ? (
                  <View style={styles.phoneInputRow}>
                    <Text style={[styles.prefixText, { color: theme.text }]}>
                      +91
                    </Text>
                    <TextInput
                      value={riderPhone}
                      onChangeText={(txt) =>
                        setRiderPhone(txt.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder={c.phonePlaceholder}
                      placeholderTextColor={theme.subText}
                      keyboardType="phone-pad"
                      maxLength={10}
                      style={[
                        styles.phoneInput,
                        {
                          color: theme.text,
                          borderColor: theme.border,
                          backgroundColor: theme.background,
                        },
                      ]}
                    />
                  </View>
                ) : (
                  <View style={styles.riderInlineRight}>
                    <Text style={[styles.riderPhoneText, { color: theme.text }]}>
                      {riderPhone ? `+91 ${riderPhone}` : c.notSet}
                    </Text>
                    {!isCallInFlight && (
                      <TouchableOpacity onPress={() => setEditingPhone(true)}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontWeight: "700",
                            color: theme.primary,
                          }}
                        >
                          {c.change}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            </View>

            {/* Live Call Status */}
            {(configLoading || submitting || activeCall) && (
              <View
                style={[
                  styles.statusCard,
                  {
                    backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={styles.statusTopRow}>
                  <View style={styles.statusLeft}>
                    {(configLoading || isCallInFlight) && (
                      <ActivityIndicator size="small" color={theme.primary} />
                    )}
                    <Text style={[styles.statusHeading, { color: theme.text }]}>
                      {configLoading
                        ? c.checkingMsg91
                        : submitting
                        ? c.connectingMsg91
                        : statusMeta?.label}
                    </Text>
                  </View>

                  {statusMeta && !submitting && (
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: statusMeta.bg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusBadgeText,
                          { color: statusMeta.fg },
                        ]}
                      >
                        {statusMeta.label}
                        {(activeCall?.msg91?.durationSec || 0) > 0
                          ? ` • ${activeCall?.msg91?.durationSec}${c.durationUnit}`
                          : ""}
                      </Text>
                    </View>
                  )}
                </View>

                {!configLoading && (
                  <Text style={[styles.statusHint, { color: theme.subText }]}>
                    {submitting
                      ? c.connectingHint
                      : activeCall?.msg91?.failureReason || statusMeta?.hint}
                  </Text>
                )}
              </View>
            )}

            {/* Error Alert */}
            {Boolean(errorMsg) && (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={18} color="#DC2626" />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}

            {/* Action Buttons */}
            {(!isCallInFlight || editingPhone) && (
              <View style={styles.actionsContainer}>
                <TouchableOpacity
                  style={[
                    styles.primaryBtn,
                    {
                      backgroundColor: submitting ? "#94A3B8" : theme.primary,
                    },
                  ]}
                  onPress={() => triggerMsg91Call()}
                  disabled={submitting || configLoading}
                  activeOpacity={0.85}
                >
                  <Ionicons name="call-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.primaryBtnText}>
                    {activeCall ? c.callAgainViaMsg91 : c.callViaMsg91}
                  </Text>
                </TouchableOpacity>

                {Boolean(errorMsg) && Boolean(target.customerPhone) && (
                  <TouchableOpacity
                    style={[
                      styles.secondaryBtn,
                      {
                        borderColor: theme.border,
                        backgroundColor: theme.background,
                      },
                    ]}
                    onPress={handleDirectFallback}
                    activeOpacity={0.8}
                  >
                    <Ionicons
                      name="phone-portrait-outline"
                      size={16}
                      color={theme.text}
                    />
                    <Text
                      style={[styles.secondaryBtnText, { color: theme.text }]}
                    >
                      {c.fallbackDirectCall}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // Step 1: Confirmation Modal
  confirmOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  confirmCard: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  confirmHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  confirmIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmTitle: {
    fontSize: 17,
    fontWeight: "800",
  },
  confirmMessage: {
    fontSize: 14,
    lineHeight: 20,
  },
  confirmActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  confirmCancelBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  confirmCancelText: {
    fontSize: 14,
    fontWeight: "700",
  },
  confirmCallBtn: {
    flex: 1.3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
  },
  confirmCallText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  // Step 2: Compact MSG91 Call Sheet
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderBottomWidth: 0,
    overflow: "hidden",
    paddingBottom: Platform.OS === "ios" ? 26 : 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  headerIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "800",
  },
  headerSub: {
    fontSize: 12,
    marginTop: 1,
    fontWeight: "600",
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    padding: 16,
    gap: 12,
  },
  infoCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "800",
  },
  infoMuted: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: "600",
  },
  callerIdText: {
    fontSize: 13,
    fontWeight: "800",
  },
  divider: {
    height: 1,
  },
  riderInlineRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  riderInlineRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  riderPhoneText: {
    fontSize: 13,
    fontWeight: "800",
  },
  phoneInputRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    justifyContent: "flex-end",
  },
  prefixText: {
    fontSize: 13,
    fontWeight: "800",
  },
  phoneInput: {
    minWidth: 130,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 13,
    fontWeight: "700",
  },
  statusCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 6,
  },
  statusTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  statusHeading: {
    fontSize: 13,
    fontWeight: "800",
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  statusHint: {
    fontSize: 12,
    lineHeight: 17,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  errorText: {
    flex: 1,
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 17,
  },
  actionsContainer: {
    gap: 8,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
