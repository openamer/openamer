import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// iu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const iu = defineLocale({
  common: {
    apply: 'ᐊᑐᕐᓗᒍ',
    back: 'ᐅᑎᕐᓗᒍ',
    save: 'ᓴᐳᑦ',
    saving: 'ᓴᐳᑦᓂᖅ…',
    cancel: 'ᓄᒃᑎᕆᓗᒍ',
    change: 'ᐊᓯᔾᔨᕐᓗᒍ',
    choose: 'ᓂᕈᐊᕐᓗᒍ',
    clear: 'ᓴᖅᑭᕆᐊᕐᓗᒍ',
    close: 'ᒪᑐᕐᓗᒍ',
    collapse: 'ᓄᖅᑲᕆᐊᖅᑎᑦᑎᓗᒍ',
    confirm: 'ᓇᓗᓇᐃᕐᓗᒍ',
    connect: 'ᐃᓚᐅᖅᑎᑦᑎᓗᒍ',
    connecting: 'ᐃᓚᐅᖅᑎᑦᑎᓂᖅ',
    continue: 'ᑲᔪᓯᑦᑎᓗᒍ',
    copied: 'ᐊᔾᔨᓕᐅᖅᑕᐅᓯᒪᔪᖅ',
    copy: 'ᐊᔾᔨᓕᐅᕐᓗᒍ',
    copyFailed: 'ᐊᔾᔨᓕᐅᕈᓐᓇᓂᙱᑦᑐᖅ',
    delete: 'ᐲᔭᕐᓗᒍ',
    docs: 'ᑎᑎᕋᐅᓯᑦ',
    done: 'ᐃᓱᓕᖅ',
    error: 'ᐱᕋᔭᒃᓴᖅ',
    expand: 'ᐊᖏᓪᓗᒍ',
    failed: 'ᐊᑕᔭᐅᔪᖅ',
    formatJson: 'JSON ᐋᖅᑭᒃᓯᓗᒍ',
    free: 'ᐊᑭᖃᙱᑦᑐᖅ',
    loading: 'ᐅᔾᔨᕆᔭᐅᓂᖅ…',
    notSet: 'ᐃᓕᓯᒪᙱᑦᑐᖅ',
    refresh: 'ᐅᓄᖅᑲᖅᑎᓗᒍ',
    remove: 'ᐴᖅᑲᐃᓗᒍ',
    replace: 'ᑐᓐᓂᖅᑐᐃᓗᒍ',
    retry: 'ᐅᑎᖅᑎᒋᓗᒍ',
    run: 'ᐊᐅᓚᑦᑎᓗᒍ',
    send: 'ᑐᓂᓯᓗᒍ',
    set: 'ᐃᓕᓯᓗᒍ',
    skip: 'ᐊᓂᒍᐃᓗᒍ',
    update: 'ᓄᑖᙳᖅᑎᓗᒍ',
    on: 'ᐱᓕᕆᔪᖅ',
    off: 'ᐱᓕᕆᔪᙱᑦᑐᖅ',
    tryHint: term => `“${term}” ᐆᒃᑐᕈᒃ`
  },
  fileMenu: {
    revealFinder: 'Finder-ᒥ ᓇᓗᓇᐃᖅᑎᓗᒍ',
    revealExplorer: 'File Explorer-ᒥ ᓇᓗᓇᐃᖅᑎᓗᒍ',
    revealFileManager: 'Pigilaaq quppirniq matuikkit',
    revealInSidebar: 'Fayili napami takutikkit',
    copyPath: 'Aqqut aajjiliuk',
    copyRelativePath: 'Aqqut attuumassutilik aajjiliuk',
    rename: 'Atiqsiuq…',
    delete: 'Piiq',
    renameTitle: 'Atiqsiuq',
    renameLabel: 'Atiq nutaaq',
    deleteBody: 'Piiqarvimmut nuunniqtaaq — taakaniit utiqtippassuk.',
    pathCopied: 'Aqqut aajjiliuqtaq',
    deleteTitle: name => `${name} ᐲᕐᓗᒍ?`
  },
  boot: {
    ready: 'OpenAmer Qarasaujaq atuinnaqtuq',
    steps: {
      connectingGateway: 'Qarasaujaq isirvimmut katattautitaq',
      loadingSettings: 'OpenAmer aturtautit iliutitaq',
      loadingSessions: 'Makkani pijunnautit iliutitaq',
      startingDesktopConnection: 'Qarasaujaq katattautitaq piqataq',
      startingOpenAmerDesktop: 'OpenAmer Qarasaujaq piqataq…'
    },
    errors: {
      backgroundExited: 'OpenAmer tunuliaqutip aulajaaq anijuq.',
      backgroundExitedDuringStartup: 'OpenAmer tunuliaqutip aulajaaq piqataqpat anijuq.',
      backendStopped: 'Kinguliq aulajaaq nukkasuq',
      desktopBootFailed: 'Qarasaujaq piqataq ajurittuq',
      gatewayConnectionLost: 'Gateway-mut attaveqaqtunngit',
      gatewaySignInRequired: 'Gateway-mut isertussaujuq',
      ipcBridgeUnavailable: 'Qaritaujarmi IPC bridge atuunngittuq.'
    },
    failure: {
      title: 'OpenAmer aallarsinngittuq',
      description:
        'Tunuliaq gateway piqputaasimanngittuq. Atani qanurliinirmut misilittuuq. Uvaniit iqqaumavait qanurliillu piiaqsimanngillat.',
      remoteTitle: 'Ungasittuq gateway-mut isertussaujuq',
      remoteDescription:
        'Ungasittuq gateway-mut session-rit nungusimajuq. Attaveqaqtinniaq... isertitsivik. Uvaniit iqqaumavait qanurliillu piiaqsimanngillat.',
      retry: 'Misilittuuq',
      repairInstall: 'Naammaktittiniq iliunniq',
      useLocalGateway: 'Nunami gateway aturit',
      gatewaySettings: 'Gateway nalliutisiriniq',
      back: 'Utiqquq',
      openLogs: 'Log-it matuit',
      repairHint: 'Naammaktittiniq installer-mik aallartittuq, nutaamik qaritaujarmi minutit atuinnaq.',
      signOutAndSignIn: 'Anitsivik & isertitsivik',
      remoteFailureHint:
        'Gateway URL-ti isertitsivillu Gateway nalliutisiriniq-imi takukkit, immaqaa nunami gateway-mut nuuttit.',
      hideRecentLogs: 'Log-it qanurliittut tittusit',
      showRecentLogs: 'Log-it qanurliittut takutit',
      signedInTitle: 'Isertitsisimajuq',
      signedInMessage: 'Ungasittuq gateway-mut attaveqaqtinniaqtuq…',
      signInIncompleteTitle: 'ᐃᓚᓕᐅᕐᓂᖅ ᐊᑕᐃᓐᓇᙱᑦᑐᖅ',
      signInIncompleteMessage: 'ᐃᓚᓕᐅᕈᑎ ᐃᒐᓛᖅ ᒪᑐᐃᖅᓯᒪᔪᖅ ᓇᓗᓇᐃᔭᐃᓂᖅ ᐱᔭᕇᕐᓂᖓᓂ.',
      signInFailed: 'ᐃᓚᓕᐅᕐᓂᖅ ᐱᔭᕇᙱᑦᑐᖅ',
      signInToRemoteGateway: 'ᐃᓚᓕᐅᕐᓗᑎᑦ ᖃᓄᖅᑕᐅᙱᑦᑐᒧᑦ ᐊᑯᓐᓂᓕᕆᔨᒧᑦ',
      identityProvider: 'ᑭᒃᑯᑦ ᓇᓗᓇᐃᔭᐃᔨᒋᑦ',
      remoteSignInHint: signInLabel =>
        `ᐅᖓᓯᒃᑐᒥ ᑐᖅᑯᖅᓯᒪᔪᒥ ᕿᓂᕈᑎᒥ ᐊᓂᕗᖅ, ᑕᐃᒪᓗ ${signInLabel} ᒪᑐᐃᖅᐸᐅᒃ. ᐅᕙᓂ ᐃᓯᕐᕕᒃ ᐊᑐᕐᓗᒍ ᐃᓚᐅᑎᑕᐅᔪᒧᑦ ᐃᖏᕐᕋᐅᑎᒧᑦ ᓄᒃᑎᕈᓐᓇᖅᑐᑎᑦ.`,
      signInWithProvider: provider => `${provider} ᐊᑐᕐᓗᒍ ᐃᓯᕆᑦ`
    },
    desktopBootFailedWithMessage: message => `ᖃᕆᑕᐅᔭᐅᑉ ᐊᑐᕐᕕᖓ ᐱᒋᐊᕈᓐᓇᙱᓚᖅ: ${message}`
  },
  notifications: {
    region: 'ᑐᓴᖅᑎᑦᑎᓂᖅ',
    hide: 'ᓱᒃᑲᐃᑦ',
    show: 'ᓴᖅᑭᑎᑦ',
    clearAll: 'ᑕᒪᐃᓐᓂᒃ ᓴᓗᒪᖅᑎᑦ',
    dismiss: 'ᑐᓴᖅᑎᑦᑎᓂᖅ ᓄᖅᑲᖅᑎᑦ',
    details: 'ᓇᓗᓇᐃᔭᐃᓂᖅ',
    copyDetail: 'ᓇᓗᓇᐃᔭᐃᓂᖅ ᐊᔾᔨᖓᒍᑦ',
    copyDetailFailed: 'ᑐᓴᖅᑎᑦᑎᓂᕐᒥ ᓇᓗᓇᐃᔭᐃᓂᖅ ᐊᔾᔨᖓᒍᑦᑎᐊᙱᓚᖅ',
    backendOutOfDateTitle: 'ᐊᑕᖐᔪᖅ ᐊᑕᖐᙱᑦᑐᖅ',
    backendOutOfDateMessage: 'OpenAmer ᐊᑕᖐᔪᖅ ᐅᓄᕐᓂᖅᓴᐅᔪᖅ ᐅᑯᐊᖅ ᑲᒪᒋᔭᐅᔪᖅ ᓴᖅᑭᑕᐅᓂᖓᓄᑦ ᐊᒻᒪ ᐱᔭᕇᓯᐊᙱᓐᓂᖅᓴᐅᔪᖅ. ᐅᑎᖅᑮᑦ ᐊᔾᔨᓕᐅᖅᑕᐅᓂᖓᓄᑦ.',
    installMethodUnsupportedTitle: 'ᐃᓕᓴᐃᓂᕐᒧᑦ ᐊᑐᖅᑕᐅᔪᖅ ᐱᔪᓐᓇᖅᑎᑕᐅᙱᑦᑐᖅ',
    updateOpenAmer: 'OpenAmer ᐅᑎᖅᑮᑦ',
    updateReadyTitle: 'ᐅᑎᖅᑮᓂᖅ ᐱᔪᒪᔪᖅ',
    seeWhatsNew: 'ᑕᑯᑦ ᓄᑖᑦ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ᐊᑐᖁᔨᔪᖅ ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs API ki ajurunniiq (401).',
      gatewayAuthFailed: 'Gateway authentication ajurunniiq — qaujimajjutigik API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend tamanna ajurunniiq (405 Method Not Allowed). OpenAmer Desktop aallarniutigik kissaatigik.',
      microphonePermission: 'Tusaqtit akkunagaa tuninngilaq.',
      openaiRejectedApiKey: 'OpenAI API ki ajurunniiq.',
      openaiTtsNeedsKey: 'OpenAI TTS pisariaqaqtuq VOICE_TOOLS_OPENAI_KEY imaluunniit OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `ᐅᐱᓐᐊᐃ ᐊᖏᙱᓚᖅ API ᐊᑐᕈᑎᖓᓂᒃ (${status} API ᐊᑐᕈᑎᖓ ᐊᑐᙱᑦᑐᖅ).`
    },
    voice: {
      configureSpeechToText: 'Nipimik titiraqtauniq nipi atuqtillugu naqitigik.',
      couldNotStartSession: 'Nipi atuqtillugu aallarniutigilakaungilaq.',
      microphoneAccessDenied: 'Tusaqtit akkunagaa tuninngilaq.',
      microphoneConstraintsUnsupported: 'Tusaqtit pijjutiit uvani tuninngilaq.',
      microphoneFailed: 'Tusaqtit ajurunniiq.',
      microphoneInUse: 'Tusaqtit allamik app-mit atuqtangmi.',
      microphonePermissionDenied: 'Tusaqtit akkunagaa tuninngilaq.',
      microphoneStartFailed: 'Tusaqtit qaamanirniq aallarniutigilakaungilaq.',
      microphoneUnsupported: 'Uvani runtime tusaqtit qaamanirniq tuninngilaq.',
      noMicrophone: 'Tusaqtit naniqsaungilaq.',
      noSpeechDetected: 'Nipi tusaqtaungilaq.',
      playbackFailed: 'Nipi tusaqtittiniq ajurunniiq.',
      recordingFailed: 'Nipi qaamanirniq ajurunniiq.',
      transcriptionFailed: 'Nipi titiraqtauniq ajurunniiq.',
      transcriptionUnavailable: 'Nipimik allagartuinnarniq maannakkut atuinnarunngittuq.',
      tryRecordingAgain: 'Nipilirli qangattaaq.',
      unavailable: 'Nipi atuinnarunngittuq'
    },
    native: {
      approvalTitle: 'Aalajangiinirmik pisariaqartuq',
      approveAction: 'Aalajangiit',
      rejectAction: 'Naammagittuunngittuq',
      inputTitle: 'Ilaliut pisariaqartuq',
      inputBody: 'OpenAmer kiujjutinnik utaqqiquq.',
      turnDoneTitle: 'OpenAmer nuqqaqtuq',
      turnDoneBody: 'Kiujjutaaq atuinnartuq.',
      turnErrorTitle: 'Pivalliq nukittuq',
      backgroundDoneTitle: 'Tunngavimmi suliqaq nuqqaqtuq',
      backgroundFailedTitle: 'Tunngavimmi suliqaq nukittuq',
      creditsTitle: 'Akiliutit'
    },
    more: count => `${count} ᐃᓚᒃᑲᓐᓃᑦ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ᓄᑖᖅ ᐊᓯᔾᔨᕈᑎ${count === 1 ? '' : 's'} ᐊᑐᐃᓐᓇᐅᕗᖅ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer akiliutit nuqqaqtut',
    fallbackMessage: 'Kontorit akiliutit nuqqaqtut. Akiliutinik ilaliutillutit ingerlaqqissinnaavit.',
    openBilling: 'Akilirniq matuijaaq',
    addCredits: 'Akiliutinik ilaliutit',
    dismiss: 'Qaungit',
    titleProvider: provider => `ᐊᑭᓖᒍᑎᔅᓴᐃᑦ ᓄᖑᑉᐳᑦ — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sivusaaq illuit',
    showSidebar: 'ᓴᓂᐊᓂ ᑕᑯᑎᑦ',
    search: 'ᕿᓂᖅ',
    searchTitle: 'ᕿᓂᖅ ᐱᓕᕆᐊᓂᒃ, ᑕᑯᒃᓴᓂᒃ, ᐊᐅᓚᑦᑎᓂᒃ',
    swapSidebarSides: 'ᓴᓂᐊᓂ ᓴᓂᖏᓐᓂᒃ ᓄᑖᖑᖅᑎᑦ',
    swapSidebarSidesTitle: 'ᐱᓕᕆᐊᑦ ᐃᓚᒃᓴᓂᒃ ᓇᓂᓯᔨᓗ ᓴᓂᖏᓐᓂᒃ ᓄᑖᖑᖅᑎᑦ',
    hideRightSidebar: 'ᑐᓗᒐᖅ ᓴᓂᐊᓂ ᓱᒃᑲᐃᑦ',
    showRightSidebar: 'ᑐᓗᒐᖅ ᓴᓂᐊᓂ ᑕᑯᑎᑦ',
    muteHaptics: 'ᐅᒃᐱᒃᑕᐅᓂᖅ ᓄᖅᑲᖅᑎᑦ',
    unmuteHaptics: 'ᐅᒃᐱᒃᑕᐅᓂᖅ ᐊᑐᖅᑎᑦ',
    openSettings: 'ᓇᓪᓕᐊᑦ ᒪᑐᐃᖅᑎᑦ',
    openStarmap: 'ᐃᑉᐱᒍᓐᓇᐅᑎ ᑎᑎᕋᐅᑦ ᒪᑐᐃᖅᑎᑦ',
    openKeybinds: 'ᓇᕿᑦᑕᐅᑎ ᐱᐅᓯᒋᐊᖅᑎᑦ',
    layoutEditor: 'ᐃᓂᒃᑯᑦ ᓇᒡᓕᒋᐊᖅᑎ',
    layoutEditorTitle: 'ᐊᑎᖓᕐᓂᖅ ᐱᓕᕆᔨᒃᑯᑦ — ⌘-ᑎᑭᖃᑦᑕᕐᓂᖅ ᐊᑎᖓᕐᓂᖅ ᐱᕐᔪᐊᖅ',
    minimize: 'ᒥᑭᑦᑎᑦᑎᒍ',
    maximize: 'ᐱᑐᔪᖅᑎᑦᑎᒍ',
    closeWindow: 'ᒪᓕᒃᑎᑦᑎᒍ'
  },
  keybinds: {
    title: 'ᓇᕿᑦᑕᐅᑎ ᐱᐅᓯᒋᐊᖅᑎᑦ',
    search: 'ᕿᓂᖅ ᐱᐅᓯᒋᐊᖅᑎᓂᒃ…',
    rebind: 'ᓇᕿᑦᑕᐅᑎ ᓄᑖᖑᖅᑎᑦ',
    reset: 'ᐱᐅᓯᖓᓄᑦ ᓄᑖᖑᖅᑎᑦ',
    resetAll: 'ᑕᒪᐃᓐᓂᒃ ᓄᑖᖑᖅᑎᑦ',
    pressKey: 'ᓇᕿᑦᑎᑦ ᓇᕿᑦᑕᐅᑎᒥᒃ…',
    set: 'Aaqqik',
    categories: {
      composer: 'Titiraqti',
      profiles: 'Kinaugusingit',
      session: 'Pivalliaq',
      navigation: 'Mummarialaaq',
      view: 'Takugak'
    },
    actions: {
      'keybinds.openPanel': 'Matuk qwertyaq-kkut ikajuutit',
      'nav.commandPalette': 'Matuk aqqaq palet',
      'nav.commandCenter': 'Matuk aqqaq qitirmiut',
      'nav.settings': 'Matuk aaqqiksimajut',
      'nav.profiles': 'Matuk kinaugusingit',
      'nav.skills': 'Matuk pijunnautit',
      'nav.messaging': 'Matuk tusaqtausimaniq',
      'nav.artifacts': 'Matuk sanajautit',
      'nav.cron': 'Matuk piffissaqartit pivalliajut',
      'nav.agents': 'Matuk ikajuqtiit',
      'session.new': 'Nutaaq pivalliaq',
      'session.newTab': 'Nutaaq pivalliaq ilaa',
      'session.newWindow': 'Nutaaq igalaaq',
      'session.next': 'Tupaat pivalliaq',
      'view.showTerminal': 'Terminalmik allannguut',
      'view.newTerminal': 'Terminal nutaaq',
      'view.nextTerminal': 'Terminal tulleq',
      'view.prevTerminal': 'Terminal kingulliq',
      'view.closeTerminal': 'Terminal matui',
      'view.terminalSelection': 'Terminalmi toqqaammik Composer-mut nassiut',
      'view.closeTab': 'Tab matui',
      'view.reopenTab': 'Matuijumik tab ammuut',
      'view.flipPanes': 'Saidbarit illuatungaatit allannguut',
      'appearance.toggleMode': 'Qaumajaaq / taartuujaaq allannguut',
      'profile.default': 'Nalliuttumut profaalimut allannguut',
      'profile.switch.1': 'Profaali 1-mut allannguut',
      'profile.switch.2': 'Profaali 2-mut allannguut',
      'profile.switch.3': 'Profaali 3-mut allannguut',
      'profile.switch.4': 'Profaali 4-mut allannguut',
      'profile.switch.5': 'Profaali 5-mut allannguut',
      'profile.switch.6': 'Profaali 6-mut allannguut',
      'profile.switch.7': 'Profaali 7-mut allannguut',
      'profile.switch.8': 'Profaali 8-mut allannguut',
      'profile.switch.9': 'Profaali 9-mut allannguut',
      'session.prev': 'ᓯᕗᓂᒃᑯᑦ ᓴᔅᓴᓐ',
      'session.slot.1': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 1-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.2': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 2-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.3': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 3-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.4': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 4-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.5': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 5-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.6': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 6-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.7': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 7-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.8': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 8-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.slot.9': 'ᓄᑖᑦᑎᐊᖅ ᓴᔅᓴᓐ 9-ᒧᑦ ᓇᓕᒧᒌᖅᑎᓗᒍ',
      'session.focusSearch': 'ᓴᔅᓴᓐᓂᒃ ᕿᓂᖅ',
      'session.togglePin': 'ᐱᓐ / ᐊᓐᐱᓐ ᒫᓐᓇᐅᔪᖅ ᓴᔅᓴᓐ',
      'workspace.newWorktree': 'ᓄᑖᖅ ᐱᓕᕆᕕᒃ',
      'composer.focus': 'ᑎᑎᕋᐅᓯᕆᔾᔪᑎᒥᒃ ᐱᒋᐊᕆᓗᒍ',
      'composer.modelPicker': 'ᐊᔾᔨᖅ ᓂᕈᐊᕐᕕᒃ ᒪᑐᐃᓗᒍ',
      'composer.voice': 'ᓂᐲᑦ ᐅᖃᓕᒪᓂᖅ ᐱᒋᐊᕆᓗᒍ / ᓄᖅᑲᖅᑎᑦᑎᓗᒍ',
      'view.toggleSidebar': 'ᓴᔅᓴᓐᓂᒃ ᓴᐃᑦᐸᕐ ᓇᓕᒧᒌᖅᑎᑦᑎᓗᒍ',
      'view.toggleRightSidebar': 'ᑎᑎᕋᐅᓯᕐᓂᒃ ᕿᓂᕐᕕᒃ ᓇᓕᒧᒌᖅᑎᑦᑎᓗᒍ',
      'view.toggleReview': 'ᕿᒥᕐᕈᓂᕐᒧᑦ ᐃᓚᐅᑎ ᓇᓕᒧᒌᖅᑎᑦᑎᓗᒍ',
      'view.showFiles': 'ᑎᑎᕋᐅᓯᕐᓂᒃ ᕿᓂᕐᕕᒃ ᓴᖅᑭᑎᓗᒍ',
      'profile.switch.10': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 10',
      'profile.switch.11': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 11',
      'profile.switch.12': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 12',
      'profile.switch.13': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 13',
      'profile.switch.14': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 14',
      'profile.switch.15': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 15',
      'profile.switch.16': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 16',
      'profile.switch.17': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 17',
      'profile.switch.18': 'ᐊᓯᕈᖅᑎᑦᓯ ᐱᓕᕆᐊᒧᑦ 18',
      'profile.next': 'ᑭᖑᓪᓕᖅᐹᖅ ᐱᓕᕆᐊᖅ',
      'profile.prev': 'ᓯᐅᑦᑎᔪᖅ ᐱᓕᕆᐊᖅ',
      'profile.toggleAll': 'ᑕᒪᐃᓐᓂ ᐱᓕᕆᐊᑦ ᑕᑯᒃᓴᐅᑎᑦᓯ',
      'profile.create': 'ᓄᑖᖅ ᐱᓕᕆᐊᖅ ᐋᖅᑭᒃᓯ',
      'composer.send': 'ᑐᓴᕐᑎᑦᓯ ᑐᓴᒐᒃᓴᖅ',
      'composer.newline': 'ᓄᑖᖅ ᓴᓂᕐᕈᑎ ᐃᓚᐅᑎᑦᓯ',
      'composer.steer': 'ᑲᑎᒪᑦᓯᐊᕆᑦ ᐱᓕᕆᐊᖅᑐᖅ',
      'composer.queue': 'ᑐᓴᒐᒃᓴᖅ ᑭᓪᓕᓯᒋᐊᖅᑎᑦᓯ',
      'composer.sendQueued': 'ᑐᓴᕐᑎᑦᓯ ᑭᖑᓪᓕᖅᐹᖅ ᑭᓪᓕᓯᒋᐊᖅᑕᐅᔪᖅ',
      'composer.mention': 'ᓇᓗᓇᐃᕆᑦ ᑎᑎᕋᐅᓯᑦ, ᐃᓚᒋᔭᐅᔪᑦ, URLs',
      'composer.slash': 'ᓴᓪᓚᔅ ᐊᐃᑦᑕᐅᑎᑦ ᑕᑯᒃᓴᐅᑎ',
      'composer.help': 'ᓱᒃᑲᖅ ᐃᑲᔫᑎ',
      'composer.history': 'ᐳᐸᐅᕙᕐ / ᖃᓄᐃᓕᐅᓂᑦ ᐊᓯᑦᑎᕆᑦ',
      'composer.cancel': 'ᐳᐸᐅᕙᕐ ᒪᑐᐃᖅᓯᒍᑦ · ᐊᐅᓚᑦᑎᓂᖅ ᓄᖅᑲᖅᑎᑦᓯᒍᑦ'
    },
    subtitle: open => `ᓇᐃᓈᕈᑎ ᓂᕈᐊᕐᓗᒍ ᐊᓯᔾᔨᕈᓐᓇᖅᑐᑎᑦ · ${open} ᐆᒥᖓ ᐃᒐᓛᒥᒃ ᒪᑐᐃᖅᓯᒃᑲᓐᓂᖅᐳᖅ.`,
    conflictWith: label => `“${label}” ᐊᑐᕐᓗᒍᓗ ᐱᒋᐊᖅᑎᑕᐅᓲᖅ`
  },
  language: {
    label: 'ᐅᖃᐅᓯᖅ',
    description: 'ᖃᕆᑕᐅᔭᐅᑉ ᐃᓗᐊᓂ ᐅᖃᐅᓯᖓᓂᒃ ᓂᕈᐊᕐᓗᒍ.',
    saving: 'ᐅᖃᐅᓯᖅ ᓴᐃᒻᒪᑦᑎᐊᕐᓂᖅ…',
    saveError: 'ᐅᖃᐅᓯᖅ ᓄᑖᖑᕐᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    switchTo: 'ᐅᖃᐅᓯᕐᒥᒃ ᐊᓯᑦᑎᕆᑦ',
    searchPlaceholder: 'ᐅᖃᐅᓯᕐᓂᒃ ᕿᓂᕐᓗᒋᑦ…',
    noResults: 'ᐅᖃᐅᓯᐅᔪᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ'
  },
  settings: {
    closeSettings: 'ᖃᓄᐃᓕᐅᕐᓂᑦ ᒪᑐᐃᖅᓯᒍᑦ',
    exportConfig: 'ᖃᓄᐃᓕᐅᕐᓂᑦ ᐊᐅᓪᓚᕆᐊᖅᑎᑦᓯ',
    importConfig: 'ᖃᓄᐃᓕᐅᕐᓂᑦ ᐃᓗᓯᐅᖅᑎᑦᓯ',
    resetToDefaults: 'ᐱᒋᐊᕐᓂᕆᔭᐅᔪᓄᑦ ᐅᑎᕐᑎᑦᓯ',
    resetConfirm: 'ᖃᓄᐃᓕᐅᕐᓂᑦ ᑕᒪᐃᓐᓂᒃ OpenAmer ᐱᒋᐊᕐᓂᕆᔭᐅᔪᓄᑦ ᐅᑎᕐᑎᑦᓯᒋᑦ?',
    exportFailed: 'ᐊᐅᓪᓚᕆᐊᖅᑎᑦᓯᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    resetFailed: 'ᐅᑎᕐᑎᑦᓯᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    nav: {
      providers: 'ᑐᓂᔩᑦ',
      providerAccounts: 'ᐊᑎᓕᐅᖅᑏᑦ',
      providerApiKeys: 'API ᓄᖅᑲᖅᑏᑦ',
      providerCustomEndpoints: 'Nammineq endpointit',
      gateway: 'Pulaarvik',
      apiKeys: 'Saqqit & Kiiit',
      keybinds: 'Kiippak sivulliit',
      keysTools: 'Saqqit',
      keysSettings: 'Naligutit',
      archivedChats: 'Chatit allatuuqsimajut',
      about: 'Pili',
      billing: 'Akiiliriniq',
      notifications: 'Nalunaikkutit',
      plugins: 'Pluginit',
      mcp: 'MCP',
      groups: {
        chat: 'ᐅᖃᓪᓚᒃᑐᑎᒃ ᐊᒻᒪ ᐱᓇᓱᐊᕈᑦ',
        connect: 'ᐊᓪᓚᕈᑎᑦ ᐊᒻᒪ ᑭᓕᑦ',
        behavior: 'ᐱᓕᕆᔾᔪᑎᒃ',
        surface: 'ᖃᐅᔨᓴᕈᑎᒃ',
        system: 'ᓯᔅᑕᒥ'
      },
      appearanceViews: {
        display: 'ᑕᑯᒃᓴᐅᑎᒃ',
        language: 'ᐅᖃᐅᓯᒃ',
        pet: 'ᐃᑲᔪᖅᑎ',
        theme: 'ᑕᑯᒃᓴᐅᑎᒃ ᐊᔾᔨᖑᑎᒃ'
      },
      modelViews: {
        main: 'ᐱᖁᑎ ᐱᖁᑎᒃᓴᐅᑎᒃ',
        fallback: 'ᐱᖁᑎᒃᓴᐅᑎᑦ ᐱᓕᕆᔾᔪᑎᒃ',
        auxiliary: 'ᐱᖁᑎᒃᓴᐅᑎᑦ ᐃᑲᔪᖅᑎᑦ',
        subagents: 'ᐃᑲᔪᖅᑎᑦ ᒥᑭᑦ',
        moa: 'ᐊᑲᑐᐃᓐᓇᖅᑐᑦ ᐱᓕᕆᔾᔪᑎᑦ'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Akikit atuiniq nangitauqsimajuq utirtautittauqsimajurlu.',
          label: 'ᓄᕕᖓᔪᑦ ᓇᓗᓇᐃᔭᐅᑎᑦ'
        },
        approval: {
          label: 'ᐊᖏᖅᑕᐅᒋᐊᖃᖅᑐᖅ',
          description: 'ᐊᐅᓚᔾᔪᑎ ᐅᑕᖅᑭᐅᓕᖅᑐᖅ: ᐊᖏᖅᑲᐅᑎᒋᐊᖅᓱᒍ ᐅᕝᕙᓘᓐᓃᑦ ᐃᓄᖅᑕᐅᖁᓪᓗᒍ.'
        },
        input: {
          label: 'ᐃᓕᓴᐃᔨᒋᐊᖃᖅᑐᖅ',
          description: 'OpenAmer ᐊᐱᖅᓱᖅᑐᖅ ᐅᕝᕙᓘᓐᓃᑦ ᐃᓕᓴᐃᔾᔪᓯᖅ ᐅᕝᕙᓘᓐᓃᑦ ᐃᓗᓯᓐᓂᒃ ᐱᔭᕇᖅᑐᖅ.'
        },
        turnDone: {
          label: 'ᑭᐅᔾᔪᑎ ᐊᑐᐃᓐᓇᖅᑐᖅ',
          description: 'ᐊᐅᓚᓂᖅ ᐱᔭᕇᖅᑐᖅ OpenAmer ᐃᓗᐊᓂ ᐱᓕᕆᐊᖃᖅᑎᓪᓗᒍ.'
        },
        turnError: {
          label: 'ᐊᐅᓚᓂᖅ ᐱᓕᕆᐊᖑᙱᑦᑐᖅ',
          description: 'ᐊᐅᓚᓂᖅ ᐱᔭᕇᖅᑐᖅ ᐱᕋᔭᒃᑐᒥᒃ.'
        },
        backgroundDone: {
          label: 'ᐃᓗᐊᓂ ᐱᓕᕆᐊᖅ ᐱᔭᕇᖅᑐᖅ',
          description: 'ᐃᓗᐊᓂ ᑎᑎᕋᐅᑎᒥ ᐊᐅᓚᔾᔪᑎ ᐱᔭᕇᖅᑐᖅ.'
        }
      },
      test: 'Majjaksiniq nalunaikkut nassiuguk.',
      testTitle: 'OpenAmer',
      testBody: 'Nalunaikkutit atuqtut.',
      testSent:
        'Majjaksiniq nassiutauqsimajuq. Sunait takunngippata, OS-p nalunaikkutinik atuinirmik akuqsarniq uvalu Sammivik/Unikkuminaq qiniruk.',
      testUnsupported: 'Una atuutilik nunaqaqqaanik nalunaikkutinik atuqtinngitut.',
      completionSoundTitle: 'Naammassiniq Nipiq',
      completionSoundDesc: 'Agent naammassirpat nipirusuuq. Sanijumik toqqaguk, maani takuguk.',
      completionSoundPreview: 'Takuguk',
      title: 'ᓇᓗᓇᐃᔭᐅᑎᑦ',
      intro:
        'ᓄᓇᖃᖅᑳᖅᓯᒪᔪᑦ ᖃᕋᓴᐅᔭᒃᑯᑦ ᓇᓗᓇᐃᔭᐅᑎᑦ, ᐊᓯᖏᑦ ᐱᓪᓗᒾᑦ ᐃᓗᐊᓂ ᓇᓗᓇᐃᔭᐅᑎᓂᒃ. ᑕᒪᒃᑯᐊ ᐃᑭᐊᖅᑭᕕᒻᒥ — ᐊᑕᐅᓯᖅᑕᐅᓗᑎᒃ ᖃᕋᓴᐅᔭᖅ ᓇᖕᒥᓂᖅ ᖃᓄᐃᓕᐅᕈᑎᓂᒃ ᐊᑐᖅᑐᖅ.',
      enableAll: 'ᓇᓗᓇᐃᔭᐅᑎᓂᒃ ᐊᑐᖅᑎᑦᑎ',
      enableAllDesc: 'ᐊᖏᔪᖅ ᐱᕕᒃ. ᐃᑎᖅᑎᓪᓗᒍ ᑕᒪᒃᑯᐊ ᐊᑕᖏᓐᓂ ᓇᓗᓇᐃᔭᐅᑎᑦ ᓂᐱᙱᑦᑐᑦ.',
      focusedHint: 'ᐱᔭᕇᖅᑐᑦ ᓇᓗᓇᐃᔭᐅᑎᑦ ᐱᓕᕆᐊᖅᑐᑦ ᑭᓯᐊᓂ OpenAmer ᐃᓗᐊᓂ ᐱᓕᕆᐊᖃᖅᑎᓪᓗᒍ.'
    },
    sections: {
      model: 'Mallittauq',
      chat: 'Apiriniq',
      appearance: 'Isikkusiq',
      workspace: 'Sanaijjivik',
      safety: 'Upattissarniq',
      memory: 'Iqqaqsimajut & Qanittuq',
      voice: 'Nipiq',
      advanced: 'Sivulliq'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop pillugu',
      config: 'Niuqtuutinik qinirniq...',
      gateway: 'Gateway-mik attaqsimaniq...',
      keys: 'API kiut qinirgit...',
      mcp: 'MCP serverit qinirgit...',
      sessions: 'Illuutitausimajut sessionit qinirgit...'
    },
    plugins: {
      empty: 'ᖃᕋᓴᐅᔭᒃᑯᑦ ᐃᓚᐅᑎᑦ ᐃᓕᔭᐅᓯᒪᙱᑦᑐᑦ.',
      kinds: {
        bundled: 'ᐃᓚᒋᔭᐅᓯᒪᔪᑦ',
        disk: 'ᑎᑎᕋᐅᑎᒥ',
        runtime: 'ᐊᐅᓚᔾᔪᑎ'
      },
      title: 'Qarasaujaup pluginit',
      blurb:
        'UI extensionit una app-mut ilaummata — build-mut ilaliutauhimajut, imaluunniit desktop-plugins folder-mut nalunaitumik (OpenAmer titiraqtangit ilangit). Disable-guni plugin-mik nungutsijumik nalunaiyaqtaujuq, restart-kkut ilangit atuqpalliaqtut.',
      openFolder: 'Pluginit folder-mik amuqquk',
      rescan: 'Ammaqqiit',
      reveal: 'File manager-mi takuuk',
      enable: 'Atuqtit',
      disable: 'Atuqtitaangit',
      failed: 'Piunngittuq',
      count: n => `${n} ᐃᓕᔭᐅᓯᒪᔪᖅ`,
      manage: 'Agent plugin-nikutikniqit'
    },
    modeOptions: {
      light: {
        label: 'Qaumajuq',
        description: 'Qaumajut qarasaujaup qulangit'
      },
      dark: {
        label: 'Taqqaq',
        description: 'Sanaugarvik qaummaq ilaangit'
      },
      system: {
        label: 'Nalunaijaut',
        description: 'OS takunnarninganik malikgit'
      }
    },
    appearance: {
      title: 'Takunnarninga',
      intro:
        'Tamanna qarasaujarmi kisimi takunnarningit. Maliktuq qaumaniq maliktuq; qanutuinniq accent miusiq amma chat qulangit sanannginik maliktuq.',
      colorMode: 'Miusiq maliktuq',
      colorModeDesc: 'Maliktuq atuqtauq nirugit imaluunniit OpenAmer nalunaijaut setting malikli.',
      toolViewTitle: 'Sanaugaut qinirniq takunnarninga',
      toolViewDesc: 'Pijunnaut sanaugaut payloadit takutinngit; Technical input/output tamainik takutit.',
      uiScaleTitle: 'UI anginiq',
      translucencyTitle: 'Igalaaq qaumajuq',
      translucencyDesc: 'Igalaup tamainik qarasaujaq takugit. macOS amma Windows-kut kisimi.',
      backdropTitle: 'Chat tunuani',
      backdropDesc: 'Chat tunuani sananguaq ajji qaummaq.',
      pet: {
        intro:
          'Pivalliajutimik petdex-mik mascot-mik pigiaqtitikkit, app qaanganut qaumajuq, OpenAmer pijunnautini kiunngittuq — sanannguqtillugit pissuktuq, nalliuttuqtillugu nuannarisaqtuq, piqasiit niqaiqsimajuq.',
        restartHint:
          'Uumajuit qanittumik piqiaqtauqattariaqarput — atuqtumut app una ilaliqqaupat sivulliqtimmit pigiaqtauvimmata. OpenAmer nuqqaqtillugu ammalu matumut utirgit.',
        on: 'Pigiaqtauk',
        off: 'Nuqqaqtauk',
        scaleTitle: 'Anginiq',
        scaleDesc: 'Qaumajuq mascot-mik angirliqtauk. Tamanut qanittumik atuqtuk.',
        roamTitle: 'Aqsuq',
        roamDesc: 'Uumajuk igalaaq-mi aqsuqquk nalliqquaqtillugu.',
        chooseTitle: 'Uumajumik nalliqiuk',
        chooseDesc: 'Atuagukku install-liuqquk (piqquyaqqugu) ammalu atuqqukku.',
        searchPlaceholder: 'Uumajunik qinir…',
        unreachable: 'Petdex gallery-mut pisinngitchuq. Connection-it qaujimajjikkit, ammalu uvani makpiqti.',
        installedTag: 'install-simajuq',
        generatedTag: 'Pilirtaq',
        deleteBody: 'Piiruk una uumajuk piujuaannarlugu — install-liuqqujjunnaittuq.',
        deleteConfirm: 'Piiruk',
        renameTitle: 'Uumajumik atiqtaaq',
        renamePlaceholder: 'Atiqqit uumajumik',
        renameSave: 'Saavuk',
        noneAvailable: 'Massakkut uumajunik pigiaqtaujjumik piqanngittuq.',
        turnOnFailed: 'Uumajuk aqummaqtaqsimanngittuq.',
        turnOffFailed: 'Uumajuk nuqqaqtaqsimanngittuq.',
        title: 'ᐱᖃᓐᓇᕆᔭᖅ',
        noMatch: query => `ᐆᒪᔪᖁᑎᑕᖃᙱᓚᖅ "${query}" ᓇᓕᒧᑦᑐᒥᒃ.`,
        countCapped: (cap, total) => `${cap} ᑕᑯᒃᓴᐅᔪᑦ ${total} ᐃᓗᐊᓂᑦ — ᐊᓪᓚᒃᑭᑦ ᐃᑭᓪᓕᑎᑦᑎᓂᐊᕋᕕᑦ.`,
        count: n => `${n} ᐆᒪᔪᖁᑎ${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ᐃᓕᔭᐅᓯᒪᔪᖅ ᐲᕈᒃ`,
        delete: name => `${name} ᐲᔭᕈᒃ`,
        deleteTitle: name => `${name} ᐲᔭᕐᓗᒍ?`,
        rename: name => `${name} ᐊᑎᖓᓂᒃ ᐊᓯᔾᔩᒋᑦ`,
        exportPet: name => `${name} ᐊᓯᐊᓄᑦ ᐊᓂᑎᒍᒃ`,
        adoptFailed: slug => `${slug} ᐊᑐᓕᕈᓐᓇᓚᐅᙱᑦᑐᖅ`,
        uninstallFailed: slug => `${slug} ᐲᔭᕈᓐᓇᓚᐅᙱᑦᑐᖅ`,
        renameFailed: slug => `${slug} ᐊᑎᖓᓂᒃ ᐊᓯᔾᔩᒍᓐᓇᓚᐅᙱᑦᑐᖅ`,
        exportFailed: slug => `${slug} ᐊᓯᐊᓄᑦ ᐊᓂᑎᑦᑎᒍᓐᓇᓚᐅᙱᑦᑐᖅ`
      },
      embedsTitle: 'ᐃᓗᐊᓂ ᐃᓚᐅᑎᑕᐅᓯᒪᔪᑦ',
      embedsDesc:
        'ᐱᐅᓂᖅᓴᐅᔪᑦ ᓇᐃᓈᖅᓯᒪᔪᑦ ᐱᖓᔪᐊᓐᓂ ᐃᑭᐊᖅᑭᕕᓂᑦ (YouTube, X, …) ᐅᓯᖅᑕᐅᕗᑦ. ᐊᐱᕆ ᓇᐃᓈᖅᓯᒪᔪᒥᒃ ᓴᖅᑭᑎᑦᑎᕗᖅ ᑕᒪᕐᒥᒃ ᐃᓕᓐᓂᕆᓚᐅᖅᑕᑎᓐᓂ; ᐃᒪᖓᑦ ᐅᓯᖅᑎᑦᑎᕗᖅ; ᓄᖅᑲᖓᔪᖅ ᓴᐃᒻᒪᑦ ᐊᒡᒍᓂᒃ ᐱᐅᓯᖅᑎᑦᑎᕗᖅ.',
      embedsAsk: 'ᐊᐱᕆ',
      embedsAlways: 'ᐃᒪᖓᑦ',
      embedsOff: 'ᓄᖅᑲᖓᔪᖅ',
      product: 'ᐊᑐᖅᑕᐅᔪᖅ',
      productDesc: 'ᐃᓄᖕᒧᑦ ᐱᐅᓯᖅᑐᑦ ᓇᔪᖅᑕᐅᔪᑦ ᐊᐅᓚᔾᔭᐅᓂᖏᑦ ᓇᐃᓈᖅᓯᒪᔪᓂᒃ ᓇᓗᓇᐃᔭᐅᓗᑎᒃ.',
      technical: 'ᑎᑎᕋᐅᔭᖅᓯᒪᔪᖅ',
      technicalDesc: 'ᐃᓚᓕᐅᑎᓗᒋᑦ ᓇᔪᖅᑕᐅᔪᑦ ᐊᑐᖅᑕᐅᔪᑦ ᓱᓕᐊᖑᔪᑦ/ᐊᖏᕈᑎᑦ ᐊᒻᒪ ᐊᑖᓂ ᓇᓗᓇᐃᔭᐅᓂᖏᑦ.',
      themeTitle: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᖅ',
      themeDesc: 'ᑖᔅᑯᑕᖅ ᐊᔾᔨᓕᐅᖅᑕᐅᔪᑦ ᑭᓯᐊᓂ. ᓂᕈᐊᖅᑕᐅᔪᖅ ᐊᔾᔨᐅᓂᖅ ᖁᓛᒃᑯᑦ ᐊᑐᖅᑕᐅᕗᖅ.',
      installTitle: 'VS Code-ᒥᑦ ᐃᓕᔅᑎᓗᒍ',
      installDesc:
        'ᐃᓚᓕᐅᑎᓗᒍ Marketplace ᐃᓚᐅᑎᑕᐅᔪᖅ ID (ᐆᑦᑕᐅᖅ dracula-theme.theme-dracula) ᑖᔅᑯᑕᒧᑦ ᐊᔾᔨᓕᐅᖅᑕᐅᔪᒧᑦ ᐊᔾᔨᓕᐅᖅᑕᐅᔪᖅ ᐅᐊᒍᑦ.',
      installButton: 'ᐃᓕᔅᑎᓗᒍ',
      installing: 'ᐃᓕᔅᑎᓕᕐᓂᖅ…',
      installError: 'ᑖᓐᓇ ᐊᔾᔨᓕᐅᖅᑕᐅᔪᖅ ᐃᓕᔅᑎᓕᕆᐊᖃᙱᑦᑐᖅ.',
      removeTheme: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᖅ ᐲᔭᕐᓗᒍ',
      importedBadge: 'ᐅᓯᖅᑕᐅᓯᒪᔪᖅ',
      installPlaceholder: 'saqqitiji.nanniq',
      uiScaleDesc: (percent: number) =>
        `ᐊᓪᓚᒃᓯᒪᔪᑦ ᐊᐅᓚᑦᑎᔾᔪᑏᓪᓗ ᐊᖏᓂᖏᓐᓂᒃ ᐊᓯᔾᔩᕗᖅ ᐊᑐᕈᑎᓕᒫᒥ. ᑲᒫᓐᑦ/ᑲᓐᑐᕈᓪ ᐊᒻᒪ +, - ᐊᒻᒪ 0 ᐊᑐᕈᓐᓇᕐᒥᔪᑦ. ᒫᓐᓇ: ${percent}%.`,
      embedsReset: (count: number) => `ᐅᑎᖅᑎᒃᑭᑦ ${count} ᐊᔪᙱᑎᑕᐅᔪᑦ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} ᐊᑐᖅᑎᐅᑉ ᓇᓗᓇᐃᒃᑯᑖᓄᑦ ᑐᖅᑯᖅᑕᐅᔪᖅ — ᐊᑐᖅᑎᐅᑉ ᓇᓗᓇᐃᒃᑯᑖ ᐊᑐᓂ ᓇᒻᒥᓂᖅ ᑕᐅᑦᑐᖃᖅᐳᖅ.`,
      installed: name => `“${name}” ᐃᓕᔭᐅᔪᖅ.`,
      themeDescriptions: {
        cyberpunk: 'ᓂᐅᖑᑎ ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ — ᒧᐊᑐᕆᒃ ᑕާމިᓇᓪ',
        ember: 'ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ — ᕿᒥᕐᕈᑎᑦ',
        midnight: 'ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ',
        mono: 'ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ — ᒥᓂᒪᓪ',
        openamer: 'ᖃᐅᑕᒫᑦ ᖃᐅᑕᒫᑦ OpenAmer ᖃᐅᑕᒫᑦ',
        'openamer-2026': 'ᓴᐅᒻᒪᑎᑐᐃᓐᓇᐃᑦ ᐊᑲᐅᔪᑦ, ᖃᐅᒻᒪᙱᑦᑐᐃᑦ, ᐱᔭᐅᔪᑦ ᐋᖅᑭᒃᓯᐃᑦ — 2026 ᑐᑭᓯᐅᑎ',
        slate: 'ᖃᐅᒻᒪᙱᑦᑐᑦ ᐊᑲᐅᔪᑦ — ᐱᔪᑎᒃᓴᐃᑦ ᐋᖅᑭᒃᓯᐃᑦ',
        'openamer-2027': 'ᐊᓂᔮᐤ ᐸᕐᓂᖅ ᐊᕐᓂᖅᑕᐅᔭᕆᐊᖅᑎᑦ ᐊᕐᓂᖅᑕᐅᔭᕆᐊᖅᑎᑦ ᐊᕐᓂᖅᑕᐅᔭᕆᐊᖅᑎᑦ'
      },
      themeSearchPlaceholder: 'ᕿᒥᕐᕈᓗᑦ ᐋᖅᑭᒃᓯᐃᑦ ᑕᒪᐃᓐᓂᒃ ᐅᕝᕙᓘᓐᓃᑦ VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace ᐅᓂᒃᑲᐅᑎᑕᐅᔪᑦ'
    },
    about: {
      heading: 'OpenAmer Qarasaujaq',
      versionUnavailable: 'Aaqqiksuut atugiaqanngittuq.',
      updates: 'Aaqqiksuutit',
      checkNow: 'Maanna qaujigit',
      checking: 'Qaujigiaruq…',
      seeWhatsNew: 'Nutaat takugit',
      updateNow: 'Maanna aaqqiksuq',
      releaseNotes: 'Saqqitilluni allakkat',
      onLatest: 'Aaqqiksuut nutaaq atuqqait.',
      installing: 'Aaqqiksuut maanna ilaliqtaujuq.',
      cantUpdate: 'Una sanavaq aaqqiksuqtaqsimanngittuq appikkut.',
      cantReach: 'Aaqqiksuut server-a angusimanngittavut.',
      tapCheck: 'Aaqqiksuutinik qaujigilutit Maanna qaujigit tikkuaguk.',
      justNowSuffix: '· maanna',
      automaticUpdates: 'Namminiq aaqqiksuutit',
      automaticUpdatesDesc:
        'OpenAmer aaqqiksuutinik qaujigijarataruq namminiq kinguani, aaqqiksuut piqpat qaujigittarutit.',
      never: 'Qangatagaa',
      justNow: 'Maanna',
      version: value => `ᐋᖅᑭᒃᓯᒪᓂᖓ ${value}`,
      updateReady: count => `ᓄᑖᖑᕆᐊᕈᑦ ᐊᑐᐃᓐᓇᐅᔪᖅ (${count} ᐊᓯᔾᔨᕈᑦ${count === 1 ? '' : 's'} ᐃᓚᐅᔪᖅ).`,
      lastChecked: age => `ᑭᖑᓪᓕᕐᒥᒃ ᖃᐅᔨᓴᖅᑕᐅᔪᖅ ${age}`,
      branchCommit: (branch, commit) => `ᐊᕕᒃᓯᒪᓂᖅ ${branch} · ᐊᓯᔾᔨᖅᓯᒪᔪᖅ ${commit}`,
      minAgo: count => `${count} ᒥᓂᑦ ᓯᕗᕐᖓᒍᑦ`,
      hoursAgo: count => `ᐃᑲᕐᕋᑦ ${count} ᐊᓂᒍᖅᑐᑦ`,
      daysAgo: count => `ᐅᓪᓗᑦ ${count} ᐊᓂᒍᖅᑐᑦ`
    },
    config: {
      none: 'Nalliunniq',
      noneParen: '(Nalliunniq)',
      builtinOnly: 'Ilauqtut kisiani',
      notSet: 'Saimmataqanngitsoq',
      commaSeparated: 'Nakkutimik aviktut ukiuqtaujut',
      loading: 'OpenAmer qanuiliurutait uvillutik...',
      emptyTitle: 'Qanuiliurisanaqanngitsoq',
      emptyDesc: 'Una ilagiq qanuiliurutai ajjiliurtaqanngitut.',
      failedLoad: 'Qanuiliurutit uvillutik ajutsanngillat.',
      autosaveFailed: 'Nammineq saimmatittiniq ajutsanngittuq.',
      imported: 'Qanuiliurutit tikittitaujut.',
      invalidJson: 'Qanuiliurut JSON ajutsanngittuq.',
      keepAwakeTitle: 'Qarasaujaq inuunniqinnaqtit.',
      keepAwakeDesc:
        'Una qarasaujaq sinilliqinnaqtit akuni unnuukkullu ingerlaarutit ingerlaannialutik. Takujauti nalliriaqpuq.'
    },
    credentials: {
      pasteKey: 'Kiik ilikkit.',
      optional: 'Ajutaujjut.',
      enterValueFirst: 'Sivulliq ukiuqtaujamik allagit.',
      couldNotSave: 'Pijunnautimik saimmatittiniq ajutsanngittuq.',
      remove: 'Piiq.',
      getKey: 'Kiimik pijariuk.',
      saving: 'ᓴᐃᒻᒪᑎᓂᖅ',
      pasteLabelKey: label => `${label} ᒪᑐᐃᕈᑎᖓ ᓂᐱᑎᒃᑯᒃ`
    },
    envActions: {
      credentialActions: 'ᓇᓗᓇᐃᒃᑯᑎᓄᑦ ᐊᐅᓚᑦᑎᓂᑦ',
      manageInKeys: 'API Keys-ᒥ ᐊᐅᓚᑦᑎᓗᒍ',
      docs: 'ᑎᑎᕋᐅᓯᐅᑎᑦ',
      hideValue: 'ᐃᓗᓕᖅ ᓈᓚᐅᑦᑕᐃᓕᒪᓗᒍ',
      revealValue: 'ᐃᓗᓕᖅ ᓴᖅᑭᑎᓗᒍ',
      replace: 'ᐊᓯᔾᔨᓗᒍ',
      set: 'ᐃᓕᓯᓗᒍ',
      clear: 'ᓴᖅᑭᖅᑲᐃᓗᒍ',
      actionsFor: label => `${label}ᒧᑦ ᐱᓕᕆᔾᔪᑏᑦ`
    },
    gateway: {
      loading: 'ᐊᖅᑯᑎᑕ ᖃᓄᐃᓕᐅᕈᑏᑦ ᐅᕕᖅᑕᐅᓂᖅ...',
      unavailableTitle: 'ᐊᖅᑯᑎᑕ ᖃᓄᐃᓕᐅᕈᑏᑦ ᐊᑐᐃᓐᓇᙱᑦᑐᑦ',
      unavailableDesc: 'ᑖᐳᑎᓐ IPC ᐊᖅᑯᑎᖓ ᐊᖅᑯᑎᑕ ᖃᓄᐃᓕᐅᕈᑏᓐᓂᒃ ᓴᖅᑭᑎᙱᑦᑐᖅ.',
      title: 'ᐊᖅᑯᑎᒧᑦ ᑲᓱᖅᑕᐅᓂᖅ',
      envOverride: 'env ᐊᓯᔾᔨᒋᐊᕐᓂᖅ',
      intro:
        'OpenAmer Desktop ᓄᓇᓕᒻᒥ ᐊᖅᑯᑎᒥᒃ ᓄᑖᖑᓪᓗᓂ ᐱᒋᐊᖅᑎᑦᑎᒃᑲᓐᓂᖅ. ᐊᑕᐅᓯᖅᑕᐅᓂᖅᓴᒥᒃ ᐊᖅᑯᑎᒥᒃ ᐊᑐᕐᓗᒍ ᑕᒪᑐᒧᖓ ᐱᓕᕆᐊᖅ OpenAmer backend-ᒥᒃ ᐊᐅᓚᑦᑎᔪᓐᓇᖅᐸᑦ ᐊᓯᖏᓐᓂ ᖃᕆᑕᐅᔭᖅᑎᒥ ᐅᕝᕙᓘᓐᓃᑦ ᑕᒻᒪᕆᒃᑕᐅᓯᒪᔪᒥ ᐊᖅᑯᑎᒥ. ᐅᑖᓂ ᐱᓕᕆᐊᖅᑎᒦᒃ ᓂᕈᐊᕐᓗᒍ ᐃᓄᖓᓄᑦ ᐊᑕᐅᓯᖅᑕᐅᓂᖅᓴᒥᒃ ᐊᖅᑯᑎᒥᒃ.',
      appliesTo: 'ᐊᑐᖅᑕᐅᔪᖅ',
      allProfiles: 'ᐱᓕᕆᐊᖅᑎᒦᒃ ᑕᒪᐃᓐᓂ',
      defaultConnection: 'ᓄᑖᖑᓪᓗᓂ ᑲᓱᖅᑕᐅᓂᖅ ᐱᓕᕆᐊᖅᑎᒦᒃ ᑕᒪᐃᓐᓄᑦ ᐊᓯᔾᔨᒋᐊᖅᑕᐅᙱᑦᑐᓄᑦ.',
      envOverrideTitle: 'ᐊᕐᕌᒍᑕᒫᑦ ᐊᓯᔾᔨᔾᔪᑏᑦ ᑕᒪᑐᒧᖓ ᑖᐳᑎᓐ ᑲᑎᒪᔾᔪᑎᒧᑦ ᐊᐅᓚᑦᑎᔪᑦ.',
      envOverrideDesc:
        'ᓴᖅᑭᖅᑲᐃᓗᒋᑦ OPENAMER_DESKTOP_REMOTE_URL ᐊᒻᒪ OPENAMER_DESKTOP_REMOTE_TOKEN ᐅᑖᓂ ᓴᐃᒻᒪᑕᐅᓯᒪᔪᒥᒃ ᖃᓄᐃᓕᐅᕈᑎᒥᒃ ᐊᑐᕐᓂᐊᕐᓗᑎᑦ.',
      cloudNoAgents: {
        before: 'Una atuqqutimi ikajuqtiit nanisimayuit. Atiliuk',
        linkText: 'OpenAmer isurriikkut',
        after: '-mi, aaqqiksuq.'
      },
      cloudRefresh: 'Aaqqiksuq',
      cloudConnect: 'Ilagijaut',
      cloudConnecting: 'Ilagijautsimajuq…',
      cloudDiscoverFailed: 'OpenAmer Cloud ikajuqtiivit ilijjuaqsimayuit',
      cloudConnectFailed: 'Tamatuma ikajuqtimut ilagijautsimayuit',
      cloudSignInFailed: 'OpenAmer Cloud isurri ajurruniqtuq',
      cloudSignedOutTitle: 'OpenAmer Cloud-mi anisimajuq',
      cloudSignedOutMessage: 'OpenAmer Cloud session piiaqsimajuq.',
      cloudConnectedTitle: 'Ilagijautsimajuq',
      cloudConnectedPill: 'Ilagijautsimajuq',
      cloudAgentProvisioning: 'Atiliqsimajuq…',
      remoteUrlTitle: 'Ungasittuq URL',
      remoteUrlDesc:
        'Tunngavik URL ungasittumut qaujisaut kingulliup. Aqqutit siuniriit atuqpalliaqsimajut, assigilinginnut /openamer.',
      probing: 'Qaujisarniq una gateway qanurli ilagijautijauqsimajuq…',
      probeError: 'Una gateway-mut tikisimayuit maanna. URL qaujisuk — auth maligaq takunnaqsimajuq piulaqtillugu.',
      signedIn: 'Isurrisimajuq',
      signIn: 'Isurri',
      enterUrlFirst: 'ᓯᕗᓪᓕᖅᐸᐅᓗᒍ ᐅᖓᓯᑦᑐᒥᒃ URL ᑎᑎᕋᕐᓗᒍ.',
      restartingTitle: 'ᒐᑦᐃᐧᐊᐃ ᐃᓚᐅᑎ ᐱᒋᐊᖅᑎᑦᑎᕐᓂᖅ',
      savedTitle: 'ᒐᑦᐃᐧᐊᐃ ᐋᖅᑭᒃᓯᒪᔪᑦ ᐊᒐᖅᑕᐅᓯᒪᔪᑦ',
      restartingMessage: 'OpenAmer Desktop ᐊᑐᖅᑕᐅᓯᒪᔪᑦ ᐋᖅᑭᒃᓯᒪᔪᑦ ᐊᑐᖅᖢᒋᑦ ᐃᓚᐅᒃᑲᓐᓂᐊᖅᑐᖅ — ᓴᐃᓪ ᒪᑐᐃᖓᓂᐊᖅᑐᖅ.',
      savedMessage: 'ᐊᒐᖅᑕᐅᓯᒪᔪᖅ ᑭᖑᓂᐊᒍᑦ ᐱᒋᐊᖅᑎᑦᑎᓂᐊᖅᑐᒥᒃ.',
      reachableTitle: 'ᐅᖓᓯᑦᑐᒥᒃ ᒐᑦᐃᐧᐊᐃ ᐃᓯᕆᔪᓐᓇᖅᑐᖅ',
      signedOutTitle: 'ᐊᓂᒍᖅᑎᑕᐅᓯᒪᔪᖅ',
      signedOutMessage: 'ᐅᖓᓯᑦᑐᒥᒃ ᒐᑦᐃᐧᐊᐃ ᐃᓯᕆᐊᖅ ᓴᓗᒪᔪᖅ.',
      failedLoad: 'ᒐᑦᐃᐧᐊᐃ ᐋᖅᑭᒃᓯᒪᔪᑦ ᐅᓯᔭᐅᔪᓐᓇᙱᑦᑐᑦ',
      signInFailed: 'ᐃᓯᕆᓂᖅ ᐊᒃᑐᐃᔪᖅ',
      signOutFailed: 'ᐊᓂᒍᖅᑎᓂᖅ ᐊᒃᑐᐃᔪᖅ',
      testFailed: 'ᐅᖓᓯᑦᑐᒥᒃ ᒐᑦᐃᐧᐊᐃ ᖃᐅᔨᓴᕐᓂᖅ ᐊᒃᑐᐃᔪᖅ',
      applyFailed: 'ᒐᑦᐃᐧᐊᐃ ᐋᖅᑭᒃᓯᒪᔪᑦ ᐊᑐᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᑦ',
      saveFailed: 'ᒐᑦᐃᐧᐊᐃ ᐋᖅᑭᒃᓯᒪᔪᑦ ᐊᒐᖅᑕᐅᔪᓐᓇᙱᑦᑐᑦ',
      sshTitle: 'SSH ᐊᑐᖅᖢᒍ ᐃᓚᐅᖅᑎᑦᑎ',
      sshDesc:
        'OpenAmer ᐅᖓᓯᑦᑐᒥ SSH-ᒃᑯᑦ ᐱᒋᐊᖅᑎᑕᐅᕗᖅ ᐊᒻᒪᓗ ᑕᒪᐅᓇ ᐊᑐᖅᑕᐅᔪᒧᑦ tunnel-ᖅᑕᐅᕗᖅ — ᓇᓕᒧᒌᑦᑎᐊᕆᐊᖃᙱᑦᑐᑎᑦ. Host-ᒧᑦ key-ᒥ SSH ᐃᓯᕆᔪᓐᓇᕐᓂᖅ ᐊᑐᖅᑕᐅᔭᕆᐊᖃᖅᑐᖅ.',
      sshTrustHint: 'ᓯᕗᓪᓕᖅᐸᐅᔪᖅ host key ᓴᖅᑭᑎᑕᐅᔪᖅ ᐊᑎᖅᐸᐅᕗᖅ ᐊᒻᒪᓗ pinned-ᖅᑕᐅᕗᖅ; ᑭᖑᓂᐊᒍᑦ ᐋᖅᑭᒃᑕᐅᔪᑦ fail closed-ᖅᑕᐅᕗᑦ.',
      sshHostTitle: 'ᕼᐅᔅᑦ',
      sshHostDesc: 'user@host, ᐅᕝᕙᓘᓐᓃᑦ Host alias ~/.ssh/config-ᒥᑦ.',
      sshHostPick: 'ᕼᐅᔅᑦ ᓂᕈᐊᕐᓗᒍ…',
      sshErrNotInstalled:
        'OpenAmer ilaliuqtaunngilaq remote host-mi. Tamani ilaliuktarit (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) imaluunniit OpenAmer-imut aquti nalunaarutiguk.',
      sshErrPlatform:
        'Remote platform atuqqaunngitsoq. OpenAmer Desktop SSH mode-kkut Linux, macOS, Windows remote host-it atuqtausinnaavut.',
      sshErrTimeout: 'SSH attavik piffissannguqqauq. Host tikiunnaqanngitsoq imaluunniit sinilaaq.',
      sshErrUpdateRequired: 'OpenAmer nutaraliatuk remote host-mi suli Desktop SSH-kkut attavit.',
      sshErrUnknown: 'SSH attavik ajutauq.',
      modeTitle: 'ᐊᑎᖅᑎᓂᕐᒧᑦ ᐃᓕᖅᑯᓯᖅ',
      localTitle: 'ᓄᓇᓕᒃᑯᑦ ᐃᒃᑮᕈᑎ',
      localDesc: 'localhost-mi ᓇᒻᒥᓂᖅ OpenAmer ᑕᕐᕋᖓ ᐱᒋᐊᖅᑎᑦ. ᐅᓇ ᓇᓪᓕᐊᒍᑦ ᐊᒻᒪ ᐃᑭᐊᖅᑭᕕᒃᑯᑦ ᐊᐅᓚᔪᓐᓇᖅᐳᖅ.',
      inheritTitle: 'ᓇᓪᓕᐊᒍᑦ ᐃᒃᑮᕈᑎ ᐊᑐᕐᓗᒍ',
      inheritDesc: 'ᐅᓇ ᐱᓕᕆᐊᖅᑎᐅᑉ ᓄᖅᑲᖅᑎᑦᓯᓂᖓᓂᒃ ᓴᖅᑭᕆᐊᕐᓗᒍ ᐊᒻᒪ ᓇᓪᓕᐊᒍᑦ ᐊᑎᖅᑎᓂᖅ ᐊᑐᕐᓗᒍ.',
      remoteTitle: 'ᐅᖓᓯᒃᑯᑦ ᐃᒃᑮᕈᑎ',
      remoteDesc: 'ᐅᓇ ᖃᕆᓴᐅᔭᒃᑯᑦ ᐃᓯᕈᑎ ᐅᖓᓯᒃᑯᑦ OpenAmer ᑕᕐᕋᖓᓄᑦ ᐊᑎᖅᑎᑦ.',
      remoteAuthHint: 'ᐊᐅᓚᑕᐅᔪᑦ ᐃᒃᑮᕈᑏᑦ OAuth ᐅᕝᕙᓘᓐᓃᑦ ᐊᑎᖅ ᐊᒻᒪ ᓇᓗᓇᐃᒃᑯᑕ ᐊᑐᖅᐳᑦ; ᓇᒻᒥᓂᖅ ᐊᐅᓚᑦᑎᔪᑦ ᑲᑎᒪᔾᔪᑎ ᓇᓗᓇᐃᒃᑯᑕ ᐊᑐᔪᓐᓇᖅᐳᑦ.',
      cloudTitle: 'OpenAmer ᓄᕗᔭ',
      cloudDesc: 'OpenAmer ᓄᕗᔭᒧᑦ ᐊᑕᐊᓯᐊᖅ ᐃᓯᕆᓗᑎᑦ ᐊᒻᒪ ᐊᑎᖃᕐᕕᓕᕆᑦᑎᓐᓂᑦ ᐊᐅᓚᑦᑎᔪᓂᒃ ᓂᕈᐊᕆᑦ — URL ᐃᓕᔭᐅᔾᔪᑎᒋᔭᖃᙱᑦᑐᖅ.',
      cloudSignInTitle: 'OpenAmer ᓄᕗᔭ',
      cloudSignIn: 'OpenAmer ᓄᕗᔭᒧᑦ ᐃᓯᕆᑦ',
      cloudSignedIn: 'OpenAmer ᓄᕗᔭᒧᑦ ᐃᓯᕆᓯᒪᔪᖅ',
      cloudNeedsSignIn: 'OpenAmer ᓄᕗᔭᒧᑦ ᐃᓯᕆᑦ ᐊᑎᖃᕐᕕᓕᕆᑦᑎᓐᓂᑦ ᐊᐅᓚᑦᑎᔪᓂᒃ ᓇᓂᓯᓂᐊᕐᓗᑎᑦ.',
      cloudSignedInDesc: 'ᐃᓯᕆᓯᒪᔪᖅ. ᐊᑖᓂ ᐊᐅᓚᑦᑎᔪᒥᒃ ᓂᕈᐊᕆᑦ; ᑲᑎᒪᔾᔪᑎ ᓄᑖᙳᖅᑎᑕᐅᓕᖅᐳᖅ.',
      cloudAgentsTitle: 'ᐊᐅᓚᑦᑎᔪᑎᑦ',
      cloudOrgPickerTitle: 'ᑲᑎᒪᔩᒥᒃ ᓂᕈᐊᕆᑦ',
      cloudOrgSelect: 'ᓂᕈᐊᕆᑦ',
      cloudOrgChange: 'ᑲᑎᒪᔩᑦ ᓄᑖᙳᖅᑎᑦ',
      cloudLoadingAgents: 'ᐊᐅᓚᑦᑎᔪᑎᑦ ᐅᑕᖅᑭᔪᑦ…',
      sshHostPickTitle: 'ᕼᐅᔅᑦ',
      sshHostPickDesc: '~/.ssh/config-miit Host alias, imaluunniit Nammineq allaguk.',
      sshHostCustom: 'Nammineq (nammineq allaguk)…',
      sshUserTitle: 'Atuisoq',
      sshUserDesc: 'Imaq = ~/.ssh/config imaluunniit atuisuqit massakkut.',
      sshUserPlaceholder: '~/.ssh/config-miit',
      sshPortTitle: 'ᐳᕐᑦ',
      sshPortDesc: 'Imaq = 22 imaluunniit ~/.ssh/config port.',
      sshKeyDesc: 'Private key aqqut. Imaq = ssh-agent imaluunniit ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer aqqut (kisimi)',
      sshOpenAmerPathDesc: 'Remote openamer binary-mut aqqut tamarmik. Imaq = nammineq paasijuk.',
      sshOpenAmerPathPlaceholder: 'Nammineq paasijuk',
      sshTestConnection: 'SSH-mik misilaguk',
      sshConnect: 'Ilaliut',
      sshButtonsHint: 'Toqqorsiguk kingusimmi matummuutilluni atuutilissaaq. Ilaliut massakkut ilaliutikkaqtuq.',
      sshIncompleteHost: 'SSH host allaguk ilaliutinnginnut.',
      sshErrUnreachable: 'SSH-kkut taanna host-mut isaaqataq nangminngittuq. Host, port, network-mik takugit.',
      sshErrAuth:
        'SSH-mik suraqtaq nangminngittuq. Key-it ssh-agent-mut ilariguk (ssh-add) imaluunniit IdentityFile ~/.ssh/config-mi allaguk — OpenAmer ssh-mik aaqqiktuq, atuisumik apiritsiinginnagu.',
      sshErrHostKey:
        'Host key ALLANNGORTUQ kingulliqpaami ilaliutinninginnit. Taanna naammagittaaq takuguk, kingusimmi ssh-keygen -R <host> aaqqiguk, imaluunniit ilaliutikkaq.',
      signOut: 'ᐊᓂᒍᐃᑦᑎᓂᖅ',
      authTitle: 'ᓇᓗᓇᐃᔭᐅᓂᖅ',
      authSignedInPassword: 'ᐅᓇ gateway ᐊᑎᖅ ᐊᒻᒪ ᓇᓗᓇᐃᒃᑯᑦ ᐊᑐᖅᑕᐅᔪᖅ. ᐃᓚᓕᐅᑎᔪᖅ; session ᐋᑕᒪᑎᒃᑯᑦ ᐱᐅᓯᐊᖅᑎᑦᑎᔪᖅ.',
      authSignedInOauth: 'ᐅᓇ gateway OAuth ᐊᑐᖅᑕᐅᔪᖅ. ᐃᓚᓕᐅᑎᔪᖅ; session ᐋᑕᒪᑎᒃᑯᑦ ᐱᐅᓯᐊᖅᑎᑦᑎᔪᖅ.',
      authNeedsPassword: 'ᐅᓇ gateway ᐊᑎᖅ ᐊᒻᒪ ᓇᓗᓇᐃᒃᑯᑦ ᐊᑐᖅᑕᐅᔪᖅ. ᐅᓇ desktop app ᐃᑲᔪᖅᑎᑦᑎᓂᖅ ᐃᓚᓕᐅᑎᓂᖅ.',
      tokenTitle: 'session ᓇᓗᓇᐃᒃᑯᑦ',
      tokenDesc:
        'dashboard session ᓇᓗᓇᐃᒃᑯᑦ REST ᐊᒻᒪ WebSocket ᐊᑐᖅᑕᐅᓂᖅ. ᐃᓕᔭᐅᓯᒪᔪᖅ ᓇᓗᓇᐃᒃᑯᑦ ᓱᓕᐊᖅᑎᓐᓂᐊᕐᓂᖅ ᐃᓱᒪᒃᑯᑦ ᓇᑭᑦᑕᐃᓕᒪᓐᓇᖅ.',
      savedToken: 'ᐃᓕᔭᐅᓯᒪᔪᖅ',
      pasteSessionToken: 'session ᓇᓗᓇᐃᒃᑯᑦ ᐃᓕᓴᐅᑎᓂᖅ',
      testRemote: 'remote ᐅᔾᔨᕈᓱᓂᖅ',
      saveForRestart: 'ᐃᓕᔭᐅᓂᖅ ᑐᕌᒐᓕᖅᐸᑦ ᐱᒋᐊᖅᑎᑦᑎᓂᖅ',
      saveAndReconnect: 'ᐃᓕᔭᐅᓂᖅ ᐊᒻᒪ ᐃᓚᓕᐅᑎᓂᖅ',
      diagnostics: 'ᓇᓗᓇᐃᔭᖅᑎᓂᖅ',
      diagnosticsDesc: 'desktop.log ᓇᓗᓇᐃᑦᑎᓂᖅ file manager-ᒥ — gateway ᐱᒋᐊᖅᑎᑦᑎᙱᑦᑐᖅ ᐊᑑᑎᔪᖅ.',
      openLogs: 'log ᐃᔭᐅᕐᓂᖅ',
      incompleteTitle: 'remote gateway ᐱᑕᖃᙱᑦᑐᖅ',
      incompleteSignIn: 'remote URL ᐃᓕᓴᐅᑎᓂᖅ ᐊᒻᒪ ᐃᓚᓕᐅᑎᓂᖅ remote-ᒧᑦ ᓅᒍᓐᓇᖅᑎᓪᓗᒍ.',
      incompleteToken: 'remote URL ᐃᓕᓴᐅᑎᓂᖅ ᐊᒻᒪ session ᓇᓗᓇᐃᒃᑯᑦ remote-ᒧᑦ ᓅᒍᓐᓇᖅᑎᓪᓗᒍ.',
      incompleteSignInTest: 'remote URL ᐃᓕᓴᐅᑎᓂᖅ ᐊᒻᒪ ᐃᓚᓕᐅᑎᓂᖅ ᐅᔾᔨᕈᓱᓐᓂᐊᖅᑎᓪᓗᒍ.',
      incompleteTokenTest: 'remote URL ᐃᓕᓴᐅᑎᓂᖅ ᐊᒻᒪ session ᓇᓗᓇᐃᒃᑯᑦ ᐅᔾᔨᕈᓱᓐᓂᐊᖅᑎᓪᓗᒍ.',
      sshKeyTitle: 'ᐃᓕᖅᑯᓯᒃᑯᑦ ᑎᑎᕋᐅᓯᖅ',
      profileConnection: profile =>
        `ᐊᑕᔾᔪᑎ ᐊᑐᖅᑕᐅᔪᖅ “${profile}” ᐊᑐᖅᑎᐅᑉ ᐃᓕᑕᕐᓇᐅᑎᖓ ᐊᑐᖅᑕᐅᑎᓪᓗᒍ ᑭᓯᐊᓂ. ᓂᕈᐊᕈᒃ ᐊᑐᖅᐸᒃᑕᐅᔪᖅ ᐃᓯᕐᕕᒃ ᐊᑐᕐᓗᒍ ᑕᐅᖅᓯᒪᓂᖓ ᐲᕐᓂᐊᕐᓗᒍ.`,
      cloudOrgRole: role => `ᐱᓕᕆᐊᖓ: ${role}`,
      cloudConnectedTo: name => `${name}ᒧᑦ ᐊᑕᔪᖅ.`,
      cloudStatusLabel: status => `ᖃᓄᐃᓐᓂᖓ: ${status}`,
      signInWith: provider => `${provider} ᐊᑐᕐᓗᒍ ᐃᓯᕆᑦ`,
      authNeedsOauth: provider => `ᐅᓇ ᐃᓯᕐᕕᒃ OAuth ᐊᑐᖅᑐᖅ. ${provider} ᐊᑐᕐᓗᒍ ᐃᓯᕆᑦ ᐅᓇ ᖃᕆᑕᐅᔭᒧᑦ ᐱᓕᕆᔾᔪᑎ ᐊᑐᕈᓐᓇᖅᑎᓐᓂᐊᕐᓗᒍ.`,
      existingToken: value => `ᐱᑕᖃᕇᖅᑐᖅ ᓇᓗᓇᐃᒃᑯᑕᖅ ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}ᒧᑦ ᐊᑕᔪᖅ`,
      sshReachable: (host, platform) => `ᐊᑦᑐᐊᕐᕕᒋᔭᒃᓴᖅ: ${host} (${platform}) — OpenAmer ᓇᓂᔭᐅᔪᖅ`
    },
    keys: {
      loading: 'API keys amma credentials uuktuqtavut...',
      failedLoad: 'API keys uuktuqtaunngillat',
      empty: 'Taapkuatigut ilangini nalunaarutigineqanngilaq.'
    },
    mcp: {
      loading: 'MCP server-it uuktuqtavut...',
      failedLoad: 'MCP config uuktuqtaunngilaq',
      nameRequiredTitle: 'Atiq piqasi',
      nameRequiredMessage: 'MCP server-mut uumut config key aturit.',
      objectRequired: 'Server config JSON object-uqaqaataaq',
      invalidJson: 'MCP JSON ajutauq',
      saveFailed: 'Allanngu ajutauq',
      removeFailed: 'Piirniq ajutauq',
      gatewayUnavailableTitle: 'Gateway atuqqaunngitsoq',
      gatewayUnavailableMessage: 'Gateway-mik attavitkik suli MCP uuktuqtaaqtuk.',
      reloadedTitle: 'MCP tools uuktuqtaut',
      reloadedMessage: 'Nutaat tool schema-it nutaamut turns-mut atuqtausuvut.',
      reloadFailed: 'MCP ᐅᑎᒃᑲᓐᓂᕐᓂᖅ ᐊᑐᐊᒐᐃᓐᓇᖅᑐᖅ',
      savedTitle: 'MCP ᓴᕕᕐᕕᒃ ᐊᓯᖏᑦᑕᐅᓯᒪᔪᖅ',
      newServer: 'ᓴᕕᕐᕕᒃ ᓄᑖᖅ',
      reload: 'MCP ᐅᑎᒃᑲᓐᓂᕐᓂᖅ',
      reloading: 'ᐅᑎᒃᑲᓐᓂᕐᓂᖅ...',
      emptyTitle: 'MCP ᓴᕕᕐᕕᖃᙱᑦᑐᖅ',
      emptyDesc: 'stdio ᐅᕝᕙᓘᓐᓃᑦ HTTP ᓴᕕᕐᕕᒃ ᐃᓚᓕᐅᑎᑦᑎ MCP ᐊᑐᖅᑕᐅᔪᑦ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒧᑦ.',
      disabled: 'ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
      editServer: 'ᓴᕕᕐᕕᒃ ᐋᖅᑭᒃᑕᐅᑎᑦᑎ',
      name: 'ᐊᑎᖅ',
      serverJson: 'ᓴᕕᕐᕕᒃ JSON',
      remove: 'ᖁᔭᐅᑎᑦᑎ',
      saveServer: 'ᓴᕕᕐᕕᒃ ᐊᓯᖏᑦᑕᐅᑎᑦᑎ',
      test: 'ᐊᒃᑐᖅᑕᐅᓂᖅ ᖃᐅᔨᓴᕐᓂᖅ',
      testing: 'ᖃᐅᔨᓴᕐᓂᖅ...',
      testFailed: 'ᐊᒃᑐᖅᑕᐅᓂᖅ ᐊᑐᐊᒐᐃᓐᓇᖅᑐᖅ',
      tabServers: 'ᓴᕕᕐᕕᑦ',
      tabCatalog: 'ᓇᓗᓇᐃᔭᐃᑦ',
      catalogLoading: 'MCP ᓇᓗᓇᐃᔭᐃᑦ ᐅᓂᑉᑎᑦᑎᓂᖅ...',
      catalogLoadFailed: 'MCP ᓇᓗᓇᐃᔭᐃᑦ ᐅᓂᑉᑎᑦᑎᓂᖅ ᐊᑐᐊᒐᐃᓐᓇᖅᑐᖅ',
      catalogEmpty: 'Kataluup iluani atuutissat piqanngilaq.',
      catalogInstalled: 'Iliunniqsimaqtuq',
      catalogEnabled: 'Aturunnarsimajuq',
      catalogNeedsInstall: 'Sanajumariaqaqtuq',
      catalogInstall: 'Iliunniq',
      catalogInstalling: 'Iliunniqsinniq...',
      catalogEnvRequired: 'Iliunniqsinnaliqtinnagu pisariaqartit ilalit.',
      statusConnecting: 'Kattisissinniq…',
      statusNeedsAuth: 'Uppirniqartariaqaqtuq',
      statusError: 'Pitaq',
      statusOff: 'Nunguttuq',
      allServers: 'Tamarmik serverit',
      authenticatedTitle: 'Uppirniqarsimajuq',
      waitingForBrowser: 'Browser-mik utaqqisinniq…',
      authenticate: 'Uppirniq',
      unsavedConnect: 'Naammagunngilaq — mcp.json naammagittaakkit kattisissinnaanirmut.',
      noOutput: 'Nalunaikkut piqanngilaq.',
      savedMessage: name => `${name} ᐊᑐᓕᕐᓂᐊᖅᑐᖅ MCP ᐱᒋᐊᖅᑎᑕᐅᒃᑲᓐᓂᖅᐸᑦ.`,
      testOk: count => `ᐊᑦᑐᐊᔪᖅ — ${count} ᓴᓇᕐᕈᑎ${count === 1 ? '' : 's'} ᐊᑐᒐᒃᓴᖅ`,
      enableServer: name => `${name} ᐊᑐᓕᖅᑎᒃᑯᒃ`,
      disableServer: name => `${name} ᐊᑐᕈᓐᓃᖅᑎᒃᑯᒃ`,
      serverEnabled: name => `${name} ᐊᑐᓕᖅᑎᑕᐅᔪᖅ — ᐊᑐᓕᕐᓂᐊᖅᑐᖅ ᓄᑖᓂ ᐊᑐᕐᓂᕐᓂ.`,
      serverDisabled: name => `${name} ᐊᑐᕈᓐᓃᖅᑎᑕᐅᔪᖅ — ᐊᑐᓕᕐᓂᐊᖅᑐᖅ ᓄᑖᓂ ᐊᑐᕐᓂᕐᓂ.`,
      toggleFailed: name => `${name} ᐊᓯᔾᔨᖅᑕᐅᔪᓐᓇᙱᑦᑐᖅ`,
      catalogInstallStarted: name => `${name} ᐃᓕᔭᐅᔪᖅ... ᐱᔭᕇᖅᐸᑦ ᐊᑐᓕᕐᓂᐊᖅᑐᖅ ᓄᑖᓂ ᐊᑐᕐᓂᕐᓂ.`,
      catalogInstallFailed: name => `${name} ᐃᓕᔭᐅᔪᓐᓇᙱᑦᑐᖅ`,
      catalogEnvPrompt: name => `${name} ᐃᓕᓴᕐᓇᐅᑎᓂᒃ ᐱᔭᕆᐊᓕᒃ`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ᐊᑐᓕᖅᑎᑕᐅᔪᖅ`,
      authenticatedMessage: (server, count) => `${server}: ${count} ᓴᓇᕐᕈᑏᑦ`,
      enableTool: tool => `ᐊᑐᓕᕐᑎᒍᒃ ${tool}`,
      disableTool: tool => `ᐊᑐᕈᓐᓃᕐᑎᒍᒃ ${tool}`
    },
    model: {
      loading: 'Modelip nalunaikkutaanik ikkussinniq...',
      appliesDesc:
        'Nutaakkut katimajinut atuutuq. Composer-mi modelimik niriisijaamik aturuk chat atuutumik allanngortissinnaanirmut.',
      provider: 'Tunijisoq',
      model: 'ᒧᑕᓕ',
      applying: 'ᐱᒋᐊᖅᑎᑦᑎᔪᖅ...',
      defaultsLabel: 'ᓂᕆᔭᐅᒪᔪᑦ',
      reasoning: 'ᐃᓱᒪᓂᖅ',
      reasoningOff: 'ᓄᖅᑲᐅᓯᒪᔪᖅ',
      defaultsFailed: 'ᒧᑕᓕ ᓂᕆᔭᐅᒪᔪᑦ ᓴᐃᒻᒪᖃᑦᑕᖅᑎᓐᓇᙱᑦᑐᑦ',
      auxiliaryTitle: 'ᐃᑲᔪᖅᑏᑦ ᒧᑕᓕᑦ',
      resetAllToMain: 'ᑕᒪᒃᑯᐊ ᐊᐱᖅᑯᑎᒧᑦ ᐅᑎᖅᑎᑦ',
      auxiliaryDesc: 'ᐃᑲᔪᖅᑎ ᐱᔭᐅᔪᑦ ᐊᐱᖅᑯᑎ ᒧᑕᓕᒃᑯᑦ ᓂᕆᔭᐅᒪᔪᑦ. ᓇᓕᒃᑯᒃ ᐱᔭᐅᔪᒧᑦ ᐊᔾᔨᐊᖅ ᒧᑕᓕᒥᒃ ᐊᑐᖅᑕᐅᓗᓂ.',
      setToMain: 'ᐊᐱᖅᑯᑎᒧᑦ ᐊᑐᖅᑎᑦ',
      change: 'ᐊᔾᔨᐊᖅᑎᑦ',
      autoUseMain: 'ᐃᒪᐃᑦᑐᒃᑯᑦ · ᐊᐱᖅᑯᑎ ᒧᑕᓕ ᐊᑐᖅᑕᐅᓗᓂ',
      providerDefault: '(ᑐᑦᑕᕐᕕᐅᑉ ᓂᕆᔭᐅᒪᔪᖅ)',
      fallbackAdd: 'ᐃᓚᓗᒍ ᐅᑎᖅᑎᑦᑎᔾᔪᑎ',
      fallbackEmpty: 'ᐅᑎᖅᑎᑦᑎᔾᔪᑎ ᒧᑕᓕᑦ ᐱᑕᖃᙱᑦᑐᑦ — ᓂᕆᔭᐅᒪᔪᖅ ᒧᑕᓕ ᐊᑐᖅᑕᐅᔪᖅ, ᐊᒃᑐᐃᔪᖃᙱᑉᐸᑦ.',
      notInCatalog: 'ᑕᒪᐅᓐᓇ ᑐᑦᑕᕐᕕᐅᑉ ᒧᑕᓕ ᑎᑎᕋᖅᓯᒪᔪᓂ ᐃᓚᐅᙱᑦᑐᖅ — ᐊᖏᖅᑕᐅᔪᑦ ᐅᑎᖅᑎᑦᑎᔾᔪᑎᒧᑦ ᐅᑎᕈᓐᓇᖅᑐᑦ.',
      tasks: {
        vision: {
          label: 'ᑕᑯᓐᓂᖅ',
          hint: 'ᐊᔾᔨᓕᐅᖅᑕᐅᓯᒪᔪᖅ ᕿᒥᕐᕈᓂᖅ'
        },
        web_extract: {
          label: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᓄᖅᑲᖅᑕᐅᔪᖅ',
          hint: 'ᒪᒃᐱᒐᖅ ᓇᐃᓈᖅᑕᐅᓂᖅ'
        },
        compression: {
          label: 'ᐊᑦᑎᕆᓂᖅ',
          hint: 'ᖃᓄᐃᓕᖓᔪᑦ ᐱᓪᓗᒍᑎ'
        },
        skills_hub: {
          label: 'ᐱᔪᓐᓇᐅᑎᑦ ᑭᒃᑯᑐᐃᓐᓇᕐᕕᒃ',
          hint: 'ᐱᔪᓐᓇᐅᑎ ᕿᓂᕐᓂᖅ'
        },
        approval: {
          label: 'ᐊᖏᖅᑕᐅᓂᖅ',
          hint: 'ᓇᓗᓇᐃᔭᐅᑎ ᐊᖏᖅᑕᐅᑎᑦᑎᓂᖅ'
        },
        mcp: {
          hint: 'MCP ᓴᓇᐅᑎᑦ ᐊᖏᕐᕋᐅᑎᖏᑦ',
          label: 'MCP'
        },
        title_generation: {
          label: 'ᑕᐃᒎᓯᒃᑯᑦ ᓴᓇᓂᖅ',
          hint: 'ᑲᑎᒪᓂᐅᑉ ᑕᐃᒎᓯᖏᑦ'
        },
        curator: {
          label: 'ᐊᐅᓚᑦᑎᔨ',
          hint: 'ᐱᔪᓐᓇᐅᑎ ᐊᑐᖅᑕᐅᓂᖅ ᕿᒥᕐᕈᓂᖅ'
        }
      },
      moaDesc: 'ᐋᖅᑭᒃᓯᓗᑦ ᐊᔾᔨᒋᔪᑦ ᑕᑯᒃᓴᐅᔪᑦ Mixture of Agents ᐊᓂᒃᓵᓂ. ᐊᑐᐃᓐᓇᖅᑐᖅ ᐊᑐᖅᑕᐅᔪᖅ - ᑕᒪᐃᓐᓂᒃ ᐱᐊᖅᑐᖅ ᐊᒻᒪ ᐊᑭᑑᔪᖅ ᑕᒪᐃᓐᓂᒃ.',
      staleAux: (count, names, provider) =>
        `${count} ᐱᓇᓱᐊᕈᑎ ᐊᑐᐃᓐᓇᙱᑦᑐᖅ${count === 1 ? '' : 's'} (${names}) ᐊᑐᖅᑕᐅᔪᖅ ${provider} ᒧᑦ, ᐊᒻᒪ ᐊᑐᖅᑕᐅᙱᑦᑐᖅ ᐱᒋᐊᕈᑎᒃᓴᒧᑦ.`,
      otherProviders: 'ᐊᑐᖅᑕᐅᔪᑦ ᐊᓯᖏᑦ',
      setDefault: 'ᐋᖅᑭᒃᓯᓗᑦ ᐱᒋᐊᕈᑎᒃᓴ',
      addPreset: 'ᐱᓯᑎᑦᑐᖅ ᐋᖅᑭᒃᓯᐃᑦ',
      addReference: 'ᐱᒋᐊᕈᑎᒃᓴ ᐋᖅᑭᒃᓯᐃᑦ',
      aggregator: 'ᐊᑐᐃᓐᓇᖅᑐᖅ'
    },
    sessions: {
      autoArchiveFailed: 'Auto-archive ᓄᑖᙳᖅᑎᑦᑎᔪᓐᓇᖅᓯᒪᙱᑦᑐᖅ',
      defaultDirTitle: 'ᓇᓕᒧᐊᖅᑎᑦᑎᔾᔪᑎ ᐱᓕᕆᐊᖅ ᐊᐅᓚᑦᑎᔾᔪᑎ',
      defaultDirDesc: 'ᓄᑖᑦ ᑭᐅᔪᑦ ᐱᒋᐊᖅᑎᑕᐅᔪᑦ ᑕᒪᐅᓇ ᐊᐅᓚᑦᑎᔾᔪᑎᒥ ᐊᓯᖓ ᓂᕈᐊᖅᑕᐅᙱᑦᑐᖅ. ᐃᓚᒋᔭᐅᙱᓐᓂᐊᖅ ᐊᖏᕐᕋᐃᑦ ᐊᐅᓚᑦᑎᔾᔪᑎᖓᓂ ᐊᑐᖅᑕᐅᖁᓪᓗᒍ.',
      change: 'ᐊᓯᙳᖅᑎᑦᑎᓂᖅ',
      choose: 'ᓂᕈᐊᕐᓂᖅ',
      clear: 'ᐊᔪᕐᓈᖅᑎᑦᑎᓂᖅ',
      notSet: 'ᐃᓕᔭᐅᙱᑦᑐᖅ',
      failedLoad: 'ᐃᓕᔭᐅᔪᑦ ᑭᐅᔪᑦ ᓇᓂᔭᐅᔪᓐᓇᖅᓯᒪᙱᑦᑐᑦ',
      unarchiveFailed: 'ᐃᓕᔭᐅᔪᖅ ᓴᖅᑭᑕᐅᔪᓐᓇᖅᓯᒪᙱᑦᑐᖅ',
      deleteFailed: 'ᐳᐃᒍᑎᑦᑎᔪᓐᓇᖅᓯᒪᙱᑦᑐᖅ',
      updateDirFailed: 'ᓇᓕᒧᐊᖅᑎᑦᑎᔾᔪᑎ ᐊᐅᓚᑦᑎᔾᔪᑎ ᓄᑖᙳᖅᑎᑦᑎᔪᓐᓇᖅᓯᒪᙱᑦᑐᖅ',
      clearDirFailed: 'ᓇᓕᒧᐊᖅᑎᑦᑎᔾᔪᑎ ᐊᐅᓚᑦᑎᔾᔪᑎ ᐊᔪᕐᓈᖅᑎᑦᑎᔪᓐᓇᖅᓯᒪᙱᑦᑐᖅ',
      loading: 'ᐊᕐᒃᐊᐃᕕᓯᒪᔪᑦ ᓯᔅᓯᔪᓂᑦ ᐃᓚᓕᓯᒪᔪᑦ…',
      archivedTitle: 'ᐊᕐᒃᐊᐃᕕᓯᒪᔪᑦ ᓯᔅᓯᔪᓂᑦ',
      emptyArchivedTitle: 'ᐊᕐᒃᐊᐃᕕᓯᒪᔪᖅ ᑲᖏᑦᑐᖅ',
      emptyArchivedDesc: 'Uqallautmik ᐊᕐᒃᐊᐃᕕᒃᑭᑦ ᒪᓐᓇ ᐃᔾᔪᖅᓯᓂᐊᕐᓗᒍ.',
      unarchive: 'ᐊᕐᒃᐊᐃᕕᒻᒥᑦ ᐱᐃᖅ',
      deletePermanently: 'ᐱᐃᖅ ᓄᖅᑲᖅᑎᙱᑦᑐᒥᒃ',
      restored: 'ᐅᑎᖅᑎᑕᐅᓯᒪᔪᖅ',
      autoArchiveTitle: 'ᓇᒻᒥᓂᖅ-ᐊᕐᒃᐊᐃᕕᒃᑭᑦ ᐅᕿᑦᑐᑦ uqallautit',
      autoArchiveDesc:
        'ᓇᒻᒥᓂᖅ ᐊᕐᒃᐊᐃᕕᒃᑭᑦ ᐊᑕᐃᓕᒪᓂᖅᓴᐅᓕᖅᑐᑦ uqallautit. ᐱᓐᓂᒃᑕᐅᓯᒪᔪᑦ uqallautit ᐊᕐᒃᐊᐃᕕᒃᑕᐅᙱᑦᑐᑦ, ᐊᒻᒪᓗ ᑭᓱᓕ ᐱᐃᖅᓯᒪᙱᑦᑐᖅ — ᐊᕐᒃᐊᐃᕕᓯᒪᔪᑦ uqallautit ᒪᓐᓇ ᓄᖅᑲᖅᑐᑦ.',
      autoArchiveDaysLabel: 'ᐊᕐᒃᐊᐃᕕᒃᑭᑦ ᑭᖑᓂᐊᒍᑦ',
      autoArchiveDaysUnit: 'ᐅᓪᓗᑦ ᐊᐅᓚᑦᑎᔪᙱᓐᓂᖅ',
      archivedIntro: 'ᐸᐃᑉᐹᑦ ᐅᖃᐅᓯᕐᓂᑦ ᓴᐃᓐᑎᒥ ᓴᓇᔭᐅᔪᓐᓃᖅᑐᑦ ᐊᒻᒪ ᐅᖃᐅᓯᕐᓂᑦ ᐊᒡᒍᖅᑐᑦ. Ctrl/⌘-ᑎᑭᖃᑦᑕᕐᓂᖅ ᐅᖃᐅᓯᕐᓂᖅ ᓴᐃᓐᑎᒥ ᐸᐃᑉᐹᖅᑕᕐᓂᖅ.',
      defaultDirUpdated: 'ᐱᕙᓪᓕᐊᔪᓕᕆᔨᒃᑯᑦ ᐊᑎᖓᕐᓂᖅ ᐅᓂᒃᑳᕐᓂᖅ ᐅᓇᓗᒥ — ᐱᒋᐊᕈᑎᖃᕐᓂᖅ ᐅᖃᐅᓯᕐᓂᖅ (Ctrl/⌘+N) ᑕᐃᒪᐃᑦᑐᓂᒃ ᐱᔭᕇᖅᑕᐅᓂᖅ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ᐲᕐᓗᒍ ᐅᑎᖅᑎᒐᒃᓴᐅᙱᑦᑐᒥᒃ? ᑖᓐᓇ ᐅᑎᖅᑎᑕᐅᒍᓐᓇᙱᑦᑐᖅ.`,
      defaultsTo: label => `ᐋᖅᑭᒃᓯᒪᔪᖅ ${label}ᒧᑦ.`
    },
    toolsets: {
      loadingConfig: 'ᖃᓄᐃᓕᖓᔪᑦ ᐅᓂᒃᑳᖅᑕᐅᓪᓗᑎᑦ',
      savedTitle: 'ᓇᓗᓇᐃᒃᑯᑕᖅ ᐃᓕᔭᐅᒻᒪᑦ',
      removedTitle: 'ᓇᓗᓇᐃᒃᑯᑕᖅ ᐳᐃᒍᑎᑕᐅᒻᒪᑦ',
      set: 'ᐃᓕᔭᐅᔪᖅ',
      notSet: 'ᐃᓕᔭᐅᙱᑦᑐᖅ',
      selectedTitle: 'ᑐᑦᑕᕐᕕᐅᔪᖅ ᓂᕈᐊᖅᑕᐅᒻᒪᑦ',
      failedLoad: 'ᐊᑐᕐᕕᐅᔪᑦ ᖃᓄᐃᓕᖓᔪᑦ ᐅᓂᒃᑳᖅᑕᐅᔪᓐᓇᖅᓯᒪᙱᑦᑐᑦ',
      noProviderOptions:
        'Una toolset-imi provider options aqqit — atuqtittigu, maanna qanuriliuqtitikkut suliuqattaqtuq.',
      noProviders: 'Maanna una toolset-mut provider-t aqqit atoruminaqtut.',
      ready: 'Atuqqaqtuq',
      needsSignIn: 'Isissimani pisariaqaqtuq',
      needsSetup: 'Qanuriliuqtit pisariaqaqtut',
      openamerIncluded: 'OpenAmer subscription-mit ilaliuqtaq — OpenAmer Portal-mut isissimani atuqtittilugu.',
      openamerAuthNeededTitle: 'OpenAmer Portal-mut isissimani',
      openamerAuthSignIn: 'Isissimani',
      openamerAuthDoneTitle: 'OpenAmer Portal attartitaq',
      openamerAuthDoneMessage: 'Subscription backends-ivut maanna atuqqaqtut.',
      openamerAuthFailed: 'OpenAmer Portal-mut isissimani naammangittuq',
      noApiKeyRequired: 'API key pisariaqangittuq.',
      postSetupInstalledHint: 'Iluqtaq. Setup atiqtaaq qanurli ajjiqpat.',
      postSetupRun: 'Setup atiqtauk',
      postSetupRerun: 'Setup atiqtaaq',
      postSetupInstalled: 'Iluqtaq',
      postSetupRunning: 'Iluqtaqtuq…',
      postSetupStarting: 'Aqqatauqtuq…',
      postSetupCompleteTitle: 'Setup naammaktuq',
      postSetupErrorTitle: 'Setup naammaktuq ajjiliurnik',
      webCapabilityUnset: 'ᓇᓗᓇᐃᖅᑕᐅᙱᑦᑐᖅ',
      webUseForSearch: 'ᕿᓂᕐᒧᑦ ᐊᑐᕐᓗᒍ',
      webUseForExtract: 'ᐊᓯᐊᙳᐊᖅᑎᕆᓂᕐᒧᑦ ᐊᑐᕐᓗᒍ',
      webUsedForSearch: 'ᕿᓂᕐᓂᕐᒧᑦ ᑐᙵᕕᒃ',
      webUsedForExtract: 'ᐊᓯᐊᙳᐊᖅᑎᕆᓂᕐᒧᑦ ᑐᙵᕕᒃ',
      loadingModels: 'ᒪᑯᓪ ᑎᑎᕋᖅᓯᒪᔪᑦ ᐅᓯᖅᑎᑕᐅᑲᓐᓂᖅᑐᑦ...',
      modelSectionTitle: 'ᒪᑯᓪ',
      modelInUse: 'ᐊᑐᖅᑕᐅᔪᖅ',
      modelDefault: 'ᓇᐃᓈᖅᑕᐅᔪᖅ',
      modelInactiveHint: 'ᐅᕙᓂ ᑐᙵᕕᕐᒥᒃ ᓂᕈᐊᕆᓗᒍ ᒪᑯᓪᒥᓂᒃ ᐊᓯᐊᙳᐊᖅᑎᓂᕐᒧᑦ.',
      modelSelectedTitle: 'ᒪᑯᓪ ᓂᕈᐊᖅᑕᐅᔪᖅ',
      terminalBackend: {
        sectionTitle: 'ᐱᔭᐅᓂᕐᒧᑦ ᑐᙵᕕᒃ',
        loading: 'ᐱᔭᐅᓂᕐᒧᑦ ᑐᙵᕕᐅᔪᑦ ᖃᐅᔨᓴᖅᑕᐅᑲᓐᓂᖅᑐᑦ…',
        failedLoad: 'ᑕᒥᓇᓪ ᑐᙵᕕᐅᔪᑦ ᐅᓯᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᑦ',
        ready: 'ᐱᔪᓐᓇᖅᑐᖅ',
        needsSetup: 'ᐋᖅᑭᒃᑕᐅᓗᓂ',
        unavailable: 'ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
        inUse: 'ᐊᑐᖅᑕᐅᔪᖅ',
        selectedTitle: 'ᑐᙵᕕᒃ ᓂᕈᐊᖅᑕᐅᔪᖅ',
        needsSetupHint: 'ᐅᕙᓂ ᑐᙵᕕᕐᒥᒃ ᓂᕈᐊᕈᓐᓇᖅᑐᑎᑦ — ᐋᖅᑭᒃᑕᐅᓂᖓ ᓱᓕ ᖃᓄᐃᓕᖓᙱᓐᓂᖓᓂ ᐊᐃᑦᑕᕐᓂᐅᔪᑦ ᐊᑐᖅᑕᐅᓂᐊᙱᑦᑐᑦ.',
        selectedMessage: backend => `ᑎᑎᕋᕐᓗᓂ ᐊᐅᓚᑦᑎᔾᔪᑎᑦ ᒫᓐᓇ ${backend} ᐊᑐᕐᓗᒍ ᐊᐅᓚᔪᑦ. ᓄᑖᓄᑦ ᐊᑐᕐᓂᕐᓄᑦ ᐊᑐᖅᑐᖅ.`,
        failedSelect: backend => `${backend} ᓂᕈᐊᕐᓂᖅ ᐊᔪᓚᐅᖅᑐᖅ`
      },
      savedMessage: key => `${key} ᓄᑖᙳᖅᑎᑕᐅᔪᖅ.`,
      removedMessage: key => `${key} ᐲᖅᑕᐅᔪᖅ.`,
      failedSave: key => `${key} ᑐᖅᑯᖅᑕᐅᒍᓐᓇᙱᑦᑐᖅ`,
      failedRemove: key => `${key} ᐲᖅᑕᐅᒍᓐᓇᙱᑦᑐᖅ`,
      failedReveal: key => `${key} ᓴᖅᑭᑕᐅᒍᓐᓇᙱᑦᑐᖅ`,
      removeConfirm: key => `${key} ᐲᕐᓗᒍ ᐊᕙᑎᒧᑦ ᐋᖅᑭᒍᑎᓂᑦ?`,
      selectedMessage: provider => `${provider} ᒫᓐᓇ ᐊᑐᓕᖅᑐᖅ.`,
      failedSelect: provider => `${provider} ᓂᕈᐊᖅᑕᐅᒍᓐᓇᙱᑦᑐᖅ`,
      openamerAuthNeededMessage: provider => `${provider} ᑐᖅᑯᖅᑕᐅᔪᖅ, ᑭᓯᐊᓂ ᐊᑐᓕᕈᓐᓇᙱᑦᑐᖅ OpenAmer ᐃᓯᕐᕕᖓᓄᑦ ᐃᓯᕋᓱᖕᓂᕐᓂ.`,
      postSetupHint: step =>
        `ᑖᓐᓇ ᑐᓄᐊᓂ ᐊᐅᓚᑦᑎᔨ ᐊᑕᐅᓯᐊᖅᑐᒥᒃ ᐃᓕᔭᐅᔭᕆᐊᓕᒃ (${step}). ᐆᒪᓂ ᖃᕆᑕᐅᔭᕐᒥ ᐊᐅᓚᓲᖅ — ᖃᑦᓰᓐᓇᕐᓂᒃ ᒥᓂᑦᓯᓂᒃ ᐊᑯᓂᐅᑎᒋᔪᓐᓇᖅᑐᖅ.`,
      postSetupCompleteMessage: step => `${step} ᐃᒃᑯᑕᐅᓯᒪᔪᖅ.`,
      postSetupErrorMessage: step => `${step} ᑎᑎᕋᖅᓯᒪᔪᖏᑦ ᕿᒥᕐᕈᒃᑭᑦ.`,
      postSetupFailed: step => `${step} ᐋᖅᑭᒃᓱᐃᓂᖓ ᐱᒋᐊᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᖅ`,
      webSearchActive: backend => `ᕿᓂᕐᓂᖅ: ${backend}`,
      webExtractActive: backend => `ᐲᔭᐃᓂᖅ: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ᒫᓐᓇ ᑲᒪᒋᔭᖃᓲᖑᓕᖅᑐᖅ ᐃᑭᐊᖅᑭᕕᒃᑯᑦ ${capability}.`,
      failedSelectCapability: provider => `${provider} ᐋᖅᑭᒃᑕᐅᔪᓐᓇᙱᑦᑐᖅ`,
      modelCount: count => `${count} ᐆᒃᑑᑎ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ᓄᑖᓄᑦ ᐊᑐᕐᓂᕐᓄᑦ ᐊᑐᖅᑐᖅ.`,
      failedSelectModel: model => `${model} ᓂᕈᐊᕐᓂᖅ ᐊᔪᓚᐅᖅᑐᖅ`
    },
    providers: {
      disconnectInTerminal: 'ᐊᕕᒃᓴᖅᑎᑦᑎᓂᖅ (terminal-ᒥ ᐱᐃᖅᓯᓂᕐᒧᑦ ᐊᐅᓚᑦᑎᔪᖅ ᐊᐅᓚᑕᐅᔪᖅ)',
      removedTitle: 'ᐊᒃᑲᐅᓐᑦ ᐱᐃᖅᓯᒪᔪᖅ',
      noProviderKeys: 'ᑐᓂᔾᔪᑎᑦ API ᑮᑦ ᐊᑐᐃᓐᓇᖅᑐᑦ ᑲᖏᑦᑐᑦ.',
      searchKeys: 'ᑐᓂᔾᔪᑎᓂᒃ ᕿᓂᕆᑦ…',
      noKeysMatch: 'ᕿᓂᕐᓂᒧᑦ ᑐᓂᔾᔪᑎᑦ ᓈᒻᒪᒃᑯᑦ ᑲᖏᑦᑐᑦ.',
      localEndpoint: {
        title: 'ᓄᓇᓕᖑᔪᖅ / ᓇᒻᒥᓂᖅ endpoint',
        description:
          'OpenAmer-ᒥᒃ OpenAI-compatible endpoint-ᒧᑦ ᐊᑕᐅᓯᐅᓗᐊᖅᑐᒧᑦ ᐊᐅᓚᑦᑎᑦ (Zyphra, vLLM, llama.cpp, Ollama, ᐊᓯᖏᓪᓗ).'
      },
      loading: 'ᑐᓂᔾᔪᑎᑦ ᐃᓚᓕᓯᒪᔪᑦ...',
      connectAccount: 'ᐊᑲᐅᓐᑦ ᐱᓯᐅᑎᓗᒍ',
      haveApiKey: 'API key ᐊᑐᕈᓐᓇᕐᐱᑦ?',
      intro: 'ᐊᑭᓕᕐᓂᒧᑦ ᐃᓯᕈᓐᓇᕐᓗᑎᑦ — API key ᓄᖅᑲᖅᑕᐅᓗᓂ. OpenAmer ᓇᕿᑦᑕᐅᑎᒥᒃ ᐃᓯᕈᑎᒃᑯᑦ ᐃᓯᕈᓐᓇᖅᑎᑦᑎᔪᖅ, ᒪᓐᓇ ᐱᓕᕆᐊᒥ.',
      connected: 'ᐱᓯᐅᑎᑕᐅᓯᒪᔪᖅ',
      collapse: 'ᑲᑎᑦᑎᓗᒍ',
      connectAnother: 'Allamik tunisijjimik attautitsiguk',
      otherProviders: 'Allat tunisijjiit',
      disconnect: 'Pigiaqtauk',
      removeConfirm: provider => `ᐲᕐᓗᒍ ${provider}?`,
      removeExternalGeneric: provider => `${provider} ᐊᐅᓚᑕᐅᕗᖅ ᓇᒻᒥᓂᖅ CLI-ᒥᓄᑦ — ᑕᐃᑲᓂ ᐲᕐᓗᒍ.`,
      removeKeyManaged: provider => `${provider} ᐋᖅᑭᒃᑕᐅᓯᒪᕗᖅ API ᑮᒧᑦ. API ᑮᖏᓐᓂᑦ ᐲᕐᓗᒍ.`,
      removeTerminalConfirm: (provider, command) =>
        `ᐊᑕᔪᓐᓃᕐᑎᓪᓗᒍ ${provider}? ᑖᓐᓇ "${command}" ᐊᐅᓚᑎᑦᑎᕗᖅ ᑎᓕᓯᕕᒻᒥ ᓇᓗᓇᐃᒃᑯᑕᖓᓂᒃ ᐲᖅᓯᓂᐊᕐᓗᓂ.`,
      removeTerminalRunning: provider => `${provider} ᐊᑕᔪᓐᓃᕐᑎᑕᐅᕗᖅ ᑎᓕᓯᕕᒻᒥ…`,
      removedMessage: provider => `${provider} ᐲᖅᑕᐅᕗᖅ.`,
      failedRemove: provider => `${provider} ᐲᖅᑕᐅᔪᓐᓇᙱᓚᖅ`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'ᐊᓪᓚᕈᑎᑦ ᐱᓕᕆᔾᔪᑎᒃ',
      delete: 'ဖᓇᐃᑦ ᐊᓪᓚᕈᑎᒃ',
      emptyTitle: 'ᑐᑭᖃᙱᑦᑐᑦ ᐊᓪᓚᕈᑎᑦ',
      emptyDesc: 'ᐊᓪᓚᕈᑎᒃ OpenAI-ᒧᑦ ᐊᑐᖅᑕᐅᔪᖅ ᐊᑕᐅᔪᖅ ᑕᑯᒃᓴᐅᑎᒃ ᐊᑕᐅᔪᖅ.',
      providerId: 'ᐱᓕᕆᔨᐅᔪᑦ ᐊᐃ ډᐃ',
      endpointUrl: 'Endpoynt URL',
      defaultModel: 'ᐱᖁᑎ ᐱᖁᑎᒃᓴᐅᑎᒃ',
      apiKey: 'API aipilaq',
      useForNewChats: 'ᐊᑐᖅᑕᐅᔪᖅ ᐅᖃᓪᓚᒃᑐᑎᒃ ᓄᑖᓄᑦ',
      discover: 'Kinaatitut model-it',
      newEndpoint: 'Nunaaqtuq nutaaq'
    },
    computerUse: {
      checking: 'Computer Use status-ia qaujisarniq…',
      installHint: 'Install-it cua-driver backend-ia atuqtuq computer-ia aqqunittuq.',
      screenRecording: 'Allattuk allattuksuaq',
      driverHealth: 'Kallurik siqsuta',
      ready: 'Computer Use ready-uqqutit. Agent-ia qaujisartuq app-ia capture-it click-it.'
    },
    uninstall: {
      dangerZone: 'Sikuut area',
      confirm: 'ᐅᑎᓯᒋᑦ ᐊᓯᐊᓂᕈᑎ',
      action: 'OpenAmer ᐊᓯᐊᓂᕈᑎ',
      guiTitle: 'Chat GUI ᐊᓯᐊᓂᕈᑎ ᐊelwvᐃ',
      guiDesc: 'Remove-it desktop app-ia. OpenAmer agent, config, chats ulluaqtuq.',
      guiConsequence: 'the desktop Chat GUI (app-ia data-ia)',
      liteTitle: 'GUI ᐊᒻᒪ agent ᐊᓯᐊᓂᕈᑎ, ᑐᓴᐅᒪᓂᖏᑦ ᐊᑐᐃᓐᓇᖅᑐᑦ',
      liteDesc: 'Remove-it app-ia OpenAmer agent-ia, config, chats, secrets ulluaqtuq reinstall-mut.',
      liteConsequence: 'the Chat GUI and the OpenAmer agent (config, chats, secrets ulluaqtuq)',
      fullTitle: 'ᑕᒪᐃᓐᓂᖏᑦ ᐊᓯᐊᓂᕈᑎ',
      fullDesc: 'Remove-it app-ia, agent-ia, user data - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'EVERYTHING - the Chat GUI, the OpenAmer agent, config, chats, secrets, logs'
    },
    billingUi: {
      threshold: 'ᖁᑦᑎᒃᑐᖅ',
      thresholdAria: 'ᐊᑉᐱᕆᐊᖅᑎᒃ ᐅᓂᖅ',
      reloadTo: 'ᓂᕋᓗᒃ',
      reloadToAria: 'ᐊᑉᐱᕆᐊᖅᑎᒃ ᓂᕋᓗᒃ',
      turnOffQuestion: 'ᐊᓯᖏᓐᓂ ᐊᕐᕌᒍᓐᓇᖅ?',
      turnOff: 'ᐊᓯᖏᓐᓂ',
      disable: 'ᐊᐃᑉᐱᒋᑦ',
      openVerification: 'ᐊᐃᑦᑐᑦ ᖃᐅᔨᓴᕈᑎᒃᓴᒧᑦ',
      dismiss: 'ᐊᐃᑉᐱᒋᑦ',
      waiting: 'ᐅᑕᒫᑦ ᖃᐅᔨᓴᕈᑎᒃᓴᒧᑦ ᑐᑭᒃᓴᒧᑦ…',
      verifyToContinue: 'ᖃᐅᔨᓴᕈᑎᒃᓴᒧᑦ ᐊ voortᑕᐅᑎᑦ',
      openPortal: 'ᐊᐃᑦᑐᑦ ᐳᐊᑕᓪᓗᒧᑦ',
      currentPlan: 'ᐊᑦᑕᐅᑎᑦ ᐸལᓂᑦ',
      scheduled: 'ᐸᓇᒍᑎᑦ',
      downgrade: 'ᐊᑯᓂᐅᑎᑦ',
      backToBilling: 'ᑕᑯᒃᓴᐅᑎᑦ ᐊᑭᓕᕈᑎᓄᑦ',
      plans: 'ᐸལᓂᑦ',
      noPlans: 'ᑐᑭᒃᓴᐃᑦ ᐸལᓂᑦ ᐊᑐᐃᓐᓇᙱᑦᑐᑦ ᒫᓐᓇ.',
      tryAgain: 'ᐱᒋᐊᖅᑕᐅᑎᑦ'
    },
    memoryProvider: {
      loadFailed: error => `ᐃᓂᒃᓴᐃᑦ ᐃᓂᒃᓴᐃᑦ ᖃᐅᔨᓴᕈᑎᒃᓴᐃᑦ ᐱᔭᐅᓚᐅᒃᑐᑦ: ${error}`,
      retry: 'ᐱᒋᐊᖅᑕᐅᑎᑦ',
      loading: 'ᐃᓂᒃᓴᐃᑦ ᖃᐅᔨᓴᕈᑎᒃᓴᐃᑦ ᐱᒋᐊᖅᑐᑦ...',
      settingsTitle: label => `${label} ᐃᓂᒃᓴᐃᑦ`,
      pillSet: label => `${label} ᐱᔭᐅᓚᐅᒃᑐᑦ`,
      pillUnset: label => `${label} ᐱᔭᐅᙱᑦᑐᑦ`,
      fullConfig: 'ᑐᑭᒃᓴᐃᑦ ᑕᒪᐃᓐᓂᒃ…'
    }
  },
  skills: {
    skillArchivedTitle: 'ᓯᑭᓪ ᑲᐃᓐᓇᐅᑎᒥᑦ ᐃᓯᖅᑕᐅᓯᒪᔪᖅ',
    skillArchivedMessage: 'ᐅᑎᖅᑎᑕᐅᔪᓐᓇᖅᑐᖅ `openamer curator restore`-ᑯᑦ.',
    hub: {
      searchPlaceholder: 'ᓯᑭᓪ ᕼᐊᐱ ᕿᓂᖅ',
      search: 'ᕿᓂᖅ',
      searching: 'ᕿᓂᖅᑕᐅᓂᖅ...',
      connectingHubs: 'ᓯᑭᓪ ᕼᐊᐱᓄᑦ ᐊᑎᖅᓯᒪᓂᖅ...',
      connectedHubs: 'ᐊᑎᖅᓯᒪᔪᑦ ᕼᐊᐱᑦ:',
      featured: 'ᓂᕆᔭᐅᔪᑦ ᓯᑭᓪᑦ',
      landingHint: 'ᕼᐊᐱ ᕿᓂᖅ ᐃᓐᔅᑕᓪᓕᔪᓐᓇᖅᑐᓂᒃ ᓯᑭᓪᓂᒃ ᑕᑯᓗᒃᑎᑦᑎᓗᑎᒃ ᑭᒡᒐᖅᑐᐃᔨᒧᑦ ᐃᓂᒃᓴᐅᑎᒥᑦ, GitHub-ᒥᑦ, ᓄᓇᓕᓐᓂᓗ ᐱᔾᔪᑎᓂᑦ.',
      noResults: 'ᕼᐊᐱᒥ ᐊᔾᔨᖃᑎᒌᒃᑯᑦ ᓯᑭᓪᑦ ᓇᓂᔭᐅᓇᓛᖅᑐᑦ.',
      installed: 'ᐃᓐᔅᑕᓪᓕᐅᓯᒪᔪᖅ',
      install: 'ᐃᓐᔅᑕᓪ',
      installing: 'ᐃᓐᔅᑕᓪᓕᐅᔪᖅ...',
      uninstall: 'ᐊᓐᐃᓐᔅᑕᓪ',
      uninstalling: 'ᐊᓐᐃᓐᔅᑕᓪᓕᐅᔪᖅ...',
      updateAll: 'ᐃᓐᔅᑕᓪᓕᐅᓯᒪᔪᑦ ᐅᐸᑦᑕᐅᑦ',
      updating: 'ᐅᐸᑦᑕᐅᔪᖅ...',
      preview: 'ᐳᕆᕕᐅ',
      scan: 'ᕿᒥᕐᕈᖅ',
      scanning: 'ᕿᒥᕐᕈᔪᖅ...',
      close: 'ᒪᑐᐃᖅ',
      files: 'ᑎᑎᕋᐅᑎᑦ',
      noReadme: 'ᑕᒪᓐᓇ ᐱᓕᕆᔾᔪᑎ SKILL.md ᓇᐃᓈᖅᓴᐅᑎᖃᙱᑦᑐᖅ.',
      trust: {
        builtin: 'ᐃᓗᓕᖅ',
        trusted: 'ᐃᒃᐱᒍᓱᒃᑕᐅᔪᖅ',
        community: 'ᓄᓇᓖᑦ'
      },
      verdictSafe: 'ᐊᑐᐃᓐᓇᖅ',
      verdictCaution: 'ᖁᔭᓐᓇᒦᒃ',
      verdictDangerous: 'ᐊᑦᑕᓇᖅᑐᖅ',
      policyAllow: 'ᐃᓕᔭᐅᓂᖅ ᐊᑐᐃᓐᓇᖅ',
      policyAsk: 'ᓇᐃᓈᖅᓴᓗᒍ ᐃᓕᔭᐅᓛᖅ',
      policyBlock: 'ᐃᓕᔭᐅᓂᖅ ᒪᓕᒐᕐᒧᑦ ᒪᑐᐃᖅᑕᐅᕗᖅ',
      noFindings: 'ᐊᑦᑕᓇᖅᑐᒥᒃ ᓇᓗᓇᐃᔭᖅᑕᐅᙱᑦᑐᖅ.',
      updateStarted: 'ᐃᓕᔭᐅᓯᒪᔪᑦ ᐱᓕᕆᔾᔪᑏᑦ ᐱᐅᓯᒋᐊᖅᑕᐅᖏᑦ...',
      actionFailed: 'ᐱᓕᕆᔾᔪᑎ ᐱᓕᕆᐊᖅ ᓄᖅᑲᖅᑕᐅᕗᖅ',
      actionLog: 'ᐱᓕᕆᐊᖅ ᑎᑎᕋᖅᓯᒪᔪᖅ',
      loadFailed: 'ᐱᓕᕆᔾᔪᑎᓄᑦ ᑲᓐᓂᖅᓯᒪᔪᖅ ᓄᖅᑲᖅᑕᐅᕗᖅ',
      previewFailed: 'ᐱᓕᕆᔾᔪᑎ ᓇᐃᓈᖅᓴᐅᑎ ᓄᖅᑲᖅᑕᐅᕗᖅ',
      scanFailed: 'ᐊᑦᑕᓇᖅᑐᒥᒃ ᖃᐅᔨᓴᐃᓂᖅ ᓄᖅᑲᖅᑕᐅᕗᖅ',
      searchFailed: 'ᑲᓐᓂᖅᓯᒪᔪᒥᒃ ᕿᓂᕐᓂᖅ ᓄᖅᑲᖅᑕᐅᕗᖅ',
      resultCount: (count, ms) => `${count} ᖃᓄᐃᓕᖓᓂᖅ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ᐱᕕᒃᓴᖅ ᐃᓱᓕᑦᑐᖅ: ${sources}`,
      findings: count => `${count} ᓇᔅᓵᖅ${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ᐃᓕᔭᐅᔪᖅ...`,
      uninstallStarted: name => `${name} ᐲᖅᑕᐅᔪᖅ...`
    },
    toolsetsRefreshFailed: 'Suliarutit nutaqqippallialaanngillat',
    skillEnabled: 'Pijariiq atuqtitaq',
    skillDisabled: 'Pijariiq atuqtitaunngittuq',
    toolsetEnabled: 'Suliarutit atuqtitaat',
    toolsetDisabled: 'Suliarutit atuqtitaunngittut',
    sortMostUsed: 'Atuqtauniqpaaq',
    sortMostUsedDesc: '↓ Atuqtauniqpaaq',
    sortLeastUsedAsc: '↑ Atuqtaunngitpaaq',
    enableAll: 'Tamarmik atuqtit',
    disableAll: 'Tamarmik atuqtitaungit',
    disableUnused: 'Atuqtaunngitunik atuqtitaungit',
    bulkNoChange: 'Allanngortissagani qanittuq.',
    provenance: {
      agent: 'Ilittuq',
      bundled: 'Ilaliuqtuq',
      hub: 'Qitirmi'
    },
    changesApplyNewSessions: 'Allannguutit nutaat atuqtuutinut atuqtut.',
    skillUpdated: 'Pijariiq nutaqqippalliaqtuq',
    edit: 'Allanngortit',
    archive: 'Toqqorsivik',
    tabSkills: 'ᐱᔪᓐᓇᐅᑎᑦ',
    tabToolsets: 'ᓴᓇᔪᑦ',
    tabHub: 'ᑲᑎᒪᕕᒃ ᖃᐅᔨᓴᕐᓗᒍ',
    all: 'ᑕᒪᐃᓐᓂ',
    searchSkills: 'ᐱᔪᓐᓇᐅᑎᑦ ᕿᓂᕐᓗᒋᑦ...',
    searchToolsets: 'ᓴᓇᔪᑦ ᕿᓂᕐᓗᒋᑦ...',
    refresh: 'ᐱᔪᓐᓇᐅᑎᑦ ᓄᑖᙵᕐᓗᒋᑦ',
    refreshing: 'ᐱᔪᓐᓇᐅᑎᑦ ᓄᑖᙵᖅᑎᑕᐅᓂᖏᑦ',
    loading: 'ᐱᔪᓐᓇᐅᑎᑦ ᐅᓯᔭᖅᑕᐅᓂᖏᑦ...',
    noSkillsTitle: 'ᐱᔪᓐᓇᐅᑎᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ',
    noSkillsDesc: 'ᓈᒻᒪᒃᑯᒃᑲᓐᓂᖅ ᕿᓂᕐᓂᐊᖅᑎᑦ ᐅᕝᕙᓘᓐᓃᑦ ᐊᓯᐊᓄᑦ ᑭᒃᑯᓕᕆᔾᔪᓯᒧᑦ.',
    noToolsetsTitle: 'ᓴᓇᔪᑦ ᑲᑎᒪᔩᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ',
    noToolsetsDesc: 'ᓈᒻᒪᒃᑯᒃᑲᓐᓂᖅ ᕿᓂᕈᑎᒥᒃ ᐊᔪᙱᓐᓂᐊᖅᑎᑦ.',
    noDescription: 'ᐅᖃᐅᓯᖃᙱᑦᑐᖅ.',
    configured: 'ᐋᖅᑭᒃᓯᒪᔪᖅ',
    needsKeys: 'ᑭᒍᑎᑦ ᐱᔭᕆᐊᖃᖅᑐᑦ',
    visionModelHint:
      'ᑕᑯᔪᓐᓇᐅᑎ ᐊᑐᖅᐸᑦ ᐃᓚᒋᔭᐅᔪᒥᒃ ᒪᑭᕝᕕᓕᕆᔾᔪᓯᒥᒃ — ᑕᑯᓐᓇᔭᐅᔪᓐᓇᖅᑐᖅ ᒪᑭᕝᕕᒃ ᑕᕝᕙᓂ ᓂᕈᐊᖅᑕᐅᔪᖅ, ᑭᒃᑯᓕᕆᔨᓄᑦ ᓇᓗᓇᐃᖅᑕᐅᙱᑦᑐᖅ ᑕᕝᕙᓂ.',
    visionModelLink: 'ᑕᑯᔪᓐᓇᐅᑎ ᒪᑭᕝᕕᒃ ᓂᕈᐊᕐᓗᒍ ᐋᖅᑭᒃᓯᒪᔪᑦ → ᒪᑭᕝᕕᑦ',
    skillsLoadFailed: 'ᐱᔪᓐᓇᐅᑎᑦ ᐅᓯᔭᖅᑕᐅᔪᓐᓇᙱᑦᑐᑦ',
    sortAlpha: 'ᐊᓪᓚᑎᒍᑦ',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ᓴᓇᕐᕈᑎᖃᐅᑎᑦ ᐊᑐᕈᓐᓇᖅᑎᑕᐅᔪᑦ`,
    configureToolset: label => `${label} ᐋᖅᑭᒡᓗᒍ`,
    toggleToolset: label => `${label} ᓴᓇᕐᕈᑎᖃᐅᑎ ᐃᑭᓪᓗᒍ/ᖃᒥᓪᓗᒍ`,
    appliesToNewSessions: name => `${name} ᓄᑖᓄᑦ ᐊᑐᕐᓂᕐᓄᑦ ᐊᑐᖅᑐᖅ.`,
    failedToUpdate: name => `${name} ᓄᑖᙳᖅᑎᕐᓂᖅ ᐊᔪᓚᐅᖅᑐᖅ`,
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} ᓄᑖᓄᑦ ᐊᑐᕐᓂᕐᓄᑦ ᓄᑖᙳᖅᑎᑕᐅᔪᖅ.`,
    usageCount: count => `ᐊᑐᖅᑕᐅᔪᖅ ${count}×`,
    emptyNoneFound: noun => `${noun} ᓇᔅᓵᖑᙱᑦᑐᖅ`,
    emptyNothingMatches: query => `“${query}” ᐊᔾᔨᖃᙱᑦᑐᖅ.`,
    emptyNoneAvailable: noun => `${noun} ᓱᓕ ᐱᔭᒃᓴᐅᙱᑦᑐᖅ.`,
    tabPlugins: 'ᐐᓚܓᔅᓂᒃ',
    searchPlugins: 'ᐐᓚܓᔅᓂᒃ ᕿᒥᕐᕈᑎ...',
    pluginsCount: n => `${n} ᐐᓚܓᔅᓂᒃ`,
    pluginsEmptyTitle: 'ᐐᓚܓᔅᓂᒃ ᑐᓂᓯᓚᐅᙱᑦᑐᑦ',
    pluginsEmptyDesc: 'Git repositorii from one installerit — agent plugins enabled-uni kii tuaten inirnaqtut.',
    pluginsNoMatch: 'ᐐᓚܓᔅᓂᒃ ᕿᒥᕐᕈᑎᒧᑦ ᑐᑭᓕོᖅᑐᑦ ᓇᓂᓯᓚᐅᙱᑦᑐᑦ',
    pluginsLoadFailed: 'ᐊᓯᖅᑯᓯ ᐱᓕᖅᑕᖅ ᐱᓕᖅᑕᖅ',
    pluginsInstall: 'ᐊᓚᖏᑦ',
    pluginsInstallOk: name => `Plugin "${name}" ᐱᓕᖅᑕᖅ`,
    pluginsInstallFailed: 'ᐊᓚᖏᑦ ᐱᓕᖅᑕᖅ',
    pluginsInstallPlaceholder: 'owner/repo ᐊᐸ  https://github.com/owner/repo',
    pluginsRescan: 'ᐊᑕᓪᓗᓂ',
    pluginsRescanFailed: 'ᐊᑕᓪᓗᓂ ᐱᓕᖅᑕᖅ',
    pluginsStatusDisabled: 'ᐊᐸᑕᖅ',
    pluginsStatusEnabled: 'ᐊᐸᑕᖅ',
    pluginsSearchFailed: 'GitHub ᐱᓕᖅᑕᖅ ᐱᓕᖅᑕᖅ',
    pluginsDiscoverAction: query => `GitHub-mi search-iqquvut "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ᑎᑎᕋᐅᓯᕐᕕᑦ ᓇᓗᓇᐃᖅᓯᒪᔪᑦ openamer-plugin ᒥᒃᓵᓄᑦ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub-mi ${query} ᖃᐅᔨራᑕᐅ질ᓚᐅᖅᑐᖅ — search-it openamer-plugin topic-mik qaujisartuq, GitHub search-it rate limited-tuq. Install-iqsiuqtuk owner/repo-mik.`,
    pluginsStatusInactive: 'ᐊᐃᑉᐱᖅᑐᖅ',
    pluginsToggleFailed: 'ᐱᓚᒍᐃᑦ ᐊᓯᐊᕈᑕᐅᔪᓐᓇᙱᑦᑐᖅ'
  },
  starmap: {
    title: 'Iqqaqtuutit titirarvik',
    close: 'Matui iqqaqtuutit titirarvik',
    refresh: 'Nutaqqijjut',
    memory: 'Iqqaqtuut',
    filterAll: 'Tamarmik',
    filterUsed: 'Atuqtat',
    filterLearned: 'Ilinniaqtat',
    viewGraph: 'Titirarvik',
    loadFailed: 'Iqqaqtuutit titirarvik saqqitauyummat',
    loading: 'Saqqitauqtuq…',
    emptyTitle: 'Ilinniaqtat piqanngittut',
    emptyDesc: 'OpenAmer pijunnaqsit iqqaqtuutillu pijanginnut sanajangit, uvani takuttirarput.',
    share: 'Nauttiqsuut aqqiktit',
    shareHint:
      'Nauttiqsuut una aqqiktit naqitaut aajuk, imaluunniit ilaliuk uplaani. Titiqqat qaujimangit, iqqaqtuutit pijunnaqsillu titiqqat piqanngittut.',
    shareTitle: 'Nauttiqsuut piqaujuk / nuutsaujuk',
    sharePlaceholder: 'Nauttiqsuut naqitaut ilaliuk…',
    copy: 'Nauttiqsuut naqitaut aajuk',
    copied: 'Aajuktaujuq!',
    importMap: 'Nauttiqsuut piqaujuk',
    importBtn: 'Uplaa',
    importEmpty: 'Nunap assingata uqalik ilagili, uukpit.',
    importedBadge: 'Nunap assinga tirigusuqtuq',
    resetToMine: 'Nunap assinganut uvannut utirli',
    subtitle: (nodes, clusters) => `${nodes} ᐊᔪᙱᓐᓃᑦ ${clusters} ᐃᓚᒌᒃᑎᑕᓂ`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ᐃᓗᓕᓕᒃ ᓄᓇᙳᐊᖅ ᐃᓕᔭᐅᔪᖅ.`
  },
  agents: {
    close: 'Agensit maturli',
    title: 'Napaaqtuq piirli',
    subtitle: 'Makkuk turnimut subagentit uumajuut ingiqattaat.',
    emptyTitle: 'Subagentit uumajuut piunngittut',
    emptyDesc: 'Turn suliaq tunijanga, agentit mikiyut ingiqattaat uvani saniraqtut.',
    running: 'Ingiqaqtuq',
    failed: 'Ajurruniqtuq',
    done: 'Naammaktuq',
    streaming: 'Saniraqtuq',
    files: 'Fiilat',
    ageNow: 'Makkuk',
    moreFiles: count => `+${count} ᐃᓚᒃᑲᓐᓃᑦ ᑎᑎᖅᑲᐃᑦ`,
    delegation: index => `ᑎᓕᔭᐅᓂᖅ ${index}`,
    workers: count => `${count} ᐃᖅᑲᓇᐃᔭᖅᑏᑦ`,
    workersActive: count => `${count} ᐊᐅᓚᔪᑦ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ᐊᐅᓚᔪᑦ`,
    failedCount: count => `${count} ᐊᔪᖅᑐᑦ`,
    toolsCount: count => `${count} ᓴᓇᕐᕈᑏᑦ`,
    filesCount: count => `${count} ᑐᖅᑯᖅᑕᐅᓯᒪᔪᑦ`,
    updatedAgo: age => `ᓄᑖᙳᖅᑎᑕᐅᔪᖅ ${age}`,
    ageSeconds: seconds => `${seconds} ᓯᑲᓐᑎᑦ ᓯᕗᕐᖓᒍᑦ`,
    ageMinutes: minutes => `${minutes} ᒥᓂᑦᑎᑦ ᓯᕗᕐᖓᒍᑦ`,
    ageHours: hours => `${hours} ᐃᑲᕐᕋᐃᑦ ᓯᕗᕐᖓᒍᑦ`,
    ageDays: days => `${days} ᐅᓪᓗᑦ ᓯᕗᓂᐊᒍᑦ`,
    durationSeconds: seconds => `${seconds} ᑎᑦᑕᑯᓗᐃᑦ`,
    durationMinutes: (minutes, seconds) => `${minutes} ᒥᓂᑦᓯᑦ ${seconds} ᑎᑦᑕᑯᓗᐃᑦ`,
    tokens: value => `${value} ᐅᖃᐅᓯᐅᑉ ᐃᓚᖏᑦ`
  },
  commandCenter: {
    close: 'Command center maturli',
    paletteTitle: 'Qaujimajaut palett',
    back: 'Utirli',
    searchPlaceholder: 'Sessionit, takugaat, suliat qinirli',
    goTo: 'Aullarli',
    goToSession: 'Sessionimut aullarli',
    branches: 'Iqqaiviit',
    commands: 'Pijjutiit',
    commandCenter: 'Pijjutiit Qitirmiutaa',
    appearance: 'Takuqtaukallarniq',
    settings: 'Nalliutissat',
    changeTheme: 'Qalipaat allaguk',
    changeColorMode: 'Qalipaaq atuugaq allaguk…',
    pets: {
      title: 'Uumajait',
      placeholder: 'Uumajait qinikkit…',
      loading: 'Petdex takugaat ikkuttauq…',
      error: 'Petdex takugaat atuinnanngilaq.',
      staleBackend: 'OpenAmer aallartikkit uumajait atuaguk — tunngavik una pijjutimik una sivullik.',
      empty: 'Uumajait naammaktut piqanngilaq.',
      turnOff: 'Qamittuk',
      turnOn: 'Ikkittuk',
      installed: 'Iliulauqtuq',
      generatedTag: 'Sanajaulauqtuq',
      adoptFailed: 'Uumajaq taanna piyausinnanngilaq.',
      toggleFailed: 'Uumajaq taanna allanngortinngilaq.',
      noneAvailable: 'Uumajait atuagaksat piqanngilaq — ataani iliuguk.'
    },
    generatePet: {
      title: 'Uumajumik sanajaq',
      placeholder: 'Uumajumik sanajumik nalunaijautilugu…',
      promptHint: 'Nalunaijautimik allaguk, Enter-mik aturlugu sisamanik takusarnik allaguk.',
      readyHint: 'Enter-mik aturlugu sisamanik takusarnik nalunaijautinni allaguk.',
      generate: 'Sanajaq',
      generating: 'Sanajaqtuq…',
      retry: 'Taimaaq',
      hatch: 'Pihuk',
      spawning: 'Pihungniq…',
      hatching: 'Uumajuit pihungniq…',
      hatchingSub: 'Uumajuliqtuq…',
      hatched: 'Pihuktuq!',
      hatchComposing: 'Katitjiktuq…',
      hatchSaving: 'Qanurli…',
      namePlaceholder: 'Uumajuit atiq',
      staleBackend: 'OpenAmer-mik allamuk uumajunik sanajumik.',
      backgroundHint: 'Una matuqqit — OpenAmer naluunaijaqsiqtuq pihaitillugu.',
      slowProviderHint: 'Una qassit minutit ajqutittuq.',
      remix: 'Allamuk sanajaq',
      remixConfirmTitle: 'Una takusaq allamuk sanajaukkannik?',
      remixConfirmBody: 'ᐅᓇ ᓄᑖᓂᒃ ᑎᑎᕋᖅᓯᒪᔪᓂᒃ ᐱᓕᕆᐊᖅᑎᑦᑎᔪᖅ ᐅᓇ ᑐᙵᕕᒋᓗᒍ. ᒥᓂᑎᓂᒃ ᐊᑯᓂᐅᔪᖅ.',
      genericError: 'ᐱᓕᕆᐊᖅᑎᑦᑎᓂᖅ ᐊᒃᓱᕈᕐᑐᖅ — ᐆᒃᑐᕆᑦ ᐅᕝᕙᓘᓐᓃᑦ ᐃᓱᒪᒋᔭᐅᓯᒪᔪᖅ ᓂᕈᐊᕐᓗᒍ.',
      referenceImageTooLarge: 'ᑐᑭᓯᒋᐊᕐᕕᐅᔪᖅ ᐊᔾᔨᖓ ᐊᖏᔪᖅ. 16 MB-ᒥᑦ ᐊᑖᓂᒃ ᐊᑐᕐᓗᒍ.',
      referenceImageInvalid: 'ᑐᑭᓯᒋᐊᕐᕕᐅᔪᖅ ᐊᔾᔨᖓ ᑐᑭᓯᔾᔪᑎᖃᓚᐅᙱᑦᑐᖅ. PNG, JPG, WebP, ᐅᕝᕙᓘᓐᓃᑦ GIF ᐆᒃᑐᕆᑦ.',
      adopt: 'ᐊᑐᕐᓗᒍ',
      startOver: 'ᐊᑕᐅᓯᕐᒥᑦ ᐱᒋᐊᕐᓗᒍ',
      hatchRow: (_state, done, total) => `ᑎᑎᖅᑐᒐᖅᐸᓪᓕᐊᔪᖅ ᐊᔾᔨᙳᐊᖅ ${done}, ${total} ᐃᓗᐊᓂ…`
    },
    installTheme: {
      title: 'ᐊᔾᔨᓕᐅᕈᑎ ᐃᓚᒋᐊᕐᓗᒍ…',
      pageTitle: 'ᐊᔾᔨᓕᐅᕈᑎ ᐃᓚᒋᐊᕐᓗᒍ',
      placeholder: 'VS Code Marketplace-ᒥ ᕿᓂᕐᓗᒍ...',
      loading: 'Marketplace-ᒥ ᕿᓂᐅᔪᖅ...',
      error: 'Marketplace-ᒧᑦ ᐃᓯᕋᓱᐊᓚᐅᙱᑦᑐᖅ.',
      empty: 'ᐊᔾᔨᓕᐅᕈᑏᑦ ᓇᓂᔭᐅᓇᓱᐊᓚᐅᙱᑦᑐᑦ.',
      install: 'ᐃᓚᒋᐊᕐᓗᒍ',
      installing: 'ᐃᓚᒋᐊᖅᑎᑦᑎᖅᑐᖅ...',
      installed: 'ᐃᓚᒋᐊᖅᑕᐅᓯᒪᔪᖅ',
      installs: count => `${count} ᐃᓕᔭᐅᔪᑦ`
    },
    settingsFields: 'ᓇᒻᒥᓂᖅᑕᐅᔪᑦ ᐃᓚᖏᑦ',
    mcpServers: 'MCP ᑐᙵᕕᐅᔪᑦ',
    archivedChats: 'ᐊᓯᖏᑦ ᐅᖃᐅᓯᐅᔪᑦ',
    sections: {
      maintenance: 'ᐋᖅᑭᒃᓯᓂᖅ',
      sessions: 'ᐱᓕᕆᐊᖑᔪᑦ',
      system: 'Nalluk',
      usage: 'Atuutiluni'
    },
    sectionDescriptions: {
      maintenance: 'Qaujisarniq, tammaqsimajut, kuratuur amma tuktuqaqsimajut',
      sessions: 'Qinirniq amma aquqniq suliaqnik',
      system: 'Qanuqtuun, allagat amma nalluk pivalliajut',
      usage: 'Token, akik amma pijunnarniq atuutiluni piffissami'
    },
    nav: {
      newChat: {
        title: 'Suliaq nutaaq',
        detail: 'Aallaruk suliaq nutaaq'
      },
      settings: {
        title: 'Qanuqtuurutit',
        detail: 'Qanuqtuuruk OpenAmer qarasaujaq'
      },
      skills: {
        title: 'Pijunnautit',
        detail: 'Pijunnarniq, atuutit amma MCP kivgaqtuit'
      },
      messaging: {
        title: 'Tusaqattarniq',
        detail: 'Naligijauk Telegram, Slack, Discord amma allat'
      },
      artifacts: {
        title: 'Sanavalliajut',
        detail: 'Qimirrukkut sanajautit'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Suliaqnik ilaaliurvik',
        detail: 'Qinirniq, pin amma aquqniq suliaqnik'
      },
      system: {
        title: 'Nalluk ilaaliurvik',
        detail: 'Tumqivik qanuqtuun, allagat, aallaruk/nutaaliuk'
      },
      usage: {
        title: 'Atuinirmut palluq',
        detail: 'Token, aki, amma pijariurnirmut pijarniq'
      }
    },
    providerNavigate: 'Aqqaq',
    providerSessions: 'Sessiyit',
    refresh: 'Nutaaqsaq',
    refreshing: 'Nutaaqsaqtuq...',
    noResults: 'Nassaqanngilaq naammaktuq.',
    pinSession: 'Sessiyi kapijaq',
    unpinSession: 'Sessiyi kapijaili',
    exportSession: 'Sessiyi aullaqti',
    deleteSession: 'Sessiyi piiq',
    noSessions: 'Sessiyit piqanngilaq.',
    gatewayRunning: 'Tukitaunirmut isuqqut suliqtuq',
    gatewayStopped: 'Tukitaunirmut isuqqut nunguqtuq',
    restartGateway: 'Isuqqut aullaqtit',
    gatewayRestartFailed: 'Isuqqut aullaqtit ajurqtuq.',
    updateOpenAmer: 'OpenAmer nutaaqsaq',
    actionRunning: 'suliqtuq',
    actionDone: 'Naiqtuq',
    actionFailed: 'ajurqtuq',
    actionStartedWaiting: 'ᐊᐅᓚᓯᐅᑎ ᐱᒋᐊᓕᖅᑐᖅ, ᖃᓄᐃᓐᓂᖅ ᓂᕆᐅᒃᑐᖅ...',
    loadingStatus: 'ᖃᓄᐃᓐᓂᖅ ᓇᓂᓯᔪᖅ...',
    recentLogs: 'ᒫᓐᓇᐅᔪᓂ ᓇᓗᓇᐃᔭᐅᑏᑦ',
    noLogs: 'ᓇᓗᓇᐃᔭᐅᑏᑦ ᓇᓂᓯᔭᐅᓯᒪᓂᖏᑦ ᓇᓕᐊᖅ.',
    statSessions: 'ᑲᑎᒪᓂᑦ',
    statApiCalls: 'API ᓂᐱᖅᑕᐅᓂᖏᑦ',
    statTokens: 'ᓇᓗᓇᐃᔭᐅᑏᑦ ᐃᓯᐊᕐᓂᖅ/ᐊᓂᔾᔨᓂᖅ',
    statCost: 'ᐊᔾᔨᐅᓂᖅ ᐃᒻᒥᓂᖅ',
    loadingUsage: 'ᐊᑐᕐᓂᖅ ᓇᓂᓯᔪᖅ...',
    retry: 'ᐅᑎᖅᑎᒃ',
    dailyTokens: 'ᖃᐅᑦᓴᒧᑦ ᓇᓗᓇᐃᔭᐅᑏᑦ',
    input: 'ᐃᓯᐊᕐᓂᖅ',
    output: 'ᐊᓂᔾᔨᓂᖅ',
    noDailyActivity: 'ᖃᐅᑦᓴᒧᑦ ᐱᓕᕆᐊᖑᓯᒪᔪᖅ ᐊᑯᓂ.',
    topModels: 'ᓯᕗᓪᓕᖅᐸᐅᔪᑦ ᐊᔾᔨᖑᐊᑦ',
    noModelUsage: 'ᐊᔾᔨᖑᐊᑦ ᐊᑐᖅᑕᐅᓯᒪᓂᖏᑦ ᓇᓕᐊᖅ.',
    topSkills: 'ᓯᕗᓪᓕᖅᐸᐅᔪᑦ ᐱᔪᓐᓇᐅᑏᑦ',
    noSkillActivity: 'ᐱᔪᓐᓇᐅᑎ ᐱᓕᕆᐊᖑᓯᒪᓂᖅ ᓇᓕᐊᖅ.',
    logFile: 'ᓇᓗᓇᐃᔭᐅᑎ ᑎᑎᕋᖅᑕᐅᔪᖅ',
    logLevel: 'ᐊᑯᓂᐅᓂᖅ',
    maintenance: {
      curatorNeverRan: 'Aqpalauqsimanngittuq',
      pause: 'Nippaqtauk',
      resume: 'Ingilillugu',
      runNow: 'Massakkut aqpat',
      memoryData: 'Iqqaumavik tusagaksat',
      memoryDataDesc: 'Ilungiaq iqqaumavik fiilat atuqtaqattumut iliqtauqtut',
      builtinMemory: 'Ilungiaq',
      memoryFile: 'Aajenti iqqaumavinga (MEMORY.md)',
      userFile: 'Atuisiji nauttiqsimajut (USER.md)',
      empty: 'Immaqtuq',
      resetMemory: 'Iqqaumavik aaqqiksuq',
      resetUser: 'Atuisiji nauttiqsimajut aaqqiksuq',
      resetAll: 'Tamarmik aaqqiksuq',
      resetFailed: 'Iqqaumavik aaqqiksuq ajurrutuq',
      running: 'Aqpalluni...',
      viewLog: 'Aaqqiqsimat allagat',
      runOps: 'ᖃᐅᔨᓴᕐᓂᖅ',
      doctor: 'ᓘᒃᑖᖅ ᐊᐅᓚᑦᑎᓗᒍ',
      doctorDesc: 'ᐃᓕᖅᑯᓯᐅᑎ, ᖃᓄᐃᓕᐅᕐᓂᖅ, ᐊᒻᒪ ᑐᓂᔨᐅᑎᑦ ᖃᓄᐃᓐᓂᖏᑦ ᖃᐅᔨᓴᕐᓗᒋᑦ',
      securityAudit: 'ᐊᑦᑕᓇᖅᑐᓕᕆᓂᕐᒧᑦ ᖃᐅᔨᓴᕐᓂᖅ',
      securityAuditDesc: 'ᖃᓄᐃᓕᐅᕐᓂᖅ ᐊᒻᒪ ᐱᓕᕆᔾᔪᑏᑦ ᐊᑦᑕᓇᖅᑐᓄᑦ ᖃᓄᐃᓕᐅᕐᓂᓄᑦ ᖃᐅᔨᓴᕐᓗᒋᑦ',
      backup: 'ᐊᔾᔨᓕᐅᕈᑎ ᓴᖅᑭᑎᑦᑎ',
      backupDesc: 'ᑎᑎᕋᐅᓯᖅᑕᐅᓗᑎᒃ ᖃᓄᐃᓕᐅᕐᓂᖅ, ᐃᖃᐅᒃᑯᑦ, ᐱᓕᕆᔾᔪᑏᑦ, ᐊᒻᒪ ᐱᓕᕆᐊᑦ',
      debugShare: 'ᓇᓗᓇᐃᕆᐊᖅᑎᓂᒃ ᑐᓂᓯᓂᖅ',
      debugShareDesc: 'ᐊᖅᑯᓇᖅᑎᓯᒪᔪᒥᒃ ᐅᓂᒃᑳᖅ + ᐅᓂᒃᑳᓕᐊᓂᒃ ᐅᑎᖅᑎᑦᑎ, ᑐᓂᓯᔪᓐᓇᖅᑐᓂᒃ ᓇᓗᓇᐃᔭᐅᑎᓂᒃ (6 ᐃᑲᕐᕋᓂ ᐃᓇᖏᑲᓐᓂᖅᐸᑦ)',
      debugShareRunning: 'ᓇᓗᓇᐃᕆᐊᖅᑎᓂᒃ ᐅᓂᒃᑳᖅ ᐅᑎᖅᑎᑦᑎᔪᖅ...',
      debugShareLinks: 'ᑐᓂᓯᔪᓐᓇᖅᑐᑦ ᓇᓗᓇᐃᔭᐅᑏᑦ',
      debugShareFailed: 'ᓇᓗᓇᐃᕆᐊᖅᑎᓂᒃ ᑐᓂᓯᓂᖅ ᐱᕐᖁᓯᖅᑐᖅ',
      copyLink: 'ᓇᓗᓇᐃᔭᐅᑎ ᐊᔾᔨᓕᐅᖅᑎ',
      linkCopied: 'ᓇᓗᓇᐃᔭᐅᑎ ᐊᔾᔨᓕᐅᖅᑕᐅᓯᒪᔪᖅ',
      curator: 'ᐱᓕᕆᔾᔪᑎᓂᒃ ᒥᐊᓂᕆᔨ',
      curatorDesc: 'ᐊᖕᒪᓐᓇ ᖃᐅᔨᓴᕐᓂᖅ ᑐᖃᐅᓕᖅᑐᓂᒃ ᐊᐅᓚᑦᑎᔨᓄᑦ ᓴᖅᑭᑎᔪᓂᒃ ᐱᓕᕆᔾᔪᑎᓂᒃ ᓄᖅᑲᖅᑎᑦᑎᔪᖅ',
      curatorPaused: 'ᓄᖅᑲᖓᔪᖅ',
      curatorActive: 'ᐱᓕᕆᔪᖅ',
      curatorDisabled: 'ᐊᑐᖅᑕᐅᔪᓐᓃᖅᑎᑕᐅᓯᒪᔪᖅ',
      curatorLastRun: when => `ᑭᖑᓪᓕᖅᐹᖅ ᐊᐅᓚᑕᐅᔪᖅ ${when}`,
      memoryProvider: name => `ᐊᑐᖅᑕᐅᔪᖅ ᐱᔨᑦᑎᕋᖅᑎ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} ᐲᕐᓗᒍ? ᐅᑎᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᖅ.`,
      resetDone: files => `${files} ᐲᖅᑕᐅᔪᖅ.`,
      actionStarted: name => `${name} ᐱᒋᐊᖅᑐᖅ — ᑎᑎᖅᑲᖁᑎᖏᑦ ᒪᓕᒃᑕᐅᔪᑦ...`,
      actionFailed: name => `${name} ᐱᒋᐊᕈᓐᓇᙱᑦᑐᖅ`
    },
    logSearchPlaceholder: 'ᐅᓂᒃᑳᓂᒃ ᐊᖅᑯᓇᖅᑎᑦᑎ...',
    startInBranch: branch => `ᓄᑖᖅ ᐅᖃᖃᑎᒌᓐᓂᖅ ${branch} ᐃᓗᐊᓂ`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ᐊᑐᖅᑕᐅᔪᑦ ᐱᓕᕆᓐᓇᐃᑦ ${count}`,
    days: count => `${count} ᐅᓪᓗᑦ`,
    actualCost: cost => `ᐊᑐᖅᑕᕕᓂᖅ ${cost}`,
    noUsage: period => `ᐊᑐᖅᑕᐅᓚᐅᙱᑦᑐᖅ ${period} ᐅᓪᓗᓂ ᖄᖏᖅᑐᓂ.`,
    actions: count => `${count} ᐱᓕᕆᐊᑦ`
  },
  messaging: {
    search: 'Apiriivik qinirniq...',
    loading: 'Apiriivik atuqtausimajut ilisaaqtut...',
    loadFailed: 'Apiriivik atuqtausimajut ilisaanngittut',
    states: {
      connected: 'Pigitauqsimajuq',
      connecting: 'ᐃᓚᐅᑎᑦᑎᓂᖅ',
      disabled: 'ᐊᑐᖅᑕᐅᔪᓐᓃᖅᑐᖅ',
      fatal: 'ᐊᑎᖅᐳᖅ',
      gateway_stopped: 'ᑐᓴᐅᑎᑦᑎᓂᖅ ᐃᓚᐅᑎᑦᑎᔪᖅ ᓄᖅᑲᖅᑐᖅ',
      not_configured: 'ᐋᖅᑭᒃᑕᐅᒋᐊᖃᖅᑐᖅ',
      pending_restart: 'ᐱᒋᐊᖅᑎᑦᑎᒋᐊᖃᖅᑐᖅ',
      retrying: 'ᐅᑎᖅᑮᓕᕆᔪᖅ',
      startup_failed: 'ᐱᒋᐊᖅᑎᑦᑎᓂᖅ ᐊᑎᖅᐳᖅ'
    },
    unknown: 'ᓇᓗᓇᐃᒃᑯᑦᑕᐅᙱᑦᑐᖅ',
    hintPendingRestart: 'ᑕᒪᐃᒍᑦ ᐋᖅᑭᒃᑕᐅᓂᖓᓄᑦ, ᓇᓗᓇᐃᒃᑯᑦ ᓴᓂᕐᒥᑦ ᐃᓚᐅᑎᑦᑎᔪᖅ ᐱᒋᐊᖅᑎᑦᑎᒋᐊᖅ.',
    hintGatewayStopped: 'ᐃᓚᐅᑎᑦᑎᓂᕐᒧᑦ, ᓇᓗᓇᐃᒃᑯᑦ ᓴᓂᕐᒥᑦ ᐃᓚᐅᑎᑦᑎᔪᖅ ᐱᒋᐊᖅᑎᑦᑎᒋᐊᖅ.',
    credentialsSet: 'ᓇᓗᓇᐃᒃᑯᑦ ᐋᖅᑭᒃᑕᐅᓯᒪᔪᖅ',
    needsSetup: 'ᐋᖅᑭᒃᑕᐅᒋᐊᖃᖅᑐᖅ',
    gatewayStopped: 'ᑐᓴᐅᑎᑦᑎᓂᖅ ᐃᓚᐅᑎᑦᑎᔪᖅ ᓄᖅᑲᖅᑐᖅ',
    getCredentials: 'ᓇᓗᓇᐃᒃᑯᑦ ᐱᔭᕆᐊᖅᑕᑎᑦ',
    openSetupGuide: 'ᐋᖅᑭᒃᑕᐅᓂᖅ ᐃᑲᔫᑎ ᒪᑐᐃᕐᓗᒍ',
    required: 'ᐱᔭᕆᐊᖃᖅᑐᖅ',
    recommended: 'ᐊᖏᖅᑕᐅᔪᖅ',
    noTokenNeeded: 'ᑕᒪᓐᓇ ᐊᑐᖅᑕᐅᔪᖅ ᐅᕙᓂ ᓇᓗᓇᐃᒃᑯᑦ ᐱᔭᕆᐊᖃᙱᑦᑐᖅ. ᖁᓛᓂ ᐋᖅᑭᒃᑕᐅᓂᖅ ᐃᑲᔫᑎ ᐊᑐᕐᓗᒍ, ᓱᓕ ᐅᕙᓂ ᐊᑐᖅᑕᐅᓕᕐᓗᒍ.',
    enabled: 'ᐊᑐᖅᑕᐅᔪᖅ',
    disabled: 'Atuqpallaanngittuq',
    unsavedChanges: 'Saqqijaqsimanngittut allannguutit',
    saving: 'Saqqijaqtuq...',
    saveChanges: 'Saqqijagit allannguutit',
    saved: 'Saqqijaqsimajuq',
    replaceValue: 'Maannakkut valiut allannguuk',
    openDocs: 'Dokumintit ammaagit',
    restartToApply: 'Una allannguut atuutilaaqtuq gateway-qauqtinnagu.',
    restartToReconnect: 'Nutaat atuiniutit atuutilaaqtut gateway-qauqtinnagu.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot-up token-a',
        help: 'Bot-mik pilakkit @BotFather-mik, kisiani token-nga tunijangit ilaliuk.',
        placeholder: 'Telegram bot-up token-a ilaliuk'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram atuisut ID-it atuqpallaaqtut',
        help: 'Ilaqaqtumik. Numbar-it ID-it comma-mik avunngaqsimajut @userinfobot-mit. Una piqanngikkuni, kinaulli bot-innut DM-aqattaqtuq.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy-p URL-a',
        help: 'Atuqpallaaqtuq network-it Telegram nalunaiqsimajut.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot-up token-a',
        help: 'Application-mik pilakkit Discord Developer Portal-mi, bot-mik ilaliuk, kisiani token-nga ilaliuk.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord atuisut ID-it atuqpallaaqtut',
        help: 'Ilaqaqtumik. Discord atuisut ID-it comma-mik avunngaqsimajut.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ᑭᐅᔾᔪᑎ ᐃᓕᔭᐅᔪᖅ',
        help: 'ᓯᕗᓪᓕᖅ, ᑕᒪᐃᓐᓂ, ᐅᕝᕙᓘᓐᓃᑦ ᓄᖅᑲᖅᑎᑦ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ᐊᑐᖅᑎᓂᒃ ᑕᒪᐃᓐᓂᒃ ᐊᓕᐊᒍᑎᑦ',
        help: 'ᐱᕙᓪᓕᐊᑎᑦᑎᓂᕐᒧᑦ ᑭᓯᐊᓂ. ᓇᓗᓇᐃᖅᑕᐅᓯᒪᑉᐸᑦ, ᑭᓇᐃᓗ ᐅᖃᓕᒪᔪᖅ bot-ᒧᑦ DM-ᖁᔭᐅᓂᖅ ᐊᓕᐊᒍᑎᑦ ᓇᓗᓇᐃᒃᑯᑕᖃᖏᑦᑐᖅ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ ID',
        help: 'ᑕᕐᕋᖅ bot ᓯᕗᓂᒃᓴᕐᒥ ᐅᖃᐅᓯᖅᑕᐅᔪᓂᒃ ᓄᓇᖅᑲᑎᑦᑎᔪᖅ (cron ᖃᓄᐃᓕᐅᕐᓂᖅ, ᐃᖅᑲᐅᒍᑎᑦ).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ ᐊᑎᖓ',
        help: 'ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ ᑕᐃᒎᓯᖓ logs-ᒧᑦ ᐊᒻᒪᓗ status-ᒧᑦ ᓇᓗᓇᐃᔭᐅᔪᖅ.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage ᐊᑐᖅᑎᓂᒃ ᑕᒪᐃᓐᓂᒃ ᐊᓕᐊᒍᑎᑦ',
        help: 'ᓇᓗᓇᐃᖅᑕᐅᓯᒪᑉᐸᑦ, BlueBubbles ᐊᓕᐊᒍᑎᑦ ᓇᓗᓇᐃᒃᑯᑕᖓ ᐊᑐᖅᑕᐅᓂᐊᖏᑦᑐᖅ.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost ᐊᑐᖅᑎᓂᒃ ᑕᒪᐃᓐᓂᒃ ᐊᓕᐊᒍᑎᑦ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ ᐊᑐᖅᑎᓂᒃ ᑕᒪᐃᓐᓂᒃ ᐊᓕᐊᒍᑎᑦ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ',
        help: 'cron-ᑯᑦ ᓄᓇᖅᑲᑎᑦᑎᓂᕐᒧᑦ ᓇᓗᓇᐃᖅᑕᐅᓯᒪᔪᖅ ᑕᕐᕋᖅ ᐅᕝᕙᓘᓐᓃᑦ ᑲᑎᒪᔨᑦ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ᐊᖏᕐᕋᖅ ᑕᕐᕋᖅ ᐊᑎᖓ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot ᑕᐅᑲᓐ',
        help: 'Slack app-ᖅ ᐃᓕᔭᐅᖃᑦᑕᕐᑎᓗᒍ OAuth & Permissions-ᒥᑦ bot ᑕᐅᑲᓐ ᐊᑐᕐᓗᒍ.',
        placeholder: 'Slack bot ᑕᐅᑲᓐ ᒥᒃᓴᕐᓗᒍ'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app ᑕᐅᑲᓐ',
        help: 'Socket Mode-mut piqutigijak app-token aturuk.',
        placeholder: 'Slack app-token iliikkuk'
      },
      SIGNAL_ACCOUNT: {
        help: 'ᓈᐹᖅ ᑎᑎᕋᖅᑕᐅᓯᒪᔪᖅ signal-cli bridge-ᒧᑦ.',
        label: 'Telefoni namba'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal ᐊᑐᖅᑎᑦ ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑐᑦ',
        help: 'ᓄᕙᒌᔭᖅᑕᐅᔪᖅ. Signal ID-ᑦ comma-ᒧᑦ ᐊᕕᒃᑕᐅᓯᒪᔪᑦ.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑎᑦᑎᓗᒍ',
        help: 'automatic-ᒧᑦ ᐃᓂᖃᖅᑎᑕᐅᓯᒪᔪᖅ ᐊᑯᓂᐅᑉ toggle-ᒧᑦ. ᐊᑐᖅᑕᐅᓂᐊᖅᑐᖅ ᓇᓗᓇᐃᖅᓯᒪᙱᑦᑐᖅ.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge ᐊᐅᓚᐅᑎ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp ᐊᑐᖅᑎᑦ ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑐᑦ',
        help: 'ᓄᕙᒌᔭᖅᑕᐅᔪᖅ. phone ᓈᐹᖅᑦ ᐅᕝᕙᓘᓐᓃᑦ WhatsApp ID-ᑦ comma-ᒧᑦ ᐊᕕᒃᑕᐅᓯᒪᔪᑦ.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user ID-t aturniqsaat',
        help: 'Piusuutigijak. Komma-tikutaat Slack user ID-t.'
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Savaagavik URL'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User ID-t aturniqsaat',
        help: 'Piusuutigijak. Komma-tikutaat Mattermost user ID-t.'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'angirvik URL'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix user ID-t aturniqsaat',
        help: 'Piusuutigijak. Komma-tikutaat user ID-t @user:server format-imi.'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST bridge atuqtumik URL-a.',
        label: 'Signal ikajuut URL'
      },
      MATRIX_USER_ID: {
        label: 'Bot atuisup ID-a',
        placeholder: '@openamer:example.org'
      },
      MATTERMOST_TOKEN: {
        label: 'bot-up ilisimaniq'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'iserneq ilisimaniq'
      }
    },
    advanced: count => `ᐳᖅᑐᓂᖅᓴᖅ (${count})`,
    clearField: key => `${key} ᐲᔭᕐᓗᒍ`,
    enableAria: name => `${name} ᐊᑐᕈᓐᓇᖅᑎᓪᓗᒍ`,
    disableAria: name => `${name} ᐊᑐᕈᓐᓇᙱᖅᑎᓪᓗᒍ`,
    platformEnabled: name => `${name} ᐊᑐᕈᓐᓇᖅᑎᑕᐅᔪᖅ`,
    platformDisabled: name => `${name} ᐊᑐᕈᓐᓇᙱᖅᑎᑕᐅᔪᖅ`,
    setupSaved: name => `${name} ᐋᖅᑭᒃᓱᖅᑕᖓ ᑐᖅᑯᖅᑕᐅᔪᖅ`,
    keyCleared: key => `${key} ᐲᖅᑕᐅᔪᖅ`,
    setupUpdated: name => `${name} ᐋᖅᑭᒃᓱᖅᑕᖓ ᓄᑖᙳᖅᑎᑕᐅᔪᖅ.`,
    failedUpdate: name => `ᓄᑖᙳᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᖅ ${name}`,
    failedSave: name => `ᑐᖅᑯᖅᑕᐅᔪᓐᓇᙱᑦᑐᖅ ${name}`,
    failedClear: key => `ᐲᖅᑕᐅᔪᓐᓇᙱᑦᑐᖅ ${key}`,
    platformIntro: {}
  },
  webhooks: {
    deleting: 'ᓂᖅᓴᐃᓂᖅ...',
    deleted: 'Webhook ᓂᖅᓴᐃᔭᐅᓯᒪᔪᖅ',
    deleteTitle: 'Webhook ᓂᖅᓴᐃᑦ',
    deleteDescPrefix: 'ᐅᑯᐊ ᐊᑐᐃᓐᓇᖅ ᐊᑕᐅᓯᖅᑎᕆᔭᐅᓛᖑᔪᖅ',
    deleteDescSuffix: '. ᐅᑯᐊ ᐅᑎᖅᑎᑕᐅᔪᓐᓇᖏᑦᑐᖅ.',
    newSubscription: 'ᐅᓄᖅᑐᖅ ᐱᔭᐅᓂᖅ',
    restarting: 'gateway ᐱᒋᐊᖅᑎᑦᑎᓂᖅ...',
    restartNeeded: 'Webhooks ᐊᑐᐃᓐᓇᐅᔪᑦ, ᑭᓯᐊᓂ gateway ᐱᒋᐊᖅᑎᑕᐅᓗᖕᓂᖅ ᐊᔪᖅᑕᐅᕗᖅ receiver ᐃᑭᐊᖅᑭᕆᐊᖃᕈᓐᓇᖅᓯᒪᖁᓪᓗᒍ.',
    restartGateway: 'gateway ᐱᒋᐊᖅᑎᑦᑎᑦ',
    restartingGateway: 'ᐱᒋᐊᖅᑎᑦᑎᓂᖅ...',
    enabledRestarting: 'Webhooks ᐊᑐᐃᓐᓇᐅᔪᑦ; gateway ᐱᒋᐊᖅᑎᑦᑎᓂᖅ...',
    all: '(ᑕᒪᐃᓐᓂᒃ)',
    deliverOnly: 'ᐊᐃᑦᑕᖅᑎᕆᓂᖅ ᑭᓯᐊᓂ',
    createdTitle: 'ᐱᔭᐅᓂᖅ ᓴᖅᑭᑕᐅᔪᖅ',
    createdSecretHint: 'ᒪᖔᑦ ᑎᑎᕋᕆᐊᖅᑎᑦ ᒫᓐᓇ — ᑕᑯᑦᑎᑕᐅᓂᐊᖅᑐᖅ ᐊᑕᐅᓯᕐᒥ ᑭᓯᐊᓂ.',
    webhookUrl: 'Webhook-ᒧᑦ URL',
    secretOnce: 'ᒪᖔᑦ (ᑕᑯᑦᑎᑕᐅᓂᐊᖅᑐᖅ ᐊᑕᐅᓯᕐᒥ)',
    done: 'ᐃᓱᒪᓗᑎᒃ',
    fieldName: 'ᐊᑎᖅ',
    fieldNamePlaceholder: 'ᓲᕐᓗ github-push',
    search: 'Webhook-ᑦ ᕿᓂᕐᓗᒋᑦ...',
    loading: 'Webhook-ᑦ ᐅᓇᑕᖅᑕᐅᓂᖓ...',
    loadFailed: 'Webhook-ᑦ ᐅᓇᑕᖅᑕᐅᓯᒪᙱᑦᑐᑦ',
    hint: 'Subscription-ᑦ ᐊᓯᔾᔨᖅᑕᐅᓯᒪᔪᑦ hot-reload-ᖅᑕᐅᓗᑎᒃ ᑐᓴᐅᑎᑦᑎᔪᖅ ᐊᐅᓚᓕᖅᑎᑕᐅᓚᐅᖅᑎᓪᓗᒍ. ᐊᑐᖅᑕᐅᔪᓐᓇᙱᑦᑐᑦ subscription-ᑦ ᑐᓂᔭᐅᔪᑦ ᐱᕕᖃᖅᑎᑕᐅᔪᑦ ᓄᖅᑲᖅᑕᐅᔪᑦ.',
    empty: 'Webhook subscription-ᑦ ᓱᓕ ᐱᙳᐊᖅᑕᐅᓯᒪᙱᑦᑐᑦ.',
    disabledTitle: 'Webhook ᑐᓴᐅᑎᑦᑎᔪᖅ ᓄᖅᑲᖅᑕᐅᓯᒪᔪᖅ',
    disabledBody:
      'Webhook-ᑦ ᓇᖕᒥᓂᖅ gateway platform-ᒥᒃ ᐊᑐᖅᑕᐅᔪᑦ. ᐅᕙᓂ ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑎᑦᑎᓗᒋᑦ ᑐᓂᔭᐅᔪᑦ HTTP events ᐱᔪᓐᓇᖅᑎᑦᑎᓗᒋᑦ; chat channels ᐊᑐᖅᑕᐅᓂᐊᖅᑐᑦ ᑭᓯᐊᓂ subscription Telegram, Discord, Slack, ᐅᕝᕙᓘᓐᓃᑦ ᐊᓯᖏᓐᓂᒃ channel-ᒧᑦ ᑐᓂᔭᐅᖅᑎᓪᓗᒍ.',
    enable: 'Webhook-ᑦ ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑎᑦᑎᓗᒋᑦ',
    enabling: 'ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑎᑦᑎᓂᖓ...',
    enableRow: 'ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑎᑦᑎ',
    disableRow: 'ᐊᑐᖅᑕᐅᔪᓐᓇᙱᑦᑎᑦᑎ',
    delete: 'ᑕᖅᑭᕆᓗᒍ',
    fieldDescription: 'ᓇᓗᓇᐃᔭᐅᑎ',
    fieldDescriptionPlaceholder: 'ᐅᑯᐊ ᐅᐃᐳᒃ ᐱᓕᕆᐊᖅᐳᖅ (ᐊᑕᐅᓯᕐᓗᒍ)',
    fieldEvents: 'ᐱᓕᕆᐊᖑᔪᑦ',
    fieldEventsPlaceholder: 'ᑲᒥᐊᑦᑕᐅᓯᒪᔪᑦ, ᑕᒪᐃᓐᓄᑦ ᐃᓗᐊᓂ ᓇᓕᒧᒌᓐᓂᐊᕐᓗᒍ',
    fieldSkills: 'ᐱᔪᓐᓇᐅᑎᑦ',
    fieldSkillsPlaceholder: 'ᑲᒥᐊᑦᑕᐅᓯᒪᔪᑦ ᐱᔪᓐᓇᐅᑎᑦ ᐊᑎᖏᑦ (ᐊᑕᐅᓯᕐᓗᒍ)',
    fieldDeliver: 'ᑐᐃᓐᓇᕆᐊᖅᑎᑦᑎᕕᒃ',
    fieldDeliverOnly: 'ᐳᐃᓚᑦ ᐊᑕᐅᓯᖅ ᑐᐃᓐᓇᕆᐊᖅᑎᑦᑎᓗᒍ',
    fieldPrompt: 'ᐊᐱᖅᑯᑎ',
    fieldPromptPlaceholder: 'ᑐᑭᒧᐊᒃᑎᑦᑎᔪᑦ ᐊᔾᔨᓐᒧᑦ ᐅᑯᐊ ᐅᐃᐳᒃ ᐱᓕᕆᐊᖅᑎᑕᐅᖅᑎᓪᓗᒍ (ᐊᑕᐅᓯᕐᓗᒍ)',
    nameRequired: 'ᐊᑎ ᐊᔪᕐᓇᖅᑐᖅ',
    create: 'ᓴᕿᑎᑦ',
    creating: 'ᓴᕿᑎᑦᑎᓂᖅ...',
    created: 'ᓴᕿᑎᑕᐅᓯᒪᔪᖅ',
    copy: 'ᐊᔾᔨᒋᐊᕐᓗᒍ',
    deliverOptions: {
      log: 'ᑎᑎᕋᖅᓯᒪᔪᑦ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ᐃᒥᐊᓕ',
      github_comment: 'GitHub uqautaujaq'
    },
    subscriptions: (count: number) => `ᐊᑎᓕᐅᖅᓯᒪᓃᑦ (${count})`,
    enabled: (name: string) => `ᐊᑐᖅᑕᐅᔪᓐᓇᖅᑐᖅ: "${name}"`,
    disabled: (name: string) => `ᐊᑐᕈᓐᓇᖏᑦᑐᖅ: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ᐲᔭᕈᓐᓇᓚᐅᖏᑦᑐᖅ`,
    toggleFailed: (name: string) => `"${name}" ᓄᑖᙳᕆᐊᕈᓐᓇᓚᐅᖏᑦᑐᖅ`,
    restartFailed: (detail: string) => `ᐃᓯᕐᕕᒃ ᐱᒋᐊᖅᑎᒃᑲᓐᓂᕈᓐᓇᓚᐅᖏᑦᑐᖅ${detail}`,
    createFailed: (detail: string) => `ᓴᓇᕈᓐᓇᓚᐅᖏᑦᑐᖅ: ${detail}`
  },
  profiles: {
    renameMenu: 'ᐊᑎᖅᓯᐅᖅᓯᒋᑦ…',
    editSoul: 'SOUL.md ᓇᓕᐊᒃᓴᖅ…',
    copySetup: 'ᐋᖅᑭᒃᑕᐅᓂᖓ ᑲᑎᖅᓱᖅᓯᒍᑎ',
    copying: 'ᑲᑎᖅᓱᖅᓯᔪᖅ...',
    modelLabel: 'ᒪᑕᐅᔾᔪᑎ',
    skillsLabel: 'ᓇᓕᐊᒃᓴᔾᔪᑏᑦ',
    notSet: 'ᐋᖅᑭᒃᑕᐅᓯᒪᙱᑦᑐᖅ',
    soulDesc: 'ᓄᑖᖑᔪᖅ ᑐᑭᓯᒋᐊᕈᑎ ᐊᒻᒪ ᐃᓄᐃᑦ ᐅᖃᐅᓯᖏᑦ ᐅᓇ ᐊᔾᔨᖓᓂ ᐃᓚᒋᔭᐅᓯᒪᔪᑦ.',
    soulOptional: 'ᐃᓚᒋᔭᐅᔪᓐᓇᖅᑐᖅ',
    soulPlaceholderCloned: 'ᐊᔾᔨᓕᕆᔭᐅᓯᒪᔪᖅ',
    soulPlaceholderEmpty: 'ᐃᒫᖅ',
    unsavedChanges: 'ᓴᓂᐅᓯᒪᙱᑦᑐᑦ ᐋᖅᑭᒃᑕᐅᓂᑦ',
    loadingSoul: 'SOUL.md ᐅᓇᑕᖅᑐᖅ...',
    emptySoul: 'SOUL.md ᐃᒫᖅ — ᐃᓄᐃᑦ ᐅᖃᐅᓯᖏᑦ ᑎᑎᕋᕐᓂᐊᖅ...',
    saving: 'ᓴᓂᐅᓯᔪᖅ...',
    saveSoul: 'SOUL.md ᓴᓂᐅᓯᒍᑎ',
    deleteTitle: 'ᐊᔾᔨᖓ ᐲᖅᓯᒍᑎ?',
    deleteDescPrefix: 'ᐅᓇ ᐲᖅᓯᓂᐊᖅᑐᖅ',
    deleteDescMid: 'ᐊᒻᒪ ᓄᐃᑦᓯᓂᐊᖅᑐᖅ',
    deleteDescSuffix: 'ᑎᑎᕋᖅᓯᒪᔪᑦ ᐃᓂᖓ. ᐅᓇ ᐅᑎᖅᑎᑕᐅᔪᓐᓇᙱᑦᑐᖅ.',
    deleting: 'ᓂᖏᑦᑕᐅᔪᖅ...',
    createDesc: 'ᐳᕈᐸᐃᓪᑦ ᓇᒻᒥᓂᖅ OpenAmer ᐊᕙᑎᖏᑦ: ᐊᕕᑦᑐᖅ ᑕᐅᓴᐃᔾᔪᑎ, ᐱᔪᓐᓇᐅᑏᑦ, SOUL.md.',
    nameLabel: 'ᐊᑎᖅ',
    cloneFrom: 'ᐊᔾᔨᓕᐅᕐᕕᐅᔪᖅ',
    cloneFromNone: 'ᐃᓄᐃᓐᓇᖅ (ᐃᓕᓴᐃᔨᖅᑐᖅ)',
    cloneFromDesc: 'ᑕᐅᓴᐃᔾᔪᑎ, ᐱᔪᓐᓇᐅᑏᑦ, SOUL.md-ᓪᓗ ᑲᐱᐊᖅᑕᐅᔪᑦ ᓂᕈᐊᖅᑕᐅᔪᒥᑦ ᐊᔾᔨᓕᐅᕐᕕᐅᔪᒥᑦ ᐳᕈᐸᐃᓪᒥᑦ.',
    cloneFromDefault: 'ᐊᔾᔨᓕᐅᕐᕕᐅᔪᖅ ᓇᓕᒧᒌᒃᑐᖅ',
    cloneFromDefaultDesc: 'ᑕᐅᓴᐃᔾᔪᑎ, ᐱᔪᓐᓇᐅᑏᑦ, SOUL.md-ᓪᓗ ᑲᐱᐊᖅᑕᐅᔪᑦ ᓇᓕᒧᒌᒃᑐᖅ ᐳᕈᐸᐃᓪᓕᑦ.',
    nameRequired: 'ᐊᑎᖅ ᐱᖁᔭᐅᔪᖅ.',
    creating: 'ᓴᓇᔪᖅ...',
    createAction: 'ᐳᕈᐸᐃᓪ ᓴᓇᓗᒍ',
    renameTitle: 'ᐳᕈᐸᐃᓪ ᐊᑎᖅᑕᐅᓗᒍ',
    renameDescPrefix: 'ᐊᑎᖅᑕᐅᓂᖅ ᓄᑖᖑᓕᖅᑎᑦᑎᔪᖅ ᐳᕈᐸᐃᓪ ᑎᑎᕋᐅᔾᔨᕕᖓᓂ ᐊᒻᒪᓗ ᐊᑐᖅᑕᐅᔪᑦ script-ᑦ ᐃᓚᖏᑦ',
    renameDescSuffix: '.',
    newNameLabel: 'ᓄᑖᖅ ᐊᑎᖅ',
    renaming: 'ᐊᑎᖅᑕᐅᔪᖅ...',
    created: 'ᐳᕈᐸᐃᓪ ᓴᓇᔭᐅᔪᖅ',
    renamed: 'ᐳᕈᐸᐃᓪ ᐊᑎᖅᑕᐅᔪᖅ',
    deleted: 'ᐳᕈᐸᐃᓪ ᓂᖏᑦᑕᐅᔪᖅ',
    setupCopied: 'ᐋᖅᑭᒃᓯᒪᔪᖅ command ᑲᐱᐊᖅᑕᐅᔪᖅ',
    soulSaved: 'SOUL.md ᓴᐃᒻᒪᑎᑕᐅᓯᒪᔪᖅ',
    failedLoad: 'ᐃᓕᖅᑯᓯᐅᑏᑦ ᓴᕕᕋᔭᒃᑯᕕᓂᖏᑦ ᐊᔪᙱᑦᑐᖅ',
    failedDelete: 'ᐃᓕᖅᑯᓯᐅᑦ ᐱᑕᖃᙱᑦᑎᑦᑎᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    failedCopy: 'ᐱᕙᓪᓕᐊᑎᑦᑎᓂᕐᒧᑦ ᐊᖏᕈᑎ ᐊᔾᔨᒋᐊᖅᑕᐅᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    failedLoadSoul: 'SOUL.md ᓴᕕᕋᔭᒃᑯᕕᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    failedSaveSoul: 'SOUL.md ᓴᐃᒻᒪᑎᑦᑎᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    failedCreate: 'ᐃᓕᖅᑯᓯᐅᑦ ᓴᓇᔭᐅᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    failedRename: 'ᐃᓕᖅᑯᓯᐅᑦ ᐊᑎᖓ ᐊᓯᔾᔨᓂᖅ ᐊᔪᙱᑦᑐᖅ',
    close: 'Pruufilat matujagit',
    nameHint: 'Naammaktut titirausit, nalluat, hyphenit, underscoret. Aallartittuq titirausirmik nalluarmilluunniit.',
    title: 'Pruufilat',
    search: 'Pruufilat qinirhit...',
    loading: 'Pruufilat ikiurtittaujut...',
    newProfile: 'Pruufilaq nutaaq',
    allProfiles: 'Pruufilat tamaasa',
    showAllProfiles: 'Pruufilat tamaasa takutikkit',
    manageProfiles: 'Pruufilat aqukkit…',
    color: 'Misaq…',
    autoColor: 'Nammineq',
    noProfiles: 'Pruufilat maanna piqanngittut.',
    selectPrompt: 'Pruufilarmik nalliguk takuniaruk ilitturusinga.',
    refresh: 'Pruufilat upattitikkit',
    refreshing: 'Pruufilat upattittaujut',
    default: 'nalliutitaq',
    env: 'avatangiq',
    defaultBadge: 'Nalliutitaq',
    rename: 'Atilliuq',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} ᐊᑐᓕᕈᒃ`,
    actionsFor: name => `${name} ᐱᓕᕆᔾᔪᑎᖏᑦ`,
    colorFor: name => `${name} ᑕᖅᓴᖓ`,
    setColor: color => `ᑕᖅᓴᖅ ${color} ᐋᖅᑭᒍᒃ`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ᐅᓇ ᐊᑐᖅᑎᐅᑉ ᓇᓗᓇᐃᒃᑯᑕᖓᑕ ᐊᐅᓚᑦᑎᔾᔪᑎᖓᑕ ᑎᓕᐅᕈᑎᖓ / ᐃᓅᓯᓕᐊᖓ.
ᐃᓗᓕᖃᖅᑎᓐᓇᒍ ᕿᒪᒍᒃ ${mode} ᐊᐅᓪᓚᖅᑳᕈᑎᖓ ᐊᑐᖁᓪᓗᒍ.`,
    invalidName: hint => `ᐊᑎᖅ ᐊᑐᙱᑦᑐᖅ. ${hint}`
  },
  cron: {
    close: 'cron ᒪᑐᐃᕐᓂᖅ',
    title: 'ᐸᖅᑭᑕᐅᓯᒪᔪᑦ ᐊᖅᑮᑏᑦ',
    search: 'cron ᐊᖅᑮᑏᑦ ᕿᓂᕐᓂᖅ...',
    loading: 'cron ᐊᖅᑮᑏᑦ ᓴᕕᕋᔭᒃᑯᕕᓂᖏᑦ...',
    states: {
      enabled: 'ᐊᑐᐃᓐᓇᑕᐅᓯᒪᔪᖅ',
      scheduled: 'ᐸᖅᑭᑕᐅᓯᒪᔪᖅ',
      running: 'ᐊᐅᓚᓯᒪᔪᖅ',
      paused: 'ᓄᖅᑲᖅᑎᑕᐅᓯᒪᔪᖅ',
      disabled: 'ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
      error: 'ᑕᒻᒪᕆᒃ',
      completed: 'ᐱᔭᕇᕐᓯᒪᔪᖅ'
    },
    deliveryLabels: {
      local: 'ᐅᑯᐊ ᖃᕆᑕᐅᔭᐅᑉ ᐃᑭᐊᖓ',
      email: 'ᐃᒥᐊᓕᒃ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'ᓄᕕᐊᖅ',
      '1': 'ᐊᑐᕐᓗᒃ',
      '2': 'ᒪᕐᕉᒃ',
      '3': 'ᐱᖓᓱᑦ',
      '4': 'ᓯᑕᒪᑦ',
      '5': 'ᑕᓪᓕᒪᑦ',
      '6': 'ᐊᕐᕕᓂᖅ',
      '7': 'ᓄᓇᕐᔪᐊᖅ'
    },
    topOfHour: 'ᐊᑕᐅᓯᖅᑐᒥ ᐃᑲᕐᕕᐅᑉ ᓯᕗᓪᓕᖓᓂ',
    newCron: 'ᓄᑖᖅ cron',
    emptyDescNew: 'cron ᐃᓕᔭᐅᓯᒪᔪᒥᒃ ᐊᑐᖅᖢᑎᒃ ᐊᐱᖅᑯᑎᒥᒃ ᐸᐃᑕᓗᒍ. OpenAmer ᐊᐅᓚᑦᑎᓂᐊᖅᐳᖅ ᐊᒻᒪ ᓂᕈᐊᖅᑕᐅᓯᒪᔪᒥᒃ ᓴᖅᑭᔮᖅᑎᓗᒍ.',
    emptyDescSearch: 'ᐊᓂᒍᐃᓂᖅᓴᒥᒃ ᕿᓂᐅᔪᒥᒃ ᐊᑐᕆᐊᖅᑎᒋᓗᒍ',
    emptyTitleNew: 'ᓱᒋᐊᓕᒃ ᐊᑐᓕᖅᑕᐅᓯᒪᔪᑦ ᐱᔭᐅᔪᑦ',
    emptyTitleSearch: 'ᐊᔾᔨᖃᖏᑦᑐᖅ',
    last: 'ᑭᖑᓪᓕᖅ:',
    next: 'ᑕᐃᒪᙵᖅ:',
    noRuns: 'ᓱᒋᐊᓕᒃ ᐊᐅᓚᑦᑎᓯᒪᔪᑦ',
    manage: 'ᐊᕙᑎᓕᕆᓂᖅ',
    showRuns: 'ᐊᐅᓚᑦᑎᓯᒪᔪᑦ ᓴᖅᑭᔮᖅᑎᑦᑎ',
    hideRuns: 'ᐊᐅᓚᑦᑎᓯᒪᔪᑦ ᐃᓗᓐᓇᖅᑎᑦᑎ',
    runHistory: 'ᐊᐅᓚᑦᑎᓯᒪᔪᑦ ᐅᓂᒃᑳᖅ',
    actionsTitle: 'cron ᐱᔭᐅᔪᑦ ᐊᐅᓚᑦᑎᔾᔪᑎᑦ',
    resume: 'cron ᐱᒋᐊᖅᑎᓐᓇᒍ',
    pause: 'cron ᓄᖅᑲᐅᑎᑦᓯ',
    resumeTitle: 'ᐱᒋᐊᖅᑎᓐᓇᒍ',
    pauseTitle: 'ᓄᖅᑲᐅᑎᑦᓯ',
    triggerNow: 'ᒫᓐᓇᐅᔪᖅ ᐱᒋᐊᖅᑎᑦ',
    edit: 'cron ᐋᖅᑭᒃᑎ',
    deleteTitle: 'cron ᐱᒋᐊᖅᑕᐅᓂᖅ ᓄᖅᑲᖅᑎᑦ?',
    deleteDescPrefix: 'ᐅᓇ ᓄᖅᑲᖅᑎᓛᖅᑐᖅ',
    deleteDescSuffix: 'ᑕᑕᐅᓐᓇᒥ. ᒫᓐᓇᐅᔪᖅ ᐱᒋᐊᖅᑎᑦᓯᓂᖅ ᓄᖅᑲᖅᑎᑕᐅᓂᐊᖅᑐᖅ.',
    deleting: 'ᓄᖅᑲᖅᑎᑦᓯᓂᖅ...',
    resumed: 'cron ᐱᒋᐊᖅᑎᓐᓇᖅᐳᖅ',
    paused: 'cron ᓄᖅᑲᐅᑎᑦᓯᓯᒪᔪᖅ',
    triggered: 'cron ᐱᒋᐊᖅᑎᑕᐅᓯᒪᔪᖅ',
    deleted: 'cron ᓄᖅᑲᖅᑎᑕᐅᓯᒪᔪᖅ',
    created: 'cron ᓴᖅᑭᑕᐅᓯᒪᔪᖅ',
    updated: 'cron ᐋᖅᑭᒃᑕᐅᓯᒪᔪᖅ',
    failedLoad: 'cron ᐱᒋᐊᖅᑕᐅᓂᖏᑦ ᐅᑉᐸᓪᓕᐊᑎᑦᓯᔪᓐᓃᖅᐳᖅ',
    failedUpdate: 'cron ᐱᒋᐊᖅᑕᐅᓂᖅ ᐋᖅᑭᒃᑕᐅᔪᓐᓃᖅᐳᖅ',
    failedTrigger: 'cron ᐱᒋᐊᖅᑕᐅᓂᖅ ᐱᒋᐊᖅᑎᑦᓯᔪᓐᓃᖅᐳᖅ',
    failedDelete: 'cron ᐱᒋᐊᖅᑕᐅᓂᖅ ᓄᖅᑲᖅᑎᑦᓯᔪᓐᓃᖅᐳᖅ',
    failedSave: 'Cron suliaq saliitqiqinngittuq',
    editTitle: 'Cron suliaq allannguut',
    createTitle: 'Cron suliaq nutaaq',
    editDesc: 'Pivalliq, apiqquq, nasiivik allannguut. Allangnuutit tunuliaq qanittumi atuutissaaq.',
    createDesc:
      'Apiqquq pivalliguk namminiq aturtaqullugu. Cron atuqausimik atauttikkut nalunaikkutamik "qulit tallimat minutit atuinnarummik".',
    nameLabel: 'Atiq',
    namePlaceholder: 'Ullaakkut nalliuttuq',
    promptLabel: 'Apiqquq',
    promptPlaceholder: 'Naatsuuq Slack-mit takuganngitkakka, emailimut 5 nalliuttut nasiuguk...',
    frequencyLabel: 'Qanuit',
    deliverLabel: 'Nasiutivik',
    deliverNeedsHomeChannel: 'Aangirrami agguaq sivulliguuk',
    modelLabel: 'Ilitturvik',
    modelDefault: 'Nalliuttuq (ilitturvik tamanut)',
    customScheduleLabel: 'Pivalliq namminiq',
    customPlaceholder: '0 9 * * * tauq sulliviit 9 ullaakkut',
    customHint: 'Cron alligusinga, tauq apiqquut "ataasinngurmi atuinnarummik" tauq "sulliviit 9 ullaakkut".',
    optional: 'Namminiq',
    promptRequired: 'Apiqquq pisariaqaqtuq.',
    promptScheduleRequired: 'Apiqquq pivallillu pisariaqaqtut.',
    scheduleRequired: 'Sivunirmik pisariaqarpoq.',
    scriptOnlyEditHint: 'Skriptikkut suliaq (AI apqutikangit). Suliaq id:',
    saveChanges: 'Allannguutit unikkaagit',
    createAction: 'Cron-mik piliriaq',
    tabs: {
      jobs: 'Suliat',
      blueprints: 'Upalungaijautit'
    },
    blueprints: {
      tab: 'Upalungaijautit',
      startFrom: 'Aallarnermiit',
      custom: 'Nammineq',
      subtitle: 'Ingerlatit piulimait',
      dialogDesc: 'Paasissutissat ilaliutillugit sivunirlugu.',
      scheduleIt: 'Sivunirlugu',
      scheduling: 'Sivunirniq...',
      scheduled: 'Upalungaijaut sivunirniq',
      loading: 'Upalungaijautit ikkunniq...',
      failedLoad: 'Upalungaijautit ikkunniq ajurput',
      emptyTitle: 'Upalungaijautit atuutilaakkaat',
      emptyDesc: 'Ingerlatit upalungaijautit una backend-mi atuutilaakkaat.'
    },
    scheduleLabels: {
      daily: 'ᐅᓪᓗᖓᓕᒫᖅ',
      weekdays: 'ᐱᓇᓱᐊᕐᕕᐅᔪᑦ ᐅᓪᓗᐃᑦ',
      weekly: 'ᓴᑦᑕᒪᖓᓕᒫᖅ',
      monthly: 'ᑕᖅᑭᖓᓕᒫᖅ',
      hourly: 'ᐃᑲᕐᕋᖓᓕᒫᖅ',
      'every-15-minutes': '15-ᒥᓂᑦᑕᖓᓕᒫᖅ',
      custom: 'ᓇᖕᒥᓂᖅ'
    },
    scheduleHints: {
      daily: 'ᐅᓪᓗᖓᓕᒫᖅ 9:00 AM',
      weekdays: 'ᐊᑐᕐᓗᒃ–ᑕᓪᓕᒥᐅᖅ 9:00 AM',
      weekly: 'ᐊᑐᕐᓗᖓᓕᒫᖅ 9:00 AM',
      monthly: 'ᑕᖅᑭᖓᓕᒫᖅ ᓯᕗᓪᓕᖅᐹ ᐅᓪᓗᖅ 9:00 AM',
      hourly: 'ᐃᑲᕐᕋᖓᓕᒫᖅ ᓯᕗᓪᓕᖅᐸᐅᔪᖅ',
      'every-15-minutes': '15-ᒥᓂᑦᑕᖓᓕᒫᖅ',
      custom: 'Cron ᑎᑎᕋᐅᓯᖅ ᐅᖃᐅᓯᓪᓘᓐᓃᑦ'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ᐅᓪᓗᖅ ${value}`,
    everyDayAt: time => `ᖃᐅᑕᒫᑦ ${time}ᒥ`,
    weekdaysAt: time => `ᓴᓇᓐᓇᓂ ${time}ᒥ`,
    everyDayOfWeekAt: (day, time) => `ᑕᒪᐃᓐᓂ ${day} ${time}ᒥ`,
    monthlyOnDayAt: (dayOfMonth, time) => `ᑕᖅᑭᑕᒫᑦ ᐅᓪᓗᖓᓂ ${dayOfMonth} ${time}ᒥ`,
    everyHourAt: minute => `ᐃᑲᕐᕋᑕᒫᑦ :${minute}`,
    actionsFor: title => `ᐱᓕᕆᔾᔪᑏᑦ ${title}ᒧᑦ`,
    runOk: 'ᐱᐅᓯᒋᐊᖅ',
    runFailed: 'ᐱᒃᑯᑎᓚᐅᖅᓯᒪᔪᖅ'
  },
  artifacts: {
    search: 'Artefaktit qinirniq...',
    refresh: 'Artefaktit nutaaqqipkillugit',
    refreshing: 'Sanajaujut nutarqiliqtit',
    indexing: 'Qanittunik sessaun sanajaujunik nalunaikkutiliq',
    tabAll: 'Tamarmik',
    tabImages: 'Ajjiliurutingit',
    tabFiles: 'Fiilat',
    tabLinks: 'Liŋkit',
    noArtifactsTitle: 'Sanajaujut nassaunngittut',
    noArtifactsDesc: 'Sessaunit piqauttitillugit, piqautit ajjiliurutingit fiilallu piqautit uvani takussaaq.',
    failedLoad: 'Sanajaujut ikkunniqarnngitut',
    openFailed: 'Matsaarniq naammakainngit',
    itemsImage: 'ajjiliurutingit',
    itemsLink: 'liŋkit',
    itemsFile: 'fiilat',
    itemsGeneric: 'pigit',
    zero: 'ᕿᒥᕐᕕᒃ',
    colTitleLink: 'Liŋkup taigaa',
    colTitleFile: 'Ati',
    colTitleDefault: 'Taigaa / ati',
    colLocationLink: 'URL',
    colLocationFile: 'Aqqut',
    colLocationDefault: 'ᐃᓂᒃᓴᖅ',
    colSession: 'ᑲᑎᒪᓂᖅ',
    kindImage: 'ᐊᔾᔨᖅ',
    kindFile: 'ᑎᑎᕋᖅᑕᐅᔪᖅ',
    kindLink: 'ᑲᓱᖅᑕᐅᔪᖅ',
    chat: 'ᓈᓚᐅᖅᑎᑦᑎᓂᖅ',
    copyUrl: 'URL ᑲᑎᖅᓱᖅ',
    copyPath: 'ᐊᖅᑯᑦ ᑲᑎᖅᓱᖅ',
    rangeOf: (start, end, total) => `${start}-${end} ᑲᑎᓪᓗᒋᑦ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} ᒪᒃᐱᒐᖓᓄᑦ ${page} ᓅᓪᓗᑎᑦ`
  },
  sidebar: {
    nav: {
      'new-session': 'ᓄᑖᖅ ᑲᑎᒪᓂᖅ',
      skills: 'ᐱᔪᓐᓇᐅᑎᑦ',
      messaging: 'ᑎᑎᕋᐅᑎᓂᖅ',
      artifacts: 'ᓴᕿᔮᑦᑕᐅᔪᑦ'
    },
    searchAria: 'ᑲᑎᒪᓂᑦ ᕿᓂᖅ',
    searchPlaceholder: 'ᑲᑎᒪᓂᑦ ᕿᓂᖅ…',
    clearSearch: 'ᕿᓂᕐᓂᖅ ᓴᐃᒻᒪᑎᑦ',
    results: 'ᕿᓂᖅᑕᐅᔪᑦ',
    pinned: 'ᑲᑐᔾᔨᔪᑦ',
    sessions: 'ᑲᑎᒪᓂᑦ',
    cronJobs: 'Cron ᐱᓕᕆᐊᑦ',
    groupAriaGrouped: 'ᑲᑎᒪᓂᑦ ᐊᑕᐅᓯᖅ ᑎᑎᕋᖅᓯᒪᔪᖅ ᓇᓗᓇᐃᔭᖅ',
    groupAriaUngrouped: 'Suliaqatigiit suliarvikkut katittit',
    showProjects: 'Piliriit takutit',
    showSessions: 'Suliaqatigiit takutit',
    groupTitleGrouped: 'Suliaqatigiit avittit',
    groupTitleUngrouped: 'Suliarvikkut katittit',
    allPinned: 'Tamarmik uvani qilugtaqtut. Uqaqatigiimik qilugtaqunngit nuutaaqtunut takutit.',
    shiftClickHint: 'Shift-click uqaqatigiimik qilugtaq',
    noWorkspace: 'Suliarvikpiit',
    noProject: 'Piliriqpiit',
    projectEmpty: 'Suliaqatigiit piit',
    noSessions: 'Suliaqatigiit piit',
    projects: {
      sectionLabel: 'Piliriit',
      newButton: 'Piliriq nutaaq',
      createTitle: 'Piliriq nutaaq',
      createDesc: 'Suliarvimik atiqitit ammalu ataasiq naqitit atait ilalit.',
      renameTitle: 'Piliriq atiqitit',
      addFolderTitle: 'Naqimik ilalit',
      namePlaceholder: 'assu. Skunkworks',
      foldersLabel: 'Naqitit',
      ideaLabel: 'Isuma',
      ideaPlaceholder: 'ᐅᑯᐊ ᐱᓕᕆᐊᖅ ᒥᒃᓵᓄᖅ? (IDEA.md ᐃᓗᒍ ᓴᖅᑭᑕᐅᓯᒪᔪᖅ)',
      ideaGenerate: 'ᐃᓱᒪᒋᔭᖅ ᓴᖅᑭᑎᑦ',
      ideaGenerating: 'ᓴᖅᑭᑎᕆᔪᖅ…',
      ideaShuffle: 'ᐊᔾᔨᒋᐊᕈᑏᑦ ᐊᓯᐊᒍᑦ',
      noFolders: 'ᓱᓕ ᐊᑐᐃᓐᓇᐅᔪᑦ ᐃᓚᒋᐊᕐᓇᓯᒪᙱᑦᑐᑦ.',
      addFolder: 'ᐊᑐᐃᓐᓇᐅᔪᖅ ᐃᓚᒋᐊᕐᓗᒍ',
      primaryBadge: 'ᓯᕗᓪᓕᖅ',
      removeFolder: 'ᐲᔭᖅ',
      create: 'ᓴᖅᑭᑦ',
      menu: 'ᐱᓕᕆᐊᖅ ᐊᐅᓚᑦᑎᔾᔪᑏᑦ',
      menuRename: 'ᐊᑎᖅᓱᖅ',
      menuAppearance: 'ᐊᔾᔨᓕᐅᕐᓂᖅ',
      noColor: 'ᐊᔾᔨᖃᙱᑦᑐᖅ',
      menuAddFolder: 'ᐊᑐᐃᓐᓇᐅᔪᖅ ᐃᓚᒋᐊᕐᓗᒍ',
      menuSetActive: 'ᐱᔪᓐᓇᖅᑐᒥᒃ ᐊᑐᕐᓗᒍ',
      menuDelete: 'ᐲᔭᖅ',
      reveal: 'ᐊᑐᐃᓐᓇᐅᔪᒥ ᑕᑯᓐᓇᕐᓗᒍ',
      copyPath: 'ᐊᖅᑯᑎ ᐋᔩᖅᓯᓗᒍ',
      removeFromSidebar: 'ᓵᐃᑦᐸᕐᒥᑦ ᐃᔨᖅᓴᐃᓗᒍ',
      createFailed: 'ᐱᓕᕆᐊᖅ ᓴᖅᑭᑎᑦᓯᙱᑦᑐᖅ',
      staleBackend:
        'OpenAmer backend ᓄᑖᙳᖅᑎᑦᑎᓗᒍ ᐱᓕᕆᐊᓕᐅᕈᑎᓐᓂᒃ — backend ᐅᓄᖅᑐᒥᒃ ᐅᑎᖅᑮᓐᓂᖅᓴᐅᔪᖅ ᑖᓐᓇ desktop app-ᒥᒃ (Settings → Updates → Backend).',
      deleteConfirm: 'ᑖᓐᓇ ᐲᔭᖅᑎᑦᑎᔪᖅ ᐱᓕᕆᐊᖅ ᓴᓂᕐᕙᖅᑕᐅᓯᒪᔪᖅ OpenAmer-ᒥ. Files, git repos, worktrees ᐊᓯᒃᓯᓇᙱᑦᑐᑦ.',
      startWork: 'ᓄᑖᖅ worktree',
      newWorktreeTitle: 'ᓄᑖᖅ worktree',
      newWorktreeDesc: 'ᑖᓐᓇ worktree-ᒧᑦ ᐊᒃᓱᖅ ᐃᓕᔭᐅᓂᖓ.',
      branchPlaceholder: 'ᐆᑦᑑᑎᒋᓗᒍ my-feature',
      baseBranchPlaceholder: 'ᕿᓂᕐᓗᒋᑦ ᐊᒃᓱᐃᑦ…',
      baseBranchNone: 'ᐊᒃᓱᐃᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ',
      startWorkFailed: 'worktree ᓴᓇᔭᐅᔪᓐᓃᖅᑐᖅ',
      convertBranch: 'ᐊᒃᓱᖅ ᐊᓯᐊᙳᖅᑎᓗᒍ…',
      convertBranchTitle: 'ᐊᒃᓱᖅ ᐊᓯᐊᙳᖅᑎᓗᒍ',
      convertBranchDesc: 'ᒪᑐᐃᖓᓗᒋᑦ ᓇᐅᑦᑖᖅᑕᐅᓯᒪᔪᑦ ᐊᒃᓱᐃᑦ, ᐅᕝᕙᓘᓐᓃᑦ worktree ᓴᓇᓗᒍ ᐊᒃᓱᕐᒧᑦ ᓇᓕᒧᒌᙱᑦᑐᒧᑦ.',
      convertBranchPlaceholder: 'ᕿᓂᕐᓗᒋᑦ ᐊᒃᓱᐃᑦ…',
      convertBranchInstead: 'ᐊᒃᓱᖅ ᐱᔭᐅᓯᒪᔪᖅ ᐊᓯᐊᙳᖅᑎᓗᒍ',
      branchOpenExisting: 'ᒪᑐᐃᖓᑦ',
      branchSwitchHome: 'ᐊᓯᐊᙳᖅᑎᑦᑎ ᐊᖏᕐᕋᖅ',
      branchCreateWorktree: 'ᓄᑖᖅ worktree',
      branchesLoading: 'ᐊᒃᓱᐃᑦ ᓇᐅᑦᑖᖅᑎᑦᑎᔪᑦ…',
      noBranches: 'ᐊᒃᓱᐃᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ',
      removeWorktree: 'worktree ᐲᔭᖅᑎᓗᒍ',
      removeWorktreeFailed: 'Worktree-mik piijaisinnaanngittuq (asiijjutit nalunaiqsimanngittut?)',
      removeWorktreeConfirm:
        'Git-mit piijait (worktree-mik piijaippaa; branch-qaijaaq), imaluunniit lane sidebar-mit saimmatititsiuk worktree disk-miititsiuk.',
      removeWorktreeDirty:
        'Una worktree asiijjutinik nalunaiqsimanngittunik qaqtuq. Sangijumik piijait (asiijjutit piijait), imaluunniit lane saimmatititsiuk disk-mut.',
      forceRemove: 'Sangijumik piijai',
      back: 'Pilirianit tamainit',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ᒪᑐᐃᕐᓗᒍ`,
      reorder: label => `${label} ᑐᑭᓕᕇᒃᑎᒃᑲᓐᓂᕐᓗᒍ`,
      toggle: label => `${label} ᐊᑐᕐᓂᖏᑦ ᓴᖅᑭᓪᓗᒋᑦ/ᐃᔨᕐᓗᒋᑦ`
    },
    loading: 'Usinngaaq…',
    loadMore: 'Alla usinngaaq',
    row: {
      pin: 'Attaq',
      unpin: 'Attaqunngit',
      copyId: 'ID katit',
      export: 'Silataq',
      branchFrom: 'Akiriaq',
      rename: 'Atiqsaq',
      archive: 'Arkiv',
      newWindow: 'Nutaaq igalaaq',
      hideTabBar: 'Tab bar saimmatit',
      openInNewTab: 'Nutaaq tab-mi matu',
      openInSplit: 'Split-mi matu',
      copyIdFailed: 'Session ID katisuuqattaqtuq',
      sessionActions: 'Session aulattijit',
      renamed: 'ᐊᑎᖓ ᓄᑖᖑᑎᑕᐅᓯᒪᔪᖅ',
      renameFailed: 'ᐊᑎᖓ ᓄᑖᖑᑎᑕᐅᔪᓐᓇᙱᑦᑐᖅ',
      renameTitle: 'ᓴᐃᔅᐊᓐ ᐊᑎᓕᐅᕆᓂᖅ',
      renameDesc: 'ᑕᒪᓐᓇ ᐅᖃᐅᓯᖅᑕᐅᓂᖅ ᐃᓕᔭᐅᔪᓐᓇᖅᑐᒥᒃ ᑕᐃᔭᐅᓯᖓᓂᒃ. ᐊᑐᐃᓐᓇᐅᓗᓂ ᐲᔭᕐᓗᒍ.',
      untitledPlaceholder: 'ᑕᐃᔭᐅᓯᖃᙱᑦᑐᖅ ᓴᐃᔅᐊᓐ',
      ageNow: 'ᒫᓐᓇ',
      ageDay: 'ᐅ',
      ageHour: 'ᐃ',
      ageMin: 'ᒥ',
      sessionRunning: 'Session aqummatuq',
      needsInput: 'Tunijjutit pisariaqaqtut',
      waitingForAnswer: 'Kiujjutinik utaqqiniq',
      finishedUnread: 'Naammaktuq — naammagijaunngittuq',
      backgroundRunning: 'Tunugijjami suliaq aqummatuq',
      actionsFor: title => `ᐱᓕᕆᐊᒃᓴᑦ ${title}`,
      handoffOrigin: platform => `ᑐᓂᔭᐅᔪᖅ ᐅᕙᙵᑦ ${platform}`,
      ownedByProfile: profile => `ᐃᓕᓴᕆᔭᐅᔾᔪᑎᑦ: ${profile}`,
      untitledChat: id => `ᐅᖃᖃᑎᒌᓐᓂᖅ ${id}`
    },
    dateDivider: {
      today: 'ᐅᓪᓗᒥ ᓱᓕ',
      yesterday: 'ᐃᑉᐱᖅᓯᐊᖅ',
      thisWeek: 'ᑕᒪᓐᓇ ᐱᓇᓱᐊᕈᓯᖅ ᓱᓕ',
      lastWeek: 'ᐱᓇᓱᐊᕈᓯᖅ ᐊᓂᒍᖅᑐᖅ',
      thisMonth: 'ᑕᒪᓐᓇ ᑕᖅᑭᖅ ᓱᓕ'
    },
    noMatch: query => `ᐊᑐᕐᓃᑦ “${query}”ᒧᑦ ᓇᓕᒧᑦᑐᖃᙱᓚᑦ.`,
    newSessionIn: label => `ᓄᑖᖅ ᐊᑐᕐᓂᖅ ${label}ᒥ`,
    showMoreIn: (count, label) => `${count} ᐊᒻᒪᒃᑲᓐᓂᖏᑦ ᓴᖅᑭᓪᓗᒋᑦ ${label}ᒥ`,
    loadCount: step => `${step} ᐊᒻᒪᒃᑲᓐᓂᖏᑦ ᐅᓯᓕᕐᓗᒋᑦ`
  },
  composer: {
    placeholderStarting: 'OpenAmer ᐱᒋᐊᖅᑎᑦᑎᔪᖅ...',
    placeholderReconnecting: 'OpenAmer-mut ᐅᑎᖅᑎᑦᑎᔪᖅ…',
    placeholderFollowUp: 'ᑭᖑᓂᐊᒍᑦ ᑐᓂᓗᒍ',
    startVoice: 'ᓂᐱᒃᑯᑦ ᐅᖃᑎᒌᓂᖅ ᐱᒋᐊᖅᑎᑦ',
    queueMessage: 'ᑎᑎᖅᑲᖅ ᑐᕌᕈᑎᓗᒍ',
    steer: 'ᒫᓐᓇᐅᔪᖅ ᐊᐅᓚᓂᖅ ᑲᒪᒋᓗᒍ',
    stop: 'ᓄᖅᑲᖅ',
    send: 'ᑐᓂᓗᒍ',
    speaking: 'ᐅᖃᖅᑐᖅ',
    transcribing: 'ᑎᑎᕋᖅᑎᑦᑎᔪᖅ',
    thinking: 'ᐃᓱᒪᔪᖅ',
    muted: 'ᓂᐱᖅᑎᑕᐅᓯᒪᔪᖅ',
    listening: 'ᓈᓚᐅᑦᑎᔪᖅ',
    muteMic: 'ᓂᐱᓐᓂᐊᕐᕕᒃ ᓂᐱᖅᑎᑦ',
    unmuteMic: 'ᓂᐱᓐᓂᐊᕐᕕᒃ ᐅᖃᕈᓐᓇᖅᑎᑦ',
    stopListening: 'ᓈᓚᐅᑦᑎᓂᖅ ᓄᖅᑲᖅᑎᑦ ᐊᒻᒪᓗ ᑐᓂᓗᒍ',
    stopShort: 'ᓄᖅᑲᖅ',
    endConversation: 'ᓂᐱᒃᑯᑦ ᐅᖃᑎᒌᓂᖅ ᐃᓱᓕᑦᑎᑦ',
    endShort: 'ᐃᓱᓕᑦᑎᑦ',
    stopDictation: 'ᑎᑎᕋᖅᑎᑦᑎᓂᖅ ᓄᖅᑲᖅᑎᑦ',
    transcribingDictation: 'Nipimik oqaasertaiyiniq titiraqtaujuq',
    voiceDictation: 'Nipimik oqaasertaiyiniq',
    speakReplies: 'Kiunnganik nippitigut uqalugit',
    stopSpeakingReplies: 'Kiunnganik nippitigut uqalungit',
    lookupLoading: 'Qinauqsimaniq…',
    lookupNoMatches: 'Nassaqsimanngitsoq.',
    lookupTry: 'Misaaruk',
    lookupOr: 'imaluunniit',
    commonCommands: 'Atuqtauvaktut ajjiliurutiit',
    hotkeys: 'Hotkiit',
    helpFooter: 'Tamainik paneelimik maturaa · backspace maturuk',
    commandDescs: {
      '/help': 'ajjiliurutiit tamait + hotkiit',
      '/clear': 'Nutarmik aturnirmik aallartiit',
      '/resume': 'Kingulliup aturnirmik ingerlaqqik',
      '/details': 'Titiraqsimamik takutittiniq aqaqhai',
      '/copy': 'Kuupiq toqqukkut imaluunniit kingulliq ikayuqti upalungaijautaa',
      '/quit': 'openamer-mit aniguk'
    },
    hotkeyDescs: {
      'composer.mention': 'Ilitturutiit fayliit, qutuut, urls, git',
      'composer.slash': 'slash ajjiliurutiit pilaata',
      'composer.help': 'Una sukkaq ikayuut (delete maturuk)',
      'composer.sendNewline': 'nassiuguk · Shift+Enter nutaamut iluliamut',
      'composer.sendQueued': 'tunuliaq sammititaq tumi nassiuguk',
      'keybinds.openPanel': 'tamait naqittautit ikinngutit',
      'composer.cancel': 'matuijaaq popover · nangit aqsaaq',
      'composer.history': 'tumirliq popover / qanutuinirmik'
    },
    attachUrlTitle: 'ilaliut URL-mik',
    attachUrlDesc: 'OpenAmer qinngaijuq makpigaaq ilaliugaa tamatuma tumiup tungaanut',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ilaliut tamait URL, soorlu',
    attach: 'ilaliut',
    attachmentOnly: 'ilaliutikkut kisimi tumi',
    emptyTurn: 'tumi imaittuq',
    editingInComposer: 'composer-mi aaqqissuineq',
    editingQueuedInComposer: 'composer-mi sammititaq tumi aaqqissuineq',
    queueEdit: 'aaqqissuijaaq',
    queueSendNext: 'tunuliaq',
    queueSend: 'nassiuguk',
    queueDelete: 'piiq',
    queueResume: 'taissumani',
    queueResumeTip: 'nangititaq nangitikkut — taissumani nassiuguk sammititat tumit',
    snippetsTitle: 'Apiqqujjut titiqqat',
    snippetsDesc: 'Niruaq pigiarviusumik apiqqujjut ilaliuqtiup iluani.',
    dropFiles: 'Nasiq titiqqat ilaliuqinirmut',
    dropSession: 'Nasiq una uqaqatigiik ilaliuqinirmut',
    snippets: {
      codeReview: {
        label: 'Qarasaujarmik qaujisarniq',
        description:
          'Qaujisarniq maanna asijjirniq uutirusimajunik, ilaliqpalliaqqaarnik, amma piqatigiqaqtunik qaujisautinik.',
        text: 'Qaujisarniq una tammarniqsaurianik, uutirusimajunik, amma piqatigiqaqtunik qaujisautinik.'
      },
      implementationPlan: {
        label: 'Piliurniq parnaut',
        description: 'Nalunaijaq piliaksaq qarasaujarmik atuinnaruq, asijjirniq kisutuqaq.',
        text: 'Piliurniq parnaut naittuq qarasaujarmik asijjirniq.'
      },
      explainThis: {
        label: 'Nalunaijaruk una',
        description: 'Nalunaijaq qanoq niruaqtaq qarasaujaq pijjutiqaqtut, amma atuqatigiik pimmariujunik titiqqanik.',
        text: 'Nalunaijaruk qanoq una pijjutiqaqtut, amma takujautiguk pimmariujunik titiqqanik.'
      }
    },
    queueStuckTitle: 'ᑭᖑᓕᕐᓂᐊᖅᑐᖅ ᑐᑭᓯᒃᓴᖅ ᐊᔪᖅᑕᐅᓯᒪᙱᑦᑐᖅ',
    queueStuckBody: 'ᑭᖑᓕᕐᓂᐊᖅᑐᖅ ᐊᐅᓚᐅᑎ ᐊᔪᖅᑕᐅᔪᓐᓇᙱᓚᖅ. ᐃᓚᖓᔪᖅ ᑭᖑᓕᕐᓂᐊᖅᑐᖅ — ᐊᔪᖅᑕᐅᕙᓪᓕᐊᒋᐊᖅ.',
    previewUnavailable: 'ᓇᐃᑦᑐᕆᐊᖅ ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
    dictating: 'ᐅᖃᐅᓯᕆᓂᖅ',
    preparingAudio: 'ᓂᐱᒃᓴᖅ ᐸᕐᓇᐅᑎᓪᓗᒍ',
    speakingResponse: 'ᑭᐅᔾᔪᑎᒥᒃ ᐅᖃᖅᑐᖅ',
    readingAloud: 'ᓂᐱᒃᓴᒥᒃ ᐅᖃᓕᒫᓂᖅ',
    themeSuggestions: 'ᖃᕆᑕᐅᔭᖅ ᐊᔾᔨᓕᐅᕆᓂᕐᒧᑦ ᐃᓱᒪᒃᓴᐃᔾᔪᑏᑦ',
    noMatchingThemes: 'ᐊᔾᔨᒌᙱᑦᑐᑦ ᐊᔾᔨᖑᔭᙱᑦᑐᑦ.',
    themeTryPre: 'ᐅᒃᐱᕆᒃ',
    themeTryPost: '.',
    attachLabel: 'ᐃᓚᓕᐅᑎ',
    files: 'ᐃᓚᒃᓴᐃᑦ…',
    folder: 'ᐃᓚᒃᓴᓕᕆᔾᔪᑦ…',
    images: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᑦ…',
    pasteImage: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᖅ ᐃᓚᓕᐅᑎᓗᒍ',
    promptSnippets: 'ᐱᒋᐊᕐᓂᕆᔾᔪᑏᑦ…',
    tipPre: 'ᐃᓕᖁᔭᖅ: ᑎᑎᕋᕐᓗᒍ',
    tipPost: 'ᐃᓚᒃᓴᓄᑦ ᓇᓗᓇᐃᖅᑕᐅᔾᔪᓯᖅ ᐃᓗᐊᓂ.',
    message: 'ᑐᓴᕋᔭᐅᑎ',
    url: 'URL…',
    wakingProfile: profile => `ᐃᖅᑯᒪᓕᖅᑎᑦᑎᔪᖅ ${profile}…`,
    newSessionPlaceholders: [
      'ᑭᓱᒥᒃ ᓴᓇᓂᐊᖅᐱᑕ?',
      'ᐱᓕᕆᐊᒃᓴᒥᒃ ᑐᓂᓗᒍ OpenAmer',
      'ᑭᓱᒥᒃ ᐃᓱᒪᕕᑦ?',
      'ᐱᔭᕆᐊᖃᖅᑕᑎᑦ ᐅᖃᐅᓯᕆᒃᑭᑦ',
      'ᑭᓱᒥᒃ ᐱᓕᕆᔭᕆᐊᖃᖅᐱᑕ?',
      'ᑭᓱᑐᐃᓐᓇᒥᒃ ᐊᐱᕆᒋᑦ',
      'ᑐᕌᒐᖃᕐᓗᑎᑦ ᐱᒋᐊᕆᑦ'
    ],
    followUpPlaceholders: [
      'ᑭᖑᓪᓕᕐᒥᒃ ᓇᒃᓯᐅᔾᔨᒋᑦ',
      'ᑐᑭᓯᒋᐊᕈᑎᓂᒃ ᐃᓚᓯᒋᑦ',
      'ᑐᒃᓯᕋᐅᑎᑦ ᐱᐅᓯᒋᐊᕐᓗᒍ',
      'ᑭᓱ ᑭᖑᓪᓕᐅᕙ?',
      'ᑲᔪᓯᑎᒍᒃ',
      'ᓱᓕ ᐱᕙᓪᓕᐊᑎᒍᒃ',
      'ᐋᖅᑭᒋᐊᕐᓗᒍ ᑲᔪᓯᓗᑎᓘᓐᓃᑦ'
    ],
    queued: count => `${count} ᐅᑕᖅᑭᔪᖅ`,
    queuedPaused: count => `${count} ᐅᑕᖅᑭᔪᖅ — ᓄᖅᑲᖓᔪᖅ`,
    attachments: count => `${count} ᐃᓚᒍᑕᖅ${count === 1 ? '' : 's'}`,
    previewLabel: label => `ᑕᑯᒋᐊᕐᓗᒍ ${label}`,
    couldNotPreview: label => `ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᐅᑎᑦᑎᔪᓐᓇᙱᑦᑐᖅ ${label}`,
    removeAttachment: label => `ᐲᕐᓗᒍ ${label}`,
    promptLab: {
      title: 'ᐱ prompting ᓚᐹ',
      description: 'ᐄᕈᑎᑐᐃᓐᓇᖅ, ᑐᑭᓯᓇᖅᑐᓂᒃ ᓇᓂⵔᓗᒍ, ᐅᕝᕙᓘᓐᓃᑦ ᐱ prompting ᑦᑎᓐᓂᒃ ᓴᐳᑎᑦᑎᓗᒍ.',
      searchPlaceholder: 'ᓇᓂᒍᑎᑦ ᐱ prompting ᓂᒃ',
      saved: 'ᓴᐳᑎᑕᐅᓯᒪᔪᑦ ᐱ prompting ᓂᒃ',
      savedEmpty: 'ᓴᐳᑎᑕᐅᓯᒪᔪᑦ ᐱ prompting ᓂᒃ ᐊᑕᐅᓯᒪᔪᑦ',
      topicsTitle: 'ᑐᑭᓯᓇᖅᑐᑦ',
      showLess: 'ᐱᐅᒥᒃ ᑕᑯᒃᓴᐃᓗᒍ',
      showMore: 'ᐱᐅᒥᒃ ᑕᑯᒃᓴᐃᓗᒍ',
      filterAll: 'ᑕᒪᐃᓐᓂᒃ',
      filterCore: 'OpenAmer',
      filterOwn: 'Piga',
      empty: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᓇᓂᒍᑎᑦ ᐊᑕᐅᓯᒪᔪᑦ',
      emptyHint: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᐱᒋᐊᖅᓗᒍ ᐅᕝᕙᓘᓐᓃᑦ ᐄᕈᑎᑐᐃᓐᓇᖅᑐᓂᒃ ᓴᐳᑎᑦᑎᓗᒍ.',
      newPrompt: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᐱᒋᐊᖅᓗᒍ',
      newPromptTitle: 'ᐊᑎ',
      newPromptBody: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᑎᑎᕋᖅᓗᒍ [placeholders]',
      savePrompt: 'ᓴᐳᑎᑦᑎᓗᒍ ᐱ prompting',
      cancelPrompt: 'ᐋᖅᑭᒃᓴᐃᓗᒍ',
      bookmark: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᓴᐳᑎᑦᑎᓗᒍ',
      unsavePrompt: 'ᓴᐳᑎᑕᐅᓯᒪᔪᓂᒃ ᑲᓂᐊᓗᒍ',
      removePrompt: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᑲᓂᐊᓗᒍ',
      suggestedByCore: 'OpenAmer ᐅᓂᒃᑲᓴᖅᑐᑦ',
      createdByYou: 'ᐱᒋᐊᖅᑕᐅᓯᒪᔪᑦ ᐱ prompting ᑦᑎᓐᓂᒃ',
      insertHint: 'ᐱ prompting ᑦᑎᓐᓂᒃ ᑎᑎᕋᖅᑐᑎᒃ ᓴᐳᑎᑦᑎᓗᒍ',
      topics: {
        analyze: 'ᐱᐅᒥᒃ ᑕᑯᒃᓴᐃᓗᒍ',
        ask: 'ᐊᐱᕆᑦ',
        assist: 'ᐃᑲᔪᕆᑦ',
        followUp: 'ᐊ seguimiento',
        code: 'ᑯᖑᑦ',
        create: 'ᓴᓇᕆᑦ',
        edit: 'ᐱᐊᖅᑐᖅᑐᖅ',
        learn: 'ᐃᓕᓐᓂᐊᕆᑦ',
        optimize: 'ᐱᐅᓯᒋᑦ',
        personalize: 'ᐱᐅᑎᑦᑎᕆᑦ',
        prepare: 'ᐱᓕᑦᑐᖅᑐᖅ',
        troubleshoot: 'ᐱᔭᕆᑦ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] ᐊᓂᒻᓂᖅ ᐊᑐᖅᑎᓪᓗᒍ AI-ᒥᒃ ᐊᑐᖅᑎᓪᓗᒍ ᐊᒻᒪ ᐊᑐᖅᑎᓪᓗᒍ ᐃᒻᒥᓂᒃ: ᐱᐅᔪᑦ, ᐊᑕᐅᔪᑦ, ᐊᒻᒪ ᖃᓄᐃᓕᐅᕈᑎ ᐱᐅᔪᖅ ᖃᓄᐃᓕᐅᕈᑎᓄᑦ.',
          title: 'Recover a broken state'
        },
        'compare-options': {
          body: '[Option A] ᐊᒻᒪ [Option B] ᐱᐅᔪᓂᒃ ᐊᒻᒪ ᐱᐅᙱᔪᓂᒃ [project] ᓴᓇᕈᑎᓂᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᑦ, ᐊᒻᒪ ᐊᓯᐊᓂᒃ ᐱᐅᔪᓂᒃ ᑐᓂᓯᑦ.',
          title: 'Recover a broken state'
        },
        'compare-history': {
          body: '[projects or approaches] ᖃᓄᐃᑦᑐᑦ ᐱᓕᕆᓚᐅᖅᑐᑦ [time range] ᐊᓂᎸᐃᑦ, ᐊᒻᒪ ᐃᓕᓐᓂᐊᕈᑎᓂᒃ ᓴᓇᕆᑦ.',
          title: 'Recover a broken state'
        },
        'summarize-differences': {
          body: '[tool 1] ᐊᒻᒪ [tool 2] ᐱᔾᔪᑎᓂᒃ [use case] ᑕmarshalNᓇᐃᑦᑐᑎᒃ: ᐱᔪᑦ, ᐊᑭᓕᒐᑦ, ᐱᓕᕆᓂᒃ, ᑭᓯᐊᓂᒃ.',
          title: 'Tool ᐱᔾᔪᑎᓂᒃ ᓴᓇᕆᑦ'
        },
        'root-cause': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ᐱᒋᐊᕈᑎᓂᒃ ᓴᓇᕆᑦ'
        },
        'measure-claim': {
          body: 'ᑐᓂᓯᕈᑎᕋ [claim]. ᖃᓄᐃᑦᑐᑦ ᓴᓇᕈᑎᓂᒃ ᐱᔭᕆᑦ, ᐊᒻᒪ ᑐᓂᓯᕈᑎᓂᒃ ᓴᓇᕆᑦ.',
          title: 'ᑐᓂᓯᕈᑎᓂᒃ ᓴᓇᕈᑎᒧᑦ ᓴᓇᕆᑦ'
        },
        'clarify-scope': {
          body: '[task] ᐱᒋᐊᕈᑎᒧᑦ, ᐊᑕᐅᑦᑕᐃᑦ ᐱᒋᐊᕈᑎᓂᒃ ᐊᐱᕆᑦ ᐊᒻᒪ ᓴᓇᕈᑎᓂᒃ ᐱᐅᓯᒋᑦ.',
          title: 'ᐱᒋᐊᕈᑎᒧᑦ ᐊᐱᕆᑦ'
        },
        'challenge-assumptions': {
          body: 'ᖃᐅᔨᒪᔪᓂᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐸལᓇᖅᑐᓂᒃ [area]. ᓴᓇᓗᒍ ᖃᐅᔨᒪᔭᐅᔪᑦ ᐊᒻᒪ ఊᑲᒃᓴᐃᑦ.',
          title: 'ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐃᓱᒪᒋᔭᑦ ᐃᑎᔪᑦ'
        },
        'whats-missing': {
          body: 'ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ [goal]? ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐊᐃᑦᑐᑦ ᓴᐳᑎᑦ, ᐃᓱᒫᒐᐃᑦ ᐊᒻᒪ ᐱശᑕᐅᔪᑦ.',
          title: 'ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ'
        },
        'decision-record': {
          body: 'ᑎᑎᕋᐃᓗᒍ ᐃᓱᒪᓕᐅᕈᑎ [decision]: ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ, ᐱᓕᒻᒪᑕᐅᔪᑦ, ᓂᕈᐊᕈᑎ, ᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᑎᑎᕋᐃᓗᒍ ᐃᓱᒪᓕᐅᕈᑎ'
        },
        'second-opinion': {
          body: 'ᐱᓕᒻᒪᑕᐅᔪᓂᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ [plan or code]. ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ?',
          title: 'ᐱᓕᒻᒪᑕᐅᔪᓂᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ'
        },
        'plan-my-day': {
          body: 'ᓴᓇᓗᒍ ᐱᓕᒻᒪᑕᐅᔪᑦ ᐱᓕᕆᐊᑦ ᐊᒻᒪ ᓂᕈᐊᓗᒍ ᐱᓕᕆᐊᑦ ᐱᑎᒍᑦ ᐅᓪᓗᒥ, ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᐸལᓇᐃᓗᒍ ᐅᓪᓗᒥ'
        },
        'summarize-thread': {
          body: 'ᑐᑭᓯᓇᐃᓗᒍ ᐅᖃᓪᓚᒃᑐᑎᑦ: ᐃᓱᒪᓕᐅᕈᑎᑦ, ᐊᐱᕆᔭᐅᔪᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ. 150 ᐃᑎᔪᒥᒃ.',
          title: 'ᑐᑭᓯᓇᐃᓗᒍ ᐅᖃᓪᓚᒃᑐᑎᑦ'
        },
        'draft-reply': {
          body: 'ᑎᑎᕋᐃᓗᒍ ᑭᐅᑎ [message]: ᐱᑎᒍᑦ, ᑐᑭᓯᓇᐃᓗᒍ. ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐱᓕᒻᒪᑕᐅᔪᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᑎᑎᕋᐃᓗᒍ ᑭᐅᑎ'
        },
        checklist: {
          body: 'ᓴᓇᓗᒍ [goal] ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐱᓕᕆᐊᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᓴᓇᓗᒍ ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐱᓕᕆᐊᑦ'
        },
        'meeting-notes': {
          body: 'ᓴᓇᓗᒍ ᑎᑎᕋᖅᑕᐅᔪᑦ ᐱᓕᕆᐊᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᑎᑎᕋᖅᑕᐅᔪᑦ ᐱᓕᕆᐊᑦ'
        },
        'resume-work': {
          body: 'ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐱᓕᕆᐊᑦ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ, ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ ᐊᒻᒪ ᐱᓕᕆᐊᑦ ᐱᑎᒍᑦ.',
          title: 'ᐱᒋᐊᖅᓗᒍ ᐱᓕᕆᐊᑦ'
        },
        'find-open-todos': {
          body: 'ᓴᓇᓗᒍ ᐱᓕᕆᐊᑦ TODO, FIXME ᐊᒻᒪ ᐱᓕᕆᐊᑦ ᐃᑎᔪᑦ, ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᐱᓕᒻᒪᑕᐅᔪᑦ.',
          title: 'ᓴᓇᓗᒍ ᐱᓕᕆᐊᑦ ᐃᑎᔪᑦ'
        },
        'recap-session': {
          body: 'ᑐᑭᓯᓇᐃᓗᒍ ᐱᓕᕆᐊᑦ [topic]: ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ, ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ ᐊᒻᒪ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ.',
          title: 'ᑐᑭᓯᓇᐃᓗᒍ ᐱᓕᕆᐊᑦ'
        },
        'catch-up-changes': {
          body: 'ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᖃᓄᐃᑉᐱᐊᖅᑐᐃᒍᓐᓇᖅᑕᐅᔪᖅ [date or commit] ᐊᒻᒪ ᓴᓇᓗᒍ ᐱᓕᒻᒪᑕᐅᔪᑦ.',
          title: 'ᐊᓯᐅⵔᑐᑎᑕᐅᔪᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ'
        },
        'restore-context': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ [task] ᒥᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᐅᑕᒫᑦ ᐊᐅᓚᔪᓂᒃ ᐊᒻᒪ ᑎᑎᕋᖅᓯᒪᔪᓂᒃ: ᖃᓄᐃᓕᐅᖅᑐᑦ, ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᐊᒻᒪ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᓴᖅᑭᑎᑦᑎᔪᖅ'
        },
        'code-review': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᓯᐅⵔᑐᑎᑕᐅᔪᓂᒃ ᖃᐅᑕᒫᑦ ᐊᐅᓚᔪᓂᒃ ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ. ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ. ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ.',
          title: 'ᑯᖑᖑᑎᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ'
        },
        'implementation-plan': {
          body: 'ᑎᑎᕋᖅᑐᖅ ᐸᕐᓇᐃᓂᒃ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᓂᒃ ᑯᖑᖑᑎᓂᒃ ᐱᒋᐊᖅᑎᓪᓗᒍ: ᑎᑎᕋᖅᓯᒪᔪᑦ, ᐊᓯᐅⵔᑐᑎᑕᐅᔪᑦ, ᐱᔭᐅᔪᑦ, ᐊᒻᒪ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᐸᕐᓇᐃᓂᒃ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᓂᒃ'
        },
        'explain-this': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑐᑦ ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᑎᑎᕋᖅᓯᒪᔪᓂᒃ: ᐱᒋᐊᖅᑎᓪᓗᒍ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᐅᓚᔪᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᑯᖑᖑᑎᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ'
        },
        'write-tests': {
          body: 'ᑎᑎᕋᖅᑐᖅ ᐱᔭᐅᔪᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᓯᐅⵔᑐᑎᑕᐅᔪᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ. ᐊᐅᓚᑦᑎᔪᑦ ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᐱᔭᐅᔪᓂᒃ ᑎᑎᕋᖅᑐᖅ'
        },
        'find-bug': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ [symptom] ᒥᒃ. ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᐱᔭᐅᔪᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ'
        },
        'tighten-diff': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᓯᐅⵔᑐᑎᑕᐅᔪᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ. ᑎᑎᕋᖅᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᐊᓯᐅⵔᑐᑎᑕᐅᔪᓂᒃ ᑐᑭᓯᓇᓱᒃᑐᖅ'
        },
        'scaffold-feature': {
          body: 'ᐸᕐᓇᐃᓂᒃ [feature] ᒥᒃ: ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᐅᓚᔪᓂᒃ, ᐱᒋᐊᖅᑎᓪᓗᒍ, ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᑎᑎᕋᖅᓯᒪᔪᑦ. ᑎᑎᕋᖅᑐᖅ ᑎᑎᕋᖅᓯᒪᔪᓂᒃ.',
          title: 'ᐸᕐᓇᐃᓂᒃ ᐱᒋᐊᖅᑎᓪᓗᒍ'
        },
        'write-readme': {
          body: 'ᑎᑎᕋᖅᑐᖅ README ᒥᒃ ᐱᒋᐊᖅᑎᓪᓗᒍ: ᖃᓄᐃᓕᐅᖅᑐᑦ, ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐊᐅᓚᔪᓂᒃ, ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'README ᑎᑎᕋᖅᑐᖅ'
        },
        'api-endpoint': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ [resource] ᒥᒃ: ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᐅᓚᔪᓂᒃ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ. ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᐱᒋᐊᖅᑎᓪᓗᒍ'
        },
        'ui-component': {
          body: 'ᐸᕐᓇᐃᓂᒃ [component] ᒥᒃ: ᑐᑭᓯᓇᓱᒃᑐᖅ ᐊᐅᓚᔪᓂᒃ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ, ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᐊᒻᒪ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'UI ᐸᕐᓇᐃᓂᒃ'
        },
        'sample-data': {
          body: 'ᑐᑭᓯᓇᓱᒃᑐᖅ [entity] ᒥᒃ: 20 ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᓱᒃᑐᖅ ᖃᓄᐃᓕᐅᖅᑕᐅᔪᑦ ᐱᔭᐅᔪᑦ.',
          title: 'ᑐᑭᓯᓇᓱᒃᑐᖅ ᓴᖅᑭᑎᑦᑎᔪᖅ'
        },
        'rename-across': {
          body: 'ᐊᓯᐊᖅᓴᓗᒍ [old name] ᐅᕝᕙᖓ [new name] ᑕᒫᑦ ᐊᑐᖅᑕᐅᔪᓂ, ᐱᓇᓱᐊᕈᑎᓂ, ᑎᑎᕋᖅᑕᐅᔪᓂ ᐊᒻᒪ ᐋᖅᑭᒃᓯᒪᔪᓂ. ᑕᑯᒃᓴᐃᓗᒍ ᓯᕗᓂᐊᒍᑎ ᐊᓯᐊᖅᓴᓂᒃ.',
          title: 'ᐊᓯᐊᖅᓴᓗᒍ ᑕᒫᑦ ᑎᑎᕋᖅᑕᐅᔪᓂ'
        },
        'extract-function': {
          body: 'ᐊᓯᐊᖅᓴᓗᒍ [block] ᐊᒻᒪ ᓴᓇᓗᒍ ᐱᓇᓱᐊᕈᑎ ᐊᑎᖃᖅᑐ ᐱᓇᓱᐊᕈᑎᖃᖅᑐᓂ. ᐊᔾᔨᒋᔭᐅᔪᒥᒃ ᓴᓇᓗᒍ ᐊᒻᒪ ᐅᖃᓗᒍ ᖃᖓ ᐊᑎᖓ ᑐᑭᖓ ᑐᑭᓯᓇᖅᑐᖅ.',
          title: 'ᓴᓇᓗᒍ ᐱᓇᓱᐊᕈᑎ'
        },
        'migrate-api': {
          body: 'ᐊᓯᐊᖅᓴᓗᒍ [call site] ᐅᕝᕙᖓ [new API]. ᑕᑯᒃᓴᐃᓗᒍ ᑕᒫᑦ ᐊᔾᔨᒋᔭᐅᙱᑦᑐᓂ ᐊᒻᒪ ᐱᓇᓱᐊᕈᑎᖃᖅᑐᓂ ᑕᒫᑦ.',
          title: 'ᐊᓯᐊᖅᓴᓗᒍ API ᓄᑖᒧᑦ'
        },
        'update-deps': {
          body: 'ᐊᓯᐊᖅᓴᓗᒍ [dependency] ᓄᑖᒧᑦ ᐊᑐᖅᑕᐅᔪᒧᑦ, ᐱᓇᓱᐊᕈᑎᓂ ᓴᓇᓗᒍ, ᐊᒻᒪ ᐅᖃᓗᒍ ᖃᖓ ᐱᔭᐅᙱᑦᑐᖅ ᐊᒻᒪ ᖃᓄᐃᓕᖓᓂᒃ ᐋᖅᑭᒃᓯᒪᔪᖅ.',
          title: 'ᐊᓯᐊᖅᓴᓗᒍ ᐊᑐᖅᑕᐅᔪᑦ'
        },
        'format-pass': {
          body: 'ᐊᑐᖅᓴᓗᒍ formatter [path]-ᒧᑦ ᐊᓯᐅᑎᖃᖅᑐᒥᒃ ᑕᑯᒃᓴᐃᓗᒍ ᐊᓯᐊᖅᓴᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᑦ. ᓴᐃᑦᑕᐃᓗᒍ ᐊᓯᐊᖅᓴᐅᔪᑦ formatter-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ ᓴᓇᕈᑎᑦ.',
          title: 'Formatter-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ'
        },
        'tour-codebase': {
          body: 'ᑕᑯᒃᓴᐃᓗᒍ ᑎᑎᕋᖅᑕᐅᔪᑦ: ᐃᒪᐃᓗᒍ ᕿᒥᕐᕈᓗᒍ ᕿᒥᕐᕈᑕᐅᔪᑦ ᕿᒥᕐᕈᑕᐅᔪᑦ ᐃᒪᐃᓗᒍ ᕿᒥᕐᕈᑕᐅᔪᑦ ᕿᒥᕐᕈᑕᐅᔪᑦ ᐃᒪᐃᓗᒍ ᕿmiRᕈᑕᐅᔪᑦ ᕿmiRᕈᑕᐅᔪᑦ ᐃᒪᐃᓗᒍ ᕿmiRᕈᑕᐅᔪᑦ ᕿmiRᕈᑕᐅᔪᑦ ᐃᒪᐃᓗᒍ ᕿmiRᕈᑕᐅᔪᑦ ᕿmiRᕈᑕᐅᔪᑦ, ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᖃᓗᒍ ᐊᑕᐅᑦᑎᑯᑦ ᐅᖃᐅᓯᖃᖅᑐᓂ.',
          title: 'ᑕᑯᒃᓴᐃᓗᒍ ᑎᑎᕋᖅᑕᐅᔪᑦ'
        },
        'teach-concept': {
          body: 'ᐃᓕᓐᓂᐊᕈᑎᖃᕈᑎ [concept] ᐱᒋᐊᓗᒍ ᑐᑭᓯᓇᖅᑐᓂ [related thing], ᐊᑕᐅᑦᑎᑯᑦ ᓴᓇᕈᑎᖃᖅᑐᓂ ᐊᒻᒪ ᐊᑕᐅᑦᑎᑯᑦ ᑐᑭᓯᓇᙱᑦᑐᓂ.',
          title: 'ᐃᓕᓐᓂᐊᕈᑎᖃᕈᑎ'
        },
        'trace-dataflow': {
          body: 'ᑕᑯᒃᓴᐃᓗᒍ [value] ᐱᒋᐊᕈᑎᖓ ᐊᒻᒪ ᖃᖓ ᑎᑎᕋᖅᑕᐅᔪᖅ ᐊᒻᒪ ᑕᑯᒃᓴᐃᔭᐅᔪᖅ. ᐅᖃᓗᒍ ᑕᒫᑦ ᑎᑎᕋᖅᑕᐅᔪᑦ ᐊᒻᒪ ᐱᓇᓱᐊᕈᑎᑦ.',
          title: 'ᑕᑯᒃᓴᐃᓗᒍ ᑐᑭᓯᓇᖅᑐᑦ'
        },
        'quiz-me': {
          body: 'ᐱᓇᓱᐊᕈᑎᖃᕈᑎ [topic] ᐃᒪᐃᓗᒍ ᐊᑕᐅᑦᑎᑯᑦ ᐱᓇᓱᐊᕈᑎᖃᖅᑐᓂ ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᓂ ᖃᖓ ᑐᑭᓯᓇᙱᑦᑐᖅ.',
          title: 'ᐱᓇᓱᐊᕈᑎᖃᕈᑎ'
        },
        'reading-list': {
          body: 'ᓴᓇᓗᒍ ᑎᑎᕋᖅᑕᐅᔪᑦ [topic]-ᒧᑦ: ᐱᒋᐊᕈᑎᑦ ᓯᕗᓂᐊᒍᑎ, ᑕᒫᑦ ᑐᑭᓯᓇᖅᑐᓂ ᐊᒻᒪ ᖃᖓ ᑐᑭᓯᓇᙱᑦᑐᖅ.',
          title: 'ᓴᓇᓗᒍ ᑎᑎᕋᖅᑕᐅᔪᑦ'
        },
        'profile-hotpath': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ᕿᒥᕐᕈᓗᒍ ᐱᒋᐊᕈᑎᑦ'
        },
        'reduce-tokens': {
          body: 'ᐊᑕᐅᑦᑎᑯᑦ ᐊᓯᐊᖅᓴᓗᒍ token cost [prompt or request] ᑐᑭᓯᓇᖅᑐᓂ. ᑕᑯᒃᓴᐃᓗᒍ ᓯᕗᓂᐊᒍᑎ ᐊᒻᒪ ᐊᓯᐊᖅᓴᐅᔪᖅ.',
          title: 'ᐊᓯᐊᖅᓴᓗᒍ token cost'
        },
        'cache-plan': {
          body: 'ᓴᓇᓗᒍ cache [call]-ᒧᑦ: key, invalidation, staleness risk ᐊᒻᒪ ᐱᓇᓱᐊᕈᑎ ᓴᐃᑦᑕᐃᓗᒍ ᑐᑭᓯᓇᙱᑦᑐᑦ ᓴᓇᕈᑎᑦ.',
          title: 'ᐊᑐᖅᑲᔪᖅᑐᒥᒃ ᓴᖅᑭᑦᑎᒍᒃ'
        },
        'query-tuning': {
          body: '[query] ᐱᐅᔪᒥᒃ ᓴᓇᓗᒍ ᐊᒻᒪ ᓴᐃᑦᑐᓂᒃ ᓴᓇᓗᒍ ᐊᒻᒪ ᐱᒋᐊᕈᑎᓄᑦ. ᐱᒋᐊᕈᑎᑦ ᐊᓯᐅᔨ지ᒍᐃᑦ, ᐅᖃᓗᒍ ᐊᒻᒪ ᓄᖅᑲᓗᒍ.',
          title: 'ᖃᐅᔨᓴᕈᑎᒥᒃ ᐋᖅᑭᑦᑎᒍᒃ'
        },
        'bundle-size': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ᐸᖑᑎᒥᒃ ᒥᑭᑦᑎᒍᒃ'
        },
        'set-tone': {
          body: 'ᐅᓇ ᐱᒋᐊᕈᑎᒃᑯᑦ ᐅᖃᓗᒍ [tone, e.g. blunt and short]. ᑯᖑᑎᑦ ᐊᒻᒪ ᑲᒻᒥᑦᑦ (commits) ᐃງᎵᓯᐅᑎᒧᑦ ᑐᑭᓯᓇᖅᑐᑦ.',
          title: 'ᑭᐅᑎᑐᐃᓐᓇᖅᑐᒥᒃ ᐋᖅᑭᑦᑎᒍᒃ'
        },
        'set-format': {
          body: 'ᑭᐅᑎᑐᐃᓐᓇᖅᑐᒥᒃ ᐱᒋᐊᖅᑎᒍᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᑐᑭᓯᓇᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ. ᐱᒋᐊᖅᑐᒥᒃ ᐅᖃᓪᓗᒍ, ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᖃᓪᓗᒍ',
          title: 'ᑭᐅᑎᑐᐃᓐᓇᖅᑐᒥᒃ ᐋᖅᑭᑦᑎᒍᒃ'
        },
        'define-boundaries': {
          body: 'ᐃᖅᑲᐅᒪᒍᒃ ᑐᑭᓯᓇᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ: ᑕᒪᐃᓐᓂᒃ [do this], ᑕᒪᐃᓐᓂᒃ [do that]. ᐊᑐᖅᑕᒍᒃ ᐱᒋᐊᖅᑐᒥᒃ ᐅᖃᓪᓗᒍ',
          title: 'ᐋᖅᑭᑦᑎᒍᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐊᒻᒪ ᐱᐊᑐᖅᑐᙱᑦᑐᓂᒃ'
        },
        'remember-context': {
          body: 'ᑐᑭᓯᓇᖅᑐᒥᒃ ᑲᐃᒍᒃ: [fact]. ᐊᑐᖅᑕᒍᒃ ᐱᒋᐊᖅᑐᒥᒃ ᐅᖃᓪᓗᒍ',
          title: 'ᑐᑭᓯᓇᖅᑐᒥᒃ ᐃᖅᑲᐅᒪᒍᒃ'
        },
        'explain-my-style': {
          body: 'ᐱᒋᐊᖅᑐᒥᒃ ᐅᖃᓪᓗᒍ ᐊᒻᒪ ᑕᑯᒃᓴᐃᓪᓗᒍ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᐱᐊᑐᖅᑐᒥᒃ ᑕᑯᒃᓴᐃᒍᒃ'
        },
        'release-checklist': {
          body: 'ᓴᖅᑭᑦᑎᒍᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ [version]: ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᓴᖅᑭᑦᑎᒍᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ'
        },
        'migration-plan': {
          body: 'ᓴᖅᑭᑦᑎᒍᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ [change]: ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᐊᓯᔾᔨᕈᑎᒃᑯᑦ ᐸལᓇᖅᑐᖅ'
        },
        'test-plan': {
          body: 'ᓴᖅᑭᑦᑎᒍᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ [feature]: ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᐱᐊᑐᖅᑐᒥᒃ ᐸལᓇᖅᑐᖅ'
        },
        'risk-register': {
          body: 'ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ [plan] ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᐱᐊᑐᖅᑐᓂᒃ ᑐᑭᓯᓇᖅᑐᖅ'
        },
        'rollback-plan': {
          body: 'ᓴᖅᑭᑦᑎᒍᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ [change]: ᐱᐊᑐᖅᑐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᑕᒪᐃᓐᓂᒃ ᐱᐊᑐᖅᑐᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᐊᑐᖅᑐᓂᒃ',
          title: 'ᐊᑐᖅᑐᒥᒃ ᐋᖅᑭᑦᑎᒍᒃ'
        },
        'debug-repro': {
          body: 'ᓴᓇᕈᒃ ᐱᑎᑦᑐᒥᒃ [bug] ᑕᑯᒃᓴᐅᑎᑦᑎᓗᒍ ᖃᓄᐃᓕᒃᑐᖅ. ᐋᖅᑭᒍᑎᑦ ᐊᑐᐃᓐᓇᙱᑦᑐᑦ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᖓ ᐱᒋᐊᖅᑎᓪᓗᒍ.',
          title: 'ᓴᓇᕈᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒥᒃ'
        },
        'read-stacktrace': {
          body: 'ᐃལᓗᒍ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒥᒃ, ᓇᓗᓇᐃᒃᑯᑎᑦᑎᓗᒍ ᐱᒋᐊᖅᑎᓪᓗᒍ, ᖃᓄᐃᓕᒃᑐᐃᑦ ᑐᑭᓴᐅᒪᑎᓪᓗᒍ.',
          title: 'ᐃལᓗᒍ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒥᒃ'
        },
        'flaky-test': {
          body: 'ᓴᓇᕈᒃ ᖃᐅᔨᓴᕐᓂᕐᒥᒃ [test] ᖃᓄᐃᓕᒃᑐᖅ: ᖃᓄᐃᓕᒃᑐᐃᑦ ᐱᒋᐊᖅᑎᓪᓗᒍ? ᓴᐳᑎᑦᑎᓗᒍ, ᐋᖅᑭᒍᑎᑦ ᓴᓇᕈᒃ.',
          title: 'ᐋᖅᑭᒍᑎᑦ ᓴᓇᕈᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒥᒃ'
        },
        'env-diff': {
          body: '比ᓴᕈᒃ ᖃᓄᐃᓕᒃᑐᐃᑦ [thing] ᐱᐊᖅᑐᑦ ᐊᒻᒪ ᖃᓄᐃᓕᒃᑐᐃᑦ ᐱᐊᖅᑐᙱᑦᑐᑦ: ᐊᑐᖅᑕᐅᔪᑦ, ᐱᒋᐊᖅᑎᓪᓗᒍ, ᑐᑭᓴᐅᒪᑎᓪᓗᒍ.',
          title: '比ᓴᕈᒃ ᖃᓄᐃᓕᒃᑐᐃᑦ'
        },
        'recover-state': {
          body: 'ᑕᑯᒃᓴᐅᑎᑦᑎᓂᕐᒥᒃ ᐱᐊᖅᑐᙱᑦᑐᑦ: [symptom]. ᖃᐅᔨᓴᕈᒃ ᖃᓄᐃᓕᒃᑐᐃᑦ ᐱᐊᖅᑐᑦ, ᓴᐳᑎᑦᑎᓗᒍ, ᐋᖅᑭᒍᑎᑦ ᓴᓇᕈᒃ.',
          title: 'ᐋᖅᑭᒍᑎᑦ ᓴᓇᕈᒃ ᐱᐊᖅᑐᙱᑦᑐᒥᒃ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Piliriyit',
    running: 'Piliyutillugu',
    stop: 'Nuqqaqtit',
    dismiss: 'Kainnaqtit',
    coding: {
      title: 'Piliyutillugu titiqqat',
      noBranch: 'Aktanngittuq',
      detached: 'Avunganngittuq',
      clean: 'Salummatit',
      review: 'Qimirruniq',
      close: 'Matuit',
      openChanges: 'Ammari Allannguutit',
      openFile: 'Ammari Fiili',
      stage: 'Ilaliut',
      unstage: 'Ilaliutipiiq',
      stageAll: 'Ilaliutit Tamarmik',
      viewAsTree: 'Napaatut Takugit',
      viewAsList: 'Listitut Takugit',
      revert: 'Utirsiuq',
      revertAll: 'Utirsiuq Tamarmik',
      revertConfirm: 'Nakugit allannguutit una fiilimi utirsiuqlu kimitittumut? Una ajurunnangit.',
      revertAllConfirm: 'Nakugit allannguutit tamarmik utirsiuqlu fiilit kimitittumut? Una ajurunnangit.',
      staged: 'Ilaliutit',
      noChanges: 'Allannguutit piungitut',
      notRepo: 'Git repositoryngittuq',
      noDiff: 'Diff takutinngit',
      scopeUncommitted: 'Kimitinngit',
      scopeBranch: 'Napaq',
      scopeLastTurn: 'Kingulliqpaaq',
      commit: 'Kammit',
      commitAndPush: 'Kammit & Pusi',
      generateCommitMessage: 'Kammit titiraq sanaliuk',
      stopGenerating: 'Sanaliurniq tauq',
      createPr: 'PR sanaliuk',
      openPr: 'PR ammuk',
      ghMissing: 'GitHub CLI (gh) instaluk, PR ammuinirmut iseriuk',
      agentShip: 'OpenAmer PR ammuinirmut apiriuk',
      agentShipPrompt:
        'Maannakkut allannguutit qimirrui, nalunairmik conventional-commit titiraq aturlugit kammit, branch pusi, pull request ammuk.',
      newBranch: 'Branch nutaaq',
      worktrees: 'Worktree-it',
      commitPlaceholder: 'ᐅᖃᐅᓯᕐᓂᖅ (⌘↵ ᐱᔭᕇᖅᑕᐅᓂᖅ)',
      changed: count => `${count} ᐊᓯᔾᔨᖅᑐᖅ`,
      ahead: count => `${count} ᓯᕗᓂᐊᓂ`,
      behind: count => `${count} ᑐᓄᐊᓂ`,
      branchOffFrom: base => `ᓄᑖᖅ ᐊᕕᒃᓯᒪᓂᖅ ᐅᕙᙵᑦ ${base}`,
      switchTo: branch => `${branch}ᒧᑦ ᓅᓪᓗᑎᑦ`,
      switchFailed: branch => `${branch}ᒧᑦ ᓅᒍᓐᓇᓚᐅᙱᑦᑐᖅ`
    },
    background: count => `${count} ᑐᓄᐊᓂ`,
    subagents: count => `${count} ᑐᖏᓕᖅ ᐃᑲᔪᖅᑎ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ᐱᓕᕆᐊᒃᓴᑦ ${done}/${total}`,
    exit: code => `ᐊᓂᓗᑎᑦ ${code}`
  },
  updates: {
    stages: {
      idle: 'Piqatittuq…',
      prepare: 'Piqatittuq…',
      fetch: 'Taunlouttuq…',
      pull: 'Qanittuq…',
      pydeps: 'Naammaktittuq…',
      update: 'OpenAmer nutaaqtautittuq…',
      rebuild: 'Desktop app sanaliuqtauq…',
      restart: 'OpenAmer ᐱᒋᐊᖅᑎᑦᑎᓂᖅ…',
      done: 'ᓄᑖᙳᖅᑎᑦᑎᓂᖅ ᐱᔭᕇᖅᓯᒪᔪᖅ',
      manual: 'ᑎᕐᒥᓇᓕᒃᑯᑦ ᓄᑖᙳᖅᑎᑦᑎᓗᒍ',
      guiSkew: 'ᑯᒻᐳᑕ ᐱᓕᕆᐊᖅ ᓄᑖᙳᖅᑎᑦᑎᓗᒍ',
      error: 'ᓄᑖᙳᖅᑎᑦᑎᓂᖅ ᓄᖅᑲᖅᑎᑕᐅᓯᒪᔪᖅ'
    },
    checking: 'ᓄᑖᙳᖅᑎᑦᑎᓂᕐᓂᒃ ᕿᓂᕐᓂᖅ…',
    checkFailedTitle: 'ᓄᑖᙳᖅᑎᑦᑎᓂᕐᓂᒃ ᕿᒥᕐᕈᔾᔭᐅᔪᓐᓇᙱᑦᑐᖅ',
    tryAgain: 'ᐊᑕᐅᑦᑎᓐᓇᒃ ᐱᓕᕆᐊᖅᑎᑦᑎᓗᒍ',
    notAvailableTitle: 'ᓄᑖᙳᖅᑎᑦᑎᓂᖅ ᐱᑕᖃᙱᑦᑐᖅ',
    unsupportedMessage: 'ᑖᓐᓇ OpenAmer ᐊᔾᔨᒋᔭᖓ ᐱᓕᕆᐊᖅ ᐃᓗᐊᓂᑦ ᓄᑖᙳᖅᑎᑦᑎᔪᓐᓇᙱᑦᑐᖅ.',
    connectionRetry: 'ᐃᓚᒋᔭᐅᓂᕐᓂᒃ ᕿᒥᕐᕈᓗᒍ ᐊᑕᐅᑦᑎᓐᓇᒃ ᐱᓕᕆᐊᖅᑎᑦᑎᓗᒍ.',
    latestBody: 'ᓄᑖᓐᓂᖅᐹᒥᒃ ᐊᔾᔨᒋᔭᒥᒃ ᐊᑐᖅᑕᐅᔪᖅ.',
    latestBodyBackend: 'ᑲᓇᖕᓇᓂ ᐱᓕᕆᐊᖅ ᓄᑖᓐᓂᖅᐹᒥᒃ ᐊᔾᔨᒋᔭᒥᒃ ᐊᑐᖅᑕᐅᔪᖅ.',
    allSetTitle: 'ᐱᔭᕇᖅᓯᒪᔪᖅ',
    availableTitle: 'ᓄᑖᖅ ᓄᑖᙳᖅᑎᑦᑎᓂᖅ ᐱᑕᖃᖅᑐᖅ',
    availableBody: 'OpenAmer ᓄᑖᖅ ᐊᔾᔨᒋᔭᖓ ᐃᓕᔭᐅᔪᓐᓇᕐᓂᐊᖅᑐᖅ.',
    availableTitleBackend: 'ᑲᓇᖕᓇᓂ ᐱᓕᕆᐊᖅ ᓄᑖᙳᖅᑎᑦᑎᓂᖅ ᐱᑕᖃᖅᑐᖅ',
    availableBodyBackend: 'ᐃᓚᒋᔭᐅᔪᖅ OpenAmer ᑲᓇᖕᓇᓂ ᐱᓕᕆᐊᖅ ᓄᑖᓐᓂᖅᐹᖅ ᐊᔾᔨᒋᔭᖓ ᐃᓕᔭᐅᔪᓐᓇᕐᓂᐊᖅᑐᖅ.',
    availableBodyNoChangelog: 'ᓄᑖᓐᓂᖅᐹᖅ ᐊᔾᔨᒋᔭᖅ ᐱᔪᓐᓇᖅᑐᖅ. ᑖᓐᓇ ᐃᓕᔭᐅᓂᕐᒧᑦ ᐊᔾᔨᒋᔭᖅ ᓴᖅᑭᔮᖅᑎᑦᑎᓂᕐᓄᑦ ᓇᓗᓇᐃᔭᐅᓯᒪᔪᑦ ᐱᑕᖃᙱᑦᑐᑦ.',
    updateNow: 'ᒫᓐᓇ ᓄᑖᙳᖅᑎᑦᑎᓗᒍ',
    applyStatus: {
      noReturn: 'Backend online-mut utiqqinngitquq. Update naammagunngitquq — backend host-mik qaujimajjut.',
      preparing: 'Backend-ᒥ ᓄᑖᖑᖅᑎᔪᖅ…',
      pulling: 'Backend ᓄᑖᖑᖅᑎᓂᖅ…',
      restarting: 'Backend ᐱᒋᐊᖅᑎᑕᐅᓂᐊᖅᐳᖅ ᓄᑖᖑᖅᑎᓂᕐᒥᒃ ᐃᓕᓴᖅᑎᓗᒍ…',
      notAvailable: 'ᑖᓐᓇ backend-ᒧᑦ ᓄᑖᖑᖅᑎᓂᖅ ᐊᑐᐃᓐᓇᙱᑦᑐᖅ.',
      failed: 'Backend-ᒥ ᓄᑖᖑᖅᑎᓂᖅ ᐱᔭᐅᓯᒪᙱᑦᑐᖅ.'
    },
    appErrors: {
      updateLocked:
        'Update aqunngitaqtuq: OpenAmer window allaa imaluunniit terminal openamer-mik aqaqtuaq install-mik matumik pigivaa. Matujaq, taqqik.',
      updateFailed: 'Update naammagunngitquq. Uppirnaqannginnak — sunaitaaq piingitquq. Massakkut taqqik.'
    },
    maybeLater: 'ᐃᒻᒪᖄ ᑭᖑᓂᖅᓴᒧᑦ',
    manualTitle: 'terminal-ᒥᓂᑦ ᓄᑖᖑᖅᑎᓗᒍ',
    manualBody: 'OpenAmer ᐊᐅᓚᑦᑎᓂᕐᒧᑦ ᐳᓚᕋᕐᒥᑦ ᐃᓕᓴᖅᑎᑕᐅᓯᒪᔪᖅ, ᑖᒃᑯᐊᓗ ᓄᑖᖑᖅᑎᓂᕐᓂᒃ ᓇᒥᑐᐃᓐᓇᖅ ᐊᐅᓚᑦᑎᓲᖅ. ᑖᒃᑯᓂᖓ terminal-ᒥᓂᑦ ᐃᓕᓯᓗᒍ:',
    manualPickedUp: 'OpenAmer ᓄᑖᖅ ᐊᑐᐊᒐᖅ ᓇᓂᔭᐅᓂᐊᖅᐳᖅ ᐱᒋᐊᖅᑎᓐᓇᑦᑎᐊᖅᐸᑦ.',
    guiSkewTitle: 'Desktop app-ᒥ ᓄᑖᖑᖅᑎᓗᒍ',
    guiSkewBody:
      'Backend ᓄᑖᖑᖅᑎᑕᐅᓯᒪᔪᖅ, ᑭᓯᐊᓂᓕ ᑖᓐᓇ desktop app package ᐊᓯᔾᔨᕐᑕᐅᓯᒪᙱᑦᑐᖅ. OpenAmer desktop app-ᒥ ᓄᑖᖑᖅᑎᓗᒍ ᐅᕝᕙᓘᓐᓃᑦ ᐃᓕᓴᖅᑎᑦᑎᓗᒍ (AppImage / .deb / .rpm) ᐊᒃᑐᐃᓐᓇᕐᓗᒍ.',
    copy: 'ᐊᑎᖅᑎᓗᒍ',
    copied: 'ᐊᑎᖅᑎᑕᐅᓯᒪᔪᖅ',
    done: 'ᐱᔭᐅᓯᒪᔪᖅ',
    applyingBody:
      'OpenAmer updater ᐃᒻᒥᓂᖅ ᐃᓴᕐᕕᒻᒥ ᐊᐅᓚᑦᑎᓂᐊᖅᐳᖅ ᐊᒻᒪᓗ OpenAmer-ᒥ ᐊᒃᑯᓂᖅᓴᐅᑎᑦᑎᓂᐊᖅᐳᖅ ᓱᓕᕈᓂ. ᐊᔪᕐᓇᖅᐳᖅ, ᓄᑖᖑᖅᑎᓂᐅᖅᑲᐅᓂᖓᓂ OpenAmer-ᒥ ᐃᒻᒥᓂᖅ ᐱᒋᐊᖅᑎᑦᑎᓕᕈᓐᓇᙱᑦᑎᐊᖅᐳᑎᑦ.',
    applyingBodyBackend:
      'ᖃᓂᑦᑐᒥ backend ᓄᑖᖑᖅᑎᓂᕐᒥᒃ ᐱᔭᕆᐊᖅᑎᑦᑎᓂᐊᖅᐳᖅ ᐊᒻᒪᓗ ᐱᒋᐊᖅᑎᑦᑎᓂᐊᖅᐳᖅ. OpenAmer ᐊᒃᑯᓂᖅᓴᐅᑎᑦᑎᓂᐊᖅᐳᖅ ᐅᑎᓐᓇᑦᑎᐊᖅᐸᑦ.',
    applyingClose: 'ᑖᓐᓇ ᐃᓴᕐᕕ ᒪᑐᐃᖅᑕᐅᓂᐊᖅᐳᖅ ᓄᑖᖑᖅᑎᓂᖅ ᐊᐅᓚᓐᓂᖓᓂ, ᑭᖑᓂᐊᒍᑦ OpenAmer ᐃᒻᒥᓂᖅ ᐱᒋᐊᖅᑎᑕᐅᓂᐊᖅᐳᖅ.',
    errorTitle: 'ᓄᑖᖑᖅᑎᓂᖅ ᐱᔭᐅᓯᒪᙱᑦᑐᖅ',
    errorBody: 'ᐃᓱᒪᔪᐃᓐᓇᖅ — ᓇᓕᐊᒐᖃᓚᐅᙱᑦᑐᖅ. ᒫᓐᓇ ᐅᑎᖅᑎᓐᓇᔪᓐᓇᖅᐳᑎᑦ.',
    notNow: 'ᒫᓐᓇᙱᑦᑐᖅ',
    moreChanges: count => `+ ${count} ᐊᓯᔾᔨᐅᑎ${count === 1 ? '' : 's'} ᐃᓚᓕᐅᑎᔭᐅᔪᖅ.`
  },
  install: {
    stageStates: {
      pending: 'Utaiqqaqtuq',
      running: 'Installiliqtuq',
      succeeded: 'Naammatuq',
      skipped: 'Qitutaaqtuq',
      failed: 'Ajurqtuq'
    },
    oneTimeTitle: 'OpenAmer atausirmik install-mik pisitquq',
    installCommand: 'Install-aaqqiksuut',
    copyCommand: 'Aaqqiksuut nassiaq',
    viewDocs: 'Install titiraqsat takujaq',
    installTo: 'Install-mut iluqtaaqtuq',
    retryAfterRun: 'Aqautigakka -- taqqik',
    setupChoiceTitle: 'OpenAmer Desktop aaqqiksaq',
    setupChoiceDesc:
      'Una app OpenAmer gateway-mut aqqutigilugu aqaqtuaq, imaluunniit OpenAmer una computer-mi nunakkut install-liuk.',
    connectExistingTitle: 'OpenAmer aqaqtumut aqqutigi',
    connectExistingShort: 'Aqaqtumut aqqutigi',
    connectExistingDesc:
      'Remote backend session token-mik imaluunniit browser sign-in-mik atuk. Nunakkut install aallarniarnngitquq.',
    installLocalTitle: 'OpenAmer nunakkut install-liuk',
    incompleteTokenTest: 'Una gateway misilittagianginnagu, session token-mik allaguk.',
    testConnection: 'Attaqatigiingniq misilittak.',
    applyRemote: 'Aturlugu aammalu attaqatigiikkigit.',
    backToSetup: 'Utikkit.',
    failedTitle: 'Install naammagunngittuq.',
    settingUpTitle: 'OpenAmer Agent aaqqissuillugu.',
    finishingTitle: 'Naammagiallaqtuq.',
    failedDesc:
      'Install steps-igut atasaiq naammagunngittuq. Windows-mi, OpenAmer CLI imminut desktop-instance-mik atuqtillugu una naammagunngittuq. OpenAmer instance atuqtut tamarmik unitsittikkit, aammalu misilittakkit. Atuani uqauhiit imminut desktop log-mik transcript tamarmik takuguk.',
    activeDesc:
      'Una atausiq-siivaq setup. OpenAmer installer dependencies-mik downloadsiuqtuq aammalu machine-gik aaqqissuqtuq. Kingulingit launches una step-mik skip-giuk.',
    fetchingManifest: 'Installer manifest-mik tiguniaruq...',
    error: 'Piluqtuq.',
    hideOutput: 'Installer output-mik nuqquttikkit.',
    showOutput: 'Installer output-mik takutikkit.',
    noOutput: 'Output-mik takunngittuq.',
    cancelling: 'Unitsigiallaqtuq...',
    cancelInstall: 'Install-mik unitsit.',
    transcriptSaved: 'Transcript tamarmik toqqagaujuq:',
    copiedOutput: 'Copy-taujuq!',
    copyOutput: 'Output-mik copy-guk.',
    reloadRetry: 'Reload-lugu aammalu misilittakkit.',
    installLocalDesc: 'OpenAmer ᐊᑎᖅᐸᐅᑎᓗᒍ, Python-ᒥ ᐊᐅᓚᔪᓐᓇᖅᑎᑦᑎᓗᒍ, ᐊᒻᒪᓗ ᑕᒪᔅᓯᓂᐅᔪᒥ ᖃᕆᑕᐅᔭᒥ backend ᐊᐅᓚᑦᑎᓗᒍ.',
    localStartUnavailable: 'ᓇᒥᓐᓂ ᐃᓕᖅᑯᓯᐅᑎ ᐱᒋᐊᕈᓐᓇᙱᑦᑐᖅ. OpenAmer Desktop ᐱᒋᐊᖅᑎᑦᑎᓗᒍ ᐊᒻᒪᓗ ᐆᒃᑐᕋᕐᓗᒍ.',
    remoteSetupTitle: 'ᐃᓚᐅᓯᒪᔪᒥ OpenAmer-ᒧᑦ ᐊᒃᑐᐃᓐᓇᕐᓗᒍ',
    remoteSetupDesc: 'ᐃᓕᓯᓗᒍ ᐃᓯᕐᕕᐅᔪᖅ URL. OpenAmer Desktop ᖃᐅᔨᓴᕐᓂᐊᖅᐳᖅ ᑰᑦᑎᕆᔭᐅᔪᓐᓇᖅᑎᒥᒃ ᐅᕝᕙᓘᓐᓃᑦ browser-ᒃᑯᑦ ᐃᓯᕐᓂᖓᓂᒃ.',
    remoteUrlTitle: 'ᒐᑐᐃᐅᐃ URL',
    remoteUrlDesc: 'OpenAmer ᒐᑐᐃᐅᐃᑉ ᑐᙵᕕᐅᔪᖅ URL ᐊᑏᕐᓂᖅ, ᐊᖏᖅᓯᒪᔪᖅ https:// ᐃᓚᓕᐅᑦ.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ᒐᑐᐃᐅᐃᑉ ᐃᓕᓴᕐᓂᖓᓂᒃ ᓇᓂᓯᔪᖅ...',
    probeError: 'ᐃᓯᕈᓐᓇᙱᑦᑐᖅ ᑕᐃᔅᓴᒥ OpenAmer ᒐᑐᐃᐅᐃᒧᑦ.',
    identityProvider: 'ᓇᓗᓇᐃᔭᕐᓂᕆᔭᑎᑦ ᑐᑭᒧᐊᒃᑎᑦᑎᔨ',
    authTitle: 'ᐃᓕᓴᕐᓂᖅ',
    authSignedIn: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᐃᓯᕈᑎ ᐱᔭᕇᖅᑐᖅ.',
    connected: 'ᑐᐊᕆᔭᐅᔪᖅ',
    signIn: 'ᐃᓯᕆᑦ',
    enterUrlFirst: 'ᒐᑐᐃᐅᐃ URL ᑎᑎᕋᕐᓗᒍ ᓯᕗᓪᓕᖅ.',
    signInIncomplete: 'ᐃᓯᕈᑎ ᐃᐱᒃ ᒪᑐᖅᓯᒪᔪᖅ ᐃᓕᓴᕐᓂᖅ ᐱᔭᕇᖅᓯᒪᙱᓐᓂᖓᓂ.',
    tokenTitle: 'ᑭᐅᔪᖅᑳᖅᓯᐅᑎ token',
    tokenDesc: 'ᖃᓂᐅᔪᖅ ᒐᑐᐃᐅᐃᑉ .env ᑎᑎᕋᐅᓯᖓᓂᑦ ᑭᐅᔪᖅᑳᖅᓯᐅᑎ token ᐃᓚᓕᐅᑦ.',
    pasteSessionToken: 'ᑭᐅᔪᖅᑳᖅᓯᐅᑎ token ᐃᓚᓕᐅᑦ',
    incompleteSignInTest: 'ᐃᓯᕆᑦ ᓯᕗᓪᓕᖅ OAuth-ᒧᑦ ᒐᑐᐃᐅᐃ ᐅᔾᔨᕆᓕᓂᐊᖅᑎᓪᓗᒍ.',
    unsupportedDesc: platform =>
      `ᓯᕗᓪᓕᕐᒥ ᐊᑐᓕᕐᓂᕐᒥ ᐃᒻᒥᓂᒃ ᐃᓕᓯᓂᖅ ${platform}ᒥ ᓱᓕ ᐊᑐᐃᓐᓇᐅᙱᑦᑐᖅ. ᑎᑎᕋᕐᕕᒃ ᐅᒃᑯᐃᕐᓗᒍ ᐊᑖᓃᑦᑐᖅ ᑎᓕᐅᕈᑦ ᐊᐅᓚᑎᓪᓗᒍ, ᑕᐃᒪᓗ ᐅᓇ ᐱᓕᕆᔾᔪᑎ ᐊᐅᓪᓚᖅᑎᒃᑭᓪᓗᒍ. ᑭᖑᓂᐊᒍᑦ ᐊᐅᓪᓚᖅᑎᑕᐅᓕᕈᓂ ᐅᓇ ᖄᖏᖅᑕᐅᓛᖅᑐᖅ.`,
    authNeedsOauth: provider => `ᐅᓇ ᐃᓯᕐᕕᒃ ᐆᒃᑐᓚᐅᙱᓐᓂᕐᓂ ${provider} ᐊᑐᕐᓗᒍ ᐃᓯᕐᓗᑎᑦ.`,
    signInWith: provider => `${provider} ᐊᑐᕐᓗᒍ ᐃᓯᕐᓗᑎᑦ`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}ᒧᑦ ᐊᑕᔪᖅ.`,
    progress: (completed, total) => `${completed} ᐅ ${total} ᐊᓂᖅ ᐊᓕᖅ`,
    currentStage: stage => ` -- ᒫᓐᓇ: ${stage}`,
    lines: count => `${count} ᑎᑎᕋᕐᓂᖅ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer ᐱᓕᕆᔨᒧᑦ ᐋᖅᑭᒃᓯᓂᐊᕕᒃ',
    headerDesc: 'ᒪᑯᓇᙳᐊᖅ ᑐᑭᒧᐊᒃᑎᑦᑎᔨ ᑲᓱᖅᑕᐅᓗᓂ ᐅᖃᐅᓯᖃᕐᓂᐊᕐᓗᑎᑦ. ᐊᒥᓱᐃᔪᑦ ᓂᕈᐊᒐᐃᑦ ᐊᑕᐅᓯᕐᒧᑦ ᓇᕿᑦᑕᐅᓲᑦ.',
    preparingInstall: 'OpenAmer ᐋᖅᑭᒃᓯᓂᖓ ᓂᕆᐅᖅᓴᔪᖅ. ᓯᕗᓪᓕᖅᑎᐹᓂ ᐊᐅᓚᑦᑎᓂᖅ ᐊᑕᐅᓯᐅᓕᖅᑐᖅ ᒥᓂᑦᑎ ᐱᓪᓗᐊᓂ ᓇᓗᓇᐃᖅᓯᓲᖅ.',
    starting: 'OpenAmer ᐱᒋᐊᖅᑎᑦᑎᓂᖅ…',
    lookingUpProviders: 'ᑐᑭᒧᐊᒃᑎᑦᑎᔨᓂᒃ ᕿᓂᕐᓂᖅ...',
    collapse: 'ᓄᖅᑲᖅᑎᑦᑎᓂᖅ',
    otherProviders: 'ᐊᓯᖏᑦ ᑐᑭᒧᐊᒃᑎᑦᑎᔨᑦ',
    haveApiKey: 'API ᑭᒍᑎᖃᖅᐳᖓ',
    chooseLater: 'ᑐᑭᒧᐊᒃᑎᑦᑎᔨ ᑭᖑᓂᐊᖅᐸᑦ ᓂᕈᐊᕐᓂᐊᖅᐳᖓ',
    recommended: 'ᐃᔨᒃᑲᐃᓐᓇᖅᑐᖅ',
    connected: 'ᑲᓱᖅᑕᐅᓯᒪᔪᖅ',
    featuredPitch: 'ᐊᑕᐅᓯᖅ ᐊᑎᓕᐅᖅᓯᒪᓂᖅ, 300+ ᓯᕗᓪᓕᖅᐹᑦ ᒪᑯᓇᙳᐊᑦ — OpenAmer ᐊᐅᓚᑦᑎᓂᕐᒧᑦ ᐃᔨᒃᑲᐃᓐᓇᖅᑐᖅ ᐊᐅᓚᑦᑎᔾᔪᑎ',
    fireworksPitch: 'ᑐᖃᖅᑐᒃᑯᑦ ᒪᑯᓇᙳᐊᖅ API — Fireworks-ᑯᑦ ᐊᖏᕐᕋᑎᑕᐅᓯᒪᔪᑦ ᓯᕗᓪᓕᖅᐹᑦ ᒪᑯᓇᙳᐊᑦ',
    openRouterPitch: 'ᐊᑕᐅᓯᖅ ᑭᒍᑎ, ᑲᓇᑕᖅᓴᐃᔪᑦ ᒪᑯᓇᙳᐊᑦ — ᐊᑐᖅᑕᐅᓲᖅ ᓯᕗᓪᓕᖅᑎᐹᖅᑕᐅᓯᒪᔪᖅ',
    apiKeyOptions: {
      fireworks: {
        short: 'ᑐᖃᖅᑐᒃᑯᑦ ᒪᑯᓇᙳᐊᖅ API',
        description: 'Fireworks AI-ᑯᑦ ᐊᖏᕐᕋᑎᑕᐅᓯᒪᔪᑦ ᒪᑯᓇᙳᐊᑦ ᑐᖃᖅᑐᒃᑯᑦ ᐊᑐᖅᑕᐅᔪᑦ.'
      },
      openrouter: {
        short: 'ᐊᑕᐅᓯᖅ ᑭᒍᑎ, ᐊᒥᓱᑦ ᒪᑯᓇᙳᐊᑦ',
        description: 'ᑲᓇᑕᖅᓴᐃᔪᑦ ᒪᑯᓇᙳᐊᑦ ᐊᑕᐅᓯᕐᒧᑦ ᑭᒍᑎᒧᑦ ᐊᖏᕐᕋᑎᑦᑎᔪᖅ. ᓄᑖᑦ ᐋᖅᑭᒃᓯᓂᕐᒧᑦ ᐱᑐᖃᖅᑎᑕᐅᓯᒪᔪᖅ.'
      },
      openai: {
        short: 'GPT-ᒥᑦ ᐃᓚᒋᔭᐅᔪᑦ ᒪᑯᓇᙳᐊᑦ',
        description: 'OpenAI ᒪᑯᓇᙳᐊᑦ ᑐᖃᖅᑐᒃᑯᑦ ᐊᑐᖅᑕᐅᔪᑦ.'
      },
      gemini: {
        short: 'Gemini-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ',
        description: 'Google Gemini-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ ᓇᒥᓗᒍᑎᑦᓯᔪᖅ.'
      },
      xai: {
        short: 'Grok-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ',
        description: 'xAI Grok-ᒧᑦ ᐊᑐᖅᑕᐅᔪᑦ ᓇᒥᓗᒍᑎᑦᓯᔪᖅ.'
      },
      local: {
        short: 'ᓇᒥᓐᓂᕐᒥᒃ ᐊᑐᖅᑎᑦᓯᔪᖅ',
        description:
          'OpenAmer-ᒥᒃ ᓄᓇᓕᒻᒥ ᐅᕝᕙᓘᓐᓃᑦ ᓇᒥᓐᓂᕐᒥᒃ OpenAI-ᒧᑦ ᐊᔾᔨᒌᖅᑐᒧᑦ endpoint-ᒧᑦ ᑐᕌᖓᑎᑦᓯ (vLLM, llama.cpp, Ollama, ᐊᓯᖏᑦ).'
      }
    },
    backToSignIn: 'ᐅᑎᕐᕕᒃ ᐃᓕᓴᐃᓂᕐᒧᑦ',
    getKey: 'ᑭᐅᑎᒃᓴᖅ ᐊᑐᐃᓐᓇᖅᑎᑦᓯ',
    replaceCurrent: 'ᒫᓐᓇᓕᖅᑐᒥᒃ ᐊᓯᖏᒃᑲᓐᓂᕐᓗᒍ',
    pasteApiKey: 'API ᑭᐅᑎᒃᓴᖅ ᐃᓂᖅᑎᓪᓗᒍ',
    localApiKeyPlaceholder: 'API ᑭᐅᑎᒃᓴᖅ (ᐃᓚᒋᔭᐅᔪᓐᓇᖅᑐᖅ — endpoint-ᒥᒃ ᐊᑐᖅᑕᐅᒋᐊᖃᕐᓗᓂ ᑭᓯᐊᓂ)',
    couldNotSave: 'ᐃᓕᓴᐃᔾᔪᑎ ᓴᓂᐅᑎᑦᓯᔪᓐᓇᙱᑦᑐᖅ.',
    connecting: 'ᐃᓚᐅᑎᔪᖅ',
    update: 'ᓄᑖᖑᑎᑦᓯ',
    flowSubtitles: {
      pkce: 'ᐃᓕᓴᐃᓂᕐᒧᑦ browser-ᒥᒃ ᒪᑐᐃᖅᑎᑦᓯᔪᖅ, ᑭᓯᐊᓂ ᒪᓐᓇ ᑲᔪᓰᓐᓇᖅᑐᖅ',
      device_code: 'Browser-ᒥᒃ ᓇᓗᓇᐃᔭᕈᑎᒥᒃ ᒪᑐᐃᖅᑎᑦᓯᔪᖅ — OpenAmer ᐊᒡᒐᓕᐅᖅᑐᒥᒃ ᐃᓚᐅᑎᑦᓯᔪᖅ',
      external: 'Terminal-ᒥ ᐊᑕᐅᓯᕐᒥᒃ ᐃᓕᓴᐃᓐᓇᕐᓗᑎᑦ, ᑭᓯᐊᓂ chat-ᒧᑦ ᐅᑎᕐᓗᑎᑦ'
    },
    signInFailed: 'ᐃᓕᓴᐃᓂᖅ ᐊᑐᖅᑕᐅᙱᑦᑐᖅ. ᐊᒃᓱᕈᕐᓗᑎᑦ.',
    pickDifferentProvider: 'ᐊᓯᒥᒃ provider-ᒥᒃ ᓂᕈᐊᕐᓗᒍ',
    authorizeThere: 'OpenAmer ᑕᒡᕙᓂ ᐃᓕᑦᓴᐅᑎᑦᓯᓗᒍ.',
    copyAuthCode: 'Pijunnautitaunirmut nalunaikkut aajjikitsiuk ammalu ataani ilagijauk.',
    pasteAuthCode: 'Pijunnautitaunirmut nalunaikkut ilagijauk',
    reopenAuthPage: 'Pijunnautitaunirmut quppangaq ammuktuuq',
    reopenSignInPage: 'Isuraqquppangaq ammuktuuq',
    waitingAuthorize: 'Pijunnautitillutit utaqqisunga...',
    signedIn: 'Isuraqsimajunga',
    reopenVerification: 'Takugaqquppangaq ammuktuuq',
    copy: 'Aajjikitsiuk',
    defaultModel: 'Nalligaksaq matali',
    freeTier: 'Akikittuq tiira',
    pro: 'Pru',
    free: 'Akikittuq',
    change: 'Allaguk',
    startChatting: 'Aallaruk',
    startingSignIn: provider => `${provider}ᒧᑦ ᐃᓯᕐᓂᖅ ᐱᒋᐊᖅᑐᖅ...`,
    verifyingCode: provider => `ᓇᓗᓇᐃᒃᑯᑕᐃᑦ ᖃᐅᔨᓴᖅᑕᐅᔪᖅ ${provider} ᐊᑐᖅᖢᒍ...`,
    connectedProvider: provider => `${provider} ᐊᑕᓕᖅᑐᖅ`,
    connectedPicking: provider => `${provider} ᐊᑕᓕᖅᑐᖅ. ᐊᑐᖅᑕᐅᒐᔪᒃᑐᒥᒃ ᐆᒃᑑᑎᒥᒃ ᓂᕈᐊᖅᑐᖅ...`,
    signInWith: provider => `${provider} ᐊᑐᖅᖢᒍ ᐃᓯᕆᑦ`,
    openedBrowser: provider => `${provider} ᒪᑐᐃᖅᑕᕗᑦ ᐃᑭᐊᖅᑭᕕᖕᓂ.`,
    autoBrowser: provider =>
      `${provider} ᒪᑐᐃᖅᑕᕗᑦ ᐃᑭᐊᖅᑭᕕᖕᓂ. OpenAmer ᐊᖏᖅᑕᐅᑎᒍᒃ ᑕᐃᑲᓂ ᐊᒻᒪ ᐃᒻᒥᓂᒃ ᐊᑕᓕᕐᓂᐊᖅᐳᑎᑦ — ᐊᔾᔨᓕᐅᕆᓗᑎᑦ ᓂᐱᑎᕆᓗᑎᓪᓘᓐᓃᑦ ᐱᔭᕆᐊᖃᙱᑦᑐᑎᑦ.`,
    externalPending: provider =>
      `${provider} ᐃᓯᓲᖅ ᓇᖕᒥᓂᖅ CLI ᐊᑐᖅᖢᒍ. ᑖᓐᓇ ᑎᓕᐅᕈᑎ ᐊᐅᓚᑎᒍᒃ ᑎᑎᕋᖅᕕᖕᒥ, ᐅᑎᕐᓗᑎᓪᓗ ᓂᕈᐊᕐᓗᒍ "ᐃᓯᓯᒪᓕᖅᐳᖓ":`,
    deviceCodeOpened: provider => `${provider} ᒪᑐᐃᖅᑕᕗᑦ ᐃᑭᐊᖅᑭᕕᖕᓂ. ᑖᓐᓇ ᓇᓗᓇᐃᒃᑯᑕᖅ ᑎᑎᕋᕈᒃ ᑕᐃᑲᓂ:`,
    price: (input, output) => `${input} ᐃᓯᖅᑐᑦ / ${output} ᐊᓂᔪᑦ ᐊᑐᓂ ᒥᓕᐊᓐ ᐅᖃᐅᓯᐅᑉ ᐃᓚᖏᓐᓄᑦ`,
    docs: provider => `${provider} ᑎᑎᖅᑲᖏᑦ`
  },
  modelPicker: {
    title: 'Matalimik allaguk',
    current: 'Maannaq:',
    unknown: '(Nalunaiqtuq)',
    search: 'Tunijjuit matalillu niqquq...',
    noModels: 'Matalait naniqsimanngittut.',
    addProvider: 'Tunijjimik ilaliuk',
    loadFailed: 'ᒪᑯᓴᓂᒃ ᐅᓯᔭᖅᑎᑦᑎᔪᓐᓃᖅᑐᖅ',
    noAuthenticatedProviders: 'ᓇᓗᓇᐃᖅᑕᐅᓯᒪᔪᑦ ᐱᔨᑦᑎᕋᖅᑎᑦ ᑲᙳᖅᑐᑦ.',
    pro: 'ᐳᕈ',
    proNeedsSubscription: 'ᐳᕈ ᒪᑯᓴᑦ ᐊᑭᓖᓯᒪᔪᒥᒃ OpenAmer ᐃᓚᐅᑎᒥᒃ ᐱᔭᕆᐊᖃᖅᑐᑦ.',
    free: 'ᐊᑭᑐᙱᑦᑐᖅ',
    freeTier: 'ᐊᑭᑐᙱᑦᑐᖅ ᐊᑯᓪᓗᖅ',
    priceTitle: 'ᐃᓕᔅᓯᒪᔪᖅ / ᐊᓂᔅᓯᒪᔪᖅ ᐊᑭᖓ ᒥᓕᐊᓐ ᑎᑎᕋᐅᓯᓄᑦ',
    wasPrice: 'ᐃᓚᐅᖅᑐᖅ'
  },
  modelVisibility: {
    title: 'ᒪᑯᓴᑦ',
    search: 'ᒪᑯᓴᓂᒃ ᕿᓂᕐᓂᖅ',
    noAuthenticatedProviders: 'ᓇᓗᓇᐃᖅᑕᐅᓯᒪᔪᑦ ᐱᔨᑦᑎᕋᖅᑎᑦ ᑲᙳᖅᑐᑦ.',
    addProvider: 'ᐱᔨᑦᑎᕋᖅᑎᒥᒃ ᐃᓚᓯᓗᒍ…'
  },
  shell: {
    windowControls: 'ᐃᒐᓛᖅ ᐊᐅᓚᑦᑎᔾᔪᑏᑦ',
    paneControls: 'ᐃᓚᖅ ᐊᐅᓚᑦᑎᔾᔪᑏᑦ',
    appControls: 'ᐱᓕᕆᐅᑎ ᐊᐅᓚᑦᑎᔾᔪᑏᑦ',
    modelMenu: {
      search: 'ᒪᑯᓴᓂᒃ ᕿᓂᕐᓂᖅ',
      noModels: 'ᒪᑯᓴᑦ ᓇᓂᔭᐅᙱᑦᑐᑦ',
      editModels: 'ᒪᑯᓴᓂᒃ ᐋᖅᑭᒃᓯᓗᒋᑦ…',
      refreshModels: 'ᒪᑯᓴᓂᒃ ᓄᑖᙳᖅᑎᓗᒋᑦ',
      fast: 'ᓱᒃᑲᐃᑦ'
    },
    gatewayMenu: {
      checkingInference: 'Isumaliurnirmik qaujisarniq',
      disconnected: 'Katiqanngittuq',
      openSystem: 'Aulattijjut ilattak ammuk',
      recentActivity: 'Makkuktuk pijjutiqaq',
      viewAllLogs: 'Tamainik nalunaikkutinik takuk →',
      messagingPlatforms: 'Titiraqsimanirmik atuqtautit',
      gateway: 'ᐃᓯᕐᕕᒃ',
      connected: 'ᐃᓚᒃᑐᖅ',
      connecting: 'ᐃᓚᖃᑦᑕᖅᑐᖅ',
      offline: 'ᐃᓚᙱᑦᑐᖅ',
      inferenceReady: 'ᐃᓱᒪᒋᔭᐅᔪᖅ ᐊᑐᐃᓐᓇᖅ',
      inferenceNotReady: 'ᐃᓱᒪᒋᔭᐅᔪᖅ ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
      connection: label => `ᐊᑕᓂᖅ: ${label}`
    },
    approvalMode: {
      title: 'Aallaqqaasiutinik qanurli',
      manual: 'Nammineq',
      manualDescription: 'Apiqutiguk pijjutiqaqtunik aallaqqaasiutinik',
      smart: 'Isumaliuqataq',
      smartDescription: 'Nammineq pijjutiqarnik qaujisarniq, apiqquq atuqtanginnit',
      off: 'Unitqit',
      offDescription: 'Aallaqqaasiutinik apirqanngitqatillugu aulalik',
      ariaLabel: mode => `ᐊᖏᖅᓯᓂᐅᑉ ᐊᑐᕐᓂᖓ: ${mode}`
    },
    statusbar: {
      unknown: 'Nalunaiqtuq',
      restart: 'Aulattijjaaq',
      update: 'Nutaaqiyaut',
      updateInProgress: 'Nutaaqiyaut piqquq',
      closeCommandCenter: 'Aulattijinirmut qitirmiut maturuk',
      openCommandCenter: 'Aulattijinirmut qitirmiut ammuk',
      showTerminal: 'Titiraqsimavik takuk',
      openModelPicker: 'ᒪᑕᓕᕆᔾᔪᑎᓂᒃ ᓂᕈᐊᕐᓇᖅ ᒪᑐᐃᖅᓯᓗᒍ',
      modelPinned: 'ᐃᓕᑦ ᓴᖅᑭᑦᑎᖅᓯᒪᔪᖅ; ᓄᑖᑦ ᐅᖃᓕᒫᖅᑏᑦ ᐊᑐᖅᑕᐅᖃᑦᑕᖅᑐᑦ ᑖᔅᓱᒥᖓ ᐃᓚᒋᔭᐅᔪᑦ ᓇᓕᒧᒌᓐᓇᖅᑐᖅ ᐃᓂᒋᔭᖓᓄᑦ.',
      hideTerminal: 'ᑎᑎᕋᐅᑎᕕᒃ ᐃᔾᔪᐊᖅᑎᑦᑎᓂᖅ',
      gateway: 'ᐃᓯᕐᕕᒃ',
      gatewayReady: 'ᐊᑐᐃᓐᓇᖅ',
      gatewayNeedsSetup: 'ᐋᖅᑭᒃᓯᒋᐊᖃᖅᑐᖅ',
      gatewayChecking: 'Qaujisarniq',
      gatewayConnecting: 'Attautiniq',
      gatewayOffline: 'Ilagiangit',
      gatewayRestarting: 'Aallarniq…',
      gatewayTitle: 'OpenAmer isumaliurnikkut ammuuqti qanuinnginiq',
      agents: 'Ikajuqtiit',
      closeAgents: 'Matuit ikajuqtiit',
      openAgents: 'Ammuit ikajuqtiit',
      openCron: 'Ammuit Cron sulit',
      openWebhooks: 'Ammuit Webhooks',
      starmap: 'Eqqaamasuutikkut graph',
      openStarmap: 'Ammuit eqqaamasuutikkut graph',
      turnRunning: 'Aulajuq',
      currentTurnElapsed: 'Maaqquq uqallautiniq piiqsimajuq',
      contextUsage: 'Tunngavik atuqtauniq',
      contextUsagePanel: {
        categories: {
          conversation: 'Uqallautiniq',
          memory: 'Eqqaamasuutit',
          rules: 'Maligait',
          skills: 'Pijunnautit',
          subagent_definitions: 'Ilagiit aulattijit nallunaijautit',
          system_prompt: 'Aulattiji uqausiq',
          tool_definitions: 'Sanautit nallunaijautit',
          mcp: 'MCP'
        },
        empty: 'Tukisigiarniq qaujimajautit suli sunait',
        loading: 'Ilivannniq qanuriliuqsimajut…',
        title: 'Tukisigiarniq atuqpallianingit',
        percentFull: percent => `${percent}% ᑕᑕᑦᑐᖅ`,
        tokenSummary: (used, max) => `${used} / ${max} ᐅᖃᐅᓯᐅᑉ ᐃᓚᖏᑦ`
      },
      openContextUsage: 'Matuikkit tukisigiarniq atuqpallianingit qanuriliuqsimajut',
      session: 'Kattimajjut',
      runtimeSessionElapsed: 'Aulattijjut kattimajjut aturniq',
      yoloOn:
        'YOLO malittuq — ajurnaqtut aulattijjutit namminiq angiruttit. Qaijjut nungujjaujjarit. Shift+click tamainarmik asijjirijjut.',
      yoloOff:
        'YOLO nungujjuq — qaijjut ajurnaqtut aulattijjutit namminiq angiruttit. Shift+click tamainarmik asijjirijjut.',
      modelNone: 'Sunait',
      noModel: 'Miksaq sunait',
      switchModel: 'Miksaq asijjirijjut',
      webhooks: 'webhookit',
      commitsBehind: (count, branch) => `${count} ᐊᓯᔾᔨᐅᑎ${count === 1 ? '' : 's'} ᑭᖑᓪᓕᐅᖅᑐᖅ ${branch}`,
      desktopVersion: version => `OpenAmer ᖃᕆᑕᐅᔭᒧᑦ ᐱᓕᕆᔾᔪᑎᐅᑉ ᓈᓴᐅᑖ ${version}`,
      backendVersion: version => `ᑐᓄᐊᓂ ᐱᓕᕆᔾᔪᑎᐅᑉ ᓈᓴᐅᑖ ${version}`,
      clientLabel: version => `ᐊᑐᖅᑎᐅᑉ ᐱᓕᕆᔾᔪᑎᐅᑉ ᓈᓴᐅᑖ ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ᐅᖓᓯᒃᑐᖅ: ${host}`,
      connectionCloud: host => `ᓄᕗᔭᖅ: ${host}`,
      connectionCloudTooltip: host => `OpenAmer ᓄᕗᔭᖓᓄᑦ ᐊᑦᑕᑕᖅᓯᒪᔪᖅ ${host} · ᓇᕿᓪᓗᒍ ᐊᐅᓚᑎᓂᐊᕐᓗᒍ`,
      connectionSshTooltip: host => `SSH ᐊᑐᖅᖢᒍ ᐊᑦᑕᑕᖅᓯᒪᔪᖅ ${host} · ᓇᕿᓪᓗᒍ ᐊᐅᓚᑎᓂᐊᕐᓗᒍ`,
      connectionRemoteTooltip: host => `ᐅᖓᓯᒃᑐᒥ ᑐᓄᐊᓂ ᐱᓕᕆᔾᔪᑎᒧᑦ ᐊᑦᑕᑕᖅᓯᒪᔪᖅ ${host} · ᓇᕿᓪᓗᒍ ᐊᐅᓚᑎᓂᐊᕐᓗᒍ`,
      backendLabel: version => `ᑐᓄᐊᓂ ᐱᓕᕆᔾᔪᑎᐅᑉ ᓈᓴᐅᑖ ${version}`,
      commit: sha => `ᐊᓯᔾᔨᐅᑎ ${sha}`,
      branch: branch => `ᐊᕕᒃᓯᒪᓂᖅ ${branch}`,
      subagents: count => `${count} ᐃᑲᔪᖅᑎ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ᐊᔪᖅᑐᖅ`,
      running: count => `${count} ᐃᖏᕐᕋᔪᖅ`,
      cron: 'ᐱᓕᕆᓂᒃᓴᓂᒃ ᐋᖅᑭᒃᓱᐃᔾᔪᑎ',
      modelTitle: (provider, model) => `ᐆᒃᑑᑎ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      noOptions: 'ᑕᒪᓐᓇ ᒪᑭᕝᕕᐅᑉ ᓂᕈᐊᕈᑎᒃᓴᖃᙱᑦᑐᖅ.',
      options: 'ᓂᕈᐊᕈᑏᑦ',
      thinking: 'ᐃᓱᒪᓂᖅ',
      fast: 'ᓱᒃᑲᐃᔪᖅ',
      effort: 'ᐊᔪᙱᓐᓂᖅ',
      minimal: 'ᐊᑕᐅᓯᕐᓂᖅ',
      low: 'ᓄᒃᑎᖅ',
      medium: 'ᐊᖏᓐᓂᖅ',
      high: 'ᖁᑦᑎᓂᖅ',
      xhigh: 'ᖁᑦᑎᓂᕐᓂᖅ',
      max: 'ᐊᖏᓛᖅ',
      ultra: 'ᐅᓪᑕᕋ',
      updateFailed: 'ᒪᑕᓕ ᓂᕈᐊᕈᑎ ᓄᑖᙳᕆᐊᖅᑎᑦᑎᓂᖅ ᐊᔪᙱᑦᑐᖅ',
      fastFailed: 'ᓱᒃᑲᐃᔪᖅ ᐱᓕᕆᐊᖅ ᓄᑖᙳᕆᐊᖅᑎᑦᑎᓂᖅ ᐊᔪᙱᑦᑐᖅ'
    }
  },
  rightSidebar: {
    aria: 'ᑎᑎᕋᐅᔭᒥ ᓴᐃᑕᐹᕐ',
    panelsAria: 'ᑎᑎᕋᐅᔭᒥ ᓴᐃᑕᐹᕐ ᐃᓚᖏᑦ',
    files: 'ᕕᓕᑦ ᐊᐅᓚᑦᑎᔾᔪᑎᖏᑦ',
    terminal: 'ᑕᕐᒥᓇᓪ',
    noFolderSelected: 'ᓇᓂᓕᐅᑎ ᓂᕈᐊᖅᑕᐅᓯᒪᖏᑦᑐᖅ',
    changeCwdTitle: 'ᐊᐅᓚᑦᑎᔾᔪᑎ ᓇᓂᓕᐅᑎ ᐅᑎᖅᑮᓗᒍ',
    remotePickerTitle: 'ᖃᓂᒋᔭᐅᔪᒥ ᓇᓂᓕᐅᑎ ᓂᕈᐊᕐᓗᒍ',
    remotePickerDescription: 'ᑎᓯᒪᔪᒥ ᐊᐅᓚᑦᑎᔾᔪᑎᒥ ᓇᓂᓕᐅᑎᓂᒃ ᕿᓂᕐᓗᒋᑦ',
    remotePickerSelect: 'ᓇᓂᓕᐅᑎ ᓂᕈᐊᕐᓗᒍ',
    openFolder: 'ᓇᓂᓕᐅᑎ ᒪᑐᐃᖅᓯᓗᒍ',
    refreshTree: 'ᓇᐹᖅᑐᖅ ᓄᑖᙵᖅᑎᓪᓗᒍ',
    collapseAll: 'ᓇᓂᓕᐅᑎᓕᒫᑦ ᐃᓚᐃᓐᓇᕐᓗᒋᑦ',
    previewUnavailable: 'ᓯᕗᓪᓕᖅᐹᖅ ᐊᑐᐃᓐᓇᖏᑦᑐᖅ',
    noProjectTitle: 'ᐱᓕᕆᔾᔪᑎ ᐊᑐᐃᓐᓇᖏᑦᑐᖅ',
    noProjectBody: 'ᐱᓕᕆᔾᔪᑎ ᒪᑐᐃᖅᓯᓗᒍ ᕕᓕᖏᑦ ᕿᓂᕈᓐᓇᖅᓯᒪᓗᑎᒃ ᐊᓯᔾᔩᑦ ᕿᒥᕐᕈᓗᒋᑦ.',
    noProjectOpen: 'ᒪᑐᐃᖅᓯᒪᔪᖅ ᐱᓕᕆᔾᔪᑎ ᐊᑐᐃᓐᓇᖏᑦᑐᖅ',
    noDiffs: 'ᐊᓯᔾᔩᑦ ᐊᑐᐃᓐᓇᖏᑦᑐᑦ',
    unreadableTitle: 'ᐅᖃᓕᒫᖅᑕᐅᔪᓐᓇᖏᑦᑐᖅ',
    emptyTitle: 'ᐃᓗᓕᖃᖏᑦᑐᖅ',
    emptyBody: 'ᑖᔅᓱᒥᖓ ᐱᕐᕈᓯᕆᔭᐅᔪᖅ ᐃᓗᓕᖃᖏᑦᑐᖅ.',
    treeErrorTitle: 'ᓇᐹᖅᑐᖅ ᑕᒻᒪᖅᓯᒪᔪᖅ',
    treeErrorBody: 'ᓇᓕᐊᖅ ᓇᐹᖅᑐᖅ ᑕᒻᒪᖅᓯᒪᔪᕐᒥᒃ ᐊᑕᐅᓯᖅᑎᑦᑎᔪᖅ ᑖᔅᓱᒥᖓ ᐱᕐᕈᓯᕆᔭᐅᔪᖅ ᓴᖅᑭᑎᓂᕐᒥᒃ.',
    tryAgain: 'ᐊᑕᐅᓯᕐᓴᒥᒃ ᐅᔾᔨᕆᑦ',
    loadingTree: 'ᓇᓕᐊᖅ ᓇᐹᖅᑐᖅ ᐱᒋᐊᖅᑎᑦᑎᓂᖅ',
    loadingFiles: 'ᓇᓕᐊᑦ ᐱᒋᐊᖅᑎᑦᑎᓂᖅ',
    terminalHide: 'ᑎᕐᒥᓇᓪ ᐃᔨᐅᔾᔨᓂᖅ',
    terminalsAria: 'ᑎᕐᒥᓇᓪᑦ',
    terminalNew: 'ᓄᑖᖅ ᑎᕐᒥᓇᓪ',
    terminalCloseOthers: 'ᐊᓯᖏᓐᓂᒃ ᒪᑐᐃᓂᖅ',
    terminalCloseAll: 'ᑕᒪᕐᒥᒃ ᒪᑐᐃᓂᖅ',
    addToChat: 'ᐅᖃᑎᒌᓐᓂᕐᒧᑦ ᐃᓚᓕᐅᑎᓂᖅ',
    folderTip: cwd => `${cwd} — ᓇᕿᓪᓗᒍ ᐊᓯᔾᔨᕐᓗᒍ ᑐᖅᑯᐃᕕᒃ`,
    couldNotPreview: path => `ᑕᑯᒋᐊᕈᓐᓇᙱᑕᖅ ${path}`,
    unreadableBody: error => `ᐅᓇ ᑐᖅᑯᐃᕕᒃ ᐅᖃᓕᒫᕈᓐᓇᙱᑕᖅ (${error}).`
  },
  preview: {
    tab: 'ᓯᕗᓪᓕᖅᐸᐅᑎ',
    closeOthers: 'ᐊᓯᖏᓐᓂᒃ ᒪᑐᐃᓂᖅ',
    closeToRight: 'ᓴᓐᓂᕐᒧᑦ ᒪᑐᐃᓂᖅ',
    closeAll: 'ᑕᒪᕐᒥᒃ ᒪᑐᐃᓂᖅ',
    closePane: 'ᓯᕗᓪᓕᖅᐸᐅᑎ ᐃᒐᓛᖅ ᒪᑐᐃᓂᖅ',
    loading: 'ᓯᕗᓪᓕᖅᐸᐅᑎ ᐱᒋᐊᖅᑎᑦᑎᓂᖅ',
    unavailable: 'ᓯᕗᓪᓕᖅᐸᐅᑎ ᐊᑐᐃᓐᓇᖏᑦᑐᖅ',
    opening: 'ᒪᑐᖅᑕᐅᓂᖅ...',
    hide: 'ᓴᐃᒻᒪᑎᑦ',
    openPreview: 'ᓇᐃᑐᖅᑕᐅᓂᖅ ᒪᑐᖅᑎᑦ',
    openInBrowser: 'ᖃᕋᓴᐅᔭᕐᒥ ᒪᑐᖅᑎᑦ',
    sourceLineTitle: 'ᓂᕈᐊᖅᑎᑦᑎᓂᖅ · shift-click ᐊᖏᓪᓗᒍ · ᓯᑎᕆᓂᖅ ᑎᑎᕋᐅᑎᒧᑦ',
    source: 'ᐊᐱᖅᑯᑎ',
    renderedPreview: 'ᓇᐃᑐᖅᑕᐅᓂᖅ',
    diff: 'ᐊᔾᔨᒌᙱᑦᑐᖅ',
    unknownSize: 'ᐊᖏᓂᖅ ᐃᓕᓴᐅᙱᑦᑐᖅ',
    binaryTitle: 'ᐅᑯᐊ ᒪᕐᕈᐃᑦ ᓇᓗᓇᐃᔭᐅᔪᖅ ᐱᔾᔪᓯᐅᔪᖅ',
    largeTitle: 'ᐅᑯᐊ ᐱᔾᔪᓯᖅ ᐊᖏᔪᖅ',
    previewAnyway: 'ᓇᐃᑐᖅᑕᐅᓂᖅ ᑭᓯᐊᓂ',
    truncated: '512 KB ᓄᕐᒃᑲᓐᓂᖅ ᓇᓗᓇᐃᔭᐃᓂᖅ.',
    noInlineTitle: 'ᐃᓗᐊᓂ ᓇᐃᑐᖅᑕᐅᓂᖅ ᐃᓐᓇᖅ',
    edit: 'ᐋᖅᑭᒃᑎᑦ',
    editing: 'ᐋᖅᑭᒃᑕᐅᓂᖅ',
    unsavedChanges: 'ᓴᐃᒪᓐᓂᙱᑦᑐᑦ ᐊᓯᔾᔨᐅᓂᖏᑦ',
    diskChangedTitle: 'ᐱᔾᔪᓯᖅ ᐊᓯᔾᔨᖅᑕᐅᓯᒪᔪᖅ ᑎᑎᕋᐅᓯᕐᒥ',
    diskChangedBody:
      'ᐅᑯᐊ ᐱᔾᔪᓯᖅ ᐊᓯᔾᔨᖅᑕᐅᓯᒪᔪᖅ ᒪᑐᖅᑕᐅᓂᕐᓂᑦ. ᐊᓯᔾᔨᖅᑕᐅᓗᓂ ᐱᓕᕆᐊᕆᔭᐃᑦ ᓄᑖᑦ, ᐅᕝᕙᓘᓐᓃᑦ ᓴᐃᒪᓐᓂᙱᑦᑐᑦ ᐊᓯᔾᔨᐅᓂᖏᑦ ᓴᐃᒻᒪᑕ ᐊᒻᒪ ᐅᐊᔪᖅᑕᐅᓗᓂ?',
    overwrite: 'ᐊᓯᖏᓗᒍ',
    discardReload: 'ᐲᔭᕐᓗᒍ ᐊᒻᒪᓗ ᐅᓯᕐᓗᒍ',
    console: {
      deselect: 'ᑎᑎᕋᐅᔭᖅ ᓂᕈᐊᙱᓗᒍ',
      select: 'ᑎᑎᕋᐅᔭᖅ ᓂᕈᐊᕐᓗᒍ',
      copyFailed: 'ᑲᓐᓱᓗ ᓴᖅᑭᑕᐅᔪᖅ ᐊᔾᔨᓕᐅᕈᓐᓇᙱᑦᑐᖅ',
      copyEntry: 'ᐅᑯᐊ ᑎᑎᕋᐅᔭᖅ ᐊᔾᔨᓕᐅᕐᓗᒍ',
      sendEntry: 'ᐅᑯᐊ ᑎᑎᕋᐅᔭᖅ ᐊᖏᖅᑲᖅᑎᑦᑎᓂᕐᒧᑦ ᐊᖏᖅᑲᖅᑎᑦᑎᓗᒍ',
      resize: 'ᓇᓗᓇᐃᕈᑎ ᑲᓐᓱᓗ ᐊᖏᓂᖓᓂ ᐊᓯᖏᓗᒍ',
      title: 'ᓇᓗᓇᐃᕈᑎ ᑲᓐᓱᓗ',
      sendToChat: 'ᐊᖏᖅᑲᖅᑎᑦᑎᓗᒍ',
      copySelected: 'ᓂᕈᐊᖅᑕᐅᔪᖅ ᑲᓕᑉᐸᑦᒧᑦ ᐊᔾᔨᓕᐅᕐᓗᒍ',
      copyAll: 'ᑕᒪᕐᒥᒃ ᑲᓕᑉᐸᑦᒧᑦ ᐊᔾᔨᓕᐅᕐᓗᒍ',
      copy: 'ᐊᔾᔨᓕᐅᕐᓗᒍ',
      clear: 'ᐲᔭᕐᓗᒍ',
      empty: 'ᑲᓐᓱᓗ ᑐᓴᐅᒪᔾᔪᑏᑦ ᓱᓕ ᐱᑕᖃᙱᑦᑐᑦ.',
      promptHeader: 'ᓇᓗᓇᐃᕈᑎ ᑲᓐᓱᓗ:',
      sentTitle: 'ᐊᖏᖅᑲᖅᑎᑕᐅᓯᒪᔪᖅ',
      messages: count => `${count} ᐊᐅᓚᑦᑎᕕᐅᑉ ᑐᓴᒐᒃᓴᖏᑦ`,
      selected: count => `${count} ᓂᕈᐊᖅᑕᐅᔪᑦ`,
      sentMessage: count => `${count} ᑎᑎᖅᑲᖅᑕᐅᔪᑦ${count === 1 ? 'y' : 'ies'} ᐃᓚᔭᐅᔪᑦ ᑎᑎᕋᕐᕕᒻᒧᑦ`
    },
    web: {
      appFailedToBoot: 'ᓇᓗᓇᐃᕈᑎ ᐱᓕᕆᔾᔪᑎ ᐊᐅᓚᔪᓐᓇᙱᑦᑐᖅ',
      serverNotFound: 'ᑐᓐᓇᖅᑎᑦᑎᔨ ᓇᓂᔭᐅᙱᑦᑐᖅ',
      failedToLoad: 'ᓇᓗᓇᐃᕈᑎ ᐅᓯᕈᓐᓇᙱᑦᑐᖅ',
      tryAgain: 'ᐊᑕᖏᓐᓂᖅ',
      restarting: 'OpenAmer ᐅᑎᖅᑎᕆᔪᖅ...',
      askRestart: 'OpenAmer ᐊᐱᕆᓗᒍ ᓴᕕᖅ ᐅᑎᖅᑎᕆᓗᒍ',
      restartingTitle: 'ᕿᒥᕐᕈᑎ ᓴᕕᖅ ᐅᑎᖅᑎᕆᔪᖅ',
      restartingMessage: 'OpenAmer ᐊᒥᒃᓴᐅᔪᖅ ᐱᕙᓪᓕᐊᔪᖅ. ᐱᕙᓪᓕᐊᓂᖅ ᑕᑯᓗᒍ ᕿᒥᕐᕈᑎ ᑎᑎᕋᐅᑎᖓᓂ.',
      restartFailed: 'ᓴᕕᖅ ᐅᑎᖅᑎᕆᓂᖅ ᐊᔪᙱᑦᑐᖅ',
      hideConsole: 'ᕿᒥᕐᕈᑎ ᑎᑎᕋᐅᑎ ᑕᑯᙱᑦᑎᓗᒍ',
      showConsole: 'ᕿᒥᕐᕈᑎ ᑎᑎᕋᐅᑎ ᑕᑯᑦᑎᓗᒍ',
      hideDevTools: 'ᕿᒥᕐᕈᑎ DevTools ᑕᑯᙱᑦᑎᓗᒍ',
      openDevTools: 'ᕿᒥᕐᕈᑎ DevTools ᒪᑐᐃᓗᒍ',
      unknownError: 'ᓇᓗᓇᐃᔭᖅᑕᐅᙱᑦᑐᖅ ᑕᒻᒪᖅᑯᑎ',
      restartedTitle: 'ᕿᒥᕐᕈᑎ ᓴᕕᖅ ᐅᑎᖅᑎᕆᓚᐅᖅᓯᒪᔪᖅ',
      reloadingNow: 'ᕿᒥᕐᕈᑎ ᒫᓐᓇ ᐅᑎᖅᑎᕆᔪᖅ.',
      restartFailedTitle: 'ᕿᒥᕐᕈᑎ ᐅᑎᖅᑎᕆᓂᖅ ᐊᔪᙱᑦᑐᖅ',
      restartFailedMessage: 'OpenAmer ᓴᕕᖅ ᐅᑎᖅᑎᕆᔪᓐᓇᙱᑦᑐᖅ.',
      stillWorking: 'OpenAmer ᓱᓕ ᐱᕙᓪᓕᐊᔪᖅ, ᑭᓯᐊᓂ ᐅᑎᖅᑎᕆᓂᖅ ᖃᓄᐃᓕᓐᓂᖓ ᑎᑭᙱᑦᑐᖅ. ᓴᕕᖅ ᐊᖅᑯᑎᖓ ᓯᕗᓂᒃᑯᕕᒃ ᐱᕙᓪᓕᐊᔪᖅ.',
      workspaceReloading: 'ᐱᓕᕆᐊᖑᔪᖅ ᐊᓯᑦᑎᓚᐅᖅᓯᒪᔪᖅ, ᕿᒥᕐᕈᑎ ᐅᑎᖅᑎᕆᔪᖅ',
      moduleMimeDescription:
        'Module ᑎᑎᕋᐅᓯᖅ MIME type ᐊᒃᑐᖅᑕᐅᔪᖅ ᑐᖃᐅᑎᑕᐅᔪᖅ. ᑕᒪᓐᓇ ᐅᓄᖅᑐᖅ ᓇᓗᓇᐃᖅᓯᔪᖅ static file ᓴᕕᖅ Vite/React app ᑐᖃᐅᑎᑦᑎᔪᖅ, project dev ᓴᕕᖅ ᐃᓚᒋᔭᐅᙱᑦᑐᖅ.',
      unreachableDescription: 'ᕿᒥᕐᕈᑎ ᒪᒃᐱᖅ ᐊᔪᙱᑦᑐᖅ.',
      fallbackTitle: 'ᕿᒥᕐᕈᑎ',
      lookingRestart: taskId => `OpenAmer ᕿᓂᖅᑐᖅ ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᓄᑦ ᑐᓂᔨᖃᕆᓴᐅᔭᕐᒥᒃ ᐱᒋᐊᖅᑎᑕᒃᓴᒥᒃ (${taskId})`,
      startRestartFailed: message => `ᑐᓂᔨᖃᕆᓴᐅᔭᖅ ᐱᒋᐊᖅᑎᒋᐊᕈᓐᓇᙱᑕᖅ: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ᐱᔭᕇᖅᑐᖅ ᐱᒋᐊᖅᑎᒋᐊᖅᑐᒍ ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᓄᑦ ᑐᓂᔨᖃᕆᓴᐅᔭᖅ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ᐱᔨᑦᑎᕋᖅᑎᐅᑉ ᐱᒋᐊᖅᑎᑕᐅᒃᑲᓐᓂᕐᓂᖓ ᐊᔪᖅᑐᖅ: ${message}`,
      fileChanged: url => `ᑎᑎᖅᑲᖅ ᐊᓯᔾᔨᖅᑐᖅ, ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᖅ ᐃᓕᔭᐅᒃᑲᓐᓂᖅᑐᖅ: ${url}`,
      filesChanged: (count, url) => `${count} ᑎᑎᖅᑲᓂ ᐊᓯᔾᔨᕐᓃᑦ, ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᖅ ᐃᓕᔭᐅᒃᑲᓐᓂᖅᑐᖅ: ${url}`,
      watchFailed: message => `ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᒃᓴᐅᑉ ᑎᑎᖅᑲᖓ ᖃᐅᔨᓴᖅᑕᐅᔪᓐᓇᙱᑦᑐᖅ: ${message}`,
      loadFailedConsole: (code, message) => `ᐃᓕᓯᓂᖅ ᐊᔪᖅᑐᖅ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ᒪᑐᐃᕐᓗᒍ ${url}`
    },
    linkHint: '⌘/Ctrl-ᑎᑭᖃᑦᑕᕐᓂᖅ ᓴᖅᑭᑕᐅᔪᓂᒃ ᐊᑎᖓᕐᓂᖅ',
    closeTab: label => `ᒪᑐᓗᒍ ${label}`,
    binaryBody: label => `${label} ᓯᕗᓂᐊᒍᑦ ᑕᑯᔭᐅᓗᓂ ᐅᖃᓕᒫᒐᒃᓴᐅᙱᑦᑐᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᓐᓇᖅᑐᖅ.`,
    largeBody: (label, size) => `${label} ᐊᖏᓂᖓ ${size}. OpenAmer ᓯᕗᓪᓕᕐᓂᒃ 512 ᑭᓗᐸᐃᑦᓂᒃ ᑭᓯᐊᓂ ᓴᖅᑭᑎᑦᑎᓂᐊᖅᑐᖅ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ᓱᓕ ᐃᓚᓕᐅᔾᔭᐅᔪᓐᓇᖅᑐᖅ ᑐᑭᓯᒍᑎᒃᓴᐅᓗᓂ.`,
    saveFailed: message => `ᑐᖅᑯᕈᓐᓇᙱᑕᖅ: ${message}`
  },
  zones: {
    showHeader: 'ᖁᓛᓂ ᓴᖅᑭᑎᑦᑎ',
    hideHeader: 'ᖁᓛᓂ ᐃᔾᔪᐊᖅᑎᑦᑎ',
    minimize: 'ᒥᑭᔪᐊᖅᑎᑦᑎ',
    restore: 'ᐅᑎᖅᑎᑦᑎ',
    closeRunningTitle: 'ᐱᕙᓪᓕᐊᔪᒥᒃ ᑕᐱᕐᒥᒃ ᒪᑐᐃᖅᓯᓂᐊᕕᑦ?',
    closeRunningBody:
      'ᐅᓇ ᐅᖃᓕᒫᕐᓂᖅ ᐱᓕᕆᐊᖃᖅᐳᖅ (ᐅᕝᕙᓘᓐᓃᑦ ᐃᓕᓴᐃᔾᔪᑎᓐᓂᒃ ᐅᑕᖅᑭᐊᖅᑐᖅ). ᑕᐱᕐᒥᒃ ᒪᑐᐃᖅᓯᐊᖅᑎᓪᓗᒍ ᐃᔾᔪᐊᖅᑎᑦᑎᐳᖅ — ᑲᑎᒪᓂᖅ ᐱᕙᓪᓕᐊᓂᖓᓂᒃ ᓄᖅᑲᖅᑎᑦᑎᙱᑦᑐᖅ ᐊᒻᒪ ᓴᓂᐊᓃᑦᑐᖅ ᐅᑎᖅᑎᑦᑎᔪᓐᓇᖅᐳᖅ.',
    closeRunningConfirm: 'ᑕᐱᖅ ᒪᑐᐃᖅᓯ',
    closeOthers: 'ᐊᓯᖏᑦ ᒪᑐᐃᖅᓯᒋᑦ',
    closeToRight: 'ᑎᓄᐊᕐᒧᑦ ᒪᑐᐃᖅᓯᒋᑦ',
    closeAll: 'ᑕᒪᐃᓐᓂᒃ ᒪᑐᐃᖅᓯᒋᑦ',
    newSessionTab: 'ᓄᑖᖅ ᑲᑎᒪᓂᕐᒧᑦ ᑕᐱᖅ',
    dirUp: 'ᖁᓛᕐᒧᑦ',
    dirDown: 'ᐊᑖᕐᒧᑦ',
    dirLeft: 'ᓴᓇᐅᑎᒧᑦ',
    dirRight: 'ᑎᓄᐊᕐᒧᑦ',
    pluginDisabledBody: 'ᐃᑳᖅ ᐅᑎᖅᑎᑦᑎᓂᐊᕐᓗᒍ, ᐃᓕᓴᐃᔨᕕᓂ → ᐃᓚᐅᑎᑦᑎᔾᔪᑎᓂ ᐱᑐᐃᓐᓇᖅᑎᑦᑎᓗᒍ.',
    editTitle: 'ᐃᓂᒃᑯᑦ',
    editHint: 'ᐃᓂᒃᑯᑦ ᓂᕈᐊᕐᓗᒍ, ᐅᕝᕙᓘᓐᓃᑦ ᐃᑳᕐᓂᖏᓐᓂᒃ ᐊᒃᓱᕈᕐᓗᒋᑦ ᐃᓂᒃᑯᑦ ᕿᓚᖓᓄᑦ. ᐃᓂᖅ ᑎᓄᐊᕐᒧᑦ ᑎᑎᕋᖅᑕᐅᓗᓂ ᐊᔾᔨᖅᑎᑦᑎᓂᐊᖅᐳᖅ.',
    reset: 'ᐊᐃᑦᑕᖅᑎᑦᑎ',
    templates: 'ᐊᔾᔨᖑᔪᑦ',
    custom: 'ᓇᒡᓕᒋᔭᐅᔪᖅ',
    newGridLayout: 'ᓄᑖᖅ ᒍᕆᑦ ᐃᓂᒃᓴᖅ',
    saveCurrentAs: 'ᒫᓐᓇᐅᔪᖅ ᐃᓂᒃᓴᖅ ᓴᓂᕐᕙᐃᒍᑦ ᐊᔾᔨᒋᔭᐅᔪᖅ',
    nameLayoutPlaceholder: 'ᑕᐃᔭᐅᑎᒍᑦ ᑖᓐᓇ ᐃᓂᒃᓴᖅ…',
    zoneEditorTitle: 'ᐃᓂᖅ ᐋᖅᑭᒃᓯᔨ',
    editorHintPre: 'ᓇᕿᓱᒍ ᐊᕕᖅᑕᐅᓂᖅ ·',
    editorHintPost: 'ᓱᒃᑎ ᓯᐅᖅᑎᑦᑎᔪᖅ · ᐃᓂᒃᓴᑦ ᐊᒃᑐᖅᑕᐅᒍᑦ ᐊᑎᖅᓯᐅᓂᖅ · ᐃᓚᒋᔭᐅᔪᑦ ᓯᓈᑦ ᐊᒃᑐᖅᑕᐅᒍᑦ ᐊᖏᓂᖅᓴᐅᑎᑦᑎᓂᖅ',
    templateColumns: 'ᑯᓚᒻᑦ',
    templateRows: 'ᕈᐃᑦ',
    templateGrid: 'ᒍᕆᑦ',
    templatePriority: 'ᓯᕗᓪᓕᖅᐸᐅᔭᖅ',
    saveApply: 'ᓴᓂᕐᕙᐃᒍᑦ & ᐊᑐᖅᑎᑦᑎᒍᑦ',
    notExpressible: 'ᑖᓐᓇ ᐃᓂᒃᓴᖅ ᐃᓚᒋᔭᐅᔪᖅ (ᐱᓐᕗᐃᓪ) — ᐅᖃᐅᓯᖃᕈᓐᓇᙱᑦᑐᖅ ᐃᓚᒋᔭᐅᔪᑦ ᐊᕕᖅᑕᐅᓂᑦ ᒫᓐᓇᓕ',
    split: dir => `ᐊᕕᓪᓗᒍ ${dir}`,
    move: dir => `ᓅᓪᓗᒍ ${dir}`,
    pluginDisabled: pluginId => `ᐃᓚᒍᑕᖅ "${pluginId}" ᐊᑐᕈᓐᓃᖅᑎᑕᖅ`,
    missingPane: paneId => `ᐃᒐᓛᖅ ᐊᒥᒐᖅᑐᖅ: ${paneId}`,
    deletePreset: name => `ᐲᕐᓗᒍ ${name}`,
    zoneTag: index => `ᐃᓂ ${index}`,
    mergeZones: count => `ᑲᑎᑎᓪᓗᒋᑦ ${count} ᐃᓂᐅᔪᑦ`,
    customZoneName: count => `ᓇᒻᒥᓂᖅ ᐋᖅᑭᒃᓯᒪᔪᖅ ${count}-ᐃᓂᓕᒃ`,
    layoutNamePlaceholder: fallback => `ᐋᖅᑭᒃᓯᒪᓂᐅᑉ ᐊᑎᖓ (${fallback})`,
    zoneCount: count => `${count} ᐃᓂᐅᔪᑦ`
  },
  assistant: {
    thread: {
      loadingSession: 'ᑎᑭᑎᑦᑎᓂᖅ ᐱᓕᕆᐊᖅ',
      showEarlier: 'ᓴᐃᒻᒪᑎᑦᑎᒍᑦ ᓯᕗᓂᒃᑲᓐᓂᑦ ᑐᓴᒐᒃᓴᑦ',
      loadingResponse: 'OpenAmer ᑎᑭᑎᑦᑎᔪᖅ ᑭᐅᔾᔪᑎᒥᒃ',
      thinking: 'ᐃᓱᒪᓂᖅ',
      copy: 'ᐊᔾᔨᖅᓱᐃᓂᖅ',
      refresh: 'ᓄᑖᙳᖅᑎᑦᑎᓂᖅ',
      moreActions: 'ᐊᓯᖏᑦ ᐱᔭᕆᐊᓕᑦ',
      branchNewChat: 'ᓄᑖᒥ ᐅᖃᖃᑎᖃᕐᓂᕐᒥ ᐃᓚᒋᔭᐅᓂᖅ',
      dismissError: 'ᐱᕋᐅᑎᒥᒃ ᓄᖅᑲᖅᑎᑦᑎ',
      readAloudFailed: 'ᓂᐱᒃᑯᑦ ᐅᖃᓕᒫᓂᖅ ᐱᕋᐅᑎᓯᒪᔪᖅ',
      preparingAudio: 'ᓂᐱᒃᑯᑦ ᐅᖃᓕᒫᓂᕐᒥᒃ ᐱᕙᓪᓕᐊᑎᑦᑎᓂᖅ...',
      stopReading: 'ᐅᖃᓕᒫᓂᕐᒥᒃ ᓄᖅᑲᖅᑎᑦᑎ',
      readAloud: 'ᓂᐱᒃᑯᑦ ᐅᖃᓕᒫᓂᖅ',
      editMessage: 'ᑐᓴᐅᑎᒐᕐᒥᒃ ᐋᖅᑭᒃᓯᓂᖅ',
      expandMessage: 'ᑐᓴᐅᑎᒐᕐᒥᒃ ᐊᖏᓪᓕᑎᑦᑎᓂᖅ',
      scrollToBottom: 'ᓄᕙᒻᒧᑦ ᐊᕕᒃᓯᓂᖅ',
      stop: 'ᓄᖅᑲᖅᑎᑦᑎ',
      restorePrevious: 'ᓵᖅᐳᖅ ᓇᒧᙵᐅᑎᒥᒃ ᐅᑎᖅᑎᑦᑎᓂᖅ',
      restoreCheckpoint: 'ᓇᒧᙵᐅᑎᒥᒃ ᐅᑎᖅᑎᑦᑎᓂᖅ',
      restoreFromHere: 'ᓇᒧᙵᐅᑎᒥᒃ ᐅᑎᖅᑎᑦᑎᓂᖅ — ᑖᓐᓇ ᐊᐱᖅᓱᐃᔾᔪᑎ ᐅᑎᖅᑯᑎᑦᑎᓂᖅ',
      restoreTitle: 'ᑖᓐᓇ ᓇᒧᙵᐅᑎᒧᑦ ᐅᑎᖅᑎᑦᑎᓂᖅ?',
      restoreBody: 'ᑖᓐᓇ ᐊᐱᖅᓱᐃᔾᔪᑎ ᑭᖑᓂᐊᒍᑦ ᑕᒪᐃᓐᓂ ᐅᖃᖃᑎᖃᕐᓂᕐᒥᑦ ᓄᖅᑲᖅᑎᑕᐅᔪᖅ, ᐊᒻᒪ ᐊᐱᖅᓱᐃᔾᔪᑎ ᐱᒋᐊᖅᑎᑕᐅᓂᖅ ᑖᓐᓇ.',
      restoreConfirm: 'ᐅᑎᖅᑎᑦᑎ & ᐅᑎᖅᑯᑎᑦᑎ',
      restoreNext: 'ᑐᓄᓕᖅᑐᒥᒃ ᓇᒧᙵᐅᑎᒥᒃ ᐅᑎᖅᑎᑦᑎᓂᖅ',
      goForward: 'ᓯᑎᑦᑎᓂᖅ',
      sendEdited: 'ᐋᖅᑭᒃᑕᐅᓯᒪᔪᒥᒃ ᑐᓴᐅᑎᒐᕐᒥᒃ ᑐᓴᐅᑎᑦᑎᓂᖅ',
      attachingFile: 'ᐃᓚᒋᔭᐅᑎᑦᑎᓂᖅ…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ᐅᓪᓗᒥ, ${time}`,
      yesterday: time => `ᐃᑉᐸᒃᓴᖅ, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer aqqutikkuutaq katinnganngitsoq',
      sendFailed: 'Aallarnirmut kiunngaq nallinngitsoq',
      run: 'Aullaqtit',
      command: 'Apayuqtaq',
      moreOptions: 'Aallarnirmut ammuktuutit allat',
      allowSession: 'Una katimaqatigiik aallarli',
      alwaysAllowMenu: 'Atugagait aallarli…',
      jumpToApproval: 'Aallarniq pisariaqaqtuq',
      reject: 'Pittaaqtit',
      alwaysTitle: 'Apayuqtaq una atugagait aallarli?',
      alwaysAllow: 'Atugagait aallarli',
      alwaysDescription: pattern =>
        `ᐅᓇ “${pattern}” ᐊᑐᐊᒐᖅ ᐃᓚᓕᐅᑎᕗᖅ ᐃᓕᖕᓄᑦ ᐊᑕᔪᒥᒃ ᐊᖏᖅᑕᐅᔪᑦ ᑎᑎᖅᓯᒪᓂᖏᓐᓄᑦ (~/.openamer/config.yaml). OpenAmer ᐊᐱᕆᒃᑲᓐᓂᔾᔮᙱᓚᖅ ᑎᓕᐅᕈᑎᓄᑦ ᐅᑯᓇᓂᖓ ᐊᔾᔨᓕᓐᓄᑦ — ᒫᓐᓇ ᐊᑐᖅᑎᓪᓗᒍ ᓯᕗᓂᒃᓴᒥᓘᓐᓃᑦ.`
    },
    clarify: {
      notReady: 'Nalunaiyautitaujumik apiriaq nalliinaqpaaq',
      gatewayDisconnected: 'OpenAmer aqqutikkuutaq katinnganngitsoq',
      sendFailed: 'Nalunaiyautitaujumut kiunngaq nallinngitsoq',
      loadingQuestion: 'Apiriaq nallilaaqtut…',
      other: 'Allat (kiunngiq titirartit)',
      placeholder: 'Kiunngiq titirartit…',
      skip: 'Nuqqatit',
      skipped: 'Nuqqatitauqtuq',
      continueLabel: 'Ingirlaq',
      lateAnswerTip: 'ᐅᓇ ᑭᐅᔾᔪᑎ ᑭᖑᓂᐊᒐᒃ ᑐᓴᐅᑎᒥᒃ ᓄᖅᑲᖅᑎᓗᒍ',
      lateAnswerHint: 'ᐅᓇ ᐊᐱᖅᑯᑎ ᐅᑎᖅᑎᑕᐅᓕᖅᑐᖅ. ᑭᖑᓂᐊᒐᒃ ᑐᓴᐅᑎᒥᒃ ᓄᖅᑲᖅᑎᓗᒍ ᓂᕈᐊᕆᓗᒍ.',
      lateAnswer: (question, choice) => `ᒥᒃᓵᓄᑦ: "${question}" — ᑭᐅᔾᔪᑎᒐ: ${choice}`
    },
    tool: {
      code: 'ᑎᑎᕋᐅᓯᖅ',
      copyCode: 'ᑎᑎᕋᐅᓯᕐᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      renderingImage: 'ᐊᔾᔨᓕᐅᖅᑎᑦᑎᓂᖅ',
      copyOutput: 'ᐊᓂᕐᕈᑎᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyCommand: 'ᐊᒃᓱᕈᖅᑎᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyContent: 'ᐃᓗᓕᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyUrl: 'URL ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyResults: 'ᓇᓗᓇᐃᔭᐅᔪᑦ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyQuery: 'ᐊᐱᖅᑯᑎᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyFile: 'ᑎᑎᕋᖅᓯᒪᔪᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      copyPath: 'ᐊᖅᑯᑎᒥᒃ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      outputAlt: 'ᓴᓇᐅᑎᑦ ᐊᓂᕐᕈᑎᖏᑦ',
      rawResponse: 'ᑭᐅᔾᔪᑎ ᓇᒃᓯᒪᔪᖅ',
      copyActivity: 'ᐊᑐᖅᑕᐅᓂᖅ ᐊᔾᔨᒋᐊᕐᓗᒍ',
      recoveredOne: '1 ᐱᓕᕆᐊᖅ ᓄᖅᑲᖓᔪᖅ, ᐅᑎᖅᑎᑕᐅᓕᖅᑐᖅ',
      failedOne: '1 ᐱᓕᕆᐊᖅ ᓄᖅᑲᖓᔪᖅ',
      statusRunning: 'ᐱᓕᕆᔪᖅ',
      statusError: 'ᑕᒻᒪᖅᑕᐅᔪᖅ',
      statusRecovered: 'ᐱᔭᐅᒐᐃᓐᓇᖅᑐᖅ',
      statusDone: 'ᐱᔭᐅᓯᒪᔪᖅ',
      actions: {
        read: 'ᐅᖃᓕᒫᓯᒪᔪᖅ',
        reading: 'ᐅᖃᓕᒫᖅᑐᖅ',
        opened: 'ᒪᑐᐃᖅᓯᒪᔪᖅ',
        opening: 'ᒪᑐᐃᖅᑐᖅ',
        failedToOpen: 'ᒪᑐᐃᖅᓯᐅᑎᙱᑦᑐᖅ',
        searched: 'ᕿᓂᕐᓯᒪᔪᖅ',
        searching: 'ᕿᓂᖅᑐᖅ',
        ran: 'ᐊᐅᓚᓯᒪᔪᖅ',
        running: 'ᐊᐅᓚᖅᑐᖅ',
        ranCode: 'ᑎᑎᕋᐅᑎᒥᒃ ᐊᐅᓚᓯᒪᔪᖅ',
        runningCode: 'ᑎᑎᕋᐅᑎᓕᕆᓂᖅ'
      },
      prefixes: {
        browser: 'ᖃᕆᑕᐅᔭᒃᑯᑦ ᕿᓂᕈᑎ',
        web: 'ᖃᕆᑕᐅᔭᒃᑯᑦ'
      },
      titles: {
        browser_click: {
          done: 'ᒪᑉᐱᕐᓗᒃ ᐃᓚᒋᔭᐅᔪᖅ ᓇᕿᓯᒪᔪᖅ',
          pending: 'ᒪᑉᐱᕐᓗᒃ ᐃᓚᒋᔭᐅᔪᖅ ᓇᕿᖅᑐᖅ',
          pendingAction: 'ᓇᕿᖅᑐᖅ'
        },
        browser_fill: {
          done: 'ᑎᑎᕋᐅᑎᒥᒃ ᐃᓚᒋᔭᐅᔪᖅ ᑎᑎᕋᓯᒪᔪᖅ',
          pending: 'ᑎᑎᕋᐅᑎᒥᒃ ᐃᓚᒋᔭᐅᔪᖅ ᑎᑎᕋᖅᑐᖅ',
          pendingAction: 'ᐃᑦᑕᕐᑎᓯᓂᖅ'
        },
        browser_navigate: {
          done: 'ᒪᒃᐱᒐᖅ ᒪᑐᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᒪᒃᐱᒐᖅ ᒪᑐᖅᑕᖅᑐᖅ',
          pendingAction: 'ᒪᑐᖅᑕᖅᑐᖅ'
        },
        browser_snapshot: {
          done: 'ᒪᒃᐱᒐᖅ ᓴᖅᑭᔮᖅᑎᑕᐅᓯᒪᔪᖅ',
          pending: 'ᒪᒃᐱᒐᖅ ᓴᖅᑭᔮᖅᑎᑕᖅᑐᖅ',
          pendingAction: 'ᑕᕐᕆᔭᖅᑕᖅᑐᖅ'
        },
        browser_take_screenshot: {
          done: 'ᓴᖅᑭᔮᖅᑎ ᑕᕐᕆᔭᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᓴᖅᑭᔮᖅᑎ ᑕᕐᕆᔭᖅᑕᖅᑐᖅ',
          pendingAction: 'ᑕᕐᕆᔭᖅᑕᖅᑐᖅ'
        },
        browser_type: {
          done: 'ᒪᒃᐱᒐᖅᑎᒍᑦ ᑎᑎᕋᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᒪᒃᐱᒐᖅᑎᒍᑦ ᑎᑎᕋᖅᑐᖅ',
          pendingAction: 'ᑎᑎᕋᖅᑐᖅ'
        },
        clarify: {
          done: 'ᐊᐱᖅᓱᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᐊᐱᖅᓱᖅᑐᖅ',
          pendingAction: 'ᐊᐱᖅᓱᓂᖅ'
        },
        cronjob: {
          done: 'Cron ᐱᓕᕆᐊᖅ',
          pending: 'Cron ᐱᓕᕆᐊᖅ ᐅᓪᓗᓕᕆᓂᖅ',
          pendingAction: 'ᐅᓪᓗᓕᕆᓂᖅ'
        },
        edit_file: {
          done: 'ᑎᑎᕋᐅᓯᖅ ᐋᖅᑭᒃᑕᐅᓯᒪᔪᖅ',
          pending: 'ᑎᑎᕋᐅᓯᖅ ᐋᖅᑭᒃᑕᐅᓂᖅ',
          pendingAction: 'ᐋᖅᑭᒃᑕᐅᓂᖅ'
        },
        execute_code: {
          done: 'ᑎᑎᕋᐅᓯᖅ ᐊᐅᓚᑕᐅᓯᒪᔪᖅ',
          pending: 'ᑎᑎᕋᐅᓯᖅᓴᐅᓂᖅ',
          pendingAction: 'ᑎᑎᕋᐅᓯᖅᓴᐅᓂᖅ'
        },
        image_generate: {
          done: 'ᐊᔾᔨᓕᐊᖅ ᓴᖅᑭᑕᐅᓯᒪᔪᖅ',
          pending: 'ᐊᔾᔨᓕᐊᖅ ᓴᖅᑭᑕᐅᓂᖅ',
          pendingAction: 'ᓴᖅᑭᑕᐅᓂᖅ'
        },
        list_files: {
          done: 'ᑎᑎᕋᐅᓯᑦ ᑕᐃᒎᓯᖅᑕᐅᓯᒪᔪᑦ',
          pending: 'ᑎᑎᕋᐅᓯᑦ ᑕᐃᒎᓯᖅᑕᐅᓂᖏᑦ',
          pendingAction: 'ᑕᐃᒎᓯᖅᑕᐅᓂᖅ'
        },
        patch: {
          done: 'ᑎᑎᕋᐅᓯᖅ ᐱᐊᑦᓯᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᑎᑎᕋᐅᓯᖅ ᐱᐊᑦᓯᖅᑕᐅᓂᖅ',
          pendingAction: 'ᐱᐊᑦᓯᖅᑕᐅᓂᖅ'
        },
        read_file: {
          done: 'ᑎᑎᕋᐅᓯᖅ ᓂᖅᓴᖅᑕᐅᓯᒪᔪᖅ',
          pending: 'ᑎᑎᕋᐅᓯᖅ ᓂᖅᓴᖅᑕᐅᓂᖅ',
          pendingAction: 'ᓂᖅᓴᖅᑕᐅᓂᖅ'
        },
        search_files: {
          done: 'ᑎᑎᕋᐅᓯᑦ ᕿᓂᖅᑕᐅᓯᒪᔪᑦ',
          pending: 'ᑎᑎᕋᐅᓯᑦ ᕿᓂᖅᑕᐅᓂᖏᑦ',
          pendingAction: 'ᕿᓂᖅᑕᐅᓂᖅ'
        },
        session_search_recall: {
          done: 'ᑲᑎᒪᓂᕐᒧᑦ ᖃᓄᐃᓕᖓᓂᕐᒥᒃ ᕿᓂᖅᓯᒪᔪᖅ',
          pending: 'ᑲᑎᒪᓂᕐᒧᑦ ᖃᓄᐃᓕᖓᓂᕐᒥᒃ ᕿᓂᕐᓂᖅ',
          pendingAction: 'ᕿᓂᕐᓂᖅ'
        },
        terminal: {
          done: 'ᐊᐅᓚᑦᑎᔾᔪᑎᒥᒃ ᐊᐅᓚᑦᑎᓚᐅᖅᑐᖅ',
          pending: 'ᐊᐅᓚᑦᑎᔾᔪᑎᒥᒃ ᐊᐅᓚᑦᑎᓂᖅ',
          pendingAction: 'ᐊᐅᓚᑦᑎᓂᖅ'
        },
        todo: {
          done: 'ᐱᔭᕆᐊᖃᖅᑐᓂᒃ ᓄᑖᖑᑎᑦᑎᓚᐅᖅᑐᖅ',
          pending: 'ᐱᔭᕆᐊᖃᖅᑐᓂᒃ ᓄᑖᖑᑎᑦᑎᓂᖅ',
          pendingAction: 'ᓄᑖᖑᑎᑦᑎᓂᖅ'
        },
        vision_analyze: {
          done: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᒥᒃ ᖃᐅᔨᓴᖅᓯᒪᔪᖅ',
          pending: 'ᐊᔾᔨᓕᐅᖅᑕᐅᔪᒥᒃ ᖃᐅᔨᓴᕐᓂᖅ',
          pendingAction: 'ᖃᐅᔨᓴᕐᓂᖅ'
        },
        web_extract: {
          done: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᒪᒃᐱᒐᕐᒥᒃ ᐅᖃᓕᒫᓚᐅᖅᑐᖅ',
          pending: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᒪᒃᐱᒐᕐᒥᒃ ᐅᖃᓕᒫᕐᓂᖅ',
          pendingAction: 'ᐅᖃᓕᒫᕐᓂᖅ'
        },
        web_search: {
          done: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᕿᓂᖅᓯᒪᔪᖅ',
          pending: 'ᖃᕆᓴᐅᔭᒃᑯᑦ ᕿᓂᕐᓂᖅ',
          pendingAction: 'ᕿᓂᕐᓂᖅ'
        },
        write_file: {
          done: 'ᕿᒥᕐᕈᐊᒐᕐᒥᒃ ᐋᖅᑭᒃᓯᓚᐅᖅᑐᖅ',
          pending: 'ᕿᒥᕐᕈᐊᒐᕐᒥᒃ ᐋᖅᑭᒃᓯᕐᓂᖅ',
          pendingAction: 'Aaqqiksimaniq'
        }
      },
      recoveredMany: count => `ᐅᑎᖅᑎᑕᐅᔪᖅ ${count} ᐱᓕᕆᐊᒃᓴᑦ ᐊᔪᖅᑎᓪᓗᒋᑦ`,
      failedMany: count => `${count} ᐱᓕᕆᐊᒃᓴᑦ ᐊᔪᖅᑐᑦ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ᐱᖕᒪᖅ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ᐱᖕᒪᖅ ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO-mik allanngortitsinngitsoq',
    unknownProfile: 'Nalunaiqtuq profaili',
    setProfileFailed: 'Profilmik toqqortinngitsoq',
    sttDisabled: 'Uqautit titirartitaujut nalunaarsuutini atuqqanngittut.',
    stopFailed: 'Nipaatitsinngitsoq',
    regenerateFailed: 'Aturtaaqqinngitsoq',
    editFailed: 'Allanngortitsinngitsoq',
    resumeFailed: 'Taarsiinngitsoq',
    resumeStrandedTitle: 'Una uqaqatigiinniq ijujaanngitsoq',
    resumeStrandedBody:
      'Una uqaqatigiinnirmik attaveqaqtuni ajurunniiqtuq, namminiq aturtaaqqitit nipaagiarput. Gateway aturunniiqtuq qaujigiaruk, aturtaaqqit.',
    resumeRetry: 'Aturtaaqqit',
    nothingToBranch: 'Aaqqutilijaanngitsoq',
    branchNeedsChat: 'Aaqqutiliniarnirnut uqaqatigiinniq aallartittikkit taarsiullugitlu.',
    sessionBusy: 'Uqaqatigiinniq pisuqattaijaaqtuq',
    branchStopCurrent: 'Una uqaqatigiinniq aaqqilirunnirni maanna pisuqattaijaaqtuq nipakkit.',
    branchNoText: 'Una tusarliut titiraqanngitsoq aaqqilirunnirni.',
    branchFailed: 'Aaqqilirunninngitsoq',
    deleteFailed: 'Piiqinngitsoq',
    archived: 'Allaguriaqsimajuq',
    archiveFailed: 'Allaguriaqsinngitsoq',
    cwdChangeFailed: 'ᐊᐅᓚᑦᑎᕕᐅᑉ ᐊᓯᔾᔨᐊᕆᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    cwdStagedTitle: 'ᐊᐅᓚᑦᑎᕕᒃ ᐊᑐᖅᑕᐅᓯᒪᔪᖅ',
    cwdStagedMessage: 'ᖃᕆᓴᐅᔭᕐᒥ ᐊᐅᓚᑦᑎᔨ ᐱᒋᐊᖅᑎᑦᑎᓗᒍ cwd ᐊᓯᔾᔨᐊᕆᔭᐅᓯᒪᔪᑦ ᐱᒋᐊᖅᑎᑕᐅᓯᒪᔪᒥ ᐃᓚᒋᔭᐅᔪᒥᒃ',
    modelSwitchFailed: 'ᐊᔾᔨᒋᔭᐅᔪᖅ ᐊᓯᔾᔨᐊᕆᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    sessionExported: 'ᐃᓚᒋᔭᐅᔪᖅ ᓴᕿᑕᐅᓯᒪᔪᖅ',
    sessionExportFailed: 'ᐃᓚᒋᔭᐅᔪᖅ ᓴᕿᑕᐅᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    imageSaved: 'ᐊᔾᔨᓕᐅᕈᑎ ᐱᐅᓯᒪᔪᖅ',
    downloadStarted: 'ᐊᑦᑎᑕᐅᓂᖅ ᐱᒋᐊᓚᐅᖅᑐᖅ',
    restartToUseSaveImage: 'OpenAmer Desktop ᐱᒋᐊᖅᑎᑦᑎᓗᒍ ᐊᔾᔨᓕᐅᕈᑎ ᐱᐅᓯᓂᕐᒥᒃ ᐊᑐᖅᑕᐅᓂᖓᓄᑦ',
    restartToSaveImages: 'OpenAmer Desktop ᐱᒋᐊᖅᑎᑦᑎᓗᒍ ᐊᔾᔨᓕᐅᕈᑎᑦ ᐱᐅᓯᓂᖏᓐᓄᑦ',
    imageDownloadFailed: 'ᐊᔾᔨᓕᐅᕈᑎ ᐊᑦᑎᑕᐅᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    openImage: 'ᐊᔾᔨᓕᐅᕈᑎ ᐱᒋᐊᖅᑎᑦᑎᓗᒍ',
    downloadImage: 'ᐊᔾᔨᓕᐅᕈᑎ ᐊᑦᑎᑕᐅᓗᒍ',
    savingImage: 'ᐊᔾᔨᓕᐅᕈᑎ ᐱᐅᓯᓂᖅ',
    imagePreviewFailed: 'ᐊᔾᔨᓕᐅᕈᑎ ᓯᕗᓪᓕᖅᐸᐅᑎᑕᐅᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    imageAttach: 'ᐊᔾᔨᓕᐅᕈᑎ ᐃᓚᒋᑦᑎᓗᒍ',
    imageWriteFailed: 'ᐊᔾᔨᓕᐅᕈᑎ ᑎᐹᒃᒧᑦ ᑎᑎᕋᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    imageAttachFailed: 'ᐊᔾᔨᓕᐅᕈᑎ ᐃᓚᒋᑦᑎᔪᓐᓇᓚᐅᖏᑦᑐᖅ',
    attachImages: 'ᐊᔾᔨᓕᐅᕈᑎᑦ ᐃᓚᒋᑦᑎᓗᒋᑦ',
    clipboard: 'ᑎᑎᕋᐅᑎᒃᑯᑦ ᐊᑐᖅᑕᐅᔪᖅ',
    noClipboardImage: 'ᑲᓕᑉᐱᒥ ᐊᔾᔨᖃᙱᑦᑐᖅ',
    clipboardPasteFailed: 'ᑲᓕᑉᐱᒥ ᐃᒃᓯᓂᖅ ᐊᑕᔭᐅᓯᒪᔪᖅ',
    dropFiles: 'ᑎᑎᕋᐅᓯᐊᑦ ᓄᐃᑦᑎᕆᑦ',
    handoff: {
      pickPlatform: 'ᓄᐃᕝᕕᒃ ᓂᕈᐊᕐᓗᒍ',
      timedOut: 'ᐊᖅᑯᑎᒥᒃ ᐅᑕᖅᑭᐊᖅᑕᐅᓂᖅ ᐊᑕᔭᐅᓯᒪᔪᖅ. `openamer gateway` ᐊᐅᓚᔪᖅ?',
      success: platform => `${platform} ᐱᕕᖃᖅᑎᑦᑎᓂᖅ. ᐱᒋᐊᕈᑎᖃᕐᓂᖅ ᒫᓐᓇᐅᔪᖅ ᐊᖏᕐᕋᒧᑦ.`,
      systemNote: platform => `↻ ${platform} ᐱᕕᖃᖅᑎᑦᑎᓂᖅ — ᐱᒋᐊᕈᑎᖃᕐᓂᖅ ᒫᓐᓇᐅᔪᖅ ᐊᖏᕐᕋᒧᑦ.`,
      failed: error => `ᐱᕕᖃᖅᑎᑦᑎᓂᖅ ᐱᕋᔭᖅᑐᖅ: ${error}`
    },
    audioReadFailed: 'ᓈᓚᐅᑎᓯᒪᔪᖅ ᓂᐱᖅ ᓈᓚᐅᑎᔪᓐᓇᙱᑦᑐᖅ',
    sessionUnavailable: 'ᐱᓕᕆᐊᖅ ᐊᑐᐃᓐᓇᙱᑦᑐᖅ',
    createSessionFailed: 'ᓄᑖᖅ ᐱᓕᕆᐊᖅ ᓴᖅᑭᑎᔪᓐᓇᙱᑦᑐᖅ',
    promptFailed: 'ᐊᐱᖅᑯᑎ ᐱᓕᕆᔪᓐᓇᙱᑦᑐᖅ',
    providerCredentialRequired: 'ᓯᕗᓪᓕᖅᐹᖅ ᐅᖃᐅᓯᖅᑎᑦ ᐅᖃᐅᓯᕆᔭᐅᓂᐊᕐᓗᓂ ᐱᔨᑦᑎᕋᖅᑎᑦ ᐊᖏᕈᑎᖓ ᐃᓚᓕᐅᑎᓗᒍ.',
    emptySlashCommand: 'ᐃᓚᒋᔭᐅᙱᑦᑐᖅ slash ᐊᐃᑦᑕᕆᔭᐅᔪᖅ',
    desktopCommands: 'ᖃᕆᑕᐅᔭᕐᒧᑦ ᐊᐃᑦᑕᕆᔭᐅᔪᑦ',
    yoloArmed: 'YOLO ᑕᒪᑐᒧᖓ ᐅᖃᖅᑕᐅᓂᕐᒧᑦ ᐊᑐᓕᖅᑎᑕᐅᓯᒪᔪᖅ',
    yoloOff: 'YOLO ᓄᖅᑲᖅᑎᑕᐅᓯᒪᔪᖅ',
    skillCommandsAvailable: count => `${count} ᐑᐣᐝ ᐄᐑᐣᐝ ᐄᐑᐣᐝ`,
    warningLine: message => `ᐅᖃᐅᓯᕐᓂᖅ: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ᐄᐑᐣᐝ`,
    yoloTitle: 'ᔭᓪᓚ',
    profileStatus: current =>
      `ᐸᕐᓇᒃᑯᑦ: ${current}. ᐊᑐᕐᓂᖅ /profile <atii> ᐅᕝᕙᓘᓐᓃᑦ "ᐊᒻᒪ ᐃᓕᓐᓂᐊᕐᕕᒃ" ᓇᓗᓇᐃᔭᖅᑎ ᐊᑐᖅᑕᐅᔪᖅ ᐅᖃᐅᓯᕐᓂᖅ ᐊᓯᖏᑦ ᐸᕐᓇᒃᑯᑦ.`,
    noProfileNamed: (target, available) => `"${target}" ᐊᑎᖓᓂᖅ ᐸᕐᓇᒃᑯᑦ ᐱᐅᓯᖏᑦᑐᖅ. ᐊᑐᕐᓂᐊᕐᕕᐅᔪᑦ: ${available}`,
    newChatsProfile: name => `ᐊᒻᒪ ᐅᖃᐅᓯᕐᓂᖅ ᐸᕐᓇᒃᑯᑦ ${name} ᐊᑐᕐᓂᐊᕐᕕᐅᔪᑦ.`,
    branchTitle: n => `ᓯᕗᓂᖅ: ᐊᓯᔾᔨᖅ #${n}`
  },
  errors: {
    genericFailure: 'ᐊᑕᔭᐅᓯᒪᔪᖅ',
    boundaryTitle: 'ᐃᓕᖅᑯᑎᒥ ᐊᑕᔭᐅᓯᒪᔪᖅ',
    boundaryDesc: 'ᑕᑯᒃᓴᐅᑎᒥ ᓇᓕᒧᒌᙱᑦᑐᖅ ᐱᕋᔭᒃᑕᐅᓯᒪᔪᖅ. ᐅᖃᕐᓯᐅᑎᑎᑦ ᐃᓂᒃᑯᑦ ᓴᐳᔾᔨᓯᒪᔪᑦ.',
    reloadWindow: 'ᐅᐊᔾᔨᒧᑦ ᓄᑖᖑᑎᑦ',
    openLogs: 'ᓄᐊᑦᓴᖅᑕᐅᔪᑦ ᒪᑐᖅᓯᑦ'
  },
  ui: {
    search: {
      clear: 'ᕿᓂᕐᓂᖅ ᐴᖅᑲᐃᑦ'
    },
    pagination: {
      label: 'ᒪᒃᐱᒐᐃᑦ ᓇᔪᒐᖅᑕᐅᓂᖏᑦ',
      previous: 'ᑕᐃᒪᓐᖓᓂ',
      previousAria: 'ᑕᐃᒪᓐᖓᓂ ᒪᒃᐱᒐᖅᒧᑦ ᑎᑭᑦ',
      next: 'ᑭᖑᓂᖓᓂ',
      nextAria: 'ᑭᖑᓂᖓᓂ ᒪᒃᐱᒐᖅᒧᑦ ᑎᑭᑦ'
    },
    sidebar: {
      title: 'ᓴᐃᑦᐸᐊᖅ',
      description: 'ᒪᐅᑲᖅ ᓴᐃᑦᐸᐊᕐᒥᒃ ᑕᑯᒃᓴᐅᑎᑦᑎᔪᖅ.',
      toggle: 'ᓴᐃᑦᐸᐊᖅ ᐊᓯᑦᑕᐅᑎᑦ'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer isuruti kattimangittuq',
    sudoSendFailed: 'sudo isuruti saqqittitijunnaittuq',
    secretSendFailed: 'Ilitturuti saqqittitijunnaittuq',
    sudoTitle: 'ᐊᖓᔪᖅᑳᖅ ᐃᓯᓴᐅᑎ',
    sudoDesc: 'OpenAmer ᐊᖏᔪᖅᑳᖅᓯᐅᑎᒥᒃ ᐊᐃᑦᑕᕆᔭᐅᔪᒥᒃ ᐊᑐᖅᑕᐅᓂᕐᒧᑦ sudo ᐃᓯᓴᐅᑎᑎᑦ ᐱᔭᕆᐊᖃᖅᐳᖅ. ᓄᓇᓕᒫᖅ ᐱᓕᕆᔨᒧᑦ ᑭᓯᐊᓂ ᐅᓂᒃᑳᖅᑕᐅᕗᖅ.',
    sudoPlaceholder: 'sudo ᐃᓯᓴᐅᑎ',
    secretTitle: 'ᐃᓗᓕᖅ ᐱᔭᕆᐊᖃᖅᐳᖅ',
    secretDesc: 'OpenAmer ᑲᔪᓯᑎᓐᓂᐊᕐᓗᓂ ᐊᖏᕈᑎᒥᒃ ᐱᔭᕆᐊᖃᖅᐳᖅ.',
    secretPlaceholder: 'ᐃᓗᓕᖅ ᓇᓗᓇᐃᔭᐅᔪᖅ'
  },
  remoteDisplayBanner: {
    message: reason =>
      `ᐱᓕᕆᔾᔪᑎᒃᑯᑦ ᑕᑯᔅᓴᓕᐅᕐᓂᖅ ᐃᖏᕐᕋᕗᖅ — ᐅᖓᓯᒃᑐᒥ ᑕᑯᔅᓴᐅᑎ ᓇᓂᔭᐅᕗᖅ (${reason}). GPU ᓱᒃᑲᓕᑎᕆᓂᖓ ᓄᖅᑲᖅᑎᑕᐅᕗᖅ ᐃᑭᑦᑕᖅᑐᖃᖁᓇᒍ.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ready-uquq.',
          'ᖃᓄᐃᑉᐱᒍᑦ ᓴᓇᔪᒍᑦ ᐅᓪᓗᒥ?',
          'ᐱᒋᐊᖅᓗᑎᑦ ᖃᓄᐃᓐᓂᐊᓘᓐᓃᑦ.',
          'ᐱᓇᓱᐊᕈᓯᑦ, ᑐᓴᖅᑕᐅᔪᒧᑦ ᐊᑕᐅᓯᒪᔪᖅ.',
          'ᐊᓪᓗᓂ ᐊᓯᐊᓐᖏᑦ.'
        ],
        bodies: [
          'ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ, ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ, ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ.',
          'ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ.',
          'ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ.',
          'ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ.',
          'ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ ᐱᓕᕆᓂᖅ.'
        ]
      },
      catgirl: {
        headlines: [
          'ᓇ~ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ.',
          '*ᐱᓕᕆᓂᖅ* ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ.',
          'ᓂᕐᕐ! ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ.',
          'ᑕᐃ ᐊᓯᐊᓐᖏᑦ, ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ.',
          'ᓇ~ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ ᐊᓯᐊᓐᖏᑦ.'
        ],
        bodies: [
          'ᐱᓕᕆᓂᖅ ᐊᓯᐊᓐᖏᑦ, ᐱᓕᕆᓂᖅ ᐱᓕᕆᓂᖅ, ᐱᓕᕆᓂᖅ ᐱᓕᕆᓂᖅ ᐱᓕᕆᓂᖅ.',
          'ᐅᓂᒃᑲᓴᐃᑦ ᐱᔭᕆᐅᔪᒥᒃ. ᐋᖅᑭᒃᓯᕋᐃᔪᓐᓇᖅᑐᖓ, စမ်းᓴᐃᔪᓐᓇᖅᑐᖓ, ᐊᒻᒪ ᐱᔭᕆᐅᔪᒥᒃ ᑐᓂᓯᔪᓐᓇᖅᑐᖓ. ᓴᓂᐊᒋᑦ - ᐊᑐᐊᒐᐃᑦ ᐊᑐᐊᒐᙱᑦᑐᐃᑦ ᐋᖅᑭᒃᓯᕋᐃᔪᓐᓇᖅᑐᖓ!',
          'taliqtuqtuq goal-mik, codebase-mi qaujisaujuq. aqquqiq, allaqquq, run-iqquq - tukiqtuq.',
          'ᑐᓂᓯᓗᑎᑦ ᐱᔭᕆᐅᔪᒥᒃ ᐋᖅᑭᒃᓯᕋᐃᔪᓐᓇᖅᑐᖓ: ᓴᐃᑦᑐᒥᒃ, ᑐᑭᓯᓇᐃᑦᑐᒥᒃ, ᐊᒻᒪ ᓱᒃᑲᔪᒥᒃ.',
          'ᐅᖃᓗᑎᑦ ᐊᒻᒪ ᐱᔭᕆᐅᔪᓂᒃ ᑐᑭᓯᓇᐃᑦᑐᓂᒃ ᑐᑭᓯᓇᐃᑦᑐᓂᒃ ᐊᑐᐊᒐᐃᑦ ᐊᒻᒪ ᐱᔭᕆᐅᔪᑦ.'
        ]
      },
      concise: {
        headlines: ['ᐱᔭᕆᐅᔪᖅ.', 'ᐅᑕᒫᔪᖓ', 'ᐱᒋᐊᖅ.', 'ᐅᑕᒫᔪᖓ', 'ᐱᒋᐊᖅᓗᑎᑦ'],
        bodies: [
          'ᐅᓂᒃᑲᓴᐃᑦ ᐱᔭᕆᐅᔪᒥᒃ. ᐱᒋᐊᖅᑐᖓ.',
          'ᑐᓂᓯᓗᑎᑦ ᑐᑭᓯᓇᐃᑦᑐᓂᒃ ᐊᑐᐊᒐᐃᑦ, ᐋᖅᑭᒃᓯᕋᐃᔪᓐᓇᖅᑐᖓ. ᓱᒃᑲᔪᒥᒃ ᑭᐅᔪᓐᓇᖅᑐᖓ.',
          'ᐊᐱᕆᓗᑎᑦ. ᑐᑭᓯᓇᐃᑦᑐᓂᒃ ᑐᑭᓯᓇᐃᑦᑐᓂᒃ ᐊᑐᐊᒐᐃᑦ ᐊᒻᒪ ᐱᔭᕆᐅᔪᑦ.',
          'uquq qulliqaqtuq. allaqquq qaujisaujuq qaujimajutitinnut.',
          'Command, ajurnertut, amaana file path. qaujisaujuq.'
        ]
      },
      creative: {
        headlines: [
          'blank repo, cursor qulliqtuq',
          'ᐊᓯᖅ ᐊᓯᖅ ᐊᓯᖅ ᐊᓯᖅ.',
          'piliruqtuq',
          'File nutaaq, qaujisaujutit nutaat',
          'ᐊᓯᖅ ᐊᓯᖅ ᐊᓯᖅ ᐊᓯᖅ.'
        ],
        bodies: [
          'Qanuq piliruqtuq? Paste-iqquvut idea-mik, function-mik, amaana dream-mik. sketch-iqquvut.',
          'spark-mik - feature, refactor, prototype - code-mik piliruqtuq.',
          'Describe-iqquvut qaujisaujutit nutaat. tests, files, APIs-mik draft-iqquvut.',
          'intent-mik, spec-mik agivut. prototype-iqquvut, refine-iqquvut, rewrite-iqquvut.',
          "Tell me what you're chasing. remix-iqquvut examples, adapt-iqquvut snippets, commit-iqquvut."
        ]
      },
      helpful: {
        headlines: [
          'ᐱᒋᐊᖅᑐᒍᑦ ᑐᑭᓯᓇᖅᑐᒥᒃ',
          'Qanuq ikajuqtuq uvanga uvannik?',
          'ᐱᒋᐊᖅᑐᒍᑦ',
          'ᐅᓂᒃᑲᒧᑦ ᑐᑭᓴᐅᑎᑦᑎᓗᑎᑦ ᐱᔭᕆᔭᐃᑦ',
          'Hi, OpenAmer uvanga'
        ],
        bodies: [
          'Ask me to open a repo, run tests, fix a bug, or draft a PR. walk-iqquvut steps-mik.',
          "Point me at a file, paste an error, or describe what you're building. take-iqquvut.",
          'ᐱᒋᐊᖅᑐᒍᑦ: ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᓕᒻᒪᑎᑦᑐᒥᒃ, ᐱᓕᒻᒪᑎᑦᑐᓂᒃ ᐱᒋᐊᖅᑐᒥᒃ, ᐅᕝᕙᓘᑎᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ ᓴᓇᔪᒥᒃ. ᑐᑭᓯᓇᖅᑐᒥᒃ ᐊᐱᕆᓗᑎᑦ ᑲᐆᐴᒥᒃ.',
          'edit-iqquvut files, run commands, search the web, walk you through tricky bugs. describe the task.',
          'Share a repo path or a question to start. clear replies, link back to the files.'
        ]
      },
      hype: {
        headlines: [
          'ᐱᒋᐊᕈᒍᑦ! ᓴᓇᕈᑎᒍᑦ!',
          'OpenAmer ᐊᑐᖅᑐᖅᑐᒍᑦ. ᐱᒋᐊᕈᒍᑦ.',
          'ᓄᑖᖅᑐᖅ, ᐱᔭᐅᔪᑦ ᐊᒥᓱᑦ',
          'ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ',
          'ᐱᒋᐊᕈᑎᒃᑯᑦ. ᐱᒋᐊᕈᑎᒃᑯᑦ. ᐱᒋᐊᕈᑎᒃᑯᑦ.'
        ],
        bodies: [
          'ᑐᐃᓯᕈᑎᓂᒃ ᐅᖃᓪᓚᒃᑐᒍᑦ, ᖃᓂᐅᐃᒐᒃᑲ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ - ᓴᓇᕈᑎᒍᑦ. ᑐᑭᓯᓇᖅᑐᐃᔪᑦ. ᐱᒋᐊᕈᑎᒃᑯᑦ.',
          'ᓴᓇᕈᑎᒃᑯᑦ ᐊᒻᒪ ᑕᑯᒃᑯᑎᒍᑦ. ᖃᓂᐅᐃᒐᒃᑲ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ, ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ - ᐱᔭᐅᔪᒍᑦ ថ្ងៃᐅᓪᓗᒥ, ᐃᓚᒼᒃ.',
          'ᑐᐃᓯᕈᑎᓂᒃ ᐅᖃᓪᓚᒃᑐᒍᑦ. ᑐᑭᓯᓇᖅᑐᐃᔪᑦ, ᓴᓇᕈᑎᒍᑦ, ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ. ᐱᒋᐊᕈᒍᑦ.',
          'ᓴᓇᕈᑎᒃᑯᑦ ᐅᖃᓪᓚᒃᑐᒍᑦ. ᖃᓂᐅᐃᒐᒃᑲ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ, ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ, ᐊᒻᒪ ᐱᔭᐅᔪᑦ ᑐᑭᓯᓇᖅᑐᐃᔪᑦ. ᐱᒋᐊᕈᑎᒃᑯᑦ.',
          'ᑐᑭᓯᓇᖅᑐᐃᔪᑦ ᓴᓇᕈᑎᒍᑦ - ᑐᑭᓯᓇᖅᑐᐃᔪᑦ. ᓴᓇᕈᑎᒍᑦ ថ្ងៃᐅᓪᓗᒥ. ᓴᓇᕈᑎᒃᑯᑦ ᐅᖃᓪᓚᒃᑐᒍᑦ ᐊᒻᒪ ᓴᓇᕈᑎᒍᑦ.'
        ]
      },
      kawaii: {
        headlines: [
          'ᐊᐃ! ᐃᑲᔪᕈᑎᒃᑯᑦ! (^_^ )',
          'openamer-chan uvanga! <3',
          'ᖃᐅᑎᒋᒍᑦ ᑲᑎᒪᓪᓗᒍ!! :3',
          'ᐅᑕᒫᔪᖓ ᐱᔪᓐᓇᕐᓗᒍ~',
          'ᐱᔪᓐᓇᖅᑐᖓ ᖁᕕᐊᓱᓗᒍ! (>.<)'
        ],
        bodies: [
          'ᐱᔭᕆᔭᐅᔪᓂᒃ ᐅᖃᖅᑐᖅᓗᑎᑦ ᐊᒻᒪ ᓴᓇᔭᐅᔪᓂᒃ ᐊᐅᓚᑦᑎᓛᖅᑐᖓ. ᖃᐅᔨᓴᕈᑎᑦ, ᐊᓯᔾᔨᖅᑐᑦ, PRs - ᑕᒪᐃᓐᓂᒃ ᐱᐅᔪᒥᒃ ᓴᓇᓛᖅᑐᖓ! *sparkle*',
          'ᐅᖃᖅᑐᖅᓗᑎᑦ ᖃᓄᐃᓕᐊᖅᑐᒍᑦ! ᐱᐅᔪᒥᒃ ᓴᓇᔪᓂᒃ, ᐃᑲᔪᕈᑎᓂᒃ, ᐊᒻᒪ ᑐᑭᓗᐊᖅᑐᓂᒃ ᐱᐅᔪᓂᒃ ᐱᔪᓐᓇᖅᑐᖓ (>w<)',
          'ᐱᔭᕆᔭᐅᔪᓂᒃ ᐅᖃᖅᑐᖅᓗᑎᑦ, ᑐᑭᓯᓇᖅᑐᓂᒃ ᓴᓇᔭᐅᔪᓂᒃ ᐊᒻᒪ ᑐᑭᓗᐊᖅᑐᓂᒃ. ᓴᓗᒻᒪᖅᓴᓛᖅᑐᖓ ᐱᐅᔪᒥᒃ ᐅᖃᖅᑐᖅᓗᑎᑦ!',
          'ᐊᑕᐅᑎᒃᑯᑦ ᓴᓇᔭᐅᔪᑦ, ᓴᓗᒻᒪᖅᑐᑦ! ᖃᐅᔨᓴᕈᑎᓂᒃ ᐊᐅᓚᑦᑎᔪᓐᓇᖅᑐᖓ, ᓴᓇᔭᐅᔪᓂᒃ ᓴᓗᒻᒪᖅᓴᔪᓐᓇᖅᑐᖓ <3',
          'ᐅᖃᖅᑐᖅᓗᑎᑦ ᐅᓪᓗᒃᑯᑦ ᐊᒻᒪ ᐱᔭᕆᔭᐅᔪᓂᒃ! ᑐᑭᓗᐊᖅᑐᓂᒃ ᓴᓗᒻᒪᖅᓴᓛᖅᑐᒍᑦ ᑲᑎᒪᓪᓗᒍ!'
        ]
      },
      noir: {
        headlines: [
          'ᐊᓯᐊᓂ ᓴᓇᔭᐅᔪᑦ, ᖃᐅᑎᒋᒍᑦ ᐅᑭᐅᖅᑐᒥ',
          'ᖃᐅᑎᒋᒍᑦ ᐱᔭᕆᔭᐅᔪᓂᒃ. ᖃᐅᑎᒋᒍᑦ ᐊᒻᒪ ᐱᔪᓐᓇᖅᑐᖓ.',
          'OpenAmer. ᖃᐅᔨᓴᖅᑎ.',
          'ᐊᓚᖓ ᐊᓯᖅ, ᐊᓚᖓ ᐱᖅᑯᓯ',
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ'
        ],
        bodies: [
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ',
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ',
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ',
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ',
          'ᐊᓚᖓ ᐱᖅᑯᓯ ᐊᓚᖓ ᐱᖅᑯᓯ'
        ]
      },
      philosopher: {
        headlines: ['ᐊᓚᖓ ᐱᖅᑯᓯ', 'ᐊᓚᖓ ᐱᖅᑯᓯ', 'ᐊᓚᖓ ᐱᖅᑯᓯ', 'ᐊᓚᖓ ᐱᖅᑯᓯ', 'ᐊᓚᖓ ᐱᖅᑯᓯ'],
        bodies: [
          'ᖃᓄᐃᑉᐱᑦ? ᐅᓂᒃᑲᓴᐃᑦ, ᑕᑯᒃᑲᒧᑦ ᐱᑕᐅᔪᓂᒃ, ᐱᑕᐅᔪᓂᒃ ᐱᔾᔪᑎᓂᒃ, ᐊᒻᒪ ᐱᑕᐅᔪᓂᒃ ᐋᖅᑭᒃᓯᒪᔪᓂᒃ.',
          'ᐱᔭᐅᔪᑦᑕᐃᓐᓇᑦ ᐊᐱᕆᔭᐅᔪᑦᑕᐅᔪᑦ. ᐅᓂᒃᑲᓴᐃᑦ; ᑐᑭᓯᒋთᑐᖓ, ᐃᓱᒪᒋთᑐᖓ, ᐊᒻᒪ ᐋᖅᑭᒃᓯᒪᔪᓂᒃ ᐊᑕᐅᑎᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ.',
          'ᖃᓄᐃᑦ ᓴᓇᔪᒪᔪᑦ, ᐅᕝᕙᓘᓐᓃᑦ ᑐᑭᓯᔪᒪᔪᑦ? ᐱᒋᐊᕈᑎᓂᒃ ᑐᑭᓯᒋთᑐᖓ, ᐋᖅᑭᒃᓯᔪᖓ, ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ.',
          'ᐅᓂᒃᑲᓴᐃᑦ ᐱᔭᐅᔪᓂᒃ. ᑕᑯᒃᑲᒧᑦ ᐱᑕᐅᔪᓂᒃ ᐄᓚᐃᑦ, ᐱᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᓂᒃ, ᐊᒻᒪ ᑐᑭᓯᒋთᑐᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ.',
          'ᐅᓂᒃᑲᓴᐃᑦ ᐱᔭᐅᔪᓂᒃ. ᑐᑭᓯᒋთᑐᖓ, ᐋᖅᑭᒃᓯᒪᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ, ᐊᒻᒪ ᑐᑭᓯᒋთᑐᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ.'
        ]
      },
      pirate: {
        headlines: ['ᐊᐃ! ᓴᓇᔪᒪᔪᖓ', 'OpenAmer ᓴᓇᔪᖅ', 'ᖃᓄᐃᑦ ᓴᓇᔪᒪᔪᑦ?', 'ᐱᒋᐊᕈᑎᑦ ᓴᓇᔭᐅᔪᑦ', 'ᐅᑕᖅᑲᔪᖓ ᐱᔭᐅᔪᓂᒃ'],
        bodies: [
          'ᐅᓂᒃᑲᓴᐃᑦ ᐱᔭᐅᔪᓂᒃ - ᐱᔭᐅᔪᓂᒃ ᐋᖅᑭᒃᓯᒪᔪᓂᒃ, ᓴᓇᔭᐅᔪᓂᒃ - ᐊᒻᒪ ᓴᖅᑭᑎᑦᑎᔪᖓ.',
          'ᑕᑯᒃᑲᒧᑦ ᐱᑕᐅᔪᓂᒃ (getCode) ᐋᖅᑭᒃᓯᔪᖓ, ᐱᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ (tests), ᐊᒻᒪ ᓴᓇᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᔪᖓ.',
          'Paste-i qallunaaqtuq error-mik ammunaqutik, ye scurvy dog. Stack trace-mik qaujisarniqsani qaujimajutitit: green tests.',
          'Tell me where X marks the spot. Aqqumiqtuqutik, edit-iqtuqutik, commit-iqtuqutik crew-mi, arrr.',
          'Bug-mik, repo path-mik, ammunaqutik. Docs-nik qaujisarniqsani working code-mik qaujimajutitit.'
        ]
      },
      shakespeare: {
        headlines: [
          'Pray, qanoq task-mik tivittuq?',
          'Hark! OpenAmer ready-mi',
          'Qanoq news-nik repository-mik?',
          'Stage niriungniqtuq, cursor pijuq',
          'Uqaalaaq, niriungniqtuq'
        ],
        bodies: [
          'Uqaalaaq bug-mit, file-mit, test-mit, niriungniqtuq scholar-mik diff-mik.',
          'Atira code-mik pitqusiangmat. Niqqaqtuq, revise-tuq, patch-mik.',
          'Pijunnaq stack trace-mik pijunnaq-mik. Files-mik niriungniqtuq, tests-mik run-tuq, report-tuq.',
          'Tusarusi aim-mit. Branches-mik trimmed, bugs-mik cast-tuq.',
          'Line intent-mik niriungniqtuq. Niqqaqtuq, edit-tuq, commit-tuq - history-mik unblemished.'
        ]
      },
      surfer: {
        headlines: [
          'ᖃᐅᓯᐊᖅᑐᖓ, ᖃᓄᖅ ᐱᔭᐅᔪᖓ?',
          'ᓴᓗᒻᒪᖅᑐᑦ, ᑐᑭᓯᓇᖅᑐᑦ, ᑲᑎᑦᑎᔪᖓ',
          'ᐱᒋᐊᖅᑐᖓ ᑐᑭᓯᓇᖅᑐᒥᒃ',
          'ᖁᕕᐊᓱᒃᑐᖓ ᐃᑲᔪᕈᑎᒃᓴᒧᑦ',
          'ᐱᒋᐊᖅᑐᖓ, ᖃᐅᑕᒫᑦ ᐱᔭᐅᔪᖓ'
        ],
        bodies: [
          'ᐊᐃލް ᐊᑐᖅᑐᖓ, ᐱᔭᐅᔪᖅ ᐋᖅᑭᒃᑐᖓ - ᓴᓗᒻᒪᖅᑐᑎᒃ. ᓴᓗᒻᒪᖅᑐᑦ, ᐱᔭᐅᔪᑦ, ᑐᑭᓯᓇᖅᑐᑦ.',
          'ᑐᑭᓯᓇᖅᑐᒥᒃ ᑐᑎᒃᑐᖓ ᐅᕝᕙᓘᑎᒃ ᐱᔭᐅᔪᖅ ᐋᖅᑭᒃᑐᖓ. ᐱᒋᐊᖅᑐᖓ, ᐋᖅᑭᒃᑐᖓ, ᑐᑭᓯᓇᖅᑐᖓ. ᐊᑕᐅᑦᑎᑯᑦ.',
          'ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᖃᓪᓚᒃᑐᖓ: ᐱᒋᐊᖅᑐᖅ, ᐋᖅᑭᒃᑐᖅ, ᓴᓗᒻᒪᖅᑐᖅ. ᐱᔭᐅᔪᖅ ᓴᓗᒻᒪᖅᑐᑎᒃ, ᑐᑭᓯᓇᖅᑐᑎᒃ.',
          'ᐱᔪᖅ ᐊᖏᔪᖅ? ᐱᔪᖅ ᐊᑦᑕᐅᔪᖅ? ᐋᖅᑭᒃᑐᖅ? ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᖃᓪᓚᒃᑐᖓ. ᑲᑎᑦᑎᔪᖓ; ᑐᑭᓯᓇᖅᑐᑎᒃ.',
          'ᐱᔭᐅᔪᖅ ᐅᖃᓪᓚᒃᑐᖓ ᐱᒋᐊᖅᑐᖓ. ᐅᖃᓕᒫᖅᑐᖓ, ᐋᖅᑭᒃᑐᖓ, ᓴᓗᒻᒪᖅᑐᑎᒃ ᑐᑭᓯᓇᖅᑐᑎᒃ.'
        ]
      },
      teacher: {
        headlines: ['ᐱᒋᐊᖅᑐᖓ ᐃᓕᓐᓂᐊᕐᓂᕐᒧᑦ', 'ᖃᐅᓯⵔᓂᐊᖅᑯᑦ ᐅᓪᓗᒥ?', 'ᐱᔪᒃᑐᖓ ᐃᑲᔪᕈᑎᒃᓴᒧᑦ', 'ᐊᐱᕆᓗᑎᑦ', 'ᐱᒋᐊᖅᑐᒍᑦ ᐱᒋᐊᕈᑎᓂᒃ'],
        bodies: [
          'ᐊᐱᕆᓗᑎᑦ ᕿᑦᑎᐊᖅᑐᓂᒃ, ᐃᓱᒪᒋᔭᓂᒃ, ᐅᕝᕙᓘᑎᒃᑯᑦ ᐱᔭᐅᔪᓂᒃ. ᑐᑭᓯᑎᑦᑎᓛᖅᑐᖓ, ᐱᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᓪᓗᒍ.',
          'ᓴᖅᑭᑎᑦᑎᓗᑎᑦ codetestᓂᒃ, ᐱᔭᐅᔪᓂᒃ, ᐅᕝᕙᓘᑎᒃᑯᑦ ᐃᓱᒪᒋᔭᓂᒃ. ᐃᑲᔪᓛᖅᑐᖓ ᐊᑕᐅᑦᑎᑯᑦ ᐊᑕᐅᑦᑎᑯᑦ.',
          'Niriungniqtuq problem-mik. Parts-mik break-tuq, explain-tuq, next-mik solve-tuq.',
          'ᑕᑯᒍᑦ codetestᓂᒃ ᐊᑕᐅᑦᑎᑯᑦ, ᐱᒋᐊᕈᑎᓂᒃ ᓇᓂᓯᓗᒍ, ᐊᒻᒪ ᐃᓱᒪᒋᔭᓂᒃ ᓴᖅᑭᑎᑦᑎᓗᒍ.',
          'ᐃᓱᒪᒋᔭᓂᒃ ᓴᖅᑭᑎᑦᑎᓗᑎᑦ. ᑐᑭᓯᑎᑦᑎᓛᖅᑐᖓ, ᓴᖅᑭᑎᑦᑎᓛᖅᑐᖓ ᐊᒻᒪ ᐱᔭᐅᔪᓂᒃ ᓴᖅᑭᑎᑦᑎᕈᑎᒃᓴᒧᑦ.'
        ]
      },
      technical: {
        headlines: [
          'Shell ᐱᔪᒃᑐᖓ. ᑐᑭᓯᑎᑦᑎᓛᖅᑐᖓ.',
          'Agent ᐱᔪᒃᑐᖓ',
          'ᐱᔪᒃᑐᖓ ᓴᖅᑭᑎᑦᑎᕈᑎᒃᓴᒧᑦ',
          'Stdin niriungniqtuq',
          'Tools niriungniqtuq'
        ],
        bodies: [
          'Pijunnaq repo path-mik, failing test-mik, stack trace-mik. Tools: fs, git, exec, search, patch, http.',
          'Prompt-mik send-tuq tool calls-mut. Multi-file edits, test runs, git ops, web fetches-mik support-tuq.',
          'Task-mik enter-tuq. Plan-tuq, tools-mik call-tuq, output-mik verify-tuq. Logs stream inline; diffs returned pre-apply.',
          'Natural language-mik structured commands-mik accept-tuq. Flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Change-mik describe-tuq; diffs test output-mik return-tuq.'
        ]
      },
      uwu: {
        headlines: [
          'uwu niriungniqtuq hewp-mut!',
          'openamer-san niriungniqtuq',
          '*keyboard sounds mikijuq*',
          'Niriungniqtuq things together!',
          'Command-mik niriungniqtuq!'
        ],
        bodies: [
          'ᐸᐃᔅᑎᑦ ᐸᐃᔅᐉᑦ ᕿᒥᕐᕈᓗᒍ, ᐋᖅᑭᒋᓗᒍ, ᑕᐃᔅᑎᓗᒍ, ᐱᑦᑐᑎᑦ ᐸᐅᐉᑦ ᑐᑭᓯᓇᓱᒃᑐᑦ owo',
          '告诉ᐉᑦ ᐱᔭᐅᔪᖅ, ᓱᑕᐅᔪᖅ ᐊᒻᒪ ᐱᑦᑐᑎᑦ ᓴᓗᒻᒪᖅᑐᑦ, nyuu~',
          'ᑐᐃᔪᑦ ᑐᑭᓯᓇᓱᒃᑐᑦ ᐃᒫᓂ! ᓇᓂᓯᓗᒍ, ᐋᖅᑭᒋᓗᒍ, ᑕᐃᔅᑎᓗᒍ owo',
          'ᐊᑐᖅᑐᑦ ᐸᐆᑦ ᐊᒻᒪ ᐱᔭᐅᔪᖅ ᐋᖅᑭᒋᓗᒍ uwu. ᐱᐅᔪᖅ ᑐᑭᓯᓇᓱᒃᑐᑦ, ᐱᐅᔪᖅ ᑐᑭᓯᓇᓱᒃᑐᑦ~',
          'ᑕᐃᔅᑎᓗᒍ, ᐋᖅᑭᒋᓗᒍ, ᐱᔭᐅᔪᖅ PRs. ᑐᑭᓯᓇᓱᒃᑐᑦ, ᐱᐅᔪᖅ uwu'
        ]
      }
    },
    fallback: {
      headlines: ['ᖃᖓ ᐊᐅᓚᔪᒍᑦ ᐅᓪᓗᒥ?', 'ᖃᐅᑎᒃᑐᐃᑦ?', 'OpenAmer ᖃᐅᑎᒃᑐᐃᑦ?', 'ᖃᖓ ᐱᒋᐊᕈᒍᑦ?', 'ᖃᐅᑎᒃᑐᐃᑦ ᐱᔭᐅᔪᑦ?'],
      bodies: [
        'ᑐᐃᔪᑦ ᐸᐃᔅᐉᑦ, ᐸᐆᑦ, ᐸᐆᑦ, ᑐᑭᓯᓇᓱᒃᑐᑦ. ᕿᒥᕐᕈᓗᒍ ᐋᖅᑭᒋᓗᒍ.',
        'ᑐᐃᔪᑦ ᑐᑭᓯᓇᓱᒃᑐᑦ, ᐱᔭᐅᔪᖅ. ᕿᒥᕐᕈᓗᒍ ᐋᖅᑭᒋᓗᒍ.',
        'ᑎᑎᕋᖅᑐᖅ ᐱᔭᐅᔪᒥᒃ, ᐱᔭᐅᙱᑦᑐᒥᒃ, ᐅᕝᕙᓘᓐᓃᑦ ᐸᓇᓗᐊᕈᑎᒥᒃ. ᐃᑲᔪᕋᓛᖅᑐᖓ ᐱᔭᐅᕈᑎᒧᑦ ᐊᓯᔾᔨᕐᓗᓂ.',
        'ᓴᖅᑭᑦᑎᐊᕈᑎᒥᒃ, ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᕝᕙᓘᓐᓃᑦ ᕖᕚᒥᒃ ᓴᖅᑭᑦᑎᐊᕈᑎᒥᒃ. ᐱᒋᐊᕈᑎᒥᒃ ᑐᑭᓯᓇᖅᑐᒥᒃ ᓴᖅᑭᑦᑎᕋᓛᖅᑐᖓ.',
        'ᑐᑭᓯᓇᖅᑐᒥᒃ ᑎᑎᕋᖅᑐᖅ. ᐃᑲᔪᕋᓛᖅᑐᖓ ᐸᓇᓗᐊᕈᑎᒧᑦ ᐅᕝᕙᓘᓐᓃᑦ ᓴᖅᑭᑦᑎᐊᕈᑎᒧᑦ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ᐱᓕᕆᔾᔪᑎᖓ ᐱᒋᐊᖅᑐᖅ. ᖃᖓ ᐱᓕᕆᔭᕗᑦ?',
        'ᖃᖓ ${label} OpenAmer ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᔭᐅᔪᖅ?',
        '${label} ᐱᓕᕆᔾᔪᑎᖓ ᐱᒋᐊᕈᑎᓕᕆᔪᖅ.',
        'ᖃᖓ ${label} OpenAmer ᐱᓕᕆᔭᖓ?',
        'ᖃᖓ ᐱᒋᐊᕈᑎᕗᑦ?'
      ],
      bodies: [
        'ᑎᑎᕋᖅᑐᖅ ᐱᔭᐅᔪᒥᒃ, ᕖᕚᒥᒃ ᐅᕝᕙᓘᓐᓃᑦ ᐸᓇᓗᐊᕈᑎᒥᒃ. ᐱᓕᕆᔾᔪᑎᒧᑦ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᓕᕆᕋᓛᖅᑐᖓ.',
        'ᑐᑭᓯᓇᖅᑐᒥᒃ ᐅᕝᕙᓘᓐᓃᑦ ᐱᔭᐅᙱᑦᑐᒥᒃ ᓴᖅᑭᑦᑎᐊᕈᑎᒥᒃ. ᐱᓕᕆᔾᔪᑎᒧᑦ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᓕᕆᕋᓛᖅᑐᖓ.',
        'ᑎᑎᕋᖅᑐᖅ ᓴᖅᑭᑦᑎᐊᕈᑎᒥᒃ, ᕖᕚᒥᒃ ᐅᕝᕙᓘᓐᓃᑦ ᐸᓇᓗᐊᕈᑎᒥᒃ. ᐱᓕᕆᔾᔪᑎᒧᑦ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᓕᕆᕋᓛᖅᑐᖓ.',
        'ᑎᑎᕋᖅᑐᖅ ᐱᔭᐅᔪᒥᒃ ᐅᑯᐊᓂ. ᐱᓕᕆᔾᔪᑎᒧᑦ ᑐᑭᓯᓇᖅᑐᒥᒃ ᐱᓕᕆᕋᓛᖅᑐᖓ.',
        'ᖃᓄᐃᓕᖓᓂᖓ ᐅᖃᖅᑎᑦᓯ, ${label} ᐃᓕᖅᑯᓯᒃᑯᑦ ᑭᐅᔭᕆᐊᖃᕐᓂᐊᖅᐳᖓ.'
      ]
    }
  },
  menu: {
    file: 'ᕖᓚ',
    view: 'ᑕᑯᐃᓐᓇᖅᑐᖅ',
    agent: 'ᐊᐅᓚᑦᑎᔨ',
    help: 'ᐃᑲᔪᕐᓂᖅ',
    newSession: 'ᐱᒋᐊᕈᑎ ᓄᑖᖅ',
    settings: 'ᐋᖅᑭᒃᓯᒪᑎᑕᐅᔪᑦ',
    sidebar: 'ᐊᐃᕙᖅ',
    fileBrowser: 'ᕖᓚᑕᑯᐃᓐᓇᖅᑐᖅ',
    layoutEditor: 'ᐋᖅᑭᒃᓯᒪᑎᑕᐅᔪᑦ ᑕᑯᐃᓐᓇᖅᑐᖅ',
    skills: 'ᐊᔪᙱᓐᓂᑦ',
    cron: 'ᐱᔭᕆᐊᖅᑐᑦ',
    profiles: 'ᖃᓄᐃᑦᑑᓂᑦ',
    agents: 'ᐱᑎᑦᑎᔩᑦ',
    artifacts: 'ᓴᓇᐅᑎᑦ',
    keybinds: 'ᑭBoardManagerᐅᑉ ᐊᑐᐃᓐᓇᖅᑐᑦ',
    about: 'OpenAmer pillaga',
    search: 'ᕿᓂᕐᓂᖅ',
    language: 'ᐅᖃᐅᓯᖅ',
    theme: 'ᑕᑯᒃᓴᐅᑎ',
    themeLight: 'ᖃᐅᒻᒪᖅᑐᖅ',
    themeDark: 'ᑐᑕᐅᔪᖅ',
    themeSystem: 'ᐊᖅᑯᑎᖓ'
  }
})
