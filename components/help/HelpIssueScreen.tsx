
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { useTheme } from "../../context/ThemeContext";
import { useInAppAlert } from "@/hooks/useInAppAlert";
import { useTranslation } from "@/hooks/useTranslation";

export type HelpIssue = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  causes: string[];
  steps: string[];
};

type Props = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  issues: HelpIssue[];
};

export default function HelpIssueScreen({
  title,
  subtitle,
  icon,
  issues,
}: Props) {
  const { theme } = useTheme();
  const { language } = useTranslation();

  const isHindi = language === "hi";

  const [selectedIssue, setSelectedIssue] = useState<HelpIssue | null>(null);

  const { showAlert, AlertComponent } = useInAppAlert();

  // Create styles using the current theme.
  const styles = createStyles(theme);

  // Navigate back to the issue list or previous screen.
  const handleBack = () => {
    if (selectedIssue) {
      setSelectedIssue(null);
    } else {
      router.back();
    }
  };

  // Show the localized contact support alert.
  const handleContactSupport = () => {
    showAlert({
      title: isHindi ? "सपोर्ट से संपर्क करें" : "Contact Support",
      message: isHindi
        ? "हमारी टीम से संपर्क करने के लिए कृपया Help Desk पर वापस जाएं और Call Support या Email Support विकल्प का उपयोग करें।"
        : "Please return to the Help Desk and use the Call Support or Email Support options to contact our team.",
      variant: "info",
      buttons: [
        {
          text: isHindi ? "रद्द करें" : "Cancel",
          style: "cancel",
        },
        {
          text: isHindi ? "Help Desk खोलें" : "Open Help Desk",
          style: "primary",
          onPress: () =>
            router.replace("/(rider)/(tabs)/Help/" as any),
        },
      ],
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color={theme.text} />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.heading}>
              {selectedIssue ? selectedIssue.title : title}
            </Text>

            <Text style={styles.subHeading}>
              {selectedIssue
                ? isHindi
                  ? "अपनी समस्या का समाधान करने के लिए नीचे दिए गए स्टेप्स को फॉलो करें।"
                  : "Follow the steps below to resolve your issue."
                : subtitle}
            </Text>
          </View>
        </View>

        {/* CATEGORY BANNER */}
        {!selectedIssue && (
          <View style={styles.banner}>
            <View style={styles.bannerIcon}>
              <Ionicons name={icon} size={27} color="#FFFFFF" />
            </View>

            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>
                {isHindi ? "हम आपकी कैसे मदद कर सकते हैं?" : "How can we help?"}
              </Text>

              <Text style={styles.bannerSubtitle}>
                {isHindi
                  ? "समाधान जानने के लिए नीचे दी गई समस्या चुनें।"
                  : "Select an issue below to find possible solutions."}
              </Text>
            </View>
          </View>
        )}

        {/* ISSUE LIST */}
        {!selectedIssue ? (
          <View style={styles.issueContainer}>
            <Text style={styles.sectionTitle}>
              {isHindi ? "अपनी समस्या चुनें" : "Select Your Issue"}
            </Text>

            {issues.map((issue, index) => (
              <TouchableOpacity
                key={issue.id}
                style={[
                  styles.issueItem,
                  index === issues.length - 1 && styles.lastIssue,
                ]}
                activeOpacity={0.75}
                onPress={() => setSelectedIssue(issue)}
              >
                <View style={styles.issueIcon}>
                  <Ionicons
                    name={issue.icon}
                    size={22}
                    color={theme.primary}
                  />
                </View>

                <View style={styles.issueInfo}>
                  <Text style={styles.issueTitle}>{issue.title}</Text>

                  <Text style={styles.issueDescription}>
                    {issue.description}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={theme.muted}
                />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <>
            {/* ISSUE DESCRIPTION */}
            <View style={styles.detailCard}>
              <View style={styles.detailHeading}>
                <View style={styles.detailIcon}>
                  <Ionicons
                    name={selectedIssue.icon}
                    size={25}
                    color={theme.primary}
                  />
                </View>

                <Text style={styles.detailTitle}>
                  {selectedIssue.title}
                </Text>
              </View>

              <Text style={styles.detailDescription}>
                {selectedIssue.description}
              </Text>
            </View>

            {/* POSSIBLE CAUSES */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>
                <Ionicons
                  name="alert-circle-outline"
                  size={18}
                  color="#D97706"
                />{" "}
                {isHindi ? "संभावित कारण" : "Possible Causes"}
              </Text>

              {selectedIssue.causes.map((cause, index) => (
                <View key={index} style={styles.bulletRow}>
                  <View style={styles.bullet} />
                  <Text style={styles.bulletText}>{cause}</Text>
                </View>
              ))}
            </View>

            {/* TROUBLESHOOTING STEPS */}
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#16A34A"
                />{" "}
                {isHindi ? "समस्या का समाधान कैसे करें" : "How to Resolve"}
              </Text>

              {selectedIssue.steps.map((step, index) => (
                <View key={index} style={styles.stepRow}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>
                      {index + 1}
                    </Text>
                  </View>

                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* SUPPORT CARD */}
        <View style={styles.supportCard}>
          <Ionicons
            name="headset-outline"
            size={28}
            color={theme.primary}
          />

          <Text style={styles.supportTitle}>
            {isHindi ? "अभी भी समस्या आ रही है?" : "Still facing the issue?"}
          </Text>

          <Text style={styles.supportDescription}>
            {isHindi
              ? "अगर इन स्टेप्स से आपकी समस्या हल नहीं होती है, तो हमारी सपोर्ट टीम से संपर्क करें।"
              : "Contact our support team if these steps do not solve your problem."}
          </Text>

          <TouchableOpacity
            style={styles.supportButton}
            activeOpacity={0.8}
            onPress={handleContactSupport}
          >
            <Ionicons
              name="chatbubbles-outline"
              size={18}
              color="#FFFFFF"
            />

            <Text style={styles.supportButtonText}>
              {isHindi ? "सपोर्ट से संपर्क करें" : "Contact Support"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* CUSTOM ALERT */}
      <AlertComponent />
    </View>
  );
}

// Styles for the Help Issue screen.
const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContent: {
      padding: 18,
      paddingBottom: 30,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 22,
      gap: 12,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.border,
      alignItems: "center",
      justifyContent: "center",
    },
    headerText: {
      flex: 1,
    },
    heading: {
      fontSize: 20,
      fontWeight: "800",
      color: theme.text,
    },
    subHeading: {
      fontSize: 11,
      color: theme.subText,
      marginTop: 4,
    },
    banner: {
      backgroundColor: theme.primary,
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 24,
    },
    bannerIcon: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: "#FFFFFF25",
      alignItems: "center",
      justifyContent: "center",
    },
    bannerContent: {
      flex: 1,
      marginLeft: 13,
    },
    bannerTitle: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "800",
    },
    bannerSubtitle: {
      color: "#FFFFFFCC",
      fontSize: 11,
      marginTop: 5,
      lineHeight: 16,
    },
    issueContainer: {
      backgroundColor: theme.card,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border,
      paddingHorizontal: 13,
      paddingTop: 15,
      marginBottom: 22,
    },
    sectionTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: theme.text,
      marginBottom: 14,
    },
    issueItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      gap: 11,
    },
    lastIssue: {
      borderBottomWidth: 0,
    },
    issueIcon: {
      width: 42,
      height: 42,
      borderRadius: 12,
      backgroundColor: theme.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    issueInfo: {
      flex: 1,
    },
    issueTitle: {
      fontSize: 13,
      fontWeight: "700",
      color: theme.text,
    },
    issueDescription: {
      fontSize: 10,
      color: theme.subText,
      marginTop: 4,
      lineHeight: 15,
    },
    detailCard: {
      backgroundColor: theme.card,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      marginBottom: 16,
    },
    detailHeading: {
      flexDirection: "row",
      alignItems: "center",
      gap: 11,
    },
    detailIcon: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: theme.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    detailTitle: {
      flex: 1,
      fontSize: 15,
      fontWeight: "800",
      color: theme.text,
    },
    detailDescription: {
      color: theme.subText,
      fontSize: 12,
      lineHeight: 19,
      marginTop: 13,
    },
    sectionCard: {
      backgroundColor: theme.card,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 16,
      marginBottom: 16,
    },
    bulletRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginTop: 11,
      gap: 10,
    },
    bullet: {
      width: 7,
      height: 7,
      borderRadius: 5,
      backgroundColor: theme.primary,
      marginTop: 5,
    },
    bulletText: {
      flex: 1,
      fontSize: 12,
      color: theme.subText,
      lineHeight: 19,
    },
    stepRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginTop: 13,
      gap: 11,
    },
    stepNumber: {
      width: 25,
      height: 25,
      borderRadius: 8,
      backgroundColor: theme.primary + "18",
      alignItems: "center",
      justifyContent: "center",
    },
    stepNumberText: {
      fontSize: 11,
      fontWeight: "800",
      color: theme.primary,
    },
    stepText: {
      flex: 1,
      fontSize: 12,
      color: theme.text,
      lineHeight: 19,
    },
    supportCard: {
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 19,
      alignItems: "center",
      marginTop: 5,
    },
    supportTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: theme.text,
      marginTop: 10,
    },
    supportDescription: {
      fontSize: 11,
      color: theme.subText,
      textAlign: "center",
      lineHeight: 17,
      marginTop: 6,
    },
    supportButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 10,
      marginTop: 16,
      width: "100%",
    },
    supportButtonText: {
      color: "#FFFFFF",
      fontSize: 13,
      fontWeight: "800",
    },
  });