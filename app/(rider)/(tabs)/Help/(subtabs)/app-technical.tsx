

import HelpIssueScreen, {
  HelpIssue,
} from "../../../../../components/help/HelpIssueScreen";

const issues: HelpIssue[] = [
  {
    id: "gps",
    title: "GPS / Location Not Working",
    description: "The application cannot detect or update your current location.",
    icon: "location-outline",
    causes: [
      "Location permission is disabled.",
      "Precise location access is unavailable.",
      "GPS signal is weak.",
      "Location services are turned off.",
    ],
    steps: [
      "Open your phone settings.",
      "Go to Apps and select the rider application.",
      "Enable location permission and allow precise location access.",
      "Turn on your phone's location services.",
      "Reopen the application and check your location.",
    ],
  },
  {
    id: "tracking",
    title: "Background Tracking Stopped",
    description: "Your location tracking stops when the application runs in the background.",
    icon: "navigate-outline",
    causes: [
      "Background location permission is disabled.",
      "Battery optimization is restricting the application.",
      "The application was force-stopped.",
      "Background activity is restricted.",
    ],
    steps: [
      "Enable background location permission.",
      "Allow the application to run in the background.",
      "Check battery optimization settings for the application.",
      "Avoid force-stopping the application during an active trip.",
      "Restart the application and check tracking again.",
    ],
  },
  {
    id: "internet",
    title: "Internet / Network Problem",
    description: "The application is not loading or connecting to the server.",
    icon: "wifi-outline",
    causes: [
      "Mobile data or Wi-Fi is disabled.",
      "Network signal is weak.",
      "The connection is unstable.",
      "A temporary server issue may be occurring.",
    ],
    steps: [
      "Check your mobile data or Wi-Fi connection.",
      "Toggle Airplane Mode off and on.",
      "Try opening another application to verify connectivity.",
      "Close and reopen the rider application.",
      "Try again after a short interval if the issue continues.",
    ],
  },
  {
    id: "camera",
    title: "Camera Not Working",
    description: "The application cannot open your camera.",
    icon: "camera-outline",
    causes: [
      "Camera permission is disabled.",
      "Another application is using the camera.",
      "The camera application is temporarily unresponsive.",
    ],
    steps: [
      "Open your phone settings.",
      "Find the rider application in App Permissions.",
      "Enable camera permission.",
      "Close other applications that may be using the camera.",
      "Reopen the rider application and try again.",
    ],
  },
  {
    id: "upload",
    title: "Photo Upload Failed",
    description: "Your captured photo is not uploading successfully.",
    icon: "cloud-upload-outline",
    causes: [
      "Internet connection is unstable.",
      "Photo file is too large.",
      "Storage permission is restricted.",
      "The upload request has timed out.",
    ],
    steps: [
      "Check your internet connection.",
      "Make sure the photo is clear and captured successfully.",
      "Check available phone storage.",
      "Try uploading the photo again.",
      "Avoid closing the application while the upload is in progress.",
    ],
  },
  {
    id: "app-crash",
    title: "App Crashing / Not Responding",
    description: "The application closes unexpectedly or becomes unresponsive.",
    icon: "alert-circle-outline",
    causes: [
      "The application encountered a temporary error.",
      "Your device has insufficient available memory.",
      "The application version may be outdated.",
    ],
    steps: [
      "Close and reopen the application.",
      "Restart your phone if the problem continues.",
      "Check whether an application update is available.",
      "Make sure your phone has sufficient free storage.",
      "Contact support if the application continues crashing.",
    ],
  },
  {
    id: "login",
    title: "Login / OTP Problem",
    description: "You are unable to log in or receive your verification OTP.",
    icon: "lock-closed-outline",
    causes: [
      "The registered mobile number is incorrect.",
      "Network coverage is poor.",
      "OTP delivery is delayed.",
      "Too many OTP requests were made in a short period.",
    ],
    steps: [
      "Verify your registered mobile number.",
      "Check your mobile network connection.",
      "Wait briefly before requesting another OTP.",
      "Enter the latest OTP received.",
      "Contact support if you still cannot log in.",
    ],
  },
];

export default function AppTechnicalScreen() {
  return (
    <HelpIssueScreen
      title="App & Technical Issues"
      subtitle="Get help with app errors, GPS and tracking."
      icon="phone-portrait-outline"
      issues={issues}
    />
  );
}


// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   StatusBar,
//   LayoutAnimation,
//   Platform,
//   UIManager,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";
// import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useTheme } from "../../../../../context/ThemeContext";

// if (
//   Platform.OS === "android" &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

