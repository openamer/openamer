import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ug — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ug = defineLocale({
  common: {
    apply: 'ئ�ىلىش',
    back: 'ئاخىرىغا',
    save: 'ساقلاش',
    saving: 'ساقلاۋاتىدۇ…',
    cancel: 'بىكار قىلىش',
    change: 'ئۆزگەرتىش',
    choose: 'تاللاش',
    clear: 'تازىلاش',
    close: 'تاقاش',
    collapse: 'يىغش',
    confirm: 'جەزملەش',
    connect: 'ئۇلىش',
    connecting: 'ئۇلاۋاتىدۇ',
    continue: 'داۋاملاشتۇرۇش',
    copied: 'كۆچۈرۈلدى',
    copy: 'كۆچۈرۈش',
    copyFailed: 'كۆچۈرۈش مەغلۇپ بولدى',
    delete: 'ئۆچۈرۈش',
    docs: 'ھۆججەتلەر',
    done: 'تاماملاندى',
    error: 'خاتا',
    expand: 'كېڭەيتىش',
    failed: 'ئەمەنەلدى',
    formatJson: 'JSON فورماتىلاش',
    free: 'ھەقسىز',
    loading: 'يۈكلىنىۋاتىر…',
    notSet: 'تەڭىلمىگەن',
    refresh: 'يېڭىلاش',
    remove: 'ئېلىۋېلىش',
    replace: 'ئالماشتۇرۇش',
    retry: 'قايتا سىناش',
    run: 'ئىجرا قىلىش',
    send: 'ئەۋەتىش',
    set: 'تەڭلەش',
    skip: 'ئۆتكۈزۈش',
    update: 'يېڭىلاش',
    on: 'ئېچىق',
    off: 'تاقاپ',
    tryHint: term => `“${term}”نى سىناپ كۆرۈڭ`
  },
  fileMenu: {
    revealFinder: 'Finder ئىچىدە كۆرسىتىش',
    revealExplorer: 'File Explorer ئىچىدە كۆرسىتىش',
    revealFileManager: 'ئىجارە قىلىنغان ھۆججەت خەنزىسىنى ئېچىش',
    revealInSidebar: 'ھۆججەت تېرىدە كۆرسىتىش',
    copyPath: 'يولنى كۆچۈرەش',
    copyRelativePath: 'نىسبەتلىك يولنى كۆچۈرەش',
    rename: 'يېڭىلاش…',
    delete: 'ئۆچۈرەش',
    renameTitle: 'يېڭىلاش',
    renameLabel: 'يېڭى نام',
    deleteBody: 'ئۇ سۈپەتكە ئېلىپ بېرىلىدۇ — سىز ئۇنى شۇ يەردىن قايتا ئەسلىگە كەلتۈرەلەيسىز.',
    pathCopied: 'يول كۆچۈرۈلدى',
    deleteTitle: name => `${name}نى ئۆچۈرۈڭمى؟`
  },
  boot: {
    ready: 'OpenAmer Desktop تەييار',
    steps: {
      connectingGateway: 'تەڭرىكى ئۈسكۈنىلىرى تەلەر سۈپىسىگە ئۇلىنىۋاتىدۇ',
      loadingSettings: 'OpenAmer تەڭرىكى سەپلىما يۈكلىنىۋاتىدۇ',
      loadingSessions: 'يېقىنقى ئىئارىلەر يۈكلىنىۋاتىدۇ',
      startingDesktopConnection: 'ئۈسكۈنە ئۇلىنىشى باشلىنىۋاتىدۇ',
      startingOpenAmerDesktop: 'OpenAmer Desktop باشلىنىۋاتىدۇ…'
    },
    errors: {
      backgroundExited: 'OpenAmer ئارقا پروسېسىسى چېكىنىپ بولدى.',
      backgroundExitedDuringStartup: 'OpenAmer ئارقا پروسېسىسى باشلىنىۋاتقان چېكىنىپ بولدى.',
      backendStopped: 'ئارقا سۇپا توختىدى',
      desktopBootFailed: 'Desktop ئېلان قىلىش مەغلۇ بولدى',
      gatewayConnectionLost: 'گەیتۋېيغا ئۇلىنىش ئۈزۈلدى',
      gatewaySignInRequired: 'گەیتۋېيغا كىرىش تەلەپ قىلىنىدۇ',
      ipcBridgeUnavailable: 'مەشپىتۇپ IPC يېرىلىرى مەشگۇل ئەمەس.'
    },
    failure: {
      title: 'OpenAmer باشلانمىدى',
      description:
        'ئارقا پۇشتۇن گەیتۋېي قوزغىلمىدى. تۈگۈندىكى ئەسلىگە قايتۇرۇش ئۈسۈللەرىدىن بىرىنى سىناڭ. بۇ يەرلىكلەرنىڭ هېچقانداق بىرى چىقىش ياكى تەڭشەكلەرىڭىزنى ئۆچۈرمەيدۇ.',
      remoteTitle: 'يەرلىك ئەمەس، مۇisbile رېموت گەیتۋېيغا كىرىش تەلەپ قىلىنىدۇ',
      remoteDescription:
        'رېموت گەیتۋېي ئەسسىڭىزنىڭ ۋاقتى تۈگەدى. قايتا ئۇلىنىش ئۈچۈن قايتا كىرىڭ. بۇ يەرلىكلەرنىڭ هېچقانداق بىرى چىقىش ياكى تەڭشەكلەرىڭىزنى ئۆچۈرمەيدۇ.',
      retry: 'قايتا سىناش',
      repairInstall: 'ئورناشتىراشنى رېمونت قىلىش',
      useLocalGateway: 'يەرلىك گەیتۋېينى ئىشلىتىش',
      gatewaySettings: 'گەیتۋېي تەڭشەكلىرى',
      back: 'قايتىش',
      openLogs: 'خاتىرىلەرنى ئېچىش',
      repairHint: 'رېمونت قىلىش ئورناشتۇرغۇچنى قايتا ئىجرا قىلىدۇ، يېڭى ماشىنىدا بىر نەچچە مىنۇت كېلىشى مۇمكىن.',
      signOutAndSignIn: 'چېكىنىش ۋە قايتا كىرىش',
      remoteFailureHint: 'گەیتۋېي تەڭشەكلىرىدە گەیتۋېي URL نى ۋە كىرىشنى تەكشۈرۈڭ ياكى يەرلىك گەیتۋېيغا ئالماشتۇرۇڭ.',
      hideRecentLogs: 'يېقىنقى خاتىرىلەرنى يوشۇرۇش',
      showRecentLogs: 'يېقىنقى خاتىرىلەرنى كۆرسىتىش',
      signedInTitle: 'كىرىلدى',
      signedInMessage: 'رېموت گەیتۋېيغا قايتا ئۇلىنىۋاتىدۇ…',
      signInIncompleteTitle: 'تىجارەت قىلىش تاماملانمىدى',
      signInIncompleteMessage: 'تىجارەت قىلىش تاماملانغاندىن بۇرۇن كىرىش كۆزنىكى تاقالىپ كەتتى.',
      signInFailed: 'تىجارەت قىلىش ئەمەلگە ئەتكەن',
      signInToRemoteGateway: 'يېراقتىن گەيگۈزە كىرىڭ',
      identityProvider: 'سىزنىڭ كىملىك تaminى',
      remoteSignInHint: signInLabel =>
        `ساقلانغان ماساۇستى براۇزېر سېسىيىدىن چىقىدۇ، ئاندىن ${signInLabel}نى ئاچىدۇ. تىزمىلانغان بېكىند (backend) گە ئۆتۈش ئۈچۈن يەرلىك شتۇر (gateway) نى ئىشلىتىڭ.`,
      signInWithProvider: provider => `${provider} بىلەن كىرىڭ`
    },
    desktopBootFailedWithMessage: message => `ئىيىكراپ يۈكلىنىشى ئۇچراپ قالدى: ${message}`
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs API ئاچقۇچىنى رەت قىلدى (401).',
      gatewayAuthFailed: 'شتۇر ئاڭلاشتۇرۇش ئۇچراپ قالدى — API_SERVER_KEY نى تەكشۈرۈڭ.',
      methodNotAllowed:
        'ئۈسكۈنە ئارقا سۇپا بۇ تەلەپنى رەت قىلدى (405 Method Not Allowed). OpenAmer Desktop نى قايتا ئىجرا قىلىشقا تېرىشىڭ.',
      microphonePermission: 'مىكروفون ھوقۇقى بېرىلمىدى.',
      openaiRejectedApiKey: 'OpenAI API ئاچقۇچىنى رەت قىلدى.',
      openaiTtsNeedsKey: 'OpenAI TTS ئۈچۈن VOICE_TOOLS_OPENAI_KEY ياكى OPENAI_API_KEY كېرەك.',
      elevenLabsNeedsKey: '`ElevenLabs STT` غا `ELEVENLABS_API_KEY` كېرەك.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API ئاچارنى رەت قىلدى (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'ئاۋاز ھالىتىنى ئىشلىتىش ئۈچۈن نەقلىن گۈ ۋە ئاۋازنى خەتەرگە ئايلاشنى تەڭشەڭ.',
      couldNotStartSession: 'ئاۋاز ئەسكىنىسىنى باشلىغىلى بولمىدى',
      microphoneAccessDenied: 'مىكروفونغا زىيارەت ھوقۇقى بېرىلمىدى.',
      microphoneConstraintsUnsupported: 'بۇ ئۈسكۈنە مىكروفون شەرتلىرىنى قوللىمايدۇ.',
      microphoneFailed: 'مىكروفوندا خاتالىق كۆرۈلدى',
      microphoneInUse: 'مىكروفون باشقا ئەپكە تەرىپىدەن ئىشلىتىلىۋاتىدۇ.',
      microphonePermissionDenied: 'مىكروفون ھوقۇقى بېرىلمىدى.',
      microphoneStartFailed: 'مىكروفون يېزىشنى باشلىغىلى بولمىدى.',
      microphoneUnsupported: 'بۇ ئىجرا ۋاسىتىسى مىكروفون يېزىشنى قوللىمايدۇ.',
      noMicrophone: 'مىكروفون تېپىلمىدى.',
      noSpeechDetected: 'ئاۋاز بايقالمىدى',
      playbackFailed: 'ئاۋاز قويۇشتا خاتالىق كۆرۈلدى',
      recordingFailed: 'ئاۋاز يېزىشتا خاتالىق كۆرۈلدى',
      transcriptionFailed: 'ئاۋازنى خەتەرگە ئايلاشتا خاتالىق كۆرۈلدى',
      transcriptionUnavailable: 'ئاۋاز يېزىش تېخى ئىشلەپ بولمىدى.',
      tryRecordingAgain: 'قايتا سۈزلەشنى سىناڭ.',
      unavailable: 'ئاۋاز ئىشلىتىلمەيدۇ'
    },
    region: 'ئۇقتۇرۇشلار',
    hide: 'يوشۇر',
    show: 'كۆرسەت',
    clearAll: 'ھەممىسىنى تازىلاش',
    dismiss: 'ئۇقتۇرۇشنى بىكار قىلىش',
    details: 'تەپسىلاتلار',
    copyDetail: 'تەپسىلاتنى كۆچۈرۈش',
    copyDetailFailed: 'ئۇقتۇرۇش تەپسىلاتىنى كۆچۈرەلمىدى',
    backendOutOfDateTitle: 'ئارقا مۇلازىمەر نەشرىي كەنارلىرىدا قالدى',
    backendOutOfDateMessage:
      'سىزنىڭ `OpenAmer` ئارقا مۇلازىمېرى بۇ مائۇسكوپ نەشرىيىدىن كونا بولۇپ، توغرا ئىشلەمەسلىقى مۇمكىن. ئۇلارنى ئوخشاشتىرۇش ئۈچۈن يېڭىلاڭ.',
    installMethodUnsupportedTitle: 'قوللىمايدىغان ئورنىستۇرۇش ئۇسۇلى',
    updateOpenAmer: '`OpenAmer` نى يېڭىلاش',
    updateReadyTitle: 'يېڭىلاش تەييار',
    seeWhatsNew: 'يېڭىلىقلارنى كۆرۈڭ',
    native: {
      approvalTitle: 'تەسىر قىلىش كېرەك',
      approveAction: 'تەسىر قىلىش',
      rejectAction: 'رەت قىلىش',
      inputTitle: 'كىرگۈزۈش كېرەك',
      inputBody: 'OpenAmer سىزنىڭ جاۋابىنى ساقلاۋاتىدۇ.',
      turnDoneTitle: 'OpenAmer تاماملىدى',
      turnDoneBody: 'جاۋاب تەييار.',
      turnErrorTitle: 'ئايلانما مەغلۇپ بولدى',
      backgroundDoneTitle: 'ئارقا ئۇرۇن تاماملىدى',
      backgroundFailedTitle: 'ئارقا ئۇرۇن مەغلۇپ بولدى',
      creditsTitle: 'كرېدىتلار'
    },
    more: count => `يەنە ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} يېڭى ئۆزگەرتىش${count === 1 ? '' : 's'} بار.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer كرېدىتى تۈگەپ كەتتى',
    fallbackMessage: 'ھېساباتىڭىزنىڭ كرېدىتى تۈگەپ كەتتى. داۋاملىقى ئۈچۈن كرېدىت قوشۇڭ.',
    openBilling: 'تۆلەمن باشقۇرۇشنى ئېچىش',
    addCredits: 'كرېدىت قوشۇش',
    dismiss: 'بىكار قىلىش',
    titleProvider: provider => `كرېدىتلار تۇگادى — ${provider}`
  },
  titlebar: {
    hideSidebar: 'يېرىن تەرەپنى يوشۇرۇش',
    showSidebar: 'ياختىرىنى كۆرسەت',
    search: 'ئىزدەش',
    searchTitle: 'ئامبەرلىرى، كۆرۈنمە ۋە مەشغۇلاتلارنى ئىزدەش',
    swapSidebarSides: 'ياختىرىنىڭ تەرەپلىرىنى ئالماشتۇر',
    swapSidebarSidesTitle: 'ئامبەر ۋە ھۆججەت تەلەلگۈسىنىڭ تەرەپلىرىنى ئالماشتۇر',
    hideRightSidebar: 'ئوڭ ياختىرىنى يوشۇر',
    showRightSidebar: 'ئوڭ ياختىرىنى كۆرسەت',
    muteHaptics: 'تەۋرىنىش ئۇنىمىنى چوڭقۇسىز قىلىش',
    unmuteHaptics: 'تەۋرىنىش ئۇنىمىنى قايتا ئاكتىپلاشتۇر',
    openSettings: 'تەڭشەكلەرنى ئاچ',
    openStarmap: 'خاتىرە گرافىكىنى ئاچ',
    openKeybinds: 'كۆرسەتمە كلەچلىرى',
    layoutEditor: 'يەرلەشتۈرۈش تەھرىرىلەش',
    layoutEditorTitle: 'يەرلەشتۈرۈش تەھرىرىلەش — ⌘ بېسىش يەرلەشتۈرۈشنى ئەسلىگە قايتۇرىدۇ',
    minimize: 'كىچىكلىتىش',
    maximize: 'چوڭايتىش',
    closeWindow: 'تاقاش'
  },
  keybinds: {
    title: 'كۆرسەتمە كلەچلىرى',
    search: 'كۆرسەتمە كلەچلىرىنى ئىزدەش…',
    rebind: 'قايتا باغلاش',
    reset: 'ئەسلىگە قايتۇر',
    resetAll: 'ھەممىسىنى ئەسلىگە قايتۇر',
    pressKey: 'بىر تۇنچا بېسىڭ…',
    set: 'تەڭشەك',
    categories: {
      composer: 'مۇكەملەشتىرۇچ',
      profiles: 'پروفايىللار',
      session: 'ئەسە',
      navigation: 'يۆتكىلىش',
      view: 'كۆرۈنۈش'
    },
    actions: {
      'keybinds.openPanel': 'كۆرسەتمە كۇچتۇرىلىرىنى ئېچىش',
      'nav.commandPalette': 'بۇيرۇق پاللتىتىسىنى ئېچىش',
      'nav.commandCenter': 'بۇيرۇق مەركىزىنى ئېچىش',
      'nav.settings': 'تەڭشەكلەرنى ئېچىش',
      'nav.profiles': 'پروفايىللارنى ئېچىش',
      'nav.skills': 'ئىقتىدارلارنى ئېچىش',
      'nav.messaging': 'ئۇنىم سۇنىنى ئېچىش',
      'nav.artifacts': 'ئەسۋاپلارنى ئېچىش',
      'nav.cron': 'ۋاقىتلىق ئىشلارنى ئېچىش',
      'nav.agents': 'ئاگېنتلارنى ئېچىش',
      'session.new': 'يېڭى ئەسە',
      'session.newTab': 'يېڭى ئەسە تەبى',
      'session.newWindow': 'يېڭى كۆزنەك',
      'session.next': 'كېيىنكى ئەسە',
      'session.prev': 'ئالدىنقى سېسىيى',
      'session.slot.1': 'يېقىنقى 1-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.2': 'يېقىنقى 2-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.3': 'يېقىنقى 3-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.4': 'يېقىنقى 4-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.5': 'يېقىنقى 5-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.6': 'يېقىنقى 6-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.7': 'يېقىنقى 7-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.8': 'يېقىنقى 8-سېسىيەگە ئالماشتۇرۇش',
      'session.slot.9': 'يېقىنقى 9-سېسىيەگە ئالماشتۇرۇش',
      'session.focusSearch': 'سېسىيەلەرنى ئىزدەش',
      'session.togglePin': 'ھازىرقى سېسىيەنى مەخپۈلەش / مەخپۈ ئېلىش',
      'workspace.newWorktree': 'يېڭى ئىشلەش تەرى',
      'composer.focus': 'يازغۇچقا نىزار قىلىش',
      'composer.modelPicker': 'مودېل تاللايدىغان ئېنىق يېپىش',
      'composer.voice': 'ئاۋازلىق سۆھبەتنى باشلاش / توختىتىش',
      'view.toggleSidebar': 'سېسىيە يان تەرىپىنى ئېچىش / يېپىش',
      'view.toggleRightSidebar': 'ھۆججەت تەكشۈرگۈچىنى ئېچىش / يېپىش',
      'view.toggleReview': 'تەكشۈرۈشPane نى ئېچىش / يېپىش',
      'view.showFiles': 'ھۆججەت تەكشۈرگۈچىنى كۆرسىتىش',
      'view.showTerminal': 'تېرمىنالنى ئالماشتۇر',
      'view.newTerminal': 'يېڭى تېرمىنال',
      'view.nextTerminal': 'كېيىنكى تېرمىنال',
      'view.prevTerminal': 'ئالدىنقى تېرمىنال',
      'view.closeTerminal': 'تېرمىنالنى تاقاش',
      'view.terminalSelection': 'تېرمىنال تاللاشنى تەھرىرلىگۈچىگە ئەۋەتىش',
      'view.closeTab': 'تەبنى تاقاش',
      'view.reopenTab': 'تاقالغان تەبنى قايتا ئېچىش',
      'view.flipPanes': 'يېقىن تەرەپلىرىنى ئالماشتۇر',
      'appearance.toggleMode': 'يېغۇر / قاراڭ ھالەتنى ئالماشتۇر',
      'profile.default': 'ئادەتتىكى پروفىلغا ئالماشتۇر',
      'profile.switch.1': '1-پروفىلغا ئالماشتۇر',
      'profile.switch.2': '2-پروفىلغا ئالماشتۇر',
      'profile.switch.3': '3-پروفىلغا ئالماشتۇر',
      'profile.switch.4': '4-پروفىلغا ئالماشتۇر',
      'profile.switch.5': '5-پروفىلغا ئالماشتۇر',
      'profile.switch.6': '6-پروفىلغا ئالماشتۇر',
      'profile.switch.7': '7-پروفىلغا ئالماشتۇر',
      'profile.switch.8': '8-پروفىلغا ئالماشتۇر',
      'profile.switch.9': '9-پروفىلغا ئالماشتۇر',
      'profile.switch.10': '10-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.11': '11-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.12': '12-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.13': '13-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.14': '14-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.15': '15-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.16': '16-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.17': '17-پروفىلغا ئالماشتۇرۇڭ',
      'profile.switch.18': '18-پروفىلغا ئالماشتۇرۇڭ',
      'profile.next': 'كېيىنكى پروفىل',
      'profile.prev': 'ئالدىنقى پروفىل',
      'profile.toggleAll': 'بارلىق پروفىللار كۆرۈشىنى ئالماشتۇرۇڭ',
      'profile.create': 'پروفىل قۇرۇڭ',
      'composer.send': 'خەتەر يوللاڭ',
      'composer.newline': 'يېڭى قىر ئۆرۈكى قوشۇڭ',
      'composer.steer': 'ئىجرى بولۇۋاتقان نۆەۋەتنى يېتەكلەڭ',
      'composer.queue': 'خەتەرنى پەر قىلىڭ',
      'composer.sendQueued': 'پەر قىلىنغان كېيىنكى نۆەۋەتنى يوللاڭ',
      'composer.mention': 'ھۆججەت، مۇندەرىجە ۋە URL لارغا ئىشارەت قىلىڭ',
      'composer.slash': 'ئالتۇنچ بۇيرۇقلار تېزىكلىكى',
      'composer.help': 'تېز ياردام',
      'composer.history': 'ئالماشتۇرۇش تېرىقى / تارىخ',
      'composer.cancel': 'ئالماشتۇرۇش تېرىقىنى تاق · ئىجرنى بىكار قىلىش'
    },
    subtitle: open => `قايتا باغلash ئۈچۈن قىسقا يولنى بېسىڭ · ${open} بۇ پەنېلنى قايتا ئاچىدۇ.`,
    conflictWith: label => `شۇنىڭچە “${label}” گە باغلانغان`
  },
  language: {
    label: 'تىل',
    description: 'ئۈسكۈنە كۆرۈنمە ئۈچۈن تىل تاللاڭ.',
    saving: 'تىل ساقلاۋاتىدۇ…',
    saveError: 'تىلنى يېڭىلاش ئۇنسىز بولدى',
    switchTo: 'تىل ئالماشتۇرۇش',
    searchPlaceholder: 'تىللارنى ئىزدەش…',
    noResults: 'تىل تېپىلمىدى'
  },
  settings: {
    closeSettings: 'تەڭشەكلەرنى تاق',
    exportConfig: 'سەپلىمىنى چىقىرىش',
    importConfig: 'سەپلىمىنى ئىشلەپ كىرگۈزۈش',
    resetToDefaults: 'ئەسلى ھالەتكە قايتۇرۇش',
    resetConfirm: 'بارلىق تەڭشەكلەرنى OpenAmer ئەسلى ھالەتىگە قايتۇرەمسىز؟',
    exportFailed: 'چىقىرىش ئۇنسىز بولدى',
    resetFailed: 'قايتۇرۇش ئۇنسىز بولدى',
    nav: {
      providers: 'تەمىنلىگۈچىلەر',
      providerAccounts: 'ھېساباتلار',
      providerApiKeys: 'API ئاچقۇچلىرى',
      providerCustomEndpoints: 'ئۆزگىچە ئېندپويىنتلار',
      gateway: 'گەتۋەي',
      apiKeys: 'قوراللار ۋە ئاچقۇچلار',
      keybinds: 'كلاۋىاتۇرا تېز يوللىرى',
      keysTools: 'قوراللار',
      keysSettings: 'تەڭشەكلەر',
      archivedChats: 'ئ archiving قىلىنغان سۇھبەتلەر',
      about: 'ھەققىدە',
      billing: 'ھەق ئېلىش',
      notifications: 'ئاگاھلاندۇرۇشلار',
      plugins: 'قوشۇمچە مودۇللار',
      mcp: 'MCP',
      groups: {
        chat: 'سۆھبەت ۋە جاۋابلار',
        connect: 'زىيارەت ۋە ئاچقۇچلار',
        behavior: 'ھەرىكەت',
        surface: 'كۆرۈنمە يۈزى',
        system: 'سىستېما'
      },
      appearanceViews: {
        display: 'كۆرسىتىش',
        language: 'تىل',
        pet: 'ھەمراھ',
        theme: 'تېما'
      },
      modelViews: {
        main: 'ئاساسلىق مودېل',
        fallback: 'زاپاس مودېللار',
        auxiliary: 'ياردەمچى مودېللار',
        subagents: 'تارماق ئاگېنتلار',
        moa: 'ئاگېنتلار ئارىلاشمىسى'
      }
    },
    plugins: {
      title: 'ئۈسكۈنە قوشۇمچە مودۇلللىرى',
      blurb:
        'بۇ ئەپكە يۈكلەنگەن UI كېڭەيتىلمەلەر — قۇرۇلۇش بىلەن بىرلەشتۈرۈلگەن ياكى `desktop-plugins` ھۆججەت پۇدىغا قويۇلغان (OpenAmer يازغانلىرىمۇ شۇ沮ۇ). چەكلەش قوشۇمچە مودۇلنى دەرھال ئېلىشەيدۇ ۋە قايتا قوزغىتىلغاندا مۇ تۈزەلگەنلىكىنى ساقلايدۇ.',
      openFolder: 'قوشۇمچە مودۇللار ھۆججەت پۇدىنى ئېچىش',
      rescan: 'قايتا تەكشۈرۈش',
      reveal: 'ھۆججەت باشقۇرۇۋىدا كۆرسەت',
      enable: 'قوزغىتىش',
      disable: 'چەكلەش',
      failed: 'مەغلۇپ بولدى',
      empty: 'ھېچقانداق مۇسكىن پلاگىن تېخى ئورنىتىلمىدى.',
      kinds: {
        bundled: 'ئۇلارغا قوشۇلغان',
        disk: 'دىسكتىدا',
        runtime: 'ئىجرا ۋاقتى'
      },
      count: n => `${n} ئورنىتىلدى`,
      manage: 'ئاجэنت پلۇگىنلىرىنى باشقۇرۇش'
    },
    notifications: {
      title: 'ئۇقتۇرۇشلار',
      intro:
        'ئىچكى ئەپ ئۇقتۇرۇشلىرىدىن ئايرىلغان، مۇسكىن ئۇقتۇرۇشلىرى. بۇلار ئۈسكۈنىگە ئائىتە — ھەر بىر كومپيۇتېر ئۆزىنىڭ تەڭلىكىنى ساقلايدۇ.',
      enableAll: 'ئۇقتۇرۇشلارنى قوزغىتىش',
      enableAllDesc: 'ئاساسىي تۈگۈن. تۆۋەندىكى بارلىق ئۇقتۇرۇشلارنى چۆشۈرۈش ئۈچۈن ئۇنى تاقاڭ.',
      focusedHint: 'تاماملانغانلىق ئاگاھلاندۇرۇشلىرى OpenAmer ئارقا پۈرەكتە بولغاندالا كۆرۈلىدۇ.',
      kinds: {
        approval: {
          label: 'رۇخسەت قىلىش كېرەك',
          description: 'بىر بۇيرۇق سىزنىڭ رۇخسەت قىلىشىڭىز ياكى رەت قىلىشىڭىزنى ساقلاۋاتىدۇ.'
        },
        input: {
          label: 'كىرىش كېرەك',
          description: 'OpenAmer بىر سۇال قويدى ياكى پارول ياكى مەخپىي نومۇرنى تەلەپ قىلدى.'
        },
        turnDone: {
          label: 'جاۋاب تەييار',
          description: 'OpenAmer ئارقا پۈرەكتە بولغاندا بىر نۆرۋەت تاماملاندى.'
        },
        turnError: {
          label: 'نۆرۋەت ئەمەلىيتى سى-concept',
          description: 'بىر نۆرۋەت خاتالىق بىلەن تاماملاندى.'
        },
        backgroundDone: {
          label: 'ئارقا پۈرەك ۋەزىپىسى تاماملاندى',
          description: 'ئارقا پۈرەكتە ئىجرا بولغان تېرمىنال بۇيرۇقى تاماملاندى.'
        },
        credits: {
          label: 'كىرىت ئاگاھلاندۇرۇشلىرى',
          description: 'ئىسىپ ھوقۇقى توختىتىلدى ياكى ئەسلىگە كەلتۈرۈلدى.'
        }
      },
      test: 'سىناق ئۇقتۇرىمىسىنى ئەۋەتىش',
      testTitle: 'OpenAmer',
      testBody: 'ئۇقتۇرۇملار نورمال ئىشلەۋاتىدۇ.',
      testSent:
        'سىناق ئەۋەتىلدى. ئېچىلمىسا، مەشغۇلات سىستېمىسىنىڭ ئۇقتۇرۇم ھوقۇقى ۋە ئارىلىۋەلىق/پەرۋەز قىلماسلىق تەڭلىكىنى تەكشۈرۈڭ.',
      testUnsupported: 'بۇ سىستېما يەرلىك ئۇقتۇرۇملارنى قوللىمايدۇ.',
      completionSoundTitle: 'تاماملاش ئاۋازى',
      completionSoundDesc: 'ئاگېنت ئايلانىشى تاماملانغاندا ئاۋازلىنىدۇ. تەييار تەڭ بېسىڭ ۋە ئۇنى بۇ يەردە ئاڭلاڭ.',
      completionSoundPreview: 'ئاڭلىنىش'
    },
    sections: {
      model: 'مودېل',
      chat: 'سۇھبەت',
      appearance: 'كۆرۈنۈش',
      workspace: 'ئىشلەش مۇھىتى',
      safety: 'بىخەتەرلىك',
      memory: 'ئىستەكانا ۋە مۇھىت',
      voice: 'ئاۋاز',
      advanced: 'ئىلگىرىلەنگەن تەڭلەر'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop ھەققىدە',
      config: 'تەڭلەرنى ئىزدەش...',
      gateway: 'گەيۋېي ئۇلىنىشى...',
      keys: 'API ئاچقۇچلىرىنى ئىزدەش...',
      mcp: 'MCP مۇلازىمەرلىرىنى ئىزدەش...',
      sessions: 'ئارقىغەن سەSSIيەلەرنى ئىزدەش...'
    },
    modeOptions: {
      light: {
        label: 'يېرىق',
        description: 'يورۇق ئۈسكۈنە يۈزلىرى'
      },
      dark: {
        label: 'قاراڭغۇ',
        description: 'نۇر قىزىقى ئاز بولغان ئىش مۇھىتى'
      },
      system: {
        label: 'سىستېما',
        description: 'OS كۆرۈنۈشىغا ئەگىشش'
      }
    },
    appearance: {
      title: 'كۆرۈنۈش',
      intro:
        'بۇلار پەسىلەپكە خاس كۆرسىتىش تەڭلىكلىرى. ھال يېرىقلىقنى، تېما رەڭ تەمىنى ۋە چات يۈزلىرىنىڭ فورماتىنى بەلگىلەيدۇ.',
      colorMode: 'رەڭ ھالىتى',
      colorModeDesc: 'مۇقىم ھال تەلھە ياكى OpenAmer سىستېما تەڭلىكىڭىزغا ئەگىشىدۇ.',
      toolViewTitle: 'ئىstrument چاقىرىش كۆرسىتىشى',
      toolViewDesc:
        'ئىشلەپچىقىرىش ھالى خام ئىstrument ئۇچلىرىنى يوشۇرىدۇ؛ تېخنىكىلىق ھال پۈتۈن كىرىش/چىقىشنى كۆرسىتىدۇ.',
      uiScaleTitle: 'UI مەقياسى',
      translucencyTitle: 'كۆزۈنكە شەفافلىقى',
      translucencyDesc: 'پۈتۈن كۆزۈنكە ئارقىلىق ئۈسكۈنەڭىزنى كۆرەلەيسىز. macOS ۋە Windows تەلا.',
      backdropTitle: 'چات ئاخىرىلىكى',
      backdropDesc: 'سۆزلىشىش ئارقىسىدىكى تۈگۈن ھەيكەل رەسىمى.',
      embedsTitle: 'ئىنلاين ئىلەمەتلەر',
      embedsDesc:
        'Rich ئالدىن كۆرۈشلىرى تېشقاچ ئۈچۈنچى تورلاردىن (YouTube, X, …) يۈكلىنىدۇ. سوراش ھەر بىرىنى رۇخسەت قىلغۇڭىزغا قەدەر ئورۇن تېپىنى كۆرسىتىدۇ؛ ھەمىشە ئۇلارنى ئۆزلۈكىدىن يۈكليدۇ؛ تاقاش بولسا ئادەتتىكى ئۇلانمىلارنى ساقلايدۇ.',
      embedsAsk: 'سوراش',
      embedsAlways: 'ھەمىشە',
      embedsOff: 'تاقاش',
      product: 'مەھسۇلات',
      productDesc: 'قولايلىق چۈشەندۈرۈشلەر بىلەن قىلغۇلار خەپىيەتى.',
      technical: 'تېخنىكىلىق',
      technicalDesc: 'خام قىلغۇ-ئەپ تەپسىلاتلىرى ۋە تۆۋەن دەرىجىلىك ئۇچۇقلارنى ئىشلىتىدۇ.',
      themeTitle: 'تېما',
      themeDesc: 'پەقەت Desktop رەڭ پەلگىلىرى. تاللانغان ھۆسن تەڭدە قوشۇلىدۇ.',
      installTitle: 'VS Code دىن ئورنىتىش',
      installDesc:
        'ئۇنىڭ رەڭ تېمىسىنى Desktop پەلگىسىگە ئايلاندۇرۇش ئۈچۈن Marketplace كېڭەيتىش id نى (مەسىلەن dracula-theme.theme-dracula) يېقىڭ.',
      installButton: 'ئورنىتىش',
      installing: 'ئورنىتىلىۋاتىدۇ…',
      installError: 'ئۇ رەڭ تېمىسىنى ئورنىتالامىدىڭ.',
      removeTheme: 'تېمىنى ئۆچۈرۈش',
      importedBadge: 'ئىمپورت قىلىندى',
      pet: {
        title: 'يۆتەك',
        turnOnFailed: 'خېتىرنى قوزغاتالمىدى.',
        turnOffFailed: 'خېتىرنى تۈگۈنەلمىدى.',
        intro:
          'ئەپنى كۆتۈرۈپ تۇرىدىغان ئىھرىياتلىق petdex maskotىنى قوشۇڭ — OpenAmer ئىش قىلغاندا ئۆزى ئىجرا قىلىدۇ، ئەپ يېڭى بولغاندا تەنتىرىلىدۇ، خاتالىق بولغاندا خەلى قىلىدۇ.',
        restartHint:
          'ئەپلەرنى تېز تەدەر قايتا ئىشلەتكەن تەلەپ بار — ئىشلىتىۋاتقان ئەپ بۇ ئىقتىدار قوشۇلغاندىن بۇرۇن باشلانغان. OpenAmer نى تاقاپ قايتا ئېچىڭ، ئاندىن بۇ يەرگە قايتىڭ.',
        on: 'ئېچىق',
        off: 'تاقاق',
        scaleTitle: 'چوڭلۇقى',
        scaleDesc: 'ئېسىلەن ھورىنىڭ چوڭلۇقىنى ئۆزگەرتىڭ. ھەممە يەرگە دەرھال تەسىر قىلىدۇ.',
        roamTitle: 'ئۆزى يۈرۈش',
        roamDesc: 'ئەپ بەك ئۆزەنلىك چېغىدا پۈتۈن ئۆينىڭ ئىچىدە ئۆزى ئازاد يۈرەكسىڭ.',
        chooseTitle: 'ئەپ تاللاڭ',
        chooseDesc: 'بىرنى تاللىغاندا ئۇ قوشىلىدۇ (ھاجەت قىلىنمىسا) ۋە ئاكتىپ قىلىنىدۇ.',
        searchPlaceholder: 'ئەپلەرنى ئىزدەش…',
        unreachable: 'petdex گەلەرىيىسىغا يېتەلمەدىڭ. تور باغلىقىڭىزنى تەكشۈرۈپ بۇ بەكتى قايتا ئېچىڭ.',
        installedTag: 'قوشۇلدى',
        generatedTag: 'ھاسىل قىلىندى',
        deleteBody: 'بۇ ئەپنى مەڭگۈلۈك ئۆچۈرەيدۇ — ئۇنى قايتا قوشۇش مۇمكىن ئەمەس.',
        deleteConfirm: 'ئۆچۈرۈش',
        renameTitle: 'ئەپنىڭ نامىنى ئۆزگەرتش',
        renamePlaceholder: 'ئەپىڭىزگە نام بېرىڭ',
        renameSave: 'ساقلاش',
        noneAvailable: 'ھازىر ئېچىشقا بولارلىق ئەپ يوق.',
        noMatch: query => `"${query}" گە ئۇشىشىقان ھەيۋانلار يوق.`,
        countCapped: (cap, total) => `${cap} دىن ${total} كۆرسىتىلىۋاتىدۇ — تارايتىش ئۈچۈن يېزىڭ.`,
        count: n => `${n} ئەرمەك ھايۋان${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} نى ئالىپ تاشلاڭ`,
        delete: name => `${name} نى ئۆچۈرۈڭ`,
        deleteTitle: name => `${name} نى ئۆچۈرۈڭمى؟`,
        rename: name => `${name} نى قايتا ئاتلاڭ`,
        exportPet: name => `${name} نى چىقىرىش`,
        adoptFailed: slug => `${slug} نى ئالاش ئۈچۈن مۇمكىن بولمادى`,
        uninstallFailed: slug => `${slug} نى ئالىپ تاشلاش مۇمكىن بولمادى`,
        renameFailed: slug => `${slug} نى قايتا ئاتلاش مۇمكىن بولمادى`,
        exportFailed: slug => `${slug} نى ئېكسپورت قىلىش مۇمكىن بولمادى`
      },
      uiScaleDesc: (percent: number) =>
        `بۇتۇن پروگراممىنىڭ تېكىستى ۋە باشقۇرۇش ئورگانلىرىنىڭ چوڭلۇقىنى ئۆزگ idea رىدۇ. Cmd/Ctrl بىلەن +, - ۋە 0 تەك سىناپ كۆرۈڭ. ھازىرقى: ${percent}%.`,
      embedsReset: (count: number) =>
        `${count} نى قايتا تەڭشەشكە رۇخسەت قىلىندى ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} پروفىلى ئۈچۈن ساقلانغان — ھەر بىر پروفىل ئۆز تېمىسىنى ساقلايدۇ.`,
      installPlaceholder: 'نەشرقىلغۇچى.كېڭەيتىلمە',
      installed: name => `“${name}” ئورناتىلدى.`,
      themeDescriptions: {
        cyberpunk: 'قارا ئۈستىدە نېئون يېشىل — ماترىتسا تېرمىنالى',
        ember: 'ئىللىق قىزىل ۋە بىرونزا — تۆمۈرچىلىك تۇيغۇسى',
        midnight: 'سالقىن ئاكسېنتلىق تۇتۇق كۆك-بىنەپشە',
        mono: 'پاكىز كۈلرەڭ — ئاددىي ۋە مەركەزلەشكەن',
        openamer: 'OpenAmer كۆك ئاكسېنتلىرى بىلەن ئەينەكسىمان نېيترال رەڭلەر',
        'openamer-2026': 'بىتەرەپ كۈل رەڭلەر، قارىق قارا ھەرىكەتلەر، پىل شەكىلدىكى تەركىبلىگىچ — 2026 ستاندارى',
        slate: 'سۇزۇق سىلاي كۆك — پۇكۇس سەرىق تەرىپتار تېمىسى',
        'openamer-2027': 'قاتلاملىق قەغەز كانۋاسى، ئوبسىدىيان قاراڭغۇ، بىر كۆك سىگنال — 2027 ستاندارتى'
      },
      themeSearchPlaceholder: 'تېمىلىرىڭىزنى ياكى VS Code Marketplace نى قىدىرىڭ...',
      themeMarketplaceTag: 'VS Code Marketplace تىن'
    },
    about: {
      heading: '`OpenAmer` ئېسكىنى',
      versionUnavailable: 'نەشرى ئەمەلىي',
      updates: 'يېڭىلاشلار',
      checkNow: 'ھازىر تەكشۈرۈش',
      checking: 'تەكشۈرۈلۈۋاتىدۇ…',
      seeWhatsNew: 'يېڭىلىقلارنى كۆرۈڭ',
      updateNow: 'ھازىر يېڭىلاڭ',
      releaseNotes: 'نەشرى خاتىرىسى',
      onLatest: 'ئەڭ يېڭى نەشرىنى ئىشلىتىۋاتىرسىز.',
      installing: 'يېڭىلاش ھازىر ئورۇنلاشتۇرۇلۇۋاتىدۇ.',
      cantUpdate: 'بۇ قۇرۇلما ئەپ ئىچىدىن ئۆزىنى يېڭىلاپ بولمايدۇ.',
      cantReach: 'يېڭىلاش مۇلازىمېتىرىغا يېتەلمىدۇ.',
      tapCheck: 'يېڭىلاشلارنى تەكشۈرۈش ئۈچۈن «ھازىر تەكشۈرۈش» بەلگىسىنى بېسىڭ.',
      justNowSuffix: '· ئەمدەلا',
      automaticUpdates: 'ئاپتوماتىك يېڭىلاش',
      automaticUpdatesDesc:
        '`OpenAmer` يېڭىلاشلارنى ئۆزلۈكىدىن تەڭسىسىڭدا تەكشۈرۈپ، تەييار بولغاندا سىزگە خەۋەر بېرىدۇ.',
      never: 'ھەرگەز',
      justNow: 'ئەمدەلا',
      version: value => `نەشرى ${value}`,
      updateReady: count => `يېڭى يېڭىلانما تەييار (${count} ئۆزگەرتىش${count === 1 ? '' : 's'} كىرگۈزۈلگەن).`,
      lastChecked: age => `ئاخىرقى تەكشۈرۈش ۋاقىتى ${age}`,
      branchCommit: (branch, commit) => `شاخى ${branch} · كوممىت ${commit}`,
      minAgo: count => `${count} مىنۇت ئىلگىرى`,
      hoursAgo: count => `${count} سائەت ئىلگىرى`,
      daysAgo: count => `${count} كۈن ئىلگىرى`
    },
    config: {
      none: 'يوق',
      noneParen: '(يوق)',
      builtinOnly: 'ئورۇنلۇق',
      notSet: 'تەڭشەلمىگەن',
      commaSeparated: 'قىرىم بىلەن ئايرىلغان قىممەتلەر',
      loading: '`OpenAmer` تەڭشىكىنى يۈكلىەۋاتىدۇ...',
      emptyTitle: 'تەڭشەك قىلىدىغان نەرسە يوق',
      emptyDesc: 'بۇ بۆلەكتە تەڭشەشكە بولىدىغان تەڭشەك يوق.',
      failedLoad: 'تەڭشەكلەرنى يۈكلىەش مەغلۇپ بولدى',
      autosaveFailed: 'ئۆزلۈكىدىن ساقلىنىش مەغلۇپ بولدى',
      imported: 'تەڭشەك ئىمپورت قىلىندى',
      invalidJson: 'تەڭشەك `JSON` نىڭ ئىناۋەتسىزلىكى',
      keepAwakeTitle: 'كومپيۇتېرنى ئۇيغاققا قويماي تۇت',
      keepAwakeDesc:
        'ئۇزۇن ۋە يېرىم كېچەلىك ئىشلەتكەن مەزگىل تۇرۇپ، كومپيۇتېرنىڭ ئۇيغاققا كىرىشىنى توسۇڭ. ئېكران يەنىلا خۇشۇندۇرۇلىدۇ.'
    },
    credentials: {
      pasteKey: 'ئاچقۇچنى چاپلاڭ',
      optional: 'خالىغانچە',
      enterValueFirst: 'ئالدى بىلەن بىر قىممەت كىرگۈزۈڭ.',
      couldNotSave: 'ئىسپاتنى ساقلىشى مەمكىن بولمىدى.',
      remove: 'ئېلىۋېتىڭ',
      getKey: 'ئاچقۇچ ئېلىڭ',
      saving: 'ساقلاۋاتىدۇ',
      pasteLabelKey: label => `${label} ئاچارىنى چاپىڭ`
    },
    gateway: {
      cloudNoAgents: {
        before: 'بۇ ھېسابتا تېپىلمىدى. بىرنى',
        linkText: 'OpenAmer پورتالىدا قۇرۇڭ',
        after: '، ئاندىن يېڭىلاڭ.'
      },
      cloudRefresh: 'يېڭىلاش',
      cloudConnect: 'ئۇلىنىش',
      cloudConnecting: 'ئۇلىنىۋاتىدۇ…',
      cloudDiscoverFailed: 'OpenAmer Cloud ئاگېنتلىرىڭىزنى يۈكلىيەلمىدىڭ',
      cloudConnectFailed: 'بۇ ئاگېنتقا ئۇلىنالمىدىڭ',
      cloudSignInFailed: 'OpenAmer Cloud كىرىش مەغلۇ بولدى',
      cloudSignedOutTitle: 'OpenAmer Cloud دىن چىقىلدى',
      cloudSignedOutMessage: 'OpenAmer Cloud ئەملىي ساقلانمىسى تازىلاندى.',
      cloudConnectedTitle: 'ئۇلىنىلدى',
      cloudConnectedPill: 'ئۇلىنىلدى',
      cloudAgentProvisioning: 'تەييارلىنىۋاتىدۇ…',
      remoteUrlTitle: 'يىراق URL',
      remoteUrlDesc: 'يىراق داشبۇرد ئارقا سۇپىسىنىڭ ئاساسى URL ى. يول ئالدى بېقىلىدۇ، مەسىلەن /openamer.',
      probing: 'بۇ gateway نىڭ قانداق ئاپنىتىنى تەكشۈرۈۋاتىدۇ…',
      probeError: 'بۇ gateway غا تېخى يېتەلمىدىڭ. URL نى تەكشۈرۈڭ — ئۇ ئ answering ىدە ئاپنىت ئۇسۇلى كۆرۈنىدۇ.',
      signedIn: 'كىرىلدى',
      signIn: 'كىرىش',
      loading: 'تەڭرەك تەڭشىكىرى يۈكلىنىۋاتىدۇ...',
      unavailableTitle: 'تەڭرەك تەڭشىكىرىنى ئىشلىتكىلى بولمايدۇ',
      unavailableDesc: 'ئۈسكۈنە IPC كۆۋرۈكى تەڭرەك تەڭشىكىنى تەمىنلەيدۇ.',
      title: 'تەڭرەك باغلىنىشى',
      envOverride: 'مۇھىت ئۆزگەرتىشى',
      intro:
        'OpenAmer Desktop ئەپى سۈكۈتىدە ئۆزىنىڭ يەرلىك تەڭرىكىنى باشلايدۇ. بۇ ئەپنى باشقا ماشىنىدا ياكى ئىشەنچلىق پروكسي ئارقىلىدا ئىچىۋاتقان OpenAmer مۇلازىمېتىرى كونترول قىلماقچى بولغاندا يىراق تەڭرەك ئىشلىتىڭ. ئۆزىگە يىراق مېھۇشۇرنى بېرىدىغان تەڭشەك تېپىلدىكى پروفىللاردىن بىرنى تاللاڭ.',
      appliesTo: 'تەسىر قىلىدىغان ئىقتىدار',
      allProfiles: 'بارلىق پروفىللار',
      defaultConnection: 'ئۆزىگە خاس ئۆزگەرتىشى بولمىغان ھەر بىر پروفىل ئۈچۈن ئەسلى باغلىنىش.',
      envOverrideTitle: 'مۇھىت ئۆزگەرۋەنلىرى بۇ ئۈسكۈنە كېسىمنى كونترول قىلۇەردۇ.',
      envOverrideDesc:
        'تۆۋەندە ساقلانغان تەڭشەكتىن ئىشلىتىش ئۈچۈن OPENAMER_DESKTOP_REMOTE_URL ۋە OPENAMER_DESKTOP_REMOTE_TOKEN نى تەڭشەلمەڭ ياكى ئۆچۈرۈڭ.',
      modeTitle: 'ئۇلىنىش ھالىتى',
      localTitle: 'يەرلىك شەيەر',
      localDesc: 'localhost دا مەخپىي OpenAmer ئارقا سۇپا باشلاڭ. بۇ سۈكۈتتىكى ھەم ئائىلە تورىدا ئىشلەيدۇ.',
      inheritTitle: 'سۈكۈتتىكى شەيەرنى ئىشلىتىڭ',
      inheritDesc: 'بۇ پروفايلىنىڭ تەڭشىكىنى ئېلىڭ ۋە سۈكۈتتىكى ئۇلىنىشنى ئىشلىتىڭ.',
      remoteTitle: 'يەرلىكتىن باشقا شەيەر',
      remoteDesc: 'بۇ تېشتىن قېلىشنى يەرلىكتىن باشقا OpenAmer ئارقا سۇپىغا ئۇلاڭ.',
      remoteAuthHint:
        'تەڭشەنگەن شەيەرلەر OAuth ياكى ئىشلەتكۈچچە ۋە پارولنى ئىشلىتىدۇ؛ ئۆزى تەڭشەنگەن شەيەرلەر سەھىپە توكىنى ئىشلىتىشى مۇمكىن.',
      cloudTitle: 'OpenAmer بۇلۇتى',
      cloudDesc: 'OpenAmer بۇلۇتىغا بىر قېتىم كىرىڭ ۋە ھېساباتىڭىزدىكى ئاگېنتلاردىن بىرنى تاللاڭ — URL چاپلىمايدۇ.',
      cloudSignInTitle: 'OpenAmer بۇلۇتى',
      cloudSignIn: 'OpenAmer بۇلۇتىغا كىرىڭ',
      cloudSignedIn: 'OpenAmer بۇلۇتىغا كىرىلدى',
      cloudNeedsSignIn: 'ھېساباتىڭىزدىكى ئاگېنتلارنى تېپىش ئۈچۈن OpenAmer بۇلۇتىغا كىرىڭ.',
      cloudSignedInDesc: 'سىز كىرىپ بولدىڭ. تۆۋەندىكى ئاگېنتلاردىن بىرنى تاللاڭ؛ سەھىپە ئۆزلۈكىدىن يېڭىلىنىدۇ.',
      cloudAgentsTitle: 'ئاگېنتلىرىڭىز',
      cloudOrgPickerTitle: 'ئورگانىزاتسىيە تاللاڭ',
      cloudOrgSelect: 'تاللاڭ',
      cloudOrgChange: 'ئورگانىزاتسىيەنى ئالماشتۇرۇڭ',
      cloudLoadingAgents: 'ئاگېنتلىرىڭىز يېكىلىۋاتىدۇ…',
      signOut: 'چېكىش',
      authTitle: 'كىرىش تەستىقى',
      authSignedInPassword:
        'بۇ gateway ئىشلەتكۈچى نامى ۋە پارول ئىشلىتىدۇ. سىز كىرىپ بولدىڭىز؛ ئەسە تەڭزە سۈپە ئۆزلۈكىدىن يېڭىلىنىدۇ.',
      authSignedInOauth: 'بۇ gateway OAuth ئىشلىتىدۇ. سىز كىرىپ بولدىڭىز؛ ئەسە تەڭزە سۈپە ئۆزلۈكىدىن يېڭىلىنىدۇ.',
      authNeedsPassword: 'بۇ gateway ئىشلەتكۈچى نامى ۋە پارول ئىشلىتىدۇ. بۇ desktop ئەپنى ئىشلىتىش ئۈچۈن كىرىڭ.',
      tokenTitle: 'ئەسە تەڭزە توكېنى',
      tokenDesc: 'REST ۋە WebSocket زىيارىتى ئۈچۈن ئىشلەتكۈچى سۇپا توكېنى. ساقلانغان توكېنى ساقلاش ئۈچۈن بوش قوياڭ.',
      savedToken: 'ساقلاندى',
      pasteSessionToken: 'ئەسە تەڭزە توكېنىنى چاپلاڭ',
      testRemote: 'ئاشكارا تەستىش',
      saveForRestart: 'كېيىنكى قايتا قوزغىتىش ئۈچۈن ساقلاش',
      saveAndReconnect: 'ساقلاش ۋە قايتا بىلەن ئۇلىنىش',
      diagnostics: 'دىئاگنوستىكا',
      diagnosticsDesc: 'ھۆججەت باشقۇرغۇدىكى desktop.log نى ئېچىڭ — gateway قوزغالمىغاندا پايدىلىق.',
      openLogs: 'خەتەرلەرنى ئېچىش',
      incompleteTitle: 'ئاشكارا gateway تولۇق ئەمەس',
      incompleteSignIn: 'ئاشكارا URL كىرگۈزۈپ، ئاشكارا تەستىققان ئالدىن كىرىڭ.',
      incompleteToken: 'ئاشكارا URL ۋە ئەسە تەڭزە توكېنىنى كىرگۈزۈپ، ئاشكارا تەستىققان ئالدىن كىرىڭ.',
      incompleteSignInTest: 'ئاشكارا URL كىرگۈزۈپ، تەستىشتىن ئالدىن كىرىڭ.',
      incompleteTokenTest: 'ئاشكارا URL ۋە ئەسە تەڭزە توكېنىنى كىرگۈزۈپ، تەستىشتىن ئالدىن كىرىڭ.',
      sshHostPickTitle: 'SSH مېھمانى',
      sshHostPickDesc: '~/.ssh/config دىن مېھمان ئالماشنامى ياكى ئۆزى ئېنىقلىنىدۇ.',
      sshHostCustom: 'ئۆزى ئېنىقلىنىدۇ (قولدا كىرگۈزۈلىدۇ)…',
      sshUserTitle: 'ئىشلەتكۈچى',
      sshUserDesc: 'تۈردى = ~/.ssh/config ياكى ھازىرقى ئىشلەتكۈچى.',
      sshUserPlaceholder: '~/.ssh/config دىن',
      sshPortTitle: 'پورت',
      sshPortDesc: 'تۈردى = 22 ياكى ~/.ssh/config پورتى.',
      sshKeyTitle: 'كىملىك ھۆججىتى',
      sshKeyDesc: 'شەخسىي ئاچقۇچ يولى. تۈردى = ssh-agent ياكى ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer يولى (ئىختىيار)',
      sshOpenAmerPathDesc: 'يېرىكى openamer ئىجرا ھۆججىتىنىڭ تولۇق يولى. تۈردى = ئۆزلۈكىدىن بېكىتىلىدۇ.',
      sshOpenAmerPathPlaceholder: 'ئۆزلۈكىدىن بېكىتىش',
      sshTestConnection: 'SSH سىنىاش',
      sshConnect: 'ئۇلىنىش',
      sshButtonsHint: 'ساقلاش كېيىنكى قېتىمدا كۈچكە ئىگە بولىدۇ. ئۇلىنىش ھازىر قايتا ئۇلىنىدۇ.',
      sshIncompleteHost: 'ئۇلىنىشتىن بۇرۇن بىر SSH مېھمانى كىرگۈزۈڭ.',
      sshErrUnreachable: 'SSH ئارقىلىق مېھمانغا يېتەلمەدىن. مېھمان، پورت ۋە تورنى تەكشۈرۈڭ.',
      sshErrAuth:
        'SSH سىناقلىشى ئەپەندى. ئاچقۇچىڭىزنى ssh-agent ئىچىگە يۈكلەڭ (ssh-add) ياكى ~/.ssh/config دا IdentityFile بەلگىلەڭ — OpenAmer ssh نى ئۆز-ئارا تەسىرسىز ئىجرا قىلىدۇ.',
      sshErrHostKey:
        'ئاخىرقى قېتىمدىن بەرى مېھمان ئاچقۇچى ئۆزگەرگەن. بۇنىڭ كۈتۈلگەنلىكىنى تەكشۈرۈپ، ssh-keygen -R <host> نى ئىجرا قىلىپ قايتا ئۇلىنىڭ.',
      enterUrlFirst: 'ئالدى بىلەن يېرىم ئادرېسىنى كىرگۈزۈڭ.',
      restartingTitle: 'گەتوۋېي ئۇلىنىشى قايتا قوزغىتىلىۋاتىدۇ',
      savedTitle: 'گەتوۋېي تەڭشەكلىرى ساقلاندى',
      restartingMessage: 'OpenAmer Desktop ساقلانغان تەڭشەكلەر ئارقىلىق قايتا ئۇلىنىدۇ — شېل ئوچۇق قالىدۇ.',
      savedMessage: 'قايتا قوزغىتىش ئۈچۈن ساقلاندى.',
      reachableTitle: 'يېرىم گەتوۋېيغا يېتەلدى',
      signedOutTitle: 'تىزىمدىن چېكىلدى',
      signedOutMessage: 'يېرىم گەتوۋېي سەشنۇقى تازىلاندى.',
      failedLoad: 'گەتوۋېي تەڭشەكلىرىنى يۈكلەش مەغلۇپ بولدى',
      signInFailed: 'كىرىش مەغلۇپ بولدى',
      signOutFailed: 'تىزىمدىن چېكىش مەغلۇپ بولدى',
      testFailed: 'يېرىم گەتوۋېي سىنقى مەغلۇپ بولدى',
      applyFailed: 'گەتوۋېي تەڭشەكلىرىنى قوللىنىش مەغلۇپ بولدى',
      saveFailed: 'گەتوۋېي تەڭشەكلىرىنى ساقلىش مەغلۇپ بولدى',
      sshTitle: 'SSH ئارقىلىق ئۇلىنىڭ',
      sshDesc:
        'OpenAmer يېرىم ماشىنىدا SSH ئارقىلىق ئىشلەتكۈزۈلۈپ، بۇ ئەپكەغە تونېل ئارقىلىق ئۇلىنىدۇ — باشلاشقا ياكى ئۆزىڭىزنى ئېشىق قىلىشقا ھېچ نېمە كەرەك ئىستۋاتىدۇ. مېھمانغا ئىشلەتكۈزۈلگەن SSH كىلچ ئاساسىدىكى زىيارەت تەلەپ قىلىنىدۇ.',
      sshTrustHint:
        'تۇنجى قېتىم كۆرسىتىلگەن مېھمان كىلىچىغا ئىشەنچ ھەميە قىلىنىپ مۇقىملاشتۇرۇلدى؛ كېيىنكى ئۆزگىرىشلەر تەمكىن قىلىمايدۇ.',
      sshHostTitle: 'مېھمان خۇشى',
      sshHostDesc: '`user@host`، ياكى `~/.ssh/config` دىكى مېھمان بىكەتەمسى.',
      sshHostPick: 'مېھمان تاللاڭ…',
      sshErrNotInstalled:
        'يېقىن سۇپىدا OpenAmer قاچىلانمىدى. قاچىلاش ئۈچۈن `curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh` نى ئىجرا قىلىڭ ياكى OpenAmer يولىنى بەلگىلەڭ.',
      sshErrPlatform:
        'يېقىن سۇپا سۇپىسى قوللىنىلمەيدۇ. OpenAmer Desktop نىڭ SSH ھالىتى Linux، macOS ۋە Windows يېقىن سۇپىلىرىنى قوللىنىدۇ.',
      sshErrTimeout: 'SSH ئۇلىنىشنىڭ ۋاقتى تۈتتى. سۇپا يېتەرلىك بولماسلىقى ياكى ئۇخلاشتىن بولشى مۇمكىن.',
      sshErrUpdateRequired: 'Desktop SSH بىلەن ئۇلىنىشتىن بۇرۇن يېقىن سۇپىدا OpenAmer نى يېڭىلاڭ.',
      sshErrUnknown: 'SSH ئۇلىنىش مەغلۇپ بولدى.',
      profileConnection: profile =>
        `بۇ ئۇلانىش پەقەت “${profile}” ئېكتىپ پروفىل بولغاندا ئىشلىتىلýدۇ. ئۇنىڭ ئۆزگىرىشىنى ئالىپ تاشلاش ئۈچۈن «Default شتۇرنى ئىشلىتىڭ» نى تاللاڭ.`,
      cloudOrgRole: role => `رول: ${role}`,
      cloudConnectedTo: name => `${name} گە ئۇلانىلدى.`,
      cloudStatusLabel: status => `ھالىتى: ${status}`,
      signInWith: provider => `${provider} بىلەن كىرىڭ`,
      authNeedsOauth: provider =>
        `بۇ شتۇر OAuth نى ئىشلىتىدۇ. بۇ ماساۇستى پروگراممىنى رۇخسەت قىلىش ئۈچۈن ${provider} بىلەن كىرىڭ.`,
      existingToken: value => `مەۋجۇت توكېن ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} گە ئۇلانىلدى${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `ئۇلانىش مۇمكىن: ${host} (${platform}) — OpenAmer تېپىلدى`
    },
    envActions: {
      credentialActions: 'ئىسپات ھوقۇقلىرى',
      manageInKeys: 'API ئاچقۇچلىرىدا باشقۇرۇش',
      docs: 'ھۆججەتلەر',
      hideValue: 'قىممەتنى يوشۇرۇش',
      revealValue: 'قىممەتنى ئاشكەرتىش',
      replace: 'ئالماشتۇرۇش',
      set: 'بەلگىلەش',
      clear: 'تازىلاش',
      actionsFor: label => `${label} ئۈچۈن ھەرىكەتلەر`
    },
    mcp: {
      reloadFailed: 'MCP قايتا يۈكلەش مەغۇۋ بولدى',
      savedTitle: 'MCP مۇلازىمېتىرى ساقلاندى',
      newServer: 'يېڭى مۇلازىمېتىر',
      reload: 'MCP نى قايتا يۈكلەش',
      reloading: 'قايتا يۈكلەۋاتىدۇ...',
      emptyTitle: 'MCP مۇلازىمېتىرى يوق',
      emptyDesc: 'MCP قوراللىرىنى ئېچىش ئۈچۈن stdio ياكى HTTP مۇلازىمېتىرى قوشۇڭ.',
      disabled: 'چەكلەنگەن',
      editServer: 'مۇلازىمېتىرنى تەھرىرلەش',
      name: 'ئاتى',
      serverJson: 'مۇلازىمېتىر JSON ى',
      remove: 'ئۆچۈرۈش',
      saveServer: 'مۇلازىمېتىرنى ساقلاش',
      test: 'ئۇلىنىشنى سىناش',
      testing: 'سىناش...',
      testFailed: 'ئۇلىنىش مەغۇۋ بولدى',
      tabServers: 'مۇلازىمېتىرلار',
      tabCatalog: 'تىزىملىك',
      catalogLoading: 'MCP تىزىملىكى يۈكلىنىۋاتىدۇ...',
      catalogLoadFailed: 'MCP تىزىملىكى يۈكلىنىلمىدى',
      catalogEmpty: 'ھېچقانداق مۇندەرىجە ئېلېمەنتى بار.',
      catalogInstalled: 'قۇرۇلدى',
      catalogEnabled: 'قوزغىتىلدى',
      catalogNeedsInstall: 'قۇرۇشقا موھتاج',
      catalogInstall: 'ئورنىتىش',
      catalogInstalling: 'ئورنىتىلىۋاتىدۇ...',
      catalogEnvRequired: 'ئورنىتىشتىن بۇرۇن زۆرۈرلىك قىممەتلەرنى تولدۇرۇڭ.',
      statusConnecting: 'ئۇلىنىۋاتىدۇ…',
      statusNeedsAuth: 'سەپلەشكە موھتاج',
      statusError: 'خاتالىق',
      statusOff: 'تاق',
      allServers: 'بارلىق مۇلازىمېتۇرلار',
      authenticatedTitle: 'سەپلەنگەن',
      waitingForBrowser: 'تور كۆرگۈنىنى ساقلاۋاتىدۇ…',
      authenticate: 'سەپلەش',
      unsavedConnect: 'ساقلانمىدى — ئۇلىنىش ئۈچۈن mcp.json نى ساقلاڭ.',
      noOutput: 'تېخى چىقارغۇ يوق.',
      loading: 'MCP مۇلازىمېتېرلىرى يۈكلەنىۋاتىدۇ...',
      failedLoad: 'MCP سەپلىمىسىنى يۈكلىگەن بولمىدى',
      nameRequiredTitle: 'ئات تەلەپ قىلىنىدۇ',
      nameRequiredMessage: 'بۇ MCP مۇلازىمېتىرىغا تەڭشە كۇنۇڭىنى بېرىڭ.',
      objectRequired: 'مۇلازىمېتەر تەڭشىكى JSON ئوبېكت بولۇشى كېرەك',
      invalidJson: 'MCP JSON ئىناۋەتسىز',
      saveFailed: 'ساقلانمادى',
      removeFailed: 'ئالغانلىمىدى',
      gatewayUnavailableTitle: 'گەيتۋېي ئىشلىتىلمەيدۇ',
      gatewayUnavailableMessage: 'MCP نى قايتا يۈكلەشتىن بۇرۇن گەيتۋېيغا قايتا ئۇلىنىڭ.',
      reloadedTitle: 'MCP قۇراللار قايتا يۈكلەندى',
      reloadedMessage: 'يېڭى قۇرال schema لىرى يېڭى سۇڭلارغا تەسىر قىلىدۇ.',
      savedMessage: name => `${name}، MCP قايتا يۈكلەنگەندىن كېيىن كۈچكە ئىگە بولىدۇ.`,
      testOk: count => `ئۇلاندى — ${count} قورال${count === 1 ? '' : 's'} ئىشلەتكىلى بولىدۇ`,
      enableServer: name => `${name} نى ئېكتىپ قىلىڭ`,
      disableServer: name => `${name} نى ئاكتىپسىز قىلىڭ`,
      serverEnabled: name => `${name} قوزغىتىلدى — يېڭى ئولتۇرۇملاردا كۈچكە ئىگە بولىدۇ.`,
      serverDisabled: name => `${name} چەكلەندى — يېڭى ئولتۇرۇملاردا كۈچكە ئىگە بولىدۇ.`,
      toggleFailed: name => `${name} نى ئالماشتۇرۇش ئۇچراپ قالدى`,
      catalogInstallStarted: name => `${name} ئورناتىلماقتا... تۇگىغاندا يېڭى سېسىيىلەرگە قوللانىلىدۇ.`,
      catalogInstallFailed: name => `${name} نى ئورناتۇش ئۇچراپ قالدى`,
      catalogEnvPrompt: name => `${name} ئۈچۈن كىرىش ئۇچۇرلىرى كېرەك`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} قوزغىتىلدى`,
      authenticatedMessage: (server, count) => `${server}: ${count} قورال`,
      enableTool: tool => `${tool} نى ئېكتىپ قىلىڭ`,
      disableTool: tool => `${tool} نى ئاكتىپسىز قىلىڭ`
    },
    model: {
      loading: 'مودېل تەڭشىكى يۈكلىنىۋاتىدۇ...',
      appliesDesc:
        'يېڭى سەسىيەلەرگە تەسىر قىلىدۇ. ئاكتىپ چاتنى ئالماشتۇرۇش ئۈچۈن يېزغۇچتىكى مودېل تاللاپ قويۇشنى ئىشلىتىڭ.',
      provider: 'تەمىنلىگۈچى',
      model: 'مودېل',
      applying: 'ئىشلىتىلىۋاتىدۇ...',
      defaultsLabel: 'ئەسلىي تەڭشەكلەر',
      reasoning: 'تەھلىل',
      reasoningOff: 'ئۆچۈرۈلگەن',
      defaultsFailed: 'مودېلنىڭ ئەسلىي تەڭشەكلەرنى ساقلىاش ئاشكۆ بولدى',
      auxiliaryTitle: 'ياردەمچى مودېللار',
      resetAllToMain: 'ھەممىسىنى ئاساسىي مودېلغا قايتا تەڭشەش',
      auxiliaryDesc:
        'ياردەمچى ۋەزىپەلەر سۈكۈتتى بويىچە ئاساسىي مودېلدا ئىشلەيدۇ. ئەسلىي تەڭشەكنى بەكىتىش ئۈچۈن ھەر بىر ۋەزىپەگە ئايرىم مودېل بەلگىلەڭ.',
      setToMain: 'ئاساسىي مودېلغا بەلگىلەش',
      change: 'ئالماشتۇرۇش',
      autoUseMain: 'ئۆزلۈكىدىن · ئاساسىي مودېلنى ئىشلىتىش',
      providerDefault: '(تەمىنلىگۈچىنىڭ ئەسلىي تەڭشىكى)',
      fallbackAdd: 'زاپاس مودېل قوشۇش',
      fallbackEmpty: 'زاپاس مودېل يوق — ئەسلىي مودېل ئىشلىتىلىدۇ.',
      notInCatalog: 'بۇ تەمىنلىگۈچىنىڭ مودېل تىزىملىكىدە يوق — چاقىرما زاپاس مودېلغا يۆتكىلىشى مۇمكىن.',
      tasks: {
        vision: {
          label: 'كۆرۈش',
          hint: 'رەسىم تەھلىلى'
        },
        web_extract: {
          label: 'تور بېكەت چىقىرىش',
          hint: 'بەتنى خۇسلەش'
        },
        compression: {
          label: 'سۇغۇرلىتىش',
          hint: 'كۆرۈپ باقۇقنى يىغىش'
        },
        skills_hub: {
          label: 'ئىقتىدارلار مەركىزى',
          hint: 'ئىقتىدار ئىزدەش'
        },
        approval: {
          label: 'رۇخسەت بېرىش',
          hint: 'ئەقلىي ئۆزلۈكىدىن رۇخسەت بېرىش'
        },
        mcp: {
          hint: 'MCP قوراللىرىنى يۆتكەش',
          label: 'MCP'
        },
        title_generation: {
          label: 'ماۋزۇ ناملىتىش',
          hint: 'كېسىل ماۋزۇلىرى'
        },
        curator: {
          label: 'كۆرۈپ باققۇچى',
          hint: 'ئىقتىدار ئىشلىتىشىنى تەكشۈرۈش'
        }
      },
      moaDesc:
        'Mixture of Agents تەمىنلىگۈچىسى ئاستىدا مودېل سۈپىتىدە كۆرۈنىدىغان ئىسىملىك ئالدىن بېكىتىلگەن تەڭشەكلەرنى سەپلاڭ. بىرلەشتۈرگۈچى ھەرىكەت قىلغۇچى مودېل بولۇپ — ئۇ قورال ئايلانمىسىنىڭ ھەر بىر قەدىمىنى ئىجرا قىلىدۇ ۋە يۈرگۈزۈش چىقىمىنىڭ كۆپ قىسمى ئۇنىڭ تەمىنلىگۈچىسىگە ھېسابلىنىدۇ.',
      staleAux: (count, names, provider) =>
        `${count} كۆمەكچى ۋەزىپە${count === 1 ? '' : 's'} (${names}) ھالىەندا ${provider} دا ئىشلىيۋاتىدۇ، سىزنىڭ ئاساسلىق مودېلىڭىزدا ئەمەس.`,
      otherProviders: 'باشقا تەمىنەتكۈچىلەر',
      setDefault: 'ئاساسلىق قىلۇش',
      addPreset: 'ئالدىن بېكىتىلگەن تەڭشەك قوشۇش',
      addReference: 'ئاساسلىق مودېل قوشۇش',
      aggregator: 'ئاگىرەگاتور'
    },
    keys: {
      loading: 'API كۇنۇڭلىرى ۋە ئىسپاتنامىلەر يۈكلەنىۋاتىدۇ...',
      failedLoad: 'API كۇنۇڭلىرىنى يۈكلىگەن بولمىدى',
      empty: 'مۇشۇ تۈردە تېخى ھېچنېمە سەپلىمىدى.'
    },
    providers: {
      connectAccount: 'ھېسابات ئۇلىاش',
      haveApiKey: 'ئەگەر API نۇمۇرىڭىز بولسا؟',
      intro:
        'ئەشىرگە بىلەن كىرىڭ — كۆچۈرۈشكە API نۇمۇرى كەرەك ئەمەس. OpenAmer سۇپەىر يۈزلىك كىرىشنى سىز ئۈچۈن ئەپ ئىچىدىكىلا ئىجرا قىلىدۇ.',
      connected: 'ئۇلاندى',
      collapse: 'yiغىش',
      connectAnother: 'باشقا تەمىنلىگۈچى ئۇلىاش',
      otherProviders: 'باشقا تەمىنلىگۈچىلەر',
      disconnect: 'ئۇلىنىشنى بۈزۈش',
      disconnectInTerminal: 'ئۇلىنىشنى ئۈزۈش',
      removedTitle: 'ھېسابات ئېلىپ قىليندى',
      noProviderKeys: 'ئىشلەتكۈلى بولىدىغان API ئاچقۇچلىرى يوق.',
      searchKeys: 'تەمىنلىگۈچىلەرنى ئىزدەش…',
      noKeysMatch: 'ئىزدەشڭىزغا ماس كەلگەن تەمىنلىگۈچى يوق.',
      localEndpoint: {
        title: 'يەرلىك / ئىختىيارى ئېنپوينت',
        description:
          'OpenAmer نى OpenAI بىلەن ماسلىق بولغان هەر خىل ئېنپوينتقا باشلىنىڭ (Zyphra، vLLM، llama.cpp، Ollama، ئۇنىڭدىن باشقا).'
      },
      loading: 'تەمىنلىگۈچىلەر يۈكلىنىۋاتىدۇ...',
      removeConfirm: provider => `${provider} نى ئالىپ تاشلايمى؟`,
      removeExternalGeneric: provider => `${provider} ئۆزىنىڭ CLI سى ئارقىلىق باشقۇرۇلىدۇ — ئۇنى شۇ يەردىن ئۆچۈرۈڭ.`,
      removeKeyManaged: provider => `${provider} بىر API ئاچقۇچى ئارقىلىق سەپلەنگەن. ئۇنى API ئاچقۇچلىرىدىن ئۆچۈرۈڭ.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} نى ئۇلانىشنى ئۇزاتمى؟ بۇ تەرمىنالدا "${command}" نى ئىشلىتىپ، ئاڭلاشتۇرۇش ئۇچۇرلىرىنى تازىلايدۇ.`,
      removeTerminalRunning: provider => `تەرمىنالدا ${provider} ئۇلانىشنى ئۇزاتماقتا…`,
      removedMessage: provider => `${provider} ئۆچۈرۈلدى.`,
      failedRemove: provider => `${provider} نى ئالىپ تاشلاش مۇمكىن بولمادى`
    },
    sessions: {
      loading: 'ئارىللانغان سېسىونلار يۈكلىنىۋاتىدۇ…',
      archivedTitle: 'ئارىللانغان سېسىونلار',
      archivedIntro:
        'ئارىللانغان چاتلار يەن تەرىپىدە يوشۇرۇلىدۇ، ئەمما بارلىق خەتۈرلىرى ساقلىنىدۇ. چاتنى ئارىللاش ئۈچۈن يەن تەرىپىدە Ctrl/⌘-click بېسىڭ.',
      emptyArchivedTitle: 'هېچنېمە ئارىللانمىدى',
      emptyArchivedDesc: 'چاتنى بۇ يەردىن يىشىش ئۈچۈن ئارىلاڭ.',
      unarchive: 'ئارىلىنىشتىن ئېلۇش',
      deletePermanently: 'مەڭگۈلۈك ئۆچۈرۈش',
      restored: 'ئەسلىگە كەلتۈرۈلدى',
      autoArchiveTitle: 'ئاكتىپسىز چاتلارنى ئۆزلۈكىدىن ئارىلاش',
      autoArchiveDesc:
        'بىر ۋاقىتتىن بېرى تەگمەن چاتلارنى ئۆزلۈكىدىن ئارىلايدۇ. مەخپۇللانغان چاتلار ھەرگىز ئارىلانمايدۇ، ھېچنېمە ئۆچۈرۈلمەيدۇ — ئارىللانغان چاتلار پەقەت بۇ يەرگە يۆتكىلىدۇ.',
      autoArchiveDaysLabel: 'ئارىلاشتىن كېيىن',
      autoArchiveDaysUnit: 'ئاكتىپسىزلىك كۈنى',
      autoArchiveFailed: 'ئاپتوماسىي ئارخىلاشنى يېڭىلانمىدى',
      defaultDirTitle: 'ئەسلى پروجېكت مۇندەرىجىسى',
      defaultDirDesc:
        'يېڭى سېسلار باشقا مۇندەرىجە تاللانمىسا بۇ پۇكتىدا باشلىنىدۇ. ئۆي مۇندەرىجىسىنى ئىشلىتىش ئۈچۈن تەڭرىكى قىلماسلىقىڭىز.',
      defaultDirUpdated: 'ئەسلى پروجېكت مۇندەرىجىسى يېڭىلاندى — ئۈنۈمى ئۈچۈن يېڭى چات (Ctrl/⌘+N) باشلاڭ',
      change: 'ئالماشتۇر',
      choose: 'تاللا',
      clear: 'تازىلا',
      notSet: 'تەڭرىكى قىلىنمىغان',
      failedLoad: 'ئارخىلاشقان سېسلارنى يۈكلىيەلمىدى',
      unarchiveFailed: 'ئارخىلاشقاننى ئارخىلاشتۇرۇش ئەڭگە چەقدى',
      deleteFailed: 'ئۆچۈرۈش ئەڭگە چەقدى',
      updateDirFailed: 'ئەسلى مۇندەرىجىنى يېڭىلانمىدى',
      clearDirFailed: 'ئەسلى مۇندەرىجىنى تازىلانمىدى',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" نى ھەمىشಲಿك ئۆچۈرۈڭمى؟ بۇنى قايتا ئەسلىتگىزەلمەيدۇ.`,
      defaultsTo: label => `ئاساسلىق تۇرلۇقى ${label}.`
    },
    toolsets: {
      loadingConfig: 'سەپلەشنى يۈكلىەۋاتىدۇ',
      savedTitle: 'ئىسپات ساقلاندى',
      removedTitle: 'ئىسپات ئۆچۈرۈلدى',
      set: 'بەلگىلە',
      notSet: 'تەڭرىكى قىلىنمىغان',
      selectedTitle: 'تەمىنلىگۈچى تاللاندى',
      failedLoad: 'ئىقتىدار سەپلىمىسىنى يۈكلىيەلمىدى',
      webCapabilityUnset: 'تەڭشەلمىگەن',
      webUseForSearch: 'ئىزدۇش ئۈچۈن ئىشلىتىلىدۇ',
      webUseForExtract: 'ئېقىستىرۇش ئۈچۈن ئىشلىتىلىدۇ',
      webUsedForSearch: 'ئىزدۇش ئارقا سۇپىسى',
      webUsedForExtract: 'ئېقىستىرۇش ئارقا سۇپىسى',
      loadingModels: 'مودېل كاتالوغى يۈكلىنىۋاتىدۇ...',
      modelSectionTitle: 'مودېل',
      modelInUse: 'ئىشلىتىلىۋاتىدۇ',
      modelDefault: 'سۈكۈتتىكى',
      modelInactiveHint: 'مودېلنى ئۆزگەرتىش ئۈچۈن ئاۋۋالدىن بۇ ئارقا سۇپىنى تاللاڭ.',
      modelSelectedTitle: 'مودېل تاللاندى',
      terminalBackend: {
        sectionTitle: 'ئىجرا قىلىش ئارقا سۇپىسى',
        loading: 'ئىجرا قىلىش ئارقا سۇپىلىرى تەكشۈرۈلۋاتىدۇ…',
        failedLoad: 'تېرمىنال ئارقا سۇپىلىرىنى يۈكلىگەن بولمىدى',
        ready: 'تەييار',
        needsSetup: 'تەڭشەش قىلىش كېرەك',
        unavailable: 'ئىشلىتىلمەيدۇ',
        inUse: 'ئىشلىتىلىۋاتىدۇ',
        selectedTitle: 'ئارقا سۇپا تاللاندى',
        needsSetupHint: 'ھازىر بۇ ئارقا سۇپىنى تاللايالايسىز — تەڭشەش تاماملانغۇچە ھەرپەتلىرى ئىشلەيدۇ.',
        selectedMessage: backend =>
          `تېرمىنال بۇيروقلىرى ئەمدى ${backend} ئارقىلىق ئىشلىيىدۇ. بۇ يېڭى سېسىيىلارغا قوللىنىلىدۇ.`,
        failedSelect: backend => `${backend} نى تاللاش مەغلۇپ بولدى`
      },
      noProviderOptions:
        'بۇ ئىقتىدارلار توپىنىڭ تەمىنلىگۈچ تاللاش يۈزى يوق — قوزغاتالسىڭىز، ھازىرقى تەڭكىڭىز بىلەن ئىشلەيدۇ.',
      noProviders: 'ھازىر بۇ ئىقتىدارلار توپى ئۈچۈن تەمىنلىگۈچلەر ئىستېمال قىلىنمىغان.',
      ready: 'تەييار',
      needsSignIn: 'كىرىش ئېھتىياج',
      needsSetup: 'تەڭشەش ئېھتىياج',
      openamerIncluded: 'OpenAmer ئابونۇمۇچىلىكىغا قوشۇلغان — ئاكتىپلاشتۇرۇش ئۈچۈن OpenAmer پورتالىغا كىرىڭ.',
      openamerAuthNeededTitle: 'OpenAmer پورتالىغا كىرىڭ',
      openamerAuthSignIn: 'كىرىڭ',
      openamerAuthDoneTitle: 'OpenAmer پورتالى ئۇلاندى',
      openamerAuthDoneMessage: 'ئابونۇمۇچىلىك ئارقا تەمىنلىگۈچلىرىڭىز ھازىر ئاكتىپ.',
      openamerAuthFailed: 'OpenAmer پورتالىغا كىرىش تاماملانمىدى',
      noApiKeyRequired: 'API ئاچقۇچى تەلەپ قىلىنمايدۇ.',
      postSetupInstalledHint: 'ئى نصىب قىلىندى. خاتالىق بولسا، تەڭشەشنى قايتا ئىجرا قىلىڭ.',
      postSetupRun: 'تەڭشەشنى ئىجرا قىلىڭ',
      postSetupRerun: 'تەڭشەشنى قايتا ئىجرا قىلىڭ',
      postSetupInstalled: 'ئى نصىب قىلىندى',
      postSetupRunning: 'ئى نصىب قىلىنىۋاتىدۇ…',
      postSetupStarting: 'باشلىنىۋاتىدۇ…',
      postSetupCompleteTitle: 'تەڭشەش تاماملدى',
      postSetupErrorTitle: 'خاتالىقلار بىلەن تاماملدى',
      savedMessage: key => `${key} يېڭىلاندى.`,
      removedMessage: key => `${key} ئۆچۈرۈلدى.`,
      failedSave: key => `${key} نى ساقلاش ئۇچراپ قالدى`,
      failedRemove: key => `${key} نى ئالىپ تاشلاش ئۇچراپ قالدى`,
      failedReveal: key => `${key} نى كۆرۈنۈشگە كەلتۈرۈش ئۇچراپ قالدى`,
      removeConfirm: key => `${key} نى .env دان ئالىپ تاشلايمى؟`,
      selectedMessage: provider => `${provider} ھازىر ئاكتىپ.`,
      failedSelect: provider => `${provider} نى تاللاش ئۇچراپ قالدى`,
      openamerAuthNeededMessage: provider =>
        `${provider} ساقلاندى، ئەمما OpenAmer تور بېتىگە كىرمىگۈچە ئاكتىپلانمايدۇ.`,
      postSetupHint: step =>
        `بۇ بېكىند بىر قېتىم ئورناتىشنى تەلەپ قىلىدۇ (${step}). بۇ ماشىنىدا ئىشلەيدۇ — بىر نەچە مىنۇت ۋاقىت ئېلىشى مۇمكىن.`,
      postSetupCompleteMessage: step => `${step} ئورنىتىلدى.`,
      postSetupErrorMessage: step => `${step} لوگىنى تەكشۈرۈڭ.`,
      postSetupFailed: step => `${step} تەڭشىكىنى ئىجرا قىلىش مەغلۇپ بولدى`,
      webSearchActive: backend => `ئىزدەش: ${backend}`,
      webExtractActive: backend => `چىقىرىش: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} ھازىر تور ${capability} نى بىر تەرەپ قىلىدۇ.`,
      failedSelectCapability: provider => `${provider} نى تەڭشەش مەغلۇپ بولدى`,
      modelCount: count => `${count} مودېلى${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} يېڭى سۆھبەتلەرگە قوللىنىلىدۇ.`,
      failedSelectModel: model => `${model} نى تاللاش مەغلۇپ بولدى`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'ئىختىيارىي ئاخىر نۇقتىلار',
      delete: 'ئاخىر نۇقتىنى ئۆچۈرۈش',
      emptyTitle: 'ئىختىيارىي ئاخىر نۇقتا يوق',
      emptyDesc: 'تۆۋەندە OpenAI غا ماس كېلىدىغان ئاخىر نۇقتا قوشۇڭ.',
      providerId: 'تەمىنلىگۈچى ID',
      endpointUrl: 'ئاخىر نۇقتا URL',
      defaultModel: 'سۈكۈتتىكى مودېل',
      apiKey: 'API ئاچقۇچى',
      useForNewChats: 'يېڭى سۆھبەتلەرگە ئىشلىتىش',
      discover: 'مودېللارنى بايقال',
      newEndpoint: 'يېڭى ئېندپوينت'
    },
    computerUse: {
      checking: 'كومپيوتېر ئىشلىتىش ھالىتى تەكشۈرۈلەۋاتىدۇ…',
      installHint: 'بۇ ماشىنىنى كونترول قىلىش ئۈچۈن تۆۋەندىكى cua-driver نى ئورنىتىڭ.',
      screenRecording: 'ئېكران خاتىرىلەش',
      driverHealth: 'كونترولچىنىڭ ساغلاملىقى',
      ready: 'كومپيوتېر ئىشلىتىش تەييار. ئاگېنتتىن بىر ئەپنى تۇتۇپ بەزە كۆرسىتىشنى تەلەپ قىلىڭ.'
    },
    uninstall: {
      dangerZone: 'خەتەرلىك رايون',
      confirm: 'ئورنۇتمايدىغانلىقنى جەزملەش',
      action: 'OpenAmer نى ئورنۇتمايدىغانلىق',
      guiTitle: 'پەقەت Chat GUI نى ئورنۇتمايدىغانلىق',
      guiDesc: 'بۇ ئۈسكۈنە ئەپىنى ئېلىۋېتىڭ. OpenAmer ئاگېنتى، سەپلىڭىز ۋە سۆھبەتلىرىڭىز قالغاچە قالىدۇ.',
      guiConsequence: 'ئۈسكۈنە Chat GUI سى (بۇ ئەپ ۋە ئۇنىڭ سانلىق مەلۇماتلىرى)',
      liteTitle: 'GUI ۋە ئاگېنتنى ئورنۇتمايدىغانلىق، سانلىق مەلۇماتلىرىم قالغۇچە',
      liteDesc:
        'ئەپ ۋە OpenAmer ئاگېنتىنى ئېلىۋېتىڭ، ئەمما كېيىن قايتا ئورنىتىش ئۈچۈن سەپ، سۆھبەت ۋە مەخپىي نومۇرلارنى ساقلاپ قالىڭ.',
      liteConsequence: 'Chat GUI ۋە OpenAmer ئاگېنتى (سەپ، سۆھبەت ۋە مەخپىي نومۇرلار ساقلىنىدۇ)',
      fullTitle: 'ھەممە نى ئورنۇتمايدىغانلىق',
      fullDesc:
        'ئەپ، ئاگېنت ۋە بارلىق ئىشلەتكۈچى سانلىق مەلۇماتلىرى - سەپ، سۆھبەت، خىستە قىلىنغان ۋەزىپە، مەخپىي نومۇرلار، خاتىرە - نى ئېلىۋېتىڭ.',
      fullConsequence: 'ھەممە نى - Chat GUI، OpenAmer ئاگېنتى ۋە بارلىق سەپ، سۆھبەت، مەخپىي نومۇر ۋە خاتىرىڭىز'
    },
    billingUi: {
      threshold: 'بوسغا',
      thresholdAria: 'ئاپتوماتىك تولدۇرۇش بوسغىسى',
      reloadTo: 'قايتا تولدۇرۇش سۈپىسىگە',
      reloadToAria: 'ئاپتوماتىك تولدۇرۇش قايتا تولدۇرۇش سۈپىسى',
      turnOffQuestion: 'ئاپتوماتىك تولدۇرۇشنى تاقايمىز؟',
      turnOff: 'تاقاش',
      disable: 'چەكلەش',
      openVerification: 'دەلىللەش بېتىنى ئېچىش',
      dismiss: 'تاقاش',
      waiting: 'دەلىللەش ئۇلىنىشىنى ساقلاۋاتىدۇ…',
      verifyToContinue: 'داۋاملاشتۇرۇش ئۈچۈن دەلىللەڭ',
      openPortal: 'پورتالنى ئېچىش',
      currentPlan: 'نۆۋەتتىكى پىلان',
      scheduled: 'پىلانلانغان',
      downgrade: 'تۆۋەنلىتىش',
      backToBilling: 'تۆلەمگە قايتىش',
      plans: 'پىلانلار',
      noPlans: 'ھازىر ئالماشتۇرغىلى بولىدىغان پىلان يوق.',
      tryAgain: 'قايتا سىناش'
    },
    memoryProvider: {
      loadFailed: error => `خاتىرە تەمىنلىگۈچىسىنىڭ تەڭشەكلىرى يۈكلەنەلمىدى: ${error}`,
      retry: 'قايتا سىناش',
      loading: 'خاتىرە تەمىنلىگۈچى تەڭشەكلىرى يۈكلىنىۋاتىدۇ...',
      settingsTitle: label => `${label} تەڭشەكلىرى`,
      pillSet: label => `${label} تەڭشەلدى`,
      pillUnset: label => `${label} تەڭشەلمىدى`,
      fullConfig: 'تولۇق سەپلىمە…'
    }
  },
  skills: {
    tabSkills: 'ئىقتىدارلار',
    tabToolsets: 'ئۇسكۇنىلار',
    tabHub: 'Hub نى بېقىش',
    all: 'ھەممىسى',
    searchSkills: 'ئىقتىدارلارنى ئىزدەش...',
    searchToolsets: 'ئۇسكۇنىلارنى ئىزدەش...',
    refresh: 'ئىقتىدارلارنى يېڭىلاش',
    refreshing: 'ئىقتىدارلار يېڭىلىنىۋاتىدۇ',
    loading: 'ئىقتىدارلار يۈكلىنىۋاتىدۇ...',
    noSkillsTitle: 'ئىقتىدار تېپىلمىدى',
    noSkillsDesc: 'تېخىمۇ كېڭرىكىدىكى ئىزدەش ياكى باشقا تۈرنى تاللاڭ.',
    noToolsetsTitle: 'ئۇسكۇنىلار توپى تېپىلمىدى',
    noToolsetsDesc: 'تېخىمۇ كېڭرىكىدىكى ئىزدەش سۈزىنى ئىشلىتىڭ.',
    noDescription: 'چۈشەندۈرۈش يوق.',
    configured: 'تەڭشەنگەن',
    needsKeys: 'ئاچقۇچلار كېرەك',
    visionModelHint:
      'كۆرۈش ئىقتىدارى ياردەمچى مودېل تەڭشىكىڭىزنى ئىشلىتىدۇ — رەسىم قوبۇل قىلىدىغان مودېل شۇ يەردە تاللىنىدۇ، ھەر بىر تەمىنلىگۈچى بويىچە ئەمەس.',
    visionModelLink: 'تەڭشەك → مودېللار بۆلۈمىدىن كۆرۈش مودېلىنى تاللاڭ',
    skillsLoadFailed: 'ئىقتىدارلارنى يۈكلەش مەغلۇپ بولدى',
    toolsetsRefreshFailed: 'قورال توپلىرى يېڭىلانمىدى',
    skillEnabled: 'ئۇنۇم قوزغىتىلدى',
    skillDisabled: 'ئۇنۇم چەكلەندى',
    toolsetEnabled: 'قورال توپى قوزغىتىلدى',
    toolsetDisabled: 'قورال توپى چەكلەندى',
    sortMostUsed: 'ئەڭ كۆپ ئىشلىتىلگەن',
    sortMostUsedDesc: '↓ ئەڭ كۆپ ئىشلىتىلگەن',
    sortLeastUsedAsc: '↑ ئەڭ ئاز ئىشلىتىلگەن',
    enableAll: 'ھەممىسىنى قوزغىتىش',
    disableAll: 'ھەممىسىنى چەكلەش',
    disableUnused: 'ئىشلىتىلمىغانلارنى چەكلەش',
    bulkNoChange: 'ئۆزگىرىتىدىغان نەرسە يوق.',
    provenance: {
      agent: 'ئۆگىنىلگەن',
      bundled: 'ئىچكى',
      hub: 'مەركىزى'
    },
    changesApplyNewSessions: 'ئۆزگىرىشلەر يېڭى ئېسىسلاردا كۈچكە ئىگە بولىدۇ.',
    skillUpdated: 'ئۇنۇم يېڭىلاندى',
    edit: 'تەھرىرلەش',
    archive: 'ئارشېۋ',
    skillArchivedTitle: 'تېخنىك ئ archiving',
    skillArchivedMessage: '`openamer curator restore` ئارقىلىق ئەسلىگە كەلتۈرۈلىدۇ.',
    hub: {
      searchPlaceholder: 'تېخنىك مەركىزىنى ئىزدەش',
      search: 'ئىزدەش',
      searching: 'ئىزدەۋاتىدۇ...',
      connectingHubs: 'تېخنىك مەركىزلىرىغا ئۇلىنىۋاتىدۇ...',
      connectedHubs: 'ئۇلانغان مەركىزلىر:',
      featured: 'ئالاھىدە تېخنىكلەر',
      landingHint:
        'رەسمىيى پۈتۈنلەشتۈرگۈ، GitHub ۋە جەمئەيەت مەنبەلىرىدىكى ئورنىتىلىدىغان تېخنىكلەرنى كۆرۈش ئۈچۈن مەركىزنى ئىزدەڭ.',
      noResults: 'مەركىزدە مۇناسىۋەتلىك تېخنىك تېپىلمىدى.',
      installed: 'ئورنىتىلدى',
      install: 'ئورنىتىش',
      installing: 'ئورنىتىۋاتىدۇ...',
      uninstall: 'ئې removal قىلىش',
      uninstalling: 'ئې removal قىلىۋاتىدۇ...',
      updateAll: 'ئورنىتىلغاننى يېڭىلاش',
      updating: 'يېڭىلاۋاتىدۇ...',
      preview: 'ئالدىن كۆرۈش',
      scan: 'تەكشۈرۈش',
      scanning: 'تەكشۈرۋاتىدۇ...',
      close: 'تاقاش',
      files: 'ھۆججەتلەر',
      noReadme: 'بۇ ئىقتىداردا SKILL.md نىڭ ئالدىن كۆرۈشى يوق.',
      trust: {
        builtin: 'ئىشلەپچىقىرىلغان',
        trusted: 'ئىشەنچلىك',
        community: 'مەھەللە'
      },
      verdictSafe: 'بىخەتەر',
      verdictCaution: 'ئېھتىيات',
      verdictDangerous: 'خەتەرلىك',
      policyAllow: 'قاچىلاشقا يول قويۇلدى',
      policyAsk: 'قاچىلاشتىن بۇرۇن تەكشۈرۈڭ',
      policyBlock: 'سىياسەت بويىچە قاچىلاش توختىتىلدى',
      noFindings: 'بىخەتەرلىك تەكشۈرۈشىدىن مەسىلە تېپىلمىدى.',
      updateStarted: 'قاچىلانغان ئىقتىدارلار يېڭىلىنىۋاتىدۇ...',
      actionFailed: 'ئىقتىدار مەشغۇلاتى مەغلۇپ بولدى',
      actionLog: 'مەشغۇلات خاتىرىسى',
      loadFailed: 'ئىقتىدار مەركىزىنى يۈكلىك مەغلۇپ بولدى',
      previewFailed: 'ئىقتىدارنىڭ ئالدىن كۆرۈشى مەغلۇپ بولدى',
      scanFailed: 'بىخەتەرلىك سىمىلىشى مەغلۇپ بولدى',
      searchFailed: 'مەركەز ئىزدەش مەغلۇپ بولدى',
      resultCount: (count, ms) => `${count} نەتىجە${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ۋاقىت تۇگادى: ${sources}`,
      findings: count => `${count} بايقاش${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ئورنىتىلىۋاتىدۇ...`,
      uninstallStarted: name => `${name} ئالىۋېتىۋاتىدۇ...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} قورال توپلىمى قوزغىتىلدى`,
    configureToolset: label => `${label} نى سەپلاڭ`,
    toggleToolset: label => `${label} قوراللار توپىنى ئالماشتۇرۇش`,
    appliesToNewSessions: name => `${name} يېڭى سۆھبەتلەرگە قوللىنىلىدۇ.`,
    failedToUpdate: name => `${name} نى يېڭىلاش مەغلۇپ بولدى`,
    sortAlpha: 'ئا–يە',
    bulkUpdated: count => `يېڭى سۆھبەتلەر ئۈچۈن ${count} ${count === 1 ? 'item' : 'items'} يېڭىلاندى.`,
    usageCount: count => `${count} مەৰتە ئىشلىتىلدى`,
    emptyNoneFound: noun => `${noun} تېپىلمىدى`,
    emptyNothingMatches: query => `“${query}” بىلەن ئۇشىشىدىغان ھېچ بىر نەرسە يوق.`,
    emptyNoneAvailable: noun => `ھالىيا ${noun} مەۋجۇد ئەمەس.`,
    tabPlugins: 'پلۇگىنلەر',
    searchPlugins: 'پلۇگىنلەرنى ئىزدىك...',
    pluginsCount: n => `${n} قىستۇرما`,
    pluginsEmptyTitle: 'پلۇگىن tapylىمىدى',
    pluginsEmptyDesc:
      'يۇقىرىدىكى Git رېپوزىتارىياسىدىن بىرini ئورنىتىڭ — ئاجэنت پلۇگىنلىرى فعال قىلىنغۇنچە ئىشلەمەيدۇ.',
    pluginsNoMatch: 'بۇ ئىزدىككە ھېچقانداق پلۇگىن ئۇپىسسىز',
    pluginsLoadFailed: 'پلۇگىنلەرنى يۈكلەپ بولمىدى',
    pluginsInstall: 'قاچىلا',
    pluginsInstallOk: name => `پلۇگىن "${name}" ئورنىتىلدى`,
    pluginsInstallFailed: 'ئورنىتىش ئۇچرىدى',
    pluginsInstallPlaceholder: 'ئېگىلۈچى/رېپو ياكى https://github.com/owner/repo',
    pluginsRescan: 'قايتا سىناش',
    pluginsRescanFailed: 'قايتا سىناش ئۇچرىدى',
    pluginsStatusDisabled: 'پائالسىز',
    pluginsStatusEnabled: 'پائال',
    pluginsSearchFailed: 'GitHub ئىزدىكىشى ئۇچرىدى',
    pluginsDiscoverAction: query => `GitHub دا "${query}" نى ئىزدىك`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin بەلگىلەنگەن رېپوزىتورىيەلىرى «${query}» ئۈچۈن`,
    pluginsDiscoverEmpty: query =>
      `GitHub دا "${query}" بىلەن بىر شىيۇق يوق — ئىزدىك پەقەت openamer-plugin تېمىسىغا ئىگە رېپوزىتارىيالارنى تابات، ۋە تەستىقلانمىغان GitHub ئىزدىكىشى چېكلەنگەن. يۇقىرىغا توغرا ئېگىلۈچى/رېپونى ئورنىتىڭ.`,
    pluginsStatusInactive: 'پائالسىز',
    pluginsToggleFailed: 'پلۇگىن ھالىتىنى ئۆزگىرتىپ بولمىدى'
  },
  starmap: {
    title: 'ئەستادامە گرافىكى',
    close: 'ئەستادامە گرافىكىنى تاقاش',
    refresh: 'يېڭىلاش',
    memory: 'ئەستادامە',
    filterAll: 'ھەممىسى',
    filterUsed: 'ئىشلىتىلدى',
    filterLearned: 'ئۆگىنىلدى',
    viewGraph: 'گرافىك',
    loadFailed: 'ئەستادامە گرافىكىنى يۈكلىيەلمىدى',
    loading: 'يۈكلىنىۋاتىدۇ…',
    emptyTitle: 'تېخى ئەمەس ئۆگىنىلدى',
    emptyDesc: 'OpenAmer سىزنىڭ ئىشىڭىز ئۈچۈن كەسىپلەر ۋە ئەستادامىلەرنى شەكىللەندۈرگەندە، ئۇلار بۇ يەردە كۆرۈلىدۇ.',
    share: 'خەرىتەنى ھەمبەھىرلەش',
    shareHint:
      'بۇ خەرىتەنى ھەمبەھىرلەش ئۈچۈن كودنى كۆچۈرۈڭ ياكى يۈكلىمەك ئۈچۈن چاپقا قوشۇڭ. بۇ پەقەت تەڭداشنى ئىگىلەيدۇ، سىزنىڭ ئەستادامە ياكى كەسىپ ماتونىڭىزنى ئەمەس.',
    shareTitle: 'خەرىتەنى كىرگۈزۈش / چىقىرىش',
    sharePlaceholder: 'خەرىتە كودىنى چاپقا قوشۇڭ…',
    copy: 'خەرىتە كودىنى كۆچۈرۈش',
    copied: 'كۆچۈرۈلدى!',
    importMap: 'خەرىتە كىرگۈزۈش',
    importBtn: 'يۈكلەش',
    importEmpty: 'خەتە كودىنى چاپلاپ يۈكلىڭ.',
    importedBadge: 'ئىمپورت قىلىنغان خەتە',
    resetToMine: 'مېنىڭ خەتمە قايتىش',
    subtitle: (nodes, clusters) => `${nodes} بىلىملىرى ${clusters} سەھىپە بويىچە`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} بار خەرىتە يۈكلەندى.`
  },
  agents: {
    close: 'ئاگېنتلارنى تاقاش',
    title: 'تەرەخ ياشاش',
    subtitle: 'ھازىرقى نۇزتە ياشاۋاتقان قوشۇمچە ئاگېنتلارنىڭ پائالىيىتى.',
    emptyTitle: 'ياشاۋاتقان قوشۇمچە ئاگېنت يوق',
    emptyDesc: 'نۇزتا خىزمەت تەلتەپ قىلغاندا، بالىق ئاگېنتلار پائالىيەتلىرىنى بۇ يەرگە كۆرسىتىدۇ.',
    running: 'ئىجرا قىلىۋاتىدۇ',
    failed: 'ئەڭگۈملۈككە ئۇگرىدى',
    done: 'تاماملاندى',
    streaming: 'ئېقىلىۋاتىدۇ',
    files: 'ھۆججەتلەر',
    ageNow: 'ھازىر',
    moreFiles: count => `+${count} تىن فایل كۆپ`,
    delegation: index => `ۋېكىللىك ${index}`,
    workers: count => `${count} ئىشچى`,
    workersActive: count => `${count} ئاكتىپ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ئاكتىپ`,
    failedCount: count => `${count} مەغلۇپ بولدى`,
    toolsCount: count => `${count} قورال`,
    filesCount: count => `${count} ھۆججەت`,
    updatedAgo: age => `يېڭىلاندى ${age}`,
    ageSeconds: seconds => `${seconds} سېكۇنت ئىلگىرى`,
    ageMinutes: minutes => `${minutes} مىنۇت ئىلگىرى`,
    ageHours: hours => `${hours} سائەت ئىلگىرى`,
    ageDays: days => `${days} كۈن ئىلگىرى`,
    durationSeconds: seconds => `${seconds} سېكۇنت`,
    durationMinutes: (minutes, seconds) => `${minutes} مىنۇت ${seconds} سېكۇنت`,
    tokens: value => `${value} توكېن`
  },
  commandCenter: {
    close: 'بۇيرۇق مەركىزىنى تاقاش',
    paletteTitle: 'بۇيرۇق تېلتەكىپى',
    back: 'قايتىش',
    searchPlaceholder: 'سېسسيە، كۆرۈنۈش ۋە ئەسەللەرنى ئىزدەش',
    goTo: 'غا بېرىش',
    goToSession: 'سېسسيەغا بېرىش',
    branches: 'تارماقلار',
    commands: 'بۇيرۇقلار',
    commandCenter: 'بۇيرۇق مەركىزى',
    appearance: 'كۆرۈنۈش',
    settings: 'تەڭشەكلەر',
    changeTheme: 'تېمىنى ئۆزگەرتىش',
    changeColorMode: 'رەڭ ھالىتىنى ئۆزگەرتىش…',
    pets: {
      title: 'ئاياغلار',
      placeholder: 'ئاياغلارنى ئىزدەش…',
      loading: 'petdex گەلەرىنى يۈكلىەۋاتىدۇ…',
      error: 'petdex گەلەرىگە يېتەلمىدى.',
      staleBackend: 'ئاياغلارنى ئىشلىتىش ئۈچۈن OpenAmer نى قايتا باشلاڭ — ئارقا سۇپا بۇ ئىقتىداردىن بۇرۇن.',
      empty: 'ماس كېلىدىغان ئۆي ھايۋانلىرى يوق.',
      turnOff: 'تاقاش',
      turnOn: 'ئېچىش',
      installed: 'ئورنىتىلدى',
      generatedTag: 'ھاسىل قىلىندى',
      adoptFailed: 'بۇ ئاياغنى قوبۇل قىلالمىدى.',
      toggleFailed: 'ئاياغنىڭ ھالىتىنى ئالماشتۇرالمىدى.',
      noneAvailable: 'تەمىنلىنگەن ئاياغ يوق — ئورنىتىش ئۈچۈن تۆۋەندىكىلەردىن بىرىنى تاللاڭ.'
    },
    generatePet: {
      title: 'بىر مۇلازىمەت ھاۋۋانى تۈرۈڭ',
      placeholder: 'تۈرۈش ئۈچۈن بىر ھاۋۋان تەسىرلاڭ…',
      promptHint: 'تەسىرلاۋىڭىنى كىرگۈزۈپ، تۆت خىل كۆرۈنۈش نىڭىنى تۈزەش ئۈچۈن Enter بېسىڭ.',
      readyHint: 'تەسىرلاۋىڭىڭىدىن تۆت خىل كۆرۈنۈش تۈزەش ئۈچۈن Enter بېسىڭ.',
      generate: 'تۈرۈڭ',
      generating: 'تۈرۈلۈۋاتىدۇ…',
      retry: 'قايتا سىناڭ',
      hatch: 'چىقمىڭ',
      spawning: 'پەيد بولۇۋاتىدۇ…',
      hatching: 'مۇلازىمەت ھاۋۋانىڭىز چىقىۋاتىدۇ…',
      hatchingSub: 'ئۇنى ھاياتقا ئەۋەتۈۋاتىدۇ…',
      hatched: 'ئۇ چىقتى!',
      hatchComposing: 'ئۇنى بىرلەشتۈرۈۋاتىدۇ…',
      hatchSaving: 'ئاز قالدى…',
      namePlaceholder: 'مۇلازىمەت ھاۋۋانىڭىزغا ئات قويۇڭ',
      staleBackend: 'مۇلازىمەت ھاۋۋانلىرى تۈرۈش ئۈچۈن `OpenAmer` نى يېڭىلاڭ.',
      backgroundHint: 'بۇنى تاقاپ بولسىڭىز بولىدۇ — تاماملانغاندا `OpenAmer` سىزگە خەۋەر بېرىدۇ.',
      slowProviderHint: 'بۇغۇچ نەچچە مىنۇت كېتىشى مۇمكىن',
      remix: 'ئۆزگەرتىپ قايتا تۈزەڭ',
      remixConfirmTitle: 'بۇ كۆرۈنۈشنى ئۆزگەرتىپ قايتا تۈزمەمسىز؟',
      remixConfirmBody: 'بۇ، مەزكۇرنى مەقسەد قىلىپ يېڭى نۇسخا ھەممىسىنى ھاسىل قىلىدۇ. بۇ نەچچە مىنۇت كېتىشى مۇمكىن.',
      genericError: 'ھاسىل قىلىش مەغلۇپ بولدى — قايتا سىناڭ ياكى تەكلىپ قىلىڭ.',
      referenceImageTooLarge: 'ئىشارەت رەسىمى ھەمىشە. 16 MB دىن كېچەك ھەSIZE ئىشلىتىڭ.',
      referenceImageInvalid: 'بۇ ئىشارەت رەسىمىنى ئوقۇپ بولمىدى. PNG، JPG، WebP ياكى GIF تەكلىپ قىلىڭ.',
      adopt: 'قۇبۇل قىلىش',
      startOver: 'قايتا باشلاش',
      hatchRow: (_state, done, total) => `رامكا سىزىلىۋاتىدۇ: ${done} / ${total}…`
    },
    installTheme: {
      title: 'تېمىنى ئورنىتىش…',
      pageTitle: 'تېمىنى ئورنىتىش',
      placeholder: 'VS Code Marketplace ئىزدەش...',
      loading: 'Marketplace ئىزدەۋاتىدۇ...',
      error: 'Marketplace غا يېتەلمىدى.',
      empty: 'ئوخشىاش تېمىلار تېپىلمىدى.',
      install: 'ئورنىتىش',
      installing: 'ئورنىتىلىۋاتىدۇ...',
      installed: 'ئورنىتىلدى',
      installs: count => `${count} قېتىم قاچىلانغان`
    },
    settingsFields: 'تەڭشەك مەيدانى',
    mcpServers: 'MCP مۇلازىمېتىرلىرى',
    archivedChats: 'ئارقىلغان چاتلىرى',
    sections: {
      maintenance: 'ساتلىق',
      sessions: 'سەنسلار',
      system: 'سىستېما',
      usage: 'ئىشلىتىش'
    },
    sectionDescriptions: {
      maintenance: 'دىئاگنوستىكا، زاپاس، كۇراسۋاتور ۋە ئېرىتە ساقلانغان سانلىق مەلۇماتلىرى',
      sessions: 'سېسسيەلەرنى ئىزدەش ۋە باشقۇرۇش',
      system: 'ھالىتى، خاتىرىلەر ۋە سىستېما ئەمەللىرى',
      usage: 'توكن، چىقىملار ۋە ماھىرىيەت ئاشلىقىنىڭ ئۆزگىرىشى'
    },
    nav: {
      newChat: {
        title: 'يېڭى سېسسيە',
        detail: 'يېڭى سېسسيە باشلاش'
      },
      settings: {
        title: 'تەڭشەكلەر',
        detail: 'OpenAmer مە/desktop نى تەڭشەكلىش'
      },
      skills: {
        title: 'ئىقتىدارلار',
        detail: 'ماھىرىيەتلەر، قوراللىقلار ۋە MCP مۇلازىمېتىرلىرى'
      },
      messaging: {
        title: 'ئۇندەش',
        detail: 'Telegram، Slack، Discord ۋە باشقا ئۇندەش مۇلازىمەتلىرىنى تەڭشەكلىش'
      },
      artifacts: {
        title: 'بۇرەنمىلەر',
        detail: 'ھاسىل قىلىنغان چىقىملارنى كۆرۈش'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'سېسسيە تاختىسى',
        detail: 'سېسسيەلەرنى ئىزدەش، مەخپىيەتلىك ۋە باشقۇرۇش'
      },
      system: {
        title: 'سىستېما تاختىسى',
        detail: 'گەتۇۋېي ھالىتى، خاتىرىلەر، قايتا باشلاش/يېڭىلاش'
      },
      usage: {
        title: 'ئىشلىتىش تەخپانىسى',
        detail: 'توكېن، چىقىمل ۋە ئىقتىدار ھادىسلەرى'
      }
    },
    providerNavigate: 'يۆتكىلىش',
    providerSessions: 'ئىجلىيەلەر',
    refresh: 'يېڭىلاش',
    refreshing: 'يېڭىلاۋاتىدۇ...',
    noResults: 'مۇناۋەپ نەتىجە تېپىلمىدى.',
    pinSession: 'ئىجلىيەنى تاقماق',
    unpinSession: 'ئىجلىيەنى تاقماقتن چېكىش',
    exportSession: 'ئىجلىيەنى چىقىرىش',
    deleteSession: 'ئىجلىيەنى ئۆچۈرۈش',
    noSessions: 'تېخى ئىجلىيە يوق.',
    gatewayRunning: 'مېساجە ئۆزەكچىسى ئىشلەۋاتىدۇ',
    gatewayStopped: 'مېساجە ئۆزەكچىسى توختىدى',
    restartGateway: 'ئۆزەكچىنى قايتا باشلاتماق',
    gatewayRestartFailed: 'ئۆزەكچىنى قايتا باشلاش ئەسكە بولدى.',
    updateOpenAmer: 'OpenAmerنى يېڭىلاش',
    actionRunning: 'ئىشلەۋاتىدۇ',
    actionDone: 'تاماملاندى',
    actionFailed: 'ئەسكە بولدى',
    actionStartedWaiting: 'قىلىم باشلاندى، ھالىت كۈتۈلۈۋاتىدۇ...',
    loadingStatus: 'ھالىت يۈكلىنىۋاتىدۇ...',
    recentLogs: 'يېقىنقى خاتىرىلەر',
    noLogs: 'تېخى خاتىرە يۈكلەنمىدى.',
    statSessions: 'سەسسلەر',
    statApiCalls: 'API تەلەپلىرى',
    statTokens: 'كىرىش/چىقىش توكىنى',
    statCost: 'تەخمىنلىي تەننەرخ',
    loadingUsage: 'ئىشلىتىش يۈكلىنىۋاتىدۇ...',
    retry: 'قايتا سىناش',
    dailyTokens: 'كۈنلۈك توكەنلەر',
    input: 'كىرىش',
    output: 'چىقىش',
    noDailyActivity: 'كۈنلۈك پائالىيەت يوق.',
    topModels: 'ئەڭ كۆپ ئىشلىتىلگەن مودېللار',
    noModelUsage: 'تېخى مودېل ئىشلىتىلمىدى.',
    topSkills: 'ئەڭ كۆپ ئىشلىتىلگەن مەھرىلەر',
    noSkillActivity: 'تېخى مەھرىر پائالىيىتى بولمىدى.',
    logFile: 'خاتىرە ھۆججىتى',
    logLevel: 'دەرىجە',
    maintenance: {
      curatorNeverRan: 'ھەرگىز ئىجرا قىلمىغان',
      pause: 'توختىتىش',
      resume: 'داۋاملاشتۇرۇش',
      runNow: 'ھازىر ئىجرا قىلىش',
      memoryData: 'ئىچكى خاتىرە سانلىق مەلۇماتلىرى',
      memoryDataDesc: 'ھەر بىر سېسىياغا قوشۇلغان ئىچكى خاتىرە ھۆججەتلىرى',
      builtinMemory: 'ئىچكى',
      memoryFile: 'ئاگېنت خاتىرىسى (`MEMORY.md`)',
      userFile: 'ئىشلەتكۈچى پروفىلى (`USER.md`)',
      empty: 'بوش',
      resetMemory: 'خاتىرىنى ئەسلىگە كەلتۈرۈش',
      resetUser: 'پروفىلنى ئەسلىگە كەلتۈرۈش',
      resetAll: 'ئىككىلىسىنى ئەسلىگە كەلتۈرۈش',
      resetFailed: 'خاتىرىنى ئەسلىگە كەلتۈرۈش مەغلۇپ بولدى',
      running: 'ئىجرا قىلىۋاتىدۇ...',
      viewLog: 'ھەرەكەت خاتىرىسى',
      runOps: 'تشەخەسلىك تەكشۈرۈش',
      doctor: 'تەكشۈرۈشنى ئىجرا قىلىش',
      doctorDesc: 'قوغداش، سەپلەش ۋە تەمىنلىگۈچىلەرنىڭ ھالىتىنى تەكشۈرۈش',
      securityAudit: 'بىخەتەرلىك تەڭدىگە قىلىش',
      securityAuditDesc: 'خەتەرلىك تەڭدىكلەرنى تەكشۈرۈش ئۈچۈن سەپلەش ۋە ماھىرلىكلەرنى سىناش',
      backup: 'زاپاس قۇرۇش',
      backupDesc: 'سەپلەش، خاتىرە، ماھىرلىك ۋە ئادرەسلىكلەرنى zip قىلىش',
      debugShare: 'خاتىرەنى ھەمبەھىرلەش',
      debugShareDesc:
        'پەردەلىنگەن دوكلات + خاتىرەنى يۈكلەپ، ھەمبەھىرلىگىلى بولىدىغان ئۇلانمىلارنى ئېلىش (6 سائەتتىن كېيىن ئۆزى ئۆچۈرىلىدۇ)',
      debugShareRunning: 'خاتىرە دوكلاتى يۈكلەۋاتىدۇ...',
      debugShareLinks: 'ھەمبەھىر ئۇلانمىلىرى',
      debugShareFailed: 'خاتىرەنى ھەمبەھىرلەش مەغلۇپ بولدى',
      copyLink: 'ئۇلانمىنى كۆچۈرۈش',
      linkCopied: 'ئۇلانما كۆچۈرۈلدى',
      curator: 'ماھىرلىكلەرنى تەرتىپلەگۈچى',
      curatorDesc: 'ئارقا تەكشۈرۈش ئارقىلىق، پەرگىزىپ قالغان ئاگېنت ياسىغان ماھىرلىكلەرنى ئارپىۋەنگە يېغىش',
      curatorPaused: 'توختىتىلدى',
      curatorActive: 'ئاكتىپ',
      curatorDisabled: 'چەكلەنگەن',
      curatorLastRun: when => `سوڭقى ئىشلىتىلگەن ۋاقىت ${when}`,
      memoryProvider: name => `ئېكتىپ تەمىنەتچى: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} ئۆچۈرۈلسۇنمۇ? بۇ ئۆپۈرۈلمەيدۇ.`,
      resetDone: files => `${files} ئۆچۈرۈلدى.`,
      actionStarted: name => `${name} قوزغىتىلدى — خاتىرە ئىزلىنىۋاتىدۇ...`,
      actionFailed: name => `${name} قوزغىتىلمىدى`
    },
    logSearchPlaceholder: 'سۈزۈش يۇزىلىرىنى سۈزۈش...',
    startInBranch: branch => `${branch} دا يېڭى سۆھبەت`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ئېكتىپ سېسىيىلار ${count}`,
    days: count => `${count} كۈن`,
    actualCost: cost => `ئاسىلىش ${cost}`,
    noUsage: period => `سوڭقى ${period} كۈن ئىچىدە ئىشلىتىلگەن يوق.`,
    actions: count => `${count} مەشغۇلات`
  },
  messaging: {
    search: 'ئۇنىڭلىق سۇپىلەرنى ئىزدەۋ...',
    loading: 'ئۇنىڭلىق سۇپىلەرنى يۈكلىۋاتىدۇ...',
    loadFailed: 'ئۇنىڭلىق سۇپىلەرنى يۈكلىش مەغلۇپ بولدى',
    states: {
      connected: 'ئۇلاندى',
      connecting: 'ئۇلىنىۋاتىدۇ',
      disabled: 'ئاكتىپسىز',
      fatal: 'خاتا',
      gateway_stopped: 'ئۇنداقلىق ئېغىزى توختىدى',
      not_configured: 'تەييارلىققا ئېھتىياج',
      pending_restart: 'قايتا باشغۇش كېرەك',
      retrying: 'قايتا سىناش',
      startup_failed: 'باشلىنىش ئەكەسچىلىككە ئۇگرىدى'
    },
    unknown: 'نامەلۇم',
    hintPendingRestart: 'بۇ ئۆزگىرىشنى قولغا ئېلىش ئۈچۈن ئۇنداقلىق ئېغىزىنى سىستېما بالىقىدىن قايتا باشغۇرۇڭ.',
    hintGatewayStopped: 'ئۇلىنىش ئۈچۈن ئۇنداقلىق ئېغىزىنى سىستېما بالىقىدىن باشلاتىڭ.',
    credentialsSet: 'كىرىش ئۇچۇرلىرى تەييارلاندى',
    needsSetup: 'تەييارلىققا ئېھتىياج',
    gatewayStopped: 'ئۇنداقلىق ئېغىزى توختىدى',
    getCredentials: 'كىرىش ئۇچۇرلىرىڭىزنى ئېلىڭ',
    openSetupGuide: 'تەييارلىق رەخبىرىنى ئېچىڭ',
    required: 'زۆرۈر',
    recommended: 'ئەۋسىيان',
    noTokenNeeded:
      'بۇ سۇپا بۇ يەردە توكەنغا ئېھتىياجى يوق. يۇقىرىدىكى تەييارلىق رەخبىرىنى ئىشلىتىپ، ئاندىن تۆۋەندە ئۇنى ئاكتىپلاڭ.',
    enabled: 'ئاكتىپ',
    disabled: 'ئىناۋەر',
    unsavedChanges: 'ساقلانمىغان ئۆزگىرىشلەر',
    saving: 'ساقلاۋاتىدۇ...',
    saveChanges: 'ئۆزگىرىشلەرنى ساقلاش',
    saved: 'ساقلاندى',
    replaceValue: 'نۆۋەتتىكى قىممەتنى ئالماشتۇرۇڭ',
    openDocs: 'ھۆججەتلەرنى ئېچىش',
    restartToApply: 'بۇ ئۆزگىرىش ئەسۋاپ قايتا قوزغاتقاندىن كېيىن كۈچكە ئىگە بولىدۇ.',
    restartToReconnect: 'يېڭى ئىسپاتلىكلار ئەسۋاپ قايتا قوزغاتقاندىن كېيىن كۈچكە ئىگە بولىدۇ.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'بوت توكېنى',
        help: '@BotFather بىلەن بوت قۇرۇڭ، ئاندىن سىزگە بەرگەن توكېننى قويۇڭ.',
        placeholder: 'Telegram بوت توكېنىنى قويۇڭ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'رۇخسەت قىلىنغان Telegram ئىشلەتكۈچى ID-لىرى',
        help: 'تەۋسىيە قىلىنىدۇ. @userinfobot دىن ئېرىشكەن، پەرەن بىلەن ئايرىلغان سانلىق ID-لەر. بۇنى قويۇرمىسەز، كىم ئاۋاتسا بوتىڭىزغا خەۇەر چېكىشە ئىگە.'
      },
      TELEGRAM_PROXY: {
        help: 'پەقەت Telegram توسالغان تورلاردا زۆرۈر.',
        label: 'پروكسى URL'
      },
      DISCORD_BOT_TOKEN: {
        label: 'بوت توكېنى',
        help: 'Discord Developer Portal دا ئەپ قۇرۇڭ، بوت قوشۇڭ، ئاندىن توكېنىنى قويۇڭ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'رۇخسەت قىلىنغان Discord ئىشلەتكۈچى ID-لىرى',
        help: 'تەۋسىيە قىلىنىدۇ. پەرەن بىلەن ئايرىلغان Discord ئىشلەتكۈچى ID-لىرى.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'جۇاب قايتۇرۇش تۈزى',
        help: 'باشتى، ھەممە ياكى تاق'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'بارلىق Discord ئىشلەتكۈچىلىرىگە يول قويۇش',
        help: 'پەقەت تەرەققىيات ئۈچۈن. ھەقىقىتى توڭ بولسا، رۇستخاتلىك تىزىملىكتىن ھەر قانداق ئادەم روبوتقا بىۋاسىتە خەۋەر يولىلاش ئېتىبارىغا ئېرىشىدۇ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ئاساسىي كanal ID',
        help: 'روبوت ئالدىن بىلەرلىك خەۋەرلەرنى يوللايدىغان كanal (cron چىقىرىشى، ئاھانەتلىر).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ئاساسىي كanal نامى',
        help: 'خاتىرەلەر ھە state چىقىرىشىدىكى ئاساسىي كanalنىڭ كۆرسەتمە نامى.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'بارلىق iMessage ئىشلەتكۈچىلىرىگە يول قويۇش',
        help: 'ھەقىقىتى توڭ بولسا، BlueBubbles رۇستخاتلىك تىزىملىكىنى ساقلاپ ئۆتمەيدۇ.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'بارلىق Mattermost ئىشلەتكۈچىلىرىگە يول قويۇش'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ئاساسىي كanal'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'بارلىق QQ ئىشلەتكۈچىلىرىگە يول قويۇش'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ئاساسىي كanal',
        help: 'cron چىقىرىشى ئۈچۈن سۈكۈتتىكى كanal ياكى گۇرۇپ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ئاساسىي كanal نامى'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack روبوت توكېنى',
        help: 'Slack تەڭشىكىنى ئورنىغاندىن كېيىن OAuth & Permissions دىكى روبوت توكېنىنى ئىشلىتىڭ.',
        placeholder: 'Slack روبوت توكېنىنى قويۇڭ'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack تەڭشە توكېنى',
        help: 'Socket Mode ئۈچۈن ئەپ دەرىجىلىك توكن',
        placeholder: 'Slack ئەپ توكنىنى چاپلاڭ'
      },
      SLACK_ALLOWED_USERS: {
        label: 'رۇخسەت قىلىنغان Slack ئىشلەتكۈچى ID لىرى',
        help: 'تەۋسىيە. پەرپەر بىلەن ئايرىلغان Slack ئىشلەتكۈچى ID لىرى.'
      },
      MATTERMOST_URL: {
        label: 'مۇلازىمېتىر URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'بوت توكنى'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'رۇخسەت قىلىنغان ئىشلەتكۈچى ID لىرى',
        help: 'تەۋسىيە. پەرپەر بىلەن ئايرىلغان Mattermost ئىشلەتكۈچى ID لىرى.'
      },
      MATRIX_HOMESERVER: {
        label: 'Home server URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'زىيارەت توكنى'
      },
      MATRIX_USER_ID: {
        label: 'بوت ئىشلەتكۈچى ID سى',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'رۇخسەت قىلىنغان Matrix ئىشلەتكۈچى ID لىرى',
        help: 'تەۋسىيە. @user:server شەكلىدىكى پەرپەر بىلەن ئايرىلغان ID لار.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal كۆۋرۈك URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ئىشلەۋاتقان signal-cli REST كۆۋرۈكىنىڭ URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'تېلېفون نومۇرى',
        help: 'signal-cli كۆۋرىڭىزغا تىزىملاشتۇرغان نومۇر.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ئىشلىتىشكە رۇخخەت قىلىنغان Signal ئىشلەتكۈچىلىرى',
        help: 'تەۋسىيە قىلىنىدۇ. Signal كىلىشخانىلىرى ئايرىپ بېرىلگەن ھالدا.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp كۆۋرىنى قوزغات',
        help: 'تۆۋەندىكى توك ئارقىلىق ئۆزلۈكسىمان قىلىنىدۇ. ئېھتىياجىڭىز بارلىقىنى بىلمىگەچچە ئۆزگەرتمەڭ.'
      },
      WHATSAPP_MODE: {
        label: 'كۆۋر ھالىتى'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ئىشلىتىشكە رۇخخەت قىلىنغان WhatsApp ئىشلەتكۈچىلىرى',
        help: 'تەۋسىيە قىلىنىدۇ. تېلېفون نومۇرلىرى ياكى WhatsApp كىلىشخانىلىرى ئايرىپ بېرىلگەن ھالدا.'
      }
    },
    advanced: count => `پىچىت ( ${count} )`,
    clearField: key => `${key} تازىلاش`,
    enableAria: name => `${name} ئېتىيىش`,
    disableAria: name => `${name} ئۆچۈرۈش`,
    platformEnabled: name => `${name} قوزغىتىلدى`,
    platformDisabled: name => `${name} چەكلەندى`,
    setupSaved: name => `${name} تەڭشىكى ساقلاندى`,
    keyCleared: key => `${key} تازىلاندى`,
    setupUpdated: name => `${name} تەڭشىكى يېڭىلاندى.`,
    failedUpdate: name => `${name} نى يېڭىلاش مەغلۇپ بولدى`,
    failedSave: name => `${name} نى ساقلاش مەغلۇپ بولدى`,
    failedClear: key => `${key} نى تازىلاش مەغلۇپ بولدى`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhook لارنى ئىزدەش...',
    loading: 'Webhook لار يۈكلەنىۋاتىدۇ...',
    loadFailed: 'Webhook لارنى يۈكلەش مەغلۇپ بولدى',
    hint: 'Receiver ئىشلەپ تۈگەندە ئابونە ئۆزگىرىشلىرى دەرھال يېڭىلىنىدۇ. چەكلەنگەن ئابونىلار كىرگەن ھادىسەلەرنى رەت قىلىدۇ.',
    empty: 'تېخى Webhook ئابونىسى يوق.',
    disabledTitle: 'Webhook receiver چەكلەنگەن',
    disabledBody:
      'Webhook لار ئۆزىنىڭ كۆۋر سۇپىسى. كىرگەن HTTP ھادىسەلەرنى قوبۇل قىلىش ئۈچۈن ئۇلارنى بۇ يەردە قوزغات؛ Telegram، Discord، Slack ياكى باشقا ئېغىزغا ئابونە يەتكۈزگەندەلا چات يوللىرى زۆرۈر.',
    enable: 'Webhook لارنى قوزغات',
    enabling: 'قوزغاتلىلىۋاتىدۇ...',
    enableRow: 'قوزغات',
    disableRow: 'چەكلىە',
    delete: 'ئۆچۈر',
    deleting: 'ئۆچۈرۈلۈۋاتىدۇ...',
    deleted: 'Webhook ئۆچۈرۈلدى',
    deleteTitle: 'Webhook نى ئۆچۈرۈڭ',
    deleteDescPrefix: 'بۇنى مەڭگۈلۈك ئۆچۈرۈپ تاشلايدۇ',
    deleteDescSuffix: '. بۇنى ئەسلىگە قايتۇرغىلى بولمايدۇ.',
    newSubscription: 'يېڭى مەشئۇرلۇق',
    restarting: 'گەتۋەي قايتا ئىجرا بولۇۋاتىدۇ...',
    restartNeeded: 'Webhook قوزغىتىلدى، ئەمما قوبۇل قىلغۇچى تورغا چىقىشتىن بۇرۇن گەتۋەينى قايتا ئىجرا قىلىش كېرەك.',
    restartGateway: 'گەتۋەينى قايتا ئىجرا قىلىڭ',
    restartingGateway: 'قايتا ئىجرا بولۇۋاتىدۇ...',
    enabledRestarting: 'Webhook قوزغىتىلدى؛ گەتۋەي قايتا ئىجرا بولۇۋاتىدۇ...',
    all: '(ھەممىسى)',
    deliverOnly: 'پەقەت يەتكۈزۈڭ',
    createdTitle: 'مەشئۇرلۇق قۇرۇلدى',
    createdSecretHint: 'مەخپىي نومۇرنى ھازىر كۆچۈرۈڭ — ئۇ پەقەت بىر قېتىم كۆرسىتىلىدۇ.',
    webhookUrl: 'Webhook تور ئادرېسى',
    secretOnce: 'مەخپىي نومۇر (بىر قېتىم كۆرسىتىلىدۇ)',
    done: 'تامام',
    fieldName: 'ئات',
    fieldNamePlaceholder: 'مەسىلەن github-push',
    fieldDescription: 'چۈشەندۈرۈش',
    fieldDescriptionPlaceholder: 'بۇ ۋېبخۇك نىمە قىلىدۇ (ئىختىيارى)',
    fieldEvents: 'ئەۋادالار',
    fieldEventsPlaceholder: 'پەرلەشتۈرۈلگەن، ھەممىسى ئۈچۈن خالىدىن قالدۇرۇڭ',
    fieldSkills: 'ئىقتىدارلار',
    fieldSkillsPlaceholder: 'پەرلەشتۈرۈلگەن ئىقتىدار ناملىرى (ئىختىيارى)',
    fieldDeliver: 'يەتكۈزۈش',
    fieldDeliverOnly: 'پەيپاي يەتكۈزۈش',
    fieldPrompt: 'بۇيرۇق',
    fieldPromptPlaceholder: 'بۇ ۋېبخۇك ئىشلەپ كەلگەندە ئاگېنتقا بېرىلىدىغان بۇيرۇقلار (ئىختىيارى)',
    nameRequired: 'نام تەشەكچە',
    create: 'قۇرۇش',
    creating: 'قۇرۇلىۋاتىدۇ...',
    created: 'قۇرۇلدى',
    copy: 'كۆچۈرۈش',
    deliverOptions: {
      log: 'خاتىرىسى',
      email: 'ئېلېكترون پوچتىسى',
      github_comment: 'GitHub ھەت',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `ئوبۇنالار (${count})`,
    enabled: (name: string) => `قوزغىتىلدى: "${name}"`,
    disabled: (name: string) => `چەكلەندى: "${name}"`,
    deleteFailed: (name: string) => `"${name}" نى ئۆچۈرۈش مەغلۇپ بولدى`,
    toggleFailed: (name: string) => `"${name}" نى يېڭىلاش مەغلۇپ بولدى`,
    restartFailed: (detail: string) => `Gateway نى قايتا قوزغىتىش مەغلۇپ بولدى${detail}`,
    createFailed: (detail: string) => `قۇرۇش مەغلۇپ بولدى: ${detail}`
  },
  profiles: {
    close: 'پروفىللارنى تاقاش',
    nameHint: 'كىچىك ھەرپلەر، سانلار، «-» ھەرپى ۋە «_» بەلگىسى. ھەرپ ياكى سان بىلەن باشلىنىشى كېرەك.',
    title: 'پروفىللار',
    search: 'پروفىل ئىزدەش...',
    loading: 'پروفىللار يۈكلىنىۋاتىدۇ...',
    newProfile: 'يېڭى پروفىل',
    allProfiles: 'بارلىق پروفىللار',
    showAllProfiles: 'بارلىق پروفىللارنى كۆرسىتىش',
    manageProfiles: 'پروفىللارنى باشقۇرۇش…',
    color: 'رەڭ…',
    autoColor: 'ئاپتوماتىك',
    noProfiles: 'تېخى پروفىل يوق.',
    selectPrompt: 'تەپسىلاتلىرىنى كۆرۈش ئۈچۈن پروفىل تاللاڭ.',
    refresh: 'پروفىللارنى يېڭىلاش',
    refreshing: 'پروفىللار يېڭىلنىۋاتىدۇ',
    default: 'سۈكۈتتىكى',
    env: 'مۇھىت',
    defaultBadge: 'سۈكۈتتىكى',
    rename: 'نام ئالماشتۇرۇش',
    deleting: 'ئۆچۈرۈۈۋاتىدۇ...',
    createDesc: 'پروفىللار ئايرىم OpenAmer مۇھىتىلىرى بولۇپ، ئايرىم تەڭشەك، ماھرىشلەر ۋە SOUL.md بار.',
    nameLabel: 'نامى',
    cloneFrom: 'نۇسخا قىلىش مەنبەسى',
    cloneFromNone: 'يوق (بوش)',
    cloneFromDesc: 'تاللانغان مەنبە پروفىلدىن تەڭشەك، ماھرىشلەر ۋە SOUL.md نى نۇسخلايدۇ.',
    cloneFromDefault: 'سۈكۈتتىكى پروفىلدىن نۇسخالا',
    cloneFromDefaultDesc: 'سۈكۈتتىكى پروفىلىڭىزدىن تەڭشەك، ماھرىشلەر ۋە SOUL.md نى نۇسخلاڭ.',
    nameRequired: 'نامى تەلەپ قىلىنىدۇ.',
    creating: 'قۇرۇلىۋاتىدۇ...',
    createAction: 'پروفىل قۇر',
    renameTitle: 'پروفىلنىڭ نامىنى ئۆزگەرت',
    renameDescPrefix: 'ئۆزگەرتىش پروفىل ھۆججەتخانىسى ۋە',
    renameDescSuffix: '.',
    newNameLabel: 'يېڭى نامى',
    renaming: 'ئۆزگەرتىلىۋاتىدۇ...',
    created: 'پروفىل قۇرۇلدى',
    renamed: 'پروفىلنىڭ نامى ئۆزگەرتىلدى',
    deleted: 'پروفىل ئۆچۈرۈلدى',
    setupCopied: 'تەڭشەك بۇيرۇقى نۇسخىلاندى',
    soulSaved: 'SOUL.md ساقلاندى',
    failedLoad: 'پروفايىللارنى يۈكلەشتىن ئاشۋۇلدى',
    failedDelete: 'پروفايىلنى ئۆچۈرۈشتىن ئاشۋۇلدى',
    failedCopy: 'تەڭشەش ڦۇمرۇنى كۆچۈرۈشتىن ئاشۋۇلدى',
    failedLoadSoul: 'SOUL.md نى يۈكلەشتىن ئاشۋۇلدى',
    failedSaveSoul: 'SOUL.md نى ساقلاشتىن ئاشۋۇلدى',
    failedCreate: 'پروفايىل قۇرۇشتىن ئاشۋۇلدى',
    failedRename: 'پروفايىلنى ئاتناشتىن ئاشۋۇلدى',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} گە ئالماشتۇرۇش`,
    actionsFor: name => `${name} ئۈچۈن ھەرىكەتلەر`,
    colorFor: name => `${name} رەڭى`,
    setColor: color => `رەڭنى ${color} قىلىش`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    renameMenu: 'قايتا ئاتلاش...',
    editSoul: 'SOUL.md نى تahrىر قىلىش...',
    copySetup: 'ئورنىتىشنى كوپىيلاش',
    copying: 'كوپىيىلىۋاتىدۇ...',
    modelLabel: 'مودېل',
    skillsLabel: 'ماھارەتلەر',
    notSet: 'بېكىتىلمىدى',
    soulDesc: 'بۇ پروفىلغا كىرىلگەن سىستېما ئىلتىزاقى ۋە شەخسىيەت كۆرسەتمىلىرى.',
    soulOptional: 'ئىختيارى',
    soulPlaceholder: mode => `بۇ پروفىلنىڭ سىستېما ئىلتىزاقى / شەخسىيىتى.
${mode} نىڭ ئاسىلىش تېمىنى ساقلاش ئۈچۈن بوش قالدۇرۇڭ.`,
    soulPlaceholderCloned: 'كوپىيىلاندى',
    soulPlaceholderEmpty: 'بوش',
    unsavedChanges: 'ساقلانمىغان ئۆزگىرىتلەر',
    loadingSoul: 'SOUL.md يۈكلەنمىكە...',
    emptySoul: 'SOUL.md بوش — شەخسىيەتنى يازىشنى باشلاڭ...',
    saving: 'ساقلىنىۋاتىدۇ...',
    saveSoul: 'روھ ھۆججىتىنى ساقلاش',
    deleteTitle: 'ئارخىپنى ئۆچۈرەمسىز؟',
    deleteDescPrefix: 'بۇ ',
    deleteDescMid: ' نى ئۆچۈرىدۇ ۋە ئۇنىڭ ',
    deleteDescSuffix: ' مۇندەرىجىسىنىمۇ ئۆچۈرىدۇ. بۇنى ئەسلىگە قايتۇرغىلى بولمايدۇ.',
    invalidName: hint => `ئىناۋەتسىز ئىسىم. ${hint}`
  },
  cron: {
    close: 'Cron نى تاقاش',
    title: 'خىPlannerلانغان ھېساباتلار',
    search: 'Cron ھېساباتلىرىنى ئىزدەش...',
    loading: 'Cron ھېساباتلىرى يۈكلەنىۋاتىدۇ...',
    states: {
      enabled: 'قوزغاتىلغان',
      scheduled: 'پلانلانغان',
      running: 'ئىشلەۋاتىدۇ',
      paused: 'توختىتىلغان',
      disabled: 'چەكلەنگەن',
      error: 'خاتالىق',
      completed: 'تاماملاندى'
    },
    deliveryLabels: {
      local: 'بۇ ئۈسكۈنە',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ئېمەيل'
    },
    scheduleLabels: {
      daily: 'ھەر كۈنى',
      weekdays: 'ئەگەر كۈنلىرى',
      weekly: 'ھەپتەلىك',
      monthly: 'ئايلىق',
      hourly: 'سائەتلىك',
      'every-15-minutes': 'ھەر 15 مىنۇتتا',
      custom: 'ئۆزگىچە'
    },
    scheduleHints: {
      daily: 'ھەر كۈنى سائەت 9:00 دا',
      weekdays: 'دۈشەنبەدىن جۈمە كۈنى سائەت 9:00 دا',
      weekly: 'ھەر دۈشەنبە سائەت 9:00 دا',
      monthly: 'ھەر ئاينىڭ 1-كۈنى سائەت 9:00 دا',
      hourly: 'ھەر سائەتنىڭ بېشىدا',
      'every-15-minutes': 'ھەر 15 مىنۇتتا',
      custom: 'Cron جۈملە تورى ياكى تىبابىي تىل'
    },
    days: {
      '0': 'يەكشەنبە',
      '1': 'دۈشەنبە',
      '2': 'دۈشەنبە',
      '3': 'سەيشەنبە',
      '4': 'پەيشەنبە',
      '5': 'جۈمە',
      '6': 'شەنبە',
      '7': 'يەكشەنبە'
    },
    topOfHour: 'سائەتنىڭ باشلىنىشدا',
    newCron: 'يېڭى cron',
    emptyDescNew:
      'كرون ئىپادىسى ئارقىلىق كۆرسەتمىنى ئىجرا قىلىشنى ۋاقىتلاڭ. OpenAmer ئۇنى ئىجرا قىلىپ، نەتىجىنى تاللىغان نىشانىڭىزغا يەتكۈزىدۇ.',
    emptyDescSearch: 'تېخىمۇ كەڭ ئىزدەش تەھرىرىنى ئىشلىتىڭ.',
    emptyTitleNew: 'تېخى ھېچقانداق زاپلاشتۇرۇلغان ئىش يوق',
    emptyTitleSearch: 'ماس كەلگەن نەرسە يوق',
    last: 'ئاخىرقىسى:',
    next: 'كېيىنكى:',
    noRuns: 'تېخى ھېچقانداق ئىجرىلىش يوق',
    manage: 'باشقۇرۇش',
    showRuns: 'ئىجرىلىشلارنى كۆرسەت',
    hideRuns: 'ئىجرىلىشلارنى يوشۇر',
    runHistory: 'ئىجرىلىش تارىخى',
    actionsTitle: 'cron ئىشلىرىنىڭ مەشغۇلاتلىرى',
    resume: 'Cron نى داۋاملاشتۇر',
    pause: 'Cron نى توختىتىش',
    resumeTitle: 'داۋاملاشتۇر',
    pauseTitle: 'توختىتىش',
    triggerNow: 'دەرھال ئىجرا قىل',
    edit: 'Cron نى تەھرىرلە',
    deleteTitle: 'Cron ۋەزىپىسى ئۆچۈرۈلسۇنمۇ؟',
    deleteDescPrefix: 'بۇ تۈگۈنى',
    deleteDescSuffix: 'مەڭگۈلۈك ئۆچۈرۈۋېتىلىدۇ. ئۇ دەرھال توختايدۇ.',
    deleting: 'ئۆچۈرۈۋاتىدۇ...',
    resumed: 'Cron داۋاملاشتۇرۇلدى',
    paused: 'Cron توختىتىلدى',
    triggered: 'Cron ئىجرا قىلىندى',
    deleted: 'Cron ئۆچۈرۈلدى',
    created: 'Cron قۇرۇلدى',
    updated: 'Cron يېڭىلاندى',
    failedLoad: 'Cron ۋەزىپىلىرىنى يۈكلىيەلمىدى',
    failedUpdate: 'Cron ۋەزىپىسىنى يېڭىلاپ بولمىدى',
    failedTrigger: 'Cron ۋەزىپىسىنى ئىجرا قىلالمىدى',
    failedDelete: 'Cron ۋەزىپىسىنى ئۆچۈرەلمىدى',
    failedSave: 'Cron ئىشلىرىنى ساقلاش başلمىدى',
    editTitle: 'Cron ئىشلىرىنى تەھرىرلەش',
    createTitle: 'يېڭى Cron ئىشى',
    editDesc: 'ۋاقىت، پەرەمدەر ياكى يەتكۈزۈش نىشانىنى يېڭىلاڭ. ئۆزگىرىشلەر كېيىنكى قېتىمدا كۈچكە ئىگە بولىدۇ.',
    createDesc:
      'پەرەمدەرنى ئاپتوماتىك ئىجرا قىلىشقا ۋاقىت بەلگىلەڭ. Cron يېزىقى ياكى «ھەر 15 مىنۇتتا» دېگەندەك تەبىئىي جۈملەنى ئىشلىتىڭ.',
    nameLabel: 'ئاتى',
    namePlaceholder: 'ئەتىگەن ئۇقۇش',
    promptLabel: 'پەرەمدەر',
    promptPlaceholder: 'ئوقۇلمىغان Slack يېقىمىلىرىمنى يىغىپ، ئەڭ يۇقىرى 5 نى ماڭا email قىلىپ بېرىڭ...',
    frequencyLabel: 'چەكلەشFrequency',
    deliverLabel: 'يەتكۈزۈش نىشانى',
    deliverNeedsHomeChannel: 'ئالدى بىلەن ئاساسىي channel نى بەلگىلەڭ',
    modelLabel: 'مودېل',
    modelDefault: 'سۈكۈتتىكى (ئورتاق مودېل)',
    customScheduleLabel: 'ئۆزگىچە ۋاقىت',
    customPlaceholder: '0 9 * * * ياكى ھەپتە كۈنلىرى سائەت 9 دا',
    customHint: 'Cron ئىپادىسى، ياكى «ھەر سائەت» ياكى «ھەپتە كۈنلىرى سائەت 9 دا» دېگەندەك جۈملەلەر.',
    optional: 'خالىغانچە',
    promptRequired: 'پەرەمدەر تەلەپ قىلىندى.',
    promptScheduleRequired: 'پەرەمدەر ۋە ۋاقىت تەلەپ قىلىندى.',
    scheduleRequired: 'ئەپ يېپىلىش تەلەپ قىلىنىدۇ.',
    scriptOnlyEditHint: 'پەقەت سکرىپت ئىشلىرى (AI بۇيرۇقى يوق). Job id:',
    saveChanges: 'ئۆزگىرىشلەرنى ساقلا',
    createAction: 'cron قۇرۇش',
    tabs: {
      jobs: 'ئىشلار',
      blueprints: 'نۇسخىلار'
    },
    blueprints: {
      tab: 'نۇسخىلار',
      startFrom: 'باشلانغۇچ نۇسخا',
      custom: 'ئۆزگە',
      subtitle: 'تەييار ئاپتوماتىك نۇسخىلىرى',
      dialogDesc: 'تەپسىلاتلارنى تولدۇرۇپ ۋاقتىنى بېكىتىڭ.',
      scheduleIt: 'ۋاقتىنى بېكىتىڭ',
      scheduling: 'ۋاقتىنى بېكىتىلىۋاتىدۇ...',
      scheduled: 'نۇسخا ۋاقتى بېكىتىلدى',
      loading: 'نۇسخىلار يۈكلىنىۋاتىدۇ...',
      failedLoad: 'نۇسخىلارنى يۈكلىيەلمىدى',
      emptyTitle: 'مۇنۇavaailable نۇسخىلار يوق',
      emptyDesc: 'بۇ ئارقا سۇپادا ئاپتوماتىك نۇسخىسى يوق.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `${value}-كۈن`,
    everyDayAt: time => `ھەر كۈنى سائەت ${time} دە`,
    weekdaysAt: time => `خىزمەت كۈنلىرى سائەت ${time} دە`,
    everyDayOfWeekAt: (day, time) => `ھەر ${day} سائەت ${time} دە`,
    monthlyOnDayAt: (dayOfMonth, time) => `ھەر ئاينىڭ ${dayOfMonth}-كۈنى سائەت ${time} دە`,
    everyHourAt: minute => `ھەر سائەتنىڭ ${minute}-مىنۇتىدا`,
    actionsFor: title => `${title} ئۈچۈن مەشغۇلاتلار`,
    runOk: 'بولىدۇ',
    runFailed: 'مەغلۇپ بولدى'
  },
  artifacts: {
    refreshing: 'ئەسۋاپلار يېڭىلانماقتە',
    indexing: 'يېقىنقى جەمئىيەت ئەسۋاپلىرى ئىندېكسلىنىۋاتىدۇ',
    tabAll: 'بارلىقى',
    tabImages: 'رەسىملەر',
    tabFiles: 'ھۆججەتلەر',
    tabLinks: 'ئۇلانمىلار',
    noArtifactsTitle: 'ئەسۋاپ تېپىلمىدى',
    noArtifactsDesc: 'تۈرگۈن رەسىم ھۆججەت چىقىرىشلىرى جەمئىيەتلەر تولۇققاندا بۇ يەردە كۆرۈنىدۇ.',
    failedLoad: 'ئەسۋاپلارنى يۈكلەش مەغلۇ بولدى',
    openFailed: 'ئېچىش مەغلۇ بولدى',
    itemsImage: 'رەسىم',
    itemsLink: 'ئۇلانما',
    itemsFile: 'ھۆججەت',
    itemsGeneric: 'بۆلەك',
    zero: '۰',
    colTitleLink: 'ئۇلنىڭ ماۋزۇسى',
    colTitleFile: 'نامى',
    colTitleDefault: 'ماۋزۇ / نامى',
    colLocationLink: 'تۇر',
    colLocationFile: 'يولى',
    search: 'نەتىجىلەرنى ئىزدەش...',
    refresh: 'نەتىجىلەرنى يېڭىلاش',
    rangeOf: (start, end, total) => `${start}-${end}، ${total} دىن`,
    goToPage: (itemLabel, page) => `${itemLabel} نىڭ ${page}-بېتىگە بېرىش`,
    colLocationDefault: 'ئورۇن',
    colSession: 'سۆھبەت',
    kindImage: 'رەسىم',
    kindFile: 'فایل',
    kindLink: 'سىلاڭىش',
    chat: 'چات',
    copyUrl: 'URL كاپيرلاش',
    copyPath: 'يول كاپيرلاش'
  },
  sidebar: {
    projects: {
      ideaPlaceholder: 'بۇ تۈرنىڭ نىمە ھەققىدە؟ (IDEA.md غا ساقلاندى)',
      ideaGenerate: 'ئىدىئا ھاسىل قىلىش',
      ideaGenerating: 'ھاسىل قىلىنىۋاتىدۇ…',
      ideaShuffle: 'قالپاقلارنى ئارىلاشتۇرۇش',
      noFolders: 'تېخى مۇندەرە قوشۇلمىدى.',
      addFolder: 'مۇندەرە قوشۇش',
      primaryBadge: 'ئاساسىي',
      removeFolder: 'ئېلىش',
      create: 'قۇرۇش',
      menu: 'تۈرنىڭ مەشغۇلاتلىرى',
      menuRename: 'ئاتىنى ئۆزگەرتىش',
      menuAppearance: 'كۆرۈنۈش',
      noColor: 'رەڭ يوق',
      menuAddFolder: 'مۇندەرە قوشۇش',
      menuSetActive: 'ئاكتىپ قىلىش',
      menuDelete: 'ئۆچۈرۈش',
      reveal: 'مۇندەرىدە كۆرسىتىش',
      copyPath: 'يولنى كۆچۈرۈش',
      removeFromSidebar: 'يان تەرەپتىن يوشۇرۇش',
      createFailed: 'تۈرنى قۇرالمىدى',
      sectionLabel: 'پروئېكتلار',
      newButton: 'يېڭى پروئېكت',
      createTitle: 'يېڭى پروئېكت',
      createDesc: 'ئىش ئالاقىلىق ئورۇنغا نومۇر بېرىپ، بىر ياكى بىر تىنكى پاپكا قوشۇڭ.',
      renameTitle: 'پروئېكت نومۇرىنى ئالماشتۇرۇش',
      addFolderTitle: 'پاپكا قوشۇش',
      namePlaceholder: 'مىسالىچە: Skunkworks',
      foldersLabel: 'پاپكالار',
      ideaLabel: 'پىكىر',
      staleBackend:
        'پروئېكتلار ياراتش ئۈچۈن OpenAmer backend نى يالڭىلاڭ — سىزنىڭ backend سىز بۇ ستول ئۇستى پروگراممىدىن كېچىك (سوزاشلار → يالڭىلاشلار → Backend).',
      deleteConfirm:
        'بۇ OpenAmer دىن ساقلانغان پروئېكتنى ئۆچۈرۈدۇ. Fayllar, git رېپولارى ۋە ئىش ئاغاجلىرى (worktrees) ئۆซگىرىشسىز قالىدۇ.',
      startWork: 'يېڭى ئىش ئاغاجى',
      newWorktreeTitle: 'يېڭى ئىش ئاغاجى',
      newWorktreeDesc: 'بۇ ئىش ئاغاجى ئۈچۈن شىخىت (branch) نومۇرىنى بېرىڭ.',
      branchPlaceholder: 'مىسالىچە: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'شىخىتلەرنى ئىزدىش…',
      baseBranchNone: 'ھېچ بىر شىخىت تېپىلمىدى',
      startWorkFailed: 'ئىش ئاغاجى ياراتش ئۈكەيىدى',
      convertBranch: 'شىخىتنى ئالماشتۇرۇش…',
      convertBranchTitle: 'شىخىتنى ئالماشتۇرۇش',
      convertBranchDesc: 'تەڭشەلگەن شىخىتلەرنى ئاچىڭ ياكى ئەركىن شىخىت ئۈچۈن ئىش ئاغاجى ياراتىڭ.',
      convertBranchPlaceholder: 'شىخىتلەرنى ئىزدىش…',
      convertBranchInstead: 'مەۋجۇت شاخنى ئۆزگەرتىش',
      branchOpenExisting: 'ئېچىش',
      branchSwitchHome: 'باش بەتكە ئالماشتۇرۇش',
      branchCreateWorktree: 'يېڭى خىزمەت دەرىخى',
      branchesLoading: 'شاخلار يۈكلىنىۋاتىدۇ…',
      noBranches: 'تارماق تېپىلمىدى',
      removeWorktree: 'خىزمەت دەرىخىنى ئۆچۈرۈش',
      removeWorktreeFailed: 'خىزمەت دەرىخىنى ئۆچۈرگىلى بولمىدى (تاپشۇرۇلمىغان ئۆزگەرتىشلەر بارمۇ؟)',
      removeWorktreeConfirm:
        'گىتتىن ئۆچۈرۈڭ (خىزمەت دەرىخى مۇندەرىجىسى ئۆچۈرۈلىدۇ؛ تارماق قالىدۇ)، ياكى پەقەت يان بالداقتىكى قۇرنى يوشۇرۇپ، خىزمەت دەرىخىنى دىسكىدا قالدۇرۇڭ.',
      removeWorktreeDirty:
        'بۇ خىزمەت دەرىخىدە تاپشۇرۇلمىغان ئۆزگەرتىشلەر بار. مەجبۇرىي ئۆچۈرۈڭ (ئۆزگەرتىشلەر تاشلىۋېتىلىدۇ)، ياكى پەقەت قۇرنى يوشۇرۇپ، دىسكىدا قالدۇرۇڭ.',
      forceRemove: 'مەجبۇرىي ئۆچۈرۈش',
      enter: label => `${label} نى ئېچىش`,
      reorder: label => `${label} نىڭ تەرتىپىنى ئۆزگەرتىش`,
      toggle: label => `${label} ئولتۇرۇشلىرىنى كۆرسىتىش ياكى يوشۇرۇش`,
      back: 'بارلىق تۈرلەر'
    },
    row: {
      sessionRunning: 'ئېسىس ئىشلەۋاتىدۇ',
      needsInput: 'سىزنىڭ تەپەيەنەرگە ئېھتىياجى بار',
      waitingForAnswer: 'جاۋابىڭىزنى ساقلاۋاتىدۇ',
      finishedUnread: 'تاماملدى — ئوقۇلمىدى',
      backgroundRunning: 'ئارقا تەكشۈرۈش ئىشلەۋاتىدۇ',
      renamed: 'نامى ئۆزگەرتىلدى',
      renameFailed: 'نامى ئۆزگەرتەلمىدى',
      renameTitle: 'ئېسىسنىڭ نامىنى ئۆزگەرتىش',
      renameDesc: 'بۇ چاتقا ئەستەنە نام بېرىڭ. تازىلاش ئۈچۈن خالىغانچە قالدۇرۇڭ.',
      untitledPlaceholder: 'نامسىز ئېسىس',
      ageNow: 'ھازىر',
      ageDay: 'كۈن',
      ageHour: 'سائەت',
      ageMin: 'مىنۇت',
      pin: 'مۇقىملاش',
      unpin: 'مۇقىملاشنى بىكار قىلىش',
      copyId: 'كىملىكنى كۆچۈرۈش',
      export: 'ئېكسپورت قىلىش',
      branchFrom: 'شاخلاش',
      rename: 'نامىنى ئۆزگەرتىش',
      archive: 'ئارخىپلاش',
      newWindow: 'يېڭى كۆزنەك',
      hideTabBar: 'بەتكۈچ بالدىقىنى يوشۇرۇش',
      openInNewTab: 'يېڭى بەتكۈچتە ئېچىش',
      openInSplit: 'بۆلۈنمە كۆرۈنۈشتە ئېچىش',
      copyIdFailed: 'سۆھبەت كىملىكىنى كۆچۈرگىلى بولمىدى',
      actionsFor: title => `${title} ئۈچۈن مەشغۇلاتلار`,
      sessionActions: 'سۆھبەت مەشغۇلاتلىرى',
      handoffOrigin: platform => `${platform} دىن ئۆتكۈزۈۋېلىندى`,
      ownedByProfile: profile => `سەپلىمە: ${profile}`,
      untitledChat: id => `سۆھبەت ${id}`
    },
    dateDivider: {
      today: 'بۈگۈن ئەتىگەن',
      yesterday: 'تۈنۈگۈن',
      thisWeek: 'بۇ ھەپتەنىڭ بەشىدە',
      lastWeek: 'ئۆتكەن ھەپتە',
      thisMonth: 'بۇ ئاينىڭ بەشىدە'
    },
    nav: {
      'new-session': 'يېڭى سېسىيە',
      skills: 'قابىلىيەتلەر',
      messaging: 'خەبەرلاشىش',
      artifacts: 'ھاسىل قىلىنغان مەزمۇنلار'
    },
    searchAria: 'سېسىيەلەرنى ئىزدىش',
    searchPlaceholder: 'سېسىيەلەرنى ئىزدىش…',
    clearSearch: 'ئىزدىشنى تازىلاش',
    noMatch: query => `“${query}” بىلەن ئۇشىشىدىغان سېسىيە يوق`,
    results: 'نەتىجىلەر',
    pinned: 'بېكىتىلغان',
    sessions: 'سۆھبەتلەر',
    cronJobs: 'Cron تېپىشلار',
    groupAriaGrouped: 'سېسىيەلەرنى بىر تىزىم سۈرىتىدە كۆرسەت',
    groupAriaUngrouped: 'سېسىيەلەرنى ئىش ئالاقىلىق ئورۇن بويىچە گۇرۇپلاش',
    showProjects: 'پروئېكتلارنى كۆرسەت',
    showSessions: 'سېسىيەلەرنى كۆرسەت',
    groupTitleGrouped: 'سېسىيەلەر گۇرۇپىنى يەڭىلاش',
    groupTitleUngrouped: 'ئىش ئالاقىلىق ئورۇن بويىچە گۇرۇپلاش',
    allPinned: 'بۇ يەردىكى ھەممە نەرسە بېكىتىلغان. يېقىنقىلار تىزىمىدا كۆرۈنۈشى ئۈچۈن چاتنى بېكىتۇشقا ئالماڭ.',
    shiftClickHint: 'بېكىتۈش ئۈچۈن Shift-سىچان بىلەن چاتنى بېسىڭ',
    noWorkspace: 'ئىش ئالاقىلىق ئورۇن يوق',
    noProject: 'پروئېكت يوق',
    projectEmpty: 'ھالىەن سېسىيە يوق',
    noSessions: 'ھالىەن سېسىيە يوق',
    newSessionIn: label => `${label} دا يېڭى ئولتۇرۇش`,
    showMoreIn: (count, label) => `${count} تېخىمۇ كۆپنى ${label} دا كۆرسىتىش`,
    loading: 'يۈكلىنىۋاتىدۇ…',
    loadMore: 'تېخىمۇ كۆپ يۈكلەش',
    loadCount: step => `يەنە ${step} نى يۈكلەش`
  },
  composer: {
    message: 'خەت',
    transcribingDictation: 'ئاۋاز بويىچە يېزىشنى خاتىرىلەش',
    voiceDictation: 'ئاۋاز بويىچە يېزىش',
    speakReplies: 'ئەمەنلەرنى ئاۋازدا ئوقۇش',
    stopSpeakingReplies: 'ئەمەنلەرنى ئاۋازدا ئوقۇشنى توختىتىش',
    lookupLoading: 'قېتىلىۋاتىدۇ…',
    lookupNoMatches: 'مۇناسىۋەتلىك نەرسە تېپىلمىدى.',
    lookupTry: 'سناڭ',
    lookupOr: 'ياكى',
    commonCommands: 'ئادەتتىكى بۇيرۇقلار',
    hotkeys: 'تېز ئىشلىتىش تۈزلەرى',
    helpFooter: 'تولۇق تاختا ئېچىدۇ · backspace بىلەن تاقىلىدۇ',
    commandDescs: {
      '/help': 'بۇيرۇقلار + تېز ئىشلىتىش تۈزلەرنىڭ تولۇق تىزىملىكى',
      '/clear': 'يېڭى سۇسسىيە باشلاش',
      '/resume': 'ئىلگىرىكى سۇسسىيەنى داۋاملاشتۇرۇش',
      '/details': 'يېزىلغان تىل خەت پەقسىدىنى كونترول قىلىش',
      '/copy': 'تاللانغان يېرى ياكى ئاخىرقى ئىشلەپچىرىڭ ئەمىنىنى كۆچۈرۈش',
      '/quit': '`OpenAmer` دەن چېكىش'
    },
    hotkeyDescs: {
      'composer.mention': 'ھۆججەتلەر، پوشكىنچىلار، `urls`، `git` نى ئىشلىتىش',
      'composer.slash': '`/` بۇيرۇقلار تاقىمى',
      'composer.help': 'بۇ تېز ياردەم (يا多变اش ئۈچۈن ئۆچۈرۈڭ)',
      'composer.sendNewline': 'ئەۋەتىش · يېڭى قۇر ئۈچۈن يۆتكەش+كىرگۈزۈش',
      'composer.sendQueued': 'ئۆچرەتتىكى كېيىنكى ئۇچۇرنى ئەۋەتىش',
      'keybinds.openPanel': 'بارلىق كۇنۇپكا تېزلەتمىلىرى',
      'composer.cancel': 'لەيلىمە كۆزنەكنى يېپىش · ئىجرا قىلىشنى بىكار قىلىش',
      'composer.history': 'لەيلىمە كۆزنەك / تارىخ ئارىسىدا ئالماشتۇرۇش'
    },
    queueStuckTitle: 'ۋاقىت تەۋەنلىكىدىكى نامە ئەۋەتىلمىدى',
    queueStuckBody:
      'ۋاقىت تەۋەنلىكىدىكى ئەۋەتىش تەردىپ تارتبىقى بىلەن ئەۋەتىلمىدى. ئۇ يەنىلا ئەۋەتىش تىزىملىكىدە — قايتا ئەۋەتىشنى سىناڭ.',
    previewUnavailable: 'ئالدىن كۆرۈش مۇمكىن ئەمەس',
    dictating: 'لەڭپە قىلىۋاتىدۇ',
    preparingAudio: 'ئاۋاز تەييارلاۋاتىدۇ',
    speakingResponse: 'جاۋاب ئاۋازلاۋاتىدۇ',
    readingAloud: 'ئوچاق ئوقۇۋاتىدۇ',
    themeSuggestions: 'مەشئۇر تېمىسى تەكلىپلىرى',
    noMatchingThemes: 'مۇناسىۋەتلىك تېما يوق.',
    themeTryPre: 'سىناڭ',
    themeTryPost: '.',
    attachLabel: 'تەھەمەلەش',
    files: 'ھۆججەتلەر…',
    folder: 'پۇنتىلار…',
    images: 'رەسىملەر…',
    pasteImage: 'رەسىم چاپلاڭ',
    promptSnippets: 'بۇيرۇق پارچەلىرى…',
    tipPre: 'تەھەمە: كىرگۈزۈڭ',
    tipPost: 'ھۆججەتلەرنى ئىچكە ئۇزەپ ئىشلىتىش ئۈچۈن.',
    wakingProfile: profile => `${profile} ئويغىتىلىۋاتىدۇ…`,
    placeholderStarting: 'OpenAmer قوزغىتىلىۋاتىدۇ...',
    placeholderReconnecting: 'OpenAmer غا قايتا ئۇلىنىۋاتىدۇ…',
    placeholderFollowUp: 'داۋام ئۇچۇرى ئەۋەتىش',
    newSessionPlaceholders: [
      'نېمە ياسايمىز؟',
      'OpenAmer غا ۋەزىپە بېرىڭ',
      'نېمە ئويلاۋاتىسىز؟',
      'ئېھتىياجىڭىزنى چۈشەندۈرۈڭ',
      'نېمىنى ھەل قىلايلى؟',
      'خالىغان سوئالىڭىزنى سوراڭ',
      'نىشاندىن باشلاڭ'
    ],
    followUpPlaceholders: [
      'داۋامىغا ئۇچۇر ئەۋەتىڭ',
      'تېخىمۇ كۆپ مەزمۇن قوشۇڭ',
      'تەلەپنى تېخىمۇ ئېنىقلاڭ',
      'كېيىنكىسى نېمە؟',
      'داۋاملاشتۇرۇڭ',
      'تېخىمۇ ئىلگىرى سۈرۈڭ',
      'تەڭشەڭ ياكى داۋاملاشتۇرۇڭ'
    ],
    startVoice: 'ئاۋازلىق سۆھبەتنى باشلاڭ',
    queueMessage: 'ئۇچۇرنى ئۆچرەتكە قويۇڭ',
    steer: 'نۆۋەتتىكى ئىجرا جەريانىغا يۆنىلىش بېرىڭ',
    stop: 'توختىتىڭ',
    send: 'ئەۋەتىڭ',
    speaking: 'سۆزلەۋاتىدۇ',
    transcribing: 'يېزىققا ئايلاندۇرۇۋاتىدۇ',
    thinking: 'ئويلىنىۋاتىدۇ',
    muted: 'ئاۋاز ئۆچۈرۈلگەن',
    listening: 'ئاڭلاۋاتىدۇ',
    muteMic: 'مىكروفوننى ئۈنسىزلەش',
    unmuteMic: 'مىكروفوننىڭ ئاۋازىنى ئېچىش',
    stopListening: 'ئاڭلاشنى توختىتىپ ئەۋەتىش',
    stopShort: 'توختىتىش',
    endConversation: 'ئاۋازلىق سۆھبەتنى ئاخىرلاشتۇرۇش',
    endShort: 'ئاخىرلاشتۇرۇش',
    stopDictation: 'ئاۋازدىن يېزىشنى توختىتىش',
    attachUrlTitle: 'ئۇلانما قوشۇش',
    attachUrlDesc: 'OpenAmer بەتنى ئېلىپ، بۇ قېتىملىق سۆھبەتكە مەزمۇن سۈپىتىدە قوشىدۇ.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'تولۇق ئۇلانمىنى كىرگۈزۈڭ، مەسىلەن: ',
    attach: 'قوشۇش',
    queued: count => `${count} ئۆچىرەتتە`,
    queuedPaused: count => `${count} ئۆچىرەتتە — توختىتىلغان`,
    attachmentOnly: 'پەقەت قوشۇمچىلا بار سۆھبەت نۆۋىتى',
    emptyTurn: 'قۇرۇق سۆھبەت نۆۋىتى',
    attachments: count => `${count} قوشۇمچە${count === 1 ? '' : 's'}`,
    editingInComposer: 'يېزىش رايونىدا تەھرىرلىنىۋاتىدۇ',
    editingQueuedInComposer: 'ئۆچىرەتتىكى سۆھبەت نۆۋىتى يېزىش رايونىدا تەھرىرلىنىۋاتىدۇ',
    queueEdit: 'تەھرىرلەش',
    queueSendNext: 'كېيىنكى',
    queueSend: 'ئەۋەتىش',
    queueDelete: 'ئۆچۈرۈش',
    queueResume: 'داۋاملاشتۇرۇش',
    queueResumeTip: 'توختىتىش ئارقىلىق ۋاقىتلىق توختىتىلدى — ئۆچرەتتىكى نۆۋەتلەرنى ئەۋەتىشنى داۋاملاشتۇرۇڭ',
    previewLabel: label => `${label} نى ئالدىن كۆرۈش`,
    couldNotPreview: label => `${label} نى ئالدىن كۆرگىلى بولمىدى`,
    removeAttachment: label => `${label} نى چىقىرىۋېتىش`,
    url: 'تۇر…',
    snippetsTitle: 'كۆرسەتمە پارچىلىرى',
    snippetsDesc: 'يېزىش رامكىسىغا قىستۇرۇش ئۈچۈن باشلانغۇچ كۆرسەتمىنى تاللاڭ.',
    dropFiles: 'ھۆججەتلەرنى قوشۇش ئۈچۈن بۇ يەرگە تاشلاڭ',
    dropSession: 'بۇ سۆھبەتنى ئۇلاش ئۈچۈن بۇ يەرگە تاشلاڭ',
    snippets: {
      codeReview: {
        label: 'كودنى تەكشۈرۈش',
        description:
          'نۆۋەتتىكى ئۆزگەرتىشتە بۇرۇنقى ئىقتىدارلارنىڭ بۇزۇلۇشى، نەزەردىن ساقىت قىلىنغان چەك ئەھۋاللىرى ۋە كەم قالغان سىناقلار بار-يوقلۇقىنى تەكشۈرۈڭ.',
        text: 'بۇنى تەكشۈرۈپ، خاتالىق، بۇرۇنقى ئىقتىدارلارنىڭ بۇزۇلۇشى ۋە كەم قالغان سىناقلار بار-يوقلۇقىنى كۆرۈپ بېرىڭ.'
      },
      implementationPlan: {
        label: 'ئىجرا پىلانى',
        description: 'ئۆزگەرتىش دائىرىسىنى مەركەزلەشتۈرۈش ئۈچۈن، كودقا قول سېلىشتىن بۇرۇن ئۇسۇلنى پىلانلاڭ.',
        text: 'كودنى ئۆزگەرتىشتىن بۇرۇن قىسقا ئىجرا پىلانى تۈزۈپ بېرىڭ.'
      },
      explainThis: {
        label: 'بۇنى چۈشەندۈرۈش',
        description: 'تاللانغان كودنىڭ قانداق ئىشلەيدىغانلىقىنى چۈشەندۈرۈڭ ۋە مۇھىم ھۆججەتلەرگە ئۇلانما بېرىڭ.',
        text: 'بۇنىڭ قانداق ئىشلەيدىغانلىقىنى چۈشەندۈرۈپ، مۇھىم ھۆججەتلەرنى كۆرسىتىپ بېرىڭ.'
      }
    },
    promptLab: {
      title: 'كۆرسەتمە تەجرىبىخانىسى',
      description: 'ئىزدەڭ، تېما بويىچە كۆرۈڭ ياكى ئۆز كۆرسەتمىلىرىڭىزنى ساقلاڭ.',
      searchPlaceholder: 'كۆرسەتمىلەرنى ئىزدە',
      saved: 'ساقلانغان كۆرسەتمىلەر',
      savedEmpty: 'تېخى ساقلانغان كۆرسەتمە يوق',
      topicsTitle: 'تېمىلار',
      showLess: 'ئاز كۆرسەت',
      showMore: 'كۆپرەك كۆرسەت',
      filterAll: 'ھەممىسى',
      filterCore: 'OpenAmer',
      filterOwn: 'مېنىڭكى',
      empty: 'ماس كېلىدىغان كۆرسەتمە يوق',
      emptyHint: 'باشقا تېما تاللاڭ ياكى ئىزدەشنى تازىلاڭ.',
      newPrompt: 'يېڭى كۆرسەتمە',
      newPromptTitle: 'ماۋزۇ',
      newPromptBody: 'ئورۇن بەلگىلىرى بار كۆرسەتمە تېكىستى',
      savePrompt: 'كۆرسەتمىنى ساقلا',
      cancelPrompt: 'بىكار قىل',
      bookmark: 'كۆرسەتمىنى خەتكە ئال',
      unsavePrompt: 'خەت بەلگىسىنى ئۆچۈر',
      removePrompt: 'كۆرسەتمىنى ئۆچۈر',
      suggestedByCore: 'OpenAmer تەۋسىيە قىلغان',
      createdByYou: 'سىز ياراتقان',
      insertHint: 'كۆرسەتمە ئۈستىدە ئۇنى كىرگۈزۈش مەيدانىغا قىستۇرىدۇ',
      topics: {
        analyze: 'تەھلىل قىل',
        ask: 'سۇراش',
        assist: 'ياردەم قىلىش',
        followUp: 'ئەگەشتۈرۈش',
        code: 'كود يېزىش',
        create: 'ياساش',
        edit: 'تەھرىرلەش',
        learn: 'ئۆگىنىش',
        optimize: 'مۇلازىملىتىش',
        personalize: 'شەخسىيەلەشتۈرۈش',
        prepare: 'تەييارلاش',
        troubleshoot: 'مەسىلە ھەل قىلىش'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] ئۈچۈن AI ياردەملىك تەھلىل بىلەن قولدا تەھلىلنى سېلىشتۇرۇڭ: كۈچلۈكلىرى، كۆرۈلمەيدىغان نۇقتىلىرى، ھەر بىر ھالەتتا قايسى ئۇسۇل ئەۭزەل.',
          title: 'AI بىلەن قولدا تەھلىلنى سېلىشتۇرۇش'
        },
        'compare-options': {
          body: '[project] ئۈچۈن [Option A] ۋە [Option B] نىڭ ئەۋزەللىك ۋە ئەسۋابلىرىنى ئوخشاش ئۆلچەم بويىچە تىزىپ، ئاندىن سەۋەبى بىلەن بىرىنى تەۋسىيە قىلىڭ.',
          title: 'A ۋە B خىيارلىرىنى سېلىشتۇرۇپ ئۆلچەش'
        },
        'compare-history': {
          body: '[time range] ئىچىدە [projects or approaches] نىڭ ئىجادىيەتلىرىنى سېلىشتۇرۇپ، ھازىرغىچە ئەپ ئەتكۈزۈشكە بولىدىغان ئەگەلىكلەرنى ئېلىڭ.',
          title: 'ئىلگىرىكى ئىجادىيەتنى سېلىشتۇرۇش'
        },
        'summarize-differences': {
          body: '[use case] ئۈچۈن [tool 1] ۋە [tool 2] نىڭ ئاساسىي پەرقلىرىنى جەدەل ھەيدە خەتەرلىك: قۇدرەت، تەننەر، زېھىن، خەتەر.',
          title: 'قۇرۇلمالار پەرقلىرىنى خەتەرلىك'
        },
        'root-cause': {
          body: '[symptom] نى تەھلىل قىلىپ، ئاساسىي سەۋەب بىلەن يان تەسىرنى ئايرىڭ. ھەر بىر گۇرەنىش ئۈچۈن ئۇنى يالغان قىلىدىغان تەكشۈرۈشنى ئاتلاڭ.',
          title: 'سەۋەب بىلەن ئالامەتنى ئايرىش'
        },
        'measure-claim': {
          body: 'مېنىڭ تەمىنەمدەم [claim]. ئۇنى ئىسپاتلايدىغان ياكى يالغان قىلىدىغان ئېنىق ئۆلچەمنى بېكىتىڭ، ئاندىن ئۇنى ئىجرا قىلىپ ساننى دوكلات قىلىڭ.',
          title: 'تەمىنەمنى ئۆلچەمگە ئايلاندۇرۇش'
        },
        'clarify-scope': {
          body: '[task] نى ئىجرا قىلىشتىن بۇرۇن، جاۋابلىرى لايىپنى ئەڭ كۆپ ئۆزگەرتەيدىغان بەش سۇرالنى ماڭا سورىڭ.',
          title: 'قۇرۇشتىن بۇرۇن ئېنىقلىتىش'
        },
        'challenge-assumptions': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ياشىرىلغان پائىزىلارنى ئاشكارىيڭ'
        },
        'whats-missing': {
          body: '[goal] نى تاماملانغان دەپ ئاتاش ئۈچۈن بۇ يەردە نېمىلەر يوق?',
          title: 'نېمىلەر ھەلى يوق'
        },
        'decision-record': {
          body: '[decision] ئۈچۈن قىسقا qarار يازماسىنى تەييارلاڭ: كۆڭۈل، كۆرىلگەن تاللاڭلار، تاللاڭ، نەتىجىلەر ۋە ئۇنى قانداق يۆكەتىش مۇمكىن.',
          title: 'قرار يازماسىنى يازىڭ'
        },
        'second-opinion': {
          body: '[plan or code] نىڭ شىككىلىنىش رەويىيدىكى سەرىيىچىسى بولۇڭ. سىزنىڭ پىكىرىڭىزچە قايسى يەردە بىرىنچى بولۇپ بۇزۇلۇش مۇمكىن ۋە بۇنىڭ ئەڭ ئارزانقا ساقىناش چارىسى نېمە?',
          title: 'يەنە بىر پىكىر ئېلىڭ'
        },
        'plan-my-day': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'summarize-thread': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'بۇ زەنجىرنى خۇلاسەلاڭ'
        },
        'draft-reply': {
          body: '[message] گە مېنىڭ ئۇسلۇبىمدا جاۋاب تەييارلاڭ: قىسقا، ھەقىقىي، ئارتىق سۆزسىز. ئۇلارىدىن ھەلى تەلەپ قىلىدىغان بىر نارسىنى ئاتىڭ.',
          title: 'جاۋاب تەييارلاڭ'
        },
        checklist: {
          body: '[goal] نى تەرتىپلىك تەكسۈرۈش تىزىمىغا ئايلىتىڭ، ھەر بىر بəndىگە تەسدىق قادەمىنى قوشۇڭ، شۇنداق قىلسا ھەقىقىي دليلسىز ھېچ بىر بənd تاماملانغان دەپ بەلگىلەلمەيدۇ.',
          title: 'بۇنى تەكسۈرۈش تىزىمىغا ئايلىتىڭ'
        },
        'meeting-notes': {
          body: 'بۇ قەيدىيەتلەرنى مەسئۇل ۋە كېيىنكى قادەمى بىلەن ئىش ھەرىكەتلىرىگە ئايلىتىڭ، كېيىن ھەلى ھەل قىلىنmagانلارنى تىزملىڭ.',
          title: 'قەيدىيەتلەرنى ھەرىكەتلەرگە ئايلىتىڭ'
        },
        'resume-work': {
          body: 'بۇ پڕۆيىكتىنىڭ ھازىرقى ئەھۋالىنى ئوقۇپ، تىپىق قايسى يەردە توختىغانلىقىمىزنى، نېمىلەر تەسدىقلانغانلىقىنى ۋە كېيىنكى بىر قادەم نېمە ئىكەنلىكىنى ئايلىتىڭ.',
          title: 'توختىغان يەردىن داۋاملاڭ'
        },
        'find-open-todos': {
          body: 'بۇ پڕۆيىكتىدىن TODO, FIXME ۋە يېرىمچە تاماملانغان كود يوللىرىنى ئىزدىڭ، كېيىن ئۇلارنى توختىتالمىسا كېيىن كېيىنكە كەيىنكە خەتەرلىكلىكىگە قاراپ رەتتەلاڭ.',
          title: 'Recover a broken state'
        },
        'recap-session': {
          body: '[topic] ھەققىدىكى ئاخىرقى سېسىيىنى خۇلاسەلاڭ: دىسكتا نېمىلەر ئۆزگەرگەن، نېمىلەر پەقەت دഎيلىگەن ۋە نېمىلەر ھەلى دليل تەلەپ قىلىدۇ.',
          title: 'ئاخىرقى سېسىيىنى خۇلاسەلاڭ'
        },
        'catch-up-changes': {
          body: '[date or commit] دىن بۇيان بۇ رېپودا نېمىلەر ئۆزگەرگەنلىكىنى كۆرسەتىڭ ۋە خۇسۇسىيەت ئۆزگىرىشىنى رېفاکتۆر ۋە فورماتلاش ئۆزگىرىشىدىن ئايرىڭ.',
          title: 'ئۆزگىرىشلەرنى ئاڭلاش'
        },
        'restore-context': {
          body: 'رېپوزىتېورىيى ۋە بەلگىلەر ئارقىلىق [task] ئۈچۈن كونتېكستنى قايتا قۇرۇش: ئۇنىڭ نېمىنى قىلىدىغانلىقى، قانداق سىناق قىلىنىدىغانلىقى ۋە ئادەتتە قايسى جايلىرىدا خاتالىق يېتىشىدىغانلىقى.',
          title: 'كونتېكستنى قايتۇرۇش'
        },
        'code-review': {
          body: 'ھالھازىرقى ئۆزگىرىشنى رېگرېسىيى، تاشلاپ كېتىلگەن چەتكى سېتۇتسىيىلار ۋە يېتەلمىگەن سىناقلار ئۈچۈن سەرەستلەش. تېپىلغانلارنى خىطىملىقىغا قاراپ، fayl ۋە سەتتە نۇمۇرى بىلەن ھېساپ بېرىش.',
          title: 'كودنى سەرەستلەش'
        },
        'implementation-plan': {
          body: 'كودنى ئۆزگəرتىشتىن ئالدىن قىسقا ئەمالىيەت رېژىمىنى يازыش: fayllار, ئۆزگىرىش تەرتىپى, خەتەرلەر ۋە ھەر بىر قەدەمنىڭ قانداق تەسدىقلىنىدىغانلىقى.',
          title: 'ئەمالىيەت رېژىمى'
        },
        'explain-this': {
          body: 'بۇنىڭ قانداق ئىشلىدىغانلىقىنى چۈشەندۈرۈش ۋە ئاساسلىق fayllارغا ئاشارة قىلىش: كىرىش نۇقتىسى, سانلىق مەلۇمات ئېقىمى ۋە ئاچىق ئەمەس بولغان قىسىملىرى.',
          title: 'بۇ كودنى چۈشەندۈرۈش'
        },
        'write-tests': {
          body: 'بۇ ئۆزگىرىشتە يېتەلمىگەن سىناقلارنى يازىش، شۇنداقلا تۈزىتىشتىن ئالدىن ئۈچىگەن بىر سىناقنى قوشۇش. ئۇلارنى ئىشلىتىپ نىجاتىنى كۆرسىتىش.',
          title: 'يېتەلمىگەن سىناقلارنى يازىش'
        },
        'find-bug': {
          body: '[symptom] نېمىگە يۈز بەرگەنلىكىنى تېپىش. بىر ۋاقىتتا بىر گېمانى قۇرۇش، ئۇنى ئۆلچەش ئارقىلىق ئىسباتلاش ياكى ئىنكارىتۇش، شۇنداقلا كودنى ئۆزگəرتىش.',
          title: 'خاتالىقنى تېپىش'
        },
        'tighten-diff': {
          body: 'بۇ ئۆزگىرىشنى مەسىلەنى ھەل قىلىدىغان ئەڭ كىچىك diff كى چۈشۈرۈش. نېمىلەرنى نېمىگە تاشلايدىغانلىقىڭىزنى تىزملىش.',
          title: 'diff نى كىچىك تۇتۇش'
        },
        'scaffold-feature': {
          body: '[feature] نى باشىدىن ئاخىرىگىچە قۇرۇش: سانلىق مەلۇمات مودېلى, كىرىش نۇقتىسى, سىناقلار ۋە ھۇججەتلەر. ياراتقان ھەر بىر fayl نىڭ نومۇرىنى يازىش.',
          title: 'فېچۇر قۇرۇش'
        },
        'write-readme': {
          body: 'بۇ پراجېكت ئۈچۈن README يازىش: ئۇنىڭ نېمىنى قىلىدىغانلىقى, قانداق ئىشلىتىلىدىغانلىقى, قانداق تەسدىقلىنىدىغانلىقى ۋە بىلىنىدىغان چەكلىمىلەر.',
          title: 'README يازىش'
        },
        'api-endpoint': {
          body: '[resource] ئۈچۈن endpoint قوشۇش: يول, تەسدىقلەش, خاتالىق ھالەتلىرى ۋە ھەر بىر ھالەت ئۈچۈن بىر سىناق. مەۋجۇت نۇمۇنەلارغا ئەمەل قىلىش.',
          title: 'endpoint قوشۇش'
        },
        'ui-component': {
          body: 'مەۋجۇت ئاساسلىق قۇرۇلمىلار بىلەن [component] نى قۇرۇش: يۈكلەيىش, بوش, خاتالىق ۋە تولۇق ھالەتلەر, شۇنداقلا كىبوردىكە كىرىش.',
          title: 'UI كۆمپونېنتىنى قۇرۇش'
        },
        'sample-data': {
          body: '[entity] ئۈچۈن ھەقىقىي سىپىتىدىكى سىناق مەلۇماتلىرىنى ياراتىش: UI تۇرلىغان بولۇشى كېرەك بولغان چەتكى سېتۇتسىيىلارنى كۆرسىتىدىغان 20 سەتتە مەلۇمات.',
          title: 'سىناق مەلۇماتلىرىنى ياراتىش'
        },
        'rename-across': {
          body: '[ئەسكى نومەن]نى [يېڭى نومەن]گە ھەر يەردە، شۇندىغچە تېستلار، ھۆججەتلەر ۋە كونپىگوراسىيىدە ئالماشتۇرۇڭ. تahrىرلەپ باشلاشتىن ئالدىن تىزىملىنىشنى كۆرسەتڭ.',
          title: 'كود بازاسىدا نومەننى ئالماشتۇرۇڭ'
        },
        'extract-function': {
          body: '[block] نى سىناق بىلەن بىرگە ئاتالغان فۇنكسىيەگە ئايرىڭ. ھەرىكىتىنى ئوخشاش ساقلاڭ ۋە ئىسمنىڭ نېمە ئۈچۈن ماس كېلىدىغانلىقىنى ئېيتىڭ.',
          title: 'فۇنكسىيىنى ئايرىڭ'
        },
        'migrate-api': {
          body: '[چاقىرىش ئورنى]نى [يېڭى API]گە كۆچۈرۈڭ. ھەر بىر خۇسۇسىيىتنىڭ پەرقىنى تىزىملىكە قىلىڭ ۋە ھەر بىرىنى تېست بىلەن قاپلاڭ.',
          title: 'يېڭى APIگە كۆچۈرۈڭ'
        },
        'update-deps': {
          body: '[تاسىپىيىيىت]نى ئەڭ يېڭى ماس كېلگەن wersىيىگە يېڭىلاڭ، تەكسۈرۈشلەرنى ئىشلىتىڭ ۋە نېمىلەر بۇزۇلغانلىقىنى ۋە ئۇنىتۇش ئۈچۈن قېلىنغان ئالماشتۇرۇشلارنى خەۋەر قىلىڭ.',
          title: 'تاسىپىيىيىتلەرنى يېڭىلاڭ'
        },
        'format-pass': {
          body: '[يول]دا فورماتتۇرغۇچىنى ئالدىن ئايرىلما كۆمىت (commit) سۈپىتتە ئىشلىتىڭ، تاكى كېيىنكى ھەقىقىي ئالماشتۇرۇش ئوقۇشقا ئاسان بولسۇن. بۇنىڭ پەقەت فورماتتۇرۇش ئىكەنلىكىنى ئىسپاتلاڭ.',
          title: 'پەقەت فورماتتۇرۇش باسقۇچى'
        },
        'tour-codebase': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'كود بازاسىنى كۆزەتڭ'
        },
        'teach-concept': {
          body: 'مەڭگە [تۇشۇنچى]نى ئۆگەتڭ، بۇنى [بىيىيىتلىك نەرسە] ھەققىدە بىلگەنلەرىمدىن باشلاڭ، بىرتا ئىشلىپ چىقىلغان مىسال ۋە بىرتا خەتانىڭ ئالدىدا ئۆگەتڭ.',
          title: 'تۇشۇنچىنى ئۆگەتڭ'
        },
        'trace-dataflow': {
          body: '[قىيمەت]نىڭ سىستېمىگە كىرگەن ئورنىدىن باشلاپ، ساقلانغان ۋە كۆرسەتىلغان ئورنىقىچە ئىزىنى تەكشۈرۈڭ. ھەر بىر ئۆتۈش نۇقتىسىنى فایل ۋە فۇنكسىيىيىت بىلەن ئاتلاڭ.',
          title: 'Recover a broken state'
        },
        'quiz-me': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'مەڭنى سىناڭ'
        },
        'reading-list': {
          body: 'مەڭگە [مەۋزۇ] ھەققىدە قىسقا ئوقۇش تىزىملىكىنى بېرىڭ: ئالدىن ئاساسلىق مەنبەلەرنى، ھەر بىرىنىڭ نېمەگە جاۋاب بېرگەنلىكىنى ۋە نېمەگە جاۋاب بېرمىگەنلىكىنى كۆرسەتڭ.',
          title: 'ئوقۇش تىزىملىكىنى تەرتىپلەڭ'
        },
        'profile-hotpath': {
          body: '[يول ياكى فۇنكسىيىيىت]نى پڕۆفىللەڭ (profile) ۋە ئەڭ كۆپ ۋاقىت/رېسۇرسس تېگىدىغان ئۈچ نۇقتىنى سانلار بىلەن ئاتلاڭ. Ўلچەش تەكرارلانىپ تەكشۈرۈلمەگىچە ھېچ نەرسىنى ئالماشتۇرماڭ.',
          title: 'ئىسسىق يولنى پڕۆفىللەڭ'
        },
        'reduce-tokens': {
          body: '[پڕۆمپت ياكى سوراغ]نىڭ توكېن (token) تېگىدىغان چىغىملىرىنى، جاۋابنى ئۆزگәرتىدىغان قىسملارنى يوقىتمىسلىك، يېرىمىغا تۆۋۈشۈرۈڭ. ئالدىنقى ۋە كېيىنكى ھالەتنى كۆرسەتڭ.',
          title: 'توكېن چىغىملىرىنى تۆۋۈشۈرۈڭ'
        },
        'cache-plan': {
          body: '[call] ئۈچۈن كېشنى لايىھەلەڭ: ئاچقۇچ، ئىناۋەتسىزلىنىش، كونىرىش خەۋپى ۋە كونىراپ قالغان ئوقۇشنىڭ يۈز بېرەلمەيدىغانلىقىنى ئىسپاتلايدىغان سىناق.',
          title: 'كەش قوشۇش'
        },
        'query-tuning': {
          body: '[سوراغ]نى تېزلاڭ ۋە ئالدىنقى ۋە كېيىنكى رەئىيىتلىك پلاننى كۆرسەتڭ. ئەگەر پلان ئۆزگәرمەسە، شۇنى ئاچىقلاڭ ۋە توختىڭ.',
          title: 'سۇراؤنى تەڭشەش'
        },
        'bundle-size': {
          body: '[bundle] نىڭ نېمى سەۋەبىتىن [size] چەڭلىگەنلىكىنى چۈشەندۈرۈش ۋە ئىشلىشىگە تەسىر قىلماسلىق سۇراتتا ئۇنى ئېلىپ تاشلاش. ئەگىملىك تېگىشلىك پەرقىنى ئىسپاتلاش.',
          title: 'باندەلنى كىچىكْرىتىش'
        },
        'set-tone': {
          body: 'مۇندىن كېيىن [tone, مەسىلەن: قىسقا ۋە ئېچىق] ئۇسلوبىدا جاۋاب بېرىڭ. كود ۋە كۆمىتلەرنى ئىنگلىز تىلىدا ساقلاڭ.',
          title: 'ئاھاڭنى بەلگىلەڭ'
        },
        'set-format': {
          body: 'ئەۋۋەل نىجاتىنى، كېيىن ئەڭ كۆپ ئۈچ سەتەر قوللاپ بەرگۈچى سۆز بېرىڭ. كىرىش سۆز ۋە خۇلاسە قىلمىڭ.',
          title: 'جاۋاب فورماتىنى بەلگىلەڭ'
        },
        'define-boundaries': {
          body: 'بۇ پڕۆيېكت ئۈچۈن بۇ قايدىلەرنى ئەسلىمەڭ: ھەمىشە [مۇنى قىلىڭ], ھېچقانداق ۋاقىت [مۇنى قىلماڭ]. يەنە سورايدىغانسىز، شۇلارنى قوللىڭ.',
          title: 'قىلىنىدىغان ۋە قىلىنمايدىغانلارنى بەلگىلەش'
        },
        'remember-context': {
          body: 'مۇنى تۇراتقىز كۆڭۈل سىزىمى سۈپىتتە ساقلاڭ: [fact]. كېيىنكى سېسىيەلەردە سورايدىغانسىز، شۇنى ئىشلىتىڭ.',
          title: 'بۇ كۆڭۈل سىزىمىنى ئەسلىمەش'
        },
        'explain-my-style': {
          body: 'سوڭقى سۆزلىرىمكە قارىغاندا، ئىشلىش ئۇسلوبۇمنى بەش نۇقتىدا تەۋسىپ بېرىڭ، كېيىن ئۇنىڭغا ماس كېلىش ئۈچۈن نېمىنى ئۆزگəرتىش كېرەكلىكىنى ئاېيتىڭ.',
          title: 'ئۇسلوبۇمنى ئوقۇش'
        },
        'release-checklist': {
          body: '[version] ئۈچۈن چىقىش تەكسىرۇش تىزىملىكىنى يازىڭ: نېمىلەر تەسدىقلاندى، نېمىلەر چىقىدۇ، نېمىلەر ئاچقۇچلىق بېيان قىلىنىدۇ ۋە ئارتىغا قايتۇش تريگگىرى.',
          title: 'چىقىش تەكسىرۇش تىزىملىكى'
        },
        'migration-plan': {
          body: '[change] ئۈچۈن مىگراسىيە رەپىنى يازىڭ: قadamلار تىزىملىكى، قايسى قىسمىق ئىككى مەرتەبە بىخەتەر ئىشلەيدۇ ۋە ھەر بىر باسقۇچنى قانداق تەسدىقلىش كېرەك.',
          title: 'مىگراسىيە رەپى'
        },
        'test-plan': {
          body: '[feature] ئۈچۈن سىناق رەپىنى يازىڭ: مۇھىم سىناقلار، ھەر بىرى ئۈچۈن بىر سىناق ۋە ئەۋۋەل قايسىنى يازىدىغانلىقىڭىز.',
          title: 'سىناق رەپى'
        },
        'risk-register': {
          body: '[plan] نىڭ خەتەرلىرىنى ئېيقتىلىشى، تەسىرى ۋە ھەر بىرى ئۈچۈن ئەڭ ئارزان بىلەن ئىلگىرى سىگناللار بىللە تىزىملىڭ.',
          title: 'خەتەر رېيسترى'
        },
        'rollback-plan': {
          body: '[change] ئۈچۈن ئارتىغا قايتۇش رەپىنى يازىڭ: ئارتىغا قايتۇش قadamلىرى، قايسى سانالار ساقلىنىشى كېرەك ۋە ئارتىغا قايتۇش مۇۋەپپەقىيەتلىگەنلىكىنى قانداق ئىسپاتلاش كېرەك.',
          title: 'ئارتىغا قايتۇش رەپى'
        },
        'debug-repro': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'تى끌ىنىشنى تەييارلاش'
        },
        'read-stacktrace': {
          body: 'بۇ ستېك ئىزىنى ئوقۇڭ، بىزگە تەۋە بولغان بىرىنچى رامكىنىڭ ئىسمىنى ئېيتىڭ ۋە شۇ پەيتتە كودنىڭ قانداق ھالەتتە ئىكەنلىكىنى ئېيتىڭ.',
          title: 'ستەك تىزىملىنىشنى ئوقۇش'
        },
        'flaky-test': {
          body: '[test] نىڭ نېمە ئۈچۈن تۇرمىسىزلىك بىلەن ئىشلىىدىغانلىقىنى تەتقىق قىلىڭ: ۋاقىت، ئورتاق ھالەت ياكى مۇھىت؟ دالىللەرنى ھېساپلاڭ، ئاندىن سەۋەبنى ھەل قىلىڭ.',
          title: 'تۇرمىسىز تېستنى تۆگىرىتەك'
        },
        'env-diff': {
          body: '[thing] ئىشلەيدىغان مۇھىت بىلەن ئىشلەمەيدىغان مۇھىتنى سىلاڭ: نۇسخىلار، يوللار، مۇھىت ئۆزگەرچىچىلىرى، ھوقۇقلار.',
          title: 'مۇھىتلەرنى سىلاشتۇرۇش'
        },
        'recover-state': {
          body: 'بۇ ھالەت بۇزۇلغان: [symptom]. نېمىلەرنىڭ ھالەن ساق بىلەن قالغانلىقىنى تەتقىق قىلىڭ، ئۇلارنى ساقلاڭ، ئاندىن ھەر بىر تەستىكلەنگەن قەدەم بىلەنتەكتە تۇزارتۇڭ.',
          title: 'بۇزۇلغان ھالەتنى ئەسلىگە كەلتىرىش'
        }
      }
    }
  },
  statusStack: {
    coding: {
      scopeLastTurn: 'ئاخىرقى ناۋاق',
      commit: 'تەۋەش',
      commitAndPush: 'تەۋەش ۋە سۈرۈش',
      commitPlaceholder: 'خەتەر (⌘↵ بىلەن تەۋەش)',
      generateCommitMessage: 'تەۋەش خەتەرىنى ھەاسىل قىلىش',
      stopGenerating: 'ھەاسىل قىلىشنى توختىتىش',
      createPr: 'PR قۇرۇش',
      openPr: 'PR ئېچىش',
      ghMissing: 'GitHub CLI (`gh`) نى ئورنىتىپ، PR ئېچىش ئۈچۈن كىرىش',
      agentShip: 'OpenAmer دىن PR ئېچىشنى سۈلەپ',
      agentShipPrompt:
        'ھازىرقى ئۆزگىرىشلەرنى تەكشۈرۈپ، ئېنىق conventional-commit خەتەرى بىلەن تەۋەشلەپ، شاخانى سۈرۈپ ۋە pull request ئېچىڭ.',
      newBranch: 'يېڭى شاخا',
      worktrees: 'ئىشلەش تېرى',
      title: 'خىزمەت دەرىخى',
      noBranch: 'تارماق يوق',
      detached: 'ئايرىلغان',
      clean: 'پاكىز',
      changed: count => `${count} ئۆزگەرتىلدى`,
      ahead: count => `${count} ئالدىدا`,
      behind: count => `${count} كەينىدە`,
      review: 'قايتا كۆرۈش',
      close: 'ياپىش',
      openChanges: 'ئۆزگىرىشلەرنى ئاچىش',
      openFile: 'فایلنى ئاچىش',
      stage: 'باشقۇرۇش (Stage)',
      unstage: 'باشقۇرۇشتىن چىقىش (Unstage)',
      stageAll: 'بارلىقىنى باشقۇرۇش',
      viewAsTree: 'دارا شەكىلىدە كۆرۈش',
      viewAsList: 'تىزىملىق شەكىلىدە كۆرۈش',
      revert: 'قايتۇرۇش',
      revertAll: 'بارلىقىنى قايتۇرۇش',
      revertConfirm:
        'بۇ فایلدىكى ئۆزگىرىشلەرنى تاشلاپ، تەسدىقلانغان ھالەتكە قايتۇرۇشنى خاھلايسىز؟ بۇ ئامالنى بېرىكەيمەي بولمايدۇ.',
      revertAllConfirm:
        'بارلىق ئۆزگىرىشلەرنى تاشلاپ، فایللەرنى تەسدىقلانغان ھالەتكە قايتۇرۇشنى خاھلايسىز؟ بۇ ئامالنى بېرىكەيمەي بولمايدۇ.',
      staged: 'باشقۇرۇلدى (Staged)',
      noChanges: 'ئۆزگىرىش يوق',
      notRepo: 'Git رېپوزىتارىياسى ئەمەس',
      noDiff: 'كۆرسىتىدىغان پەرق يوق',
      scopeUncommitted: 'تەسدىقلانمىغان',
      scopeBranch: 'شاخ (Branch)',
      branchOffFrom: base => `${base} دىن يېڭى شاخ ياراتىش`,
      switchTo: branch => `${branch} كى ئۆتۈش`,
      switchFailed: branch => `${branch} كى ئۆتەلمىدى`
    },
    agents: 'ۋاكالەتچىلەر',
    background: count => `${count} ئارقا سۇپا`,
    subagents: count => `${count} تارماق ۋاكالەتچى${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ۋەزىپىلەر ${done}/${total}`,
    running: 'ئىجرا قىلىنىۋاتىدۇ',
    stop: 'توختىتىش',
    dismiss: 'تاقاش',
    exit: code => `چېكىنىش ${code}`
  },
  updates: {
    stages: {
      idle: 'تەييارلىنىۋاتىدۇ…',
      prepare: 'تەييارلىنىۋاتىدۇ…',
      fetch: 'چۈشۈرۈۋاتىدۇ…',
      pull: 'ئاستا-ئاستا يېقىنىدۇ…',
      pydeps: 'ئاخىرىنى توشۇرۇۋاتىدۇ…',
      update: 'OpenAmer يېڭىلنىۋاتىدۇ…',
      rebuild: 'كۆرۈنمە ئەپىنى قايتا قۇرۇۋاتىدۇ…',
      restart: 'OpenAmer قايتا باشلانىۋاتىدۇ…',
      done: 'يالڭىلاش تاماملاندى',
      manual: 'تېرمىنال ئارقىلىق يالڭىلاش',
      guiSkew: 'ئىشپىش (Desktop app) يالڭىلاش',
      error: 'يالڭىلاش توختاتىلدى'
    },
    maybeLater: 'كېيىن',
    manualTitle: 'تېرمىنالدىن يېڭىلاڭ',
    manualBody:
      'OpenAmer نى بۇيرۇن تېرمىنالىدىن ئورنى_tickirdىڭىز، شۇ ئورۇندا يېڭىلاشمۇ ئىجرا بولىدۇ. بۇنى تېرمىنالىڭىزغا چاپ قىلىڭ:',
    manualPickedUp: 'OpenAmer نى كېيىن قايتا ئاشخانىسىدا ئەپ قىلغاندا يېڭى نەشرىنى ئۆزىگە ئالغان بولىدۇ.',
    guiSkewTitle: 'تېڭگە ئەپ ئەپىنى يېڭىلاڭ',
    guiSkewBody:
      'ئارقا سۇپا يېڭىلاندى، ئەمما بۇ تېڭگە ئەپ پەكيتى ئۆزگەرمىدى. ماسلىقىنى ساقلاش ئۈچۈن OpenAmer تېڭگە ئەپىنى يېڭىلاڭ ياكى قايتا ئورنىتىڭ (`AppImage` / `.deb` / `.rpm`).',
    copy: 'نەقل',
    copied: 'نەقل قىلىندى',
    done: 'تامام',
    applyingBody:
      'OpenAmer يېڭىلاشقۇچى ئۆزىنىڭ كۆزنىكىدە ھەم يېڭىلاشنى ئۆز ئىچىگە ئالغاندىن كېيىن OpenAmer نى ئۆزى قايتا ئاچىدۇ. يېڭىلىشۋاتقاندا OpenAmer نى ئۆزىڭىز قايتا ئاشخانىسىدا ئەمەس.',
    applyingBodyBackend:
      'يېراقلىق ئارقا سۇپا يېڭىلاشنى ئىجرا قىلىپ قايتا باشلايدۇ. ئۇ قايتا كەلگەندە OpenAmer ئۆزىنى ئۆزلۈكىدىن قايتا ئۇلايدۇ.',
    applyingClose: 'يېڭىلاش ئىجرا بولغۇچە بۇ كۆزنىك تاقىلىدۇ، ئاندىن OpenAmer ئۆزىنى قايتا ئاچىدۇ.',
    errorTitle: 'يېڭىلاش تاماملانمىدى',
    errorBody: 'خاتىرىڭىز قەتتى، ھېچنېمە يوغۇپ بولمىدى. ھازىر قايتا سىنايلىسىڭىز بولىدۇ.',
    notNow: 'ھازىر ئەمەس',
    applyStatus: {
      preparing: 'ئارقا سۇپا يېڭىلىنىۋاتىدۇ…',
      pulling: 'ئارقا سۇپا يېڭىلاشتىن باشلاندى…',
      restarting: 'يېڭىلاشنى قىلاش ئۈچۈن ئارقا سۇپا قايتا باشلاۋاتىدۇ…',
      notAvailable: 'بۇ ئارقا سۇپا ئۈچۈن يېڭىلاش تەمىن ئەمەس.',
      failed: 'ئارقا سۇپا يېڭىلاش مەغلۇپ بولدى.',
      noReturn:
        'ئارقا سۇپا تەرەپ قايتا ئونلاين بولمىدى. يېڭىلاش تاماملانمىغان بولۇشى مۇمكىن — ئارقا سۇپا ماشىنىسىنى تەكشۈرۈڭ.'
    },
    appErrors: {
      updateLocked:
        'يېڭىلاش بىكار قىلىندى: باشقا OpenAmer كۆرۈنمە ياكى openamer نى ئىجرا قىلىۋاتقان تېرمىنال بۇ قاچىلاشنى ئېچىق تۇرۇپتۇ. تاقلاپ قايتا سىناڭ.',
      updateFailed: 'يېڭىلاش تاماملانمىدى. خاتىرىڭىز بولمىسىڭ — ھېچنېمە يوق بولدى. ھازىر قايتا سىناپ بېقىڭ.'
    },
    checking: 'يالڭىلاشلارنى ئىزدىۋاتىدۇ…',
    checkFailedTitle: 'يالڭىلاشلارنى تەكشۈرەلمىدى',
    tryAgain: 'قايتا سىناپ كۆرۈش',
    notAvailableTitle: 'يالڭىلاش يوق',
    unsupportedMessage: 'OpenAmer نىڭ بۇ نۇسخىسى ئاپپلىكاتسىون ئىچىدە ئۆزىنى يالڭىلايالمىيدۇ.',
    connectionRetry: 'تارمىق بىيىلانىشىنى تەكشۈرۈپ، قايتا سىناپ كۆرۈڭ.',
    latestBody: 'سىز ئەڭ يېڭى نۇسخىنى ئىشلىتىۋاتسىز.',
    latestBodyBackend: 'بەكېند (Backend) ئەڭ يېڭى نۇسخىدە ئىشلىۋاتىدۇ.',
    allSetTitle: 'بارلىقى تەكميللەندى',
    availableTitle: 'يېڭى يالڭىلاش بار',
    availableBody: 'OpenAmer نىڭ يېڭى نۇسخىسى ئورنىتىشقا تەييار.',
    availableTitleBackend: 'بەكېند يالڭىلاشى بار',
    availableBodyBackend: 'بىيىلانغان OpenAmer بەكېندىنىڭ يېڭى نۇسخىسى ئورنىتىشقا تەييار.',
    availableBodyNoChangelog: 'يېڭى نۇسخى تەييار. بۇ ئورنىتىش تۈرى ئۈچۈن چىقىش ئەسلىرې يوق.',
    updateNow: 'ھازىر يالڭىلاش',
    moreChanges: count => `+ يەنە ${count} ئۆزگەرتىش${count === 1 ? '' : 's'} كىرگۈزۈلدى.`
  },
  install: {
    installLocalDesc: 'OpenAmer نى چۈشۈرۈپ، Python مۇھىتىنى قۇرۇپ، مۇش ئۈسكۈنىدە ئارقا مۇلازىمېتىنى ئىجرا قىلىڭ.',
    localStartUnavailable: 'يەرلىك ئورنىتىشنى باشلاشقا بولمىدى. OpenAmer ئۈسكۈنىسىنى قايتا باشلاپ، قايتا سىناڭ.',
    remoteSetupTitle: 'بار بولغان OpenAmer غا ئۇلىنىڭ',
    remoteSetupDesc:
      'گەيۋېي ئادرېسىنى كىرگۈزۈڭ. OpenAmer ئۈسكۈنىسى توكەن ياكى توركۆرگۈدە كىرىش ئېھتىياجى بارلىقىنى بايغا ئېلىدۇ.',
    remoteUrlTitle: 'گەيۋېي ئادرېسى',
    remoteUrlDesc: 'OpenAmer گەيۋېيىنىڭ ئاساسىي ئادرېسىنى ئىشلىتىڭ؛ يەرنىڭ غەربىي تەرىپى بولسا `https://` نى قوشۇڭ.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'گەيۋېي ئىسپات قىلىشى بايغا ئېلىنىۋاتىدۇ...',
    probeError: 'ئۇ OpenAmer گەيۋېيىغا يېتەلمىدىڭ.',
    identityProvider: 'مەستۇرىڭىزنىڭ كىملىك تەمىنلىگۈچىسى',
    authTitle: 'ئىسپات قىلىش',
    authSignedIn: 'توركۆرگۈدە كىرىش تاماملاندى.',
    connected: 'ئۇلاندى',
    signIn: 'كىرىڭ',
    enterUrlFirst: 'ئاۋۋال گەيۋېي ئادرېسىنى كىرگۈزۈڭ.',
    signInIncomplete: 'ئىسپات قىلىش تاماملانغانغىچە كىرىش كۆزنىكى تاقالدى.',
    tokenTitle: 'سىسسيە توكېنى',
    tokenDesc: 'يەرنىڭ غەربىي تەرىپى گەيۋېيىنىڭ `.env` ھۆججىتىدىن سىسسيە توكېنىنى چاپقا قىلىڭ.',
    pasteSessionToken: 'سىسسيە توكېنىنى چاپقا قىلىڭ',
    incompleteSignInTest: 'OAuth چەكلىك گەيۋېيىنى سىناشتىن بۇرۇن كىرىڭ.',
    stageStates: {
      pending: 'ساقلىنىۋاتىدۇ',
      running: 'ئورنىتىلىۋاتىدۇ',
      succeeded: 'تاماملاندى',
      skipped: 'ئاتلاپ قۇرۇلدى',
      failed: 'ئەسەرگە كەلدى'
    },
    oneTimeTitle: 'OpenAmer بىر قېتىملىق قاچىلاشقا needs',
    installCommand: 'قاچىلاش بۇيرۇقى',
    copyCommand: 'بۇيرۇقنى كۆچۈرۈش',
    viewDocs: 'قاچىلاش ھۆججەتلىرىنى كۆرۈش',
    installTo: 'قاچىلىش نەگە بولىدۇ',
    retryAfterRun: 'مەن ئىجرا قىلدىم — قايتا سىناڭ',
    setupChoiceTitle: 'OpenAmer Desktop نى تەڭشەش',
    setupChoiceDesc:
      'بۇ ئەپنى سىز ئالدىنلا ئىجرا قىلىۋاتقان OpenAmer تەۋەسى بىلەن ئۇلاڭ، ياكى بۇ كومپيۇتېردا OpenAmer نى يەرلىك قاچىلاڭ.',
    connectExistingTitle: 'بار بولغان OpenAmer غا ئۇلاڭ',
    connectExistingShort: 'بار بولغانىغا ئۇلاڭ',
    connectExistingDesc:
      'سېسىن بېلىشى تېگى ياكى توركۆرگۈ ئىشلىتىش بىلەن يىراقتىكى ئارقا سۇپا بىلەن ئىشلىتىڭ. يەرلىك قاچىلاش باشلانمايدۇ.',
    installLocalTitle: 'OpenAmer نى يەرلىك قاچىلاڭ',
    incompleteTokenTest: 'بۇ توكېنى سىناشتىن ئاۋال كىرىڭ.',
    testConnection: 'ئۇلىنىشنى سىنا',
    applyRemote: 'قويۇش ۋە قايتا ئۇلىنىش',
    backToSetup: 'قايتا',
    failedTitle: 'توكىش سەپسىز بولدى',
    settingUpTitle: 'OpenAmer Agent تەڭشەۋاتىلىۋاتىدۇ',
    finishingTitle: 'ئاخىرىنى تۈگۈللەش',
    failedDesc:
      'توكىش باسقۇچلىرىنىڭ بىرى سەپسىز بولدى. Windows تە ئەگەر باشقا OpenAmer CLI ياكى مەسئۇل ئىشلەپ تۇرۇەتە بولسا، بۇ پەتە كۆرۈلۈشى مۇمكىن. ئىشلەپ تۇرۇەتەن OpenAmer نى ھەممىسىنى توختىتىپ، قايتا سىناڭ. تەپسىلات ياكى مەسئۇل خاتىرىسىنى كۆرۈپ، تولۇق خاتىرىنى ئېنىڭ.',
    activeDesc:
      'بۇ بىر قېتىملىق تەڭشەش. OpenAmer توكىشچىسى تەئەنلىكلەرنى چۈشۈرۈپ، مەسىلىڭىزنى تەڭشەۋاتىدۇ. كېيىنكى ئىشلەتكەنلەر بۇ باسقۇچنى ئاتلايدۇ.',
    fetchingManifest: 'توكىش مانېفېستىنى ئېلىۋاتىدۇ...',
    error: 'خاتا',
    hideOutput: 'توكىش چىقىرىشىنى يوشۇر',
    showOutput: 'توكىش چىقىرىشىنى كۆرسەت',
    noOutput: 'تېخى چىقىرىش يوق.',
    cancelling: 'بىكار قىلىۋاتىدۇ...',
    cancelInstall: 'توكىشنى بىكار قىل',
    transcriptSaved: 'تولۇق خاتىرە ساقلاندى',
    copiedOutput: 'نەقلدى!',
    copyOutput: 'چىقىرىشنى نەقل',
    reloadRetry: 'قايتا يۈكلەپ، قايتا سىنا',
    unsupportedDesc: platform =>
      `ئوتوماتىك بىرىنچى قېتىم ئورنىتىش ${platform} دا ھالىچە بار ئەمەس. تېرمىنالنى ئاچىپ تۆۋەندىكى بۇيروقنى ئىشلىتىڭ، كېيىن بۇ ئاپپلىكاتسىوننى قايتا باشلاڭ. كېيىنكى قېتىم باشلىغاندا بۇ قەدەم تاشلىنىدۇ.`,
    authNeedsOauth: provider => `بۇ شتۇزنى سىناپ كۆرۈشتىن ئالدىن ${provider} بىلەن كىرىڭ.`,
    signInWith: provider => `${provider} بىلەن كىرىش`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} غا ئۇلاندى.`,
    progress: (completed, total) => `${completed} / ${total} قەدەم تاماملاندى`,
    currentStage: stage => ` -- ھازىر: ${stage}`,
    lines: count => `${count} قۇر${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent بىلەن تەييارلاپ بېرىەللى',
    headerDesc: 'چاڭشۇن باشلاش ئۈچۈن مودېل تەمىنلىگۈچىگە ئۇلاڭ. كۆپتوپ خالاللار بىر چېكىش بىلەن تاماملىنىدۇ.',
    preparingInstall: 'OpenAmer قاچىلاشنى تاماملاۋاتىدۇ. ئالدىنقى قېتىمدا ئادەتتە بىر مىنۇتتىنمۇ ئاز ۋاقىت كېتىدۇ.',
    starting: 'OpenAmer باشلىنىۋاتىدۇ…',
    lookingUpProviders: 'تەمىنلىگۈچىلەر تەپسىللىنىۋاتىدۇ...',
    collapse: 'يىغىش',
    otherProviders: 'باشقا تەمىنلىگۈچىلەر',
    haveApiKey: 'مېنىڭ API ئاپچىرى بار',
    chooseLater: 'تەمىنلىگۈچىنى كېيىن تاللايمەن',
    recommended: 'تەۋسىيە قىلىنغان',
    connected: 'ئۇلاندى',
    featuredPitch: 'بىر ئە اشتىرام، 300+ ئالغۇن مودېل — OpenAmer نى ئىجرا قىلىشنىڭ تەۋسىيە قىلىنغان يولى',
    fireworksPitch: 'بىۋاسىتە مودېل API — Fireworks تەرىپىدىن ئورۇندۇرۇلغان ئالغۇن مودېللار',
    openRouterPitch: 'بىر ئاپچىر، يۈزلىگەن مودېل — مۇقىم ئەسۋاب',
    apiKeyOptions: {
      fireworks: {
        short: 'بىۋاسىتە مودېل API',
        description: 'Fireworks AI تەرىپىدىن ئورۇندۇرۇلغان مودېللارغا بىۋاسىتە يېتەش.'
      },
      openrouter: {
        short: 'بىر ئاپچىر، نۇرغون مودېل',
        description: 'يۈزلىگەن مودېلنى بىرلا ئاپچىر ئارقىلىق تەمىنلەيدۇ. يېڭى قاچىلاشلىرى ئۈچۈن مۇقىم ئەسۋاب.'
      },
      openai: {
        short: 'GPT دەرىجىلىك مودېللار',
        description: 'OpenAI مودېللىرىغا بىۋاسىتە يېتەش.'
      },
      gemini: {
        short: 'Gemini مودېللىرى',
        description: 'Google Gemini مودېللىرىغا بىۋاسىت زىيارەت.'
      },
      xai: {
        short: 'Grok مودېللىرى',
        description: 'xAI Grok مودېللىرىغا بىۋاسىت زىيارەت.'
      },
      local: {
        short: 'ئۆزى تۇرغۇزۇلغان',
        description:
          'OpenAmer نى يەرلىك ياكى ئۆزى تۇرغۇزۇلغان OpenAI-بىلەن ماس كېلىدىغان ئېنتېرپېتغا بۇرۇڭ (vLLM، llama.cpp، Ollama، ئۇنىڭغا ئوخشاش).'
      }
    },
    backToSignIn: 'كىرىش بېكىتىگە قايتىش',
    getKey: 'ئاچقۇچ ئېلىش',
    replaceCurrent: 'ھازىرقى قىممەتنى ئالماشتۇرۇش',
    pasteApiKey: 'API ئاچقۇچىنى قويۇش',
    localApiKeyPlaceholder: 'API ئاچقۇچى (ئىختىيارى — ئەگەر ئېنتېرپېت ئاچقۇچ تەلەپ قىلسا)',
    couldNotSave: 'ئىسپاتنى ساقلاپ بولمىدى.',
    connecting: 'ئۇلىنىۋاتىدۇ',
    update: 'يېڭىلاش',
    flowSubtitles: {
      pkce: 'تەھرىرىڭىزنىڭ توركۆرگۈچىنى ئېچىپ كىرىڭ، ئاندىن بۇ يەرگە داۋاملاشتۇرۇڭ.',
      device_code: 'توركۆرگۈچىڭىزدە دەلىللەش بېكىتى ئېچىلىدۇ — OpenAmer ئۆزلۈكىدىن ئۇلىنىدۇ.',
      external: 'تېرمىنالدا بىر قېتىم كىرىڭ، ئاندىن سۆھبەت قىلىشقا قايتىڭ.'
    },
    signInFailed: 'كىرىش مەغلۇپ بولدى. قايتا سىناڭ.',
    pickDifferentProvider: 'باشقا تەمىنلىگۈچى تاللاڭ.',
    authorizeThere: 'ئۇ يەردە OpenAmer غا ئىجازەت بېرىڭ.',
    copyAuthCode: 'ئىجاز كودىنى كۆچۈرۈپ تۆۋەندىكى ئورۇنغا خەتەرنىڭ.',
    pasteAuthCode: 'ئىجاز كودىنى تويۇڭ',
    reopenAuthPage: 'ئىجاز بەكتىنى قايتا ئېچىڭ',
    reopenSignInPage: 'كىرىش بەكتىنى قايتا ئېچىڭ',
    waitingAuthorize: 'ئىجاز بېرىشڭىزنى ساقلاۋاتىمىز...',
    signedIn: 'كىرگەنمەن',
    reopenVerification: 'دەلىللەش بەكتىنى قايتا ئېچىڭ',
    copy: 'كۆچۈرۈش',
    defaultModel: 'سۈكۈتتىكى مودېل',
    freeTier: 'ئۆزىلىكى دەرىجىسى',
    pro: 'پرو',
    free: 'ئۆزىلىكى',
    change: 'ئالماشتۇرۇش',
    startChatting: 'باشلاش',
    startingSignIn: provider => `${provider} ئۈچۈن كىرىش باشلىنىۋاتىدۇ...`,
    verifyingCode: provider => `كودىڭىزنى ${provider} ئارقىلىق تەكشۈرۈۋاتىدۇ...`,
    connectedProvider: provider => `${provider} ئۇلاندى`,
    connectedPicking: provider => `${provider} ئۇلاندى. سۈكۈتتىكى مودېلنى تاللاۋاتىدۇ...`,
    signInWith: provider => `${provider} ئارقىلىق كىرىش`,
    openedBrowser: provider => `توركۆرگۈچىڭىزدە ${provider} نى ئاچتۇق.`,
    autoBrowser: provider =>
      `توركۆرگۈچىڭىزدە ${provider} نى ئاچتۇق. ئۇ يەردە OpenAmer غا ھوقۇق بېرىڭ، ئاپتوماتىك ئۇلىنىسىز — كۆچۈرۈپ چاپلاش ھاجەتسىز.`,
    externalPending: provider =>
      `${provider} ئۆزىنىڭ CLI قورالى ئارقىلىق كىرىدۇ. بۇ بۇيرۇقنى تېرمىنالدا ئىجرا قىلىڭ، ئاندىن قايتىپ كېلىپ «كىردىم» نى تاللاڭ:`,
    deviceCodeOpened: provider => `توركۆرگۈچىڭىزدە ${provider} نى ئاچتۇق. بۇ كودنى ئۇ يەرگە كىرگۈزۈڭ:`,
    price: (input, output) => `ھەر مىليون توكېنغا كىرگۈزۈش ${input} / چىقىرىش ${output}`,
    docs: provider => `${provider} قوللانمىلىرى`
  },
  modelPicker: {
    title: 'مودېلنى ئالماشتۇرۇش',
    current: 'ھازىرقى:',
    unknown: '(ئېنىقسىز)',
    search: 'تەمىنلىگۈچى ۋە مودېللارنى سۈزەڭ...',
    noModels: 'ھېچقانداق مودېل تېپىلمىدى.',
    addProvider: 'تەمىنلىگۈچى قوشۇڭ',
    loadFailed: 'مودېللىرىنى يۈكلىيەلمىدى',
    noAuthenticatedProviders: 'ساقلانغان مۇلازىمەت تەمىنلىگۈچىلىرى يوق.',
    pro: 'ئالىي',
    proNeedsSubscription: 'ئالىي مودېللار ئۈچۈن OpenAmer نىڭ ھەق تۆلىنىدىغان ئەPrototype سۇناش تەييارلىقى كېرەك.',
    free: 'ھەقسىز',
    freeTier: 'ھەقسىز دەرىجىسى',
    priceTitle: 'مىليون توكېن بىرلىكىدىكى كىرگەن/چىققان باھاسى',
    wasPrice: 'بولدى'
  },
  modelVisibility: {
    title: 'مودېللىرى',
    search: 'مودېل ئىزدەش',
    noAuthenticatedProviders: 'ساقلانغان مۇلازىمەت تەمىنلىگۈچىلىرى يوق.',
    addProvider: 'مۇلازىمەت تەمىنلىگۈچى قوش…'
  },
  shell: {
    windowControls: 'ئېكران كۆرۈنمە كونتروللىرى',
    paneControls: 'تەڭ بۆلەك كونتروللىرى',
    appControls: 'ئەپ كونتروللىرى',
    modelMenu: {
      search: 'مودېل ئىزدەش',
      noModels: 'ھېچقانداق مودېل تېپىلمىدى',
      editModels: 'مودېللارنى تەھرىرلە…',
      refreshModels: 'مودېللارنى يېڭىلاش',
      fast: 'تېز'
    },
    modelOptions: {
      noOptions: 'بۇ مودېل ئۈچۈن تەڭشەك يوق',
      options: 'تەڭشەكلەر',
      thinking: 'ئويلىنىۋاتىش',
      fast: 'تېز',
      effort: 'كۈچ',
      minimal: 'ئەڭ تۆلۈك',
      low: 'تۆۋەن',
      medium: 'ئوتتۇرا',
      high: 'يۇقىرى',
      xhigh: 'بەك يۇقىرى',
      max: 'ئەڭ يۇقىرى',
      ultra: 'ئۇلترا',
      updateFailed: 'مودېل تەڭشىكىنى يېڭىلاش ئەقسىز بولدى',
      fastFailed: 'تېز ھالەتنى يېڭىلاش ئەقسىز بولدى'
    },
    gatewayMenu: {
      gateway: 'گەتۋەي',
      connected: 'ئۇلاندى',
      connecting: 'ئۇلىنىۋاتىدۇ',
      offline: 'تورسىز',
      inferenceReady: 'پەرەز قىلىش تەييار',
      inferenceNotReady: 'پەرەز قىلىش تەييار ئەمەس',
      checkingInference: 'باھالاش تىكىلىۋاتىدۇ',
      disconnected: 'ئۇلىنىش ئۈزۈلدى',
      openSystem: 'سىستېما سۇپىسىنى ئاچ',
      recentActivity: 'يېقىنقى پائالىيەت',
      viewAllLogs: 'بارلىق خاتىرىلەرنى كۆر →',
      messagingPlatforms: 'ئۇلانما سۇپىلىرى',
      connection: label => `ئۇلىنىش: ${label}`
    },
    statusbar: {
      hideTerminal: 'تېرمىنالنى يوشۇرۇش',
      gateway: 'شېرىش',
      gatewayReady: 'تەييار',
      gatewayNeedsSetup: 'تەڭشەك قىلىش كېرەك',
      gatewayChecking: 'تەكشۈرۈش',
      gatewayConnecting: 'ئۇلىنىش',
      gatewayOffline: 'تورسىز',
      gatewayRestarting: 'قايتا باشلۇلىۋاتىدۇ…',
      gatewayTitle: 'OpenAmer inference شېرىش ھالىتى',
      agents: 'ئاگېنتلار',
      closeAgents: 'ئاگېنتلارنى تاقاش',
      openAgents: 'ئاگېنتلارنى ئېچىش',
      openCron: 'Cron خىزمەتلىرىنى ئېچىش',
      webhooks: 'Webhookلار',
      openWebhooks: 'Webhookلارنى ئېچىش',
      starmap: 'خاتىرە گرافى',
      openStarmap: 'خاتىرە گرافىنى ئېچىش',
      turnRunning: 'ئىشلەۋاتىدۇ',
      currentTurnElapsed: 'ھازىرقى نۆۋەت ۋاقتى',
      unknown: 'نامەلۇم',
      restart: 'قايتا باشلاش',
      update: 'يېڭىلاش',
      updateInProgress: 'يېڭىلاش جۈريۈشتا',
      closeCommandCenter: 'بۇيرۇق مەركىزىنى تاق',
      openCommandCenter: 'بۇيرۇق مەركىزىنى ئاچ',
      showTerminal: 'تېرمىنالنى كۆرسەت',
      contextUsage: 'كونتېكستنىڭ ئىشلىتىلىشى',
      contextUsagePanel: {
        categories: {
          conversation: 'سۆھەبەت',
          memory: 'خاتىرە',
          rules: 'قۇرۇلار',
          skills: 'ماھرىتلەر',
          subagent_definitions: 'قوشۇمچە ئاگېنت ئېنىقىمىسى',
          system_prompt: 'سىستېما پۈتۈن نۇرى',
          tool_definitions: 'ئادەت ئېنىقىمىسى',
          mcp: 'MCP'
        },
        empty: 'تېخى كونتېكست سانلىق مەلۇماتى يوق',
        loading: 'تەكشۈرۈش تەڭدىكى…',
        title: 'كونتېكستنىڭ ئىشلىتىلىشى',
        percentFull: percent => `${percent}% تولدى`,
        tokenSummary: (used, max) => `${used} / ${max} توكېن`
      },
      openContextUsage: 'كونتېكستنىڭ ئىشلىتىلىش تەكشۈرۈشىنى ئېچىش',
      session: 'ئەسسىيە',
      runtimeSessionElapsed: 'ئىجرا ئەسسىيەسى ئۆتكەن ۋاقتى',
      yoloOn:
        'YOLO ئېچىق — خەتەرلىك بۇيرۇقلارنىڭ ئۆزلۈكىدىن تەسىرلىنىدۇ. تاقاش ئۈچۈن چېكىڭ. Shift+click ئۇنى ھەمميە بويىچە ئالماشتۇرىدۇ.',
      yoloOff:
        'YOLO تاقاق — خەتەرلىك بۇيرۇقلارنىڭ ئۆزلۈكىدىن تەسىرلىنىدۇغان قىلىش ئۈچۈن چېكىڭ. Shift+click ئۇنى ھەمميە بويىچە ئالماشتۇرىدۇ.',
      modelNone: 'يوق',
      noModel: 'مودېل يوق',
      switchModel: 'مودېل ئالماشتۇر',
      openModelPicker: 'مدان تاللەش',
      modelPinned: 'سىز تەختەپ قىلغان؛ يېڭى سۇھبەتلەردە تەڭىدىكى ئەسلى زىننەتنىڭ ئورنىغا بۇ ئىشلىتىلىدۇ',
      commitsBehind: (count, branch) => `${count} ئۆزگەرتىش ${count === 1 ? '' : 's'} ${branch} دىن ئارقىدا`,
      desktopVersion: version => `OpenAmer ئۈستەل يۈزى نەشرى ${version}`,
      backendVersion: version => `ئارقا ئۇچ نەشرى ${version}`,
      clientLabel: version => `خېرىدار نەشرى ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `يىراقتىكى: ${host}`,
      connectionCloud: host => `بۇلۇت: ${host}`,
      connectionCloudTooltip: host => `${host} دىكى OpenAmer بۇلۇتىغا ئۇلاندى · باشقۇرۇش ئۈچۈن چېكىڭ`,
      connectionSshTooltip: host => `SSH ئارقىلىق ${host} غا ئۇلاندى · باشقۇرۇش ئۈچۈن چېكىڭ`,
      connectionRemoteTooltip: host => `يىراقتىكى ئارقا ئۇچ ${host} غا ئۇلاندى · باشقۇرۇش ئۈچۈن چېكىڭ`,
      backendLabel: version => `ئارقا ئۇچ نەشرى ${version}`,
      commit: sha => `تاپشۇرۇش ${sha}`,
      branch: branch => `تارماق ${branch}`,
      subagents: count => `${count} تارماق ۋاكالەتچى${count === 1 ? '' : 's'}`,
      failed: count => `${count} مەغلۇپ بولدى`,
      running: count => `${count} ئىجرا قىلىنىۋاتىدۇ`,
      cron: 'ۋاقىت جەدۋىلى',
      modelTitle: (provider, model) => `مودېل · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'رۇخسەت ھالىتى',
      manual: 'قولدا',
      manualDescription: 'رۇخسەت تەلەپ قىلىدىغان مەشغۇلاتلاردىن بۇرۇن سوراڭ',
      smart: 'ئەقلىي',
      smartDescription: 'مەشغۇلاتلارنى ئۆز ئۈچىگە باھالا، زەرۈر بولغاندا سورا',
      off: 'تاقاق',
      offDescription: 'رۇخسەت سۇالىشسىز ئىجرا قىل',
      ariaLabel: mode => `تەستىقلاش ھالىتى: ${mode}`
    }
  },
  rightSidebar: {
    aria: 'ئوڭ يېقىن تەرەپ',
    panelsAria: 'ئوڭ يېقىن تەرەپ تاختىلىرى',
    files: 'ھۆججەت سىستېمىسى',
    terminal: 'تېرمىنال',
    noFolderSelected: 'پوچتا تاللانمىدى',
    changeCwdTitle: 'ئىشلەش مۇندەرىسىنى ئۆزگەرتىڭ',
    remotePickerTitle: 'يېراق پوچتا تاللاڭ',
    remotePickerDescription: 'ئۇلانغان مۇلازىمېتىردىكى پوچتا ھەيدەلەڭ.',
    remotePickerSelect: 'پوچتا تاللاڭ',
    openFolder: 'پوچتىنى ئاچڭ',
    refreshTree: 'تەرەك ئېكىسىنى يېڭىلاڭ',
    collapseAll: 'بارلىق پوچتىلارنى ھەيلەڭ',
    previewUnavailable: 'ئالدىن كۆرۈش مۇمكىن ئەمەس',
    noProjectTitle: 'پروjekت يوق',
    noProjectBody: 'ھۆججەتلەرنى كۆرۈپ، ئۆزگىرىشلەرنى تەكشۈرۈش ئۈچۈن پروjekت ئاچڭ.',
    noProjectOpen: 'ئاچىلغان پروjekت يوق',
    noDiffs: 'پەرقلەر يوق',
    unreadableTitle: 'ئوقۇش مۇمكىن ئەمەس',
    emptyTitle: 'بوش',
    emptyBody: 'بۇ مۇندەرىجە بوش.',
    treeErrorTitle: 'ھۆججەت تەختى خاتالىقى',
    treeErrorBody: 'بۇ مۇندەرىجىنى كۆرسەتكەندە ھۆججەت تەختىدە خاتالىق كۆرۈلدى.',
    tryAgain: 'قايتا سىناڭ',
    loadingTree: 'ھۆججەت تەختى يۈكلىنىۋاتىدۇ',
    loadingFiles: 'ھۆججەتلەر يۈكلىنىۋاتىدۇ',
    terminalHide: 'تېرمىنالنى يوشۇرۇڭ',
    terminalsAria: 'تېرمىناللار',
    terminalNew: 'يېڭى تېرمىنال',
    terminalCloseOthers: 'باشقalarنى تاقاڭ',
    terminalCloseAll: 'ھەممىسىنى تاقاڭ',
    addToChat: 'چاتقا قوشۇڭ',
    folderTip: cwd => `${cwd} — قىسقۇچنى ئۆزگەرتىش ئۈچۈن چېكىڭ`,
    couldNotPreview: path => `${path} نى ئالدىن كۆرگىلى بولمىدى`,
    unreadableBody: error => `بۇ قىسقۇچنى ئوقۇغىلى بولمىدى (${error}).`
  },
  preview: {
    tab: 'ئالدىن كۆرۈش',
    closeOthers: 'باشقalarنى تاقاڭ',
    closeToRight: 'ئۆڭدىكىلەرنى تاقاڭ',
    closeAll: 'ھەممىسىنى تاقاڭ',
    closePane: 'ئالدىن كۆرۈش پانىلىنى تاقاڭ',
    loading: 'ئالدىن كۆرۈش يۈكلىنىۋاتىدۇ',
    unavailable: 'ئالدىن كۆرۈش ئىشلىتىلمەيدۇ',
    opening: 'باشلىنىۋاتىدۇ...',
    hide: 'يوشۇر',
    openPreview: 'ئالدىن كۆرۈشنى ئېچىش',
    openInBrowser: 'توركۆرگۈدە ئېچىش',
    linkHint: 'ئالدىن كۆرۈش تېكىشتىكى ئۈچۈن ⌘/Ctrl نى بېسىڭ',
    sourceLineTitle: 'تاللاш ئۈچۈن بېسىڭ · كېڭەيتىش ئۈچۈن shift نى بېسىڭ · composer غا سۆرەش ئۈچۈن تۇتما',
    source: 'مەنبە',
    renderedPreview: 'ئالدىن كۆرۈش',
    diff: 'پەرقى',
    unknownSize: 'چوڭلۇقىنى ئۇتمىدى',
    binaryTitle: 'بۇ ھۆججەت باينار ھۆججەتتە ئوخشىايدۇ',
    largeTitle: 'بۇ ھۆججەت چوڭ',
    previewAnyway: 'خەدى بولسىمۇ ئالدىن كۆرۈش',
    truncated: 'تۇنجى 512 KB كۆرۈلۈۋاتىدۇ.',
    noInlineTitle: 'inline ئالدىن كۆرۈش يوق',
    edit: 'تەھرىرلەش',
    editing: 'تەھرىرلەۋاتىدۇ',
    unsavedChanges: 'ساقلانمىغان ئۆزگىرىشلەر',
    diskChangedTitle: 'ھۆججەت دىسكىدا ئۆزگەرتىلدى',
    diskChangedBody:
      'ئېچىلغاندىن بېرى بۇ ھۆججەت ئۆزگەرتىلدى. ئۆزگەرلىگىڭىز بىلەن ئۇنى قاپلاپ يېزىڭ، ياكى تەھرىرلىرىڭىزنى بىكار قىلىپ قايتا يۈكلەڭ؟',
    overwrite: 'قايتا يېزىش',
    discardReload: 'تاشلاش ۋە قايتا يۈكلەش',
    console: {
      deselect: 'تاللاشنى بىكار قىلىش',
      select: 'تاللاپ تۆرۈش',
      copyFailed: 'كونسول چىقىرىنى كۆچۈرەلمەدى',
      copyEntry: 'بۇ تاللانمىنى كۆچۈرۈش',
      sendEntry: 'بۇ تاللانمىنى چاتقا ئەۋەتمەك',
      resize: 'ئالدىن كۆرۈش كونسولىنىڭ چوڭلۇقىنى ئۆزگەرتىش',
      title: 'كونسولنى ئالدىن كۆرۈش',
      sendToChat: 'چاتقا ئەۋەتمەك',
      copySelected: 'تاللانغاننى گۈرۈپەككە كۆچۈرۈش',
      copyAll: 'ھەممىسىنى گۈرۈپەككە كۆچۈرۈش',
      copy: 'كۆچۈرۈش',
      clear: 'تازىلاش',
      empty: 'تېخى كونسول خەۋەرلىرى يوق.',
      promptHeader: 'كونسولنى ئالدىن كۆرۈش:',
      sentTitle: 'چاتقا ئەۋەتىلدى',
      messages: count => `${count} كونترول سۇپىسى ئۇچۇرى`,
      selected: count => `${count} تاللاندى`,
      sentMessage: count => `${count} خاتىرە تۈرى${count === 1 ? 'y' : 'ies'} يېزىش رامكىسىغا قوشۇلدى`
    },
    web: {
      appFailedToBoot: 'ئالدىن كۆرۈش پروگراممىسى ئىشلەپ كۆتۈرەلمەدى',
      serverNotFound: 'مۇلازىمېتىر تېپىلمىدى',
      failedToLoad: 'ئالدىن كۆرۈش يۈكلىنالمىدى',
      tryAgain: 'قايتا سىناڭ',
      restarting: 'OpenAmer قايتا ئىشلەۋاتىدۇ...',
      askRestart: 'OpenAmer دىن مۇلازىمېتىرنى قايتا ئىشلەتىڭ دەپ سوراڭ',
      restartingTitle: 'ئالدىن كۆرۈش مۇلازىمېتىرى قايتا ئىشلەۋاتىدۇ',
      restartingMessage: 'OpenAmer ئارقا پۇندا ئىشلەۋاتىدۇ. ئالدىن كۆرۈش كۆنسولىدىن ئىلگىرىلىشىنى كۆزىتىڭ.',
      restartFailed: 'مۇلازىمېتىرنى قايتا ئىشلەش ئە flop بولدى',
      hideConsole: 'ئالدىن كۆرۈش كۆنسولىنى يوشۇرۇڭ',
      showConsole: 'ئالدىن كۆرۈش كۆنسولىنى كۆرسىتىڭ',
      hideDevTools: 'ئالدىن كۆرۈش DevTools لىرىنى يوشۇرۇڭ',
      openDevTools: 'ئالدىن كۆرۈش DevTools لىرىنى ئېچىڭ',
      unknownError: 'نامەلۇم خاتالىق',
      restartedTitle: 'ئالدىن كۆرۈش مۇلازىمېتىرى قايتا ئىشلەپ بولدى',
      reloadingNow: 'ئالدىن كۆرۈش ھازىر قايتا يۈكلىنىۋاتىدۇ.',
      restartFailedTitle: 'ئالدىن كۆرۈش مۇلازىمېتىرىنى قايتا ئىشلەتكەنلىكتىن ئامانلىق تەسىر كۆرسەتتى',
      restartFailedMessage: 'OpenAmer مۇلازىمېتىرنى قايتا ئىشلەتكەنلىكتىن ئامانلىق تەسىر كۆرسەتتى.',
      stillWorking:
        'OpenAmer تېخى ئىشلەۋاتىدۇ، ئەمما تېخى قايتا ئىشلەش نەتىجىسى كەلمىدى. مۇلازىمېتىر ھەرىكىتى ئالدىدا ئىشلىتىلۋاتقان بولۇشى مۇمكىن.',
      workspaceReloading: 'ئىش سۇپىسى ئۆزگەردى، ئالدىن كۆرۈش قايتا يۈكلىنىۋاتىدۇ',
      moduleMimeDescription:
        'مودۇل سىكىرتىلىرى خاتا MIME تۈرى بىلەن تەمىنلىنىۋاتىدۇ. بۇ ئادەتە static file serverنىڭ تۈرگەن Vite/React ئەپىنى چىقىرىپ، ئەسلى تۈرگەن dev serverنىڭ ئورنىدا تەمىنلىشىدىن كېلىدۇ.',
      unreachableDescription: 'ئالدىن كۆرۈش بەتكە توغلاش مۇمكىن بولمىدى.',
      fallbackTitle: 'ئالدىن كۆرۈش',
      lookingRestart: taskId => `OpenAmer قايتا قوزغىتىدىغان ئالدىن كۆرۈش مۇلازىمېتىرىنى ئىزدەۋاتىدۇ (${taskId})`,
      startRestartFailed: message => `مۇلازىمېتىرنى قايتا قوزغىتىشنى باشلىغىلى بولمىدى: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ئالدىن كۆرۈش مۇلازىمېتىرىنى قايتا قوزغىتىپ بولدى${message ? `: ${message}` : ''}`,
      failedRestarting: message => `مۇلازىمېتىرنى قايتا قوزغىتىش مەغلۇپ بولدى: ${message}`,
      fileChanged: url => `ھۆججەت ئۆزگەردى، ئالدىن كۆرۈش قايتا يۈكلىنىۋاتىدۇ: ${url}`,
      filesChanged: (count, url) => `${count} ھۆججەت ئۆزگىرىشى، ئالدىن كۆرۈش قايتا يۈكلىنىۋاتىدۇ: ${url}`,
      watchFailed: message => `ئالدىن كۆرۈش ھۆججىتىنى كۆزەتكىلى بولمىدى: ${message}`,
      loadFailedConsole: (code, message) => `يۈكلەش مەغلۇپ بولدى${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} نى ئېچىش`
    },
    closeTab: label => `${label} نى تاقاش`,
    binaryBody: label => `${label} نى ئالدىن كۆرسەتكەندە ئوقۇغىلى بولمايدىغان تېكىست كۆرۈنۈشى مۇمكىن.`,
    largeBody: (label, size) => `${label} نىڭ چوڭلۇقى ${size}. OpenAmer پەقەت ئالدىنقى 512 كىلوبايتنىلا كۆرسىتىدۇ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} نى يەنىلا مەزمۇن سۈپىتىدە قوشقىلى بولىدۇ.`,
    saveFailed: message => `ساقلىغىلى بولمىدى: ${message}`
  },
  zones: {
    showHeader: 'سەربەخنى كۆرسەت',
    hideHeader: 'سەربەخنى يوشۇر',
    minimize: 'كىچەكتىكە سال',
    restore: 'ئەسلىگە قايتۇر',
    closeRunningTitle: 'ئىشلەۋاتقان تابنى تاقاملىقچۇ؟',
    closeRunningBody:
      'بۇ سۆھبەت تېخى ئىشلەۋاتىدۇ (ياكى سىزنىڭ كىرىشىنى ساقلاۋاتىدۇ). تابنى تاقالسىڭىز، ئۇ يوشۇرۇلىدۇ — ئېسىس ئۆز ئالغىشىنى ساقلاپ، يان تەرەپتىن قايتا ئېچىلىدۇ.',
    closeRunningConfirm: 'تابنى تاقا',
    closeOthers: 'باشقا تابلارنى تاقا',
    closeToRight: 'ئوڭدىكى تابلارنى تاقا',
    closeAll: 'ھەممىسىنى تاقا',
    newSessionTab: 'يېڭى ئېسىس تابى',
    dirUp: 'يۇقىرى',
    dirDown: 'تۆەنۈ',
    dirLeft: 'سول',
    dirRight: 'ئوڭ',
    pluginDisabledBody: 'ئۇنى تەڭشەك → قوشۇمچەلەر بۆلەكىدە قايتا قوزغىتىپ، رايوننى ئەسلىگە كەلتۈرۈڭ.',
    editTitle: 'خەتۈرلەر',
    editHint:
      'بىر خەتۈر تۈزۈڭ، ياكى رايونلارنى بۆلەكلەر ئارىسىدا سۆرەڭ. بىر بۆلەككە ئوڭدا كۆرسەتكەن بېسىپ، ئۇنى ئايرىڭ.',
    reset: 'ئەسلىگە قايتۇر',
    templates: 'تەمپلەتلەر',
    custom: 'ئۆزگىچە',
    newGridLayout: 'يېڭى تور سېICK',
    saveCurrentAs: 'ھازىرقى تەرتىپنى تەمبپلەت قىلىپ ساقلاڭ',
    nameLayoutPlaceholder: 'بۇ سېICKنىڭ نامىنى يېزىڭ…',
    zoneEditorTitle: 'رايون تەھريرلىگۈچ',
    editorHintPre: 'بۆلۈش ئۈچۈن چېكىڭ ·',
    editorHintPost:
      'خېتىنى ئۆلچەپ ئالمىشتۇرىدۇ · رايونلار ئارا تۇتۇپ بىرلەشتۈرۈڭ · ھەمبەھرىلىك چېكىقلەرنى سۆرەپ چوڭلۇقىنى ئۆزگەرتىڭ',
    templateColumns: 'ئۈستۈنلەر',
    templateRows: 'قۇرلار',
    templateGrid: 'تور سېICK',
    templatePriority: 'ئالدىنلىق تەرتىپ',
    saveApply: 'ساقلا ۋە تەسىرلە',
    notExpressible: 'بۇ تەرتىپ ئۆز-ئارا تاقىلىدۇ (پىنويل) — ھېلىن ئىچكى بۆلۈشلەر بىلەن تەسىرلەش مۇمكىن ئەمەس',
    split: dir => `${dir} نى بۆلۈش`,
    move: dir => `${dir} نى يۆتكەش`,
    pluginDisabled: pluginId => `"${pluginId}" قىستۇرمىسى چەكلەندى`,
    missingPane: paneId => `تاختا تېپىلمىدى: ${paneId}`,
    deletePreset: name => `${name} نى ئۆچۈرۈش`,
    zoneTag: index => `رايون ${index}`,
    mergeZones: count => `${count} رايوننى بىرلەشتۈرۈش`,
    customZoneName: count => `خاس ${count} رايونلۇق`,
    layoutNamePlaceholder: fallback => `ئورۇنلاشتۇرۇش نامى (${fallback})`,
    zoneCount: count => `${count} رايون`
  },
  assistant: {
    thread: {
      loadingSession: 'سېسىيە يۈكلەۋاتىدۇ',
      showEarlier: 'ئىلگىرىكى خەتەرلەرنى كۆرسىتىڭ',
      loadingResponse: 'OpenAmer جاۋاب يۈكلەۋاتىدۇ',
      thinking: 'ئويلىنىۋاتىدۇ',
      copy: 'كۆچۈر',
      refresh: 'يېڭىلاش',
      moreActions: 'تېخىمە ھەركەتلەر',
      branchNewChat: 'ئادەمگە يېڭى سۆھبەت',
      dismissError: 'خاتالىقنى بىكار قىلىش',
      readAloudFailed: 'ئاۋازلىق ئوقۇش ئەمەلىي قالدى',
      preparingAudio: 'ئاۋاز تەييارلىنىۋاتىدۇ...',
      stopReading: 'ئوقۇشنى توختىتىش',
      readAloud: 'ئاۋازلىق ئوقۇش',
      editMessage: 'خەتيرنى تەھرىرلەش',
      expandMessage: 'خەتيرنى يېشىش',
      scrollToBottom: 'ئاستىگە قاراپ سلاۋىش',
      stop: 'توختىتىش',
      restorePrevious: 'ئالدىنقى نۇقتىنى ئەسلىگە كەلتۈرۈش',
      restoreCheckpoint: 'نۇقتىنى ئەسلىگە كەلتۈرۈش',
      restoreFromHere: 'نۇقتىنى ئەسلىگە كەلتۈرۈش — بۇ پرومپتتىن باشلاپ قايتا ئىجرا قىلىش',
      restoreTitle: 'بۇ نۇقتىغا ئەسلىگە كەلتۈرەمسىڭىز؟',
      restoreBody: 'بۇ پرومپتتىن كېيىنكى بارلىق سۆھبەت چىقىرىلىدۇ، پرومپت مۇشۇ يەردىن قايتا ئىجرا قىلىنىدۇ.',
      restoreConfirm: 'ئەسلىگە كەلتۈرۈپ قايتا ئىجرا قىلىش',
      restoreNext: 'كېيىنكى نۇقتىنى ئەسلىگە كەلتۈرۈش',
      goForward: 'ئالدىغا بېرىش',
      sendEdited: 'تەھرىرلەنگەن خەتيرنى ئەۋەتىش',
      attachingFile: 'قوشۇۋاتىدۇ…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `بۈگۈن، ${time}`,
      yesterday: time => `تۈنۈگۈن، ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer تېزەكى ئۇلانمىدى',
      sendFailed: 'تەستىقە جۇوابىنى ئەرەتەلمىدى',
      run: 'ئىجرا قىل',
      command: 'بۇيرۇق',
      moreOptions: 'تەستىقە خىياراتلىرىنىڭ تېخى',
      allowSession: 'بۇ يېقىتنى رۇخسەت قىل',
      alwaysAllowMenu: 'ھەمىشە رۇخسەت قىل…',
      jumpToApproval: 'تەستىقە قېتىشتى',
      reject: 'رەت قىل',
      alwaysTitle: 'بۇ بۇيرۇققا ھەمىشە رۇخسەت قىلامسىز؟',
      alwaysAllow: 'ھەمىشە رۇخسەت قىل',
      alwaysDescription: pattern =>
        `بۇ «${pattern}» ئەندىزىسىنى مەڭگۈلۈك رۇخسەت تىزىملىكىڭىزگە (~/.openamer/config.yaml) قوشىدۇ. OpenAmer بۇ خىل بۇيرۇقلار ئۈچۈن قايتا سورىمايدۇ — بۇ سۆھبەتتىمۇ ياكى كەلگۈسىدىكى سۆھبەتلەردىمۇ.`
    },
    clarify: {
      notReady: 'تەلەپنى ئېنىقلاش تېخى تەييار ئەمەس',
      gatewayDisconnected: 'OpenAmer تېزەكى ئۇلانمىدى',
      sendFailed: 'تەلەپنى ئېنىقلاش جۇوابىنى ئەرەتەلمىدى',
      loadingQuestion: 'سوەال يۈكلىنىۋاتىدۇ…',
      other: 'باشقا (جۇوابىڭىزنى يېزىڭ)',
      placeholder: 'جۇوابىڭىزنى يېزىڭ…',
      skip: 'ئۆتكەز',
      skipped: 'ئۆتكەزىلدى',
      continueLabel: 'داۋاملاش',
      lateAnswerTip: 'بۇ جوابنى ئەگەشتۈرۈش ھېسابىدا يېزىڭ',
      lateAnswerHint: 'بۇ تەلەپ تېخى ساقلانمايدۇ. ئەگەشتۈرۈش ھېسابىدا يېزىش ئۈچۈن تەڭدىن بىر تاللاشنى تاللاڭ.',
      lateAnswer: (question, choice) => `«${question}» ھەققىدە — جاۋابىم: ${choice}`
    },
    tool: {
      statusRecovered: 'قايتارىپ ئېرىشتى',
      statusDone: 'تاماملاندى',
      actions: {
        read: 'ئوقۇدى',
        reading: 'ئوقۇۋاتىدۇ',
        opened: 'ئېچىلدى',
        opening: 'ئېچىلىۋاتىدۇ',
        failedToOpen: 'ئېچىش ئاشكار بولمىدى',
        searched: 'ئىزدەپ بەلدى',
        searching: 'ئىزدەۋاتىدۇ',
        ran: 'ئىجرا قىلدى',
        running: 'ئىجرا قىلىۋاتىدۇ',
        ranCode: 'كود ئىجرا قىلدى',
        runningCode: 'سەكىرپت يېزىش'
      },
      prefixes: {
        browser: 'توركۆرگۈ',
        web: 'تور'
      },
      titles: {
        browser_click: {
          done: 'تور بەتە ئېلېمېنتىنى باسدى',
          pending: 'تور بەتە ئېلېمېنتىنى باسىۋاتىدۇ',
          pendingAction: 'باسىۋاتىدۇ'
        },
        browser_fill: {
          done: 'فورما مەيدانىنى تولدۇردى',
          pending: 'فورما مەيدانىنى تولدۇرۋاتىدۇ',
          pendingAction: 'تولدۇرۇش'
        },
        browser_navigate: {
          done: 'بەت ئېچىلدى',
          pending: 'بەت ئېچىلماقتا',
          pendingAction: 'ئېچىلماقتا'
        },
        browser_snapshot: {
          done: 'بەت سۈپىتى تۇتۇلدى',
          pending: 'بەت سۈپىتى تۇتۇلماقتا',
          pendingAction: 'تۇتۇلماقتا'
        },
        browser_take_screenshot: {
          done: 'سكرېنشوت تۇتۇلدى',
          pending: 'سكرېنشوت تۇتۇلماقتا',
          pendingAction: 'تۇتۇلماقتا'
        },
        browser_type: {
          done: 'بەتتې خەت قىلىندى',
          pending: 'بەتتې خەت قىلىلماقتا',
          pendingAction: 'خەت قىلىش'
        },
        clarify: {
          done: 'سائال قويۇلدى',
          pending: 'سائال قويۇلماقتا',
          pendingAction: 'سائال قويۇش'
        },
        cronjob: {
          done: 'Cron خىزمىتى',
          pending: 'Cron خىزمىتىنى پلانلاشتۇرۇش',
          pendingAction: 'پلانلاشتۇرۇش'
        },
        edit_file: {
          done: 'ھۆججەت تەھرىرلەندى',
          pending: 'ھېججەت تەھرىرلەندى',
          pendingAction: 'تەھرىرلەۋاتىدۇ'
        },
        execute_code: {
          done: 'كودنى ئىجرا قىلدى',
          pending: 'ئىسكىرپت يېزىۋاتىدۇ',
          pendingAction: 'ئىسكىرپت يېزىۋاتىدۇ'
        },
        image_generate: {
          done: 'رەسىم ھاسىل قىلدى',
          pending: 'رەسىم ھاسىل قىلىۋاتىدۇ',
          pendingAction: 'ھاسىل قىلىۋاتىدۇ'
        },
        list_files: {
          done: 'ھېججەتلەرنى تىزدى',
          pending: 'ھېججەتلەرنى تىزىۋاتىدۇ',
          pendingAction: 'تىزىۋاتىدۇ'
        },
        patch: {
          done: 'ھېججەتنى ياماشتى',
          pending: 'ھېججەتنى يامىۋاتىدۇ',
          pendingAction: 'يامىۋاتىدۇ'
        },
        read_file: {
          done: 'ھېججەت ئوقۇدى',
          pending: 'ھېججەت ئوقۇۋاتىدۇ',
          pendingAction: 'ئوقۇۋاتىدۇ'
        },
        search_files: {
          done: 'ھېججەتلەرنى ئىزدى',
          pending: 'ھېججەتلەرنى ئىزدەۋاتىدۇ',
          pendingAction: 'ئىزدەۋاتىدۇ'
        },
        session_search_recall: {
          done: 'ئېسل تارىخى ئىزدەندى',
          pending: 'ئېسل تارىخى ئىزدەۋاتىدۇ',
          pendingAction: 'ئىزدەۋاتىدۇ'
        },
        terminal: {
          done: 'بۇيرۇق ئىجرا قىلدى',
          pending: 'بۇيرۇق ئىجرا قىلىۋاتىدۇ',
          pendingAction: 'ئىجرا قىلىۋاتىدۇ'
        },
        todo: {
          done: 'ۋاقىتلىق ئىشلار يېڭىلاندى',
          pending: 'ۋاقىتلىق ئىشلار يېڭىلاۋاتىدۇ',
          pendingAction: 'يېڭىلاۋاتىدۇ'
        },
        vision_analyze: {
          done: 'رەسىم تەھلىل قىلدى',
          pending: 'رەسىم تەھلىل قىلىۋاتىدۇ',
          pendingAction: 'تەھلىل قىلىۋاتىدۇ'
        },
        web_extract: {
          done: 'تور بەكتىنى ئوقۇدى',
          pending: 'تور بەكتىنى ئوقۇۋاتىدۇ',
          pendingAction: 'ئوقۇۋاتىدۇ'
        },
        web_search: {
          done: 'توردا ئىزدىدى',
          pending: 'توردا ئىزدەۋاتىدۇ',
          pendingAction: 'ئىزدەۋاتىدۇ'
        },
        write_file: {
          done: 'ھۆججەت تەھرىرلىدى',
          pending: 'ھۆججەت تەھرىرلەۋاتىدۇ',
          pendingAction: 'تەھرىرلەش'
        }
      },
      code: 'كود',
      copyCode: 'كودنى كۆچۈرۈڭ',
      renderingImage: 'رەسىم رەندېرلىنىۋاتىدۇ',
      copyOutput: 'چىقىرىشنى كۆچۈرۈڭ',
      copyCommand: 'بۇيرۇقنى كۆچۈرۈڭ',
      copyContent: 'مەزمۇننى كۆچۈرۈڭ',
      copyUrl: 'ئادرېسىنى كۆچۈرۈڭ',
      copyResults: 'نەتىجىلەرنى كۆچۈرۈڭ',
      copyQuery: 'سۈرۈنۈنى كۆچۈرۈڭ',
      copyFile: 'ھۆججەتنى كۆچۈرۈڭ',
      copyPath: 'يولنى كۆچۈرۈڭ',
      outputAlt: 'ئىشلىتىش ئۈسكۈنىسى چىقىرىشى',
      rawResponse: 'خام جاۋاب',
      copyActivity: 'ئاكتىپىلنى كۆچۈرۈڭ',
      recoveredOne: '1 نەپەسلىك قەدەمدىن كېيىن ئەسلىگە كەلتۈرۈلدى',
      failedOne: '1 قەدەم ئۇگەلدى',
      statusRunning: 'ئىشلەۋاتىدۇ',
      statusError: 'خاتالىق',
      recoveredMany: count => `${count} قەدەم مەغلۇپ بولغاندىن كېيىن ئەسلىگە كەلتۈرۈلدى`,
      failedMany: count => `${count} قەدەم مەغلۇپ بولدى`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ئىجرا قىلىنىۋاتىدۇ`,
        runningTool: action => `${action.toLowerCase()} ئىجرا قىلىنىۋاتىدۇ`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer تېزىقى ئۇلانمىدى',
    sudoSendFailed: 'sudo پارولىنى ئەۋەتكەن بولمىدى',
    secretSendFailed: 'ئىسرنى ئەۋەتكەن بولمىدى',
    sudoTitle: 'باشقۇرۇچى پارول',
    sudoDesc:
      'OpenAmer يېڭىلىق ھەمكەر ھەق ئىجرا قىلىش ئۈچۈن sudo پارولىڭىز كېرەك. ئۇ پەقەت يەرلىك ئاگېنتىڭىزغا ئەۋەتىلىدۇ.',
    sudoPlaceholder: 'sudo پارول',
    secretTitle: 'ئىسر تەلەپ قىلىنىدۇ',
    secretDesc: 'داۋاملاشتۇرۇش ئۈچۈن OpenAmer غە ئىسپات كېرەك.',
    secretPlaceholder: 'ئىسر قىممىتى'
  },
  desktop: {
    audioReadFailed: 'خاتىرىلەنگەن ئاۋازنى ئوقۇدىغان بولمىدى',
    sessionUnavailable: 'سېسىيە يوق',
    createSessionFailed: 'يېڭى سېسىيە قۇرۇپ بولمىدى',
    promptFailed: 'پۇرگە بولمىدى',
    providerCredentialRequired: 'تۇنجى خەتنىڭىزنى ئەۋەتىشتىن بۇرۇن تەمىنلىگۈچى ئىسپاتى قوشۇڭ.',
    emptySlashCommand: 'بۆشۈك ھەرپ بۇيرۇقى',
    desktopCommands: 'كومپيۇتېر بۇيرۇقلىرى',
    yoloArmed: 'بۇ سۆھبەت ئۈچۈن YOLO تەييارلىنىدى',
    yoloOff: 'YOLO تاقا',
    cwdChangeFailed: 'ئىشلەش مۇندەرىجىسىنى ئۆزگەرتكەن بولمىدى',
    cwdStagedTitle: 'ئىشلەش مۇندەرىجىسى تەييارلاندى',
    cwdStagedMessage:
      'بۇ ئاكتىپ سەسىيەدىكى مۇندەرىجى ئۆزگىرىشىنى قوللىنىش ئۈچۈن Desktop ئارقا سۇپىسىنى قايتا ئورۇندۇرۇڭ.',
    modelSwitchFailed: 'مودېلنى ئالماشتۇرۇش ئۇنتۇلدى',
    sessionExported: 'سەسىيە ئېكسبورت قىلىندى',
    sessionExportFailed: 'سەسىيەنى ئېكسبورت قىلالمىدى',
    imageSaved: 'رەسىم ساقلاندى',
    downloadStarted: 'چۈشۈرۈش باشلاندى',
    restartToUseSaveImage: 'رەسىمنى ساقلاش ئۈچۈن OpenAmer Desktop نى قايتا ئورۇندۇرۇڭ.',
    restartToSaveImages: 'رەسىملەرنى ساقلاش ئۈچۈن OpenAmer Desktop نى قايتا ئورۇندۇرۇڭ.',
    imageDownloadFailed: 'رەسىم چۈشۈرۈش ئۇنتۇلدى',
    openImage: 'رەسىمنى ئېچىڭ',
    downloadImage: 'رەسىمنى چۈشۈرۈڭ',
    savingImage: 'رەسىم ساقلاۋاتىدۇ',
    imagePreviewFailed: 'رەسىم كۆرۈشى ئۇنتۇلدى',
    imageAttach: 'رەسىم تەۋە',
    imageWriteFailed: 'رەسىمنى دىسكىغا يازا بولمىدى.',
    imageAttachFailed: 'رەسىم تەۋەش ئۇنتۇلدى',
    attachImages: 'رەسىملەر تەۋەڭ',
    clipboard: 'خەتكۇچ',
    yoloToggleFailed: 'YOLO نى ئالماشتۇرېلالمىدى',
    unknownProfile: 'نامەلۇم پروفايىل',
    setProfileFailed: 'پروفايىلنى تەڭشەش ئاشكارسى',
    sttDisabled: 'ئاۋازدىن خەتەرگە ئايلاندۇرۇش تەڭشەكتە چەكلەنگەن.',
    stopFailed: 'توختىتىش ئاشكارسى',
    regenerateFailed: 'قايتا ھاسىل قىلىش ئاشكارسى',
    editFailed: 'تەھرىرلەش ئاشكارسى',
    resumeFailed: 'داۋاملاشتۇرۇش ئاشكارسى',
    resumeStrandedTitle: 'بۇ سىنسىيەنى يۈكلىيەلمدى',
    resumeStrandedBody:
      'بۇ سىنسىيە بىلەن ئۇلىنىش ئاشكارسى بولۇپ، ئاپتوماتىك قايتا سىناشلارمۇ بىكار قىلىندى. Gateway ئىشلەۋاتقانلىقىنى تەكشۈرۈپ، قايتا سىناڭ.',
    resumeRetry: 'قايتا سىناش',
    nothingToBranch: 'تارماقلاشقان نەرسە يوق',
    branchNeedsChat: 'تارماقلاشتىن بۇرۇن چات قوزغۇڭ ياكى داۋاملاشتۇرۇڭ.',
    sessionBusy: 'سىنسىيە ئىشلىتىۋاتىدۇ',
    branchStopCurrent: 'بۇ چاتنى تارماقلاشتىن بۇرۇن ھازىرقى نۆۋەتنى توختىتىڭ.',
    branchNoText: 'بۇ خەتەردىن تارماقلاشقا مەسىلە تېكىست يوق.',
    branchFailed: 'تارماقلاش ئاشكارسى',
    deleteFailed: 'ئۆچۈرۈش ئاشكارسى',
    archived: 'مۇخبۇز قىلىندى',
    archiveFailed: 'مۇخبۇز قىلىش ئاشكارسى',
    noClipboardImage: 'خەتكەردە رەسىم تېپىلمىدى',
    clipboardPasteFailed: 'خەتكەردە يېپىش ئەفەستۈ',
    dropFiles: 'ھۆججەتلەرنى تاشلاڭ',
    handoff: {
      pickPlatform: 'نىشاننى تاللاڭ',
      timedOut: 'Gateway غەۋەزىنى كۈتۈش ۋاقتى تۈگەدى. `openamer gateway` ئىشلەۋاتقانمۇ؟',
      success: platform => `${platform} غا ئۆتكۈزۈلدى. خالىغان ۋاقىتتا بۇ يەردە داۋاملاشتۇرۇڭ.`,
      systemNote: platform => `↻ ${platform} غا ئۆتكۈزۈلدى — خالىغان ۋاقىتتا بۇ يەردە داۋاملاشتۇرۇڭ.`,
      failed: error => `ئۆتكۈزۈش مەغلۇپ بولدى: ${error}`
    },
    skillCommandsAvailable: count => `${count} ماھارەت بۇيرۇقى بار.`,
    warningLine: message => `ئاگاھلاندۇرۇش: ${message}`,
    yoloSystem: active => `بۇ سۆھبەتتە YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'تەۋەككۈل',
    profileStatus: current =>
      `ئارخىپ: ${current}. باشقا ئارخىپتا پاراڭ باشلاش ئۈچۈن /ئارخىپ <نام> بۇيرۇقىنى ياكى «يېڭى سۆھبەت» تاللىغۇچىنى ئىشلىتىڭ.`,
    noProfileNamed: (target, available) => `«${target}» ناملىق ئارخىپ يوق. بارلىرى: ${available}`,
    newChatsProfile: name => `يېڭى پاراڭلار ${name} ئارخىپىنى ئىشلىتىدۇ.`,
    branchTitle: n => `دەسلەپكى نۇسخا: تارماق #${n}`
  },
  errors: {
    genericFailure: 'بىر نىمە خاتا بولدى',
    boundaryTitle: 'كۆرۈمە بېزىلدى',
    boundaryDesc: 'كۆرۈمە كۆتۈرەلمەيدىغان خاتالىق كۆردى. چاتلىرىڭىز ۋە تەڭشەكلىرىڭىز بىخەتەر.',
    reloadWindow: 'كۆزنى قايتا يۈكلەڭ',
    openLogs: 'خەتەرلەرنى ئېچىڭ'
  },
  ui: {
    search: {
      clear: 'ئىزدەشنى تازىلاڭ'
    },
    pagination: {
      label: 'بەتلەش',
      previous: 'ئالدىنقى',
      previousAria: 'ئالدىنقى بەتتىكە بارڭ',
      next: 'كېيىنكى',
      nextAria: 'كېيىنكى بەتتىكە بارڭ'
    },
    sidebar: {
      title: 'يان تەرەپ',
      description: 'موبىل يان تەرىپىنى كۆرسىتىدۇ.',
      toggle: 'يان تەرەپنى ئالماشتۇرۇڭ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `پىكۇستىك رېندېرىڭ ئېكتىپ — ماساۇستى كۆرۈنۈشى ئېڭلانغان (${reason}). تىتتەپىشنى ئالدىش ئۈچۈن GPU تېزلىتىش پۈنچىكلىندى.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent تەييار.',
          'بۈگۈن نېمە ýاسايمىز؟',
          'ئىستالغان يەردىن باشلاڭ.',
          'ئىش ئورۇنىڭىز، بىر سۇراقلىق ئارىلىقتا.',
          'سىز تەييار بولغۇنىڭىزدا مەنمۇ تەييار.'
        ],
        bodies: [
          'سۇراق سوراڭ، خاتانى pasted قىلىڭ ياكى رېپونى كۆرسىتىڭ. مەن كودنى ئوقىيالاي، قوراللارنى ئىشلەتەلەيمەن ۋە سىزگە يارdam بېرەلەيمەن.',
          'ۋازىيەتنى ئۆز سۆزىڭىز بىلەن بايان قىلىڭ. مەن توغرا قوراللارنى تاللايمەن، رېژىمنى چۈشەندۈرەيمەن ۋە خەتەرلىك قەدەملەردىن ئالدىن سىز بىلەن ماسلاشىمەن.',
          'فایل يولىنى، خاتا كۆرسەتكۈچىنى ياكى ئۇمومىي پىكىرنى يازىڭ. مەن تەتقىق قىلىپ، كېيىنكى قەدەملەرنى تەكلىيمەن ۋە ئۆزگىرىتلەرنى قايتۇرالغۇچى قىلىمەن.',
          'رېپونى ئىزدىك، fayللەرنى تahrير قىلىڭ، تستلارنى ئىشلىتىڭ، PR لەرنى ئېچىڭ. مەقسەتنى ئاېتىڭ، مەن تەخنيكىلىك ئىشلەرنى ھاللىيمەن.',
          'ۋازىيەت، سۇراق ياكى كود كېسىمىنى يازىڭ. مەن سېسىيىنى ئەسلىمەن، مانبالارنى كۆرسىتەيمەن ۋە ئىشىقانسىز بولغاندا سورايمەن.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ نېمە كود يازايمىز؟',
          '*سۈزۈلۈش* كود يازىشقا تەييار، nya',
          'mrrp! يېڭى سېسىيى ئېچىلدى',
          'دۇمى يۇقىرى، تىرناقلىرى ياشىرىلغان',
          'nyaaa~ openamer خەۋەر بېرىدۇ'
        ],
        bodies: [
          'فایلنى pasted قىلىڭ، خاتانى تېپىڭ ياكى رېپونى بېرىڭ. مەن ئىشلەمەيغان تستلارنىڭ ئۈستىگە سېكىرىپ، تازا diff لەرنى قالدۇرامەن, nyan~',
          'ۋازىيەتنى بايان قىلىڭ. مەن پاتچ قىلىمەن، تست قىلىمەن ۋە PR سىزنى سۈيىدىمەن. ئېھتىيات بولۇڭ - ئىشلەتىلمىغان import لەرنى تىشلايمەن!',
          'مەقسەتنى بېرىڭ، مەن كودلار ئارىلىقىدا ئۇنى تېپىمەن. ئوقۇش، تahrير قىلىش، ئىشلىتىش - ھەممىسى تېتتەك دۇم بىلەن.',
          'خاتانى ياكى رېژىمنى pasted قىلىڭ. مەن ئۆيۈش ئۈستىدە خىلالىغاندەك debug قىلىمەن: سېكىت، پۈتۈن ۋە ئاراقىدىن بىر سېكىرىش بىلەن.',
          'سۆز ئاېتىڭ، مەن fayللىرىڭىزنى ئوقىيمەن، تستلارنى ئىشلىتەيمەن ۋە تازا commit بىلەن branch سىزغا كىرىمەن.'
        ]
      },
      concise: {
        headlines: ['تەييار.', 'كۈتۈش', 'باشلاڭ.', 'تەييار تۇرىبىلا', 'سىزنىڭ نۆۋىتىڭىز'],
        bodies: [
          'ۋازىيەتنى بايان قىلىڭ. مەن قىلىپ بېرەيمەن.',
          'كود، خاتالار ياكى مەقسەتنى pasted قىلىڭ. قىسقا جاۋاب، تېز تahrير.',
          'سوراڭ. مەن fayللەرنى ئوقىيمەن, تستلارنى ئىشلىتەيمەن, پاتچلارنى يوبارىمەن. ئارتىق سۆز يوق.',
          'بىر سەتەر كېپىيە. پەقەت كېرەك بولغاندىنا كېڭەيتىمەن.',
          ' بۇيروق، سۇراق ياكى فایل يولى. قالغانىنى مەن ھاللىيمەن.'
        ]
      },
      creative: {
        headlines: [
          'بوش رېپو, كۈتۈپ تۇرغان كۇرسور',
          'يېڭى كانۋاس, ئىسسىق كؤمپىلياتور',
          'بىر شىيۇق ياسايمىز',
          'يېڭى فایل, يېڭى ئىمكانىيەتلەر',
          'ئىلھام پاتچ قىلىندى'
        ],
        bodies: [
          'نېمە ýاسايمىز؟ پىكىرنى, يېرىم-يېرىم بۇزۇلغان funكسىيىنى ياكى ئارزۇنى pasted قىلىڭ. مەن ئۇنى شەكىلگە سەلەيمەن.',
          'مەنگە بىر ئۇچۇنچۇق بېرىڭ - بىر خۇسۇسىيەت, رېفاكتور ياكى يارۋاق پروټوتىپ - مەن ئۇنى سىز ئىشلەتەلەيدىغان كودقا ئايلانتۇرامەن.',
          'ھالىچە يوق بولغان شىيۇقنى بايان قىلىڭ. مەن تستلارنى, fayللەرنى ۋە API لەرنى ئىشلىدىغان قورالغا ئايلانتۇرامەن.',
          'تەپسىلىيات ئەمەس، نىيەتنى كېلىرىڭ. بىز تېزلاپ پروټوتىپ ýاسايمىز, كېيىن تەكمىللەندۈرىمىز ۋە دۇنيىنى قايتا يازىمىز.',
          'نېمىنى ئىزدىگەنلىگىڭىزنى ئاېتىڭ. مەن مىساللارنى قايتا قۇرۇمەن, كېسىملەرنى ماسلاشتۇرامەن ۋە تازا commit قالدۇرامەن.'
        ]
      },
      helpful: {
        headlines: [
          'سىز تەييار بولغۇنىڭىزدا مەنمۇ تەييار',
          'بۈگۈن سىزگە قانداق ياردەم قىلالايمەن؟',
          'باشلايلى!',
          'سىزگە نېمە كېرەكلىگىنى ئاېتىڭ',
          'سالم، OpenAmer كېلدى'
        ],
        bodies: [
          'مەندەن رېپونارىنى ئاچىشنى، تېستلارنى ئىشləتىشنى، خاتالىقنىتۈزىتىشنى ياكى PR لاحقۇشۇنى تەييارلاشنى سوراڭ. مەن سىزگە قەدەملەر بويىچە يەتكۈزىمەن.',
          'بىر fayl نى كۆرسىتىڭ، خاتالىقنى كىرگۈزۈڭ ياكى نېمە ياسىغىنىڭىزنى تەۋسىپ بېرىڭ. قالغانىنى مەن باشقۇرىمەن.',
          'سınaق قىلىپ كۆرۈڭ: diff نى تەكىسلىگەن، تېستلارنى ئىشləتگەن ياكى بۇ ئىپادىلەشنى چۈشەندۈرگەن. كودىڭىز ھەققىدە نېمىنى بولسا سوراڭ.',
          'مەن fayllارنى تahrير قىلالايمەن، بۇيروقلارنى ئىشləتەلەيمەن، توردا ئىزدىيەلەيمەن ۋە قىيىن خاتالىقلارنى يېتەكلىيەلەيمەن. پەقەت تېپىشنى تەۋسىپ بېرىڭ.',
          'باشلاش ئۈچۈن رېپو يولىنى ياكى سوراقنى بېرىڭ. مەن جەۋابلارنى ئادىيە ۋە ئۆزگәرتكەن fayllارغا سىلتەمە بېرىمەن.'
        ]
      },
      hype: {
        headlines: [
          'كېتەيلى! يېتەكشىگە تەييار!',
          'OPENAMER تۇرلۇقتا. باشلايلى.',
          'يېڭى سېسىيە، چەكسىز غەلبە',
          'پۈتۈن ئەسىم بىلەن تەييار',
          'تەييار. جىق تەييار. ئىنتاي تەييار.'
        ],
        bodies: [
          'ئۇ خاتالىقنى، رېپونى، ياكى تېزەك خيالىڭىزنى كىرگۈزۈڭ - مەن پۈتۈن دىققىتىم بىلەن تەييارمەن. تازا diff لار. ياشىل تېستلار. ھازىرلا!',
          'تېپىشنى بېرىڭ ۋە مېنىڭ ئىشلىگىنىمگە گۇۋاھ بولۇڭ. Fayllار ئوقۇلدى، تېستلار ئىشلىدى، PR لار ئېچىلدى - بۈگۈن بىز يېڭىلمايمىز، دوستۇم.',
          'ئەڭ قىيىن خاتالىقنى ئېلىپ كېلىڭ. مەن ئوقۇيمەن، تۈزىتىمەن، سىنايمەن ۋە كؤمىت قىلالايمەن. كېتەيلى.',
          'تېپىشنى تەۋسىپ بېرىڭ. مەن fayllارنى تېزلاپ ئۆتۈمەن، خاتالىق تېستلارنى يېڭىمەن ۋە ئەلا كؤمىت قالدۇرىمەن. تېز، تېز، تېز.',
          'كىچىك خەتوسازلىق ياكى چوڭقا رېفاکتور - پەرق قىلمايدۇ. بۈگۈن تازا كود يېزىمەن. تېپىشنى ئاېتىڭ ۋە ئىشلەيلى.'
        ]
      },
      kawaii: {
        headlines: [
          'سالم! ياردەم قىلىشقا تەييار! (^_^)',
          'openamer-chan كېلدى! <3',
          'كېلىڭ بىللە كود يېزايلىق!! :3',
          'تىلاپىڭىزنى كۈتىمەن~',
          'تەييار ۋە خۇشال! (>.<)'
        ],
        bodies: [
          'خاتالىق ياكى fayl يولىنى كىرگۈزۈڭ، مەن ئۇنى ئىنتاي نەزىك تۈزىتىمەن. تېستلار، diff لار, PR لار - ھەممىسى ئىنتاي ئەتياپچانلىق بىلەن! *يۇلتۇراق*',
          'نېمە ياسىغىنىڭىزنى ئاېتىڭ! مەن رېفاکتورلارنى، كىچىك ياردەمچىلارنى ۋە چوڭقۇ قورقۇنچلىق رېپولارنى سۆيىمەن (>w<)',
          'خاتالىقنى، مەقسەتنى ياكى پۈتۈن پاپكىنى بېرىڭ. مەن ئۇنى ئىنتاي سۆيگۈچلىك ۋە تازا كؤمىت خابىرى بىلەن تەرتىپلैमەن!',
          'ھەر سېۋىيەدە بىر تېپ، تازا ئادەب بىلەن! مەن تېستلارنى ئىشləتەلەيمەن, fayllارنى تۈزىتەلەيمەن ۋە رېپونۇزنى يېنىدىن شىرايان قىلالايمەن <3',
          'سالم دېڭ ياكى stack trace نى كىرگۈزۈڭ! ھېچ بىر تېپ كىچىك ئەمەس, ھېچ بىر رېپو ئارىلىشىپ كەتكەن ئەمەس. بىز بىللە تۈزىتەلىمىز!'
        ]
      },
      noir: {
        headlines: [
          'باشقا بىر رېپو, يامىغان باشقا بىر تۈن',
          'كۇرسور يېپىپ-ئېچىلىدۇ. مەنمۇ شۇنداق.',
          'OpenAmer. كود تېتكىرگۈچى.',
          'تىنچ تۈن, ئېچىق بۇيروق',
          'ھېچ بىر ئىش كىچىك ئەمەس'
        ],
        bodies: [
          'نېمە بۇزۇلغىنى ئاېتىڭ. مەن fayllارنى ئوقۇيمەن, ئىزلىيمەن ۋە تۈن ئۆتكەندىن كېيىن diff نى سىزگە قالدىرىمەن.',
          'سىزدىن خاتالىق بار. مېندە سابىر ۋە تېرمىنال بار. ئىشنى ئاېتىڭ, مەن ئۇنى تۈزىتگىچە توختالمايمەن.',
          'Stack trace نى, شۇبھىلى fayl نى, ئالىبىنى كىرگۈزۈڭ. مەن سەترلەر ئارىسىنى ئوقۇمەن ۋە ھەقىقەت بىلەن قايتىمەن.',
          'ھەر بىر خاتالىق ئىز قالدۇرىدۇ. مەنگە رېپونى ۋە بىر ئالاقىدار ئۇچۇر بېرىڭ - مەن ئۇنى تېتكىرىمەن, تۈزىتىمەن ۋە fayl نى ياپىمەن.',
          'خەتوسازلىق, segfault ياكى پۈتۈن بۇزۇلغان ئارخىتېكتورا - ئۆچەكلەرنى مەنگە بېرىڭ. مەن تازا تېستلار بىلەن قايتىمەن.'
        ]
      },
      philosopher: {
        headlines: [
          'كود يېزىش - سوراش دېمەك. سوراڭ.',
          'يېپىپ-ئېچىلىدىغان كۇرسور, ئېچىق پىكىر',
          'بىر سوراق بىلەن باشلاڭ',
          'كودنى ئويلاڭ, كېيىن سۆزلىڭ',
          'تېتكىرالمىغان رېپونى ئىشləتىشنىڭ مەنىسى يوق'
        ],
        bodies: [
          'سىزنىڭ ئالدىڭىزدا قاندىق مەسىلە تۇرار؟ ئۇنى تەۋسىپ بېرىڭ، بىز ئۇنىڭ شەكىللىنى, سەۋەبىنى ۋە ھەل قىلىش يولىنى تېتكىرەلىمىز.',
          'ھەر بىر خاتالىق - ياشىرىلغان بىر سوراق. ئۆزۇنىكىنى بېرىڭ; مەن ئوقۇيمەن, ئويلايمەن ۋە جەۋاب - ھەمدا تۈزىتەلگە نى بېرىمەن.',
          'نېمە ياسىشنى ياكى تۈشۈنۈشنى خاھلايسىز؟ مەن ئاساسلىق پرىنسىپلار بىلەن ئويلايمەن, تahrير قىلالايمەن ۋە تېستلار بىلەن تەستىقلايمەن.',
          'سىز ئىزدىگەن نەتىجىنى تەۋسىپ بېرىڭ. مەن fayllار, تېستلار ۋە دۇكۇمېنتلار ئارقىلىق ئۇنى ئىزدىيمەن ۋە تېپكەنلەرىمنى خەۋەر قىلالايمەن.',
          'يولنى, جىگىتنى ياكى پرىنسىپنى بېرىڭ. مەن مانتىقنى تېتكىرىمەن, ئۆزگىرىشنى تەكلىپ قىلالايمەن ۋە ھەر بىر تahrير نى ئادەب بىلەن ئاڭلاتىمەن.'
        ]
      },
      pirate: {
        headlines: [
          'ئەھوي! رېپونى يېلغىزماشقا تەييار',
          'OpenAmer تىگەرىدە, arrr',
          'تېپ nəدۇر, كاپتان?',
          'لەڭكەرلەر كۆتەرىلدى, كىبۆرد تەييار',
          'يۆ هۆ! بۇيروقلارنى كۈتىمەن'
        ],
        bodies: [
          'نشانى ئاېتىڭ - خاتالىق, خۇسۇسىيەت ياكى لۇنەتلىك تېست - مەن ئۇنى تېپىمەن, دوستۇم. غەنىمەت سۈپىتتە diff لار.',
          'مەنگە خەرىتەنى (كودنى) كۆرسىتىڭ, مەن كېمىنىڭ تۇشىنى تۈزىتىمەن, تۈپەنلەرنى (تېستلارنى) ئاتىمەن, تازا PR نى كۆتەرىمەن.',
          'خاتالىق ياكى رەئىيەتنى كىرگۈزۈڭ, سىز سۇرىق سىچقانى. مەن stack trace نى باشقۇرىمەن ۋە خەزىنەنى: ياشىل تېستلارنى ئېلىپ كېيىمەن.',
          'X نى قايدا بەلگىلەگىنىڭىزنى ئاېتىڭ. مەن ھەقىقىي كېمە كۈيۈكلىرىدەك ئوقۇيمەن, تahrير قىلالايمەن ۋە كؤمىت قىلالايمەن, arrr.',
          'مەنگە خاتالىق, رېپو يولى ياكى بىر خيال بېرىڭ. مەن دۇكۇمېنتلارنى تېتكىرىمەن ۋە ئىشلىگەن كود بىلەن قايتىمەن.'
        ]
      },
      shakespeare: {
        headlines: [
          'مۇنۇ سورايمەن, سىز قاندىق تېپ ئېلىپ كېلدىڭىز؟',
          'دىڭ! OpenAmer تەييار تۇرىدۇ',
          'رېپوزىتېورىيەڭىزدىن قانداق خەۋەر بار؟',
          'سەھنە تەييار، كۇرسور پىرپىرايدۇ',
          'سۆزلە، مەن ھەرىكەت قىلىمەن'
        ],
        bodies: [
          'خاتالىقىڭنى، ھۆججىتىڭنى، ھارغان سىناقىڭنى ئېيت؛ مەن ئۇنى ئالىم قولى ۋە سەمىمىي پەرق بىلەن تۈزىتىمەن.',
          'سېنى ئاۋارە قىلغان كودنى ئاتا. مەن ئوقۇپ، تۈزىتىپ، ئەڭ گۈزەل ۋە پاك ياماقنى تەقدىم قىلىمەن.',
          'ستاك ئىزىڭنى ياكى چۈشۈڭنى كۆرسەت. مەن ھۆججەتلەرنى ئايلىنىپ، سىناقلارنى ئىجرا قىلىپ، ئەڭ ئاددىي شېئىردا دوكلات قىلىمەن.',
          'مەقسىتىڭنى تەسۋىرلە، ئەزىز ئەپەندى ياكى خانىم. تارماقلىرىڭ قىرقىلىدۇ، خاتالىقلىرىڭ پادىشاھلىقتىن ھەيدىلىدۇ.',
          'بىر قۇر نىيەت يېتەرلىك. ئوقۇيمەن، تەھرىرلەيمەن، خاتىرىلەيمەن — تارىخىڭنى داغسىز قالدۇرىمەن.'
        ]
      },
      surfer: {
        headlines: [
          'ئەي ئاداش، ۋەزىپە نېمە؟',
          'دولقۇنلار پاكىز كۆرۈنىدۇ، كود يېزىشقا تەييار',
          'بۇيرۇق سېپىدا تەمكىن تۇرۇپتىمەن',
          'ياردەم قىلىشقا خۇشال، ئاداش',
          'دولقۇن كۆتۈرۈلدى، كۇرسور پىرپىرايدۇ'
        ],
        bodies: [
          'بىر ھۆججەت، بىر خاتالىق ياكى مۇرەككەپ ستېك ئىزىنى تاشلاڭ — مەن ئۇنى ھەل قىلىمەن. پاك دىففلار، يېشىل سىناقلار، ھېچقانداق مەغلۇبىيەت يوق.',
          'رېپو يولىڭىزنى ياكى سىزنى ئاۋارە قىلىۋاتقان خاتالىقنى چاپلاڭ. ئىچىگە كىرىپ ئوڭشايمىز، ئاندىن چىقىمىز. ئاسان.',
          'نېمە قىلماقچىلىقىڭىزنى ئېيتىڭ: ئىقتىدار، قايتا تۈزۈش ياكى جىددىي تۈزىتىش. سىناقلارنى ئىجرا قىلىمەن، ياماقنى يوللايمەن ۋە ئىشلارنى خاتىرجەم ساقلايمەن، ئاداش.',
          'چوڭ خاتالىق؟ كىچىك ھەرپ خاتالىقى؟ پۈتۈنلەي قايتا يېزىش؟ پەقەت كۆرسىتىڭ. كودنى مەن بىر تەرەپ قىلىمەن؛ سىز بولسا قالتىس كوممىتلار بىلەن ئارام ئېلىڭ.',
          'ۋەزىپىنى ئېيتىڭ، ئاندىن باشلايمىز. مەن ئوقۇيمەن، تەھرىرلەيمەن، سىنايمەن ۋە تاڭ سەھەر پاترولىدىنمۇ راۋان كوممىت قالدۇرىمەن.'
        ]
      },
      teacher: {
        headlines: [
          'دەرس باشلاندى',
          'بۈگۈن نېمىنى ئۆگىنىمىز؟',
          'بىر-بىرلەپ چۈشەندۈرۈشكە تەييار',
          'سوئالىڭىزنى ئېلىپ كېلىڭ',
          'ئاساسلاردىن باشلايلى'
        ],
        bodies: [
          'ھەر قانداق ھۆججەت، چۈشەنچە ياكى خاتالىق توغرىسىدا سوراڭ. مەن پەقەت تۈزىتىشنىلا ئەمەس، نېمە ئۈچۈنلىكىنى چۈشەندۈرىمەن ۋە ئىشلەنگەن مىسال كۆرسىتىمەن.',
          'تەكشۈرۈش ئۈچۈن كود، تۈزىتىش ئۈچۈن خاتالىق ياكى چۈشىنىش ئۈچۈن چۈشەنچە چاپلاڭ. مەن سىزنى باسقۇچمۇ-باسقۇچ يېتەكلەيمەن.',
          'مەسىلىنى بۆلۈش. مەن ئۇنى قىسمىغا بۆلۈپ، ھەر بىرنى چۈشەندۈرۈپ، كېيىنكىنى ئۆز-ئۆزىڭ ھەل قىلالايدىغان قىلىپ بېرەي.',
          'كودنى بىرگە ئوقۇپ، جەريانىنى تاپايلى، ۋە كېيىنكىدە قايتا ئىشلىتىشكە بولىدىغان ئەقلىي مودېل قۇرۇپ بېرەي.',
          'مەزمۇننى ناملاڭ ياكى پارچىنى چاپ قىلىڭ. چۈشەندۈرۈش، سۈرەت، ۋە ئەمەل سىناقلارنى كۈتۈۋېلىڭ.'
        ]
      },
      technical: {
        headlines: [
          'Shell نى يۈكلەپ بولدى. كىرگۈزۈشنى كۈتۈۋاتىدۇ.',
          'Agent loop خالىتىدە',
          'ئېقىمغا تەييار',
          'Stdin ئېچىلدى',
          'Tools نى قوزغىتىش'
        ],
        bodies: [
          'Repo يولىنى، مەغلۇپ بولغان سىنىقى ياكى stack trace نى بەرگىنىڭىز. Tools: fs, git, exec, search, patch, http.',
          'Tool نى قوزغىتىش ئۈچۈن سىغىشنى يوللاڭ. كۆپ ھۆججەت تەھرىرلەش، سىنىق ئىجرا، git مەشغۇلاتى ۋە تور ئېلىشنى قوللايدۇ.',
          'ۋەزىپىنى كىرگۈزۈڭ. مەن پىلان قىلىپ، tool نى قوزغىتىپ، چىقىرىشنى دەلىللەيمەن. Log لەر inline دەرىجىدە; diff لەر ئالدىن-ئەپلىمە قىلىنغان.',
          'ئاساسىي تىل ياكى ساختىلىق بۇيرۇقنى قوبۇل قىلىدۇ. ئادەتتىكى جەريان: ئوقۇش -> پىلان -> patch -> سىنىق -> دوكلات.',
          'فايىل سىستېمىسى، تېرمىنال، گىت، تور كۆرگۈچ، ئىزدەش. ئۆزگەرتىشنى چۈشەندۈرۈڭ؛ مەن تەڭشەش ۋە سىناق چىقىرىشنى قايتۇرارمەن.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ياردەم بېرىشقا تەييار!',
          'openamer-san كۈتۈۋاتىدۇ',
          '*كىچىك كۇنۇپكا ئاۋازى*',
          'بىزنى بىرگە تۈزىتىش كېرەك!',
          'بۇيرۇقىڭىزنى كۈتۈۋاتىمەن!'
        ],
        bodies: [
          'خاتالىق فايىل ياكى گۇۋاھنامە قويۇڭ، مەن ئوقۇيمەن، تەڭشەيمەن، سىنايمەن، بەلگىلىك بەلگىلەر بىلەن diff نى بەرەي owo',
          'مەشغۇلاتنى بەرەي، قانداق بولسۇن، مەن تازا commit ۋە refactor گە قول قويىمىز, nyuu~',
          'خاتالىق ئۇچۇرىڭىزنى بۇيرۇڭ! مەن مەنبەنى تاپىمەن، تۈزىتىمەن، ۋە خۇشال سىناق توپىنى ئارقىغا تارتىمەن owo',
          'بىر يول ياكى خاتالىق بەرەي، مەن ئۇنى ھەل قىلىمەن uwu. يامان كودنى كۆرۈش، سىزگە ياخشى بولىدۇ~',
          'مەن سىناقنى ئىجرا قىلالايمەن، فايىلنى تەھرىر قىلالايمەن، ۋە PR نى ئاچالايمەن. پەقەت بۇيرۇقىڭىزنى بەرەي, دوست uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'بۈگۈن نېمەنى يۆتكەيمىز؟',
        'خىيالىڭىزدا نېمە بار؟',
        'OpenAmer نېمىگە قارىسۇن؟',
        'نەدىن باشلايلى؟',
        'نېمىگە دىققەت قىلىش كېرەك؟'
      ],
      bodies: [
        'خاتالىق، تارماق، پىلان ياكى دەسلەپكى ئىدىيەنى ئەۋەتىڭ. مەن رېپونى تەكشۈرۈپ، ئۇنى كېيىنكى ئېنىق قەدەمگە ئايلاندۇرىمەن.',
        'كود، سوئال ياكى تاقىلىپ قالغان قىسمىنى ئېلىپ كېلىڭ. ئۆزگەرتىشتىن بۇرۇن ئەھۋالنى چۈشىنىۋالىمەن.',
        'ۋەزىپە، مەغلۇپ بولغان يول ياكى تېخى شەكىللەنمىگەن پىلاننى ئەۋەتىڭ. ئۇنى ھەرىكەتكە ئايلاندۇرۇشقا ياردەم قىلىمەن.',
        'مەسىلە، نىشان ياكى ھۆججەتنى ئېلىپ كېلىڭ. ئالدى بىلەن تەكشۈرۈپ، كېيىنكى قەدەمنى ئېنىق تۇتىمەن.',
        'سىزدىكى مەلۇماتنى ئەۋەتىڭ. ئۇنى پىلان ياكى تۈزىتىشكە ئايرىشقا ياردەم قىلىمەن.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ھالەت ئاچىق. نېمە ئۈستىدە ئىشلەيلى؟',
        '${label} OpenAmer نېمىنى كۆرۈشى كېرەك؟',
        '${label} ھالەت تەييار.',
        '${label} OpenAmer نېمىنى ھەل قىلسۇن؟',
        'قەيەردىن باشلايلى؟'
      ],
      bodies: [
        'ۋەزىپە، ھۆججەت ياكى دەسلەپكى پىكرىڭىزنى ئەۋەتىڭ. سەپلىگەن ئاۋازىڭىزنى ئىشلىتىپ، خىزمەتنى مۇشۇ رېپوغا باغلاپ ئىشلەيمەن.',
        'كونتېكىست ياكى تۇتىلغان قىسمىنى ئەكېلىڭ. سىز سەپلىگەن شەخسىيەتكە ماسلىشىمەن.',
        'مەسىلە، ھۆججەت ياكى پىكرىڭىزنى ئەۋەتىڭ. سىز سەپلىگەن شەخسىيەتكە ئەگىشىمەن.',
        'ۋەزىپىنى مۇشۇ يەرگە تاشلاڭ. خىزمەتنى رېپوغا باغلاپ ئىشلەيمەن.',
        'كونتېكىستنى بەرسىڭىز، ${label} ھالەتتە جاۋاب بېرىمەن.'
      ]
    }
  },
  menu: {
    file: 'ھۆججەت',
    view: 'كۆرۈنۈش',
    agent: 'ئاگېنت',
    help: 'ياردەم',
    newSession: 'يېڭى سېسسىيە',
    settings: 'تەڭشەكلەر',
    sidebar: 'يان بالداق',
    fileBrowser: 'ھۆججەت كۆرگۈچ',
    layoutEditor: 'ئورۇنلاشتۇرۇش تەھرىرلىگۈچى',
    skills: 'ماھارەتلەر',
    cron: 'پىلانلانغان ۋەزىپىلەر',
    profiles: 'پروفىللار',
    agents: 'ئاگېنتلار',
    artifacts: 'ئارتىفاكتلار',
    keybinds: 'كۇنۇپكا تاختىسى تېزلەتمىلىرى',
    about: 'OpenAmer ھەققىدە',
    search: 'ئىزدەش',
    language: 'تىل',
    theme: 'تېما',
    themeLight: 'يورۇق',
    themeDark: 'قاراڭغۇ',
    themeSystem: 'سىستېما'
  }
})
