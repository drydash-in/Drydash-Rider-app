import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  StatusBar,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../../../context/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";
import {
  formatCallerIdDisplay,
  getMsg91CallConfigApi,
} from "@/services/api/callService";
import { router } from "expo-router";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const SUPPORT_EMAIL = "support@example.com";

export default function HelpDeskScreen() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [msg91Number, setMsg91Number] = useState<string | null>(null);
  const [loadingPhone, setLoadingPhone] = useState(false);

  const loadMsg91SupportNumber = useCallback(async () => {
    try {
      const cfg = await getMsg91CallConfigApi();
      const raw =
        cfg?.helplineNumber || (cfg?.callerId ? `+${cfg.callerId}` : null);
      if (raw) {
        setMsg91Number(raw);
      }
      return raw;
    } catch (error) {
      console.log("Unable to fetch MSG91 support number:", error);
      return null;
    }
  }, []);

  useEffect(() => {
    loadMsg91SupportNumber();
  }, [loadMsg91SupportNumber]);

  const styles = createStyles(theme);

  const helpTopics = [
    {
      id: "1",
      title: t.helpDesk.topics.tripShiftTitle,
      subtitle: t.helpDesk.topics.tripShiftSubtitle,
      icon: "bicycle-outline",
      color: "#2563EB",
      bg: "#2563EB15",
      route: "/(rider)/(tabs)/Help/(subtabs)/trip-shift",
    },
    {
      id: "2",
      title: t.helpDesk.topics.orderDeliveryTitle,
      subtitle: t.helpDesk.topics.orderDeliverySubtitle,
      icon: "cube-outline",
      color: "#0891B2",
      bg: "#0891B215",
      route: "/(rider)/(tabs)/Help/(subtabs)/order-delivery",
    },
    {
      id: "3",
      title: t.helpDesk.topics.paymentEarningsTitle,
      subtitle: t.helpDesk.topics.paymentEarningsSubtitle,
      icon: "wallet-outline",
      color: "#059669",
      bg: "#05966915",
      route: "/(rider)/(tabs)/Help/(subtabs)/payment-earnings",
    },
    {
      id: "4",
      title: t.helpDesk.topics.appTechnicalTitle,
      subtitle: t.helpDesk.topics.appTechnicalSubtitle,
      icon: "phone-portrait-outline",
      color: "#7C3AED",
      bg: "#7C3AED15",
      route: "/(rider)/(tabs)/Help/(subtabs)/app-technical",
    },
    {
      id: "5",
      title: t.helpDesk.topics.accountProfileTitle,
      subtitle: t.helpDesk.topics.accountProfileSubtitle,
      icon: "person-circle-outline",
      color: "#D97706",
      bg: "#D9770615",
      route: "/(rider)/(tabs)/profile",
    },
  ];

  const faqs = [
    {
      question: t.helpDesk.faqs.tripQuestion,
      answer: t.helpDesk.faqs.tripAnswer,
    },
    {
      question: t.helpDesk.faqs.ordersQuestion,
      answer: t.helpDesk.faqs.ordersAnswer,
    },
    {
      question: t.helpDesk.faqs.gpsQuestion,
      answer: t.helpDesk.faqs.gpsAnswer,
    },
    {
      question: t.helpDesk.faqs.paymentQuestion,
      answer: t.helpDesk.faqs.paymentAnswer,
    },
  ];

  const openPhone = async () => {
    if (loadingPhone) return;
    let targetNumber = msg91Number;

    if (!targetNumber) {
      setLoadingPhone(true);
      targetNumber = await loadMsg91SupportNumber();
      setLoadingPhone(false);
    }

    if (!targetNumber) {
      Alert.alert(
        t.helpDesk.helplineUnavailableTitle,
        t.helpDesk.helplineUnavailableMessage
      );
      return;
    }

    const cleanTel = targetNumber.replace(/\s+/g, "");
    try {
      await Linking.openURL(`tel:${cleanTel}`);
    } catch (error) {
      console.log("Unable to open dialer:", error);
      Alert.alert(
        t.helpDesk.dialerUnavailableTitle,
        t.helpDesk.dialerUnavailableMessage.replace(
          "{number}",
          formatCallerIdDisplay(targetNumber)
        )
      );
    }
  };

  const openEmail = async () => {
    try {
      await Linking.openURL(
        `mailto:${SUPPORT_EMAIL}?subject=Rider%20Support%20Request`
      );
    } catch (error) {
      console.log("Unable to open email:", error);
    }
  };

  const toggleFaq = (index: number) => {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );

    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={theme.background === "#FFF5F5" ? "dark-content" : "light-content"}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 25 + insets.bottom },
        ]}
      >
        {/* PAGE HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>{t.helpDesk.title}</Text>
            <Text style={styles.subHeading}>
              {t.helpDesk.subtitle}
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="headset"
              size={25}
              color={theme.primary}
            />
          </View>
        </View>

        {/* SUPPORT STATUS */}
        <View style={styles.supportBanner}>
          <View style={styles.supportIcon}>
            <Ionicons
              name="shield-checkmark"
              size={26}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.supportInfo}>
            <Text style={styles.supportTitle}>
              {t.helpDesk.needAssistance}
            </Text>
            <Text style={styles.supportSubtitle}>
              {t.helpDesk.supportReady}
            </Text>

            <View style={styles.statusRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>
                {t.helpDesk.supportAssistance}
              </Text>
            </View>
          </View>
        </View>

        {/* QUICK CONTACT */}
        <Text style={styles.sectionTitle}>{t.helpDesk.quickSupport}</Text>

        <View style={styles.contactRow}>
          <TouchableOpacity
            style={styles.contactCard}
            activeOpacity={0.8}
            onPress={openPhone}
            disabled={loadingPhone}
          >
            <View style={[styles.contactIcon, { backgroundColor: "#16A34A15" }]}>
              {loadingPhone ? (
                <ActivityIndicator size="small" color="#16A34A" />
              ) : (
                <Ionicons name="call" size={23} color="#16A34A" />
              )}
            </View>

            <Text style={styles.contactTitle}>{t.helpDesk.callSupport}</Text>
            <Text style={styles.contactSubtitle}>
              {loadingPhone
                ? t.helpDesk.loadingNumber
                : msg91Number
                ? formatCallerIdDisplay(msg91Number)
                : t.helpDesk.talkToTeam}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactCard}
            activeOpacity={0.8}
            onPress={openEmail}
          >
            <View style={[styles.contactIcon, { backgroundColor: "#2563EB15" }]}>
              <Ionicons name="mail" size={23} color="#2563EB" />
            </View>

            <Text style={styles.contactTitle}>{t.helpDesk.emailSupport}</Text>
            <Text style={styles.contactSubtitle}>{t.helpDesk.sendEmail}</Text>
          </TouchableOpacity>
        </View>

        {/* HELP TOPICS */}
        <Text style={styles.sectionTitle}>{t.helpDesk.browseTopics}</Text>

        <View style={styles.topicContainer}>
          {helpTopics.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.topicItem}
              activeOpacity={0.7}
              onPress={() => {
                console.log("Navigating to:", item.route);
                router.push(item.route as any);
              }}
            >
              <View
                style={[
                  styles.topicIcon,
                  { backgroundColor: item.bg },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={23}
                  color={item.color}
                />
              </View>

              <View style={styles.topicInfo}>
                <Text style={styles.topicTitle}>{item.title}</Text>
                <Text style={styles.topicSubtitle}>
                  {item.subtitle}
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

        {/* FAQ */}
        <Text style={styles.sectionTitle}>
          {t.helpDesk.faqTitle}
        </Text>

        <View style={styles.faqContainer}>
          {faqs.map((item, index) => {
            const isExpanded = expandedFaq === index;

            return (
              <TouchableOpacity
                key={index}
                style={styles.faqItem}
                activeOpacity={0.8}
                onPress={() => toggleFaq(index)}
              >
                <View style={styles.faqQuestionRow}>
                  <Text style={styles.faqQuestion}>
                    {item.question}
                  </Text>

                  <Ionicons
                    name={isExpanded ? "chevron-up" : "chevron-down"}
                    size={19}
                    color={theme.primary}
                  />
                </View>

                {isExpanded && (
                  <Text style={styles.faqAnswer}>
                    {item.answer}
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* BOTTOM CONTACT CARD */}
        <View style={styles.bottomCard}>
          <Ionicons
            name="chatbubbles-outline"
            size={30}
            color={theme.primary}
          />

          <Text style={styles.bottomTitle}>
            {t.helpDesk.stillNeedHelp}
          </Text>

          <Text style={styles.bottomSubtitle}>
            {t.helpDesk.contactFurther}
          </Text>

          <TouchableOpacity
            style={styles.supportButton}
            activeOpacity={0.85}
            onPress={openPhone}
            disabled={loadingPhone}
          >
            {loadingPhone ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Ionicons
                name="headset-outline"
                size={19}
                color="#FFFFFF"
              />
            )}

            <Text style={styles.supportButtonText}>
              {loadingPhone ? t.helpDesk.loadingNumber : t.helpDesk.contactSupport}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },

    scrollContent: {
      paddingHorizontal: 18,
      paddingTop: 18,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 22,
    },

    heading: {
      fontSize: 24,
      fontWeight: "800",
      color: theme.text,
    },

    subHeading: {
      fontSize: 13,
      color: theme.subText,
      marginTop: 4,
    },

    headerIcon: {
      width: 48,
      height: 48,
      borderRadius: 15,
      backgroundColor: theme.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },

    supportBanner: {
      backgroundColor: theme.primary,
      borderRadius: 17,
      padding: 17,
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 25,
    },

    supportIcon: {
      width: 48,
      height: 48,
      borderRadius: 15,
      backgroundColor: "#FFFFFF25",
      alignItems: "center",
      justifyContent: "center",
    },

    supportInfo: {
      flex: 1,
      marginLeft: 13,
    },

    supportTitle: {
      color: "#FFFFFF",
      fontSize: 17,
      fontWeight: "800",
    },

    supportSubtitle: {
      color: "#FFFFFFCC",
      fontSize: 11,
      marginTop: 4,
    },

    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 8,
      gap: 6,
    },

    onlineDot: {
      height: 7,
      width: 7,
      borderRadius: 10,
      backgroundColor: "#86EFAC",
    },

    onlineText: {
      color: "#FFFFFF",
      fontSize: 10,
      fontWeight: "600",
    },

    sectionTitle: {
      color: theme.text,
      fontSize: 16,
      fontWeight: "800",
      marginBottom: 13,
      marginTop: 5,
    },

    contactRow: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 25,
    },

    contactCard: {
      flex: 1,
      backgroundColor: theme.card,
      borderRadius: 14,
      padding: 14,
      borderWidth: 1,
      borderColor: theme.border,
    },

    contactIcon: {
      height: 42,
      width: 42,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 11,
    },

    contactTitle: {
      fontSize: 13,
      fontWeight: "800",
      color: theme.text,
    },

    contactSubtitle: {
      fontSize: 10,
      color: theme.subText,
      marginTop: 4,
    },

    topicContainer: {
      backgroundColor: theme.card,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border,
      paddingHorizontal: 13,
      marginBottom: 25,
    },

    topicItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 13,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },

    topicIcon: {
      width: 43,
      height: 43,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
    },

    topicInfo: {
      flex: 1,
      marginLeft: 12,
    },

    topicTitle: {
      fontSize: 13,
      fontWeight: "700",
      color: theme.text,
    },

    topicSubtitle: {
      fontSize: 10,
      color: theme.subText,
      marginTop: 4,
    },

    faqContainer: {
      backgroundColor: theme.card,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.border,
      paddingHorizontal: 14,
      marginBottom: 24,
    },

    faqItem: {
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },

    faqQuestionRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },

    faqQuestion: {
      flex: 1,
      fontSize: 12,
      fontWeight: "700",
      color: theme.text,
      lineHeight: 19,
    },

    faqAnswer: {
      fontSize: 11,
      lineHeight: 18,
      color: theme.subText,
      marginTop: 11,
      paddingRight: 15,
    },

    bottomCard: {
      backgroundColor: theme.card,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 20,
      alignItems: "center",
      marginBottom: 10,
    },

    bottomTitle: {
      color: theme.text,
      fontSize: 16,
      fontWeight: "800",
      marginTop: 10,
    },

    bottomSubtitle: {
      color: theme.subText,
      fontSize: 11,
      textAlign: "center",
      marginTop: 6,
      lineHeight: 17,
    },

    supportButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 25,
      borderRadius: 10,
      marginTop: 17,
      width: "100%",
    },

    supportButtonText: {
      color: "#FFFFFF",
      fontSize: 13,
      fontWeight: "800",
    },
  });


// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Linking,
//   StatusBar,
//   LayoutAnimation,
//   Platform,
//   UIManager,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useTheme } from "../../../../context/ThemeContext";
// import { router } from "expo-router";

// if (
//   Platform.OS === "android" &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

// const SUPPORT_PHONE = "18001234567";
// const SUPPORT_EMAIL = "support@example.com";

// const helpTopics = [
//     {
//       id: "1",
//       title: "Trip & Shift Issues",
//       subtitle: "Starting or ending your daily trip",
//       icon: "bicycle-outline",
//       color: "#2563EB",
//       bg: "#2563EB15",
//       route: "/(rider)/(tabs)/Help/(subtabs)/trip-shift",
//     },
//     {
//       id: "2",
//       title: "Order & Delivery Issues",
//       subtitle: "Problems with pickup or delivery",
//       icon: "cube-outline",
//       color: "#0891B2",
//       bg: "#0891B215",
//       route: "/(rider)/(tabs)/Help/(subtabs)/order-delivery",
//     },
//     {
//       id: "3",
//       title: "Payment & Earnings",
//       subtitle: "Payment, incentives and earnings",
//       icon: "wallet-outline",
//       color: "#059669",
//       bg: "#05966915",
//       route: "/(rider)/(tabs)/Help/(subtabs)/payment-earnings",
//     },
//     {
//       id: "4",
//       title: "App & Technical Issues",
//       subtitle: "App errors, GPS or tracking problems",
//       icon: "phone-portrait-outline",
//       color: "#7C3AED",
//       bg: "#7C3AED15",
//       route: "/(rider)/(tabs)/Help/(subtabs)/app-technical",
//     },
//     {
//       id: "5",
//       title: "Account & Profile",
//       subtitle: "Update your personal information",
//       icon: "person-circle-outline",
//       color: "#D97706",
//       bg: "#D9770615",
//       route: "/(rider)/(tabs)/profile",
//     },
//   ];

