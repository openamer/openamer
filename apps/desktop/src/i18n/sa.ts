import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sa — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sa = defineLocale({
  common: {
    apply: 'लागू करें',
    back: 'पिछला',
    save: 'सहेजें',
    saving: 'सहेजा जा रहा है…',
    cancel: 'रद्द करें',
    change: 'बदलें',
    choose: 'चुनें',
    clear: 'साफ़ करें',
    close: 'बंद करें',
    collapse: 'संकुचित करें',
    confirm: 'पुष्टि करें',
    connect: 'जोड़ें',
    connecting: 'जोड़ा जा रहा है…',
    continue: 'जारी रखें',
    copied: 'कॉपी किया गया',
    copy: 'कॉपी करें',
    copyFailed: 'कॉपी करना विफल रहा',
    delete: 'मिटाएँ',
    docs: 'दस्तावेज़',
    done: 'पूर्ण',
    error: 'दोषः',
    expand: 'विस्तारय',
    failed: 'विफल',
    formatJson: 'JSON प्रारूपित करें',
    free: 'मुक्त',
    loading: 'लोड हो रहा है…',
    notSet: 'सेट नहीं किया गया',
    refresh: 'पुनर्नवीकरण करें',
    remove: 'हटाएँ',
    replace: 'प्रतिस्थापित करें',
    retry: 'पुनः प्रयास करें',
    run: 'चलाएँ',
    send: 'भेजें',
    set: 'सेट करें',
    skip: 'छोड़ें',
    update: 'अद्यतन करें',
    on: 'चालू',
    off: 'बंद',
    tryHint: term => `“${term}” प्रयतसातु`
  },
  fileMenu: {
    revealFinder: 'Finder में दिखाएँ',
    revealExplorer: 'File Explorer में दिखाएँ',
    revealFileManager: 'समाविष्ट फ़ोल्डर खोलें',
    revealInSidebar: 'फ़ाइल-वृक्ष में दिखाएँ',
    copyPath: 'पथ की प्रतिलिपि बनाएँ',
    copyRelativePath: 'सापेक्ष पथ की प्रतिलिपि बनाएँ',
    rename: 'पुनर्नाम दें…',
    delete: 'हटाएँ',
    renameTitle: 'पुनर्नाम दें',
    renameLabel: 'नया नाम',
    deleteBody: 'इसे कचरे में भेजा जाएगा — आप वहाँ से इसे पुनर्स्थापित कर सकते हैं।',
    pathCopied: 'पथ की प्रतिलिपि बन गई',
    deleteTitle: name => `${name} विलोपयतु?`
  },
  boot: {
    ready: 'OpenAmer डेस्कटॉप तैयार है',
    steps: {
      connectingGateway: 'लाइव डेस्कटॉप गेटवे से जुड़ रहा है',
      loadingSettings: 'OpenAmer सेटिंग्स लोड हो रही हैं',
      loadingSessions: 'हाल के सत्र लोड हो रहे हैं',
      startingDesktopConnection: 'डेस्कटॉप कनेक्शन शुरू हो रहा है',
      startingOpenAmerDesktop: 'OpenAmer डेस्कटॉप शुरू हो रहा है…'
    },
    errors: {
      backgroundExited: 'OpenAmer पृष्ठभूमि प्रक्रिया समाप्त हो गई।',
      backgroundExitedDuringStartup: 'आरंभ के दौरान OpenAmer पृष्ठभूमि प्रक्रिया समाप्त हो गई।',
      backendStopped: 'बैकएंड रुक गया',
      desktopBootFailed: 'डेस्कटॉप बूट विफल रहा',
      gatewayConnectionLost: 'गेटवे से संपर्क टूट गया',
      gatewaySignInRequired: 'गेटवे में साइन-इन आवश्यक है',
      ipcBridgeUnavailable: 'डेस्कटॉप IPC ब्रिज उपलब्ध नहीं है।'
    },
    failure: {
      title: 'OpenAmer प्रारंभ नहीं हो सका',
      description:
        'पृष्ठभूमि गेटवे शुरू नहीं हुआ। नीचे दिए किसी सुधार कदम का प्रयास करें। यहाँ आपकी चैट या सेटिंग्स नहीं हटतीं।',
      remoteTitle: 'दूरस्थ गेटवे में साइन-इन आवश्यक है',
      remoteDescription:
        'आपका दूरस्थ गेटवे सत्र समाप्त हो गया है। पुनः जुड़ने के लिए फिर से साइन-इन करें। यहाँ आपकी चैट या सेटिंग्स नहीं हटतीं।',
      retry: 'पुनः प्रयास करें',
      repairInstall: 'इंस्टॉल की मरम्मत करें',
      useLocalGateway: 'स्थानीय गेटवे का उपयोग करें',
      gatewaySettings: 'गेटवे सेटिंग्स',
      back: 'वापस',
      openLogs: 'लॉग खोलें',
      repairHint: 'मरम्मत से इंस्टॉलर फिर से चलता है और नए कंप्यूटर में कुछ मिनट लग सकते हैं।',
      signOutAndSignIn: 'साइन-आउट और साइन-इन करें',
      remoteFailureHint: 'गेटवे सेटिंग्स में गेटवे URL और साइन-इन जाँचें, या स्थानीय गेटवे पर स्विच करें।',
      hideRecentLogs: 'हाल के लॉग छिपाएँ',
      showRecentLogs: 'हाल के लॉग दिखाएँ',
      signedInTitle: 'साइन-इन हो गया',
      signedInMessage: 'दूरस्थ गेटवे से फिर से जुड़ रहे हैं…',
      signInIncompleteTitle: 'साइन-इन अधूरा',
      signInIncompleteMessage: 'प्रमाणीकरण पूरा होने से पहले लॉगिन विंडो बंद हो गई।',
      signInFailed: 'साइन-इन विफल',
      signInToRemoteGateway: 'दूरस्थ गेटवे में साइन इन करें',
      identityProvider: 'आपका पहचान प्रदाता',
      remoteSignInHint: signInLabel =>
        `रक्षित-दूर-ब्राउज़र-सत्रतः बहिः गच्छति, ततः ${signInLabel} उद्घाटयति। बन्धिताय-बैकएन्ड-प्रति स्थापयितुं स्थानीय-गेटवे उपयुज्यताम्।`,
      signInWithProvider: provider => `${provider} इत्यनेन प्रवेशं कुरु`
    },
    desktopBootFailedWithMessage: message => `डेस्कटॉप बूट विफलम्: ${message}`
  },
  notifications: {
    region: 'सूचनाएँ',
    hide: 'छिपाएँ',
    show: 'दिखाएँ',
    clearAll: 'सभी हटाएँ',
    dismiss: 'सूचना खारिज करें',
    details: 'विवरण',
    copyDetail: 'विवरण कॉपी करें',
    copyDetailFailed: 'सूचना का विवरण कॉपी नहीं हो सका',
    backendOutOfDateTitle: 'बैकएंड पुराना है',
    backendOutOfDateMessage:
      'आपका OpenAmer बैकएंड इस डेस्कटॉप संस्करण से पुराना है और ठीक से काम नहीं कर सकता। अनुरूप करने के लिए इसे अपडेट करें।',
    installMethodUnsupportedTitle: 'असमर्थित संस्थापना विधि',
    updateOpenAmer: 'OpenAmer अपडेट करें',
    updateReadyTitle: 'अपडेट तैयार है',
    seeWhatsNew: 'नया क्या है देखें',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT को ELEVENLABS_API_KEY चाहिए।',
      elevenLabsRejectedKey: 'ElevenLabs ने API कुंजी अस्वीकार की (401)।',
      gatewayAuthFailed: 'गेटवे प्रमाणीकरण विफल — `API_SERVER_KEY` जाँचें।',
      methodNotAllowed:
        'डेस्कटॉप बैकएंड ने अनुरोध अस्वीकार किया (405 Method Not Allowed)। OpenAmer Desktop पुनः प्रारंभ करें।',
      microphonePermission: 'माइक्रोफ़ोन की अनुमति अस्वीकार की गई।',
      openaiRejectedApiKey: 'OpenAI ने API कुंजी अस्वीकार की।',
      openaiTtsNeedsKey: 'OpenAI TTS के लिए `VOICE_TOOLS_OPENAI_KEY` या `OPENAI_API_KEY` आवश्यक है।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API कुञ्जिकां अस्वीकृतवती (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: 'वोइस मोड का उपयोग करने के लिए वाण-पाठ रूपांतरण सेट करें।',
      couldNotStartSession: 'वोइस सत्र प्रारंभ नहीं हो सका',
      microphoneAccessDenied: 'माइक्रोफ़ोन एक्सेस अस्वीकार है।',
      microphoneConstraintsUnsupported: 'इस डिवाइस द्वारा माइक्रोफ़ोन की शर्तें समर्थित नहीं हैं।',
      microphoneFailed: 'माइक्रोफ़ोन विफल',
      microphoneInUse: 'माइक्रोफ़ोन का उपयोग पहले से किसी अन्य ऐप द्वारा किया जा रहा है।',
      microphonePermissionDenied: 'माइक्रोफ़ोन की अनुमति अस्वीकार की गई।',
      microphoneStartFailed: 'माइक्रोफ़ोन रिकॉर्डिंग प्रारंभ नहीं हो सकी।',
      microphoneUnsupported: 'यह रनटाइम माइक्रोफ़ोन रिकॉर्डिंग का समर्थन नहीं करता।',
      noMicrophone: 'कोई माइक्रोफ़ोन नहीं मिला।',
      noSpeechDetected: 'कोई वाण संस्करणित नहीं हुआ',
      playbackFailed: 'वोइस प्लेबैक विफल',
      recordingFailed: 'वोइस रिकॉर्डिंग विफल',
      transcriptionFailed: 'वोइस प्रतिलेखन विफल',
      transcriptionUnavailable: 'वाणी प्रतिलेखन अभी उपलब्ध नहीं है।',
      tryRecordingAgain: 'पुनः रिकॉर्ड करने का प्रयास करें।',
      unavailable: 'वाणी उपलब्ध नहीं'
    },
    native: {
      approvalTitle: 'स्वीकृति आवश्यक',
      approveAction: 'स्वीकृत करें',
      rejectAction: 'अस्वीकार करें',
      inputTitle: 'इनपुट आवश्यक',
      inputBody: 'OpenAmer आपकी प्रतिक्रिया की प्रतीक्षा कर रहा है।',
      turnDoneTitle: 'OpenAmer पूर्ण हुआ',
      turnDoneBody: 'प्रतिक्रिया तैयार है।',
      turnErrorTitle: 'टर्न विफल रहा',
      backgroundDoneTitle: 'पृष्ठभूमि कार्य पूर्ण हुआ',
      backgroundFailedTitle: 'पृष्ठभूमि कार्य विफल हुआ',
      creditsTitle: 'क्रेडिट्स'
    },
    more: count => `${count} अधिकं ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} नवीनं परिवर्तनं ${count === 1 ? '' : 's'} उपलब्धम्।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer के क्रेडिट्स समाप्त हैं',
    fallbackMessage: 'आपके खाते में क्रेडिट्स समाप्त हैं। जारी रखने के लिए क्रेडिट्स जोड़ें।',
    openBilling: 'बिलिंग खोलें',
    addCredits: 'क्रेडिट्स जोड़ें',
    dismiss: 'खारिज करें',
    titleProvider: provider => `क्रेडिट-समाप्तिः — ${provider}`
  },
  titlebar: {
    hideSidebar: 'साइडबार छिपाएँ',
    showSidebar: 'बगल पट्टी दर्शाएँ',
    search: 'अन्वेषण',
    searchTitle: 'सत्र, दृश्य और क्रियाएँ खोजें',
    swapSidebarSides: 'बगल पट्टियों के पक्ष बदलें',
    swapSidebarSidesTitle: 'सत्र और फ़ाइल ब्राउज़र के पक्ष बदलें',
    hideRightSidebar: 'दायाँ बगल पट्टी छिपाएँ',
    showRightSidebar: 'दायाँ बगल पट्टी दर्शाएँ',
    muteHaptics: 'हैप्टिक्स मौन करें',
    unmuteHaptics: 'हैप्टिक्स का मौन हटाएँ',
    openSettings: 'सेटिंग्स खोलें',
    openStarmap: 'मेमोरी ग्राफ़ खोलें',
    openKeybinds: 'कीबोर्ड शॉर्टकट',
    layoutEditor: 'लेआउट संपादक',
    layoutEditorTitle: 'लेआउट संपादक — âŒ˜-क्लिक लेआउट रीसेट करता है',
    minimize: 'लघूकरोतु',
    maximize: 'वर्धयतु',
    closeWindow: 'पिधत्ताम्'
  },
  keybinds: {
    set: 'सेट करें',
    categories: {
      composer: 'रचयिता',
      profiles: 'प्रोफ़ाइल',
      session: 'सत्र',
      navigation: 'नेविगेशन',
      view: 'दृश्य'
    },
    actions: {
      'keybinds.openPanel': 'कीबोर्ड शॉर्टकट खोलें',
      'nav.commandPalette': 'कमांड पैलेट खोलें',
      'nav.commandCenter': 'कमांड सेंटर खोलें',
      'nav.settings': 'सेटिंग्स खोलें',
      'nav.profiles': 'प्रोफ़ाइल खोलें',
      'nav.skills': 'कौशल खोलें',
      'nav.messaging': 'संदेश खोलें',
      'nav.artifacts': 'कलाकृतियाँ खोलें',
      'nav.cron': 'निर्धारित कार्य खोलें',
      'nav.agents': 'एजेंट खोलें',
      'session.new': 'नया सत्र',
      'session.newTab': 'नया सत्र टैब',
      'session.newWindow': 'नई विंडो',
      'session.next': 'अगला सत्र',
      'session.prev': 'पिछला सत्र',
      'session.slot.1': 'हाल के सत्र 1 पर जाएँ',
      'session.slot.2': 'हाल के सत्र 2 पर जाएँ',
      'session.slot.3': 'हाल के सत्र 3 पर जाएँ',
      'session.slot.4': 'हाल के सत्र 4 पर जाएँ',
      'session.slot.5': 'हाल के सत्र 5 पर जाएँ',
      'session.slot.6': 'हाल के सत्र 6 पर जाएँ',
      'session.slot.7': 'हाल के सत्र 7 पर जाएँ',
      'session.slot.8': 'हाल के सत्र 8 पर जाएँ',
      'session.slot.9': 'हाल के सत्र 9 पर जाएँ',
      'session.focusSearch': 'सत्र खोजें',
      'session.togglePin': 'वर्तमान सत्र को पिन / अनपिन करें',
      'workspace.newWorktree': 'नया कार्यवृक्ष',
      'composer.focus': 'रचनाकार पर ध्यान दें',
      'composer.modelPicker': 'मॉडल चयनकर्ता खोलें',
      'composer.voice': 'ध्वन्य संवाद शुरू / रोकें',
      'view.toggleSidebar': 'सत्र साइडबार दिखाएँ / छिपाएँ',
      'view.toggleRightSidebar': 'फ़ाइल ब्राउज़र दिखाएँ / छिपाएँ',
      'view.toggleReview': 'समीक्षा फलक दिखाएँ / छिपाएँ',
      'view.showFiles': 'फ़ाइल ब्राउज़र दिखाएँ',
      'view.showTerminal': 'टर्मिनल टॉगल करें',
      'view.newTerminal': 'नया टर्मिनल',
      'view.nextTerminal': 'अगला टर्मिनल',
      'view.prevTerminal': 'पिछला टर्मिनल',
      'view.closeTerminal': 'टर्मिनल बंद करें',
      'view.terminalSelection': 'टर्मिनल चयन संपादक को भेजें',
      'view.closeTab': 'टैब बंद करें',
      'view.reopenTab': 'बंद किया गया टैब पुनः खोलें',
      'view.flipPanes': 'साइडबार के पक्ष बदलें',
      'appearance.toggleMode': 'प्रकाश / गहरा टॉगल करें',
      'profile.default': 'डिफ़ॉल्ट प्रोफ़ाइल पर जाएँ',
      'profile.switch.1': 'प्रोफ़ाइल 1 पर जाएँ',
      'profile.switch.2': 'प्रोफ़ाइल 2 पर जाएँ',
      'profile.switch.3': 'प्रोफ़ाइल 3 पर जाएँ',
      'profile.switch.4': 'प्रोफ़ाइल 4 पर जाएँ',
      'profile.switch.5': 'प्रोफ़ाइल 5 पर जाएँ',
      'profile.switch.6': 'प्रोफ़ाइल 6 पर जाएँ',
      'profile.switch.7': 'प्रोफ़ाइल 7 पर जाएँ',
      'profile.switch.8': 'प्रोफ़ाइल 8 पर जाएँ',
      'profile.switch.9': 'प्रोफ़ाइल 9 पर जाएँ',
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
      'profile.create': 'प्रोफ़ाइल बनाएँ',
      'composer.send': 'संदेश भेजें',
      'composer.newline': 'नई पंक्ति डालें',
      'composer.steer': 'चल रहे टर्न को दिशा दें',
      'composer.queue': 'संदेश कतार में लगाएँ',
      'composer.sendQueued': 'अगला कतारित टर्न भेजें',
      'composer.mention': 'फ़ाइलें, फ़ोल्डर, URL संदर्भित करें',
      'composer.slash': 'स्लैश कमांड पैलेट',
      'composer.help': 'शीघ्र सहायता',
      'composer.history': 'पॉपओवर / इतिहास चक्रित करें',
      'composer.cancel': 'पॉपओवर बंद करें · चलना रद्द करें'
    },
    title: 'कीबोर्ड शॉर्टकट',
    search: 'शॉर्टकट खोजें…',
    rebind: 'पुनः बाँधें',
    reset: 'डिफ़ॉल्ट पर रीसेट करें',
    resetAll: 'सभी रीसेट करें',
    pressKey: 'कोई कुंजी दबाएँ…',
    subtitle: open => `पुनर्बन्धनार्थं शॉर्टकट-क्लिकं कुरु · ${open} एतद् पटलं पुनः उद्घाटयति।`,
    conflictWith: label => `“${label}” इत्यनेन अपि बद्धम्`
  },
  language: {
    label: 'भाषा',
    description: 'डेस्कटॉप इंटरफ़ेस की भाषा चुनें।',
    saving: 'भाषा सहेजी जा रही है…',
    saveError: 'भाषा अद्यतन विफल',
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
      providers: 'प्रदायक',
      providerAccounts: 'खाते',
      providerApiKeys: 'API कुंजियाँ',
      providerCustomEndpoints: 'अनुरूपित एंडपॉइंट्स',
      gateway: 'गेटवे',
      apiKeys: 'उपकरण एवं कुंजियाँ',
      keybinds: 'कुंजीपटल शॉर्टकट',
      keysTools: 'उपकरण',
      keysSettings: 'सेटिंग्स',
      archivedChats: 'संग्रहीत चैट',
      about: 'परिचय',
      billing: 'बिलिंग',
      notifications: 'सूचनाएँ',
      plugins: 'प्लगइन्स',
      mcp: 'MCP',
      groups: {
        chat: 'संभाषणम् उत्तराणि च',
        connect: 'प्रवेशः कुञ्जिकाश्च',
        behavior: 'व्यवहारः',
        surface: 'अन्तरफलकम्',
        system: 'तन्त्रम्'
      },
      appearanceViews: {
        display: 'प्रदर्शनम्',
        language: 'भाषा',
        pet: 'सहचरः',
        theme: 'रूपम्'
      },
      modelViews: {
        main: 'मुख्यप्रतिरूपम्',
        fallback: 'वैकल्पिकप्रतिरूपाणि',
        auxiliary: 'सहायकप्रतिरूपाणि',
        subagents: 'उपाभिकर्तारः',
        moa: 'अभिकर्तृमिश्रणम्'
      }
    },
    plugins: {
      empty: 'अभी कोई डेस्कटॉप प्लगइन संस्थापित नहीं है।',
      kinds: {
        bundled: 'समाविष्ट',
        disk: 'डिस्क पर',
        runtime: 'रनटाइम'
      },
      failed: 'विफल',
      title: 'डेस्कटॉप प्लगइन्स',
      blurb:
        'इस ऐप में लोड की गई यूआई एक्सटेंशन — बिल्ड के साथ संकुलित, या डेस्कटॉप-प्लगइन्स फ़ोल्डर में रखी गई (OpenAmer द्वारा लिखी गई भी शामिल)। अक्षम करने पर प्लगइन तुरंत अनलोड हो जाती है और पुनःआरंभ के बाद भी यह स्थिति बनी रहती है।',
      openFolder: 'प्लगइन्स फ़ोल्डर खोलें',
      rescan: 'पुनः स्कैन करें',
      reveal: 'फ़ाइल प्रबंधक में दिखाएँ',
      enable: 'सक्षम करें',
      disable: 'अक्षम करें',
      count: n => `${n} स्थापितम्`,
      manage: 'एजेन्ट-प्लगइन्स व्यवस्थापनम्'
    },
    notifications: {
      title: 'सूचनाएँ',
      intro:
        'मूल डेस्कटॉप सूचनाएँ, जो ऐप के भीतर दिखने वाले सूचना संदेशों से अलग हैं। ये स्थानीय उपकरण सूचनाएँ हैं — प्रत्येक कंप्यूटर अपनी-अपनी सेटिंग्स रखता है।',
      enableAll: 'सूचनाएँ सक्षम करें',
      enableAllDesc: 'मुख्य स्विच। नीचे दी गई सभी सूचनाएँ मौन करने के लिए इसे बंद करें।',
      focusedHint: 'पूर्णता सूचनाएँ केवल तब आती हैं जब OpenAmer पृष्ठभूमि में हो।',
      kinds: {
        approval: {
          label: 'स्वीकृति आवश्यक',
          description: 'कोई आदेश आपकी स्वीकृति या अस्वीकृति की प्रतीक्षा कर रहा है।'
        },
        input: {
          label: 'इनपुट आवश्यक',
          description: 'OpenAmer ने कोई प्रश्न पूछा है या उसे पासवर्ड अथवा गोपनीय जानकारी चाहिए।'
        },
        turnDone: {
          label: 'उत्तर तैयार है',
          description: 'OpenAmer के पृष्ठभूमि में रहने के दौरान कोई चक्र पूर्ण हुआ।'
        },
        turnError: {
          label: 'चक्र विफल रहा',
          description: 'कोई चक्र त्रुटि के साथ समाप्त हुआ।'
        },
        backgroundDone: {
          label: 'पृष्ठभूमि कार्य पूर्ण हुआ',
          description: 'पृष्ठभूमि में चलाया गया टर्मिनल आदेश पूर्ण हुआ।'
        },
        credits: {
          label: 'क्रेडिट सूचनाएँ',
          description: 'क्रेडिट पहुँच रुकी हुई है या बहाल की गई है।'
        }
      },
      test: 'परीक्षण सूचना भेजें',
      testTitle: 'OpenAmer',
      testBody: 'सूचनाएँ काम कर रही हैं।',
      testSent: 'परीक्षण भेजा गया। यदि कुछ न दिखे, तो अपने OS की सूचना अनुमतियाँ और फ़ोकस/डिस्टर्ब जाँचें।',
      testUnsupported: 'यह सिस्टम मूल सूचनाओं का समर्थन नहीं करता।',
      completionSoundTitle: 'समापन ध्वनि',
      completionSoundDesc: 'एजेंट का चक्र पूरा होने पर बजती है। कोई प्रीसेट चुनें और उसे यहाँ सुनें।',
      completionSoundPreview: 'पूर्वावलोकन'
    },
    searchPlaceholder: {
      keys: 'API कुंजियाँ खोजें...',
      mcp: 'MCP सर्वर खोजें...',
      sessions: 'संग्रहीत सत्र खोजें...',
      about: 'OpenAmer डेस्कटप के बारे में',
      config: 'सेटिंग्स खोजें...',
      gateway: 'गेटवे कनेक्शन...'
    },
    modeOptions: {
      light: {
        label: 'हल्का',
        description: 'उज्ज्वल डेस्कटॉप सतहें'
      },
      dark: {
        label: 'गहरा',
        description: 'कम चमक वाला कार्यक्षेत्र'
      },
      system: {
        label: 'सिस्टम',
        description: 'OS की सेटिंग का अनुसरण करें'
      }
    },
    appearance: {
      title: 'स्वरूप',
      intro:
        'ये डेस्कटॉप-विशिष्ट प्रदर्शन वरीकियाएँ हैं। मोड चमक नियंत्रित करता है; थीम एक्सेंट पैलेट और चैट सतह की शैली नियंत्रित करती है।',
      colorMode: 'रंग मोड',
      colorModeDesc: 'निश्चित मोड चुनें या OpenAmer को अपनी सिस्टम सेटिंग का अनुसरण करने दें।',
      toolViewTitle: 'उपकरण कॉल प्रदर्शन',
      toolViewDesc: 'उत्पाद मूल उपकरण डेटा छिपाता है; तकनीकी विकल्प पूर्ण इनपुट/आउटपुट दिखाता है।',
      uiScaleTitle: 'UI पैमाना',
      translucencyTitle: 'विंडो पारदर्शिता',
      translucencyDesc: 'पूरी विंडो के माध्यम से अपना डेस्कटॉप देखें। केवल macOS और Windows में उपलब्ध।',
      backdropTitle: 'चैट बैकड्रॉप',
      backdropDesc: 'बातचीत के पीछे मौजूद हल्की प्रतिमा की छवि।',
      pet: {
        intro:
          'एक एनिमेटेड पशु-डेक्स मैस्कॉट अपनाए जो ऐप के ऊपर तैरता है और OpenAmer के कार्य के अनुसार प्रतिक्रिया देता है—टूल चलने पर दौड़ता है, सफलता पर जश्न मनाता है और त्रुटि पर झुंसा लेता है।',
        restartHint:
          'पशुओं को तुरंत पुनःआरंभ चाहिए—चल रहा ऐप इस सुविधा के जोड़ने से पहले शुरू हुआ था। OpenAmer बंद करके पुनः खोलें, फिर यहाँ लौटें।',
        on: 'चालू',
        off: 'बंद',
        scaleTitle: 'आकार',
        scaleDesc: 'तैरते मैस्कॉट का आकार बदलें। यह तुरंत हर जगह लागू होता है।',
        roamTitle: 'घूमना',
        roamDesc: 'निष्क्रिय रहने पर पशु को विंडो में स्वतः घूमने दें।',
        chooseTitle: 'पशु चुनें',
        chooseDesc: 'चुनने पर उसे आवश्यकतानुसार इंस्टॉल करके सक्रिय बनाया जाता है।',
        searchPlaceholder: 'पशु खोजें…',
        unreachable: 'पशु-डेक्स गैलरी तक नहीं पहुँच सके। अपना कनेक्शन जाँचें और यह पृष्ठ पुनः खोलें।',
        installedTag: 'इंस्टॉल किया गया',
        generatedTag: 'उत्पन्न',
        deleteBody: 'इससे पशु स्थायी रूप से हट जाता है—उसे पुनः इंस्टॉल नहीं किया जा सकता।',
        deleteConfirm: 'हटाएँ',
        renameTitle: 'पशु का नाम बदलें',
        renamePlaceholder: 'अपने पशु को नाम दें',
        renameSave: 'सहेजें',
        noneAvailable: 'अभी चालू करने के लिए कोई पशु उपलब्ध नहीं है।',
        turnOnFailed: 'पालतू को चालू नहीं किया जा सका।',
        turnOffFailed: 'पालतू को बंद नहीं किया जा सका।',
        title: 'पालतू',
        noMatch: query => `"${query}" इति मेलन्तः कोऽपि पालतु न अस्ति।`,
        countCapped: (cap, total) => `${cap} दर्शयति ${total} इत्यतः — संकीर्णीकरणाय टाइपयतु।`,
        count: n => `${n} पालतु${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} विस्थापयतु`,
        delete: name => `${name} विलोपयतु`,
        deleteTitle: name => `${name} विलोपयतु?`,
        rename: name => `${name} नाम परिवर्तयतु`,
        exportPet: name => `${name} निर्यातयतु`,
        adoptFailed: slug => `${slug} दत्तकं कर्तुं न शक्यते`,
        uninstallFailed: slug => `${slug} विस्थापयितुं न शक्यते`,
        renameFailed: slug => `${slug} नाम परिवर्तयितुं न शक्यते`,
        exportFailed: slug => `${slug} निर्यातयितुं न शक्यते`
      },
      embedsTitle: 'इनलाइन एम्बेड',
      embedsDesc:
        'समृद्ध पूर्वावलोकन तृतीय-पक्ष स्थलों (YouTube, X, …) से लोड होते हैं। “पूछें” प्रत्येक की अनुमति देने तक एक स्थान दिखाता है; “सदैव” उन्हें स्वतः लोड करता है; “बंद” सादे लिंक रखता है।',
      embedsAsk: 'पूछें',
      embedsAlways: 'सदैव',
      embedsOff: 'बंद',
      product: 'उत्पाद',
      productDesc: 'संक्षिप्त सारांशों सहित मानव-सहाय उपकरण गतिविधि।',
      technical: 'तकनीकी',
      technicalDesc: 'कच्चे उपकरण तर्क/परिणाम और निम्न-स्तरीय विवरण शामिल करें।',
      themeTitle: 'थीम',
      themeDesc: 'केवल डेस्कटॉप पैलेट। चयनित मोड उसके ऊपर लागू होता है।',
      installTitle: 'VS Code से संस्थापित करें',
      installDesc:
        'इसके रंग थीम को डेस्कटॉप पैलेट में बदलने के लिए Marketplace एक्सटेंशन id (उदा. dracula-theme.theme-dracula) चिपकाएँ।',
      installPlaceholder: 'प्रकाशक.एक्सटेंशन',
      installButton: 'संस्थापित करें',
      installing: 'संस्थापित किया जा रहा है…',
      installError: 'वह थीम संस्थापित नहीं की जा सकी।',
      removeTheme: 'थीम हटाएँ',
      importedBadge: 'आयातित',
      uiScaleDesc: (percent: number) =>
        `सम्पूर्ण-एप्सु पाठस्य नियन्त्रणानां च मापं परिवर्तयति। Cmd/Ctrl सह +, - तथा 0 अपि कार्यं कुरुतः। वर्तमानम्: ${percent}%.`,
      embedsReset: (count: number) => `${count} रीसेट ${count === 1 ? 'service' : 'services'} अनुमतं`,
      themeProfileNote: profile => `${profile} प्रोफाइल-कृते रक्षितम् — प्रत्येकं प्रोफाइल स्वकीयं थीम रक्षति।`,
      installed: name => `“${name}” संस्थापितम्।`,
      themeDescriptions: {
        cyberpunk: 'काले पर नियॉन हरा — मैट्रिक्स टर्मिनल',
        ember: 'गर्म क्रिमसन और कांस्य — फोर्ज का माहौल',
        midnight: 'गहरा नीला-बैंगनी शीतल स्पर्शों के साथ',
        mono: 'साफ़ ग्रेस्केल — न्यूनतम और केंद्रित',
        openamer: 'काँच जैसे न्यूट्रल रंग, OpenAmer नीले स्पर्शों के साथ',
        'openamer-2026': 'उदासीन धूसर रंग, लगभग कालील क्रियाएँ, गोलाकार संयोजक — 2026 का मानक',
        slate: 'शीतल स्लेट नीला — विकासक के लिए उपयोगी थीम',
        'openamer-2027': 'स्तरितपत्रकैनवासः, अञ्जनकृष्णः, एकः नीलसङ्केतः — 2027 मानकम्'
      },
      themeSearchPlaceholder: 'अपनी थीम या VS Code मार्केटप्लेस खोजें…',
      themeMarketplaceTag: 'VS Code मार्केटप्लेस से'
    },
    sections: {
      model: 'मॉडेल',
      chat: 'चैट',
      appearance: 'रूप-रंग',
      workspace: 'कार्यक्षेत्र',
      safety: 'सुरक्षा',
      memory: 'स्मृति और संदर्भ',
      voice: 'ध्वनि',
      advanced: 'उन्नत'
    },
    about: {
      heading: 'OpenAmer डेस्कटॉप',
      versionUnavailable: 'संस्करण उपलब्ध नहीं',
      updates: 'अद्यतन',
      checkNow: 'अभी जाँचें',
      checking: 'जाँच हो रही है…',
      seeWhatsNew: 'नया क्या है, देखें',
      updateNow: 'अभी अद्यतन करें',
      releaseNotes: 'रिलीज़ नोट्स',
      onLatest: 'आप नवीनतम संस्करण पर हैं।',
      installing: 'एक अद्यतन अभी स्थापित हो रहा है।',
      cantUpdate: 'यह निर्माण ऐप के भीतर से स्वयं अद्यतन नहीं कर सकता।',
      cantReach: 'अद्यतन सर्वर तक पहुँचना संभव नहीं रहा।',
      tapCheck: 'अद्यतन खोजने के लिए “अभी जाँचें” पर टैप करें।',
      justNowSuffix: '· अभी',
      automaticUpdates: 'स्वचालित अद्यतन',
      automaticUpdatesDesc: 'OpenAmer पृष्ठभूमि में स्वतः अद्यतन जाँचता है और तैयार होने पर आपको सूचित करता है।',
      never: 'कभी नहीं',
      justNow: 'अभी',
      version: value => `संस्करण ${value}`,
      updateReady: count => `नवीनं अद्यतनं तत्परम् (${count} परिवर्तनं ${count === 1 ? '' : 's'} समाविष्टम्)।`,
      lastChecked: age => `अन्तिम-परीक्षणं ${age}`,
      branchCommit: (branch, commit) => `शाखा ${branch} · कमिट ${commit}`,
      minAgo: count => `${count} मिनटं पूर्वम्`,
      hoursAgo: count => `${count} घण्टाः पूर्वम्`,
      daysAgo: count => `${count} दिनानि पूर्वम्`
    },
    config: {
      none: 'कुछ नहीं',
      noneParen: '(कुछ नहीं)',
      builtinOnly: 'केवल अंतर्निहित',
      notSet: 'सेट नहीं',
      commaSeparated: 'अल्पविराम से अलग किए गए मान',
      loading: 'OpenAmer कॉन्फ़िगरेशन लोड हो रहा है...',
      emptyTitle: 'कॉन्फ़िगर करने के लिए कुछ नहीं',
      emptyDesc: 'इस खंड में कोई समायोज्य सेटिंग नहीं है।',
      failedLoad: 'सेटिंग्स लोड नहीं हो सकीं',
      autosaveFailed: 'स्वतः सहेजना विफल रहा',
      imported: 'कॉन्फ़िगरेशन आयात किया गया',
      invalidJson: 'अमान्य कॉन्फ़िग JSON',
      keepAwakeTitle: 'कंप्यूटर सक्रिय रखें',
      keepAwakeDesc:
        'इस मशीन को लंबे या रातभर चलने वाले कार्यों के दौरान निष्क्रिय न होने दें। प्रदर्शन फिर भी धुंधला हो सकता है।'
    },
    credentials: {
      pasteKey: 'की चिपकाएँ',
      optional: 'वैकल्पिक',
      enterValueFirst: 'पहले कोई मान दर्ज करें।',
      couldNotSave: 'प्रमाणपत्र सहेजा नहीं जा सका।',
      remove: 'हटाएँ',
      getKey: 'कुंजी प्राप्त करें',
      saving: 'सहेजा जा रहा है',
      pasteLabelKey: label => `${label} कुञ्जिकां पेस्ट कुरु`
    },
    envActions: {
      credentialActions: 'प्रमाण-क्रियाः',
      manageInKeys: 'API कुंजियों में प्रबंधित करें',
      docs: 'दस्तावेज़',
      hideValue: 'मान लुप्त करें',
      revealValue: 'मान प्रकट करें',
      replace: 'प्रतिस्थापित करें',
      set: 'निर्धारित करें',
      clear: 'साफ़ करें',
      actionsFor: label => `${label} कृते क्रियाः`
    },
    gateway: {
      loading: 'गेटवे सेटिंग्स लोड हो रही हैं...',
      unavailableTitle: 'गेटवे सेटिंग्स उपलब्ध नहीं हैं',
      unavailableDesc: 'डेस्कटॉप IPC सेतु गेटवे सेटिंग्स प्रदान नहीं करता।',
      title: 'गेटवे संपर्क',
      envOverride: 'पर्यावरण अध्यवरण',
      intro:
        'OpenAmer Desktop डिफ़ॉल्ट रूप से अपना स्थानीय गेटवे प्रारंभ करता है। किसी अन्य मशीन पर या विश्वसनीय प्रॉक्सी के पीछे चल रहे OpenAmer बैकएंड को नियंत्रित करने के लिए दूरस्थ गेटवे का उपयोग करें। अपना दूरस्थ होस्ट देने के लिए नीचे प्रोफ़ाइल चुनें।',
      appliesTo: 'लागू होता है',
      allProfiles: 'सभी प्रोफ़ाइलें',
      defaultConnection: 'उन सभी प्रोफ़ाइलों के लिए डिफ़ॉल्ट संपर्क जिनका अपना कोई अध्यवरण नहीं है।',
      envOverrideTitle: 'इस डेस्कटॉप सत्र को पर्यावरण चर नियंत्रित कर रहे हैं।',
      envOverrideDesc:
        'नीचे सहेजी गई सेटिंग का उपयोग करने के लिए OPENAMER_DESKTOP_REMOTE_URL और OPENAMER_DESKTOP_REMOTE_TOKEN अनसैट करें।',
      modeTitle: 'संपर्क माध्यम',
      localTitle: 'स्थानीय गेटवे',
      localDesc: 'स्थानीयहोस्ट पर निजी OpenAmer बैकएंड प्रारंभ करें। यह डिफ़ॉल्ट है और ऑफ़लाइन काम करता है।',
      inheritTitle: 'डिफ़ॉल्ट गेटवे उपयोग करें',
      inheritDesc: 'इस प्रोफ़ाइल का ओवरराइड हटाकर डिफ़ॉल्ट संपर्क का उपयोग करें।',
      remoteTitle: 'दूरस्थ गेटवे',
      remoteDesc: 'इस डेस्कटॉप शेल को दूरस्थ OpenAmer बैकएंड से जोड़ें।',
      remoteAuthHint:
        'होस्टेड गेटवे OAuth या उपयोगकर्ता नाम और पासवर्ड का उपयोग करते हैं; स्वयं-होस्टेड गेटवे सत्र टोकन का उपयोग कर सकते हैं।',
      cloudTitle: 'OpenAmer क्लाउड',
      cloudDesc:
        'OpenAmer क्लाउड में एक बार साइन इन करें और अपने खाते के एजेंट चुनें — कोई URL चिपकाने की आवश्यकता नहीं।',
      cloudSignInTitle: 'OpenAmer क्लाउड',
      cloudSignIn: 'OpenAmer क्लाउड में साइन इन करें',
      cloudSignedIn: 'OpenAmer क्लाउड में साइन इन किया गया',
      cloudNeedsSignIn: 'अपने खाते के एजेंट खोजने के लिए OpenAmer क्लाउड में साइन इन करें।',
      cloudSignedInDesc: 'आप साइन इन हैं। नीचे एजेंट चुनें; सत्र स्वतः ही रीफ़्रेश होता है।',
      cloudAgentsTitle: 'आपके एजेंट',
      cloudOrgPickerTitle: 'संगठन चुनें',
      cloudOrgSelect: 'चुनें',
      cloudOrgChange: 'संगठन बदलें',
      cloudLoadingAgents: 'आपके एजेंट लोड हो रहे हैं…',
      cloudNoAgents: {
        before: 'इस खाते में कोई एजेंट नहीं मिला। किसी को यहाँ',
        linkText: 'OpenAmer पोर्टल',
        after: 'में बनाएँ, फिर पुनर्लोड करें।'
      },
      cloudRefresh: 'पुनर्लोड करें',
      cloudConnect: 'कनेक्ट करें',
      cloudConnecting: 'कनेक्ट हो रहा है…',
      cloudDiscoverFailed: 'आपके OpenAmer Cloud एजेंट लोड नहीं हो सके',
      cloudConnectFailed: 'उस एजेंट से कनेक्ट नहीं हो सका',
      cloudSignInFailed: 'OpenAmer Cloud में साइन-इन विफल रहा',
      cloudSignedOutTitle: 'OpenAmer Cloud से साइन-आउट किया गया',
      cloudSignedOutMessage: 'OpenAmer Cloud सत्र साफ़ किया गया।',
      cloudConnectedTitle: 'कनेक्ट हो गया',
      cloudConnectedPill: 'कनेक्ट हो गया',
      cloudAgentProvisioning: 'प्रोविज़निंग हो रही है…',
      remoteUrlTitle: 'रिमोट URL',
      remoteUrlDesc: 'रिमोट डैशबोर्ड बैकएंड का बेस URL। पथ उपसर्ग समर्थित हैं, उदाहरण के लिए /openamer।',
      probing: 'इस गेटवे की प्रमाणीकरण विधि जाँची जा रही है…',
      probeError: 'अभी इस गेटवे तक पहुँच नहीं हो सकी। URL जाँचें — उत्तर देने पर प्रमाणीकरण विधि दिखाई देगी।',
      signedIn: 'साइन-इन हो गया',
      signIn: 'साइन-इन करें',
      signOut: 'साइन आउट करें',
      authTitle: 'प्रमाणीकरण',
      authSignedInPassword:
        'यह गेटवे उपयोक्ता नाम और पासवर्ड का उपयोग करता है। आप साइन इन हैं; सत्र स्वतः ही रीफ्रेश होता है।',
      authSignedInOauth: 'यह गेटवे OAuth का उपयोग करता है। आप साइन इन हैं; सत्र स्वतः ही रीफ्रेश होता है।',
      authNeedsPassword:
        'यह गेटवे उपयोक्ता नाम और पासवर्ड का उपयोग करता है। इस डेस्कटॉप ऐप को प्राधिकृत करने के लिए साइन इन करें।',
      tokenTitle: 'सत्र टोकन',
      tokenDesc:
        'REST और WebSocket पहुँच के लिए उपयोग किया जाने वाला डैशबोर्ड सत्र टोकन। सहेजा हुआ टोकन बनाए रखने के लिए इसे खाली छोड़ें।',
      savedToken: 'सहेजा गया',
      pasteSessionToken: 'सत्र टोकन पेस्ट करें',
      testRemote: 'रिमोट जाँचें',
      saveForRestart: 'अगली पुनःआरंभ के लिए सहेजें',
      saveAndReconnect: 'सहेजें और पुनःकनेक्ट करें',
      diagnostics: 'निदान',
      diagnosticsDesc: 'अपने फ़ाइल प्रबंधक में `desktop.log` दिखाएँ — गेटवे के आरंभ न होने पर यह उपयोगी है।',
      openLogs: 'लॉग खोलें',
      incompleteTitle: 'रिमोट गेटवे अपूर्ण है',
      incompleteSignIn: 'रिमोट पर स्विच करने से पहले रिमोट URL दर्ज करें और साइन इन करें।',
      incompleteToken: 'रिमोट पर स्विच करने से पहले रिमोट URL और सत्र टोकन दर्ज करें।',
      incompleteSignInTest: 'जाँच से पहले रिमोट URL दर्ज करें और साइन इन करें।',
      incompleteTokenTest: 'जाँच से पहले रिमोट URL और सत्र टोकन दर्ज करें।',
      enterUrlFirst: 'प्रथमं दूरस्थ URL प्रविष्टं कुरु।',
      restartingTitle: 'गेटवे संबंधः पुनः आरभ्यते',
      savedTitle: 'गेटवे सेटिंग्स सङ्घीकृताः',
      restartingMessage: 'OpenAmer Desktop सङ्घीकृतैः सेटिंग्सः पुनः संयोजनं करिष्यति — शेलं खुलं तिष्ठति।',
      savedMessage: 'अगले पुनःारम्भाय सङ्घीकृतम्।',
      reachableTitle: 'दूरस्थ गेटवे सुलभः',
      signedOutTitle: 'साइन-आउट् सम्पन्नम्',
      signedOutMessage: 'दूरस्थ गेटवे सत्रं शुद्धम्।',
      failedLoad: 'गेटवे सेटिंग्सः लोड् कर्तुं न शक्याः',
      signInFailed: 'साइन-इन् विफलम्',
      signOutFailed: 'साइन-आउट् विफलम्',
      testFailed: 'दूरस्थ गेटवे परीक्षणं विफलम्',
      applyFailed: 'गेटवे सेटिंग्सः प्रयोगयितुं न शक्याः',
      saveFailed: 'गेटवे सेटिंग्सः सङ्घीकर्तुं न शक्याः',
      sshTitle: 'SSH द्वारा संयोजनम्',
      sshDesc:
        'OpenAmer दूरस्थतः SSH द्वारा आरभ्यते तथा अस्मिन् अ্যाप् मार्गेण सङ्कुचितम् — आरम्भयितुं वा प्रकाशयितुं किमपि न प्रयोज्यम्। होस्ट् प्रति कुञ्जाधारितSSH अभिप्रायः कार्यकारी हितः आवश्यकः।',
      sshTrustHint:
        'प्रथमं प्रदत्तं होस्ट् कुञ्जं विश्वसनीयं पिन् कृत्वा स्थिरीकृतम्; अनन्तरं परिवर्तनानि अस्वीकृतानि।',
      sshHostTitle: 'होस्ट्',
      sshHostDesc: '`user@host`, अथवा `~/.ssh/config` मध्ये `Host` उपनामः।',
      sshHostPick: 'होस्ट् चिनोतुं…',
      sshHostPickTitle: 'होस्ट',
      sshHostPickDesc: '~/.ssh/config से होस्ट उपनाम, अथवा हाथ से लिखने के लिए कस्टम।',
      sshHostCustom: 'कस्टम (हाथ से लिखें)…',
      sshUserTitle: 'उपयोक्ता',
      sshUserDesc: 'खाली = ~/.ssh/config या आपका वर्तमान उपयोक्ता।',
      sshUserPlaceholder: '~/.ssh/config से',
      sshPortTitle: 'पोर्ट',
      sshPortDesc: 'खाली = 22 या ~/.ssh/config की पोर्ट।',
      sshKeyTitle: 'पहचान फ़ाइल',
      sshKeyDesc: 'निजी कुंजी का पथ। खाली = ssh-agent या ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer पथ (वैकल्पिक)',
      sshOpenAmerPathDesc: 'दूरस्थ openamer बाइनरी का पूर्ण पथ। खाली = स्वतः पहचान।',
      sshOpenAmerPathPlaceholder: 'स्वतः पहचान',
      sshTestConnection: 'SSH जाँचें',
      sshConnect: 'कनेक्ट करें',
      sshButtonsHint: 'सहेजने पर अगले प्रारंभ में लागू होगा। कनेक्ट करने पर अभी पुनः कनेक्ट होगा।',
      sshIncompleteHost: 'कनेक्ट करने से पहले SSH होस्ट दर्ज करें।',
      sshErrUnreachable: 'SSH द्वारा उस होस्ट तक नहीं पहुँच सके। होस्ट, पोर्ट और अपना नेटवर्क जाँचें।',
      sshErrAuth:
        'SSH प्रमाणीकरण विफल रहा। अपनी कुंजी ssh-agent में लोड करें (ssh-add) या ~/.ssh/config में IdentityFile सेट करें — OpenAmer ssh को गैर-संवादात्मक रूप से चलाता है।',
      sshErrHostKey:
        'आपके अंतिम कनेक्ट के बाद से होस्ट कुंजी बदली है। यह अपेक्षित है, यह सत्यापित करें, फिर ssh-keygen -R <host> चलाकर पुनः कनेक्ट करें।',
      sshErrNotInstalled:
        'OpenAmer दूरस्थ होस्ट पर स्थापित नहीं है। इसे वहाँ स्थापित करें (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) अथवा OpenAmer का पथ निर्धारित करें।',
      sshErrPlatform:
        'असमर्थित दूरस्थ प्लेटफ़ॉर्म। OpenAmer Desktop SSH मोड Linux, macOS और Windows दूरस्थ होस्टों का समर्थन करता है।',
      sshErrTimeout: 'SSH संयोजनम् समयातीतम् अभवत्। होस्ट् अप्राप्यः वा सुप्तः वा स्यात्।',
      sshErrUpdateRequired: 'Desktop SSH से संपर्क करने से पहले दूरस्थ होस्ट पर OpenAmer अद्यतन करें।',
      sshErrUnknown: 'SSH संपर्क विफल रहा।',
      profileConnection: profile =>
        `सम्बन्धः केवलं तदा उपयुज्यते यदा “${profile}” सक्रिय-प्रोफाइल भवति। ओभरराइड दूरीकर्तुं 'Use default gateway' चिनुतु।`,
      cloudOrgRole: role => `भूमिका: ${role}`,
      cloudConnectedTo: name => `${name} सह सम्बद्धम्।`,
      cloudStatusLabel: status => `स्थितिः: ${status}`,
      signInWith: provider => `${provider} इत्यनेन प्रवेशं कुरु`,
      authNeedsOauth: provider =>
        `एषा गेटवे OAuth उपयुजते। एतस्य डेस्कटॉप-एप-प्राधिकृत्यर्थं ${provider} इत्यनेन प्रवेशं कुरु।`,
      existingToken: value => `विद्यमान-टोकन ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} सह सम्बद्धम्${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `प्राप्यम्: ${host} (${platform}) — OpenAmer प्राप्तम्`
    },
    keys: {
      loading: 'API कुंजियाँ और साखें लोड हो रही हैं...',
      failedLoad: 'API कुंजियाँ लोड नहीं हो सकीं',
      empty: 'इस श्रेणी में अभी कुछ भी विन्यस्त नहीं है।'
    },
    mcp: {
      loading: 'MCP सर्वर लोड हो रहे हैं...',
      failedLoad: 'MCP विन्यास लोड नहीं हो सका',
      nameRequiredTitle: 'नाम आवश्यक है',
      nameRequiredMessage: 'इस MCP सर्वर को एक विन्यास कुंजी दें।',
      objectRequired: 'सर्वर विन्यास एक JSON वस्तु होना चाहिए',
      invalidJson: 'अवैध MCP JSON',
      saveFailed: 'सहेजना विफल रहा',
      removeFailed: 'हटाना विफल रहा',
      gatewayUnavailableTitle: 'गेटवे उपलब्ध नहीं है',
      gatewayUnavailableMessage: 'MCP पुनः लोड करने से पहले गेटवे से पुनः संबंध स्थापित करें।',
      reloadedTitle: 'MCP उपकरण पुनः लोड किए गए',
      reloadedMessage: 'नए उपकरण स्कीमा केवल नए संवादों पर लागू होंगे।',
      reloadFailed: 'MCP पुनःलोड विफल',
      savedTitle: 'MCP सर्वर सहेजा गया',
      newServer: 'नया सर्वर',
      reload: 'MCP पुनःलोड करें',
      reloading: 'पुनःलोड हो रहा है...',
      emptyTitle: 'कोई MCP सर्वर नहीं',
      emptyDesc: 'MCP उपकरण उपलब्ध कराने के लिए stdio या HTTP सर्वर जोड़ें।',
      disabled: 'अक्षम',
      editServer: 'सर्वर संपादित करें',
      name: 'नाम',
      serverJson: 'सर्वर JSON',
      remove: 'हटाएँ',
      saveServer: 'सर्वर सहेजें',
      test: 'कनेक्शन जाँचें',
      testing: 'जाँच हो रही है...',
      testFailed: 'कनेक्शन विफल',
      tabServers: 'सर्वर',
      tabCatalog: 'कैटलॉग',
      catalogLoading: 'MCP कैटलॉग लोड हो रहा है...',
      catalogLoadFailed: 'MCP कैटलॉग लोड करने में विफल',
      catalogEmpty: 'उपलब्ध सूची-प्रविष्टियाँ नहीं हैं।',
      catalogInstalled: 'स्थापित',
      catalogEnabled: 'सक्षम',
      catalogNeedsInstall: 'निर्माण आवश्यक',
      catalogInstall: 'स्थापित करें',
      catalogInstalling: 'स्थापित किया जा रहा है...',
      catalogEnvRequired: 'स्थापना से पूर्व आवश्यक मान भरें।',
      statusConnecting: 'जोड़ा जा रहा है…',
      statusNeedsAuth: 'प्रमाणीकरण आवश्यक',
      statusError: 'त्रुटि',
      statusOff: 'बंद',
      allServers: 'सभी सर्वर',
      authenticatedTitle: 'प्रमाणित',
      waitingForBrowser: 'ब्राउज़र की प्रतीक्षा हो रही है…',
      authenticate: 'प्रमाणित करें',
      unsavedConnect: 'असहेजा गया — कनेक्ट करने हेतु mcp.json सहेजें।',
      noOutput: 'अभी तक कोई आउटपुट नहीं।',
      savedMessage: name => `${name} MCP पुनर्भरणात् अनन्तरं लागू भवति।`,
      testOk: count => `संयोजितम् — ${count} उपकरण${count === 1 ? '' : 's'} उपलब्धम्`,
      enableServer: name => `${name} सक्षमं कुरु`,
      disableServer: name => `${name} अक्षमं कुरु`,
      serverEnabled: name => `${name} सक्षमम् — नूतन सत्रेषु लागू भवति।`,
      serverDisabled: name => `${name} निष्क्रियम् — नूतन सत्रेषु लागू भवति।`,
      toggleFailed: name => `${name} परिवर्तनं विफलम्`,
      catalogInstallStarted: name => `${name} संस्थाप्यते... समाप्तौ नूतन-सत्रेषु प्रयुक्तं भविष्यति।`,
      catalogInstallFailed: name => `${name} संस्थापनं विफलम्`,
      catalogEnvPrompt: name => `${name} प्रमाणिकाः अपेक्षयति`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} सक्षमम्`,
      authenticatedMessage: (server, count) => `${server}: ${count} उपकरणानि`,
      enableTool: tool => `${tool} सक्षमं कुरु`,
      disableTool: tool => `${tool} अक्षमं कुरु`
    },
    model: {
      loading: 'मॉडल विन्यस्तरण लोड हो रहा है...',
      appliesDesc: 'नए सत्रों पर लागू होता है। सक्रिय चैट तुरंत बदलने हेतु संपादक में मॉडल चयनकर्ता उपयोग करें।',
      provider: 'प्रदाता',
      model: 'मॉडल',
      applying: 'लागू किया जा रहा है...',
      defaultsLabel: 'डिफ़ॉल्ट',
      reasoning: 'तर्क',
      reasoningOff: 'बंद',
      defaultsFailed: 'मॉडल डिफ़ॉल्ट सहेजने में विफल',
      auxiliaryTitle: 'सहायक मॉडल',
      resetAllToMain: 'सभी को मुख्य पर रीसेट करें',
      auxiliaryDesc: 'सहायक कार्य डिफ़ॉल्ट रूप से मुख्य मॉडल पर चलते हैं। किसी भी कार्य को अलग मॉडल देकर बदल सकते हैं।',
      setToMain: 'मुख्य पर सेट करें',
      change: 'बदलें',
      autoUseMain: 'स्वतः · मुख्य मॉडल उपयोग करें',
      providerDefault: '(प्रदाता डिफ़ॉल्ट)',
      fallbackAdd: 'फ़ॉलबैक जोड़ें',
      fallbackEmpty: 'कोई फ़ॉलबैक मॉडल नहीं — विफल होने पर डिफ़ॉल्ट मॉडल उपयोग होगा।',
      notInCatalog: 'इस प्रदाता की मॉडल सूची में नहीं है — कॉल बैकअप पर जा सकती हैं।',
      tasks: {
        vision: {
          label: 'दृष्टि',
          hint: 'चित्र विश्लेषण'
        },
        web_extract: {
          label: 'वेब निष्कर्ष',
          hint: 'पृष्ठ सारांश'
        },
        compression: {
          label: 'संपीड़न',
          hint: 'संदर्भ संक्षिप्तीकरण'
        },
        skills_hub: {
          label: 'कौशल केंद्र',
          hint: 'कौशल खोज'
        },
        approval: {
          label: 'स्वीकृति',
          hint: 'स्मार्ट स्वतः-स्वीकृति'
        },
        mcp: {
          hint: 'MCP उपकरण मार्गण',
          label: 'MCP'
        },
        title_generation: {
          label: 'शीर्षक निर्माण',
          hint: 'सत्र शीर्षक'
        },
        curator: {
          label: 'संग्रहकर्ता',
          hint: 'कौशल-उपयोग समीक्षा'
        }
      },
      moaDesc:
        'Mixture of Agents प्रदाता के अंतर्गत मॉडल के रूप में दिखने वाली नामित प्रीसेट कॉन्फ़िगर करें। एग्रीगेटर ही क्रियाशील मॉडल है — यह टूल लूप का हर चरण चलाता है और अधिकांश रन लागत उसके प्रदाता को बिल की जाती है।',
      staleAux: (count, names, provider) =>
        `${count} सहायक-कार्यम्${count === 1 ? '' : 's'} (${names}) अद्यापि ${provider} इत्यस्मिन् चलति, न तु भवतः मुख्य-प्रतिरूपे।`,
      otherProviders: 'अन्य प्रदाता',
      setDefault: 'डिफ़ॉल्ट सेट करें',
      addPreset: 'प्रीसेट जोड़ें',
      addReference: 'संदर्भ मॉडल जोड़ें',
      aggregator: 'एग्रीगेटर'
    },
    sessions: {
      autoArchiveFailed: 'स्वतः-संग्रह अपडेट नहीं हो सका',
      defaultDirTitle: 'डिफ़ॉल्ट परियोजना निर्देशिका',
      defaultDirDesc:
        'जब तक आप कोई अन्य निर्देशिका न चुनें, नए सत्र इसी फ़ोल्डर से प्रारंभ होंगे। गृह निर्देशिका का उपयोग करने के लिए इसे अनunset छोड़ें।',
      change: 'बदलें',
      choose: 'चुनें',
      clear: 'साफ़ करें',
      notSet: 'सेट नहीं है',
      failedLoad: 'संग्रहीत सत्र लोड नहीं हो सके',
      unarchiveFailed: 'संग्रह हटाना विफल रहा',
      deleteFailed: 'हटाना विफल रहा',
      updateDirFailed: 'डिफ़ॉल्ट निर्देशिका अपडेट नहीं हो सकी',
      clearDirFailed: 'डिफ़ॉल्ट निर्देशिका साफ़ नहीं की जा सकी',
      loading: 'अभिलेखित सत्र लोड हो रहे हैं…',
      archivedTitle: 'अभिलेखित सत्र',
      emptyArchivedTitle: 'कुछ भी अभिलेखित नहीं है',
      emptyArchivedDesc: 'किसी चैट को यहाँ छिपाने के लिए उसे अभिलेखित करें।',
      unarchive: 'अभिलेख से हटाएँ',
      deletePermanently: 'स्थायी रूप से हटाएँ',
      restored: 'पुनर्स्थापित किया गया',
      autoArchiveTitle: 'पुरानी चैट स्वतः अभिलेखित करें',
      autoArchiveDesc:
        'लंबे समय से नहीं खोली गई चैट स्वतः अभिलेखित करें। पिन की गई चैट कभी अभिलेखित नहीं होती, और कुछ भी हटाया नहीं जाता — अभिलेखित चैट केवल यहाँ आ जाती हैं।',
      autoArchiveDaysLabel: 'अभिलेख करने के बाद',
      autoArchiveDaysUnit: 'दिनों की निष्क्रियता',
      archivedIntro:
        'संग्रहीत चैट साइडबार में छिपी रहती हैं, लेकिन उनके सभी संदेश बने रहते हैं। किसी चैट को संग्रहीत करने के लिए साइडबार में Ctrl/âŒ˜-click करें।',
      defaultDirUpdated:
        'डिफ़ॉल्ट प्रोजेक्ट निर्देशिका अपडेट हो गई — इसे लागू होने के लिए नई चैट शुरू करें (Ctrl/âŒ˜+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" स्थायीरूपेण विलोपयतु? एतत् अपरिवर्तनीयम्।`,
      defaultsTo: label => `पूर्वनिर्धारितम् ${label} इति।`
    },
    toolsets: {
      loadingConfig: 'विन्यास लोड हो रहा है',
      savedTitle: 'प्रमाण-पत्र सहेजा गया',
      removedTitle: 'प्रमाण-पत्र हटाया गया',
      set: 'सेट करें',
      notSet: 'सेट नहीं है',
      selectedTitle: 'प्रदाता चुना गया',
      failedLoad: 'उपकरण विन्यास लोड नहीं हो सका',
      noProviderOptions:
        'इस टूलसेट में कोई प्रोवाइडर विकल्प नहीं है—इसे सक्षम करें और यह आपके वर्तमान सेटअप के साथ काम करेगा।',
      noProviders: 'इस टूलसेट के लिए अभी कोई प्रोवाइडर उपलब्ध नहीं है।',
      ready: 'तैयार',
      needsSignIn: 'साइन-इन आवश्यक',
      needsSetup: 'सेटअप आवश्यक',
      openamerIncluded: 'OpenAmer सदस्यता में शामिल—सक्रिय करने के लिए OpenAmer Portal में साइन-इन करें।',
      openamerAuthNeededTitle: 'OpenAmer Portal में साइन-इन करें',
      openamerAuthSignIn: 'साइन-इन करें',
      openamerAuthDoneTitle: 'OpenAmer Portal जुड़ा हुआ है',
      openamerAuthDoneMessage: 'आपकी सदस्यता के बैकएंड अब सक्रिय हैं।',
      openamerAuthFailed: 'OpenAmer Portal में साइन-इन पूरा नहीं हुआ',
      noApiKeyRequired: 'किसी API कुंजी की आवश्यकता नहीं है।',
      postSetupInstalledHint: 'स्थापित। सेटअप केवल तब फिर से चलाएँ, यदि कुछ टूटा हो।',
      postSetupRun: 'सेटअप चलाएँ',
      postSetupRerun: 'सेटअप फिर से चलाएँ',
      postSetupInstalled: 'स्थापित',
      postSetupRunning: 'स्थापित किया जा रहा है…',
      postSetupStarting: 'प्रारंभ किया जा रहा है…',
      postSetupCompleteTitle: 'सेटअप पूरा हुआ',
      postSetupErrorTitle: 'सेटअप त्रुटियों के साथ समाप्त हुआ',
      webCapabilityUnset: 'सेट नहीं',
      webUseForSearch: 'खोज के लिए उपयोग करें',
      webUseForExtract: 'निष्कर्षण के लिए उपयोग करें',
      webUsedForSearch: 'खोज बैकएंड',
      webUsedForExtract: 'निष्कर्षण बैकएंड',
      loadingModels: 'मॉडल कैटलॉग लोड हो रहा है...',
      modelSectionTitle: 'मॉडल',
      modelInUse: 'उपयोग में',
      modelDefault: 'डिफ़ॉल्ट',
      modelInactiveHint: 'इसका मॉडल बदलने के लिए पहले यह बैकएंड चुनें।',
      modelSelectedTitle: 'मॉडल चुना गया',
      terminalBackend: {
        sectionTitle: 'निष्पादन बैकएंड',
        loading: 'निष्पादन बैकएंड जाँचे जा रहे हैं…',
        failedLoad: 'टर्मिनल बैकएंड लोड नहीं किए जा सके',
        ready: 'तैयार',
        needsSetup: 'सेटअप आवश्यक',
        unavailable: 'अनुपलब्ध',
        inUse: 'उपयोग में',
        selectedTitle: 'बैकएंड चुना गया',
        needsSetupHint: 'आप अभी यह बैकएंड चुन सकते हैं — सेटअप पूरा होने तक कमांड विफल रहेंगी।',
        selectedMessage: backend => `टर्मिनल-आदेशाः अधुना ${backend} माध्यमेन प्रचलन्ति। नूतन-सत्रेषु प्रयुज्यते।`,
        failedSelect: backend => `${backend} चयनं विफलम्`
      },
      savedMessage: key => `${key} अद्यतनम्।`,
      removedMessage: key => `${key} निःसृतम्।`,
      failedSave: key => `${key} रक्षणं विफलम्`,
      failedRemove: key => `${key} दूरीकरणं विफलम्`,
      failedReveal: key => `${key} प्रकटीकरणं विफलम्`,
      removeConfirm: key => `.env इत्यस्मात् ${key} दूरीकुरु?`,
      selectedMessage: provider => `${provider} अधुना सक्रियम् अस्ति।`,
      failedSelect: provider => `${provider} चयनं विफलम्`,
      openamerAuthNeededMessage: provider =>
        `${provider} रक्षितम्, किन्तु OpenAmer Portal मध्ये प्रवेशं यावत् सक्रियं न भविष्यति।`,
      postSetupHint: step =>
        `अस्य बैकएन्ड-एकवार-संस्थापनं आवश्यकम् (${step})। अस्मिन् यन्त्रे प्रचलति — किञ्चित् निमेषाः समयं नेतुं शक्नोति।`,
      postSetupCompleteMessage: step => `${step} स्थापितम्।`,
      postSetupErrorMessage: step => `${step} लॉग-पटलं पश्यतु।`,
      postSetupFailed: step => `${step} सेटअप चालनम् विफलम्`,
      webSearchActive: backend => `अन्वेषणम्: ${backend}`,
      webExtractActive: backend => `निष्कर्षणम्: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} अधुना वेब ${capability} चालयति।`,
      failedSelectCapability: provider => `${provider} निर्धारणं विफलम्`,
      modelCount: count => `${count} प्रतिरूपम्${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} नूतन-सत्रेषु प्रयुज्यते।`,
      failedSelectModel: model => `${model} चयनं विफलम्`
    },
    providers: {
      disconnectInTerminal: 'डिस्कनेक्ट करें (टर्मिनल में हटाने का आदेश चलाता है)',
      removedTitle: 'खाता हटा दिया गया',
      noProviderKeys: 'किसी प्रदाता की API कुंजियाँ उपलब्ध नहीं हैं।',
      searchKeys: 'प्रदाता खोजें…',
      noKeysMatch: 'आपकी खोज से कोई प्रदाता मेल नहीं खाता।',
      localEndpoint: {
        title: 'स्थानीय / कस्टम एंडपॉइंट',
        description: 'OpenAmer को किसी भी OpenAI-संगत एंडपॉइंट से जोड़ें (Zyphra, vLLM, llama.cpp, Ollama, आदि)।'
      },
      loading: 'प्रदाता लोड हो रहे हैं...',
      connectAccount: 'खाता कनेक्ट करें',
      haveApiKey: 'इसके बजाय API कुंजी है?',
      intro:
        'सदस्यता से साइन-इन करें — API कुंजी कॉपी करने की आवश्यकता नहीं। OpenAmer आपके लिए ब्राउज़र साइन-इन चलाता है, यहाँ ऐप में ही।',
      connected: 'जुड़ा हुआ',
      collapse: 'संक्षिप्त करें',
      connectAnother: 'अन्य प्रदाता कनेक्ट करें',
      otherProviders: 'अन्य प्रदाता',
      disconnect: 'डिस्कनेक्ट करें',
      removeConfirm: provider => `${provider} दूरीकुरु?`,
      removeExternalGeneric: provider => `${provider} स्वेन CLI नीयते — तत्र निःसृतं कुरु।`,
      removeKeyManaged: provider => `${provider} API कुंजिकया विन्यस्तम्। API कुंजिकाभ्यः निःसृतं कुरु।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} विच्छेदं कुरु? एतत् क्रेडेंशियल दूरीकर्तुं टर्मिनले "${command}" चालयति।`,
      removeTerminalRunning: provider => `टर्मिनले ${provider} विच्छेदं चालयति…`,
      removedMessage: provider => `${provider} निःसृतम्।`,
      failedRemove: provider => `${provider} दूरीकर्तुं न शक्यते`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'अनुकूलितान्त्यबिन्दवः',
      delete: 'अन्त्यबिन्दुं विलोपय',
      emptyTitle: 'अनुकूलितान्त्यबिन्दवः न सन्ति',
      emptyDesc: 'अधः ओपनएआई-अनुकूलम् अन्त्यबिन्दुं योजय',
      providerId: 'प्रदातृ ID',
      endpointUrl: 'अन्त्यबिन्दु URL',
      defaultModel: 'पूर्वनिर्धारितप्रतिरूपम्',
      apiKey: 'API कुञ्जिका',
      useForNewChats: 'नवसंभाषणेषु उपयुङ्क्ष्व',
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
      guiDesc: 'यह डेस्कटॉप ऐप हटाएँ। OpenAmer एजेंट, आपकी कॉन्फ़िग और चैट्स सभी बनी रहेंगी।',
      guiConsequence: 'डेस्कटॉप Chat GUI (यह ऐप और इसका डेटा)',
      liteTitle: 'GUI + एजेंट अनइंस्टॉल करें, मेरा डेटा रखें',
      liteDesc: 'ऐप और OpenAmer एजेंट हटाएँ, लेकिन भविष्य की पुनः इंस्टॉल के लिए कॉन्फ़िग, चैट्स और सीक्रेट्स रखें।',
      liteConsequence: 'Chat GUI और OpenAmer एजेंट (कॉन्फ़िग, चैट्स और सीक्रेट्स रखे जाते हैं)',
      fullTitle: 'सब कुछ अनइंस्टॉल करें',
      fullDesc: 'ऐप, एजेंट और सारा उपयोगकर्ता डेटा हटाएँ - कॉन्फ़िग, चैट्स, निर्धारित कार्य, सीक्रेट्स, लॉग।',
      fullConsequence: 'सब कुछ - Chat GUI, OpenAmer एजेंट, और आपकी सारी कॉन्फ़िग, चैट्स, सीक्रेट्स और लॉग'
    },
    billingUi: {
      threshold: 'सीमा',
      thresholdAria: 'ऑटो-रीफ़िल सीमा',
      reloadTo: 'रीलोड लक्ष्य',
      reloadToAria: 'ऑटो-रीफ़िल रीलोड-लक्ष्य राशि',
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
      downgrade: 'डाउनग्रेड करें',
      backToBilling: 'बिलिंग पर वापस जाएँ',
      plans: 'योजनाएँ',
      noPlans: 'अभी बदलने के लिए कोई योजना उपलब्ध नहीं है।',
      tryAgain: 'पुनः प्रयास करें'
    },
    memoryProvider: {
      loadFailed: error => `स्मृतिप्रदातृ-विन्यासाः लोड् कर्तुं विफलाः: ${error}`,
      retry: 'पुनः प्रयास करें',
      loading: 'मेमोरी प्रदाता सेटिंग्स लोड हो रही हैं...',
      settingsTitle: label => `${label} विन्यासाः`,
      pillSet: label => `${label} निर्धारितम्`,
      pillUnset: label => `${label} अनिर्धारितम्`,
      fullConfig: 'पूर्ण विन्यास…'
    }
  },
  skills: {
    skillArchivedTitle: 'कौशल संग्रहीत किया गया',
    skillArchivedMessage: 'openamer curator restore से पुनर्स्थापित किया जा सकता है।',
    hub: {
      searchPlaceholder: 'कौशल हब में खोजें',
      search: 'खोजें',
      searching: 'खोज रहे हैं...',
      connectingHubs: 'कौशल हब से जुड़ रहे हैं...',
      connectedHubs: 'जुड़े हुए हब:',
      featured: 'प्रमुख कौशल',
      landingHint: 'आधिकारिक सूची, GitHub और सामुदायिक स्रोतों से इंस्टॉल करने योग्य कौशल देखने के लिए हब में खोजें।',
      noResults: 'हब में कोई मेल खाता कौशल नहीं मिला।',
      installed: 'इंस्टॉल किया गया',
      install: 'इंस्टॉल करें',
      installing: 'इंस्टॉल हो रहा है...',
      uninstall: 'अनइंस्टॉल करें',
      uninstalling: 'अनइंस्टॉल हो रहा है...',
      updateAll: 'इंस्टॉल किया गया अपडेट करें',
      updating: 'अपडेट हो रहा है...',
      preview: 'पूर्वावलोकन',
      scan: 'स्कैन करें',
      scanning: 'स्कैन हो रहा है...',
      close: 'बंद करें',
      files: 'फ़ाइलें',
      noReadme: 'इस कौशल का कोई SKILL.md पूर्वावलोकन नहीं है।',
      trust: {
        builtin: 'अंतर्निहित',
        trusted: 'विश्वसनीय',
        community: 'समुदाय'
      },
      verdictSafe: 'सुरक्षित',
      verdictCaution: 'सावधानी',
      verdictDangerous: 'आपत्तिकर',
      policyAllow: 'इंस्टॉल की अनुमति है',
      policyAsk: 'इंस्टॉल से पहले समीक्षा करें',
      policyBlock: 'नीति द्वारा इंस्टॉल अवरुद्ध है',
      noFindings: 'कोई सुरक्षा निष्कर्ष नहीं मिले।',
      updateStarted: 'इंस्टॉल किए गए कौशल अपडेट हो रहे हैं...',
      actionFailed: 'कौशल क्रिया विफल रही',
      actionLog: 'क्रिया लॉग',
      loadFailed: 'कौशल केंद्र लोड करने में विफल रहा',
      previewFailed: 'कौशल पूर्वावलोकन विफल रहा',
      scanFailed: 'सुरक्षा स्कैन विफल रहा',
      searchFailed: 'केंद्र खोज विफल रही',
      resultCount: (count, ms) => `${count} परिणामः${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `समयसीमा समाप्तः: ${sources}`,
      findings: count => `${count} अन्वेषणम्${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} स्थापयति...`,
      uninstallStarted: name => `${name} निष्कासयति...`
    },
    tabSkills: 'कौशल',
    tabToolsets: 'उपकरण',
    tabHub: 'ब्राउज़ हब',
    all: 'सभी',
    searchSkills: 'कौशल खोजें...',
    searchToolsets: 'उपकरण खोजें...',
    refresh: 'कौशल.refresh करें',
    refreshing: 'कौशल refresh हो रहे हैं',
    loading: 'क्षमताएँ लोड हो रही हैं...',
    noSkillsTitle: 'कोई कौशल नहीं मिला',
    noSkillsDesc: 'व्यापक खोज या अलग श्रेणी आज़माएँ।',
    noToolsetsTitle: 'कोई टूलसेट नहीं मिला',
    noToolsetsDesc: 'अधिक व्यापक खोज क्वेरी आज़माएँ।',
    noDescription: 'कोई विवरण नहीं।',
    configured: 'कॉन्फ़िगर किया गया',
    needsKeys: 'कीज़ आवश्यक',
    visionModelHint:
      'विज़न आपके सहायक मॉडल कॉन्फ़िगरेशन का उपयोग करता है — चित्र-सक्षम मॉडल वहाँ चुना जाता है, प्रत्येक प्रदाता के लिए यहाँ नहीं।',
    visionModelLink: 'सेटिंग्स → मॉडल में विज़न मॉडल चुनें',
    skillsLoadFailed: 'कौशल लोड होने में विफल',
    toolsetsRefreshFailed: 'उपकरण-समूह ताज़ा करने में विफल',
    skillEnabled: 'कौशल सक्षम',
    skillDisabled: 'कौशल अक्षम',
    toolsetEnabled: 'उपकरण-समूह सक्षम',
    toolsetDisabled: 'उपकरण-समूह अक्षम',
    sortMostUsed: 'सर्वाधिक प्रयुक्त',
    sortMostUsedDesc: '↓ सर्वाधिक प्रयुक्त',
    sortLeastUsedAsc: '↑ न्यूनतम प्रयुक्त',
    enableAll: 'सभी सक्षम करें',
    disableAll: 'सभी अक्षम करें',
    disableUnused: 'अप्रयुक्त अक्षम करें',
    bulkNoChange: 'बदलने के लिए कुछ नहीं।',
    provenance: {
      agent: 'सीखा गया',
      bundled: 'अंतर्निर्मित',
      hub: 'केंद्र'
    },
    changesApplyNewSessions: 'परिवर्तन नए सत्रों पर लागू होंगे।',
    skillUpdated: 'कौशल अद्यतनित',
    edit: 'संपादित करें',
    archive: 'संग्रह करें',
    sortAlpha: 'आ–ज्ञ',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} उपकरण-समूहः सक्षमः`,
    configureToolset: label => `${label} विन्यासं कुरु`,
    toggleToolset: label => `${label} उपकरण-समूहं परिवर्तय`,
    appliesToNewSessions: name => `${name} नूतन-सत्रेषु प्रयुज्यते।`,
    failedToUpdate: name => `${name} अद्यतनीकरणं विफलम्`,
    bulkUpdated: count => `नूतन-सत्रेभ्यः ${count} ${count === 1 ? 'item' : 'items'} अद्यतनीकृतम्।`,
    usageCount: count => `${count}वारं प्रयुक्तम्`,
    emptyNoneFound: noun => `कोऽपि ${noun} न लब्धः`,
    emptyNothingMatches: query => `“${query}” इत्यनेन सह किमपि न मिलति।`,
    emptyNoneAvailable: noun => `अधुना कोऽपि ${noun} उपलब्धः नास्ति।`,
    tabPlugins: 'प्लगइन्स',
    searchPlugins: 'प्लगइन्स अन्वेषणम्...',
    pluginsCount: n => `${n} प्लगइन्स`,
    pluginsEmptyTitle: 'कोऽपि प्लगइन न लब्धः',
    pluginsEmptyDesc: 'उपर्युक्त-गिट-रिपॉजिटरीतः एकं स्थापयतु — सक्षमयन्तोः यावत् एजेन्ट-प्लगइन्स निष्क्रियं भवन्ति।',
    pluginsNoMatch: 'अन्वेषणे कोऽपि प्लगइन न मिलति',
    pluginsLoadFailed: 'प्लगइन्स लोडुं न शक्यते',
    pluginsInstall: 'स्थापय',
    pluginsInstallOk: name => `प्लगइन "${name}" स्थापितम्`,
    pluginsInstallFailed: 'स्थापना विफलम्',
    pluginsInstallPlaceholder: 'स्वामी/रिपॉजिटरी अथवा https://github.com/owner/repo',
    pluginsRescan: 'पुनः-स्कैननम्',
    pluginsRescanFailed: 'पुनः-स्कैननम् विफलम्',
    pluginsStatusDisabled: 'निसक्रियः',
    pluginsStatusEnabled: 'सक्रियः',
    pluginsSearchFailed: 'गिटहब-अन्वेषणं विफलम्',
    pluginsDiscoverAction: query => `गिटहब-अन्वेषणं "${query}" कृते`,
    pluginsDiscoverResults: (n, query) => `${n} भण्डाराः ओपनअमेर-प्लगइन इति चिह्निताः "${query}" कृते`,
    pluginsDiscoverEmpty: query =>
      `गिटहब-अन्वेषणे "${query}" न लब्धम् — अन्वेषणं केवलं openamer-plugin विषययुक्त-रिपॉजिटरी-इति अन्वेषयति, तथा च अप्रामाणिक-गिटहब-अन्वेषणस्य सीमा अस्ति। स्थानाय उपरि सटीक-स्वामी/रिपॉजिटरी स्थापयतु।`,
    pluginsStatusInactive: 'निष्क्रियः',
    pluginsToggleFailed: 'प्लगइन-अवस्थां परिवर्तयितुं न शक्यते'
  },
  starmap: {
    title: 'स्मृति-ग्राफ',
    close: 'स्मृति-ग्राफ बंद करें',
    refresh: 'पुनः ताज़ा करें',
    memory: 'स्मृति',
    filterAll: 'सभी',
    filterUsed: 'प्रयुक्त',
    filterLearned: 'अधिगीत',
    viewGraph: 'ग्राफ',
    loadFailed: 'स्मृति-ग्राफ लोड नहीं हो सका',
    loading: 'लोड हो रहा है…',
    emptyTitle: 'अभी कुछ भी अधिगीत नहीं हुआ',
    emptyDesc: 'जैसे-जैसे OpenAmer आपके कार्य के लिए कौशल और स्मृतियाँ बनाता है, वे यहाँ दिखाई देंगे।',
    share: 'मानचित्र साझा करें',
    shareHint:
      'यह मानचित्र साझा करने के लिए कोड कॉपी करें, या लोड करने के लिए कोई कोड पेस्ट करें। इसमें केवल विन्यास शामिल है, आपकी स्मृति या कौशल-पाठ नहीं।',
    shareTitle: 'मानचित्र आयात / निर्यात करें',
    sharePlaceholder: 'मानचित्र-कोड पेस्ट करें…',
    copy: 'मानचित्र-कोड कॉपी करें',
    copied: 'कॉपी हो गया!',
    importMap: 'मानचित्र आयात करें',
    importBtn: 'लोड करें',
    importEmpty: 'लोड करने के लिए मानचित्र कोड पेस्ट करें।',
    importedBadge: 'आयातित मानचित्र',
    resetToMine: 'मेरे मानचित्र पर लौटें',
    subtitle: (nodes, clusters) => `${nodes} कौशलाः ${clusters} श्रेणीषु`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} युक्तं मानचित्रं प्रभारितम्।`
  },
  agents: {
    close: 'एजेंट बंद करें',
    title: 'ट्री स्पॉन करें',
    subtitle: 'वर्तमान टर्न के लिए लाइव उप-एजेंट गतिविधि।',
    emptyTitle: 'कोई लाइव उप-एजेंट नहीं',
    emptyDesc: 'जब कोई टर्न कार्य सौंपता है, तो चाइल्ड एजेंट अपनी प्रगति यहाँ स्ट्रीम करते हैं।',
    running: 'चल रहा है',
    failed: 'विफल',
    done: 'पूर्ण',
    streaming: 'स्ट्रीमिंग',
    files: 'फ़ाइलें',
    ageNow: 'अभी',
    moreFiles: count => `+${count} अधिकानि सञ्चिकाः`,
    delegation: index => `प्रतिनिधित्वम् ${index}`,
    workers: count => `${count} कार्यकराः`,
    workersActive: count => `${count} सक्रियम्`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} सक्रियम्`,
    failedCount: count => `${count} असफल`,
    toolsCount: count => `${count} उपकरणानि`,
    filesCount: count => `${count} फाइलाः`,
    updatedAgo: age => `अद्यतनं ${age}`,
    ageSeconds: seconds => `${seconds}सेक् पूर्वम्`,
    ageMinutes: minutes => `${minutes}मि पूर्वम्`,
    ageHours: hours => `${hours}हो पूर्वम्`,
    ageDays: days => `${days}दि पूर्वम्`,
    durationSeconds: seconds => `${seconds}सेक्`,
    durationMinutes: (minutes, seconds) => `${minutes}मि ${seconds}सेक्`,
    tokens: value => `${value} टोक्`
  },
  commandCenter: {
    close: 'कमांड सेंटर बंद करें',
    paletteTitle: 'कमांड पैलेट',
    back: 'वापस',
    searchPlaceholder: 'सत्र, व्यू और क्रियाएँ खोजें',
    goTo: 'पर जाएँ',
    goToSession: 'सत्र पर जाएँ',
    branches: 'शाखाएँ',
    commands: 'आदेश',
    commandCenter: 'आदेश केंद्र',
    appearance: 'स्वरूप',
    settings: 'सेटिंग्स',
    changeTheme: 'थीम बदलें',
    changeColorMode: 'रंग मोड बदलें…',
    pets: {
      title: 'पशु',
      placeholder: 'पशु खोजें…',
      loading: 'पेटडेक चित्रगाला लोड हो रही है…',
      error: 'पेटडेक चित्रगाला तक पहुँचा नहीं जा सका।',
      staleBackend: 'पशुओं का उपयोग करने के लिए OpenAmer पुनः आरंभ करें — बैकएंड इस सुविधा से पहले का है।',
      empty: 'कोई मेल खाता पशु नहीं मिला।',
      turnOff: 'बंद करें',
      turnOn: 'चालू करें',
      installed: 'स्थापित',
      generatedTag: 'उत्पन्न',
      adoptFailed: 'उस पशु को अपनाया नहीं जा सका।',
      toggleFailed: 'पशु की स्थिति बदली नहीं जा सकी।',
      noneAvailable: 'कोई पशु उपलब्ध नहीं है — स्थापित करने के लिए नीचे से एक चुनें।'
    },
    generatePet: {
      title: 'एक पशु उत्पादित करें',
      placeholder: 'उत्पादन हेतु पशु का वर्णन करें…',
      promptHint: 'वर्णन लिखें, फिर चार रूप प्रस्तुत करने हेतु Enter दबाएँ।',
      readyHint: 'आपके वर्णन से चार रूप प्रस्तुत करने हेतु Enter दबाएँ।',
      generate: 'उत्पादित करें',
      generating: 'उत्पादन हो रहा है…',
      retry: 'पुनः प्रयास करें',
      hatch: 'अंडा फूटाएँ',
      spawning: 'प्रकटन हो रहा है…',
      hatching: 'आपके पशु का अंडा फूट रहा है…',
      hatchingSub: 'इसे जीवन दिया जा रहा है…',
      hatched: 'अंडा फूट गया!',
      hatchComposing: 'इसे जोड़ा जा रहा है…',
      hatchSaving: 'लगभग तैयार…',
      namePlaceholder: 'अपने पशु को नाम दें',
      staleBackend: 'पशु उत्पादित करने हेतु OpenAmer अद्यतनित करें।',
      backgroundHint: 'आप इसे बंद कर सकते हैं — पूर्ण होने पर OpenAmer आपको सूचित करेगा।',
      slowProviderHint: 'इसमें कई मिनट लग सकते हैं',
      remix: 'पुनर्मिश्रण',
      remixConfirmTitle: 'क्या इस रूप का पुनर्मिश्रण करें?',
      remixConfirmBody: 'इसीको आधार बनाकर नए प्रारूप तैयार किए जाते हैं। इसमें कई मिनट लग सकते हैं।',
      genericError: 'सृजन विफल — पुनः प्रयास करें या कोई सुझाव चुनें।',
      referenceImageTooLarge: 'संदर्भ चित्र बहुत बड़ा है। 16 MB से छोटा चित्र उपयोग करें।',
      referenceImageInvalid: 'वह संदर्भ चित्र पढ़ा नहीं जा सका। PNG, JPG, WebP या GIF आज़माएँ।',
      adopt: 'अपनाएँ',
      startOver: 'पुनः आरंभ करें',
      hatchRow: (_state, done, total) => `रेखांकनं फ्रेम ${done} ${total}तः…`
    },
    installTheme: {
      title: 'थीम संस्थापित करें…',
      pageTitle: 'थीम संस्थापित करें',
      placeholder: 'VS Code मार्केटप्लेस खोजें...',
      loading: 'मार्केटप्लेस में खोज रहे हैं...',
      error: 'मार्केटप्लेस तक पहुँच नहीं सकी।',
      empty: 'कोई मेल खाती थीम नहीं।',
      install: 'संस्थापित करें',
      installing: 'संस्थापित किया जा रहा है...',
      installed: 'संस्थापित',
      installs: count => `${count} स्थापनानि`
    },
    settingsFields: 'सेटिंग्स के क्षेत्र',
    mcpServers: 'MCP सर्वर',
    archivedChats: 'आर्काइव की गई चैट',
    sections: {
      maintenance: 'रखरखाव',
      sessions: 'सत्र',
      system: 'प्रणाली',
      usage: 'उपयोग'
    },
    sectionDescriptions: {
      maintenance: 'निदान, बैकअप, क्यूरेटर और स्मृति डेटा',
      sessions: 'सत्र खोजें और प्रबंधित करें',
      system: 'स्थिति, लॉग और प्रणाली क्रियाएँ',
      usage: 'टोकन, लागत और कौशल गतिविधि'
    },
    nav: {
      newChat: {
        title: 'नया सत्र',
        detail: 'नया सत्र प्रारंभ करें'
      },
      settings: {
        title: 'सेटिंग्स',
        detail: 'OpenAmer डेस्कटॉप कॉन्फ़िगर करें'
      },
      skills: {
        title: 'क्षमताएँ',
        detail: 'कौशल, उपकरण और MCP सर्वर'
      },
      messaging: {
        title: 'संदेश',
        detail: 'Telegram, Slack, Discord आदि सेट करें'
      },
      artifacts: {
        title: 'कलाकृतियाँ',
        detail: 'उत्पन्न आउटपुट देखें'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'सत्र पैनल',
        detail: 'सत्र खोजें, पिन करें और प्रबंधित करें'
      },
      system: {
        title: 'प्रणाली पैनल',
        detail: 'गेटवे स्थिति, लॉग, पुनःआरंभ/अद्यतन'
      },
      usage: {
        title: 'उपयोग पैनल',
        detail: 'टोकन, लागत और कौशल गतिविधि'
      }
    },
    providerNavigate: 'नेविगेट करें',
    providerSessions: 'सत्र',
    refresh: 'ताज़ा करें',
    refreshing: 'ताज़ा किया जा रहा है...',
    noResults: 'कोई मेल खाता परिणाम नहीं मिला।',
    pinSession: 'सत्र पिन करें',
    unpinSession: 'सत्र अनपिन करें',
    exportSession: 'सत्र निर्यात करें',
    deleteSession: 'सत्र मिटाएँ',
    noSessions: 'अभी कोई सत्र नहीं।',
    gatewayRunning: 'संदेश गेटवे चल रहा है',
    gatewayStopped: 'संदेश गेटवे बंद है',
    restartGateway: 'गेटवे पुनः आरंभ करें',
    gatewayRestartFailed: 'गेटवे पुनः आरंभ विफल रहा।',
    updateOpenAmer: 'OpenAmer अद्यतन करें',
    actionRunning: 'चल रहा है',
    actionDone: 'पूर्ण',
    actionFailed: 'विफल',
    actionStartedWaiting: 'कार्रवाई प्रारंभ, स्थिति की प्रतीक्षा...',
    loadingStatus: 'स्थिति लोड हो रही है...',
    recentLogs: 'हाल के लॉग',
    noLogs: 'अभी कोई लॉग लोड नहीं हुआ।',
    statSessions: 'सत्र',
    statApiCalls: 'API कॉल',
    statTokens: 'आगमन/निर्गमन टोकन',
    statCost: 'अनुमानित लागत',
    loadingUsage: 'उपयोग लोड हो रहा है...',
    retry: 'पुनः प्रयास',
    dailyTokens: 'दैनिक टोकन',
    input: 'आगमन',
    output: 'निर्गमन',
    noDailyActivity: 'कोई दैनिक गतिविधि नहीं।',
    topModels: 'शीर्ष मॉडल',
    noModelUsage: 'अभी कोई मॉडल उपयोग नहीं हुआ।',
    topSkills: 'शीर्ष कौशल्य',
    noSkillActivity: 'अभी कोई कौशल्य गतिविधि नहीं हुई।',
    logFile: 'लॉग फ़ाइल',
    logLevel: 'स्तर',
    logSearchPlaceholder: 'लॉग पंक्तियाँ छानें...',
    maintenance: {
      runOps: 'निदान',
      doctor: 'डॉक्टर चलाएँ',
      doctorDesc: 'इंस्टॉल, कॉन्फ़िग और प्रोवाइडरों की स्वास्थ्य जाँच करें',
      securityAudit: 'सुरक्षा ऑडिट',
      securityAuditDesc: 'जोखिमपूर्ण सेटिंग्स के लिए कॉन्फ़िग और कौशल स्कैन करें',
      backup: 'बैकअप बनाएँ',
      backupDesc: 'कॉन्फ़िग, स्मृतियाँ, कौशल और सत्र ज़िप करें',
      debugShare: 'डीबग साझा करें',
      debugShareDesc: 'संपादित रिपोर्ट + लॉग अपलोड करें, साझा करने योग्य लिंक पाएँ (6घं में स्वतः हट जाता है)',
      debugShareRunning: 'डीबग रिपोर्ट अपलोड हो रही है...',
      debugShareLinks: 'लिंक साझा करें',
      debugShareFailed: 'डीबग साझा करना विफल रहा',
      copyLink: 'लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हो गया',
      curator: 'कौशल क्यूरेटर',
      curatorDesc: 'पुराने एजेंट-निर्मित कौशल संग्रहित करने वाली पृष्ठभूमि समीक्षा',
      curatorPaused: 'रुका हुआ',
      curatorActive: 'सक्रिय',
      curatorDisabled: 'निष्क्रिय',
      curatorNeverRan: 'कभी नहीं चला',
      pause: 'रोकें',
      resume: 'फिर चलाएँ',
      runNow: 'अभी चलाएँ',
      memoryData: 'स्मृति डेटा',
      memoryDataDesc: 'प्रत्येक सत्र में अंतर्निर्मित स्मृति फ़ाइलें जोड़ी गईं',
      builtinMemory: 'अंतर्निर्मित',
      memoryFile: 'एजेंट स्मृति (MEMORY.md)',
      userFile: 'उपयोक्ता प्रोफ़ाइल (USER.md)',
      empty: 'खाली',
      resetMemory: 'स्मृति रीसेट करें',
      resetUser: 'प्रोफ़ाइल रीसेट करें',
      resetAll: 'दोनों रीसेट करें',
      resetFailed: 'स्मृति रीसेट विफल',
      running: 'चल रहा है...',
      viewLog: 'क्रिया लॉग',
      curatorLastRun: when => `अन्तिमं चलनं ${when}`,
      memoryProvider: name => `सक्रियः प्रदाता: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} नाशयितुम्? इदं पूर्ववत् न शक्यते।`,
      resetDone: files => `${files} नाशितम्।`,
      actionStarted: name => `${name} आरब्धम् — लॉग अनुगम्यते...`,
      actionFailed: name => `${name} आरम्भितुं असफलम्`
    },
    startInBranch: branch => `नवीनं संवादः ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · सक्रियाः सत्राः ${count}`,
    days: count => `${count}दि`,
    actualCost: cost => `वास्तविकं ${cost}`,
    noUsage: period => `गत ${period} दिवसेषु कोऽपि उपयोगः नास्ति।`,
    actions: count => `${count} क्रियाः`
  },
  messaging: {
    search: 'संदेशन खोज रहे हैं...',
    loading: 'संदेशन प्लेटफ़ॉर्म लोड हो रहे हैं...',
    loadFailed: 'संदेशन प्लेटफ़ॉर्म लोड नहीं हुए',
    states: {
      connected: 'जुड़ा हुआ',
      connecting: 'जोड़ रहे हैं',
      disabled: 'अक्षम',
      fatal: 'त्रुटि',
      gateway_stopped: 'संदेश मार्गदर्शक रोक दिया गया',
      not_configured: 'सेटअप आवश्यक',
      pending_restart: 'पुनःआरंभ आवश्यक',
      retrying: 'पुनःप्रयास हो रहा है',
      startup_failed: 'प्रारंभ विफल'
    },
    unknown: 'अज्ञात',
    hintPendingRestart: 'यह परिवर्तन लागू करने के लिए संदेश मार्गदर्शक को स्थिति पट्टी से पुनःआरंभ करें।',
    hintGatewayStopped: 'जुड़ने के लिए संदेश मार्गदर्शक को स्थिति पट्टी से प्रारंभ करें।',
    credentialsSet: 'प्रमाणसूचक सेट हैं',
    needsSetup: 'सेटअप आवश्यक',
    gatewayStopped: 'संदेश मार्गदर्शक रोक दिया गया',
    getCredentials: 'अपने प्रमाणसूचक प्राप्त करें',
    openSetupGuide: 'सेटअप मार्गदर्शिका खोलें',
    required: 'आवश्यक',
    recommended: 'अनुशंसित',
    noTokenNeeded:
      'इस मंच को यहाँ टोकन की आवश्यकता नहीं है। ऊपर दी गई सेटअप मार्गदर्शिका का उपयोग करें, फिर उसे नीचे सक्षम करें।',
    enabled: 'सक्षम',
    disabled: 'निष्क्रिय',
    unsavedChanges: 'असहेजे परिवर्तन',
    saving: 'सहेजा जा रहा है...',
    saveChanges: 'परिवर्तन सहेजें',
    saved: 'सहेजा गया',
    replaceValue: 'वर्तमान मूल्य बदलें',
    openDocs: 'दस्तावेज़ खोलें',
    restartToApply: 'यह परिवर्तन गेटवे पुनःआरंभ के बाद लागू होगा।',
    restartToReconnect: 'नए क्रेडेंशियल गेटवे पुनःआरंभ के बाद लागू होंगे।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: '@BotFather के साथ बॉट बनाएँ, फिर आपको दिया गया टोकन चिपकाएँ।',
        placeholder: 'Telegram बॉट टोकन चिपकाएँ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'अनुमत Telegram उपयोक्ता IDs',
        help: 'अनुशंसित। @userinfobot से कॉमा-अलग किए गए संख्यात्मक IDs। इसके बिना कोई भी आपके बॉट को DM कर सकता है।'
      },
      TELEGRAM_PROXY: {
        label: 'प्रॉक्सी URL',
        help: 'केवल उन नेटवर्क पर आवश्यक जहाँ Telegram अवरुद्ध है।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'बॉट टोकन',
        help: 'Discord Developer Portal में एप्लिकेशन बनाएँ, बॉट जोड़ें, फिर उसका टोकन चिपकाएँ।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'अनुमत Discord उपयोक्ता IDs',
        help: 'अनुशंसित। कॉमा-अलग किए गए Discord उपयोक्ता IDs।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'उत्तर शैली',
        help: 'प्रथम, सभी, या बंद।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'सभी Discord उपयोगकर्ताओं को अनुमति दें',
        help: 'केवल विकास हेतु। सत्य होने पर, कोई भी अनुमति-सूची के बिना बॉट को DM कर सकता है।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'मुख्य चैनल ID',
        help: 'वह चैनल जहाँ बॉट अग्रसक्रिय संदेश भेजता है (क्रॉन परिणाम, अनुस्मारक)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'मुख्य चैनल का नाम',
        help: 'लॉग और स्थिति आउटपुट में मुख्य चैनल का प्रदर्शित नाम'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'सभी iMessage उपयोगकर्ताओं को अनुमति दें',
        help: 'सत्य होने पर, BlueBubbles अनुमति-सूची छोड़ दें।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'सभी Mattermost उपयोगकर्ताओं को अनुमति दें'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'मुख्य चैनल'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'सभी QQ उपयोगकर्ताओं को अनुमति दें'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ मुख्य चैनल',
        help: 'क्रॉन वितरण हेतु डिफ़ॉल्ट चैनल या समूह'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ मुख्य चैनल का नाम'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack बॉट टोकन',
        help: 'Slack ऐप इंस्टॉल करने के बाद OAuth और Permissions से बॉट टोकन लें।',
        placeholder: 'Slack बॉट टोकन पेस्ट करें'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ऐप टोकन',
        help: 'Socket मोड के लिए आवश्यक ऐप-स्तरीय टोकन',
        placeholder: 'Slack ऐप टोकन पेस्ट करें'
      },
      SIGNAL_ACCOUNT: {
        help: 'आपके signal-cli ब्रिज से पंजीकृत नंबर।',
        label: 'फ़ोन नंबर'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'अनुमत Signal उपयोगकर्ता',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए Signal पहचानकर्ता।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ब्रिज सक्षम करें',
        help: 'नीचे दिए गए टॉगल द्वारा स्वतः सेट होता है। जब तक आपको आवश्यकता न ज्ञात हो, इसे अपरिवर्तित रखें।'
      },
      WHATSAPP_MODE: {
        label: 'ब्रिज मोड'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'अनुमत WhatsApp उपयोगकर्ता',
        help: 'अनुशंसित। अल्पविराम से अलग किए गए फोन नंबर या WhatsApp ID।'
      },
      SLACK_ALLOWED_USERS: {
        label: 'अनुमत Slack उपयोक्ता ID',
        help: 'अनुशंसित। अल्पविराम से पृथक Slack उपयोक्ता ID।'
      },
      MATTERMOST_URL: {
        label: 'सर्वर URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'बॉट टोकन'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'अनुमत उपयोक्ता ID',
        help: 'अनुशंसित। अल्पविराम से पृथक Mattermost उपयोक्ता ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'होमसर्वर URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'पहुँच टोकन'
      },
      MATRIX_USER_ID: {
        label: 'बॉट उपयोक्ता ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'अनुमत Matrix उपयोक्ता ID',
        help: 'अनुशंसित। @user:server प्रारूप में अल्पविराम से पृथक उपयोक्ता ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ब्रिज URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'चल रहे signal-cli REST ब्रिज का URL।'
      }
    },
    advanced: count => `उन्नतं (${count})`,
    clearField: key => `${key} विशुद्धं कुरु`,
    enableAria: name => `${name} सक्षमं कुरु`,
    disableAria: name => `${name} निष्क्रियं कुरु`,
    platformEnabled: name => `${name} सक्षमम्`,
    platformDisabled: name => `${name} निष्क्रियम्`,
    setupSaved: name => `${name} सेटअप संरक्षितम्`,
    keyCleared: key => `${key} विशुद्धम्`,
    setupUpdated: name => `${name} सेटअप अद्यतनम् अभवत्।`,
    failedUpdate: name => `${name} अद्यतनितुं असफलम्`,
    failedSave: name => `${name} संरक्षितुं असफलम्`,
    failedClear: key => `${key} विशुद्धितुं असफलम्`,
    platformIntro: {}
  },
  webhooks: {
    search: 'वेबहुक खोजें...',
    loading: 'वेबहुक लोड हो रहे हैं...',
    loadFailed: 'वेबहुक लोड नहीं हो सके',
    hint: 'रिसीवर चलने के बाद सदस्यता परिवर्तन तुरंत लागू होते हैं। अक्षम सदस्यताएँ आने वाली घटनाओं को अस्वीकार करती हैं।',
    empty: 'अभी तक कोई वेबहुक सदस्यता नहीं है।',
    disabledTitle: 'वेबहुक रिसीवर अक्षम है',
    disabledBody:
      'वेबहुक अपना स्वयं का गेटवे प्लेटफ़ॉर्म हैं। आने वाली HTTP घटनाएँ स्वीकार करने के लिए इन्हें यहाँ सक्षम करें; चैट चैनल की आवश्यकता केवल तब होती है जब कोई सदस्यता Telegram, Discord, Slack या अन्य चैनल को भेजती है।',
    enable: 'वेबहुक सक्षम करें',
    enabling: 'सक्षम किया जा रहा है...',
    enableRow: 'सक्षम करें',
    disableRow: 'अक्षम करें',
    delete: 'हटाएँ',
    deleting: 'मिटाया जा रहा है...',
    deleted: 'वेबहुक मिटाया गया',
    deleteTitle: 'वेबहुक मिटाएँ',
    deleteDescPrefix: 'यह स्थायी रूप से हटा देगा',
    deleteDescSuffix: '। इसे पूर्ववत नहीं किया जा सकता।',
    newSubscription: 'नई सदस्यता',
    restarting: 'गेटवे पुनः प्रारंभ हो रहा है...',
    restartNeeded: 'वेबहुक सक्षम हैं, लेकिन रिसीवर के सक्रिय होने से पहले गेटवे को पुनः प्रारंभ करने की आवश्यकता है।',
    restartGateway: 'गेटवे पुनः प्रारंभ करें',
    restartingGateway: 'पुनः प्रारंभ हो रहा है...',
    enabledRestarting: 'वेबहुक सक्षम; गेटवे पुनः प्रारंभ हो रहा है...',
    all: '(सभी)',
    deliverOnly: 'केवल भेजें',
    createdTitle: 'सदस्यता बनाई गई',
    createdSecretHint: 'अभी गुप्त कुंजी कॉपी करें — यह केवल एक बार दिखाई जाएगी।',
    webhookUrl: 'वेबहुक यूआरएल',
    secretOnce: 'गुप्त कुंजी (एक बार दिखाई जाएगी)',
    done: 'पूर्ण',
    fieldName: 'नाम',
    fieldNamePlaceholder: 'जैसे github-push',
    deliverOptions: {
      github_comment: 'GitHub टिप्पणी',
      log: 'लॉग',
      email: 'ईमेल',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'विवरण',
    fieldDescriptionPlaceholder: 'यह वेबहुक क्या करता है (वैकल्पिक)',
    fieldEvents: 'घटनाएँ',
    fieldEventsPlaceholder: 'कॉमा-विभाजित, सभी के लिए खाली छोड़ें',
    fieldSkills: 'कौशल',
    fieldSkillsPlaceholder: 'कॉमा-विभाजित कौशल नाम (वैकल्पिक)',
    fieldDeliver: 'सुपुदाएँ',
    fieldDeliverOnly: 'केवल पेलोड सुपुदाएँ',
    fieldPrompt: 'प्रॉम्प्ट',
    fieldPromptPlaceholder: 'इस वेबहुक के सक्रिय होने पर एजेंट के लिए निर्देश (वैकल्पिक)',
    nameRequired: 'नाम आवश्यक',
    create: 'बनाएँ',
    creating: 'बनाया जा रहा है...',
    created: 'बनाया गया',
    copy: 'कॉपी करें',
    subscriptions: (count: number) => `सदस्यताः (${count})`,
    enabled: (name: string) => `सक्षमः: "${name}"`,
    disabled: (name: string) => `अक्षमः: "${name}"`,
    deleteFailed: (name: string) => `"${name}" न हननं`,
    toggleFailed: (name: string) => `"${name}" न अद्यतनं`,
    restartFailed: (detail: string) => `प्रवेशद्वार-पुनरारम्भं विफलं${detail}`,
    createFailed: (detail: string) => `निर्माणं विफलं: ${detail}`
  },
  profiles: {
    close: 'प्रोफाइलें बंद करें',
    nameHint: 'लोअरकेस अक्षर, अंक, हाइफ़न और अंडरस्कोर। अक्षर या अंक से प्रारंभ होना चाहिए।',
    title: 'प्रोफाइलें',
    search: 'प्रोफाइलें खोजें...',
    loading: 'प्रोफाइलें लोड हो रही हैं...',
    newProfile: 'नई प्रोफाइल',
    allProfiles: 'सभी प्रोफाइलें',
    showAllProfiles: 'सभी प्रोफाइलें दिखाएँ',
    manageProfiles: 'प्रोफाइलें प्रबंधित करें…',
    color: 'रंग…',
    autoColor: 'स्वतः',
    noProfiles: 'अभी तक कोई प्रोफाइल नहीं।',
    selectPrompt: 'विवरण देखने के लिए प्रोफाइल चुनें।',
    refresh: 'प्रोफाइलें ताज़ा करें',
    refreshing: 'प्रोफाइलें ताज़ा हो रही हैं',
    default: 'डिफ़ॉल्ट',
    env: 'परिवेश',
    defaultBadge: 'डिफ़ॉल्ट',
    rename: 'नाम बदलें',
    renameMenu: 'पुनर्नामकरणम्…',
    editSoul: 'SOUL.md सम्पादयतु…',
    copySetup: 'सेटअप प्रतिलिख्यतु',
    copying: 'प्रतिलेखनं चलति…',
    modelLabel: 'मॉडेलम्',
    skillsLabel: 'कौशल्यानि',
    notSet: 'न निर्धारितम्',
    soulDesc: 'इस प्रोफाइले अन्तर्निहिताः सिस्टम-प्रॉम्प्प्ट् परमाणवः च।',
    soulOptional: 'वैकल्पिकम्',
    soulPlaceholderCloned: 'प्रतिकृतम्',
    soulPlaceholderEmpty: 'रिक्तम्',
    unsavedChanges: 'असङ्ग्रहीतानि परिवर्तनानि',
    loadingSoul: 'SOUL.md आरूह्यते…',
    emptySoul: 'SOUL.md रिक्तम् — व्यक्तित्वस्य लेखनं आरभतु…',
    saving: 'सङ्ग्रहणं चलति…',
    saveSoul: 'SOUL.md सङ्ग्रहणम्',
    deleteTitle: 'प्रोफाइलं नाशयेत्?',
    deleteDescPrefix: 'इदं नाशयिष्यति',
    deleteDescMid: 'तथा अस्य',
    deleteDescSuffix: 'निर्देशं नाशयिष्यति। इदं अपरिवर्तनीयम्।',
    deleting: 'मिटाना जा रहा है...',
    createDesc: 'प्रोफाइल स्वतंत्र OpenAmer वातावरण हैं: अलग कॉन्फ़िग, स्किल्स और SOUL.md।',
    nameLabel: 'नाम',
    cloneFrom: 'कहाँ से क्लोन करें',
    cloneFromNone: 'कोई नहीं (रिक्त)',
    cloneFromDesc: 'चयनित स्रोत प्रोफाइल से कॉन्फ़िग, स्किल्स और SOUL.md की प्रतिलिपि बनाता है।',
    cloneFromDefault: 'डिफ़ॉल्ट से क्लोन करें',
    cloneFromDefaultDesc: 'अपनी डिफ़ॉल्ट प्रोफाइल से कॉन्फ़िग, स्किल्स और SOUL.md की प्रतिलिपि बनाता है।',
    nameRequired: 'नाम आवश्यक है।',
    creating: 'बनाया जा रहा है...',
    createAction: 'प्रोफाइल बनाएँ',
    renameTitle: 'प्रोफाइल का नाम बदलें',
    renameDescPrefix: 'नाम बदलने से प्रोफाइल निर्देशिका और इसमें शामिल',
    renameDescSuffix: '।',
    newNameLabel: 'नया नाम',
    renaming: 'नाम बदला जा रहा है...',
    created: 'प्रोफाइल बन गई',
    renamed: 'प्रोफाइल का नाम बदल गया',
    deleted: 'प्रोफाइल मिटा दी गई',
    setupCopied: 'सेटअप कमांड की प्रतिलिपि हो गई',
    soulSaved: 'SOUL.md सहेजा गया',
    failedLoad: 'प्रोफ़ाइल लोड करने में विफल',
    failedDelete: 'प्रोफ़ाइल हटाने में विफल',
    failedCopy: 'सेटअप कमांड कॉपी करने में विफल',
    failedLoadSoul: 'SOUL.md लोड करने में विफल',
    failedSaveSoul: 'SOUL.md सहेजने में विफल',
    failedCreate: 'प्रोफ़ाइल बनाने में विफल',
    failedRename: 'प्रोफ़ाइल का नाम बदलने में विफल',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} गच्छतु`,
    actionsFor: name => `${name} कृत्याणि`,
    colorFor: name => `${name} वर्णः`,
    setColor: color => `वर्णं नियोजय ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `अस्य प्रोफाइलस्य प्रणाली-प्रेरणा/व्यक्तित्वम्।
रिक्तं धारय ${mode} डिफ़ॉल्टं धारयितुम्।`,
    invalidName: hint => `अमान्यं नाम। ${hint}`
  },
  cron: {
    close: 'cron बंद करें',
    title: 'निर्धारित कार्य',
    search: 'cron कार्य खोजें...',
    loading: 'cron कार्य लोड हो रहे हैं...',
    states: {
      enabled: 'सक्षम',
      scheduled: 'निर्धारित',
      running: 'चल रहा है',
      paused: 'रुका हुआ',
      disabled: 'अक्षम',
      error: 'त्रुटि',
      completed: 'पूर्ण हुआ'
    },
    deliveryLabels: {
      local: 'यह डेस्कटॉप',
      email: 'ईमेल',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'रविवार',
      '1': 'सोमवार',
      '2': 'मङ्गलवार',
      '3': 'बुधवार',
      '4': 'गुरुवार',
      '5': 'शुक्रवार',
      '6': 'शनिवार',
      '7': 'रविवार'
    },
    topOfHour: 'प्रत्येक घंटे के प्रारम्भ में',
    newCron: 'नवीन क्रॉन',
    emptyDescNew:
      'क्रॉन अभिव्यक्ति पर चलने के लिए प्रॉम्प्ट निर्धारित करें। OpenAmer इसे चलाकर आपके चयनित गंतव्य पर परिणाम भेजेगा।',
    emptyDescSearch: 'व्यापक खोज क्वेरी आज़माएँ।',
    emptyTitleNew: 'अभी तक कोई निर्धारित कार्य नहीं',
    emptyTitleSearch: 'कोई मेल नहीं',
    last: 'पिछला:',
    next: 'अगला:',
    noRuns: 'अभी तक कोई चाल नहीं',
    manage: 'प्रबंधित करें',
    showRuns: 'चालें दिखाएँ',
    hideRuns: 'चालें छिपाएँ',
    runHistory: 'चाल इतिहास',
    actionsTitle: 'क्रॉन कार्य क्रियाएँ',
    resume: 'क्रॉन पुनः प्रारम्भ करें',
    pause: 'क्रॉन स्थगित करें',
    resumeTitle: 'पुनः प्रारम्भ करें',
    pauseTitle: 'स्थगित करें',
    triggerNow: 'अभी चालू करें',
    edit: 'क्रॉन संपादित करें',
    deleteTitle: 'क्रॉन कार्य मिटाएँ?',
    deleteDescPrefix: 'यह हटाएगा',
    deleteDescSuffix: 'स्थायी रूप से। यह तुरन्त चालू होना बंद कर देगा।',
    deleting: 'मिटाया जा रहा है...',
    resumed: 'क्रॉन पुनः प्रारम्भ हुआ',
    paused: 'क्रॉन स्थगित हुआ',
    triggered: 'क्रॉन चालू किया गया',
    deleted: 'क्रॉन मिटाया गया',
    created: 'क्रॉन बनाया गया',
    updated: 'क्रॉन अद्यतनित किया गया',
    failedLoad: 'क्रॉन कार्य लोड करने में विफल',
    failedUpdate: 'क्रॉन कार्य अद्यतनित करने में विफल',
    failedTrigger: 'क्रॉन कार्य चालू करने में विफल',
    failedDelete: 'क्रॉन कार्य मिटाने में विफल',
    scheduleRequired: 'समयबद्धता आवश्यक है।',
    scriptOnlyEditHint: 'केवल स्क्रिप्ट कार्य (कोई AI प्रॉम्प्ट नहीं)। कार्य पहचान:',
    saveChanges: 'परिवर्तन सहेजें',
    createAction: 'क्रॉन बनाएँ',
    tabs: {
      jobs: 'कार्य',
      blueprints: 'रूपरेखाएँ'
    },
    blueprints: {
      tab: 'रूपरेखाएँ',
      startFrom: 'प्रारंभ करें',
      custom: 'अनुरक्षित',
      subtitle: 'तैयार स्वचालन',
      dialogDesc: 'विवरण भरें और समयबद्ध करें।',
      scheduleIt: 'समयबद्ध करें',
      scheduling: 'समयबद्ध किया जा रहा है...',
      scheduled: 'रूपरेखा समयबद्ध हो गई',
      loading: 'रूपरेखाएँ लोड हो रही हैं...',
      failedLoad: 'रूपरेखाएँ लोड नहीं हो सकीं',
      emptyTitle: 'कोई रूपरेखा उपलब्ध नहीं है',
      emptyDesc: 'इस बैकएंड पर कोई स्वचालन रूपरेखा उपलब्ध नहीं है।'
    },
    failedSave: 'क्रॉन नौकरी सहेजने में विफल',
    editTitle: 'क्रॉन नौकरी संपादित करें',
    createTitle: 'नई क्रॉन नौकरी',
    editDesc: 'समय-सारणी, प्रॉम्प्ट या वितरण लक्ष्य अपडेट करें। परिवर्तन अगली बार लागू होंगे।',
    createDesc:
      'प्रॉम्प्ट को स्वतः चलने के लिए निर्धारित करें। क्रॉन सिंटैक्स या “हर 15 मिनट” जैसा वाक्यांश उपयोग करें।',
    nameLabel: 'नाम',
    namePlaceholder: 'प्रातः सारांश',
    promptLabel: 'प्रॉम्प्ट',
    promptPlaceholder: 'मेरी अपठित Slack थ्रेड्स का सारांश दें और शीर्ष 5 मुझे ईमेल करें...',
    frequencyLabel: 'आवृत्ति',
    deliverLabel: 'वितरण करें',
    deliverNeedsHomeChannel: 'पहले होम चैनल सेट करें',
    modelLabel: 'मॉडल',
    modelDefault: 'डिफ़ॉल्ट (ग्लोबल मॉडल)',
    customScheduleLabel: 'कस्टम समय-सारणी',
    customPlaceholder: '0 9 * * * या सोमवार-शुक्रवार सुबह 9 बजे',
    customHint: 'क्रॉन एक्सप्रेशन, या “हर घंटे” या “सोमवार-शुक्रवार सुबह 9 बजे” जैसे वाक्यांश।',
    optional: 'वैकल्पिक',
    promptRequired: 'प्रॉम्प्ट आवश्यक है।',
    promptScheduleRequired: 'प्रॉम्प्ट और समय-सारणी आवश्यक हैं।',
    scheduleLabels: {
      daily: 'प्रतिदिन',
      weekdays: 'कार्यदिवस',
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      hourly: 'प्रतिघंटा',
      'every-15-minutes': 'प्रत्येक 15 मिनट',
      custom: 'वैकल्पिक'
    },
    scheduleHints: {
      daily: 'प्रतिदिन 9:00 AM पर',
      weekdays: 'सोमवार से शुक्रवार, 9:00 AM पर',
      weekly: 'प्रत्येक सोमवार 9:00 AM पर',
      monthly: 'प्रत्येक मास के प्रथम दिन 9:00 AM पर',
      hourly: 'प्रत्येक घंटे के आरम्भ में',
      'every-15-minutes': 'प्रत्येक 15 मिनट',
      custom: 'क्रॉन सिंटैक्स या प्राकृतिक भाषा'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `दिनं ${value}`,
    everyDayAt: time => `प्रतिदिनं ${time}`,
    weekdaysAt: time => `सप्ताहदिनेषु ${time}`,
    everyDayOfWeekAt: (day, time) => `प्रत्येकं ${day} ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `मासिकं दिने ${dayOfMonth} ${time}`,
    everyHourAt: minute => `प्रत्येकं घण्टायां :${minute}`,
    actionsFor: title => `${title} कृत्याणि`,
    runOk: 'ठीकम्',
    runFailed: 'विफलम्'
  },
  artifacts: {
    search: 'उत्पाद खोजें...',
    refresh: 'उत्पाद ताज़ा करें',
    refreshing: 'सृजित वस्तुओं का पुनर्दर्शन',
    indexing: 'हाल के सत्र की वस्तुओं का अनुक्रमण',
    tabAll: 'सभी',
    tabImages: 'चित्र',
    tabFiles: 'फ़ाइलें',
    tabLinks: 'कड़ियाँ',
    noArtifactsTitle: 'कोई वस्तु नहीं मिली',
    noArtifactsDesc: 'सत्रों द्वारा उत्पन्न चित्र और फ़ाइल आउटपुट यहाँ दिखाई देंगे।',
    failedLoad: 'वस्तुएँ लोड नहीं हो सकीं',
    openFailed: 'खोलना विफल रहा',
    itemsImage: 'चित्र',
    itemsLink: 'कड़ियाँ',
    itemsFile: 'फ़ाइलें',
    itemsGeneric: 'वस्तुएँ',
    zero: '०',
    colTitleLink: 'कड़ी का शीर्षक',
    colTitleFile: 'नाम',
    colTitleDefault: 'शीर्षक / नाम',
    colLocationLink: 'यूआरएल',
    colLocationFile: 'पथ',
    colLocationDefault: 'स्थान',
    colSession: 'सत्र',
    kindImage: 'चित्र',
    kindFile: 'फ़ाइल',
    kindLink: 'लिंक',
    chat: 'संवाद',
    copyUrl: 'URL प्रतिलिपित करें',
    copyPath: 'पथ प्रतिलिपित करें',
    rangeOf: (start, end, total) => `${start}-${end} ${total} का`,
    goToPage: (itemLabel, page) => `${itemLabel} पृष्ठं ${page} गच्छतु`
  },
  sidebar: {
    groupAriaUngrouped: 'कार्यक्षेत्रानुसार सत्र समूहित करें',
    showProjects: 'प्रोजेक्ट दिखाएँ',
    showSessions: 'सत्र दिखाएँ',
    groupTitleGrouped: 'सत्रों का समूह हटाएँ',
    groupTitleUngrouped: 'कार्यक्षेत्र के अनुसार समूहित करें',
    allPinned: 'यहाँ सब कुछ पिन है। हाल के सत्रों में दिखाने के लिए चैट अनपिन करें।',
    shiftClickHint: 'पिन करने के लिए चैट पर Shift-क्लिक करें',
    noWorkspace: 'कोई कार्यक्षेत्र नहीं',
    noProject: 'कोई प्रोजेक्ट नहीं',
    projectEmpty: 'अभी तक कोई सत्र नहीं',
    noSessions: 'अभी तक कोई सत्र नहीं',
    projects: {
      sectionLabel: 'प्रोजेक्ट',
      newButton: 'नया प्रोजेक्ट',
      createTitle: 'नया प्रोजेक्ट',
      createDesc: 'कार्यक्षेत्र का नाम दें और एक या अधिक फ़ोल्डर जोड़ें।',
      renameTitle: 'प्रोजेक्ट का नाम बदलें',
      addFolderTitle: 'फ़ोल्डर जोड़ें',
      namePlaceholder: 'जैसे Skunkworks',
      foldersLabel: 'फ़ोल्डर',
      ideaLabel: 'विचार',
      staleBackend:
        'OpenAmer पृष्ठभूमि को अद्यतन करें ताकि परियोजनाएँ बनाई जा सकें — आपकी पृष्ठभूमि इस डेस्कटॉप ऐप से पुरानी है (`Settings → Updates → Backend`)।',
      deleteConfirm:
        'इससे OpenAmer में सहेजी गई परियोजना हट जाएगी। फ़ाइलें, git रिपॉज़िटरी और कार्यवृक्ष अप्रभावित रहेंगे।',
      startWork: 'नया कार्यवृक्ष',
      newWorktreeTitle: 'नया कार्यवृक्ष',
      newWorktreeDesc: 'इस कार्यवृक्ष के लिए शाखा का नाम रखें।',
      branchPlaceholder: 'जैसे my-feature',
      baseBranchPlaceholder: 'शाखाएँ खोजें…',
      baseBranchNone: 'कोई शाखा नहीं मिली',
      startWorkFailed: 'कार्यवृक्ष नहीं बना सका',
      convertBranch: 'शाखा रूपांतरित करें…',
      convertBranchTitle: 'शाखा रूपांतरित करें',
      convertBranchDesc: 'चेक-आउट की गई शाखाएँ खोलें या मुक्त शाखा के लिए कार्यवृक्ष बनाएँ।',
      convertBranchPlaceholder: 'शाखाएँ खोजें…',
      convertBranchInstead: 'मौजूदा शाखा रूपांतरित करें',
      branchOpenExisting: 'खोलें',
      branchSwitchHome: 'मूल स्थान पर जाएँ',
      branchCreateWorktree: 'नया कार्यवृक्ष',
      branchesLoading: 'शाखाएँ लोड हो रही हैं…',
      noBranches: 'कोई शाखा नहीं मिली',
      removeWorktree: 'कार्यवृक्ष हटाएँ',
      ideaPlaceholder: 'यह परियोजना किस बारे में है? (IDEA.md में सहेजा गया)',
      ideaGenerate: 'विचार उत्पन्न करें',
      ideaGenerating: 'उत्पन्न किया जा रहा है…',
      ideaShuffle: 'टेम्पलेट फेंटें',
      noFolders: 'अभी तक कोई फोल्डर नहीं जोड़ा गया।',
      addFolder: 'फोल्डर जोड़ें',
      primaryBadge: 'प्राथमिक',
      removeFolder: 'हटाएँ',
      create: 'बनाएँ',
      menu: 'परियोजना क्रियाएँ',
      menuRename: 'पुनः नाम दें',
      menuAppearance: 'स्वरूप',
      noColor: 'कोई रंग नहीं',
      menuAddFolder: 'फोल्डर जोड़ें',
      menuSetActive: 'सक्रिय करें',
      menuDelete: 'हटाएँ',
      reveal: 'फोल्डर में दिखाएँ',
      copyPath: 'पथ प्रतिलिपित करें',
      removeFromSidebar: 'साइडबार से छिपाएँ',
      createFailed: 'परियोजना नहीं बना सकी',
      removeWorktreeFailed: 'कार्यवृक्ष हटाने में असफल (अप्रतिबद्ध परिवर्तन?)',
      removeWorktreeConfirm:
        'इसे गिट से हटाएँ (कार्यवृक्ष निर्देशिका मिट जाती है; शाखा बनी रहती है), या केवल लेन को साइडबार से छिपाकर कार्यवृक्ष डिस्क पर ही छोड़ दें।',
      removeWorktreeDirty:
        'इस कार्यवृक्ष में अप्रतिबद्ध परिवर्तन हैं। बलपूर्वक हटाएँ (वे परिवर्तन नष्ट हो जाएँगे), या केवल लेन छिपाकर उसे डिस्क पर रखें।',
      forceRemove: 'बलपूर्वक हटाएँ',
      back: 'सभी परियोजनाएँ',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} उद्घाटयतु`,
      reorder: label => `${label} पुनर्व्यवस्थापयतु`,
      toggle: label => `${label} सत्राणि परिवर्तयतु`
    },
    row: {
      sessionRunning: 'सत्र चल रहा है',
      needsInput: 'आपके इनपुट की आवश्यकता है',
      waitingForAnswer: 'आपके उत्तर की प्रतीक्षा है',
      finishedUnread: 'पूर्ण — अपठित',
      backgroundRunning: 'पृष्ठभूमि कार्य चल रहा है',
      renamed: 'पुनर्नामित किया गया',
      renameFailed: 'पुनर्नामकरण विफल',
      renameTitle: 'सत्र का नाम बदलें',
      renameDesc: 'इस संवाद को यादगार नाम दें। खाली छोड़ने पर नाम हट जाएगा।',
      untitledPlaceholder: 'अनामित सत्र',
      ageNow: 'अभी',
      ageDay: 'दि',
      ageHour: 'घं',
      ageMin: 'मि',
      pin: 'पिन करें',
      unpin: 'पिन हटाएँ',
      copyId: 'ID कॉपी करें',
      export: 'निर्यात',
      branchFrom: 'शाखा',
      rename: 'पुनर्नाम',
      archive: 'संग्रह',
      newWindow: 'नई विंडो',
      hideTabBar: 'टैब बार छिपाएँ',
      openInNewTab: 'नए टैब में खोलें',
      openInSplit: 'विभाजित में खोलें',
      copyIdFailed: 'सत्र ID कॉपी करने में असफल',
      sessionActions: 'सत्र क्रियाएँ',
      actionsFor: title => `${title} के लिए कार्य`,
      handoffOrigin: platform => `${platform} से सौंपा गया`,
      ownedByProfile: profile => `प्रोफ़ाइल: ${profile}`,
      untitledChat: id => `चैट ${id}`
    },
    dateDivider: {
      today: 'आज पहले',
      yesterday: 'कल',
      thisWeek: 'इस सप्ताह पहले',
      lastWeek: 'पिछले सप्ताह',
      thisMonth: 'इस माह पहले'
    },
    loading: 'लोड हो रहा है…',
    loadMore: 'और लोड करें',
    nav: {
      'new-session': 'नया सत्र',
      skills: 'क्षमताएँ',
      messaging: 'संदेश सेवा',
      artifacts: 'निर्मितियाँ'
    },
    searchAria: 'सत्र खोजें',
    searchPlaceholder: 'सत्र खोजें…',
    clearSearch: 'खोज साफ़ करें',
    results: 'परिणाम',
    pinned: 'पिन किए गए',
    sessions: 'सत्र',
    cronJobs: 'क्रॉन कार्य',
    groupAriaGrouped: 'सत्रों को एकल सूची के रूप में दिखाएँ',
    noMatch: query => `कोऽपि सत्राणि न मेलयन्ति “${query}”।`,
    newSessionIn: label => `${label} नवीनं सत्रम्`,
    showMoreIn: (count, label) => `दर्शय ${count} अधिक ${label} मध्ये`,
    loadCount: step => `${step} अधिक लोड करें`
  },
  composer: {
    message: 'संदेश',
    placeholderStarting: 'OpenAmer प्रारम्भ हो रहा है...',
    placeholderReconnecting: 'OpenAmer से पुनः संपर्क हो रहा है…',
    placeholderFollowUp: 'अनुवर्ती संदेश भेजें',
    startVoice: 'ध्वनि संवाद प्रारम्भ करें',
    queueMessage: 'संदेश कतार में लगाएँ',
    steer: 'वर्तमान कार्य को मार्गदर्शित करें',
    stop: 'रोकें',
    send: 'भेजें',
    speaking: 'बोल रहा है',
    transcribing: 'लिप्यंतरण कर रहा है',
    thinking: 'सोच रहा है',
    muted: 'मौन',
    listening: 'सुन रहा है',
    muteMic: 'माइक्रोफ़ोन मौन करें',
    unmuteMic: 'माइक्रोफ़ोन अनमौन करें',
    stopListening: 'सुनना बंद करें और भेजें',
    stopShort: 'रोकें',
    endConversation: 'ध्वनि संवाद समाप्त करें',
    endShort: 'समाप्त करें',
    stopDictation: 'शब्द-लेखन रोकें',
    queueStuckTitle: 'कतारबद्ध संदेश नहीं भेजा गया',
    queueStuckBody: 'कतारबद्ध क्रम बार-बार भेजने में विफल रहा। वह अब भी कतार में है — उसे पुनः भेजने का प्रयास करें।',
    previewUnavailable: 'पूर्वावलोकन उपलब्ध नहीं है',
    dictating: 'वाणी दर्ज कर रहे हैं',
    preparingAudio: 'ऑडियो तैयार हो रहा है',
    speakingResponse: 'प्रतिक्रिया बोल रहा है',
    readingAloud: 'स्वरूप में पढ़ रहा है',
    themeSuggestions: 'डेस्कटॉप थीम सुझाव',
    noMatchingThemes: 'कोई मेल खाती थीम नहीं।',
    themeTryPre: 'प्रयास करें',
    themeTryPost: '.',
    attachLabel: 'संलग्न करें',
    files: 'फ़ाइलें…',
    folder: 'फ़ोल्डर…',
    images: 'चित्र…',
    pasteImage: 'चित्र चिपकाएँ',
    url: 'यूआरएल…',
    promptSnippets: 'प्रॉम्प्ट अंश…',
    tipPre: 'सुझाव: लिखें',
    tipPost: 'फ़ाइलों को इनलाइन संदर्भित करने के लिए।',
    snippetsTitle: 'प्रॉम्प्ट अंश',
    snippetsDesc: 'संपादक में डालने के लिए एक आरंभिक प्रॉम्प्ट चुनें।',
    dropFiles: 'संलग्न करने के लिए फ़ाइलें छोड़ें',
    dropSession: 'इस चैट को जोड़ने के लिए छोड़ें',
    snippets: {
      codeReview: {
        label: 'कोड समीक्षा',
        description: 'प्रतिगमन, छूटे हुए अत्यंत-स्थितियाँ और अनुपस्थित परीक्षणों के लिए वर्तमान परिवर्तन की जाँच करें।',
        text: 'कृपया इसकी बग, प्रतिगमन और अनुपस्थित परीक्षणों की समीक्षा करें।'
      },
      implementationPlan: {
        label: 'कार्यान्वयन योजना',
        description: 'कोड बदलने से पहले दृष्टि के लिए रूपरेखा तय करें।',
        text: 'कृपया कोड बदलने से पहले संक्षिप्त कार्यान्वयन योजना बनाएँ।'
      },
      explainThis: {
        label: 'इसकी व्याख्या करें',
        description: 'चयनित कोड की कार्यप्रणाली समझाएँ और मुख्य फ़ाइलों से जोड़ें।',
        text: 'कृपया इसकी कार्यप्रणाली समझाएँ और मुख्य फ़ाइलों की ओर संकेत करें।'
      }
    },
    hotkeyDescs: {
      'composer.sendNewline': 'भेजें · Shift+Enter नवीन पंक्ति',
      'composer.sendQueued': 'अगला कतारबद्ध संदेश भेजें',
      'keybinds.openPanel': 'सभी कीबोर्ड शॉर्टकट',
      'composer.cancel': 'पॉपओवर बंद करें · चलन रद्द करें',
      'composer.history': 'पॉपओवर / इतिहास चक्रित करें',
      'composer.mention': 'संदर्भः सञ्चिकाः, सञ्चिवाः, urls, git',
      'composer.slash': 'स्लैश-आदेश-चयनपट्टी',
      'composer.help': 'एषा शीघ्रसहायता (अपसारणाय delete)'
    },
    attachUrlTitle: 'URL संलग्न करें',
    attachUrlDesc: 'OpenAmer पृष्ठ प्राप्त करेगा और उसे इस वार के संदर्भ में समावेशित करेगा।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'पूर्ण URL समावेशित करें, उदा.',
    attach: 'संलग्न करें',
    attachmentOnly: 'केवल-संलग्नक प्रेषण',
    emptyTurn: 'रिक्त प्रेषण',
    editingInComposer: 'संयोजकायां संपादन',
    editingQueuedInComposer: 'कतारबद्ध प्रेषण का संयोजकायां संपादन',
    queueEdit: 'संपादित करें',
    queueSendNext: 'अगला',
    queueSend: 'भेजें',
    queueDelete: 'अपनयें',
    queueResume: 'पुनः प्रारंभ करें',
    queueResumeTip: 'रोक द्वारा विरामित — कतारबद्ध संदेश पुनः भेजें',
    transcribingDictation: 'वाक्-लेखनं प्रतिलिख्यताम्',
    voiceDictation: 'स्वर-लेखनम्',
    speakReplies: 'उत्तरं स्वरूपेण पठ्यताम्',
    stopSpeakingReplies: 'उत्तरं स्वरूपेण पठनं विरमतु',
    lookupLoading: 'अन्वेषणं क्रियते…',
    lookupNoMatches: 'कोई मेल नास्ति।',
    lookupTry: 'प्रयतस्व',
    lookupOr: 'वा',
    commonCommands: 'सामान्य आदेशाः',
    hotkeys: 'शीघ्रसङ्केताः',
    helpFooter: 'पूर्णं पटलं खोलति · backspace अपसारयति',
    commandDescs: {
      '/help': 'आदेशानां पूर्णी सूची + शीघ्रसङ्केताः',
      '/clear': 'नूतनं सत्रं आरभस्व',
      '/resume': 'पूर्वं सत्रं पुनः प्रारभस्व',
      '/details': 'लेख-विवरणस्तरं नियन्त्रय',
      '/copy': 'चयनं वा सहायकस्य अन्तिमं संदेशं प्रतिलिपयतु',
      '/quit': '`OpenAmer` निर्गच्छ'
    },
    wakingProfile: profile => `${profile} जाग रहा है…`,
    newSessionPlaceholders: [
      'हम क्या बना रहे हैं?',
      'OpenAmer को कार्य दें',
      'आपके मन में क्या है?',
      'आपको क्या चाहिए वर्णन करें',
      'हमें क्या हल करना चाहिए?',
      'कुछ भी पूछें',
      'लक्ष्य से शुरू करें'
    ],
    followUpPlaceholders: [
      'अनुवर्ती भेजें',
      'अधिक संदर्भ जोड़ें',
      'अनुरोध परिष्कृत करें',
      'आगे क्या?',
      'जारी रखें',
      'आगे बढ़ाएं',
      'समायोजित करें या जारी रखें'
    ],
    queued: count => `${count} कतारबद्ध`,
    queuedPaused: count => `${count} कतारबद्ध — रोका गया`,
    attachments: count => `${count} अनुलग्नक${count === 1 ? '' : 's'}`,
    previewLabel: label => `पूर्वावलोकन ${label}`,
    couldNotPreview: label => `${label} का पूर्वावलोकन नहीं कर सके`,
    removeAttachment: label => `${label} हटाएं`,
    promptLab: {
      title: 'प्रॉम्प्ट लैब',
      description: 'खोजें, विषय के अनुसार ब्राउज़ करें, या अपने प्रॉम्प्ट सहेजें।',
      searchPlaceholder: 'प्रॉम्प्ट खोजें',
      saved: 'सहेजे गए प्रॉम्प्ट',
      savedEmpty: 'अभी तक कोई प्रॉम्प्ट सहेजा नहीं गया',
      topicsTitle: 'विषय',
      showLess: 'कम दिखाएँ',
      showMore: 'अधिक दिखाएँ',
      filterAll: 'सभी',
      filterCore: 'OpenAmer',
      filterOwn: 'मेरे',
      empty: 'कोई प्रॉम्प्ट मेल नहीं खाता',
      emptyHint: 'कोई अन्य विषय चुनें या खोज साफ़ करें।',
      newPrompt: 'नया प्रॉम्प्ट',
      newPromptTitle: 'शीर्षक',
      newPromptBody: '[प्लेसहोल्डर] सहित प्रॉम्प्ट टेक्स्ट',
      savePrompt: 'प्रॉम्प्ट सहेजें',
      cancelPrompt: 'रद्द करें',
      bookmark: 'प्रॉम्प्ट बुकमार्क करें',
      unsavePrompt: 'बुकमार्क हटाएँ',
      removePrompt: 'प्रॉम्प्ट हटाएँ',
      suggestedByCore: 'OpenAmer द्वारा सुझाया गया',
      createdByYou: 'आपके द्वारा बनाया गया',
      insertHint: 'किसी प्रॉम्प्ट पर क्लिक करने से वह कंपोज़र में जुड़ जाता है',
      topics: {
        analyze: 'विश्लेषण करें',
        ask: 'प्रश्न करें',
        assist: 'सहायता करें',
        followUp: 'अनुवर्ती',
        code: 'कोड',
        create: 'सृजन करें',
        edit: 'संपादित करें',
        learn: 'सीखें',
        optimize: 'अनुकूलित करें',
        personalize: 'व्यक्तिगत बनाएँ',
        prepare: 'तैयार करें',
        troubleshoot: 'समस्या-समाधान करें'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] के लिए AI-सहायक विश्लेषण की मैन्युअल विश्लेषण से तुलना करें: शक्तियाँ, अंधे बिंदु, और किस मामले में कौन-सी विधि बेहतर है।',
          title: 'AI की मैन्युअल विश्लेषण से तुलना करें'
        },
        'compare-options': {
          body: '[project] के लिए [Option A] और [Option B] के लाभ और हानि एक ही मानदंड के आधार पर सूचीबद्ध करें, फिर कारण सहित एक की सिफारिश करें।',
          title: 'विकल्प A और B का मूल्यांकन करें'
        },
        'compare-history': {
          body: '[time range] के दौरान [projects or approaches] के प्रदर्शन की तुलना करें और अभी भी लागू होने वाले सिद्धांत निकालें।',
          title: 'पिछले प्रदर्शन की तुलना करें'
        },
        'summarize-differences': {
          body: '[use case] के लिए [tool 1] और [tool 2] के प्रमुख अंतरों को एक तालिका में सारांशित करें: क्षमता, लागत, प्रयास, जोखिम।',
          title: 'उपकरणों के अंतर सारांशित करें'
        },
        'root-cause': {
          body: '[symptom] का विश्लेषण करें और मूल कारण को दुष्प्रभाव से अलग करें। प्रत्येक परिकल्पना के लिए वह जाँच बताएँ जो उसे खंडित करेगी।',
          title: 'कारण को लक्षण से अलग करें'
        },
        'measure-claim': {
          body: 'मेरा दावा है [claim]। वह सटीक मापन परिभाषित करें जो इसे सिद्ध या असिद्ध करेगा, फिर उसे चलाएँ और संख्या बताएँ।',
          title: 'दावे को मापन में बदलें'
        },
        'clarify-scope': {
          body: '[task] लागू करने से पहले, मुझसे वे पाँच प्रश्न पूछें जिनके उत्तर डिज़ाइन को सबसे अधिक बदलेंगे।',
          title: 'बनाने से पहले स्पष्ट करें'
        },
        'challenge-assumptions': {
          body: '[area] के बारे में इस योजना की हर धारणा सूचीबद्ध करें। चिह्नित करें कि कौन-सी सत्यापित हैं और कौन-सी अनुमान।',
          title: 'छिपी हुई धारणाएँ प्रकट करें'
        },
        'whats-missing': {
          body: '[goal] को पूर्ण कहने के लिए यहाँ क्या अभाव है? प्रमाण, परीक्षण, दस्तावेज़ और त्रुटि-प्रबंधन के अंतराल को अलग-अलग बताएँ।',
          title: 'अभी क्या अभाव है'
        },
        'decision-record': {
          body: '[decision] के लिए एक संक्षिप्त निर्णय रिकॉर्ड लिखें: संदर्भ, विचारित विकल्प, चयन, परिणाम और क्या इसे उलटेगा।',
          title: 'निर्णय रिकॉर्ड लिखें'
        },
        'second-opinion': {
          body: '[plan or code] की संदेहास्पद समीक्षक बनें। आपकी राय कहाँ पहले टूटेगी, और उसके विरुद्ध सबसे सस्ता कौन-सा बचाव है?',
          title: 'दूसरी राय लें'
        },
        'plan-my-day': {
          body: 'इस परियोजना के खुले कार्यों को प्रभाव के अनुसार क्रमबद्ध करें और आज मुझे कौन-से तीन काम करने चाहिए, हर एक के कारण सहित चुनें।',
          title: 'मेरा दिन योजना बनाएँ'
        },
        'summarize-thread': {
          body: 'इस वार्ता का सारांश करें: लिए गए निर्णय, खुले प्रश्न और आगे क्या होगा। 150 शब्दों के भीतर रखें।',
          title: 'इस धागे का सारांश करें'
        },
        'draft-reply': {
          body: '[message] का उत्तर मेरी आवाज़ में तैयार करें: संक्षिप्त, तथ्यात्मक, कोई अनावश्यक बात नहीं। बताएँ कि उनसे अभी भी कौन-सी एक चीज़ चाहिए।',
          title: 'उत्तर तैयार करें'
        },
        checklist: {
          body: '[goal] को एक क्रमबद्ध चेकलिस्ट में बदलें, हर आइटम के लिए सत्यापन चरण सहित, ताकि प्रमाण के बिना कुछ भी पूर्ण न चिह्नित किया जा सके।',
          title: 'इसे चेकलिस्ट में बदलें'
        },
        'meeting-notes': {
          body: 'इन टिप्पणियों को स्वामी और अगला चरण सहित कार्य-आइटम में बदलें, फिर बताएँ कि अभी क्या अनिर्णयित है।',
          title: 'टिप्पणियाँ कार्यों में बदलें'
        },
        'resume-work': {
          body: 'इस परियोजना की वर्तमान स्थिति पढ़ें और मुझे ठीक-ठीक बताएँ कि हम कहाँ रुके थे, क्या सत्यापित है और अगला एकमात्र चरण क्या है।',
          title: 'जहाँ हम रुके थे वहीं से फिर शुरू करें'
        },
        'find-open-todos': {
          body: 'इस परियोजना में TODO, FIXME और अधूरे कोड-पथ खोजें, फिर उन्हें अकेले छोड़ने पर जोखिम के अनुसार क्रमबद्ध करें।',
          title: 'खुले अंत खोजें'
        },
        'recap-session': {
          body: '[topic] पर पिछले सत्र का सारांश दें: डिस्क पर क्या बदला, क्या केवल दावा किया गया, और अभी किसे प्रमाण चाहिए।',
          title: 'पिछले सत्र का सारांश दें'
        },
        'catch-up-changes': {
          body: 'मुझे दिखाएँ कि [date or commit] के बाद इस रिपॉज़िटरी में क्या बदला, और व्यवहार-परिवर्तनों को रीफैक्टर तथा फ़ॉर्मेटिंग से अलग करें।',
          title: 'परिवर्तनों से अवगत करें'
        },
        'restore-context': {
          body: '[task] के लिए मेरा संदर्भ रिपॉज़िटरी और टिप्पणियों से पुनर्निर्मित करें: यह क्या करता है, इसका परीक्षण कैसे होता है, और यह सामान्यतः कहाँ टूटता है।',
          title: 'मेरा संदर्भ पुनर्स्थापित करें'
        },
        'code-review': {
          body: 'वर्तमान परिवर्तन की समीक्षा करें — रिग्रेशन, छोड़े गए एज केस और अनुपस्थित परीक्षणों के लिए। निष्कर्ष गंभीरता के अनुसार, फ़ाइल और पंक्ति के साथ बताएँ।',
          title: 'कोड समीक्षा'
        },
        'implementation-plan': {
          body: 'कोड छूने से पहले एक संक्षिप्त कार्यान्वयन योजना लिखें: फ़ाइलें, परिवर्तनों का क्रम, जोखिम, और प्रत्येक चरण का सत्यापन कैसे होगा।',
          title: 'कार्यान्वयन योजना'
        },
        'explain-this': {
          body: 'यह कैसे काम करता है समझाएँ और मुझे मुख्य फ़ाइलों की ओर इशारा करें: प्रवेश बिंदु, डेटा प्रवाह, और गैर-स्पष्ट भाग।',
          title: 'इस कोड की व्याख्या करें'
        },
        'write-tests': {
          body: 'इस परिवर्तन में अनुपस्थित परीक्षण लिखें, जिसमें सुधार से पहले विफल होने वाला एक परीक्षण भी शामिल हो। उन्हें चलाएँ और आउटपुट दिखाएँ।',
          title: 'अनुपस्थित परीक्षण लिखें'
        },
        'find-bug': {
          body: 'ज्ञात करें कि [symptom] क्यों होता है। एक बार में एक परिकल्पना बनाएँ, माप से उसे सिद्ध या खारिज करें, और तभी कोड बदलें।',
          title: 'बग खोजें'
        },
        'tighten-diff': {
          body: 'इस परिवर्तन को समस्या हल करने वाली न्यूनतम अंतर तक सीमित करें। जो छोड़ेंगे और उसके कारण की सूची बनाएँ।',
          title: 'अंतर छोटा रखें'
        },
        'scaffold-feature': {
          body: '[feature] को पूर्णतः ढाँचे में खड़ा करें: डेटा मॉडल, प्रवेश बिंदु, परीक्षण और दस्तावेज़। आप जो हर फ़ाइल बनाते हैं उसका नाम बताएँ।',
          title: 'एक सुविधा का ढाँचा बनाएँ'
        },
        'write-readme': {
          body: 'इस परियोजना के लिए README लिखें: यह क्या करता है, इसे कैसे चलाएँ, कार्यशीलता कैसे सत्यापित करें, और ज्ञात सीमाएँ।',
          title: 'README लिखें'
        },
        'api-endpoint': {
          body: '[resource] के लिए एक एंडपॉइंट जोड़ें: मार्ग, सत्यापन, त्रुटि स्थितियाँ और प्रत्येक स्थिति के लिए एक परीक्षण। मौजूदा पैटर्न का पालन करें।',
          title: 'एक एंडपॉइंट जोड़ें'
        },
        'ui-component': {
          body: '[component] को मौजूदा आधार-तत्वों से बनाएँ: लोड होना, खाली, त्रुटि और पूर्ण अवस्थाएँ, साथ ही कीबोर्ड पहुँच।',
          title: 'एक UI घटक बनाएँ'
        },
        'sample-data': {
          body: '[entity] के लिए वास्तविक नमूना डेटा बनाएँ: 20 पंक्तियाँ जो UI को झेलने योग्य एज केस दिखाएँ।',
          title: 'नमूना डेटा बनाएँ'
        },
        'rename-across': {
          body: '[old name] को [new name] में बदलें, जहाँ भी इसका उपयोग हो, परीक्षणों, दस्तावेज़ों और कॉन्फ़िग सहित। संपादन से पहले सूची दिखाएँ।',
          title: 'पूरे कोडबेस में नाम बदलें'
        },
        'extract-function': {
          body: '[block] को एक नामित फ़ंक्शन में निकालें, साथ में एक परीक्षण। व्यवहार समान रखें और बताएँ कि नाम सही क्यों है।',
          title: 'एक फ़ंक्शन निकालें'
        },
        'migrate-api': {
          body: '[call site] को [new API] पर ले जाएँ। व्यवहार का हर अंतर सूचीबद्ध करें और हर एक को परीक्षण से ढकें।',
          title: 'नए API पर ले जाएँ'
        },
        'update-deps': {
          body: '[dependency] को नवीनतम संगत संस्करण पर अपडेट करें, जाँचें चलाएँ, और क्या टूटा इसकी रिपोर्ट करें — उसे ठीक करने वाले diff के साथ।',
          title: 'निर्भरताएँ अपडेट करें'
        },
        'format-pass': {
          body: '[path] पर फ़ॉर्मैटर चलाएँ अलग कमिट में, ताकि अगला वास्तविक बदलाव पढ़ने योग्य हो। सिद्ध करें कि diff केवल फ़ॉर्मैटिंग है।',
          title: 'केवल फ़ॉर्मैटिंग का चक्र'
        },
        'tour-codebase': {
          body: 'इस कोडबेस का पठन-भ्रमण दें: पाँच फ़ाइलें जो इसका सबसे अधिक स्पष्टीकरण करती हैं, सही क्रम में, हर एक के लिए एक वाक्य।',
          title: 'कोडबेस का भ्रमण करें'
        },
        'teach-concept': {
          body: 'मुझे [concept] सिखाएँ, [related thing] के बारे में मेरी मौजूदा जानकारी से शुरू करते हुए, एक हल किया हुआ उदाहरण और एक चारा के साथ।',
          title: 'मुझे यह अवधारणा सिखाएँ'
        },
        'trace-dataflow': {
          body: '[value] का अनुसरण करें, जहाँ यह सिस्टम में प्रवेश करता है से लेकर जहाँ यह संग्रहीत और प्रदर्शित होता है। हर पड़ाव को फ़ाइल और फ़ंक्शन से नाम दें।',
          title: 'डेटा प्रवाह का अनुसरण करें'
        },
        'quiz-me': {
          body: '[topic] पर मुझे पाँच ऐसे प्रश्नों से परीक्षा लें जिनकी कठिनता बढ़ती हो, फिर जो मैं चूकूँ उन्हें समझाएँ।',
          title: 'मुझे परीक्षा लें'
        },
        'reading-list': {
          body: '[topic] पर एक संक्षिप्त पठन-सूची दें: पहले प्राथमिक स्रोत, हर एक के लिए यह क्या उत्तर देता है और क्या नहीं।',
          title: 'पठन-सूची तैयार करें'
        },
        'profile-hotpath': {
          body: '[path or function] का प्रोफ़ाइलिंग करें और संख्याओं के साथ शीर्ष तीन लागत बताएँ। माप दोबारा होने तक कुछ न बदलें।',
          title: 'गर्म पथ का प्रोफ़ाइल बनाएँ'
        },
        'reduce-tokens': {
          body: '[prompt or request] की टोकन लागत आधी कर दें, उत्तर बदलने वाले हिस्सों को खोए बिना। पहले और बाद दिखाएँ।',
          title: 'टोकन लागत घटाएँ'
        },
        'cache-plan': {
          body: '[call] के लिए कैश डिज़ाइन करें: कुंजी, अमान्यकरण, ताज़गी का जोखिम और वह परीक्षण जो सिद्ध करता है कि पुराना पठन संभव नहीं है।',
          title: 'कैश जोड़ें'
        },
        'query-tuning': {
          body: '[query] को तेज़ बनाएँ और योजना पहले तथा बाद में दिखाएँ। यदि योजना नहीं बदलती, तो यह कहकर रुक जाएँ।',
          title: 'क्वेरी को ट्यून करें'
        },
        'bundle-size': {
          body: 'बताएँ कि [bundle] [size] से क्यों बढ़ा और उसे व्यवहार बदले बिना हटाएँ। आकार के अंतर को प्रमाणित करें।',
          title: 'बंडल का आकार घटाएँ'
        },
        'set-tone': {
          body: 'अब से [tone, e.g. blunt and short] में उत्तर दें। कोड और कमिट अंग्रेज़ी में रखें।',
          title: 'उत्तर की शैली तय करें'
        },
        'set-format': {
          body: 'पहले परिणाम बताएँ, फिर अधिकतम तीन समर्थक पंक्तियाँ। कोई प्रस्तावना नहीं, अंत में सारांश नहीं।',
          title: 'उत्तर का प्रारूप तय करें'
        },
        'define-boundaries': {
          body: 'इस परियोजना के लिए ये नियम याद रखें: हमेशा [do this], कभी [do that]। इन्हें दोबारा पूछे बिना लागू करें।',
          title: 'करें और न करें तय करें'
        },
        'remember-context': {
          body: 'इसे स्थायी संदर्भ के रूप में संग्रहित करें: [fact]। भविष्य के सत्रों में इसे पूछे बिना उपयोग करें।',
          title: 'यह संदर्भ याद रखें'
        },
        'explain-my-style': {
          body: 'मेरे पिछले संदेश पढ़ें और पाँच बिंदुओं में मेरी कार्यशैली बताएँ, फिर बताएँ कि उसे अनुकूल बनाने के लिए आपको क्या बदलना चाहिए।',
          title: 'मेरी शैली पढ़ें'
        },
        'release-checklist': {
          body: '[version] के लिए रिलीज़ चेकलिस्ट लिखें: क्या सत्यापित है, क्या जारी होगा, क्या घोषित होगा, और रोलबैक ट्रिगर।',
          title: 'रिलीज़ चेकलिस्ट'
        },
        'migration-plan': {
          body: '[change] के लिए माइग्रेशन योजना लिखें: चरणों का क्रम, क्या सुरक्षित रूप से दो बार चलता है, और हर चरण की पुष्टि कैसे करें।',
          title: 'माइग्रेशन योजना'
        },
        'test-plan': {
          body: '[feature] के लिए परीक्षण योजना लिखें: महत्वपूर्ण केस, हर एक के लिए एक परीक्षण, और आप पहले कौन सा लिखेंगे।',
          title: 'परीक्षण योजना'
        },
        'risk-register': {
          body: '[plan] के जोखिम संभावना, प्रभाव और हर एक के लिए सबसे सस्ता शुरुआती संकेत के साथ सूचीबद्ध करें।',
          title: 'जोखिम रजिस्टर'
        },
        'rollback-plan': {
          body: '[change] के लिए रोलबैक योजना लिखें: वापसी के सटीक चरण, कौनसा डेटा सुरक्षित रखना है, और रोलबैक सफल था यह कैसे साबित करें।',
          title: 'रोलबैक योजना'
        },
        'debug-repro': {
          body: '[दोष] इत्यस्य लघुतमं पुनरुत्पादनं रचय तत् च असफलं दर्शय। पुनरुत्पादनं विश्वसनीयं भवेत् तावत् परिहारः न करणीयः।',
          title: 'पुनरुत्पादनं रचय।'
        },
        'read-stacktrace': {
          body: 'एतत् स्ट्याक् ट्रेस पठ, अस्मदीयं प्रथमं फ्रेमं नाम्ना वद, तस्मिन् क्षणे कोडः कस्यां स्थितौ आसीत् इति च वद।',
          title: 'स्ट्याक् ट्रेस पठ।'
        },
        'flaky-test': {
          body: '[परीक्षा] अस्थिरा किमर्थम् अस्ति: समयनिर्धारणम्, सहभाजिता स्थितिः उत पर्यावरणम्? प्रमाणं निवेदय, ततः कारणं परिहर।',
          title: 'अस्थिरां परीक्षां वशीकुरु।'
        },
        'env-diff': {
          body: '[वस्तु] यत्र कार्यं करोति तत् पर्यावरणं यत्र तत् असफलं भवति तेन पर्यावरणेन सह तुलय: संस्करणानि, पथाः, पर्यावरण-चराः, अनुमतयः।',
          title: 'पर्यावरणानि तुलय।'
        },
        'recover-state': {
          body: 'एषा स्थितिः भग्ना अस्ति: [लक्षणम्]। किम् अद्यापि अक्षतम् अस्ति इति निर्णीहि, तत् प्रतिसंरक्षय, ततः एकैकेन सत्यापनीयेन पदेन संस्कुरु।',
          title: 'भग्नां स्थितिं पुनःस्थापय।'
        }
      }
    }
  },
  statusStack: {
    agents: 'एजेंट्स',
    running: 'चल रहा है',
    stop: 'रोकें',
    dismiss: 'खारिज करें',
    coding: {
      title: 'कार्य-वृक्ष',
      noBranch: 'कोई शाखा नहीं',
      detached: 'विच्छिन्त',
      clean: 'स्वच्छ',
      review: 'समीक्षा',
      close: 'बन्द गर्नुहोस्',
      openChanges: 'परिवर्तनहरू खोल्नुहोस्',
      openFile: 'फाइल खोल्नुहोस्',
      stage: 'मंचन गर्नुहोस्',
      unstage: 'मंचन हटाउनुहोस्',
      stageAll: 'सबै मंचन गर्नुहोस्',
      viewAsTree: 'सारी रूपमा हेर्नुहोस्',
      viewAsList: 'सूची रूपमा हेर्नुहोस्',
      revert: 'पूर्ववत् गर्नुहोस्',
      revertAll: 'सबै पूर्ववत् गर्नुहोस्',
      revertConfirm: 'यस फाइलका परिवर्तनहरू त्याग गरी यसलाई प्रतिबद्ध अवस्थामा फर्काउने? यो पूर्ववत् गर्न सकिँदैन।',
      revertAllConfirm: 'सबै परिवर्तनहरू त्याग गरी फाइलहरूलाई प्रतिबद्ध अवस्थामा फर्काउने? यो पूर्ववत् गर्न सकिँदैन।',
      staged: 'मंचित',
      noChanges: 'परिवर्तन छैन',
      notRepo: 'गिट भण्डार होइन',
      noDiff: 'देखाउनुपर्ने कुनै भिन्नता छैन',
      scopeUncommitted: 'अप्रतिबद्ध',
      scopeBranch: 'शाखा',
      scopeLastTurn: 'अंतिम मोड़',
      commit: 'कमिट करें',
      commitAndPush: 'कमिट और पुश करें',
      generateCommitMessage: 'कमिट संदेश बनाएँ',
      stopGenerating: 'बनाना रोकें',
      createPr: 'PR बनाएँ',
      openPr: 'PR खोलें',
      ghMissing: 'GitHub CLI (gh) इंस्टॉल करें और PR खोलने के लिए साइन इन करें',
      agentShip: 'OpenAmer से PR खोलने का अनुरोध करें',
      agentShipPrompt:
        'वर्तमान परिवर्तनों की समीक्षा करें, स्पष्ट पारंपरिक-कमिट संदेश के साथ उन्हें कमिट करें, शाखा पुश करें और पुल रिक्वेस्ट खोलें।',
      newBranch: 'नई शाखा',
      worktrees: 'वर्कट्री',
      commitPlaceholder: 'संदेश (âŒ˜â†µ से प्रतिबद्ध करें)',
      changed: count => `${count} बदला गया`,
      ahead: count => `${count} आगे`,
      behind: count => `${count} पीछे`,
      branchOffFrom: base => `${base} से नई शाखा`,
      switchTo: branch => `${branch} पर स्विच करें`,
      switchFailed: branch => `${branch} पर स्विच नहीं कर सके`
    },
    background: count => `${count} पृष्ठभूमि`,
    subagents: count => `${count} उपएजेंट${count === 1 ? '' : 's'}`,
    todos: (done, total) => `कार्य ${done}/${total}`,
    exit: code => `निकास ${code}`
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'अनुमान जाँच रहा है',
      disconnected: 'डिस्कनेक्ट हो गया',
      openSystem: 'सिस्टम पैनल खोलें',
      recentActivity: 'हाल की गतिविधि',
      viewAllLogs: 'सभी लॉग देखें →',
      messagingPlatforms: 'संदेश प्लेटफ़ॉर्म',
      gateway: 'गेटवे',
      connected: 'जुड़ा हुआ',
      connecting: 'जोड़ा जा रहा है',
      offline: 'ऑफ़लाइन',
      inferenceReady: 'अनुमान तैयार',
      inferenceNotReady: 'अनुमान तैयार नहीं है',
      connection: label => `संयोजनम्: ${label}`
    },
    approvalMode: {
      title: 'स्वीकृति मोड',
      manual: 'मैन्युअल',
      manualDescription: 'स्वीकृति आवश्यक क्रियाओं से पहले पूछें',
      smart: 'स्मार्ट',
      smartDescription: 'क्रियाओं का स्वतः आकलन करें और आवश्यक होने पर पूछें',
      off: 'बंद',
      offDescription: 'स्वीकृति संकेतों के बिना चलाएँ',
      ariaLabel: mode => `अनुमोदन मोडः: ${mode}`
    },
    statusbar: {
      unknown: 'अज्ञात',
      restart: 'पुनःआरंभ',
      update: 'अद्यतन',
      updateInProgress: 'अद्यतन जारी है',
      closeCommandCenter: 'कमांड केंद्र बंद करें',
      openCommandCenter: 'कमांड केंद्र खोलें',
      showTerminal: 'टर्मिनल दिखाएँ',
      openModelPicker: 'मॉडल चयनकर्ता खोलें',
      modelPinned: 'आपके द्वारा पिन किया गया; नई चैट इसका उपयोग सेटिंग्स के डिफ़ॉल्ट के बजाय करती हैं',
      hideTerminal: 'टर्मिनलं गोपय',
      gateway: 'द्वारकः',
      gatewayReady: 'सिद्धः',
      gatewayNeedsSetup: 'स्थापना आवश्यका',
      gatewayChecking: 'परीक्षणं चलति',
      gatewayConnecting: 'संयोजनं चलति',
      gatewayOffline: 'अनलाइन',
      gatewayRestarting: 'पुनरारम्भणं…',
      gatewayTitle: '`OpenAmer` अनुमान-द्वारक स्थितिः',
      agents: 'एजेन्ट्स्',
      closeAgents: 'एजेन्ट्सं पिधान',
      openAgents: 'एजेन्ट्सं उद्घाटय',
      cron: 'क्रोन्',
      openCron: 'क्रोन्-कार्याणि उद्घाटय',
      webhooks: 'वेबहुक्स्',
      openWebhooks: 'वेबहुक्स् उद्घाटय',
      starmap: 'स्मृति-ग्राफः',
      openStarmap: 'स्मृति-ग्राफं उद्घाटय',
      turnRunning: 'चलति',
      currentTurnElapsed: 'वर्तमान-चक्र-अवधिः व्यतीता',
      contextUsage: 'संदर्भ उपयोग',
      contextUsagePanel: {
        categories: {
          conversation: 'संवाद',
          memory: 'स्मृति',
          rules: 'नियम',
          skills: 'कौशल',
          subagent_definitions: 'उप-एजेंट परिभाषाएँ',
          system_prompt: 'सिस्टम प्रॉम्प्ट',
          tool_definitions: 'उपकरण परिभाषाएँ',
          mcp: 'MCP'
        },
        empty: 'अभी संदर्भ डेटा नहीं',
        loading: 'विवरण लोड हो रहा है…',
        title: 'संदर्भ उपयोग',
        percentFull: percent => `${percent}% पूर्णम्`,
        tokenSummary: (used, max) => `${used} / ${max} टोकन्स`
      },
      openContextUsage: 'संदर्भ उपयोग का विवरण खोलें',
      session: 'सत्र',
      runtimeSessionElapsed: 'रनटाइम सत्र की अवधि',
      modelNone: 'कोई नहीं',
      noModel: 'कोई मॉडल नहीं',
      switchModel: 'मॉडल बदलें',
      yoloOn:
        'YOLO चालू — धोखेमय आदेशान् स्वतः अनुमोदित करोति। बन्द करनेम् क्लिक् कुरु। Shift+click इदम् सर्वत्र टॉगल् करोति।',
      yoloOff: 'YOLO बन्द — धोखेमय आदेशान् स्वतः अनुमोदित कर्तुम् क्लिक् कुरु। Shift+click इदम् सर्वत्र टॉगल् करोति।',
      commitsBehind: (count, branch) => `${count} कमिट${count === 1 ? '' : 's'} ${branch} पृष्ठतः`,
      desktopVersion: version => `OpenAmer डेस्कटॉप v${version}`,
      backendVersion: version => `बैकएंड v${version}`,
      clientLabel: version => `क्लाइंट v${version}`,
      connectionSsh: host => `एसएसएच: ${host}`,
      connectionRemote: host => `दूरस्थ: ${host}`,
      connectionCloud: host => `क्लाउड: ${host}`,
      connectionCloudTooltip: host => `OpenAmer क्लाउडेन ${host} संयोजितम् · प्रबन्धनाय क्लिकं कुरु`,
      connectionSshTooltip: host => `SSH न ${host} संयोजितम् · प्रबन्धनाय क्लिकं कुरु`,
      connectionRemoteTooltip: host => `दूरस्थ बैकएंड ${host} संयोजितम् · प्रबन्धनाय क्लिकं कुरु`,
      backendLabel: version => `बैकएंड v${version}`,
      commit: sha => `कमिट ${sha}`,
      branch: branch => `शाखा ${branch}`,
      subagents: count => `${count} उपएजेन्ट${count === 1 ? '' : 's'}`,
      failed: count => `${count} विफलम्`,
      running: count => `${count} चालितम्`,
      modelTitle: (provider, model) => `प्रतिरूप · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'विडो नियन्त्रणम्',
    paneControls: 'पटल नियन्त्रणम्',
    appControls: 'अनुप्रयोग नियन्त्रणम्',
    modelMenu: {
      search: 'मॉडेल अन्वेषणम्',
      noModels: 'कोऽपि मॉडेल न प्राप्तम्',
      editModels: 'मॉडेल सम्पादयतु…',
      refreshModels: 'मॉडेल पुनःनवीकरणम्',
      fast: 'द्रुतम्'
    },
    modelOptions: {
      noOptions: 'इस मॉडल के लिए कोई विकल्प नहीं',
      options: 'विकल्प',
      thinking: 'चिंतन',
      fast: 'तेज़',
      effort: 'प्रयास',
      minimal: 'न्यूनतम',
      low: 'निम्न',
      medium: 'मध्यम',
      high: 'उच्च',
      xhigh: 'अतिरिक्त उच्च',
      max: 'अधिकतम',
      ultra: 'अति',
      updateFailed: 'मॉडल विकल्प अद्यतन विफल',
      fastFailed: 'तेज़ मोड अद्यतन विफल'
    }
  },
  rightSidebar: {
    aria: 'दायाँ साइडबार',
    panelsAria: 'दाएँ साइडबार के पैनल',
    files: 'फ़ाइल प्रणाली',
    terminal: 'टर्मिनल',
    noFolderSelected: 'कोई फ़ोल्डर चयनित नहीं',
    changeCwdTitle: 'कार्य निर्देशिका बदलें',
    remotePickerTitle: 'दूरस्थ फ़ोल्डर चुनें',
    remotePickerDescription: 'जुड़े बैकएंड पर फ़ोल्डर ब्राउज़ करें।',
    remotePickerSelect: 'फ़ोल्डर चुनें',
    openFolder: 'फ़ोल्डर खोलें',
    refreshTree: 'ट्री ताज़ा करें',
    collapseAll: 'सभी फ़ोल्डर संकुचित करें',
    previewUnavailable: 'पूर्वावलोक अनुपलब्ध',
    noProjectTitle: 'कोई परियोजना नहीं',
    noProjectBody: 'फ़ाइलें ब्राउज़ करने और परिवर्तन देखने के लिए परियोजना खोलें।',
    noProjectOpen: 'कोई परियोजना खुली नहीं',
    noDiffs: 'कोई अंतर नहीं',
    unreadableTitle: 'पठनीय नहीं',
    emptyTitle: 'खाली',
    emptyBody: 'यह फ़ोल्डर खाली है।',
    treeErrorTitle: 'ट्री त्रुटि',
    treeErrorBody: 'इस फ़ोल्डर को प्रदर्शित करते समय फ़ाइल ट्री में त्रुटि आई।',
    tryAgain: 'पुनः प्रयास करें',
    loadingTree: 'फ़ाइल ट्री लोड हो रही है',
    loadingFiles: 'फ़ाइलें लोड हो रही हैं',
    terminalHide: 'टर्मिनल छिपाएँ',
    terminalsAria: 'टर्मिनल',
    terminalNew: 'नया टर्मिनल',
    terminalCloseOthers: 'अन्य बंद करें',
    terminalCloseAll: 'सभी बंद करें',
    addToChat: 'चैट में जोड़ें',
    folderTip: cwd => `${cwd} — सङ्ग्रहं परिवर्तयितुं क्लिक्ु कुरु`,
    couldNotPreview: path => `${path} इत्यस्य पूर्वावलोकनं न कर्तुं शक्यते`,
    unreadableBody: error => `इमं सङ्ग्रहं (${error}) पठितुं न शक्यते।`
  },
  preview: {
    overwrite: 'पुनर्लिखित करें',
    discardReload: 'रद्द करें और पुनः लोड करें',
    console: {
      deselect: 'प्रविष्टि अचयनित करें',
      select: 'प्रविष्टि चुनें',
      copyFailed: 'कंसोल आउटपुट प्रतिलिपित नहीं हो सका',
      copyEntry: 'यह प्रविष्टि प्रतिलिपित करें',
      sendEntry: 'यह प्रविष्टि चैट में भेजें',
      resize: 'पूर्वावलोकन कंसोल का आकार बदलें',
      title: 'पूर्वावलोकन कंसोल',
      sendToChat: 'चैट में भेजें',
      copySelected: 'चयनित को क्लिपबोर्ड पर प्रतिलिपित करें',
      copyAll: 'सभी को क्लिपबोर्ड पर प्रतिलिपित करें',
      copy: 'प्रतिलिपित करें',
      clear: 'साफ़ करें',
      empty: 'अभी तक कोई कंसोल संदेश नहीं है।',
      promptHeader: 'पूर्वावलोकन कंसोल:',
      sentTitle: 'चैट में भेजा गया',
      messages: count => `${count} कन्सोल-सन्देशाः`,
      selected: count => `${count} चयनितम्`,
      sentMessage: count => `${count} लॉग-प्रविष्टिः ${count === 1 ? 'y' : 'ies'} कंपोजर-अन्तर्गतं योजिता`
    },
    web: {
      appFailedToBoot: 'पूर्वावलोकन ऐप आरंभ नहीं हो सका',
      serverNotFound: 'सर्वर नहीं मिला',
      failedToLoad: 'पूर्वावलोकन लोड नहीं हो सका',
      tryAgain: 'पुनः प्रयास करें',
      restarting: 'OpenAmer पुनः आरंभ हो रहा है...',
      askRestart: 'OpenAmer से सर्वर पुनः आरंभ करने के लिए कहें',
      restartingTitle: 'प्रीव्यू सर्वर पुनः आरंभ हो रहा है',
      restartingMessage: 'OpenAmer पृष्ठभूमि में कार्य कर रहा है। प्रगति के लिए प्रीव्यू कंसोल देखें।',
      restartFailed: 'सर्वर पुनः आरंभ करना विफल',
      hideConsole: 'प्रीव्यू कंसोल छिपाएँ',
      showConsole: 'प्रीव्यू कंसोल दिखाएँ',
      hideDevTools: 'प्रीव्यू डेवटूल्स छिपाएँ',
      openDevTools: 'प्रीव्यू डेवटूल्स खोलें',
      unknownError: 'अज्ञात त्रुटि',
      restartedTitle: 'प्रीव्यू सर्वर पुनः आरंभ हो गया',
      reloadingNow: 'प्रीव्यू अभी पुनः लोड हो रहा है।',
      restartFailedTitle: 'प्रीव्यू पुनः आरंभ करना विफल',
      restartFailedMessage: 'OpenAmer सर्वर को पुनः आरंभ नहीं कर सका।',
      stillWorking:
        'OpenAmer अभी भी कार्य कर रहा है, लेकिन पुनः आरंभ का परिणाम अभी तक नहीं आया है। सर्वर कमांड अग्रभूमि में चल रही हो सकती है।',
      workspaceReloading: 'कार्यक्षेत्र बदला गया, प्रीव्यू पुनः लोड हो रहा है',
      moduleMimeDescription:
        'मॉड्यूल स्क्रिप्ट गलत MIME प्रकार के साथ प्रदान की जा रही हैं। इसका सामान्यतः अर्थ है कि स्थिर फ़ाइल सर्वर, परियोजना के विकास सर्वर के बजाय Vite/React ऐप को प्रदान कर रहा है।',
      unreachableDescription: 'प्रीव्यू पृष्ठ तक नहीं पहुँचा जा सका।',
      fallbackTitle: 'प्रीव्यू',
      lookingRestart: taskId => `OpenAmer पूर्वावलोकन-सर्वर-पुनारम्भं अन्वेषति (${taskId})`,
      startRestartFailed: message => `सर्वर-पुनारम्भं प्रारब्धुं न शक्यते: ${message}`,
      finishedRestarting: message => `OpenAmer पूर्वावलोकन-सर्वर-पुनारम्भं समाप्तवान् ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `सर्वर-पुनारम्भः विफलः: ${message}`,
      fileChanged: url => `सञ्चिका परिवर्तिता, पूर्वावलोकनं पुनः लोड भवति: ${url}`,
      filesChanged: (count, url) => `${count} सञ्चिका-परिवर्तनानि, पूर्वावलोकनं पुनः लोड भवति: ${url}`,
      watchFailed: message => `पूर्वावलोकन-सञ्चिकां निरीक्षयितुं न शक्यते: ${message}`,
      loadFailedConsole: (code, message) => `लोड-विफलता ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} उद्घाटय`
    },
    tab: 'पूर्वावलोकन',
    closeOthers: 'अन्य बंद करें',
    closeToRight: 'दाएँ ओर वाले बंद करें',
    closeAll: 'सभी बंद करें',
    closePane: 'पूर्वावलोकन फ़लक बंद करें',
    loading: 'पूर्वावलोकन लोड हो रहा है',
    unavailable: 'पूर्वावलोकन उपलब्ध नहीं है',
    opening: 'खोला जा रहा है...',
    hide: 'छिपाएँ',
    openPreview: 'पूर्वावलोकन खोलें',
    openInBrowser: 'ब्राउज़र में खोलें',
    sourceLineTitle: 'चुनने के लिए क्लिक करें · चयन बढ़ाने के लिए shift-click करें · संपादक में खींचें',
    source: 'स्रोत',
    renderedPreview: 'पूर्वावलोकन',
    diff: 'अंतर',
    unknownSize: 'आकार अज्ञात',
    binaryTitle: 'यह द्विआधारी फ़ाइल प्रतीत होती है',
    largeTitle: 'यह फ़ाइल बड़ी है',
    previewAnyway: 'फिर भी पूर्वावलोकन करें',
    truncated: 'पहले 512 KB दिखाए जा रहे हैं।',
    noInlineTitle: 'कोई इनलाइन पूर्वावलोकन नहीं',
    edit: 'संपादित करें',
    editing: 'संपादन हो रहा है',
    unsavedChanges: 'सहेजे न गए परिवर्तन',
    diskChangedTitle: 'फ़ाइल डिस्क पर बदली गई',
    diskChangedBody:
      'आपके द्वारा इसे खोलने के बाद से यह फ़ाइल बदली गई है। इसे अपने संस्करण से अधिलेखित करें, या अपने संपादन छोड़कर पुनः लोड करें?',
    linkHint: 'âŒ˜/Ctrl-क्लिक से पूर्वावलोकन पैन खोलें',
    closeTab: label => `${label} निधाय`,
    binaryBody: label => `${label} इत्यस्य पूर्वावलोकने अपठनीयं पाठं द्रष्टुं शक्यते।`,
    largeBody: (label, size) => `${label} इत्यस्य आकारः ${size} अस्ति। OpenAmer केवलं प्रथमं ५१२ KB दर्शयिष्यति।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} इत्युत्तमं सन्दर्भरूपेण योजयितुं शक्यते।`,
    saveFailed: message => `रक्षणं न शक्यते: ${message}`
  },
  zones: {
    showHeader: 'शीर्षक दिखाएँ',
    hideHeader: 'शीर्षक छिपाएँ',
    minimize: 'न्यूनतम करें',
    restore: 'पुनर्स्थापित करें',
    closeRunningTitle: 'चल रहा टैब बंद करें?',
    closeRunningBody:
      'यह चैट अभी कार्य कर रही है (या आपकी प्रतीक्षा कर रही है)। टैब बंद करने पर उसे छिपा दिया जाएगा — सत्र की प्रगति बनी रहेगी और उसे साइडबार से फिर खोला जा सकता है।',
    closeRunningConfirm: 'टैब बंद करें',
    closeOthers: 'अन्य टैब बंद करें',
    closeToRight: 'दाईं ओर के टैब बंद करें',
    closeAll: 'सभी टैब बंद करें',
    newSessionTab: 'नया सत्र टैब',
    dirUp: 'ऊपर',
    dirDown: 'नीचे',
    dirLeft: 'बाईं ओर',
    dirRight: 'दाईं ओर',
    pluginDisabledBody: 'पैन वापस लाने के लिए इसे सेटिंग्स → प्लगइन में पुनः सक्षम करें।',
    editTitle: 'लेआउट',
    editHint:
      'कोई लेआउट चुनें, या पैन को क्षेत्रों के बीच खींचें। किसी क्षेत्र को विभाजित करने के लिए उस पर दाएँ-क्लिक करें।',
    reset: 'रीसेट करें',
    templates: 'टेम्पलेट',
    custom: 'अनुकूलित',
    newGridLayout: 'नया ग्रिड लेआउट',
    saveCurrentAs: 'वर्तमान विन्यास को टेम्पलेट के रूप में सहेजें',
    nameLayoutPlaceholder: 'इस लेआउट को नाम दें…',
    zoneEditorTitle: 'क्षेत्र संपादक',
    editorHintPre: 'विभाजित करने के लिए क्लिक करें ·',
    editorHintPost: 'रेखा को पलटता है · क्षेत्रों में खींचकर मर्ज करें · साझा किनारों को खींचकर आकार बदलें',
    templateColumns: 'स्तंभ',
    templateRows: 'पंक्तियाँ',
    templateGrid: 'ग्रिड',
    templatePriority: 'प्राथमिकता',
    saveApply: 'सहेजें और लागू करें',
    notExpressible:
      'यह विन्यास आपस में जुड़ा है (पिनव्हील) — अभी इसे आंतरिक विभाजनों के रूप में व्यक्त नहीं किया जा सकता',
    split: dir => `${dir} विभज`,
    move: dir => `${dir} स्थापय`,
    pluginDisabled: pluginId => `प्लगइन "${pluginId}" निष्क्रियम्`,
    missingPane: paneId => `पैनल-अभावः: ${paneId}`,
    deletePreset: name => `${name} विलीकुरु`,
    zoneTag: index => `क्षेत्रम् ${index}`,
    mergeZones: count => `${count} क्षेत्राणि संयोजय`,
    customZoneName: count => `विशेष-${count}-क्षेत्रम्`,
    layoutNamePlaceholder: fallback => `लेआउट-नाम (${fallback})`,
    zoneCount: count => `${count} क्षेत्राणि`
  },
  assistant: {
    thread: {
      branchNewChat: 'नई चैट में शाखा बनाएँ',
      dismissError: 'त्रुटि हटाएँ',
      readAloudFailed: 'स्वर पाठ विफल रहा',
      preparingAudio: 'ऑडियो तैयार हो रहा है...',
      stopReading: 'पढ़ना रोकें',
      readAloud: 'स्वर में पढ़ें',
      editMessage: 'संदेश संपादित करें',
      expandMessage: 'संदेश विस्तारित करें',
      scrollToBottom: 'नीचे तक स्क्रॉल करें',
      stop: 'रोकें',
      restorePrevious: 'पिछला चेकपॉइंट पुनर्स्थापित करें',
      restoreCheckpoint: 'चेकपॉइंट पुनर्स्थापित करें',
      restoreFromHere: 'चेकपॉइंट पुनर्स्थापित करें — इस प्रॉम्प्ट से पुनः चलाएँ',
      restoreTitle: 'इस चेकपॉइंट पर पुनर्स्थापित करें?',
      restoreBody:
        'इस प्रॉम्प्ट के बाद का सारा सामग्री संवाद से हटा दिया जाता है, और प्रॉम्प्ट यहाँ से पुनः चलाया जाता है।',
      restoreConfirm: 'पुनर्स्थापित करें और पुनः चलाएँ',
      restoreNext: 'अगला चेकपॉइंट पुनर्स्थापित करें',
      goForward: 'आगे बढ़ें',
      sendEdited: 'संपादित संदेश भेजें',
      attachingFile: 'संलग्न हो रहा है…',
      loadingSession: 'सत्र लोड हो रहा है',
      showEarlier: 'पहले के संदेश दिखाएँ',
      loadingResponse: 'OpenAmer उत्तर लोड कर रहा है',
      thinking: 'चिंतन कर रहा है',
      copy: 'प्रतिलिपि करें',
      refresh: 'पुनर्नवीनीकरण करें',
      moreActions: 'अधिक क्रियाएँ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `अद्य, ${time}`,
      yesterday: time => `ह्यः, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer गेटवे से संपर्क नहीं है',
      sendFailed: 'अनुमति प्रतिक्रिया नहीं भेजी जा सकी',
      run: 'चलाएँ',
      command: 'आदेश',
      moreOptions: 'अधिक अनुमति विकल्प',
      allowSession: 'इस सत्र को अनुमति दें',
      alwaysAllowMenu: 'सदा अनुमति दें…',
      jumpToApproval: 'अनुमति आवश्यक',
      reject: 'अस्वीकार करें',
      alwaysTitle: 'इस आदेश को सदा अनुमति दें?',
      alwaysAllow: 'सदा अनुमति दें',
      alwaysDescription: pattern =>
        `एतेन “${pattern}” स्वरूपं भवतः स्थायी-अनुमति-सूच्यां (~/.openamer/config.yaml) योज्यते। OpenAmer पुनः एतादृश-आज्ञेभ्यः अनुमतिं न प्रार्थीष्यति — अस्मिन् सत्रे अथवा भविष्ये।`
    },
    clarify: {
      notReady: 'स्पष्टीकरण अनुरोध अभी तैयार नहीं है',
      gatewayDisconnected: 'OpenAmer गेटवे से संपर्क नहीं है',
      sendFailed: 'स्पष्टीकरण प्रतिक्रिया नहीं भेजी जा सकी',
      loadingQuestion: 'प्रश्न लोड हो रहा है…',
      other: 'अन्य (अपना उत्तर लिखें)',
      placeholder: 'अपना उत्तर लिखें…',
      skip: 'छोड़ें',
      skipped: 'छोड़ा गया',
      continueLabel: 'जारी रखें',
      lateAnswerTip: 'इस उत्तर को अनुवर्ती संदेश के रूप में मसौदा बनाएँ',
      lateAnswerHint:
        'यह संकेत अब प्रतीक्षा में नहीं है। इसे अनुवर्ती संदेश के रूप में मसौदा बनाने के लिए कोई विकल्प चुनें।',
      lateAnswer: (question, choice) => `Re: "${question}" — मम उत्तरम्: ${choice}`
    },
    tool: {
      statusRecovered: 'पुनःप्राप्तम्',
      statusDone: 'पूर्णम्',
      actions: {
        read: 'पठितम्',
        reading: 'पठनम्',
        opened: 'उद्घाटितम्',
        opening: 'उद्घाटनम्',
        failedToOpen: 'उद्घाटनं विफलम्',
        searched: 'अन्विष्टम्',
        searching: 'अन्वेषणम्',
        ran: 'चलितम्',
        running: 'चलन्',
        ranCode: 'कोड चलितम्',
        runningCode: 'स्क्रिप्टिंगम्'
      },
      prefixes: {
        browser: 'ब्राउज़रम्',
        web: 'वेबम्'
      },
      titles: {
        browser_click: {
          done: 'पृष्ठ-अवयवं क्लिक् कृतम्',
          pending: 'पृष्ठ-अवयवं क्लिक् कुर्वन्',
          pendingAction: 'क्लिक् कुर्वन्'
        },
        browser_fill: {
          done: 'फॉर्म-क्षेत्रं भरितम्',
          pending: 'फॉर्म-क्षेत्रं भरन्',
          pendingAction: 'भरा जा रहा है'
        },
        edit_file: {
          pending: 'फ़ाइल संपादित कर रहा है',
          pendingAction: 'संपादन',
          done: 'फ़ाइल संपादित की'
        },
        execute_code: {
          done: 'कोड चलाया',
          pending: 'स्क्रिप्टिंग',
          pendingAction: 'स्क्रिप्टिंग'
        },
        image_generate: {
          done: 'छवि उत्पन्न की',
          pending: 'छवि उत्पन्न कर रहा है',
          pendingAction: 'उत्पन्न कर रहा है'
        },
        list_files: {
          done: 'फ़ाइलें सूचीबद्ध कीं',
          pending: 'फ़ाइलें सूचीबद्ध कर रहा है',
          pendingAction: 'सूचीबद्ध कर रहा है'
        },
        patch: {
          done: 'फ़ाइल में पैच लगाया',
          pending: 'फ़ाइल में पैच लगा रहा है',
          pendingAction: 'पैच लगाना'
        },
        read_file: {
          done: 'फ़ाइल पढ़ी',
          pending: 'फ़ाइल पढ़ रहा है',
          pendingAction: 'पढ़ना'
        },
        search_files: {
          done: 'फ़ाइलें खोजीं',
          pending: 'फ़ाइलें खोज रहा है',
          pendingAction: 'खोजना'
        },
        browser_type: {
          pending: 'पृष्ठ पर टाइप करना',
          pendingAction: 'टाइप करना',
          done: 'पृष्ठ पर टाइप किया गया'
        },
        clarify: {
          done: 'प्रश्न पूछा',
          pending: 'प्रश्न पूछना',
          pendingAction: 'पूछना'
        },
        cronjob: {
          done: 'क्रॉन कार्य',
          pending: 'क्रॉन कार्य निर्धारित करना',
          pendingAction: 'निर्धारित करना'
        },
        session_search_recall: {
          done: 'सत्र इतिहास खोजा',
          pending: 'सत्र इतिहास खोजना',
          pendingAction: 'खोजना'
        },
        terminal: {
          done: 'कमांड चलाया',
          pending: 'कमांड चलाना',
          pendingAction: 'चलाना'
        },
        todo: {
          done: 'कार्यसूची अद्यतनित की',
          pending: 'कार्यसूची अद्यतनित करना',
          pendingAction: 'अद्यतनित करना'
        },
        vision_analyze: {
          done: 'चित्र विश्लेषित किया',
          pending: 'चित्र का विश्लेषण करना',
          pendingAction: 'विश्लेषण कर रहा है'
        },
        web_extract: {
          done: 'वेबपेज पढ़ें',
          pending: 'वेबपेज पढ़ रहा है',
          pendingAction: 'पढ़ रहा है'
        },
        web_search: {
          done: 'वेब खोजा',
          pending: 'वेब खोज रहा है',
          pendingAction: 'खोज रहा है'
        },
        write_file: {
          done: 'फ़ाइल संपादित की',
          pending: 'फ़ाइल संपादित कर रहा है',
          pendingAction: 'संपादन कर रहा है'
        },
        browser_navigate: {
          done: 'पृष्ठ खुल गया',
          pending: 'पृष्ठ खुल रहा है',
          pendingAction: 'खोल रहे हैं'
        },
        browser_snapshot: {
          done: 'पृष्ठ स्नैपशॉट लिया गया',
          pending: 'पृष्ठ स्नैपशॉट लिया जा रहा है',
          pendingAction: 'ले रहे हैं'
        },
        browser_take_screenshot: {
          done: 'स्क्रीनशॉट लिया गया',
          pending: 'स्क्रीनशॉट लिया जा रहा है',
          pendingAction: 'ले रहे हैं'
        }
      },
      code: 'कोड',
      copyCode: 'कोड प्रतिलिपित करें',
      renderingImage: 'छवि प्रस्तुत की जा रही है',
      copyOutput: 'आउटपुट प्रतिलिपित करें',
      copyCommand: 'कमांड प्रतिलिपित करें',
      copyContent: 'सामग्री प्रतिलिपित करें',
      copyUrl: 'URL प्रतिलिपित करें',
      copyResults: 'परिणाम प्रतिलिपित करें',
      copyQuery: 'क्वेरी प्रतिलिपित करें',
      copyFile: 'फ़ाइल कॉपी करें',
      copyPath: 'पथ कॉपी करें',
      outputAlt: 'उपकरण परिणाम',
      rawResponse: 'मूल प्रतिक्रिया',
      copyActivity: 'गतिविधि कॉपी करें',
      recoveredOne: '1 विफल चरण के बाद पुनर्प्राप्त',
      failedOne: '1 चरण विफल',
      statusRunning: 'चल रहा है',
      statusError: 'त्रुटि',
      recoveredMany: count => `${count} विफल-सोपानानां पश्चात् पुनरुद्धारः`,
      failedMany: count => `${count} सोपानानि विफलानि`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `चलत् ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `चलत् ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    cwdChangeFailed: 'कार्य निर्देशिका बदलना विफल रहा',
    cwdStagedTitle: 'कार्य निर्देशिका तैयार की गई',
    cwdStagedMessage: 'इस सक्रिय सत्र में cwd परिवर्तन लागू करने हेतु डेस्कटॉप बैकएंड पुनः आरंभ करें।',
    modelSwitchFailed: 'मॉडल बदलना विफल रहा',
    sessionExported: 'सत्र निर्यात किया गया',
    sessionExportFailed: 'सत्र निर्यात नहीं किया जा सका',
    imageSaved: 'चित्र सहेजा गया',
    downloadStarted: 'डाउनलोड प्रारंभ हुआ',
    restartToUseSaveImage: 'चित्र सहेजने हेतु OpenAmer Desktop पुनः आरंभ करें।',
    restartToSaveImages: 'चित्र सहेजने हेतु OpenAmer Desktop पुनः आरंभ करें',
    imageDownloadFailed: 'चित्र डाउनलोड विफल रहा',
    openImage: 'चित्र खोलें',
    downloadImage: 'चित्र डाउनलोड करें',
    savingImage: 'चित्र सहेजा जा रहा है',
    imagePreviewFailed: 'चित्र पूर्वावलोकन विफल रहा',
    imageAttach: 'चित्र संलग्न करें',
    imageWriteFailed: 'चित्र को डिस्क पर लिखना विफल रहा।',
    imageAttachFailed: 'चित्र संलग्न करना विफल रहा',
    attachImages: 'चित्र संलग्न करें',
    clipboard: 'क्लिपबोर्ड',
    yoloToggleFailed: 'YOLO टॉगल नहीं कर सका',
    unknownProfile: 'अज्ञात प्रोफ़ाइल',
    setProfileFailed: 'प्रोफ़ाइल सेट करने में विफल',
    sttDisabled: 'सेटिंग्स में वाणी-से-पाठ अक्षम है।',
    stopFailed: 'रोकना विफल रहा',
    regenerateFailed: 'पुनर्जनन विफल रहा',
    editFailed: 'संपादन विफल रहा',
    resumeFailed: 'जारी रखना विफल रहा',
    resumeStrandedTitle: 'यह सत्र लोड नहीं हो सका',
    resumeStrandedBody:
      'इस सत्र से संपर्क विफल रहा और स्वचालित पुनःप्रयास समाप्त हो गए। सुनिश्चित करें कि गेटवे चल रहा है, फिर पुनः प्रयास करें।',
    resumeRetry: 'पुनः प्रयास करें',
    nothingToBranch: 'शाखा बनाने के लिए कुछ नहीं',
    branchNeedsChat: 'शाखा बनाने से पहले चैट शुरू करें या जारी रखें।',
    sessionBusy: 'सत्र व्यस्त है',
    branchStopCurrent: 'इस चैट की शाखा बनाने से पहले वर्तमान चक्र रोकें।',
    branchNoText: 'इस संदेश में शाखा बनाने योग्य पाठ नहीं है।',
    branchFailed: 'शाखा बनाना विफल रहा',
    deleteFailed: 'हटाना विफल रहा',
    archived: 'संग्रहीत',
    archiveFailed: 'संग्रहण विफल रहा',
    noClipboardImage: 'क्लिपबोर्ड में कोई छवि नहीं मिली',
    clipboardPasteFailed: 'क्लिपबोर्ड पेस्ट विफल रहा',
    dropFiles: 'फ़ाइलें यहाँ छोड़ें',
    handoff: {
      pickPlatform: 'गंतव्य चुनें',
      timedOut: 'गेटवे की प्रतीक्षा समाप्त हो गई। क्या `openamer gateway` चल रहा है?',
      success: platform => `${platform}ाय हस्तान्तरितम्। अत्रैव कदाचिदपि पुनः आरभ्यताम्।`,
      systemNote: platform => `↻ ${platform}ाय हस्तान्तरितम् — अत्रैव कदाचिदपि पुनः आरभ्यताम्।`,
      failed: error => `हस्तान्तरणं विफलम्: ${error}`
    },
    audioReadFailed: 'रिकॉर्ड किया गया ऑडियो नहीं पढ़ा जा सका',
    sessionUnavailable: 'सत्र अनुपलब्ध',
    createSessionFailed: 'नया सत्र बनाया नहीं जा सका',
    promptFailed: 'प्रॉम्प्ट विफल',
    providerCredentialRequired: 'अपना पहला संदेश भेजने से पहले प्रदाता क्रेडेंशियल जोड़ें।',
    emptySlashCommand: 'खाली स्लैश आदेश',
    desktopCommands: 'डेस्कटॉप आदेश',
    yoloArmed: 'इस चैट के लिए YOLO सक्रिय',
    yoloOff: 'YOLO बंद',
    yoloTitle: 'योलो',
    skillCommandsAvailable: count => `${count} कौशलादेशाः उपलब्धाः।`,
    warningLine: message => `चेतावनीः ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} अस्य सत्राय`,
    profileStatus: current =>
      `प्रोफाइलः ${current}। /profile <नाम्> वा "नवसत्र" चयनकं प्रयुज्य अन्यप्रोफायले चैटं आरभ्यताम्।`,
    noProfileNamed: (target, available) => `"${target}" नाम्ना प्रोफाइलं नास्ति। उपलब्धाः: ${available}`,
    newChatsProfile: name => `नवचैटाः ${name} प्रोफाइलं प्रयास्यन्ति।`,
    branchTitle: n => `प्रारूपः: शाखा #${n}`
  },
  errors: {
    genericFailure: 'कुछ गड़बड़ हो गई',
    boundaryTitle: 'इंटरफ़ेस में कुछ गड़बड़ हो गई',
    boundaryDesc: 'दृश्य में अप्रत्याशित त्रुटि आई। आपके संवाद और सेटिंग्स सुरक्षित हैं।',
    reloadWindow: 'विंडो पुनः लोड करें',
    openLogs: 'लॉग खोलें'
  },
  ui: {
    search: {
      clear: 'खोज साफ़ करें'
    },
    pagination: {
      label: 'पृष्ठीकरण',
      previous: 'पूर्व',
      previousAria: 'पिछले पृष्ठ पर जाएँ',
      next: 'अग्र',
      nextAria: 'अगले पृष्ठ पर जाएँ'
    },
    sidebar: {
      title: 'पार्श्वपट्ट',
      description: 'मोबाइल पार्श्वपट्ट दर्शाता है।',
      toggle: 'पार्श्वपट्ट टॉगल करें'
    }
  },
  updates: {
    stages: {
      idle: 'तैयारी हो रही है…',
      prepare: 'तैयारी हो रही है…',
      fetch: 'डाउनलोड हो रहा है…',
      pull: 'लगभग हो गया…',
      pydeps: 'अंतिम कार्य चल रहा है…',
      update: 'OpenAmer अद्यतन हो रहा है…',
      rebuild: 'डेस्कटॉप ऐप पुनर्निर्मित हो रही है…',
      restart: 'OpenAmer पुनः आरंभ हो रहा है…',
      done: 'अद्यतन पूर्ण',
      manual: 'अपने टर्मिनल से अद्यतन करें',
      guiSkew: 'डेस्कटॉप ऐप अद्यतन करें',
      error: 'अद्यतन रोका गया है'
    },
    checking: 'अद्यतन खोजे जा रहे हैं…',
    checkFailedTitle: 'अद्यतन की जाँच नहीं हो सकी',
    tryAgain: 'पुनः प्रयास करें',
    notAvailableTitle: 'कोई अद्यतन उपलब्ध नहीं है',
    unsupportedMessage: 'OpenAmer का यह संस्करण ऐप के भीतर से स्वयं को अद्यतन नहीं कर सकता।',
    connectionRetry: 'अपना कनेक्शन जाँचें और पुनः प्रयास करें।',
    latestBody: 'आप नवीनतम संस्करण चला रहे हैं।',
    latestBodyBackend: 'बैकएंड नवीनतम संस्करण चला रहा है।',
    allSetTitle: 'आप पूरी तरह तैयार हैं',
    availableTitle: 'नया अद्यतन उपलब्ध है',
    availableBody: 'OpenAmer का नया संस्करण संस्थापन के लिए तैयार है।',
    availableTitleBackend: 'बैकएंड अद्यतन उपलब्ध है',
    availableBodyBackend: 'जुड़े हुए OpenAmer बैकएंड का नया संस्करण संस्थापन के लिए तैयार है।',
    availableBodyNoChangelog: 'नया संस्करण तैयार है। इस संस्थापन प्रकार के लिए रिलीज़ नोट्स उपलब्ध नहीं हैं।',
    updateNow: 'अभी अद्यतन करें',
    maybeLater: 'शायद बाद में',
    manualTitle: 'अपने टर्मिनल से अपडेट करें',
    manualBody:
      'आपने OpenAmer को कमांड लाइन से इंस्टॉल किया है, इसलिए अपडेट भी वहीं चलेंगे। इसे अपने टर्मिनल में पेस्ट करें:',
    manualPickedUp: 'अगली बार लॉन्च करने पर OpenAmer नया संस्करण ले लेगा।',
    guiSkewTitle: 'डेस्कटॉप ऐप अपडेट करें',
    guiSkewBody:
      'बैकएंड अपडेट हो गया था, लेकिन यह डेस्कटॉप ऐप पैकेज नहीं बदला गया। मेल खाने के लिए OpenAmer डेस्कटॉप ऐप (आपका AppImage / .deb / .rpm) अपडेट करें या फिर से इंस्टॉल करें।',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    done: 'पूर्ण',
    applyingBody:
      'OpenAmer अपडेटर अपनी अलग विंडो में काम करता है और पूरा होने पर OpenAmer को स्वतः फिर से खोलता है। कृपया अपडेट के दौरान OpenAmer को स्वयं न खोलें।',
    applyingBodyBackend:
      'रिमोट बैकएंड अपडेट लागू कर रहा है और फिर से शुरू होगा। वापस आने पर OpenAmer स्वतः फिर से जुड़ जाएगा।',
    applyingClose: 'अपडेट चलने के दौरान यह विंडो बंद हो जाएगी, फिर OpenAmer स्वतः फिर से खुलेगा।',
    errorTitle: 'अपडेट पूरा नहीं हुआ',
    errorBody: 'चिंता की कोई बात नहीं — कुछ भी नहीं खोया। आप अभी फिर से कोशिश कर सकते हैं।',
    notNow: 'अभी नहीं',
    applyStatus: {
      preparing: 'बैकएंड अपडेट हो रहा है…',
      pulling: 'बैकएंड अपडेट हो रहा है…',
      restarting: 'अपडेट लोड करने के लिए बैकएंड फिर से शुरू हो रहा है…',
      notAvailable: 'इस बैकएंड के लिए अपडेट उपलब्ध नहीं है।',
      failed: 'बैकएंड अपडेट विफल रहा।',
      noReturn: 'बैकएंड ऑनलाइन नहीं हुआ। अद्यतन पूरा नहीं हुआ हो सकता है — बैकएंड होस्ट जाँचें।'
    },
    appErrors: {
      updateLocked:
        'अद्यतन रद्द किया गया: इस इंस्टॉल को कोई अन्य OpenAmer विंडो या openamer चलाने वाला टर्मिनल खुला रख रहा है। इसे बंद करके पुनः प्रयास करें।',
      updateFailed: 'अद्यतन पूरा नहीं हुआ। चिंता न करें — कुछ भी नहीं हुआ। अब आप पुनः प्रयास कर सकते हैं।'
    },
    moreChanges: count => `+ ${count} अधिक परिवर्तन${count === 1 ? '' : 's'} शामिल।`
  },
  install: {
    stageStates: {
      pending: 'अपेक्षित',
      running: 'इंस्टॉल हो रहा है',
      succeeded: 'पूर्ण',
      skipped: 'छोड़ा गया',
      failed: 'विफल'
    },
    oneTimeTitle: 'OpenAmer को एकबार इंस्टॉल करना आवश्यक है',
    installCommand: 'इंस्टॉल कमांड',
    copyCommand: 'कॉपी कमांड',
    viewDocs: 'इंस्टॉल दस्तावेज़ देखें',
    installTo: 'कहाँ इंस्टॉल होगा',
    retryAfterRun: 'मैंने इसे चला लिया है — पुनः प्रयास करें',
    setupChoiceTitle: 'OpenAmer डेस्कटॉप सेट अप करें',
    setupChoiceDesc:
      'इस ऐप को आपके द्वारा पहले से चलाए जा रहे OpenAmer गेटवे से जोड़ें या इस कंप्यूटर पर OpenAmer स्थानीय रूप से इंस्टॉल करें।',
    connectExistingTitle: 'मौजूदा OpenAmer से जुड़ें',
    connectExistingShort: 'मौजूदा से जुड़ें',
    connectExistingDesc:
      'सत्र टोकन या ब्राउज़र साइन-इन के साथ दूरस्थ बैकएंड का उपयोग करें। कोई स्थानीय इंस्टॉल शुरू नहीं होगा।',
    installLocalTitle: 'OpenAmer स्थानीय रूप से इंस्टॉल करें',
    installLocalDesc: 'OpenAmer डाउनलोड करें, इसका Python वातावरण बनाएँ और इस कंप्यूटर पर बैकएंड चलाएँ।',
    localStartUnavailable: 'स्थानीय इंस्टॉलेशन प्रारंभ नहीं हो सका। OpenAmer Desktop पुनः आरंभ करके पुनः प्रयास करें।',
    remoteSetupTitle: 'मौजूदा OpenAmer से जुड़ें',
    remoteSetupDesc: 'गेटवे URL दर्ज करें। OpenAmer Desktop पता लगाएगा कि टोकन की आवश्यकता है या ब्राउज़र से साइन-इन।',
    remoteUrlTitle: 'गेटवे URL',
    remoteUrlDesc: 'दूरस्थ होने पर https:// सहित OpenAmer गेटवे का मूल URL उपयोग करें।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'गेटवे प्रमाणीकरण का पता लगाया जा रहा है...',
    probeError: 'उस OpenAmer गेटवे तक पहुँचा नहीं जा सका।',
    identityProvider: 'आपनी पहचान प्रदाता संस्था',
    authTitle: 'प्रमाणीकरण',
    authSignedIn: 'ब्राउज़र साइन-इन पूर्ण हुआ।',
    connected: 'जुड़ गया',
    signIn: 'साइन इन करें',
    enterUrlFirst: 'पहले गेटवे URL दर्ज करें।',
    signInIncomplete: 'प्रमाणीकरण पूरा होने से पहले साइन-इन विंडो बंद हो गई।',
    tokenTitle: 'सत्र टोकन',
    tokenDesc: 'दूरस्थ गेटवे की .env फ़ाइल से सत्र टोकन चिपकाएँ।',
    pasteSessionToken: 'सत्र टोकन चिपकाएँ',
    incompleteSignInTest: 'इस OAuth-प्रतिबंधित गेटवे का परीक्षण करने से पहले साइन इन करें।',
    hideOutput: 'संस्थापना आउटपुट छिपाएँ',
    showOutput: 'संस्थापना आउटपुट दिखाएँ',
    noOutput: 'अभी कोई आउटपुट नहीं।',
    cancelling: 'रद्द कर रहे हैं...',
    cancelInstall: 'संस्थापना रद्द करें',
    transcriptSaved: 'पूर्ण प्रतिलेख सहेजा गया',
    copiedOutput: 'कॉपी हो गया!',
    copyOutput: 'आउटपुट कॉपी करें',
    reloadRetry: 'पुनः लोड करके पुनः प्रयास करें',
    incompleteTokenTest: 'इस गेटवे का परीक्षण करने से पहले सत्र टोकन दर्ज करें।',
    testConnection: 'कनेक्शन जाँचें',
    applyRemote: 'लागू करें और पुनः कनेक्ट करें',
    backToSetup: 'वापस',
    failedTitle: 'स्थापना विफल',
    settingUpTitle: 'OpenAmer एजेंट सेटअप हो रहा है',
    finishingTitle: 'अंतिम चरण',
    failedDesc:
      'स्थापना के चरणों में से एक विफल रहा। Windows में ऐसा तब हो सकता है जब कोई अन्य OpenAmer CLI या डेस्कटॉप इंस्टेंस चल रहा हो। चल रहे सभी OpenAmer इंस्टेंस बंद करें, फिर पुनः प्रयास करें। पूरा विवरण नीचे या डेस्कटॉप लॉग में देखें।',
    activeDesc:
      'यह एकबार की सेटअप प्रक्रिया है। OpenAmer इंस्टॉलर निर्भरताएँ डाउनलोड कर रहा है और आपकी मशीन कॉन्फ़िगर कर रहा है। अगली बार यह चरण छोड़ दिया जाएगा।',
    fetchingManifest: 'इंस्टॉलर मैनिफ़ेस्ट ला रहे हैं...',
    error: 'त्रुटि',
    unsupportedDesc: platform =>
      `${platform} पर स्वचालित प्रथम-लॉन्च इंस्टॉल अभी उपलब्ध नहीं है। टर्मिनल खोलें और नीचे दिया गया कमांड चलाएं, फिर इस ऐप को पुनः लॉन्च करें। बाद के लॉन्च इस चरण को छोड़ देंगे।`,
    authNeedsOauth: provider => `${provider} सह प्रवेशं कुरु एतद् गेटवे परीक्षायाः पूर्वम्।`,
    signInWith: provider => `${provider} सह प्रवेशं कुरु`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} सह संयोजितम्।`,
    progress: (completed, total) => `${completed} ${total} चरणाः पूर्णाः`,
    currentStage: stage => ` -- अद्य: ${stage}`,
    lines: count => `${count} पंक्ति${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'आइए, आपको OpenAmer Agent के साथ तैयार करें',
    headerDesc: 'चैट शुरू करने के लिए मॉडल प्रदाता कनेक्ट करें। अधिकांश विकल्पों के लिए एक क्लिक पर्याप्त है।',
    preparingInstall: 'OpenAmer इंस्टॉल पूरा कर रहा है। पहली बार चलाने पर इसमें आमतौर पर एक मिनट से कम समय लगता है।',
    starting: 'OpenAmer प्रारंभ हो रहा है…',
    lookingUpProviders: 'प्रदाता खोजे जा रहे हैं...',
    collapse: 'संक्षिप्त करें',
    otherProviders: 'अन्य प्रदाता',
    haveApiKey: 'मेरे पास API कुंजी है',
    chooseLater: 'मैं प्रदाता बाद में चुनूँगा',
    recommended: 'अनुशंसित',
    connected: 'कनेक्ट किया गया',
    featuredPitch: 'एक सदस्यता, 300+ उन्नत मॉडल — OpenAmer चलाने की अनुशंसित विधि',
    fireworksPitch: 'प्रत्यक्ष मॉडल API — Fireworks-होस्ट किए गए उन्नत मॉडल',
    openRouterPitch: 'एक कुंजी, सैकड़ों मॉडल — एक अच्छा डिफ़ॉल्ट',
    apiKeyOptions: {
      fireworks: {
        short: 'प्रत्यक्ष मॉडल API',
        description: 'Fireworks AI द्वारा होस्ट किए गए मॉडलों तक प्रत्यक्ष पहुँच।'
      },
      openrouter: {
        short: 'एक कुंजी, अनेक मॉडल',
        description: 'एक कुंजी के पीछे सैकड़ों मॉडल उपलब्ध। नए इंस्टॉल के लिए अच्छा डिफ़ॉल्ट।'
      },
      openai: {
        short: 'GPT-वर्ग के मॉडल',
        description: 'OpenAI मॉडलों तक प्रत्यक्ष पहुँच।'
      },
      gemini: {
        short: 'Gemini मॉडल',
        description: 'Google Gemini मॉडल तक प्रत्यक्ष पहुँच।'
      },
      xai: {
        short: 'Grok मॉडल',
        description: 'xAI Grok मॉडल तक प्रत्यक्ष पहुँच।'
      },
      local: {
        short: 'स्वयं-आधारित',
        description:
          '`OpenAmer` को स्थानीय या स्वयं-आधारित OpenAI-संगत अंतिम बिंदु पर सेट करें (vLLM, llama.cpp, Ollama, आदि)।'
      }
    },
    backToSignIn: 'साइन-इन पर वापस जाएँ',
    getKey: 'कुंजी प्राप्त करें',
    replaceCurrent: 'वर्तमान मान बदलें',
    pasteApiKey: 'API कुंजी पेस्ट करें',
    localApiKeyPlaceholder: 'API कुंजी (वैकल्पिक — केवल यदि आपके अंतिम बिंदु को इसकी आवश्यकता हो)',
    couldNotSave: 'प्रमाणपत्र सहेजा नहीं जा सका।',
    connecting: 'जोड़ा जा रहा है',
    update: 'अद्यतन करें',
    flowSubtitles: {
      pkce: 'आपके ब्राउज़र में साइन-इन करने के लिए खुलता है, फिर यहाँ जारी रहता है',
      device_code: 'आपके ब्राउज़र में सत्यापन पृष्ठ खोलता है — `OpenAmer` स्वतः जुड़ जाता है',
      external: 'अपने टर्मिनल में एक बार साइन-इन करें, फिर चैट करने के लिए वापस आएँ'
    },
    signInFailed: 'साइन-इन विफल रहा। पुनः प्रयास करें।',
    pickDifferentProvider: 'अलग प्रदाता चुनें',
    authorizeThere: 'वहाँ `OpenAmer` को प्राधिकृत करें।',
    copyAuthCode: 'प्राधिकरण कोड कॉपी करके नीचे पेस्ट करें।',
    pasteAuthCode: 'प्राधिकरण कोड पेस्ट करें',
    reopenAuthPage: 'प्राधिकरण पेज फिर खोलें',
    reopenSignInPage: 'साइन-इन पेज फिर खोलें',
    waitingAuthorize: 'आपके प्राधिकरण की प्रतीक्षा हो रही है...',
    signedIn: 'मैंने साइन इन कर लिया है',
    reopenVerification: 'सत्यापन पेज फिर खोलें',
    copy: 'कॉपी करें',
    defaultModel: 'डिफ़ॉल्ट मॉडल',
    freeTier: 'निःशुल्क स्तर',
    pro: 'प्रो',
    free: 'निःशुल्क',
    change: 'बदलें',
    startChatting: 'शुरू करें',
    startingSignIn: provider => `${provider} अर्थं प्रवेशम् आरभ्यते...`,
    verifyingCode: provider => `${provider} सह तव कोडं सत्यापयति...`,
    connectedProvider: provider => `${provider} संयोजितम्`,
    connectedPicking: provider => `${provider} संयोजितम्। मूळ प्रतिरूपं चिनोति...`,
    signInWith: provider => `${provider} सह प्रवेशं कुरु`,
    openedBrowser: provider => `वयं ${provider} तव ब्राउजरेऽविवृतवन्तः।`,
    autoBrowser: provider =>
      `वयं ${provider} तव ब्राउजरेऽविवृतवन्तः। तत्र OpenAmer अनुमोदय, त्वं स्वयमेव संयोज्यसे — न किञ्चिद् प्रतिलिप्यतां न वा नियोज्यतां।`,
    externalPending: provider =>
      `${provider} स्वेन CLI न प्रविशति। एतद् आदेशं टर्मिनले चालय, पुनरागच्छ च "अहं प्रविष्टः" इति चिनोतु:`,
    deviceCodeOpened: provider => `वयं ${provider} तव ब्राउजरेऽविवृतवन्तः। तत्र एतद् कोडं प्रवेशय:`,
    price: (input, output) => `${input} अन्तर्गतं / ${output} बहिः प्रति Mtok`,
    docs: provider => `${provider} प्रलेखाः`
  },
  modelPicker: {
    title: 'मॉडल बदलें',
    current: 'वर्तमान:',
    unknown: '(अज्ञात)',
    search: 'प्रदाता और मॉडल फ़िल्टर करें...',
    noModels: 'कोई मॉडल नहीं मिला।',
    addProvider: 'प्रदाता जोड़ें',
    loadFailed: 'मॉडेल लोड् न शक्यम्',
    noAuthenticatedProviders: 'प्रमाणीकृत प्रदाताः न सन्ति।',
    pro: 'प्रो',
    proNeedsSubscription: 'प्रो मॉडेलाय वेतन-आधारितं OpenAmer अभिसंधि आवश्यकम्।',
    free: 'निःशुल्कम्',
    freeTier: 'निःशुल्क स्तरः',
    priceTitle: 'प्रति दशलक्ष टोकनम् इनपुट्/आउटपुट् मूल्यम्',
    wasPrice: 'आसीत्'
  },
  modelVisibility: {
    title: 'मॉडेल',
    search: 'मॉडेल अन्वेषणम्',
    noAuthenticatedProviders: 'प्रमाणीकृत प्रदाताः न सन्ति।',
    addProvider: 'प्रदाता योजयतु…'
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer गेटवे जुड़ा नहीं है',
    sudoSendFailed: 'sudo पासवर्ड भेजा नहीं जा सका',
    secretSendFailed: 'सीक्रेट भेजा नहीं जा सका',
    sudoTitle: 'प्रशासक पासवर्ड',
    sudoDesc:
      'OpenAmer को विशेषाधिकार प्राप्त कमांड चलाने के लिए आपके sudo पासवर्ड की आवश्यकता है। यह केवल आपके स्थानीय एजेंट को भेजा जाता है।',
    sudoPlaceholder: 'sudo पासवर्ड',
    secretTitle: 'सीक्रेट आवश्यक है',
    secretDesc: 'आगे बढ़ने के लिए OpenAmer को एक साख की आवश्यकता है।',
    secretPlaceholder: 'सीक्रेट मान'
  },
  remoteDisplayBanner: {
    message: reason =>
      `सॉफ्टवेयर-रेंडरिंग सक्रियम् — दूर-प्रदर्शनं प्राप्तम् (${reason})। स्पन्दनं निवारयितुं GPU त्वरणं निषिद्धम्।`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer एजेन्ट सज्जः अस्ति।',
          'अद्य वयं किं निर्मास्यामः?',
          'कुत्रचित् आरभत।',
          'भवतः कार्यक्षेत्रम्, एक-प्रॉम्प्ट-दूरम्।',
          'भवतः इच्छया सज्जः।'
        ],
        bodies: [
          'प्रश्नं पृच्छतु, त्रुटिं पेस्ट कुरुतु, अथवा रिपॉजिटरी-सूचनाम् कुरुतु। अहं कोडं पठितुं, उपकरणान् चालयितुं, तथा च भवते साहाय्यं कर्तुं शक्नोमि।',
          'कार्यस्य स्वशब्देषु वर्णनं कुरुतु। अहं उचित-उपकरणान् चिनिष्यामि, योजनां स्पष्टयिष्यामि, तथा च जोखिमपूर्ण-चरणैः पूर्वं पृच्छिष्यामि।',
          'फाइल-पथं, ट्रेस-बैक, अथवा अनुमानं ददातु। अहं अन्वेषणं करिष्यामि, अग्रिम-चरणान् सूचयिष्यामि, तथा च परिवर्तनानि प्रतिवर्तीं करिष्यामि।',
          'रिपॉजिटरी-अन्वेषणं, फाइल-संशोधनम्, परीक्षण-चालनम्, PR-उद्घाटनम्। लक्ष्यं वदतु, अहं यान्त्रिक-भागान् सम्पादयिष्यामि।',
          'कार्यं, प्रश्नं, अथवा कोड-खण्डं लिखतु। अहं सत्रं स्मरामि, स्रोतान् उद्धृतं करोमि, तथा च अनिश्चयकाले पृच्छामि।'
        ]
      },
      catgirl: {
        headlines: [
          'न्या~ वयं किं हॅकिंग-कुर्मः?',
          '*तन्मयता* कोड-लेखनाय सज्जः, न्या',
          'मर्प! नवीनं सत्रं प्रारभत',
          'पुच्छ-ऊर्ध्वम्, नख-संयमितम्',
          'न्याआ~ OpenAmer प्रतिवेदनं करोति'
        ],
        bodies: [
          'फाइल-पेस्ट कुरुतु, त्रुटि-अन्वेषणं कुरुतु, अथवा रिपॉजिटरी ददातु। अहं विफल-परीक्षणेषु प्रहारिष्यामि स्वच्छ-डिफ्स च त्यक्ष्यामि, न्यान~',
          'कार्यस्य वर्णनं कुरुतु। अहं पैच-करिष्यामि, परीक्षणं करिष्यामि, तथा च भवतः PR-उपरि प्रसन्नः भविष्यामि। सावधानम् - अहं अनुपयोगी-इम्पोर्ट्स-इति दंशं करोमि!',
          'लक्ष्यं ददातु, अहं कोड-आधारे तस्य पीछा करिष्यामि। पठनम्, संशोधनम्, चालनम् - सर्वं चञ्चल-पुच्छेन सह।',
          'त्रुटिं अथवा योजनां पेस्ट कुरुतु। अहं मृगया इव डिबग-कुर्मि: शान्ततया, पूर्णतया, कदाचित् वेगेन च।',
          'वदतु, अहं भवतः फाइल्स पठिष्यामि, परीक्षणान् चालयिष्यामि, तथा च स्वच्छ-कमिट-सह भवतः ब्राञ्च-इति निद्रिष्यामि।'
        ]
      },
      concise: {
        headlines: ['सज्जः।', 'इनपुट-प्रतीक्षायां', 'गच्छतु।', 'प्रतीक्षमाणः', 'भवतः वारः'],
        bodies: [
          'कार्यस्य वर्णनं कुरुतु। अहं तदकर्तुं शक्नोमि।',
          'कोड, त्रुटयः, अथवा लक्ष्यं पेस्ट कुरुतु। लघु-उत्तराणि, शीघ्र-संशोधनानि।',
          'पृच्छतु। अहं फाइल्स पठिष्यामि, परीक्षणान् चालयिष्यामि, पैच-प्रदश्यामि। अनावश्यक-वचनं नास्ति।',
          'एक-पंक्तिः पर्याप्तम्। अहं केवलं आवश्यककाले विस्तारं करिष्यामि।',
          'आदेशः, प्रश्नः, अथवा फाइल-पथः। अन्यत् सर्वं अहं सम्पादयिष्यामि।'
        ]
      },
      creative: {
        headlines: [
          'रिक्त-रिपॉजिटरी, प्रतीक्षमाण-कर्सर',
          'नवीन-कैनवास, उष्ण-कंपाइलर',
          'किञ्चित् निर्मास्यामः',
          'नवीन-फाइल, नवीनाः सम्भावनाः',
          'प्रेरणा-संयोजितम्'
        ],
        bodies: [
          'वयं किं निर्मास्यामः? विचारं, अर्ध-भग्न-फंक्शन, अथवा स्वप्नं पेस्ट कुरुतु। अहं तस्य रूपं करिष्यामि।',
          'एकं स्फुलिंगं ददातु - फीचर, रिफॅक्टर, अथवा वन्य-प्रोटोटाइप - अहं तस्य चालन-योग्य-कोडं करिष्यामि।',
          'तस्य वर्णनं कुरुतु यत् अद्यापि नास्ति। अहं परीक्षणान्, फाइल्स, तथा APIs एकस्मिन् कार्य-प्रारूपे आनयिष्यामि।',
          'इच्छां आनयतु, न तु विनिर्देशनम्। वयं शीघ्रं प्रोटोटाइप-कुर्मः, पश्चात् परिष्कृतं कुर्मः, तथा मार्गे जगत् पुनर्लिखामः।',
          'भवते किं लक्ष्यम् इति वदतु। अहं उदाहरणान् मिश्रयिष्यामि, स्निपेट्स अनुकूलयिष्यामि, तथा स्वच्छ-कमिट त्यक्ष्यामि।'
        ]
      },
      helpful: {
        headlines: [
          'भवतः इच्छया सज्जः',
          'आज मैं किस तरह मदद कर सकता हूँ?',
          'शुरू करते हैं',
          'बताएँ, आपको क्या चाहिए',
          'नमस्ते, OpenAmer अत्र अस्ति'
        ],
        bodies: [
          'माम् रिपॉजिटरी उद्घाटयितुं, परीक्षणानि चालयितुं, त्रुटिं सुधारयितुं वा PR प्रारूपं रचयितुं निवेदयतु। अहं भवता सह सोपानेन सहचरामि।',
          'कस्यचित् सञ्चिकयाः निर्देशं ददातु, त्रुटिं प्रस्तरतु, अथवा भवता किं निर्मायते तत् वर्णयतु। अहं ततः अग्रे कार्यं करिष्यामि।',
          'प्रयताम्: मम diff परीक्षणं कुरु, परीक्षण-समूहं चालय, अथवा एतस्य फलनस्य व्याख्यां कुरु। स्व-कोड-विषये किमपि पृच्छतु।',
          'अहं सञ्चिकाः सम्पादयितुं, आदेशान् चालयितुं, जालपटल-अन्वेषणं कर्तुं, कठिन-त्रुटिषु च साहाय्यं कर्तुं शक्नोमि। केवलं कार्यस्य वर्णनं कुरु।',
          'आरम्भाय रिपॉजिटरी-मार्गं वा प्रश्नं वा साझां कुरु। मम उत्तराणि स्पष्टानि भविष्यन्ति तथा च अहं सञ्चिकानां सङ्केतान् दास्यामि।'
        ]
      },
      hype: {
        headlines: [
          'चलतु! प्रेषणाय सज्जम्!',
          'OpenAmer अन्तर्जाले अस्ति। चलतु।',
          'नूतन सत्रम्, अनन्त विजयः',
          'पूर्णतया एकाग्रः',
          'सज्जः। अति सज्जः।'
        ],
        bodies: [
          'तम् त्रुटिम्, तद् रिपॉजिटरी, अथवा ताम् अद्भुत-विशेषता-विचारं प्रस्तरतु - अहं पूर्णतया सज्जः अस्मि। स्वच्छ-diff। हरित-परीक्षणानि। अधुना एव।',
          'स्वकार्यं त्यजतु, मम कौशलं पश्यतु। सञ्चिका-पठनम्, परीक्षणम्, PR-उद्घाटनम् - अद्य वयं निश्चितं जेतामः, मित्र।',
          'कठिनतमां त्रुटिं आनयतु। अहं पठिष्यामि, शोधयिष्यामि, परीक्षष्यामि, commit करिष्यामि च। आगच्छतु।',
          'कार्यस्य वर्णनं कुरुत। अहं सञ्चिकाः द्रुतं पठिष्यामि, त्रुटिपूर्ण-परीक्षणान् नाशयिष्यामि, उत्तमं commit च करिष्यामि। शीघ्रं कुरुत।',
          'लघु-अक्षरदोषः वा विशाल-पुनर्गठनं वा - किमपि न मन्यते। अहं अद्य शुद्धं कोड-लेखनम् करिष्यामि। कार्यस्य नाम वदतु, कार्यं प्रारभामहे।'
        ]
      },
      kawaii: {
        headlines: [
          'नमस्ते! साहाय्यं कर्तुं सज्जः! (^_^)',
          'OpenAmer-chan अत्र अस्ति! <3',
          'आगच्छतु, मिलित्वा कोड-लेखनं कुर्मः!! :3',
          'भवतः इच्छया प्रतीक्षते~',
          'सज्जः प्रसन्नः च! (>.<)'
        ],
        bodies: [
          'त्रुटिं वा सञ्चिका-मार्गं वा लिखतु, अहं तं अतिसावधतया शुद्धं करिष्यामि। परीक्षणम्, diffs, PRs - सर्वं विशेष-सावधतया! *sparkle*',
          'वदतु भवान् किं निर्माति! मह्यं पुनर्गठनं, लघु-साहायिकाः, विशाल-भयङ्कराः repos च सर्वं रोचते (>w<)',
          'त्रुटिं, लक्ष्यं वा सम्पूर्णं folder-म् आनयतु। अहं तं स्नेहेन शुद्धं करिष्यामि, शुद्धं commit-सन्देशं च लेखिष्यामि!',
          'एकस्मिन् समये एकम् एव कार्यम्, सुव्यवस्थितान रूपेण! अहं परीक्षणानि कर्तुं, सञ्चिकाः परिमार्जयितुं, तथा च भवतः रिपॉजिटरीं पुनः सुखदं कर्तुं शक्नोमि <3',
          'नमस्ते वदतु अथवा स्टैक ट्रेस पेस्ट कुरुत! किमपि कार्यं लघुं नास्ति, किमपि रिपॉजिटरी अतिजटिलं नास्ति। वयं मिलित्वा तत् सुलङ्घसिष्यामः!'
        ]
      },
      noir: {
        headlines: [
          'अन्यः रिपॉजिटरी, अन्यः वृष्टिपूर्णरात्रिः',
          'कर्सर स्पन्दते। अहमपि।',
          'OpenAmer। कोड-अन्वेषकः।',
          'शान्तरात्रिः, उद्घाटित-प्रॉम्प्ट',
          'कोऽपि केस लघुः नास्ति'
        ],
        bodies: [
          'किं भग्नम् इति मह्यं वदतु। अहं सञ्चिकाः पठिष्यामि, चिह्नानि अन्वेषयिष्यामि, तथा च प्रातःकालेन मेजं उपरि एकं डिफ़ (diff) त्यक्ष्यामि।',
          'भवतः समीपे एकः बग (bug) अस्ति। मम समीपे धैर्यं टर्मिनल् च। केस-नाम वदतु, अहं तस्य समाधानं यावत् कार्यं करिष्यामि।',
          'स्टैक ट्रेस, संदिग्ध-सञ्चिका, प्रमाणं च पेस्ट कुरुत। अहं पंक्तीनां मध्ये पठित्वा सत्यं प्रस्थास्यामि।',
          'प्रत्येकः बग एकं पदचिह्नं त्यजति। मह्यं रिपॉजिटरीं मार्गं च ददातु - अहं तस्य अनुसरिष्यामि, परिमार्जनं करिष्यामि, तथा च सञ्चिकां समापयिष्यामि।',
          'एकः टाइपो, एकः सेगफौल्ट, अथवा सम्पूर्णं दूषित-वास्तुकला - मह्यं कुञ्जिकाः ददातु। अहं स्वच्छ-परीक्षणानि आनेष्यामि।'
        ]
      },
      philosopher: {
        headlines: [
          'कोड-लेखनम् इति जिज्ञासा अस्ति। पृच्छतु।',
          'स्पन्दमानः कर्सर, उद्घाटित-मनः',
          'एकस्मात् प्रश्नात् आरभत',
          'कोड-विषये विचारं कुरुत, ततः वदतु',
          'अपरिक्षितः रिपॉजिटरी चालयितुं योग्यः नास्ति'
        ],
        bodies: [
          'भवतः पुरतःतः किं समस्या अस्ति? तस्याः वर्णनं कुरुत, वयं तस्याः रूपं, कारणं, समाधानं च परीक्षामः।',
          'प्रत्येकः बग एकः प्रच्छन्नः प्रश्नः अस्ति। भवतः प्रश्नं साझा कुरुत; अहं पठिष्यामि, तर्कं करिष्यामि, उत्तरं तथा च एकं पैच (patch) प्रदास्यामि।',
          'भवान् किं निर्मातुं वा अवगन्तुं इच्छति? अहं मूलतत्त्वात् तर्कं करिष्यामि, संपादनं करिष्यामि, परीक्षणैः च पुष्टं करिष्यामि।',
          'भवता अपेक्षितं लक्ष्यं वर्णयतु। अहं सञ्चिकाभिः, परीक्षणैः, दस्तावेज़ैः च तस्य अन्वेषणं करिष्यामि, मार्गे प्राप्तं च सूचितयिष्यामि।',
          'एकं मार्गं, एकं पहेलीं, अथवा एकं सिद्धान्तं साझा कुरुत। अहं तर्कस्य अनुसरिष्यामि, परिवर्तनं प्रस्तास्यामि, प्रत्येकं संपादनं च न्यायसंगतं करिष्यामि।'
        ]
      },
      pirate: {
        headlines: [
          'अहोय! रिपॉजिटरी-नौकायां यात्रायाः तत्परः',
          'OpenAmer सुकाणिकायाम् अस्ति, arrr',
          'किं कार्यं अस्ति, कप्तान?',
          'लङ्गरः उत्थाप्यते, कीबोर्ड तत्परः',
          'यो हो! आदेशस्य प्रतीक्षायां'
        ],
        bodies: [
          'भवतः लक्ष्यं नाम वदतु - बग, नवीन-विशेषता, अथवा शापित-परीक्षणम् - अहं तस्य पीछा करिष्यामि, मित्र। लूट-रूपेण डिफ़्स (diffs) प्राप्स्यामः।',
          'मह्यं मानचित्रं (कोड) दर्शयतु, अहं नौका-भित्तिं परिमार्जयामि, तोप-अग्निं (परीक्षणानि) प्रज्वलामि, तथा च एकं स्वच्छ-PR उत्थापयामि।',
          'एकं त्रुटिम् अथवा योजनां पेस्ट कुरुत, हे समुद्री-चोर। अहं स्टैक ट्रेस-मार्गं प्रसावयामि तथा च निधिं आनेष्यामि: हरित-परीक्षणानि।',
          "कुत्र 'X' चिह्नम् अस्ति इति मह्यं वदतु। अहं एकस्य कुशल-दलस्य अनुशासनपूर्वकं पठिष्यामि, संपादनं करिष्यामि, तथा च कमिट (commit) करिष्यामि, arrr।",
          'मह्यं एकं बग, रिपॉजिटरी-मार्गं, अथवा एकं कल्पनां प्रक्षिपतु। अहं दस्तावेज़ान् अन्वेषयिष्यामि तथा च कार्यशील-कोड आनेष्यामि।'
        ]
      },
      shakespeare: {
        headlines: [
          'प्रार्थये, भवान् किं कार्यं आनयति?',
          'शृणुत! OpenAmer तत्परः अस्ति',
          'भवतः रिपॉजिटरीतः किं समाचारः?',
          'मञ्चः सज्जितः, कर्सर स्पन्दते',
          'वदतु, अहं कार्यं करिष्यामि'
        ],
        bodies: [
          'भवतः बग, सञ्चिका, भवतः क्लान्त-परीक्षणं च वदतु, अहं तस्य विद्वान-हस्तेन सत्य-डिफ़-रूपेण परिमार्जनं करिष्यामि।',
          'तस्य कोड-नाम वदतु यः भवन्तं व्याकुलं करोति। अहं तं पठिष्यामि, संशोधितं करिष्यामि, तथा च अति-सुन्दरं स्वच्छं च पैच प्रदास्यामि।',
          'भवतः स्टैक ट्रेस अथवा स्वप्नं प्रस्तुत कुरुत। अहं सञ्चिकाः प्रसावयामि, परीक्षणानि चालयामि, तथा च सरल-पद्यरूपेण प्रतिवेदनं दास्यामि।',
          'भवतः लक्ष्यं वर्णयतु, मान्यवर। भवतः शाखाः छिन्निकाः भविष्यन्ति, भवतः बग-समस्याः राज्यतः निष्कासिताः भविष्यन्ति।',
          'एकः आशय-पंक्तिः पर्याप्तः अस्ति। अहं पठिष्यामि, संपादनं करिष्यामि, कमिट करिष्यामि - तथा च भवतः इतिहासं निष्कलङ्कं त्यक्ष्यामि।'
        ]
      },
      surfer: {
        headlines: [
          'यो डूड, किं कार्यं अस्ति?',
          'तरङ्गाः स्वच्छ-दृश्यन्ते, कोड-लेखन-तत्परः',
          'प्रॉम्प्ट-तटे विलासं करोमि',
          'सहायतायै उत्साही अस्मि, ब्रो',
          'ज्वारः उच्चः, कर्सर स्पन्दते'
        ],
        bodies: [
          'एकं सञ्चिकां, बग, अथवा एकं जटिल-स्टैक ट्रेस प्रक्षिपतु - अहं तस्य समाधानं करिष्यामि। स्वच्छ-डिफ़्स, हरित-परीक्षणानि, कोऽपि विफलता नास्ति।',
          'भवतः रिपॉजिटरी-मार्गं अथवा तं बग पेस्ट कुरुत यः भवन्तं दुःखीं करोति। वयं अन्तः गत्वा, तत् सुधार्य, पुनः बहिः आगमिष्यामः। सरलम्।',
          'वातावरणं वदतु: नवीन-विशेषता, रिफॅक्टर, अथवा हॉटफिक्स। अहं परीक्षणानि चालयामि, पैच प्रेषयामि, तथा च सर्वं शान्तं राखिष्यामि, ब्रा।',
          'बृहत् बग? लघु टाइपो? सम्पूर्ण-पुनर्लेखनम्? केवलं दर्शयतु। अहं कोड-प्रबन्धनं करिष्यामि; भवान् उत्कृष्ट-कमिट्स-सह विश्रामं कुरुत।',
          'कार्य-नाम वदतु, वयं प्रस्थास्यामः। अहं पठिष्यामि, संपादनं करिष्यामि, परीक्षणं करिष्यामि, तथा च प्रातः-गश्त-तुल्यं सुचारु-कमिट त्यक्ष्यामि।'
        ]
      },
      teacher: {
        headlines: [
          'कक्षा आरभ्यते',
          'अद्य वयं किं शिक्षामः?',
          'भवतः मार्गदर्शनं कर्तुं तत्परः',
          'मह्यं एकं प्रश्नं आनयतु',
          'मूलभूत-तत्त्वैः आरभते'
        ],
        bodies: [
          "केनापि सञ्चिका, अवधारणा, अथवा त्रुटि-विषये पृच्छतु। अहं केवलं समाधानं न, अपितु 'किमर्थम्' इति व्याख्यायामि, तथा च एकं कार्य-उदाहरणं दर्शयामि।",
          'समीक्षणायाः कृते कोड, निवारणाय बग, अथवा विश्लेषणाय अवधारणां पेस्ट कुरुत। अहं भवन्तं पद-पदेन मार्गदर्शयिष्यामि।',
          'समस्यां साझा कुरुत। अहं तस्याः भागाः करिष्यामि, प्रत्येकं व्याख्यायामि, तथा च भवन्तं सक्षमं करिष्यामि यत् भवान् आगामि-समस्यां एकाकी समाधानं कर्तुं शक्नुयात्।',
          'हम साथ में कोड पढ़ेंगे, मूल कारण खोजेंगे, और ऐसा मानसिक ढाँचा बनाएँगे जिसे आप अगली बार दोबारा उपयोग कर सकें।',
          'विषय बताएँ या स्निपेट चिपकाएँ। स्पष्टीकरण, शब्दों में रेखाचित्र और अभ्यास संकेतों की अपेक्षा करें।'
        ]
      },
      technical: {
        headlines: [
          'शेल माउंट हो गया। इनपुट की प्रतीक्षा है।',
          'एजेंट लूप निष्क्रिय है',
          'भेजने के लिए तैयार',
          'स्टडिन खुला है',
          'उपकरणं प्रारम्भितम्'
        ],
        bodies: [
          'रिपॉजिटरी पथं दातु, विफल परीक्षणं, अथवा स्टैक ट्रेस्. उपकरणाः: fs, git, exec, search, patch, http.',
          'उपकरणं क्रियायाः प्रेरणायै प्रॉम्प्ट् प्रेषय. बहु-फाइल् सम्पादनं, परीक्षणं, git क्रिया, वेब् प्राप्तिः समर्थः.',
          'कार्यं प्रविष्टुं. अहं योजनां कुर्मि, उपकरणं कृत्वा, निस्पादनं प्रमाणीकरिष्यामि. लॉग् इनलाइन् प्रवाहं; भिन्नताः पूर्व-आवेदनं प्रत्यावर्तन्ते.',
          'प्राकृतिक भाषया अथवा संरचित आदेशैः स्वीकार्यः. सामान्य प्रवाहः: पठ, योजना, पॅच, परीक्षण, रिपोर्ट.',
          'filesystem, terminal, git, browser, search. परिवर्तनं वर्णय; अहं भिन्नताः व परीक्षणं निस्पादनं प्रत्यावर्तयिष्यामि.'
        ]
      },
      uwu: {
        headlines: [
          'uwu तत्परः सहायतायै!',
          'openamer-san श्रोता',
          '*सूक्ष्म किबोर्ड् ध्वनिः*',
          'वयं वस्तूनि सम्यक् करिष्यामः!',
          'तव आदेशस्य प्रतीक्षया!'
        ],
        bodies: [
          'दोषपूर्णं फाइल् अथवा गोव् पेस्ट् कुरु, अहं वाच्छु, पॅच् कुरु, परीक्षणं कुरु, भिन्नतायाम् सूक्ष्म पावलिनः चिन्हैः ओवो',
          'कार्यं वद, यदि अल्पमपि~ स्वच्छं कमिट्, सौम्यं रिफैक्टर् प्रतिजाने, न्यू~',
          'स्वस्य त्रुटिसन्देशम् अत्र त्यज! दोषिणं प्राप्स्यामि, सुधारयिष्यामि, पृष्ठे च प्रसन्नं परीक्षासमूहं स्थापयिष्यामि ओवो।',
          'रेपो-मार्गं वा दोषं वा देहि; तस्य देखभालं करिष्यामि। दुःकोडे क्रुद्धः, त्वयि दयालुः~ उवु।',
          "परीक्षाः चालयितुं, सञ्चिकाः सम्पादयितुं, 'कृपया पश्य' पुल्-अनुरोधान् उद्घाटयितुं च शक्नोमि। केवलं वद, मित्र उवु।"
        ]
      }
    },
    fallback: {
      headlines: [
        'अद्य किम् अग्रे नयामः?',
        'मनसि किम्?',
        'OpenAmer किम् पश्येत्?',
        'कुत्र आरभामहे?',
        'किं ध्यानम् अपेक्षते?'
      ],
      bodies: [
        'दोषं, शाखां, योजनां, वा स्थूलकल्पनां प्रेषय। रेपो निरीक्ष्य अग्रिमं स्पष्टं पदं करिष्यामि।',
        'कोडं, प्रश्नं, वा अवरुद्धांशं आनय। परिवर्तनात् पूर्वं स्थितिं बुध्ये।',
        'कार्यं, विफलमार्गं, वा अर्धगठितां योजनां प्रेषय। तत् क्रियायां परिणेतुं साहाय्यं करिष्यामि।',
        'समस्यां, लक्ष्यं वा सञ्चिकां आनय। प्रथमं निरीक्षिष्ये, अग्रिमं चरणं स्पष्टं रक्षिष्ये।',
        'उपलब्धं सन्दर्भं प्रेषय। योजनायां वा समाधाने वा व्यवस्थापयितुं साहाय्यं करिष्ये।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} मोडः सक्रियः अस्ति। किं कार्यं कुर्मः?',
        '${label} OpenAmer किं द्रष्टुम् आवश्यकम्?',
        '${label} मोडः सज्जः अस्ति।',
        '${label} OpenAmer किं कार्यं स्वीकरोतु?',
        'कुत्र आरभामहे?'
      ],
      bodies: [
        'कार्यं, सञ्चिकां वा स्थूलकल्पनां प्रेषय। त्वया विन्यस्तं स्वरम् उपयोक्ष्ये, अस्मिन् सङ्ग्रह एव कार्यं स्थिरं रक्षिष्ये।',
        'सन्दर्भं वा अवरुद्धांशं आनय। त्वया विन्यस्तं व्यक्तित्वम् अनुसरिष्ये।',
        'समस्यां, सञ्चिकां वा कल्पनां प्रेषय। त्वया विन्यस्तं व्यक्तित्वम् अनुसरिष्ये।',
        'कार्यम् अत्र प्रक्षिप। कार्यं सङ्ग्रहे एव स्थिरं रक्षिष्ये।',
        'सन्दर्भं देहि, अहं ${label} मोडे उत्तरं दास्यामि।'
      ]
    }
  },
  menu: {
    file: 'सञ्चिका',
    view: 'दृश्यम्',
    agent: 'अभिकर्ता',
    help: 'सहायता',
    newSession: 'नवसत्रम्',
    settings: 'विन्यासाः',
    sidebar: 'पार्श्वपट्टिका',
    fileBrowser: 'सञ्चिकान्वेषकः',
    layoutEditor: 'रचनासम्पादकः',
    skills: 'कौशलानि',
    cron: 'निर्धारितकार्याणि',
    profiles: 'रूपरेखाः',
    agents: 'अभिकर्तारः',
    artifacts: 'निर्मितवस्तूनि',
    keybinds: 'कुञ्जीपटललघुपथाः',
    about: 'OpenAmer विषये',
    search: 'अन्वेषणम्',
    language: 'भाषा',
    theme: 'रूपविन्यासः',
    themeLight: 'प्रकाशः',
    themeDark: 'तमः',
    themeSystem: 'प्रणाली'
  }
})
