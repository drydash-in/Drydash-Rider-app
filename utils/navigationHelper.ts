import { Alert, Linking, Platform } from "react-native";

/**
 * Open Google Maps / Native Maps app for turn-by-turn navigation from rider's current location
 */
// export const openMapsNavigation = async (
//   lat?: number,
//   lng?: number,
//   address?: string,
//   label?: string
// ) => {
//   let url = "";

//   if (lat && lng && lat !== 0 && lng !== 0) {
//     if (Platform.OS === "android") {
//       url = `google.navigation:q=${lat},${lng}`;
//     } else if (Platform.OS === "ios") {
//       url = `maps://app?daddr=${lat},${lng}&dirflg=d`;
//     } else {
//       url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
//     }
//   } else if (address && address.trim().length > 0) {
//     const encodedAddress = encodeURIComponent(address.trim());
//     url = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
//   } else {
//     Alert.alert(
//       "Navigation Unavailable",
//       "Location coordinates or address are missing for this task."
//     );
//     return;
//   }

//   try {
//     const supported = await Linking.canOpenURL(url);
//     if (supported) {
//       await Linking.openURL(url);
//     } else {
//       // Fallback web URL
//       const webUrl =
//         lat && lng && lat !== 0 && lng !== 0
//           ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`
//           : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//               address || ""
//             )}`;
//       await Linking.openURL(webUrl);
//     }
//   } catch (error) {
//     const webUrl =
//       lat && lng && lat !== 0 && lng !== 0
//         ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`
//         : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//             address || ""
//           )}`;
//     Linking.openURL(webUrl).catch(() => {
//       Alert.alert("Error", "Could not open maps application.");
//     });
//   }
// };



// import { Linking, Platform } from "react-native";

type NavigationAlert = (options: {
  title: string;
  message: string;
  type: "warning" | "error";
}) => void;

export const openMapsNavigation = async (
  lat?: number,
  lng?: number,
  address?: string,
  label?: string,
  showAlert?: NavigationAlert
) => {
  const hasCoordinates =
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180 &&
    !(lat === 0 && lng === 0);

  const cleanAddress = address?.trim();

  if (!hasCoordinates && !cleanAddress) {
    showAlert?.({
      title: "Navigation Unavailable",
      message: "Customer location coordinates or address are missing.",
      type: "warning",
    });
    return;
  }

  const destination = hasCoordinates
    ? `${lat},${lng}`
    : encodeURIComponent(cleanAddress!);

  const webUrl =
    `https://www.google.com/maps/dir/?api=1` +
    `&destination=${destination}&travelmode=driving`;

  const androidUrl = `google.navigation:q=${destination}&mode=d`;

  const iosUrl = `maps://?daddr=${destination}&dirflg=d`;

  try {
    if (Platform.OS === "android") {
      try {
        await Linking.openURL(androidUrl);
      } catch {
        await Linking.openURL(webUrl);
      }
      return;
    }

    if (Platform.OS === "ios") {
      try {
        await Linking.openURL(iosUrl);
      } catch {
        await Linking.openURL(webUrl);
      }
      return;
    }

    await Linking.openURL(webUrl);

  } catch (error) {
    console.error("Navigation Error:", error);

    showAlert?.({
      title: "Navigation Error",
      message: "Could not open Maps. Please try again.",
      type: "error",
    });
  }
};
