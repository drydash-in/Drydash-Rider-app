
// import { useAuth } from "@/context/useAuth";
// import { API_AUTH_URL } from "@/constants/apiConfig";
// import { Ionicons } from "@expo/vector-icons";
// import { router, useLocalSearchParams } from "expo-router";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useTheme } from "../../context/ThemeContext";

// const API_URL = API_AUTH_URL;

// export default function RiderOTP() {
//   const { theme } = useTheme();
//   const { phone } = useLocalSearchParams<{ phone?: string }>();
//   const { login } = useAuth();

//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [resendLoading, setResendLoading] = useState(false);
//   const [timer, setTimer] = useState(30);
//   const [message, setMessage] = useState("");
//   const [isFocused, setIsFocused] = useState(false);

//   const inputRef = useRef<TextInput>(null);

//   // Custom cursor animation
//   const cursorAnim = useRef(new Animated.Value(1)).current;

//   // Entry animations
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(30)).current;
//   const successAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }),
//       Animated.spring(slideAnim, {
//         toValue: 0,
//         friction: 7,
//         tension: 40,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   // Blinking cursor
//   useEffect(() => {
//     const animation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(cursorAnim, {
//           toValue: 0,
//           duration: 500,
//           useNativeDriver: true,
//         }),
//         Animated.timing(cursorAnim, {
//           toValue: 1,
//           duration: 500,
//           useNativeDriver: true,
//         }),
//       ])
//     );

//     if (isFocused && otp.length < 6) {
//       animation.start();
//     } else {
//       animation.stop();
//       cursorAnim.setValue(1);
//     }

//     return () => animation.stop();
//   }, [isFocused, otp.length]);

//   // Success message animation
//   useEffect(() => {
//     if (message) {
//       Animated.sequence([
//         Animated.spring(successAnim, {
//           toValue: 1,
//           friction: 6,
//           useNativeDriver: true,
//         }),
//         Animated.delay(2500),
//         Animated.timing(successAnim, {
//           toValue: 0,
//           duration: 300,
//           useNativeDriver: true,
//         }),
//       ]).start(() => setMessage(""));
//     }
//   }, [message]);

//   // Resend OTP
//   const handleGetOtp = async () => {
//     try {
//       setResendLoading(true);
//       setMessage("");

//       const res = await fetch(`${API_URL}/loginthroughotp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-client-type": "mobile",
//         },
//         body: JSON.stringify({
//           phone: phone?.trim(),
//           phoneNumber: phone?.trim(),
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to resend OTP");
//       }

//       setOtp("");
//       setTimer(30);
//       setMessage("OTP sent successfully ✓");
//       inputRef.current?.focus();
//     } catch (error: any) {
//       Alert.alert("Error", error.message || "Failed to resend OTP");
//     } finally {
//       setResendLoading(false);
//     }
//   };

//   // Timer countdown
//   useEffect(() => {
//     if (timer === 0) return;

//     const interval = setInterval(() => {
//       setTimer((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [timer]);

//   // OTP verification
//   const handleVerifyOtp = async () => {
//     if (otp.length !== 6) {
//       Alert.alert("Invalid OTP", "Please enter a valid 6-digit OTP");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await fetch(`${API_URL}/verifyOtp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-client-type": "mobile",
//         },
//         body: JSON.stringify({
//           phone: phone?.trim(),
//           phoneNumber: phone?.trim(),
//           otp: otp.trim(),
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "OTP verification failed");
//       }

//       await login(
//         {
//           _id: data.data.user._id,
//           name: data.data.user.name,
//           email: data.data.user.email,
//           phone: data.data.user.phone,
//           role: data.data.user.role,
//           plantName: data.data.user.plantName,
//         },
//         data.tokens.accessToken
//       );

//       router.replace("/(rider)/(tabs)/dashboard");
//     } catch (error: any) {
//       Alert.alert("Error", error.message || "Invalid OTP code");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle OTP input
//   const handleOtpChange = (value: string) => {
//     setOtp(value.replace(/[^0-9]/g, "").slice(0, 6));
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: theme.background }]}>
//       <StatusBar barStyle="dark-content" backgroundColor={theme.background} />

//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         style={styles.keyboardView}
//       >
//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//         >
//           {/* BACK BUTTON */}
//           <TouchableOpacity
//             style={[
//               styles.backBtn,
//               { backgroundColor: theme.card, borderColor: theme.border },
//             ]}
//             onPress={() => router.back()}
//             activeOpacity={0.7}
//           >
//             <Ionicons name="arrow-back" size={20} color={theme.text} />
//           </TouchableOpacity>

//           {/* PAGE TITLE */}
//           <Animated.View
//             style={[
//               styles.headerSection,
//               {
//                 opacity: fadeAnim,
//                 transform: [{ translateY: slideAnim }],
//               },
//             ]}
//           >
//             <Text style={[styles.pageTitle, { color: theme.text }]}>
//               Verify OTP
//             </Text>

