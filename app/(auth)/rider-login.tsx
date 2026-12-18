// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";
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
// import * as Haptics from "expo-haptics";
// import { useTranslation } from "@/hooks/useTranslation";
// import { useTheme } from "../../context/ThemeContext";
// import { API_AUTH_URL } from "@/constants/apiConfig";

// const API_URL = API_AUTH_URL;

// export default function RiderLogin() {
//   const { theme } = useTheme();
//   const {t} = useTranslation();

//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [isFocused, setIsFocused] = useState(false);
//   const [error, setError] = useState("");

//   // Entry animations
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(30)).current;

//   // Shake animation
//   const shakeAnim = useRef(new Animated.Value(0)).current;

//   // Initial animation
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

//   // Trigger error vibration and shake
//   const triggerErrorEffect = () => {
//     // Short vibration
//     Haptics.notificationAsync(
//       Haptics.NotificationFeedbackType.Error
//     ).catch(() => {});

//     // Reset previous animation
//     shakeAnim.setValue(0);

//     // Shake horizontally
//     Animated.sequence([
//       Animated.timing(shakeAnim, {
//         toValue: -8,
//         duration: 50,
//         useNativeDriver: true,
//       }),
//       Animated.timing(shakeAnim, {
//         toValue: 8,
//         duration: 50,
//         useNativeDriver: true,
//       }),
//       Animated.timing(shakeAnim, {
//         toValue: -6,
//         duration: 50,
//         useNativeDriver: true,
//       }),
//       Animated.timing(shakeAnim, {
//         toValue: 6,
//         duration: 50,
//         useNativeDriver: true,
//       }),
//       Animated.timing(shakeAnim, {
//         toValue: 0,
//         duration: 50,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   };

//   // Handle phone input
//   const handlePhoneChange = (value: string) => {
//     setPhone(value);

//     // Remove error as soon as user starts correcting
//     if (error) {
//       setError("");
//     }
//   };

//   // Show inline error
//   const showInlineError = (message: string) => {
//     setError(message);
//     triggerErrorEffect();
//   };

//   const handleGetOtp = async () => {
//     const mobileNumber = phone.trim();

//     // Validate phone number
//     if (!/^[0-9]{10}$/.test(mobileNumber)) {
//       showInlineError("Please enter a valid 10-digit mobile number.");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       const res = await fetch(`${API_URL}/loginthroughotp`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-client-type": "mobile",
//         },
//         body: JSON.stringify({
//           phone: mobileNumber,
//           phoneNumber: mobileNumber,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || t.auth.failedToSendOtp);
//       }

//       router.push({
//         pathname: "/(auth)/rider-otp",
//         params: { phone: mobileNumber },
//       });
//     } catch (error: any) {
//       showInlineError(
//         error.message || t.auth.unableToSendOtp
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: theme.background }]}>
//       <StatusBar
//         barStyle="dark-content"
//         backgroundColor={theme.background}
//       />

//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         style={styles.keyboardView}
//       >
//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//         >
//           <Animated.View
//             style={[
//               styles.card,
//               {
//                 backgroundColor: theme.card,
//                 borderColor: theme.border,
//                 opacity: fadeAnim,
//                 transform: [
//                   { translateY: slideAnim },
//                   { translateX: shakeAnim },
//                 ],
//               },
//             ]}
//           >
//             {/* BRAND LOGO */}
//             <View
//               style={[
//                 styles.logoBadge,
//                 { backgroundColor: theme.primarySoft },
//               ]}
//             >
//               <Ionicons name="bicycle" size={32} color={theme.primary} />
//             </View>

//             <Text style={[styles.title, { color: theme.text }]}>
//               {t.auth.welcomeTitle}
//             </Text>

//             <Text style={[styles.subtitle, { color: theme.subText }]}>
//              {t.auth.welcomeSubtitle}
//             </Text>

//             {/* PHONE INPUT */}
//             <View
//               style={[
//                 styles.inputWrapper,
//                 {
//                   backgroundColor: theme.background,
//                   borderColor: error
//                     ? "#EF4444"
//                     : isFocused
//                     ? theme.primary
//                     : theme.border,
//                 },
//               ]}
//             >
//               <View style={styles.countryCode}>
//                 <Text style={styles.flagIcon}>🇮🇳</Text>

