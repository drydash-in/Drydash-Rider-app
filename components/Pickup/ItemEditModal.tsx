import React, { useEffect, useState } from "react";
import {
  BackHandler,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const CARE_OPTIONS = [
  "Stain removal",
  "Delicate fabric",
  "Hand wash",
  "Color bleeds",
  "Already damaged",
  "Do not iron",
];

type EditableItem = {
  scopeKey: string;
  label: string;
  photos: string[];
  careTags?: string[];
  specialInstructions?: string;
  color?: string;
  brand?: string;
};

type Props<T> = {
  item: T;
  theme: any;
  onSave: (item: T) => void;
  onClose: () => void;
  onAddPhotos: (addPhotos: (uris: string[]) => void) => void;
};

// Edit sheet for one item: photos, color, brand and special care.
// Changes reach the list only when the rider taps Save.
export default function ItemEditModal<T extends EditableItem>({
  item,
  theme,
  onSave,
  onClose,
  onAddPhotos,
}: Props<T>) {
  const insets = useSafeAreaInsets();
  const [photos, setPhotos] = useState(item.photos);
  const [tags, setTags] = useState(item.careTags ?? []);
  const [notes, setNotes] = useState(item.specialInstructions ?? "");
  const [color, setColor] = useState(item.color ?? "");
  const [brand, setBrand] = useState(item.brand ?? "");
  const [showCare, setShowCare] = useState(false);
  
  // Android back button closes the sheet
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [onClose]);

  // Uses the page's camera; confirmed photos are added here
  const openCamera = () =>
    onAddPhotos((uris) => setPhotos((prev) => [...prev, ...uris]));

  // Selects or unselects a care tag
  const toggleTag = (tag: string) =>
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  return (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.overlay}
        >
          <View
            style={[
              styles.sheet,
              { backgroundColor: theme.card, paddingBottom: insets.bottom + 14 },
            ]}
          >
            <View style={styles.row}>
              <Text style={[styles.title, { color: theme.text }]}>
                {item.label}
              </Text>
              <TouchableOpacity onPress={onClose} hitSlop={10}>
                <Ionicons name="close" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.grid}>
                {photos.map((uri) => (
                  <View key={uri}>
                    <Image source={{ uri }} style={styles.photo} />
                    <TouchableOpacity
                      style={[styles.remove, { backgroundColor: theme.danger }]}
                      onPress={() =>
                        setPhotos((prev) => prev.filter((p) => p !== uri))
                      }
                      hitSlop={8}
                    >
                      <Ionicons name="close" size={14} color="#fff" />
                    </TouchableOpacity>
                  </View>
                ))}
                <TouchableOpacity
                  style={[styles.photo, styles.add, { borderColor: theme.primary }]}
                  onPress={openCamera}
                >
                  <Ionicons name="camera-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
              </View>

              {[
                { label: "Color", value: color, set: setColor },
                { label: "Brand", value: brand, set: setBrand },
              ].map((field) => (
                <TextInput
                  key={field.label}
                  value={field.value}
                  onChangeText={field.set}
                  placeholder={field.label}
                  placeholderTextColor={theme.subText}
                  style={[
                    styles.field,
                    { color: theme.text, borderColor: theme.border },
                  ]}
                />
              ))}

              <TouchableOpacity
                style={[styles.careBtn, { borderColor: theme.primary }]}
                onPress={() => setShowCare((v) => !v)}
              >
                <Text style={{ color: theme.primary, fontWeight: "700" }}>
                  Special care{tags.length || notes ? " (added)" : ""}
                </Text>
              </TouchableOpacity>

              {showCare && (
                <>
                  <View style={styles.grid}>
                    {CARE_OPTIONS.map((tag) => {
                      const active = tags.includes(tag);
                      return (
                        <TouchableOpacity
                          key={tag}
                          onPress={() => toggleTag(tag)}
                          style={[
                            styles.chip,
                            {
                              borderColor: theme.primary,
                              backgroundColor: active ? theme.primary : "transparent",
                            },
                          ]}
                        >
                          <Text style={{ color: active ? "#fff" : theme.text }}>
                            {tag}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  <TextInput
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="e.g. Coffee stain on left sleeve"
                    placeholderTextColor={theme.subText}
                    multiline
                    style={[
                      styles.input,
                      { color: theme.text, borderColor: theme.border },
                    ]}
                  />
                </>
              )}
            </ScrollView>

            <TouchableOpacity
              disabled={!photos.length}
              onPress={() =>
                onSave({
                  ...item,
                  photos,
                  careTags: tags,
                  color: color.trim(),
                  brand: brand.trim(),
                  specialInstructions: notes.trim(),
                })
              }
              style={[
                styles.save,
                { backgroundColor: photos.length ? theme.primary : theme.muted },
              ]}
            >
              <Text style={styles.white}>
                {photos.length ? "Save item" : "Add at least 1 photo"}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
    elevation: 20,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  sheet: {
    maxHeight: "85%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  title: { flex: 1, fontSize: 18, fontWeight: "800" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 14 },
  photo: { width: 80, height: 80, borderRadius: 12 },
  remove: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  add: {
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  field: { marginTop: 12, borderWidth: 1, borderRadius: 12, padding: 12 },
  careBtn: {
    marginTop: 16,
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: "center",
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    marginTop: 12,
    minHeight: 80,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    textAlignVertical: "top",
  },
  save: { marginTop: 14, padding: 14, borderRadius: 14, alignItems: "center" },
  white: { color: "#fff", fontWeight: "700" },
});