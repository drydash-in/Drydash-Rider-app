
import { locationService } from "@/services/locationService";
import { LOCATION_TASK_NAME } from "@/services/backgroundLocationTask";
import { sendRiderLocationUpdate } from "@/services/riderLocationUpdate";
import {
  socket,
  startSocketKeepalive,
  stopSocketKeepalive,
} from "@/services/socket";
import {
  startLocationSharingFlow,
  stopLocationSharingFlow,
} from "@/services/NavigationService";
import {
  showMiniWindow,
  hideMiniWindow,
  getActiveMiniWindow,
} from "@/services/OverlayManager";

import { useInAppAlert } from "@/hooks/useInAppAlert";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import * as IntentLauncher from "expo-intent-launcher";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ActivityIndicator,
  AppState,
  AppStateStatus,
  InteractionManager,
  Linking,
  Modal,
  NativeEventEmitter,
  NativeModules,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "./useAuth";

// Defines the information and functions available to components
// that consume the LocationContext.
interface LocationContextType {
  isTracking: boolean;
  lastLocation: Location.LocationObject | null;
  toggleTracking: () => Promise<void>;
  error: string | null;

  /** Whether a PiP window is currently active */
  isPiPActive: boolean;

  /** Whether a floating overlay is currently active */
  isOverlayActive: boolean;

  /** Whether device GPS / location services are disabled during active trip */
  isLocationDisabled: boolean;

  /** Request device to enable GPS location provider */
  enableLocationServices: () => Promise<void>;
}

// Creates the location context.
// It allows the app to share tracking information across screens.
const LocationContext = createContext<LocationContextType | undefined>(
  undefined,
);