// const faqs = [
//   {
//     question: "What should I do if my trip is not starting?",
//     answer:
//       "Make sure your starting odometer reading is entered correctly and the required odometer photo is uploaded. Check your location permission and internet connection. If the issue continues, contact support.",
//   },
//   {
//     question: "What if I cannot see my assigned orders?",
//     answer:
//       "Check your internet connection and refresh the Tasks screen. If your assigned orders are still missing, contact the support team.",
//   },
//   {
//     question: "What should I do if GPS tracking stops?",
//     answer:
//       "Enable location permission, allow background location access, and ensure battery optimization is not restricting the app.",
//   },
//   {
//     question: "How can I report a payment issue?",
//     answer:
//       "Contact the support team with your rider details, relevant order information and payment details.",
//   },
// ];

// export default function HelpDeskScreen() {
//   const { theme } = useTheme();
//   const insets = useSafeAreaInsets();

//   const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

//   const styles = createStyles(theme);

//   const openPhone = async () => {
//     try {
//       await Linking.openURL(`tel:${SUPPORT_PHONE}`);
//     } catch (error) {
//       console.log("Unable to open dialer:", error);
//     }
//   };

//   const openEmail = async () => {
//     try {
//       await Linking.openURL(
//         `mailto:${SUPPORT_EMAIL}?subject=Rider%20Support%20Request`
//       );
//     } catch (error) {
//       console.log("Unable to open email:", error);
//     }
//   };

