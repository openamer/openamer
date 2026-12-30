import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// bo — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bo = defineLocale({
  common: {
    error: 'འཛོལ་བ',
    expand: 'རྒྱ་བསྐྱེད',
    failed: 'ཕམ་པ',
    formatJson: 'JSON རྣམ་གཞག',
    free: 'རིན་མེད',
    loading: 'ནང་འཇུག་བཞིན་པ…',
    notSet: 'མ་བཀོད',
    refresh: 'བསྐྱར་གསོ',
    remove: 'འདོར་བ',
    replace: 'བརྗེ་བ',
    retry: 'ཡང་བསྐྱར་ཚོད་ལྟ',
    run: 'རྒྱུག',
    send: 'གཏོང་བ',
    set: 'བཀོད',
    skip: 'མཆོང་བ',
    update: 'དུས་མཐུན',
    on: 'ཡོད',
    off: 'མེད',
    apply: 'ལག་བསྟར།',
    back: 'སྐྱར་ལ།',
    save: 'ཉོན་འགོད།',
    saving: 'ཉོན་འགོད་བྱེད་སྟངས།',
    cancel: 'ཕྲག་བསྐོར།',
    change: 'བཅོས།',
    choose: 'འཚོལ།',
    clear: 'སངས་རངས།',
    close: 'སྒྲོལ།',
    collapse: 'རྒྱས་སྤུས་བསྐུར།',
    confirm: 'ངེས་བསྟན།',
    connect: 'འབྲེལ་བ།',
    connecting: 'འབྲེལ་བ་བཟོ་བྱེད་སྟངས།',
    continue: 'མུ་མཐུན།',
    copied: 'བཤམས་ཟིན།',
    copy: 'བཤམས་བ།',
    copyFailed: 'བཤམས་མིན་ཐུན།',
    delete: 'འཇིག་རྟེན།',
    docs: 'ཡིག་ཆ།',
    done: 'འབོད།',
    tryHint: term => `“${term}” ཚོད་ལྟ་བྱེད།`
  },
  fileMenu: {
    revealFinder: 'Finder ནང་སྟོན',
    revealExplorer: 'File Explorer ནང་སྟོན',
    revealFileManager: 'ནང་དོན་ཡོད་པའི་སྣོད་ཁོངས་ཕྱེ།',
    revealInSidebar: 'ཡིག་ཆའི་ཤིང་རྒྱུད་ནང་སྟོན།',
    copyPath: 'ལམ་བུ་འདྲ་བཤུས།',
    copyRelativePath: 'འབྲེལ་ཡོད་ལམ་བུ་འདྲ་བཤུས།',
    rename: 'མིང་བསྒྱུར།…',
    delete: 'བསུབ།',
    renameTitle: 'མིང་བསྒྱུར།',
    renameLabel: 'མིང་གསར་པ།',
    deleteBody: 'དེ་གཙང་སྦྲའི་སྣོད་དུ་སྤོ་རྒྱུ་ཡིན། — དེ་ནས་སླར་གསོ་བྱེད་ཐུབ།',
    pathCopied: 'ལམ་བུ་འདྲ་བཤུས་བྱས།',
    deleteTitle: name => `${name} བསུབ་བམ།`
  },
  boot: {
    ready: 'OpenAmer Desktop གྲ་སྒྲིག་ཡིན།',
    steps: {
      connectingGateway: 'ཐད་ཀར་ཅན་གྱི་ཅོག་ངོས་སྒོ་ཁ་དང་སྦྲེལ་བཞིན།',
      loadingSettings: 'OpenAmer སྒྲིག་ཆས་འཇུག་བཞིན།',
      loadingSessions: 'ཉེ་བའི་སྐབས་ཀྱི་ཚོགས་ཐོ་འཇུག་བཞིན།',
      startingDesktopConnection: 'ཅོག་ངོས་སྦྲེལ་མཐུད་འགོ་རྩམ་བཞིན།',
      startingOpenAmerDesktop: 'OpenAmer Desktop འགོ་རྩམ་བཞིན།…'
    },
    errors: {
      backgroundExited: 'OpenAmer རྒྱབ་ལྗོངས་ཀྱི་རྒྱུད་རིམ་ཕྱིར་ཐོན།',
      backgroundExitedDuringStartup: 'OpenAmer རྒྱབ་ལྗོངས་ཀྱི་རྒྱུད་རིམ་འགོ་རྩམ་སྐབས་ཕྱིར་ཐོན།',
      backendStopped: 'རྒྱབ་ངོས་འགོག་ཟིན།',
      desktopBootFailed: 'ཅོག་ངོས་འགོ་འཛུགས་ཕམ་ཉེས།',
      gatewayConnectionLost: 'སྒོ་ལམ་ལ་སྦྲེལ་མཐུད་ཤོར་སོང་།',
      gatewaySignInRequired: 'སྒོ་ལམ་དུ་ནང་འཛུལ་དགོས།',
      ipcBridgeUnavailable: 'ཌེསཀ་ཐོབ་ཀྱི་ IPC ཟམ་པ་མི་འདུག།'
    },
    failure: {
      title: 'OpenAmer འགོ་འཛུགས་མ་ཐུབ།',
      description:
        'རྒྱབ་ལྗོངས་སྒོ་ལམ་མ་ལངས། འོག་གི་སླར་གསོའི་རིམ་པ་གཅིག་ཚོད་ལྟ་བྱོས། འདིར་ཁྱེད་ཀྱི་གླེང་མོལ་དང་སྒྲིག་བཀོད་བསུབ་མི་བྱེད།',
      remoteTitle: 'རྒྱང་རིང་སྒོ་ལམ་དུ་ནང་འཛུལ་དགོས།',
      remoteDescription:
        'ཁྱེད་ཀྱི་རྒྱང་རིང་སྒོ་ལམ་གྱི་སྐབས་རེས་དུས་ཚོད་ལས་བརྒལ་སོང་། སླར་སྦྲེལ་བར་ཡང་བསྐྱར་ནང་འཛུལ་བྱོས། འདིར་ཁྱེད་ཀྱི་གླེང་མོལ་དང་སྒྲིག་བཀོད་བསུབ་མི་བྱེད།',
      retry: 'ཡང་བསྐྱར་ཚོད་ལྟ།',
      repairInstall: 'སྤེལ་བ་ཉམས་གསོ།',
      useLocalGateway: 'ས་གནས་སྒོ་ལམ་བཀོལ།',
      gatewaySettings: 'སྒོ་ལམ་སྒྲིག་བཀོད།',
      back: 'ཕྱིར་ལོག',
      openLogs: 'དེབ་ཚིག་ཁ་ཕྱེ།',
      repairHint: 'ཉམས་གསོས་སྤེལ་མཁན་ཡང་བསྐྱར་རྒྱུགས་པས་གསར་པའི་འཕྲུལ་ཆས་ཤིག་ལ་སྐར་མ་ཁ་ཤས་འགོར་སྲིད།',
      signOutAndSignIn: 'ཕྱིར་འཐོན་དང་ནང་འཛུལ།',
      remoteFailureHint:
        'སྒོ་ལམ་སྒྲིག་བཀོད་འོག་ཏུ་སྒོ་ལམ་གྱི་ URL དང་ནང་འཛུལ་ཞིབ་བཤེར་བྱོས། ཡང་ན་ས་གནས་སྒོ་ལམ་ལ་བརྗེ་བར་བྱོས།',
      hideRecentLogs: 'ཉེ་བའི་དེབ་ཚིག་སྦས།',
      showRecentLogs: 'ཉེ་བའི་དེབ་ཚིག་སྟོན།',
      signedInTitle: 'ནང་འཛུལ་བྱས་ཡོད།',
      signedInMessage: 'རྒྱང་རིང་སྒོ་ལམ་ལ་ཡང་བསྐྱར་སྦྲེལ་བཞིན་ཡོད…',
      signInIncompleteTitle: 'ནང་འཛུལ་མ་ཚང་བ།',
      signInIncompleteMessage: 'ངོ་སྤྲོད་བདེན་སྦྱོར་མ་ཚར་གོང་ལ་ནང་འཛུལ་སྒེའུ་ཁུང་ཁ་བརྒྱད།',
      signInFailed: 'ནང་འཛུལ་ཕམ་པ།',
      signInToRemoteGateway: 'རྒྱང་རིང་སྒོ་ཁར་ནང་འཛུལ།',
      identityProvider: 'ཁྱེད་ཀྱི་ངོ་བོ་སྤྲོད་མཁན།',
      remoteSignInHint: signInLabel =>
        `སྲུང་བཅས་པའི་རིམོ་ཊ་བྲའུ་ཟར་གྱི་མྱུར་བའི་གོ་གནས་ལས་ཐོན་རུང་། དེ་ནས་ ${signInLabel} ཁ་ཕྱེ་གི་རེད། བཅས་པའི་བེཀ་ཨེནཌ་ལ་འགྱུར་ཆེད་ལོཀལ་གޭޓްཝޭས། བེད་སྤྱོད་གྱིས།`,
      signInWithProvider: provider => `${provider} བརྒྱུད་ནས་ནང་འཛུལ་བྱེད་པ།`
    },
    desktopBootFailedWithMessage: message => `མདུན་ངོས་འགོ་སློང་མ་ཐུབ། ${message}`
  },
  notifications: {
    region: 'བརྡ་ཐོ།',
    hide: 'སྦས།',
    show: 'སྟོན།',
    clearAll: 'ཚང་མ་བསལ།',
    dismiss: 'བརྡ་ཐོ་སྤངས།',
    details: 'ཞིབ་ཕྲ།',
    copyDetail: 'ཞིབ་ཕྲ་འདྲ་བཤུས།',
    copyDetailFailed: 'བརྡ་ཐོའི་ཞིབ་ཕྲ་འདྲ་བཤུས་བྱེད་མ་ཐུབ།',
    backendOutOfDateTitle: 'རྒྱབ་ཕྱོགས་རྙིང་པ།',
    backendOutOfDateMessage:
      'ཁྱེད་ཀྱི་ OpenAmer རྒྱབ་ཕྱོགས་ནི་ཌེསཀ་ཐོབ་ཀྱི་བཟོ་བཅོས་འདི་ལས་རྙིང་བས་ཡང་དག་པར་ལས་མི་འགྱུར་སྲིད། མཐུན་པར་བྱེད་པའི་ཆེད་དུ་གསར་སྒྱུར་བྱོས།',
    installMethodUnsupportedTitle: 'རྒྱབ་སྐྱོར་མེད་པའི་སྒྲིག་ཐབས།',
    updateOpenAmer: 'OpenAmer གསར་སྒྱུར།',
    updateReadyTitle: 'གསར་སྒྱུར་གྲ་སྒྲིག',
    seeWhatsNew: 'གསར་པ་ཅི་ཡོད་ལྟོས།',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ལ་ ELEVENLABS_API_KEY དགོས།',
      elevenLabsRejectedKey: 'ElevenLabs གྱིས་ API ལྡེ་མིག་བཀག་པ། (401)',
      gatewayAuthFailed: 'འཛུལ་སྒོའི་ངོས་འཛིན་ཕམ་པ། — API_SERVER_KEY ལ་ཞིབ་བཤེར་བྱོས།',
      methodNotAllowed:
        'ཌེསཀ་ཐོབ་ཀྱི་རྒྱབ་གཞིས་རེ་ཞུ་དེ་བཀག་པ། (405 ཐབས་ལམ་ལ་ཆོག་མཐུན་མེད)། OpenAmer Desktop བསྐྱར་འཚུགས་བྱོས།',
      microphonePermission: 'སྒྲ་ལེན་ཆས་ཀྱི་དབང་ཆ་བཀག་པ།',
      openaiRejectedApiKey: 'OpenAI གྱིས་ API ལྡེ་མིག་བཀག་པ།',
      openaiTtsNeedsKey: 'OpenAI TTS ལ་ VOICE_TOOLS_OPENAI_KEY ཡང་ན་ OPENAI_API_KEY དགོས།',
      openaiRejectedApiKeyWithStatus: status =>
        `OpenAI ཡིས་ API ཀི་ (key) འདི་བརྗོད་མ་བྱས། (${status} invalid_api_key)།`
    },
    voice: {
      configureSpeechToText: 'སྒྲ་ནས་ཡིག་ཏུ་བསྒྱུར་བ་དེ་སྒྲ་མོའི་ཐབས་ལམ་བེད་སྤྱོད་བྱེད་པར་སྒྲིག་བཟོ་བྱོས།',
      couldNotStartSession: 'སྒྲ་མོའི་ཚོགས་ཐོག་འགོ་འཛུགས་མ་ཐུབ།',
      microphoneAccessDenied: 'སྒྲ་ལེན་ཆས་ལ་འཛུལ་དབང་བཀག་པ།',
      microphoneConstraintsUnsupported: 'སྒྲ་ལེན་ཆས་ཀྱི་ཚད་བཀག་འདི་ཆས་འདིས་རྒྱབ་སྐྱོར་མི་བྱེད།',
      microphoneFailed: 'སྒྲ་ལེན་ཆས་ཕམ་པ།',
      microphoneInUse: 'སྒྲ་ལེན་ཆས་དེ་ཨེཔ་གཞན་ཞིག་གིས་བེད་སྤྱོད་བྱེད་བཞིན་ཡོད།',
      microphonePermissionDenied: 'སྒྲ་ལེན་ཆས་ཀྱི་དབང་ཆ་བཀག་པ།',
      microphoneStartFailed: 'སྒྲ་ལེན་ཆས་ཀྱི་ཟིན་བཟུང་འགོ་འཛུགས་མ་ཐུབ།',
      microphoneUnsupported: 'ལས་འཁོར་འདིས་སྒྲ་ལེན་ཆས་ཀྱི་ཟིན་བཟུང་ལ་རྒྱབ་སྐྱོར་མི་བྱེད།',
      noMicrophone: 'སྒྲ་ལེན་ཆས་མ་རྙེད།',
      noSpeechDetected: 'སྒྲ་མ་ཐོས།',
      playbackFailed: 'སྒྲ་མོ་གཏོང་བ་ཕམ་པ།',
      recordingFailed: 'སྒྲ་མོ་ཟིན་བཟུང་ཕམ་པ།',
      transcriptionFailed: 'སྒྲ་ནས་ཡིག་ཏུ་བསྒྱུར་བ་ཕམ་པ།',
      transcriptionUnavailable: 'སྒྲ་ནས་ཡིག་ཐོ་ད་དུང་མི་འདུག།',
      tryRecordingAgain: 'ཡང་བསྐྱར་སྒྲ་བཟུང་ཚོད་ལྟ།',
      unavailable: 'སྒྲ་མི་འདུག།'
    },
    native: {
      approvalTitle: 'ཆོག་མཆན་དགོས།',
      approveAction: 'ཆོག་མཆན་སྤྲོད།',
      rejectAction: 'ཁས་མི་ལེན།',
      inputTitle: 'ནང་འཇུག་དགོས།',
      inputBody: 'OpenAmer ཁྱེད་ཀྱི་ལན་ལ་སྒུག་བཞིན་ཡོད།',
      turnDoneTitle: 'OpenAmer གྲུབ་སོང་།',
      turnDoneBody: 'ལན་གྲ་སྒྲིག་ཡོད།',
      turnErrorTitle: 'ཐེངས་ཕམ་སོང་།',
      backgroundDoneTitle: 'རྒྱབ་ལྗོངས་ལས་དོན་གྲུབ་སོང་།',
      backgroundFailedTitle: 'རྒྱབ་ལྗོངས་ལས་དོན་ཕམ་སོང་།',
      creditsTitle: 'ཁྲེ་ཌིཊ།'
    },
    more: count => `ད་དུང་ ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `འགྱུར་བ་གསར་པ་ ${count}${count === 1 ? '' : 's'} ཡོད།`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ཁྲེ་ཌིཊ་ཚར་སོང་།',
    fallbackMessage: 'ཁྱེད་ཀྱི་རྩིས་ཁྲར་ཁྲེ་ཌིཊ་ཚར་སོང་། མུ་མཐུད་དུ་འཕྲོ་བར་ཁྲེ་ཌིཊ་བསྣན་དགོས།',
    openBilling: 'དངུལ་རྩིས་ཁ་ཕྱེ།',
    addCredits: 'ཁྲེ་ཌིཊ་བསྣན།',
    dismiss: 'བཏང་བ།',
    titleProvider: provider => `ཀྲེޑිට་རྫོགས་སོ། — ${provider}`
  },
  titlebar: {
    hideSidebar: 'ཟུར་སྟེགས་སྦས།',
    showSidebar: 'ཟུར་ཕྱོགས་སྟོན།',
    search: 'འཚོལ།',
    searchTitle: 'ལས་རིམ། མཐོང་རིས། བྱ་བ་འཚོལ།',
    swapSidebarSides: 'ཟུར་ཕྱོགས་ཀྱི་ཕྱོགས་བརྗེ།',
    swapSidebarSidesTitle: 'ལས་རིམ་དང་ཡིག་ཆ་བཤར་ཆས་ཀྱི་ཕྱོགས་བརྗེ།',
    hideRightSidebar: 'གཡས་ཟུར་ཕྱོགས་སྦས།',
    showRightSidebar: 'གཡས་ཟུར་ཕྱོགས་སྟོན།',
    muteHaptics: 'འུར་ཚོར་བཀག',
    unmuteHaptics: 'འུར་ཚོར་ཁ་ཕྱེ།',
    openSettings: 'སྒྲིག་བཀོད་ཁ་ཕྱེ།',
    openStarmap: 'དྲན་སྡུད་རི་མོ་ཁ་ཕྱེ།',
    openKeybinds: 'མཐེབ་གཞོང་མགྱོགས་ལམ།',
    layoutEditor: 'བཀོད་སྒྲིག་སྒྱུར་ཆས།',
    layoutEditorTitle: 'ངོས་སྒྲིག — ⌘-ནོན་གྱིས་ངོས་སྒྲིག་ཡང་བསྐྱར་འཇོག',
    minimize: 'ཆུང་དུ་གཏོང་བ',
    maximize: 'ཆེ་རུ་གཏོང་བ',
    closeWindow: 'ཁ་རྒྱག'
  },
  keybinds: {
    title: 'མཐེབ་གཞོང་མགྱོགས་ལམ།',
    search: 'མགྱོགས་ལམ་འཚོལ…',
    rebind: 'བསྐྱར་སྦྲེལ།',
    reset: 'སྔོན་སྒྲིག་ལ་བསྐྱར་སྒྲིག',
    resetAll: 'ཚང་མ་བསྐྱར་སྒྲིག',
    pressKey: 'མཐེབ་ཞིག་མནན…',
    set: 'སྒྲིག',
    categories: {
      composer: 'རྩོམ་སྒྲིག',
      profiles: 'སྤྱོད་ཤོག',
      session: 'ཐེངས',
      navigation: 'ལམ་སྟོན',
      view: 'ལྟ་ཚུལ'
    },
    actions: {
      'keybinds.openPanel': 'མཐེབ་གནད་ཐུང་ལམ་ཁ་ཕྱེ',
      'nav.commandPalette': 'བཀའ་བརྡའི་ཚོན་སྒྲོམ་ཁ་ཕྱེ',
      'nav.commandCenter': 'བཀའ་བརྡའི་ལྟེ་གནས་ཁ་ཕྱེ',
      'nav.settings': 'སྒྲིག་བཀོད་ཁ་ཕྱེ',
      'nav.profiles': 'སྤྱོད་ཤོག་ཁ་ཕྱེ',
      'nav.skills': 'རྩལ་ནུས་ཁ་ཕྱེ',
      'nav.messaging': 'འཕྲིན་བརྗོད་ཁ་ཕྱེ',
      'nav.artifacts': 'བཟོ་དངོས་ཁ་ཕྱེ',
      'nav.cron': 'ཚོད་བཀོད་ལས་ཀ་ཁ་ཕྱེ',
      'nav.agents': 'ལས་མི་ཁ་ཕྱེ',
      'session.new': 'ཐེངས་གསར་པ',
      'session.newTab': 'ཐེངས་གསར་པའི་ཐབ',
      'session.newWindow': 'སྒེའུ་ཁུང་གསར་པ',
      'session.next': 'ཐེངས་རྗེས་མ',
      'session.prev': 'སྔོན་མའི་ཞུགས་ཐེངས།',
      'session.slot.1': 'ཉེ་བའི་ཞུགས་ཐེངས 1 ལ་བརྗེ།',
      'session.slot.2': 'ཉེ་བའི་ཞུགས་ཐེངས 2 ལ་བརྗེ།',
      'session.slot.3': 'ཉེ་བའི་ཞུགས་ཐེངས 3 ལ་བརྗེ།',
      'session.slot.4': 'ཉེ་བའི་ཞུགས་ཐེངས 4 ལ་བརྗེ།',
      'session.slot.5': 'ཉེ་བའི་ཞུགས་ཐེངས 5 ལ་བརྗེ།',
      'session.slot.6': 'ཉེ་བའི་ཞུགས་ཐེངས 6 ལ་བརྗེ།',
      'session.slot.7': 'ཉེ་བའི་ཞུགས་ཐེངས 7 ལ་བརྗེ།',
      'session.slot.8': 'ཉེ་བའི་ཞུགས་ཐེངས 8 ལ་བརྗེ།',
      'session.slot.9': 'ཉེ་བའི་ཞུགས་ཐེངས 9 ལ་བརྗེ།',
      'session.focusSearch': 'ཞུགས་ཐེངས་འཚོལ།',
      'session.togglePin': 'ད་ལྟའི་ཞུགས་ཐེངས་སྒྲིག / སྒྲིག་བློག',
      'workspace.newWorktree': 'ལས་ཤིང་གསར་པ།',
      'composer.focus': 'འབྲི་སྒྲིག་ལ་དམིགས།',
      'composer.modelPicker': 'མོ་ཌེལ་འདེམས་སྒྲིག་ཁ་ཕྱེ།',
      'composer.voice': 'སྐད་ཀྱི་གླེང་མོལ་འགོ་འཛུགས / མཚམས་འཇོག',
      'view.toggleSidebar': 'ཞུགས་ཐེངས་ཟུར་ངོས་བརྗེ།',
      'view.toggleRightSidebar': 'ཡིག་ཆ་ལྟ་བཤེར་བརྗེ།',
      'view.toggleReview': 'དཔྱད་ཞིབ་སྒྲོམ་བརྗེ།',
      'view.showFiles': 'ཡིག་ཆ་ལྟ་བཤེར་སྟོན།',
      'view.showTerminal': 'ཊར་མི་ནལ་བརྗེ།',
      'view.newTerminal': 'ཊར་མི་ནལ་གསར་པ།',
      'view.nextTerminal': 'ཊར་མི་ནལ་རྗེས་མ།',
      'view.prevTerminal': 'ཊར་མི་ནལ་སྔོན་མ།',
      'view.closeTerminal': 'ཊར་མི་ནལ་སྒོ་རྒྱག',
      'view.terminalSelection': 'ཊར་མི་ནལ་གྱི་འདེམས་ཐོ་རྩོམ་སྒྲིག་ལ་གཏོང་།',
      'view.closeTab': 'ཊེབ་སྒོ་རྒྱག',
      'view.reopenTab': 'བརྒྱབ་པའི་ཊེབ་བསྐྱར་ཕྱེ།',
      'view.flipPanes': 'ཟུར་ཤོག་ཕྱོགས་བརྗེ།',
      'appearance.toggleMode': 'འོད་མུན་བརྗེ།',
      'profile.default': 'སྔོན་སྒྲིག་ཕྲོ་ཕིལ་ལ་བརྗེ།',
      'profile.switch.1': 'ཕྲོ་ཕིལ་ 1 ལ་བརྗེ།',
      'profile.switch.2': 'ཕྲོ་ཕིལ་ 2 ལ་བརྗེ།',
      'profile.switch.3': 'ཕྲོ་ཕིལ་ 3 ལ་བརྗེ།',
      'profile.switch.4': 'ཕྲོ་ཕིལ་ 4 ལ་བརྗེ།',
      'profile.switch.5': 'ཕྲོ་ཕིལ་ 5 ལ་བརྗེ།',
      'profile.switch.6': 'ཕྲོ་ཕིལ་ 6 ལ་བརྗེ།',
      'profile.switch.7': 'ཕྲོ་ཕིལ་ 7 ལ་བརྗེ།',
      'profile.switch.8': 'ཕྲོ་ཕིལ་ 8 ལ་བརྗེ།',
      'profile.switch.9': 'ཕྲོ་ཕིལ་ 9 ལ་བརྗེ།',
      'profile.switch.10': 'སྒེར་ཐོ་ 10 ལ་བརྗེ།',
      'profile.switch.11': 'སྒེར་ཐོ་ 11 ལ་བརྗེ།',
      'profile.switch.12': 'སྒེར་ཐོ་ 12 ལ་བརྗེ།',
      'profile.switch.13': 'སྒེར་ཐོ་ 13 ལ་བརྗེ།',
      'profile.switch.14': 'སྒེར་ཐོ་ 14 ལ་བརྗེ།',
      'profile.switch.15': 'སྒེར་ཐོ་ 15 ལ་བརྗེ།',
      'profile.switch.16': 'སྒེར་ཐོ་ 16 ལ་བརྗེ།',
      'profile.switch.17': 'སྒེར་ཐོ་ 17 ལ་བརྗེ།',
      'profile.switch.18': 'སྒེར་ཐོ་ 18 ལ་བརྗེ།',
      'profile.next': 'སྒེར་ཐོ་རྗེས་མ།',
      'profile.prev': 'སྒེར་ཐོ་སྔོན་མ།',
      'profile.toggleAll': 'སྒེར་ཐོ་ཡོངས་ཀྱི་མཐོང་སྣང་བརྗེ།',
      'profile.create': 'སྒེར་ཐོ་གསར་བཟོ།',
      'composer.send': 'འཕྲིན་གཏོང་།',
      'composer.newline': 'ཚིག་ཕྲེང་གསར་པ་བཅུག',
      'composer.steer': 'འཁོར་བཞིན་པའི་ཐེངས་ལ་སྟངས་འཛིན།',
      'composer.queue': 'འཕྲིན་གྲལ་སྒྲིག',
      'composer.sendQueued': 'གྲལ་སྒྲིག་ཟིན་པའི་ཐེངས་རྗེས་མ་གཏོང་།',
      'composer.mention': 'ཡིག་ཆ་དང་ཡིག་སྣོད། དྲ་ཐག་བཅས་གཞི་འཛིན།',
      'composer.slash': 'སི་ལེཤ་བཀའ་བརྡའི་སྒྲོམ།',
      'composer.help': 'མགྱོགས་རོགས་རམ།',
      'composer.history': 'སྒྲོམ་ཆུང་ / ལོ་རྒྱུས་བརྗེ་སྒྱུར།',
      'composer.cancel': 'སྒྲོམ་ཆུང་བརྒྱབ། · ལག་བསྟར་འདོར།'
    },
    subtitle: open => `བརྟག་མཐེབ་ཅིག་ལ་གནོན་ནས་བརྟག་མཐེབ་གསར་པ་བཟོས། · ${open} ཡིས་པེ་ནལ་འདི་ཡང་བསྐྱར་ཁ་ཕྱེ།`,
    conflictWith: label => `“${label}” ལ་ཡང་བརྟག་མཐེབ་བྱས།`
  },
  language: {
    label: 'སྐད་ཡིག',
    description: 'ཌེསྐཏོཔ་བེད་སྤྱོད་ངོས་འཛིན་གྱི་སྐད་ཡིག་འདེམས་རོགས།',
    saving: 'སྐད་ཡིག་ཉར་བཞིན་པ…',
    saveError: 'སྐད་ཡིག་གསར་སྒྱུར་མ་ཐུབ།',
    switchTo: 'སྐད་ཡིག་བརྗེ་སྒྱུར།',
    searchPlaceholder: 'སྐད་ཡིག་འཚོལ…',
    noResults: 'སྐད་ཡིག་མ་རྙེད།'
  },
  settings: {
    closeSettings: 'སྒྲིག་བཀོད་བརྒྱབ།',
    exportConfig: 'སྒྲིག་བཀོད་ཕྱིར་འདྲེན།',
    importConfig: 'སྒྲིག་བཀོད་ནང་འདྲེན།',
    resetToDefaults: 'སྔོན་སྒྲིག་ལ་སླར་གསོ།',
    resetConfirm: 'སྒྲིག་བཀོད་ཚང་མ་ OpenAmer གི་སྔོན་སྒྲིག་ལ་སླར་གསོ་བྱེད་དམ།',
    exportFailed: 'ཕྱིར་འདྲེན་མ་ཐུབ།',
    resetFailed: 'སླར་གསོ་མ་ཐུབ།',
    nav: {
      providers: 'ཞབས་ཞུ་སྤྲོད་མཁན།',
      providerAccounts: 'རྩིས་ཐོ།',
      providerApiKeys: 'API ལྡེ་མིག',
      providerCustomEndpoints: 'རང་བཞིན་མཇུག་ཐོག',
      gateway: 'སྒོ་འཛུལ་ཁ',
      apiKeys: 'ལག་ཆ་དང་སྒོ་ལེབ',
      keybinds: 'སྒོ་ལེབ་ཐུང་ངུ',
      keysTools: 'ལག་ཆ',
      keysSettings: 'སྒྲིག་འཛུགས',
      mcp: 'MCP',
      archivedChats: 'གསོག་འཇོག་གཏམ་བཤད',
      about: 'སྐོར',
      billing: 'ཞལ་ཐོ',
      notifications: 'བརྡ་ཤེས',
      plugins: 'སྦྱར་ཆས',
      groups: {
        chat: 'ཁ་བརྡ་དང་ལན།',
        connect: 'འཛུལ་སྤྱོད་དང་ལྡེ་མིག',
        behavior: 'གོམ་པ་',
        surface: 'མཐོང་གསལ་',
        system: 'མ་ལག་'
      },
      appearanceViews: {
        display: 'སྟོན་ཁ་',
        language: 'སྐད་ཡོལ།',
        pet: 'གྲོགས་པོ།',
        theme: 'བརྗིད་པ།'
      },
      modelViews: {
        main: 'གཙོ་མཁེན་དཔེ་མཚུན།',
        fallback: 'རྒྱབ་སྐྱོར་དཔེ་མཚུན།',
        auxiliary: 'རོགས་པ་དཔེ་མཚུན།',
        subagents: 'ལས་འགན་ཆུང་བ།',
        moa: 'མཁེན་པོའི་འདྲེས་རིག'
      }
    },
    plugins: {
      empty: 'ད་དུང་ཌེསཀཊོཔ་བསྣན་ཆས་བཙུགས་མི་འདུག',
      kinds: {
        bundled: 'ཚུད་སྒྲིག',
        disk: 'སྡིསཀ་སྟེང',
        runtime: 'རྒྱུག་དུས'
      },
      title: 'མདུན་ངོས་སྦྱར་ཆས',
      blurb:
        'བཀོལ་སྤྱོད་ངོས་ཀྱི་རྒྱ་བསྐྱེད་དེ་དག་ འདི་བཀོལ་སྤྱོད་ནང་འཇུག་བྱས་ཡོད — གསར་འཛུགས་སུ་སྦྱར་བ་ ཡང་ན་ desktop-plugins ཐོག་སྒྲོམ་ནང་བཞག་པ (OpenAmer ཀྱིས་བྲིས་པའི་རིགས་ཚུད) ། འགྲོག་བཅོད་བྱས་ན་ plugin སྐབས་དེར་འཐོན་ཞིང་ སླར་བསྐྱར་ཐོག་ནས་ཀྱང་མི་ཐོན་པར་གནས་ཡོད',
      count: n => `${n} སྒྲིག་འཇུག་བྱས་ཟིན།`,
      openFolder: 'སྦྱར་ཆས་ཐོག་སྒྲོམ་ཁ་ཕྱེ',
      rescan: 'ཡང་བསྐྱར་ཞིབ་བཤེར',
      reveal: 'ཡིག་ཆའི་དོ་དམ་ནང་སྟོན',
      enable: 'ནུས་པ་སྤྲོད',
      disable: 'ནུས་པ་མེད',
      failed: 'མ་ཐུབ',
      manage: 'བཟའ་མཁན་གྱི་སྦྱོར་མཐེབ་སྤྱིར་འཛིན་'
    },
    notifications: {
      title: 'བརྡ་ཐོ',
      intro:
        'རང་ཐོག་ཌེསཀཊོཔ་བརྡ་ཐོ། ཨེབ་ནང་གི་བརྡ་སྤྲོད་ལས་ཁ་བྲལ་བ། འདི་དག་ཐབས་ཆས་རང་གི་ས་གནས་ཡིན་—གློག་ཁྲི་རེ་རེར་རང་གི་སྒྲིག་བཀོད་ཡོད།',
      enableAll: 'བརྡ་ཐོ་སྒོ་ཕྱེ',
      enableAllDesc: 'གཙོ་བོའི་མཐེབ་ལྡེ། འདི་བཀག་ན་འོག་གི་བརྡ་ཐོ་ཚང་མ་སྒྲ་མེད་དུ་འགྲོ།',
      focusedHint: 'ལེགས་གྲུབ་ཀྱི་བརྡ་ཐོ་ནི་OpenAmer རྒྱབ་ལོག་ནང་ཡོད་སྐབས་ཁོ་ནར་འབྱུང་།',
      kinds: {
        approval: {
          label: 'ཆོག་མཆན་དགོས',
          description: 'བཀའ་ཚིག་ཅིག་ཁྱེད་ཀྱིས་ཆོག་མཆན་དང་བཀག་སྤྲོད་བྱེད་པར་སྒུག་ཡོད།'
        },
        input: {
          label: 'ནང་ཐེག་དགོས',
          description: 'OpenAmer གྱིས་དྲི་བ་ཞིག་བཏོན་ཡོད་པམ་ཡང་ན་གསང་ཚིག་ངམ་གསང་བ་དགོས་ཡོད།'
        },
        turnDone: {
          label: 'ལན་གྲུབ',
          description: 'OpenAmer རྒྱབ་ལོག་ནང་ཡོད་སྐབས་ཐེངས་ཤིག་ལེགས་གྲུབ་བྱུང་།'
        },
        turnError: {
          label: 'ཐེངས་ཕམ',
          description: 'ཐེངས་ཤིག་ནོར་འཁྲུལ་གྱིས་མཇུག་སྒྲིལ་སོང་།'
        },
        backgroundDone: {
          label: 'རྒྱབ་ལོག་ལས་ཀ་ལེགས་གྲུབ',
          description: 'རྒྱབ་ལོག་ཏུ་བཞག་པའི་ཊར་མི་ནཱལ་བཀའ་ཚིག་ལེགས་གྲུབ་བྱུང་།'
        },
        credits: {
          label: 'ཁེ་ཕན་བརྡ་ཐོ',
          description: 'ཀྲེ་ཌིཊ་འཛུལ་སྤྱོད་མཚམས་བཞག་ཡང་ན་སླར་གསོ་བྱས་ཡོད།'
        }
      },
      test: 'བརྟག་དཔྱད་བརྡ་དོན་སྐུར་བ།',
      testTitle: 'OpenAmer',
      testBody: 'བརྡ་དོན་ཚུལ་ལས་འགྲེལ་བཞིན་པ།',
      testSent:
        'བརྟག་དཔྱད་བཏང་ཡོད། གང་ཡང་མི་མངོན་ན། ཁྱེད་ཀྱི་ OS བརྡ་དོན་དབང་ཆ་དང་ དམིགས་འཛུགས/མ་དཀྲུགས བརྟག་པར་བྱེད་རོགས།',
      testUnsupported: 'རིམ་ལུགས་འདིས་རང་སོའི་བརྡ་དོན་ལ་རྒྱབ་སྐྱོར་མི་བྱེད།',
      completionSoundTitle: 'ལེགས་འགྲུབ་སྒྲ།',
      completionSoundDesc: 'ལས་ཚབ་ཀྱི་རེས་སྐོར་ཤིག་མཇུག་སྐབས་འཁྲོལ། སྔོན་སྒྲིག་ཅིག་འདེམས་ནས་འདིར་སྔོན་ལྟ་བྱེད།',
      completionSoundPreview: 'སྔོན་ལྟ།'
    },
    sections: {
      model: 'དཔེ་དབྱིབས།',
      chat: 'ཁ་བརྡ།',
      appearance: 'ཕྱི་ཚུལ།',
      workspace: 'ལས་སྟེགས།',
      safety: 'བདེ་འཇགས།',
      memory: 'དྲན་ཚད་དང་སྐབས་ཚུལ།',
      voice: 'སྐད།',
      advanced: 'མཐོ་རིམ།'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop སྐོར།',
      config: 'སྒྲིག་བཀོད་འཚོལ།...',
      gateway: 'སྒོ་ཁ་མཐུད་སྦྲེལ།...',
      keys: 'API ལྡེ་མིག་འཚོལ...',
      mcp: 'MCP སེ་ཝར་འཚོལ...',
      sessions: 'གསར་ཉར་བྱས་པའི་ཁ་བརྡ་འཚོལ...'
    },
    modeOptions: {
      light: {
        label: 'འོད་',
        description: 'དྭངས་ཤིང་འོད་སེལ་གྱི་ཅོག་ངོས'
      },
      dark: {
        label: 'མུན་',
        description: 'འོད་འཚེར་ཉུང་བའི་ལས་ཀའི་ས'
      },
      system: {
        label: 'མ་ལག',
        description: 'མ་ལག་གི་ཕྱི་ཚུལ་ལ་རྗེས་འབྲང་'
      }
    },
    appearance: {
      title: 'ཕྱི་ཚུལ',
      intro:
        'འདི་དག་ནི་ཅོག་ངོས་ཐོག་གི་མངོན་གསལ་གདམ་ཀ་ཁོ་ན་ཡིན། མ་ལག་གིས་འོད་ཚད་ལ་ཚོད་འཛིན་བྱེད་ལ། བཟོ་ལྟས་ཚོན་མདོག་གི་སྒྲོམ་སྦྱོར་དང་ཁ་བརྡའི་ངོས་ཀྱི་བཟོ་ཉམས་ལ་ཚོད་འཛིན་བྱེད།',
      colorMode: 'ཚོན་མདོག་ཐབས་ལམ',
      colorModeDesc: 'ཐབས་ལམ་གཏན་འཁེལ་ཅིག་འདེམས་པའམ། OpenAmer ཁྱེད་ཀྱི་མ་ལག་སྒྲིག་སྟངས་ལ་རྗེས་འབྲང་བར་ཆོག',
      toolViewTitle: 'ལག་ཆ་འབོད་པ་མངོན་སྟོན',
      toolViewDesc: 'ཐོན་རྫས་ཀྱིས་ལག་ཆའི་རྒྱུ་ཆ་རྩ་སྦས་ཀྱི་ཡོད། ལག་རྩལ་གྱིས་ཡོངས་རྫོགས་ཀྱི་ནང་འཇུག/ཕྱིར་འདོན་སྟོན་ཡོད།',
      uiScaleTitle: 'UI ཚད',
      translucencyTitle: 'སྒེའུ་ཁུང་དྭངས་ཚད',
      translucencyDesc: 'སྒེའུ་ཁུང་ཡོངས་ཀྱི་བརྒྱུད་ནས་ཁྱེད་ཀྱི་ཅོག་ངོས་མཐོང་ཐུབ། macOS དང་ Windows ཁོ་ནར།',
      backdropTitle: 'ཁ་བརྡའི་རྒྱབ་ངོས',
      backdropDesc: 'ཁ་བརྡའི་རྒྱབ་ཏུ་ཡོད་པའི་སྐུ་འདྲའི་པར་གསལ་པོ་མིན་པ།',
      pet: {
        intro:
          'OpenAmer གི་སྟེང་དུ་འཕྱོ་ཞིང་OpenAmer གིས་བྱེད་བཞིན་པར་ལན་འདེབས་པའི་ petdex གི་རྒྱུ་བཞིན་པའི་མཚོན་རྟགས་ཤིག་ལེན་པ། ལག་ཆ་ཚོ་འཁོར་སྐབས་རྒྱུ་བ། ལེགས་འགྲུབ་སྐབས་དགའ་སྟོན་བྱེད་པ། ནོར་འཁྲུལ་སྐབས་ཁོང་ཁྲོ་བ་བཅས་བྱེད།',
        restartHint:
          'སྲོག་ཆགས་ཚོར་མྱུར་བསྐྱར་འགོ་དགོས — འཁོར་བཞིན་པའི་ཨེཔ་འདི་ཁྱད་ཆོས་འདི་མ་བཞུགས་གོང་ནས་འགོ་བཙུགས་ཡོད། OpenAmer བསྒོ་ལ་བསྐྱར་ཕྱེ་རྗེས་ཡང་བསྐྱར་འདིར་ཕེབས།',
        on: 'ཕྱེ',
        off: 'བརྒྱབ',
        scaleTitle: 'ཆེ་ཆུང',
        scaleDesc: 'འཕྱོ་བཞིན་པའི་མཚོན་རྟགས་ཀྱི་ཆེ་ཆུང་བསྒྱུར། གང་སར་མྱུར་དུ་ལག་བསྟར་ཡོང་།',
        roamTitle: 'སྐོར་བ',
        roamDesc: 'སྲོག་ཆགས་དེ་མི་བྱེད་སྐབས་སྒེའུ་ཁུང་ནང་རང་ཐོག་ནས་སྐོར་བཅུག',
        chooseTitle: 'སྲོག་ཆགས་ཤིག་འདེམས',
        chooseDesc: 'གཅིག་བདམས་པས་དེ་(དགོས་ན)སྒྲིག་འཇུག་བྱེད་ཅིང་ཤུགས་ལྡན་དུ་འཇུག',
        searchPlaceholder: 'སྲོག་ཆགས་བཙལ…',
        unreachable: 'petdex གྱི་སྟོན་ཁང་ལ་འཚམས་མ་ཐུབ། ཁྱེད་ཀྱི་སྦྲེལ་མཐུད་ལ་ཞིབ་བཤེར་བྱས་ནས་ཤོག་ངོས་འདི་བསྐྱར་ཕྱེ།',
        installedTag: 'སྒྲིག་ཟིན',
        generatedTag: 'བཟོས་ཟིན',
        deleteBody: 'འདིས་སྲོག་ཆགས་དེ་རྟག་ཏུ་བསུབ། ཕྱིར་སྒྲིག་འཇུག་བྱེད་མི་ཐུབ།',
        deleteConfirm: 'བསུབ',
        renameTitle: 'སྲོག་ཆགས་ཀྱི་མིང་བསྒྱུར',
        renamePlaceholder: 'སྲོག་ཆགས་ལ་མིང་བཏགས',
        renameSave: 'ཉར',
        noneAvailable: 'ད་ལྟ་ཕྱེ་བར་འདོན་པའི་སྲོག་ཆགས་མི་འདུག',
        turnOnFailed: 'སྲོག་ཆགས་འགོ་འཛུགས་མ་ཐུབ།',
        turnOffFailed: 'སྲོག་ཆགས་མཚམས་འཇོག་མ་ཐུབ།',
        title: 'ཕྲུ་གུ',
        noMatch: query => `“${query}” དང་མཐུན་པའི་སྲོག་ཆགས་གཅིག་ཀྱང་མེད།`,
        countCapped: (cap, total) => `${cap} / ${total} མཇུག་སྟོན་བྱེད་ཐབས — དྲ་ཚིག་ཕོག་ནས་བསྡུས་པ་དམིགས་བསྐྱེད།`,
        count: n => `${n} གཅེས་ཉར་སྲོག་ཆགས་${n === 1 ? '' : 's'}།`,
        uninstall: name => `${name} བཀོག་འཕྲོག`,
        delete: name => `${name} འཕྲོག`,
        deleteTitle: name => `${name} འཕྲོག་གི་རེད།`,
        rename: name => `${name} མིང་བཅོས་བྱེད།`,
        exportPet: name => `${name} ཕྱིར་འདྲེན།`,
        adoptFailed: slug => `${slug} ལེན་པར་མ་ཐུབ།`,
        uninstallFailed: slug => `${slug} བཀོག་འཕྲོག་བྱེད་མ་ཐུབ།`,
        renameFailed: slug => `${slug} མིང་བཅོས་བྱེད་མ་ཐུབ།`,
        exportFailed: slug => `${slug} ཕྱིར་ཐོན་ (export) བྱེད་མ་ཐུབ།`
      },
      uiScaleDesc: (percent: number) =>
        `ཡིག་གཟུགས་དང་བཀོལ་སྤྱོད་བྱེད་ཆས་ཡོངས་རྫོགས་ཀྱི་ ზེར་སྒྲིག་བྱེད། Cmd/Ctrl དང་ +, - དེ་བཞིན་ 0 ཡང་བེད་སྤྱོད་གཏོང་ཆོག ད་ལྟའི་གནས་སྟངས: ${percent}%།`,
      embedsTitle: 'ནང་བཅུག་སྣོན',
      embedsDesc:
        'ཕྱི་ས་ཚིགས་ནས་མདུན་སྐྱོང་འཕར་བ། ཁ་གསལ་ཞུ་བ་ནི་གཅིག་རེ་བཀོད་པར་སྐྱོན་གནས་སྟོན་པ། རང་འགུལ་ནི་རང་འགུལ་གྱིས་འཕར་བ། གཏན་ནས་མི་བྱེད་པ་ནི་སྦྱོར་འབྲེལ་ཁ་ཕྱེ་བ་ཙམ་བྱེད་པ།',
      embedsAsk: 'ཁ་གསལ་ཞུ་བ',
      embedsAlways: 'རྟག་ཏུ',
      embedsOff: 'གཏན་ནས་མི་བྱེད',
      embedsReset: (count: number) =>
        `${count} བསྐྱར་སྒྲིག་བྱེད་པར་ཆོག་མཆན་སྤྲད་ཡོད། ${count === 1 ? 'service' : 'services'}`,
      product: 'ཐོན་ཆས',
      productDesc: 'མི་ལ་གོ་བདེ་བའི་ལག་ཆས་བྱེད་སྒོ་དང་མདོར་བསྡུས་བསྡོམས་ཚིག',
      technical: 'ལག་རྩལ',
      technicalDesc: 'ཐོག་མའི་སྲུང་བྱེད་དང་བྱས་འབྲས་དང་རིམ་དམའི་ཞིབ་ཕྲ་བཅས་འཐུལ་བྱེད',
      themeTitle: 'ཚོན་སྟོན',
      themeDesc: 'གློག་བརྙན་ཐོག་གི་ཚོན་མཛོད་ཁོ་ན། འདེམས་པའི་རྣམ་པ་སྟེང་བཀོད་བྱེད',
      themeProfileNote: profile =>
        `${profile} པྲོ་ཕ་ཡའི་ཆེད་དུ་སྲུང་བཅས་བྱས། པྲོ་ཕ་ཡ་རེས་རེའི་ཐིམ་ (theme) རང་བཞིན་ཡོད།`,
      installTitle: 'VS Code ནས་འཐུང་སྒྲིག',
      installDesc: 'Marketplace ངོས་འཛིན་(དཔེར་ན་dracula-theme.theme-dracula)ཤོར་བཤུགས་བྱས་ནས་ཚོན་སྟོན་ལ་བསྒྱུར་བྱེད།',
      installPlaceholder: 'དཔེ་སྐྲུན་པ།རྒྱ་སྐྱེད།',
      installButton: 'འཐུང་སྒྲིག',
      installing: 'འཐུང་སྒྲིག་བྱེད་བཞིན་པ...',
      installError: 'ཚོན་སྟོན་དེ་འཐུང་སྒྲིག་བྱེད་མ་ཐུབ།',
      installed: name => `“${name}” སྒྲིག་སོ།`,
      removeTheme: 'ཚོན་སྟོན་བསལ་བྱེད',
      importedBadge: 'བཅུག་ཟིན',
      themeDescriptions: {
        cyberpunk: 'ནིའོན་ལྗོངས་སྦྲ་གཞི་དང་ — མ་ཏྲིག་སྟེང་མཁན།',
        ember: 'དེ་ཉིད་དམར་པོ་དང་བསྲེག་ལས་ — བག་འདོད་ཁོར་ཡུག',
        midnight: 'སྔོན་པོ་ལྗོངས་དང་སེར་ཁྱད་པོ་བདེ་བའི་བསྣ་བ།',
        mono: 'གཙང་མའི་གསེར་དང་དཀར་མེད་ — སྲ་བརྒྱད་དང་གཙོ་བའི་ཚུལ།',
        openamer: 'ཤེས་ཀྱི་དབྱིངས་དང་OpenAmer ལྗོངས་ཀྱི་བསྣ་བ།',
        'openamer-2026':
          'དེ་བཞིན་མདོག་དང་མི་མངོན་གསང་གི་ལས་ཀྱི་སྤྱོད་ལམ། སྤར་མཛོད་སྤོད་མཛེས་སྦྱོར་ཆས། — ལོ་ ༢༠༢༦་ཀྱི་ཚད་ལྡན་ཚུལ།',
        slate: 'དྲི་མཐའ་སྦྱར་མདོག་སེར་མདོག — ལས་རྩལ་ཞིག་གི་གཞི་རྩ་ཚད་ལྡན་གྱི་མཛེས་སྦྱོར་ཆས།',
        'openamer-2027':
          'ཤོག་བུའི་རིམ་པ་ཅན་གྱི་ཅེས་ཀ་།  Obsidian མདོག་ནག་པོ། གསལ་སེམས་སྤྱན་རྟགས་སྔོན་པོ་གཅིག་ — ༢༠༢༧ ལོའི་གཞི་རྟགས།'
      },
      themeSearchPlaceholder: 'ཁྱེད་ཀྱི་མཛེས་སྦྱོར་ཆས་ཡང་ཡང་ VS Code Marketplace ཀྱིས་བསྟེན་ལ།…',
      themeMarketplaceTag: 'VS Code Marketplace ནས་ཡོད།'
    },
    about: {
      heading: 'OpenAmer ཌེསཀ་ཐོབ།',
      versionUnavailable: 'ཐོན་རིམ་མི་འཐོབ།',
      updates: 'གསར་བཅོས།',
      checkNow: 'ད་ལྟ་ཞིབ་བཤེར།',
      checking: 'ཞིབ་བཤེར་བྱེད་བཞིན…',
      seeWhatsNew: 'གསར་པ་ཅི་ཡོད་ལྟོས།',
      updateNow: 'ད་ལྟ་གསར་བཅོས་བྱེད།',
      releaseNotes: 'གསར་བཏོན་ཟིན་ཐོ།',
      onLatest: 'ཁྱེད་ཐོན་རིམ་གསར་ཤོས་ཐོག་ཡོད།',
      installing: 'ད་ལྟ་གསར་བཅོས་ཤིག་སྒྲིག་བཞིན་པ་རེད།',
      cantUpdate: 'ཐོན་རིམ་འདིས་མཉེན་ཆས་ནང་ནས་རང་ཉིད་གསར་བཅོས་བྱེད་མི་ཐུབ།',
      cantReach: 'ང་ཚོས་གསར་བཅོས་སར་བར་ལ་འབྲེལ་མ་ཐུབ།',
      tapCheck: 'གསར་བཅོས་འཚོལ་བར་ "ད་ལྟ་ཞིབ་བཤེར" ལ་མནན་རོགས།',
      justNowSuffix: '· ད་ལྟ་རང་',
      automaticUpdates: 'རང་འགུལ་གསར་བཅོས།',
      automaticUpdatesDesc:
        'OpenAmer ཡིས་རྒྱབ་ལྗོངས་སུ་རང་འགུལ་གྱིས་གསར་བཅོས་ཞིབ་བཤེར་བྱེད་པ་དང་། གསར་བཅོས་ཤིག་གྲ་སྒྲིག་ཡིན་པའི་ཚེ་ཁྱེད་ལ་ཤེས་བརྡ་གཏོང་།',
      never: 'ནམ་ཡང་མིན།',
      justNow: 'ད་ལྟ་རང་།',
      version: value => `པར་གཞི་ ${value}`,
      updateReady: count => `གསར་སྒྱུར་གསར་པ་གྲ་སྒྲིག་ཡོད། (འགྱུར་བ་ ${count}${count === 1 ? '' : 's'} ཚུད་ཡོད།)`,
      lastChecked: age => `མཐའ་མའི་ཞིབ་བཤེར། ${age}`,
      branchCommit: (branch, commit) => `བྲེནཅ་ (Branch) ${branch} · ཀོམිට་ (Commit) ${commit}`,
      minAgo: count => `སྐར་མ་ ${count} གོང་།`,
      hoursAgo: count => `ཆུ་ཚོད་ ${count} གོང་།`,
      daysAgo: count => `ཉིན་ ${count} གོང་།`
    },
    config: {
      none: 'མེད།',
      noneParen: '(མེད)',
      builtinOnly: 'ནང་སྦྱར་ཁོ་ན།',
      notSet: 'མ་སྒྲིག།',
      commaSeparated: 'ཚེག་གིས་བཀར་བའི་རིན་ཐང་ཚོ།',
      loading: 'OpenAmer གི་སྒྲིག་བཀོད་འདྲེན་བཞིན་པ...',
      emptyTitle: 'སྒྲིག་བྱ་མེད།',
      emptyDesc: 'ཚན་ཆ་འདིར་སྒྲིག་འགྱུར་ཆོག་པའི་སྒྲིག་བཀོད་མེད།',
      failedLoad: 'སྒྲིག་བཀོད་འདྲེན་མ་ཐུབ།',
      autosaveFailed: 'རང་འགུལ་ཉར་ཚགས་མ་ཐུབ།',
      imported: 'སྒྲིག་བཀོད་ནང་འདྲེན་བྱས།',
      invalidJson: 'སྒྲིག་བཀོད་ JSON མི་འོས།',
      keepAwakeTitle: 'གློག་ཀླད་གསོན་པོར་ཉར།',
      keepAwakeDesc:
        'ཡུན་རིང་དང་མཚན་མོའི་ལས་འགུལ་མུ་མཐུད་འཁྱོལ་ཆེད་ཐབས་འདི་གཉིད་མི་འགྲོ་བར་ཉར། མངོན་ཆས་འོད་སྔོན་དུ་གཏོང་ཆོག'
    },
    credentials: {
      pasteKey: 'ལྡེ་མིག་སྦྱར།',
      optional: 'འདེམས་ཆོག',
      enterValueFirst: 'སྔོན་ལ་རིན་ཐང་འཇུག།',
      couldNotSave: 'ངོ་སྤྲོད་ཆ་འཕྲིན་ཉར་མ་ཐུབ།',
      remove: 'བསུབ།',
      getKey: 'ལྡེ་མིག་ལེན།',
      saving: 'ཉར་བཞིན་པ།',
      pasteLabelKey: label => `${label} ལྡེ་མིག་སྦྱར་བ།`
    },
    envActions: {
      credentialActions: 'ལག་ཁྱེར་གྱི་བྱ་བ།',
      manageInKeys: 'API Keys ནང་དོ་དམ།',
      docs: 'ཡིག་ཆ།',
      hideValue: 'རིན་ཐང་སྦས།',
      revealValue: 'རིན་ཐང་མངོན།',
      replace: 'ཚབ་བརྗེ།',
      set: 'བཀོད།',
      clear: 'སེལ།',
      actionsFor: label => `${label} ཡི་བྱ་སྤྱོད།`
    },
    gateway: {
      loading: 'གེ་ཊི་ཝེ་སྒྲིག་བཀོད་མངོན་བཞིན་པ།...',
      unavailableTitle: 'གེ་ཊི་ཝེ་སྒྲིག་བཀོད་མི་ཐོབ།',
      unavailableDesc: 'ཌེསྐཏོཔ་ IPC བརྒྱུད་ཟམ་གྱིས་གེ་ཊི་ཝེ་སྒྲིག་བཀོད་མི་མངོན།',
      title: 'གེ་ཊི་ཝེ་འབྲེལ་བ།',
      envOverride: 'env བརྒལ་བ།',
      intro:
        'OpenAmer Desktop ཀྱིས་སྔོན་འགྲོའི་སྒྲིག་གཞིར་རང་གི་ས་གནས་ཀྱི་གེ་ཊི་ཝེ་ཤུགས་འགོ་འཚུགས། ཨེ་པ་འདིས་གཞན་པའི་མ་ཤིན་ཐོག་ཡང་ན་ཡིད་ཆེས་རུང་བའི་པོརོཀསི་རྒྱབ་ཏུ་ལས་འགུལ་བཞིན་པའི་ OpenAmer རྒྱབ་ཚུགས་ལ་ཚོད་འཛིན་བྱེད་དགོས་པའི་ཚེ་རྒྱང་གི་གེ་ཊི་ཝེ་བེད་སྤྱོད་བྱེད། འོག་གི་སྒྲིག་གཞི་ཞིག་འདེམས་ཏེ་དེའི་རང་གི་རྒྱང་གི་ཧོསཊ་སྤྲོད།',
      appliesTo: 'ལག་བསྟར་བྱ་ཡུལ།',
      allProfiles: 'སྒྲིག་གཞི་ཚང་མ།',
      defaultConnection: 'རང་གི་བརྒལ་བ་མེད་པའི་སྒྲིག་གཞི་རེ་རེའི་སྔོན་འགྲོའི་འབྲེལ་བ།',
      envOverrideTitle: 'ཁོར་ཡུག་གི་འགྱུར་ཚད་ཀྱིས་ཌེསྐཏོཔ་བརྒྱུད་ལེན་འདི་ཚོད་འཛིན་བྱེད་བཞིན་ཡོད།',
      envOverrideDesc:
        'འོག་གི་ཉར་ཡོད་སྒྲིག་བཀོད་བེད་སྤྱོད་བྱེད་པར་ OPENAMER_DESKTOP_REMOTE_URL དང་ OPENAMER_DESKTOP_REMOTE_TOKEN མེད་པར་བཟོ།',
      modeTitle: 'སྦྲེལ་མཐུད་ཐབས་ལམ།',
      localTitle: 'ས་གནས་འཛུལ་སྒོ།',
      localDesc: 'localhost ཐོག་ OpenAmer གྱི་སྒེར་རྒྱབ་སྣེ་འགོ་འཛུགས། འདི་སྔོན་འགྲོ་ཡིན་ལ་དྲ་མེད་ཀྱང་ལས་བྱེད།',
      inheritTitle: 'སྔོན་འགྲོའི་འཛུལ་སྒོ་བེད་སྤྱོད།',
      inheritDesc: 'ཕྲོ་ཕའིལ་འདིའི་བརྒལ་སྒྲིག་བསུབ་སྟེ་སྔོན་འགྲོའི་སྦྲེལ་མཐུད་བེད་སྤྱོད།',
      remoteTitle: 'རྒྱང་རིང་འཛུལ་སྒོ།',
      remoteDesc: 'ཌེསཀ་ཐོབ་ཀྱི་ཤེལ་འདི་ OpenAmer གྱི་རྒྱང་རིང་རྒྱབ་སྣེ་དང་སྦྲེལ།',
      remoteAuthHint:
        'ཧོསིཊ་བྱས་པའི་འཛུལ་སྒོ་ཚོས OAuth ཡང་ན་སྤྱོད་མིང་དང་གསང་ཚིག་བེད་སྤྱོད་བྱེད། རང་ཉིད་ཀྱིས་ཧོསིཊ་བྱས་པའི་དེ་ཚོས་སེཤེན་ཊོ་ཀེན་བེད་སྤྱོད་ཆོག',
      cloudTitle: 'OpenAmer སྤྲིན།',
      cloudDesc:
        'OpenAmer སྤྲིན་ལ་ཐེངས་གཅིག་ཐོབ་འཇུག་བྱས་ནས་ཁྱེད་ཀྱི་རྩིས་ཁྲའི་ཨེ་ཇེནཊ་ཚོ་ལས་འདེམས། URL སྦྱར་རྒྱུ་མི་དགོས།',
      cloudSignInTitle: 'OpenAmer སྤྲིན།',
      cloudSignIn: 'OpenAmer སྤྲིན་ལ་ཐོབ་འཇུག་བྱེད།',
      cloudSignedIn: 'OpenAmer སྤྲིན་ལ་ཐོབ་འཇུག་བྱས་ཟིན།',
      cloudNeedsSignIn: 'ཁྱེད་ཀྱི་རྩིས་ཁྲའི་ཨེ་ཇེནཊ་ཚོ་རྙེད་པར་ OpenAmer སྤྲིན་ལ་ཐོབ་འཇུག་བྱེད།',
      cloudSignedInDesc: 'ཁྱེད་ཐོབ་འཇུག་བྱས་ཟིན། འོག་ནས་ཨེ་ཇེནཊ་གཅིག་འདེམས། སེཤེན་རང་བཞིན་གྱིས་གསོ་སྐྱེལ་བྱེད།',
      cloudAgentsTitle: 'ཁྱེད་ཀྱི་ཨེ་ཇེནཊ་ཚོ།',
      cloudOrgPickerTitle: 'སྒྲིག་འཛུགས་གཅིག་འདེམས།',
      cloudOrgSelect: 'འདེམས།',
      cloudOrgChange: 'སྒྲིག་འཛུགས་བརྗེ།',
      cloudLoadingAgents: 'ཁྱེད་ཀྱི་ཨེ་ཇེནཊ་ཚོ་བཀུག་བཞིན་པ…',
      cloudNoAgents: {
        before: 'རྩིས་ཐོ་འདིའི་སྟེང་ཨེ་ཇེནཊ་མ་རྙེད། གཅིག་',
        linkText: 'OpenAmer འཛུལ་སྒོའི་ནང་དུ་བཟོ་ཞིག',
        after: ', དེ་ནས་བསྐྱར་གསོ་བྱེད།'
      },
      cloudRefresh: 'བསྐྱར་གསོ',
      cloudConnect: 'སྦྲེལ',
      cloudConnecting: 'སྦྲེལ་བཞིན…',
      cloudDiscoverFailed: 'ཁྱེད་ཀྱི་ OpenAmer Cloud ཨེ་ཇེནཊ་འདྲེན་མ་ཐུབ།',
      cloudConnectFailed: 'ཨེ་ཇེནཊ་དེར་སྦྲེལ་མ་ཐུབ།',
      cloudSignInFailed: 'OpenAmer Cloud ནང་འཛུལ་ཕམ་ཡོད།',
      cloudSignedOutTitle: 'OpenAmer Cloud ནས་ཕྱིར་འཐོན་ཟིན།',
      cloudSignedOutMessage: 'OpenAmer Cloud གི་བར་སྐབས་བསལ་ཟིན།',
      cloudConnectedTitle: 'སྦྲེལ་ཟིན།',
      cloudConnectedPill: 'སྦྲེལ་ཟིན།',
      cloudAgentProvisioning: 'སྒྲིག་སྦྱོར་བྱེད་བཞིན…',
      remoteUrlTitle: 'ཐག་རིང་ URL',
      remoteUrlDesc:
        'ཐག་རིང་ཌེཤ་བོརཌ་རྒྱབ་ཕྱོགས་ཀྱི་གཞི་ URL། ལམ་སྔོན་འགོ་རྣམས་རྒྱབ་སྐྱོར་བྱེད་ཀྱི་ཡོད། དཔེར་ན། /openamer།',
      probing: 'འཛུལ་སྒོ་འདིས་ངོས་འཛིན་ཇི་ལྟར་བྱེད་པ་ཞིབ་བཤེར་བྱེད་བཞིན…',
      probeError:
        'འཛུལ་སྒོ་འདིར་ད་དུང་སླེབས་མ་ཐུབ། URL ལ་ཞིབ་བཤེར་བྱེད། — ངོས་འཛིན་ཐབས་ལམ་དེ་ལན་སྤྲོད་པའི་རྗེས་སུ་མངོན་ཡོང་།',
      signedIn: 'ནང་འཛུལ་ཟིན།',
      signIn: 'ནང་འཛུལ།',
      signOut: 'ཕྱིར་ཐོན།',
      authTitle: 'ངོས་འཛིན།',
      authSignedInPassword:
        'གེ་ཝེ་འདིས་སྤྱོད་མིང་དང་གསང་ཚིག་བེད་སྤྱོད་བྱེད། ཁྱེད་རང་ཐོ་འཇུག་བྱས་ཟིན། ཚོགས་ཚན་རང་འགུལ་དུ་གསར་སྒྱུར་བྱེད།',
      authSignedInOauth:
        'གེ་ཝེ་འདིས་ OAuth བེད་སྤྱོད་བྱེད། ཁྱེད་རང་ཐོ་འཇུག་བྱས་ཟིན། ཚོགས་ཚན་རང་འགུལ་དུ་གསར་སྒྱུར་བྱེད།',
      authNeedsPassword:
        'གེ་ཝེ་འདིས་སྤྱོད་མིང་དང་གསང་ཚིག་བེད་སྤྱོད་བྱེད། ཌེསཀ་ཏོཔ་ཨེཔ་འདིར་ཆོག་མཆན་སྤྲོད་པར་ཐོ་འཇུག་བྱོས།',
      tokenTitle: 'ཚོགས་ཚན་ཊོ་ཀེན།',
      tokenDesc:
        'REST དང་ WebSocket འཛུལ་སྤྱོད་ལ་བེད་སྤྱོད་བྱེད་པའི་ཌེཤ་བོརཌ་ཚོགས་ཚན་ཊོ་ཀེན། ཉར་ཟིན་པའི་ཊོ་ཀེན་བཞག་ཐབས་ལ་སྟོང་བ་བཞག',
      savedToken: 'ཉར་ཟིན།',
      pasteSessionToken: 'ཚོགས་ཚན་ཊོ་ཀེན་སྦྱར།',
      testRemote: 'རྒྱང་ལམ་ཚོད་ལྟ།',
      saveForRestart: 'ཤུལ་མའི་བསྐྱར་འགོ་ལ་ཉར།',
      saveAndReconnect: 'ཉར་ནས་བསྐྱར་སྦྲེལ།',
      diagnostics: 'ཞིབ་བཤེར།',
      diagnosticsDesc: 'ཁྱེད་ཀྱི་ཡིག་ཆ་འཛིན་སྐྱོང་ནང་ desktop.log མངོན་སྟོན་བྱོས — གེ་ཝེ་འགོ་འཛུགས་མ་ཐུབ་སྐབས་ཕན་ཐོགས།',
      openLogs: 'དྲན་ཐོ་ཁ་ཕྱེ།',
      incompleteTitle: 'རྒྱང་ལམ་གེ་ཝེ་མ་ཚང་།',
      incompleteSignIn: 'རྒྱང་ལམ་ལ་བརྗེ་བའི་སྔོན་ལ་རྒྱང་ལམ URL འཇུག་ནས་ཐོ་འཇུག་བྱོས།',
      incompleteToken: 'རྒྱང་ལམ་ལ་བརྗེ་བའི་སྔོན་ལ་རྒྱང་ལམ URL དང་ཚོགས་ཚན་ཊོ་ཀེན་འཇུག་བྱོས།',
      incompleteSignInTest: 'ཚོད་ལྟ་བྱེད་པའི་སྔོན་ལ་རྒྱང་ལམ URL འཇུག་ནས་ཐོ་འཇུག་བྱོས།',
      incompleteTokenTest: 'ཚོད་ལྟ་བྱེད་པའི་སྔོན་ལ་རྒྱང་ལམ URL དང་ཚོགས་ཚན་ཊོ་ཀེན་འཇུག་བྱོས།',
      enterUrlFirst: 'སྔོན་ལ་ཐག་རིང་ URL འཇུག་རོགས།',
      restartingTitle: 'སྒོ་ཁའི་མཐུད་སྦྲེལ་བསྐྱར་འགོ་འཛུགས་བཞིན་པ།',
      savedTitle: 'སྒོ་ཁའི་སྒྲིག་ཆས་ཉར་ཚགས་བྱས།',
      restartingMessage:
        'OpenAmer Desktop གིས་ཉར་ཚགས་བྱས་པའི་སྒྲིག་ཆས་བེད་སྤྱད་དེ་བསྐྱར་མཐུད་ངེས། — ཤེལ་ཁ་ཕྱེ་བཞག་ངེས།',
      savedMessage: 'ཤུལ་མའི་བསྐྱར་འགོ་འཛུགས་ཀྱི་ཆེད་ཉར་ཚགས་བྱས།',
      reachableTitle: 'ཐག་རིང་སྒོ་ཁར་སླེབས་ཐུབ།',
      signedOutTitle: 'ཕྱིར་ཐོན་ཟིན།',
      signedOutMessage: 'ཐག་རིང་སྒོ་ཁའི་སེཤ་བསུབས།',
      failedLoad: 'སྒོ་ཁའི་སྒྲིག་ཆས་འདྲེན་མ་ཐུབ།',
      signInFailed: 'ནང་འཛུལ་མ་ཐུབ།',
      signOutFailed: 'ཕྱིར་ཐོན་མ་ཐུབ།',
      testFailed: 'ཐག་རིང་སྒོ་ཁའི་བརྟག་དཔྱད་མ་ཐུབ།',
      applyFailed: 'སྒོ་ཁའི་སྒྲིག་ཆས་ལག་བསྟར་བྱེད་མ་ཐུབ།',
      saveFailed: 'སྒོ་ཁའི་སྒྲིག་ཆས་ཉར་ཚགས་བྱེད་མ་ཐུབ།',
      sshTitle: 'SSH བརྒྱུད་མཐུད།',
      sshDesc:
        'OpenAmer ནི་ SSH བརྒྱུད་ཐག་རིང་དུ་འགོ་འཛུགས་ཏེ་མཉེན་ཆས་འདིར་ཐུན་ནེལ་བྱས་ཡོད། — ཁྱེད་རང་གིས་འགོ་འཛུགས་པའམ་ཕྱིར་མངོན་པ་བྱེད་དགོས་པ་གང་ཡང་མེད། ཧོསིཊ་ལ་ལས་ཐུབ་པའི་ལྡེ་མིག་གཞིར་བཟུང་བའི་ SSH འཛུལ་ཞུགས་དགོས།',
      sshTrustHint:
        'ཐོག་མར་སྟོན་པའི་ཧོསིཊ་ཀྱི་ལྡེ་མིག་ལ་ཡིད་ཆེས་བྱས་ཏེ་གཏན་འཁེལ་བྱས་ཡོད། ཕྱིས་སུ་འགྱུར་བ་བྱུང་ན་མཐུད་སྦྲེལ་མི་བྱེད་པར་ཁ་རྒྱག་ངེས།',
      sshHostTitle: 'ཧོསིཊ།',
      sshHostDesc: 'user@host དང་། ཡང་ན་ ~/.ssh/config ནས་ཧོསིཊ་ཨ་ལི་ཡཱས།',
      sshHostPick: 'ཧོསིཊ་ཞིག་འདེམས་རོགས…',
      sshHostPickTitle: 'ཧོསིཊི',
      sshHostPickDesc: '~/.ssh/config ལས་ཧོསིཊི་མིང་གཞན། ཡང་ན་རང་འདོད་ཀྱིས་ཧོསིཊི་མིང་བཅུག',
      sshHostCustom: 'རང་འདོད (ལག་ཏུ་བཅུག)…',
      sshUserTitle: 'སྤྱོད་མཁན',
      sshUserDesc: 'སྟོང་པ = ~/.ssh/config ཡང་ན་ཁྱེད་ཀྱི་ད་ལྟའི་སྤྱོད་མཁན',
      sshUserPlaceholder: '~/.ssh/config ནས',
      sshPortTitle: 'འདྲེན་སྒོ',
      sshPortDesc: 'སྟོང་པ = 22 ཡང་ན་ ~/.ssh/config གི་འདྲེན་སྒོ',
      sshKeyTitle: 'ངོ་བོའི་ཡིག་ཆ',
      sshKeyDesc: 'སྒེར་གྱི་ལྡེ་མིག་གི་ལམ། སྟོང་པ = ssh-agent ཡང་ན་ ~/.ssh/config',
      sshOpenAmerPathTitle: 'OpenAmer གི་ལམ (འདོད་ཀྱི)',
      sshOpenAmerPathDesc: 'རྒྱང་རིང་གི་ openamer བརྟན་པོའི་ཡིག་ཆའི་ལམ་ཡོངས་རྫོགས། སྟོང་པ = རང་ངོས་འཛིན',
      sshOpenAmerPathPlaceholder: 'རང་ངོས་འཛིན',
      sshTestConnection: 'SSH ཚོད་ལྟ',
      sshConnect: 'མཐུད',
      sshButtonsHint: 'ཉར་ཚགས་ཀྱིས་ཤུལ་མའི་འགོ་འཛུགས་སྐབས་ལག་བསྟར་བྱེད། མཐུད་ཀྱིས་ད་ལྟ་ཡང་བསྐྱར་མཐུད།',
      sshIncompleteHost: 'མཐུད་གོང་ SSH ཧོསིཊི་བཅུག',
      sshErrUnreachable: 'SSH བརྒྱུད་ནས་ཧོསིཊི་དེར་འབྱོར་མ་ཐུབ། ཧོསིཊི་དང་འདྲེན་སྒོ། ཁྱེད་ཀྱི་དྲ་རྒྱ་ཞིབ་བཤེར་བྱེད',
      sshErrAuth:
        'SSH ངོས་འཛིན་ཕམ་པ། ཁྱེད་ཀྱི་ལྡེ་མིག་ ssh-agent (ssh-add) ལ་བཅུག་ནམ་ཡང་ན་ ~/.ssh/config ནང་ IdentityFile གཏན་འཁེལ་བྱེད — OpenAmer གིས་ ssh མཉམ་འབྲེལ་མིན་པར་སྤྱོད',
      sshErrHostKey:
        'ཧོསིཊི་ལྡེ་མིག་ཁྱེད་ཀྱིས་ཐ་མར་མཐུད་པ་ནས་བཟུང་འགྱུར་ཡོད། འདི་རེ་བ་ལྟར་ཡིན་པ་གཏན་འབེབས་བྱས་རྗེས་ ssh-keygen -R <host> བཏང་ནས་ཡང་བསྐྱར་མཐུད',
      sshErrNotInstalled:
        'རྒྱང་རིང་ཧོསཊ་ལ་ OpenAmer སྒྲིག་འཛུགས་མ་བྱས་པ། དེར་སྒྲིག་འཛུགས་བྱེད་རོགས (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ཡང་ན་ OpenAmer གི་ལམ་ཐིག་བཀོད་རོགས།',
      sshErrPlatform:
        'རྒྱང་རིང་གི་སྟེགས་བུར་རྒྱབ་སྐྱོར་མེད། OpenAmer Desktop SSH ཐབས་ལམ་གྱིས་ Linux, macOS, དང་ Windows རྒྱང་རིང་ཧོསཊ་ཁག་ལ་རྒྱབ་སྐྱོར་བྱེད།',
      sshErrTimeout: 'SSH མཐུད་སྦྲེལ་དུས་ཚོད་ཚར། ཧོསཊ་དེ་མི་སླེབས་པའམ་གཉིད་ལོག་ཡོད་སྲིད།',
      sshErrUpdateRequired: 'Desktop SSH བེད་སྤྱོད་བྱས་ཏེ་མ་མཐུད་གོང་རྒྱང་རིང་ཧོསཊ་ལ་ OpenAmer གསར་སྒྱུར་བྱེད་རོགས།',
      sshErrUnknown: 'SSH མཐུད་སྦྲེལ་ཕམ་ཉེས།',
      profileConnection: profile =>
        `“${profile}” སྒྲིག་སྦྱོར་ད་ལྟ་སྤྱོད་བཞིན་ཡོད་དུས་ཁོ་ན་སྦྲེལ་མཐུད་འདི་སྤྱོད། དེའི་ཚབ་སྒྲིག་བསུབ་པར་ «སོར་བཞག་འཛུལ་སྒོ་སྤྱོད» འདེམས།`,
      cloudOrgRole: role => ` função: ${role}`,
      cloudConnectedTo: name => `${name} དང་འབྲེལ་སོ།`,
      cloudStatusLabel: status => `གནས་སྟངས། ${status}`,
      signInWith: provider => `${provider} བརྒྱུད་ནང་འཛུལ།`,
      authNeedsOauth: provider =>
        `འཛུལ་སྒོ་འདིས་ OAuth སྤྱོད། མདུན་ངོས་ཉེར་སྤྱོད་འདིར་དབང་ཆ་སྤྲོད་པར་ ${provider} བརྒྱུད་ནས་ནང་འཛུལ་བྱེད།`,
      existingToken: value => `ཡོད་ existing ཊོ་ཀེན་ (token) ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} དང་འབྲེལ་སོ།${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `འབྲེལ་ཆོག: ${host} (${platform}) — OpenAmer རྙེད་སོ།`
    },
    mcp: {
      reloadFailed: 'MCP བསྐྱར་འཇུག་ཕམ་པ།',
      savedTitle: 'MCP སར་བར་ཉར་ཚགས་བྱས།',
      newServer: 'སར་བར་གསར་པ།',
      reload: 'MCP བསྐྱར་འཇུག',
      reloading: 'བསྐྱར་འཇུག་བྱེད་བཞིན།...',
      emptyTitle: 'MCP སར་བར་མེད།',
      emptyDesc: 'MCP ལག་ཆ་མངོན་པར་ stdio ཡང་ན་ HTTP སར་བར་ཁ་སྣོན་བྱོས།',
      disabled: 'ནུས་མེད།',
      editServer: 'སར་བར་སྒྲིག་བཅོས།',
      name: 'མིང་།',
      serverJson: 'སར་བར་ JSON',
      remove: 'བསུབ།',
      saveServer: 'སར་བར་ཉར་ཚགས།',
      test: 'མཐུད་སྦྲེལ་ཚོད་ལྟ།',
      testing: 'ཚོད་ལྟ་བྱེད་བཞིན།...',
      testFailed: 'མཐུད་སྦྲེལ་ཕམ་པ།',
      tabServers: 'སར་བར་ཚོ།',
      tabCatalog: 'དཀར་ཆག',
      catalogLoading: 'MCP དཀར་ཆག་འཇུག་བཞིན།...',
      catalogLoadFailed: 'MCP དཀར་ཆག་འཇུག་ཕམ་པ།',
      loading: 'MCP སར་བར་ཁག་འཇུག་བཞིན་པ...',
      failedLoad: 'MCP རྒྱུན་སྒྲིག་འཇུག་མ་ཐུབ།',
      nameRequiredTitle: 'མིང་དགོས།',
      nameRequiredMessage: 'MCP སར་བར་འདིར་རྒྱུན་སྒྲིག་ལྡེ་མིག་ཅིག་སྤྲོད་རོགས།',
      objectRequired: 'སར་བར་རྒྱུན་སྒྲིག་དེ་ JSON དངོས་པོ་ཞིག་ཡིན་དགོས།',
      invalidJson: 'MCP JSON ཚད་མི་ལྡན།',
      saveFailed: 'ཉར་ཚགས་ཕམ་ཉེས།',
      removeFailed: 'བསུབ་མ་ཐུབ།',
      gatewayUnavailableTitle: 'འཕྲིན་སྒོ་མི་འཐོབ།',
      gatewayUnavailableMessage: 'MCP བསྐྱར་འཇུག་མ་བྱས་གོང་འཕྲིན་སྒོར་བསྐྱར་མཐུད་བྱེད་རོགས།',
      reloadedTitle: 'MCP ཡོ་བྱད་ཁག་བསྐྱར་འཇུག་བྱས།',
      reloadedMessage: 'ཡོ་བྱད་ཀྱི་བཀོད་ཚུལ་གསར་པ་དེ་རེས་སྐོར་གསར་པ་ཁག་ལ་སྤྱོད་ངེས།',
      catalogEmpty: 'ཐོ་གཞུང་ནང་ཐོ་བཀོད་མི་འདུག',
      catalogInstalled: 'སྒྲིག་འཇོག་བྱས་པ།',
      catalogEnabled: 'སྤྱོད་འཇུག་བྱས།',
      catalogNeedsInstall: 'བཟོ་སྐྲུན་དགོས།',
      catalogInstall: 'སྒྲིག་འཇོག',
      catalogInstalling: 'སྒྲིག་འཇོག་བྱེད་བཞིན...',
      catalogEnvRequired: 'སྒྲིག་འཇོག་མ་བྱས་གོང་དགོས་པའི་ཐང་ཁ་སྐོང་བྱོས།',
      statusConnecting: 'མཐུད་བཞིན…',
      statusNeedsAuth: 'བདེན་དཔང་དགོས།',
      statusError: 'ནོར་འཁྲུལ།',
      statusOff: 'སྒོ་བརྒྱབ།',
      allServers: 'ཞབས་ཞུ་ཆས་ཚང་མ།',
      authenticatedTitle: 'བདེན་དཔང་བྱས་པ།',
      waitingForBrowser: 'དྲ་ལྟ་ཆས་ལ་སྒུག་བཞིན…',
      authenticate: 'བདེན་དཔང་བྱོས།',
      unsavedConnect: 'མ་ཉར་བ། — མཐུད་པར་ mcp.json ཉར་རོགས།',
      noOutput: 'ད་དུང་ཐོན་འབྲས་མི་འདུག',
      savedMessage: name => `MCP བསྐྱར་འཇུག་བྱས་རྗེས་ ${name} ནུས་པ་ཐོན་རྒྱུ།`,
      testOk: count => `མཐུད་ཟིན། — ལག་ཆ་ ${count}${count === 1 ? '' : 's'} སྤྱོད་ཐུབ།`,
      enableServer: name => `${name} སྤེལ་བ།`,
      disableServer: name => `${name} བཅད་པ།`,
      serverEnabled: name => `${name} སྤྱོད་འགོ་ཚུགས་ཟིན། — ལས་ཐེངས་གསར་པར་ནུས་པ་ཐོན་རྒྱུ།`,
      serverDisabled: name => `${name} སྤྱོད་མཚམས་བཞག་ཟིན། — ལས་ཐེངས་གསར་པར་ནུས་པ་ཐོན་རྒྱུ།`,
      toggleFailed: name => `${name} སྤེལ་བ་/བཅད་པ་བྱེད་པར་མ་ཐུབ།`,
      catalogInstallStarted: name => `${name} སྒྲིག་གི་ཡོད།... ཚར་རྗེས་གོ་གནས་གསར་པ་ལ་བེད་སྤྱོད་བྱེད།`,
      catalogInstallFailed: name => `${name} སྒྲིག་པར་མ་ཐུབ།`,
      catalogEnvPrompt: name => `${name} ལ་ཐོ་འཛུལ་བདེན་དཔང་དགོས།`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} སྤྱོད་འགོ་བཙུགས་ཡོད།`,
      authenticatedMessage: (server, count) => `${server}: ལག་ཆ་ ${count}`,
      enableTool: tool => `${tool} སྤེལ་བ།`,
      disableTool: tool => `${tool} བཅད་པ།`
    },
    keys: {
      loading: 'API ལྡེ་ཚུལ་དང་དཔང་རྟགས་ཁག་འཇུག་བཞིན་པ...',
      failedLoad: 'API ལྡེ་ཚུལ་ཁག་འཇུག་མ་ཐུབ།',
      empty: 'ད་དུང་སྡེ་ཚན་འདིར་རྒྱུན་སྒྲིག་བྱས་པ་མེད།'
    },
    model: {
      loading: 'དཔེ་དབྱིབས་ཀྱི་སྒྲིག་བཀོད་འཇུག་བཞིན...',
      appliesDesc:
        'སེ་ཤཱན་གསར་པ་ལ་ཁྱབ། ཤུགས་ལྡན་གྱི་ཁ་བརྗོད་མགྱོགས་པོར་བརྗེ་བར་རྩོམ་སྒྲིག་ཆས་ནང་དཔེ་དབྱིབས་འདེམས་ཆས་བེད་སྤྱོད་གནང་།',
      provider: 'མཁོ་སྤྲོད་པ།',
      model: 'དཔེ་དབྱིབས།',
      applying: 'ལག་བསྟར་བྱེད་བཞིན་པ...',
      defaultsLabel: 'སྔོན་སྒྲིག',
      reasoning: 'བསམ་ཞིབ།',
      reasoningOff: 'ཁ་རྒྱག',
      defaultsFailed: 'དཔེ་དབྱིབས་ཀྱི་སྔོན་སྒྲིག་ཉར་ཚགས་བྱེད་མ་ཐུབ།',
      auxiliaryTitle: 'རོགས་རམ་དཔེ་དབྱིབས་རྣམས།',
      resetAllToMain: 'ཚང་མ་གཙོ་བོར་སླར་སྒྲིག',
      auxiliaryDesc:
        'རོགས་རམ་ལས་འགན་རྣམས་སྔོན་སྒྲིག་ཐོག་གཙོ་བོའི་དཔེ་དབྱིབས་ཐོག་ལག་བསྟར་བྱེད། ལས་འགན་གང་རུང་ལ་དམིགས་བསལ་དཔེ་དབྱིབས་སྤྲད་ན་སྔོན་སྒྲིག་གི་ཚབ་ཏུ་བེད་སྤྱོད་བྱེད།',
      setToMain: 'གཙོ་བོར་སྒྲིག',
      change: 'བསྒྱུར་བ།',
      autoUseMain: 'རང་འགུལ · གཙོ་བོའི་དཔེ་དབྱིབས་བེད་སྤྱོད་བྱེད།',
      providerDefault: '(ཞབས་ཞུ་སྤྲོད་མཁན་གྱི་སྔོན་སྒྲིག)',
      fallbackAdd: 'རྒྱབ་སྐྱོར་སྣོན།',
      fallbackEmpty: 'རྒྱབ་སྐྱོར་དཔེ་དབྱིབས་མི་འདུག — དེ་ཕམ་པ་མ་གཏོགས་སྔོན་སྒྲིག་དཔེ་དབྱིབས་བེད་སྤྱོད་བྱེད།',
      notInCatalog: 'ཞབས་ཞུ་སྤྲོད་མཁན་འདིའི་དཔེ་དབྱིབས་ཐོ་ཡིག་ནང་མི་འདུག — འབོད་པ་རྣམས་རྒྱབ་སྐྱོར་ལ་ལོག་སྲིད།',
      tasks: {
        vision: {
          label: 'མཐོང་ནུས།',
          hint: 'གཟུགས་བརྙན་དཔྱད་བཞིབ།'
        },
        web_extract: {
          label: 'དྲ་བའི་ནང་དོན་འདོན་པ།',
          hint: 'ཤོག་ངོས་བསྡུས་དོན་བཟོ་བ།'
        },
        compression: {
          label: 'བཙལ་བྱུས',
          hint: 'གནད་དོན་བསྡུས་པ'
        },
        skills_hub: {
          label: 'བྱེད་ནུས་ལྟེ་བ',
          hint: 'བྱེད་ནུས་འཚོལ་བ'
        },
        approval: {
          label: 'ཆོ་འཐུས',
          hint: 'རང་འཐུས་ཆོག'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ཡོ་ཆས་ར་ས'
        },
        title_generation: {
          label: 'མཚན་བྱང་སྐྱེད',
          hint: 'ཐོན་སྐྱེལ་མཚན་བྱང'
        },
        curator: {
          label: 'གཅེས་སྐྱོང་',
          hint: 'བྱེད་ནུས་བེད་སྤྱོད་བསྡུར'
        }
      },
      moaDesc:
        'མཚན་མིག་བཟོས་པའི་སྔོན་ཚུལ་བཟོ་བ་དང་ཚང་མཐུན་དུ་འགྲོ་བའི་མཚན་མིག་གི་ནང་དུ་སྟེན་ཡོད། མཉམ་སྒྲིག་གིས་ལས་ཀྱི་མཚན་མིག་ཡིན་པས་ལས་ཀྱི་འཁོར་ལོའི་ཡང་རྟགས་ཆེན་མོ་འདུག དེའི་སྤྱི་གཉེན་ལ་རྒྱུད་འཕྲུལ་གྱི་ཆེད་ཀྱིས་རྒྱུད་འཕྲུལ་ཡོད།',
      staleAux: (count, names, provider) =>
        `${count} འབྲེལ་ལས་${count === 1 ? '' : 's'} (${names}) ${provider} ལ་ཡང་རུང་བ་ཡོད། ཁྱོད་ཀྱི་གཙོ་མོའི་མོདེལ་ལ་མ་ཡོད།`,
      otherProviders: 'གཞན་སྤྱི་གཉེན་ཁང་།',
      setDefault: 'སྔོན་དུ་བསྒྲུབ་ཅིག་ཏུ་བཀོད།',
      addPreset: 'སྔོན་ཚུལ་བསྣན་དུ་བཞག',
      addReference: 'ལྟ་གཞི་མཚན་མིག་བསྣན་དུ་བཞག',
      aggregator: 'མཉམ་སྒྲིག'
    },
    providers: {
      disconnectInTerminal: 'མཐུད་མེད (ཊར་མི་ནཱལ་ནང་བསུབ་བཀའ་རྒྱུག་པ)',
      removedTitle: 'ཁ་བྱང་བསུབས་ཟིན།',
      noProviderKeys: 'སྤྲོད་མཁན་གྱི་ API ལྡེ་མིག་མེད།',
      searchKeys: 'སྤྲོད་མཁན་འཚོལ…',
      noKeysMatch: 'ཁྱེད་ཀྱི་འཚོལ་བར་སྤྲོད་མཁན་མི་མཐུན།',
      localEndpoint: {
        title: 'ས་གནས་ / སྲོལ་བཟོའི་མཐའ་སྣེ',
        description:
          'OpenAmer དེ་ OpenAI དང་མཐུན་པའི་མཐའ་སྣེ་གང་རུང་ལ་ཕྱོགས་སྟོན། (Zyphra, vLLM, llama.cpp, Ollama སོགས)'
      },
      loading: 'སྤྲོད་མཁན་སྣོན་བཞིན་པ...',
      connectAccount: 'རྩིས་ཁྲིད་སྦྲེལ',
      haveApiKey: 'API ལྡེ་མིག་གཞན་ཡོད་དམ?',
      intro: 'ཐོགས་པ་དང་འཛུལ་བྱེད། API ལྡེ་མིག་མེད། OpenAmer ཨེཔ་ནང་ཐོན་འཛུལ་བྱེད',
      connected: 'སྦྲེལ་ཟིན',
      collapse: 'མདོ་བསྡུ',
      connectAnother: 'གཞན་པའི་མཁོ་འདོན་སྦྲེལ',
      otherProviders: 'གཞན་པའི་མཁོ་འདོན་',
      disconnect: 'སྦྲེལ་བཤོལ',
      removeConfirm: provider => `${provider} འཕྲོག་གི་རེད།`,
      removeExternalGeneric: provider => `${provider} ནི་རང་གི་ CLI ཡིས་དོ་དམ་བྱེད། དེ་ནས་སུབ།`,
      removeKeyManaged: provider => `${provider} ནི་ API ལྡེ་མིག་གིས་སྒྲིག་འགོད་བྱས་ཡོད། API ལྡེ་མིག་ནས་སུབ།`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} འབྲེལ་ཆད་བྱེད་གི་རེད། འདིས་ཊར་མི་ནལ་ (terminal) ནང་ “${command}” བེད་སྤྱོད་བྱས་ཏེ་ལག་ཆོག་ (credential) འཕྲོག་གི་རེད།`,
      removeTerminalRunning: provider => `ཊར་མི་ནལ་ནང་ ${provider} འབྲེལ་ཆད་བྱེད་ཀྱི་ཡོད།`,
      removedMessage: provider => `${provider} བསུབས་ཟིན།`,
      failedRemove: provider => `${provider} འཕྲོག་པར་མ་ཐུབ།`
    },
    sessions: {
      loading: 'ཉར་ཚགས་བྱས་པའི་སྤྱོད་ཐོན་སྣོན་བཞིན་པ…',
      archivedTitle: 'ཉར་ཚགས་བྱས་པའི་སྤྱོད་ཐོན',
      emptyArchivedTitle: 'ཉར་ཚགས་བྱས་པ་གང་ཡང་མེད།',
      emptyArchivedDesc: 'ཁ་བརྗོད་ཅིག་ཉར་ཚགས་བྱས་ན་འདིར་མི་མངོན།',
      unarchive: 'ཉར་ཚགས་ལས་ཕྱིར་འདོན',
      deletePermanently: 'གཏན་ནས་བསུབ།',
      restored: 'སླར་གསོ་བྱས།',
      autoArchiveTitle: 'རྙིང་པའི་ཁ་བརྗོད་རང་བཞིན་ཉར་ཚགས།',
      autoArchiveDesc:
        'ཁྱེད་ཀྱིས་དུས་ཡུན་ཞིག་ལ་མ་བརྟོགས་པའི་ཁ་བརྗོད་རང་བཞིན་ཉར་ཚགས་བྱེད། གོ་བཙུགས་པའི་ཁ་བརྗོད་ནམ་ཡང་ཉར་ཚགས་མི་བྱེད་ལ། གང་ཡང་བསུབ་མི་བྱེད། ཉར་ཚགས་བྱས་པའི་ཁ་བརྗོད་འདིར་སྤོ་བ་ཙམ་ཡིན།',
      autoArchiveDaysLabel: 'ཉར་ཚགས་བྱེད་པའི་དུས་ཚད',
      autoArchiveDaysUnit: 'བྱ་བ་མེད་པའི་ཉིན་གྲངས',
      autoArchiveFailed: 'རང་བཞིན་གསོག་ཉར་གསར་བཅོས་བྱེད་མི་ཐུབ',
      defaultDirTitle: 'སྔོན་སྒྲིག་ལས་གཞིའི་ཐོ་ཡིག',
      defaultDirDesc:
        'ཚོགས་ཐུན་གསར་པ་ཁ་ཐོག་འདི་ནས་འགོ་འཛུགས་ཡོད། གཞན་ཞིག་མ་འདེམས་ན། ཁྱེད་ཀྱི་ཁྱིམ་ཐོ་ཡིག་བེད་སྤྱོད་བྱེད་ཆེད་དེ་མ་བཀོད་པར་ཞོག',
      change: 'བསྒྱུར',
      choose: 'འདེམས',
      clear: 'གསལ་བཟོ',
      notSet: 'མ་བཀོད',
      failedLoad: 'གསོག་ཉར་བྱས་པའི་ཚོགས་ཐུན་འདྲེན་མི་ཐུབ',
      unarchiveFailed: 'གསོག་ཉར་ལས་ཕྱིར་འདོན་ཕམ་པ',
      deleteFailed: 'བསུབ་ཕམ་པ',
      updateDirFailed: 'སྔོན་སྒྲིག་ཐོ་ཡིག་གསར་བཅོས་བྱེད་མི་ཐུབ',
      clearDirFailed: 'སྔོན་སྒྲིག་ཐོ་ཡིག་གསལ་བཟོ་བྱེད་མི་ཐུབ',
      archivedIntro:
        'བཀོལ་སྤྱོད་ཟིན་པའི་ཆོས་ཤེས་ནི་ཕྱོགས་བསྟར་ནང་གཟིགས་མི་འདུག་ཡིན་ནའང་དེའི་ཐོག་གི་སྐད་ཆ་ཚང་མ་གནས་ཡོད། ཕྱོགས་བསྟར་ནང་གི་ཆོས་ཤེས་ནང་ Ctrl/⌘-click བྱས་ན་བཀོལ་སྤྱོད་ཟིན་པར་བྱེད',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `“${title}” རྟག་པར་འཕྲོག་གི་རེད། འདི་བསྐྱར་སྒྲིག་བྱེད་མི་ཐུབ།`,
      defaultDirUpdated:
        'གཙོ་འདོན་གྱི་བཀོལ་སྤྱོད་ཁྱབ་ཁོངས་གསར་བཅོས་བྱས་ཟིན། དེ་ལག་བསྟར་བྱེད་པར་ཆོས་ཤེས་གསར་པ (Ctrl/⌘+N) ནས་འགོ་འཛུགས',
      defaultsTo: label => `སྔོན་སྒྲིག་ (Default) ནི་ ${label} རེད།`
    },
    toolsets: {
      loadingConfig: 'སྒྲིག་བཀོད་འདྲེན་བཞིན་པ',
      savedTitle: 'བདེན་དཔང་ཉར་ཟིན',
      removedTitle: 'བདེན་དཔང་བསུབ་ཟིན',
      set: 'བཀོད',
      notSet: 'མ་བཀོད',
      selectedTitle: 'མཁོ་སྤྲོད་པ་འདེམས་ཟིན',
      failedLoad: 'ཡོ་བྱད་སྒྲིག་བཀོད་འདྲེན་ཕམ་པ',
      noProviderOptions:
        'ཡོ་བྱད་ཚོགས་འདིར་སྤྲོད་མཁན་གྱི་གདམ་ཁ་མེད། — དེ་ལས་འགུལ་བཟོས་ན་ཁྱེད་ཀྱི་ད་ལྟའི་སྒྲིག་འཛུགས་དང་མཉམ་དུ་ལས་ཀ་བྱེད།',
      noProviders: 'ད་ལྟ་ཡོ་བྱད་ཚོགས་འདིའི་ཆེད་དུ་སྤྲོད་མཁན་མི་འདུག',
      ready: 'གྲ་སྒྲིག',
      needsSignIn: 'ནང་འཛུལ་དགོས།',
      needsSetup: 'སྒྲིག་འཛུགས་དགོས།',
      openamerIncluded:
        'OpenAmer གྱི་རྒྱུན་འཛིན་དང་མཉམ་དུ་འདུས་ཡོད། — ཤུགས་ལྡན་བཟོ་བར་ OpenAmer Portal ལ་ནང་འཛུལ་བྱོས།',
      openamerAuthNeededTitle: 'OpenAmer Portal ལ་ནང་འཛུལ་བྱོས།',
      openamerAuthSignIn: 'ནང་འཛུལ།',
      openamerAuthDoneTitle: 'OpenAmer Portal སྦྲེལ་ཡོད།',
      openamerAuthDoneMessage: 'ཁྱེད་ཀྱི་རྒྱུན་འཛིན་གྱི་རྒྱབ་ངོས་མ་ལག་ཚོ་ད་ལྟ་ཤུགས་ལྡན་ཡོད།',
      openamerAuthFailed: 'OpenAmer Portal ལ་ནང་འཛུལ་མ་གྲུབ།',
      noApiKeyRequired: 'API key དགོས་མཁོ་མེད།',
      postSetupInstalledHint: 'སྒྲིག་ཟིན། གལ་སྲིད་ཅི་ཞིག་སྐྱོན་ཡོད་ན་སྒྲིག་འཛུགས་བསྐྱར་ལག་བསྟར་བྱོས།',
      postSetupRun: 'སྒྲིག་འཛུགས་ལག་བསྟར་བྱོས།',
      postSetupRerun: 'སྒྲིག་འཛུགས་བསྐྱར་ལག་བསྟར་བྱོས།',
      postSetupInstalled: 'སྒྲིག་ཟིན།',
      postSetupRunning: 'སྒྲིག་བཞིན་པ…',
      postSetupStarting: 'འགོ་འཛུགས་བཞིན་པ…',
      postSetupCompleteTitle: 'སྒྲིག་འཛུགས་མཇུག་སྒྲིལ་ཟིན།',
      postSetupErrorTitle: 'སྒྲིག་འཛུགས་ནོར་འཁྲུལ་དང་བཅས་མཇུག་སྒྲིལ་ཟིན།',
      webCapabilityUnset: 'མ་བསྒྲིགས',
      webUseForSearch: 'འཚོལ་བར་སྤྱོད།',
      webUseForExtract: 'འདོན་པར་སྤྱོད།',
      webUsedForSearch: 'འཚོལ་བའི་རྒྱབ་ཕྱོགས',
      webUsedForExtract: 'འདོན་པའི་རྒྱབ་ཕྱོགས',
      loadingModels: 'དཔེ་དབྱིབས་དཀར་ཆག་སྣོན་བཞིན་པ...',
      modelSectionTitle: 'དཔེ་དབྱིབས',
      modelInUse: 'བེད་སྤྱོད་བཞིན་པ',
      modelDefault: 'སྔོན་སྒྲིག',
      modelInactiveHint: 'དེའི་དཔེ་དབྱིབས་བསྒྱུར་བར་རྒྱབ་ཕྱོགས་འདི་དང་པོར་འདེམས་རོགས།',
      modelSelectedTitle: 'དཔེ་དབྱིབས་འདེམས་ཟིན།',
      terminalBackend: {
        sectionTitle: 'ལག་བསྟར་རྒྱབ་ཕྱོགས',
        loading: 'ལག་བསྟར་རྒྱབ་ཕྱོགས་ཞིབ་བཤེར་བཞིན་པ...',
        failedLoad: 'ཊར་མི་ནལ་རྒྱབ་ཕྱོགས་སྣོན་མ་ཐུབ།',
        ready: 'གྲ་སྒྲིག',
        needsSetup: 'སྒྲིག་འཛུགས་དགོས',
        unavailable: 'མི་ཐོབ',
        inUse: 'བེད་སྤྱོད་བཞིན་པ',
        selectedTitle: 'རྒྱབ་ཕྱོགས་འདེམས་ཟིན།',
        needsSetupHint: 'ད་ནི་རྒྱབ་ཕྱོགས་འདི་འདེམས་ཆོག — སྒྲིག་འཛུགས་མ་ཚར་བར་བཀའ་བཅོལ་རྣམས་ཕམ་ངེས།',
        selectedMessage: backend =>
          `ད་ནས་མཐའ་སྣེའི་བཀའ་བརྡ་${backend} བརྒྱུད་ནས་འཁོར་སྐྱོད་བྱེད། ལས་དུས་གསར་པར་སྤྱད་འཐུས།`,
        failedSelect: backend => `${backend} འདེམས་མ་ཐུབ།`
      },
      savedMessage: key => `${key} གསར་སྒྱུར་བྱས་ཟིན།`,
      removedMessage: key => `${key} བསུབས་ཟིན།`,
      failedSave: key => `${key} སྲུང་བཅས་པར་མ་ཐུབ།`,
      failedRemove: key => `${key} འཕྲོག་པར་མ་ཐུབ།`,
      failedReveal: key => `${key} སྟོན་པར་མ་ཐུབ།`,
      removeConfirm: key => `.env ལས་ ${key} འཕྲོག་གི་རེད།`,
      selectedMessage: provider => `${provider} ད་ལྟ་སྤྱོད་སྒོར་ཚུད་ཡོད།`,
      failedSelect: provider => `${provider} འདེམས་མ་ཐུབ།`,
      openamerAuthNeededMessage: provider =>
        `${provider} ཉར་ཚགས་བྱས་ཡོད་ཀྱང་ OpenAmer འཇུག་སྒོར་ཐོ་འཇུག་མ་བྱས་བར་སྤྱོད་སྒོར་མི་ཚུད།`,
      postSetupHint: step =>
        `བེཀ་ཨེནཌ་འདིར་ཐེངས་གཅིག་སྒྲིག་དགོས། (${step})། འདི་འཕྲུལ་འཕྲིན་འདིའི་སྟེང་གནོན་གྱི་ཡོད། སྐར་མ་ kilkuའགོར་ཆོག`,
      postSetupCompleteMessage: step => `${step} སྒྲིག་འཇུག་བྱས་ཟིན།`,
      postSetupErrorMessage: step => `${step} ལོག་ (log) བརྟག་གོས།`,
      postSetupFailed: step => `${step} སྒྲིག་ཆས་ (setup) གནོན་པར་མ་ཐུབ།`,
      webSearchActive: backend => `འཚོལ་བཤེར། ${backend}`,
      webExtractActive: backend => `ཕྱིར་ཐོན་ (Extract): ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `ད་ནས་${provider} ཡིས་དྲ་བའི་${capability} སྒྲུབ་ཀྱི་ཡོད།`,
      failedSelectCapability: provider => `${provider} སྒྲིག་མ་ཐུབ།`,
      modelCount: count => `${count} དཔེ་དབྱིབས་${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} གླེང་མོལ་གསར་པར་སྤྱོད་རྒྱུ་ཡིན།`,
      failedSelectModel: model => `${model} འདེམས་མ་ཐུབ།`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'རང་བཟོ་མཐུད་མཐུད།',
      delete: 'མཐུད་མཐུད་སྤྲོད་པ།',
      emptyTitle: 'རང་བཟོ་མཐུད་མཐུད་མེད།',
      emptyDesc: 'OpenAI དང་མཐུན་པའི་ endpoint ཞིག་གཤེས་སུ་སྣོན་དགོས།',
      providerId: 'མཁྲེས་པའི་ངོས་འཛིན།',
      endpointUrl: 'མཐུད་མཐུད་ཁ་ཕྱོགས།',
      defaultModel: 'གོ་རིམ་དཔེ་མཚུན་',
      apiKey: 'API སྒྲིལ་མོ',
      useForNewChats: 'ཁ་བརྡ་གསར་པར་བེད་སྤྱོད་བྱེད་པ།',
      discover: 'མਾདེལ་རིགས་རྙེད་སྤྲོད་པ།',
      newEndpoint: 'མཐའ་མཚམས་གསར་པ།'
    },
    computerUse: {
      checking: 'Computer Use གནས་བབས་བརྟག་ཞིབ་བྱེད་ཀྱི་ཡོད།',
      installHint: 'འདི་ machines བེད་སྤྱོད་གཏོང་ཆེད་ cua-driver backend འོག་ཏུ་སྒྲིག་པ།',
      screenRecording: 'ཡོལ་ངོས་ཀྱི་བརྙན་ཕབ།',
      driverHealth: 'Driver འཕྲོད་བསྟེན།',
      ready: 'Computer Use གྲ་སẵnཡོས། བཀོད་པར་ app འདུ་འཛུམ་བྱེད་པ་དང་ click བྱེད་པར་རེའུ་མིར་སླབ་རོགས།'
    },
    uninstall: {
      dangerZone: 'ཉེན་ཁ་ཅན་གྱི་ས་ཆ།',
      confirm: 'ཕྱིར་འཐེབས་བྱེད་པར་ and  and བརྟག་པ།',
      action: 'OpenAmer ཕྱིར་འཐེབས།',
      guiTitle: 'Chat GUI ཁོ་ན་ཕྱིར་འཐེབས།',
      guiDesc: 'Desktop app འདི་ཕྱིར་འཐེབས། OpenAmer agent དང་ configuration དེ་ཉིད་  conversación ཚང་མ་འདུག',
      guiConsequence: 'Desktop Chat GUI (འདི་ app དང་དེའི་གནས་ཚུལ།)',
      liteTitle: 'GUI + agent ཕྱིར་འཐེལ། གནས་ཚུལ་ཉར་བ།',
      liteDesc:
        'བཀོལ་སྤྱོད་དང་ OpenAmer འཐུས་མི་བསུབ་ཀྱང་། བཀོད་སྒྲིག ཁ་བརྡ། གསང་བ་བཅས་ཕྱིས་སུ་བསྐྱར་སྒྲིག་བྱེད་པའི་ཆེད་དུ་ཉར་ཚགས་བྱེད་དགོས།',
      liteConsequence: 'ཁ་བརྡའི་ GUI དང་ OpenAmer འཐུས་མི། (བཀོད་སྒྲིག ཁ་བརྡ། གསང་བ་བཅས་ཉར་ཚགས་བྱས་ཡོད།)',
      fullTitle: 'ཚང་མ་ཕྱིར་འཐེབས།',
      fullDesc:
        'བཀོལ་སྤྱོད་དང་། འཐུས་མི། བཀོལ་སྤྱོད་པའི་གནས་ཚུལ་ཡོངས་རྫོགས་སུབ་པ། - བཀོད་སྒྲིག ཁ་བརྡ། དུས་བཀག་ལས་དོན། གསང་བ། དྲན་ཐོ།',
      fullConsequence:
        'ཡོངས་རྫོགས། - ཁ་བརྡའི་ GUI དང་ OpenAmer འཐུས་མི། དེ་མིན་ཁྱེད་ཀྱི་བཀོད་སྒྲིག ཁ་བརྡ། གསང་བ། དྲན་ཐོ་བཅས་ཡོངས་རྫོགས།'
    },
    billingUi: {
      threshold: 'ཚད་གཞི།',
      thresholdAria: 'རང་འགུལ་བསྐྱར་ཁ་སྐོང་གི་ཚད་གཞི།',
      reloadTo: 'སླར་གསོར་བྱེད་པ།',
      reloadToAria: 'རང་འགུལ་བསྐྱར་ཁ་སྐོང་གི་བསྐྱར་སྒྲིག་ཚད།',
      turnOffQuestion: 'རང་འགུལ་བསྐྱར་ཁ་སྐོང་སྒོ་རྒྱག་པར་བྱ་དགོས་སམ།',
      turnOff: 'བិད་པ།',
      disable: 'བཀག་བཅོས།',
      openVerification: 'དཔྱངས་དཔོག་ཤིག་འདྲེབས།',
      dismiss: 'འཇོག་བསྐྱུར།',
      waiting: 'དཔྱངས་དཔོག་ལེད་ཀྱི་བསྒྲུབ་སྒོ་བཞིན་བདེན་དུ་བག་བཅོད།',
      verifyToContinue: 'མཐའ་མི་མངོན་གྱིར་དཔྱངས་དཔོག་བསྒྲུབ་བྱེད།',
      openPortal: 'སྒོ་ཁང་འདྲེབས།',
      currentPlan: 'ད་ལྟའི་འགན་སྐྱེད།',
      scheduled: 'བསྡད་ཟིན།',
      downgrade: 'འགན་སྐྱེད་སྲ་བརྒྱད།',
      backToBilling: 'དངུལ་མཁན་ལ་ལོག',
      plans: 'འགན་སྐྱེད་ཚོགས།',
      noPlans: 'ད་ལྟར་འགན་སྐྱེད་གཞན་ལ་བསྒྲུབ་ཐབས་མེད།',
      tryAgain: 'ཡང་བསྒྲུབ་བྱེད་ཐེངས།'
    },
    memoryProvider: {
      loadFailed: error => `དངོས་མཚན་མཁོ་བྱེད་ཀྱི་བསྒྲུབ་སྐྱེད་མ་སོང་། ${error}`,
      retry: 'ཡང་བསྒྲུབ།',
      loading: 'དངོས་མཚན་མཁོ་བྱེད་ཀྱི་བསྒྲུབ་སྐྱེད་བཞག་བསྟན་གྱི་ཡོད།...',
      settingsTitle: label => `${label} བསྒྲུབ་སྐྱེད།`,
      pillSet: label => `${label} བསྒྲུབ་ཟིན།`,
      pillUnset: label => `${label} བསྒྲུབ་མ་བསྒྲུབ་ཀྱང་དུས།`,
      fullConfig: 'མཐའ་མངོན་བསྒྲུབ་སྐྱེད།...'
    }
  },
  skills: {
    skillArchivedTitle: 'ལག་རྩལ་མཛོད་བཞག་ཟིན།',
    skillArchivedMessage: '`openamer curator restore` བརྒྱུད་ནས་སླར་གསོ་བྱེད་ཐུབ།',
    hub: {
      searchPlaceholder: 'ལག་རྩལ་ལྟེ་གནས་འཚོལ།',
      search: 'འཚོལ།',
      searching: 'འཚོལ་བཞིན་པ...',
      connectingHubs: 'ལག་རྩལ་ལྟེ་གནས་དང་སྦྲེལ་བཞིན་པ...',
      connectedHubs: 'སྦྲེལ་ཟིན་པའི་ལྟེ་གནས་ཚུ།:',
      featured: 'ཁྱད་འཕགས་ལག་རྩལ།',
      landingHint: 'གཞུང་གི་དཀར་ཆག GitHub དང་སྤྱི་ཚོགས་ཀྱི་འབྱུང་ཁུངས་ནས་སྤྱོད་ཆོག་པའི་ལག་རྩལ་ལ་གཟིགས་པར་ལྟེ་གནས་འཚོལ།',
      noResults: 'ལྟེ་གནས་ནང་མཐུན་པའི་ལག་རྩལ་མ་རྙེད།',
      installed: 'བཙུགས་ཟིན།',
      install: 'བཙུགས།',
      installing: 'བཙུགས་བཞིན་པ...',
      uninstall: 'བཙུགས་པ་བསུབ།',
      uninstalling: 'བཙུགས་པ་བསུབ་བཞིན་པ...',
      updateAll: 'བཙུགས་ཟིན་པ་གསར་སྒྱུར།',
      updating: 'གསར་སྒྱུར་བཞིན་པ...',
      preview: 'སྔོན་ལྟ།',
      scan: 'བརྟག་ཞིབ།',
      scanning: 'བརྟག་ཞིབ་བྱེད་བཞིན་པ...',
      close: 'ཁ་རྒྱག',
      files: 'ཡིག་ཆ་ཚོ།',
      noReadme: 'ལག་རྩལ་འདི་ལ་ SKILL.md གྱི་སྔོན་ལྟ་མི་འདུག',
      trust: {
        builtin: 'ནང་འདུས།',
        trusted: 'ཡིད་ཆེས་ཆོག་པ།',
        community: 'སྤྱི་ཚོགས།'
      },
      verdictSafe: 'བདེ་འཇགས།',
      verdictCaution: 'ཉེན་བརྡ།',
      verdictDangerous: 'ཉེན་ཁ་ཆེ།',
      policyAllow: 'སྒྲིག་འཇུག་ཆོག',
      policyAsk: 'སྒྲིག་འཇུག་སྔོན་བརྟག་ཞིབ།',
      policyBlock: 'སྲོལ་ཡིག་གིས་སྒྲིག་འཇུག་བཀག་ཡོད།',
      noFindings: 'བདེ་འཇགས་ཀྱི་རྙེད་དོན་མེད།',
      updateStarted: 'སྒྲིག་ཟིན་པའི་ལག་རྩལ་གསར་སྤེལ་བྱེད་བཞིན།...',
      actionFailed: 'ལག་རྩལ་གྱི་བྱ་ལས་ཕམ་ཉེས།',
      actionLog: 'བྱ་ལས་དྲན་ཐོ།',
      loadFailed: 'ལག་རྩལ་ལྟེ་གནས་འདྲེན་ཐུབ་མ་སོང་།',
      previewFailed: 'ལག་རྩལ་སྔོན་ལྟ་ཕམ་སོང་།',
      scanFailed: 'བདེ་འཇགས་ཞིབ་བཤེར་ཕམ་སོང་།',
      searchFailed: 'ལྟེ་གནས་ཚོལ་བ་ཕམ་སོང་།',
      resultCount: (count, ms) => `འབྲས་བུ་ ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `དུས་ཚོད་བརྒལ་བ། ${sources}`,
      findings: count => `རྙེད་ཆ་ ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} སྒྲིག་འཇུག་བྱེད་བཞིན་པ…`,
      uninstallStarted: name => `${name} སྒྲིག་འཇུག་ཕྱིར་འདོན་བྱེད་བཞིན་པ…`
    },
    toolsetsRefreshFailed: 'ཡོ་ཤེས་སྡེ་གསར་བསྟེན་མ་སྨོན།',
    skillEnabled: 'སྒྲུབ་བྱེད་ཡོད།',
    skillDisabled: 'སྒྲུབ་བཀག',
    toolsetEnabled: 'ཡོ་ཤེས་སྡེ་སྒྲུབ་བྱེད་ཡོད།',
    toolsetDisabled: 'ཡོ་ཤེས་སྡེ་བཀག',
    sortMostUsed: 'མང་ཆེ་བརྗོད།',
    sortAlpha: 'ཀ–ཟ',
    sortMostUsedDesc: '↓ མང་ཆེ་བརྗོད།',
    sortLeastUsedAsc: '↑ མང་ཉུང་བརྗོད།',
    enableAll: 'ཚང་མར་སྒྲུབ།',
    disableAll: 'ཚང་མར་བཀག',
    disableUnused: 'མེད་བརྗོད་ཚང་མར་བཀག',
    bulkNoChange: 'བསྡུས་བཅོས་མེད།',
    provenance: {
      agent: 'སྦྱངས་པ།',
      bundled: 'འཁོར་བའི།',
      hub: 'ལྟེ་གནས།'
    },
    changesApplyNewSessions: 'བསྡུས་ཚད་ནི་གསར་པའི་ཚོགས་ལ་ལག་བསྒྲུབ་བྱེད།',
    skillUpdated: 'སྒྲུབ་བསྟེན་བཅོས།',
    edit: 'བཤགས་འགྲིག',
    archive: 'ཡོད་རྒྱན།',
    tabSkills: 'ཤེས་ཡོན',
    tabToolsets: 'ལག་ཆས',
    tabMcp: 'MCP',
    tabHub: 'ཞིབ་བརྕོལ་གཞི',
    all: 'ཐམས་ཅད',
    searchSkills: 'ཤེས་ཡོན་འཚོལ་བ...',
    searchToolsets: 'ལག་ཆས་འཚོལ་བ...',
    refresh: 'ཤེས་ཡོན་བསྐྱར་གསོ',
    refreshing: 'ཤེས་ཡོན་བསྐྱར་གསོ་བཞིན་པ',
    loading: 'ནུས་པ་ཁག་འདྲེན་བཞིན་པ...',
    noSkillsTitle: 'ཤེས་ཡོན་མི་རྙེད',
    noSkillsDesc: 'དམིགས་བསལ་ཁྱབ་ཆེ་བའི་འཚོལ་བྱེད་པའམ་རིགས་མི་འདྲ་བ་ཞིག་བེད་སྤྱོད་བྱེད་རོགས།',
    noToolsetsTitle: 'ལག་ཆས་ཚོགས་པ་མི་རྙེད',
    noToolsetsDesc: 'དམིགས་བསལ་ཁྱབ་ཆེ་བའི་འཚོལ་བྱེད་ཀྱི་དྲི་བ་ཞིག་བེད་སྤྱོད་བྱེད་རོགས།',
    noDescription: 'ཞིབ་བཤད་མེད་པ',
    configured: 'སྒྲིག་སྟངས་བྱས་པ',
    needsKeys: 'ཐོན་ཐོ་དགོས་པ',
    visionModelHint:
      'མིག་ཤེས་ནི་ཁྱེད་ཀྱི་ཆ་ཤས་མོདེལ་བཀོད་སྒྲིག་དང་ལེན་པ་ཡིན། པར་རིས་ནུས་པའི་མོདེལ་དེ་ཁྱེད་ཀྱིས་དེར་བདམས་པ་ཡིན་པས་',
    visionModelLink: 'མིག་ཤེས་མོདེལ་བཀོད་སྒྲིག་ཡིག་ཆའི་ནང་དུ་བདམས་པར་བྱེད་རོགས།',
    toolsetsEnabled: (enabled, total) => `ལག་ཆའི་ཚོགས་${enabled}/${total} སྤྱོད་སྒོ་ཕྱེ་ཡོད།`,
    configureToolset: label => `${label} སྒྲིག་འགོད་བྱེད།`,
    toggleToolset: label => `${label} ལག་ཆའི་ཚོགས་སྒོ་འབྱེད་འཛུམས་བྱེད།`,
    skillsLoadFailed: 'ཤེས་ཡོན་འདྲེན་ཐུབ་མེད་བྱུང',
    appliesToNewSessions: name => `${name} གླེང་མོལ་གསར་པར་སྤྱོད་རྒྱུ་ཡིན།`,
    failedToUpdate: name => `${name} གསར་སྒྱུར་བྱེད་མ་ཐུབ།`,
    bulkUpdated: count => `གླེང་མོལ་གསར་པའི་ཆེད་དུ་ ${count} ${count === 1 ? 'item' : 'items'} གསར་སྒྱུར་བྱས་ཟིན།`,
    usageCount: count => `ཐེངས་${count} སྤྱད་ཟིན།`,
    emptyNoneFound: noun => `${noun} མ་རྙེད།`,
    emptyNothingMatches: query => `“${query}” དང་མཐུན་པ་མི་འདུག`,
    emptyNoneAvailable: noun => `ད་དུང་${noun} མི་འདུག`,
    tabPlugins: 'སྦྱོར་མཐེབ་',
    searchPlugins: 'སྦྱོར་མཐེབ་འཚོལ་བ...',
    pluginsCount: n => `${n} ཁ་སྣོན་ཆས`,
    pluginsEmptyTitle: 'སྦྱོར་མཐེབ་གང་ཡང་མ་རྙེད་',
    pluginsEmptyDesc: 'གོང་གི་ Git སྒྲོམ་ལས་གཅིག་སྒྲུབ་པར་མཛོས། སྦྱོར་མཐེབ་རྣམས་བ etkinམ་གྱུར་བར་དུ་ལས་ཀ་མི་འགྱུར།',
    pluginsNoMatch: 'འཚོལ་བའི་ནང་སྦྱོར་མཐེབ་གང་ཡང་མཐོང་མ་རྙེད་',
    pluginsLoadFailed: 'སྦྱོར་མཐེབ་ཁ་ཕྱེ་མ་ཐུབ།',
    pluginsInstall: 'སྒྲིག་འཛུགས།',
    pluginsInstallOk: name => `སྦྱོར་མཐེབ་ "${name}" སྒྲུབ་འགྲུབ།`,
    pluginsInstallFailed: 'སྒྲུབ་པར་མ་མཐུབ།',
    pluginsInstallPlaceholder: 'བདག་པོ་/སྒྲོམ་ འམ་ https://github.com/owner/repo',
    pluginsRescan: 'སླར་ཡང་བརྟག་པ།',
    pluginsRescanFailed: 'སླར་ཡང་བརྟག་པ་མ་མཐུབ།',
    pluginsStatusDisabled: 'མ་བ etkin',
    pluginsStatusEnabled: 'བ etkin',
    pluginsSearchFailed: 'GitHub འཚོལ་བར་མ་མཐུབ།',
    pluginsDiscoverAction: query => `GitHub ནང་ "${query}" འཚོལ་བ།`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin རྟགས་བཤད་བྱས་པའི་ཕྱིར་ཁང་ཚང་མིན་ "${query}" བརྙེད་མཁན`,
    pluginsDiscoverEmpty: query =>
      `GitHub ནང་ "${query}" མ་རྙེད། འཚོལ་བས་ openamer-plugin ཀྱི་བརྗོད་词ཡོད་པའི་སྒྲོམ་རྣམས་ལས་རྙེད། དེ་བཞིན་གདན་འདྲེན་མ་བྱས་པའི་ GitHub འཚོལ་བར་ཚད་གཞི་ཡོད། དེའི་ཚབ་ཏུ་བདག་པོ་/སྒྲོམ་གྱི་མིང་གསལ་པོ་སྒྲུབ་པར་མཛོས།`,
    pluginsStatusInactive: 'མ་སྤྲུལ།',
    pluginsToggleFailed: 'སྦྱོར་མཐེབ་ཀྱི་གནས་བབས་བརྗེ་མ་ཐུབ།'
  },
  starmap: {
    title: 'དྲན་ཉར་རིས་བཀོད',
    close: 'དྲན་ཉར་རིས་བཀོད་ཁ་རྒྱག',
    refresh: 'བསྐྱར་གསོ',
    memory: 'དྲན་ཉར',
    filterAll: 'ཡོངས',
    filterUsed: 'བེད་སྤྱོད',
    filterLearned: 'སྦྱངས་པ',
    viewGraph: 'རིས་བཀོད',
    loadFailed: 'དྲན་ཉར་རིས་བཀོད་བཀང་མ་ཐུབ',
    loading: 'བཀང་བཞིན་པ…',
    emptyTitle: 'ད་དུང་སྦྱངས་པ་མེད',
    emptyDesc:
      'OpenAmer ཀྱིས་ཁྱེད་ཀྱི་ལས་ཀའི་ཆེད་དུ་སྤྱོད་ནུས་དང་དྲན་ཉར་གསར་བཟོ་བྱེད་པ་དང་བསྟུན་ནས་དེ་དག་འདིར་མངོན་ཤར་བྱེད།',
    share: 'ས་ཁྲ་མཉམ་སྤྱོད',
    shareHint:
      'ས་ཁྲ་འདི་མཉམ་སྤྱོད་བྱེད་པར་ཨང་རྟགས་བཤུས་ཤིག ཡང་ན་གཅིག་སྦྱར་ཏེ་བཀང་ཤིག དེའི་ནང་བཀོད་སྒྲིག་ཁོ་ན་ཚུད་པ་དང་། ཁྱེད་ཀྱི་དྲན་ཉར་དང་སྤྱོད་ནུས་ཀྱི་ཡིག་ཆ་མི་ཚུད།',
    shareTitle: 'ས་ཁྲ་ནང་འདྲེན / ཕྱིར་འདྲེན',
    sharePlaceholder: 'ས་ཁྲའི་ཨང་རྟགས་སྦྱར…',
    copy: 'ས་ཁྲའི་ཨང་རྟགས་བཤུས',
    copied: 'བཤུས་ཟིན!',
    importMap: 'ས་ཁྲ་ནང་འདྲེན',
    importBtn: 'བཀང',
    importEmpty: 'ས་ཁྲའི་ཨང་རྟགས་སྦྱར་ནས་འཇུག',
    importedBadge: 'ནང་འདྲེན་བྱས་པའི་ས་ཁྲ',
    resetToMine: 'ངའི་ས་ཁྲར་ཕྱིར་ལོག',
    subtitle: (nodes, clusters) => `${nodes} རིག་རྩལ་ ${clusters} སྡེ་ཚན་ཁག་ནང་།`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ཡོད་པའི་ས་ཁྲ་ཞིག་བླངས་ཟིན།`
  },
  agents: {
    close: 'ལས་ཚབ་ཁ་རྒྱག',
    title: 'ཤིང་སྡོང་སྐྱེད',
    subtitle: 'ད་ལྟའི་ཐེངས་ཀྱི་ལས་ཚབ་ཆུང་བའི་དངོས་བྱ་བ།',
    emptyTitle: 'དངོས་ལས་ཚབ་མེད',
    emptyDesc: 'ཐེངས་ཤིག་གིས་ལས་ཀ་མངག་པའི་ཚེ། བུ་ལས་ཚབ་ཚུས་རང་གི་འཕེལ་རིམ་འདིར་བརྒྱུད་སྤྲོད་བྱེད།',
    running: 'འཁོར་བཞིན',
    failed: 'ཕམ་པ',
    done: 'འགྲུབ་ཟིན',
    streaming: 'བརྒྱུད་སྤྲོད',
    files: 'ཡིག་ཆ',
    ageNow: 'ད་ལྟ',
    moreFiles: count => `ཡིག་ཆ་${count} ཐེབས་པ`,
    delegation: index => `ལས་འགན་བཅོལ་བ་${index}`,
    workers: count => `ལས་བྱེད་${count}`,
    workersActive: count => `${count} བྱ་འགུལ་ནང་།`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} བྱ་འགུལ་ནང་།`,
    failedCount: count => `${count} ལམ་ལྷོངས་མ་བྱུང་།`,
    toolsCount: count => `ལག་ཆ་${count}`,
    filesCount: count => `ཡིག་ཆ་${count}`,
    updatedAgo: age => `${age} གསར་བཅོས་བྱས་པ`,
    ageSeconds: seconds => `སྐར་ཆ་${seconds} སྔོན།`,
    ageMinutes: minutes => `སྐར་མ་${minutes} སྔོན།`,
    ageHours: hours => `ཆུ་ཚོད་${hours} སྔོན།`,
    ageDays: days => `ཉིན་${days} སྔོན།`,
    durationSeconds: seconds => `སྐར་ཆ་${seconds}`,
    durationMinutes: (minutes, seconds) => `སྐར་མ་${minutes} དང་སྐར་ཆ་${seconds}`,
    tokens: value => `ཊོ་ཀེན་${value}`
  },
  commandCenter: {
    close: 'བཀའ་བརྡ་ལྟེ་གནས་ཁ་རྒྱག',
    paletteTitle: 'བཀའ་བརྡ་ཐོ་ཡིག',
    back: 'ཕྱིར་ལོག',
    searchPlaceholder: 'ཐེངས་དང་མཐོང་རིས། བྱ་བ་བཙལ',
    goTo: 'ལ་འགྲོ',
    goToSession: 'ཐེངས་ལ་འགྲོ',
    branches: 'ཡན་ལག',
    commands: 'བཀའ་བཅོལ',
    commandCenter: 'བཀའ་བཅོལ་ལྟེ་གནས',
    appearance: 'ཕྱི་ཚུལ',
    settings: 'སྒྲིག་བཀོད',
    changeTheme: 'བརྗོད་གཞི་བརྗེ་བ།',
    changeColorMode: 'ཚོན་མདོག་ཐབས་ལམ་བརྗེ་བ…',
    pets: {
      title: 'གཅེས་སེམས་ཅན',
      placeholder: 'གཅེས་སེམས་ཅན་འཚོལ་བ…',
      loading: 'petdex གཟུགས་བརྙན་ཁང་འདྲེན་བཞིན…',
      error: 'petdex གཟུགས་བརྙན་ཁང་ལ་འབྲེལ་མ་ཐུབ།',
      staleBackend:
        'གཅེས་སེམས་ཅན་བེད་སྤྱོད་བྱེད་པར་ OpenAmer ལ་བསྐྱར་འཚུགས་བྱོས — རྒྱབ་ཕྱོགས་མ་ལག་དེ་ཁྱད་ཆོས་འདི་ལས་སྔ་མོ་ཡིན།',
      empty: 'མཐུན་པའི་གཅེས་སེམས་ཅན་མེད།',
      turnOff: 'ཁ་རྒྱོབ',
      turnOn: 'ཁ་ཕྱེ',
      installed: 'སྒྲིག་ཟིན།',
      generatedTag: 'བཟོས་ཟིན།',
      adoptFailed: 'གཅེས་སེམས་ཅན་དེ་ཉར་མ་ཐུབ།',
      toggleFailed: 'གཅེས་སེམས་ཅན་དེའི་གནས་སྟངས་བརྗེ་མ་ཐུབ།',
      noneAvailable: 'གཅེས་སེམས་ཅན་མི་འདུག — སྒྲིག་པར་འོག་ནས་གཅིག་འདེམས།'
    },
    generatePet: {
      title: 'སྙིང་ཉེ་བཟོ་བ',
      placeholder: 'བཟོ་བར་སྙིང་ཉེའི་འགྲེལ་བཤད་བྱོས…',
      promptHint: 'འགྲེལ་བཤད་འབྲི་ནས་ Enter མནན་ན་རྣམ་པ་བཞི་བཟོ།',
      readyHint: 'ཁྱེད་ཀྱི་འགྲེལ་བཤད་ནས་རྣམ་པ་བཞི་བཟོ་བར་ Enter མནན།',
      generate: 'བཟོ་བ',
      generating: 'བཟོ་བཞིན…',
      retry: 'ཡང་བསྐྱར།',
      hatch: 'འཐོན',
      spawning: 'སྐྱེ་བཞིན…',
      hatching: 'ཁྱེད་ཀྱི་སྙིང་ཉེ་སྒོ་ང་ནས་འཐོན་བཞིན…',
      hatchingSub: 'དེ་ལ་སྲོག་སྦྱིན་བཞིན…',
      hatched: 'དེ་འཐོན་སོང་།',
      hatchComposing: 'དེ་ཁ་སྒྲིག་བཞིན…',
      hatchSaving: 'ཉེ་བར་ཕྱིན་པ…',
      namePlaceholder: 'སྙིང་ཉེར་མིང་བཏོན',
      staleBackend: 'སྙིང་ཉེ་བཟོ་བར་ OpenAmer གསར་སྤེལ་བྱོས།',
      backgroundHint: 'འདི་ཁ་རྒྱབ་ཆོག — ལས་ཚར་ན་ OpenAmer ཀྱིས་ཁྱེད་ལ་བརྡ་ལན་སྤྲོད་ངེས།',
      slowProviderHint: 'འདིར་སྐར་མ་འགའ་ཙམ་འགོར་སྲིད།',
      remix: 'བསྐྱར་སྒྲིག',
      remixConfirmTitle: 'རྣམ་པ་འདི་བསྐྱར་སྒྲིག་བྱས་ན?',
      remixConfirmBody:
        'འདིས་འདི་འགོ་འཛུགས་ཀྱི་གཞིར་བཟུང་སྟེ་ཟིན་བྲིས་གསར་པའི་ཚོགས་ཤིག་བཟོ་གི་རེད། སྐར་མ་ཁ་ཤས་འགོར་སྲིད།',
      genericError: 'བཟོ་སྐྲུན་ཕམ་ཉེས་བྱུང་། — ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད་དམ་ཡང་ན་གྲོས་འཆར་ཞིག་འདེམས་རོགས།',
      referenceImageTooLarge: 'དཔྱད་གཞིའི་པར་རིས་ཆེ་དྲགས་ཡོད། 16 MB ལས་ཆུང་བ་ཞིག་བེད་སྤྱོད་བྱོས།',
      referenceImageInvalid: 'དཔྱད་གཞིའི་པར་རིས་དེ་ཀློག་མ་ཐུབ། PNG, JPG, WebP, ཡང་ན་ GIF ཞིག་ཚོད་ལྟ་བྱོས།',
      adopt: 'ལག་ལེན',
      startOver: 'བསྐྱར་འགོ་ཚུགས',
      hatchRow: (_state, done, total) => `སྒྲོམ་ ${done}/${total} རིས་མོ་འབྲི་བཞིན་པ…`
    },
    installTheme: {
      title: 'བརྗོད་གཞི་སྒྲིག་འཇུག…',
      pageTitle: 'བརྗོད་གཞི་སྒྲིག་འཇུག',
      placeholder: 'VS Code Marketplace ལ་འཚོལ...',
      loading: 'ཚོང་ར་ལ་འཚོལ་བཞིན་པ...',
      error: 'ཚོང་ར་ལ་སླེབས་མ་ཐུབ།',
      empty: 'མཐུན་པའི་བརྗོད་གཞི་མེད།',
      install: 'སྒྲིག་འཇུག',
      installing: 'སྒྲིག་འཇུག་བྱེད་བཞིན་པ...',
      installed: 'སྒྲིག་འཇུག་བྱས་ཟིན།',
      installs: count => `སྒྲིག་འཇུག་ཐེངས་${count}`
    },
    settingsFields: 'སྒྲིག་བཀོད་ཀྱི་ཁྱོན',
    mcpServers: 'MCP ཞབས་ཞུགས་ཆས',
    archivedChats: 'ཡིག་མཛོད་གླེང་མོལ',
    sections: {
      maintenance: 'བཞག་སྲུང',
      sessions: 'སྐབས་ཁག',
      system: 'མ་ལག',
      usage: 'བེད་སྤྱོད།'
    },
    sectionDescriptions: {
      maintenance: 'རྟོག་ཞིབ། ཉར་ཚགས། འཛིན་སྐྱོང་པ། དང་དྲན་ཤེས་གནས་ཚུལ།',
      sessions: 'ཚོགས་ཐུན་འཚོལ་ཞིབ་དང་དོ་དམ།',
      system: 'གནས་སྟངས། ཟིན་ཐོ། དང་མ་ལག་བྱ་བ།',
      usage: 'ཊོ་ཀེན། གོང་ཚད། དང་རིག་རྩལ་གྱི་བྱ་སྤྱོད་དུས་ཚོད་ནང་།'
    },
    nav: {
      newChat: {
        title: 'ཚོགས་ཐུན་གསར་པ།',
        detail: 'ཚོགས་ཐུན་གསར་པ་འགོ་འཛུགས།'
      },
      settings: {
        title: 'སྒྲིག་བཀོད།',
        detail: 'OpenAmer ཌེསཀཊོཔ་སྒྲིག་བཀོད།'
      },
      skills: {
        title: 'ནུས་པ།',
        detail: 'རིག་རྩལ། ཡོ་བྱད། དང་ MCP སར་བར།'
      },
      messaging: {
        title: 'འཕྲིན་གཏོང་།',
        detail: 'Telegram, Slack, Discord དང་དེ་མིན་གཞན་པ་སྒྲིག་བཀོད་བྱེད།'
      },
      artifacts: {
        title: 'ཐོན་རྫས།',
        detail: 'བཟོས་ཐོན་ལ་ལྟ་ཞིབ་བྱེད།'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ཚོགས་ཐུན་སྒྲོམ།',
        detail: 'ཚོགས་ཐུན་འཚོལ་ཞིབ། གཏན་འཁེལ། དང་དོ་དམ།'
      },
      system: {
        title: 'མ་ལག་སྒྲོམ།',
        detail: 'འཛུལ་སྒོ་གནས་སྟངས། ཟིན་ཐོ། བསྐྱར་འཚུགས/གསར་སྤེལ།'
      },
      usage: {
        title: 'བེད་སྤྱོད་པེ་ནེལ',
        detail: 'ཊོ་ཀེན། གོང་ཚད། དང་སྤྱོད་རྩལ་བྱེད་སྒོ'
      }
    },
    providerNavigate: 'འགྲོ་བསྐྱོད',
    providerSessions: 'ལས་སྐབས',
    refresh: 'བསྐྱར་གསོ',
    refreshing: 'བསྐྱར་གསོ་བཞིན་པ...',
    noResults: 'མཐུན་པའི་གྲུབ་འབྲས་མ་རྙེད།',
    pinSession: 'ལས་སྐབས་གཏན་འཇགས',
    unpinSession: 'ལས་སྐབས་གཏན་འཇགས་བཤིག',
    exportSession: 'ལས་སྐབས་ཕྱིར་འདྲེན',
    deleteSession: 'ལས་སྐབས་བསུབ',
    noSessions: 'ད་དུང་ལས་སྐབས་མེད།',
    gatewayRunning: 'འཕྲིན་བརྒྱུད་འཛུལ་སྒོ་འཁོར་བཞིན་པ',
    gatewayStopped: 'འཕྲིན་བརྒྱུད་འཛུལ་སྒོ་མཚམས་ཆད།',
    restartGateway: 'འཛུལ་སྒོ་བསྐྱར་འགོ་འཚུགས',
    gatewayRestartFailed: 'འཛུལ་སྒོ་བསྐྱར་འགོ་འཚུགས་མ་ཐུབ།',
    updateOpenAmer: 'OpenAmer གསར་སྤེལ',
    actionRunning: 'འཁོར་བཞིན་པ',
    actionDone: 'གྲུབ་ཟིན',
    actionFailed: 'མ་ཐུབ',
    actionStartedWaiting: 'བྱ་སྤྱོད་འགོ་བཙུགས། གནས་སྟངས་ལ་སྒུག...',
    loadingStatus: 'གནས་སྟངས་འདྲེན་བཞིན...',
    recentLogs: 'ཉེ་ཆར་གྱི་ཐོ་ཡིག',
    noLogs: 'ད་དུང་ཐོ་ཡིག་མ་འདྲེན།',
    statSessions: 'སྐབས་ཁག',
    statApiCalls: 'API འབོད་པ',
    statTokens: 'ཊོ་ཀེན་ནང་/ཕྱིར',
    statCost: 'ཚོད་རྩིས་རིན་ཐང',
    loadingUsage: 'བཀོལ་སྤྱོད་འདྲེན་བཞིན...',
    retry: 'ཡང་བསྐྱར་ཚོད་ལྟ',
    dailyTokens: 'ཉིན་བཞིན་ཊོ་ཀེན',
    input: 'ནང་འཇུག',
    output: 'ཕྱིར་འདོན',
    noDailyActivity: 'ཉིན་བཞིན་བྱ་སྤྱོད་མེད།',
    topModels: 'མཐོ་ཤོས་མོ་ཌེལ',
    noModelUsage: 'ད་དུང་མོ་ཌེལ་བཀོལ་སྤྱོད་མེད།',
    topSkills: 'མཐོ་ཤོས་ཤེས་རྩལ',
    noSkillActivity: 'ད་དུང་ཤེས་རྩལ་གྱི་བྱ་སྤྱོད་མེད།',
    logFile: 'ཐོ་ཡིག་ཡིག་ཆ',
    logLevel: 'རིམ་པ',
    logSearchPlaceholder: 'ཐོ་ཡིག་ཕྲེང་བ་ཚགས་...',
    maintenance: {
      runOps: 'བརྟག་ཞིབ',
      doctor: 'doctor བཏང་',
      doctorDesc: 'གཞི་བཙུགས་དང་སྒྲིག་བཀོད། མཁོ་སྤྲོད་མཁན་གྱི་བདེ་ཐང་བརྟག་དཔྱད',
      securityAudit: 'བདེ་འཇགས་ཞིབ་བཤེར',
      securityAuditDesc: 'སྒྲིག་བཀོད་དང་རིག་རྩལ་གྱི་ཉེན་ཅན་སྒྲིག་ཆས་བཤེར་བཟུང',
      backup: 'གཟབ་ཉར་བཟོ་',
      backupDesc: 'སྒྲིག་བཀོད། དྲན་ཐོ། རིག་རྩལ། ལས་ཐུན་བཅས་ zip བཟོ་',
      debugShare: 'ནོར་འཁྲུལ་བཤེར་མཉམ་སྤྱོད',
      debugShareDesc: 'སྦས་པའི་སྙན་ཐོ་དང་ཐོ་ཡིག་སྤར་ནས་མཉམ་སྤྱོད་ཆོག་པའི་སྦྲེལ་ཐག་ཐོབ། (ཆུ་ཚོད 6 ནང་རང་འགུལ་བསུབ)',
      debugShareRunning: 'ནོར་འཁྲུལ་སྙན་ཐོ་སྤར་བཞིན...',
      debugShareLinks: 'མཉམ་སྤྱོད་སྦྲེལ་ཐག',
      debugShareFailed: 'ནོར་འཁྲུལ་མཉམ་སྤྱོད་ཕམ་པ',
      copyLink: 'སྦྲེལ་ཐག་འདྲེན',
      linkCopied: 'སྦྲེལ་ཐག་འདྲེན་ཟིན',
      curator: 'རིག་རྩལ་ཉར་མཁན',
      curatorDesc: 'ལས་ཚོགས་ཀྱིས་བཟོས་པའི་རིག་རྩལ་རྙིང་པ་ཡིག་མཛོད་དུ་འཇུག་པའི་རྒྱབ་ལྗོངས་ཞིབ་བཤེར',
      curatorPaused: 'བར་སྐྱོད',
      curatorActive: 'སྐྱོད་བཞིན',
      curatorDisabled: 'བཀག་ཡོད',
      curatorNeverRan: 'ནམ་ཡང་ལག་བསྟར་མ་བྱས།',
      pause: 'མཚམས་འཇོག',
      resume: 'མུ་མཐུད།',
      runNow: 'ད་ལྟ་ལག་བསྟར།',
      memoryData: 'དྲན་ཚད་གཞི་གྲངས།',
      memoryDataDesc: 'སྐབས་རེ་རེར་བཅུག་པའི་ནང་འཁོད་དྲན་ཚད་ཡིག་ཆ།',
      builtinMemory: 'ནང་འཁོད།',
      memoryFile: 'འགན་འཛིན་དྲན་ཚད (MEMORY.md)',
      userFile: 'བེད་སྤྱོད་པའི་གནས་ཚུལ (USER.md)',
      empty: 'སྟོང་པ།',
      resetMemory: 'དྲན་ཚད་བསྐྱར་སྒྲིག',
      resetUser: 'གནས་ཚུལ་བསྐྱར་སྒྲིག',
      resetAll: 'གཉིས་ཀ་བསྐྱར་སྒྲིག',
      resetFailed: 'དྲན་ཚད་བསྐྱར་སྒྲིག་མ་ཐུབ།',
      running: 'ལག་བསྟར་བྱེད་བཞིན་པ...',
      viewLog: 'བྱ་སྤྱོད་དེབ་ཐོ།',
      curatorLastRun: when => `མཐའ་མའི་འཁོར་སྐྱོད་ ${when}`,
      memoryProvider: name => `བྱ་སྒུལ་ནང་ཡོད་པའི་མཁོ་སྤྲོད་པ། ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} བསུབ་བམ། འདི་ཕྱིར་འཐེན་བྱེད་མི་ཐུབ།`,
      resetDone: files => `${files} བསུབས་ཟིན།`,
      actionStarted: name => `${name} འགོ་བཙུགས་ཟིན། — ཐོ་འགོད་གསར་པ་ལྟ་བཞིན་པ།...`,
      actionFailed: name => `${name} འགོ་འཛུགས་མ་ཐུབ།`
    },
    startInBranch: branch => `${branch} ནང་གླེང་མོལ་གསར་པ`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · བྱ་སྒུལ་ནང་ཡོད་པའི་ལས་ཐུན་ ${count}`,
    days: count => `ཉིན་${count}`,
    actualCost: cost => `དངོས་ཡོད་ ${cost}`,
    noUsage: period => `ཉེ་བའི་ཉིན་ ${period} ནང་བེད་སྤྱོད་མེད།`,
    actions: count => `བྱ་བ་ ${count}`
  },
  messaging: {
    search: 'འཕྲིན་སྐྱོད་འཚོལ...',
    loading: 'འཕྲིན་སྐྱོད་སྟེགས་བུ་མངོན་འགོད་བྱེད་བཞིན་པ...',
    loadFailed: 'འཕྲིན་སྐྱོད་སྟེགས་བུ་མངོན་འགོད་མ་ཐུབ།',
    states: {
      connected: 'སྦྲེལ་ཟིན།',
      connecting: 'སྦྲེལ་བཞིན་པ།',
      disabled: 'ནུས་མེད།',
      fatal: 'ནོར་འཁྲུལ།',
      gateway_stopped: 'འཕྲིན་སྐྱེལ་སྒོ་ཆུང་མཚམས་ཆད།',
      not_configured: 'སྒྲིག་འཛུགས་དགོས།',
      pending_restart: 'བསྐྱར་འགོ་དགོས།',
      retrying: 'བསྐྱར་ཚོད་བཞིན་པ།',
      startup_failed: 'འགོ་འཛུགས་ཕམ་ཉེས།'
    },
    unknown: 'མི་ཤེས།',
    hintPendingRestart: 'འགྱུར་བ་འདི་ལག་བསྟར་བྱེད་པར་གནས་ཚུལ་ཕྲེང་ཐོ་ནས་སྒོ་ཆུང་བསྐྱར་འགོ་བཟོ།',
    hintGatewayStopped: 'སྦྲེལ་བར་གནས་ཚུལ་ཕྲེང་ཐོ་ནས་སྒོ་ཆུང་འགོ་བཟོ།',
    credentialsSet: 'དཔང་ཡིག་སྒྲིག་ཟིན།',
    needsSetup: 'སྒྲིག་འཛུགས་དགོས།',
    gatewayStopped: 'འཕྲིན་སྐྱེལ་སྒོ་ཆུང་མཚམས་ཆད།',
    getCredentials: 'ཁྱེད་ཀྱི་དཔང་ཡིག་ལེན་དགོས།',
    openSetupGuide: 'སྒྲིག་འཛུགས་ལམ་སྟོན་ཁ་ཕྱེ།',
    required: 'དགོས་ངེས།',
    recommended: 'འོས་སྦྱོར།',
    noTokenNeeded:
      'སྟེགས་བུ་འདིར་རྟགས་ཡིག་མི་དགོས། གོང་གི་སྒྲིག་འཛུགས་ལམ་སྟོན་བེད་སྤྱོད་བྱས་རྗེས་འོག་ནས་དེ་ནུས་ལྡན་བཟོ།',
    enabled: 'ནུས་ཡོད།',
    disabled: 'སྤྱོད་མི་ཐུབ',
    unsavedChanges: 'མ་ཉར་བའི་བསྒྱུར་བཅོས',
    saving: 'ཉར་བཞིན...',
    saveChanges: 'བསྒྱུར་བཅོས་ཉར',
    saved: 'ཉར་ཟིན',
    replaceValue: 'ད་ལྟའི་གནས་ཚད་བརྗེ',
    openDocs: 'ཡིག་ཆ་ཁ་ཕྱེ',
    restartToApply: 'བསྒྱུར་བཅོས་འདི་སྒོ་ཁ་བསྐྱར་འཚུགས་རྗེས་ལག་ལེན་འཐུས',
    restartToReconnect: 'ཡིག་རྟགས་གསར་པ་སྒོ་ཁ་བསྐྱར་འཚུགས་རྗེས་ལག་ལེན་འཐུས',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'བོཊ་ཊོ་ཀེན',
        help: '@BotFather ལ་བོཊ་བཟོ། དེ་ནས་ཁོས་སྤྲོད་པའི་ཊོ་ཀེན་སྦྱར',
        placeholder: 'Telegram བོཊ་ཊོ་ཀེན་སྦྱར'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram བེད་སྤྱོད་མཁན་གྱི་ ID ཆོག་པ',
        help: 'འོས་སྤྲོད། @userinfobot ནས་ཐོབ་པའི་ཨང་ཀིའི་ ID ཚེག་གིས་བཀར་བ། འདི་མེད་ན་སུ་ཡང་ཁྱེད་ཀྱི་བོཊ་ལ་ DM གཏོང་ཆོག'
      },
      TELEGRAM_PROXY: {
        label: 'བརྒྱུད་སྒོའི་ URL',
        help: 'Telegram བཀག་ཡོད་པའི་དྲ་བ་ཁོ་ནར་དགོས'
      },
      DISCORD_BOT_TOKEN: {
        label: 'བོཊ་ཊོ་ཀེན',
        help: 'Discord Developer Portal ལ་ཉེར་སྤྱོད་བཟོ། བོཊ་ཁ་སྣོན་བྱོས། དེ་ནས་དེའི་ཊོ་ཀེན་སྦྱར'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord བེད་སྤྱོད་མཁན་གྱི་ ID ཆོག་པ',
        help: 'འོས་སྤྲོད། Discord བེད་སྤྱོད་མཁན་གྱི་ ID ཚེག་གིས་བཀར་བ'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ལན་འདེབས་སྟངས།',
        help: 'དང་པོ། ཚང་མ། ཡང་ན་བཀག'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord བེད་སྤྱོད་མཁན་ཚང་མར་ཆོག་མཆན།',
        help: 'འཕེལ་རྒྱས་ཁོ་ན། དེ་བདེན་ཡིན་ན། ཆོག་མཆན་ཐོ་མེད་པར་གང་ཡང་རུང་བས་བོཊ་ལ་ DM གཏོང་ཆོག'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'གཙོ་བོའི་རྒྱུན་ལམ་ ID',
        help: 'བོཊ་ཀྱིས་སྔོན་ལས་བརྡ་འཕྲིན་(cron ཐོན་འབྲས། དྲན་སྐུལ།)གཏོང་སའི་རྒྱུན་ལམ།'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'གཙོ་བོའི་རྒྱུན་ལམ་གྱི་མིང་།',
        help: 'ཐོ་གཞུང་དང་གནས་ཚུལ་ཐོན་འབྲས་ནང་གཙོ་བོའི་རྒྱུན་ལམ་གྱི་སྟོན་མིང་།'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage བེད་སྤྱོད་མཁན་ཚང་མར་ཆོག་མཆན།',
        help: 'དེ་བདེན་ཡིན་ན། BlueBubbles ཆོག་མཆན་ཐོ་བཤོལ།'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost བེད་སྤྱོད་མཁན་ཚང་མར་ཆོག་མཆན།'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'གཙོ་བོའི་རྒྱུན་ལམ།'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ བེད་སྤྱོད་མཁན་ཚང་མར་ཆོག་མཆན།'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ གཙོ་བོའི་རྒྱུན་ལམ།',
        help: 'cron སྤྲོད་སའི་སྔོན་སྒྲིག་རྒྱུན་ལམ་ཡང་ན་ཚོགས་ཁག'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ གཙོ་བོའི་རྒྱུན་ལམ་གྱི་མིང་།'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack བོཊ་ཊོཀེན།',
        help: 'Slack ཨེཔ་བཙུགས་རྗེས་ OAuth & Permissions ནས་བོཊ་ཊོཀེན་བེད་སྤྱོད་བྱོས།',
        placeholder: 'Slack བོཊ་ཊོཀེན་སྦྱར།'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ཨེཔ་ཊོཀེན།',
        help: 'Socket Mode ཡིས་དགོས་པའི་ཡོངས་ཁྱབ་ཐོན་ཐོ་བེད་སྤྱོད་བྱེད་རོགས།',
        placeholder: 'Slack app token བཤར་ཤོག'
      },
      SIGNAL_ACCOUNT: {
        help: 'ཁྱེད་ཀྱི་ signal-cli ཟམ་པར་ཐོ་བཀོད་བྱས་པའི་ཨང་གྲངས།',
        label: 'ཁ་པར་གྲངས'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ཆོག་མཆན་ཡོད་པའི་ Signal སྤྱོད་མཁན།',
        help: 'འོས་སྦྱོར། ཤད་མཚམས་ཀྱིས་དབྱེ་བའི་ Signal ངོ་རྟགས།'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ཟམ་པ་ཤུགས་ལྡན་བྱེད',
        help: 'འོག་གི་སོར་བསྒྱུར་མཐེབ་ཀྱིས་རང་བཞིན་དུ་སྒྲིག་ཡོད། དགོས་པ་ཤེས་ན་མ་གཏོགས་མ་བརྟོན།'
      },
      WHATSAPP_MODE: {
        label: 'ཟམ་པའི་ཐབས་ལམ།'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ཆོག་མཆན་ཡོད་པའི་ WhatsApp སྤྱོད་མཁན།',
        help: 'འོས་སྦྱོར། ཤད་མཚམས་ཀྱིས་དབྱེ་བའི་ཁ་པར་ཨང་གྲངས་ཡང་ན་ WhatsApp ID རྣམས།'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs ཆོག་མཆན',
        help: 'འོས་སྒྲིག. ཀོམ་མས་བྲལ་བའི Slack user IDs.'
      },
      MATTERMOST_URL: {
        label: 'སེར་བ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'བོཊ་ལག་རྟགས'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'user IDs ཆོག་མཆན',
        help: 'འོས་སྒྲིག. ཀོམ་མས་བྲལ་བའི Mattermost user IDs.'
      },
      MATRIX_HOMESERVER: {
        label: 'ཁྱིམ་སེར་བ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'འཛུལ་ཆའི་ལག་རྟགས'
      },
      MATRIX_USER_ID: {
        label: 'བོཊ་ user ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user IDs ཆོག་མཆན',
        help: 'འོས་སྒྲིག. ཀོམ་མས་བྲལ་བའི user IDs (@user:server རྣམ་པ)'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ཟམ་པ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST bridge འཁོར་ཡོད་ཀྱི URL'
      }
    },
    advanced: count => `མཐོ་རིམ། (${count})`,
    clearField: key => `${key} གཙང་སེལ་བྱེད།`,
    enableAria: name => `${name} སྤྱོད་འགོ་འཛུགས།`,
    disableAria: name => `${name} སྤྱོད་མཚམས་འཇོག`,
    platformEnabled: name => `${name} སྒོ་ཕྱེ་ཡོད།`,
    platformDisabled: name => `${name} སྒོ་བརྒྱབ་ཡོད།`,
    setupSaved: name => `${name} ཡི་སྒྲིག་འགོད་ཉར་ཚགས་བྱས་ཟིན།`,
    keyCleared: key => `${key} གཙང་སེལ་བྱས་ཟིན།`,
    setupUpdated: name => `${name} ཡི་སྒྲིག་འགོད་གསར་བཅོས་བྱས་ཟིན།`,
    failedUpdate: name => `${name} གསར་སྒྱུར་བྱེད་མ་ཐུབ།`,
    failedSave: name => `${name} ཉར་ཚགས་བྱེད་མ་ཐུབ།`,
    failedClear: key => `${key} གཙང་སེལ་བྱེད་མ་ཐུབ།`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ཝེབ་ཧུག་འཚོལ...',
    loading: 'ཝེབ་ཧུག་འཇུག་བཞིན...',
    loadFailed: 'ཝེབ་ཧུག་འཇུག་མ་ཐུབ།',
    hint: 'མངག་བཀོད་བསྒྱུར་བ་ནི་ལེན་མཁན་སྤྱོད་བཞིན་པའི་ཐོག་འཕྲལ་དུ་བསྐྱར་འཇུག་བྱེད། ཤུགས་མེད་མངག་བཀོད་ཀྱིས་འོང་བའི་བྱུང་བ་རྣམས་བཀག་སྤང་བྱེད།',
    empty: 'ད་དུང་ཝེབ་ཧུག་མངག་བཀོད་མེད།',
    disabledTitle: 'ཝེབ་ཧུག་ལེན་མཁན་ཤུགས་མེད་བྱས་ཡོད།',
    disabledBody:
      'ཝེབ་ཧུག་རྣམས་རང་ཉིད་ཀྱི་འཛུལ་སྒོའི་སྟེགས་བུ་ཡིན། འོང་བའི་HTTP བྱུང་བ་ལེན་པར་འདིར་ཤུགས་ལྡན་བྱེད། མངག་བཀོད་ཀྱིས་Telegram, Discord, Slack ཡང་ན་བརྒྱུད་ལམ་གཞན་ལ་སྤྲོད་སྐབས་ཁོ་ནར་ཁ་བརྡའི་བརྒྱུད་ལམ་དགོས།',
    enable: 'ཝེབ་ཧུག་ཤུགས་ལྡན་བྱེད',
    enabling: 'ཤུགས་ལྡན་བྱེད་བཞིན...',
    enableRow: 'ཤུགས་ལྡན་བྱེད',
    disableRow: 'ཤུགས་མེད་བྱེད',
    delete: 'བསུབས།',
    deleting: 'བསུབ་བཞིན་པ...',
    deleted: 'ཝེབ་ཧུཀ་བསུབས་ཟིན',
    deleteTitle: 'ཝེབ་ཧུཀ་བསུབ',
    deleteDescPrefix: 'འདིས་གཏན་དུ་བསུབ་རྒྱུ་ཡིན',
    deleteDescSuffix: '. འདི་ཕྱིར་ལོག་མི་ཐུབ།',
    newSubscription: 'མངག་ཐོ་གསར་པ',
    restarting: 'གེ་ཊ་ཝེ་བསྐྱར་འགོ་བཙུགས་བཞིན...',
    restartNeeded:
      'ཝེབ་ཧུཀ་ཚོ་སྒུལ་སློང་ཡོད། འོན་ཀྱང་ལེན་མཁན་དྲ་ཐོག་ཏུ་མ་ཡོང་གོང་གེ་ཊ་ཝེ་ལ་ད་དུང་བསྐྱར་འགོ་བཙུགས་དགོས།',
    restartGateway: 'གེ་ཊ་ཝེ་བསྐྱར་འགོ་བཙུགས',
    restartingGateway: 'བསྐྱར་འགོ་བཙུགས་བཞིན...',
    enabledRestarting: 'ཝེབ་ཧུཀ་སྒུལ་སློང་ཡོད; གེ་ཊ་ཝེ་བསྐྱར་འགོ་བཙུགས་བཞིན...',
    all: '(ཚང་མ)',
    deliverOnly: 'སྤྲོད་ཙམ',
    createdTitle: 'མངག་ཐོ་བཟོས་ཟིན',
    createdSecretHint: 'གསང་བ་འདི་ད་ལྟ་འདྲ་བཤུས་བྱོས — འདི་ཐེངས་གཅིག་ལས་མི་སྟོན།',
    webhookUrl: 'ཝེབ་ཧུཀ་ URL',
    secretOnce: 'གསང་བ (ཐེངས་གཅིག་སྟོན)',
    done: 'གྲུབ་ཟིན',
    fieldName: 'མིང',
    fieldNamePlaceholder: 'དཔེར་ན། github-push',
    fieldDescription: 'འགྲེལ་བཤད',
    fieldDescriptionPlaceholder: 'ཝེབ་ཧུཀ་འདིས་ཅི་བྱེད་པ (འདེམས་ཆོག)',
    fieldEvents: 'དོན་རྐྱེན',
    fieldEventsPlaceholder: 'ཤད་ཀྱིས་བར་བཅད། ཚང་མར་སྟོང་པ་བཞག',
    fieldSkills: 'རིག་རྩལ',
    fieldSkillsPlaceholder: 'ཤད་ཀྱིས་བར་བཅད་པའི་རིག་རྩལ་གྱི་མིང་ (འདེམས་ཆོག)',
    fieldDeliver: 'སྤྲོད་ཡུལ',
    fieldDeliverOnly: 'པེ་ལོཌ་ཁོ་ན་སྤྲོད',
    fieldPrompt: 'སྐུལ་ཚིག',
    fieldPromptPlaceholder: 'ཝེབ་ཧུཀ་འདི་ལས་འགུལ་བྱེད་སྐབས་ཨེ་ཇེནཊ་ལ་ལམ་སྟོན (འདེམས་ཆོག)',
    nameRequired: 'མིང་ངེས་པར་དགོས',
    create: 'གསར་བཟོ',
    creating: 'གསར་བཟོ་བཞིན...',
    created: 'གསར་བཟོས་ཟིན',
    copy: 'འདྲ་བཤུས',
    deliverOptions: {
      log: 'དྲན་ཐོ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'གློག་འཕྲིན',
      github_comment: 'GitHub བསམ་ཚུལ'
    },
    subscriptions: (count: number) => `མངགས་ཉོ། (${count})`,
    enabled: (name: string) => `སྤྱོད་འགོ་བཙུགས་པ། "${name}"`,
    disabled: (name: string) => `སྤྱོད་འགོ་བཀག་པ། "${name}"`,
    deleteFailed: (name: string) => `"${name}" བསུབ་མ་ཐུབ།`,
    toggleFailed: (name: string) => `"${name}" གསར་སྒྱུར་བྱེད་མ་ཐུབ།`,
    restartFailed: (detail: string) => `འབྲེལ་སྒོ་བསྐྱར་འགོ་འཛུགས་མ་ཐུབ།${detail}`,
    createFailed: (detail: string) => `གསར་བཟོ་བྱེད་མ་ཐུབ། ${detail}`
  },
  profiles: {
    close: 'སྒྲིག་རྣམ་ཚང་མ་སྒོ་རྒྱག',
    nameHint: 'ཡིག་ཆུང་། ཨང་ཀི། ཁ་བྲལ་རྟགས་དང་རྨང་ཐིག་རྟགས་བཅས་ཆོག ཡིག་ཆུང་ངམ་ཨང་ཀི་ནས་འགོ་འཛུགས་དགོས།',
    title: 'སྒྲིག་རྣམ',
    search: 'སྒྲིག་རྣམ་འཚོལ...',
    loading: 'སྒྲིག་རྣམ་འཇུག་བཞིན...',
    newProfile: 'སྒྲིག་རྣམ་གསར་པ',
    allProfiles: 'སྒྲིག་རྣམ་ཚང་མ',
    showAllProfiles: 'སྒྲིག་རྣམ་ཚང་མ་སྟོན',
    manageProfiles: 'སྒྲིག་རྣམ་དོ་དམ…',
    color: 'ཁ་དོག…',
    autoColor: 'རང་འགུལ',
    noProfiles: 'ད་དུང་སྒྲིག་རྣམ་མེད།',
    selectPrompt: 'སྒྲིག་རྣམ་ཞིག་འདེམས་ནས་དེའི་རྒྱས་ཆ་བལྟ།',
    refresh: 'སྒྲིག་རྣམ་སོར་སྐྱོད',
    refreshing: 'སྒྲིག་རྣམ་སོར་སྐྱོད་བྱེད་བཞིན...',
    default: 'སྔོན་འཁོད',
    env: 'ཁོར་ཡུག',
    defaultBadge: 'སྔོན་འཁོད',
    rename: 'མིང་བསྒྱུར',
    renameMenu: 'མིང་བསྒྱུར…',
    editSoul: '`SOUL.md` སྒྲིག…',
    copySetup: 'གཞི་སྒྲིག་འདྲ་བཤུས',
    copying: 'འདྲ་བཤུས་བྱེད་བཞིན...',
    modelLabel: 'དཔེ་དབྱིབས',
    skillsLabel: 'ལག་རྩལ',
    notSet: 'མ་བཀོད',
    soulDesc: 'རིམ་ལུགས་ཀྱི་བཀའ་སློབ་དང་མི་སྣའི་ལམ་སྟོན་སྒྲིག་གཞི་འདིའི་ནང་ཚུད་ཡོད།',
    soulOptional: 'འདེམས་ཆོག',
    soulPlaceholderCloned: 'འདྲ་བཤུས་ཟིན',
    soulPlaceholderEmpty: 'སྟོང་པ',
    unsavedChanges: 'མ་ཉར་བའི་བསྒྱུར་བཅོས',
    loadingSoul: '`SOUL.md` འཇུག་བཞིན...',
    emptySoul: '`SOUL.md` སྟོང་པ — མི་སྣ་འབྲི་འགོ་བཙུགས...',
    saving: 'ཉར་བཞིན...',
    saveSoul: '`SOUL.md` ཉར',
    deleteTitle: 'སྒྲིག་གཞི་བསུབ་དགོས་སམ?',
    deleteDescPrefix: 'འདིས་བསུབ་རྒྱུ་ཡིན',
    deleteDescMid: 'དང་དེའི་ བསུབ',
    deleteDescSuffix: 'ཐོ་ཡིག འདི་ལོག་བཤོལ་མི་ཐུབ།',
    deleting: 'བསུབ་བཞིན་པ...',
    createDesc: 'སྤྱོད་ཚུལ་རྣམས་རང་དབང་གི་ OpenAmer ཁོར་ཡུག་ཡིན: རིམ་སྒྲིག རྩལ་ནུས་དང་ SOUL.md སོ་སོར་ཡོད.',
    nameLabel: 'མིང་',
    cloneFrom: 'འདྲ་བཟོ་ཡོད་ས',
    cloneFromNone: 'མེད (སྟོང་བ)',
    cloneFromDesc: 'འདེམས་ཐོན་ས་གཞིའི་སྤྱོད་ཚུལ་ནས་རིམ་སྒྲིག རྩལ་ནུས་དང་ SOUL.md བཤུས་བྱེད.',
    cloneFromDefault: 'སྔོན་འཛུགས་ནས་འདྲ་བཟོ',
    cloneFromDefaultDesc: 'ཁྱེད་ཀྱི་སྔོན་འཛུགས་སྤྱོད་ཚུལ་ནས་རིམ་སྒྲིག རྩལ་ནུས་དང་ SOUL.md བཤུས་བྱེད.',
    nameRequired: 'མིང་དགོས་ངེས་ཡིན.',
    creating: 'བཟོ་བཞིན་པ...',
    createAction: 'སྤྱོད་ཚུལ་བཟོ',
    renameTitle: 'སྤྱོད་ཚུལ་མིང་བསྒྱུར',
    renameDescPrefix: 'མིང་བསྒྱུར་བཞིན་པས་སྤྱོད་ཚུལ་གྱི་ཐོ་ཡིག་དང་ནང་གི་ wrapper ཡིག་ཆ་གང་ཡིན་ཡང་གསར་བཅོས་བྱེད',
    renameDescSuffix: '།',
    newNameLabel: 'མིང་གསར་པ',
    renaming: 'མིང་བསྒྱུར་བཞིན་པ...',
    created: 'སྤྱོད་ཚུལ་བཟོས་ཟིན',
    renamed: 'སྤྱོད་ཚུལ་གྱི་མིང་བསྒྱུར་ཟིན',
    deleted: 'སྤྱོད་ཚུལ་བསུབས་ཟིན',
    setupCopied: 'གཞི་སྒྲིག་བརྡ་བཀོད་བཤུས་ཟིན',
    soulSaved: 'SOUL.md ཉར་ཚགས་བྱས།',
    failedLoad: 'སྒྲིག་གཞི་འཇུག་མ་ཐུབ།',
    failedDelete: 'སྒྲིག་གཞི་བསུབ་མ་ཐུབ།',
    failedCopy: 'གཞི་སྒྲིག་བཀའ་བརྡ་འདྲ་བཤུས་བྱེད་མ་ཐུབ།',
    failedLoadSoul: 'SOUL.md འཇུག་མ་ཐུབ།',
    failedSaveSoul: 'SOUL.md ཉར་ཚགས་བྱེད་མ་ཐུབ།',
    failedCreate: 'སྒྲིག་གཞི་བཟོ་མ་ཐུབ།',
    failedRename: 'སྒྲིག་གཞིའི་མིང་བསྒྱུར་མ་ཐུབ།',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} ལ་བརྗེ།`,
    actionsFor: name => `${name} ཡི་བྱ་བ།`,
    colorFor: name => `${name} ཡི་ཚོས་གཞི།`,
    setColor: color => `ཚོས་གཞི་ ${color} སྒྲིགས།`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `གསལ་སྡུད་འདིའི་མ་ལག་བཀོད་བརྡའམ་གཤིས་ཀ།
${mode} ཡི་སོར་བཞག་རྒྱུན་འཁྱོངས་བྱེད་པར་སྟོང་པར་ཞོག`,
    invalidName: hint => `མིང་མི་འགྲིག ${hint}`
  },
  cron: {
    close: 'cron བརྒྱབ།',
    title: 'བཀོད་སྒྲིག་བྱས་པའི་ལས་ཀ',
    search: 'cron ལས་ཀ་འཚོལ...',
    loading: 'cron ལས་ཀ་འཇུག་བཞིན...',
    states: {
      enabled: 'ཤུགས་ལྡན།',
      scheduled: 'བཀོད་སྒྲིག་བྱས།',
      running: 'འཁོར་བཞིན།',
      paused: 'མཚམས་བཞག',
      disabled: 'ཤུགས་མེད།',
      error: 'འཛོལ་བ།',
      completed: 'ལེགས་གྲུབ།'
    },
    deliveryLabels: {
      local: 'དེསཀ་ཐོབ་འདི།',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'གློག་འཕྲིན'
    },
    days: {
      '0': 'གཟའ་ཉི་མ',
      '1': 'གཟའ་ཟླ་བ',
      '2': 'གཟའ་མིག་དམར།',
      '3': 'གཟའ་ལྷག་པ།',
      '4': 'གཟའ་ཕུར་བུ།',
      '5': 'གཟའ་པ་སངས།',
      '6': 'གཟའ་སྤེན་པ།',
      '7': 'གཟའ་ཉི་མ།'
    },
    topOfHour: 'ཆུ་ཚོད་རེའི་འགོ་རྩར།',
    newCron: 'ཀྲོན་གསར་པ།',
    emptyDescNew:
      'ཀྲོན་བརྗོད་པ་ཞིག་གི་སྒང་ལ་བཀའ་བརྗོད་ཅིག་ལག་བསྟར་བྱེད་པའི་ལས་རིམ་བཟོ། OpenAmer གྱིས་དེ་ལག་བསྟར་བྱས་ཏེ་གྲུབ་འབྲས་ཁྱེད་ཀྱིས་འདེམས་པའི་ས་ཚིགས་ལ་སྐྱེལ་ངེས།',
    emptyDescSearch: 'ཚིག་འཚོལ་རྒྱ་ཆེ་བ་ཞིག་ལ་ཚོད་ལྟ་བྱོས།',
    emptyTitleNew: 'ད་དུང་ལས་རིམ་བཟོས་པ་མེད།',
    emptyTitleSearch: 'འགྲིག་པ་མེད།',
    last: 'མཐའ་མ།:',
    next: 'རྗེས་མ།:',
    noRuns: 'ད་དུང་ལག་བསྟར་མེད།',
    manage: 'དོ་དམ།',
    showRuns: 'ལག་བསྟར་སྟོན།',
    hideRuns: 'ལག་བསྟར་སྦས།',
    runHistory: 'ལག་བསྟར་ལོ་རྒྱུས།',
    actionsTitle: 'ཀྲོན་ལས་རིམ་གྱི་བྱ་བ།',
    resume: 'cron སླར་འགོ་འཛུགས',
    pause: 'cron མཚམས་འཇོག',
    resumeTitle: 'སླར་འགོ་འཛུགས',
    pauseTitle: 'མཚམས་འཇོག',
    triggerNow: 'ད་ལྟ་འགོ་བརྒྱབ',
    edit: 'cron རྩོམ་སྒྲིག',
    deleteTitle: 'cron ལས་ཀ་བསུབ་དགོས་སམ?',
    deleteDescPrefix: 'འདིས་བསུབ་རྒྱུ་ཡིན',
    deleteDescSuffix: 'རྟག་ཏུ། དེ་མྱུར་དུ་འགོ་བརྒྱབ་མི་འགྱུར།',
    deleting: 'བསུབ་བཞིན...',
    resumed: 'cron སླར་འགོ་འཛུགས་བྱས',
    paused: 'cron མཚམས་བཟུང་བ།',
    triggered: 'cron འགོ་བརྒྱབ་བ།',
    deleted: 'cron བསུབ་བ།',
    created: 'cron བཟོས་བ།',
    updated: 'cron དུས་མཐུད་བྱས་བ།',
    failedLoad: 'cron ལས་ཀ་འཇུག་མ་ཐུབ།',
    failedUpdate: 'cron ལས་ཀ་དུས་མཐུད་མ་ཐུབ།',
    failedTrigger: 'cron ལས་ཀ་འགོ་བརྒྱབ་མ་ཐུབ།',
    failedDelete: 'cron ལས་ཀ་བསུབ་མ་ཐུབ།',
    failedSave: 'cron ལས་ཀ་ཉར་ཚགས་བྱེད་མ་ཐུབ',
    editTitle: 'cron ལས་ཀ་རྩོམ་སྒྲིག',
    createTitle: 'cron ལས་ཀ་གསར་པ',
    editDesc: 'ལས་རིམ་དང་བཤད་ཚིག ཡང་ན་སྤྲོད་ཡུལ་གསར་བཅོས་བྱེད། བསྒྱུར་བ་དེ་དག་ཕྱི་མའི་སྐྱོད་ཐེངས་ལ་འཇུག་ངེས།',
    createDesc:
      'བཤད་ཚིག་རང་བཞིན་དུ་སྐྱོད་པར་ལས་རིམ་བཟོ། cron གི་སྒྲིག་སྟངས་སམ་སྐར་མ་ 15 རེར ལྟ་བུའི་རང་བྱུང་ཚིག་སྦྱོར་བེད་སྤྱོད་བྱེད།',
    nameLabel: 'མིང',
    namePlaceholder: 'ཞོགས་པའི་སྙན་ཞུ',
    promptLabel: 'བཤད་ཚིག',
    promptPlaceholder: 'ངའི་མ་ཀློག་པའི་ Slack གླེང་རྒྱུད་རྣམས་སྙིང་བསྡུས་བྱས་ནས། མཐོ་ཤོས་ 5 ང་ལ་གློག་འཕྲིན་གཏོང་།...',
    frequencyLabel: 'ཐེངས་ཚད',
    deliverLabel: 'སྤྲོད་ཡུལ',
    deliverNeedsHomeChannel: 'སྔོན་ལ་ཁྱིམ་གྱི་རྒྱུད་ཁོངས་གཏན་འབེབས་བྱེད།',
    modelLabel: 'དཔེ་དབྱིབས',
    modelDefault: 'སྔོན་འཇགས (སྤྱི་ཡོངས་དཔེ་དབྱིབས)',
    customScheduleLabel: 'རང་བཟོའི་ལས་རིམ',
    customPlaceholder: '0 9 * * * ཡང་ན་ལས་ཉིན་གྱི་སྔ་དྲོ་ཆུ་ཚོད་ 9',
    customHint: 'cron གི་སྒྲིག་ཚིག ཡང་ན་ཆུ་ཚོད་རེར དང་ལས་ཉིན་གྱི་སྔ་དྲོ་ཆུ་ཚོད་ 9 ལྟ་བུའི་ཚིག་སྦྱོར།',
    optional: 'འདེམས་ཆོག',
    promptRequired: 'བཤད་ཚིག་ངེས་པར་དགོས།',
    promptScheduleRequired: 'བཤད་ཚིག་དང་ལས་རིམ་ངེས་པར་དགོས།',
    scheduleRequired: 'དུས་ཚོད་བཀོད་དགོས།',
    scriptOnlyEditHint: 'སྒྲིག་ཡིག་ཁོ་ནའི་ལས་ཀ (AI བཀའ་ཚིག་མེད)། ལས་ཀའི་ id:',
    saveChanges: 'བསྒྱུར་བཅོས་ཉར་ཚགས།',
    createAction: 'cron གསར་བཟོ།',
    tabs: {
      jobs: 'ལས་ཀ',
      blueprints: 'མ་དཔེ'
    },
    blueprints: {
      tab: 'མ་དཔེ',
      startFrom: 'འགོ་བཙུགས་གཞི',
      custom: 'རང་བཟོ',
      subtitle: 'གྲ་སྒྲིག་རང་འཁོར',
      dialogDesc: 'ཞིབ་ཕྲ་བཀང་ནས་དུས་ཚོད་བཀོད།',
      scheduleIt: 'དུས་ཚོད་བཀོད།',
      scheduling: 'དུས་ཚོད་བཀོད་བཞིན...',
      scheduled: 'མ་དཔེ་དུས་ཚོད་བཀོད་ཟིན།',
      loading: 'མ་དཔེ་ནང་འཇུག་བཞིན...',
      failedLoad: 'མ་དཔེ་ནང་འཇུག་མ་ཐུབ།',
      emptyTitle: 'མ་དཔེ་མེད།',
      emptyDesc: 'རྒྱབ་ཕྱོགས་འདིར་རང་འཁོར་མ་དཔེ་མེད།'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    scheduleLabels: {
      daily: 'ཉིན་རེ',
      weekdays: 'གཟའ་འཁྲིང',
      weekly: 'ཞག་རེ',
      monthly: 'ཟླ་རེ',
      hourly: 'ཆུ་ཚོད་རེར',
      'every-15-minutes': 'སྐར་མ་བཅོ་ལྔ་རེར',
      custom: 'རང་མོས'
    },
    scheduleHints: {
      daily: 'ཉིན་རེར་ཞོགས་དགུ་ཚོད',
      weekdays: 'གཟའ་ཟླ་ནས་གཟའ་པ་སངས་བར་ཞོགས་དགུ་ཚོད',
      weekly: 'གཟའ་ཟླ་བ་རེར་ཞོགས་དགུ་ཚོད',
      monthly: 'ཟླ་རེའི་ཚེས་དང་པོར་ཞོགས་དགུ་ཚོད',
      hourly: 'ཆུ་ཚོད་རེའི་འགོར',
      'every-15-minutes': 'སྐར་མ་བཅོ་ལྔ་རེར',
      custom: 'Cron ཡིག་ཚདདང་རང་བཞིན་སྐད'
    },
    dayFallback: value => `ཉིན་ ${value}`,
    everyDayAt: time => `ཉིན་ལྟར་ ${time} ལ།`,
    weekdaysAt: time => `ལས་ཉིན་རེར་ ${time} ལ།`,
    everyDayOfWeekAt: (day, time) => `${day} རེའི་ ${time} ལ།`,
    monthlyOnDayAt: (dayOfMonth, time) => `ཟླ་རེའི་ཚེས་ ${dayOfMonth} ཉིན་ཆུ་ཚོད་ ${time} ལ།`,
    everyHourAt: minute => `ཆུ་ཚོད་རེའི་སྐར་མ་ ${minute} ལ།`,
    actionsFor: title => `${title} ཡི་བྱ་བ་ཁག`,
    runOk: 'ལེགས་པོ།',
    runFailed: 'མ་འགྲུབ།'
  },
  artifacts: {
    search: 'བཟོ་ཐོན་འཚོལ...',
    refresh: 'བཟོ་ཐོན་གསོ་གསར།',
    refreshing: 'ཐོན་རྫས་བསྐྱར་གསོ་བྱེད་བཞིན་པ',
    indexing: 'ཉེ་ཆར་ལས་ཚན་གྱི་ཐོན་རྫས་ཟུར་ཐོ་བཟོ་བཞིན་པ',
    tabAll: 'ཚང་མ',
    tabImages: 'པར་རིས',
    tabFiles: 'ཡིག་ཆ',
    tabLinks: 'སྦྲེལ་ཐག',
    noArtifactsTitle: 'ཐོན་རྫས་མ་རྙེད',
    noArtifactsDesc: 'ལས་ཚན་ཚོས་ཐོན་རྫས་བཟོ་སྐབས་བཟོས་པའི་པར་རིས་དང་ཡིག་ཆའི་ཐོན་རྫས་འདིར་མངོན་ངེས།',
    failedLoad: 'ཐོན་རྫས་འཇུག་མ་ཐུབ',
    openFailed: 'ཁ་ཕྱེ་མ་ཐུབ',
    itemsImage: 'པར་རིས',
    itemsLink: 'སྦྲེལ་ཐག',
    itemsFile: 'ཡིག་ཆ',
    itemsGeneric: 'རྣམ་གྲངས',
    zero: '༠',
    colTitleLink: 'སྦྲེལ་ཐག་གི་མཚོན་བྱང',
    colTitleFile: 'མིང',
    colTitleDefault: 'མཚོན་བྱང / མིང',
    colLocationLink: 'ཡུ་ཨར་ཨེལ།',
    colLocationFile: 'ལམ',
    colLocationDefault: 'གནས་ཡུལ',
    colSession: 'ཐེངས',
    kindImage: 'པར་རིས',
    kindFile: 'ཡིག་ཆ',
    kindLink: 'མཐུད་ཐག',
    chat: 'ཁ་བརྡ',
    copyUrl: 'URL འདྲ་བཤུས',
    copyPath: 'ལམ་འདྲ་བཤུས',
    rangeOf: (start, end, total) => `${start}-${end} ལས་ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} ཡི་ཤོག་ངོས་ ${page} ལ་འགྲོ།`
  },
  sidebar: {
    nav: {
      'new-session': 'ཐེངས་གསར་པ',
      skills: 'ནུས་པ',
      messaging: 'འཕྲིན་བརྗེ',
      artifacts: 'བཟོས་དངོས'
    },
    searchAria: 'ཐེངས་ཚོ་འཚོལ',
    searchPlaceholder: 'ཐེངས་ཚོ་འཚོལ…',
    clearSearch: 'འཚོལ་བ་བསལ',
    results: 'གྲུབ་འབྲས',
    pinned: 'སྒྲོག་བཙུགས',
    sessions: 'ཐེངས་ཚོ',
    cronJobs: 'Cron ལས་ཚན',
    groupAriaGrouped: 'ཐེངས་ཚོ་ཐོ་ཡིག་གཅིག་ཏུ་སྟོན',
    groupAriaUngrouped: 'ལས་ཁུངས་ཀྱིས་སྤྱོད་སྐབས་སྡེ་ཚན་བཟོ།',
    showProjects: 'ལས་འགོ་བསྟན།',
    showSessions: 'སྤྱོད་སྐབས་བསྟན།',
    groupTitleGrouped: 'སྤྱོད་སྐབས་སྡེ་ཚན་མེད་པར་བཟོ།',
    groupTitleUngrouped: 'ལས་ཁུངས་ཀྱིས་སྡེ་ཚན་བཟོ།',
    allPinned: 'འདིར་ཡོད་པ་ཚང་མ་སྒྲིག་འཛིན་བྱས་ཡོད། ཁ་བརྡ་ཞིག་སྒྲིག་འཛིན་མེད་པར་བཟོས་ན་ཉེ་ཆར་ཐོ་ཡིག་ཏུ་མཐོང་ངེས།',
    shiftClickHint: 'Shift ནོན་ནས་ཁ་བརྡ་ཞིག་སྒྲིག་འཛིན་བྱོས།',
    noWorkspace: 'ལས་ཁུངས་མེད།',
    noProject: 'ལས་འགོ་མེད།',
    projectEmpty: 'ད་དུང་སྤྱོད་སྐབས་མེད།',
    noSessions: 'ད་དུང་སྤྱོད་སྐབས་མེད།',
    projects: {
      sectionLabel: 'ལས་འགོ།',
      newButton: 'ལས་འགོ་གསར་པ།',
      createTitle: 'ལས་འགོ་གསར་པ།',
      createDesc: 'ལས་ཁུངས་ཤིག་ལ་མིང་བཏགས་ནས་ཡིག་སྣོད་གཅིག་ཡང་ན་མང་བ་ཁ་སྣོན་བྱོས།',
      renameTitle: 'ལས་འགོའི་མིང་བསྒྱུར།',
      addFolderTitle: 'ཡིག་སྣོད་ཁ་སྣོན།',
      namePlaceholder: 'དཔེར་ན། Skunkworks',
      foldersLabel: 'ཡིག་སྣོད།',
      ideaLabel: 'བསམ་ཚུལ།',
      ideaPlaceholder: 'ལས་གཞི་འདི་ག་རེའི་སྐོར་ཡིན? (IDEA.md ལ་ཉར་བ)',
      ideaGenerate: 'བསམ་འཆར་བཟོ',
      ideaGenerating: 'བཟོ་བཞིན…',
      ideaShuffle: 'དཔེ་གཞི་བསྲེས་སྒྱུར',
      noFolders: 'ད་དུང་ཡིག་སྣོད་མ་བསྣན།',
      addFolder: 'ཡིག་སྣོད་བསྣན',
      primaryBadge: 'གཙོ་བོ',
      removeFolder: 'བསུབ',
      create: 'གསར་བཟོ',
      menu: 'ལས་གཞིའི་བྱ་བ',
      menuRename: 'མིང་བསྒྱུར',
      menuAppearance: 'ཕྱི་ཚུལ',
      noColor: 'ཚོན་མེད',
      menuAddFolder: 'ཡིག་སྣོད་བསྣན',
      menuSetActive: 'ཤུགས་ལྡན་བཟོ',
      menuDelete: 'བསུབ',
      reveal: 'ཡིག་སྣོད་ནང་སྟོན',
      copyPath: 'ལམ་བཤུས',
      removeFromSidebar: 'ཟུར་ཐོ་ནས་སྦས',
      createFailed: 'ལས་གཞི་བཟོ་མ་ཐུབ',
      staleBackend:
        'ལས་འགོ་བཟོ་བར་ OpenAmer གི་བེག་ཨེནཌ་གསར་སྤེལ་བྱེད་རོགས། — ཁྱེད་ཀྱི་བེག་ཨེནཌ་དེ་ཌེསཀཊོཔ་ཨེཔ་འདི་ལས་རྙིང་བ་རེད (སྒྲིག་བཀོད → གསར་སྤེལ → བེག་ཨེནཌ)།',
      deleteConfirm: 'འདིས་ཉར་ཚགས་བྱས་པའི་ལས་འགོ་ OpenAmer ནས་བསུབ། ཡིག་ཆ་དང་ git མཛོད་ཁང་། ལས་ཤིང་བཅས་ལ་འགྱུར་བ་མེད།',
      startWork: 'ལས་ཤིང་གསར་པ',
      newWorktreeTitle: 'ལས་ཤིང་གསར་པ',
      newWorktreeDesc: 'ལས་ཤིང་འདིའི་ཡན་ལག་ལ་མིང་བཏགས།',
      branchPlaceholder: 'དཔེར་ན། my-feature',
      baseBranchPlaceholder: 'ཡན་ལག་འཚོལ…',
      baseBranchNone: 'ཡན་ལག་མ་རྙེད།',
      startWorkFailed: 'ལས་ཤིང་བཟོ་མ་ཐུབ།',
      convertBranch: 'ཡན་ལག་ཞིག་བསྒྱུར…',
      convertBranchTitle: 'ཡན་ལག་ཞིག་བསྒྱུར',
      convertBranchDesc: 'བཏོན་ཟིན་པའི་ཡན་ལག་ཁ་ཕྱེ། ཡང་ན་རང་དབང་ཡན་ལག་ལ་ལས་ཤིང་བཟོ།',
      convertBranchPlaceholder: 'ཡན་ལག་འཚོལ…',
      convertBranchInstead: 'ཡོད་པའི་ཡན་ལག་ཞིག་བསྒྱུར',
      branchOpenExisting: 'ཁ་ཕྱེ',
      branchSwitchHome: 'ཁྱིམ་ལ་བརྗེ',
      branchCreateWorktree: 'ལས་ཤིང་གསར་པ',
      branchesLoading: 'ཡན་ལག་འདྲེན་བཞིན…',
      noBranches: 'ཡན་ལག་མ་རྙེད།',
      removeWorktree: 'ལས་ཤིང་བསུབ',
      removeWorktreeFailed: 'ལས་ཤིང་བསུབ་མ་ཐུབ། (commit མ་བྱས་པའི་འགྱུར་ལྡོག?)',
      removeWorktreeConfirm:
        'git ནང་ནས་བསུབ། (ལས་ཤིང་སྣོད་ཐོ་བསུབ་པ་དང་ཡན་ལག་ལུས།) ཡང་ན་ཕྱོགས་ཕྲེང་ནས་ལམ་ཐིག་སྦེད་དེ་ལས་ཤིང་གནས་སྡུད་ནང་བཞག',
      removeWorktreeDirty:
        'ལས་ཤིང་འདིར་commit མ་བྱས་པའི་འགྱུར་ལྡོག་ཡོད། བཙན་པོར་བསུབ། (འགྱུར་ལྡོག་དེ་དག་འདོར་བ་ཡིན།) ཡང་ན་ལམ་ཐིག་སྦེད་དེ་གནས་སྡུད་ནང་བཞག',
      forceRemove: 'བཙན་པོར་བསུབ།',
      back: 'ལས་གཞི་ཚང་མ།',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ཁ་ཕྱེ།`,
      reorder: label => `${label} གི་གོ་རིམ་བསྐྱར་སྒྲིག་བྱེད།`,
      toggle: label => `${label} ཡི་ལས་ཐུན་ཁག་སྟོན་སྦེད་བྱེད།`
    },
    loading: 'སྣུན་བཞིན་པ།…',
    loadMore: 'མང་ཙམ་སྣུན།',
    row: {
      pin: 'གཏན་འཇོག',
      unpin: 'གཏན་འཇོག་བསུབ།',
      copyId: 'ID འདྲ་བཤུས།',
      export: 'ཕྱིར་འདྲེན།',
      branchFrom: 'ཡན་ལག',
      rename: 'མིང་བསྒྱུར།',
      archive: 'གསོག་འཇོག',
      newWindow: 'སྒེའུ་ཁུང་གསར་པ།',
      hideTabBar: 'ཐབ་ཕྲེང་སྦེད།',
      openInNewTab: 'ཐབ་གསར་པར་ཁ་ཕྱེ།',
      openInSplit: 'བགོ་བཤགས་ནང་ཁ་ཕྱེ།',
      copyIdFailed: 'ལས་ཚན་ ID འདྲ་བཤུས་མ་ཐུབ།',
      sessionActions: 'ལས་ཚན་གྱི་བྱེད་ལས།',
      sessionRunning: 'སྐབས་འཁོར་བཞིན་པ',
      needsInput: 'ཁྱེད་ཀྱི་ནང་འཇུག་དགོས',
      waitingForAnswer: 'ཁྱེད་ཀྱི་ལན་ལ་སྒུག་བཞིན་པ',
      finishedUnread: 'གྲུབ་ཟིན་—མ་ཀློག',
      backgroundRunning: 'རྒྱབ་ལྗོངས་ལས་འགན་འཁོར་བཞིན་པ',
      renamed: 'མིང་བསྐྱར་བཏགས་ཟིན',
      renameFailed: 'མིང་བསྐྱར་བཏགས་མ་ཐུབ',
      renameTitle: 'སྐབས་མིང་བསྐྱར་བཏགས',
      renameDesc: 'གླེང་མོལ་འདིར་ཡིད་ལ་འཛིན་སླ་བའི་ཁ་བྱང་ཞིག་སྤྲོད། སྟོང་བ་བཞག་ན་གསལ་བཟོ།',
      untitledPlaceholder: 'མཚན་མེད་སྐབས',
      ageNow: 'ད་ལྟ',
      ageDay: 'ཉིན',
      ageHour: 'ཆུ་ཚོད',
      ageMin: 'སྐར་མ',
      actionsFor: title => `${title} ཡི་བྱ་སྤྱོད།`,
      handoffOrigin: platform => `${platform} ནས་རྩིས་སྤྲད་པ།`,
      ownedByProfile: profile => `སྒེར་སྡེབ། ${profile}`,
      untitledChat: id => `གླེང་མོལ་ ${id}`
    },
    dateDivider: {
      today: 'དེ་རིང་སྔ་ལོགས',
      yesterday: 'ཁ་སང',
      thisWeek: 'བདུན་ཕྲག་འདིའི་སྔ་ལོགས',
      lastWeek: 'བདུན་ཕྲག་སྔོན་མ',
      thisMonth: 'ཟླ་བ་འདིའི་སྔ་ལོགས'
    },
    noMatch: query => `“${query}” དང་མཐུན་པའི་ལས་ཐུན་མེད།`,
    newSessionIn: label => `${label} ནང་གླེང་མོལ་གསར་པ།`,
    showMoreIn: (count, label) => `Prikaži još ${count} u ${label}`,
    loadCount: step => `ད་དུང་ ${step} འཇུག་འདྲེན་བྱོས།`
  },
  composer: {
    message: 'འཕྲིན',
    placeholderStarting: 'OpenAmer འགོ་འཛུགས་བཞིན་པ...',
    placeholderReconnecting: 'OpenAmer ལ་བསྐྱར་སྦྲེལ་བཞིན་པ…',
    placeholderFollowUp: 'རྗེས་མཐུད་གཏོང',
    startVoice: 'སྐད་སྒྲ་གླེང་མོལ་འགོ་འཛུགས',
    queueMessage: 'འཕྲིན་ལྷག་ཐོ',
    steer: 'ད་ལྟའི་གཏོང་སྐྱོད་ལ་ཁ་ཕྱོགས་སྟོན',
    stop: 'མཚམས་འཇོག',
    send: 'གཏོང',
    speaking: 'བཤད་བཞིན་པ',
    transcribing: 'ཡིག་སྒྱུར་བཞིན་པ',
    thinking: 'བསམ་བཞིན་པ',
    muted: 'སྒྲ་བཀག་ཟིན',
    listening: 'ཉན་བཞིན་པ',
    muteMic: 'སྒྲ་ལེན་ཆས་སྒྲ་བཀག',
    unmuteMic: 'སྒྲ་ལེན་ཆས་སྒྲ་ཕྱེ',
    stopListening: 'ཉན་པ་མཚམས་འཇོག་ནས་གཏོང',
    stopShort: 'མཚམས་འཇོག',
    endConversation: 'སྐད་སྒྲ་གླེང་མོལ་མཚམས་འཇོག',
    endShort: 'མཇུག',
    stopDictation: 'ཡིག་བརྗོད་མཚམས་འཇོག',
    transcribingDictation: 'བཤད་འབྲི་འབྲི་བཞིན་པ',
    voiceDictation: 'སྐད་ཀྱི་བཤད་འབྲི',
    speakReplies: 'ལན་དག་སྒྲ་དང་བཅས་ཀློག',
    stopSpeakingReplies: 'ལན་དག་སྒྲ་དང་བཅས་ཀློག་པ་མཚམས་འཇོག',
    lookupLoading: 'འཚོལ་བཞིན་པ…',
    lookupNoMatches: 'མཐུན་པ་མེད།',
    lookupTry: 'ཚོད་ལྟ་བྱོས།',
    lookupOr: 'ཡང་ན།',
    commonCommands: 'རྒྱུན་སྤྱོད་བཀའ་བརྡ',
    hotkeys: 'མགྱོགས་མཐེབ',
    helpFooter: 'ཆ་ཚང་སྒྲོམ་པང་ཁ་ཕྱེ། · backspace ཡིས་སྒོ་རྒྱག',
    commandDescs: {
      '/help': 'བཀའ་བརྡ་དང་མགྱོགས་མཐེབ་ཀྱི་ཐོ་ཆ་ཚང་།',
      '/clear': 'ལས་ཐུན་གསར་པ་འགོ་འཛུགས།',
      '/resume': 'སྔོན་གྱི་ལས་ཐུན་མུ་མཐུད།',
      '/details': 'ཟིན་བྲིས་ཀྱི་ཞིབ་ཚད་རིམ་པ་ཚོད་འཛིན།',
      '/copy': 'འདེམས་ཐོབ་ཡང་ན་རོགས་སྐྱོར་པའི་བརྡ་འཕྲིན་མཐའ་མ་འདྲ་བཤུས།',
      '/quit': 'openamer ནས་ཕྱིར་ཐོན།'
    },
    hotkeyDescs: {
      'composer.mention': 'ཡིག་ཆ་དང་ཡིག་སྒྲོམ། urls, git གཞི་འཛིན།',
      'composer.slash': 'slash བཀའ་བརྡ་ཐོ་སྒྲོམ།',
      'composer.help': 'མགྱོགས་རོགས་འདི། (delete ཡིས་སྟོན་མི་བྱེད)',
      'composer.sendNewline': 'གཏོང་། · ཕྲེང་གསར་ལ་ Shift+Enter',
      'composer.sendQueued': 'ཤུལ་མའི་སྒྲིག་ཐོག་ཕྲེང་གཏོང་།',
      'keybinds.openPanel': 'མཐེབ་གནོན་མགྱོགས་ཐབས་ཚང་མ',
      'composer.cancel': 'popover བརྒྱབ་ · བསྐྱོད་འདོར',
      'composer.history': 'popover / ལོ་རྒྱུས་བསྐྱར་འཁོར'
    },
    attachUrlTitle: 'URL མཉམ་སྦྲགས།',
    attachUrlDesc: 'OpenAmer གིས་ཤོག་ངོས་དེ་ལེན་ནས་ཕྲེང་འདིའི་སྐབས་དོན་དུ་བཅུག་ངེས།',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL ཆ་ཚང་བཅུག་དགོས། དཔེར་ན།',
    attach: 'མཉམ་སྦྲགས།',
    attachmentOnly: 'མཉམ་སྦྲགས་ཁོ་ནའི་ཕྲེང་།',
    emptyTurn: 'སྟོང་བའི་ཕྲེང་།',
    editingInComposer: 'བརྩམ་སྒྲོམ་ནང་སྒྱུར་བཟོ',
    editingQueuedInComposer: 'བརྩམ་སྒྲོམ་ནང་སྒྲིག་ཐོག་ཕྲེང་སྒྱུར་བཟོ',
    queueEdit: 'སྒྱུར་བཟོ',
    queueSendNext: 'ཤུལ་མ',
    queueSend: 'གཏོང་།',
    queueDelete: 'བསུབ',
    queueResume: 'སླར་འགོ་འཛུགས',
    queueResumeTip: 'Stop ཀྱིས་བཀག་པ། — སྒྲིག་ཐོག་ཕྲེང་ཚང་མ་གཏོང་བ་སླར་འགོ་འཛུགས',
    queueStuckTitle: 'སྐབས་བསགས་པའི་འདེབས་མེད།',
    queueStuckBody: 'སྐབས་བསགས་པའི་ལས་སྒྲུབ་བརྒྱབ་མིན་པར་གནས་ཡོད། ད་དུང་སྐབས་ལས་བརྒྱབ་ཐེངས་རིང་བསྒྲུབ་བྱེད།',
    previewUnavailable: 'མཐོང་བསྟན་མེད།',
    dictating: 'བསྐར་བསྒྲུབ་བྱེད་ཡོད།',
    preparingAudio: 'སྒྲ་མཛད་སྦྲ་བྱེད་ཡོད།',
    speakingResponse: 'ལན་བསྐར་བསྒྲུབ་བྱེད་ཡོད།',
    readingAloud: 'མཇལ་སྒྲོན་བྱེད་ཡོད།',
    themeSuggestions: 'དཀར་མཚོའི་རྣམས་སྦྱོར་བ',
    noMatchingThemes: 'མཐུན་སྦྱོར་གྱི་རྣམས་མེད།',
    themeTryPre: 'ཚོགས་བསྟན་དཔེར་',
    themeTryPost: '།',
    attachLabel: 'ལྷམ་བསྡུར།',
    files: 'ཡིག་ཆ་བསྡུར།',
    folder: 'ལམ་ཁང་བསྡུར།',
    images: 'རིས་མདོ་བསྡུར།',
    pasteImage: 'རིས་མདོ་བཤུལ།',
    url: 'ཝར་ལིང་བསྡུར།',
    promptSnippets: 'བརྗོད་བསྡུས་བསྟན་དཔེ་བསྡུར།',
    tipPre: 'དྲན་འདུག རྐྱེད་རིགས་ཤེས་ནས་',
    tipPost: 'ལས་ཀྱི་ནང་ནས་ཡིག་ཆ་ལ་གོང་འཇུག་གི་ཡོད།',
    snippetsTitle: 'སྐུལ་འདེད་ཐུང་ཐུང་།',
    snippetsDesc: 'འགོ་འཛུགས་ཀྱི་སྐུལ་འདེད་ཅིག་བདམས་ནས་རྩོམ་སྒྲིག་ཁུངས་སུ་བཤུད།',
    dropFiles: 'ཟུར་སྦྱོར་བྱེད་པར་ཡིག་ཆ་བཤུད།',
    dropSession: 'ཁ་བརྡ་འདི་སྦྲེལ་བར་བཤུད།',
    snippets: {
      codeReview: {
        label: 'ཀོཌ་ཞིབ་བཤེར།',
        description:
          'ད་ལྟའི་བསྒྱུར་བཅོས་ལ་ཕྱིར་ལོག་དང་། བརླག་པའི་མཐའ་མཚམས་གནས་ཚུལ། མེད་པའི་བརྟག་དཔྱད་བཅས་ལ་ཞིབ་བཤེར་བྱེད།',
        text: 'འདིར་སྐྱོན་དང་། ཕྱིར་ལོག མེད་པའི་བརྟག་དཔྱད་བཅས་ལ་ཞིབ་བཤེར་བྱེད་རོགས།'
      },
      implementationPlan: {
        label: 'ལག་བསྟར་འཆར་གཞི།',
        description: 'ཀོཌ་ལ་ལག་པ་མ་བཏབ་གོང་ཐབས་ལམ་ཅིག་བཀོད་ནས་ཁྱད་པར་གཙོ་གནད་ལྡན་པར་བཟོ།',
        text: 'ཀོཌ་བསྒྱུར་གོང་ལག་བསྟར་འཆར་གཞི་གནད་དོན་ཅན་ཅིག་བཟོ་རོགས།'
      },
      explainThis: {
        label: 'འདི་འགྲེལ་བཤད་བྱེད།',
        description: 'འདེམས་ཟིན་པའི་ཀོཌ་ཇི་ལྟར་ལས་ཀ་བྱེད་པ་བརྗོད་ནས་གལ་ཆེའི་ཡིག་ཆར་སྦྲེལ།',
        text: 'འདི་ཇི་ལྟར་ལས་ཀ་བྱེད་པ་འགྲེལ་བཤད་བྱེད་རོགས་དང་གལ་ཆེའི་ཡིག་ཆར་སྟོན་རོགས།'
      }
    },
    wakingProfile: profile => `${profile} སློང་བཞིན་པ…`,
    newSessionPlaceholders: [
      'ང་ཚོས་གང་བཟོ་གི་ཡོད།',
      'OpenAmer ལ་ལས་ཀ་ཞིག་སྤྲོད།',
      'ཁྱེད་ཀྱིས་གང་བསམ་གྱི་ཡོད།',
      'ཁྱེད་ལ་གང་དགོས་མིན་གསལ་བཤད་བྱོས།',
      'ང་ཚོས་གང་སྒྲུབ་དགོས་སམ།',
      'གང་ཡང་འདྲི་ཆོག',
      'དམིགས་འབེན་ཞིག་ནས་འགོ་འཛུགས།'
    ],
    followUpPlaceholders: [
      'མུ་མཐུད་འཕྲིན་ཞིག་གཏོང་།',
      'འབྲེལ་ཡོད་གནས་ཚུལ་ཁ་སྣོན་བྱོས།',
      'རེ་ཞུ་ཞིབ་ཚགས་བཟོས།',
      'རྗེས་མ་གང་ཡིན་ནམ།',
      'མུ་མཐུད་བྱོས།',
      'དེ་ལས་མདུན་དུ་སྤེལ།',
      'ལེགས་སྒྲིག་གམ་མུ་མཐུད་བྱོས།'
    ],
    queued: count => `${count} སྒུག་ཐོར་བཞག་ཟིན།`,
    queuedPaused: count => `${count} བང་སྒྲིག་ནང་ཡོད — གནས་སྐབས་བཀག་ཡོད`,
    attachments: count => `${count} ཟུར་སྣོན་${count === 1 ? '' : 's'}`,
    previewLabel: label => `སྔོན་ལྟ་ ${label}`,
    couldNotPreview: label => `${label} སྔོན་ལྟ་བྱེད་མ་ཐུབ`,
    removeAttachment: label => `${label} འདོར`,
    promptLab: {
      title: 'དོན་མིང་ལས་རྡོ།',
      description:
        'དོན་མིང་བསྟེན་དང་། ཡིག་ཆའི་སྐད་ཡིག་བསྟེན་པ་ཡང་མང་བསྟེན་དང་། ཁྱེད་ཀྱིས་རང་གིས་བཟོས་པའི་དོན་མིང་ཉིད་ཀྱིས་བསྐྱེད་ཐབས་ཀྱང་ཆེན་པོ་ཡོད།',
      searchPlaceholder: 'དོན་མིང་བསྟེན།',
      saved: 'བསྐྱེད་ཟིན་པའི་དོན་མིང་།',
      savedEmpty: 'བསྐྱེད་ཟིན་པའི་དོན་མིང་གང་ཡང་མེད།',
      topicsTitle: 'ཡིག་ཆ།',
      showLess: 'ཉུང་བསྟན།',
      showMore: 'མང་བསྟན།',
      filterAll: 'ཚང་མ།',
      filterCore: 'OpenAmer',
      filterOwn: 'ངའི་དོན་མིང་།',
      empty: 'དོན་མིང་མང་གི་མཐུན་མེད།',
      emptyHint: 'ཡིག་ཆ་གཞན་ཞིག་བསྟེན་ཡང་ན་བསྟེན་བྱ་བའི་གནས་སུ་གཙང་བ།',
      newPrompt: 'དོན་མིང་གསར་པ།',
      newPromptTitle: 'མིང་།',
      newPromptBody: 'དོན་མིང་ཡིག་ཆ་ [འཇུག་སྟེང་བའི་སྒྲུབ་ཁང་]།',
      savePrompt: 'དོན་མིང་བསྐྱེད།',
      cancelPrompt: 'བསྐྱུར་བ།',
      bookmark: 'དོན་མིང་དངོས་མཚོན་བཟོས།',
      unsavePrompt: 'དངོས་མཚོན་བཟོས་བསྐྱུར།',
      removePrompt: 'དོན་མིང་གསར་བཅོས།',
      suggestedByCore: 'OpenAmer ཀྱིས་གསུང་བསྟན།',
      createdByYou: 'ཁྱེད་ཀྱིས་བཟོས།',
      insertHint: 'དོན་མིང་གི་ཐོག་ནས་བསྟན་ནས་ཡིག་ཆ་བཟོ་བའི་ནང་དུ་འཇུག་སྟེང་བ།',
      topics: {
        analyze: 'ཞིབ་འཇུག།',
        ask: 'དྲི་བྭ་',
        assist: 'རོགས་རམ་',
        followUp: 'རྒྱུན་སྐྱོང་',
        code: 'ཀོཌ་',
        create: 'གསར་བཟོ་',
        edit: 'དག་བཅོས་',
        learn: 'སློབ་སྦྱོང་',
        optimize: 'ཡར་རྒྱས་',
        personalize: 'རང་བཞིན་བཟོ་',
        prepare: 'གྲ་སྒྲིག་',
        troubleshoot: 'དཀའ་ངལ་སེལ་བྭ་'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'AI དང་ལག་རྩལ་དཔྱད་ཞིབ་བསྡུར་བྭ་'
        },
        'compare-options': {
          body: '[ལས་འཆར་] གྱི་ཆེད་དུ་ [གདམ་ཅ་ A] དང་ [གདམ་ཅ་ B] གྱི་ཕན་ oppure གནོར་གྱི་རེའུ་མིག་གཅིག་པ་ལྟར་ཐོ་རེའུ་བཟོ་བྭ་ དེ་后རྒྱུ་མཚན་དང་བཅས་ཏེ་གཅིག་གདམ་ཅ་བསྟན་བྭ་',
          title: 'གདམ་ཅ་ A དང་ B བསྡུར་བྭ་'
        },
        'compare-history': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'སྔོན་གྱི་ལག་ལེན་བསྡུར་བྭ་'
        },
        'summarize-differences': {
          body: '[ལག་ཆ་ ༡] དང་ [ལག་ཆ་ ༢] གྱི་ [ལག་ལེན་གནས་སྟངས་] ཀྱི་ཁྱད་པར་གཙོ་བོ་རེའུ་མིག་ཅིག་ཏུ་བསྡུ་བྭ་ ནུས་པ་དང་གོང་ཚད་དང་ལཱ་འབད་རྩོལ་དང་ཉེན་ཁ་བཅས་བསྡུ་བྭ་',
          title: 'ལག་ཆའི་ཁྱད་པར་བསྡུ་བྭ་'
        },
        'root-cause': {
          body: '[རྟགས་མཚན་] དཔྱད་ཞིབ་བྱས་ཏེ་རྩ་བ་དང་ཕྱོགས་རིས་སུ་བཀྲོད་པྭ་ རྟེན་འབྲེལ་རེའི་ཆེད་དུ་དེ་ལྡོག་པའི་བརྟག་དཔྱད་ཐབས་བསྟན་བྭ་',
          title: 'རྩ་བ་དང་རྟགས་མཚན་ခွဲབྭ་'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'བརྗོད་པ་ཞིག་ pengukuranལ་སྒྱུར་བྭ་'
        },
        'clarify-scope': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'གོ་སྒྲིག་མ་བྱས་གོང་གསལ་པོ་གྱིས།'
        },
        'challenge-assumptions': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'གསང་བའི་རྟེན་འབྲེལ་བསམ་བློ་གསལ་བཟོ་གནང་།'
        },
        'whats-missing': {
          body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
          title: 'ཅི་ཞིག་ད་དུང་མ་གྲུབ་པར་འདུག'
        },
        'decision-record': {
          body: 'Write a short decision record for [decision]: context, options considered, choice, consequences, and what would reverse it.',
          title: 'ཐག་གཅོད་ཐོ་བྲིས།'
        },
        'second-opinion': {
          body: '[plan or code] ཐོག་གི་སུས་པའི་བརྟག་དཔྱད་པ་ཞིག་གི་ função ལས་འགུལ་གནང་། གནད་མཚམས་གང་དུ་མར་གྱུར་སྲིད་པ་དང་། དེར་ལྡོག་པའི་ཐེངས་ཀྱི་རྩིས་ཆུང་ཤོས་ཀྱི་སྲུང་འགོག་ཅི་འདུག',
          title: 'ལྟ་བ་གཉིས་པ་འདྲེན་གནང་།'
        },
        'plan-my-day': {
          body: 'ལས་གཞི་འདིའི་ནང་གི་མ་གྲུབ་པའི་ལས་ཀ་རྣམས་ཤུགས་རྐྱེན་ལྟར་སྒྲིགས་གནང་། དེ་ནས་དེ་རིང་ང་གིས་བྱེད་དགོས་པའི་ལས་ཀ་གསུམ་དང་། དེའི་རྒྱུ་མཚན་སོ་སོ་འགོད་གནང་།',
          title: 'ཉིན་མོའི་འཆར་གཞི་བཟོས།'
        },
        'summarize-thread': {
          body: 'གླེང་མོལ་འདིའི་སྙིང་བསྡུས་གནང་། ཐག་གཅོད་བྱས་པ་དང་། མ་གྲུབ་པའི་དྲི་བ་། མུ་མཐུད་ཅི་བྱེད་པ་བཅས་ཚིག་ ༡༥༠ ལས་མེད་པར་བྲིས།',
          title: 'གླེང་མོལ་འདིའི་སྙིང་བསྡུས་གནང་།'
        },
        'draft-reply': {
          body: '[message] ལ་ལན་འདྲེན་ཞིག་ངའི་སྒྲ་གདངས་ཀྱིས་བྲིས། ཐུང་ངུ་དང་། གནས་ལུགས་ལྡན་པ། མཛད་རོགས་མེད་པར་བྲིས། ངས་ཁོང་ཚོ་ནས་ད་དུང་དགོས་པའི་གནད་གཅིག་གསལ་པོར་བྲིས།',
          title: 'ལན་འདྲེན་བྲིས།'
        },
        checklist: {
          body: '[goal] འདི་རིམ་པ་ལྡན་པའི་བརྟག་དཔྱད་ཐོ་ཞིག་ཏུ་བསྒྱུར་གནང་། དཔྱད་གཞིའི་མེད་པར་ལས་ཀ་གང་ཡང་གྲུབ་པར་མ་བརྩིས་པར་བརྟག་དཔྱད་ཀྱི་གོམ་པ་སོ་སོ་འགོད་གནང་།',
          title: 'འདི་བརྟག་དཔྱད་ཐོར་བསྒྱུར་གནང་།'
        },
        'meeting-notes': {
          body: ' catatan འདི་རྣམས་ལས་འགུལ་གྱི་ལས་ཀ་དང་། ལས་འགན་འཛིན་པ། གོམ་པ་རྗེས་མ་བཅས་སུ་བསྒྱུར་གནང་། དེ་ནས་ད་དུང་ཐག་གཅོད་མ་བྱས་པ་རྣམས་ཐོ་འགོད་གནང་།',
          title: ' catatan ལས་འགུལ་དུ་བསྒྱུར་གནང་།'
        },
        'resume-work': {
          body: 'ལས་གཞི་འདིའི་ད་ལྟའི་གནས་སྟངས་ཀྱི་བརྟག་དཔྱད་གནང་། ང་ཚོས་གནས་སྟངས་གང་དུ་མཚམས་བཅད་པ། ཅི་ཞིག་གཏར་འབྲེལ་བྱས་པ། དེ་ནས་གོམ་པ་གཅིག་ཅི་འདུག་པ་གསལ་པོར་བརྗོད་གནང་།',
          title: 'མཚམས་བཅད་སར་ནས་མུ་མཐུད་གནང་།'
        },
        'find-open-todos': {
          body: 'ལས་གཞི་འདིའི་ནང་ TODO དང་ FIXME དེ་བྲིགས་མ་ཚང་བའི་ code paths རྣམས་འཚོལ་གནང་། དེ་ནས་དེ་རྣམས་མ་བཅོས་ཚེའི་ཉེན་ཁ་ལྟར་རིམ་པ་བཀོད་གནང་།',
          title: 'མ་གྲུབ་པའི་མཚམས་འཚོལ་གནང་།'
        },
        'recap-session': {
          body: '[topic] ཐོག་གི་མཇུག་མའི་ཚོགས་འདུ་སྙིང་བསྡུས་གནང་། གཏེར་ཁང་ནང་ཅི་འགྱུར་བྱུང་བ། ཅི་ཞིག་བརྗོད་པ་ཙམ་བྱུང་བ། ཅི་ཞིག་ད་དུང་དཔྱད་གཞི་དགོས་པ་བཅས་འགོད་གནང་།',
          title: 'མཇུག་མའི་ཚོགས་འདུ་སྙིང་བསྡུས་གནང་།'
        },
        'catch-up-changes': {
          body: '[date or commit] ནས་བཟུང་ repo འདིའི་ནང་ཅི་འགྱུར་བྱུང་བ་སྟོན་གནང་། ལས་འགུལ་གྱི་འགྱུར་བ་དང་བཟོ་ལྟ་བཅོས་པ་དེ་རྣམས་སོ་སོ་བཀོད་གནང་།',
          title: 'འགྱུར་ལྡོག་རྣམས་བསྡུ་རུབ།'
        },
        'restore-context': {
          body: 'Rebuild my context for [task] from the repo and the notes: what it does, how it is tested, and where it usually breaks.',
          title: 'བརྗོད་པ་སླར་གསོ།'
        },
        'code-review': {
          body: 'ད་ལྟའི་འགྱུར་ལྡོག་ནས་ཕྱིར་ལྡོག་གནད་དོན་དང་། མཚམས་སྦྱོར་གྱི་ཆ་མེད་པ་དང་། བརྟག་དཔྱད་མེད་པའི་ཆ་རྣམས་བརྟག་དཔྱད། གནད་དོན་གྱི་ཚད་st དང་། ཡིག་ཆ་དང་རིམ་པའི་མཉེས་རྒྱག་སྤྲོད་པ།',
          title: 'ཀོཌ་བརྟག་དཔྱད།'
        },
        'implementation-plan': {
          body: 'ཀོཌ་ལ་ལག་ལེན་མ་བསྟར་གོང་ལག་ལེན་གྱི་འཆར་གཞི་ཐུང་ངུ་ཞིག་བྲིས། ཡིག་ཆ། འགྱུར་ལྡོག་གི་རིམ་པ། ཉེན་ཁོང་། རིམ་པ་རེའི་བརྟག་དཔྱད་བྱེད་སྟངས།',
          title: 'ལག་ལེན་གྱི་འཆར་གཞི།'
        },
        'explain-this': {
          body: 'འདི་ཇི་ལྟར་ལས་ཀ་བྱེད་ཀྱི་ཡོད་པ་འགྲེལ་བཤད་བྱེད་ཅིང་གནད་འགག་ཡིག་ཆ་རྣམས་སྟོན་པ། འཛུག་གནས་དང་། གནད་འགོག་གི་འགྲོས་འགྱུར། གསལ་པོ་མེད་པའི་ཆ་རྣམས།',
          title: 'ཀོཌ་འདི་འགྲེལ་བཤད་བྱེད།'
        },
        'write-tests': {
          body: 'འགྱུར་ལྡོག་འདིར་མེད་པའི་བརྟག་དཔྱད་རྣམས་བྲིས། དེའི་ནང་ལག་ལེན་མ་བྱས་གོང་མ་འགྲུབ་པའི་བརྟག་དཔྱད་ཅིག་འདུགས། དེ་རུ་ལག་ལེན་བསྟར་ནས་གྲུབ་འབྲས་སྟོན།',
          title: 'མེད་པའི་བརྟག་དཔྱད་རྣམས་བྲིས།'
        },
        'find-bug': {
          body: '[symptom] འབྱུང་རྒྱུའི་རྒྱུ་རྐྱེན་རྙོབ། ཐེངས་རེར་རྟེན་འབྲེལ་གཅིག་གམ་གསར་པ་གསོས། ཚད་st བརྒྱུད་ནས་དེ་དག་བདེན་པ་མིན་པ་བuktikanབྱེད། དེའི་རྗེས་སུ་ཀོཌ་འགྱུར་ལྡོག་བྱེད།',
          title: 'ནོར་འགྱུར་རྙོབ།'
        },
        'tighten-diff': {
          body: 'གནད་དོན་སེལ་ཐུབ་པའི་ཆུང་ཀུ་ཤོས་ཀྱི་འགྱུར་ལྡོག་ཏུ་བཟོས། གང་རྣམས་ཕྱིར་འདོར་བྱེད་པ་དང་དེའི་རྒྱུ་རྐྱེན་ཐོ་འགོད་བྱེད།',
          title: 'འགྱུར་ལྡོག་ཆུང་ཀུ་བཟོས།'
        },
        'scaffold-feature': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ལས་བསྟུན་གཞི་རིམ་བཟོས།'
        },
        'write-readme': {
          body: 'ལས་གཞི་འདིའི་ README བྲིས། དེས་ཅི་བྱེད་ཀྱི་ཡོད་པ་དང་། ཇི་ལྟར་ལག་ལེན་བྱེད་པ་དང་། ལས་ཀ་འགྲུབ་པ་ཇི་ལྟར་བརྟག་དཔྱད་བྱེད་པ་དང་། ཤེས་པའི་མཚམས་limit རྣམས།',
          title: 'README བྲིས།'
        },
        'api-endpoint': {
          body: 'Add an endpoint for [resource]: route, validation, error cases and a test per case. Follow the existing patterns.',
          title: 'endpoint སྣོན་བྱེད།'
        },
        'ui-component': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'UI component བཟོས།'
        },
        'sample-data': {
          body: 'Generate realistic sample data for [entity]: 20 rows that expose the edge cases the UI must survive.',
          title: 'དཔེར་མོ་གནད་འགོག་བཟོས།'
        },
        'rename-across': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ཆ་གསུམ་གྱི་ཀូཌ་ཚང་མ་བརྗོས།'
        },
        'extract-function': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ལས་ག funzione ཕྱིར་འདོན་གྱིས།'
        },
        'migrate-api': {
          body: '[call site] ནས་ [new API] ལ་གཏར་གྱིས། བྱེད་ལས་ཀྱི་ཁྱད་པར་ཚང་མ་ཐོ་འགོད་གྱིས།',
          title: 'API གསར་པ་ལ་གཏར་གྱིས།'
        },
        'update-deps': {
          body: '[dependency] ལ་ཆར་མཐུན་གྱི་ལེབ་གསར་ཤོག་གི་འགྱུར་བ་བརྒྱབ་ཅིག',
          title: 'Dependencies དགོངས་གསོ།'
        },
        'format-pass': {
          body: '[path] ཐོག་ཏུ་ formatter བཀོལ་ནས་ commit  különཔོ་ཞིག་གྱིས།',
          title: 'Formatter ཁོ་ན་བཀོལ་སྤྱོད།'
        },
        'tour-codebase': {
          body: 'ཀូཌ་འདིའི་སྐོར་ལ་ལམ་སྟོན་གྱིས། གལ་ཆེའི་ཡིག་ཆ་ ༥ རིམ་སྒྲี่ยས་ཤོག་ཅིག',
          title: 'ཀូཌ་ལམ་སྟོན་གྱིས།'
        },
        'teach-concept': {
          body: '[related thing] གྱི་ཤེས་བྱ་ནས་འགོ་བཙུགས་ཏེ་ [concept] སྐོར་ལ་བསླབས།',
          title: 'བསམ་བློ་འདིར་བསླབས།'
        },
        'trace-dataflow': {
          body: '[value] མ་ལེན་པ་ནས་ཉར་ཚེར་བར་བརྒྱུད་པ་རྣམས་བཟུང་གྱིས།',
          title: 'Data flow བརྒྱུད་རིམ་བཟུང་།'
        },
        'quiz-me': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'reading-list': {
          body: '[topic] སྐོར་ལ་ཀློག་དགོས་ཡིག་ཆའི་ཐོ་ཞིག་སྤྲོད་གྱིས།',
          title: 'ཀློག་ཡིག་ཐོ་བཟོས།'
        },
        'profile-hotpath': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Hot path བརྟག་པ།'
        },
        'reduce-tokens': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Token གྲོན་ཆ་བཅག་པ།'
        },
        'cache-plan': {
          body: 'Design the cache for [call]: key, invalidation, staleness risk and the test that proves a stale read cannot happen.',
          title: 'Recover a broken state'
        },
        'query-tuning': {
          body: '[query] མabilisསུ་གཏོང་ཞིང་འགོ་མ་དང་མཇུག་གི་འཆར་གཞི་སྟོན་ནས། གལ་ཏེ་འཆར་གཞི་འགྱུར་བ་མེད་ན། དེ་ལྟར་བརྗོད་ནས་མཚམས་འཇོག་གྱིས།',
          title: 'དྲི་བ་བཟོ་བཅོས་བྱེད།'
        },
        'bundle-size': {
          body: '[bundle] དེ་ [size] ཙམ་ཆེ་ར 된རྒྱུ་ཅི་ཞིག་ཡིན་པ་འགྲེལ་བཤད་བྱེད་ཅིང་། བྱེད་ལས་འགྱུར་བ་མེད་པར་དེ་ REMOVE བྱེད། ཆེ་ཆུང་གི་ཁྱད་པར་དཔང་རྟགས་སྟོན།',
          title: 'Bundle ཆུང་གཏོང་བྱེད།'
        },
        'set-tone': {
          body: 'ད་ལས་ཕར་ [tone, e.g. blunt and short] ལྟར་ལན་གྱིས། ཀོཌ་ (code) དང་ commits དག་དབྱིན་ཡིག་ནང་ཉར་རོ།',
          title: 'လေགོ་བཟོ་བཅོས།'
        },
        'set-format': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ལན་གྱི་མ་ལེབ་བཟོ་བཅོས།'
        },
        'define-boundaries': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'བྱེད་དགོས་པ་དང་མ་བྱེད་དགོས་པ་གཏན་འགོག་གྱིས།'
        },
        'remember-context': {
          body: 'འདི་ [fact] རྟག་པའི་རྒྱབ་ལྗོངས་སུ་ཉར་ནས། མ་འོངས་པའི་ལས་ session ནང་དྲི་བ་མེད་པར་བེད་སྤྱོད་བྱེད།',
          title: 'རྒྱབ་ལྗོངས་འདི་དྲན་ནས།'
        },
        'explain-my-style': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ངའི་སྟངས་ཀློག་ནས།'
        },
        'release-checklist': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'གནས་སྤོ་འཆར་གཞི།'
        },
        'test-plan': {
          body: '[feature] གི་བརྟག་དཔྱད་འཆར་གཞི་བྲིས། གལ་ཆེའི་གནས་སྟངས་རྣམས་དང་། གཅིག་རེའི་བརྟག་དཔྱད་ཅིག དང་ཁྱོད་ཀྱིས་གཅིག་གི་སྔོན་དུ་ཅི་ཞིག་བྲིས་ནས་འགོ་བཙུགས་པར་བྱེད།',
          title: 'བརྟག་དཔྱད་འཆར་གཞི།'
        },
        'risk-register': {
          body: '[plan] གི་ཉེན་ཁ་རྣམས་དང་། དེའི་འབྲས་བུ་དང་། སྔོན་རུག་གི་རྟགས་མེད་ཆེས་ཐུམ་པ་རྣམས་ཐོ་རེའུ་བྱེད།',
          title: 'ཉེན་ཁ་ཐོ་རེའུ།'
        },
        'rollback-plan': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Rollback འཆར་གཞི།'
        },
        'debug-repro': {
          body: '[bug] ཀྱི་ཉེན་མཐར་གསལ་ཤོས་སུ་བཟོས་ནས་ནུས་མི་འབྱུང་བ་སྟོན། བསྐྱོད་ཐབས་ཀྱིས་བསྐྱོད་མི་ཐབས་གསལ་པོ་མི་ཡིན་པར་བྱས་ནས་བཅོས།',
          title: 'བསྐྱོད་མཐར་གསལ་ཤོས་བཟོས།'
        },
        'read-stacktrace': {
          body: 'འདིའི་སྤྱིར་ཐོབ་ཁྲིར་ལྟོས་ནས་ཁྱེད་རང་གི་ཡིན་པའི་སྤྱིར་ཐོབ་དང་པོ་གང་ཡིན་མཚན་བཏང་ནས་དེའི་སྐབས་ཀྱི་ནང་ཀུན་གང་ལ་གནས་པ་བཤད།',
          title: 'སྤྱིར་ཐོབ་ལྟོས།'
        },
        'flaky-test': {
          body: '[test] གང་ཡིན་ནུས་མི་འབྱུང་བ་གང་ཡིན་རྟགས་འཕྲུལ་བྱས། དེ་ནི་དུས་ཚོད་ཡིན་ལ་མཉམ་གཉིས་ཀྱི་གནས་ཚད་ཡིན་ལ་ཁོར་ཡུལ་ཡིན་གང་ཡིན། རྒྱུ་མཚན་བཏང་ནས་རྒྱུ་མཚན་བཅོས།',
          title: 'ནུས་མི་འབྱུང་བའི་ནང་དོན་བདེ་ཐབས་བསྐྱོད།'
        },
        'env-diff': {
          body: '[thing] འགྲོ་བ་གང་འདྲ་བའི་ཁོར་ཡུལ་དང་ནུས་མི་འབྱུང་བའི་ཁོར་ཡུལ་བསྡུར་བྱས། ནོར་ཚད། ལམ་བཟོས། ཁོར་ཡུལ་ཀྱི་རྟགས་འབྱུང་ཚད། དབང་ཕོག།',
          title: 'ཁོར་ཡུལ་བསྡུར་བྱས།'
        },
        'recover-state': {
          body: 'འདིའི་གནས་ཚད་བཅས་འདས། [symptom] ངོ་འཕྲུལ་གང་ཡིན་གཏན་འཕྲུལ་བྱས་ནས་སྟེང་བའི་གནས་ཚད་བཅོས། སྟེང་བའི་གནས་ཚད་གསལ་བརྟག་ཐབས་གཅིག་བསྟར་གྱིས་བཅོས།',
          title: 'བཅས་འདས་པའི་གནས་ཚད་བསྐྱོད།'
        }
      }
    }
  },
  statusStack: {
    agents: 'འགན་འཛིན།',
    running: 'འཁོར་བཞིན།',
    stop: 'མཚམས་འཇོག',
    dismiss: 'བཤོལ།',
    coding: {
      title: 'ལས་ཀའི་ཤིང་།',
      noBranch: 'ཡན་ལག་མེད།',
      detached: 'བྲལ་བ།',
      clean: 'གཙང་མ',
      review: 'ཞིབ་བཤེར',
      close: 'ཁ་རྒྱག',
      openChanges: 'འགྱུར་བ་ཁ་ཕྱེ',
      openFile: 'ཡིག་ཆ་ཁ་ཕྱེ',
      stage: 'སྦྱོར',
      unstage: 'སྦྱོར་མེད',
      stageAll: 'ཚང་མ་སྦྱོར',
      viewAsTree: 'ཤིང་སྡོང་ལྟར་བལྟ',
      viewAsList: 'ཐོ་ཡིག་ལྟར་བལྟ',
      revert: 'ཕྱིར་ལོག',
      revertAll: 'ཚང་མ་ཕྱིར་ལོག',
      revertConfirm: 'ཡིག་ཆ་འདིའི་འགྱུར་བ་དོར་ནས་ཁས་བླངས་པའི་གནས་སྟངས་ལ་སླར་གསོ་བྱེད་དམ། འདི་ཕྱིར་ལོག་མི་ཐུབ།',
      revertAllConfirm: 'འགྱུར་བ་ཚང་མ་དོར་ནས་ཡིག་ཆ་ཁག་ཁས་བླངས་པའི་གནས་སྟངས་ལ་སླར་གསོ་བྱེད་དམ། འདི་ཕྱིར་ལོག་མི་ཐུབ།',
      staged: 'སྦྱོར་ཟིན',
      noChanges: 'འགྱུར་བ་མེད',
      notRepo: 'git མཛོད་ཁང་མིན',
      noDiff: 'སྟོན་རྒྱུའི་ཁྱད་པར་མེད',
      scopeUncommitted: 'ཁས་མ་བླངས',
      scopeBranch: 'ཡན་ལག',
      scopeLastTurn: 'མཐའ་མའི་རེས།',
      commit: 'བསྡུ་ཉར།',
      commitAndPush: 'བསྡུ་ཉར་དང་སྐུར།',
      generateCommitMessage: 'བསྡུ་ཉར་འཕྲིན་བཟོ།',
      stopGenerating: 'བཟོ་མཚམས་འཇོག',
      createPr: 'PR བཟོ།',
      openPr: 'PR ཁ་ཕྱེ།',
      ghMissing: 'GitHub CLI (gh) སྒྲིག་འཇུག་བྱས་ཏེ་ PR ཁ་ཕྱེ་བར་ཕྱིན་འཇུག་བྱོས།',
      agentShip: 'OpenAmer ལ་ PR ཁ་ཕྱེ་རོགས་ཞུ།',
      agentShipPrompt:
        'ད་ལྟའི་བསྒྱུར་བཅོས་བརྟག་ཞིབ་བྱས་ཏེ། གསལ་པོའི་སྲོལ་རྒྱུན་བསྡུ་ཉར་འཕྲིན་གྱིས་བསྡུ་ཉར་བྱོས། ཡན་ལག་སྐུར་ལ། PR ཁ་ཕྱེ།',
      newBranch: 'ཡན་ལག་གསར་པ།',
      worktrees: 'ལས་སྡོང་ཁག',
      changed: count => `${count} བསྒྱུར་ཟིན`,
      ahead: count => `${count} སྔོན་དུ་ཡོད`,
      behind: count => `${count} རྗེས་སུ་ལུས་ཡོད`,
      commitPlaceholder: 'འཕྲིན་ཡིག (⌘↵ གཏན་འབེབས)',
      branchOffFrom: base => `${base} ནས་ཡན་ལག་གསར་པ་བཟོ།`,
      switchTo: branch => `${branch} ལ་བརྗེ།`,
      switchFailed: branch => `${branch} ལ་བརྗེ་མ་ཐུབ།`
    },
    background: count => `${count} རྒྱབ་ལྗོངས`,
    subagents: count => `${count} ལས་ཚབ་ཡན་ལག་${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ལས་འགན་ ${done}/${total}`,
    exit: code => `ཕྱིར་ཐོན་ ${code}`
  },
  updates: {
    stages: {
      idle: 'གྲ་སྒྲིག་བྱེད་བཞིན…',
      prepare: 'གྲ་སྒྲིག་བྱེད་བཞིན…',
      fetch: 'ཕབ་ལེན་བྱེད་བཞིན…',
      pull: 'ཉེ་ལ་སླེབས་བཞིན…',
      pydeps: 'མཐར་སྒྲུབ་བཞིན…',
      update: 'OpenAmer གསར་སྒྱུར་བྱེད་བཞིན…',
      rebuild: 'ཅོག་ངོས་ཉེར་སྤྱོད་བསྐྱར་སྒྲིག་བྱེད་བཞིན…',
      restart: 'OpenAmer ཡང་བསྐྱར་འགོ་འཛུགས་བཞིན་པ…',
      done: 'གསར་སྒྱུར་ཚར་སོང་།',
      manual: 'ཁྱེད་ཀྱི་ཊར་མི་ནལ་ནས་གསར་སྒྱུར་བྱེད།',
      guiSkew: 'ཌེསཀ་ཊོཔ་ཨེཔ་གསར་སྒྱུར་བྱེད།',
      error: 'གསར་སྒྱུར་མཚམས་བཞག་སོང་།'
    },
    checking: 'གསར་སྒྱུར་འཚོལ་བཞིན་པ…',
    checkFailedTitle: 'གསར་སྒྱུར་ཞིབ་བཤེར་བྱེད་མ་ཐུབ།',
    tryAgain: 'ཡང་བསྐྱར་ཚོད་ལྟ།',
    notAvailableTitle: 'གསར་སྒྱུར་ཡོད་མི་འདུག',
    unsupportedMessage: 'OpenAmer གི་ཐོན་རིམ་འདིས་ཨེཔ་ནང་ནས་རང་ཉིད་གསར་སྒྱུར་བྱེད་མི་ཐུབ།',
    connectionRetry: 'ཁྱེད་ཀྱི་སྦྲེལ་མཐུད་ཞིབ་བཤེར་བྱས་ནས་ཡང་བསྐྱར་ཚོད་ལྟ།',
    latestBody: 'ཁྱེད་ཀྱིས་ཐོན་རིམ་གསར་ཤོས་བེད་སྤྱོད་བྱེད་བཞིན་ཡོད།',
    latestBodyBackend: 'བེཀ་ཨེནཌ་ཀྱིས་ཐོན་རིམ་གསར་ཤོས་བེད་སྤྱོད་བྱེད་བཞིན་ཡོད།',
    allSetTitle: 'ཁྱེད་ཆ་ཚང་གྲ་སྒྲིག་ཟིན།',
    availableTitle: 'གསར་སྒྱུར་གསར་པ་ཞིག་ཡོད།',
    availableBody: 'OpenAmer གི་ཐོན་རིམ་གསར་པ་ཞིག་སྒྲིག་འཇུག་བྱེད་རྒྱུ་གྲ་སྒྲིག་ཡོད།',
    availableTitleBackend: 'བེཀ་ཨེནཌ་གསར་སྒྱུར་ཡོད།',
    availableBodyBackend: 'སྦྲེལ་ཡོད་ OpenAmer བེཀ་ཨེནཌ་ཀྱི་ཐོན་རིམ་གསར་བ་ཞིག་སྒྲིག་འཇུག་བྱེད་རྒྱུ་གྲ་སྒྲིག་ཡོད།',
    availableBodyNoChangelog: 'ཐོན་རིམ་གསར་བ་ཞིག་གྲ་སྒྲིག་ཡོད། སྒྲིག་འཇུག་རིགས་འདིའི་གསར་བཏོན་ཟིན་བྲིས་མི་འདུག།',
    updateNow: 'ད་ལྟ་གསར་སྒྱུར་བྱེད།',
    maybeLater: 'ཕྱིས་སུ་བྱེད་ཆོག',
    manualTitle: 'ཁྱེད་ཀྱི་ཊར་མི་ནཱལ་ནས་གསར་སྒྱུར་བྱེད།',
    manualBody:
      'ཁྱེད་ཀྱིས་ OpenAmer བཙུགས་པ་ནི་བཀའ་བརྡའི་ཕྲེང་བ་ནས་ཡིན་པས། གསར་སྒྱུར་ཡང་དེར་རྒྱུག་ངེས། འདི་ཁྱེད་ཀྱི་ཊར་མི་ནཱལ་ནང་སྦྱར་རོགས:',
    manualPickedUp: 'OpenAmer ཁྱེད་ཀྱིས་ཐེངས་རྗེས་མར་ཁ་ཕྱེ་དུས་པར་གཞི་གསར་པ་དེ་ཐོབ་ངེས།',
    guiSkewTitle: 'ཌེསཀ་ཐོབ་ཀྱི་ཨེཔ་གསར་སྒྱུར་བྱེད།',
    guiSkewBody:
      'རྒྱབ་ངོས་གསར་སྒྱུར་བྱས་ཟིན་ཀྱང་། ཌེསཀ་ཐོབ་ཨེཔ་ཀྱི་ཐུམ་སྒྲིལ་འདི་མ་བསྒྱུར་བ་ཡིན། མཐུན་སྒྲིག་ཆེད་ OpenAmer ཌེསཀ་ཐོབ་ཨེཔ་（ཁྱེད་ཀྱི་ AppImage / .deb / .rpm）གསར་སྒྱུར་བྱེད་དམ་བསྐྱར་སྒྲིག་བྱེད་རོགས།',
    copy: 'འདྲ་བཤུས།',
    copied: 'འདྲ་བཤུས་བྱས་ཟིན།',
    done: 'བྱས་ཟིན།',
    applyingBody:
      'OpenAmer གསར་སྒྱུར་ཆས་ཀྱིས་རང་གི་སྒེའུ་ཁུང་ནང་བཟུང་སྟེ་ལེགས་གྲུབ་སྐབས་ OpenAmer རང་བཞིན་གྱིས་བསྐྱར་ཕྱེ་ངེས། གསར་སྒྱུར་བྱེད་བཞིན་པའི་སྐབས་སུ་ཁྱེད་རང་གིས་ OpenAmer བསྐྱར་མ་ཕྱེ་རོགས།',
    applyingBodyBackend:
      'རྒྱང་རིང་རྒྱབ་ངོས་ཀྱིས་གསར་སྒྱུར་འདི་ལག་བསྟར་བྱེད་བཞིན་ཡོད་པས་བསྐྱར་འཚུགས་ངེས། དེ་ལོག་ཡོང་བའི་ཚེ་ OpenAmer རང་བཞིན་གྱིས་བསྐྱར་མཐུད་ངེས།',
    applyingClose: 'གསར་སྒྱུར་རྒྱུག་བཞིན་པའི་སྐབས་སྒེའུ་ཁུང་འདི་བརྒྱབ་ངེས། དེ་ནས་ OpenAmer རང་ཉིད་ནས་བསྐྱར་ཕྱེ་ངེས།',
    errorTitle: 'གསར་སྒྱུར་མ་ཚར།',
    errorBody: 'སེམས་ཁྲལ་མེད། — གང་ཡང་མ་ཤོར། ད་ཁྱེད་ཀྱིས་བསྐྱར་ཚོད་ལྟ་བྱེད་ཆོག',
    notNow: 'ད་ལྟ་མིན།',
    applyStatus: {
      preparing: 'རྒྱབ་ངོས་གསར་སྒྱུར་བྱེད་བཞིན་…',
      pulling: 'རྒྱབ་ངོས་གསར་སྒྱུར་བཞིན་…',
      restarting: 'གསར་སྒྱུར་འཚུགས་ཆེད་རྒྱབ་ངོས་བསྐྱར་འཚུགས་བྱེད་བཞིན་…',
      notAvailable: 'རྒྱབ་ངོས་འདིའི་ཆེད་གསར་སྒྱུར་མི་ཐོབ།',
      failed: 'རྒྱབ་ངོས་ཀྱི་གསར་སྒྱུར་ཕམ་ཉེས་བྱུང་།',
      noReturn:
        'རྒྱབ་ཕྱོགས་སེ་ཝར་དྲ་ལམ་དུ་ལོག་མ་ཐུབ། གསར་བཅོས་དེ་མ་ཚང་བ་ཡིན་སྲིད། — རྒྱབ་ཕྱོགས་སེ་ཝར་གྱི་ཧོས་ཊི་ལ་ཞིབ་བཤེར་བྱེད་རོགས།'
    },
    appErrors: {
      updateLocked:
        'གསར་བཅོས་མཚམས་བཅད། OpenAmer ཝིན་ཌོ་གཞན་ནམ་ openamer འཁོར་བཞིན་པའི་ཊར་མི་ནཱལ་གྱིས་འདི་གི་གཞུག་སྒྲིག་ཁ་ཕྱེ་བཞག་ཡོད། དེ་བརྒྱབ་ནས་ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད་རོགས།',
      updateFailed: 'གསར་བཅོས་མ་ཚང་བ། སེམས་ཁྲལ་མེད། གང་ཡང་བོར་མེད། ད་ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད་ཆོག'
    },
    moreChanges: count => `འགྱུར་བ་གཞན་ + ${count}${count === 1 ? '' : 's'} ཚུད་ཡོད།`
  },
  install: {
    stageStates: {
      pending: 'སྒུག་བཞིན་པ',
      running: 'གཞུག་སྒྲིག་བྱེད་བཞིན་པ',
      succeeded: 'བྱས་ཟིན',
      skipped: 'མཆོངས་ཟིན',
      failed: 'ཕམ་ཟིན'
    },
    oneTimeTitle: 'OpenAmer ལ་ཐེངས་གཅིག་གི་གཞུག་སྒྲིག་དགོས།',
    installCommand: 'གཞུག་སྒྲིག་བརྡ་བཀོད',
    copyCommand: 'བརྡ་བཀོད་འདྲ་བཤུས།',
    viewDocs: 'གཞུག་སྒྲིག་ཡིག་ཆ་ལྟ་བ།',
    installTo: 'གཞུག་སྒྲིག་བྱ་ཡུལ།',
    retryAfterRun: 'ངས་དེ་བཏང་ཟིན། -- ཡང་བསྐྱར་ཚོད་ལྟ།',
    setupChoiceTitle: 'OpenAmer ཌེསྐ་ཊོཔ་སྒྲིག་སྟངས་བཟོ་བ།',
    setupChoiceDesc:
      'ཉེ་ལག་དེ་ཁྱེད་ཀྱིས་གཉེར་བཞིན་པའི་ OpenAmer འགྲུལ་སྒོར་འབྲེལ་དུ་འཇུག་རྒྱུ། ཡང་ན་གློག་ཀླད་འདིར་ OpenAmer ས་གནས་སུ་གཞུག་སྒྲིག་བྱ་རྒྱུ།',
    connectExistingTitle: 'ཡོད་ཟིན་པའི་ OpenAmer ལ་འབྲེལ་བ།',
    connectExistingShort: 'ཡོད་ཟིན་པ་འབྲེལ་བ།',
    connectExistingDesc:
      'ཐག་རིང་རྒྱབ་ཕྱོགས་སེ་ཝར་ལ་སྡོད་ཚན་ཊོ་ཀེན་ནམ་དྲ་བཤེར་ནང་འཛུལ་སྤྱད་དེ་བེད་སྤྱོད་བྱེད་རྒྱུ། ས་གནས་སུ་གཞུག་སྒྲིག་འགོ་མི་འཛུགས།',
    installLocalTitle: 'OpenAmer ས་གནས་སུ་གཞུག་སྒྲིག་བྱེད་པ།',
    installLocalDesc:
      'OpenAmer ཕབ་ལེན་བྱས་ནས་དེའི་ Python ཁོར་ཡུག་བཟོ་ཞིང་། གློག་ཁྲི་འདིའི་སྟེང་ backend རྒྱུག་པར་བྱེད།',
    localStartUnavailable: 'ས་གནས་ནང་འཇུག་འགོ་འཛུགས་མ་ཐུབ། OpenAmer Desktop བསྐྱར་འགོ་བཙུགས་ནས་ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད།',
    remoteSetupTitle: 'ཡོད་པའི OpenAmer ལ་མཐུད།',
    remoteSetupDesc:
      'ཁྱེད་ཀྱི་འཛུལ་སྒོའི URL འཇུག། OpenAmer Desktop ཀྱིས token དགོས་པའམ browser ནང་འཛུལ་དགོས་མིན་ངོས་འཛིན་བྱེད།',
    remoteUrlTitle: 'འཛུལ་སྒོའི URL',
    remoteUrlDesc: 'OpenAmer འཛུལ་སྒོའི base URL བེད་སྤྱོད་བྱེད། རྒྱང་ནས་ཡིན་ན https:// ཚུད་དུ་བཙུགས།',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'འཛུལ་སྒོའི་ངོས་འཛིན་ལ་དཔྱད་བཞིན...',
    probeError: 'OpenAmer འཛུལ་སྒོ་དེར་མ་སླེབས།',
    identityProvider: 'ཁྱེད་ཀྱི་ངོས་འཛིན་སྤྲོད་མཁན',
    authTitle: 'ངོས་འཛིན།',
    authSignedIn: 'browser ནང་འཛུལ་ཚར།',
    connected: 'མཐུད་ཟིན།',
    signIn: 'ནང་འཛུལ།',
    enterUrlFirst: 'སྔོན་ལ་འཛུལ་སྒོའི URL འཇུག།',
    signInIncomplete: 'ངོས་འཛིན་མ་ཚར་གོང་ནང་འཛུལ་སྒེའུ་ཁུང་བརྒྱབ་སོང་།',
    tokenTitle: 'ཐེངས་མཐུད token',
    tokenDesc: 'རྒྱང་གི་འཛུལ་སྒོའི .env ཡིག་ཆ་ནས་ཐེངས་མཐུད token སྦྱར།',
    pasteSessionToken: 'ཐེངས་མཐུད token སྦྱར།',
    incompleteSignInTest: 'OAuth གིས་ཚོད་འཛིན་བྱས་པའི་འཛུལ་སྒོ་འདི་ཚོད་ལྟ་མ་བྱས་གོང་ནང་འཛུལ་བྱེད།',
    incompleteTokenTest: 'འཛུལ་སྒོ་འདི་ཚོད་ལྟ་མ་བྱས་གོང་ཚོགས་ཐོན་རྟགས་བྱང་འཇུག་རོགས།',
    testConnection: 'མཐུད་སྦྲེལ་ཚོད་ལྟ',
    applyRemote: 'སྤྱོད་ནས་བསྐྱར་མཐུད',
    backToSetup: 'རྒྱབ',
    failedTitle: 'སྒྲིག་འཇུག་ཕམ་ཉེས',
    settingUpTitle: 'OpenAmer Agent སྒྲིག་བཞིན',
    finishingTitle: 'མཇུག་སྒྲིག',
    failedDesc:
      'སྒྲིག་འཇུག་གི་རིམ་པ་གཅིག་ཕམ་ཉེས་བྱུང་། Windows ལ་ OpenAmer CLI ཡང་ན་ desktop ངོ་བོ་གཞན་པ་ཞིག་འཁོར་བཞིན་ཡོད་ན་འདི་བྱུང་སྲིད། འཁོར་བཞིན་པའི་ OpenAmer ངོ་བོ་གང་ཡིན་མཚམས་འཇོག་རོགས། དེ་ནས་བསྐྱར་ཚོད་ལྟ་བྱེད་རོགས། འོག་གི་ཁ་གསལ་དང་ཡང་ན་ desktop དྲན་ཐོའི་ནང་ཡིག་ཐོ་ཆ་ཚང་ལ་གཟིགས་རོགས།',
    activeDesc:
      'འདི་ནི་ཐེངས་གཅིག་གི་སྒྲིག་འཇུག་ཡིན། OpenAmer སྒྲིག་འཇུག་པས་རྟེན་རྫས་ཚོ་ཕབ་ལེན་བྱེད་ཅིང་ཁྱེད་ཀྱི་འཕྲུལ་ཆས་སྒྲིག་བཞིན་ཡོད། རྗེས་མའི་འགོ་འཛུགས་ཀྱིས་རིམ་པ་འདི་མཆོང་བྱེད་ངེས།',
    fetchingManifest: 'སྒྲིག་འཇུག་མཚོན་ཡིག་ལེན་བཞིན...',
    error: 'ནོར་འཁྲུལ',
    hideOutput: 'སྒྲིག་འཇུག་པའི་ཐོན་འབྲས་སྦས',
    showOutput: 'སྒྲིག་འཇུག་པའི་ཐོན་འབྲས་བསྟན',
    noOutput: 'ད་དུང་ཐོན་འབྲས་མེད།',
    cancelling: 'ཆ་མེད་བཏང་བཞིན...',
    cancelInstall: 'སྒྲིག་འཇུག་ཆ་མེད་བཏང',
    transcriptSaved: 'ཡིག་ཐོ་ཆ་ཚང་ཉར་ས་',
    copiedOutput: 'བཤུས་ཟིན།',
    copyOutput: 'ཐོན་འབྲས་བཤུས',
    reloadRetry: 'བསྐྱར་མངོན་ནས་བསྐྱར་ཚོད་ལྟ',
    unsupportedDesc: platform =>
      `${platform} ཐོག་ཐོག་མར་འགོ་འཛུགས་སྐབས་རང་འགུལ་སྒྲིག་འཇུག་ད་དུང་མི་ཐུབ། བཀའ་ལམ་མཐའ་སྣེ་ཁ་ཕྱེ་ནས་གཤམ་གྱི་བཀའ་བརྡ་ལག་བསྟར་བྱོས། དེ་ནས་ཉེར་སྤྱོད་འདི་བསྐྱར་དུ་འགོ་འཛུགས་བྱོས། རྗེས་ཀྱི་འགོ་འཛུགས་སྐབས་གོ་རིམ་འདི་མི་དགོས།`,
    authNeedsOauth: provider => `འཛུལ་སྒོ་འདི་ཚོད་ལྟ་མ་བྱས་གོང་ ${provider} བརྒྱུད་ནས་ནང་འཛུལ་བྱོས།`,
    signInWith: provider => `${provider} བརྒྱུད་ནས་ནང་འཛུལ་བྱོས།`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ལ་མཐུད་ཟིན།`,
    progress: (completed, total) => `${completed} ལས་ ${total} གོ་རིམ་ཚར་`,
    currentStage: stage => ` -- ད་ལྟ། ${stage}`,
    lines: count => `ཕྲེང་ ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent དང་མཉམ་དུ་ཁྱེད་ལ་སྒྲིག་བཀོད་བྱེད།',
    headerDesc: 'གླེང་མོལ་འགོ་འཛུགས་པར་དཔེ་དབྱིབས་སྤྲོད་མཁན་ཞིག་མཐུད། འདེམས་ཐོ་མང་ཆེ་བར་མཐེབ་གཅིག་ལས་མི་དགོས།',
    preparingInstall: 'OpenAmer གི་སྒྲིག་འཇུག་མཇུག་སྒྲིལ་བཞིན་པ། ཐོག་མར་བཏང་བའི་ཚེ་སྤྱིར་བཏང་སྐར་མ་གཅིག་ལས་མི་དགོས།',
    starting: 'OpenAmer འགོ་འཛུགས་བཞིན་པ…',
    lookingUpProviders: 'སྤྲོད་མཁན་འཚོལ་བཞིན་པ...',
    collapse: 'བསྡུ་བ།',
    otherProviders: 'སྤྲོད་མཁན་གཞན།',
    haveApiKey: 'ང་ལ་ API ལྡེ་མིག་ཡོད།',
    chooseLater: 'ཕྱིས་སུ་སྤྲོད་མཁན་ཞིག་འདེམས་རྒྱུ།',
    recommended: 'གྲོས་སྟོན་བྱས་པ།',
    connected: 'མཐུད་ཟིན།',
    featuredPitch: 'མངགས་ཐོ་གཅིག མཐའ་མཚམས་དཔེ་དབྱིབས་ 300+ — OpenAmer བཏང་བའི་གྲོས་སྟོན་ཐབས་ལམ།',
    fireworksPitch: 'ཐད་ཀར་དཔེ་དབྱིབས་ API — Fireworks ཡིས་བཀོད་སྒྲིག་བྱས་པའི་མཐའ་མཚམས་དཔེ་དབྱིབས།',
    openRouterPitch: 'ལྡེ་མིག་གཅིག དཔེ་དབྱིབས་བརྒྱ་ཕྲག་ — བརྟན་པོའི་སྔོན་སྒྲིག',
    apiKeyOptions: {
      fireworks: {
        short: 'ཐད་ཀར་དཔེ་དབྱིབས་ API',
        description: 'Fireworks AI ཡིས་བཀོད་སྒྲིག་བྱས་པའི་དཔེ་དབྱིབས་ལ་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      openrouter: {
        short: 'ལྡེ་མིག་གཅིག དཔེ་དབྱིབས་མང་པོ།',
        description: 'ལྡེ་མིག་གཅིག་གི་རྒྱབ་ཏུ་དཔེ་དབྱིབས་བརྒྱ་ཕྲག་བཀོད་སྒྲིག་བྱེད། སྒྲིག་འཇུག་གསར་པར་སྔོན་སྒྲིག་བཟང་པོ།'
      },
      openai: {
        short: 'GPT རིགས་ཀྱི་དཔེ་དབྱིབས།',
        description: 'OpenAI དཔེ་དབྱིབས་ལ་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      gemini: {
        short: 'Gemini དཔེ་རྣམ་ཚོ།',
        description: 'Google Gemini དཔེ་རྣམ་ཚོར་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      xai: {
        short: 'Grok དཔེ་རྣམ་ཚོ།',
        description: 'xAI Grok དཔེ་རྣམ་ཚོར་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      local: {
        short: 'རང་གཉེར།',
        description:
          'OpenAmer ཁྱེད་ཀྱི་ས་གནས་ཀྱི་ཡང་ན་རང་གཉེར་གྱི་ OpenAI དང་མཐུན་པའི་མཐའ་སྣེ་ (vLLM, llama.cpp, Ollama, ལ་སོགས་པ) ལ་ཁ་ཕྱོགས་སུ་བཀོད།'
      }
    },
    backToSignIn: 'ནང་འཛུལ་ལ་ཕྱིར་ལོག',
    getKey: 'ལྡེ་མིག་ཞིག་ལེན།',
    replaceCurrent: 'ད་ལྟའི་རིན་ཐང་བརྗེ།',
    pasteApiKey: 'API ལྡེ་མིག་སྦྱར།',
    localApiKeyPlaceholder: 'API ལྡེ་མིག (འདེམས་ཆོག — ཁྱེད་ཀྱི་མཐའ་སྣེར་དགོས་ན་ཁོ་ན)',
    couldNotSave: 'ལག་ཁྱེར་ཉར་ཚགས་བྱེད་མ་ཐུབ།',
    connecting: 'སྦྲེལ་བཞིན་པ།',
    update: 'དུས་མཐུན་བཟོ།',
    flowSubtitles: {
      pkce: 'ཁྱེད་ཀྱི་དྲ་བརྟོལ་ཆས་ཁ་ཕྱེ་ནས་ནང་འཛུལ་བྱེད་པ་དང་། དེ་ནས་འདིར་མུ་མཐུད།',
      device_code: 'ཁྱེད་ཀྱི་དྲ་བརྟོལ་ཆས་ནང་བདེན་སྒྲིག་ཤོག་ངོས་ཤིག་ཁ་ཕྱེ། — OpenAmer རང་བཞིན་གྱིས་སྦྲེལ།',
      external: 'ཁྱེད་ཀྱི་ཊར་མི་ནཱལ་ནང་ཐེངས་གཅིག་ནང་འཛུལ་བྱེད་པ་དང་། དེ་ནས་ཁ་བརྡར་ཕྱིར་ལོག'
    },
    signInFailed: 'ནང་འཛུལ་མ་ཐུབ། ཐེངས་གཞན་ཞིག་ཚོད་ལྟ།',
    pickDifferentProvider: 'སྤྲོད་མཁན་གཞན་ཞིག་འདེམས།',
    authorizeThere: 'དེ་རུ OpenAmer ལ་ཆོག་མཆན་སྤྲོད།',
    copyAuthCode: 'དབང་སྤྲོད་ཨང་རྟགས་འདྲ་བཤུས་བྱས་ནས་འོག་ཏུ་སྦྱར་རོགས།',
    pasteAuthCode: 'དབང་སྤྲོད་ཨང་རྟགས་སྦྱར།',
    reopenAuthPage: 'དབང་སྤྲོད་ཤོག་ངོས་བསྐྱར་ཕྱེ།',
    reopenSignInPage: 'ནང་འཛུལ་ཤོག་ངོས་བསྐྱར་ཕྱེ།',
    waitingAuthorize: 'ཁྱེད་ཀྱིས་དབང་སྤྲོད་བྱེད་པར་སྒུག་བཞིན་པ...',
    signedIn: 'ང་ནང་འཛུལ་བྱས་ཟིན།',
    reopenVerification: 'ར་སྤྲོད་ཤོག་ངོས་བསྐྱར་ཕྱེ།',
    copy: 'འདྲ་བཤུས།',
    defaultModel: 'སྔོན་འགྲོའི་དཔེ་དབྱིབས།',
    freeTier: 'རིན་མེད་རིམ།',
    pro: 'ཆེད་ལས།',
    free: 'རིན་མེད།',
    change: 'བསྒྱུར།',
    startChatting: 'འགོ་འཛུགས།',
    startingSignIn: provider => `${provider} ལ་ནང་འཛུལ་འགོ་འཛུགས་བཞིན་ཡོད།...`,
    verifyingCode: provider => `${provider} བརྒྱུད་ནས་ཁྱེད་ཀྱི་ཨང་རྟགས་ར་སྤྲོད་བྱེད་བཞིན་ཡོད།...`,
    connectedProvider: provider => `${provider} སྦྲེལ་ཟིན།`,
    connectedPicking: provider => `${provider} སྦྲེལ་ཟིན། སོར་བཞག་དཔེ་གཞི་འདེམས་བཞིན་ཡོད།...`,
    signInWith: provider => `${provider} བརྒྱུད་ནས་ནང་འཛུལ་བྱེད།`,
    openedBrowser: provider => `ཁྱེད་ཀྱི་དྲ་བཤེར་ནང་ ${provider} ཁ་ཕྱེས་ཟིན།`,
    autoBrowser: provider =>
      `ཁྱེད་ཀྱི་དྲ་བཤེར་ནང་ ${provider} ཁ་ཕྱེས་ཟིན། དེར་ OpenAmer ལ་དབང་ཆ་སྤྲད་ན་རང་འགུལ་གྱིས་སྦྲེལ་འགྲོ། འདྲ་བཤུས་དང་སྦྱར་བ་བྱེད་མི་དགོས།`,
    externalPending: provider =>
      `${provider} རང་གི་བཀའ་བརྡའི་འབྲེལ་ངོས་བརྒྱུད་ནས་ནང་འཛུལ་བྱེད། མཐའ་སྣེའི་ནང་བཀའ་བརྡ་འདི་ལག་བསྟར་བྱས་རྗེས། ཕྱིར་ལོག་ནས་ «ནང་འཛུལ་བྱས་ཟིན།» འདེམས་རོགས།`,
    deviceCodeOpened: provider => `ཁྱེད་ཀྱི་དྲ་བཤེར་ནང་ ${provider} ཁ་ཕྱེས་ཟིན། དེར་ཨང་རྟགས་འདི་འཇུག་རོགས།`,
    price: (input, output) => `ཚིག་རྟགས་ས་ཡ་རེར་ནང་འཇུག་ ${input} / ཕྱིར་འདོན་ ${output}`,
    docs: provider => `${provider} ཡི་ཡིག་ཆ།`
  },
  modelPicker: {
    title: 'དཔེ་དབྱིབས་བརྗེ།',
    current: 'ད་ལྟའི:',
    unknown: '(མ་ཤེས།)',
    search: 'སྤྲོད་མཁན་དང་དཔེ་དབྱིབས་ཚགས་སྲི...',
    noModels: 'དཔེ་དབྱིབས་མ་རྙེད།',
    addProvider: 'སྤྲོད་མཁན་སྣོན།',
    loadFailed: 'དཔེ་མེད་ལྷུང་མི་ཐུབ།',
    noAuthenticatedProviders: 'དཔལ་འཇུག་བྱས་པའི་ཕྱི་སྤྱོད་མེད།',
    pro: 'རིན་ཆེན།',
    proNeedsSubscription: 'རིན་ཆེན་དཔེ་མེད་ལ་རིན་བཀོལ་བའི་ OpenAmer ཐོག་འདེབས་དགོས་ངག་རེད།',
    free: 'རིན་མེད།',
    freeTier: 'རིན་མེད་ཚད་རིམ།',
    priceTitle: 'བསླར་འབུར་སྟེ་བ་ཆུ་སྟེགས་རིན་གོང།',
    wasPrice: 'ཡིན་ན'
  },
  shell: {
    modelOptions: {
      noOptions: 'དཔེ་དབྱིབས་འདིར་འདེམས་སྒྲིག་མེད།',
      options: 'འདེམས་སྒྲིག',
      thinking: 'བསམ་བློ',
      fast: 'མགྱོགས་པོ',
      effort: 'འབད་ཚད',
      minimal: 'ཉུང་ཤོས',
      low: 'དམའ་བ',
      medium: 'འབྲིང་བ',
      high: 'མཐོ་བ',
      xhigh: 'ཁྱད་པར་མཐོ་བ',
      max: 'མཐོ་ཤོས',
      ultra: 'ཧ་ཅང་མཐོ་བ',
      updateFailed: 'དཔེ་དབྱིབས་ཀྱི་འདེམས་སྒྲིག་གསར་སྒྱུར་བྱས་མ་ཐུབ།',
      fastFailed: 'མགྱོགས་མོའི་ཐབས་ལམ་གསར་སྒྱུར་བྱས་མ་ཐུབ།'
    },
    gatewayMenu: {
      gateway: 'ལམ་སྒོ',
      connected: 'སྦྲེལ་ཡོད',
      connecting: 'སྦྲེལ་བཞིན',
      offline: 'དྲ་མེད',
      inferenceReady: 'རྟོག་འབྲས་གྲུབ་ཡོད',
      inferenceNotReady: 'རྟོག་འབྲས་གྲུབ་མེད',
      checkingInference: 'བསམ་འཕྲོ་ཞིབ་བཤེར་བྱེད་བཞིན་པ',
      disconnected: 'མཐུད་མེད།',
      openSystem: 'རྒྱུད་ཁོངས་པེ་ནཱལ་ཁ་ཕྱེ།',
      recentActivity: 'ཉེ་བའི་བྱ་གཞག',
      viewAllLogs: 'དྲན་ཐོ་ཚང་མ་ལྟ། →',
      messagingPlatforms: 'འཕྲིན་ཐུང་སྟེགས་བུ',
      connection: label => `སྦྲེལ་མཐུད། ${label}`
    },
    windowControls: 'སྒྲོམ་བསྟོན་བཅོས་མཉེ།',
    paneControls: 'ཆེ་སྐྱེད་བསྟོན་བཅོས་མཉེ།',
    appControls: 'ལས་ཀ་བསྟོན་བཅོས་མཉེ།',
    modelMenu: {
      search: 'དཔེ་མེད་བསྡུར།',
      noModels: 'དཔེ་མེད་མ་རྙཱགས།',
      editModels: 'དཔེ་མེད་ཞིབ་བཟོ…',
      refreshModels: 'དཔེ་མེད་གསར་བསྡུར།',
      fast: 'མྱུར་བ།'
    },
    approvalMode: {
      title: 'ཆོག་མཆན་ཐབས་ལམ',
      manual: 'ལག་ཐོག',
      manualDescription: 'ཆོག་མཆན་དགོས་པའི་བྱ་འགུལ་སྔོན་ལ་དྲིས།',
      smart: 'རིག་ཅན',
      smartDescription: 'བྱ་འགུལ་རང་བཞིན་གྱིས་ཞིབ་བཤེར་བྱས་ཏེ་དགོས་སྐབས་དྲིས།',
      off: 'མེད',
      offDescription: 'ཆོག་མཆན་གྱི་དྲི་བ་མེད་པར་རྒྱུགས།',
      ariaLabel: mode => `ཆོག་མཆན་ཐབས་ཚུལ། ${mode}`
    },
    statusbar: {
      unknown: 'མི་ཤེས',
      restart: 'བསྐྱར་འགོ་འཛུགས',
      update: 'གསར་བཅོས',
      updateInProgress: 'གསར་བཅོས་བྱེད་བཞིན་པ',
      closeCommandCenter: 'བཀའ་བཅོལ་ལྟེ་གནས་ཁ་རྒྱག',
      openCommandCenter: 'བཀའ་བཅོལ་ལྟེ་གནས་ཁ་ཕྱེ།',
      showTerminal: 'ཊར་མི་ནཱལ་སྟོན',
      hideTerminal: 'ཊར་མི་ནལ་སྦས།',
      gateway: 'འཛུལ་སྒོ།',
      gatewayReady: 'གྲ་སྒྲིག',
      gatewayNeedsSetup: 'སྒྲིག་འགོད་དགོས།',
      gatewayChecking: 'ཞིབ་བཤེར་བྱེད་བཞིན།',
      gatewayConnecting: 'སྦྲེལ་བཞིན།',
      gatewayOffline: 'དྲ་མེད།',
      gatewayRestarting: 'བསྐྱར་འགོ་བཙུགས་བཞིན…',
      gatewayTitle: 'OpenAmer རྟོག་འདོན་འཛུལ་སྒོའི་གནས་ཚུལ།',
      agents: 'འགན་འཛིན།',
      closeAgents: 'འགན་འཛིན་ཁ་རྒྱག',
      openAgents: 'འགན་འཛིན་ཁ་ཕྱེ',
      cron: 'ཀྲོན།',
      openCron: 'ཀྲོན་ལས་འགན་ཁ་ཕྱེ',
      webhooks: 'ཝེབ་ཧུཀ།',
      openWebhooks: 'ཝེབ་ཧུཀ་ཁ་ཕྱེ',
      starmap: 'དྲན་གསོའི་རིས་མཚོན།',
      openStarmap: 'དྲན་གསོའི་རིས་མཚོན་ཁ་ཕྱེ',
      turnRunning: 'འཁོར་བཞིན།',
      currentTurnElapsed: 'ད་ལྟའི་ཐེངས་ཀྱི་དུས་ཚོད་ཟིན།',
      openModelPicker: 'མོ་ཌེལ་འདེམས་ཆས་ཁ་ཕྱེ།',
      modelPinned: 'ཁྱེད་ཀྱིས་གཏན་འཁེལ་བྱས། གླེང་མོལ་གསར་པས་སྒྲིག་ཁོངས་ཀྱི་སྔོན་འཇགས་ཀྱི་ཚབ་ཏུ་འདི་བེད་སྤྱོད་བྱེད།',
      commitsBehind: (count, branch) =>
        `${count} སྤྲོད་འཇུག་${count === 1 ? '' : 's'} གིས་ ${branch} ལས་རྗེས་སུ་ལུས་ཡོད།`,
      desktopVersion: version => `OpenAmer མདུན་ངོས་པར་གཞི་ ${version}`,
      backendVersion: version => `རྒྱབ་ཕྱོགས་པར་གཞི་ ${version}`,
      clientLabel: version => `སྤྱོད་སྣེ་པར་གཞི་ ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `རྒྱང་སྦྲེལ། ${host}`,
      connectionCloud: host => `སྤྲིན་ཞབས། ${host}`,
      connectionCloudTooltip: host => `${host} ནས་ OpenAmer སྤྲིན་ཞབས་ལ་འབྲེལ་ཡོད། · དོ་དམ་བྱེད་པར་མནན།`,
      connectionSshTooltip: host => `SSH བརྒྱུད་ནས་ ${host} ལ་འབྲེལ་ཡོད། · དོ་དམ་བྱེད་པར་མནན།`,
      connectionRemoteTooltip: host => `རྒྱང་སྦྲེལ་རྒྱབ་ཕྱོགས་ ${host} ལ་འབྲེལ་ཡོད། · དོ་དམ་བྱེད་པར་མནན།`,
      backendLabel: version => `རྒྱབ་ཕྱོགས་པར་གཞི་ ${version}`,
      commit: sha => `འགྱུར་བ་ཐོ་འགོད་ ${sha}`,
      branch: branch => `ཡན་ལག་ ${branch}`,
      subagents: count => `${count} ལས་ཚབ་ཡན་ལག་${count === 1 ? '' : 's'}`,
      failed: count => `${count} ལམ་ལྷོངས་མ་བྱུང་།`,
      running: count => `${count} འཁོར་སྐྱོད་བཞིན།`,
      contextUsage: 'གནས་སྟངས་བཀོལ་སྤྱོད',
      contextUsagePanel: {
        categories: {
          conversation: 'གླེང་མོལ',
          mcp: 'MCP',
          memory: 'དྲན་པ',
          rules: 'རྩ་འཛུགས',
          skills: 'ལག་རྩལ',
          subagent_definitions: 'ཡན་ལག་ཟོལ་བའི་ངོས་འཛིན',
          system_prompt: 'མ་ལག་གི་བསྐུལ་སློང',
          tool_definitions: 'ལག་ཆའི་ངོས་བཤད།'
        },
        empty: 'གནས་ཚུལ་བརྡ་དོན་ད་དུང་མེད།',
        loading: 'ཞིབ་བཤེར་འཇུག་བཞིན།...',
        percentFull: percent => `${percent}% ཁེངས་པ།`,
        title: 'གནས་ཚུལ་བཀོལ་སྤྱོད།',
        tokenSummary: (used, max) => `${used} / ${max} ཚིག་རྟགས།`
      },
      openContextUsage: 'གནས་ཚུལ་བཀོལ་སྤྱོད་ཞིབ་བཤེར་ཁ་ཕྱེ།',
      session: 'ཐོག་མཐའ།',
      runtimeSessionElapsed: 'ཞིབ་བུ་ཐོག་མཐའ་བཞག་ཡོང་།',
      yoloOn:
        'YOLO གནས་འདུག — ཉེན་ཅན་བཀའ་ཡིག་རང་འགྲོས་ཞུགས་བཞིན་པ། ཐུགས་ནས་གོ་གཏོང་བྱེད། Shift+click གིས་སྤྱི་ཚོགས་སུ་འགྱུར་བར་བྱེད།',
      yoloOff:
        'YOLO གོ་གཏོང་བྱས་འདུག — ཐུགས་ནས་ཉེན་ཅན་བཀའ་ཡིག་རང་འགྲོས་ཞུགས་པར་བྱེད། Shift+click གིས་སྤྱི་ཚོགས་སུ་འགྱུར་བར་བྱེད།',
      modelNone: 'ཡོད་མེད།',
      noModel: 'མོ་དེལ་མེད།',
      switchModel: 'མོ་དེལ་བརྗེ་བ།',
      modelTitle: (provider, model) => `དཔེ་དབྱིབས་ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  modelVisibility: {
    title: 'དཔེ་མེད།',
    search: 'དཔེ་མེད་བསྡུར།',
    noAuthenticatedProviders: 'དཔལ་འཇུག་བྱས་པའི་ཕྱི་སྤྱོད་མེད།',
    addProvider: 'ཕྱི་སྤྱོད་བསྣན་པ…'
  },
  rightSidebar: {
    aria: 'གཡས་ཕྱོགས་ཟུར་ཕྲེང་།',
    panelsAria: 'གཡས་ཕྱོགས་ཟུར་ཕྲེང་གི་པེ་ནེལ།',
    files: 'ཡིག་ཆ་མ་ལག',
    terminal: 'ཊར་མི་ནལ།',
    noFolderSelected: 'ཕོལ་ཌར་འདེམས་མེད།',
    changeCwdTitle: 'ལས་ཀའི་དཀར་ཆག་བརྗེ།',
    remotePickerTitle: 'རྒྱང་རིང་ཕོལ་ཌར་འདེམས།',
    remotePickerDescription: 'མཐུད་པའི་རྒྱབ་སྣེའི་ཕོལ་ཌར་བཤེར།',
    remotePickerSelect: 'ཕོལ་ཌར་འདེམས།',
    openFolder: 'ཕོལ་ཌར་ཁ་ཕྱེ།',
    refreshTree: 'ཤིང་ཐོ་བསྐྱར་གསོ།',
    collapseAll: 'ཕོལ་ཌར་ཀུན་བསྡུ།',
    previewUnavailable: 'སྔོན་ལྟ་མེད།',
    noProjectTitle: 'ལས་འགུལ་མེད།',
    noProjectBody: 'ལས་འགུལ་ཁ་ཕྱེ་ནས་ཡིག་ཆ་བཤེར་ཞིང་བསྒྱུར་བཟོ་ལྟ་བྱེད།',
    noProjectOpen: 'ལས་འགུལ་ཁ་ཕྱེ་མེད།',
    noDiffs: 'ཁྱད་པར་མེད།',
    unreadableTitle: 'ཀློག་མི་ཐུབ།',
    emptyTitle: 'སྟོང་པ།',
    emptyBody: 'སྣོད་ཐོ་འདི་སྟོང་པ་རེད།',
    treeErrorTitle: 'ཤིང་སྡོང་ནོར་འཁྲུལ།',
    treeErrorBody: 'ཡིག་ཆའི་ཤིང་སྡོང་གིས་སྣོད་ཐོ་འདི་མངོན་སྟོན་བྱེད་སྐབས་ནོར་འཁྲུལ་བྱུང་།',
    tryAgain: 'ཡང་བསྐྱར་ཚོད་ལྟ།',
    loadingTree: 'ཡིག་ཆའི་ཤིང་སྡོང་མངོན་སྟོན་བྱེད་བཞིན།',
    loadingFiles: 'ཡིག་ཆ་མངོན་སྟོན་བྱེད་བཞིན།',
    terminalHide: 'ཊར་མི་ནཱལ་སྦས།',
    terminalsAria: 'ཊར་མི་ནཱལ་ཚོ།',
    terminalNew: 'ཊར་མི་ནཱལ་གསར་པ།',
    terminalCloseOthers: 'གཞན་དག་ཁ་རྒྱག',
    terminalCloseAll: 'ཚང་མ་ཁ་རྒྱག',
    addToChat: 'ཁ་བརྡར་བསྣོན།',
    folderTip: cwd => `${cwd} — ཡིག་སྣོད་བརྗེ་བར་མནན།`,
    couldNotPreview: path => `${path} སྔོན་ལྟ་བྱེད་མ་ཐུབ།`,
    unreadableBody: error => `ཡིག་སྣོད་འདི་ཀློག་མ་ཐུབ། (${error})`
  },
  preview: {
    tab: 'སྔོན་ལྟ།',
    closeOthers: 'གཞན་དག་ཁ་རྒྱག',
    closeToRight: 'གཡས་ཕྱོགས་ཀྱི་ཁ་རྒྱག',
    closeAll: 'ཚང་མ་ཁ་རྒྱག',
    closePane: 'སྔོན་ལྟའི་སྒྲོམ་ཁ་རྒྱག',
    loading: 'སྔོན་ལྟ་མངོན་སྟོན་བྱེད་བཞིན།',
    unavailable: 'སྔོན་ལྟ་མི་འཐོབ།',
    opening: 'འབྱེད་བཞིན་པ...',
    hide: 'གབ',
    openPreview: 'སྔོན་ལྟ་ཁ་ཕྱེ',
    openInBrowser: 'དྲ་བརྟོག་ཆས་ནང་ཁ་ཕྱེ',
    sourceLineTitle: 'འདེམས་པར་མནན · རྒྱ་སྐྱེད་པར་ shift-click · རྩོམ་སྒྲིག་སྒྲོམ་ལ་འཐེན',
    source: 'ཁུངས',
    renderedPreview: 'སྔོན་ལྟ',
    diff: 'ཁྱད་པར',
    unknownSize: 'ཚད་མི་ཤེས',
    binaryTitle: 'འདི་གཉིས་གནས་ཡིག་ཆ་དང་འདྲ',
    largeTitle: 'ཡིག་ཆ་འདི་ཆེན་པོ་ཡིན',
    previewAnyway: 'གང་ལྟར་སྔོན་ལྟ',
    truncated: 'དང་པོའི་ 512 KB སྟོན་བཞིན།',
    noInlineTitle: 'ནང་སྦྲེལ་སྔོན་ལྟ་མེད',
    edit: 'རྩོམ་སྒྲིག',
    editing: 'རྩོམ་སྒྲིག་བཞིན',
    unsavedChanges: 'མ་ཉར་བའི་བཟོ་བཅོས',
    diskChangedTitle: 'ཌིསྐ་ནང་ཡིག་ཆ་བཅོས་ཟིན',
    diskChangedBody:
      'ཁྱེད་ཀྱིས་འདི་ཁ་ཕྱེ་བ་ནས་ཡིག་ཆ་འདི་བཅོས་ཟིན། ཁྱེད་ཀྱི་ཐོན་རིམ་གྱིས་བརྗེ་བརྩི་བྱེད་དམ། ཡང་ན་ཁྱེད་ཀྱི་རྩོམ་སྒྲིག་དོར་ནས་བསྐྱར་འབྱེད་བྱེད?',
    overwrite: 'བསྐྱར་བྲིས',
    discardReload: 'དོར་ནས་བསྐྱར་འཇུག',
    console: {
      deselect: 'ཐོ་འགོད་མི་འདེམས',
      select: 'ཐོ་འགོད་འདེམས',
      copyFailed: 'ཀོན་སོལ་འབྲས་བུ་འདྲ་བཤུས་མ་ཐུབ',
      copyEntry: 'ཐོ་འགོད་འདི་འདྲ་བཤུས',
      sendEntry: 'ཐོ་འགོད་འདི་ཁ་བརྗོད་ལ་གཏོང',
      resize: 'སྔོན་ལྟ་ཀོན་སོལ་ཆེ་ཆུང་བསྒྱུར',
      title: 'སྔོན་ལྟ་ཀོན་སོལ',
      sendToChat: 'ཁ་བརྗོད་ལ་གཏོང',
      copySelected: 'འདེམས་ཟིན་སྦྱར་སྒྲོམ་ལ་འདྲ་བཤུས',
      copyAll: 'ཚང་མ་སྦྱར་སྒྲོམ་ལ་འདྲ་བཤུས',
      copy: 'འདྲ་བཤུས',
      clear: 'གསལ',
      empty: 'ད་དུང་ཀོན་སོལ་བརྡ་འཕྲིན་མེད',
      promptHeader: 'སྔོན་ལྟ་ཀོན་སོལ:',
      sentTitle: 'ཁ་བརྗོད་ལ་གཏོང་ཟིན',
      messages: count => `ཚོད་འཛིན་སྟེགས་བུའི་འཕྲིན་ཡིག་ ${count}`,
      selected: count => `${count} བདམས་ཟིན།`,
      sentMessage: count => `འཕྲིན་ཡིག་རྩོམ་སར་ཟིན་ཐོ་ ${count}${count === 1 ? 'y' : 'ies'} བསྣན་ཟིན།`
    },
    web: {
      appFailedToBoot: 'སྔོན་ལྟ་ཨེཔ་འགོ་འཛུགས་མ་ཐུབ',
      serverNotFound: 'སར་བར་མ་རྙེད',
      failedToLoad: 'སྔོན་ལྟ་འཇུག་མ་ཐུབ',
      tryAgain: 'ཡང་བསྐྱར་ཚོད་ལྟ།',
      restarting: 'OpenAmer བསྐྱར་དུ་འགོ་བཙུགས་བཞིན་ཡོད...',
      askRestart: 'OpenAmer ལ་སར་བར་བསྐྱར་དུ་འགོ་འཛུགས་རོགས་ཞུ།',
      restartingTitle: 'སྔོན་ལྟའི་སར་བར་བསྐྱར་དུ་འགོ་འཛུགས་བཞིན།',
      restartingMessage: 'OpenAmer རྒྱབ་ལྗོངས་སུ་ལས་ཀ་བྱེད་བཞིན་ཡོད། ཡར་རྒྱས་ལ་སྔོན་ལྟའི་ཀོན་སོལ་ལ་བལྟོས།',
      restartFailed: 'སར་བར་བསྐྱར་དུ་འགོ་འཛུགས་ཕམ་ཉེས་བྱུང་།',
      hideConsole: 'སྔོན་ལྟའི་ཀོན་སོལ་སྦས།',
      showConsole: 'སྔོན་ལྟའི་ཀོན་སོལ་བསྟན།',
      hideDevTools: 'སྔོན་ལྟའི་DevTools སྦས།',
      openDevTools: 'སྔོན་ལྟའི་DevTools ཁ་ཕྱེ།',
      unknownError: 'མི་ཤེས་པའི་ནོར་འཁྲུལ།',
      restartedTitle: 'སྔོན་ལྟའི་སར་བར་བསྐྱར་དུ་འགོ་བཙུགས་ཟིན།',
      reloadingNow: 'ད་ལྟ་སྔོན་ལྟ་བསྐྱར་དུ་མངོན་གསལ་བྱེད་བཞིན།',
      restartFailedTitle: 'སྔོན་ལྟ་བསྐྱར་དུ་འགོ་འཛུགས་ཕམ་ཉེས་བྱུང་།',
      restartFailedMessage: 'OpenAmer སར་བར་བསྐྱར་དུ་འགོ་འཛུགས་མ་ཐུབ།',
      stillWorking:
        'OpenAmer ད་དུང་ལས་ཀ་བྱེད་བཞིན་ཡོད། འོན་ཀྱང་བསྐྱར་དུ་འགོ་འཛུགས་པའི་གྲུབ་འབྲས་ད་བར་མ་སླེབས། སར་བར་གྱི་བཀའ་བཅོལ་མདུན་ལྗོངས་སུ་འགྲོ་བཞིན་ཡོད་སྲིད།',
      workspaceReloading: 'ལས་ཁུངས་བརྗེས་སོང་། སྔོན་ལྟ་བསྐྱར་དུ་མངོན་གསལ་བྱེད་བཞིན།',
      moduleMimeDescription:
        'མོ་ཌུལ་ཡིག་སྒྲོམ་རྣམས་MIME རིགས་ཁྱད་ཚུལ་ནོར་བས་མཁོ་སྤྲོད་བྱེད་བཞིན་ཡོད། འདིས་སྤྱིར་བཏང་ Vite/React ཡིག་སྒྲོམ་ལ་རྒྱུན་འཁྱོངས་ཡིག་ཆའི་སར་བར་གྱིས་མཁོ་སྤྲོད་བྱེད་པ་དང་། ལས་འཕྲོའི་འཕེལ་རྒྱས་སར་བར་མིན་པ་སྟོན་པ་ཡིན།',
      unreachableDescription: 'སྔོན་ལྟའི་ཤོག་ངོས་ལ་འབྲེལ་མ་ཐུབ།',
      fallbackTitle: 'སྔོན་ལྟ།',
      lookingRestart: taskId => `OpenAmer གྱིས་བསྐྱར་འགོ་འཛུགས་རྒྱུའི་སྔོན་ལྟའི་ཞབས་ཞུ་ཆས་འཚོལ་བཞིན་ཡོད། (${taskId})`,
      startRestartFailed: message => `ཞབས་ཞུ་ཆས་བསྐྱར་འགོ་འཛུགས་མ་ཐུབ། ${message}`,
      finishedRestarting: message =>
        `OpenAmer གྱིས་སྔོན་ལྟའི་ཞབས་ཞུ་ཆས་བསྐྱར་འགོ་བཙུགས་ཟིན།${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ཞབས་ཞུ་ཆས་བསྐྱར་འགོ་འཛུགས་མ་ཐུབ།: ${message}`,
      fileChanged: url => `ཡིག་ཆ་བསྒྱུར་འདུག སྔོན་ལྟ་བསྐྱར་འཇུག་བྱེད་བཞིན་པ།: ${url}`,
      filesChanged: (count, url) => `ཡིག་ཆའི་འགྱུར་བ་ ${count} འདུག སྔོན་ལྟ་བསྐྱར་འཇུག་བྱེད་བཞིན།: ${url}`,
      watchFailed: message => `སྔོན་ལྟའི་ཡིག་ཆ་ལ་ལྟ་ཞིབ་བྱེད་མ་ཐུབ། ${message}`,
      loadFailedConsole: (code, message) => `འཇུག་འདྲེན་མ་ཐུབ་${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} ཁ་ཕྱེ།`
    },
    closeTab: label => `${label} ཁ་རྒྱོབ།`,
    linkHint: '⌘/Ctrl-ཐུགས་ནས་སྔོན་ལྟ་སྙན་ཤོག་ལ།',
    binaryBody: label => `${label} སྔོན་ལྟ་བྱས་ན་ཀློག་མི་ཐུབ་པའི་ཡི་གེ་འཆར་སྲིད།`,
    largeBody: (label, size) => `${label} ནི་ ${size} ཡིན། OpenAmer གྱིས་ཐོག་མའི་ཀི་ལོ་བཱ་ཡིཊ་ ༥༡༢ ཁོ་ན་སྟོན་ངེས།`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ད་དུང་ཡང་སྐབས་དོན་གྱི་ཆ་འཕྲིན་དུ་ཟུར་སྦྱོར་བྱེད་ཆོག`,
    saveFailed: message => `ཉར་མ་ཐུབ། ${message}`
  },
  zones: {
    showHeader: 'མགོ་ཐོ་སྟོན',
    hideHeader: 'མགོ་ཐོ་སྦས',
    minimize: 'ཆུང་དུ་བཟོ',
    restore: 'སླར་གསོ',
    closeRunningTitle: 'ལག་བསྟར་བཞིན་པའི་ཊེབ་བརྒྱབ་དགོས་སམ?',
    closeRunningBody:
      'ཁ་བརྗོད་འདི་ད་དུང་ལག་བསྟར་བཞིན་ཡོད (ཡང་ན་ཁྱེད་ཀྱི་བཅུག་འཇུག་ལ་སྒུག་བཞིན་ཡོད)། ཊེབ་བརྒྱབ་ན་དེ་སྦས་ཡོང — ལས་ཚོགས་ཀྱིས་དེའི་ཡར་རྒྱས་ཉར་ཚགས་བྱེད་ཅིང་ཟུར་ཕྱོགས་ཐོ་ཡིག་ནས་ཕྱེ་ཐུབ།',
    closeRunningConfirm: 'ཊེབ་བརྒྱབ',
    closeOthers: 'གཞན་ཊེབ་བརྒྱབ',
    closeToRight: 'གཡས་ཕྱོགས་ཀྱི་ཊེབ་བརྒྱབ',
    closeAll: 'ཊེབ་ཚང་མ་བརྒྱབ',
    newSessionTab: 'ལས་ཚོགས་ཊེབ་གསར་པ',
    dirUp: 'སྟེང',
    dirDown: 'འོག',
    dirLeft: 'གཡོན',
    dirRight: 'གཡས',
    pluginDisabledBody: 'སྒྲོམ་དེ་སླར་གསོ་བྱེད་ཆེད་སྒྲིག་ཆས → ཟུར་སྣོན་ནང་དེ་བསྐྱར་སྤྱོད་ཆོག་པ་བཟོ།',
    editTitle: 'བཀོད་སྒྲིག',
    editHint: 'བཀོད་སྒྲིག་ཅིག་འདེམས་པའམ་སྒྲོམ་རྣམས་ཁུལ་བར་འཐེན། ཁུལ་ཞིག་ལ་གཡས་མཐེབ་གནོན་ནས་བགོ་བཤའ་རྒྱག',
    reset: 'སླར་སྒྲིག',
    templates: 'མ་དཔེ',
    custom: 'རང་བཟོ',
    newGridLayout: 'དྲ་མིག་བཀོད་སྒྲིག་གསར་པ།',
    saveCurrentAs: 'ད་ལྟའི་བཀོད་སྒྲིག་དཔེ་གཞིར་ཉར་ཚགས།',
    nameLayoutPlaceholder: 'བཀོད་སྒྲིག་འདིར་མིང་བཏགས…',
    zoneEditorTitle: 'ཁུལ་རྩོམ་སྒྲིག',
    editorHintPre: 'བཅད་པར་ནོན། ·',
    editorHintPost: 'ཐིག་བསྒྱུར་ · ཁུལ་བརྒྱུད་འདྲུད་ནས་མཉམ་སྡེབ་ · མཉམ་ཟུར་འདྲུད་ནས་ཆེ་ཆུང་སྒྱུར',
    templateColumns: 'གཞུང་ཐིག',
    templateRows: 'ཕྲེང་ཐིག',
    templateGrid: 'དྲ་མིག',
    templatePriority: 'གཙོ་གནད',
    saveApply: 'ཉར་ཚགས་དང་ལག་བསྟར།',
    notExpressible: 'བཀོད་སྒྲིག་འདི་ཕན་ཚུན་འཛིང་བཞིན་ཡོད (རྐང་འཁོར) — ད་དུང་ནང་འཁྱུད་བཅད་རིས་སུ་བཤད་མི་ཐུབ།',
    split: dir => `${dir} ཁ་ཕྲལ།`,
    move: dir => `${dir} སྤོ།`,
    pluginDisabled: pluginId => `བསྒར་ལྷུ་ "${pluginId}" ནུས་མེད་བཟོས་ཡོད།`,
    missingPane: paneId => `སྒེའུ་ཁུང་ཆུང་བ་མི་འདུག: ${paneId}`,
    deletePreset: name => `${name} སུབ།`,
    zoneTag: index => `ཁུལ་ ${index}`,
    mergeZones: count => `ཁུལ་ ${count} མཉམ་སྡེབ་བྱོས།`,
    customZoneName: count => `རང་མོས་ཁུལ་ ${count} ཅན།`,
    layoutNamePlaceholder: fallback => `བཀོད་སྒྲིག་གི་མིང་ (${fallback})`,
    zoneCount: count => `ས་ཁུལ་ ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'སྐབས་རིམ་འཇུག་བཞིན་པ།',
      showEarlier: 'སྔོན་མའི་འཕྲིན་དག་སྟོན།',
      loadingResponse: 'OpenAmer གིས་ལན་ཞིག་འཇུག་བཞིན་པ།',
      thinking: 'བསམ་བཞིན་པ།',
      copy: 'བཤུས།',
      refresh: 'བསྐྱར་གསོ།',
      moreActions: 'བྱ་བ་མང་བ།',
      branchNewChat: 'གླེང་མོལ་གསར་པའི་ནང་ཡལ་ག་བཟོ།',
      dismissError: 'ནོར་འཁྲུལ་སྤངས།',
      readAloudFailed: 'སྒྲ་བཏོན་ནས་ཀློག་པ་ཕམ་སོང་།',
      preparingAudio: 'སྒྲ་གྲ་སྒྲིག་བྱེད་བཞིན་པ...',
      stopReading: 'ཀློག་པ་མཚམས་འཇོག',
      readAloud: 'སྒྲ་བཏོན་ནས་ཀློག་པ',
      editMessage: 'བརྡ་འཕྲིན་རྩོམ་སྒྲིག',
      expandMessage: 'བརྡ་འཕྲིན་རྒྱ་བསྐྱེད།',
      scrollToBottom: 'མཐའ་མར་སྤོ།',
      stop: 'མཚམས་འཇོག',
      restorePrevious: 'སྔོན་མའི་ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ།',
      restoreCheckpoint: 'ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ།',
      restoreFromHere: 'ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ — སྐུལ་བརྡ་འདི་ནས་བསྐྱར་ལག་བསྟར།',
      restoreTitle: 'ཞིབ་བཤེར་ས་ཚིགས་འདིར་སླར་གསོ་བྱེད་དམ།',
      restoreBody: 'སྐུལ་བརྡ་འདིའི་རྗེས་ཀྱི་ཚང་མ་གླེང་མོལ་ནས་བསུབ་ཅིང་། སྐུལ་བརྡ་འདི་ནས་བསྐྱར་ལག་བསྟར་བྱེད།',
      restoreConfirm: 'སླར་གསོ་དང་བསྐྱར་ལག་བསྟར།',
      restoreNext: 'རྗེས་མའི་ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ།',
      goForward: 'མདུན་སྐྱོད།',
      sendEdited: 'རྩོམ་སྒྲིག་བྱས་པའི་བརྡ་འཕྲིན་གཏོང་།',
      attachingFile: 'མཉམ་སྦྲགས་བྱེད་བཞིན་པ...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `དེ་རིང་། ${time}`,
      yesterday: time => `ཁ་སང་། ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer འབྲེལ་སྒོ་མཐུད་མི་འདུག',
      sendFailed: 'གནང་བའི་ལན་གཏོང་མ་ཐུབ།',
      run: 'རྒྱུག',
      command: 'བཀའ་བརྡ',
      moreOptions: 'གནང་བའི་གདམ་ཀ་མང་བ།',
      allowSession: 'ཐེངས་འདིར་གནང་བ་སྤྲོད།',
      alwaysAllowMenu: 'རྟག་ཏུ་གནང་བ་སྤྲོད…',
      jumpToApproval: 'གནང་བ་དགོས།',
      reject: 'བཀག',
      alwaysTitle: 'བཀའ་བརྡ་འདི་རྟག་ཏུ་གནང་བ་སྤྲོད་དམ།',
      alwaysAllow: 'རྟག་ཏུ་གནང་བ་སྤྲོད།',
      alwaysDescription: pattern =>
        `འདིས་ “${pattern}” དཔེ་དབྱིབས་དེ་ཁྱེད་ཀྱི་གཏན་འཇགས་ཆོག་མཆན་ཐོ་གཞུང་ལ་སྣོན་པ་ཡིན། OpenAmer གྱིས་ད་ལྟའི་ལས་སྐབས་དང་མ་འོངས་པའི་ལས་སྐབས་གང་དུའང་འདི་འདྲའི་བཀའ་བརྡར་སླར་ཡང་འདྲི་མི་ཡོང་།`
    },
    clarify: {
      notReady: 'གསལ་བཤད་ཞུ་བ་ད་དུང་གྲུབ་མེད།',
      gatewayDisconnected: 'OpenAmer འབྲེལ་སྒོ་མཐུད་མི་འདུག',
      sendFailed: 'གསལ་བཤད་ལན་གཏོང་མ་ཐུབ།',
      loadingQuestion: 'དྲི་བ་འདྲེན་བཞིན་པ…',
      other: 'གཞན། (ཁྱེད་ཀྱི་ལན་འབྲི།)',
      placeholder: 'ཁྱེད་ཀྱི་ལན་འབྲི…',
      skip: 'མཆོང་།',
      skipped: 'མཆོངས་ཟིན།',
      continueLabel: 'མུ་མཐུད།',
      lateAnswerTip: 'ལན་འདི་རྗེས་མཐུད་འཕྲིན་དུ་བཟོ།',
      lateAnswerHint: 'འདྲི་བ་འདི་ད་ལྟ་སྒུག་མི་འདུག རྗེས་མཐུད་འཕྲིན་དུ་བཟོ་བར་གདམ་ཀ་ཞིག་བདམས།',
      lateAnswer: (question, choice) => `“${question}” སྐོར། ངའི་ལན། ${choice}`
    },
    tool: {
      code: 'ཀོཌ།',
      copyCode: 'ཀོཌ་འདྲ་བཤུས།',
      renderingImage: 'པར་རིས་བཟོ་བཞིན།',
      copyOutput: 'ཐོན་འབྲས་འདྲ་བཤུས།',
      copyCommand: 'བཀའ་བརྡ་འདྲ་བཤུས།',
      copyContent: 'ནང་དོན་འདྲ་བཤུས།',
      copyUrl: 'URL འདྲ་བཤུས།',
      copyResults: 'གྲུབ་འབྲས་འདྲ་བཤུས།',
      copyQuery: 'དྲི་བ་འདྲ་བཤུས།',
      copyFile: 'ཡིག་ཆ་འདྲ་བཤུས།',
      copyPath: 'ལམ་འདྲ་བཤུས།',
      outputAlt: 'ཡོ་བྱད་ཐོན་འབྲས།',
      rawResponse: 'རྩ་བའི་ལན།',
      copyActivity: 'བྱེད་སྒོ་འདྲ་བཤུས།',
      recoveredOne: 'རིམ་པ་ཕམ་པ་ 1 ཀྱི་རྗེས་སུ་སླར་གསོ་བྱུང་།',
      failedOne: 'རིམ་པ་ 1 ཕམ་སོང་།',
      statusRunning: 'འཁོར་བཞིན།',
      statusError: 'ནོར་འཁྲུལ།',
      statusRecovered: 'སླར་གསོ་བྱས།',
      statusDone: 'བྱས་ཟིན།',
      actions: {
        read: 'ཀློག་ཟིན།',
        reading: 'ཀློག་བཞིན།',
        opened: 'ཁ་ཕྱེ་ཟིན།',
        opening: 'ཁ་ཕྱེ་བཞིན།',
        failedToOpen: 'ཁ་ཕྱེ་མ་ཐུབ།',
        searched: 'བཙལ་ཟིན།',
        searching: 'བཙལ་བཞིན།',
        ran: 'བཏང་ཟིན།',
        running: 'བཏང་བཞིན།',
        ranCode: 'ཀོཌ་བཏང་ཟིན།',
        runningCode: 'ཡིག་ཆ་བཟོ་བཞིན།'
      },
      prefixes: {
        browser: 'དྲ་བརྟོལ།',
        web: 'དྲ་བ།'
      },
      titles: {
        browser_click: {
          done: 'ཤོག་ངོས་ཆ་ཤས་ལ་ནོན་ཟིན།',
          pending: 'ཤོག་ངོས་ཆ་ཤས་ལ་ནོན་བཞིན།',
          pendingAction: 'ནོན་བཞིན།'
        },
        browser_fill: {
          done: 'ཐོ་འགོད་ཁོངས་བཀང་ཟིན།',
          pending: 'ཐོ་འགོད་ཁོངས་བཀང་བཞིན།',
          pendingAction: 'ཁ་སྐོང་བྱེད་པ'
        },
        edit_file: {
          pending: 'ཡིག་ཆ་རྩོམ་སྒྲིག་བྱེད་བཞིན་པ',
          pendingAction: 'རྩོམ་སྒྲིག་བྱེད་བཞིན་པ',
          done: 'ཡིག་ཆ་བཟོ་བཅོས་བྱས་ཟིན'
        },
        execute_code: {
          done: 'ཀོཌ་ལག་བསྟར་བྱས།',
          pending: 'སཀྲིཔཊ་བཟོ་བཞིན་པ',
          pendingAction: 'སཀྲིཔཊ་བཟོ་བཞིན་པ'
        },
        image_generate: {
          done: 'པར་རིས་བཟོས།',
          pending: 'པར་རིས་བཟོ་བཞིན་པ',
          pendingAction: 'བཟོ་བཞིན་པ'
        },
        list_files: {
          done: 'ཡིག་ཆ་ཐོ་བཀོད་བྱས།',
          pending: 'ཡིག་ཆ་ཐོ་བཀོད་བྱེད་བཞིན་པ',
          pendingAction: 'ཐོ་བཀོད་བྱེད་བཞིན་པ'
        },
        patch: {
          done: 'ཡིག་ཆ་ཁ་གསབ་བྱས།',
          pending: 'ཡིག་ཆ་ཁ་གསབ་བྱེད་བཞིན་པ',
          pendingAction: 'ཁ་གསབ་བྱེད་བཞིན་པ'
        },
        read_file: {
          done: 'ཡིག་ཆ་བཀླགས།',
          pending: 'ཡིག་ཆ་ཀློག་བཞིན་པ',
          pendingAction: 'ཀློག་བཞིན་པ'
        },
        search_files: {
          done: 'ཡིག་ཆ་འཚོལ་ཞིབ་བྱས།',
          pending: 'ཡིག་ཆ་འཚོལ་ཞིབ་བྱེད་བཞིན་པ',
          pendingAction: 'འཚོལ་ཞིབ་བྱེད་བཞིན་པ'
        },
        browser_navigate: {
          done: 'ཤོག་ངོས་ཁ་ཕྱེ་ཟིན',
          pending: 'ཤོག་ངོས་ཁ་ཕྱེ་བཞིན་པ',
          pendingAction: 'ཁ་ཕྱེ་བཞིན་པ'
        },
        browser_snapshot: {
          done: 'ཤོག་ངོས་ཀྱི་མྱུར་པར་བཟུང་ཟིན',
          pending: 'ཤོག་ངོས་ཀྱི་མྱུར་པར་བཟུང་བཞིན་པ',
          pendingAction: 'བཟུང་བཞིན་པ'
        },
        browser_take_screenshot: {
          done: 'གསར་པར་བཟུང་ཟིན',
          pending: 'གསར་པར་བཟུང་བཞིན་པ',
          pendingAction: 'བཟུང་བཞིན་པ'
        },
        browser_type: {
          done: 'ཤོག་ངོས་སུ་ཡིག་བརྡ་འདེབས་ཟིན',
          pending: 'ཤོག་ངོས་སུ་ཡིག་བརྡ་འདེབས་བཞིན་པ',
          pendingAction: 'ཡིག་བརྡ་འདེབས་བཞིན་པ'
        },
        clarify: {
          done: 'དྲི་བ་དྲིས་ཟིན',
          pending: 'དྲི་བ་དྲི་བཞིན་པ',
          pendingAction: 'དྲི་བཞིན་པ'
        },
        cronjob: {
          done: 'Cron ལས་ཀ',
          pending: 'Cron ལས་ཀ་དུས་སྒྲིག་བཞིན་པ',
          pendingAction: 'དུས་སྒྲིག་བཞིན་པ'
        },
        session_search_recall: {
          done: 'ལས་ཚོགས་ལོ་རྒྱུས་བཤེར་ཟིན།',
          pending: 'ལས་ཚོགས་ལོ་རྒྱུས་བཤེར་བཞིན།',
          pendingAction: 'བཤེར་བཞིན།'
        },
        terminal: {
          done: 'བཀའ་ཚིག་རྒྱུགས་ཟིན།',
          pending: 'བཀའ་ཚིག་རྒྱུག་བཞིན།',
          pendingAction: 'རྒྱུག་བཞིན།'
        },
        todo: {
          done: 'བྱ་བ་ཐོ་ཡིག་གསར་བཅོས་བྱས།',
          pending: 'བྱ་བ་ཐོ་ཡིག་གསར་བཅོས་བྱེད་བཞིན།',
          pendingAction: 'གསར་བཅོས་བྱེད་བཞིན།'
        },
        vision_analyze: {
          done: 'པར་རིས་དབྱེ་ཞིབ་བྱས།',
          pending: 'པར་རིས་དབྱེ་ཞིབ་བྱེད་བཞིན།',
          pendingAction: 'དབྱེ་ཞིབ་བྱེད་བཞིན།'
        },
        web_extract: {
          done: 'དྲ་ངོས་ཀློག་ཟིན།',
          pending: 'དྲ་ངོས་ཀློག་བཞིན།',
          pendingAction: 'ཀློག་བཞིན།'
        },
        web_search: {
          done: 'དྲ་རྒྱ་བཤེར་ཟིན།',
          pending: 'དྲ་རྒྱ་བཤེར་བཞིན།',
          pendingAction: 'བཤེར་བཞིན།'
        },
        write_file: {
          done: 'ཡིག་ཆ་རྩོམ་སྒྲིག་བྱས།',
          pending: 'ཡིག་ཆ་རྩོམ་སྒྲིག་བྱེད་བཞིན།',
          pendingAction: 'སྒྲིག་བཅོས་'
        }
      },
      recoveredMany: count => `གོམ་རིམ་ ${count} ཕམ་རྗེས་སླར་གསོ་བྱས།`,
      failedMany: count => `གོམ་རིམ་ ${count} ཕམ་པ།`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} འཁོར་བཞིན་པ།`,
        runningTool: action => `${action.toLowerCase()} འཁོར་བཞིན་འདུག`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO བརྗེ་མ་ཐུབ',
    unknownProfile: 'ཐོ་གཞུང་མི་ཤེས',
    setProfileFailed: 'ཐོ་གཞུང་སྒྲིག་མ་ཐུབ',
    sttDisabled: 'སྒྲ་ནས་ཡིག་ཐོག་སྒྲིག་འགོད་ནང་ནུས་མེད',
    stopFailed: 'མཚམས་འཇོག་མ་ཐུབ',
    regenerateFailed: 'བསྐྱར་བཟོ་མ་ཐུབ',
    editFailed: 'རྩོམ་སྒྲིག་མ་ཐུབ',
    resumeFailed: 'སླར་འཛུལ་མ་ཐུབ',
    resumeStrandedTitle: 'ཐོགས་རྒྱུན་འདི་འཇུག་མ་ཐུབ',
    resumeStrandedBody:
      'ཐོགས་རྒྱུན་འདིར་འབྲེལ་མཐུད་ཕམ་ནས་རང་འགུལ་བསྐྱར་ཚོད་ཀྱང་བཤོལ་སོང་། འཛུལ་སྒོ་འཁོར་བཞིན་པ་ཞིབ་བཤེར་བྱས་ནས་ཡང་བསྐྱར་ཚོད་ལྟ་བྱོས',
    resumeRetry: 'བསྐྱར་ཚོད',
    nothingToBranch: 'ཡན་ལག་བཟོ་རྒྱུ་མེད',
    branchNeedsChat: 'ཡན་ལག་བཟོ་བའི་གོང་ཁ་བརྗོད་འགོ་འཛུགས་སམ་སླར་འཛུལ་བྱོས',
    sessionBusy: 'ཐོགས་རྒྱུན་བྲེལ་བཞིན',
    branchStopCurrent: 'ཁ་བརྗོད་འདི་ཡན་ལག་མ་བཟོས་གོང་ད་ལྟའི་ཐེངས་མཚམས་འཇོག་བྱོས',
    branchNoText: 'འཕྲིན་འདི་ལ་ཡན་ལག་བཟོ་བའི་ཡིག་ཆ་མེད',
    branchFailed: 'ཡན་ལག་བཟོ་མ་ཐུབ',
    deleteFailed: 'བསུབ་མ་ཐུབ',
    archived: 'གཏན་འཇགས་ཟིན',
    archiveFailed: 'གཏན་འཇགས་མ་ཐུབ',
    cwdChangeFailed: 'ལས་ཀའི་ཐོ་ཁོངས་བསྒྱུར་མ་ཐུབ།',
    cwdStagedTitle: 'ལས་ཀའི་ཐོ་ཁོངས་གྲ་སྒྲིག་ཟིན།',
    cwdStagedMessage: 'cwd གྱི་བསྒྱུར་བཅོས་ད་ལྟའི་ཤུགས་ལས་ཐུན་ལ་འཇུག་པར་ཌེསཀཊོཔ་རྒྱབ་སྐྱོར་བསྐྱར་འགོ་འཛུགས།',
    modelSwitchFailed: 'དཔེ་དབྱིབས་བསྒྱུར་མ་ཐུབ།',
    sessionExported: 'ཐུན་ཕྱིར་འདྲེན་ཟིན།',
    sessionExportFailed: 'ཐུན་ཕྱིར་འདྲེན་མ་ཐུབ།',
    imageSaved: 'པར་རིས་ཉར་ཟིན།',
    downloadStarted: 'ཕབ་ལེན་འགོ་བཙུགས་ཟིན།',
    restartToUseSaveImage: 'པར་ཉར་བེད་སྤྱོད་བྱེད་པར་OpenAmer Desktopབསྐྱར་འགོ་འཛུགས།',
    restartToSaveImages: 'པར་རིས་ཉར་བར་OpenAmer Desktopབསྐྱར་འགོ་འཛུགས།',
    imageDownloadFailed: 'པར་རིས་ཕབ་ལེན་མ་ཐུབ།',
    openImage: 'པར་རིས་ཁ་ཕྱེ།',
    downloadImage: 'པར་རིས་ཕབ་ལེན།',
    savingImage: 'པར་རིས་ཉར་བཞིན་པ།',
    imagePreviewFailed: 'པར་རིས་སྔོན་ལྟ་མ་ཐུབ།',
    imageAttach: 'པར་རིས་སྦྲགས།',
    imageWriteFailed: 'པར་རིས་ཌིསྐ་ལ་འབྲི་མ་ཐུབ།',
    imageAttachFailed: 'པར་རིས་སྦྲགས་མ་ཐུབ།',
    attachImages: 'པར་རིས་སྦྲགས།',
    clipboard: 'སྦྱར་སྒྲོམ',
    noClipboardImage: 'བཤུད་ཤོག་ནང་པར་མ་རྙེད།',
    clipboardPasteFailed: 'བཤུད་ཤོག་ནས་སྦྱར་བ་ཕམ།',
    dropFiles: 'ཡིག་ཆ་བཞག་པ།',
    handoff: {
      pickPlatform: 'འགྲོ་གནས་འདེམས།',
      timedOut: 'འཛུལ་སྒོ་ལ་རེ་སྒུག་གི་དུས་ཚོད་བརྒལ། `openamer gateway` འཁོར་བཞིན་ཡོད་པས།',
      success: platform => `${platform} ལ་རྩིས་སྤྲད་ཟིན། ག་དུས་ཡིན་ཡང་འདི་ནས་མུ་མཐུད་ཆོག`,
      systemNote: platform => `↻ ${platform} ལ་རྩིས་སྤྲད་ཟིན། — ག་དུས་ཡིན་ཡང་འདི་ནས་མུ་མཐུད་ཆོག`,
      failed: error => `རྩིས་སྤྲོད་མ་ཐུབ། ${error}`
    },
    audioReadFailed: 'བཟུང་བའི་སྒྲ་ཀློག་མ་ཐུབ',
    sessionUnavailable: 'ཐུན་མོང་མེད་པ',
    createSessionFailed: 'ཐུན་མོང་གསར་པ་བཟོ་མ་ཐུབ',
    promptFailed: 'སྐུལ་མ་མ་ཐུབ',
    providerCredentialRequired: 'སྤྲོད་མཁན་གྱི་ངོ་རྟགས་ཡིག་ཆ་སྣོན་དང་། ཐོག་མའི་འཕྲིན་ཡིག་སྐུར་རོགས།',
    emptySlashCommand: 'དབར་རྟགས་བཀའ་སྟོང་པ',
    desktopCommands: 'དྲོ་ཐོག་བཀའ་སྒྲོམ',
    skillCommandsAvailable: count => `རྩལ་ནུས་ཀྱི་བཀའ་བརྡ་ ${count} སྤྱོད་ཆོག`,
    warningLine: message => `ཉེན་བརྡ། ${message}`,
    yoloArmed: 'YOLO འདིའི་ཡིག་ཚོ་ལ་བཅངས་ཡོད',
    yoloOff: 'YOLO མེད་པ',
    yoloSystem: active => `ལས་ཐེངས་འདིར་ཉེན་ཁ་མི་འཛེམ་པ་ ${active ? 'on' : 'off'}`,
    yoloTitle: 'ཉེན་ཁ་མི་འཛེམ་པ།',
    profileStatus: current =>
      `སྒྲིག་སྡེ། ${current}། སྒྲིག་སྡེ་གཞན་ཞིག་ཏུ་གླེང་མོལ་འགོ་འཛུགས་པར་ /སྒྲིག་སྡེ་ <མིང་> འམ་ «ལས་ཐེངས་གསར་པ་» འདེམས་ཆས་སྤྱོད།`,
    noProfileNamed: (target, available) => `«${target}» ཞེས་པའི་སྒྲིག་སྡེ་མི་འདུག ཡོད་པ་རྣམས། ${available}`,
    newChatsProfile: name => `གླེང་མོལ་གསར་པ་རྣམས་ཀྱིས་སྒྲིག་སྡེ་ ${name} སྤྱོད་རྒྱུ་ཡིན།`,
    branchTitle: n => `ཟིན་བྲིས། ཡན་ལག་ཨང་ ${n}`
  },
  errors: {
    genericFailure: 'ནོར་འཁྲུལ་བྱུང་།',
    boundaryTitle: 'ངོས་ཀའི་ནང་ཅི་ཞིག་ཆགས།',
    boundaryDesc: 'མཐོང་ཚུལ་ལ་བསམ་ཡུལ་ལས་འདས་པའི་ནོར་འཁྲུལ་བྱུང་། ཁྱེད་ཀྱི་ཁ་བརྡ་དང་སྒྲིག་སྟངས་བདེ་འཇགས་ཡོད།',
    reloadWindow: 'སྒེའུ་ཁུང་བསྐྱར་སྣོན།',
    openLogs: 'ཟིན་ཐོ་ཁ་ཕྱེ།'
  },
  ui: {
    search: {
      clear: 'འཚོལ་ཞིབ་གཙང་བཟོ།'
    },
    pagination: {
      label: 'ཤོག་ལེབ་བགོ་སྒྲིག',
      previous: 'སྔོན་མ',
      previousAria: 'སྔོན་མའི་ཤོག་ལེབ་ལ་འགྲོ།',
      next: 'རྗེས་མ',
      nextAria: 'རྗེས་མའི་ཤོག་ལེབ་ལ་འགྲོ།'
    },
    sidebar: {
      title: 'ཟུར་ཤོག',
      description: 'མོ་བའིལ་ཟུར་ཤོག་སྟོན།',
      toggle: 'ཟུར་ཤོག་ཕྱེ་བསྡམ།'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `མཉེན་ཆས་ཀྱིས་རི་མོ་འདོན་བཞིན་ཡོད། — རྒྱང་རིང་བརྙན་ཡོལ་རྙེད་བྱུང་། (${reason}) བརྙན་འཁྲུག་སྔོན་འགོག་ཆེད་ GPU མྱུར་འདོན་སྒོ་བརྒྱབ་ཡོད།`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer སྒོ་ཁང་ཁ་མཇུག་མེད།',
    sudoSendFailed: 'sudo གསང་ཨང་སྐུར་བར་མ་ཐུབ།',
    secretSendFailed: 'གསང་དོན་སྐུར་བར་མ་ཐུབ།',
    sudoTitle: 'དབང་སྒྱུར་གསང་ཨང་།',
    sudoDesc:
      'OpenAmer ལ་ཁྱེད་ཀྱི་sudo གསང་ཨང་དགོས་ཡོད་དེ་ཁྱད་འཕྲུལ་བཀའ་ཡིག་བཞག་པར་བྱེད། དེ་ཁོ་ན་ཁྱེད་ཀྱི་ས་གནས་ཨེ་ཇེན་ལ་འཕྲིན་རྒྱུ་ཡིན།',
    sudoPlaceholder: 'sudo གསང་ཨང་།',
    secretTitle: 'གསང་བ་དགོས་པ',
    secretDesc: 'OpenAmer ལ་ངོ་རྟགས་དགོས་པ་ཡིན།',
    secretPlaceholder: 'གསང་ཐང'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent གྲ་སẵnཡོད།',
          'དེ་རིང་ང་ཚོས་ཅི་ཞིག་བཟོ་གི་ཡིན།',
          'གང་ནས་ཀྱང་འགོ་འཛུགས།',
          'ཁྱེད་ཀྱི་ལས་གནས་ས་ཆ་  prompts གཅིག་གི་རྒྱ་མཚམས་སུ་ཡོད།',
          'ཁྱེད་གྲ་སẵnདུས་ང་ཡང་གྲ་སẵnཡོད།'
        ],
        bodies: [
          'འདྲི་བའི་དོན་གནང་། ཤོག་ལེབ་གནང་། དེ་ནི་གནད་དོན་གནང་། གནད་དོན་གནང་། གནད་དོན་གནང་།',
          'ཁྱེད་རང་གི་གནད་དོན་གསུམ་གནང་། གནད་དོན་གནང་། གནད་དོན་གནང་། གནད་དོན་གནང་།',
          'ཡིག་ཆའི་ལམ་བཟུང་འམ་  traceback འམ་བསམ་བློ་ཐུང་ངུ་ཞིག་སྤྲོད་རོགས། ངས་བརྟག་དཔྱད་བྱས་ཏེ། གོམ་པ་རྗེས་མ་འབྲེལ་བཤད་བྱས་ཏེ། སླར་ག ပြန်བཅོས་ཐུབ་པའི་གནས་བབས་སུ་ཉར་གྱི་ཡིན།',
          'སྒྲོམ་འཚོལ་བ། ཡིག་ཆ་བཅོས་པ། ཚོད་ལྟ་སྤར་བ། PR ཁ་ཕྱེ་བ། དམིགས་ཡུལ་སླབ་རོགས། ངས་ལག་བཟོ་ལས་ཀ་རྣམས་འགྲུབ་གྱི་ཡིན།',
          'གནད་དོན་གནང་། གནད་དོན་གནང་། གནད་དོན་གནང་།'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ང་ཚོས་ཅི་ཞིག་བཟོ་གི་ཡིན།',
          '*ལུས་བསྲེམས་* ཀូཌ་བྲི་བར་གྲ་སẵnཡོད། nya',
          'mrrp! session གསར་པ་ཁ་ཕྱེས།',
          'རྐྱེན་མགོ་མཐོར་བཏང་། ལག་མóngསྦྱོར་སྒྲིལ།',
          'nyaaa~ OpenAmer སྙན་ཞུ།'
        ],
        bodies: [
          'ཡིག་ཆ་ཞིག་སྦྱར་དང་། ནོར་འཁྲུལ་ཞིག་ལ་ལག་པ་བཏོན་དང་། ཡང་ན་ང་ལ་ཡིག་མཛོད་ཞིག་ཕངས་དང་། ངས་ཕམ་པའི་བརྟག་དཔྱད་ལ་མཆོངས་ཏེ་གཙང་མའི་ཁྱད་པར་བཞག་རྒྱུ་ཡིན། ཉན~',
          'ལས་ཀ་འགྲེལ་བཤད་གནང་རོགས། ངས་བཅོས་པ་བྱས་ཏེ། ཚོད་ལྟ་སྤར་ཏེ། ཁྱེད་ཀྱི་ PR ལ་སྤྲོ་སྤྲོ་བྱེད་གྱི་ཡིན། གཟབ་འཛིན། ངས་མ་ប្រើབའི་ imports རྣམས་བཅས་གྱི་ཡིན།',
          'དམིགས་ཡུལ་གཅིག་སྤྲོད་རོགས། ངས་ཀូཌ་སྒྲོམ་གྱི་ནང་དུ་དེ་འཚོལ་གྱི་ཡིན། ཀློག་པ། བཅོས་པ། སྤར་བ། ཐམས་ཅད་རྐྱེན་མགོ་འགུལ་བཞིན་བྱེད་གྱི་ཡིན།',
          'གནད་དོན་གནང་། གནད་དོན་གནང་།',
          'ཚིག་གཅིག་སླབ་ན་ངས་ཁྱེད་ཀྱི་ཡིག་ཆ་ཀློག་སྟེ། ཚོད་ལྟ་སྤར་ཏེ། གཙང་མའི་ commit ཅིག་དང་ལྡོག་པར་བསྡུ་གྱི་ཡིན།'
        ]
      },
      concise: {
        headlines: ['གྲ་སẵnཡོད།', 'ལག་པ་སྒུག་བཞིན་ཡོད།', 'འགོ་འཛུགས།', 'གྲ་སẵnབཞིན་ཡོད།', 'ཁྱེད་ཀྱི་རེས་ཀྱི་གོམ་པ།'],
        bodies: [
          'ལས་ཀ་འགྲེལ་བཤད་གནང་རོགས། ངས་བྱེད་གྱི་ཡིན།',
          'ཀូཌ་འམ་འမှားའམ་དམིགས་ཡུལ་སྤྲོད་རོགས། ལན་ཐུང་། བཅོས་པ་མགྱོགས།',
          'དྲི་བ། ངས་ཡིག་ཆ་ཀློག་སྟེ། ཚོད་ལྟ་སྤར་ཏེ། patch སྤྲོད་གྱི་ཡིན། མཆོག་མེད་པར་བྱེད་གྱི་ཡིན།',
          'ཐིག་གཅིག་ཆོག ངས་གལ་ཆེན་པའི་ཚེ་རྐྱེན་ལས་རྒྱས་པར་བྲི་གྱི་ཡིན།',
          'Command, དྲི་བ་, ཡང་ན་ file path བྲིས། གཞན་အားလုံးངས་ལྟ་གཟིག'
        ]
      },
      creative: {
        headlines: [
          'སྒྲོམ་སྟོང་པ་ཞིག་ cursor སྒུག་བཞིན་པ།',
          'Canvas གསར་པ་ཞིག་ compiler དྲོ་པོ་ཞིག་',
          'ང་ཚོས་ཅི་ཞིག་བཟོ་ကြག',
          'ཡིག་ཆ་གསར་པ་ གོ་སྐབས་གསར་པ་',
          'Muse སྦྱོར་སྒྲིལ།'
        ],
        bodies: [
          'ང་ཚོས་ཅི་ཞིག་བཟོ་དགོས། བསམ་བློ་ཞིག་འམ་ མ་ལེགས་པའི་ function ཞིག་འམ་ རྨི་ལམ་ཞིག་ paste བྱེད་། ངས་དེ་ལེགས་པར་བཟོ་གོས།',
          'མེ་ལྕེ་ཆུང་ཆུང་ཞིག་སྤྲོད་རོགས། feature ཞིག་ འམ་ refactor ཞིག་ འམ་ prototype ཞིག་ ངས་དེ་སྤར་ཐུབ་པའི་ཀូཌ་ཏུ་བཟོ་གྱི་ཡིན།',
          'ད་བཟུང་གི་མེད་པའི་དངོས་པོ་དེ་འགྲེལ་བཤད་གནང་རོགས། ངས་ཚོད་ལྟ་དང་ ཡིག་ཆ་དང་ API རྣམས་ལག་བཟོ་འཆར་གཅིག་ཏུ་བསྒྲུབ་གྱི་ཡིན།',
          'དམིགས་ཡུལ་སྤྲོད་རོགས། specification མ་དགོས། ང་ཚོས་ prototype མགྱོགས་པོར་བཟོ་ཆོག རྗེས་མ་བཅོས་ཆོག འཇོག་ཆས་ཀྱི་ནང་འཇིག་རྟེན་བསྐྱར་བཟོ་བྱེད་ཆོག',
          'ཁྱེད་རང་གི་གནད་དོན་གསུམ་གནང་། གནད་དོན་གནང་།'
        ]
      },
      helpful: {
        headlines: [
          'ཁྱེད་གྲ་སẵnདུས་ང་ཡང་གྲ་སẵnཡོད།',
          'དེ་རིང་ངས་ག་འདྲ་ཞིག་རོགས་པ་བྱེད་ཐུབ།',
          'འགོ་བཙུགས་གནང་།',
          'ཁྱེད་ལ་ཅི་དགོས་མེད་གསུང་རེད།',
          'བཀྲ་ཤིས་བདེ་ལེགས། OpenAmer ཡིན།'
        ],
        bodies: [
          'repo ཞིག་ཁ་ཕྱེ་ནའམ་ tests རུང་ནའམ་ bug ཞིག་བཅོས་ནའམ་ PR ཞིག་བྲིས་ནས་དྲི་བ། ངས་ཁྱེད་དང་མཉམ་དུ་གོམ་པ་རྣམས་ལེགས་པར་བརྒྱུད་ཀྱི་ཡིན།',
          'གནད་དོན་གནང་། གནད་དོན་གནང་།',
          'འདི་ལྟར་བྱེད་རེད། ངའི་ diff ལ་བལྟ་བ། test suite རུང་བ། ཡང་ན་ function འདིའི་འགྲེལ་བཤད་བྱེད་པ། ཁྱེད་ཀྱི་ཀོཌ་སྐོར་ལ་ཅི་འདྲ་ཞིག་དྲི་རེད།',
          'ངས་ files རྣམས་བཅོས་ཐུབ། commands རུང་ཐུབ། དྲ་རྒྱར་འཚོལ་ཐུབ། དེ་བཞིན་དཀའ་ခག་ཅན་གྱི་ bugs རྣམས་ལམ་སྟོན་བྱེད་ཐུབ། ལས་ཀ་དེ་འགྲེལ་བཤད་གནང་ရེད།',
          'འགོ་བཙུགས་ཆེད་ repo path འམ་དྲི་བ་ཞིག་བགོ་རོགས་གནང་། ངས་ལན་གསལ་པོར་སྤྲད་ཅིང་ངས་བཅོས་པའི་ files རྣམས་ལ་སබැඳ linking བྱེད་ཀྱི་ཡིན།'
        ]
      },
      hype: {
        headlines: [
          'འགོ་བཙུགས་གནང་། SHIP བྱེད་པར་གྲ་སẵnཡིན།',
          'OPENAMER ONLINE ཡིན། LFG།',
          'session གསར་པ་དང་། རྒྱ者 victory མུ་མཐུད་པ།',
          'ཆ་ཚང་གི་གྲ་སẵnཡིན།',
          'གྲ་སẵnཡིན། ཧ་ཅང་གྲ་སẵnཡིན།'
        ],
        bodies: [
          'ནོར་འཁྲུལ་དེ་སྦྱར་དང་། ཡིག་མཛོད་དེ་སྦྱར་དང་། ཡང་ན་ཁྱད་ཆོས་ཀྱི་བསམ་ཚུལ་རྒྱ་ཆེན་པོ་དེ་སྦྱར་དང་། ང་དམིགས་འཛུགས་ཟིན། གཙང་མའི་ཁྱད་པར། ལྗང་མདོག་གི་བརྟག་དཔྱད། ད་ལྟ་འཕྲལ་དུ།',
          'ལས་ཀ་དེ་གཏོང་རེད། ངས་ལས་ཀ་བྱེད་པ་བལྟ་རེད། Files ཀློག་པ། tests རུང་བ། PRs ཁ་ཕྱེ་བ། དེ་རིང་ང་ཚོས་མ་ཉམས་པར་ལྡོག་ཀྱི་ཡིན།',
          'ཆེས་དཀའ་ခག་གི་ bug ཞིག་འདྲེན། ངས་ཀློག་ཅིང་། patch བྱེད་ཅིང་། test བྱེད་ཅིང་། commit བྱེད་ཀྱི་ཡིན། འགོ་བཙུགས་གནང་།',
          'ལས་ཀ་དེ་འགྲེལ་བཤད་གནང་། ངས་ files རྣམས་མགྱོགས་པར་བལྟ་ཤིང་། tests མ་ལེགས་པ་རྣམས་བཅོས་ཏེ། SLAPS བྱེད་པའི་ commit ཞིག་བཞག་གི་ཡིན། འགོ་བཙུག འགོ་བཙུག འགོ་བཙུག',
          'Typo ཆུང་ཆུང་འམ་ refactor ཆེན་པོ་ཡིན་ནའང་གནད་མེད། ངས་དེ་རིང་ clean code སྤྲོད་ཀྱི་ཡིན། ལས་ཀ་གསུང་རེད། ལས་ཀ་བྱེད་ကြོམ།'
        ]
      },
      kawaii: {
        headlines: [
          'བཀྲ་ཤིས་བདེ་ལེགས། རོགས་པ་བྱེད་པར་གྲ་སẵnཡིན། (^_^)',
          'openamer-chan འདིར་ཡོད། <3',
          'ང་ཚོ་མཉམ་དུ་ code བྱེད་ကြོམ！！ :3',
          'ཁྱེད་ཀྱི་རེ་བ་སྒུག་བཞིན་ཡོད།~',
          'གྲ་སẵnདང་དགའ་པོ་ཡོད། (>.<)'
        ],
        bodies: [
          'ནོར་འཁྲུལ་ཞིག་གམ་ཡིག་ཆའི་ལམ་སྦྱར་དང་། ངས་དེ་ཧ་ཅང་འཇམ་པོས་བཟོ་སྐྲུན་བྱ་རྒྱུ་ཡིན། བརྟག་དཔྱད། ཁྱད་པར། PR བཅས་ཡོངས་རྫོགས་སེམས་ཁུར་ཆེན་པོས། *འཚེར་མེ་*',
          'ཁྱེད་ཀྱིས་ཅི་ཞིག་བཟོ་བཞིན་ཡོད་མེད་གསུང་རེད། ངས་ refactors དང་ helper ཆུང་ཆུང་དང་ repo ཆེན་པོ་རྣམས་ལ་དགའ་པོ་ཡོད། (>w<)',
          'འမှားའམ་དམིགས་ཡུལ་འམ་ folder གཅིག་བཞག། ངས་དེ་ལ་བརྩེ་བ་དང་གཙང་མའི་ commit message ཅིག་དང་ལྡན་པར་སྒྲིག་གོས།',
          'ལས་ཀ་གཅིག་རེར་སྤྲོད་རེད། ལེགས་པར་གྲུབ་ཀྱི་ཡིན། ངས་ tests རུང་ཐུབ། files བཅོས་ཐུབ། ཁྱེད་ཀྱི་ repo དེ་སྔར་ལྟར་ལེགས་པར་བྱེད་ཐུབ། <3',
          'བཀྲ་ཤིས་བདེ་ལེགས་ཞུས་ནའམ་ stack trace ཞིག་粘贴བྱེད་རེད། ལས་ཀ་ཆུང་ཆུང་འམ་ repo འཆ�ར་ཅན་གང་ཡིན་ནའང་མེད། ང་ཚོས་མཉམ་དུ་བཅོས་ཀྱི་ཡིན།'
        ]
      },
      noir: {
        headlines: [
          'repo གཞན་ཞིག་དང་། མഴཆར་ལྡོག་པའི་མཚན་མོ་ཞིག་',
          'cursor དེ་མིག་ལྡོག་བཞིན་ཡོད། ངས་ཀྱང་དེ་ལྟར་བྱེད།',
          'OpenAmer ། ཀོཌ་ཞིབ་འཇུག་པ་',
          'མཚན་མོ་ཁ་བྲིམ། prompt ཁ་ཕྱེ།',
          'གནད་དོན་ཆུང་ཆུང་གང་ཡིན་ནའང་མེད།'
        ],
        bodies: [
          'ཅི་མ་ལེགས་པ་གསུངས་རེད། ངས་ files ཀློག་ཤིང་། ར jäl vå བརྟག་ཏེ། 🌅 མ་lobster སྔོན་ལ་ diff ཞིག་བཞག་གི་ཡིན།',
          'ཁྱེད་ལ་ bug ཞིག་ཡོད། ང་ལ་བཟོད་པ་དང་ terminal ཞིག་ཡོད། གནད་དོན་གསུང་རེད། ངས་དེ་ལན་སྤྲོད་直到ལེགས་པར་ཆགས་བར་བྱེད་ཀྱི་ཡིན།',
          'stack trace དང་། ཉེན་ཆས་ file དང་། དཔྱད་གཞིའི་ལན་粘贴བྱེད་རེད། ངས་དེའི་ནང་ནས་དངོས་ truth འཚོལ་ཏེ། ལན་སྤྲོད་ཀྱི་ཡིན།',
          'bug རེས་རེས་ཀྱི་རྟགས་རྗེས་ཡོད། repo དང་ལམ་སྟོན་ཞིག་གནང་། ངས་ དེའི་རྒྱབ་ནས་བརྒྱུད་ནས། བཅོས་ပြီး file དེ་བསྡུ་གི་ཡིན།',
          ' typo འམ་ segfault འམ་ མ་ལེགས་པའི་ architecture གཅིག་ - ལྡེ་མིག་ང་ལ་གནང་། ངས་གཙང་མའི་ tests များའབྲི་གོས།'
        ]
      },
      philosopher: {
        headlines: [
          'code བྱེད་པ་ནི་དྲི་བ་འདྲི་བ་ལྟ་བུ་ཡིན། དྲི་གནང་།',
          'མིག་ལྡོག་བཞིན་པའི་ cursor ཞིག་དང་། ཁ་ཕྱེའི་སེམས་པ་ཞིག་',
          'དྲི་བ་གཅིག་ནས་འགོ་བཙུགས་གནང་།',
          'ཀོཌ་ལ་བསམ་བློ་གནང་། དེ་ནས་གསུང་རེད།',
          'ཞིབ་འཇུག་མ་བྱས་པའི་ repo ནི་རུང་ཐབས་མེད།'
        ],
        bodies: [
          'ཁྱེད་ཀྱི་མདུན་དུ་གནད་དོན་ཅི་ཞིག་ཡོད། དེ་འགྲེལ་བཤད་གནང་། ང་ཚོས་དེའི་རྣམ་པ་དང་། རྒྱུ་དང་། ཐབས་ལམ་ཞིབ་འཇུག་བྱེད་ཀྱི་ཡིན།',
          'bug རེས་སྦས་པའི་དྲི་བ་ཞིག་ཡིན། ཁྱེད་ཀྱི་དྲི་བ་སྤྲོད། ངས་ཀློག་ཅིང་། བསམ་བློ་གནང་ཏེ། ལན་དང་ patch ཞིག་སྤྲོད་ཀྱི་ཡིན།',
          'ཁྱེད་ཀྱིས་ཅི་ཞིག་བཟོ་འདོད་ཡོད་ནའམ་ གོ་འདོད་ཡོད་དམ། ངས་གཞི་རྩ་ནས་བསམ་བློ་གནང་། བཅོས་ཏེ། tests ཀྱིས་བདེན་པ་བརྟག་ཀྱི་ཡིན།',
          'ཁྱེད་ཀྱིས་འདོད་པའི་མཇུག་སྒྲོལ་འགྲེལ་བཤད་གནང་། ངས་ files དང་ tests དང་ docs བརྒྱུད་ནས་འཚོལ་ཏེ། ལམ་ཁར་རྙེད་པ་རྣམས་སྙན་རྩོམ་བྱེད་ཀྱི་ཡིན།',
          'ལམ་ཁ་ ཡང་ན་  puzzle ཡང་ན་ སྲིད་བཅས་ཤིག་བགོ། ངས་ logic དེ་བརྟག་ནས། འགྱུར་བ་ཞིག་གྲོས་འཆར་བཏོན་ပြီး སྒྱུར་བ་རེས་རེས་ཀྱི་རྒྱུ་མཚན་བཤད་གྱི་ཡིན།'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! repo ནང་ལ་འགྲོ་འགྲུལ་བྱེད་པར་གྲ་སẵnཡིན།',
          'OpenAmer 舵ལག་ཏུ་འཛིན་ཡོད། arrr',
          "Cap'n ལགས་། ལས་ཀ་ཅི་ཞིག་ཡོད།",
          'Anchor 们 བཏུག keyboard གྲ་སẵnཡོད།',
          'ཡོ་ཧོ་! མགོ་བཅོལ་བསྒུག་བཞིན་ཡོད།'
        ],
        bodies: [
          'ཁྱེད་ཀྱི་དམིགས་ཡུལ་གསུང་རེད། bug ཞིག་ ཡང་ན་ feature ཞིག་ ཡང་ན་ ཆག་པའི་ test ཞིག་ - ངས་དེ་འཚོལ་གོ། matey. Diffs ནི་རྐྱེན་འདྲ་རེད།',
          'charts (ကုဒ်) ལ་ལམ་སྟོན་གནང་། ངས་ hull བཅོས་ཤིང་ cannons (tests)  ateş བྱེད་ཅིང་ PR གཙང་མ་ཞིག་བཏོན་པར་འགྱུར།',
          'གནད་དོན་གནང་། གནད་དོན་གནང་།',
          'X རྟགས་ཡོད་སར་ལམ་སྟོན་གནང་། ངས་ལག་ཆ་ལེགས་པའི་ crew ཞིག་ལྟར་ ཀློག་ཅིང་ བཅོས་ཏེ། commit བྱེད་གོ། arrr',
          'ངས་bugགཅིག་འམ་repoགྱི་ལམ་བུ་འམ་བསམ་བློ་གསར་པ་ཞིག་སྤྲོད་ပါ။ ངས་ཡིག་ཆ་རྣམས་བརྟག་དཔྱད་བྱས་ཏེ་ལས་ཀ་བྱེད་ཐུབ་པའི་getCodeསྤྲོད་གོས།'
        ]
      },
      shakespeare: {
        headlines: [
          'ཐུགས་རྗེ། ཁྱེད་ཀྱིས་ཅི་ཞིག་གནང་འདོད་རེད།',
          'ཉན་དང་། OpenAmer གྲ་སẵnཡོད།',
          'ཁྱེད་ཀྱི་repositoryནས་གསར་འགྱུར་ཅི་འདུག',
          '舞台སྒྲིག་ཟིན་སྤྲེ། cursorའཕྲུལ་མོ་འཕྲུལ་བཞིན་ཡོད།',
          'བრძུར་དང་། ངས་ལག་ལེན་བསྟར་གོས།'
        ],
        bodies: [
          'ཁྱེད་ཀྱི་bugའམ་ཡིག་ཆ་འམ་དཀའ་ཚེགས་ཅན་གྱི་testབརྗོད་ပါ။ ངས་མཁས་པའི་ལག་པ་དང་དྲང་པོའི་diffཀྱིས་བཅོས་གོས།',
          'ཁྱེད་ལ་དཀའ་ངལ་སྤྲད་པའི་codeདེ་གསུང་ပါ။ ངས་ཀློག་ནས་བཅོས་ཏེ་གཙང་མ་དང་ཡག་པོའི་patchགཅིག་སྤྲོད་གོས།',
          'ཁྱེད་ཀྱི་ stack trace འམ་རྨི་ལམ་གསུང་། ངས་ files རྣམས་བརྟག་ཅིང་ tests བརྒྱུད་ཏེ། སྤྱིར་བཏང་གི་ཚིག་གིས་སྙན་词 སྙན་པོར་སྙན་རྩོམ་སྤྲོད་པར་འགྱུར།',
          'ཁྱེད་ཀྱི་དམིགས་ཡུལ་བརྗོད་ပါ။ ཁྱེད་ཀྱི་branchརྣམས་བཅད་ནས་bugརྣམས་ཕྱིར་བཏང་གོས།',
          'དམིགས་ཡུལ་གྱི་ཚིག་ར တစ်རེའང་ཆོག ངས་ཀློག་ནས་བཅོས་ཏེ་commitབྱས་ཏེ་ཁྱེད་ཀྱི་historyགཙང་མར་བཞག་གོས།'
        ]
      },
      surfer: {
        headlines: [
          'दोས། ལས་ཀ་ཅི་རེད།',
          'Waves དག་པོ་འདུག ကုဒ်བྲི་ཆོག',
          "Prompt སྟེང་တွင် hangin' ten བྱེད་ཀྱིན་ཡོད།",
          'རོགས་རམ་བྱེད་པར་སྤྲོ་བོ་འདུག bro',
          'Tide ཡར་འཛུལ། cursor མིག་གམས་བྱེད་ཀྱིན་ཡོད།'
        ],
        bodies: [
          'file ཞིག་ ཡང་ན་ bug ཞིག་ ཡང་ན་ དཀའ་པའི་ stack trace ཞིག་གཏོང་རེད། ངས་དེ་ལས་འཐོར་གོ། Clean diffs, green tests, wipeouts མེད།',
          'ཁྱེད་ཀྱི་ repo path ཡང་ན་ཁྱེད་ལ་དཀའ་སྤྲོད་བྱེད་པའི་ bug དེ་ paste བྱེད་རེད། ང་ཚོས་ནང་ལ་འཛུལ་ཏེ། བཅོས་ཏེ། ཕྱིར་ཐོན་གོ། ལག་བསྟར་ལེགས།',
          'Vibe དེ་གསུང་རེད། feature ཡང་ན་ refactor ཡང་ན་ hotfix རེད། ངས་ test བརྒྱབ་ཏེ། patch བཏུག སྤྲོ་བོ་བཞག་གོ། brah',
          'ནོར་འཁྲུལ་ཆེན་པོ་ཡིན་ནམ། ཡི་གེ་ཕྲན་བུའི་ནོར་འཁྲུལ་ལམ། ཡོངས་སུ་བསྐྱར་རྩོམ་དགོས་སམ། ཁ་ཕྱོགས་བསྟན་རོགས། ངས་ཀོཌ་ལ་བདག་སྐྱོང་བྱ་གེ། ཁྱེད་རང་བཀོད་འཇུག་ཡག་པོ་དེ་དག་དང་སྤྲོ་བོར་སྡོད།',
          'ལས་ཀའི་མིང་གསལ་རེད། ང་ཚོ་འགོ་བཙུག ངས་ཀློག་ཅིང་། བཅོས་ཅིང་། test བྱེད་དེ། dawn patrol ལས་ཀྱང་མཉམ་པའི་ commit ཞིག་བཞག་གི་ཡིན།'
        ]
      },
      teacher: {
        headlines: [
          'སློབ་ཚན་འགོ་བཙུག',
          'དེ་རིང་ང་ཚོས་ཅི་ཞིག་སློབ་དགོས།',
          'ངས་ཁྱེད་ལ་ལམ་སྟོན་བྱེད་པར་གྲ་སẵnཡོད།',
          'དྲི་བ་ཞིག་འབྲི་རོགས།',
          'གཞི་རྩའི་ནང་ནས་འགོ་བཙུག'
        ],
        bodies: [
          'file འམ་ concept འམ་ འမှားགང་རུང་ལ་དྲི་བ་འདྲིས། ངས་ བཅོས་པ་ཙམ་མ་ཟད། གནད་དོན་དེ་ཅིའི་ཕྱིར་ཡིན་པ་འགྲེལ་བཤད་བྱེད་ཅིང་ ལག་ལེན་གྱི་ an example སྤྲོད་པར་འགྱུར།',
          'Review བྱེད་པའི་ကုဒ် ཡང་ན་ debug བྱེད་པའི་ bug ཡང་ན་ འགྲེལ་བཤད་བྱེད་པའི་ concept ཞིག་ paste བྱེད་རེད། ངས་ཁྱེད་ལ་གོམ་པ་རེས་རེས་ལམ་སྟོན་བྱེད་གོ།',
          'དཀའ་ངལ་དེ་སྤྲོད་རེད། ངས་དེ་ཆ་ཤས་སུ་བགོ་བཅད་ཏེ། རེས་རེས་འགྲེལ་བཤད་བྱས་ཏེ། ཁྱེད་རང་གིས་རྗེས་མའི་དཀའ་ངལ་དེ་རང་ཉིད་ཀྱིས་སེལ་ཐུབ་པར་བྱེད་གོ།',
          'ང་ཚོས་ ကုဒ်མཉམ་དུ་ཀློག་ནས། རྩ་བ་ཅི་ཡིན་མེད་རྙེད་ཅིང་ མ་འོངས་པར་བེད་སྤྱོད་གནང་ཐུབ་པའི་ mental model ཞིག་ བཟོ་གྱི་ཡིན།',
          'Topic དེ་གསུང་རེད། ཡང་ན་ snippet དེ་ paste བྱེད་རེད། འགྲེལ་བཤད་དང་ ཚིག་གི་ diagram དང་ སྦྱོང་བརྡར་གྱི་ prompt များကိုསྒུག་གནང་།'
        ]
      },
      technical: {
        headlines: [
          'Shell བཀོད་ཡོད། Input སྒུག་བཞིན་ཡོད།',
          'Agent loop idle ཡོད།',
          'Dispatch བྱེད་པར་གྲ་སẵnཡོད།',
          'Stdin ཁ་ཕྱེ་ཡོད།',
          'Tools initialized བྱས་ཡོད།'
        ],
        bodies: [
          'Repo path, མ་ལེགས་པའི་ test, ཡང་ན་ stack trace སྤྲོད་རེད། Tools: fs, git, exec, search, patch, http',
          'ལག་ཆ་བེད་སྤྱོད་གཏོང་ཆེད་ prompt ཞིག་བཏོན། file མང་པོའི་བཅོས་པ་དང་ tests གནོན་པ་དང་ git ops དང་ web fetches ལ་རྒྱབ་སྐྱོར་བྱེད།',
          'ལས་ཀ་བྲིས། ངས་ suunn་རྩིས་བཟོ་ཞིང་ tool བེད་སྤྱོད་གཏོང་ཏེ། output བརྟག་པ་བྱེད་གོ། Logs ནང་དུ་འགྲུལ་སྤྲོད་བྱེད་ཅིང་ diffs བཅོས་པའི་སྔོན་ལ་སྤྲོད་གོ།',
          'རང་བཞིན་གྱི་སྐད་ཆ་དང་། ཡང་ན་གོ་རིམ་ལྡན་པའི་བཀའ་བཅོལ་དང་ལེན་བྱེད། རྒྱུན་ལྡན་གྱི་རིམ་པ། ཀློག → འཆར་གཞི → ཉེས་བཅོས → བརྟག་དཔྱད → སྙན་ཐོ།',
          'filesystem, terminal, git, browser, search. བཅོས་པ་དེ་འགྲེལ་བཤད་གནང་། ངས་ diffs དང་ test output སྤྲོད་གོ།'
        ]
      },
      uwu: {
        headlines: [
          'uwu རོགས་རམ་བྱེད་པར་གྲ་སẵnཡོད།',
          'openamer-san གྱིས་ཉན་ཀྱིན་ཡོད།',
          '*keyboard ཆུང་ཆུང་གི་སྒྲ་*',
          'ང་ཚོས་အတူགཅིག་པར་བཅོས་རེད།',
          'ཁྱེད་ཀྱི་མགོ་བཅོལ་བསྒུག་བཞིན་ཡོད།'
        ],
        bodies: [
          'ནོར་འཁྲུལ་ལྡན་པའི་ཡིག་ཆ་ངམ་དམིགས་ཚད་ཅིག་སྦྱར་དང་། ངས་ཀློག་པ་དང་། ཉེས་བཅོས། བརྟག་དཔྱད་བྱ་གེ། ཚང་མ་འགྱུར་ཁྱད་ཀྱི་སྟེང་རྐང་རྗེས་ཆུང་ཆུང་དང་བཅས། ཨོ་ཝོ',
          'ལས་ཀ་དེ་ teww བྱེད་རེད། ཆུང་ཆུང་ཡིན་ནའང་འགྲིག~ ངས་ clean commits དང་ gentwe refactors བྱེད་པའི་ཁས་ལེན་བྱེད་གོ། nyuu~',
          'ཁྱེད་ཀྱི་འမှားགྱི་གནས་ཚུལ་འདིར་བཞག! ངས་ཉེས་པ་པོ་བརྟག་ནས་ བཅོས་ပြီး དགའ་བའི་ test suite ཞིག་བཟོ་གོས། owo',
          'ངས་ wepo path ཡང་ན་ buggo ཞིག་སྤྲོད་རེད། ངས་དེ་ལྟ་གཟིག uwu. ကုဒ်མ་ལེགས་པར་ gwr བྱེད་ཅིང་ ཁྱེད་ལ་བྱམས་པ་ཅུང་ཡོད།',
          'ངས་ tests བརྒྱུད་ཅིང་ fiwes སྒྱུར་ནས། pwease-wook PRs ཁ་ཕྱེ་ཐུབ། མཛེས་པའི་ ཚིག་ཅིག་གསུང་  fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'དེ་རིང་ང་ཚོས་ཅི་ཞིག་གྱུར་དགོས།',
        'ཁྱེད་ཀྱི་བསམ་བློ་ལ་ཅི་ཡོད།',
        'OpenAmer གྱིས་ཅི་ལ་བལྟ་དགོས།',
        'ང་ཚོས་ག་ནས་འགོ་བཙུག་དགོས།',
        'ཅི་ལ་དོ་ attentions དགོས།'
      ],
      bodies: [
        'bug འམ་ branch འམ་ འཆར་གཏོད་འམ་ བསམ་བློ་ཐེངས་གཅིག་བཏོན། ངས་ repo དེ་བརྟག་ནས་ གསར་གཏོར་གྱི་གོམ་པ་ལེགས་པར་བཟོ་གོས།',
        'ཀྲོམ་གྱི་ཆ་ཤོར་འམ་དྲི་བ་འམ་དཀའ་གူབའི་ཆ་ཤོར་འབྲི་གནང་། ངས་བཅོས་མ་གནང་གོང་གནས་སྟངས་ལ་དཔྱད་པར་བྱེད་པའོ།',
        'ལས་ཀ་འམ་མ་འགྲུབ་པའི་ལམ་ཁ་འམ་འཆར་གཞི་མ་གྲུབ་པ་འབྲི་གནང་། ངས་དེ་ལག་ལེན་དུ་གཏོང་བར་རོགས་རམ་བྱེད་པའོ།',
        'དཀའ་གူའམ་དམིགས་ཡུལ་འམ་ཡིག་ཆ་འབྲི་གནང་། ངས་འབྲིལ་བ་དང་པོ་དཔྱད་པར་བྱས་ཏེ་གོམ་པ་རྗེས་མ་གསལ་པོ་བཟོ་བའོ།',
        'ཁྱེད་ཀྱི་གནས་སྟངས་འབྲི་གནང་། ངས་དེ་འཆར་གཞི་འམ་བཅོས་པ་ཞིག་ཏུ་བསྒྲིག་པར་རོགས་རམ་བྱེད་པའོ།'
      ]
    },
    personaMode: {
      headlines: [
        '${label} གོ་རིམ་སྤྲུལ་ལམ་སྒོ་འབར་འདུག ང་ཚོས་ཅི་ཞིག་གི་སྒེར་གནང་དགོས།',
        '${label} OpenAmer ལ་ཅི་ཞིག་མཐོང་དགོས།',
        '${label} གོ་རིམ་སྤྲུལ་ལམ་གྲ་སẵnའདུག',
        '${label} OpenAmer གྱིས་ཅི་ཞིག་སྒྲུབ་དགོས།',
        'ང་ཚོས་ག་ནས་འགོ་འཛུགས་དགོས།'
      ],
      bodies: [
        'ལས་ཀ་འམ་ཡིག་ཆ་འམ་དළའཆར་གཞི་འབྲི་གནང་། ངས་ཁྱེད་ཀྱིས་སྒྲིག་ထားཔའི་སྐད་ཆ་བེད་སྤྱོད་བཏང་སྟེ་འདིའི་མཛོད་ཁང་ནང་ལས་ལས་ཀ་བྱེད་པའོ།',
        'གནས་སྟངས་འམ་དཀའ་གူབའི་ཆ་ཤོར་འབྲི་གནང་། ངས་ཁྱེད་ཀྱིས་སྒྲིག་ထားཔའི་གཤིས་ཀ་དང་མཐུན་པར་བསྒྱུར་བའོ།',
        'དཀའ་ཚེགས་འམ་ file འམ་ བསམ་བློ་བཏོན། ངས་ཁྱེད་ཀྱིས་སྒྲིག་ထားཔའི་ personality དེའི་ལྟར་ལག་ལེན་བསྟར་གོས།',
        'ལས་དོན་དེ་འདིར་བཞག་རོགས། ངས་ལས་དེ་མཛོད་ཁང་ལ་གཞི་བཅོལ་ནས་བཞག་གེ',
        'གནས་ཚུལ་དེ་ང་ལ་སྤྲོད་རོགས། ངས་${label} ཐབས་ལམ་ནང་ལན་འདེབས་བྱ་གེ'
      ]
    }
  },
  menu: {
    file: 'ཡིག་ཆ',
    view: 'བལྟ་ཚུལ',
    agent: 'སྤྱོད་པ་པོ',
    help: 'རོགས་རམ',
    newSession: 'ལས་ཚོགས་གསར་པ',
    settings: 'སྒྲིག་བཀོད',
    sidebar: 'ཟུར་ངོས',
    fileBrowser: 'ཡིག་ཆ་བཤེར་ཆས',
    layoutEditor: 'བཀོད་སྒྲིག་རྩོམ་སྒྲིག',
    skills: 'ལག་རྩལ',
    cron: 'དུས་ཚོད་བཀོད་པའི་ལས་དོན',
    profiles: 'ངོ་བཀོད',
    agents: 'ཨེ་ཇེན་ཙ།',
    artifacts: 'བཟོ་བཀོལ།',
    keybinds: 'མཐེབ་གནོན་མྱུར་ལམ',
    about: 'OpenAmer སྐོར',
    search: 'འཚོལ།',
    language: 'སྐད་ཡིག',
    theme: 'གཟུགས་བཀོད',
    themeLight: 'གསལ་པོ',
    themeDark: 'ནག་པོ',
    themeSystem: 'མ་ལག།'
  }
})
