import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export type SelectedItem = {
  scopeKey: string;
  itemId: string;
  label: string;
  price: number;
  photos: string[];
};

type Props = {
  items: SelectedItem[];
  theme: {
    background: string;
    border: string;
    text: string;
    subText: string;
    danger: string;
  };
  photoCountLabel: string;
  onRemove: (scopeKey: string) => void;
  onPressItem: (item: SelectedItem) => void;
  formatCurrency: (amount: number) => string;
};

export default function SelectedItemList({
  items,
  theme,
  photoCountLabel,
  onRemove,
  onPressItem,
  formatCurrency,
}: Props) {
  if (items.length === 0) return null;

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <TouchableOpacity
          key={item.scopeKey}
          style={[
            styles.capturedCard,
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
            },
          ]}
          onPress={() => onPressItem(item)}
          activeOpacity={0.7}
        >
          {item.photos[0] ? (
            <Image
              source={{ uri: item.photos[0] }}
              style={styles.capturedThumb}
            />
          ) : (
            <View
              style={[
                styles.capturedThumb,
                styles.emptyImage,
                { backgroundColor: theme.border },
              ]}
            >
              <Ionicons
                name="image-outline"
                size={22}
                color={theme.subText}
              />
            </View>
          )}

          <View style={styles.itemInfo}>
            <Text
              style={[styles.itemTitle, { color: theme.text }]}
              numberOfLines={1}
            >
              {item.label}
            </Text>

            <Text style={[styles.itemMeta, { color: theme.subText }]}>
              {photoCountLabel.replace(
                "{count}",
                String(item.photos.length)
              )}{" "}
              • {formatCurrency(item.price)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.deleteIconBtn}
            onPress={(event) => {
              event.stopPropagation?.();
              onRemove(item.scopeKey);
            }}
            activeOpacity={0.7}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color={theme.danger}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  capturedCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderWidth: 1,
    borderRadius: 12,
    gap: 12,
  },
  capturedThumb: {
    width: 54,
    height: 54,
    borderRadius: 9,
  },
  emptyImage: {
    justifyContent: "center",
    alignItems: "center",
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemMeta: {
    fontSize: 12,
    marginTop: 5,
  },
  deleteIconBtn: {
    padding: 8,
  },
});