// const technicalIssues = [
//   {
//     id: "gps",
//     title: "GPS / Location Not Working",
//     description: "Your current location is not updating correctly.",
//     icon: "location-outline",
//     color: "#2563EB",
//     bg: "#2563EB15",
//     causes: [
//       "Location permission is disabled.",
//       "Precise location access is turned off.",
//       "GPS signal is weak.",
//       "Battery optimization is restricting background location.",
//     ],
//     steps: [
//       "Open your phone Settings.",
//       "Go to Apps and select Drydash Rider.",
//       "Open Permissions and select Location.",
//       "Allow location access and enable precise location.",
//       "If background tracking is required, allow background location access.",
//       "Return to the app and check your location again.",
//     ],
//   },
//   {
//     id: "tracking",
//     title: "Background Tracking Stopped",
//     description: "Your location is not being shared while the app is minimized.",
//     icon: "navigate-outline",
//     color: "#0891B2",
//     bg: "#0891B215",
//     causes: [
//       "Background location permission is disabled.",
//       "Battery saver is restricting the app.",
//       "The tracking service was stopped.",
//       "Internet connectivity is unstable.",
//     ],
//     steps: [
//       "Enable location permission for Drydash Rider.",
//       "Allow background location access if requested.",
//       "Open phone Settings and find Battery settings.",
//       "Remove battery restrictions for Drydash Rider where supported.",
//       "Keep mobile data or Wi-Fi enabled.",
//       "Open the app and restart tracking from the Dashboard.",
//     ],
//   },
//   {
//     id: "internet",
//     title: "Internet / Network Problem",
//     description: "The app is unable to connect to the server.",
//     icon: "wifi-outline",
//     color: "#059669",
//     bg: "#05966915",
//     causes: [
//       "Mobile data or Wi-Fi is disconnected.",
//       "Network signal is weak.",
//       "Data restrictions are enabled.",
//       "The server is temporarily unavailable.",
//     ],
//     steps: [
//       "Check your mobile data or Wi-Fi connection.",
//       "Try opening another application to verify internet access.",
//       "Turn Airplane Mode on and off.",
//       "Check whether Drydash Rider has permission to use mobile data.",
//       "Close and reopen the application.",
//       "If the issue continues, contact support.",
//     ],
//   },
//   {
//     id: "camera",
//     title: "Camera Not Working",
//     description: "Unable to capture an odometer or delivery photo.",
//     icon: "camera-outline",
//     color: "#D97706",
//     bg: "#D9770615",
//     causes: [
//       "Camera permission is disabled.",
//       "Another app is using the camera.",
//       "The camera service is temporarily unavailable.",
//     ],
//     steps: [
//       "Open phone Settings.",
//       "Go to Apps and select Drydash Rider.",
//       "Open Permissions and allow Camera access.",
//       "Close other apps that might be using the camera.",
//       "Reopen Drydash Rider and try capturing the photo.",
//     ],
//   },
//   {
//     id: "upload",
//     title: "Photo Upload Failed",
//     description: "Your captured image is not uploading successfully.",
//     icon: "cloud-upload-outline",
//     color: "#7C3AED",
//     bg: "#7C3AED15",
//     causes: [
//       "Internet connection is unstable.",
//       "Image file is too large.",
//       "Upload request timed out.",
//       "The server is temporarily unavailable.",
//     ],
//     steps: [
//       "Check your internet connection.",
//       "Make sure the photo was captured successfully.",
//       "Avoid closing the app while uploading.",
//       "Retry the upload.",
//       "If it continues failing, contact support with the error details.",
//     ],
//   },
//   {
//     id: "app-crash",
//     title: "App Crashing / Not Responding",
//     description: "The application closes unexpectedly or freezes.",
//     icon: "alert-circle-outline",
//     color: "#DC2626",
//     bg: "#DC262615",
//     causes: [
//       "Temporary application issue.",
//       "Insufficient available device memory.",
//       "An outdated app version.",
//       "Device software compatibility issue.",
//     ],
//     steps: [
//       "Close Drydash Rider completely.",
//       "Open the application again.",
//       "Restart your phone if the problem continues.",
//       "Check whether an app update is available.",
//       "Contact support if the application keeps crashing.",
//     ],
//   },
//   {
//     id: "login",
//     title: "Login / OTP Problem",
//     description: "Unable to log in or verify your mobile number.",
//     icon: "lock-closed-outline",
//     color: "#9333EA",
//     bg: "#9333EA15",
//     causes: [
//       "Incorrect mobile number.",
//       "OTP delivery delay.",
//       "Poor internet connectivity.",
//       "Expired OTP.",
//     ],
//     steps: [
//       "Verify your registered mobile number.",
//       "Check your mobile network.",
//       "Wait for the OTP to arrive.",
//       "Request a new OTP if the previous one expires.",
//       "Enter the latest OTP and try again.",
//     ],
//   },
// ];

