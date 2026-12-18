
import HelpIssueScreen, {
  HelpIssue,
} from "../../../../../components/help/HelpIssueScreen";
import { useTranslation } from "@/hooks/useTranslation";

export default function OrderDeliveryScreen() {
  const { language } = useTranslation();
  const isHindi = language === "hi";

  const issues: HelpIssue[] = [
    {
      id: "missing-order",
      title: isHindi
        ? "असाइन किया गया ऑर्डर नहीं दिख रहा"
        : "Assigned Order Not Showing",
      description: isHindi
        ? "आपको असाइन किया गया ऑर्डर दिखाई नहीं दे रहा है।"
        : "You cannot see an order assigned to you.",
      icon: "cube-outline",
      causes: isHindi
        ? [
            "ऑर्डर की जानकारी सिंक नहीं हुई है।",
            "इंटरनेट कनेक्शन अस्थिर है।",
            "ऑर्डर असाइनमेंट बदल गया हो सकता है।",
          ]
        : [
            "Order information has not synchronized.",
            "Internet connection is unstable.",
            "The order assignment may have changed.",
          ],
      steps: isHindi
        ? [
            "Tasks स्क्रीन खोलें।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "Tasks स्क्रीन को रिफ्रेश करें।",
            "ऐप को बंद करके दोबारा खोलें।",
            "अगर असाइन किया गया ऑर्डर अभी भी नहीं दिख रहा है, तो सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open the Tasks screen.",
            "Check your internet connection.",
            "Refresh the Tasks screen.",
            "Close and reopen the application.",
            "Contact support if the assigned order is still missing.",
          ],
    },
    {
      id: "pickup",
      title: isHindi
        ? "पिकअप पूरा नहीं हो पा रहा"
        : "Unable to Complete Pickup",
      description: isHindi
        ? "ऑर्डर कलेक्ट करते समय आपको समस्या आ रही है।"
        : "You are facing a problem while collecting an order.",
      icon: "storefront-outline",
      causes: isHindi
        ? [
            "पिकअप लोकेशन की जानकारी गलत है।",
            "ऑर्डर पिकअप के लिए तैयार नहीं है।",
            "पिकअप कन्फर्मेशन अपडेट नहीं हो रहा है।",
          ]
        : [
            "Pickup location information is incorrect.",
            "The order is not ready for pickup.",
            "The pickup confirmation is not updating.",
          ],
      steps: isHindi
        ? [
            "पिकअप का पता और ऑर्डर की जानकारी चेक करें।",
            "पिकअप लोकेशन पर ऑर्डर का स्टेटस कन्फर्म करें।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "पिकअप स्टेटस दोबारा अपडेट करने की कोशिश करें।",
            "समस्या जारी रहने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Check the pickup address and order details.",
            "Confirm the order status with the pickup location.",
            "Check your internet connection.",
            "Try updating the pickup status again.",
            "Contact support if the problem continues.",
          ],
    },
    {
      id: "delivery",
      title: isHindi
        ? "डिलीवरी पूरी नहीं हो पा रही"
        : "Unable to Complete Delivery",
      description: isHindi
        ? "आप ऐप में डिलीवरी पूरी नहीं कर पा रहे हैं।"
        : "You cannot complete the delivery in the application.",
      icon: "bicycle-outline",
      causes: isHindi
        ? [
            "डिलीवरी कन्फर्मेशन की जानकारी अधूरी है।",
            "ज़रूरी फोटो या डिलीवरी प्रूफ मौजूद नहीं है।",
            "इंटरनेट कनेक्शन उपलब्ध नहीं है।",
          ]
        : [
            "Delivery confirmation information is incomplete.",
            "Required photo or proof is missing.",
            "Internet connection is unavailable.",
          ],
      steps: isHindi
        ? [
            "कन्फर्म करें कि आप सही डिलीवरी लोकेशन पर पहुंच गए हैं।",
            "डिलीवरी की सभी ज़रूरी जानकारी चेक करें।",
            "अगर ज़रूरी हो, तो डिलीवरी प्रूफ अपलोड करें।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "डिलीवरी दोबारा पूरी करने की कोशिश करें।",
          ]
        : [
            "Verify that you have reached the correct delivery location.",
            "Check all required delivery information.",
            "Upload the required delivery proof, if applicable.",
            "Check your internet connection.",
            "Try completing the delivery again.",
          ],
    },
    {
      id: "customer",
      title: isHindi
        ? "कस्टमर उपलब्ध नहीं है"
        : "Customer Not Available",
      description: isHindi
        ? "डिलीवरी लोकेशन पर कस्टमर उपलब्ध नहीं है।"
        : "The customer is not available at the delivery location.",
      icon: "person-remove-outline",
      causes: isHindi
        ? [
            "कस्टमर कॉल का जवाब नहीं दे रहा है।",
            "कस्टमर दिए गए पते पर उपलब्ध नहीं है।",
            "डिलीवरी के लिए दी गई संपर्क जानकारी गलत हो सकती है।",
          ]
        : [
            "Customer is not answering calls.",
            "Customer is unavailable at the provided address.",
            "Delivery contact information may be incorrect.",
          ],
      steps: isHindi
        ? [
            "उपलब्ध कॉल विकल्प से कस्टमर से संपर्क करने की कोशिश करें।",
            "डिलीवरी का पता दोबारा चेक करें।",
            "अपनी डिलीवरी प्रक्रिया के अनुसार इंतज़ार करें।",
            "कस्टमर उपलब्ध न होने पर ऐप में दिए गए निर्देशों का पालन करें।",
            "आगे बढ़ने में समस्या होने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Try contacting the customer using the available contact option.",
            "Verify the delivery address.",
            "Wait according to your delivery procedure.",
            "Follow the application's instructions for an unavailable customer.",
            "Contact support if you cannot proceed.",
          ],
    },
    {
      id: "cancel-order",
      title: isHindi
        ? "ऑर्डर कैंसिल करने में समस्या"
        : "Order Cancellation Problem",
      description: isHindi
        ? "आप ऑर्डर कैंसिल या अपडेट नहीं कर पा रहे हैं।"
        : "You cannot cancel or update an order.",
      icon: "close-circle-outline",
      causes: isHindi
        ? [
            "मौजूदा स्टेज पर ऑर्डर कैंसिल करने की अनुमति नहीं है।",
            "ऐप में ऑर्डर का नया स्टेटस सिंक नहीं हुआ है।",
            "नेटवर्क कनेक्शन अस्थिर है।",
          ]
        : [
            "Order cancellation is restricted at the current stage.",
            "The application has not synchronized the latest order status.",
            "Network connectivity is unstable.",
          ],
      steps: isHindi
        ? [
            "ऑर्डर की जानकारी खोलें।",
            "ऑर्डर का मौजूदा स्टेटस चेक करें।",
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "उपलब्ध कैंसिलेशन प्रक्रिया का पालन करें।",
            "कैंसिलेशन का विकल्प उपलब्ध न होने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open the order details.",
            "Check the current order status.",
            "Check your internet connection.",
            "Follow the available cancellation procedure.",
            "Contact support if the cancellation option is unavailable.",
          ],
    },
  ];

  return (
    <HelpIssueScreen
      title={
        isHindi
          ? "ऑर्डर और डिलीवरी की समस्याएं"
          : "Order & Delivery Issues"
      }
      subtitle={
        isHindi
          ? "पिकअप और डिलीवरी से जुड़ी समस्याओं के लिए सहायता पाएं।"
          : "Get help with pickup and delivery problems."
      }
      icon="cube-outline"
      issues={issues}
    />
  );
}
