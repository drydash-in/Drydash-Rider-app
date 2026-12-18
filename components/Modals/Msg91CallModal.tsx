import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import moment from "moment";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/useAuth";
import { socket } from "@/services/socket";
import {
  CallStatus,
  connectRiderCallApi,
  formatCallerIdDisplay,
  getCallStatusApi,
  getMsg91CallConfigApi,
  getTaskCallHistoryApi,
  Msg91CallConfig,
  normalizeTenDigitPhone,
  RiderCallLog,
  RiderCallTarget,
  TERMINAL_CALL_STATUSES,
} from "@/services/api/callService";

const RIDER_CALL_PHONE_KEY = "DRYDASH_RIDER_CALL_PHONE";

const STATUS_META: Record<
  CallStatus,
  { label: string; bg: string; fg: string; hint: string }
> = {
  initiated: {
    label: "Initiating Call",
    bg: "#DBEAFE",
    fg: "#1D4ED8",
    hint: "Sending request to MSG91...",
  },
  queued: {
    label: "Dialing Your Phone",
    bg: "#FEF3C7",
    fg: "#B45309",
    hint: "MSG91 is calling your phone now. Pick up the incoming call to connect with the customer.",
  },
  ringing: {
    label: "Ringing",
    bg: "#FEF3C7",
    fg: "#B45309",
    hint: "Phone is ringing. Stay on the line to bridge with the customer.",
  },
  in_progress: {
    label: "Connected",
    bg: "#DCFCE7",
    fg: "#15803D",
    hint: "You are connected with the customer via MSG91.",
  },
  completed: {
    label: "Completed",
    bg: "#DCFCE7",
    fg: "#15803D",
    hint: "Call ended and logged.",
  },
  busy: {
    label: "Busy",
    bg: "#FEF3C7",
    fg: "#B45309",
    hint: "Line was busy. Tap Call Again to retry.",
  },
  no_answer: {
    label: "No Answer",
    bg: "#FEF3C7",
    fg: "#B45309",
    hint: "Call was not answered. You can try again.",
  },
  failed: {
    label: "Failed",
    bg: "#FEE2E2",
    fg: "#B91C1C",
    hint: "MSG91 could not connect the call.",
  },
  cancelled: {
    label: "Cancelled",
    bg: "#F1F5F9",
    fg: "#475569",
    hint: "Call was cancelled.",
  },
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

  const [riderPhone, setRiderPhone] = useState("");
  const [editingPhone, setEditingPhone] = useState(false);
  const [callConfig, setCallConfig] = useState<Msg91CallConfig | null>(null);
  const [configLoading, setConfigLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [activeCall, setActiveCall] = useState<RiderCallLog | null>(null);
  const [history, setHistory] = useState<RiderCallLog[]>([]);
  const [errorMsg, setErrorMsg] = useState("");

  const hasAutoTriggeredRef = useRef(false);

  const triggerMsg91Call = useCallback(
    async (phoneOverride?: string) => {
      if (!target) return;
      const cleanRider = normalizeTenDigitPhone(
        phoneOverride ?? riderPhone ?? user?.phone
      );

      if (!cleanRider || cleanRider.length !== 10) {
        setEditingPhone(true);
        setErrorMsg(
          "Enter your valid 10-digit mobile number so MSG91 can call you first."
        );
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
          customerName: target.customerName || "Customer",
          customerPhone: target.customerPhone || "",
          riderId: user?._id || null,
          riderEmail: user?.email || "",
          riderName: user?.name || "Rider",
          riderPhone: cleanRider,
          note: target.note || "",
        });

        if (res?.call) {
          setActiveCall(res.call);
          setHistory((prev) => [
            res.call!,
            ...prev.filter((c) => c.callId !== res.call!.callId),
          ]);
        }
        if (!res?.success) {
          setErrorMsg(res?.message || "Could not start MSG91 call.");
        }
      } catch (err: any) {
        const data = err?.response?.data;
        if (data?.call) {
          setActiveCall(data.call);
        }
        setErrorMsg(
          data?.message ||
            err?.message ||
            "Failed to initiate MSG91 call. Please try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
    [target, riderPhone, user?._id, user?.email, user?.name, user?.phone]
  );

  // Hydrate config, saved phone, and call history when modal opens
  useEffect(() => {
    if (!visible || !target) {
      hasAutoTriggeredRef.current = false;
      return;
    }

    let cancelled = false;
    setErrorMsg("");
    setActiveCall(null);
    setEditingPhone(false);

    const init = async () => {
      setConfigLoading(true);
      try {
        const savedPhone = await AsyncStorage.getItem(RIDER_CALL_PHONE_KEY);
        const initialPhone = normalizeTenDigitPhone(savedPhone || user?.phone);
        if (!cancelled) {
          setRiderPhone(initialPhone);
        }

        const [cfgRes, histRes] = await Promise.all([
          getMsg91CallConfigApi().catch(() => null),
          getTaskCallHistoryApi({
            pickupId: target.pickupId || null,
            orderId: target.orderId || null,
            orderCode: target.orderCode || null,
            customerPhone: target.customerPhone || null,
            limit: 4,
          }).catch(() => null),
        ]);

        if (cancelled) return;
        if (cfgRes) setCallConfig(cfgRes);
        if (histRes?.calls) setHistory(histRes.calls);

        if (cfgRes && !cfgRes.configured) {
          setErrorMsg(
            `MSG91 Voice is not configured on backend (${(cfgRes.missingEnv || []).join(", ") || "missing config"}).`
          );
          return;
        }

        if (
          !hasAutoTriggeredRef.current &&
          initialPhone &&
          initialPhone.length === 10
        ) {
          hasAutoTriggeredRef.current = true;
          await triggerMsg91Call(initialPhone);
        } else if (!initialPhone || initialPhone.length !== 10) {
          setEditingPhone(true);
        }
      } finally {
        if (!cancelled) setConfigLoading(false);
      }
    };

    init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, target?.pickupId, target?.orderId, target?.customerPhone]);

  // Listen to Socket.IO real-time call status updates
  useEffect(() => {
    if (!visible) return;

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
      setHistory((prev) =>
        prev.map((c) =>
          c.callId === payload.callId
            ? {
                ...c,
                status: payload.status || c.status,
                msg91: { ...(c.msg91 || {}), ...(payload.msg91 || {}) },
              }
            : c
        )
      );
    };

    socket.on("riderCallStatusUpdated", handleStatusUpdate);
    socket.on("adminCallStatusUpdated", handleStatusUpdate);

    return () => {
      socket.off("riderCallStatusUpdated", handleStatusUpdate);
      socket.off("adminCallStatusUpdated", handleStatusUpdate);
    };
  }, [visible]);

  // Poll active call status until terminal state
  useEffect(() => {
    if (!visible || !activeCall?.callId) return;
    if (TERMINAL_CALL_STATUSES.includes(activeCall.status)) return;

    const timer = setInterval(async () => {
      try {
        const res = await getCallStatusApi(activeCall.callId);
        if (res?.call) {
          setActiveCall(res.call);
          if (TERMINAL_CALL_STATUSES.includes(res.call.status)) {
            setHistory((prev) => [
              res.call,
              ...prev.filter((c) => c.callId !== res.call.callId),
            ]);
          }
        }
      } catch {
        // ignore transient poll error
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [visible, activeCall?.callId, activeCall?.status]);

  if (!visible || !target) return null;

  const isCallInFlight =
    submitting ||
    (Boolean(activeCall) &&
      !TERMINAL_CALL_STATUSES.includes(activeCall!.status));

  const statusMeta = activeCall
    ? STATUS_META[activeCall.status] || {
        label: activeCall.status,
        bg: "#F1F5F9",
        fg: "#334155",
        hint: "Processing call...",
      }
    : null;

  const maskedCustomerDisplay = (() => {
    const clean = normalizeTenDigitPhone(target.customerPhone);
    if (!clean || clean.length < 4) return "Protected via MSG91";
    return `+91 ••••••${clean.slice(-4)}`;
  })();

  const callerIdDisplay = formatCallerIdDisplay(
    activeCall?.callerId || callConfig?.callerId
  );

  const handleDirectFallback = () => {
    const raw = target.customerPhone;
    if (!raw) return;
    Linking.openURL(`tel:${raw}`);
  };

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
          {/* Header */}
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
                <Ionicons name="call" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>
                  MSG91 Masked Call
                </Text>
                <Text style={[styles.headerSub, { color: theme.subText }]}>
                  {target.taskType === "pickup"
                    ? "Pickup Task"
                    : target.taskType === "delivery"
                    ? "Delivery Task"
                    : "Customer Task"}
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

          <ScrollView
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}
          >
            {/* Customer & Virtual Caller ID Info */}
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
                    CUSTOMER
                  </Text>
                  <Text style={[styles.infoValue, { color: theme.text }]}>
                    {target.customerName || "Customer"}
                  </Text>
                  <Text style={[styles.infoMuted, { color: theme.subText }]}>
                    {maskedCustomerDisplay}
                  </Text>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text style={[styles.infoLabel, { color: theme.subText }]}>
                    MSG91 NUMBER
                  </Text>
                  <Text style={[styles.callerIdText, { color: theme.primary }]}>
                    {callerIdDisplay}
                  </Text>
                </View>
              </View>
            </View>

            {/* Rider Phone Row */}
            <View
              style={[
                styles.riderCard,
                {
                  backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
                  borderColor: theme.border,
                },
              ]}
            >
              <View style={styles.riderHeaderRow}>
                <Text style={[styles.infoLabel, { color: theme.subText }]}>
                  YOUR RECEIVING PHONE
                </Text>
                {!editingPhone && !submitting && (
                  <TouchableOpacity onPress={() => setEditingPhone(true)}>
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "700",
                        color: theme.primary,
                      }}
                    >
                      Change
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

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
                    placeholder="10-digit mobile number"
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
                <Text style={[styles.riderPhoneText, { color: theme.text }]}>
                  {riderPhone ? `+91 ${riderPhone}` : "Not set"}
                </Text>
              )}

              <Text style={[styles.howText, { color: theme.subText }]}>
                MSG91 calls your phone first from {callerIdDisplay}. When you
                answer, it connects you to the customer without sharing your
                personal number.
              </Text>
            </View>

            {/* Live Call Status Box */}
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
                        ? "Checking MSG91..."
                        : submitting
                        ? "Connecting to MSG91..."
                        : statusMeta?.label || "Call Status"}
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
                      </Text>
                    </View>
                  )}
                </View>

                {!configLoading && (
                  <Text style={[styles.statusHint, { color: theme.subText }]}>
                    {submitting
                      ? "Sending Click-to-Call request. Keep your phone ready to receive an incoming call."
                      : activeCall?.msg91?.failureReason || statusMeta?.hint}
                  </Text>
                )}

                {activeCall && (
                  <View style={styles.metaFooter}>
                    <Text style={[styles.metaChip, { color: theme.subText }]}>
                      ID: {activeCall.callId}
                    </Text>
                    {(activeCall.msg91?.durationSec || 0) > 0 && (
                      <Text style={[styles.metaChip, { color: theme.subText }]}>
                        Duration: {activeCall.msg91?.durationSec}s
                      </Text>
                    )}
                  </View>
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
            <View style={styles.actionsContainer}>
              {(!isCallInFlight || editingPhone) && (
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
                    {activeCall ? "Call Again via MSG91" : "Call via MSG91"}
                  </Text>
                </TouchableOpacity>
              )}

              {Boolean(errorMsg) && Boolean(target.customerPhone) && (
                <TouchableOpacity
                  style={[
                    styles.secondaryBtn,
                    { borderColor: theme.border, backgroundColor: theme.background },
                  ]}
                  onPress={handleDirectFallback}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name="phone-portrait-outline"
                    size={16}
                    color={theme.text}
                  />
                  <Text style={[styles.secondaryBtnText, { color: theme.text }]}>
                    Fallback: Direct Phone Call
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Recent Call History for this task */}
            {history.length > 0 && (
              <View style={styles.historyWrap}>
                <Text style={[styles.historyTitle, { color: theme.subText }]}>
                  RECENT CALLS FOR THIS TASK
                </Text>
                {history.slice(0, 3).map((item) => {
                  const meta = STATUS_META[item.status] || STATUS_META.initiated;
                  return (
                    <View
                      key={item.callId}
                      style={[
                        styles.historyRow,
                        { borderColor: theme.border },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[styles.historyId, { color: theme.text }]}
                        >
                          {item.callId}
                        </Text>
                        <Text
                          style={[
                            styles.historyTime,
                            { color: theme.subText },
                          ]}
                        >
                          {item.createdAt
                            ? moment(item.createdAt).format("DD MMM, hh:mm A")
                            : ""}
                          {(item.msg91?.durationSec || 0) > 0
                            ? ` • ${item.msg91?.durationSec}s`
                            : ""}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: meta.bg },
                        ]}
                      >
                        <Text
                          style={[styles.statusBadgeText, { color: meta.fg }]}
                        >
                          {meta.label}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: "88%",
    overflow: "hidden",
    paddingBottom: Platform.OS === "ios" ? 24 : 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  headerSub: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: "600",
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    padding: 18,
    gap: 14,
  },
  infoCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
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
    letterSpacing: 0.6,
    marginBottom: 4,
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
  riderCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  riderHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  riderPhoneText: {
    fontSize: 15,
    fontWeight: "800",
  },
  phoneInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  prefixText: {
    fontSize: 15,
    fontWeight: "800",
  },
  phoneInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    fontWeight: "700",
  },
  howText: {
    fontSize: 12,
    lineHeight: 17,
  },
  statusCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 8,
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
    fontSize: 14,
    fontWeight: "800",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "800",
  },
  statusHint: {
    fontSize: 12,
    lineHeight: 18,
  },
  metaFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  metaChip: {
    fontSize: 11,
    fontWeight: "600",
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  errorText: {
    flex: 1,
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 17,
  },
  actionsContainer: {
    gap: 10,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
  historyWrap: {
    gap: 8,
    marginTop: 4,
  },
  historyTitle: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  historyId: {
    fontSize: 12,
    fontWeight: "700",
  },
  historyTime: {
    fontSize: 11,
    marginTop: 2,
  },
});