// How often the watchdog checks whether background tracking and GPS are alive.
const WATCHDOG_INTERVAL = 2500; // 2.5 seconds

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Retrieves the currently authenticated rider.
  const { user } = useAuth();

  // Custom alert hook.
  // Used instead of React Native's native Alert.alert().
  const { showAlert, AlertComponent } = useInAppAlert();

  // Creates a native event emitter for receiving location updates
  // from the Android RiderTrackingModule.
  const nativeTrackingEmitter = useMemo(() => {
    const { RiderTrackingModule } = NativeModules;

    return RiderTrackingModule
      ? new NativeEventEmitter(RiderTrackingModule)
      : null;
  }, []);

  // -------------------- TRACKING STATES --------------------

  // Indicates whether rider location tracking is currently active.
  const [isTracking, setIsTracking] = useState(false);

  // Stores the rider's most recently received location.
  const [lastLocation, setLastLocation] =
    useState<Location.LocationObject | null>(null);

  // Stores any tracking-related error.
  const [error, setError] = useState<string | null>(null);

  // Indicates whether the Picture-in-Picture window is active.
  const [isPiPActive, setIsPiPActive] = useState(false);

  // Indicates whether the floating overlay is active.
  const [isOverlayActive, setIsOverlayActive] = useState(false);

  // Indicates whether GPS or location permissions have been disabled
  // while the rider is actively tracking a delivery.
  const [isLocationDisabled, setIsLocationDisabled] = useState(false);

  // Controls the loading state of the Enable GPS button.
  const [isEnablingGps, setIsEnablingGps] = useState(false);

  // Prevents the admin GPS-disabled notification from being emitted repeatedly.
  const alertEmittedRef = useRef(false);

  // Prevents multiple GPS enable requests from running simultaneously.
  const enablingGpsRef = useRef(false);

  // -------------------- TRACKING REFERENCES --------------------

  // Stores the current app state.
  const appState = useRef<AppStateStatus>(AppState.currentState);

  // Keeps the latest tracking status accessible inside asynchronous callbacks.
  const trackingRef = useRef(false);

  // Prevents multiple start/stop tracking operations from running simultaneously.
  const lockRef = useRef(false);

  // Stores the watchdog interval reference.
  const watchdogRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Stores the foreground location subscription.
  const foregroundSubscriptionRef =
    useRef<Location.LocationSubscription | null>(null);

  // -------------------- NATIVE LOCATION UPDATES --------------------

  // Listens for location updates sent by the native Android tracking module.
  useEffect(() => {
    const sub = nativeTrackingEmitter?.addListener(
      "onLocationUpdate",
      async (loc) => {
        const lat = Number(loc?.latitude);
        const lng = Number(loc?.longitude);

        // Ignore invalid coordinates or updates without an authenticated rider.
        if (!Number.isFinite(lat) || !Number.isFinite(lng) || !user?._id) {
          return;
        }

        // Update the latest rider location in React state.
        setLastLocation({
          coords: {
            latitude: lat,
            longitude: lng,
            altitude: null,
            accuracy: loc?.accuracy ?? null,
            altitudeAccuracy: null,
            heading: loc?.bearing ?? 0,
            speed: loc?.speed ?? 0,
          },
          timestamp: loc?.timestamp ?? Date.now(),
        });

        // For non-Android platforms, forward native location updates
        // directly to the rider location update service.
        if (Platform.OS !== "android") {
          try {
            await sendRiderLocationUpdate({
              riderId: user._id,
              lat,
              lng,
              speed: loc?.speed ?? 0,
              bearing: loc?.bearing ?? 0,
              batteryLevel: loc?.batteryLevel ?? 100,
              status: "active",
            });
          } catch (err) {
            console.warn("Native location forwarding failed:", err);
          }
        }

        console.log("Native location received:", loc);
      },
    );

    // Removes the listener when the component unmounts.
    return () => sub?.remove();
  }, [nativeTrackingEmitter, user?._id]);

  // -------------------- GPS SERVICE CHECK & ADMIN ALERT --------------------

  // Checks whether device GPS services and foreground location permission
  // are enabled while the rider is actively tracking.
  const checkGpsServices = async (): Promise<boolean> => {
    // If tracking is not active, GPS restrictions are not applicable.
    if (!trackingRef.current) {
      setIsLocationDisabled(false);
      alertEmittedRef.current = false;
      return true;
    }

    try {
      // Check device GPS services and foreground permission.
      const enabled = await Location.hasServicesEnabledAsync();
      const { status } = await Location.getForegroundPermissionsAsync();

      const isGpsOff = !enabled || status !== "granted";

      if (isGpsOff) {
        setIsLocationDisabled(true);

        // Notify the admin only once for each GPS-disabled event.
        if (!alertEmittedRef.current && user?._id) {
          alertEmittedRef.current = true;

          console.warn(
            "🚨 Admin Alert: Rider turned off GPS during active trip!",
          );

          // Notify the admin dashboard through the socket connection.
          if (socket.connected) {
            socket.emit("riderLocationDisabled", {
              riderId: user._id,
              riderName: user.name || "Rider",
              phone: user.phone || "",
              reason: !enabled
                ? "GPS Provider Turned Off on Device"
                : "Location Permission Revoked",
              timestamp: Date.now(),
            });

            socket.emit("riderStatusUpdate", {
              riderId: user._id,
              status: "location_disabled",
            });
          }
        }

        return false;
      } else {
        // GPS is enabled again, so hide the mandatory warning modal.
        setIsLocationDisabled(false);

        // Allow a future GPS-disabled event to notify the admin again.
        alertEmittedRef.current = false;

        return true;
      }
    } catch (err) {
      console.warn("[LocationContext] checkGpsServices failed:", err);
      return true;
    }
  };

  // -------------------- ENABLE LOCATION SERVICES --------------------

  // Requests location permissions and opens device GPS settings
  // when the rider needs to enable location services.
  const enableLocationServices = async (): Promise<void> => {
    // Avoid multiple simultaneous GPS enable requests.
    if (enablingGpsRef.current) return;

    enablingGpsRef.current = true;
    setIsEnablingGps(true);

    try {
      // Step 1: Check and request foreground location permission.
      let { status } = await Location.getForegroundPermissionsAsync();

      if (status !== "granted") {
        const req = await Location.requestForegroundPermissionsAsync();
        status = req.status;
      }

      // If permission is still denied, open app settings.
      if (status !== "granted") {
        await Linking.openSettings();
        return;
      }

      // Step 2: Enable the device location provider.
      if (Platform.OS === "android") {
        try {
          console.log(
            "Attempting to enable network provider via Location API...",
          );

          await Location.enableNetworkProviderAsync();
        } catch (e) {
          console.warn(
            "enableNetworkProviderAsync failed, attempting settings intent:",
            e,
          );

          // Fallback: Open Android location settings.
          try {
            await IntentLauncher.startActivityAsync(
              "android.settings.LOCATION_SOURCE_SETTINGS" as any,
            );
          } catch {
            await Linking.openSettings();
          }
        }
      } else {
        // On other platforms, open the application settings.
        await Linking.openSettings();
      }
    } catch (e) {
      console.warn("enableLocationServices failed:", e);
      await Linking.openSettings();
    } finally {
      // Recheck GPS status after the enable attempt.
      await checkGpsServices();

      enablingGpsRef.current = false;
      setIsEnablingGps(false);
    }
  };

  // -------------------- FOREGROUND LOCATION --------------------

  // Stops the foreground location watcher if it is running.
  const stopForegroundWatcher = () => {
    foregroundSubscriptionRef.current?.remove();
    foregroundSubscriptionRef.current = null;
  };

  // Starts foreground location updates.
  // This provides additional location updates while the app is open.
  const startForegroundWatcher = async () => {
    // Do not create duplicate subscriptions.
    if (foregroundSubscriptionRef.current) return;

    const { status } = await Location.getForegroundPermissionsAsync();

    if (status !== "granted") return;

    foregroundSubscriptionRef.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: 25,
        timeInterval: 15000,
      },
      (location) => {
        // Update the latest location and verify GPS availability.
        setLastLocation(location);
        checkGpsServices();
      },
    );
  };

  // -------------------- INITIAL LOCATION FETCH --------------------

  // Fetches the last known device location after UI interactions finish.
  // This avoids delaying the initial screen rendering.
  useEffect(() => {
    let cancelled = false;

    const task = InteractionManager.runAfterInteractions(async () => {
      const { status } = await Location.getForegroundPermissionsAsync();

      if (status !== "granted") return;

      const location = await Location.getLastKnownPositionAsync();

      if (!cancelled && location) {
        setLastLocation(location);
      }
    });

    // Cancel the pending task if the provider unmounts.
    return () => {
      cancelled = true;
      task.cancel();
    };
  }, []);

  // -------------------- AUTO-RESUME ON APP REOPEN --------------------

  // Checks whether tracking was active before the app was killed.
  // If it was, the provider attempts to restore location tracking.
  useEffect(() => {
    if (!user?._id) return;

    let cancelled = false;

    const checkAndResume = async () => {
      try {
        // Check whether tracking was active before the previous app shutdown.
        const wasTracking = await locationService.wasTrackingBeforeKill();

        if (cancelled || !wasTracking) return;

        console.log(
          "🔄 Auto-resume: tracking was active before kill, restarting...",
        );

        // Cache rider details for background location services.
        await locationService.setCachedUser(user);

        // Check whether the Expo background location task is already running.
        const alreadyRunning =
          await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);

        // Restart tracking only if the task is not already running.
        if (!alreadyRunning) {
          await locationService.startTracking();
        }

        // Restore the rider's active status through the socket.
        if (socket.connected) {
          socket.emit("riderStatusUpdate", {
            riderId: user._id,
            status: "active",
          });
        }

        // Restore tracking state and related services.
        trackingRef.current = true;
        setIsTracking(true);

        await startForegroundWatcher();

        startSocketKeepalive();
        startWatchdog();

        checkGpsServices();

        console.log("✅ Auto-resume: tracking restored");
      } catch (err) {
        console.error("❌ Auto-resume failed:", err);
      }
    };

    // Run the recovery process after UI interactions finish.
    const task = InteractionManager.runAfterInteractions(checkAndResume);

    return () => {
      cancelled = true;
      task.cancel();
    };
  }, [user?._id]);

  // -------------------- WATCHDOG --------------------

  // Starts a periodic background health check.
  // It checks GPS status and restarts location tracking if the service stops.
  const startWatchdog = () => {
    // Clear any previous watchdog before creating a new one.
    if (watchdogRef.current) {
      clearInterval(watchdogRef.current);
    }

    watchdogRef.current = setInterval(async () => {
      // Watchdog only operates while rider tracking is active.
      if (!trackingRef.current) return;

      try {
        // Check whether device GPS or location permission is disabled.
        await checkGpsServices();

        // Check whether the native Android foreground service is being used.
        if (locationService.isUsingNativeService()) {
          const nativeRunning =
            await locationService.isNativeServiceRunning();

          // Restart the native service if it unexpectedly stops.
          if (!nativeRunning) {
            console.log(
              "🚨 Watchdog: native service stopped, restarting...",
            );

            try {
              await locationService.startTracking();

              console.log("✅ Watchdog: native tracking restarted");
            } catch (restartErr) {
              console.error(
                "❌ Watchdog: failed to restart native tracking",
                restartErr,
              );
            }
          }

          return;
        }

        // Expo fallback: Check whether the background location task is running.
        const stillRunning =
          await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);

        if (!stillRunning) {
          console.log(
            "🚨 Watchdog: Expo task stopped unexpectedly, restarting...",
          );

          // Show a custom warning instead of React Native Alert.alert().
          showAlert({
            title: "Tracking Interrupted",
            message:
              "Location tracking was stopped. Restarting automatically to ensure continuous delivery tracking.",
            variant: "warning",
            buttons: [
              {
                text: "OK",
                style: "primary",
              },
            ],
          });

          // Attempt to restart the background location task.
          try {
            await locationService.startTracking();

            console.log(
              "✅ Watchdog: tracking restarted successfully",
            );
          } catch (restartErr) {
            console.error(
              "❌ Watchdog: failed to restart tracking",
              restartErr,
            );
          }
        }
      } catch (err) {
        console.error("❌ Watchdog check failed:", err);
      }
    }, WATCHDOG_INTERVAL);
  };

  // Stops the watchdog interval and clears its reference.
  const stopWatchdog = () => {
    if (watchdogRef.current) {
      clearInterval(watchdogRef.current);
      watchdogRef.current = null;
    }
  };

  // -------------------- CLEANUP --------------------

  // Cleans up active subscriptions and background keepalive checks
  // when the LocationProvider is removed from the component tree.
  useEffect(() => {
    return () => {
      stopWatchdog();
      stopForegroundWatcher();
      stopSocketKeepalive();
    };
  }, []);

  // -------------------- START TRACKING --------------------

  // Starts rider location tracking and activates all supporting services.
  const startTracking = async (): Promise<void> => {
    // Prevent multiple start requests from running simultaneously.
    if (lockRef.current) {
      console.log("⚠️ Start tracking already in progress");
      return;
    }

    lockRef.current = true;

    try {
      // Ensure a rider is authenticated before starting tracking.
      if (!user?._id) {
        setError("User not logged in");
        return;
      }

      // Start the location-sharing flow.
      // This flow handles the required permissions and tracking setup.
      const result = await startLocationSharingFlow({
        _id: user._id,
        name: user.name,
        phone: user.phone,
      });

      // Stop if any required step in the location-sharing flow fails.
      if (!result.success) {
        console.warn(
          `[LocationContext] startLocationSharingFlow stopped at step "${result.step}": ${result.reason}`,
        );

        setError(result.reason);
        return;
      }

      // Notify the backend that the rider is active.
      if (socket.connected) {
        socket.emit("riderStatusUpdate", {
          riderId: user._id,
          status: "active",
        });
      }

      // Update tracking state.
      trackingRef.current = true;
      setIsTracking(true);
      setError(null);

      // Start foreground location updates and supporting services.
      await startForegroundWatcher();

      startSocketKeepalive();
      startWatchdog();

      // Verify that GPS is available.
      checkGpsServices();

      console.log(
        "✅ Live tracking enabled (foreground service + watchdog active)",
      );
    } catch (err) {
      console.error("❌ startTracking failed:", err);

      setError(
        err instanceof Error ? err.message : "Failed to start tracking",
      );

      // Show a custom error alert instead of native Alert.alert().
      showAlert({
        title: "Tracking Error",
        message: "Failed to start location tracking. Please try again.",
        variant: "error",
      });
    } finally {
      // Release the lock after the operation finishes.
      lockRef.current = false;
    }
  };

  // -------------------- STOP TRACKING --------------------

  // Stops all rider location tracking services and changes rider status to offline.
  const stopTracking = async (): Promise<void> => {
    // Prevent multiple stop operations from running simultaneously.
    if (lockRef.current) {
      console.log("⚠️ Stop tracking already in progress");
      return;
    }

    lockRef.current = true;

    try {
      // Stop watchdog and socket keepalive.
      stopWatchdog();
      stopSocketKeepalive();

      // Stop background and foreground location tracking.
      await locationService.stopTracking();
      stopForegroundWatcher();

      // Reset tracking-related state.
      trackingRef.current = false;
      setIsTracking(false);
      setIsLocationDisabled(false);
      alertEmittedRef.current = false;

      // Notify backend that the rider is offline.
      if (socket.connected && user?._id) {
        socket.emit("riderStatusUpdate", {
          riderId: user._id,
          status: "offline",
        });
      }

      console.log("🛑 Live tracking stopped");
    } catch (err) {
      console.error("❌ stopTracking failed:", err);

      setError(
        err instanceof Error ? err.message : "Failed to stop tracking",
      );
    } finally {
      // Release the operation lock.
      lockRef.current = false;
    }
  };

  // -------------------- TOGGLE TRACKING --------------------

  // Exposes one function to start or stop tracking based on the current state.
  const toggleTracking = async (): Promise<void> => {
    console.log("🔄 Toggling tracking...");

    if (lockRef.current) {
      console.log("⚠️ Operation already in progress");
      return;
    }

    if (trackingRef.current) {
      await stopTracking();
    } else {
      await startTracking();
    }
  };

  // -------------------- APP STATE: FOREGROUND RECOVERY & GPS CHECK --------------------

  // Handles app state changes when the rider moves between foreground and background.
  useEffect(() => {
    const handleAppStateChange = async (nextState: AppStateStatus) => {
      console.log("📱 App state:", nextState);

      const wasBackground =
        appState.current.match(/inactive|background/);

      const goingBackground =
        nextState.match(/inactive|background/);

      const returningToForeground =
        nextState === "active" && wasBackground;

      // When the app moves to the background during active tracking,
      // display the mini window or floating overlay.
      if (
        goingBackground &&
        nextState !== "inactive" &&
        trackingRef.current
      ) {
        try {
          await showMiniWindow();

          const active = getActiveMiniWindow();

          setIsPiPActive(active === "pip");
          setIsOverlayActive(active === "overlay");
        } catch (e) {
          console.warn("[LocationContext] showMiniWindow failed:", e);
        }
      }

      // When the rider returns to the app, hide the mini window.
      if (returningToForeground) {
        try {
          await hideMiniWindow();

          setIsPiPActive(false);
          setIsOverlayActive(false);
        } catch (e) {
          console.warn("[LocationContext] hideMiniWindow failed:", e);
        }

        // Verify and recover location tracking if the app was backgrounded.
        if (trackingRef.current) {
          await checkGpsServices();

          try {
            // Recover the native Android tracking service if it stopped.
            if (locationService.isUsingNativeService()) {
              const nativeRunning =
                await locationService.isNativeServiceRunning();

              if (!nativeRunning) {
                console.log(
                  "⚠️ Native service was killed, restarting...",
                );

                await locationService.startTracking();

                console.log(
                  "✅ Native service restarted on foreground return",
                );
              }
            } else {
              // Recover the Expo background location task if it stopped.
              const stillRunning =
                await Location.hasStartedLocationUpdatesAsync(
                  LOCATION_TASK_NAME,
                );

              if (!stillRunning) {
                console.log(
                  "⚠️ Background task was killed, restarting...",
                );

                await locationService.startTracking();

                console.log(
                  "✅ Background task restarted on foreground return",
                );
              }
            }
          } catch (err) {
            console.error("❌ Foreground recovery failed:", err);
          }
        }
      }

      // Save the latest application state for the next state-change event.
      appState.current = nextState;
    };

    // Subscribe to application state changes.
    const sub = AppState.addEventListener(
      "change",
      handleAppStateChange,
    );

    // Remove the listener when the provider unmounts.
    return () => sub.remove();
  }, []);

  // -------------------- CONTEXT VALUE --------------------

  // Exposes tracking state and functions to all child components.
  const value: LocationContextType = {
    isTracking,
    lastLocation,
    toggleTracking,
    error,
    isPiPActive,
    isOverlayActive,
    isLocationDisabled,
    enableLocationServices,
  };

  // -------------------- PROVIDER UI --------------------

  return (
    <LocationContext.Provider value={value}>
      {children}

      {/* 
        CUSTOM ALERT COMPONENT

        Displays alerts triggered by:
        1. Watchdog detecting interrupted Expo background tracking.
        2. Failure while starting rider location tracking.

        This replaces the previous native Alert.alert() calls.
      */}
      <AlertComponent />

      {/*
        MANDATORY GPS WARNING MODAL

        This modal appears whenever GPS or foreground location permission
        is disabled while rider tracking is active.

        The rider cannot dismiss it manually.
        The rider must enable location services to remove the warning.
      */}
      <Modal
        visible={isTracking && isLocationDisabled}
        transparent
        animationType="fade"
        onRequestClose={() => {}}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.alertCard}>
            {/* Warning icon */}
            <View style={styles.alertIconBadge}>
              <Ionicons name="warning" size={36} color="#DC2626" />
            </View>

            {/* GPS warning heading */}
            <Text style={styles.alertTitle}>
              GPS LOCATION SERVICES REQUIRED
            </Text>

            {/* Explains why GPS is mandatory during an active trip */}
            <Text style={styles.alertDescription}>
              Your device location (GPS) has been turned off during an active
              delivery trip. Live GPS tracking is mandatory to complete orders
              and track route progress.
            </Text>

            {/* Informs the rider that the admin has been notified */}
            <View style={styles.adminWarningBox}>
              <Ionicons
                name="shield-half-sharp"
                size={20}
                color="#DC2626"
              />

              <Text style={styles.adminWarningText}>
                🚨 Admin Notified: Turning off GPS location during an active
                trip is logged and reported to the administrator dashboard.
              </Text>
            </View>

            {/* 
              GPS ENABLE BUTTON

              Requests location permission if needed and opens the
              appropriate device settings to enable GPS.
            */}
            <TouchableOpacity
              style={[
                styles.enableGpsButton,
                isEnablingGps && { opacity: 0.7 },
              ]}
              onPress={enableLocationServices}
              disabled={isEnablingGps}
              activeOpacity={0.88}
            >
              {isEnablingGps ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Ionicons
                    name="location"
                    size={20}
                    color="#FFFFFF"
                  />

                  <Text style={styles.enableGpsButtonText}>
                    Turn On Location Now
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LocationContext.Provider>
  );
};

// -------------------- USE LOCATION HOOK --------------------

// Allows any component inside LocationProvider to access
// location tracking state and functions.
export const useLocation = (): LocationContextType => {
  const ctx = useContext(LocationContext);

  if (!ctx) {
    throw new Error("useLocation must be used inside LocationProvider");
  }

  return ctx;
};

// -------------------- GPS WARNING MODAL STYLES --------------------

const styles = StyleSheet.create({
  // Dark transparent background behind the mandatory GPS warning.
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  // Main GPS warning card.
  alertCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },

  // Circular warning icon background.
  alertIconBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  // GPS warning heading.
  alertTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#1E293B",
    textAlign: "center",
    marginBottom: 10,
    letterSpacing: 0.3,
  },

  // Explains why GPS must remain enabled.
  alertDescription: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 16,
  },

  // Admin notification information container.
  adminWarningBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 20,
  },

  // Admin warning message text.
  adminWarningText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
    color: "#991B1B",
    lineHeight: 16,
  },

  // GPS enable button.
  enableGpsButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#DC2626",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  // GPS enable button label.
  enableGpsButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
});