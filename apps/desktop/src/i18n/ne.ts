import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ne — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ne = defineLocale({
  common: {
    apply: 'लागू गर्नुहोस्',
    back: 'पछाडि',
    save: 'सुरक्षित गर्नुहोस्',
    saving: 'सुरक्षित गर्दै…',
    cancel: 'रद्द गर्नुहोस्',
    change: 'परिवर्तन गर्नुहोस्',
    choose: 'छान्नुहोस्',
    clear: 'खाली गर्नुहोस्',
    close: 'बन्द गर्नुहोस्',
    collapse: 'संकुचित गर्नुहोस्',
    confirm: 'पुष्टि गर्नुहोस्',
    connect: 'जडान गर्नुहोस्',
    connecting: 'जडान हुँदै',
    continue: 'जारी राख्नुहोस्',
    copied: 'प्रतिलिपि गरियो',
    copy: 'प्रतिलिपि गर्नुहोस्',
    copyFailed: 'प्रतिलिपि असफल भयो',
    delete: 'मेट्नुहोस्',
    docs: 'कागजातहरू',
    done: 'सम्पन्न',
    error: 'त्रुटि',
    expand: 'विस्तार गर्नुहोस्',
    failed: 'असफल',
    formatJson: 'JSON ढाँचा मिलाउनुहोस्',
    free: 'निःशुल्क',
    loading: 'लोड हुँदैछ…',
    notSet: 'सेट गरिएको छैन',
    refresh: 'रिफ्रेस गर्नुहोस्',
    remove: 'हटाउनुहोस्',
    replace: 'प्रतिस्थापन गर्नुहोस्',
    retry: 'पुनः प्रयास गर्नुहोस्',
    run: 'चलाउनुहोस्',
    send: 'पठाउनुहोस्',
    set: 'सेट गर्नुहोस्',
    skip: 'छोड्नुहोस्',
    update: 'अद्यावधिक गर्नुहोस्',
    on: 'अन',
    off: 'अफ',
    tryHint: term => `“${term}” प्रयास गर्नुहोस्`
  },
  fileMenu: {
    revealFinder: 'Finder मा देखाउनुहोस्',
    revealExplorer: 'File Explorer मा देखाउनुहोस्',
    revealFileManager: 'समावेश गर्ने फोल्डर खोल्नुहोस्',
    revealInSidebar: 'फाइलट्रीमा देखाउनुहोस्',
    copyPath: 'पथ प्रतिलिपि गर्नुहोस्',
    copyRelativePath: 'सापेक्ष पथ प्रतिलिपि गर्नुहोस्',
    rename: 'नाम परिवर्तन…',
    delete: 'मेट्नुहोस्',
    renameTitle: 'नाम परिवर्तन',
    renameLabel: 'नयाँ नाम',
    deleteBody: 'यसलाई ट्र्यासमा सारिनेछ — तपाईं त्यहाँबाट पुनःस्थापना गर्न सक्नुहुन्छ।',
    pathCopied: 'पथ प्रतिलिपि गरियो',
    deleteTitle: name => `${name} मेटाउनुहुन्छ?`
  },
  boot: {
    ready: 'OpenAmer Desktop तयार छ',
    steps: {
      connectingGateway: 'प्रत्यक्ष डेस्कटप गेटवेमा जोडिँदै',
      loadingSettings: 'OpenAmer सेटिङ्हरू लोड गरिँदै',
      loadingSessions: 'हालका सत्रहरू लोड गरिँदै',
      startingDesktopConnection: 'डेस्कटप जडान सुरु गरिँदै',
      startingOpenAmerDesktop: 'OpenAmer Desktop सुरु गरिँदै…'
    },
    errors: {
      backgroundExited: 'OpenAmer पृष्ठभूमि प्रक्रिया समाप्त भयो।',
      backgroundExitedDuringStartup: 'सुरुवातको क्रममा OpenAmer पृष्ठभूमि प्रक्रिया समाप्त भयो।',
      backendStopped: 'ब्याकएन्ड रोकियो',
      desktopBootFailed: 'डेस्कटप बुट असफल भयो',
      gatewayConnectionLost: 'गेटवेसँग जडान गुम्यो',
      gatewaySignInRequired: 'गेटवे साइन-इन आवश्यक छ',
      ipcBridgeUnavailable: 'डेस्कटप IPC ब्रिज उपलब्ध छैन।'
    },
    failure: {
      title: 'OpenAmer सुरु हुन सकेन',
      description:
        'पृष्ठभूमि गेटवे सुरु भएन। तलका पुनर्स्थापना चरणहरूमध्ये एक प्रयास गर्नुहोस्। यहाँ केहीले पनि तपाईंका च्याट वा सेटिङहरू मेट्दैन।',
      remoteTitle: 'रिमोट गेटवे साइन-इन आवश्यक छ',
      remoteDescription:
        'तपाईंको रिमोट गेटवे सत्रको म्याद सकियो। पुनः जडान गर्न फेरि साइन इन गर्नुहोस्। यहाँ केहीले पनि तपाईंका च्याट वा सेटिङहरू मेट्दैन।',
      retry: 'पुनः प्रयास',
      repairInstall: 'इन्स्टल मर्मत',
      useLocalGateway: 'स्थानीय गेटवे प्रयोग गर्नुहोस्',
      gatewaySettings: 'गेटवे सेटिङहरू',
      back: 'पछाडि',
      openLogs: 'लगहरू खोल्नुहोस्',
      repairHint: 'मर्मतले इन्स्टलर पुनः चलाउँछ र नयाँ मेसिनमा केही मिनेट लाग्न सक्छ।',
      signOutAndSignIn: 'साइन आउट र साइन इन',
      remoteFailureHint: 'गेटवे सेटिङहरूमा गेटवे URL र साइन-इन जाँच्नुहोस्, वा स्थानीय गेटवेमा स्विच गर्नुहोस्।',
      hideRecentLogs: 'हालैका लगहरू लुकाउनुहोस्',
      showRecentLogs: 'हालैका लगहरू देखाउनुहोस्',
      signedInTitle: 'साइन इन भयो',
      signedInMessage: 'रिमोट गेटवेमा पुनः जडान हुँदैछ…',
      signInIncompleteTitle: 'साइन-इन अपूर्ण',
      signInIncompleteMessage: 'प्रमाणीकरण सकिनुअघि लगइन विन्डो बन्द भयो।',
      signInFailed: 'साइन-इन असफल भयो',
      signInToRemoteGateway: 'रिमोट गेटवेमा साइन इन गर्नुहोस्',
      identityProvider: 'तपाईंको पहिचान प्रदायक',
      remoteSignInHint: signInLabel =>
        `सेभ गरिएको रिमोट ब्राउजर सत्रबाट साइन आउट गर्दछ, त्यसपछि ${signInLabel} खोल्छ। बन्डल्ड बैकएन्डमा स्विच गर्न स्थानीय गेटवे प्रयोग गर्नुहोस्।`,
      signInWithProvider: provider => `${provider} संग साइन इन गर्नुहोस्`
    },
    desktopBootFailedWithMessage: message => `डेस्कटप बुट असफल: ${message}`
  },
  notifications: {
    region: 'सूचनाहरू',
    hide: 'लुकाउनुहोस्',
    show: 'देखाउनुहोस्',
    clearAll: 'सबै खाली गर्नुहोस्',
    dismiss: 'सूचना खारेज गर्नुहोस्',
    details: 'विवरण',
    copyDetail: 'विवरण प्रतिलिपि गर्नुहोस्',
    copyDetailFailed: 'सूचना विवरण प्रतिलिपि गर्न सकिएन',
    backendOutOfDateTitle: 'ब्याकइन्ड पुरानो छ',
    backendOutOfDateMessage:
      'तपाईंको OpenAmer ब्याकइन्ड यो डेस्कटप बिल्डभन्दा पुरानो छ र राम्रोसँग काम नगर्न सक्छ। मिलाउन अपडेट गर्नुहोस्।',
    installMethodUnsupportedTitle: 'असमर्थित स्थापना विधि',
    updateOpenAmer: 'OpenAmer अपडेट गर्नुहोस्',
    updateReadyTitle: 'अपडेट तयार छ',
    seeWhatsNew: 'नयाँ के छ हेर्नुहोस्',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT लाई ELEVENLABS_API_KEY चाहिन्छ।',
      elevenLabsRejectedKey: 'ElevenLabs ले API key अस्वीकार गर्यो (401)।',
      gatewayAuthFailed: 'Gateway प्रमाणीकरण असफल भयो — तपाईंको API_SERVER_KEY जाँच्नुहोस्।',
      methodNotAllowed:
        'डेस्कटप ब्याकइन्डले त्यो अनुरोध अस्वीकार गर्यो (405 Method Not Allowed)। OpenAmer Desktop पुनः सुरु गर्न प्रयास गर्नुहोस्।',
      microphonePermission: 'माइक्रोफोन अनुमति अस्वीकार भयो।',
      openaiRejectedApiKey: 'OpenAI ले API key अस्वीकार गर्यो।',
      openaiTtsNeedsKey: 'OpenAI TTS लाई VOICE_TOOLS_OPENAI_KEY वा OPENAI_API_KEY चाहिन्छ।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ले API की अस्वीकार गर्यो (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: 'भ्वाइस मोड प्रयोग गर्न speech-to-text कन्फिगर गर्नुहोस्।',
      couldNotStartSession: 'भ्वाइस सत्र सुरु गर्न सकिएन',
      microphoneAccessDenied: 'माइक्रोफोन पहुँच अस्वीकृत।',
      microphoneConstraintsUnsupported: 'यो उपकरणले माइक्रोफोनका सीमाहरू समर्थन गर्दैन।',
      microphoneFailed: 'माइक्रोफोन असफल भयो',
      microphoneInUse: 'माइक्रोफोन पहिले नै अर्को अनुप्रयोगद्वारा प्रयोगमा छ।',
      microphonePermissionDenied: 'माइक्रोफोन अनुमति अस्वीकार भयो।',
      microphoneStartFailed: 'माइक्रोफोन रेकर्डिङ सुरु गर्न सकिएन।',
      microphoneUnsupported: 'यो रनटाइमले माइक्रोफोन रेकर्डिङ समर्थन गर्दैन।',
      noMicrophone: 'कुनै माइक्रोफोन फेला परेन।',
      noSpeechDetected: 'कुनै बोली पत्ता लागेन',
      playbackFailed: 'भ्वाइस प्लेब्याक असफल भयो',
      recordingFailed: 'भ्वाइस रेकर्डिङ असफल भयो',
      transcriptionFailed: 'भ्वाइस ट्रान्सक्रिप्शन असफल भयो',
      transcriptionUnavailable: 'भ्वाइस ट्रान्सक्रिप्शन अझै उपलब्ध छैन।',
      tryRecordingAgain: 'फेरि रेकर्ड गर्न प्रयास गर्नुहोस्।',
      unavailable: 'भ्वाइस उपलब्ध छैन'
    },
    native: {
      approvalTitle: 'स्वीकृति आवश्यक',
      approveAction: 'स्वीकृत गर्नुहोस्',
      rejectAction: 'अस्वीकार गर्नुहोस्',
      inputTitle: 'इनपुट आवश्यक',
      inputBody: 'OpenAmer तपाईंको प्रतिक्रियाको प्रतीक्षामा छ।',
      turnDoneTitle: 'OpenAmer सम्पन्न भयो',
      turnDoneBody: 'प्रतिक्रिया तयार छ।',
      turnErrorTitle: 'टर्न असफल भयो',
      backgroundDoneTitle: 'पृष्ठभूमि कार्य सम्पन्न भयो',
      backgroundFailedTitle: 'पृष्ठभूमि कार्य असफल भयो',
      creditsTitle: 'क्रेडिटहरू'
    },
    more: count => `${count} थप ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} नयाँ परिवर्तन${count === 1 ? '' : 's'} उपलब्ध छ।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer क्रेडिट सकियो',
    fallbackMessage: 'तपाईंको खातामा क्रेडिट सकियो। जारी राख्न क्रेडिट थप्नुहोस्।',
    openBilling: 'बिलिङ खोल्नुहोस्',
    addCredits: 'क्रेडिट थप्नुहोस्',
    dismiss: 'खारेज गर्नुहोस्',
    titleProvider: provider => `क्रेडिट समाप्त — ${provider}`
  },
  titlebar: {
    hideSidebar: 'साइडबार लुकाउनुहोस्',
    showSidebar: 'साइडबार देखाउनुहोस्',
    search: 'खोज्नुहोस्',
    searchTitle: 'सत्र, दृश्य र कार्यहरू खोज्नुहोस्',
    swapSidebarSides: 'साइडबार पक्षहरू बदल्नुहोस्',
    swapSidebarSidesTitle: 'सत्र र फाइल ब्राउजर पक्षहरू बदल्नुहोस्',
    hideRightSidebar: 'दायाँ साइडबार लुकाउनुहोस्',
    showRightSidebar: 'दायाँ साइडबार देखाउनुहोस्',
    muteHaptics: 'ह्याप्टिक्स म्युट गर्नुहोस्',
    unmuteHaptics: 'ह्याप्टिक्स अनम्युट गर्नुहोस्',
    openSettings: 'सेटिङ्हरू खोल्नुहोस्',
    openStarmap: 'मेमोरी ग्राफ खोल्नुहोस्',
    openKeybinds: 'किबोर्ड सर्टकटहरू',
    layoutEditor: 'लेआउट सम्पादक',
    layoutEditorTitle: 'लेआउट सम्पादक — âŒ˜-click ले लेआउट रिसेट गर्छ',
    minimize: 'सानो बनाउनुहोस्',
    maximize: 'ठूलो बनाउनुहोस्',
    closeWindow: 'बन्द गर्नुहोस्'
  },
  keybinds: {
    title: 'किबोर्ड सर्टकटहरू',
    search: 'सर्टकटहरू खोज्नुहोस्…',
    rebind: 'पुनः बाइन्ड गर्नुहोस्',
    reset: 'पूर्वनिर्धारितमा रिसेट गर्नुहोस्',
    resetAll: 'सबै रिसेट गर्नुहोस्',
    pressKey: 'कुनै कुञ्जी थिच्नुहोस्…',
    set: 'सेट',
    categories: {
      composer: 'कम्पोजर',
      profiles: 'प्रोफाइलहरू',
      session: 'सत्र',
      navigation: 'नेभिगेसन',
      view: 'दृश्य'
    },
    actions: {
      'keybinds.openPanel': 'किबोर्ड सर्टकटहरू खोल्नुहोस्',
      'nav.commandPalette': 'कमाण्ड प्यालेट खोल्नुहोस्',
      'nav.commandCenter': 'कमाण्ड सेन्टर खोल्नुहोस्',
      'nav.settings': 'सेटिङहरू खोल्नुहोस्',
      'nav.profiles': 'प्रोफाइलहरू खोल्नुहोस्',
      'nav.skills': 'सीपहरू खोल्नुहोस्',
      'nav.messaging': 'मेसेजिङ खोल्नुहोस्',
      'nav.artifacts': 'आर्टिफ्याक्टहरू खोल्नुहोस्',
      'nav.cron': 'तालिकाबद्ध कार्यहरू खोल्नुहोस्',
      'nav.agents': 'एजेन्टहरू खोल्नुहोस्',
      'session.new': 'नयाँ सत्र',
      'session.newTab': 'नयाँ सत्र ट्याब',
      'session.newWindow': 'नयाँ विन्डो',
      'session.next': 'अर्को सत्र',
      'session.prev': 'अघिल्लो सत्र',
      'session.slot.1': 'हालैको सत्र 1 मा स्विच गर्नुहोस्',
      'session.slot.2': 'हालैको सत्र 2 मा स्विच गर्नुहोस्',
      'session.slot.3': 'हालैको सत्र 3 मा स्विच गर्नुहोस्',
      'session.slot.4': 'हालैको सत्र 4 मा स्विच गर्नुहोस्',
      'session.slot.5': 'हालैको सत्र 5 मा स्विच गर्नुहोस्',
      'session.slot.6': 'हालैको सत्र 6 मा स्विच गर्नुहोस्',
      'session.slot.7': 'हालैको सत्र 7 मा स्विच गर्नुहोस्',
      'session.slot.8': 'हालैको सत्र 8 मा स्विच गर्नुहोस्',
      'session.slot.9': 'हालैको सत्र 9 मा स्विच गर्नुहोस्',
      'session.focusSearch': 'सत्रहरू खोज्नुहोस्',
      'session.togglePin': 'हालको सत्र पिन/अनपिन गर्नुहोस्',
      'workspace.newWorktree': 'नयाँ वर्कट्री',
      'composer.focus': 'कम्पोजरमा फोकस गर्नुहोस्',
      'composer.modelPicker': 'मोडेल चयनकर्ता खोल्नुहोस्',
      'composer.voice': 'आवाज वार्तालाप सुरु/रोक्नुहोस्',
      'view.toggleSidebar': 'सत्र साइडबार टगल गर्नुहोस्',
      'view.toggleRightSidebar': 'फाइल ब्राउजर टगल गर्नुहोस्',
      'view.toggleReview': 'समीक्षा पेन टगल गर्नुहोस्',
      'view.showFiles': 'फाइल ब्राउजर देखाउनुहोस्',
      'view.showTerminal': 'टर्मिनल टगल गर्नुहोस्',
      'view.newTerminal': 'नयाँ टर्मिनल',
      'view.nextTerminal': 'अर्को टर्मिनल',
      'view.prevTerminal': 'अघिल्लो टर्मिनल',
      'view.closeTerminal': 'टर्मिनल बन्द गर्नुहोस्',
      'view.terminalSelection': 'टर्मिनल चयन कम्पोजरमा पठाउनुहोस्',
      'view.closeTab': 'ट्याब बन्द गर्नुहोस्',
      'view.reopenTab': 'बन्द ट्याब फेरि खोल्नुहोस्',
      'view.flipPanes': 'साइडबारका पक्षहरू बदल्नुहोस्',
      'appearance.toggleMode': 'हल्का / गाढा टगल गर्नुहोस्',
      'profile.default': 'पूर्वनिर्धारित प्रोफाइलमा जानुहोस्',
      'profile.switch.1': 'प्रोफाइल 1 मा जानुहोस्',
      'profile.switch.2': 'प्रोफाइल 2 मा जानुहोस्',
      'profile.switch.3': 'प्रोफाइल 3 मा जानुहोस्',
      'profile.switch.4': 'प्रोफाइल 4 मा जानुहोस्',
      'profile.switch.5': 'प्रोफाइल 5 मा जानुहोस्',
      'profile.switch.6': 'प्रोफाइल 6 मा जानुहोस्',
      'profile.switch.7': 'प्रोफाइल 7 मा जानुहोस्',
      'profile.switch.8': 'प्रोफाइल 8 मा जानुहोस्',
      'profile.switch.9': 'प्रोफाइल 9 मा जानुहोस्',
      'profile.switch.10': 'प्रोफाइल 10 मा स्विच गर्नुहोस्',
      'profile.switch.11': 'प्रोफाइल 11 मा स्विच गर्नुहोस्',
      'profile.switch.12': 'प्रोफाइल 12 मा स्विच गर्नुहोस्',
      'profile.switch.13': 'प्रोफाइल 13 मा स्विच गर्नुहोस्',
      'profile.switch.14': 'प्रोफाइल 14 मा स्विच गर्नुहोस्',
      'profile.switch.15': 'प्रोफाइल 15 मा स्विच गर्नुहोस्',
      'profile.switch.16': 'प्रोफाइल 16 मा स्विच गर्नुहोस्',
      'profile.switch.17': 'प्रोफाइल 17 मा स्विच गर्नुहोस्',
      'profile.switch.18': 'प्रोफाइल 18 मा स्विच गर्नुहोस्',
      'profile.next': 'अर्को प्रोफाइल',
      'profile.prev': 'अघिल्लो प्रोफाइल',
      'profile.toggleAll': 'सबै प्रोफाइल दृश्य टगल गर्नुहोस्',
      'profile.create': 'प्रोफाइल बनाउनुहोस्',
      'composer.send': 'सन्देश पठाउनुहोस्',
      'composer.newline': 'नयाँ लाइन राख्नुहोस्',
      'composer.steer': 'चलिरहेको टर्नलाई निर्देशन दिनुहोस्',
      'composer.queue': 'सन्देश कतारमा राख्नुहोस्',
      'composer.sendQueued': 'अर्को कतारबद्ध टर्न पठाउनुहोस्',
      'composer.mention': 'फाइल, फोल्डर, URL सन्दर्भ गर्नुहोस्',
      'composer.slash': 'स्ल्याश कमाण्ड प्यालेट',
      'composer.help': 'द्रुत सहायता',
      'composer.history': 'पपओभर / इतिहास चक्र गर्नुहोस्',
      'composer.cancel': 'पपओभर बन्द गर्नुहोस् · रन रद्द गर्नुहोस्'
    },
    subtitle: open => `पुनर्बान्ड गर्न शॉर्टकट क्लिक गर्नुहोस् · ${open} यस प्यानल पुनः खोल्छ।`,
    conflictWith: label => `“${label}” मा पनि बान्ड गरिएको छ`
  },
  language: {
    label: 'भाषा',
    description: 'डेस्कटप इन्टरफेसको लागि भाषा छान्नुहोस्।',
    saving: 'भाषा बचत गर्दै…',
    saveError: 'भाषा अद्यावधिक असफल भयो',
    switchTo: 'भाषा परिवर्तन गर्नुहोस्',
    searchPlaceholder: 'भाषाहरू खोज्नुहोस्…',
    noResults: 'कुनै भाषा फेला परेन'
  },
  settings: {
    closeSettings: 'सेटिङहरू बन्द गर्नुहोस्',
    exportConfig: 'कन्फिग निर्यात गर्नुहोस्',
    importConfig: 'कन्फिग आयात गर्नुहोस्',
    resetToDefaults: 'पूर्वनिर्धारितमा रिसेट गर्नुहोस्',
    resetConfirm: 'सबै सेटिङहरू OpenAmer पूर्वनिर्धारितमा रिसेट गर्ने?',
    exportFailed: 'निर्यात असफल भयो',
    resetFailed: 'रिसेट असफल भयो',
    nav: {
      providers: 'प्रदायकहरू',
      providerAccounts: 'खाताहरू',
      providerApiKeys: 'API कुञ्जीहरू',
      providerCustomEndpoints: 'अनुकूलित अन्त्यबिन्दुहरू',
      gateway: 'गेटवे',
      apiKeys: 'उपकरण र कुञ्जीहरू',
      keybinds: 'किबोर्ड सर्टकटहरू',
      keysTools: 'उपकरणहरू',
      keysSettings: 'सेटिङहरू',
      archivedChats: 'अभिलेखित च्याटहरू',
      about: 'बारेमा',
      billing: 'बिलिङ',
      notifications: 'सूचनाहरू',
      plugins: 'प्लगइनहरू',
      mcp: 'MCP',
      groups: {
        chat: 'च्याट र जवाफ',
        connect: 'पहुँच र कुञ्जीहरू',
        behavior: 'व्यवहार',
        surface: 'इन्टरफेस',
        system: 'प्रणाली'
      },
      appearanceViews: {
        display: 'प्रदर्शन',
        language: 'भाषा',
        pet: 'सहचर',
        theme: 'थिम'
      },
      modelViews: {
        main: 'मुख्य मोडेल',
        fallback: 'फलब्याक मोडेलहरू',
        auxiliary: 'सहायक मोडेलहरू',
        subagents: 'उपएजेन्टहरू',
        moa: 'एजेन्टहरूको मिश्रण'
      }
    },
    plugins: {
      empty: 'अझै कुनै डेस्कटप प्लगइन स्थापना गरिएको छैन।',
      kinds: {
        bundled: 'बन्डल गरिएको',
        disk: 'डिस्कमा',
        runtime: 'रनटाइम'
      },
      title: 'डेस्कटप प्लगइनहरू',
      blurb:
        'यो एपमा लोड गरिएका UI विस्तारहरू — बिल्डसँग बन्डल गरिएका, वा desktop-plugins फोल्डरमा राखिएका (OpenAmer ले लेख्नेहरू सहित)। असक्षम गर्दा प्लगइन तुरुन्तै अनलोड हुन्छ र पुनःसुरुहरूमा पनि कायम रहन्छ।',
      openFolder: 'प्लगइन फोल्डर खोल्नुहोस्',
      rescan: 'पुनः स्क्यान गर्नुहोस्',
      reveal: 'फाइल म्यानेजरमा देखाउनुहोस्',
      enable: 'सक्षम गर्नुहोस्',
      disable: 'असक्षम गर्नुहोस्',
      failed: 'असफल भयो',
      count: n => `${n} इन्स्टल गरिएको`,
      manage: 'एजेन्ट प्लगइनहरू व्यवस्थापन गर्नुहोस्'
    },
    notifications: {
      title: 'सूचनाहरू',
      intro:
        'नेटिभ डेस्कटप सूचनाहरू, इन-एप टोस्टहरूबाट छुट्टै। यी यन्त्र-स्थानीय हुन् — प्रत्येक कम्प्युटरले आफ्नै सेटिङ राख्छ।',
      enableAll: 'सूचनाहरू सक्षम गर्नुहोस्',
      enableAllDesc: 'मास्टर स्विच। तलका सबै सूचना मौन गर्न यो बन्द गर्नुहोस्।',
      focusedHint: 'OpenAmer पृष्ठभूमिमा हुँदा मात्र पूर्णता अलर्टहरू ट्रिगर हुन्छन्।',
      kinds: {
        approval: {
          label: 'स्वीकृति आवश्यक',
          description: 'एउटा कमाण्ड तपाईंले स्वीकृत वा अस्वीकृत गर्न पर्खिरहेको छ।'
        },
        input: {
          label: 'इनपुट आवश्यक',
          description: 'OpenAmer ले प्रश्न सोधेको छ वा पासवर्ड वा गोप्य विवरण आवश्यक छ।'
        },
        turnDone: {
          label: 'प्रतिक्रिया तयार',
          description: 'OpenAmer पृष्ठभूमिमा हुँदा एउटा टर्न सकियो।'
        },
        turnError: {
          label: 'टर्न असफल भयो',
          description: 'एउटा टर्न त्रुटिसहित समाप्त भयो।'
        },
        backgroundDone: {
          label: 'पृष्ठभूमि कार्य सकियो',
          description: 'पृष्ठभूमिमा राखिएको टर्मिनल कमाण्ड पूरा भयो।'
        },
        credits: {
          label: 'क्रेडिट अलर्टहरू',
          description: 'क्रेडिट पहुँच रोकिएको वा पुनः बहाल भएको छ।'
        }
      },
      test: 'परीक्षण सूचना पठाउनुहोस्',
      testTitle: 'OpenAmer',
      testBody: 'सूचनाहरू काम गरिरहेका छन्।',
      testSent: 'परीक्षण पठाइयो। यदि केही देखिएन भने, तपाईंको OS सूचना अनुमतिहरू र फोकस/डु नट डिस्टर्ब जाँच्नुहोस्।',
      testUnsupported: 'यो प्रणालीले नेटिभ सूचनाहरूलाई समर्थन गर्दैन।',
      completionSoundTitle: 'समाप्ति ध्वनि',
      completionSoundDesc: 'एजेन्टको टर्न सकिएपछि बज्छ। प्रिसेट छान्नुहोस् र यहाँ पूर्वावलोकन गर्नुहोस्।',
      completionSoundPreview: 'पूर्वावलोकन'
    },
    sections: {
      model: 'मोडेल',
      chat: 'च्याट',
      appearance: 'देखावट',
      workspace: 'कार्यस्थान',
      safety: 'सुरक्षा',
      memory: 'स्मृति र सन्दर्भ',
      voice: 'आवाज',
      advanced: 'उन्नत'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop को बारेमा',
      config: 'सेटिङहरू खोज्नुहोस्...',
      gateway: 'गेटवे जडान...',
      keys: 'API कुञ्जीहरू खोज्नुहोस्...',
      mcp: 'MCP सर्भरहरू खोज्नुहोस्...',
      sessions: 'अभिलेखित सत्रहरू खोज्नुहोस्...'
    },
    modeOptions: {
      light: {
        label: 'हल्का',
        description: 'उज्याला डेस्कटप सतहहरू'
      },
      dark: {
        label: 'गाढा',
        description: 'कम चमक कार्यक्षेत्र'
      },
      system: {
        label: 'प्रणाली',
        description: 'OS देखावट पछ्याउनुहोस्'
      }
    },
    appearance: {
      title: 'देखावट',
      intro:
        'यी डेस्कटप-मात्र प्रदर्शन प्राथमिकताहरू हुन्। मोडले चमक नियन्त्रण गर्छ; थिमले एक्सेन्ट प्यालेट र च्याट सतह शैली नियन्त्रण गर्छ।',
      colorMode: 'रङ मोड',
      colorModeDesc: 'निश्चित मोड छान्नुहोस् वा OpenAmer लाई तपाईंको प्रणाली सेटिङ पछ्याउन दिनुहोस्।',
      toolViewTitle: 'टुल कल प्रदर्शन',
      toolViewDesc: 'उत्पादनले कच्चा टुल पेलोडहरू लुकाउँछ; प्राविधिकले पूरा इनपुट/आउटपुट देखाउँछ।',
      uiScaleTitle: 'UI स्केल',
      translucencyTitle: 'झ्याल पारदर्शिता',
      translucencyDesc: 'पूरै झ्यालबाट तपाईंको डेस्कटप देख्नुहोस्। macOS र Windows मा मात्र।',
      backdropTitle: 'च्याट पृष्ठभूमि',
      backdropDesc: 'कुराकानीको पछाडिको मधुरो मूर्ति चित्र।',
      pet: {
        intro:
          'एउटा एनिमेटेड petdex शुभंकर अपनाउनुहोस् जो एपमाथि तैरन्छ र OpenAmer ले गरिरहेको कुरामा प्रतिक्रिया दिन्छ — उपकरणहरू चल्दा दौडन्छ, सफलतामा उत्सव मनाउँछ, त्रुटिमा रिसाउँछ।',
        restartHint:
          'पेटहरूलाई छिटो रिस्टार्ट चाहिन्छ — चलिरहेको एप यो सुविधा थपिनुअघि सुरु भएको थियो। OpenAmer बन्द गरेर पुनः खोल्नुहोस्, त्यसपछि यहाँ फर्कनुहोस्।',
        on: 'सक्रिय',
        off: 'निष्क्रिय',
        scaleTitle: 'आकार',
        scaleDesc: 'तैरने शुभंकरको आकार परिवर्तन गर्नुहोस्। सबैतिर तुरुन्तै लागू हुन्छ।',
        roamTitle: 'विचरण',
        roamDesc: 'निष्क्रिय हुँदा पेटलाई विन्डोमा आफैं घुम्न दिनुहोस्।',
        chooseTitle: 'पेट छान्नुहोस्',
        chooseDesc: 'एउटा छान्दा आवश्यक भएमा स्थापना गरी सक्रिय बनाइन्छ।',
        searchPlaceholder: 'पेट खोज्नुहोस्…',
        unreachable: 'petdex ग्यालरीमा पुग्न सकिएन। आफ्नो जडान जाँच्नुहोस् र यो पृष्ठ पुनः खोल्नुहोस्।',
        installedTag: 'स्थापित',
        generatedTag: 'उत्पन्न',
        deleteBody: 'यसले पेटलाई स्थायी रूपमा मेटाउँछ — यसलाई पुनः स्थापना गर्न सकिँदैन।',
        deleteConfirm: 'मेटाउनुहोस्',
        renameTitle: 'पेट नाम बदल्नुहोस्',
        renamePlaceholder: 'पेटको नाम राख्नुहोस्',
        renameSave: 'सुरक्षित गर्नुहोस्',
        noneAvailable: 'अहिले सक्रिय गर्नका लागि कुनै पेट उपलब्ध छैन।',
        turnOnFailed: 'पाल्तु जनावर सक्रिय गर्न सकिएन।',
        turnOffFailed: 'पाल्तु जनावर निष्क्रिय गर्न सकिएन।',
        title: 'पाल्तु',
        noMatch: query => `"${query}" सँग मिल्ने पेटहरू छैनन्।`,
        countCapped: (cap, total) => `देखाइरहेको ${cap} का ${total} — संकीर्ण गर्न टाइप गर्नुहोस्।`,
        count: n => `${n} पेट${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} अनइन्स्टल गर्नुहोस्`,
        delete: name => `${name} मेटाउनुहोस्`,
        deleteTitle: name => `${name} मेटाउनुहुन्छ?`,
        rename: name => `${name} नाम परिवर्तन गर्नुहोस्`,
        exportPet: name => `${name} निर्यात गर्नुहोस्`,
        adoptFailed: slug => `${slug} अपनाउन सकिएन`,
        uninstallFailed: slug => `${slug} अनइन्स्टल गर्न सकिएन`,
        renameFailed: slug => `${slug} नाम परिवर्तन गर्न सकिएन`,
        exportFailed: slug => `${slug} निर्यात गर्न सकिएन`
      },
      embedsTitle: 'इनलाइन इम्बेडहरू',
      embedsDesc:
        'धनी पूर्वावलोकनहरू तेस्रो-पक्ष साइटहरू (YouTube, X, …) बाट लोड हुन्छन्। ‘सोध्नुहोस्’ ले प्रत्येकलाई अनुमति नदिएसम्म प्लेसहोल्डर देखाउँछ; ‘सधैं’ ले तिनीहरूलाई स्वचालित रूपमा लोड गर्छ; ‘बन्द’ ले सादा लिङ्कहरू राख्छ।',
      embedsAsk: 'सोध्नुहोस्',
      embedsAlways: 'सधैं',
      embedsOff: 'बन्द',
      product: 'उत्पादन',
      productDesc: 'संक्षिप्त सारांशसहित मानव-मैत्री उपकरण गतिविधि।',
      technical: 'प्राविधिक',
      technicalDesc: 'कच्चा उपकरण आर्ग्युमेन्ट/नतिजा र तल्लो-स्तरका विवरणहरू समावेश गर्नुहोस्।',
      themeTitle: 'थिम',
      themeDesc: 'डेस्कटप प्यालेटहरू मात्र। चयन गरिएको मोड माथि लागू गरिन्छ।',
      installTitle: 'VS Code बाट स्थापना गर्नुहोस्',
      installDesc:
        'यसको रङ थिमलाई डेस्कटप प्यालेटमा रूपान्तरण गर्न Marketplace एक्सटेन्सन आईडी टाँस्नुहोस् (जस्तै dracula-theme.theme-dracula)।',
      installButton: 'स्थापना गर्नुहोस्',
      installing: 'स्थापना हुँदैछ…',
      installError: 'त्यो थिम स्थापना गर्न सकिएन।',
      removeTheme: 'थिम हटाउनुहोस्',
      importedBadge: 'आयातित',
      installPlaceholder: 'प्रकाशक.एक्सटेन्सन',
      uiScaleDesc: (percent: number) =>
        `सम्पूर्ण एपमा टेक्स्ट र कन्ट्रोलहरू स्केल गर्दछ। +, - र 0 सँग Cmd/Ctrl पनि काम गर्दछ। हाल: ${percent}%。`,
      embedsReset: (count: number) => `${count} रिसेट गरिएको अनुमति ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} प्रोफाइलको लागि सेभ गरिएको — प्रत्येक प्रोफाइल आफ्नो थीम राख्छ।`,
      installed: name => `“${name}” इन्स्टल गरिएको।`,
      themeDescriptions: {
        cyberpunk: 'कालोमा नियोन हरियो — म्याट्रिक्स टर्मिनल',
        ember: 'न्यानो क्रिमसन र ब्रन्ज — फोर्ज अनुभूति',
        midnight: 'चिसो एक्सेन्टसहितको गाढा निलो-बैंगनी',
        mono: 'सफा ग्रेस्केल — न्यूनतम र केन्द्रित',
        openamer: 'OpenAmer निलो एक्सेन्टसहितका ग्लास न्यूट्रलहरू',
        'openamer-2026': 'निष्पक्ष ग्रे, लगभग कालो कार्यहरू, पिल कम्पोजर — २०२६ को मानक',
        slate: 'चिल्ड स्लेट ब्लु — केन्द्रित विकासक थिम',
        'openamer-2027': 'स्तरित कागज क्यानभास, अब्सिडियन गाढा, एउटा निलो सङ्केत — २०२७ को मापदण्ड'
      },
      themeSearchPlaceholder: 'आफ्ना थिम वा VS Code Marketplace खोज्नुहोस्…',
      themeMarketplaceTag: 'VS Code Marketplace बाट'
    },
    about: {
      heading: 'OpenAmer डेस्कटप',
      versionUnavailable: 'संस्करण उपलब्ध छैन',
      updates: 'अद्यावधिकहरू',
      checkNow: 'अहिले जाँच गर्नुहोस्',
      checking: 'जाँच गर्दै…',
      seeWhatsNew: 'नयाँ के छ हेर्नुहोस्',
      updateNow: 'अहिले अद्यावधिक गर्नुहोस्',
      releaseNotes: 'रिलिज नोटहरू',
      onLatest: 'तपाईं नवीनतम संस्करणमा हुनुहुन्छ।',
      installing: 'अहिले एउटा अद्यावधिक स्थापना हुँदैछ।',
      cantUpdate: 'यो बिल्डले एपभित्रबाट आफैँ अद्यावधिक गर्न सक्दैन।',
      cantReach: 'हामी अद्यावधिक सर्भरसम्म पुग्न सकेनौँ।',
      tapCheck: 'अद्यावधिक खोज्न “अहिले जाँच गर्नुहोस्” मा ट्याप गर्नुहोस्।',
      justNowSuffix: '· भर्खरै',
      automaticUpdates: 'स्वचालित अद्यावधिकहरू',
      automaticUpdatesDesc:
        'OpenAmer ले पृष्ठभूमिमा स्वचालित रूपमा अद्यावधिक जाँच्छ र एउटा तयार भएपछि तपाईंलाई जानकारी दिन्छ।',
      never: 'कहिल्यै',
      justNow: 'भर्खरै',
      version: value => `संस्करण ${value}`,
      updateReady: count => `नयाँ अपडेट तयार छ (${count} परिवर्तन${count === 1 ? '' : 's'} समावेश)।`,
      lastChecked: age => `अन्तिम जाँच ${age}`,
      branchCommit: (branch, commit) => `शाखा ${branch} · कमिट ${commit}`,
      minAgo: count => `${count} मिनेट अगाडि`,
      hoursAgo: count => `${count} घण्टा अगाडि`,
      daysAgo: count => `${count} दिन अगाडि`
    },
    config: {
      none: 'कुनै छैन',
      noneParen: '(कुनै छैन)',
      builtinOnly: 'केवल बिल्ट-इन',
      notSet: 'सेट गरिएको छैन',
      commaSeparated: 'कमाले छुट्याइएका मानहरू',
      loading: 'OpenAmer कन्फिगरेसन लोड हुँदैछ...',
      emptyTitle: 'कन्फिगर गर्न केही छैन',
      emptyDesc: 'यो खण्डमा समायोजन गर्न मिल्ने सेटिङहरू छैनन्।',
      failedLoad: 'सेटिङहरू लोड हुन असफल भयो',
      autosaveFailed: 'स्वतः बचत असफल भयो',
      imported: 'कन्फिग आयात गरियो',
      invalidJson: 'अवैध कन्फिग JSON',
      keepAwakeTitle: 'कम्प्युटर जागा राख्नुहोस्',
      keepAwakeDesc: 'लामो वा रातभरका रनहरू चलिरहनका लागि यो मेसिनलाई सुत्नबाट रोक्नुहोस्। डिस्प्ले अझै डिम हुन सक्छ।'
    },
    credentials: {
      pasteKey: 'कुञ्जी टाँस्नुहोस्',
      optional: 'वैकल्पिक',
      enterValueFirst: 'पहिले मान प्रविष्ट गर्नुहोस्।',
      couldNotSave: 'क्रेडेन्सियल बचत गर्न सकिएन।',
      remove: 'हटाउनुहोस्',
      getKey: 'कुञ्जी प्राप्त गर्नुहोस्',
      saving: 'सुरक्षित गर्दै',
      pasteLabelKey: label => `${label} की पेस्ट गर्नुहोस्`
    },
    envActions: {
      credentialActions: 'क्रेडेन्सियल कार्यहरू',
      manageInKeys: 'API कुञ्जीहरूमा व्यवस्थापन गर्नुहोस्',
      docs: 'कागजातहरू',
      hideValue: 'मान लुकाउनुहोस्',
      revealValue: 'मान देखाउनुहोस्',
      replace: 'प्रतिस्थापन गर्नुहोस्',
      set: 'सेट गर्नुहोस्',
      clear: 'खाली गर्नुहोस्',
      actionsFor: label => `${label}का लागि कार्यहरू`
    },
    gateway: {
      loading: 'गेटवे सेटिङ्हरू लोड गर्दै...',
      unavailableTitle: 'गेटवे सेटिङ्हरू उपलब्ध छैनन्',
      unavailableDesc: 'डेस्कटप IPC ब्रिजले गेटवे सेटिङ्हरू उजागर गर्दैन।',
      title: 'गेटवे जडान',
      envOverride: 'env ओभरराइड',
      intro:
        'OpenAmer डेस्कटपले पूर्वनिर्धारित रूपमा आफ्नै स्थानीय गेटवे सुरु गर्छ। यो एपले अर्को मेसिनमा वा विश्वसनीय प्रोक्सीको पछाडि पहिले नै चलिरहेको OpenAmer ब्याकइन्ड नियन्त्रण गर्न चाहनुहुन्छ भने रिमोट गेटवे प्रयोग गर्नुहोस्। यसलाई आफ्नै रिमोट होस्ट दिन तलको प्रोफाइल छान्नुहोस्।',
      appliesTo: 'लागू हुन्छ',
      allProfiles: 'सबै प्रोफाइलहरू',
      defaultConnection: 'आफ्नै ओभरराइड नभएको प्रत्येक प्रोफाइलको लागि पूर्वनिर्धारित जडान।',
      envOverrideTitle: 'वातावरण चरहरूले यो डेस्कटप सत्र नियन्त्रण गर्दैछन्।',
      envOverrideDesc:
        'तलको सुरक्षित सेटिङ प्रयोग गर्न OPENAMER_DESKTOP_REMOTE_URL र OPENAMER_DESKTOP_REMOTE_TOKEN अनसेट गर्नुहोस्।',
      cloudNoAgents: {
        before: 'यो खातामा कुनै एजेन्ट भेटिएन। यसमा एउटा बनाउनुहोस्:',
        linkText: 'OpenAmer पोर्टल',
        after: ', त्यसपछि रिफ्रेस गर्नुहोस्।'
      },
      cloudRefresh: 'रिफ्रेस',
      cloudConnect: 'जडान गर्नुहोस्',
      cloudConnecting: 'जडान हुँदैछ…',
      cloudDiscoverFailed: 'तपाईंका OpenAmer Cloud एजेन्टहरू लोड गर्न सकिएन',
      cloudConnectFailed: 'त्यो एजेन्टमा जडान गर्न सकिएन',
      cloudSignInFailed: 'OpenAmer Cloud साइन-इन असफल भयो',
      cloudSignedOutTitle: 'OpenAmer Cloud बाट साइन आउट भयो',
      cloudSignedOutMessage: 'OpenAmer Cloud सत्र हटाइयो।',
      cloudConnectedTitle: 'जडान भयो',
      cloudConnectedPill: 'जडान भयो',
      cloudAgentProvisioning: 'प्रोभिजनिङ हुँदैछ…',
      remoteUrlTitle: 'रिमोट URL',
      remoteUrlDesc: 'रिमोट ड्यासबोर्ड ब्याकइन्डको आधार URL। पाथ प्रिफिक्सहरू समर्थित छन्, उदाहरणका लागि /openamer।',
      probing: 'यो गेटवेले कसरी प्रमाणीकरण गर्छ भनी जाँचिँदैछ…',
      probeError: 'यो गेटवेमा अझै पुग्न सकिएन। URL जाँच्नुहोस् — प्रतिक्रिया दिएपछि प्रमाणीकरण विधि देखिनेछ।',
      signedIn: 'साइन इन भयो',
      signIn: 'साइन इन गर्नुहोस्',
      signOut: 'साइन आउट',
      authTitle: 'प्रमाणीकरण',
      authSignedInPassword:
        'यो गेटवेले प्रयोगकर्ता नाम र पासवर्ड प्रयोग गर्छ। तपाईं साइन इन हुनुहुन्छ; सत्र स्वतः रिफ्रेस हुन्छ।',
      authSignedInOauth: 'यो गेटवेले OAuth प्रयोग गर्छ। तपाईं साइन इन हुनुहुन्छ; सत्र स्वतः रिफ्रेस हुन्छ।',
      authNeedsPassword:
        'यो गेटवेले प्रयोगकर्ता नाम र पासवर्ड प्रयोग गर्छ। यो डेस्कटप एप अधिकृत गर्न साइन इन गर्नुहोस्।',
      tokenTitle: 'सत्र टोकन',
      tokenDesc: 'REST र WebSocket पहुँचका लागि प्रयोग हुने ड्यासबोर्ड सत्र टोकन। सहेजिएको टोकन राख्न खाली छोड्नुहोस्।',
      savedToken: 'सहेजिएको',
      pasteSessionToken: 'सत्र टोकन टाँस्नुहोस्',
      testRemote: 'रिमोट परीक्षण गर्नुहोस्',
      saveForRestart: 'अर्को पुनःसुरुका लागि सहेज्नुहोस्',
      saveAndReconnect: 'सहेज्नुहोस् र पुनः जडान गर्नुहोस्',
      diagnostics: 'निदान',
      diagnosticsDesc: 'तपाईंको फाइल म्यानेजरमा desktop.log देखाउनुहोस् — गेटवे सुरु हुन असफल हुँदा उपयोगी।',
      openLogs: 'लगहरू खोल्नुहोस्',
      incompleteTitle: 'रिमोट गेटवे अपूर्ण',
      incompleteSignIn: 'रिमोटमा स्विच गर्नु अघि रिमोट URL प्रविष्ट गरी साइन इन गर्नुहोस्।',
      incompleteToken: 'रिमोटमा स्विच गर्नु अघि रिमोट URL र सत्र टोकन प्रविष्ट गर्नुहोस्।',
      incompleteSignInTest: 'परीक्षण गर्नु अघि रिमोट URL प्रविष्ट गरी साइन इन गर्नुहोस्।',
      incompleteTokenTest: 'परीक्षण गर्नु अघि रिमोट URL र सत्र टोकन प्रविष्ट गर्नुहोस्।',
      enterUrlFirst: 'पहिले रिमोट URL प्रविष्ट गर्नुहोस्।',
      restartingTitle: 'गेटवे जडान पुनः सुरु हुँदैछ',
      savedTitle: 'गेटवे सेटिङहरू सुरक्षित भयो',
      restartingMessage: 'OpenAmer Desktop ले सुरक्षित सेटिङहरू प्रयोग गरी पुनः जडान गर्नेछ — शेल खुला रहन्छ।',
      savedMessage: 'अर्को पुनः सुरुका लागि सुरक्षित गरियो।',
      reachableTitle: 'रिमोट गेटवे पहुँचयोग्य छ',
      signedOutTitle: 'साइन आउट भयो',
      signedOutMessage: 'रिमोट गेटवे सत्र हटाइयो।',
      failedLoad: 'गेटवे सेटिङहरू लोड हुन असफल भयो',
      signInFailed: 'साइन इन असफल भयो',
      signOutFailed: 'साइन आउट असफल भयो',
      testFailed: 'रिमोट गेटवे परीक्षण असफल भयो',
      applyFailed: 'गेटवे सेटिङहरू लागू गर्न सकिएन',
      saveFailed: 'गेटवे सेटिङहरू सुरक्षित गर्न सकिएन',
      sshTitle: 'SSH मार्फत जडान गर्नुहोस्',
      sshDesc:
        'OpenAmer लाई SSH मार्फत रिमोटमा सुरु गरिन्छ र यो एपमा टनेल गरिन्छ — तपाईंले आफैं केही सुरु गर्न वा खुला गर्नु पर्दैन। होस्टमा काम गर्ने कुञ्जी-आधारित SSH पहुँच आवश्यक छ।',
      sshTrustHint: 'पहिलो देखाइएको होस्ट कुञ्जी विश्वास गरी पिन गरिन्छ; पछिका परिवर्तनहरू अस्वीकार गरिन्छ।',
      sshHostTitle: 'होस्ट',
      sshHostDesc: 'user@host, वा ~/.ssh/config बाट Host उपनाम।',
      sshHostPick: 'होस्ट चयन गर्नुहोस्…',
      sshHostPickTitle: 'होस्ट',
      sshHostPickDesc: '~/.ssh/config बाट होस्ट उपनाम, वा आफैं टाइप गर्न कस्टम चयन गर्नुहोस्।',
      sshHostCustom: 'कस्टम (म्यानुअल प्रविष्टि)…',
      sshUserTitle: 'प्रयोगकर्ता',
      sshUserDesc: 'खाली = ~/.ssh/config वा तपाईंको हालको प्रयोगकर्ता।',
      sshUserPlaceholder: '~/.ssh/config बाट',
      sshPortTitle: 'पोर्ट',
      sshPortDesc: 'खाली = 22 वा ~/.ssh/config को पोर्ट।',
      sshKeyTitle: 'पहिचान फाइल',
      sshKeyDesc: 'निजी कुञ्जी मार्ग। खाली = ssh-agent वा ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer मार्ग (वैकल्पिक)',
      sshOpenAmerPathDesc: 'रिमोट openamer बाइनरीको पूर्ण मार्ग। खाली = स्वतः पत्ता लगाउने।',
      sshOpenAmerPathPlaceholder: 'स्वतः पत्ता लगाउने',
      sshTestConnection: 'SSH परीक्षण',
      sshConnect: 'जडान गर्नुहोस्',
      sshButtonsHint: 'सेभ अर्को पटक सुरु गर्दा लागू हुन्छ। कनेक्टले अहिले पुनः जडान गर्छ।',
      sshIncompleteHost: 'जडान गर्नु अघि SSH होस्ट प्रविष्ट गर्नुहोस्।',
      sshErrUnreachable: 'SSH मार्फत त्यो होस्टमा पुग्न सकिएन। होस्ट, पोर्ट, र तपाईंको नेटवर्क जाँच्नुहोस्।',
      sshErrAuth:
        'SSH प्रमाणीकरण असफल भयो। तपाईंको कुञ्जी ssh-agent (ssh-add) मा लोड गर्नुहोस् वा ~/.ssh/config मा IdentityFile सेट गर्नुहोस् — OpenAmer ले ssh गैर-अन्तरक्रियात्मक रूपमा चलाउँछ।',
      sshErrHostKey:
        'पछिल्लो पटक जडान गरेपछि होस्ट कुञ्जी परिवर्तन भएको छ। यो अपेक्षित हो भनी जाँच्नुहोस्, त्यसपछि ssh-keygen -R <host> चलाएर पुनः जडान गर्नुहोस्।',
      sshErrNotInstalled:
        'OpenAmer रिमोट होस्टमा स्थापित छैन। त्यहाँ यसलाई स्थापना गर्नुहोस् (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) वा OpenAmer पथ सेट गर्नुहोस्।',
      sshErrPlatform:
        'असमर्थित रिमोट प्लेटफर्म। OpenAmer Desktop SSH मोडले Linux, macOS, र Windows रिमोट होस्टहरूलाई समर्थन गर्छ।',
      sshErrTimeout: 'SSH जडानको समय सकियो। होस्ट पुग्न नसकिने वा निद्रामा हुन सक्छ।',
      sshErrUpdateRequired: 'Desktop SSH मार्फत जडान गर्नुअघि रिमोट होस्टमा OpenAmer अद्यावधिक गर्नुहोस्।',
      sshErrUnknown: 'SSH जडान असफल भयो।',
      modeTitle: 'जडान मोड',
      localTitle: 'स्थानीय गेटवे',
      localDesc: 'localhost मा निजी OpenAmer ब्याकएन्ड सुरु गर्नुहोस्। यो पूर्वनिर्धारित हो र अफलाइन काम गर्छ।',
      inheritTitle: 'पूर्वनिर्धारित गेटवे प्रयोग गर्नुहोस्',
      inheritDesc: 'यो प्रोफाइलको ओभरराइड हटाएर पूर्वनिर्धारित जडान प्रयोग गर्नुहोस्।',
      remoteTitle: 'रिमोट गेटवे',
      remoteDesc: 'यो डेस्कटप शेललाई रिमोट OpenAmer ब्याकएन्डमा जडान गर्नुहोस्।',
      remoteAuthHint:
        'होस्टेड गेटवेहरूले OAuth वा प्रयोगकर्ता नाम र पासवर्ड प्रयोग गर्छन्; स्व-होस्टेडले सत्र टोकन प्रयोग गर्न सक्छन्।',
      cloudDesc:
        'OpenAmer Cloud मा एक पटक साइन इन गर्नुहोस् र आफ्नो खाताका एजेन्टहरूबाट छान्नुहोस् — पेस्ट गर्न URL चाहिँदैन।',
      cloudSignIn: 'OpenAmer Cloud मा साइन इन गर्नुहोस्',
      cloudSignedIn: 'OpenAmer Cloud मा साइन इन गरिएको छ',
      cloudNeedsSignIn: 'आफ्नो खाताका एजेन्टहरू पत्ता लगाउन OpenAmer Cloud मा साइन इन गर्नुहोस्।',
      cloudSignedInDesc: 'तपाईं साइन इन हुनुहुन्छ। तल एजेन्ट छान्नुहोस्; सत्र स्वतः रिफ्रेस हुन्छ।',
      cloudAgentsTitle: 'तपाईंका एजेन्टहरू',
      cloudOrgPickerTitle: 'संस्था छान्नुहोस्',
      cloudOrgSelect: 'छान्नुहोस्',
      cloudOrgChange: 'संस्था परिवर्तन गर्नुहोस्',
      cloudLoadingAgents: 'तपाईंका एजेन्टहरू लोड हुँदैछन्…',
      cloudTitle: 'OpenAmer क्लाउड',
      cloudSignInTitle: 'OpenAmer क्लाउड',
      profileConnection: profile =>
        `सम्बन्ध केवल तब प्रयोग हुन्छ जब “${profile}” सक्रिय प्रोफाइल हो। यसको ओवरराइड हटाउन डिफल्ट गेटवे प्रयोग गर्नुहोस्।`,
      cloudOrgRole: role => `भूमिका: ${role}`,
      cloudConnectedTo: name => `${name} संग जोडिएको।`,
      cloudStatusLabel: status => `स्थिति: ${status}`,
      signInWith: provider => `${provider} संग साइन इन गर्नुहोस्`,
      authNeedsOauth: provider =>
        `यो गेटवे OAuth प्रयोग गर्दछ। यो डेस्कटप एप अधिकृत गर्न ${provider} संग साइन इन गर्नुहोस्।`,
      existingToken: value => `मौजुदा टोकन ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} संग जोडिएको`,
      sshReachable: (host, platform) => `पहुँचयोग्य: ${host} (${platform}) — OpenAmer फेला परेको`
    },
    mcp: {
      reloadFailed: 'MCP पुनःलोड असफल भयो',
      savedTitle: 'MCP सर्भर सुरक्षित भयो',
      newServer: 'नयाँ सर्भर',
      reload: 'MCP पुनःलोड गर्नुहोस्',
      reloading: 'पुनःलोड हुँदैछ...',
      emptyTitle: 'कुनै MCP सर्भर छैनन्',
      emptyDesc: 'MCP उपकरणहरू देखाउन stdio वा HTTP सर्भर थप्नुहोस्।',
      disabled: 'अक्षम',
      editServer: 'सर्भर सम्पादन गर्नुहोस्',
      name: 'नाम',
      serverJson: 'सर्भर JSON',
      remove: 'हटाउनुहोस्',
      saveServer: 'सर्भर सुरक्षित गर्नुहोस्',
      test: 'जडान परीक्षण गर्नुहोस्',
      testing: 'परीक्षण हुँदैछ...',
      testFailed: 'जडान असफल भयो',
      tabServers: 'सर्भरहरू',
      tabCatalog: 'क्याटलग',
      catalogLoading: 'MCP क्याटलग लोड हुँदैछ...',
      catalogLoadFailed: 'MCP क्याटलग लोड हुन असफल भयो',
      loading: 'MCP सर्भरहरू लोड हुँदैछन्...',
      failedLoad: 'MCP कन्फिग लोड गर्न असफल भयो',
      nameRequiredTitle: 'नाम आवश्यक छ',
      nameRequiredMessage: 'यो MCP सर्भरलाई कन्फिग कुञ्जी दिनुहोस्।',
      objectRequired: 'सर्भर कन्फिग JSON वस्तु हुनुपर्छ',
      invalidJson: 'अवैध MCP JSON',
      saveFailed: 'सुरक्षित गर्न असफल भयो',
      removeFailed: 'हटाउन असफल भयो',
      gatewayUnavailableTitle: 'गेटवे उपलब्ध छैन',
      gatewayUnavailableMessage: 'MCP पुनः लोड गर्नुअघि गेटवे पुनः जडान गर्नुहोस्।',
      reloadedTitle: 'MCP उपकरणहरू पुनः लोड भए',
      reloadedMessage: 'नयाँ उपकरण स्किमाहरू नयाँ टर्नहरूमा लागू हुन्छन्।',
      catalogEmpty: 'क्याटलगमा कुनै प्रविष्टि उपलब्ध छैन।',
      catalogInstalled: 'स्थापित',
      catalogEnabled: 'सक्षम',
      catalogNeedsInstall: 'बिल्ड आवश्यक',
      catalogInstall: 'स्थापना गर्नुहोस्',
      catalogInstalling: 'स्थापना हुँदैछ...',
      catalogEnvRequired: 'स्थापना गर्नुअघि आवश्यक मानहरू भर्नुहोस्।',
      statusConnecting: 'जोडिँदै…',
      statusNeedsAuth: 'प्रमाणीकरण आवश्यक',
      statusError: 'त्रुटि',
      statusOff: 'बन्द',
      allServers: 'सबै सर्भर',
      authenticatedTitle: 'प्रमाणीकृत',
      waitingForBrowser: 'ब्राउजरको प्रतीक्षा गर्दै…',
      authenticate: 'प्रमाणीकरण गर्नुहोस्',
      unsavedConnect: 'सुरक्षित नगरिएको — जोड्न mcp.json सुरक्षित गर्नुहोस्।',
      noOutput: 'अहिलेसम्म कुनै आउटपुट छैन।',
      savedMessage: name => `${name} MCP रिलोड पछि लागू हुन्छ।`,
      testOk: count => `जोडिएको — ${count} टुल${count === 1 ? '' : 's'} उपलब्ध`,
      enableServer: name => `${name} सक्षम गर्नुहोस्`,
      disableServer: name => `${name} अक्षम गर्नुहोस्`,
      serverEnabled: name => `${name} सक्षम भयो — नयाँ सेशनहरूमा लागू हुन्छ।`,
      serverDisabled: name => `${name} अक्षम भयो — नयाँ सेशनहरूमा लागू हुन्छ।`,
      toggleFailed: name => `${name} टगल गर्न असफल`,
      catalogInstallStarted: name => `${name} स्थापना गर्दै... पूरा भएपछि नयाँ सेशनहरूमा लागू हुन्छ।`,
      catalogInstallFailed: name => `${name} स्थापना गर्न असफल`,
      catalogEnvPrompt: name => `${name} ले प्रमाणपत्र चाहन्छ`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} सक्षम भयो`,
      authenticatedMessage: (server, count) => `${server}: ${count} टुलहरू`,
      enableTool: tool => `${tool} सक्षम गर्नुहोस्`,
      disableTool: tool => `${tool} अक्षम गर्नुहोस्`
    },
    keys: {
      loading: 'API कुञ्जीहरू र क्रेडेन्सियलहरू लोड हुँदैछन्...',
      failedLoad: 'API कुञ्जीहरू लोड गर्न असफल भयो',
      empty: 'यो श्रेणीमा अझै केही कन्फिगर गरिएको छैन।'
    },
    model: {
      loading: 'मोडेल कन्फिगरेसन लोड हुँदैछ...',
      appliesDesc: 'नयाँ सत्रहरूमा लागू हुन्छ। सक्रिय च्याट हट-स्वाप गर्न कम्पोजरको मोडेल पिकर प्रयोग गर्नुहोस्।',
      provider: 'प्रदायक',
      model: 'मोडेल',
      applying: 'लागू गर्दै...',
      defaultsLabel: 'पूर्वनिर्धारितहरू',
      reasoning: 'तर्क',
      reasoningOff: 'बन्द',
      defaultsFailed: 'मोडेल पूर्वनिर्धारितहरू सुरक्षित गर्न असफल',
      auxiliaryTitle: 'सहायक मोडेलहरू',
      resetAllToMain: 'सबैलाई मुख्यमा रिसेट गर्नुहोस्',
      auxiliaryDesc:
        'सहायक कार्यहरू पूर्वनिर्धारित रूपमा मुख्य मोडेलमा चल्छन्। ओभरराइड गर्न कुनै पनि कार्यका लागि समर्पित मोडेल तोक्नुहोस्।',
      setToMain: 'मुख्यमा सेट गर्नुहोस्',
      change: 'परिवर्तन',
      autoUseMain: 'स्वतः · मुख्य मोडेल प्रयोग गर्नुहोस्',
      providerDefault: '(प्रदायक पूर्वनिर्धारित)',
      fallbackAdd: 'फलब्याक थप्नुहोस्',
      fallbackEmpty: 'कुनै फलब्याक मोडेल छैन — पूर्वनिर्धारित मोडेल असफल नभएसम्म प्रयोग हुन्छ।',
      notInCatalog: 'यो प्रदायकको मोडेल सूचीमा छैन — कलहरू ब्याकअपमा फलब्याक हुन सक्छन्।',
      tasks: {
        vision: {
          label: 'भिजन',
          hint: 'छवि विश्लेषण'
        },
        web_extract: {
          label: 'वेब एक्स्ट्र्याक्ट',
          hint: 'पृष्ठ सारांशीकरण'
        },
        compression: {
          label: 'सम्पीडन',
          hint: 'सन्दर्भ संकुचन'
        },
        skills_hub: {
          label: 'सीप केन्द्र',
          hint: 'सीप खोज'
        },
        approval: {
          label: 'स्वीकृति',
          hint: 'स्मार्ट स्वतः स्वीकृति'
        },
        mcp: {
          hint: 'MCP उपकरण राउटिङ',
          label: 'MCP'
        },
        title_generation: {
          label: 'शीर्षक जनरेसन',
          hint: 'सत्र शीर्षकहरू'
        },
        curator: {
          label: 'क्युरेटर',
          hint: 'सीप-प्रयोग समीक्षा'
        }
      },
      moaDesc:
        'Mixture of Agents प्रोभाइडर अन्तर्गत मोडलहरूका रूपमा देखिने नाम दिइएका प्रिसेट कन्फिगर गर्नुहोस्। एग्रिगेटर नै कार्य गर्ने मोडल हो - यसले टुल लूपका हरेक चरण चलाउँछ र चलानको धेरैजसो लागत यसको प्रोभाइडरमा बिल गरिन्छ।',
      staleAux: (count, names, provider) =>
        `${count} सहायक कार्य${count === 1 ? '' : 's'} (${names}) अझै ${provider} मा चल्छ, तपाईंको मुख्य मोडलमा होइन।`,
      otherProviders: 'अन्य प्रोभाइडरहरू',
      setDefault: 'पहिलो निर्धारण गर्नुहोस्',
      addPreset: 'प्रिसेट थप्नुहोस्',
      addReference: 'सन्दर्भ मोडल थप्नुहोस्',
      aggregator: 'एग्रिगेटर'
    },
    providers: {
      disconnectInTerminal: 'डिस्कनेक्ट गर्नुहोस् (टर्मिनलमा हटाउने आदेश चलाउँछ)',
      removedTitle: 'खाता हटाइयो',
      noProviderKeys: 'कुनै प्रदायक API कुञ्जी उपलब्ध छैन।',
      searchKeys: 'प्रदायकहरू खोज्नुहोस्…',
      noKeysMatch: 'तपाईंको खोजसँग कुनै प्रदायक मेल खाँदैन।',
      localEndpoint: {
        title: 'स्थानीय / अनुकूलन एन्डपोइन्ट',
        description:
          'OpenAmer लाई कुनै पनि OpenAI-अनुकूल एन्डपोइन्टमा निर्देशित गर्नुहोस् (Zyphra, vLLM, llama.cpp, Ollama, आदि)।'
      },
      loading: 'प्रदायकहरू लोड हुँदैछन्...',
      connectAccount: 'खाता जडान गर्नुहोस्',
      haveApiKey: 'बरु API कुञ्जी छ?',
      intro:
        'सदस्यतासँग साइन इन गर्नुहोस् — प्रतिलिपि गर्न API कुञ्जी चाहिँदैन। OpenAmer ले तपाईंका लागि ब्राउजर साइन-इन यहीँ एपमै चलाउँछ।',
      connected: 'जडान भयो',
      collapse: 'संकुचित गर्नुहोस्',
      connectAnother: 'अर्को प्रदायक जडान गर्नुहोस्',
      otherProviders: 'अन्य प्रदायकहरू',
      disconnect: 'जडान विच्छेद गर्नुहोस्',
      removeConfirm: provider => `${provider} हटाउनुहुन्छ?`,
      removeExternalGeneric: provider => `${provider} आफ्नै CLI बाट व्यवस्थापित हुन्छ — त्यहाँबाट हटाउनुहोस्।`,
      removeKeyManaged: provider => `${provider} API कीबाट कन्फिगर गरिएको छ। API Keys बाट हटाउनुहोस्।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} डिस्कनेक्ट गर्नुहुन्छ? यो टर्मिनलमा "${command}" चलाउँछ प्रमाणपत्र सफा गर्न।`,
      removeTerminalRunning: provider => `टर्मिनलमा ${provider} डिस्कनेक्ट चलाउँदै…`,
      removedMessage: provider => `${provider} हटाइयो।`,
      failedRemove: provider => `${provider} हटाउन सकिएन`
    },
    sessions: {
      loading: 'अभिलेखित सत्रहरू लोड हुँदैछन्…',
      archivedTitle: 'अभिलेखित सत्रहरू',
      emptyArchivedTitle: 'केही पनि अभिलेखित छैन',
      emptyArchivedDesc: 'यहाँ लुकाउन कुनै कुराकानी अभिलेख गर्नुहोस्।',
      unarchive: 'अभिलेखबाट निकाल्नुहोस्',
      deletePermanently: 'स्थायी रूपमा मेटाउनुहोस्',
      restored: 'पुनर्स्थापित गरियो',
      autoArchiveTitle: 'निष्क्रिय कुराकानीहरू स्वतः अभिलेख गर्नुहोस्',
      autoArchiveDesc:
        'केही समयदेखि तपाईंले नछोएका कुराकानीहरू स्वतः अभिलेख गर्नुहोस्। पिन गरिएका कुराकानीहरू कहिल्यै अभिलेख हुँदैनन्, र केही पनि मेटिँदैन — अभिलेखित कुराकानीहरू यहाँ सर्छन्।',
      autoArchiveDaysLabel: 'यसपछि अभिलेख गर्नुहोस्',
      autoArchiveDaysUnit: 'निष्क्रियताका दिन',
      autoArchiveFailed: 'स्वतः-अभिलेख अद्यावधिक गर्न सकिएन',
      defaultDirTitle: 'पूर्वनिर्धारित परियोजना निर्देशिका',
      defaultDirDesc:
        'नयाँ सत्रहरू यो फोल्डरमा सुरु हुन्छन् जबसम्म तपाईं अर्को चयन गर्नुहुन्न। गृह निर्देशिका प्रयोग गर्न यसलाई खाली राख्नुहोस्।',
      change: 'परिवर्तन',
      choose: 'छान्नुहोस्',
      clear: 'खाली गर्नुहोस्',
      notSet: 'सेट गरिएको छैन',
      failedLoad: 'संग्रहित सत्रहरू लोड गर्न सकिएन',
      unarchiveFailed: 'संग्रहबाट निकाल्न असफल भयो',
      deleteFailed: 'मेटाउन असफल भयो',
      updateDirFailed: 'पूर्वनिर्धारित निर्देशिका अद्यावधिक गर्न सकिएन',
      clearDirFailed: 'पूर्वनिर्धारित निर्देशिका खाली गर्न सकिएन',
      archivedIntro:
        'अभिलेखित कुराकानीहरू साइडबारबाट लुकाइन्छन् तर तिनका सबै सन्देश रहन्छन्। अभिलेख गर्न साइडबारमा कुराकानीमा Ctrl/âŒ˜-click गर्नुहोस्।',
      defaultDirUpdated:
        'पूर्वनिर्धारित प्रोजेक्ट डाइरेक्टरी अद्यावधिक भयो — लागू हुन नयाँ कुराकानी (Ctrl/âŒ˜+N) सुरु गर्नुहोस्',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" स्थायी रूपमा मेटाउनुहुन्छ? यो फिर्ता गर्न सकिँदैन।`,
      defaultsTo: label => `डिफल्ट ${label} हुन्छ।`
    },
    toolsets: {
      loadingConfig: 'कन्फिगरेसन लोड हुँदैछ',
      savedTitle: 'क्रेडेन्सियल सुरक्षित गरियो',
      removedTitle: 'क्रेडेन्सियल हटाइयो',
      set: 'सेट गरियो',
      notSet: 'सेट गरिएको छैन',
      selectedTitle: 'प्रदायक चयन गरियो',
      failedLoad: 'उपकरण कन्फिगरेसन लोड हुन असफल भयो',
      webCapabilityUnset: 'सेट गरिएको छैन',
      webUseForSearch: 'खोजका लागि प्रयोग गर्नुहोस्',
      webUseForExtract: 'निकाल्नका लागि प्रयोग गर्नुहोस्',
      webUsedForSearch: 'खोज ब्याकइन्ड',
      webUsedForExtract: 'निकाल्ने ब्याकइन्ड',
      loadingModels: 'मोडेल क्याटलग लोड हुँदैछ...',
      modelSectionTitle: 'मोडेल',
      modelInUse: 'प्रयोगमा',
      modelDefault: 'पूर्वनिर्धारित',
      modelInactiveHint: 'यसको मोडेल परिवर्तन गर्न पहिले यो ब्याकइन्ड चयन गर्नुहोस्।',
      modelSelectedTitle: 'मोडेल चयन गरियो',
      terminalBackend: {
        sectionTitle: 'कार्यान्वयन ब्याकइन्ड',
        loading: 'कार्यान्वयन ब्याकइन्डहरू जाँचिँदै…',
        failedLoad: 'टर्मिनल ब्याकइन्डहरू लोड गर्न सकिएन',
        ready: 'तयार',
        needsSetup: 'सेटअप आवश्यक',
        unavailable: 'उपलब्ध छैन',
        inUse: 'प्रयोगमा',
        selectedTitle: 'ब्याकइन्ड चयन गरियो',
        needsSetupHint: 'तपाईं अब यो ब्याकइन्ड चयन गर्न सक्नुहुन्छ — सेटअप पूरा नभएसम्म आदेशहरू असफल हुनेछन्।',
        selectedMessage: backend => `टर्मिनल कमाण्डहरू अब ${backend} मार्फत चल्छन्। नयाँ सेसनहरूमा लागू हुन्छ।`,
        failedSelect: backend => `${backend} चयन गर्न असफल`
      },
      noProviderOptions:
        'यो टुलसेटमा प्रदायक विकल्प छैनन् — यसलाई सक्षम गर्नुहोस् र यो तपाईंको हालको सेटअपसँग काम गर्नेछ।',
      noProviders: 'यो टुलसेटका लागि अहिले कुनै प्रदायक उपलब्ध छैनन्।',
      ready: 'तयार',
      needsSignIn: 'साइन-इन आवश्यक',
      needsSetup: 'सेटअप आवश्यक',
      openamerIncluded: 'OpenAmer सदस्यतामा समावेश — सक्रिय गर्न OpenAmer Portal मा साइन इन गर्नुहोस्।',
      openamerAuthNeededTitle: 'OpenAmer Portal मा साइन इन गर्नुहोस्',
      openamerAuthSignIn: 'साइन इन',
      openamerAuthDoneTitle: 'OpenAmer Portal जडान भयो',
      openamerAuthDoneMessage: 'तपाईंका सदस्यता ब्याकइन्डहरू अब सक्रिय छन्।',
      openamerAuthFailed: 'OpenAmer Portal साइन-इन पूरा भएन',
      noApiKeyRequired: 'API key आवश्यक छैन।',
      postSetupInstalledHint: 'स्थापना भयो। केही बिग्रेको छ भने मात्र सेटअप पुनः चलाउनुहोस्।',
      postSetupRun: 'सेटअप चलाउनुहोस्',
      postSetupRerun: 'सेटअप पुनः चलाउनुहोस्',
      postSetupInstalled: 'स्थापना भयो',
      postSetupRunning: 'स्थापना हुँदैछ…',
      postSetupStarting: 'सुरु हुँदैछ…',
      postSetupCompleteTitle: 'सेटअप पूरा भयो',
      postSetupErrorTitle: 'सेटअप त्रुटिहरूसहित सम्पन्न भयो',
      savedMessage: key => `${key} अपडेट भयो।`,
      removedMessage: key => `${key} हटाइयो।`,
      failedSave: key => `${key} सेभ गर्न असफल`,
      failedRemove: key => `${key} हटाउन असफल`,
      failedReveal: key => `${key} देखाउन असफल`,
      removeConfirm: key => `.env बाट ${key} हटाउनुहुन्छ?`,
      selectedMessage: provider => `${provider} अब सक्रिय छ।`,
      failedSelect: provider => `${provider} चयन गर्न असफल`,
      openamerAuthNeededMessage: provider =>
        `${provider} सेभ भयो तर OpenAmer Portal मा साइन इन गर्दा मात्र सक्रिय हुन्छ।`,
      postSetupHint: step => `यस बैकएन्डलाई एकपटक इन्स्टल (${step}) चाहिन्छ। यो यो मेसिनमा चल्छ — केही मिनेट लग सक्छ।`,
      postSetupCompleteMessage: step => `${step} इन्स्टल भयो।`,
      postSetupErrorMessage: step => `${step} लग जाँच गर्नुहोस्।`,
      postSetupFailed: step => `${step} सेटअप चलाउन असफल`,
      webSearchActive: backend => `खोज: ${backend}`,
      webExtractActive: backend => `निकाल्नुहोस्: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} अब वेब ${capability} सँगाल्छ।`,
      failedSelectCapability: provider => `${provider} सेट गर्न असफल`,
      modelCount: count => `${count} मोडेल${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} नयाँ सेसनहरूमा लागू हुन्छ।`,
      failedSelectModel: model => `${model} चयन गर्न असफल`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'कस्टम इन्डपोइन्टहरू',
      delete: 'इन्डपोइन्ट मेटाउनुहोस्',
      emptyTitle: 'कुनै कस्टम इन्डपोइन्ट छैन',
      emptyDesc: 'तल OpenAI-समर्थित इन्डपोइन्ट थप्नुहोस्।',
      providerId: 'प्रदायक ID',
      endpointUrl: 'इन्डपोइन्ट URL',
      defaultModel: 'पूर्वनिर्धारित मोडेल',
      apiKey: 'API कुञ्जी',
      useForNewChats: 'नयाँ च्याटका लागि प्रयोग गर्नुहोस्',
      discover: 'मोडेलहरू पत्ता लगाउनुहोस्',
      newEndpoint: 'नयाँ इन्डपोइन्ट'
    },
    computerUse: {
      checking: 'कम्प्युटर प्रयोगको स्थिति जाँच्दै…',
      installHint: 'यो मेसिन चलाउन तलको cua-driver ब्याकइन्ड स्थापना गर्नुहोस्।',
      screenRecording: 'स्क्रिन रेकर्डिङ',
      driverHealth: 'ड्राइभरको स्थिति',
      ready: 'कम्प्युटर प्रयोग तयार छ। एप क्याप्चर गरेर क्लिक गर्न एजेन्टलाई भन्नुहोस्।'
    },
    uninstall: {
      dangerZone: 'खतराको क्षेत्र',
      confirm: 'अनइन्स्टल पुष्टि गर्नुहोस्',
      action: 'OpenAmer अनइन्स्टल गर्नुहोस्',
      guiTitle: 'केवल Chat GUI अनइन्स्टल गर्नुहोस्',
      guiDesc: 'यो डेस्कटप एप हटाउनुहोस्। OpenAmer एजेन्ट, तपाईंको कन्फिग र च्याटहरू सबै रहन्छन्।',
      guiConsequence: 'डेस्कटप Chat GUI (यो एप र यसको डाटा)',
      liteTitle: 'GUI + एजेन्ट अनइन्स्टल गर्नुहोस्, मेरो डाटा राख्नुहोस्',
      liteDesc:
        'एप र OpenAmer एजेन्ट हटाउनुहोस्, तर भविष्यमा पुनः स्थापनाका लागि कन्फिग, च्याट र सिक्रेटहरू राख्नुहोस्।',
      liteConsequence: 'Chat GUI र OpenAmer एजेन्ट (कन्फिग, च्याट र सिक्रेटहरू राखिन्छन्)',
      fullTitle: 'सबै कुरा अनइन्स्टल गर्नुहोस्',
      fullDesc: 'एप, एजेन्ट र सबै प्रयोगकर्ता डाटा - कन्फिग, च्याट, निर्धारित जबहरू, सिक्रेट र लगहरू हटाउनुहोस्।',
      fullConsequence: 'सबै थोक - Chat GUI, OpenAmer एजेन्ट, र तपाईंको सबै कन्फिग, च्याट, सिक्रेट र लगहरू'
    },
    billingUi: {
      threshold: 'थ्रेसहोल्ड',
      thresholdAria: 'स्वतः रिफिल थ्रेसहोल्ड',
      reloadTo: 'यसम्म रिलोड गर्नुहोस्',
      reloadToAria: 'स्वतः रिफिल रिलोड-टु मात्रा',
      turnOffQuestion: 'स्वतः रिफिल बन्द गर्ने हो?',
      turnOff: 'बन्द गर्नुहोस्',
      disable: 'अक्षम गर्नुहोस्',
      openVerification: 'प्रमाणीकरण पृष्ठ खोल्नुहोस्',
      dismiss: 'खारेज गर्नुहोस्',
      waiting: 'प्रमाणीकरण लिङ्कको प्रतीक्षा गर्दै…',
      verifyToContinue: 'जारी राख्न प्रमाणित गर्नुहोस्',
      openPortal: 'पोर्टल खोल्नुहोस्',
      currentPlan: 'हालको योजना',
      scheduled: 'तालिकाबद्ध',
      downgrade: 'डाउनग्रेड गर्नुहोस्',
      backToBilling: 'बिलिङमा फर्कनुहोस्',
      plans: 'योजनाहरू',
      noPlans: 'अहिले परिवर्तन गर्नका लागि कुनै योजना उपलब्ध छैनन्।',
      tryAgain: 'फेरि प्रयास गर्नुहोस्'
    },
    memoryProvider: {
      loadFailed: error => `मेमोरी प्रदायकका सेटिङ्हरू लोड गर्न सकिएन: ${error}`,
      retry: 'पुनः प्रयास गर्नुहोस्',
      loading: 'मेमोरी प्रदायकका सेटिङ्हरू लोड गर्दै...',
      settingsTitle: label => `${label} सेटिङ्हरू`,
      pillSet: label => `${label} सेट गरिएको`,
      pillUnset: label => `${label} सेट गरिएको छैन`,
      fullConfig: 'पूर्ण कन्फिग…'
    }
  },
  skills: {
    skillArchivedTitle: 'सीप संग्रहीत',
    skillArchivedMessage: 'openamer curator restore मार्फत पुनर्स्थापना गर्न सकिने।',
    hub: {
      searchPlaceholder: 'सीप हब खोज्नुहोस्',
      search: 'खोज्नुहोस्',
      searching: 'खोज्दै...',
      connectingHubs: 'सीप हबहरूसँग जडान हुँदै...',
      connectedHubs: 'जडान भएका हबहरू:',
      featured: 'विशेष सीपहरू',
      landingHint: 'आधिकारिक इन्डेक्स, GitHub, र समुदाय स्रोतहरूबाट स्थापना गर्न मिल्ने सीपहरू हेर्न हबमा खोज्नुहोस्।',
      noResults: 'हबमा मिल्ने सीपहरू भेटिएनन्।',
      installed: 'स्थापित',
      install: 'स्थापना गर्नुहोस्',
      installing: 'स्थापना हुँदै...',
      uninstall: 'अनइन्स्टल गर्नुहोस्',
      uninstalling: 'अनइन्स्टल हुँदै...',
      updateAll: 'स्थापित अद्यावधिक गर्नुहोस्',
      updating: 'अद्यावधिक हुँदै...',
      preview: 'पूर्वावलोकन',
      scan: 'स्क्यान गर्नुहोस्',
      scanning: 'स्क्यान हुँदै...',
      close: 'बन्द',
      files: 'फाइलहरू',
      noReadme: 'यो सीपको SKILL.md पूर्वावलोकन छैन।',
      trust: {
        builtin: 'अन्तर्निहित',
        trusted: 'विश्वसनीय',
        community: 'समुदाय'
      },
      verdictSafe: 'सुरक्षित',
      verdictCaution: 'सावधान',
      verdictDangerous: 'खतरनाक',
      policyAllow: 'स्थापना अनुमति',
      policyAsk: 'स्थापना गर्नु अघि समीक्षा गर्नुहोस्',
      policyBlock: 'नीतिले स्थापना अवरुद्ध',
      noFindings: 'कुनै सुरक्षा समस्या भेटिएन।',
      updateStarted: 'स्थापित सीपहरू अद्यावधिक गर्दै...',
      actionFailed: 'सीप कार्य असफल भयो',
      actionLog: 'कार्य लग',
      loadFailed: 'सीप हब लोड हुन सकेन',
      previewFailed: 'सीप पूर्वावलोकन असफल भयो',
      scanFailed: 'सुरक्षा स्क्यान असफल भयो',
      searchFailed: 'हब खोज असफल भयो',
      resultCount: (count, ms) => `${count} परिणाम${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `समय समाप्त: ${sources}`,
      findings: count => `${count} फेला पार्दै${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} इन्स्टल गर्दै...`,
      uninstallStarted: name => `${name} अनइन्स्टल गर्दै...`
    },
    tabSkills: 'सीपहरू',
    tabToolsets: 'उपकरणहरू',
    tabHub: 'हब ब्राउज गर्नुहोस्',
    all: 'सबै',
    searchSkills: 'सीपहरू खोज्नुहोस्...',
    searchToolsets: 'उपकरणहरू खोज्नुहोस्...',
    refresh: 'सीपहरू रिफ्रेस गर्नुहोस्',
    refreshing: 'सीपहरू रिफ्रेस गर्दै',
    loading: 'क्षमताहरू लोड गर्दै...',
    noSkillsTitle: 'कुनै सीप भेटिएन',
    noSkillsDesc: 'फराकिलो खोज वा फरक श्रेणी प्रयास गर्नुहोस्।',
    noToolsetsTitle: 'कुनै उपकरणसेट भेटिएन',
    noToolsetsDesc: 'फराकिलो खोज प्रश्न प्रयास गर्नुहोस्।',
    noDescription: 'विवरण छैन।',
    configured: 'कन्फिगर गरिएको',
    needsKeys: 'कुञ्जीहरू चाहिन्छ',
    visionModelHint:
      'भिजनले तपाईंको सहायक मोडेल कन्फिगरेसन प्रयोग गर्छ — इमेज क्षमता भएको मोडेल त्यहाँ छानिन्छ, यहाँ प्रदायकअनुसार होइन।',
    visionModelLink: 'सेटिङ → मोडेलहरूमा भिजन मोडेल छान्नुहोस्',
    skillsLoadFailed: 'सीपहरू लोड हुन सकेनन्',
    toolsetsRefreshFailed: 'टुलसेटहरू रिफ्रेस हुन सकेनन्',
    skillEnabled: 'स्किल सक्षम गरियो',
    skillDisabled: 'स्किल अक्षम गरियो',
    toolsetEnabled: 'टुलसेट सक्षम गरियो',
    toolsetDisabled: 'टुलसेट अक्षम गरियो',
    sortMostUsed: 'सर्वाधिक प्रयोग',
    sortMostUsedDesc: '↓ सर्वाधिक प्रयोग',
    sortLeastUsedAsc: '↑ सबैभन्दा कम प्रयोग',
    enableAll: 'सबै सक्षम गर्नुहोस्',
    disableAll: 'सबै अक्षम गर्नुहोस्',
    disableUnused: 'अप्रयुक्त अक्षम गर्नुहोस्',
    bulkNoChange: 'परिवर्तन गर्न केही छैन।',
    provenance: {
      agent: 'सिकिएको',
      bundled: 'अन्तर्निर्मित',
      hub: 'हब'
    },
    changesApplyNewSessions: 'परिवर्तनहरू नयाँ सत्रहरूमा लागू हुन्छन्।',
    skillUpdated: 'स्किल अद्यावधिक गरियो',
    edit: 'सम्पादन',
    archive: 'अभिलेख',
    sortAlpha: 'अ–ज',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} टुलसेटहरू सक्षम भए`,
    configureToolset: label => `${label} कन्फिगर गर्नुहोस्`,
    toggleToolset: label => `${label} टुलसेट टगल गर्नुहोस्`,
    appliesToNewSessions: name => `${name} नयाँ सेसनहरूमा लागू हुन्छ।`,
    failedToUpdate: name => `${name} अपडेट गर्न असफल`,
    bulkUpdated: count => `नयाँ सेसनहरूका लागि ${count} ${count === 1 ? 'item' : 'items'} अपडेट भयो।`,
    usageCount: count => `प्रयोग गरियो ${count}×`,
    emptyNoneFound: noun => `${noun} फेला परेन`,
    emptyNothingMatches: query => `कुनै पनि “${query}” सँग मेल खादैन।`,
    emptyNoneAvailable: noun => `अहिलेसम्म ${noun} उपलब्ध छैन।`,
    tabPlugins: 'प्लगइनहरू',
    searchPlugins: 'प्लगइनहरू खोज्नुहोस्...',
    pluginsCount: n => `${n} प्लगइनहरू`,
    pluginsEmptyTitle: 'कुनै प्लगइन भेटिएन',
    pluginsEmptyDesc:
      'माथिको Git रिपोजिटरीबाट एउटा इन्स्टल गर्नुहोस् — एजेन्ट प्लगइनहरू सक्षम नभएसम्म निष्क्रिय रहन्छन्।',
    pluginsNoMatch: 'यस खोजसँग कुनै प्लगइन मेल खाँदैन',
    pluginsLoadFailed: 'प्लगइनहरू लोड गर्न सकिएन',
    pluginsInstall: 'स्थापना गर्नुहोस्',
    pluginsInstallOk: name => `प्लगइन "${name}" इन्स्टल भयो`,
    pluginsInstallFailed: 'इन्स्टलेसन असफल भयो',
    pluginsInstallPlaceholder: 'owner/repo वा https://github.com/owner/repo',
    pluginsRescan: 'पुन: स्क्यान गर्नुहोस्',
    pluginsRescanFailed: 'पुन: स्क्यान असफल भयो',
    pluginsStatusDisabled: 'अक्षम',
    pluginsStatusEnabled: 'सक्षम',
    pluginsSearchFailed: 'GitHub खोज असफल भयो',
    pluginsDiscoverAction: query => `GitHub मा "${query}" खोज्नुहोस्`,
    pluginsDiscoverResults: (n, query) => `${n} रिपोजिटरीहरू openamer-plugin ट्याग गरिएका "${query}" का लागि`,
    pluginsDiscoverEmpty: query =>
      `GitHub मा "${query}" को लागि केही भेटिएन — खोजले openamer-plugin टपिक भएका रिपोजिटरीहरू मात्र फेला पार्छ, र प्रमाणीकरण नभएको GitHub खोजमा दर सीमितता हुन्छ। यसको सट्टा माथि सही owner/repo इन्स्टल गर्नुहोस्।`,
    pluginsStatusInactive: 'निष्क्रिय',
    pluginsToggleFailed: 'प्लगइनको अवस्था परिवर्तन गर्न सकिएन'
  },
  starmap: {
    title: 'मेमोरी ग्राफ',
    close: 'मेमोरी ग्राफ बन्द गर्नुहोस्',
    refresh: 'रिफ्रेस',
    memory: 'मेमोरी',
    filterAll: 'सबै',
    filterUsed: 'प्रयोग गरिएको',
    filterLearned: 'सिकेको',
    viewGraph: 'ग्राफ',
    loadFailed: 'मेमोरी ग्राफ लोड गर्न सकिएन',
    loading: 'लोड हुँदैछ…',
    emptyTitle: 'अहिलेसम्म केही सिकिएको छैन',
    emptyDesc: 'OpenAmer ले तपाईंको कामका लागि सीप र मेमोरीहरू निर्माण गर्दा, ती यहाँ देखा पर्छन्।',
    share: 'नक्सा साझा गर्नुहोस्',
    shareHint:
      'यो नक्सा साझा गर्न कोड प्रतिलिपि गर्नुहोस्, वा लोड गर्न एउटा टाँस्नुहोस्। यसमा लेआउट मात्र समावेश हुन्छ, तपाईंको मेमोरी वा सीप पाठ होइन।',
    shareTitle: 'नक्सा आयात / निर्यात',
    sharePlaceholder: 'नक्सा कोड टाँस्नुहोस्…',
    copy: 'नक्सा कोड प्रतिलिपि गर्नुहोस्',
    copied: 'प्रतिलिपि भयो!',
    importMap: 'नक्सा आयात गर्नुहोस्',
    importBtn: 'लोड',
    importEmpty: 'लोड गर्न म्याप कोड टाँस्नुहोस्।',
    importedBadge: 'आयातित म्याप',
    resetToMine: 'मेरो म्यापमा फर्कनुहोस्',
    subtitle: (nodes, clusters) => `${nodes} स्किलहरू ${clusters} श्रेणीहरूमा`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} सँग नक्सा लोड भयो।`
  },
  agents: {
    close: 'एजेन्टहरू बन्द गर्नुहोस्',
    title: 'ट्री स्पन गर्नुहोस्',
    subtitle: 'हालको टर्नको लाइभ सबएजेन्ट गतिविधि।',
    emptyTitle: 'कुनै लाइभ सबएजेन्ट छैनन्',
    emptyDesc: 'टर्नले काम सुम्पँदा चाइल्ड एजेन्टहरूले प्रगति यहाँ स्ट्रिम गर्छन्।',
    running: 'चलिरहेको',
    failed: 'असफल',
    done: 'सम्पन्न',
    streaming: 'स्ट्रिमिङ',
    files: 'फाइलहरू',
    ageNow: 'अहिले',
    moreFiles: count => `+${count} थप फाइलहरू`,
    delegation: index => `प्रतिनिधित्व ${index}`,
    workers: count => `${count} कामदारहरू`,
    workersActive: count => `${count} सक्रिय`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} सक्रिय`,
    failedCount: count => `${count} असफल`,
    toolsCount: count => `${count} उपकरण`,
    filesCount: count => `${count} फाइलहरू`,
    updatedAgo: age => `अपडेट भयो ${age}`,
    ageSeconds: seconds => `${seconds}सेक पहिले`,
    ageMinutes: minutes => `${minutes}मिन पहिले`,
    ageHours: hours => `${hours}घन्टा पहिले`,
    ageDays: days => `${days}दिन पहिले`,
    durationSeconds: seconds => `${seconds}सेक`,
    durationMinutes: (minutes, seconds) => `${minutes}मिन ${seconds}सेक`,
    tokens: value => `${value} टोकन`
  },
  commandCenter: {
    close: 'कमाण्ड सेन्टर बन्द गर्नुहोस्',
    paletteTitle: 'कमाण्ड प्यालेट',
    back: 'पछाडि',
    searchPlaceholder: 'सत्र, दृश्य र कार्यहरू खोज्नुहोस्',
    goTo: 'जानुहोस्',
    goToSession: 'सत्रमा जानुहोस्',
    branches: 'शाखाहरू',
    commands: 'आदेशहरू',
    commandCenter: 'आदेश केन्द्र',
    appearance: 'रूप',
    settings: 'सेटिङहरू',
    changeTheme: 'थिम परिवर्तन गर्नुहोस्',
    changeColorMode: 'रङ मोड परिवर्तन गर्नुहोस्…',
    pets: {
      title: 'पाल्तुहरू',
      placeholder: 'पाल्तुहरू खोज्नुहोस्…',
      loading: 'petdex ग्यालरी लोड हुँदैछ…',
      error: 'petdex ग्यालरीमा पुग्न सकिएन।',
      staleBackend: 'पाल्तुहरू प्रयोग गर्न OpenAmer पुनः सुरु गर्नुहोस् — ब्याकएन्ड यो सुविधाभन्दा पुरानो छ।',
      empty: 'मिल्ने पाल्तुहरू छैनन्।',
      turnOff: 'बन्द गर्नुहोस्',
      turnOn: 'चालु गर्नुहोस्',
      installed: 'स्थापित',
      generatedTag: 'उत्पन्न',
      adoptFailed: 'त्यो पाल्तु अपनाउन सकिएन।',
      toggleFailed: 'पाल्तु टगल गर्न सकिएन।',
      noneAvailable: 'कुनै पाल्तु उपलब्ध छैन — स्थापना गर्न तल एउटा छान्नुहोस्।'
    },
    generatePet: {
      remixConfirmBody: 'यसले यसैलाई सुरुवात बिन्दु बनाएर नयाँ ड्राफ्टहरूको सेट तयार गर्छ। यसले धेरै मिनेट लिन सक्छ।',
      genericError: 'जेनेरेसन असफल भयो — फेरि प्रयास गर्नुहोस् वा सुझाव छान्नुहोस्।',
      referenceImageTooLarge: 'सन्दर्भ तस्बिर धेरै ठूलो छ। 16 MB मुनिको प्रयोग गर्नुहोस्।',
      referenceImageInvalid: 'त्यो सन्दर्भ तस्बिर पढ्न सकिएन। PNG, JPG, WebP, वा GIF प्रयास गर्नुहोस्।',
      adopt: 'अपनाउनुहोस्',
      startOver: 'फेरि सुरु गर्नुहोस्',
      title: 'पाल्तु जनावर बनाउनुहोस्',
      placeholder: 'बनाउन पाल्तु जनावरको वर्णन गर्नुहोस्…',
      promptHint: 'विवरण टाइप गर्नुहोस्, त्यसपछि चार रूपको मस्यौदा बनाउन Enter थिच्नुहोस्।',
      readyHint: 'तपाईंको विवरणबाट चार रूपको मस्यौदा बनाउन Enter थिच्नुहोस्।',
      generate: 'बनाउनुहोस्',
      generating: 'बनाइँदै…',
      retry: 'पुनः प्रयास',
      hatch: 'ह्याच गर्नुहोस्',
      spawning: 'उत्पन्न हुँदै…',
      hatching: 'तपाईंको पाल्तु जनावर ह्याच हुँदैछ…',
      hatchingSub: 'यसलाई जीवन दिइँदै…',
      hatched: 'यो ह्याच भयो!',
      hatchComposing: 'यसलाई जोड्दै…',
      hatchSaving: 'झन्डै भयो…',
      namePlaceholder: 'पाल्तु जनावरको नाम राख्नुहोस्',
      staleBackend: 'पाल्तु जनावर बनाउन OpenAmer अपडेट गर्नुहोस्।',
      backgroundHint: 'तपाईं यो बन्द गर्न सक्नुहुन्छ — सकिएपछि OpenAmer ले तपाईंलाई जानकारी दिनेछ।',
      slowProviderHint: 'यसले केही मिनेट लिन सक्छ',
      remix: 'रिमिक्स',
      remixConfirmTitle: 'यो रूप रिमिक्स गर्ने?',
      hatchRow: (_state, done, total) => `फ्रेम ${done} को ${total} चित्रण गर्दै…`
    },
    installTheme: {
      title: 'थिम स्थापना गर्नुहोस्…',
      pageTitle: 'थिम स्थापना गर्नुहोस्',
      placeholder: 'VS Code Marketplace मा खोज्नुहोस्...',
      loading: 'Marketplace खोजिँदै छ...',
      error: 'Marketplace सम्म पुग्न सकिएन।',
      empty: 'मिल्ने थिमहरू छैनन्।',
      install: 'स्थापना गर्नुहोस्',
      installing: 'स्थापना गर्दै...',
      installed: 'स्थापना भयो',
      installs: count => `${count} इन्स्टल`
    },
    settingsFields: 'सेटिङका फिल्डहरू',
    mcpServers: 'MCP सर्भरहरू',
    archivedChats: 'संग्रहित च्याटहरू',
    sections: {
      maintenance: 'मर्मत',
      sessions: 'सत्रहरू',
      system: 'प्रणाली',
      usage: 'प्रयोग'
    },
    sectionDescriptions: {
      maintenance: 'निदान, ब्याकअप, क्युरेटर, र मेमोरी डाटा',
      sessions: 'सत्रहरू खोज्नुहोस् र व्यवस्थापन गर्नुहोस्',
      system: 'स्थिति, लगहरू, र प्रणाली कार्यहरू',
      usage: 'समयसँगै टोकन, लागत, र सीप गतिविधि'
    },
    nav: {
      newChat: {
        title: 'नयाँ सत्र',
        detail: 'नयाँ सत्र सुरु गर्नुहोस्'
      },
      settings: {
        title: 'सेटिङहरू',
        detail: 'OpenAmer डेस्कटप कन्फिगर गर्नुहोस्'
      },
      skills: {
        title: 'क्षमताहरू',
        detail: 'सीपहरू, उपकरणहरू, र MCP सर्भरहरू'
      },
      messaging: {
        title: 'सन्देश',
        detail: 'Telegram, Slack, Discord, र थप सेटअप गर्नुहोस्'
      },
      artifacts: {
        title: 'आर्टिफ्याक्टहरू',
        detail: 'उत्पन्न आउटपुटहरू ब्राउज गर्नुहोस्'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'सत्र प्यानल',
        detail: 'सत्रहरू खोज्नुहोस्, पिन गर्नुहोस्, र व्यवस्थापन गर्नुहोस्'
      },
      system: {
        title: 'प्रणाली प्यानल',
        detail: 'गेटवे स्थिति, लगहरू, पुनःसुरु/अद्यावधिक'
      },
      usage: {
        title: 'उपयोग प्यानल',
        detail: 'टोकन, लागत, र सीप गतिविधि'
      }
    },
    providerNavigate: 'नेभिगेट गर्नुहोस्',
    providerSessions: 'सत्रहरू',
    refresh: 'रिफ्रेस गर्नुहोस्',
    refreshing: 'रिफ्रेस गर्दै...',
    noResults: 'कुनै मिल्दो नतिजा फेला परेन।',
    pinSession: 'सत्र पिन गर्नुहोस्',
    unpinSession: 'सत्र अनपिन गर्नुहोस्',
    exportSession: 'सत्र निर्यात गर्नुहोस्',
    deleteSession: 'सत्र मेट्नुहोस्',
    noSessions: 'अझै कुनै सत्र छैन।',
    gatewayRunning: 'मेसेजिङ गेटवे चलिरहेको छ',
    gatewayStopped: 'मेसेजिङ गेटवे रोकिएको छ',
    restartGateway: 'गेटवे पुनः सुरु गर्नुहोस्',
    gatewayRestartFailed: 'गेटवे पुनः सुरु गर्न असफल भयो।',
    updateOpenAmer: 'OpenAmer अद्यावधिक गर्नुहोस्',
    actionRunning: 'चलिरहेको',
    actionDone: 'सम्पन्न',
    actionFailed: 'असफल',
    actionStartedWaiting: 'कार्य सुरु भयो, स्थिति पर्खँदै...',
    loadingStatus: 'स्थिति लोड हुँदै...',
    recentLogs: 'हालैका लगहरू',
    noLogs: 'अझै कुनै लग लोड भएको छैन।',
    statSessions: 'सत्रहरू',
    statApiCalls: 'API कलहरू',
    statTokens: 'टोकन भित्र/बाहिर',
    statCost: 'अनुमानित लागत',
    loadingUsage: 'प्रयोग लोड हुँदै...',
    retry: 'पुनः प्रयास',
    dailyTokens: 'दैनिक टोकनहरू',
    input: 'इनपुट',
    output: 'आउटपुट',
    noDailyActivity: 'दैनिक गतिविधि छैन।',
    topModels: 'शीर्ष मोडेलहरू',
    noModelUsage: 'अझै कुनै मोडेल प्रयोग भएको छैन।',
    topSkills: 'शीर्ष सीपहरू',
    noSkillActivity: 'अझै कुनै सीप गतिविधि छैन।',
    logFile: 'लग फाइल',
    logLevel: 'स्तर',
    logSearchPlaceholder: 'लग लाइनहरू फिल्टर गर्नुहोस्...',
    maintenance: {
      runOps: 'निदान',
      doctor: 'डक्टर चलाउनुहोस्',
      doctorDesc: 'इन्स्टल, कन्फिग र प्रदायकहरूको स्वास्थ्य जाँच गर्नुहोस्',
      securityAudit: 'सुरक्षा अडिट',
      securityAuditDesc: 'जोखिमपूर्ण सेटिङका लागि कन्फिग र स्किल स्क्यान गर्नुहोस्',
      backup: 'ब्याकअप बनाउनुहोस्',
      backupDesc: 'कन्फिग, मेमोरी, स्किल र सत्रहरू जिप गर्नुहोस्',
      debugShare: 'डिबग साझा',
      debugShareDesc: 'रिड्याक्टेड रिपोर्ट + लग अपलोड गर्नुहोस्, साझा लिङ्क पाउनुहोस् (६ घण्टामा स्वतः मेटिन्छ)',
      debugShareRunning: 'डिबग रिपोर्ट अपलोड हुँदैछ...',
      debugShareLinks: 'साझा लिङ्कहरू',
      debugShareFailed: 'डिबग साझा असफल भयो',
      copyLink: 'लिङ्क कपी गर्नुहोस्',
      linkCopied: 'लिङ्क कपी भयो',
      curator: 'स्किल क्युरेटर',
      curatorDesc: 'पुराना एजेन्ट-निर्मित स्किलहरू अभिलेख गर्ने पृष्ठभूमि समीक्षा',
      curatorPaused: 'रोकिएको',
      curatorActive: 'सक्रिय',
      curatorDisabled: 'असक्षम',
      curatorNeverRan: 'कहिल्यै चलाइएन',
      pause: 'विराम',
      resume: 'पुनः सुरु',
      runNow: 'अहिले चलाउनुहोस्',
      memoryData: 'मेमोरी डाटा',
      memoryDataDesc: 'प्रत्येक सत्रमा इन्जेक्ट हुने बिल्ट-इन मेमोरी फाइलहरू',
      builtinMemory: 'बिल्ट-इन',
      memoryFile: 'एजेन्ट मेमोरी (MEMORY.md)',
      userFile: 'प्रयोगकर्ता प्रोफाइल (USER.md)',
      empty: 'खाली',
      resetMemory: 'मेमोरी रिसेट गर्नुहोस्',
      resetUser: 'प्रोफाइल रिसेट गर्नुहोस्',
      resetAll: 'दुवै रिसेट गर्नुहोस्',
      resetFailed: 'मेमोरी रिसेट असफल भयो',
      running: 'चलिरहेको छ...',
      viewLog: 'कार्य लग',
      curatorLastRun: when => `अन्तिम चलाएको ${when}`,
      memoryProvider: name => `सक्रिय प्रदाता: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} मेटाउनुहोस्? यो पूर्ववत गर्न सकिँदैन।`,
      resetDone: files => `${files} मेटाइयो।`,
      actionStarted: name => `${name} सुरु भयो — लग अनुगमन गर्दै...`,
      actionFailed: name => `${name} सुरु गर्न असफल`
    },
    startInBranch: branch => `नयाँ वार्तालाप ${branch} मा`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · सक्रिय सत्र ${count}`,
    days: count => `${count}दिन`,
    actualCost: cost => `वास्तविक ${cost}`,
    noUsage: period => `पछिल्लो ${period} दिनमा कुनै प्रयोग छैन।`,
    actions: count => `${count} कार्यहरू`
  },
  messaging: {
    search: 'मेसेजिङ खोज्नुहोस्...',
    loading: 'मेसेजिङ प्लेटफर्महरू लोड हुँदैछन्...',
    loadFailed: 'मेसेजिङ प्लेटफर्महरू लोड हुन असफल भए',
    states: {
      connected: 'जडान भयो',
      connecting: 'जोडिँदै',
      disabled: 'निष्क्रिय',
      fatal: 'त्रुटि',
      gateway_stopped: 'सन्देश गेटवे रोकियो',
      not_configured: 'सेटअप आवश्यक',
      pending_restart: 'रिस्टार्ट आवश्यक',
      retrying: 'पुनः प्रयास गर्दै',
      startup_failed: 'सुरु हुन असफल'
    },
    unknown: 'अज्ञात',
    hintPendingRestart: 'यो परिवर्तन लागू गर्न स्टेटस बारबाट गेटवे रिस्टार्ट गर्नुहोस्।',
    hintGatewayStopped: 'जोडिन स्टेटस बारबाट गेटवे सुरु गर्नुहोस्।',
    credentialsSet: 'प्रमाण सेट गरियो',
    needsSetup: 'सेटअप आवश्यक',
    gatewayStopped: 'सन्देश गेटवे रोकियो',
    getCredentials: 'आफ्ना प्रमाणहरू प्राप्त गर्नुहोस्',
    openSetupGuide: 'सेटअप गाइड खोल्नुहोस्',
    required: 'आवश्यक',
    recommended: 'सिफारिस गरिएको',
    noTokenNeeded:
      'यो प्लेटफर्मलाई यहाँ टोकन आवश्यक पर्दैन। माथिको सेटअप गाइड प्रयोग गर्नुहोस्, त्यसपछि तल सक्षम गर्नुहोस्।',
    enabled: 'सक्षम',
    disabled: 'निष्क्रिय',
    unsavedChanges: 'सुरक्षित नगरिएका परिवर्तनहरू',
    saving: 'सुरक्षित गर्दै...',
    saveChanges: 'परिवर्तनहरू सुरक्षित गर्नुहोस्',
    saved: 'सुरक्षित गरियो',
    replaceValue: 'हालको मान प्रतिस्थापन गर्नुहोस्',
    openDocs: 'डकुमेन्टहरू खोल्नुहोस्',
    restartToApply: 'यो परिवर्तन गेटवे पुनः सुरु भएपछि लागू हुन्छ।',
    restartToReconnect: 'नयाँ क्रेडेन्सियलहरू गेटवे पुनः सुरु भएपछि लागू हुन्छन्।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'बोट टोकन',
        help: '@BotFather सँग बोट बनाउनुहोस्, त्यसपछि यसले दिने टोकन टाँस्नुहोस्।',
        placeholder: 'Telegram बोट टोकन टाँस्नुहोस्'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'अनुमत Telegram प्रयोगकर्ता ID हरू',
        help: 'सिफारिस गरिएको। @userinfobot बाट कमाले छुट्याइएका संख्यात्मक ID हरू। यो बिना, जो कोहीले तपाईंको बोटलाई DM गर्न सक्छ।'
      },
      TELEGRAM_PROXY: {
        label: 'प्रोक्सी URL',
        help: 'Telegram अवरुद्ध भएका नेटवर्कहरूमा मात्र आवश्यक।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'बोट टोकन',
        help: 'Discord Developer Portal मा एउटा एप्लिकेसन बनाउनुहोस्, बोट थप्नुहोस्, त्यसपछि यसको टोकन टाँस्नुहोस्।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'अनुमत Discord प्रयोगकर्ता ID हरू',
        help: 'सिफारिस गरिएको। कमाले छुट्याइएका Discord प्रयोगकर्ता ID हरू।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'जवाफ शैली',
        help: 'पहिलो, सबै, वा बन्द।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'सबै Discord प्रयोगकर्तालाई अनुमति दिनुहोस्',
        help: 'विकासका लागि मात्र। सत्य हुँदा, जो कोहीले पनि अनुमति-सूची बिना बोटलाई DM गर्न सक्छ।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'गृह च्यानल ID',
        help: 'बोटले सक्रिय सन्देशहरू (cron आउटपुट, रिमाइन्डरहरू) पठाउने च्यानल।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'गृह च्यानल नाम',
        help: 'लग र स्थिति आउटपुटमा गृह च्यानलको देखाइने नाम।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'सबै iMessage प्रयोगकर्तालाई अनुमति दिनुहोस्',
        help: 'सत्य हुँदा, BlueBubbles अनुमति-सूची छोड्नुहोस्।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'सबै Mattermost प्रयोगकर्तालाई अनुमति दिनुहोस्'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'गृह च्यानल'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'सबै QQ प्रयोगकर्तालाई अनुमति दिनुहोस्'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ गृह च्यानल',
        help: 'cron डेलिभरीका लागि पूर्वनिर्धारित च्यानल वा समूह।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ गृह च्यानल नाम'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack बोट टोकन',
        help: 'Slack एप इन्स्टल गरेपछि OAuth & Permissions बाट बोट टोकन प्रयोग गर्नुहोस्।',
        placeholder: 'Slack बोट टोकन टाँस्नुहोस्'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack एप टोकन',
        help: 'Socket Mode का लागि आवश्यक app-level token प्रयोग गर्नुहोस्।',
        placeholder: 'Slack app token टाँस्नुहोस्'
      },
      SIGNAL_ACCOUNT: {
        help: 'तपाईंको signal-cli ब्रिजमा दर्ता भएको नम्बर।',
        label: 'फोन नम्बर'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'अनुमति प्राप्त Signal प्रयोगकर्ताहरू',
        help: 'सिफारिस गरिएको। अल्पविरामले छुट्याइएका Signal पहिचानकर्ताहरू।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ब्रिज सक्षम गर्नुहोस्',
        help: 'तलको टगलले स्वतः सेट गर्छ। आवश्यक छ भन्ने थाहा नभएसम्म यसलाई नछुनुहोस्।'
      },
      WHATSAPP_MODE: {
        label: 'ब्रिज मोड'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'अनुमति प्राप्त WhatsApp प्रयोगकर्ताहरू',
        help: 'सिफारिस गरिएको। अल्पविरामले छुट्याइएका फोन नम्बर वा WhatsApp ID हरू।'
      },
      SLACK_ALLOWED_USERS: {
        label: 'अनुमत Slack प्रयोगकर्ता IDहरू',
        help: 'सिफारिस गरिएको। अल्पविरामले छुट्याइएका Slack प्रयोगकर्ता IDहरू।'
      },
      MATTERMOST_URL: {
        label: 'सर्भर URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'बोट टोकन'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'अनुमत प्रयोगकर्ता IDहरू',
        help: 'सिफारिस गरिएको। अल्पविरामले छुट्याइएका Mattermost प्रयोगकर्ता IDहरू।'
      },
      MATRIX_HOMESERVER: {
        label: 'होमसर्भर URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'पहुँच टोकन'
      },
      MATRIX_USER_ID: {
        label: 'बोट प्रयोगकर्ता ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'अनुमत Matrix प्रयोगकर्ता IDहरू',
        help: 'सिफारिस गरिएको। @user:server ढाँचामा अल्पविरामले छुट्याइएका प्रयोगकर्ता IDहरू।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ब्रिज URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'चालु signal-cli REST ब्रिजको URL।'
      }
    },
    advanced: count => `उन्नत (${count})`,
    clearField: key => `${key} सफा गर्नुहोस्`,
    enableAria: name => `${name} सक्षम गर्नुहोस्`,
    disableAria: name => `${name} अक्षम गर्नुहोस्`,
    platformEnabled: name => `${name} सक्षम भयो`,
    platformDisabled: name => `${name} अक्षम भयो`,
    setupSaved: name => `${name} सेटअप सुरक्षित भयो`,
    keyCleared: key => `${key} सफा भयो`,
    setupUpdated: name => `${name} सेटअप अपडेट भयो।`,
    failedUpdate: name => `${name} अपडेट गर्न असफल`,
    failedSave: name => `${name} सुरक्षित गर्न असफल`,
    failedClear: key => `${key} सफा गर्न असफल`,
    platformIntro: {}
  },
  webhooks: {
    search: 'वेबहुकहरू खोज्नुहोस्...',
    loading: 'वेबहुकहरू लोड हुँदैछन्...',
    loadFailed: 'वेबहुकहरू लोड हुन असफल भए',
    hint: 'रिसिभर चलिरहेपछि सदस्यता परिवर्तनहरू हट-रिलोड हुन्छन्। अक्षम सदस्यताहरूले आउँदा घटनाहरू अस्वीकार गर्छन्।',
    empty: 'अहिलेसम्म कुनै वेबहुक सदस्यता छैन।',
    disabledTitle: 'वेबहुक रिसिभर अक्षम गरिएको',
    disabledBody:
      'वेबहुकहरू आफ्नै गेटवे प्लेटफर्म हुन्। आउँदा HTTP घटनाहरू स्वीकार गर्न यहाँ सक्षम गर्नुहोस्; सदस्यताले Telegram, Discord, Slack वा अन्य च्यानलमा पुर्‍याउँदा मात्र च्याट च्यानलहरू आवश्यक हुन्छन्।',
    enable: 'वेबहुकहरू सक्षम गर्नुहोस्',
    enabling: 'सक्षम गर्दै...',
    enableRow: 'सक्षम गर्नुहोस्',
    disableRow: 'अक्षम गर्नुहोस्',
    delete: 'मेट्नुहोस्',
    deleting: 'मेट्दै...',
    deleted: 'वेबहुक मेटियो',
    deleteTitle: 'वेबहुक मेट्नुहोस्',
    deleteDescPrefix: 'यसले स्थायी रूपमा हटाउनेछ',
    deleteDescSuffix: '. यो फिर्ता गर्न सकिँदैन।',
    newSubscription: 'नयाँ सदस्यता',
    restarting: 'गेटवे पुनः सुरु हुँदै...',
    restartNeeded: 'वेबहुकहरू सक्षम छन्, तर रिसीभर अनलाइन हुनु अघि गेटवे पुनः सुरु गर्न आवश्यक छ।',
    restartGateway: 'गेटवे पुनः सुरु गर्नुहोस्',
    restartingGateway: 'पुनः सुरु हुँदै...',
    enabledRestarting: 'वेबहुकहरू सक्षम; गेटवे पुनः सुरु हुँदै...',
    all: '(सबै)',
    deliverOnly: 'मात्र डेलिभर गर्नुहोस्',
    createdTitle: 'सदस्यता सिर्जना भयो',
    createdSecretHint: 'गोप्य कोड अहिले कपी गर्नुहोस् — यो एक पटक मात्र देखाइन्छ।',
    webhookUrl: 'वेबहुक URL',
    secretOnce: 'गोप्य कोड (एक पटक देखाइन्छ)',
    done: 'सम्पन्न',
    fieldName: 'नाम',
    fieldNamePlaceholder: 'जस्तै: github-push',
    fieldDescription: 'विवरण',
    fieldDescriptionPlaceholder: 'यो वेबहुकले के गर्छ (वैकल्पिक)',
    fieldEvents: 'घटनाहरू',
    fieldEventsPlaceholder: 'अल्पविरामले छुट्याइएको, सबैका लागि खाली छोड्नुहोस्',
    fieldSkills: 'सीपहरू',
    fieldSkillsPlaceholder: 'अल्पविरामले छुट्याइएका सीप नामहरू (वैकल्पिक)',
    fieldDeliver: 'पठाउने ठाउँ',
    fieldDeliverOnly: 'पेलोड मात्र पठाउनुहोस्',
    fieldPrompt: 'प्रम्प्ट',
    fieldPromptPlaceholder: 'यो वेबहुक सक्रिय हुँदा एजेन्टका लागि निर्देशनहरू (वैकल्पिक)',
    nameRequired: 'नाम आवश्यक छ',
    create: 'सिर्जना गर्नुहोस्',
    creating: 'सिर्जना हुँदैछ...',
    created: 'सिर्जना गरियो',
    copy: 'प्रतिलिपि',
    deliverOptions: {
      log: 'लग',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'इमेल',
      github_comment: 'GitHub टिप्पणी'
    },
    subscriptions: (count: number) => `सदस्यताहरू (${count})`,
    enabled: (name: string) => `सक्षम: "${name}"`,
    disabled: (name: string) => `अक्षम: "${name}"`,
    deleteFailed: (name: string) => `"${name}" मेट्न असफल`,
    toggleFailed: (name: string) => `"${name}" अद्यावधिक गर्न असफल`,
    restartFailed: (detail: string) => `गेटवे पुनः सुरु असफल${detail}`,
    createFailed: (detail: string) => `सिर्जना गर्न असफल: ${detail}`
  },
  profiles: {
    renameMenu: 'नाम बदल्नुहोस्…',
    editSoul: 'SOUL.md सम्पादन गर्नुहोस्…',
    copySetup: 'सेटअप प्रतिलिपि गर्नुहोस्',
    copying: 'प्रतिलिपि गर्दै...',
    modelLabel: 'मोडेल',
    skillsLabel: 'सीपहरू',
    notSet: 'सेट गरिएको छैन',
    soulDesc: 'यो प्रोफाइलमा समावेश गरिएका सिस्टम प्रम्प्ट र व्यक्तित्व निर्देशनहरू।',
    soulOptional: 'वैकल्पिक',
    soulPlaceholderCloned: 'क्लोन गरिएको',
    soulPlaceholderEmpty: 'खाली',
    unsavedChanges: 'सुरक्षित नगरिएका परिवर्तनहरू',
    loadingSoul: 'SOUL.md लोड गर्दै...',
    emptySoul: 'खाली SOUL.md — व्यक्तित्व लेख्न सुरु गर्नुहोस्...',
    saving: 'सुरक्षित गर्दै...',
    saveSoul: 'SOUL.md सुरक्षित गर्नुहोस्',
    deleteTitle: 'प्रोफाइल मेटाउने?',
    deleteDescPrefix: 'यसले मेटाउनेछ',
    deleteDescMid: 'र यसको',
    deleteDescSuffix: 'डाइरेक्टरी हटाउनेछ। यो पूर्ववत गर्न सकिँदैन।',
    deleting: 'मेट्दै...',
    createDesc: 'प्रोफाइलहरू स्वतन्त्र OpenAmer वातावरण हुन्: छुट्टै कन्फिग, स्किलहरू, र SOUL.md।',
    nameLabel: 'नाम',
    cloneFrom: 'बाट क्लोन गर्नुहोस्',
    cloneFromNone: 'कुनै होइन (खाली)',
    cloneFromDesc: 'चयन गरिएको स्रोत प्रोफाइलबाट कन्फिग, स्किलहरू, र SOUL.md प्रतिलिपि गर्छ।',
    cloneFromDefault: 'पूर्वनिर्धारितबाट क्लोन गर्नुहोस्',
    cloneFromDefaultDesc: 'तपाईंको पूर्वनिर्धारित प्रोफाइलबाट कन्फिग, स्किलहरू, र SOUL.md प्रतिलिपि गर्नुहोस्।',
    nameRequired: 'नाम आवश्यक छ।',
    creating: 'सिर्जना गर्दै...',
    createAction: 'प्रोफाइल सिर्जना गर्नुहोस्',
    renameTitle: 'प्रोफाइल पुनःनामकरण गर्नुहोस्',
    renameDescPrefix: 'पुनःनामकरणले प्रोफाइल डाइरेक्टरी र कुनै पनि र्यापर स्क्रिप्टहरूमा अद्यावधिक गर्छ',
    renameDescSuffix: '।',
    newNameLabel: 'नयाँ नाम',
    renaming: 'पुनःनामकरण गर्दै...',
    created: 'प्रोफाइल सिर्जना भयो',
    renamed: 'प्रोफाइल पुनःनामकरण भयो',
    deleted: 'प्रोफाइल मेटियो',
    setupCopied: 'सेटअप आदेश प्रतिलिपि गरियो',
    soulSaved: 'SOUL.md सुरक्षित गरियो',
    failedLoad: 'प्रोफाइलहरू लोड गर्न असफल',
    failedDelete: 'प्रोफाइल मेटाउन असफल',
    failedCopy: 'सेटअप आदेश प्रतिलिपि गर्न असफल',
    failedLoadSoul: 'SOUL.md लोड गर्न असफल',
    failedSaveSoul: 'SOUL.md सुरक्षित गर्न असफल',
    failedCreate: 'प्रोफाइल सिर्जना गर्न असफल',
    failedRename: 'प्रोफाइल नाम परिवर्तन गर्न असफल',
    close: 'प्रोफाइलहरू बन्द गर्नुहोस्',
    nameHint: 'साना अक्षर, अंक, हाइफन र अन्डरस्कोर। अक्षर वा अंकबाट सुरु हुनुपर्छ।',
    title: 'प्रोफाइलहरू',
    search: 'प्रोफाइलहरू खोज्नुहोस्...',
    loading: 'प्रोफाइलहरू लोड हुँदैछन्...',
    newProfile: 'नयाँ प्रोफाइल',
    allProfiles: 'सबै प्रोफाइलहरू',
    showAllProfiles: 'सबै प्रोफाइलहरू देखाउनुहोस्',
    manageProfiles: 'प्रोफाइलहरू व्यवस्थापन गर्नुहोस्…',
    color: 'रङ…',
    autoColor: 'स्वतः',
    noProfiles: 'अहिलेसम्म कुनै प्रोफाइल छैन।',
    selectPrompt: 'विवरण हेर्न प्रोफाइल चयन गर्नुहोस्।',
    refresh: 'प्रोफाइलहरू रिफ्रेस गर्नुहोस्',
    refreshing: 'प्रोफाइलहरू रिफ्रेस गर्दै',
    default: 'वातावरण',
    env: 'पूर्वनिर्धारित',
    defaultBadge: 'पूर्वनिर्धारित',
    rename: 'नाम बदल्नुहोस्',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} मा स्विच गर्नुहोस्`,
    actionsFor: name => `${name} को लागि कार्यहरू`,
    colorFor: name => `${name} को लागि रंग`,
    setColor: color => `रंग ${color} सेट गर्नुहोस्`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `यस प्रोफाइलको लागि प्रणाली प्रम्प्ट / व्यक्तित्व।
खाली छोड्नुहोस् ${mode} डिफल्ट राख्न।`,
    invalidName: hint => `अमान्य नाम। ${hint}`
  },
  cron: {
    close: 'क्रोन बन्द गर्नुहोस्',
    title: 'अनुसूचित कार्यहरू',
    search: 'क्रोन कार्यहरू खोज्नुहोस्...',
    loading: 'क्रोन कार्यहरू लोड हुँदैछन्...',
    states: {
      enabled: 'सक्षम',
      scheduled: 'अनुसूचित',
      running: 'चलिरहेको',
      paused: 'रोकिएको',
      disabled: 'अक्षम',
      error: 'त्रुटि',
      completed: 'सम्पन्न'
    },
    deliveryLabels: {
      local: 'यो डेस्कटप',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'इमेल'
    },
    scheduleLabels: {
      daily: 'दैनिक',
      weekdays: 'कार्यदिनहरू',
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      hourly: 'प्रति घण्टा',
      'every-15-minutes': 'प्रत्येक 15 मिनेट',
      custom: 'अनुकूल'
    },
    scheduleHints: {
      daily: 'प्रत्येक दिन बिहान 9:00 बजे',
      weekdays: 'सोमबारदेखि शुक्रबारसम्म बिहान 9:00 बजे',
      weekly: 'प्रत्येक सोमबार बिहान 9:00 बजे',
      monthly: 'प्रत्येक महिनाको पहिलो दिन बिहान 9:00 बजे',
      hourly: 'प्रत्येक घण्टाको सुरुमा',
      'every-15-minutes': 'प्रत्येक 15 मिनेट',
      custom: 'Cron सिन्ट्याक्स वा प्राकृतिक भाषा'
    },
    days: {
      '0': 'आइतबार',
      '1': 'सोमबार',
      '2': 'मंगलबार',
      '3': 'बुधबार',
      '4': 'बिहीबार',
      '5': 'शुक्रबार',
      '6': 'शनिबार',
      '7': 'आइतबार'
    },
    topOfHour: 'हरेक घण्टाको सुरुमा',
    newCron: 'नयाँ क्रोन',
    emptyDescNew:
      'क्रोन अभिव्यक्तिमा प्रम्प्ट चलाउन तालिका बनाउनुहोस्। OpenAmer ले यसलाई चलाएर नतिजा तपाईंले छान्नुभएको गन्तव्यमा पुर्‍याउनेछ।',
    emptyDescSearch: 'अझ फराकिलो खोज प्रयास गर्नुहोस्।',
    emptyTitleNew: 'अझै कुनै तालिकाबद्ध कार्य छैन',
    emptyTitleSearch: 'कुनै मिल्दो भेटिएन',
    last: 'अन्तिम:',
    next: 'अर्को:',
    noRuns: 'अझै कुनै रन छैन',
    manage: 'व्यवस्थापन',
    showRuns: 'रनहरू देखाउनुहोस्',
    hideRuns: 'रनहरू लुकाउनुहोस्',
    runHistory: 'रन इतिहास',
    actionsTitle: 'क्रोन कार्य क्रियाहरू',
    resume: 'क्रोन पुनः सुरु गर्नुहोस्',
    pause: 'क्रोन रोक्नुहोस्',
    resumeTitle: 'पुनः सुरु गर्नुहोस्',
    pauseTitle: 'रोक्नुहोस्',
    triggerNow: 'अहिले ट्रिगर गर्नुहोस्',
    edit: 'क्रोन सम्पादन गर्नुहोस्',
    deleteTitle: 'क्रोन कार्य मेट्ने?',
    deleteDescPrefix: 'यसले हटाउनेछ',
    deleteDescSuffix: 'स्थायी रूपमा। यसले तुरुन्तै चल्न रोक्नेछ।',
    deleting: 'मेट्दै...',
    resumed: 'क्रोन पुनः सुरु भयो',
    paused: 'क्रोन रोकियो',
    triggered: 'क्रोन ट्रिगर भयो',
    deleted: 'क्रोन मेटियो',
    created: 'क्रोन सिर्जना भयो',
    updated: 'क्रोन अद्यावधिक भयो',
    failedLoad: 'क्रोन कार्यहरू लोड गर्न सकिएन',
    failedUpdate: 'क्रोन कार्य अद्यावधिक गर्न सकिएन',
    failedTrigger: 'क्रोन कार्य ट्रिगर गर्न सकिएन',
    failedDelete: 'क्रोन कार्य मेट्न सकिएन',
    failedSave: 'क्रोन कार्य सुरक्षित गर्न असफल',
    editTitle: 'क्रोन कार्य सम्पादन गर्नुहोस्',
    createTitle: 'नयाँ क्रोन कार्य',
    editDesc: 'तालिका, प्रॉम्प्ट, वा डेलिभरी लक्ष्य अद्यावधिक गर्नुहोस्। परिवर्तन अर्को रनमा लागू हुन्छन्।',
    createDesc:
      'प्रॉम्प्ट स्वचालित रूपमा चलाउन तालिका बनाउनुहोस्। क्रोन सिन्ट्याक्स वा "हरेक १५ मिनेट" जस्तो स्वाभाविक वाक्यांश प्रयोग गर्नुहोस्।',
    nameLabel: 'नाम',
    namePlaceholder: 'बिहानको ब्रिफिङ',
    promptLabel: 'प्रॉम्प्ट',
    promptPlaceholder: 'मेरा नपढिएका Slack थ्रेडहरूको सारांश बनाउनुहोस् र शीर्ष ५ मलाई इमेल गर्नुहोस्...',
    frequencyLabel: 'आवृत्ति',
    deliverLabel: 'पठाउने स्थान',
    deliverNeedsHomeChannel: 'पहिले होम च्यानल सेट गर्नुहोस्',
    modelLabel: 'मोडेल',
    modelDefault: 'पूर्वनिर्धारित (ग्लोबल मोडेल)',
    customScheduleLabel: 'अनुकूलित तालिका',
    customPlaceholder: '0 9 * * * वा कार्यदिनहरूमा बिहान ९ बजे',
    customHint: 'क्रोन अभिव्यक्ति, वा "हरेक घण्टा" वा "कार्यदिनहरूमा बिहान ९ बजे" जस्ता वाक्यांशहरू।',
    optional: 'वैकल्पिक',
    promptRequired: 'प्रॉम्प्ट आवश्यक छ।',
    promptScheduleRequired: 'प्रॉम्प्ट र तालिका आवश्यक छन्।',
    scheduleRequired: 'तालिका आवश्यक छ।',
    scriptOnlyEditHint: 'स्क्रिप्ट-मात्र जोब (AI प्रम्प्ट छैन)। जोब आईडी:',
    saveChanges: 'परिवर्तन बचत गर्नुहोस्',
    createAction: 'क्रोन सिर्जना गर्नुहोस्',
    tabs: {
      jobs: 'जोबहरू',
      blueprints: 'ब्लुप्रिन्टहरू'
    },
    blueprints: {
      tab: 'ब्लुप्रिन्टहरू',
      startFrom: 'यसबाट सुरु गर्नुहोस्',
      custom: 'अनुकूल',
      subtitle: 'तयार स्वचालनहरू',
      dialogDesc: 'विवरण भर्नुहोस् र तालिका मिलाउनुहोस्।',
      scheduleIt: 'तालिका बनाउनुहोस्',
      scheduling: 'तालिका बनाइँदै...',
      scheduled: 'ब्लुप्रिन्ट तालिकाबद्ध भयो',
      loading: 'ब्लुप्रिन्टहरू लोड हुँदै...',
      failedLoad: 'ब्लुप्रिन्टहरू लोड गर्न असफल भयो',
      emptyTitle: 'कुनै ब्लुप्रिन्ट उपलब्ध छैन',
      emptyDesc: 'यो ब्याकेन्डमा कुनै स्वचालन ब्लुप्रिन्ट उपलब्ध छैन।'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `दिन ${value}`,
    everyDayAt: time => `प्रतिदिन ${time} मा`,
    weekdaysAt: time => `कार्यदिवसहरूमा ${time}`,
    everyDayOfWeekAt: (day, time) => `प्रति ${day} मा ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `मासिक दिन ${dayOfMonth} मा ${time}`,
    everyHourAt: minute => `प्रति घण्टा :${minute} मा`,
    actionsFor: title => `${title} को लागि कार्यहरू`,
    runOk: 'ठीक छ',
    runFailed: 'असफल'
  },
  artifacts: {
    search: 'आर्टिफ्याक्टहरू खोज्नुहोस्...',
    refresh: 'आर्टिफ्याक्टहरू रिफ्रेस गर्नुहोस्',
    refreshing: 'आर्टिफ्याक्टहरू रिफ्रेस गर्दै',
    indexing: 'हालैको सत्रका आर्टिफ्याक्टहरू इन्डेक्स गर्दै',
    tabAll: 'सबै',
    tabImages: 'छविहरू',
    tabFiles: 'फाइलहरू',
    tabLinks: 'लिङ्कहरू',
    noArtifactsTitle: 'कुनै आर्टिफ्याक्ट भेटिएन',
    noArtifactsDesc: 'सत्रले उत्पादन गर्दै जाँदा उत्पन्न छविहरू र फाइल आउटपुटहरू यहाँ देखिनेछन्।',
    failedLoad: 'आर्टिफ्याक्टहरू लोड हुन असफल भए',
    openFailed: 'खोल्न असफल भयो',
    itemsImage: 'छविहरू',
    itemsLink: 'लिङ्कहरू',
    itemsFile: 'फाइलहरू',
    itemsGeneric: 'वस्तुहरू',
    zero: '०',
    colTitleLink: 'लिङ्क शीर्षक',
    colTitleFile: 'नाम',
    colTitleDefault: 'शीर्षक / नाम',
    colLocationLink: 'URL',
    colLocationFile: 'पाथ',
    colLocationDefault: 'स्थान',
    colSession: 'सत्र',
    kindImage: 'छवि',
    kindFile: 'फाइल',
    kindLink: 'लिङ्क',
    chat: 'च्याट',
    copyUrl: 'URL प्रतिलिपि गर्नुहोस्',
    copyPath: 'पथ प्रतिलिपि गर्नुहोस्',
    rangeOf: (start, end, total) => `${start}-${end} का ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} पृष्ठ ${page} मा जानुहोस्`
  },
  sidebar: {
    nav: {
      'new-session': 'नयाँ सत्र',
      skills: 'क्षमताहरू',
      messaging: 'सन्देश आदानप्रदान',
      artifacts: 'आर्टिफ्याक्टहरू'
    },
    searchAria: 'सत्रहरू खोज्नुहोस्',
    searchPlaceholder: 'सत्रहरू खोज्नुहोस्…',
    clearSearch: 'खोज मेटाउनुहोस्',
    results: 'नतिजाहरू',
    pinned: 'पिन गरिएका',
    sessions: 'सत्रहरू',
    cronJobs: 'क्रोन कार्यहरू',
    groupAriaGrouped: 'सत्रहरूलाई एउटै सूचीका रूपमा देखाउनुहोस्',
    projects: {
      ideaPlaceholder: 'यो परियोजना केको बारेमा हो? (IDEA.md मा सुरक्षित)',
      ideaGenerate: 'विचार बनाउनुहोस्',
      ideaGenerating: 'उत्पन्न गर्दै…',
      ideaShuffle: 'टेम्प्लेटहरू मिसाउनुहोस्',
      noFolders: 'अझै कुनै फोल्डर थपिएको छैन।',
      addFolder: 'फोल्डर थप्नुहोस्',
      primaryBadge: 'प्राथमिक',
      removeFolder: 'हटाउनुहोस्',
      create: 'सिर्जना गर्नुहोस्',
      menu: 'परियोजना कार्यहरू',
      menuRename: 'नाम बदल्नुहोस्',
      menuAppearance: 'रूप',
      noColor: 'रङ छैन',
      menuAddFolder: 'फोल्डर थप्नुहोस्',
      menuSetActive: 'सक्रिय बनाउनुहोस्',
      menuDelete: 'मेटाउनुहोस्',
      reveal: 'फोल्डरमा देखाउनुहोस्',
      copyPath: 'पथ प्रतिलिपि गर्नुहोस्',
      removeFromSidebar: 'साइडबारबाट लुकाउनुहोस्',
      createFailed: 'परियोजना सिर्जना गर्न सकिएन',
      sectionLabel: 'परियोजनाहरू',
      newButton: 'नयाँ परियोजना',
      createTitle: 'नयाँ परियोजना',
      createDesc: 'कार्यस्थानको नाम राख्नुहोस् र एक वा बढी फोल्डरहरू थप्नुहोस्।',
      renameTitle: 'परियोजना पुनःनाम गर्नुहोस्',
      addFolderTitle: 'फोल्डर थप्नुहोस्',
      namePlaceholder: 'जस्तै: Skunkworks',
      foldersLabel: 'फोल्डरहरू',
      ideaLabel: 'विचार',
      staleBackend:
        'परियोजनाहरू सिर्जना गर्न OpenAmer ब्याकइन्ड अद्यावधिक गर्नुहोस् — तपाईंको ब्याकइन्ड यो डेस्कटप एपभन्दा पुरानो छ (सेटिङहरू → अद्यावधिकहरू → ब्याकइन्ड)।',
      deleteConfirm: 'यसले सहेजिएको परियोजना OpenAmer बाट हटाउँछ। फाइलहरू, git रिपोहरू र वर्कट्रीहरू अछुत रहन्छन्।',
      startWork: 'नयाँ वर्कट्री',
      newWorktreeTitle: 'नयाँ वर्कट्री',
      newWorktreeDesc: 'यो वर्कट्रीका लागि शाखाको नाम दिनुहोस्।',
      branchPlaceholder: 'जस्तै: my-feature',
      baseBranchPlaceholder: 'शाखाहरू खोज्नुहोस्…',
      baseBranchNone: 'कुनै शाखा भेटिएन',
      startWorkFailed: 'वर्कट्री सिर्जना गर्न सकिएन',
      convertBranch: 'शाखा रूपान्तरण गर्नुहोस्…',
      convertBranchTitle: 'शाखा रूपान्तरण गर्नुहोस्',
      convertBranchDesc: 'चेकआउट गरिएका शाखाहरू खोल्नुहोस्, वा खाली शाखाका लागि वर्कट्री सिर्जना गर्नुहोस्।',
      convertBranchPlaceholder: 'शाखाहरू खोज्नुहोस्…',
      convertBranchInstead: 'अवस्थित शाखा रूपान्तरण गर्नुहोस्',
      branchOpenExisting: 'खोल्नुहोस्',
      branchSwitchHome: 'होममा स्विच गर्नुहोस्',
      branchCreateWorktree: 'नयाँ वर्कट्री',
      branchesLoading: 'शाखाहरू लोड हुँदै…',
      noBranches: 'कुनै शाखा भेटिएन',
      removeWorktree: 'वर्कट्री हटाउनुहोस्',
      removeWorktreeFailed: 'वर्कट्री हटाउन सकिएन (कमिट नगरिएका परिवर्तनहरू?)',
      removeWorktreeConfirm:
        'यसलाई git बाट हटाउनुहोस् (वर्कट्री डाइरेक्टरी मेट्छ; ब्रान्च रहन्छ), वा साइडबारबाट लेन लुकाएर वर्कट्री डिस्कमा राख्नुहोस्।',
      removeWorktreeDirty:
        'यो वर्कट्रीमा कमिट नगरिएका परिवर्तनहरू छन्। जबरजस्ती हटाउनुहोस् (ती परिवर्तनहरू खारेज गर्छ), वा लेन मात्र लुकाएर डिस्कमा राख्नुहोस्।',
      forceRemove: 'जबरजस्ती हटाउनुहोस्',
      back: 'सबै प्रोजेक्टहरू',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} खोल्नुहोस्`,
      reorder: label => `${label} पुनः क्रमबद्ध गर्नुहोस्`,
      toggle: label => `${label} सत्रहरू टगल गर्नुहोस्`
    },
    groupAriaUngrouped: 'कार्यस्थान अनुसार सत्रहरू समूह गर्नुहोस्',
    showProjects: 'परियोजनाहरू देखाउनुहोस्',
    showSessions: 'सत्रहरू देखाउनुहोस्',
    groupTitleGrouped: 'सत्रहरू असमूह गर्नुहोस्',
    groupTitleUngrouped: 'कार्यस्थानद्वारा समूह गर्नुहोस्',
    allPinned: 'यहाँ सबै पिन गरिएका छन्। हालैका सूचीमा देखाउन च्याट अनपिन गर्नुहोस्।',
    shiftClickHint: 'पिन गर्न च्याटमा Shift-क्लिक गर्नुहोस्',
    noWorkspace: 'कुनै कार्यस्थान छैन',
    noProject: 'कुनै परियोजना छैन',
    projectEmpty: 'अझै कुनै सत्र छैन',
    noSessions: 'अझै कुनै सत्र छैन',
    loading: 'लोड हुँदैछ…',
    loadMore: 'थप लोड गर्नुहोस्',
    row: {
      pin: 'पिन गर्नुहोस्',
      unpin: 'अनपिन गर्नुहोस्',
      copyId: 'ID कपी गर्नुहोस्',
      export: 'निर्यात गर्नुहोस्',
      branchFrom: 'ब्रान्च',
      rename: 'नाम बदल्नुहोस्',
      archive: 'आर्काइभ गर्नुहोस्',
      newWindow: 'नयाँ विन्डो',
      hideTabBar: 'ट्याब बार लुकाउनुहोस्',
      openInNewTab: 'नयाँ ट्याबमा खोल्नुहोस्',
      openInSplit: 'स्प्लिटमा खोल्नुहोस्',
      copyIdFailed: 'सत्र ID कपी गर्न सकिएन',
      sessionActions: 'सत्र कार्यहरू',
      sessionRunning: 'सत्र चल्दै छ',
      needsInput: 'तपाईंको इनपुट चाहिन्छ',
      waitingForAnswer: 'तपाईंको जवाफ पर्खँदै',
      finishedUnread: 'सम्पन्न — नपढिएको',
      backgroundRunning: 'पृष्ठभूमि कार्य चल्दै छ',
      renamed: 'नाम परिवर्तन भयो',
      renameFailed: 'नाम परिवर्तन असफल भयो',
      renameTitle: 'सत्र नाम परिवर्तन',
      renameDesc: 'यो कुराकानीलाई सम्झनलायक शीर्षक दिनुहोस्। खाली छोड्नुहोस् भने हटाइन्छ।',
      untitledPlaceholder: 'शीर्षकविहीन सत्र',
      ageNow: 'अहिले',
      ageDay: 'दिन',
      ageHour: 'घण्टा',
      ageMin: 'मिनेट',
      actionsFor: title => `${title} को लागि कार्यहरू`,
      handoffOrigin: platform => `${platform} बाट हस्तान्तरित`,
      ownedByProfile: profile => `प्रोफाइल: ${profile}`,
      untitledChat: id => `च्याट ${id}`
    },
    dateDivider: {
      today: 'आज अघि',
      yesterday: 'हिजो',
      thisWeek: 'यो हप्ता अघि',
      lastWeek: 'गत हप्ता',
      thisMonth: 'यो महिना अघि'
    },
    noMatch: query => `कुनै सत्र “${query}” सँग मेल खाँदैन।`,
    newSessionIn: label => `${label} मा नयाँ सत्र`,
    showMoreIn: (count, label) => `देखाउन ${count} थप ${label} मा`,
    loadCount: step => `${step} थप लोड गर्नुहोस्`
  },
  composer: {
    message: 'सन्देश',
    placeholderStarting: 'OpenAmer सुरु हुँदैछ...',
    placeholderReconnecting: 'OpenAmer मा पुनः जोडिँदै…',
    placeholderFollowUp: 'फलो-अप पठाउनुहोस्',
    startVoice: 'भ्वाइस कुराकानी सुरु गर्नुहोस्',
    queueMessage: 'सन्देश कतारमा राख्नुहोस्',
    steer: 'हालको रन निर्देशित गर्नुहोस्',
    stop: 'रोक्नुहोस्',
    send: 'पठाउनुहोस्',
    speaking: 'बोल्दै',
    transcribing: 'ट्रान्स्क्राइब गर्दै',
    thinking: 'सोच्दै',
    muted: 'म्युट गरिएको',
    listening: 'सुन्दै',
    muteMic: 'माइक्रोफोन म्युट गर्नुहोस्',
    unmuteMic: 'माइक्रोफोन अनम्युट गर्नुहोस्',
    stopListening: 'सुन्न रोक्नुहोस् र पठाउनुहोस्',
    stopShort: 'रोक्नुहोस्',
    endConversation: 'भ्वाइस कुराकानी अन्त्य गर्नुहोस्',
    endShort: 'अन्त्य गर्नुहोस्',
    stopDictation: 'डिक्टेसन रोक्नुहोस्',
    transcribingDictation: 'डिक्टेशन ट्रान्स्क्राइब गर्दै',
    voiceDictation: 'भ्वाइस डिक्टेशन',
    speakReplies: 'जवाफहरू ठूलो स्वरमा पढ्नुहोस्',
    stopSpeakingReplies: 'जवाफहरू ठूलो स्वरमा पढ्न रोक्नुहोस्',
    lookupLoading: 'खोज्दै…',
    lookupNoMatches: 'कुनै मिल्दो भेटिएन।',
    lookupTry: 'प्रयास गर्नुहोस्',
    lookupOr: 'वा',
    commonCommands: 'सामान्य आदेशहरू',
    hotkeys: 'हटकेजहरू',
    helpFooter: 'पूर्ण प्यानल खोल्छ · backspace ले बन्द गर्छ',
    commandDescs: {
      '/help': 'आदेशहरू + हटकेजहरूको पूर्ण सूची',
      '/clear': 'नयाँ सत्र सुरु गर्नुहोस्',
      '/resume': 'अघिल्लो सत्र जारी राख्नुहोस्',
      '/details': 'ट्रान्स्क्रिप्ट विवरण स्तर नियन्त्रण गर्नुहोस्',
      '/copy': 'चयन वा अन्तिम सहायक सन्देश प्रतिलिपि गर्नुहोस्',
      '/quit': 'openamer बाट बाहिरिनुहोस्'
    },
    hotkeyDescs: {
      'composer.mention': 'फाइल, फोल्डर, urls, git रेफर गर्नुहोस्',
      'composer.slash': 'स्ल्याश आदेश प्यालेट',
      'composer.help': 'यो द्रुत सहायता (हटाउन delete)',
      'composer.sendNewline': 'पठाउनुहोस् · नयाँ लाइनका लागि Shift+Enter',
      'composer.sendQueued': 'अर्को कतारबद्ध टर्न पठाउनुहोस्',
      'keybinds.openPanel': 'सबै किबोर्ड सर्टकटहरू',
      'composer.cancel': 'पपओभर बन्द गर्नुहोस् · रन रद्द गर्नुहोस्',
      'composer.history': 'पपओभर / इतिहास घुमाउनुहोस्'
    },
    attachUrlTitle: 'URL संलग्न गर्नुहोस्',
    attachUrlDesc: 'OpenAmer ले पृष्ठ ल्याएर यो टर्नको सन्दर्भका रूपमा समावेश गर्नेछ।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'पूर्ण URL समावेश गर्नुहोस्, जस्तै',
    attach: 'संलग्न गर्नुहोस्',
    attachmentOnly: 'संलग्न-मात्र टर्न',
    emptyTurn: 'खाली टर्न',
    editingInComposer: 'कम्पोजरमा सम्पादन गर्दै',
    editingQueuedInComposer: 'कम्पोजरमा कतारबद्ध टर्न सम्पादन गर्दै',
    queueEdit: 'सम्पादन',
    queueSendNext: 'अर्को',
    queueSend: 'पठाउनुहोस्',
    queueDelete: 'मेट्नुहोस्',
    queueResume: 'जारी राख्नुहोस्',
    queueResumeTip: 'Stop द्वारा रोकिएको — कतारबद्ध टर्नहरू पठाउन जारी राख्नुहोस्',
    snippetsTitle: 'प्रम्प्ट स्निपेटहरू',
    snippetsDesc: 'कम्पोजरमा राख्न स्टार्टर प्रम्प्ट छान्नुहोस्।',
    dropFiles: 'संलग्न गर्न फाइलहरू यहाँ छोड्नुहोस्',
    dropSession: 'यो च्याट लिङ्क गर्न छोड्नुहोस्',
    snippets: {
      codeReview: {
        label: 'कोड समीक्षा',
        description: 'हालको परिवर्तनलाई रिग्रेसन, छुटेका एज केस र अभावित परीक्षणका लागि जाँच्नुहोस्।',
        text: 'कृपया यसलाई बग, रिग्रेसन र अभावित परीक्षणका लागि समीक्षा गर्नुहोस्।'
      },
      implementationPlan: {
        label: 'कार्यान्वयन योजना',
        description: 'कोड छुनुअघि दृष्टिकोणको रूपरेखा बनाउनुहोस् ताकि डिफ केन्द्रित रहोस्।',
        text: 'कोड परिवर्तन गर्नुअघि छोटो कार्यान्वयन योजना बनाउनुहोस्।'
      },
      explainThis: {
        label: 'यो व्याख्या गर्नुहोस्',
        description: 'छानिएको कोडको कार्यप्रणाली बुझाउनुहोस् र मुख्य फाइलहरूमा लिङ्क गर्नुहोस्।',
        text: 'कृपया यो कसरी काम गर्छ व्याख्या गर्नुहोस् र मुख्य फाइलहरू देखाउनुहोस्।'
      }
    },
    queueStuckTitle: 'पङ्क्तिबद्ध सन्देश पठाइएन',
    queueStuckBody: 'पङ्क्तिबद्ध पालो पटक-पटक पठाउन असफल भयो। यो अझै पङ्क्तिमा छ — फेरि पठाउने प्रयास गर्नुहोस्।',
    previewUnavailable: 'पूर्वावलोकन उपलब्ध छैन',
    dictating: 'डिक्टेसन गर्दै',
    preparingAudio: 'अडियो तयार गर्दै',
    speakingResponse: 'जवाफ बोल्दै',
    readingAloud: 'पढेर सुनाउँदै',
    themeSuggestions: 'डेस्कटप थिम सुझावहरू',
    noMatchingThemes: 'मिल्ने कुनै थिम भेटिएन।',
    themeTryPre: 'प्रयास गर्नुहोस्',
    themeTryPost: '।',
    attachLabel: 'संलग्न गर्नुहोस्',
    files: 'फाइलहरू…',
    folder: 'फोल्डर…',
    images: 'तस्बिरहरू…',
    pasteImage: 'तस्बिर टाँस्नुहोस्',
    promptSnippets: 'प्रम्प्ट स्निपेटहरू…',
    tipPre: 'सुझाव: टाइप गर्नुहोस्',
    tipPost: 'इनलाइन रूपमा फाइलहरू सन्दर्भ गर्न।',
    url: 'URL…',
    wakingProfile: profile => `${profile} जगाउँदै…`,
    newSessionPlaceholders: [
      'हामी के निर्माण गर्दै छौं?',
      'OpenAmer लाई कार्य दिनुहोस्',
      'तपाईंको दिमागमा के छ?',
      'तपाईंले के चाहनुहुन्छ वर्णन गर्नुहोस्',
      'हामीले के समाधान गर्ने?',
      'कुनै पनि सोध्नुहोस्',
      'लक्ष्यबाट सुरु गर्नुहोस्'
    ],
    followUpPlaceholders: [
      'फलो-अप पठाउनुहोस्',
      'थप सन्दर्भ थप्नुहोस्',
      'अनुरोध परिष्कृत गर्नुहोस्',
      'अर्को के?',
      'यही क्रम जारी राख्नुहोस्',
      'यो अगाडि बढाउनुहोस्',
      'समायोजन वा जारी राख्नुहोस्'
    ],
    queued: count => `${count} कतारमा`,
    queuedPaused: count => `${count} कतारमा — रोकिएको`,
    attachments: count => `${count} अनुलग्नक${count === 1 ? '' : 's'}`,
    previewLabel: label => `पूर्वावलोकन ${label}`,
    couldNotPreview: label => `${label} पूर्वावलोकन गर्न सकिएन`,
    removeAttachment: label => `${label} हटाउनुहोस्`,
    promptLab: {
      title: 'प्रम्प्ट ल्याब',
      description: 'खोज्नुहोस्, विषयअनुसार हेर्नुहोस्, वा आफ्नै प्रम्प्ट सुरक्षित गर्नुहोस्।',
      searchPlaceholder: 'प्रम्प्टहरू खोज्नुहोस्',
      saved: 'सुरक्षित प्रम्प्टहरू',
      savedEmpty: 'अहिलेसम्म कुनै प्रम्प्ट सुरक्षित छैन',
      topicsTitle: 'विषयहरू',
      showLess: 'कम देखाउनुहोस्',
      showMore: 'थप देखाउनुहोस्',
      filterAll: 'सबै',
      filterCore: 'OpenAmer',
      filterOwn: 'मेरा',
      empty: 'कुनै प्रम्प्ट मिलेन',
      emptyHint: 'अर्को विषय छान्नुहोस् वा खोज खाली गर्नुहोस्।',
      newPrompt: 'नयाँ प्रम्प्ट',
      newPromptTitle: 'शीर्षक',
      newPromptBody: 'प्लेसहोल्डरसहितको प्रम्प्ट टेक्स्ट',
      savePrompt: 'प्रम्प्ट सुरक्षित गर्नुहोस्',
      cancelPrompt: 'रद्द गर्नुहोस्',
      bookmark: 'प्रम्प्ट बुकमार्क गर्नुहोस्',
      unsavePrompt: 'बुकमार्क हटाउनुहोस्',
      removePrompt: 'प्रम्प्ट मेटाउनुहोस्',
      suggestedByCore: 'OpenAmer द्वारा सुझाव दिइएको',
      createdByYou: 'तपाईंले सिर्जना गर्नुभएको',
      insertHint: 'प्रम्प्टमा क्लिक गर्दा त्यो कम्पोजरमा थपिन्छ',
      topics: {
        analyze: 'विश्लेषण गर्नुहोस्',
        ask: 'पूछ',
        assist: 'सहयोग',
        followUp: 'अनुसरण',
        code: 'कोड',
        create: 'सृजन',
        edit: 'संपादन',
        learn: 'सीखना',
        optimize: 'अधिकतम बनाना',
        personalize: 'व्यक्तिगत बनाना',
        prepare: 'तैयारी',
        troubleshoot: 'समस्या निवारण'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI-सहायतापूर्ण विश्लेषणको तुलनात्मक विश्लेषणहरूको तुलना मैनुअल विश्लेषणसँग: उद्देश्य: बल, अन्धेरा क्षेत्र, र केस किनले किन तरजीही हुन्छ।',
          title: 'AI बनाम मैनुअल विश्लेषण'
        },
        'compare-options': {
          body: '[Option A] बनाम [Option B] को लाभहरू र नुकसानहरू सूचीबद्ध [project] विरुद्ध समान मानदण्डहरूमा, तर केही सिफारिश गरी कारणसँग।',
          title: 'विकल्पहरूको भारांकन'
        },
        'compare-history': {
          body: '[projects or approaches] प्रदर्शन गर्दा [time range] को लागि तुलना गरी उन लेनदेनहरू जसको पाठ्यक्रम पनि आज लागू हुन्छ, उनको पाठ्यक्रम निकाल्नु।',
          title: 'पिछले प्रदर्शनको तुलना'
        },
        'summarize-differences': {
          body: '[tool 1] बनाम [tool 2] को मुख्य अन्तरहरू [use case] को लागि सारांश: क्षमता, खर्च, परिश्रम, जोखिम।',
          title: 'उपकरणहरूको अन्तरहरूको सारांश'
        },
        'root-cause': {
          body: '[symptom]को विश्लेषण गरी जड कारणलाई लक्षणबाट पृथक गर्न। प्रत्येक परिकल्पना नाम भन्ने परीक्षण जसले उहें खारेज गर्दछ।',
          title: 'कारण लक्षणबाट पृथक'
        },
        'measure-claim': {
          body: 'मेरा दावा [claim] छ। यसको सटीक मापन परिभाषा गरी जसले यसको सत्यापन वा खारेज गर्न सकिन्छ, तर चलाउँछ र आँकडा प्रतिवेदन गर्नु।',
          title: 'दावेको मापनमा रूपान्तरण'
        },
        'clarify-scope': {
          body: '[task] लागू गर्नु पनि, [task] को डिजाइनमा सबैभन्दा बढी परिवर्तन लिनाअघि मुझे उन पाँच प्रश्नहरूको उत्तरहरू पूछ्नु जसको उत्तरहरू डिजाइनलाई सबैभन्दा बढी परिवर्तन दिन्छ।',
          title: 'निर्माण गरी पुग्ने पनि पहिचान'
        },
        'challenge-assumptions': {
          body: '[area] बारेमा यो योजनाले गरेका सबै अनुमानहरू सूचीबद्ध गर्नुहोस्। कुन अनुमान प्रमाणित छन् र कुन अनुमान मात्र अनुमान हुन्, ती छुट्याइ लेख्नुहोस्।',
          title: 'लुकेका अनुमानहरू प्रकट गर्नुहोस्'
        },
        'whats-missing': {
          body: '[goal] लाई पूरा भयो भनी ठहिर्याउन यहाँ के छुट्टै छ? प्रमाण, परीक्षण, दस्तावेज र त्रुटि व्यवस्थापनका कमीहरू छुट्टाछुट्टै उल्लेख गर्नुहोस्।',
          title: 'अझै के छुट्टै छ'
        },
        'decision-record': {
          body: '[decision] को लागि छोटो निर्णय अभिलेख लेख्नुहोस्: सन्दर्भ, विचार गरिएका विकल्प, छनोट, परिणाम, र केले यसलाई उल्टो बनाउँथ्यो।',
          title: 'निर्णय अभिलेख लेख्नुहोस्'
        },
        'second-opinion': {
          body: '[plan or code] को संदेहास्पद समीक्षकको रूपमा काम गर्नुहोस्। यो कहाँ सबैभन्दा पहिले बिग्रन्छ भन्ने तपाईंलाई लाग्छ, र त्यसको विरुद्ध सबैभन्दा सस्तो सुरक्षा के हो?',
          title: 'दोस्रो राय लिनुहोस्'
        },
        'plan-my-day': {
          body: 'यस परियोजनाको खुला कामहरूलाई प्रभावअनुसार क्रमबद्ध गर्नुहोस् र मैले आज गर्नुपर्ने तीन काम छान्नुहोस्, हरेकको कारणसहित।',
          title: 'मेरो दिनको योजना बनाउनुहोस्'
        },
        'summarize-thread': {
          body: 'यो वार्तालो सारांश लेख्नुहोस्: गरिएका निर्णयहरू, खुला प्रश्नहरू, र अब के हुनेछ। १५० शब्दभन्दा कम राख्नुहोस्।',
          title: 'यो थ्रेडको सारांश लेख्नुहोस्'
        },
        'draft-reply': {
          body: '[message] को मेरो शैलीमा जवाफको मस्यौदा तयार गर्नुहोस्: छोटो, तथ्यात्मक, फालो कुरा बिना। तिनीबाट अझै मलाई चाहिने एउटा कुरा उल्लेख गर्नुहोस्।',
          title: 'जवाफको मस्यौदा तयार गर्नुहोस्'
        },
        checklist: {
          body: '[goal] लाई क्रमबद्ध चेकलिस्टमा बदल्नुहोस्, हरेक वस्तुमा प्रमाणीकरण चरण राखेर, ताकि प्रमाणबिना केहीलाई पनि पूरा भयो भनी चिन्ह लगाउन नसकियोस्।',
          title: 'यसलाई चेकलिस्टमा बदल्नुहोस्'
        },
        'meeting-notes': {
          body: 'यी टिपोटलाई जिम्मेवार र अर्को चरणसहित कार्य वस्तुमा बदल्नुहोस्, अनि अझै निर्णय नभएका कुराहरू सूचीबद्ध गर्नुहोस्।',
          title: 'टिपोटहरूलाई कार्यमा बदल्नुहोस्'
        },
        'resume-work': {
          body: 'यस परियोजनाको हालको अवस्था पढेर हामी कहाँ रोकियौं भन्ने ठीकैसँग, के प्रमाणित छ, र अर्को एउटा चरण के हो, मलाई बताउनुहोस्।',
          title: 'जहाँ रोकिएका थियौं त्यहाँबाट जारी राख्नुहोस्'
        },
        'find-open-todos': {
          body: 'यस परियोजनामा TODO, FIXME र अधुरा कोड पथहरू खोज्नुहोस्, अनि छुडो छुडो राखे जोखिमअनुसार क्रमबद्ध गर्नुहोस्।',
          title: 'खुला अन्त्यहरू खोज्नुहोस्'
        },
        'recap-session': {
          body: '[topic] मा गत सेसनको सारांश दिनुहोस्: डिस्कमा के परिवर्तन भयो, के मात्र दाबी थियो, र अझै प्रमाण चाहिन्छ।',
          title: 'गत सेसनको सारांश दिनुहोस्'
        },
        'catch-up-changes': {
          body: '[date or commit] पछि यस रिपोजिटरीमा के परिवर्तन भयो मलाई देखाउनुहोस् र व्यवहार परिवर्तनलाई रिफ्याक्टर तथा फर्म्याटिङबाट छुट्याउनुहोस्।',
          title: 'परिवर्तनहरूको अवस्था बुझ्नुहोस्'
        },
        'restore-context': {
          body: '[task] का लागि रिपोजिटरी र नोटहरूबाट मेरो सन्दर्भ पुनः बनाउनुहोस्: यसले के गर्छ, यसको परीक्षण कसरी हुन्छ, र यह सामान्यतः कहाँ असफल हुन्छ।',
          title: 'मेरो सन्दर्भ पुनः स्थापित गर्नुहोस्'
        },
        'code-review': {
          body: 'प्रतिगमन, छुटेका अन्तरकालीन अवस्था र छुटेका परीक्षणहरूका लागि वर्तमान परिवर्तन समीक्षा गर्नुहोस्। निष्कर्षहरू गंभीरताका आधारमा फाइल र लाइनसहित प्रस्तुत गर्नुहोस्।',
          title: 'कोड समीक्षा'
        },
        'implementation-plan': {
          body: 'कोडमा हात नलगाईकनै छोटो कार्यान्वयन योजना लेख्नुहोस्: फाइलहरू, परिवर्तनको क्रम, जोखिमहरू, र प्रत्येक चरण कसरी प्रमाणित हुन्छ।',
          title: 'कार्यान्वयन योजना'
        },
        'explain-this': {
          body: 'यो कसरी काम गर्छ भनी बुझाउनुहोस् र मलाई मुख्य फाइलहरू देखाउनुहोस्: प्रवेश बिन्दु, डेटा प्रवाह, र नजान्ने भाग।',
          title: 'यो कोड बुझाउनुहोस्'
        },
        'write-tests': {
          body: 'यो परिवर्तनमा छुटेका परीक्षणहरू लेख्नुहोस्, जसमा सुधारअघि असफल हुने एउटा परीक्षण पनि समावेश छ। तिनलाई चलाउनुहोस् र नतिजा देखाउनुहोस्।',
          title: 'छुटेका परीक्षणहरू लेख्नुहोस्'
        },
        'find-bug': {
          body: '[symptom] किन हुन्छ पत्ता लगाउनुहोस्। एक पटकमा एउटा अनुमान बनाउनुहोस्, मापनद्वारा यसलाई प्रमाणित वा निष्कर्ष निकाल्नुहोस्, र त्यसपछि मात्र कोड परिवर्तन गर्नुहोस्।',
          title: 'बग पत्ता लगाउनुहोस्'
        },
        'tighten-diff': {
          body: 'यो परिवर्तनलाई समस्या समाधान गर्ने सबैभन्दा सानो डिफमा सीमित गर्नुहोस्। तपाईंले किन छोड्नेहोस् त्यो सूचीबद्ध गर्नुहोस्।',
          title: 'डिफ सानो राख्नुहोस्'
        },
        'scaffold-feature': {
          body: '[feature] लाई सुरुदेखि अन्त्यसम्म तयार गर्नुहोस्: डेटा मोडल, प्रवेश बिन्दु, परीक्षण र कागजात। तपाईंले बनाउने हरेक फाइलको नाम लेख्नुहोस्।',
          title: 'एउटा सुविधा तयार गर्नुहोस्'
        },
        'write-readme': {
          body: 'यो परियोजनाका लागि README लेख्नुहोस्: यसले के गर्छ, कसरी चलाउने, यसले काम गर्छ भनी कसरी प्रमाणित गर्ने, र ज्ञात सीमाहरू।',
          title: 'README लेख्नुहोस्'
        },
        'api-endpoint': {
          body: '[resource] का लागि एउटा एन्डप्वाइन्ट थप्नुहोस्: रुट, प्रमाणीकरण, त्रुटि केसहरू र प्रत्येक केसका लागि एउटा परीक्षण। विद्यमान ढाँचा पालना गर्नुहोस्।',
          title: 'एउटा एन्डप्वाइन्ट थप्नुहोस्'
        },
        'ui-component': {
          body: '[component] विद्यमान आधारभूत तत्वहरूसँग बनाउनुहोस्: लोड हुँदै, खाली, त्रुटि र पूर्ण अवस्थाका लागि अवस्थाहरू, साथै किबोर्ड पहुँच।',
          title: 'युआई कम्पोनेन्ट बनाउनुहोस्'
        },
        'sample-data': {
          body: '[entity] का लागि वास्तविक नमुनामा डेटा बनाउनुहोस्: 20 पङ्क्ति जसले युआईले सहनुपर्ने अन्तरकालीन अवस्थाहरू प्रकट गर्छ।',
          title: 'नमुनामा डेटा बनाउनुहोस्'
        },
        'rename-across': {
          body: '[old name] लाई [new name] मा सबै ठाउँमा नाम बदल्नुहोस्, परीक्षण, डक्स र कन्फिगसहित। सम्पादन गर्नुअघि सूची देखाउनुहोस्।',
          title: 'पूरा कोडबेसमा नाम बदल्नुहोस्'
        },
        'extract-function': {
          body: '[block] लाई परीक्षणसहित नाम दिइएको फङ्सनमा निकाल्नुहोस्। व्यवहार उही राख्नुहोस् र नाम किन सही हो भनी भन्नुहोस्।',
          title: 'एउटा फङ्सन निकाल्नुहोस्'
        },
        'migrate-api': {
          body: '[call site] लाई [new API] मा स्थानान्तरण गर्नुहोस्। हरेक व्यवहार फरक सूचीबद्ध गर्नुहोस् र हरेकलाई परीक्षणले ओगट्नुहोस्।',
          title: 'नयाँ API मा स्थानान्तरण गर्नुहोस्'
        },
        'update-deps': {
          body: '[dependency] लाई सबैभन्दा नयाँ मिल्ने संस्करणमा अद्यावधिक गर्नुहोस्, जाँचहरू चलाउनुहोस्, र के-के बिग्रियो भनी मिलाउने diff सहित रिपोर्ट गर्नुहोस्।',
          title: 'निर्भरताहरू अद्यावधिक गर्नुहोस्'
        },
        'format-pass': {
          body: '[path] मा फर्म्याटर चलाउनुहोस् छुट्टै commit मा, ताकि अर्को वास्तविक परिवर्तन पढ्न सकिने होस्। diff फर्म्याटिङ मात्र हो भनी प्रमाण गर्नुहोस्।',
          title: 'फर्म्याटर-मात्र पास'
        },
        'tour-codebase': {
          body: 'यो कोडबेसको पढाइ टुर दिनुहोस्: यसलाई सबैभन्दा बढी बुझाउने पाँच फाइल, सही क्रममा, हरेकको एउटा वाक्यसहित।',
          title: 'कोडबेसको टुर'
        },
        'teach-concept': {
          body: '[related thing] बारे मैले पहिले नै बुझेको कुराबाट सुरु गरी [concept] सिकाउनुहोस्, एउटा कार्य गरिएको उदाहरण र एउटा चुनौतीसहित।',
          title: 'मलाई अवधारणा सिकाउनुहोस्'
        },
        'trace-dataflow': {
          body: '[value] लाई प्रणालीमा प्रवेश गर्ने ठाउँदेखि भण्डारण र प्रदर्शन हुने ठाउँसमा अनुसरण गर्नुहोस्। हरेक चरण फाइल र फङ्सनको नामसहित उल्लेख गर्नुहोस्।',
          title: 'डेटा प्रवाह अनुसरण गर्नुहोस्'
        },
        'quiz-me': {
          body: '[topic] मा पाँच क्रमशः कठिन प्रश्नहरू राखेर मलाई परीक्षण लिनुहोस्, त्यसपछि मैलि छुटेका प्रश्नहरू व्याख्या गर्नुहोस्।',
          title: 'मलाई परीक्षण लिनुहोस्'
        },
        'reading-list': {
          body: '[topic] मा छोटो पढाइ सूची दिनुहोस्: पहिले प्राथमिक स्रोतहरू, हरेकको लागि के-के उत्तर दिन्छ र के-के दिँदैन।',
          title: 'पढाइ सूची तयार गर्नुहोस्'
        },
        'profile-hotpath': {
          body: '[path or function] प्रोफाइल गर्नुहोस् र संख्यासहित शीर्ष तीन खर्चहरू उल्लेख गर्नुहोस्। नापजाँच दोब्बो नभएसम्म केही नबदल्नुहोस्।',
          title: 'हट पथ प्रोफाइल गर्नुहोस्'
        },
        'reduce-tokens': {
          body: '[prompt or request] को टोकन खर्च आधाभन्दा बढी नघटाई उत्तर बदल्ने भागहरू नगुमाई घटाउनुहोस्। अघि र पछि देखाउनुहोस्।',
          title: 'टोकन खर्च घटाउनुहोस्'
        },
        'cache-plan': {
          body: '[call] को लागि क्यास डिजाइन गर्नुहोस्: कुञ्जी, अमान्यीकरण, पुरानो डेटा रहिरहने जोखिम र पुरानो पढाइ हुन नसक्ने भनी प्रमाण गर्ने परीक्षण।',
          title: 'क्यास थप्नुहोस्'
        },
        'query-tuning': {
          body: '[query] छिटो बनाउनुहोस् र योजना पहिले र पछि देखाउनुहोस्। योजना बदलिएन भने त्यसो भन्नुहोस् र रोक्नुहोस्।',
          title: 'क्वेरी मिलाउनुहोस्'
        },
        'bundle-size': {
          body: '[bundle] किन [size] ले बढ्यो कारण बताउनुहोस् र व्यवहार नबदली कहिल्यै हटाउनुहोस्। आकारको फरक प्रमाण गर्नुहोस्।',
          title: 'बन्डल सानो बनाउनुहोस्'
        },
        'set-tone': {
          body: 'अबैदेखि [tone, e.g. blunt and short] अनुसार जवाफ दिनुहोस्। कोड र कमिट अङ्ग्रेजीमा राख्नुहोस्।',
          title: 'भाषा शैली तोक्नुहोस्'
        },
        'set-format': {
          body: 'पहिले नतिजा दिनुहोस्, त्यसपछि बढीमा तीन समर्थन लाइन। कुनै परिचय छैन, अन्त्यमा सारांश पनि छैन।',
          title: 'जवाफको ढाँचा तोक्नुहोस्'
        },
        'define-boundaries': {
          body: 'यस प्रोजेक्टका लागि यी नियम सम्झनुहोस्: सधैं [do this], कहिल्यै [do that]। पुनः सोधेर यी लागू गर्नुहोस्।',
          title: 'गर्ने र नगर्ने कुरा परिभाषित गर्नुहोस्'
        },
        'remember-context': {
          body: 'यसलाई स्थायी सन्दर्भका रूपमा राख्नुहोस्: [fact]। भविष्यका सत्रहरूमा सोधेर प्रयोग गर्नुहोस्।',
          title: 'यो सन्दर्भ सम्झनुहोस्'
        },
        'explain-my-style': {
          body: 'मेरा पछिल्ला सन्देश पढ्नुहोस् र मेरो कार्यशैली पाँच बुँदामा वर्णन गर्नुहोस्, त्यसपछि यसअनुसार मले के बदल्नुपर्छ भन्ने बताउनुहोस्।',
          title: 'मेरो शैली पढ्नुहोस्'
        },
        'release-checklist': {
          body: '[version] को रिलीज चेकलिस्ट लेख्नुहोस्: के प्रमाणित छ, के जारी हुन्छ, के घोषणा हुन्छ, र रोलब्याकको ट्रिगर के हो।',
          title: 'रिलीज चेकलिस्ट'
        },
        'migration-plan': {
          body: '[change] को माइग्रेसन योजना लेख्नुहोस्: चरणहरूको क्रम, के सुरक्षित रूपमा दुई पटक चल्छ, र प्रत्येक चरण कसरी प्रमाणित गर्ने।',
          title: 'माइग्रेसन योजना'
        },
        'test-plan': {
          body: '[feature] को टेस्ट योजना लेख्नुहोस्: महत्त्वपूर्ण केसहरू, हरेकका लागि एउटा टेस्ट, र पहिले कुन टेस्ट लेख्ने।',
          title: 'टेस्ट योजना'
        },
        'risk-register': {
          body: '[plan] का जोखिमहरू सम्भाव्यता, असर र प्रत्येकका लागि सबैभन्दा सस्तो प्रारम्भिक संकेतसहित सूचीबद्ध गर्नुहोस्।',
          title: 'जोखिम दर्ता'
        },
        'rollback-plan': {
          body: '[change] को रोलब्याक योजना लेख्नुहोस्: फर्कनेका ठ्याक्कै चरणहरू, कुन डेटा सुरक्षित राख्नुपर्छ, र रोलब्याक सफल भयो कसरी प्रमाणित गर्ने।',
          title: 'रोलब्याक योजना'
        },
        'debug-repro': {
          body: '[bug] को सबैभन्दा सानो पुनरुत्पादन बनाउनुहोस् र त्यो असफल हुँदै देखाउनुहोस्। पुनरुत्पादन भरपर्दो नहुँदासम्म सुधार नगर्नुहोस्।',
          title: 'पुनरुत्पादन बनाउनुहोस्'
        },
        'read-stacktrace': {
          body: 'यो स्ट्याक ट्रेस पढ्नुहोस्, हाम्रो पहिलो फ्रेमको नाम भन्नुहोस्, र त्यो बिन्दुमा कोड कुन अवस्थामा थियो भन्नुहोस्।',
          title: 'स्ट्याक ट्रेस पढ्नुहोस्'
        },
        'flaky-test': {
          body: '[test] किन अस्थिर छ पत्ता लगाउनुहोस्: समय, साझा अवस्था वा वातावरण हो? प्रमाण जनाउनुहोस्, त्यसपछि कारण सुधार्नुहोस्।',
          title: 'अस्थिर परीक्षण सम्हाल्नुहोस्'
        },
        'env-diff': {
          body: '[thing] काम गर्ने वातावरणलाई असफल हुने वातावरणसँग तुलना गर्नुहोस्: संस्करण, पथ, वातावरण भेरिएबल, अनुमति।',
          title: 'वातावरण तुलना गर्नुहोस्'
        },
        'recover-state': {
          body: 'यो अवस्था बिग्रिएको छ: [symptom]। के अझै अक्षुण्ण छ निर्धारण गर्नुहोस्, त्यसको ब्याकअप लिनुहोस्, त्यसपछि एक-एक गर्दै प्रमाणित गर्न सकिने चरणमा मर्मत गर्नुहोस्।',
          title: 'बिग्रिएको अवस्था पुनःस्थापित गर्नुहोस्'
        }
      }
    }
  },
  statusStack: {
    agents: 'एजेन्टहरू',
    running: 'चालु',
    stop: 'रोक्नुहोस्',
    dismiss: 'बन्द गर्नुहोस्',
    coding: {
      title: 'वर्किङ ट्री',
      noBranch: 'कुनै ब्रान्च छैन',
      detached: 'डिट्याच्ड',
      clean: 'सफा',
      review: 'समीक्षा',
      close: 'बन्द',
      openChanges: 'परिवर्तन खोल्नुहोस्',
      openFile: 'फाइल खोल्नुहोस्',
      stage: 'स्टेज गर्नुहोस्',
      unstage: 'अनस्टेज गर्नुहोस्',
      stageAll: 'सबै स्टेज गर्नुहोस्',
      viewAsTree: 'रूख रूपमा हेर्नुहोस्',
      viewAsList: 'सूची रूपमा हेर्नुहोस्',
      revert: 'फर्काउनुहोस्',
      revertAll: 'सबै फर्काउनुहोस्',
      revertConfirm:
        'यो फाइलका परिवर्तनहरू खारेज गरेर कमिट गरिएको अवस्थामा पुनर्स्थापित गर्ने? यो फिर्ता गर्न सकिँदैन।',
      revertAllConfirm:
        'सबै परिवर्तन खारेज गरेर फाइलहरूलाई कमिट गरिएको अवस्थामा पुनर्स्थापित गर्ने? यो फिर्ता गर्न सकिँदैन।',
      staged: 'स्टेज गरिएको',
      noChanges: 'कुनै परिवर्तन छैन',
      notRepo: 'git रिपोजिटरी होइन',
      noDiff: 'देखाउन कुनै फरक छैन',
      scopeUncommitted: 'कमिट नगरिएको',
      scopeBranch: 'शाखा',
      scopeLastTurn: 'अन्तिम पालो',
      commit: 'कमिट',
      commitAndPush: 'कमिट र पुश',
      generateCommitMessage: 'कमिट सन्देश बनाउनुहोस्',
      stopGenerating: 'उत्पन्न गर्न रोक्नुहोस्',
      createPr: 'PR बनाउनुहोस्',
      openPr: 'PR खोल्नुहोस्',
      ghMissing: 'PR खोल्न GitHub CLI (gh) स्थापना गरेर साइन इन गर्नुहोस्',
      agentShip: 'OpenAmer लाई PR खोल्न भन्नुहोस्',
      agentShipPrompt:
        'हालका परिवर्तनहरू समीक्षा गर्नुहोस्, स्पष्ट कन्भेन्सनल-कमिट सन्देशसहित कमिट गर्नुहोस्, ब्रान्च पुश गर्नुहोस्, र पुल रिक्वेस्ट खोल्नुहोस्।',
      newBranch: 'नयाँ ब्रान्च',
      worktrees: 'वर्कट्रीहरू',
      commitPlaceholder: 'सन्देश (âŒ˜â†µ कमिट गर्न)',
      changed: count => `${count} परिवर्तित`,
      ahead: count => `${count} अगाडि`,
      behind: count => `${count} पछि`,
      branchOffFrom: base => `${base} बाट नयाँ शाखा`,
      switchTo: branch => `${branch} मा स्विच गर्नुहोस्`,
      switchFailed: branch => `${branch} मा स्विच गर्न सकिएन`
    },
    background: count => `${count} पृष्ठभूमि`,
    subagents: count => `${count} उप-एजेन्ट${count === 1 ? '' : 's'}`,
    todos: (done, total) => `कार्यहरू ${done}/${total}`,
    exit: code => `बाहिर निस्कनुहोस् ${code}`
  },
  updates: {
    stages: {
      idle: 'तयारी हुँदै…',
      prepare: 'तयारी हुँदै…',
      fetch: 'डाउनलोड गर्दै…',
      pull: 'झन्डै पुगियो…',
      pydeps: 'सकाउँदै…',
      update: 'OpenAmer अद्यावधिक गर्दै…',
      rebuild: 'डेस्कटप एप पुनःनिर्माण गर्दै…',
      restart: 'OpenAmer पुनः सुरु गर्दै…',
      done: 'अपडेट पूरा भयो',
      manual: 'तपाईंको टर्मिनलबाट अपडेट गर्नुहोस्',
      guiSkew: 'डेस्कटप एप अपडेट गर्नुहोस्',
      error: 'अपडेट रोकिएको छ'
    },
    checking: 'अपडेटहरू खोज्दै…',
    checkFailedTitle: 'अपडेट जाँच्न सकिएन',
    tryAgain: 'फेरि प्रयास गर्नुहोस्',
    notAvailableTitle: 'अपडेट उपलब्ध छैन',
    unsupportedMessage: 'OpenAmer को यो संस्करणले एपभित्रबाट आफैँ अपडेट गर्न सक्दैन।',
    connectionRetry: 'तपाईंको जडान जाँच्नुहोस् र फेरि प्रयास गर्नुहोस्।',
    latestBody: 'तपाईंले नवीनतम संस्करण चलाइरहनुभएको छ।',
    latestBodyBackend: 'ब्याकएन्डले नवीनतम संस्करण चलाइरहेको छ।',
    allSetTitle: 'सबै तयार छ',
    availableTitle: 'नयाँ अपडेट उपलब्ध छ',
    availableBody: 'OpenAmer को नयाँ संस्करण स्थापना गर्न तयार छ।',
    availableTitleBackend: 'ब्याकएन्ड अपडेट उपलब्ध छ',
    availableBodyBackend: 'जोडिएको OpenAmer ब्याकएन्डको नयाँ संस्करण स्थापना गर्न तयार छ।',
    availableBodyNoChangelog: 'नयाँ संस्करण तयार छ। यो स्थापना प्रकारका लागि रिलिज नोटहरू उपलब्ध छैनन्।',
    updateNow: 'अहिले अपडेट गर्नुहोस्',
    maybeLater: 'सायद पछि',
    manualTitle: 'तपाईंको टर्मिनलबाट अपडेट गर्नुहोस्',
    manualBody:
      'तपाईंले OpenAmer कमाण्ड लाइनबाट स्थापना गर्नुभयो, त्यसैले अपडेटहरू त्यहीँ चल्छन्। यो तपाईंको टर्मिनलमा टाँस्नुहोस्:',
    manualPickedUp: 'अर्को पटक OpenAmer खोल्दा यसले नयाँ संस्करण लिनेछ।',
    guiSkewTitle: 'डेस्कटप एप अपडेट गर्नुहोस्',
    guiSkewBody:
      'ब्याकएन्ड अपडेट भयो, तर यो डेस्कटप एप प्याकेज परिवर्तन भएन। मिलाउन OpenAmer डेस्कटप एप (तपाईंको AppImage / .deb / .rpm) अपडेट वा पुनःस्थापना गर्नुहोस्।',
    copy: 'कपी',
    copied: 'कपी भयो',
    done: 'सम्पन्न',
    applyingBody:
      'OpenAmer अपडेटरले आफ्नै विन्डोमा काम सम्हाल्छ र सकिएपछि OpenAmer स्वतः पुनः खोल्छ। अपडेट हुँदै गर्दा कृपया OpenAmer आफैँ पुनः नखोल्नुहोस्।',
    applyingBodyBackend:
      'रिमोट ब्याकएन्डले अपडेट लागू गर्दै छ र पुनः सुरु हुनेछ। फर्किएपछि OpenAmer स्वतः पुनः जडान हुन्छ।',
    applyingClose: 'अपडेट चल्दा यो विन्डो बन्द हुनेछ, त्यसपछि OpenAmer आफैँ पुनः खुल्नेछ।',
    errorTitle: 'अपडेट पूरा भएन',
    errorBody: 'चिन्ता नगर्नुहोस् — केही हराएको छैन। तपाईं अहिले फेरि प्रयास गर्न सक्नुहुन्छ।',
    notNow: 'अहिले होइन',
    applyStatus: {
      preparing: 'ब्याकएन्ड अपडेट हुँदै…',
      pulling: 'ब्याकएन्ड अपडेट हुँदैछ…',
      restarting: 'अपडेट लोड गर्न ब्याकएन्ड पुनः सुरु हुँदै…',
      notAvailable: 'यो ब्याकएन्डका लागि अपडेट उपलब्ध छैन।',
      failed: 'ब्याकएन्ड अपडेट असफल भयो।',
      noReturn: 'ब्याकएन्ड फेरि अनलाइन आएन। अपडेट पूरा नभएको हुन सक्छ — ब्याकएन्ड होस्ट जाँच्नुहोस्।'
    },
    appErrors: {
      updateLocked:
        'अपडेट रद्द भयो: अर्को OpenAmer विन्डो वा openamer चलिरहेको टर्मिनलले यो इन्स्टल खुला राखेको छ। त्यसलाई बन्द गरेर फेरि प्रयास गर्नुहोस्।',
      updateFailed: 'अपडेट पूरा भएन। चिन्ता नलिनुहोस् — केही हराएको छैन। अब फेरि प्रयास गर्न सक्नुहुन्छ।'
    },
    moreChanges: count => `+ ${count} थप परिवर्तन${count === 1 ? '' : 's'} समावेश गरिएको छ।`
  },
  install: {
    stageStates: {
      pending: 'पर्खाइमा',
      running: 'इन्स्टल हुँदै',
      succeeded: 'सम्पन्न',
      skipped: 'छोडियो',
      failed: 'असफल'
    },
    oneTimeTitle: 'OpenAmer लाई एकपटक इन्स्टल आवश्यक छ',
    installCommand: 'इन्स्टल कमाण्ड',
    copyCommand: 'कमाण्ड कपी गर्नुहोस्',
    viewDocs: 'इन्स्टल डक्स हेर्नुहोस्',
    installTo: 'यहाँ इन्स्टल हुनेछ',
    retryAfterRun: 'मैले चलाइसकें -- फेरि प्रयास गर्नुहोस्',
    setupChoiceTitle: 'OpenAmer Desktop सेट अप गर्नुहोस्',
    setupChoiceDesc:
      'यो एपलाई तपाईंले पहिले नै चलाइरहनुभएको OpenAmer गेटवेमा जोड्नुहोस्, वा यो कम्प्युटरमा OpenAmer स्थानीय रूपमा इन्स्टल गर्नुहोस्।',
    connectExistingTitle: 'अवस्थित OpenAmer मा जोड्नुहोस्',
    connectExistingShort: 'अवस्थितसँग जोड्नुहोस्',
    connectExistingDesc:
      'सत्र टोकन वा ब्राउजर साइन-इनसहित रिमोट ब्याकएन्ड प्रयोग गर्नुहोस्। स्थानीय इन्स्टल सुरु हुनेछैन।',
    installLocalTitle: 'OpenAmer स्थानीय रूपमा इन्स्टल गर्नुहोस्',
    installLocalDesc:
      'OpenAmer डाउनलोड गर्नुहोस्, यसको Python वातावरण सिर्जना गर्नुहोस्, र यो कम्प्युटरमा ब्याकइन्ड चलाउनुहोस्।',
    localStartUnavailable: 'स्थानीय इन्स्टलेसन सुरु हुन सकेन। OpenAmer Desktop पुनः सुरु गरेर फेरि प्रयास गर्नुहोस्।',
    remoteSetupTitle: 'अवस्थित OpenAmer सँग जडान गर्नुहोस्',
    remoteSetupDesc:
      'आफ्नो गेटवे URL लेख्नुहोस्। OpenAmer Desktop ले टोकन वा ब्राउजर साइन-इन आवश्यक छ कि छैन पत्ता लगाउनेछ।',
    remoteUrlTitle: 'गेटवे URL',
    remoteUrlDesc: 'OpenAmer गेटवेको आधार URL प्रयोग गर्नुहोस्, रिमोट हुँदा https:// सहित।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'गेटवे प्रमाणीकरण पत्ता लगाउँदै...',
    probeError: 'त्यो OpenAmer गेटवेमा पुग्न सकिएन।',
    identityProvider: 'तपाईंको पहिचान प्रदायक',
    authTitle: 'प्रमाणीकरण',
    authSignedIn: 'ब्राउजर साइन-इन सम्पन्न भयो।',
    connected: 'जडान भयो',
    signIn: 'साइन इन गर्नुहोस्',
    enterUrlFirst: 'पहिले गेटवे URL लेख्नुहोस्।',
    signInIncomplete: 'प्रमाणीकरण सम्पन्न हुनुअघि साइन-इन विन्डो बन्द भयो।',
    tokenTitle: 'सत्र टोकन',
    tokenDesc: 'रिमोट गेटवेको .env फाइलबाट सत्र टोकन पेस्ट गर्नुहोस्।',
    pasteSessionToken: 'सत्र टोकन पेस्ट गर्नुहोस्',
    incompleteSignInTest: 'यो OAuth-गेटेड गेटवे परीक्षण गर्नुअघि साइन इन गर्नुहोस्।',
    incompleteTokenTest: 'यो गेटवे परीक्षण गर्नु अघि सत्र टोकन प्रविष्ट गर्नुहोस्।',
    testConnection: 'जडान परीक्षण गर्नुहोस्',
    applyRemote: 'लागू गर्नुहोस् र पुनः जडान गर्नुहोस्',
    backToSetup: 'पछाडि',
    failedTitle: 'स्थापना असफल भयो',
    settingUpTitle: 'OpenAmer Agent सेट अप गर्दै',
    finishingTitle: 'सम्पन्न गर्दै',
    failedDesc:
      'स्थापना चरणहरूमध्ये एक असफल भयो। Windows मा, अर्को OpenAmer CLI वा डेस्कटप इन्स्ट्यान्स चलिरहेको भए यो हुन सक्छ। चलिरहेका कुनै पनि OpenAmer इन्स्ट्यान्सहरू रोक्नुहोस्, त्यसपछि पुनः प्रयास गर्नुहोस्। पूर्ण ट्रान्स्क्रिप्टका लागि तलका विवरणहरू वा डेस्कटप लग हेर्नुहोस्।',
    activeDesc:
      'यो एक-पटकको सेटअप हो। OpenAmer इन्स्टलरले निर्भरताहरू डाउनलोड गर्दै र तपाईंको मेसिन कन्फिगर गर्दैछ। पछिल्ला लन्चहरूले यो चरण छोड्नेछन्।',
    fetchingManifest: 'इन्स्टलर म्यानिफेस्ट प्राप्त गर्दै...',
    error: 'त्रुटि',
    hideOutput: 'इन्स्टलर आउटपुट लुकाउनुहोस्',
    showOutput: 'इन्स्टलर आउटपुट देखाउनुहोस्',
    noOutput: 'अझै कुनै आउटपुट छैन।',
    cancelling: 'रद्द गर्दै...',
    cancelInstall: 'स्थापना रद्द गर्नुहोस्',
    transcriptSaved: 'पूर्ण ट्रान्स्क्रिप्ट यहाँ सुरक्षित गरियो:',
    copiedOutput: 'कपी गरियो!',
    copyOutput: 'आउटपुट कपी गर्नुहोस्',
    reloadRetry: 'पुनः लोड गर्नुहोस् र पुनः प्रयास गर्नुहोस्',
    unsupportedDesc: platform =>
      `स्वचालित पहिलो-लन्च इन्स्टल ${platform} मा अहिलेसम्म उपलब्ध छैन। टर्मिनल खोल्नुहोस् र तलको कमाण्ड चलाउनुहोस्, त्यसपछि यो एप पुनः लन्च गर्नुहोस्। पछिल्ला लन्चहरू यो चरण छोड्नेछन्।`,
    authNeedsOauth: provider => `यो गेटवे परीक्षण गर्नु अघि ${provider} सँग साइन इन गर्नुहोस्।`,
    signInWith: provider => `${provider} सँग साइन इन गर्नुहोस्`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} सँग जोडिएको।`,
    progress: (completed, total) => `${completed} का ${total} चरण पूरा भएको`,
    currentStage: stage => ` -- अहिले: ${stage}`,
    lines: count => `${count} लाइन${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'तपाईंलाई OpenAmer Agent मा सेटअप गरौं',
    headerDesc: 'च्याट सुरु गर्न मोडेल प्रदायक जोड्नुहोस्। अधिकांश विकल्प एक क्लिकमा।',
    preparingInstall: 'OpenAmer को इन्स्टल सकिँदै छ। पहिलो पटक चलाउँदा यो सामान्यतया एक मिनेटभन्दा कम लाग्छ।',
    starting: 'OpenAmer सुरु हुँदैछ…',
    lookingUpProviders: 'प्रदायकहरू खोज्दै...',
    collapse: 'खुम्च्याउनुहोस्',
    otherProviders: 'अन्य प्रदायकहरू',
    haveApiKey: 'मसँग API key छ',
    chooseLater: 'म पछि प्रदायक छान्छु',
    recommended: 'सिफारिस गरिएको',
    connected: 'जोडिएको',
    featuredPitch: 'एक सदस्यता, 300+ फ्रन्टियर मोडेल — OpenAmer चलाउने सिफारिस गरिएको तरिका',
    fireworksPitch: 'प्रत्यक्ष मोडेल API — Fireworks द्वारा होस्ट गरिएका फ्रन्टियर मोडेलहरू',
    openRouterPitch: 'एक key, सयौं मोडेल — राम्रो पूर्वनिर्धारित',
    apiKeyOptions: {
      fireworks: {
        short: 'प्रत्यक्ष मोडेल API',
        description: 'Fireworks AI द्वारा होस्ट गरिएका मोडेलहरूमा प्रत्यक्ष पहुँच।'
      },
      openrouter: {
        short: 'एक key, धेरै मोडेल',
        description: 'एउटै key पछाडि सयौं मोडेल होस्ट गर्छ। नयाँ इन्स्टलका लागि राम्रो पूर्वनिर्धारित।'
      },
      openai: {
        short: 'GPT-स्तरका मोडेलहरू',
        description: 'OpenAI मोडेलहरूमा प्रत्यक्ष पहुँच।'
      },
      gemini: {
        short: 'Gemini मोडेलहरू',
        description: 'Google Gemini मोडेलहरूमा सिधै पहुँच।'
      },
      xai: {
        short: 'Grok मोडेलहरू',
        description: 'xAI Grok मोडेलहरूमा सिधै पहुँच।'
      },
      local: {
        short: 'स्व-होस्टेड',
        description:
          'OpenAmer लाई स्थानीय वा स्व-होस्टेड OpenAI-अनुकूल एन्डपोइन्टमा जोड्नुहोस् (vLLM, llama.cpp, Ollama, आदि)।'
      }
    },
    backToSignIn: 'साइन इनमा फर्कनुहोस्',
    getKey: 'कुञ्जी प्राप्त गर्नुहोस्',
    replaceCurrent: 'हालको मान बदल्नुहोस्',
    pasteApiKey: 'API कुञ्जी टाँस्नुहोस्',
    localApiKeyPlaceholder: 'API कुञ्जी (वैकल्पिक — तपाईंको एन्डपोइन्टलाई आवश्यक भएमा मात्र)',
    couldNotSave: 'प्रमाण सुरक्षित गर्न सकिएन।',
    connecting: 'जडान हुँदै',
    update: 'अद्यावधिक',
    flowSubtitles: {
      pkce: 'साइन इन गर्न तपाईंको ब्राउजर खोल्छ, त्यसपछि यहाँ जारी रहन्छ',
      device_code: 'तपाईंको ब्राउजरमा प्रमाणीकरण पृष्ठ खोल्छ — OpenAmer स्वतः जडान हुन्छ',
      external: 'तपाईंको टर्मिनलमा एक पटक साइन इन गर्नुहोस्, त्यसपछि च्याटमा फर्कनुहोस्'
    },
    signInFailed: 'साइन इन असफल भयो। फेरि प्रयास गर्नुहोस्।',
    pickDifferentProvider: 'फरक प्रदायक छान्नुहोस्',
    authorizeThere: 'त्यहाँ OpenAmer लाई अधिकृत गर्नुहोस्।',
    copyAuthCode: 'प्रमाणीकरण कोड प्रतिलिपि गरी तल टाँस्नुहोस्।',
    pasteAuthCode: 'प्रमाणीकरण कोड टाँस्नुहोस्',
    reopenAuthPage: 'प्रमाणीकरण पृष्ठ पुनः खोल्नुहोस्',
    reopenSignInPage: 'साइन-इन पृष्ठ पुनः खोल्नुहोस्',
    waitingAuthorize: 'तपाईंले अधिकृत गर्ने प्रतीक्षामा...',
    signedIn: 'मैले साइन इन गरेको छु',
    reopenVerification: 'प्रमाणीकरण पृष्ठ पुनः खोल्नुहोस्',
    copy: 'प्रतिलिपि',
    defaultModel: 'पूर्वनिर्धारित मोडेल',
    freeTier: 'नि:शुल्क स्तर',
    pro: 'प्रो',
    free: 'नि:शुल्क',
    change: 'परिवर्तन',
    startChatting: 'सुरु गर्नुहोस्',
    startingSignIn: provider => `${provider} को लागि साइन-इन सुरु गर्दै...`,
    verifyingCode: provider => `${provider} सँग तपाईंको कोड प्रमाणित गर्दै...`,
    connectedProvider: provider => `${provider} जोडिएको छ`,
    connectedPicking: provider => `${provider} जोडिएको छ। डिफल्ट मोडेल छान्दै...`,
    signInWith: provider => `${provider} सँग साइन इन गर्नुहोस्`,
    openedBrowser: provider => `हामीले तपाईंको ब्राउजरमा ${provider} खोल्यौं।`,
    autoBrowser: provider =>
      `हामीले तपाईंको ब्राउजरमा ${provider} खोल्यौं। त्यहाँ OpenAmer लाई अधिकृत गर्नुहोस् र तपाईं स्वचालित रूपमा जोडिनेछन् — कापी वा पेस्ट गर्नु पर्दैन।`,
    externalPending: provider =>
      `${provider} आफ्नै CLI मार्फत साइन इन गर्छ। यो कमाण्ड टर्मिनलमा चलाउनुहोस्, त्यसपछि फर्कनुहोस् र "मैले साइन इन गरेको छु" छान्नुहोस्:`,
    deviceCodeOpened: provider => `हामीले तपाईंको ब्राउजरमा ${provider} खोल्यौं। त्यहाँ यो कोड प्रविष्ट गर्नुहोस्:`,
    price: (input, output) => `प्रति Mtok मा ${input} इन / ${output} आउट`,
    docs: provider => `${provider} डक्स`
  },
  modelPicker: {
    title: 'मोडेल परिवर्तन गर्नुहोस्',
    current: 'हालको:',
    unknown: '(अज्ञात)',
    search: 'प्रदायक र मोडेल फिल्टर गर्नुहोस्...',
    noModels: 'कुनै मोडेल फेला परेन।',
    addProvider: 'प्रदायक थप्नुहोस्',
    loadFailed: 'मोडेलहरू लोड गर्न सकिएन',
    noAuthenticatedProviders: 'प्रमाणीकृत प्रदायकहरू छैनन्।',
    pro: 'प्रो',
    proNeedsSubscription: 'प्रो मोडेलहरूका लागि सशुल्क OpenAmer सदस्यता आवश्यक छ।',
    free: 'निःशुल्क',
    freeTier: 'निःशुल्क स्तर',
    priceTitle: 'प्रति मिलियन टोकन इनपुट / आउटपुट मूल्य',
    wasPrice: 'थियो'
  },
  modelVisibility: {
    title: 'मोडेलहरू',
    search: 'मोडेलहरू खोज्नुहोस्',
    noAuthenticatedProviders: 'प्रमाणीकृत प्रदायकहरू छैनन्।',
    addProvider: 'प्रदायक थप्नुहोस्…'
  },
  shell: {
    windowControls: 'विन्डो नियन्त्रणहरू',
    paneControls: 'पेन नियन्त्रणहरू',
    appControls: 'एप नियन्त्रणहरू',
    modelMenu: {
      search: 'मोडेलहरू खोज्नुहोस्',
      noModels: 'कुनै मोडेल भेटिएन',
      editModels: 'मोडेलहरू सम्पादन गर्नुहोस्…',
      refreshModels: 'मोडेलहरू रिफ्रेस गर्नुहोस्',
      fast: 'छिटो'
    },
    modelOptions: {
      noOptions: 'यो मोडेलका लागि विकल्प छैन',
      options: 'विकल्प',
      thinking: 'सोचाइ',
      fast: 'छिटो',
      effort: 'प्रयास',
      minimal: 'न्यूनतम',
      low: 'कम',
      medium: 'मध्यम',
      high: 'उच्च',
      xhigh: 'अतिरिक्त उच्च',
      max: 'अधिकतम',
      ultra: 'अल्ट्रा',
      updateFailed: 'मोडेल विकल्प अद्यावधिक असफल भयो',
      fastFailed: 'छिटो मोड अद्यावधिक असफल भयो'
    },
    gatewayMenu: {
      gateway: 'गेटवे',
      connected: 'जोडिएको',
      connecting: 'जोडिँदै',
      offline: 'अफलाइन',
      inferenceReady: 'इन्फरेन्स तयार',
      inferenceNotReady: 'इन्फरेन्स तयार छैन',
      checkingInference: 'इन्फरेन्स जाँच गर्दै',
      disconnected: 'जडान भएको छैन',
      openSystem: 'प्रणाली प्यानल खोल्नुहोस्',
      recentActivity: 'हालैको गतिविधि',
      viewAllLogs: 'सबै लगहरू हेर्नुहोस् →',
      messagingPlatforms: 'सन्देश प्लेटफर्महरू',
      connection: label => `कनेक्सन: ${label}`
    },
    approvalMode: {
      title: 'स्वीकृति मोड',
      manual: 'म्यानुअल',
      manualDescription: 'स्वीकृति आवश्यक पर्ने कार्यहरू अघि सोध्नुहोस्',
      smart: 'स्मार्ट',
      smartDescription: 'कार्यहरू स्वचालित रूपमा मूल्याङ्कन गर्नुहोस् र आवश्यक पर्दा सोध्नुहोस्',
      off: 'बन्द',
      offDescription: 'स्वीकृति प्रम्प्ट बिना चलाउनुहोस्',
      ariaLabel: mode => `अनुमोदन मोड: ${mode}`
    },
    statusbar: {
      unknown: 'अज्ञात',
      restart: 'पुनः सुरु गर्नुहोस्',
      update: 'अद्यावधिक',
      updateInProgress: 'अद्यावधिक भइरहेको छ',
      closeCommandCenter: 'कमाण्ड सेन्टर बन्द गर्नुहोस्',
      openCommandCenter: 'कमाण्ड सेन्टर खोल्नुहोस्',
      showTerminal: 'टर्मिनल देखाउनुहोस्',
      hideTerminal: 'टर्मिनल लुकाउनुहोस्',
      gateway: 'गेटवे',
      gatewayReady: 'तयार',
      gatewayNeedsSetup: 'सेटअप चाहिन्छ',
      gatewayChecking: 'जाँचिँदै',
      gatewayConnecting: 'जोडिँदै',
      gatewayOffline: 'अफलाइन',
      gatewayRestarting: 'पुनः सुरु हुँदै…',
      gatewayTitle: 'OpenAmer इन्फरेन्स गेटवे स्थिति',
      agents: 'एजेन्टहरू',
      closeAgents: 'एजेन्टहरू बन्द गर्नुहोस्',
      openAgents: 'एजेन्टहरू खोल्नुहोस्',
      cron: 'क्रोन',
      openCron: 'क्रोन कार्यहरू खोल्नुहोस्',
      webhooks: 'वेबहुकहरू',
      openWebhooks: 'वेबहुकहरू खोल्नुहोस्',
      starmap: 'मेमोरी ग्राफ',
      openStarmap: 'मेमोरी ग्राफ खोल्नुहोस्',
      turnRunning: 'चलिरहेको',
      currentTurnElapsed: 'हालको टर्नको बितेको समय',
      openModelPicker: 'मोडेल चयनकर्ता खोल्नुहोस्',
      modelPinned: 'तपाईंद्वारा पिन गरिएको; नयाँ च्याटहरूले सेटिङको पूर्वनिर्धारितको सट्टा यो प्रयोग गर्छन्',
      contextUsage: 'सन्दर्भ प्रयोग',
      contextUsagePanel: {
        categories: {
          conversation: 'कुराकानी',
          memory: 'मेमोरी',
          rules: 'नियमहरू',
          skills: 'सीपहरू',
          subagent_definitions: 'सबएजेन्ट परिभाषाहरू',
          system_prompt: 'सिस्टम प्रम्प्ट',
          tool_definitions: 'उपकरण परिभाषाहरू',
          mcp: 'MCP'
        },
        empty: 'अझै सन्दर्भ डेटा छैन',
        loading: 'विवरण लोड गर्दै…',
        title: 'सन्दर्भ प्रयोग',
        percentFull: percent => `${percent}% भरिएको`,
        tokenSummary: (used, max) => `${used} / ${max} टोकनहरू`
      },
      openContextUsage: 'सन्दर्भ प्रयोग विवरण खोल्नुहोस्',
      session: 'सत्र',
      runtimeSessionElapsed: 'रनटाइम सत्रको बितेको समय',
      yoloOn:
        'YOLO सक्रिय — खतरनाक आदेशहरू स्वतः स्वीकृत गर्दै। बन्द गर्न क्लिक गर्नुहोस्। Shift+click ले यसलाई विश्वव्यापी रूपमा टगल गर्छ।',
      yoloOff:
        'YOLO निष्क्रिय — खतरनाक आदेशहरू स्वतः स्वीकृत गर्न क्लिक गर्नुहोस्। Shift+click ले यसलाई विश्वव्यापी रूपमा टगल गर्छ।',
      modelNone: 'कुनै छैन',
      noModel: 'कुनै मोडेल छैन',
      switchModel: 'मोडेल परिवर्तन गर्नुहोस्',
      commitsBehind: (count, branch) => `${count} कमिट${count === 1 ? '' : 's'} ${branch} भन्दा पछि`,
      desktopVersion: version => `OpenAmer डेस्कटप v${version}`,
      backendVersion: version => `ब्याकेन्ड v${version}`,
      clientLabel: version => `क्लाइन्ट v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `रिमोट: ${host}`,
      connectionCloud: host => `क्लाउड: ${host}`,
      connectionCloudTooltip: host => `OpenAmer क्लाउडमा ${host} मा जोडिएको छ · व्यवस्थापन गर्न क्लिक गर्नुहोस्`,
      connectionSshTooltip: host => `SSH मार्फत ${host} मा जोडिएको छ · व्यवस्थापन गर्न क्लिक गर्नुहोस्`,
      connectionRemoteTooltip: host => `रिमोट ब्याकेन्ड ${host} मा जोडिएको छ · व्यवस्थापन गर्न क्लिक गर्नुहोस्`,
      backendLabel: version => `ब्याकेन्ड v${version}`,
      commit: sha => `कमिट ${sha}`,
      branch: branch => `शाखा ${branch}`,
      subagents: count => `${count} सबएजेन्ट${count === 1 ? '' : 's'}`,
      failed: count => `${count} असफल`,
      running: count => `${count} चलिरहेको`,
      modelTitle: (provider, model) => `मोडल · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'दायाँ साइडबार',
    panelsAria: 'दायाँ साइडबार प्यानलहरू',
    files: 'फाइल प्रणाली',
    terminal: 'टर्मिनल',
    noFolderSelected: 'कुनै फोल्डर चयन गरिएको छैन',
    changeCwdTitle: 'कार्यशील डाइरेक्टरी परिवर्तन गर्नुहोस्',
    remotePickerTitle: 'रिमोट फोल्डर छान्नुहोस्',
    remotePickerDescription: 'जोडिएको ब्याकइन्डमा फोल्डरहरू ब्राउज गर्नुहोस्।',
    remotePickerSelect: 'फोल्डर चयन गर्नुहोस्',
    openFolder: 'फोल्डर खोल्नुहोस्',
    refreshTree: 'ट्री रिफ्रेस गर्नुहोस्',
    collapseAll: 'सबै फोल्डरहरू सङ्कुचित गर्नुहोस्',
    previewUnavailable: 'पूर्वावलोकन उपलब्ध छैन',
    noProjectTitle: 'कुनै प्रोजेक्ट छैन',
    noProjectBody: 'यसको फाइलहरू ब्राउज गर्न र परिवर्तनहरू समीक्षा गर्न प्रोजेक्ट खोल्नुहोस्।',
    noProjectOpen: 'कुनै प्रोजेक्ट खोलिएको छैन',
    noDiffs: 'कुनै भिन्नता छैन',
    unreadableTitle: 'पढ्न नसकिने',
    emptyTitle: 'खाली',
    emptyBody: 'यो फोल्डर खाली छ।',
    treeErrorTitle: 'ट्री त्रुटि',
    treeErrorBody: 'यो फोल्डर रेन्डर गर्दा फाइल ट्रीमा त्रुटि भयो।',
    tryAgain: 'फेरि प्रयास गर्नुहोस्',
    loadingTree: 'फाइल ट्री लोड हुँदैछ',
    loadingFiles: 'फाइलहरू लोड हुँदैछन्',
    terminalHide: 'टर्मिनल लुकाउनुहोस्',
    terminalsAria: 'टर्मिनलहरू',
    terminalNew: 'नयाँ टर्मिनल',
    terminalCloseOthers: 'अरू बन्द गर्नुहोस्',
    terminalCloseAll: 'सबै बन्द गर्नुहोस्',
    addToChat: 'च्याटमा थप्नुहोस्',
    folderTip: cwd => `${cwd} — फोल्डर परिवर्तन गर्न क्लिक गर्नुहोस्`,
    couldNotPreview: path => `${path} को पूर्वावलोकन गर्न सकिएन`,
    unreadableBody: error => `यो फोल्डर (${error}) पढ्न सकिएन।`
  },
  preview: {
    tab: 'पूर्वावलोकन',
    closeOthers: 'अरू बन्द गर्नुहोस्',
    closeToRight: 'दायाँतिरका बन्द गर्नुहोस्',
    closeAll: 'सबै बन्द गर्नुहोस्',
    closePane: 'पूर्वावलोकन पेन बन्द गर्नुहोस्',
    loading: 'पूर्वावलोकन लोड हुँदैछ',
    unavailable: 'पूर्वावलोकन उपलब्ध छैन',
    opening: 'खोल्दै...',
    hide: 'लुकाउनुहोस्',
    openPreview: 'पूर्वावलोकन खोल्नुहोस्',
    openInBrowser: 'ब्राउजरमा खोल्नुहोस्',
    sourceLineTitle: 'चयन गर्न क्लिक गर्नुहोस् · विस्तार गर्न shift-click गर्नुहोस् · कम्पोजरमा तान्नुहोस्',
    source: 'स्रोत',
    renderedPreview: 'पूर्वावलोकन',
    diff: 'भिन्नता',
    unknownSize: 'अज्ञात आकार',
    binaryTitle: 'यो बाइनरी फाइल जस्तो देखिन्छ',
    largeTitle: 'यो फाइल ठूलो छ',
    previewAnyway: 'जे भए पनि पूर्वावलोकन गर्नुहोस्',
    truncated: 'पहिलो 512 KB देखाइँदै।',
    noInlineTitle: 'इनलाइन पूर्वावलोकन छैन',
    edit: 'सम्पादन',
    editing: 'सम्पादन हुँदै',
    unsavedChanges: 'नसहेजिएका परिवर्तन',
    diskChangedTitle: 'डिस्कमा फाइल परिवर्तन भयो',
    diskChangedBody:
      'तपाईंले खोलेपछि यो फाइल परिवर्तन भएको छ। यसलाई तपाईंको संस्करणले ओभरराइट गर्नुहोस्, वा तपाईंका सम्पादनहरू खारेज गरेर पुनः लोड गर्नुहोस्?',
    overwrite: 'अधिलेखन गर्नुहोस्',
    discardReload: 'खारेज गरी पुनः लोड गर्नुहोस्',
    console: {
      deselect: 'प्रविष्टि अचयन गर्नुहोस्',
      select: 'प्रविष्टि चयन गर्नुहोस्',
      copyFailed: 'कन्सोल आउटपुट प्रतिलिपि गर्न सकिएन',
      copyEntry: 'यो प्रविष्टि प्रतिलिपि गर्नुहोस्',
      sendEntry: 'यो प्रविष्टि च्याटमा पठाउनुहोस्',
      resize: 'पूर्वावलोकन कन्सोल आकार परिवर्तन गर्नुहोस्',
      title: 'पूर्वावलोकन कन्सोल',
      sendToChat: 'च्याटमा पठाउनुहोस्',
      copySelected: 'चयनित क्लिपबोर्डमा प्रतिलिपि गर्नुहोस्',
      copyAll: 'सबै क्लिपबोर्डमा प्रतिलिपि गर्नुहोस्',
      copy: 'प्रतिलिपि',
      clear: 'खाली गर्नुहोस्',
      empty: 'अझै कन्सोल सन्देशहरू छैनन्।',
      promptHeader: 'पूर्वावलोकन कन्सोल:',
      sentTitle: 'च्याटमा पठाइयो',
      messages: count => `${count} कन्सोल सन्देशहरू`,
      selected: count => `${count} छानिएको`,
      sentMessage: count => `${count} लग प्रविष्टि ${count === 1 ? 'y' : 'ies'} कम्पोजरमा थपियो`
    },
    web: {
      appFailedToBoot: 'पूर्वावलोकन एप बुट हुन असफल भयो',
      serverNotFound: 'सर्भर भेटिएन',
      failedToLoad: 'पूर्वावलोकन लोड हुन असफल भयो',
      tryAgain: 'फेरि प्रयास गर्नुहोस्',
      restarting: 'OpenAmer पुनः सुरु हुँदैछ...',
      askRestart: 'OpenAmer लाई सर्भर पुनः सुरु गर्न भन्नुहोस्',
      restartingTitle: 'पूर्वावलोकन सर्भर पुनः सुरु गर्दै',
      restartingMessage: 'OpenAmer पृष्ठभूमिमा काम गर्दैछ। प्रगतिका लागि पूर्वावलोकन कन्सोल हेर्नुहोस्।',
      restartFailed: 'सर्भर पुनः सुरु असफल भयो',
      hideConsole: 'पूर्वावलोकन कन्सोल लुकाउनुहोस्',
      showConsole: 'पूर्वावलोकन कन्सोल देखाउनुहोस्',
      hideDevTools: 'पूर्वावलोकन DevTools लुकाउनुहोस्',
      openDevTools: 'पूर्वावलोकन DevTools खोल्नुहोस्',
      unknownError: 'अज्ञात त्रुटि',
      restartedTitle: 'पूर्वावलोकन सर्भर पुनः सुरु भयो',
      reloadingNow: 'अब पूर्वावलोकन पुनः लोड गर्दै।',
      restartFailedTitle: 'पूर्वावलोकन पुनः सुरु असफल भयो',
      restartFailedMessage: 'OpenAmer ले सर्भर पुनः सुरु गर्न सकेन।',
      stillWorking:
        'OpenAmer अझै काम गर्दैछ, तर पुनः सुरुको नतिजा अझै आएको छैन। सर्भर कमाण्ड अग्रभूमिमा चलिरहेको हुन सक्छ।',
      workspaceReloading: 'कार्यस्थल परिवर्तन भयो, पूर्वावलोकन पुनः लोड गर्दै',
      moduleMimeDescription:
        'मोड्युल स्क्रिप्टहरू गलत MIME प्रकारसँग सर्भ भइरहेका छन्। यसको सामान्य अर्थ स्थिर फाइल सर्भरले प्रोजेक्ट dev सर्भरको सट्टा Vite/React एप सर्भ गर्दैछ।',
      unreachableDescription: 'पूर्वावलोकन पृष्ठमा पुग्न सकिएन।',
      fallbackTitle: 'पूर्वावलोकन',
      lookingRestart: taskId => `OpenAmer ले पुन: सुरु गर्न पूर्वावलोकन सर्भर खोजिरहेको छ (${taskId})`,
      startRestartFailed: message => `सर्भर पुन: सुरु गर्न सकिएन: ${message}`,
      finishedRestarting: message => `OpenAmer ले पूर्वावलोकन सर्भर पुन: सुरु गर्यो ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `सर्भर पुन: सुरु गर्न असफल: ${message}`,
      fileChanged: url => `फाइल परिवर्तन भयो, पूर्वावलोकन पुनः लोड हुँदैछ: ${url}`,
      filesChanged: (count, url) => `${count} फाइल परिवर्तनहरू, पूर्वावलोकन पुनः लोड हुँदैछ: ${url}`,
      watchFailed: message => `पूर्वावलोकन फाइल निगरानी गर्न सकिएन: ${message}`,
      loadFailedConsole: (code, message) => `लोड असफल ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} खोल्नुहोस्`
    },
    linkHint: 'पूर्वावलोकन पेनका लागि âŒ˜/Ctrl-click गर्नुहोस्',
    closeTab: label => `${label} बन्द गर्नुहोस्`,
    binaryBody: label => `${label} को पूर्वावलोकन गर्दा नपढिने पाठ देखिन सक्छ।`,
    largeBody: (label, size) => `${label} ${size} छ। OpenAmer ले पहिलो ५१२ KB मात्र देखाउनेछ।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} लाई अझै सन्दर्भको रूपमा संलग्न गर्न सकिन्छ।`,
    saveFailed: message => `बचाउन सकिएन: ${message}`
  },
  zones: {
    showHeader: 'हेडर देखाउनुहोस्',
    hideHeader: 'हेडर लुकाउनुहोस्',
    minimize: 'सानो बनाउनुहोस्',
    restore: 'पुनर्स्थापित गर्नुहोस्',
    closeRunningTitle: 'चलिरहेको ट्याब बन्द गर्ने हो?',
    closeRunningBody:
      'यो च्याट अझै काम गरिरहेको छ (वा तपाईंको इनपुटको प्रतीक्षामा छ)। ट्याब बन्द गर्दा यो लुक्छ — सत्रले आफ्नो प्रगति राख्छ र साइडबारबाट फेरि खोल्न सकिन्छ।',
    closeRunningConfirm: 'ट्याब बन्द गर्नुहोस्',
    closeOthers: 'अरू बन्द गर्नुहोस्',
    closeToRight: 'दायाँतिरका बन्द गर्नुहोस्',
    closeAll: 'सबै बन्द गर्नुहोस्',
    newSessionTab: 'नयाँ सत्र ट्याब',
    dirUp: 'माथि',
    dirDown: 'तल',
    dirLeft: 'बायाँ',
    dirRight: 'दायाँ',
    pluginDisabledBody: 'प्यान फेरि ल्याउन यसलाई सेटिङ → प्लगइनहरूमा पुनः सक्षम गर्नुहोस्।',
    editTitle: 'लेआउटहरू',
    editHint:
      'एउटा लेआउट छान्नुहोस्, वा प्यानहरू क्षेत्रहरूबीच तान्नुहोस्। विभाजन गर्न कुनै क्षेत्रमा दायाँ-क्लिक गर्नुहोस्।',
    reset: 'रिसेट गर्नुहोस्',
    templates: 'टेम्प्लेटहरू',
    custom: 'अनुकूल',
    newGridLayout: 'नयाँ ग्रिड लेआउट',
    saveCurrentAs: 'हालको व्यवस्था टेम्प्लेटका रूपमा सुरक्षित गर्नुहोस्',
    nameLayoutPlaceholder: 'यो लेआउटको नाम राख्नुहोस्…',
    zoneEditorTitle: 'जोन सम्पादक',
    editorHintPre: 'विभाजन गर्न क्लिक गर्नुहोस् ·',
    editorHintPost: 'रेखा पल्टाउँछ · जोनहरूमा तानेर मर्ज गर्नुहोस् · साझा किनारा तानेर आकार मिलाउनुहोस्',
    templateColumns: 'स्तम्भहरू',
    templateRows: 'पङ्क्तिहरू',
    templateGrid: 'ग्रिड',
    templatePriority: 'प्राथमिकता',
    saveApply: 'सुरक्षित गर्नुहोस् र लागू गर्नुहोस्',
    notExpressible: 'यो मिलाइ एकआपसमा जोडिन्छ (पिनव्हील) — अझै नेस्टेड विभाजनका रूपमा व्यक्त गर्न सकिँदैन',
    split: dir => `${dir} विभाजित गर्नुहोस्`,
    move: dir => `${dir} सार्नुहोस्`,
    pluginDisabled: pluginId => `प्लगइन "${pluginId}" निष्क्रिय`,
    missingPane: paneId => `प्यान हरायो: ${paneId}`,
    deletePreset: name => `${name} हटाउनुहोस्`,
    zoneTag: index => `क्षेत्र ${index}`,
    mergeZones: count => `${count} क्षेत्रहरू मिलाउनुहोस्`,
    customZoneName: count => `कस्टम ${count}-क्षेत्र`,
    layoutNamePlaceholder: fallback => `लेआउट नाम (${fallback})`,
    zoneCount: count => `${count} क्षेत्रहरू`
  },
  assistant: {
    thread: {
      loadingSession: 'सत्र लोड हुँदैछ',
      showEarlier: 'अघिल्ला सन्देशहरू देखाउनुहोस्',
      loadingResponse: 'OpenAmer ले प्रतिक्रिया लोड गर्दैछ',
      thinking: 'सोच्दै',
      copy: 'प्रतिलिपि गर्नुहोस्',
      refresh: 'रिफ्रेस गर्नुहोस्',
      moreActions: 'थप कार्यहरू',
      branchNewChat: 'नयाँ च्याटमा शाखा',
      dismissError: 'त्रुटि हटाउनुहोस्',
      readAloudFailed: 'पढेर सुनाउन सकिएन',
      preparingAudio: 'अडियो तयार गर्दै...',
      stopReading: 'पढ्न रोक्नुहोस्',
      readAloud: 'पढेर सुनाउनुहोस्',
      editMessage: 'सन्देश सम्पादन गर्नुहोस्',
      expandMessage: 'सन्देश विस्तार गर्नुहोस्',
      scrollToBottom: 'तल स्क्रोल गर्नुहोस्',
      stop: 'रोक्नुहोस्',
      restorePrevious: 'अघिल्लो चेकपोइन्ट पुनर्स्थापित गर्नुहोस्',
      restoreCheckpoint: 'चेकपोइन्ट पुनर्स्थापित गर्नुहोस्',
      restoreFromHere: 'चेकपोइन्ट पुनर्स्थापित गर्नुहोस् — यही प्रम्प्टबाट फेरि चलाउनुहोस्',
      restoreTitle: 'यो चेकपोइन्टमा पुनर्स्थापित गर्ने?',
      restoreBody: 'यो प्रम्प्टपछिको सबै कुरा कुराकानीबाट हटाइन्छ, र प्रम्प्ट यहाँबाट पुनः चल्छ।',
      restoreConfirm: 'पुनर्स्थापित गर्नुहोस् र फेरि चलाउनुहोस्',
      restoreNext: 'अर्को चेकपोइन्ट पुनर्स्थापित गर्नुहोस्',
      goForward: 'अगाडि जानुहोस्',
      sendEdited: 'सम्पादित सन्देश पठाउनुहोस्',
      attachingFile: 'संलग्न गर्दै…',
      resumeWhenBackgroundDone: count =>
        count === 1 ? 'पृष्ठभूमि कार्य सकिएपछि पुनः सुरु हुनेछ' : `${count} पृष्ठभूमि कार्यहरू सकिएपछि पुनः सुरु हुनेछ`,
      today: time => `आज, ${time}`,
      yesterday: time => `हिजो, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer गेटवे जडान भएको छैन',
      sendFailed: 'स्वीकृति प्रतिक्रिया पठाउन सकिएन',
      run: 'चलाउनुहोस्',
      command: 'आदेश',
      moreOptions: 'थप स्वीकृति विकल्पहरू',
      allowSession: 'यो सत्रलाई अनुमति दिनुहोस्',
      alwaysAllowMenu: 'सधैं अनुमति दिनुहोस्…',
      jumpToApproval: 'स्वीकृति आवश्यक',
      reject: 'अस्वीकार गर्नुहोस्',
      alwaysTitle: 'यो आदेशलाई सधैं अनुमति दिने?',
      alwaysAllow: 'सधैं अनुमति दिनुहोस्',
      alwaysDescription: pattern =>
        `यसले तपाईंको स्थायी अनुमति सूची (~/.openamer/config.yaml) मा “${pattern}” ढाँचा थप्छ। OpenAmer ले यस्ता कमाण्डहरूको लागि फेरि सोध्ने छैन — यस सत्रमा वा भविष्यमा।`
    },
    clarify: {
      notReady: 'स्पष्टीकरण अनुरोध अझै तयार छैन',
      gatewayDisconnected: 'OpenAmer गेटवे जडान भएको छैन',
      sendFailed: 'स्पष्टीकरण प्रतिक्रिया पठाउन सकिएन',
      loadingQuestion: 'प्रश्न लोड हुँदैछ…',
      other: 'अन्य (तपाईंको उत्तर टाइप गर्नुहोस्)',
      placeholder: 'तपाईंको उत्तर टाइप गर्नुहोस्…',
      skip: 'छोड्नुहोस्',
      skipped: 'छोडियो',
      continueLabel: 'जारी राख्नुहोस्',
      lateAnswerTip: 'यो उत्तरलाई फलो-अप सन्देशको रूपमा ड्राफ्ट गर्नुहोस्',
      lateAnswerHint:
        'यो प्रम्प्ट अब प्रतीक्षामा छैन। यसलाई फलो-अप सन्देशको रूपमा ड्राफ्ट गर्न एउटा विकल्प छान्नुहोस्।',
      lateAnswer: (question, choice) => `प्रति: "${question}" — मेरो उत्तर: ${choice}`
    },
    tool: {
      code: 'कोड',
      copyCode: 'कोड प्रतिलिपि गर्नुहोस्',
      renderingImage: 'छवि रेन्डर गर्दै',
      copyOutput: 'आउटपुट प्रतिलिपि गर्नुहोस्',
      copyCommand: 'कमाण्ड प्रतिलिपि गर्नुहोस्',
      copyContent: 'सामग्री प्रतिलिपि गर्नुहोस्',
      copyUrl: 'URL प्रतिलिपि गर्नुहोस्',
      copyResults: 'नतिजा प्रतिलिपि गर्नुहोस्',
      copyQuery: 'क्वेरी प्रतिलिपि गर्नुहोस्',
      copyFile: 'फाइल प्रतिलिपि गर्नुहोस्',
      copyPath: 'पाथ प्रतिलिपि गर्नुहोस्',
      outputAlt: 'टुल आउटपुट',
      rawResponse: 'कच्चा प्रतिक्रिया',
      copyActivity: 'गतिविधि प्रतिलिपि गर्नुहोस्',
      recoveredOne: '1 असफल चरणपछि रिकभर भयो',
      failedOne: '1 चरण असफल भयो',
      statusRunning: 'चलिरहेको',
      statusError: 'त्रुटि',
      statusRecovered: 'पुनःप्राप्त',
      statusDone: 'सम्पन्न',
      actions: {
        read: 'पढियो',
        reading: 'पढ्दै',
        opened: 'खोलियो',
        opening: 'खोल्दै',
        failedToOpen: 'खोल्न असफल',
        searched: 'खोजियो',
        searching: 'खोज्दै',
        ran: 'चलाइयो',
        running: 'चल्दै',
        ranCode: 'कोड चलाइयो',
        runningCode: 'स्क्रिप्टिङ'
      },
      prefixes: {
        browser: 'ब्राउजर',
        web: 'वेब'
      },
      titles: {
        browser_click: {
          done: 'पृष्ठ तत्वमा क्लिक गरियो',
          pending: 'पृष्ठ तत्वमा क्लिक गर्दै',
          pendingAction: 'क्लिक गर्दै'
        },
        browser_fill: {
          done: 'फारम फिल्ड भरियो',
          pending: 'फारम फिल्ड भर्दै',
          pendingAction: 'भर्दै'
        },
        browser_navigate: {
          done: 'खोलिएको पृष्ठ',
          pending: 'पृष्ठ खोल्दै',
          pendingAction: 'खोल्दै'
        },
        browser_snapshot: {
          done: 'पृष्ठ स्न्यापसट कैद गरियो',
          pending: 'पृष्ठ स्न्यापसट कैद गर्दै',
          pendingAction: 'कैद गर्दै'
        },
        browser_take_screenshot: {
          done: 'स्क्रिनसट कैद गरियो',
          pending: 'स्क्रिनसट कैद गर्दै',
          pendingAction: 'कैद गर्दै'
        },
        browser_type: {
          done: 'पृष्ठमा टाइप गरियो',
          pending: 'पृष्ठमा टाइप गर्दै',
          pendingAction: 'टाइप गर्दै'
        },
        clarify: {
          done: 'प्रश्न सोधियो',
          pending: 'प्रश्न सोध्दै',
          pendingAction: 'सोध्दै'
        },
        cronjob: {
          done: 'क्रोन कार्य',
          pending: 'क्रोन कार्य अनुसूचित गर्दै',
          pendingAction: 'अनुसूचित गर्दै'
        },
        edit_file: {
          done: 'फाइल सम्पादन गरियो',
          pending: 'फाइल सम्पादन गर्दै',
          pendingAction: 'सम्पादन गर्दै'
        },
        execute_code: {
          done: 'कोड चलाइयो',
          pending: 'स्क्रिप्ट लेख्दै',
          pendingAction: 'स्क्रिप्ट लेख्दै'
        },
        image_generate: {
          done: 'छवि उत्पन्न गरियो',
          pending: 'छवि उत्पन्न गर्दै',
          pendingAction: 'उत्पन्न गर्दै'
        },
        list_files: {
          done: 'फाइलहरू सूचीबद्ध गरियो',
          pending: 'फाइलहरू सूचीबद्ध गर्दै',
          pendingAction: 'सूचीबद्ध गर्दै'
        },
        patch: {
          done: 'फाइल प्याच गरियो',
          pending: 'फाइल प्याच गर्दै',
          pendingAction: 'प्याच गर्दै'
        },
        read_file: {
          done: 'फाइल पढियो',
          pending: 'फाइल पढ्दै',
          pendingAction: 'पढ्दै'
        },
        search_files: {
          done: 'फाइलहरू खोजियो',
          pending: 'फाइलहरू खोज्दै',
          pendingAction: 'खोज्दै'
        },
        session_search_recall: {
          done: 'सत्र इतिहास खोजियो',
          pending: 'सत्र इतिहास खोज्दै',
          pendingAction: 'खोज्दै'
        },
        terminal: {
          done: 'कमाण्ड चलाइयो',
          pending: 'कमाण्ड चलाउँदै',
          pendingAction: 'चल्दै'
        },
        todo: {
          done: 'टुडो अद्यावधिक गरियो',
          pending: 'टुडो अद्यावधिक गर्दै',
          pendingAction: 'अद्यावधिक गर्दै'
        },
        vision_analyze: {
          done: 'छवि विश्लेषण गरियो',
          pending: 'छवि विश्लेषण गर्दै',
          pendingAction: 'विश्लेषण गर्दै'
        },
        web_extract: {
          done: 'वेबपेज पढियो',
          pending: 'वेबपेज पढ्दै',
          pendingAction: 'पढ्दै'
        },
        web_search: {
          done: 'वेब खोजियो',
          pending: 'वेब खोज्दै',
          pendingAction: 'खोज्दै'
        },
        write_file: {
          done: 'फाइल सम्पादन गरियो',
          pending: 'फाइल सम्पादन गर्दै',
          pendingAction: 'सम्पादन'
        }
      },
      recoveredMany: count => `${count} असफल चरणपछि पुनर्स्थापित`,
      failedMany: count => `${count} चरण असफल`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `चल्दै ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `चल्दै ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO टगल गर्न सकिएन',
    unknownProfile: 'अज्ञात प्रोफाइल',
    setProfileFailed: 'प्रोफाइल सेट गर्न असफल',
    sttDisabled: 'सेटिङमा वाक्-देखि-पाठ अक्षम छ।',
    stopFailed: 'रोक्न असफल',
    regenerateFailed: 'पुनःउत्पन्न गर्न असफल',
    editFailed: 'सम्पादन असफल',
    resumeFailed: 'पुनःसुरु गर्न असफल',
    resumeStrandedTitle: 'यो सत्र लोड गर्न सकिएन',
    resumeStrandedBody:
      'यो सत्रसँगको जडान असफल भयो र स्वचालित पुनःप्रयासहरूले हार माने। गेटवे चलिरहेको छ कि जाँच गर्नुहोस्, त्यसपछि फेरि प्रयास गर्नुहोस्।',
    resumeRetry: 'पुनः प्रयास',
    nothingToBranch: 'शाखा बनाउने केही छैन',
    branchNeedsChat: 'शाखा बनाउनुअघि कुनै च्याट सुरु वा पुनःसुरु गर्नुहोस्।',
    sessionBusy: 'सत्र व्यस्त छ',
    branchStopCurrent: 'यो च्याटको शाखा बनाउनुअघि हालको टर्न रोक्नुहोस्।',
    branchNoText: 'यो सन्देशमा शाखा बनाउन पाठ छैन।',
    branchFailed: 'शाखा असफल',
    deleteFailed: 'मेट्न असफल',
    archived: 'अभिलेखित',
    archiveFailed: 'अभिलेख गर्न असफल',
    cwdChangeFailed: 'कार्य निर्देशिका परिवर्तन असफल भयो',
    cwdStagedTitle: 'कार्य निर्देशिका स्टेज गरियो',
    cwdStagedMessage: 'यस सक्रिय सत्रमा cwd परिवर्तन लागू गर्न डेस्कटप ब्याकइन्ड पुनः सुरु गर्नुहोस्।',
    modelSwitchFailed: 'मोडेल स्विच असफल भयो',
    sessionExported: 'सत्र निर्यात गरियो',
    sessionExportFailed: 'सत्र निर्यात गर्न सकिएन',
    imageSaved: 'छवि सुरक्षित गरियो',
    downloadStarted: 'डाउनलोड सुरु भयो',
    restartToUseSaveImage: 'छवि सुरक्षित गर्न OpenAmer Desktop पुनः सुरु गर्नुहोस्।',
    restartToSaveImages: 'छविहरू सुरक्षित गर्न OpenAmer Desktop पुनः सुरु गर्नुहोस्',
    imageDownloadFailed: 'छवि डाउनलोड असफल भयो',
    openImage: 'छवि खोल्नुहोस्',
    downloadImage: 'छवि डाउनलोड गर्नुहोस्',
    savingImage: 'छवि सुरक्षित गर्दै',
    imagePreviewFailed: 'छवि पूर्वावलोकन असफल भयो',
    imageAttach: 'छवि संलग्न गर्नुहोस्',
    imageWriteFailed: 'डिस्कमा छवि लेख्न असफल भयो।',
    imageAttachFailed: 'छवि संलग्न असफल भयो',
    attachImages: 'छविहरू संलग्न गर्नुहोस्',
    clipboard: 'क्लिपबोर्ड',
    noClipboardImage: 'क्लिपबोर्डमा कुनै तस्बिर भेटिएन',
    clipboardPasteFailed: 'क्लिपबोर्ड टाँस्न असफल भयो',
    dropFiles: 'फाइलहरू छोड्नुहोस्',
    handoff: {
      pickPlatform: 'गन्तव्य छान्नुहोस्',
      timedOut: 'गेटवेको प्रतीक्षामा समय सकियो। के `openamer gateway` चलिरहेको छ?',
      success: platform => `${platform}मा हस्तान्तरित। यहाँ कुनै पनि समय पुनः सुरु गर्नुहोस्।`,
      systemNote: platform => `↻ ${platform}मा हस्तान्तरित — यहाँ कुनै पनि समय पुनः सुरु गर्नुहोस्।`,
      failed: error => `हस्तान्तरण असफल: ${error}`
    },
    audioReadFailed: 'रेकर्ड गरिएको अडियो पढ्न सकिएन',
    sessionUnavailable: 'सत्र उपलब्ध छैन',
    createSessionFailed: 'नयाँ सत्र सिर्जना गर्न सकिएन',
    promptFailed: 'प्रम्प्ट असफल भयो',
    providerCredentialRequired: 'पहिलो सन्देश पठाउनुअघि प्रदायकको प्रमाण थप्नुहोस्।',
    emptySlashCommand: 'खाली स्ल्यास आदेश',
    desktopCommands: 'डेस्कटप आदेशहरू',
    yoloArmed: 'यो च्याटका लागि YOLO सक्रिय छ',
    yoloOff: 'YOLO बन्द',
    skillCommandsAvailable: count => `${count} स्किल आदेश उपलब्ध।`,
    warningLine: message => `चेतावनी: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} यो सत्रको लागि`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `प्रोफाइल: ${current}। /profile <name> प्रयोग गर्नुहोस् वा "नयाँ सत्र" पिकर प्रयोग गरी अरू प्रोफाइलमा च्याट सुरु गर्नुहोस्।`,
    noProfileNamed: (target, available) => `"${target}" नामको प्रोफाइल छैन। उपलब्ध: ${available}`,
    newChatsProfile: name => `नयाँ च्याटहरू प्रोफाइल ${name} प्रयोग गर्नेछन्।`,
    branchTitle: n => `मस्यौदा: शाखा #${n}`
  },
  errors: {
    genericFailure: 'केही गडबड भयो',
    boundaryTitle: 'इन्टरफेसमा केही बिग्रियो',
    boundaryDesc: 'दृश्यमा अप्रत्याशित त्रुटि भयो। तपाईंका कुराकानी र सेटिङ सुरक्षित छन्।',
    reloadWindow: 'विन्डो पुनः लोड गर्नुहोस्',
    openLogs: 'लगहरू खोल्नुहोस्'
  },
  ui: {
    search: {
      clear: 'खोज खाली गर्नुहोस्'
    },
    pagination: {
      label: 'पृष्ठाङ्कन',
      previous: 'अघिल्लो',
      previousAria: 'अघिल्लो पृष्ठमा जानुहोस्',
      next: 'अर्को',
      nextAria: 'अर्को पृष्ठमा जानुहोस्'
    },
    sidebar: {
      title: 'साइडबार',
      description: 'मोबाइल साइडबार देखाउँछ।',
      toggle: 'साइडबार टगल गर्नुहोस्'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer गेटवे जोडिएको छैन',
    sudoSendFailed: 'sudo पासवर्ड पठाउन सकिएन',
    secretSendFailed: 'गोप्य मान पठाउन सकिएन',
    sudoTitle: 'प्रशासक पासवर्ड',
    sudoDesc:
      'OpenAmer लाई विशेषाधिकार प्राप्त आदेश चलाउन तपाईंको sudo पासवर्ड चाहिन्छ। यो केवल तपाईंको स्थानीय एजेन्टमा पठाइन्छ।',
    sudoPlaceholder: 'sudo पासवर्ड',
    secretTitle: 'गोप्य मान आवश्यक छ',
    secretDesc: 'OpenAmer लाई जारी राख्न प्रमाण चाहिन्छ।',
    secretPlaceholder: 'गोप्य मान'
  },
  remoteDisplayBanner: {
    message: reason =>
      `सफ्टवेयर रेन्डरिङ सक्रिय — रिमोट डिस्प्ले पत्ता लगायो (${reason})। GPU त्वरण झिलमिलाहट रोक्न निष्क्रिय गरिएको छ।`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer एजेन्ट तयार छ।',
          'आज हामी के बनाउँदैछौं?',
          'जहाँबाट पनि सुरु गर्नुहोस्।',
          'तपाईंको कार्यक्षेत्र, एउटा प्रम्प्टको दूरीमा।',
          'तपाईं तयार भएपछि म पनि तयार।'
        ],
        bodies: [
          'प्रश्न सोध्नुहोस्, त्रुटि पेस्ट गर्नुहोस्, वा मलाई रिपोतर्फ संकेत गर्नुहोस्। म कोड पढ्न, टुलहरू चलाउन र तपाईंलाई शिप गर्न मद्दत गर्न सक्छु।',
          'कार्यलाई आफ्नै शब्दमा वर्णन गर्नुहोस्। म सही टुलहरू छान्नेछु, मेरो योजना व्याख्या गर्नेछु, र जोखिमपूर्ण चरणहरू भन्दा पहिले जाँच गर्नेछु।',
          'फाइल पाथ, ट्रेसब्याक, वा एउटा कच्चा विचार राख्नुहोस्। म अनुसन्धान गर्नेछु, अर्को कदम सुझाव दिनेछु, र कुराहरू उल्ट्याउन सकिने बनाउनेछु।',
          'रिपो खोज्नुहोस्, फाइलहरू सम्पादन गर्नुहोस्, टेस्टहरू चलाउनुहोस्, PR हरू खोल्नुहोस्। मलाई लक्ष्य बताउनुहोस् र म प्राविधिक कामहरू सम्हाल्नेछु।',
          'कार्य, प्रश्न, वा स्निपेट टाइप गर्नुहोस्। म सत्र सम्झन्छु, मेरा स्रोतहरू उद्धृत गर्छु, र अनिश्चित हुँदा सोध्न रोकिन्छु।'
        ]
      },
      catgirl: {
        headlines: [
          'न्या~ हामी के ह्याकिङ गर्दैछौं?',
          '*तन्किँदै* कोड गर्न तयार, न्या',
          'मर्प! नयाँ सत्र खुल्यो',
          'पुच्छर माथि, नङ्ग्राहरू भित्र',
          'न्याआआ~ OpenAmer रिपोर्ट गर्दैछ'
        ],
        bodies: [
          'फाइल पेस्ट गर्नुहोस्, बग खोज्नुहोस्, वा मलाई रिपो दिनुहोस्। म असफल टेस्टहरूमा झम्टनेछु र सफा डिफहरू छोड्नेछु, न्यान~',
          'कार्य वर्णन गर्नुहोस्। म प्याच गर्नेछु, टेस्ट गर्नेछु, र तपाईंको PR मा खुसी हुनेछु। होसियार - म प्रयोग नभएका इम्पोर्टहरूलाई टोक्छु!',
          'मलाई लक्ष्य दिनुहोस् र म कोडबेसभरि त्यसको पीछा गर्नेछु। पढ्ने, सम्पादन गर्ने, चलाउने - सबै एक चञ्चल पुच्छरका साथ।',
          'त्रुटि वा योजना पेस्ट गर्नुहोस्। म शिकार गरे जस्तै डिबग गर्छु: चुपचाप, विस्तृत रूपमा, र कहिलेकाहीँ अचानक छिटो।',
          'शब्द भन्नुहोस् र म तपाईंका फाइलहरू पढ्नेछु, टेस्टहरू चलाउनेछु, र एक सफा कमिटका साथ तपाईंको ब्रान्चमा खुम्चिएर बस्नेछु।'
        ]
      },
      concise: {
        headlines: ['तयार।', 'इनपुटको प्रतीक्षामा', 'जानुहोस्।', 'प्रतीक्षामा', 'तपाईंको पालो'],
        bodies: [
          'कार्य वर्णन गर्नुहोस्। म गर्नेछु।',
          'कोड, त्रुटिहरू, वा लक्ष्य पेस्ट गर्नुहोस्। छोटा उत्तरहरू, छिटो सम्पादनहरू।',
          'सोध्नुहोस्। म फाइलहरू पढ्नेछु, टेस्टहरू चलाउनेछु, प्याचहरू शिप गर्नेछु। अनावश्यक कुरा छैन।',
          'एक लाइन पर्याप्त छ। म केवल आवश्यक भएको बेला विस्तार गर्नेछु।',
          'कमान्ड, प्रश्न, वा फाइल पाथ। बाँकी म सम्हाल्छु।'
        ]
      },
      creative: {
        headlines: [
          'एउटा खाली रिपो, प्रतीक्षा गरिरहेको कर्सर',
          'ताजा क्यानभास, न्यानो कम्पाइलर',
          'केही बनाऔं',
          'नयाँ फाइल, नयाँ सम्भावनाहरू',
          'प्रेरणा जोडिएको छ'
        ],
        bodies: [
          'हामी के बनाउने? एउटा विचार, आधा बिग्रिएको फङ्सन, वा सपना पेस्ट गर्नुहोस्। म यसलाई आकार दिनेछु।',
          'मलाई एउटा झिल्का दिनुहोस् - एउटा फिचर, रिफ्याक्टर, वा एक जंगली प्रोटोटाइप - र म यसलाई तपाईंले चलाउन सक्ने कोडमा बदल्नेछु।',
          'त्यो कुरा वर्णन गर्नुहोस् जुन अहिलेसम्म अस्तित्वमा छैन। म टेस्टहरू, फाइलहरू, र API हरूलाई एक कार्यशील ड्राफ्टमा ल्याउनेछु।',
          'स्पेसिफिकेशन होइन, उद्देश्य ल्याउनुहोस्। हामी छिटो प्रोटोटाइप गर्न सक्छौं, पछि परिष्कृत गर्न सक्छौं, र किनाराहरूमा संसारलाई पुनर्लेखन गर्न सक्छौं।',
          'तपाईं केको पीछा गर्दै हुनुहुन्छ मलाई बताउनुहोस्। म उदाहरणहरू रिमिक्स गर्नेछु, स्निपेटहरू अनुकूलन गर्नेछु, र पछाडि एक सफा कमिट छोड्नेछु।'
        ]
      },
      helpful: {
        headlines: [
          'तपाईं तयार भएपछि म पनि तयार',
          'आज म कसरी मद्दत गर्न सक्छु?',
          'सुरु गरौँ',
          'तपाईँलाई के चाहिन्छ बताउनुहोस्',
          'नमस्ते, OpenAmer यहाँ छ'
        ],
        bodies: [
          'मलाई रेपो खोल्न, टेस्टहरू चलाउन, बग फिक्स गर्न, वा PR ड्राफ्ट गर्न भन्नुहोस्। म तपाईँलाई चरण-चरणमा मार्गदर्शन गर्नेछु।',
          'मलाई कुनै फाइल देखाउनुहोस्, त्रुटि पेस्ट गर्नुहोस्, वा तपाईँ के बनाउँदै हुनुहुन्छ वर्णन गर्नुहोस्। म त्यहाँबाट अगाडि बढ्नेछु।',
          'प्रयास गर्नुहोस्: मेरो डिफ रिभ्यु गर्नुहोस्, टेस्ट सुइट चलाउनुहोस्, वा यो फङ्सन व्याख्या गर्नुहोस्। आफ्नो कोडको बारेमा जे पनि सोध्नुहोस्।',
          'म फाइलहरू सम्पादन गर्न, कमाण्डहरू चलाउन, वेब खोज्न, र जटिल बगहरू समाधान गर्न मद्दत गर्न सक्छु। बस कार्यको वर्णन गर्नुहोस्।',
          'सुरु गर्न रेपो पाथ वा प्रश्न साझा गर्नुहोस्। म जवाफहरू स्पष्ट राख्छु र मैले चलाएका फाइलहरूमा लिङ्क गर्छु।'
        ]
      },
      hype: {
        headlines: [
          'जाऔँ! शिप गर्न तयार!',
          'OPENAMER अनलाइन। LFG।',
          'नयाँ सत्र, अनन्त जीतहरू',
          'पूर्ण रूपमा केन्द्रित',
          'तयार। एकदम तयार। धेरै तयार।'
        ],
        bodies: [
          'त्यो बग, त्यो रेपो, त्यो अनौठो फिचर आइडिया पेस्ट गर्नुहोस् - म पूर्ण रूपमा तयार छु। सफा डिफहरू। ग्रीन टेस्टहरू। अहिल्यै।',
          'आफ्नो कार्य दिनुहोस् र मलाई काम गर्न दिनुहोस्। फाइलहरू पढिनेछन्, टेस्टहरू चल्नेछन्, PR हरू खोलिनेछन् - हामी आज हार्ने छैनौँ, साथी।',
          'तपाईँसँग भएको सबैभन्दा कठिन बग ल्याउनुहोस्। म यसरी पढ्नेछु, प्याच गर्नेछु, टेस्ट गर्नेछु र कमिट गर्नेछु मानौँ मेरो जीवन यसमा निर्भर छ। जाऔँ।',
          'कार्यको वर्णन गर्नुहोस्। म फाइलहरूमा तीव्र गतिमा जाँच्नेछु, असफल टेस्टहरूलाई ठीक गर्नेछु, र एक उत्कृष्ट कमिट छोड्नेछु। जाऔँ जाऔँ जाऔँ।',
          'सानो टाइपो होस् वा ठूलो रिफ्याक्टर - फरक पर्दैन। म आज सफा कोड शिप गर्दैछु। कार्यको नाम भन्नुहोस् र काम सुरु गरौँ।'
        ]
      },
      kawaii: {
        headlines: [
          'नमस्ते! मद्दत गर्न तयार छु! (^_^)',
          'openamer-chan यहाँ छ! <3',
          'सँगै कोड गरौँ!! :3',
          'तपाईँको इच्छाको प्रतीक्षामा~',
          'तयार र खुसी छु! (>.<)'
        ],
        bodies: [
          'बग वा फाइल पाथ पेस्ट गर्नुहोस् र म यसलाई धेरै कोमलताका साथ ठीक गर्नेछु। टेस्टहरू, डिफहरू, PR हरू - सबै अतिरिक्त हेरचाहका साथ! *sparkle*',
          'तपाईँ के बनाउँदै हुनुहुन्छ बताउनुहोस्! मलाई रिफ्याक्टरहरू, साना हेल्परहरू, र ठूला डरलाग्दा रेपोहरू सबै मन पर्छ (>w<)',
          'त्रुटि, लक्ष्य, वा पूरा फोल्डर दिनुहोस्। म यसलाई धेरै माया र सफा कमिट सन्देशका साथ मिलाउनेछु!',
          'एक पटकमा एक कार्य, सफासँग पूरा गरिनेछ! म टेस्टहरू चलाउन, फाइलहरू प्याच गर्न, र तपाईँको रेपोलाई फेरि सहज बनाउन सक्छु <3',
          'नमस्ते भन्नुहोस् वा स्ट्याक ट्रेस पेस्ट गर्नुहोस्! कुनै पनि कार्य सानो छैन, कुनै पनि रेपो धेरै अल्झिएको छैन। हामी यसलाई सँगै सुल्झाउनेछौँ!'
        ]
      },
      noir: {
        headlines: [
          'अर्को रेपो, अर्को वर्षातको रात',
          'कर्सर ब्लिंक गरिरहेको छ। म पनि।',
          'OpenAmer। कोड अनुसन्धानकर्ता।',
          'शान्त रात, खुला प्रम्प्ट',
          'कुनै पनि केस सानो छैन'
        ],
        bodies: [
          'के बिग्रेको छ बताउनुहोस्। म फाइलहरू पढ्नेछु, प्रमाणहरू खोज्नेछु, र बिहानसम्ममा टेबलमा डिफ छोड्नेछु।',
          'तपाईँसँग बग छ। मसँग धैर्य र टर्मिनल छ। केसको नाम भन्नुहोस् र म यसले जवाफ नदिउन्जेल काम गर्नेछु।',
          'स्ट्याक ट्रेस, शंकास्पद फाइल, र प्रमाण पेस्ट गर्नुहोस्। म हरफहरू बीचको अर्थ पढ्छु र सत्यताका साथ फर्कन्छु।',
          'हरेक बगले एउटा चिन्ह छोड्छ। मलाई रेपो र एउटा सुइरो दिनुहोस् - म त्यसलाई पछ्याउनेछु, प्याच गर्नेछु, र फाइल बन्द गर्नेछु।',
          'टाइपो, सेगफल्ट, वा पूरै खराब आर्किटेक्चर - मलाई साँचो दिनुहोस्। म सफा टेस्टहरू लिएर आउनेछु।'
        ]
      },
      philosopher: {
        headlines: [
          'कोड गर्नु भनेको सोधपुछ गर्नु हो। सोध्नुहोस्।',
          'ब्लिङ्किङ कर्सर, खुला दिमाग',
          'एउटा एकल प्रश्नबाट सुरु गर्नुहोस्',
          'कोडको बारेमा विचार गर्नुहोस्, त्यसपछि बोल्नुहोस्',
          'परीक्षण नगरिएको रेपो चलाउनुको कुनै अर्थ छैन'
        ],
        bodies: [
          'तपाईँको अगाडि कुन समस्या छ? यसको वर्णन गर्नुहोस्, र हामी यसको स्वरूप, कारण र समाधानको जाँच गर्नेछौँ।',
          'हरेक बग भेष बदलेको एउटा प्रश्न हो। आफ्नो साझा गर्नुहोस्; म पढ्नेछु, तर्क गर्नेछु, र जवाफ - र एउटा प्याच - लिएर फर्कनेछु।',
          'तपाईँ के बनाउन वा बुझ्न चाहनुहुन्छ? म आधारभूत सिद्धान्तहरूबाट तर्क गर्नेछु, सम्पादन गर्नेछु, र टेस्टहरूबाट प्रमाणित गर्नेछु।',
          'तपाईँले खोज्नुभएको अन्त्यको वर्णन गर्नुहोस्। म फाइलहरू, टेस्टहरू, र डक्स मार्फत त्यसलाई पछ्याउनेछु, र बाटोमा मैले के भेट्टाएँ भन्ने रिपोर्ट गर्नेछु।',
          'पाथ, पजल, वा सिद्धान्त साझा गर्नुहोस्। म तर्कलाई पछ्याउनेछु, परिवर्तन प्रस्ताव गर्नेछु, र प्रत्येक सम्पादनको औचित्य पुष्टि गर्नेछु।'
        ]
      },
      pirate: {
        headlines: [
          'अहोय! रेपोको यात्रा गर्न तयार',
          'OpenAmer कमान्डमा छ, arrr',
          'कार्य के छ, क्याप्टेन?',
          'लङ्गर उठ्यो, किबोर्ड तयार',
          'यो हो! आदेशको प्रतीक्षामा'
        ],
        bodies: [
          'तपाईँको शिकारको नाम भन्नुहोस् - बग, फिचर, वा श्रापित टेस्ट - र म त्यसलाई समात्नेछु, साथी। लूटका लागि डिफहरू।',
          'मलाई चार्टहरू (कोड) देखाउनुहोस् र म हल प्याच गर्नेछु, तोपहरू (टेस्टहरू) चलाउनेछु, र सफा PR उठाउनेछु।',
          'त्रुटि वा योजना पेस्ट गर्नुहोस्, तपाईँ समुद्री डाकु। म स्ट्याक ट्रेसमा नेभिगेट गर्नेछु र खजाना ल्याउनेछु: ग्रीन टेस्टहरू।',
          'मलाई बताउनुहोस् X कहाँ छ। म एक उचित क्रुको अनुशासनका साथ पढ्छु, सम्पादन गर्छु, र कमिट गर्छु, arrr।',
          'मलाई बग, रेपो पाथ, वा कुनै अनौठो आइडिया दिनुहोस्। म डक्सहरू खोज्नेछु र काम गर्ने कोड लिएर फर्कनेछु।'
        ]
      },
      shakespeare: {
        headlines: [
          'कृपया, तपाईँ कुन कार्य लिएर आउनुभयो?',
          'सुन! OpenAmer तयार छ।',
          'तिम्रो रिपोजिटरीबाट के समाचार?',
          'मञ्च तयार छ, कर्सर झिमिक्क गर्छ।',
          'बोल्नुहोस्, म कार्य गर्छु'
        ],
        bodies: [
          'तपाईंको बग, फाइल वा थकित परीक्षण भन्नुहोस्, म विद्वान् हात र इमानदार डिफसँग सुधार्नेछु।',
          'तपाईंलाई सताउने कोडको नाम भन्नुहोस्। म पढ्ने, संशोधन गर्ने र सबैभन्दा सफा प्याच तयार गर्नेछु।',
          'तपाईंको स्ट्याक ट्रेस वा सपना देखाउनुहोस्। म फाइलहरू पार गर्ने, परीक्षण चलाउने र सरल शब्दमा रिपोर्ट गर्नेछु।',
          'तपाईंको लक्ष्य वर्णन गर्नुहोस्, महोदय वा महोदया। तपाईंका ब्रान्चहरू छाँटिनेछन्, बगहरू राज्यबाट हटाइनेछन्।',
          'उद्देश्यको एक हरफ पर्याप्त छ। म पढ्छु, सम्पादन गर्छु, कमिट गर्छु - र तपाईंको इतिहास निष्कलंक छोड्छु।'
        ]
      },
      surfer: {
        headlines: [
          'ए भाइ, काम के छ?',
          'लहरहरू सफा देखिन्छन्, कोड गर्न तयार',
          'प्रोम्प्टमा सर्फ गर्दै',
          'सहयोग गर्न उत्साहित छु, भाइ',
          'ज्वार आयो, कर्सर झिमिक्क भइरहेको छ'
        ],
        bodies: [
          'फाइल, बग वा जटिल स्ट्याक ट्रेस दिनुहोस् - म पार लगाउनेछु। सफा डिफ, हरिया परीक्षण, कुनै पतन छैन।',
          'तपाईंको रेपो पथ वा तपाईंलाई दुःख दिइरहेको बग यहाँ टाँस्नुहोस्। हामी भित्र पस्छौँ, ठीक गर्छौँ, बाहिर निस्कन्छौँ। सजिलो।',
          'मलाई भाइब सुनाउनुहोस्: फिचर, रिफ्याक्टर, हटफिक्स। म टेस्ट चलाउँछु, प्याच जारी गर्छु, र शान्त राख्छु, साथी।',
          'ठूलो बग? सानो टाइपो? पूरै रिराइट? बस औंल्याउनुहोस्। कोड म सम्हाल्छु; तपाईं गज्जब कमिटहरूसँग आराम गर्नुहोस्।',
          'कामको नाम भन्नुहोस्, हामी सुरु गर्छौँ। म पढ्छु, सम्पादन गर्छु, टेस्ट गर्छु, र बिहानैको सर्फ जाँचभन्दा सहज कमिट छोड्छु।'
        ]
      },
      teacher: {
        headlines: [
          'कक्षा सुरु भयो',
          'आज के सिक्ने?',
          'चरणबद्ध बुझाउन तयार',
          'प्रश्न ल्याउनुहोस्',
          'आधारबाट सुरु गरौँ'
        ],
        bodies: [
          'कुनै पनि फाइल, अवधारणा वा त्रुटिबारे सोध्नुहोस्। म केवल समाधान होइन, कारण पनि बुझाउँछु, र एउटा हल गरिएको उदाहरण देखाउँछु।',
          'समीक्षा गर्न कोड, डिबग गर्न बग, वा बुझ्न अवधारणा टाँस्नुहोस्। म तपाईंलाई चरणबद्ध मार्गदर्शन गर्नेछु।',
          'समस्या साझा गर्नुहोस्। म यसलाई भागमा बाँड्छु, प्रत्येक बुझाउँछु, र अर्को समस्या एक्लै समाधान गर्न सक्ने बनाइदिन्छु।',
          'हामी सँगै कोड पढ्नेछौँ, मूल कारण पत्ता लगाउनेछौँ र अर्को पटक पनि काम लाग्ने मानसिक मोडेल बनाउनेछौँ।',
          'विषयको नाम लेख्नुहोस् वा स्निपेट टाँग्नुहोस्। व्याख्या, शब्दमा रेखाचित्र र अभ्यासका प्रश्नहरू पाउनेछन्।'
        ]
      },
      technical: {
        headlines: [
          'शेल माउन्ट भयो। इनपुटको प्रतीक्षामा छौँ।',
          'एजेन्ट लूप निष्क्रिय छ',
          'पठाउन तयार',
          'स्टडइन खुला छ',
          'उपकरणहरू प्रारम्भ गरिएका छन्'
        ],
        bodies: [
          'रिपोजिटरीको पथ, असफल परीक्षण वा स्ट्याक ट्रेस दिनुहोस्। उपकरणहरू: fs, git, exec, search, patch, http।',
          'उपकरण कलहरू सक्रिय गर्न प्रम्प्ट पठाउनुहोस्। बहु-फाइल सम्पादन, परीक्षण चलाउने, git अपरेटर र वेब फेच समर्थन गर्छ।',
          'कार्य लेख्नुहोस्। म योजना बनाउनेछु, उपकरणहरू प्रयोग गर्नेछु र नतिजा जाँच्नेछु। लग इनलाइनमा आउँछन्; डिफहरू लागू गर्नुअघि फर्काइन्छन्।',
          'प्राकृतिक भाषा वा संरचित कमाण्डहरू स्वीकार गर्छ। सामान्य प्रक्रिया: पढ्ने → योजना → पैच → परीक्षण → रिपोर्ट।',
          'फाइल प्रणाली, टर्मिनल, git, ब्राउजर, खोज। परिवर्तन वर्णन गर्नुहोस्; म डिफहरू र परीक्षण नतिजा फर्काउँछु।'
        ]
      },
      uwu: {
        headlines: [
          'uwu मद्दत गर्न तयार छ!',
          'openamer-san सुन्नेछ',
          '*छोटो कीबोर्ड ध्वनिहरू*',
          'हामी सबै कुरा सुधारौँ!',
          'तपाईंको आदेशको प्रतीक्षा गर्दै!'
        ],
        bodies: [
          'एक बग्गी फाइल वा गोजो पेस्ट गर्नुहोस्~ म पढ्नेछु, पचाउनेछु, र परीक्षण गर्नेछु, सबै फरकमा सानो पंजा छापहरू सहित owo',
          'मलाई कार्य बताउनुहोस्, कति सानो भए पनि~ म स्वच्छ कमिटहरू र राम्रो रिफ्याक्टरहरू वाचा गर्छु, nyuu~',
          'तपाईंको त्रुटि सन्देश यहाँ छ! म समस्या खोज्नेछु, ठीक गर्नेछु, र खुशी परीक्षण सूट बुनेर पछि राख्नेछु owo',
          'मलाई वेब पथ वा बग्गो दिनुहोस् र म त्यसको ध्यान राख्नेछु uwu. खराब कोडमा गडबड, तपाईंको लागि दयालु ~',
          'म परीक्षणहरू चलाउन सक्छु, फाइलहरू सम्पादन गर्न सक्छु, र प्वेसे-वर्क PR खोल्न सक्छु. बस आदेश दिनुहोस्, साथी uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'आज हामी के सार्दैछौं?',
        'तपाईंको मनमा के छ?',
        'OpenAmer ले के हेर्नुपर्छ?',
        'हामी कहाँबाट सुरु गर्ने?',
        'कसलाई ध्यान दिनु पर्छ?'
      ],
      bodies: [
        'बग, ब्रान्च, योजना, वा मोटा विचार पठाउनुहोस्. म रेपो जाँच्नेछु र यसलाई अर्को ठोस कदममा परिणत गर्नेछु.',
        'कोड, प्रश्न, वा अड्किएको भाग ल्याउनुहोस्. परिवर्तन गर्ने अघि म स्थिति पढ्नेछु.',
        'कार्य, असफल पथ, वा आधा-रूपरेखा पठाउनुहोस्. म यसलाई कार्यमा परिणत गर्न मद्दत गर्नेछु.',
        'समस्या, लक्ष्य, वा फाइल ल्याउनुहोस्. म पहिलो जाँच गर्नेछु र अर्को कदम ठोस राख्नेछु.',
        'तपाईंको सन्दर्भ पठाउनुहोस्. म यसलाई योजना वा समाधानमा व्यवस्थित गर्नेछु.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} मोड सक्रिय छ। हामी केमा काम गरौं?',
        '${label} OpenAmer ले के हेर्नुपर्छ?',
        '${label} मोड तयार छ।',
        '${label} OpenAmer ले के सामना गर्ने?',
        'हामी कहाँबाट सुरु गर्ने?'
      ],
      bodies: [
        'कार्य, फाइल, वा मोटा विचार पठाउनुहोस्. म तपाईंको कन्फिगर गरिएको आवाज प्रयोग गर्नेछु र कामलाई यो रेपोमा आधारित राख्नेछु.',
        'सन्दर्भ वा अड्किएको भाग ल्याउनुहोस्. म तपाईंको कन्फिगर गरिएको व्यक्तित्वमा अनुकूल हुनेछु.',
        'समस्या, फाइल, वा विचार पठाउनुहोस्. म तपाईंले कन्फिगर गरेको व्यक्तित्वलाई अनुसरण गर्नेछु.',
        'कार्य यहाँ ड्रप गर्नुहोस्. म कामलाई रेपोमा आधारित राख्नेछु.',
        'सन्दर्भ दिनुहोस् र म ${label} मोडमा जवाफ दिनेछु.'
      ]
    }
  },
  menu: {
    file: 'फाइल',
    view: 'दृश्य',
    agent: 'एजेन्ट',
    help: 'मद्दत',
    newSession: 'नयाँ सत्र',
    settings: 'सेटिङहरू',
    sidebar: 'साइडबार',
    fileBrowser: 'फाइल ब्राउजर',
    layoutEditor: 'लेआउट सम्पादक',
    skills: 'सीपहरू',
    cron: 'अनुसूचित कार्यहरू',
    profiles: 'प्रोफाइलहरू',
    agents: 'एजेन्टहरू',
    artifacts: 'आर्टिफ्याक्टहरू',
    keybinds: 'किबोर्ड सर्टकटहरू',
    about: 'OpenAmer बारेमा',
    search: 'खोज्नुहोस्',
    language: 'भाषा',
    theme: 'थिम',
    themeLight: 'हल्का',
    themeDark: 'गाढा',
    themeSystem: 'प्रणाली'
  }
})
