// import { RiderHeader } from "@/components/layout/RiderHeader";
// import { useNotification } from "@/context/NotificationContext";
// import { useAuth } from "@/context/useAuth";
// import { Ionicons } from "@expo/vector-icons";
// import { router, useFocusEffect } from "expo-router";
// import { useCallback, useState } from "react";
// import {
//   RefreshControl,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { useTheme } from "../../../context/ThemeContext";
// import { API_V1_BASE_URL } from "@/constants/apiConfig";

// const API_URL = API_V1_BASE_URL;

// export default function Notifications() {
//   const { user } = useAuth();
//   const { theme } = useTheme();
//   const { notifications: liveNotifications } = useNotification();

//   const [notifications, setNotifications] = useState<any[]>([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [refreshing, setRefreshing] = useState(false);
//   const [loading, setLoading] = useState(true);

//   /* ================= FETCH ================= */

//   const fetchNotifications = async () => {
//     if (!user?._id) return;

//     try {
//       setLoading(true);

//       const res = await fetch(`${API_URL}/notifications/${user._id}`);
//       const data = await res.json();

//       // Merge API + live notifications
//       // const merged = [...(data.data || []), ...liveNotifications];
//       const merged = [...(data.data || [])];

//       const unique = merged.filter(
//         (item, index, self) =>
//           index === self.findIndex((t) => t._id === item._id),
//       );

//       setNotifications(unique);
//       setUnreadCount(data.unreadCount || 0);
//     } catch (err) {
//       console.log("Notification fetch error", err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchNotifications();
//     }, [user?._id, liveNotifications]),
//   );

//   /* ================= MARK READ ================= */

//   const markAsRead = async (id: string) => {
//     try {
//       await fetch(`${API_URL}/notifications/read/${id}`, {
//         method: "PATCH",
//       });

//       setNotifications((prev) =>
//         prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)),
//       );
//     } catch (err) {
//       console.log("Mark read error", err);
//     }
//   };

//   /* ================= OPEN ================= */

//   const openNotification = (notification: any) => {
//     markAsRead(notification._id);

//     const data = notification.data;

//     if (data?.pickupId) {
//       router.push(`/(rider)/order/pickup/${data.pickupId}`);
//       return;
//     }

//     if (data?.orderId) {
//       router.push(`/(rider)/order/delivered/${data.orderId}`);
//       return;
//     }
//   };

//   /* ================= UI ================= */

//   return (
//     <>
//       <RiderHeader />

//       {/* EMPTY STATE */}
//       {!loading && notifications.length === 0 ? (
//         <View style={[styles.emptyWrap, { backgroundColor: theme.background }]}>
//           <Ionicons
//             name="notifications-outline"
//             size={50}
//             color={theme.subText}
//           />
//           <Text style={[styles.emptyTitle, { color: theme.text }]}>
//             No notifications yet
//           </Text>
//           <Text style={[styles.emptySub, { color: theme.subText }]}>
//             New pickup or delivery alerts will appear here
//           </Text>
//         </View>
//       ) : (
//         <ScrollView
//           style={{ flex: 1, backgroundColor: theme.background }}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={() => {
//                 setRefreshing(true);
//                 fetchNotifications();
//               }}
//               tintColor={theme.primary}
//             />
//           }
//           contentContainerStyle={{ paddingTop: 16, paddingBottom: 120 }}
//         >
//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               paddingHorizontal: 16,
//               paddingTop: 10,
//               backgroundColor: theme.background,
//             }}
//           >
//             {/* Back Button */}
//             <TouchableOpacity onPress={() => router.back()}>
//               <Ionicons name="arrow-back" size={24} color={theme.text} />
//             </TouchableOpacity>

//             {/* Title */}
//             <Text
//               style={{
//                 fontSize: 18,
//                 fontWeight: "900",
//                 marginLeft: 12,
//                 color: theme.text,
//               }}
//             >
//               Notifications
//             </Text>
//           </View>

//           {notifications.map((n) => {
//             const isPickup = n.type === "pickup_assigned";