//   const toggleFaq = (index: number) => {
//     LayoutAnimation.configureNext(
//       LayoutAnimation.Presets.easeInEaseOut
//     );

//     setExpandedFaq(expandedFaq === index ? null : index);
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor={theme.background}
//         barStyle={theme.background === "#FFF5F5" ? "dark-content" : "light-content"}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: 25 + insets.bottom },
//         ]}
//       >
//         {/* PAGE HEADER */}
//         <View style={styles.header}>
//           <View>
//             <Text style={styles.heading}>Help Desk</Text>
//             <Text style={styles.subHeading}>
//               We're here to help you.
//             </Text>
//           </View>

//           <View style={styles.headerIcon}>
//             <Ionicons
//               name="headset"
//               size={25}
//               color={theme.primary}
//             />
//           </View>
//         </View>

//         {/* SUPPORT STATUS */}
//         <View style={styles.supportBanner}>
//           <View style={styles.supportIcon}>
//             <Ionicons
//               name="shield-checkmark"
//               size={26}
//               color="#FFFFFF"
//             />
//           </View>

//           <View style={styles.supportInfo}>
//             <Text style={styles.supportTitle}>
//               Need assistance?
//             </Text>
//             <Text style={styles.supportSubtitle}>
//               Our support team is ready to help you.
//             </Text>

