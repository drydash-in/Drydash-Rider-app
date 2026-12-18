
import HelpIssueScreen, {
  HelpIssue,
} from "../../../../../components/help/HelpIssueScreen";
import { useTranslation } from "@/hooks/useTranslation";

export default function PaymentEarningsScreen() {
  const { language } = useTranslation();
  const isHindi = language === "hi";

  const issues: HelpIssue[] = [
    {
      id: "pending-payment",
      title: isHindi ? "पेमेंट प्राप्त नहीं हुआ" : "Payment Not Received",
      description: isHindi
        ? "आपका अपेक्षित पेमेंट अभी तक आपके खाते में जमा नहीं हुआ है।"
        : "Your expected payment has not been credited.",
      icon: "wallet-outline",
      causes: isHindi
        ? [
            "पेमेंट प्रोसेसिंग अभी भी पेंडिंग है।",
            "बैंक की प्रोसेसिंग में देरी हो सकती है।",
            "पेमेंट की जानकारी वेरिफाई करने की आवश्यकता हो सकती है।",
          ]
        : [
            "Payment processing is still pending.",
            "Bank processing may be delayed.",
            "Payment information may need verification.",
          ],
      steps: isHindi
        ? [
            "Earnings या Payment सेक्शन खोलें।",
            "पेमेंट स्टेटस और ट्रांजैक्शन की तारीख चेक करें।",
            "अपने रजिस्टर्ड बैंक डिटेल्स वेरिफाई करें।",
            "अपने बैंक अकाउंट का स्टेटमेंट चेक करें।",
            "पेमेंट पेंडिंग रहने पर संबंधित जानकारी के साथ सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open your Earnings or Payment section.",
            "Check the payment status and transaction date.",
            "Verify your registered bank details.",
            "Check your bank account statement.",
            "Contact support with the relevant payment details if payment remains pending.",
          ],
    },
    {
      id: "incorrect-earnings",
      title: isHindi ? "कमाई की राशि गलत है" : "Incorrect Earnings",
      description: isHindi
        ? "ऐप में दिखाई गई कमाई आपकी गणना से मेल नहीं खाती है।"
        : "Your displayed earnings do not match your calculation.",
      icon: "calculator-outline",
      causes: isHindi
        ? [
            "कुछ पूरे किए गए ऑर्डर अभी तक दिखाई नहीं दे रहे हैं।",
            "कमाई की जानकारी सिंक नहीं हुई है।",
            "कुछ एडजस्टमेंट या कटौती लागू की गई हो सकती है।",
          ]
        : [
            "Some completed orders may not be reflected yet.",
            "Earnings information may not have synchronized.",
            "Adjustments or deductions may have been applied.",
          ],
      steps: isHindi
        ? [
            "Earnings सेक्शन खोलें।",
            "चुनी गई तारीखों की रेंज चेक करें।",
            "पूरे किए गए ऑर्डर और उनकी कमाई चेक करें।",
            "दिखाए गए एडजस्टमेंट या कटौती की जानकारी देखें।",
            "प्रभावित तारीखों और ऑर्डर की जानकारी के साथ सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open your Earnings section.",
            "Check the selected date range.",
            "Review completed orders and their earnings.",
            "Check any displayed adjustments or deductions.",
            "Contact support with the affected dates and order details.",
          ],
    },
    {
      id: "incentive",
      title: isHindi ? "इंसेंटिव क्रेडिट नहीं हुआ" : "Incentive Not Credited",
      description: isHindi
        ? "आपका योग्य इंसेंटिव कमाई में दिखाई नहीं दे रहा है।"
        : "Your eligible incentive is not appearing in your earnings.",
      icon: "gift-outline",
      causes: isHindi
        ? [
            "इंसेंटिव की पात्रता से जुड़ी शर्तें पूरी नहीं हुई होंगी।",
            "इंसेंटिव की प्रोसेसिंग अभी पेंडिंग हो सकती है।",
            "इंसेंटिव की अवधि अभी समाप्त नहीं हुई होगी।",
          ]
        : [
            "Incentive eligibility conditions may not be completed.",
            "Incentive processing may be pending.",
            "The incentive period may not have ended.",
          ],
      steps: isHindi
        ? [
            "इंसेंटिव की सभी शर्तें चेक करें।",
            "अपने पूरे किए गए ऑर्डर या ट्रिप चेक करें।",
            "इंसेंटिव की अवधि वेरिफाई करें।",
            "Earnings सेक्शन को रिफ्रेश करें।",
            "अगर आपने सभी शर्तें पूरी कर ली हैं, तो सपोर्ट से संपर्क करें।",
          ]
        : [
            "Review the incentive conditions.",
            "Check your completed orders or trips.",
            "Verify the incentive period.",
            "Refresh your Earnings section.",
            "Contact support if you believe you have fulfilled the conditions.",
          ],
    },
    {
      id: "deduction",
      title: isHindi
        ? "कमाई में अनचाही कटौती"
        : "Unexpected Earnings Deduction",
      description: isHindi
        ? "आपको अपनी कमाई में कोई अनचाही कटौती दिखाई दे रही है।"
        : "You notice an unexpected deduction in your earnings.",
      icon: "remove-circle-outline",
      causes: isHindi
        ? [
            "कोई एडजस्टमेंट लागू किया गया हो सकता है।",
            "पहले किए गए पेमेंट का करेक्शन दिखाई दे सकता है।",
            "कटौती की जानकारी सही तरीके से लोड नहीं हुई होगी।",
          ]
        : [
            "An adjustment may have been applied.",
            "A previous payment correction may be reflected.",
            "The deduction details may not have loaded correctly.",
          ],
      steps: isHindi
        ? [
            "अपने पेमेंट या कमाई की हिस्ट्री खोलें।",
            "कटौती की राशि और तारीख पहचानें।",
            "कटौती का उपलब्ध विवरण चेक करें।",
            "संबंधित ट्रांजैक्शन की जानकारी अपने पास रखें।",
            "कटौती का कारण जानने के लिए सपोर्ट से संपर्क करें।",
          ]
        : [
            "Open your payment or earnings history.",
            "Identify the deduction amount and date.",
            "Review any available deduction description.",
            "Keep the relevant transaction details.",
            "Contact support to request an explanation.",
          ],
    },
    {
      id: "history",
      title: isHindi
        ? "पेमेंट हिस्ट्री दिखाई नहीं दे रही"
        : "Payment History Not Showing",
      description: isHindi
        ? "आपके पिछले पेमेंट या ट्रांजैक्शन दिखाई नहीं दे रहे हैं।"
        : "Your previous payments or transactions are missing.",
      icon: "receipt-outline",
      causes: isHindi
        ? [
            "पेमेंट हिस्ट्री सिंक नहीं हुई है।",
            "चुनी गई तारीखों की रेंज गलत है।",
            "इंटरनेट कनेक्शन अस्थिर है।",
          ]
        : [
            "Payment history has not synchronized.",
            "The selected date range is incorrect.",
            "Internet connectivity is unstable.",
          ],
      steps: isHindi
        ? [
            "अपना इंटरनेट कनेक्शन चेक करें।",
            "चुनी गई तारीखों की रेंज वेरिफाई करें।",
            "पेमेंट हिस्ट्री को रिफ्रेश करें।",
            "ऐप को बंद करके दोबारा खोलें।",
            "ट्रांजैक्शन अभी भी दिखाई नहीं देने पर सपोर्ट से संपर्क करें।",
          ]
        : [
            "Check your internet connection.",
            "Verify the selected date range.",
            "Refresh the payment history.",
            "Close and reopen the application.",
            "Contact support if your transactions are still missing.",
          ],
    },
  ];

  return (
    <HelpIssueScreen
      title={isHindi ? "पेमेंट और कमाई" : "Payment & Earnings"}
      subtitle={
        isHindi
          ? "पेमेंट, इंसेंटिव और कमाई से जुड़ी समस्याओं के लिए सहायता पाएं।"
          : "Get help with payments, incentives and earnings."
      }
      icon="wallet-outline"
      issues={issues}
    />
  );
}