// export default function AppTechnicalScreen() {
//   const { theme } = useTheme();
//   const insets = useSafeAreaInsets();

//   const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

//   const styles = createStyles(theme);

//   const activeIssue = technicalIssues.find(
//     (item) => item.id === selectedIssue
//   );

//   const handleIssuePress = (id: string) => {
//     LayoutAnimation.configureNext(
//       LayoutAnimation.Presets.easeInEaseOut
//     );

//     setSelectedIssue(selectedIssue === id ? null : id);
//   };

//   const handleBack = () => {
//     if (selectedIssue) {
//       setSelectedIssue(null);
//     } else {
//       router.back();
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor={theme.background}
//         barStyle="dark-content"
//       />

//       {/* HEADER */}
//       <View
//         style={[
//           styles.header,
//           { paddingTop: Math.max(insets.top, 8) + 8 },
//         ]}
//       >
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={handleBack}
//           activeOpacity={0.7}
//         >
//           <Ionicons
//             name="arrow-back"
//             size={22}
//             color={theme.text}
//           />
//         </TouchableOpacity>

//         <View style={styles.headerInfo}>
//           <Text style={styles.headerTitle}>
//             App & Technical Issues
//           </Text>
//           <Text style={styles.headerSubtitle}>
//             Troubleshoot app-related problems
//           </Text>
//         </View>
//       </View>

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: 30 + insets.bottom },
//         ]}
//       >
//         {!activeIssue ? (
//           <>
//             {/* INTRO BANNER */}
//             <View style={styles.banner}>
//               <View style={styles.bannerIcon}>
//                 <Ionicons
//                   name="phone-portrait-outline"
//                   size={29}
//                   color="#FFFFFF"
//                 />
//               </View>

//               <View style={styles.bannerInfo}>
//                 <Text style={styles.bannerTitle}>
//                   Having technical trouble?
//                 </Text>
//                 <Text style={styles.bannerSubtitle}>
//                   Select your problem below and follow the
//                   instructions to resolve it.
//                 </Text>
//               </View>
//             </View>

//             {/* ISSUE COUNT */}
//             <View style={styles.sectionHeader}>
//               <Text style={styles.sectionTitle}>
//                 Common Technical Issues
//               </Text>
//               <Text style={styles.issueCount}>
//                 {technicalIssues.length} Issues
//               </Text>
//             </View>

//             {/* ISSUE LIST */}
//             {technicalIssues.map((item) => (
//               <TouchableOpacity
//                 key={item.id}
//                 style={styles.issueCard}
//                 activeOpacity={0.75}
//                 onPress={() => handleIssuePress(item.id)}
//               >
//                 <View
//                   style={[
//                     styles.issueIcon,
//                     { backgroundColor: item.bg },
//                   ]}
//                 >
//                   <Ionicons
//                     name={item.icon as any}
//                     size={23}
//                     color={item.color}
//                   />
//                 </View>

//                 <View style={styles.issueInfo}>
//                   <Text style={styles.issueTitle}>
//                     {item.title}
//                   </Text>
//                   <Text style={styles.issueDescription}>
//                     {item.description}
//                   </Text>
//                 </View>

//                 <Ionicons
//                   name="chevron-forward"
//                   size={19}
//                   color={theme.muted}
//                 />
//               </TouchableOpacity>
//             ))}

//             {/* SUPPORT FOOTER */}
//             <View style={styles.supportCard}>
//               <Ionicons
//                 name="headset-outline"
//                 size={27}
//                 color={theme.primary}
//               />

//               <Text style={styles.supportTitle}>
//                 Still facing an issue?
//               </Text>

//               <Text style={styles.supportDescription}>
//                 Our support team can help you resolve technical
//                 problems.
//               </Text>

//               <TouchableOpacity
//                 style={styles.supportButton}
//                 onPress={() => router.push("/(rider)/(tabs)/help")}
//                 activeOpacity={0.8}
//               >
//                 <Text style={styles.supportButtonText}>
//                   Visit Help Desk
//                 </Text>
//                 <Ionicons
//                   name="arrow-forward"
//                   size={17}
//                   color="#FFFFFF"
//                 />
//               </TouchableOpacity>
//             </View>
//           </>
//         ) : (
//           <>
//             {/* SELECTED ISSUE DETAILS */}
//             <View style={styles.detailBanner}>
//               <View
//                 style={[
//                   styles.detailIcon,
//                   { backgroundColor: activeIssue.bg },
//                 ]}
//               >
//                 <Ionicons
//                   name={activeIssue.icon as any}
//                   size={29}
//                   color={activeIssue.color}
//                 />
//               </View>