//             <View style={styles.statusRow}>
//               <View style={styles.onlineDot} />
//               <Text style={styles.onlineText}>
//                 Support assistance
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* QUICK CONTACT */}
//         <Text style={styles.sectionTitle}>Quick Support</Text>

//         <View style={styles.contactRow}>
//           <TouchableOpacity
//             style={styles.contactCard}
//             activeOpacity={0.8}
//             onPress={openPhone}
//           >
//             <View style={[styles.contactIcon, { backgroundColor: "#16A34A15" }]}>
//               <Ionicons name="call" size={23} color="#16A34A" />
//             </View>

//             <Text style={styles.contactTitle}>Call Support</Text>
//             <Text style={styles.contactSubtitle}>Talk to our team</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.contactCard}
//             activeOpacity={0.8}
//             onPress={openEmail}
//           >
//             <View style={[styles.contactIcon, { backgroundColor: "#2563EB15" }]}>
//               <Ionicons name="mail" size={23} color="#2563EB" />
//             </View>

//             <Text style={styles.contactTitle}>Email Support</Text>
//             <Text style={styles.contactSubtitle}>Send us an email</Text>
//           </TouchableOpacity>
//         </View>

//         {/* HELP TOPICS */}
//         <Text style={styles.sectionTitle}>Browse Help Topics</Text>

//         {/* <View style={styles.topicContainer}>
//           {helpTopics.map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               style={styles.topicItem}
//               activeOpacity={0.7}
//               onPress={() => {
//                 // Add topic-specific navigation or support flow here.
//                 console.log("Selected help topic:", item.title);
//               }}
//             >
//               <View
//                 style={[
//                   styles.topicIcon,
//                   { backgroundColor: item.bg },
//                 ]}
//               >
//                 <Ionicons
//                   name={item.icon as any}
//                   size={23}
//                   color={item.color}
//                 />
//               </View>

//               <View style={styles.topicInfo}>
//                 <Text style={styles.topicTitle}>{item.title}</Text>
//                 <Text style={styles.topicSubtitle}>
//                   {item.subtitle}
//                 </Text>
//               </View>

//               <Ionicons
//                 name="chevron-forward"
//                 size={19}
//                 color={theme.muted}
//               />
//             </TouchableOpacity>
//           ))}
//         </View> */}

