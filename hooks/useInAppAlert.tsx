
import { useState } from "react";
import InAppAlert from "../components/notifications/InAppAlert";

type AlertVariant = "success" | "error" | "warning" | "info" | "confirm";

type AlertButton = {
  text: string;
  onPress?: () => void;
  style?: "primary" | "secondary" | "destructive";
  closeOnPress?: boolean;
};

type AlertConfig = {
  title: string;
  message: string;
  variant?: AlertVariant;
  buttons?: AlertButton[];
  dismissible?: boolean;
};

export function useInAppAlert() {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<AlertConfig>({
    title: "",
    message: "",
  });

  const showAlert = (options: AlertConfig) => {
    setConfig(options);
    setVisible(true);
  };

  const hideAlert = () => {
    setVisible(false);
  };

  const AlertComponent = () => (
    <InAppAlert
      visible={visible}
      title={config.title}
      message={config.message}
      variant={config.variant}
      buttons={config.buttons}
      dismissible={config.dismissible}
      onClose={hideAlert}
    />
  );

  return {
    showAlert,
    hideAlert,
    AlertComponent,
  };
}