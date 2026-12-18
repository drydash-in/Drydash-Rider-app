
import HelpIssueScreen, {
    HelpIssue,
  } from "../../../../../components/help/HelpIssueScreen";
  
  const issues: HelpIssue[] = [
    {
      id: "start-trip",
      title: "Unable to Start Trip",
      description:
        "You are unable to start your daily trip from the Dashboard.",
      icon: "play-circle-outline",
      causes: [
        "Starting odometer reading has not been entered.",
        "Odometer photo is missing or has not uploaded successfully.",
        "Location permission is disabled.",
        "Your trip may already be active.",
        "Internet connection is unstable.",
      ],
      steps: [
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
      title: "Unable to End Trip",
      description:
        "You are unable to complete or end your daily trip.",
      icon: "stop-circle-outline",
      causes: [
        "Ending odometer reading has not been entered.",
        "Required odometer photo is missing.",
        "Trip information has not synchronized with the server.",
        "Your trip may already have been completed.",
        "Internet connection is unavailable.",
      ],
      steps: [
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
      title: "Odometer Reading Problem",
      description:
        "You are facing an issue while entering or submitting your odometer reading.",
      icon: "speedometer-outline",
      causes: [
        "Odometer reading is empty or invalid.",
        "Ending reading is lower than the starting reading.",
        "The odometer photo is unclear.",
        "Camera permission is disabled.",
        "The application is unable to upload the photo.",
      ],
      steps: [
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
      title: "Shift Not Showing Correctly",
      description:
        "Your daily shift status is missing or displaying incorrect information.",
      icon: "calendar-outline",
      causes: [
        "Shift information has not synchronized.",
        "You may not have an active shift assignment.",
        "The application is displaying outdated information.",
        "Internet connection is unstable.",
      ],
      steps: [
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
      title: "Trip Status Not Updating",
      description:
        "Your trip status is not changing after starting or ending your trip.",
      icon: "sync-circle-outline",
      causes: [
        "Trip update is still being processed.",
        "Internet connection was interrupted.",
        "Trip information has not synchronized with the server.",
        "The application is displaying cached information.",
      ],
      steps: [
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
  
  export default function TripShiftScreen() {
    return (
      <HelpIssueScreen
        title="Trip & Shift Issues"
        subtitle="Get help with starting trips, ending trips and shift-related problems."
        icon="bicycle-outline"
        issues={issues}
      />
    );
  }
  