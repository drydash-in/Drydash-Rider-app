
import HelpIssueScreen, {
    HelpIssue,
  } from "../../../../../components/help/HelpIssueScreen";
  
  const issues: HelpIssue[] = [
    {
      id: "pending-payment",
      title: "Payment Not Received",
      description: "Your expected payment has not been credited.",
      icon: "wallet-outline",
      causes: [
        "Payment processing is still pending.",
        "Bank processing may be delayed.",
        "Payment information may need verification.",
      ],
      steps: [
        "Open your Earnings or Payment section.",
        "Check the payment status and transaction date.",
        "Verify your registered bank details.",
        "Check your bank account statement.",
        "Contact support with the relevant payment details if payment remains pending.",
      ],
    },
    {
      id: "incorrect-earnings",
      title: "Incorrect Earnings",
      description: "Your displayed earnings do not match your calculation.",
      icon: "calculator-outline",
      causes: [
        "Some completed orders may not be reflected yet.",
        "Earnings information may not have synchronized.",
        "Adjustments or deductions may have been applied.",
      ],
      steps: [
        "Open your Earnings section.",
        "Check the selected date range.",
        "Review completed orders and their earnings.",
        "Check any displayed adjustments or deductions.",
        "Contact support with the affected dates and order details.",
      ],
    },
    {
      id: "incentive",
      title: "Incentive Not Credited",
      description: "Your eligible incentive is not appearing in your earnings.",
      icon: "gift-outline",
      causes: [
        "Incentive eligibility conditions may not be completed.",
        "Incentive processing may be pending.",
        "The incentive period may not have ended.",
      ],
      steps: [
        "Review the incentive conditions.",
        "Check your completed orders or trips.",
        "Verify the incentive period.",
        "Refresh your Earnings section.",
        "Contact support if you believe you have fulfilled the conditions.",
      ],
    },
    {
      id: "deduction",
      title: "Unexpected Earnings Deduction",
      description: "You notice an unexpected deduction in your earnings.",
      icon: "remove-circle-outline",
      causes: [
        "An adjustment may have been applied.",
        "A previous payment correction may be reflected.",
        "The deduction details may not have loaded correctly.",
      ],
      steps: [
        "Open your payment or earnings history.",
        "Identify the deduction amount and date.",
        "Review any available deduction description.",
        "Keep the relevant transaction details.",
        "Contact support to request an explanation.",
      ],
    },
    {
      id: "history",
      title: "Payment History Not Showing",
      description: "Your previous payments or transactions are missing.",
      icon: "receipt-outline",
      causes: [
        "Payment history has not synchronized.",
        "The selected date range is incorrect.",
        "Internet connectivity is unstable.",
      ],
      steps: [
        "Check your internet connection.",
        "Verify the selected date range.",
        "Refresh the payment history.",
        "Close and reopen the application.",
        "Contact support if your transactions are still missing.",
      ],
    },
  ];
  
  export default function PaymentEarningsScreen() {
    return (
      <HelpIssueScreen
        title="Payment & Earnings"
        subtitle="Get help with payments, incentives and earnings."
        icon="wallet-outline"
        issues={issues}
      />
    );
  }  