//                 <Text
//                   style={[
//                     styles.countryCodeText,
//                     { color: theme.text },
//                   ]}
//                 >
//                   +91
//                 </Text>
//               </View>

//               <View
//                 style={[
//                   styles.divider,
//                   { backgroundColor: theme.border },
//                 ]}
//               />

//               <TextInput
//                 style={[styles.input, { color: theme.text }]}
//                 placeholder={t.auth.mobilePlaceholder}
//                 placeholderTextColor={theme.muted}
//                 keyboardType="number-pad"
//                 maxLength={10}
//                 value={phone}
//                 onChangeText={handlePhoneChange}
//                 onFocus={() => setIsFocused(true)}
//                 onBlur={() => setIsFocused(false)}
//               />

//               {/* ERROR ICON */}
//               {error !== "" && (
//                 <Ionicons
//                   name="alert-circle"
//                   size={20}
//                   color="#EF4444"
//                   style={styles.errorIcon}
//                 />
//               )}
//             </View>

//             {/* INLINE ERROR MESSAGE */}
//             <View style={styles.errorContainer}>
//               {error !== "" && (
//                 <Animated.View
//                   style={[
//                     styles.errorMessageWrapper,
//                     {
//                       opacity: fadeAnim,
//                     },
//                   ]}
//                 >
//                   <Ionicons
//                     name="alert-circle-outline"
//                     size={15}
//                     color="#EF4444"
//                   />

//                   <Text style={styles.errorText}>
//                     {error}
//                   </Text>
//                 </Animated.View>
//               )}
//             </View>

//             {/* GET OTP BUTTON */}
//             <TouchableOpacity
//               style={[
//                 styles.btn,
//                 { backgroundColor: theme.primary },
//                 loading && styles.btnDisabled,
//               ]}
//               onPress={handleGetOtp}
//               disabled={loading}
//               activeOpacity={0.85}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <>
//                   <Text style={styles.btnText}>Get OTP</Text>

//                   <Ionicons
//                     name="arrow-forward"
//                     size={18}
//                     color="#FFFFFF"
//                   />
//                 </>
//               )}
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
//     justifyContent: "center",
//     padding: 24,
//   },

//   card: {
//     borderRadius: 24,
//     padding: 28,
//     borderWidth: 1,
//     alignItems: "center",
//     elevation: 4,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 12,
//   },

//   logoBadge: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 20,
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: "900",
//     textAlign: "center",
//   },

//   subtitle: {
//     fontSize: 14,
//     textAlign: "center",
//     marginTop: 8,
//     marginBottom: 28,
//     lineHeight: 20,
//   },

//   inputWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderRadius: 16,
//     borderWidth: 1.5,
//     height: 56,
//     width: "100%",
//   },

//   countryCode: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//     paddingHorizontal: 14,
//   },

//   flagIcon: {
//     fontSize: 18,
//   },

//   countryCodeText: {
//     fontWeight: "800",
//     fontSize: 15,
//   },

//   divider: {
//     width: 1,
//     height: 24,
//   },

//   input: {
//     flex: 1,
//     height: "100%",
//     paddingHorizontal: 14,
//     fontSize: 16,
//     fontWeight: "700",
//   },

//   errorIcon: {
//     marginRight: 12,
//   },

//   errorContainer: {
//     width: "100%",
//     minHeight: 34,
//     justifyContent: "center",
//     marginBottom: 12,
//   },

//   errorMessageWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 6,
//   },

//   errorText: {
//     color: "#EF4444",
//     fontSize: 12,
//     fontWeight: "600",
//     flexShrink: 1,
//   },

//   btn: {
//     height: 52,
//     borderRadius: 16,
//     width: "100%",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 8,
//   },

//   btnDisabled: {
//     opacity: 0.7,
//   },

//   btnText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "800",
//   },
// });



import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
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
} from "react-native";
import * as Haptics from "expo-haptics";

import { useTranslation } from "@/hooks/useTranslation";
import { useTheme } from "../../context/ThemeContext";
import { API_AUTH_URL } from "@/constants/apiConfig";

const API_URL = API_AUTH_URL;