//             <Text style={[styles.pageSubtitle, { color: theme.subText }]}>
//               Enter the 6-digit code sent to your mobile number
//             </Text>
//           </Animated.View>

//           {/* PHONE DISPLAY */}
//           <Animated.View
//             style={[
//               styles.phoneSection,
//               {
//                 opacity: fadeAnim,
//                 transform: [{ translateY: slideAnim }],
//               },
//             ]}
//           >
//             <View
//               style={[
//                 styles.phoneCard,
//                 { backgroundColor: theme.card, borderColor: theme.border },
//               ]}
//             >
//               <View style={styles.phoneInfo}>
//                 <Text style={[styles.phoneLabel, { color: theme.subText }]}>
//                   MOBILE NUMBER
//                 </Text>

//                 <View style={styles.phoneRow}>
//                   <Text style={styles.flagEmoji}>🇮🇳</Text>

//                   <Text style={[styles.phoneNumber, { color: theme.primary }]}>
//                     +91 {phone}
//                   </Text>
//                 </View>
//               </View>

//               <TouchableOpacity
//                 style={[styles.editBtn, { backgroundColor: theme.primarySoft }]}
//                 onPress={() => router.back()}
//                 activeOpacity={0.8}
//               >
//                 <Ionicons name="pencil" size={16} color={theme.primary} />
//               </TouchableOpacity>
//             </View>
//           </Animated.View>

//           {/* SUCCESS MESSAGE */}
//           {message && (
//             <Animated.View
//               style={[
//                 styles.successCard,
//                 {
//                   backgroundColor: theme.primarySoft,
//                   borderColor: theme.primary,
//                   opacity: successAnim,
//                   transform: [{ scale: successAnim }],
//                 },
//               ]}
//             >
//               <Ionicons
//                 name="checkmark-circle"
//                 size={18}
//                 color={theme.primary}
//               />

//               <Text style={[styles.successText, { color: theme.primary }]}>
//                 {message}
//               </Text>
//             </Animated.View>
//           )}

//           {/* OTP CARD */}
//           <Animated.View
//             style={[
//               styles.otpCard,
//               {
//                 backgroundColor: theme.card,
//                 borderColor: theme.border,
//                 opacity: fadeAnim,
//                 transform: [{ translateY: slideAnim }],
//               },
//             ]}
//           >
//             <View style={styles.otpHeader}>
//               <Text style={[styles.otpLabel, { color: theme.subText }]}>
//                 ENTER 6-DIGIT CODE
//               </Text>
//             </View>

//             {/* OTP INPUT BOXES */}
//             <TouchableOpacity
//               activeOpacity={1}
//               onPress={() => inputRef.current?.focus()}
//               style={styles.otpInputContainer}
//             >
//               {[0, 1, 2, 3, 4, 5].map((index) => {
//                 const digit = otp[index];
//                 const isCurrentPosition = index === otp.length;

//                 return (
//                   <View
//                     key={index}
//                     style={[
//                       styles.otpBox,
//                       {
//                         backgroundColor: theme.background,
//                         borderColor:
//                           isFocused && isCurrentPosition
//                             ? theme.primary
//                             : digit
//                             ? theme.primary
//                             : theme.border,
//                       },
//                     ]}
//                   >
//                     {digit ? (
//                       <Text style={[styles.otpDigit, { color: theme.text }]}>
//                         {digit}
//                       </Text>
//                     ) : isFocused && isCurrentPosition ? (
//                       <Animated.View
//                         style={[
//                           styles.customCursor,
//                           {
//                             backgroundColor: theme.primary,
//                             opacity: cursorAnim,
//                           },
//                         ]}
//                       />
//                     ) : null}
//                   </View>
//                 );
//               })}

//               {/* REAL INPUT - HIDDEN NATIVE CURSOR */}
//               <TextInput
//                 ref={inputRef}
//                 value={otp}
//                 onChangeText={handleOtpChange}
//                 keyboardType="number-pad"
//                 maxLength={6}
//                 onFocus={() => setIsFocused(true)}
//                 onBlur={() => setIsFocused(false)}
//                 autoFocus
//                 caretHidden
//                 style={styles.hiddenInput}
//               />
//             </TouchableOpacity>

//             {/* OTP DOTS */}
//             <View style={styles.otpDots}>
//               {[0, 1, 2, 3, 4, 5].map((index) => (
//                 <View
//                   key={index}
//                   style={[
//                     styles.dot,
//                     {
//                       borderColor:
//                         otp.length > index ? theme.primary : theme.border,
//                       backgroundColor:
//                         otp.length > index ? theme.primary : theme.background,
//                     },
//                   ]}
//                 />
//               ))}
//             </View>

