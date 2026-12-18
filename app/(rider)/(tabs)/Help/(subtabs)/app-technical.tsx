

import HelpIssueScreen, {
  HelpIssue,
} from "../../../../../components/help/HelpIssueScreen";
import { useTranslation } from "@/hooks/useTranslation";

export default function AppTechnicalScreen() {
  // Get the currently selected app language.
  const { language } = useTranslation();

  // Check whether the selected language is Hindi.
  const isHindi = language === "hi";

  // All issue content is stored locally in this file.
  // The displayed text changes according to the selected language.
  const issues: HelpIssue[] = [
    {
      id: "gps",
      title: isHindi
        ? "GPS / लोकेशन काम नहीं कर रही"
        : "GPS / Location Not Working",
      description: isHindi
        ? "ऐप आपकी वर्तमान लोकेशन का पता नहीं लगा पा रहा है या उसे अपडेट नहीं कर पा रहा है।"
        : "The application cannot detect or update your current location.",
      icon: "location-outline",
      causes: isHindi
        ? [
            "लोकेशन की अनुमति बंद है।",
            "सटीक लोकेशन की अनुमति उपलब्ध नहीं है।",
            "GPS सिग्नल कमजोर है।",
            "डिवाइस की लोकेशन सर्विस बंद है।",
          ]
        : [
            "Location permission is disabled.",
            "Precise location access is unavailable.",
            "GPS signal is weak.",
            "Location services are turned off.",
          ],
      steps: isHindi
        ? [
            "अपने फोन की सेटिंग्स खोलें।",
            "Apps में जाकर Rider ऐप चुनें।",
            "लोकेशन की अनुमति चालू करें और Precise Location की अनुमति दें।",
            "अपने फोन की Location Services चालू करें।",
            "ऐप दोबारा खोलें और अपनी लोकेशन चेक करें।",
          ]
        : [
            "Open your phone settings.",
            "Go to Apps and select the rider application.",
            "Enable location permission and allow precise location access.",
            "Turn on your phone's location services.",
            "Reopen the application and check your location.",
          ],
    },

    {
      id: "tracking",
      title: isHindi
        ? "बैकग्राउंड ट्रैकिंग बंद हो गई"
        : "Background Tracking Stopped",
      description: isHindi
        ? "ऐप बैकग्राउंड में चलने पर आपकी लोकेशन ट्रैकिंग बंद हो जाती है।"
        : "Your location tracking stops when the application runs in the background.",
      icon: "navigate-outline",
      causes: isHindi
        ? [
            "बैकग्राउंड लोकेशन की अनुमति बंद है।",
            "बैटरी ऑप्टिमाइजेशन ऐप को प्रतिबंधित कर रहा है।",
            "ऐप को Force Stop कर दिया गया है।",
            "बैकग्राउंड एक्टिविटी प्रतिबंधित है।",
          ]
        : [
            "Background location permission is disabled.",
            "Battery optimization is restricting the application.",
            "The application was force-stopped.",
            "Background activity is restricted.",
          ],
      steps: isHindi
        ? [
            "बैकग्राउंड लोकेशन की अनुमति चालू करें।",
            "ऐप को बैकग्राउंड में चलने की अनुमति दें।",
            "ऐप की Battery Optimization सेटिंग्स चेक करें।",
            "सक्रिय ट्रिप के दौरान ऐप को Force Stop न करें।",
            "ऐप दोबारा शुरू करें और ट्रैकिंग चेक करें।",
          ]
        : [
            "Enable background location permission.",
            "Allow the application to run in the background.",
            "Check battery optimization settings for the application.",
            "Avoid force-stopping the application during an active trip.",
            "Restart the application and check tracking again.",
          ],
    },

    {
      id: "internet",
      title: isHindi
        ? "इंटरनेट / नेटवर्क की समस्या"
        : "Internet / Network Problem",
      description: isHindi
        ? "ऐप लोड नहीं हो रहा है या सर्वर से कनेक्ट नहीं हो पा रहा है।"
        : "The application is not loading or connecting to the server.",
      icon: "wifi-outline",
      causes: isHindi
        ? [
            "मोबाइल डेटा या Wi-Fi बंद है।",
            "नेटवर्क सिग्नल कमजोर है।",
            "इंटरनेट कनेक्शन स्थिर नहीं है।",
            "सर्वर में अस्थायी समस्या हो सकती है।",
          ]
        : [
            "Mobile data or Wi-Fi is disabled.",
            "Network signal is weak.",
            "The connection is unstable.",
            "A temporary server issue may be occurring.",
          ],
      steps: isHindi
        ? [
            "अपना मोबाइल डेटा या Wi-Fi कनेक्शन चेक करें।",
            "Airplane Mode को बंद और चालू करके देखें।",
            "कनेक्शन चेक करने के लिए कोई दूसरा ऐप खोलें।",
            "Rider ऐप को बंद करके दोबारा खोलें।",
            "समस्या बनी रहने पर थोड़ी देर बाद फिर कोशिश करें।",
          ]
        : [
            "Check your mobile data or Wi-Fi connection.",
            "Toggle Airplane Mode off and on.",
            "Try opening another application to verify connectivity.",
            "Close and reopen the rider application.",
            "Try again after a short interval if the issue continues.",
          ],
    },

    {
      id: "camera",
      title: isHindi
        ? "कैमरा काम नहीं कर रहा"
        : "Camera Not Working",
      description: isHindi
        ? "ऐप आपका कैमरा नहीं खोल पा रहा है।"
        : "The application cannot open your camera.",
      icon: "camera-outline",
      causes: isHindi
        ? [
            "कैमरा की अनुमति बंद है।",
            "कोई दूसरा ऐप कैमरे का उपयोग कर रहा है।",
            "कैमरा अस्थायी रूप से काम नहीं कर रहा है।",
          ]
        : [
            "Camera permission is disabled.",
            "Another application is using the camera.",
            "The camera application is temporarily unresponsive.",
          ],
      steps: isHindi
        ? [
            "अपने फोन की सेटिंग्स खोलें।",
            "App Permissions में Rider ऐप खोजें।",
            "कैमरा की अनुमति चालू करें।",
            "कैमरे का उपयोग करने वाले अन्य ऐप बंद करें।",
            "Rider ऐप दोबारा खोलें और फिर कोशिश करें।",
          ]
        : [
            "Open your phone settings.",
            "Find the rider application in App Permissions.",
            "Enable camera permission.",
            "Close other applications that may be using the camera.",
            "Reopen the rider application and try again.",
          ],
    },

    {
      id: "upload",
      title: isHindi
        ? "फोटो अपलोड नहीं हो रही"
        : "Photo Upload Failed",
      description: isHindi
        ? "आपके द्वारा ली गई फोटो सफलतापूर्वक अपलोड नहीं हो पा रही है।"
        : "Your captured photo is not uploading successfully.",
      icon: "cloud-upload-outline",
      causes: isHindi
        ? [
            "इंटरनेट कनेक्शन स्थिर नहीं है।",
            "फोटो की फाइल बहुत बड़ी है।",
            "स्टोरेज की अनुमति प्रतिबंधित है।",
            "अपलोड अनुरोध का समय समाप्त हो गया है।",
          ]
        : [
            "Internet connection is unstable.",
            "Photo file is too large.",
            "Storage permission is restricted.",
            "The upload request has timed out.",
          ],
      steps: isHindi
        ? [
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "सुनिश्चित करें कि फोटो साफ है और सही तरीके से ली गई है।",
            "फोन में उपलब्ध स्टोरेज चेक करें।",
            "फोटो को दोबारा अपलोड करने की कोशिश करें।",
            "अपलोड पूरा होने तक ऐप बंद न करें।",
          ]
        : [
            "Check your internet connection.",
            "Make sure the photo is clear and captured successfully.",
            "Check available phone storage.",
            "Try uploading the photo again.",
            "Avoid closing the application while the upload is in progress.",
          ],
    },

    {
      id: "app-crash",
      title: isHindi
        ? "ऐप क्रैश हो रहा है / जवाब नहीं दे रहा"
        : "App Crashing / Not Responding",
      description: isHindi
        ? "ऐप अचानक बंद हो जाता है या काम करना बंद कर देता है।"
        : "The application closes unexpectedly or becomes unresponsive.",
      icon: "alert-circle-outline",
      causes: isHindi
        ? [
            "ऐप में अस्थायी समस्या आ गई है।",
            "आपके डिवाइस में पर्याप्त मेमोरी उपलब्ध नहीं है।",
            "ऐप का वर्जन पुराना हो सकता है।",
          ]
        : [
            "The application encountered a temporary error.",
            "Your device has insufficient available memory.",
            "The application version may be outdated.",
          ],
      steps: isHindi
        ? [
            "ऐप को बंद करके दोबारा खोलें।",
            "समस्या बनी रहने पर अपना फोन Restart करें।",
            "चेक करें कि ऐप का कोई अपडेट उपलब्ध है या नहीं।",
            "सुनिश्चित करें कि फोन में पर्याप्त खाली स्टोरेज है।",
            "ऐप लगातार क्रैश होने पर सपोर्ट टीम से संपर्क करें।",
          ]
        : [
            "Close and reopen the application.",
            "Restart your phone if the problem continues.",
            "Check whether an application update is available.",
            "Make sure your phone has sufficient free storage.",
            "Contact support if the application continues crashing.",
          ],
    },

    {
      id: "login",
      title: isHindi
        ? "लॉगिन / OTP की समस्या"
        : "Login / OTP Problem",
      description: isHindi
        ? "आप लॉगिन नहीं कर पा रहे हैं या आपको वेरिफिकेशन OTP नहीं मिल रहा है।"
        : "You are unable to log in or receive your verification OTP.",
      icon: "lock-closed-outline",
      causes: isHindi
        ? [
            "रजिस्टर्ड मोबाइल नंबर गलत है।",
            "नेटवर्क कवरेज कमजोर है।",
            "OTP मिलने में देरी हो रही है।",
            "कम समय में बहुत बार OTP अनुरोध किया गया है।",
          ]
        : [
            "The registered mobile number is incorrect.",
            "Network coverage is poor.",
            "OTP delivery is delayed.",
            "Too many OTP requests were made in a short period.",
          ],
      steps: isHindi
        ? [
            "अपना रजिस्टर्ड मोबाइल नंबर चेक करें।",
            "अपने मोबाइल नेटवर्क कनेक्शन की जांच करें।",
            "दूसरा OTP मांगने से पहले थोड़ी देर इंतजार करें।",
            "आपको मिला सबसे नया OTP दर्ज करें।",
            "लॉगिन नहीं होने पर सपोर्ट टीम से संपर्क करें।",
          ]
        : [
            "Verify your registered mobile number.",
            "Check your mobile network connection.",
            "Wait briefly before requesting another OTP.",
            "Enter the latest OTP received.",
            "Contact support if you still cannot log in.",
          ],
    },
  ];

  return (
    <HelpIssueScreen
      title={
        isHindi
          ? "ऐप और तकनीकी समस्याएं"
          : "App & Technical Issues"
      }
      subtitle={
        isHindi
          ? "ऐप की त्रुटियों, GPS और ट्रैकिंग से जुड़ी सहायता पाएं।"
          : "Get help with app errors, GPS and tracking."
      }
      icon="phone-portrait-outline"
      issues={issues}
    />
  );
}
