// import { Ionicons } from "@expo/vector-icons";
// import React, { useEffect, useRef } from "react";
// import {
//     Animated,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// type Props = {
//   visible: boolean;
//   title: string;
//   message: string;
//   duration?: number; // ms
//   onClose: () => void;
// };

// export default function InAppToast({
//   visible,
//   title,
//   message,
//   duration = 5000, // ✅ default 2 sec
//   onClose,
// }: Props) {
//   const opacity = useRef(new Animated.Value(0)).current;
//   const scale = useRef(new Animated.Value(0.95)).current;
//   const progress = useRef(new Animated.Value(1)).current;

//   const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   useEffect(() => {
//     if (!visible) return;

//     // ✅ clear old timer if any
//     if (hideTimerRef.current) {
//       clearTimeout(hideTimerRef.current);
//       hideTimerRef.current = null;
//     }

//     // ✅ stop previous animations (important)
//     opacity.stopAnimation();
//     scale.stopAnimation();
//     progress.stopAnimation();

//     // reset progress
//     progress.setValue(1);

//     // animate in
//     Animated.parallel([
//       Animated.timing(opacity, {
//         toValue: 1,
//         duration: 150,
//         useNativeDriver: true,
//       }),
//       Animated.timing(scale, {
//         toValue: 1,
//         duration: 150,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     // animate progress bar
//     Animated.timing(progress, {
//       toValue: 0,
//       duration,
//       useNativeDriver: false,
//     }).start();

//     // ✅ manual timer to close after duration
//     hideTimerRef.current = setTimeout(() => {
//       onClose();
//     }, duration);

//     return () => {
//       if (hideTimerRef.current) {
//         clearTimeout(hideTimerRef.current);
//         hideTimerRef.current = null;
//       }
//     };
//   }, [visible, duration]);

//   useEffect(() => {
//     if (!visible) {
//       // animate out
//       Animated.parallel([
//         Animated.timing(opacity, {
//           toValue: 0,
//           duration: 120,
//           useNativeDriver: true,
//         }),
//         Animated.timing(scale, {
//           toValue: 0.95,
//           duration: 120,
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

//   return (
//     <View style={styles.overlay}>
//       <Animated.View
//         style={[
//           styles.modal,
//           {
//             opacity,
//             transform: [{ scale }],
//           },
//         ]}
//       >
//         <View style={styles.headerRow}>
//           <View style={{ flex: 1 }}>
//             <Text style={styles.title}>{title}</Text>
//             <Text style={styles.message}>{message}</Text>
//           </View>

//           <TouchableOpacity
//             onPress={() => {
//               // ✅ clear timer on manual close
//               if (hideTimerRef.current) {
//                 clearTimeout(hideTimerRef.current);
//                 hideTimerRef.current = null;
//               }
//               onClose();
//             }}
//             style={styles.closeBtn}
//           >
//             <Ionicons name="close" size={22} color="#fff" />
//           </TouchableOpacity>
//         </View>

//         <View style={styles.progressTrack}>
//           <Animated.View
//             style={[styles.progressFill, { width: progressWidth }]}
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
//   },
//   modal: {
//     width: "92%",
//     maxWidth: 420,
//     paddingVertical: 22,
//     paddingHorizontal: 20,
//     borderRadius: 10, // ✅ more square
//     backgroundColor: "#111827",
//     borderWidth: 1,
//     borderColor: "#374151",
//   },
//   headerRow: {
//     flexDirection: "row",
//     gap: 10,
//     alignItems: "flex-start",
//   },
// closeBtn: {
//   width: 40,
//   height: 40,
//   borderRadius: 8, // ✅ squarer button too
//   backgroundColor: "#1F2937",
//   alignItems: "center",
//   justifyContent: "center",
// },

//   title: {
//     fontSize: 18,
//     fontWeight: "900",
//     color: "#fff",
//     marginBottom: 6,
//   },
//   message: {
//     fontSize: 15,
//     color: "#D1D5DB",
//     lineHeight: 20,
//   },
// progressTrack: {
//   height: 6,
//   backgroundColor: "#374151",
//   borderRadius: 999,
//   overflow: "hidden",
//   marginTop: 16,
// },
// progressFill: {
//   height: 6,
//   backgroundColor: "#22C55E",
// },
// });




// components/notifications/InAppToast.tsx

import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useTheme } from "@/context/ThemeContext";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  duration?: number;
  onClose: () => void;
};

export default function InAppToast({
  visible,
  title,
  message,
  duration = 5000,
  onClose,
}: Props) {
  const { theme, isDark } = useTheme();

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  // Progress starts full and decreases towards zero.
  const progress = useRef(new Animated.Value(0)).current;

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!visible) return;

    clearHideTimer();

    opacity.stopAnimation();
    scale.stopAnimation();
    progress.stopAnimation();

    // Reset progress to full width.
    progress.setValue(0);

    // Toast entrance animation.
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        speed: 20,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start();

    // Left-to-right progress animation:
    // The left edge stays fixed while the right edge moves left.
    Animated.timing(progress, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start();

    hideTimerRef.current = setTimeout(() => {
      onClose();
    }, duration);

    return () => {
      clearHideTimer();
    };
  }, [visible, duration]);

  useEffect(() => {
    if (!visible) {
      clearHideTimer();

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.95,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const toastBackground = theme.card;
  const secondaryBackground = isDark
    ? theme.background
    : theme.primarySoft;

  return (
    <View
      pointerEvents="box-none"
      style={styles.overlay}
    >
      <Animated.View
        style={[
          styles.modal,
          {
            backgroundColor: toastBackground,
            borderColor: theme.border,
            opacity,
            transform: [{ scale }],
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
              name="notifications"
              size={22}
              color={theme.primary}
            />
          </View>

          <View style={styles.content}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
              ]}
            >
              {title}
            </Text>

            <Text
              style={[
                styles.message,
                { color: theme.subText },
              ]}
            >
              {message}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              clearHideTimer();
              onClose();
            }}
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
    justifyContent: "center",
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

  message: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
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