//             {/* VERIFY BUTTON */}
//             <TouchableOpacity
//               style={[
//                 styles.verifyBtn,
//                 { backgroundColor: theme.primary },
//                 loading && styles.verifyBtnDisabled,
//               ]}
//               onPress={handleVerifyOtp}
//               disabled={loading}
//               activeOpacity={0.9}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#FFFFFF" size="small" />
//               ) : (
//                 <>
//                   <Text style={styles.verifyBtnText}>
//                     Verify & Continue
//                   </Text>
//                   <Ionicons
//                     name="arrow-forward"
//                     size={18}
//                     color="#FFFFFF"
//                   />
//                 </>
//               )}
//             </TouchableOpacity>
//           </Animated.View>

//           {/* RESEND OTP */}
//           <Animated.View
//             style={[
//               styles.resendSection,
//               {
//                 opacity: fadeAnim,
//                 transform: [{ translateY: slideAnim }],
//               },
//             ]}
//           >
//             <Text style={[styles.resendQuestion, { color: theme.subText }]}>
//               Didn't receive the code?
//             </Text>

//             <TouchableOpacity
//               onPress={handleGetOtp}
//               disabled={timer > 0 || resendLoading}
//               style={styles.resendBtn}
//               activeOpacity={0.7}
//             >
//               <Text
//                 style={[
//                   styles.resendText,
//                   {
//                     color:
//                       timer > 0 || resendLoading
//                         ? theme.muted
//                         : theme.primary,
//                   },
//                 ]}
//               >
//                 {resendLoading
//                   ? "Sending OTP..."
//                   : timer > 0
//                   ? `Resend in ${timer}s`
//                   : "Resend OTP"}
//               </Text>
//             </TouchableOpacity>
//           </Animated.View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   keyboardView: {
//     flex: 1,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//     paddingTop: 48,
//     paddingBottom: 32,
//   },

//   backBtn: {
//     width: 44,
//     height: 44,
//     borderRadius: 14,
//     borderWidth: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 20,
//   },

//   headerSection: {
//     marginBottom: 24,
//   },

//   pageTitle: {
//     fontSize: 26,
//     fontWeight: "900",
//     marginBottom: 6,
//   },

//   pageSubtitle: {
//     fontSize: 14,
//     lineHeight: 20,
//   },

//   phoneSection: {
//     marginBottom: 20,
//   },

//   phoneCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//   },

//   phoneInfo: {
//     flex: 1,
//   },

//   phoneLabel: {
//     fontSize: 10,
//     fontWeight: "800",
//     marginBottom: 4,
//     letterSpacing: 0.5,
//   },

//   phoneRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },

//   flagEmoji: {
//     fontSize: 18,
//   },

//   phoneNumber: {
//     fontSize: 17,
//     fontWeight: "800",
//   },

//   editBtn: {
//     width: 36,
//     height: 36,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   successCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 1,
//     borderRadius: 14,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     marginBottom: 20,
//     gap: 8,
//   },

//   successText: {
//     fontWeight: "700",
//     fontSize: 14,
//   },

//   otpCard: {
//     borderRadius: 24,
//     padding: 24,
//     borderWidth: 1,
//     marginBottom: 24,
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//   },

//   otpHeader: {
//     marginBottom: 20,
//   },

//   otpLabel: {
//     fontSize: 11,
//     fontWeight: "800",
//     letterSpacing: 0.5,
//   },

//   // Six OTP boxes
//   otpInputContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     position: "relative",
//     width: "100%",
//     marginBottom: 22,
//     gap: 7,
//   },

//   otpBox: {
//     flex: 1,
//     height: 58,
//     borderRadius: 12,
//     borderWidth: 1.5,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   otpDigit: {
//     fontSize: 23,
//     fontWeight: "900",
//   },

//   // Custom blinking cursor
//   customCursor: {
//     width: 2,
//     height: 27,
//     borderRadius: 2,
//   },

//   // Transparent native TextInput
//   hiddenInput: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     width: "100%",
//     height: "100%",
//     opacity: 0,
//     color: "transparent",
//   },

//   otpDots: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 10,
//     marginBottom: 20,
//   },

//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     borderWidth: 1.5,
//   },

//   verifyBtn: {
//     height: 52,
//     borderRadius: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 8,
//   },

//   verifyBtnDisabled: {
//     opacity: 0.7,
//   },

//   verifyBtnText: {
//     fontSize: 16,
//     fontWeight: "800",
//     color: "#FFFFFF",
//   },

//   resendSection: {
//     alignItems: "center",
//     marginBottom: 20,
//   },

//   resendQuestion: {
//     fontSize: 13,
//     marginBottom: 6,
//   },

//   resendBtn: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//   },

//   resendText: {
//     fontSize: 15,
//     fontWeight: "800",
//   },
// });


// import { useAuth } from "@/context/useAuth";
// import { API_AUTH_URL } from "@/constants/apiConfig";
// import { useInAppAlert } from "@/hooks/useInAppAlert";
// import { Ionicons } from "@expo/vector-icons";
// import { router, useLocalSearchParams } from "expo-router";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   ActivityIndicator,
//   Animated,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useTheme } from "../../context/ThemeContext";