//               <Text style={styles.detailTitle}>
//                 {activeIssue.title}
//               </Text>

//               <Text style={styles.detailDescription}>
//                 {activeIssue.description}
//               </Text>
//             </View>

//             {/* POSSIBLE CAUSES */}
//             <View style={styles.detailSection}>
//               <Text style={styles.detailSectionTitle}>
//                 <Ionicons
//                   name="alert-circle-outline"
//                   size={17}
//                   color={theme.primary}
//                 />{" "}
//                 Possible Causes
//               </Text>

//               {activeIssue.causes.map((cause, index) => (
//                 <View key={index} style={styles.bulletRow}>
//                   <View style={styles.bullet} />
//                   <Text style={styles.bulletText}>
//                     {cause}
//                   </Text>
//                 </View>
//               ))}
//             </View>

//             {/* SOLUTION STEPS */}
//             <View style={styles.detailSection}>
//               <Text style={styles.detailSectionTitle}>
//                 <Ionicons
//                   name="checkmark-circle-outline"
//                   size={18}
//                   color="#16A34A"
//                 />{" "}
//                 How to Fix This
//               </Text>

//               {activeIssue.steps.map((step, index) => (
//                 <View key={index} style={styles.stepRow}>
//                   <View style={styles.stepNumber}>
//                     <Text style={styles.stepNumberText}>
//                       {index + 1}
//                     </Text>
//                   </View>

//                   <Text style={styles.stepText}>
//                     {step}
//                   </Text>
//                 </View>
//               ))}
//             </View>

//             {/* RESOLUTION NOTE */}
//             <View style={styles.noteCard}>
//               <Ionicons
//                 name="information-circle-outline"
//                 size={21}
//                 color={theme.primary}
//               />
//               <Text style={styles.noteText}>
//                 After following these steps, return to the
//                 application and check whether the issue is resolved.
//               </Text>
//             </View>

//             {/* CONTACT SUPPORT */}
//             <View style={styles.supportCard}>
//               <Ionicons
//                 name="headset-outline"
//                 size={27}
//                 color={theme.primary}
//               />

//               <Text style={styles.supportTitle}>
//                 Problem not resolved?
//               </Text>

//               <Text style={styles.supportDescription}>
//                 Contact the support team and explain what happened.
//               </Text>

//               <TouchableOpacity
//                 style={styles.supportButton}
//                 onPress={() => router.push("/(rider)/(tabs)/help")}
//                 activeOpacity={0.8}
//               >
//                 <Text style={styles.supportButtonText}>
//                   Contact Support
//                 </Text>
//                 <Ionicons
//                   name="arrow-forward"
//                   size={17}
//                   color="#FFFFFF"
//                 />
//               </TouchableOpacity>
//             </View>
//           </>
//         )}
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

//     header: {
//       flexDirection: "row",
//       alignItems: "center",
//       paddingHorizontal: 17,
//       paddingBottom: 15,
//       backgroundColor: theme.background,
//     },

