
// import { Ionicons } from "@expo/vector-icons";
// import React, { useEffect, useRef } from "react";
// import {
//   Animated,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { useTheme } from "@/context/ThemeContext";
// import { useTranslation } from "@/hooks/useTranslation";

// type Props = {
//   visible: boolean;
//   title: string;
//   message: string;
//   duration?: number;
//   onClose: () => void;
// };

// export default function InAppToast({
//   visible,
//   title,
//   message,
//   duration = 5000,
//   onClose,
// }: Props) {
//   const { theme, isDark } = useTheme();
//   const { t, language } = useTranslation();

//   // Detect selected app language
//   const isHindi = language === "hi";

//   const opacity = useRef(new Animated.Value(0)).current;
//   const scale = useRef(new Animated.Value(0.95)).current;
//   const progress = useRef(new Animated.Value(0)).current;

//   const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const clearHideTimer = () => {
//     if (hideTimerRef.current) {
//       clearTimeout(hideTimerRef.current);
//       hideTimerRef.current = null;
//     }
//   };

//   useEffect(() => {
//     if (!visible) return;

//     clearHideTimer();

//     opacity.stopAnimation();
//     scale.stopAnimation();
//     progress.stopAnimation();

//     progress.setValue(0);

//     // Toast entrance animation
//     Animated.parallel([
//       Animated.timing(opacity, {
//         toValue: 1,
//         duration: 180,
//         useNativeDriver: true,
//       }),
//       Animated.spring(scale, {
//         toValue: 1,
//         speed: 20,
//         bounciness: 4,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     // Progress fills from left to right
//     Animated.timing(progress, {
//       toValue: 1,
//       duration,
//       useNativeDriver: false,
//     }).start();

//     // Automatically close toast after duration
//     hideTimerRef.current = setTimeout(() => {
//       onClose();
//     }, duration);

//     return () => {
//       clearHideTimer();
//     };
//   }, [visible, duration]);

//   useEffect(() => {
//     if (!visible) {
//       clearHideTimer();

//       Animated.parallel([
//         Animated.timing(opacity, {
//           toValue: 0,
//           duration: 150,
//           useNativeDriver: true,
//         }),
//         Animated.timing(scale, {
//           toValue: 0.95,
//           duration: 150,
//           useNativeDriver: true,
//         }),
//       ]).start();
//     }
//   }, [visible]);

//   if (!visible) return null;

//   const progressWidth = progress.interpolate({
//     inputRange: [0, 1],
//     outputRange: ["0%", "100%"],
//   });

//   const toastBackground = theme.card;

//   const secondaryBackground = isDark
//     ? theme.background
//     : theme.primarySoft;

//   return (
//     <View pointerEvents="box-none" style={styles.overlay}>
//       <Animated.View
//         style={[
//           styles.modal,
//           {
//             backgroundColor: toastBackground,
//             borderColor: theme.border,
//             opacity,
//             transform: [{ scale }],
//           },
//         ]}
//       >
//         <View style={styles.headerRow}>
//           <View
//             style={[
//               styles.iconContainer,
//               { backgroundColor: secondaryBackground },
//             ]}
//           >
//             <Ionicons
//               name="notifications"
//               size={22}
//               color={theme.primary}
//             />
//           </View>

//           <View style={styles.content}>
//             <Text
//               style={[
//                 styles.title,
//                 { color: theme.text },
//                 isHindi && styles.hindiTitle,
//               ]}
//             >
//               {title || t.notifications.title}
//             </Text>

//             <Text
//               style={[
//                 styles.message,
//                 { color: theme.subText },
//                 isHindi && styles.hindiMessage,
//               ]}
//             >
//               {message || t.notifications.emptyMessage}
//             </Text>
//           </View>

//           <TouchableOpacity
//             activeOpacity={0.7}
//             onPress={() => {
//               clearHideTimer();
//               onClose();
//             }}
//             style={[
//               styles.closeBtn,
//               { backgroundColor: secondaryBackground },
//             ]}
//           >
//             <Ionicons
//               name="close"
//               size={21}
//               color={theme.primary}
//             />
//           </TouchableOpacity>
//         </View>

//         <View
//           style={[
//             styles.progressTrack,
//             {
//               backgroundColor: isDark
//                 ? theme.border
//                 : "#FDEAEA",
//             },
//           ]}
//         >
//           <Animated.View
//             style={[
//               styles.progressFill,
//               {
//                 width: progressWidth,
//                 backgroundColor: theme.primary,
//                 alignSelf: "flex-start",
//               },
//             ]}
//           />
//         </View>
//       </Animated.View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: "center",
//     justifyContent: "center",
//     zIndex: 99999,
//     elevation: 999,
//   },

//   modal: {
//     width: "92%",
//     maxWidth: 420,
//     paddingVertical: 20,
//     paddingHorizontal: 18,
//     borderRadius: 14,
//     borderWidth: 1,
//     elevation: 8,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },
//     shadowOpacity: 0.15,
//     shadowRadius: 10,
//   },

//   headerRow: {
//     flexDirection: "row",
//     gap: 12,
//     alignItems: "flex-start",
//   },

//   iconContainer: {
//     width: 42,
//     height: 42,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   content: {
//     flex: 1,
//     paddingTop: 2,
//   },