// const API_URL = API_AUTH_URL;

// export default function RiderOTP() {
//   const { theme } = useTheme();
//   const { phone } = useLocalSearchParams<{ phone?: string }>();
//   const { login } = useAuth();

//   // Custom Alert
//   const { showAlert, AlertComponent } = useInAppAlert();

//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [resendLoading, setResendLoading] = useState(false);
//   const [timer, setTimer] = useState(30);
//   const [message, setMessage] = useState("");
//   const [isFocused, setIsFocused] = useState(false);

//   const inputRef = useRef<TextInput>(null);

//   // Custom cursor animation
//   const cursorAnim = useRef(new Animated.Value(1)).current;

//   // Entry animations
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(30)).current;
//   const successAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 500,
//         useNativeDriver: true,
//       }),
//       Animated.spring(slideAnim, {
//         toValue: 0,
//         friction: 7,
//         tension: 40,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   }, []);

//   // Blinking cursor
//   useEffect(() => {
//     const animation = Animated.loop(
//       Animated.sequence([
//         Animated.timing(cursorAnim, {
//           toValue: 0,
//           duration: 500,
//           useNativeDriver: true,
//         }),
//         Animated.timing(cursorAnim, {
//           toValue: 1,
//           duration: 500,
//           useNativeDriver: true,
//         }),
//       ])
//     );

//     if (isFocused && otp.length < 6) {
//       animation.start();
//     } else {
//       animation.stop();
//       cursorAnim.setValue(1);
//     }

//     return () => animation.stop();
//   }, [isFocused, otp.length]);

//   // Success message animation
//   useEffect(() => {
//     if (message) {
//       Animated.sequence([
//         Animated.spring(successAnim, {
//           toValue: 1,
//           friction: 6,
//           useNativeDriver: true,
//         }),
//         Animated.delay(2500),
//         Animated.timing(successAnim, {
//           toValue: 0,
//           duration: 300,
//           useNativeDriver: true,
//         }),
//       ]).start(() => setMessage(""));
//     }
//   }, [message]);

//   // Resend OTP
//   const handleGetOtp = async () => {
//     try {
//       setResendLoading(true);
//       setMessage("");

//       const res = await fetch(`${API_URL}/loginthroughotp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-client-type": "mobile",
//         },
//         body: JSON.stringify({
//           phone: phone?.trim(),
//           phoneNumber: phone?.trim(),
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to resend OTP");
//       }

//       setOtp("");
//       setTimer(30);
//       setMessage("OTP sent successfully ✓");
//       inputRef.current?.focus();
//     } catch (error: any) {
//       showAlert({
//         title: "Unable to Resend OTP",
//         message: error.message || "Failed to resend OTP",
//         variant: "error",
//         buttons: [{ text: "OK", style: "primary" }],
//       });
//     } finally {
//       setResendLoading(false);
//     }
//   };

//   // Timer countdown
//   useEffect(() => {
//     if (timer === 0) return;

//     const interval = setInterval(() => {
//       setTimer((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [timer]);