//         <View style={styles.topicContainer}>
//         {helpTopics.map((item) => (
//             <TouchableOpacity
//             key={item.id}
//             style={styles.topicItem}
//             activeOpacity={0.7}
//             onPress={() =>{
//                 console.log("Navigating to:", item.route);
//                 router.push(item.route as any)}
//             } 
//             >
//             <View
//                 style={[
//                 styles.topicIcon,
//                 { backgroundColor: item.bg },
//                 ]}
//             >
//                 <Ionicons
//                 name={item.icon as any}
//                 size={23}
//                 color={item.color}
//                 />
//             </View>

//             <View style={styles.topicInfo}>
//                 <Text style={styles.topicTitle}>{item.title}</Text>
//                 <Text style={styles.topicSubtitle}>
//                 {item.subtitle}
//                 </Text>
//             </View>

//             <Ionicons
//                 name="chevron-forward"
//                 size={19}
//                 color={theme.muted}
//             />
//             </TouchableOpacity>
//         ))}
//         </View>

//         {/* FAQ */}
//         <Text style={styles.sectionTitle}>
//           Frequently Asked Questions
//         </Text>

//         <View style={styles.faqContainer}>
//           {faqs.map((item, index) => {
//             const isExpanded = expandedFaq === index;

//             return (
//               <TouchableOpacity
//                 key={index}
//                 style={styles.faqItem}
//                 activeOpacity={0.8}
//                 onPress={() => toggleFaq(index)}
//               >
//                 <View style={styles.faqQuestionRow}>
//                   <Text style={styles.faqQuestion}>
//                     {item.question}
//                   </Text>

//                   <Ionicons
//                     name={isExpanded ? "chevron-up" : "chevron-down"}
//                     size={19}
//                     color={theme.primary}
//                   />
//                 </View>

//                 {isExpanded && (
//                   <Text style={styles.faqAnswer}>
//                     {item.answer}
//                   </Text>
//                 )}
//               </TouchableOpacity>
//             );
//           })}
//         </View>

//         {/* BOTTOM CONTACT CARD */}
//         <View style={styles.bottomCard}>
//           <Ionicons
//             name="chatbubbles-outline"
//             size={30}
//             color={theme.primary}
//           />

//           <Text style={styles.bottomTitle}>
//             Still need help?
//           </Text>

//           <Text style={styles.bottomSubtitle}>
//             Contact our support team for further assistance.
//           </Text>

//           <TouchableOpacity
//             style={styles.supportButton}
//             activeOpacity={0.85}
//             onPress={openPhone}
//           >
//             <Ionicons
//               name="headset-outline"
//               size={19}
//               color="#FFFFFF"
//             />

//             <Text style={styles.supportButtonText}>
//               Contact Support
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// const createStyles = (theme: any) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: theme.background,
//     },

//     scrollContent: {
//       paddingHorizontal: 18,
//       paddingTop: 18,
//     },

//     header: {
//       flexDirection: "row",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: 22,
//     },

//     heading: {
//       fontSize: 24,
//       fontWeight: "800",
//       color: theme.text,
//     },

//     subHeading: {
//       fontSize: 13,
//       color: theme.subText,
//       marginTop: 4,
//     },

