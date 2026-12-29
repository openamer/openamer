import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// te — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const te = defineLocale({
  fileMenu: {
    revealFileManager: 'కలిగిన ఫోల్డర్ను తెరవండి',
    revealInSidebar: 'ఫైల్ ట్రీలో చూపించు',
    copyPath: 'మార్గాన్ని కాపీ చేయి',
    copyRelativePath: 'సాపేక్ష మార్గాన్ని కాపీ చేయి',
    rename: 'పేరు మార్చు…',
    delete: 'తొలగించు',
    renameTitle: 'పేరు మార్చు',
    renameLabel: 'కొత్త పేరు',
    deleteBody: 'ఇది ట్రాష్కు తరలించబడుతుంది — మీరు అక్కడి నుండి పునరుద్ధరించవచ్చు.',
    pathCopied: 'మార్గం కాపీ చేయబడింది',
    revealFinder: 'ఫైండర్లో వెల్లడించు',
    revealExplorer: 'ఫైల్ ఎక్స్ప్లోరర్లో వెల్లడించు',
    deleteTitle: name => `${name} తొలగించాలా?`
  },
  boot: {
    ready: 'OpenAmer Desktop సిద్ధంగా ఉంది',
    steps: {
      connectingGateway: 'లైవ్ డెస్క్టాప్ గేట్వేకు కనెక్ట్ అవుతోంది',
      loadingSettings: 'OpenAmer సెట్టింగ్లు లోడ్ అవుతున్నాయి',
      loadingSessions: 'ఇటీవలి సెషన్లు లోడ్ అవుతున్నాయి',
      startingDesktopConnection: 'డెస్క్టాప్ కనెక్షన్ ప్రారంభమవుతోంది',
      startingOpenAmerDesktop: 'OpenAmer Desktop ప్రారంభమవుతోంది…'
    },
    errors: {
      backgroundExited: 'OpenAmer నేపథ్య ప్రక్రియ నిష్క్రమించింది.',
      backgroundExitedDuringStartup: 'ప్రారంభ సమయంలో OpenAmer నేపథ్య ప్రక్రియ నిష్క్రమించింది.',
      backendStopped: 'బ్యాకెండ్ ఆగిపోయింది',
      desktopBootFailed: 'డెస్క్టాప్ బూట్ విఫలమైంది',
      gatewayConnectionLost: 'గేట్వేకు కనెక్షన్ తెగిపోయింది',
      gatewaySignInRequired: 'గేట్వే సైన్ ఇన్ అవసరం',
      ipcBridgeUnavailable: 'డెస్క్‌టాప్ IPC బ్రిడ్జ్ అందుబాటులో లేదు.'
    },
    failure: {
      signInIncompleteTitle: 'సైన్-ఇన్ అసంపూర్ణం',
      signInIncompleteMessage: 'ప్రామాణీకరణ పూర్తికాకముందే లాగిన్ విండో మూసివేయబడింది.',
      signInFailed: 'సైన్-ఇన్ విఫలమైంది',
      signInToRemoteGateway: 'రిమోట్ గేట్‌వేకు సైన్ ఇన్ చేయండి',
      identityProvider: 'మీ ఐడెంటిటీ ప్రొవైడర్',
      title: 'OpenAmer ప్రారంభించలేకపోయింది',
      description:
        'బ్యాక్‌గ్రౌండ్ గేట్వే పైకి రాలేదు. దిగువ నుండి ఒక పునరుద్ధరణ దశను ప్రయత్నించండి. ఇక్కడ మీ చాట్లు లేదా సెట్టింగ్లను డిలీట్ చేయదు.',
      remoteTitle: 'రిమోట్ గేట్వే సైన్ ఇన్ అవసరం',
      remoteDescription:
        'మీ రిమోట్ గేట్వే సెషన్ కాలేదు. మళ్లీ సైన్ ఇన్ చేసి మళ్లోసాగండి. ఇక్కడ మీ చాట్లు లేదా సెట్టింగ్లను డిలీట్ చేయదు.',
      retry: 'మళ్లీ ప్రయత్నించు',
      repairInstall: 'మరమ్మత్తు ఇన్‌స్టాల్',
      useLocalGateway: 'స్థానిక గేట్వేను ఉపయోగించు',
      gatewaySettings: 'గేట్వే సెట్టింగ్స్',
      back: 'వెనుక',
      openLogs: 'లాగ్స్ తెరు',
      repairHint: 'మరమ్మత్తు ఇన్‌స్టాలర్‌ను మళ్లీ నడుపుతుంది మరియు కొత్త మెషిన్‌పై కొన్ని నిమిషాలు పడవచ్చు.',
      remoteSignInHint: signInLabel =>
        `సేవ్ చేయబడిన రిమోట్ బ్రౌజర్ సెషన్ నుండి సైన్ అవుట్ అవుతుంది, ఆపై ${signInLabel} తెరుస్తుంది. బండిల్డ్ బ్యాకెండ్‌కు మారడానికి లోకల్ గేట్‌వేని ఉపయోగించండి.`,
      signOutAndSignIn: 'సైన్ అవుట్ & సైన్ ఇన్',
      remoteFailureHint:
        'గేట్వే URL మరియు సైన్ ఇన్‌ను గేట్వే సెట్టింగ్స్ క్రింద తనిఖీ చేయండి, లేదా స్థానిక గేట్వేకు మారండి.',
      hideRecentLogs: 'ఇటీవలి లాగ్స్‌ను దాచు',
      showRecentLogs: 'ఇటీవలి లాగ్స్‌ను చూపు',
      signedInTitle: 'సైన్ అవుతోంది',
      signedInMessage: 'రిమోట్ గేట్వేకు మళ్లోసాగుతోంది…',
      signInWithProvider: provider => `${provider}తో సైన్ ఇన్ చేయండి`
    },
    desktopBootFailedWithMessage: message => `డెస్క్‌టాప్ బూట్ విఫలమైంది: ${message}`
  },
  notifications: {
    region: 'నోటిఫికేషన్లు',
    hide: 'దాచండి',
    show: 'చూపండి',
    clearAll: 'అన్నీ క్లియర్ చేయండి',
    dismiss: 'నోటిఫికేషన్ తీసివేయండి',
    details: 'వివరాలు',
    copyDetail: 'వివరాన్ని కాపీ చేయండి',
    copyDetailFailed: 'నోటిఫికేషన్ వివరాన్ని కాపీ చేయలేకపోయాము',
    backendOutOfDateTitle: 'బ్యాకెండ్ పాతది',
    backendOutOfDateMessage:
      'మీ OpenAmer బ్యాకెండ్ ఈ డెస్క్‌టాప్ బిల్డ్ కంటే పాతది మరియు సరిగ్గా పనిచేయకపోవచ్చు. వాటిని సమం చేయడానికి అప్‌డేట్ చేయండి.',
    installMethodUnsupportedTitle: 'మద్దతు లేని ఇన్‌స్టాల్ పద్ధతి',
    updateOpenAmer: 'OpenAmerని అప్‌డేట్ చేయండి',
    updateReadyTitle: 'అప్‌డేట్ సిద్ధంగా ఉంది',
    seeWhatsNew: 'కొత్తది ఏమిటో చూడండి',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STTకి ELEVENLABS_API_KEY అవసరం.',
      elevenLabsRejectedKey: 'ElevenLabs API కీని తిరస్కరించింది (401).',
      gatewayAuthFailed: 'గేట్‌వే ప్రామాణీకరణ విఫలమైంది — మీ API_SERVER_KEYని తనిఖీ చేయండి.',
      methodNotAllowed:
        'డెస్క్‌టాప్ బ్యాకెండ్ ఆ అభ్యర్థనను తిరస్కరించింది (405 Method Not Allowed). OpenAmer Desktop ను పునఃప్రారంభించి ప్రయత్నించండి.',
      microphonePermission: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది.',
      openaiRejectedApiKey: 'OpenAI API కీని తిరస్కరించింది.',
      openaiTtsNeedsKey: 'OpenAI TTS కి VOICE_TOOLS_OPENAI_KEY లేదా OPENAI_API_KEY అవసరం.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API కీని తిరస్కరించింది (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'వాయిస్ మోడ్‌ను ఉపయోగించడానికి స్పీచ్-టు-టెక్స్ట్‌ను కాన్ఫిగర్ చేయండి.',
      couldNotStartSession: 'వాయిస్ సెషన్‌ను ప్రారంభించలేకపోయాము',
      microphoneAccessDenied: 'మైక్రోఫోన్ యాక్సెస్ నిరాకరించబడింది.',
      microphoneConstraintsUnsupported: 'ఈ పరికరం మైక్రోఫోన్ పరిమితులను మద్దతు ఇవ్వదు.',
      microphoneFailed: 'మైక్రోఫోన్ విఫలమైంది',
      microphoneInUse: 'మైక్రోఫోన్‌ను మరో యాప్ ఇప్పటికే ఉపయోగిస్తోంది.',
      microphonePermissionDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది.',
      microphoneStartFailed: 'మైక్రోఫోన్ రికార్డింగ్‌ను ప్రారంభించలేకపోయాము.',
      microphoneUnsupported: 'ఈ రన్‌టైమ్ మైక్రోఫోన్ రికార్డింగ్‌కు మద్దతు ఇవ్వదు.',
      noMicrophone: 'మైక్రోఫోన్ కనుగొనబడలేదు.',
      noSpeechDetected: 'మాటలు గుర్తించబడలేదు',
      playbackFailed: 'వాయిస్ ప్లేబ్యాక్ విఫలమైంది',
      recordingFailed: 'వాయిస్ రికార్డింగ్ విఫలమైంది',
      transcriptionFailed: 'వాయిస్ ట్రాన్స్‌క్రిప్షన్ విఫలమైంది',
      transcriptionUnavailable: 'వాయిస్ ట్రాన్స్క్రిప్షన్ ఇంకా అందుబాటులేదు.',
      tryRecordingAgain: 'మళ్లీ రికార్డింగ్ ప్రయత్నించండి.',
      unavailable: 'వాయిస్ అందుబాటులేదు'
    },
    more: count => `మరో ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} కొత్త మార్పు${count === 1 ? '' : 's'} అందుబాటులో ఉంది.`,
    native: {
      approvalTitle: 'ఆమోదం అవసరం',
      approveAction: 'ఆమోదించండి',
      rejectAction: 'నిరాకరించండి',
      inputTitle: 'ఇన్‌పుట్ అవసరం',
      inputBody: 'OpenAmer మీ స్పందనను వేచి ఉంది.',
      turnDoneTitle: 'OpenAmer ముగిసింది',
      turnDoneBody: 'సమాధానం సిద్ధంగా ఉంది.',
      turnErrorTitle: 'టర్న్ విఫలమైంది',
      backgroundDoneTitle: 'బ్యాక్‌గ్రౌండ్ టాస్క్ ముగిసింది',
      backgroundFailedTitle: 'బ్యాక్‌గ్రౌండ్ టాస్క్ విఫలమైంది',
      creditsTitle: 'క్రెడిట్లు'
    }
  },
  titlebar: {
    showSidebar: 'సైడ్‌బార్‌ను చూపించు',
    search: 'వెతకండి',
    searchTitle: 'సెషన్లు, వీక్షణలు మరియు చర్యలను వెతకండి',
    swapSidebarSides: 'సైడ్‌బార్ వైపులను మార్చు',
    swapSidebarSidesTitle: 'సెషన్లు మరియు ఫైల్ బ్రౌజర్ వైపులను మార్చు',
    hideRightSidebar: 'కుడి సైడ్‌బార్‌ను దాచు',
    showRightSidebar: 'కుడి సైడ్‌బార్‌ను చూపించు',
    muteHaptics: 'హ్యాప్టిక్స్ మ్యూట్ చేయి',
    unmuteHaptics: 'హ్యాప్టిక్స్ అన్‌మ్యూట్ చేయి',
    openSettings: 'సెట్టింగ్‌లను తెరువు',
    openStarmap: 'మెమరీ గ్రాఫ్ తెరువు',
    openKeybinds: 'కీబోర్డ్ షార్ట్‌కట్లు',
    layoutEditor: 'లేఅవుట్ ఎడిటర్',
    layoutEditorTitle: 'లేఅవుట్ ఎడిటర్ — ⌘-click లేఅవుట్‌ను రీసెట్ చేస్తుంది',
    hideSidebar: 'సైడ్‌బార్ దాచండి',
    minimize: 'కనిష్టీకరించు',
    maximize: 'గరిష్టీకరించు',
    closeWindow: 'మూసివేయి'
  },
  keybinds: {
    title: 'కీబోర్డ్ షార్ట్‌కట్లు',
    search: 'షార్ట్‌కట్లను వెతకండి…',
    rebind: 'మళ్లీ బైండ్ చేయి',
    reset: 'డిఫాల్ట్‌కు రీసెట్ చేయి',
    resetAll: 'అన్నీ రీసెట్ చేయి',
    pressKey: 'ఒక కీ నొక్కండి…',
    actions: {
      'session.prev': 'మునుపటి సెషన్',
      'session.slot.1': 'ఇటీవలి సెషన్ 1కి మారండి',
      'session.slot.2': 'ఇటీవలి సెషన్ 2కి మారండి',
      'session.slot.3': 'ఇటీవలి సెషన్ 3కి మారండి',
      'session.slot.4': 'ఇటీవలి సెషన్ 4కి మారండి',
      'session.slot.5': 'ఇటీవలి సెషన్ 5కి మారండి',
      'session.slot.6': 'ఇటీవలి సెషన్ 6కి మారండి',
      'session.slot.7': 'ఇటీవలి సెషన్ 7కి మారండి',
      'session.slot.8': 'ఇటీవలి సెషన్ 8కి మారండి',
      'session.slot.9': 'ఇటీవలి సెషన్ 9కి మారండి',
      'session.focusSearch': 'సెషన్లను వెతకండి',
      'session.togglePin': 'ప్రస్తుత సెషన్ను పిన్ / అన్పిన్ చేయి',
      'workspace.newWorktree': 'కొత్త వర్క్ట్రీ',
      'composer.focus': 'కంపోజర్పై ఫోకస్ చేయి',
      'composer.modelPicker': 'మోడల్ పికర్ తెరువు',
      'composer.voice': 'వాయిస్ సంభాషణ ప్రారంభించు / ఆపు',
      'view.toggleSidebar': 'సెషన్ల సైడ్బార్ను టోగుల్ చేయి',
      'view.toggleRightSidebar': 'ఫైల్ బ్రౌజర్ను టోగుల్ చేయి',
      'view.toggleReview': 'సమీక్ష పేన్ను టోగుల్ చేయి',
      'view.showFiles': 'ఫైల్ బ్రౌజర్ను చూపించు',
      'view.showTerminal': 'టెర్మినల్ను టోగుల్ చేయి',
      'view.newTerminal': 'కొత్త టెర్మినల్',
      'view.nextTerminal': 'తదుపరి టెర్మినల్',
      'view.prevTerminal': 'మునుపటి టెర్మినల్',
      'view.closeTerminal': 'టెర్మినల్ మూసివేయి',
      'view.terminalSelection': 'టెర్మినల్ ఎంపికను కంపోజర్కు పంపు',
      'view.closeTab': 'ట్యాబ్ మూసివేయి',
      'view.reopenTab': 'మూసిన ట్యాబ్ను మళ్లీ తెరువు',
      'view.flipPanes': 'సైడ్బార్ వైపులను మార్చు',
      'appearance.toggleMode': 'లైట్ / డార్క్ టోగుల్ చేయి',
      'profile.default': 'డిఫాల్ట్ ప్రొఫైల్కు మారు',
      'profile.switch.1': 'ప్రొఫైల్ 1కి మారు',
      'profile.switch.2': 'ప్రొఫైల్ 2కి మారు',
      'profile.switch.3': 'ప్రొఫైల్ 3కి మారు',
      'profile.switch.4': 'ప్రొఫైల్ 4కి మారు',
      'profile.switch.5': 'ప్రొఫైల్ 5కి మారు',
      'profile.switch.6': 'ప్రొఫైల్ 6కి మారు',
      'profile.switch.7': 'ప్రొఫైల్ 7కి మారు',
      'profile.switch.8': 'ప్రొఫైల్ 8కి మారు',
      'profile.switch.9': 'ప్రొఫైల్ 9కి మారు',
      'keybinds.openPanel': 'కీబోర్డ్ షార్ట్‌కట్‌లు తెరవండి',
      'nav.commandPalette': 'కమాండ్ పాలెట్ తెరవండి',
      'nav.commandCenter': 'కమాండ్ సెంటర్ తెరవండి',
      'nav.settings': 'సెట్టింగ్‌లు తెరవండి',
      'nav.profiles': 'ప్రొఫైల్స్ తెరవండి',
      'nav.skills': 'నైపుణ్యాలు తెరవండి',
      'nav.messaging': 'సందేశాలు తెరవండి',
      'nav.artifacts': 'ఆర్టిఫ్యాక్ట్‌లు తెరవండి',
      'nav.cron': 'షెడ్యూల్ చేసిన పనులు తెరవండి',
      'nav.agents': 'ఏజెంట్లు తెరవండి',
      'session.new': 'కొత్త సెషన్',
      'session.newTab': 'కొత్త సెషన్ ట్యాబ్',
      'session.newWindow': 'కొత్త విండో',
      'session.next': 'తదుపరి సెషన్',
      'composer.help': 'త్వరిత సహాయం',
      'composer.history': 'పాప్ఓవర్ / చరిత్రను మార్చండి',
      'composer.cancel': 'పాప్ఓవర్ మూసివేయి · రన్‌ను రద్దు చేయి',
      'profile.switch.10': 'ప్రొఫైల్ 10కు మారండి',
      'profile.switch.11': 'ప్రొఫైల్ 11కు మారండి',
      'profile.switch.12': 'ప్రొఫైల్ 12కు మారండి',
      'profile.switch.13': 'ప్రొఫైల్ 13కు మారండి',
      'profile.switch.14': 'ప్రొఫైల్ 14కు మారండి',
      'profile.switch.15': 'ప్రొఫైల్ 15కు మారండి',
      'profile.switch.16': 'ప్రొఫైల్ 16కు మారండి',
      'profile.switch.17': 'ప్రొఫైల్ 17కు మారండి',
      'profile.switch.18': 'ప్రొఫైల్ 18కు మారండి',
      'profile.next': 'తదుపరి ప్రొఫైల్',
      'profile.prev': 'మునుపటి ప్రొఫైల్',
      'profile.toggleAll': 'అన్ని ప్రొఫైల్స్ వ్యూను మార్చండి',
      'profile.create': 'ప్రొఫైల్ సృష్టించండి',
      'composer.send': 'సందేశం పంపండి',
      'composer.newline': 'పంక్తిని చేర్చండి',
      'composer.steer': 'నడుస్తున్న టర్న్‌ను దిశానిర్దేశించండి',
      'composer.queue': 'సందేశాన్ని క్యూ చేయండి',
      'composer.sendQueued': 'తదుపరి క్యూ చేసిన టర్న్‌ను పంపండి',
      'composer.mention': 'ఫైళ్లు, ఫోల్డర్లు, URLs ను సూచించండి',
      'composer.slash': 'స్లాష్ కమాండ్ ప్యాలెట్'
    },
    set: 'సెట్',
    categories: {
      composer: 'కంపోజర్',
      profiles: 'ప్రొఫైల్స్',
      session: 'సెషన్',
      navigation: 'నావిగేషన్',
      view: 'వీక్షణ'
    },
    subtitle: open => `రీబైండ్ చేయడానికి షార్ట్‌కట్‌పై క్లిక్ చేయండి · ${open} ఈ ప్యానెల్‌ను తిరిగి తెరుస్తుంది.`,
    conflictWith: label => `“${label}”కి కూడా బౌండ్ చేయబడింది`
  },
  language: {
    label: 'భాష',
    description: 'డెస్క్‌టాప్ ఇంటర్‌ఫేస్ కోసం భాషను ఎంచుకోండి.',
    saving: 'భాష సేవ్ అవుతోంది…',
    saveError: 'భాష నవీకరణ విఫలమైంది',
    switchTo: 'భాషను మార్చండి',
    searchPlaceholder: 'భాషలను వెతకండి…',
    noResults: 'భాషలు ఏవీ కనుగొనబడలేదు'
  },
  settings: {
    closeSettings: 'సెట్టింగ్‌లను మూసివేయి',
    exportConfig: 'కాన్ఫిగ్ ఎగుమతి చేయి',
    importConfig: 'కాన్ఫిగ్ దిగుమతి చేయి',
    resetToDefaults: 'డిఫాల్ట్‌లకు రీసెట్ చేయి',
    resetConfirm: 'అన్ని సెట్టింగ్‌లను OpenAmer డిఫాల్ట్‌లకు రీసెట్ చేయాలా?',
    exportFailed: 'ఎగుమతి విఫలమైంది',
    resetFailed: 'రీసెట్ విఫలమైంది',
    nav: {
      providers: 'ప్రొవైడర్లు',
      providerAccounts: 'ఖాతాలు',
      providerApiKeys: 'API కీలు',
      providerCustomEndpoints: 'కస్టమ్ ఎండ్‌పాయింట్స్',
      gateway: 'గేట్‌వే',
      apiKeys: 'సాధనాలు & కీలు',
      keybinds: 'కీబోర్డ్ త్వరిత సూచనలు',
      keysTools: 'సాధనాలు',
      keysSettings: 'సెట్టింగ్లు',
      mcp: 'MCP',
      archivedChats: 'ఆర్కైవ్ చాట్లు',
      about: 'గురించి',
      billing: 'బిల్లింగ్',
      notifications: 'నోటిఫికేషన్లు',
      plugins: 'ప్లగిన్లు',
      groups: {
        chat: 'చాట్ మరియు సమాధానాలు',
        connect: 'యాక్సెస్ మరియు కీలు',
        behavior: 'ప్రవర్తన',
        surface: 'ఇంటర్ఫేస్',
        system: 'సిస్టమ్'
      },
      appearanceViews: {
        display: 'ప్రదర్శన',
        language: 'భాష',
        pet: 'సహచరం',
        theme: 'థీమ్'
      },
      modelViews: {
        main: 'ప్రధాన మోడల్',
        fallback: 'ఫాల్బ్యాక్ మోడల్స్',
        auxiliary: 'సహాయక మోడల్స్',
        subagents: 'ఉప ఏజెంట్లు',
        moa: 'ఏజెంట్ల మిశ్రమం'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'క్రెడిట్ యాక్సెస్ నిలిపివేయబడింది లేదా పునరుద్ధరించబడింది.',
          label: 'క్రెడిట్ హెచ్చరికలు'
        },
        approval: {
          label: 'ఆమోదం అవసరం',
          description: 'ఒక కమాండ్ మీ ఆమోదం లేదా తిరస్కరణ కోసం వేచి ఉంది.'
        },
        input: {
          label: 'ఇన్పుట్ అవసరం',
          description: 'OpenAmer ఒక ప్రశ్న అడిగింది లేదా పాస్వర్డ్ లేదా రహస్యం అవసరం.'
        },
        turnDone: {
          label: 'ప్రతిస్పందన సిద్ధంగా ఉంది',
          description: 'OpenAmer నేపథ్యంలో ఉన్నప్పుడు ఒక టర్న్ పూర్తయింది.'
        },
        turnError: {
          label: 'టర్న్ విఫలమైంది',
          description: 'ఒక టర్న్ లోపంతో ముగిసింది.'
        },
        backgroundDone: {
          label: 'నేపథ్య పని పూర్తయింది',
          description: 'నేపథ్యంలోని టెర్మినల్ కమాండ్ పూర్తయింది.'
        }
      },
      test: 'పరీక్ష నోటిఫికేషన్ పంపండి',
      testTitle: 'OpenAmer',
      testBody: 'నోటిఫికేషన్లు పనిచేస్తున్నాయి.',
      testSent:
        'పరీక్ష పంపబడింది. ఏదీ కనిపించకపోతే, మీ OS నోటిఫికేషన్ అనుమతులు మరియు ఫోకస్/డు నాట్ డిస్టర్బ్‌ని తనిఖీ చేయండి.',
      testUnsupported: 'ఈ సిస్టమ్ స్థానిక నోటిఫికేషన్లను మద్దతు ఇవ్వదు.',
      completionSoundTitle: 'పూర్తి ధ్వని',
      completionSoundDesc: 'ఏజెంట్ టర్న్ ముగిసినప్పుడు ప్లే అవుతుంది. ఒక ప్రీసెట్‌ను ఎంచుకుని ఇక్కడ ప్రివ్యూ చేయండి.',
      completionSoundPreview: 'ప్రివ్యూ',
      title: 'నోటిఫికేషన్లు',
      intro:
        'యాప్లోని టోస్ట్లకు భిన్నంగా స్థానిక డెస్క్టాప్ నోటిఫికేషన్లు. ఇవి పరికరానికి స్థానికం — ప్రతి కంప్యూటర్ దాని సెట్టింగ్లను ఉంచుకుంటుంది.',
      enableAll: 'నోటిఫికేషన్లు ఆన్ చేయండి',
      enableAllDesc: 'మాస్టర్ స్విచ్. క్రింది అన్ని నోటిఫికేషన్లను నిశ్శబ్దం చేయడానికి దీన్ని ఆఫ్ చేయండి.',
      focusedHint: 'OpenAmer నేపథ్యంలో ఉన్నప్పుడే పూర్తి హెచ్చరికలు వస్తాయి.'
    },
    sections: {
      model: 'మోడల్',
      chat: 'చాట్',
      appearance: 'రూపం',
      workspace: 'వర్క్‌స్పేస్',
      safety: 'భద్రత',
      memory: 'మెమరీ & కాంటెక్స్ట్',
      voice: 'వాయిస్',
      advanced: 'అడ్వాన్స్‌డ్'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop గురించి',
      config: 'సెట్టింగ్‌లను వెతకండి...',
      gateway: 'గేట్‌వే కనెక్షన్...',
      keys: 'API కీలను వెతకండి...',
      mcp: 'MCP సర్వర్‌లను వెతకండి...',
      sessions: 'ఆర్కైవ్ చేసిన సెషన్‌లను వెతకండి...'
    },
    plugins: {
      empty: 'ఇంకా డెస్క్టాప్ ప్లగిన్లు ఇన్స్టాల్ చేయబడలేదు.',
      kinds: {
        bundled: 'బండిల్ చేయబడినది',
        disk: 'డిస్క్లో',
        runtime: 'రన్టైమ్'
      },
      title: 'డెస్క్‌టాప్ ప్లగిన్లు',
      blurb:
        'ఈ యాప్‌లోకి లోడ్ చేయబడిన UI పొడిగింపులు — బిల్డ్‌తో బాండిల్ చేయబడినవి, లేదా డెస్క్‌టాప్-ప్లగిన్స్ ఫోల్డర్‌లోకి డ్రాప్ చేయబడ్డాయి (ఒకవేళ OpenAmer వ్రాసినవి కూడా). డీహెబిల్ చేస్తే ప్లగిన్‌ను లైవ్‌గా అన్‌లోడ్ చేస్తుంది మరియు పునరుద్ధరణలను తట్టుకుంటుంది.',
      count: n => `${n} ఇన్‌స్టాల్ చేయబడింది`,
      openFolder: 'ప్లగిన్స్ ఫోల్డర్ తెరుకుండాలి',
      rescan: 'మళ్లీ స్కాన్',
      reveal: 'ఫైల్ మేనేజర్‌లో ప్రదర్శించు',
      enable: 'ప్రారంభించు',
      disable: 'నిషేధించు',
      failed: 'విఫలం',
      manage: 'ఏజెంట్ ప్లగిన్‌లను నిర్వహించండి'
    },
    modeOptions: {
      light: {
        label: 'లైట్',
        description: 'ప్రకాశవంతమైన డెస్క్‌టాప్ ఉపరితలాలు'
      },
      dark: {
        label: 'డార్క్',
        description: 'తక్కువ ప్రకాశం వర్క్‌స్పేస్'
      },
      system: {
        label: 'సిస్టమ్',
        description: 'OS రూపాన్ని అనుసరించండి'
      }
    },
    appearance: {
      title: 'రూపం',
      intro:
        'ఇవి డెస్క్‌టాప్‌కు మాత్రమే ప్రదర్శన ప్రాధాన్యతలు. మోడ్ ప్రకాశాన్ని నియంత్రిస్తుంది; థీమ్ యాక్సెంట్ ప్యాలెట్ మరియు చాట్ ఉపరితల స్టైలింగ్‌ను నియంత్రిస్తుంది.',
      colorMode: 'రంగు మోడ్',
      colorModeDesc: 'స్థిర మోడ్‌ను ఎంచుకోండి లేదా OpenAmer మీ సిస్టమ్ సెట్టింగ్‌ను అనుసరించనివ్వండి.',
      toolViewTitle: 'టూల్ కాల్ ప్రదర్శన',
      toolViewDesc: 'ఉత్పత్తి ముడి టూల్ పేలోడ్‌లను దాచుతుంది; సాంకేతిక పూర్తి ఇన్‌పుట్/అవుట్‌పుట్‌ను చూపుతుంది.',
      uiScaleTitle: 'UI స్కేల్',
      translucencyTitle: 'విండో పారదర్శకత',
      translucencyDesc: 'మొత్తం విండో ద్వారా మీ డెస్క్‌టాప్‌ను చూడండి. macOS మరియు Windows మాత్రమే.',
      backdropTitle: 'చాట్ నేపథ్యం',
      backdropDesc: 'సంభాషణ వెనుక ఉన్న మసక విగ్రహ చిత్రం.',
      embedsTitle: 'ఇన్‌లైన్ ఎంబెడ్‌లు',
      embedsDesc:
        'సమృద్ధి ప్రివ్యూలు మూడవ పక్ష సైట్ల (YouTube, X, …) నుండి లోడ్ అవుతాయి. అడగండి ఎంపిక ప్రతి దానిని అనుమతించే వరకు ప్లేస్‌హోల్డర్‌ను చూపుతుంది; ఎల్లప్పుడూ వాటిని స్వయంచాలకంగా లోడ్ చేస్తుంది; ఆఫ్ సాధారణ లింకులను ఉంచుతుంది.',
      embedsAsk: 'అడగండి',
      embedsAlways: 'ఎల్లప్పుడూ',
      embedsOff: 'ఆఫ్',
      product: 'ఉత్పత్తి',
      productDesc: 'సంక్షిప్త సారాంశాలతో మానవులకు అనుకూలమైన టూల్ యాక్టివిటీ.',
      technical: 'సాంకేతిక',
      technicalDesc: 'ముడి టూల్ ఆర్గ్స్/ఫలితాలు మరియు నిమ్న-స్థాయి వివరాలను చేర్చండి.',
      themeTitle: 'థీమ్',
      themeDesc: 'డెస్క్‌టాప్ పాలెట్లు మాత్రమే. ఎంచుకున్న మోడ్ పైన వర్తించబడుతుంది.',
      installTitle: 'VS Code నుండి ఇన్‌స్టాల్ చేయండి',
      installDesc:
        'దాని రంగు థీమ్‌ను డెస్క్‌టాప్ పాలెట్‌గా మార్చడానికి Marketplace ఎక్స్‌టెన్షన్ id (ఉదా. dracula-theme.theme-dracula) పేస్ట్ చేయండి.',
      installButton: 'ఇన్‌స్టాల్',
      installing: 'ఇన్‌స్టాల్ అవుతోంది…',
      installError: 'ఆ థీమ్‌ను ఇన్‌స్టాల్ చేయలేకపోయాం.',
      removeTheme: 'థీమ్‌ను తీసివేయండి',
      importedBadge: 'దిగుమతి చేయబడింది',
      pet: {
        title: 'పెట్',
        turnOnFailed: 'పెట్ను ఆన్ చేయలేకపోయాం.',
        turnOffFailed: 'పెట్ను ఆఫ్ చేయలేకపోయాం.',
        intro:
          'యాప్‌పై తేలియాడుతూ, OpenAmer ఏమి చేస్తుందో దానికి స్పందించే యానిమేటెడ్ petdex మాస్కాట్‌ను స్వీకరించండి — టూల్స్ అమలవుతున్నప్పుడు పరుగెత్తుతుంది, విజయంపై జరుపుకుంటుంది, లోపాలపై విచారిస్తుంది.',
        restartHint:
          'పెట్స్‌కు త్వరిత పునఃప్రారంభం అవసరం — ఈ ఫీచర్ జోడించకముందే యాప్ ప్రారంభమైంది. OpenAmerను నిష్క్రమించి మళ్లీ తెరవండి, ఆపై ఇక్కడికి తిరిగి రండి.',
        on: 'ఆన్',
        off: 'ఆఫ్',
        scaleTitle: 'పరిమాణం',
        scaleDesc: 'తేలియాడే మాస్కాట్ పరిమాణాన్ని మార్చండి. ప్రతిచోటా తక్షణమే వర్తిస్తుంది.',
        roamTitle: 'సంచరించు',
        roamDesc: 'నిష్క్రియంగా ఉన్నప్పుడు పెట్ స్వయంగా విండోలో తిరగనివ్వండి.',
        chooseTitle: 'పెట్‌ను ఎంచుకోండి',
        chooseDesc: 'ఒకదాన్ని ఎంచుకుంటే అది (అవసరమైతే) ఇన్‌స్టాల్ అవుతుంది మరియు సక్రియంగా మారుతుంది.',
        searchPlaceholder: 'పెట్స్‌ను వెతకండి…',
        unreachable: 'petdex గ్యాలరీని చేరుకోలేకపోయాము. మీ కనెక్షన్‌ను తనిఖీ చేసి ఈ పేజీని మళ్లీ తెరవండి.',
        installedTag: 'ఇన్‌స్టాల్ అయింది',
        generatedTag: 'జనరేట్ చేయబడింది',
        deleteBody: 'ఇది పెట్‌ను శాశ్వతంగా తొలగిస్తుంది — దాన్ని మళ్లీ ఇన్‌స్టాల్ చేయలేరు.',
        deleteConfirm: 'తొలగించు',
        renameTitle: 'పెట్ పేరు మార్చండి',
        renamePlaceholder: 'మీ పెట్‌కు పేరు పెట్టండి',
        renameSave: 'సేవ్ చేయండి',
        noneAvailable: 'ప్రస్తుతం ఆన్ చేయడానికి పెట్స్ ఏవీ అందుబాటులో లేవు.',
        noMatch: query => `"${query}"తో సరిపోలే పెంపుడు జంతువులు లేవు.`,
        countCapped: (cap, total) => `చూపిస్తున్నది ${cap} లో ${total} — సూక్ష్మంగా తగ్గించడానికి టైప్ చేయండి`,
        count: n => `${n} పెంపుడు జంతువు${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} అన్‌ఇన్‌స్టాల్ చేయండి`,
        delete: name => `${name} తొలగించండి`,
        deleteTitle: name => `${name} తొలగించాలా?`,
        rename: name => `${name} పేరు మార్చండి`,
        exportPet: name => `${name}ను ఎగుమతి చేయి`,
        adoptFailed: slug => `${slug}ను స్వీకరించలేకపోయింది`,
        uninstallFailed: slug => `${slug}ను అన్‌ఇన్‌స్టాల్ చేయలేకపోయింది`,
        renameFailed: slug => `${slug} పేరు మార్చలేకపోయింది`,
        exportFailed: slug => `${slug}ను ఎగుమతి చేయలేకపోయింది`
      },
      uiScaleDesc: (percent: number) =>
        `యాప్ మొత్తం టెక్స్ట్ మరియు కంట్రోల్స్‌ను స్కేల్ చేస్తుంది. Cmd/Ctrl తో +, - మరియు 0 కూడా పనిచేస్తాయి. ప్రస్తుత: ${percent}%.`,
      embedsReset: (count: number) => `${count} అనుమతించిన ${count === 1 ? 'service' : 'services'}ను రీసెట్ చేయండి`,
      themeProfileNote: profile =>
        `${profile} ప్రొఫైల్ కోసం సేవ్ చేయబడింది — ప్రతి ప్రొఫైల్ దాని స్వంత థీమ్‌ను కలిగి ఉంటుంది.`,
      installPlaceholder: 'ప్రచురణకర్త.పొడిగింపు',
      installed: name => `“${name}” ఇన్‌స్టాల్ చేయబడింది.`,
      themeDescriptions: {
        cyberpunk: 'నియాన్ ఆకుపచ్చ, నల్ల రంగులో — మాట్రిక్స్ టెర్మినల్',
        ember: 'వెచ్చువ గులాబీ మరియు బ్రాంజీ — ఫోర్జ్ వైబ్స్',
        midnight: 'లోతు నీలి-ఊదా, ప్రశాంతమైన ఆక్సెంట్లతో',
        mono: 'స్వచ్ఛమైన గ్రేస్కేల్ — కనిష్టమైనది, దృష్టి పెట్టుకున్నది',
        openamer: 'గ్లాస్ న్యూట్రల్స్, OpenAmer నీలి ఆక్సెంట్లతో',
        'openamer-2026': 'న్యూట్రల్ గ్రేలు, సమీప-నల్ల చర్యలు, పిల్ కంపోజర్ — 2026 ప్రమాణం',
        slate: 'కూల్ స్లేట్ బ్లూ — ఫోకస్ చేసిన డెవలపర్ థీమ్',
        'openamer-2027': 'పొరలుగా ఉన్న కాగితపు కాన్వాస్, అబ్సిడియన్ చీకటి, ఒకే నీలి సంకేతం — 2027 ప్రమాణం'
      },
      themeSearchPlaceholder: 'మీ థీమ్‌లను లేదా VS Code Marketplace‌ను వెతకండి…',
      themeMarketplaceTag: 'VS Code Marketplace నుండి'
    },
    about: {
      heading: 'OpenAmer డెస్క్టాప్',
      versionUnavailable: 'వెర్షన్ అందుబాటులో లేదు',
      updates: 'నవీకరణలు',
      checkNow: 'ఇప్పుడు తనిఖీ చేయండి',
      checking: 'తనిఖీ చేస్తోంది…',
      seeWhatsNew: 'కొత్తవి చూడండి',
      updateNow: 'ఇప్పుడు నవీకరించండి',
      releaseNotes: 'విడుదల నోట్స్',
      onLatest: 'మీరు తాజా వెర్షన్లో ఉన్నారు.',
      installing: 'ఒక నవీకరణ ఇప్పుడు ఇన్స్టాల్ అవుతోంది.',
      cantUpdate: 'ఈ బిల్డ్ యాప్ లోపలి నుండి స్వయంగా నవీకరించుకోలేదు.',
      cantReach: 'నవీకరణ సర్వర్ను చేరుకోలేకపోయాం.',
      tapCheck: 'నవీకరణల కోసం "ఇప్పుడు తనిఖీ చేయండి" నొక్కండి.',
      justNowSuffix: '· ఇప్పుడే',
      automaticUpdates: 'స్వయంచాలక నవీకరణలు',
      automaticUpdatesDesc:
        'OpenAmer నేపథ్యంలో స్వయంచాలకంగా నవీకరణలను తనిఖీ చేసి, ఒకటి సిద్ధమైనప్పుడు మీకు తెలియజేస్తుంది.',
      never: 'ఎప్పుడూ లేదు',
      justNow: 'ఇప్పుడే',
      version: value => `సంచిక ${value}`,
      updateReady: count => `కొత్త నవీకరణ సిద్ధంగా ఉంది (${count} మార్పు${count === 1 ? '' : 's'} చేర్చబడింది).`,
      lastChecked: age => `చివరిగా తనిఖీ చేసినది ${age}`,
      branchCommit: (branch, commit) => `బ్రాంచ్ ${branch} · కమిట్ ${commit}`,
      minAgo: count => `${count} నిమిషాల క్రితం`,
      hoursAgo: count => `${count} గంటల క్రితం`,
      daysAgo: count => `${count} రోజుల క్రితం`
    },
    config: {
      none: 'ఏదీ లేదు',
      noneParen: '(ఏదీ లేదు)',
      builtinOnly: 'అంతర్నిర్మితం మాత్రమే',
      notSet: 'సెట్ చేయలేదు',
      commaSeparated: 'కామా-వేరుచేసిన విలువలు',
      loading: 'OpenAmer కాన్ఫిగరేషన్‌ను లోడ్ చేస్తోంది...',
      emptyTitle: 'కాన్ఫిగర్ చేయడానికి ఏమీ లేదు',
      emptyDesc: 'ఈ విభాగంలో సర్దుబాటు చేయగల సెట్టింగ్‌లు లేవు.',
      failedLoad: 'సెట్టింగ్‌లు లోడ్ చేయడంలో విఫలమయ్యాయి',
      autosaveFailed: 'ఆటోసేవ్ విఫలమైంది',
      imported: 'కాన్ఫిగ్ దిగుమతి అయింది',
      invalidJson: 'చెల్లని కాన్ఫిగ్ JSON',
      keepAwakeTitle: 'కంప్యూటర్‌ను మేల్కొని ఉంచండి',
      keepAwakeDesc: 'దీర్ఘ లేదా రాత్రిపూట రన్‌లు కొనసాగేలా ఈ మెషీన్ నిద్రించకుండా ఉంచండి. డిస్‌ప్లే ఇంకా మందగించవచ్చు.'
    },
    credentials: {
      pasteKey: 'కీని పేస్ట్ చేయండి',
      optional: 'ఐచ్ఛికం',
      enterValueFirst: 'మొదట విలువను నమోదు చేయండి.',
      couldNotSave: 'క్రెడెన్షియల్‌ను సేవ్ చేయలేకపోయాం.',
      remove: 'తొలగించు',
      getKey: 'కీని పొందండి',
      saving: 'సేవ్ చేస్తోంది',
      pasteLabelKey: label => `${label} కీని పేస్ట్ చేయండి`
    },
    envActions: {
      credentialActions: 'క్రెడెన్షియల్ చర్యలు',
      manageInKeys: 'API Keysలో నిర్వహించండి',
      docs: 'డాక్స్',
      hideValue: 'విలువను దాచండి',
      revealValue: 'విలువను చూపండి',
      replace: 'భర్తీ చేయండి',
      set: 'సెట్ చేయండి',
      clear: 'క్లియర్ చేయండి',
      actionsFor: label => `${label} కోసం చర్యలు`
    },
    gateway: {
      loading: 'గేట్‌వే సెట్టింగ్‌లు లోడ్ అవుతున్నాయి...',
      unavailableTitle: 'గేట్‌వే సెట్టింగ్‌లు అందుబాటులో లేవు',
      unavailableDesc: 'డెస్క్‌టాప్ IPC బ్రిడ్జ్ గేట్‌వే సెట్టింగ్‌లను బహిర్గతం చేయదు.',
      title: 'గేట్‌వే కనెక్షన్',
      envOverride: 'env ఓవర్‌రైడ్',
      intro:
        'OpenAmer Desktop డిఫాల్ట్‌గా తన స్వంత లోకల్ గేట్‌వేను ప్రారంభిస్తుంది. మరో మెషీన్‌లో లేదా విశ్వసనీయ ప్రాక్సీ వెనుక ఇప్పటికే నడుస్తున్న OpenAmer బ్యాకెండ్‌ను ఈ యాప్ నియంత్రించాలనుకున్నప్పుడు రిమోట్ గేట్‌వేను ఉపయోగించండి. దానికి స్వంత రిమోట్ హోస్ట్ ఇవ్వడానికి క్రింద ప్రొఫైల్‌ను ఎంచుకోండి.',
      appliesTo: 'వర్తిస్తుంది',
      allProfiles: 'అన్ని ప్రొఫైల్‌లు',
      defaultConnection: 'తన స్వంత ఓవర్‌రైడ్ లేని ప్రతి ప్రొఫైల్‌కు డిఫాల్ట్ కనెక్షన్.',
      envOverrideTitle: 'పర్యావరణ వేరియబుల్స్ ఈ డెస్క్‌టాప్ సెషన్‌ను నియంత్రిస్తున్నాయి.',
      envOverrideDesc:
        'క్రింద సేవ్ చేసిన సెట్టింగ్‌ను ఉపయోగించడానికి OPENAMER_DESKTOP_REMOTE_URL మరియు OPENAMER_DESKTOP_REMOTE_TOKEN ను అన్‌సెట్ చేయండి.',
      modeTitle: 'కనెక్షన్ మోడ్',
      localTitle: 'స్థానిక గేట్‌వే',
      localDesc:
        'localhostలో ప్రైవేట్ OpenAmer బ్యాకెండ్‌ను ప్రారంభించండి. ఇది డిఫాల్ట్ మరియు ఆఫ్‌లైన్‌లో పనిచేస్తుంది.',
      inheritTitle: 'డిఫాల్ట్ గేట్‌వేను ఉపయోగించండి',
      inheritDesc: 'ఈ ప్రొఫైల్ ఓవర్‌రైడ్‌ను తొలగించి డిఫాల్ట్ కనెక్షన్‌ను ఉపయోగించండి.',
      remoteTitle: 'రిమోట్ గేట్‌వే',
      remoteDesc: 'ఈ డెస్క్‌టాప్ షెల్‌ను రిమోట్ OpenAmer బ్యాకెండ్‌కు కనెక్ట్ చేయండి.',
      remoteAuthHint:
        'హోస్టెడ్ గేట్‌వేలు OAuth లేదా యూజర్‌నేమ్ మరియు పాస్‌వర్డ్‌ను ఉపయోగిస్తాయి; సెల్ఫ్-హోస్టెడ్ గేట్‌వేలు సెషన్ టోకెన్‌ను ఉపయోగించవచ్చు.',
      cloudDesc:
        'OpenAmer Cloudకు ఒకసారి సైన్ ఇన్ చేసి, మీ ఖాతాలోని ఏజెంట్‌ల నుండి ఎంచుకోండి — URL పేస్ట్ చేయాల్సిన అవసరం లేదు.',
      cloudSignIn: 'OpenAmer Cloudకు సైన్ ఇన్ చేయండి',
      cloudSignedIn: 'OpenAmer Cloudకు సైన్ ఇన్ అయ్యారు',
      cloudNeedsSignIn: 'మీ ఖాతాలోని ఏజెంట్‌లను కనుగొనడానికి OpenAmer Cloudకు సైన్ ఇన్ చేయండి.',
      cloudSignedInDesc: 'మీరు సైన్ ఇన్ అయ్యారు. క్రింద ఒక ఏజెంట్‌ను ఎంచుకోండి; సెషన్ స్వయంచాలకంగా రిఫ్రెష్ అవుతుంది.',
      cloudAgentsTitle: 'మీ ఏజెంట్‌లు',
      cloudOrgPickerTitle: 'ఒక సంస్థను ఎంచుకోండి',
      cloudOrgSelect: 'ఎంచుకోండి',
      cloudOrgChange: 'సంస్థను మార్చండి',
      cloudLoadingAgents: 'మీ ఏజెంట్‌లను లోడ్ చేస్తోంది…',
      cloudNoAgents: {
        before: 'ఈ ఖాతాలో ఏ ఏజెంట్లు కనుగొనబడలేదు. ఒకదాన్ని ఇక్కడ సృష్టించండి',
        linkText: 'OpenAmer పోర్టల్',
        after: ', ఆపై రిఫ్రెష్ చేయండి.'
      },
      cloudRefresh: 'రిఫ్రెష్',
      cloudConnect: 'కనెక్ట్',
      cloudConnecting: 'కనెక్ట్ అవుతోంది…',
      cloudDiscoverFailed: 'మీ OpenAmer Cloud ఏజెంట్లను లోడ్ చేయలేకపోయాము',
      cloudConnectFailed: 'ఆ ఏజెంట్‌కు కనెక్ట్ చేయలేకపోయాము',
      cloudSignInFailed: 'OpenAmer Cloud సైన్-ఇన్ విఫలమైంది',
      cloudSignedOutTitle: 'OpenAmer Cloud నుండి సైన్ అవుట్ అయ్యారు',
      cloudSignedOutMessage: 'OpenAmer Cloud సెషన్ క్లియర్ చేయబడింది.',
      cloudConnectedTitle: 'కనెక్ట్ అయింది',
      cloudConnectedPill: 'కనెక్ట్ అయింది',
      cloudAgentProvisioning: 'ప్రొవిజన్ చేస్తోంది…',
      remoteUrlTitle: 'రిమోట్ URL',
      remoteUrlDesc: 'రిమోట్ డాష్‌బోర్డ్ బ్యాకెండ్ కోసం బేస్ URL. పాత్ ప్రిఫిక్స్‌లకు మద్దతు ఉంది, ఉదా. /openamer.',
      probing: 'ఈ గేట్‌వే ఎలా ప్రామాణీకరిస్తుందో తనిఖీ చేస్తోంది…',
      probeError:
        'ఈ గేట్‌వేను ఇంకా చేరుకోలేకపోయాము. URL తనిఖీ చేయండి — అది ప్రతిస్పందించిన తర్వాత ప్రామాణీకరణ పద్ధతి కనిపిస్తుంది.',
      signedIn: 'సైన్ ఇన్ అయ్యారు',
      signIn: 'సైన్ ఇన్',
      signOut: 'సైన్ అవుట్',
      authTitle: 'ప్రామాణీకరణ',
      authSignedInPassword:
        'ఈ గేట్‌వే వినియోగదారు పేరు మరియు పాస్‌వర్డ్‌ను ఉపయోగిస్తుంది. మీరు సైన్ ఇన్ చేశారు; సెషన్ స్వయంచాలకంగా రిఫ్రెష్ అవుతుంది.',
      authSignedInOauth: 'ఈ గేట్‌వే OAuth ఉపయోగిస్తుంది. మీరు సైన్ ఇన్ చేశారు; సెషన్ స్వయంచాలకంగా రిఫ్రెష్ అవుతుంది.',
      authNeedsPassword:
        'ఈ గేట్‌వే వినియోగదారు పేరు మరియు పాస్‌వర్డ్‌ను ఉపయోగిస్తుంది. ఈ డెస్క్‌టాప్ యాప్‌ను అధికారం ఇవ్వడానికి సైన్ ఇన్ చేయండి.',
      tokenTitle: 'సెషన్ టోకెన్',
      tokenDesc:
        'REST మరియు WebSocket యాక్సెస్ కోసం ఉపయోగించే డాష్‌బోర్డ్ సెషన్ టోకెన్. సేవ్ చేసిన టోకెన్‌ను ఉంచడానికి ఖాళీగా వదిలేయండి.',
      savedToken: 'సేవ్ చేయబడింది',
      pasteSessionToken: 'సెషన్ టోకెన్‌ను పేస్ట్ చేయండి',
      testRemote: 'రిమోట్‌ను పరీక్షించండి',
      saveForRestart: 'తదుపరి రీస్టార్ట్ కోసం సేవ్ చేయండి',
      saveAndReconnect: 'సేవ్ చేసి మళ్లీ కనెక్ట్ చేయండి',
      diagnostics: 'డయాగ్నస్టిక్స్',
      diagnosticsDesc: 'మీ ఫైల్ మేనేజర్‌లో desktop.logని చూపండి — గేట్‌వే ప్రారంభం కానప్పుడు ఇది ఉపయోగపడుతుంది.',
      openLogs: 'లాగ్‌లను తెరవండి',
      incompleteTitle: 'రిమోట్ గేట్‌వే అసంపూర్ణం',
      incompleteSignIn: 'రిమోట్‌కు మారే ముందు రిమోట్ URL నమోదు చేసి సైన్ ఇన్ చేయండి.',
      incompleteToken: 'రిమోట్‌కు మారే ముందు రిమోట్ URL మరియు సెషన్ టోకెన్ నమోదు చేయండి.',
      incompleteSignInTest: 'పరీక్షించే ముందు రిమోట్ URL నమోదు చేసి సైన్ ఇన్ చేయండి.',
      incompleteTokenTest: 'పరీక్షించే ముందు రిమోట్ URL మరియు సెషన్ టోకెన్ నమోదు చేయండి.',
      enterUrlFirst: 'మొదట రిమోట్ URL నమోదు చేయండి.',
      restartingTitle: 'గేట్‌వే కనెక్షన్ మళ్లీ ప్రారంభమవుతోంది',
      savedTitle: 'గేట్‌వే సెట్టింగ్‌లు సేవ్ చేయబడ్డాయి',
      restartingMessage: 'OpenAmer Desktop సేవ్ చేసిన సెట్టింగ్‌లతో మళ్లీ కనెక్ట్ అవుతుంది — షెల్ తెరిచి ఉంటుంది.',
      savedMessage: 'తదుపరి పునఃప్రారంభం కోసం సేవ్ చేయబడింది.',
      reachableTitle: 'రిమోట్ గేట్‌వేకు చేరుకోవచ్చు',
      signedOutTitle: 'సైన్ అవుట్ అయింది',
      signedOutMessage: 'రిమోట్ గేట్‌వే సెషన్ క్లియర్ చేయబడింది.',
      failedLoad: 'గేట్‌వే సెట్టింగ్‌లను లోడ్ చేయలేకపోయింది',
      signInFailed: 'సైన్-ఇన్ విఫలమైంది',
      signOutFailed: 'సైన్-అవుట్ విఫలమైంది',
      testFailed: 'రిమోట్ గేట్‌వే పరీక్ష విఫలమైంది',
      applyFailed: 'గేట్‌వే సెట్టింగ్‌లను అప్లై చేయలేకపోయింది',
      saveFailed: 'గేట్‌వే సెట్టింగ్‌లను సేవ్ చేయలేకపోయింది',
      sshTitle: 'SSH ద్వారా కనెక్ట్ చేయండి',
      sshDesc:
        'OpenAmer రిమోట్‌లో SSH ద్వారా ప్రారంభించబడి, ఈ యాప్‌కు టన్నెల్ చేయబడుతుంది — మీరు స్వయంగా ఏదీ ప్రారంభించాల్సిన లేదా బహిర్గతం చేయాల్సిన అవసరం లేదు. హోస్ట్‌కు పని చేసే కీ ఆధారిత SSH యాక్సెస్ అవసరం.',
      sshTrustHint:
        'మొదట ప్రదర్శించిన హోస్ట్ కీ నమ్మదగినదిగా పిన్ చేయబడుతుంది; తరువాత మార్పులు ఫెయిల్ క్లోజ్డ్ అవుతాయి.',
      sshHostTitle: 'హోస్ట్',
      sshHostDesc: 'user@host, లేదా ~/.ssh/config నుండి Host అలియాస్.',
      sshHostPick: 'హోస్ట్‌ను ఎంచుకోండి…',
      sshHostPickTitle: 'హోస్ట్',
      sshHostPickDesc: '~/.ssh/config నుండి హోస్ట్ అలియాస్, లేదా మీరే టైప్ చేయడానికి కస్టమ్.',
      sshHostCustom: 'కస్టమ్ (మాన్యువల్గా నమోదు చేయండి)…',
      sshUserTitle: 'వినియోగదారు',
      sshUserDesc: 'ఖాళీ = ~/.ssh/config లేదా మీ ప్రస్తుత వినియోగదారు.',
      sshUserPlaceholder: '~/.ssh/config నుండి',
      sshPortTitle: 'పోర్ట్',
      sshPortDesc: 'ఖాళీ = 22 లేదా ~/.ssh/config పోర్ట్.',
      sshKeyTitle: 'ఐడెంటిటీ ఫైల్',
      sshKeyDesc: 'ప్రైవేట్ కీ పాత్. ఖాళీ = ssh-agent లేదా ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer పాత్ (ఐచ్ఛికం)',
      sshOpenAmerPathDesc: 'రిమోట్ openamer బైనరీకి పూర్తి పాత్. ఖాళీ = ఆటో-డిటెక్ట్.',
      sshOpenAmerPathPlaceholder: 'ఆటో-డిటెక్ట్',
      sshTestConnection: 'SSH పరీక్షించండి',
      sshConnect: 'కనెక్ట్',
      sshButtonsHint: 'సేవ్ తదుపరి ప్రారంభంలో వర్తిస్తుంది. కనెక్ట్ ఇప్పుడే మళ్లీ కనెక్ట్ చేస్తుంది.',
      sshIncompleteHost: 'కనెక్ట్ చేయడానికి ముందు SSH హోస్ట్ను నమోదు చేయండి.',
      sshErrUnreachable: 'SSH ద్వారా ఆ హోస్ట్ను చేరుకోలేకపోయాము. హోస్ట్, పోర్ట్ మరియు మీ నెట్వర్క్ను తనిఖీ చేయండి.',
      sshErrAuth:
        'SSH ప్రామాణీకరణ విఫలమైంది. మీ కీని ssh-agent (ssh-add) లో లోడ్ చేయండి లేదా ~/.ssh/configలో IdentityFile సెట్ చేయండి — OpenAmer sshను ఇంటరాక్టివ్ కాకుండా అమలు చేస్తుంది.',
      sshErrHostKey:
        'మీరు చివరిసారి కనెక్ట్ అయినప్పటి నుండి హోస్ట్ కీ మారింది. ఇది ఆశించినదేనా నిర్ధారించుకుని, ఆపై ssh-keygen -R <host> అమలు చేసి మళ్లీ కనెక్ట్ చేయండి.',
      sshErrNotInstalled:
        'రిమోట్ హోస్ట్‌లో OpenAmer ఇన్‌స్టాల్ చేయబడలేదు. అక్కడ దాన్ని ఇన్‌స్టాల్ చేయండి (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) లేదా OpenAmer పాత్‌ను సెట్ చేయండి.',
      sshErrPlatform:
        'మద్దతు లేని రిమోట్ ప్లాట్‌ఫారమ్. OpenAmer Desktop SSH మోడ్ Linux, macOS, మరియు Windows రిమోట్ హోస్ట్‌లను సపోర్ట్ చేస్తుంది.',
      sshErrTimeout: 'SSH కనెక్షన్ సమయం ముగిసింది. హోస్ట్ అందుబాటులో లేకపోవచ్చు లేదా నిద్రావస్థలో ఉండవచ్చు.',
      sshErrUpdateRequired: 'Desktop SSHతో కనెక్ట్ చేయడానికి ముందు రిమోట్ హోస్ట్‌లో OpenAmer ను అప్‌డేట్ చేయండి.',
      sshErrUnknown: 'SSH కనెక్షన్ విఫలమైంది.',
      profileConnection: profile =>
        `“${profile}” యాక్టివ్ ప్రొఫైల్ అయినప్పుడు మాత్రమే కనెక్షన్ ఉపయోగించబడుతుంది. దాని ఓవర్‌రైడ్‌ను తొలగించడానికి 'Use default gateway' ఎంచుకోండి.`,
      cloudTitle: 'OpenAmer క్లౌడ్',
      cloudSignInTitle: 'OpenAmer క్లౌడ్',
      cloudOrgRole: role => `పాత్ర: ${role}`,
      cloudConnectedTo: name => `${name}కు కనెక్ట్ చేయబడింది.`,
      cloudStatusLabel: status => `స్థితి: ${status}`,
      signInWith: provider => `${provider}తో సైన్ ఇన్ చేయండి`,
      authNeedsOauth: provider =>
        `ఈ గేట్‌వే OAuthని ఉపయోగిస్తుంది. ఈ డెస్క్‌టాప్ యాప్‌ను ఆథరైజ్ చేయడానికి ${provider}తో సైన్ ఇన్ చేయండి.`,
      existingToken: value => `ఉన్న టోకెన్ ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}కు కనెక్ట్ చేయబడింది${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `రీచబుల్: ${host} (${platform}) — OpenAmer కనుగొనబడింది`
    },
    keys: {
      loading: 'API కీలు మరియు క్రెడెన్షియల్స్ లోడ్ అవుతున్నాయి...',
      failedLoad: 'API కీలు లోడ్ విఫలమైంది',
      empty: 'ఈ వర్గంలో ఇంకా ఏమీ కాన్ఫిగర్ చేయలేదు.'
    },
    mcp: {
      loading: 'MCP సర్వర్లు లోడ్ అవుతున్నాయి...',
      failedLoad: 'MCP కాన్ఫిగ్ లోడ్ విఫలమైంది',
      nameRequiredTitle: 'పేరు అవసరం',
      nameRequiredMessage: 'ఈ MCP సర్వర్‌కు కాన్ఫిగ్ కీ ఇవ్వండి.',
      objectRequired: 'సర్వర్ కాన్ఫిగ్ JSON ఆబ్జెక్ట్‌గా ఉండాలి',
      invalidJson: 'చెల్లని MCP JSON',
      saveFailed: 'సేవ్ విఫలమైంది',
      removeFailed: 'తీసివేయడం విఫలమైంది',
      gatewayUnavailableTitle: 'గేట్‌వే అందుబాటులో లేదు',
      gatewayUnavailableMessage: 'MCP ను రీలోడ్ చేయడానికి ముందు గేట్‌వేను మళ్లీ కనెక్ట్ చేయండి.',
      reloadedTitle: 'MCP సాధనాలు రీలోడ్ అయ్యాయి',
      reloadedMessage: 'కొత్త టూల్ స్కీమాలు కొత్త టర్న్‌లకు వర్తిస్తాయి.',
      reloadFailed: 'MCP రీలోడ్ విఫలమైంది',
      savedTitle: 'MCP సర్వర్ సేవ్ చేయబడింది',
      newServer: 'కొత్త సర్వర్',
      reload: 'MCP రీలోడ్ చేయండి',
      reloading: 'రీలోడ్ అవుతోంది...',
      emptyTitle: 'MCP సర్వర్లు లేవు',
      emptyDesc: 'MCP సాధనాలను అందించడానికి stdio లేదా HTTP సర్వర్ను జోడించండి.',
      disabled: 'నిలిపివేయబడింది',
      editServer: 'సర్వర్ను సవరించండి',
      name: 'పేరు',
      serverJson: 'సర్వర్ JSON',
      remove: 'తీసివేయండి',
      saveServer: 'సర్వర్ను సేవ్ చేయండి',
      test: 'కనెక్షన్ను పరీక్షించండి',
      testing: 'పరీక్షిస్తోంది...',
      testFailed: 'కనెక్షన్ విఫలమైంది',
      tabServers: 'సర్వర్లు',
      tabCatalog: 'కేటలాగ్',
      catalogLoading: 'MCP కేటలాగ్ లోడ్ అవుతోంది...',
      catalogLoadFailed: 'MCP కేటలాగ్ లోడ్ విఫలమైంది',
      catalogEmpty: 'కేటలాగ్ నమోదులు అందుబాటులో లేవు.',
      catalogInstalled: 'ఇన్‌స్టాల్ చేయబడింది',
      catalogEnabled: 'ఎనేబుల్ చేయబడింది',
      catalogNeedsInstall: 'బిల్డ్ అవసరం',
      catalogInstall: 'ఇన్‌స్టాల్',
      catalogInstalling: 'ఇన్‌స్టాల్ అవుతోంది...',
      catalogEnvRequired: 'ఇన్‌స్టాల్ చేయడానికి ముందు అవసరమైన విలువలను నింపండి.',
      statusConnecting: 'కనెక్ట్ అవుతోంది…',
      statusNeedsAuth: 'ప్రమాణీకరణ అవసరం',
      statusError: 'లోపం',
      statusOff: 'ఆఫ్',
      allServers: 'అన్ని సర్వర్లు',
      authenticatedTitle: 'ప్రమాణీకరించబడింది',
      waitingForBrowser: 'బ్రౌజర్ కోసం వేచి ఉంది…',
      authenticate: 'ప్రమాణీకరించండి',
      unsavedConnect: 'సేవ్ చేయబడలేదు — కనెక్ట్ చేయడానికి mcp.json సేవ్ చేయండి.',
      noOutput: 'ఇంకా అవుట్‌పుట్ లేదు.',
      savedMessage: name => `MCPని మళ్లీ లోడ్ చేసిన తర్వాత ${name} వర్తిస్తుంది.`,
      testOk: count => `అనుసంధానించబడింది — ${count} సాధనం${count === 1 ? '' : 's'} అందుబాటులో ఉంది`,
      enableServer: name => `${name} ఎనేబుల్ చేయండి`,
      disableServer: name => `${name} డిసేబుల్ చేయండి`,
      serverEnabled: name => `${name} ప్రారంభించబడింది — కొత్త సెషన్‌లకు వర్తిస్తుంది.`,
      serverDisabled: name => `${name} నిలిపివేయబడింది — కొత్త సెషన్‌లకు వర్తిస్తుంది.`,
      toggleFailed: name => `${name} టోగుల్ చేయడం విఫలమైంది`,
      catalogInstallStarted: name => `${name} ఇన్‌స్టాల్ అవుతోంది... పూర్తయిన తర్వాత కొత్త సెషన్లకు వర్తిస్తుంది.`,
      catalogInstallFailed: name => `${name} ఇన్‌స్టాల్ చేయడం విఫలమైంది`,
      catalogEnvPrompt: name => `${name}కి ప్రామాణీకరణ వివరాలు అవసరం`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ప్రారంభించబడింది`,
      authenticatedMessage: (server, count) => `${server}: ${count} సాధనాలు`,
      enableTool: tool => `${tool} ఎనేబుల్ చేయండి`,
      disableTool: tool => `${tool} డిసేబుల్ చేయండి`
    },
    model: {
      loading: 'మోడల్ కాన్ఫిగరేషన్ లోడ్ అవుతోంది...',
      appliesDesc:
        'కొత్త సెషన్లకు వర్తిస్తుంది. యాక్టివ్ చాట్‌ను హాట్-స్వాప్ చేయడానికి కంపోజర్‌లోని మోడల్ పికర్‌ను ఉపయోగించండి.',
      provider: 'ప్రొవైడర్',
      model: 'మోడల్',
      applying: 'వర్తింపజేస్తోంది...',
      defaultsLabel: 'డిఫాల్ట్లు',
      reasoning: 'తార్కికత',
      reasoningOff: 'ఆఫ్',
      defaultsFailed: 'మోడల్ డిఫాల్ట్లను సేవ్ చేయడం విఫలమైంది',
      auxiliaryTitle: 'సహాయక మోడల్లు',
      resetAllToMain: 'అన్నీ ప్రధాన మోడల్కు రీసెట్ చేయి',
      auxiliaryDesc:
        'సహాయక పనులు డిఫాల్ట్గా ప్రధాన మోడల్పై నడుస్తాయి. ఏదైనా పనిని ఓవర్రైడ్ చేయడానికి దానికి ప్రత్యేక మోడల్ను కేటాయించండి.',
      setToMain: 'ప్రధాన మోడల్కు సెట్ చేయి',
      change: 'మార్చు',
      autoUseMain: 'ఆటో · ప్రధాన మోడల్ను ఉపయోగించు',
      providerDefault: '(ప్రొవైడర్ డిఫాల్ట్)',
      fallbackAdd: 'ఫాల్బ్యాక్ జోడించు',
      fallbackEmpty: 'ఫాల్బ్యాక్ మోడల్లు లేవు — డిఫాల్ట్ మోడల్ విఫలమైతే తప్ప అదే ఉపయోగించబడుతుంది.',
      notInCatalog: 'ఈ ప్రొవైడర్ మోడల్ జాబితాలో లేదు — కాల్లు బ్యాకప్కు ఫాల్బ్యాక్ కావచ్చు.',
      tasks: {
        vision: {
          label: 'విజన్',
          hint: 'ఇమేజ్ విశ్లేషణ'
        },
        web_extract: {
          label: 'వెబ్ ఎక్స్ట్రాక్షన్',
          hint: 'పేజీ సారాంశం'
        },
        compression: {
          label: 'కుదింపు',
          hint: 'సందర్భ కుదింపు'
        },
        skills_hub: {
          label: 'నైపుణ్యాల హబ్',
          hint: 'నైపుణ్య శోధన'
        },
        approval: {
          label: 'ఆమోదం',
          hint: 'స్మార్ట్ ఆటో-ఆమోదం'
        },
        mcp: {
          hint: 'MCP సాధన రూటింగ్',
          label: 'MCP'
        },
        title_generation: {
          label: 'శీర్షిక జనరేషన్',
          hint: 'సెషన్ శీర్షికలు'
        },
        curator: {
          label: 'క్యూరేటర్',
          hint: 'నైపుణ్య-వినియోగ సమీక్ష'
        }
      },
      moaDesc:
        'Mixture of Agents ప్రైవైడర్ కింద మోడల్‌లుగా కనిపించే పేరు పెట్టిన ప్రిసెట్‌లను కాన్ఫిగర్ చేయండి. యాగ్రిగేటర్ యాక్టింగ్ మోడల్ — ఇది టూల్ లూప్‌లోని ప్రతి దశను నడిపిస్తుంది, మరియు రన్ కాస్ట్‌లో చాలా భాగం దాని ప్రైవైడర్‌కు బిల్ అవుతుంది.',
      staleAux: (count, names, provider) =>
        `${count} సహాయక పని${count === 1 ? '' : 's'} (${names}) ఇప్పటికీ ${provider}పై నడుస్తుంది, మీ ప్రధాన మోడల్‌పై కాదు.`,
      otherProviders: 'ఇతర ప్రైవైడర్లు',
      setDefault: 'డిఫాల్ట్‌గా సెట్ చేయండి',
      addPreset: 'ప్రిసెట్ జోడించండి',
      addReference: 'రిఫరెన్స్ మోడల్ జోడించండి',
      aggregator: 'యాగ్రిగేటర్'
    },
    providers: {
      connectAccount: 'ఖాతాను కనెక్ట్ చేయండి',
      haveApiKey: 'బదులుగా API కీ ఉందా?',
      intro:
        'సబ్‌స్క్రిప్షన్‌తో సైన్ ఇన్ చేయండి — కాపీ చేయాల్సిన API కీ లేదు. OpenAmer మీ కోసం బ్రౌజర్ సైన్-ఇన్‌ను ఇక్కడే యాప్‌లో అమలు చేస్తుంది.',
      connected: 'కనెక్ట్ చేయబడింది',
      collapse: 'కుదించండి',
      connectAnother: 'మరొక ప్రొవైడర్‌ను కనెక్ట్ చేయండి',
      otherProviders: 'ఇతర ప్రొవైడర్లు',
      disconnect: 'డిస్‌కనెక్ట్ చేయండి',
      disconnectInTerminal: 'డిస్‌కనెక్ట్ చేయి (టెర్మినల్‌లో తొలగింపు కమాండ్‌ను అమలు చేస్తుంది)',
      removedTitle: 'ఖాతా తొలగించబడింది',
      noProviderKeys: 'ప్రొవైడర్ API కీలు అందుబాటులో లేవు.',
      searchKeys: 'ప్రొవైడర్లను వెతకండి…',
      noKeysMatch: 'మీ శోధనకు సరిపోయే ప్రొవైడర్లు లేరు.',
      localEndpoint: {
        title: 'లోకల్ / కస్టమ్ ఎండ్‌పాయింట్',
        description:
          'OpenAmerను ఏదైనా OpenAI-అనుకూల ఎండ్‌పాయింట్‌కు మళ్లించండి (Zyphra, vLLM, llama.cpp, Ollama, మొదలైనవి).'
      },
      loading: 'ప్రొవైడర్లు లోడ్ అవుతున్నాయి...',
      removeConfirm: provider => `${provider} తొలగించాలా?`,
      removeExternalGeneric: provider => `${provider} దాని స్వంత CLI ద్వారా నిర్వహించబడుతుంది — అక్కడే తీసివేయండి.`,
      removeKeyManaged: provider => `${provider} ఒక API కీతో కాన్ఫిగర్ చేయబడింది. API కీల నుండి తీసివేయండి.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} డిస్‌కనెక్ట్ చేయాలా? క్రెడెన్షియల్‌ను క్లియర్ చేయడానికి ఇది టెర్మినల్‌లో "${command}"ను రన్ చేస్తుంది.`,
      removeTerminalRunning: provider => `టెర్మినల్‌లో ${provider} డిస్‌కనెక్ట్ రన్ అవుతోంది…`,
      removedMessage: provider => `${provider} తీసివేయబడింది.`,
      failedRemove: provider => `${provider}ను తొలగించలేకపోయింది`
    },
    sessions: {
      autoArchiveFailed: 'ఆటో-ఆర్కైవ్‌ను నవీకరించలేకపోయాము',
      defaultDirTitle: 'డిఫాల్ట్ ప్రాజెక్ట్ డైరెక్టరీ',
      defaultDirDesc:
        'మీరు మరొకటి ఎంచుకోకపోతే కొత్త సెషన్‌లు ఈ ఫోల్డర్‌లో ప్రారంభమవుతాయి. మీ హోమ్ డైరెక్టరీని ఉపయోగించాలంటే దీన్ని సెట్ చేయకండి.',
      defaultDirUpdated:
        'డిఫాల్ట్ ప్రాజెక్ట్ డైరెక్టరీ నవీకరించబడింది — ఇది అమల్లోకి రావడానికి కొత్త చాట్ (Ctrl/⌘+N) ప్రారంభించండి',
      change: 'మార్చు',
      choose: 'ఎంచుకోండి',
      clear: 'క్లియర్',
      notSet: 'సెట్ చేయలేదు',
      failedLoad: 'ఆర్కైవ్ చేసిన సెషన్‌లను లోడ్ చేయలేకపోయాము',
      unarchiveFailed: 'అన్‌ఆర్కైవ్ విఫలమైంది',
      deleteFailed: 'తొలగింపు విఫలమైంది',
      updateDirFailed: 'డిఫాల్ట్ డైరెక్టరీని నవీకరించలేకపోయాము',
      clearDirFailed: 'డిఫాల్ట్ డైరెక్టరీని క్లియర్ చేయలేకపోయాము',
      loading: 'ఆర్కైవ్ చేసిన సెషన్లు లోడ్ అవుతున్నాయి…',
      archivedTitle: 'ఆర్కైవ్ చేసిన సెషన్లు',
      archivedIntro:
        'ఆర్కైవ్ చేసిన చాట్లు సైడ్‌బార్ నుండి దాచబడతాయి కానీ అవి తమ సందేశాలన్నింటినీ ఉంచుకుంటాయి. ఆర్కైవ్ చేయడానికి సైడ్‌బార్‌లో చాట్‌పై Ctrl/⌘-click చేయండి.',
      emptyArchivedTitle: 'ఏదీ ఆర్కైవ్ చేయబడలేదు',
      emptyArchivedDesc: 'ఇక్కడ దాచడానికి చాట్‌ను ఆర్కైవ్ చేయండి.',
      unarchive: 'ఆర్కైవ్ నుండి తీసివేయి',
      deletePermanently: 'శాశ్వతంగా తొలగించు',
      restored: 'పునరుద్ధరించబడింది',
      autoArchiveTitle: 'పాత చాట్లను స్వయంచాలకంగా ఆర్కైవ్ చేయి',
      autoArchiveDesc:
        'మీరు కొంతకాలంగా తాకని చాట్లను స్వయంచాలకంగా ఆర్కైవ్ చేయండి. పిన్ చేసిన చాట్లు ఎప్పుడూ ఆర్కైవ్ చేయబడవు, ఏదీ తొలగించబడదు — ఆర్కైవ్ చేసిన చాట్లు ఇక్కడికి మాత్రమే మారుతాయి.',
      autoArchiveDaysLabel: 'తర్వాత ఆర్కైవ్ చేయి',
      autoArchiveDaysUnit: 'నిష్క్రియ రోజులు',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}"ను శాశ్వతంగా తొలగించాలా? దీనిని తిరిగి చేయలేము.`,
      defaultsTo: label => `డిఫాల్ట్‌గా ${label}.`
    },
    toolsets: {
      loadingConfig: 'కాన్ఫిగరేషన్ లోడ్ అవుతోంది',
      savedTitle: 'క్రెడెన్షియల్ సేవ్ చేయబడింది',
      removedTitle: 'క్రెడెన్షియల్ తీసివేయబడింది',
      set: 'సెట్',
      notSet: 'సెట్ చేయలేదు',
      selectedTitle: 'ప్రొవైడర్ ఎంచుకోబడింది',
      failedLoad: 'టూల్ కాన్ఫిగరేషన్ లోడ్ విఫలమైంది',
      noProviderOptions:
        'ఈ టూల్‌సెట్‌కు ప్రొవైడర్ ఎంపికలు లేవు — దీన్ని ప్రారంభించండి, మీ ప్రస్తుత సెటప్‌తో ఇది పనిచేస్తుంది.',
      noProviders: 'ఈ టూల్‌సెట్ కోసం ప్రస్తుతం ప్రొవైడర్లు అందుబాటులో లేరు.',
      ready: 'సిద్ధంగా',
      needsSignIn: 'సైన్-ఇన్ అవసరం',
      needsSetup: 'సెటప్ అవసరం',
      openamerIncluded:
        'OpenAmer సబ్‌స్క్రిప్షన్‌లో చేర్చబడింది — సక్రియం చేయడానికి OpenAmer Portalలో సైన్ ఇన్ చేయండి.',
      openamerAuthNeededTitle: 'OpenAmer Portalలో సైన్ ఇన్ చేయండి',
      openamerAuthSignIn: 'సైన్ ఇన్',
      openamerAuthDoneTitle: 'OpenAmer Portal కనెక్ట్ అయింది',
      openamerAuthDoneMessage: 'మీ సబ్‌స్క్రిప్షన్ బ్యాకెండ్‌లు ఇప్పుడు సక్రియంగా ఉన్నాయి.',
      openamerAuthFailed: 'OpenAmer Portal సైన్-ఇన్ పూర్తి కాలేదు',
      noApiKeyRequired: 'API కీ అవసరం లేదు.',
      postSetupInstalledHint: 'ఇన్‌స్టాల్ అయింది. ఏదైనా పాడైతే మాత్రమే సెటప్‌ను మళ్లీ రన్ చేయండి.',
      postSetupRun: 'సెటప్ రన్ చేయండి',
      postSetupRerun: 'సెటప్‌ను మళ్లీ రన్ చేయండి',
      postSetupInstalled: 'ఇన్‌స్టాల్ అయింది',
      postSetupRunning: 'ఇన్‌స్టాల్ అవుతోంది…',
      postSetupStarting: 'ప్రారంభమవుతోంది…',
      postSetupCompleteTitle: 'సెటప్ పూర్తయింది',
      postSetupErrorTitle: 'సెటప్ లోపాలతో పూర్తయింది',
      webCapabilityUnset: 'సెట్ చేయబడలేదు',
      webUseForSearch: 'శోధన కోసం ఉపయోగించండి',
      webUseForExtract: 'ఎక్స్ట్రాక్ట్ కోసం ఉపయోగించండి',
      webUsedForSearch: 'శోధన బ్యాకెండ్',
      webUsedForExtract: 'ఎక్స్ట్రాక్ట్ బ్యాకెండ్',
      loadingModels: 'మోడల్ కేటలాగ్ లోడ్ అవుతోంది...',
      modelSectionTitle: 'మోడల్',
      modelInUse: 'ఉపయోగంలో',
      modelDefault: 'డిఫాల్ట్',
      modelInactiveHint: 'దాని మోడల్‌ను మార్చడానికి మొదట ఈ బ్యాకెండ్‌ను ఎంచుకోండి.',
      modelSelectedTitle: 'మోడల్ ఎంచుకోబడింది',
      terminalBackend: {
        sectionTitle: 'ఎగ్జిక్యూషన్ బ్యాకెండ్',
        loading: 'ఎగ్జిక్యూషన్ బ్యాకెండ్‌లు తనిఖీ అవుతున్నాయి…',
        failedLoad: 'టెర్మినల్ బ్యాకెండ్‌లను లోడ్ చేయలేకపోయాము',
        ready: 'సిద్ధం',
        needsSetup: 'సెటప్ అవసరం',
        unavailable: 'అందుబాటులో లేదు',
        inUse: 'ఉపయోగంలో',
        selectedTitle: 'బ్యాకెండ్ ఎంచుకోబడింది',
        needsSetupHint: 'మీరు ఇప్పుడు ఈ బ్యాకెండ్‌ను ఎంచుకోవచ్చు — సెటప్ పూర్తయ్యే వరకు కమాండ్‌లు విఫలమవుతాయి.',
        selectedMessage: backend =>
          `టెర్మినల్ కమాండ్‌లు ఇప్పుడు ${backend} ద్వారా నడుస్తాయి. కొత్త సెషన్‌లకు వర్తిస్తుంది.`,
        failedSelect: backend => `${backend} ఎంచుకోవడం విఫలమైంది`
      },
      savedMessage: key => `${key} నవీకరించబడింది.`,
      removedMessage: key => `${key} తీసివేయబడింది.`,
      failedSave: key => `${key} సేవ్ చేయడం విఫలమైంది`,
      failedRemove: key => `${key} తొలగించడం విఫలమైంది`,
      failedReveal: key => `${key} రివీల్ చేయడం విఫలమైంది`,
      removeConfirm: key => `.env నుండి ${key} తొలగించాలా?`,
      selectedMessage: provider => `${provider} ఇప్పుడు సక్రియంగా ఉంది.`,
      failedSelect: provider => `${provider} ఎంపిక చేయడం విఫలమైంది`,
      openamerAuthNeededMessage: provider =>
        `${provider} సేవ్ చేయబడింది, కానీ మీరు OpenAmer పోర్టల్‌లో సైన్ ఇన్ చేసే వరకు సక్రియం కాదు.`,
      postSetupHint: step =>
        `ఈ బ్యాకెండ్‌కు వన్-టైమ్ ఇన్‌స్టాల్ అవసరం (${step}). ఈ మెషీన్‌లో రన్ అవుతుంది — కొన్ని నిమిషాలు పట్టవచ్చు.`,
      postSetupCompleteMessage: step => `${step} ఇన్‌స్టాల్ చేయబడింది.`,
      postSetupErrorMessage: step => `${step} లాగ్‌ను తనిఖీ చేయండి.`,
      postSetupFailed: step => `${step} సెటప్‌ను రన్ చేయడం విఫలమైంది`,
      webSearchActive: backend => `శోధన: ${backend}`,
      webExtractActive: backend => `ఎక్స్‌ట్రాక్ట్: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} ఇప్పుడు వెబ్ ${capability}ను నిర్వహిస్తుంది.`,
      failedSelectCapability: provider => `${provider} సెట్ చేయడం విఫలమైంది`,
      modelCount: count => `${count} మోడల్${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} కొత్త సెషన్‌లకు వర్తిస్తుంది.`,
      failedSelectModel: model => `${model} ఎంచుకోవడం విఫలమైంది`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'అనుకూల ఎండ్పాయింట్లు',
      delete: 'ఎండ్పాయింట్ను తొలగించు',
      emptyTitle: 'అనుకూల ఎండ్పాయింట్లు లేవు',
      emptyDesc: 'క్రింద OpenAI-అనుకూల ఎండ్పాయింట్ను జోడించండి.',
      providerId: 'ప్రొవైడర్ ID',
      endpointUrl: 'ఎండ్పాయింట్ URL',
      defaultModel: 'డిఫాల్ట్ మోడల్',
      apiKey: 'API కీ',
      useForNewChats: 'కొత్త చాట్ల కోసం ఉపయోగించు',
      discover: 'మోడళ్లను కనుగొనండి',
      newEndpoint: 'కొత్త ఎండ్‌పాయింట్'
    },
    computerUse: {
      checking: 'Computer Use స్థితిని తనిఖీ చేస్తోంది…',
      installHint: 'ఈ మషిన్‌ను నడపడానికి కింద ఉన్న cua-driver బ్యాకెండ్‌ను ఇన్‌స్టాల్ చేయండి.',
      screenRecording: 'స్క్రీన్ రికార్డింగ్',
      driverHealth: 'డ్రైవర్ స్థితి',
      ready: 'Computer Use సిద్ధంగా ఉంది. ఏప్‌ను క్యాప్చర్ చేయడానికి, క్లిక్ చేయడానికి ఏజెంట్‌ను అడగండి.'
    },
    uninstall: {
      dangerZone: 'ప్రమాద జోన్',
      confirm: 'అన్‌ఇన్‌స్టాల్ నిర్ధారించండి',
      action: 'OpenAmer ను అన్‌ఇన్‌స్టాల్ చేయండి',
      guiTitle: 'Chat GUI మాత్రమే అన్‌ఇన్‌స్టాల్ చేయండి',
      guiDesc: 'ఈ డెస్క్‌టాప్ యాప్‌ను తొలగించండి. OpenAmer ఏజెంట్, మీ కాన్ఫిగ, చాట్లు అన్నీ ఉండేలా ఉంటాయి.',
      guiConsequence: 'డెస్క్‌టాప్ Chat GUI (ఈ యాప్ మరియు దాని డేటా)',
      liteTitle: 'GUI + ఏజెంట్ అన్‌ఇన్‌స్టాల్ చేయండి, నా డేటా ఉంచండి',
      liteDesc:
        'యాప్ మరియు OpenAmer ఏజెంట్‌ను తొలగించండి, కానీ భవిష్యత్‌లో మళ్లీ ఇన్‌స్టాల్ చేయడానికి కాన్ఫిగ, చాట్లు, సీక్రెట్లు ఉంచండి.',
      liteConsequence: 'Chat GUI మరియు OpenAmer ఏజెంట్ (కాన్ఫిగ, చాట్లు, సీక్రెట్లు ఉంచబడతాయి)',
      fullTitle: 'అన్నిటినీ అన్‌ఇన్‌స్టాల్ చేయండి',
      fullDesc:
        'యాప్, ఏజెంట్, మరియు అన్ని యూజర్ డేటా - కాన్ఫిగ, చాట్లు, షెడ్యూల్ చేసిన జాబ్లు, సీక్రెట్లు, లాగ్‌లను తొలగించండి.',
      fullConsequence: 'అన్నిటీ - Chat GUI, OpenAmer ఏజెంట్, మరియు మీ కాన్ఫిగ, చాట్లు, సీక్రెట్లు, లాగ్‌లు అన్నీ'
    },
    billingUi: {
      threshold: 'థ్రెషోల్డ్',
      thresholdAria: 'ఆటో-రిఫిల్ థ్రెషోల్డ్',
      reloadTo: 'రిలోడ్ చేయండి',
      reloadToAria: 'ఆటో-రిఫిల్ రిలోడ్ చేయాల్సిన మొత్తం',
      turnOffQuestion: 'ఆటో-రిఫిల్ ఆఫ్ చేయాలా?',
      turnOff: 'ఆఫ్ చేయండి',
      disable: 'నిషేధించు',
      openVerification: 'ధృవీకరణ పేజీని తెరవండి',
      dismiss: 'తీసివేయండి',
      waiting: 'ధృవీకరణ లింక్ కోసం వేచి ఉంది…',
      verifyToContinue: 'కొనసాగడానికి ధృవీకరించండి',
      openPortal: 'పోర్టల్ తెరవండి',
      currentPlan: 'ప్రస్తుత ప్రణాళిక',
      scheduled: 'షెడ్యూల్ చేయబడింది',
      downgrade: 'డౌన్‌గ్రేడ్',
      backToBilling: 'బిల్లింగ్‌కు తిరిగి',
      plans: 'ప్రణాళికలు',
      noPlans: 'ఈ సమయంలో మార్చడానికి ఏ ప్రణాళికలు అందుబాటులో లేవు.',
      tryAgain: 'మళ్లీ ప్రయత్నించండి'
    },
    memoryProvider: {
      loadFailed: error => `మెమరీ ప్రైడర్ సెట్టింగ్‌లు లోడ్ కాలేదు: ${error}`,
      retry: 'మళ్లీ ప్రయత్నించండి',
      loading: 'మెమరీ ప్రైడర్ సెట్టింగ్‌లు లోడ్ అవుతున్నాయి...',
      settingsTitle: label => `${label} సెట్టింగ్‌లు`,
      pillSet: label => `${label} సెట్`,
      pillUnset: label => `${label} సెట్ కాలేదు`,
      fullConfig: 'పూర్తి కాన్ఫిగ్…'
    }
  },
  skills: {
    tabSkills: 'నైపుణ్యాలు',
    tabToolsets: 'సాధనాలు',
    tabHub: 'హబ్‌ను బ్రౌజ్ చేయండి',
    all: 'అన్నీ',
    searchSkills: 'నైపుణ్యాలను వెతకండి...',
    searchToolsets: 'సాధనాలను వెతకండి...',
    refresh: 'నైపుణ్యాలను రిఫ్రెష్ చేయండి',
    refreshing: 'నైపుణ్యాలను రిఫ్రెష్ చేస్తోంది',
    loading: 'సామర్థ్యాలు లోడ్ అవుతున్నాయి...',
    noSkillsTitle: 'నైపుణ్యాలు కనుగొనబడలేదు',
    noSkillsDesc: 'విస్తృత శోధనను లేదా వేరే వర్గాన్ని ప్రయత్నించండి.',
    noToolsetsTitle: 'టూల్‌సెట్‌లు కనుగొనబడలేదు',
    noToolsetsDesc: 'విస్తృత శోధన ప్రశ్నను ప్రయత్నించండి.',
    noDescription: 'వివరణ లేదు.',
    configured: 'కాన్ఫిగర్ చేయబడింది',
    needsKeys: 'కీలు అవసరం',
    visionModelHint:
      'విజన్ మీ సహాయక మోడల్ కాన్ఫిగరేషన్‌ను ఉపయోగిస్తుంది — ఇమేజ్ సామర్థ్యం ఉన్న మోడల్ అక్కడే ఎంచుకోబడుతుంది, ఇక్కడ ప్రతి ప్రొవైడర్‌కు కాదు.',
    visionModelLink: 'సెట్టింగ్‌లు → మోడల్స్‌లో విజన్ మోడల్‌ను ఎంచుకోండి',
    skillsLoadFailed: 'నైపుణ్యాలు లోడ్ చేయడంలో విఫలమయ్యాయి',
    toolsetsRefreshFailed: 'సాధన సెట్లు రిఫ్రెష్ చేయలేకపోయాయి',
    skillEnabled: 'నైపుణ్యం ప్రారంభించబడింది',
    skillDisabled: 'నైపుణ్యం నిలిపివేయబడింది',
    toolsetEnabled: 'సాధన సెట్ ప్రారంభించబడింది',
    toolsetDisabled: 'సాధన సెట్ నిలిపివేయబడింది',
    sortMostUsed: 'ఎక్కువగా ఉపయోగించినవి',
    sortMostUsedDesc: '↓ ఎక్కువగా ఉపయోగించినవి',
    sortLeastUsedAsc: '↑ తక్కువగా ఉపయోగించినవి',
    enableAll: 'అన్నీ ప్రారంభించు',
    disableAll: 'అన్నీ నిలిపివేయి',
    disableUnused: 'ఉపయోగించని వాటిని నిలిపివేయి',
    bulkNoChange: 'మార్చడానికి ఏమీ లేదు.',
    provenance: {
      agent: 'నేర్చుకున్నవి',
      bundled: 'అంతర్నిర్మిత',
      hub: 'హబ్'
    },
    changesApplyNewSessions: 'మార్పులు కొత్త సెషన్లకు వర్తిస్తాయి.',
    skillUpdated: 'నైపుణ్యం నవీకరించబడింది',
    edit: 'సవరించు',
    archive: 'ఆర్కైవ్',
    hub: {
      close: 'మూసివేయి',
      files: 'ఫైల్లు',
      noReadme: 'ఈ స్కిల్‌కు SKILL.md ప్రివ్యూ లేదు.',
      trust: {
        builtin: 'బిల్టిన్',
        trusted: 'విశ్వసనీయ',
        community: 'కమ్యూనిటీ'
      },
      verdictSafe: 'సురక్షితం',
      verdictCaution: 'జాగ్రత్త',
      verdictDangerous: 'ప్రమాదకరం',
      policyAllow: 'ఇన్‌స్టాల్ అనుమతించబడింది',
      policyAsk: 'ఇన్‌స్టాల్ చేయడానికి ముందు సమీక్షించండి',
      policyBlock: 'పాలసీ ద్వారా ఇన్‌స్టాల్ నిరోధించబడింది',
      noFindings: 'భద్రతా ఫలితాలు లేవు.',
      updateStarted: 'ఇన్‌స్టాల్ చేసిన స్కిల్స్ నవీకరిస్తోంది...',
      actionFailed: 'స్కిల్ చర్య విఫలమైంది',
      actionLog: 'చర్య లాగ్',
      loadFailed: 'స్కిల్ హబ్ లోడ్ కాలేదు',
      previewFailed: 'స్కిల్ ప్రివ్యూ విఫలమైంది',
      scanFailed: 'భద్రతా స్కాన్ విఫలమైంది',
      searchFailed: 'హబ్ శోధన విఫలమైంది',
      searchPlaceholder: 'నైపుణ్య హబ్‌ను వెతకండి',
      search: 'వెతకండి',
      searching: 'వెతుకుతోంది...',
      connectingHubs: 'నైపుణ్య హబ్‌లకు కనెక్ట్ అవుతోంది...',
      connectedHubs: 'కనెక్ట్ అయిన హబ్‌లు:',
      featured: 'ప్రత్యేక నైపుణ్యాలు',
      landingHint:
        'అధికారిక ఇండెక్స్, GitHub మరియు కమ్యూనిటీ మూలాల నుండి ఇన్‌స్టాల్ చేయగల నైపుణ్యాలను బ్రౌజ్ చేయడానికి హబ్‌ను వెతకండి.',
      noResults: 'హబ్‌లో సరిపోలే నైపుణ్యాలు ఏవీ కనుగొనబడలేదు.',
      installed: 'ఇన్‌స్టాల్ చేయబడింది',
      install: 'ఇన్‌స్టాల్ చేయండి',
      installing: 'ఇన్‌స్టాల్ చేస్తోంది...',
      uninstall: 'అన్‌ఇన్‌స్టాల్ చేయండి',
      uninstalling: 'అన్‌ఇన్‌స్టాల్ చేస్తోంది...',
      updateAll: 'ఇన్‌స్టాల్ చేసినవి నవీకరించండి',
      updating: 'నవీకరిస్తోంది...',
      preview: 'ప్రివ్యూ',
      scan: 'స్కాన్ చేయండి',
      scanning: 'స్కాన్ చేస్తోంది...',
      resultCount: (count, ms) => `${count} ఫలితం${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `సమయం ముగిసింది: ${sources}`,
      findings: count => `${count} గుర్తింపు${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ఇన్‌స్టాల్ అవుతోంది...`,
      uninstallStarted: name => `${name} అన్‌ఇన్‌స్టాల్ అవుతోంది...`
    },
    skillArchivedTitle: 'నైపుణ్యం ఆర్కైవ్ చేయబడింది',
    skillArchivedMessage: 'openamer curator restore ద్వారా పునరుద్ధరించవచ్చు',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} సాధన సమితులు ప్రారంభించబడ్డాయి`,
    configureToolset: label => `${label} కాన్ఫిగర్ చేయండి`,
    toggleToolset: label => `${label} టూల్‌సెట్‌ను టోగుల్ చేయండి`,
    appliesToNewSessions: name => `${name} కొత్త సెషన్‌లకు వర్తిస్తుంది.`,
    failedToUpdate: name => `${name} అప్‌డేట్ చేయడం విఫలమైంది`,
    sortAlpha: 'అ–హ',
    bulkUpdated: count => `కొత్త సెషన్‌ల కోసం ${count} ${count === 1 ? 'item' : 'items'} నవీకరించబడ్డాయి.`,
    usageCount: count => `${count}× ఉపయోగించబడింది`,
    emptyNoneFound: noun => `${noun} కనుగొనబడలేదు`,
    emptyNothingMatches: query => `“${query}”తో సరిపోలేవి ఏవీ లేవు.`,
    emptyNoneAvailable: noun => `${noun} ఇంకా అందుబాటులో లేదు.`,
    tabPlugins: 'ప్లగిన్‌లు',
    searchPlugins: 'ప్లగిన్‌ల కోసం వెతకండి...',
    pluginsCount: n => `${n} ప్లగిన్లు`,
    pluginsEmptyTitle: 'ప్లగిన్‌లు ఏవీ కనుగొనబడలేదు',
    pluginsEmptyDesc:
      'పైన ఉన్న Git రిపోజిటరీ నుండి ఒకదాన్ని ఇన్‌స్టాల్ చేయండి — ప్లగిన్‌లు ఎనేబుల్ చేసే వరకు పనిచేయవు.',
    pluginsNoMatch: 'ఈ సెర్చ్‌కు సరిపోయే ప్లగిన్‌లు లేవు',
    pluginsLoadFailed: 'ప్లగిన్‌లను లోడ్ చేయలేకపోయాము',
    pluginsInstall: 'ఇన్‌స్టాల్ చేయి',
    pluginsInstallOk: name => `ప్లగిన్ "${name}" ఇన్‌స్టాల్ చేయబడింది`,
    pluginsInstallFailed: 'ఇన్‌స్టాలేషన్ విఫలమైంది',
    pluginsInstallPlaceholder: 'owner/repo లేదా https://github.com/owner/repo',
    pluginsRescan: 'తిరిగి స్కాన్ చేయండి',
    pluginsRescanFailed: 'రీస్కాన్ విఫలమైంది',
    pluginsStatusDisabled: 'డిసేబుల్ చేయబడింది',
    pluginsStatusEnabled: 'ఎనేబుల్ చేయబడింది',
    pluginsSearchFailed: 'GitHub సెర్చ్ విఫలమైంది',
    pluginsDiscoverAction: query => `"${query}" కోసం GitHubలో వెతకండి`,
    pluginsDiscoverResults: (n, query) => `${n} రిపోజిటరీలు "${query}" కోసం openamer-plugin ట్యాగ్‌తో ఉన్నాయి`,
    pluginsDiscoverEmpty: query =>
      `"${query}" కోసం GitHubలో ఏమీ లేదు — ఈ సెర్చ్ కేవలం openamer-plugin టాపిక్ ఉన్న రిపోజిటరీలను మాత్రమే కనుగొంటుంది, మరియు అన్‌అథెంటికేటెడ్ GitHub సెర్చ్‌కు పరిమితులు ఉంటాయి. దానికి బదులుగా పైన ఖచ్చితమైన owner/repoని ఇన్‌స్టాల్ చేయండి.`,
    pluginsStatusInactive: 'ఇన్యాక్టివ్',
    pluginsToggleFailed: 'ప్లగిన్ స్థితిని మార్చలేకపోయాము'
  },
  starmap: {
    title: 'మెమరీ గ్రాఫ్',
    close: 'మెమరీ గ్రాఫ్ మూసివేయి',
    refresh: 'రిఫ్రెష్',
    memory: 'మెమరీ',
    filterAll: 'అన్నీ',
    filterUsed: 'ఉపయోగించినవి',
    filterLearned: 'నేర్చుకున్నవి',
    viewGraph: 'గ్రాఫ్',
    loadFailed: 'మెమరీ గ్రాఫ్ లోడ్ చేయలేకపోయాము',
    loading: 'లోడ్ అవుతోంది…',
    emptyTitle: 'ఇంకా ఏమీ నేర్చుకోలేదు',
    emptyDesc: 'OpenAmer మీ పని కోసం నైపుణ్యాలు మరియు మెమరీలను నిర్మించే కొద్దీ, అవి ఇక్కడ కనిపిస్తాయి.',
    share: 'మ్యాప్ షేర్ చేయి',
    shareHint:
      'ఈ మ్యాప్‌ను షేర్ చేయడానికి కోడ్‌ను కాపీ చేయండి, లేదా లోడ్ చేయడానికి ఒకదాన్ని పేస్ట్ చేయండి. ఇది లేఅవుట్‌ను మాత్రమే కలిగి ఉంటుంది, మీ మెమరీ లేదా నైపుణ్యం టెక్స్ట్‌ను కాదు.',
    shareTitle: 'మ్యాప్ దిగుమతి / ఎగుమతి',
    sharePlaceholder: 'మ్యాప్ కోడ్‌ను పేస్ట్ చేయండి…',
    copy: 'మ్యాప్ కోడ్ కాపీ చేయి',
    copied: 'కాపీ అయింది!',
    importMap: 'మ్యాప్ దిగుమతి చేయి',
    importBtn: 'లోడ్ చేయి',
    importEmpty: 'లోడ్ చేయడానికి మ్యాప్ కోడ్‌ను పేస్ట్ చేయండి.',
    importedBadge: 'దిగుమతి చేసిన మ్యాప్',
    resetToMine: 'నా మ్యాప్‌కి తిరిగి',
    subtitle: (nodes, clusters) => `${nodes} నైపుణ్యాలు ${clusters} వర్గాలలో`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ఉన్న మ్యాప్ లోడ్ అయింది.`
  },
  agents: {
    close: 'ఏజెంట్లను మూసివేయి',
    title: 'స్పాన్ ట్రీ',
    subtitle: 'ప్రస్తుత టర్న్ కోసం లైవ్ సబ్‌ఏజెంట్ యాక్టివిటీ.',
    emptyTitle: 'లైవ్ సబ్‌ఏజెంట్లు లేవు',
    emptyDesc: 'టర్న్ పనిని డెలిగేట్ చేసినప్పుడు, చైల్డ్ ఏజెంట్లు తమ పురోగతిని ఇక్కడ స్ట్రీమ్ చేస్తాయి.',
    running: 'నడుస్తోంది',
    failed: 'విఫలమైంది',
    done: 'పూర్తయింది',
    streaming: 'స్ట్రీమింగ్',
    files: 'ఫైల్లు',
    ageNow: 'ఇప్పుడు',
    moreFiles: count => `+${count} మరిన్ని ఫైళ్లు`,
    delegation: index => `డెలిగేషన్ ${index}`,
    workers: count => `${count} కార్యనిర్వాహకులు`,
    workersActive: count => `${count} సక్రియం`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} సక్రియం`,
    failedCount: count => `${count} విఫలం`,
    toolsCount: count => `${count} సాధనాలు`,
    filesCount: count => `${count} ఫైళ్లు`,
    updatedAgo: age => `${age} అప్‌డేట్ చేయబడింది`,
    ageSeconds: seconds => `${seconds} సెకన్ల క్రితం`,
    ageMinutes: minutes => `${minutes} నిమిషాల క్రితం`,
    ageHours: hours => `${hours} గంటల క్రితం`,
    ageDays: days => `${days} రోజుల క్రితం`,
    durationSeconds: seconds => `${seconds} సె.`,
    durationMinutes: (minutes, seconds) => `${minutes} ని. ${seconds} సె.`,
    tokens: value => `${value} టోకెన్లు`
  },
  commandCenter: {
    close: 'కమాండ్ సెంటర్‌ను మూసివేయి',
    paletteTitle: 'కమాండ్ ప్యాలెట్',
    back: 'వెనుకకు',
    searchPlaceholder: 'సెషన్లు, వ్యూలు, చర్యలను వెతకండి',
    goTo: 'వెళ్లండి',
    goToSession: 'సెషన్‌కి వెళ్లండి',
    generatePet: {
      title: 'పెంపుడు జంతువును సృష్టించండి',
      placeholder: 'సృష్టించడానికి పెంపుడు జంతువును వివరించండి…',
      promptHint: 'వివరణ టైప్ చేసి, నాలుగు రూపాలను డ్రాఫ్ట్ చేయడానికి Enter నొక్కండి.',
      readyHint: 'మీ వివరణ నుండి నాలుగు రూపాలను డ్రాఫ్ట్ చేయడానికి Enter నొక్కండి.',
      generate: 'సృష్టించండి',
      generating: 'సృష్టిస్తోంది…',
      retry: 'మళ్లీ ప్రయత్నించండి',
      hatch: 'పొదగించండి',
      spawning: 'పుట్టిస్తోంది…',
      hatching: 'మీ పెంపుడు జంతువును పొదగిస్తోంది…',
      hatchingSub: 'దానికి ప్రాణం పోస్తోంది…',
      hatched: 'అది పొదిగింది!',
      hatchComposing: 'దానిని కలిపి తయారుచేస్తోంది…',
      hatchSaving: 'దాదాపు పూర్తయింది…',
      namePlaceholder: 'మీ పెంపుడు జంతువుకు పేరు పెట్టండి',
      staleBackend: 'పెంపుడు జంతువులను సృష్టించడానికి OpenAmer ను అప్డేట్ చేయండి.',
      backgroundHint: 'మీరు దీన్ని మూసివేయవచ్చు — పూర్తయినప్పుడు OpenAmer మీకు తెలియజేస్తుంది.',
      slowProviderHint: 'ఇది కొన్ని నిమిషాలు పట్టవచ్చు',
      remix: 'రీమిక్స్',
      remixConfirmTitle: 'ఈ రూపాన్ని రీమిక్స్ చేయాలా?',
      remixConfirmBody:
        'ఇది దీన్ని ప్రారంభ బిందువుగా ఉపయోగించి కొత్త డ్రాఫ్ట్‌ల సమూహాన్ని రూపొందిస్తుంది. దీనికి కొన్ని నిమిషాలు పట్టవచ్చు.',
      genericError: 'జనరేషన్ విఫలమైంది — మళ్లీ ప్రయత్నించండి లేదా సూచనను ఎంచుకోండి.',
      referenceImageTooLarge: 'సూచన చిత్రం చాలా పెద్దది. 16 MB కంటే తక్కువ ఉన్నదాన్ని ఉపయోగించండి.',
      referenceImageInvalid: 'ఆ సూచన చిత్రాన్ని చదవలేకపోయాం. PNG, JPG, WebP, లేదా GIF ప్రయత్నించండి.',
      adopt: 'స్వీకరించు',
      startOver: 'మళ్లీ ప్రారంభించు',
      hatchRow: (_state, done, total) => `స్కెచింగ్ ఫ్రేమ్ ${done} of ${total}…`
    },
    branches: 'శాఖలు',
    commands: 'ఆదేశాలు',
    commandCenter: 'ఆదేశ కేంద్రం',
    appearance: 'రూపం',
    settings: 'సెట్టింగ్లు',
    changeTheme: 'థీమ్ను మార్చండి',
    changeColorMode: 'రంగు మోడ్ను మార్చండి…',
    pets: {
      title: 'పెట్లు',
      placeholder: 'పెట్లను వెతకండి…',
      loading: 'petdex గ్యాలరీ లోడ్ అవుతోంది…',
      error: 'petdex గ్యాలరీకి చేరుకోలేకపోయాము.',
      staleBackend: 'పెట్లను ఉపయోగించడానికి OpenAmerను పునఃప్రారంభించండి — బ్యాకెండ్ ఈ ఫీచర్కు ముందు నాటిది.',
      empty: 'సరిపోలే పెట్లు లేవు.',
      turnOff: 'ఆఫ్ చేయండి',
      turnOn: 'ఆన్ చేయండి',
      installed: 'ఇన్స్టాల్ చేయబడింది',
      generatedTag: 'రూపొందించబడింది',
      adoptFailed: 'ఆ పెట్ను దత్తత తీసుకోలేకపోయాము.',
      toggleFailed: 'పెట్ను టోగుల్ చేయలేకపోయాము.',
      noneAvailable: 'పెట్లు అందుబాటులో లేవు — ఇన్స్టాల్ చేయడానికి కింద ఒకటి ఎంచుకోండి.'
    },
    installTheme: {
      title: 'థీమ్‌ను ఇన్‌స్టాల్ చేయి…',
      pageTitle: 'థీమ్‌ను ఇన్‌స్టాల్ చేయి',
      placeholder: 'VS Code మార్కెట్‌ప్లేస్‌లో వెతకండి...',
      loading: 'మార్కెట్‌ప్లేస్‌లో వెతుకుతోంది...',
      error: 'మార్కెట్‌ప్లేస్‌ను చేరుకోలేకపోయాం.',
      empty: 'సరిపోయే థీమ్‌లు లేవు.',
      install: 'ఇన్‌స్టాల్ చేయి',
      installing: 'ఇన్‌స్టాల్ చేస్తోంది...',
      installed: 'ఇన్‌స్టాల్ చేయబడింది',
      installs: count => `${count} ఇన్‌స్టాల్‌లు`
    },
    settingsFields: 'సెట్టింగ్‌ల ఫీల్డ్‌లు',
    mcpServers: 'MCP సర్వర్‌లు',
    archivedChats: 'ఆర్కైవ్ చేసిన చాట్‌లు',
    sections: {
      maintenance: 'నిర్వహణ',
      sessions: 'సెషన్‌లు',
      system: 'వ్యవస్థ',
      usage: 'వినియోగం'
    },
    sectionDescriptions: {
      maintenance: 'డయాగ్నస్టిక్స్, బ్యాకప్లు, క్యూరేటర్ మరియు మెమరీ డేటా',
      sessions: 'సెషన్లను వెతకండి మరియు నిర్వహించండి',
      system: 'స్థితి, లాగ్లు మరియు వ్యవస్థ చర్యలు',
      usage: 'కాలక్రమేణా టోకెన్, ఖర్చు మరియు నైపుణ్య కార్యకలాపం'
    },
    nav: {
      newChat: {
        title: 'కొత్త సెషన్',
        detail: 'కొత్త సెషన్ ప్రారంభించండి'
      },
      settings: {
        title: 'సెట్టింగ్లు',
        detail: 'OpenAmer డెస్క్టాప్ను కాన్ఫిగర్ చేయండి'
      },
      skills: {
        title: 'సామర్థ్యాలు',
        detail: 'నైపుణ్యాలు, సాధనాలు మరియు MCP సర్వర్లు'
      },
      messaging: {
        title: 'మెసేజింగ్',
        detail: 'Telegram, Slack, Discord మరియు మరిన్నింటిని సెటప్ చేయండి'
      },
      artifacts: {
        title: 'ఆర్టిఫాక్ట్లు',
        detail: 'రూపొందించిన అవుట్పుట్లను బ్రౌజ్ చేయండి'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'సెషన్ల ప్యానెల్',
        detail: 'సెషన్లను వెతకండి, పిన్ చేయండి మరియు నిర్వహించండి'
      },
      system: {
        title: 'వ్యవస్థ ప్యానెల్',
        detail: 'గేట్వే స్థితి, లాగ్లు, రీస్టార్ట్/అప్డేట్'
      },
      usage: {
        title: 'వినియోగ ప్యానెల్',
        detail: 'టోకెన్, ఖర్చు మరియు నైపుణ్య కార్యకలాపం'
      }
    },
    providerNavigate: 'నావిగేట్',
    providerSessions: 'సెషన్లు',
    refresh: 'రిఫ్రెష్',
    refreshing: 'రిఫ్రెష్ అవుతోంది...',
    noResults: 'సరిపోలే ఫలితాలు కనుగొనబడలేదు.',
    pinSession: 'సెషన్ పిన్ చేయండి',
    unpinSession: 'సెషన్ అన్పిన్ చేయండి',
    exportSession: 'సెషన్ ఎక్స్పోర్ట్ చేయండి',
    deleteSession: 'సెషన్ తొలగించండి',
    noSessions: 'ఇంకా సెషన్లు లేవు.',
    gatewayRunning: 'మెసేజింగ్ గేట్వే నడుస్తోంది',
    gatewayStopped: 'మెసేజింగ్ గేట్వే ఆగిపోయింది',
    restartGateway: 'గేట్వేని పునఃప్రారంభించండి',
    gatewayRestartFailed: 'గేట్వే పునఃప్రారంభం విఫలమైంది.',
    updateOpenAmer: 'OpenAmer నవీకరించండి',
    actionRunning: 'నడుస్తోంది',
    actionDone: 'పూర్తయింది',
    actionFailed: 'విఫలమైంది',
    actionStartedWaiting: 'చర్య ప్రారంభమైంది, స్థితి కోసం వేచి ఉంది...',
    loadingStatus: 'స్థితి లోడ్ అవుతోంది...',
    recentLogs: 'ఇటీవలి లాగ్‌లు',
    noLogs: 'ఇంకా లాగ్‌లు లోడ్ చేయలేదు.',
    statSessions: 'సెషన్‌లు',
    statApiCalls: 'API కాల్స్',
    statTokens: 'టోకెన్‌లు ఇన్/అవుట్',
    statCost: 'అంచనా వ్యయం',
    loadingUsage: 'వినియోగం లోడ్ అవుతోంది...',
    retry: 'మళ్లీ ప్రయత్నించండి',
    dailyTokens: 'రోజువారీ టోకెన్‌లు',
    input: 'ఇన్‌పుట్',
    output: 'అవుట్‌పుట్',
    noDailyActivity: 'రోజువారీ కార్యకలాపం లేదు.',
    topModels: 'అగ్ర మోడల్‌లు',
    noModelUsage: 'ఇంకా మోడల్ వినియోగం లేదు.',
    topSkills: 'అగ్ర నైపుణ్యాలు',
    noSkillActivity: 'ఇంకా నైపుణ్య కార్యకలాపం లేదు.',
    logFile: 'లాగ్ ఫైల్',
    logLevel: 'స్థాయి',
    logSearchPlaceholder: 'లాగ్ లైన్లను ఫిల్టర్ చేయి...',
    maintenance: {
      runOps: 'డయాగ్నస్టిక్స్',
      doctor: 'డాక్టర్ అమలు చేయి',
      doctorDesc: 'ఇన్‌స్టాల్, కాన్ఫిగ్, ప్రొవైడర్ల ఆరోగ్య తనిఖీ',
      securityAudit: 'భద్రతా ఆడిట్',
      securityAuditDesc: 'ప్రమాదకర సెట్టింగ్‌ల కోసం కాన్ఫిగ్, స్కిల్స్‌ను స్కాన్ చేయి',
      backup: 'బ్యాకప్ సృష్టించు',
      backupDesc: 'కాన్ఫిగ్, మెమరీలు, స్కిల్స్, సెషన్లను జిప్ చేయి',
      debugShare: 'డీబగ్ షేర్',
      debugShareDesc: 'రిడాక్ట్ చేసిన నివేదిక + లాగ్‌లను అప్‌లోడ్ చేయి, షేర్ లింక్‌లు పొందు (6గం‌లో ఆటో-డిలీట్)',
      debugShareRunning: 'డీబగ్ నివేదిక అప్‌లోడ్ అవుతోంది...',
      debugShareLinks: 'షేర్ లింక్‌లు',
      debugShareFailed: 'డీబగ్ షేర్ విఫలమైంది',
      copyLink: 'లింక్ కాపీ చేయి',
      linkCopied: 'లింక్ కాపీ అయింది',
      curator: 'స్కిల్ క్యూరేటర్',
      curatorDesc: 'పాతబడిన ఏజెంట్-సృష్టిత స్కిల్స్‌ను ఆర్కైవ్ చేసే బ్యాక్‌గ్రౌండ్ సమీక్ష',
      curatorPaused: 'పాజ్ చేయబడింది',
      curatorActive: 'యాక్టివ్',
      curatorDisabled: 'నిష్క్రియం',
      curatorNeverRan: 'ఎప్పుడూ అమలు చేయలేదు',
      pause: 'పాజ్ చేయి',
      resume: 'కొనసాగించు',
      runNow: 'ఇప్పుడు అమలు చేయి',
      memoryData: 'మెమరీ డేటా',
      memoryDataDesc: 'ప్రతి సెషన్‌లోకి ఇంజెక్ట్ చేయబడే అంతర్నిర్మిత మెమరీ ఫైల్‌లు',
      builtinMemory: 'అంతర్నిర్మిత',
      memoryFile: 'ఏజెంట్ మెమరీ (MEMORY.md)',
      userFile: 'వినియోగదారు ప్రొఫైల్ (USER.md)',
      empty: 'ఖాళీ',
      resetMemory: 'మెమరీని రీసెట్ చేయి',
      resetUser: 'ప్రొఫైల్‌ను రీసెట్ చేయి',
      resetAll: 'రెండింటినీ రీసెట్ చేయి',
      resetFailed: 'మెమరీ రీసెట్ విఫలమైంది',
      running: 'అమలవుతోంది...',
      viewLog: 'చర్యల లాగ్',
      curatorLastRun: when => `చివరిగా రన్ చేసిన సమయం ${when}`,
      memoryProvider: name => `యాక్టివ్ ప్రొవైడర్: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} తొలగించాలా? దీనిని తిరిగి చేయలేము.`,
      resetDone: files => `${files} తొలగించబడింది.`,
      actionStarted: name => `${name} ప్రారంభమైంది — లాగ్‌ను అనుసరిస్తోంది...`,
      actionFailed: name => `${name} ప్రారంభం కాలేదు`
    },
    startInBranch: branch => `${branch}లో కొత్త సంభాషణ`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · యాక్టివ్ సెషన్లు ${count}`,
    days: count => `${count}రో`,
    actualCost: cost => `వాస్తవ ${cost}`,
    noUsage: period => `గత ${period} రోజులలో ఎటువంటి వినియోగం లేదు.`,
    actions: count => `${count} చర్యలు`
  },
  messaging: {
    search: 'మెసేజింగ్‌ను వెతకండి...',
    loading: 'మెసేజింగ్ ప్లాట్‌ఫారమ్‌లు లోడ్ అవుతున్నాయి...',
    loadFailed: 'మెసేజింగ్ ప్లాట్‌ఫారమ్‌లు లోడ్ చేయడంలో విఫలమయ్యాయి',
    states: {
      connected: 'కనెక్ట్ అయింది',
      connecting: 'కనెక్ట్ అవుతోంది',
      disabled: 'నిలిపివేయబడింది',
      fatal: 'లోపం',
      gateway_stopped: 'మెసేజింగ్ గేట్‌వే ఆగిపోయింది',
      not_configured: 'సెటప్ అవసరం',
      pending_restart: 'రీస్టార్ట్ అవసరం',
      retrying: 'మళ్లీ ప్రయత్నిస్తోంది',
      startup_failed: 'ప్రారంభం విఫలమైంది'
    },
    unknown: 'తెలియదు',
    hintPendingRestart: 'ఈ మార్పును వర్తించేందుకు స్టేటస్ బార్ నుండి గేట్‌వేను రీస్టార్ట్ చేయండి.',
    hintGatewayStopped: 'కనెక్ట్ అవ్వడానికి స్టేటస్ బార్ నుండి గేట్‌వేను ప్రారంభించండి.',
    credentialsSet: 'ఆధారాలు సెట్ చేయబడ్డాయి',
    needsSetup: 'సెటప్ అవసరం',
    gatewayStopped: 'మెసేజింగ్ గేట్‌వే ఆగిపోయింది',
    getCredentials: 'మీ ఆధారాలను పొందండి',
    openSetupGuide: 'సెటప్ గైడ్ తెరవండి',
    required: 'అవసరం',
    recommended: 'సిఫార్సు చేయబడింది',
    noTokenNeeded:
      'ఈ ప్లాట్‌ఫారమ్‌కు ఇక్కడ టోకెన్ అవసరం లేదు. పైన ఉన్న సెటప్ గైడ్‌ను ఉపయోగించి, దిగువన దాన్ని ప్రారంభించండి.',
    enabled: 'ప్రారంభించబడింది',
    disabled: 'నిలిపివేయబడింది',
    unsavedChanges: 'సేవ్ చేయని మార్పులు',
    saving: 'సేవ్ చేస్తోంది...',
    saveChanges: 'మార్పులను సేవ్ చేయండి',
    saved: 'సేవ్ చేయబడింది',
    replaceValue: 'ప్రస్తుత విలువను భర్తీ చేయండి',
    openDocs: 'డాక్స్ తెరవండి',
    restartToApply: 'ఈ మార్పు గేట్‌వే రీస్టార్ట్ తర్వాత అమలులోకి వస్తుంది.',
    restartToReconnect: 'కొత్త ఆధారాలు గేట్‌వే రీస్టార్ట్ తర్వాత అమలులోకి వస్తాయి.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'బాట్ టోకెన్',
        help: '@BotFatherతో బాట్‌ను సృష్టించి, అది ఇచ్చే టోకెన్‌ను పేస్ట్ చేయండి.',
        placeholder: 'Telegram బాట్ టోకెన్‌ను పేస్ట్ చేయండి'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'అనుమతించిన Telegram వినియోగదారు IDలు',
        help: 'సిఫార్సు చేయబడింది. @userinfobot నుండి కామాతో వేరు చేసిన సంఖ్యా IDలు. ఇది లేకుంటే ఎవరైనా మీ బాట్‌కు DM చేయవచ్చు.'
      },
      TELEGRAM_PROXY: {
        label: 'ప్రాక్సీ URL',
        help: 'Telegram బ్లాక్ చేయబడిన నెట్‌వర్క్‌లలో మాత్రమే అవసరం.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'బాట్ టోకెన్',
        help: 'Discord Developer Portalలో అప్లికేషన్‌ను సృష్టించి, బాట్‌ను జోడించి, దాని టోకెన్‌ను పేస్ట్ చేయండి.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'అనుమతించిన Discord వినియోగదారు IDలు',
        help: 'సిఫార్సు చేయబడింది. కామాతో వేరు చేసిన Discord వినియోగదారు IDలు.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ప్రతిస్పందన శైలి',
        help: 'మొదటి, అన్నీ, లేదా ఆఫ్.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'అందరు Discord వినియోగదారులను అనుమతించండి',
        help: 'అభివృద్ధి మాత్రమే. true అయినప్పుడు, ఎవరైనా అనుమతిజాబితా లేకుండా బాట్కు DM చేయవచ్చు.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'హోమ్ ఛానెల్ ID',
        help: 'బాట్ ముందస్తు సందేశాలు (cron అవుట్పుట్, రిమైండర్లు) పంపే ఛానెల్.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'హోమ్ ఛానెల్ పేరు',
        help: 'లాగ్లు మరియు స్థితి అవుట్పుట్లో హోమ్ ఛానెల్ కోసం ప్రదర్శన పేరు.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'అందరు iMessage వినియోగదారులను అనుమతించండి',
        help: 'true అయినప్పుడు, BlueBubbles అనుమతిజాబితాను దాటవేయండి.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'అందరు Mattermost వినియోగదారులను అనుమతించండి'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'హోమ్ ఛానెల్'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'అందరు QQ వినియోగదారులను అనుమతించండి'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ హోమ్ ఛానెల్',
        help: 'cron డెలివరీ కోసం డిఫాల్ట్ ఛానెల్ లేదా గ్రూప్.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ హోమ్ ఛానెల్ పేరు'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack బాట్ టోకెన్',
        help: 'మీ Slack యాప్ను ఇన్స్టాల్ చేసిన తర్వాత OAuth & Permissions నుండి బాట్ టోకెన్ను ఉపయోగించండి.',
        placeholder: 'Slack బాట్ టోకెన్ను పేస్ట్ చేయండి'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack యాప్ టోకెన్',
        help: 'Socket Mode కోసం అవసరమైన యాప్-స్థాయి టోకెన్‌ను ఉపయోగించండి.',
        placeholder: 'Slack యాప్ టోకెన్‌ను పేస్ట్ చేయండి'
      },
      SLACK_ALLOWED_USERS: {
        label: 'అనుమతించిన Slack వినియోగదారు IDలు',
        help: 'సిఫార్సు చేయబడింది. కామాతో వేరు చేసిన Slack వినియోగదారు IDలు.'
      },
      MATTERMOST_URL: {
        label: 'సర్వర్ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'బాట్ టోకెన్'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'అనుమతించిన వినియోగదారు IDలు',
        help: 'సిఫార్సు చేయబడింది. కామాతో వేరు చేసిన Mattermost వినియోగదారు IDలు.'
      },
      MATRIX_HOMESERVER: {
        label: 'హోమ్‌సర్వర్ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'యాక్సెస్ టోకెన్'
      },
      MATRIX_USER_ID: {
        label: 'బాట్ వినియోగదారు ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'అనుమతించిన Matrix వినియోగదారు IDలు',
        help: 'సిఫార్సు చేయబడింది. @user:server ఫార్మాట్‌లో కామాతో వేరు చేసిన వినియోగదారు IDలు.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal బ్రిడ్జ్ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'నడుస్తున్న signal-cli REST బ్రిడ్జ్ యొక్క URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ఫోన్ నంబర్',
        help: 'మీ signal-cli బ్రిడ్జ్‌తో నమోదు చేసిన నంబర్.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'అనుమతించిన Signal వినియోగదారులు',
        help: 'సిఫార్సు చేయబడింది. కామాతో వేరు చేసిన Signal ఐడెంటిఫైయర్లు.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp బ్రిడ్జ్‌ను ప్రారంభించండి',
        help: 'క్రింది టోగుల్ ద్వారా స్వయంచాలకంగా సెట్ అవుతుంది. మీకు అవసరమని తెలిస్తే తప్ప మార్చవద్దు.'
      },
      WHATSAPP_MODE: {
        label: 'బ్రిడ్జ్ మోడ్'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'అనుమతించిన WhatsApp వినియోగదారులు',
        help: 'సిఫార్సు చేయబడింది. కామాతో వేరు చేసిన ఫోన్ నంబర్లు లేదా WhatsApp IDలు.'
      }
    },
    advanced: count => `అడ్వాన్స్‌డ్ (${count})`,
    clearField: key => `${key} క్లియర్ చేయండి`,
    enableAria: name => `${name} ఎనేబుల్ చేయండి`,
    disableAria: name => `${name} డిసేబుల్ చేయండి`,
    platformEnabled: name => `${name} ప్రారంభించబడింది`,
    platformDisabled: name => `${name} నిలిపివేయబడింది`,
    setupSaved: name => `${name} అమరిక సేవ్ చేయబడింది`,
    keyCleared: key => `${key} తొలగించబడింది`,
    setupUpdated: name => `${name} అమరిక నవీకరించబడింది.`,
    failedUpdate: name => `${name} అప్‌డేట్ చేయడం విఫలమైంది`,
    failedSave: name => `${name} సేవ్ చేయడం విఫలమైంది`,
    failedClear: key => `${key} క్లియర్ చేయడం విఫలమైంది`,
    platformIntro: {}
  },
  webhooks: {
    search: 'వెబ్‌హుక్‌లను వెతకండి...',
    loading: 'వెబ్‌హుక్‌లు లోడ్ అవుతున్నాయి...',
    loadFailed: 'వెబ్‌హుక్‌లు లోడ్ కాలేదు',
    hint: 'రిసీవర్ నడుస్తున్నప్పుడు సబ్‌స్క్రిప్షన్ మార్పులు హాట్-రీలోడ్ అవుతాయి. నిలిపివేసిన సబ్‌స్క్రిప్షన్లు వచ్చే ఈవెంట్‌లను తిరస్కరిస్తాయి.',
    empty: 'ఇంకా వెబ్‌హుక్ సబ్‌స్క్రిప్షన్‌లు లేవు.',
    disabledTitle: 'వెబ్‌హుక్ రిసీవర్ నిలిపివేయబడింది',
    disabledBody:
      'వెబ్‌హుక్‌లు వాటి స్వంత గేట్‌వే ప్లాట్‌ఫారమ్. వచ్చే HTTP ఈవెంట్‌లను స్వీకరించడానికి వాటిని ఇక్కడ ప్రారంభించండి; సబ్‌స్క్రిప్షన్ Telegram, Discord, Slack లేదా మరో ఛానెల్‌కు పంపినప్పుడు మాత్రమే చాట్ ఛానెల్స్ అవసరం.',
    enable: 'వెబ్‌హుక్‌లను ప్రారంభించండి',
    enabling: 'ప్రారంభిస్తోంది...',
    enableRow: 'ప్రారంభించండి',
    disableRow: 'నిలిపివేయండి',
    delete: 'తొలగించండి',
    deleting: 'తొలగిస్తోంది...',
    deleted: 'వెబ్హుక్ తొలగించబడింది',
    deleteTitle: 'వెబ్హుక్ను తొలగించండి',
    deleteDescPrefix: 'ఇది శాశ్వతంగా తొలగిస్తుంది',
    deleteDescSuffix: '. దీన్ని తిరిగి చేయలేరు.',
    newSubscription: 'కొత్త సబ్స్క్రిప్షన్',
    restarting: 'గేట్వే రీస్టార్ట్ అవుతోంది...',
    restartNeeded: 'వెబ్హుక్లు ప్రారంభమైనాయి, కానీ రిసీవర్ ఆన్లైన్ కావడానికి ముందు గేట్వేను ఇంకా రీస్టార్ట్ చేయాలి.',
    restartGateway: 'గేట్వేను రీస్టార్ట్ చేయండి',
    restartingGateway: 'రీస్టార్ట్ అవుతోంది...',
    enabledRestarting: 'వెబ్హుక్లు ప్రారంభమైనాయి; గేట్వే రీస్టార్ట్ అవుతోంది...',
    all: '(అన్నీ)',
    deliverOnly: 'డెలివరీ మాత్రమే',
    createdTitle: 'సబ్స్క్రిప్షన్ సృష్టించబడింది',
    createdSecretHint: 'సీక్రెట్ను ఇప్పుడే కాపీ చేయండి — ఇది ఒకసారి మాత్రమే చూపబడుతుంది.',
    webhookUrl: 'వెబ్హుక్ URL',
    secretOnce: 'సీక్రెట్ (ఒకసారి చూపబడుతుంది)',
    done: 'పూర్తయింది',
    fieldName: 'పేరు',
    fieldNamePlaceholder: 'ఉదా. github-push',
    fieldDescription: 'వివరణ',
    fieldDescriptionPlaceholder: 'ఈ వెబ్‌హుక్ ఏమి చేస్తుంది (ఐచ్ఛికం)',
    fieldEvents: 'ఈవెంట్‌లు',
    fieldEventsPlaceholder: 'కామాతో వేరు చేయండి, అన్నింటికీ ఖాళీగా ఉంచండి',
    fieldSkills: 'నైపుణ్యాలు',
    fieldSkillsPlaceholder: 'కామాతో వేరు చేసిన నైపుణ్యాల పేర్లు (ఐచ్ఛికం)',
    fieldDeliver: 'డెలివరీ గమ్యం',
    fieldDeliverOnly: 'పేలోడ్ మాత్రమే పంపండి',
    fieldPrompt: 'ప్రాంప్ట్',
    fieldPromptPlaceholder: 'ఈ వెబ్‌హుక్ ట్రిగ్గర్ అయినప్పుడు ఏజెంట్ కోసం సూచనలు (ఐచ్ఛికం)',
    nameRequired: 'పేరు అవసరం',
    create: 'సృష్టించండి',
    creating: 'సృష్టిస్తోంది...',
    created: 'సృష్టించబడింది',
    copy: 'కాపీ చేయండి',
    deliverOptions: {
      log: 'లాగ్',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ఇమెయిల్',
      github_comment: 'GitHub వ్యాఖ్య'
    },
    subscriptions: (count: number) => `సబ్‌స్క్రిప్షన్లు (${count})`,
    enabled: (name: string) => `ప్రారంభించబడింది: "${name}"`,
    disabled: (name: string) => `నిలిపివేయబడింది: "${name}"`,
    deleteFailed: (name: string) => `"${name}" తొలగించడం విఫలమైంది`,
    toggleFailed: (name: string) => `"${name}" అప్‌డేట్ చేయడం విఫలమైంది`,
    restartFailed: (detail: string) => `గేట్‌వే రీస్టార్ట్ విఫలమైంది${detail}`,
    createFailed: (detail: string) => `సృష్టించడం విఫలమైంది: ${detail}`
  },
  profiles: {
    renameMenu: 'పేరు మార్చు…',
    editSoul: 'SOUL.md సవరించు…',
    copySetup: 'సెటప్‌ను కాపీ చేయి',
    copying: 'కాపీ చేస్తోంది...',
    modelLabel: 'మోడల్',
    skillsLabel: 'నైపుణ్యాలు',
    notSet: 'సెట్ చేయలేదు',
    soulDesc: 'ఈ ప్రొఫైల్‌లో చేర్చిన సిస్టమ్ ప్రాంప్ట్ మరియు పర్సోనా సూచనలు.',
    soulOptional: 'ఐచ్ఛికం',
    soulPlaceholderCloned: 'క్లోన్ చేయబడింది',
    soulPlaceholderEmpty: 'ఖాళీ',
    unsavedChanges: 'సేవ్ చేయని మార్పులు',
    loadingSoul: 'SOUL.md లోడ్ అవుతోంది...',
    emptySoul: 'ఖాళీ SOUL.md — పర్సోనా రాయడం ప్రారంభించండి...',
    saving: 'సేవ్ అవుతోంది...',
    saveSoul: 'SOUL.md సేవ్ చేయి',
    deleteTitle: 'ప్రొఫైల్ తొలగించాలా?',
    deleteDescPrefix: 'ఇది తొలగిస్తుంది',
    deleteDescMid: 'మరియు దాని',
    deleteDescSuffix: 'డైరెక్టరీని తీసివేస్తుంది. దీన్ని రద్దు చేయలేరు.',
    close: 'ప్రొఫైల్లను మూసివేయి',
    nameHint: 'చిన్న అక్షరాలు, అంకెలు, హైఫన్లు, అండర్‌స్కోర్లు. అక్షరం లేదా అంకెతో ప్రారంభించాలి.',
    title: 'ప్రొఫైల్లు',
    search: 'ప్రొఫైల్లను వెతకండి...',
    loading: 'ప్రొఫైల్లు లోడ్ అవుతున్నాయి...',
    newProfile: 'కొత్త ప్రొఫైల్',
    allProfiles: 'అన్ని ప్రొఫైల్లు',
    showAllProfiles: 'అన్ని ప్రొఫైల్లను చూపించు',
    manageProfiles: 'ప్రొఫైల్లను నిర్వహించు…',
    color: 'రంగు…',
    autoColor: 'ఆటో',
    noProfiles: 'ఇంకా ప్రొఫైల్లు లేవు.',
    selectPrompt: 'దాని వివరాలను చూడటానికి ప్రొఫైల్‌ను ఎంచుకోండి.',
    refresh: 'ప్రొఫైల్లను రిఫ్రెష్ చేయి',
    refreshing: 'ప్రొఫైల్లు రిఫ్రెష్ అవుతున్నాయి',
    default: 'డిఫాల్ట్',
    env: 'ఎన్వ్',
    defaultBadge: 'డిఫాల్ట్',
    rename: 'పేరు మార్చు',
    deleting: 'తొలగిస్తోంది...',
    createDesc: 'ప్రొఫైల్లు స్వతంత్ర OpenAmer పరిసరాలు: వేర్వేరు కాన్ఫిగ్, నైపుణ్యాలు, మరియు SOUL.md.',
    nameLabel: 'పేరు',
    cloneFrom: 'నుండి క్లోన్ చేయి',
    cloneFromNone: 'ఏదీ కాదు (ఖాళీ)',
    cloneFromDesc: 'ఎంచుకున్న మూల ప్రొఫైల్ నుండి కాన్ఫిగ్, నైపుణ్యాలు, మరియు SOUL.md ను కాపీ చేస్తుంది.',
    cloneFromDefault: 'డిఫాల్ట్ నుండి క్లోన్ చేయి',
    cloneFromDefaultDesc: 'మీ డిఫాల్ట్ ప్రొఫైల్ నుండి కాన్ఫిగ్, నైపుణ్యాలు, మరియు SOUL.md ను కాపీ చేయండి.',
    nameRequired: 'పేరు అవసరం.',
    creating: 'సృష్టిస్తోంది...',
    createAction: 'ప్రొఫైల్ సృష్టించు',
    renameTitle: 'ప్రొఫైల్ పేరు మార్చు',
    renameDescPrefix: 'పేరు మార్చడం ప్రొఫైల్ డైరెక్టరీని మరియు ఏదైనా ర్యాపర్ స్క్రిప్ట్లను అప్డేట్ చేస్తుంది',
    renameDescSuffix: '.',
    newNameLabel: 'కొత్త పేరు',
    renaming: 'పేరు మారుస్తోంది...',
    created: 'ప్రొఫైల్ సృష్టించబడింది',
    renamed: 'ప్రొఫైల్ పేరు మార్చబడింది',
    deleted: 'ప్రొఫైల్ తొలగించబడింది',
    setupCopied: 'సెటప్ కమాండ్ కాపీ చేయబడింది',
    soulSaved: 'SOUL.md సేవ్ చేయబడింది',
    failedLoad: 'ప్రొఫైల్లను లోడ్ చేయడం విఫలమైంది',
    failedDelete: 'ప్రొఫైల్ను తొలగించడం విఫలమైంది',
    failedCopy: 'సెటప్ కమాండ్ను కాపీ చేయడం విఫలమైంది',
    failedLoadSoul: 'SOUL.md లోడ్ చేయడం విఫలమైంది',
    failedSaveSoul: 'SOUL.md సేవ్ చేయడం విఫలమైంది',
    failedCreate: 'ప్రొఫైల్ను సృష్టించడం విఫలమైంది',
    failedRename: 'ప్రొఫైల్ పేరును మార్చడం విఫలమైంది',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}కి మారండి`,
    actionsFor: name => `${name} కోసం చర్యలు`,
    colorFor: name => `${name} కోసం రంగు`,
    setColor: color => `రంగును ${color}గా సెట్ చేయండి`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ఈ ప్రొఫైల్ కోసం సిస్టమ్ ప్రాంప్ట్ / పర్సోనా.
${mode} డిఫాల్ట్‌ను ఉంచడానికి ఖాళీగా వదిలేయండి.`,
    invalidName: hint => `చెల్లని పేరు. ${hint}`
  },
  cron: {
    close: 'cron మూసివేయి',
    title: 'షెడ్యూల్ చేసిన పనులు',
    search: 'cron పనులను వెతకండి...',
    loading: 'cron పనులు లోడ్ అవుతున్నాయి...',
    states: {
      enabled: 'ఎనేబుల్ చేయబడింది',
      scheduled: 'షెడ్యూల్ చేయబడింది',
      running: 'నడుస్తోంది',
      paused: 'నిలిపివేయబడింది',
      disabled: 'నిష్క్రియం',
      error: 'లోపం',
      completed: 'పూర్తయింది'
    },
    deliveryLabels: {
      local: 'ఈ డెస్క్టాప్',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ఇమెయిల్'
    },
    scheduleLabels: {
      daily: 'రోజువారీ',
      weekdays: 'వారపు రోజులు',
      weekly: 'వారానికి',
      monthly: 'నెలవారీ',
      hourly: 'గంటకు',
      'every-15-minutes': 'ప్రతి 15 నిమిషాలకు',
      custom: 'అనుకూల'
    },
    scheduleHints: {
      daily: 'రోజూ ఉదయం 9:00కి',
      weekdays: 'సోమవారం నుండి శుక్రవారం వరకు ఉదయం 9:00కి',
      weekly: 'ప్రతి సోమవారం ఉదయం 9:00కి',
      monthly: 'ప్రతి నెల మొదటి రోజు ఉదయం 9:00కి',
      hourly: 'ప్రతి గంట ప్రారంభంలో',
      'every-15-minutes': 'ప్రతి 15 నిమిషాలకు',
      custom: 'Cron సింటాక్స్ లేదా సహజ భాష'
    },
    days: {
      '0': 'ఆదివారం',
      '1': 'సోమవారం',
      '2': 'మంగళవారం',
      '3': 'బుధవారం',
      '4': 'గురువారం',
      '5': 'శుక్రవారం',
      '6': 'శనివారం',
      '7': 'ఆదివారం'
    },
    topOfHour: 'ప్రతి గంట ప్రారంభంలో',
    newCron: 'కొత్త క్రాన్',
    emptyDescNew:
      'క్రాన్ ఎక్స్‌ప్రెషన్‌పై ప్రాంప్ట్‌ను షెడ్యూల్ చేయండి. OpenAmer దాన్ని రన్ చేసి, మీరు ఎంచుకున్న గమ్యానికి ఫలితాలను పంపుతుంది.',
    emptyDescSearch: 'విస్తృత శోధన ప్రశ్నను ప్రయత్నించండి.',
    emptyTitleNew: 'ఇంకా షెడ్యూల్ చేసిన జాబ్‌లు లేవు',
    emptyTitleSearch: 'సరిపోలికలు లేవు',
    last: 'చివరి:',
    next: 'తదుపరి:',
    noRuns: 'ఇంకా రన్‌లు లేవు',
    manage: 'నిర్వహించండి',
    showRuns: 'రన్‌లను చూపండి',
    hideRuns: 'రన్‌లను దాచండి',
    runHistory: 'రన్ చరిత్ర',
    actionsTitle: 'క్రాన్ జాబ్ చర్యలు',
    resume: 'క్రాన్ కొనసాగించు',
    pause: 'క్రాన్ నిలిపివేయి',
    resumeTitle: 'కొనసాగించు',
    pauseTitle: 'నిలిపివేయి',
    triggerNow: 'ఇప్పుడే ప్రేరేపించు',
    edit: 'క్రాన్ సవరించు',
    deleteTitle: 'క్రాన్ జాబ్ తొలగించాలా?',
    deleteDescPrefix: 'ఇది తొలగిస్తుంది',
    deleteDescSuffix: 'శాశ్వతంగా. ఇది వెంటనే ప్రేరేపించడం ఆగిపోతుంది.',
    deleting: 'తొలగిస్తోంది...',
    resumed: 'క్రాన్ కొనసాగించబడింది',
    paused: 'క్రాన్ నిలిపివేయబడింది',
    triggered: 'క్రాన్ ప్రేరేపించబడింది',
    deleted: 'క్రాన్ తొలగించబడింది',
    created: 'క్రాన్ సృష్టించబడింది',
    updated: 'క్రాన్ నవీకరించబడింది',
    failedLoad: 'క్రాన్ జాబ్‌లను లోడ్ చేయడం విఫలమైంది',
    failedUpdate: 'క్రాన్ జాబ్‌ను నవీకరించడం విఫలమైంది',
    failedTrigger: 'క్రాన్ జాబ్‌ను ప్రేరేపించడం విఫలమైంది',
    failedDelete: 'క్రాన్ జాబ్‌ను తొలగించడం విఫలమైంది',
    failedSave: 'క్రాన్ జాబ్ను సేవ్ చేయడం విఫలమైంది',
    editTitle: 'క్రాన్ జాబ్ను సవరించండి',
    createTitle: 'కొత్త క్రాన్ జాబ్',
    editDesc: 'షెడ్యూల్, ప్రాంప్ట్ లేదా డెలివరీ లక్ష్యాన్ని నవీకరించండి. మార్పులు తదుపరి అమలులో వర్తిస్తాయి.',
    createDesc:
      'ప్రాంప్ట్ ఆటోమేటిక్గా రన్ అయ్యేలా షెడ్యూల్ చేయండి. క్రాన్ సింటాక్స్ లేదా “ప్రతి 15 నిమిషాలకు” వంటి సహజ పదబంధాన్ని ఉపయోగించండి.',
    nameLabel: 'పేరు',
    namePlaceholder: 'ఉదయపు బ్రీఫింగ్',
    promptLabel: 'ప్రాంప్ట్',
    promptPlaceholder: 'నా చదవని Slack థ్రెడ్లను సారాంశం చేసి, టాప్ 5ని నాకు ఈమెయిల్ చేయండి...',
    frequencyLabel: 'ఫ్రీక్వెన్సీ',
    deliverLabel: 'ఇక్కడికి డెలివర్ చేయండి',
    deliverNeedsHomeChannel: 'మొదట హోమ్ ఛానెల్ను సెట్ చేయండి',
    modelLabel: 'మోడల్',
    modelDefault: 'డిఫాల్ట్ (గ్లోబల్ మోడల్)',
    customScheduleLabel: 'అనుకూల షెడ్యూల్',
    customPlaceholder: '0 9 * * * లేదా వారపు రోజుల్లో ఉదయం 9 గంటలకు',
    customHint: 'క్రాన్ వ్యక్తీకరణ, లేదా “ప్రతి గంటకు” లేదా “వారపు రోజుల్లో ఉదయం 9 గంటలకు” వంటి పదబంధాలు.',
    optional: 'ఐచ్ఛికం',
    promptRequired: 'ప్రాంప్ట్ అవసరం.',
    promptScheduleRequired: 'ప్రాంప్ట్ మరియు షెడ్యూల్ అవసరం.',
    scheduleRequired: 'షెడ్యూల్ అవసరం.',
    scriptOnlyEditHint: 'స్క్రిప్ట్-మాత్రమే జాబ్ (AI ప్రాంప్ట్ లేదు). జాబ్ id:',
    saveChanges: 'మార్పులను సేవ్ చేయండి',
    createAction: 'క్రాన్ సృష్టించండి',
    tabs: {
      jobs: 'జాబ్లు',
      blueprints: 'బ్లూప్రింట్లు'
    },
    blueprints: {
      tab: 'బ్లూప్రింట్లు',
      startFrom: 'దీని నుండి ప్రారంభించండి',
      custom: 'కస్టమ్',
      subtitle: 'సిద్ధంగా ఉన్న ఆటోమేషన్లు',
      dialogDesc: 'వివరాలను నింపి షెడ్యూల్ చేయండి.',
      scheduleIt: 'షెడ్యూల్ చేయండి',
      scheduling: 'షెడ్యూల్ చేస్తోంది...',
      scheduled: 'బ్లూప్రింట్ షెడ్యూల్ చేయబడింది',
      loading: 'బ్లూప్రింట్లు లోడ్ అవుతున్నాయి...',
      failedLoad: 'బ్లూప్రింట్లను లోడ్ చేయడం విఫలమైంది',
      emptyTitle: 'బ్లూప్రింట్లు అందుబాటులో లేవు',
      emptyDesc: 'ఈ బ్యాకెండ్‌లో ఆటోమేషన్ బ్లూప్రింట్లు అందుబాటులో లేవు.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `రోజు ${value}`,
    everyDayAt: time => `ప్రతిరోజూ ${time} సమయంలో`,
    weekdaysAt: time => `పనిదినాల్లో ${time} సమయంలో`,
    everyDayOfWeekAt: (day, time) => `ప్రతి ${day} ${time} సమయంలో`,
    monthlyOnDayAt: (dayOfMonth, time) => `నెలవారీగా ${dayOfMonth}వ తేదీన ${time} సమయంలో`,
    everyHourAt: minute => `ప్రతి గంటకు :${minute} సమయంలో`,
    actionsFor: title => `${title} కోసం చర్యలు`,
    runOk: 'సరే',
    runFailed: 'విఫలమైంది'
  },
  artifacts: {
    search: 'ఆర్టిఫ్యాక్ట్‌లను శోధించండి...',
    refresh: 'ఆర్టిఫ్యాక్ట్‌లను రిఫ్రెష్ చేయండి',
    refreshing: 'ఆర్టిఫ్యాక్ట్‌లను రిఫ్రెష్ చేస్తోంది',
    indexing: 'ఇటీవలి సెషన్ ఆర్టిఫ్యాక్ట్‌లను ఇండెక్స్ చేస్తోంది',
    tabAll: 'అన్నీ',
    tabImages: 'చిత్రాలు',
    tabFiles: 'ఫైల్‌లు',
    tabLinks: 'లింక్‌లు',
    noArtifactsTitle: 'ఆర్టిఫ్యాక్ట్‌లు కనుగొనబడలేదు',
    noArtifactsDesc: 'సెషన్‌లు ఉత్పత్తి చేసే జనరేటెడ్ చిత్రాలు మరియు ఫైల్ అవుట్‌పుట్‌లు ఇక్కడ కనిపిస్తాయి.',
    failedLoad: 'ఆర్టిఫ్యాక్ట్‌లు లోడ్ చేయడంలో విఫలమయ్యాయి',
    openFailed: 'తెరవడం విఫలమైంది',
    itemsImage: 'చిత్రాలు',
    itemsLink: 'లింక్‌లు',
    itemsFile: 'ఫైల్‌లు',
    itemsGeneric: 'అంశాలు',
    zero: '౦',
    colTitleLink: 'లింక్ శీర్షిక',
    colTitleFile: 'పేరు',
    colTitleDefault: 'శీర్షిక / పేరు',
    colLocationLink: 'URL',
    colLocationFile: 'మార్గం',
    colLocationDefault: 'స్థానం',
    colSession: 'సెషన్',
    kindImage: 'చిత్రం',
    kindFile: 'ఫైల్',
    kindLink: 'లింక్',
    chat: 'చాట్',
    copyUrl: 'URL కాపీ చేయండి',
    copyPath: 'పాత్ కాపీ చేయండి',
    rangeOf: (start, end, total) => `${start}-${end}, మొత్తం ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} పేజీ ${page}కి వెళ్లండి`
  },
  sidebar: {
    nav: {
      'new-session': 'కొత్త సెషన్',
      skills: 'సామర్థ్యాలు',
      messaging: 'మెసేజింగ్',
      artifacts: 'ఆర్టిఫాక్ట్లు'
    },
    searchAria: 'సెషన్లను వెతకండి',
    searchPlaceholder: 'సెషన్లను వెతకండి…',
    clearSearch: 'శోధనను క్లియర్ చేయండి',
    results: 'ఫలితాలు',
    pinned: 'పిన్ చేసినవి',
    sessions: 'సెషన్లు',
    cronJobs: 'క్రాన్ జాబ్లు',
    groupAriaGrouped: 'సెషన్లను ఒకే జాబితాగా చూపండి',
    groupAriaUngrouped: 'సెషన్లను వర్క్స్పేస్ ద్వారా గ్రూప్ చేయండి',
    showProjects: 'ప్రాజెక్ట్లను చూపించు',
    showSessions: 'సెషన్లను చూపించు',
    groupTitleGrouped: 'సెషన్లను అన్‌గ్రూప్ చేయండి',
    groupTitleUngrouped: 'వర్క్స్పేస్ ద్వారా గ్రూప్ చేయండి',
    allPinned: 'ఇక్కడ ఉన్నవన్నీ పిన్ చేయబడ్డాయి. ఇటీవలి వాటిలో చూపించడానికి చాట్‌ను అన్‌పిన్ చేయండి.',
    shiftClickHint: 'పిన్ చేయడానికి చాట్‌పై Shift-క్లిక్ చేయండి',
    noWorkspace: 'వర్క్స్పేస్ లేదు',
    noProject: 'ప్రాజెక్ట్ లేదు',
    projectEmpty: 'ఇంకా సెషన్లు లేవు',
    noSessions: 'ఇంకా సెషన్లు లేవు',
    projects: {
      sectionLabel: 'ప్రాజెక్ట్లు',
      newButton: 'కొత్త ప్రాజెక్ట్',
      createTitle: 'కొత్త ప్రాజెక్ట్',
      createDesc: 'వర్క్స్పేస్‌కు పేరు పెట్టి, ఒకటి లేదా అంతకంటే ఎక్కువ ఫోల్డర్లను జోడించండి.',
      renameTitle: 'ప్రాజెక్ట్ పేరు మార్చండి',
      addFolderTitle: 'ఫోల్డర్ జోడించండి',
      namePlaceholder: 'ఉదా. Skunkworks',
      foldersLabel: 'ఫోల్డర్లు',
      ideaLabel: 'ఆలోచన',
      ideaPlaceholder: 'ఈ ప్రాజెక్ట్ ఏమిటి? (IDEA.mdకు సేవ్ అవుతుంది)',
      ideaGenerate: 'ఐడియా సృష్టించండి',
      ideaGenerating: 'సృష్టిస్తోంది…',
      ideaShuffle: 'టెంప్లేట్లను షఫుల్ చేయండి',
      noFolders: 'ఇంకా ఫోల్డర్లు జోడించబడలేదు.',
      addFolder: 'ఫోల్డర్ జోడించండి',
      primaryBadge: 'ప్రాథమిక',
      removeFolder: 'తొలగించండి',
      create: 'సృష్టించండి',
      menu: 'ప్రాజెక్ట్ చర్యలు',
      menuRename: 'పేరు మార్చండి',
      menuAppearance: 'రూపం',
      noColor: 'రంగు లేదు',
      menuAddFolder: 'ఫోల్డర్ జోడించండి',
      menuSetActive: 'సక్రియంగా సెట్ చేయండి',
      menuDelete: 'తొలగించండి',
      reveal: 'ఫోల్డర్లో చూపించండి',
      copyPath: 'పాత్ కాపీ చేయండి',
      removeFromSidebar: 'సైడ్‌బార్ నుండి దాచండి',
      createFailed: 'ప్రాజెక్ట్‌ను సృష్టించలేకపోయాము',
      staleBackend:
        'ప్రాజెక్ట్‌లను సృష్టించడానికి OpenAmer బ్యాకెండ్‌ను నవీకరించండి — మీ బ్యాకెండ్ ఈ డెస్క్‌టాప్ యాప్ కంటే పాతది (సెట్టింగ్‌లు → నవీకరణలు → బ్యాకెండ్).',
      deleteConfirm:
        'ఇది సేవ్ చేసిన ప్రాజెక్ట్‌ను OpenAmer నుండి తీసివేస్తుంది. ఫైల్‌లు, git రిపోలు మరియు వర్క్‌ట్రీలు మారకుండా ఉంటాయి.',
      startWork: 'కొత్త వర్క్‌ట్రీ',
      newWorktreeTitle: 'కొత్త వర్క్‌ట్రీ',
      newWorktreeDesc: 'ఈ వర్క్‌ట్రీ కోసం బ్రాంచ్‌కు పేరు పెట్టండి.',
      branchPlaceholder: 'ఉదా. my-feature',
      baseBranchPlaceholder: 'బ్రాంచ్‌లను వెతకండి…',
      baseBranchNone: 'బ్రాంచ్‌లు కనుగొనబడలేదు',
      startWorkFailed: 'వర్క్‌ట్రీని సృష్టించలేకపోయాము',
      convertBranch: 'బ్రాంచ్‌ను కన్వర్ట్ చేయండి…',
      convertBranchTitle: 'బ్రాంచ్‌ను కన్వర్ట్ చేయండి',
      convertBranchDesc:
        'చెక్ అవుట్ చేసిన బ్రాంచ్‌లను తెరవండి, లేదా అందుబాటులో ఉన్న బ్రాంచ్ కోసం వర్క్‌ట్రీని సృష్టించండి.',
      convertBranchPlaceholder: 'బ్రాంచ్‌లను వెతకండి…',
      convertBranchInstead: 'ఇప్పటికే ఉన్న బ్రాంచ్‌ను కన్వర్ట్ చేయండి',
      branchOpenExisting: 'తెరవండి',
      branchSwitchHome: 'హోమ్‌కు మారండి',
      branchCreateWorktree: 'కొత్త వర్క్‌ట్రీ',
      branchesLoading: 'బ్రాంచ్‌లు లోడ్ అవుతున్నాయి…',
      noBranches: 'బ్రాంచ్‌లు కనుగొనబడలేదు',
      removeWorktree: 'వర్క్‌ట్రీని తీసివేయండి',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      removeWorktreeFailed: 'వర్క్‌ట్రీని తొలగించలేకపోయింది (కమిట్ చేయని మార్పులు?)',
      removeWorktreeConfirm:
        'దీనిని గిట్ నుండి తొలగించండి (వర్క్‌ట్రీ డైరెక్టరీని తొలగిస్తుంది; బ్రాంచ్ మిగిలిపోతుంది), లేదా సైడ్‌బార్ నుండి లీన్‌ను మాత్రమే దాచండి మరియు వర్క్‌ట్రీని డిస్క్‌లో ఉంచండి.',
      removeWorktreeDirty:
        'ఈ వర్క్‌ట్రీకి కమిట్ చేయని మార్పులు ఉన్నాయి. దానిని ఫోర్స్-రిమూవ్ చేయండి (ఆ మార్పులను విస్మరించండి), లేదా లీన్‌ను మాత్రమే దాచండి మరియు దానిని డిస్క్‌లో ఉంచండి.',
      forceRemove: 'ఫోర్స్ తొలగించు',
      enter: label => `${label} తెరవండి`,
      reorder: label => `${label} క్రమాన్ని మార్చండి`,
      toggle: label => `${label} సెషన్లను టోగుల్ చేయండి`,
      back: 'అన్ని ప్రాజెక్టులు'
    },
    row: {
      sessionRunning: 'సెషన్ నడుస్తోంది',
      needsInput: 'మీ ఇన్‌పుట్ అవసరం',
      waitingForAnswer: 'మీ సమాధానం కోసం వేచి ఉంది',
      finishedUnread: 'పూర్తయింది — చదవని',
      backgroundRunning: 'నేపథ్య పని నడుస్తోంది',
      renamed: 'పేరు మార్చబడింది',
      renameFailed: 'పేరు మార్పు విఫలమైంది',
      renameTitle: 'సెషన్ పేరు మార్చండి',
      renameDesc: 'ఈ చాట్‌కు గుర్తుండిపోయే శీర్షిక ఇవ్వండి. తొలగించడానికి ఖాళీగా వదిలేయండి.',
      untitledPlaceholder: 'శీర్షిక లేని సెషన్',
      ageNow: 'ఇప్పుడు',
      ageDay: 'రో',
      ageHour: 'గం',
      ageMin: 'నిమి',
      pin: 'అంటిపెట్టు',
      unpin: 'అన్‌పిన్',
      copyId: 'ID ను కాపీ చేయండి',
      export: 'ఎగుమతి చేయండి',
      branchFrom: 'బ్రాంచ్',
      rename: 'పేరు మార్చు',
      archive: 'ఆర్కైవ్',
      newWindow: 'కొత్త విండో',
      hideTabBar: 'ట్యాబ్ బార్ దాచు',
      openInNewTab: 'కొత్త ట్యాబ్‌లో తెరు',
      openInSplit: 'విభజనలో తెరు',
      copyIdFailed: 'సెషన్ ID ను కాపీ చేయలేకపోయింది',
      actionsFor: title => `${title} కోసం చర్యలు`,
      sessionActions: 'సెషన్ కార్యాలు',
      handoffOrigin: platform => `${platform} నుంచి అప్పగించబడింది`,
      ownedByProfile: profile => `ప్రొఫైల్: ${profile}`,
      untitledChat: id => `చాట్ ${id}`
    },
    dateDivider: {
      today: 'ఈరోజు మునుపు',
      yesterday: 'నిన్న',
      thisWeek: 'ఈ వారం మునుపు',
      lastWeek: 'గత వారం',
      thisMonth: 'ఈ నెల మునుపు'
    },
    noMatch: query => `“${query}”తో సరిపోలే సెషన్లు లేవు.`,
    newSessionIn: label => `${label}లో కొత్త సెషన్`,
    showMoreIn: (count, label) => `చూపించు ${count} మరింత ${label}`,
    loading: 'లోడించుతోంది…',
    loadMore: 'మరిన్ని లోడ్ చేయండి',
    loadCount: step => `మరో ${step} లోడ్ చేయి`
  },
  composer: {
    message: 'సందేశం',
    placeholderStarting: 'OpenAmer ప్రారంభమవుతోంది...',
    placeholderReconnecting: 'OpenAmerకు తిరిగి కనెక్ట్ అవుతోంది…',
    placeholderFollowUp: 'ఫాలో-అప్ పంపండి',
    startVoice: 'వాయిస్ సంభాషణ ప్రారంభించండి',
    queueMessage: 'సందేశాన్ని క్యూలో పెట్టండి',
    steer: 'ప్రస్తుత రన్‌ను స్టీర్ చేయండి',
    stop: 'ఆపండి',
    send: 'పంపండి',
    speaking: 'మాట్లాడుతోంది',
    transcribing: 'ట్రాన్స్క్రైబ్ అవుతోంది',
    thinking: 'ఆలోచిస్తోంది',
    muted: 'మ్యూట్ చేయబడింది',
    listening: 'వింటోంది',
    muteMic: 'మైక్రోఫోన్ మ్యూట్ చేయండి',
    unmuteMic: 'మైక్రోఫోన్ అన్‌మ్యూట్ చేయండి',
    stopListening: 'వినడం ఆపి పంపండి',
    stopShort: 'ఆపండి',
    endConversation: 'వాయిస్ సంభాషణ ముగించండి',
    endShort: 'ముగించండి',
    stopDictation: 'డిక్టేషన్ ఆపండి',
    transcribingDictation: 'డిక్టేషన్ ట్రాన్స్క్రైబ్ చేస్తోంది',
    voiceDictation: 'వాయిస్ డిక్టేషన్',
    speakReplies: 'ప్రత్యుత్తరాలను బిగ్గరగా చదవండి',
    stopSpeakingReplies: 'ప్రత్యుత్తరాలను బిగ్గరగా చదవడం ఆపండి',
    lookupLoading: 'వెతుకుతోంది…',
    lookupNoMatches: 'సరిపోలికలు లేవు.',
    lookupTry: 'ప్రయత్నించండి',
    lookupOr: 'లేదా',
    commonCommands: 'సాధారణ ఆదేశాలు',
    hotkeys: 'హాట్కీలు',
    helpFooter: 'పూర్తి ప్యానెల్ను తెరుస్తుంది · backspace మూసివేస్తుంది',
    commandDescs: {
      '/help': 'ఆదేశాలు + హాట్కీల పూర్తి జాబితా',
      '/clear': 'కొత్త సెషన్ ప్రారంభించండి',
      '/resume': 'మునుపటి సెషన్ను కొనసాగించండి',
      '/details': 'ట్రాన్స్క్రిప్ట్ వివరాల స్థాయిని నియంత్రించండి',
      '/copy': 'ఎంపికను లేదా చివరి అసిస్టెంట్ సందేశాన్ని కాపీ చేయండి',
      '/quit': 'openamer నుండి నిష్క్రమించండి'
    },
    hotkeyDescs: {
      'composer.mention': 'ఫైళ్లు, ఫోల్డర్లు, urls, gitను సూచించండి',
      'composer.slash': 'స్లాష్ కమాండ్ ప్యాలెట్',
      'composer.help': 'ఈ శీఘ్ర సహాయం (మూసివేయడానికి delete)',
      'composer.sendNewline': 'పంపు · Shift+Enter కోసం కొత్త లైన్',
      'composer.sendQueued': 'తదుపరి వేసిన మాటను పంపు',
      'keybinds.openPanel': 'అన్ని కీబోర్డ్ షార్ట్కట్లు',
      'composer.cancel': 'పాపవుర్ మూసివేయి · నడుపు రద్దు',
      'composer.history': 'పాపవుర్ / చరిత్రను సారు'
    },
    queueStuckTitle: 'క్యూలో ఉన్న సందేశం పంపబడలేదు',
    queueStuckBody: 'క్యూలో ఉన్న టర్న్ పంపడం పదే పదే విఫలమైంది. అది ఇంకా క్యూలో ఉంది — మళ్లీ పంపడానికి ప్రయత్నించండి.',
    previewUnavailable: 'ప్రివ్యూ అందుబాటులో లేదు',
    dictating: 'డిక్టేట్ చేస్తోంది',
    preparingAudio: 'ఆడియోను సిద్ధం చేస్తోంది',
    speakingResponse: 'ప్రతిస్పందనను చెబుతోంది',
    readingAloud: 'బిగ్గరగా చదువుతోంది',
    themeSuggestions: 'డెస్క్టాప్ థీమ్ సూచనలు',
    noMatchingThemes: 'సరిపోలే థీమ్లు లేవు.',
    themeTryPre: 'ప్రయత్నించండి',
    themeTryPost: '.',
    attachLabel: 'జోడించు',
    files: 'ఫైల్లు…',
    folder: 'ఫోల్డర్…',
    images: 'చిత్రాలు…',
    pasteImage: 'చిత్రాన్ని పేస్ట్ చేయండి',
    promptSnippets: 'ప్రాంప్ట్ స్నిప్పెట్లు…',
    tipPre: 'చిట్కా: టైప్ చేయండి',
    tipPost: 'ఫైల్లను ఇన్లైన్లో సూచించడానికి.',
    wakingProfile: profile => `${profile}ను మేల్కొలుపుతోంది…`,
    newSessionPlaceholders: [
      'మనం ఏమి నిర్మిద్దాం?',
      'OpenAmerకు ఒక పని ఇవ్వండి',
      'మీ మనసులో ఏముంది?',
      'మీకు ఏం కావాలో వివరించండి',
      'ఏ పనిని చేపడదాం?',
      'ఏదైనా అడగండి',
      'ఒక లక్ష్యంతో ప్రారంభించండి'
    ],
    followUpPlaceholders: [
      'కొనసాగింపు సందేశం పంపండి',
      'మరింత నేపథ్యం జోడించండి',
      'అభ్యర్థనను మెరుగుపరచండి',
      'తర్వాత ఏంటి?',
      'కొనసాగించండి',
      'మరింత ముందుకు తీసుకెళ్లండి',
      'సవరించండి లేదా కొనసాగించండి'
    ],
    attachUrlTitle: 'URL జోడించండి',
    attachUrlDesc: 'OpenAmer ఈ పేజీని ఫెచ్ చేసి దానిని ఈ టర్న్ కోసం సందర్భంగా చేరుస్తుంది.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'పూర్తి URL చేర్చండి, ఉదా.',
    attach: 'జోడించండి',
    queued: count => `${count} వరుసలో ఉంది`,
    queuedPaused: count => `${count} వరుసలో ఉంది — తాత్కాలికంగా నిలిపివేయబడింది`,
    attachmentOnly: 'జోడింపు మాత్రమే టర్న్',
    emptyTurn: 'ఖాళీ టర్న్',
    attachments: count => `${count} జోడింపు${count === 1 ? '' : 's'}`,
    editingInComposer: 'కంపోజర్లో సవరించడం',
    editingQueuedInComposer: 'కంపోజర్లో క్యూ టర్న్ను సవరించడం',
    queueEdit: 'సవరించండి',
    queueSendNext: 'తదుపరి',
    queueSend: 'పంపు',
    queueDelete: 'మార్చివేయండి',
    queueResume: 'కొనసాగించండి',
    queueResumeTip: 'ఆపు వల్ల విరామం — వేసిన మాటలను పంపుకొనసాగించండి',
    previewLabel: label => `${label} మునుజూపు`,
    couldNotPreview: label => `${label} మునుజూపు చూపలేకపోయింది`,
    removeAttachment: label => `${label} తీసివేయి`,
    url: 'URL…',
    snippetsTitle: 'ప్రాంప్ట్ స్నిప్పెట్స్',
    snippetsDesc: 'కంపోజర్లో చొప్పించడానికి స్టార్టర్ ప్రాంప్ట్ను ఎంచుకోండి',
    dropFiles: 'జోడించడానికి ఫైళ్లను వదలండి',
    dropSession: 'ఈ చాట్ను లింక్ చేయడానికి వదలండి',
    snippets: {
      codeReview: {
        label: 'కోడ్ సమీక్ష',
        description:
          'ప్రస్తుత మార్పును రిగ్రెసియన్లు, డ్రాప్ చేసిన అంచు కేసులు, మరియు అవసరమైన పరీక్షల కోసం ఆడిట్ చేయండి',
        text: 'దయచేసి దీనిని బగ్స్, రిగ్రెసియన్లు, మరియు అవసరమైన పరీక్షల కోసం సమీక్షించండి'
      },
      implementationPlan: {
        label: 'అమలు ప్రణాళిక',
        description: 'కోడ్ను మార్చే ముందు ఒక పద్ధతిని రూపకల్పించండి, తదుపరి వైర్ ప్రశాంతంగా ఉండాలి',
        text: 'దయచేసి కోడ్ మార్చే ముందు సంక్షిప్త అమలు ప్రణాళిక రూపొందించండి'
      },
      explainThis: {
        label: 'దీనిని వివరించండి',
        description: 'ఎంచుకున్న కోడ్ ఎలా పని చేస్తుందో వివరించండి ముఖ్య ఫైళ్లకు లింక్ చేయండి',
        text: 'దయచేసి ఇది ఎలా పని చేస్తుందో వివరించండి మరియు నాకు ముఖ్య ఫైళ్లకు సూచించండి'
      }
    },
    promptLab: {
      title: 'ప్రాంప్ట్ ల్యాబ్',
      description: 'ప్రాంప్ట్‌లను వెతకండి, అంశం వారీగా బ్రౌజ్ చేయండి లేదా మీ స్వంత ప్రాంప్ట్‌లను సేవ్ చేయండి.',
      searchPlaceholder: 'ప్రాంప్ట్‌లను కనుగొనండి',
      saved: 'సేవ్ చేసిన ప్రాంప్ట్‌లు',
      savedEmpty: 'ఇంకా సేవ్ చేసిన ప్రాంప్ట్‌లు లేవు',
      topicsTitle: 'అంశాలు',
      showLess: 'తక్కువ చూపించు',
      showMore: 'మరింత చూపించు',
      filterAll: 'అన్నీ',
      filterCore: 'OpenAmer',
      filterOwn: 'నావి',
      empty: 'సరిపోలే ప్రాంప్ట్ లేదు',
      emptyHint: 'మరో అంశాన్ని ఎంచుకోండి లేదా శోధనను క్లియర్ చేయండి.',
      newPrompt: 'కొత్త ప్రాంప్ట్',
      newPromptTitle: 'శీర్షిక',
      newPromptBody: 'ప్లేస్‌హోల్డర్‌లతో ప్రాంప్ట్ వచనం',
      savePrompt: 'ప్రాంప్ట్‌ను సేవ్ చేయండి',
      cancelPrompt: 'రద్దు',
      bookmark: 'ప్రాంప్ట్‌ను బుక్‌మార్క్ చేయండి',
      unsavePrompt: 'బుక్‌మార్క్ తీసివేయండి',
      removePrompt: 'ప్రాంప్ట్‌ను తొలగించండి',
      suggestedByCore: 'OpenAmer సూచించినది',
      createdByYou: 'మీరు సృష్టించినది',
      insertHint: 'ప్రాంప్ట్‌పై నొక్కితే అది కంపోజర్‌లో చేరుతుంది',
      topics: {
        analyze: 'విశ్లేషించు',
        ask: 'అడగండి',
        assist: 'సహాయం చేయండి',
        followUp: 'తర్వాత చర్చ',
        code: 'కోడ్',
        create: 'సృష్టించండి',
        edit: 'సవరించండి',
        learn: 'నేర్చుకోండి',
        optimize: 'అనుకూలీకరించండి',
        personalize: 'వ్యక్తిగతీకరించండి',
        prepare: 'సిద్ధం చేయండి',
        troubleshoot: 'సమస్యలను పరిష్కరించండి'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] కోసం AI సహాయంతో చేసిన విశ్లేషణను మాన్యువల్ విశ్లేషణతో పోల్చండి: బలాలు, అంధకోటలు, ఏ సందర్భంలో ఏ పద్ధతి ఉత్తమం.',
          title: 'AIను మాన్యువల్ విశ్లేషణతో పోల్చండి'
        },
        'compare-options': {
          body: '[project] కోసం [Option A], [Option B]ల అనుకూలాలు, అనుకూలాలను ఒకే క్రిటీరియాల ప్రకారం జాబితా చేయండి, తర్వాత ఒకటి కారణంతో సిఫార్సు చేయండి.',
          title: 'A, B ఎంపికలను పోల్చండి'
        },
        'compare-history': {
          body: '[time range]లో [projects or approaches] ఎలా రాసినట్లు పోల్చండి, ఇప్పటికీ వర్తించే సమాచారాను తీసుకోండి.',
          title: 'గత పనితీరును పోల్చండి'
        },
        'summarize-differences': {
          body: '[use case] కోసం [tool 1], [tool 2] మధ్య ప్రధాన తేడాలను పట్టికలో సారాంశం చేయండి: సామర్థ్యం, ఖర్చు, ప్రయత్నం, ప్రమాదం.',
          title: 'టూల్ తేడాలను సారాంశం చేయండి'
        },
        'root-cause': {
          body: '[symptom]ను విశ్లేషించండి, మూల కారణాను పార్శ్వ ప్రభావం నుంచి వేరు చేయండి. ప్రతి పరికల్పనకు దానిని తప్పు అని నిరూపించే పరీక్షను పేర్కొనండి.',
          title: 'కారణాన్ని లక్షణం నుంచి వేరు చేయండి'
        },
        'measure-claim': {
          body: 'నా వాదన [claim]. దానిని నిరూపించే లేదా తప్పు అని నిరూపించే ఖచ్చితమైన కొలతను నిర్వచించండి, తర్వాత దానిని నిర్వహించి సంఖ్యను తెలియజేయండి.',
          title: 'వాదనను కొలతగా మార్చండి'
        },
        'clarify-scope': {
          body: '[task]ను అమలు చేయడానికి ముందు, డిజైన్‌ను ఎక్కువగా మార్చే ఐదు ప్రశ్నలను నన్ను అడగండి.',
          title: 'నిర్మాణానికి ముందు స్పష్టం చేయండి'
        },
        'challenge-assumptions': {
          body: '[area] గురించి ఈ ప్రణాళిక ఏ అనుమానాలు వేస్తుందో అన్నీ జాబితా చేయండి. ఏవి ధృవీకరించబడ్డాయి, ఏవి ఊహాలో గుర్తించండి.',
          title: 'దాచిన అనుమానాలను బయటపెట్టండి'
        },
        'whats-missing': {
          body: '[goal] పూర్తైందని పేరుకోవడానికి ఇక్కడ ఏం లేకుండా ఉంది? ఆధారాలు, పరీక్షలు, పత్రాలు మరియు లోప నిర్వహణలోని లోటుపాట్లను వేరువేరుగా పేర్కొనండి.',
          title: 'ఇంకా ఏం లేకుండా ఉంది'
        },
        'decision-record': {
          body: '[decision] కోసం ఒక చిన్న నిర్ణయ రికార్డ్ రాయండి: సందర్భం, పరిగణించిన ఎంపికలు, ఎంపిక, పరిణామాలు, మరియు దాన్ని ఏం తిరిగి మార్చగలదు.',
          title: 'నిర్ణయ రికార్డ్ రాయండి'
        },
        'second-opinion': {
          body: '[plan or code]ను సందేహాస్పదమైన సమీక్షకుడిగా ప్రవర్తించండి. అది మొదట ఎక్కడ విగురుస్తుందని మీరు భావిస్తున్నారా, మరియు దానికి అత్యంత చౌకైన సురక్షిత చర్య ఏమిటి?',
          title: 'రెండో అభిప్రాయం తీసుకోండి'
        },
        'plan-my-day': {
          body: 'ఈ ప్రాజెక్టులోని తెరిచిన పనులను ప్రభావం ఆధారంగా క్రమబద్ధీకరించండి, మరియు నేను ఈరోజు చేయాల్సిన మూడు పనులను ఎంచుకోండి, ప్రతిదానికి కారణంతో సహా.',
          title: 'నా రోజును ప్రణాళిక చేయండి'
        },
        'summarize-thread': {
          body: 'ఈ సంభాషణను సారాంశం చేయండి: తీసుకున్న నిర్ణయాలు, తెరిచిన ప్రశ్నలు, తర్వాత ఏమి జరుగుతుంది. 150 పదాల కంటే తక్కువగా ఉంచండి.',
          title: 'ఈ థ్రెడ్‌ను సారాంశం చేయండి'
        },
        'draft-reply': {
          body: '[message]కు నా ధ్వనిలో స్పందన రూపొందించండి: చిన్నది, వాస్తవికమైనది, నిరపకారం లేదు. వారి నుండి నాకు ఇంకా కావాల్సిన ఒక్కటి ఏమిటో పేర్కొనండి.',
          title: 'స్పందన రూపొందించండి'
        },
        checklist: {
          body: '[goal]ను క్రమబద్ధమైన చెక్‌లిస్ట్‌గా మార్చండి, ప్రతి అంశానికి ధృవీకరణ దశతో, అన్నీ ఆధారం లేకుండా పూర్తైందని గుర్తించబడకుండా.',
          title: 'దీన్ని చెక్‌లిస్ట్‌గా మార్చండి'
        },
        'meeting-notes': {
          body: 'ఈ నోట్లను యజమాని, తదుపరి దశతో కార్యాచరణ అంశాలుగా మార్చండి, తర్వాత ఇంకా నిర్ణయించని వాటిని జాబితా చేయండి.',
          title: 'నోట్లను కార్యాలుగా మార్చండి'
        },
        'resume-work': {
          body: 'ఈ ప్రాజెక్టు ప్రస్తుత స్థితిని చదివి, మేము ఎక్కడ ఆగిపోయామో, ఏమి ధృవీకరించబడిందో, తర్వాతి ఒక్క దశ ఏమిటో నాకు ఖచ్చితంగా చెప్పండి.',
          title: 'మేము ఆగిపోయిన చోటి నుండి కొనసాగించండి'
        },
        'find-open-todos': {
          body: 'ఈ ప్రాజెక్టులో TODO, FIXME మరియు అర్థం కాకుండా మధ్యలో ఉన్న కోడ్ మార్గాలను వెతకండి, తర్వాత వాటిని వదిలేస్తే ఉండే ప్రమాదం ఆధారంగా క్రమబద్ధీకరించండి.',
          title: 'తెరిచిన అంశాలను కనుగొనండి'
        },
        'recap-session': {
          body: '[topic]పై గత సెషన్‌ను సారాంశం చేయండి: డిస్క్‌పై ఏమి మారింది, ఏది కేవలం ప్రకటించబడింది, మరియు ఇంకా ఆధారం ఏమి అవసరం.',
          title: 'గత సెషన్‌ను సారాంశం చేయండి'
        },
        'catch-up-changes': {
          body: '[date or commit] నుండి ఈ రిపోజిటోరీలో ఏమి మారిందో చూపించండి, మరియు ప్రవర్తన మార్పులను రిఫ్యాక్టర్లు, ఫార్మాటింగ్ నుండి వేరుచేయండి.',
          title: 'మార్పులను అనుసరించండి'
        },
        'restore-context': {
          body: 'రిపో మరియు నోట్ల నుండి [task] కోసం నా సందర్భాన్ని పునర్నిర్మించండి: అది ఏమి చేస్తుంది, ఎలా పరీక్షించబడుతుంది, మరియు సాధారణంగా ఎక్కడ విఫలమవుతుంది.',
          title: 'నా సందర్భాన్ని పునరుద్ధరించండి'
        },
        'code-review': {
          body: 'ప్రస్తుత మార్పును రిగ్రెషన్లు, తొలగించిన ఎడ్జ్ కేసులు, లేని పరీక్షల కోసం సమీక్షించండి. తీవ్రత, ఫైల్, లైన్‌తో కనుగొనబడిన విషయాలను నివేదించండి.',
          title: 'కోడ్ సమీక్ష'
        },
        'implementation-plan': {
          body: 'కోడ్‌ను తాకే ముందు చిన్న అమలు ప్రణాళికను వ్రాయండి: ఫైళ్లు, మార్పుల క్రమం, ప్రమాదాలు, ప్రతి దశ ధృవీకరణ.',
          title: 'అమలు ప్రణాళిక'
        },
        'explain-this': {
          body: 'ఇది ఎలా పనిచేస్తుంది అనేది వివరించండి మరియు ముఖ్యమైన ఫైళ్లు: ఎంట్రీ పాయింట్, డేటా ప్రవాహం, అప్రత్యక్ష భాగం చూపించండి.',
          title: 'ఈ కోడ్‌ను వివరించండి'
        },
        'write-tests': {
          body: 'ఈ మార్పులో లేని పరీక్షలను వ్రాయండి, సరిచేయడానికి ముందు విఫలమయ్యే ఒక పరీక్షను చేర్చండి. వాటిని నడిపి ఫలితాన్ని చూపించండి.',
          title: 'లేని పరీక్షలను వ్రాయండి'
        },
        'find-bug': {
          body: '[symptom] ఎందుకు జరుగుతుందో కనుగొనండి. ఒక హైపోథసిస్‌ను రూపొందించి, కొలతతో నిరూపించండి లేదా తొలగించండి, అప్పుడు మాత్రమే కోడ్ మార్చండి.',
          title: 'బగ్‌ను కనుగొనండి'
        },
        'tighten-diff': {
          body: 'ఈ మార్పును సమస్యను పరిష్కరించే అతి చిన్న డిఫ్‌కు తగ్గించండి. వదిలివేయాలనుకుంటున్నది మరియు కారణాన్ని జాబితా చేయండి.',
          title: 'డిఫ్‌ను చిన్నగా ఉంచండి'
        },
        'scaffold-feature': {
          body: '[feature] ను ఎండ్ టు ఎండ్‌గా స్కాఫోల్డ్ చేయండి: డేటా మోడల్, ఎంట్రీ పాయింట్, పరీక్షలు, డాక్యుమెంట్లు. సృష్టించిన ప్రతి ఫైల్‌కు పేరు పెట్టండి.',
          title: 'ఫీచర్‌ను స్కాఫోల్డ్ చేయండి'
        },
        'write-readme': {
          body: 'ఈ ప్రాజెక్ట్‌కు README వ్రాయండి: అది ఏమి చేస్తుంది, ఎలా నడపాలి, ఎలా పని చేస్తుందో ధృవీకరించాలి, తెలిసిన పరిమితులు.',
          title: 'README వ్రాయండి'
        },
        'api-endpoint': {
          body: '[resource] కోసం ఎండ్‌పాయింట్ చేర్చండి: రూట్, ధృవీకరణ, తప్పు సందర్భాలు, ప్రతి సందర్భానికి పరీక్ష. ఉన్న నమూనాలను అనుసరించండి.',
          title: 'ఎండ్‌పాయింట్ చేర్చండి'
        },
        'ui-component': {
          body: '[component] ను ఉన్న ప్రాథమికాలతో నిర్మించండి: లోడింగ్, ఖాళీ, తప్పు, పూర్తి స్థితులు, కీబోర్డ్ యాక్సెస్.',
          title: 'UI భాగాన్ని నిర్మించండి'
        },
        'sample-data': {
          body: '[entity] కోసం వాస్తవిక నమూనా డేటాను రూపొందించండి: UI నిలబడాల్సిన ఎడ్జ్ కేసులను చూపే 20 వరుసలు.',
          title: 'నమూనా డేటాను రూపొందించండి'
        },
        'rename-across': {
          body: '[old name]ని [new name]కి అన్ని చోట్ల మార్చండి, పరీక్షలు, డాక్యుమెంట్లు, కాన్ఫిగ్ సహా. ఎడిట్ చేయడానికి ముందు జాబితాను చూపించండి.',
          title: 'కోడ్‌బేస్ అంతటా పేరు మార్చండి'
        },
        'extract-function': {
          body: '[block]ని పేరుతో ఉన్న ఫంక్షన్‌గా తీసి, పరీక్షతో కలిపి. ప్రవర్తనను అదే ఉంచి, పేరు ఎందుకు సరైనదో చెప్పండి.',
          title: 'ఫంక్షన్ తీసి'
        },
        'migrate-api': {
          body: '[call site]ని [new API]కి మార్చండి. ప్రతి ప్రవర్తన తేడాను జాబితా చేసి, ప్రతి ఒక్కదానికి పరీక్ష రాయండి.',
          title: 'కొత్త APIకి మార్చండి'
        },
        'update-deps': {
          body: '[dependency]ని తాజా అనుకూల వెర్షన్‌కు అప్‌డేట్ చేసి, చెక్కులు నడిపి, ఏది విరిగిందో, దాన్ని సరిచేసిన డిఫ్‌తో నివేదించండి.',
          title: 'డిపెండెన్సీలను అప్‌డేట్ చేయండి'
        },
        'format-pass': {
          body: '[path]పై ఫార్మాటర్ నడిపి, వేరే కమిట్‌గా చేసి, తదుపరి నిజమైన మార్పు చదవగలిగేలా చేయండి. డిఫ్ కేవలం ఫార్మాటింగ్ మాత్రమే అని నిరూపించండి.',
          title: 'ఫార్మాటర్-మాత్రమే పాస్'
        },
        'tour-codebase': {
          body: 'ఈ కోడ్‌బేస్‌కు చదవు టూర్ ఇవ్వండి: ఎక్కువ భాగాన్ని వివరిస్తున్న ఐదు ఫైళ్లు, సరైన క్రమంలో, ఒక్కో వాక్యంతో.',
          title: 'కోడ్‌బేస్ టూర్'
        },
        'teach-concept': {
          body: '[concept] నేర్పండి, నేను ఇప్పటికే [related thing] గురించి తెలిసినదాన్ని ఆధారంగా, ఒక పని చేసిన ఉదాహరణతో, ఒక చిక్కుతో.',
          title: 'సంకల్పన నేర్పండి'
        },
        'trace-dataflow': {
          body: '[value] సిస్టమ్‌లోకి ప్రవేశించిన చోటు నుండి, నిల్వ చేసి, ప్రదర్శించబడే వరకు ట్రేస్ చేయండి. ప్రతి హాప్‌ను ఫైల్, ఫంక్షన్ పేరుతో పేర్కొనండి.',
          title: 'డేటా ప్రవాహాన్ని ట్రేస్ చేయండి'
        },
        'quiz-me': {
          body: '[topic] పై నన్ను పరీక్షించండి, ఐదు కఠినమైన ప్రశ్నలతో, తరువాత నేను తప్పించిన వాటిని వివరించండి.',
          title: 'నన్ను పరీక్షించండి'
        },
        'reading-list': {
          body: '[topic] పై చిన్న చదవు జాబితా ఇవ్వండి: ప్రాథమిక మూలాలు ముందుగా, ప్రతి ఒక్కటి ఏమి సమాధానమిస్తుందో, ఏమి కాదు చెప్పండి.',
          title: 'చదవు జాబితా రూపొందించండి'
        },
        'profile-hotpath': {
          body: '[path or function]ని ప్రొఫైల్ చేసి, టాప్ మూడు ఖర్చులను సంఖ్యలతో పేర్కొనండి. కొలత పునరావృతం అయ్యే వరకు ఏమీ మార్చవద్దు.',
          title: 'హాట్ పాత్‌ని ప్రొఫైల్ చేయండి'
        },
        'reduce-tokens': {
          body: '[prompt or request] టోకెన్ ఖర్చును అర్ధానికి తగ్గించండి, సమాధానాన్ని మార్చే భాగాలను కోల్పోకుండా. ముందు మరియు తర్వాత చూపించండి.',
          title: 'టోకెన్ ఖర్చు తగ్గించండి'
        },
        'cache-plan': {
          body: '[call] కోసం క్యాష్ రూపొందించండి: కీ, చెల్లని చేయడం, పాతదనం ప్రమాదం, పాత చదవు జరగదని నిరూపించే పరీక్ష.',
          title: 'క్యాష్ జోడించు'
        },
        'query-tuning': {
          body: '[query]ను వేగంగా చేసి, ప్రణాళికను ముందు తర్వాత చూపించు. ప్రణాళిక మారకపోతే అదే చెప్పి ఆపేయి.',
          title: 'క్వెరీని సరిచేయి'
        },
        'bundle-size': {
          body: '[bundle] పరిమాణం [size] పెరిగింది ఎందుకు వివరించు, పనితీరు మారకుండా దాన్ని తొలగించు. పరిమాణ తేడాను నిరూపించు.',
          title: 'బండిల్ పరిమాణం తగ్గించు'
        },
        'set-tone': {
          body: 'ఇక్కడి నుండి [టోన్, ఉదా. స్పష్టంగా, చిన్నగా] సమాధానం ఇవ్వు. కోడ్ మరియు కమిట్లు ఇంగ్లీషులో ఉంచు.',
          title: 'టోన్ నిర్ణయించు'
        },
        'set-format': {
          body: 'మొదట ఫలితం చెప్పు, తర్వాత గరిష్టంగా మూడు మద్దతు లైన్లు. ప్రారంభ వాక్యం వద్దు, చివర్లో సారాంశం వద్దు.',
          title: 'సమాధానం ఫార్మాట్ నిర్ణయించు'
        },
        'define-boundaries': {
          body: 'ఈ ప్రాజెక్ట్‌కు ఈ నియమాలు గుర్తుంచుకో: ఎప్పుడూ [ఇది చేయి], ఎప్పుడూ [అది చేయకుండా]. మళ్లీ అడగకుండా వాటిని అమలు చేయి.',
          title: 'చేయాలి, చేయకూడనిది నిర్వచించు'
        },
        'remember-context': {
          body: 'దీన్ని శాశ్వత సందర్భంగా భద్రపరచు: [fact]. భవిష్యత్ సెషన్లలో అడగకుండా ఉపయోగించు.',
          title: 'ఈ సందర్భాన్ని గుర్తుంచుకో'
        },
        'explain-my-style': {
          body: 'నా చివరి సందేశాలు చదివి, నా పని శైలిని ఐదు అంశాల్లో వివరించు, తర్వాత దానికి అనుగుణంగా నువ్వు ఏమి మార్చాలో చెప్పు.',
          title: 'నా శైలిని అర్థం చేసుకో'
        },
        'release-checklist': {
          body: '[version] కోసం రిలీజ్ చెక్‌లిస్ట్ రాయి: ఏమి ధృవీకరించబడింది, ఏమి విడుదలవుతుంది, ఏమి ప్రకటించబడుతుంది, రోల్‌బ్యాక్ ట్రిగర్ ఏమి.',
          title: 'రిలీజ్ చెక్‌లిస్ట్'
        },
        'migration-plan': {
          body: '[change] కోసం మైగ్రేషన్ ప్రణాళిక రాయి: దశల క్రమం, ఏది రెట్టుసార్లు సురక్షితంగా పనిచేస్తుంది, ప్రతి దశను ఎలా ధృవీకరించాలి.',
          title: 'మైగ్రేషన్ ప్రణాళిక'
        },
        'test-plan': {
          body: '[feature] కోసం టెస్ట్ ప్రణాళిక రాయి: ముఖ్యమైన సందర్భాలు, వాటికి ఒక్కొక్క టెస్ట్, మరియు మొదట ఏ టెస్ట్ రాస్తావో చెప్పు.',
          title: 'టెస్ట్ ప్రణాళిక'
        },
        'risk-register': {
          body: '[plan] రిస్కులను సంభావ్యత, ప్రభావం మరియు ప్రతి రిస్కుకు అత్యంత చౌకైన ముందస్తు సంకేతంతో జాబితా రాయి.',
          title: 'రిస్క్ రిజిస్టర్'
        },
        'rollback-plan': {
          body: '[change] కోసం రోల్‌బ్యాక్ ప్రణాళిక రాయి: తిరిగి వెళ్లే ఖచ్చితమైన దశలు, ఏ డేటాను భద్రపరచాలి, రోల్‌బ్యాక్ విజయవంతమైనదని ఎలా నిరూపించాలి.',
          title: 'రోల్‌బ్యాక్ ప్రణాళిక'
        },
        'debug-repro': {
          body: '[bug] కోసం అతి చిన్న పునరావృతాన్ని నిర్మించి, అది విఫలమవుతున్నాన్ని చూపించండి. పునరావృతం నమ్మకంగా ఉండే ముందు ఏ పరిష్కారం కాదు.',
          title: 'పునరావృతాన్ని నిర్మించండి'
        },
        'read-stacktrace': {
          body: 'ఈ స్టాక్ ట్రేస్ చదివి, మనకు చెందిన మొదటి ఫ్రేమ్ పేరు చెప్పండి, అప్పుడు ఆ సమయంలో కోడ్ ఏ స్థితిలో ఉందో చెప్పండి.',
          title: 'స్టాక్ ట్రేస్ చదవండి'
        },
        'flaky-test': {
          body: '[test] ఎందుకు అస్థిరంగా ఉందో కనుగొనండి: ఇది టైమింగ్, భాగస్వామ్య స్థితి లేదా పరిసరాల కారణమా? ఆధారాలు నివేదించి, తర్వాత కారణాన్ని పరిష్కరించండి.',
          title: 'అస్థిరమైన పరీక్షను వశీకరించండి'
        },
        'env-diff': {
          body: '[thing] పనిచేసే పరిసరాన్ని దాని విఫలమయ్యే పరిసరంతో పోల్చండి: వెర్షన్లు, పాథ్లు, ఎన్‌వి వేరియబుల్సు, అనుమతులు.',
          title: 'పరిసరాలను పోల్చండి'
        },
        'recover-state': {
          body: 'ఈ స్థితి బిగ్గిరిపోయింది: [symptom]. ఏది ఇంకా సరిగా ఉందో నిర్ణయించి, దాన్ని బ్యాకప్ చేయండి, తర్వాత ఒక్కొక్క వర్గీకరించగలిగే అడుగుగా పరిష్కరించండి.',
          title: 'బిగ్గిరిపోయిన స్థితిని పునరుద్ధరించండి'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'శుభ్రం',
      review: 'సమీక్ష',
      close: 'మూసివేయి',
      openChanges: 'మార్పులు తెరవండి',
      openFile: 'ఫైల్ తెరవండి',
      stage: 'స్టేజ్ చేయి',
      unstage: 'అన్‌స్టేజ్ చేయి',
      stageAll: 'అన్నీ స్టేజ్ చేయి',
      viewAsTree: 'ట్రీగా చూడండి',
      viewAsList: 'జాబితాగా చూడండి',
      revert: 'రివర్ట్ చేయి',
      revertAll: 'అన్నీ రివర్ట్ చేయి',
      revertConfirm: 'ఈ ఫైల్ మార్పులను విస్మరించి కమిటెడ్ స్థితికి పునరుద్ధరించాలా? ఇది తిరిగి పొందలేము.',
      revertAllConfirm: 'అన్ని మార్పులను విస్మరించి ఫైల్లను కమిటెడ్ స్థితికి పునరుద్ధరించాలా? ఇది తిరిగి పొందలేము.',
      staged: 'స్టేజ్ చేయబడింది',
      noChanges: 'మార్పులు లేవు',
      notRepo: 'git రిపాజిటరీ కాదు',
      noDiff: 'చూపించడానికి డిఫ్ లేదు',
      scopeUncommitted: 'కమిట్ చేయని',
      scopeBranch: 'బ్రాంచ్',
      scopeLastTurn: 'చివరి టర్న్',
      commit: 'కమిట్',
      commitAndPush: 'కమిట్ & పుష్',
      commitPlaceholder: 'సందేశం (⌘↵ తో కమిట్)',
      generateCommitMessage: 'కమిట్ సందేశం సృష్టించు',
      stopGenerating: 'జనరేట్ చేయడం ఆపు',
      createPr: 'PR సృష్టించు',
      openPr: 'PR తెరవండి',
      ghMissing: 'PRలు తెరవడానికి GitHub CLI (gh) ఇన్‌స్టాల్ చేసి సైన్ ఇన్ అవ్వండి',
      agentShip: 'PR తెరవమని OpenAmerను అడగండి',
      agentShipPrompt:
        'ప్రస్తుత మార్పులను సమీక్షించి, స్పష్టమైన కన్వెన్షనల్-కమిట్ సందేశంతో వాటిని కమిట్ చేసి, బ్రాంచ్‌ను పుష్ చేసి, పుల్ రిక్వెస్ట్ తెరవండి.',
      newBranch: 'కొత్త బ్రాంచ్',
      worktrees: 'వర్క్‌ట్రీలు',
      title: 'వర్కింగ్ ట్రీ',
      noBranch: 'శాఖ లేదు',
      detached: 'డిటాచ్మెంట్',
      changed: count => `${count} మార్చబడింది`,
      ahead: count => `${count} ముందుంది`,
      behind: count => `${count} వెనుక ఉంది`,
      branchOffFrom: base => `${base} నుండి కొత్త బ్రాంచ్`,
      switchTo: branch => `${branch} కి మారండి`,
      switchFailed: branch => `${branch} కి మారలేకపోయాము`
    },
    agents: 'ఏజెంట్స్',
    background: count => `${count} నేపథ్యం`,
    subagents: count => `${count} ఉప ఏజెంట్${count === 1 ? '' : 's'}`,
    todos: (done, total) => `పనులు ${done}/${total}`,
    running: 'నడుస్తోంది',
    stop: 'ఆపు',
    dismiss: 'తొలగించు',
    exit: code => `${code} నుండి నిష్క్రమించు`
  },
  updates: {
    stages: {
      idle: 'సిద్ధమవుతోంది…',
      prepare: 'సిద్ధమవుతోంది…',
      fetch: 'డౌన్‌లోడ్ అవుతోంది…',
      pull: 'దాదాపు చేరుకున్నాం…',
      pydeps: 'పూర్తి చేస్తోంది…',
      update: 'OpenAmer అప్‌డేట్ అవుతోంది…',
      rebuild: 'డెస్క్‌టాప్ యాప్‌ను మళ్లీ బిల్డ్ చేస్తోంది…',
      restart: 'OpenAmer రీస్టార్ట్ అవుతోంది…',
      done: 'అప్డేట్ పూర్తయింది',
      manual: 'మీ టెర్మినల్ నుండి అప్డేట్ చేయండి',
      guiSkew: 'డెస్క్టాప్ యాప్‌ను అప్డేట్ చేయండి',
      error: 'అప్డేట్ నిలిపివేయబడింది'
    },
    checking: 'అప్డేట్‌లు వెతుకుతోంది…',
    checkFailedTitle: 'అప్డేట్‌ల కోసం చెక్ చేయలేకపోయాం',
    tryAgain: 'మళ్లీ ప్రయత్నించండి',
    notAvailableTitle: 'అప్డేట్ అందుబాటులో లేదు',
    unsupportedMessage: 'ఈ OpenAmer వెర్షన్ యాప్ లోపలి నుండి తనను తాను అప్డేట్ చేసుకోలేదు.',
    connectionRetry: 'మీ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    latestBody: 'మీరు లేటెస్ట్ వెర్షన్‌ను రన్ చేస్తున్నారు.',
    latestBodyBackend: 'బ్యాకెండ్ లేటెస్ట్ వెర్షన్‌ను రన్ చేస్తోంది.',
    allSetTitle: 'మీరు సిద్ధంగా ఉన్నారు',
    availableTitle: 'కొత్త అప్డేట్ అందుబాటులో ఉంది',
    availableBody: 'OpenAmer యొక్క కొత్త వెర్షన్ ఇన్‌స్టాల్ చేయడానికి సిద్ధంగా ఉంది.',
    availableTitleBackend: 'బ్యాకెండ్ అప్డేట్ అందుబాటులో ఉంది',
    availableBodyBackend: 'కనెక్ట్ చేయబడిన OpenAmer బ్యాకెండ్ యొక్క కొత్త వెర్షన్ ఇన్‌స్టాల్ చేయడానికి సిద్ధంగా ఉంది.',
    availableBodyNoChangelog: 'కొత్త వెర్షన్ సిద్ధంగా ఉంది. ఈ ఇన్‌స్టాల్ రకానికి రిలీజ్ నోట్స్ అందుబాటులో లేవు.',
    updateNow: 'ఇప్పుడే అప్డేట్ చేయండి',
    maybeLater: 'తర్వాత కావచ్చు',
    manualTitle: 'మీ టెర్మినల్ నుండి అప్డేట్ చేయండి',
    manualBody:
      'మీరు OpenAmerని కమాండ్ లైన్ నుండి ఇన్స్టాల్ చేశారు, కాబట్టి అప్డేట్లు కూడా అక్కడే నడుస్తాయి. దీన్ని మీ టెర్మినల్లో పేస్ట్ చేయండి:',
    manualPickedUp: 'తదుపరిసారి ప్రారంభించినప్పుడు OpenAmer కొత్త వెర్షన్ను తీసుకుంటుంది.',
    guiSkewTitle: 'డెస్క్టాప్ యాప్ను అప్డేట్ చేయండి',
    guiSkewBody:
      'బ్యాకెండ్ అప్డేట్ అయింది, కానీ ఈ డెస్క్టాప్ యాప్ ప్యాకేజీ మారలేదు. సరిపోయేలా OpenAmer డెస్క్టాప్ యాప్ను (మీ AppImage / .deb / .rpm) అప్డేట్ చేయండి లేదా మళ్లీ ఇన్స్టాల్ చేయండి.',
    copy: 'కాపీ',
    copied: 'కాపీ అయింది',
    done: 'పూర్తయింది',
    applyingBody:
      'OpenAmer అప్డేటర్ దాని స్వంత విండోలో పని చేపట్టి, పూర్తయ్యాక OpenAmerని స్వయంచాలకంగా తిరిగి తెరుస్తుంది. అప్డేట్ జరుగుతున్నప్పుడు మీరే OpenAmerని తిరిగి తెరవద్దు.',
    applyingBodyBackend:
      'రిమోట్ బ్యాకెండ్ అప్డేట్ను వర్తింపజేస్తోంది మరియు పునఃప్రారంభమవుతుంది. అది తిరిగి వచ్చాక OpenAmer స్వయంచాలకంగా మళ్లీ కనెక్ట్ అవుతుంది.',
    applyingClose: 'అప్డేట్ నడుస్తున్నప్పుడు ఈ విండో మూసుకుంటుంది, ఆ తర్వాత OpenAmer తనంతట తానే తిరిగి తెరుచుకుంటుంది.',
    errorTitle: 'అప్డేట్ పూర్తి కాలేదు',
    errorBody: 'చింతించకండి — ఏమీ పోలేదు. మీరు ఇప్పుడు మళ్లీ ప్రయత్నించవచ్చు.',
    notNow: 'ఇప్పుడు కాదు',
    applyStatus: {
      preparing: 'బ్యాకెండ్ను అప్డేట్ చేస్తోంది…',
      pulling: 'బ్యాకెండ్ అప్డేట్ అవుతోంది…',
      restarting: 'అప్డేట్ను లోడ్ చేయడానికి బ్యాకెండ్ పునఃప్రారంభమవుతోంది…',
      notAvailable: 'ఈ బ్యాకెండ్కు అప్డేట్ అందుబాటులో లేదు.',
      failed: 'బ్యాకెండ్ అప్డేట్ విఫలమైంది.',
      noReturn: 'బ్యాకెండ్ తిరిగి ఆన్లైన్లోకి రాలేదు. అప్డేట్ పూర్తి కాకపోవచ్చు — బ్యాకెండ్ హోస్ట్ను తనిఖీ చేయండి.'
    },
    appErrors: {
      updateLocked:
        'అప్డేట్ నిలిపివేయబడింది: మరో OpenAmer విండో లేదా openamer నడుపుతున్న టెర్మినల్ ఈ ఇన్స్టాల్ను తెరిచి ఉంచుతోంది. దాన్ని మూసి మళ్లీ ప్రయత్నించండి.',
      updateFailed: 'అప్డేట్ పూర్తి కాలేదు. చింతించకండి — ఏదీ పోలేదు. మీరు ఇప్పుడు మళ్లీ ప్రయత్నించవచ్చు.'
    },
    moreChanges: count => `+ మరో ${count} మార్పు${count === 1 ? '' : 's'} చేర్చబడింది.`
  },
  install: {
    stageStates: {
      pending: 'పెండింగ్',
      running: 'ఇన్స్టాల్ అవుతోంది',
      succeeded: 'పూర్తయింది',
      skipped: 'దాటవేయబడింది',
      failed: 'విఫలమైంది'
    },
    oneTimeTitle: 'OpenAmer కు ఒకసారి ఇన్స్టాల్ అవసరం',
    installCommand: 'ఇన్స్టాల్ కమాండ్',
    copyCommand: 'కమాండ్ కాపీ చేయండి',
    viewDocs: 'ఇన్స్టాల్ డాక్స్ చూడండి',
    installTo: 'ఇన్స్టాల్ గమ్యం',
    retryAfterRun: 'నేను దాన్ని అమలు చేశాను -- మళ్లీ ప్రయత్నించండి',
    setupChoiceTitle: 'OpenAmer Desktop ను సెటప్ చేయండి',
    setupChoiceDesc:
      'ఈ యాప్ను మీరు ఇప్పటికే నడుపుతున్న OpenAmer గేట్వేకు కనెక్ట్ చేయండి, లేదా ఈ కంప్యూటర్లోనే OpenAmer ను లోకల్గా ఇన్స్టాల్ చేయండి.',
    connectExistingTitle: 'ఇప్పటికే ఉన్న OpenAmer కు కనెక్ట్ చేయండి',
    connectExistingShort: 'ఇప్పటికే ఉన్నదానికి కనెక్ట్ చేయండి',
    connectExistingDesc:
      'సెషన్ టోకెన్ లేదా బ్రౌజర్ సైన్-ఇన్తో రిమోట్ బ్యాకెండ్ను ఉపయోగించండి. లోకల్ ఇన్స్టాల్ ప్రారంభం కాదు.',
    installLocalTitle: 'OpenAmer ను లోకల్గా ఇన్స్టాల్ చేయండి',
    installLocalDesc:
      'OpenAmer ను డౌన్లోడ్ చేయండి, దాని Python వాతావరణాన్ని సృష్టించండి, మరియు ఈ కంప్యూటర్లో బ్యాకెండ్ను అమలు చేయండి.',
    localStartUnavailable:
      'స్థానిక ఇన్స్టాలేషన్ ప్రారంభం కాలేదు. OpenAmer Desktop ను పునఃప్రారంభించి మళ్లీ ప్రయత్నించండి.',
    remoteSetupTitle: 'ఇప్పటికే ఉన్న OpenAmer కు కనెక్ట్ అవ్వండి',
    remoteSetupDesc:
      'మీ గేట్వే URL ను నమోదు చేయండి. టోకెన్ లేదా బ్రౌజర్ సైన్-ఇన్ అవసరమా అని OpenAmer Desktop గుర్తిస్తుంది.',
    remoteUrlTitle: 'గేట్వే URL',
    remoteUrlDesc: 'OpenAmer గేట్వే యొక్క బేస్ URL ను ఉపయోగించండి; రిమోట్ అయినప్పుడు https:// కూడా చేర్చండి.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'గేట్వే ప్రామాణీకరణను గుర్తిస్తోంది...',
    probeError: 'ఆ OpenAmer గేట్వేను చేరుకోలేకపోయాము.',
    identityProvider: 'మీ ఐడెంటిటీ ప్రొవైడర్',
    authTitle: 'ప్రామాణీకరణ',
    authSignedIn: 'బ్రౌజర్ సైన్-ఇన్ పూర్తయింది.',
    connected: 'కనెక్ట్ అయింది',
    signIn: 'సైన్ ఇన్',
    enterUrlFirst: 'ముందుగా గేట్వే URL ను నమోదు చేయండి.',
    signInIncomplete: 'ప్రామాణీకరణ పూర్తికాకముందే సైన్-ఇన్ విండో మూసివేయబడింది.',
    tokenTitle: 'సెషన్ టోకెన్',
    tokenDesc: 'రిమోట్ గేట్వే .env ఫైల్ నుండి సెషన్ టోకెన్ను పేస్ట్ చేయండి.',
    pasteSessionToken: 'సెషన్ టోకెన్ను పేస్ట్ చేయండి',
    incompleteSignInTest: 'ఈ OAuth-గేటెడ్ గేట్వేను పరీక్షించే ముందు సైన్ ఇన్ చేయండి.',
    incompleteTokenTest: 'ఈ గేట్‌వేను పరీక్షించే ముందు సెషన్ టోకెన్ నమోదు చేయండి.',
    testConnection: 'కనెక్షన్ పరీక్షించండి',
    applyRemote: 'వర్తించి మళ్లీ కనెక్ట్ చేయండి',
    backToSetup: 'వెనుకకు',
    failedTitle: 'ఇన్‌స్టాలేషన్ విఫలమైంది',
    settingUpTitle: 'OpenAmer ఏజెంట్ సెటప్ అవుతోంది',
    finishingTitle: 'ముగుస్తోంది',
    failedDesc:
      'ఇన్‌స్టాల్ దశల్లో ఒకటి విఫలమైంది. Windowsలో, మరో OpenAmer CLI లేదా డెస్క్‌టాప్ ఇన్‌స్టాన్స్ నడుస్తుంటే ఇది జరగవచ్చు. నడుస్తున్న OpenAmer ఇన్‌స్టాన్స్‌లను ఆపి, మళ్లీ ప్రయత్నించండి. పూర్తి ట్రాన్స్‌క్రిప్ట్ కోసం క్రింది వివరాలు లేదా డెస్క్‌టాప్ లాగ్ చూడండి.',
    activeDesc:
      'ఇది ఒకసారి చేసే సెటప్. OpenAmer ఇన్‌స్టాలర్ డిపెండెన్సీలను డౌన్‌లోడ్ చేస్తూ మీ మెషీన్‌ను కాన్ఫిగర్ చేస్తోంది. తర్వాతి లాంచ్‌లు ఈ దశను దాటవేస్తాయి.',
    fetchingManifest: 'ఇన్‌స్టాలర్ మానిఫెస్ట్‌ను పొందుతోంది...',
    error: 'లోపం',
    hideOutput: 'ఇన్‌స్టాలర్ అవుట్‌పుట్ దాచండి',
    showOutput: 'ఇన్‌స్టాలర్ అవుట్‌పుట్ చూపండి',
    noOutput: 'ఇంకా అవుట్‌పుట్ లేదు.',
    cancelling: 'రద్దు చేస్తోంది...',
    cancelInstall: 'ఇన్‌స్టాల్ రద్దు చేయండి',
    transcriptSaved: 'పూర్తి ట్రాన్స్‌క్రిప్ట్ సేవ్ చేయబడినది:',
    copiedOutput: 'కాపీ అయింది!',
    copyOutput: 'అవుట్‌పుట్ కాపీ చేయండి',
    reloadRetry: 'మళ్లీ లోడ్ చేసి ప్రయత్నించండి',
    unsupportedDesc: platform =>
      `ఆటోమేటెడ్ ఫస్ట్-లాంచ్ ఇన్‌స్టాల్ ఇంకా ${platform} లో అందుబాటులో లేదు. టెర్మినల్‌ను తెరిచి క్రింది కమాండ్‌ను రన్ చేయండి, ఆపై ఈ యాప్‌ను మళ్ళీ ప్రారంభించండి. తదుపరి లాంచ్‌లు ఈ దశను దాటవేస్తాయి.`,
    authNeedsOauth: provider => `ఈ గేట్‌వేను పరీక్షించే ముందు ${provider} తో సైన్ ఇన్ చేయండి.`,
    signInWith: provider => `${provider} తో సైన్ ఇన్ చేయండి`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} కి కనెక్ట్ చేయబడింది.`,
    progress: (completed, total) => `${completed} / ${total} దశలు పూర్తి`,
    currentStage: stage => ` -- ఇప్పుడు: ${stage}`,
    lines: count => `${count} పంక్తి${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agentతో మిమ్మల్ని సెటప్ చేద్దాం',
    headerDesc: 'చాట్ ప్రారంభించడానికి మోడల్ ప్రొవైడర్‌ను కనెక్ట్ చేయండి. చాలా ఎంపికలకు ఒక క్లిక్ చాలు.',
    preparingInstall: 'OpenAmer ఇన్‌స్టాల్ పూర్తి చేస్తోంది. మొదటి రన్‌లో సాధారణంగా ఒక నిమిషం లోపే పూర్తవుతుంది.',
    starting: 'OpenAmer ప్రారంభమవుతోంది…',
    lookingUpProviders: 'ప్రొవైడర్‌లను వెతుకుతోంది...',
    collapse: 'కుదించు',
    otherProviders: 'ఇతర ప్రొవైడర్‌లు',
    haveApiKey: 'నా వద్ద API కీ ఉంది',
    chooseLater: 'ప్రొవైడర్‌ను తర్వాత ఎంచుకుంటాను',
    recommended: 'సిఫార్సు చేయబడింది',
    connected: 'కనెక్ట్ అయింది',
    featuredPitch: 'ఒక సబ్‌స్క్రిప్షన్, 300+ ఫ్రాంటియర్ మోడల్‌లు — OpenAmer నడపడానికి సిఫార్సు చేసిన మార్గం',
    fireworksPitch: 'డైరెక్ట్ మోడల్ API — Fireworks హోస్ట్ చేసిన ఫ్రాంటియర్ మోడల్‌లు',
    openRouterPitch: 'ఒక కీ, వందల మోడల్‌లు — నమ్మకమైన డిఫాల్ట్',
    apiKeyOptions: {
      fireworks: {
        short: 'డైరెక్ట్ మోడల్ API',
        description: 'Fireworks AI హోస్ట్ చేసిన మోడల్‌లకు నేరుగా యాక్సెస్.'
      },
      openrouter: {
        short: 'ఒక కీ, అనేక మోడల్‌లు',
        description: 'ఒకే కీ వెనుక వందల మోడల్‌లను హోస్ట్ చేస్తుంది. కొత్త ఇన్‌స్టాల్‌లకు మంచి డిఫాల్ట్.'
      },
      openai: {
        short: 'GPT-తరగతి మోడల్‌లు',
        description: 'OpenAI మోడల్‌లకు నేరుగా యాక్సెస్.'
      },
      gemini: {
        short: 'Gemini మోడళ్లు',
        description: 'Google Gemini మోడళ్లకు నేరుగా యాక్సెస్.'
      },
      xai: {
        short: 'Grok మోడళ్లు',
        description: 'xAI Grok మోడళ్లకు నేరుగా యాక్సెస్.'
      },
      local: {
        short: 'స్వీయ-హోస్టెడ్',
        description:
          'OpenAmerను స్థానిక లేదా స్వీయ-హోస్టెడ్ OpenAI-అనుకూల ఎండ్పాయింట్ (vLLM, llama.cpp, Ollama, మొదలైనవి) వైపు చూపించండి.'
      }
    },
    backToSignIn: 'సైన్ ఇన్కు తిరిగి వెళ్లండి',
    getKey: 'కీ పొందండి',
    replaceCurrent: 'ప్రస్తుత విలువను భర్తీ చేయండి',
    pasteApiKey: 'API కీని పేస్ట్ చేయండి',
    localApiKeyPlaceholder: 'API కీ (ఐచ్ఛికం — మీ ఎండ్పాయింట్కు అవసరమైతే మాత్రమే)',
    couldNotSave: 'క్రెడెన్షియల్ను సేవ్ చేయలేకపోయాము.',
    connecting: 'కనెక్ట్ అవుతోంది',
    update: 'నవీకరించండి',
    flowSubtitles: {
      pkce: 'సైన్ ఇన్ చేయడానికి మీ బ్రౌజర్ను తెరుస్తుంది, తర్వాత ఇక్కడ కొనసాగుతుంది',
      device_code: 'మీ బ్రౌజర్లో ధృవీకరణ పేజీని తెరుస్తుంది — OpenAmer స్వయంచాలకంగా కనెక్ట్ అవుతుంది',
      external: 'మీ టెర్మినల్లో ఒకసారి సైన్ ఇన్ చేయండి, తర్వాత చాట్కు తిరిగి రండి'
    },
    signInFailed: 'సైన్-ఇన్ విఫలమైంది. మళ్లీ ప్రయత్నించండి.',
    pickDifferentProvider: 'వేరే ప్రొవైడర్ను ఎంచుకోండి',
    authorizeThere: 'అక్కడ OpenAmerకు అనుమతి ఇవ్వండి.',
    copyAuthCode: 'అధికారీకరణ కోడ్‌ను కాపీ చేసి క్రింద పేస్ట్ చేయండి.',
    pasteAuthCode: 'అధికారీకరణ కోడ్‌ను పేస్ట్ చేయండి',
    reopenAuthPage: 'అధికారీకరణ పేజీని మళ్లీ తెరవండి',
    reopenSignInPage: 'సైన్-ఇన్ పేజీని మళ్లీ తెరవండి',
    waitingAuthorize: 'మీ అధికారీకరణ కోసం వేచి ఉంది...',
    signedIn: 'నేను సైన్ ఇన్ చేశాను',
    reopenVerification: 'ధృవీకరణ పేజీని మళ్లీ తెరవండి',
    copy: 'కాపీ',
    defaultModel: 'డిఫాల్ట్ మోడల్',
    freeTier: 'ఉచిత స్థాయి',
    pro: 'ప్రో',
    free: 'ఉచితం',
    change: 'మార్చండి',
    startChatting: 'ప్రారంభించండి',
    startingSignIn: provider => `${provider} కోసం సైన్-ఇన్ ప్రారంభమవుతోంది...`,
    verifyingCode: provider => `${provider} తో మీ కోడ్‌ను ధృవీకరిస్తున్నాము...`,
    connectedProvider: provider => `${provider} కనెక్ట్ అయింది`,
    connectedPicking: provider => `${provider} కనెక్ట్ అయింది. డిఫాల్ట్ మోడల్‌ను ఎంచుకుంటోంది...`,
    signInWith: provider => `${provider} తో సైన్ ఇన్ చేయండి`,
    openedBrowser: provider => `మేము మీ బ్రౌజర్‌లో ${provider} ను తెరిచాము.`,
    autoBrowser: provider =>
      `మేము మీ బ్రౌజర్‌లో ${provider} ను తెరిచాము. అక్కడ OpenAmer ను ఆథరైజ్ చేయండి మరియు మీరు ఆటోమేటిక్‌గా కనెక్ట్ అవుతారు — కాపీ లేదా పేస్ట్ చేయాల్సిన అవసరం లేదు.`,
    externalPending: provider =>
      `${provider} దాని స్వంత CLI ద్వారా సైన్ ఇన్ చేస్తుంది. టెర్మినల్‌లో ఈ ఆదేశాన్ని అమలు చేసి, తిరిగి వచ్చి "సైన్ ఇన్ చేశాను" ఎంచుకోండి:`,
    deviceCodeOpened: provider => `మేము మీ బ్రౌజర్‌లో ${provider} ను తెరిచాము. అక్కడ ఈ కోడ్‌ను నమోదు చేయండి:`,
    price: (input, output) => `ప్రతి పది లక్షల టోకెన్‌లకు ${input} ఇన్‌పుట్ / ${output} అవుట్‌పుట్`,
    docs: provider => `${provider} పత్రాలు`
  },
  modelPicker: {
    title: 'మోడల్ మార్చండి',
    current: 'ప్రస్తుతం:',
    unknown: '(తెలియదు)',
    search: 'ప్రొవైడర్లు మరియు మోడల్స్‌ను ఫిల్టర్ చేయండి...',
    noModels: 'మోడల్స్ ఏవీ కనుగొనబడలేదు.',
    addProvider: 'ప్రొవైడర్ జోడించండి',
    loadFailed: 'మోడల్స్ లోడ్ చేయలేకపోయాం',
    noAuthenticatedProviders: 'ధృవీకరించిన ప్రొవైడర్లు లేరు.',
    pro: 'ప్రో',
    proNeedsSubscription: 'ప్రో మోడల్స్కు చెల్లించిన OpenAmer సబ్స్క్రిప్షన్ అవసరం.',
    free: 'ఉచిత',
    freeTier: 'ఉచిత టియర్',
    priceTitle: 'మిలియన్ టోకెన్లకు ఇన్‌పుట్ / అవుట్‌పుట్ ధర',
    wasPrice: 'ఉండేది'
  },
  modelVisibility: {
    title: 'మోడల్స్',
    search: 'మోడల్స్ వెతకండి',
    noAuthenticatedProviders: 'ధృవీకరించిన ప్రొవైడర్లు లేరు.',
    addProvider: 'ప్రొవైడర్‌ను జోడించండి…'
  },
  shell: {
    windowControls: 'విండో నియంత్రణలు',
    paneControls: 'పేన్ నియంత్రణలు',
    appControls: 'యాప్ నియంత్రణలు',
    modelMenu: {
      search: 'మోడల్స్ వెతకండి',
      noModels: 'మోడల్స్ ఏవీ కనుగొనబడలేదు',
      editModels: 'మోడల్స్‌ను సవరించండి…',
      refreshModels: 'మోడల్స్‌ను రిఫ్రెష్ చేయండి',
      fast: 'వేగవంతం'
    },
    modelOptions: {
      noOptions: 'ఈ మోడల్‌కు ఎంపికలు లేవు',
      options: 'ఎంపికలు',
      thinking: 'ఆలోచన',
      fast: 'వేగవంతం',
      effort: 'ప్రయత్నం',
      minimal: 'కనిష్ఠం',
      low: 'తక్కువ',
      medium: 'మధ్యస్థం',
      high: 'అధికం',
      xhigh: 'అత్యధికం',
      max: 'గరిష్ఠం',
      ultra: 'అల్ట్రా',
      updateFailed: 'మోడల్ ఎంపిక నవీకరణ విఫలమైంది',
      fastFailed: 'వేగవంత మోడ్ నవీకరణ విఫలమైంది'
    },
    gatewayMenu: {
      gateway: 'గేట్‌వే',
      connected: 'కనెక్ట్ అయింది',
      connecting: 'కనెక్ట్ అవుతోంది',
      offline: 'ఆఫ్‌లైన్',
      inferenceReady: 'ఇన్ఫరెన్స్ సిద్ధంగా ఉంది',
      inferenceNotReady: 'ఇన్ఫరెన్స్ సిద్ధంగా లేదు',
      checkingInference: 'అనుమితిని తనిఖీ చేస్తోంది',
      disconnected: 'డిస్కనెక్ట్ చేయబడింది',
      openSystem: 'సిస్టమ్ ప్యానెల్ తెరవండి',
      recentActivity: 'ఇటీవలి కార్యకలాపం',
      viewAllLogs: 'అన్ని లాగ్లను చూడండి →',
      messagingPlatforms: 'మెసేజింగ్ ప్లాట్ఫారమ్‌లు',
      connection: label => `కనెక్షన్: ${label}`
    },
    approvalMode: {
      title: 'ఆమోద మోడ్',
      manual: 'మ్యాన్యువల్',
      manualDescription: 'ఆమోదం అవసరమయ్యే చర్యలకు ముందు అడగండి',
      smart: 'స్మార్ట్',
      smartDescription: 'చర్యలను స్వయంచాలకంగా అంచనా వేసి, అవసరమైనప్పుడు అడగండి',
      off: 'ఆఫ్',
      offDescription: 'ఆమోద ప్రాంప్ట్‌లు లేకుండా అమలు చేయండి',
      ariaLabel: mode => `అప్రూవల్ మోడ్: ${mode}`
    },
    statusbar: {
      unknown: 'తెలియదు',
      restart: 'రీస్టార్ట్',
      update: 'అప్‌డేట్',
      updateInProgress: 'అప్‌డేట్ జరుగుతోంది',
      closeCommandCenter: 'కమాండ్ సెంటర్ మూసివేయండి',
      openCommandCenter: 'కమాండ్ సెంటర్ తెరవండి',
      showTerminal: 'టెర్మినల్ చూపించు',
      hideTerminal: 'టర్మినల్ దాచు',
      gateway: 'గేట్‌వే',
      gatewayReady: 'సిద్ధం',
      gatewayNeedsSetup: 'సెటప్ అవసరం',
      gatewayChecking: 'తనిఖీ చేస్తోంది',
      gatewayConnecting: 'కనెక్ట్ అవుతోంది',
      gatewayOffline: 'ఆఫ్‌లైన్',
      gatewayRestarting: 'పునఃప్రారంభిస్తోంది…',
      gatewayTitle: 'OpenAmer ఇన్ఫరెన్స్ గేట్‌వే స్థితి',
      agents: 'ఏజెంట్లు',
      closeAgents: 'ఏజెంట్లను మూసివేయి',
      openAgents: 'ఏజెంట్లను తెరువు',
      cron: 'క్రాన్',
      openCron: 'క్రాన్ పనులను తెరువు',
      webhooks: 'వెబ్‌హుక్స్',
      openWebhooks: 'వెబ్‌హుక్స్ తెరువు',
      starmap: 'మెమరీ గ్రాఫ్',
      openStarmap: 'మెమరీ గ్రాఫ్ తెరువు',
      turnRunning: 'నడుస్తోంది',
      currentTurnElapsed: 'ప్రస్తుత టర్న్ గడిచిన సమయం',
      contextUsage: 'కాంటెక్స్ట్ వినియోగం',
      contextUsagePanel: {
        categories: {
          conversation: 'సంభాషణ',
          memory: 'మెమరీ',
          rules: 'నియమాలు',
          skills: 'నైపుణ్యాలు',
          subagent_definitions: 'సబ్ఏజెంట్ నిర్వచనాలు',
          system_prompt: 'సిస్టమ్ ప్రాంప్ట్',
          tool_definitions: 'టూల్ నిర్వచనాలు',
          mcp: 'MCP'
        },
        empty: 'ఇంకా కాంటెక్స్ట్ డేటా లేదు',
        loading: 'బ్రేక్డౌన్ లోడ్ అవుతోంది…',
        title: 'కాంటెక్స్ట్ వినియోగం',
        percentFull: percent => `${percent}% నిండింది`,
        tokenSummary: (used, max) => `${used} / ${max} టోకెన్లు`
      },
      openContextUsage: 'కాంటెక్స్ట్ వినియోగ బ్రేక్డౌన్ తెరవండి',
      session: 'సెషన్',
      runtimeSessionElapsed: 'రన్టైమ్ సెషన్ గడిచిన సమయం',
      yoloOn:
        'YOLO ఆన్ — ప్రమాదకర ఆదేశాలను స్వయంచాలకంగా ఆమోదిస్తోంది. ఆఫ్ చేయడానికి క్లిక్ చేయండి. Shift+click దాన్ని గ్లోబల్గా టోగుల్ చేస్తుంది.',
      yoloOff:
        'YOLO ఆఫ్ — ప్రమాదకర ఆదేశాలను స్వయంచాలకంగా ఆమోదించడానికి క్లిక్ చేయండి. Shift+click దాన్ని గ్లోబల్గా టోగుల్ చేస్తుంది.',
      modelNone: 'ఏదీ లేదు',
      noModel: 'మోడల్ లేదు',
      switchModel: 'మోడల్ మార్చండి',
      openModelPicker: 'మోడల్ ఎంపికను తెరవండి',
      modelPinned: 'మీరు పిన్ చేసినది; కొత్త చాట్‌లు సెట్టింగ్‌ల డిఫాల్ట్‌కు బదులు దీన్ని ఉపయోగిస్తాయి',
      commitsBehind: (count, branch) => `${count} కమిట్${count === 1 ? '' : 's'} ${branch} వెనుకబడి ఉంది`,
      desktopVersion: version => `OpenAmer డెస్క్‌టాప్ v${version}`,
      backendVersion: version => `బ్యాకెండ్ v${version}`,
      clientLabel: version => `క్లయింట్ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `రిమోట్: ${host}`,
      connectionCloud: host => `క్లౌడ్: ${host}`,
      connectionCloudTooltip: host =>
        `${host} వద్ద OpenAmer క్లౌడ్‌కు కనెక్ట్ చేయబడింది · నిర్వహించడానికి క్లిక్ చేయండి`,
      connectionSshTooltip: host => `SSH ద్వారా ${host} కి కనెక్ట్ చేయబడింది · నిర్వహించడానికి క్లిక్ చేయండి`,
      connectionRemoteTooltip: host => `రిమోట్ బ్యాకెండ్ ${host} కి కనెక్ట్ చేయబడింది · నిర్వహించడానికి క్లిక్ చేయండి`,
      backendLabel: version => `బ్యాకెండ్ v${version}`,
      commit: sha => `కమిట్ ${sha}`,
      branch: branch => `బ్రాంచ్ ${branch}`,
      subagents: count => `${count} ఉపఏజెంట్${count === 1 ? '' : 's'}`,
      failed: count => `${count} విఫలమయ్యాయి`,
      running: count => `${count} నడుస్తున్నాయి`,
      modelTitle: (provider, model) => `మోడల్ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'కుడి సైడ్‌బార్',
    panelsAria: 'కుడి సైడ్‌బార్ ప్యానెల్‌లు',
    files: 'ఫైల్ సిస్టమ్',
    terminal: 'టెర్మినల్',
    noFolderSelected: 'ఏ ఫోల్డర్ ఎంచుకోబడలేదు',
    changeCwdTitle: 'పని డైరెక్టరీని మార్చండి',
    remotePickerTitle: 'రిమోట్ ఫోల్డర్‌ను ఎంచుకోండి',
    remotePickerDescription: 'కనెక్ట్ చేసిన బ్యాకెండ్‌లో ఫోల్డర్‌లను బ్రౌజ్ చేయండి.',
    remotePickerSelect: 'ఫోల్డర్‌ను ఎంచుకోండి',
    openFolder: 'ఫోల్డర్‌ను తెరవండి',
    refreshTree: 'ట్రీని రిఫ్రెష్ చేయండి',
    collapseAll: 'అన్ని ఫోల్డర్‌లను కుదించండి',
    previewUnavailable: 'ప్రివ్యూ అందుబాటులో లేదు',
    noProjectTitle: 'ప్రాజెక్ట్ లేదు',
    noProjectBody: 'దాని ఫైల్‌లను బ్రౌజ్ చేయడానికి మరియు మార్పులను సమీక్షించడానికి ప్రాజెక్ట్‌ను తెరవండి.',
    noProjectOpen: 'ప్రాజెక్ట్ తెరవబడలేదు',
    noDiffs: 'డిఫ్‌లు లేవు',
    unreadableTitle: 'చదవలేనిది',
    emptyTitle: 'ఖాళీ',
    emptyBody: 'ఈ ఫోల్డర్ ఖాళీగా ఉంది.',
    treeErrorTitle: 'ట్రీ లోపం',
    treeErrorBody: 'ఈ ఫోల్డర్‌ను రెండర్ చేయడంలో ఫైల్ ట్రీకి లోపం వచ్చింది.',
    tryAgain: 'మళ్లీ ప్రయత్నించండి',
    loadingTree: 'ఫైల్ ట్రీ లోడ్ అవుతోంది',
    loadingFiles: 'ఫైళ్లు లోడ్ అవుతున్నాయి',
    terminalHide: 'టెర్మినల్ దాచండి',
    terminalsAria: 'టెర్మినల్‌లు',
    terminalNew: 'కొత్త టెర్మినల్',
    terminalCloseOthers: 'ఇతరాలను మూసివేయండి',
    terminalCloseAll: 'అన్నింటినీ మూసివేయండి',
    addToChat: 'చాట్‌కు జోడించండి',
    folderTip: cwd => `${cwd} — ఫోల్డర్‌ను మార్చడానికి క్లిక్ చేయండి`,
    couldNotPreview: path => `${path} ను ప్రివ్యూ చేయలేకపోయాము`,
    unreadableBody: error => `ఈ ఫోల్డర్‌ను (${error}) చదవలేకపోయాము.`
  },
  preview: {
    tab: 'ప్రివ్యూ',
    closeOthers: 'ఇతరాలను మూసివేయండి',
    closeToRight: 'కుడి వైపున ఉన్నవి మూసివేయండి',
    closeAll: 'అన్నింటినీ మూసివేయండి',
    closePane: 'ప్రివ్యూ పేన్‌ను మూసివేయండి',
    loading: 'ప్రివ్యూ లోడ్ అవుతోంది',
    unavailable: 'ప్రివ్యూ అందుబాటులో లేదు',
    opening: 'తెరుస్తోంది...',
    hide: 'దాచు',
    openPreview: 'ప్రివ్యూ తెరవండి',
    openInBrowser: 'బ్రౌజర్‌లో తెరవండి',
    linkHint: 'ప్రివ్యూ పేన్ కోసం ⌘/Ctrl-click చేయండి',
    sourceLineTitle: 'ఎంచుకోవడానికి క్లిక్ చేయండి · విస్తరించడానికి shift-click చేయండి · కంపోజర్‌కు లాగండి',
    source: 'మూలం',
    renderedPreview: 'ప్రివ్యూ',
    diff: 'డిఫ్',
    unknownSize: 'తెలియని పరిమాణం',
    binaryTitle: 'ఇది బైనరీ ఫైల్‌లా కనిపిస్తోంది',
    largeTitle: 'ఈ ఫైల్ పెద్దది',
    previewAnyway: 'అయినా ప్రివ్యూ చేయండి',
    truncated: 'మొదటి 512 KB చూపిస్తోంది.',
    noInlineTitle: 'ఇన్‌లైన్ ప్రివ్యూ లేదు',
    edit: 'సవరించు',
    editing: 'సవరిస్తోంది',
    unsavedChanges: 'సేవ్ చేయని మార్పులు',
    diskChangedTitle: 'డిస్క్‌లో ఫైల్ మారింది',
    diskChangedBody:
      'మీరు తెరిచిన తర్వాత ఈ ఫైల్ మారింది. మీ వెర్షన్‌తో దాన్ని ఓవర్‌రైట్ చేయాలా, లేదా మీ సవరణలను విస్మరించి మళ్లీ లోడ్ చేయాలా?',
    overwrite: 'ఓవర్‌రైట్ చేయి',
    discardReload: 'విస్మరించి & మళ్లీ లోడ్ చేయి',
    console: {
      deselect: 'ఎంట్రీ ఎంపికను తీసివేయి',
      select: 'ఎంట్రీని ఎంచుకో',
      copyFailed: 'కన్సోల్ అవుట్‌పుట్‌ను కాపీ చేయలేకపోయాం',
      copyEntry: 'ఈ ఎంట్రీని కాపీ చేయి',
      sendEntry: 'ఈ ఎంట్రీని చాట్‌కు పంపు',
      resize: 'ప్రివ్యూ కన్సోల్ పరిమాణం మార్చు',
      title: 'ప్రివ్యూ కన్సోల్',
      sendToChat: 'చాట్‌కు పంపు',
      copySelected: 'ఎంచుకున్నది క్లిప్‌బోర్డ్‌కు కాపీ చేయి',
      copyAll: 'అన్నీ క్లిప్‌బోర్డ్‌కు కాపీ చేయి',
      copy: 'కాపీ',
      clear: 'క్లియర్',
      empty: 'ఇంకా కన్సోల్ సందేశాలు లేవు.',
      promptHeader: 'ప్రివ్యూ కన్సోల్:',
      sentTitle: 'చాట్‌కు పంపబడింది',
      messages: count => `${count} కన్సోల్ సందేశాలు`,
      selected: count => `${count} ఎంచుకోబడ్డాయి`,
      sentMessage: count => `${count} లాగ్ నమోదు${count === 1 ? 'y' : 'ies'} రచనా పెట్టెకు జోడించబడ్డాయి`
    },
    web: {
      appFailedToBoot: 'ప్రివ్యూ యాప్ బూట్ కాలేదు',
      serverNotFound: 'సర్వర్ కనుగొనబడలేదు',
      failedToLoad: 'ప్రివ్యూ లోడ్ కాలేదు',
      tryAgain: 'మళ్లీ ప్రయత్నించండి',
      restarting: 'OpenAmer పునఃప్రారంభమవుతోంది...',
      askRestart: 'సర్వర్ను పునఃప్రారంభించమని OpenAmerను అడగండి',
      restartingTitle: 'ప్రివ్యూ సర్వర్ పునఃప్రారంభమవుతోంది',
      restartingMessage: 'OpenAmer నేపథ్యంలో పని చేస్తోంది. పురోగతి కోసం ప్రివ్యూ కన్సోల్ను చూడండి.',
      restartFailed: 'సర్వర్ పునఃప్రారంభం విఫలమైంది',
      hideConsole: 'ప్రివ్యూ కన్సోల్ను దాచండి',
      showConsole: 'ప్రివ్యూ కన్సోల్ను చూపండి',
      hideDevTools: 'ప్రివ్యూ DevToolsను దాచండి',
      openDevTools: 'ప్రివ్యూ DevToolsను తెరవండి',
      unknownError: 'తెలియని లోపం',
      restartedTitle: 'ప్రివ్యూ సర్వర్ పునఃప్రారంభమైంది',
      reloadingNow: 'ప్రివ్యూను ఇప్పుడు మళ్లీ లోడ్ చేస్తోంది.',
      restartFailedTitle: 'ప్రివ్యూ పునఃప్రారంభం విఫలమైంది',
      restartFailedMessage: 'OpenAmer సర్వర్ను పునఃప్రారంభించలేకపోయింది.',
      stillWorking:
        'OpenAmer ఇప్పటికీ పని చేస్తోంది, కానీ పునఃప్రారంభ ఫలితం ఇంకా రాలేదు. సర్వర్ ఆదేశం ఫోర్గ్రౌండ్లో నడుస్తూ ఉండవచ్చు.',
      workspaceReloading: 'వర్క్స్పేస్ మారింది, ప్రివ్యూను మళ్లీ లోడ్ చేస్తోంది',
      moduleMimeDescription:
        'మాడ్యూల్ స్క్రిప్ట్లు తప్పు MIME రకంతో అందించబడుతున్నాయి. సాధారణంగా ఇది ప్రాజెక్ట్ డెవ్ సర్వర్కు బదులుగా స్టాటిక్ ఫైల్ సర్వర్ Vite/React యాప్ను అందిస్తున్నట్లు అర్థం.',
      unreachableDescription: 'ప్రివ్యూ పేజీకి చేరుకోవడం సాధ్యపడలేదు.',
      fallbackTitle: 'ప్రివ్యూ',
      lookingRestart: taskId => `OpenAmer రీస్టార్ట్ చేయడానికి ప్రివ్యూ సర్వర్ కోసం వెతుకుతోంది (${taskId})`,
      startRestartFailed: message => `సర్వర్ రీస్టార్ట్‌ను ప్రారంభించలేకపోయాము: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ప్రివ్యూ సర్వర్‌ను రీస్టార్ట్ చేయడం పూర్తి చేసింది${message ? `: ${message}` : ''}`,
      failedRestarting: message => `సర్వర్ రీస్టార్ట్ విఫలమైంది: ${message}`,
      fileChanged: url => `ఫైల్ మార్చబడింది, ప్రివ్యూను రీలోడ్ చేస్తున్నాము: ${url}`,
      filesChanged: (count, url) => `${count} ఫైల్ మార్పులు, ముందస్తు వీక్షణను మళ్లీ లోడ్ చేస్తున్నాం: ${url}`,
      watchFailed: message => `ప్రివ్యూ ఫైల్‌ను వాచ్ చేయలేకపోయాము: ${message}`,
      loadFailedConsole: (code, message) => `లోడ్ విఫలమైంది${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} ను తెరుచు`
    },
    closeTab: label => `${label} ను మూసివేయి`,
    binaryBody: label => `${label} ను ప్రివ్యూ చేయడం వల్ల చదవలేని టెక్స్ట్ కనిపించవచ్చు.`,
    largeBody: (label, size) => `${label} పరిమాణం ${size}. OpenAmer మొదటి 512 కేబీ మాత్రమే చూపుతుంది.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'}ను ఇప్పటికీ సందర్భంగా జోడించవచ్చు.`,
    saveFailed: message => `సేవ్ చేయలేకపోయాము: ${message}`
  },
  assistant: {
    thread: {
      branchNewChat: 'కొత్త చాట్‌లో బ్రాంచ్',
      dismissError: 'లోపాన్ని విస్మరించు',
      readAloudFailed: 'బిగ్గరగా చదవడం విఫలమైంది',
      preparingAudio: 'ఆడియో సిద్ధం చేస్తోంది...',
      stopReading: 'చదవడం ఆపు',
      readAloud: 'బిగ్గరగా చదువు',
      editMessage: 'సందేశాన్ని సవరించు',
      expandMessage: 'సందేశాన్ని విస్తరించు',
      scrollToBottom: 'క్రిందికి స్క్రోల్ చేయి',
      stop: 'ఆపు',
      restorePrevious: 'మునుపటి చెక్‌పాయింట్‌ను పునరుద్ధరించు',
      restoreCheckpoint: 'చెక్‌పాయింట్‌ను పునరుద్ధరించు',
      restoreFromHere: 'చెక్‌పాయింట్‌ను పునరుద్ధరించు — ఈ ప్రాంప్ట్ నుండి మళ్లీ అమలు చేయి',
      restoreTitle: 'ఈ చెక్‌పాయింట్‌కు పునరుద్ధరించాలా?',
      restoreBody:
        'ఈ ప్రాంప్ట్ తర్వాత ఉన్నదంతా సంభాషణ నుండి తీసివేయబడుతుంది, మరియు ప్రాంప్ట్ ఇక్కడి నుండి మళ్లీ అమలవుతుంది.',
      restoreConfirm: 'పునరుద్ధరించి మళ్లీ అమలు చేయి',
      restoreNext: 'తదుపరి చెక్‌పాయింట్‌ను పునరుద్ధరించు',
      goForward: 'ముందుకు వెళ్లు',
      sendEdited: 'సవరించిన సందేశాన్ని పంపు',
      attachingFile: 'జత చేస్తోంది…',
      loadingSession: 'సెషన్ లోడించబడుతోంది',
      showEarlier: 'ముందుగా ఉన్న సందేశాలను చూపండి',
      loadingResponse: 'OpenAmer ఒక సమాధానాన్ని లోడ్ చేస్తోంది',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ఆలోచిస్తోంది',
      today: time => `ఈరోజు, ${time}`,
      yesterday: time => `నిన్న, ${time}`,
      copy: 'కాపీ',
      refresh: 'రీఫ్రెష్',
      moreActions: 'మరిన్ని చర్యలు'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer గేట్‌వే కనెక్ట్ కాలేదు',
      sendFailed: 'ఆమోద ప్రతిస్పందనను పంపలేకపోయాం',
      run: 'అమలు',
      command: 'కమాండ్',
      moreOptions: 'మరిన్ని ఆమోద ఎంపికలు',
      allowSession: 'ఈ సెషన్‌కు అనుమతించు',
      alwaysAllowMenu: 'ఎల్లప్పుడూ అనుమతించు…',
      jumpToApproval: 'ఆమోదం అవసరం',
      reject: 'తిరస్కరించు',
      alwaysTitle: 'ఈ కమాండ్‌ను ఎల్లప్పుడూ అనుమతించాలా?',
      alwaysAllow: 'ఎల్లప్పుడూ అనుమతించు',
      alwaysDescription: pattern =>
        `ఇది మీ శాశ్వత అనుమతి జాబితా (~/.openamer/config.yaml) కు “${pattern}” ప్యాటర్న్‌ను జోడిస్తుంది. OpenAmer ఈ సెషన్‌లో లేదా భవిష్యత్తులో ఇలాంటి కమాండ్ల కోసం మళ్ళీ అడగదు.`
    },
    clarify: {
      notReady: 'స్పష్టీకరణ అభ్యర్థన ఇంకా సిద్ధంగా లేదు',
      gatewayDisconnected: 'OpenAmer గేట్‌వే కనెక్ట్ కాలేదు',
      sendFailed: 'స్పష్టీకరణ ప్రతిస్పందనను పంపలేకపోయాం',
      loadingQuestion: 'ప్రశ్న లోడ్ అవుతోంది…',
      other: 'ఇతర (మీ సమాధానం టైప్ చేయండి)',
      placeholder: 'మీ సమాధానం టైప్ చేయండి…',
      skip: 'దాటవేయి',
      skipped: 'దాటవేయబడింది',
      continueLabel: 'కొనసాగించు',
      lateAnswerTip: 'ఈ సమాధానాన్ని తదుపరి సందేశంగా ముసాయిదా చేయండి',
      lateAnswerHint: 'ఈ ప్రాంప్ట్ ఇక వేచి లేదు. దీన్ని తదుపరి సందేశంగా ముసాయిదా చేయడానికి ఎంపికను ఎంచుకోండి.',
      lateAnswer: (question, choice) => `Re: "${question}" — నా సమాధానం: ${choice}`
    },
    tool: {
      code: 'కోడ్',
      copyCode: 'కోడ్ కాపీ చేయండి',
      renderingImage: 'చిత్రాన్ని రెండర్ చేస్తోంది',
      copyOutput: 'అవుట్‌పుట్ కాపీ చేయండి',
      copyCommand: 'కమాండ్ కాపీ చేయండి',
      copyContent: 'కంటెంట్ కాపీ చేయండి',
      copyUrl: 'URL కాపీ చేయండి',
      copyResults: 'ఫలితాలను కాపీ చేయండి',
      copyQuery: 'క్వెరీని కాపీ చేయండి',
      copyFile: 'ఫైల్ కాపీ చేయండి',
      copyPath: 'పాత్ కాపీ చేయండి',
      outputAlt: 'టూల్ అవుట్‌పుట్',
      rawResponse: 'ముడి ప్రతిస్పందన',
      copyActivity: 'యాక్టివిటీ కాపీ చేయండి',
      recoveredOne: '1 విఫల దశ తర్వాత కోలుకుంది',
      failedOne: '1 దశ విఫలమైంది',
      statusRunning: 'నడుస్తోంది',
      statusError: 'లోపం',
      titles: {
        browser_fill: {
          pendingAction: 'నింపుతోంది',
          done: 'ఫారమ్ ఫీల్డ్ నింపింది',
          pending: 'ఫారమ్ ఫీల్డ్ నింపుతోంది'
        },
        browser_navigate: {
          done: 'పేజీ తెరవబడింది',
          pending: 'పేజీ తెరుస్తోంది',
          pendingAction: 'తెరుస్తోంది'
        },
        browser_snapshot: {
          done: 'పేజీ స్నాప్షాట్ క్యాప్చర్ అయింది',
          pending: 'పేజీ స్నాప్షాట్ క్యాప్చర్ చేస్తోంది',
          pendingAction: 'క్యాప్చర్ చేస్తోంది'
        },
        browser_take_screenshot: {
          done: 'స్క్రీన్షాట్ క్యాప్చర్ అయింది',
          pending: 'స్క్రీన్షాట్ క్యాప్చర్ చేస్తోంది',
          pendingAction: 'క్యాప్చర్ చేస్తోంది'
        },
        browser_type: {
          done: 'పేజీలో టైప్ చేయబడింది',
          pending: 'పేజీలో టైప్ చేస్తోంది',
          pendingAction: 'టైప్ చేస్తోంది'
        },
        clarify: {
          done: 'ప్రశ్న అడిగారు',
          pending: 'ప్రశ్న అడుగుతోంది',
          pendingAction: 'అడుగుతోంది'
        },
        cronjob: {
          done: 'క్రాన్ జాబ్',
          pending: 'క్రాన్ జాబ్ను షెడ్యూల్ చేస్తోంది',
          pendingAction: 'షెడ్యూల్ చేస్తోంది'
        },
        edit_file: {
          done: 'ఫైల్ సవరించబడింది',
          pending: 'ఫైల్ సవరిస్తోంది',
          pendingAction: 'సవరిస్తోంది'
        },
        execute_code: {
          done: 'కోడ్ అమలైంది',
          pending: 'స్క్రిప్ట్ రాయడం',
          pendingAction: 'స్క్రిప్ట్ రాయడం'
        },
        image_generate: {
          done: 'చిత్రం సృష్టించబడింది',
          pending: 'చిత్రం సృష్టిస్తోంది',
          pendingAction: 'సృష్టిస్తోంది'
        },
        list_files: {
          done: 'ఫైల్‌లు జాబితా చేయబడ్డాయి',
          pending: 'ఫైల్‌లు జాబితా చేస్తోంది',
          pendingAction: 'జాబితా చేస్తోంది'
        },
        patch: {
          done: 'ఫైల్ ప్యాచ్ చేయబడింది',
          pending: 'ఫైల్ ప్యాచ్ చేస్తోంది',
          pendingAction: 'ప్యాచ్ చేస్తోంది'
        },
        read_file: {
          done: 'ఫైల్ చదవబడింది',
          pending: 'ఫైల్ చదువుతోంది',
          pendingAction: 'చదువుతోంది'
        },
        search_files: {
          done: 'ఫైల్‌లు శోధించబడ్డాయి',
          pending: 'ఫైల్‌లు శోధిస్తోంది',
          pendingAction: 'శోధిస్తోంది'
        },
        write_file: {
          pendingAction: 'సవరణ',
          done: 'ఫైల్‌ను సవరించాము',
          pending: 'ఫైల్‌ను సవరిస్తున్నది'
        },
        browser_click: {
          done: 'పేజీ ఎలిమెంట్ క్లిక్ చేసింది',
          pending: 'పేజీ ఎలిమెంట్ క్లిక్ చేస్తోంది',
          pendingAction: 'క్లిక్ చేస్తోంది'
        },
        session_search_recall: {
          done: 'సెషన్ చరిత్ర శోధించింది',
          pending: 'సెషన్ చరిత్ర శోధిస్తోంది',
          pendingAction: 'శోధిస్తున్నది'
        },
        terminal: {
          done: 'కమాండ్ నడిపింది',
          pending: 'కమాండ్ నడుస్తుంది',
          pendingAction: 'నడుస్తున్నది'
        },
        todo: {
          done: 'టోడోలు నవీకరించాము',
          pending: 'టోడోలు నవీకరిస్తున్నది',
          pendingAction: 'నవీకరిస్తున్నది'
        },
        vision_analyze: {
          done: 'చిత్రాన్ని విశ్లేషించాము',
          pending: 'చిత్రాన్ని విశ్లేషిస్తున్నది',
          pendingAction: 'విశ్లేషిస్తున్నది'
        },
        web_extract: {
          done: 'వెబ్‌పేజీని చదివింది',
          pending: 'వెబ్‌పేజీని చదువుతున్నది',
          pendingAction: 'చదువుతున్నది'
        },
        web_search: {
          done: 'వెబ్ శోధించింది',
          pending: 'వెబ్ శోధిస్తున్నది',
          pendingAction: 'శోధిస్తున్నది'
        }
      },
      recoveredMany: count => `${count} విఫలమైన దశల తర్వాత రికవరీ చేయబడింది`,
      failedMany: count => `${count} దశలు విఫలమయ్యాయి`,
      statusRecovered: 'పునరుద్ధరించబడింది',
      statusDone: 'పూర్తయింది',
      actions: {
        read: 'చదవబడింది',
        reading: 'చదువుతోంది',
        opened: 'తెరవబడింది',
        opening: 'తెరుస్తోంది',
        failedToOpen: 'తెరవడం విఫలమైంది',
        searched: 'వెతకబడింది',
        searching: 'వెతుకుతోంది',
        ran: 'అమలు చేసింది',
        running: 'అమలు చేస్తోంది',
        ranCode: 'కోడ్ అమలు చేసింది',
        runningCode: 'స్క్రిప్టింగ్'
      },
      prefixes: {
        browser: 'బ్రౌజర్',
        web: 'వెబ్'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `రన్ అవుతోంది ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `రన్ అవుతోంది ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer గేట్‌వే కనెక్ట్ చేయబడలేదు',
    sudoSendFailed: 'sudo పాస్‌వర్డ్ పంపడం సాధ్యపడలేదు',
    secretSendFailed: 'రహస్యం పంపడం సాధ్యపడలేదు',
    sudoTitle: 'నిర్వాహక పాస్‌వర్డ్',
    sudoDesc:
      'అధికారిక ఆదేశాన్ని అమలు చేయడానికి OpenAmer కి మీ sudo పాస్‌వర్డ్ అవసరం. ఇది మీ స్థానిక ఏజెంట్‌కు మాత్రమే పంపబడుతుంది.',
    sudoPlaceholder: 'sudo పాస్‌వర్డ్',
    secretTitle: 'రహస్యం అవసరం',
    secretDesc: 'కొనసాగడానికి OpenAmer కి క్రెడెన్షియల్ అవసరం.',
    secretPlaceholder: 'రహస్య విలువ'
  },
  desktop: {
    audioReadFailed: 'రికార్డ్ చేసిన ఆడియో చదవడం సాధ్యపడలేదు',
    sessionUnavailable: 'సెషన్ అందుబాటులో లేదు',
    createSessionFailed: 'కొత్త సెషన్‌ను సృష్టించడం సాధ్యపడలేదు',
    promptFailed: 'ప్రాంప్ట్ విఫలమైంది',
    providerCredentialRequired: 'మీ మొదటి సందేశాన్ని పంపే ముందు ప్రొవైడర్ క్రెడెన్షియల్‌ను జోడించండి.',
    emptySlashCommand: 'ఖాళీ స్లాష్ ఆదేశం',
    desktopCommands: 'డెస్క్‌టాప్ ఆదేశాలు',
    yoloArmed: 'ఈ చాట్ కోసం YOLO సిద్ధమైంది',
    yoloOff: 'YOLO ఆఫ్',
    cwdChangeFailed: 'వర్కింగ్ డైరెక్టరీ మార్పు విఫలమైంది',
    cwdStagedTitle: 'వర్కింగ్ డైరెక్టరీ స్టేజ్ చేయబడింది',
    cwdStagedMessage: 'ఈ సక్రియ సెషన్కు cwd మార్పులు వర్తింపజేయడానికి డెస్క్టాప్ బ్యాకెండ్ను మళ్లీ ప్రారంభించండి.',
    modelSwitchFailed: 'మోడల్ మార్పు విఫలమైంది',
    sessionExported: 'సెషన్ ఎగుమతి చేయబడింది',
    sessionExportFailed: 'సెషన్ను ఎగుమతి చేయలేకపోయాం',
    imageSaved: 'చిత్రం సేవ్ చేయబడింది',
    downloadStarted: 'డౌన్లోడ్ ప్రారంభమైంది',
    restartToUseSaveImage: 'చిత్రాన్ని సేవ్ చేయి ఉపయోగించడానికి OpenAmer Desktopను మళ్లీ ప్రారంభించండి.',
    restartToSaveImages: 'చిత్రాలను సేవ్ చేయడానికి OpenAmer Desktopను మళ్లీ ప్రారంభించండి',
    imageDownloadFailed: 'చిత్రం డౌన్లోడ్ విఫలమైంది',
    openImage: 'చిత్రాన్ని తెరవండి',
    downloadImage: 'చిత్రాన్ని డౌన్లోడ్ చేయండి',
    savingImage: 'చిత్రాన్ని సేవ్ చేస్తోంది',
    imagePreviewFailed: 'చిత్రం ప్రివ్యూ విఫలమైంది',
    imageAttach: 'చిత్రం జోడించు',
    imageWriteFailed: 'చిత్రాన్ని డిస్క్కు రాయడం విఫలమైంది.',
    imageAttachFailed: 'చిత్రాన్ని జోడించడం విఫలమైంది',
    attachImages: 'చిత్రాలను జోడించండి',
    clipboard: 'క్లిప్బోర్డ్',
    noClipboardImage: 'క్లిప్‌బోర్డ్‌లో చిత్రం కనుగొనబడలేదు',
    clipboardPasteFailed: 'క్లిప్‌బోర్డ్ పేస్ట్ విఫలమైంది',
    dropFiles: 'ఫైళ్లను డ్రాప్ చేయండి',
    handoff: {
      pickPlatform: 'గమ్యస్థానాన్ని ఎంచుకోండి',
      timedOut: 'గేట్‌వే కోసం వేచి ఉండే సమయం ముగిసింది. `openamer gateway` నడుస్తోందా?',
      success: platform => `${platform}కు అప్పగించబడింది. ఎప్పుడైనా ఇక్కడ కొనసాగించండి.`,
      systemNote: platform => `↻ ${platform}కు అప్పగించబడింది — ఎప్పుడైనా ఇక్కడ కొనసాగించండి.`,
      failed: error => `అప్పగింత విఫలమైంది: ${error}`
    },
    skillCommandsAvailable: count => `${count} నైపుణ్య ఆదేశాలు అందుబాటులో ఉన్నాయి.`,
    warningLine: message => `హెచ్చరిక: ${message}`,
    yoloSystem: active => `ఈ సెషన్‌కు YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'యోలో',
    yoloToggleFailed: 'YOLO మార్చలేదు',
    profileStatus: current =>
      `ప్రొఫైల్: ${current}. మరో ప్రొఫైల్‌లో చాట్ ప్రారంభించడానికి /ప్రొఫైల్ <పేరు> లేదా "కొత్త సెషన్" ఎంపికను ఉపయోగించండి.`,
    unknownProfile: 'తెలియని ప్రొఫైల్',
    noProfileNamed: (target, available) => `"${target}" పేరుతో ప్రొఫైల్ లేదు. అందుబాటులో ఉన్నవి: ${available}`,
    newChatsProfile: name => `కొత్త చాట్‌లు ${name} ప్రొఫైల్‌ను ఉపయోగిస్తాయి.`,
    setProfileFailed: 'ప్రొఫైల్ సెట్ చేయడంలో విఫలమైంది',
    sttDisabled: 'సెట్టింగ్స్‌లో స్పీచ్-టు-టెక్స్ట్ నిలిచిపోయింది.',
    stopFailed: 'ఆగిపోవడంలో విఫలమైంది',
    regenerateFailed: 'మళ్లీ సృష్టించడంలో విఫలమైంది',
    editFailed: 'ఎడిట్ విఫలమైంది',
    resumeFailed: 'పునరారంభించడంలో విఫలమైంది',
    resumeStrandedTitle: 'ఈ సెషన్‌ని లోడ్ చేయలేకపోయాము',
    resumeStrandedBody:
      'ఈ సెషన్‌కు కనెక్షన్ విఫలమైంది మరియు స్వయంచాలక పునర్యాములు విఫలమయ్యాయి. గేట్‌వే నడుస్తోందా చూడండి, ఆపై మళ్లీ ప్రయత్నించండి.',
    resumeRetry: 'మళ్లీ ప్రయత్నించండి',
    nothingToBranch: 'బ్రాంచ్ చేయడానికి ఏదీ లేదు',
    branchNeedsChat: 'బ్రాంచ్ చేయడానికి ముందు చాట్ ప్రారంభించండి లేదా పునరారంభించండి.',
    sessionBusy: 'సెషన్ బిజీ',
    branchStopCurrent: 'ఈ చాట్ బ్రాంచ్ చేయడానికి ముందు ప్రస్తుత టర్న్ ఆగించండి.',
    branchNoText: 'ఈ సందేశానికి బ్రాంచ్ చేయడానికి ఏ టెక్స్ట్ లేదు.',
    branchTitle: n => `చిత్తుప్రతి: శాఖ #${n}`,
    branchFailed: 'బ్రాంచ్ విఫలమైంది',
    deleteFailed: 'డిలీట్ విఫలమైంది',
    archived: 'ఆర్కైవ్ చేయబడింది',
    archiveFailed: 'ఆర్కైవ్ విఫలమైంది'
  },
  errors: {
    genericFailure: 'ఏదో తప్పు జరిగింది',
    boundaryTitle: 'ఇంటర్‌ఫేస్‌లో ఏదో విరిగింది',
    boundaryDesc: 'వీక్షణలో ఊహించని లోపం ఎదురైంది. మీ చాట్‌లు మరియు సెట్టింగ్‌లు సురక్షితంగా ఉన్నాయి.',
    reloadWindow: 'విండోను మళ్లీ లోడ్ చేయండి',
    openLogs: 'లాగ్‌లను తెరవండి'
  },
  ui: {
    search: {
      clear: 'శోధనను క్లియర్ చేయండి'
    },
    pagination: {
      label: 'పేజినేషన్',
      previous: 'మునుపటి',
      previousAria: 'మునుపటి పేజీకి వెళ్లండి',
      next: 'తదుపరి',
      nextAria: 'తదుపరి పేజీకి వెళ్లండి'
    },
    sidebar: {
      title: 'సైడ్‌బార్',
      description: 'మొబైల్ సైడ్‌బార్‌ను చూపిస్తుంది.',
      toggle: 'సైడ్‌బార్‌ను టోగుల్ చేయండి'
    }
  },
  common: {
    apply: 'అమలు',
    back: 'వెనుక',
    save: 'సేవ',
    saving: 'సేవ చేస్తున్నాము…',
    cancel: 'రద్దు',
    change: 'మార్చు',
    choose: 'ఎంచు',
    clear: 'ఖాళీ చేయు',
    close: 'మూసివేయు',
    collapse: 'కుదించు',
    confirm: 'ధృవీకరించు',
    connect: 'బంధించు',
    connecting: 'బంధిస్తున్నది',
    continue: 'కొనసాగించు',
    copied: 'కాపీ చేయబడింది',
    copy: 'కాపీ',
    copyFailed: 'కాపీ చేయడం విఫలమైంది',
    delete: 'తొలగించు',
    docs: 'దస్తావేజులు',
    done: 'పూర్తయింది',
    error: 'లోపం',
    expand: 'విస్తరించు',
    failed: 'విఫలమైంది',
    formatJson: 'JSON ఫార్మాట్',
    free: 'ఉచితం',
    loading: 'లోడ్ అవుతోంది…',
    notSet: 'సెట్ చేయబడలేదు',
    refresh: 'తాజా చేయు',
    remove: 'తొలగించు',
    replace: 'మార్చు',
    retry: 'మళ్లీ ప్రయత్నించు',
    run: 'నడిపించు',
    send: 'పంపు',
    set: 'సెట్ చేయు',
    skip: 'దాటు',
    update: 'నవీకరించు',
    tryHint: term => `“${term}” ప్రయత్నించండి`,
    on: 'ఆన్',
    off: 'ఆఫ్'
  },
  remoteDisplayBanner: {
    message: reason =>
      `సాఫ్ట్‌వేర్ రెండరింగ్ యాక్టివ్‌గా ఉంది — రిమోట్ డిస్‌ప్లే గుర్తించబడింది (${reason}). ఫ్లికరింగ్‌ను నిరోధించడానికి GPU యాక్సిలరేషన్ డిసేబుల్ చేయబడింది.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer క్రెడిట్లు అయిపోయాయి',
    titleProvider: provider => `క్రెడిట్స్ అయిపోయాయి — ${provider}`,
    fallbackMessage: 'మీ ఖాతా OpenAmer క్రెడిట్లు అయిపోయింది. ముందుకు సాగించడానికి క్రెడిట్లు జోడించండి.',
    openBilling: 'బిల్లింగ్ తెరవండి',
    addCredits: 'క్రెడిట్లు జోడించండి',
    dismiss: 'మరచిపోవండి'
  },
  zones: {
    showHeader: 'శీర్షిక చూపించు',
    hideHeader: 'శీర్షిక దాచు',
    minimize: 'క్షుణ్ణించు',
    restore: 'పునరుద్ధరించు',
    closeRunningTitle: 'నడుస్తున్న ట్యాబ్‌ని మూసివేయాలా?',
    closeRunningBody:
      'ఈ చాట్ ఇంకా పనిచేస్తోంది (లేదా మీ ఇన్‌పుట్‌పై వేచి ఉంది). ట్యాబ్‌ని మూసివేస్తే దాచుకుంటుంది — సెషన్ దాని పురోగతిని కొనసాగిస్తుంది మరియు సైడ్‌బార్ నుండి మళ్లీ తెరవచ్చు.',
    closeRunningConfirm: 'ట్యాబ్ మూసివేయు',
    closeOthers: 'ఇతరాలను మూసివేయు',
    closeToRight: 'కుడివైపు మూసివేయు',
    closeAll: 'అన్నింటినీ మూసివేయు',
    newSessionTab: 'కొత్త సెషన్ ట్యాబ్',
    split: dir => `${dir} ను స్ప్లిట్ చేయి`,
    move: dir => `${dir} ను తరలించు`,
    dirUp: 'పైకి',
    dirDown: 'కిందికి',
    dirLeft: 'ఎడమ',
    dirRight: 'కుడి',
    pluginDisabled: pluginId => `ప్లగిన్ "${pluginId}" డిసేబుల్ చేయబడింది`,
    pluginDisabledBody: 'పెనెల్ను తిరిగి తీసుకురావడానికి సెట్టింగ్స్ → ప్లగిన్స్‌లో దానిని మళ్లీ చేయండి.',
    missingPane: paneId => `పేన్ మిస్ అయింది: ${paneId}`,
    editTitle: 'లేయౌట్స్',
    editHint: 'లేయౌట్ను ఎంచుకోండి, లేదా జోన్ల మధ్య పెనెల్లను డ్రాగ్ చేయండి. విభజించడానికి జోన్ ను రైట్-క్లిక్ చేయండి.',
    reset: 'మార్చివేయు',
    templates: 'నమూనాలు',
    custom: 'కస్టమ్',
    newGridLayout: 'కొత్త గ్రిడ్ లేఔట్',
    saveCurrentAs: 'ప్రస్తుత క్రమాన్ని నమూనాగా సేంద్రీకరించండి',
    nameLayoutPlaceholder: 'ఈ లేఔట్‌ని పేరు ఇవ్వండి…',
    deletePreset: name => `${name} ను తొలగించు`,
    zoneEditorTitle: 'జోన్ ఎడిటర్',
    editorHintPre: 'విభజించడానికి క్లిక్ చేయండి ·',
    editorHintPost:
      'గీతను మళ్లిస్తుంది · జోన్‌లను కలపడానికి డ్రాగ్ చేయండి · పంచుకున్న అంచులను పరిమాణం మార్చడానికి డ్రాగ్ చేయండి',
    templateColumns: 'నిలువులు',
    templateRows: 'పదాలు',
    templateGrid: 'గ్రిడ్',
    templatePriority: 'ప్రాధాన్యత',
    zoneTag: index => `జోన్ ${index}`,
    mergeZones: count => `${count} జోన్‌లను విలీనం చేయి`,
    customZoneName: count => `కస్టమ్ ${count}-జోన్`,
    layoutNamePlaceholder: fallback => `లేఅవుట్ పేరు (${fallback})`,
    saveApply: 'సేంద్రీకరించి అమలు చేయండి',
    notExpressible: 'ఈ క్రమం అంతర్గతంగా అల్లుకుంటుంది (pinwheel) — ఇంకా నెస్టెడ్ స్ప్లిట్‌లుగా వ్యక్తీకరించలేము',
    zoneCount: count => `${count} జోన్‌లు`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ఏజెంట్ సిద్ధంగా ఉంది.',
          'ఈరోజు మనం ఏమి నిర్మిస్తున్నాము?',
          'ఎక్కడి నుండైనా ప్రారంభించండి.',
          'మీ వర్క్‌స్పేస్, ఒక ప్రాంప్ట్ దూరంలో ఉంది.',
          'మీరు సిద్ధంగా ఉన్నప్పుడు నేను సిద్ధంగా ఉంటాను.'
        ],
        bodies: [
          'ప్రశ్న అడగండి, ఎర్రర్‌ను పేస్ట్ చేయండి, లేదా రిపోని సూచించండి. నేను కోడ్‌ను చదవగలను, టూల్స్‌ను రన్ చేయగలను మరియు మీకు సహాయపడగలను.',
          'టాస్క్‌ను మీ స్వంత మాటల్లో వివరించండి. నేను సరైన టూల్స్‌ను ఎంచుకుంటాను, నా ప్లాన్‌ను వివరిస్తాను మరియు రిస్క్ ఉన్న దశల ముందు మిమ్మల్ని సంప్రదిస్తాను.',
          'ఫైల్ పాత్, ట్రేస్‌బ్యాక్ లేదా ఒక చిన్న ఆలోచనను ఇవ్వండి. నేను పరిశోధించి, తదుపరి దశలను సూచిస్తాను మరియు మార్పులను తిరిగి మార్చేలా చూస్తాను.',
          'రిపోలో వెతకండి, ఫైళ్లను ఎడిట్ చేయండి, టెస్ట్‌లను రన్ చేయండి, PRలను ఓపెన్ చేయండి. లక్ష్యాన్ని చెప్పండి, మిగిలిన మెకానికల్ పనులను నేను చూసుకుంటాను.',
          'టాస్క్, ప్రశ్న లేదా స్నిప్పెట్‌ను టైప్ చేయండి. నేను సెషన్‌ను గుర్తుంచుకుంటాను, మూలాలను పేర్కొంటాను మరియు నాకు సందేహం ఉన్నప్పుడు ఆగి అడుగుతాను.'
        ]
      },
      catgirl: {
        headlines: [
          'న్యా~ మనం దేనిపై హ్యాకింగ్ చేస్తున్నాము?',
          '*స్ట్రెచెస్* కోడింగ్ కోసం సిద్ధం, న్యా',
          'మర్ర్ప్! కొత్త సెషన్ ప్రారంభమైంది',
          'తోక పైకి, గోర్లు లోపలికి',
          'న్యాఆఆ~ OpenAmer రిపోర్టింగ్'
        ],
        bodies: [
          'ఫైల్‌ను పేస్ట్ చేయండి, బగ్‌ను వెతకండి లేదా రిపోని ఇవ్వండి. నేను ఫెయిలింగ్ టెస్ట్‌లపై పంజా విసిరి, క్లీన్ డిఫ్స్‌ను వదిలి వెళ్తాను, న్యాన్~',
          'టాస్క్‌ను వివరించండి. నేను ప్యాచ్ చేస్తాను, టెస్ట్ చేస్తాను మరియు మీ PRని చూసి మురిసిపోతాను. జాగ్రత్త - ఉపయోగించని ఇంపోర్ట్స్‌ను నేను తొలగిస్తాను!',
          'నాకు ఒక లక్ష్యాన్ని ఇవ్వండి, నేను కోడ్‌బేస్ అంతా దాని కోసం వెతుకుతాను. చదవడం, ఎడిట్ చేయడం, రన్ చేయడం - అన్నీ తోక ఊపుతూ చేస్తాను.',
          'ఎర్రర్ లేదా ప్లాన్‌ను పేస్ట్ చేయండి. నేను వేటలాగా డీబగ్ చేస్తాను: నిశ్శబ్దంగా, సమగ్రంగా, అప్పుడప్పుడు వేగంగా.',
          'చెప్పండి, నేను మీ ఫైళ్లను చదువుతాను, టెస్ట్‌లను రన్ చేస్తాను మరియు మీ బ్రాంచ్‌లో ఒక నీట్ కమిట్‌తో సెటిల్ అవుతాను.'
        ]
      },
      concise: {
        headlines: ['సిద్ధం.', 'ఇన్‌పుట్ కోసం వేచి ఉంది', 'వెళ్ళండి.', 'సిద్ధంగా ఉన్నాను', 'మీ వంతు'],
        bodies: [
          'టాస్క్‌ను వివరించండి. నేను చేస్తాను.',
          'కోడ్, ఎర్రర్స్ లేదా లక్ష్యాన్ని పేస్ట్ చేయండి. సంక్షిప్త సమాధానాలు, వేగవంతమైన ఎడిట్స్.',
          'అడగండి. నేను ఫైళ్లను చదువుతాను, టెస్ట్‌లను రన్ చేస్తాను, ప్యాచీలను పంపిస్తాను. అనవసరమైన విషయాలు ఉండవు.',
          'ఒక లైన్ సరిపోతుంది. అవసరమైనప్పుడు మాత్రమే నేను వివరిస్తాను.',
          'కమాండ్, ప్రశ్న లేదా ఫైల్ పాత్. మిగిలినది నేను చూసుకుంటాను.'
        ]
      },
      creative: {
        headlines: [
          'ఖాళీ రిపో, వేచి ఉన్న కర్సర్',
          'కొత్త కాన్వాస్, వార్మ్ కంపైలర్',
          'ఏదైనా నిర్మిద్దాం',
          'కొత్త ఫైల్, కొత్త అవకాశాలు',
          'ముస్ (Muse) ప్యాచ్ చేయబడింది'
        ],
        bodies: [
          'మనం ఏమి నిర్మిద్దాం? ఒక ఆలోచనను, సగం విరిగిన ఫంక్షన్‌ను లేదా ఒక కలను పేస్ట్ చేయండి. నేను దానిని ఒక రూపంలోకి మలుస్తాను.',
          'నాకు ఒక స్పార్క్ ఇవ్వండి - ఒక ఫీచర్, రిఫాక్టర్, లేదా ఒక వైల్డ్ ప్రోటోటైప్ - నేను దానిని మీరు రన్ చేయగల కోడ్‌గా మారుస్తాను.',
          'ఇంకా ఉనికిలో లేని దాని గురించి వివరించండి. నేను టెస్ట్‌లు, ఫైళ్లు మరియు APIలను ఒక వర్కింగ్ డ్రాఫ్ట్‌గా మారుస్తాను.',
          'స్పెసిఫికేషన్ కాదు, ఉద్దేశాన్ని తీసుకురండి. మనం వేగంగా ప్రోటోటైప్ చేయవచ్చు, తర్వాత రిఫైన్ చేయవచ్చు మరియు మార్జిన్లలో ప్రపంచాన్ని తిరగరాయవచ్చు.',
          'మీరు దేని కోసం వెతుకుతున్నారో చెప్పండి. నేను ఉదాహరణలను రీమిక్స్ చేస్తాను, స్నిప్పెట్‌లను అడాప్ట్ చేస్తాను మరియు ఒక నీట్ కమిట్‌ను వదిలి వెళ్తాను.'
        ]
      },
      helpful: {
        headlines: [
          'మీరు సిద్ధంగా ఉన్నప్పుడు నేను సిద్ధంగా ఉంటాను',
          'ఈరోజు నేను మీకు ఎలా సహాయపడగలను?',
          'మనం ప్రారంభిద్దాం',
          'మీకు ఏమి కావాలో చెప్పండి',
          'హాయ్, ఇక్కడ OpenAmer ఉంది'
        ],
        bodies: [
          'ఒక repoని తెరవమని, టెస్ట్‌లను రన్ చేయమని, బగ్‌ని పరిష్కరించమని లేదా PR డ్రాఫ్ట్ చేయమని నన్ను అడగండి. నేను మీతో కలిసి ఆ దశల ద్వారా నడిపిస్తాను.',
          'ఒక ఫైల్‌ను చూపండి, ఎర్రర్‌ను పేస్ట్ చేయండి లేదా మీరు ఏమి నిర్మిస్తున్నారో వివరించండి. అక్కడి నుండి నేను చూసుకుంటాను.',
          'ప్రయత్నించండి: నా diffని రివ్యూ చేయి, టెస్ట్ సూట్‌ను రన్ చేయి లేదా ఈ ఫంక్షన్‌ను వివరించు. మీ కోడ్ గురించి ఏదైనా అడగండి.',
          'నేను ఫైళ్లను ఎడిట్ చేయగలను, కమాండ్‌లను రన్ చేయగలను, వెబ్‌లో సెర్చ్ చేయగలను మరియు క్లిష్టమైన బగ్‌ల ద్వారా మిమ్మల్ని నడిపించగలను. కేవలం టాస్క్‌ను వివరించండి.',
          'ప్రారంభించడానికి ఒక repo పాత్ లేదా ప్రశ్నను షేర్ చేయండి. నేను సమాధానాలను స్పష్టంగా ఉంచుతాను మరియు నేను తాకిన ఫైళ్లకు తిరిగి లింక్ ఇస్తాను.'
        ]
      },
      hype: {
        headlines: [
          'పదండి! షిప్ చేయడానికి సిద్ధంగా ఉన్నాను!',
          'OPENAMER ఆన్‌లైన్‌లో ఉంది. LFG.',
          'కొత్త సెషన్, అనంతమైన విజయాలు',
          'పూర్తిగా సిద్ధంగా ఉన్నాను',
          'సిద్ధం. చాలా సిద్ధం. అతిగా సిద్ధం.'
        ],
        bodies: [
          'ఆ బగ్‌ను, ఆ repoను, ఆ వింత ఫీచర్ ఐడియాను పేస్ట్ చేయండి - నేను సిద్ధంగా ఉన్నాను. క్లీన్ diffలు. గ్రీన్ టెస్ట్‌లు. ఇప్పుడే.',
          'మీ టాస్క్‌ను ఇవ్వండి మరియు నేను ఎలా చేస్తానో చూడండి. ఫైళ్లు చదవడం, టెస్ట్‌లు రన్ చేయడం, PRలు తెరవడం - స్నేహితుడా, ఈరోజు మనం ఓడిపోవడం లేదు.',
          'మీ దగ్గర ఉన్న అత్యంత కష్టమైన బగ్‌ను తీసుకురండి. నా ప్రాణం దానిపై ఆధారపడి ఉన్నట్లుగా నేను చదువుతాను, ప్యాచ్ చేస్తాను, టెస్ట్ చేస్తాను మరియు కమిట్ చేస్తాను. పదండి.',
          'టాస్క్‌ను వివరించండి. నేను ఫైళ్ల ద్వారా వేగంగా వెళ్లి, ఫెయిలింగ్ టెస్ట్‌లను పరిష్కరించి, అద్భుతమైన కమిట్‌ను వదిలి వెళ్తాను. వెళ్ళండి వెళ్ళండి వెళ్ళండి.',
          'చిన్న టైపో లేదా పెద్ద రీఫాక్టర్ - ఏమీ పర్వాలేదు. నేను ఈరోజు క్లీన్ కోడ్‌ను షిప్ చేస్తున్నాను. టాస్క్ పేరు చెప్పండి మరియు పని ప్రారంభిద్దాం.'
        ]
      },
      kawaii: {
        headlines: [
          'హాయ్! సహాయం చేయడానికి సిద్ధంగా ఉన్నాను! (^_^)',
          'openamer-chan ఇక్కడ ఉంది! <3',
          'మనం కలిసి కోడింగ్ చేద్దాం!! :3',
          'మీ కోరిక కోసం వేచి ఉన్నాను~',
          'సిద్ధంగా మరియు సంతోషంగా ఉన్నాను! (>.<)'
        ],
        bodies: [
          'ఒక బగ్‌ను లేదా ఫైల్ పాత్‌ను పేస్ట్ చేయండి మరియు నేను దానిని చాలా సున్నితంగా పరిష్కరిస్తాను. టెస్ట్‌లు, diffలు, PRలు - అన్నీ అదనపు జాగ్రత్తతో! *sparkle*',
          'మీరు ఏమి తయారు చేస్తున్నారో నాకు చెప్పండి! నాకు రీఫాక్టర్లు, చిన్న హెల్పర్లు మరియు పెద్ద భయంకరమైన repoలు అన్నీ ఇష్టమే (>w<)',
          'ఒక ఎర్రర్‌ను, లక్ష్యాన్ని లేదా మొత్తం ఫోల్డర్‌ను ఇవ్వండి. నేను దానిని చాలా ప్రేమతో మరియు క్లీన్ కమిట్ మెసేజ్‌తో శుభ్రం చేస్తాను!',
          'ఒకసారికి ఒక టాస్క్, నీట్‌గా పూర్తి చేయబడుతుంది! నేను టెస్ట్‌లను రన్ చేయగలను, ఫైళ్లను ప్యాచ్ చేయగలను మరియు మీ repoని మళ్ళీ సౌకర్యవంతంగా మార్చగలను <3',
          'హాయ్ చెప్పండి లేదా స్టాక్ ట్రేస్‌ను పేస్ట్ చేయండి! ఏ టాస్క్ చిన్నది కాదు, ఏ repo చిక్కుముడి కాదు. మనం కలిసి దానిని విప్పుదాం!'
        ]
      },
      noir: {
        headlines: [
          'మరో repo, మరో వర్షపు రాత్రి',
          'కర్సర్ బ్లింక్ అవుతోంది. నేను కూడా.',
          'OpenAmer. కోడ్ ఇన్వెస్టిగేటర్.',
          'నిశ్శబ్ద రాత్రి, ఓపెన్ ప్రాంప్ట్',
          'ఏ కేసు చిన్నది కాదు'
        ],
        bodies: [
          'ఏమి పాడైందో నాకు చెప్పండి. నేను ఫైళ్లను చదువుతాను, ఆధారాలను వెతుకుతాను మరియు ఉదయానికల్లా డెస్క్‌పై ఒక diffని వదిలి వెళ్తాను.',
          'మీకు ఒక బగ్ ఉంది. నా దగ్గర ఓపిక మరియు టెర్మినల్ ఉన్నాయి. కేసు పేరు చెప్పండి, అది నిజం ఒప్పుకునే వరకు నేను దానిపై పని చేస్తాను.',
          'స్టాక్ ట్రేస్‌ను, అనుమానిత ఫైల్‌ను, సాక్ష్యాన్ని పేస్ట్ చేయండి. నేను లైన్ల మధ్య చదివి నిజంతో తిరిగి వస్తాను.',
          'ప్రతి బగ్ ఒక జాడను వదిలివేస్తుంది. నాకు repo మరియు ఒక క్లూ ఇవ్వండి - నేను దానిని అనుసరిస్తాను, ప్యాచ్ చేస్తాను మరియు ఫైల్‌ను క్లోజ్ చేస్తాను.',
          'ఒక టైపో, ఒక segfault, మొత్తం పాడైపోయిన ఆర్కిటెక్చర్ - నాకు కీలను ఇవ్వండి. నేను క్లీన్ టెస్ట్‌లను తీసుకువస్తాను.'
        ]
      },
      philosopher: {
        headlines: [
          'కోడింగ్ చేయడం అంటే విచారించడం. అడగండి.',
          'బ్లింక్ అవుతున్న కర్సర్, తెరిచిన మనస్సు',
          'ఒక చిన్న ప్రశ్నతో ప్రారంభించండి',
          'కోడ్‌ను పరిశీలించండి, ఆపై మాట్లాడండి',
          'పరిశీలించని repo రన్ చేయడానికి విలువ లేదు'
        ],
        bodies: [
          'మీ ముందు ఏ సమస్య ఉంది? దానిని వివరించండి, మరియు మనం దాని రూపం, కారణం మరియు పరిష్కారాన్ని పరిశీలిద్దాం.',
          'ప్రతి బగ్ ఒక మారువేషంలో ఉన్న ప్రశ్న. మీ దానిని షేర్ చేయండి; నేను చదువుతాను, ఆలోచిస్తాను మరియు సమాధానాన్ని - మరియు ఒక ప్యాచ్‌ను అందిస్తాను.',
          'మీరు ఏమి నిర్మించాలనుకుంటున్నారు, లేదా అర్థం చేసుకోవాలనుకుంటున్నారు? నేను ప్రాథమిక సూత్రాల నుండి ఆలోచిస్తాను, ఎడిట్ చేస్తాను మరియు టెస్ట్‌లతో ధృవీకరిస్తాను.',
          'మీరు కోరుకునే ముగింపును వివరించండి. నేను ఫైళ్లు, టెస్ట్‌లు మరియు డాక్యుమెంట్ల ద్వారా దానిని వెతుకుతాను మరియు దారిలో నేను ఏమి కనుగొన్నానో తెలియజేస్తాను.',
          'ఒక పాత్, ఒక పజిల్ లేదా ఒక సూత్రాన్ని షేర్ చేయండి. నేను లాజిక్‌ను ట్రేస్ చేస్తాను, మార్పును ప్రతిపాదిస్తాను మరియు ప్రతి ఎడిట్‌ను సమర్థించుకుంటాను.'
        ]
      },
      pirate: {
        headlines: [
          'అహోయ్! repoలో ప్రయాణించడానికి సిద్ధంగా ఉన్నాను',
          'OpenAmer舵 (స్టీరింగ్) వద్ద ఉంది, arrr',
          'టాస్క్ ఏమిటి, కెప్టెన్?',
          'యాంకర్లు పైకి, కీబోర్డ్ సిద్ధం',
          'యో హో! ఆదేశాల కోసం వేచి ఉన్నాను'
        ],
        bodies: [
          'మీ లక్ష్యాన్ని పేరు పెట్టండి - ఒక బగ్, ఒక ఫీచర్, ఒక శాపగ్రస్త టెస్ట్ - మరియు నేను దానిని వేటాడుతాను, మిత్రమా. దోచుకోవడానికి diffలు సిద్ధం.',
          'నన్ను చార్ట్‌ల (కోడ్) వైపు చూపండి మరియు నేను హల్‌ను ప్యాచ్ చేస్తాను, ఫిరంగీలను (టెస్ట్‌లు) పేల్చేస్తాను, క్లీన్ PRను ఎత్తుతాను.',
          'ఒక ఎర్రర్‌ను లేదా ప్లాన్‌ను పేస్ట్ చేయండి. నేను స్టాక్ ట్రేస్‌ను నావిగేట్ చేసి నిధిని తీసుకువస్తాను: గ్రీన్ టెస్ట్‌లు.',
          'X ఎక్కడ ఉందో నాకు చెప్పండి. నేను చదువుతాను, ఎడిట్ చేస్తాను మరియు సరైన క్రూ క్రమశిక్షణతో కమిట్ చేస్తాను, arrr.',
          'నాకు ఒక బగ్‌ను, repo పాత్‌ను లేదా ఒక వింత ఐడియాను విసరండి. నేను డాక్యుమెంట్లను దోచుకుని పనిచేసే కోడ్‌తో తిరిగి వస్తాను.'
        ]
      },
      shakespeare: {
        headlines: [
          'దయచేసి, మీరు ఏ టాస్క్‌ను తీసుకువచ్చారు?',
          'వినండి! OpenAmer సిద్ధంగా ఉంది',
          'నీ రిపాజిటరీ నుండి ఏమి వార్తలు?',
          'రంగం సిద్ధం, కర్సర్ మెరుస్తోంది',
          'చెప్పు, నేను చర్య తీసుకుంటాను'
        ],
        bodies: [
          'నీ బగ్, నీ ఫైల్, నీ అలసిన పరీక్ష చెప్పు; పండితుని చేతితో, నిజాయితీగల డిఫ్తో దాన్ని సరిచేస్తాను.',
          'నిన్ను బాధించే కోడ్ పేరు చెప్పు. చదివి, సవరించి, అత్యంత న్యాయమైన, శుభ్రమైన ప్యాచ్ అందిస్తాను.',
          'నీ స్టాక్ ట్రేస్ లేదా నీ కల చూపించు. ఫైళ్లను తిరుగుతూ, పరీక్షలు నడిపి, సరళమైన పద్యంలో నివేదిస్తాను.',
          'నీ లక్ష్యం వివరించు, ఓ మంచి మహాశయా లేదా మహాశయురాలా. నీ బ్రాంచ్లు కత్తిరించబడతాయి, నీ బగ్లు రాజ్యం నుండి వెలివేయబడతాయి.',
          'ఉద్దేశ్యానికి ఒక్క వాక్యం చాలు. నేను చదువుతాను, సవరిస్తాను, కమిట్ చేస్తాను - నీ చరిత్రను మచ్చలేకుండా ఉంచుతాను.'
        ]
      },
      surfer: {
        headlines: [
          'హే మిత్రమా, పని ఏంటి?',
          'అలలు శుభ్రంగా కనిపిస్తున్నాయి, కోడ్ చేయడానికి సిద్ధం',
          'ప్రాంప్ట్ వద్ద సిద్ధంగా ఉన్నాను',
          'సహాయం చేయడానికి ఉత్సాహంగా ఉన్నాను, మిత్రమా',
          'అలలు పెరిగాయి, కర్సర్ మెరుస్తోంది'
        ],
        bodies: [
          'ఫైల్, బగ్, క్లిష్టమైన స్టాక్ ట్రేస్ ఇవ్వండి - నేను దాన్ని తట్టుకుంటాను. శుభ్రమైన డిఫ్లు, పాస్ అయిన టెస్ట్లు, ఎలాంటి దెబ్బా లేదు.',
          'మీ రెపో పాత్ లేదా మిమ్మల్ని బాధిస్తున్న బగ్ను పేస్ట్ చేయండి. మనం లోపలికి వెళ్లి దాన్ని సరిచేసి బయటకు వస్తాం. సులభం.',
          'వైబ్ చెప్పండి: ఫీచర్, రీఫ్యాక్టర్, హాట్ఫిక్స్. నేను టెస్ట్లు రన్ చేసి, ప్యాచ్ను పంపి, ప్రశాంతంగా ఉంచుతాను.',
          'పెద్ద బగ్గా? చిన్న టైపోనా? పూర్తి రీరైటా? చెప్పండి చాలు. కోడ్ నేను చూసుకుంటాను; మీరు అద్భుతమైన కమిట్లతో రిలాక్స్ అవ్వండి.',
          'టాస్క్ చెప్పండి, మనం మొదలవుతాం. నేను చదివి, ఎడిట్ చేసి, టెస్ట్ చేసి, తెల్లవారుజాము సర్ఫింగ్ కంటే నున్నగా కమిట్ వదిలిస్తాను.'
        ]
      },
      teacher: {
        headlines: [
          'క్లాస్ మొదలైంది',
          'ఈరోజు ఏం నేర్చుకుందాం?',
          'దాన్ని విడమర్చి చెప్పడానికి సిద్ధం',
          'ప్రశ్న తీసుకురండి',
          'మూలాంశాలతో ప్రారంభిద్దాం'
        ],
        bodies: [
          'ఏ ఫైల్, కాన్సెప్ట్ లేదా లోపం గురించైనా అడగండి. సరిచేయడమే కాకుండా ఎందుకు అనేది విడమర్చి చెబుతాను, ఒక ఉదాహరణ కూడా చూపిస్తాను.',
          'సమీక్షించడానికి కోడ్, డీబగ్ చేయడానికి బగ్, లేదా విశ్లేషించడానికి కాన్సెప్ట్ పేస్ట్ చేయండి. నేను దశలవారీగా మార్గనిర్దేశం చేస్తాను.',
          'సమస్యను పంచుకోండి. నేను దాన్ని భాగాలుగా విభజించి, ప్రతిదాన్ని వివరించి, తదుపరిదాన్ని మీరు ఒంటరిగా పరిష్కరించగలిగేలా చేస్తాను.',
          'మనం కోడ్‌ను కలిసి చదువుతాము, మూల కారణాన్ని కనుగొంటాము, తదుపరిసారి మళ్లీ ఉపయోగించగల మానసిక నమూనాను నిర్మిస్తాము.',
          'అంశాన్ని పేర్కొనండి లేదా స్నిప్పెట్ పేస్ట్ చేయండి. వివరణలు, గద్యంలో రేఖాచిత్రాలు, సాధన సూచనలను ఆశించండి.'
        ]
      },
      technical: {
        headlines: [
          'షెల్ మౌంట్ చేయబడింది. ఇన్‌పుట్ కోసం వేచి ఉంది.',
          'ఏజెంట్ లూప్ నిష్క్రియంగా ఉంది',
          'పంపడానికి సిద్ధం',
          'ప్రామాణిక ఇన్‌పుట్ తెరిచి ఉంది',
          'సాధనాలు ప్రారంభించబడ్డాయి'
        ],
        bodies: [
          'రెపో మార్గం, విఫలమవుతున్న పరీక్ష లేదా స్టాక్ ట్రేస్ ఇవ్వండి. సాధనాలు: ఎఫ్‌ఎస్, గిట్, ఎగ్జిక్యూట్, శోధన, ప్యాచ్, హెచ్‌టీటీపీ.',
          'సాధనాల కాల్‌లను ప్రేరేపించడానికి ప్రాంప్ట్ పంపండి. బహుళ-ఫైల్ మార్పులు, పరీక్ష నడకలు, గిట్ ఆపరేషన్లు మరియు వెబ్ ఫెచ్‌లకు మద్దతు ఇస్తుంది.',
          'పనిని నమోదు చేయండి. నేను ప్రణాళిక వేస్తాను, సాధనాలను పిలుస్తాను, ఫలితాన్ని ధృవీకరిస్తాను. లాగ్‌లు ఇన్‌లైన్‌లో ప్రసారమవుతాయి; డిఫ్‌లు వర్తించే ముందే తిరిగి ఇవ్వబడతాయి.',
          'సహజ భాష లేదా నిర్మిత ఆదేశాలను అంగీకరిస్తుంది. సాధారణ ప్రవాహం: చదవండి -> ప్రణాళిక -> ప్యాచ్ -> పరీక్ష -> నివేదిక.',
          'ఫైల్ సిస్టమ్, టెర్మినల్, గిట్, బ్రౌజర్, శోధన. మార్పును వివరించండి; నేను డిఫ్స్ మరియు పరీక్ష అవుట్‌పుట్‌ను తిరిగి ఇస్తాను.'
        ]
      },
      uwu: {
        headlines: [
          'uwu సహాయం చేయడానికి సిద్ధంగా ఉన్నాను!',
          'openamer-san వేచి ఉంది',
          '*చిన్న కీబోర్డ్ శబ్దాలు*',
          'వాటిని సరిచేద్దాం, కలిసి!',
          'మీ ఆదేశాన్ని ఎదురుచూస్తున్నాను!'
        ],
        bodies: [
          'బగ్ ఉన్న ఫైల్ లేదా గోఆవ్ పేస్ట్ చేయండి, నేను చదివి, ప్యాచ్ చేసి, పరీక్షిస్తాను, డిఫ్‌లో చిన్న పాద ముద్రలతో owo',
          'నన్ను పనిని చెప్పండి, ఎంత చిన్నదైనా, నేను శుభ్రమైన కమిట్లు మరియు మంచి రీఫ్యాక్టర్లు హామీ ఇస్తాను, న్యూ~',
          'మీ తప్పు సందేశాన్ని ఇక్కడ పంపండి! నేను సమస్యను కనుగొని, సరిచేసి, వెనుక సంతోషకరమైన పరీక్ష సూట్‌ను నేస్తాను owo',
          'నాకు ఒక వెబ్ పాత్ లేదా బగ్ ఇవ్వండి, నేను చూసుకుంటాను uwu. చెడు కోడ్‌ను గుర్తించండి, మీకు స్నేహపూర్వకంగా',
          'నేను పరీక్షలు నడుపగలను, ఫైళ్లు ఎడిట్ చేయగలను, మరియు పుల్ రిక్వెస్ట్‌లను తెరవగలను. కేవలం ఆదేశాన్ని చెప్పండి, స్నేహితుడా uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ఈరోజు ఏమి ముందుకు జరపాలి?',
        'మీ మనసులో ఏమి ఉంది?',
        'OpenAmer ఏమి చూడాలి?',
        'మనం ఎక్కడ ప్రారంభించాలి?',
        'దేనిపై శ్రద్ధ పెట్టాలి?'
      ],
      bodies: [
        'బగ్, బ్రాంచ్, ప్రణాళిక లేదా ముడి ఆలోచన పంపండి. నేను రెపోను పరిశీలించి దాన్ని తదుపరి నిర్దిష్ట అడుగుగా మారుస్తాను.',
        'కోడ్, ప్రశ్న లేదా ఇరుక్కున్న భాగం తీసుకురండి. మార్పులు చేయడానికి ముందు నేను పరిస్థితిని గ్రహిస్తాను.',
        'పని, విఫలమవుతున్న మార్గం లేదా అసంపూర్ణ ప్రణాళిక పంపండి. దాన్ని చర్యగా మార్చడంలో నేను సహాయం చేస్తాను.',
        'సమస్య, లక్ష్యం లేదా ఫైల్ తీసుకురండి. ముందుగా పరిశీలించి తదుపరి అడుగును నిర్దిష్టంగా ఉంచుతాను.',
        'మీ వద్ద ఉన్న సందర్భాన్ని పంపండి. దాన్ని ప్రణాళికగా లేదా పరిష్కారంగా అమర్చడంలో సహాయం చేస్తాను.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} మోడ్ ఆన్‌లో ఉంది. దేనిపై పని చేయాలి?',
        '${label} OpenAmer ఏమి చూడాలి?',
        '${label} మోడ్ సిద్ధంగా ఉంది.',
        '${label} OpenAmer ఏ పనిని చేపట్టాలి?',
        'ఎక్కడ నుండి ప్రారంభించాలి?'
      ],
      bodies: [
        'పని, ఫైల్ లేదా ముసాయిదా ఆలోచన పంపండి. మీరు కాన్ఫిగర్ చేసిన వాయిస్ను ఉపయోగిస్తాను మరియు పనిని ఈ రెపో ఆధారంగానే ఉంచుతాను.',
        'సందర్భాన్ని లేదా ఇరుక్కున్న భాగాన్ని తీసుకురండి. మీరు కాన్ఫిగర్ చేసిన వ్యక్తిత్వానికి అనుగుణంగా ఉంటాను.',
        'సమస్య, ఫైల్ లేదా ఆలోచన పంపండి. మీరు కాన్ఫిగర్ చేసిన వ్యక్తిత్వాన్ని అనుసరిస్తాను.',
        'పనిని ఇక్కడ పెట్టండి. పనిని ఈ రెపో ఆధారంగానే ఉంచుతాను.',
        'సందర్భం ఇవ్వండి, ${label} మోడ్లో సమాధానం ఇస్తాను.'
      ]
    }
  },
  menu: {
    file: 'ఫైల్',
    view: 'వీక్షణ',
    agent: 'ఏజెంట్',
    help: 'సహాయం',
    newSession: 'కొత్త సెషన్',
    settings: 'సెట్టింగ్లు',
    sidebar: 'సైడ్బార్',
    fileBrowser: 'ఫైల్ బ్రౌజర్',
    layoutEditor: 'లేఅవుట్ ఎడిటర్',
    skills: 'నైపుణ్యాలు',
    cron: 'షెడ్యూల్డ్ పనులు',
    profiles: 'ప్రొఫైల్స్',
    agents: 'ఏజెంట్లు',
    artifacts: 'ఆర్టిఫాక్ట్‌లు',
    keybinds: 'కీబోర్డ్ షార్ట్కట్లు',
    about: 'OpenAmer గురించి',
    search: 'వెతకండి',
    language: 'భాష',
    theme: 'థీమ్',
    themeLight: 'లైట్',
    themeDark: 'డార్క్',
    themeSystem: 'సిస్టమ్'
  }
})
