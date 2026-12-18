const hi = {
    auth: {
    welcomeTitle: "Shiptos में आपका स्वागत है",
    welcomeSubtitle: "राइडर के रूप में लॉग इन करने के लिए अपना पंजीकृत मोबाइल नंबर दर्ज करें",
    mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
    invalidMobile: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    failedToSendOtp: "OTP भेजने में विफल",
    unableToSendOtp: "OTP भेजने में असमर्थ। कृपया पुनः प्रयास करें।",
    getOtp: "OTP प्राप्त करें",

    otp: {
      title: "OTP सत्यापित करें",
      subtitle: "आपके मोबाइल नंबर पर भेजा गया 6 अंकों का कोड दर्ज करें",
      mobileNumber: "मोबाइल नंबर",
      enterCode: "6 अंकों का कोड दर्ज करें",
      verifyContinue: "सत्यापित करें और आगे बढ़ें",
      didntReceiveCode: "कोड प्राप्त नहीं हुआ?",
      sending: "OTP भेजा जा रहा है...",
      resend: "OTP दोबारा भेजें",
      resendIn: "{seconds} सेकंड में दोबारा भेजें",
      sentSuccessfully: "OTP सफलतापूर्वक भेजा गया ✓",
      failedToResend: "OTP दोबारा भेजने में विफल",
      resendError: "OTP दोबारा भेजने में असमर्थ। कृपया पुनः प्रयास करें।",
      invalidCode: "कृपया सही 6 अंकों का OTP दर्ज करें।",
      verificationFailed: "OTP सत्यापन विफल रहा",
      invalidOtp: "गलत OTP कोड। कृपया पुनः प्रयास करें।",
    },

    },
    alert: {
      success: "सफल",
      error: "त्रुटि",
      warning: "चेतावनी",
      information: "जानकारी",
      confirmation: "पुष्टि",
      ok: "ठीक है",
    },
    common: {
      home: "होम",
      cancel: "रद्द करें",
      submit: "जमा करें",
      back: "वापस",
      loading: "लोड हो रहा है...",
    },
    dashboard: {
      hello: "नमस्ते",
      rider: "राइडर",
      morning: "सुबह",
      afternoon: "दोपहर",
      evening: "शाम",
      night: "रात",
      readyToManageTasks: "अपने सक्रिय डिलीवरी कार्यों को संभालने के लिए तैयार रहें",
      
      odometerLocation: "ओडोमीटर और लोकेशन",
      trackingActive: "ट्रैकिंग चालू है",
      trackingOff: "ट्रैकिंग बंद है",
      activeOdometerTrip: "सक्रिय ओडोमीटर ट्रिप",
      startOdometerTrip: "ओडोमीटर ट्रिप शुरू करें",
      startKm: "शुरुआती KM",
      recorded: "दर्ज किया गया",
      tapToEnd: "समाप्त करने के लिए टैप करें",
      recordOdometerAndStartGps: "ओडोमीटर दर्ज करें और लाइव GPS शुरू करें",
      endTrip: "ट्रिप समाप्त करें",
      startTrip: "ट्रिप शुरू करें",

      gps: "GPS",
      syncingLocation: "लोकेशन सिंक हो रही है...",
      gpsReady: "GPS तैयार है",
      setup: "सेटअप",
      noTripStarted: "अभी तक कोई ट्रिप शुरू नहीं हुई है",
      startTripBeforeWorkflow:
        "कार्य शुरू करने से पहले आपको अपनी ट्रिप शुरू करनी होगी।",
      noTaskAssigned: "कोई कार्य असाइन नहीं किया गया",
      taskNotAssignedMessage: "आपको अभी तक कोई कार्य असाइन नहीं किया गया है। कृपया कार्य असाइन होने तक प्रतीक्षा करें।",
      permissionRequired: "अनुमति आवश्यक है",
      cameraPermissionMessage: "ओडोमीटर की फोटो लेने के लिए कैमरा एक्सेस आवश्यक है।",
      okay: "ठीक है",
      missingInformation: "जानकारी अधूरी है",
      enterStartKmAndPhoto: "कृपया शुरुआती KM दर्ज करें और ओडोमीटर की फोटो लें",
      enterEndKmAndPhoto: "कृपया अंतिम KM दर्ज करें और ओडोमीटर की फोटो लें",
    
      tripStarted: "ट्रिप शुरू हो गई",
      tripStartedMessage: "ओडोमीटर ट्रिप शुरू हो गई है और लाइव लोकेशन ट्रैकिंग चालू हो गई है!",
      tripCompleted: "ट्रिप पूरी हो गई",
      distanceCovered: "कुल दूरी: {distance} KM",
      trackingStoppedMessage: "लाइव लोकेशन ट्रैकिंग बंद कर दी गई है। बहुत अच्छा काम!",
      error: "त्रुटि",
      failedToStartTrip: "ट्रिप शुरू करने में विफल",
      failedToEndTrip: "ट्रिप समाप्त करने में विफल",
      networkError: "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।",
    
      assignedRoute: "असाइन किया गया रूट",
      totalDistance: "कुल दूरी",
      estimatedDuration: "अनुमानित समय",
      totalStops: "कुल स्टॉप",
      hours: "घंटे",
      km: "किमी",
      noActiveTrip: "कोई सक्रिय ट्रिप असाइन नहीं है",
      refreshOrWait: "रिफ्रेश करने के लिए नीचे खींचें या डिस्पैचर द्वारा कार्य असाइन होने की प्रतीक्षा करें।",
    
      currentActiveTask: "वर्तमान सक्रिय कार्य",
      pickup: "पिकअप",
      delivery: "डिलीवरी",
      delayed: "देरी हुई",
      completed: "पूरा हुआ",
      estimated: "अनुमानित",
      collect: "प्राप्त करें",
      pickupSlot: "पिकअप समय",
      deliverySlot: "डिलीवरी समय",
      navigate: "रास्ता देखें",
      viewDetails: "विवरण देखें",
      startWorkflow: "कार्य शुरू करें",
      stopLocationAddress: "स्टॉप #{index} का पता",
    
      endOdometerTrip: "ओडोमीटर ट्रिप समाप्त करें",
      startOdometerTripTitle: "ओडोमीटर ट्रिप शुरू करें",
      recordFinalReading: "अंतिम ओडोमीटर रीडिंग दर्ज करें और लोकेशन ट्रैकिंग बंद करें",
      recordStartingReading: "शुरुआती ओडोमीटर रीडिंग दर्ज करें और लोकेशन ट्रैकिंग शुरू करें",
      odometerReading: "ओडोमीटर रीडिंग (KM)",
      enterEndingKm: "अंतिम KM दर्ज करें",
      enterStartingKm: "शुरुआती KM दर्ज करें",
      odometerPhoto: "ओडोमीटर की फोटो",
      compressing: "फोटो कंप्रेस हो रही है...",
      compressed: "कंप्रेस की गई",
      retakePhoto: "दोबारा फोटो लें",
      captureOdometer: "ओडोमीटर की फोटो लें",
      captureOdometerDescription: "अपने ओडोमीटर की स्पष्ट फोटो लें",
      cancel: "रद्द करें",
      processing: "प्रोसेस हो रहा है...",
      endTripAndStopTracking: "ट्रिप समाप्त करें और ट्रैकिंग बंद करें",
      startTripAndTrackLocation: "ट्रिप शुरू करें और लोकेशन ट्रैक करें",
    },
   help: {
      title: "सहायता केंद्र",
      subtitle: "हम आपकी कैसे मदद कर सकते हैं?",
      tripIssues: "ट्रिप और शिफ्ट से जुड़ी समस्याएँ",
      orderIssues: "ऑर्डर और डिलीवरी से जुड़ी समस्याएँ",
      paymentIssues: "भुगतान और कमाई",
    },
    
    helpDesk: {
      title: "हेल्प डेस्क",
      subtitle: "हम आपकी सहायता के लिए यहाँ हैं।",
      needAssistance: "क्या आपको सहायता चाहिए?",
      supportReady: "हमारी सपोर्ट टीम आपकी मदद के लिए तैयार है।",
      supportAssistance: "सहायता उपलब्ध है",
      quickSupport: "त्वरित सहायता",
      callSupport: "सपोर्ट को कॉल करें",
      talkToTeam: "हमारी टीम से बात करें",
      emailSupport: "ईमेल सहायता",
      sendEmail: "हमें ईमेल भेजें",
      loadingNumber: "MSG91 नंबर लोड हो रहा है...",
      helplineUnavailableTitle: "सपोर्ट नंबर उपलब्ध नहीं है",
      helplineUnavailableMessage:
        "अभी MSG91 हेल्पलाइन नंबर लोड नहीं हो सका। कृपया इंटरनेट कनेक्शन जाँचें या ईमेल सहायता का उपयोग करें।",
      dialerUnavailableTitle: "डायलर उपलब्ध नहीं है",
      dialerUnavailableMessage: "कृपया अपने फोन से {number} पर कॉल करें।",
      browseTopics: "सहायता विषय देखें",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
      stillNeedHelp: "क्या आपको अभी भी मदद चाहिए?",
      contactFurther: "अधिक सहायता के लिए हमारी सपोर्ट टीम से संपर्क करें।",
      contactSupport: "सपोर्ट से संपर्क करें",
      topics: {
        tripShiftTitle: "ट्रिप और शिफ्ट संबंधी समस्याएँ",
        tripShiftSubtitle: "अपनी दैनिक ट्रिप शुरू या समाप्त करना",
        orderDeliveryTitle: "ऑर्डर और डिलीवरी संबंधी समस्याएँ",
        orderDeliverySubtitle: "पिकअप या डिलीवरी में समस्याएँ",
        paymentEarningsTitle: "भुगतान और कमाई",
        paymentEarningsSubtitle: "भुगतान, प्रोत्साहन और कमाई",
        appTechnicalTitle: "ऐप और तकनीकी समस्याएँ",
        appTechnicalSubtitle: "ऐप त्रुटियाँ, GPS या ट्रैकिंग समस्याएँ",
        accountProfileTitle: "खाता और प्रोफ़ाइल",
        accountProfileSubtitle: "अपनी व्यक्तिगत जानकारी अपडेट करें",
      },
      faqs: {
        tripQuestion: "अगर मेरी ट्रिप शुरू नहीं हो रही है, तो मुझे क्या करना चाहिए?",
        tripAnswer: "सुनिश्चित करें कि शुरुआती ओडोमीटर रीडिंग सही दर्ज की गई है और आवश्यक ओडोमीटर फोटो अपलोड की गई है। लोकेशन अनुमति और इंटरनेट कनेक्शन जाँचें। समस्या बनी रहने पर सपोर्ट से संपर्क करें।",
        ordersQuestion: "अगर मुझे असाइन किए गए ऑर्डर दिखाई नहीं दे रहे हैं, तो क्या करूँ?",
        ordersAnswer: "अपना इंटरनेट कनेक्शन जाँचें और Tasks स्क्रीन को रिफ्रेश करें। यदि असाइन किए गए ऑर्डर फिर भी दिखाई नहीं देते हैं, तो सपोर्ट टीम से संपर्क करें।",
        gpsQuestion: "अगर GPS ट्रैकिंग बंद हो जाए, तो मुझे क्या करना चाहिए?",
        gpsAnswer: "लोकेशन अनुमति चालू करें, बैकग्राउंड लोकेशन एक्सेस दें और सुनिश्चित करें कि बैटरी ऑप्टिमाइज़ेशन ऐप को प्रतिबंधित नहीं कर रहा है।",
        paymentQuestion: "भुगतान संबंधी समस्या की रिपोर्ट कैसे करूँ?",
        paymentAnswer: "अपने राइडर विवरण, संबंधित ऑर्डर जानकारी और भुगतान विवरण के साथ सपोर्ट टीम से संपर्क करें।",
      },
    },

    navigation: {
      home: "होम",
      tasks: "कार्य",
      helpDesk: "सहायता केंद्र",
      profile: "प्रोफ़ाइल",
    },
    notifications: {
      title: "सूचनाएं",
      emptyTitle: "अभी कोई सूचना नहीं है",
      emptyMessage: "पिकअप या डिलीवरी से जुड़ी नई सूचनाएं यहां दिखाई देंगी",
    },
    pickup: {
      noPickups: "अभी कोई पिकअप नहीं है",
      noPickupsDescription:
        "आपके सभी पिकअप पूरे हो चुके हैं। नए पिकअप असाइन होने पर यहाँ दिखाई देंगे।",
    
      assignedPickups: "असाइन किए गए पिकअप",
      noPendingPickups: "कोई पेंडिंग पिकअप नहीं है",
      noPendingPickupsDescription:
        "आपके सभी पेंडिंग पिकअप पूरे हो चुके हैं।",
    
      delayed: "देरी हुई",
      customer: "ग्राहक",
      addressNotAvailable: "पता उपलब्ध नहीं है",
      slot: "समय स्लॉट",
    
      completedPickups: "पूरे किए गए पिकअप",
      completed: "पूरा हुआ",
    },
    pickupWorkflow: {
      title: "पिकअप",
      pickupDetails: "पिकअप विवरण",
      completed: "पिकअप पूरा हुआ ✓",
      readOnlyMessage:
        "यह पिकअप प्रोसेस हो चुका है। आइटम और विवरण केवल देखने के लिए उपलब्ध हैं।",
    
      scheduledSlot: "निर्धारित पिकअप समय",
      delayed: "देरी हुई",
      originalSlot: "मूल समय",
      revised: "संशोधित समय",
      delayReason: "देरी का कारण",
    
      call: "कॉल करें",
      whatsApp: "व्हाट्सएप",
      navigate: "नेविगेट करें",
      reschedule: "समय बदलें",
      cancel: "रद्द करें",
    
      captureItemPhotos: "1. आइटम की फोटो लें",
      openCamera: "कैमरा खोलें",
      noPhotos: "अभी तक कोई फोटो नहीं ली गई",
      photosReady: "{count} फोटो तैयार हैं",
      compressingPhoto: "फोटो कंप्रेस हो रही है...",
    
      customerItems: "ग्राहक के आइटम",
      show: "दिखाएँ",
      hide: "छिपाएँ",
      tapCustomerItem:
        "फोटो लेने और पिकअप में जोड़ने के लिए नीचे किसी भी आइटम पर टैप करें:",
    
      quantity: "मात्रा",
      added: "जोड़ा गया",
      add: "जोड़ें",
    
      selectItem: "आइटम चुनें",
      searchItem: "आइटम खोजें (जैसे जूते)",
      loadingItems: "आइटम लोड हो रहे हैं...",
      noItemsFound: "कोई आइटम नहीं मिला।",
      addItem: "आइटम जोड़ें",
    
      services: {
        laundry: "लॉन्ड्री",
        shoeSpa: "शू स्पा",
        dryClean: "ड्राई क्लीन",
        leatherItems: "लेदर आइटम",
      },
    
      summary: "सारांश",
      itemCount: "{count} आइटम",
      noItemsAdded: "कोई आइटम नहीं जोड़ा गया",
      photoCount: "{count} फोटो",
    
      voiceInstructions: "वॉइस निर्देश",
      noVoiceNote: "कोई वॉइस नोट नहीं",
      optionalVoiceNote: "प्रोसेसिंग टीम के लिए वैकल्पिक संदेश।",
      recordedDuration: "{duration} रिकॉर्ड किया गया",
    
      totalItems: "कुल आइटम",
      uploading: "अपलोड हो रहा है...",
      completePickup: "पिकअप पूरा करें",
    
      captureItems: "आइटम की फोटो लें",
      cameraPermissionRequired: "कैमरा अनुमति आवश्यक है।",
      confirmPhotos: "फोटो कन्फर्म करें",
      confirmPhotosCount: "फोटो कन्फर्म करें ({count})",
    
      confirmCompleteTask: "क्या आप वाकई इस टास्क को पूरा करना चाहते हैं? इस कार्रवाई को वापस नहीं किया जा सकता।",
      completeTask: "टास्क पूरा करें",
      
      cancelPickup: "पिकअप रद्द करें",
      cancelReasonPlaceholder:
        "कारण लिखें या वॉइस रिकॉर्ड करें (एक आवश्यक है)",
      recording: "रिकॉर्डिंग हो रही है...",
      voiceRecorded: "वॉइस रिकॉर्ड हो गई",
      cancelReasonRequired:
        "पिकअप रद्द करने के लिए नोट लिखें या वॉइस मैसेज रिकॉर्ड करें।",
      close: "बंद करें",
      cancelling: "रद्द किया जा रहा है...",
      confirmCancel: "रद्द करने की पुष्टि करें",
      confirm: "पुष्टि करें",
    
      whatsAppMessage:
        "नमस्ते, मैं आपका पिकअप राइडर हूँ। मैं आपकी लॉन्ड्री लेने के लिए पहुँच गया हूँ।",
    
      rescheduleConfirmTitle: "पिकअप का समय बदलने की पुष्टि करें?",
      rescheduleConfirmMessage:
        "क्या आप वाकई इस पिकअप का समय {date} करना चाहते हैं?",
      rescheduleConfirmFallback:
        "क्या आप वाकई इस पिकअप का समय बदलना चाहते हैं?",
        alerts: {
          locationNeeded: "लोकेशन आवश्यक है",
          enableLocation:
            "पिकअप पूरा करने के लिए कृपया लोकेशन चालू करें ताकि आपकी वर्तमान स्थिति का उपयोग किया जा सके।",
          locationUnavailable: "लोकेशन उपलब्ध नहीं है",
          locationFetchFailed:
            "बैकग्राउंड में लोकेशन प्राप्त नहीं हो सकी। कृपया लोकेशन चालू करके दोबारा प्रयास करें।",
        
          success: "सफल",
          error: "त्रुटि",
          permissionRequired: "अनुमति आवश्यक है",
          microphonePermission: "माइक्रोफोन की अनुमति आवश्यक है।",
          cameraPermission: "कैमरा की अनुमति आवश्यक है।",
        
          recordingFailed: "रिकॉर्डिंग विफल",
          couldNotStartRecording: "रिकॉर्डिंग शुरू नहीं हो सकी।",
          couldNotFinishRecording: "रिकॉर्डिंग पूरी नहीं हो सकी।",
          stopRecordingFailed: "रिकॉर्डिंग बंद नहीं हो सकी",
        
          playbackError: "प्लेबैक त्रुटि",
          unablePlayback: "रिकॉर्डिंग चलाने या रोकने में असमर्थ।",
          unablePlayVoice: "वॉइस नोट चलाने में असमर्थ।",
        
          missingOrderId: "ऑर्डर आईडी उपलब्ध नहीं है",
          userInfoMissing:
            "यूज़र की जानकारी उपलब्ध नहीं है। कृपया दोबारा लॉग इन करें।",
          pickupCancelled: "पिकअप रद्द कर दिया गया",
          requestTimeout:
            "रिक्वेस्ट का समय समाप्त हो गया। कृपया अपना इंटरनेट कनेक्शन जाँचें।",
        
          captureFailed: "फोटो लेने में विफल",
          fileLoadFailed: "फाइल लोड नहीं हो सकी",
        
          selectItem: "आइटम चुनें",
          chooseItem: "इन फोटो के लिए एक आइटम चुनें।",
          capturePhotos: "फोटो लें",
          takePhotoFirst: "कृपया पहले कम से कम एक फोटो लें।",
        
          noItems: "कोई आइटम नहीं",
          captureOneItem:
            "पिकअप पूरा करने से पहले कम से कम एक आइटम की फोटो लें।",
        
          locationNotReady: "लोकेशन तैयार नहीं है",
          locationStillUnavailable:
            "लोकेशन अभी उपलब्ध नहीं है। कृपया इसे चालू करें और पिकअप पूरा करने से पहले कुछ देर प्रतीक्षा करें।",
        
          tripNotStarted: "ट्रिप / शिफ्ट शुरू नहीं हुई है 🛑",
          startTripFirst:
            "आज की ट्रिप शुरू किए बिना आप पिकअप पूरा नहीं कर सकते। कृपया डैशबोर्ड पर जाकर शुरुआती ओडोमीटर रीडिंग दर्ज करें।",
          startTripNow: "अभी ट्रिप शुरू करें",
        
          confirmCompleteTask:
            "क्या आप वाकई इस टास्क को पूरा करना चाहते हैं? इस कार्रवाई को वापस नहीं किया जा सकता।",
          completeTask: "टास्क पूरा करें",
          cancel: "रद्द करें",
          confirm: "पुष्टि करें",
        
          uploadFailed: "अपलोड विफल",
          pickupCompleted: "पिकअप सफलतापूर्वक पूरा हुआ।",
          rescheduled: "पिकअप का समय सफलतापूर्वक बदल दिया गया",
        
          failedToLoad: "पिकअप लोड नहीं हो सका",
          failedToLoadCatalog: "आइटम लोड नहीं हो सके",
          failedToReschedule: "पिकअप का समय बदलने में विफल",
          failedToCancel: "पिकअप रद्द करने में विफल",
        },

    },
    riderProfile: {
      riderUser: "राइडर यूज़र",
      assignedPlant: "आवंटित प्लांट",
      defaultPlant: "दिल्ली सेंट्रल",
    
      totalOrders: "कुल ऑर्डर",
      onTimeDelivery: "समय पर डिलीवरी",
      riderRating: "राइडर रेटिंग",
    
      walletPayouts: "वॉलेट और भुगतान",
      notifications: "सूचनाएँ",
      appSettings: "ऐप सेटिंग्स",
    
      logoutAccount: "अकाउंट से लॉग आउट करें",
      logoutTitle: "लॉग आउट",
      logoutMessage: "क्या आप वाकई लॉग आउट करना चाहते हैं?",
      logout: "लॉग आउट",
      cancel: "रद्द करें",
    },
    trackingSetup: {
      title: "ट्रैकिंग सेटअप",
      heroTitle: "लाइव लोकेशन चालू रखें",
      heroSubtitle:
        "यह स्क्रीन आपके फ़ोन की उन सेटिंग्स के बारे में बताती है जो बैकग्राउंड में लोकेशन शेयर करने के लिए ज़रूरी हैं।",
      prepareTracking: "ट्रैकिंग के लिए डिवाइस तैयार करें",
    
      deviceCheck: "डिवाइस की जाँच",
      refresh: "रिफ्रेश करें",
      locationAccess: "लोकेशन एक्सेस",
      locationAccessSubtitle: "ऐप इस फ़ोन की लोकेशन प्राप्त कर सकता है।",
      backgroundLocation: "बैकग्राउंड लोकेशन",
      backgroundLocationSubtitle:
        "स्क्रीन बंद होने पर भी ऐप लोकेशन शेयर कर सकता है।",
      notifications: "नोटिफिकेशन",
      notificationsSubtitle:
        "लाइव ट्रैकिंग का नोटिफिकेशन दिखाई देता रहेगा।",
      trackingService: "ट्रैकिंग सर्विस",
      trackingServiceSubtitle: "लाइव लोकेशन शेयरिंग अभी चालू है।",
      batteryExemption: "बैटरी ऑप्टिमाइज़ेशन",
      batteryExemptionSubtitle:
        "आपने पहले ही बैटरी ऑप्टिमाइज़ेशन सेटिंग खोली है।",
      ok: "ठीक है",
      needsWork: "ध्यान दें",
    
      quickSettings: "फ़ोन की ज़रूरी सेटिंग्स",
      displayOverlay: "अन्य ऐप्स के ऊपर दिखाएँ",
      displayOverlaySubtitle:
        "दूसरे ऐप्स इस्तेमाल करते समय फ्लोटिंग मिनी-विंडो ट्रैकिंग ओवरले की अनुमति दें।",
      appInfo: "ऐप की जानकारी खोलें",
      appInfoSubtitle:
        "नोटिफिकेशन और बैकग्राउंड एक्टिविटी चालू करें और परमिशन जाँचें।",
      batterySettings: "बैटरी सेटिंग्स खोलें",
      batterySettingsSubtitle:
        "इस ऐप को Unrestricted / Don't optimize पर सेट करें।",
      locationSettings: "लोकेशन सेटिंग्स खोलें",
      locationSettingsSubtitle:
        "सुनिश्चित करें कि GPS और लोकेशन सर्विस चालू हैं।",
      allSettings: "सभी सेटिंग्स खोलें",
      allSettingsSubtitle: "ज़रूरत पड़ने पर फ़ोन की सिस्टम सेटिंग्स खोलें।",
    
      preferences: "ट्रैकिंग प्राथमिकताएँ",
      updateInterval: "अपडेट का अंतराल",
      movementSensitivity: "मूवमेंट सेंसिटिविटी",
      savePreferences: "सेटिंग्स सेव करें",
    
      whyThisMatters: "यह क्यों ज़रूरी है",
      whyThisMattersText:
        "Android स्क्रीन बंद होने पर बैकग्राउंड में चलने वाले काम को रोक सकता है। लाइव लोकेशन शेयरिंग जारी रखने के लिए Foreground Service, बैटरी छूट और Auto-start की अनुमति ज़रूरी है।",
      goToDashboard: "डैशबोर्ड पर जाएँ",
    
      alerts: {
        locationPermissionTitle: "लोकेशन परमिशन ज़रूरी है",
        locationPermissionMessage:
          "कृपया लोकेशन एक्सेस की अनुमति दें ताकि राइडर ऐप बैकग्राउंड में लोकेशन शेयर कर सके।",
        backgroundPermissionTitle: "बैकग्राउंड परमिशन ज़रूरी है",
        backgroundPermissionMessage:
          "लोकेशन एक्सेस को हमेशा अनुमति दें। इसके बाद यहाँ वापस आकर ट्रैकिंग शुरू करें।",
        batterySettingsTitle: "बैटरी सेटिंग्स",
        batterySettingsMessage:
          "कृपया ऐप को Unrestricted पर सेट करें और विकल्प उपलब्ध होने पर Auto-start की अनुमति दें।",
        trackingNotStartedTitle: "ट्रैकिंग अभी शुरू नहीं हुई है",
        trackingNotStartedMessage:
          "इन सेटिंग्स को चालू करने के बाद डैशबोर्ड पर Start Location Sharing बटन का उपयोग करें।",
        readyTitle: "तैयार है",
        readyMessage:
          "आपका डिवाइस अब लाइव लोकेशन शेयरिंग के लिए तैयार है।",
        savedTitle: "सेव हो गया",
        savedMessage: "ट्रैकिंग प्राथमिकताएँ अपडेट कर दी गई हैं।",
      },
    },
    tasks: {
      totalStops: "कुल स्टॉप",
      distance: "दूरी",
      estimatedTime: "अनुमानित समय",
    
      currentTask: "वर्तमान कार्य",
      delayed: "देरी हुई",
      estimated: "अनुमानित :",
      collect: "वसूल करें :",
      pickupSlot: "पिकअप समय:",
      deliverySlot: "डिलीवरी समय:",
      startWorkflow: "कार्य शुरू करें",
    
      remainingRouteTasks: "बाकी रूट के कार्य",
      slot: "समय:",
      stopLocationAddress: "स्टॉप #{index} का स्थान",
      stopAddress: "स्टॉप #{index} का पता",
      showFewerTasks: "कम कार्य दिखाएं",
      viewAllRemainingTasks: "बाकी सभी कार्य देखें ({count})",
    
      allRouteTasksCompleted: "रूट के सभी कार्य पूरे हो गए 🎉",
      allTasksCompletedMessage:
        "आपने इस ट्रिप के सभी {count} पिकअप और डिलीवरी कार्य पूरे कर लिए हैं।",
    
      completedTasks: "पूरे किए गए कार्य ({count})",
      completed: "पूरा हुआ",
    
      noTasksAssigned: "अभी कोई कार्य असाइन नहीं किया गया है",
      noTasksMessage:
        "अभी आपके पास कोई सक्रिय या पूरा किया गया पिकअप/डिलीवरी कार्य नहीं है। रिफ्रेश करने के लिए नीचे खींचें या बाद में फिर से देखें।",
      refreshTasks: "कार्य रिफ्रेश करें",
    },
    wallet: {
      withdrawFunds: "पैसे निकालें",
      availableBalance: "उपलब्ध बैलेंस",
      earningsSafe: "आपकी कमाई हमारे पास सुरक्षित है",
      todayEarnings: "आज की कमाई",
      averageEarnings: "प्रति ऑर्डर औसत कमाई: ₹30",
      minimumWithdrawalNotice: "पैसे निकालने की न्यूनतम राशि ₹5,000 है",
      withdrawAmount: "₹2,450.00 निकालें",
      earningHistory: "कमाई का इतिहास",
      withdrawalHistory: "निकासी का इतिहास",
      balance: "बैलेंस",
      minimumWithdrawalTitle: "न्यूनतम निकासी राशि",
      minimumWithdrawalMessage:
        "पैसे निकालने की न्यूनतम राशि ₹5,000 है। आपका वर्तमान उपलब्ध बैलेंस ₹2,450.00 है।",
      ok: "ठीक है",

      transactions: {
        bankWithdrawal: "बैंक से निकासी",
        orderDeliveryCommission: "ऑर्डर डिलीवरी कमीशन",
        weeklyBonusIncentive: "साप्ताहिक बोनस प्रोत्साहन",
      },

      dates: {
        jun7: "7 जून, 2026",
        may31: "31 मई, 2026",
        may26: "26 मई, 2026",
        todayTime: "आज, दोपहर 02:45 बजे",
        yesterdayTime: "कल, शाम 06:00 बजे",
      },
    },
    msg91Call: {
      title: "MSG91 मास्क कॉल",
      pickupTask: "पिकअप कार्य",
      deliveryTask: "डिलीवरी कार्य",
      customerTask: "ग्राहक कार्य",
      customerLabel: "ग्राहक",
      customerFallback: "ग्राहक",
      protectedViaMsg91: "MSG91 द्वारा सुरक्षित",
      msg91NumberLabel: "MSG91 नंबर",
      defaultCallerName: "DryDash MSG91 नंबर",
      yourReceivingPhoneLabel: "आपका कॉल रिसीव करने वाला नंबर",
      change: "बदलें",
      notSet: "सेट नहीं है",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      howItWorks:
        "MSG91 पहले {callerId} से आपके फोन पर कॉल करेगा। कॉल उठाने पर यह आपका निजी नंबर साझा किए बिना आपको ग्राहक से जोड़ देगा।",
      checkingMsg91: "MSG91 की जाँच हो रही है...",
      connectingMsg91: "MSG91 से जुड़ रहा है...",
      connectingHint:
        "कॉल अनुरोध भेजा जा रहा है। इनकमिंग कॉल उठाने के लिए अपना फोन तैयार रखें।",
      processingCall: "कॉल प्रोसेस हो रही है...",
      callIdLabel: "आईडी:",
      durationLabel: "अवधि:",
      durationUnit: " सेकंड",
      callViaMsg91: "MSG91 से कॉल करें",
      callAgainViaMsg91: "MSG91 से फिर कॉल करें",
      fallbackDirectCall: "विकल्प: सीधे फोन कॉल करें",
      recentCallsTitle: "इस कार्य की हालिया कॉल",
      invalidRiderPhoneError:
        "अपना सही 10 अंकों का मोबाइल नंबर दर्ज करें ताकि MSG91 पहले आपको कॉल कर सके।",
      missingConfigError:
        "बैकएंड पर MSG91 वॉइस कॉन्फ़िगर नहीं है ({details})।",
      couldNotStartError: "MSG91 कॉल शुरू नहीं हो सकी।",
      failedInitiateError: "MSG91 कॉल शुरू करने में विफल। कृपया पुनः प्रयास करें।",
      statuses: {
        initiated: {
          label: "कॉल शुरू हो रही है",
          hint: "MSG91 को अनुरोध भेजा जा रहा है...",
        },
        queued: {
          label: "आपके फोन पर कॉल आ रही है",
          hint: "MSG91 अभी आपके फोन पर कॉल कर रहा है। ग्राहक से जुड़ने के लिए आने वाली कॉल उठाएँ।",
        },
        ringing: {
          label: "घंटी बज रही है",
          hint: "फोन की घंटी बज रही है। ग्राहक से जुड़ने के लिए लाइन पर बने रहें।",
        },
        in_progress: {
          label: "कॉल जुड़ गई",
          hint: "आप MSG91 के माध्यम से ग्राहक से जुड़ चुके हैं।",
        },
        completed: {
          label: "कॉल पूरी हुई",
          hint: "कॉल समाप्त और रिकॉर्ड हो गई है।",
        },
        busy: {
          label: "व्यस्त",
          hint: "लाइन व्यस्त थी। फिर से प्रयास करने के लिए दोबारा कॉल करें।",
        },
        no_answer: {
          label: "कोई उत्तर नहीं",
          hint: "कॉल का उत्तर नहीं मिला। आप दोबारा प्रयास कर सकते हैं।",
        },
        failed: {
          label: "विफल",
          hint: "MSG91 कॉल नहीं जोड़ सका।",
        },
        cancelled: {
          label: "रद्द",
          hint: "कॉल रद्द कर दी गई।",
        },
      },
    },
  };
  
  export default hi;