//   // OTP verification
//   const handleVerifyOtp = async () => {
//     if (otp.length !== 6) {
//       showAlert({
//         title: "Invalid OTP",
//         message: "Please enter a valid 6-digit OTP.",
//         variant: "warning",
//         buttons: [{ text: "OK", style: "primary" }],
//       });
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await fetch(`${API_URL}/verifyOtp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-client-type": "mobile",
//         },
//         body: JSON.stringify({
//           phone: phone?.trim(),
//           phoneNumber: phone?.trim(),
//           otp: otp.trim(),
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "OTP verification failed");
//       }

//       await login(
//         {
//           _id: data.data.user._id,
//           name: data.data.user.name,
//           email: data.data.user.email,
//           phone: data.data.user.phone,
//           role: data.data.user.role,
//           plantName: data.data.user.plantName,
//         },
//         data.tokens.accessToken
//       );

//       router.replace("/(rider)/(tabs)/dashboard");
//     } catch (error: any) {
//       showAlert({
//         title: "Verification Failed",
//         message: error.message || "Invalid OTP code",
//         variant: "error",
//         buttons: [{ text: "OK", style: "primary" }],
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle OTP input
//   const handleOtpChange = (value: string) => {
//     setOtp(value.replace(/[^0-9]/g, "").slice(0, 6));
//   };

//   return (
//     <>
//       {/* Custom Alert */}
//       <AlertComponent />

//       <View style={[styles.container, { backgroundColor: theme.background }]}>
//         <StatusBar barStyle="dark-content" backgroundColor={theme.background} />

//         <KeyboardAvoidingView
//           behavior={Platform.OS === "ios" ? "padding" : "height"}
//           style={styles.keyboardView}
//         >
//           <ScrollView
//             contentContainerStyle={styles.scrollContent}
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="handled"
//           >
//             {/* BACK BUTTON */}
//             <TouchableOpacity
//               style={[
//                 styles.backBtn,
//                 { backgroundColor: theme.card, borderColor: theme.border },
//               ]}
//               onPress={() => router.back()}
//               activeOpacity={0.7}
//             >
//               <Ionicons name="arrow-back" size={20} color={theme.text} />
//             </TouchableOpacity>

//             {/* PAGE TITLE */}
//             <Animated.View
//               style={[
//                 styles.headerSection,
//                 {
//                   opacity: fadeAnim,
//                   transform: [{ translateY: slideAnim }],
//                 },
//               ]}
//             >
//               <Text style={[styles.pageTitle, { color: theme.text }]}>
//                 Verify OTP
//               </Text>

//               <Text style={[styles.pageSubtitle, { color: theme.subText }]}>
//                 Enter the 6-digit code sent to your mobile number
//               </Text>
//             </Animated.View>

//             {/* PHONE DISPLAY */}
//             <Animated.View
//               style={[
//                 styles.phoneSection,
//                 {
//                   opacity: fadeAnim,
//                   transform: [{ translateY: slideAnim }],
//                 },
//               ]}
//             >
//               <View
//                 style={[
//                   styles.phoneCard,
//                   { backgroundColor: theme.card, borderColor: theme.border },
//                 ]}
//               >
//                 <View style={styles.phoneInfo}>
//                   <Text style={[styles.phoneLabel, { color: theme.subText }]}>
//                     MOBILE NUMBER
//                   </Text>

//                   <View style={styles.phoneRow}>
//                     <Text style={styles.flagEmoji}>🇮🇳</Text>

//                     <Text style={[styles.phoneNumber, { color: theme.primary }]}>
//                       +91 {phone}
//                     </Text>
//                   </View>
//                 </View>

//                 <TouchableOpacity
//                   style={[styles.editBtn, { backgroundColor: theme.primarySoft }]}
//                   onPress={() => router.back()}
//                   activeOpacity={0.8}
//                 >
//                   <Ionicons name="pencil" size={16} color={theme.primary} />
//                 </TouchableOpacity>
//               </View>
//             </Animated.View>

//             {/* SUCCESS MESSAGE */}
//             {message && (
//               <Animated.View
//                 style={[
//                   styles.successCard,
//                   {
//                     backgroundColor: theme.primarySoft,
//                     borderColor: theme.primary,
//                     opacity: successAnim,
//                     transform: [{ scale: successAnim }],
//                   },
//                 ]}
//               >
//                 <Ionicons
//                   name="checkmark-circle"
//                   size={18}
//                   color={theme.primary}
//                 />

//                 <Text style={[styles.successText, { color: theme.primary }]}>
//                   {message}
//                 </Text>
//               </Animated.View>
//             )}

//             {/* OTP CARD */}
//             <Animated.View
//               style={[
//                 styles.otpCard,
//                 {
//                   backgroundColor: theme.card,
//                   borderColor: theme.border,
//                   opacity: fadeAnim,
//                   transform: [{ translateY: slideAnim }],
//                 },
//               ]}
//             >
//               <View style={styles.otpHeader}>
//                 <Text style={[styles.otpLabel, { color: theme.subText }]}>
//                   ENTER 6-DIGIT CODE
//                 </Text>
//               </View>

//               {/* OTP INPUT BOXES */}
//               <TouchableOpacity
//                 activeOpacity={1}
//                 onPress={() => inputRef.current?.focus()}
//                 style={styles.otpInputContainer}
//               >
//                 {[0, 1, 2, 3, 4, 5].map((index) => {
//                   const digit = otp[index];
//                   const isCurrentPosition = index === otp.length;

//                   return (
//                     <View
//                       key={index}
//                       style={[
//                         styles.otpBox,
//                         {
//                           backgroundColor: theme.background,
//                           borderColor:
//                             isFocused && isCurrentPosition
//                               ? theme.primary
//                               : digit
//                               ? theme.primary
//                               : theme.border,
//                         },
//                       ]}
//                     >
//                       {digit ? (
//                         <Text style={[styles.otpDigit, { color: theme.text }]}>
//                           {digit}
//                         </Text>
//                       ) : isFocused && isCurrentPosition ? (
//                         <Animated.View
//                           style={[
//                             styles.customCursor,
//                             {
//                               backgroundColor: theme.primary,
//                               opacity: cursorAnim,
//                             },
//                           ]}
//                         />
//                       ) : null}
//                     </View>
//                   );
//                 })}

//                 {/* REAL INPUT - HIDDEN NATIVE CURSOR */}
//                 <TextInput
//                   ref={inputRef}
//                   value={otp}
//                   onChangeText={handleOtpChange}
//                   keyboardType="number-pad"
//                   maxLength={6}
//                   onFocus={() => setIsFocused(true)}
//                   onBlur={() => setIsFocused(false)}
//                   autoFocus
//                   caretHidden
//                   style={styles.hiddenInput}
//                 />
//               </TouchableOpacity>

//               {/* OTP DOTS */}
//               <View style={styles.otpDots}>
//                 {[0, 1, 2, 3, 4, 5].map((index) => (
//                   <View
//                     key={index}
//                     style={[
//                       styles.dot,
//                       {
//                         borderColor:
//                           otp.length > index ? theme.primary : theme.border,
//                         backgroundColor:
//                           otp.length > index ? theme.primary : theme.background,
//                       },
//                     ]}
//                   />
//                 ))}
//               </View>

//               {/* VERIFY BUTTON */}
//               <TouchableOpacity
//                 style={[
//                   styles.verifyBtn,
//                   { backgroundColor: theme.primary },
//                   loading && styles.verifyBtnDisabled,
//                 ]}
//                 onPress={handleVerifyOtp}
//                 disabled={loading}
//                 activeOpacity={0.9}
//               >
//                 {loading ? (
//                   <ActivityIndicator color="#FFFFFF" size="small" />
//                 ) : (
//                   <>
//                     <Text style={styles.verifyBtnText}>
//                       Verify & Continue
//                     </Text>
//                     <Ionicons
//                       name="arrow-forward"
//                       size={18}
//                       color="#FFFFFF"
//                     />
//                   </>
//                 )}
//               </TouchableOpacity>
//             </Animated.View>

//             {/* RESEND OTP */}
//             <Animated.View
//               style={[
//                 styles.resendSection,
//                 {
//                   opacity: fadeAnim,
//                   transform: [{ translateY: slideAnim }],
//                 },
//               ]}
//             >
//               <Text style={[styles.resendQuestion, { color: theme.subText }]}>
//                 Didn't receive the code?
//               </Text>

//               <TouchableOpacity
//                 onPress={handleGetOtp}
//                 disabled={timer > 0 || resendLoading}
//                 style={styles.resendBtn}
//                 activeOpacity={0.7}
//               >
//                 <Text
//                   style={[
//                     styles.resendText,
//                     {
//                       color:
//                         timer > 0 || resendLoading
//                           ? theme.muted
//                           : theme.primary,
//                     },
//                   ]}
//                 >
//                   {resendLoading
//                     ? "Sending OTP..."
//                     : timer > 0
//                     ? `Resend in ${timer}s`
//                     : "Resend OTP"}
//                 </Text>
//               </TouchableOpacity>
//             </Animated.View>
//           </ScrollView>
//         </KeyboardAvoidingView>
//       </View>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   keyboardView: {
//     flex: 1,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//     paddingTop: 48,
//     paddingBottom: 32,
//   },

//   backBtn: {
//     width: 44,
//     height: 44,
//     borderRadius: 14,
//     borderWidth: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 20,
//   },

//   headerSection: {
//     marginBottom: 24,
//   },

//   pageTitle: {
//     fontSize: 26,
//     fontWeight: "900",
//     marginBottom: 6,
//   },

//   pageSubtitle: {
//     fontSize: 14,
//     lineHeight: 20,
//   },

//   phoneSection: {
//     marginBottom: 20,
//   },

//   phoneCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//   },

//   phoneInfo: {
//     flex: 1,
//   },

//   phoneLabel: {
//     fontSize: 10,
//     fontWeight: "800",
//     marginBottom: 4,
//     letterSpacing: 0.5,
//   },

//   phoneRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },

//   flagEmoji: {
//     fontSize: 18,
//   },

//   phoneNumber: {
//     fontSize: 17,
//     fontWeight: "800",
//   },

//   editBtn: {
//     width: 36,
//     height: 36,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   successCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 1,
//     borderRadius: 14,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     marginBottom: 20,
//     gap: 8,
//   },

//   successText: {
//     fontWeight: "700",
//     fontSize: 14,
//   },

//   otpCard: {
//     borderRadius: 24,
//     padding: 24,
//     borderWidth: 1,
//     marginBottom: 24,
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//   },

//   otpHeader: {
//     marginBottom: 20,
//   },

//   otpLabel: {
//     fontSize: 11,
//     fontWeight: "800",
//     letterSpacing: 0.5,
//   },

//   otpInputContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     position: "relative",
//     width: "100%",
//     marginBottom: 22,
//     gap: 7,
//   },

//   otpBox: {
//     flex: 1,
//     height: 58,
//     borderRadius: 12,
//     borderWidth: 1.5,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   otpDigit: {
//     fontSize: 23,
//     fontWeight: "900",
//   },

//   customCursor: {
//     width: 2,
//     height: 27,
//     borderRadius: 2,
//   },

//   hiddenInput: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     width: "100%",
//     height: "100%",
//     opacity: 0,
//     color: "transparent",
//   },

//   otpDots: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 10,
//     marginBottom: 20,
//   },

//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     borderWidth: 1.5,
//   },

//   verifyBtn: {
//     height: 52,
//     borderRadius: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 8,
//   },

//   verifyBtnDisabled: {
//     opacity: 0.7,
//   },

//   verifyBtnText: {
//     fontSize: 16,
//     fontWeight: "800",
//     color: "#FFFFFF",
//   },

//   resendSection: {
//     alignItems: "center",
//     marginBottom: 20,
//   },

//   resendQuestion: {
//     fontSize: 13,
//     marginBottom: 6,
//   },

//   resendBtn: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//   },

//   resendText: {
//     fontSize: 15,
//     fontWeight: "800",
//   },
// });




import { useAuth } from "@/context/useAuth";
import { API_AUTH_URL } from "@/constants/apiConfig";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Vibration,
} from "react-native";
import { useTheme } from "../../context/ThemeContext";

const API_URL = API_AUTH_URL;

export default function RiderOTP() {
  const { theme } = useTheme();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const { login } = useAuth();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const inputRef = useRef<TextInput>(null);

  // Custom cursor animation
  const cursorAnim = useRef(new Animated.Value(1)).current;

  // Entry animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const successAnim = useRef(new Animated.Value(0)).current;

  // Error shake animation
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Entry animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Blinking cursor
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(cursorAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(cursorAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );

    if (isFocused && otp.length < 6) {
      animation.start();
    } else {
      animation.stop();
      cursorAnim.setValue(1);
    }

    return () => animation.stop();
  }, [isFocused, otp.length]);

  // Success message animation
  useEffect(() => {
    if (message) {
      successAnim.setValue(0);

      Animated.sequence([
        Animated.spring(successAnim, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.delay(2500),
        Animated.timing(successAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setMessage("");
        }
      });
    }
  }, [message]);

  // Error vibration and shake effect
  const showError = (errorMessage: string) => {
    setError(errorMessage);

    // Vibrate phone
    Vibration.vibrate(250);

    // Reset shake animation
    shakeAnim.stopAnimation();
    shakeAnim.setValue(0);

    // Shake OTP input boxes
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 5,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -5,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Resend OTP
  const handleGetOtp = async () => {
    try {
      setResendLoading(true);
      setMessage("");
      setError("");

      const res = await fetch(`${API_URL}/loginthroughotp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-client-type": "mobile",
        },
        body: JSON.stringify({
          phone: phone?.trim(),
          phoneNumber: phone?.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to resend OTP");
      }

      setOtp("");
      setTimer(30);
      setMessage("OTP sent successfully ✓");
      inputRef.current?.focus();
    } catch (error: any) {
      showError(error.message || "Failed to resend OTP. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // OTP verification
  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      showError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/verifyOtp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-client-type": "mobile",
        },
        body: JSON.stringify({
          phone: phone?.trim(),
          phoneNumber: phone?.trim(),
          otp: otp.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      await login(
        {
          _id: data.data.user._id,
          name: data.data.user.name,
          email: data.data.user.email,
          phone: data.data.user.phone,
          role: data.data.user.role,
          plantName: data.data.user.plantName,
        },
        data.tokens.accessToken
      );

      router.replace("/(rider)/(tabs)/dashboard");
    } catch (error: any) {
      showError(error.message || "Invalid OTP code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP input
  const handleOtpChange = (value: string) => {
    // Clear error when user starts typing
    if (error) {
      setError("");
      shakeAnim.setValue(0);
    }

    setOtp(value.replace(/[^0-9]/g, "").slice(0, 6));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.background} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* BACK BUTTON */}
          <TouchableOpacity
            style={[
              styles.backBtn,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={20} color={theme.text} />
          </TouchableOpacity>

          {/* PAGE TITLE */}
          <Animated.View
            style={[
              styles.headerSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={[styles.pageTitle, { color: theme.text }]}>
              Verify OTP
            </Text>

            <Text style={[styles.pageSubtitle, { color: theme.subText }]}>
              Enter the 6-digit code sent to your mobile number
            </Text>
          </Animated.View>

          {/* PHONE DISPLAY */}
          <Animated.View
            style={[
              styles.phoneSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View
              style={[
                styles.phoneCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <View style={styles.phoneInfo}>
                <Text style={[styles.phoneLabel, { color: theme.subText }]}>
                  MOBILE NUMBER
                </Text>

                <View style={styles.phoneRow}>
                  <Text style={styles.flagEmoji}>🇮🇳</Text>

                  <Text style={[styles.phoneNumber, { color: theme.primary }]}>
                    +91 {phone}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.editBtn,
                  { backgroundColor: theme.primarySoft },
                ]}
                onPress={() => router.back()}
                activeOpacity={0.8}
              >
                <Ionicons name="pencil" size={16} color={theme.primary} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* SUCCESS MESSAGE */}
          {message ? (
            <Animated.View
              style={[
                styles.successCard,
                {
                  backgroundColor: theme.primarySoft,
                  borderColor: theme.primary,
                  opacity: successAnim,
                  transform: [{ scale: successAnim }],
                },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={theme.primary}
              />

              <Text style={[styles.successText, { color: theme.primary }]}>
                {message}
              </Text>
            </Animated.View>
          ) : null}

          {/* OTP CARD */}
          <Animated.View
            style={[
              styles.otpCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.otpHeader}>
              <Text style={[styles.otpLabel, { color: theme.subText }]}>
                ENTER 6-DIGIT CODE
              </Text>
            </View>

            {/* OTP INPUT AND ERROR */}
            <Animated.View
              style={{
                transform: [{ translateX: shakeAnim }],
              }}
            >
              {/* OTP INPUT BOXES */}
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current?.focus()}
                style={styles.otpInputContainer}
              >
                {[0, 1, 2, 3, 4, 5].map((index) => {
                  const digit = otp[index];
                  const isCurrentPosition = index === otp.length;

                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        {
                          backgroundColor: theme.background,
                          borderColor: error
                            ? "#DC2626"
                            : isFocused && isCurrentPosition
                            ? theme.primary
                            : digit
                            ? theme.primary
                            : theme.border,
                        },
                      ]}
                    >
                      {digit ? (
                        <Text style={[styles.otpDigit, { color: theme.text }]}>
                          {digit}
                        </Text>
                      ) : isFocused && isCurrentPosition ? (
                        <Animated.View
                          style={[
                            styles.customCursor,
                            {
                              backgroundColor: theme.primary,
                              opacity: cursorAnim,
                            },
                          ]}
                        />
                      ) : null}
                    </View>
                  );
                })}

                {/* REAL INPUT - HIDDEN NATIVE CURSOR */}
                <TextInput
                  ref={inputRef}
                  value={otp}
                  onChangeText={handleOtpChange}
                  keyboardType="number-pad"
                  maxLength={6}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  autoFocus
                  caretHidden
                  style={styles.hiddenInput}
                />
              </TouchableOpacity>

              {/* INLINE ERROR MESSAGE */}
              {error ? (
                <View style={styles.errorContainer}>
                  <Ionicons
                    name="alert-circle"
                    size={17}
                    color="#DC2626"
                  />

                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}
            </Animated.View>

            {/* OTP DOTS */}
            <View style={styles.otpDots}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      borderColor:
                        otp.length > index ? theme.primary : theme.border,
                      backgroundColor:
                        otp.length > index ? theme.primary : theme.background,
                    },
                  ]}
                />
              ))}
            </View>

            {/* VERIFY BUTTON */}
            <TouchableOpacity
              style={[
                styles.verifyBtn,
                { backgroundColor: theme.primary },
                loading && styles.verifyBtnDisabled,
              ]}
              onPress={handleVerifyOtp}
              disabled={loading}
              activeOpacity={0.9}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Text style={styles.verifyBtnText}>Verify & Continue</Text>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="#FFFFFF"
                  />
                </>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* RESEND OTP */}
          <Animated.View
            style={[
              styles.resendSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={[styles.resendQuestion, { color: theme.subText }]}>
              Didn't receive the code?
            </Text>

            <TouchableOpacity
              onPress={handleGetOtp}
              disabled={timer > 0 || resendLoading}
              style={styles.resendBtn}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.resendText,
                  {
                    color:
                      timer > 0 || resendLoading
                        ? theme.muted
                        : theme.primary,
                  },
                ]}
              >
                {resendLoading
                  ? "Sending OTP..."
                  : timer > 0
                  ? `Resend in ${timer}s`
                  : "Resend OTP"}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
  },

  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  headerSection: {
    marginBottom: 24,
  },

  pageTitle: {
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 6,
  },

  pageSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },

  phoneSection: {
    marginBottom: 20,
  },

  phoneCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
  },

  phoneInfo: {
    flex: 1,
  },

  phoneLabel: {
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 4,
    letterSpacing: 0.5,
  },

  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  flagEmoji: {
    fontSize: 18,
  },

  phoneNumber: {
    fontSize: 17,
    fontWeight: "800",
  },

  editBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  successCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 8,
  },

  successText: {
    fontWeight: "700",
    fontSize: 14,
  },

  otpCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },

  otpHeader: {
    marginBottom: 20,
  },

  otpLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  otpInputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    width: "100%",
    marginBottom: 0,
    gap: 7,
  },

  otpBox: {
    flex: 1,
    height: 58,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },

  otpDigit: {
    fontSize: 23,
    fontWeight: "900",
  },

  customCursor: {
    width: 2,
    height: 27,
    borderRadius: 2,
  },

  hiddenInput: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
    opacity: 0,
    color: "transparent",
  },

  // Inline error styles
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 12,
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  errorText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
    flexShrink: 1,
  },

  otpDots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
    marginBottom: 20,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
  },

  verifyBtn: {
    height: 52,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  verifyBtnDisabled: {
    opacity: 0.7,
  },

  verifyBtnText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  resendSection: {
    alignItems: "center",
    marginBottom: 20,
  },

  resendQuestion: {
    fontSize: 13,
    marginBottom: 6,
  },

  resendBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  resendText: {
    fontSize: 15,
    fontWeight: "800",
  },
});