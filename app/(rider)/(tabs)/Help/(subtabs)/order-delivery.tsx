
import HelpIssueScreen, {
    HelpIssue,
  } from "../../../../../components/help/HelpIssueScreen";
  
  const issues: HelpIssue[] = [
    {
      id: "missing-order",
      title: "Assigned Order Not Showing",
      description: "You cannot see an order assigned to you.",
      icon: "cube-outline",
      causes: [
        "Order information has not synchronized.",
        "Internet connection is unstable.",
        "The order assignment may have changed.",
      ],
      steps: [
        "Open the Tasks screen.",
        "Check your internet connection.",
        "Refresh the Tasks screen.",
        "Close and reopen the application.",
        "Contact support if the assigned order is still missing.",
      ],
    },
    {
      id: "pickup",
      title: "Unable to Complete Pickup",
      description: "You are facing a problem while collecting an order.",
      icon: "storefront-outline",
      causes: [
        "Pickup location information is incorrect.",
        "The order is not ready for pickup.",
        "The pickup confirmation is not updating.",
      ],
      steps: [
        "Check the pickup address and order details.",
        "Confirm the order status with the pickup location.",
        "Check your internet connection.",
        "Try updating the pickup status again.",
        "Contact support if the problem continues.",
      ],
    },
    {
      id: "delivery",
      title: "Unable to Complete Delivery",
      description: "You cannot complete the delivery in the application.",
      icon: "bicycle-outline",
      causes: [
        "Delivery confirmation information is incomplete.",
        "Required photo or proof is missing.",
        "Internet connection is unavailable.",
      ],
      steps: [
        "Verify that you have reached the correct delivery location.",
        "Check all required delivery information.",
        "Upload the required delivery proof, if applicable.",
        "Check your internet connection.",
        "Try completing the delivery again.",
      ],
    },
    {
      id: "customer",
      title: "Customer Not Available",
      description: "The customer is not available at the delivery location.",
      icon: "person-remove-outline",
      causes: [
        "Customer is not answering calls.",
        "Customer is unavailable at the provided address.",
        "Delivery contact information may be incorrect.",
      ],
      steps: [
        "Try contacting the customer using the available contact option.",
        "Verify the delivery address.",
        "Wait according to your delivery procedure.",
        "Follow the application's instructions for an unavailable customer.",
        "Contact support if you cannot proceed.",
      ],
    },
    {
      id: "cancel-order",
      title: "Order Cancellation Problem",
      description: "You cannot cancel or update an order.",
      icon: "close-circle-outline",
      causes: [
        "Order cancellation is restricted at the current stage.",
        "The application has not synchronized the latest order status.",
        "Network connectivity is unstable.",
      ],
      steps: [
        "Open the order details.",
        "Check the current order status.",
        "Check your internet connection.",
        "Follow the available cancellation procedure.",
        "Contact support if the cancellation option is unavailable.",
      ],
    },
  ];
  
  export default function OrderDeliveryScreen() {
    return (
      <HelpIssueScreen
        title="Order & Delivery Issues"
        subtitle="Get help with pickup and delivery problems."
        icon="cube-outline"
        issues={issues}
      />
    );
  }  