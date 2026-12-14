
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";

type AlertVariant = "success" | "error" | "warning" | "info" | "confirm";

type AlertButton = {
  text: string;
  onPress?: () => void;
  style?: "primary" | "secondary" | "destructive";
  closeOnPress?: boolean;
};

type Props = {
  visible: boolean;
  title: string;
  message: string;
  variant?: AlertVariant;
  buttons?: AlertButton[];
  onClose: () => void;
  dismissible?: boolean;
};

export default function InAppAlert({
  visible,
  title,
  message,
  variant = "info",
  buttons = [{ text: "OK", style: "primary" }],
  onClose,
  dismissible = true,
}: Props) {
  const { theme, isDark } = useTheme();

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  const alertConfig = {
    success: {
      icon: "checkmark-circle",
      color: theme.success,
      softColor: theme.primarySoft,
      label: "SUCCESS",
    },
    error: {
      icon: "close-circle",
      color: theme.danger,
      softColor: theme.dangerSoft,
      label: "ERROR",
    },
    warning: {
      icon: "warning",
      color: theme.warning,
      softColor: theme.primarySoft,
      label: "WARNING",
    },
    info: {
      icon: "information-circle",
      color: theme.primary,
      softColor: theme.primarySoft,
      label: "INFORMATION",
    },
    confirm: {
      icon: "help-circle",
      color: theme.primary,
      softColor: theme.primarySoft,
      label: "CONFIRMATION",
    },
  } as const;

  const config = alertConfig[variant];

  useEffect(() => {
    if (visible) {
      opacity.setValue(0);
      scale.setValue(0.9);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 7,
          tension: 80,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      opacity.setValue(0);
      scale.setValue(0.9);
    }

    return () => {
      opacity.stopAnimation();
      scale.stopAnimation();
    };
  }, [visible, opacity, scale]);

  const handleButtonPress = (button: AlertButton) => {
    button.onPress?.();

    if (button.closeOnPress !== false) {
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {
        if (dismissible) onClose();
      }}
    >
      <View
        style={[
          styles.overlay,
          {
            backgroundColor: isDark
              ? "rgba(0,0,0,0.75)"
              : "rgba(41,41,41,0.45)",
          },
        ]}
      >
        <Animated.View
          style={[
            styles.container,
            {
              opacity,
              transform: [{ scale }],
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          {/* Content */}
          <View style={styles.content}>

            {/* Information Label + Close Button */}
            <View style={styles.titleHeader}>
              <Text style={[styles.label, { color: config.color }]}>
                {config.label}
              </Text>

              {dismissible && (
                <Pressable
                  onPress={onClose}
                  style={({ pressed }) => [
                    styles.closeButton,
                    {
                      backgroundColor: theme.primarySoft,
                      opacity: pressed ? 0.65 : 1,
                    },
                  ]}
                  hitSlop={10}
                >
                  <Ionicons
                    name="close"
                    size={19}
                    color={theme.muted}
                  />
                </Pressable>
              )}
            </View>

            {/* Title */}
            <Text style={[styles.title, { color: theme.text }]}>
              {title}
            </Text>

            {/* Message */}
            <Text style={[styles.message, { color: theme.subText }]}>
              {message}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            {buttons.map((button, index) => {
              const buttonStyle = button.style ?? "primary";

              return (
                <Pressable
                  key={`${button.text}-${index}`}
                  onPress={() => handleButtonPress(button)}
                  style={({ pressed }) => [
                    styles.button,

                    buttonStyle === "primary" && {
                      backgroundColor: pressed
                        ? theme.primaryDark
                        : theme.primary,
                    },

                    buttonStyle === "secondary" && {
                      backgroundColor: theme.primarySoft,
                      borderColor: theme.border,
                      borderWidth: 1,
                    },

                    buttonStyle === "destructive" && {
                      backgroundColor: theme.danger,
                    },

                    pressed && styles.pressedButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      buttonStyle === "secondary" && {
                        color: theme.primary,
                      },
                    ]}
                  >
                    {button.text}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },

  container: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    elevation: 20,
    overflow: "hidden",
  },

  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  titleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  content: {
    marginTop: 0,
  },

  label: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 7,
  },

  message: {
    fontSize: 14,
    lineHeight: 21,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },

  button: {
    flex: 1,
    minHeight: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  pressedButton: {
    opacity: 0.8,
  },
});