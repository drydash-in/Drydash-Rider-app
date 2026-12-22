const en = {
    auth: {
    welcomeTitle: "Welcome to Shiptos",
    welcomeSubtitle: "Enter your registered phone number to log in as a Rider",
    mobilePlaceholder: "10-digit Mobile Number",
    invalidMobile: "Please enter a valid 10-digit mobile number.",
    failedToSendOtp: "Failed to send OTP",
    unableToSendOtp: "Unable to send OTP. Please try again.",
    getOtp: "Get OTP",
    otp: {
      title: "Verify OTP",
      subtitle: "Enter the 6-digit code sent to your mobile number",
      mobileNumber: "MOBILE NUMBER",
      enterCode: "ENTER 6-DIGIT CODE",
      verifyContinue: "Verify & Continue",
      didntReceiveCode: "Didn't receive the code?",
      sending: "Sending OTP...",
      resend: "Resend OTP",
      resendIn: "Resend in {seconds}s",
      sentSuccessfully: "OTP sent successfully ✓",
      failedToResend: "Failed to resend OTP",
      resendError: "Failed to resend OTP. Please try again.",
      invalidCode: "Please enter a valid 6-digit OTP.",
      verificationFailed: "OTP verification failed",
      invalidOtp: "Invalid OTP code. Please try again.",
    },
    }, 
    alert: {
      success: "SUCCESS",
      error: "ERROR",
      warning: "WARNING",
      information: "INFORMATION",
      confirmation: "CONFIRMATION",
      ok: "OK",
    },
    common: {
      home: "Home",
      cancel: "Cancel",
      submit: "Submit",
      back: "Back",
      loading: "Loading...",
    },
    dashboard: {
      hello: "Hello",
      rider: "Rider",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      night: "Night",
      readyToManageTasks: "Ready to manage active delivery tasks",
    
      odometerLocation: "Odometer & Location",
      trackingActive: "Tracking Active",
      trackingOff: "Tracking Off",
      activeOdometerTrip: "Active Odometer Trip",
      startOdometerTrip: "Start Odometer Trip",
      startKm: "Start KM",
      recorded: "Recorded",
      tapToEnd: "Tap to end",
      recordOdometerAndStartGps: "Record odometer & start live GPS",
      endTrip: "End Trip",
      startTrip: "Start Trip",
      gps: "GPS",
      syncingLocation: "Syncing location...",
      gpsReady: "GPS ready",
      setup: "Setup",
    
      noTripStarted: "No Trip Started Yet",
      startTripBeforeWorkflow:
        "You need to start your trip before you can start the Complete Task.",
      noTaskAssigned: "No Task Assigned",
      taskNotAssignedMessage: "Your task has not been assigned yet. Please wait until a task is assigned to you.",
      permissionRequired: "Permission Required",
      cameraPermissionMessage: "Camera access is required to capture odometer photos.",
      okay: "Okay",
      missingInformation: "Missing Information",
      enterStartKmAndPhoto: "Please enter start KM and capture odometer photo",
      enterEndKmAndPhoto: "Please enter end KM and capture odometer photo",
    
      tripStarted: "Trip Started",
      tripStartedMessage: "Odometer trip started & live location tracking activated!",
      tripCompleted: "Trip Completed",
      distanceCovered: "Distance covered: {distance} km",
      trackingStoppedMessage: "Live location tracking stopped. Great work!",
      error: "Error",
      failedToStartTrip: "Failed to start trip",
      failedToEndTrip: "Failed to end trip",
      networkError: "Network error. Please try again.",
    
      assignedRoute: "Assigned Route",
      totalDistance: "Total Distance",
      estimatedDuration: "Est. Duration",
      totalStops: "Total Stops",
      hours: "hrs",
      km: "km",
      noActiveTrip: "No Active Trip Assigned",
      refreshOrWait: "Pull down to refresh or wait for dispatcher assignment.",
    
      currentActiveTask: "Current Active Task",
      pickup: "PICKUP",
      delivery: "DELIVERY",
      delayed: "DELAYED",
      completed: "COMPLETED",
      estimated: "Estimated",
      collect: "Collect",
      pickupSlot: "Pickup Slot",
      deliverySlot: "Delivery Slot",
      navigate: "Navigate",
      viewDetails: "View Details",
      startWorkflow: "Complete Task",
      stopLocationAddress: "Stop #{index} Location Address",
    
      endOdometerTrip: "End Odometer Trip",
      startOdometerTripTitle: "Start Odometer Trip",
      recordFinalReading: "Record final odometer reading & stop location tracking",
      recordStartingReading: "Record starting odometer reading & start location tracking",
      odometerReading: "Odometer Reading (KM)",
      enterEndingKm: "Enter ending KM",
      enterStartingKm: "Enter starting KM",
      odometerPhoto: "Odometer Photo",
      compressing: "Compressing...",
      compressed: "Compressed",
      retakePhoto: "Retake Photo",
      captureOdometer: "Capture Odometer",
      captureOdometerDescription: "Take a clear photo of your odometer reading",
      cancel: "Cancel",
      processing: "Processing...",
      endTripAndStopTracking: "End Trip & Stop Tracking",
      startTripAndTrackLocation: "Start Trip & Track Location",
    },
    help: {
      title: "Help Desk",
      subtitle: "How can we help you?",
      tripIssues: "Trip & Shift Issues",
      orderIssues: "Order & Delivery Issues",
      paymentIssues: "Payment & Earnings",
    },   
    helpDesk: {
      title: "Help Desk",
      subtitle: "We're here to help you.",
      needAssistance: "Need assistance?",
      supportReady: "Our support team is ready to help you.",
      supportAssistance: "Support assistance",
      quickSupport: "Quick Support",
      callSupport: "Call Support",
      talkToTeam: "Talk to our team",
      emailSupport: "Email Support",
      sendEmail: "Send us an email",
      loadingNumber: "Loading MSG91 number...",
      helplineUnavailableTitle: "Support Number Unavailable",
      helplineUnavailableMessage:
        "Unable to fetch the MSG91 helpline number right now. Please check your internet connection or use Email Support.",
      dialerUnavailableTitle: "Dialer Unavailable",
      dialerUnavailableMessage: "Please dial {number} from your phone.",
      browseTopics: "Browse Help Topics",
      faqTitle: "Frequently Asked Questions",
      stillNeedHelp: "Still need help?",
      contactFurther: "Contact our support team for further assistance.",
      contactSupport: "Contact Support",
      topics: {
        tripShiftTitle: "Trip & Shift Issues",
        tripShiftSubtitle: "Starting or ending your daily trip",
        orderDeliveryTitle: "Order & Delivery Issues",
        orderDeliverySubtitle: "Problems with pickup or delivery",
        paymentEarningsTitle: "Payment & Earnings",
        paymentEarningsSubtitle: "Payment, incentives and earnings",
        appTechnicalTitle: "App & Technical Issues",
        appTechnicalSubtitle: "App errors, GPS or tracking problems",
        accountProfileTitle: "Account & Profile",
        accountProfileSubtitle: "Update your personal information",
      },
      faqs: {
        tripQuestion: "What should I do if my trip is not starting?",
        tripAnswer: "Make sure your starting odometer reading is entered correctly and the required odometer photo is uploaded. Check your location permission and internet connection. If the issue continues, contact support.",
        ordersQuestion: "What if I cannot see my assigned orders?",
        ordersAnswer: "Check your internet connection and refresh the Tasks screen. If your assigned orders are still missing, contact the support team.",
        gpsQuestion: "What should I do if GPS tracking stops?",
        gpsAnswer: "Enable location permission, allow background location access, and ensure battery optimization is not restricting the app.",
        paymentQuestion: "How can I report a payment issue?",
        paymentAnswer: "Contact the support team with your rider details, relevant order information and payment details.",
      },
    },
    navigation: {
      home: "Home",
      tasks: "Tasks",
      helpDesk: "Help Desk",
      profile: "Profile",
    },
    notifications: {
      title: "Notifications",
      emptyTitle: "No notifications yet",
      emptyMessage: "New pickup or delivery alerts will appear here",
    },
    pickup: {
      noPickups: "No pickups for now",
      noPickupsDescription:
        "You’re all caught up. New pickups will appear here when assigned.",
    
      assignedPickups: "Assigned Pickups",
      noPendingPickups: "No pending pickups",
      noPendingPickupsDescription:
        "You're all caught up with pending pickups.",
    
      delayed: "DELAYED",
      customer: "Customer",
      addressNotAvailable: "Address not available",
      slot: "Slot",
    
      completedPickups: "Completed Pickups",
      completed: "COMPLETED",
    },

    pickupWorkflow: {
      title: "Pickup",
      pickupDetails: "Pickup details",
      completed: "Pickup Completed ✓",
      readOnlyMessage:
        "This pickup has been processed. Items and details are viewable in read-only mode.",
    
      scheduledSlot: "Scheduled Pickup Slot",
      delayed: "DELAYED",
      originalSlot: "Original Slot",
      revised: "Revised",
      delayReason: "Reason for delay",
    
      call: "Call",
      whatsApp: "WhatsApp",
      navigate: "Navigate",
      reschedule: "Reschedule",
      cancel: "Cancel",
    
      captureItemPhotos: "1. Capture Item Photos",
      openCamera: "Open Camera",
      noPhotos: "No photos captured yet",
      photosReady: "{count} photos ready",
      compressingPhoto: "Compressing photo...",
    
      customerItems: "Customer Items",
      show: "Show",
      hide: "Hide",
      tapCustomerItem:
        "Tap any item below to snap a photo and add it to pickup:",
    
      quantity: "Qty",
      added: "Added",
      add: "Add",
    
      selectItem: "Select Item",
      searchItem: "Search item (e.g. Shoes)",
      loadingItems: "Loading items...",
      noItemsFound: "No items found.",
      addItem: "Add Item",
    
      services: {
        laundry: "Laundry",
        shoeSpa: "Shoe Spa",
        dryClean: "Dry Clean",
        leatherItems: "Leather Items",
      },
    
      summary: "Summary",
      itemCount: "{count} items",
      noItemsAdded: "No items added",
      photoCount: "{count} photos",
    
      voiceInstructions: "Voice Instructions",
      noVoiceNote: "No voice note",
      optionalVoiceNote: "Optional note for the processing team.",
      recordedDuration: "{duration} recorded",
    
      totalItems: "Total Items",
      uploading: "Uploading...",
      completePickup: "Complete Pickup",
    
      captureItems: "Capture Items",
      cameraPermissionRequired: "Camera permission required.",
      confirmPhotos: "Confirm Photos",
      confirmPhotosCount: "Confirm Photos ({count})",

      confirmCompleteTask: "Are you sure you want to complete this task? This action cannot be undone.",
      completeTask: "Complete Task",

      cancelPickup: "Cancel Pickup",
      cancelReasonPlaceholder:
        "Enter reason OR record voice (one required)",
      recording: "Recording...",
      voiceRecorded: "Voice recorded",
      cancelReasonRequired:
        "Add a note or record a voice message to cancel the pickup.",
      close: "Close",
      cancelling: "Cancelling...",
      confirmCancel: "Confirm Cancel",
      confirm: "Confirm",
    
      whatsAppMessage:
        "Hello, I am your pickup rider. I have arrived for your laundry pickup.",
    
      rescheduleConfirmTitle: "Confirm Pickup Reschedule?",
      rescheduleConfirmMessage:
        "Are you sure you want to reschedule this pickup to {date}?",
      rescheduleConfirmFallback:
        "Are you sure you want to reschedule this pickup?",
    
      alerts: {
        locationNeeded: "Location needed",
        enableLocation:
          "Please enable location so pickup completion can use your current position.",
        locationUnavailable: "Location unavailable",
        locationFetchFailed:
          "We could not fetch location in the background. Please enable it and try again.",
      
        cancel: "Cancel",
        confirm: "Confirmation",
        confirmCompleteTask:
          "Are you sure you want to complete this task? This action cannot be undone.",
        completeTask: "Complete Task",
      
        success: "Success",
        error: "Error",
        permissionRequired: "Permission required",
        microphonePermission: "Microphone permission is needed.",
        cameraPermission: "Camera permission is required.",
      
        recordingFailed: "Recording failed",
        couldNotStartRecording: "Could not start recording.",
        couldNotFinishRecording: "Could not finish recording.",
        stopRecordingFailed: "Failed to stop recording",
      
        playbackError: "Playback error",
        unablePlayback: "Unable to play/pause recording.",
        unablePlayVoice: "Unable to play the voice note.",
      
        missingOrderId: "Missing order id",
        userInfoMissing: "User information missing. Please log in again.",
        pickupCancelled: "Pickup cancelled",
        requestTimeout: "Request timed out. Please check your connection.",
      
        captureFailed: "Failed to capture image",
        fileLoadFailed: "Failed to load file",
      
        selectItem: "Select item",
        chooseItem: "Choose an item for these photos.",
        capturePhotos: "Capture photos",
        takePhotoFirst: "Take at least one photo first.",
      
        noItems: "No items",
        captureOneItem:
          "Capture at least one item before completing pickup.",
      
        locationNotReady: "Location not ready",
        locationStillUnavailable:
          "Location is still unavailable. Please enable it and wait a moment before completing pickup.",
      
        tripNotStarted: "Trip / Shift Not Started 🛑",
        startTripFirst:
          "You cannot complete a pickup until you start your trip for today. Please go to the Dashboard to enter your starting Odometer reading.",
        startTripNow: "Start Trip Now",
      
        uploadFailed: "Upload failed",
        pickupCompleted: "Pickup completed successfully.",
        rescheduled: "Pickup rescheduled successfully",
      
        failedToLoad: "Failed to load pickup",
        failedToLoadCatalog: "Failed to load catalog items",
        failedToReschedule: "Failed to reschedule pickup",
        failedToCancel: "Failed to cancel pickup",
      },
    },
    riderProfile: {
      riderUser: "Rider User",
      assignedPlant: "Assigned Plant",
      defaultPlant: "Delhi Central",
    
      totalOrders: "Total Orders",
      onTimeDelivery: "On-Time Delivery",
      riderRating: "Rider Rating",
    
      walletPayouts: "Wallet & Payouts",
      notifications: "Notifications",
      appSettings: "App Settings",
    
      logoutAccount: "Log Out Account",
      logoutTitle: "Logout",
      logoutMessage: "Are you sure you want to log out?",
      logout: "Logout",
      cancel: "Cancel",
    },
    trackingSetup: {
      title: "Tracking Setup",
      heroTitle: "Keep live location running",
      heroSubtitle:
        "This screen gives you the phone settings that matter for background sharing on your device.",
      prepareTracking: "Prepare Device for Tracking",
    
      deviceCheck: "Device check",
      refresh: "Refresh",
      locationAccess: "Location access",
      locationAccessSubtitle: "The app can read location on this phone.",
      backgroundLocation: "Background location",
      backgroundLocationSubtitle:
        "The app can keep sharing when the screen is off.",
      notifications: "Notifications",
      notificationsSubtitle:
        "The live tracking notification can stay visible.",
      trackingService: "Tracking service",
      trackingServiceSubtitle: "Live sharing is currently running.",
      batteryExemption: "Battery exemption",
      batteryExemptionSubtitle:
        "You already opened the battery optimization flow once.",
      ok: "OK",
      needsWork: "Needs work",
    
      quickSettings: "Quick phone settings",
      displayOverlay: "Display Over Other Apps",
      displayOverlaySubtitle:
        "Allow floating mini-window tracking overlay when using other apps.",
      appInfo: "Open App Info",
      appInfoSubtitle:
        "Turn on notifications, background activity, and check permissions.",
      batterySettings: "Open Battery Settings",
      batterySettingsSubtitle:
        "Set this app to Unrestricted / Don't optimize.",
      locationSettings: "Open Location Settings",
      locationSettingsSubtitle:
        "Make sure GPS and location services are enabled.",
      allSettings: "Open All Settings",
      allSettingsSubtitle: "Access system settings page if needed.",
    
      preferences: "Tracking preferences",
      updateInterval: "Update Interval",
      movementSensitivity: "Movement Sensitivity",
      savePreferences: "Save Preferences",
    
      whyThisMatters: "Why this matters",
      whyThisMattersText:
        "Android can pause background work aggressively when the screen is off. A foreground service, battery exemption, and auto-start approval are the practical way to keep live location sharing running.",
      goToDashboard: "Go to Dashboard",
    
      alerts: {
        locationPermissionTitle: "Location permission required",
        locationPermissionMessage:
          "Please allow location access so the rider app can keep sharing location in the background.",
        backgroundPermissionTitle: "Background permission needed",
        backgroundPermissionMessage:
          "Allow location access all the time, then come back here and start tracking again.",
        batterySettingsTitle: "Battery settings",
        batterySettingsMessage:
          "Please set the app to Unrestricted and allow auto-start if the option exists.",
        trackingNotStartedTitle: "Tracking not started yet",
        trackingNotStartedMessage:
          "Use the Start Location Sharing button on the dashboard after these settings are enabled.",
        readyTitle: "Ready",
        readyMessage:
          "Your device is now prepared for live location sharing.",
        savedTitle: "Saved",
        savedMessage: "Tracking preferences have been updated.",
      },
    },
    tasks: {
      totalStops: "Total Stops",
      distance: "Distance",
      estimatedTime: "Est. Time",
    
      currentTask: "Current Task",
      delayed: "DELAYED",
      estimated: "Estimated :",
      collect: "Collect :",
      pickupSlot: "Pickup Slot:",
      deliverySlot: "Delivery Slot:",
      startWorkflow: "Complete Task",
    
      remainingRouteTasks: "Remaining Route Tasks",
      slot: "Slot:",
      stopLocationAddress: "Stop #{index} Location Address",
      stopAddress: "Stop #{index} Address",
      showFewerTasks: "Show fewer tasks",
      viewAllRemainingTasks: "View all remaining tasks ({count})",
    
      allRouteTasksCompleted: "All Route Tasks Completed 🎉",
      allTasksCompletedMessage:
        "You've finished all {count} pickup & delivery tasks in this trip route.",
    
      completedTasks: "Completed Tasks ({count})",
      completed: "COMPLETED",
    
      noTasksAssigned: "No Tasks Assigned Right Now",
      noTasksMessage:
        "You currently have no active or completed pickup/delivery tasks. Pull down to refresh or check back later.",
      refreshTasks: "Refresh Tasks",
    },
    wallet: {
      withdrawFunds: "Withdraw Funds",
      availableBalance: "Available Balance",
      earningsSafe: "Your earnings are safe with us",
      todayEarnings: "Today's Earnings",
      averageEarnings: "Average earnings per order: ₹30",
      minimumWithdrawalNotice: "Minimum withdrawal amount is ₹5,000",
      withdrawAmount: "Withdraw ₹2,450.00",
      earningHistory: "Earning History",
      withdrawalHistory: "Withdrawal History",
      balance: "Balance",
      minimumWithdrawalTitle: "Minimum Withdrawal Amount",
      minimumWithdrawalMessage:
        "Minimum withdrawal amount is ₹5,000. Your current available balance is ₹2,450.00.",
      ok: "OK",

      transactions: {
        bankWithdrawal: "Bank Withdrawal",
        orderDeliveryCommission: "Order Delivery Commission",
        weeklyBonusIncentive: "Weekly Bonus Incentive",
      },

      dates: {
        jun7: "Jun 7, 2026",
        may31: "May 31, 2026",
        may26: "May 26, 2026",
        todayTime: "Today, 02:45 PM",
        yesterdayTime: "Yesterday, 06:00 PM",
      },
    },
    msg91Call: {
      title: "MSG91 Masked Call",
      pickupTask: "Pickup Task",
      deliveryTask: "Delivery Task",
      customerTask: "Customer Task",
      customerLabel: "CUSTOMER",
      customerFallback: "Customer",
      protectedViaMsg91: "Protected via MSG91",
      msg91NumberLabel: "MSG91 NUMBER",
      defaultCallerName: "DryDash MSG91 Number",
      yourReceivingPhoneLabel: "YOUR RECEIVING PHONE",
      change: "Change",
      notSet: "Not set",
      phonePlaceholder: "10-digit mobile number",
      howItWorks:
        "MSG91 calls your phone first from {callerId}. When you answer, it connects you to the customer without sharing your personal number.",
      checkingMsg91: "Checking MSG91...",
      connectingMsg91: "Connecting to MSG91...",
      connectingHint:
        "Sending Click-to-Call request. Keep your phone ready to receive an incoming call.",
      processingCall: "Processing call...",
      callIdLabel: "ID:",
      durationLabel: "Duration:",
      durationUnit: "s",
      callViaMsg91: "Confirm & Call",
      callAgainViaMsg91: "Call Again via MSG91",
      cancel: "Cancel",
      confirmPromptTitle: "Confirm Call",
      confirmPromptMessage:
        "Do you want to call {customer} via MSG91 now?",
      fallbackDirectCall: "Fallback: Direct Phone Call",
      recentCallsTitle: "RECENT CALLS FOR THIS TASK",
      invalidRiderPhoneError:
        "Enter your valid 10-digit mobile number so MSG91 can call you first.",
      missingConfigError:
        "MSG91 Voice is not configured on backend ({details}).",
      couldNotStartError: "Could not start MSG91 call.",
      failedInitiateError: "Failed to initiate MSG91 call. Please try again.",
      statuses: {
        initiated: {
          label: "Initiating Call",
          hint: "Sending request to MSG91...",
        },
        queued: {
          label: "Dialing Your Phone",
          hint: "MSG91 is calling your phone now. Pick up the incoming call to connect with the customer.",
        },
        ringing: {
          label: "Ringing",
          hint: "Phone is ringing. Stay on the line to bridge with the customer.",
        },
        in_progress: {
          label: "Connected",
          hint: "You are connected with the customer via MSG91.",
        },
        completed: {
          label: "Completed",
          hint: "Call ended and logged.",
        },
        busy: {
          label: "Busy",
          hint: "Line was busy. Tap Call Again to retry.",
        },
        no_answer: {
          label: "No Answer",
          hint: "Call was not answered. You can try again.",
        },
        failed: {
          label: "Failed",
          hint: "MSG91 could not connect the call.",
        },
        cancelled: {
          label: "Cancelled",
          hint: "Call was cancelled.",
        },
      },
    },

  };
  
  export default en;