//             return (
//               <TouchableOpacity
//                 key={n._id}
//                 activeOpacity={0.9}
//                 style={[
//                   styles.card,
//                   {
//                     backgroundColor: theme.card,
//                     borderColor: theme.border,
//                     opacity: n.isRead ? 0.6 : 1,
//                   },
//                 ]}
//                 onPress={() => openNotification(n)}
//               >
//                 <View style={styles.iconWrap}>
//                   <Ionicons
//                     name={isPickup ? "cube" : "bicycle"}
//                     size={20}
//                     color={theme.primary}
//                   />
//                 </View>

//                 <View style={{ flex: 1 }}>
//                   <Text style={[styles.titleText, { color: theme.text }]}>
//                     {n.title}
//                   </Text>

//                   <Text style={[styles.message, { color: theme.subText }]}>
//                     {n.message}
//                   </Text>

//                   <Text style={[styles.time, { color: theme.subText }]}>
//                     {new Date(n.createdAt).toLocaleString()}
//                   </Text>
//                 </View>

//                 {!n.isRead && <View style={styles.unreadDot} />}
//               </TouchableOpacity>
//             );
//           })}
//         </ScrollView>
//       )}
//     </>
//   );
// }

/* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   header: {
//     paddingHorizontal: 16,
//     marginBottom: 12,
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   title: {
//     fontSize: 20,
//     fontWeight: "900",
//   },

//   badge: {
//     backgroundColor: "#DCFCE7",
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 999,
//     marginLeft: 10,
//   },

//   badgeText: {
//     fontWeight: "800",
//     color: "#16A34A",
//     fontSize: 12,
//   },

//   card: {
//     marginHorizontal: 16,
//     padding: 14,
//     borderRadius: 16,
//     borderWidth: 1,
//     flexDirection: "row",
//     marginBottom: 12,
//   },

//   iconWrap: {
//     width: 42,
//     height: 42,
//     borderRadius: 12,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#ECFEFF",
//     marginRight: 12,
//   },

//   titleText: {
//     fontWeight: "800",
//     fontSize: 14,
//     marginBottom: 4,
//   },

//   message: {
//     fontSize: 13,
//     marginBottom: 4,
//   },

//   time: {
//     fontSize: 11,
//   },

//   unreadDot: {
//     width: 10,
//     height: 10,
//     borderRadius: 10,
//     backgroundColor: "#16A34A",
//     alignSelf: "center",
//   },

//   emptyWrap: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 32,
//   },

//   emptyTitle: {
//     fontSize: 16,
//     fontWeight: "800",
//     marginTop: 10,
//   },

//   emptySub: {
//     fontSize: 13,
//     textAlign: "center",
//     marginTop: 4,
//   },
// });



import { RiderHeader } from "@/components/layout/RiderHeader";
import { useNotification } from "@/context/NotificationContext";
import { useAuth } from "@/context/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useTheme } from "../../../context/ThemeContext";
import { API_V1_BASE_URL } from "@/constants/apiConfig";

const API_URL = API_V1_BASE_URL;

export default function Notifications() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { t, language } = useTranslation();
  const { notifications: liveNotifications } = useNotification();

  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // LEFT-TO-RIGHT LOADING BAR
  const progress = useRef(new Animated.Value(0)).current;
  const { width: screenWidth } = useWindowDimensions();

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, screenWidth],
  });

  useEffect(() => {
    if (loading) {
      progress.setValue(0);

      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(progress, {
            toValue: 1,
            duration: 700,
            useNativeDriver: false,
          }),
          Animated.timing(progress, {
            toValue: 0,
            duration:0,
            useNativeDriver: false,
          }),
        ])
      );

      animation.start();

      return () => {
        animation.stop();
        progress.stopAnimation();
      };
    } else {
      progress.stopAnimation();
      progress.setValue(0);
    }
  }, [loading, progress]);

  /* ================= FETCH ================= */

  const fetchNotifications = async () => {
    if (!user?._id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/notifications/${user._id}`);
      const data = await res.json();

      // Merge API + live notifications
      // const merged = [...(data.data || []), ...liveNotifications];
      const merged = [...(data.data || [])];

      const unique = merged.filter(
        (item, index, self) =>
          index === self.findIndex((t) => t._id === item._id)
      );

      setNotifications(unique);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.log("Notification fetch error", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, [user?._id, liveNotifications])
  );

  /* ================= MARK READ ================= */

  const markAsRead = async (id: string) => {
    try {
      await fetch(`${API_URL}/notifications/read/${id}`, {
        method: "PATCH",
      });

      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.log("Mark read error", err);
    }
  };

  /* ================= OPEN ================= */

  const openNotification = (notification: any) => {
    markAsRead(notification._id);

    const data = notification.data;

    if (data?.pickupId) {
      router.push(`/(rider)/order/pickup/${data.pickupId}`);
      return;
    }

    if (data?.orderId) {
      router.push(`/(rider)/order/delivered/${data.orderId}`);
      return;
    }
  };

  /* ================= UI ================= */

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <RiderHeader />

      {/* LEFT-TO-RIGHT LOADING BAR */}
      <View
        style={[
          styles.progressTrack,
          { backgroundColor: theme.primarySoft },
        ]}
      >
        {loading && (
          <Animated.View
            style={[
              styles.progressFill,
              {
                backgroundColor: theme.primary,
                width: progressWidth,
              },
            ]}
          />
        )}
      </View>

      {/* HEADER */}
      <View style={styles.pageHeader}>
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>

        <Text style={[styles.pageTitle, { color: theme.text }]}>
          {t.notifications.title}
        </Text>
      </View>

      {/* EMPTY STATE */}
      {!loading && notifications.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View
            style={[
              styles.emptyIconWrap,
              { backgroundColor: theme.primarySoft },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={42}
              color={theme.primary}
            />
          </View>

          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            {t.notifications.emptyTitle}
          </Text>

          <Text style={[styles.emptySub, { color: theme.subText }]}>
            {t.notifications.emptyMessage}
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchNotifications();
              }}
              tintColor={theme.primary}
            />
          }
          contentContainerStyle={styles.scrollContent}
        >
          {notifications.map((n) => {
            const isPickup = n.type === "pickup_assigned";

            return (
              <TouchableOpacity
                key={n._id}
                activeOpacity={0.85}
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: n.isRead ? 0.7 : 1,
                  },
                ]}
                onPress={() => openNotification(n)}
              >
                {/* NOTIFICATION ICON */}
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: theme.primarySoft },
                  ]}
                >
                  <Ionicons
                    name={isPickup ? "cube" : "bicycle"}
                    size={21}
                    color={theme.primary}
                  />
                </View>

                {/* NOTIFICATION CONTENT */}
                <View style={styles.notificationContent}>
                  <Text
                    style={[styles.titleText, { color: theme.text }]}
                  >
                    {n.title}
                  </Text>

                  <Text
                    style={[styles.message, { color: theme.subText }]}
                  >
                    {n.message}
                  </Text>

                  <Text
                    style={[styles.time, { color: theme.muted }]}
                  >
                    {new Date(n.createdAt).toLocaleString(
                      language === "hi" ? "hi-IN" : "en-IN"
                    )}
                  </Text>
                </View>

                {/* UNREAD INDICATOR */}
                {!n.isRead && (
                  <View
                    style={[
                      styles.unreadDot,
                      { backgroundColor: theme.primary },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  progressTrack: {
    height: 3,
    width: "100%",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    alignSelf: "flex-start",
  },

  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },

  backButton: {
    paddingVertical: 4,
    paddingRight: 8,
  },

  pageTitle: {
    fontSize: 18,
    fontWeight: "900",
    marginLeft: 4,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingTop: 10,
    paddingBottom: 120,
  },

  card: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  notificationContent: {
    flex: 1,
  },

  titleText: {
    fontWeight: "800",
    fontSize: 14,
    marginBottom: 4,
  },

  message: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 6,
  },

  time: {
    fontSize: 11,
  },

  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 10,
    alignSelf: "center",
    marginLeft: 8,
  },

  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },

  emptyIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 4,
    textAlign: "center",
  },

  emptySub: {
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 20,
  },
});