//     backButton: {
//       width: 42,
//       height: 42,
//       borderRadius: 13,
//       backgroundColor: theme.card,
//       borderWidth: 1,
//       borderColor: theme.border,
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     headerInfo: {
//       flex: 1,
//       marginLeft: 12,
//     },

//     headerTitle: {
//       fontSize: 17,
//       fontWeight: "800",
//       color: theme.text,
//     },

//     headerSubtitle: {
//       fontSize: 11,
//       color: theme.subText,
//       marginTop: 3,
//     },

//     scrollContent: {
//       paddingHorizontal: 17,
//       paddingTop: 8,
//     },

//     banner: {
//       backgroundColor: theme.primary,
//       borderRadius: 16,
//       padding: 17,
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: 24,
//     },

//     bannerIcon: {
//       width: 48,
//       height: 48,
//       borderRadius: 14,
//       backgroundColor: "#FFFFFF25",
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     bannerInfo: {
//       flex: 1,
//       marginLeft: 13,
//     },

//     bannerTitle: {
//       color: "#FFFFFF",
//       fontSize: 15,
//       fontWeight: "800",
//     },

//     bannerSubtitle: {
//       color: "#FFFFFFDD",
//       fontSize: 11,
//       lineHeight: 17,
//       marginTop: 5,
//     },

//     sectionHeader: {
//       flexDirection: "row",
//       alignItems: "center",
//       justifyContent: "space-between",
//       marginBottom: 12,
//     },

//     sectionTitle: {
//       fontSize: 15,
//       fontWeight: "800",
//       color: theme.text,
//     },

//     issueCount: {
//       fontSize: 11,
//       fontWeight: "700",
//       color: theme.primary,
//     },

//     issueCard: {
//       flexDirection: "row",
//       alignItems: "center",
//       backgroundColor: theme.card,
//       borderWidth: 1,
//       borderColor: theme.border,
//       borderRadius: 14,
//       padding: 13,
//       marginBottom: 10,
//     },

//     issueIcon: {
//       width: 46,
//       height: 46,
//       borderRadius: 13,
//       alignItems: "center",
//       justifyContent: "center",
//     },

//     issueInfo: {
//       flex: 1,
//       marginLeft: 12,
//       marginRight: 8,
//     },

//     issueTitle: {
//       fontSize: 13,
//       fontWeight: "800",
//       color: theme.text,
//     },

//     issueDescription: {
//       fontSize: 10,
//       color: theme.subText,
//       marginTop: 5,
//       lineHeight: 15,
//     },

//     supportCard: {
//       backgroundColor: theme.card,
//       borderWidth: 1,
//       borderColor: theme.border,
//       borderRadius: 16,
//       padding: 19,
//       alignItems: "center",
//       marginTop: 17,
//     },

//     supportTitle: {
//       fontSize: 15,
//       fontWeight: "800",
//       color: theme.text,
//       marginTop: 10,
//     },

//     supportDescription: {
//       fontSize: 11,
//       color: theme.subText,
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
//       paddingHorizontal: 20,
//       borderRadius: 9,
//       width: "100%",
//       marginTop: 15,
//     },

//     supportButtonText: {
//       color: "#FFFFFF",
//       fontSize: 12,
//       fontWeight: "800",
//     },

//     detailBanner: {
//       backgroundColor: theme.card,
//       borderWidth: 1,
//       borderColor: theme.border,
//       borderRadius: 16,
//       padding: 20,
//       alignItems: "center",
//       marginBottom: 17,
//     },

//     detailIcon: {
//       height: 57,
//       width: 57,
//       borderRadius: 17,
//       alignItems: "center",
//       justifyContent: "center",
//       marginBottom: 12,
//     },

//     detailTitle: {
//       fontSize: 17,
//       fontWeight: "800",
//       color: theme.text,
//       textAlign: "center",
//     },

//     detailDescription: {
//       fontSize: 11,
//       color: theme.subText,
//       textAlign: "center",
//       marginTop: 6,
//       lineHeight: 17,
//     },

//     detailSection: {
//       backgroundColor: theme.card,
//       borderWidth: 1,
//       borderColor: theme.border,
//       borderRadius: 15,
//       padding: 15,
//       marginBottom: 13,
//     },

//     detailSectionTitle: {
//       fontSize: 14,
//       fontWeight: "800",
//       color: theme.text,
//       marginBottom: 14,
//     },

//     bulletRow: {
//       flexDirection: "row",
//       alignItems: "flex-start",
//       marginBottom: 11,
//     },

//     bullet: {
//       height: 6,
//       width: 6,
//       borderRadius: 5,
//       backgroundColor: theme.primary,
//       marginTop: 6,
//       marginRight: 10,
//     },

//     bulletText: {
//       flex: 1,
//       fontSize: 11,
//       color: theme.subText,
//       lineHeight: 18,
//     },

//     stepRow: {
//       flexDirection: "row",
//       alignItems: "flex-start",
//       marginBottom: 15,
//     },

//     stepNumber: {
//       height: 25,
//       width: 25,
//       borderRadius: 9,
//       backgroundColor: theme.primary + "18",
//       alignItems: "center",
//       justifyContent: "center",
//       marginRight: 11,
//     },

//     stepNumberText: {
//       color: theme.primary,
//       fontSize: 11,
//       fontWeight: "800",
//     },

//     stepText: {
//       flex: 1,
//       fontSize: 11,
//       color: theme.text,
//       lineHeight: 19,
//       paddingTop: 3,
//     },

//     noteCard: {
//       flexDirection: "row",
//       alignItems: "flex-start",
//       backgroundColor: theme.primary + "10",
//       borderRadius: 12,
//       padding: 13,
//       gap: 9,
//       marginBottom: 5,
//     },

//     noteText: {
//       flex: 1,
//       fontSize: 11,
//       color: theme.text,
//       lineHeight: 18,
//     },
//   });