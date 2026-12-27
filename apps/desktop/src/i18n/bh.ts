import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// bh — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bh = defineLocale({
  common: {
    apply: 'लागू करीं',
    back: 'पाछे',
    save: 'सहेजीं',
    saving: 'सहेजत…',
    cancel: 'रद्द करीं',
    change: 'बदलीं',
    choose: 'चुनीं',
    clear: 'खाली करीं',
    close: 'बंद करीं',
    collapse: 'समेटीं',
    confirm: 'पुष्टि करीं',
    connect: 'जोड़ीं',
    connecting: 'जोड़त',
    continue: 'जारी रखीं',
    copied: 'कॉपी भइल',
    copy: 'कॉपी करीं',
    copyFailed: 'कॉपी ना भइल',
    delete: 'मेटाईं',
    docs: 'दस्तावेज',
    done: 'हो गइल',
    error: 'गलती',
    expand: 'खोलीं',
    failed: 'फेल भइल',
    formatJson: 'JSON फॉर्मेट करीं',
    free: 'मुफ्त',
    loading: 'लोड हो रहल बा…',
    notSet: 'सेट नइखे',
    refresh: 'रिफ्रेश करीं',
    remove: 'हटाईं',
    replace: 'बदलीं',
    retry: 'फेर कोशिश करीं',
    run: 'चलाईं',
    send: 'भेजीं',
    set: 'सेट करीं',
    skip: 'छोड़ीं',
    update: 'अपडेट करीं',
    on: 'चालू',
    off: 'बंद',
    tryHint: term => `Try “${term}”`
  },
  fileMenu: {
    revealFinder: 'Finder में देखाईं',
    revealExplorer: 'File Explorer में देखाईं',
    revealFileManager: 'फोल्डर खोलें',
    revealInSidebar: 'फाइल ट्री में दिखाएँ',
    copyPath: 'पथ कॉपी करें',
    copyRelativePath: 'सापेक्ष पथ कॉपी करें',
    rename: 'नाम बदलें…',
    delete: 'हटाएँ',
    renameTitle: 'नाम बदलें',
    renameLabel: 'नया नाम',
    deleteBody: 'इसे ट्रैश में भेज दिया जाएगा — वहाँ से आप इसे वापस ला सकते हैं।',
    pathCopied: 'पथ कॉपी हो गया',
    deleteTitle: name => `${name} हटाएँ?`
  },
  boot: {
    errors: {
      gatewayConnectionLost: 'गेटवे से कनेक्शन टूट गइल',
      gatewaySignInRequired: 'गेटवे साइन-इन जरूरी',
      ipcBridgeUnavailable: 'डेस्कटॉप IPC ब्रिज उपलब्ध नइखे.',
      backgroundExited: 'OpenAmer बैकग्राउंड प्रोसेस बंद हो गई।',
      backgroundExitedDuringStartup: 'शुरुआत के दौरान OpenAmer बैकग्राउंड प्रोसेस बंद हो गई।',
      backendStopped: 'बैकएंड बंद हो गया',
      desktopBootFailed: 'डेस्कटॉप बूट नहीं हो सका'
    },
    failure: {
      title: 'OpenAmer शुरू नइखे हो पावल',
      description:
        'बैकग्राउंड गेटवे नइखे उठल. नीचे दिहल कवनो रिकवरी कदम आजमाईं. इहाँ कुछु आपके चैट या सेटिंग नइखे मिटत.',
      remoteTitle: 'रिमोट गेटवे साइन-इन जरूरी',
      remoteDescription:
        'रिमोट गेटवे सत्र खतम हो गइल. फेर जुड़े खातिर दोबारा साइन इन करीं. इहाँ कुछु आपके चैट या सेटिंग नइखे मिटत.',
      retry: 'फेर कोशिश करीं',
      repairInstall: 'मरम्मत इंस्टॉल',
      useLocalGateway: 'लोकल गेटवे इस्तेमाल करीं',
      gatewaySettings: 'गेटवे सेटिंग',
      back: 'पीछे',
      openLogs: 'लॉग खोलीं',
      repairHint: 'मरम्मत इंस्टॉलर फेर चलावेला आ नय मशीन पर कुछ मिनट लाग सकेला.',
      signOutAndSignIn: 'साइन आउट & साइन इन',
      remoteFailureHint: 'गेटवे सेटिंग में गेटवे URL आ साइन-इन जांचीं, या लोकल गेटवे पर स्विच करीं.',
      hideRecentLogs: 'हाल के लॉग छिपाईं',
      showRecentLogs: 'हाल के लॉग देखाईं',
      signedInTitle: 'साइन इन हो गइल',
      signedInMessage: 'रिमोट गेटवे से फेर जुड़त बा…',
      signInIncompleteTitle: 'साइन-इन अधूरा',
      signInIncompleteMessage: 'प्रमाणीकरण पूरा होखे से पहिले लॉगिन विंडो बंद हो गइल।',
      signInFailed: 'साइन-इन फेल भइल',
      signInToRemoteGateway: 'रिमोट गेटवे पर साइन इन करीं',
      identityProvider: 'आपन पहचान प्रदाता',
      remoteSignInHint: signInLabel =>
        `सहेजे गए रिमोट ब्राउज़र सत्र से साइन आउट करता है, फिर ${signInLabel} खोलता है। बंडल किए गए बैकएंड पर स्विच करने के लिए लोकल गेटवे का उपयोग करें।`,
      signInWithProvider: provider => `${provider} के साथ साइन इन करें`
    },
    ready: 'OpenAmer डेस्कटॉप तैयार है',
    steps: {
      connectingGateway: 'लाइव डेस्कटॉप गेटवे से जुड़ रहा है',
      loadingSettings: 'OpenAmer सेटिंग्स लोड हो रही हैं',
      loadingSessions: 'हाल के सत्र लोड हो रहे हैं',
      startingDesktopConnection: 'डेस्कटॉप कनेक्शन शुरू हो रहा है',
      startingOpenAmerDesktop: 'OpenAmer डेस्कटॉप शुरू हो रहा है…'
    },
    desktopBootFailedWithMessage: message => `डेस्कटॉप बूट विफल रहा: ${message}`
  },
  notifications: {
    region: 'सूचना',
    hide: 'छिपाईं',
    show: 'देखाईं',
    clearAll: 'सब साफ करीं',
    dismiss: 'सूचना हटाईं',
    details: 'विवरण',
    copyDetail: 'विवरण कॉपी करीं',
    copyDetailFailed: 'सूचना विवरण कॉपी ना हो पावल',
    backendOutOfDateTitle: 'बैकएंड पुरान हो गइल बा',
    backendOutOfDateMessage:
      'आपन OpenAmer बैकएंड एह डेस्कटॉप बिल्ड से पुरान बा आ सही से काम ना कऽ सकेला। एकरा मिलावे खातिर अपडेट करीं।',
    installMethodUnsupportedTitle: 'असमर्थित इंस्टॉल तरीका',
    updateOpenAmer: 'OpenAmer अपडेट करीं',
    updateReadyTitle: 'अपडेट तैयार बा',
    seeWhatsNew: 'नया का बा देखीं',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT के ELEVENLABS_API_KEY चाहीं।',
      elevenLabsRejectedKey: 'ElevenLabs API key ke nakar kar dihal (401).',
      gatewayAuthFailed: 'Gateway authentication fail bhail — apna API_SERVER_KEY check kari.',
      methodNotAllowed:
        'Desktop backend o request ke nakar kar dihal (405 Method Not Allowed). OpenAmer Desktop restart karke dekhi.',
      microphonePermission: 'Microphone ke permission nakar ho gail.',
      openaiRejectedApiKey: 'OpenAI API key ke nakar kar dihal.',
      openaiTtsNeedsKey: 'OpenAI TTS ke VOICE_TOOLS_OPENAI_KEY ba OPENAI_API_KEY chahi.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ने API कुंजी को अस्वीकार कर दिया (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: 'Speech-to-text ke voice mode use kare khatir configure kari.',
      couldNotStartSession: 'Voice session shuru nahi ho payal.',
      microphoneAccessDenied: 'Microphone access nakar ho gail.',
      microphoneConstraintsUnsupported: 'Ii device microphone constraints ke support nahi kare.',
      microphoneFailed: 'Microphone fail ho gail.',
      microphoneInUse: 'Microphone pehle se dusar app me use ho rahal ba.',
      microphonePermissionDenied: 'Microphone ke permission nakar ho gail.',
      microphoneStartFailed: 'Microphone recording shuru nahi ho payal.',
      microphoneUnsupported: 'Ii runtime microphone recording ke support nahi kare.',
      noMicrophone: 'Kono microphone nahi milal.',
      noSpeechDetected: 'Kono speech detect nahi bhail.',
      playbackFailed: 'Voice playback fail ho gail.',
      recordingFailed: 'Voice recording fail ho gail.',
      transcriptionFailed: 'Voice transcription fail ho gail.',
      transcriptionUnavailable: 'आवाज ट्रांसक्रिप्शन अभी उपलब्ध नइखे।',
      tryRecordingAgain: 'फेर रिकॉर्डिंग करीं।',
      unavailable: 'आवाज उपलब्ध नइखे।'
    },
    native: {
      approvalTitle: 'मंजूरी चाहीं।',
      approveAction: 'मंजूर करीं।',
      rejectAction: 'अस्वीकार करीं।',
      inputTitle: 'इनपुट चाहीं।',
      inputBody: 'OpenAmer रउरा जवाब के इंतजार करत बा।',
      turnDoneTitle: 'OpenAmer पूरा भइल।',
      turnDoneBody: 'जवाब तैयार बा।',
      turnErrorTitle: 'टर्न फेल भइल।',
      backgroundDoneTitle: 'बैकग्राउंड टास्क पूरा भइल।',
      backgroundFailedTitle: 'बैकग्राउंड टास्क फेल भइल।',
      creditsTitle: 'क्रेडिट्स'
    },
    more: count => `${count} अउर ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} नया बदलाव ${count === 1 ? '' : 's'} उपलब्ध बा।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer क्रेडिट्स खतम।',
    fallbackMessage: 'रउरा खाता से क्रेडिट्स खतम। जारी रखे खातिर क्रेडिट्स जोड़ीं।',
    openBilling: 'बिलिंग खोलीं।',
    addCredits: 'क्रेडिट्स जोड़ीं।',
    dismiss: 'खारिज करीं।',
    titleProvider: provider => `क्रेडिट समाप्त — ${provider}`
  },
  titlebar: {
    hideSidebar: 'साइडबार छिपाईं।',
    showSidebar: 'साइडबार देखावीं',
    search: 'खोजीं',
    searchTitle: 'सेशन, व्यू आ एक्शन खोजीं',
    swapSidebarSides: 'साइडबार के साइड बदलीं',
    swapSidebarSidesTitle: 'सेशन आ फाइल ब्राउज़र के साइड बदलीं',
    hideRightSidebar: 'दाहिना साइडबार लुकावीं',
    showRightSidebar: 'दाहिना साइडबार देखावीं',
    muteHaptics: 'हैप्टिक्स म्यूट करीं',
    unmuteHaptics: 'हैप्टिक्स अनम्यूट करीं',
    openSettings: 'सेटिंग्स खोलीं',
    openStarmap: 'मेमोरी ग्राफ खोलीं',
    openKeybinds: 'कीबोर्ड शॉर्टकट',
    layoutEditor: 'लेआउट एडिटर',
    layoutEditorTitle: 'लेआउट संपादक — ⌘-क्लिक लेआउट रीसेट करत बा',
    minimize: 'छोट करीं',
    maximize: 'बड़ करीं',
    closeWindow: 'बंद करीं'
  },
  keybinds: {
    set: 'सेट',
    categories: {
      composer: 'कम्पोज़र',
      profiles: 'प्रोफाइल',
      session: 'सत्र',
      navigation: 'नेविगेशन',
      view: 'देखू'
    },
    actions: {
      'keybinds.openPanel': 'कीबोर्ड शॉर्टकट खोलीं',
      'nav.commandPalette': 'कमांड पैलेट खोलीं',
      'nav.commandCenter': 'कमांड सेंटर खोलीं',
      'nav.settings': 'सेटिंग्स खोलीं',
      'nav.profiles': 'प्रोफाइल खोलीं',
      'nav.skills': 'स्किल्स खोलीं',
      'nav.messaging': 'मैसेजिंग खोलीं',
      'nav.artifacts': 'आर्टिफैक्ट्स खोलीं',
      'nav.cron': 'शेड्यूल्ड जॉब्स खोलीं',
      'nav.agents': 'एजेंट्स खोलीं',
      'session.new': 'नया सत्र',
      'session.newTab': 'नया सत्र टैब',
      'session.newWindow': 'नया विंडो',
      'session.next': 'अगिला सत्र',
      'session.prev': 'पिछल सत्र',
      'session.slot.1': 'हालक सत्र 1 पर जा',
      'session.slot.2': 'हालक सत्र 2 पर जा',
      'session.slot.3': 'हालक सत्र 3 पर जा',
      'session.slot.4': 'हालक सत्र 4 पर जा',
      'session.slot.5': 'हालक सत्र 5 पर जा',
      'session.slot.6': 'हालक सत्र 6 पर जा',
      'session.slot.7': 'हालक सत्र 7 पर जा',
      'session.slot.8': 'हालक सत्र 8 पर जा',
      'session.slot.9': 'हालक सत्र 9 पर जा',
      'session.focusSearch': 'सत्र खोज',
      'session.togglePin': 'वर्तमान सत्र पिन/अनपिन',
      'workspace.newWorktree': 'नया वर्कट्री',
      'composer.focus': 'कंपोजर पर फोकस',
      'composer.modelPicker': 'मॉडल पिकर खोल',
      'composer.voice': 'वॉइस बातचीत शुरू/बंद',
      'view.toggleSidebar': 'सत्र साइडबार टॉगल',
      'view.toggleRightSidebar': 'फाइल ब्राउज़र टॉगल',
      'view.toggleReview': 'रिव्यू पैन टॉगल',
      'view.showFiles': 'फाइल ब्राउज़र देख',
      'view.showTerminal': 'टर्मिनल टॉगल करीं',
      'view.newTerminal': 'नया टर्मिनल',
      'view.nextTerminal': 'अगला टर्मिनल',
      'view.prevTerminal': 'पछिला टर्मिनल',
      'view.closeTerminal': 'टर्मिनल बंद करीं',
      'view.terminalSelection': 'टर्मिनल चयन कंपोज़र में भेजीं',
      'view.closeTab': 'टैब बंद करीं',
      'view.reopenTab': 'बंद टैब फेर खोलीं',
      'view.flipPanes': 'साइडबार पक्ष बदलीं',
      'appearance.toggleMode': 'लाइट / डार्क टॉगल करीं',
      'profile.default': 'डिफ़ॉल्ट प्रोफ़ाइल पर जाईं',
      'profile.switch.1': 'प्रोफ़ाइल 1 पर जाईं',
      'profile.switch.2': 'प्रोफ़ाइल 2 पर जाईं',
      'profile.switch.3': 'प्रोफ़ाइल 3 पर जाईं',
      'profile.switch.4': 'प्रोफ़ाइल 4 पर जाईं',
      'profile.switch.5': 'प्रोफ़ाइल 5 पर जाईं',
      'profile.switch.6': 'प्रोफ़ाइल 6 पर जाईं',
      'profile.switch.7': 'प्रोफ़ाइल 7 पर जाईं',
      'profile.switch.8': 'प्रोफ़ाइल 8 पर जाईं',
      'profile.switch.9': 'प्रोफ़ाइल 9 पर जाईं',
      'profile.switch.10': 'प्रोफाइल 10 पर जाईं',
      'profile.switch.11': 'प्रोफाइल 11 पर जाईं',
      'profile.switch.12': 'प्रोफाइल 12 पर जाईं',
      'profile.switch.13': 'प्रोफाइल 13 पर जाईं',
      'profile.switch.14': 'प्रोफाइल 14 पर जाईं',
      'profile.switch.15': 'प्रोफाइल 15 पर जाईं',
      'profile.switch.16': 'प्रोफाइल 16 पर जाईं',
      'profile.switch.17': 'प्रोफाइल 17 पर जाईं',
      'profile.switch.18': 'प्रोफाइल 18 पर जाईं',
      'profile.next': 'अगिला प्रोफाइल',
      'profile.prev': 'पाछिला प्रोफाइल',
      'profile.toggleAll': 'सब प्रोफाइल व्यू टॉगल करीं',
      'profile.create': 'प्रोफाइल बनाईं',
      'composer.send': 'संदेश भेजीं',
      'composer.newline': 'नई लाइन डालीं',
      'composer.steer': 'चलत टर्न स्टीयर करीं',
      'composer.queue': 'संदेश कतार में रखीं',
      'composer.sendQueued': 'अगिला कतारबद्ध टर्न भेजीं',
      'composer.mention': 'फाइल, फोल्डर, URL के संदर्भ दीं',
      'composer.slash': 'स्लैश कमांड पैलेट',
      'composer.help': 'झटपट मदद',
      'composer.history': 'पॉपओवर / इतिहास घुमाईं',
      'composer.cancel': 'पॉपओवर बंद करीं · रन रद्द करीं'
    },
    title: 'कीबोर्ड शॉर्टकट',
    search: 'शॉर्टकट खोजीं…',
    rebind: 'रीबाइंड करीं',
    reset: 'डिफ़ॉल्ट पर रीसेट करीं',
    resetAll: 'सब रीसेट करीं',
    pressKey: 'कोनो की दबाईं…',
    subtitle: open => `रीबाइंड करने के लिए शॉर्टकट पर क्लिक करें · ${open} इस पैनल को फिर से खोलता है।`,
    conflictWith: label => `“${label}” से भी जुड़ा है`
  },
  language: {
    label: 'भाषा',
    description: 'डेस्कटॉप इंटरफेस खातिर भाषा चुनीं।',
    saving: 'भाषा सहेजल जा रहल बा…',
    saveError: 'भाषा अपडेट नइखे भइल',
    switchTo: 'भाषा बदलीं',
    searchPlaceholder: 'भाषा खोजीं…',
    noResults: 'कोनो भाषा नइखे मिलल'
  },
  settings: {
    closeSettings: 'सेटिंग्स बंद करीं',
    exportConfig: 'कॉन्फ़िग एक्सपोर्ट करीं',
    importConfig: 'कॉन्फ़िग इंपोर्ट करीं',
    resetToDefaults: 'डिफ़ॉल्ट पर रीसेट करीं',
    resetConfirm: 'सब सेटिंग्स के OpenAmer डिफ़ॉल्ट पर रीसेट करीं?',
    exportFailed: 'एक्सपोर्ट नइखे भइल',
    resetFailed: 'रीसेट नइखे भइल',
    nav: {
      providers: 'प्रोवाइडर',
      providerAccounts: 'खाता',
      providerApiKeys: 'API कुंजी',
      providerCustomEndpoints: 'कस्टम एंडपॉइंट',
      gateway: 'गेटवे',
      apiKeys: 'टूल्स आ की',
      keybinds: 'कीबोर्ड शॉर्टकट',
      keysTools: 'टूल्स',
      keysSettings: 'सेटिंग्स',
      archivedChats: 'आर्काइव चैट',
      about: 'बारे में',
      billing: 'बिलिंग',
      notifications: 'नोटिफिकेशन',
      plugins: 'प्लगइन्स',
      mcp: 'MCP',
      groups: {
        chat: 'चैट आ जवाब',
        connect: 'पहुँच आ कुंजी',
        behavior: 'व्यवहार',
        surface: 'इंटरफेस',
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
        moa: 'एजेंट मिश्रण'
      }
    },
    plugins: {
      title: 'डेस्कटॉप प्लगइन्स',
      blurb:
        'ई ऐप में लोड होखे वाला UI एक्सटेंशन — बिल्ड के साथ बंडल कइल, भा desktop-plugins फ़ोल्डर में डालल गइल (ओकरा में से भी जे OpenAmer लिखेला). डिसेबल कइला से प्लगइन लाइव अनलोड हो जाला आ रीस्टार्ट के बाद भी बना रहेला.',
      openFolder: 'प्लगइन्स फ़ोल्डर खोलीं',
      rescan: 'फिर स्कैन करीं',
      reveal: 'फ़ाइल मैनेजर में देखीं',
      enable: 'चालू करीं',
      disable: 'बंद करीं',
      failed: 'फेल भइल',
      empty: 'अभी कोनो डेस्कटॉप प्लगइन इंस्टॉल नइखे भइल।',
      kinds: {
        bundled: 'बंडल कइल',
        disk: 'डिस्क पर',
        runtime: 'रनटाइम'
      },
      count: n => `${n} इंस्टॉल भइल`,
      manage: 'एजेंट प्लगइन प्रबंधन'
    },
    notifications: {
      title: 'नोटिफिकेशन',
      intro: 'नेटिव डेस्कटॉप नोटिफिकेशन, इन-ऐप टोस्ट से अलग। ई डिवाइस-लोकल बा — हर कंप्यूटर आपन सेटिंग रखेला।',
      enableAll: 'नोटिफिकेशन चालू करीं',
      enableAllDesc: 'मास्टर स्विच। नीचे के हर नोटिफिकेशन शांत करे खातिर एकरा बंद करीं।',
      focusedHint: 'पूरा होखे के अलर्ट खाली तब चलता जब OpenAmer बैकग्राउंड में होला।',
      kinds: {
        approval: {
          label: 'मंजूरी जरूरी',
          description: 'एगो कमांड रउरा मंजूरी भा अस्वीकार करे के इंतजार करत बा।'
        },
        input: {
          label: 'इनपुट जरूरी',
          description: 'OpenAmer एगो सवाल पूछलस भा पासवर्ड भा सीक्रेट चाहेला।'
        },
        turnDone: {
          label: 'जवाब तैयार',
          description: 'एगो टर्न पूरा भइल जब OpenAmer बैकग्राउंड में रहे।'
        },
        turnError: {
          label: 'टर्न फेल',
          description: 'एगो टर्न एगो एरर के साथ खतम भइल।'
        },
        backgroundDone: {
          label: 'बैकग्राउंड टास्क पूरा भइल',
          description: 'बैकग्राउंड में चलल टर्मिनल कमांड पूरा भइल।'
        },
        credits: {
          label: 'क्रेडिट अलर्ट',
          description: 'क्रेडिट पहुँच रुकल बा या बहाल भइल बा।'
        }
      },
      test: 'टेस्ट नोटिफिकेशन भेजीं',
      testTitle: 'OpenAmer',
      testBody: 'नोटिफिकेशन काम करत बा।',
      testSent: 'टेस्ट भेजल गइल। अगर कुछ नइखे देखात, त अपन OS नोटिफिकेशन अनुमति आ Focus/Do Not Disturb जाँचीं।',
      testUnsupported: 'ई सिस्टम नेटिव नोटिफिकेशन के सपोर्ट नइखे करत।',
      completionSoundTitle: 'कम्प्लीशन साउंड',
      completionSoundDesc: 'जब एजेंट के टर्न खतम होला तब बाजेला। एगो प्रीसेट चुनीं आ इहाँ प्रीव्यू करीं।',
      completionSoundPreview: 'प्रीव्यू'
    },
    sections: {
      model: 'मॉडल',
      chat: 'चैट',
      appearance: 'दिखावट',
      workspace: 'वर्कस्पेस',
      safety: 'सुरक्षा',
      memory: 'मेमोरी आ कॉन्टेक्स्ट',
      voice: 'आवाज',
      advanced: 'एडवांस'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop के बारे में',
      config: 'सेटिंग्स खोजीं...',
      gateway: 'गेटवे कनेक्शन...',
      keys: 'API keys खोजीं...',
      mcp: 'MCP server खोजीं...',
      sessions: 'संग्रहित सत्र खोजीं...'
    },
    modeOptions: {
      light: {
        label: 'हल्का',
        description: 'चमकीला डेस्कटॉप सतह'
      },
      dark: {
        label: 'गहरा',
        description: 'कम चमक वाला कार्यक्षेत्र'
      },
      system: {
        label: 'सिस्टम',
        description: 'OS रूप अपनाईं'
      }
    },
    appearance: {
      title: 'दिखावट',
      intro:
        'ई खाली डेस्कटॉप डिस्प्ले प्राथमिकता हीं। मोड चमक नियंत्रित करेला; थीम एक्सेंट पैलेट आ चैट सतह स्टाइल नियंत्रित करेला।',
      colorMode: 'रंग मोड',
      colorModeDesc: 'एकटा फिक्स्ड मोड चुनीं या OpenAmer के अपना सिस्टम सेटिंग पालन करे दीं।',
      toolViewTitle: 'टूल कॉल प्रदर्शन',
      toolViewDesc: 'प्रोडक्ट कच्चा टूल पेलोड लुकाएला; टेक्निकल पूरा इनपुट/आउटपुट देखावेला।',
      uiScaleTitle: 'UI स्केल',
      translucencyTitle: 'विंडो पारदर्शिता',
      translucencyDesc: 'पूरा विंडो से अपना डेस्कटॉप देखीं। खाली macOS आ Windows खातिर।',
      backdropTitle: 'चैट बैकड्रॉप',
      backdropDesc: 'बातचीत के पीछे धुँधला मूर्ति चित्र।',
      embedsTitle: 'इनलाइन एम्बेड',
      embedsDesc:
        'रिच प्रीव्यू थर्ड-पार्टी साइट से लोड होला (YouTube, X, …)। पूछीं हर एक के अनुमति दिहले तक प्लेसहोल्डर देखावेला; हमेशा ओकरा अपने से लोड करेला; बंद सादा लिंक रखेला।',
      embedsAsk: 'पूछीं',
      embedsAlways: 'हमेशा',
      embedsOff: 'बंद',
      product: 'उत्पाद',
      productDesc: 'संक्षिप्त सारांश के साथ मानव-अनुकूल टूल गतिविधि।',
      technical: 'तकनीकी',
      technicalDesc: 'कच्चा टूल args/results आ निचला स्तर के विवरण सामिल करीं।',
      themeTitle: 'थीम',
      themeDesc: 'खाली डेस्कटॉप पैलेट। चुनल मोड ऊपर लागू होला।',
      installTitle: 'VS Code से इंस्टॉल करीं',
      installDesc:
        'मार्केटप्लेस एक्सटेंशन id पेस्ट करीं (जैसे dracula-theme.theme-dracula) एकर रंग थीम के डेस्कटॉप पैलेट में बदले खातिर।',
      installButton: 'इंस्टॉल करीं',
      installing: 'इंस्टॉल हो रहल बा…',
      installError: 'ऊ थीम इंस्टॉल ना हो सकल।',
      removeTheme: 'थीम हटाईं',
      importedBadge: 'इम्पोर्ट कइल',
      pet: {
        title: 'पालतू',
        intro:
          'एगो एनिमेटेड petdex मैस्कॉट अपनाईं जे ऐप के ऊपर तैरत रहे आ OpenAmer जवन करत बा ओकरा पर प्रतिक्रिया दे — टूल चले समय दौड़े, सफलता पर जश्न मनावे, गलती पर मुंह बनावे।',
        restartHint:
          'पेट्स के जल्दी रीस्टार्ट चाहीं — चालू ऐप ई फीचर जुड़ला से पहिले शुरू भइल रहे। OpenAmer बंद करके फेर खोलीं, फिर इहाँ वापस आईं।',
        on: 'चालू',
        off: 'बंद',
        scaleTitle: 'साइज',
        scaleDesc: 'तैरत मैस्कॉट के साइज बदलीं। हर जगह तुरंत लागू होई।',
        roamTitle: 'घूमे',
        roamDesc: 'पेट के खाली समय में खुद से विंडो में घूमे दीं।',
        chooseTitle: 'पेट चुनीं',
        chooseDesc: 'एगो चुनला पर ई इंस्टॉल होई (जरूरत होखे तो) आ सक्रिय हो जाई।',
        searchPlaceholder: 'पेट खोजीं…',
        unreachable: 'petdex गैलरी तक ना पहुँचल जा सकल। अपना कनेक्शन जाँचीं आ ई पेज फेर खोलीं।',
        installedTag: 'इंस्टॉल',
        generatedTag: 'जनरेट कइल',
        deleteBody: 'ई पेट के हमेशा के लिए डिलीट कर दी। एकरा फेर इंस्टॉल ना कइल जा सके।',
        deleteConfirm: 'डिलीट',
        renameTitle: 'पेट के नाम बदलीं',
        renamePlaceholder: 'अपना पेट के नाम दीं',
        renameSave: 'सेव',
        noneAvailable: 'अभी चालू करे खातिर कवनो पेट उपलब्ध नइखे।',
        turnOnFailed: 'पालतू के चालू नइखीं कर सकलीं।',
        turnOffFailed: 'पालतू के बंद नइखीं कर सकलीं।',
        noMatch: query => `कोई भी पेट "${query}" से मेल नहीं खाता।`,
        countCapped: (cap, total) => `${cap} देखावल बा ${total} में — खोजबे खातिर टाइप करीं।`,
        count: n => `${n} पालतू${n === 1 ? '' : 's'}।`,
        uninstall: name => `Uninstall ${name}`,
        delete: name => `Delete ${name}`,
        deleteTitle: name => `${name} हटाएँ?`,
        rename: name => `${name} का नाम बदलें`,
        exportPet: name => `${name} एक्सपोर्ट करीं`,
        adoptFailed: slug => `${slug} को गोद नहीं लिया जा सका`,
        uninstallFailed: slug => `${slug} को अनइंस्टॉल नहीं किया जा सका`,
        renameFailed: slug => `${slug} का नाम नहीं बदला जा सका`,
        exportFailed: slug => `${slug} को एक्सपोर्ट नहीं किया जा सका`
      },
      uiScaleDesc: (percent: number) =>
        `पूरे ऐप में टेक्स्ट और कंट्रोल को स्केल करता है। Cmd/Ctrl के साथ +, - और 0 भी काम करते हैं। वर्तमान: ${percent}%.`,
      embedsReset: (count: number) => `${count} रीसेट अनुमति देल ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} प्रोफाइल के लिए सहेजा गया — प्रत्येक प्रोफाइल का अपना थीम होता है।`,
      installPlaceholder: 'प्रकाशक.विस्तार',
      installed: name => `“${name}” इंस्टॉल किया गया।`,
      themeDescriptions: {
        cyberpunk: 'काला पर नियोन हरियर — मैट्रिक्स टर्मिनल',
        ember: 'गरम क्रिमसन आ ब्रॉन्ज़ — फोर्ज वाइब्स',
        midnight: 'गहिरा नीला-बैंगनी, ठंढा एक्सेंट के साथ',
        mono: 'साफ ग्रेस्केल — न्यूनतम आ केंद्रित',
        openamer: 'ग्लास न्यूट्रल्स आ OpenAmer नीला एक्सेंट के साथ',
        'openamer-2026': 'उदासीन ग्रे, निकट-काले क्रियाएँ, पिल कंपोज़र — 2026 का मानक',
        slate: 'शीतल स्लेट नीला — विकासक के लिए केंद्रित थीम',
        'openamer-2027': 'परतदार कागज कैनवास, अब्सीडियन काला, एक नीला संकेत — 2027 के मानक'
      },
      themeSearchPlaceholder: 'अपनी थीम या VS Code Marketplace खोजें…',
      themeMarketplaceTag: 'VS Code Marketplace से'
    },
    about: {
      heading: 'OpenAmer डेस्कटॉप',
      versionUnavailable: 'संस्करण उपलब्ध नइखे।',
      updates: 'अपडेट',
      checkNow: 'अब जाँचीं',
      checking: 'जाँच हो रहल बा…',
      seeWhatsNew: 'देखीं का नया बा',
      updateNow: 'अब अपडेट करीं',
      releaseNotes: 'रिलीज नोट',
      onLatest: 'रउरा नवीनतम संस्करण पर बानी।',
      installing: 'अभी एगो अपडेट इंस्टॉल हो रहल बा।',
      cantUpdate: 'ई बिल्ड ऐप के अंदर से खुद के अपडेट नइखे कर सकत।',
      cantReach: 'अपडेट सर्वर तक नइखीं पहुँच सकलीं।',
      tapCheck: 'अपडेट खोजे खातिर "अब जाँचीं" पर टैप करीं।',
      justNowSuffix: '· अभी-अभी',
      automaticUpdates: 'स्वचालित अपडेट',
      automaticUpdatesDesc: 'OpenAmer बैकग्राउंड में अपने आप अपडेट खोजत बा आ तैयार होखे पर रउरा के बताई।',
      never: 'कबो ना',
      justNow: 'अभी-अभी',
      version: value => `संस्करण ${value}`,
      updateReady: count => `नया अपडेट तैयार बा (${count} परिवर्तन${count === 1 ? '' : 's'} शामिल बा)।`,
      lastChecked: age => `अंतिम बार ${age} को चेक किया गया`,
      branchCommit: (branch, commit) => `ब्रांच ${branch} · कमिट ${commit}`,
      minAgo: count => `${count} मिनट पहिले`,
      hoursAgo: count => `${count} घंटा पहिले`,
      daysAgo: count => `${count} दिन पहिले`
    },
    config: {
      none: 'कवनो नइखे',
      noneParen: '(कवनो नइखे)',
      builtinOnly: 'खाली बिल्ट-इन',
      notSet: 'सेट नइखे',
      commaSeparated: 'कॉमा से अलग मान',
      loading: 'OpenAmer कॉन्फ़िगरेशन लोड हो रहल बा...',
      emptyTitle: 'कॉन्फ़िगर करे खातिर कुछ नइखे',
      emptyDesc: 'एह हिस्सा में कवनो बदले वाली सेटिंग नइखे।',
      failedLoad: 'सेटिंग्स लोड नइखे भइल',
      autosaveFailed: 'ऑटोसेव फेल भइल',
      imported: 'कॉन्फ़िग इम्पोर्ट भइल',
      invalidJson: 'गलत कॉन्फ़िग JSON',
      keepAwakeTitle: 'कंप्यूटर जगल रखीं',
      keepAwakeDesc: 'एह मशीन के एतना लंबा सोए से रोकीं या रात भर के रन चलत रहे। डिस्प्ले अभहूँ मंद हो सकेला।'
    },
    credentials: {
      pasteKey: 'की पेस्ट करीं',
      optional: 'वैकल्पिक',
      enterValueFirst: 'पहिले कवनो मान डालीं।',
      couldNotSave: 'क्रेडेंशियल सेव नइखे भइल।',
      remove: 'हटावीं',
      getKey: 'की लीं',
      saving: 'सहेजत बा',
      pasteLabelKey: label => `${label} कुंजी पेस्ट करें`
    },
    envActions: {
      credentialActions: 'क्रेडेंशियल काज',
      manageInKeys: 'API Keys में मैनेज करीं',
      docs: 'डॉक्स',
      hideValue: 'वैल्यू छुपाईं',
      revealValue: 'वैल्यू देखाईं',
      replace: 'बदलीं',
      set: 'सेट करीं',
      clear: 'साफ करीं',
      actionsFor: label => `${label} के लिए क्रियाएं`
    },
    gateway: {
      loading: 'गेटवे सेटिंग्स लोड हो रहल बा...',
      unavailableTitle: 'गेटवे सेटिंग्स उपलब्ध नइखे',
      unavailableDesc: 'डेस्कटॉप IPC ब्रिज गेटवे सेटिंग्स नइखे देखावत।',
      title: 'गेटवे कनेक्शन',
      envOverride: 'env ओवरराइड',
      intro:
        'OpenAmer Desktop डिफ़ॉल्ट से अपना लोकल गेटवे शुरू करेला। जब आप ई ऐप से दूसर मशीन पर या भरोसेमंद प्रॉक्सी के पीछे चल रहल OpenAmer बैकएंड नियंत्रित करे चाहीं, तब रिमोट गेटवे इस्तेमाल करीं। नीचे से प्रोफाइल चुनीं जेकरा अपना रिमोट होस्ट मिले।',
      appliesTo: 'लागू होला',
      allProfiles: 'सब प्रोफाइल',
      defaultConnection: 'हर ऊ प्रोफाइल खातिर डिफ़ॉल्ट कनेक्शन जेकरा अपना ओवरराइड नइखे।',
      envOverrideTitle: 'एनवायरनमेंट वेरिएबल ई डेस्कटॉप सेशन कंट्रोल कर रहल बाड़ें।',
      envOverrideDesc:
        'नीचे सहेजल सेटिंग इस्तेमाल करे खातिर OPENAMER_DESKTOP_REMOTE_URL आ OPENAMER_DESKTOP_REMOTE_TOKEN अनसेट करीं।',
      modeTitle: 'कनेक्शन मोड',
      localTitle: 'लोकल गेटवे',
      localDesc: 'localhost पर निजी OpenAmer बैकएंड शुरू करीं। ई डिफ़ॉल्ट बा आ ऑफलाइन चलेला।',
      inheritTitle: 'डिफ़ॉल्ट गेटवे इस्तेमाल करीं',
      inheritDesc: 'ई प्रोफाइल के ओवरराइड हटाईं आ डिफ़ॉल्ट कनेक्शन इस्तेमाल करीं।',
      remoteTitle: 'रिमोट गेटवे',
      remoteDesc: 'ई डेस्कटॉप शेल के रिमोट OpenAmer बैकएंड से जोड़ीं।',
      remoteAuthHint:
        'होस्टेड गेटवे OAuth भा यूजरनेम आ पासवर्ड इस्तेमाल करेलें; सेल्फ-होस्टेड सत्र टोकन इस्तेमाल क सकेलें।',
      cloudDesc:
        'OpenAmer Cloud में एक बेर साइन इन करीं आ अपना खाता के एजेंट में से चुनीं — पेस्ट करे खातिर कवनो URL नइखे।',
      cloudSignIn: 'OpenAmer Cloud में साइन इन करीं',
      cloudSignedIn: 'OpenAmer Cloud में साइन इन हो गइल बा',
      cloudNeedsSignIn: 'अपना खाता के एजेंट खोजे खातिर OpenAmer Cloud में साइन इन करीं।',
      cloudSignedInDesc: 'रउरा साइन इन बानी। नीचे से एकरा एजेंट चुनीं; सत्र अपने आप रिफ्रेश हो जाई।',
      cloudAgentsTitle: 'रउरा के एजेंट',
      cloudOrgPickerTitle: 'एक संगठन चुनीं',
      cloudOrgSelect: 'चुनीं',
      cloudOrgChange: 'संगठन बदलीं',
      cloudLoadingAgents: 'रउरा के एजेंट लोड हो रहल बा…',
      cloudNoAgents: {
        before: 'Ehi account par kono agent na milal. Ekta banao',
        after: ', phir refresh karo.',
        linkText: 'OpenAmer पोर्टल'
      },
      cloudConnecting: 'Connect ho rahal ba…',
      cloudDiscoverFailed: 'Aapke OpenAmer Cloud agents load na ho payal',
      cloudConnectFailed: 'Ohi agent se connect na ho payal',
      cloudSignInFailed: 'OpenAmer Cloud sign-in fail ho gel',
      cloudSignedOutTitle: 'OpenAmer Cloud se sign out ho gel',
      cloudSignedOutMessage: 'OpenAmer Cloud session clear ho gel.',
      cloudAgentProvisioning: 'Provisioning ho rahal ba…',
      remoteUrlDesc: 'Remote dashboard backend khatir base URL. Path prefix support ba, jaise /openamer.',
      probing: 'Ii gateway kaise authenticate karela, check ho rahal ba…',
      probeError: 'Ii gateway tak abhi pahunch na gel. URL check karo — jab ii respond karee tab auth method dekhai.',
      signedIn: 'Sign in ho gel',
      signOut: 'साइन आउट',
      authTitle: 'प्रमाणीकरण',
      authSignedInPassword:
        'ई गेटवे यूज़रनेम अउर पासवर्ड के इस्तेमाल करेला। रउआ साइन इन बानी; सेशन अपने आप रिफ्रेश होला।',
      authSignedInOauth: 'ई गेटवे OAuth के इस्तेमाल करेला। रउआ साइन इन बानी; सेशन अपने आप रिफ्रेश होला।',
      authNeedsPassword:
        'ई गेटवे यूज़रनेम अउर पासवर्ड के इस्तेमाल करेला। ई डेस्कटॉप ऐप के अधिकृत करे खातिर साइन इन करीं।',
      tokenTitle: 'सेशन टोकन',
      tokenDesc: 'REST अउर WebSocket एक्सेस खातिर डैशबोर्ड सेशन टोकन। सहेजल टोकन रखे खातिर खाली छोड़ीं।',
      savedToken: 'सहेजल',
      pasteSessionToken: 'सेशन टोकन पेस्ट करीं',
      testRemote: 'रिमोट टेस्ट करीं',
      saveForRestart: 'अगिला रीस्टार्ट खातिर सहेजीं',
      saveAndReconnect: 'सहेजीं आ फिर कनेक्ट करीं',
      diagnostics: 'डायग्नोस्टिक्स',
      diagnosticsDesc: 'अपना फाइल मैनेजर में desktop.log खोलीं — जब गेटवे शुरू ना होखे तब काम आवेला।',
      openLogs: 'लॉग खोलीं',
      incompleteTitle: 'रिमोट गेटवे अधूरा बा',
      incompleteSignIn: 'रिमोट पर स्विच करे से पहिले रिमोट URL डालीं अउर साइन इन करीं।',
      incompleteToken: 'रिमोट पर स्विच करे से पहिले रिमोट URL अउर सेशन टोकन डालीं।',
      incompleteSignInTest: 'टेस्ट करे से पहिले रिमोट URL डालीं अउर साइन इन करीं।',
      incompleteTokenTest: 'टेस्ट करे से पहिले रिमोट URL अउर सेशन टोकन डालीं।',
      enterUrlFirst: 'पहिले रिमोट URL डालीं।',
      restartingTitle: 'गेटवे कनेक्शन फेर से शुरू हो रहल बा',
      savedTitle: 'गेटवे सेटिंग्स सहेजाइल गइल',
      restartingMessage: 'OpenAmer Desktop सहेजाइल सेटिंग्स से फेर जुड़ जाई — शेल खुलल रही।',
      savedMessage: 'अगिला रीस्टार्ट खातिर सहेजाइल।',
      reachableTitle: 'रिमोट गेटवे पहुँच में बा',
      signedOutTitle: 'साइन आउट हो गइल',
      signedOutMessage: 'रिमोट गेटवे सत्र मिटा देल गइल।',
      failedLoad: 'गेटवे सेटिंग्स लोड ना हो पवलक',
      signInFailed: 'साइन इन फेल भइल',
      signOutFailed: 'साइन आउट फेल भइल',
      testFailed: 'रिमोट गेटवे जाँच फेल भइल',
      applyFailed: 'गेटवे सेटिंग्स लागू ना हो पवलक',
      saveFailed: 'गेटवे सेटिंग्स सहेज ना सकलीं',
      sshTitle: 'SSH से जुड़ीं',
      sshDesc:
        'OpenAmer रिमोट पर SSH से चालू होला आ एह ऐप तक टनल होला — खुद कुछ शुरू भा एक्सपोज करे के जरूरत नइखे। होस्ट पर काम करे वाला की-आधारित SSH एक्सेस चाहीं।',
      sshTrustHint: 'पहिला देखावल गइल होस्ट की पर भरोसा कइल जाला आ पिन कइल जाला; बाद के बदलाव फेल-क्लोज हो जाला।',
      sshHostTitle: 'होस्ट',
      sshHostDesc: 'user@host, भा ~/.ssh/config से Host उपनाम।',
      sshHostPick: 'होस्ट चुनीं…',
      sshHostPickTitle: 'होस्ट',
      sshHostPickDesc: '~/.ssh/config से होस्ट उपनाम, या कस्टम चुनके टाइप करीं।',
      sshHostCustom: 'कस्टम (मैन्युअल टाइप करीं)…',
      sshUserTitle: 'यूज़र',
      sshUserDesc: 'खाली = ~/.ssh/config या आपके वर्तमान यूज़र।',
      sshUserPlaceholder: '~/.ssh/config से',
      sshPortTitle: 'पोर्ट',
      sshPortDesc: 'खाली = 22 या ~/.ssh/config के पोर्ट।',
      sshKeyTitle: 'आइडेंटिटी फाइल',
      sshKeyDesc: 'प्राइवेट की पथ। खाली = ssh-agent या ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer पथ (वैकल्पिक)',
      sshOpenAmerPathDesc: 'रिमोट openamer बाइनरी के पूरा पथ। खाली = ऑटो-डिटेक्ट।',
      sshOpenAmerPathPlaceholder: 'ऑटो-डिटेक्ट',
      sshTestConnection: 'SSH जाँचीं',
      sshConnect: 'कनेक्ट करीं',
      sshButtonsHint: 'सेव अगली बार खुलला पर लागू होई। कनेक्ट अभी फेर से जुड़ी।',
      sshIncompleteHost: 'कनेक्ट करे से पहिले SSH होस्ट डालीं।',
      sshErrUnreachable: 'SSH से ओह होस्ट तक नहीं पहुँचल गइल। होस्ट, पोर्ट आ अपन नेटवर्क जाँचीं।',
      sshErrAuth:
        'SSH ऑथेंटिकेशन फेल हो गइल। अपन की ssh-agent (ssh-add) में लोड करीं या ~/.ssh/config में IdentityFile सेट करीं — OpenAmer ssh गैर-इंटरैक्टिव रूप से चलावेला।',
      sshErrHostKey:
        'पिछली बार जुड़ला के बाद होस्ट की बदल गइल बा। जाँचीं कि ई अपेक्षित बा, फेर ssh-keygen -R <host> चलाईं आ फेर से कनेक्ट करीं।',
      sshErrNotInstalled:
        'रिमोट होस्ट पर OpenAmer इंस्टॉल नइखे। हुँवा इंस्टॉल करीं (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) या OpenAmer पाथ सेट करीं।',
      sshErrPlatform:
        'रिमोट प्लेटफ़ॉर्म सपोर्ट नइखे। OpenAmer Desktop SSH मोड Linux, macOS, आ Windows रिमोट होस्ट के सपोर्ट करेला।',
      sshErrTimeout: 'SSH कनेक्शन टाइम आउट हो गइल। होस्ट ना पहुँचले जोग या सुतल हो सकेला।',
      sshErrUpdateRequired: 'Desktop SSH से जुड़े से पहिले रिमोट होस्ट पर OpenAmer अपडेट करीं।',
      sshErrUnknown: 'SSH कनेक्शन फेल हो गइल।',
      profileConnection: profile =>
        `कनेक्शन का उपयोग केवल तब किया जाता है जब “${profile}” सक्रिय प्रोफाइल हो। इसके ओवरराइड को हटाने के लिए 'डिफ़ॉल्ट गेटवे का उपयोग करें' चुनें।`,
      cloudTitle: 'OpenAmer क्लाउड',
      cloudSignInTitle: 'OpenAmer क्लाउड',
      cloudOrgRole: role => `Role: ${role}`,
      cloudRefresh: 'रीफ्रेश',
      cloudConnect: 'कनेक्ट',
      cloudConnectedTitle: 'कनेक्टेड',
      cloudConnectedPill: 'कनेक्टेड',
      cloudConnectedTo: name => `${name} से जुड़ा।`,
      cloudStatusLabel: status => `स्थिति: ${status}`,
      remoteUrlTitle: 'रिमोट URL',
      signIn: 'साइन इन',
      signInWith: provider => `${provider} के साथ साइन इन करें`,
      authNeedsOauth: provider =>
        `यह गेटवे OAuth का उपयोग करता है। इस डेस्कटॉप ऐप को अधिकृत करने के लिए ${provider} के साथ साइन इन करें।`,
      existingToken: value => `मौजूदा टोकन ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} से जुड़ा${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `पहुँच योग्य: ${host} (${platform}) — OpenAmer मिला`
    },
    keys: {
      loading: 'API की आ क्रेडेंशियल लोड हो रहल बा...',
      failedLoad: 'API की लोड ना हो पवलक',
      empty: 'एह श्रेणी में अभी कुछ कॉन्फ़िगर नइखे।'
    },
    mcp: {
      loading: 'MCP सर्वर लोड हो रहल बा...',
      failedLoad: 'MCP कॉन्फ़िग लोड ना हो पवलक',
      nameRequiredTitle: 'नाम जरूरी बा',
      nameRequiredMessage: 'एह MCP सर्वर के एगो कॉन्फ़िग की दीं।',
      objectRequired: 'सर्वर कॉन्फ़िग JSON ऑब्जेक्ट होखे के चाहीं',
      invalidJson: 'अमान्य MCP JSON',
      saveFailed: 'सेव फेल हो गइल',
      removeFailed: 'हटावल फेल हो गइल',
      gatewayUnavailableTitle: 'गेटवे उपलब्ध नइखे',
      gatewayUnavailableMessage: 'MCP रीलोड करे से पहिले गेटवे फेर से कनेक्ट करीं।',
      reloadedTitle: 'MCP टूल्स रीलोड हो गइल',
      reloadedMessage: 'नया टूल स्कीमा नया टर्न पर लागू होखेला।',
      reloadFailed: 'MCP रीलोड फेल भइल',
      savedTitle: 'MCP सर्वर सेव भइल',
      newServer: 'नया सर्वर',
      reload: 'MCP रीलोड करीं',
      reloading: 'रीलोड हो रहल बा...',
      emptyTitle: 'कोनो MCP सर्वर नइखे',
      emptyDesc: 'MCP tools देखावे खातिर stdio भा HTTP सर्वर जोड़ीं.',
      disabled: 'बंद',
      editServer: 'सर्वर एडिट करीं',
      name: 'नाम',
      serverJson: 'सर्वर JSON',
      remove: 'हटावीं',
      saveServer: 'सर्वर सेव करीं',
      test: 'कनेक्शन टेस्ट करीं',
      testing: 'टेस्ट हो रहल बा...',
      testFailed: 'कनेक्शन फेल भइल',
      tabServers: 'सर्वर सब',
      tabCatalog: 'कैटलॉग',
      catalogLoading: 'MCP कैटलॉग लोड हो रहल बा...',
      catalogLoadFailed: 'MCP कैटलॉग लोड फेल भइल',
      catalogEmpty: 'कोनो कैटलॉग एंट्री उपलब्ध नइखे.',
      catalogInstalled: 'इंस्टॉल भइल',
      catalogEnabled: 'चालू',
      catalogNeedsInstall: 'बिल्ड के जरूरत बा',
      catalogInstall: 'इंस्टॉल करीं',
      catalogInstalling: 'इंस्टॉल हो रहल बा...',
      catalogEnvRequired: 'इंस्टॉल करे से पहिले जरूरी मान भरीं.',
      statusConnecting: 'कनेक्ट हो रहल बा…',
      statusNeedsAuth: 'प्रमाणीकरण के जरूरत बा',
      statusError: 'गलती',
      statusOff: 'बंद',
      allServers: 'सब सर्वर',
      authenticatedTitle: 'प्रमाणित',
      waitingForBrowser: 'ब्राउज़र खातिर इंतजार कर रहल बा…',
      authenticate: 'प्रमाणीकरण करीं',
      unsavedConnect: 'सेव नइखे भइल — कनेक्ट करे खातिर mcp.json सेव करीं.',
      noOutput: 'अभी कोनो आउटपुट नइखे.',
      savedMessage: name => `${name} MCP रीलोड के बाद लागू होला।`,
      testOk: count => `जुड़ल बा — ${count} उपकरण${count === 1 ? '' : 's'} उपलब्ध बा`,
      enableServer: name => `${name} सक्षम करें`,
      disableServer: name => `${name} अक्षम करें`,
      serverEnabled: name => `${name} सक्षम बा — नया सत्र पर लागू होला।`,
      serverDisabled: name => `${name} अक्षम बा — नया सत्र पर लागू होला।`,
      toggleFailed: name => `${name} को टॉगल करने में विफल`,
      catalogInstallStarted: name => `${name} इंस्टॉल किया जा रहा है... पूरा होने पर नए सत्रों पर लागू होगा।`,
      catalogInstallFailed: name => `${name} इंस्टॉल करने में विफल`,
      catalogEnvPrompt: name => `${name} के क्रेडेंशियल चाही`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} सक्षम बा`,
      authenticatedMessage: (server, count) => `${server}: ${count} टूल`,
      enableTool: tool => `${tool} सक्षम करें`,
      disableTool: tool => `${tool} अक्षम करें`
    },
    model: {
      loading: 'मॉडल कॉन्फ़िगरेशन लोड हो रहल बा...',
      appliesDesc: 'नया सेशन पर लागू होई. सक्रिय चैट हॉट-स्वैप करे खातिर कंपोज़र में मॉडल पिकर इस्तेमाल करीं.',
      provider: 'प्रोवाइडर',
      model: 'मॉडल',
      applying: 'लागू हो रहल बा...',
      defaultsLabel: 'डिफ़ॉल्ट',
      reasoning: 'तर्क',
      reasoningOff: 'बंद',
      defaultsFailed: 'मॉडल डिफ़ॉल्ट सहेजल ना गइल',
      auxiliaryTitle: 'सहायक मॉडल सभ',
      resetAllToMain: 'सब के मुख्य पर रीसेट करीं',
      auxiliaryDesc: 'सहायक टास्क डिफ़ॉल्ट से मुख्य मॉडल पर चलेला। कवनो टास्क खातिर अलग मॉडल दीं, ओवरराइड खातिर।',
      setToMain: 'मुख्य पर सेट करीं',
      change: 'बदलीं',
      autoUseMain: 'ऑटो · मुख्य मॉडल इस्तेमाल करीं',
      providerDefault: '(प्रदाता डिफ़ॉल्ट)',
      fallbackAdd: 'फ़ॉलबैक जोड़ीं',
      fallbackEmpty: 'कवनो फ़ॉलबैक मॉडल नइखे — डिफ़ॉल्ट मॉडल इस्तेमाल होला जब तक ऊ फेल ना होखे।',
      notInCatalog: 'ई प्रदाता के मॉडल लिस्ट में नइखे — कॉल बैकअप पर फ़ॉलबैक हो सकेला।',
      tasks: {
        vision: {
          label: 'विज़न',
          hint: 'छवि विश्लेषण'
        },
        web_extract: {
          label: 'वेब एक्सट्रैक्ट',
          hint: 'पेज सारांश'
        },
        compression: {
          label: 'संपीड़न',
          hint: 'संदर्भ संकुचन'
        },
        skills_hub: {
          label: 'कौशल हब',
          hint: 'कौशल खोज'
        },
        approval: {
          label: 'स्वीकृति',
          hint: 'स्मार्ट ऑटो-स्वीकृति'
        },
        mcp: {
          hint: 'MCP टूल रूटिंग',
          label: 'MCP'
        },
        title_generation: {
          label: 'शीर्षक जनरेशन',
          hint: 'सत्र शीर्षक'
        },
        curator: {
          label: 'क्यूरेटर',
          hint: 'कौशल-उपयोग समीक्षा'
        }
      },
      moaDesc:
        'नामित प्रीसेट कॉन्फ़िगर करें जो Mixture of Agents प्रोवाइडर के अंतर्गत मॉडल के रूप में दिखाई देते हैं। एग्रीगेटर ही कार्यरत मॉडल है - यह टूल लूप का हर चरण चलाता है और रन की अधिकांश लागत उसके प्रोवाइडर को बिल की जाती है।',
      staleAux: (count, names, provider) =>
        `${count} सहायक कार्य${count === 1 ? '' : 's'} (${names}) अब भी ${provider} पर चलते हैं, आपके मुख्य मॉडल पर नहीं।`,
      otherProviders: 'अन्य प्रोवाइडर',
      setDefault: 'डिफ़ॉल्ट सेट करें',
      addPreset: 'प्रीसेट जोड़ें',
      addReference: 'रेफ़रेंस मॉडल जोड़ें',
      aggregator: 'एग्रीगेटर'
    },
    providers: {
      connectAccount: 'खाता जोड़ीं',
      haveApiKey: 'API key बा एकरा बदले?',
      intro:
        'सदस्यता से साइन इन करीं — API key कॉपी करे के जरूरत नइखे। OpenAmer आप खातिर ब्राउज़र साइन-इन एही ऐप में चलावेला।',
      connected: 'जुड़ल',
      collapse: 'समेटीं',
      connectAnother: 'दोसर प्रोवाइडर जोड़ीं',
      otherProviders: 'दोसर प्रोवाइडर',
      disconnect: 'डिस्कनेक्ट करीं',
      disconnectInTerminal: 'डिस्कनेक्ट करीं (टर्मिनल में हटावे के कमांड चलावेला)',
      removedTitle: 'खाता हटा दिहल गइल',
      noProviderKeys: 'कवनो प्रोवाइडर API की उपलब्ध नइखे।',
      searchKeys: 'प्रोवाइडर खोजीं…',
      noKeysMatch: 'आपके खोज से कवनो प्रोवाइडर मेल नइखे।',
      localEndpoint: {
        title: 'लोकल / कस्टम एंडपॉइंट',
        description: 'OpenAmer के कवनो OpenAI-संगत एंडपॉइंट पर पॉइंट करीं (Zyphra, vLLM, llama.cpp, Ollama, आदि)।'
      },
      loading: 'प्रोवाइडर लोड हो रहल बा...',
      removeConfirm: provider => `${provider} हटाएँ?`,
      removeExternalGeneric: provider => `${provider} अपन CLI से प्रबंधित बा — उहाँ हटावल जाय।`,
      removeKeyManaged: provider => `${provider} API की से कॉन्फ़िगर बा। API Keys से हटावल जाय।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} डिस्कनेक्ट करें? यह क्रेडेंशियल साफ़ करने के लिए टर्मिनल में "${command}" चलाता है।`,
      removeTerminalRunning: provider => `टर्मिनल में ${provider} डिस्कनेक्ट चला रहा है…`,
      removedMessage: provider => `${provider} हटावल गइल।`,
      failedRemove: provider => `${provider} को नहीं हटाया जा सका`
    },
    sessions: {
      loading: 'आर्काइव कइल सेशन लोड हो रहल बा…',
      archivedTitle: 'आर्काइव कइल सेशन',
      emptyArchivedTitle: 'कुछुओ आर्काइव नइखे',
      emptyArchivedDesc: 'इहाँ छिपावे खातिर चैट आर्काइव करीं।',
      unarchive: 'अनआर्काइव करीं',
      deletePermanently: 'स्थायी रूप से हटाईं',
      restored: 'बहाल कइल गइल',
      autoArchiveTitle: 'पुरान चैट ऑटो-आर्काइव करीं',
      autoArchiveDesc:
        'कुछ समय से न छुइल चैट सभ के अपने आप आर्काइव कर दीं। पिन कइल चैट कभी आर्काइव नइखे होखे, आ कुछुओ हटावल नइखे जाला — आर्काइव कइल चैट बस इहाँ चल जाला।',
      autoArchiveDaysLabel: 'एकरा बाद आर्काइव करीं',
      autoArchiveDaysUnit: 'निष्क्रियता के दिन',
      autoArchiveFailed: 'ऑटो-आर्काइव अपडेट ना हो पावल',
      defaultDirTitle: 'डिफ़ॉल्ट प्रोजेक्ट डिरेक्टरी',
      defaultDirDesc: 'नया सेशन एही फोल्डर में शुरू होई, जब तक दोसर न चुनीं। खाली छोड़ीं त होम डिरेक्टरी इस्तेमाल होई।',
      change: 'बदलीं',
      choose: 'चुनीं',
      clear: 'साफ करीं',
      notSet: 'सेट नइखे',
      failedLoad: 'आर्काइव कइल सेशन लोड ना हो पावल',
      unarchiveFailed: 'अनआर्काइव ना हो पावल',
      deleteFailed: 'डिलीट ना हो पावल',
      updateDirFailed: 'डिफ़ॉल्ट डिरेक्टरी अपडेट ना हो पावल',
      clearDirFailed: 'डिफ़ॉल्ट डिरेक्टरी साफ ना हो पावल',
      archivedIntro:
        'आर्काइव चैट साइडबार से छिपल बा लेकिन सब संदेश रखल बा। साइडबार में चैट पर Ctrl/⌘-क्लिक करीं आर्काइव करे खातिर।',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `“${title}” को स्थायी रूप से हटाएँ? इसे वापस नहीं लिया जा सकता।`,
      defaultDirUpdated: 'डिफ़ॉल्ट प्रोजेक्ट डायरेक्टरी अपडेट भइल — नया चैट सुरू करीं (Ctrl/⌘+N) ताकि लागू होखे',
      defaultsTo: label => `डिफ़ॉल्ट रूप से ${label} है।`
    },
    toolsets: {
      loadingConfig: 'कॉन्फ़िगरेशन लोड हो रहल बा',
      savedTitle: 'क्रेडेंशियल सेव भइल',
      removedTitle: 'क्रेडेंशियल हटा दिहल गइल',
      set: 'सेट करीं',
      notSet: 'सेट नइखे',
      selectedTitle: 'प्रोवाइडर चुनल गइल',
      failedLoad: 'टूल कॉन्फ़िगरेशन लोड ना हो पावल',
      noProviderOptions: 'ई टूलसेट में प्रोवाइडर विकल्प नइखे — एकरा चालू करीं, ई आपके सेटअप से काम करी।',
      noProviders: 'अभी ई टूलसेट खातिर कवनो प्रोवाइडर उपलब्ध नइखे।',
      ready: 'तैयार',
      needsSignIn: 'साइन-इन चाहीं',
      needsSetup: 'सेटअप चाहीं',
      openamerIncluded: 'OpenAmer सब्सक्रिप्शन में शामिल — सक्रिय करे खातिर OpenAmer Portal में साइन इन करीं।',
      openamerAuthNeededTitle: 'OpenAmer Portal में साइन इन करीं',
      openamerAuthSignIn: 'साइन इन',
      openamerAuthDoneTitle: 'OpenAmer Portal जुड़ल बा',
      openamerAuthDoneMessage: 'आपके सब्सक्रिप्शन बैकएंड अब सक्रिय बाड़ें।',
      openamerAuthFailed: 'OpenAmer Portal साइन-इन पूरा नइखे भइल',
      noApiKeyRequired: 'कवनो API की जरूरत नइखे।',
      postSetupInstalledHint: 'इंस्टॉल हो गइल। सेटअप फेर से चलाईं खाली अगर कुछ टूटल बा।',
      postSetupRun: 'सेटअप चलाईं',
      postSetupRerun: 'सेटअप फेर चलाईं',
      postSetupInstalled: 'इंस्टॉल हो गइल',
      postSetupRunning: 'इंस्टॉल हो रहल बा…',
      postSetupStarting: 'शुरू हो रहल बा…',
      postSetupCompleteTitle: 'सेटअप पूरा भइल',
      postSetupErrorTitle: 'सेटअप त्रुटि सहित पूरा भइल',
      webCapabilityUnset: 'सेट नइखे',
      webUseForSearch: 'खोज खातिर इस्तेमाल करीं',
      webUseForExtract: 'निकासी खातिर इस्तेमाल करीं',
      webUsedForSearch: 'खोज बैकएंड',
      webUsedForExtract: 'निकासी बैकएंड',
      loadingModels: 'मॉडल कैटलॉग लोड हो रहल बा...',
      modelSectionTitle: 'मॉडल',
      modelInUse: 'इस्तेमाल में',
      modelDefault: 'डिफ़ॉल्ट',
      modelInactiveHint: 'एकर मॉडल बदले खातिर पहिले ई बैकएंड चुनीं।',
      modelSelectedTitle: 'मॉडल चुनल गइल',
      terminalBackend: {
        sectionTitle: 'एग्जीक्यूशन बैकएंड',
        loading: 'एग्जीक्यूशन बैकएंड जांच हो रहल बा…',
        failedLoad: 'टर्मिनल बैकएंड लोड नइखे भइल',
        ready: 'तैयार',
        needsSetup: 'सेटअप चाहीं',
        unavailable: 'उपलब्ध नइखे',
        inUse: 'इस्तेमाल में',
        selectedTitle: 'बैकएंड चुनल गइल',
        needsSetupHint: 'अब ई बैकएंड चुन सकीं — सेटअप पूरा होखे तक कमांड फेल होई।',
        selectedMessage: backend => `टर्मिनल कमांड अब ${backend} के माध्यम से चलत बा। नया सत्रन पर लागू होला।`,
        failedSelect: backend => `${backend} चुनाव में विफल भइल`
      },
      savedMessage: key => `${key} अद्यतन भइल।`,
      removedMessage: key => `${key} हटावल गइल।`,
      failedSave: key => `${key} सहेजने में विफल`,
      failedRemove: key => `${key} हटाने में विफल`,
      failedReveal: key => `${key} दिखाने में विफल`,
      removeConfirm: key => `.env से ${key} हटाएँ?`,
      selectedMessage: provider => `${provider} अब सक्रिय बा।`,
      failedSelect: provider => `${provider} चुनने में विफल`,
      openamerAuthNeededMessage: provider =>
        `${provider} सेव भइल बा लेकिन OpenAmer Portal में साइन इन करे तक सक्रिय नईखी होई।`,
      postSetupHint: step =>
        `इस बैकएंड को एक बार इंस्टॉल करने की आवश्यकता है (${step})। यह इस मशीन पर चलता है — इसमें कुछ मिनट लग सकते हैं।`,
      postSetupCompleteMessage: step => `${step} इंस्टॉल भइल।`,
      postSetupErrorMessage: step => `${step} लॉग चेक करें।`,
      postSetupFailed: step => `${step} सेटअप चलाने में विफल`,
      webSearchActive: backend => `खोज: ${backend}`,
      webExtractActive: backend => `Extract: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} अब वेब ${capability} संभालत बा।`,
      failedSelectCapability: provider => `${provider} सेट करे में विफल भइल`,
      modelCount: count => `${count} मॉडल${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} नया सत्रन पर लागू होला।`,
      failedSelectModel: model => `${model} चुनाव में विफल भइल`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'कस्टम एंडपॉइंट',
      delete: 'एंडपॉइंट हटाव',
      emptyTitle: 'कोनो कस्टम एंडपॉइंट नहीं',
      emptyDesc: 'नीचे ओपनएआई-संगत एंडपॉइंट जोड़ीं.',
      providerId: 'प्रोवाइडर ID',
      endpointUrl: 'एंडपॉइंट URL',
      defaultModel: 'डिफ़ॉल्ट मॉडल',
      apiKey: 'API कुंजी',
      useForNewChats: 'नया चैट खातिर इस्तेमाल करीं',
      discover: 'मॉडल खोजें',
      newEndpoint: 'नया एंडपॉइंट'
    },
    computerUse: {
      checking: 'Computer Use की स्थिति जाँची जा रही है…',
      installHint: 'इस मशीन को नियंत्रित करने के लिए नीचे cua-driver बैकएंड इंस्टॉल करें।',
      screenRecording: 'स्क्रीन रिकॉर्डिंग',
      driverHealth: 'ड्राइवर स्वास्थ्य',
      ready: 'Computer Use तैयार है। एजेंट से किसी ऐप को कैप्चर करने और क्लिक करने के लिए कहें।'
    },
    uninstall: {
      dangerZone: 'खतरे का क्षेत्र',
      confirm: 'अनइंस्टॉल की पुष्टि करें',
      action: 'OpenAmer अनइंस्टॉल करें',
      guiTitle: 'केवल Chat GUI अनइंस्टॉल करें',
      guiDesc: 'यह डेस्कटॉप ऐप हटाएँ। OpenAmer एजेंट, आपकी कॉन्फ़िग और चैट सब बनी रहेंगी।',
      guiConsequence: 'डेस्कटॉप Chat GUI (यह ऐप और इसका डेटा)',
      liteTitle: 'GUI + एजेंट अनइंस्टॉल करें, मेरा डेटा रखें',
      liteDesc: 'ऐप और OpenAmer एजेंट हटाएँ, लेकिन भविष्य की पुनः इंस्टॉल के लिए कॉन्फ़िग, चैट और सीक्रेट रखें।',
      liteConsequence: 'Chat GUI और OpenAmer एजेंट (कॉन्फ़िग, चैट और सीक्रेट रखे जाते हैं)',
      fullTitle: 'सब कुछ अनइंस्टॉल करें',
      fullDesc: 'ऐप, एजेंट और सारा यूज़र डेटा हटाएँ - कॉन्फ़िग, चैट, शेड्यूल्ड जॉब, सीक्रेट, लॉग।',
      fullConsequence: 'सब कुछ - Chat GUI, OpenAmer एजेंट, और आपकी सारी कॉन्फ़िग, चैट, सीक्रेट और लॉग'
    },
    billingUi: {
      threshold: 'सीमा',
      thresholdAria: 'ऑटो-रीफ़िल सीमा',
      reloadTo: 'रीलोड करें',
      reloadToAria: 'ऑटो-रीफ़िल रीलोड राशि',
      turnOffQuestion: 'ऑटो-रीफ़िल बंद करें?',
      turnOff: 'बंद करें',
      disable: 'बंद करीं',
      openVerification: 'सत्यापन पन्ना खोलीं',
      dismiss: 'हटाईं',
      waiting: 'सत्यापन लिंक के इंतजार में…',
      verifyToContinue: 'जारी रखे खातिर सत्यापित करीं',
      openPortal: 'पोर्टल खोलीं',
      currentPlan: 'वर्तमान योजना',
      scheduled: 'निर्धारित',
      downgrade: 'डाउनग्रेड',
      backToBilling: 'बिलिंग पर वापस',
      plans: 'योजना सभ',
      noPlans: 'अभी बदले लेली कोनो योजना उपलब्ध नइखे।',
      tryAgain: 'फेर कोशिश करीं'
    },
    memoryProvider: {
      loadFailed: error => `मेमोरी प्रोवाइडर सेटिंग्स लोड नइखे भइल: ${error}`,
      retry: 'फेर कोशिश',
      loading: 'मेमोरी प्रोवाइडर सेटिंग्स लोड हो रहल बा...',
      settingsTitle: label => `${label} सेटिंग्स`,
      pillSet: label => `${label} सेट बा`,
      pillUnset: label => `${label} सेट नइखे`,
      fullConfig: 'पूरा कॉन्फिग…'
    }
  },
  skills: {
    tabSkills: 'कौशल',
    tabToolsets: 'औजार',
    tabHub: 'हब ब्राउज़ करीं',
    all: 'सब',
    searchSkills: 'कौशल खोजीं...',
    searchToolsets: 'औजार खोजीं...',
    refresh: 'कौशल रिफ्रेश करीं',
    refreshing: 'कौशल रिफ्रेश हो रहल बा',
    loading: 'क्षमता लोड हो रहल बा...',
    noSkillsTitle: 'कोनो कौशल नहीं मिलल',
    noSkillsDesc: 'बड़हन खोज या अलग श्रेणी आजमाईं।',
    noToolsetsTitle: 'कोनो टूलसेट नहीं मिलल',
    noToolsetsDesc: 'बड़हन खोज क्वेरी आजमाईं।',
    noDescription: 'कोनो विवरण नहीं बा।',
    configured: 'कॉन्फ़िगर भइल',
    needsKeys: 'कुंजी चाहीं',
    visionModelHint:
      'विज़न आपके सहायक मॉडल कॉन्फ़िगरेशन इस्तेमाल करेला — छवि-सक्षम मॉडल उहाँ चुनल जाला, इहाँ हर प्रदाता खातिर नहीं।',
    visionModelLink: 'सेटिंग्स → मॉडल में विज़न मॉडल चुनीं',
    skillsLoadFailed: 'कौशल लोड नहीं हो पावल',
    toolsetsRefreshFailed: 'टूलसेट रिफ्रेश ना भइल',
    skillEnabled: 'स्किल चालू भइल',
    skillDisabled: 'स्किल बंद भइल',
    toolsetEnabled: 'टूलसेट चालू भइल',
    toolsetDisabled: 'टूलसेट बंद भइल',
    sortMostUsed: 'सबसे ढेर इस्तेमाल',
    sortMostUsedDesc: '↓ सबसे ढेर इस्तेमाल',
    sortLeastUsedAsc: '↑ सबसे कम इस्तेमाल',
    enableAll: 'सब चालू करीं',
    disableAll: 'सब बंद करीं',
    disableUnused: 'बिना इस्तेमाल बंद करीं',
    bulkNoChange: 'बदले के कुछ नइखे।',
    provenance: {
      agent: 'सीखल',
      bundled: 'बिल्ट-इन',
      hub: 'हब'
    },
    changesApplyNewSessions: 'बदलाव नया सेशन पर लागू होई।',
    skillUpdated: 'स्किल अपडेट भइल',
    edit: 'बदलीं',
    archive: 'आर्काइव',
    skillArchivedTitle: 'स्किल आर्काइव भइल',
    skillArchivedMessage: 'openamer curator restore से बहाल हो सकेला।',
    hub: {
      searchPlaceholder: 'स्किल हब खोजीं',
      search: 'खोजीं',
      searching: 'खोजत बा...',
      connectingHubs: 'स्किल हब से जुड़त बा...',
      connectedHubs: 'जुड़ल हब:',
      featured: 'चुनल स्किल',
      landingHint: 'ऑफिशियल इंडेक्स, GitHub आ कम्युनिटी स्रोत से इंस्टॉल करे लायक स्किल देखे खातिर हब खोजीं।',
      noResults: 'हब में मैच करे वाला स्किल ना मिलल।',
      installed: 'इंस्टॉल भइल',
      install: 'इंस्टॉल करीं',
      installing: 'इंस्टॉल होखत बा...',
      uninstall: 'अनइंस्टॉल करीं',
      uninstalling: 'अनइंस्टॉल होखत बा...',
      updateAll: 'इंस्टॉल भइल अपडेट करीं',
      updating: 'अपडेट होखत बा...',
      preview: 'प्रीव्यू',
      scan: 'स्कैन करीं',
      scanning: 'स्कैन होखत बा...',
      close: 'बंद करीं',
      files: 'फाइल',
      noReadme: 'ई स्किल खातिर SKILL.md पूर्वावलोकन नइखे।',
      trust: {
        builtin: 'बिल्ट-इन',
        trusted: 'विश्वसनीय',
        community: 'समुदाय'
      },
      verdictSafe: 'सुरक्षित',
      verdictCaution: 'सावधान',
      verdictDangerous: 'खतरनाक',
      policyAllow: 'इंस्टॉल करे के अनुमति बा',
      policyAsk: 'इंस्टॉल से पहिले जाँचीं',
      policyBlock: 'नीति से इंस्टॉल रोकल गइल बा',
      noFindings: 'कवनो सुरक्षा समस्या नइखे।',
      updateStarted: 'इंस्टॉल कइल स्किल सभ अपडेट होत बा...',
      actionFailed: 'स्किल कार्रवाई विफल भइल',
      actionLog: 'कार्रवाई लॉग',
      loadFailed: 'स्किल हब लोड नइखे भइल',
      previewFailed: 'स्किल पूर्वावलोकन विफल भइल',
      scanFailed: 'सुरक्षा स्कैन विफल भइल',
      searchFailed: 'हब खोज विफल भइल',
      resultCount: (count, ms) => `${count} परिणाम${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `समय समाप्त: ${sources}`,
      findings: count => `${count} खोजत बा${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} इंस्टॉल होत बा...`,
      uninstallStarted: name => `${name} अनइंस्टॉल होत बा...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} टूलसेट सक्षम भइल`,
    configureToolset: label => `${label} कॉन्फ़िगर करीं`,
    toggleToolset: label => `${label} टूलसेट टॉगल करीं`,
    appliesToNewSessions: name => `${name} नया सत्रन पर लागू होला।`,
    failedToUpdate: name => `${name} अपडेट करे में विफल भइल`,
    sortAlpha: 'अ–ज्ञ',
    bulkUpdated: count => `नया सत्रन खातिर ${count} ${count === 1 ? 'item' : 'items'} अपडेट भइल।`,
    usageCount: count => `${count}× उपयोग भइल`,
    emptyNoneFound: noun => `${noun} नईखे मिलल`,
    emptyNothingMatches: query => `“${query}” से कउनो मेल नईखे।`,
    emptyNoneAvailable: noun => `अभी ${noun} उपलब्ध नईखे।`,
    tabPlugins: 'प्लगइन',
    searchPlugins: 'प्लगइन खोजें...',
    pluginsCount: n => `${n} प्लगइन`,
    pluginsEmptyTitle: 'कोई प्लगइन नहीं मिला',
    pluginsEmptyDesc: 'ऊपर के Git रिपॉजिटरी से एक इंस्टॉल करें — एजेंट प्लगइन सक्षम होने तक निष्क्रिय रहते हैं।',
    pluginsNoMatch: 'कोई प्लगइन इस खोज से मेल नहीं खाता',
    pluginsLoadFailed: 'प्लगइन लोड नहीं हो सके',
    pluginsInstall: 'इंस्टॉल करें',
    pluginsInstallOk: name => `प्लगइन "${name}" इंस्टॉल हो गया`,
    pluginsInstallFailed: 'इंस्टॉल विफल',
    pluginsInstallPlaceholder: 'owner/repo या https://github.com/owner/repo',
    pluginsRescan: 'पुनः स्कैन',
    pluginsRescanFailed: 'पुनः स्कैन विफल',
    pluginsStatusDisabled: 'अक्षम',
    pluginsStatusEnabled: 'सक्षम',
    pluginsSearchFailed: 'GitHub खोज विफल',
    pluginsDiscoverAction: query => `GitHub पर "${query}" खोजें`,
    pluginsDiscoverResults: (n, query) => `${n} रिपॉजिटरी जिनमें "${query}" के लिए openamer-plugin टैग लगाया गया है`,
    pluginsDiscoverEmpty: query =>
      `GitHub पर "${query}" के लिए कुछ नहीं मिला — खोज केवल openamer-plugin विषय वाले रिपॉजिटरी ढूंढती है, और बिना प्रमाणीकरण के GitHub खोज दर सीमित है। इसके बजाय ऊपर एक सटीक owner/repo इंस्टॉल करें।`,
    pluginsStatusInactive: 'निष्क्रिय',
    pluginsToggleFailed: 'प्लगइन की स्थिति बदल नहीं सकी'
  },
  starmap: {
    title: 'मेमोरी ग्राफ',
    close: 'मेमोरी ग्राफ बंद करीं',
    refresh: 'रिफ्रेश करीं',
    memory: 'मेमोरी',
    filterAll: 'सब',
    filterUsed: 'इस्तेमाल भइल',
    filterLearned: 'सीखल',
    viewGraph: 'ग्राफ',
    loadFailed: 'मेमोरी ग्राफ लोड ना हो पावल',
    loading: 'लोड हो रहल बा…',
    emptyTitle: 'अभी कुछ ना सीखल गइल',
    emptyDesc: 'जइसे OpenAmer आपके काम खातिर हुनर आ मेमोरी बनावेला, ओइसहीं ई एहिजा देखाई देवेला।',
    share: 'मैप साझा करीं',
    shareHint:
      'ई मैप साझा करे खातिर कोड कॉपी करीं, या लोड करे खातिर कोड पेस्ट करीं। एकरा में खाली लेआउट बा, आपके मेमोरी या स्किल टेक्स्ट ना बा।',
    shareTitle: 'मैप इंपोर्ट / एक्सपोर्ट करीं',
    sharePlaceholder: 'मैप कोड पेस्ट करीं…',
    copy: 'मैप कोड कॉपी करीं',
    copied: 'कॉपी हो गइल!',
    importMap: 'मैप इंपोर्ट करीं',
    importBtn: 'लोड करीं',
    subtitle: (nodes, clusters) => `${nodes} कौशल ${clusters} श्रेणियन में`,
    importEmpty: 'मानचित्र कोड पेस्ट करीं लोड करे खातिर।',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} के साथ नक्शा लोड भइल।`,
    importedBadge: 'आयात कइल मानचित्र',
    resetToMine: 'हमार मानचित्र पर वापस'
  },
  agents: {
    emptyTitle: 'लाइव सबएजेंट नइखे',
    emptyDesc: 'जब एगो टर्न काम सौंपेला, त बाल एजेंट इहाँ अपन प्रगति स्ट्रीम करेलन।',
    running: 'चलत बा',
    failed: 'फेल भइल',
    done: 'हो गइल',
    streaming: 'स्ट्रीमिंग',
    files: 'फाइल',
    ageNow: 'अभी',
    close: 'एजेंट बंद करीं',
    title: 'स्पॉन ट्री',
    subtitle: 'वर्तमान बारी खातिर लाइव सबएजेंट गतिविधि।',
    moreFiles: count => `+${count} अउर फाइल`,
    delegation: index => `डेलिगेशन ${index}`,
    workers: count => `${count} कामगार`,
    workersActive: count => `${count} सक्रिय`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} सक्रिय`,
    failedCount: count => `${count} असफल`,
    toolsCount: count => `${count} उपकरण`,
    filesCount: count => `${count} फाइल`,
    updatedAgo: age => `अपडेटेड ${age}`,
    ageSeconds: seconds => `${seconds} सेकंड पहिले`,
    ageMinutes: minutes => `${minutes} मिनट पहिले`,
    ageHours: hours => `${hours} घंटा पहिले`,
    ageDays: days => `${days} दिन पहिले`,
    durationSeconds: seconds => `${seconds} सेकंड`,
    durationMinutes: (minutes, seconds) => `${minutes} मिनट ${seconds} सेकंड`,
    tokens: value => `${value} टोकन`
  },
  commandCenter: {
    close: 'कमांड सेंटर बंद करीं',
    paletteTitle: 'कमांड पैलेट',
    back: 'वापस',
    searchPlaceholder: 'सेशन, व्यू, आउर एक्शन खोजीं',
    goTo: 'जाईं',
    goToSession: 'सेशन पर जाईं',
    branches: 'शाखा',
    commands: 'कमांड',
    commandCenter: 'कमांड सेंटर',
    appearance: 'दिखावट',
    settings: 'सेटिंग',
    changeTheme: 'थीम बदलीं',
    changeColorMode: 'रंग मोड बदलीं…',
    pets: {
      title: 'पालतू',
      placeholder: 'पालतू खोजीं…',
      loading: 'पेटडेक्स गैलरी लोड हो रहल बा…',
      error: 'पेटडेक्स गैलरी तक ना पहुँचल जा सकल।',
      staleBackend: 'पालतू इस्तेमाल करे खातिर OpenAmer फेर से शुरू करीं — बैकएंड एह फीचर से पहिले के बा।',
      empty: 'कोनो मिलत पालतू नइखे।',
      turnOff: 'बंद करीं',
      turnOn: 'चालू करीं',
      installed: 'इंस्टॉल बा',
      generatedTag: 'बनल',
      adoptFailed: 'ओह पालतू के ना अपना सकल।',
      toggleFailed: 'पालतू के टॉगल ना कइल जा सकल।',
      noneAvailable: 'कोनो पालतू उपलब्ध नइखे — इंस्टॉल करे खातिर नीचे से एगो चुनीं।'
    },
    generatePet: {
      title: 'पालतू बनाईं',
      placeholder: 'बनावे खातिर पालतू के वर्णन करीं…',
      promptHint: 'वर्णन टाइप करीं, फेर चार रूप के ड्राफ्ट बनावे खातिर Enter दबाईं।',
      readyHint: 'अपन वर्णन से चार रूप के ड्राफ्ट बनावे खातिर Enter दबाईं।',
      generate: 'बनाईं',
      generating: 'बनावल जा रहल बा…',
      retry: 'फेर कोशिश करीं',
      hatch: 'अंडा सेहीं',
      spawning: 'पैदा होखत बा…',
      hatching: 'तोहर पालतू अंडा से रहल बा…',
      hatchingSub: 'एकरा जान डालत बा…',
      hatched: 'अंडा फूट गइल!',
      hatchComposing: 'टुकड़ा जोड़त बा…',
      hatchSaving: 'बस थोड़ेक बाकी…',
      namePlaceholder: 'पालतू के नाम रखीं',
      staleBackend: 'पालतू बनावे खातिर OpenAmer अपडेट करीं.',
      backgroundHint: 'ई बंद कर सकीं — काम हो जाए पर OpenAmer बताई.',
      slowProviderHint: 'एकरा में कई मिनट लाग सकें.',
      remix: 'रीमिक्स',
      remixConfirmTitle: 'ई लुक रीमिक्स करीं?',
      remixConfirmBody: 'ई एहरा शुरुआत बनाके नया ड्राफ्ट बनाई. कई मिनट लाग सकें.',
      genericError: 'जनरेशन फेल भइल — फेर कोशिश करीं या सुझाव चुनीं.',
      referenceImageTooLarge: 'संदर्भ छवि बहुते बड़ बा. 16 MB से कम वाली इस्तेमाल करीं.',
      referenceImageInvalid: 'ऊ संदर्भ छवि पढ़ल ना गइल. PNG, JPG, WebP, या GIF आजमाईं.',
      adopt: 'अपनाईं',
      startOver: 'फेर से शुरू करीं',
      hatchRow: (_state, done, total) => `फ्रेम ${done} का ${total} खींचत बा…`
    },
    installTheme: {
      title: 'थीम इंस्टॉल करें…',
      pageTitle: 'थीम इंस्टॉल करें',
      placeholder: 'VS Code मार्केटप्लेस खोजें...',
      loading: 'मार्केटप्लेस खोज रहे हैं...',
      error: 'मार्केटप्लेस तक नहीं पहुंच सके।',
      empty: 'कोई मिलता-जुलता थीम नहीं।',
      install: 'इंस्टॉल करें',
      installing: 'इंस्टॉल हो रहा है...',
      installed: 'इंस्टॉल हो गया',
      installs: count => `${count} इंस्टॉल`
    },
    settingsFields: 'सेटिंग्स फील्ड्स',
    mcpServers: 'MCP सर्वर',
    archivedChats: 'आर्काइव्ड चैट्स',
    sections: {
      maintenance: 'रखरखाव',
      sessions: 'सत्र',
      system: 'सिस्टम',
      usage: 'उपयोग'
    },
    sectionDescriptions: {
      maintenance: 'डायग्नोस्टिक्स, बैकअप, क्यूरेटर, और मेमोरी डेटा',
      sessions: 'सत्र खोजें और प्रबंधित करें',
      system: 'स्थिति, लॉग्स, और सिस्टम एक्शन',
      usage: 'समय के साथ टोकन, लागत, और स्किल गतिविधि'
    },
    noResults: 'कोनो मिलल परिणाम ना मिलल।',
    pinSession: 'सत्र पिन करीं',
    unpinSession: 'सत्र अनपिन करीं',
    exportSession: 'सत्र निर्यात करीं',
    deleteSession: 'सत्र मेटा दें',
    noSessions: 'अभी तक कोनो सत्र नइखे।',
    gatewayRunning: 'मैसेजिंग गेटवे चलत बा',
    gatewayStopped: 'मैसेजिंग गेटवे रुक गइल',
    restartGateway: 'गेटवे दुबारा शुरू करीं',
    gatewayRestartFailed: 'गेटवे रीस्टार्ट फेल भइल।',
    updateOpenAmer: 'OpenAmer अपडेट करीं',
    actionRunning: 'चलत बा',
    actionDone: 'हो गइल',
    actionFailed: 'फेल भइल',
    actionStartedWaiting: 'कार्रवाई शुरू भइल, स्थिति के इंतजार बा...',
    loadingStatus: 'स्थिति लोड होत बा...',
    recentLogs: 'हाल के लॉग',
    noLogs: 'अभी तक कोनो लॉग लोड नइखे।',
    statSessions: 'सत्र',
    statApiCalls: 'API कॉल',
    nav: {
      newChat: {
        title: 'नया सत्र',
        detail: 'नया सत्र शुरू करीं'
      },
      settings: {
        title: 'सेटिंग्स',
        detail: 'OpenAmer डेस्कटॉप कॉन्फ़िगर करीं'
      },
      skills: {
        title: 'क्षमताएं',
        detail: 'कौशल, उपकरण, आ MCP सर्वर'
      },
      messaging: {
        title: 'संदेश',
        detail: 'Telegram, Slack, Discord, आ अधिक सेटअप करीं'
      },
      artifacts: {
        title: 'कलाकृतियां',
        detail: 'उत्पन्न आउटपुट ब्राउज़ करीं'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'सत्र पैनल',
        detail: 'खोजीं, पिन करीं, आ सत्र प्रबंधित करीं'
      },
      system: {
        title: 'सिस्टम पैनल',
        detail: 'गेटवे स्थिति, लॉग, रीस्टार्ट/अपडेट'
      },
      usage: {
        title: 'उपयोग पैनल',
        detail: 'टोकन, लागत, आ कौशल गतिविधि'
      }
    },
    providerNavigate: 'नेविगेट करीं',
    providerSessions: 'सत्र',
    refresh: 'रीफ्रेश',
    refreshing: 'रीफ्रेश होत बा...',
    statTokens: 'टोकन इन/आउट',
    statCost: 'अनुमानित लागत',
    loadingUsage: 'उपयोग लोड हो रहल बा...',
    retry: 'दुबारा कोशिश करीं',
    dailyTokens: 'दैनिक टोकन',
    input: 'इनपुट',
    output: 'आउटपुट',
    noDailyActivity: 'कोनो दैनिक गतिविधि नइखे।',
    topModels: 'टॉप मॉडल',
    noModelUsage: 'अभी तक कोनो मॉडल उपयोग नइखे।',
    topSkills: 'टॉप स्किल',
    noSkillActivity: 'अभी तक कोनो स्किल गतिविधि नइखे।',
    logFile: 'लॉग फाइल',
    logLevel: 'लेवल',
    logSearchPlaceholder: 'लॉग लाइन फिल्टर करीं...',
    maintenance: {
      runOps: 'डायग्नोस्टिक्स',
      doctor: 'डॉक्टर चलावीं',
      doctorDesc: 'इंस्टॉल, कॉन्फिग, आउर प्रोवाइडर के हेल्थ-चेक करीं',
      securityAudit: 'सुरक्षा ऑडिट',
      securityAuditDesc: 'जोखिम भइल सेटिंग खातिर कॉन्फिग आउर स्किल स्कैन करीं',
      builtinMemory: 'अंतर्निहित',
      memoryFile: 'एजेंट मेमोरी (MEMORY.md)',
      userFile: 'उपयोगकर्ता प्रोफाइल (USER.md)',
      empty: 'खाली',
      resetMemory: 'मेमोरी रीसेट करें',
      resetUser: 'प्रोफाइल रीसेट करें',
      resetAll: 'दूनो रीसेट करें',
      resetFailed: 'मेमोरी रीसेट फेल भइल',
      running: 'चलत बा...',
      viewLog: 'कार्रवाई लॉग',
      backup: 'बैकअप बनावल जाय',
      backupDesc: 'कन्फिग, मेमोरी, स्किल आ सेशन के जिप करीं',
      debugShare: 'डीबग शेयर',
      debugShareDesc: 'रिडैक्टेड रिपोर्ट + लॉग अपलोड करीं, शेयर करने योग्य लिंक पावल जाय (6 घंटा में ऑटो डिलीट हो जाई)',
      debugShareRunning: 'डीबग रिपोर्ट अपलोड हो रहल बा...',
      debugShareLinks: 'लिंक शेयर करीं',
      debugShareFailed: 'डीबग शेयर फेल भइल',
      copyLink: 'लिंक कॉपी करीं',
      linkCopied: 'लिंक कॉपी भइल',
      curator: 'स्किल क्यूरेटर',
      curatorDesc: 'बैकग्राउंड समीक्षा जे पुरान एजेंट-बनावल स्किल के आर्काइव करेल बा',
      curatorPaused: 'रोकल बा',
      curatorActive: 'सक्रिय',
      curatorDisabled: 'निष्क्रिय',
      curatorNeverRan: 'कभी ना चली',
      pause: 'रोक द',
      resume: 'जारी रखीं',
      runNow: 'अभी चलावल जाय',
      memoryData: 'मेमोरी डेटा',
      memoryDataDesc: 'बिल्ट-इन मेमोरी फाइल जे हर सेशन में इंजेक्ट होला',
      curatorLastRun: when => `अंतिम चलावल ${when}`,
      memoryProvider: name => `सक्रिय प्रदाता: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} डिलीट करी? ई वापस ना होई।`,
      resetDone: files => `${files} डिलीट भइल।`,
      actionStarted: name => `${name} सुरू भइल — लॉग देखत बानी...`,
      actionFailed: name => `${name} सुरू ना भइल`
    },
    startInBranch: branch => `${branch} मेँ नया बातचीत`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · सक्रिय सत्र ${count}`,
    days: count => `${count} दिन`,
    actualCost: cost => `वास्तविक ${cost}`,
    noUsage: period => `पिछले ${period} दिन मेँ कोनो उपयोग नइखे।`,
    actions: count => `${count} कार्रवाई`
  },
  messaging: {
    search: 'मैसेजिंग खोजत बा...',
    loading: 'मैसेजिंग प्लेटफॉर्म लोड होत बा...',
    loadFailed: 'मैसेजिंग प्लेटफॉर्म लोड ना भइल',
    states: {
      connected: 'जुड़ल बा',
      connecting: 'जुड़त बा',
      disabled: 'बंद बा',
      fatal: 'त्रुटि',
      gateway_stopped: 'मैसेजिंग गेटवे रुक गइल',
      not_configured: 'सेटअप चाही',
      pending_restart: 'रीस्टार्ट चाही',
      retrying: 'पुनः प्रयास करत बा',
      startup_failed: 'स्टार्टअप फेल भइल'
    },
    unknown: 'अज्ञात',
    hintPendingRestart: 'स्टेटस बार से गेटवे के रीस्टार्ट करीं एह बदलाव लागू करे खातिर।',
    hintGatewayStopped: 'स्टेटस बार से गेटवे शुरू करीं कनेक्ट करे खातिर।',
    credentialsSet: 'क्रेडेंशियल सेट भइल',
    needsSetup: 'सेटअप चाही',
    gatewayStopped: 'मैसेजिंग गेटवे रुक गइल',
    getCredentials: 'अपन क्रेडेंशियल प्राप्त करीं',
    openSetupGuide: 'सेटअप गाइड खोलीं',
    required: 'आवश्यक',
    recommended: 'अनुशंसित',
    noTokenNeeded: 'एह प्लेटफॉर्म के इहाँ टोकन के जरूरत नइखे। ऊपर के सेटअप गाइड उपयोग करीं, तब नीचे इनेबल करीं।',
    enabled: 'सक्षम',
    disabled: 'अक्षम',
    unsavedChanges: 'अनसेव्ड बदलाव',
    saving: 'सेव होत बा...',
    saveChanges: 'बदलाव सेव करीं',
    saved: 'सेव भइल',
    replaceValue: 'वर्तमान मान बदलीं',
    openDocs: 'डॉक्यूमेंट खोलें',
    restartToApply: 'ई बदलाव गेटवे रीस्टार्ट के बाद लागू होई।',
    restartToReconnect: 'नया क्रेडेंशियल गेटवे रीस्टार्ट के बाद लागू होई।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: '@BotFather से बॉट बनावें, फिर ऊ जो टोकन देत बा, ऊ पेस्ट करीं।',
        placeholder: 'टेलीग्राम बॉट टोकन पेस्ट करीं'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'अनुमोदित टेलीग्राम यूजर आईडी',
        help: 'सुझाव बा। @userinfobot से कॉमा से अलग संख्यात्मक आईडी। ई बिना, कोनो आदमी आपन बॉट के DM कर सकत बा।'
      },
      TELEGRAM_PROXY: {
        label: 'प्रॉक्सी URL',
        help: 'केवल उहां जरूरी बा जहां टेलीग्राम ब्लॉक बा।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: 'Discord Developer Portal में एप्लिकेशन बनावें, बॉट जोड़ें, फिर उसकर टोकन पेस्ट करीं।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'अनुमोदित डिस्कॉर्ड यूजर आईडी',
        help: 'सुझाव बा। कॉमा से अलग डिस्कॉर्ड यूजर आईडी।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'जवाब के स्टाइल',
        help: 'पहिला, सब, या बंद।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'सब डिस्कॉर्ड यूजर के अनुमति दें',
        help: 'केवल विकास खातिर। जब सही बा, तब कोनो आदमी बिना अलाउलिस्ट के बॉट के DM कर सकत बा।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'होम चैनल आईडी',
        help: 'चैनल जहां बॉट सक्रिय संदेश भेजत बा (क्रॉन आउटपुट, रिमाइंडर)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'होम चैनल नाम',
        help: 'लॉग आउर स्टेटस आउटपुट में होम चैनल के देखावे नाम'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'सभ iMessage उपयोगकर्ता के अनुमति द',
        help: 'जब सच, BlueBubbles अनुमति सूची छोड़ द'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'सभ Mattermost उपयोगकर्ता के अनुमति द'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'होम चैनल'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'सभ QQ उपयोगकर्ता के अनुमति द'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ होम चैनल',
        help: 'क्रॉन डिलीवरी खातिर डिफ़ॉल्ट चैनल या ग्रुप'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ होम चैनल नाम'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack बॉट टोकन',
        help: 'आपन Slack ऐप इंस्टॉल करे के बाद OAuth & Permissions से बॉट टोकन उपयोग करीं',
        placeholder: 'Slack बॉट टोकन चिपकाव'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ऐप टोकन',
        help: 'Socket Mode खातिर जरूरी ऐप-लेवल टोकन उपयोग करीं',
        placeholder: 'Slack ऐप टोकन चिपकाव'
      },
      SLACK_ALLOWED_USERS: {
        label: 'अनुमत Slack उपयोगकर्ता ID',
        help: 'सिफारिश. कॉमा से अलग Slack उपयोगकर्ता ID'
      },
      MATTERMOST_URL: {
        label: 'सर्वर URL',
        placeholder: 'https://mattermost.example.com'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'अनुमत WhatsApp उपयोगकर्ता',
        help: 'सुझाव. कॉमा से अलग फोन नंबर या WhatsApp ID।'
      },
      MATTERMOST_TOKEN: {
        label: 'बॉट टोकन'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'अनुमत उपयोगकर्ता ID',
        help: 'सुझाव. कॉमा से अलग Mattermost यूजर आईडी।'
      },
      MATRIX_HOMESERVER: {
        label: 'होमसर्वर URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'एक्सेस टोकन'
      },
      MATRIX_USER_ID: {
        label: 'बॉट यूजर आईडी',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'अनुमत Matrix यूजर आईडी',
        help: 'सुझाव. @user:server फॉर्मेट में कॉमा से अलग यूजर आईडी।'
      },
      SIGNAL_HTTP_URL: {
        label: 'सिग्नल ब्रिज URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'चल रहे signal-cli REST ब्रिज का URL।'
      },
      SIGNAL_ACCOUNT: {
        label: 'फोन नंबर',
        help: 'आपके signal-cli ब्रिज से रजिस्टर्ड नंबर।'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'अनुमत सिग्नल यूजर',
        help: 'सुझाव. कॉमा से अलग सिग्नल पहचानकर्ता।'
      },
      WHATSAPP_ENABLED: {
        label: 'व्हाट्सएप ब्रिज सक्षम करें',
        help: 'नीचे के टॉगल से स्वचालित सेट। छेड़छाड़ न करें जब तक आपको पता न हो कि इसकी जरूरत है।'
      },
      WHATSAPP_MODE: {
        label: 'ब्रिज मोड'
      }
    },
    advanced: count => `उन्नत (${count})`,
    clearField: key => `${key} साफ करी`,
    enableAria: name => `${name} सक्षम करी`,
    disableAria: name => `${name} अक्षम करी`,
    platformEnabled: name => `${name} सक्षम भइल`,
    platformDisabled: name => `${name} अक्षम भइल`,
    setupSaved: name => `${name} सेटअप सेव भइल`,
    keyCleared: key => `${key} साफ भइल`,
    setupUpdated: name => `${name} सेटअप अपडेट भइल।`,
    failedUpdate: name => `${name} अपडेट ना भइल`,
    failedSave: name => `${name} सेव ना भइल`,
    failedClear: key => `${key} साफ ना भइल`,
    platformIntro: {}
  },
  webhooks: {
    restarting: 'गेटवे रीस्टार्ट हो रहल बा...',
    restartNeeded: 'वेबहुक इनेबल बा, लेकिन गेटवे के अभी रीस्टार्ट चाही रिसीवर ऑनलाइन होखे खातिर।',
    restartGateway: 'गेटवे रीस्टार्ट करीं',
    restartingGateway: 'रीस्टार्ट हो रहल बा...',
    enabledRestarting: 'वेबहुक इनेबल बा; गेटवे रीस्टार्ट हो रहल बा...',
    all: '(सब)',
    deliverOnly: 'केहू डिलीवर करीं',
    createdTitle: 'सब्सक्रिप्शन बन गइल',
    createdSecretHint: 'अब्बे सीक्रेट कॉपी करीं — ई एक्के बार देखावल जाला।',
    webhookUrl: 'वेबहुक URL',
    secretOnce: 'सीक्रेट (एक्के बार देखावल जाला)',
    done: 'हो गइल',
    fieldName: 'नाम',
    fieldNamePlaceholder: 'उदाहरण github-push',
    fieldDescription: 'विवरण',
    fieldDescriptionPlaceholder: 'ई वेबहुक का करत बा (वैकल्पिक)',
    fieldEvents: 'इवेंट',
    fieldEventsPlaceholder: 'कॉमा से अलग करीं, सब खातिर खाली छोड़ दीं',
    fieldSkills: 'कौशल',
    fieldSkillsPlaceholder: 'कॉमा से अलग कौशल के नाम (वैकल्पिक)',
    search: 'वेबहुक खोजें...',
    loading: 'वेबहुक लोड हो रहा है...',
    loadFailed: 'वेबहुक लोड करने में विफल',
    hint: 'सदस्यता परिवर्तन रिसीवर चलने पर हॉट-रिलोड होते हैं। अक्षम सदस्यता आने वाली घटनाओं को अस्वीकार करती हैं।',
    empty: 'अभी तक कोई वेबहुक सदस्यता नहीं।',
    disabledTitle: 'वेबहुक रिसीवर अक्षम',
    disabledBody:
      'वेबहुक अपना गेटवे प्लेटफॉर्म हैं। उन्हें यहां सक्षम करें ताकि आने वाले HTTP इवेंट स्वीकार हों; चैट चैनल केवल तब जरूरी हैं जब सदस्यता Telegram, Discord, Slack, या अन्य चैनल पर डिलीवर करती है।',
    enable: 'वेबहुक सक्षम करें',
    enabling: 'सक्षम हो रहा है...',
    enableRow: 'सक्षम करें',
    disableRow: 'अक्षम करें',
    delete: 'हटाएं',
    deleting: 'हटाया जा रहा है...',
    deleted: 'वेबहुक हटाया गया',
    deleteTitle: 'वेबहुक हटाएं',
    deleteDescPrefix: 'यह स्थायी रूप से हटा देगा',
    deleteDescSuffix: '. इसे पूर्ववत नहीं किया जा सकता।',
    newSubscription: 'नई सदस्यता',
    fieldDeliver: 'पहुँचावे',
    fieldDeliverOnly: 'केवल पेलोड पहुँचावे',
    fieldPrompt: 'संकेत',
    fieldPromptPlaceholder: 'जब ई वेबहुक चालू होखे त एजेंट के निर्देश (वैकल्पिक)',
    nameRequired: 'नाम जरूरी बा',
    create: 'बनावे',
    creating: 'बनावत बानी...',
    created: 'बन गइल',
    copy: 'कॉपी',
    deliverOptions: {
      log: 'लॉग',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ईमेल',
      github_comment: 'गिटहब टिप्पणी'
    },
    subscriptions: (count: number) => `सदस्यता (${count})`,
    enabled: (name: string) => `सक्षम: "${name}"`,
    disabled: (name: string) => `अक्षम: "${name}"`,
    deleteFailed: (name: string) => `हटावे में विफल: "${name}"`,
    toggleFailed: (name: string) => `अपडेट करेवे में विफल: "${name}"`,
    restartFailed: (detail: string) => `गेटवे रीस्टार्ट विफल भइल${detail}`,
    createFailed: (detail: string) => `बनावे में विफल: ${detail}`
  },
  profiles: {
    close: 'प्रोफाइल बन्द करी',
    nameHint: 'छोट अक्षर, अंक, हाइफन, अंडरस्कोर। अक्षर या अंक से सुरू होखे चाही।',
    title: 'प्रोफाइल',
    search: 'प्रोफाइल खोजी...',
    loading: 'प्रोफाइल लोड होत बा...',
    notSet: 'सेट नइखे',
    soulDesc: 'ई प्रोफाइल में सिस्टम प्रॉम्प्ट आ पर्सोना निर्देश बेक्ड बा।',
    soulOptional: 'वैकल्पिक',
    soulPlaceholderCloned: 'क्लोन कइल गइल',
    soulPlaceholderEmpty: 'खाली',
    unsavedChanges: 'अनसेव्ड बदलाव',
    loadingSoul: 'SOUL.md लोड होत बा...',
    emptySoul: 'खाली SOUL.md — पर्सोना लिखल सुरू करीं...',
    saving: 'सेव होत बा...',
    saveSoul: 'SOUL.md सेव करीं',
    deleteTitle: 'प्रोफाइल डिलीट करीं?',
    deleteDescPrefix: 'ई डिलीट करी',
    deleteDescMid: 'आ ओकर',
    deleteDescSuffix: 'डायरेक्टरी हटाई। ई उल्ट नइखे होई।',
    deleting: 'डिलीट होत बा...',
    createDesc: 'प्रोफाइल स्वतंत्र OpenAmer वातावरण बा: अलग कॉन्फिग, स्किल्स, आ SOUL.md।',
    nameLabel: 'नाम',
    cloneFrom: 'क्लोन करीं',
    cloneFromNone: 'कोनो नइखे (खाली)',
    cloneFromDesc: 'चयन कइल स्रोत प्रोफाइल से कॉन्फिग, स्किल्स, आ SOUL.md कॉपी करी।',
    cloneFromDefault: 'डिफ़ॉल्ट से क्लोन करें',
    cloneFromDefaultDesc: 'अपने डिफ़ॉल्ट प्रोफाइल से कॉन्फिग, स्किल्स, और SOUL.md कॉपी करें।',
    nameRequired: 'नाम आवश्यक है।',
    creating: 'बन रहा है...',
    createAction: 'प्रोफाइल बनाएं',
    renameTitle: 'प्रोफाइल का नाम बदलें',
    renameDescPrefix: 'नाम बदलने से प्रोफाइल डायरेक्टरी और उसमें मौजूद रैपर स्क्रिप्ट्स अपडेट होते हैं',
    renameDescSuffix: '।',
    newNameLabel: 'नया नाम',
    renaming: 'नाम बदला जा रहा है...',
    created: 'प्रोफाइल बना',
    renamed: 'प्रोफाइल का नाम बदला गया',
    deleted: 'प्रोफाइल डिलीट हुआ',
    setupCopied: 'सेटअप कमांड कॉपी हुआ',
    soulSaved: 'SOUL.md सेव हुआ',
    failedLoad: 'प्रोफाइल लोड करने में विफल',
    failedDelete: 'प्रोफाइल डिलीट करने में विफल',
    failedCopy: 'सेटअप कमांड कॉपी करने में विफल',
    failedLoadSoul: 'SOUL.md लोड करने में विफल',
    failedSaveSoul: 'SOUL.md सेव करने में विफल',
    failedCreate: 'प्रोफाइल बनावे में असफल',
    failedRename: 'प्रोफाइल के नाम बदलावे में असफल',
    newProfile: 'नया प्रोफाइल',
    allProfiles: 'सब प्रोफाइल',
    showAllProfiles: 'सब प्रोफाइल देखावऽ',
    manageProfiles: 'प्रोफाइल मैनेज करऽ…',
    color: 'रंग…',
    autoColor: 'ऑटो',
    noProfiles: 'अभी कोनो प्रोफाइल नइखे।',
    selectPrompt: 'ओकर जानकारी देखे खातिर प्रोफाइल चुनऽ।',
    refresh: 'प्रोफाइल रीफ्रेश करऽ',
    refreshing: 'प्रोफाइल रीफ्रेश हो रहल बा',
    default: 'डिफ़ॉल्ट',
    env: 'एनवी',
    defaultBadge: 'डिफ़ॉल्ट',
    rename: 'नाम बदलऽ',
    renameMenu: 'नाम बदलऽ…',
    editSoul: 'SOUL.md संपादित करऽ…',
    copySetup: 'सेटअप कॉपी करऽ',
    copying: 'कॉपी हो रहल बा...',
    modelLabel: 'मॉडल',
    skillsLabel: 'कौशल',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} पर स्विच करीं`,
    actionsFor: name => `${name} खातिर कार्य`,
    colorFor: name => `${name} खातिर रंग`,
    setColor: color => `रंग सेट करीं ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ई प्रोफाइल खातिर सिस्टम प्रॉम्प्ट / व्यक्तित्व।
खाली छोड़ दीं ताकि ${mode} डिफ़ॉल्ट रहे।`,
    invalidName: hint => `अमान्य नाम। ${hint}`
  },
  cron: {
    scheduleLabels: {
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      hourly: 'प्रति घंटा',
      'every-15-minutes': 'हर 15 मिनट पर',
      custom: 'अनुकूलित',
      daily: 'दैनिक',
      weekdays: 'सप्ताह के दिन'
    },
    scheduleHints: {
      daily: 'रोज सुबह 9:00 बजे',
      weekdays: 'सोमवार से शुक्रवार सुबह 9:00 बजे',
      weekly: 'हर सोमवार सुबह 9:00 बजे',
      monthly: 'हर महीना के पहिला दिन सुबह 9:00 बजे',
      hourly: 'हर घंटा के सुरुआत में',
      'every-15-minutes': 'हर 15 मिनट पर',
      custom: 'क्रॉन सिंटैक्स या प्राकृतिक भाषा'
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
    close: 'क्रोन बन्द करीं',
    title: 'निर्धारित काम',
    search: 'क्रोन काम खोजीं...',
    loading: 'क्रोन काम लोड होत बा...',
    states: {
      enabled: 'सक्षम',
      scheduled: 'निर्धारित',
      running: 'चलत बा',
      paused: 'रोकल गइल',
      disabled: 'अक्षम',
      error: 'त्रुटि',
      completed: 'पूरा भइल'
    },
    deliveryLabels: {
      local: 'ई डेस्कटॉप',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ईमेल'
    },
    topOfHour: 'हर घंटा के शुरुआत में',
    newCron: 'नया क्रॉन',
    emptyDescNew:
      'क्रॉन एक्सप्रेशन पर चलने वाला प्रॉम्प्ट शेड्यूल करें। OpenAmer इसे चलाएगा और नतीजे आपके चुने हुए जगह पर पहुंचाएगा।',
    emptyDescSearch: 'व्यापक खोज क्वेरी आजमाएं।',
    emptyTitleNew: 'अभी तक कोई शेड्यूल्ड जॉब नहीं',
    emptyTitleSearch: 'कोई मिलान नहीं',
    last: 'पिछला:',
    next: 'अगला:',
    noRuns: 'अभी तक कोई रन नहीं',
    manage: 'प्रबंधन',
    showRuns: 'रन देखें',
    hideRuns: 'रन छिपाएं',
    runHistory: 'रन इतिहास',
    actionsTitle: 'क्रॉन जॉब कार्य',
    resume: 'क्रॉन फिर से शुरू करें',
    pause: 'क्रॉन रोकें',
    resumeTitle: 'फिर से शुरू करें',
    pauseTitle: 'रोकें',
    triggerNow: 'अभी ट्रिगर करें',
    edit: 'क्रॉन संपादित करें',
    deleteTitle: 'क्रॉन जॉब डिलीट करीं?',
    deleteDescPrefix: 'ई हटाई',
    deleteDescSuffix: 'स्थायी रूप से। ई तुरंत रुक जाई।',
    deleting: 'डिलीट होत बा...',
    resumed: 'क्रॉन दुबारा चालू भइल',
    paused: 'क्रॉन रोक दिहल गइल',
    triggered: 'क्रॉन चालू भइल',
    deleted: 'क्रॉन डिलीट भइल',
    created: 'क्रॉन बनइल गइल',
    updated: 'क्रॉन अपडेट भइल',
    failedLoad: 'क्रॉन जॉब लोड ना भइल',
    failedUpdate: 'क्रॉन जॉब अपडेट ना भइल',
    failedTrigger: 'क्रॉन जॉब चालू ना भइल',
    failedDelete: 'क्रॉन जॉब डिलीट ना भइल',
    failedSave: 'क्रॉन जॉब सेव ना भइल',
    editTitle: 'क्रॉन जॉब संपादन करीं',
    createTitle: 'नया क्रॉन जॉब',
    editDesc: 'शेड्यूल, प्रॉम्प्ट, या डिलीवरी टारगेट अपडेट करीं। बदलाव अगला चलावे पे लागू होई।',
    createDesc:
      'प्रॉम्प्ट के ऑटोमेटिक चलावे खातिर शेड्यूल करीं। क्रॉन सिंटैक्स या सहज भाषा जइसे "हर 15 मिनट" प्रयोग करीं।',
    nameLabel: 'नाम',
    blueprints: {
      tab: 'ब्लूप्रिंट्स',
      startFrom: 'से शुरू करें',
      custom: 'कस्टम',
      subtitle: 'तैयार ऑटोमेशन',
      dialogDesc: 'विवरण भरें और शेड्यूल करें।',
      scheduleIt: 'इसे शेड्यूल करें',
      scheduling: 'शेड्यूल हो रहा है...',
      scheduled: 'ब्लूप्रिंट शेड्यूल हो गया',
      loading: 'ब्लूप्रिंट्स लोड हो रहे हैं...',
      failedLoad: 'ब्लूप्रिंट्स लोड करने में विफल',
      emptyTitle: 'कोई ब्लूप्रिंट उपलब्ध नहीं',
      emptyDesc: 'इस बैकएंड पर कोई ऑटोमेशन ब्लूप्रिंट उपलब्ध नहीं है।'
    },
    namePlaceholder: 'सुबह के ब्रीफिंग',
    promptLabel: 'प्रॉम्प्ट',
    promptPlaceholder: 'हमार अनपढ़ Slack थ्रेड के सारांश करी अऊर हमके टॉप 5 ईमेल करी...',
    frequencyLabel: 'आवृत्ति',
    deliverLabel: 'डिलीवर करे',
    deliverNeedsHomeChannel: 'पहिले होम चैनल सेट करी',
    modelLabel: 'मॉडल',
    modelDefault: 'डिफ़ॉल्ट (वैश्विक मॉडल)',
    customScheduleLabel: 'कस्टम शेड्यूल',
    customPlaceholder: '0 9 * * * या सप्ताह के दिन 9 बजे सुबह',
    customHint: 'क्रॉन एक्सप्रेशन, या वाक्यांश जइसे "हर घंटा" या "सप्ताह के दिन 9 बजे सुबह"।',
    optional: 'वैकल्पिक',
    promptRequired: 'प्रॉम्प्ट आवश्यक बा।',
    promptScheduleRequired: 'प्रॉम्प्ट अऊर शेड्यूल दूनो आवश्यक बा।',
    scheduleRequired: 'शेड्यूल आवश्यक बा।',
    scriptOnlyEditHint: 'केवल स्क्रिप्ट जॉब (कोई AI प्रॉम्प्ट नईखे)। जॉब आईडी:',
    saveChanges: 'बदलाव सेव करी',
    createAction: 'क्रॉन बनाईं',
    tabs: {
      jobs: 'जॉब्स',
      blueprints: 'ब्लूप्रिंट्स'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `दिन ${value}`,
    everyDayAt: time => `प्रतिदिन ${time} बजे`,
    weekdaysAt: time => `सप्ताह के दिन ${time} बजे`,
    everyDayOfWeekAt: (day, time) => `प्रति ${day} ${time} बजे`,
    monthlyOnDayAt: (dayOfMonth, time) => `मासिक दिन ${dayOfMonth} के ${time} बजे`,
    everyHourAt: minute => `प्रति घंटा :${minute} पर`,
    actionsFor: title => `${title} खातिर कार्य`
  },
  artifacts: {
    search: 'आर्टिफैक्ट्स खोजें...',
    refresh: 'आर्टिफैक्ट्स रीफ्रेश करें',
    refreshing: 'आर्टिफैक्ट्स रीफ्रेश हो रहे हैं',
    indexing: 'हाल के सत्र आर्टिफैक्ट्स इंडेक्स हो रहे हैं',
    tabAll: 'सभी',
    tabImages: 'छवियाँ',
    tabFiles: 'फाइलें',
    tabLinks: 'लिंक्स',
    copyUrl: 'URL कॉपी करें',
    copyPath: 'पथ कॉपी करें',
    noArtifactsTitle: 'कोनो कलाकृति ना मिलल',
    noArtifactsDesc: 'जनरेट कइल छवि आ फाइल आउटपुट इहाँ देखाई देब जइसे सेशन इहाँ बनावेला',
    failedLoad: 'कलाकृति लोड ना भइल',
    openFailed: 'खोलल ना भइल',
    itemsImage: 'छवि',
    itemsLink: 'लिंक',
    itemsFile: 'फाइल',
    itemsGeneric: 'आइटम',
    zero: '०',
    colTitleLink: 'लिंक शीर्षक',
    colTitleFile: 'नाम',
    colTitleDefault: 'शीर्षक / नाम',
    colLocationLink: 'URL',
    colLocationFile: 'पथ',
    colLocationDefault: 'स्थान',
    colSession: 'सत्र',
    kindImage: 'छवि',
    kindFile: 'फाइल',
    kindLink: 'लिंक',
    chat: 'बातचीत',
    rangeOf: (start, end, total) => `${start}-${end} में से ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} पेज ${page} पर जाईं`
  },
  sidebar: {
    nav: {
      'new-session': 'नया सत्र',
      skills: 'क्षमताएं',
      messaging: 'संदेश',
      artifacts: 'कलाकृतियाँ'
    },
    searchAria: 'सत्र खोजें',
    searchPlaceholder: 'सत्र खोजें…',
    clearSearch: 'खोज साफ़ करें',
    results: 'परिणाम',
    pinned: 'पिन किया गया',
    sessions: 'सत्र',
    cronJobs: 'क्रॉन जॉब्स',
    groupAriaGrouped: 'सत्रों को एक सूची के रूप में दिखाएं',
    groupAriaUngrouped: 'कार्यक्षेत्र के अनुसार सत्रों को समूहित करें',
    showProjects: 'परियोजनाएं दिखाएं',
    showSessions: 'सत्र दिखाएं',
    groupTitleGrouped: 'सत्रों को असमूहित करें',
    groupTitleUngrouped: 'कार्यक्षेत्र के अनुसार समूहित करें',
    allPinned: 'यहां सब कुछ पिन किया गया है। हाल के में दिखाने के लिए चैट को अनपिन करें।',
    shiftClickHint: 'शिफ्ट-क्लिक चैट के पिन करे',
    noWorkspace: 'कोनो वर्कस्पेस नइखे',
    noProject: 'कोनो प्रोजेक्ट नइखे',
    projectEmpty: 'अभी तक कोनो सेशन नइखे',
    noSessions: 'अभी तक कोनो सेशन नइखे',
    projects: {
      sectionLabel: 'प्रोजेक्ट्स',
      newButton: 'नया प्रोजेक्ट',
      createTitle: 'नया प्रोजेक्ट',
      createDesc: 'वर्कस्पेस के नाम दे अउर एक या अधिक फोल्डर जोड़ें।',
      renameTitle: 'प्रोजेक्ट के नाम बदलें',
      addFolderTitle: 'फोल्डर जोड़ें',
      namePlaceholder: 'उदाहरण: स्कंकवर्क्स',
      foldersLabel: 'फोल्डर्स',
      ideaLabel: 'विचार',
      ideaPlaceholder: 'ई प्रोजेक्ट के बारे में बा? (IDEA.md में सेव होई)',
      ideaGenerate: 'विचार उत्पन्न करें',
      ideaGenerating: 'उत्पन्न होत बा…',
      ideaShuffle: 'टेम्पलेट्स शफल करें',
      noFolders: 'अभी तक कोनो फोल्डर जोड़ल नइखल।',
      addFolder: 'फोल्डर जोड़ें',
      primaryBadge: 'प्राथमिक',
      removeFolder: 'हटाव',
      create: 'बनाव',
      menu: 'परियोजना कार्य',
      menuRename: 'नाम बदल',
      menuAppearance: 'दिखावट',
      noColor: 'कोनो रंग ना',
      menuAddFolder: 'फोल्डर जोड़',
      menuSetActive: 'सक्रिय कर',
      menuDelete: 'मिटाव',
      reveal: 'फोल्डर में देखाव',
      copyPath: 'पथ कॉपी कर',
      removeFromSidebar: 'साइडबार से छुपाव',
      createFailed: 'परियोजना बनाव ना सकल',
      staleBackend:
        'OpenAmer बैकेंड अद्यतन कर परियोजना बनाव खातिर — तोहार बैकेंड इहाँ डेस्कटॉप ऐप से पुरान बा (सेटिंग्स → अद्यतन → बैकेंड)।',
      deleteConfirm: 'ई OpenAmer से बचल परियोजना हटावेला। फाइल, गिट रेपो, आउर वर्कट्री छुअल ना जाई।',
      startWork: 'नया वर्कट्री',
      newWorktreeTitle: 'नया वर्कट्री',
      newWorktreeDesc: 'ई वर्कट्री खातिर शाखा के नाम रख।',
      branchPlaceholder: 'जैसे my-feature',
      baseBranchPlaceholder: 'शाखा खोजी…',
      baseBranchNone: 'कोनो शाखा ना मिलल',
      startWorkFailed: 'वर्कट्री बनावल ना जा सकील',
      convertBranch: 'शाखा बदलल जाय…',
      convertBranchTitle: 'शाखा बदलल जाय',
      convertBranchDesc: 'चेकआउट कइल शाखा खोलल जाय, आ आजाद शाखा खातिर वर्कट्री बनावल जाय।',
      convertBranchPlaceholder: 'शाखा खोजी…',
      convertBranchInstead: 'मौजूद शाखा बदलल जाय',
      branchOpenExisting: 'खोलल जाय',
      branchSwitchHome: 'घर बदलल जाय',
      branchCreateWorktree: 'नया वर्कट्री',
      branchesLoading: 'शाखा लोड होत बा…',
      noBranches: 'कोनो शाखा ना मिलल',
      removeWorktree: 'वर्कट्री हटावल जाय',
      removeWorktreeFailed: 'वर्कट्री हटावल ना जा सकील (बिन कमिट बदलाव?)',
      removeWorktreeConfirm:
        'गिट से हटावल जाय (वर्कट्री फोल्डर मिट जाई; शाखा रह जाई), आ साइडबार से लेन छुपावल जाय आ वर्कट्री डिस्क पर रह जाई।',
      removeWorktreeDirty:
        'ई वर्कट्री में बिन कमिट बदलाव बा। जबरन हटावल जाय (बदलाव मिट जाई), आ लेन छुपावल जाय आ डिस्क पर रखल जाय।',
      forceRemove: 'जबरन हटावल जाय',
      back: 'सब परियोजना',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} खोलीं`,
      reorder: label => `${label} के क्रम बदलीं`,
      toggle: label => `${label} सत्र टॉगल करीं`
    },
    loading: 'लोड होत बा…',
    loadMore: 'आउर लोड करीं',
    row: {
      pin: 'पिन करीं',
      unpin: 'पिन हटाव',
      copyId: 'आईडी कॉपी करीं',
      export: 'एक्सपोर्ट करीं',
      branchFrom: 'शाखा',
      rename: 'नाम बदलें',
      archive: 'आर्काइव करीं',
      newWindow: 'नयका विंडो',
      hideTabBar: 'टैब बार छुपाव',
      openInNewTab: 'नयका टैब में खोलल',
      openInSplit: 'स्प्लिट में खोलल',
      copyIdFailed: 'सेशन आईडी कॉपी ना भइल',
      sessionActions: 'सेशन के कार्य',
      sessionRunning: 'सेशन चलत बा',
      needsInput: 'तोहार इनपुट चाही',
      waitingForAnswer: 'तोहार जवाब के इंतजार बा',
      finishedUnread: 'पूरा भइल — अनपढ़',
      backgroundRunning: 'बैकग्राउंड कार्य चलत बा',
      renamed: 'नाम बदलल',
      renameFailed: 'नाम बदलल असफल भइल',
      renameTitle: 'सत्र के नाम बदलल',
      renameDesc: 'ई चैट के याद रहल वाला शीर्षक द। खाली छोड़ द त क्लियर हो जाई।',
      untitledPlaceholder: 'बिना शीर्षक वाला सत्र',
      ageNow: 'अबहीं',
      ageDay: 'द',
      ageHour: 'घ',
      ageMin: 'मि',
      actionsFor: title => `${title} खातिर कार्य`,
      handoffOrigin: platform => `${platform} से हस्तांतरित`,
      ownedByProfile: profile => `प्रोफाइल: ${profile}`,
      untitledChat: id => `चैट ${id}`
    },
    dateDivider: {
      today: 'आज पहिले',
      yesterday: 'कल',
      thisWeek: 'ई हप्ता पहिले',
      lastWeek: 'पिछला हप्ता',
      thisMonth: 'ई महीना पहिले'
    },
    noMatch: query => `कोनो सत्र “${query}” से मेल नईखे।`,
    newSessionIn: label => `${label} में नया सत्र`,
    showMoreIn: (count, label) => `${count} और ${label} में दिखाएं`,
    loadCount: step => `${step} आ लोड करीं`
  },
  composer: {
    stop: 'रोक',
    send: 'भेज',
    speaking: 'बोलत बा',
    transcribing: 'लिखत बा',
    thinking: 'सोचत बा',
    muted: 'मौन',
    listening: 'सुनेत बा',
    muteMic: 'माइक मौन',
    unmuteMic: 'माइक चालू',
    stopListening: 'सुने रोक के भेज',
    stopShort: 'रोक',
    endConversation: 'बातचीत खत्म',
    endShort: 'खत्म',
    stopDictation: 'डिक्टेशन रोक',
    transcribingDictation: 'डिक्टेशन लिखत बा',
    voiceDictation: 'आवाज डिक्टेशन',
    speakReplies: 'जवाब पढ़',
    stopSpeakingReplies: 'पढ़े रोक',
    lookupLoading: 'खोजत बा…',
    lookupNoMatches: 'मिलल नइखे।',
    message: 'संदेश',
    placeholderStarting: 'OpenAmer सुरू होत बा...',
    placeholderReconnecting: 'OpenAmer से दुबारा जुड़त बा…',
    placeholderFollowUp: 'अनुवर्ती भेजल जाय',
    startVoice: 'आवाज बातचीत सुरू करल जाय',
    queueMessage: 'संदेश कतार में डालल जाय',
    steer: 'वर्तमान चलन के दिशा दिहल जाय',
    lookupTry: 'कोशिश करें',
    lookupOr: 'या',
    commonCommands: 'सामान्य आदेश',
    hotkeys: 'हॉटकी',
    helpFooter: 'पूरा पैनल खोलता है · बैकस्पेस खारिज करता है',
    commandDescs: {
      '/help': 'आदेश + हॉटकी की पूरी सूची',
      '/clear': 'नया सत्र शुरू करें',
      '/resume': 'पिछला सत्र जारी रखें',
      '/details': 'ट्रांसक्रिप्ट विवरण स्तर नियंत्रित करें',
      '/copy': 'चयन या अंतिम सहायक संदेश कॉपी करें',
      '/quit': 'ओपनअमेर से बाहर निकलें'
    },
    hotkeyDescs: {
      'composer.mention': 'फ़ाइलें, फ़ोल्डर, यूआरएल, गिट संदर्भित करें',
      'composer.slash': 'स्लैश कमांड पैलेट',
      'composer.help': 'यह त्वरित सहायता (हटाने के लिए डिलीट करें)',
      'composer.sendNewline': 'भेजें · नई लाइन के लिए Shift+Enter',
      'composer.sendQueued': 'अगला कतारबद्ध टर्न भेजें',
      'keybinds.openPanel': 'सभी कीबोर्ड शॉर्टकट',
      'composer.cancel': 'पॉपओवर बंद करें · रन रद्द करें',
      'composer.history': 'पॉपओवर / इतिहास चक्र'
    },
    attachUrlTitle: 'एक यूआरएल संलग्न करें',
    attachUrlDesc: 'OpenAmer पन्ना खींची आ इहाँ संदर्भ बनावेला।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'पूरा URL शामिल करीं, जइसे',
    attach: 'संलग्न करीं',
    attachmentOnly: 'सिर्फ अटैचमेंट वाला टर्न',
    emptyTurn: 'खाली बारी',
    editingInComposer: 'कंपोजर में संपादन',
    editingQueuedInComposer: 'कंपोजर में कतारबद्ध बारी संपादन',
    queueEdit: 'संपादन',
    queueSendNext: 'आगे',
    queueSend: 'भेजीं',
    queueDelete: 'मिटावीं',
    queueResume: 'जारी रखीं',
    queueResumeTip: 'स्टॉप से रोकल — कतारबद्ध बारी भेजीं जारी रखीं',
    queueStuckTitle: 'कतारबद्ध संदेश ना भेजल गइल',
    queueStuckBody: 'एक कतारबद्ध बारी भेजे में फेल करत रहल। इहै कतार में बा — दुबारा भेजीं कोशिश करीं।',
    previewUnavailable: 'पूर्वावलोकन उपलब्ध नइखे',
    dictating: 'बोल के लिखावत',
    preparingAudio: 'ऑडियो तैयार करत बानी',
    speakingResponse: 'जवाब बोलत बानी',
    snippets: {
      codeReview: {
        text: 'कृपया बग, रिग्रेशन, आउर मिसिंग टेस्ट खातिर ई समीक्षा करीं।',
        label: 'कोड समीक्षा',
        description: 'वर्तमान परिवर्तन का ऑडिट करें रिग्रेशन, ड्रॉप्ड एज केस, और मिसिंग टेस्ट के लिए।'
      },
      implementationPlan: {
        label: 'कार्यान्वयन योजना',
        description: 'कोड छुअवले पहिले दृष्टिकोण रूपरेखा करीं ताकि डिफ़ फोकस में रहल।',
        text: 'कृपया कोड बदलावले पहिले संक्षिप्त कार्यान्वयन योजना बनावीं।'
      },
      explainThis: {
        label: 'ई समझावीं',
        description: 'चयनित कोड कइसे काम करेला आउर मुख्य फाइल के लिंक देब।',
        text: 'कृपया समझावीं कइसे काम करेला आउर मुख्य फाइल देखावीं।'
      }
    },
    wakingProfile: profile => `जागत बा ${profile}…`,
    newSessionPlaceholders: [
      'हम का बनावत बानी?',
      'OpenAmer के काम द',
      'तोहार दिमाग में का बा?',
      'बतावा का चाही',
      'हम केकरा से निपटब?',
      'कुछो पूछ',
      'लक्ष्य से सुरू कर'
    ],
    followUpPlaceholders: [
      'फॉलो-अप भेज',
      'आर संदर्भ जोड़',
      'अनुरोध सुधार',
      'आगे का?',
      'चलावत रह',
      'आगे बढ़ाव',
      'समायोजित कर या जारी रख'
    ],
    queued: count => `${count} कतार में`,
    queuedPaused: count => `${count} कतार में — रोकल`,
    attachments: count => `${count} लगावल${count === 1 ? '' : 's'}`,
    previewLabel: label => `पूर्वावलोकन ${label}`,
    couldNotPreview: label => `${label} के पूर्वावलोकन ना हो सके`,
    removeAttachment: label => `${label} हटाव`,
    readingAloud: 'जोर से पढ़ना',
    themeSuggestions: 'डेस्कटॉप थीम सुझाव',
    noMatchingThemes: 'कोई मिलता-जुलता थीम नहीं।',
    themeTryPre: 'कोशिश करें',
    themeTryPost: '।',
    attachLabel: 'संलग्न करें',
    files: 'फाइलें…',
    folder: 'फोल्डर…',
    images: 'छवियाँ…',
    pasteImage: 'छवि चिपकाएँ',
    url: 'URL…',
    promptSnippets: 'प्रॉम्प्ट स्निपेट्स…',
    tipPre: 'सुझाव: टाइप करें',
    tipPost: 'फाइलों को इनलाइन संदर्भित करने के लिए।',
    snippetsTitle: 'प्रॉम्प्ट स्निपेट्स',
    snippetsDesc: 'एक स्टार्टर प्रॉम्प्ट चुनें और कंपोजर में डालें।',
    dropFiles: 'फाइलें ड्रॉप करें जोड़ने के लिए',
    dropSession: 'इस चैट को लिंक करने के लिए ड्रॉप करें',
    promptLab: {
      title: 'प्रॉम्प्ट लैब',
      description: 'खोजीं, विषय अनुसार देखीं, या अपन प्रॉम्प्ट सहेजीं।',
      searchPlaceholder: 'प्रॉम्प्ट खोजीं',
      saved: 'सहेजल प्रॉम्प्ट',
      savedEmpty: 'अभी कोनो सहेजल प्रॉम्प्ट नइखे',
      topicsTitle: 'विषय',
      showLess: 'कम देखाईं',
      showMore: 'बेसी देखाईं',
      filterAll: 'सब',
      filterCore: 'OpenAmer',
      filterOwn: 'हमार',
      empty: 'कोनो प्रॉम्प्ट नइखे मिलल',
      emptyHint: 'दोसर विषय चुनीं या खोज साफ करीं।',
      newPrompt: 'नया प्रॉम्प्ट',
      newPromptTitle: 'शीर्षक',
      newPromptBody: '[प्लेसहोल्डर] के साथ प्रॉम्प्ट टेक्स्ट',
      savePrompt: 'प्रॉम्प्ट सहेजीं',
      cancelPrompt: 'रद्द करीं',
      bookmark: 'प्रॉम्प्ट बुकमार्क करीं',
      unsavePrompt: 'बुकमार्क हटाईं',
      removePrompt: 'प्रॉम्प्ट मिटाईं',
      suggestedByCore: 'OpenAmer द्वारा सुझावल',
      createdByYou: 'रउरा बनावल',
      insertHint: 'प्रॉम्प्ट पर दबावे से ई कंपोज़र में जुड़ जाला',
      topics: {
        analyze: 'विश्लेषण करीं',
        ask: 'पूछें',
        assist: 'सहायता करें',
        followUp: 'अनुवर्ती',
        code: 'कोड',
        create: 'बनाएँ',
        edit: 'संपादित करें',
        learn: 'सीखें',
        optimize: 'अनुकूलित करें',
        personalize: 'व्यक्तिगत बनाएँ',
        prepare: 'तैयार करें',
        troubleshoot: 'समस्या समाधान करें'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] के लिए AI-सहायक विश्लेषण की मैन्युअल विश्लेषण से तुलना करें: शक्तियाँ, अंधे बिंदु, और किस मामले में कौन-सी विधि बेहतर रहती है।',
          title: 'AI की मैन्युअल विश्लेषण से तुलना करें'
        },
        'compare-options': {
          body: '[project] के लिए [Option A] और [Option B] के लाभ और हानि एक ही मानदंड के आधार पर सूचीबद्ध करें, फिर कारण सहित एक की सिफारिश करें।',
          title: 'विकल्प A और B का मूल्यांकन करें'
        },
        'compare-history': {
          body: '[time range] के दौरान [projects or approaches] के प्रदर्शन की तुलना करें और अभी भी लागू होने वाले सबक निकालें।',
          title: 'पिछले प्रदर्शन की तुलना करें'
        },
        'summarize-differences': {
          body: '[use case] के लिए [tool 1] और [tool 2] के बीच मुख्य अंतरों को एक तालिका में सारांशित करें: क्षमता, लागत, प्रयास, जोखिम।',
          title: 'उपकरणों के अंतर सारांशित करें'
        },
        'root-cause': {
          body: '[symptom] का विश्लेषण करें और मूल कारण को दुष्प्रभाव से अलग करें। प्रत्येक परिकल्पना के लिए वह जाँच बताएँ जो उसे असत्य सिद्ध करेगी।',
          title: 'कारण को लक्षण से अलग करें'
        },
        'measure-claim': {
          body: 'मेरा दावा है [claim]। वह सटीक मापन तय करें जो इसे सिद्ध या असिद्ध करेगा, फिर उसे चलाएँ और संख्या बताएँ।',
          title: 'दावे को मापन में बदलें'
        },
        'clarify-scope': {
          body: '[task] लागू करने से पहले, मुझसे वे पाँच प्रश्न पूछें जिनके उत्तर डिज़ाइन को सबसे अधिक बदलेंगे।',
          title: 'बनाने से पहले स्पष्ट करें'
        },
        'challenge-assumptions': {
          body: 'इस योजना के [area] के बारे में किए गए हर अनुमान की सूची बनाएं। बताएं कि कौन से सत्यापित हैं और कौन से केवल अनुमान हैं।',
          title: 'छिपे हुए अनुमानों को सामने लाएं'
        },
        'whats-missing': {
          body: '[goal] को पूरा कहने के लिए यहां क्या कमी है? साक्ष्य, परीक्षण, दस्तावेज़ और त्रुटि प्रबंधन की कमियों को अलग-अलग बताएं।',
          title: 'अभी क्या कमी है'
        },
        'decision-record': {
          body: '[decision] के लिए एक संक्षिप्त निर्णय रिकॉर्ड लिखें: संदर्भ, विचार किए गए विकल्प, चयन, परिणाम और कौन सी बात इसे पलट सकती है।',
          title: 'निर्णय रिकॉर्ड लिखें'
        },
        'second-opinion': {
          body: '[plan or code] के संदिग्ध समीक्षक की तरह काम करें। आपको कहां सबसे पहले टूटने की शंका है, और उसके खिलाफ सबसे सस्ता सुरक्षा-उपाय क्या है?',
          title: 'दूसरी राय लें'
        },
        'plan-my-day': {
          body: 'इस परियोजना के खुले कार्यों को प्रभाव के अनुसार क्रमबद्ध करें और बताएं कि आज मुझे कौन से तीन काम करने चाहिए, हर एक के कारण सहित।',
          title: 'मेरा दिन की योजना बनाएं'
        },
        'summarize-thread': {
          body: 'इस बातचीत का सारांश करें: लिए गए निर्णय, खुले प्रश्न और आगे क्या होगा। 150 शब्दों से कम रखें।',
          title: 'इस थ्रेड का सारांश करें'
        },
        'draft-reply': {
          body: '[message] का मेरी आवाज़ में उत्तर मसौदा तैयार करें: संक्षिप्त, तथ्यात्मक, बिना भराव। बताएं कि उनसे अभी भी मुझे एक चीज़ चाहिए।',
          title: 'उत्तर का मसौदा तैयार करें'
        },
        checklist: {
          body: '[goal] को एक क्रमबद्ध चेकलिस्ट में बदलें, हर आइटम के साथ सत्यापन चरण सहित, ताकि साक्ष्य के बिना कुछ भी पूरा न दिखाया जाए।',
          title: 'इसे चेकलिस्ट में बदलें'
        },
        'meeting-notes': {
          body: 'इन नोट्स को जिम्मेदार व्यक्ति और अगला कदम सहित कार्य-आइटम में बदलें, फिर बताएं कि अभी क्या अनिर्णयित है।',
          title: 'नोट्स से कार्य'
        },
        'resume-work': {
          body: 'इस परियोजना की मौजूदा स्थिति पढ़ें और मुझे ठीक-ठीक बताएं कि हम कहां रुके थे, क्या सत्यापित है और अगला एक कदम क्या है।',
          title: 'जहां हम रुके थे वहां से शुरू करें'
        },
        'find-open-todos': {
          body: 'इस परियोजना में TODO, FIXME और अधूरे कोड-पथ खोजें, फिर उन्हें अकेला छोड़ने पर जोखिम के अनुसार क्रमबद्ध करें।',
          title: 'अधूरे काम खोजें'
        },
        'recap-session': {
          body: '[topic] पर पिछले सत्र का सारांश दें: डिस्क पर क्या बदला, क्या केवल दावा किया गया, और अभी किसका सबूत चाहिए।',
          title: 'पिछले सत्र का सारांश'
        },
        'catch-up-changes': {
          body: 'मुझे दिखाएं कि [date or commit] के बाद इस रिपॉज़िटरी में क्या बदला, और व्यवहार में आए बदलावों को रीफैक्टर तथा फ़ॉर्मेटिंग से अलग करें।',
          title: 'बदलावों से अपडेट हों'
        },
        'restore-context': {
          body: '[task] के लिए रिपॉज़िटरी और नोट्स से मेरा संदर्भ दोबारा बनाएं: यह क्या करता है, इसकी टेस्टिंग कैसे होती है, और यह आमतौर पर कहाँ टूटता है।',
          title: 'मेरा संदर्भ बहाल करें'
        },
        'code-review': {
          body: 'वर्तमान बदलाव की समीक्षा करें — रिग्रेशन, छूटे हुए एज केस और लापता टेस्ट देखें। निष्कर्ष गंभीरता के अनुसार दें, फाइल और लाइन के साथ।',
          title: 'कोड समीक्षा'
        },
        'implementation-plan': {
          body: 'कोड छूने से पहले एक संक्षिप्त कार्यान्वयन योजना लिखें: फाइलें, बदलावों का क्रम, जोखिम, और हर चरण की सत्यापन विधि।',
          title: 'कार्यान्वयन योजना'
        },
        'explain-this': {
          body: 'यह कैसे काम करता है, यह समझाएं और मुझे मुख्य फाइलों तक पहुंचाएं: एंट्री पॉइंट, डेटा फ्लो, और गैर-स्पष्ट हिस्सा।',
          title: 'इस कोड की व्याख्या करें'
        },
        'write-tests': {
          body: 'इस बदलाव के लिए लापता टेस्ट लिखें, जिसमें फिक्स से पहले फेल होने वाला एक टेस्ट भी शामिल हो। उन्हें चलाएं और आउटपुट दिखाएं।',
          title: 'लापता टेस्ट लिखें'
        },
        'find-bug': {
          body: '[symptom] क्यों होता है, यह खोजें। एक बार में एक परिकल्पना बनाएं, माप से उसे सिद्ध या खारिज करें, और तब जाकर कोड बदलें।',
          title: 'बग खोजें'
        },
        'tighten-diff': {
          body: 'इस बदलाव को समस्या हल करने वाली सबसे छोटी डिफ तक सीमित करें। जो छोड़ेंगे और क्यों, वह सूचीबद्ध करें।',
          title: 'डिफ को छोटा रखें'
        },
        'scaffold-feature': {
          body: '[feature] को पूरा स्कैफोल्ड करें: डेटा मॉडल, एंट्री पॉइंट, टेस्ट और डॉक्स। आप जो हर फाइल बनाते हैं, उसका नाम बताएं।',
          title: 'फीचर स्कैफोल्ड करें'
        },
        'write-readme': {
          body: 'इस प्रोजेक्ट के लिए README लिखें: यह क्या करता है, कैसे चलाएं, कार्यशीलता कैसे जांचें, और ज्ञात सीमाएं।',
          title: 'README लिखें'
        },
        'api-endpoint': {
          body: '[resource] के लिए एंडपॉइंट जोड़ें: रूट, वैलिडेशन, एरर केस और हर केस के लिए एक टेस्ट। मौजूदा पैटर्न का पालन करें।',
          title: 'एंडपॉइंट जोड़ें'
        },
        'ui-component': {
          body: '[component] को मौजूदा प्राइमिटिव से बनाएं: लोडिंग, खाली, एरर और भरा हुआ — इन स्थितियों के साथ, कीबोर्ड एक्सेस भी।',
          title: 'UI कंपोनेंट बनाएं'
        },
        'sample-data': {
          body: '[entity] के लिए वास्तविक सैंपल डेटा जनरेट करें: 20 पंक्तियां जो UI को झेलने पड़ने वाले एज केस दिखाएं।',
          title: 'सैंपल डेटा जनरेट करें'
        },
        'rename-across': {
          body: '[old name] को [new name] में बदलें, जहाँ भी इसका उपयोग हो, टेस्ट, डॉक्स और कॉन्फ़िग सहित। बदलने से पहले सूची दिखाएँ।',
          title: 'पूरे कोडबेस में नाम बदलें'
        },
        'extract-function': {
          body: '[block] को एक नामित फ़ंक्शन में निकालें, साथ में टेस्ट। व्यवहार समान रखें और बताएँ कि यह नाम सही क्यों है।',
          title: 'एक फ़ंक्शन निकालें'
        },
        'migrate-api': {
          body: '[call site] को [new API] पर माइग्रेट करें। व्यवहार में हर अंतर सूचीबद्ध करें और हर एक को टेस्ट से कवर करें।',
          title: 'नए API पर माइग्रेट करें'
        },
        'update-deps': {
          body: '[dependency] को नवीनतम संगत संस्करण पर अपडेट करें, जाँचें चलाएँ, और क्या टूटा इसकी रिपोर्ट करें उस डिफ़ के साथ जिसने उसे ठीक किया।',
          title: 'निर्भरताएँ अपडेट करें'
        },
        'format-pass': {
          body: '[path] पर फ़ॉर्मैटर चलाएँ अलग कमिट में, ताकि अगला असली बदलाव पढ़ने योग्य हो। साबित करें कि डिफ़ में केवल फ़ॉर्मैटिंग है।',
          title: 'केवल फ़ॉर्मैटिंग का पास'
        },
        'tour-codebase': {
          body: 'इस कोडबेस का पठन-भ्रमण कराएँ: पाँच फ़ाइलें जो इसका सबसे ज़्यादा व्याख्या करती हैं, सही क्रम में, हर एक के लिए एक वाक्य।',
          title: 'कोडबेस का भ्रमण करें'
        },
        'teach-concept': {
          body: '[concept] सिखाएँ, उससे शुरू करते हुए जो मुझे [related thing] के बारे में पहले से पता है, एक हल किया हुआ उदाहरण और एक चारा सहित।',
          title: 'मुझे यह अवधारणा सिखाएँ'
        },
        'trace-dataflow': {
          body: '[value] का रास्ता ट्रेस करें, जहाँ यह सिस्टम में आता है से लेकर जहाँ यह संग्रहीत और प्रदर्शित होता है। हर पड़ाव को फ़ाइल और फ़ंक्शन के नाम से बताएँ।',
          title: 'डेटा प्रवाह ट्रेस करें'
        },
        'quiz-me': {
          body: '[topic] पर मुझे पाँच कठिनता बढ़ती प्रश्नों के साथ क्विज़ दें, फिर जो मैं चूकूँ उन्हें समझाएँ।',
          title: 'मुझे क्विज़ दें'
        },
        'reading-list': {
          body: '[topic] पर एक छोटी पठन-सूची दें: पहले प्राथमिक स्रोत, हर एक के लिए बताएँ कि वह क्या जवाब देता है और क्या नहीं।',
          title: 'पठन-सूची तैयार करें'
        },
        'profile-hotpath': {
          body: '[path or function] का प्रोफ़ाइल बनाएँ और शीर्ष तीन लागतों के नाम संख्याओं के साथ बताएँ। जब तक माप दोहराया न जाए, कुछ न बदलें।',
          title: 'हॉट पाथ का प्रोफ़ाइल बनाएँ'
        },
        'reduce-tokens': {
          body: '[prompt or request] की टोकन लागत आधी करें, उन हिस्सों को न खोएँ जो जवाब बदलते हैं। पहले और बाद दिखाएँ।',
          title: 'टोकन लागत घटाएँ'
        },
        'cache-plan': {
          body: '[call] के लिए कैश डिज़ाइन करें: कुंजी, अमान्यकरण, पुराने डेटा का जोखिम और वह टेस्ट जो साबित करता है कि पुराना रीड नहीं हो सकता।',
          title: 'एक कैश जोड़ें'
        },
        'query-tuning': {
          body: '[query] को तेज़ बनाएँ और योजना पहले और बाद में दिखाएँ। यदि योजना नहीं बदलती, तो यह बताएँ और रुक जाएँ।',
          title: 'क्वेरी को ट्यून करें'
        },
        'bundle-size': {
          body: 'बताएँ कि [bundle] को [size] से क्यों बढ़ा और उसे व्यवहार बदले बिना हटाएँ। आकार का अंतर साबित करें।',
          title: 'बंडल को छोटा करें'
        },
        'set-tone': {
          body: 'अब से [tone, e.g. blunt and short] में उत्तर दें। कोड और कमिट अंग्रेज़ी में रखें।',
          title: 'टोन सेट करें'
        },
        'set-format': {
          body: 'पहले परिणाम बताएँ, फिर अधिकतम तीन समर्थक पंक्तियाँ। कोई प्रस्तावना नहीं, अंत में सारांश नहीं।',
          title: 'उत्तर प्रारूप सेट करें'
        },
        'define-boundaries': {
          body: 'इस प्रोजेक्ट के लिए ये नियम याद रखें: हमेशा [do this], कभी [do that]। इन्हें दोबारा पूछे बिना लागू करें।',
          title: 'करने और न करने की बातें तय करें'
        },
        'remember-context': {
          body: 'इसे स्थायी संदर्भ के रूप में सहेजें: [fact]। भविष्य के सत्रों में इसे बिना पूछे उपयोग करें।',
          title: 'यह संदर्भ याद रखें'
        },
        'explain-my-style': {
          body: 'मेरे पिछले संदेश पढ़ें और पाँच बिंदुओं में मेरी कार्यशैली बताएँ, फिर बताएँ कि उसके अनुसार आपको क्या बदलना चाहिए।',
          title: 'मेरी शैली पढ़ें'
        },
        'release-checklist': {
          body: '[version] के लिए रिलीज़ चेकलिस्ट लिखें: क्या सत्यापित है, क्या रिलीज़ होगा, क्या घोषित होगा, और रोलबैक ट्रिगर।',
          title: 'रिलीज़ चेकलिस्ट'
        },
        'migration-plan': {
          body: '[change] के लिए माइग्रेशन योजना लिखें: चरणों का क्रम, क्या सुरक्षित रूप से दो बार चल सकता है, और हर चरण की पुष्टि कैसे करें।',
          title: 'माइग्रेशन योजना'
        },
        'test-plan': {
          body: '[feature] के लिए टेस्ट योजना लिखें: जो मामले मायने रखते हैं, हर एक के लिए एक टेस्ट, और आप पहले कौन-सा लिखेंगे।',
          title: 'टेस्ट योजना'
        },
        'risk-register': {
          body: '[plan] के जोखिम संभावना, प्रभाव और हर एक के लिए सबसे सस्ता शुरुआती संकेत बताते हुए सूचीबद्ध करें।',
          title: 'जोखिम रजिस्टर'
        },
        'rollback-plan': {
          body: '[change] के लिए रोलबैक योजना लिखें: वापस जाने के सटीक चरण, कौन-सा डेटा सुरक्षित रखना है, और रोलबैक सफल था यह कैसे साबित करें।',
          title: 'रोलबैक योजना'
        },
        'debug-repro': {
          body: 'सबसे छोटा [bug] पुनरुत्पादन बनाईं आ देखाईं कि ई फेल हो रहल बा। पुनरुत्पादन भरोसेमंद होखे से पहिले कवनो फिक्स ना करीं।',
          title: 'पुनरुत्पादन बनाईं'
        },
        'read-stacktrace': {
          body: 'ई स्टैक ट्रेस पढ़ीं, हमनी के पहिला फ्रेम के नाम बताईं, आ ओह समय कोड कवन स्थिति में रहे, ऊ कहीं।',
          title: 'स्टैक ट्रेस पढ़ीं'
        },
        'flaky-test': {
          body: 'खोजीं कि [test] फ्लेकी काहे बा: समय, साझा स्थिति भा वातावरण? सबूत रिपोर्ट करीं, फेर कारण ठीक करीं।',
          title: 'फ्लेकी टेस्ट के काबू में करीं'
        },
        'env-diff': {
          body: 'जहाँ [thing] चलेला आ जहाँ फेल होला, ओ दुनू वातावरण के तुलना करीं: वर्जन, पाथ, एनवी वेरिएबल, अनुमति।',
          title: 'वातावरण के तुलना करीं'
        },
        'recover-state': {
          body: 'ई स्थिति टूटल बा: [symptom]। पता करीं कि कवन चीज अभी ठीक बा, ओकर बैकअप लीं, फेर एक-एक सत्यापन योग्य कदम से मरम्मत करीं।',
          title: 'टूटल स्थिति बहाल करीं'
        }
      }
    }
  },
  statusStack: {
    agents: 'एजेंट',
    running: 'चलत बा',
    stop: 'रोक',
    dismiss: 'खारिज करीं',
    coding: {
      title: 'कार्यरत वृक्ष',
      noBranch: 'कोनो शाखा नइखे',
      detached: 'अलग',
      clean: 'साफ',
      review: 'समीक्षा',
      close: 'बंद करीं',
      openChanges: 'परिवर्तन खोलीं',
      openFile: 'फाइल खोलीं',
      stage: 'स्टेज',
      unstage: 'अनस्टेज',
      stageAll: 'सब स्टेज करीं',
      viewAsTree: 'वृक्ष रूप में देखीं',
      viewAsList: 'सूची रूप में देखीं',
      revert: 'वापस करीं',
      revertAll: 'सब वापस करीं',
      revertConfirm: 'ई फाइल के बदलाव छोड़ दीं अउर कमिट कइल अवस्था में वापस करीं? ई पूर्ववत ना होई।',
      revertAllConfirm: 'सब बदलाव छोड़ दीं अउर फाइलन के कमिट कइल अवस्था में वापस करीं? ई पूर्ववत ना होई।',
      staged: 'स्टेज कइल',
      noChanges: 'कोनो बदलाव नइखे',
      notRepo: 'गिट भंडार नइखे',
      noDiff: 'देखावे खातिर कोनो अंतर नइखे',
      scopeUncommitted: 'अकमिट',
      scopeBranch: 'शाखा',
      scopeLastTurn: 'पिछला बारी',
      commit: 'कमिट',
      commitAndPush: 'कमिट अउर पुश',
      generateCommitMessage: 'कमिट संदेश बनावीं',
      stopGenerating: 'बनावे बंद करीं',
      createPr: 'PR बनावल जाय',
      openPr: 'PR खोलल जाय',
      ghMissing: 'GitHub CLI (gh) इंस्टॉल करीं आ PR खोलब खातिर साइन इन करीं',
      agentShip: 'OpenAmer से PR खोलब कहीं',
      agentShipPrompt:
        'वर्तमान बदलाव के समीक्षा करीं, स्पष्ट conventional-commit संदेश के साथ कमिट करीं, ब्रांच पुश करीं, आ pull request खोलल जाय',
      newBranch: 'नया ब्रांच',
      worktrees: 'वर्कट्री',
      changed: count => `${count} बदलल`,
      ahead: count => `${count} आगे`,
      behind: count => `${count} पीछे`,
      commitPlaceholder: 'संदेश (⌘↵ कमिट करने के लिए)',
      branchOffFrom: base => `${base} से नया शाखा`,
      switchTo: branch => `${branch} पर स्विच कर`,
      switchFailed: branch => `${branch} पर स्विच ना हो सके`
    },
    background: count => `${count} पृष्ठभूमि`,
    subagents: count => `${count} उप-एजेंट${count === 1 ? '' : 's'}`,
    todos: (done, total) => `कार्य ${done}/${total}`,
    exit: code => `निकल ${code}`
  },
  updates: {
    stages: {
      idle: 'तैयारी होत बा…',
      prepare: 'तैयारी होत बा…',
      fetch: 'डाउनलोड होत बा…',
      pull: 'लगभग पहुँच गइल…',
      pydeps: 'पूरा होत बा…',
      update: 'OpenAmer अद्यतन होत बा…',
      rebuild: 'डेस्कटॉप ऐप दुबारा बनावत बा…',
      restart: 'OpenAmer दुबारा चालू होत बा…',
      done: 'अद्यतन पूरा भइल',
      manual: 'टर्मिनल से अद्यतन करीं',
      guiSkew: 'डेस्कटॉप ऐप अद्यतन करीं',
      error: 'अद्यतन रोक दिहल गइल'
    },
    checking: 'अद्यतन खोजल जाय…',
    checkFailedTitle: 'अपडेट जाँच ना हो पइल',
    tryAgain: 'दुबारा कोसिस करीं',
    notAvailableTitle: 'अपडेट उपलब्ध नइखे',
    unsupportedMessage: 'OpenAmer के ई संस्करण ऐप के भीतर से आपन आप अपडेट नइखे कर सकत।',
    connectionRetry: 'आपन कनेक्शन जाँचीं आ दुबारा कोसिस करीं।',
    latestBody: 'रउआ नवीनतम संस्करण चालावत बाड़न।',
    latestBodyBackend: 'बैकएंड नवीनतम संस्करण चालावत बा।',
    allSetTitle: 'रउआ तैयार बाड़न',
    availableTitle: 'नया अपडेट उपलब्ध बा',
    availableBody: 'OpenAmer के नया संस्करण इंस्टॉल करे खातिर तैयार बा।',
    availableTitleBackend: 'बैकएंड अपडेट उपलब्ध बा',
    availableBodyBackend: 'जुड़ल OpenAmer बैकएंड के नया संस्करण इंस्टॉल करे खातिर तैयार बा।',
    availableBodyNoChangelog: 'नया संस्करण तैयार बा। ई इंस्टॉल टाइप खातिर रिलीज नोट्स उपलब्ध नइखे।',
    updateNow: 'अभी अपडेट करीं',
    maybeLater: 'बाद में देखी',
    manualTitle: 'आपन टर्मिनल से अपडेट करीं',
    manualBody: 'रउआ OpenAmer कमांड लाइन से इंस्टॉल कइल बाड़न, त अपडेट उहाँओ चली। ई अपन टर्मिनल में पेस्ट करीं:',
    manualPickedUp: 'OpenAmer अगली बार लॉन्च करे पे नया संस्करण ले लें।',
    guiSkewTitle: 'डेस्कटॉप ऐप अपडेट करीं',
    guiSkewBody:
      'बैकएंड अपडेट भइल बा, लेकिन ई डेस्कटॉप ऐप पैकेज बदलल नइखे। OpenAmer डेस्कटॉप ऐप (आपन AppImage / .deb / .rpm) अपडेट करीं या दुबारा इंस्टॉल करीं मिलान खातिर।',
    copy: 'कॉपी',
    copied: 'कॉपी हो गइल',
    done: 'हो गइल',
    applyingBody:
      'OpenAmer अपडेटर अपन विंडो में कब्जा करी आउर अपडेट पूरा भइल पर OpenAmer आपने आप खोल देला। कृपया अपडेट चलत बा त OpenAmer आपने से ना खोलीं।',
    applyingBodyBackend:
      'दूर के बैकएंड अपडेट लागू करत बा आउर रीस्टार्ट होई। OpenAmer आपने आप दुबारा जुड़ जाई जब ऊ तैयार हो जाई।',
    applyingClose: 'ई विंडो बंद हो जाई जब अपडेट चलत बा, तब OpenAmer आपने आप खुल जाई।',
    errorTitle: 'अपडेट पूरा ना भइल',
    errorBody: 'चिंता ना करीं — कुछो ना गइल। अब दुबारा कोशिश करीं।',
    notNow: 'अभी ना',
    applyStatus: {
      preparing: 'बैकएंड अपडेट होत बा…',
      pulling: 'बैकएंड अपडेट होत बा…',
      restarting: 'बैकएंड रीस्टार्ट होत बा अपडेट लोड करे खातिर…',
      notAvailable: 'ई बैकएंड खातिर अपडेट उपलब्ध ना बा।',
      failed: 'बैकएंड अपडेट फेल भइल।',
      noReturn: 'बैकएंड दुबारा ऑनलाइन ना आईल। अपडेट पूरा ना भइल बा — बैकएंड होस्ट चेक करीं।'
    },
    appErrors: {
      updateLocked:
        'अपडेट रोक दइल गइल: दूसर OpenAmer विंडो या openamer चलावत टर्मिनल ई इंस्टॉल रोके बा। ऊ बंद करीं आउर दुबारा कोशिश करीं।',
      updateFailed: 'अपडेट पूरा ना भइल। चिंता ना करीं — कुछो ना गइल। अब दुबारा कोशिश करीं।'
    },
    moreChanges: count => `+ ${count} आउर परिवर्तन${count === 1 ? '' : 's'} शामिल बा।`
  },
  install: {
    stageStates: {
      skipped: 'छोड़ दिहल',
      failed: 'फेल भइल',
      pending: 'बाकी बा',
      running: 'इंस्टॉल होत बा',
      succeeded: 'हो गइल'
    },
    oneTimeTitle: 'OpenAmer के एक बार इंस्टॉल करा के पड़ी',
    installCommand: 'इंस्टॉल कमांड',
    copyCommand: 'कॉपी कमांड',
    viewDocs: 'इंस्टॉल डॉक्स देखीं',
    installTo: 'इंस्टॉल होई',
    retryAfterRun: 'हम चलावले बानी -- दुबारा कोशिश करीं',
    setupChoiceTitle: 'OpenAmer Desktop सेटअप करीं',
    setupChoiceDesc: 'ई ऐप के अपन चलत OpenAmer गेटवे से जोड़ीं, या OpenAmer के इहाँ कंप्यूटर पर इंस्टॉल करीं।',
    connectExistingTitle: 'मौजूद OpenAmer से जुड़ीं',
    connectExistingShort: 'मौजूद के जोड़ीं',
    connectExistingDesc:
      'सेशन टोकन या ब्राउज़र साइन-इन के साथ रिमोट बैकएंड उपयोग करीं। कोनो स्थानीय इंस्टॉल शुरू ना होई।',
    installLocalTitle: 'OpenAmer के स्थानीय रूप से इंस्टॉल करीं',
    installLocalDesc: 'OpenAmer डाउनलोड करीं, ई के Python वातावरण बनावीं, आ इहाँ कंप्यूटर पर बैकएंड चलावीं।',
    localStartUnavailable: 'स्थानीय इंस्टॉल शुरू ना हो सके। OpenAmer Desktop रीस्टार्ट करीं आ दुबारा कोशिश करीं।',
    remoteSetupTitle: 'मौजूद OpenAmer से जुड़ीं',
    remoteSetupDesc: 'अपना गेटवे URL डालीं। OpenAmer Desktop पता लगाई कि टोकन चाही या ब्राउज़र साइन-इन।',
    remoteUrlTitle: 'गेटवे URL',
    remoteUrlDesc: 'OpenAmer गेटवे के बेस URL उपयोग करीं, दूर होखे पर https:// सहित।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'गेटवे प्रमाणीकरण पता लगावल जाय...',
    probeError: 'उहाँ OpenAmer गेटवे तक पहुँच ना हो सके।',
    identityProvider: 'तोहार पहचान प्रदाता',
    authTitle: 'प्रमाणीकरण',
    authSignedIn: 'ब्राउज़र साइन-इन पूरा भइल।',
    connected: 'जुड़ल',
    signIn: 'साइन इन',
    enterUrlFirst: 'पहिले गेटवे URL दर्ज करीं।',
    signInIncomplete: 'प्रमाणीकरण पूरा होखे से पहिले साइन-इन विंडो बंद भइल।',
    tokenTitle: 'सत्र टोकन',
    tokenDesc: 'दूरस्थ गेटवे .env फाइल से सत्र टोकन चिपकावीं।',
    pasteSessionToken: 'सत्र टोकन चिपकावीं',
    incompleteSignInTest: 'ई OAuth-gated गेटवे के परीक्षण करे से पहिले साइन इन करीं।',
    incompleteTokenTest: 'ई गेटवे के परीक्षण करे से पहिले सत्र टोकन दर्ज करीं।',
    testConnection: 'कनेक्शन जाँचीं',
    applyRemote: 'लागू करीं आ दुबारा जुड़ीं',
    backToSetup: 'वापस',
    failedTitle: 'इंस्टॉलेशन विफल',
    settingUpTitle: 'OpenAmer एजेंट सेटअप होत बा',
    finishingTitle: 'समाप्त होत बा',
    failedDesc:
      'इंस्टॉल चरण विफल भइल। विंडोज पर, ई तब हो सकेला जब कोनो दूसरा OpenAmer CLI या डेस्कटॉप इंस्टेंस चलत बा। चलत OpenAmer इंस्टेंस बंद करीं, फिर पुनः प्रयास करीं। नीचे विवरण या डेस्कटॉप लॉग में पूरा ट्रांसक्रिप्ट देखीं।',
    activeDesc:
      'ई एक बार के सेटअप बा। OpenAmer इंस्टॉलर निर्भरता डाउनलोड करत बा आ तोहार मशीन कॉन्फ़िगर करत बा। अगला लॉन्च में ई चरण छोड़ देब।',
    fetchingManifest: 'इंस्टॉलर मैनिफेस्ट ला रहल बा...',
    error: 'त्रुटि',
    hideOutput: 'इंस्टॉलर आउटपुट छुपाव',
    showOutput: 'इंस्टॉलर आउटपुट देखाव',
    noOutput: 'अभी तक कोनो आउटपुट नइखे।',
    cancelling: 'रद्द होत बा...',
    cancelInstall: 'इंस्टॉल रद्द करीं',
    transcriptSaved: 'पूरा ट्रांसक्रिप्ट सेव भइल बा',
    copiedOutput: 'कॉपी भइल!',
    copyOutput: 'आउटपुट कॉपी करीं',
    reloadRetry: 'रीलोड करी आ पुनः प्रयास करीं',
    unsupportedDesc: platform =>
      `स्वचालित पहिला लॉन्च इंस्टॉल ${platform} पर अभी उपलब्ध नइखे। टर्मिनल खोल आ नीचे के कमांड चलाव, तब ऐप दुबारा लॉन्च कर। बाद के लॉन्च इहो चरण छोड़ देब।`,
    authNeedsOauth: provider => `इहो गेटवे टेस्ट करे से पहिले ${provider} से साइन इन कर।`,
    signInWith: provider => `${provider} से साइन इन कर`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} से जुड़ल`,
    progress: (completed, total) => `${completed} में से ${total} चरण पूरा`,
    currentStage: stage => ` -- अब: ${stage}`,
    lines: count => `${count} लाइन${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'चली OpenAmer Agent से सेटअप करी',
    headerDesc: 'चैट सुरू करे खातिर मॉडल प्रोवाइडर जोड़ीं। ज्यादातर विकल्प एक क्लिक में हो जाला।',
    preparingInstall: 'Openamer इंस्टॉल खतम करत बा। पहिला बार में ई आमतौर पर एक मिनट से कम समय लेला।',
    starting: 'Openamer सुरू होत बा…',
    lookingUpProviders: 'प्रोवाइडर खोजल जा रहल बा...',
    collapse: 'सिकोड़',
    otherProviders: 'अन्य प्रदाता',
    haveApiKey: 'हमार पास API key बा',
    chooseLater: 'हम बाद में प्रदाता चुनब',
    recommended: 'सिफारिश',
    connected: 'जुड़ल',
    featuredPitch: 'एक सब्सक्रिप्शन, 300+ फ्रंटियर मॉडल — OpenAmer चलावे खातिर सिफारिश तरीका',
    fireworksPitch: 'डायरेक्ट मॉडल API — Fireworks-hosted फ्रंटियर मॉडल',
    openRouterPitch: 'एक key, सैकड़ों मॉडल — एक ठोस डिफ़ॉल्ट',
    apiKeyOptions: {
      fireworks: {
        short: 'डायरेक्ट मॉडल API',
        description: 'Fireworks AI द्वारा होस्ट कइल मॉडल के डायरेक्ट एक्सेस।'
      },
      openrouter: {
        short: 'एक key, अनेकों मॉडल',
        description: 'एक key के पीछे सैकड़ों मॉडल होस्ट करत बा। नया इंस्टॉल खातिर बढ़िया डिफ़ॉल्ट।'
      },
      openai: {
        short: 'GPT-क्लास मॉडल',
        description: 'OpenAI मॉडल के डायरेक्ट एक्सेस।'
      },
      gemini: {
        short: 'Gemini मॉडल',
        description: 'Google Gemini मॉडल के डायरेक्ट एक्सेस।'
      },
      xai: {
        short: 'Grok मॉडल',
        description: 'xAI Grok मॉडल के डायरेक्ट एक्सेस।'
      },
      local: {
        short: 'सेल्फ-होस्टेड',
        description:
          'OpenAmer के स्थानीय या सेल्फ-होस्टेड OpenAI-संगत एंडपॉइंट (vLLM, llama.cpp, Ollama, आदि) पर सेट करीं।'
      }
    },
    backToSignIn: 'साइन इन पर वापस जाईं',
    getKey: 'की प्राप्त करें',
    replaceCurrent: 'वर्तमान मान बदल दें',
    pasteApiKey: 'API की चिपकाएं',
    localApiKeyPlaceholder: 'API की (वैकल्पिक — केवल अगर आपके एंडपॉइंट के आवश्यकता हो)',
    couldNotSave: 'प्रमाणपत्र सहेजा न जा सका।',
    connecting: 'कनेक्ट हो रहा है',
    update: 'अपडेट करें',
    flowSubtitles: {
      pkce: 'आपका ब्राउज़र खोलकर साइन इन करता है, फिर यहाँ जारी रहता है',
      device_code: 'आपके ब्राउज़र में सत्यापन पृष्ठ खोलता है — OpenAmer स्वचालित रूप से कनेक्ट होता है',
      external: 'अपने टर्मिनल में एक बार साइन इन करें, फिर चैट पर वापस आएं'
    },
    signInFailed: 'साइन इन विफल। पुनः प्रयास करें।',
    pickDifferentProvider: 'अलग प्रदाता चुनें',
    authorizeThere: 'वहाँ OpenAmer के अधिकृत करें।',
    copyAuthCode: 'प्राधिकरण कोड कॉपी करें आउर नीचे चिपकाएं।',
    pasteAuthCode: 'प्राधिकरण कोड चिपकाएं',
    reopenAuthPage: 'प्राधिकरण पृष्ठ फिर से खोलें',
    reopenSignInPage: 'साइन इन पृष्ठ फिर से खोलें',
    waitingAuthorize: 'आपके अधिकृत करे के प्रतीक्षा बा...',
    signedIn: 'हम साइन इन कर लेनी',
    reopenVerification: 'सत्यापन पन्ना दुबारा खोलें',
    copy: 'कॉपी',
    defaultModel: 'डिफ़ॉल्ट मॉडल',
    freeTier: 'मुफ़्त स्तर',
    pro: 'प्रो',
    free: 'मुफ़्त',
    change: 'बदलें',
    startChatting: 'शुरू करें',
    startingSignIn: provider => `${provider} खातिर साइन-इन शुरू होत बा...`,
    verifyingCode: provider => `${provider} से तोहार कोड जांचत बानी...`,
    connectedProvider: provider => `${provider} जुड़ गइल`,
    connectedPicking: provider => `${provider} जुड़ गइल. डिफ़ॉल्ट मॉडल चुनत बानी...`,
    signInWith: provider => `${provider} से साइन इन करीं`,
    openedBrowser: provider => `हम तोहार ब्राउज़र में ${provider} खोल देल बानी।`,
    autoBrowser: provider =>
      `हम तोहार ब्राउज़र में ${provider} खोल देल बानी। उहाँ OpenAmer के अधिकृत करीं अउर तऽ स्वचालित रूप से जुड़ जाईब — कॉपी या पेस्ट के कोनो जरूरत नइखे।`,
    externalPending: provider =>
      `${provider} अपन CLI से साइन इन करत बा। ई कमांड टर्मिनल में चलावीं, फिर वापस आइके "हम साइन इन कर लेनी" चुनीं:`,
    deviceCodeOpened: provider => `हम तोहार ब्राउज़र में ${provider} खोल देल बानी। उहाँ ई कोड डालीं:`,
    price: (input, output) => `${input} इन / ${output} आउट प्रति Mtok`,
    docs: provider => `${provider} डॉक्स`
  },
  modelPicker: {
    title: 'मॉडल बदलें',
    current: 'वर्तमान:',
    unknown: '(अज्ञात)',
    search: 'प्रदाता आउर मॉडल छानें...',
    noModels: 'कोनो मॉडल ना मिलल।',
    addProvider: 'प्रदाता जोड़ें',
    loadFailed: 'मॉडल लोड ना हो सके',
    noAuthenticatedProviders: 'कोनो प्रमाणित प्रदाता ना बा।',
    pro: 'प्रो',
    proNeedsSubscription: 'प्रो मॉडल के खातिर भुगतान वाला OpenAmer सब्सक्रिप्शन चाही।',
    free: 'मुफ़्त',
    freeTier: 'मुफ़्त स्तर',
    priceTitle: 'इनपुट / आउटपुट मूल्य प्रति मिलियन टोकन',
    wasPrice: 'रहल'
  },
  modelVisibility: {
    title: 'मॉडल',
    search: 'मॉडल खोजी',
    noAuthenticatedProviders: 'कोनो प्रमाणित प्रदाता नइखे।',
    addProvider: 'प्रदाता जोड़ें…'
  },
  shell: {
    windowControls: 'विंडो नियंत्रण',
    paneControls: 'पेन नियंत्रण',
    appControls: 'ऐप नियंत्रण',
    modelMenu: {
      search: 'मॉडल खोजी',
      noModels: 'कोनो मॉडल नइखे मिलल',
      editModels: 'मॉडल संपादित करें…',
      refreshModels: 'मॉडल रीफ्रेश करें',
      fast: 'तेज'
    },
    modelOptions: {
      noOptions: 'ई मॉडल खातिर कोनो विकल्प नइखे',
      options: 'विकल्प',
      thinking: 'सोंचत बानी',
      fast: 'तेज',
      effort: 'प्रयास',
      minimal: 'न्यूनतम',
      low: 'कम',
      medium: 'मध्यम',
      high: 'उच्च',
      xhigh: 'अतिरिक्त उच्च',
      max: 'अधिकतम',
      ultra: 'अल्ट्रा',
      updateFailed: 'मॉडल विकल्प अद्यतन विफल',
      fastFailed: 'फास्ट मोड अद्यतन विफल'
    },
    gatewayMenu: {
      gateway: 'गेटवे',
      connected: 'जुड़ल',
      connecting: 'जुड़त बा',
      offline: 'ऑफलाइन',
      inferenceReady: 'अनुमान तैयार',
      inferenceNotReady: 'अनुमान तैयार नइखे',
      checkingInference: 'अनुमान जांचत बा',
      disconnected: 'डिस्कनेक्टेड',
      openSystem: 'सिस्टम पैनल खोलें',
      recentActivity: 'हाल के गतिविधि',
      viewAllLogs: 'सब लॉग देखें →',
      messagingPlatforms: 'मैसेजिंग प्लेटफॉर्म',
      connection: label => `कनेक्शन: ${label}`
    },
    approvalMode: {
      title: 'अनुमति मोड',
      manual: 'मैनुअल',
      manualDescription: 'अनुमति चाही वाले काम से पहिले पूछीं',
      smart: 'स्मार्ट',
      smartDescription: 'आपने आप काम के जांच करीं आ जरूरत पड़ल पर पूछीं',
      off: 'बंद',
      offDescription: 'बिना अनुमति प्रॉम्प्ट के चलावल जाय',
      ariaLabel: mode => `अनुमति मोड: ${mode}`
    },
    statusbar: {
      unknown: 'अज्ञात',
      restart: 'रीस्टार्ट',
      update: 'अपडेट',
      updateInProgress: 'अपडेट चलत बा',
      closeCommandCenter: 'कमांड सेंटर बंद करीं',
      openCommandCenter: 'कमांड सेंटर खोलीं',
      showTerminal: 'टर्मिनल देखावल जाय',
      hideTerminal: 'टर्मिनल छुपावल जाय',
      gateway: 'गेटवे',
      gatewayReady: 'तैयार',
      gatewayNeedsSetup: 'सेटअप चाही',
      gatewayChecking: 'जांच चलत बा',
      gatewayConnecting: 'कनेक्ट होत बा',
      contextUsagePanel: {
        categories: {
          subagent_definitions: 'सबएजेंट परिभाषा',
          system_prompt: 'सिस्टम प्रॉम्प्ट',
          tool_definitions: 'टूल परिभाषा',
          conversation: 'बातचीत',
          mcp: 'MCP',
          memory: 'मेमोरी',
          rules: 'नियम',
          skills: 'कौशल'
        },
        empty: 'अभी कवनो संदर्भ डेटा नइखे',
        loading: 'लोड होत बा…',
        title: 'संदर्भ उपयोग',
        percentFull: percent => `${percent}% भरा बा`,
        tokenSummary: (used, max) => `${used} / ${max} टोकन`
      },
      openContextUsage: 'संदर्भ उपयोग विवरण खोलल',
      session: 'सत्र',
      runtimeSessionElapsed: 'रनटाइम सत्र बीता',
      yoloOn: 'YOLO चालू — खतरनाक कमांड स्वतः स्वीकृत बा। बंद करे खातिर क्लिक करीं। Shift+click से वैश्विक टॉगल होई।',
      yoloOff: 'YOLO बंद — खतरनाक कमांड स्वतः स्वीकृत करे खातिर क्लिक करीं। Shift+click से वैश्विक टॉगल होई।',
      modelNone: 'केहू नइखे',
      noModel: 'कवनो मॉडल नइखे',
      switchModel: 'मॉडल बदलल',
      openModelPicker: 'मॉडल चयनकर्ता खोलल',
      modelPinned: 'तोहरे द्वारा पिन कइल; नया चैट सेटिंग्स के डिफॉल्ट के जगा ई उपयोग करी',
      commitsBehind: (count, branch) => `${count} कमिट${count === 1 ? '' : 's'} ${branch} से पीछे बा`,
      desktopVersion: version => `OpenAmer डेस्कटॉप v${version}`,
      backendVersion: version => `बैकएंड v${version}`,
      clientLabel: version => `क्लाइंट v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `रिमोट: ${host}`,
      connectionCloud: host => `क्लाउड: ${host}`,
      connectionCloudTooltip: host => `OpenAmer क्लाउड पर ${host} से जुड़ल · प्रबंधन खातिर क्लिक करीं`,
      connectionSshTooltip: host => `SSH से ${host} से जुड़ल · प्रबंधन खातिर क्लिक करीं`,
      connectionRemoteTooltip: host => `रिमोट बैकएंड ${host} से जुड़ल · प्रबंधन खातिर क्लिक करीं`,
      backendLabel: version => `बैकएंड v${version}`,
      commit: sha => `कमिट ${sha}`,
      branch: branch => `शाखा ${branch}`,
      gatewayOffline: 'ऑफलाइन',
      gatewayRestarting: 'पुनः आरंभ हो रहा है…',
      gatewayTitle: 'OpenAmer इन्फरेंस गेटवे स्थिति',
      agents: 'एजेंट्स',
      closeAgents: 'एजेंट्स बंद करें',
      openAgents: 'एजेंट्स खोलें',
      subagents: count => `${count} सबएजेंट${count === 1 ? '' : 's'}`,
      failed: count => `${count} फेल भइल`,
      running: count => `${count} चलत बा`,
      cron: 'क्रॉन',
      openCron: 'क्रॉन जॉब्स खोलें',
      webhooks: 'वेबहुक्स',
      openWebhooks: 'वेबहुक्स खोलें',
      starmap: 'मेमोरी ग्राफ',
      openStarmap: 'मेमोरी ग्राफ खोलें',
      turnRunning: 'चलत बा',
      currentTurnElapsed: 'वर्तमान बारी बीती',
      contextUsage: 'संदर्भ उपयोग',
      modelTitle: (provider, model) => `मॉडल · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'दाहिन साइडबार',
    panelsAria: 'दाहिन साइडबार पैनल',
    files: 'फाइल सिस्टम',
    terminal: 'टर्मिनल',
    noFolderSelected: 'कोनो फोल्डर चुनल नइखे',
    changeCwdTitle: 'कार्य निर्देशिका बदलल जाय',
    remotePickerTitle: 'दूर के फोल्डर चुनल जाय',
    remotePickerDescription: 'जुड़ल बैकएंड पर फोल्डर ब्राउज़ करल जाय।',
    remotePickerSelect: 'फोल्डर चुनल जाय',
    openFolder: 'फोल्डर खोलल जाय',
    refreshTree: 'ट्री रीफ्रेश करल जाय',
    collapseAll: 'सभे फोल्डर सिकोड़ल जाय',
    previewUnavailable: 'पूर्वावलोकन उपलब्ध नइखे',
    noProjectTitle: 'कोनो परियोजना नइखे',
    noProjectBody: 'फाइल ब्राउज़ करे आ परिवर्तन समीक्षा करे खातिर परियोजना खोलल जाय।',
    noProjectOpen: 'कोनो परियोजना खुलेल नइखे',
    noDiffs: 'कोनो अंतर नइखे',
    unreadableTitle: 'अपठनीय',
    emptyTitle: 'खाली',
    emptyBody: 'ई फोल्डर खाली बा।',
    treeErrorTitle: 'ट्री त्रुटि',
    treeErrorBody: 'फाइल ट्री ई फोल्डर रेंडर करे में त्रुटि भेटल।',
    tryAgain: 'फेर कोसिस करल जाय',
    loadingTree: 'फाइल ट्री लोड होत बा',
    loadingFiles: 'फाइल लोड होत बा',
    terminalHide: 'टर्मिनल छुपाव',
    terminalsAria: 'टर्मिनल',
    terminalNew: 'नया टर्मिनल',
    terminalCloseOthers: 'बाकी बन्द कर',
    terminalCloseAll: 'सब बन्द कर',
    addToChat: 'चैट में जोड़',
    folderTip: cwd => `${cwd} — फोल्डर बदल खातिर क्लिक करीं`,
    couldNotPreview: path => `${path} के preview ना हो सकी`,
    unreadableBody: error => `ई folder (${error}) पढ़ल ना जा सके`
  },
  preview: {
    tab: 'प्रीव्यू',
    closeOthers: 'बाकी बन्द कर',
    closeToRight: 'दाहिने बन्द कर',
    closeAll: 'सब बन्द कर',
    closePane: 'प्रीव्यू पेन बन्द कर',
    loading: 'प्रीव्यू लोड होत बा',
    unavailable: 'प्रीव्यू उपलब्ध नइखे',
    opening: 'खोलत बा...',
    hide: 'छुपाव',
    openPreview: 'प्रीव्यू खोल',
    openInBrowser: 'ब्राउज़र में खोल',
    sourceLineTitle: 'सेलेक्ट खातिर क्लिक कर · एक्सटेंड खातिर शिफ्ट-क्लिक कर · कम्पोजर में ड्रैग कर',
    source: 'स्रोत',
    renderedPreview: 'पूर्वावलोकन',
    diff: 'अंतर',
    unknownSize: 'अज्ञात आकार',
    binaryTitle: 'ई बाइनरी फाइल जइसन बा',
    largeTitle: 'ई फाइल बड़ बा',
    previewAnyway: 'फिरो पूर्वावलोकन करीं',
    truncated: 'पहिला 512 KB देखावत बा।',
    noInlineTitle: 'इनलाइन पूर्वावलोकन नइखे',
    edit: 'संपादन',
    editing: 'संपादन होत बा',
    unsavedChanges: 'अनसेव परिवर्तन',
    diskChangedTitle: 'डिस्क पर फाइल बदलल बा',
    diskChangedBody:
      'ई फाइल तभन बदलल बा जब से रउवा खोले बाड़न। अपन संस्करण से ओवरराइट करीं, ना त संपादन छोड़ के दुबारा लोड करीं?',
    overwrite: 'ओवरराइट',
    discardReload: 'छोड़ के दुबारा लोड करीं',
    console: {
      deselect: 'एंट्री अनचयन करीं',
      select: 'एंट्री चयन करीं',
      copyFailed: 'कंसोल आउटपुट कॉपी ना हो सके',
      copyEntry: 'ई एंट्री कॉपी करीं',
      sendEntry: 'ई एंट्री चैट में भेजीं',
      resize: 'प्रीव्यू कंसोल साइज बदलीं',
      title: 'प्रीव्यू कंसोल',
      sendToChat: 'चैट में भेजीं',
      copySelected: 'चुनल गइल के क्लिपबोर्ड पर कॉपी करीं',
      copyAll: 'सब क्लिपबोर्ड पर कॉपी करीं',
      copy: 'कॉपी करीं',
      clear: 'साफ करीं',
      empty: 'अभी कोनो कंसोल संदेश नइखे।',
      promptHeader: 'प्रीव्यू कंसोल:',
      sentTitle: 'चैट में भेजल गइल',
      messages: count => `${count} कंसोल संदेश`,
      selected: count => `${count} चुनी गइल`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} composer में जोड़ल गइल`
    },
    web: {
      appFailedToBoot: 'प्रीव्यू ऐप बूट नइखे हो पवल',
      serverNotFound: 'सर्वर नइखे मिलल',
      failedToLoad: 'प्रीव्यू लोड नइखे हो पवल',
      tryAgain: 'फेर कोशिश करीं',
      restarting: 'OpenAmer रीस्टार्ट हो रहल बा...',
      askRestart: 'OpenAmer से सर्वर रीस्टार्ट करे ला कहीं',
      restartingTitle: 'प्रीव्यू सर्वर रीस्टार्ट हो रहल बा',
      restartingMessage: 'OpenAmer बैकग्राउंड में काम कर रहल बा। प्रगति खातिर प्रीव्यू कंसोल देखीं।',
      restartFailed: 'सर्वर रीस्टार्ट नइखे हो पवल',
      hideConsole: 'पूर्वावलोकन कंसोल छुपावल जाय',
      showConsole: 'पूर्वावलोकन कंसोल देखावल जाय',
      hideDevTools: 'पूर्वावलोकन DevTools छुपावल जाय',
      openDevTools: 'पूर्वावलोकन DevTools खोलल जाय',
      unknownError: 'अनजान त्रुटि',
      restartedTitle: 'पूर्वावलोकन सर्वर पुनः सुरू भइल',
      reloadingNow: 'अब पूर्वावलोकन पुनः लोड होत बा।',
      restartFailedTitle: 'पूर्वावलोकन पुनः सुरू असफल भइल',
      restartFailedMessage: 'OpenAmer सर्वर पुनः सुरू ना कर सकी।',
      stillWorking:
        'OpenAmer अभी काम करत बा, लेकिन पुनः सुरू के परिणाम अबहिं ना आईल बा। सर्वर कमांड अग्रभूमि में चलत बा सकत बा।',
      workspaceReloading: 'कार्यक्षेत्र बदलल, पूर्वावलोकन पुनः लोड होत बा',
      moduleMimeDescription:
        'मॉड्यूल स्क्रिप्ट गलत MIME प्रकार से परोसा जा रहल बा। ई आमतौर पर मतलब बा कि स्थैतिक फाइल सर्वर Vite/React ऐप परोसत बा, परियोजना डेव सर्वर के जगह।',
      unreachableDescription: 'पूर्वावलोकन पृष्ठ तक ना पहुंचल जा सकील।',
      fallbackTitle: 'पूर्वावलोकन',
      lookingRestart: taskId => `OpenAmer preview server खोजत बा restart करे खातिर (${taskId})`,
      startRestartFailed: message => `Server restart सुरू ना हो सके: ${message}`,
      finishedRestarting: message => `OpenAmer preview server restart कर के खतम कइल${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server restart फेल भइल: ${message}`,
      fileChanged: url => `File बदलल, preview दुबारा लोड होत बा: ${url}`,
      filesChanged: (count, url) => `${count} file बदलल, preview दुबारा लोड होत बा: ${url}`,
      watchFailed: message => `Preview file के निगरानी ना हो सके: ${message}`,
      loadFailedConsole: (code, message) => `Load फेल भइल${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} खोलीं`
    },
    closeTab: label => `${label} बंद करीं`,
    linkHint: '⌘/Ctrl-क्लिक पूर्वावलोकन फलक खातिर',
    binaryBody: label => `${label} के preview में unreadable text देखाई दे सकत बा`,
    largeBody: (label, size) => `${label} ${size} बा। OpenAmer केवल पहिला 512 KB देखाई।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} के अबहियो संदर्भ के रूप में जोड़ल जा सकेला।`,
    saveFailed: message => `सेव ना हो सके: ${message}`
  },
  zones: {
    showHeader: 'हेडर देखावल जाय',
    hideHeader: 'हेडर छुपावल जाय',
    minimize: 'न्यूनतम करीं',
    restore: 'पुनर्स्थापित करीं',
    closeRunningTitle: 'चलत टैब बंद करीं?',
    closeRunningBody:
      'ई चैट अभी काम करत बा (आवा तोहार इनपुट के इंतजार करत बा)। टैब बंद करब से ई छुप जाई — सत्र अपन प्रगति रखत बा आ साइडबार से पुनः खोलल जा सकत बा।',
    closeRunningConfirm: 'टैब बंद करीं',
    closeOthers: 'बाकी बंद करीं',
    closeToRight: 'दाहिने के बंद करीं',
    closeAll: 'सब बंद करीं',
    newSessionTab: 'नया सेशन टैब',
    dirUp: 'ऊपर',
    dirDown: 'नीचे',
    dirLeft: 'बाएं',
    dirRight: 'दाहिने',
    pluginDisabledBody: 'सेटिंग्स → प्लगइन्स में दुबारा चालू करीं पेन वापस लावे खातिर।',
    editTitle: 'लेआउट',
    editHint: 'लेआउट चुनें, या जोन के बीच पेन खींचें। जोन पर राइट-क्लिक करीं विभाजित करबे खातिर।',
    reset: 'रीसेट',
    templates: 'टेम्पलेट',
    custom: 'कस्टम',
    newGridLayout: 'नया ग्रिड लेआउट',
    saveCurrentAs: 'वर्तमान व्यवस्था टेम्पलेट के रूप में सहेजें',
    nameLayoutPlaceholder: 'इस लेआउट के नाम दें…',
    zoneEditorTitle: 'जोन संपादक',
    editorHintPre: 'क्लिक करीं विभाजित करबे खातिर ·',
    editorHintPost: 'रेखा पलटें · जोन के पार खींचकर मिलाएं · साझा किनारों को खींचकर आकार बदलें',
    templateColumns: 'कॉलम',
    templateRows: 'पंक्तियाँ',
    templateGrid: 'ग्रिड',
    templatePriority: 'प्राथमिकता',
    saveApply: 'सेव करें और लागू करें',
    notExpressible: 'यह व्यवस्था इंटरलॉक करती है (पिनव्हील) — अभी नेस्टेड स्प्लिट के रूप में व्यक्त नहीं की जा सकती',
    split: dir => `${dir} विभाजित करीं`,
    move: dir => `${dir} ले जाईं`,
    pluginDisabled: pluginId => `प्लगइन "${pluginId}" अक्षम`,
    missingPane: paneId => `pane ना बा: ${paneId}`,
    deletePreset: name => `${name} मिटाईं`,
    zoneTag: index => `क्षेत्र ${index}`,
    mergeZones: count => `${count} क्षेत्र के मिलाईं`,
    customZoneName: count => `अनुकूलित ${count}-क्षेत्र`,
    layoutNamePlaceholder: fallback => `लेआउट नाम (${fallback})`,
    zoneCount: count => `${count} क्षेत्र`
  },
  assistant: {
    thread: {
      loadingSession: 'सत्र लोड हो रहा है',
      showEarlier: 'पुराने संदेश दिखाएं',
      loadingResponse: 'OpenAmer जवाब लोड कर रहा है',
      thinking: 'सोच रहा है',
      copy: 'कॉपी करें',
      refresh: 'रीफ्रेश करें',
      moreActions: 'अधिक कार्य',
      branchNewChat: 'नए चैट में शाखा',
      dismissError: 'त्रुटि हटाएं',
      readAloudFailed: 'जोर से पढ़ने में विफल',
      preparingAudio: 'ऑडियो तैयार हो रहा है...',
      stopReading: 'पढ़ना बंद करें',
      readAloud: 'जोर से पढ़ें',
      editMessage: 'संदेश संपादित करीं',
      expandMessage: 'संदेश बढ़ावीं',
      scrollToBottom: 'तलवा तक स्क्रॉल करीं',
      stop: 'रोक द',
      restorePrevious: 'पिछला चेकपॉइंट बहाल करीं',
      restoreCheckpoint: 'चेकपॉइंट बहाल करीं',
      restoreFromHere: 'चेकपॉइंट बहाल करीं — इहाँ से दुबारा चलावीं',
      restoreTitle: 'इहाँ तक बहाल करीं?',
      restoreBody: 'इहाँ के बाद सब कन्वर्सेशन से हट जाई, आ प्रॉम्प्ट इहाँ से दुबारा चल जाई।',
      restoreConfirm: 'बहाल करीं आ दुबारा चलावीं',
      restoreNext: 'अगला चेकपॉइंट बहाल करीं',
      goForward: 'आगे बढ़ीं',
      sendEdited: 'संपादित संदेश भेजीं',
      attachingFile: 'जोड़त बानी…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `आज, ${time}`,
      yesterday: time => `कल, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer गेटवे जुड़ल नइखे',
      sendFailed: 'अनुमति जवाब भेजल ना जा सकील',
      run: 'चलावीं',
      command: 'कमांड',
      moreOptions: 'अनुमति के अउरी विकल्प',
      allowSession: 'इहाँ सत्र के अनुमति द',
      alwaysAllowMenu: 'हमेशा अनुमति दअ…',
      jumpToApproval: 'अनुमति चाही',
      reject: 'अस्वीकार करीं',
      alwaysTitle: 'ई आदेश के हमेशा अनुमति दअ?',
      alwaysAllow: 'हमेशा अनुमति दअ',
      alwaysDescription: pattern =>
        `ई “${pattern}” pattern तोहार permanent allowlist (~/.openamer/config.yaml) में जोड़ देला। OpenAmer ई जइसन command के दुबारा ना पूछी — ई session में ना भविष्य में।`
    },
    clarify: {
      notReady: 'स्पष्टीकरण अनुरोध अभी तैयार नइखे',
      gatewayDisconnected: 'OpenAmer गेटवे जुड़ल नइखे',
      sendFailed: 'स्पष्टीकरण जवाब भेजल ना जा सकील',
      loadingQuestion: 'प्रश्न लोड होत बा…',
      other: 'अन्य (आपन जवाब टाइप करीं)',
      placeholder: 'आपन जवाब टाइप करीं…',
      skip: 'छोड़ दअ',
      skipped: 'छोड़ दइल गइल',
      continueLabel: 'आगे बढ़अ',
      lateAnswerTip: 'ई जवाब के फॉलो-अप संदेश के रूप में मसौदा तैयार करीं',
      lateAnswerHint: 'ई प्रॉम्प्ट अब इंतजार नइखे करत। फॉलो-अप संदेश के रूप में मसौदा तैयार करे खातिर एगो विकल्प चुनअ।',
      lateAnswer: (question, choice) => `Re: "${question}" — मेरा उत्तर: ${choice}`
    },
    tool: {
      code: 'कोड',
      copyCode: 'कोड कॉपी करीं',
      renderingImage: 'छवि रेंडर होत बा',
      copyOutput: 'आउटपुट कॉपी करीं',
      copyCommand: 'कमांड कॉपी करीं',
      copyContent: 'कंटेंट कॉपी करीं',
      copyUrl: 'URL कॉपी करीं',
      copyResults: 'परिणाम कॉपी करीं',
      copyQuery: 'क्वेरी कॉपी करीं',
      copyFile: 'फाइल कॉपी करीं',
      copyPath: 'पथ कॉपी करीं',
      outputAlt: 'टूल आउटपुट',
      rawResponse: 'कच्चा जवाब',
      copyActivity: 'गतिविधि कॉपी करीं',
      recoveredOne: '1 असफल चरण के बाद पुनर्प्राप्त',
      failedOne: '1 चरण असफल',
      statusRunning: 'चलत बा',
      statusError: 'त्रुटि',
      statusRecovered: 'पुनर्प्राप्त',
      statusDone: 'हो गइल',
      actions: {
        read: 'पढ़ल',
        reading: 'पढ़त बा',
        opened: 'खुलल',
        opening: 'खुलत बा',
        failedToOpen: 'खोलल में असफल',
        searched: 'खोजल गइल',
        searching: 'खोजल जाईत बा',
        ran: 'चलवल गइल',
        running: 'चलत बा',
        ranCode: 'कोड चलवल गइल',
        runningCode: 'स्क्रिप्टिंग'
      },
      prefixes: {
        browser: 'ब्राउज़र',
        web: 'वेब'
      },
      titles: {
        browser_click: {
          done: 'पन्ना के एलिमेंट क्लिक कइल गइल',
          pending: 'पन्ना के एलिमेंट क्लिक कइल जाईत बा',
          pendingAction: 'क्लिक कइल जाईत बा'
        },
        browser_fill: {
          done: 'फॉर्म फील्ड भरल गइल',
          pending: 'फॉर्म फील्ड भरल जाईत बा',
          pendingAction: 'भरल जाईत बा'
        },
        browser_navigate: {
          done: 'पन्ना खोलल गइल',
          pending: 'पन्ना खोलल जाईत बा',
          pendingAction: 'खोलल जाईत बा'
        },
        browser_snapshot: {
          done: 'पन्ना के स्नैपशॉट कैप्चर कइल गइल',
          pending: 'पन्ना के स्नैपशॉट कैप्चर कइल जाईत बा',
          pendingAction: 'कैप्चर होत बा'
        },
        browser_take_screenshot: {
          done: 'कैप्चर कइल स्क्रीनशॉट',
          pending: 'स्क्रीनशॉट कैप्चर होत बा',
          pendingAction: 'कैप्चर होत बा'
        },
        browser_type: {
          done: 'पन्ना पर टाइप कइल',
          pending: 'पन्ना पर टाइप होत बा',
          pendingAction: 'टाइप होत बा'
        },
        clarify: {
          done: 'सवाल पूछल',
          pending: 'सवाल पूछत बानी',
          pendingAction: 'पूछत बानी'
        },
        cronjob: {
          done: 'क्रॉन जॉब',
          pending: 'क्रॉन जॉब शेड्यूल होत बा',
          pendingAction: 'शेड्यूल होत बा'
        },
        edit_file: {
          done: 'फाइल संपादित कइल',
          pending: 'फाइल संपादित होत बा',
          pendingAction: 'संपादित होत बा'
        },
        execute_code: {
          done: 'कोड चलावल',
          pending: 'स्क्रिप्टिंग',
          pendingAction: 'स्क्रिप्टिंग'
        },
        image_generate: {
          done: 'इमेज जेनरेट कइल',
          pending: 'छवि बनावत बा',
          pendingAction: 'बनावत बा'
        },
        list_files: {
          done: 'सूचीबद्ध फाइल',
          pending: 'फाइल सूचीबद्ध करत बा',
          pendingAction: 'सूचीबद्ध करत बा'
        },
        patch: {
          done: 'पैच किया गइल फाइल',
          pending: 'फाइल पैच करत बा',
          pendingAction: 'पैच करत बा'
        },
        read_file: {
          done: 'फाइल पढ़ल',
          pending: 'फाइल पढ़त बा',
          pendingAction: 'पढ़त बा'
        },
        search_files: {
          done: 'खोजल गइल फाइल',
          pending: 'फाइल खोजत बा',
          pendingAction: 'खोजत बा'
        },
        session_search_recall: {
          done: 'खोजल गइल सत्र इतिहास',
          pending: 'सत्र इतिहास खोजत बा',
          pendingAction: 'खोजत बा'
        },
        terminal: {
          done: 'कमांड चलावल गइल',
          pending: 'कमांड चलावत बा',
          pendingAction: 'चलत बा'
        },
        todo: {
          done: 'टूडू अपडेट भइल',
          pending: 'टूडू अपडेट होत बा',
          pendingAction: 'अपडेट होत बा'
        },
        vision_analyze: {
          done: 'तस्वीर विश्लेषित',
          pending: 'तस्वीर विश्लेषण होत बा',
          pendingAction: 'विश्लेषण होत बा'
        },
        web_extract: {
          done: 'वेबपेज पढ़ल गइल',
          pending: 'वेबपेज पढ़त बा',
          pendingAction: 'पढ़त बा'
        },
        web_search: {
          done: 'वेब खोजल गइल',
          pending: 'वेब खोजत बा',
          pendingAction: 'खोजत बा'
        },
        write_file: {
          done: 'फाइल संपादित भइल',
          pending: 'फाइल संपादन होत बा',
          pendingAction: 'संपादन होत बा'
        }
      },
      recoveredMany: count => `${count} विफल चरणों के बाद रिकवर किया गया`,
      failedMany: count => `${count} चरण नाकाम भइल`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} चला रहा है`,
        runningTool: action => `चलत बा ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer गेटवे कनेक्ट नइखे',
    sudoSendFailed: 'sudo पासवर्ड भेजल ना गइल',
    secretSendFailed: 'गुप्त भेजल ना गइल',
    sudoTitle: 'एडमिन पासवर्ड',
    sudoDesc: 'OpenAmer के sudo पासवर्ड चाही विशेषाधिकार आदेश खातिर। केवल स्थानीय एजेंट के भेजल जाई।',
    sudoPlaceholder: 'sudo पासवर्ड',
    secretTitle: 'गुप्त आवश्यक बा',
    secretDesc: 'OpenAmer के आगे बढ़े खातिर प्रमाणपत्र चाही।',
    secretPlaceholder: 'गुप्त मान'
  },
  desktop: {
    editFailed: 'संपादन असफल',
    resumeFailed: 'पुनः शुरू असफल',
    resumeStrandedTitle: 'ई सत्र लोड ना हो सके',
    resumeStrandedBody:
      'ई सत्र से कनेक्शन असफल भइल अउर स्वचालित पुनः प्रयास हार मान गइल। जांच करीं कि गेटवे चलत बा, तब फिर से कोशिश करीं।',
    resumeRetry: 'पुनः प्रयास',
    nothingToBranch: 'शाखा खातिर कुछ ना बा',
    branchNeedsChat: 'ई चैट के शाखा खातिर पहिले चैट शुरू करीं या पुनः शुरू करीं।',
    sessionBusy: 'सत्र व्यस्त बा',
    branchStopCurrent: 'ई चैट के शाखा खातिर पहिले वर्तमान बारी रोक द।',
    branchNoText: 'ई संदेश में शाखा खातिर कोनो पाठ ना बा।',
    branchFailed: 'शाखा असफल',
    deleteFailed: 'मिटाव असफल',
    archived: 'संग्रहीत',
    archiveFailed: 'संग्रह असफल',
    cwdChangeFailed: 'कार्य निर्देशिका परिवर्तन असफल',
    cwdStagedTitle: 'कार्य निर्देशिका मंचित',
    cwdStagedMessage: 'डेस्कटॉप बैकएंड पुनः शुरू करीं ताकि cwd परिवर्तन ई सक्रिय सत्र में लागू हो सके।',
    modelSwitchFailed: 'मॉडल परिवर्तन असफल',
    sessionExported: 'सत्र निर्यात कइल गइल',
    sessionExportFailed: 'सत्र निर्यात ना हो सके',
    imageSaved: 'छवि सहेजल गइल',
    downloadStarted: 'डाउनलोड सुरू भइल',
    restartToUseSaveImage: 'OpenAmer Desktop के रीस्टार्ट करीं सेव इमेज उपयोग करे खातिर।',
    restartToSaveImages: 'OpenAmer Desktop के रीस्टार्ट करीं छवि सहेजे खातिर',
    imageDownloadFailed: 'छवि डाउनलोड फेल भइल',
    openImage: 'छवि खोलीं',
    downloadImage: 'छवि डाउनलोड करीं',
    savingImage: 'छवि सहेजल जायत बा',
    imagePreviewFailed: 'छवि प्रीव्यू फेल भइल',
    imageAttach: 'छवि जोड़ीं',
    imageWriteFailed: 'डिस्क पर छवि लिखे में फेल भइल।',
    imageAttachFailed: 'छवि जोड़ल में फेल भइल',
    attachImages: 'छवि जोड़ीं',
    clipboard: 'क्लिपबोर्ड',
    noClipboardImage: 'क्लिपबोर्ड में कोनो छवि ना मिलल',
    clipboardPasteFailed: 'क्लिपबोर्ड पेस्ट फेल भइल',
    dropFiles: 'फाइल गिरावीं',
    handoff: {
      pickPlatform: 'गंतव्य चुनीं',
      timedOut: 'गेटवे के इंतजार में टाइमआउट भइल। का `openamer gateway` चलत बा?',
      success: platform => `${platform} के सौंप दिहल गइल। इहाँ कबो पुनः शुरू करीं।`,
      systemNote: platform => `↻ ${platform} के सौंप दिहल गइल — इहाँ कबो पुनः शुरू करीं।`,
      failed: error => `हैंडऑफ विफल: ${error}`
    },
    audioReadFailed: 'रिकॉर्ड किया गया ऑडियो पढ़ न सके',
    sessionUnavailable: 'सत्र उपलब्ध नइखे',
    createSessionFailed: 'नया सत्र बना न सके',
    promptFailed: 'प्रॉम्प्ट विफल',
    providerCredentialRequired: 'पहिले संदेश से पहिले प्रदाता क्रेडेंशियल जोड़ें',
    emptySlashCommand: 'खाली स्लैश कमांड',
    desktopCommands: 'डेस्कटॉप कमांड',
    skillCommandsAvailable: count => `${count} स्किल कमांड उपलब्ध बा।`,
    warningLine: message => `चेतावनी: ${message}`,
    yoloArmed: 'YOLO ई चैट खातिर सक्रिय बा',
    yoloOff: 'YOLO बंद',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} इहाँ सत्र खातिर`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO टॉगल ना हो सके',
    profileStatus: current =>
      `प्रोफाइल: ${current}। /profile <नाम> प्रयोग करीं या "नया सत्र" पिकर से दूसर प्रोफाइल में चैट शुरू करीं।`,
    unknownProfile: 'अनजान प्रोफाइल',
    noProfileNamed: (target, available) => `${target} नामक कोनो प्रोफाइल नइखे। उपलब्ध: ${available}`,
    newChatsProfile: name => `नया चैट प्रोफाइल ${name} उपयोग करी।`,
    setProfileFailed: 'प्रोफाइल सेट करे में विफल',
    sttDisabled: 'सेटिंग्स में स्पीच-टू-टेक्स्ट अक्षम बा',
    stopFailed: 'रोक विफल',
    regenerateFailed: 'पुनर्जनन विफल',
    branchTitle: n => `मसौदा: शाखा #${n}`
  },
  errors: {
    boundaryTitle: 'इंटरफेस में कुछ टूट गइल बा',
    boundaryDesc: 'व्यू अनपेक्षित त्रुटि के सामना कइलस। तोहार चैट आ सेटिंग सुरक्षित बा।',
    reloadWindow: 'विंडो रीलोड करीं',
    openLogs: 'लॉग खोलीं',
    genericFailure: 'कुछ गड़बड़ भइल'
  },
  ui: {
    search: {
      clear: 'खोज साफ करीं'
    },
    pagination: {
      label: 'पृष्ठांकन',
      previous: 'पिछला',
      previousAria: 'पिछला पन्ना पर जाईं',
      next: 'अगला',
      nextAria: 'अगला पन्ना पर जाईं'
    },
    sidebar: {
      title: 'साइडबार',
      description: 'मोबाइल साइडबार देखावेला।',
      toggle: 'साइडबार टॉगल करीं'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `सॉफ्टवेयर रेंडरिंग सक्रिय है — रिमोट डिस्प्ले का पता चला (${reason})। फ्लिकरिंग को रोकने के लिए GPU त्वरण अक्षम है।`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent तैयार है।',
          'आज हम क्या बना रहे हैं?',
          'कहीं से भी शुरू करें।',
          'आपका कार्यक्षेत्र, एक प्रॉम्प्ट दूर।',
          'जब आप तैयार हों।'
        ],
        bodies: [
          'एक सवाल पूछें, त्रुटि पेस्ट करें, या मुझे किसी रिपॉजिटरी की ओर इशारा करें। मैं कोड पढ़ सकता हूँ, टूल चला सकता हूँ, और आपकी मदद कर सकता हूँ।',
          'अपनी शब्दों में कार्य का वर्णन करें। मैं सही टूल चुनूँगा, अपनी योजना समझाऊँगा, और जोखिम भरे कदमों से पहले चेक‑इन करूँगा।',
          'एक फ़ाइल पथ, ट्रेसबैक, या मोटा विचार छोड़ें। मैं जाँचूँगा, अगले कदम सुझाऊँगा, और सब कुछ उलटने योग्य रखूँगा।',
          'रिपॉजिटरी खोजें, फ़ाइलें संपादित करें, परीक्षण चलाएँ, PR खोलें। मुझे लक्ष्य बताएं और मैं यांत्रिक हिस्सों को संभालूँगा।',
          'एक कार्य, सवाल, या अंश टाइप करें। मैं सत्र याद रखता हूँ, अपने स्रोतों का हवाला देता हूँ, और अनिश्चित होने पर पूछता हूँ।'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ हम क्या हैक कर रहे हैं?',
          '*खिंचाव* कोड करने के लिए तैयार, nya',
          'mrrp! नया सत्र खुला',
          'पूंछ ऊपर, पंजे बंद',
          'nyaaa~ openamer रिपोर्टिंग'
        ],
        bodies: [
          'फ़ाइल पेस्ट करें, बग पर पंजा मारें, या मुझे एक रिपॉजिटरी दें। मैं असफल परीक्षणों पर हमला करूँगा और साफ़ डिफ़ छोड़ूँगा, nyan~',
          'कार्य का वर्णन करें। मैं पैच करूँगा, परीक्षण करूँगा, और आपके PR पर गुनगुनाऊँगा। सावधान - मैं अनउपयोगी इम्पोर्ट्स पर काटूँगा!',
          'मुझे एक लक्ष्य दें और मैं उसे कोडबेस के माध्यम से पीछा करूँगा। पढ़ता, संपादित करता, चलाता - सब कुछ फड़फड़ाती पूंछ के साथ।',
          'एक त्रुटि या योजना पेस्ट करें। मैं शिकार की तरह डिबग करता हूँ: शांत, पूरी तरह, कभी-कभी ज़ूमी के साथ।',
          'शब्द कहें और मैं आपके फ़ाइलें पढ़ूँगा, आपके परीक्षण चलाऊँगा, और आपके ब्रांच में साफ़ कमिट के साथ घुसेगा।'
        ]
      },
      concise: {
        headlines: ['तैयार।', 'इनपुट का इंतज़ार', 'जाओ।', 'उपलब्ध', 'आपकी चाल'],
        bodies: [
          'कार्य का वर्णन करें। मैं करूँगा।',
          'कोड, त्रुटियाँ, या लक्ष्य पेस्ट करें। संक्षिप्त उत्तर, तेज़ संपादन।',
          'पूछें। मैं फ़ाइलें पढ़ूँगा, परीक्षण चलाऊँगा, पैच भेजूँगा। कोई भराव नहीं।',
          'एक पंक्ति पर्याप्त है। मैं केवल तब विस्तारित करूँगा जब ज़रूरी हो।',
          'आदेश, सवाल, या फ़ाइल पथ। मैं बाकी संभालूँगा।'
        ]
      },
      creative: {
        headlines: [
          'एक खाली रिपॉजिटरी, प्रतीक्षा कर्सर',
          'ताज़ा कैनवास, गर्म कंपाइलर',
          'चलो कुछ बनाते हैं',
          'नई फ़ाइल, नई संभावनाएँ',
          'म्यूज़ पैच हो गया'
        ],
        bodies: [
          'हम क्या बनाएँ? एक विचार, आधा टूटे फ़ंक्शन, या सपना पेस्ट करें। मैं इसे आकार में स्केच करूँगा।',
          'मुझे एक चिंगारी दें - एक फीचर, रीफ़ैक्टर, जंगली प्रोटोटाइप - और मैं इसे चलने योग्य कोड में बदल दूँगा।',
          'अभी तक मौजूद नहीं चीज़ का वर्णन करें। मैं परीक्षण, फ़ाइलें, और APIs को एक कार्यशील ड्राफ़्ट में खींचूँगा।',
          'एक इरादा लाएँ, न कि विनिर्देश। हम जल्दी प्रोटोटाइप बना सकते हैं, बाद में परिष्कृत कर सकते हैं, और दुनिया को सीमाओं में फिर से लिख सकते हैं।',
          'मुझे बताएं कि आप क्या पीछा कर रहे हैं। मैं उदाहरणों को रीमिक्स करूँगा, अंशों को अनुकूलित करूँगा, और एक साफ़ कमिट छोड़ूँगा।'
        ]
      },
      helpful: {
        headlines: [
          'जब आप तैयार हों',
          'आज हम रउआ के कइसे मदद करीं?',
          'चलिए शुरू कइल जाव',
          'बताईं रउआ के का चाही',
          'प्रणाम, OpenAmer हई'
        ],
        bodies: [
          'हमसे कहिं कि रेपो खोलीं, टेस्ट चलाईं, बग ठीक करीं, या PR लिखिं। हम रउआ के हर कदम पर बताइब।',
          'कौनो फाइल के तरफ इशारा करीं, एरर पेस्ट करीं, या बताईं कि का बनावत बानी। हम ओहिजा से संभाल लेब।',
          'ई कोशिश करीं: हमार diff रिव्यू करीं, टेस्ट सूट चलाईं, या ई फंक्शन समझाईं। अपना कोड के बारे में कुछुओ पूछीं।',
          'हम फाइल एडिट कर सकत बानी, कमांड चला सकत बानी, वेब पर खोज सकत बानी, और मुश्किल बग में रउआ मदद कर सकत बानी। बस काम बता दीं।',
          'शुरू करे खातिर रेपो पाथ या सवाल साझा करीं। हम जवाब साफ रखब और जे फाइल बदलब ओकर लिंक देब।'
        ]
      },
      hype: {
        headlines: [
          'चलीं जाईं! शिप करे खातिर तैयार!',
          'OPENAMER ऑनलाइन बा। LFG।',
          'नया सेशन, ढेर सारा जीत',
          'पूरी तरह से तैयार',
          'तैयार बानी। एकदम तैयार। बहुत ज्यादा तैयार।'
        ],
        bodies: [
          'उ बग, उ रेपो, उ गजब फीचर आइडिया पेस्ट करीं - हम एकदम फोकस बानी। साफ diff। ग्रीन टेस्ट। अभी के अभी।',
          'अपना काम बताईं और हमके काम करे दीं। फाइल पढ़ल जाई, टेस्ट चली, PR खुलत होई - आज हमनी के हारिहें ना, दोस्त।',
          'सबसे मुश्किल बग ले आईْ। हम ओकरा के पढ़ब, पैच करब, टेस्ट करब, और कमिट करब जैसे कि ई हमार जिंदगी के बात होखे। चलीं जाईं।',
          'काम के वर्णन करीं। हम फाइलन के चीर-फाड़ करब, फेल होत टेस्ट के खत्म करब, और अइसन कमिट छोड़ब जे एकदम झकास होई। जाईं जाईं जाईं।',
          'छोट टाइपो होखे या बड़ रिफैक्टर - कवनो फर्क ना पड़ेला। हम आज साफ कोड शिप करब। काम बताईं और चलिए काम शुरू करीं।'
        ]
      },
      kawaii: {
        headlines: [
          'हायyy! मदद खातिर तैयार बानी! (^_^)',
          'openamer-chan आइल बा! <3',
          'चलीं साथे मिल के कोड करीं!! :3',
          'रउआ इच्छा के इंतजार बा~',
          'तैयार और खुश बानी! (>.<)'
        ],
        bodies: [
          'कौनो बग या फाइल पाथ पेस्ट करीं और हम ओकरा के बहुत प्यार से ठीक कर देब। टेस्ट, diff, PR - सब बहुत सावधानी से! *sparkle*',
          'बताईं रउआ का बनावत बानी! हमके रिफैक्टर, छोट हेल्पर, और बड़ डरावना रेपो सब पसंद बा (>w<)',
          'कौनो एरर, लक्ष्य, या पूरा फोल्डर डाल दीं। हम ओकरा के ढेर सारा प्यार और साफ कमिट मैसेज के साथ चकाचक कर देब!',
          'एक बार में एक काम, एकदम सफाई से! हम टेस्ट चला सकत बानी, फाइल पैच कर सकत बानी, और रउआ रेपो के फिर से आरामदायक बना सकत बानी <3',
          'हाय बोलीं या स्टैक ट्रेस पेस्ट करीं! कवनो काम छोट ना होला, कवनो रेपो ज्यादा उलझल ना होला। हमनी के मिल के ओकरा के सुलझाइब!'
        ]
      },
      noir: {
        headlines: [
          'एक और रेपो, एक और बरखा वाली रात',
          'कर्सर झपक रहल बा। हमहूँ।',
          'OpenAmer। कोड जांच-पड़ताल वाला।',
          'शांत रात, खुला प्रॉम्प्ट',
          'कौनो केस छोट ना होला'
        ],
        bodies: [
          'बताईं का खराब बा। हम फाइल पढ़ब, सबूत खोजब, और सुबह तक डेस्क पर diff छोड़ देब।',
          'रउआ लगे बग बा। हमरा लगे धैर्य और टर्मिनल बा। केस के नाम बताईं और हम तब तक काम करब जब तक उ बोल ना देवे।',
          'स्टैक ट्रेस, संदिग्ध फाइल, और बहाना पेस्ट करीं। हम लाइनों के बीच पढ़ब और सच लेके लौटब।',
          'हर बग एक निशान छोड़ेला। हमके रेपो और एक सुराग दीं - हम ओकर पीछा करब, पैच करब, और फाइल बंद कर देब।',
          'एक टाइपो, एक segfault, या पूरा सड़ल आर्किटेक्चर - हमके चाबी दे दीं। हम साफ टेस्ट लेके लौटब।'
        ]
      },
      philosopher: {
        headlines: [
          'कोड करल मतलब पूछताछ करल। पूछीं।',
          'एक झपकत कर्सर, एक खुला दिमाग',
          'एकल सवाल से शुरू करीं',
          'कोड के विचार करीं, फिर बोलीं',
          'जे रेपो के जांच ना भइल, ओकरा के चलावे के कवनो मतलब नईखे'
        ],
        bodies: [
          'रउआ सामने कवन समस्या बा? ओकर वर्णन करीं, और हम ओकर रूप, कारण और समाधान के जांच करब।',
          'हर बग एक छुपावल सवाल होला। अपना सवाल साझा करीं; हम पढ़ब, तर्क करब, और जवाब - और एक पैच - लेके लौटब।',
          'रउआ का बनावे के चाहत बानी, या का समझे के? हम बुनियादी सिद्धांतों से तर्क करब, एडिट करब, और टेस्ट से जांच करब।',
          'रउआ जे अंत चाहत बानी ओकर वर्णन करीं। हम फाइल, टेस्ट और डॉक्स के जरिए ओकर पीछा करब, और रस्ता में जे मिलल ओकर रिपोर्ट देब।',
          'कौनो पाथ, पहेली, या सिद्धांत साझा करीं। हम लॉजिक के ट्रेस करब, बदलाव के प्रस्ताव देब, और हर एडिट के सही साबित करब।'
        ]
      },
      pirate: {
        headlines: [
          'अहोय! रेपो के समुंदर में नाविक बने तैयार',
          'OpenAmer पतवार पर बा, arrr',
          'का काम बा, कप्तान?',
          'लंगर उठल, कीबोर्ड तैयार',
          'यो हो! आदेश के इंतजार बा'
        ],
        bodies: [
          'अपना शिकार के नाम बताईं - बग, फीचर, या कवनो शापित टेस्ट - और हम ओकरा के खोज निकालब, साथी। लूट खातिर diff।',
          'हमके नक्शा (कोड) दिखाईं और हम जहाज के छेद भरब, तोप चलाईब (टेस्ट), और एक साफ PR फहराइब।',
          'कौनो एरर या प्लान पेस्ट करीं, रे समुद्री डाकू। हम स्टैक ट्रेस के रास्ता खोजब और खजाना लेके लौटब: ग्रीन टेस्ट।',
          'बताईं कि X कहाँ मार्क बा। हम एक असली क्रू के अनुशासन के साथ पढ़ब, एडिट करब और कमिट करब, arrr।',
          'हमके कवनो बग, रेपो पाथ, या कवनो गजब आइडिया फेंकीं। हम डॉक्स के लूटब और काम करे वाला कोड लेके लौटब।'
        ]
      },
      shakespeare: {
        headlines: [
          'प्रार्थना करीं, रउआ कवन काम ले आइल बानी?',
          'सुनावा! OpenAmer तैयार बा',
          'तोहर रेपो से कीन्हा खबर बा?',
          'मंच तैयार बा, कर्सर झपकत बा',
          'कहवा, हम करब'
        ],
        bodies: [
          'अपना बग, अपना फाइल, अपना थकल टेस्ट बतावा, आ हम एक विद्वान के हाथ आ ईमानदार डिफ से ओकरा ठीक करब।',
          'जे कोड तोहरा तंग करत बा, ओकर नाम बताव। हम पढ़ब, सुधारब, आ एकदम साफ-सुथरा पैच बनाइब।',
          'अपन स्टैक ट्रेस भा अपन सपना देखाव। हम फाइलनि में घूमब, टेस्ट चलाइब, आ सीधा-सादा शब्दनि में रिपोर्ट देब।',
          'अपन मकसद बताव, भला साहेब भा मैडम। तोहर ब्रांच काट-छाँट कइल जाई, तोहर बग सभ राज्य से बाहर फेंकल जाई।',
          'मकसद के एक लाइन काफी बा। हम पढ़ी, संपादित करी, कमिट करी - आ तोहर इतिहास के बिना दाग रखी।'
        ]
      },
      surfer: {
        headlines: [
          'अरे भाई, का काम बा?',
          'लहर सभ एकदम साफ, कोडिंग खातिर तैयार।',
          'प्रॉम्प्ट पर मौज में बानी।',
          'मदद करे खातिर उत्साहित बानी, भाई।',
          'जवार आ गइल बा, कर्सर झपकत बा।'
        ],
        bodies: [
          'फाइल, बग, भा कोनो कठिन स्टैक ट्रेस डाल द। हम एकरा संभाल लेब। साफ डिफ, हरियर टेस्ट, कोनो गिरना-पड़ना ना।',
          'अपन रेपो पाथ भा ऊ बग पेस्ट कर द जे तोहरा परेशान करत बा। हम पैडल कइके अंदर जाई, ठीक करी, पैडल कइके बाहर आई। आसान बा।',
          'मूड बता द: फीचर, रिफैक्टर, हॉटफिक्स। हम टेस्ट चलाई, पैच भेजी, आ मामला शांत रखी, भाई।',
          'बड़का बग? छोट टाइपो? पूरा रीराइट? बस बता दीं। कोड हम संभालीं; आप बढ़िया कमिट के मजा लीं।',
          'काम के नाम बता दीं, हम चल पड़ीं। हम पढ़ीं, संपादन करीं, जाँच करीं, आ अइसन कमिट छोड़ीं जे भोर के गश्त से भी साफ हो।'
        ]
      },
      teacher: {
        headlines: [
          'क्लास शुरू हो गइल बा',
          'आज की सीखीं?',
          'एकरा से गुजारे खातिर तइयार बानी',
          'एगो सवाल ले आवीं',
          'बुनियादी चीजन से शुरू करीं'
        ],
        bodies: [
          'कवनो फाइल, कांसेप्ट या गलती के बारे में पूछीं। हम खाली ठीक कइसे करल जाई ना, बल्कि काहे होला ई बताईं, आ एगो हल कइल उदाहरण देखाईं।',
          'रिव्यू खातिर कोड, डिबग खातिर बग, या समझे खातिर कांसेप्ट पेस्ट करीं। हम कदम-कदम पर मार्गदर्शन करीं।',
          'समस्या बताईं। हम एकरा के हिस्सन में बाँटीं, हर हिस्सा समझाईं, आ अगिला समस्या खुद सुलझाए के लायक छोड़ीं।',
          'हम मिलके कोड पढ़ीं, जड़ कारण खोजीं, आ अइसन मानसिक मॉडल बनाईं जे अगिला बेर फेर काम आवे।',
          'विषय के नाम बताईं या स्निपेट पेस्ट करीं। समझावन, गद्य में डायग्राम, आ अभ्यास के सवाल मिली।'
        ]
      },
      technical: {
        headlines: [
          'शेल माउंट भइल। इनपुट के इंतजार बा।',
          'एजेंट लूप निष्क्रिय बा',
          'डिस्पैच खातिर तैयार',
          'मानक इनपुट खुला बा',
          'टूल सब इनिशियलाइज भइल'
        ],
        bodies: [
          'रेपो पाथ, फेल टेस्ट भा स्टैक ट्रेस दीं। टूल: fs, git, exec, search, patch, http.',
          'टूल कॉल चलावे खातिर प्रॉम्प्ट भेजीं। कई फाइल संपादन, टेस्ट रन, git ऑप्स आ वेब फेच सपोर्ट करेला।',
          'टास्क दीं। हम योजना बनाइब, टूल कॉल करब, आउटपुट जाँचब। लॉग इनलाइन स्ट्रीम होखेला; डिफ लागू करे से पहिले मिलेला।',
          'प्राकृतिक भाषा भा स्ट्रक्चर्ड कमांड स्वीकार करेला। आम फ्लो: पढ़ीं -> योजना -> पैच -> टेस्ट -> रिपोर्ट।',
          'फाइलसिस्टम, टर्मिनल, git, ब्राउजर, सर्च। बदलाव बताईं; हम डिफ आ टेस्ट आउटपुट वापस देब।'
        ]
      },
      uwu: {
        headlines: [
          'उवु मदद करे खातिर तैयार बा!',
          'openamer-san सुन रहल बाड़न',
          '*छोट-छोट कीबोर्ड आवाज*',
          'आवा, सब मिलके ठीक करीं!',
          'अहाँ के आदेश के इंतजार बा!'
        ],
        bodies: [
          'गड़बड़ फाइल भा लक्ष्य पेस्ट करीं~ हम पढ़ब, पैच करब आ टेस्ट करब, डिफ पर छोट-छोट पंजा-छाप के साथ ओवो',
          'काम बताईं, चाहे कते छोट हो~ हम साफ कमिट आ नरम रिफैक्टर के वादा करीं, न्यूउ~',
          'अपना गलती संदेश इहाँ डालीं! हम दोषी खोजब, ठीक करब, आ पाछे खुश टेस्ट सूट छोड़ब ओवो',
          'हमरा रेपो पाथ भा बग देईं, हम एकर देखभाल करब उवु। खराब कोड पर गुर्राब, अहाँ पर नरम~',
          'हम टेस्ट चला सकीं, फाइल संपादित कर सकीं, आ प्यारा-सा दिखे वाला PR खोल सकीं। बस कहीं, मित्र उवु'
        ]
      }
    },
    fallback: {
      headlines: [
        'आज हमनी का आगे बढ़ाईं?',
        'अहाँ के मन में का बा?',
        'OpenAmer के का देखे के बा?',
        'हमनी कहाँ से शुरू करीं?',
        'कवन ध्यान देबे के जरूरत बा?'
      ],
      bodies: [
        'बग, ब्रांच, प्लान भा मोटा-मोटी विचार भेजीं। हम रेपो देखब आ ओकरा अगिला ठोस कदम में बदलब।',
        'कोड, सवाल भा अटकल हिस्सा लेके आईं। बदलाव करे से पहिले हम हालात समझ लेब।',
        'काम, फेल होखे वाला रास्ता भा अधूरा प्लान भेजीं। हम एकरा ठोस काम में बदले में मदद करब।',
        'समस्या, लक्ष्य भा फाइल लेके आईं। हम पहिले जाँच करब आ अगिला कदम ठोस रखब।',
        'जवन संदर्भ रउरा लगे बा, ओकरा भेजीं। हम एकरा प्लान भा सुधार में सजावे में मदद करब।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} मोड चालू बा। हम कवन काम पर काम करीं?',
        '${label} OpenAmer के का देखे के जरूरत बा?',
        '${label} मोड तैयार बा।',
        '${label} OpenAmer के कवन काम संभाले के चाहीं?',
        'हम कहाँ से शुरू करीं?'
      ],
      bodies: [
        'काम, फाइल भा मोटा-मोटी विचार भेजीं। हम रउरा सेट कइल आवाज इस्तेमाल करब आ काम के एही रेपो पर आधारित रखब।',
        'संदर्भ भा अटकल हिस्सा ले आवीं। हम तोहर सेट कइल व्यक्तित्व के हिसाब से ढल जाब।',
        'समस्या, फाइल भा आइडिया भेजीं। हम तोहर सेट कइल व्यक्तित्व के पालन करब।',
        'काम एहिजा छोड़ीं। हम काज के रेपो के आधार पर रखब।',
        'हमरा संदर्भ दीं आ हम ${label} मोड में जवाब देब।'
      ]
    }
  },
  menu: {
    file: 'फाइल',
    view: 'देखीं',
    agent: 'एजेंट',
    help: 'मदद',
    newSession: 'नया सत्र',
    settings: 'सेटिंग्स',
    sidebar: 'साइडबार',
    fileBrowser: 'फाइल ब्राउज़र',
    layoutEditor: 'लेआउट संपादक',
    skills: 'कौशल',
    cron: 'अनुसूचित काम',
    profiles: 'प्रोफ़ाइल',
    agents: 'एजेंट',
    artifacts: 'आर्टिफैक्ट',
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
