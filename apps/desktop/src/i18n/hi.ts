import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/hi'

// hi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const hi = defineLocale({
  common: {
    apply: 'लागू करें',
    back: 'वापस',
    save: 'सहेजें',
    saving: 'सहेज रहे हैं…',
    cancel: 'रद्द करें',
    change: 'बदलें',
    choose: 'चुनें',
    clear: 'साफ़ करें',
    close: 'बंद करें',
    collapse: 'संकुचित करें',
    confirm: 'पुष्टि करें',
    connect: 'कनेक्ट करें',
    connecting: 'कनेक्ट हो रहा है',
    continue: 'जारी रखें',
    copied: 'कॉपी हो गया',
    copy: 'कॉपी करें',
    copyFailed: 'कॉपी विफल रहा',
    delete: 'हटाएं',
    docs: 'दस्तावेज़',
    done: 'पूर्ण',
    error: 'त्रुटि',
    expand: 'विस्तृत करें',
    failed: 'विफल',
    formatJson: 'JSON फ़ॉर्मेट करें',
    free: 'मुफ़्त',
    loading: 'लोड हो रहा है…',
    notSet: 'सेट नहीं है',
    refresh: 'रिफ़्रेश करें',
    remove: 'हटाएँ',
    replace: 'बदलें',
    retry: 'पुनः प्रयास करें',
    run: 'चलाएँ',
    send: 'भेजें',
    set: 'सेट करें',
    skip: 'छोड़ें',
    update: 'अपडेट करें',
    tryHint: term => `“${term}” आज़माएँ`,
    on: 'चालू',
    off: 'बंद'
  },
  fileMenu: {
    revealFinder: 'Finder में दिखाएँ',
    revealExplorer: 'फ़ाइल एक्सप्लोरर में दिखाएँ',
    revealFileManager: 'युक्त फ़ोल्डर खोलें',
    revealInSidebar: 'फ़ाइल ट्री में दिखाएँ',
    copyPath: 'पथ कॉपी करें',
    copyRelativePath: 'सापेक्ष पथ कॉपी करें',
    rename: 'नाम बदलें…',
    delete: 'हटाएं',
    renameTitle: 'नाम बदलें',
    renameLabel: 'नया नाम',
    deleteTitle: name => `${name} हटाएँ?`,
    deleteBody: 'यह कचरे में (Trash) चला जाएगा — आप वहाँ से इसे पुनर्स्थापित कर सकते हैं।',
    pathCopied: 'पथ कॉपी हुआ'
  },
  boot: {
    ready: 'OpenAmer Desktop तैयार है',
    desktopBootFailedWithMessage: message => `डेस्कटॉप बूट विफल: ${message}`,
    steps: {
      connectingGateway: 'डेस्कटॉप गेटवे से कनेक्ट हो रहे हैं',
      loadingSettings: 'OpenAmer सेटिंग्स लोड हो रही हैं',
      loadingSessions: 'हाल की सेशन लोड हो रही हैं',
      startingDesktopConnection: 'डेस्कटॉप कनेक्शन शुरू हो रहा है',
      startingOpenAmerDesktop: 'OpenAmer Desktop शुरू हो रहा है…'
    },
    errors: {
      backgroundExited: 'OpenAmer की बैकग्राउंड प्रक्रिया समाप्त हो गई।',
      backgroundExitedDuringStartup: 'OpenAmer की बैकग्राउंड प्रक्रिया स्टार्टअप के दौरान समाप्त हो गई।',
      backendStopped: 'बैकएंड बंद हो गया',
      desktopBootFailed: 'डेस्कटॉप बूट विफल',
      gatewayConnectionLost: 'गेटवे से कनेक्शन टूट गया',
      gatewaySignInRequired: 'गेटवे में साइन-इन आवश्यक',
      ipcBridgeUnavailable: 'डेस्कटॉप IPC ब्रिज उपलब्ध नहीं है।'
    },
    failure: {
      title: 'OpenAmer शुरू नहीं हो सका',
      description:
        'बैकग्राउंड गेटवे स्टार्ट नहीं हुआ। नीचे दिए रिकवरी चरणों में से कोई आज़माएँ। यहाँ कुछ भी आपकी चैट या सेटिंग्स नहीं मिटाता।',
      remoteTitle: 'रिमोट गेटवे में साइन-इन आवश्यक',
      remoteDescription:
        'आपकी रिमोट गेटवे सेशन समाप्त हो गई है। फिर से कनेक्ट होने के लिए दोबारा साइन-इन करें। यहाँ कुछ भी आपकी चैट या सेटिंग्स नहीं मिटाता।',
      retry: 'पुनः प्रयास करें',
      repairInstall: 'इंस्टॉलेशन मरम्मत करें',
      useLocalGateway: 'लोकल गेटवे उपयोग करें',
      gatewaySettings: 'गेटवे सेटिंग्स',
      back: 'वापस',
      openLogs: 'लॉग खोलें',
      repairHint: 'मरम्मत इंस्टॉलर को फिर से चलाती है और नई मशीन पर कुछ मिनट ले सकती है।',
      remoteSignInHint: signInLabel =>
        `सहेए गए रिमोट ब्राउज़र सेशन से साइन-आउट करता है, फिर ${signInLabel} खोलता है। बंडल्ड बैकएंड पर जाने के लिए "लोकल गेटवे उपयोग करें" चुनें।`,
      signOutAndSignIn: 'साइन-आउट करें और साइन-इन करें',
      remoteFailureHint: 'गेटवे सेटिंग्स में URL और साइन-इन जाँचें, या लोकल गेटवे पर जाएँ।',
      hideRecentLogs: 'हाल के लॉग छिपाएँ',
      showRecentLogs: 'हाल के लॉग दिखाएँ',
      signedInTitle: 'साइन-इन हो गया',
      signedInMessage: 'रिमोट गेटवे से फिर से कनेक्ट हो रहा है…',
      signInIncompleteTitle: 'साइन-इन अधूरा',
      signInIncompleteMessage: 'लॉगिन विंडो प्रमाणीकरण पूरा होने से पहले बंद हो गई।',
      signInFailed: 'साइन-इन विफल',
      signInToRemoteGateway: 'रिमोट गेटवे में साइन-इन करें',
      signInWithProvider: provider => `${provider} से साइन-इन करें`,
      identityProvider: 'आपका पहचान प्रदाता'
    }
  },
  notifications: {
    region: 'सूचनाएँ',
    hide: 'छिपाएँ',
    show: 'दिखाएँ',
    more: count => `${count} और ${count === 1 ? 'सूचना' : 'सूचनाएँ'}`,
    clearAll: 'सब साफ़ करें',
    dismiss: 'सूचना हटाएँ',
    details: 'विवरण',
    copyDetail: 'विवरण कॉपी करें',
    copyDetailFailed: 'सूचना विवरण कॉपी नहीं हो सका',
    backendOutOfDateTitle: 'बैकएंड पुराना है',
    backendOutOfDateMessage:
      'आपका OpenAmer बैकएंड इस डेस्कटॉप बिल्ड से पुराना है और ठीक से काम नहीं कर सकता। संरेखित करने के लिए अपडेट करें।',
    installMethodUnsupportedTitle: 'असमर्थित इंस्टॉल विधि',
    updateOpenAmer: 'OpenAmer अपडेट करें',
    updateReadyTitle: 'अपडेट तैयार',
    updateReadyMessage: count => `${count} नया बदलाव${count === 1 ? 'परिवर्तन' : 'परिवर्तन'} उपलब्ध है।`,
    seeWhatsNew: 'नया क्या है देखें',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT को ELEVENLABS_API_KEY चाहिए।',
      elevenLabsRejectedKey: 'ElevenLabs ने API कुंजी अस्वीकार कर दी (401)।',
      gatewayAuthFailed: 'गेटवे प्रमाणीकरण विफल — अपनी API_SERVER_KEY जाँचें।',
      methodNotAllowed:
        'डेस्कटॉप बैकएंड ने वह अनुरोध अस्वीकार कर दिया (405 Method Not Allowed)। OpenAmer Desktop पुनः आरंभ करने का प्रयास करें।',
      microphonePermission: 'माइक्रोफ़ोन अनुमति अस्वीकार कर दी गई।',
      openaiRejectedApiKey: 'OpenAI ने API कुंजी अस्वीकार कर दी।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ने API कुंजी अस्वीकार कर दी (${status} invalid_api_key)।`,
      openaiTtsNeedsKey: 'OpenAI TTS को VOICE_TOOLS_OPENAI_KEY या OPENAI_API_KEY चाहिए।'
    },
    voice: {
      configureSpeechToText: 'वॉइस मोड उपयोग करने के लिए स्पीच-टू-टेक्स्ट कॉन्फ़िगर करें।',
      couldNotStartSession: 'वॉइस सेशन शुरू नहीं हो सका',
      microphoneAccessDenied: 'माइक्रोफ़ोन एक्सेस अस्वीकृत।',
      microphoneConstraintsUnsupported: 'माइक्रोफ़ोन बाधाएँ इस डिवाइस पर समर्थित नहीं हैं।',
      microphoneFailed: 'माइक्रोफ़ोन विफल',
      microphoneInUse: 'माइक्रोफ़ोन किसी अन्य ऐप द्वारा उपयोग में है।',
      microphonePermissionDenied: 'माइक्रोफ़ोन अनुमति अस्वीकृत।',
      microphoneStartFailed: 'माइक्रोफ़ोन रिकॉर्डिंग शुरू नहीं हो सकी।',
      microphoneUnsupported: 'यह रनटाइम माइक्रोफ़ोन रिकॉर्डिंग का समर्थन नहीं करता।',
      noMicrophone: 'कोई माइक्रोफ़ोन नहीं मिला।',
      noSpeechDetected: 'कोई वाणी नहीं पाई गई',
      playbackFailed: 'वॉइस प्लेबैक विफल',
      recordingFailed: 'वॉइस रिकॉर्डिंग विफल',
      transcriptionFailed: 'वॉइस ट्रांसक्रिप्शन विफल',
      transcriptionUnavailable: 'वॉइस ट्रांसक्रिप्शन अभी उपलब्ध नहीं है।',
      tryRecordingAgain: 'फिर से रिकॉर्ड करने का प्रयास करें।',
      unavailable: 'वॉइस अनुपलब्ध'
    },
    native: {
      approvalTitle: 'स्वीकृति आवश्यक',
      approveAction: 'स्वीकृत करें',
      rejectAction: 'अस्वीकार करें',
      inputTitle: 'इनपुट आवश्यक',
      inputBody: 'OpenAmer आपकी प्रतिक्रिया की प्रतीक्षा कर रहा है।',
      turnDoneTitle: 'OpenAmer ने पूरा किया',
      turnDoneBody: 'प्रतिक्रिया तैयार है।',
      turnErrorTitle: 'टर्न विफल हुआ',
      backgroundDoneTitle: 'बैकग्राउंड कार्य पूर्ण हुआ',
      backgroundFailedTitle: 'बैकग्राउंड कार्य विफल हुआ',
      creditsTitle: 'क्रेडिट'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `सॉफ़्टवेयर रेंडरिंग सक्रिय — रिमोट डिस्प्ले पाया गया (${reason})। झिलमिलाहट रोकने के लिए GPU त्वरण बंद है।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer क्रेडिट समाप्त',
    titleProvider: provider => `क्रेडिट समाप्त — ${provider}`,
    fallbackMessage: 'आपके खाते में क्रेडिट समाप्त हो गए हैं। जारी रखने के लिए क्रेडिट जोड़ें।',
    openBilling: 'बिलिंग खोलें',
    addCredits: 'क्रेडिट जोड़ें',
    dismiss: 'हटाएँ'
  },
  titlebar: {
    hideSidebar: 'साइडबार छिपाएँ',
    showSidebar: 'साइडबार दिखाएँ',
    search: 'खोजें',
    searchTitle: 'सेशन, दृश्य और क्रियाएँ खोजें',
    swapSidebarSides: 'साइडबार का पक्ष बदलें',
    swapSidebarSidesTitle: 'सेशन और फ़ाइल ब्राउज़र के पक्ष बदलें',
    hideRightSidebar: 'दायाँ साइडबार छिपाएँ',
    showRightSidebar: 'दायाँ साइडबार दिखाएँ',
    muteHaptics: 'हैप्टिक्स म्यूट करें',
    unmuteHaptics: 'हैप्टिक्स चालू करें',
    openSettings: 'सेटिंग्स खोलें',
    openStarmap: 'मेमोरी ग्राफ़ खोलें',
    openKeybinds: 'कीबोर्ड शॉर्टकट',
    layoutEditor: 'लेआउट संपादक',
    layoutEditorTitle: 'लेआउट संपादक — Cmd/Ctrl+क्लिक लेआउट रीसेट करता है',
    minimize: 'छोटा करें',
    maximize: 'बड़ा करें',
    closeWindow: 'बंद करें'
  },
  keybinds: {
    title: 'कीबोर्ड शॉर्टकट',
    subtitle: open => `शॉर्टकट को रीबाइंड करने के लिए क्लिक करें · ${open} यह पैनल फिर खोलता है।`,
    search: 'शॉर्टकट खोजें…',
    rebind: 'रीबाइंड',
    reset: 'डिफ़ॉल्ट पर रीसेट',
    resetAll: 'सभी रीसेट करें',
    pressKey: 'कोई कुंजी दबाएँ…',
    set: 'सेट',
    conflictWith: label => `“${label}” पर भी बाइंड है`,
    categories: {
      composer: 'कंपोज़र',
      profiles: 'प्रोफ़ाइल',
      session: 'सत्र',
      navigation: 'नेविगेशन',
      view: 'देखें'
    },
    actions: {
      'keybinds.openPanel': 'कीबोर्ड शॉर्टकट खोलें',
      'nav.commandPalette': 'कमांड पैलेट खोलें',
      'nav.commandCenter': 'कमांड सेंटर खोलें',
      'nav.settings': 'सेटिंग्स खोलें',
      'nav.profiles': 'प्रोफ़ाइल खोलें',
      'nav.skills': 'कौशल खोलें',
      'nav.messaging': 'मैसेजिंग खोलें',
      'nav.artifacts': 'आर्टिफ़ैक्ट खोलें',
      'nav.cron': 'शेड्यूल की गई जॉब्स खोलें',
      'nav.agents': 'एजेंट्स खोलें',
      'session.new': 'नया सेशन',
      'session.newTab': 'नया सेशन टैब',
      'session.newWindow': 'नई विंडो',
      'session.next': 'अगला सेशन',
      'session.prev': 'पिछला सेशन',
      'session.slot.1': 'हाल का सेशन 1 पर जाएँ',
      'session.slot.2': 'हाल का सेशन 2 पर जाएँ',
      'session.slot.3': 'हाल का सेशन 3 पर जाएँ',
      'session.slot.4': 'हाल का सेशन 4 पर जाएँ',
      'session.slot.5': 'हाल का सेशन 5 पर जाएँ',
      'session.slot.6': 'हाल का सेशन 6 पर जाएँ',
      'session.slot.7': 'हाल का सेशन 7 पर जाएँ',
      'session.slot.8': 'हाल का सेशन 8 पर जाएँ',
      'session.slot.9': 'हाल का सेशन 9 पर जाएँ',
      'session.focusSearch': 'सेशन खोजें',
      'session.togglePin': 'वर्तमान सेशन को पिन / अनपिन करें',
      'workspace.newWorktree': 'नया वर्कट्री',
      'composer.focus': 'कंपोज़र पर फ़ोकस करें',
      'composer.modelPicker': 'मॉडल पिकर खोलें',
      'composer.voice': 'वॉइस बातचीत शुरू / रोकें',
      'view.toggleSidebar': 'सेशन साइडबार टॉगल करें',
      'view.toggleRightSidebar': 'फ़ाइल ब्राउज़र टॉगल करें',
      'view.toggleReview': 'रिव्यू पैन टॉगल करें',
      'view.showFiles': 'फ़ाइल ब्राउज़र दिखाएँ',
      'view.showTerminal': 'टर्मिनल टॉगल करें',
      'view.newTerminal': 'नया टर्मिनल',
      'view.nextTerminal': 'अगला टर्मिनल',
      'view.prevTerminal': 'पिछला टर्मिनल',
      'view.closeTerminal': 'टर्मिनल बंद करें',
      'view.terminalSelection': 'टर्मिनल चयन कंपोज़र को भेजें',
      'view.closeTab': 'टैब बंद करें',
      'view.reopenTab': 'बंद टैब फिर खोलें',
      'view.flipPanes': 'साइडबार पक्ष बदलें',
      'appearance.toggleMode': 'लाइट / डार्क टॉगल करें',
      'profile.default': 'डिफ़ॉल्ट प्रोफ़ाइल पर जाएँ',
      'profile.switch.1': 'प्रोफ़ाइल 1 पर जाएँ',
      'profile.switch.2': 'प्रोफ़ाइल 2 पर जाएँ',
      'profile.switch.3': 'प्रोफ़ाइल 3 पर जाएँ',
      'profile.switch.4': 'प्रोफ़ाइल 4 पर जाएँ',
      'profile.switch.5': 'प्रोफ़ाइल 5 पर स्विच करें',
      'profile.switch.6': 'प्रोफ़ाइल 6 पर स्विच करें',
      'profile.switch.7': 'प्रोफ़ाइल 7 पर स्विच करें',
      'profile.switch.8': 'प्रोफ़ाइल 8 पर स्विच करें',
      'profile.switch.9': 'प्रोफ़ाइल 9 पर स्विच करें',
      'profile.switch.10': 'प्रोफ़ाइल 10 पर स्विच करें',
      'profile.switch.11': 'प्रोफ़ाइल 11 पर स्विच करें',
      'profile.switch.12': 'प्रोफ़ाइल 12 पर स्विच करें',
      'profile.switch.13': 'प्रोफ़ाइल 13 पर स्विच करें',
      'profile.switch.14': 'प्रोफ़ाइल 14 पर स्विच करें',
      'profile.switch.15': 'प्रोफ़ाइल 15 पर स्विच करें',
      'profile.switch.16': 'प्रोफ़ाइल 16 पर स्विच करें',
      'profile.switch.17': 'प्रोफ़ाइल 17 पर स्विच करें',
      'profile.switch.18': 'प्रोफ़ाइल 18 पर स्विच करें',
      'profile.next': 'अगली प्रोफ़ाइल',
      'profile.prev': 'पिछली प्रोफ़ाइल',
      'profile.toggleAll': 'सभी प्रोफ़ाइल दृश्य टॉगल करें',
      'profile.create': 'प्रोफ़ाइल बनाएं',
      'composer.send': 'संदेश भेजें',
      'composer.newline': 'नई पंक्ति डालें',
      'composer.steer': 'चल रहे टर्न को दिशा दें',
      'composer.queue': 'संदेश कतार में डालें',
      'composer.sendQueued': 'अगला कतारबद्ध टर्न भेजें',
      'composer.mention': 'फ़ाइलें, फ़ोल्डर, URL संदर्भित करें',
      'composer.slash': 'स्लैश कमांड पैलेट',
      'composer.help': 'त्वरित सहायता',
      'composer.history': 'पॉपओवर / इतिहास चक्रित करें',
      'composer.cancel': 'पॉपओवर बंद करें · रन रद्द करें'
    }
  },
  language: {
    label: 'भाषा',
    description: 'डेस्कटॉप इंटरफ़ेस की भाषा चुनें।',
    saving: 'भाषा सहेजी जा रही है…',
    saveError: 'भाषा अपडेट विफल',
    switchTo: 'भाषा बदलें',
    searchPlaceholder: 'भाषाएँ खोजें…',
    noResults: 'कोई भाषा नहीं मिली'
  },
  settings: {
    closeSettings: 'सेटिंग्स बंद करें',
    exportConfig: 'कॉन्फ़िग निर्यात करें',
    importConfig: 'कॉन्फ़िग आयात करें',
    resetToDefaults: 'डिफ़ॉल्ट पर रीसेट करें',
    resetConfirm: 'सभी सेटिंग्स OpenAmer डिफ़ॉल्ट पर रीसेट करें?',
    exportFailed: 'निर्यात विफल',
    resetFailed: 'रीसेट विफल',
    nav: {
      providers: 'प्रदाता',
      providerAccounts: 'खाते',
      providerApiKeys: 'API कुंजियाँ',
      providerCustomEndpoints: 'कस्टम एंडपॉइंट',
      gateway: 'गेटवे',
      apiKeys: 'टूल्स और कुंजियाँ',
      keybinds: 'कीबोर्ड शॉर्टकट',
      keysTools: 'टूल्स',
      keysSettings: 'सेटिंग्स',
      mcp: 'MCP',
      archivedChats: 'संग्रहित चैट',
      about: 'परिचय',
      billing: 'बिलिंग',
      notifications: 'सूचनाएँ',
      plugins: 'प्लगइन',
      groups: {
        chat: 'चैट और उत्तर',
        connect: 'पहुँच और कुंजियाँ',
        behavior: 'व्यवहार',
        surface: 'इंटरफ़ेस',
        system: 'सिस्टम'
      },
      appearanceViews: {
        display: 'डिस्प्ले',
        language: 'भाषा',
        pet: 'साथी',
        theme: 'थीम'
      },
      modelViews: {
        main: 'मुख्य मॉडल',
        fallback: 'फ़ॉलबैक मॉडल',
        auxiliary: 'सहायक मॉडल',
        subagents: 'सबएजेंट',
        moa: 'एजेंट्स का मिश्रण'
      }
    },
    plugins: {
      title: 'डेस्कटॉप प्लगइन',
      blurb:
        'इस ऐप में लोड किए गए UI एक्सटेंशन — बिल्ड के साथ बंडल किए गए, या desktop-plugins फ़ोल्डर में डाले गए (OpenAmer द्वारा लिखे गए सहित)। अक्षम करने पर प्लगइन तुरंत अनलोड हो जाता है और पुनः आरंभ के बाद भी लागू रहता है।',
      count: n => `${n} स्थापित`,
      openFolder: 'प्लगइन फ़ोल्डर खोलें',
      rescan: 'पुनः स्कैन करें',
      reveal: 'फ़ाइल मैनेजर में दिखाएँ',
      enable: 'सक्षम करें',
      disable: 'अक्षम करें',
      failed: 'विफल',
      empty: 'अभी कोई डेस्कटॉप प्लगइन इंस्टॉल नहीं है।',
      kinds: {
        bundled: 'बंडल किया गया',
        disk: 'डिस्क पर',
        runtime: 'रनटाइम'
      },
      manage: 'एजेंट प्लगइन्स प्रबंधित करें'
    },
    notifications: {
      title: 'सूचनाएँ',
      intro: 'नेटिव डेस्कटॉप सूचनाएँ, इन-ऐप टोस्ट से अलग। ये डिवाइस-स्थानीय हैं — हर कंप्यूटर अपनी सेटिंग्स रखता है।',
      enableAll: 'सूचनाएँ सक्षम करें',
      enableAllDesc: 'मास्टर स्विच। नीचे की हर सूचना शांत करने के लिए इसे बंद करें।',
      focusedHint: 'पूर्णता अलर्ट केवल तब आते हैं जब OpenAmer बैकग्राउंड में हो।',
      kinds: {
        approval: {
          label: 'स्वीकृति आवश्यक',
          description: 'एक कमांड आपके स्वीकृत या अस्वीकृत करने की प्रतीक्षा कर रहा है।'
        },
        input: {
          label: 'इनपुट आवश्यक',
          description: 'OpenAmer ने कोई प्रश्न पूछा है या उसे पासवर्ड या सीक्रेट चाहिए।'
        },
        turnDone: {
          label: 'प्रतिक्रिया तैयार',
          description: 'OpenAmer के बैकग्राउंड में रहते एक टर्न पूरा हुआ।'
        },
        turnError: {
          label: 'टर्न विफल',
          description: 'एक टर्न त्रुटि के साथ समाप्त हुआ।'
        },
        backgroundDone: {
          label: 'बैकग्राउंड कार्य पूरा हुआ',
          description: 'बैकग्राउंड में चला टर्मिनल कमांड पूरा हुआ।'
        },
        credits: {
          label: 'क्रेडिट अलर्ट',
          description: 'क्रेडिट पहुँच रोकी गई है या बहाल की गई है।'
        }
      },
      test: 'परीक्षण सूचना भेजें',
      testTitle: 'OpenAmer',
      testBody: 'सूचनाएँ काम कर रही हैं।',
      testSent: 'परीक्षण भेजा गया। यदि कुछ न दिखे, तो अपने OS की सूचना अनुमतियाँ और फ़ोकस/परेशान न करें जाँचें।',
      testUnsupported: 'यह सिस्टम नेटिव सूचनाओं का समर्थन नहीं करता।',
      completionSoundTitle: 'पूर्णता ध्वनि',
      completionSoundDesc: 'एजेंट का टर्न पूरा होने पर बजती है। कोई प्रीसेट चुनें और यहाँ पूर्वावलोकन करें।',
      completionSoundPreview: 'पूर्वावलोकन'
    },
    sections: {
      model: 'मॉडल',
      chat: 'चैट',
      appearance: 'रूप-रंग',
      workspace: 'कार्यक्षेत्र',
      safety: 'सुरक्षा',
      memory: 'मेमोरी और संदर्भ',
      voice: 'वॉइस',
      advanced: 'उन्नत'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop के बारे में',
      config: 'सेटिंग्स खोजें...',
      gateway: 'गेटवे कनेक्शन...',
      keys: 'API कुंजियाँ खोजें...',
      mcp: 'MCP सर्वर खोजें...',
      sessions: 'संग्रहीत सत्र खोजें...'
    },
    modeOptions: {
      light: {
        label: 'लाइट',
        description: 'चमकदार सतहें'
      },
      dark: {
        label: 'डार्क',
        description: 'कम चकाचौंध'
      },
      system: {
        label: 'सिस्टम',
        description: 'OS की उपस्थिति का पालन करें'
      }
    },
    appearance: {
      title: 'रूप-रंग',
      intro:
        'ये केवल डेस्कटॉप की प्रदर्शन प्राथमिकताएँ हैं। मोड चमक नियंत्रित करता है; थीम एक्सेंट पैलेट और चैट सतह की शैली नियंत्रित करती है।',
      colorMode: 'रंग मोड',
      colorModeDesc: 'स्थिर मोड चुनें या OpenAmer को सिस्टम सेटिंग का पालन करने दें।',
      toolViewTitle: 'टूल कॉल प्रदर्शन',
      toolViewDesc: 'प्रोडक्ट कच्चे टूल पेलोड छिपाता है; टेक्निकल पूरा इनपुट/आउटपुट दिखाता है।',
      uiScaleTitle: 'UI स्केल',
      uiScaleDesc: (percent: number) =>
        `पूरे ऐप में टेक्स्ट और नियंत्रण स्केल करता है। Cmd/Ctrl के साथ +, - और 0 भी काम करता है। वर्तमान: ${percent}%.`,
      translucencyTitle: 'विंडो पारदर्शिता',
      translucencyDesc: 'पूरी विंडो से अपना डेस्कटॉप देखें। केवल macOS और Windows।',
      backdropTitle: 'चैट बैकड्रॉप',
      backdropDesc: 'बातचीत के पीछे हल्की मूर्ति की छवि।',
      embedsTitle: 'इनलाइन एम्बेड',
      embedsDesc:
        'समृद्ध प्रीव्यू तीसरे पक्ष की साइटों से लोड होते हैं (YouTube, X, …)। पूछें तब तक प्लेसहोल्डर दिखाता है जब तक आप प्रत्येक को अनुमति न दें; हमेशा स्वतः लोड करता है; बंद सादे लिंक रखता है।',
      embedsAsk: 'पूछें',
      embedsAlways: 'हमेशा',
      embedsOff: 'बंद',
      embedsReset: (count: number) => `रीसेट ${count} की अनुमति ${count === 1 ? 'सेवा' : 'सेवाएँ'}`,
      product: 'उत्पाद',
      productDesc: 'संक्षिप्त सारांश के साथ मित्रवत टूल गतिविधि।',
      technical: 'टेक्निकल',
      technicalDesc: 'कच्चे आर्ग्युमेंट/परिणाम और निम्न-स्तरीय विवरण शामिल करता है।',
      themeTitle: 'थीम',
      themeDesc: 'केवल डेस्कटॉप पैलेट। चयनित मोड ऊपर लागू होता है।',
      themeProfileNote: profile => `${profile} प्रोफ़ाइल के लिए सहेया गया — प्रत्येक प्रोफ़ाइल अपनी थीम रखती है।`,
      installTitle: 'VS Code से इंस्टॉल करें',
      installDesc:
        'Marketplace एक्सटेंशन आईडी पेस्ट करें (जैसे dracula-theme.theme-dracula) ताकि उसकी रंग थीम डेस्कटॉप पैलेट में बदल जाए।',
      installPlaceholder: 'प्रकाशक.एक्सटेंशन',
      installButton: 'इंस्टॉल करें',
      installing: 'इंस्टॉल हो रहा है…',
      installError: 'वह थीम इंस्टॉल नहीं हो सकी।',
      installed: name => `“${name}” इंस्टॉल हुई।`,
      removeTheme: 'थीम हटाएँ',
      importedBadge: 'आयातित',
      pet: {
        title: 'पालतू',
        intro:
          'एक एनिमेटेड पेटडेक्स मास्कॉट अपनाएँ जो ऐप के ऊपर तैरता है और OpenAmer जो कर रहा है उस पर प्रतिक्रिया देता है — टूल चलते समय दौड़ता है, सफलता पर जश्न मनाता है, गलतियों पर मुँह लटकाता है।',
        restartHint:
          'पालतुओं के लिए जल्दी रीस्टार्ट ज़रूरी है — चल रहा ऐप इस सुविधा के जुड़ने से पहले शुरू हुआ था। OpenAmer को बंद कर फिर खोलें, फिर यहाँ वापस आएँ।',
        on: 'चालू',
        off: 'बंद',
        scaleTitle: 'आकार',
        scaleDesc: 'तैरते मास्कॉट का आकार बदलें। हर जगह तुरंत लागू होता है।',
        roamTitle: 'घूमें',
        roamDesc: 'निष्क्रिय रहने पर पालतू को खुद से विंडो में घूमने दें।',
        chooseTitle: 'पालतू चुनें',
        chooseDesc: 'कोई एक चुनने पर वह (ज़रूरत हो तो) इंस्टॉल हो जाता है और सक्रिय हो जाता है।',
        searchPlaceholder: 'पालतू खोजें…',
        unreachable: 'पेटडेक्स गैलरी तक नहीं पहुँच सके। अपना कनेक्शन जाँचें और यह पेज फिर खोलें।',
        noMatch: query => `कोई पालतू "${query}" से मेल नहीं खाता।`,
        installedTag: 'इंस्टॉल किया गया',
        generatedTag: 'जनरेट किया गया',
        countCapped: (cap, total) => `${cap} (${total} में से) दिखा रहे हैं — सीमित करने के लिए टाइप करें।`,
        count: n => `${n} पालतू${n === 1 ? 'पालतू' : 'पालतू'}।`,
        uninstall: name => `${name} अनइंस्टॉल करें`,
        delete: name => `${name} हटाएं`,
        deleteTitle: name => `${name} हटाएं?`,
        deleteBody: 'यह पेट को हमेशा के लिए हटा देगा — इसे दोबारा इंस्टॉल नहीं किया जा सकता।',
        deleteConfirm: 'हटाएं',
        rename: name => `${name} का नाम बदलें`,
        renameTitle: 'पेट का नाम बदलें',
        renamePlaceholder: 'अपने पेट को नाम दें',
        renameSave: 'सहेजें',
        exportPet: name => `${name} एक्सपोर्ट करें`,
        adoptFailed: slug => `${slug} को अपनाया नहीं जा सका`,
        uninstallFailed: slug => `${slug} को अनइंस्टॉल नहीं किया जा सका`,
        renameFailed: slug => `${slug} का नाम नहीं बदला जा सका`,
        exportFailed: slug => `${slug} को एक्सपोर्ट नहीं किया जा सका`,
        noneAvailable: 'अभी चालू करने के लिए कोई पेट उपलब्ध नहीं है।',
        turnOnFailed: 'पेट को चालू नहीं किया जा सका।',
        turnOffFailed: 'पेट बंद नहीं किया जा सका।'
      },
      themeDescriptions: {
        cyberpunk: 'काले पर नियॉन हरा — मैट्रिक्स टर्मिनल',
        ember: 'गर्म क्रिमसन और कांस्य — फ़ोर्ज माहौल',
        midnight: 'गहरा नीला-बैंगनी रंग, ठंडे एक्सेंट के साथ',
        mono: 'साफ़ ग्रेस्केल — न्यूनतम और केंद्रित',
        openamer: 'ग्लास न्यूट्रल रंग, OpenAmer नीले एक्सेंट के साथ',
        'openamer-2026': 'न्यूट्रल ग्रे, लगभग काली क्रियाएँ, पिल कंपोज़र — 2026 का मानक',
        slate: 'ठंडा स्लेट नीला — डेवलपर के लिए केंद्रित थीम',
        'openamer-2027': 'परतों वाला कागज़ कैनवास, ऑब्सीडियन गहरा, एक नीला संकेत — 2027 का मानक'
      },
      themeSearchPlaceholder: 'अपनी थीम या VS Code Marketplace खोजें…',
      themeMarketplaceTag: 'VS Code Marketplace से'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer डेस्कटॉप',
      version: value => `संस्करण ${value}`,
      versionUnavailable: 'संस्करण अनुपलब्ध',
      updates: 'अपडेट',
      checkNow: 'अभी जाँचें',
      checking: 'जाँच हो रही है…',
      seeWhatsNew: 'नया क्या है देखें',
      updateNow: 'अभी अपडेट करें',
      releaseNotes: 'रिलीज़ नोट्स',
      onLatest: 'आप नवीनतम संस्करण पर हैं।',
      installing: 'एक अपडेट अभी इंस्टॉल हो रहा है।',
      cantUpdate: 'यह बिल्ड ऐप के भीतर से स्वयं को अपडेट नहीं कर सकता।',
      cantReach: 'अपडेट सर्वर तक नहीं पहुँच सके।',
      tapCheck: 'अपडेट खोजने के लिए "अभी जाँचें" दबाएँ।',
      updateReady: count => `एक नया अपडेट तैयार है (${count} बदलाव${count === 1 ? 'परिवर्तन' : 'परिवर्तन'} शामिल)।`,
      lastChecked: age => `अंतिम जाँच ${age}`,
      justNowSuffix: ' · अभी',
      automaticUpdates: 'स्वचालित अपडेट',
      automaticUpdatesDesc: 'OpenAmer बैकग्राउंड में स्वतः अपडेट जाँचता है और तैयार होने पर आपको बताता है।',
      branchCommit: (branch, commit) => `शाखा ${branch} · कमिट ${commit}`,
      never: 'कभी नहीं',
      justNow: 'अभी',
      minAgo: count => `${count} मिनट पहले`,
      hoursAgo: count => `${count} घंटे पहले`,
      daysAgo: count => `${count} दिन पहले`
    },
    config: {
      none: 'कोई नहीं',
      noneParen: '(कोई नहीं)',
      builtinOnly: 'केवल अंतर्निहित',
      notSet: 'सेट नहीं',
      commaSeparated: 'कॉमा-पृथक मान',
      loading: 'OpenAmer कॉन्फ़िगरेशन लोड हो रहा है...',
      emptyTitle: 'कॉन्फ़िगर करने के लिए कुछ नहीं',
      emptyDesc: 'इस अनुभाग में कोई समायोज्य सेटिंग नहीं है।',
      failedLoad: 'सेटिंग्स लोड नहीं हो सकीं',
      autosaveFailed: 'ऑटोसेव विफल',
      imported: 'कॉन्फ़िग आयात किया गया',
      invalidJson: 'अमान्य कॉन्फ़िग JSON',
      keepAwakeTitle: 'कंप्यूटर को जगाए रखें',
      keepAwakeDesc: 'इस मशीन को सोने से रोकें ताकि लंबे या रातभर के रन चलते रहें। डिस्प्ले फिर भी मंद हो सकता है।'
    },
    credentials: {
      pasteKey: 'कुंजी पेस्ट करें',
      pasteLabelKey: label => `${label} कुंजी पेस्ट करें`,
      optional: 'वैकल्पिक',
      enterValueFirst: 'पहले कोई मान दर्ज करें।',
      couldNotSave: 'क्रेडेंशियल सहेजा नहीं जा सका।',
      remove: 'हटाएँ',
      getKey: 'कुंजी प्राप्त करें',
      saving: 'सहेजा जा रहा है'
    },
    envActions: {
      actionsFor: label => `${label} के लिए क्रियाएं`,
      credentialActions: 'क्रेडेंशियल क्रियाएँ',
      manageInKeys: 'API कुंजियों में प्रबंधित करें',
      docs: 'दस्तावेज़',
      hideValue: 'मान छिपाएँ',
      revealValue: 'मान दिखाएँ',
      replace: 'बदलें',
      set: 'सेट करें',
      clear: 'साफ़ करें'
    },
    gateway: {
      loading: 'गेटवे सेटिंग्स लोड हो रही हैं...',
      unavailableTitle: 'गेटवे सेटिंग्स उपलब्ध नहीं हैं',
      unavailableDesc: 'डेस्कटॉप IPC ब्रिज गेटवे सेटिंग्स उजागर नहीं करता।',
      title: 'गेटवे कनेक्शन',
      envOverride: 'पर्यावरण ओवरराइड',
      intro:
        'OpenAmer Desktop डिफ़ॉल्ट रूप से अपना स्थानीय गेटवे शुरू करता है। जब आप चाहते हैं कि यह ऐप किसी दूसरी मशीन पर या किसी विश्वसनीय प्रॉक्सी के पीछे पहले से चल रहे OpenAmer बैकएंड को नियंत्रित करे, तो रिमोट गेटवे का उपयोग करें। नीचे कोई प्रोफ़ाइल चुनें ताकि उसे अपना रिमोट होस्ट मिल सके।',
      appliesTo: 'लागू होता है',
      allProfiles: 'सभी प्रोफ़ाइल',
      defaultConnection: 'हर उस प्रोफ़ाइल के लिए डिफ़ॉल्ट कनेक्शन जिसका अपना कोई ओवरराइड नहीं है।',
      profileConnection: profile =>
        `कनेक्शन केवल तब उपयोग होता है जब “${profile}” सक्रिय प्रोफ़ाइल हो। इसका ओवरराइड हटाने के लिए “डिफ़ॉल्ट गेटवे का उपयोग करें” चुनें।`,
      envOverrideTitle: 'पर्यावरण चर इस डेस्कटॉप सत्र को नियंत्रित कर रहे हैं।',
      envOverrideDesc:
        'नीचे सहेजी गई सेटिंग का उपयोग करने के लिए OPENAMER_DESKTOP_REMOTE_URL और OPENAMER_DESKTOP_REMOTE_TOKEN को अनसेट करें।',
      modeTitle: 'कनेक्शन मोड',
      localTitle: 'लोकल गेटवे',
      localDesc: 'localhost पर निजी OpenAmer बैकएंड शुरू करें। यह डिफ़ॉल्ट है और ऑफ़लाइन काम करता है।',
      inheritTitle: 'डिफ़ॉल्ट गेटवे उपयोग करें',
      inheritDesc: 'इस प्रोफ़ाइल का ओवरराइड हटाएँ और डिफ़ॉल्ट कनेक्शन उपयोग करें।',
      remoteTitle: 'रिमोट गेटवे',
      remoteDesc: 'इस डेस्कटॉप शेल को रिमोट OpenAmer बैकएंड से कनेक्ट करें।',
      remoteAuthHint:
        'होस्टेड गेटवे OAuth या उपयोगकर्ता नाम और पासवर्ड का उपयोग करते हैं; स्व-होस्टेड गेटवे सेशन टोकन का उपयोग कर सकते हैं।',
      cloudTitle: 'OpenAmer क्लाउड',
      cloudDesc:
        'OpenAmer क्लाउड में एक बार साइन इन करें और अपने खाते के एजेंट्स में से चुनें — कोई URL पेस्ट नहीं करना।',
      cloudSignInTitle: 'OpenAmer क्लाउड',
      cloudSignIn: 'OpenAmer क्लाउड में साइन इन करें',
      cloudSignedIn: 'OpenAmer क्लाउड में साइन इन किया गया',
      cloudNeedsSignIn: 'अपने खाते के एजेंट्स खोजने के लिए OpenAmer क्लाउड में साइन इन करें।',
      cloudSignedInDesc: 'आप साइन इन हैं। नीचे एक एजेंट चुनें; सेशन अपने आप रीफ़्रेश होता है।',
      cloudAgentsTitle: 'आपके एजेंट्स',
      cloudOrgPickerTitle: 'संगठन चुनें',
      cloudOrgSelect: 'चुनें',
      cloudOrgChange: 'संगठन बदलें',
      cloudOrgRole: role => `भूमिका: ${role}`,
      cloudLoadingAgents: 'आपके एजेंट लोड हो रहे हैं…',
      cloudNoAgents: {
        before: 'इस खाते में कोई एजेंट नहीं मिला। एक बनाएं ',
        linkText: 'OpenAmer पोर्टल',
        after: ', फिर रीफ़्रेश करें।'
      },
      cloudRefresh: 'रीफ़्रेश करें',
      cloudConnect: 'कनेक्ट करें',
      cloudConnecting: 'कनेक्ट हो रहा है…',
      cloudDiscoverFailed: 'आपके OpenAmer Cloud एजेंट लोड नहीं हो सके',
      cloudConnectFailed: 'उस एजेंट से कनेक्ट नहीं हो सके',
      cloudSignInFailed: 'OpenAmer Cloud साइन-इन विफल रहा',
      cloudSignedOutTitle: 'OpenAmer Cloud से साइन आउट किया गया',
      cloudSignedOutMessage: 'OpenAmer Cloud सत्र साफ़ कर दिया गया।',
      cloudConnectedTitle: 'कनेक्ट हो गया',
      cloudConnectedPill: 'कनेक्ट हो गया',
      cloudConnectedTo: name => `${name} से कनेक्ट हो गया।`,
      cloudAgentProvisioning: 'प्रोविज़निंग हो रही है…',
      cloudStatusLabel: status => `स्थिति: ${status}`,
      remoteUrlTitle: 'रिमोट URL',
      remoteUrlDesc: 'रिमोट डैशबोर्ड बैकएंड के लिए बेस URL। पाथ प्रीफ़िक्स समर्थित हैं, उदाहरण के लिए /openamer।',
      probing: 'जाँच हो रही है कि यह गेटवे कैसे प्रमाणित करता है…',
      probeError: 'अभी इस गेटवे तक नहीं पहुँच सके। URL जाँचें — जवाब देने पर प्रमाणीकरण विधि दिखेगी।',
      signedIn: 'साइन इन हैं',
      signIn: 'साइन इन करें',
      signOut: 'साइन आउट करें',
      signInWith: provider => `${provider} के साथ साइन इन करें`,
      authTitle: 'प्रमाणीकरण',
      authSignedInPassword:
        'यह गेटवे उपयोगकर्ता नाम और पासवर्ड का उपयोग करता है। आप साइन इन हैं; सत्र स्वतः रीफ़्रेश होता है।',
      authSignedInOauth: 'यह गेटवे OAuth का उपयोग करता है। आप साइन इन हैं; सत्र स्वतः रीफ़्रेश होता है।',
      authNeedsPassword:
        'यह गेटवे उपयोगकर्ता नाम और पासवर्ड का उपयोग करता है। इस डेस्कटॉप ऐप को अधिकृत करने के लिए साइन इन करें।',
      authNeedsOauth: provider =>
        `यह गेटवे OAuth का उपयोग करता है। इस डेस्कटॉप ऐप को अधिकृत करने के लिए ${provider} के साथ साइन इन करें।`,
      tokenTitle: 'सत्र टोकन',
      tokenDesc:
        'REST और WebSocket एक्सेस के लिए उपयोग होने वाला डैशबोर्ड सत्र टोकन। सहेजा गया टोकन रखने के लिए खाली छोड़ें।',
      existingToken: value => `मौजूदा टोकन ${value}`,
      savedToken: 'सहेजा गया',
      pasteSessionToken: 'सत्र टोकन पेस्ट करें',
      testRemote: 'रिमोट टेस्ट करें',
      saveForRestart: 'अगले रीस्टार्ट के लिए सहेजें',
      saveAndReconnect: 'सहेजें और फिर से कनेक्ट करें',
      diagnostics: 'डायग्नोस्टिक्स',
      diagnosticsDesc: 'फ़ाइल मैनेजर में desktop.log दिखाएँ — गेटवे शुरू न होने पर उपयोगी।',
      openLogs: 'लॉग खोलें',
      incompleteTitle: 'रिमोट गेटवे अपूर्ण है',
      incompleteSignIn: 'रिमोट पर स्विच करने से पहले रिमोट URL दर्ज करें और साइन इन करें।',
      incompleteToken: 'रिमोट पर स्विच करने से पहले रिमोट URL और सत्र टोकन दर्ज करें।',
      incompleteSignInTest: 'परीक्षण से पहले रिमोट URL दर्ज करें और साइन इन करें।',
      incompleteTokenTest: 'परीक्षण से पहले रिमोट URL और सत्र टोकन दर्ज करें।',
      enterUrlFirst: 'पहले रिमोट URL दर्ज करें।',
      restartingTitle: 'गेटवे कनेक्शन पुनः आरंभ हो रहा है',
      savedTitle: 'गेटवे सेटिंग्स सहेजी गईं',
      restartingMessage: 'OpenAmer Desktop सहेजी गई सेटिंग्स का उपयोग करके फिर से कनेक्ट होगा — शेल खुला रहेगा।',
      savedMessage: 'अगले पुनः आरंभ के लिए सहेजा गया।',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} से कनेक्ट हो गया`,
      reachableTitle: 'रिमोट गेटवे पहुँच योग्य है',
      signedOutTitle: 'साइन आउट हो गया',
      signedOutMessage: 'रिमोट गेटवे सत्र साफ़ कर दिया गया।',
      failedLoad: 'गेटवे सेटिंग्स लोड नहीं हो सकीं',
      signInFailed: 'साइन इन विफल रहा',
      signOutFailed: 'साइन आउट विफल रहा',
      testFailed: 'रिमोट गेटवे परीक्षण विफल रहा',
      applyFailed: 'गेटवे सेटिंग्स लागू नहीं हो सकीं',
      saveFailed: 'गेटवे सेटिंग्स सहेजी नहीं जा सकीं',
      sshTitle: 'SSH के ज़रिए कनेक्ट करें',
      sshDesc:
        'OpenAmer रिमोट पर SSH से लॉन्च होता है और इस ऐप तक टनल होता है — आपको कुछ शुरू या एक्सपोज़ नहीं करना है। होस्ट तक काम करने वाली की-आधारित SSH पहुँच आवश्यक है।',
      sshTrustHint: 'पहली बार दिखाई गई होस्ट कुंजी को भरोसा और पिन किया जाता है; बाद के बदलाव फ़ेल-क्लोज़ होते हैं।',
      sshHostTitle: 'होस्ट',
      sshHostDesc: 'user@host, या ~/.ssh/config से Host उपनाम।',
      sshHostPick: 'होस्ट चुनें…',
      sshHostPickTitle: 'होस्ट',
      sshHostPickDesc: '~/.ssh/config से Host उपनाम, या खुद टाइप करने के लिए कस्टम।',
      sshHostCustom: 'कस्टम (मैन्युअल रूप से दर्ज करें)…',
      sshUserTitle: 'उपयोगकर्ता',
      sshUserDesc: 'खाली = ~/.ssh/config या आपका वर्तमान उपयोगकर्ता।',
      sshUserPlaceholder: '~/.ssh/config से',
      sshPortTitle: 'पोर्ट',
      sshPortDesc: 'खाली = 22 या ~/.ssh/config पोर्ट।',
      sshKeyTitle: 'पहचान फ़ाइल',
      sshKeyDesc: 'निजी कुंजी का पथ। खाली = ssh-agent या ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer पथ (वैकल्पिक)',
      sshOpenAmerPathDesc: 'रिमोट openamer बाइनरी का पूरा पथ। खाली = स्वतः पहचानें।',
      sshOpenAmerPathPlaceholder: 'स्वतः पहचानें',
      sshTestConnection: 'SSH परीक्षण करें',
      sshConnect: 'कनेक्ट करें',
      sshButtonsHint: 'सेव अगली बार लॉन्च पर लागू होगा। कनेक्ट अभी दोबारा जोड़ता है।',
      sshReachable: (host, platform) => `पहुँच योग्य: ${host} (${platform}) — OpenAmer मिला`,
      sshIncompleteHost: 'कनेक्ट करने से पहले SSH होस्ट दर्ज करें।',
      sshErrUnreachable: 'SSH से उस होस्ट तक नहीं पहुँच सके। होस्ट, पोर्ट और अपना नेटवर्क जाँचें।',
      sshErrAuth:
        'SSH प्रमाणीकरण विफल। अपनी कुंजी ssh-agent में लोड करें (ssh-add) या ~/.ssh/config में IdentityFile सेट करें — OpenAmer ssh को गैर-इंटरैक्टिव रूप से चलाता है।',
      sshErrHostKey:
        'पिछली बार कनेक्ट होने के बाद से होस्ट कुंजी बदल गई है। पुष्टि करें कि यह अपेक्षित है, फिर ssh-keygen -R <host> चलाएँ और दोबारा कनेक्ट करें।',
      sshErrNotInstalled:
        'रिमोट होस्ट पर OpenAmer इंस्टॉल नहीं है। उसे वहाँ इंस्टॉल करें (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) या OpenAmer पथ सेट करें।',
      sshErrPlatform:
        'असमर्थित रिमोट प्लेटफ़ॉर्म। OpenAmer Desktop SSH मोड Linux, macOS और Windows रिमोट होस्ट का समर्थन करता है।',
      sshErrTimeout: 'SSH कनेक्शन का समय समाप्त हो गया। होस्ट पहुँच से बाहर या स्लीप में हो सकता है।',
      sshErrUpdateRequired: 'Desktop SSH से कनेक्ट करने से पहले रिमोट होस्ट पर OpenAmer अपडेट करें।',
      sshErrUnknown: 'SSH कनेक्शन विफल।'
    },
    keys: {
      loading: 'API कुंजियाँ और क्रेडेंशियल लोड हो रहे हैं...',
      failedLoad: 'API कुंजियाँ लोड नहीं हो सकीं',
      empty: 'इस श्रेणी में अभी कुछ कॉन्फ़िगर नहीं है।'
    },
    mcp: {
      loading: 'MCP सर्वर लोड हो रहे हैं...',
      failedLoad: 'MCP कॉन्फ़िग लोड नहीं हो सका',
      nameRequiredTitle: 'नाम आवश्यक है',
      nameRequiredMessage: 'इस MCP सर्वर को एक कॉन्फ़िग कुंजी दें।',
      objectRequired: 'सर्वर कॉन्फ़िग एक JSON ऑब्जेक्ट होना चाहिए',
      invalidJson: 'अमान्य MCP JSON',
      saveFailed: 'सहेजना विफल रहा',
      removeFailed: 'हटाना विफल रहा',
      gatewayUnavailableTitle: 'गेटवे उपलब्ध नहीं है',
      gatewayUnavailableMessage: 'MCP को फिर से लोड करने से पहले गेटवे को फिर से कनेक्ट करें।',
      reloadedTitle: 'MCP टूल फिर से लोड हो गए',
      reloadedMessage: 'नए टूल स्कीमा नए टर्न पर लागू होंगे।',
      reloadFailed: 'MCP पुनः लोड विफल रहा',
      savedTitle: 'MCP सर्वर सहेजा गया',
      savedMessage: name => `${name} MCP रीलोड के बाद लागू होगा।`,
      newServer: 'नया सर्वर',
      reload: 'MCP रीलोड करें',
      reloading: 'रीलोड हो रहा है...',
      emptyTitle: 'कोई MCP सर्वर नहीं',
      emptyDesc: 'MCP टूल्स दिखाने के लिए stdio या HTTP सर्वर जोड़ें।',
      disabled: 'अक्षम',
      editServer: 'सर्वर संपादित करें',
      name: 'नाम',
      serverJson: 'सर्वर JSON',
      remove: 'हटाएं',
      saveServer: 'सर्वर सहेजें',
      test: 'कनेक्शन टेस्ट करें',
      testing: 'टेस्टिंग...',
      testOk: count => `कनेक्टेड — ${count} टूल${count === 1 ? 'उपकरण' : 'उपकरण'} उपलब्ध`,
      testFailed: 'कनेक्शन विफल',
      enableServer: name => `${name} सक्षम करें`,
      disableServer: name => `${name} अक्षम करें`,
      serverEnabled: name => `${name} सक्षम — नए सत्रों पर लागू होगा।`,
      serverDisabled: name => `${name} अक्षम — नए सत्रों पर लागू होगा।`,
      toggleFailed: name => `${name} टॉगल करने में विफल`,
      tabServers: 'सर्वर',
      tabCatalog: 'कैटलॉग',
      catalogLoading: 'MCP कैटलॉग लोड हो रहा है...',
      catalogLoadFailed: 'MCP कैटलॉग लोड नहीं हो सका',
      catalogEmpty: 'कोई कैटलॉग प्रविष्टि उपलब्ध नहीं है।',
      catalogInstalled: 'इंस्टॉल किया गया',
      catalogEnabled: 'सक्षम',
      catalogNeedsInstall: 'बिल्ड आवश्यक',
      catalogInstall: 'इंस्टॉल करें',
      catalogInstalling: 'इंस्टॉल हो रहा है...',
      catalogInstallStarted: name => `इंस्टॉल हो रहा है ${name}... पूरा होने पर नए सत्रों पर लागू होगा।`,
      catalogInstallFailed: name => `${name} इंस्टॉल नहीं हो सका`,
      catalogEnvPrompt: name => `${name} के लिए क्रेडेंशियल आवश्यक हैं`,
      catalogEnvRequired: 'इंस्टॉल करने से पहले आवश्यक मान भरें।',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} सक्षम`,
      statusConnecting: 'कनेक्ट हो रहा है…',
      statusNeedsAuth: 'प्रमाणीकरण आवश्यक',
      statusError: 'त्रुटि',
      statusOff: 'बंद',
      allServers: 'सभी सर्वर',
      authenticatedTitle: 'प्रमाणित',
      authenticatedMessage: (server, count) => `${server}: ${count} टूल्स`,
      waitingForBrowser: 'ब्राउज़र की प्रतीक्षा…',
      authenticate: 'प्रमाणित करें',
      unsavedConnect: 'सहेजा नहीं गया — कनेक्ट करने के लिए mcp.json सहेजें।',
      enableTool: tool => `${tool} सक्षम करें`,
      disableTool: tool => `${tool} अक्षम करें`,
      noOutput: 'अभी कोई आउटपुट नहीं।'
    },
    model: {
      loading: 'मॉडल कॉन्फ़िगरेशन लोड हो रहा है...',
      appliesDesc:
        'नए सत्रों पर लागू होता है। सक्रिय चैट को हॉट-स्वैप करने के लिए कंपोज़र में मॉडल पिकर का उपयोग करें।',
      provider: 'प्रदाता',
      model: 'मॉडल',
      applying: 'लागू हो रहा है...',
      defaultsLabel: 'डिफ़ॉल्ट',
      reasoning: 'तर्क',
      reasoningOff: 'बंद',
      defaultsFailed: 'मॉडल डिफ़ॉल्ट सहेजने में विफल',
      auxiliaryTitle: 'सहायक मॉडल',
      resetAllToMain: 'सभी को मुख्य पर रीसेट करें',
      auxiliaryDesc:
        'सहायक कार्य डिफ़ॉल्ट रूप से मुख्य मॉडल पर चलते हैं। ओवरराइड के लिए किसी भी कार्य को समर्पित मॉडल दें।',
      setToMain: 'मुख्य पर सेट करें',
      change: 'बदलें',
      autoUseMain: 'ऑटो · मुख्य मॉडल का उपयोग करें',
      providerDefault: '(प्रदाता डिफ़ॉल्ट)',
      fallbackAdd: 'फ़ॉलबैक जोड़ें',
      fallbackEmpty: 'कोई फ़ॉलबैक मॉडल नहीं — डिफ़ॉल्ट मॉडल का उपयोग तब तक होता है जब तक वह विफल न हो।',
      notInCatalog: 'इस प्रदाता की मॉडल सूची में नहीं है — कॉल बैकअप पर फ़ॉलबैक हो सकते हैं।',
      tasks: {
        vision: {
          label: 'दृष्टि',
          hint: 'छवि विश्लेषण'
        },
        web_extract: {
          label: 'वेब निष्कर्षण',
          hint: 'पृष्ठ सारांश'
        },
        compression: {
          label: 'संपीड़न',
          hint: 'संदर्भ संकुचन'
        },
        skills_hub: {
          label: 'कौशल हब',
          hint: 'स्किल खोज'
        },
        approval: {
          label: 'स्वीकृति',
          hint: 'स्मार्ट ऑटो-स्वीकृति'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP टूल रूटिंग'
        },
        title_generation: {
          label: 'शीर्षक जनरेट',
          hint: 'सत्र शीर्षक'
        },
        curator: {
          label: 'क्यूरेटर',
          hint: 'स्किल-उपयोग समीक्षा'
        }
      },
      moaDesc:
        'Mixture of Agents प्रोवाइडर के अंतर्गत मॉडल के रूप में दिखने वाले नामित प्रीसेट कॉन्फ़िगर करें। एग्रीगेटर ही कार्यरत मॉडल है - यह टूल लूप का हर चरण चलाता है और रन की अधिकांश लागत उसके प्रोवाइडर को बिल की जाती है।',
      staleAux: (count, names, provider) =>
        `${count} सहायक कार्कार्य${count === 1 ? 'कार्य' : 'कार्य'} (${names}) अभी भी ${provider} पर चलते हैं, आपके मुख्य मॉडल पर नहीं।`,
      otherProviders: 'अन्य प्रोवाइडर',
      setDefault: 'डिफ़ॉल्ट सेट करें',
      addPreset: 'प्रीसेट जोड़ें',
      addReference: 'रेफ़रेंस मॉडल जोड़ें',
      aggregator: 'एग्रीगेटर'
    },
    providers: {
      connectAccount: 'खाता कनेक्ट करें',
      haveApiKey: 'क्या इसके बजाय API कुंजी है?',
      intro:
        'सदस्यता से साइन इन करें — कॉपी करने के लिए कोई API कुंजी नहीं। OpenAmer आपके लिए ब्राउज़र साइन-इन चलाता है, ठीक यहीं ऐप में।',
      connected: 'कनेक्टेड',
      collapse: 'संक्षिप्त करें',
      connectAnother: 'अन्य प्रदाता कनेक्ट करें',
      otherProviders: 'अन्य प्रदाता',
      disconnect: 'डिस्कनेक्ट करें',
      disconnectInTerminal: 'डिस्कनेक्ट करें (टर्मिनल में हटाने का कमांड चलाता है)',
      removeConfirm: provider => `${provider} हटाएँ?`,
      removeExternalGeneric: provider => `${provider} अपने स्वयं के CLI द्वारा प्रबंधित है — इसे वहीं हटाएँ।`,
      removeKeyManaged: provider => `${provider} API कुंजी से कॉन्फ़िगर है। इसे API कुंजियों से हटाएँ।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} को डिस्कनेक्ट करें? यह क्रेडेंशियल साफ़ करने के लिए टर्मिनल में "${command}" चलाएगा।`,
      removeTerminalRunning: provider => `टर्मिनल में ${provider} डिस्कनेक्ट चल रहा है…`,
      removedTitle: 'खाता हटाया गया',
      removedMessage: provider => `${provider} हटा दिया गया।`,
      failedRemove: provider => `${provider} को नहीं हटाया जा सका`,
      noProviderKeys: 'कोई प्रदाता API कुंजी उपलब्ध नहीं है।',
      searchKeys: 'प्रदाताओं को खोजें…',
      noKeysMatch: 'आपकी खोज से कोई प्रदाता मेल नहीं खाता।',
      localEndpoint: {
        title: 'स्थानीय / कस्टम एंडपॉइंट',
        description: 'OpenAmer को किसी भी OpenAI-संगत एंडपॉइंट (Zyphra, vLLM, llama.cpp, Ollama, आदि) पर पॉइंट करें।'
      },
      loading: 'प्रदाता लोड हो रहे हैं...'
    },
    sessions: {
      loading: 'संग्रहित सत्र लोड हो रहे हैं…',
      archivedTitle: 'संग्रहित सत्र',
      archivedIntro:
        'संग्रहित चैट साइडबार से छिपे होते हैं लेकिन उनके सभी संदेश सुरक्षित रहते हैं। चैट को आर्काइव करने के लिए साइडबार में Ctrl/⌘-क्लिक करें।',
      emptyArchivedTitle: 'कुछ भी संग्रहित नहीं है',
      emptyArchivedDesc: 'इसे यहाँ छिपाने के लिए चैट को आर्काइव करें।',
      unarchive: 'अनआर्काइव',
      deletePermanently: 'स्थायी रूप से हटाएं',
      messages: count => `${count} ${count === 1 ? 'संदेश' : 'संदेश'}`,
      restored: 'बहाल किया गया',
      deleteConfirm: title => `क्या "${title}" को स्थायी रूप से हटाना है? इसे वापस नहीं लिया जा सकता।`,
      autoArchiveTitle: 'पुराने चैट्स को ऑटो-आर्काइव करें',
      autoArchiveDesc:
        'उन चैट्स को स्वचालित रूप से आर्काइव करें जिन्हें आपने काफी समय से नहीं छुआ है। पिन किए गए चैट्स कभी आर्काइव नहीं होते, और कुछ भी डिलीट नहीं होता — आर्काइव किए गए चैट्स बस यहाँ आ जाते हैं।',
      autoArchiveDaysLabel: 'आर्काइव करें',
      autoArchiveDaysUnit: 'निष्क्रियता के दिनों के बाद',
      autoArchiveFailed: 'ऑटो-आर्काइव अपडेट नहीं किया जा सका',
      defaultDirTitle: 'डिफ़ॉल्ट प्रोजेक्ट डायरेक्टरी',
      defaultDirDesc:
        'नए सत्र इस फ़ोल्डर में शुरू होते हैं जब तक कि आप कोई अन्य न चुनें। अपनी होम डायरेक्टरी का उपयोग करने के लिए इसे खाली छोड़ दें।',
      defaultDirUpdated: 'डिफ़ॉल्ट प्रोजेक्ट निर्देशिका अपडेट हुई — इसे लागू करने के लिए नई चैट शुरू करें (Ctrl/⌘+N)',
      defaultsTo: label => `डिफ़ॉल्ट रूप से ${label} होता है।`,
      change: 'बदलें',
      choose: 'चुनें',
      clear: 'साफ़ करें',
      notSet: 'सेट नहीं है',
      failedLoad: 'संग्रहीत सत्र लोड नहीं हो सके',
      unarchiveFailed: 'संग्रह से बाहर निकालना विफल रहा',
      deleteFailed: 'हटाना विफल रहा',
      updateDirFailed: 'डिफ़ॉल्ट निर्देशिका अपडेट नहीं हो सकी',
      clearDirFailed: 'डिफ़ॉल्ट निर्देशिका साफ़ नहीं हो सकी'
    },
    toolsets: {
      loadingConfig: 'कॉन्फ़िगरेशन लोड हो रहा है',
      savedTitle: 'क्रेडेंशियल सहेजा गया',
      savedMessage: key => `${key} अपडेट किया गया।`,
      removedTitle: 'क्रेडेंशियल हटाया गया',
      removedMessage: key => `${key} हटाया गया।`,
      failedSave: key => `${key} सहेजा नहीं जा सका`,
      failedRemove: key => `${key} हटाया नहीं जा सका`,
      failedReveal: key => `${key} दिखाया नहीं जा सका`,
      removeConfirm: key => `.env से ${key} हटाएँ?`,
      set: 'सेट करें',
      notSet: 'सेट नहीं है',
      selectedTitle: 'प्रदाता चुना गया',
      selectedMessage: provider => `${provider} अब सक्रिय है।`,
      failedSelect: provider => `${provider} चुना नहीं जा सका`,
      failedLoad: 'टूल कॉन्फ़िगरेशन लोड नहीं हो सका',
      noProviderOptions:
        'इस टूलसेट के लिए कोई प्रदाता विकल्प नहीं हैं — इसे सक्षम करें और यह आपके मौजूदा सेटअप के साथ काम करेगा।',
      noProviders: 'इस टूलसेट के लिए अभी कोई प्रदाता उपलब्ध नहीं है।',
      ready: 'तैयार',
      needsSignIn: 'साइन-इन आवश्यक',
      needsSetup: 'सेटअप आवश्यक',
      openamerIncluded: 'OpenAmer सदस्यता में शामिल — सक्रिय करने के लिए OpenAmer Portal में साइन इन करें।',
      openamerAuthNeededTitle: 'OpenAmer Portal में साइन इन करें',
      openamerAuthNeededMessage: provider =>
        `${provider} सहेजा गया है, लेकिन OpenAmer Portal में साइन इन करने तक सक्रिय नहीं होगा।`,
      openamerAuthSignIn: 'साइन इन',
      openamerAuthDoneTitle: 'OpenAmer Portal कनेक्ट हो गया',
      openamerAuthDoneMessage: 'आपके सदस्यता बैकएंड अब सक्रिय हैं।',
      openamerAuthFailed: 'OpenAmer Portal साइन-इन पूरा नहीं हुआ',
      noApiKeyRequired: 'API कुंजी आवश्यक नहीं।',
      postSetupHint: step =>
        `इस बैकएंड के लिए एक बार का इंस्टॉल (${step}) आवश्यक है। यह इस मशीन पर चलता है — कुछ मिनट लग सकते हैं।`,
      postSetupInstalledHint: 'इंस्टॉल हो गया। सेटअप फिर से चलाएँ केवल अगर कुछ टूटा हो।',
      postSetupRun: 'सेटअप चलाएँ',
      postSetupRerun: 'सेटअप फिर चलाएँ',
      postSetupInstalled: 'इंस्टॉल हो गया',
      postSetupRunning: 'इंस्टॉल हो रहा है…',
      postSetupStarting: 'शुरू हो रहा है…',
      postSetupCompleteTitle: 'सेटअप पूर्ण',
      postSetupCompleteMessage: step => `${step} इंस्टॉल हो गया।`,
      postSetupErrorTitle: 'सेटअप त्रुटियों के साथ समाप्त हुआ',
      postSetupErrorMessage: step => `${step} लॉग जाँचें।`,
      postSetupFailed: step => `${step} सेटअप चलाने में विफल`,
      webSearchActive: backend => `खोज: ${backend}`,
      webExtractActive: backend => `निकालें: ${backend}`,
      webCapabilityUnset: 'सेट नहीं',
      webUseForSearch: 'खोज के लिए उपयोग करें',
      webUseForExtract: 'निकालने के लिए उपयोग करें',
      webUsedForSearch: 'खोज बैकएंड',
      webUsedForExtract: 'निकालने का बैकएंड',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} अब वेब ${capability} संभालता है।`,
      failedSelectCapability: provider => `${provider} सेट करने में विफल`,
      loadingModels: 'मॉडल कैटलॉग लोड हो रहा है...',
      modelSectionTitle: 'मॉडल',
      modelCount: count => `${count} मॉडल${count === 1 ? 'मॉडल' : 'मॉडल'}`,
      modelInUse: 'उपयोग में',
      modelDefault: 'डिफ़ॉल्ट',
      modelInactiveHint: 'मॉडल बदलने के लिए पहले यह बैकएंड चुनें।',
      modelSelectedTitle: 'मॉडल चुना गया',
      modelSelectedMessage: model => `${model} नए सत्रों पर लागू होता है।`,
      failedSelectModel: model => `${model} चुनना विफल रहा`,
      terminalBackend: {
        sectionTitle: 'निष्पादन बैकएंड',
        loading: 'निष्पादन बैकएंड जाँचे जा रहे हैं…',
        failedLoad: 'टर्मिनल बैकएंड लोड नहीं हो सके',
        ready: 'तैयार',
        needsSetup: 'सेटअप आवश्यक',
        unavailable: 'अनुपलब्ध',
        inUse: 'उपयोग में',
        selectedTitle: 'बैकएंड चुना गया',
        selectedMessage: backend => `टर्मिनल कमांड अब ${backend} के ज़रिए चलते हैं। नए सत्रों पर लागू होता है।`,
        failedSelect: backend => `${backend} चुनना विफल रहा`,
        needsSetupHint: 'आप अब यह बैकएंड चुन सकते हैं — सेटअप पूरा होने तक कमांड विफल होंगे।'
      }
    },
    customEndpoints: {
      title: 'कस्टम एंडपॉइंट',
      delete: 'एंडपॉइंट हटाएँ',
      emptyTitle: 'कोई कस्टम एंडपॉइंट नहीं',
      emptyDesc: 'नीचे OpenAI-संगत एंडपॉइंट जोड़ें।',
      providerId: 'प्रोवाइडर ID',
      endpointUrl: 'एंडपॉइंट URL',
      defaultModel: 'डिफ़ॉल्ट मॉडल',
      apiKey: 'API कुंजी',
      useForNewChats: 'नई चैट के लिए उपयोग करें',
      discover: 'मॉडल खोजें',
      newEndpoint: 'नया एंडपॉइंट'
    },
    computerUse: {
      checking: 'कंप्यूटर उपयोग स्थिति जाँची जा रही है…',
      installHint: 'इस मशीन को चलाने के लिए नीचे cua-driver बैकएंड इंस्टॉल करें।',
      screenRecording: 'स्क्रीन रिकॉर्डिंग',
      driverHealth: 'ड्राइवर स्वास्थ्य',
      ready: 'कंप्यूटर उपयोग तैयार है। एजेंट से ऐप कैप्चर करके उस पर क्लिक करने को कहें।'
    },
    uninstall: {
      dangerZone: 'खतरे का क्षेत्र',
      confirm: 'अनइंस्टॉल की पुष्टि करें',
      action: 'OpenAmer अनइंस्टॉल करें',
      guiTitle: 'केवल चैट GUI अनइंस्टॉल करें',
      guiDesc: 'इस डेस्कटॉप ऐप को हटाएँ। OpenAmer एजेंट, आपका कॉन्फ़िग और चैट सभी बने रहेंगे।',
      guiConsequence: 'डेस्कटॉप चैट GUI (यह ऐप और इसका डेटा)',
      liteTitle: 'GUI + एजेंट अनइंस्टॉल करें, मेरा डेटा रखें',
      liteDesc: 'ऐप और OpenAmer एजेंट हटाएँ, लेकिन भविष्य में पुनः इंस्टॉल के लिए कॉन्फ़िग, चैट और सीक्रेट रखें।',
      liteConsequence: 'चैट GUI और OpenAmer एजेंट (कॉन्फ़िग, चैट और सीक्रेट रखे जाते हैं)',
      fullTitle: 'सब कुछ अनइंस्टॉल करें',
      fullDesc: 'ऐप, एजेंट और सभी उपयोगकर्ता डेटा हटाएँ - कॉन्फ़िग, चैट, शेड्यूल किए गए जॉब, सीक्रेट, लॉग।',
      fullConsequence: 'सब कुछ - चैट GUI, OpenAmer एजेंट, और आपका सारा कॉन्फ़िग, चैट, सीक्रेट और लॉग'
    },
    billingUi: {
      threshold: 'सीमा',
      thresholdAria: 'ऑटो-रीफ़िल सीमा',
      reloadTo: 'रीलोड लक्ष्य',
      reloadToAria: 'ऑटो-रीफ़िल रीलोड लक्ष्य राशि',
      turnOffQuestion: 'ऑटो-रीफ़िल बंद करें?',
      turnOff: 'बंद करें',
      disable: 'अक्षम करें',
      openVerification: 'सत्यापन पृष्ठ खोलें',
      dismiss: 'खारिज करें',
      waiting: 'सत्यापन लिंक की प्रतीक्षा हो रही है…',
      verifyToContinue: 'जारी रखने के लिए सत्यापित करें',
      openPortal: 'पोर्टल खोलें',
      currentPlan: 'वर्तमान योजना',
      scheduled: 'निर्धारित',
      downgrade: 'डाउनग्रेड',
      backToBilling: 'बिलिंग पर वापस जाएँ',
      plans: 'योजनाएँ',
      noPlans: 'इस समय बदलने के लिए कोई योजना उपलब्ध नहीं है।',
      tryAgain: 'पुनः प्रयास करें'
    },
    memoryProvider: {
      loadFailed: error => `मेमोरी प्रोवाइडर सेटिंग्स लोड करने में विफल: ${error}`,
      retry: 'पुनः प्रयास करें',
      loading: 'मेमोरी प्रोवाइडर सेटिंग्स लोड हो रही हैं...',
      settingsTitle: label => `${label} सेटिंग्स`,
      pillSet: label => `${label} सेट है`,
      pillUnset: label => `${label} सेट नहीं है`,
      fullConfig: 'पूरा कॉन्फ़िग…'
    }
  },
  skills: {
    tabSkills: 'कौशल',
    tabToolsets: 'उपकरण',
    tabMcp: 'MCP',
    tabHub: 'हब ब्राउज़ करें',
    all: 'सभी',
    searchSkills: 'कौशल खोजें...',
    searchToolsets: 'उपकरण खोजें...',
    refresh: 'कौशल ताज़ा करें',
    refreshing: 'कौशल ताज़ा हो रहे हैं',
    loading: 'क्षमताएँ लोड हो रही हैं...',
    noSkillsTitle: 'कोई कौशल नहीं मिला',
    noSkillsDesc: 'व्यापक खोज या अलग श्रेणी आज़माएँ।',
    noToolsetsTitle: 'कोई टूलसेट नहीं मिला',
    noToolsetsDesc: 'व्यापक खोज क्वेरी आज़माएँ।',
    noDescription: 'कोई विवरण नहीं।',
    configured: 'कॉन्फ़िगर किया गया',
    needsKeys: 'कुंजियाँ चाहिए',
    visionModelHint:
      'विज़न आपके सहायक मॉडल कॉन्फ़िगरेशन का उपयोग करता है — छवि-सक्षम मॉडल वहीं चुना जाता है, यहाँ प्रति-प्रदाता नहीं।',
    visionModelLink: 'सेटिंग्स → मॉडल में विज़न मॉडल चुनें',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} टूलसेट सक्षम`,
    configureToolset: label => `${label} कॉन्फ़िगर करें`,
    toggleToolset: label => `${label} टूलसेट टॉगल करें`,
    skillsLoadFailed: 'कौशल लोड नहीं हो सके',
    toolsetsRefreshFailed: 'टूलसेट रीफ़्रेश नहीं हो सके',
    skillEnabled: 'कौशल सक्षम',
    skillDisabled: 'कौशल अक्षम',
    toolsetEnabled: 'टूलसेट सक्षम',
    toolsetDisabled: 'टूलसेट अक्षम',
    appliesToNewSessions: name => `${name} नए सत्रों पर लागू होता है।`,
    failedToUpdate: name => `${name} अपडेट नहीं हो सका`,
    sortMostUsed: 'सर्वाधिक उपयोग',
    sortAlpha: 'अ–ज्ञ',
    sortMostUsedDesc: '↓ सर्वाधिक उपयोग',
    sortLeastUsedAsc: '↑ न्यूनतम उपयोग',
    enableAll: 'सभी सक्षम करें',
    disableAll: 'सभी अक्षम करें',
    disableUnused: 'अप्रयुक्त अक्षम करें',
    bulkUpdated: count => `नए सत्रों के लिए ${count} ${count === 1 ? 'वस्तु' : 'वस्तुएँ'} अपडेट किया गया।`,
    bulkNoChange: 'बदलने के लिए कुछ नहीं।',
    usageCount: count => `${count}× उपयोग`,
    provenance: {
      agent: 'सीखा गया',
      bundled: 'अंतर्निहित',
      hub: 'हब'
    },
    emptyNoneFound: noun => `कोई ${noun} नहीं मिला`,
    emptyNothingMatches: query => `“${query}” से कुछ मेल नहीं खाता।`,
    emptyNoneAvailable: noun => `अभी कोई ${noun} उपलब्ध नहीं है।`,
    changesApplyNewSessions: 'बदलाव नए सत्रों पर लागू होंगे।',
    skillUpdated: 'स्किल अपडेट हुई',
    edit: 'संपादित करें',
    archive: 'संग्रहित करें',
    skillArchivedTitle: 'स्किल संग्रहित हुई',
    skillArchivedMessage: 'openamer curator restore के ज़रिए पुनर्स्थापित किया जा सकता है।',
    hub: {
      searchPlaceholder: 'स्किल हब में खोजें',
      search: 'खोजें',
      searching: 'खोज रहे हैं...',
      connectingHubs: 'स्किल हब से कनेक्ट हो रहे हैं...',
      connectedHubs: 'जुड़े हुए हब:',
      featured: 'चुनिंदा स्किल',
      landingHint:
        'आधिकारिक इंडेक्स, GitHub और कम्युनिटी स्रोतों से इंस्टॉल करने योग्य स्किल ब्राउज़ करने के लिए हब में खोजें।',
      noResults: 'हब में कोई मेल खाती स्किल नहीं मिली।',
      resultCount: (count, ms) =>
        `${count} परिणाम${count === 1 ? 'परिणाम' : 'परिणाम'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `समय समाप्त: ${sources}`,
      installed: 'स्थापित',
      install: 'स्थापित करें',
      installing: 'स्थापित हो रहा है...',
      uninstall: 'अनइंस्टॉल करें',
      uninstalling: 'अनइंस्टॉल हो रहा है...',
      updateAll: 'अपडेट स्थापित',
      updating: 'अपडेट हो रहा है...',
      preview: 'पूर्वावलोकन',
      scan: 'स्कैन',
      scanning: 'स्कैन हो रहा है...',
      close: 'बंद करें',
      files: 'फ़ाइलें',
      noReadme: 'इस स्किल का कोई SKILL.md प्रीव्यू नहीं है।',
      trust: {
        builtin: 'बिल्ट-इन',
        trusted: 'विश्वसनीय',
        community: 'समुदाय'
      },
      verdictSafe: 'सुरक्षित',
      verdictCaution: 'सावधानी',
      verdictDangerous: 'ख़तरनाक',
      policyAllow: 'इंस्टॉल की अनुमति है',
      policyAsk: 'इंस्टॉल करने से पहले समीक्षा करें',
      policyBlock: 'नीति द्वारा इंस्टॉल अवरुद्ध',
      findings: count => `${count} निष्कर्ष${count === 1 ? 'निष्कर्ष' : 'निष्कर्ष'}`,
      noFindings: 'कोई सुरक्षा निष्कर्ष नहीं।',
      installStarted: name => `${name} इंस्टॉल हो रहा है...`,
      uninstallStarted: name => `${name} अनइंस्टॉल हो रहा है...`,
      updateStarted: 'इंस्टॉल किए गए स्किल अपडेट हो रहे हैं...',
      actionFailed: 'स्किल कार्रवाई विफल',
      actionLog: 'कार्रवाई लॉग',
      loadFailed: 'स्किल हब लोड नहीं हो सका',
      previewFailed: 'स्किल प्रीव्यू विफल',
      scanFailed: 'सुरक्षा स्कैन विफल',
      searchFailed: 'हब खोज विफल'
    },
    tabPlugins: 'प्लगइन्स',
    searchPlugins: 'प्लगइन्स खोजें...',
    pluginsCount: n => `${n} प्लगइन`,
    pluginsEmptyTitle: 'कोई प्लगइन नहीं मिला',
    pluginsEmptyDesc: 'ऊपर दिए गए गिट रिपॉजिटरी से एक इंस्टॉल करें — एजेंट प्लगइन्स सक्षम होने तक निष्क्रिय रहते हैं।',
    pluginsNoMatch: 'इस खोज से कोई प्लगइन मेल नहीं खाता',
    pluginsLoadFailed: 'प्लगइन्स लोड नहीं किए जा सके',
    pluginsInstall: 'इंस्टॉल करें',
    pluginsInstallOk: name => `प्लगइन "${name}" इंस्टॉल हो गया`,
    pluginsInstallFailed: 'इंस्टॉलेशन विफल रहा',
    pluginsInstallPlaceholder: 'owner/repo या https://github.com/owner/repo',
    pluginsRescan: 'पुनः स्कैन करें',
    pluginsRescanFailed: 'पुनः स्कैन विफल रहा',
    pluginsStatusDisabled: 'अक्षम',
    pluginsStatusEnabled: 'सक्षम',
    pluginsSearchFailed: 'GitHub खोज विफल रही',
    pluginsDiscoverAction: query => `GitHub पर "${query}" खोजें`,
    pluginsDiscoverResults: (n, query) => `${n} रिपॉज़िटरी जिन पर openamer-plugin टैग है, "${query}" के लिए`,
    pluginsDiscoverEmpty: query =>
      `GitHub पर "${query}" के लिए कुछ नहीं मिला — खोज केवल openamer-plugin टॉपिक वाले रिपॉजिटरी खोजती है, और बिना प्रमाणीकरण वाली GitHub खोज की दर सीमित है। इसके बजाय ऊपर सटीक owner/repo इंस्टॉल करें।`,
    pluginsStatusInactive: 'निष्क्रिय',
    pluginsToggleFailed: 'प्लगइन की स्थिति नहीं बदली जा सकी'
  },
  starmap: {
    title: 'मेमोरी ग्राफ़',
    subtitle: (nodes, clusters) => `${nodes} कौशल, ${clusters} श्रेणियों में`,
    close: 'मेमोरी ग्राफ़ बंद करें',
    refresh: 'रीफ़्रेश करें',
    memory: 'मेमोरी',
    filterAll: 'सभी',
    filterUsed: 'उपयोग किया गया',
    filterLearned: 'सीखा गया',
    viewGraph: 'ग्राफ़',
    loadFailed: 'मेमोरी ग्राफ़ लोड नहीं हो सका',
    loading: 'लोड हो रहा है…',
    emptyTitle: 'अभी तक कुछ नहीं सीखा',
    emptyDesc: 'जैसे-जैसे OpenAmer आपके काम के लिए कौशल और स्मृतियाँ बनाता है, वे यहाँ दिखाई देती हैं।',
    share: 'मैप साझा करें',
    shareHint:
      'इस मैप को साझा करने के लिए कोड कॉपी करें, या लोड करने के लिए एक पेस्ट करें। इसमें केवल लेआउट शामिल है, आपकी स्मृति या कौशल टेक्स्ट नहीं।',
    shareTitle: 'मैप आयात / निर्यात करें',
    sharePlaceholder: 'मैप कोड पेस्ट करें…',
    copy: 'मैप कोड कॉपी करें',
    copied: 'कॉपी हो गया!',
    importMap: 'मैप आयात करें',
    importBtn: 'लोड करें',
    importEmpty: 'लोड करने के लिए मैप कोड पेस्ट करें।',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'नोड' : 'नोड'} वाला मैप लोड किया गया।`,
    importedBadge: 'आयातित मैप',
    resetToMine: 'मेरे मैप पर वापस जाएँ'
  },
  agents: {
    close: 'एजेंट्स बंद करें',
    title: 'स्पॉन ट्री',
    subtitle: 'वर्तमान टर्न के लिए लाइव सबएजेंट गतिविधि।',
    emptyTitle: 'कोई लाइव सबएजेंट नहीं',
    emptyDesc: 'जब एक टर्न काम सौंपता है, तो चाइल्ड एजेंट अपनी प्रगति यहाँ स्ट्रीम करते हैं।',
    running: 'चल रहा है',
    failed: 'विफल',
    done: 'पूरा हुआ',
    streaming: 'स्ट्रीमिंग',
    files: 'फ़ाइलें',
    moreFiles: count => `+${count} और फ़ाइलें`,
    delegation: index => `प्रत्यायोजन ${index}`,
    workers: count => `${count} वर्कर्स`,
    workersActive: count => `${count} सक्रिय`,
    agentsCount: count => `${count} ${count === 1 ? 'एजेंट' : 'एजेंट'}`,
    activeCount: count => `${count} सक्रिय`,
    failedCount: count => `${count} विफल`,
    toolsCount: count => `${count} टूल्स`,
    filesCount: count => `${count} फ़ाइलें`,
    updatedAgo: age => `अपडेट किया गया ${age}`,
    ageNow: 'अब',
    ageSeconds: seconds => `${seconds} सेकंड पहले`,
    ageMinutes: minutes => `${minutes} मिनट पहले`,
    ageHours: hours => `${hours} घंटे पहले`,
    ageDays: days => `${days} दिन पहले`,
    durationSeconds: seconds => `${seconds} सेकंड`,
    durationMinutes: (minutes, seconds) => `${minutes} मिनट ${seconds} सेकंड`,
    tokens: value => `${value} टोकन`
  },
  commandCenter: {
    close: 'कमांड सेंटर बंद करें',
    paletteTitle: 'कमांड पैलेट',
    back: 'वापस',
    searchPlaceholder: 'सत्र, व्यू और क्रियाएँ खोजें',
    goTo: 'यहाँ जाएँ',
    goToSession: 'सत्र पर जाएँ',
    branches: 'शाखाएँ',
    commands: 'कमांड',
    startInBranch: branch => `${branch} में नई बातचीत`,
    commandCenter: 'कमांड सेंटर',
    appearance: 'रूप-रंग',
    settings: 'सेटिंग्स',
    changeTheme: 'थीम बदलें',
    changeColorMode: 'रंग मोड बदलें…',
    pets: {
      title: 'पालतू जानवर',
      placeholder: 'पालतू जानवर खोजें…',
      loading: 'पेटडेक्स गैलरी लोड हो रही है…',
      error: 'पेटडेक्स गैलरी तक नहीं पहुँच सके।',
      staleBackend:
        'पालतू जानवरों का उपयोग करने के लिए OpenAmer को पुनः प्रारंभ करें — बैकएंड इस सुविधा से पहले का है।',
      empty: 'कोई मेल खाता पालतू जानवर नहीं।',
      turnOff: 'बंद करें',
      turnOn: 'चालू करें',
      installed: 'इंस्टॉल किए गए',
      generatedTag: 'बनाए गए',
      adoptFailed: 'वह पालतू जानवर अपनाया नहीं जा सका।',
      toggleFailed: 'पेट टॉगल नहीं हो सका।',
      noneAvailable: 'कोई पेट उपलब्ध नहीं — इंस्टॉल करने के लिए नीचे से एक चुनें।'
    },
    generatePet: {
      title: 'पेट जनरेट करें',
      placeholder: 'जनरेट करने के लिए पेट का वर्णन करें…',
      promptHint: 'वर्णन लिखें, फिर चार रूप ड्राफ़्ट करने के लिए Enter दबाएँ।',
      readyHint: 'अपने वर्णन से चार रूप ड्राफ़्ट करने के लिए Enter दबाएँ।',
      generate: 'जनरेट करें',
      generating: 'जनरेट हो रहा है…',
      retry: 'पुनः प्रयास करें',
      hatch: 'हैच करें',
      spawning: 'स्पॉन हो रहा है…',
      hatching: 'आपका पेट हैच हो रहा है…',
      hatchingSub: 'इसे जीवंत किया जा रहा है…',
      hatched: 'यह हैच हो गया!',
      hatchRow: (_state, done, total) => `फ़्रेम ${done} / ${total} स्केच हो रहा है…`,
      hatchComposing: 'इसे जोड़ा जा रहा है…',
      hatchSaving: 'लगभग तैयार…',
      namePlaceholder: 'अपने पेट का नाम रखें',
      staleBackend: 'पेट जनरेट करने के लिए OpenAmer अपडेट करें।',
      backgroundHint: 'आप इसे बंद कर सकते हैं — पूरा होने पर OpenAmer आपको सूचित करेगा।',
      slowProviderHint: 'इसमें कई मिनट लग सकते हैं',
      remix: 'पुनर्मिश्रण',
      remixConfirmTitle: 'इस लुक को रीमिक्स करें?',
      remixConfirmBody: 'यह इसी को शुरुआती बिंदु बनाकर नए ड्राफ़्ट का एक सेट बनाता है। इसमें कई मिनट लग सकते हैं।',
      genericError: 'जनरेशन विफल — फिर से कोशिश करें या सुझाव चुनें।',
      referenceImageTooLarge: 'रेफ़रेंस इमेज बहुत बड़ी है। 16 MB से कम वाली इमेज इस्तेमाल करें।',
      referenceImageInvalid: 'वह रेफ़रेंस इमेज पढ़ी नहीं जा सकी। PNG, JPG, WebP या GIF आज़माएँ।',
      adopt: 'अपनाएँ',
      startOver: 'फिर से शुरू करें'
    },
    installTheme: {
      title: 'थीम इंस्टॉल करें…',
      pageTitle: 'थीम इंस्टॉल करें',
      placeholder: 'VS Code Marketplace में खोजें...',
      loading: 'Marketplace में खोज रहे हैं...',
      error: 'Marketplace तक नहीं पहुँच सके।',
      empty: 'कोई मेल खाती थीम नहीं मिली।',
      install: 'इंस्टॉल करें',
      installing: 'इंस्टॉल हो रहा है...',
      installed: 'इंस्टॉल हो गया',
      installs: count => `${count} इंस्टॉल`
    },
    settingsFields: 'सेटिंग फ़ील्ड',
    mcpServers: 'MCP सर्वर',
    archivedChats: 'संग्रहीत चैट',
    sections: {
      maintenance: 'रखरखाव',
      sessions: 'सत्र',
      system: 'प्रणाली',
      usage: 'उपयोग'
    },
    sectionDescriptions: {
      maintenance: 'डायग्नोस्टिक्स, बैकअप, क्यूरेटर और मेमोरी डेटा',
      sessions: 'सत्र खोजें और प्रबंधित करें',
      system: 'स्थिति, लॉग और सिस्टम क्रियाएँ',
      usage: 'समय के साथ टोकन, लागत और स्किल गतिविधि'
    },
    nav: {
      newChat: {
        title: 'नया सत्र',
        detail: 'नया सत्र शुरू करें'
      },
      settings: {
        title: 'सेटिंग्स',
        detail: 'OpenAmer डेस्कटॉप कॉन्फ़िगर करें'
      },
      skills: {
        title: 'क्षमताएँ',
        detail: 'स्किल, टूल और MCP सर्वर'
      },
      messaging: {
        title: 'मैसेजिंग',
        detail: 'Telegram, Slack, Discord और अन्य सेट अप करें'
      },
      artifacts: {
        title: 'आर्टिफ़ैक्ट',
        detail: 'जनरेट किए गए आउटपुट ब्राउज़ करें'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'सत्र पैनल',
        detail: 'सत्र खोजें, पिन करें और प्रबंधित करें'
      },
      system: {
        title: 'सिस्टम पैनल',
        detail: 'गेटवे स्थिति, लॉग, रीस्टार्ट/अपडेट'
      },
      usage: {
        title: 'उपयोग पैनल',
        detail: 'टोकन, लागत और स्किल गतिविधि'
      }
    },
    providerNavigate: 'नेविगेट करें',
    providerSessions: 'सत्र',
    refresh: 'रीफ़्रेश करें',
    refreshing: 'रीफ़्रेश हो रहा है...',
    noResults: 'कोई मेल खाता परिणाम नहीं मिला।',
    pinSession: 'सत्र पिन करें',
    unpinSession: 'सत्र अनपिन करें',
    exportSession: 'सत्र निर्यात करें',
    deleteSession: 'सत्र हटाएं',
    noSessions: 'अभी कोई सत्र नहीं।',
    gatewayRunning: 'मैसेजिंग गेटवे चल रहा है',
    gatewayStopped: 'मैसेजिंग गेटवे रुका है',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · सक्रिय सत्र ${count}`,
    restartGateway: 'गेटवे रीस्टार्ट करें',
    gatewayRestartFailed: 'गेटवे रीस्टार्ट विफल।',
    updateOpenAmer: 'OpenAmer अपडेट करें',
    actionRunning: 'चल रहा है',
    actionDone: 'पूर्ण',
    actionFailed: 'विफल',
    actionStartedWaiting: 'कार्रवाई शुरू हुई, स्थिति की प्रतीक्षा...',
    loadingStatus: 'स्थिति लोड हो रही है...',
    recentLogs: 'हाल के लॉग',
    noLogs: 'अभी तक कोई लॉग लोड नहीं हुआ।',
    days: count => `${count} दिन`,
    statSessions: 'सत्र',
    statApiCalls: 'API कॉल',
    statTokens: 'टोकन इन/आउट',
    statCost: 'अनुमानित लागत',
    actualCost: cost => `वास्तविक ${cost}`,
    loadingUsage: 'उपयोग लोड हो रहा है...',
    noUsage: period => `पिछले ${period} दिनों में कोई उपयोग नहीं।`,
    retry: 'पुनः प्रयास करें',
    dailyTokens: 'दैनिक टोकन',
    input: 'इनपुट',
    output: 'आउटपुट',
    noDailyActivity: 'कोई दैनिक गतिविधि नहीं।',
    topModels: 'शीर्ष मॉडल',
    noModelUsage: 'अभी तक किसी मॉडल का उपयोग नहीं किया गया।',
    topSkills: 'शीर्ष कौशल',
    noSkillActivity: 'अभी तक किसी कौशल की गतिविधि नहीं हुई।',
    actions: count => `${count} क्रियाएँ`,
    logFile: 'लॉग फ़ाइल',
    logLevel: 'स्तर',
    logSearchPlaceholder: 'लॉग लाइनों को फ़िल्टर करें...',
    maintenance: {
      runOps: 'डायग्नोस्टिक्स',
      doctor: 'डॉक्टर चलाएं',
      doctorDesc: 'इंस्टॉल, कॉन्फ़िग और प्रोवाइडर्स की हेल्थ-चेक करें',
      securityAudit: 'सुरक्षा ऑडिट',
      securityAuditDesc: 'जोखिम भरी सेटिंग्स के लिए कॉन्फ़िग और कौशल को स्कैन करें',
      backup: 'बैकअप बनाएं',
      backupDesc: 'कॉन्फ़िग, यादें, कौशल और सत्रों को ज़िप करें',
      debugShare: 'डीबग शेयर',
      debugShareDesc: 'एक संपादित रिपोर्ट + लॉग अपलोड करें, शेयर करने योग्य लिंक प्राप्त करें (6 घंटे में स्वतः डिलीट)',
      debugShareRunning: 'डीबग रिपोर्ट अपलोड हो रही है...',
      debugShareLinks: 'शेयर लिंक',
      debugShareFailed: 'डीबग शेयर विफल रहा',
      copyLink: 'लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी किया गया',
      curator: 'कौशल क्यूरेटर',
      curatorDesc: 'पृष्ठभूमि समीक्षा जो एजेंट द्वारा बनाए गए पुराने कौशलों को संग्रहित करती है',
      curatorPaused: 'रोका गया',
      curatorActive: 'सक्रिय',
      curatorDisabled: 'अक्षम',
      curatorLastRun: when => `अंतिम रन ${when}`,
      curatorNeverRan: 'कभी नहीं चला',
      pause: 'रोकें',
      resume: 'फिर शुरू करें',
      runNow: 'अभी चलाएँ',
      memoryData: 'मेमोरी डेटा',
      memoryDataDesc: 'हर सत्र में इंजेक्ट की जाने वाली अंतर्निहित मेमोरी फ़ाइलें',
      memoryProvider: name => `सक्रिय प्रदाता: ${name}`,
      builtinMemory: 'अंतर्निहित',
      memoryFile: 'एजेंट मेमोरी (MEMORY.md)',
      userFile: 'उपयोगकर्ता प्रोफ़ाइल (USER.md)',
      bytes: size => size,
      empty: 'खाली',
      resetMemory: 'मेमोरी रीसेट करें',
      resetUser: 'प्रोफ़ाइल रीसेट करें',
      resetAll: 'दोनों रीसेट करें',
      resetConfirm: target => `${target} हटाएँ? इसे पूर्ववत नहीं किया जा सकता।`,
      resetDone: files => `${files} हटा दिया गया।`,
      resetFailed: 'मेमोरी रीसेट विफल',
      actionStarted: name => `${name} प्रारंभ — लॉग टेल हो रहा है...`,
      actionFailed: name => `${name} प्रारंभ करने में विफल`,
      running: 'चल रहा है...',
      viewLog: 'क्रिया लॉग'
    }
  },
  messaging: {
    search: 'मैसेजिंग खोजें...',
    loading: 'मैसेजिंग प्लेटफ़ॉर्म लोड हो रहे हैं...',
    loadFailed: 'मैसेजिंग प्लेटफ़ॉर्म लोड नहीं हो सके',
    states: {
      connected: 'कनेक्टेड',
      connecting: 'कनेक्ट हो रहा है',
      disabled: 'अक्षम',
      fatal: 'त्रुटि',
      gateway_stopped: 'मैसेजिंग गेटवे रुक गया',
      not_configured: 'सेटअप आवश्यक',
      pending_restart: 'पुनः आरंभ आवश्यक',
      retrying: 'पुनः प्रयास हो रहा है',
      startup_failed: 'प्रारंभ विफल'
    },
    unknown: 'अज्ञात',
    hintPendingRestart: 'इस परिवर्तन को लागू करने के लिए स्टेटस बार से गेटवे को पुनः आरंभ करें।',
    hintGatewayStopped: 'कनेक्ट करने के लिए स्टेटस बार से गेटवे प्रारंभ करें।',
    credentialsSet: 'क्रेडेंशियल सेट',
    needsSetup: 'सेटअप आवश्यक',
    gatewayStopped: 'मैसेजिंग गेटवे बंद है',
    getCredentials: 'अपने क्रेडेंशियल प्राप्त करें',
    openSetupGuide: 'सेटअप गाइड खोलें',
    required: 'आवश्यक',
    recommended: 'अनुशंसित',
    advanced: count => `उन्नत (${count})`,
    noTokenNeeded:
      'इस प्लेटफ़ॉर्म को यहाँ टोकन की आवश्यकता नहीं है। ऊपर दी गई सेटअप गाइड का उपयोग करें, फिर इसे नीचे सक्षम करें।',
    enabled: 'सक्षम',
    disabled: 'अक्षम',
    unsavedChanges: 'बिना सहेजे बदलाव',
    saving: 'सहेजा जा रहा है...',
    saveChanges: 'बदलाव सहेजें',
    saved: 'सहेजा गया',
    replaceValue: 'मौजूदा मान बदलें',
    openDocs: 'दस्तावेज़ खोलें',
    clearField: key => `${key} साफ़ करें`,
    enableAria: name => `${name} सक्षम करें`,
    disableAria: name => `${name} अक्षम करें`,
    platformEnabled: name => `${name} सक्षम`,
    platformDisabled: name => `${name} अक्षम`,
    restartToApply: 'यह बदलाव गेटवे पुनरारंभ के बाद लागू होगा।',
    setupSaved: name => `${name} सेटअप सहेजा गया`,
    restartToReconnect: 'नए क्रेडेंशियल गेटवे पुनरारंभ के बाद लागू होंगे।',
    keyCleared: key => `${key} साफ़ किया गया`,
    setupUpdated: name => `${name} सेटअप अपडेट किया गया।`,
    failedUpdate: name => `${name} अपडेट करने में विफल`,
    failedSave: name => `${name} सहेजने में विफल`,
    failedClear: key => `${key} साफ़ करने में विफल`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: '@BotFather से बॉट बनाएँ, फिर उसका दिया टोकन पेस्ट करें।',
        placeholder: 'Telegram बॉट टोकन पेस्ट करें'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'अनुमत Telegram उपयोगकर्ता ID',
        help: 'अनुशंसित। @userinfobot से अल्पविराम से अलग संख्यात्मक ID। इसके बिना, कोई भी आपके बॉट को DM कर सकता है।'
      },
      TELEGRAM_PROXY: {
        label: 'प्रॉक्सी URL',
        help: 'केवल उन नेटवर्क पर आवश्यक जहाँ Telegram अवरुद्ध है।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: 'Discord Developer Portal में एप्लिकेशन बनाएँ, बॉट जोड़ें, फिर उसका टोकन पेस्ट करें।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'अनुमत Discord उपयोगकर्ता ID',
        help: 'अनुशंसित। कॉमा से अलग किए गए Discord उपयोगकर्ता ID।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'उत्तर शैली',
        help: 'पहला, सभी, या बंद।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'सभी Discord उपयोगकर्ताओं को अनुमति दें',
        help: 'केवल विकास के लिए। true होने पर, कोई भी बिना अनुमति सूची के बॉट को DM कर सकता है।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'होम चैनल ID',
        help: 'वह चैनल जहाँ बॉट पहल करके संदेश भेजता है (cron आउटपुट, रिमाइंडर)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'होम चैनल नाम',
        help: 'लॉग और स्थिति आउटपुट में होम चैनल के लिए प्रदर्शित नाम।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'सभी iMessage उपयोगकर्ताओं को अनुमति दें',
        help: 'true होने पर, BlueBubbles अनुमति सूची छोड़ें।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'सभी Mattermost उपयोगकर्ताओं को अनुमति दें'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'होम चैनल'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'सभी QQ उपयोगकर्ताओं को अनुमति दें'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ होम चैनल',
        help: 'cron डिलीवरी के लिए डिफ़ॉल्ट चैनल या समूह।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ होम चैनल नाम'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack बॉट टोकन',
        help: 'अपना Slack ऐप इंस्टॉल करने के बाद OAuth & Permissions से बॉट टोकन का उपयोग करें।',
        placeholder: 'Slack बॉट टोकन पेस्ट करें'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ऐप टोकन',
        help: 'Socket Mode के लिए आवश्यक ऐप-स्तरीय टोकन का उपयोग करें।',
        placeholder: 'Slack ऐप टोकन पेस्ट करें'
      },
      SLACK_ALLOWED_USERS: {
        label: 'अनुमत Slack उपयोगकर्ता ID',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए Slack उपयोगकर्ता ID।'
      },
      MATTERMOST_URL: {
        label: 'सर्वर URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'बॉट टोकन'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'अनुमत उपयोगकर्ता ID',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए Mattermost उपयोगकर्ता ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'होमसर्वर URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'एक्सेस टोकन'
      },
      MATRIX_USER_ID: {
        label: 'बॉट उपयोगकर्ता ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'अनुमत Matrix उपयोगकर्ता ID',
        help: 'अनुशंसित। @user:server प्रारूप में अल्पविराम से अलग किए गए उपयोगकर्ता ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ब्रिज URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'चल रहे signal-cli REST ब्रिज का URL।'
      },
      SIGNAL_ACCOUNT: {
        label: 'फ़ोन नंबर',
        help: 'आपके signal-cli ब्रिज में पंजीकृत नंबर।'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'अनुमत Signal उपयोगकर्ता',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए Signal पहचानकर्ता।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ब्रिज सक्षम करें',
        help: 'नीचे दिए टॉगल से स्वतः सेट होता है। जब तक आपको इसकी ज़रूरत न हो, इसे वैसे ही रहने दें।'
      },
      WHATSAPP_MODE: {
        label: 'ब्रिज मोड'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'अनुमत WhatsApp उपयोगकर्ता',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए फ़ोन नंबर या WhatsApp आईडी।'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'वेबहुक खोजें...',
    loading: 'वेबहुक लोड हो रहे हैं...',
    loadFailed: 'वेबहुक लोड नहीं हो सके',
    subscriptions: (count: number) => `सदस्यताएँ (${count})`,
    hint: 'रिसीवर चलने पर सदस्यता परिवर्तन हॉट-रीलोड होते हैं। अक्षम सदस्यताएँ आने वाली घटनाएँ अस्वीकार करती हैं।',
    empty: 'अभी कोई वेबहुक सदस्यता नहीं।',
    disabledTitle: 'वेबहुक रिसीवर अक्षम है',
    disabledBody:
      'वेबहुक अपना अलग गेटवे प्लेटफ़ॉर्म हैं। आने वाली HTTP घटनाएँ स्वीकार करने के लिए इन्हें यहाँ सक्षम करें; चैट चैनलों की ज़रूरत केवल तब होती है जब कोई सदस्यता Telegram, Discord, Slack या किसी अन्य चैनल पर डिलीवर करती हो।',
    enable: 'वेबहुक सक्षम करें',
    enabling: 'सक्षम किया जा रहा है...',
    enabled: (name: string) => `सक्षम: "${name}"`,
    disabled: (name: string) => `अक्षम: "${name}"`,
    enableRow: 'सक्षम करें',
    disableRow: 'अक्षम करें',
    delete: 'हटाएँ',
    deleting: 'हटाया जा रहा है...',
    deleted: 'वेबहुक हटाया गया',
    deleteTitle: 'वेबहुक हटाएँ',
    deleteDescPrefix: 'यह स्थायी रूप से हटा देगा ',
    deleteDescSuffix: '. इसे पूर्ववत नहीं किया जा सकता।',
    deleteFailed: (name: string) => `"${name}" हटाने में विफल`,
    toggleFailed: (name: string) => `"${name}" अपडेट करने में विफल`,
    newSubscription: 'नई सदस्यता',
    restarting: 'गेटवे पुनः आरंभ हो रहा है...',
    restartNeeded: 'वेबहुक सक्षम हैं, लेकिन रिसीवर के ऑनलाइन होने से पहले गेटवे को अभी भी पुनः आरंभ करना होगा।',
    restartGateway: 'गेटवे पुनः आरंभ करें',
    restartingGateway: 'पुनः आरंभ हो रहा है...',
    restartFailed: (detail: string) => `गेटवे पुनः आरंभ विफल${detail}`,
    enabledRestarting: 'वेबहुक सक्षम; गेटवे पुनः आरंभ हो रहा है...',
    all: '(सभी)',
    deliverOnly: 'केवल वितरित करें',
    createdTitle: 'सब्सक्रिप्शन बन गया',
    createdSecretHint: 'अभी सीक्रेट कॉपी करें — यह केवल एक बार दिखाया जाएगा।',
    webhookUrl: 'वेबहुक URL',
    secretOnce: 'सीक्रेट (केवल एक बार दिखेगा)',
    done: 'हो गया',
    fieldName: 'नाम',
    fieldNamePlaceholder: 'उदा. github-push',
    fieldDescription: 'विवरण',
    fieldDescriptionPlaceholder: 'यह वेबहुक क्या करता है (वैकल्पिक)',
    fieldEvents: 'इवेंट',
    fieldEventsPlaceholder: 'कॉमा से अलग, सभी के लिए खाली छोड़ें',
    fieldSkills: 'स्किल्स',
    fieldSkillsPlaceholder: 'कॉमा से अलग स्किल नाम (वैकल्पिक)',
    fieldDeliver: 'कहाँ भेजें',
    fieldDeliverOnly: 'केवल पेलोड भेजें',
    fieldPrompt: 'प्रॉम्प्ट',
    fieldPromptPlaceholder: 'वेबहुक सक्रिय होने पर एजेंट के लिए निर्देश (वैकल्पिक)',
    nameRequired: 'नाम आवश्यक',
    create: 'बनाएं',
    creating: 'बनाया जा रहा है...',
    created: 'बनाया गया',
    createFailed: (detail: string) => `बनाने में विफल: ${detail}`,
    copy: 'कॉपी',
    deliverOptions: {
      log: 'लॉग',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ईमेल',
      github_comment: 'गिटहब टिप्पणी'
    }
  },
  profiles: {
    close: 'प्रोफ़ाइलें बंद करें',
    nameHint: 'छोटे अक्षर, अंक, हाइफ़न और अंडरस्कोर। अक्षर या अंक से शुरू होना चाहिए।',
    title: 'प्रोफ़ाइलें',
    count: count => `${count} ${count === 1 ? 'प्रोफ़ाइल' : 'प्रोफ़ाइलें'}`,
    search: 'प्रोफ़ाइलें खोजें...',
    loading: 'प्रोफ़ाइलें लोड हो रही हैं...',
    newProfile: 'नई प्रोफ़ाइल',
    allProfiles: 'सभी प्रोफ़ाइलें',
    showAllProfiles: 'सभी प्रोफ़ाइलें दिखाएं',
    switchToProfile: name => `${name} पर स्विच करें`,
    manageProfiles: 'प्रोफ़ाइलें प्रबंधित करें…',
    actionsFor: name => `${name} के लिए क्रियाएँ`,
    color: 'रंग…',
    colorFor: name => `${name} के लिए रंग`,
    setColor: color => `${color} का रंग सेट करें`,
    autoColor: 'स्वतः',
    noProfiles: 'अभी कोई प्रोफ़ाइल नहीं।',
    selectPrompt: 'विवरण देखने के लिए प्रोफ़ाइल चुनें।',
    refresh: 'प्रोफ़ाइलें रीफ़्रेश करें',
    refreshing: 'प्रोफ़ाइलें रीफ़्रेश हो रही हैं',
    default: 'डिफ़ॉल्ट',
    skills: count => `${count} ${count === 1 ? 'कौशल' : 'कौशल'}`,
    env: 'पर्यावरण',
    defaultBadge: 'डिफ़ॉल्ट',
    rename: 'नाम बदलें',
    renameMenu: 'नाम बदलें…',
    editSoul: 'SOUL.md संपादित करें…',
    copySetup: 'सेटअप कॉपी करें',
    copying: 'कॉपी हो रहा है...',
    modelLabel: 'मॉडल',
    skillsLabel: 'कौशल',
    notSet: 'सेट नहीं किया गया',
    soulDesc: 'इस प्रोफ़ाइल में शामिल सिस्टम प्रॉम्प्ट और पर्सोना निर्देश।',
    soulOptional: 'वैकल्पिक',
    soulPlaceholder: mode => `इस प्रोफ़ाइल के लिए सिस्टम प्रॉम्प्ट / पर्सोना।
डिफ़ॉल्ट ${mode} रखने के लिए खाली छोड़ें।`,
    soulPlaceholderCloned: 'क्लोन किया गया',
    soulPlaceholderEmpty: 'खाली',
    unsavedChanges: 'सहेजे न गए बदलाव',
    loadingSoul: 'SOUL.md लोड हो रहा है...',
    emptySoul: 'SOUL.md खाली है — पर्सोना लिखना शुरू करें...',
    saving: 'सहेजा जा रहा है...',
    saveSoul: 'SOUL.md सहेजें',
    deleteTitle: 'प्रोफ़ाइल हटाएँ?',
    deleteDescPrefix: 'यह हटा देगा ',
    deleteDescMid: ' और उसका ',
    deleteDescSuffix: ' डायरेक्टरी हटा देगा। इसे पूर्ववत नहीं किया जा सकता।',
    deleting: 'हटाया जा रहा है...',
    createDesc: 'प्रोफ़ाइल स्वतंत्र OpenAmer वातावरण हैं: अलग कॉन्फ़िग, स्किल्स और SOUL.md।',
    nameLabel: 'नाम',
    cloneFrom: 'क्लोन स्रोत',
    cloneFromNone: 'कोई नहीं (खाली)',
    cloneFromDesc: 'चयनित स्रोत प्रोफ़ाइल से कॉन्फ़िग, स्किल्स और SOUL.md कॉपी करता है।',
    cloneFromDefault: 'डिफ़ॉल्ट से क्लोन करें',
    cloneFromDefaultDesc: 'अपनी डिफ़ॉल्ट प्रोफ़ाइल से कॉन्फ़िग, स्किल्स और SOUL.md कॉपी करें।',
    invalidName: hint => `अमान्य नाम. ${hint}`,
    nameRequired: 'नाम आवश्यक है।',
    creating: 'बनाया जा रहा है...',
    createAction: 'प्रोफ़ाइल बनाएँ',
    renameTitle: 'प्रोफ़ाइल का नाम बदलें',
    renameDescPrefix: 'नाम बदलने पर प्रोफ़ाइल निर्देशिका और इसमें मौजूद सभी रैपर स्क्रिप्ट्स अपडेट होती हैं ',
    renameDescSuffix: '।',
    newNameLabel: 'नया नाम',
    renaming: 'नाम बदला जा रहा है...',
    created: 'प्रोफ़ाइल बनाई गई',
    renamed: 'प्रोफ़ाइल का नाम बदला गया',
    deleted: 'प्रोफ़ाइल हटाई गई',
    setupCopied: 'सेटअप कमांड कॉपी किया गया',
    soulSaved: 'SOUL.md सहेजा गया',
    failedLoad: 'प्रोफ़ाइल लोड करने में विफल',
    failedDelete: 'प्रोफ़ाइल हटाने में विफल',
    failedCopy: 'सेटअप कमांड कॉपी करने में विफल',
    failedLoadSoul: 'SOUL.md लोड करने में विफल',
    failedSaveSoul: 'SOUL.md सहेजने में विफल',
    failedCreate: 'प्रोफ़ाइल बनाने में विफल',
    failedRename: 'प्रोफ़ाइल का नाम बदलने में विफल'
  },
  cron: {
    close: 'क्रॉन बंद करें',
    title: 'निर्धारित कार्य',
    count: count => `${count} ${count === 1 ? 'कार्य' : 'कार्य'}`,
    search: 'क्रॉन कार्य खोजें...',
    loading: 'क्रॉन कार्य लोड हो रहे हैं...',
    states: {
      enabled: 'सक्षम',
      scheduled: 'निर्धारित',
      running: 'चल रहा है',
      paused: 'रोका गया',
      disabled: 'अक्षम',
      error: 'त्रुटि',
      completed: 'पूर्ण'
    },
    deliveryLabels: {
      local: 'यह डेस्कटॉप',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ईमेल'
    },
    scheduleLabels: {
      daily: 'दैनिक',
      weekdays: 'कार्यदिवस',
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      hourly: 'प्रति घंटा',
      'every-15-minutes': 'हर 15 मिनट',
      custom: 'अनुकूलित'
    },
    scheduleHints: {
      daily: 'हर दिन सुबह 9:00 बजे',
      weekdays: 'सोमवार से शुक्रवार सुबह 9:00 बजे',
      weekly: 'हर सोमवार सुबह 9:00 बजे',
      monthly: 'हर महीने के पहले दिन सुबह 9:00 बजे',
      hourly: 'हर घंटे की शुरुआत में',
      'every-15-minutes': 'हर 15 मिनट',
      custom: 'क्रॉन सिंटैक्स या सामान्य भाषा'
    },
    days: {
      '0': 'रविवार',
      '1': 'सोमवार',
      '2': 'मंगलवार',
      '3': 'बुधवार',
      '4': 'गुरुवार',
      '5': 'शुक्रवार',
      '6': 'शनिवार',
      '7': 'रविवार'
    },
    dayFallback: value => `दिन ${value}`,
    everyDayAt: time => `हर दिन ${time} बजे`,
    weekdaysAt: time => `कार्यदिवसों में ${time} बजे`,
    everyDayOfWeekAt: (day, time) => `हर ${day}, ${time} बजे`,
    monthlyOnDayAt: (dayOfMonth, time) => `हर माह दिन ${dayOfMonth} को ${time} बजे`,
    topOfHour: 'हर घंटे की शुरुआत में',
    everyHourAt: minute => `हर घंटे :${minute} बजे`,
    newCron: 'नया क्रॉन',
    emptyDescNew:
      'क्रॉन एक्सप्रेशन पर प्रॉम्प्ट शेड्यूल करें। OpenAmer उसे चलाएगा और परिणाम आपके चुने हुए गंतव्य पर पहुंचाएगा।',
    emptyDescSearch: 'व्यापक खोज क्वेरी आज़माएं।',
    emptyTitleNew: 'अभी कोई शेड्यूल्ड जॉब नहीं',
    emptyTitleSearch: 'कोई मिलान नहीं',
    last: 'अंतिम:',
    next: 'अगला:',
    noRuns: 'अभी कोई रन नहीं',
    manage: 'प्रबंधित करें',
    showRuns: 'रन दिखाएं',
    hideRuns: 'रन छिपाएँ',
    runHistory: 'रन इतिहास',
    actionsFor: title => `${title} के लिए क्रियाएँ`,
    actionsTitle: 'क्रॉन जॉब क्रियाएँ',
    resume: 'क्रॉन फिर शुरू करें',
    pause: 'क्रॉन पॉज़ करें',
    resumeTitle: 'फिर शुरू करें',
    pauseTitle: 'पॉज़ करें',
    triggerNow: 'अभी ट्रिगर करें',
    edit: 'क्रॉन संपादित करें',
    deleteTitle: 'क्रॉन जॉब हटाएँ?',
    deleteDescPrefix: 'यह ',
    deleteDescSuffix: ' को स्थायी रूप से हटा देगा। यह तुरंत ट्रिगर होना बंद कर देगा।',
    deleting: 'हटाया जा रहा है...',
    resumed: 'क्रॉन फिर शुरू हुआ',
    paused: 'क्रॉन पॉज़ हुआ',
    triggered: 'क्रॉन ट्रिगर हुआ',
    deleted: 'क्रॉन हटाया गया',
    created: 'क्रॉन बनाया गया',
    updated: 'क्रॉन अपडेट किया गया',
    failedLoad: 'क्रॉन जॉब लोड करने में विफल',
    failedUpdate: 'क्रॉन जॉब अपडेट करने में विफल',
    failedTrigger: 'क्रॉन जॉब ट्रिगर करने में विफल',
    failedDelete: 'क्रॉन जॉब हटाने में विफल',
    failedSave: 'क्रॉन जॉब सहेजने में विफल',
    editTitle: 'क्रॉन जॉब संपादित करें',
    createTitle: 'नया क्रॉन जॉब',
    editDesc: 'शेड्यूल, प्रॉम्प्ट या डिलीवरी लक्ष्य अपडेट करें। बदलाव अगली बार चलने पर लागू होंगे।',
    createDesc:
      'किसी प्रॉम्प्ट को स्वचालित रूप से चलाने का शेड्यूल बनाएं। क्रॉन सिंटैक्स या "हर 15 मिनट" जैसा सामान्य वाक्यांश इस्तेमाल करें।',
    nameLabel: 'नाम',
    namePlaceholder: 'सुबह की ब्रीफिंग',
    promptLabel: 'प्रॉम्प्ट',
    promptPlaceholder: 'मेरे बिना पढ़े Slack थ्रेड्स का सारांश बनाएं और टॉप 5 मुझे ईमेल करें...',
    frequencyLabel: 'आवृत्ति',
    deliverLabel: 'यहाँ डिलीवर करें',
    deliverNeedsHomeChannel: 'पहले होम चैनल सेट करें',
    modelLabel: 'मॉडल',
    modelDefault: 'डिफ़ॉल्ट (ग्लोबल मॉडल)',
    customScheduleLabel: 'कस्टम शेड्यूल',
    customPlaceholder: '0 9 * * * या कार्यदिवसों में सुबह 9 बजे',
    customHint: 'क्रॉन एक्सप्रेशन, या "हर घंटे" या "कार्यदिवसों में सुबह 9 बजे" जैसे वाक्यांश।',
    optional: 'वैकल्पिक',
    promptRequired: 'प्रॉम्प्ट आवश्यक है।',
    promptScheduleRequired: 'प्रॉम्प्ट और शेड्यूल आवश्यक हैं।',
    scheduleRequired: 'शेड्यूल आवश्यक है।',
    scriptOnlyEditHint: 'स्क्रिप्ट-केवल जॉब (कोई AI प्रॉम्प्ट नहीं)। जॉब आईडी:',
    saveChanges: 'बदलाव सहेजें',
    createAction: 'क्रॉन बनाएँ',
    tabs: {
      jobs: 'जॉब',
      blueprints: 'ब्लूप्रिंट'
    },
    blueprints: {
      tab: 'ब्लूप्रिंट',
      startFrom: 'यहाँ से शुरू करें',
      custom: 'कस्टम',
      subtitle: 'तैयार ऑटोमेशन',
      dialogDesc: 'विवरण भरें और इसे शेड्यूल करें।',
      scheduleIt: 'इसे शेड्यूल करें',
      scheduling: 'शेड्यूल हो रहा है...',
      scheduled: 'ब्लूप्रिंट शेड्यूल हो गया',
      loading: 'ब्लूप्रिंट लोड हो रहे हैं...',
      failedLoad: 'ब्लूप्रिंट लोड करने में विफल',
      emptyTitle: 'कोई ब्लूप्रिंट उपलब्ध नहीं',
      emptyDesc: 'इस बैकएंड पर कोई ऑटोमेशन ब्लूप्रिंट उपलब्ध नहीं हैं।'
    },
    runOk: 'ठीक है',
    runFailed: 'विफल'
  },
  artifacts: {
    search: 'आर्टिफ़ैक्ट खोजें...',
    refresh: 'आर्टिफ़ैक्ट रीफ़्रेश करें',
    refreshing: 'आर्टिफ़ैक्ट रीफ़्रेश हो रहे हैं',
    indexing: 'हाल के सत्र आर्टिफ़ैक्ट इंडेक्स किए जा रहे हैं',
    tabAll: 'सभी',
    tabImages: 'छवियाँ',
    tabFiles: 'फ़ाइलें',
    tabLinks: 'कड़ियाँ',
    noArtifactsTitle: 'कोई आर्टिफ़ैक्ट नहीं मिला',
    noArtifactsDesc: 'सत्र जैसे-जैसे उन्हें बनाएँगे, जनरेट की गई छवियाँ और फ़ाइल आउटपुट यहाँ दिखाई देंगे।',
    failedLoad: 'आर्टिफ़ैक्ट लोड नहीं हो सके',
    openFailed: 'खोलना विफल रहा',
    itemsImage: 'छवियाँ',
    itemsLink: 'कड़ियाँ',
    itemsFile: 'फ़ाइलें',
    itemsGeneric: 'मदें',
    zero: '०',
    rangeOf: (start, end, total) => `${start}-${end} में से ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} पृष्ठ ${page} पर जाएँ`,
    colTitleLink: 'लिंक शीर्षक',
    colTitleFile: 'नाम',
    colTitleDefault: 'शीर्षक / नाम',
    colLocationLink: 'यूआरएल',
    colLocationFile: 'पथ',
    colLocationDefault: 'स्थान',
    colSession: 'सत्र',
    kindImage: 'छवि',
    kindFile: 'संचिका',
    kindLink: 'कड़ी',
    chat: 'चैट',
    copyUrl: 'URL कॉपी करें',
    copyPath: 'पथ कॉपी करें'
  },
  sidebar: {
    nav: {
      'new-session': 'नया सत्र',
      skills: 'क्षमताएँ',
      messaging: 'मैसेजिंग',
      artifacts: 'आर्टिफ़ैक्ट्स'
    },
    searchAria: 'सत्र खोजें',
    searchPlaceholder: 'सत्र खोजें…',
    clearSearch: 'खोज साफ़ करें',
    noMatch: query => `“${query}” से मेल खाने वाला कोई सत्र नहीं।`,
    results: 'परिणाम',
    pinned: 'पिन किए गए',
    sessions: 'सत्र',
    cronJobs: 'क्रॉन जॉब्स',
    groupAriaGrouped: 'सत्रों को एक ही सूची में दिखाएँ',
    groupAriaUngrouped: 'सत्रों को कार्यक्षेत्र के अनुसार समूहित करें',
    showProjects: 'प्रोजेक्ट दिखाएँ',
    showSessions: 'सत्र दिखाएँ',
    groupTitleGrouped: 'सत्रों को असमूहित करें',
    groupTitleUngrouped: 'कार्यक्षेत्र के अनुसार समूहित करें',
    allPinned: 'यहाँ सब कुछ पिन किया गया है। हाल के में दिखाने के लिए चैट अनपिन करें।',
    shiftClickHint: 'पिन करने के लिए चैट पर Shift-क्लिक करें',
    noWorkspace: 'कोई कार्यक्षेत्र नहीं',
    noProject: 'कोई प्रोजेक्ट नहीं',
    projectEmpty: 'अभी कोई सत्र नहीं',
    noSessions: 'अभी कोई सत्र नहीं',
    projects: {
      sectionLabel: 'प्रोजेक्ट',
      newButton: 'नया प्रोजेक्ट',
      createTitle: 'नई परियोजना',
      createDesc: 'कार्यक्षेत्र का नाम दें और एक या अधिक फ़ोल्डर जोड़ें।',
      renameTitle: 'परियोजना का नाम बदलें',
      addFolderTitle: 'फ़ोल्डर जोड़ें',
      namePlaceholder: 'उदा. स्कंकवर्क्स',
      foldersLabel: 'फ़ोल्डर',
      ideaLabel: 'विचार',
      ideaPlaceholder: 'यह परियोजना किस बारे में है? (IDEA.md में सहेजा जाता है)',
      ideaGenerate: 'विचार जनरेट करें',
      ideaGenerating: 'जनरेट हो रहा है…',
      ideaShuffle: 'टेम्पलेट शफल करें',
      noFolders: 'अभी कोई फ़ोल्डर नहीं जोड़ा गया।',
      addFolder: 'फ़ोल्डर जोड़ें',
      primaryBadge: 'प्राथमिक',
      removeFolder: 'हटाएँ',
      create: 'बनाएँ',
      menu: 'प्रोजेक्ट क्रियाएँ',
      menuRename: 'नाम बदलें',
      menuAppearance: 'दिखावट',
      noColor: 'कोई रंग नहीं',
      menuAddFolder: 'फ़ोल्डर जोड़ें',
      menuSetActive: 'सक्रिय करें',
      menuDelete: 'मिटाएँ',
      reveal: 'फ़ोल्डर में दिखाएँ',
      copyPath: 'पथ कॉपी करें',
      removeFromSidebar: 'साइडबार से छिपाएँ',
      createFailed: 'प्रोजेक्ट नहीं बना सके',
      staleBackend:
        'प्रोजेक्ट बनाने के लिए OpenAmer बैकएंड अपडेट करें — आपका बैकएंड इस डेस्कटॉप ऐप से पुराना है (सेटिंग्स → अपडेट्स → बैकएंड)।',
      deleteConfirm: 'यह सहेजा गया प्रोजेक्ट OpenAmer से हटाता है। फ़ाइलें, git रिपॉज़ और वर्कट्रीज़ अछूते रहते हैं।',
      startWork: 'नया वर्कट्री',
      newWorktreeTitle: 'नया वर्कट्री',
      newWorktreeDesc: 'इस वर्कट्री के लिए ब्रांच का नाम दें।',
      branchPlaceholder: 'उदा. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ब्रांच खोजें…',
      baseBranchNone: 'कोई शाखा नहीं मिली',
      startWorkFailed: 'वर्कट्री नहीं बना सके',
      convertBranch: 'शाखा कन्वर्ट करें…',
      convertBranchTitle: 'शाखा कन्वर्ट करें',
      convertBranchDesc: 'चेकआउट की गई शाखाएँ खोलें, या किसी उपलब्ध शाखा के लिए वर्कट्री बनाएँ।',
      convertBranchPlaceholder: 'शाखाएँ खोजें…',
      convertBranchInstead: 'मौजूदा शाखा कन्वर्ट करें',
      branchOpenExisting: 'खोलें',
      branchSwitchHome: 'होम पर स्विच करें',
      branchCreateWorktree: 'नई वर्कट्री',
      branchesLoading: 'शाखाएँ लोड हो रही हैं…',
      noBranches: 'कोई ब्रांच नहीं मिली',
      removeWorktree: 'वर्कट्री हटाएँ',
      removeWorktreeFailed: 'वर्कट्री हटाई नहीं जा सकी (बिना कमिट किए बदलाव?)',
      removeWorktreeConfirm:
        'इसे git से हटाएँ (वर्कट्री डायरेक्टरी मिटती है; ब्रांच रहती है), या बस साइडबार से लेन छिपाएँ और वर्कट्री को डिस्क पर रहने दें।',
      removeWorktreeDirty:
        'इस वर्कट्री में बिना कमिट किए बदलाव हैं। ज़बरदस्ती हटाएँ (वे बदलाव खो जाएँगे), या बस लेन छिपाएँ और इसे डिस्क पर रखें।',
      forceRemove: 'ज़बरदस्ती हटाएँ',
      enter: label => `खोलें ${label}`,
      reorder: label => `${label} का क्रम बदलें`,
      toggle: label => `${label} सत्र टॉगल करें`,
      back: 'सभी प्रोजेक्ट'
    },
    newSessionIn: label => `${label} में नया सत्र`,
    showMoreIn: (count, label) => `Show ${count} more in ${label}`,
    loading: 'लोड हो रहा है…',
    loadMore: 'और लोड करें',
    loadCount: step => `${step} और लोड करें`,
    row: {
      pin: 'पिन करें',
      unpin: 'पिन हटाएँ',
      copyId: 'ID कॉपी करें',
      export: 'एक्सपोर्ट करें',
      branchFrom: 'ब्रांच',
      rename: 'नाम बदलें',
      archive: 'संग्रह करें',
      newWindow: 'नई विंडो',
      hideTabBar: 'टैब बार छिपाएँ',
      openInNewTab: 'नए टैब में खोलें',
      openInSplit: 'स्प्लिट में खोलें',
      copyIdFailed: 'सत्र ID कॉपी नहीं हो सका',
      actionsFor: title => `${title} के लिए क्रियाएँ`,
      sessionActions: 'सत्र क्रियाएँ',
      sessionRunning: 'सत्र चल रहा है',
      needsInput: 'आपके इनपुट की ज़रूरत',
      waitingForAnswer: 'आपके उत्तर की प्रतीक्षा',
      finishedUnread: 'पूर्ण — अपठित',
      backgroundRunning: 'पृष्ठभूमि कार्य चल रहा है',
      handoffOrigin: platform => `${platform} से सौंपा गया`,
      ownedByProfile: profile => `प्रोफ़ाइल: ${profile}`,
      renamed: 'नाम बदला गया',
      renameFailed: 'नाम बदलना विफल',
      renameTitle: 'सत्र का नाम बदलें',
      renameDesc: 'इस चैट को यादगार शीर्षक दें। साफ़ करने के लिए खाली छोड़ें।',
      untitledPlaceholder: 'बिना शीर्षक सत्र',
      untitledChat: id => `चैट ${id}`,
      ageNow: 'अभी',
      ageDay: 'दि',
      ageHour: 'घं',
      ageMin: 'मी'
    },
    dateDivider: {
      today: 'आज पहले',
      yesterday: 'कल',
      thisWeek: 'इस सप्ताह पहले',
      lastWeek: 'पिछले सप्ताह',
      thisMonth: 'इस माह पहले'
    }
  },
  composer: {
    message: 'संदेश',
    wakingProfile: profile => `जागृत हो रहा है ${profile}…`,
    placeholderStarting: 'OpenAmer शुरू हो रहा है...',
    placeholderReconnecting: 'OpenAmer से फिर से जुड़ रहे हैं…',
    placeholderFollowUp: 'फ़ॉलो-अप भेजें',
    newSessionPlaceholders: [
      'हम क्या बना रहे हैं?',
      'OpenAmer को कार्य दें',
      'आपके मन में क्या है?',
      'अपनी आवश्यकता बताएं',
      'हम किस पर काम करें?',
      'कुछ भी पूछें',
      'लक्ष्य से शुरू करें'
    ],
    followUpPlaceholders: [
      'फ़ॉलो-अप भेजें',
      'अधिक संदर्भ जोड़ें',
      'अनुरोध निखारें',
      'आगे क्या?',
      'जारी रखें',
      'और आगे बढ़ाएँ',
      'समायोजित करें या जारी रखें'
    ],
    startVoice: 'वॉइस बातचीत शुरू करें',
    queueMessage: 'संदेश कतार में डालें',
    steer: 'मौजूदा रन को दिशा दें',
    stop: 'रोकें',
    send: 'भेजें',
    speaking: 'बोल रहे हैं',
    transcribing: 'प्रतिलेखन जारी है',
    thinking: 'सोच रहे हैं',
    muted: 'म्यूट है',
    listening: 'सुन रहे हैं',
    muteMic: 'माइक्रोफ़ोन म्यूट करें',
    unmuteMic: 'माइक्रोफ़ोन अनम्यूट करें',
    stopListening: 'सुनना बंद करें और भेजें',
    stopShort: 'रोकें',
    endConversation: 'वॉइस बातचीत समाप्त करें',
    endShort: 'समाप्त',
    stopDictation: 'डिक्टेशन रोकें',
    transcribingDictation: 'डिक्टेशन का प्रतिलेखन जारी है',
    voiceDictation: 'वॉइस डिक्टेशन',
    speakReplies: 'उत्तर पढ़कर सुनाएँ',
    stopSpeakingReplies: 'उत्तर ज़ोर से पढ़ना बंद करें',
    lookupLoading: 'खोज रहे हैं…',
    lookupNoMatches: 'कोई मेल नहीं।',
    lookupTry: 'कोशिश करें',
    lookupOr: 'या',
    commonCommands: 'सामान्य कमांड',
    hotkeys: 'कीबोर्ड शॉर्टकट',
    helpFooter: 'पूरा पैनल खोलता है · बैकस्पेस बंद करता है',
    commandDescs: {
      '/help': 'कमांड + शॉर्टकट की पूरी सूची',
      '/clear': 'नया सत्र शुरू करें',
      '/resume': 'पिछला सत्र फिर से शुरू करें',
      '/details': 'ट्रांसक्रिप्ट का विवरण स्तर नियंत्रित करें',
      '/copy': 'चयनित सामग्री या अंतिम सहायक संदेश कॉपी करें',
      '/quit': 'OpenAmer से बाहर निकलें'
    },
    hotkeyDescs: {
      'composer.mention': 'फ़ाइल, फ़ोल्डर, URL, Git का संदर्भ लें',
      'composer.slash': 'स्लैश कमांड पैलेट',
      'composer.help': 'यह त्वरित सहायता (बंद करने के लिए हटाएँ)',
      'composer.sendNewline': 'भेजें · नई पंक्ति के लिए Shift+Enter',
      'composer.sendQueued': 'कतार का अगला संदेश भेजें',
      'keybinds.openPanel': 'सभी कीबोर्ड शॉर्टकट',
      'composer.cancel': 'पॉपओवर बंद करें · रन रद्द करें',
      'composer.history': 'पॉपओवर / इतिहास चक्रित करें'
    },
    attachUrlTitle: 'URL अटैच करें',
    attachUrlDesc: 'OpenAmer पेज लाएगा और इसे इस टर्न के संदर्भ के रूप में शामिल करेगा।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'पूरा URL शामिल करें, जैसे ',
    attach: 'संलग्न करें',
    queued: count => `${count} कतार में`,
    queuedPaused: count => `${count} कतार में — रुका हुआ`,
    attachmentOnly: 'केवल अटैचमेंट वाला टर्न',
    emptyTurn: 'खाली टर्न',
    attachments: count => `${count} अटैचमेंट${count === 1 ? 'अनुलग्नक' : 'अनुलग्नक'}`,
    editingInComposer: 'कंपोज़र में संपादन',
    editingQueuedInComposer: 'कंपोज़र में कतार वाले टर्न का संपादन',
    queueEdit: 'संपादित करें',
    queueSendNext: 'अगला',
    queueSend: 'भेजें',
    queueDelete: 'हटाएँ',
    queueResume: 'जारी रखें',
    queueResumeTip: 'Stop द्वारा रोका गया — कतार वाले टर्न भेजना जारी रखें',
    queueStuckTitle: 'कतार वाला संदेश नहीं भेजा गया',
    queueStuckBody:
      'कतार वाला टर्न बार-बार भेजने में विफल रहा। वह अभी भी कतार में है — उसे दोबारा भेजने का प्रयास करें।',
    previewUnavailable: 'पूर्वावलोकन अनुपलब्ध',
    previewLabel: label => `पूर्वावलोकन ${label}`,
    couldNotPreview: label => `${label} का पूर्वावलोकन नहीं हो सका`,
    removeAttachment: label => `${label} हटाएँ`,
    dictating: 'डिक्टेशन हो रहा है',
    preparingAudio: 'ऑडियो तैयार हो रहा है',
    speakingResponse: 'उत्तर बोला जा रहा है',
    readingAloud: 'पढ़कर सुनाना',
    themeSuggestions: 'डेस्कटॉप थीम सुझाव',
    noMatchingThemes: 'कोई मेल खाती थीम नहीं.',
    themeTryPre: 'आज़माएँ ',
    themeTryPost: '।',
    attachLabel: 'अटैच करें',
    files: 'फ़ाइलें…',
    folder: 'फ़ोल्डर…',
    images: 'छवियाँ…',
    pasteImage: 'छवि पेस्ट करें',
    url: 'यूआरएल…',
    promptSnippets: 'प्रॉम्प्ट स्निपेट…',
    tipPre: 'टिप: फ़ाइलों को इनलाइन संदर्भित करने के लिए ',
    tipPost: ' टाइप करें.',
    snippetsTitle: 'प्रॉम्प्ट स्निपेट',
    snippetsDesc: 'कंपोज़र में डालने के लिए स्टार्टर प्रॉम्प्ट चुनें.',
    dropFiles: 'अटैच करने के लिए फ़ाइलें ड्रॉप करें',
    dropSession: 'इस चैट को लिंक करने के लिए ड्रॉप करें',
    snippets: {
      codeReview: {
        label: 'कोड समीक्षा',
        description: 'मौजूदा बदलाव में रिग्रेशन, छूटे एज केस और गुम टेस्ट के लिए ऑडिट करें.',
        text: 'कृपया इसे बग, रिग्रेशन और गुम टेस्ट के लिए समीक्षा करें.'
      },
      implementationPlan: {
        label: 'कार्यान्वयन योजना',
        description: 'कोड छूने से पहले एक दृष्टिकोण की रूपरेखा तैयार करें ताकि diff केंद्रित रहे।',
        text: 'कोड बदलने से पहले कृपया एक संक्षिप्त कार्यान्वयन योजना बनाएं।'
      },
      explainThis: {
        label: 'इसे समझाएं',
        description: 'बताएं कि चयनित कोड कैसे काम करता है और मुख्य फ़ाइलों का लिंक दें।',
        text: 'कृपया समझाएं कि यह कैसे काम करता है और मुझे मुख्य फ़ाइलों की ओर निर्देशित करें।'
      }
    },
    promptLab: {
      title: 'प्रॉम्प्ट लैब',
      description:
        'कंपोज़र के लिए शुरुआती प्रॉम्प्ट चुनें: उसे खोजें, विषय के अनुसार ब्राउज़ करें, या अपना खुद का सहेजें।',
      searchPlaceholder: 'प्रॉम्प्ट खोजें',
      saved: 'सहेजे गए प्रॉम्प्ट',
      savedEmpty: 'अभी तक कोई सहेजा गया प्रॉम्प्ट नहीं',
      topicsTitle: 'विषय',
      showLess: 'कम दिखाएँ',
      showMore: 'और दिखाएँ',
      filterAll: 'सभी',
      filterCore: 'OpenAmer',
      filterOwn: 'मेरे',
      empty: 'कोई प्रॉम्प्ट नहीं मिला',
      emptyHint: 'कोई दूसरा विषय चुनें या खोज साफ़ करें।',
      newPrompt: 'नया प्रॉम्प्ट',
      newPromptTitle: 'शीर्षक',
      newPromptBody: 'प्रॉम्प्ट टेक्स्ट [प्लेसहोल्डर सहित]',
      savePrompt: 'प्रॉम्प्ट सहेजें',
      cancelPrompt: 'रद्द करें',
      bookmark: 'प्रॉम्प्ट बुकमार्क करें',
      unsavePrompt: 'बुकमार्क हटाएँ',
      removePrompt: 'प्रॉम्प्ट हटाएँ',
      suggestedByCore: 'OpenAmer द्वारा सुझाया गया',
      createdByYou: 'आपके द्वारा बनाया गया',
      insertHint: 'प्रॉम्प्ट पर यह इसे कंपोज़र में डालता है',
      topics: {
        analyze: 'विश्लेषण',
        ask: 'पूछें',
        assist: 'सहायता',
        followUp: 'अनुवर्ती',
        code: 'कोड करें',
        create: 'बनाएँ',
        edit: 'संपादित करें',
        learn: 'सीखें',
        optimize: 'सुधारें',
        personalize: 'व्यक्तिगत बनाएं',
        prepare: 'तैयार करें',
        troubleshoot: 'समस्या निवारण'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'कृत्रिम बुद्धिमत्ता-सहायता प्राप्त विश्लेषण की तुलना मैनुअल विश्लेषण से [उद्देश्य] के लिए करें: ताकत, अंधेरे बिंदु, और कौन सा तरीका किस मामले में जीतता है।',
          title: 'AI और मैनुअल विश्लेषण की तुलना करें'
        },
        'compare-options': {
          body: 'उसी मानदंड के आधार पर [परियोजना] के लिए [विकल्प A] और [विकल्प B] के फायदे और नुकसान सूचीबद्ध करें, फिर एक का चयन करें और कारण बताएं।',
          title: 'विकल्प A और B का मूल्यांकन करें'
        },
        'compare-history': {
          body: '[परियोजनाओं या दृष्टिकोणों] के प्रदर्शन की तुलना [समय सीमा] में करें और अभी भी लागू होने वाले सबक निकालें।',
          title: 'पिछले प्रदर्शन की तुलना करें'
        },
        'summarize-differences': {
          body: '[उपयोग केस] के लिए [उपकरण 1] और [उपकरण 2] के बीच मुख्य अंतर को तालिका में संक्षेप करें: क्षमता, लागत, प्रयास, जोखिम।',
          title: 'उपकरण अंतर का सारांश दें'
        },
        'root-cause': {
          body: '[लक्षण] का विश्लेषण करें और मूल कारण को साइड इफेक्ट से अलग करें। प्रत्येक परिकल्पना के लिए वह जाँच बताएं जो उसे गलत साबित करेगी।',
          title: 'कारण को लक्षण से अलग करें'
        },
        'measure-claim': {
          body: 'मेरा दावा है [दावा]। उस सटीक माप को परिभाषित करें जो इसे सिद्ध या खारिज करेगा, फिर उसे चलाएँ और संख्या रिपोर्ट करें।',
          title: 'दावे को माप में बदलें'
        },
        'clarify-scope': {
          body: '[कार्य] को लागू करने से पहले, मुझसे पाँच प्रश्न पूछें जिनके उत्तर डिजाइन को सबसे अधिक बदलेंगे।',
          title: 'निर्माण से पहले स्पष्ट करें'
        },
        'challenge-assumptions': {
          body: 'इस योजना द्वारा [क्षेत्र] के बारे में की गई सभी धारणाओं को सूचीबद्ध करें। बताएं कि कौन सी सत्यापित हैं और कौन सी अनुमान हैं।',
          title: 'छिपी हुई धारणाओं को उजागर करें'
        },
        'whats-missing': {
          body: '[लक्ष्य] को पूरा कहने के लिए यहाँ क्या कमी है? साक्ष्य, परीक्षण, दस्तावेज़ और त्रुटि हैंडलिंग में अंतर को अलग-अलग बताएं।',
          title: 'अभी भी क्या कमी है'
        },
        'decision-record': {
          body: '[निर्णय] के लिए एक संक्षिप्त निर्णय रिकॉर्ड लिखें: संदर्भ, विचार किए गए विकल्प, चयन, परिणाम, और क्या इसे उलट देगा।',
          title: 'निर्णय रिकॉर्ड लिखें'
        },
        'second-opinion': {
          body: '[योजना या कोड] के एक संदेहास्पद समीक्षक के रूप में कार्य करें। आप कहां मानते हैं कि यह पहले टूटेगा, और इसके खिलाफ सबसे सस्ता सुरक्षा उपाय क्या है?',
          title: 'दूसरी राय प्राप्त करें'
        },
        'plan-my-day': {
          body: 'इस परियोजना में खुले कार्यों को प्रभाव के आधार पर क्रमबद्ध करें और आज मुझे करने के लिए तीन चीजें चुनें, प्रत्येक का कारण सहित।',
          title: 'मेरा दिन योजना बनाएं'
        },
        'summarize-thread': {
          body: 'इस बातचीत का सारांश दें: लिए गए निर्णय, खुले प्रश्न, और आगे क्या होगा। 150 शब्दों से कम रखें।',
          title: 'इस थ्रेड का सारांश दें'
        },
        'draft-reply': {
          body: '[संदेश] के लिए मेरी आवाज़ में एक संक्षिप्त, तथ्यात्मक, बिना भराव के उत्तर का मसौदा तैयार करें। वह एक चीज़ बताएं जो मुझे अभी भी उनसे चाहिए।',
          title: 'उत्तर का मसौदा तैयार करें'
        },
        checklist: {
          body: '[लक्ष्य] को एक क्रमबद्ध चेकलिस्ट में बदलें, जिसमें प्रत्येक आइटम के लिए सत्यापन चरण हो, ताकि बिना साक्ष्य के कुछ भी पूरा नहीं माना जा सके।',
          title: 'इसे चेकलिस्ट में बदलें'
        },
        'meeting-notes': {
          body: 'इन नोट्स को कार्य वस्तुओं में बदलें, जिनके मालिक और अगले कदम हों, फिर बताएं कि अभी भी क्या अनिर्णीत है।',
          title: 'नोट्स को कार्यों में बदलें'
        },
        'resume-work': {
          body: 'इस परियोजना की वर्तमान स्थिति पढ़ें और मुझे ठीक-ठीक बताएं कि हम कहाँ रुके, क्या सत्यापित है, और अगला एकमात्र कदम क्या है।',
          title: 'जहाँ हम रुके थे, वहाँ से जारी रखें'
        },
        'find-open-todos': {
          body: 'इस परियोजना में TODO, FIXME और अधूरी कोड पथ खोजें, फिर उन्हें जोखिम के आधार पर क्रमबद्ध करें यदि उन्हें अकेला छोड़ दिया जाए।',
          title: 'खुले अंत खोजें'
        },
        'recap-session': {
          body: '[विषय] पर अंतिम सत्र का सारांश दें: डिस्क पर क्या बदला, क्या केवल दावा किया गया, और क्या अभी भी प्रमाण की आवश्यकता है।',
          title: 'अंतिम सत्र का सारांश दें'
        },
        'catch-up-changes': {
          body: 'मुझे दिखाएँ कि इस रिपॉजिटरी में [तारीख या कमिट] के बाद क्या बदला और व्यवहार परिवर्तन को रिफैक्टरिंग और फॉर्मेटिंग से अलग करें।',
          title: 'परिवर्तनों से अपडेट हों'
        },
        'restore-context': {
          body: '[कार्य] के लिए रिपॉजिटरी और नोट्स से मेरा संदर्भ पुनर्निर्माण करें: यह क्या करता है, इसे कैसे परीक्षण किया जाता है, और यह आमतौर पर कहाँ टूटता है।',
          title: 'मेरा संदर्भ पुनर्स्थापित करें'
        },
        'code-review': {
          body: 'वर्तमान परिवर्तन की प्रतिगमन, छोड़े गए किनारे के मामलों और गायब परीक्षणों के लिए समीक्षा करें। गंभीरता के अनुसार निष्कर्ष रिपोर्ट करें, फ़ाइल और पंक्ति सहित।',
          title: 'कोड समीक्षा'
        },
        'implementation-plan': {
          body: 'कोड को छूने से पहले एक संक्षिप्त कार्यान्वयन योजना लिखें: फ़ाइलें, परिवर्तनों का क्रम, जोखिम, और प्रत्येक चरण कैसे सत्यापित किया जाएगा।',
          title: 'कार्यान्वयन योजना'
        },
        'explain-this': {
          body: 'बताएँ कि यह कैसे काम करता है और मुझे प्रमुख फ़ाइलों की ओर इशारा करें: एंट्री पॉइंट, डेटा प्रवाह, और गैर-आम भाग।',
          title: 'इस कोड को समझाएँ'
        },
        'write-tests': {
          body: 'इस परिवर्तन के लिए आवश्यक परीक्षण लिखें, जिसमें एक ऐसा परीक्षण भी शामिल हो जो सुधार से पहले विफल हो। उन्हें चलाएँ और आउटपुट दिखाएँ।',
          title: 'छूटे हुए परीक्षण लिखें'
        },
        'find-bug': {
          body: 'पता लगाएँ कि [लक्षण] क्यों होता है। एक बार में एक परिकल्पना बनाएँ, मापन से उसे सिद्ध या खारिज करें, और तभी कोड बदलें।',
          title: 'बग खोजें'
        },
        'tighten-diff': {
          body: 'इस बदलाव को समस्या हल करने वाले सबसे छोटे डिफ तक घटाएँ। बताएँ कि आप क्या छोड़ देंगे और क्यों।',
          title: 'डिफ छोटा रखें'
        },
        'scaffold-feature': {
          body: '[फ़ीचर] का शुरू से अंत तक ढाँचा बनाएँ: डेटा मॉडल, प्रवेश बिंदु, परीक्षण और दस्तावेज़। आप जो भी फ़ाइल बनाएँ, उसका नाम बताएँ।',
          title: 'फ़ीचर का ढाँचा बनाएँ'
        },
        'write-readme': {
          body: 'इस परियोजना के लिए रीडमी लिखें: यह क्या करती है, इसे कैसे चलाएँ, यह काम करती है यह कैसे जाँचें, और ज्ञात सीमाएँ।',
          title: 'रीडमी लिखें'
        },
        'api-endpoint': {
          body: '[संसाधन] के लिए एंडपॉइंट जोड़ें: मार्ग, सत्यापन, त्रुटि मामले और हर मामले के लिए एक परीक्षण। मौजूदा प्रारूपों का पालन करें।',
          title: 'एंडपॉइंट जोड़ें'
        },
        'ui-component': {
          body: '[घटक] को मौजूदा आधारभूत तत्वों से बनाएँ: लोडिंग, खाली, त्रुटि और पूर्ण के लिए स्थितियाँ, साथ ही कीबोर्ड पहुँच।',
          title: 'UI कॉम्पोनेंट बनाएँ'
        },
        'sample-data': {
          body: '[इकाई] के लिए यथार्थवादी नमूना डेटा बनाएँ: 20 पंक्तियाँ जो वे सीमांत केस उजागर करें जिन्हें UI को संभालना ही होगा।',
          title: 'नमूना डेटा बनाएँ'
        },
        'rename-across': {
          body: '[पुराना नाम] को [नया नाम] में हर जगह बदलें जहाँ वह उपयोग होता है, टेस्ट, दस्तावेज़ और कॉन्फ़िग सहित। संपादन से पहले सूची दिखाएँ।',
          title: 'पूरे कोडबेस में नाम बदलें'
        },
        'extract-function': {
          body: '[ब्लॉक] को टेस्ट सहित नामित फ़ंक्शन में निकालें। व्यवहार समान रखें और बताएँ कि नाम सही क्यों है।',
          title: 'फ़ंक्शन निकालें'
        },
        'migrate-api': {
          body: '[कॉल साइट] को [नया API] पर माइग्रेट करें। हर व्यवहार अंतर सूचीबद्ध करें और हर एक को टेस्ट से कवर करें।',
          title: 'नए API पर माइग्रेट करें'
        },
        'update-deps': {
          body: '[निर्भरता] को नवीनतम संगत संस्करण में अपडेट करें, जाँचें चलाएँ, और रिपोर्ट करें कि क्या टूटा और किस डिफ़ ने उसे ठीक किया।',
          title: 'निर्भरताएँ अपडेट करें'
        },
        'format-pass': {
          body: '[पथ] पर फ़ॉर्मेटर को अलग कमिट के रूप में चलाएँ ताकि अगला असली बदलाव पढ़ने योग्य हो। सिद्ध करें कि डिफ़ केवल फ़ॉर्मेटिंग है।',
          title: 'केवल फ़ॉर्मेटर पास'
        },
        'tour-codebase': {
          body: 'इस कोडबेस की पठन यात्रा दें: इसे सबसे अच्छी तरह समझाने वाली पाँच फ़ाइलें, सही क्रम में, हर एक के लिए एक वाक्य।',
          title: 'कोडबेस का दौरा करें'
        },
        'teach-concept': {
          body: 'मुझे [अवधारणा] सिखाएँ; [संबंधित चीज़] के बारे में जो मैं पहले से जानता हूँ उससे शुरू करें, एक हल किया हुआ उदाहरण और एक जाल देकर।',
          title: 'मुझे अवधारणा सिखाएँ'
        },
        'trace-dataflow': {
          body: '[मान] का पता लगाएँ: सिस्टम में इसके प्रवेश से लेकर इसके संग्रहण और रेंडर होने तक। हर चरण को फ़ाइल और फ़ंक्शन के नाम से बताएँ।',
          title: 'डेटा प्रवाह का पता लगाएँ'
        },
        'quiz-me': {
          body: '[विषय] पर मेरा पाँच प्रश्नों की क्विज़ लें, जो क्रमशः कठिन हों; फिर जो मैं चूकूँ उन्हें समझाएँ।',
          title: 'मेरा क्विज़ लें'
        },
        'reading-list': {
          body: 'मुझे [विषय] पर एक छोटी पठन सूची दें: पहले प्राथमिक स्रोत, और हर एक के लिए बताएँ कि वह क्या उत्तर देता है और क्या नहीं।',
          title: 'पठन सूची संकलित करें'
        },
        'profile-hotpath': {
          body: '[पथ या फ़ंक्शन] को प्रोफ़ाइल करें और शीर्ष तीन लागतें संख्याओं के साथ बताएँ। माप दोहराए जाने तक कुछ न बदलें।',
          title: 'हॉट पाथ प्रोफ़ाइल करें'
        },
        'reduce-tokens': {
          body: '[प्रॉम्प्ट या अनुरोध] की टोकन लागत आधी करें, उत्तर बदलने वाले हिस्से बिना खोए। पहले और बाद दिखाएँ।',
          title: 'टोकन लागत घटाएँ'
        },
        'cache-plan': {
          body: '[कॉल] के लिए कैश डिज़ाइन करें: कुंजी, अमान्यकरण, बासीपन जोखिम और वह परीक्षण जो साबित करे कि बासी रीड नहीं हो सकती।',
          title: 'कैश जोड़ें'
        },
        'query-tuning': {
          body: '[क्वेरी] तेज़ करें और योजना पहले और बाद दिखाएँ। यदि योजना न बदले, तो बता दें और रुक जाएँ।',
          title: 'क्वेरी ट्यून करें'
        },
        'bundle-size': {
          body: 'बताएँ कि [बंडल] [आकार] क्यों बढ़ा और व्यवहार बदले बिना उसे हटाएँ। आकार का अंतर साबित करें।',
          title: 'बंडल छोटा करें'
        },
        'set-tone': {
          body: 'अब से [लहजा, जैसे सीधा और संक्षिप्त] में उत्तर दें। कोड और कमिट अंग्रेज़ी में रखें।',
          title: 'लहजा सेट करें'
        },
        'set-format': {
          body: 'पहले परिणाम के साथ उत्तर दें, फिर अधिकतम तीन सहायक पंक्तियाँ। कोई प्रस्तावना नहीं, अंत में कोई सारांश नहीं।',
          title: 'उत्तर का प्रारूप सेट करें'
        },
        'define-boundaries': {
          body: 'इस प्रोजेक्ट के लिए ये नियम याद रखें: हमेशा [यह करें], कभी [वह न करें]। इन्हें बिना दोबारा पूछे लागू करें।',
          title: 'करें और न करें परिभाषित करें'
        },
        'remember-context': {
          body: 'इसे स्थायी संदर्भ के रूप में संग्रहीत करें: [तथ्य]। भविष्य के सत्रों में बिना पूछे इसका उपयोग करें।',
          title: 'यह संदर्भ याद रखें'
        },
        'explain-my-style': {
          body: 'मेरे पिछले संदेश पढ़ें और मेरी कार्यशैली पाँच बिंदुओं में बताएँ, फिर बताएँ कि उसके अनुकूल होने के लिए आपको क्या बदलना चाहिए।',
          title: 'मेरी शैली पढ़ें'
        },
        'release-checklist': {
          body: '[संस्करण] के लिए रिलीज़ चेकलिस्ट लिखें: क्या सत्यापित है, क्या शिप होता है, क्या घोषित होता है, और रोलबैक ट्रिगर क्या है।',
          title: 'रिलीज़ चेकलिस्ट'
        },
        'migration-plan': {
          body: '[परिवर्तन] के लिए माइग्रेशन योजना लिखें: चरणों का क्रम, क्या दो बार सुरक्षित रूप से चलता है, और प्रत्येक चरण को कैसे सत्यापित करें।',
          title: 'माइग्रेशन योजना'
        },
        'test-plan': {
          body: '[सुविधा] के लिए परीक्षण योजना लिखें: महत्वपूर्ण मामले, प्रत्येक के लिए एक परीक्षण, और आप पहले कौन सा लिखेंगे।',
          title: 'परीक्षण योजना'
        },
        'risk-register': {
          body: '[plan] के जोखिमों की सूची बनाएँ: संभावना, प्रभाव और हर एक के लिए सबसे सस्ता शुरुआती संकेत।',
          title: 'जोखिम रजिस्टर'
        },
        'rollback-plan': {
          body: '[change] के लिए रोलबैक योजना लिखें: वापसी के सटीक चरण, कौन-सा डेटा सुरक्षित रखना है, और रोलबैक काम करने का प्रमाण कैसे दें।',
          title: 'रोलबैक योजना'
        },
        'debug-repro': {
          body: '[bug] का सबसे छोटा पुनरुत्पादन बनाएँ और उसे विफल दिखाएँ। पुनरुत्पादन विश्वसनीय होने से पहले कोई सुधार नहीं।',
          title: 'पुनरुत्पादन बनाएँ'
        },
        'read-stacktrace': {
          body: 'यह स्टैक ट्रेस पढ़ें, हमारा पहला फ़्रेम बताएँ, और कहें कि उस बिंदु पर कोड किस स्थिति में था।',
          title: 'स्टैक ट्रेस पढ़ें'
        },
        'flaky-test': {
          body: 'पता करें कि [test] अस्थिर क्यों है: समय, साझा स्थिति या वातावरण? प्रमाण दें, फिर कारण ठीक करें।',
          title: 'अस्थिर टेस्ट संभालें'
        },
        'env-diff': {
          body: 'जहाँ [thing] काम करता है और जहाँ विफल होता है, उन वातावरणों की तुलना करें: संस्करण, पथ, एनवायरनमेंट वेरिएबल, अनुमतियाँ।',
          title: 'वातावरणों की तुलना करें'
        },
        'recover-state': {
          body: 'यह स्थिति टूटी हुई है: [symptom]। निर्धारित करें कि क्या अभी भी सही है, उसका बैकअप लें, फिर एक बार में एक सत्यापन-योग्य चरण से मरम्मत करें।',
          title: 'टूटी स्थिति को पुनर्प्राप्त करें'
        }
      }
    }
  },
  statusStack: {
    agents: 'एजेंट्स',
    background: count => `${count} बैकग्राउंड`,
    subagents: count => `${count} सबएजेंट${count === 1 ? 'उपएजेंट' : 'उपएजेंट'}`,
    todos: (done, total) => `कार्य ${done}/${total}`,
    running: 'चल रहा है',
    stop: 'रोकें',
    dismiss: 'खारिज करें',
    exit: code => `बाहर निकलें ${code}`,
    coding: {
      title: 'वर्किंग ट्री',
      noBranch: 'कोई ब्रांच नहीं',
      detached: 'डिटैच्ड',
      clean: 'क्लीन',
      changed: count => `${count} बदला गया`,
      ahead: count => `${count} आगे`,
      behind: count => `${count} पीछे`,
      review: 'समीक्षा',
      close: 'बंद करें',
      openChanges: 'परिवर्तन खोलें',
      openFile: 'फ़ाइल खोलें',
      stage: 'स्टेज',
      unstage: 'अनस्टेज करें',
      stageAll: 'सभी स्टेज करें',
      viewAsTree: 'ट्री के रूप में देखें',
      viewAsList: 'सूची के रूप में देखें',
      revert: 'वापस लाएँ',
      revertAll: 'सभी वापस लाएँ',
      revertConfirm: 'इस फ़ाइल के बदलाव छोड़कर इसे कमिट किए गए स्टेट में वापस लाएँ? इसे पूर्ववत नहीं किया जा सकता।',
      revertAllConfirm: 'सभी बदलाव छोड़कर फ़ाइलों को कमिट किए गए स्टेट में वापस लाएँ? इसे पूर्ववत नहीं किया जा सकता।',
      staged: 'स्टेज किया गया',
      noChanges: 'कोई बदलाव नहीं',
      notRepo: 'git रिपॉज़िटरी नहीं है',
      noDiff: 'दिखाने के लिए कोई diff नहीं',
      scopeUncommitted: 'अकमिट',
      scopeBranch: 'ब्रांच',
      scopeLastTurn: 'पिछला टर्न',
      commit: 'कमिट',
      commitAndPush: 'कमिट करें और पुश करें',
      commitPlaceholder: 'संदेश (कमिट के लिए ⌘↵)',
      generateCommitMessage: 'कमिट संदेश जनरेट करें',
      stopGenerating: 'जनरेट करना रोकें',
      createPr: 'PR बनाएँ',
      openPr: 'PR खोलें',
      ghMissing: 'PR खोलने के लिए GitHub CLI (gh) इंस्टॉल करें और साइन इन करें',
      agentShip: 'OpenAmer से PR खोलने को कहें',
      agentShipPrompt:
        'मौजूदा बदलावों की समीक्षा करें, स्पष्ट कन्वेंशनल कमिट संदेश के साथ उन्हें कमिट करें, ब्रांच पुश करें और पुल रिक्वेस्ट खोलें।',
      newBranch: 'नई ब्रांच',
      branchOffFrom: base => `${base} से नई ब्रांच`,
      switchTo: branch => `${branch} पर स्विच करें`,
      switchFailed: branch => `${branch} पर स्विच नहीं हो सका`,
      worktrees: 'वर्कट्रीज़'
    }
  },
  updates: {
    stages: {
      idle: 'तैयारी हो रही है…',
      prepare: 'तैयारी हो रही है…',
      fetch: 'डाउनलोड हो रहा है…',
      pull: 'बस थोड़ा और…',
      pydeps: 'पूरा हो रहा है…',
      update: 'OpenAmer अपडेट हो रहा है…',
      rebuild: 'डेस्कटॉप ऐप फिर से बनाया जा रहा है…',
      restart: 'OpenAmer को फिर से शुरू किया जा रहा है…',
      done: 'अपडेट पूरा हुआ',
      manual: 'अपने टर्मिनल से अपडेट करें',
      guiSkew: 'डेस्कटॉप ऐप अपडेट करें',
      error: 'अपडेट रोका गया'
    },
    checking: 'अपडेट खोजे जा रहे हैं…',
    checkFailedTitle: 'अपडेट की जाँच नहीं हो सकी',
    tryAgain: 'फिर से कोशिश करें',
    notAvailableTitle: 'अपडेट उपलब्ध नहीं है',
    unsupportedMessage: 'OpenAmer का यह संस्करण ऐप के अंदर से खुद को अपडेट नहीं कर सकता।',
    connectionRetry: 'अपना कनेक्शन जाँचें और फिर से कोशिश करें।',
    latestBody: 'आप नवीनतम संस्करण चला रहे हैं।',
    latestBodyBackend: 'बैकएंड नवीनतम संस्करण पर चल रहा है।',
    allSetTitle: 'सब तैयार है',
    availableTitle: 'नया अपडेट उपलब्ध है',
    availableBody: 'OpenAmer का नया संस्करण इंस्टॉल के लिए तैयार है।',
    availableTitleBackend: 'बैकएंड अपडेट उपलब्ध है',
    availableBodyBackend: 'कनेक्टेड OpenAmer बैकएंड का नया संस्करण इंस्टॉल करने के लिए तैयार है।',
    availableBodyNoChangelog: 'नया संस्करण तैयार है। इस इंस्टॉल प्रकार के लिए रिलीज़ नोट्स उपलब्ध नहीं हैं।',
    updateNow: 'अभी अपडेट करें',
    maybeLater: 'बाद में',
    moreChanges: count => `+ ${count} और बदलाव${count === 1 ? 'परिवर्तन' : 'परिवर्तन'} शामिल।`,
    manualTitle: 'अपने टर्मिनल से अपडेट करें',
    manualBody:
      'आपने OpenAmer को कमांड लाइन से इंस्टॉल किया है, इसलिए अपडेट भी वहीं चलेंगे। इसे अपने टर्मिनल में पेस्ट करें:',
    manualPickedUp: 'OpenAmer अगली बार लॉन्च होने पर नया संस्करण ले लेगा।',
    guiSkewTitle: 'डेस्कटॉप ऐप अपडेट करें',
    guiSkewBody:
      'बैकएंड अपडेट हो गया, लेकिन यह डेस्कटॉप ऐप पैकेज नहीं बदला। मिलान के लिए OpenAmer डेस्कटॉप ऐप (अपना AppImage / .deb / .rpm) अपडेट या रीइंस्टॉल करें।',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    done: 'हो गया',
    applyingBody:
      'OpenAmer अपडेटर अपनी अलग विंडो में काम संभाल लेगा और पूरा होने पर OpenAmer को अपने आप फिर खोल देगा। अपडेट के दौरान कृपया OpenAmer को खुद से फिर न खोलें।',
    applyingBodyBackend:
      'रिमोट बैकएंड अपडेट लागू कर रहा है और फिर रीस्टार्ट होगा। वापस आने पर OpenAmer अपने आप फिर कनेक्ट हो जाएगा।',
    applyingClose: 'अपडेट चलने के दौरान यह विंडो बंद हो जाएगी, फिर OpenAmer अपने आप फिर खुल जाएगा।',
    errorTitle: 'अपडेट पूरा नहीं हुआ',
    errorBody: 'कोई चिंता नहीं — कुछ भी नहीं खोया। आप अभी फिर कोशिश कर सकते हैं।',
    notNow: 'अभी नहीं',
    applyStatus: {
      preparing: 'बैकएंड अपडेट हो रहा है…',
      pulling: 'बैकएंड अपडेट हो रहा है…',
      restarting: 'अपडेट लोड करने के लिए बैकएंड रीस्टार्ट हो रहा है…',
      notAvailable: 'इस बैकएंड के लिए अपडेट उपलब्ध नहीं है।',
      failed: 'बैकएंड अपडेट विफल रहा।',
      noReturn: 'बैकएंड फिर से ऑनलाइन नहीं आया। हो सकता है अपडेट पूरा न हुआ हो — बैकएंड होस्ट जाँचें।'
    },
    appErrors: {
      updateLocked:
        'अपडेट रद्द: OpenAmer की कोई दूसरी विंडो या openamer चलाने वाला टर्मिनल इस इंस्टॉल को रोके हुए है। उसे बंद करें और फिर से कोशिश करें।',
      updateFailed: 'अपडेट पूरा नहीं हुआ। घबराएँ नहीं — कुछ भी खोया नहीं। अब फिर से कोशिश कर सकते हैं।'
    }
  },
  install: {
    stageStates: {
      pending: 'लंबित',
      running: 'इंस्टॉल हो रहा है',
      succeeded: 'पूर्ण',
      skipped: 'छोड़ा गया',
      failed: 'विफल'
    },
    oneTimeTitle: 'OpenAmer को एक बार इंस्टॉल करना आवश्यक है',
    unsupportedDesc: platform =>
      `${platform} पर अभी स्वचालित पहली-लॉन्च इंस्टॉल उपलब्ध नहीं है। टर्मिनल खोलें और नीचे दिया गया कमांड चलाएँ, फिर इस ऐप को फिर से लॉन्च करें। आगे के लॉन्च में यह चरण छोड़ दिया जाएगा।`,
    installCommand: 'इंस्टॉल कमांड',
    copyCommand: 'कमांड कॉपी करें',
    viewDocs: 'इंस्टॉल दस्तावेज़ देखें',
    installTo: 'यहाँ इंस्टॉल होगा',
    retryAfterRun: 'मैंने इसे चला दिया है -- फिर प्रयास करें',
    setupChoiceTitle: 'OpenAmer Desktop सेट करें',
    setupChoiceDesc:
      'इस ऐप को अपने पहले से चल रहे OpenAmer गेटवे से जोड़ें, या OpenAmer को इस कंप्यूटर पर स्थानीय रूप से इंस्टॉल करें।',
    connectExistingTitle: 'मौजूदा OpenAmer से कनेक्ट करें',
    connectExistingShort: 'मौजूदा से कनेक्ट करें',
    connectExistingDesc:
      'सेशन टोकन या ब्राउज़र साइन-इन के साथ रिमोट बैकएंड उपयोग करें। कोई स्थानीय इंस्टॉल शुरू नहीं होगा।',
    installLocalTitle: 'OpenAmer को स्थानीय रूप से इंस्टॉल करें',
    installLocalDesc: 'OpenAmer डाउनलोड करें, इसका Python वातावरण बनाएँ, और इस कंप्यूटर पर बैकएंड चलाएँ।',
    localStartUnavailable: 'स्थानीय इंस्टॉल शुरू नहीं हो सका। OpenAmer Desktop को फिर से शुरू करें और फिर प्रयास करें।',
    remoteSetupTitle: 'मौजूदा OpenAmer से कनेक्ट करें',
    remoteSetupDesc: 'अपना गेटवे URL दर्ज करें। OpenAmer डेस्कटॉप पता लगाएगा कि टोकन चाहिए या ब्राउज़र साइन-इन।',
    remoteUrlTitle: 'गेटवे URL',
    remoteUrlDesc: 'OpenAmer गेटवे का बेस URL उपयोग करें, रिमोट होने पर https:// सहित।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'गेटवे प्रमाणीकरण का पता लगाया जा रहा है...',
    probeError: 'उस OpenAmer गेटवे तक नहीं पहुँचा जा सका।',
    identityProvider: 'आपका पहचान प्रदाता',
    authTitle: 'प्रमाणीकरण',
    authNeedsOauth: provider => `इस गेटवे को जाँचने से पहले ${provider} से साइन इन करें।`,
    authSignedIn: 'ब्राउज़र साइन-इन पूरा हुआ।',
    connected: 'कनेक्टेड',
    signIn: 'साइन इन करें',
    signInWith: provider => `${provider} से साइन इन करें`,
    enterUrlFirst: 'पहले गेटवे URL दर्ज करें।',
    signInIncomplete: 'प्रमाणीकरण पूरा होने से पहले साइन-इन विंडो बंद हो गई।',
    tokenTitle: 'सेशन टोकन',
    tokenDesc: 'रिमोट गेटवे .env फ़ाइल से सेशन टोकन पेस्ट करें।',
    pasteSessionToken: 'सेशन टोकन पेस्ट करें',
    incompleteSignInTest: 'इस OAuth-संरक्षित गेटवे को जाँचने से पहले साइन इन करें।',
    incompleteTokenTest: 'इस गेटवे को टेस्ट करने से पहले सेशन टोकन दर्ज करें।',
    testConnection: 'कनेक्शन टेस्ट करें',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} से कनेक्टेड है।`,
    applyRemote: 'लागू करें और फिर से कनेक्ट करें',
    backToSetup: 'वापस',
    failedTitle: 'इंस्टॉलेशन विफल',
    settingUpTitle: 'OpenAmer एजेंट सेट हो रहा है',
    finishingTitle: 'समाप्त किया जा रहा है',
    failedDesc:
      'इंस्टॉल का एक चरण विफल हुआ। Windows पर ऐसा तब हो सकता है जब कोई अन्य OpenAmer CLI या डेस्कटॉप इंस्टेंस चल रहा हो। चल रहे सभी OpenAmer इंस्टेंस रोकें, फिर पुनः प्रयास करें। पूरा ट्रांसक्रिप्ट देखने के लिए नीचे दिए विवरण या डेस्कटॉप लॉग जाँचें।',
    activeDesc:
      'यह एक बार का सेटअप है। OpenAmer इंस्टॉलर निर्भरताएँ डाउनलोड कर रहा है और आपकी मशीन कॉन्फ़िगर कर रहा है। आगे के लॉन्च में यह चरण छोड़ दिया जाएगा।',
    progress: (completed, total) => `${completed} में से ${total} चरण पूर्ण`,
    currentStage: stage => ` -- अब: ${stage}`,
    fetchingManifest: 'इंस्टॉलर मैनिफ़ेस्ट लाया जा रहा है...',
    error: 'त्रुटि',
    hideOutput: 'इंस्टॉलर आउटपुट छिपाएँ',
    showOutput: 'इंस्टॉलर आउटपुट दिखाएँ',
    lines: count => `${count} पंक्ति${count === 1 ? 'पंक्ति' : 'पंक्तियाँ'}`,
    noOutput: 'अभी कोई आउटपुट नहीं।',
    cancelling: 'रद्द किया जा रहा है...',
    cancelInstall: 'इंस्टॉल रद्द करें',
    transcriptSaved: 'पूरा ट्रांसक्रिप्ट यहाँ सहेजा गया:',
    copiedOutput: 'कॉपी हो गया!',
    copyOutput: 'आउटपुट कॉपी करें',
    reloadRetry: 'रीलोड करें और फिर कोशिश करें'
  },
  onboarding: {
    headerTitle: 'आइए OpenAmer Agent सेटअप करें',
    headerDesc: 'चैट शुरू करने के लिए मॉडल प्रदाता कनेक्ट करें। अधिकांश विकल्प एक क्लिक में हैं।',
    preparingInstall: 'OpenAmer इंस्टॉल पूरा कर रहा है। पहली बार आमतौर पर एक मिनट से कम समय लगता है।',
    starting: 'OpenAmer शुरू हो रहा है…',
    lookingUpProviders: 'प्रदाता खोजे जा रहे हैं...',
    collapse: 'संकुचित करें',
    otherProviders: 'अन्य प्रदाता',
    haveApiKey: 'मेरे पास API कुंजी है',
    chooseLater: 'मैं बाद में प्रदाता चुनूंगा',
    recommended: 'अनुशंसित',
    connected: 'कनेक्टेड',
    featuredPitch: 'एक सदस्यता, 300+ अग्रणी मॉडल — OpenAmer चलाने का अनुशंसित तरीका',
    fireworksPitch: 'सीधा मॉडल API — Fireworks द्वारा होस्ट किए गए अग्रणी मॉडल',
    openRouterPitch: 'एक कुंजी, सैकड़ों मॉडल — मजबूत डिफ़ॉल्ट',
    apiKeyOptions: {
      fireworks: {
        short: 'सीधा मॉडल API',
        description: 'Fireworks AI द्वारा होस्ट किए गए मॉडलों तक सीधी पहुंच।'
      },
      openrouter: {
        short: 'एक कुंजी, कई मॉडल',
        description: 'एक ही कुंजी के पीछे सैकड़ों मॉडल होस्ट करता है। नए इंस्टॉल के लिए अच्छा डिफ़ॉल्ट।'
      },
      openai: {
        short: 'GPT-श्रेणी के मॉडल',
        description: 'OpenAI मॉडलों तक सीधी पहुँच।'
      },
      gemini: {
        short: 'Gemini मॉडल',
        description: 'Google Gemini मॉडलों तक सीधी पहुँच।'
      },
      xai: {
        short: 'Grok मॉडल',
        description: 'xAI Grok मॉडलों तक सीधी पहुँच।'
      },
      local: {
        short: 'स्व-होस्टेड',
        description:
          'OpenAmer को स्थानीय या स्व-होस्टेड OpenAI-संगत एंडपॉइंट (vLLM, llama.cpp, Ollama, आदि) पर इंगित करें।'
      }
    },
    backToSignIn: 'साइन इन पर वापस जाएँ',
    getKey: 'कुंजी प्राप्त करें',
    replaceCurrent: 'मौजूदा मान बदलें',
    pasteApiKey: 'API कुंजी पेस्ट करें',
    localApiKeyPlaceholder: 'API कुंजी (वैकल्पिक — केवल यदि आपके एंडपॉइंट को इसकी आवश्यकता हो)',
    couldNotSave: 'क्रेडेंशियल सहेजा नहीं जा सका।',
    connecting: 'कनेक्ट हो रहा है',
    update: 'अपडेट करें',
    flowSubtitles: {
      pkce: 'साइन इन करने के लिए आपका ब्राउज़र खोलता है, फिर यहाँ जारी रहता है',
      device_code: 'आपके ब्राउज़र में सत्यापन पृष्ठ खोलता है — OpenAmer स्वतः कनेक्ट हो जाता है',
      external: 'अपने टर्मिनल में एक बार साइन इन करें, फिर चैट पर वापस आएँ'
    },
    startingSignIn: provider => `${provider} के लिए साइन-इन शुरू हो रहा है...`,
    verifyingCode: provider => `${provider} के साथ आपका कोड सत्यापित किया जा रहा है...`,
    connectedProvider: provider => `${provider} कनेक्ट हो गया`,
    connectedPicking: provider => `${provider} कनेक्ट हो गया। डिफ़ॉल्ट मॉडल चुना जा रहा है...`,
    signInFailed: 'साइन-इन विफल रहा। फिर से प्रयास करें।',
    pickDifferentProvider: 'कोई दूसरा प्रदाता चुनें',
    signInWith: provider => `${provider} के साथ साइन इन करें`,
    openedBrowser: provider => `हमने आपके ब्राउज़र में ${provider} खोला है।`,
    authorizeThere: 'वहाँ OpenAmer को अधिकृत करें।',
    copyAuthCode: 'प्राधिकरण कोड कॉपी करें और नीचे पेस्ट करें।',
    pasteAuthCode: 'प्राधिकरण कोड पेस्ट करें',
    reopenAuthPage: 'प्राधिकरण पृष्ठ फिर से खोलें',
    autoBrowser: provider =>
      `हमने आपके ब्राउज़र में ${provider} खोला है। वहाँ OpenAmer को अधिकृत करें और आप स्वचालित रूप से कनेक्ट हो जाएँगे — कुछ भी कॉपी या पेस्ट करने की आवश्यकता नहीं।`,
    reopenSignInPage: 'साइन-इन पृष्ठ फिर से खोलें',
    waitingAuthorize: 'आपके अधिकृत करने की प्रतीक्षा की जा रही है...',
    externalPending: provider =>
      `${provider} अपने स्वयं के CLI के माध्यम से साइन इन करता है। टर्मिनल में यह कमांड चलाएँ, फिर वापस आएँ और "मैंने साइन इन कर लिया है" चुनें:`,
    signedIn: 'मैंने साइन इन कर लिया है',
    deviceCodeOpened: provider => `हमने आपके ब्राउज़र में ${provider} खोला है। वहाँ यह कोड दर्ज करें:`,
    reopenVerification: 'सत्यापन पृष्ठ फिर से खोलें',
    copy: 'कॉपी करें',
    defaultModel: 'डिफ़ॉल्ट मॉडल',
    freeTier: 'मुफ़्त टियर',
    pro: 'प्रो',
    free: 'मुफ़्त',
    price: (input, output) => `${input} इनपुट / ${output} आउटपुट प्रति Mtok`,
    change: 'बदलें',
    startChatting: 'शुरू करें',
    docs: provider => `${provider} दस्तावेज़`
  },
  modelPicker: {
    title: 'मॉडल बदलें',
    current: 'वर्तमान:',
    unknown: '(अज्ञात)',
    search: 'प्रदाता और मॉडल फ़िल्टर करें...',
    noModels: 'कोई मॉडल नहीं मिला।',
    addProvider: 'प्रदाता जोड़ें',
    loadFailed: 'मॉडल लोड नहीं हो सके',
    noAuthenticatedProviders: 'कोई प्रमाणित प्रदाता नहीं।',
    pro: 'प्रो',
    proNeedsSubscription: 'प्रो मॉडल के लिए सशुल्क OpenAmer सदस्यता आवश्यक है।',
    free: 'मुफ़्त',
    freeTier: 'मुफ़्त टियर',
    priceTitle: 'इनपुट / आउटपुट मूल्य प्रति मिलियन टोकन',
    wasPrice: 'था'
  },
  modelVisibility: {
    title: 'मॉडल',
    search: 'मॉडल खोजें',
    noAuthenticatedProviders: 'कोई प्रमाणित प्रदाता नहीं।',
    addProvider: 'प्रदाता जोड़ें…'
  },
  shell: {
    windowControls: 'विंडो नियंत्रण',
    paneControls: 'पैन नियंत्रण',
    appControls: 'ऐप नियंत्रण',
    modelMenu: {
      search: 'मॉडल खोजें',
      noModels: 'कोई मॉडल नहीं मिला',
      editModels: 'मॉडल संपादित करें…',
      refreshModels: 'मॉडल रीफ़्रेश करें',
      fast: 'तेज़'
    },
    modelOptions: {
      noOptions: 'इस मॉडल के लिए कोई विकल्प नहीं',
      options: 'विकल्प',
      thinking: 'सोच',
      fast: 'तेज़',
      effort: 'प्रयास',
      minimal: 'न्यूनतम',
      low: 'निम्न',
      medium: 'मध्यम',
      high: 'उच्च',
      xhigh: 'अतिरिक्त उच्च',
      max: 'अधिकतम',
      ultra: 'अल्ट्रा',
      updateFailed: 'मॉडल विकल्प अपडेट विफल',
      fastFailed: 'तेज़ मोड अपडेट विफल'
    },
    gatewayMenu: {
      gateway: 'गेटवे',
      connected: 'कनेक्टेड',
      connecting: 'कनेक्ट हो रहा है',
      offline: 'ऑफ़लाइन',
      inferenceReady: 'इन्फ़रेंस तैयार',
      inferenceNotReady: 'इन्फ़रेंस तैयार नहीं',
      checkingInference: 'इन्फ़रेंस जाँच रहा है',
      disconnected: 'डिस्कनेक्टेड',
      openSystem: 'सिस्टम पैनल खोलें',
      connection: label => `कनेक्शन: ${label}`,
      recentActivity: 'हाल की गतिविधि',
      viewAllLogs: 'सभी लॉग देखें →',
      messagingPlatforms: 'मैसेजिंग प्लेटफ़ॉर्म'
    },
    approvalMode: {
      title: 'स्वीकृति मोड',
      ariaLabel: mode => `स्वीकृति मोड: ${mode}`,
      manual: 'मैन्युअल',
      manualDescription: 'स्वीकृति आवश्यक कार्रवाइयों से पहले पूछें',
      smart: 'चतुर',
      smartDescription: 'कार्रवाइयों का स्वतः मूल्यांकन करें और ज़रूरत पड़ने पर पूछें',
      off: 'बंद',
      offDescription: 'स्वीकृति संकेतों के बिना चलाएँ'
    },
    statusbar: {
      unknown: 'अज्ञात',
      restart: 'पुनः आरंभ',
      update: 'अपडेट',
      updateInProgress: 'अपडेट जारी है',
      commitsBehind: (count, branch) => `${count} कमिट${count === 1 ? 'कमिट' : 'कमिट'} ${branch} पीछे`,
      desktopVersion: version => `OpenAmer डेस्कटॉप v${version}`,
      backendVersion: version => `बैकएंड v${version}`,
      clientLabel: version => `क्लाइंट v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `रिमोट: ${host}`,
      connectionCloud: host => `क्लाउड: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud से ${host} पर कनेक्टेड · प्रबंधित करने के लिए क्लिक करें`,
      connectionSshTooltip: host => `SSH के माध्यम से ${host} पर कनेक्टेड · प्रबंधित करने के लिए क्लिक करें`,
      connectionRemoteTooltip: host => `रिमोट बैकएंड ${host} से कनेक्टेड · प्रबंधित करने के लिए क्लिक करें`,
      backendLabel: version => `बैकएंड v${version}`,
      commit: sha => `कमिट ${sha}`,
      branch: branch => `शाखा ${branch}`,
      closeCommandCenter: 'कमांड सेंटर बंद करें',
      openCommandCenter: 'कमांड सेंटर खोलें',
      showTerminal: 'टर्मिनल दिखाएँ',
      hideTerminal: 'टर्मिनल छिपाएँ',
      gateway: 'गेटवे',
      gatewayReady: 'तैयार',
      gatewayNeedsSetup: 'सेटअप आवश्यक',
      gatewayChecking: 'जाँच हो रही है',
      gatewayConnecting: 'कनेक्ट हो रहा है',
      gatewayOffline: 'ऑफ़लाइन',
      gatewayRestarting: 'पुनः आरंभ हो रहा है…',
      gatewayTitle: 'OpenAmer इन्फ़रेंस गेटवे स्थिति',
      agents: 'एजेंट',
      closeAgents: 'एजेंट बंद करें',
      openAgents: 'एजेंट खोलें',
      subagents: count => `${count} सबएजेंट${count === 1 ? 'उपएजेंट' : 'उपएजेंट'}`,
      failed: count => `${count} विफल`,
      running: count => `${count} चल रहे हैं`,
      cron: 'क्रॉन',
      openCron: 'क्रॉन जॉब्स खोलें',
      webhooks: 'वेबहुक्स',
      openWebhooks: 'वेबहुक खोलें',
      starmap: 'मेमोरी ग्राफ़',
      openStarmap: 'मेमोरी ग्राफ़ खोलें',
      turnRunning: 'चल रहा है',
      currentTurnElapsed: 'वर्तमान टर्न का बीता समय',
      contextUsage: 'कॉन्टेक्स्ट उपयोग',
      contextUsagePanel: {
        categories: {
          conversation: 'बातचीत',
          mcp: 'MCP',
          memory: 'मेमोरी',
          rules: 'नियम',
          skills: 'कौशल',
          subagent_definitions: 'सबएजेंट परिभाषाएँ',
          system_prompt: 'सिस्टम प्रॉम्प्ट',
          tool_definitions: 'टूल परिभाषाएँ'
        },
        empty: 'अभी कोई कॉन्टेक्स्ट डेटा नहीं',
        loading: 'विवरण लोड हो रहा है…',
        percentFull: percent => `${percent}% पूर्ण`,
        title: 'कॉन्टेक्स्ट उपयोग',
        tokenSummary: (used, max) => `${used} / ${max} टोकन`
      },
      openContextUsage: 'कॉन्टेक्स्ट उपयोग विवरण खोलें',
      session: 'सत्र',
      runtimeSessionElapsed: 'रनटाइम सत्र का बीता समय',
      yoloOn:
        'YOLO चालू — खतरनाक कमांड स्वतः स्वीकृत हो रहे हैं। बंद करने के लिए क्लिक करें। Shift+क्लिक इसे वैश्विक रूप से टॉगल करता है।',
      yoloOff:
        'YOLO बंद — खतरनाक कमांड स्वतः स्वीकृत करने के लिए क्लिक करें। Shift+क्लिक इसे वैश्विक रूप से टॉगल करता है।',
      modelNone: 'कोई नहीं',
      noModel: 'कोई मॉडल नहीं',
      switchModel: 'मॉडल बदलें',
      openModelPicker: 'मॉडल चयनकर्ता खोलें',
      modelPinned: 'आपके द्वारा पिन किया गया; नई चैट सेटिंग्स के डिफ़ॉल्ट की जगह इसका उपयोग करती हैं',
      modelTitle: (provider, model) => `मॉडल · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'दायाँ साइडबार',
    panelsAria: 'दायाँ साइडबार पैनल',
    files: 'फ़ाइल सिस्टम',
    terminal: 'टर्मिनल',
    noFolderSelected: 'कोई फ़ोल्डर चयनित नहीं',
    changeCwdTitle: 'कार्यशील निर्देशिका बदलें',
    remotePickerTitle: 'रिमोट फ़ोल्डर चुनें',
    remotePickerDescription: 'कनेक्टेड बैकएंड पर फ़ोल्डर ब्राउज़ करें।',
    remotePickerSelect: 'फ़ोल्डर चुनें',
    folderTip: cwd => `${cwd} — फ़ोल्डर बदलने के लिए क्लिक करें`,
    openFolder: 'फ़ोल्डर खोलें',
    refreshTree: 'ट्री रीफ़्रेश करें',
    collapseAll: 'सभी फ़ोल्डर बंद करें',
    previewUnavailable: 'पूर्वावलोक उपलब्ध नहीं',
    couldNotPreview: path => `${path} का पूर्वावलोकन नहीं हो सका`,
    noProjectTitle: 'कोई प्रोजेक्ट नहीं',
    noProjectBody: 'फ़ाइलें ब्राउज़ करने और बदलाव देखने के लिए कोई प्रोजेक्ट खोलें।',
    noProjectOpen: 'कोई प्रोजेक्ट खुला नहीं',
    noDiffs: 'कोई अंतर नहीं',
    unreadableTitle: 'पढ़ा नहीं जा सका',
    unreadableBody: error => `यह फ़ोल्डर पढ़ा नहीं जा सका (${error})।`,
    emptyTitle: 'खाली',
    emptyBody: 'यह फ़ोल्डर खाली है।',
    treeErrorTitle: 'ट्री त्रुटि',
    treeErrorBody: 'फ़ाइल ट्री में इस फ़ोल्डर को दिखाते समय त्रुटि आई।',
    tryAgain: 'पुनः प्रयास करें',
    loadingTree: 'फ़ाइल ट्री लोड हो रही है',
    loadingFiles: 'फ़ाइलें लोड हो रही हैं',
    terminalHide: 'टर्मिनल छिपाएँ',
    terminalsAria: 'टर्मिनल',
    terminalNew: 'नया टर्मिनल',
    terminalCloseOthers: 'बाकी सभी बंद करें',
    terminalCloseAll: 'सभी बंद करें',
    addToChat: 'चैट में जोड़ें'
  },
  preview: {
    tab: 'पूर्वावलोक',
    closeTab: label => `${label} बंद करें`,
    closeOthers: 'अन्य बंद करें',
    closeToRight: 'दाईं ओर के बंद करें',
    closeAll: 'सभी बंद करें',
    closePane: 'पूर्वावलोकन पैन बंद करें',
    loading: 'पूर्वावलोकन लोड हो रहा है',
    unavailable: 'पूर्वावलोकन उपलब्ध नहीं',
    opening: 'खोला जा रहा है...',
    hide: 'छिपाएँ',
    openPreview: 'पूर्वावलोकन खोलें',
    openInBrowser: 'ब्राउज़र में खोलें',
    linkHint: 'पूर्वावलोकन पैन के लिए ⌘/Ctrl-क्लिक करें',
    sourceLineTitle: 'चुनने के लिए क्लिक करें · विस्तार के लिए Shift-क्लिक करें · कंपोज़र में खींचें',
    source: 'स्रोत',
    renderedPreview: 'पूर्वावलोकन',
    diff: 'अंतर',
    unknownSize: 'अज्ञात आकार',
    binaryTitle: 'यह एक बाइनरी फ़ाइल जैसा दिखता है',
    binaryBody: label => `${label} का पूर्वावलोकन अपठनीय पाठ दिखा सकता है।`,
    largeTitle: 'यह फ़ाइल बड़ी है',
    largeBody: (label, size) => `${label} ${size} है। OpenAmer केवल पहले 512 KB दिखाएगा।`,
    previewAnyway: 'फिर भी पूर्वावलोकन करें',
    truncated: 'पहले 512 KB दिखाए जा रहे हैं।',
    noInlineTitle: 'कोई इनलाइन पूर्वावलोकन नहीं',
    noInlineBody: mimeType => `${mimeType || 'This file type'} को अभी भी संदर्भ के रूप में संलग्न किया जा सकता है।`,
    edit: 'संपादित करें',
    editing: 'संपादन',
    unsavedChanges: 'सहेजे नहीं गए बदलाव',
    saveFailed: message => `सहेजा नहीं जा सका: ${message}`,
    diskChangedTitle: 'डिस्क पर फ़ाइल बदल गई',
    diskChangedBody:
      'आपके खोलने के बाद से यह फ़ाइल बदल गई है। इसे अपने संस्करण से ओवरराइट करें, या अपने संपादन छोड़कर पुनः लोड करें?',
    overwrite: 'ओवरराइट करें',
    discardReload: 'छोड़ें और पुनः लोड करें',
    console: {
      deselect: 'प्रविष्टि अचुन करें',
      select: 'प्रविष्टि चुनें',
      copyFailed: 'कंसोल आउटपुट कॉपी नहीं हो सका',
      copyEntry: 'यह प्रविष्टि कॉपी करें',
      sendEntry: 'यह प्रविष्टि चैट में भेजें',
      messages: count => `${count} कंसोल संदेश`,
      resize: 'प्रीव्यू कंसोल का आकार बदलें',
      title: 'प्रीव्यू कंसोल',
      selected: count => `${count} चयनित`,
      sendToChat: 'चैट में भेजें',
      copySelected: 'चयनित को क्लिपबोर्ड पर कॉपी करें',
      copyAll: 'सभी को क्लिपबोर्ड पर कॉपी करें',
      copy: 'कॉपी करें',
      clear: 'साफ़ करें',
      empty: 'अभी तक कोई कंसोल संदेश नहीं।',
      promptHeader: 'प्रीव्यू कंसोल:',
      sentTitle: 'चैट में भेजा गया',
      sentMessage: count => `${count} लॉग प्रविष्टि${count === 1 ? 'y' : 'ies'} कंपोज़र में जोड़ी गई`
    },
    web: {
      appFailedToBoot: 'प्रिव्यू ऐप बूट नहीं हो सका',
      serverNotFound: 'सर्वर नहीं मिला',
      failedToLoad: 'प्रिव्यू लोड नहीं हो सका',
      tryAgain: 'पुनः प्रयास करें',
      restarting: 'OpenAmer रीस्टार्ट हो रहा है...',
      askRestart: 'OpenAmer से सर्वर रीस्टार्ट करने को कहें',
      lookingRestart: taskId => `OpenAmer रीस्टार्ट करने के लिए प्रिव्यू सर्वर खोज रहा है (${taskId})`,
      restartingTitle: 'प्रिव्यू सर्वर रीस्टार्ट हो रहा है',
      restartingMessage: 'OpenAmer बैकग्राउंड में काम कर रहा है। प्रगति के लिए प्रिव्यू कंसोल देखें।',
      startRestartFailed: message => `सर्वर रीस्टार्ट शुरू नहीं हो सका: ${message}`,
      restartFailed: 'सर्वर रीस्टार्ट विफल रहा',
      hideConsole: 'प्रिव्यू कंसोल छिपाएं',
      showConsole: 'प्रिव्यू कंसोल दिखाएं',
      hideDevTools: 'प्रिव्यू DevTools छिपाएं',
      openDevTools: 'प्रिव्यू DevTools खोलें',
      finishedRestarting: message => `OpenAmer ने प्रिव्यू सर्वर रीस्टार्ट कर दिया है${message ? `: ${message}` : ''}`,
      failedRestarting: message => `सर्वर रीस्टार्ट विफल: ${message}`,
      unknownError: 'अज्ञात त्रुटि',
      restartedTitle: 'प्रिव्यू सर्वर रीस्टार्ट हो गया',
      reloadingNow: 'प्रिव्यू अब रीलोड हो रहा है।',
      restartFailedTitle: 'प्रिव्यू रीस्टार्ट विफल रहा',
      restartFailedMessage: 'OpenAmer सर्वर रीस्टार्ट नहीं कर सका।',
      stillWorking:
        'OpenAmer अभी भी काम कर रहा है, लेकिन रीस्टार्ट का परिणाम नहीं मिला है। सर्वर कमांड फोरग्राउंड में चल रही हो सकती है।',
      workspaceReloading: 'वर्कस्पेस बदल गया, प्रिव्यू रीलोड हो रहा है',
      fileChanged: url => `फ़ाइल बदल गई, पूर्वावलोकन पुनः लोड हो रहा है: ${url}`,
      filesChanged: (count, url) => `${count} फ़ाइल परिवर्तन, पूर्वावलोकन पुनः लोड हो रहा है: ${url}`,
      watchFailed: message => `पूर्वावलोकन फ़ाइल देखी नहीं जा सकी: ${message}`,
      moduleMimeDescription:
        'मॉड्यूल स्क्रिप्ट्स गलत MIME प्रकार के साथ परोसी जा रही हैं। इसका आमतौर पर मतलब है कि कोई स्टैटिक फ़ाइल सर्वर प्रोजेक्ट डेव सर्वर के बजाय Vite/React ऐप परोस रहा है।',
      loadFailedConsole: (code, message) => `लोड विफल${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'पूर्वावलोकन पृष्ठ तक नहीं पहुँचा जा सका।',
      openTarget: url => `खोलें ${url}`,
      fallbackTitle: 'पूर्वावलोकन'
    }
  },
  zones: {
    showHeader: 'हेडर दिखाएँ',
    hideHeader: 'हेडर छिपाएँ',
    minimize: 'मिनिमाइज़ करें',
    restore: 'पुनर्स्थापित करें',
    closeRunningTitle: 'चल रहा टैब बंद करें?',
    closeRunningBody:
      'यह चैट अभी भी काम कर रही है (या आपके इनपुट की प्रतीक्षा कर रही है)। टैब बंद करने से यह छिप जाता है — सत्र अपनी प्रगति बनाए रखता है और साइडबार से फिर से खोला जा सकता है।',
    closeRunningConfirm: 'टैब बंद करें',
    closeOthers: 'अन्य बंद करें',
    closeToRight: 'दाईं ओर के टैब बंद करें',
    closeAll: 'सभी बंद करें',
    newSessionTab: 'नया सत्र टैब',
    split: dir => `विभाजित करें ${dir}`,
    move: dir => `स्थानांतरित करें ${dir}`,
    dirUp: 'ऊपर',
    dirDown: 'नीचे',
    dirLeft: 'बाएँ',
    dirRight: 'दाएँ',
    pluginDisabled: pluginId => `प्लगइन "${pluginId}" अक्षम है`,
    pluginDisabledBody: 'पैन वापस लाने के लिए इसे सेटिंग्स → प्लगइन्स में फिर से सक्षम करें।',
    missingPane: paneId => `पैन अनुपस्थित: ${paneId}`,
    editTitle: 'लेआउट',
    editHint: 'लेआउट चुनें, या पैन को ज़ोन के बीच खींचें। विभाजित करने के लिए ज़ोन पर राइट-क्लिक करें।',
    reset: 'रीसेट',
    templates: 'टेम्पलेट',
    custom: 'कस्टम',
    newGridLayout: 'नया ग्रिड लेआउट',
    saveCurrentAs: 'मौजूदा व्यवस्था को टेम्पलेट के रूप में सहेजें',
    nameLayoutPlaceholder: 'इस लेआउट का नाम दें…',
    deletePreset: name => `${name} हटाएँ`,
    zoneEditorTitle: 'ज़ोन संपादक',
    editorHintPre: 'विभाजित करने के लिए क्लिक करें · ',
    editorHintPost: ' रेखा पलटें · मर्ज करने के लिए ज़ोन के पार खींचें · आकार बदलने के लिए साझा किनारे खींचें',
    templateColumns: 'स्तंभ',
    templateRows: 'पंक्तियाँ',
    templateGrid: 'ग्रिड',
    templatePriority: 'प्राथमिकता',
    zoneTag: index => `ज़ोन ${index}`,
    mergeZones: count => `${count} ज़ोन मर्ज करें`,
    customZoneName: count => `कस्टम ${count}-ज़ोन`,
    layoutNamePlaceholder: fallback => `लेआउट का नाम (${fallback})`,
    saveApply: 'सहेजें और लागू करें',
    notExpressible: 'यह व्यवस्था इंटरलॉक (पिनव्हील) है — अभी नेस्टेड विभाजनों के रूप में व्यक्त नहीं की जा सकती',
    zoneCount: count => `${count} ज़ोन`
  },
  assistant: {
    thread: {
      loadingSession: 'सत्र लोड हो रहा है',
      showEarlier: 'पिछले संदेश दिखाएँ',
      loadingResponse: 'OpenAmer प्रतिक्रिया लोड कर रहा है',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'पृष्ठभूमि कार्य पूरा होने पर फिर से शुरू होगा'
          : `पृष्ठभूमि के ${count} कार्य पूरे होने पर फिर से शुरू होगा`,
      thinking: 'सोच रहा है',
      today: time => `आज, ${time}`,
      yesterday: time => `कल, ${time}`,
      copy: 'कॉपी करें',
      refresh: 'रीफ़्रेश करें',
      moreActions: 'अधिक क्रियाएँ',
      branchNewChat: 'नई चैट में शाखा बनाएँ',
      dismissError: 'त्रुटि हटाएँ',
      readAloudFailed: 'पढ़कर सुनाना विफल रहा',
      preparingAudio: 'ऑडियो तैयार हो रहा है...',
      stopReading: 'पढ़ना बंद करें',
      readAloud: 'पढ़कर सुनाएँ',
      editMessage: 'संदेश संपादित करें',
      expandMessage: 'संदेश विस्तृत करें',
      scrollToBottom: 'नीचे तक स्क्रॉल करें',
      stop: 'रोकें',
      restorePrevious: 'पिछला चेकपॉइंट पुनर्स्थापित करें',
      restoreCheckpoint: 'चेकपॉइंट पुनर्स्थापित करें',
      restoreFromHere: 'चेकपॉइंट पुनर्स्थापित करें — इस प्रॉम्प्ट से दोबारा चलाएँ',
      restoreTitle: 'इस चेकपॉइंट पर पुनर्स्थापित करें?',
      restoreBody: 'इस प्रॉम्प्ट के बाद का सब कुछ बातचीत से हटा दिया जाएगा, और प्रॉम्प्ट यहाँ से फिर चलेगा।',
      restoreConfirm: 'पुनर्स्थापित करें और दोबारा चलाएँ',
      restoreNext: 'अगला चेकपॉइंट पुनर्स्थापित करें',
      goForward: 'आगे बढ़ें',
      sendEdited: 'संपादित संदेश भेजें',
      attachingFile: 'अटैच हो रहा है…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer गेटवे कनेक्ट नहीं है',
      sendFailed: 'अनुमोदन प्रतिक्रिया नहीं भेजी जा सकी',
      run: 'चलाएँ',
      command: 'कमांड',
      moreOptions: 'अधिक अनुमोदन विकल्प',
      allowSession: 'इस सत्र के लिए अनुमति दें',
      alwaysAllowMenu: 'हमेशा अनुमति दें…',
      jumpToApproval: 'अनुमोदन आवश्यक',
      reject: 'अस्वीकार करें',
      alwaysTitle: 'इस कमांड को हमेशा अनुमति दें?',
      alwaysDescription: pattern =>
        `यह “${pattern}” पैटर्न को आपकी स्थायी अनुमति सूची (~/.openamer/config.yaml) में जोड़ता है। OpenAmer ऐसे कमांड के लिए दोबारा नहीं पूछेगा — इस सत्र में या किसी भावी सत्र में।`,
      alwaysAllow: 'हमेशा अनुमति दें'
    },
    clarify: {
      notReady: 'स्पष्टीकरण अनुरोध अभी तैयार नहीं है',
      gatewayDisconnected: 'OpenAmer गेटवे कनेक्ट नहीं है',
      sendFailed: 'स्पष्टीकरण प्रतिक्रिया नहीं भेजी जा सकी',
      loadingQuestion: 'प्रश्न लोड हो रहा है…',
      other: 'अन्य (अपना उत्तर लिखें)',
      placeholder: 'अपना उत्तर लिखें…',
      skip: 'छोड़ें',
      skipped: 'छोड़ा गया',
      continueLabel: 'जारी रखें',
      lateAnswer: (question, choice) => `प्रत्युत्तर: "${question}" — मेरा उत्तर: ${choice}`,
      lateAnswerTip: 'इस उत्तर को फ़ॉलो-अप संदेश के रूप में ड्राफ़्ट करें',
      lateAnswerHint:
        'यह प्रॉम्प्ट अब प्रतीक्षा में नहीं है। इसे फ़ॉलो-अप संदेश के रूप में ड्राफ़्ट करने के लिए कोई विकल्प चुनें।'
    },
    tool: {
      code: 'कोड',
      copyCode: 'कोड कॉपी करें',
      renderingImage: 'छवि रेंडर हो रही है',
      copyOutput: 'आउटपुट कॉपी करें',
      copyCommand: 'कमांड कॉपी करें',
      copyContent: 'सामग्री कॉपी करें',
      copyUrl: 'URL कॉपी करें',
      copyResults: 'परिणाम कॉपी करें',
      copyQuery: 'क्वेरी कॉपी करें',
      copyFile: 'फ़ाइल कॉपी करें',
      copyPath: 'पथ कॉपी करें',
      outputAlt: 'टूल आउटपुट',
      rawResponse: 'कच्चा प्रतिसाद',
      copyActivity: 'गतिविधि कॉपी करें',
      recoveredOne: '1 विफल चरण के बाद पुनर्प्राप्त',
      recoveredMany: count => `${count} विफल चरणों के बाद पुनर्प्राप्त`,
      failedOne: '1 चरण विफल',
      failedMany: count => `${count} चरण विफल`,
      statusRunning: 'चल रहा है',
      statusError: 'त्रुटि',
      statusRecovered: 'पुनर्प्राप्त',
      statusDone: 'पूर्ण',
      actions: {
        read: 'पढ़ा गया',
        reading: 'पढ़ा जा रहा है',
        opened: 'खोला गया',
        opening: 'खोल रहा है',
        failedToOpen: 'खोलने में विफल',
        searched: 'खोजा',
        searching: 'खोज रहा है',
        ran: 'चलाया',
        running: 'चला रहा है',
        ranCode: 'कोड चलाया',
        runningCode: 'स्क्रिप्टिंग'
      },
      prefixes: {
        browser: 'ब्राउज़र',
        web: 'वेब'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `चला रहा है ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `चला रहा है ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'पेज तत्व पर क्लिक किया',
          pending: 'पेज तत्व पर क्लिक कर रहा है',
          pendingAction: 'क्लिक कर रहा है'
        },
        browser_fill: {
          done: 'फ़ॉर्म फ़ील्ड भरा',
          pending: 'फ़ॉर्म फ़ील्ड भर रहा है',
          pendingAction: 'भर रहा है'
        },
        browser_navigate: {
          done: 'पेज खोला',
          pending: 'पेज खोल रहा है',
          pendingAction: 'खोल रहा है'
        },
        browser_snapshot: {
          done: 'पेज स्नैपशॉट कैप्चर किया',
          pending: 'पेज स्नैपशॉट कैप्चर हो रहा है',
          pendingAction: 'कैप्चर हो रहा है'
        },
        browser_take_screenshot: {
          done: 'स्क्रीनशॉट कैप्चर किया',
          pending: 'स्क्रीनशॉट कैप्चर हो रहा है',
          pendingAction: 'कैप्चर हो रहा है'
        },
        browser_type: {
          done: 'पेज पर टाइप किया',
          pending: 'पेज पर टाइप हो रहा है',
          pendingAction: 'टाइप हो रहा है'
        },
        clarify: {
          done: 'प्रश्न पूछा',
          pending: 'प्रश्न पूछा जा रहा है',
          pendingAction: 'पूछा जा रहा है'
        },
        cronjob: {
          done: 'क्रॉन जॉब',
          pending: 'क्रॉन जॉब शेड्यूल हो रहा है',
          pendingAction: 'शेड्यूल हो रहा है'
        },
        edit_file: {
          done: 'फ़ाइल संपादित की',
          pending: 'फ़ाइल संपादित हो रही है',
          pendingAction: 'संपादन हो रहा है'
        },
        execute_code: {
          done: 'कोड चलाया',
          pending: 'स्क्रिप्ट चल रही है',
          pendingAction: 'स्क्रिप्ट चल रही है'
        },
        image_generate: {
          done: 'छवि जनरेट की',
          pending: 'छवि जनरेट हो रही है',
          pendingAction: 'जनरेट हो रहा है'
        },
        list_files: {
          done: 'फ़ाइलें सूचीबद्ध कीं',
          pending: 'फ़ाइलें सूचीबद्ध करना',
          pendingAction: 'सूचीबद्ध करना'
        },
        patch: {
          done: 'फ़ाइल पैच की गई',
          pending: 'फ़ाइल पैच करना',
          pendingAction: 'पैच करना'
        },
        read_file: {
          done: 'फ़ाइल पढ़ें',
          pending: 'फ़ाइल पढ़ना',
          pendingAction: 'पढ़ना'
        },
        search_files: {
          done: 'फ़ाइलें खोजी गईं',
          pending: 'फ़ाइलें खोजना',
          pendingAction: 'खोजना'
        },
        session_search_recall: {
          done: 'सत्र इतिहास खोजा गया',
          pending: 'सत्र इतिहास खोजना',
          pendingAction: 'खोजना'
        },
        terminal: {
          done: 'कमांड चलाया गया',
          pending: 'कमांड चलाना',
          pendingAction: 'चलाना'
        },
        todo: {
          done: 'टूडू अपडेट किए गए',
          pending: 'टूडू अपडेट करना',
          pendingAction: 'अपडेट करना'
        },
        vision_analyze: {
          done: 'छवि का विश्लेषण किया गया',
          pending: 'छवि का विश्लेषण कर रहा है',
          pendingAction: 'विश्लेषण कर रहा है'
        },
        web_extract: {
          done: 'वेबपेज पढ़ा',
          pending: 'वेबपेज पढ़ रहा है',
          pendingAction: 'पढ़ रहा है'
        },
        web_search: {
          done: 'वेब खोजा',
          pending: 'वेब खोज रहा है',
          pendingAction: 'खोज रहा है'
        },
        write_file: {
          done: 'फ़ाइल संपादित',
          pending: 'फ़ाइल संपादित कर रहा है',
          pendingAction: 'संपादित कर रहा है'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer गेटवे कनेक्ट नहीं है',
    sudoSendFailed: 'sudo पासवर्ड भेजा नहीं जा सका',
    secretSendFailed: 'गुप्त मान भेजा नहीं जा सका',
    sudoTitle: 'व्यवस्थापक पासवर्ड',
    sudoDesc:
      'OpenAmer को विशेषाधिकार प्राप्त कमांड चलाने के लिए आपका sudo पासवर्ड चाहिए। यह केवल आपके स्थानीय एजेंट को भेजा जाता है।',
    sudoPlaceholder: 'sudo पासवर्ड',
    secretTitle: 'गुप्त मान आवश्यक',
    secretDesc: 'OpenAmer को जारी रखने के लिए क्रेडेंशियल चाहिए।',
    secretPlaceholder: 'गुप्त मान'
  },
  desktop: {
    audioReadFailed: 'रिकॉर्ड किया गया ऑडियो पढ़ा नहीं जा सका',
    sessionUnavailable: 'सेशन उपलब्ध नहीं है',
    createSessionFailed: 'नया सेशन नहीं बनाया जा सका',
    promptFailed: 'प्रॉम्प्ट विफल',
    providerCredentialRequired: 'पहला संदेश भेजने से पहले प्रदाता क्रेडेंशियल जोड़ें।',
    emptySlashCommand: 'खाली स्लैश कमांड',
    desktopCommands: 'डेस्कटॉप कमांड',
    skillCommandsAvailable: count => `${count} कौशल कमांड उपलब्ध हैं।`,
    warningLine: message => `चेतावनी: ${message}`,
    yoloArmed: 'इस चैट के लिए YOLO सक्रिय',
    yoloOff: 'YOLO बंद',
    yoloSystem: active => `इस सत्र के लिए YOLO ${active ? 'चालू' : 'बंद'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO टॉगल नहीं हो सका',
    profileStatus: current =>
      `प्रोफ़ाइल: ${current}. दूसरी प्रोफ़ाइल में चैट शुरू करने के लिए /profile <name> या "नया सत्र" पिकर का उपयोग करें।`,
    unknownProfile: 'अज्ञात प्रोफ़ाइल',
    noProfileNamed: (target, available) => `"${target}" नाम की कोई प्रोफ़ाइल नहीं। उपलब्ध: ${available}`,
    newChatsProfile: name => `नई चैट प्रोफ़ाइल ${name} का उपयोग करेंगी।`,
    setProfileFailed: 'प्रोफ़ाइल सेट नहीं हो सकी',
    sttDisabled: 'सेटिंग्स में स्पीच-टू-टेक्स्ट बंद है।',
    stopFailed: 'रोकना विफल',
    regenerateFailed: 'पुनः जनरेट विफल',
    editFailed: 'संपादन विफल',
    resumeFailed: 'पुनः आरंभ विफल',
    resumeStrandedTitle: 'यह सत्र लोड नहीं हो सका',
    resumeStrandedBody:
      'इस सत्र से कनेक्शन विफल हो गया और स्वचालित पुनः प्रयास छोड़ दिए गए। जाँचें कि गेटवे चल रहा है, फिर पुनः प्रयास करें।',
    resumeRetry: 'पुनः प्रयास',
    nothingToBranch: 'ब्रांच करने को कुछ नहीं',
    branchNeedsChat: 'ब्रांच करने से पहले चैट शुरू करें या फिर से शुरू करें।',
    sessionBusy: 'सत्र व्यस्त है',
    branchStopCurrent: 'इस चैट को ब्रांच करने से पहले वर्तमान टर्न रोकें।',
    branchNoText: 'इस संदेश में ब्रांच करने के लिए कोई टेक्स्ट नहीं है।',
    branchTitle: n => `ड्राफ़्ट: ब्रांच #${n}`,
    branchFailed: 'ब्रांच विफल',
    deleteFailed: 'हटाना विफल',
    archived: 'संग्रहीत',
    archiveFailed: 'संग्रहण विफल',
    cwdChangeFailed: 'कार्य निर्देशिका बदलना विफल',
    cwdStagedTitle: 'कार्य निर्देशिका स्टेज की गई',
    cwdStagedMessage: 'इस सक्रिय सत्र में cwd बदलाव लागू करने के लिए डेस्कटॉप बैकएंड पुनः आरंभ करें।',
    modelSwitchFailed: 'मॉडल बदलना विफल',
    sessionExported: 'सत्र निर्यात किया गया',
    sessionExportFailed: 'सत्र निर्यात नहीं हो सका',
    imageSaved: 'छवि सहेजी गई',
    downloadStarted: 'डाउनलोड शुरू हुआ',
    restartToUseSaveImage: 'छवि सहेजें का उपयोग करने के लिए OpenAmer Desktop पुनः आरंभ करें।',
    restartToSaveImages: 'छवियाँ सहेजने के लिए OpenAmer Desktop पुनः आरंभ करें',
    imageDownloadFailed: 'छवि डाउनलोड विफल',
    openImage: 'छवि खोलें',
    downloadImage: 'छवि डाउनलोड करें',
    savingImage: 'छवि सहेजी जा रही है',
    imagePreviewFailed: 'छवि पूर्वावलोकन विफल',
    imageAttach: 'छवि संलग्न करें',
    imageWriteFailed: 'छवि को डिस्क पर लिखने में विफल।',
    imageAttachFailed: 'छवि संलग्न करना विफल',
    attachImages: 'छवियाँ संलग्न करें',
    clipboard: 'क्लिपबोर्ड',
    noClipboardImage: 'क्लिपबोर्ड में कोई छवि नहीं मिली',
    clipboardPasteFailed: 'क्लिपबोर्ड पेस्ट विफल',
    dropFiles: 'फ़ाइलें ड्रॉप करें',
    handoff: {
      pickPlatform: 'गंतव्य चुनें',
      success: platform => `${platform} को सौंप दिया गया। यहाँ कभी भी फिर से शुरू करें।`,
      systemNote: platform => `↻ ${platform} को सौंप दिया गया — यहाँ कभी भी फिर से शुरू करें।`,
      failed: error => `हैंडऑफ़ विफल: ${error}`,
      timedOut: 'गेटवे की प्रतीक्षा में समय समाप्त हो गया। क्या `openamer gateway` चल रहा है?'
    }
  },
  errors: {
    genericFailure: 'कुछ गलत हो गया',
    boundaryTitle: 'इंटरफ़ेस में कुछ गड़बड़ हो गई',
    boundaryDesc: 'व्यू में अप्रत्याशित त्रुटि आई। आपकी चैट और सेटिंग्स सुरक्षित हैं।',
    reloadWindow: 'विंडो फिर लोड करें',
    openLogs: 'लॉग खोलें'
  },
  ui: {
    search: {
      clear: 'खोज साफ़ करें'
    },
    pagination: {
      label: 'पेजिनेशन',
      previous: 'पिछला',
      previousAria: 'पिछले पेज पर जाएँ',
      next: 'अगला',
      nextAria: 'अगले पेज पर जाएँ'
    },
    sidebar: {
      title: 'साइडबार',
      description: 'मोबाइल साइडबार दिखाता है।',
      toggle: 'साइडबार टॉगल करें'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer एजेंट तैयार है।',
          'आज हम क्या बना रहे हैं?',
          'कहीं से भी शुरू करें।',
          'आपका वर्कस्पेस, बस एक प्रॉम्प्ट दूर।',
          'जब आप तैयार हों, मैं तैयार हूँ।'
        ],
        bodies: [
          'प्रश्न पूछें, त्रुटि पेस्ट करें, या मुझे किसी रिपॉजिटरी की ओर निर्देशित करें। मैं कोड पढ़ सकता हूँ, टूल चला सकता हूँ और शिप करने में आपकी मदद कर सकता हूँ।',
          'कार्य का वर्णन अपने शब्दों में करें। मैं सही टूल चुनूँगा, अपनी योजना समझाऊँगा और जोखिम भरे चरणों से पहले आपसे पूछूँगा।',
          'फ़ाइल पाथ, ट्रेसबैक या कोई मोटा विचार दें। मैं जाँच करूँगा, अगले चरणों का सुझाव दूँगा और चीज़ों को प्रतिवर्ती (reversible) रखूँगा।',
          'रिपॉजिटरी खोजें, फ़ाइलें संपादित करें, टेस्ट चलाएँ, PR खोलें। मुझे लक्ष्य बताएं और मैं यांत्रिक हिस्सों को संभाल लूँगा।',
          'कार्य, प्रश्न या स्निपेट टाइप करें। मुझे सत्र याद रहता है, मैं अपने स्रोतों का उल्लेख करता हूँ और अनिश्चित होने पर रुककर पूछता हूँ।'
        ]
      },
      catgirl: {
        headlines: [
          'न्या~ हम किस पर हैकिंग कर रहे हैं?',
          '*अंगड़ाई लेते हुए* कोड के लिए तैयार, न्या',
          'मर्प! नया सत्र खुला',
          'पूंछ ऊपर, पंजे अंदर',
          'न्याआआ~ OpenAmer रिपोर्ट कर रहा है'
        ],
        bodies: [
          'एक फ़ाइल पेस्ट करें, किसी बग को कुरेदें, या मुझे एक रिपॉजिटरी दें। मैं विफल टेस्ट पर झपटूँगा और साफ़ डिफ्स छोड़ूँगा, न्यान~',
          'कार्य का वर्णन करें। मैं पैच करूँगा, टेस्ट करूँगा और आपके PR पर पुर्र करूँगा। सावधान - मैं अप्रयुक्त इम्पोर्ट्स को काट लेता हूँ!',
          'मुझे एक लक्ष्य दें और मैं उसे कोडबेस में खोजूँगा। पढ़ना, संपादित करना, चलाना - सब कुछ एक फड़फड़ाती पूंछ के साथ।',
          'एक त्रुटि या योजना पेस्ट करें। मैं वैसे ही डीबग करता हूँ जैसे शिकार करता हूँ: शांति से, पूरी तरह से, और कभी-कभी अचानक तेज़ी से।',
          'बस एक शब्द कहें और मैं आपकी फ़ाइलें पढ़ूँगा, आपके टेस्ट चलाऊँगा, और एक व्यवस्थित कमिट के साथ आपकी ब्रांच में सिमट जाऊँगा।'
        ]
      },
      concise: {
        headlines: ['तैयार।', 'इनपुट की प्रतीक्षा है', 'शुरू करें।', 'स्टैंडबाय पर', 'अब आपकी बारी'],
        bodies: [
          'कार्य का वर्णन करें। मैं इसे करूँगा।',
          'कोड, त्रुटियाँ या लक्ष्य पेस्ट करें। संक्षिप्त उत्तर, तेज़ संपादन।',
          'पूछें। मैं फ़ाइलें पढ़ूँगा, टेस्ट चलाऊँगा, पैच शिप करूँगा। कोई फालतू बात नहीं।',
          'एक पंक्ति पर्याप्त है। मैं केवल तभी विस्तार करूँगा जब आवश्यक हो।',
          'कमांड, प्रश्न या फ़ाइल पाथ। बाकी मैं संभाल लूँगा।'
        ]
      },
      creative: {
        headlines: [
          'एक खाली रिपॉजिटरी, एक प्रतीक्षा करता कर्सर',
          'नया कैनवास, गर्म कंपाइलर',
          'चलिए कुछ बनाते हैं',
          'नई फ़ाइल, नई संभावनाएँ',
          'प्रेरणा पैच हो गई है'
        ],
        bodies: [
          'हम क्या बनाएंगे? एक विचार, एक आधा-टूटा फंक्शन, या एक सपना पेस्ट करें। मैं इसे आकार दूँगा।',
          'मुझे एक चिंगारी दें - एक फीचर, एक रिफैक्टर, एक वाइल्ड प्रोटोटाइप - और मैं इसे ऐसे कोड में बदल दूँगा जिसे आप चला सकें।',
          'उस चीज़ का वर्णन करें जो अभी मौजूद नहीं है। मैं टेस्ट, फ़ाइलें और API को एक वर्किंग ड्राफ्ट में लाऊँगा।',
          'एक इरादा लाएँ, स्पेसिफिकेशन नहीं। हम तेज़ी से प्रोटोटाइप बना सकते हैं, बाद में परिष्कृत कर सकते हैं, और हाशिए पर दुनिया को फिर से लिख सकते हैं।',
          'मुझे बताएं कि आप क्या खोज रहे हैं। मैं उदाहरणों को रीमिक्स करूँगा, स्निपेट्स को अनुकूलित करूँगा और पीछे एक व्यवस्थित कमिट छोड़ूँगा।'
        ]
      },
      helpful: {
        headlines: [
          'जब आप तैयार हों, मैं तैयार हूँ',
          'आज मैं कैसे मदद कर सकता हूँ?',
          'चलिए शुरू करें',
          'बताइए आपको क्या चाहिए',
          'नमस्ते, मैं OpenAmer हूँ'
        ],
        bodies: [
          'मुझसे रेपो खोलने, टेस्ट चलाने, बग ठीक करने या PR का मसौदा तैयार करने को कहें। मैं आपके साथ कदम-दर-कदम चलूँगा।',
          'मुझे किसी फ़ाइल की ओर इशारा करें, कोई त्रुटि पेस्ट करें, या बताएँ कि आप क्या बना रहे हैं। वहाँ से मैं संभाल लूँगा।',
          'आज़माएँ: मेरा डिफ़ समीक्षा करें, टेस्ट सूट चलाएँ, या इस फ़ंक्शन को समझाएँ। अपने कोड के बारे में कुछ भी पूछें।',
          'मैं फ़ाइलें संपादित कर सकता हूँ, कमांड चला सकता हूँ, वेब खोज सकता हूँ, और मुश्किल बग्स में आपको रास्ता दिखा सकता हूँ। बस काम बता दें।',
          'शुरू करने के लिए रिपॉज़िटरी का पथ या कोई सवाल साझा करें। मेरे जवाब स्पष्ट रहते हैं और जिन फ़ाइलों में मैं बदलाव करता हूँ, उनके लिंक भी देता हूँ।'
        ]
      },
      hype: {
        headlines: [
          'चलो! शिप करने के लिए तैयार!',
          'OPENAMER ऑनलाइन। LFG।',
          'नया सत्र, अनगिनत जीतें।',
          'बिल्कुल पूरी तरह फ़ोकस्ड।',
          'तैयार। इतनी तैयार। बहुत ज़्यादा तैयार।'
        ],
        bodies: [
          'वह बग, वह रिपॉज़िटरी या वह बेतहाशी फ़ीचर आइडिया चिपकाएँ—मैं पूरी तरह लॉक्ड इन हूँ। साफ़ डिफ़्स। पास होने वाले टेस्ट। अभी।',
          'अपना काम बताइए और मेरी कुशलता देखिए। फ़ाइलें पढ़ीं, टेस्ट चलाए, PRs खोले—आज हम नहीं हारेंगे, दोस्त।',
          'सबसे जटिल बग लाइए। मैं उसे पढ़कर, पैच करके, टेस्ट करके और कमिट करके ऐसे करूँगा, जैसे ज़िंदगी दाँव पर हो। चलो!',
          'काम बताइए। मैं फ़ाइलों में तेज़ी से काम करूँगा, फेल हो रहे टेस्ट ठीक करूँगा और शानदार कमिट छोड़ूँगा। चलो चलो चलो।',
          'छोटी टाइपो त्रुटि हो या बड़ा रीफ़ैक्टर—कुछ फ़र्क नहीं। आज मैं साफ़-सुथरा कोड भेज रहा हूँ। काम बताइए और चलो काम करें।'
        ]
      },
      kawaii: {
        headlines: [
          'हाय! मदद के लिए तैयार! (^_^)',
          'OpenAmer-चान यहाँ है! <3',
          'चलो साथ में कोड करें!! :3',
          'आपकी इच्छा की प्रतीक्षा में~',
          'तैयार और खुश! (>.<)'
        ],
        bodies: [
          'एक बग या फ़ाइल पथ चिपकाएँ और मैं उसे बहुत प्यार से ठीक कर दूँगा। टेस्ट, डिफ़, PRs - सब अतिरिक्त देखभाल के साथ! *sparkle*',
          'बताइए आप क्या बना रहे हैं! मुझे रीफ़ैक्टर, छोटे हेल्पर और बड़े डरावने रेपो सभी पसंद हैं (>w<)',
          'कोई त्रुटि, लक्ष्य या पूरा फ़ोल्डर डालें। मैं उसे बहुत प्यार और साफ़ कमिट संदेश के साथ व्यवस्थित कर दूँगा!',
          'एक समय में एक काम, बड़े करीने से! मैं टेस्ट चला सकता हूँ, फ़ाइलें पैच कर सकता हूँ, और आपके रेपो को फिर से आरामदायक बना सकता हूँ <3',
          'नमस्ते कहें या स्टैक ट्रेस चिपकाएँ! कोई काम बहुत छोटा नहीं, कोई रेपो बहुत उलझा नहीं। हम मिलकर इसे सुलझाएँगे!'
        ]
      },
      noir: {
        headlines: [
          'एक और रेपो, एक और बरसाती रात',
          'कर्सर पलक झपकाता है। मैं भी।',
          'OpenAmer। कोड जाँचकर्ता।',
          'शांत रात, खुला प्रॉम्प्ट',
          'कोई भी मामला बहुत छोटा नहीं'
        ],
        bodies: [
          'बताइए क्या टूटा है। मैं फ़ाइलें पढ़ूँगा, सुराग खोजूँगा, और सुबह तक मेज़ पर डिफ़ छोड़ दूँगा।',
          'आपके पास बग है। मेरे पास धैर्य और टर्मिनल है। मामला बताइए, मैं इसे तब तक खोलूँगा जब तक यह कुछ बताए।',
          'स्टैक ट्रेस, संदिग्ध फ़ाइल और अलिबी पेस्ट करें। मैं पंक्तियों के बीच पढ़कर सच लौटाता हूँ।',
          'हर बग निशान छोड़ता है। मुझे रेपो और सुराग दें - मैं उसका पीछा करूँगा, पैच करूँगा और फ़ाइल बंद कर दूँगा।',
          'एक टाइपो, एक सेगफ़ॉल्ट, या पूरी बिगड़ी हुई आर्किटेक्चर - मुझे चाबियाँ दें। मैं साफ़ टेस्ट लेकर आऊँगा।'
        ]
      },
      philosopher: {
        headlines: [
          'कोड करना ही खोजना है। पूछिए।',
          'झपकता कर्सर, खुला मन',
          'एक सवाल से शुरू करें',
          'कोड पर विचार करें, फिर बोलें',
          'अपरीक्षित रेपो चलाने लायक नहीं है'
        ],
        bodies: [
          'आपके सामने कौन-सी समस्या है? उसे बताइए, और हम उसका रूप, कारण और समाधान जाँचेंगे।',
          'हर बग छिपा हुआ प्रश्न है। अपना बग बताइए; मैं पढ़ूँगा, तर्क करूँगा, और उत्तर—और पैच—लौटाऊँगा।',
          'आप क्या बनाना या समझना चाहते हैं? मैं मूल सिद्धांतों से तर्क करूँगा, संपादन करूँगा, और परीक्षणों से सत्यापित करूँगा।',
          'जो लक्ष्य आप चाहते हैं उसका वर्णन करें। मैं फ़ाइलों, परीक्षणों और दस्तावेज़ों के ज़रिए उसका पीछा करूँगा, और रास्ते में जो पाया उसकी रिपोर्ट दूँगा।',
          'कोई पथ, पहेली या सिद्धांत साझा करें। मैं तर्क का पता लगाऊँगा, बदलाव सुझाऊँगा, और हर संपादन का औचित्य बताऊँगा।'
        ]
      },
      pirate: {
        headlines: [
          'अहोय! रेपो में नौकायन के लिए तैयार',
          'OpenAmer कमान में, अर्र',
          'क्या काम है, कैप्टन?',
          'लंगर उठाओ, कीबोर्ड तैयार',
          'यो हो! आदेशों की प्रतीक्षा'
        ],
        bodies: [
          'अपना शिकार बताओ—बग, फ़ीचर, शापित परीक्षण—और मैं उसका पीछा करूँगा, साथी। डिफ़ ही लूट।',
          'मुझे चार्ट (कोड) दिखाओ और मैं जहाज़ का ढाँचा ठीक करूँगा, तोप चलाऊँगा (परीक्षण), और साफ़ PR फहराऊँगा।',
          'कोई त्रुटि या योजना पेस्ट करो, अरे बदमाश। मैं स्टैक ट्रेस में रास्ता निकालकर खजाना लाऊँगा: हरे टेस्ट।',
          'बताओ कि एक्स कहाँ निशान लगाता है। मैं एक सच्चे दल के अनुशासन से पढ़ता, संपादित करता और कमिट करता हूँ, अर्र।',
          'मुझे कोई बग, रेपो पथ या एक जंगली विचार दो। मैं डॉक्स लूटकर चलता हुआ कोड लेकर आऊँगा।'
        ]
      },
      shakespeare: {
        headlines: [
          'कृपया बताइए, आप कौन-सा काम लाए हैं?',
          'सुनो! OpenAmer तैयार है',
          'आपके रेपॉजिटरी से क्या खबर है?',
          'मंच तैयार है, कर्सर झपक रहा है',
          'कहिए, और मैं कार्य करूँगा'
        ],
        bodies: [
          'अपना बग, अपनी फ़ाइल, अपना थका हुआ टेस्ट बताइए, और मैं विद्वान के हाथ और ईमानदार डिफ से उसे ठीक करूँगा।',
          'जो कोड आपको परेशान करता है, उसका नाम बताइए। मैं पढ़ूँगा, सुधारूँगा और बहुत उचित और साफ़ पैच बनाऊँगा।',
          'अपना स्टैक ट्रेस या अपना सपना प्रस्तुत करें। मैं फ़ाइलों में घूमूँगा, टेस्ट चलाऊँगा और सरलतम छंद में रिपोर्ट दूँगा।',
          'अपना लक्ष्य बताइए, भले सज्जन या भली महिला। आपकी शाखाएँ काटी जाएँगी, आपके बग राज्य से बाहर निकाले जाएँगे।',
          'मंशा की एक पंक्ति ही काफ़ी है। मैं पढ़ता, संपादित करता, कमिट करता हूँ - और आपका इतिहास बेदाग़ छोड़ देता हूँ।'
        ]
      },
      surfer: {
        headlines: [
          'अरे दोस्त, काम क्या है?',
          'लहरें साफ़ दिख रही हैं, कोड के लिए तैयार हूँ',
          'प्रॉम्प्ट पर मज़े से डटा हूँ',
          'मदद के लिए उत्साहित हूँ, भाई',
          'ज्वार चढ़ा है, कर्सर झपक रहा है'
        ],
        bodies: [
          'फ़ाइल, बग या कोई कठिन स्टैक ट्रेस डालो - मैं संभाल लूँगा। साफ़ डिफ, हरे परीक्षण, कोई गिरावट नहीं।',
          'अपना रिपो पाथ या वह बग पेस्ट करो जो परेशान कर रहा है। हम अंदर पैडल करेंगे, ठीक करेंगे, बाहर पैडल करेंगे। आसान।',
          'मूड बताओ: फ़ीचर, रिफ़ैक्टर, हॉटफ़िक्स। मैं परीक्षण चलाऊँगा, पैच भेजूँगा, और सब शांत रखूँगा, भाई।',
          'बड़ा बग? छोटी टाइपो? पूरी रीराइट? बस इशारा करो। कोड मैं संभालता हूँ; तुम शानदार कमिट के साथ आराम करो।',
          'काम बताओ और हम निकल पड़े। मैं पढ़ता, संपादित करता, परीक्षण करता हूँ, और भोर की सैर से भी चिकना कमिट छोड़ता हूँ।'
        ]
      },
      teacher: {
        headlines: [
          'क्लास शुरू है',
          'आज हम क्या सीखेंगे?',
          'इसे समझाने के लिए तैयार',
          'कोई सवाल लाइए',
          'बुनियादी बातों से शुरू करते हैं'
        ],
        bodies: [
          'किसी भी फ़ाइल, अवधारणा या त्रुटि के बारे में पूछें। मैं सिर्फ़ समाधान नहीं, बल्कि कारण भी समझाऊँगा और एक पूरा उदाहरण दिखाऊँगा।',
          'समीक्षा के लिए कोड, डीबग करने के लिए बग, या समझने के लिए कोई अवधारणा पेस्ट करें। मैं कदम दर कदम मार्गदर्शन दूँगा।',
          'समस्या बताइए। मैं उसे भागों में बाँटूँगा, हर भाग समझाऊँगा, ताकि अगली बार आप उसे अकेले हल कर सकें।',
          'हम कोड साथ पढ़ेंगे, मूल कारण ढूँढेंगे, और एक मानसिक मॉडल बनाएँगे जिसे आप अगली बार दोबारा इस्तेमाल कर सकें।',
          'विषय बताएँ या स्निपेट पेस्ट करें। व्याख्या, शब्दों में आरेख और अभ्यास के सवाल मिलेंगे।'
        ]
      },
      technical: {
        headlines: [
          'शेल माउंट हो गया। इनपुट की प्रतीक्षा है।',
          'एजेंट लूप निष्क्रिय',
          'भेजने के लिए तैयार',
          'मानक इनपुट खुला है',
          'उपकरण प्रारंभ हो गए हैं'
        ],
        bodies: [
          'रिपॉज़िटरी पथ, विफल परीक्षण या स्टैक ट्रेस दें। उपकरण: fs, git, exec, search, patch, http।',
          'उपकरण कॉल सक्रिय करने के लिए प्रॉम्प्ट भेजें। कई फ़ाइलों के संपादन, परीक्षण चलाने, git संचालन और वेब फ़ेच का समर्थन करता है।',
          'कार्य दर्ज करें। मैं योजना बनाऊँगा, उपकरण कॉल करूँगा और आउटपुट जाँचूँगा। लॉग इनलाइन स्ट्रीम होंगे; अंतर लागू करने से पहले लौटाए जाएँगे।',
          'प्राकृतिक भाषा या संरचित कमांड स्वीकार करता है। सामान्य प्रवाह: पढ़ना -> योजना -> पैच -> परीक्षण -> रिपोर्ट।',
          'फ़ाइलसिस्टम, टर्मिनल, git, ब्राउज़र, खोज। परिवर्तन का वर्णन करें; मैं अंतर और परीक्षण आउटपुट लौटाता हूँ।'
        ]
      },
      uwu: {
        headlines: [
          'उव्वू, मदद करने को तैयार!',
          'openamer-san कुछ सोच रहा है',
          '*हल्की कीबोर्ड आवाज़ें*',
          'चलिए, मिलकर चीज़ें ठीक करते हैं!',
          'आपके कमांड का इंतज़ार है!'
        ],
        bodies: [
          'कोई बगी फ़ाइल या लक्ष्य चिपकाएँ~ मैं पढ़ूँगा, पैच करूँगा और टेस्ट करूँगा, डिफ़ पर छोटे पंजों के निशान के साथ ओवो',
          'मुझे काम बताएँ, चाहे कितना भी छोटा हो~ मैं साफ़ कमिट और सौम्य रिफ़ैक्टर का वादा करता हूँ, न्यू~',
          'अपना एरर संदेश यहाँ डालें! मैं दोषी ढूँढूँगा, ठीक करूँगा और पीछे खुशहाल टेस्ट सूट छोड़ जाऊँगा ओवो',
          'मुझे रेपो पथ या बग दें, मैं उसे संभाल लूँगा उवु। बुरे कोड पर गुर्राऊँगा, आप पर नरम~',
          'मैं टेस्ट चला सकता हूँ, फ़ाइलें संपादित कर सकता हूँ और प्यारे-दिखने वाले पुल रिक्वेस्ट खोल सकता हूँ। बस कहो, दोस्त उवु'
        ]
      }
    },
    fallback: {
      headlines: [
        'आज क्या आगे बढ़ाएँ?',
        'आपके मन में क्या है?',
        'OpenAmer को क्या देखना चाहिए?',
        'हम कहाँ से शुरू करें?',
        'किस पर ध्यान देना है?'
      ],
      bodies: [
        'बग, ब्रांच, योजना या कच्चा विचार भेजें। मैं रेपो जाँचकर उसे अगले ठोस कदम में बदल दूँगा।',
        'कोड, सवाल या अटका हुआ हिस्सा लाएँ। बदलाव से पहले मैं संदर्भ समझ लूँगा।',
        'कार्य, विफल पथ या अधूरी योजना भेजें। मैं इसे कार्रवाई में बदलने में मदद करूँगा।',
        'समस्या, लक्ष्य या फ़ाइल लाएँ। मैं पहले जाँच करूँगा और अगला कदम ठोस रखूँगा।',
        'आपके पास जो संदर्भ है, भेजें। मैं इसे योजना या समाधान में व्यवस्थित करने में मदद करूँगा।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} मोड चालू है। हम किस पर काम करें?',
        '${label} OpenAmer को क्या देखना है?',
        '${label} मोड तैयार है।',
        '${label} OpenAmer किस काम को संभाले?',
        'हम कहाँ से शुरू करें?'
      ],
      bodies: [
        'कार्य, फ़ाइल या कच्चा विचार भेजें। मैं आपकी कॉन्फ़िगर की गई आवाज़ का उपयोग करूँगा और काम को इस रिपो के आधार पर रखूँगा।',
        'संदर्भ या अटका हुआ हिस्सा लाएँ। मैं आपके कॉन्फ़िगर किए व्यक्तित्व के अनुसार ढलूँगा।',
        'समस्या, फ़ाइल या विचार भेजें। मैं आपने जो व्यक्तित्व कॉन्फ़िगर किया है, उसका पालन करूँगा।',
        'कार्य यहाँ रखें। मैं काम को रिपो के आधार पर रखूँगा।',
        'मुझे संदर्भ दें और मैं ${label} मोड में उत्तर दूंगा।'
      ]
    }
  },
  menu: {
    file: 'फ़ाइल',
    view: 'देखें',
    agent: 'एजेंट',
    help: 'सहायता',
    newSession: 'नया सत्र',
    settings: 'सेटिंग्स',
    sidebar: 'साइडबार',
    fileBrowser: 'फ़ाइल ब्राउज़र',
    layoutEditor: 'लेआउट संपादक',
    skills: 'कौशल',
    cron: 'निर्धारित कार्य',
    profiles: 'प्रोफ़ाइल',
    agents: 'एजेंट्स',
    artifacts: 'आर्टिफैक्ट्स',
    keybinds: 'कीबोर्ड शॉर्टकट',
    about: 'OpenAmer के बारे में',
    search: 'खोज',
    language: 'भाषा',
    theme: 'थीम',
    themeLight: 'हल्का',
    themeDark: 'गहरा',
    themeSystem: 'सिस्टम'
  }
})