//     headerIcon: {
//       width: 48,
//       height: 48,
//       borderRadius: 15,
//       backgroundColor: theme.primary + "15",
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     supportBanner: {
//       backgroundColor: theme.primary,
//       borderRadius: 17,
//       padding: 17,
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: 25,
//     },

//     supportIcon: {
//       width: 48,
//       height: 48,
//       borderRadius: 15,
//       backgroundColor: "#FFFFFF25",
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     supportInfo: {
//       flex: 1,
//       marginLeft: 13,
//     },

//     supportTitle: {
//       color: "#FFFFFF",
//       fontSize: 17,
//       fontWeight: "800",
//     },

//     supportSubtitle: {
//       color: "#FFFFFFCC",
//       fontSize: 11,
//       marginTop: 4,
//     },

//     statusRow: {
//       flexDirection: "row",
//       alignItems: "center",
//       marginTop: 8,
//       gap: 6,
//     },

//     onlineDot: {
//       height: 7,
//       width: 7,
//       borderRadius: 10,
//       backgroundColor: "#86EFAC",
//     },

//     onlineText: {
//       color: "#FFFFFF",
//       fontSize: 10,
//       fontWeight: "600",
//     },

//     sectionTitle: {
//       color: theme.text,
//       fontSize: 16,
//       fontWeight: "800",
//       marginBottom: 13,
//       marginTop: 5,
//     },

//     contactRow: {
//       flexDirection: "row",
//       gap: 12,
//       marginBottom: 25,
//     },

//     contactCard: {
//       flex: 1,
//       backgroundColor: theme.card,
//       borderRadius: 14,
//       padding: 14,
//       borderWidth: 1,
//       borderColor: theme.border,
//     },

//     contactIcon: {
//       height: 42,
//       width: 42,
//       borderRadius: 12,
//       alignItems: "center",
//       justifyContent: "center",
//       marginBottom: 11,
//     },

//     contactTitle: {
//       fontSize: 13,
//       fontWeight: "800",
//       color: theme.text,
//     },

//     contactSubtitle: {
//       fontSize: 10,
//       color: theme.subText,
//       marginTop: 4,
//     },

//     topicContainer: {
//       backgroundColor: theme.card,
//       borderRadius: 15,
//       borderWidth: 1,
//       borderColor: theme.border,
//       paddingHorizontal: 13,
//       marginBottom: 25,
//     },

//     topicItem: {
//       flexDirection: "row",
//       alignItems: "center",
//       paddingVertical: 13,
//       borderBottomWidth: 1,
//       borderBottomColor: theme.border,
//     },

//     topicIcon: {
//       width: 43,
//       height: 43,
//       borderRadius: 12,
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     topicInfo: {
//       flex: 1,
//       marginLeft: 12,
//     },

//     topicTitle: {
//       fontSize: 13,
//       fontWeight: "700",
//       color: theme.text,
//     },

//     topicSubtitle: {
//       fontSize: 10,
//       color: theme.subText,
//       marginTop: 4,
//     },

//     faqContainer: {
//       backgroundColor: theme.card,
//       borderRadius: 15,
//       borderWidth: 1,
//       borderColor: theme.border,
//       paddingHorizontal: 14,
//       marginBottom: 24,
//     },

//     faqItem: {
//       paddingVertical: 15,
//       borderBottomWidth: 1,
//       borderBottomColor: theme.border,
//     },

//     faqQuestionRow: {
//       flexDirection: "row",
//       alignItems: "center",
//       justifyContent: "space-between",
//       gap: 10,
//     },

//     faqQuestion: {
//       flex: 1,
//       fontSize: 12,
//       fontWeight: "700",
//       color: theme.text,
//       lineHeight: 19,
//     },

//     faqAnswer: {
//       fontSize: 11,
//       lineHeight: 18,
//       color: theme.subText,
//       marginTop: 11,
//       paddingRight: 15,
//     },

//     bottomCard: {
//       backgroundColor: theme.card,
//       borderRadius: 17,
//       borderWidth: 1,
//       borderColor: theme.border,
//       padding: 20,
//       alignItems: "center",
//       marginBottom: 10,
//     },

//     bottomTitle: {
//       color: theme.text,
//       fontSize: 16,
//       fontWeight: "800",
//       marginTop: 10,
//     },

//     bottomSubtitle: {
//       color: theme.subText,
//       fontSize: 11,
//       textAlign: "center",
//       marginTop: 6,
//       lineHeight: 17,
//     },

//     supportButton: {
//       flexDirection: "row",
//       alignItems: "center",
//       justifyContent: "center",
//       gap: 8,
//       backgroundColor: theme.primary,
//       paddingVertical: 12,
//       paddingHorizontal: 25,
//       borderRadius: 10,
//       marginTop: 17,
//       width: "100%",
//     },

//     supportButtonText: {
//       color: "#FFFFFF",
//       fontSize: 13,
//       fontWeight: "800",
//     },
//   });