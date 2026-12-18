
import HelpIssueScreen, {
  HelpIssue,
} from "../../../../../components/help/HelpIssueScreen";
import { useTranslation } from "@/hooks/useTranslation";

export default function TripShiftScreen() {
  const { language } = useTranslation();
  const isHindi = language === "hi";

  const issues: HelpIssue[] = [
    {
      id: "start-trip",
      title: isHindi ? "ट्रिप शुरू नहीं हो पा रही" : "Unable to Start Trip",
      description: isHindi
        ? "आप डैशबोर्ड से अपनी डेली ट्रिप शुरू नहीं कर पा रहे हैं।"
        : "You are unable to start your daily trip from the Dashboard.",
      icon: "play-circle-outline",
      causes: isHindi
        ? [
            "ट्रिप शुरू करने के लिए ओडोमीटर रीडिंग दर्ज नहीं की गई है।",
            "ओडोमीटर की फोटो मौजूद नहीं है या सफलतापूर्वक अपलोड नहीं हुई है।",
            "लोकेशन की परमिशन बंद है।",
            "आपकी ट्रिप पहले से एक्टिव हो सकती है।",
            "इंटरनेट कनेक्शन अस्थिर है।",
          ]
        : [
            "Starting odometer reading has not been entered.",
            "Odometer photo is missing or has not uploaded successfully.",
            "Location permission is disabled.",
            "Your trip may already be active.",
            "Internet connection is unstable.",
          ],
      steps: isHindi
        ? [
            "Dashboard स्क्रीन खोलें।",
            "अपनी मौजूदा शुरुआती ओडोमीटर रीडिंग दर्ज करें।",
            "ओडोमीटर की साफ फोटो खींचकर अपलोड करें।",
            "ऐप के लिए लोकेशन परमिशन चालू करें।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "दोबारा ट्रिप शुरू करने की कोशिश करें।",
            "समस्या जारी रहने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open the Dashboard screen.",
            "Enter your current starting odometer reading.",
            "Capture and upload a clear odometer photo.",
            "Enable location permission for the application.",
            "Check your internet connection.",
            "Try starting your trip again.",
            "Contact support if the problem continues.",
          ],
    },
    {
      id: "end-trip",
      title: isHindi ? "ट्रिप समाप्त नहीं हो पा रही" : "Unable to End Trip",
      description: isHindi
        ? "आप अपनी डेली ट्रिप पूरी या समाप्त नहीं कर पा रहे हैं।"
        : "You are unable to complete or end your daily trip.",
      icon: "stop-circle-outline",
      causes: isHindi
        ? [
            "ट्रिप समाप्त करने के लिए ओडोमीटर रीडिंग दर्ज नहीं की गई है।",
            "ज़रूरी ओडोमीटर फोटो मौजूद नहीं है।",
            "ट्रिप की जानकारी सर्वर के साथ सिंक नहीं हुई है।",
            "आपकी ट्रिप पहले ही पूरी हो चुकी हो सकती है।",
            "इंटरनेट कनेक्शन उपलब्ध नहीं है।",
          ]
        : [
            "Ending odometer reading has not been entered.",
            "Required odometer photo is missing.",
            "Trip information has not synchronized with the server.",
            "Your trip may already have been completed.",
            "Internet connection is unavailable.",
          ],
      steps: isHindi
        ? [
            "Dashboard स्क्रीन खोलें।",
            "अपनी मौजूदा अंतिम ओडोमीटर रीडिंग दर्ज करें।",
            "अंतिम ओडोमीटर की फोटो खींचकर अपलोड करें।",
            "चेक करें कि दर्ज की गई रीडिंग सही है।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "दोबारा ट्रिप समाप्त करने की कोशिश करें।",
            "ट्रिप पूरी न होने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open the Dashboard screen.",
            "Enter your current ending odometer reading.",
            "Capture and upload the ending odometer photo.",
            "Verify that the entered reading is correct.",
            "Check your internet connection.",
            "Try ending your trip again.",
            "Contact support if the trip cannot be completed.",
          ],
    },
    {
      id: "odometer",
      title: isHindi
        ? "ओडोमीटर रीडिंग में समस्या"
        : "Odometer Reading Problem",
      description: isHindi
        ? "ओडोमीटर रीडिंग दर्ज या सबमिट करते समय आपको समस्या आ रही है।"
        : "You are facing an issue while entering or submitting your odometer reading.",
      icon: "speedometer-outline",
      causes: isHindi
        ? [
            "ओडोमीटर रीडिंग खाली या गलत है।",
            "अंतिम रीडिंग शुरुआती रीडिंग से कम है।",
            "ओडोमीटर की फोटो साफ नहीं है।",
            "कैमरा परमिशन बंद है।",
            "ऐप फोटो अपलोड नहीं कर पा रहा है।",
          ]
        : [
            "Odometer reading is empty or invalid.",
            "Ending reading is lower than the starting reading.",
            "The odometer photo is unclear.",
            "Camera permission is disabled.",
            "The application is unable to upload the photo.",
          ],
      steps: isHindi
        ? [
            "अपने वाहन पर दिखाई गई ओडोमीटर रीडिंग चेक करें।",
            "सही न्यूमेरिकल रीडिंग दर्ज करें।",
            "सुनिश्चित करें कि अंतिम रीडिंग शुरुआती रीडिंग से कम न हो।",
            "ओडोमीटर की साफ और पढ़ने योग्य फोटो खींचें।",
            "ज़रूरत पड़ने पर कैमरा और स्टोरेज परमिशन दें।",
            "इंटरनेट कनेक्शन चेक करें और दोबारा कोशिश करें।",
            "रीडिंग फिर भी स्वीकार न होने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Check the odometer displayed on your vehicle.",
            "Enter the correct numerical reading.",
            "Ensure the ending reading is not lower than the starting reading.",
            "Capture a clear and readable odometer photo.",
            "Allow camera and storage permissions if requested.",
            "Check your internet connection and retry.",
            "Contact support if the reading is still rejected.",
          ],
    },
    {
      id: "shift-status",
      title: isHindi
        ? "शिफ्ट का स्टेटस सही नहीं दिख रहा"
        : "Shift Not Showing Correctly",
      description: isHindi
        ? "आपकी डेली शिफ्ट का स्टेटस दिखाई नहीं दे रहा है या गलत जानकारी दिखा रहा है।"
        : "Your daily shift status is missing or displaying incorrect information.",
      icon: "calendar-outline",
      causes: isHindi
        ? [
            "शिफ्ट की जानकारी सिंक नहीं हुई है।",
            "आपको कोई एक्टिव शिफ्ट असाइन नहीं की गई हो सकती है।",
            "ऐप पुरानी जानकारी दिखा रहा है।",
            "इंटरनेट कनेक्शन अस्थिर है।",
          ]
        : [
            "Shift information has not synchronized.",
            "You may not have an active shift assignment.",
            "The application is displaying outdated information.",
            "Internet connection is unstable.",
          ],
      steps: isHindi
        ? [
            "Dashboard स्क्रीन खोलें।",
            "अपनी असाइन की गई शिफ्ट की जानकारी चेक करें।",
            "ऐप का डेटा रिफ्रेश करें।",
            "अपना इंटरनेट कनेक्शन वेरिफाई करें।",
            "ऐप को बंद करके दोबारा खोलें।",
            "शिफ्ट की जानकारी फिर भी गलत होने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open the Dashboard screen.",
            "Check your assigned shift details.",
            "Refresh the application data.",
            "Verify your internet connection.",
            "Close and reopen the application.",
            "Contact support if your shift information is still incorrect.",
          ],
    },
    {
      id: "trip-status",
      title: isHindi
        ? "ट्रिप का स्टेटस अपडेट नहीं हो रहा"
        : "Trip Status Not Updating",
      description: isHindi
        ? "ट्रिप शुरू या समाप्त करने के बाद उसका स्टेटस बदल नहीं रहा है।"
        : "Your trip status is not changing after starting or ending your trip.",
      icon: "sync-circle-outline",
      causes: isHindi
        ? [
            "ट्रिप अपडेट अभी प्रोसेस हो रहा है।",
            "इंटरनेट कनेक्शन बीच में बंद हो गया था।",
            "ट्रिप की जानकारी सर्वर के साथ सिंक नहीं हुई है।",
            "ऐप पुरानी सेव की गई जानकारी दिखा रहा है।",
          ]
        : [
            "Trip update is still being processed.",
            "Internet connection was interrupted.",
            "Trip information has not synchronized with the server.",
            "The application is displaying cached information.",
          ],
      steps: isHindi
        ? [
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "Dashboard स्क्रीन पर वापस जाएं।",
            "स्क्रीन रिफ्रेश करके ट्रिप का स्टेटस चेक करें।",
            "नई जानकारी सिंक होने के लिए थोड़ा इंतज़ार करें।",
            "ज़रूरत पड़ने पर ऐप को बंद करके दोबारा खोलें।",
            "एक ही ट्रिप एक्शन को बार-बार सबमिट न करें।",
            "स्टेटस नहीं बदलने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Check your internet connection.",
            "Return to the Dashboard screen.",
            "Refresh the screen and check your trip status.",
            "Wait briefly for the latest status to synchronize.",
            "Close and reopen the application if necessary.",
            "Avoid submitting the same trip action repeatedly.",
            "Contact support if the status remains unchanged.",
          ],
    },
  ];

  return (
    <HelpIssueScreen
      title={isHindi ? "ट्रिप और शिफ्ट की समस्याएं" : "Trip & Shift Issues"}
      subtitle={
        isHindi
          ? "ट्रिप शुरू करने, समाप्त करने और शिफ्ट से जुड़ी समस्याओं के लिए सहायता पाएं।"
          : "Get help with starting trips, ending trips and shift-related problems."
      }
      icon="bicycle-outline"
      issues={issues}
    />
  );
}