//   title: {
//     fontSize: 17,
//     fontWeight: "800",
//     marginBottom: 5,
//   },

//   hindiTitle: {
//     fontSize: 19,
//     fontWeight: "800",
//     lineHeight: 27,
//   },

//   message: {
//     fontSize: 14,
//     lineHeight: 20,
//     fontWeight: "500",
//   },

//   hindiMessage: {
//     fontSize: 15,
//     lineHeight: 24,
//   },

//   closeBtn: {
//     width: 34,
//     height: 34,
//     borderRadius: 10,
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   progressTrack: {
//     height: 5,
//     borderRadius: 999,
//     overflow: "hidden",
//     marginTop: 18,
//   },

//   progressFill: {
//     height: 5,
//     borderRadius: 999,
//   },
// });



import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useTheme } from "@/context/ThemeContext";
import { useTranslation } from "@/hooks/useTranslation";

type NotificationPosition = "top" | "bottom";
type NotificationVariant = "success" | "error" | "warning" | "info";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  duration?: number;
  position?: NotificationPosition;
  variant?: NotificationVariant;
  onClose: () => void;
};

const ENTER_DURATION = 350;
const EXIT_DURATION = 300;

export default function InAppToast({
  visible,
  title,
  message,
  duration = 2000,
  position = "top",
  variant = "info",
  onClose,
}: Props) {
  const { theme, isDark } = useTheme();
  const { t, language } = useTranslation();

  const isHindi = language === "hi";

  const [mounted, setMounted] = useState(visible);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-160)).current;
  const progress = useRef(new Animated.Value(0)).current;

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDismissingRef = useRef(false);

  const isTop = position === "top";

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const resetAnimation = () => {
    opacity.stopAnimation();
    translateY.stopAnimation();
    progress.stopAnimation();

    opacity.setValue(0);
    translateY.setValue(isTop ? -160 : 160);
    progress.setValue(0);
  };

  // Exit animation
  const dismissNotification = (shouldNotify = true) => {
    if (isDismissingRef.current) return;

    isDismissingRef.current = true;
    clearHideTimer();

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: EXIT_DURATION,
        useNativeDriver: true,
      }),

      Animated.timing(translateY, {
        toValue: isTop ? -160 : 160,
        duration: EXIT_DURATION,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setMounted(false);

        if (shouldNotify) {
          onClose();
        }
      }
    });
  };

  useEffect(() => {
    if (!visible) {
      if (mounted) {
        dismissNotification(false);
      }

      return;
    }

    clearHideTimer();

    isDismissingRef.current = false;
    setMounted(true);

    resetAnimation();

    // Entrance animation
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: ENTER_DURATION,
        useNativeDriver: true,
      }),

      Animated.spring(translateY, {
        toValue: 0,
        speed: 18,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (!finished) return;

      // Progress bar runs during the visible duration
      Animated.timing(progress, {
        toValue: 1,
        duration,
        useNativeDriver: false,
      }).start();

      // Automatically dismiss after the selected duration
      hideTimerRef.current = setTimeout(() => {
        dismissNotification(true);
      }, duration);
    });

    return () => {
      clearHideTimer();

      opacity.stopAnimation();
      translateY.stopAnimation();
      progress.stopAnimation();
    };
  }, [visible, title, message, duration, position]);

  // Icon based on notification type
  const notificationIcon = {
    success: "checkmark-circle",
    error: "alert-circle",
    warning: "warning",
    info: "notifications",
  } as const;

  if (!mounted) return null;

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const secondaryBackground = isDark
    ? theme.background
    : theme.primarySoft;

  return (
    <View pointerEvents="box-none" style={styles.overlay}>
      <Animated.View
        pointerEvents="auto"
        style={[
          styles.modal,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        <View style={styles.headerRow}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: secondaryBackground },
            ]}
          >
            <Ionicons
              name={notificationIcon[variant]}
              size={22}
              color={theme.primary}
            />
          </View>

          <View style={styles.content}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
                isHindi && styles.hindiTitle,
              ]}
            >
              {title || t.notifications.title}
            </Text>

            <Text
              style={[
                styles.message,
                { color: theme.subText },
                isHindi && styles.hindiMessage,
              ]}
            >
              {message || t.notifications.emptyMessage}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => dismissNotification(true)}
            style={[
              styles.closeBtn,
              { backgroundColor: secondaryBackground },
            ]}
          >
            <Ionicons
              name="close"
              size={21}
              color={theme.primary}
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.progressTrack,
            {
              backgroundColor: isDark
                ? theme.border
                : "#FDEAEA",
            },
          ]}
        >
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressWidth,
                backgroundColor: theme.primary,
                alignSelf: "flex-start",
              },
            ]}
          />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 55,
    zIndex: 99999,
    elevation: 999,
  },

  modal: {
    width: "92%",
    maxWidth: 420,
    paddingVertical: 20,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  headerRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    flex: 1,
    paddingTop: 2,
  },

  title: {
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 5,
  },

  hindiTitle: {
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 27,
  },

  message: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
  },

  hindiMessage: {
    fontSize: 15,
    lineHeight: 24,
  },

  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  progressTrack: {
    height: 5,
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 18,
  },

  progressFill: {
    height: 5,
    borderRadius: 999,
  },
});