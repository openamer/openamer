import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// dz — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const dz = defineLocale({
  common: {
    apply: 'བཅོས་འཇུག',
    back: 'སྔོན་མོ',
    save: 'ཉོན་འགྲིན',
    saving: 'ཉོན་འགྲིན་བྱེད་གནང་…',
    cancel: 'འདུས་མེད',
    change: 'བཅོས་པ',
    choose: 'འདེབས',
    clear: 'བསྲི་གསོལ',
    close: 'ཁ་བསྡུས',
    collapse: 'མཐའ་མཇུག',
    confirm: 'ངེས་པར་འཛིན་པ',
    connect: 'སྦྲེལ་ཚིག',
    connecting: 'སྦྲེལ་ཚིག་གཞུགས་པ',
    continue: 'མུ་མཐུན་སློབ་ཅིག',
    copied: 'འཕྲི་བཏང་ཡོད',
    copy: 'འཕྲི་བཏང',
    copyFailed: 'འཕྲི་བཏང་མ་ཐུབ',
    delete: 'འཕྲེང་སྦྲོང',
    docs: 'ཡིག་ཆ',
    done: 'ཚར་སོང',
    error: 'སྐྱོད་ཆད།',
    expand: 'མཐའ་འཛིན།',
    failed: 'མིན་སྤྱོད།',
    formatJson: 'JSON གདམས་ཅན།',
    free: 'རིན་མེད།',
    loading: 'ལེན་བཞག་བྱུང་།',
    notSet: 'བསྒྲུབ་མིན།',
    refresh: 'ཡར་རྒྱས་བྱེད།',
    remove: 'འདོན་བཅོས།',
    replace: 'བརྗེད་འཇུག་བྱེད།',
    retry: 'ཡང་བསྒྱུར་བྱེད།',
    run: 'འགྲོ་བཞུགས།',
    send: 'འདོན་འཇུག་བྱེད།',
    set: 'བསྒྲུབ།',
    skip: 'འདོན་མི་འཇུག',
    update: 'གསར་དངུལ་བྱེད།',
    tryHint: term => `“${term}” ལག་ལེན་འཐེབ་ནི།`,
    on: 'སོང་ཚོགས',
    off: 'བཅུལ་སོང'
  },
  fileMenu: {
    revealFinder: 'Finder ནང་མཚོན་གསལ།',
    revealExplorer: 'File Explorer ནང་མཚོན་གསལ།',
    revealFileManager: 'ཁོག་ལས་ཀྱི་མདོག་ཁང་འགྲེམས་པ་',
    revealInSidebar: 'ཡིག་ཆ་ས་སྡོད་ནས་མདོག་སྟོན་བྱེད་པ་',
    copyPath: 'ལམ་བཞག་པ་',
    copyRelativePath: 'བརྗོད་ལམ་བཞག་པ་',
    rename: 'མཚན་བསྒྱུར་བྱེད་པ་…',
    delete: 'འཕྲལ་བསྐྱེད་པ་',
    renameTitle: 'མཚན་བསྒྱུར་བྱེད་པ་',
    renameLabel: 'མཚན་གསར་པ་',
    deleteTitle: name => `${name} བསུད་ནི།`,
    deleteBody: 'སེལ་ཤིང་ཁུའི་ནང་དུ་འཇོལ་དུ་ཕེབས་ཡོད། དེ་ནས་སླར་ཡོད་པར་གསོལ་བཏང་ཐུབ།',
    pathCopied: 'ལམ་བཞག་ཟིན།'
  },
  boot: {
    ready: 'OpenAmer དེ་བཞིན་སྤྲོ་འགྲེལ་ཆེན་སྤྱོད་ཟིན།',
    desktopBootFailedWithMessage: message => `ཌེཀ་སᱴོཔ་བུཊ་ མ་འགྲུབ་པས། ${message}`,
    steps: {
      connectingGateway: 'དེ་བཞིན་གཞུང་གི་དར་མཁའ་སྒོ་ཁམ་འབྲེལ་བཞུགས།',
      loadingSettings: 'OpenAmer ནང་དོན་བསྒྲུབ་སྣོན་བསྐྱེད་བཞུགས།',
      loadingSessions: 'རྒྱུན་ཟིན་སྐར་ཚོགས་ཤིག་སྣོན་བསྐྱེད་བཞུགས།',
      startingDesktopConnection: 'དེ་བཞིན་འབྲེལ་བ་འགོ་བཞུགས།',
      startingOpenAmerDesktop: 'OpenAmer དེ་བཞིན་སྤྲོ་འགྲེལ་ཆེན་འགོ་བཞུགས།'
    },
    errors: {
      backgroundExited: 'OpenAmer ནང་ཁུལ་ལས་ཀ་བཞག་ཟིན།',
      backgroundExitedDuringStartup: 'OpenAmer ནང་ཁུལ་ལས་ཀ་འགོ་བའི་སྐབས་ནང་བཞག་ཟིན།',
      backendStopped: 'ནང་ཁུལ་ལས་ཀ་བཀག་ཟིན།',
      desktopBootFailed: 'དེ་བཞིན་གཞུང་འགྲོ་མ་ཐུབ།',
      gatewayConnectionLost: 'གོ་ལྷན་ལ་མི་འབྲེལ་བ།',
      gatewaySignInRequired: 'གོ་ལྷན་ལ་ལག་འབུལ་ཞིན་དགོས།',
      ipcBridgeUnavailable: 'དེ་བུ་IPC bridge མི་འབྲེལ་བ།'
    },
    failure: {
      title: 'OpenAmer འགྱུར་མི་ཐུབ།',
      description:
        'གོ་ལྷན་མི་འབྲེལ་བ། མུ་མོར་འགྱུར་བྱ་བའི་ཐབས་ལ་མུ་མོར་བྱས། འདི་གི་བྱེས་བྲེས་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་མི་འབྲེལ་བ།',
      remoteTitle: 'དུས་མཐོད་གོ་ལྷན་ལ་ལག་འབུལ་ཞིན་དགོས།',
      remoteDescription:
        'ངོས་ཀྱི་དུས་མཐོད་གོ་ལྷན་གི་སེཤིན་བྱུང་བ། མི་འབྲེལ་བའི་ཐབས་ལ་ལག་འབུལ་བ། འདི་གི་བྱེས་བྲེས་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་མི་འབྲེལ་བ།',
      retry: 'མུ་མོར་བྱས།',
      repairInstall: 'ལག་འབུལ་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་འགྱུར།',
      useLocalGateway: 'དེ་བུ་གོ་ལྷན་ལ་ཉོད་བྱས།',
      gatewaySettings: 'གོ་ལྷན་གི་བྱེས་བྲེས་གཟུགས་གཞིན།',
      back: 'ལོ་འདི་ལ',
      openLogs: 'ལོག་སོ་སོ་བྱས།',
      repairHint:
        'ལག་འབུལ་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་འགྱུར་བའི་ཐབས་ལ་ལག་འབུལ་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་འགྱུར། དེ་ནི་ཉིན་མོ་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་འགྱུར་བའི་ཐབས་ལ་ཉིན་མོ་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་འགྱུར།',
      remoteSignInHint: signInLabel =>
        `སྲུང་བཅས་འབྲེལ་མེད་བྲའུ་ཟེར་བའི་ session ལས་ signing out འབད་དེ་ ${signInLabel} ཁ་ཕྱེ་གནང་། bundled backend ལུ་འགྱུར་ནིའི་དོན་ལུ་ local gateway ལག་ལེན་འཐབ་གནང་།`,
      signOutAndSignIn: 'ལག་འབུལ་ཤོར་བ། ལག་འབུལ་བ།',
      remoteFailureHint:
        'གོ་ལྷན་གི་URL བྱེས་བྲེས་གཟུགས་གཞིན་གཟུགས་གཞིན་གཟུགས་གཞིན་ལ་ལག་འབུལ་བ། དེ་བུ་གོ་ལྷན་ལ་ལག་འབུལ་བ།',
      hideRecentLogs: 'ལོག་སོ་སོ་བྱས་སུ་འགྱུར།',
      showRecentLogs: 'ལོག་སོ་སོ་བྱས་སུ་འགྱུར།',
      signedInTitle: 'ལག་འབུལ་བྱུང་།',
      signedInMessage: 'དུས་མཐོད་གོ་ལྷན་ལ་མི་འབྲེལ་བའི་ཐབས་ལ་མུ་མོར་བྱས།...',
      signInIncompleteTitle: 'ནང་འཛུལ་མ་ཆོགས་པ།',
      signInIncompleteMessage: 'དབང་རྟོགས་མིན་འགྲོལ་བར་ནང་ཁས་སུ་ལྷོད་མིང་སྒོ་མིང་དེ་སྒྲིག་ཡོད།',
      signInFailed: 'ལྷོད་མིང་མ་སྐྱེས།',
      signInToRemoteGateway: 'རྣམ་གྲོལ་གཞིའི་གཅེར་རྟེན་དུ་ལྷོད་མིང་བསྡུས།',
      signInWithProvider: provider => `${provider} ཐོག་ལས་ ནང་འཛུལ་ནི།`,
      identityProvider: 'ཁྱེད་ཀྱི་མིང་རྱུད་སྤྲོ་གཉེན་བསྡུས།'
    }
  },
  notifications: {
    region: 'བསྐུར་བའི་བྱང་རྟགས།',
    hide: 'སྦྱང་བ།',
    show: 'སྟོན།',
    more: count => `${count} ཧེང་བཀལ་ ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'ཚང་མ་བརྗིད།',
    dismiss: 'བྱང་རྟགས་འདུགས་བསྐོར།',
    details: 'ཞིབ་བཤེར།',
    copyDetail: 'ཞིབ་བཤེར་འཕྲུལ་བྱས།',
    copyDetailFailed: 'བྱང་རྟགས་ཞིབ་བཤེར་འཕྲུལ་མ་ཐུབ་པས།',
    backendOutOfDateTitle: 'ཁུག་མའི་རྟེན་སྦྱང་བའི་པ་ལས་རིང་བ།',
    backendOutOfDateMessage:
      'ཁྱེད་ཀྱི་`OpenAmer`་ཁུག་མའི་རྟེན་འདི་དང་འདི་དརྒྱུད་ཀྱི་བསྡུར་ན་རིང་བ་ཡོད་པས་འགྲིག་ལེན་མིན་ཐུབ་སྲིད་སྟེང་། དེ་གཉིས་མཐུན་སྦྱོར་ཏུ་གསོའི་བྱེད་ནས།',
    installMethodUnsupportedTitle: 'གཞིའི་བསྐར་ཐབས་མིན་འཆད་པ།',
    updateOpenAmer: '`OpenAmer` གསར་སྤོས་བྱས།',
    updateReadyTitle: 'གསར་སྤོས་སྒྲུབ་ཟིན།',
    updateReadyMessage: count => `བསྒྱུར་བཅོས་གསརཔ་ ${count}${count === 1 ? '' : 's'} འཐོབ་ཚུགས།`,
    seeWhatsNew: 'གསར་དངོས་དེ་གང་ཡིན་ལྟ་བ།',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ལ་ ELEVENLABS_API_KEY དགོས།',
      elevenLabsRejectedKey: 'ElevenLabs ཀྱིས་ API ཀློག་མི་བསྡོད་པ་ (401)།',
      gatewayAuthFailed: 'Gateway ངོ་འཕྲོད་ཉམས་ལ་སྟོད་དོན་ཡོད་བ་དང་། API_SERVER_KEY བརྟག་པ་བྱེད་དགོས།',
      methodNotAllowed:
        'དཔེར་ཀྲུང་སྤྱི་གླིང་གིས་དེའི་རེའུ་ཀེར་མི་འདོད་པ་ (405 ཚན་ཉེན་མི་བཅོས་པ)། OpenAmer Desktop ཡར་འབྲས་འགོ་བསྐྱོད་བྱེད་ཐུབ་རྗེས་བརྟག་དགོས།',
      microphonePermission: 'མཛེས་མཁན་དོན་ལུགས་སྤྱོད་མེད།',
      openaiRejectedApiKey: 'OpenAI ཀྱིས་ API ཀློག་མི་བསྡོད་པ།',
      openaiRejectedApiKeyWithStatus: status => `OpenAI གིས་ API ཀི་ མ་འཛིན་པས། (${status} invalid_api_key)།`,
      openaiTtsNeedsKey: 'OpenAI TTS ལ་ VOICE_TOOLS_OPENAI_KEY ཡང་ན་ OPENAI_API_KEY དགོས།'
    },
    voice: {
      configureSpeechToText: 'སྐད་ཡིག་འགྲེམས་བསྐྱེད་ནས་སྐད་སྒྲགས་གནང་གི་རྣམ་ལ་བཀོད་དགོས།',
      couldNotStartSession: 'སྐད་སྒྲགས་ཚོགས་འགོ་འགྲོ་མི་ཐུབ་པ།',
      microphoneAccessDenied: 'མཛེས་མཁན་ལ་འཛུལ་མེད།',
      microphoneConstraintsUnsupported: 'འདི་ལྟ་བུའི་དཔྱད་ཆས་ལ་མཛེས་མཁན་མཚོན་སྒྲུན་ཉེན་མི་འདོད་པ།',
      microphoneFailed: 'མཛེས་མཁན་མི་ཐུབ་པ།',
      microphoneInUse: 'མཛེས་མཁན་ལ་གཞན་ཡོད་པའི་ལས་ཀྱིས་སྤྱོད་བཞུགས་ཡོད།',
      microphonePermissionDenied: 'མཛེས་མཁན་དོན་ལུགས་སྤྱོད་མེད།',
      microphoneStartFailed: 'མཛེས་མཁན་དྲན་བརྒྱུད་འགོ་མི་ཐུབ་པ།',
      microphoneUnsupported: 'འདི་ལྟ་བུའི་རྟག་ཏུ་ལ་མཛེས་མཁན་དྲན་བརྒྱུད་བྱེད་མི་ཐུབ།',
      noMicrophone: 'མཛེས་མཁན་མ་རྙཱན།',
      noSpeechDetected: 'སྐད་མེད་བསྟན།',
      playbackFailed: 'སྐད་སྒྲགས་འབོལ་མི་ཐུབ་པ།',
      recordingFailed: 'སྐད་སྒྲགས་དྲན་བརྒྱུད་མི་ཐུབ་པ།',
      transcriptionFailed: 'སྐད་ཡིག་འགྲེམས་བསྐྱེད་མི་ཐུབ་པ།',
      transcriptionUnavailable: 'སྐད་བསྒྱུར་མེད་པ།',
      tryRecordingAgain: 'ཡང་བསྒྱུར་གནང་བྱེད་ཐབས།',
      unavailable: 'སྐད་འབྱེད་མེད།'
    },
    native: {
      approvalTitle: 'མནན་བཀའ་དགོས།',
      approveAction: 'མནན་འགྲོལ་གནང་བསམ།',
      rejectAction: 'འཁོར་མོས།',
      inputTitle: 'ཞུགས་ཀྱི་དགོས།',
      inputBody: 'OpenAmer ནང་ཁྱེད་ཀྱི་ལན་བསྒྱུར་བྱེད་བཞིན་འདུག',
      turnDoneTitle: 'OpenAmer བགྲུབ་ཟིན།',
      turnDoneBody: 'ལན་བསྒྱུར་གྲ་ཚང་བྱུང་།',
      turnErrorTitle: 'འཁོར་ཡུག་མ་སྒྲུབ་པ།',
      backgroundDoneTitle: 'ནང་ཞུགས་ཀྱི་ལས་ཀྱིས་བགྲུབ་ཟིན།',
      backgroundFailedTitle: 'ནང་ཞུགས་ཀྱི་ལས་ཀྱིས་མ་སྒྲུབ་པ།',
      creditsTitle: 'ཁུངས་ཀ།'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `སޮෆްཊ་ཝེར་རེནྡེརིང་ ལག་ལེན་འཐེབ་ནུག — རིམོ་ཌਿਸཔްལེ ཐོབ་ནུག (${reason})། གཟུགས་རིས་འགྱུར་བའི་དོན་ལུ་ GPU acceleration བཀག་ནུག`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ཀྱི་ཁུངས་ཀ་ཉམས་ཟིན།',
    titleProvider: provider => `ཀྲེፃིཊ་ཚང་མ་བཀོལ་ཚར་ནུག — ${provider}`,
    fallbackMessage: 'ཁྱེད་ཀྱི་ཁུངས་ཀ་ཉམས་ཟིན། མུ་ཉེན་མཐའ་བརྩམས་ཕྱིར་ཁུངས་ཀ་བསྐལ།',
    openBilling: 'ཁུངས་ཀའི་དོ་དམ་ཁ་བཞག',
    addCredits: 'ཁུངས་ཀ་བསྐལ།',
    dismiss: 'འཇོམས་པ།'
  },
  titlebar: {
    hideSidebar: 'བཞག་མེད་འཇོམས་པ།',
    showSidebar: 'སྒོ་མཐའ་མཚོན།',
    search: 'སྒྲུབ་',
    searchTitle: 'ལྟེ་བའི་ཚོགས་པ། ལྟ་ཚུལ་དང་བྱ་རྩལ་བཙལ་དྲགས།',
    swapSidebarSides: 'སྒོ་མཐའ་གཉིས་བར་བསྐྱོད།',
    swapSidebarSidesTitle: 'ལྟེ་བའི་ཚོགས་པ་དང་ཡིག་ཆ་བརྙེས་གཉིས་བར་བསྐྱོད།',
    hideRightSidebar: 'སྒོ་མཐའ་གཡས་པ་བསྐང་བ།',
    showRightSidebar: 'སྒོ་མཐའ་གཡས་པ་མཚོན།',
    muteHaptics: 'ལུས་འདུམ་མེད་དུ་བཀོད།',
    unmuteHaptics: 'ལུས་འདུམ་བེད་ཐེངས་སོན་པར་བཀོད།',
    openSettings: 'ནང་བཤགས་ཁ་ཕྱེ།',
    openStarmap: 'དྲན་གཞི་རྟེན་གྲུབ་ཐེབས།',
    openKeybinds: 'ཀྱི་རྟག་མཐའ་ཐད་ལུག།',
    layoutEditor: 'ཐད་ཀྱི་བཟོ་བཅོས་པ།',
    layoutEditorTitle: 'ཐད་ཀྱི་བཟོ་བཅོས་པ། — ⌘-click ནས་ཐད་ཀྱི་བཟོ་བཅོས་བསྲེག་པ།',
    minimize: 'ཆུང་དུ་གཏོང་བ',
    maximize: 'ཆེ་རུ་གཏོང་བ',
    closeWindow: 'ཁ་རྒྱག'
  },
  keybinds: {
    title: 'ཀྱི་རྟག་མཐའ་ཐད་ལུག།',
    subtitle: open => `བསྐྱར་སྒྲིག་འབད་ནིའི་དོན་ལུ་མགྱོགས་ཐབས་ཅིག་ལ་མནན། · ${open} གིས་པེ་ནེལ་འདི་ལོག་ཁ་ཕྱེ་འོང་།`,
    search: 'ཐད་ལུག་ཙལ་དྲགས…',
    rebind: 'བསྡི་རྟག་བསྐྱོད།',
    reset: 'དར་མ་དང་བསྲེག་ཐབས།',
    resetAll: 'ཡོངས་སུ་བསྲེག་ཐབས།',
    pressKey: 'རྟག་མཐའ་གཅིག་བསྐུལ…',
    set: 'བསྡུས',
    conflictWith: label => `“${label}” ལུ་ཡང་ བཅས་ནུག`,
    categories: {
      composer: 'རིགས་བཟོ་མཛེས་སྤྱོ',
      profiles: 'རྣམ་གཞག',
      session: 'ལས་ཚོལ',
      navigation: 'འགྲོ་བཞུགས',
      view: 'ལྟ་ཚུལ'
    },
    actions: {
      'keybinds.openPanel': 'ཁེ་དོན་སྤྱོད་ཡུལ་མསྟེན',
      'nav.commandPalette': 'ཁེ་དོན་བསྡུས་སྤྱོད་མདོག',
      'nav.commandCenter': 'ཁེ་དོན་བསྡུས་ལྟེ་གནས',
      'nav.settings': 'ཁེ་དོན་བཀྲ་ཤིས',
      'nav.profiles': 'ཁེ་དོན་རྣམ་གཞག',
      'nav.skills': 'ཁེ་དོན་བརྗོད་ནུས་ཤུལ',
      'nav.messaging': 'ཁེ་དོན་བྱིན་ཆགས',
      'nav.artifacts': 'ཁེ་དོན་རྙེད་རྟེན',
      'nav.cron': 'ཁེ་དོན་འཆར་ཐོན་ལས་ཀ',
      'nav.agents': 'ཁེ་དོན་ལས་བྱེད་མཛེས་སྤྱོ',
      'session.new': 'ལས་ཚོལ་གསར',
      'session.newTab': 'ལས་ཚོལ་གསར་ཁུག',
      'session.newWindow': 'སྒྲོམ་གསར',
      'session.next': 'ལས་ཚོལ་རྗེན',
      'session.prev': 'དེ་བྱུང་གི་སེས་ཤུལ།',
      'session.slot.1': 'སེས་ཤུལ་ 1 ལ་སོར་བརྒྱུར།',
      'session.slot.2': 'སེས་ཤུལ་ 2 ལ་སོར་བརྒྱུར།',
      'session.slot.3': 'སེས་ཤུལ་ 3 ལ་སོར་བརྒྱུར།',
      'session.slot.4': 'སེས་ཤུལ་ 4 ལ་སོར་བརྒྱུར།',
      'session.slot.5': 'སེས་ཤུལ་ 5 ལ་སོར་བརྒྱུར།',
      'session.slot.6': 'སེས་ཤུལ་ 6 ལ་སོར་བརྒྱུར།',
      'session.slot.7': 'སེས་ཤུལ་ 7 ལ་སོར་བརྒྱུར།',
      'session.slot.8': 'སེས་ཤུལ་ 8 ལ་སོར་བརྒྱུར།',
      'session.slot.9': 'སེས་ཤུལ་ 9 ལ་སོར་བརྒྱུར།',
      'session.focusSearch': 'སེས་ཤུལ་མོ་བྱེ་བ།',
      'session.togglePin': 'ད་རིན་པའི་སེས་ཤུལ་དམའ་བརྒྱུར། / དམའ་བརྒྱུར་བྱེད།',
      'workspace.newWorktree': 'གསར་པའི་ཤུལ་ལྷམ།',
      'composer.focus': 'མོད་འབུལ་ཤུལ་ལྷམ་ལ་སོར་བརྒྱུར།',
      'composer.modelPicker': 'མོད་འབུལ་ཤུལ་ལྷམ་ལ་སོར་བརྒྱུར།',
      'composer.voice': 'སྐད་འབུལ་བའི་ལས་བྱེད་བྱེད། / སྐད་འབུལ་བའི་ལས་བྱེད་བྱེད།',
      'view.toggleSidebar': 'སེས་ཤུལ་མོ་ལ་སོར་བརྒྱུར།',
      'view.toggleRightSidebar': 'ཡིག་རིགས་ལ་སོར་བརྒྱུར།',
      'view.toggleReview': 'ཡིག་རིགས་ལ་སོར་བརྒྱུར།',
      'view.showFiles': 'ཡིག་རིགས་ལ་སོར་བརྒྱུར།',
      'view.showTerminal': 'མིན་སིལ་བསྟེང་བ་བཅོས',
      'view.newTerminal': 'མིན་སིལ་གསར་པ',
      'view.nextTerminal': 'རྗེད་མིན་སིལ',
      'view.prevTerminal': 'སྔོན་མིན་སིལ',
      'view.closeTerminal': 'མིན་སིལ་སྒྲོགས་པ',
      'view.terminalSelection': 'མིན་སིལ་གསར་བཟོས་མཐའ་སྐོར་གསོལ',
      'view.closeTab': 'ཁུག་སྒྲོགས་པ',
      'view.reopenTab': 'ཁུག་སྒྲོགས་མིན་སིལ་སྐྱེས་སོ',
      'view.flipPanes': 'སུམ་ཤིང་གི་མཐའ་སྟེང་བ་བཅོས',
      'appearance.toggleMode': 'དཀར་དྲིལ་དང་སྐྱེ་མན་བསྟེང་བ་བཅོས',
      'profile.default': 'སྤྱི་བཏང་མིག་སྡུད་སུ་བཅོས',
      'profile.switch.1': 'མིག་སྡུད་དང་པོ་སུ་བཅོས',
      'profile.switch.2': 'མིག་སྡུད་གཉིས་པོ་སུ་བཅོས',
      'profile.switch.3': 'མིག་སྡུད་གསུམ་པོ་སུ་བཅོས',
      'profile.switch.4': 'མིག་སྡུད་བཞི་པོ་སུ་བཅོས',
      'profile.switch.5': 'མིག་སྡུད་ལྔ་པོ་སུ་བཅོས',
      'profile.switch.6': 'མིག་སྡུད་བཅུ་པོ་སུ་བཅོས',
      'profile.switch.7': 'མིག་སྡུད་བདུན་པོ་སུ་བཅོས',
      'profile.switch.8': 'མིག་སྡུད་བརྒྱད་པོ་སུ་བཅོས',
      'profile.switch.9': 'མིག་སྡུད་གཅིག་བརྒྱད་པོ་སུ་བཅོས',
      'profile.switch.10': 'རྣམ་ཡིག 10 ལ་སྤོས',
      'profile.switch.11': 'རྣམ་ཡིག 11 ལ་སྤོས',
      'profile.switch.12': 'རྣམ་ཡིག 12 ལ་སྤོས',
      'profile.switch.13': 'རྣམ་ཡིག 13 ལ་སྤོས',
      'profile.switch.14': 'རྣམ་ཡིག 14 ལ་སྤོས',
      'profile.switch.15': 'རྣམ་ཡིག 15 ལ་སྤོས',
      'profile.switch.16': 'རྣམ་ཡིག 16 ལ་སྤོས',
      'profile.switch.17': 'རྣམ་ཡིག 17 ལ་སྤོས',
      'profile.switch.18': 'རྣམ་ཡིག 18 ལ་སྤོས',
      'profile.next': 'རྗེས་རྣམ་ཡིག',
      'profile.prev': 'སྔོན་རྣམ་ཡིག',
      'profile.toggleAll': 'རྣམ་ཡིག་ཚང་མའི་མཐོང་སྟེགས་བསྡུས',
      'profile.create': 'རྣམ་ཡིག་གསར་བཏོན',
      'composer.send': 'འགྲོལ་བསྟན་ཐོབ',
      'composer.newline': 'ནོར་ཐིམ་སྤེལ',
      'composer.steer': 'ད་ལྟའི་སྦྱོར་ལས་འདོད་སྦྱོར',
      'composer.queue': 'འགྲོལ་བསྟན་དབུལ་བ',
      'composer.sendQueued': 'དབུལ་བའི་རྗེས་མཉམ་ཐོབ',
      'composer.mention': 'ཡིག་ཆའི་ཁང་སྟེགས་URL ལ་འཇུག',
      'composer.slash': 'སྐར་དངོས་མཚོན་མཛོད་མཚོན',
      'composer.help': 'རྒྱུག་གཞིག་བྱམས་པ',
      'composer.history': 'རྩིས་མོ་རི་ལོ་',
      'composer.cancel': 'རྩིས་མོ་བཟོད། ། མི་རུ་བྱེད་'
    }
  },
  language: {
    label: 'སྐད་',
    description: 'རོགས་སྐད་རོགས་བྱེད།',
    saving: 'སྐད་སྐྱོད་བྱེད་བྱེད་...',
    saveError: 'སྐད་སྐྱོད་བྱེད་བྱེད་ལ་མི་ཐུབ།',
    switchTo: 'སྐད་སྐྱོད་བྱེད་བྱེད་',
    searchPlaceholder: 'སྐད་སྐྱོད་བྱེད་བྱེད་...',
    noResults: 'སྐད་སྐྱོད་བྱེད་བྱེད་མི་འོང་'
  },
  settings: {
    closeSettings: 'སྐོར་བཟོད།',
    exportConfig: 'རྩིས་མོ་སྐྱོད་བྱེད་',
    importConfig: 'རྩིས་མོ་བྱེད་',
    resetToDefaults: 'རེ་སེ་དེ་བུ་',
    resetConfirm: 'རེ་སེ་རྩིས་མོ་དེ་བུ་OpenAmer དེ་བུ་?',
    exportFailed: 'རྩིས་མོ་སྐྱོད་བྱེད་མི་ཐུབ།',
    resetFailed: 'རེ་སེ་མི་ཐུབ།',
    nav: {
      providers: 'སྐྱོད་བྱེད་',
      providerAccounts: 'ལོག་',
      providerApiKeys: 'API མེ་',
      providerCustomEndpoints: 'སྣང་ཚོགས་ཁྱད་ཐོན་མི་རྟག',
      gateway: 'སྒོ་མདང་མདུན་པ',
      apiKeys: 'ལས་ཡོན་དང་སྒོ་གནང་',
      keybinds: 'ཀློག་མཁར་ཐབས་མཉེན་',
      keysTools: 'ལས་ཡོན་',
      keysSettings: 'ནང་བུ་',
      mcp: 'MCP',
      archivedChats: 'བཤར་རྒྱུད་བསྟན་འཛིན་བཤར་རྒྱུད་',
      about: 'བརྒྱུད་ཀྱི་གནས་ཚུལ་',
      billing: 'དངུལ་མི་རྒྱུན་',
      notifications: 'བརྡ་དངོས་གསལ་ཚན་',
      plugins: 'དབྱར་མཚོན་',
      groups: {
        chat: 'བརྩོད་དང་ལན་བུ།',
        connect: 'འཛུལ་བཤེར་དང་སྒྲིལ།',
        behavior: 'ལས་བྱུང་།',
        surface: 'དརྡུང་མཐུན།',
        system: 'མུན་སྒྲིལ།'
      },
      appearanceViews: {
        display: 'མཚོན་སྟོན།',
        language: 'ཡིག་སྐད།',
        pet: 'ཕན་བདེའི་ཡིག་ཆ།',
        theme: 'རྣམ་གཞག།'
      },
      modelViews: {
        main: 'གཙོ་བོའི་མས་ཞིག།',
        fallback: 'འཆར་སྐྱོང་མས་ཞིག་ཚང་མ།',
        auxiliary: 'སྒྲོན་བརྩེའི་མས་ཞིག་ཚང་མ།',
        subagents: 'ཕྲན་ཡིག་ཆ་ཚང་མ།',
        moa: 'ཡིག་ཆའི་མཉམ་ཚོགས།'
      }
    },
    plugins: {
      title: 'དབྱར་མཚོན་དེ་རེའི་ལས་ཡོན་',
      blurb:
        'འདི་ལས་ཡོན་ནང་དུ་བརྙེད་དཔེ་མཁར་བཤར་གྱི་UI་མི་རྟག་བསྐར་བ་—དེ་དག་བསྡད་དུ་ཡོད་པའམ་ `desktop-plugins` ལྟ་བུའི་ཡིག་ཆའི་ནང་ནས་བཙོང་སྟེ་(`OpenAmer` ཀྱིས་བསྐྱེད་པ་ཡིན་མིན་ལ་ཡོད་ཀྱང་)། བཅག་བསྐུར་བྱས་ན་དབྱར་མཚོན་དེ་དེ་དག་འདིར་ཟོན་འདུག དེ་ནས་བསྐྱེད་ཀྱང་བཅོས་པའི་ནང་གིས་བྱུང་།',
      count: n => `${n} གཞི་བཙུགས་འབད་ཡོད།`,
      openFolder: 'དབྱར་མཚོན་གྱི་ཡིག་ཆ་བཀོད་སྟེ།',
      rescan: 'ཡོངས་སུ་བརྙེད་དཔེ།',
      reveal: 'ཡིག་ཆ་དོ་དམ་ནང་གི་སྟོན་པ།',
      enable: 'བཅོས་ནས་འགྲོ་བ་སྟོན།',
      disable: 'བཅག་བསྐུར་བྱེད།',
      failed: 'ཉམས་པ།',
      empty: 'དེ་བྱད་མེ་ཟུམ་འབོད་བྱེད་མི་འདུག།',
      kinds: {
        bundled: 'བླངས་བུལ།',
        disk: 'དེ་བྱད་སོགས་གཞིན་།',
        runtime: 'རི་ཐོར་བྱེད་བྱེད།'
      },
      manage: 'ཨེ་ཛེནཊ་ པལགུགིན་ འཛིན་སྐྱོང་འབད།'
    },
    notifications: {
      title: 'འགྲིག་བསྐྱོད།',
      intro:
        'དེ་བྱད་མེ་ཟུམ་འབོད་བྱེད་གླེང་གཞིན་དེ་བྱད་ལས་འབོད་བྱེད་ལ་འབྲེལ་བ་མེད། དེ་བྱད་ནི་དགུང་ལ་སོགས་སུ་འདུག་པ་ཞི་ལས་དེ་བྱད་རིགས་སུ་འདུག་པ་རེ་རེ་འདུག།',
      enableAll: 'འགྲིག་བསྐྱོད་འབོད་བྱེད།',
      enableAllDesc: 'མཐུལ་འབོད་བྱེད། དེ་བྱད་བྱེད་ཤིལ་ལ་ཤིལ་བ་ལས་དེ་བྱད་ལ་གླེང་གཞིན་རེ་རེ་ཤིལ་བར་འགྱུར།',
      focusedHint: 'མུག་འབོད་བྱེད་གླེང་གཞིན་ `OpenAmer` ལ་འབོད་བྱེད་ལ་བརྟེན་པའི་སྐབས་སུ་ཤིལ་བར་འགྱུར།',
      kinds: {
        approval: {
          label: 'འབོད་བྱེད་ཤིལ་བ་འདུག།',
          description: 'འབོད་བྱེད་ཤིལ་བ་བྱེད་འདུག་པའི་གཞིན་གྱི་ཤིལ་བ་ཤིལ་བར་འགྱུར།'
        },
        input: {
          label: 'འགྲིག་བསྐྱོད་ཤིལ་བ་འདུག།',
          description: '`OpenAmer` ལ་གཞིན་གྱི་བྱེད་ཤིལ་བ་ཤིལ་བར་འགྱུར། ལོ་འབྲེལ་བ་ཤིལ་བ་ཤིལ་བར་འགྱུར།'
        },
        turnDone: {
          label: 'འབོད་བྱེད་ཤིལ་བ་འདུག།',
          description: '`OpenAmer` ལ་འབོད་བྱེད་ལ་བརྟེན་པའི་སྐབས་སུ་གཞིན་གྱི་བྱེད་ཤིལ་བ་ཤིལ་བར་འགྱུར།'
        },
        turnError: {
          label: 'གཞིན་གྱི་བྱེད་ཤིལ་བ་ཤིལ་བ་མེད།',
          description: 'གཞིན་གྱི་བྱེད་ཤིལ་བ་ཤིལ་བ་ལ་འབྲེལ་བ་ཤིལ་བ་ཤིལ་བར་འགྱུར།'
        },
        backgroundDone: {
          label: 'འབོད་བྱེད་ལ་བརྟེན་པའི་བྱེད་ཤིལ་བ་ཤིལ་བར་འགྱུར།',
          description: 'འབོད་བྱེད་ལ་བརྟེན་པའི་ཐེར་མིནལ་འབོད་བྱེད་ཤིལ་བ་ཤིལ་བར་འགྱུར།'
        },
        credits: {
          label: 'ཀྲེད་བུལ་གྱི་མོན་ཐེ་རིང་།',
          description: 'ཀྲེད་བུལ་གྱི་འབྲེག་ཐབས་བྱམས་པ་དོ་བྱས་ཤིག་པ་ཞིག་འོད་ཟེར།'
        }
      },
      test: 'མོན་ཐེ་རིང་ལ་བྱ་གཞི་བླངས།',
      testTitle: 'OpenAmer',
      testBody: 'མོན་ཐེ་རིང་གི་བྱ་བ་བྱིན་པ་བྱུང་།',
      testSent:
        'བྱ་གཞི་བླངས་བྱུང་། གཟུགས་མེད་ཤིག་ན་བྱུང་ན་，ཉེ་རིང་གི་ལོ་སོར་གྱི་མོན་ཐེ་རིང་འབྲེག་ཐབས་དང་། Focus/Do Not Disturb ལ་བྱིན།',
      testUnsupported: 'སེ་བྷེ་སེ་ལུ་མོན་ཐེ་རིང་གི་རིགས་མེད་བྱིན་པ་བྱུང་།',
      completionSoundTitle: 'མོར་ཐོན་མོའི་སྒྲ།',
      completionSoundDesc: 'ཨེ་ஜེན་ཐོར་ཟླུལ་བུར་འགྱུར་བའི་སྐེན་ལ་བྱེ་བྱུང་། རིགས་སོགས་བསྐྱེས་ཤིག་ལ་བྱིན།',
      completionSoundPreview: 'མོན་ལ་བྱིན།'
    },
    sections: {
      model: 'མོདེལ།',
      chat: 'གླེང་བུར།',
      appearance: 'ལྷོད་སྟོན།',
      workspace: 'ལོ་སོར་སོགས།',
      safety: 'སྲུང་བཤིག',
      memory: 'མེ་མོ་རིགས་སོགས་དང་། ལོ་སོར་སོགས།',
      voice: 'སྒྲ།',
      advanced: 'སྒོར་བརྒྱུད།'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop སྐེ་རིགས་སོགས།',
      config: 'ལོ་སོར་གྱི་འབྲེག་ཐབས་འཟེར་བྱེ།...',
      gateway: 'གེ་ཌྭེ་བྱེ་བྲག་།',
      keys: 'API གཟིགས་བྱེ་བྲག་།',
      mcp: 'MCP གཟིགས་བྱེ་བྲག་།',
      sessions: 'སོགས་གསར་འོར་གྱི་སེབ་བྱེ་བྲག་།'
    },
    modeOptions: {
      light: {
        label: 'ལེ་བྱེད་།',
        description: 'ལེ་བྱེད་ཟུག་གཟིགས་གཟུགས་བྱེ་བྲག་།'
      },
      dark: {
        label: 'ནུག་མོ།',
        description: 'ལེ་བྱེད་ཤིལ་བའི་ཟུག་གཟིགས་གཟུགས་བྱེ་བྲག་།'
      },
      system: {
        label: 'སེ་སྟེམ།',
        description: 'སེ་སྟེམ་གྱི་ཤིལ་བར་ལོ་བྱེ་བྲག་།'
      }
    },
    appearance: {
      title: 'ཤིལ་བར།',
      intro:
        'ཤིལ་བར་གྱི་སེབ་བྱེ་བྲག་དེ་གཞིན་དེ་ལ་དེ་གཞིན་འོད་མེད་བྱེ་བྲག་། མོད་ལ་ཤིལ་བར་བྱེ་བྲག་། ཐོད་མོ་ལ་ཤིལ་བར་བྱེ་བྲག་།',
      colorMode: 'རིག་མོ་མོད་ལ།',
      colorModeDesc: 'སྒྲུབ་པའི་མོད་ལ་འོད་མེད་བྱེ་བྲག་། གཞིན་མོད་ལ་OpenAmer ལ་ལོ་བྱེ་བྲག་།',
      toolViewTitle: 'ལེགས་སྐྱོད་ཤིལ་བར།',
      toolViewDesc: 'ཉེར་འོར་གྱི་ཐོན་མོ་ལེགས་སྐྱོད་ཤིལ་བར་བྱེ་བྲག་། ཐོན་མོ་ལེགས་སྐྱོད་ཤིལ་བར་བྱེ་བྲག་།',
      uiScaleTitle: 'UI ཤིལ་བར།',
      uiScaleDesc: (percent: number) =>
        `ཨེཔ་གཅིག་གི་ ཡིག་ letters དང་ བཀོལ་ monotonically ཚད་གཅིག་བཟོ་ནི། Cmd/Ctrl དང་ +, - དང་ 0 ཡང་ ལག་ལེན་འཐེབ་ཚུགས། ད་ལྟོར་: ${percent}%།`,
      translucencyTitle: 'མོད་ལ་ཤིལ་བར་བྱེ་བྲག་།',
      translucencyDesc: 'མོད་ལ་གང་ཟག་གི་ཤིལ་བར་མི་འོད་མེད་བྱེ་བྲག་། macOS དང་Windows མི་འོད་མེད་བྱེ་བྲག་།',
      backdropTitle: 'ཐོད་མོ་ཤིལ་བར་བྱེ་བྲག་།',
      backdropDesc: 'གླེང་མོལ་གྱི་རྒྱབ་ལོགས་ཀྱི་སྐུ་འདྲ་རི་མོ་མངོན་མེད།',
      embedsTitle: 'ཐིག་ནང་ནང་འཇུག',
      embedsDesc:
        'ཕྱུག་པོའི་སྔོན་ལྟ་རྣམས་ཕྱི་ཕྱོགས་ཀྱི་དྲ་ཚིགས་(YouTube, X, …)ལས་ཕབ་ལེན་བྱེད། དྲི་བ་ཡིས་ཁྱེད་ཀྱིས་རེ་རེ་ལ་ཆོག་མཆན་མ་སྤྲད་པའི་བར་གནས་སྐབས་རྟགས་སྟོན། རྟག་ཏུ་ཡིས་རང་བཞིན་གྱིས་ཕབ་ལེན་བྱེད། མེད་ཀྱིས་སྤྱིར་བཏང་གི་སྦྲེལ་ཐག་བཞག།',
      embedsAsk: 'དྲི་བ།',
      embedsAlways: 'རྟག་ཏུ།',
      embedsOff: 'མེད།',
      embedsReset: (count: number) =>
        `གནང་བ་བྱིན་ཡོད་པའི་ ${count} ཚུ་སླར་སྒྲིག་འབད་ ${count === 1 ? 'service' : 'services'}`,
      product: 'ཐོན་རྫས།',
      productDesc: 'མི་དང་མཐུན་པའི་ལག་ཆའི་བྱ་བ་དང་བསྡུས་པའི་སྙིང་བསྡུས།',
      technical: 'ལག་རྩལ་གྱི།',
      technicalDesc: 'ལག་ཆའི་རྒྱུ་ཆ་/གྲུབ་འབྲས་རྩ་བ་དང་རིམ་པ་དམའ་བའི་ཁྱབ་ཆོས་བཙུགས།',
      themeTitle: 'བརྗོད་གཞི།',
      themeDesc: 'ཌེསཀ་ཐོབ་ཀྱི་ཚོན་མདོག་ཐོ་ཡིག་ཁོ་ན། འདེམས་ཟིན་པའི་ཐབས་ལམ་སྟེང་དུ་བཀོལ་ཡོད།',
      themeProfileNote: profile =>
        `${profile} profile གི་དོན་ལུ་ སྲུང་བཅས་འབད་ཡོདཔ་—profile རེ་རེ་གིས་ རང་གི་ theme སྲུང་བཅས་འབདཝ་ཨིན།`,
      installTitle: 'VS Code ལས་འཇུག',
      installDesc:
        'Marketplace གི་རྒྱ་བསྐྱེད་ id (དཔེར་ན། dracula-theme.theme-dracula) འཇུག་ནས་དེའི་ཚོན་མདོག་གི་བརྗོད་གཞི་ཌེསཀ་ཐོབ་ཀྱི་ཚོན་མདོག་ཐོ་ཡིག་ཏུ་བསྒྱུར།',
      installPlaceholder: 'དཔེ་སྐྲུན་པ་.རྒྱ་བསྐྱེད',
      installButton: 'འཇུག',
      installing: 'འཇུག་བཞིན་པ…',
      installError: 'བརྗོད་གཞི་དེ་འཇུག་མ་ཐུབ།',
      installed: name => `“${name}” བཀོད་ནུག`,
      removeTheme: 'བརྗོད་གཞི་བསུབ།',
      importedBadge: 'མཐུན་འགྱུར་བྱས།',
      pet: {
        title: 'དོད་མ།',
        intro:
          'ཨེ་ལོར་བྱ་བའི་ པེ་ཊེ་རྩེད་ལོངས་སུ་ དོད་མ། ཨོ་པེ་ཨེ་མེར་གྱི་བྱ་བ་ཐམས་ཆད་ལ་རིགས་པར་འགྱུར་བ། གྲོས་བྱེད་ལ་ཤིར་བའི་སྐེ་ལ་ནི་འགྲོས་པའི་སྐེ་ལ་ཤིར་བ།',
        restartHint:
          'དོད་མ་རིན་མེད་ལ་བྱ་བའི་ མོད་འགྱུར་བྱ་དགོས། ཨོ་པེ་ཨེ་མེར་བྱ་བ་མོད་འགྱུར་བྱ་ཤིར་བ། དེ་ནས་བྱིངས་སུ་བྱིངས་སུ་བླངས་བྱ་དགོས།',
        on: 'སོན།',
        off: 'མེད།',
        scaleTitle: 'སེམ་འདོད།',
        scaleDesc: 'སེམ་འདོད་བྱ་བའི་ དོད་མ། མོད་འགྱུར་བྱ་བ། དབྱིངས་ཐམས་ཆད་ལ་རིགས་པར་འགྱུར་བ།',
        roamTitle: 'འགྲོ་བྱིངས་བྱེད།',
        roamDesc: 'དོད་མ། སྐེ་ལ་ནི་མེད་པའི་སྐེ་ལ་ནི་འགྲོ་བྱིངས་བྱེད།',
        chooseTitle: 'དོད་མ་འོན།',
        chooseDesc: 'དོད་མ་འོན་པ་ནི་དེ་ལ་བྱ་བའི་ མོད་འགྱུར་བྱ་བ། དེ་ནས་འོན་པའི་བྱ་བ།',
        searchPlaceholder: 'དོད་མ་བྱེས་འོན།',
        unreachable:
          'པེ་ཊེ་རྩེད་ལོངས་སུ་ མཐུན་འགྱུར་བྱ་བར་མི་ཤིར་བ། ཤིག་གཟིགས་བྱ་བའི་ ཤིག་གཟིགས་བྱ་བ། དེ་ནས་བྱིངས་སུ་བྱིངས་སུ་བླངས་བྱ་དགོས།',
        noMatch: query => `“${query}” དང་ མཐུན་པའི་ སྲོག་ཆུང་ ག་ཅི་ཡང་མེད།`,
        installedTag: 'མཐུན་འགྱུར་བྱས།',
        generatedTag: 'མོད་འགྱུར་བྱས།',
        countCapped: (cap, total) => `${cap} ལས་ ${total} མདངས་སུ་འདུག ། བཙལ་ནིའི་དོན་ལུ་ ཡི་གེ་བྲིས།`,
        count: n => `གཅེས་ཉར་སེམས་ཅན་ ${n}${n === 1 ? '' : 's'}།`,
        uninstall: name => `${name} བཀོག་འགོག་འབད་ནི།`,
        delete: name => `${name} བསུད་ནི།`,
        deleteTitle: name => `${name} བསུད་ནི།`,
        deleteBody: 'ཨོ་གོ་བྱ་བ་ནི་དོད་མ་དེ་ལ་ཤིར་བ། དེ་ནས་མཐུན་འགྱུར་བྱ་བར་མི་ཤིར་བ།',
        deleteConfirm: 'ཤིར་བ།',
        rename: name => `${name} མིང་བཅོས་འབད་ནི།`,
        renameTitle: 'དོད་མ་མིན་མོད་འགྱུར་བྱེད།',
        renamePlaceholder: 'དོད་མ་རྣམ་འོན།',
        renameSave: 'སོན་བྱིན།',
        exportPet: name => `${name} ཕྱིར་འདྲེན་འབད།`,
        adoptFailed: slug => `${slug} ལེན་ནི་ མ་འགྲུབ་པས།`,
        uninstallFailed: slug => `${slug} བཀོག་འགོག་འབད་ནི་ མ་འགྲུབ་པས།`,
        renameFailed: slug => `${slug} མིང་བཅོས་འབད་ནི་ མ་འགྲུབ་པས།`,
        exportFailed: slug => `${slug} ཕྱིར་སྤྲོད་འབད་ནི་ མ་འགྲུབ་པས།`,
        noneAvailable: 'ད་བྱ་བ་སེམས་དུ་བྱ་བ་མེད།',
        turnOnFailed: 'མི་ཐུ་སེམས་བྱ་བ་མེད།',
        turnOffFailed: 'མི་ཐུ་སེམས་མེ་བྱ་བ་མེད།'
      },
      themeDescriptions: {
        cyberpunk: 'ནིའན་ལག་སྔོན་ནག་སྦས་སྟེང་དང་ — མེཊྲིཀ་ཐེན་ནི་ནཱའེ',
        ember: 'དགའ་བ་དམར་ཁྲན་སྨན་དང་བྲོང་སྨན་ — བསྦར་གཉེན་ཁམ',
        midnight: 'སྔོན་ལག་ཁྱད་པར་དང་དཀར་རྫོགས་ཅན',
        mono: 'གཙང་མའི་གསེར་དམར་ཁྱད་པར — ཉུང་མཐའ་དང་གཙོ་བར་བསྡུས',
        openamer: 'ཤེལ་སྦལ་དམར་ཁྱད་པར་དང་OpenAmer ནག་ལྗོངས་ཅན',
        'openamer-2026': 'སྦྱིན་པ་མེད་པའི་ག灰色, ནག་པོའི་ཉེ་བའི་ལཱ་ཚནས, 💊 བཟོ་བཀོད་ — ༢༠༢༦ གི་གཞི་རྟེན',
        slate: 'སྤོ་ལུ་སྔོན་ཆ་ — གགᱲོམ་པ་ལགསའི་ ཐེམ་སྟེར་',
        'openamer-2027': 'ལེ་ཡར་ཅན་གྱི་ཤོག་བུའི་རས་གཞི། འོབ་སི་ཌི་ཡན་གྱི་ནག་པོ། བླུ་གི་རྟགས་གཅིག — 2027 གི་ཚད་གཞི།'
      },
      themeSearchPlaceholder: 'ཁྱོད་ཀྱི་བརྗིད་པམ་ ཡང་ན་ VS Code Marketplace ནང་ལས་འཚོལ་བགྱི',
      themeMarketplaceTag: 'VS Code Marketplace ལས་'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ཌེསྟོཌ་',
      version: value => `ཐོན་རིམ་ ${value}`,
      versionUnavailable: 'བོགས་མེད་',
      updates: 'འགྱུར་བ་',
      checkNow: 'ད་བྱ་བལ་',
      checking: 'བལ་བུ་...',
      seeWhatsNew: 'གཟིགས་སུ་གསར་བ་',
      updateNow: 'ད་བྱ་འགྱུར་',
      releaseNotes: 'རེ་ལེས་མེམོ་',
      onLatest: 'ཉོད་ལ་བོགས་ཤིགས་',
      installing: 'ད་བྱ་འགྱུར་བ་ཐོག་',
      cantUpdate: 'བྱ་བ་འདི་རང་འགྱུར་མི་ཐུ་ནེ་བུ་ནང་',
      cantReach: 'ཉོད་རྣམས་འགྱུར་བ་སེར་བུ་ལ་མི་ཐུ་',
      tapCheck: 'ད་བྱ་བལ་བྱས་འགྱུར་བ་ལ་བྱ་',
      updateReady: count => `དུས་མཐུན་གསརཔ་ཅིག་གྲ་སྒྲིག་ཡོད། (བསྒྱུར་བཅོས་ ${count}${count === 1 ? '' : 's'} ཚུད་ཡོད།)`,
      lastChecked: age => `མཇུག་མ་བརྟག་པ་ ${age}`,
      justNowSuffix: '· ད་བྱ་',
      automaticUpdates: 'རང་འགྱུར་',
      automaticUpdatesDesc: 'OpenAmer རང་འགྱུར་བ་བྱ་ཉོད་རྣམས་སེམས་',
      branchCommit: (branch, commit) => `བྲེནཅ་ ${branch} · ཀོམིཊ་ ${commit}`,
      never: 'མི་དུས་',
      justNow: 'བྱ་བུས་',
      minAgo: count => `སྐར་མ་ ${count} གི་ཧེ་མ།`,
      hoursAgo: count => `ཆུ་ཚོད་ ${count} གི་ཧེ་མ།`,
      daysAgo: count => `ཉིནམ་ ${count} གི་ཧེ་མ།`
    },
    config: {
      none: 'མེད་',
      noneParen: 'མེད་',
      builtinOnly: 'རོགས་པའི་དེ་བྱིས་',
      notSet: 'མི་བྱེ་བ་',
      commaSeparated: 'བྱོགས་བརྒྱུད་',
      loading: 'OpenAmer གོ་རིམ་མོ་བྱ་བུས་...',
      emptyTitle: 'བྱ་བུས་མེད་',
      emptyDesc: 'འདི་ལ་བྱ་བུས་མེད་',
      failedLoad: 'བྱ་བུས་མི་སྐྱེ་བ་',
      autosaveFailed: 'རོགས་པའི་ཉེ་བྱ་བུས་',
      imported: 'གོ་རིམ་མོ་བྱ་བུས་',
      invalidJson: 'མི་དོན་སྐྱེ་བའི་གོ་རིམ་',
      keepAwakeTitle: 'རོགས་པའི་ཉེ་བྱ་བུས་',
      keepAwakeDesc: 'འདི་ལ་རོགས་པའི་ཉེ་བྱ་བུས་མི་བྱ་བུས་'
    },
    credentials: {
      pasteKey: 'བྱོགས་བརྒྱུད་',
      pasteLabelKey: label => `${label} key paste འབད་གནང་`,
      optional: 'ཉེ་བྱ་བུས་',
      enterValueFirst: 'ཉེ་བྱ་བུས་',
      couldNotSave: 'ཉེ་བྱ་བུས་',
      remove: 'བྱོགས་བརྒྱུད་',
      getKey: 'གེ་བླུས་ཐོབ།',
      saving: 'ཉིན་བདག'
    },
    envActions: {
      actionsFor: label => `${label} གི་ ལཱ་གནས་ཚུ།`,
      credentialActions: 'ཡིག་དངོས་ཀྱི་ལས་བྱེད།',
      manageInKeys: '`API Keys` ནང་དོ་དམ།',
      docs: 'ཡིག་ཆ།',
      hideValue: 'གནང་བའི་ཚིག་བསྐོར་བཞག',
      revealValue: 'ཚིག་མཚོན་པོ',
      replace: 'བརྗེད་པ',
      set: 'བསྟར་བ',
      clear: 'གཙང་བ'
    },
    gateway: {
      loading: 'གཇུག་འདུས་ཀྱི་བསྒྲུབ་སྒྲིག་ལྟ་བུ་བསྐྱེད་བཞུགས།',
      unavailableTitle: 'གཇུག་འདུས་ཀྱི་བསྒྲུབ་སྒྲིག་མི་རིན་ཐོབ་ཐུབ།',
      unavailableDesc: 'དེབ་ནས་ཀློག་ཞིབ་ཀྱི་`IPC` འདུས་སྡེའི་བར་ཁ་ནས་གཇུག་འདུས་ཀྱི་བསྒྲུབ་སྒྲིག་མཚོན་མིན།',
      title: 'གཇུག་འདུས་འབྲེལ་ལམ།',
      envOverride: 'ཁོར་ཡུལ་འདུག་སྤུས།',
      intro:
        'དེང་སྐྱོང་བྱེད་ནས་`OpenAmer Desktop` ཀྱིས་རང་ཉིད་ཀྱི་ནང་གཇུག་འདུས་འདུག་བསྟར་བྱེད། འདི་ལྷ་སློབ་གྱིས་གཞན་ནས་རྩོལ་བྱེད་མང་མཛད་གཞན་ནས་ཡོད་པའམ་མཐར་ཚད་མི་འདངས་པའི་`OpenAmer` ནསྡུད་པ་ངང་དེ་བར་རྒྱུད་ཀྱི་འདུས་སྡེ་ལ་དགོངས་ནས་སྤྱོད་དགོས་སྟབས་ལ་གཞན་ནས་གཇུག་འདུས་གྱིས་བེད་སྤྱོད་གནང་རྟགས། རང་ཉིད་ཀྱི་གཞན་ནས་གཞི་གཅིག་ཐོབ་ནས་གཞི་འོད་མའི་རྒྱུ་མཚན་ཤིག་འོད་ཕྱིར་འདི་འོད་མ།',
      appliesTo: 'ཕན་སུ་བཀོལ།',
      allProfiles: 'རང་བྱུང་སྡེ་ཀྱི་བཀོད་མཆོག',
      defaultConnection: 'རང་ཉིད་ཀྱི་འདུག་སྤུས་མེད་པའི་རང་བྱུང་སྡེ་རྣམས་ཀྱི་སྔོན་འགྲོའི་འབྲེལ་ལམ།',
      profileConnection: profile =>
        `འབྲེལ་བ་འདི་ “${profile}” ཨེཀ་ཊིབ་ པྲོ་ཕའයිལ ཨིན་པའི་ སྐབས་ལུ་ ལག་ལེན་འཐེབ། བཅས་ནིའི་དོན་ལུ་ Use default gateway བདམས།`,
      envOverrideTitle: 'ཁོར་ཡུལ་ཀྱི་མཚན་ཉིན་གྱིས་དེབ་ནས་ཀློག་ཞིབ་འདིའི་ཚོགས་ལམ་ངང་བསྐྱེད་ཡོད།',
      envOverrideDesc:
        '`OPENAMER_DESKTOP_REMOTE_URL` དང་`OPENAMER_DESKTOP_REMOTE_TOKEN` གཉིས་ཀྱི་ཉིན་ཟིན་བཅོས་ནས་འདི་འོད་ཀྱི་ཉིན་ཟིན་བེད་སྤྱོད་ཆེན་མོར་སྒྲུབས།',
      modeTitle: 'འབྲེལ་སྟབས་སེམས་བཟུང་།',
      localTitle: 'ས་གཞི་བླངས་སྒོ།',
      localDesc:
        'ས་གཞི་ localhost ན་ OpenAmer backend མི་རུལ་མེད་པར་བྱེ་བྲིས།. དེ་ནི་རེ་བླུས་སུ་བྱེ་བྲིས་ཤིང་། མི་བླུང་བའི་ཐོབ་ཐོན་ལ་བརྟེན་བྱེ་བྲིས་ཤིང་།',
      inheritTitle: 'རེ་བླུས་སུ་བྱེ་བྲིས་ཤིང་།',
      inheritDesc: 'དེ་རིགས་ཀྱི་སེམས་བཟུང་། རེ་བླུས་སུ་བྱེ་བྲིས་ཤིང་།',
      remoteTitle: 'དུས་བྱེ་བླངས་སྒོ།',
      remoteDesc: 'དེ་རིགས་ desktop shell ལ་ OpenAmer backend དུས་བྱེ་བླངས་སུ་འབྲེལ་བྱེས།',
      remoteAuthHint: 'གཉིས་མི་རུལ་མེད་པར་བྱེ་བྲིས་ཤིང་། གཞན་ལ་བྱེ་བྲིས་ཤིང་།',
      cloudTitle: 'OpenAmer སྤྲིན།',
      cloudDesc: 'OpenAmer Cloud ལ་བྱ་བཟོ་གྲུབ། ཨི་མི་རུལ་མེད་པར་བྱེ་བྲིས་ཤིང་།',
      cloudSignInTitle: 'OpenAmer སྤྲིན།',
      cloudSignIn: 'OpenAmer Cloud ལ་བྱ་བཟོ་གྲུབ།',
      cloudSignedIn: 'OpenAmer Cloud ལ་བྱ་བཟོ་གྲུབ།',
      cloudNeedsSignIn: 'OpenAmer Cloud ལ་བྱ་བཟོ་གྲུབ། ཨི་མི་རུལ་མེད་པར་བྱེ་བྲིས་ཤིང་།',
      cloudSignedInDesc: 'ཨི་མི་རུལ་མེད་པར་བྱེ་བྲིས་ཤིང་། དེ་རིགས་སུ་བྱེ་བྲིས་ཤིང་།',
      cloudAgentsTitle: 'ཨི་མི་རུལ་མེད་པར་བྱེ་བྲིས་ཤིང་།',
      cloudOrgPickerTitle: 'གཞན་ལ་བྱེ་བྲིས་ཤིང་།',
      cloudOrgSelect: 'གཞན་ལ་བྱེ་བྲིས་ཤིང་།',
      cloudOrgChange: 'ཨོར་གཞིག་བཟོན།',
      cloudOrgRole: role => ` função: ${role}`,
      cloudLoadingAgents: 'ཤོས་བྱེད་ལ་བྷཱ་སེ...',
      cloudNoAgents: {
        before: 'དངུལ་ཁང་འདིར་འབྲེལ་བུ་མ་རྙེད་པ། གསར་པ་བསྐྲུན་པའི་ས་གནས་',
        linkText: 'OpenAmer དྲ་ལམ་',
        after: 'གསར་དུ་སྤྲོད།'
      },
      cloudRefresh: 'སྤྲོད་དུ་བསྐྱེད།',
      cloudConnect: 'སྦྲེལ་བཞག',
      cloudConnecting: 'སྦྲེལ་བཞག…',
      cloudDiscoverFailed: 'ཁྱེད་ཀྱི་OpenAmer Cloud འབྲེལ་བུ་ལྷན་མེད་དུ་འཇུག་མི་ཐུབ།',
      cloudConnectFailed: 'འབྲེལ་བུ་དེ་དང་སྦྲེལ་མི་ཐུབ།',
      cloudSignInFailed: 'OpenAmer Cloud ལུག་སྒྲུབ་མ་སྐྱེད།',
      cloudSignedOutTitle: 'OpenAmer Cloud ལས་འདོན་སོང་།',
      cloudSignedOutMessage: 'OpenAmer Cloud ལུག་སྒྲུབ་ཚོགས་རྫས་བཤགས་ཟིན།',
      cloudConnectedTitle: 'སྦྲེལ་འགྲེལ་བྱུང་སོང་།',
      cloudConnectedPill: 'སྦྲེལ་འགྲེལ་བྱུང་སོང་།',
      cloudConnectedTo: name => `${name} དང་ འབྲེལ་བ་བཟོ་ནུག`,
      cloudAgentProvisioning: 'མགོན་སྒྲུབ་བྱེད་བཞག…',
      cloudStatusLabel: status => `གནས་ཚད་: ${status}`,
      remoteUrlTitle: 'རིས་སའི་ཡིག་ཆ།',
      remoteUrlDesc: 'རིས་སའི་དྲངས་མཐུན་ལྟོས་ཀྱི་རྩ་ཡིག་ཆའི་གཞི་ཡིག་ཆ། ལམ་གྱི་སྔོན་འགྲོ་ཡོད། དཔེར་ན། /openamer',
      probing: 'འདི་གཱ་ཝེ་ལུག་སྒྲུབ་ཇམ་གཞན་ལུག་སྒྲུབ་གསང་དཔྱད་པ…',
      probeError: 'འདི་གཱ་ཝེ་ལ་ད་ལྟ་དཔེར་མ་ཐུབ། ཡིག་ཆ་བཙལ་བཤེར། ལུག་སྒྲུབ་ཚུགས་པ་ལུག་སྒྲུབ་གསང་སྟེར་བྱུང་སོང་།',
      signedIn: 'ལུག་སྒྲུབ་གསོལ་ཟིན',
      signIn: 'ལུག་སྒྲུབ་གསོལ',
      signOut: 'ལོག་འབུར།',
      signInWith: provider => `${provider} ཐོག་ལས་ ནང་འཛུལ་ནི།`,
      authTitle: 'འབྲུས་ཤེས།',
      authSignedInPassword:
        'དེ་གི་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      authSignedInOauth: 'དེ་གི་གཟུག་ལོ་ནི་OAuth ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      authNeedsPassword: 'དེ་གི་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      authNeedsOauth: provider =>
        `གޭཊ་ཝེའདི་ OAuth ལག་ལེན་འཐེབ། ཌེཀ་སᱴོཔ་ཨེཔ་འདི་ ཆོག་མཆན་བྱིན་ནིའི་དོན་ལུ་ ${provider} ཐོག་ལས་ ནང་འཛུལ་ནི།`,
      tokenTitle: 'སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      tokenDesc:
        'དེ་གི་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། REST ཨེ་ཝེ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      existingToken: value => `ཡོད་པའི་ ཊོ་ཀེན་ ${value}`,
      savedToken: 'སོན་བྱས།',
      pasteSessionToken: 'སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      testRemote: 'རིམ་པ་བྱེད་བྱེད།',
      saveForRestart: 'སོན་བྱས།',
      saveAndReconnect: 'སོན་བྱས། དེ་རིང་བ་ཤིན་བྱེད།',
      diagnostics: 'དེ་རིང་བ་ཤིན་བྱེད།',
      diagnosticsDesc: 'དེ་གི་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      openLogs: 'སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      incompleteTitle: 'རིམ་པ་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད།',
      incompleteSignIn: 'རིམ་པ་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      incompleteToken: 'རིམ་པ་གཟུག་ལོ་ནི་མི་མེད་ཞུན་མེད་རིང་བ་ཤིན་བྱེད། ཤོས་བྱེད་ལ་བྷཱ་སེ... སེས་ཤིན་རིང་བ་ཤིན་བྱེད།',
      incompleteSignInTest: 'བརྟག་དཔྱད་མ་བྱས་གོང་ རྒྱང་གི་ URL འཇུག་སྟེ་ ནང་བསྐྱོད་བྱེད།',
      incompleteTokenTest: 'ཚོད་རྒྱན་མཛད་སྔོན་དབྱིའི་ཡིག་ཁྲིལ་དང་དེབ་ཐོན་ཏུ་འཇུག་ནས།',
      enterUrlFirst: 'དང་པོས་དབྱིའི་ཡིག་ཁྲིལ་ཏུ་འཇུག་ནས།',
      restartingTitle: 'གཞི་འདུས་འབྲེལ་བ་འགོ་བསྐྱེད་བཞུགས།',
      savedTitle: 'གཞི་འདུས་ནང་བཤེར་ཞུགས།',
      restartingMessage:
        'OpenAmer Desktop ནི་ཞུགས་ཟིན་གྱི་ནང་བཤེར་བསྟེན་ནས་ཡང་འབྲེལ་བ་བསྐྱེད་རྒྱག — སྤྱོ་ནི་ཀྱི་སར་བཞག',
      savedMessage: 'གོངས་སུ་འགོ་བསྐྱེད་སྐབས་ལ་ཞུགས།',
      connectedTo: (baseUrl, version) => `${baseUrl} དང་ འབྲེལ་བ་བཟོ་ནུག${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'དབྱིའི་གཞི་འདུས་འབྱུང་ཐུབ།',
      signedOutTitle: 'ལསོགས་སོངས།',
      signedOutMessage: 'དབྱིའི་གཞི་འདུས་དེབ་སེལ་བསོད།',
      failedLoad: 'གཞི་འདུས་ནང་བཤེར་མ་རེན་ཐོབ་ཐུབ།',
      signInFailed: 'ལས་འཛུལ་མ་སྒྲུབ།',
      signOutFailed: 'ལསོགས་མ་སྒྲུབ།',
      testFailed: 'དབྱིའི་གཞི་འདུས་ཚོད་རྒྱན་མ་སྒྲུབ།',
      applyFailed: 'གཞི་འདུས་ནང་བཤེར་བསྟེན་ཐུབ་མ་ཐོབ།',
      saveFailed: 'གཞི་འདུས་ནང་བཤེར་ཞུགས་ཐུབ་མ་ཐོབ།',
      sshTitle: 'SSH བརྒྱུད་ནས་འབྲེལ་བ།',
      sshDesc:
        'OpenAmer ནི་དབྱིའི་མཛེས་གླིང་དུ་ SSH བརྒྱུད་ནས་འགོ་བསྐྱེད་དང་འདི་ལྟར་སྦི་ཐང་བཞུགས — འགོ་བསྐྱེད་དགོས་མེད། རང་ཉིད་བསྟེན་དགོས་མེད། འགྲོམ་ཁྲིམས་ལ་དངོས་མཚོག་ལྟར་གྱིས་ SSH ལྡན་པའི་འབྱུང་སྤྱོ་དགོས།',
      sshTrustHint: 'དང་པོས་མཚོན་གྱི་འགྲོམ་ཁྲིམས་ཀྱི་དངོས་མཚོག་བདེན་པར་གསོན་དང་བཏབ་པ། རྗེས་ནས་བསྡུས་མ་ཆོད།',
      sshHostTitle: 'འགྲོམ་ཁྲིམས།',
      sshHostDesc: 'user@host, ཡང་ན་ ~/.ssh/config ཀྱི་ Host ལས་བཟོས་པ།',
      sshHostPick: 'འགྲོམ་ཁྲིམས་ཞིག་གསུམ་ནས…',
      sshHostPickTitle: 'འགྲོམ་ཁྲིམས།',
      sshHostPickDesc: '~/.ssh/config ཀྱི་ Host ལས་བཟོས་པ། ཡང་ན་རང་ཉིད་ཏུ་འཇུག་ནས་ཡིག་ཅན་བཟོ་དགོས།',
      sshHostCustom: 'རང་ཉིད་ཏུ་འཇུག (མནན་བཅོས་བཟོ)…',
      sshUserTitle: 'ལྷུན་ཞིག',
      sshUserDesc: 'ལམ་སང་ཡིན་ན་ ~/.ssh/config ཡང་ན་དེ་རང་ཉིད་ཀྱི་ལྷུན་ཞིག།',
      sshUserPlaceholder: '~/.ssh/config ནས།',
      sshPortTitle: 'སྒོ་ཚད།',
      sshPortDesc: 'ལམ་སང་ཡིན་ན་ 22 ཡང་ན་ ~/.ssh/config ཀྱི་སྒོ་ཚད།',
      sshKeyTitle: 'ངོ་མཚར་ཡིག་ཆ།',
      sshKeyDesc: 'སྤྱི་མཚར་དངོས་མཚོག་གི་ལམ། ལམ་སང་ཡིན་ན་ ssh-agent ཡང་ན་ ~/.ssh/config།',
      sshOpenAmerPathTitle: 'OpenAmer གི་ལམ། (འཇམ་དངོས)',
      sshOpenAmerPathDesc: 'དབྱིའི་ openamer binary གི་ཡོན་ལམ། ལམ་སང་ཡིན་ན་རང་ཉིད་ངེས་འཛིན།',
      sshOpenAmerPathPlaceholder: 'རང་ཉིད་ངེས་འཛིན།',
      sshTestConnection: 'SSH ཚོད་རྒྱན།',
      sshConnect: 'འབྲེལ་བ།',
      sshButtonsHint: 'ཞུགས་ན་གོངས་སུ་འགོ་བསྐྱེད་སྐབས་ལ་བསྟེན། འབྲེལ་བ་ནི་ད་ལྟར་ཡང་འབྲེལ་བ་བསྐྱེད།',
      sshReachable: (host, platform) => `འབྲེལ་བ་ཡོད: ${host} (${platform}) — OpenAmer ཐོབ་ནུག`,
      sshIncompleteHost: 'འབྲེལ་བ་མཛད་སྔོན་ SSH འགྲོམ་ཁྲིམས་ཤིག་ཏུ་འཇུག་ནས།',
      sshErrUnreachable: 'དེ་འགྲོམ་ཁྲིམས་ལ་ SSH བརྒྱུད་ནས་འབྱུང་མ་ཐོབ། འགྲོམ་ཁྲིམས་དང་སྒོ་ཚད་དང་ཁེ་རྟེན་བརྟག་ནས།',
      sshErrAuth:
        'SSH ངོ་མཚར་མ་རེན། ལྷུན་ཞིའི་དངོས་མཚོག་ ssh-agent ནང་ཏུ་ཡལ་ནས (ssh-add) ཡང་ན་ ~/.ssh/config ནང་ IdentityFile བཟོ་ནས — OpenAmer ནི་ ssh ཀྱིས་མཐུན་མཐུན་མིན་གྱིས་འགོ་བསྐྱེད།',
      sshErrHostKey:
        'དབྱིས་མཁན་ལྡིག་གི་མགོ་ཚིག་སྟེ་དང་ཁྱད་ལས་དང་འབྱུང་། འདི་ནི་དགོས་མེད་ཡིན་བཏང་དཔྱད་ནས་ `ssh-keygen -R <host>` དང་ཡར་འབྲེལ་བཅོས།',
      sshErrNotInstalled:
        'འབྲི་མཁན་དུ་OpenAmer མིན་བསྔགས་ཟིན། དེང་ན་འདིར་བསྔགས་བསྟན་ (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) ཡང་ན་OpenAmer ལམ་གྱི་ཞིབ་བཤེར་བཅོས།',
      sshErrPlatform:
        'འབྲི་མཁན་ཀྱི་ལས་སྒྲོམ་སྤྱོད་བསྒྲུབ་མི་ཐད། OpenAmer Desktop የSSH མན་མཐའ་ལ་Linux། macOS། དང་Windows འབྲི་མཁན་ལ་བརྒྱུད་སྒྲུབ་གནང་།',
      sshErrTimeout:
        'འབྲི་མཁན་གྱི་འབྲེལ་བཅོས་ཀྱི་དུས་ཡོད་དུས་བཀག་འདུག དབྱིས་མཁན་འདི་འདུག་པའང་ཡང་ན་ནང་བཅུང་བའི་གནས་སྲིད།',
      sshErrUpdateRequired: 'OpenAmer Desktop የSSH མན་མཐའ་ནས་འབྲེལ་བཅོས་སྔོན་འབྲི་མཁན་དུ་OpenAmer གསར་དང་བཅོས།',
      sshErrUnknown: 'འབྲི་མཁན་གྱི་འབྲེལ་བཅོས་མ་སྐྱེས།'
    },
    keys: {
      loading: 'API ལྡིག་རྟགས་དང་རྒྱུ་འཇུག་བསྣ་འཛིན་བྱེད་སྟེས།',
      failedLoad: 'API ལྡིག་རྟགས་བསྣ་འཛིན་མ་སྐྱེས།',
      empty: 'འདི་རིགས་ཆའི་ནང་དུ་གང་ཡང་བཀོད་མེད།'
    },
    mcp: {
      loading: 'MCP སརྒྱུད་པ་བསྣ་འཛིན་བྱེད་སྟེས།',
      failedLoad: 'MCP སྒྲིག་གཞི་བསྣ་འཛིན་མ་སྐྱེས།',
      nameRequiredTitle: 'མཚན་བསྐུལ་དགོས།',
      nameRequiredMessage: 'འདི་MCP སརྒྱུད་པ་ལ་སྒྲིག་གཞིའི་ལྡིག་གི་གནས་བརྗོད་དགོས།',
      objectRequired: 'སརྒྱུད་པའི་སྒྲིག་གཞི་ནི་JSON ཀྱི་རྣམ་པ་ཡིན་དགོས།',
      invalidJson: 'MCP JSON གནས་ཚབ་མི་འགྲིག',
      saveFailed: 'ཉོན་འགྲུས་མ་སྐྱེས།',
      removeFailed: 'འཇོག་སེལ་མ་སྐྱེས།',
      gatewayUnavailableTitle: 'མཐའ་སྒོ་མི་འདང་།',
      gatewayUnavailableMessage: 'MCP ཡར་བསྐྱེད་གསང་སྔོན་མཐའ་སྒོ་ཡར་འབྲེལ་བཅོས།',
      reloadedTitle: 'MCP ལས་འགན་ཡར་བསྐྱེས།',
      reloadedMessage: 'གྲགས་ཤེས་ཐ་སྙད་བྱེད་ཀྱི་བརྒྱ་བཟོ་གསར་པའི་བརྒྱད་སྐབས་ལ་ལག་བསྟར་བྱེད།',
      reloadFailed: 'MCP ཡར་བསྐྱེད་མ་སྐྱེས།',
      savedTitle: 'MCP སརྒྱུད་པ་ཉོན་འགྲུས་ཟིན།',
      savedMessage: name => `MCP ལོག་བཀལ་བའི་ཤུལ་ལས་ ${name} འཇུག་འོང་།`,
      newServer: 'སརྒྱུད་པ་གསར་པ',
      reload: 'MCP ཡར་བསྐྱེད།',
      reloading: 'ཡར་བསྐྱེད་བྱེད་སྟེས།',
      emptyTitle: 'MCP སརྒྱུད་པ་གང་ཡང་མེད།',
      emptyDesc: 'MCP ལས་འགན་སྤྱོད་བསྣ་དགོས་པར་stdio ཡང་ན་HTTP སརྒྱུད་པ་ཞིག་བསྣ་འཛིན་བྱེད།',
      disabled: 'ནོར་བཀག',
      editServer: 'སརྒྱུད་པ་ཞིབ་བཤེར།',
      name: 'མཚན།',
      serverJson: 'སརྒྱུད་པའི་JSON',
      remove: 'འཇོག་སེལ།',
      saveServer: 'སརྒྱུད་པ་ཉོན།',
      test: 'འབྲེལ་བཅོས་ཚོགས་པ།',
      testing: 'ཚོགས་བྱེད་སྟེས།',
      testOk: count => `མཐུད་ཡོད་ — ལག་ཆ་ ${count}${count === 1 ? '' : 's'} འཐོབ་ཚུགས།`,
      testFailed: 'འབྲེལ་བཅོས་མ་སྐྱེས།',
      enableServer: name => `${name} སྤེལ་ནི།`,
      disableServer: name => `${name} བཀག་ནི།`,
      serverEnabled: name => `${name} ལྕོགས་ཅན་བཟོ་ཡོད་ — ལཱ་ཡུན་གསརཔ་ཚུ་ལུ་འཇུག་འོང་།`,
      serverDisabled: name => `${name} ལྕོགས་མིན་བཟོ་ཡོད་ — ལཱ་ཡུན་གསརཔ་ཚུ་ལུ་འཇུག་འོང་།`,
      toggleFailed: name => `${name} བཅོས་ནི་ མ་འགྲུབ་པས།`,
      tabServers: 'སརྒྱུད་པ་ཚང་མ།',
      tabCatalog: 'རྟགས་ཐོན།',
      catalogLoading: 'MCP རྟགས་ཐོན་བསྣ་འཛིན་བྱེད་སྟེས།',
      catalogLoadFailed: 'MCP katalog loq bzho na meyong.',
      catalogEmpty: 'Katalog de bzhag yod ma.',
      catalogInstalled: 'Install zhog.',
      catalogEnabled: 'Yen gyel.',
      catalogNeedsInstall: 'Build yong.',
      catalogInstall: 'གཞི་བཙུགས།',
      catalogInstalling: 'Install ja...',
      catalogInstallStarted: name => `${name} install འབད་དོ... ပြီးབ་ཅིན་ session གསརཔ་ཚུ་ལུ་ ལག་ལེན་འཐབ་ཚུགས།`,
      catalogInstallFailed: name => `${name} བཀོད་ནི་ མ་འགྲུབ་པས།`,
      catalogEnvPrompt: name => `${name} ལུ་ངོ་སྤྲོད་གནས་སྡུད་དགོ།`,
      catalogEnvRequired: 'Install ngaan khang khung yoden phrang gi dzong kha bzhag.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ལྕོགས་ཅན་བཟོ་ཡོད།`,
      statusConnecting: 'Jug pa...',
      statusNeedsAuth: 'Authentication yong.',
      statusError: 'Nyam',
      statusOff: 'Byed',
      allServers: 'Server kun',
      authenticatedTitle: 'Authentication zhog.',
      authenticatedMessage: (server, count) => `${server}: ལག་ཆས་ ${count}`,
      waitingForBrowser: 'Browser la bzhor...',
      authenticate: 'Authentication',
      unsavedConnect: 'Bzhang ma — `mcp.json` save tsheg jug.',
      enableTool: tool => `${tool} སྤེལ་ནི།`,
      disableTool: tool => `${tool} བཀག་ནི།`,
      noOutput: 'Output yod ma.'
    },
    model: {
      loading: 'Model configuration load ja...',
      appliesDesc: 'Khreng kho na session la apply. Active chat gyel ntshang po tsheg composer gyi model picker nge.',
      provider: 'མཁོ་སྤྲོད་པ།',
      model: 'དཔེ་དབྱིབས།',
      applying: 'Apply ja...',
      defaultsLabel: 'སྔོན་སྒྲིག།',
      reasoning: 'Gomthag',
      reasoningOff: 'Byed',
      defaultsFailed: 'Model defaults save na meyong.',
      auxiliaryTitle: 'ལྷན་ཐབས་དཔེ་དབྱིབས།',
      resetAllToMain: 'Kun zhu bzhag la main du reset.',
      auxiliaryDesc:
        'Helper tasks default par main model gyi nang gi rung. Task yod na dedicated model bzhag gyal ntshan.',
      setToMain: 'Main du bzhag',
      change: 'Gyaltsab',
      autoUseMain: 'auto · main model nge',
      providerDefault: '(མཁོ་སྤྲོད་པའི་སྔོན་སྒྲིག)',
      fallbackAdd: 'Fallback add',
      fallbackEmpty: 'Fallback model yod ma — default model nge, fail tsheg backup la phel.',
      notInCatalog: 'Provider gyi model list la ma yod — calls backup la phel nga rung.',
      tasks: {
        vision: {
          label: 'Migon',
          hint: 'པར་རིས་དབྱེ་ཞིབ།'
        },
        web_extract: {
          label: 'དྲ་རྒྱ་ནས་བཏོན་པ།',
          hint: 'ཤོག་ངོས་བསྡུས་དོན།'
        },
        compression: {
          label: 'བསྡུ་སྒྲིལ།',
          hint: 'སྐབས་དོན་བསྡུ་སྒྲིལ།'
        },
        skills_hub: {
          label: 'རིག་རྩལ་ལྟེ་གནས།',
          hint: 'རིག་རྩལ་འཚོལ་ཞིབ།'
        },
        approval: {
          label: 'ཆོག་མཆན།',
          hint: 'རིག་ནུས་རང་འགུལ་ཆོག་མཆན།'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ལག་ཆའི་འགྲུལ་ལམ།'
        },
        title_generation: {
          label: 'མཚན་བྱང་བཟོ་སྐྲུན།',
          hint: 'སྐབས་ཀྱི་མཚན་བྱང་།'
        },
        curator: {
          label: 'ཀྲུ་རེ་རེ',
          hint: 'སྐྱེས་བུའི་སྤྱོད་ལས་བྱས་པའི་སོལ་འབུལ།'
        }
      },
      moaDesc:
        'Mixture of Agents བྱིན་མིའི་འོག་ཏུ་དཔེ་ཚུ་གི་སྒོ་ནས་མངོན་པའི་མིང་བཏགས་པའི་སྔོན་སྒྲིག་ཚུ་སྒྲིག་འབད། བསྡུ་མི་དེ་འགན་འཁུར་དཔེ་ཨིན། དེ་གིས་ལག་ཆས་ཀྱི་འཁོར་སྐྱོད་གི་རིམ་པ་རེ་རེ་བཏང་ཞིང་། འཁོར་སྐྱོད་གི་གྲོན་དངུལ་མང་ཤོས་དེ་དེའི་བྱིན་མི་ལུ་བཏང་འོང་།',
      staleAux: (count, names, provider) =>
        `${count} ཟུར་ལས་འགན${count === 1 ? '' : 's'} (${names}) ད་དུང་ ${provider} ལ་འཁོར་བཞིན་ཡོད། ཁྱོད་ཀྱི་གཙོ་བོའི་མོ་ཌེལ་ལ་མིན།`,
      otherProviders: 'འབྲེལ་མཐུད་གཞན་ཚུ',
      setDefault: 'གཞི་རྟེན་བཟོ་',
      addPreset: 'སྔོན་བཀོད་སྣོན་',
      addReference: 'reference model ཐེངས་གཅིག་ བརྩི་བཅད་འབད་གནང་',
      aggregator: 'འཛོམས་བསྡུ་མི'
    },
    providers: {
      connectAccount: 'ལོག་འབུལ་ལ་བརྒྱབ།',
      haveApiKey: 'ཨེ་པི་མི་འདུག་པའི་ལོག་འབུལ་བྱེད་པ་ལེན་པ།',
      intro:
        'ལོག་འབུལ་ལ་བརྒྱབ། — ཨེ་པི་མི་འདུག་པའི་ལོག་འབུལ་བྱེད་པ་མི་འདུག། OpenAmer ནི་བྲོབ་ཐོབ་ལོག་འབུལ་བྱེད་པ་ཤིང་རི་བྲོབ་ཐོབ་ལོག་འབུལ་བྱེད་པ་བྱེད།',
      connected: 'ལོག་འབུལ་བྱས་པ།',
      collapse: 'ལྷོམ་བྱེད།',
      connectAnother: 'ལོག་འབུལ་བྱེད་ལ་བརྒྱབ།',
      otherProviders: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན།',
      disconnect: 'ལོག་འབུལ་བྱེད་སུ་བྱེད།',
      disconnectInTerminal: 'ལོག་འབུལ་བྱེད་སུ་བྱེད། (ཉིན་མོའི་སུ་བྱེད་ལོག་འབུལ་བྱེད་བྱེད།)',
      removeConfirm: provider => `${provider} བསུད་ནི།`,
      removeExternalGeneric: provider => `${provider} འདི་ རང་གི་ CLI གིས་འཛིན་སྐྱོང་འཐབ་ཨིན། དེ་ནང་ལས་རྩ་བསྐྲད་གཏང་།`,
      removeKeyManaged: provider =>
        `${provider} འདི་ API ལྡེ་མིག་ལས་རིམ་སྒྲིག་འབད་ཡོད། API ལྡེ་མིག་ཚུ་ནང་ལས་རྩ་བསྐྲད་གཏང་།`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} འབྲེལ་བ་བཅད་ནི། འདི་གིས་ ཊེར་མི་ནཱལ ནང་ “${command}” ལག་ལེན་འཐེབ་སྟེ་ ལག་ཆ་བསུད་ནི།`,
      removeTerminalRunning: provider => `ཊེར་མི་ནཱལ ནང་ ${provider} འབྲེལ་བ་བཅད་ནི་ ལཱ་འབད་དོ...`,
      removedTitle: 'ལོག་འབུལ་བྱེད་བྱས་པ།',
      removedMessage: provider => `${provider} རྩ་བསྐྲད་བཏང་ཡོད།`,
      failedRemove: provider => `${provider} བསུད་ནི་ མ་འགྲུབ་པས།`,
      noProviderKeys: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་ཨེ་པི་མི་འདུག་པའི་ལོག་འབུལ་བྱེད་པ་མི་འདུག།',
      searchKeys: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་བྱེད་ཤིང་...',
      noKeysMatch: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་ཤིང་རི་བྲོབ་ཐོབ་ལོག་འབུལ་བྱེད་རིགས་གཞིན་མི་འདུག།',
      localEndpoint: {
        title: 'ལོག་འབུལ་བྱེད་ལོག་འབུལ་བྱེད་རིགས་གཞིན་ལོག་འབུལ་བྱེད་རིགས་གཞིན།',
        description:
          'OpenAmer ནི་བྲོབ་ཐོབ་ལོག་འབུལ་བྱེད་རིགས་གཞིན་ཤིང་རི་བྲོབ་ཐོབ་ལོག་འབུལ་བྱེད་རིགས་གཞིན་ལོག་འབུལ་བྱེད་རིགས་གཞིན་བྱེད།'
      },
      loading: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་བྱེད་ཤིང་...'
    },
    sessions: {
      loading: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་བྱེད་ཤིང་...',
      archivedTitle: 'ལོག་འབུལ་བྱེད་རིགས་གཞིན་བྱེད་ཤིང་...',
      archivedIntro:
        'མཛོད་དུ་བཅུག་པའི་ཁ་བརྗོད་རྣམས་ཟུར་ཕྱོགས་ཐོ་ཡིག་ནས་གབ་ཡོད་ཀྱང་། དེ་ཚོའི་འཕྲིན་དོན་ཚང་མ་ཉར་ཡོད། ཟུར་ཕྱོགས་ཐོ་ཡིག་ནང་གི་ཁ་བརྗོད་ཅིག་ལ་ Ctrl/⌘-click བྱས་ན་མཛོད་དུ་འཇུག་ཐུབ།',
      emptyArchivedTitle: 'གཏན་འཇགས་བྱས་པ་གང་ཡང་མེད',
      emptyArchivedDesc: 'ཁ་བརྡ་ཞིག་གཏན་འཇགས་བྱས་ན་འདིར་སྦས་ཡོང་།',
      unarchive: 'གཏན་འཇགས་ལས་ཕྱིར་འདོན',
      deletePermanently: 'གཏན་ནས་བསུབ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'སླར་གསོ་བྱས',
      deleteConfirm: title => `“${title}” རྟག་བརྟག་གི་ དོན་ལུ་ བསུད་ནི། འདི་ སླར་བསྐྱར་ འབད་མི་ཚུགས།`,
      autoArchiveTitle: 'རང་བཞིན་གྱིས་ཡུན་རིང་མ་བེད་པའི་ཁ་བརྡ་གཏན་འཇགས',
      autoArchiveDesc:
        'ཁྱེད་ཀྱིས་ཡུན་རིང་བེད་སྤྱོད་མ་བྱས་པའི་ཁ་བརྡ་རང་བཞིན་གྱིས་གཏན་འཇགས་བྱེད། སྔོན་འཇོག་བྱས་པའི་ཁ་བརྡ་ནམ་ཡང་གཏན་འཇགས་མི་བྱེད་ལ། གང་ཡང་བསུབ་མི་བྱེད། གཏན་འཇགས་བྱས་པའི་ཁ་བརྡ་འདིར་སྤོ་རྒྱུ་ཙམ་ཡིན།',
      autoArchiveDaysLabel: 'རྗེས་སུ་གཏན་འཇགས',
      autoArchiveDaysUnit: 'འཇུག་མེད་ཀྱི་ཉིན་',
      autoArchiveFailed: 'རང་འགྲོ་བསྐར་བློས་བསྡུས་མི་ཐུབ་པ།',
      defaultDirTitle: 'སྤྱིའི་གཞི་རྩའི་མཐའ་སྔོན།',
      defaultDirDesc: 'གཞན་མཐའ་སྔོན་མ་བསྟེན་ན། རང་ཉིན་གསར་པ་ཚང་མ་འདིར་འགྲོ་། ཁྱིམ་གཞིར་བསྟེན་ན་མཐའ་སྔོན་འདིས་མེད་ན།',
      defaultDirUpdated:
        'སྤྱིའི་གཞི་རྩའི་མཐའ་སྔོན་བསྡུས་ཟིན། ཡིན་ནས་བརྗོད་ཆ་སྟེན་དགོས་བསྟེན་དུ་(Ctrl/⌘+N)འགྲོ་བཞུགས་གསར་པ་བསྟེན།',
      defaultsTo: label => `སྔོན་སྦྱངས་ ${label} ལུ་ བཟོ་ནུག`,
      change: 'བསྟེན།',
      choose: 'འདེས་བསྟེན།',
      clear: 'གཙང་བ།',
      notSet: 'བསྟེན་མེད།',
      failedLoad: 'བསྐར་བློས་ཟིན་པའི་སྐར་བཞག་ལ་ནང་འཁོར་མི་ཐུབ་པ།',
      unarchiveFailed: 'བསྐར་བློས་འདོད་མི་ཐུབ་པ།',
      deleteFailed: 'བསྐར་འགྲོ་མི་ཐུབ་པ།',
      updateDirFailed: 'སྤྱིའི་གཞི་རྩའི་མཐའ་སྔོན་བསྡུས་མི་ཐུབ་པ།',
      clearDirFailed: 'སྤྱིའི་གཞི་རྩའི་མཐའ་སྔོན་གཙང་མི་ཐུབ་པ།'
    },
    toolsets: {
      loadingConfig: 'བསྒྲུབ་སྒྲུབ་ཀྱི་རྒྱུ་མ་འགྲོ་བཞུགས་གི་ཡོད།',
      savedTitle: 'དངོས་འགྲུལ་ཉེན་བསྡུས།',
      savedMessage: key => `${key} དུས་མཐུན་བཟོ་ཡོད།`,
      removedTitle: 'དངོས་འགྲུལ་ཉེན་བསྐར།',
      removedMessage: key => `${key} བཏོན་གཏང་ཡོད།`,
      failedSave: key => `${key} ཉར་བཅུག་བཞག་ནི་ མ་འགྲུབ་པས།`,
      failedRemove: key => `${key} བསུད་ནི་ མ་འགྲུབ་པས།`,
      failedReveal: key => `${key} སྟོན་ནི་ མ་འགྲུབ་པས།`,
      removeConfirm: key => `.env ལས་ ${key} བསུད་ནི།`,
      set: 'བསྟེན།',
      notSet: 'བསྟེན་མེད།',
      selectedTitle: 'འབྲེལ་སྤྱན་མས་གསུམས་འདུས།',
      selectedMessage: provider => `${provider} ད་ལྟོ་ཤུགས་ལྡན་ཡོད།`,
      failedSelect: provider => `${provider} བདམ་ནི་ མ་འགྲུབ་པས།`,
      failedLoad: 'ལས་ཡོན་གྱི་བསྒྲུབ་སྒྲུབ་ལ་ནང་འཁོར་མི་ཐུབ་པ།',
      noProviderOptions:
        'འདིའི་ལས་ཚན་ལ་ཞབས་འདེབས་ཁང་གི་རྣམས་མེད། འདང་ངེས་གསོལ་བའི་ད་ལྟའི་བཀོད་སྒྲིག་ལ་ལས་ཀྱིས་འགྲོ་ཐུབ།',
      noProviders: 'འདིར་ཞབས་འདེབས་ཁང་གཅིག་ཀྱང་མེད།',
      ready: 'ཡོངས་སུ་གྲ་ཚང་ཡིན།',
      needsSignIn: 'སྤྱི་འཇུག་དགོས།',
      needsSetup: 'བཀོད་སྒྲིག་དགོས།',
      openamerIncluded:
        'ཨོཾ་ཨ་མེར་རྒྱལ་ཡོད་ཀྱིས་བཅུག་ཡིན། — སྐར་འགྱོད་ཆེན་བྱེད་པར་ཨོཾ་ཨ་མེར་པརྟལ་ལ་སྤྱི་འཇུག་གིས་སྤྱོད་དགོས།',
      openamerAuthNeededTitle: 'ཨོཾ་ཨ་མེར་པརྟལ་ལ་སྤྱི་འཇུག',
      openamerAuthNeededMessage: provider =>
        `${provider} སྲུང་ཡོད། ཨིན་རུང་ OpenAmer འཛུལ་སྒོ་ནང་ནང་བསྐྱོད་མ་འབད་ཚུན་ ཤུགས་ལྡན་མི་འགྱུར།`,
      openamerAuthSignIn: 'སྤྱི་འཇུག',
      openamerAuthDoneTitle: 'ཨོཾ་ཨ་མེར་པརྟལ་མཐུན་སྦྱོར་བྱས་ཡོད།',
      openamerAuthDoneMessage: 'ཨོཾ་ཨ་མེར་རྒྱལ་ཡོད་ཀྱི་ནང་གི་བསྡུར་མཉེས་ཚང་འདུག་བྱེད་ཡོད།',
      openamerAuthFailed: 'ཨོཾ་ཨ་མེར་པརྟལ་ལ་སྤྱི་འཇུག་མཐར་ཐུག་མཛད་མ་ཐུབ།',
      noApiKeyRequired: 'API ཉེ་གནས་མི་དགོས།',
      postSetupHint: step =>
        `བེཀ་ཨེནཌ་འདི་ ཐེངས་གཅིག་ བཀོད་ནི་ དགོཔས། (${step}) འདི་ མཅིན་འདི་ལུ་ ལཱ་འབད་ནི་ ཨིན། སྐར་མ་ འགའ་ཅིག་ འགོར་སྲིད།`,
      postSetupInstalledHint: 'བསྡུག་ཟིན་པ། གསལ་མི་འབྱུང་བ་ཙམ་བཀོད་སྒྲིག་བསྐྱར་འགྲོ་དགོས།',
      postSetupRun: 'བཀོད་སྒྲིག་འགྲོ',
      postSetupRerun: 'བཀོད་སྒྲིག་བསྐྱར་འགྲོ',
      postSetupInstalled: 'བསྡུག་ཟིན་པ',
      postSetupRunning: 'བསྡུག་བཞཊ…',
      postSetupStarting: 'འགོ་བ་འགྲོ…',
      postSetupCompleteTitle: 'བཀོད་སྒྲིག་ཚང་འགྲིག',
      postSetupCompleteMessage: step => `${step} གཞི་བཙུགས་འབད་ཡོད།`,
      postSetupErrorTitle: 'བཀོད་སྒྲིག་ནང་ནས་འཁྱད་ཁི་བྱུང་བའི་ནང་འགྲིག',
      postSetupErrorMessage: step => `${step} ལོག་ བརྟག་ནི།`,
      postSetupFailed: step => `${step} སੈཊ་ཨེཔ་ ལཱ་འབད་ནི་ མ་འགྲུབ་པས།`,
      webSearchActive: backend => `འཚོལ་ཞིབ། ${backend}`,
      webExtractActive: backend => `ཕྱིར་འཐེན་: ${backend}`,
      webCapabilityUnset: 'བསྟེན་མེད',
      webUseForSearch: 'སྟོབས་ལ་སྤྱོད་སྤྱོད',
      webUseForExtract: 'འདོམས་ལ་སྤྱོད',
      webUsedForSearch: 'སྟོབས་ཀྱི་མཚན་སྦལ་ཁུག',
      webUsedForExtract: 'འདོམས་ཀྱི་མཚན་སྦལ་ཁུག',
      webCapabilitySelectedMessage: (provider, capability) =>
        `ད་ལས་ ${provider} གིས་ཝེབ་ ${capability} འཛིན་སྐྱོང་འབདཝ་ཨིན།`,
      failedSelectCapability: provider => `${provider} བཟོ་ནི་ མ་འགྲུབ་པས།`,
      loadingModels: 'དཔེ་མཚོན་ཀྱི་སྡེཌ་ཚོགས་བཀོད་བསྐྱེད་བྱེད་བཞུགས།',
      modelSectionTitle: 'དཔེ་མཚོན',
      modelCount: count => `${count} དཔེ་ཚད་${count === 1 ? '' : 's'}`,
      modelInUse: 'སྤྱོད་སྤྱོད་ཡོད',
      modelDefault: 'སྤྱི་བཏང',
      modelInactiveHint: 'འདི་མཚན་སྦལ་ཁུག་གསུམ་དུ་གསུངས་ནས་དཔེ་མཚོན་བསླར་བསྟེན།',
      modelSelectedTitle: 'དཔེ་མཚོན་གསུངས་ཟིན',
      modelSelectedMessage: model => `${model} འདི་ལཱ་ཡུན་གསརཔ་ཚུ་ལུ་འཇུགཔ་ཨིན།`,
      failedSelectModel: model => `${model} བདམ་ནི་ མ་འགྲུབ་པས།`,
      terminalBackend: {
        sectionTitle: 'ལས་བསྟུངས་ཀྱི་མཚན་སྦལ་ཁུག',
        loading: 'ལས་བསྟུངས་ཀྱི་མཚན་སྦལ་ཁུག་བརྟག་སྟངས…',
        failedLoad: 'དྲིལ་ཐང་མཚན་སྦལ་ཁུག་དག་ལྟ་བུ་བཀོད་མི་ཐུབ',
        ready: 'སྦྲ་མོ',
        needsSetup: 'བསྒྲུབ་ཅན་དགོས',
        unavailable: 'མི་འདོད',
        inUse: 'སྤྱོད་སྤྱོད་ཡོད',
        selectedTitle: 'མཚན་སྦལ་ཁུག་གསུངས་ཟིན',
        selectedMessage: backend =>
          `ད་ལས་མཐའ་སྣེའི་བཀོད་རྒྱ་ཚུ་ ${backend} བརྒྱུད་དེ་གཡོག་བཀོལཝ་ཨིན། ལཱ་ཡུན་གསརཔ་ཚུ་ལུ་འཇུགཔ་ཨིན།`,
        failedSelect: backend => `${backend} གདམ་ཁ་རྐྱབ་མ་ཚུགས།`,
        needsSetupHint:
          'ད་ལྟའི་མཚན་སྦལ་ཁུག་འདུག གསུངས་ཐུབ་ཀྱིས— བསྒྲུབ་ཅན་ཚོགས་མཇོག་མི་ཐུབ་བར་ཁང་གི་བསྟེན་ནས་འགྲོ་མི་ནུས།'
      }
    },
    customEndpoints: {
      title: 'ཁྱད་ཐོན་མཐའ་སྒྲོན་ཁང་།',
      delete: 'མཐའ་སྒྲོན་ཁང་འཕེལ།',
      emptyTitle: 'ཁྱད་ཐོན་མཐའ་སྒྲོན་ཁང་མེད།',
      emptyDesc: 'འོང་སྙན་དང་མཐུན་མཐའ་སྒྲོན་ཁང་ཤོག་འདིར་བསྣན་བཏང་།',
      providerId: 'འཕྲིན་སྒྲུབ་ངོ་མཚར།',
      endpointUrl: 'མཐའ་སྒྲོན་ཁང་ཡིག་ཆ།',
      defaultModel: 'སྤྱི་བསྡུར་མས་ཞིག།',
      apiKey: 'API སྒྲིལ།',
      useForNewChats: 'བརྩོད་གསར་པ་ཚང་མར་བེད་སྤྱོད།',
      discover: 'མਾདེལ་ཚར་བཤེར་ནི',
      newEndpoint: 'མཐའ་མཇུག་གསརཔོ'
    },
    computerUse: {
      checking: 'གློག་ཀླད་བེད་སྤྱོད་གནས་སྟངས་བརྟག་དཔྱད་འབདཝ་ཨིན',
      installHint:
        'འདི་ machine འདི་ ལག་ལེན་འཐབ་ནིའི་དོན་ལུ་ འོག་ལུ་ cua-driver backend སྒྲིག་བཀོད་ (Install) འབད་གནང་།',
      screenRecording: 'ས་བཅད་རికޯཌིང་',
      driverHealth: 'ཌྲ་ཨ་བར་གྱི་གནས་སྟངས',
      ready: 'གློག་ཀླད་བེད་སྤྱོད་གྲ་སྒྲིག་འབད་ཚར་ཅི། ཨེ་ཇེན་ཊ་ལུ་ ཨེཔ་བཟུང་ནི་དང་ ཀླིཀ་འབད་ནིའི་དོན་ལུ་ རེ་བ་འབད་ག'
    },
    uninstall: {
      dangerZone: 'ཉེན་ཁ་ཡོད་པའི་ས་ཁྱོམ',
      confirm: 'བཤུད་འདོན་ངེས་བདེན',
      action: 'OpenAmer བཀོལ་སྤྱོད་མེདཔར་བཟོ་ནི',
      guiTitle: 'Chat GUI རྐྱེན་ཅིག་བཀོལ་སྤྱོད་མེདཔར་བཟོ་ནི',
      guiDesc:
        'ཌེស្ཀ་ཐོབ་ཨེཔ་འདི་ བཀོལ་སྤྱོད་མེདཔར་བཟོ་ནི། OpenAmer ཨེ་ཇེན་ཊ་དང་ ཁྱོད་ཀྱི་སྒྲིག་བཀོད་ ལྷག་ཅད་ཚུ་ བཞག་འབདཝ་ཨིན',
      guiConsequence: 'desktop Chat GUI (app འདི་དང་ དེའི་ data ཚུ་)',
      liteTitle: 'GUI དང་ agent uninstall འབད་ མགོ་-data ཚུ་ སྲུང་བཅས་འབད་གནང་',
      liteDesc:
        'ཨེཔ་དང་ OpenAmer ཨེ་ཇེན་ཊ་བཀོལ་སྤྱོད་མེདཔར་བཟོ་ནི འབདཝ་ད་ མ་འོངས་པ་ལུ་ སྒྲིག་བཀོད་ ལྷག་ཅད་ དང་ གསང་བའི་གནས་ཚུ་ བཞག་འབདཝ་ཨིན',
      liteConsequence: 'Chat GUI དང་ OpenAmer ཨེ་ཇེན་ཊ་ (སྒྲིག་བཀོད་ ལྷག་ཅད་ དང་ གསང་བའི་གནས་ཚུ་ བཞག་འབདཝ་ཨིན)',
      fullTitle: 'ག་ཅི་ར་ བཀོལ་སྤྱོད་མེདཔར་བཟོ་ནི',
      fullDesc:
        'app དང་ agent དེ་ལས་ user data ག་ཅི་ར་—config, chats, scheduled jobs, secrets, logs ཚུ་ ག་ཅི་ར་ བརྗོད་གནང་།',
      fullConsequence: 'ག་ཅི་ར་—Chat GUI, OpenAmer agent, དེ་ལས་ ཁྱོད་ཀྱི་ config, chats, secrets, དང་ logs ཚུ་ ག་ཅི་ར་'
    },
    billingUi: {
      threshold: 'ཚད་གཞི',
      thresholdAria: 'རང་འགུལ་བསྐྱར་ཁ་སྐོང་གི་ཚད་གཞི',
      reloadTo: 'བསྐྱར་བཀོམ་ནིའི་དོན་ལུ་',
      reloadToAria: 'རང་འགུལ་བསྐྱར་ཁ་སྐོང་གི་བསྐྱར་འཇུག་ཚད',
      turnOffQuestion: 'auto-refill བཀག་ནི་ ཨིན་ན? ',
      turnOff: 'བཀག་འགོག་འབད་',
      disable: 'བཀག་འཇུག',
      openVerification: 'དཔྱད་དངོས་ངེས་འཛིན་ཤོག་འབྱེད',
      dismiss: 'འཇོལ་བ',
      waiting: 'དཔྱད་དངོས་ངེས་འཛིན་ལས་སྒྲིལ་མིང་བསྒྱངས་ཡོད།',
      verifyToContinue: 'མུ་མཐུན་སྦྱོར་བར་དཔྱད་དངོས་ངེས་འཛིན་བྱེད',
      openPortal: 'སྒྲོན་ཁང་འབྱེད',
      currentPlan: 'ད་ལྟའི་འཆར་གཞི་བཞག',
      scheduled: 'འཆར་གཞི་བཞག',
      downgrade: 'ཆེ་དམ་ཉམས་ལ་ལེགས',
      backToBilling: 'དངོས་རྩལ་ལ་ལོག',
      plans: 'འཆར་གཞི་ཚོགས',
      noPlans: 'ད་ལྟར་འཆར་གཞི་གཞན་ལ་བསྱར་བར་མེད།',
      tryAgain: 'ཡང་བསྐྱར་ཚོགས'
    },
    memoryProvider: {
      loadFailed: error => `མཚོགས་ལམ་འདེབས་ཚད་ལྷན་ཌག་མ་ཐོབ་ཐུབ: ${error}`,
      retry: 'ཡང་བསྐྱར་ཚོགས',
      loading: 'མཚོགས་ལམ་འདེབས་ཚད་ལྷན་ཌག་བསྐྱར་འཇུག་ཡོད།',
      settingsTitle: label => `${label} སྒྲིག་བཀོད།`,
      pillSet: label => `${label} སྒྲིག་ཟིན།`,
      pillUnset: label => `${label} སྒྲིག་མེད།`,
      fullConfig: 'མཐའ་སྡོམ་ཚང་མ།'
    }
  },
  skills: {
    tabSkills: 'ལས་ཡོན་ཚན་རིགས།',
    tabToolsets: 'ལས་ཡོན་ལྟེ་བ།',
    tabMcp: 'MCP',
    tabHub: 'ལྟེ་བའི་ཁང་སྟོན་ལ་བལྟ།',
    all: 'ཚང་མ།',
    searchSkills: 'ལས་ཡོན་ཚན་རིགས་བཙལ།',
    searchToolsets: 'ལས་ཡོན་ལྟེ་བ་བཙལ།',
    refresh: 'ལས་ཡོན་ཚན་རིགས་གསར་སྟེན།',
    refreshing: 'ལས་ཡོན་ཚན་རིགས་གསར་བསྟེན་གི་ཡོད།',
    loading: 'ནུས་པ་ཚང་མ་ལ་ནང་འཁོར་བཞུགས་གི་ཡོད།',
    noSkillsTitle: 'ལས་ཡོན་ཚན་རིགས་མ་རྙེད།',
    noSkillsDesc: 'ཕྱོགས་ཡུལ་ཕུང་སྲ་བཙལ་བ་ཡང་ན་སྣ་ཚོགས་ཀྱི་དབྱི་རྒྱུ་གཞན་ཞིག་བཙལ་དགོས།',
    noToolsetsTitle: 'ལས་ཡོན་ལྟེ་བའི་ཚོགས་བསྡུས་མ་རྙེད།',
    noToolsetsDesc: 'ཕྱོགས་ཡུལ་ཕུང་སྲ་བཙལ་བ་ཡང་ན་བཙལ་དགོས།',
    noDescription: 'འདུས་ཞིག་བསྟན་བཅོས་མེད།',
    configured: 'བསྒྲུབ་ཟིན།',
    needsKeys: 'དབུག་སྒྲུལ་དགོས་ཡོད།',
    visionModelHint:
      'ལྟ་རྒྱེ་ཡོན་ལ་ཁྱེད་ཀྱི་དངོས་འགྲུལ་སྟེན་བསྒྲུབ་སྒྲུབ་འོས་སྤྱོད། མིང་མཐའ་འདོད་མཁན་གྱི་རིགས་འདིར་མིན་པར་འདིར་འདེས་གསུམས་གཏོང་བ་ཡིན།',
    visionModelLink: 'བསྒྲུབ་སྒྲུབ་ནང་ལྟ་རྒྱེ་ཡོན་འདེས་བསྟེན།',
    toolsetsEnabled: (enabled, total) => `ལག་ཆས་སྡེ་ཚན་ ${enabled}/${total} ལྕོགས་ཅན་བཟོ་ཡོད།`,
    configureToolset: label => `${label} རིམ་སྒྲིག་འབད།`,
    toggleToolset: label => `${label} ལག་ཆས་སྡེ་ཚན་ཨོན་ཨོཕ་འབད།`,
    skillsLoadFailed: 'རྩལ་ནུས་འདྲེན་མ་ཐུབ',
    toolsetsRefreshFailed: 'ལག་ཆའི་ཚོགས་གསར་སྒྱུར་མ་ཐུབ',
    skillEnabled: 'རྩལ་ནུས་སྤྱོད་ཆོག',
    skillDisabled: 'རྩལ་ནུས་སྤྱོད་མི་ཆོག',
    toolsetEnabled: 'ལག་ཆའི་ཚོགས་སྤྱོད་ཆོག',
    toolsetDisabled: 'ལག་ཆའི་ཚོགས་སྤྱོད་མི་ཆོག',
    appliesToNewSessions: name => `${name} འདི་ལཱ་ཡུན་གསརཔ་ཚུ་ལུ་འཇུགཔ་ཨིན།`,
    failedToUpdate: name => `${name} དུས་མཐུན་བཟོ་མ་ཚུགས།`,
    sortMostUsed: 'བེད་སྤྱོད་མང་ཤོས',
    sortAlpha: 'ཀ–ཨ',
    sortMostUsedDesc: '↓ བེད་སྤྱོད་མང་ཤོས',
    sortLeastUsedAsc: '↑ བེད་སྤྱོད་ཉུང་ཤོས',
    enableAll: 'ཚང་མ་སྤྱོད་ཆོག',
    disableAll: 'ཚང་མ་སྤྱོད་མི་ཆོག',
    disableUnused: 'བེད་མ་སྤྱོད་པ་སྤྱོད་མི་ཆོག',
    bulkUpdated: count => `ལཱ་ཡུན་གསརཔ་ཚུ་གི་དོན་ལུ་ ${count} ${count === 1 ? 'item' : 'items'} དུས་མཐུན་བཟོ་ཡོད།`,
    bulkNoChange: 'བསྒྱུར་བཅོས་བྱ་རྒྱུ་མེད།',
    usageCount: count => `ཐེངས་ ${count} ལག་ལེན་འཐབ་ཡོད།`,
    provenance: {
      agent: 'སྦྱངས་ཟིན།',
      bundled: 'ནང་འཁོད།',
      hub: 'ལྟེ་གནས།'
    },
    emptyNoneFound: noun => `${noun} མ་ཐོབ།`,
    emptyNothingMatches: query => `“${query}” དང་མཐུན་མི་ག་ནི་ཡང་མིན་འདུག།`,
    emptyNoneAvailable: noun => `ད་ལྟོ་ ${noun} ག་ནི་ཡང་མི་འཐོབ།`,
    changesApplyNewSessions: 'འགྱུར་བཅོས་དེ་དག་གསར་པའི་ཚོགས་ཐེངས་ལ་འཇུག་ངེས།',
    skillUpdated: 'རིག་རྩལ་གསར་སྒྱུར་བྱས་ཟིན།',
    edit: 'བཟོ་བཅོས།',
    archive: 'ཡིག་མཛོད།',
    skillArchivedTitle: 'རིག་རྩལ་ཡིག་མཛོད་བྱས་ཟིན།',
    skillArchivedMessage: 'openamer curator restore བརྒྱུད་ནས་སླར་གསོ་བྱེད་ཐུབ།',
    hub: {
      searchPlaceholder: 'རིག་རྩལ་ལྟེ་གནས་འཚོལ།',
      search: 'འཚོལ།',
      searching: 'འཚོལ་བཞིན་པ...',
      connectingHubs: 'རིག་རྩལ་ལྟེ་གནས་དང་སྦྲེལ་བཞིན་པ...',
      connectedHubs: 'སྦྲེལ་ཟིན་པའི་ལྟེ་གནས།:',
      featured: 'དམིགས་བསལ་རིག་རྩལ།',
      landingHint:
        'གཞུང་འབྲེལ་དཀར་ཆག་དང་ GitHub དང་སྤྱི་ཚོགས་ཡོངས་ཁུངས་ནས་སྒྲིག་འཇུག་བྱེད་ཐུབ་པའི་རིག་རྩལ་ལ་བལྟ་བར་ལྟེ་གནས་འཚོལ།',
      noResults: 'ལྟེ་གནས་ནང་མཐུན་པའི་རིག་རྩལ་མ་རྙེད།',
      resultCount: (count, ms) => `${count} གྲུབ་འབྲས་${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `དུས་ཚོད་རྫོགས་སོང་། ${sources}`,
      installed: 'སྒྲིག་འཇུག་བྱས་ཟིན།',
      install: 'སྒྲིག་འཇུག',
      installing: 'གཞི་བཙུགས་བྱེད་བཞིན་པ...',
      uninstall: 'གཞི་བཙུགས་བཤིག',
      uninstalling: 'གཞི་བཙུགས་བཤིག་བཞིན་པ...',
      updateAll: 'དུས་མཐུན་གཞི་བཙུགས་ཟིན',
      updating: 'དུས་མཐུན་བཟོ་བཞིན་པ...',
      preview: 'སྔོན་ལྟ',
      scan: 'བརྟག་ཞིབ',
      scanning: 'བསྟར་བ་...',
      close: 'སྒྲོལ་མོ',
      files: 'ཡིག་ཆ་མཁན་',
      noReadme: 'འདི་ཀུན་སློབ་ཁུག་ཡིག་ལ་SKILL.md མངོན་སྟོན་མེད།',
      trust: {
        builtin: 'ནང་འཁོར་ཡིག',
        trusted: 'རྟག་བརྟན་',
        community: 'སྤྱི་ཚོགས་'
      },
      verdictSafe: 'བདེ་ཐང་',
      verdictCaution: 'ཞུགས་ལས་བསྟན་དུས་',
      verdictDangerous: 'འཁོར་དམན་ཡན་',
      policyAllow: 'བསྐར་མངས་ཆོས་འདེབས་ཆོས།',
      policyAsk: 'བསྐར་མངས་ཀྱི་སྔོན་དུ་བལྟ་ཞིབ་བྱེད་དགོས།',
      policyBlock: 'བསྐར་མངས་ལ་ཐོན་ཀྲི་བཀག་ཆས་བཀག་ཡོད།',
      findings: count => `${count} ཞིབ་འཚོལ་གྲུབ་འབྲས་${count === 1 ? '' : 's'}`,
      noFindings: 'བདེ་ཐང་གཞི་གནས་ཀྱི་རྙིང་ཆ་མེད།',
      installStarted: name => `${name} གཞི་བཙུགས་འབད་དོ་…`,
      uninstallStarted: name => `${name} གཞི་བཙུགས་བཤོལ་དོ་…`,
      updateStarted: 'ནོར་བསྐར་ཟིན་པའི་ཀུན་སློབ་ཁུག་ཡིག་བཅོས་སྤེལ་བཞིན་ཡོད།',
      actionFailed: 'ཀུན་སློབ་ཁུག་ཡིག་ཀྱི་ལས་ཀྲུང་མ་སྐྱོད།',
      actionLog: 'ལས་ཀྲུང་རྟག་ཐོ།',
      loadFailed: 'ཀུན་སློབ་ལྟ་གནས་ཚིག་སྐྱོད་མ་གྲུབ།',
      previewFailed: 'ཀུན་སློབ་མངོན་སྟོན་མ་གྲུབ།',
      scanFailed: 'བདེ་ཐང་བསྟར་མ་གྲུབ།',
      searchFailed: 'ལྟ་གནས་བསྟར་མ་གྲུབ།'
    },
    tabPlugins: 'ᱯᱞག ཚུ་',
    searchPlugins: 'ᱯᱞག བཙལ་ནི།...',
    pluginsCount: n => `ᱯᱞག ${n}`,
    pluginsEmptyTitle: 'ᱯᱞག ག་ཅིག་ཡང་མ་ཐོབ།',
    pluginsEmptyDesc: 'གོང་གི་ Git repository ལས་ ཅིག་སྒྲུབ་ནི། ཨེ་ཛེན་ཊ་ ᱯᱞག ཚུ་ སྤར་མ་བཏང་བར་ ལཱ་མ་འབད།',
    pluginsNoMatch: 'བེད་ཀུན་འདིའི་བཤེར་ཚུལ་དང་མཐུན་པ་མེད།',
    pluginsLoadFailed: 'བེད་ཀུན་སྣང་མི་ཐུབ་པ།',
    pluginsInstall: 'ཨན་སྤྱོད',
    pluginsInstallOk: name => `བེད་ཀུན "${name}" ཨན་སྤྱོད་ཟིན།`,
    pluginsInstallFailed: 'ཨན་སྤྱོད་མ་སྡོད།',
    pluginsInstallPlaceholder: 'owner/repo ཡང་ན་ https://github.com/owner/repo',
    pluginsRescan: 'བཤེར་ཡང་བྱས',
    pluginsRescanFailed: 'བཤེར་ཡང་བྱས་མ་སྡོད།',
    pluginsStatusDisabled: 'བཀག་ཟིན',
    pluginsStatusEnabled: 'སྤྱོད་བཅུག་ཟིན',
    pluginsSearchFailed: 'GitHub བཤེར་མ་སྡོད།',
    pluginsDiscoverAction: query => `GitHub ནང་ "${query}" བཤེར།`,
    pluginsDiscoverResults: (n, query) => `${n} མཛོད་ཁང་ openamer-plugin མཚན་རྟགས་བཏགས་པའི་ "${query}" ལ་`,
    pluginsDiscoverEmpty: query =>
      `"${query}" གི་ དོན་ལུ་ GitHub ནང་ག་ཅི་ཡང་མེད། — འཚོལ་བཤེར་འདི་གིས་ openamer-plugin topic ཡོད་པའི་སྡོད་གསོམ་ཚུ་རྐྱངམ་ཅིག་འཐོབ་ནི་ཨིན། དེ་ལས་ མིང་ཐོབ་མེད་པའི་ GitHub འཚོལ་བཤེར་འདི་ ཚད་གཞི་བཀག་ཆ་ཡོད། དེའི་ཚབ་ལུ་ གོང་ལུ་ བདེན་པ་ཨིན་པའི་ བདག་པོ་/སྡོད་གསོམ་ བཀོད་པ་བརྩུགས་གནང་།`,
    pluginsStatusInactive: 'སྤྱིར་བཏད་མེད།',
    pluginsToggleFailed: 'plugin གི་གནས་སྟངས་ བརྗེ་མ་ཚུགས།'
  },
  starmap: {
    title: 'སློབ་ཡིག་མཐུན་སྦྱོར',
    subtitle: (nodes, clusters) => `${nodes} ནུས་ལམ། ${clusters} རིགས་ཡོད་སུ`,
    close: 'སློབ་ཡིག་མཐུན་སྦྱོར་སྒྲོམ་བསྟེན',
    refresh: 'གསར་དུ་བསྟེན',
    memory: 'ཡིག',
    filterAll: 'ཐམས་ཅད',
    filterUsed: 'སྤྲོད་པ',
    filterLearned: 'སློབ་པ',
    viewGraph: 'མཐུན་སྦྱོར',
    loadFailed: 'སློབ་ཡིག་མཐུན་སྦྱོར་བསྣུན་མི་ཐུབ',
    loading: 'བསྣུན་བཞིན་ཡོད…',
    emptyTitle: 'ད་དུང་སློབ་པ་མེད',
    emptyDesc: '`OpenAmer` ཁྱོད་ཀྱི་ལས་ཀྱིས་ནུས་ཤུགས་དང་ཡིག་སློབ་བསྐྱེད་ན་འདིར་སྣ་ཚོགས།',
    share: 'མཐུན་སྦྱོར་མཉམ་བརྗེད',
    shareHint:
      'འདི་མཐུན་སྦྱོར་མཉམ་བརྗེད་བྱེད་པར་ཀོཊ་ཀ་བཤུ་བསྐུར་བྱེད། ཡང་ན་བསྣུན་པར་ཀོཊ་ཀ་ཞིག་བཤུའི་དུས་བསྐུར་བྱེད། འདིས་བསྡུས་པ་མཐུན་སྦྱོར་ཀྱི་བཀོད་སྒྲུབ་ཙམ་ཡིན་པས་ཁྱོད་ཀྱི་ཡིག་ཡང་ནུས་ཤུགས་ཀྱི་ཡིག་ཡིན་མིན།',
    shareTitle: 'མཐུན་སྦྱོར་ནང་འཇུག་/ཕྱི་འདོན',
    sharePlaceholder: 'མཐུན་སྦྱོར་ཀོཊ་ཀ་བཤུའི་དུས་བསྐུར…',
    copy: 'མཐུན་སྦྱོར་ཀོཊ་ཀ་བཤུ་བསྐུར',
    copied: 'བསྐུར་བྱས་ཟིན!',
    importMap: 'མཐུན་སྦྱོར་ནང་འཇུག',
    importBtn: 'བསྣུན',
    importEmpty: 'ས་ཁམས་ཀོཊ་འདིར་བསྐྱེད་ནས་ལྷག་ཡོད།',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ཡོད་པའི་ས་ཁྲ་ཅིག་བླུགས་ཡོད།`,
    importedBadge: 'བསྐོར་བྱུང་བའི་ས་ཁམས།',
    resetToMine: 'ངའི་ས་ཁམས་ལ་ལོག'
  },
  agents: {
    close: 'ལས་བྱུང་གི་ཡོད་མཁན་སྒྲོལ་མོ',
    title: 'འབྱུང་བའི་སྡོང་རྒྱང་',
    subtitle: 'ད་ལྟའི་ལས་ཐོན་གི་དུས་ཁེན་ལས་བྱུང་གི་འགུལ་ཚུལ།',
    emptyTitle: 'དུས་ཁེན་ལས་བྱུང་གི་མིང་མེད།',
    emptyDesc: 'ལས་ཐོན་ཞིག་ལས་བྱེད་སྒོ་སོང་ཡོད་ཚད། བྱིས་པའི་ལས་བྱུང་གིས་རིམ་པ་འདིར་བརྒྱུད་དུ་འཕེལ་ཐུབ།',
    running: 'ལས་བྱུང་བཞིན་ཡོད།',
    failed: 'མ་སྐྱོད།',
    done: 'ཟིན།',
    streaming: 'རིམ་པ་འཕེལ་བཞིན་ཡོད།',
    files: 'ཡིག་ཆ་མཁན་',
    moreFiles: count => `ཡིག་སྣོད་ +${count} ཧེང་བཀལ་`,
    delegation: index => `ལས་འགན་སྤྲོད་ནི་ ${index}`,
    workers: count => `ལས་བྱེད་ ${count}`,
    workersActive: count => `${count} ཤུགས་ལྡན་`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ཤུགས་ལྡན།`,
    failedCount: count => `${count} འཐུས་ཤོར།`,
    toolsCount: count => `ལག་ཆས་ ${count}`,
    filesCount: count => `ཡིག་སྣོད་ ${count}`,
    updatedAgo: age => `དུས་མཐུན་བཟོ་ཡོད་ ${age}`,
    ageNow: 'ད་ལྟ་',
    ageSeconds: seconds => `སྐར་ཆ་ ${seconds} གི་ཧེ་མ།`,
    ageMinutes: minutes => `སྐར་མ་ ${minutes} གི་ཧེ་མ།`,
    ageHours: hours => `ཆུ་ཚོད་ ${hours} ཀྱི་ཧེ་མ།`,
    ageDays: days => `ཉིནམ་ ${days} གི་ཧེ་མ།`,
    durationSeconds: seconds => `སྐར་ཆ་ ${seconds}`,
    durationMinutes: (minutes, seconds) => `སྐར་མ་ ${minutes} སྐར་ཆ་ ${seconds}`,
    tokens: value => `ཚིག་རྟགས་ ${value}`
  },
  commandCenter: {
    close: 'སྐད་འགངས་ལྟ་གནས་སྒྲོལ་མོ',
    paletteTitle: 'སྐད་འགངས་ཚོན་སྐུ།',
    back: 'ལོག',
    searchPlaceholder: 'ལས་ཐོན་དང་མཐོང་སྣང་དང་ལས་ཀྲུང་བསྟར་བཤེར་བསྟར་བྱེད།',
    goTo: 'ལོག་སྣང་ལ་འོད',
    goToSession: 'སྐབས་ལ་བཀོད་',
    branches: 'རེའུ་ཁོར།',
    commands: 'བསམ་བྱ་སྤྲོ།',
    startInBranch: branch => `${branch} ནང་ཁ་སླབ་གསརཔ།`,
    commandCenter: 'བསམ་བྱ་ལྟེ་གནས།',
    appearance: 'མདོག་མཛེས་སྣ་ཚོགས།',
    settings: 'ནང་དོགས་ཀྱི་བསམ་སྒྲུབ།',
    changeTheme: 'མདོག་ཚོགས་བསྲུང་།',
    changeColorMode: 'མདོག་ཚོགས་ཀྱི་རྣམས་བསྲུང་།',
    pets: {
      title: 'ཆུང་སྐྱེ་རྣམས།',
      placeholder: 'ཆུང་སྐྱེ་བཙལ།',
      loading: 'ཆུང་སྐྱེའི་མཛེས་སྟོན་ལྷུང་སྐྱེད་བྱོར།',
      error: 'ཆུང་སྐྱེའི་མཛེས་སྟོན་ལ་ཕེབས་ཐབས་མེད།',
      staleBackend: 'ཆུང་སྐྱེ་བེད་སྤྱོད་ཏུ་ OpenAmer ཡིག་སར་བསྐྱེད་པ། — རྒྱལ་སྤྱིའི་ལྷོག་ཀྱིས་རིང་ངེས་འདི་ནས་མེད།',
      empty: 'ཆུང་སྐྱེ་མཐུན་མི་འདུག',
      turnOff: 'བཅོས་བ་བྱེད།',
      turnOn: 'བཅོས་བ་འཇུག་པ།',
      installed: 'བསྒྲུབས་པ།',
      generatedTag: 'སྐྱེད་ཟིན་པ།',
      adoptFailed: 'དེ་ནི་ཆུང་སྐྱེ་འཇུག་ཐབས་མེད།',
      toggleFailed: 'ཆུང་སྐྱེ་བཅོས་ཐབས་མེད།',
      noneAvailable: 'ཆུང་སྐྱེ་ཡོད་མེད་ཀྱང་བསྒྲུབས་ཏུ་འདོད་ན་གང་ཞིག་འོད་གསུམ་གྱིས་འཛུགས་རོག།'
    },
    generatePet: {
      title: 'རྣམ་ཁྲིམ་བཟོས་',
      placeholder: 'རྣམ་ཁྲིམ་ཞིག་སྐྲཚོན་ནས་བཟོས་…',
      promptHint: 'སྐྲཚོན་གཞི་འདེབས་ནས་ Enter ལ་བསྟེན་ནས་མཛེས་མདོག་བཞི་བཟོ་བ།',
      readyHint: 'ཁྱེད་ཀྱི་སྐྲཚོན་གཞི་ལས་མཛེས་མདོག་བཞི་བཟོ་བར་ Enter ལ་བསྟེན།',
      generate: 'བཟོས་',
      generating: 'བཟོས་བཞུགས་པ།…',
      retry: 'ཡང་བསྐྱོད་',
      hatch: 'སྐྲེས་པ།',
      spawning: 'སྐྲེས་བཞུགས་པ།…',
      hatching: 'ཁྱེད་ཀྱི་རྣམ་ཁྲིམ་སྐྲེས་བཞུགས་པ།…',
      hatchingSub: 'འཛིན་ལ་བསྐོར་བ།…',
      hatched: 'སྐྲེས་ཟིན་སོང་།',
      hatchRow: (_state, done, total) => `ས sketches ཕྲེམ་ ${done} ལས་ ${total} བཟོ་དོ...`,
      hatchComposing: 'མངོན་སུ་འགྲེམས་བཞུགས་པ།…',
      hatchSaving: 'ཉིན་བདེན་ཐོབ་ཐོང་།…',
      namePlaceholder: 'ཁྱེད་ཀྱི་རྣམ་ཁྲིམ་མཚན་སྟོད་དང་།',
      staleBackend: 'རྣམ་ཁྲིམ་བཟོས་པར་ OpenAmer གསར་དུ་བསྐོར་བ།',
      backgroundHint:
        'འདི་བསྡུས་ནས་ཁྱེད་ལ་གསར་སུ་འཁོར་སྲིད་ཆེན་མོ་བཏང་— OpenAmer ལྟར་འདུས་ཟིན་ན་ཁྱེད་ལ་བཤད་པ་འདེབས་གཏན་ནས།',
      slowProviderHint: 'འདིར་སྐར་མང་པོ་དགོས་སྲང་',
      remix: 'བསྐྱར་བཟོ་',
      remixConfirmTitle: 'འདི་མཛེས་མདོག་བསྐྱར་བཟོ་དགོས་སམ?',
      remixConfirmBody: 'འདི་ལ་འགོ་བ་བཅས་སྐྱེད་པར་གསར་པ་བསྐྱེད་དང་མི་གནས་སུ་འགྲོ་བ་ཡིན། ཁ་སྐར་སྐར་ལ་མི་རིང་ཐོག་སྲིད།',
      genericError: 'སྐྱེད་ཚད་མ་གྲུབ་པ། ཡང་ནས་བསྐྱར་བཏོན་ལ་འདེབས་བསྐྱེད་དང་མི་རིང་ཐོག་སྲིད།',
      referenceImageTooLarge: 'ལྟ་མདོའི་རིས་མོ་ཧ་ཅང་ཆེ། 16 MB ལས་ཉུང་བའི་མེ་ཤེས་ཞ཯ན་གཞག་ལ་སྤྱོད།',
      referenceImageInvalid: 'ལྟ་མདོའི་རིས་མོ་འདི་བསྐལ་མི་ཐུབ། PNG, JPG, WebP, ཡང་ནས་ GIF ལ་སྤྱོད་ལོ།',
      adopt: 'ལུས་ལ་འཇུག་བསྟེན།',
      startOver: 'ཡསྐྱར་འགོ།'
    },
    installTheme: {
      title: 'རྣམ་གཞག་བསྐར་བཏང་…',
      pageTitle: 'རྣམ་གཞག་བསྐར་བཏང་།',
      placeholder: 'VS Code ཚོང་ཁང་ལ་བཤེར་བསྟེན།…',
      loading: 'ཚོང་ཁང་ལ་བཤེར་བསྟེན་བྱེད་སྟེན།',
      error: 'ཚོང་ཁང་ལ་ཕེབས་མི་ཐུབ།',
      empty: 'རྣམ་གཞག་མཐུན་སྒྲིག་མེད།',
      install: 'བསྐར་བཏང་།',
      installing: 'བསྐར་བཏང་བྱེད་སྟེན།',
      installed: 'བསྐར་བཏང་ཟིན།',
      installs: count => `གཞི་བཙུགས་ ${count}`
    },
    settingsFields: 'ནང་སྡོམས་ཀྱི་ཁུངས་སོ།',
    mcpServers: 'MCP སར་བར་སར།',
    archivedChats: 'བསྡོན་པའི་བཤིའི་ཁང་།',
    sections: {
      maintenance: 'གསོ་འགུས།',
      sessions: 'ལས་རིམ་བཅས།',
      system: 'ལམ་སྒྲོན',
      usage: 'སྤྱོད་འགྲོ'
    },
    sectionDescriptions: {
      maintenance: 'ཉམས་བསྟན་དང་སྡེ་སྲུང་དང་གཙོ་སྲོག་དང་དེ་བཞག་གནས་ཀྱི་གཞི་གསུམ',
      sessions: 'གསར་འདེབས་བཤེར་དང་དོ་དམ།',
      system: 'གནས་ཚུལ་དང་རྟག་ཐོ་དང་ལམ་སྒྲོན་གཉེན་ལས་བྱ་སྤྱོད་སྐབས།',
      usage: 'སྤྱིར་ཚོགས་དང་རིན་གོང་དང་མཁས་ཤེས་གཉེན་ལས་བྱའི་ལོ་རིང་བཞུན་ཐོ།'
    },
    nav: {
      newChat: {
        title: 'ལས་གནས་གསར་པ',
        detail: 'ལས་གནས་གསར་པ་འགོ་བྱེད'
      },
      settings: {
        title: 'བསྒྲུབ་བྱ་བཞག',
        detail: 'OpenAmer དཀར་མཚོ་བསྒྲུབ་བྱ་བཞག'
      },
      skills: {
        title: 'ནུས་པ',
        detail: 'མཁས་ཤེས་དང་ཡོ་ཆས་དང་MCP སང་རྒྱན་ཁང་།'
      },
      messaging: {
        title: 'འཕྲིན་ལམ་འགྲེལ',
        detail: 'Telegram, Slack, Discord དེ་བཞི་ཙམ་བཅས་བསྒྲུབ་བྱ་བཞག'
      },
      artifacts: {
        title: 'འབྲས་རྫས',
        detail: 'འབྲས་རྫས་བཟོས་པ་ལྟ་སྟེན'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ལས་གནས་སྦྲུལ་ཁང',
        detail: 'ལས་གནས་བཤེར་དང་བཀག་དང་དོ་དམ'
      },
      system: {
        title: 'ལམ་སྒྲོན་སྦྲུལ་ཁང',
        detail: 'སྒྲོན་ཁང་གནས་ཚུལ་དང་རྟག་ཐོ་དང་འགོ་བསྐྱར་དང་བཅོས་བཅོས'
      },
      usage: {
        title: 'ལས་སྤྱོད་ཀ་ཆས།',
        detail: 'རྟོག་རྒྱུ་དང་རིན་གོང་དང་ནུས་ལེན་ལས་སྤྱོད་ཀ་ཆས།'
      }
    },
    providerNavigate: 'ལམ་འགྲོ།',
    providerSessions: 'སྐབས་ལ་བཀོད།',
    refresh: 'གསར་དུ་བསྐོར་བ།',
    refreshing: 'གསར་དུ་བསྐོར་བཞུགས་པ།...',
    noResults: 'མཇུང་འདུག་མ་རྙམས།',
    pinSession: 'སྐབས་ལ་ཕྱེ་བ།',
    unpinSession: 'སྐབས་ལ་ཕྱེ་བ་བྱུང་བ།',
    exportSession: 'སྐབས་ལ་ཕྱི་སྤྲོད།',
    deleteSession: 'སྐབས་ལ་འཕྲོ་བ།',
    noSessions: 'སྐབས་ལ་གང་ཀ་ཀྱང་མེད།',
    gatewayRunning: 'འཚོད་ཀྱི་གཞུང་སྒོ་འགྲུབ་པ།',
    gatewayStopped: 'འཚོད་ཀྱི་གཞུང་སྒོ་བཀག་ཟིན།',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ལཱ་འབད་བཞིན་པའི་ལཱ་ཡུན་ ${count}`,
    restartGateway: 'གཞུང་སྒོ་ཡང་བསྐོར་བ།',
    gatewayRestartFailed: 'གཞུང་སྒོ་ཡང་བསྐོར་བ་ནུས་མ་ཐོབ།',
    updateOpenAmer: 'OpenAmer གསར་དུ་བསྐོར་བ།',
    actionRunning: 'འབྲེལ་བཞུགས་པ།',
    actionDone: 'ཚར་ཟིན།',
    actionFailed: 'མཚངས་མ་སོང་།',
    actionStartedWaiting: 'ལས་འགོ་བཞུངས། གནས་ཚུལ་བཅོས་པ་འདུག...',
    loadingStatus: 'གནས་ཚུལ་ལེན་འཇུག...',
    recentLogs: 'ཉེ་རིན་རྟགས་མདོན།',
    noLogs: 'རྟགས་མདོན་གང་ཡིན་ཀྱང་ལེན་མེད།',
    days: count => `ཉིན་ ${count}`,
    statSessions: 'ཚོགས་སྐར།',
    statApiCalls: 'API འཇུག་ཚོགས།',
    statTokens: 'ནང་འགོ/འདའི་ཊོན།',
    statCost: 'མཐོ་བསྡུས་ཀྱི་རྒྱུན་ཚོང་བྱད།',
    actualCost: cost => `ངོ་མ་ ${cost}`,
    loadingUsage: 'འབྱུང་འཁོར་ལེན་འཇུག...',
    noUsage: period => `ཉིན་གྲངས་ ${period} གི་རིང་ལུ་ལག་ལེན་མ་འཐབ།`,
    retry: 'ཡང་འཅིང་ཚོགས།',
    dailyTokens: 'ཉིན་རེའི་ཊོན།',
    input: 'ནང་འགོ',
    output: 'འདའི',
    noDailyActivity: 'ཉིན་རེའི་སྤྱོད་ལས་མེད།',
    topModels: 'མདོན་ཆེན་དྲག་གནས།',
    noModelUsage: 'དྲག་གནས་འབྱུང་འཁོར་གང་ཡིན་ཀྱང་མེད།',
    topSkills: 'མདོན་ཆེན་མཁྱེན་རིག།',
    noSkillActivity: 'མཁྱེན་རིག་སྤྱོད་ལས་གང་ཡིན་ཀྱང་མེད།',
    actions: count => `བྱ་བ་ ${count}`,
    logFile: 'རྟགས་མདོན་ཡིག་ཆ།',
    logLevel: 'ཋན་ཚད།',
    logSearchPlaceholder: 'ལས་རྒྱུད་ཀྱི་གཞི་བསྣན་ལེན་བྱེད།',
    maintenance: {
      runOps: 'ཉམས་ལེན་ཞིབ་འཇུག',
      doctor: 'ཉམས་ལེན་སྐྱོར་མཉེན་འདོད་པ',
      doctorDesc: 'བསྡུས་འཛིན་དང་སྒྲུབ་བཟོ་དང་སྤྱན་མས་གནས་ལེན་བཤེར།',
      securityAudit: 'སྤྱིས་གཡོག་དཔྱད་གཞི',
      securityAuditDesc: 'བསྡུས་འཛིན་དང་སྒྲུབ་བཟོ་ནས་འདོད་ལམ་སྤྱིས་གཡོག་བཙན་གྱི་བསྡུས་བཀོད།',
      backup: 'མཉམ་ཐོག་བསྡུས་འཛིན་བསྐྱེད་པ',
      backupDesc: 'བསྡུས་འཛིན་དང་དྲན་ཐོག་དང་སྒྲུབ་བཟོ་དང་ལས་འགྲོ་ཚོགས་བསྡུས་ཆེད་དུ་བསྡུས་འཛིན།',
      debugShare: 'ཉམས་ལེན་སྤྱིས་གཡོག',
      debugShareDesc: 'སར་བཙས་བཤད་ཤིག་དང་ལས་རྒྱུད་གཞིའི་འདེབས་ལེན་དང་སྤྱིས་བཤཱ་ཐུབ་སྦྱོར་འདོད། (6 ཆུན་ནང་རང་འགོལ)',
      debugShareRunning: 'ཉམས་ལེན་སྤྱིས་གཡོག་འདེབས་ལེན་བཞིན་ཡོད།',
      debugShareLinks: 'སྤྱིས་བཤཱ་ཐུབ་སྦྱོར',
      debugShareFailed: 'ཉམས་ལེན་སྤྱིས་བཤཱ་ཐུབ་སྦྱོར་མ་སོང་།',
      copyLink: 'སྦྱོར་བཤུགས་འདེབས',
      linkCopied: 'སྦྱོར་བཤུགས་འདེབས་སོང་།',
      curator: 'སྒྲུབ་བཟོ་གཙོ་འདོད་པ',
      curatorDesc: 'བསྡུས་བཀོད་གླངས་ཆེན་བཙན་མེད་པའི་སྒྲུབ་བཟོ་ལ་བསྡུས་འཛིན་གསོལ།',
      curatorPaused: 'ཆུང་སྟེན་བཀོལ',
      curatorActive: 'བཀོལ་བཟང་',
      curatorDisabled: 'ནང་བཅུ་བཞག',
      curatorLastRun: when => `མཐའ་མཇུག་ལུ་གཡོག་བཀོལ་མི་ ${when}`,
      curatorNeverRan: 'མ་གསོལ་པ',
      pause: 'བཀག',
      resume: 'མཛད་བསྐྱེད',
      runNow: 'ད་ལྟར་གསོལ',
      memoryData: 'དྲན་གཞི་གནས་ཀྱི་དོན་ཕྱི་སྐྱེད',
      memoryDataDesc: 'སྦྱོར་ཚིག་དང་འབྲེལ་བའི་དྲན་གཞི་ཡིག་ཆ་ཚང་ནུས་བསམ་ཚིག་རེ་ལ་བཅུག་ཡོད།',
      memoryProvider: name => `ལཱ་འབད་བཞིན་པའི་མཁོ་སྤྲོད་པ་: ${name}`,
      builtinMemory: 'སྦྱོར་ཚིག',
      memoryFile: 'བཟོ་བཅོས་ཀྱི་དྲན་གཞི (MEMORY.md)',
      userFile: 'ཁྱོད་ཀྱི་རྣམ་གྲངས (USER.md)',
      bytes: size => size,
      empty: 'ཆེད་ཆེད་བདེན',
      resetMemory: 'དྲན་གཞི་བསྐྱེད་པ',
      resetUser: 'རྣམ་གྲངས་བསྐྱེད་པ',
      resetAll: 'གཉིས་ཀ་བསྐྱེད་པ',
      resetConfirm: target => `${target} བཏོན་གཏང་ནི་ཨིན་ན? འདི་ལོག་སྟེ་བཟོ་མི་བཏུབ།`,
      resetDone: files => `${files} བཏོན་བཏང་ཡི།`,
      resetFailed: 'དྲན་གཞི་བསྐྱེད་པ་མ་སྐྱེས།',
      actionStarted: name => `${name} འགོ་བཙུགས་ཡོད་ — དྲན་ཐོའི་མཇུག་བལྟ་དོ་...`,
      actionFailed: name => `${name} འགོ་བཙུགས་མ་ཚུགས།`,
      running: 'གསོལ་བཞུགས་...',
      viewLog: 'ལས་སྲོལ་ཐོ་རྒྱུད'
    }
  },
  messaging: {
    search: 'བཤེར་འཕྲིན...',
    loading: 'བཤེར་འཕྲིན་ལུས་གཟུགས་བསྣན་བཞག...',
    loadFailed: 'བཤེར་འཕྲིན་ལུས་གཟུགས་བསྣན་མ་གསོང',
    states: {
      connected: 'སྦྱོར་ཚིག་ཟིན',
      connecting: 'སྡེད་པ་སྐྱེད་བཞིན་པ',
      disabled: 'ནུས་མེད།',
      fatal: 'ནོར།',
      gateway_stopped: 'འཕྲིན་གནས་ཀྱི་གཙོ་བོ་བཀག་ཟིན།',
      not_configured: 'མཇུག་སྒྲིག་དགོས།',
      pending_restart: 'སྐྱེད་བསྡུས་དགོས།',
      retrying: 'ཡང་ཡང་ཚོགས་པ',
      startup_failed: 'འགོ་བཟོ་མ་སོང་།'
    },
    unknown: 'མི་ཤེས།',
    hintPendingRestart: 'འདི་ལ་བཅོས་ནས་སྐྱེད་བསྡུས་དགོས་པར་གཙོ་རིམ་སྟེནས་གཙོ་བོ་སྐྱེད་བསྡུས།',
    hintGatewayStopped: 'སྡེད་ནས་ཐད་ཀར་གཙོ་རིམ་སྟེནས་གཙོ་བོ་འགོ་བཟོ་བྱེད།',
    credentialsSet: 'ཡིག་དངོས་བཙན་ཟིན།',
    needsSetup: 'མཇུག་སྒྲིག་དགོས།',
    gatewayStopped: 'འཕྲིན་གནས་ཀྱི་གཙོ་བོ་བཀག་ཟིན།',
    getCredentials: 'ཡིག་དངོས་ལེན་དགོས།',
    openSetupGuide: 'མཇུག་སྒྲིག་ལམ་ཚོན་འགྲེན།',
    required: 'ངེས་དགོས།',
    recommended: 'འཆད་ཐུབ་སྦྱོར།',
    advanced: count => `མཐོ་རིམ་ (${count})`,
    noTokenNeeded:
      'འདི་ལམ་རྟེན་སུ་ཐོན་ཀྱི་མཚོན་སྤྱི་དགོས་མེད། སྔོན་གྱིཋནས་མཇུག་སྒྲིག་ལམ་ཚོན་བཟོས་ནས་དེ་འོན་ནང་སྤོས་བྱེད།',
    enabled: 'སྤོས་ཟིན།',
    disabled: 'བཀག་སྤྲོད།',
    unsavedChanges: 'ཞུས་མེད་བསྲེལ་བྱས་མེད།',
    saving: 'ཉེན་བསྟེན་བཞིན།',
    saveChanges: 'བསྲེལ་བྱས་ཉེན་བསྟེན།',
    saved: 'ཉེན་བསྟེན་ཟིན།',
    replaceValue: 'ད་ལྟའི་ཐོན་ཚད་བསྲའི་བསྟེན།',
    openDocs: 'ཡིག་ཆའི་ཁུག་ལེ་བསྟེན།',
    clearField: key => `${key} བསལ།`,
    enableAria: name => `${name} ལྕོགས་ཅན་བཟོ།`,
    disableAria: name => `${name} ལྕོགས་མིན་བཟོ།`,
    platformEnabled: name => `${name} ལྕོགས་ཅན་བཟོ་ཡོད།`,
    platformDisabled: name => `${name} ལྕོགས་མིན་བཟོ་ཡོད།`,
    restartToApply: 'འདི་འགྱོད་བསྲེལ་སྟངས་འབྲེལ་སྒོ་བསྐྱོད་རྗེས་འགྲོ་བའི་མཐུན་རྟེན་གྱི་ཕྱོགས་འགྲོ།',
    setupSaved: name => `${name} གི་སྒྲིག་སྟངས་སྲུངས་ཡོད།`,
    restartToReconnect: 'གསར་པའི་ཨང་སྲུང་བཟོ་འབྲེལ་སྒོ་བསྐྱོད་རྗེས་འགྲོ་བའི་མཐུན་རྟེན་གྱི་ཕྱོགས་འགྲོ།',
    keyCleared: key => `${key} བསལ་ཡོད།`,
    setupUpdated: name => `${name} གི་སྒྲིག་སྟངས་དུས་མཐུན་བཟོ་ཡོད།`,
    failedUpdate: name => `${name} དུས་མཐུན་བཟོ་མ་ཚུགས།`,
    failedSave: name => `${name} སྲུང་མ་ཚུགས།`,
    failedClear: key => `${key} བསལ་མ་ཚུགས།`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'བོད་ཀློག་པའི་རྗེས་འབྲེལ་མཚོན་ཕྲེངས།',
        help: '@BotFather ནས་བོད་ཀློག་པ་གསར་དུ་བསྐྱེད་དེས་མཚོན་ཕྲེངས་བསྟར་བའི་ཡིན།',
        placeholder: 'Telegram བོད་ཀློག་པའི་རྗེས་འབྲེལ་མཚོན་ཕྲེངས་བསྟར་བ།'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ཁུག་བསྡུས་ཆོས་ཀྱིས་བཅོས་ནས་བྱང་མཐུན་གྲངས་ཀྱི་ཆ་རྗེས།',
        help: 'མཐུན་ཐུགས། @userinfobot ནས་ལོག་གྲངས་ཀྱི་ཆ་རྗེས། འདི་མེད་ན་གང་ཞིག་ཀྱང་བོད་ཀློག་པ་ལ་ཐད་ཀྱིས་ཁ་འཕྲིན་གཏོང་ཐུབ།'
      },
      TELEGRAM_PROXY: {
        label: 'བར་བསྒྱུར་གྱི་ཡིག་ཆ་བེད།',
        help: 'Telegram བཀག་སྤྲོད་བྱས་པའི་ཁུག་བསྡུས་ཐོག་ནས་དགོས་ངལ།'
      },
      DISCORD_BOT_TOKEN: {
        label: 'བོད་ཀློག་པའི་རྗེས་འབྲེལ་མཚོན་ཕྲེངས།',
        help: 'Discord རྒྱལ་སྤྱོད་མཁན་ཁང་ལ་ཁུག་ཆས་གསར་དུ་བསྐྱེད་དེར་བོད་ཀློག་པ་བསྣན་ནས་རྗེས་འབྲེལ་མཚོན་ཕྲེངས་བསྟར་བ།'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ཁུག་བསྡུས་ཆོས་ཀྱིས་བཅོས་ནས་བྱང་མཐུན་གྲངས་ཀྱི་ཆ་རྗེས།',
        help: 'མཐུན་ཐུགས། Discord ཡིག་ཆ་བྱས་གྲངས་ཀྱི་ཆ་རྗེས།'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ལན་སྤྱོད་ཚུལ།',
        help: 'དང་པོ། ཚང་མ། ཡང་ན་སོྂ།'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ཡོད་མང་ཚང་མ་ཁོང་སོང་རྒྱང་བཏང་།',
        help: 'རིགས་གནས་ཙམ། ཡོད་ཚེ། གང་ཞིག་ཀྱང་བྱོན་ཁར་ལ་ཐད་ཀར་འདོད་འདུག་གི་སྒྲུབ་ཡིན།'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ཁོང་གཞིའི་ཁོང་སྦྲེལ་ཀྱི་ཡིག་ཆ་བཛྲ།',
        help: 'བྱོན་ཁར་གནང་འདོད་འདུག་གི་འདོད་དོན་དང་དྲན་འཆི་ཞིབ་བྱོན་ཁར་གནང་བྱེད་པའི་ཁོང་སྦྲེལ།'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ཁོང་གཞིའི་ཁོང་སྦྲེལ་མཚན་སྟོན།',
        help: 'ཁོང་གཞིའི་ཁོང་སྦྲེལ་ཀྱི་མཚན་སྟོན་ཚོན་རྐྱེན་དང་གནས་ཚུལ་འདོད་དོན་སོགས་སུ་མཚོན་པ།'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage ཡོད་མང་ཚང་མ་ཁོང་སོང་རྒྱང་བཏང་།',
        help: 'ཡོད་ཚེ་ BlueBubbles ཁོང་སོང་རྒྱང་དམ་ཚིག་ལུས་སྦྱོར།'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost ཡོད་མང་ཚང་མ་ཁོང་སོང་རྒྱང་བཏང་།'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ཁོང་གཞི།'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ ཡོད་མང་ཚང་མ་ཁོང་སོང་རྒྱང་བཏང་།'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ཁོང་གཞི།',
        help: 'དེ་རྒྱུན་འདོད་དོན་བསྐེན་སྐྱེད་ཀྱི་སྔ་མོ་ཁོང་སྦྲེལ་ཡང་ན་མཛད་སྡེ།'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ཁོང་གཞིའི་མཚན་སྟོན།'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack བྱོན་ཁར་ཐོན་ཡིན།',
        help: 'ཁྱེད་ཀྱིས་ Slack ལག་འགྱེད་བསྐར་བྱས་རྗེས་ OAuth & Permissions ནས་བྱོན་ཁར་ཐོན་ཡིན་བེད་སྒྱུར།',
        placeholder: 'Slack བྱོན་ཁར་ཐོན་ཡིན་བསླེབས།'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ལག་འགྱེད་ཐོན་ཡིན།',
        help: 'OpenAmer ལས་ཀློང་ཀྱི་ Socket Mode ལ་ངོ་མཚོན་པའི་ token དགོས།',
        placeholder: 'Slack ལས་ཀློང་ཀྱི་ token བཀོལ་འཇུག'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ཁག་ཆས་སྟབས་པའི་ Slack ལས་མཚོན་ཀྱི་ ID',
        help: 'མཛོན་ཐུབ་སྟབས། རྐྱང་ཆེན་བཀག་པའི་ Slack ལས་མཚོན་ཀྱི་ ID'
      },
      MATTERMOST_URL: {
        label: 'སརྗེའི་ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'བྱོན་སྤྱོད་ཀྱི་ token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ཁག་ཆས་སྟབས་པའི་ ལས་མཚོན་ཀྱི་ ID',
        help: 'མཛོན་ཐུབ་སྟབས། རྐྱང་ཆེན་བཀག་པའི་ Mattermost ལས་མཚོན་ཀྱི་ ID'
      },
      MATRIX_HOMESERVER: {
        label: 'ཁང་མཚོན་སརྗེའི་ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'འཛུལ་སྤྱོད་ཀྱི་ token'
      },
      MATRIX_USER_ID: {
        label: 'བྱོན་སྤྱོད་ཀྱི་ ལས་མཚོན་ཀྱི་ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ཁག་ཆས་སྟབས་པའི་ Matrix ལས་མཚོན་ཀྱི་ ID',
        help: 'མཛོན་ཐུབ་སྟབས། @user:server རྒྱལ་བསྒྲུབ་གྱི་ རྐྱང་ཆེན་བཀག་པའི་ ལས་མཚོན་ཀྱི་ ID'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal སྡོད་མཚོན་འདུག་པའི་ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'འགྲོ་བཞུགས་བའི་ signal-cli REST སྡོད་མཚོན་འདུག་པའི་ URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'རྒྱུ་གོང་ནང་གྲགས་ཚང',
        help: 'ཁོབ་ཡུལ་ལ་སྤྱོད་མཚན་དང་བསྡུར་བྱེད་པའི་ signal-cli འབྲེལ་སྤུངས་དང་བསྡུར་བྱེད་ནས་གཞན་ཟས་མིན་པའི་ཁོབ་ཡུལ་གཙང་ངེས་འཛིན།'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal ལྷུང་སྤྱོད་ཁ་ཕྱིར་འདོད་མཁན་གྱི',
        help: 'འོས་འཚོས་བྱེད་རུང་། Signal ངོས་འཛིན་སྦྲོལ་བརྗིད་བསྡུར་བྱེད་དགོས།'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp འབྲེལ་སྤུངས་འགོ་བཅོས་པ་སྤོས',
        help: 'གོའདུར་མའི་རྟགས་ཚད་འོག་ནས་རང་འབྱུང་གིས་བསྡུར་བྱེད། དགོས་མེད་ན་མི་བཅོས་ན།'
      },
      WHATSAPP_MODE: {
        label: 'འབྲེལ་སྤུངས་སྤྱོད་ཚུལ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp ལྷུང་སྤྱོད་ཁ་ཕྱིར་འདོད་མཁན་གྱི',
        help: 'འོས་འཚོས་བྱེད་རུང་། ཁོབ་ཡུལ་ཡང་ནང་ WhatsApp ID གྱི་ཐོན་ལུས་སྦྲོལ་བརྗིད་བསྡུར་བྱེད་དགོས།'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'ཝེབ་ཧུཀ་བསྡུར་བྱེད...',
    loading: 'ཝེབ་ཧུཀ་བསྣངས་པ་ཡོད...',
    loadFailed: 'ཝེབ་ཧུཀ་བསྣངས་མ་ཐུབ་པ',
    subscriptions: (count: number) => `མཁོ་མངགས་ཚུ་ (${count})`,
    hint: 'འགྲེལ་མཉེན་ལྷུང་བཞུགས་ནས་སྦྲོལ་ཐད་ཀྱི་བཅོས་ཐོབ་མིང་ལྷག་ཏུ་བསྣངས་ཐུབ། སྦྲོལ་ཐད་བཀག་ན་ལྷག་འབྱུང་བྱེད་རྒྱུན་མིན་ལ་འཁོར་བསྐྱོད།',
    empty: 'སྦྲོལ་ཐད་ཝེབ་ཧུཀ་གང་ཞིག་ཀྱང་མེད།',
    disabledTitle: 'ཝེབ་ཧུཀ་འགྲེལ་མཉེན་བཀག་ཡོད།',
    disabledBody:
      'ཝེབ་ཧུཀ་ནི་རང་ཉིད་ཀྱི་སྒོ་བསྡུས་ཀློག་ཡིན། ལྷག་འབྱུང་ HTTP བྱེད་རྒྱུན་མཁན་འདོད་པར་འདིར་འོད་སྤོས། དཔེ་གྲོག་ཐོན་ལུས་སྐར་མཉེན་ནི་སྦྲོལ་ཐད་ཀྱིས་ Telegram, Discord, Slack ཡང་ནང་ལུས་སྐར་མཉེན་གཞན་ཞིག་ལ་ཕུལ་བའི་སྐབས་དགོས།',
    enable: 'ཝེབ་ཧུཀ་འོད་སྤོས',
    enabling: 'འོད་སྤོས་བྱེད་རྒྱུང་།...',
    enabled: (name: string) => `ལྕོགས་ཅན་བཟོ་ཡོདཔ་: "${name}"`,
    disabled: (name: string) => `ལྕོགས་མིན་བཟོ་ཡོདཔ་: "${name}"`,
    enableRow: 'འོད་སྤོས',
    disableRow: 'བཀག',
    delete: 'འཕྲེང',
    deleting: 'བསལ་བ་བྱེད་བ...',
    deleted: 'ཝེ་བོའི་འབྲེལ་མཉེ་བསལ་ཟིན།',
    deleteTitle: 'ཝེ་བོའི་འབྲེལ་མཉེ་བསལ་བ།',
    deleteDescPrefix: 'འདིས་ཡོངས་རྒྱུན་དུ་འཚོལ་བའི་ལྷག་མེད་བསལ་བ་བྱེད་ནས།',
    deleteDescSuffix: '. འདི་བྱེད་མི་ཐབས་སྦྱང་དུ་མི་རུང་།',
    deleteFailed: (name: string) => `"${name}" བཏོན་གཏང་མ་ཚུགས།`,
    toggleFailed: (name: string) => `"${name}" དུས་མཐུན་བཟོ་མ་ཚུགས།`,
    newSubscription: 'འཆས་རྗེས་གསར་པ།',
    restarting: 'གེ་ཝེ་འོན་སྐྱེད་བྱེད་བ...',
    restartNeeded: 'ཝེ་བོའི་འབྲེལ་མཉེ་སྤོས་ཟིན་ཡང་། མོ་འཕྲུལ་ཁང་འདུས་དང་ནང་ཞུགས་མ་འགྲོ་བར་གེ་ཝེ་འོན་སྐྱེད་དགོས།',
    restartGateway: 'གེ་ཝེ་འོན་སྐྱེད་བ།',
    restartingGateway: 'འོན་སྐྱེད་བྱེད་བ...',
    restartFailed: (detail: string) => `འཛུལ་སྒོ་ལོག་འགོ་བཙུགས་མ་ཚུགས།${detail}`,
    enabledRestarting: 'ཝེ་བོའི་འབྲེལ་མཉེ་སྤོས་ཟིན། གེ་ཝེ་འོན་སྐྱེད་བྱེད་བ...',
    all: 'ཚང་མ',
    deliverOnly: 'འདུས་པ་ཙམ་འདུས་པ།',
    createdTitle: 'འཆས་རྗེས་གསར་པ་གསར་དུ་སྦྱང་ཟིན།',
    createdSecretHint: 'སྒྲིག་གཞི་ད་ལྟར་ཀྱིས་བཤུལ་བ། འདི་ཙམ་ཞིག་མཛད་ཐུབ།',
    webhookUrl: 'ཝེ་བོའི་འབྲེལ་མཉེའི་URL',
    secretOnce: 'སྒྲིག་གཞི། (ཞིག་ཙམ་མཛད་ཐུབ)',
    done: 'ཟིན།',
    fieldName: 'མཚན།',
    fieldNamePlaceholder: 'དཔེར་ན། github-push',
    fieldDescription: 'བསྡུས་བཤད།',
    fieldDescriptionPlaceholder: 'འདི་ཝེ་ཧཱུྃ་ཀྱིས་གང་ཞིག་བྱེད་ཡོད། (དམིགས་བསལ།)',
    fieldEvents: 'བྱེད་བ་རྣམས།',
    fieldEventsPlaceholder: 'ཟེར་གྱིས་བསྡུས་ནས། ཡོངས་ཡིན་པར་བཀོད་དགོངས་པར་འདོད།',
    fieldSkills: 'ལས་ཀྱི་མཁས་པ།',
    fieldSkillsPlaceholder: 'ཟེར་གྱིས་བསྡུས་ནས་ལས་ཀྱི་མཁས་པའི་མཚན་བསྡུས། (དམིགས་བསལ།)',
    fieldDeliver: 'ལེགས་སུ་འདི་ལ།',
    fieldDeliverOnly: 'འདི་ཡིག་ཆ་ཙམ་ལེགས་སུ་འདི་ལ།',
    fieldPrompt: 'དོན་དམ།',
    fieldPromptPlaceholder: 'འདི་ཝེ་ཧཱུྃ་འབྱུང་སྐབས་ལས་རྒྱུད་ལ་གནང་བའི་ལམ་འགྲོའི་བཤད། (དམིགས་བསལ།)',
    nameRequired: 'མཚན་དགོས།',
    create: 'བཟོ་བསྐྲུན།',
    creating: 'བཟོ་བསྐྲུན་བཞིན་ཡོད།',
    created: 'སྤྲད་ཟིན།',
    createFailed: (detail: string) => `བཟོ་མ་ཚུགས་: ${detail}`,
    copy: 'འཕྲུ་བ།',
    deliverOptions: {
      log: 'རྟག་ཐོ།',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'དཔར་འབྲིན།',
      github_comment: 'GitHub བསྡུས་འཕྲིན།'
    }
  },
  profiles: {
    close: 'རྣམ་གཞག་སྒོ་བསྔལ།',
    nameHint: 'ཡིག་གེ་ཆུང་དང་གྲངས་ཆ་དང་མེ་གཅོད་དང་མེ་གཅེར་མཚོན། ཡིག་གེ་ཡང་ནམ་ཡང་གྲངས་ཆ་ནས་འགོ་དགོས།',
    title: 'རྣམ་གཞག',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'རྣམ་གཞག་བསྟེན་བཅོས...',
    loading: 'རྣམ་གཞག་མངོན་དུ་བསྐོར་བཞིན...',
    newProfile: 'རྣམ་གཞག་གསར་པ།',
    allProfiles: 'རྣམ་གཞག་ཀུན།',
    showAllProfiles: 'རྣམ་གཞག་ཀུན་མཚོན་བཏབ་',
    switchToProfile: name => `${name} ལུ་སོར་`,
    manageProfiles: 'རྣམ་གཞག་དོ་དོ་བསྐྱོད།',
    actionsFor: name => `${name} གི་བྱ་བ་ཚུ་`,
    color: 'སྤྱོད་ཚོན་…',
    colorFor: name => `${name} གི་ཚོས་གཞི་`,
    setColor: color => `ཚོས་གཞི་ ${color} སྒྲིགས་`,
    autoColor: 'རང་བྱུང་།',
    noProfiles: 'རྣམ་གཞག་གང་ཡིན་ཀྱང་མེད།',
    selectPrompt: 'རྣམ་གཞག་ཞིག་བསྟེན་ནས་ཞིབ་ཏུ་བལྟ།',
    refresh: 'རྣམ་གཞག་གསར་དུ་བསྐྱོད།',
    refreshing: 'སྤྱོད་ཚུལ་གསོ་བཞིན་པ',
    default: 'སྔོན་སྒྲིག',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'མཐའ་འཁོར་',
    defaultBadge: 'སྔོན་སྒྲིག',
    rename: 'མིང་བསྒྱུར',
    renameMenu: 'བསྒྱུར་བ་…',
    editSoul: 'SOUL.md རྩོས་བ་…',
    copySetup: 'བསྒྲུབ་བཟོ་བསྐྱར་བ',
    copying: 'བསྐྱར་བ་...',
    modelLabel: 'མསྒྲེད',
    skillsLabel: 'རིག་ལས',
    notSet: 'བཀོད་མེད',
    soulDesc: 'འདི་རྒྱུ་རྩེའི་ནང་དོན་གཞིར་བཅུར་བྱས་པའི་རྒྱུན་བཀོད་དང་མིག་སྲུབ་ཀྱི་ལས་སྲོལ།',
    soulOptional: 'མིན་དགོས་པ',
    soulPlaceholder: mode => `གསལ་སྡུད་འདི་གི་རིམ་ལུགས་བཀོད་རྒྱ་ / གཤིས་ལུགས།
${mode} གི་སྔོན་སྒྲིག་བཞག་ནི་ལུ་ སྟོངམ་བཞག།`,
    soulPlaceholderCloned: 'ཀྱི་རྐྱེན་བསྐྱར་ཟིན',
    soulPlaceholderEmpty: 'ཆན་མེད',
    unsavedChanges: 'ཞིང་མིན་བསོད་པའི་བསྐྱར་བ',
    loadingSoul: 'SOUL.md ལྟར་རེས་བ་...',
    emptySoul: 'SOUL.md ཆན་མེད — མིག་སྲུབ་ཀྱི་སྐད་ཆ་བྱས་འགོ་...',
    saving: 'ཞིང་བསོད་བ་...',
    saveSoul: 'SOUL.md ཞིང་བསོད་བ',
    deleteTitle: 'རྒྱུ་རྩེའི་དྲགས་པ་བཅུར་བ་དང་།',
    deleteDescPrefix: 'འདིས་',
    deleteDescMid: 'དེའི་',
    deleteDescSuffix: 'དག་ཁང་བཅུར་སོང་བ་དང་བསྲེགས་མིན།',
    deleting: 'བསད་ལེན་བྱེད་ཅིང་།',
    createDesc: 'ནང་བཞིན་ཕྱོགས་སུ་ལྡན་པའི་OpenAmer་གཞུང་ཁུལ་ཡིན། དབུལ་སྒྲིག་གཞི། ནུས་ལམ་དང་SOUL.md་སོ་སོ་ལྡན་པ་ཡིན།',
    nameLabel: 'མཚན་མིང',
    cloneFrom: 'འདེབས་མེད་ལས',
    cloneFromNone: 'གང་མེད། (སྟོང་ཆ།)',
    cloneFromDesc: 'འདེབས་མེད་ཀྱི་ཁུངས་ནང་བཞིན་ལས་དབུལ་སྒྲིག་གཞི། ནུས་ལམ་དང་SOUL.md་བཤུས་ལེན།',
    cloneFromDefault: 'འདེབས་མེད་ལས་སྤྱི་ལེབས',
    cloneFromDefaultDesc: 'ཁྱེད་ཀྱི་སྤྱི་ལེབས་ནང་བཞིན་ལས་དབུལ་སྒྲིག་གཞི། ནུས་ལམ་དང་SOUL.md་བཤུས་ལེན།',
    invalidName: hint => `མིང་ནུས་མེད། ${hint}`,
    nameRequired: 'མཚན་མིང་དགོས་རེད།',
    creating: 'གསར་སྐྱེད་བྱེད་ཅིང་།',
    createAction: 'ནང་བཞིན་གསར་སྐྱེད',
    renameTitle: 'ནང་བཞིན་མཚན་བསྒྲུབ',
    renameDescPrefix: 'མཚན་བསྒྲུབ་གསོན་ནས་ནང་བཞིན་གྲོང་ཁང་དང་འབུམ་སྒྲིག་སྡེ་ཤིག་ལ་',
    renameDescSuffix: '།',
    newNameLabel: 'མཚན་མིང་གསར་པ',
    renaming: 'མཚན་བསྒྲུབ་བྱེད་ཅིང་།',
    created: 'ནང་བཞིན་གསར་སྐྱེད་ཟིན',
    renamed: 'ནང་བཞིན་མཚན་བསྒྲུབ་ཟིན',
    deleted: 'ནང་བཞིན་བསད་ཟིན',
    setupCopied: 'སྒྲུབ་སྐྱོད་དང་ལས་བཤེར་བྱས་ཟིན',
    soulSaved: 'SOUL.md ཉར་ཚགས་བྱས',
    failedLoad: 'སྤྱོད་ཚུལ་འཇུག་མ་ཐུབ',
    failedDelete: 'སྤྱོད་ཚུལ་བསུབ་མ་ཐུབ',
    failedCopy: 'གཞི་བཙུགས་བཀའ་བརྡ་འདྲ་བཤུས་བྱེད་མ་ཐུབ',
    failedLoadSoul: 'SOUL.md འཇུག་མ་ཐུབ',
    failedSaveSoul: 'SOUL.md ཉར་ཚགས་བྱེད་མ་ཐུབ',
    failedCreate: 'སྤྱོད་ཚུལ་བཟོ་མ་ཐུབ',
    failedRename: 'སྤྱོད་ཚུལ་མིང་བསྒྱུར་མ་ཐུབ'
  },
  cron: {
    close: 'cron ཁ་རྒྱག',
    title: 'ཆ་སྒྲིག་བྱས་པའི་ལས་འགན',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'cron ལས་འགན་འཚོལ...',
    loading: 'cron ལས་འགན་འཇུག་བཞིན...',
    states: {
      enabled: 'ནུས་ཡོད',
      scheduled: 'ཆ་སྒྲིག་བྱས་པ',
      running: 'འགྲོ་བཞིན',
      paused: 'མཚམས་བཞག་ཡོད',
      disabled: 'ནུས་མེད',
      error: 'འཛོལ་བ',
      completed: 'མཇུག་སྒྲིལ་ཡོད'
    },
    deliveryLabels: {
      local: 'དེསཀཏོཔ་འདི',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ཡི་མེལ'
    },
    scheduleLabels: {
      daily: 'ཉིན་རེར',
      weekdays: 'བདུད་ཕྲག་སྡེ',
      weekly: 'བདུད་ཕྲག་རེ',
      monthly: 'ཟླཝ་རེ',
      hourly: 'ཆུ་ཚོད་རེ',
      'every-15-minutes': 'ཆུ་ཚོད་བཅུ་གང་རེ',
      custom: 'སྒྲུབ་མོ'
    },
    scheduleHints: {
      daily: 'ཉིན་རེར་མཉེ་སྐར་༩:༠༠་ལ།',
      weekdays: 'བདུད་ཕྲག་སྡེ་ལས་བསྡུས་པ་ལ་མཉེ་སྐར་༩:༠༠་ལ།',
      weekly: 'བདུད་ཕྲག་སྡེ་རེར་མཉེ་སྐར་༩:༠༠་ལ།',
      monthly: 'ཟླཝ་རེར་ནང་གི་དཔལ་རྩམ་པ་ལ་མཉེ་སྐར་༩:༠༠་ལ།',
      hourly: 'ཆུ་ཚོད་རེའི་རྒྱུ་མཚར་ལ།',
      'every-15-minutes': 'ཆུ་ཚོད་བཅུ་གང་རེ',
      custom: 'ཀྲོན་སྐད་ཡང་ནི་རང་བཞིན་གྱི་སྐད'
    },
    days: {
      '0': 'ཉིན་རྩའི་བདུད་ཕྲག',
      '1': 'བདུད་ཕྲག་སྡེ',
      '2': 'གཟའ་མིག་དམར',
      '3': 'གཟའ་ལྷག་པ',
      '4': 'གཟའ་ཕུར་བུ',
      '5': 'གཟའ་པ་སངས',
      '6': 'གཟའ་སྤེན་པ',
      '7': 'གཟའ་ཉི་མ'
    },
    dayFallback: value => `ཉིནམ་ ${value}`,
    everyDayAt: time => `ཉིནམ་རེ་ལུ་ ${time} ལུ།`,
    weekdaysAt: time => `ལཱ་གི་ཉིནམ་ཚུ་ནང་ ${time} ལུ།`,
    everyDayOfWeekAt: (day, time) => `${day} རེ་ལུ་ ${time} ལུ།`,
    monthlyOnDayAt: (dayOfMonth, time) => `ཟླཝ་རེའི་ཚེས་ ${dayOfMonth} གི་ ${time} ལུ།`,
    topOfHour: 'ཆུ་ཚོད་རེ་རེའི་མགོ་སྟོད་ལ',
    everyHourAt: minute => `ཆུ་ཚོད་རེའི་སྐར་མ་ ${minute} ལུ།`,
    newCron: 'cron གསར་པ',
    emptyDescNew:
      'cron བརྗོད་པ་ཞིག་གི་སྒང་ལ་ལག་བསྟར་བྱེད་པའི་བརྗོད་གཞི་ཅིག་ཆ་སྒྲིག་བྱེད། OpenAmer གྱིས་དེ་ལག་བསྟར་བྱས་ཏེ་གྲུབ་འབྲས་ཁྱེད་ཀྱིས་འདེམས་པའི་འགྲོ་ས་ལ་སྤྲོད་ངེས།',
    emptyDescSearch: 'ཞིབ་འཚོལ་རྒྱ་ཆེ་བ་ཞིག་ཚོད་ལྟ་བྱོས།',
    emptyTitleNew: 'ད་དུང་དུས་ཚོད་བཀོད་པའི་ལས་འགན་མེད།',
    emptyTitleSearch: 'མཐུན་པ་མེད།',
    last: 'མཐའ་མ།:',
    next: 'རྗེས་མ།:',
    noRuns: 'ད་དུང་ལག་བསྟར་མེད།',
    manage: 'དོ་དམ།',
    showRuns: 'ལས་རྩོལ་མཚོན།',
    hideRuns: 'ལས་རྩོལ་བསྐྱོད།',
    runHistory: 'ལས་རྩོལ་ལས་རྒྱུད།',
    actionsFor: title => `${title} གི་བྱ་བ་ཚུ།`,
    actionsTitle: 'ཁྲན་རྩལ་ལས་རྩོལ།',
    resume: 'ཀྲོན་སྐྱེད་བསྐྱེད',
    pause: 'ཀྲོན་སྦྲུལ་བཞག',
    resumeTitle: 'སྐྱེད་བསྐྱེད',
    pauseTitle: 'སྦྲུལ་བཞག',
    triggerNow: 'ད་ལྟའི་བརྒྱུད་སྦྲུལ',
    edit: 'ཀྲོན་བཅོས་བཅོས',
    deleteTitle: 'ཀྲོན་ལས་འཕོལ་བཅས་དང་ཡིན།',
    deleteDescPrefix: 'འདིས་',
    deleteDescSuffix: 'གཏོང་བཅས། འདིས་བརྒྱུད་སྦྲུལ་ད་བདེན་ནས་བཀག།',
    deleting: 'འཕོལ་བཅས་བྱུང་བ...',
    resumed: 'ཀྲོན་སྐྱེད་བསྐྱེད།',
    paused: 'ཀྲོན་སྦྲུལ་བཞག།',
    triggered: 'ཀྲོན་བརྒྱུད་སྦྲུལ།',
    deleted: 'ཀྲོན་འཕོལ་བཅས།',
    created: 'ཀྲོན་གསར་བཟོས།',
    updated: 'ཀྲོན་བཅོས་བཅོས།',
    failedLoad: 'ཀྲོན་ལས་འཚོལ་མིན་གྲུབ',
    failedUpdate: 'ཀྲོན་ལས་བཅོས་མིན་གྲུབ',
    failedTrigger: 'ཀྲོན་ལས་བརྒྱུད་སྦྲུལ་མིན་གྲུབ',
    failedDelete: 'ཀྲོན་ལས་འཕོལ་བཅས་མིན་གྲུབ',
    failedSave: 'ཁྲན་རྩལ་བསྡུས་མི་ཐུབ།',
    editTitle: 'ཁྲན་རྩལ་བཅོས་འདི།',
    createTitle: 'ཁྲན་རྩལ་གསར་པ།',
    editDesc: 'དུས་ཐེང་འདི། དེ་ནས་ལས་རྩོལ་རྗེས་མཚོན་ཐུབ།',
    createDesc:
      'དེང་འབྲེལ་བསྐྱེད་ཐུབ་པར་ཁྲན་རྩལ་བཀོད། “ཡིག་ཆ་བཅབ་པ་བཅས་པ” ཡིན་ན་“ཆ་ཚང་ད་གོང་༡༥” ལྟར་གླིང་ཡིག་གཟུགས་ཀྱང་གོས་ནས།',
    nameLabel: 'མཚན།',
    namePlaceholder: 'དཔོ་སྔ་མའི་བཤད་གཏོད།',
    promptLabel: 'དེང་འབྲེལ་བསྐྱོད།',
    promptPlaceholder:
      'ངའི་མཇུག་མེད་ཀྱི་Slack ཐད་ཀར་མཚོན་དང་ཁྱེད་ཀྱི་དྲན་ཤོག་གི་ལས་ཀྱི་སྤྱིས་དངོས་གྲགས་པའི་ཁ་ཤས་གསུམ་བཅས་དཔར་འདོན་གཟིགས།',
    frequencyLabel: 'ཡིག་ཚད།',
    deliverLabel: 'འདོན་མཚོན་གནས།',
    deliverNeedsHomeChannel: 'གནས་ཁང་ཁྱེད་ཀྱི་དངོས་མཚོན་གནས་སྔོན་ནས་བསྲི་བྱེད་དགོས།',
    modelLabel: 'རིག་གནས་དཔེ་མ།',
    modelDefault: 'སྤྱིར་བཏང་རིག་གནས་དཔེ་མ།',
    customScheduleLabel: 'ཁྱད་དུས་དུས་ཚུལ།',
    customPlaceholder: '0 9 * * * ཡང་ན་ལམ་རེད་ཀྱི་སྔ་ཆ་ད་གོང་༩',
    customHint: 'ཁྲན་རྩལ་རྗེས་འདྲི་ཡང་ན་“ཆ་ཚང་ད་གོང་༡” ཡིན་ན་“ལམ་རེད་ཀྱི་སྔ་ཆ་ད་གོང་༩” ལྟར་གླིང་བཤད།',
    optional: 'རེད་མེད་བསམ་འགྲོད།',
    promptRequired: 'དེང་འབྲེལ་བསྐྱོད་ངག་རེད་དགོས།',
    promptScheduleRequired: 'དེང་འབྲེལ་བསྐྱོད་དང་དུས་ཚུལ་ངག་རེད་དགོས།',
    scheduleRequired: 'དུས་ཚུལ་ངག་རེད་དགོས།',
    scriptOnlyEditHint: 'ནང་བསྡུས་ཙམ་པའི་རྩལ། (AI དེང་འབྲེལ་མེད།) རྩལ་གྲངས།',
    saveChanges: 'བཅོས་འདི་བསྡུས།',
    createAction: 'ཁྲན་རྩལ་གསར་པ་བསྐྱེད།',
    tabs: {
      jobs: 'རྩལ་ལས་རྩོལ།',
      blueprints: 'འཆར་གཞི་དཔེ།'
    },
    blueprints: {
      tab: 'འཆར་གཞི་དཔེ།',
      startFrom: 'འདི་ནས་འགོ་བ་ལ།',
      custom: 'ཁྱད་དུས།',
      subtitle: 'གསར་ནས་མེད་པའི་རང་འབྲེལ་རྩལ།',
      dialogDesc: 'ཞིབ་བཤེར་དང་དུས་ཚུལ་བཀོད།',
      scheduleIt: 'དུས་ཚུལ་བཀོད།',
      scheduling: 'དུས་ཚུལ་བཀོད་བཞིན་པ།',
      scheduled: 'འཆར་གཞི་དཔེ་དུས་ཚུལ་བཀོད།',
      loading: 'འཆར་གཞི་དཔེ་ལྟ་བ་བཞིན་པ།',
      failedLoad: 'བོད་འབྲེལ་མཚོན་སྤྱི་མ་ཐག་པ།',
      emptyTitle: 'བོད་འབྲེལ་མཚོན་སྤྱི་མ་ཡོད།',
      emptyDesc: 'འདི་ཁྱབ་ལ་རང་བའི་འབྲེལ་མཚོན་སྤྱི་མ་ཡོད།'
    },
    runOk: 'ཨོ་ཀེ།',
    runFailed: 'ཕམ་སོང་།'
  },
  artifacts: {
    search: 'རྒྱུ་མཚན་བཤེར་བ...',
    refresh: 'རྒྱུ་མཚན་གསར་དུ་བསྐྱེད།',
    refreshing: 'རྒྱུ་མཚན་གསར་དུ་བསྐྱེད་བྱེད་ཡོད།',
    indexing: 'རྐྱང་བའི་ལས་སྐབས་ཀྱི་རྒྱུ་མཚན་སྡེ་དམ་བསྒྲུབ་བྱེད་ཡོད།',
    tabAll: 'ཚང་མ',
    tabImages: 'མཚོན་རྒྱུ',
    tabFiles: 'ཡིག་ཆ་མཁན',
    tabLinks: 'དྲིས་པ',
    noArtifactsTitle: 'རྒྱུ་མཚན་མ་རྙེད་པ།',
    noArtifactsDesc: 'ལས་སྐབས་ཀྱིས་མཚོན་རྒྱུ་དང་ཡིག་ཆ་འབྲས་བུ་བསྐྱེད་པ་འདིར་སྣང་ངེ།',
    failedLoad: 'རྒྱུ་མཚན་མ་ཐག་པ།',
    openFailed: 'ཁ་བསྐྱོད་མ་ཐག་པ།',
    itemsImage: 'མཚོན་རྒྱུ',
    itemsLink: 'དྲིས་པ',
    itemsFile: 'ཡིག་ཆ',
    itemsGeneric: 'དངོས་རྣམས',
    zero: '༠',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} གི་ཤོག་ལེབ་ ${page} ལུ་འགྱོ།`,
    colTitleLink: 'དྲིས་པའི་མཚོན་གྲུབ',
    colTitleFile: 'མཚན',
    colTitleDefault: 'མཚོན་གྲུབ / མཚན',
    colLocationLink: 'དྲིས་པའི་ས་གནས',
    colLocationFile: 'ལམ་འགྲེམ',
    colLocationDefault: 'ས་གནས',
    colSession: 'ལས་སྐབས',
    kindImage: 'མཚོན་རྒྱུ',
    kindFile: 'ཡིག་ཆ',
    kindLink: 'དྲིས་པ',
    chat: 'བརྡ་ཁྱད',
    copyUrl: 'དྲིས་པའི་ས་གནས་བཤུས་པ།',
    copyPath: 'ལམ་འགྲེམ་བཤུས་པ།'
  },
  sidebar: {
    nav: {
      'new-session': 'ལས་སྐབས་གསར་པ',
      skills: 'ནུས་ལམ་ལྷག',
      messaging: 'བརྡ་འཕྲི་འབྲེལ་བ',
      artifacts: 'རྒྱུ་མཚན'
    },
    searchAria: 'ལས་སྐབས་བཤེར་བ',
    searchPlaceholder: 'ལས་སྐབས་བཤེར་བ…',
    clearSearch: 'བཤེར་སྟེང་གཙང་བ།',
    noMatch: query => `“${query}” དང་མཐུན་པའི་ལཱ་ཡུན་མིན་འདུག།`,
    results: 'འབྲས་མེད།',
    pinned: 'བཀོད་འབུམ།',
    sessions: 'ལས་ཤགས།',
    cronJobs: 'དེ་རེམས་ཀྱི་ལས་ཤགས།',
    groupAriaGrouped: 'ལས་ཤགས་བཅས་གཅིག་ཏུ་མཚོན།',
    groupAriaUngrouped: 'ལས་ཤགས་ལས་ཁང་ལྟར་སྡོམ།',
    showProjects: 'ལས་འགོམས་མཚོན།',
    showSessions: 'ལས་ཤགས་མཚོན།',
    groupTitleGrouped: 'ལས་ཤགས་སྡོམ་བྱུང་བསྐྱེད།',
    groupTitleUngrouped: 'ལས་ཁང་ལྟར་སྡོམ།',
    allPinned: 'འདིར་ཡོད་མདུང་གཞི་བཀོད་ཡོད། ད་ལྟ་གྲོས་བཀོད་བསྐྱེད་ན་སྟབས་ཅན་དུ་མཚོན་ཐུབ།',
    shiftClickHint: 'གྲོས་ལ་Shift-click དྲགས་པས་བཀོད།',
    noWorkspace: 'ལས་ཁང་མེད།',
    noProject: 'ལས་འགོམས་མེད།',
    projectEmpty: 'ལས་ཤགས་མེད་ཡོད།',
    noSessions: 'ལས་ཤགས་མེད་ཡོད།',
    projects: {
      sectionLabel: 'ལས་འགོམས།',
      newButton: 'ལས་འགོམས་གསར།',
      createTitle: 'ལས་འགོམས་གསར།',
      createDesc: 'ལས་ཁང་གི་མིང་བཏོན་ཏེ་དངོས་མིག་ཁང་གཅིག་ཡང་ལྷག་གསར་བསྐྱེད།',
      renameTitle: 'ལས་འགོམས་མིང་བསྒྱུར།',
      addFolderTitle: 'དངོས་མིག་ཁང་རེ་བསྐྱེད།',
      namePlaceholder: 'དཔེ་ན། སྐར་ལས་ཁང་',
      foldersLabel: 'དངོས་མིག་ཁང་ཁྲོད།',
      ideaLabel: 'བསམ་དཔོ།',
      ideaPlaceholder: 'འདི་འགས་ལས་ཀྱི་སྐྱེས་གནས་གང་ཡིན། (IDEA.md ནས་བསྡུས།)',
      ideaGenerate: 'སྐྱེས་གནས་བསྐར།',
      ideaGenerating: 'བསྐར་བཞིན་ཡོད།',
      ideaShuffle: 'དཔེ་མཚོན་བསྐར་བཤར།',
      noFolders: 'དངོས་གྲུབ་གང་ཡང་མ་བསྡེབས།',
      addFolder: 'དངོས་གྲུབ་བསྡེབས།',
      primaryBadge: 'གཙོ་བོ།',
      removeFolder: 'བསྐྱོད།',
      create: 'བསྐྱེད།',
      menu: 'འགས་ལས་ལས་ཀྱི་བཀའ་མདོན།',
      menuRename: 'མཚན་བསྒྲུབ་བྱེད།',
      menuAppearance: 'མདོག་དང་རང་བཞག',
      noColor: 'མདོག་གང་ཡང་མེད།',
      menuAddFolder: 'དངོས་གྲུབ་བསྡེབས།',
      menuSetActive: 'སྤྱོད་ཡུལ་ཏུ་བཀོལ།',
      menuDelete: 'སྤིན་མོ།',
      reveal: 'དངོས་གྲུབ་ནང་མཚོན་གཟིགས།',
      copyPath: 'ལམ་ཕྲེང་བཤུས།',
      removeFromSidebar: 'སྐྱེས་གནས་སྟེགས་ནས་བསྐྱོང་བཀག',
      createFailed: 'འགས་ལས་བསྐྱེད་མི་ཐུབ།',
      staleBackend:
        '`OpenAmer` ནས་རྩལ་ཐུབ་སྤྱོད་འཛུགས་བྱེད་པར་ཁྱེད་ཀྱི་རྒྱུ་གཞི་དེ་ནི་དེ་རིགས་གྱི་རྟག་ཐུན་ལས་ལས་གནས་ལྗོངས་ཡིན་ཏེ་བསྒྱུར་དགོས། (ནང་ཚོང་ནས་བསྒྱུར་བཟོ་ནས་རྒྱུ་གཞི་བསྒྱུར་བཟོ་བ)',
      deleteConfirm: 'བསྡད་པའི་རྩལ་ཐུབ་འདོན་པ་འདི་ལ་ཡོད་ཀྱང་ཡིག་ཆ་དང་གིཏ་རྡོ་མེད་དང་སབྲོན་ཡུལ་གྱི་ལས་སྲིད་ཡོད་མེད།',
      startWork: 'སབྲོན་ཡུལ་གསར་པ།',
      newWorktreeTitle: 'སབྲོན་ཡུལ་གསར་པ།',
      newWorktreeDesc: 'འདི་སབྲོན་ཡུལ་ལ་སྐྱེས་རིང་གི་མཚན་སྔགས་བཀོད།',
      branchPlaceholder: 'དཔེར་མཚོན་ན། `my-feature`',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'སྐྱེས་རིང་བསྡུས།',
      baseBranchNone: 'སྐྱེས་རིང་མ་རྙམས།',
      startWorkFailed: 'སབྲོན་ཡུལ་གསར་པ་མིན་ཐུབ་པ།',
      convertBranch: 'སྐྱེས་རིང་བསྒྱུར་བྱེད་ཐུབ།',
      convertBranchTitle: 'སྐྱེས་རིང་བསྒྱུར་བྱེད།',
      convertBranchDesc: 'ཟག་བཅོས་ཟིན་པའི་སྐྱེས་རིང་བསྟེན་ན། ཡོད་ཚད་མེད་ཀྱི་སྐྱེས་རིང་ལ་སབྲོན་ཡུལ་གསར་པ་བྱེད།',
      convertBranchPlaceholder: 'སྐྱེས་རིང་བསྡུས།',
      convertBranchInstead: 'སྐྱེས་རིང་རྙམས་ཟིན་པ་བསྒྱུར་བྱེད།',
      branchOpenExisting: 'བསྟེན།',
      branchSwitchHome: 'ཁྱེད་གཞིའི་ས་གནས་བསྟེན།',
      branchCreateWorktree: 'སབྲོན་ཡུལ་གསར་པ།',
      branchesLoading: 'སྐྱེས་རིང་ལྟར་བཀོད་ཡོད།',
      noBranches: 'སྐྱེས་རིང་མ་རྙམས།',
      removeWorktree: 'སབྲོན་ཡུལ་འདོན་པ།',
      removeWorktreeFailed: 'ལས་རྩི་བསྐྱོད་ཐབ་མེད་པ་བསྟན་འགྲུབ་ཡོད་སྲིད།',
      removeWorktreeConfirm:
        'གིཊ་ནས་འདི་བསྐྱོད་ན་ལས་རྩི་ཁང་དངོས་མིག་ཁང་དེ་དག་དུས་སུ་འཇུག་ཡོད། ཡང་ན་སྒྲོན་མཐའ་ནས་ལས་རྩི་ཁང་བཅུག་ཏེ་དངོས་མིག་ཁང་དེའི་ནང་དུ་བསྐྱེད།',
      removeWorktreeDirty:
        'འདི་ལས་རྩི་ལ་མ་འཇུགས་པའི་བསྒྱུར་བཅོས་ཡོད། འདེབས་བསྐྱོད་ན་དེ་དག་ལས་སུ་འཇུག ཡང་ན་སྒྲོན་མཐའ་ནས་ལས་རྩི་ཁང་བཅུག་ཏེ་དངོས་མིག་ཁང་དེར་བསྐྱེད།',
      forceRemove: 'འདེབས་བསྐྱོད།',
      enter: label => `${label} ཁ་ཕྱེ།`,
      reorder: label => `${label} གི་གོ་རིམ་བསྐྱར་སྒྲིག་འབད།`,
      toggle: label => `${label} གི་ལཱ་ཡུན་ཚུ་སྟོན་ཡང་ན་སྦ།`,
      back: 'ལས་འགོམས་ཀུན།'
    },
    newSessionIn: label => `${label} ནང་ལཱ་ཡུན་གསརཔ་བཟོ།`,
    showMoreIn: (count, label) => `${count} མང་བ་ ${label} ནང་ སྟོན`,
    loading: 'མཚོན་སྟེང་…',
    loadMore: 'དེ་མང་པོ་རེད་ལེགས་འཇུག',
    loadCount: step => `ཧེང་སྐལ་ ${step} མངོན་གསལ་འབད།`,
    row: {
      pin: 'བཀོད།',
      unpin: 'བཀོད་རྐྱང་བསྐྱེད།',
      copyId: 'ID འགྲེལ་བཤུལ།',
      export: 'འདོན་ལེན།',
      branchFrom: 'ཡར་མེས།',
      rename: 'མིང་བསྒྱུར།',
      archive: 'དེ་དག་ཕྱིར་འཇོག',
      newWindow: 'སྒྲོན་ཁང་གསར།',
      hideTabBar: 'ཊེབ་བར་ཐིག་སྦེད།',
      openInNewTab: 'ཊེབ་གསར་པར་ཁ་ཕྱེ།',
      openInSplit: 'བགོ་བཤའ་ནང་ཁ་ཕྱེ།',
      copyIdFailed: 'ལས་ཚོགས་ཨའི་ཌི་འདྲ་བཤུས་བྱེད་མ་ཐུབ།',
      actionsFor: title => `${title} གི་བྱ་བ་ཚུ།`,
      sessionActions: 'ལས་ཚོགས་ཀྱི་བྱ་བ།',
      sessionRunning: 'ལས་ཚོགས་འགྲོ་བཞིན་པ།',
      needsInput: 'ཁྱེད་ཀྱི་ནང་འཇུག་དགོས།',
      waitingForAnswer: 'ཁྱེད་ཀྱི་ལན་ལ་སྒུག་བཞིན་པ།',
      finishedUnread: 'མཇུག་སྒྲིལ་ཟིན། — མ་ཀློག་པ།',
      backgroundRunning: 'རྒྱབ་ལྗོངས་ལས་འགན་འགྲོ་བཞིན་པ།',
      handoffOrigin: platform => `${platform} ལས་རྩིས་སྤྲོད་འབད་ཡོད།`,
      ownedByProfile: profile => `གསལ་སྡུད་: ${profile}`,
      renamed: 'མིང་བསྐྱར་བཏགས་ཟིན།',
      renameFailed: 'མིང་བསྐྱར་བཏགས་མ་ཐུབ།',
      renameTitle: 'ལས་ཚོགས་ཀྱི་མིང་བསྐྱར་བཏགས།',
      renameDesc: 'ཁ་བརྡ་འདིར་ཡིད་ལ་འཛིན་སླ་བའི་མིང་ཞིག་སྤྲོད། སྟོང་པ་བཞག་ན་བསུབ།',
      untitledPlaceholder: 'མིང་མེད་ཀྱི་ཚོགས་ཐོ',
      untitledChat: id => `ཁ་སླབ་ ${id}`,
      ageNow: 'ད་ལྟོ',
      ageDay: 'ཉི',
      ageHour: 'ཆུ',
      ageMin: 'སྐར'
    },
    dateDivider: {
      today: 'དེ་རིང་སྔོན་ལ',
      yesterday: 'ཁ་ཉིན',
      thisWeek: 'བདུན་ཕྲག་འདིའི་སྔོན་ལ',
      lastWeek: 'བདུན་ཕྲག་སྔོན་མ',
      thisMonth: 'ཟླ་འདིའི་སྔོན་ལ'
    }
  },
  composer: {
    message: 'འཕྲིན་དོན',
    wakingProfile: profile => `${profile} གཉིད་ལས་སློང་དོ་…`,
    placeholderStarting: 'OpenAmer འགོ་ཚོང་སྐྱེད་པ...',
    placeholderReconnecting: 'OpenAmer… ལ་ཡིག་སྐད་ལྟ་བཤེར་འཇོག་བྱེད་ཐུབ་',
    placeholderFollowUp: 'སྔོན་འགྲོའི་སྐད་ཆ་མཚོན་པ',
    newSessionPlaceholders: [
      'ང་བཅས་ག་ཅི་བཟོ་ནི་སྨོ?',
      'OpenAmer ལུ་ལཱ་ཅིག་སྤྲོད།',
      'ཁྱོད་ཀྱིས་ག་ཅི་མནོ་དོ་སྨོ?',
      'ཁྱོད་ལུ་ག་ཅི་དགོཔ་ཨིན་ན་འགྲེལ་བཤད་རྐྱབ།',
      'ང་བཅས་ཀྱིས་ག་ཅི་འབད་ནི་སྨོ?',
      'ག་ཅི་འབད་རུང་འདྲི།',
      'དམིགས་གཏད་ཅིག་ལས་འགོ་བཙུགས།'
    ],
    followUpPlaceholders: [
      'འཕྲོ་མཐུད་འཕྲིན་དོན་ཅིག་གཏང་།',
      'རྒྱབ་ཁུངས་ཁ་གསལ་ཁ་སྐོང་རྐྱབ།',
      'ཞུ་བ་ཁ་གསལ་བཟོ།',
      'ཤུལ་མ་ག་ཅི་སྨོ?',
      'འཕྲོ་མཐུད་འབད།',
      'ད་རུང་མདུན་སྐྱོད་འབད།',
      'བདེ་སྒྲིག་ཡང་ན་འཕྲོ་མཐུད་འབད།'
    ],
    startVoice: 'ཡིག་སྐད་ལྟ་འགྲོའི་ཚོགས་འགོ་སྐྱེད་པ',
    queueMessage: 'འགྲིག་སྐད་འཁིལ་བ',
    steer: 'ད་ལྟའི་རྒྱུན་འགྲོའི་ཁུག་འཇུག',
    stop: 'བཀག',
    send: 'མཚོན',
    speaking: 'སྐད་བསྐྱར་གཏོང་བྱེད་ཐུབ',
    transcribing: 'སྐད་ཆ་ཕྲི་བསྐྱར་གཏོང་བྱེད་ཐུབ',
    thinking: 'རྒྱུན་ལས་བྱེད',
    muted: 'ཡིག་སྐད་བསྒྲུབ',
    listening: 'ཉན་ནས',
    muteMic: 'མིག་སྐད་བསྒྲུབ',
    unmuteMic: 'མིག་སྐད་མི་བསྒྲུབ',
    stopListening: 'ཉན་ནས་བཀག་ནས་མཚོན',
    stopShort: 'བཀག',
    endConversation: 'ཡིག་སྐད་ལྟ་འགྲོའི་ཚོགས་མྱུར',
    endShort: 'མྱུར',
    stopDictation: 'བསྐྱར་ཚིག་བཀག',
    transcribingDictation: 'སྐར་འགྲེལ་དེང་སྒྲིག་བྱེད་པ།',
    voiceDictation: 'སྐར་འགྲེལ་སྒྲུབ་སྐར།',
    speakReplies: 'ལན་བསྡུས་ཀྱིས་སྒྲིག་གནང་བྱེད།',
    stopSpeakingReplies: 'ལན་བསྡུས་སྒྲིག་གནང་བྱེད་པ་བཀག',
    lookupLoading: 'འཚོལ་བ་…',
    lookupNoMatches: 'མཐུན་མེད།',
    lookupTry: 'བསྟར་བཏོན།',
    lookupOr: 'ཡང་ན།',
    commonCommands: 'རྒྱུན་ཆེན་སྤྱོད་ཡུལ།',
    hotkeys: 'མགོགས་མེད་སྟོན།',
    helpFooter: 'ཡོངས་སྤྲོད་གསུམ་འགྲོ། · བརྒྱུད་མེད་གསལ་བ།',
    commandDescs: {
      '/help': 'སྤྱོད་ཡུལ་ཡོངས་བསྡུས། + མགོགས་མེད་སྟོན།',
      '/clear': 'ལས་གཞི་གསར་པ་འགོ་བ།',
      '/resume': 'སྔོན་གྲུབ་ལས་གཞི་སྐྱེད་བྱེད།',
      '/details': 'དྲི་བརྗོད་སྤྱིའི་ཞིབ་རིམ་ཚད་ལྟར་བསྟོན།',
      '/copy': 'འདམ་བསའ་ཡང་ན་ལས་ཀྱི་བཤེས་པའི་མཇུག་སྲིད་དང་བཤུལ།',
      '/quit': 'OpenAmer ལས་འདོན་འགྲོ།'
    },
    hotkeyDescs: {
      'composer.mention': 'ཡིག་ཆ། འདུག་སྡེ། urls, `git` སྲ་བརྒྱུད་སྒྲུབ་ལ་དྲངས་ཡོད།',
      'composer.slash': 'ཕྱེ་བའི་སྤྱོད་ཡུལ་ཟོག།',
      'composer.help': 'འདི་རྣམས་ཀྱི་གནད་ཐོན་རྟག་ཏུ་བཀག (བཅུབ་བསྐར་ལ་བཅུ།)',
      'composer.sendNewline': 'གཏོང་ · གྲལ་གསར་པར་ Shift+Enter',
      'composer.sendQueued': 'གྲལ་སྒྲིག་ཤུལ་མའི་རེས་གཏོང',
      'keybinds.openPanel': 'ཡིག་ཐོའི་མགྱོགས་ལམ་ཚང་མ',
      'composer.cancel': 'པོཔོ་ཝར་བརྒྱབ་ · ལག་བསྟར་ཆ་མེད',
      'composer.history': 'པོཔོ་ཝར་ / ལོ་རྒྱུས་བསྐྱར་སྐོར'
    },
    attachUrlTitle: 'URL མཉམ་སྦྲགས་བྱེད',
    attachUrlDesc: 'OpenAmer གིས་ཤོག་ངོས་དེ་ལེན་ཞིང་། རེས་འདིའི་སྐབས་དོན་དུ་འཇུག་ངེས།',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL ཆ་ཚང་འཇུག། དཔེར་ན།',
    attach: 'མཉམ་སྦྲགས',
    queued: count => `${count} གྲལ་ནང་བཙུགས་ཡོད།`,
    queuedPaused: count => `${count} གྲལ་ནང་བཙུགས་ཡོད། — ཐེམ་ཡོད།`,
    attachmentOnly: 'ཟུར་སྦྱོར་ཁོ་ནའི་ལན',
    emptyTurn: 'སྟོང་པའི་ལན',
    attachments: count => `${count} མཉམ་སྦྲགས་${count === 1 ? '' : 's'}`,
    editingInComposer: 'རྩོམ་སྒྲིག་སར་བཟོ་བཅོས་བྱེད་བཞིན',
    editingQueuedInComposer: 'རྩོམ་སྒྲིག་སར་ཕྱིར་སྒུག་ལན་བཟོ་བཅོས་བྱེད་བཞིན',
    queueEdit: 'བཟོ་བཅོས',
    queueSendNext: 'རྗེས་མ',
    queueSend: 'གཏོང',
    queueDelete: 'བསུབ',
    queueResume: 'སླར་འགོ་',
    queueResumeTip: 'མཚམས་འཇོག་གིས་བཀག་པ — ཕྱིར་སྒུག་ལན་ཚུ་གཏོང་བ་སླར་འགོ་བཙུག',
    queueStuckTitle: 'ཕྱིར་སྒུག་འཕྲིན་བཏང་མེད',
    queueStuckBody: 'ཕྱིར་སྒུག་ལན་ཅིག་གཏོང་བར་ལན་མང་ཕམ་སོང་། ད་དུང་ཕྱིར་སྒུག་ནང་ཡོད — སླར་གཏོང་བར་ཚོད་ལྟ་བྱོས',
    previewUnavailable: 'སྔོན་ལྟ་མི་ཐོབ',
    previewLabel: label => `སྔོན་ལྟ་ ${label}`,
    couldNotPreview: label => `${label} སྔོན་ལྟ་འབད་མ་ཚུགས།`,
    removeAttachment: label => `${label} རྩ་བསྐྲད་གཏང་།`,
    dictating: 'བཤད་འབྲི་བྱེད་བཞིན',
    preparingAudio: 'སྒྲ་གྲ་སྒྲིག་བྱེད་བཞིན',
    speakingResponse: 'ལན་བཤད་བཞིན',
    readingAloud: 'སྒྲ་ཐོག་ཀློག་བཞིན',
    themeSuggestions: 'ཌེསཀ་ཐོཔ་བརྗོད་གཞིའི་གྲོས་སྟོན',
    noMatchingThemes: 'མཐུན་པའི་བརྗོད་གཞི་མི་འདུག',
    themeTryPre: 'ཚོད་ལྟ',
    themeTryPost: '།',
    attachLabel: 'ཁ་སྣོན',
    files: 'ཡིག་ཆ་ཚུ་…',
    folder: 'སྣོད་ཁུག་…',
    images: 'པར་རིས་ཚུ་…',
    pasteImage: 'པར་རིས་སྦྱར་',
    url: 'དྲ་འབྲེལ་…',
    promptSnippets: 'སྐུལ་མ་ཐུང་ཀུ་ཚུ་…',
    tipPre: 'ཁ་གསལ། བཙུགས་',
    tipPost: 'ཡིག་ཆ་ཚུ་ ནང་འཁོད་ལུ་ གཞི་བསྟུན་འབད་ནི་ལུ།',
    snippetsTitle: 'སྐུལ་མ་ཐུང་ཀུ་ཚུ་',
    snippetsDesc: 'འགོ་འཛུགས་སྐུལ་མ་ཅིག་ རྩོམ་སྒྲིག་ནང་ བཤུད་འབད།',
    dropFiles: 'ཁ་སྣོན་འབད་ནི་ལུ་ ཡིག་ཆ་ཚུ་ བཤུད་འབད།',
    dropSession: 'ཁ་བརྡ་འདི་ འབྲེལ་མཐུད་འབད་ནི་ལུ་ བཤུད་འབད།',
    snippets: {
      codeReview: {
        label: 'ཀོཌ་བསྐྱར་ཞིབ།',
        description:
          'ད་ལྟོའི་བསྒྱུར་བཅོས་འདི་ ཕྱིར་ལོག་དང་ བརྗེད་ཡོད་པའི་མཐའ་སྐྱོན་ དང་ ཚོད་ལྟ་མི་འདུག་པ་ཚུ་གི་དོན་ལུ་ ཞིབ་བཤེར་འབད།',
        text: 'འདི་ འཛོལ་བ་དང་ ཕྱིར་ལོག་ དང་ ཚོད་ལྟ་མི་འདུག་པ་ཚུ་གི་དོན་ལུ་ བསྐྱར་ཞིབ་འབད་གནང་།'
      },
      implementationPlan: {
        label: 'ལག་བསྟར་འཆར་གཞི།',
        description:
          'ཀོཌ་ལུ་ ལག་པ་མ་བཏོན་པའི་སྔོན་ལུ་ ཐབས་ལམ་ཅིག་ བཀོད་དགོ། དེ་འབད་བ་ཅིན་ ཁྱད་པར་འདི་ དམིགས་བསལ་ལུ་ ལུས་འོང་།',
        text: 'ཀོཌ་བསྒྱུར་བཅོས་མ་འབད་པའི་སྔོན་ལུ་ ལག་བསྟར་འཆར་གཞི་ ཐུང་ཀུ་ཅིག་ བཟོ་གནང་།'
      },
      explainThis: {
        label: 'འདི་ གསལ་བཤད་འབད།',
        description:
          'སེལ་འཐུ་འབད་ཡོད་པའི་ཀོཌ་ ག་དེ་སྦེ་ ལཱ་འབད་ནི་ཨིན་ན་ གསལ་བཤད་འབད་ཞིནམ་ གཙོ་བོའི་ཡིག་ཆ་ཚུ་ལུ་ འབྲེལ་མཐུད་འབད།',
        text: 'འདི་ག་ཅི་ལྟར་ལཱ་འབདཝ་ཨིན་གསལ་བཤད་འབད་ཞིནམ་ད་གནད་དོན་གྱི་ཡིག་སྣོད་ཚུ་ང་ལུ་སྟོན་དགོ།'
      }
    },
    promptLab: {
      title: 'སྐར་བསྟན་ལས་ཁང་',
      description: 'བས࿟ེན་ཚོགས་བྱེད་ནས་ཡུལ་དང་བཞག་ཅན་གྱིས་ཁྱེད་ཀྱི་སྐར་བསྟན་ཉིད་རང་བཞག་ཐུབ།',
      searchPlaceholder: 'སྐར་བསྟན་བསྟེན་ཐུབ།',
      saved: 'བཞག་ཟིན་སྐར་བསྟན།',
      savedEmpty: 'བཞག་ཟིན་སྐར་བསྟན་ཀ་མེད།',
      topicsTitle: 'ཡུལ་ཚོགས།',
      showLess: 'ཉུང་བསྐྱེད་བཀོད།',
      showMore: 'མང་བསྐྱེད་བཀོད།',
      filterAll: 'ཀུན།',
      filterCore: 'OpenAmer',
      filterOwn: 'ངའི།',
      empty: 'སྐར་བསྟན་མཐུན་མེད།',
      emptyHint: 'ཡུལ་གཞན་ཞིག་བདེན་ནས་བསྟེན་ཚོགས་སེལ་བཤགས།',
      newPrompt: 'སྐར་བསྟན་གསར་པ།',
      newPromptTitle: 'མིང་།',
      newPromptBody: 'སྐར་བསྟན་ཡིག་གཟུགས་ [འཇུགས་སྟེངས་བཅུ]',
      savePrompt: 'སྐར་བསྟན་བཞག་ཐུབ།',
      cancelPrompt: 'བཤགས་སྟོན།',
      bookmark: 'སྐར་བསྟན་དངོས་རྟེན་བཟུང་ཐུབ།',
      unsavePrompt: 'དངོས་རྟེན་བཟུང་བ་འཇོམ་ཐུབ།',
      removePrompt: 'སྐར་བསྟན་འཇོམ་ཐུབ།',
      suggestedByCore: 'OpenAmer ནས་བསྟན་བཅོས་བསྟན་གྱིས་བསྐལ་བ།',
      createdByYou: 'ཁྱེད་ཀྱིས་བསྐྲུན་པ།',
      insertHint: 'སྐར་བསྟན་གྱི་ནང་ལ་བསྟེན་ཚོགས་བྱས་ན་འབྲེལ་བ་ལ་ཞུགས་ཐུབ།',
      topics: {
        analyze: 'དཔྱད་པ་རྐྱབ་ནི།',
        ask: 'དྲི་བ།',
        assist: 'རོགས་རམ་འབད་ནི།',
        followUp: 'རྒྱུན་ལུགས་འབད་ནི།',
        code: 'ཀོཊ་མཚོན',
        create: 'བཟོ་ནི།',
        edit: 'བཅོས་ནི།',
        learn: 'སློབ་སྦྱོང་འབད་ནི།',
        optimize: 'ཡར་དྲག་བཟོ་ནི།',
        personalize: 'རང་གི་དགོས་མཁོའི་དོན་ལུ་བཟོ་ནི།',
        prepare: 'གྲ་སྒྲིག་འབད་ནི།',
        troubleshoot: 'དཀའ་ངལ་སེལ་ནི།'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] གི་དོན་ལུ་ AI གིས་རོགས་རམ་འབད་མི་དཔྱད་པ་དང་ ལག་པ་གིས་འབད་མི་དཔྱད་པ་གཉིས་བར་ བསྡུར་བ་རྐྱབ་ནི།: ནུས་པ་དང་ མཐོང་མ་མི་ས་ དེ་ལས་ གནས་སྟངས་ག་ཅི་ལུ་ ཐབས་ལམ་ག་ཅི་གྱ victory འོང་ནི་ཨིན་ན།',
          title: 'AI དང་ ལག་པ་གིས་འབད་མི་དཔྱད་པ་བསྡུར་ནི།'
        },
        'compare-options': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'གདམ་ scelta A དང་ B བསྡུར་ནི།'
        },
        'compare-history': {
          body: '[time range] གི་ནང་ལུ་ [projects or approaches] ཚུ་གིས་ ག་དེ་སྦེ་ ལཱ་འབད་ནུགག་པ་བསྡུར་ནི། དེ་ལས་ ད་ལྟོར་ཡང་ ལག་ལེན་འཐབ་མི་ སློབ་སྦྱོང་ཚུ་ ཕྱིར་བཏོན་འབད་ནི།',
          title: 'ཧེ་མ་གི་ལཱ་འབད་ཐངས་བསྡུར་ནི།'
        },
        'summarize-differences': {
          body: '[use case] གི་དོན་ལུ་ [tool 1] དང་ [tool 2] གི་བར་ན་ ཁྱད་པར་གཙོ་བོ་ཚུ་ ཐིག་གཅིག་ནང་ བསྡུ་ནི།: ནུས་པ་ གོང་ཚད་ ལཱ་འབད་ཐངས་ དེ་ལས་ ཉེན་ཁ་ཚུ།',
          title: 'ལག་ཆ་གི་ཁྱད་པར་ཚུ་བསྡུ་ནི།'
        },
        'root-cause': {
          body: '[symptom] དཔྱད་པ་རྐྱབ་ནི། དེ་ལས་ རྒྱུ་གཙོ་བོ་དང་ ཕན་པའི་གནད་དོན་ཚུ་ སོ་སོ་བཟོ་ནི། དཔྱད་པ་རེ་རེའི་དོན་ལུ་ དེ་མི་འདྲ་བའི་ བརྟག་དཔྱད་གྱི་མིང་བརྗོད་ནི།',
          title: 'རྒྱུ་དང་ རྟགས་མཚན་སོ་སོ་བཟོ་ནི།'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'clarify-scope': {
          body: 'ཁྱོད་ཀྱིས་ [task] འབད་ནིའི་ཧེ་མ་ བཟོ་རབས་འདི་ བཅོས་ནིའི་དོན་ལུ་ གལ་ཆེ་བའི་ དྲི་བ་ལྔ་ ང་ལུ་དྲི་ནི།',
          title: 'བཟོ་ནིའི་ཧེ་མ་ གསལ་བཟོ་འབད་ནི།'
        },
        'challenge-assumptions': {
          body: '[area] གི་སྐོར་ལས་ འཆར་གཞི་འདི་གི་ བརྟེན་པའི་ བསམ་པ་ཚུ་ ཐོ་གཏགས་འབད་ནི། ག་ཅི་དྲང་པོ་ཨིན་ དེ་ལས་ ག་ཅི་བསམ་པ་ཨིན་ན་ རྟགས་གཏག་འབད་ནི།',
          title: 'གསང་བའི་བསམ་པ་ཚུ་ ཕྱིར་བཏོན་འབད་ནི།'
        },
        'whats-missing': {
          body: '[goal] གྲུབ་ནིའི་དོན་ལུ་ ག་ཅི་ kurang འདུག་ག? དཔྱད་པ་ བརྟག་དཔྱད་ ཡིག་ཆ་ དེ་ལས་ འཛོལ་བ་སེལ་ཐངས་ ཚུ་གི་ སྐྱེལ་བ་ཚུ་ སོ་སོ་བཟོ་སྟེ་ བརྗོད་ནི།',
          title: 'ག་ཅི་ kurang འདུག་ག'
        },
        'decision-record': {
          body: '[decision] གི་དོན་ལུ་ ཐག་གཅོད་ཀྱི་ ཡིག་ཆ་ཐུང་ཀུ་ཅིག་ བྲི་ནི།: གནས་སྟངས་ བསམ་བའི་ལམ་ལུགས་ ཐག་གཅོད་ ཕན་པའི་གནད་དོན་ དེ་ལས་ ག་ཅི་གིས་ བསྒྱུར་ནི་ཨིན་ན།',
          title: 'ཐག་གཅོད་ཡིག་ཆ་བྲི་ནི།'
        },
        'second-opinion': {
          body: '[plan or code] གི་ བརྟག་དཔྱད་པ་ སུམ་པ་ཅིག་གི་ བཟུམ་འབད་ནི། ག་དེ་སྦེ་ འདི་མེད་པའི་ དཀའ་ངལ་འོང་ནི་ཨིན་ དེ་ལས་ དེ་ལས་སེལ་ནིའི་ ཐོག་མ་གི་ ལཱ་ག་ཅི་ཨིན་ན།',
          title: 'ལྟ་བ་གཉིས་པ་ལེན་ནི།'
        },
        'plan-my-day': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ཉིནམ་གྱི་ལཱ་འཆར་གཞི་བཟོ་ནི།'
        },
        'summarize-thread': {
          body: 'གཏམ་འབྲེལ་འདི་ བསྡུ་ནི།: ཐག་གཅོད་འབད་མི་ དྲི་བ་ལུས་མི་ དེ་ལས་ ད་ལྟོ་ག་ཅི་འབད་ནི་ཨིན་ན། ཚིག་ ༡༥༠ ལས་མེད་པར་ བྲི་ནི།',
          title: 'གཏམ་འབྲེལ་འདི་བསྡུ་ནི།'
        },
        'draft-reply': {
          body: '[message] ལུ་ ང་གི་བཟུམ་ ལན་བྲི་ནི།: ཐུང་ཀུ་ དངོས་མ་ དེ་ལས་ མེད་པའི་ཚིག་མི་བྲི་ནི། ཁོང་ལས་ ང་ལུ་ ག་ཅི་ kurang འདུག་ག དེ་གཅིག་ བརྗོད་ནི།',
          title: 'ལན་བྲི་ནི།'
        },
        checklist: {
          body: '[goal] འདི་ རིམ་པ་ཅན་གྱི་ ཐོ་གཏགས་ནང་བསྒྱུར་ནི། ལཱ་རེ་རེའི་དོན་ལུ་ བརྟག་དཔྱད་གྱི་ གནད་དོན་བཟོ་ནི། དཔྱད་པ་མེད་པར་ ལཱ་གྲུབ་ཅིམ་ བཟོ་མི་འབད་ནི།',
          title: 'ཐོ་གཏགས་ནང་བསྒྱུར་ནི།'
        },
        'meeting-notes': {
          body: ' catatan ཚུ་ ལཱ་འབད་ནིའི་ གནད་དོན་ནང་བསྒྱུར་ནི། ལཱ་འབད་མི་ དེ་ལས་ རིམ་པ་གོང་མ་ བརྗོད་ནི། དེ་ལས་ ཐག་གཅོད་མ་འབད་མི་ཚུ་ ཐོ་གཏགས་འབད་ནི།',
          title: ' catatan ལས་ ལཱ་གནད་དོན་བཟོ་ནི།'
        },
        'resume-work': {
          body: 'འཆར་གཞི་འདི་གི་ ད་ལྟོའི་གནས་སྟངས་ ལྷག་ནི། ང་བཅས་ ག་ཏེ་ལས་ མཚམས་བཅད་ནུགག་པ་ ག་ཅི་བརྟག་དཔྱད་འབད་ཡོདཔ་ དེ་ལས་ རིམ་པ་གོང་མ་ ག་ཅི་ཨིན་ན་ བརྗོད་ནི།',
          title: 'མཚམས་བཅད་ས་ལས་ སुरूའབད་ནི།'
        },
        'find-open-todos': {
          body: 'འཆར་གཞི་འདི་ནང་ TODO, FIXME དེ་ལས་ མ་གྲུབ་པའི་ ལཱ་ཚུ་ འཚོལ་ནི། དེ་ལས་ ཉེན་ཁ་ལྟར་ རིམ་པ་བཟོ་ནི།',
          title: 'ལཱ་ལུས་མི་ཚུ་ འཚོལ་ནི།'
        },
        'recap-session': {
          body: '[topic] གི་ ཧེ་མ་གི་ ལཱ་འབད་ཐངས་ བསྡུ་ནི།: ཡིག་ཆ་ནང་ ག་ཅི་བཅོས་ནུགག་པ་ ག་ཅི་བརྗོད་པ་ཅིག་ ཨིན་ དེ་ལས་ ག་ཅི་ལུ་ དཔྱད་པ་ kurang འདུག་ག།',
          title: 'ཧེ་མ་གི་ ལཱ་འབད་ཐངས་བསྡུ་ནི།'
        },
        'catch-up-changes': {
          body: '[date or commit] ལས་  repo འདི་ནང་ ག་ཅི་བཅོས་ནུགག་པ་ སྟོན་ནི། ལཱ་འབད་ཐངས་བཅོས་མི་ དེ་ལས་ བཟོ་རབས་བཅོས་མི་ཚུ་ སོ་སོ་བཟོ་ནི།',
          title: 'བཅོས་མི་ཚུ་ ལྷག་ནི།'
        },
        'restore-context': {
          body: 'repo དང་ catatan ལས་ [task] གི་ གནས་སྟངས་ ཕྱར་བཟོ་ནི།: འདི་གིས་ ག་ཅི་འབད་ ག་དེ་སྦེ་ བརྟག་དཔྱད་འབད་ དེ་ལས་ ག་ཏེ་ལུ་ དཀའ་ངལ་འོང་ནི་ཨིན་ན།',
          title: 'གནས་སྟངས་ ཕྱར་བཟོ་ནི།'
        },
        'code-review': {
          body: 'ད་ལྟོའི་ བཅོས་མི་ཚུ་ནང་ འཛོལ་བ་ དེ་ལས་ བརྟག་དཔྱད་ kurang འདུག་ག ལྷག་ནི། གནད་དོན་ཚུ་ གལ་གནད་ལྟར་ ཡིག་ཆ་དང་ རིམ་པ་དང་ཅིག་ཁར་ བརྗོད་ནི།',
          title: 'ཀོཌ་བརྟག་དཔྱད་'
        },
        'implementation-plan': {
          body: 'ལཱ་འབད་ནིའི་ཧེ་མ་ ལཱ་འབད་ཐངས་ ཐུང་ཀུ་ཅིག་ བྲི་ནི།: ཡིག་ཆ་ བཅོས་ནིའི་རིམ་པ་ ཉེན་ཁ་ དེ་ལས་ རིམ་པ་རེ་རེ་ ག་དེ་སྦེ་ བརྟག་དཔྱད་འབད་ནི་ཨིན་ན།',
          title: 'ལཱ་འབད་ཐངས་ འཆར་གཞི།'
        },
        'explain-this': {
          body: 'འདི་ག་དེ་སྦེ་ ལཱ་འབད་ སྟོན་ནི། དེ་ལས་ གལ་ཆེ་བའི་ ཡིག་ཆ་ཚུ་ སྟོན་ནི།: འགོ་བཙུགས་ས་ གནད་དོན་གྱི་ འགྲོ་ལུགས་ དེ་ལས་ མཐོང་མ་མི་ གནད་དོན་ཚུ།',
          title: 'Code འདི་ གསལ་བཟོ་འབད་ནི།'
        },
        'write-tests': {
          body: 'བཅོས་མི་འདི་ལུ་  kurang འདུག་པའི་ བརྟག་དཔྱད་ཚུ་ བྲི་ནི། བཅོས་ནིའི་ཧེ་མ་ འཛོལ་བ་འོང་ནིའི་ བརྟག་དཔྱད་ཅིག་ ཚུད་ནི། དེ་ལས་ ལག་ལེན་འཐབ་སྟེ་ གྲུབ་འབྲས་སྟོན་ནི།',
          title: ' kurangབའི་བརྟག་དཔྱད་ཚུ་འབྲི'
        },
        'find-bug': {
          body: ' [symptom] ག་ཅི་འབད་ලාའབྱུང་ནི་ཨིན་ན་ འཚོལ་ནི། ཐེངས་རེས་ལུ་ བསམ་པ་ཅིག་འབྲི་ပြီး དཔྱད་པ་བརྟག་དཔྱད་འབད་ནི་ དེ་ལས་ ཀོཌ་ལུ་འགྱུར་བ་འབད་ནི།',
          title: 'གནད་འགག་འཚོལ་ནི'
        },
        'tighten-diff': {
          body: 'གནད་དོན་འདི་སེལ་ནིའི་དོན་ལུ་ འགྱུར་བ་འདི་ ཆུང་ཀུ་ཤོས་ལུ་བབོལནི། ག་ཅི་ཚུ་ ག་ཅི་འབད་ලා བཞག་ནི་ཨིན་ན་ ཐོ་འབྲི་ནི།',
          title: 'འགྱུར་བ་ཆུང་ཀུ་སྦེ་བཞག་'
        },
        'scaffold-feature': {
          body: '[feature] གི་རྨང་གཞི་མཐའ་དག་བཟོ། གཞི་གྲངས་ཀྱི་དཔེ་དབྱིབས། འཛུལ་སྒོའི་ས། བརྟག་དཔྱད། ཡིག་ཆ་བཅས་འདུས་དགོས། བཟོས་པའི་ཡིག་སྣོད་རེ་རེའི་མིང་བཤད།',
          title: 'ཁྱད་ཆོས་ཤིག་གི་རྨང་གཞི་བཟོ'
        },
        'write-readme': {
          body: 'ལས་འདིའི་ README འབྲི། ལས་འདིས་ཅི་བྱེད་པ། ཇི་ལྟར་བཏང་བ། ཇི་ལྟར་ལེགས་འགྲུབ་བརྟག་དཔྱད་བྱེད་པ། ཤེས་ཟིན་གྱི་ཚད་བཀག་བཅས་བཤད།',
          title: 'README འབྲི'
        },
        'api-endpoint': {
          body: '[resource] གི་དོན་ལ་མཐའ་སྣེ་ཁ་སྣོན་བྱོས། ལམ་ཐིག ཞིབ་བཅོས། ནོར་འཁྲུལ་གྱི་གནས་སྟངས། དེ་རེ་རེ་ལ་བརྟག་དཔྱད་ཅིག་བཅས། ད་ལྟའི་དཔེ་སྟངས་ལ་རྗེས་སུ་འབྲང་།',
          title: 'མཐའ་སྣེ་ཁ་སྣོན་བྱོས'
        },
        'ui-component': {
          body: '[component] ད་ལྟའི་གཞི་རྩའི་ཆ་ཤས་བེད་སྤྱད་དེ་བཟོ། འཇུག་བཞིན་པ། སྟོང་པ། ནོར་འཁྲུལ། ཚང་བ་བཅས་ཀྱི་གནས་སྟངས་དང་། མཐེབ་གནད་བེད་སྤྱོད་ཀྱི་ཐབས་ལམ་བཅས་ཡོད་དགོས།',
          title: 'བེད་སྤྱོད་པའི་ངོས་ཁའི་ཆ་ཤས་ཤིག་བཟོ'
        },
        'sample-data': {
          body: '[entity] གི་དོན་ལ་དངོས་ཡོད་དཔེ་མཚོན་གཞི་གྲངས་བཟོ། གྲལ་ཐིག 20 ཡོད་པ་དེས་བེད་སྤྱོད་པའི་ངོས་ཁས་འཚོ་དགོས་པའི་མཐའ་རུའི་གནས་སྟངས་མངོན་གསལ་བྱེད་དགོས།',
          title: 'དཔེ་མཚོན་གཞི་གྲངས་བཟོ'
        },
        'rename-across': {
          body: '[old name] ཡི་མིང་ [new name] དུ་བསྐྱར་བཟོ། བེད་སྤྱོད་བྱས་པའི་ས་གནས་ཐམས་ཅད་དུ། བརྟག་དཔྱད། ཡིག་ཆ། བཀོད་སྒྲིག་བཅས་ཀྱང་འདུས། བསྒྱུར་བཟོ་མ་བྱས་གོང་ཐོ་ཡིག་སྟོན།',
          title: 'ཨང་རྟགས་གཞིའི་ནང་ཁྱབ་ཏུ་མིང་བསྐྱར་བཟོ'
        },
        'extract-function': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ལཱ་གནད་ཅིག་ བསྒྱུར་ནོ།'
        },
        'migrate-api': {
          body: '[call site] འདི་ [new API] ལུ་ སྒྱུར་ནོ། བྱ་རིམ་གྱི་ ཁྱད་པར་ ག་ཅི་ཡོད་ ཐོ་བཀོད་འབད་ནོ། ལས་ཐོ་གཅིག་གིས་ ཚང་མ་ བཏོན་ནོ།',
          title: 'API གསརཔ་ལུ་ སྒྱུར་ནོ།'
        },
        'update-deps': {
          body: '[dependency] འདི་ མཐུན་པའི་ དེབ་གསརཔ་ལུ་ བསྒྱུར་ནོ། བརྟག་དཔྱད་ འབད་ནོ། ག་ཅི་ ខག་པར་ གྱུར་ནུག་ དེ་ལས་ ག་དེ་སྦེ་ བཅོས་ནུག་ སྙན་རྩོམ་ འབད་ནོ།',
          title: 'ལཱ་གནད་ མཐུན་པ་ཚུ་ བསྒྱུར་ནོ།'
        },
        'format-pass': {
          body: '[path] ནང་ Formatter ལག་ལེན་འབད་ནོ། དེ་གིས་ གྱུར་ཁྱད་པར་ གསལ་ཏོག་ཏོ་ འབད་ནོ། འདི་ རྣམ་པ་ བཅོས་པ་ རྐྱངམ་ཅིག་ཨིན་པའི་ དཔང་རྟགས་ བཟུང་ནོ།',
          title: 'Formatter རྐྱངམ་ཅིག་ བརྟག་ནོ།'
        },
        'tour-codebase': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ཀོཌ་བེསི་ ལྟ་ནོ།'
        },
        'teach-concept': {
          body: '[related thing] གི་ ཤེས་ཚད་ལས་ འགོ་བཙུགས་ཏེ་ [concept] གི་ སྐོར་ལས་ བསླབ་ནོ། དཔེར་ གཅིག་དང་ འཛོལ་བ་ གཅིག་ བཤད་ནོ།',
          title: 'གནད་དོན་ འདི་ བསླབ་ནོ།'
        },
        'trace-dataflow': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'གནད་སྙན་གྱི་ འབབ་རིམ་བལྟ་ལེགས།'
        },
        'quiz-me': {
          body: '[topic] གློག་རིམ་ནང་ལས་ དྲི་བ་ ༥ ལེགས་སྦེ་ དཀའ་རིམ་སྦེ་ དྲི་བ་དྲི། དེ་ལས་ ངས་མ་ལེགས་པར་ ལན་སྤྲོད་མི་ཚུ་ འགྲེལ་བཤད་འབད།',
          title: 'དྲི་བ་དྲི།'
        },
        'reading-list': {
          body: '[topic] གློག་རིམ་ནང་ལས་ ཀློག་དགོས་པའི་ ཡིག་ཆ་ཐུང་ཀུ་ ཐོ་གཅིག་བཟོ། གཙོ་བོ་ འབྱུང་ཁུངས་ལས་ འགོ་བཙུགས། ཡིག་ཆ་རེ་རེ་ལས་ ག་ཅི་ལན་ཐོབ་ནི་དང་ ག་ཅི་མ་ཐོབ་ནི་ཨིན་ན་ སྟོན།',
          title: 'ཀློག་དགོས་པའི་ ཡིག་ཆ་ཐོ་བཟོ།'
        },
        'profile-hotpath': {
          body: 'ལམ་ཡང་ན་ལས་འགན་གྱི་དཔྱད་ཞིབ་བྱས་ཏེ་འགྲོ་ཟད་མཐོ་ཤོས་གསུམ་གྱི་མིང་དང་ཨང་གྲངས་བཀོད། ཚད་འཇལ་བསྐྱར་མ་བྱས་པའི་བར་གང་ཡང་མི་བསྒྱུར།',
          title: 'Hot path བལྟ་ལེགས།'
        },
        'reduce-tokens': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Token cost བབས་བཅུག།'
        },
        'cache-plan': {
          body: '[call] གློག་རིམ་གྱི་ cache བཟོ་རིམ་བཟོ། key, invalidation, staleness risk དང་ stale read མི་འབྱུང་ནིའི་ བརྟག་དཔྱད་རིམ་བཟོ།',
          title: 'Cache བརྐྱབ།'
        },
        'query-tuning': {
          body: '[query] ཡུལ་བསྐྱེད་བྱེད་དང་འདོད་སྡོང་སྔོན་དུ་དང་རྗེས་མཉམ་གསལ་བཤད། སྔོན་དུ་མི་འགྱུར་བསམ་ན་དེ་བཞག་ནས་བཅས།',
          title: 'འདོད་སྡོང་བཅོས་བཅོས'
        },
        'bundle-size': {
          body: '[bundle] ལ་[size] འཕེལ་མཚོན་གང་ཡིན་གསུངས་ནས་བག་བཅོད་མི་བྱས་པའི་བར་དུ་འོག་ཏུ་བཅས། མཚོན་འགྲིའི་འབྲེལ་བ་དཔྱད་དང་སྟོན།',
          title: 'མཁའ་འགྲི་སྦྲུལ་བ'
        },
        'set-tone': {
          body: 'དེང་ནས་[tone, e.g. blunt and short] གྱིས་ལན་འདེབས། ཀོཊ་དང་བཅོས་ཐོག་དང་དགའ་སྐད་དུ་བསྐྱེད།',
          title: 'ལན་ཚིག་གི་རིགས་བཅོས'
        },
        'set-format': {
          body: 'ལན་ལ་སྒོམ་མོ་སྔོན་དུ་དང་རྗེས་ནས་ལན་སྲ་བར་གསུམ་ཙམ་གྱིས་བསྒྲུབ། སྔོན་འདུག་མེད། མཇུག་སྡོམ་ཀྱིས་མིན།',
          title: 'ལན་གྱི་རྣམས་བཅོས'
        },
        'define-boundaries': {
          body: 'འདི་ལས་ཀྱི་གཞི་ལ་འདི་ལྟའི་བརྒྱུད་དང་བཅོས་འདུག: ཡོན་ཏན་[do this] དང་མི་ནང་[do that] མི་བྱེད། དྲི་མེད་པར་བཅོས་འདུག',
          title: 'བྱེད་དང་མི་བྱེད་ཀྱི་བརྒྱུད་བཅོས'
        },
        'remember-context': {
          body: 'འདི་ལ་རྟག་ཏུ་གནས་པའི་གནད་སྲུང་གི་སྐད་ཆ་སུ་བཅུག: [fact] དེ་ནས་མི་འགྱུར་བའི་ལས་ཤགས་སུ་དྲི་མེད་པར་བེད་སྤྱོད།',
          title: 'འདི་གནད་སྲུང་གི་སྐད་ཆ་བཅུག'
        },
        'explain-my-style': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ང་གི་ལཱ་འབད་ཐངས་ལྷག་ནོར་'
        },
        'release-checklist': {
          body: '[version] གི་དོན་ལུ་ འགོ་བཙུགས་ཐེངས་ཀྱི་ ཐག་རེའུ་བྲིས་ནོར་གནང་: ག་ཅི་བདེན་པར་བརྟག་པ་ཅིག་ཨིན་, ག་ཅི་བཏང་ནི་ཨིན་, ག་ཅི་གསལ་བསྒྲགས་འབད་ནི་ཨིན་, དེ་ལས་ ཕྱིར་ལོག་འབད་ནིའི་ རྟེན་འབྲེལ་ག་ཅི་ཨིན་ན།',
          title: 'འགོ་བཙུགས་ཐེངས་ཀྱི་ ཐག་རེའུ་'
        },
        'migration-plan': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'གནས་སྤོ་འབད་ནིའི་ འཆར་གཞི་'
        },
        'test-plan': {
          body: '[feature] གི་དོན་ལུ་ བརྟག་དཔྱད་འཆར་གཞི་བྲིས་ནོར་གནང་: གལ་ཆེ་བའི་གནས་སྟངས་ཚུ་, གཅིག་རེའི་དོན་ལུ་ བརྟག་དཔྱད་གཅིག་, དེ་ལས་ ག་ཅི་སྔོན་ལས་བྲིས་ནི་ཨིན་ན།',
          title: 'བརྟག་དཔྱད་འཆར་གཞི་'
        },
        'risk-register': {
          body: '[plan] གི་ཉེན་ཁ་ཚུ་ འབད་རུང་མི་གི་གོ་ peluang, ཤུགས་རྐྱེན་, དེ་ལས་ སྔོན་ལས་རྟགས་མཐོང་ནིའི་ ཐོག་མ་གལ་ཆེ་བའི་ལཱ་ཚུ་ ཐོ་རེའུ་བཟོ་ནོར་གནང་།',
          title: 'ཉེན་ཁ་ཐོ་རེའུ་'
        },
        'rollback-plan': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ཕྱིར་ལོག་འབད་ནིའི་ འཆར་གཞི་'
        },
        'debug-repro': {
          body: '[bug] ཀྱི་མཐོང་བསྐྱེད་ཀྱི་ཚེ་སྲིད་ཆེ་ཤོས་བཟོས་ཏེ་ནོར་བུ་མཐོང་བསྐྱེད་གསལ་བཤད། མཐོང་བསྐྱེད་ཚར་མེད་བར་གོང་འཕྲིན་མི་བྱེད།',
          title: 'མཐོང་བསྐྱེད་བཟོ།'
        },
        'read-stacktrace': {
          body: 'འདི་སྡོང་བརྗིད་ཤེས་ཏེ་ངའི་ཡིན་པའི་སྐབས་ཀྱི་མཇུག་རྟེན་དང་པོ་གསུམ་མཚོན་ཏེ་དེན་གྱི་སྐབས་ཀྱི་ནང་གི་ཡོད་མཐའ་གསུམ་གསལ་བཤད།',
          title: 'སྡོང་བརྗིད་ཤེས།'
        },
        'flaky-test': {
          body: '[test] ཉིན་བདེན་མི་འབྱུང་བའི་རྒྱུ་མཚན་གསལ་བཤད། དེ་ནི་དུས་ཀྱི་རྒྱུ་མཚན་ཡིན་མིན་ལུས་ཀྱི་གནས་ཡོད་མཐའ་སྤྲིན་ཡོད་མཐའ་ཁུལ་ཡིན་མིན་གསལ་བཤད། རྒྱུ་མཚན་དང་བཅས་བསྒྲུབ་ཏེ་རྒྱུ་མཚན་བཅོས་བསྐྱེད།',
          title: 'ཉིན་བདེན་མི་འབྱུང་བའི་ནོར་བུ་བདེ་བཤེར།'
        },
        'env-diff': {
          body: 'ཁུལ་གཉིས་བསྡུར་བྱེད།',
          title:
            '[thing] ལས་འགྲོ་གོང་གི་ཁུལ་དང་ནོར་བུ་འབྱུང་བའི་ཁུལ་བསྡུར་བྱེད། དཔེར་ན་དུས་ཀྱི་ཚེ་སྲིད། ལམ་ཁྲོག། ཁུལ་ཀྱི་ཉེན་ཁང་གི་རྟགས། དབང་ཕྱུག།'
        },
        'recover-state': {
          body: 'འདི་ནི་གསལ་སྟངས་བཀག་སྟངས་འབྱུང་བ། [symptom] གསལ་བཤད། ད་ལྟ་ཡོད་མཐའ་གསལ་བཤད་ཏེ་ཡིན་མིན་གསལ་བཤད། ཡིན་མིན་དེ་འདྲ་བསྡུས་ཏེ་གསལ་བཤད་ཐབས་མང་པོས་གསལ་བཤད་བྱས་ཏེ་བཅོས་བསྐྱེད།',
          title: 'གསལ་སྟངས་བཀག་སྟངས་བསྐྱེད།'
        }
      }
    }
  },
  statusStack: {
    agents: 'ལས་ཚབ',
    background: count => `${count} རྒྱབ་གཞི་`,
    subagents: count => `${count} ལས་ཚབ་ཡན་ལག་${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ལས་ཀ་ ${done}/${total}`,
    running: 'འཁོར་སྐྱོད་འབད་དོ',
    stop: 'བཀག',
    dismiss: 'བསྐྱུར',
    exit: code => `ཕྱིར་ཐོན་ ${code}`,
    coding: {
      title: 'ཡོད་ཟིན་མེད་ཀྱི་སྡོང་ཆ',
      noBranch: 'ཁུངས་མེད',
      detached: 'ཡིན་བརྗེད',
      clean: 'གཙང་མ',
      changed: count => `${count} བསྒྱུར་བཅོས་འབད་ཡོདཔ་`,
      ahead: count => `${count} གདོང་ཁར་ཡོདཔ་`,
      behind: count => `${count} རྒྱབ་ཁར་ཡོདཔ་`,
      review: 'བལྟ',
      close: 'སྦྱོར',
      openChanges: 'བསྐྱུར་བཅོས་བསྐྱོར',
      openFile: 'ཡིག་ཆའི་བསྐྱོར',
      stage: 'བསྐྱུར་བཅོས',
      unstage: 'མི་བསྐྱུར་བཅོས',
      stageAll: 'ཡོངས་བསྐྱུར་བཅོས',
      viewAsTree: 'རྡོར་བའི་ཆ་ནས་ལྟ་བ',
      viewAsList: 'ཐོན་འདོད་ཆ་ནས་ལྟ་བ',
      revert: 'བང་ཕྱིར',
      revertAll: 'ཡོངས་བང་ཕྱིར',
      revertConfirm: 'ཡིག་ཆ་འདིའི་བསྐྱུར་བཅོས་འདོད་དུ་བཅུག་ཏེ་འཛོམས་ཟིན་གྱི་གནས་སུ་སྲ་བྱེད། འདི་བྱ་ཐབས་མེད།',
      revertAllConfirm: 'བསྐྱུར་བཅོས་ཡོངས་འདོད་དུ་བཅུག་ཏེ་ཡིག་ཆ་ཡོངས་འཛོམས་ཟིན་གྱི་གནས་སུ་སྲ་བྱེད། འདི་བྱ་ཐབས་མེད།',
      staged: 'བསྐྱུར་བཅོས་ཟིན',
      noChanges: 'བསྐྱུར་བཅོས་མེད',
      notRepo: 'གིཏ་རིགས་ཀྱི་མཁན་མིན',
      noDiff: 'ཁྱད་ཆགས་མེད',
      scopeUncommitted: 'མི་མངོན་དུ་འབྱོན',
      scopeBranch: 'ཁུངས',
      scopeLastTurn: 'མ་ཐའང་སྐོར',
      commit: 'འཛོམས',
      commitAndPush: 'འཛོམས་དང་ཐོན',
      commitPlaceholder: 'འགྲིས་མིང་ (⌘↵ འཛོམས་ཡོད)',
      generateCommitMessage: 'འཛོམས་ཀྱི་འགྲིས་མིང་བསྐྱེད',
      stopGenerating: 'བསྐྱེད་མཁན་བཀག',
      createPr: 'PR བསྐྱེད',
      openPr: 'PR བསྐྱོར',
      ghMissing: 'GitHub CLI (gh) བསྐྱུར་བཅོས་དང་ PR བསྐྱོར་ཡོད་པར་ཐོབ་སྤྱོད་འཇུག',
      agentShip: 'OpenAmer ལ PR བསྐྱོར་ཞུ',
      agentShipPrompt:
        'ད་ལྟའི་བསྐྱུར་བཅོས་བལྟ་ཏེ་གསལ་པའི་བོད་སྐྱོད་འཛོམས་ཀྱི་འགྲིས་མིང་བཅས་འཛོམས་དང་ཁུངས་ཐོན་ཏེ་སྤོ་འགྲོ་འདེབས་བསྐྱོར།',
      newBranch: 'ཁུངས་གསར',
      branchOffFrom: base => `${base} ལས་ཡན་ལག་གསརཔ་`,
      switchTo: branch => `${branch} ལུ་སོར་`,
      switchFailed: branch => `${branch} ལུ་སོར་མ་ཚུགས་`,
      worktrees: 'ཡོད་ཟིན་མེད་ཀྱི་སྡོང་ཆ'
    }
  },
  updates: {
    stages: {
      idle: 'མ་ཐའང་སྐྱེས་གཞིའོ།',
      prepare: 'མ་ཐའང་སྐྱེས་གཞིའོ།',
      fetch: 'ཕབ་ལེན་འབད་དོ…',
      pull: 'ཉེ་བར་ལྷོད་ལྷོད་…',
      pydeps: 'མཇུག་སྒྲིལ་འབད་དོ…',
      update: 'OpenAmer དུས་མཐུན་བཟོ་དོ…',
      rebuild: 'ཌེསཀཊོཔ་ཨེཔ་ལོག་སྟེ་བཟོ་དོ…',
      restart: 'OpenAmer ལོག་སྟེ་འགོ་འཛུགས་འབད་དོ…',
      done: 'དུས་མཐུན་བཟོ་ཚར་ཡོད',
      manual: 'ཁྱོད་ཀྱི་ཊར་མི་ནལ་ལས་དུས་མཐུན་བཟོ།',
      guiSkew: 'ཌེསཀཊོཔ་ཨེཔ་དུས་མཐུན་བཟོ།',
      error: 'དུས་མཐུན་བཟོ་མཚམས་བཞག་ཡོད'
    },
    checking: 'དུས་མཐུན་ཚུ་འཚོལ་དོ…',
    checkFailedTitle: 'དུས་མཐུན་ཚུ་ཞིབ་བཤེར་འབད་མ་ཚུགས',
    tryAgain: 'ལོག་སྟེ་འབད་རྩོལ་བཟོ།',
    notAvailableTitle: 'དུས་མཐུན་མི་ཐོབ',
    unsupportedMessage: 'OpenAmer གི་ཐོན་རིམ་འདི་ཨེཔ་གི་ནང་ལས་རང་གིས་རང་དུས་མཐུན་བཟོ་མི་ཚུགས།',
    connectionRetry: 'ཁྱོད་ཀྱི་མཐུད་ལམ་ཞིབ་བཤེར་འབད་ཞིནམ་ད་ལོག་སྟེ་འབད་རྩོལ་བཟོ།',
    latestBody: 'ཁྱོད་ཀྱིས་གསར་ཤོས་ཀྱི་ཐོན་རིམ་འཁོར་སྐྱོད་འབད་དོ།',
    latestBodyBackend: 'རྒྱབ་ཕྱོགས་ཀྱིས་ཐོན་རིམ་གསར་ཤོས་འཁོར་བཞིན་ཡོད།',
    allSetTitle: 'ཁྱེད་ཆ་ཚང་གྲ་སྒྲིག་ཟིན།',
    availableTitle: 'གསར་བཅོས་གསར་པ་ཡོད།',
    availableBody: 'OpenAmer གི་ཐོན་རིམ་གསར་པ་སྒྲིག་འཛུགས་བྱེད་རྒྱུ་གྲ་སྒྲིག་ཡོད།',
    availableTitleBackend: 'རྒྱབ་ཕྱོགས་གསར་བཅོས་ཡོད།',
    availableBodyBackend: 'མཐུད་ཡོད་པའི་ OpenAmer རྒྱབ་ཕྱོགས་ཀྱི་ཐོན་རིམ་གསར་པ་སྒྲིག་འཛུགས་བྱེད་རྒྱུ་གྲ་སྒྲིག་ཡོད།',
    availableBodyNoChangelog: 'ཐོན་རིམ་གསར་པ་གྲ་སྒྲིག་ཡོད། སྒྲིག་འཛུགས་རིགས་འདིའི་གསར་བཏོན་ཟིན་ཐོ་མི་འདུག',
    updateNow: 'ད་ལྟ་གསར་བཅོས་བྱེད།',
    maybeLater: 'ད་ལྟའི་རྗེས་སུ',
    moreChanges: count => `+ བསྒྱུར་བཅོས་ཐེབས་ ${count}${count === 1 ? '' : 's'} ཚུད་ཡོད།`,
    manualTitle: 'མཉེ་སྤྲོ་ནས་བསྐྱར་བཤེར་བྱེད་པ',
    manualBody:
      'ཁྱེད་ཀྱིས་བསྟ་བཅོའི་ལམ་ཁང་ནས་OpenAmer་བཙོངས་པ་ཡིན་པས་བསྐྱར་བཤེར་ཀྱང་དེར་གནས་སུ་འབྱེད། འདི་མཉེ་སྤྲོའི་ནང་དུ་འཇུག་བཀོལ།',
    manualPickedUp: 'OpenAmer་གཞན་ཟད་བསྐྱར་བཤེར་ནས་སྔ་སྐབས་འགས་སྐབས་སུ་གཞན་ཟད་ཀྱི་ཡོན་ཏན་འཛུགས་བྱེད།',
    guiSkewTitle: 'དེབ་ཀྲུའུ་ལག་མཚོ་བསྐྱར་བཤེར་བྱེད་པ',
    guiSkewBody:
      'ཁལ་འབེན་བསྐྱར་བཤེར་ཟིན་པར་སྟོང་པ་ཡིན། འོན་ཀྱང་དེབ་ཀྲུའུ་ལག་མཚོའི་བཅོམ་བཅོས་མ་བསྐྱར་བཤེར་བྱས། ཁྱེད་ཀྱི་OpenAmer་དེབ་ཀྲུའུ་ལག་མཚོ (AppImage / .deb / .rpm) བསྐྱར་བཤེར་བྱ་ཡང་ཡང་བཙོངས་སྒྲུབ་བྱེད་ནས་མཐུན་སྦྱོར་བྱེད་དགོས།',
    copy: 'འཇུག་བཀོལ',
    copied: 'འཇུག་བཀོལ་ཟིན',
    done: 'ཟིན',
    applyingBody:
      'OpenAmer་བསྐྱར་བཤེར་པའི་སྤྲོ་ཚིག་རིག་ལས་ཆེན་པོའི་སྒོ་ཁང་འདིར་བདག་རྒྱུན་འདུག་སོང་བསྟེན་ཏེ་བཅས་ཐོང་སྟངས་སུ་OpenAmer་རང་ཉིད་འགས་སྐབས་ཀྱིས་སྐྱེད་རྒྱུགས་བྱེད། བསྐྱར་བཤེར་བྱེད་སྟེན་OpenAmer་རང་ཉིད་གསར་དུ་མ་འགས་ཤིག་གང་བསྐྱར་འགས་སྐབས་ཀྱིས་གནང་བརྗེད་ཉིན།',
    applyingBodyBackend:
      'དེ་རྗེས་གྲོལ་ཁལ་འབེན་བསྐྱར་བཤེར་བྱེད་དང་སྐྱེད་རྒྱུགས་ཀྱིས་སྐྱེད་རྒྱུགས་བྱེད། སྐྱེད་རྒྱུགས་ནས་གོང་ལ་སྲིད་པའི་རྗེས་OpenAmer་རང་ཉིད་འབྱེད་དུ་འབྱུང་།',
    applyingClose:
      'བསྐྱར་བཤེར་བྱེད་སྟེན་འདི་སྒོ་ཁང་ཁྱད་ཐོབ་ཀྱི་རྗེས་OpenAmer་རང་ཉིད་གསར་དུ་འགས་སྐབས་ཀྱིས་སྐྱེད་རྒྱུགས་བྱེད།',
    errorTitle: 'བསྐྱར་བཤེར་མ་ཕྱིན།',
    errorBody: 'དག་ག་མེད་ཅན་མེད་ཐམས་ཅད་མ་བརྗེད་སོང་། ཁྱེད་ཀྱིས་ད་ལྟའི་རྗེས་སུ་ཡང་བསྐྱར་ཚོགས་བྱེད་ཐུབ།',
    notNow: 'ད་ལྟའི་རྗེས་སུ',
    applyStatus: {
      preparing: 'ཁལ་འབེན་བསྐྱར་བཤེར་བྱེད་སྟེ…',
      pulling: 'ཁལ་འབེན་བསྐྱར་བཤེར་བྱེད་ཐོང་…',
      restarting: 'བསྐྱར་བཤེར་ལྷགས་སུ་འཇུག་པར་ཁལ་འབེན་སྐྱེད་རྒྱུགས་བྱེད…',
      notAvailable: 'འདི་ཁལ་འབེན་ལ་བསྐྱར་བཤེར་གཞན་ཟད་མེད།',
      failed: 'ཁལ་འབེན་བསྐྱར་བཤེར་ནུས་མ་ཐོབ།',
      noReturn: 'མཐའ་སྒོའི་སྣང་ཚད་མ་བསྐྱེད། བཅོས་མས་ཚད་འབྲེལ་མ་ཕབ་སྟེ། མཐའ་སྒོའི་གཞི་འདྲིས་ལ་ལྟ་བ།'
    },
    appErrors: {
      updateLocked:
        'བཅོས་མས་བཅུག་སྟངས། གཞན་ཞིག་གི OpenAmer ཡིག་ཆའི་སྒོ་ཁམས་འམ་ openamer འདུས་གསང་བའི་མཇུག་སྡེ་ཚང་གིས་འདིའི་སྒོ་ཆེན་འཆར་སྟེས། དེ་བསྡུས་ནས་ཡང་བསྉར་བྱེད་ལ།',
      updateFailed: 'བཅོས་མས་མ་ཕབ། དོགས་དྲག་མེད། — གང་ཡང་བརྡུས་མ་བྱུར། ད་ལྟར་ཡང་བསྐྱར་བྱེད་ཐུབ།'
    }
  },
  install: {
    stageStates: {
      pending: 'བསྒྲུབ་སྟངས།',
      running: 'སྒྲུབ་བཅུག་སྟངས།',
      succeeded: 'བྱུར་ཟིན།',
      skipped: 'བསྣངས་མེད།',
      failed: 'ནམ་སྦྱིན།'
    },
    oneTimeTitle: 'OpenAmer ལ་དེ་བཞིན་སྒྲུབ་བྱེད་དགོས།',
    unsupportedDesc: platform =>
      `${platform} ནང་འགོ་དང་པ་འགོ་བཙུགསཔ་ད་རང་བཞིན་གྱིས་གཞི་བཙུགས་འབད་ནི་ད་ལྟོ་མི་འཐོབ། བཀོད་ལམ་ཁ་ཕྱེ་སྟེ་འོག་གི་བཀོད་རྒྱ་གཡོག་བཀོལ་ཞིནམ་ལས་ མཉེན་ཆས་འདི་ལོག་འགོ་བཙུགས། ཤུལ་མ་འགོ་བཙུགསཔ་ད་གོ་རིམ་འདི་གོམ་འགྱོ་འོང་།`,
    installCommand: 'སྒྲུབ་སྡོད་བྱེད་སྐད་ལུགས།',
    copyCommand: 'བཤུགས་ལེན་སྐད་ལུགས།',
    viewDocs: 'སྒྲུབ་སྡོད་གྲགས་ལུགས་ལ་ལྟ་བ།',
    installTo: 'འདིར་སྒྲུབ་བྱེད་ནས།',
    retryAfterRun: 'ང་ལས་བསྐྱར་བྱས་ཟིན -- ཡང་བསྉར་བྱེད་ལ།',
    setupChoiceTitle: 'OpenAmer Desktop བསྒྲུབ་སྒྲིལ།',
    setupChoiceDesc:
      'འདི་ལྷུ་སྦྱོར་ལ་དེ་ལས་འདོད་མཁན་གཞིར་ཡོད་པའི OpenAmer འབྲེལ་ཐབས་ལ་སྦྱོར་དང་། ཡང་ན་འདི་གླངས་སྣང་གི་ནང་དུ OpenAmer སྒྲུབ་བྱེད་ཐུབ།',
    connectExistingTitle: 'དེ་ལས་ཡོད་པའི OpenAmer ལ་སྦྱོར།',
    connectExistingShort: 'ཡོད་པའི་ལ་སྦྱོར།',
    connectExistingDesc:
      'ཐོག་སར་ལུས་སྒྲོན་འགྲོ་མཐའ་སྒོའི་དང་སྡུད་ལས་ཐེབས་ཀྱི་མཚོན་ཐོག་ཡང་ན་འདྲི་བའི་ནང་འཛུལ་བྱེད། ནང་དུའི་སྒྲུབ་བྱེད་མང་མི་འགོག།',
    installLocalTitle: 'OpenAmer ནང་དུ་སྒྲུབ་བྱེད།',
    installLocalDesc: 'OpenAmer ཕབ་ལེན་བྱེད། དེའི་ Python ཁོར་ཡུག་བཟོ། དེ་ནས་གློག་ཀླད་འདིར་རྒྱབ་ཕྱོགས་འཁོར་སྐྱོད་བྱེད།',
    localStartUnavailable: 'ས་གནས་སྒྲིག་འཛུགས་འགོ་འཛུགས་མ་ཐུབ། OpenAmer Desktop བསྐྱར་འགོ་བཙུགས་ནས་བསྐྱར་ཚོད་བྱེད།',
    remoteSetupTitle: 'ཡོད་པའི་ OpenAmer ལ་མཐུད།',
    remoteSetupDesc:
      'ཁྱེད་ཀྱི་འཕྲུལ་སྒོའི་ URL འཇུག། OpenAmer Desktop གྱིས་ཊོ་ཀེན་དགོས་མིན་ཡང་ན་བརྡ་འཚོལ་ཐོ་འགོད་དགོས་མིན་ངོས་འཛིན་བྱེད།',
    remoteUrlTitle: 'འཕྲུལ་སྒོའི་ URL',
    remoteUrlDesc: 'རྒྱང་ལས་ཡོད་སྐབས https:// ཚུད་པའི་ OpenAmer འཕྲུལ་སྒོའི་གཞི་རྩའི་ URL བེད་སྤྱོད་བྱེད།',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'འཕྲུལ་སྒོའི་བདེན་དཔང་ངོས་འཛིན་བྱེད་བཞིན་ཡོད...',
    probeError: 'OpenAmer འཕྲུལ་སྒོ་དེར་སླེབས་མ་ཐུབ།',
    identityProvider: 'ཁྱེད་ཀྱི་ངོ་བོ་མཁོ་སྤྲོད་པ',
    authTitle: 'བདེན་དཔང',
    authNeedsOauth: provider => `འཛུལ་སྒོ་འདི་བརྟག་ཞིབ་མ་འབད་བའི་ཧེ་མ་ ${provider} བརྒྱུད་དེ་ནང་འཛུལ་འབད།`,
    authSignedIn: 'བརྡ་འཚོལ་ཐོ་འགོད་ཟིན།',
    connected: 'མཐུད་ཟིན།',
    signIn: 'ནང་འཛུལ།',
    signInWith: provider => `${provider} བརྒྱུད་དེ་ནང་འཛུལ་འབད།`,
    enterUrlFirst: 'དང་པོ་གེ་ཊི་ཝེ་ URL ཅིག་འཇུག།',
    signInIncomplete: 'བདེན་སྦྱོར་མ་མཇུག་སྒྲིལ་གོང་ལ་ནང་འཛུལ་སྒེའུ་ཁུང་བརྒྱབ་ཡོད།',
    tokenTitle: 'ལས་ཚོགས་ཊོ་ཀེན',
    tokenDesc: 'རྒྱང་རིང་གི་གེ་ཊི་ཝེ་ .env ཡིག་ཆ་ནང་ལས་ལས་ཚོགས་ཊོ་ཀེན་སྦྱར།',
    pasteSessionToken: 'ལས་ཚོགས་ཊོ་ཀེན་སྦྱར།',
    incompleteSignInTest: 'OAuth གིས་སྒོ་སྲུང་བྱས་པའི་གེ་ཊི་ཝེ་འདི་བརྟག་དཔྱད་མ་བྱས་གོང་ནང་འཛུལ་བྱེད།',
    incompleteTokenTest: 'གེ་ཊི་ཝེ་འདི་བརྟག་དཔྱད་མ་བྱས་གོང་ལས་ཚོགས་ཊོ་ཀེན་ཅིག་འཇུག།',
    testConnection: 'མཐུད་སྦྲེལ་བརྟག་དཔྱད།',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ལུ་མཐུད་ཡོད།`,
    applyRemote: 'འཇུག་སྤྱོད་བྱས་ཏེ་ལོག་སྟེ་མཐུད།',
    backToSetup: 'ཕྱིར་ལོག',
    failedTitle: 'གཞི་བཙུགས་ཕམ་ཉེས།',
    settingUpTitle: 'OpenAmer ལས་ཚབ་གཞི་བཙུགས་བྱེད་བཞིན་པ།',
    finishingTitle: 'མཇུག་སྒྲིལ་བཞིན་པ།',
    failedDesc:
      'གཞི་བཙུགས་ཀྱི་རིམ་པ་ཅིག་ཕམ་ཉེས་བྱུང་། Windows ལུ་འདི་འབྱུང་བ་ནི་ OpenAmer CLI ཡང་ན་ཌེསཀ་ཊོཔ་ཨིན་སི་ཊནས་གཞན་ཅིག་འགུལ་བཞིན་པའི་སྐབས་ལུ་ཨིན། འགུལ་བཞིན་པའི་ OpenAmer ཨིན་སི་ཊནས་གང་རུང་མཚམས་བཞག་ཏེ་ལོག་སྟེ་འབད་རྩོལ་བྱེད། གཤམ་གྱི་ཁ་གསལ་ཡང་ན་ཌེསཀ་ཊོཔ་ལོག་ནང་ཡིག་ཐོ་ཆ་ཚང་ལུ་བལྟ།',
    activeDesc:
      'འདི་ནི་ཐེངས་གཅིག་གི་གཞི་བཙུགས་ཨིན། OpenAmer གཞི་བཙུགས་པ་གིས་རྟེན་དགོས་ཚུ་ཕབ་ལེན་བྱེད་བཞིན་ཡོད་པ་དང་ཁྱོད་ཀྱི་འཕྲུལ་ཆས་རིམ་སྒྲིག་བྱེད་བཞིན་ཡོད། ཤུལ་མམ་གྱི་འགོ་འཛུགས་ཚུ་གིས་རིམ་པ་འདི་མཆོང་འོང་།',
    progress: (completed, total) => `${completed} / ${total} རིམ་པ་ཚར་བ`,
    currentStage: stage => ` -- ད་ལྟོ་: ${stage}`,
    fetchingManifest: 'གཞི་བཙུགས་པའི་མན་ཧྥེསཊ་ལེན་བཞིན་པ...',
    error: 'འཛོལ་བ།',
    hideOutput: 'གཞི་བཙུགས་པའི་ཐོན་འབྲས་སྦས།',
    showOutput: 'གཞི་བཙུགས་པའི་ཐོན་འབྲས་སྟོན།',
    lines: count => `གྲལ་ཐིག་ ${count}${count === 1 ? '' : 's'}`,
    noOutput: 'ད་དུང་ཐོན་འབྲས་མེད།',
    cancelling: 'བཤོལ་བཞིན་པ...',
    cancelInstall: 'གཞི་བཙུགས་བཤོལ་བ།',
    transcriptSaved: 'ཟིན་ཐོ་ཆ་ཚང་ ... ལུ་སྲུང་བཞག་བྱས།',
    copiedOutput: 'འདྲ་བཤུས་བྱས།',
    copyOutput: 'ཐོན་འབྲས་འདྲ་བཤུས།',
    reloadRetry: 'བསྐྱར་འཇུག་དང་བསྐྱར་ཚོད།'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent དང་གཅིག་ཁར་ཁྱོད་གཞི་སྒྲིག་འབད་ནི།',
    headerDesc: 'ཁ་བརྗོད་འགོ་བཙུགས་ནི་ལུ་དཔེ་དབྱིབས་སྤྲོད་མཁན་ཅིག་མཐུད། གདམ་ཁ་ཕལ་ཆེ་བ་ཨེབ་གཅིག་གིས་འབད་ཚུགས།',
    preparingInstall:
      'OpenAmer གིས་གཞི་བཙུགས་མཇུག་སྒྲིལ་བཞིན་ཡོད། འདི་ཐོག་མའི་ཐེངས་ལུ་སྐར་མ་གཅིག་ལས་ཉུང་བ་འགོར་གི་ཡོད།',
    starting: 'OpenAmer འགོ་བཙུགས་བཞིན་པ…',
    lookingUpProviders: 'སྤྲོད་མཁན་ཚུ་འཚོལ་བཞིན་པ...',
    collapse: 'བསྡུ་བ།',
    otherProviders: 'སྤྲོད་མཁན་གཞན་ཚུ།',
    haveApiKey: 'ང་ལུ་ API ལྡེ་ཚུགས་ཡོད།',
    chooseLater: 'ང་གིས་སྤྲོད་མཁན་ཅིག་ཤུལ་ལས་འདེམས་གི་ཨིན།',
    recommended: 'འོས་སྦྱོར་བྱས་པ།',
    connected: 'མཐུད་ཡོད།',
    featuredPitch: 'མངགས་ཐོ་གཅིག། མཐའ་མཚམས་དཔེ་དབྱིབས་ 300+ — OpenAmer གཡོག་བཀོལ་ནིའི་འོས་སྦྱོར་བྱས་པའི་ཐབས་ལམ།',
    fireworksPitch: 'ཐད་ཀར་དཔེ་དབྱིབས་ API — Fireworks གིས་བཙུགས་པའི་མཐའ་མཚམས་དཔེ་དབྱིབས།',
    openRouterPitch: 'ལྡེ་མིག་གཅིག། མོ་ཌེལ་བརྒྱ་ཕྲག་མང་པོ། — བརྟན་པོའི་སྔོན་འགྲོའི་གདམ་ཀ།',
    apiKeyOptions: {
      fireworks: {
        short: 'ཐད་ཀར་མོ་ཌེལ་ API',
        description: 'Fireworks AI གིས་བཙུགས་ཡོད་པའི་མོ་ཌེལ་ཚུ་ལུ་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      openrouter: {
        short: 'ལྡེ་མིག་གཅིག། མོ་ཌེལ་མང་པོ།',
        description:
          'ལྡེ་མིག་གཅིག་གི་རྒྱབ་ལས་མོ་ཌེལ་བརྒྱ་ཕྲག་མང་པོ་བཙུགས་ཡོད། གསར་དུ་བཙུགས་པ་ཚུ་གི་དོན་ལུ་ལེགས་པའི་སྔོན་འགྲོའི་གདམ་ཀ།'
      },
      openai: {
        short: 'GPT རིགས་ཀྱི་མོ་ཌེལ།',
        description: 'OpenAI གི་མོ་ཌེལ་ཚུ་ལུ་ཐད་ཀར་འཛུལ་སྤྱོད།'
      },
      gemini: {
        short: 'ཇེ་མི་ནི་མོ་ཌེལ།',
        description: 'Google Gemini མོ་ཌེལ་ལ་ཐད་ཀར་འཕྱེད་ཐུབ།'
      },
      xai: {
        short: 'གྲོཀ་མོ་ཌེལ།',
        description: 'xAI Grok མོ་ཌེལ་ལ་ཐད་ཀར་འཕྱེད་ཐུབ།'
      },
      local: {
        short: 'རང་བཞིན་མཛད་པ།',
        description:
          'OpenAmer ལ་ནང་ཁུལ་ཡང་ནི་རང་བཞིན་མཛད་པའི་ OpenAI-འདྲ་མཐུན་འཇུག་སྡེལ་ལ་འཇུག་གནང་། (vLLM, llama.cpp, Ollama, སོག)'
      }
    },
    backToSignIn: 'ལྷག་སེལ་ལ་ལོག',
    getKey: 'ཉུང་ཐོབ་ཚོགས་ཤོག',
    replaceCurrent: 'ད་ལྟའི་ཁུངས་འཇུག',
    pasteApiKey: 'API ཉུང་ཐོབ་བཀོལ',
    localApiKeyPlaceholder: 'API ཉུང་ཐོབ་ཚོགས (བཀོལ་མེད — ཁྱེད་ཀྱི་འཇུག་སྡེར་དགོས་ཡོད་ན།)',
    couldNotSave: 'ཡིག་རྟགས་བརྗོད་ཐུབ་མ་ཐོབ།',
    connecting: 'འབྲེལ་བ་བྱེད་ཐུབ་གམངས།',
    update: 'གཞི་བསྡུས',
    flowSubtitles: {
      pkce: 'ལྷག་སེལ་འཇུག་གནང་སྟང་གི་རྒྱུན་ཡོད་པའི་བརྒྱུད་འཚོལ་འདེ་སྟེང་ལ་མུ་མཐུད།',
      device_code: 'འདྲ་བཅོས་བཤད་ལས་འདེ་སྟེང་ལ་གསར་བརྒྱུད་འཚོལ་འདེ་བཞག — OpenAmer རང་འགྱོད་འབྲེལ་བ་འབྱུང་།',
      external: 'ཁུང་མཚར་ལྷག་སེལ་དགུལ་བསྟར་གནང་ནས་སྐད་འཆད་ལ་ལོག'
    },
    startingSignIn: provider => `${provider} གི་དོན་ལུ་ནང་འཛུལ་འགོ་བཙུགས་དོ་...`,
    verifyingCode: provider => `${provider} དང་གཅིག་ཁར་ཁྱོད་ཀྱི་ཨང་རྟགས་བདེན་དཔྱད་འབད་དོ་...`,
    connectedProvider: provider => `${provider} མཐུད་ཡོད།`,
    connectedPicking: provider => `${provider} མཐུད་ཡོད། སྔོན་སྒྲིག་གི་དཔེ་གཟུགས་གདམ་ཁ་རྐྱབ་དོ་...`,
    signInFailed: 'ལྷག་སེལ་མ་སྒྲུབ། ཡང་དག་བསྟར་གནང་།',
    pickDifferentProvider: 'སྤྱི་གཏེར་གཞན་ཅན་ཞིག་འཚོ་བ་གཞན་ཅན་ཞིག་འདེ་བསྟེན།',
    signInWith: provider => `${provider} ཐོག་ལས་ནང་བསྐྱོད་འབད།`,
    openedBrowser: provider => `ཁྱོད་ཀྱི་བརྡ་འཚོལ་ནང་ ${provider} ཁ་ཕྱེ་ཡོད།`,
    authorizeThere: 'དེང་ནས་ OpenAmer ལ་ཁུ་ཤས་སྤོད་གནང་།',
    copyAuthCode: 'ཆོག་མཆན་ཨང་རྟགས་འདི་འདྲ་བཤུས་བྱས་ཏེ་འོག་ལུ་སྦྱར་དགོ།',
    pasteAuthCode: 'ཆོག་མཆན་ཨང་རྟགས་སྦྱར།',
    reopenAuthPage: 'ཆོག་མཆན་ཤོག་ལེབ་ཡང་བསྐྱར་ཕྱེ།',
    autoBrowser: provider =>
      `ཁྱོད་ཀྱི་བརྡ་འཚོལ་ནང་ ${provider} ཁ་ཕྱེ་ཡོད། དེ་ཁར་ OpenAmer ལུ་གནང་བ་བྱིན་པ་ཅིན་ རང་བཞིན་གྱིས་མཐུད་འོང་། འདྲ་བཤུས་དང་སྦྱར་ནི་ག་ནི་ཡང་མི་དགོ།`,
    reopenSignInPage: 'ནང་འཛུལ་ཤོག་ལེབ་ཡང་བསྐྱར་ཕྱེ།',
    waitingAuthorize: 'ཁྱོད་ཀྱིས་ཆོག་མཆན་སྤྲོད་པའི་དོན་ལུ་སྒུག་བཞིན་ཡོད།...',
    externalPending: provider =>
      `${provider} གིས་རང་གི་ CLI ཐོག་ལས་ནང་བསྐྱོད་འབདཝ་ཨིན། བཀོད་ལམ་འདི་མཐའ་སྣེ་ནང་གཡོག་བཀོལ་ཏེ་ ལོག་འོང་ཞིནམ་ལས་ «ནང་བསྐྱོད་འབད་ཚར་ཡི་» གདམ་ཁ་རྐྱབས།`,
    signedIn: 'ང་ནང་འཛུལ་བྱས་ཟིན།',
    deviceCodeOpened: provider => `ཁྱོད་ཀྱི་བརྡ་འཚོལ་ནང་ ${provider} ཁ་ཕྱེ་ཡོད། དེ་ཁར་ཨང་རྟགས་འདི་བཙུགས།`,
    reopenVerification: 'བདེན་དཔྱད་ཤོག་ལེབ་ཡང་བསྐྱར་ཕྱེ།',
    copy: 'འདྲ་བཤུས།',
    defaultModel: 'སྔོན་འགྲོའི་མོ་ཌེལ།',
    freeTier: 'རིན་མེད་ཐོག་རིམ།',
    pro: 'མཐོ་རིམ།',
    free: 'རིན་མེད།',
    price: (input, output) => `རྟགས་རེ་ས་ཡ་རེ་ལུ་ ནང་འཇུག་ ${input} / ཕྱིར་འདོན་ ${output}`,
    change: 'བསྒྱུར།',
    startChatting: 'འགོ་འཛུགས',
    docs: provider => `${provider} ཡིག་ཆ།`
  },
  modelPicker: {
    title: 'མོ་ཌེལ་བརྗེ་བ',
    current: 'ད་ལྟའི:',
    unknown: '(མ་ཤེས)',
    search: 'སྤྲོད་མཁན་དང་མོ་ཌེལ་ཚགས་འདེམས...',
    noModels: 'མོ་ཌེལ་མ་རྙེད།',
    addProvider: 'སྤྲོད་མཁན་ཁ་སྣོན',
    loadFailed: 'ཨོཾ་མེད་མས་བསྟན་གྱིས་ལེན་མི་ཐུབ།',
    noAuthenticatedProviders: 'དབུས་དཔོན་གྱི་ངོ་འཛིན་མེད།',
    pro: 'རྒྱལ་ལམ།',
    proNeedsSubscription: 'རྒྱལ་ལམ་མས་བསྟན་ལ་OpenAmer་གྱི་དངོས་དམ་དགོས་པའི་ཚོགས་འཛིན་དགོས།',
    free: 'རིན་མེད།',
    freeTier: 'རིན་མེད་ཚད་རིམ།',
    priceTitle: 'བཀྲ་ཤིས་བུ་ཞིག་ལ་ནང་འཇུག / འདོན་འདུགས་ཀྱི་གནས་ཚད།',
    wasPrice: 'ཡོངས་སུ'
  },
  modelVisibility: {
    title: 'མས་བསྟན་གྱི་མདོ།',
    search: 'མས་བསྟན་གྱི་མདོ་འཚོལ་བཤེར།',
    noAuthenticatedProviders: 'དབུས་དཔོན་གྱི་ངོ་འཛིན་མེད།',
    addProvider: 'སྤྱི་བཅོལ་ཁང་མངས་སྣང་…'
  },
  shell: {
    windowControls: 'སྒྲོམ་ཁང་གི་ཚད་ཡུག།',
    paneControls: 'མདུན་སྒོ་གི་ཚད་ཡུག།',
    appControls: 'ལས་ཀྱི་ཚད་ཡུག།',
    modelMenu: {
      search: 'མས་བསྟན་གྱི་མདོ་འཚོལ་བཤེར།',
      noModels: 'མས་བསྟན་གྱི་མདོ་མ་རྙཱབས།',
      editModels: 'མས་བསྟན་གྱི་མདོ་བཅོས་…',
      refreshModels: 'མས་བསྟན་གྱི་མདོ་གས་གསོ།',
      fast: 'མྱུར་ཅན།'
    },
    modelOptions: {
      noOptions: 'མོ་ཌེལ་འདིར་གདམ་ཁ་མི་འདུག',
      options: 'གདམ་ཁ',
      thinking: 'བསམ་བློ',
      fast: 'མགྱོགས',
      effort: 'འབད་རྩོལ',
      minimal: 'ཉུང་ཤོས',
      low: 'དམའ་བ',
      medium: 'འབྲིང་བ',
      high: 'མཐོ་བ',
      xhigh: 'ཧ་ཅང་མཐོ་བ',
      max: 'མཐོ་ཤོས',
      ultra: 'ཡང་མཐོ',
      updateFailed: 'མོ་ཌེལ་གདམ་ཁ་གསར་བཅོས་ཕམ་ཉེས',
      fastFailed: 'མགྱོགས་མོའི་ཐབས་ལམ་དུས་མཐུན་བཟོ་མ་ཐུབ།'
    },
    gatewayMenu: {
      gateway: 'འཕྲིན་སྒོ།',
      connected: 'མཐུད་ཟིན།',
      connecting: 'མཐུད་བཞིན།',
      offline: 'དྲ་མིན།',
      inferenceReady: 'རྟོག་འདོན་གྲ་སྒྲིག',
      inferenceNotReady: 'རྟོག་འདོན་གྲ་མིན།',
      checkingInference: 'རྟོག་འདོན་བརྟག་བཞིན།',
      disconnected: 'མཐུད་མེད།',
      openSystem: 'རྒྱུད་ཁོངས་ཀྱི་ཁ་ཤར་ཕྱེ།',
      connection: label => `མཐུད་ལམ་: ${label}`,
      recentActivity: 'ཉེ་བའི་བྱ་བ།',
      viewAllLogs: 'དྲན་ཐོ་ཚང་མ་ལྟ། →',
      messagingPlatforms: 'འཕྲིན་སྐྱེལ་སྟེགས་བུ།'
    },
    approvalMode: {
      title: 'ཆོག་མཆན་ཐབས་ལམ།',
      ariaLabel: mode => `གནང་བའི་ཐབས་ལམ་: ${mode}`,
      manual: 'ལག་བཟོ།',
      manualDescription: 'ཆོག་མཆན་དགོས་པའི་བྱ་བའི་སྔོན་ལ་དྲི།',
      smart: 'རིག་ཅན།',
      smartDescription: 'བྱ་བ་རང་བཞིན་དཔྱད་ཞིབ་བྱས་ཏེ་དགོས་སྐབས་དྲི།',
      off: 'བཀག',
      offDescription: 'ཆོག་མཆན་དྲི་མེད་པར་བཏང་།'
    },
    statusbar: {
      unknown: 'མ་ཤེས་པ',
      restart: 'ལོག་འགོ་འཛུགས',
      update: 'དུས་མཐུན',
      updateInProgress: 'དུས་མཐུན་བཟོ་བཞིན་པ',
      commitsBehind: (count, branch) =>
        `བཅོས་བསྒྱུར་ཐོ་བཀོད་ ${count}${count === 1 ? '' : 's'} གིས་ ${branch} ལས་རྒྱབ་ལུ་ལུས་ཡོད།`,
      desktopVersion: version => `OpenAmer ཌེསཀ་ཊོཔ་ ཐོན་རིམ་ ${version}`,
      backendVersion: version => `རྒྱབ་ཕྱོགས་ ཐོན་རིམ་ ${version}`,
      clientLabel: version => `མཁོ་སྤྱོད་མཉེན་ཆས་ཐོན་རིམ་ ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ཐག་རིང་: ${host}`,
      connectionCloud: host => `སྤྲིན་ཞབས་ཏོག་: ${host}`,
      connectionCloudTooltip: host => `${host} ལུ་ OpenAmer སྤྲིན་ཞབས་ཏོག་དང་མཐུད་ཡོད་ · འཛིན་སྐྱོང་འབད་ནི་ལུ་ཨེབ་གཏང་`,
      connectionSshTooltip: host => `SSH ཐོག་ལས་ ${host} ལུ་མཐུད་ཡོད་ · འཛིན་སྐྱོང་འབད་ནི་ལུ་ཨེབ་གཏང་`,
      connectionRemoteTooltip: host => `ཐག་རིང་རྒྱབ་ཕྱོགས་མ་ལག་ ${host} ལུ་མཐུད་ཡོད་ · འཛིན་སྐྱོང་འབད་ནི་ལུ་ཨེབ་གཏང་`,
      backendLabel: version => `རྒྱབ་ཕྱོགས་མ་ལག་ཐོན་རིམ་ ${version}`,
      commit: sha => `བསྒྱུར་བཅོས་ཐོ་བཀོད་ ${sha}`,
      branch: branch => `ཡན་ལག་ ${branch}`,
      closeCommandCenter: 'བཀའ་སློབ་ལྟེ་གནས་ཁ་རྒྱག',
      openCommandCenter: 'བཀའ་སློབ་ལྟེ་གནས་ཁ་ཕྱེ',
      showTerminal: 'ཊར་མི་ནལ་སྟོན',
      hideTerminal: 'ལྷུན་སྤྱོད་བཀག',
      gateway: 'ལམ་སྒོ་མཁར',
      gatewayReady: 'སྒྲོན་ཚད་འདུག',
      gatewayNeedsSetup: 'བསྒྲུབ་དགོས་འདུག',
      gatewayChecking: 'དཔྱད་བཅོས་ཡོད',
      gatewayConnecting: 'འབྲེལ་བཅོས་ཡོད',
      gatewayOffline: 'སྒོ་ཆག',
      gatewayRestarting: 'འཁོར་བསྐོར་བྱེད་ཡོད…',
      gatewayTitle: 'OpenAmer དཔྱད་རྟགས་ལམ་སྒོ་མཁར་གནས་ཚད',
      agents: 'ཨེ་ཅེན',
      closeAgents: 'ཨེ་ཅེན་ཁང་བསྡུར',
      openAgents: 'ཨེ་ཅེན་ཁང་སྒོ་ཆེ་བ་སྒྲོལ',
      subagents: count => `${count} ལས་ཚབ་ཡན་ལག་${count === 1 ? '' : 's'}`,
      failed: count => `${count} མཐར་མ་འཁྱོལ་`,
      running: count => `${count} ལཱ་འབད་བཞིན་ཡོད།`,
      cron: 'ཁྲོན',
      openCron: 'ཁྲོན་ལས་ཀ་ཁང་སྒོ་ཆེ་བ་སྒྲོལ',
      webhooks: 'ཝེས་ཧུཁ',
      openWebhooks: 'ཝེས་ཧུཁ་ཁང་སྒོ་ཆེ་བ་སྒྲོལ',
      starmap: 'དྲན་ཐོག་རྟེན་འབྲེལ',
      openStarmap: 'དྲན་ཐོག་རྟེན་འབྲེལ་ཁང་སྒོ་ཆེ་བ་སྒྲོལ',
      turnRunning: 'འབྲོག་བཞུགས',
      currentTurnElapsed: 'ད་ལྟའི་རེའི་སྐར་འགྲོ་ཚད',
      contextUsage: 'སྐབས་དོན་བེད་སྤྱོད',
      contextUsagePanel: {
        categories: {
          conversation: 'གླེང་མོལ',
          mcp: 'MCP',
          memory: 'དྲན་ཚད',
          rules: 'སྒྲིག་གཞི',
          skills: 'རིག་རྩལ',
          subagent_definitions: 'ཚབ་མཁན་གྱི་མཚན་ཉིད',
          system_prompt: 'རིམ་ལུགས་སྐུལ་མ',
          tool_definitions: 'ལག་ཆའི་མཚན་ཉིད'
        },
        empty: 'ད་དུང་སྐབས་དོན་གྱི་གཞི་གྲངས་མེད',
        loading: 'ཁ་གསལ་འདྲེན་བཞིན་པ…',
        percentFull: percent => `${percent}% གང་ཡོད།`,
        title: 'སྐབས་དོན་བེད་སྤྱོད',
        tokenSummary: (used, max) => `ཚིག་རྟགས་ ${used} / ${max}`
      },
      openContextUsage: 'སྐབས་དོན་བེད་སྤྱོད་ཀྱི་ཁ་གསལ་ཁ་ཕྱེ',
      session: 'ཐེངས་འཛོམས',
      runtimeSessionElapsed: 'རན་ཊའིམ་སེཤེན་དུས་ཚོད་ཟིན་སོང་།',
      yoloOn:
        'YOLO སྤྲོད་ཟེར། — འདའ་འཇཚོལ་ལམ་སྲོག་སྒོ་མ་དགོས་པར་རིན་ལེན། གནས་འགྲོ་ལ་བསྟེན་ནས་བསྐྱོད་ཐུབ། Shift+click ནས་འགྲོ་ལའི་སྤྲོན་འགྲོ་སྤོར་བསྐྱོད་ཐུབ།',
      yoloOff:
        'YOLO བཅོས། — འདའ་འཇཚོལ་ལམ་སྲོག་སྒོ་མ་དགོས་པར་རིན་ལེན་ལ་གནས་འགྲོ་ལ་བསྟེན། Shift+click ནས་འགྲོ་ལའི་སྤྲོན་འགྲོ་སྤོར་བསྐྱོད་ཐུབ།',
      modelNone: 'གང་ཡང་མེད',
      noModel: 'དཔལ་མེད',
      switchModel: 'དཔལ་བསྐྱོད',
      openModelPicker: 'དཔལ་བསྐྱོད་ཟོག་བསྟེན',
      modelPinned: 'ཁྱེད་ཀྱིས་བསྩི་བཀོད་བསོད། ལྟ་དཔྱད་གསར་པ་ལ་ནང་བསྒྲུབ་གཞིར་བསྟེན་བཏབ།',
      modelTitle: (provider, model) => `དཔེ་གཞི་ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'གཡས་མཚོན',
    panelsAria: 'གཡས་མཚོན་གི་ཆ་ཤུགས་སྦྱོར',
    files: 'ཡིག་ཆ་མུའི་མུ་འོབ',
    terminal: 'དྲིལ་ཁང་།',
    noFolderSelected: 'སྣུམ་ཚོགས་གང་ཡང་མེད་བསྟེན་གྱི་བོད',
    changeCwdTitle: 'ལས་ཀྱི་སྣུམ་ཚོགས་བསྐྱོད',
    remotePickerTitle: 'འགྲོ་རྩའི་སྣུམ་ཚོགས་བསྟེན',
    remotePickerDescription: 'སྣུམ་ཚོགས་སྣུམ་ཚོགས་གཏོང་ནས་འབྱེད་ཐུབ་ཅིག་བསྐྱོད་ཐུབ།',
    remotePickerSelect: 'སྣུམ་ཚོགས་བསྟེན',
    folderTip: cwd => `${cwd} — སྣོད་འཛིན་སོར་ནིའི་དོན་ལུ་ཨེབ་གཏང་།`,
    openFolder: 'སྣུམ་ཚོགས་བསྟེན',
    refreshTree: 'སྡོང་རྐྱང་གསར་བསྟེན',
    collapseAll: 'སྣུམ་ཚོགས་ཀུན་བསྐུམ་བསྡུས',
    previewUnavailable: 'མཐའ་སྟོན་མི་ཐུབ',
    couldNotPreview: path => `${path} སྔོན་ལྟ་འབད་མ་ཚུགས།`,
    noProjectTitle: 'ལས་འགན་མེད',
    noProjectBody: 'ལས་འགན་ཞིག་བསྟེན་ནས་ཡིག་ཆ་དང་བསྡུས་ཆ་བསྟོན་ཐུབ།',
    noProjectOpen: 'ལས་འགན་གང་ཡང་མེད་བསྟེན་གྱི་བོད',
    noDiffs: 'བསྡུས་ཆ་མེད',
    unreadableTitle: 'བསྡུས་མི་རྟག་པ',
    unreadableBody: error => `སྣོད་འཛིན་འདི་ལྷག་མ་ཚུགས་ (${error})།`,
    emptyTitle: 'ཉིད་ཆེན',
    emptyBody: 'འདི་སྣུམ་ཚོགས་ཉིད་ཆེན་རེད།',
    treeErrorTitle: 'སྡོང་རྐྱང་ལས་འཁྲུངས',
    treeErrorBody: 'འདི་སྣུམ་ཚོགས་སྟོན་པའི་སྡོང་རྐྱང་ལ་ལས་འཁྲུངས་བྱུང་བའི་སྒྲུབ་སྡུག',
    tryAgain: 'ཡང་བསྐྱོད་ཐུབ་བསྒྲུབ',
    loadingTree: 'སྡོང་རྐྱང་མིང་འཁུག',
    loadingFiles: 'ཡིག་ཆ་མིང་འཁུག',
    terminalHide: 'དྲིལ་ཁང་བསྐྱོང',
    terminalsAria: 'དྲིལ་ཁང་ཁ་ཤས',
    terminalNew: 'དྲིལ་ཁང་གསར་པ',
    terminalCloseOthers: 'གཞན་ལུས་བསྒྲུབ',
    terminalCloseAll: 'ཀུན་བསྒྲུབ',
    addToChat: 'ལྟ་དཔྱད་ལ་བསྣུར'
  },
  preview: {
    tab: 'མཐའ་སྟོན',
    closeTab: label => `${label} ཁ་བསྡམས།`,
    closeOthers: 'གཞན་ལུས་བསྒྲུབ',
    closeToRight: 'གཡས་ཕྱོགས་སུ་བརྒྱབ།',
    closeAll: 'ཚང་མ་བརྒྱབ།',
    closePane: 'སྔོན་ལྟ་སྒྲོམ་བརྒྱབ།',
    loading: 'སྔོན་ལྟ་འདྲེན་བཞིན་པ།',
    unavailable: 'སྔོན་ལྟ་མི་འདུག',
    opening: 'ཁ་ཕྱེ་བཞིན་པ...',
    hide: 'གབ།',
    openPreview: 'སྔོན་ལྟ་ཁ་ཕྱེ།',
    openInBrowser: 'དྲ་བརྟོལ་ནང་ཁ་ཕྱེ།',
    linkHint: 'སྔོན་ལྟ་སྒྲོམ་གྱི་ཆེད་དུ ⌘/Ctrl-click',
    sourceLineTitle: 'འདེམས་པར་མནན། · རྒྱ་བསྐྱེད་པར་ shift-click བྱ། · རྩོམ་སྒྲིག་ལ་འཐེན།',
    source: 'འབྱུང་ཁུངས',
    renderedPreview: 'སྔོན་ལྟ',
    diff: 'ཁྱད་པར',
    unknownSize: 'ཚད་མི་ཤེས།',
    binaryTitle: 'འདི་བའི་ན་རི་ཡིག་ཆ་ལྟ་བུ་འདུག',
    binaryBody: label => `${label} སྔོན་ལྟ་འབདཝ་ད་ ལྷག་མ་བཏུབ་པའི་ཡི་གུ་སྟོན་སྲིད།`,
    largeTitle: 'ཡིག་ཆ་འདི་ཆེན་པོ་འདུག',
    largeBody: (label, size) =>
      `${label} འདི་ ${size} ཨིན། OpenAmer གྱིས་ འགོ་དང་པའི་ཀི་ལོ་བཱའིཊ་ ༥༡༢ རྐྱངམ་ཅིག་སྟོན་འོང་།`,
    previewAnyway: 'འོན་ཀྱང་སྔོན་ལྟ།',
    truncated: '512 KB ཐོག་མ་སྟོན་བཞིན་པ།',
    noInlineTitle: 'ནང་ཐིག་སྔོན་ལྟ་མེད',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ད་རུང་སྐབས་དོན་སྦེ་མཉམ་སྦྲགས་འབད་ཚུགས།`,
    edit: 'རྩོམ་སྒྲིག',
    editing: 'རྩོམ་སྒྲིག་བྱེད་བཞིན་པ',
    unsavedChanges: 'མ་ཉར་བའི་བཟོ་བཅོས',
    saveFailed: message => `སྲུང་མ་ཚུགས། ${message}`,
    diskChangedTitle: 'ཌིསཀ་སྟེང་ཡིག་ཆ་འགྱུར་ཡོད',
    diskChangedBody:
      'ཁྱོད་ཀྱིས་ཁ་ཕྱེ་བ་ནས་ཡིག་ཆ་འདི་འགྱུར་ཡོད། ཁྱོད་ཀྱི་པར་གཞིས་བརྗེ་བརྗེ་བྱེད་དམ། ཡང་ན་ཁྱོད་ཀྱི་རྩོམ་སྒྲིག་བཤོལ་ཞིག་བཏང་སྟེ་བསྐྱར་ཕྱེ་དགོས?',
    overwrite: 'ཐོག་ནས་བྲིས',
    discardReload: 'བཤོལ་ཞིག་དང་བསྐྱར་ཕྱེ',
    console: {
      deselect: 'ཐོ་འགོད་མ་འདེམས',
      select: 'ཐོ་འགོད་འདེམས',
      copyFailed: 'ཀོན་སོལ་ཐོན་རྣམ་འདྲེན་མ་ཐུབ',
      copyEntry: 'ཐོ་འགོད་འདི་འདྲེན',
      sendEntry: 'ཐོ་འགོད་འདི་ཁ་བརྗོད་ལ་གཏོང',
      messages: count => `བཀོད་སྟེགས་འཕྲིན་དོན་ ${count}`,
      resize: 'སྔོན་ལྟ་ཀོན་སོལ་གྱི་ཆེ་ཆུང་བསྒྱུར',
      title: 'སྔོན་ལྟ་ཀོན་སོལ',
      selected: count => `${count} གདམ་ཁ་རྐྱབ་ཡོད།`,
      sendToChat: 'ཁ་བརྗོད་ལ་གཏོང',
      copySelected: 'འདེམས་པ་ཀླིཔ་བོརཌ་ལ་འདྲེན',
      copyAll: 'ཚང་མ་ཀླིཔ་བོརཌ་ལ་འདྲེན',
      copy: 'འདྲེན',
      clear: 'གཙང་བཟོ',
      empty: 'ཀོན་སོལ་གྱི་བརྡ་འཕྲིན་ད་དུང་མེད།',
      promptHeader: 'སྔོན་ལྟའི་ཀོན་སོལ།:',
      sentTitle: 'ཁ་བརྗོད་ལ་བཏང་ཟིན།',
      sentMessage: count => `དྲན་ཐོའི་ཐོ་བཀོད་ ${count}${count === 1 ? 'y' : 'ies'} འབྲི་སྒྲིག་ས་ནང་ཁ་སྐོང་འབད་ཡོད།`
    },
    web: {
      appFailedToBoot: 'སྔོན་ལྟའི་ཨེཔ་འགོ་འཛུགས་མ་ཐུབ།',
      serverNotFound: 'སར་བར་མ་རྙེད།',
      failedToLoad: 'སྔོན་ལྟ་མངོན་མ་ཐུབ།',
      tryAgain: 'ཡང་བསྐྱར་ཚོད་ལྟ།',
      restarting: 'OpenAmer ཡང་བསྐྱར་འགོ་འཛུགས་བཞིན་པ།...',
      askRestart: 'OpenAmer ལ་སར་བར་ཡང་བསྐྱར་འགོ་འཛུགས་རོགས་ཞུ།',
      lookingRestart: taskId => `OpenAmer གིས་སླར་འགོ་བཙུགས་ནིའི་སྔོན་ལྟ་སར་བར་འཚོལ་དོ། (${taskId})`,
      restartingTitle: 'སྔོན་ལྟའི་སར་བར་ཡང་བསྐྱར་འགོ་འཛུགས་བཞིན་པ།',
      restartingMessage: 'OpenAmer རྒྱབ་ལྗོངས་སུ་ལས་ཀ་བྱེད་བཞིན་པ། ཡར་རྒྱས་ཀྱི་ཆེད་དུ་སྔོན་ལྟའི་ཀོན་སོལ་ལ་གཟིགས།',
      startRestartFailed: message => `སར་བར་སླར་འགོ་བཙུགས་ནི་འགོ་བཙུགས་མ་ཚུགས། ${message}`,
      restartFailed: 'སར་བར་ཡང་བསྐྱར་འགོ་འཛུགས་མ་ཐུབ།',
      hideConsole: 'སྔོན་ལྟའི་ཀོན་སོལ་སྦས།',
      showConsole: 'སྔོན་ལྟའི་ཀོན་སོལ་སྟོན།',
      hideDevTools: 'སྔོན་ལྟའི་DevTools སྦས།',
      openDevTools: 'སྔོན་ལྟའི་DevTools ཁ་ཕྱེ།',
      finishedRestarting: message => `OpenAmer གིས་སྔོན་ལྟ་སར་བར་སླར་འགོ་བཙུགས་ཚར་ཡི།${message ? `: ${message}` : ''}`,
      failedRestarting: message => `སར་བར་སླར་འགོ་བཙུགས་མ་ཚུགས། ${message}`,
      unknownError: 'མ་ཤེས་པའི་ནོར་འཁྲུལ།',
      restartedTitle: 'སྔོན་ལྟའི་སར་བར་ཡང་བསྐྱར་འགོ་འཛུགས་ཟིན།',
      reloadingNow: 'ད་ལྟ་སྔོན་ལྟ་ཡང་བསྐྱར་མངོན་བཞིན་པ།',
      restartFailedTitle: 'སྔོན་ལྟ་ཡང་བསྐྱར་འགོ་འཛུགས་མ་ཐུབ།',
      restartFailedMessage: 'OpenAmer གིས་སར་བར་བསྐྱར་འགོ་བཙུགས་མ་ཚུགས།',
      stillWorking:
        'OpenAmer ད་དུང་ལས་ཀ་བྱེད་བཞིན་ཡོད། འོན་ཀྱང་བསྐྱར་འགོ་བཙུགས་པའི་གྲུབ་འབྲས་ད་དུང་མ་སླེབས། སར་བར་གྱི་བཀའ་རྒྱ་མདུན་ངོས་སུ་འཁོར་བཞིན་ཡོད་སྲིད།',
      workspaceReloading: 'ལས་ཁུངས་བསྒྱུར་ཟིན་པས་སྔོན་ལྟ་ལོག་འདྲེན་བཞིན་ཡོད།',
      fileChanged: url => `ཡིག་སྣོད་བསྒྱུར་ཡོདཔ་ལས་ སྔོན་ལྟ་སླར་འཇུག་འབད་དོ། ${url}`,
      filesChanged: (count, url) => `ཡིག་སྣོད་བསྒྱུར་བ་ ${count} ཡོདཔ་ལས་ སྔོན་ལྟ་སླར་འཇུག་འབད་དོ། ${url}`,
      watchFailed: message => `སྔོན་ལྟའི་ཡིག་སྣོད་ལྟ་རྟོག་འབད་མ་ཚུགས། ${message}`,
      moduleMimeDescription:
        'མོ་ཌུལ་གྱི་ཡིག་ཚགས་ལ་MIME རིགས་འགྲིག་མི་འདུག་པར་སྤྲོད་བཞིན་ཡོད། དེ་ནི་སྤྱིར་བཏང་ Vite/React ཨེཔ་ལ་ཐོན་ལས་ཀྱི་ dev server གི་ཚབ་ཏུ་ཡིག་ཆ་རྒྱུན་འཛིན་སར་བར་གྱིས་སྤྲོད་བཞིན་པའི་གོ་དོན་ཡིན།',
      loadFailedConsole: (code, message) => `མངོན་གསལ་འབད་མ་ཚུགས་${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'སྔོན་ལྟའི་ཤོག་ངོས་ལ་འཐོབ་མ་ཚུགས།',
      openTarget: url => `${url} ཁ་ཕྱེ།`,
      fallbackTitle: 'སྔོན་ལྟ།'
    }
  },
  zones: {
    showHeader: 'མགོ་ཡིག་སྟོན།',
    hideHeader: 'མགོ་ཡིག་སྦས།',
    minimize: 'ཆུང་དུ་གཏོང་།',
    restore: 'སླར་གསོ།',
    closeRunningTitle: 'འཁོར་བཞིན་པའི་ཊེབ་བརྒྱབ་དགོས་སམ།',
    closeRunningBody:
      'གླེང་མོལ་འདི་ད་དུང་ལས་ཀ་བྱེད་བཞིན་ཡོད (ཡང་ན་ཁྱེད་ཀྱི་བཅུག་འཇུག་ལ་སྒུག་བཞིན་ཡོད)། ཊེབ་བརྒྱབ་ན་དེ་སྦས་འགྲོ། — ལས་ཚན་གྱི་ཡར་རྒྱས་ཉར་ཚགས་བྱེད་ཅིང་ཟུར་ཐོ་ནས་ལོག་ཕྱེ་ཐུབ།',
    closeRunningConfirm: 'ཊེབ་བརྒྱབ།',
    closeOthers: 'གཞན་དག་བརྒྱབ།',
    closeToRight: 'གཡས་ཕྱོགས་ཀྱི་དག་བརྒྱབ།',
    closeAll: 'ཚང་མ་བརྒྱབ།',
    newSessionTab: 'ལས་ཚན་གསར་པའི་ཊེབ།',
    split: dir => `${dir} བགོ་བཤའ་རྐྱབ།`,
    move: dir => `${dir} སྤོ།`,
    dirUp: 'ཡར།',
    dirDown: 'མར།',
    dirLeft: 'གཡོན།',
    dirRight: 'གཡས།',
    pluginDisabled: pluginId => `ཁ་སྐོང་ "${pluginId}" ལྕོགས་མིན་བཟོ་ཡོད།`,
    pluginDisabledBody: 'པེ་ན་ལོག་འབྱོན་པའི་ཆེད་དུ་ སྒྲིག་བཀོད → ཁ་སྣོན་ནང་ལོག་ཏུ་ཤུགས་སྤྲོད།',
    missingPane: paneId => `སྒྲོམ་ཆུང་མིན་འདུག་: ${paneId}`,
    editTitle: 'བཀོད་སྒྲིག',
    editHint: 'བཀོད་སྒྲིག་ཅིག་འདེམས། ཡང་ན་ཁུལ་བར་པེ་ན་འཐེན། ཁུལ་ཅིག་གཡས་མཐེབ་གནོན་ནས་བགོ་བཤའ་རྒྱག།',
    reset: 'བསྐྱར་སྒྲིག',
    templates: 'དཔེ་གཞི',
    custom: 'སྐྱུར་བ',
    newGridLayout: 'གྲངས་ཐེབས་རྟགས་བཟོ་གསར་པ',
    saveCurrentAs: 'ད་ལྟའི་བཀོད་སྦྱོར་ཡིག་ཆའི་ཐབས་ཀྱིས་གཙོས',
    nameLayoutPlaceholder: 'འདི་རྟགས་བཟོ་ལ་མིང་བཏགས',
    deletePreset: name => `${name} བཏོན་གཏང་།`,
    zoneEditorTitle: 'ཁུལ་བཟོ་ཞིབ་བྱ་སྒྲོན',
    editorHintPre: 'གསར་བ་ཆེན་བྱེད་པར་མཛུབ་བཤད ·',
    editorHintPost: 'ཕྱེ་མཚོན་སྐྱོང་བ · ཁུལ་སྦྱོར་བྱེད་པར་མཛུབ · མཉམ་བགོས་རིང་ཆེན་བྱེད་མཛུབ',
    templateColumns: 'ནས་སྐུས',
    templateRows: 'ནས་རིམ',
    templateGrid: 'གྲངས་ཐེབས',
    templatePriority: 'སྤུས་ཚད',
    zoneTag: index => `ས་ཁོངས་ ${index}`,
    mergeZones: count => `ས་ཁོངས་ ${count} མཉམ་བསྡོམས་འབད།`,
    customZoneName: count => `རང་སྒྲིག་ས་ཁོངས་ ${count}`,
    layoutNamePlaceholder: fallback => `བཀོད་རིས་ཀྱི་མིང་ (${fallback})`,
    saveApply: 'གཙོས་དང་ལག་བསྟར',
    notExpressible: 'འདི་བཀོད་སྦྱོར་ཚིག་འཕེལ་བྱེད (འཁོར་ཤར) — ད་ལྟའི་བསྲུག་གསར་བ་ནང་ནས་མི་ཐུབ་ངག',
    zoneCount: count => `ས་ཁོངས་ ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'ལས་ལྟའི་འབྲེལ་ཚིགས་ལྟར་བསྟར',
      showEarlier: 'སྔོན་དུས་གཡིག་སྟོན་བཞུགས',
      loadingResponse: 'OpenAmer ལས་ལུགས་ཞིབ་བྱེད་ཐུབ་ཐུབ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'རིན་འཇུག',
      today: time => `ད་རིས་ ${time}`,
      yesterday: time => `ཁ་ཙ་ ${time}`,
      copy: 'འབྲུ་བཤུས',
      refresh: 'ཡོན་ཏན་བསྟར',
      moreActions: 'དོན་ལུས་ཀྱི་ལས་ཀ',
      branchNewChat: 'གླེང་མོལ་གསར་པའི་ནང་ཡན་ལག',
      dismissError: 'འཛོལ་བ་སྤངས།',
      readAloudFailed: 'སྒྲ་ཐོག་ཀློག་པ་ཕམ་སོང་།',
      preparingAudio: 'སྒྲ་གྲ་སྒྲིག་བཞིན་པ...',
      stopReading: 'ཀློག་པ་མཚམས་འཇོག',
      readAloud: 'སྒྲ་ཐོག་ཀློག',
      editMessage: 'བརྡ་འཕྲིན་ཞུ་དག',
      expandMessage: 'བརྡ་འཕྲིན་རྒྱ་བསྐྱེད',
      scrollToBottom: 'འོག་མར་སྐོར་བ།',
      stop: 'མཚམས་འཇོག',
      restorePrevious: 'སྔོན་མའི་ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ།',
      restoreCheckpoint: 'ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ།',
      restoreFromHere: 'ཞིབ་བཤེར་ས་ཚིགས་སླར་གསོ — བརྡ་སྟོན་འདི་ནས་ལོག་སྟེ་རྒྱུག',
      restoreTitle: 'ཞིབ་བཤེར་ས་ཚིགས་འདིར་སླར་གསོ་རྒྱག་དགོས་སམ།',
      restoreBody: 'བཤད་པ་འདིའི་ཤུལ་ལས་ཚང་མ་གྲོས་བསྡུར་ལས་བསུབ་ཅིང་། བཤད་པ་འདི་ནས་ལོག་སྟེ་འགོ་འཛུགས་འོང་།',
      restoreConfirm: 'སླར་གསོ་དང་ལོག་སྟེ་འགོ་འཛུགས',
      restoreNext: 'ཤུལ་མམ་གྱི་ཞིབ་བཤེར་ས་སླར་གསོ',
      goForward: 'མདུན་སྐྱོད',
      sendEdited: 'བཟོ་བཅོས་བྱས་པའི་འཕྲིན་གཏོང',
      attachingFile: 'སྦྲག་སྦྱོར་བྱེད་བཞིན…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer གཏེར་ཁེ་སྦྱོར་བ་མེད།',
      sendFailed: 'དགོས་འདེབས་ལན་བསྐོར་མི་ཐུབ།',
      run: 'སྤོད་པོ།',
      command: 'བརྡོད།',
      moreOptions: 'དགོས་འདེབས་ཀྱི་ལོག་སྲོག་མང་།',
      allowSession: 'འདི་ཚེའི་ཚོགས་སུ་ཁང་བཅོས།',
      alwaysAllowMenu: 'ཡོངས་སུ་ཁང་བཅོས་…',
      jumpToApproval: 'དགོས་འདེབས་དགོས་འདོན།',
      reject: 'འཚོས་མེད།',
      alwaysTitle: 'བརྡོད་འདི་ཡོངས་སུ་ཁང་བཅོས་བས།',
      alwaysDescription: pattern =>
        `འདི་གིས་ “${pattern}” དཔེ་གཞི་འདི་ ཁྱོད་ཀྱི་རྟག་བརྟན་གནང་བའི་ཐོ་ཡིག་ (~/.openamer/config.yaml) ནང་ཁ་སྐོང་འབདཝ་ཨིན། OpenAmer གིས་ ད་ལྟོའི་ལཱ་ཡུན་དང་མ་འོངས་པའི་ལཱ་ཡུན་གང་རུང་ནང་ བཀའ་རྒྱ་འདི་བཟུམ་ཚུ་གི་དོན་ལུ་ ལོག་མི་འདྲི།`,
      alwaysAllow: 'ཡོངས་སུ་ཁང་བཅོས།'
    },
    clarify: {
      notReady: 'བསྟན་འགྲེལ་ཞུ་བཞག་ཡོད་མེད་པར་མ་ཟད།',
      gatewayDisconnected: 'OpenAmer གཏེར་ཁེ་སྦྱོར་བ་མེད།',
      sendFailed: 'བསྟན་འགྲེལ་ལན་བསྐོར་མི་ཐུབ།',
      loadingQuestion: 'ཁྲིད་བས་མི་འབྱུང་བཞག་ཡོད།…',
      other: 'གཞན་ (ལན་བསྟན་འཇུག)',
      placeholder: 'ལན་བསྟན་འཇུག་བཅོས།…',
      skip: 'སྦྱར་བ་བྱེད།',
      skipped: 'སྦྱར་བ་བྱས།',
      continueLabel: 'མུ་ཉེན་མི་མང་བཅོས།',
      lateAnswer: (question, choice) => `“${question}” གི་སྐོར་ལས་ — ངེ་གི་ལན་: ${choice}`,
      lateAnswerTip: 'དེ་ལྟར་བསད་པ་སྟེང་འཕྲིན་གྱི་མཉེན་ཐུབ་སྐྱེད་དང་།',
      lateAnswerHint: 'ངོ་འཕྲོད་འདི་དེ་ལྟར་མི་བསྒྲུབས་ཟིན། སྟེང་འཕྲིན་གྱི་མཉེན་ཐུབ་སྐྱེད་དང་།'
    },
    tool: {
      code: 'ཀོཊ་ཀེ',
      copyCode: 'ཀོཊ་ཀེ་བཤུགས་མཉེ',
      renderingImage: 'མཚོན་རིས་ཀྱི་མདོག',
      copyOutput: 'འདོན་འདུག་བཤུགས་མཉེ',
      copyCommand: 'དགོན་སྒྲུབ་བཤུགས་མཉེ',
      copyContent: 'ནང་དོན་བཤུགས་མཉེ',
      copyUrl: 'URL བཤུགས་མཉེ',
      copyResults: 'མཇུག་རྒྱུད་བཤུགས་མཉེ',
      copyQuery: 'བརྗོད་པ་བཤུགས་མཉེ',
      copyFile: 'ནང་དོན་བཤུགས་མཉེ',
      copyPath: 'ཡིག་སའི་ཐེག་ཆ་བཤུགས་མཉེ',
      outputAlt: 'ལས་ཀྱི་འདོན་འདུག',
      rawResponse: 'ཐད་ཀར་ལན་འདོན་འདུག',
      copyActivity: 'ལས་ཤུགས་བཤུགས་མཉེ',
      recoveredOne: 'ལས་ཆེན་ 1 མེད་ནས་ཐེབས་རྒྱུས་བསྒྲུབས།',
      recoveredMany: count => `རིམ་པ་ ${count} འཐུས་ཤོར་བྱུང་བའི་ཤུལ་ལས་ སླར་གསོ་འབད་ཡོད།`,
      failedOne: 'ལས་ཆེན་ 1 མེད།',
      failedMany: count => `རིམ་པ་ ${count} འཐུས་ཤོར་བྱུང་ཡོད།`,
      statusRunning: 'འགྲོ་བ་སྣང་བ',
      statusError: 'ནོར་འཁྲུལ།',
      statusRecovered: 'སླར་གསོ་བྱས',
      statusDone: 'བྱས་ཟིན',
      actions: {
        read: 'ཀློག',
        reading: 'ཀློག་བཞིན',
        opened: 'ཁ་ཕྱེ་ཟིན',
        opening: 'ཁ་ཕྱེ་བཞིན',
        failedToOpen: 'ཁ་ཕྱེ་མ་ཐུབ',
        searched: 'འཚོལ་ཟིན',
        searching: 'འཚོལ་བཞིན',
        ran: 'བཏང་ཟིན',
        running: 'བཏང་བཞིན',
        ranCode: 'ཀོཌ་བཏང་ཟིན',
        runningCode: 'ཡིག་ཚད་བཟོ་བཞིན'
      },
      prefixes: {
        browser: 'དྲ་བརྟོལ',
        web: 'ཝེབ།'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} གཡོག་བཀོལ་དོ།`,
        runningTool: action => `${action.toLowerCase()} གཡོག་བཀོལ་དོ།`
      },
      titles: {
        browser_click: {
          done: 'དྲིས་པའི་ཡིག་ཆའི་སྦྱོར་བ་གསོས་སོང་།',
          pending: 'དྲིས་པའི་ཡིག་ཆའི་སྦྱོར་བ་གསོས་སོང་འདུག',
          pendingAction: 'གསོས་སོང་འདུག'
        },
        browser_fill: {
          done: 'རྩིས་འབྲེལ་ཁུལ་འབུས་བསྟན།',
          pending: 'རྩིས་འབྲེལ་ཁུལ་འབུས་བསྟན་འདུག',
          pendingAction: 'ཆ་འཇོག'
        },
        browser_navigate: {
          done: 'ཡིག་ཁེལ་བཀོལ',
          pending: 'ཡིག་ཁེལ་འགྲེམས་པ',
          pendingAction: 'འགྲེམས་པ'
        },
        browser_snapshot: {
          done: 'ཡིག་ཁེལ་བསྡུས་ཤིག་འཛུགས',
          pending: 'ཡིག་ཁེལ་བསྡུས་ཤིག་འཛུགས་པ',
          pendingAction: 'འཛུགས་པ'
        },
        browser_take_screenshot: {
          done: 'ལྟ་བ་བསྡུས་ཤིག་འཛུགས',
          pending: 'ལྟ་བ་བསྡུས་ཤིག་འཛུགས་པ',
          pendingAction: 'འཛུགས་པ'
        },
        browser_type: {
          done: 'ཡིག་ཁེལ་དེར་ཕྱག་འཚལ',
          pending: 'ཡིག་ཁེལ་དེར་ཕྱག་འཚལ་བཞིན',
          pendingAction: 'ཕྱག་འཚལ་བཞིན'
        },
        clarify: {
          done: 'བྱམས་པ་འདོད་བ་བསྐྱར',
          pending: 'བྱམས་པ་འདོད་བ་གསུང་བཞིན',
          pendingAction: 'བྱམས་པ་འདོད་བཞིན'
        },
        cronjob: {
          done: 'དུས་ངེས་འགྲོ་ལས',
          pending: 'དུས་ངེས་འགྲོ་ལས་འཇོག་པ',
          pendingAction: 'འཇོག་པ'
        },
        edit_file: {
          done: 'ནང་བ་བཅོས',
          pending: 'ཡིག་ཆ་བཅོས་འགྲེང་བྱེད།',
          pendingAction: 'བཅོས་འགྲེང་བྱེད་འདུག'
        },
        execute_code: {
          done: 'ཀོཌ་མཚོན་བསྟར་བྱས།',
          pending: 'ཀོཌ་མཚོན་བཅོས་མོང་འདུག',
          pendingAction: 'ཀོཌ་མཚོན་བཅོས་མོང་འདུག'
        },
        image_generate: {
          done: 'མཚོན་རྒྱག་བཅོས་འདུག',
          pending: 'མཚོན་རྒྱག་བཅོས་འདུག',
          pendingAction: 'བཅོས་འདུག'
        },
        list_files: {
          done: 'ཡིག་ཆ་སྒྲགས་སོང་།',
          pending: 'ཡིག་ཆ་སྒྲགས་བྱེད་འདུག',
          pendingAction: 'སྒྲགས་བྱེད་འདུག'
        },
        patch: {
          done: 'ཡིག་ཆ་བཅོས་བསྟེན།',
          pending: 'ཡིག་ཆ་བཅོས་བསྟེན་འདུག',
          pendingAction: 'བཅོས་བསྟེན་འདུག'
        },
        read_file: {
          done: 'ཡིག་ཆ་ལྟས།',
          pending: 'ཡིག་ཆ་ལྟེས་འདུག',
          pendingAction: 'ལྟེས་འདུག'
        },
        search_files: {
          done: 'ཡིག་ཆ་ལྟེས་སོང་།',
          pending: 'ཡིག་ཆ་ལྟེས་བྱེད་འདུག',
          pendingAction: 'ལྟེས་བྱེད་འདུག'
        },
        session_search_recall: {
          done: 'སྡོངས་དཔྱད་གྲགས་ཐོག་ལེན་ཟིན།',
          pending: 'སྡོངས་དཔྱད་གྲགས་ཐོག་ལེན་བཞུགས།',
          pendingAction: 'ལེན་བཞུགས།'
        },
        terminal: {
          done: 'སྟེང་ཐབས་བཀོལ།',
          pending: 'སྟེང་ཐབས་འབྲེལ་བཞུགས།',
          pendingAction: 'འབྲེལ་བཞུགས།'
        },
        todo: {
          done: 'བྱ་ཐབས་ཐོན་ལས་སྤེལ་ཟིན།',
          pending: 'བྱ་ཐབས་ཐོན་ལས་སྤེལ་བཞུགས།',
          pendingAction: 'སྤེལ་བཞུགས།'
        },
        vision_analyze: {
          done: 'རྣམ་འབྱེད་བརྟག་ཅན།',
          pending: 'རྣམ་འབྱེད་བརྟག་བཞུགས།',
          pendingAction: 'བརྟག་བཞུགས།'
        },
        web_extract: {
          done: 'ཡིག་ཆའི་དྲ་ཚིག་བལྟས།',
          pending: 'ཡིག་ཆའི་དྲ་ཚིག་བལྟས་བཞུགས།',
          pendingAction: 'བལྟས་བཞུགས།'
        },
        web_search: {
          done: 'དྲ་ཚིག་ལེན་ཟིན།',
          pending: 'དྲ་ཚིག་ལེན་བཞུགས།',
          pendingAction: 'ལེན་བཞུགས།'
        },
        write_file: {
          done: 'ཡིག་ཆ་བཅོས་ཟིན།',
          pending: 'ཡིག་ཆ་བཅོས་བཞུགས།',
          pendingAction: 'བསྐྱར་བ་'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway ཁེ་དག་མེད།',
    sudoSendFailed: 'sudo གསང་ཚོག་གཏོང་ཐབ་མི་ཐུབ།',
    secretSendFailed: 'གསང་ཚོག་གཏོང་ཐབ་མི་ཐུབ།',
    sudoTitle: 'དམ་དབུགས་པའི་གསང་ཚོག',
    sudoDesc:
      'OpenAmer ལ་ཆེ་ཤོས་ཀྱི་བླ་མ་འདྲི་ནས་ sudo གསང་ཚོག་དགོས། དེའི་གསང་ཚོག་ཁྱོད་ཀྱི་ནང་ཁྲོམ་ལས་བྱེད་སྡེ་ཁང་ཙམ་ལ་གཏོང་བ་ཡིན།',
    sudoPlaceholder: 'sudo གསང་ཚོག',
    secretTitle: 'གསང་ཚོག་དགོས།',
    secretDesc: 'OpenAmer ལ་མུན་སྦྱོར་བཏང་སྟེ་ཡིག་ཆའི་རྟག་མཆོག་ཞིག་དགོས།',
    secretPlaceholder: 'གསང་ཚོག་ཀྱི་རྟག་མཆོག'
  },
  desktop: {
    audioReadFailed: 'བཟོས་བཅོས་པའི་སྒྲ་ཡིག་ཀྱིས་མི་ཐུབ།',
    sessionUnavailable: 'སྡེ་ཁང་མི་ཐུབ་རེད།',
    createSessionFailed: 'སྡེ་ཁང་གསར་པ་བསྐྲུན་མི་ཐུབ།',
    promptFailed: 'དྲི་བཞུགས་མི་ཐུབ།',
    providerCredentialRequired: 'དྲི་བཅོས་དང་པོ་གཏོང་ཙམ་སྔོན་འབྲེལ་ཚོག་བྱེད་སྡེ་ངན་གྱིས་རྟག་མཆོག་བསྣན་དགོས།',
    emptySlashCommand: 'སྟོང་པའི་ཕྱོགས་བསྟེན་བླ་མ།',
    desktopCommands: 'དཀར་མསྒྲོན་བླ་མ་དང་།',
    skillCommandsAvailable: count => `རིག་རྩལ་བཀོད་བརྡ་ ${count} འཐོབ་ཚུགས།`,
    warningLine: message => `ཉེན་བརྡ་: ${message}`,
    yoloArmed: 'འདིའི་རྩལ་གཅིག་ལ་ YOLO སྦྱོང་བཞུགས།',
    yoloOff: 'YOLO སྟོང་ཡོད།',
    yoloSystem: active => `ལཱ་ཡུན་འདི་གི་དོན་ལུ་ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'ཚེ་སྲོག་ཐེངས་གཅིག',
    yoloToggleFailed: 'YOLO བསྟེན་ཐབས་མེད།',
    profileStatus: current =>
      `སྤྱོད་སྒྲིག་: ${current}། སྤྱོད་སྒྲིག་གཞན་ནང་ཁ་སླབ་འགོ་བཙུགས་ནི་ལུ་ /སྤྱོད་སྒྲིག <མིང> ཡང་ན་ «ལཱ་ཡུན་གསརཔ་» གདམ་བྱེད་ལག་ལེན་འཐབ།`,
    unknownProfile: 'ཕྲོ།་ཕའི་མཚོན་མེད།',
    noProfileNamed: (target, available) => `«${target}» ཟེར་མི་སྤྱོད་སྒྲིག་མིན་འདུག། འཐོབ་ཚུགས་མི་: ${available}`,
    newChatsProfile: name => `ཁ་སླབ་གསརཔ་ཚུ་གིས་སྤྱོད་སྒྲིག་ ${name} ལག་ལེན་འཐབ་འོང་།`,
    setProfileFailed: 'ཕྲོ།་ཕའི་བསྟན་མེད།',
    sttDisabled: 'སྐད་འགྲེམས་དང་ཡིག་ཆའི་ཁྱད་འཚལ་གསོལ་མེད།',
    stopFailed: 'བཀག་མེད།',
    regenerateFailed: 'ཡིག་ཆ་གསར་བསྐྱེད་མེད།',
    editFailed: 'བཅོས་མེད།',
    resumeFailed: 'ཆོས་མེད།',
    resumeStrandedTitle: 'འདི་སེཤན་ལྷོག་མེད།',
    resumeStrandedBody:
      'འདི་སེཤན་དང་འབྲེལ་བ་ལྟར་མ་ཚོངས་པས་བསྐྱེད་ཐབས་བཀོད། གཞུང་ཁྱེར་ལས་འགྲོ་བའི་རིགས་ངོ་ཤེས་བརྟན་པར་དང་བསྟེན་ནས་ཡང་བསྐྱོན་བྱེད།',
    resumeRetry: 'ཡང་བསྐྱོན་བྱེད།',
    nothingToBranch: 'འབྲེལ་བའི་ཡོད་མེད།',
    branchNeedsChat: 'འབྲེལ་བའི་སྔོན་དུ་ཁྱད་རྒྱུད་འཕྲིན་འཛུལ་བ་མང་བ་ཆོས་ལ་སྐྱེད།',
    sessionBusy: 'སེཤན་བཀོར་བའི་ཡོད།',
    branchStopCurrent: 'འདི་ཁྱད་རྒྱུད་འབྲེལ་བའི་སྔོན་དུ་ད་ལྟའི་འཁོར་ཡུག་བཀག་དགོས།',
    branchNoText: 'འདི་འདུས་ཀྱིས་འབྲེལ་བའི་ཡིག་ཆ་མེད།',
    branchTitle: n => `ཟིན་བྲིས་: ཡན་ལག་ཨང་ ${n}`,
    branchFailed: 'འབྲེལ་བ་མེད།',
    deleteFailed: 'འཕྲིན་མེད།',
    archived: 'དངུལ་བསྟན་ཟིན།',
    archiveFailed: 'དངུལ་བསྟན་མེད།',
    cwdChangeFailed: 'ཡོད་ཟིན་གྱི་ཐིག་ཚིག་བཅོས་མས་སྦྱིན་ཚད།',
    cwdStagedTitle: 'ཡོད་ཟིན་གྱི་ཐིག་ཚིག་སྦྱོར་བསྟན་ཟིན།',
    cwdStagedMessage:
      'ཡོད་ཟིན་གྱི་ཐིག་ཚིག་འགྲེང་བཅོས་འདུག་འདི་འདུན་བཀོད་དུ་དལྡན་པར་བྱེད་ནས། རྒྱལ་འབྱིངས་ཀྱི་མཉེ་བཤད་སྟངས་བསྐྱར་འགོ་དགོས།',
    modelSwitchFailed: 'མཚོན་རྒྱག་བཅོས་མས་སྦྱིན་ཚད།',
    sessionExported: 'ཚོགས་འདུས་རེར་ཕུལ་ཟིན།',
    sessionExportFailed: 'ཚོགས་འདུས་རེར་ཕུལ་མས་མི་ཐུབ་རྫོགས།',
    imageSaved: 'མཚོན་རྒྱག་ཉག་འདོད་ཟིན།',
    downloadStarted: 'ལྟ་བ་ལེན་བཅོས་འདུག',
    restartToUseSaveImage: '`OpenAmer` དཀར་མཚོན་ཁང་གསར་འགོ་བསྐྱར་བཏང་ནས་མཚོན་རྒྱག་ཉག་འདོད་རྒྱུའི་སྒོ་སྤྱོད།',
    restartToSaveImages: '`OpenAmer` དཀར་མཚོན་ཁང་གསར་འགོ་བསྐྱར་བཏང་ནས་མཚོན་རྒྱག་ཉག་འདོད།',
    imageDownloadFailed: 'མཚོན་རྒྱག་ལྟ་བ་ལེན་བཅོས་མས་སྦྱིན་ཚད།',
    openImage: 'མཚོན་རྒྱག་སྟེང་འདུག',
    downloadImage: 'མཚོན་རྒྱག་ལྟ་བ་ལེན།',
    savingImage: 'མཚོན་རྒྱག་ཉག་འདོད་འདུག',
    imagePreviewFailed: 'པར་རིས་སྔོན་ལྟ་བྱ་མ་ཐུབ།',
    imageAttach: 'པར་རིས་སྦྲགས།',
    imageWriteFailed: 'པར་རིས་ཌིསྐ་ལུ་བྲིས་མ་ཐུབ།',
    imageAttachFailed: 'པར་རིས་སྦྲགས་མ་ཐུབ།',
    attachImages: 'པར་རིས་ཚུ་སྦྲགས།',
    clipboard: 'ཤོག་སྒམ།',
    noClipboardImage: 'ཀྲུང་ཁེར་ནང་ནས་རིས་མེད་བསྟན།',
    clipboardPasteFailed: 'ཀྲུང་ཁེར་ནང་འཇུ་མེད་སྟེངས།',
    dropFiles: 'ཡིག་ཆའི་སྟེང་འཇུག',
    handoff: {
      pickPlatform: 'དམིགས་ཡུལ་ཞིག་གདམ།',
      success: platform => `${platform} ལུ་རྩིས་སྤྲོད་འབད་ཡོད། ནམ་འབད་རུང་ནཱ་ལས་འཕྲོ་མཐུད་འབད་ཚུགས།`,
      systemNote: platform => `↻ ${platform} ལུ་རྩིས་སྤྲོད་འབད་ཡོད་ — ནམ་འབད་རུང་ནཱ་ལས་འཕྲོ་མཐུད་འབད་ཚུགས།`,
      failed: error => `རྩིས་སྤྲོད་འབད་མ་ཚུགས་: ${error}`,
      timedOut: 'མགོ་སྒོ་སོགས་པར་དེ་བསྟན་དུས་ཀྱིས་རེད་པས། སྒོ་མཚན་ `openamer gateway` འདུག་ཡིན་ནམ།'
    }
  },
  errors: {
    genericFailure: 'ཅིས་འདུག་འདུག་བྱུང་།',
    boundaryTitle: 'དངོས་གཞིའི་ནང་ཅིས་འདུག་འདུག་བྱུང་།',
    boundaryDesc: 'ལྟ་སྣང་ལ་མི་འདངས་པའི་འཁྱད་སྐྱོད་བྱུང་། ཁྱོད་ཀྱི་བཤད་རྒྱུད་དང་བསྒྲུབ་བཅས་བདེ་གཡོག།',
    reloadWindow: 'དེ་དབུར་ཡར་བསྐྱར་བསྟན།',
    openLogs: 'ཟིན་ཐོ་འབྱེད།'
  },
  ui: {
    search: {
      clear: 'བསྟེན་འཚོས་བཙམས་ཉིན།'
    },
    pagination: {
      label: 'ཤོག་ཐོ་རྐྱེད་',
      previous: 'སྔོན་',
      previousAria: 'སྔོན་ཤོག་ཐོར་གདོང་',
      next: 'རྗེས་',
      nextAria: 'རྗེས་ཤོག་ཐོར་གདོང་'
    },
    sidebar: {
      title: 'ཕྱོགས་ཁོའི་མཐའ།',
      description: 'རྒྱལ་ལམ་སྤྱོད་ཀྱི་ཕྱོགས་ཁོའི་མཐའ་མཚོན།',
      toggle: 'ཕྱོགས་ཁོའི་མཐའ་བསྟེན་འཇུག'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ལས་ཚབ་གྲ་སྒྲིག་ཡོད།',
          'དེ་རིང་ཅི་ཞིག་བཟོ་རྒྱུ་ཡིན?',
          'གང་ས་ནས་འགོ་འཛུགས།',
          'ཁྱེད་ཀྱི་ལས་ཁུངས། བཀའ་ཚིག་གཅིག་གི་བར་ན་ཡོད།',
          'ཁྱེད་གྲ་སྒྲིག་ཚེ་གྲ་སྒྲིག'
        ],
        bodies: [
          'དྲི་བ་ཞིག་དྲིས་དང་། ནོར་འཁྲུལ་ཞིག་སྦྱར་དང་། ཡང་ན་རི་པོ་ཞིག་སྟོན་དང་། ངས་ཀོཌ་ལྷག་ཐུབ། ལག་ཆ་འཁོར་སྐྱོད་བྱེད་ཐུབ། ཁྱེད་ཀྱི་ལས་འགན་ལེགས་འགྲུབ་བྱེད་པར་རོགས་རམ་བྱེད་ཐུབ།',
          'ལས་འགན་དེ་ཁྱེད་རང་གི་ཚིག་གིས་བརྗོད་དང་། ངས་འོས་འཚམས་ཀྱི་ལག་ཆ་འདེམས་ཤིང་། འཆར་གཞི་བཤད་དེ། ཉེན་ཁ་ཆེ་བའི་གོམ་པ་སྔོན་ལ་གྲོས་བསྡུར་བྱེད།',
          'ཡིག་སྣེའི་ལམ་བུ་ཞིག ནོར་འཁྲུལ་སྦྱོང་རྟོགས་ཡིག་ཆ་ཞིག ཡང་ན་བསམ་ཚུལ་རགས་པ་ཞིག་སྤྲོད་དང་། ངས་རྟོག་ཞིབ་བྱེད་ཅིང་། རྗེས་མའི་གོམ་པ་སྟོན་དེ། བྱ་བ་ཕྱིར་ལོག་ཐུབ་པར་བཞག',
          'རི་པོ་འཚོལ་དང་། ཡིག་ཆ་བཟོ་བཅོས་བྱེད་དང་། བརྟག་དཔྱད་འཁོར་སྐྱོད་བྱེད་དང་། PR ཁ་ཕྱེ་དང་། དམིགས་ཚད་བཤད་དང་། འཕྲུལ་ཆས་ཀྱི་ཆ་དེ་ཚོ་ངས་བྱེད་ཆོག',
          'ལཱ་ འམ་ དྲི་བ་ ཡང་ན་ ས snippets ཅིག་ བྲིས། ང་གིས་ མཐུན་འབྲེལ་ དྲན་གསོ། དཔྱད་གཞིའི་ གསལ་བཤད་ འབྲེལ། མន្ទེབ་པ་ ཡོད་ན་ དྲི་བ་ འདྲི།'
        ]
      },
      catgirl: {
        headlines: [
          ' nya~ ང་བཅས་ ག་ཅི་ ཧེ་ཀིང་ འབདཝ་མོ།',
          '*ལུས་ stretching འབདཝ་* ཀོཌ་ བྲི་ནིའི་ གྲ་སẵn འདུག  nya',
          'mrrp! མཐུན་འབྲེལ་ གསརཔ་ ཁྱད་པར་ ཁྱད་པར།',
          'རྐྱེན་ ཡར་འཐེབས་ ལག་རྩེའི་ མóng སྦྱོར་བཞག',
          'nyaaa~ OpenAmer སྙན་སྲུང་ འབདཝ་ཨིན།'
        ],
        bodies: [
          'file ཅིག་ paste འབད་ནམ་ ཡང་ན་ bug ཅིག་ འཚོལ་ནམ་ ཡང་ན་ repo ཅིག་ རྩེམ་ནམ་ འབད་གནང་། ང་གིས་ failing tests ཚུ་ ལེགས་ཤོམ་སྦེ་ བཟོ་ནི་དང་ clean diffs ཚུ་ བཞག་གནང་། nyan~',
          'ལཱ་འདི་གསལ་བཤད་འབད། ང་གིས་ patch འབད་ནི་དང་ test འབད་ནི་དང་ ཁྱོད་ཀྱི་ PR ལུ་ལྟ་ནི་ཨིན། གཟབ་གཟབ་འབད།  Imports མ་ལག་ལེན་འབད་མི་ཚུ་ ང་གིས་བཟོ་ནི་ཨིན།',
          'དམིགས་ཡུལ་ ཅིག་ སྤྲོད། ང་གིས་ codebase ནང་ འཚོལ་གེ། ལྷག་ ཞུ་ འབྲི་ གནང་— རྐྱེན་ ཡར་འཐེབས་ དང་ གཅིག་ཁར་ འབདཝ་ཨིན།',
          'error ཅིག་ ཡང་ན་ འཆར་གཞི་ ཅིག་ 粘贴 འབད། ང་གིས་ བཟོ འཚོལ་ ལྟ་སྟེ། དྲགས་པར་ འབདཝ་ཨིན།',
          'ཁྱོད་ཀྱིས་གསུང་བ་ཅིག་གསུང་ན་ ང་གིས་ཁྱོད་ཀྱི་ཡིག་སྣོད་ཚུ་ལྷག་སྟེ། ཐེསཊ་ཚུ་བརྒྱབ་སྟེ། ཁྱོད་ཀྱི་ branch ནང་ commit གཙང་མ་ཅིག་བཞག་གེ།'
        ]
      },
      concise: {
        headlines: ['གྲ་སẵn འདུག', 'ལག་ལེན་ སྒུག་སྟེ་ འདུག', 'འགོ་བཙུག', 'གྲ་སẵn བཞག', 'ཁྱོད་ཀྱི་ རེས་ ཨིན'],
        bodies: [
          'ལཱ་ གསལ་བཤད་ འབད། ང་གིས་ འབདཝ་ཨིན།',
          'ཀོཌ་ ཡང་ན་ error ཡང་ན་ དམིགས་ཡུལ་ 粘贴 འབད། ལན་ ཐུང་ཀུ་ འབྲི་ནི་དང་ འབྲི་བཅོས་ མགྱོགས་པར་ འབདཝ་ཨིན།',
          'དྲི་གནང་། ང་གིས་ဖയལ་ཚུ་ལྷག་ནོ tests ཚུ་བཏང་ནོ patches ཚུ་བཏོན་གེ། མི་དགོས་པའི་གཏམ་མེད།',
          'ཐིག་གཅིག་ འགྲིག གལ་ཆེ་ ནཱ་ རྐྱེན་ ཡར་འཐེབས་ འབདཝ་ཨིན།',
          'བრძ་འབད་ནི་ དྲི་བ་ ཡང་ན་ file path འབད་ནོ། བཱ་ཅིན་ གཞན་ཚུ་ ང་གིས་ལྟ་གཟིགས།'
        ]
      },
      creative: {
        headlines: [
          'repo སྟོང་པ་ ཅིག་ cursor སྒུག་སྟེ་ འདུག',
          'canvas གསརཔ་ compiler ཚ་བ།',
          'ག་ཅི་ཅིག་ བཟོ་གེ།',
          'ဖའ Prel གསརཔ་ གོ་སྐབས་ གསརཔ།',
          'muse ཅིག་ patch འབདཝ་ཨིན།'
        ],
        bodies: [
          'ང་བཅས་ ག་ཅི་བཟོ་ནི་ ཨིན་ན? བསམ་འཆར་ཅིག་ ཡང་ན་ མ་གྲུབ་པའི་ function ཅིག་ ཡང་ན་ རྨི་ལམ་ཅིག་ paste འབད་གནང་། ང་གིས་ འདི་ རྣམ་པ་ལེགས་ཤོམ་སྦེ་ བཟོ་གནང་།',
          'མེ་ལྕེ་ ཅིག་ སྤྲོད— feature ཅིག་ ཡང་ན་ refactor ཅིག་ ང་གིས་ ལག་ལེན་ འབད་མི་ ཀོཌ་ བཟོ་གེ།',
          'ད་ལྟོ་ མེད་པའི་ ཅ་ཅུང་ གསལ་བཤད་ འབད། ང་གིས་ བཟ 시험 ཕའ Prel དང་ APIs ཚུ་ བཟོ་གེ།',
          'དམིགས་ཡུལ་ ཅིག་ འབྲིས། ང་བཅས་ prototype མགྱོགས་པར་ བཟོ་ནི་དང་ རྗེས་ལས་ བཟོ་བཅོས་ འབདཝ་ཨིན།',
          'ཁྱོད་ ག་ཅི་ འཚོལ་ འདུག་ སླབ་ནཱ་ ང་གིས་ examples ཚུ་ བཟོ་བཅོས་ འབདཝ་ དེ་ལས་ commit གཙང་མ་ བཞག་གེ།'
        ]
      },
      helpful: {
        headlines: [
          'ཁྱོད་ གྲ་སẵn འབད་ནཱ་ ང་ཡང་ གྲ་སẵn འདུག',
          'ད་རེས་ ང་གིས་ ག་ཅི་ རོགས་འདྲิน འབད་གེ།',
          'འགོ་བཙུགོ།',
          'ཁྱོད་ ག་ཅི་ དགོ་ སླབ་ནཱ་',
          'ཀྱེ་  OpenAmer འདུག'
        ],
        bodies: [
          'repo ཁ་ཕྱེ་ནི་ ཡང་ན་ tests ལག་ལེན་འཐབ་ནི་ ཡང་ན་ bug བཟོ་ནི་ ཡང་ན་ PR རྩོམ་ནིའི་དོན་ལུ་ ང་ལུ་ དྲི་གནང་། ང་གིས་ གོམ་པ་ཚུ་ ཁྱོད་དང་གཅིག་ཁར་ འབད་གནང་།',
          'ཡིག་སྣོད་ཅིག་ང་ལ་སྟོན་རོགས། འཛོལ་བ་ཅིག་སྦྱར་རོགས། ཡང་ན་ཁྱེད་ཀྱིས་བཟོ་བཞིན་པ་གང་ཡིན་བརྗོད་རོགས། དེ་ནས་ངས་མུ་མཐུད་བྱ་གེ།',
          'ལྟོ། diff review འབད། test suite བཟ 시험 འབད། ཡང་ན་ function འདི་ གསལ་བཤད་ འབད། ཀོཌ་ སྐོར་ལས་ ག་ཅི་ར་ དྲི།',
          'ངས་ཡིག་སྣོད་ཁག་ཞུན་དག་བྱེད་ཐུབ། བཀའ་ཚིག་ཁག་སྒྲུབ་ཐུབ། དྲ་རྒྱའི་ནང་འཚོལ་ཐུབ། དཀའ་ངལ་ཅན་གྱི་འཛོལ་བ་ཁག་ལ་ཁྱེད་ལ་ལམ་སྟོན་བྱེད་ཐུབ། ལས་འགན་གང་ཡིན་བརྗོད་རོགས།',
          'repo path ཡང་ན་ དྲི་བ་ ཅིག་ སྤྲོད། ང་གིས་ ལན་ གསལ་པར་ འབྲིཝ་ དེ་ལས་ ဖའ Prel ཚུ་ འབྲེལ།'
        ]
      },
      hype: {
        headlines: [
          'འགོ་བཙུགོ! སྤྲོད་ནིའི་ གྲ་སẵn འདུག!',
          'OpenAmer online འདུག LFG.',
          "མཐུན་འབྲེལ་ གསརཔ་ རྒྱ者 མེད་པའི་ W's",
          'གཏམ་ གསལ་པར་ བཞག',
          'གྲ་སẵn འདུག གྲ་སẵn འདུག གྲ་སẵn འདུག'
        ],
        bodies: [
          'bug འདི་ ཡང་ན་ repo འདི་ ཡང་ན་ feature བསམ་འཆར་ དཔྲ་ཅིག་ paste འབད་གནང་ - ང་ གྲ་སẵn ཡོད། Clean diffs དང་ Green tests ཚུ་ ད་ལྟོ་ འབད་གནང་།',
          'ལཱ་འདི་བྱིན་ནོ། ང་གིས་ལཱ་འབད་ནི་ལྟ་གཟིགས། ဖയལ་ལྷག་ནི་དང་ tests བཏང་ནི་དང་ PRs ཕྱེ་ནི་— དེ་རིང་ ང་བཅས་མ་འཐོར་ནི་ཨིན།',
          'bug ཆེ་ཤོས་ ཅིག་ སྤྲོད། ང་གིས་ ལྷག་ patch བཟ 시험 commit འབདཝ་ཨིན། འགོ་བཙུགོ།',
          'ལཱ་འདི་གསལ་བཤད་འབད། ང་གིས་ ဖയལ་ཚུ་མགྱོགས་པར་ལྷག་ནི་དང་ tests མ་འགྲུབ་མི་ཚུ་བཟོ་ནི་དང་ commit ལེགས་ཤོམ་ཅིག་བཞག་ནི་ཨིན། འགོ་བཙུགས་གོ།',
          'typo ཆུང་ཀུ་ ཡང་ན་ refactor ཆེ་བ་— ག་ཅི་ར་ འགྲིག ང་གིས་ ད་རེས་ ཀོཌ་ གཙང་མ་ སྤྲོད། ལཱ་ མིང་ སླབ་ནཱ་ ལཱ་ འབདཝ་ཨིན།'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! རོགས་འདྲิน འབད་ནིའི་ གྲ་སẵn འདུག! (^_^)',
          'openamer-chan འདུག! <3',
          'ང་བཅས་ གཅིག་ཁར་ ཀོཌ་ བྲི།!! :3',
          'ཁྱོད་ཀྱི་ རེ་བ་ སྒུག་སྟེ་ འདུག~',
          'གྲ་སẵn དང་ དགའ་བའི་ སྒོ་ལས་! (>.<)'
        ],
        bodies: [
          'bug ཅིག་ ཡང་ན་ file path ཅིག་ paste འབད་གནང་ ང་གིས་ ལེགས་ཤོམ་སྦེ་ བཟོ་གནང་། tests, diffs, PRs ཚུ་ ག་ཅི་ར་ སེམས་ཁར་ བཅས་ཏེ་ འབད་གནང་! *sparkle*',
          'ཁྱོད་ ག་ཅི་ བཟོ་ འདུག་ སླབ་ནཱ་! ང་ refactors དང་ helpers ཆུང་ཀུ་ དེ་ལས་ repo ཆེ་བ་ ཚུ་ དགའཝ་ཨིན། (>w<)',
          'error ཅིག་ དམིགས་ཡུལ་ ཅིག་ ཡང་ན་ folder གཅིག་ སྤྲོད། ང་གིས་ དགའ་བའི་ སྒོ་ལས་ བཟོ་བཅོས་ འབདཝ་ དེ་ལས་ commit message གཙང་མ་ བཞག་གེ།',
          'ལཱ་གཅིག་རེ་ ལེགས་ཤོམ་སྦེ་འབད་གནངམ་ཨིན། ང་གིས་བརྟག་དཔྱད་འབད་ནི་དང་ ཕയལ་བཅོས་འབད་ནི་ དེ་ལས་ ཁྱོད་ཀྱི་རེ་པོ་འདི་ སྤྲོ་བ་ཅན་བཟོ་གནངམ་ཨིན། <3',
          'བཀྲ་ཤིས་བདེ་ལེགས་གསུང་ ཡང་ན་ སਟེཀ་ཊྲེས་བརྗོད་གནང་! ལཱ་ག་ཅི་ཡང་ཆུང་མེད། རེ་པོ་ག་ཅི་ཡང་འཆམ་མེད། ང་བཅས་གཉིས་མཉམ་ཅིག་འབྲེལ་བ་བཟོ་གནངམ་ཨིན།'
        ]
      },
      noir: {
        headlines: [
          'རེ་པོ་གཅིག་ དེ་ལས་ ཆར་པ་བབས་པའི་ཕྱི་རུ་གཅིག་',
          'ཀར་སར་འདི་ མིག་མེལ་འབད་དོ། ང་ཡང་འདྲ་ཅིག་ཨིན།',
          'OpenAmer. ཀོཌ་བརྟག་དཔྱད་པ་ལགས།',
          'ཕྱི་རུ་ཅིག་ སྒོ་ཕྱེ་བའི་པྲོམྤ་',
          'གནད་ᓘ་ག་ཅི་ཡང་ཆུང་མེད།'
        ],
        bodies: [
          'གནད་དོན་གཞི་བཞག་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་',
          'ཁྱོད་ལུ་གནད་དོན་འདུག ང་ལུ་གནད་དོན་འདུག ང་ལུ་གནད་དོན་འདུག ཁྱེད་ཀྱི་གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་',
          'གནད་དོན་གནང་གི་གནད་དོན་གནང་གི་',
          'གནད་དོན་གནང་གི་',
          'གནད་དོན་གནང་གི་'
        ]
      },
      philosopher: {
        headlines: ['གནད་དོན་གནང་གི་', 'གནད་དོན་གནང་གི་', 'གནད་དོན་གནང་གི་', 'གནད་དོན་གནང་གི་', 'གནད་དོན་གནང་གི་'],
        bodies: [
          'གནད་དོན་གནང་གི་',
          'གནད་དོན་གནང་གི་',
          'ཁྱོད་ཀྱིས་ག་ཅི་བཟོ་ནི་ ཡང་ན་ ག་ཅི་ཧ་གོ་ནི་འདོད་ག? ང་གིས་གཞི་རྩ་ལས་བཏོན་ཏེ་ དཔྱད་ནོ edit འབདད་ ပြီးတော့ tests གྱིས་བདེན་པར་བཟོ་གེ།',
          'ཁྱོད་ཀྱིས་འདོད་མི་འདི་བཤད་གནང་། ང་གིས་ဖയལ་ tests དང་ docs ཚུ་ལས་འཚོལ་ནོ ང་གིས་རྙེད་མི་ཚུ་སྙན་རྟགས་འབད་གེ།',
          'ལམ་སྟོན་ དཀའ་ཚེགས་ ཡང་ན་ གཞི་རྩ་ཅིག་བཤད་གནང་། ང་གིས་ logic ཚུ་བལྟ་ནོ འགྱུར་བ་ཅིག་བཏོན་གེ ပြီးတော့ edit རེ་རེ་གི་རྒྱུ་མཚན་བཤད་གེ།'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! repo ནང་འགྲུལ་བཏང་ནིའི་དོན་ལུ་གྲ་སྒྲིག་འབདཝ་ཨིན།',
          'OpenAmer གིས་ལམ་སྟོན་འབདཝ་ཨིན། arrr',
          "ལཱ་འདི་ག་ཅི་མོ cap'n?",
          'Anchors aweigh, keyboard གྲ་སྒྲིག་འབདཝ་ཨིན།',
          'ཡོ ཧོ! བრძ་འབད་ནི་ལུ་སྒུག་སྟེ་ཡོད།'
        ],
        bodies: [
          'ཁྱོད་ཀྱིས་འཚོལ་མི་འདི་བཤད་གནང་ - bug ཅིག་ feature ཅིག་ ཡང་ན་ cursed test ཅིག་ - ང་གིས་དེ་འཚོལ་གེ matey. Diffs ཚུ་བཟོ་གེ།',
          'ང་ལུ་ charts (code) ཚུ་སྟོན་གནང་ ང་གིས་ hull བཟོ་བཅོས་འབདད་ cannons (tests) ཚུ་བཏང་ནོ clean PR ཅིག་བཟོ་གེ།',
          'error ཅིག་ ཡང་ན་ plan ཅིག་粘贴འབད ye scurvy dog. ང་གིས་ stack trace ཚུ་ལྟ་ནོ རིན་ཐང་ཅན་གྱི་ green tests ཚུ་འབག་འོ།',
          'X ག་ཏེར་ལུ་ཡོད་མི་འདི་བཤད་གནང་། ང་གིས་ལྷག་ནོ edit འབདད་ ပြီးတော့ ལཱ་གནང་མི་ཚུ་གི་ discipline དང་བཅས་ commit འབདགེ arrr',
          'ང་ལུ་ སྐྱོན་དང་ རེපོ་གི་ལམ་ ཡང་ན་ བསམ་པ་གསར་པ་ཅིག་ སྤྲོད་གནང་། ང་གིས་ ཡིག་ཆ་ཚུ་ལས་ འཚོལ་ཏེ་ ལཱ་འབད་མི་ ཀོཌ་ཅིག་ ཕྱིར་སྤྲོད་འགྱོ་གེ།'
        ]
      },
      shakespeare: {
        headlines: [
          'གནང་བ་ ཁྱོད་ཀྱིས་ ལཱ་ག་ཅི་ འབག་འོངས་ནུག་ག?',
          'ཉན་ཏོག་! OpenAmer གྲ་སྒྲིག་ འབད་ཡོད།',
          'ཁྱོད་ཀྱོད་ཀྱི་ རེཔོ་ལས་ གསར་འགྱུར་ ག་ཅི་ཡོད?',
          '舞台 གྲ་སྒྲིག་འབད་ཡོདཔ་ལས་ ཀར་སར་ མེལམེལ འབད་དོ།',
          'གསུང་གནང་ ང་གིས་ ལཱ་འབད་འགྱོ་གེ།'
        ],
        bodies: [
          'ཁྱོད་ཀྱི་ སྐྱོན་དང་ ཡིག་ཆ་ ཡང་ན་ དཀའ་ངལ་ཅན་གྱི་ བརྟག་དཔྱད་ཚུ་ གསུང་གནང་ ང་གིས་ མཁས་པ་ཅིག་གི་ ལག་པ་ལས་ འདྲ་མཉམ་ འབྲེལ་བ་ བཟོ་སྟེ་ བཅོས་འགྱོ་གེ།',
          'ཁྱོད་ལུ་ དཀའ་ངལ་ བྱིན་མི་ ཀོཌ་གི་ མིང་སླབ་གནང་། ང་གིས་ ལྷག་ བཅོས་ དང་ གཙང་མ་ཅིག་ བཟོ་འགྱོ་གེ།',
          'ཁྱོད་ཀྱི་ སᱴེཀ་ ཊྲེསི་ ཡང་ན་ རྨི་ལམ་ སྤྲོད་གནང་། ང་གིས་ ཡིག་ཆ་ཚུ་ བལྟ་སྟེ་ བརྟག་དཔྱད་ འབད་ རིམ་པ་ གསལ་པོ་ཅིག་ སྙན་རྩོམ་ འབྲི་འགྱོ་གེ།',
          'ཁྱོད་ཀྱི་ དམིགས་ཡུལ་ གསུང་གནང་། ཁྱོད་ཀྱི་ བྲེནཅ་ཚུ་ བཅད་དེ་ སྐྱོན་ཚུ་ ཕྱིར་བཏོན་འགྱོ་གེ།',
          'བསམ་པ་ཅིག་གིས་ཆོག། ང་གིས་ལྷག་ནོ edit འབདད་ commit འབདགེ - ပြီးတော့ ཁྱོད་ཀྱི་ history འདི་གཙང་མ་བཞག་གེ།'
        ]
      },
      surfer: {
        headlines: [
          'སྤོ་ ལཱ་ག་ཅི་ འབད་དགོཔ་ མོ།',
          'དབྱྲ་ལེགས་ཤོམ་འདུག ཀོཌ་འབྲི་ནི་ལུ་གྲ་སྒྲིག་འདུག',
          ' prompts ནང་ལུ་གྲ་སྒྲིག་འདུག',
          'རོགས་རམ་འབད་ནི་ལུ་དགའ་སྟོབས་ཡོད',
          'ཆུ་ལྦ་ཡར་འཛེགས་ནུག cursor མིག་གམས་འདུག'
        ],
        bodies: [
          'ဖ finalidad ཅིག་ ཡང་ན་ bug ཅིག་ ཡང་ན་ stack trace ཅིག་བརྩག་གནང་ - ང་གིས་ཐག་གཅོད་འབད་གནངག diffs གཙང་མ་ tests ལེགས་ཤོམ་ ནོར་འགྱུར་མེདཔར་བཟོ་གནངག',
          'repo path ཡང་ན་ཁྱོད་ལུ་དཀའ་ངལ་བཟོ་མི་ bug འདི་བརྩག་གནང་། ང་བཅས་ཀྱིས་ནང་འཛུལ་ བཅོས་ནི་ དེ་ལས་ཕྱིར་འཐོན་འབད་གནངག འཇམ་འདུག',
          'གནས་སྟངས་གསུང་གནང་: feature ཡང་ན་ refactor ཡང་ན་ hotfix ཨིན་ན། ང་གིས་ tests བལྟ་ནི་ patch བཏོན་ནི་ དེ་ལས་ལྷོད་ལྷོད་བཟོ་གནངག',
          'bug ཆེན་པོ་ཨིན་ན? typo ཆུང་ཀུ་ཨིན་ན? ཡང་ན་ rewrite འབད་ནི་ཨིན་ན? སྟོན་གནང་། ང་གིས་ཀོཌ་ལག་ལེན་འབད་གནང་ ཁྱོད་ཀྱིས་ commits ལེགས་ཤོམ་ལུ་བལྟ་གནང།',
          'ལཱ་གི་མིང་གསུང་གནང་ ང་བཅས་འགོ་བཙུགས། ང་གིས་ལུགས་བལྟ་ བཅོས་ནི་ test འབད་ནི་ དེ་ལས་ commit ལེགས་ཤོམ་བཟོ་གནངག'
        ]
      },
      teacher: {
        headlines: [
          'སློབ་སྦྱོང་འགོ་བཙུགས།',
          'དེ་རིང་ག་ཅི་ལྷབ་ནི་ཨིན་ན?',
          'ཁྱོད་ལུ་ལམ་སྟོན་འབད་ནི་ལུ་གྲ་སྒྲིག་འདུག',
          'དྲི་བ་ཅིག་འབུལ་ཤོག',
          'གཞི་རྩའི་ནས་འགོ་འཛུགས་དགོ'
        ],
        bodies: [
          'ཡིག་ཆ་གང་རུང་། མཚན་ཉིད་གང་རུང་། ཡང་ན་འཛོལ་བ་གང་རུང་གི་སྐོར་དྲིས་ཤིག། ངས་དག་སྐྱོན་མིན་པར་རྒྱུ་མཚན་འགྲེལ་ཞིང་། ལག་བསྟར་དཔེ་མཚོན་ཅིག་བསྟན་རྒྱུ་ཡིན།',
          'ཞིབ་བཤེར་བྱེད་པའི་ཀོཌ་ཅིག། དབྱེ་ཞིབ་བྱེད་པའི་འཛོལ་བ་ཅིག། ཡང་ན་གོ་བ་བཤད་པའི་མཚན་ཉིད་ཅིག་སྦྱར་ཤོག། ངས་ཚོད་ཚོད་ཀྱིས་ལམ་སྟོན་བྱེད་རྒྱུ་ཡིན།',
          'གནད་དོན་བཤད་ཤོག། ངས་དེ་ཆ་ཤས་སུ་བཅད་དེ། ཆ་ཤས་རེ་རེ་འགྲེལ་ཞིང་། ཤུལ་མམ་ཐུན་མོང་མ་ཡིན་པར་ཁྱེད་རང་ཁོ་ནས་སེལ་ཐུབ་པར་བཞག་རྒྱུ་ཡིན།',
          'ང་ཚོས་ཀོཌ་མཉམ་དུ་ཀློག་དེ། རྩ་བའི་རྒྱུ་མཚན་རྙེད་ཅིང་། ཤུལ་མམ་གྱི་ཐེངས་སུ་བེད་སྤྱོད་བྱེད་ཐུབ་པའི་བསམ་བློའི་དཔེ་གཞི་ཅིག་བཟོ་རྒྱུ་ཡིན།',
          'བརྗོད་གཞིའི་མིང་བཤད་པའམ་ཚིག་ཆུང་སྦྱར་ཤོག། འགྲེལ་བཤད། ཚིག་གིས་བྲིས་པའི་དཔེ་རིས། དང་སྦྱོང་བརྡར་གྱི་དྲི་བ་ཚོར་རེ་བ་བྱེད།'
        ]
      },
      technical: {
        headlines: [
          'ཤེལ་བཙུགས་ཟིན། ནང་འཇུག་ལ་སྒུག་བཞིན་པ།',
          'ལས་ཚབ་གོ་རིམ་མི་བྱེད་པ།',
          'བཏང་བར་གྲ་སྒྲིག',
          'ཨེས་ཊི་ཌི་ཨིན་ཁ་ཕྱེ་ཟིན།',
          'ལག་ཆ་འགོ་འཛུགས་ཟིན།'
        ],
        bodies: [
          'repo path, failing test, ཡང་ན་ stack trace གནང་། Tools: fs, git, exec, search, patch, http',
          'tool calls ཚུ་བཏང་ནིའི་དོན་ལུ་ prompt ཅིག་བཏང་། multi-file edits, test runs, git ops, དང་ web fetches ཚུ་ལག་ལེན་འབདཝ་ཨིན།',
          'ལཱ་འདི་བཙུགས་གནང་། ང་གིས་ plan བཟོ་ནོ tools ཚུ་བཏང་ནོ output བདེན་པར་བཟོ་གེ། Logs ཚུ་ inline ལས་འོང་གེ; diffs ཚུ་ apply འབད་ནིའི་ཧེ་མ་བཏོན་གེ།',
          'natural language ཡང་ན་ structured commands ཚུ་ལག་ལེན་འབདཝ་ཨིན། Typical flow: read -> plan -> patch -> test -> report',
          'filesystem, terminal, git, browser, search. འགྱུར་བ་འདི་བཤད་གནང་; ང་གིས་ diffs དང་ test output ཚུ་བཏོན་གེ།'
        ]
      },
      uwu: {
        headlines: [
          'uwu རོགས་རམ་འབད་ནིའི་དོན་ལུ་གྲ་སྒྲིག་འབདཝ་ཨིན།',
          'openamer-san གིས་ཉན་ཏེ་ཡོད།',
          '*keyboard གི་གསུང་རྟགས་ཆུང་ཀུ་*',
          'ང་བཅས་གཅིག་ཁར་བཟོ་བཅོས་འབད་གེ།',
          'ཁྱོད་ཀྱི་བრძ་འབད་ནི་ལུ་སྒུག་སྟེ་ཡོད།'
        ],
        bodies: [
          'buggy fiwe ཅིག་ ཡང་ན་ goaw ཅིག་ paste འབད་གནང་~ ང་གིས་ ལྷག་ དང་ patch འབད་  ပြီး test འབད་གནང་། diff གུ ལུ་ 🐾 ཆུང་ཀུ་ཚུ་ བཞག་གནང་ owo',
          'ལཱ་འདི་བཤད་གནང་ ག་ཅི་ར་ཆུང་ཀུ་ཨིན་རུང་~ ང་གིས་ clean commits དང་ gentwe refactors ཚུ་བཟོ་གེ nyuu~',
          'ཁྱོད་ཀྱི་ ewwor message འདི་ག་ཏེར་ལུ་བཞག་གནང་! ང་གིས་དཀའ་ཚེགས་འདི་རྙེད་ནོ བཟོ་བཅོས་འབདད་ ပြီးတော့ happy test suite ཅིག་བཟོ་གེ owo',
          'ང་ལུ་ repo path ཡང་ན་ buggo ཅིག་གནང་ ང་གིས་དེ་ལྟ་གེ uwu. bad code ལུ་ག grow འབདད་ ཁྱོད་ལུ་སེམས་ཅན་འབདགེ~',
          'ང་གིས་ བརྟག་དཔྱད་ འབད་ནི། ཕྱལ་ བཅོས་ནི། དེ་ལས་ PR ཁ་ཕྱེ་ནི་ ཚུ་ འབད་ཚུགས། ཆ་རོགས་ བཤད་གནང་ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ད་རེས་ ང་བཅས་ ག་ཅི་ སྤོ་ནི་ ཨིན་ན?',
        'ཁྱོད་ཀྱི་སེམས་ནང་ག་ཅི་ཡོད?',
        'OpenAmer གིས་ག་ཅི་ལྟ་དགོཔ?',
        'ང་བཅས་ག་ཏེར་ལས་འགོ་བཙུགས་དགོཔ?',
        'ག་ཅི་ལུ་སེམས་ཕོགས་དགོཔ?'
      ],
      bodies: [
        'bug, branch, plan, ཡང་ན་ rough idea ཅིག་བཏང་། ང་གིས་ repo ལྟ་ནོ དེ་ལས་ concrete step ཅིག་བཟོ་གེ།',
        'code ཡང་ན་ དྲི་བ་ ཡང་ན་ དཀའ་ངལ་ཡོད་པའི་ཆ་ཤོར་འབད་ནོ། ང་གིས་སྒྱུར་བཅོས་འབད་ནིའི་ཧེ་མ་ ལྟ་གཟིགས་འབད་ནི་ཨིན།',
        'ལཱ་འདི་ ཡང་ན་ failing path ཡང་ན་ half-formed plan བཏང་། ང་གིས་དེ་ལས་ action ཅིག་བཟོ་ནིའི་རོགས་རམ་འབདགེ།',
        'དཀའ་ངལ་ དམིགས་ཡུལ་ ཡང་ན་ ဖയལ་འབད་ནོ། ང་གིས་ཧེ་མ་ལྟ་གཟིགས་འབད་ནི་དང་ གོམ་པ་གཤམ་ལུ་གསལ་པོར་འབད་ནི་ཨིན།',
        'ཁྱོད་ཡོད་པའི་འབྲེལ་བ་ཕབ་སྒྲིག་དུ་བཏང་། ང་ཁ་བཅས་སུ་དེ་དེ་རིམ་པ་ཡང་ན་སྤྱོད་ལམ་དུ་བསྒྲིག་པར་ཕན་འདོགས་ཀྱི་ཡོད།'
      ]
    },
    personaMode: {
      headlines: [
        '${label} རྒྱུད་ལམ་འབད་པ་ཡོད། ང་ཚོ་ག་རེ་ལ་བྱེད་དགོས།',
        '${label} OpenAmer ག་རེ་མཐོང་དགོས།',
        '${label} རྒྱུད་ལམ་ཡར་རྒྱུ་ཡོད།',
        '${label} OpenAmer ག་རེ་འཇུག་དགོས།',
        'ང་ཚོ་ག་ནས་སྔོན་འགྲོ་དགོས།'
      ],
      bodies: [
        'ལས་ཀ་ཡང་ན་ཡིག་ཆ་ཡང་ན་སྐབས་མཚོན་ཆ་ཕབ་སྒྲིག་དུ་བཏང་། ཁྱོད་ཀྱི་བཀོད་པའི་ངག་བཏང་བྱེད་ལ་འདི་ནང་གི་ལས་ཀ་གཏོང་བ་མེད་པར་བཞག་པར་བྱེད།',
        'འབྲེལ་བ་ཡང་ན་ཁ་འཆགས་པའི་ཆ་ཤས་ཡར་འབྱོར། ཁྱོད་ཀྱི་བཀོད་པའི་རང་བཞིན་ལ་ཁྱད་པར་བྱེད།',
        'སྐྱོན་ཡང་ན་ཡིག་ཆ་ཡང་ན་སྐབས་མཚོན་ཆ་ཕབ་སྒྲིག་དུ་བཏང་། ཁྱོད་ཀྱིས་བཀོད་པའི་རང་བཞིན་རྗེས་འབྲན་བྱེད།',
        'ལས་ཀ་འདི་ནང་ཕབ་སྒྲིག། ང་ལས་ཀ་འདི་ནང་གི་རི་པོ་ནང་གཏོང་བ་མེད་པར་བཞག་པར་བྱེད།',
        'ང་ལ་འབྲེལ་བ་ཕབ་སྒྲིག་ཤོག ང་${label} རྒྱུད་ལམ་ནང་ལན་ཕབ་སྒྲིག་པར་བྱེད།'
      ]
    }
  },
  menu: {
    file: 'ཡིག་སྣོད',
    view: 'མཐོང་སྣང',
    agent: 'སྤྱི་མི་',
    help: 'རོགས་རམ',
    newSession: 'ལས་ཚན་གསར་པ',
    settings: 'སྒྲིག་སྟངས',
    sidebar: 'ཟུར་ངོས',
    fileBrowser: 'ཡིག་སྣོད་བལྟ་ཆས',
    layoutEditor: 'བཀོད་སྒྲིག་རྩོམ་སྒྲིག',
    skills: 'ལག་རྩལ',
    cron: 'དུས་བཀོད་ལས་འགན',
    profiles: 'མི་རྟགས',
    agents: 'ཨེ་ཇེན་ཙ།',
    artifacts: 'ཡོ་བྱད།',
    keybinds: 'མཐེབ་གཞོང་མགྱོགས་ལམ',
    about: 'OpenAmer སྐོར',
    search: 'འཚོལ།',
    language: 'སྐད་ཡིག',
    theme: 'བརྗོད་གཞི',
    themeLight: 'འོད་སྐྱ',
    themeDark: 'ནག་པོ',
    themeSystem: 'མ་ལག།'
  }
})
