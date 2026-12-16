
// import React from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
// } from "react-native";

// import { useLanguage } from "../context/LanguageContext";
// import { useTheme } from "../context/ThemeContext";

// export default function LanguageSwitcher() {
//   const { language, setLanguage } = useLanguage();
//   const { theme } = useTheme();

//   return (
//     <View
//       style={[
//         styles.container,
//         {
//           backgroundColor: theme.card,
//           borderColor: theme.border,
//         },
//       ]}
//     >
//       <TouchableOpacity
//         activeOpacity={0.8}
//         onPress={() => setLanguage("en")}
//         style={[
//           styles.option,
//           language === "en" && {
//             backgroundColor: theme.primary,
//           },
//         ]}
//       >
//         <Text
//           style={[
//             styles.text,
//             {
//               color:
//                 language === "en"
//                   ? "#FFFFFF"
//                   : theme.subText,
//             },
//           ]}
//         >
//           En
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         activeOpacity={0.8}
//         onPress={() => setLanguage("hi")}
//         style={[
//           styles.option,
//           language === "hi" && {
//             backgroundColor: theme.primary,
//           },
//         ]}
//       >
//         <Text
//           style={[
//             styles.text,
//             {
//               color:
//                 language === "hi"
//                   ? "#FFFFFF"
//                   : theme.subText,
//             },
//           ]}
//         >
//           हिं
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 3,
//     borderRadius: 10,
//     borderWidth: 1,
//     alignSelf: "flex-start",
//   },
//   option: {
//     paddingVertical: 7,
//     paddingHorizontal: 13,
//     borderRadius: 7,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   text: {
//     fontSize: 12,
//     fontWeight: "600",
//   },
// });



import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";

import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const { theme } = useTheme();

  const flipAnim = useRef(new Animated.Value(0)).current;
  const isEnglish = language === "hi";

  useEffect(() => {
    flipAnim.setValue(0);
    console.log(language);
    Animated.timing(flipAnim, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [language]);

  // Front container moves backwards
  const frontTranslateX = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 13],
  });

  const frontTranslateY = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 5],
  });

  const frontScale = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.02],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.65],
  });

  // Back container comes forward
  const backTranslateX = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -13],
  });

  const backTranslateY = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 3],
  });

  const backScale = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => setLanguage(isEnglish ?"en":"hi")}
      style={styles.container}
    >
      {/* Previous front icon */}
      <Animated.View
        style={[
          styles.iconContainer,
          {
            zIndex: isEnglish ? 2 : 1,
            opacity: isEnglish ? 1 : backOpacity,
            transform: [
              {
                translateX: isEnglish
                  ? frontTranslateX
                  : backTranslateX,
              },
              {
                translateY: isEnglish
                  ? frontTranslateY
                  : backTranslateY,
              },
              {
                scale: isEnglish
                  ? frontScale
                  : backScale,
              },
            ],
          },
        ]}
      >
        <Text
          style={[
            styles.iconText,
            {
              color: isEnglish ?theme.muted:theme.primary,
              fontSize: isEnglish ?12:14,
            },
          ]}
        >
          EN
        </Text>
      </Animated.View>

      {/* Hindi icon */}
      <Animated.View
        style={[
          styles.iconContainer,
          {
            zIndex: isEnglish ? 1 : 2,
            opacity: isEnglish ? backOpacity : 1,
            transform: [
              {
                translateX: isEnglish
                  ? backTranslateX
                  : frontTranslateX,
              },
              {
                translateY: isEnglish
                  ? backTranslateY
                  : frontTranslateY,
              },
              {
                scale: isEnglish
                  ? backScale
                  : frontScale,
              },
            ],
          },
        ]}
      >
        <Text
          style={[
            styles.iconText,
            {
              color: isEnglish ?theme.primary:theme.muted ,
              fontSize: isEnglish ?16:12,
            },
          ]}
        >
          अ
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 48,
    height: 42,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    position: "absolute",
    width: 34,
    height: 34,
    left: 7,
    top: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontWeight: "900",
    textAlign: "center",
  },
});