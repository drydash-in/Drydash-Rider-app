

import React, { useEffect, useRef, useState } from "react";
import { setMiniWindowSuppressed } from "@/services/OverlayManager";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Audio } from "expo-av";
import { Ionicons } from "@expo/vector-icons";

interface VoiceNoteTheme {
  background: string;
  border: string;
  text: string;
  subText: string;
  primary: string;
  primaryDark: string;
  danger: string;
  muted: string;
}

interface VoiceNoteRecorderProps {
  theme: VoiceNoteTheme;

  recordedDurationLabel: string;
  noVoiceNoteLabel: string;
  optionalVoiceNoteLabel: string;

  showAlert: (options: {
    title: string;
    message: string;
    variant: "error" | "warning";
  }) => void;

  alertTitle: string;
  recordingErrorMessage: string;
  finishingErrorMessage: string;
  playbackErrorTitle: string;
  playbackErrorMessage: string;

  onAudioRecorded?: (
    uri: string | null,
    duration: number | null
  ) => void;
}

const VoiceNoteRecorder: React.FC<VoiceNoteRecorderProps> = ({
  theme,
  recordedDurationLabel,
  noVoiceNoteLabel,
  optionalVoiceNoteLabel,
  showAlert,
  alertTitle,
  recordingErrorMessage,
  finishingErrorMessage,
  playbackErrorTitle,
  playbackErrorMessage,
  onAudioRecorded,
}) => {
  const [recording, setRecording] =
    useState<Audio.Recording | null>(null);

  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const recordingRef = useRef<Audio.Recording | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  const isMiniWindowSuppressedRef = useRef(false);

    const releaseMiniWindowSuppression = async () => {
    if (isMiniWindowSuppressedRef.current) {
        isMiniWindowSuppressedRef.current = false;
        await setMiniWindowSuppressed(false);
    }
    };

  const formatDuration = (seconds: number | null) => {
    if (seconds === null) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

//   // Start recording
//   const startRecording = async () => {
//     try {

//       await setMiniWindowSuppressed(true);
//       const permission = await Audio.requestPermissionsAsync();

//       if (!permission.granted) {
//         showAlert({
//           title: alertTitle,
//           message:
//             "Please allow microphone access to record a voice note.",
//           variant: "warning",
//         });
//         return;
//       }

//       if (soundRef.current) {
//         await soundRef.current.unloadAsync().catch(() => {});
//         soundRef.current = null;
//         setIsPlaying(false);
//       }

//       await Audio.setAudioModeAsync({
//         allowsRecordingIOS: true,
//         playsInSilentModeIOS: true,
//       });

//       const { recording: nextRecording } =
//         await Audio.Recording.createAsync(
//           Audio.RecordingOptionsPresets.HIGH_QUALITY
//         );

//       recordingRef.current = nextRecording;
//       setRecording(nextRecording);

//       setAudioUri(null);
//       setAudioDuration(null);

//       onAudioRecorded?.(null, null);
//     } catch (error) {
//       console.error("Start Recording Error:", error);
//       await setMiniWindowSuppressed(false);

//       showAlert({
//         title: alertTitle,
//         message: recordingErrorMessage,
//         variant: "error",
//       });
//     }
//   };

  const startRecording = async () => {
    try {
      // Prevent PiP from opening while requesting microphone permission
      // and recording a voice note.
      await setMiniWindowSuppressed(true);
      isMiniWindowSuppressedRef.current = true;
  
      const permission = await Audio.requestPermissionsAsync();
  
      if (!permission.granted) {
        await releaseMiniWindowSuppression();
  
        showAlert({
          title: alertTitle,
          message:
            "Please allow microphone access to record a voice note.",
          variant: "warning",
        });
        return;
      }
  
      if (soundRef.current) {
        await soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
        setIsPlaying(false);
      }
  
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
  
      const { recording: nextRecording } =
        await Audio.Recording.createAsync(
          Audio.RecordingOptionsPresets.HIGH_QUALITY
        );
  
      recordingRef.current = nextRecording;
      setRecording(nextRecording);
  
      setAudioUri(null);
      setAudioDuration(null);
  
      onAudioRecorded?.(null, null);
    } catch (error) {
      console.error("Start Recording Error:", error);
  
      await releaseMiniWindowSuppression();
  
      showAlert({
        title: alertTitle,
        message: recordingErrorMessage,
        variant: "error",
      });
    }
  };

  // Stop recording
  const stopRecording = async () => {
    const currentRecording = recordingRef.current;

    if (!currentRecording) return;

    try {
      await currentRecording.stopAndUnloadAsync();

      const uri = currentRecording.getURI();

      if (!uri) {
        throw new Error("Recording URI not available.");
      }

      const { sound: tempSound, status } =
        await Audio.Sound.createAsync(
          { uri },
          { shouldPlay: false }
        );

      const durationMillis =
        status.isLoaded ? status.durationMillis ?? 0 : 0;

      const duration = Math.round(durationMillis / 1000);

      await tempSound.unloadAsync();

      setAudioUri(uri);
      setAudioDuration(duration);

      onAudioRecorded?.(uri, duration);

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
      });
    } catch (error) {
      console.error("Stop Recording Error:", error);

      showAlert({
        title: alertTitle,
        message: finishingErrorMessage,
        variant: "error",
      });
    } finally {
      recordingRef.current = null;
      setRecording(null);
      await releaseMiniWindowSuppression();
    }
  };

  // Play or pause audio
  const playAudio = async () => {
    if (!audioUri) return;

    try {
      if (!soundRef.current) {
        const { sound: nextSound } =
          await Audio.Sound.createAsync(
            { uri: audioUri },
            { shouldPlay: true }
          );

        soundRef.current = nextSound;
        setIsPlaying(true);

        nextSound.setOnPlaybackStatusUpdate((status) => {
          if (!status.isLoaded) return;

          setIsPlaying(status.isPlaying);

          if (status.didJustFinish) {
            nextSound.unloadAsync().catch(() => {});

            soundRef.current = null;
            setIsPlaying(false);
          }
        });

        return;
      }

      const status = await soundRef.current.getStatusAsync();

      if (status.isLoaded && status.isPlaying) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
      } else if (status.isLoaded) {
        await soundRef.current.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Playback Error:", error);

      showAlert({
        title: playbackErrorTitle,
        message: playbackErrorMessage,
        variant: "error",
      });
    }
  };

  // Remove audio
  const removeAudio = async () => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync().catch(() => {});
      }
    } finally {
      soundRef.current = null;

      setAudioUri(null);
      setAudioDuration(null);
      setIsPlaying(false);

      onAudioRecorded?.(null, null);
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (recordingRef.current) {
        recordingRef.current.stopAndUnloadAsync().catch(() => {});
        recordingRef.current = null;
      }

      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
      }
    };
  }, []);

  return (
    <View
      style={[
        styles.voiceRow,
        {
          backgroundColor: theme.background,
          borderColor: theme.border,
        },
      ]}
    >
      {/* Record / Stop Button */}
      <TouchableOpacity
        onPress={recording ? stopRecording : startRecording}
        activeOpacity={0.8}
        style={[
          styles.recordBtn,
          {
            backgroundColor: recording
              ? theme.danger
              : theme.primary,
          },
        ]}
      >
        <Ionicons
          name={recording ? "square" : "mic"}
          size={18}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {/* Audio Information */}
      <View style={styles.audioInfo}>
        <Text
          style={[
            styles.audioTime,
            { color: recording ? theme.danger : theme.text },
          ]}
          numberOfLines={1}
        >
          {recording
            ? "Recording..."
            : audioUri
              ? recordedDurationLabel.replace(
                  "{duration}",
                  formatDuration(audioDuration)
                )
              : noVoiceNoteLabel}
        </Text>

        <Text
          style={[
            styles.helper,
            { color: theme.subText },
          ]}
        >
          {optionalVoiceNoteLabel}
        </Text>
      </View>

      {/* Play / Pause */}
      <TouchableOpacity
        onPress={playAudio}
        disabled={!audioUri || !!recording}
        activeOpacity={0.7}
        style={styles.audioIconBtn}
      >
        <Ionicons
          name={isPlaying ? "pause" : "play"}
          size={18}
          color={
            audioUri && !recording
              ? theme.primaryDark
              : theme.muted
          }
        />
      </TouchableOpacity>

      {/* Delete Audio */}
      <TouchableOpacity
        onPress={removeAudio}
        disabled={!audioUri || !!recording}
        activeOpacity={0.7}
        style={styles.audioIconBtn}
      >
        <Ionicons
          name="trash-outline"
          size={18}
          color={
            audioUri && !recording
              ? theme.danger
              : theme.muted
          }
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  voiceRow: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  recordBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  audioInfo: {
    flex: 1,
  },
  audioTime: {
    fontSize: 14,
    fontWeight: "600",
  },
  helper: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
  audioIconBtn: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default VoiceNoteRecorder;