export default function RiderLogin() {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState("");

  // Entry animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  // Shake animation
  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Initial animation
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

  // Trigger error vibration and shake
  const triggerErrorEffect = () => {
    // Short vibration
    Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Error
    ).catch(() => {});

    // Reset previous animation
    shakeAnim.setValue(0);

    // Shake horizontally
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -6,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 6,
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

  // Handle phone input
  const handlePhoneChange = (value: string) => {
    setPhone(value);

    // Remove error as soon as user starts correcting
    if (error) {
      setError("");
    }
  };

  // Show inline error
  const showInlineError = (message: string) => {
    setError(message);
    triggerErrorEffect();
  };

  const handleGetOtp = async () => {
    const mobileNumber = phone.trim();

    // Validate phone number
    if (!/^[0-9]{10}$/.test(mobileNumber)) {
      showInlineError(t.auth.invalidMobile);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/loginthroughotp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-client-type": "mobile",
        },
        body: JSON.stringify({
          phone: mobileNumber,
          phoneNumber: mobileNumber,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || t.auth.failedToSendOtp);
      }

      router.push({
        pathname: "/(auth)/rider-otp",
        params: { phone: mobileNumber },
      });
    } catch (error: any) {
      showInlineError(
        error.message || t.auth.unableToSendOtp
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.background}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { translateX: shakeAnim },
                ],
              },
            ]}
          >
            {/* BRAND LOGO */}
            <View
              style={[
                styles.logoBadge,
                { backgroundColor: theme.primarySoft },
              ]}
            >
              <Ionicons
                name="bicycle"
                size={32}
                color={theme.primary}
              />
            </View>

            <Text style={[styles.title, { color: theme.text }]}>
              {t.auth.welcomeTitle}
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: theme.subText },
              ]}
            >
              {t.auth.welcomeSubtitle}
            </Text>

            {/* PHONE INPUT */}
            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor: theme.background,
                  borderColor: error
                    ? "#EF4444"
                    : isFocused
                    ? theme.primary
                    : theme.border,
                },
              ]}
            >
              <View style={styles.countryCode}>
                <Text style={styles.flagIcon}>🇮🇳</Text>

                <Text
                  style={[
                    styles.countryCodeText,
                    { color: theme.text },
                  ]}
                >
                  +91
                </Text>
              </View>

              <View
                style={[
                  styles.divider,
                  { backgroundColor: theme.border },
                ]}
              />

              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder={t.auth.mobilePlaceholder}
                placeholderTextColor={theme.muted}
                keyboardType="number-pad"
                maxLength={10}
                value={phone}
                onChangeText={handlePhoneChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />

              {/* ERROR ICON */}
              {error !== "" && (
                <Ionicons
                  name="alert-circle"
                  size={20}
                  color="#EF4444"
                  style={styles.errorIcon}
                />
              )}
            </View>

            {/* INLINE ERROR MESSAGE */}
            <View style={styles.errorContainer}>
              {error !== "" && (
                <Animated.View
                  style={[
                    styles.errorMessageWrapper,
                    {
                      opacity: fadeAnim,
                    },
                  ]}
                >
                  <Ionicons
                    name="alert-circle-outline"
                    size={15}
                    color="#EF4444"
                  />

                  <Text style={styles.errorText}>
                    {error}
                  </Text>
                </Animated.View>
              )}
            </View>

            {/* GET OTP BUTTON */}
            <TouchableOpacity
              style={[
                styles.btn,
                { backgroundColor: theme.primary },
                loading && styles.btnDisabled,
              ]}
              onPress={handleGetOtp}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.btnText}>
                    {t.auth.getOtp}
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={18}
                    color="#FFFFFF"
                  />
                </>
              )}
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
    justifyContent: "center",
    padding: 24,
  },

  card: {
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },

  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 28,
    lineHeight: 20,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1.5,
    height: 56,
    width: "100%",
  },

  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
  },

  flagIcon: {
    fontSize: 18,
  },

  countryCodeText: {
    fontWeight: "800",
    fontSize: 15,
  },

  divider: {
    width: 1,
    height: 24,
  },

  input: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: "700",
  },

  errorIcon: {
    marginRight: 12,
  },

  errorContainer: {
    width: "100%",
    minHeight: 34,
    justifyContent: "center",
    marginBottom: 12,
  },

  errorMessageWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  errorText: {
    color: "#EF4444",
    fontSize: 12,
    fontWeight: "600",
    flexShrink: 1,
  },

  btn: {
    height: 52,
    borderRadius: 16,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  btnDisabled: {
    opacity: 0.7,
  },

  btnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
