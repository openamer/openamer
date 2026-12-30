import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// dv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const dv = defineLocale({
  common: {
    apply: 'ތަންފީޒުކުރޭ',
    back: 'ފަހަތަށް',
    save: 'ރައްކާކުރޭ',
    saving: 'ރައްކާކުރަނީ…',
    cancel: 'ކެންސަލް',
    change: 'ބަދަލުކުރޭ',
    choose: 'އިޚްތިޔާރުކުރޭ',
    clear: 'ސާފުކުރޭ',
    close: 'ބަންދުކުރޭ',
    collapse: 'ކުރުކުރޭ',
    confirm: 'ކަށަވަރުކުރޭ',
    connect: 'ގުޅުވާ',
    connecting: 'ގުޅަމުންދަނީ',
    continue: 'ކުރިއަށްގެންދާ',
    copied: 'ކޮޕީކުރެވިއްޖެ',
    copy: 'ކޮޕީކުރޭ',
    copyFailed: 'ކޮޕީ ނުކުރެވުނު',
    delete: 'ފޮހެލާ',
    docs: 'ޑޮކްސް',
    done: 'ނިމިއްޖެ',
    error: 'ގޯހު',
    expand: 'ފުޅާކުރޭ',
    failed: 'ނާކާމިޔާބު',
    formatJson: 'JSON ފޯމެޓްކުރޭ',
    free: 'ހިލޭ',
    loading: 'ލޯޑްވަނީ…',
    notSet: 'ސެޓް ނުކުރެވި',
    refresh: 'އަލުން ފުރިހަމަކުރޭ',
    remove: 'ނަގާ',
    replace: 'ބަދަލުކުރޭ',
    retry: 'އަލުން މަސައްކަތްކުރޭ',
    run: 'ދުއްވާ',
    send: 'ފޮނުވާ',
    set: 'ސެޓްކުރޭ',
    skip: 'ދޫކުރޭ',
    update: 'އަޕްޑޭޓްކުރޭ',
    tryHint: term => `އިޖާތު “${term}”`,
    on: 'އޮން',
    off: 'އޮފް'
  },
  fileMenu: {
    revealFinder: 'Finder ގައި ދައްކާ',
    revealExplorer: 'File Explorer ގައި ދައްކާ',
    revealFileManager: 'އެކުލެވޭ ފޯލްޑަރު ހުޅުވާ',
    revealInSidebar: 'ފައިލް ގަހުގައި ދައްކާ',
    copyPath: 'ޕާތް ކޮޕީކުރޭ',
    copyRelativePath: 'ނިސްބަތްވާ ޕާތް ކޮޕީކުރޭ',
    rename: 'ނަން ބަދަލުކުރޭ…',
    delete: 'ޑިލީޓްކުރޭ',
    renameTitle: 'ނަން ބަދަލުކުރޭ',
    renameLabel: 'އައު ނަން',
    deleteTitle: name => `${name} ފުހުކުރަން vē entanto?`,
    deleteBody: 'އެއީ ޓްރާޝްއަށް ބަދަލުކުރެވޭނެ — އެތަނުން އަނެއްކާ ބަހައްޓައިދެވޭނެ.',
    pathCopied: 'ޕާތް ކޮޕީކުރެވިއްޖެ'
  },
  boot: {
    ready: 'OpenAmer Desktop ތައްޔާރުވެއްޖެ',
    desktopBootFailedWithMessage: message => `ޑެސްކްޓޮޕް ބޫޓް ނުވިއެވެ: ${message}`,
    steps: {
      connectingGateway: 'ލައިވް ޑެސްކްޓޮޕް ގޭޓްވޭއާ ގުޅެނީ',
      loadingSettings: 'OpenAmer ސެޓިންގްސް ލޯޑްކުރަނީ',
      loadingSessions: 'ފަހުގެ ސެޝަންސް ލޯޑްކުރަނީ',
      startingDesktopConnection: 'ޑެސްކްޓޮޕް ގުޅުން ފަށަނީ',
      startingOpenAmerDesktop: 'OpenAmer Desktop ފަށަނީ…'
    },
    errors: {
      backgroundExited: 'OpenAmer ބެކްގްރައުންޑް ޕްރޮސެސް ނިމިއްޖެ.',
      backgroundExitedDuringStartup: 'ސްޓާޓްއަޕްގައި OpenAmer ބެކްގްރައުންޑް ޕްރޮސެސް ނިމިއްޖެ.',
      backendStopped: 'ބެކްއެންޑް ހުއްޓިއްޖެ',
      desktopBootFailed: 'ޑެސްކްޓޮޕް ބޫޓް ނާކާމިވެއްޖެ',
      gatewayConnectionLost: 'ގޭޓްވޭއާއި ގުޅުން ގެއްލިއްޖެ',
      gatewaySignInRequired: 'ގޭޓްވޭ ސައިން އިން ކުރަން ޖެހޭ',
      ipcBridgeUnavailable: 'ޑެސްކްޓޮޕް IPC ބްރިޖް ނުލިބެ.'
    },
    failure: {
      title: 'OpenAmer ފެށޭގޮތެއް ނުވި',
      description:
        'ބެކްގްރައުންޑް ގޭޓްވޭ ފެށިނުވި. ތިރީގައިވާ ރިކަވަރީ ފިޔަވަޅުތަކުން އެކެއް މަސައްކަތްކުރައްވާ. މިތަނުން ތިބާގެ ޗެޓްތައް ނުވަތަ ސެޓިންގްސް ނުފޮހެވޭނެ.',
      remoteTitle: 'ރިމޯޓް ގޭޓްވޭ ސައިން އިން ކުރަން ޖެހޭ',
      remoteDescription:
        'ތިބާގެ ރިމޯޓް ގޭޓްވޭ ސެޝަން މުއްދަތު ހަމަވެއްޖެ. އަލުން ގުޅުވުމަށް ސައިން އިން ކުރައްވާ. މިތަނުން ތިބާގެ ޗެޓްތައް ނުވަތަ ސެޓިންގްސް ނުފޮހެވޭނެ.',
      retry: 'އަލުން މަސައްކަތްކުރައްވާ',
      repairInstall: 'އިންސްޓޯލް ރިޕެއަރ ކުރައްވާ',
      useLocalGateway: 'ލޯކަލް ގޭޓްވޭ ބޭނުންކުރައްވާ',
      gatewaySettings: 'ގޭޓްވޭ ސެޓިންގްސް',
      back: 'ފަހަތަށް',
      openLogs: 'ލޮގްތައް ހުޅުވައްވާ',
      repairHint: 'ރިޕެއަރ އިންސްޓޯލަރ އަލުން ދުއްވާނެ، އަދި އައު މެޝިނެއްގައި ކުޑަކޮށް މިނެޓްތަކެއް ނަގައިދާނެ.',
      remoteSignInHint: signInLabel =>
        `ސޭވްކޮށްފައިވާ ރިމޯޓް ބްރައުޒަރ ސެޝަނުން ސައިން އައުމަށްފަހު ${signInLabel} ހުޅުވާނެއެވެ. ބަންޑްލްކޮށްފައިވާ ބެކްއެންޑަށް ބަދަލުވުމަށް ލޯކަލް ގެޓްވޭ ބޭނުންކުރާށެވެ.`,
      signOutAndSignIn: 'ސައިން އައުޓް އަދި ސައިން އިން',
      remoteFailureHint:
        'ގޭޓްވޭ ސެޓިންގްސް ދަށުން ގޭޓްވޭ URL އަދި ސައިން އިން ބައްލަވާ، ނުވަތަ ލޯކަލް ގޭޓްވޭއަށް ބަދަލުކުރައްވާ.',
      hideRecentLogs: 'ފަހުގެ ލޮގްތައް ފޮރުވައްވާ',
      showRecentLogs: 'ފަހުގެ ލޮގްތައް ދައްކަވާ',
      signedInTitle: 'ސައިން އިން ވެއްޖެ',
      signedInMessage: 'ރިމޯޓް ގޭޓްވޭއަށް އަލުން ގުޅެމުންދަނީ…',
      signInIncompleteTitle: 'ސައިން އިން ނުފުރިހަމަ',
      signInIncompleteMessage: 'އޮތެންޓިކޭޝަން ނިމުމުގެ ކުރިން ލޮގިން ވިންޑޯ ބަންދުވެއްޖެ.',
      signInFailed: 'ސައިން އިން ނާކާމިޔާބުވި',
      signInToRemoteGateway: 'ރިމޯޓް ގޭޓްވޭއަށް ސައިން އިންކުރޭ',
      signInWithProvider: provider => `${provider} އިން ސައިން އިން ކުރޭ`,
      identityProvider: 'ތިބާގެ އައިޑެންޓިޓީ ޕްރޮވައިޑަރ'
    }
  },
  notifications: {
    region: 'ނޮޓިފިކޭޝަންތައް',
    hide: 'ފޮރުވާ',
    show: 'ދައްކާ',
    more: count => `${count} ދެއްވި ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'ހުރިހާ އެއްޗެއް ސާފުކުރޭ',
    dismiss: 'ނޮޓިފިކޭޝަން ފޮހެލާ',
    details: 'ތަފްސީލު',
    copyDetail: 'ތަފްސީލު ކޮޕީކުރޭ',
    copyDetailFailed: 'ނޮޓިފިކޭޝަން ތަފްސީލު ކޮޕީކުރެވެންނުވި',
    backendOutOfDateTitle: 'ބެކްއެންޑް ޒަމާނުން ނިކުތް',
    backendOutOfDateMessage:
      'ތިބާގެ OpenAmer ބެކްއެންޑް މި ޑެސްކްޓޮޕް ބިލްޑަށްވުރެ ދުވަސްވެފައިވާތީ ރަނގަޅަށް މަސައްކަތްނުކުރެވިދާނެ. އެއްގޮތްކުރުމަށް އަޕްޑޭޓްކުރޭ.',
    installMethodUnsupportedTitle: 'ސަޕޯޓް ނުކުރާ އިންސްޓޯލް ގޮތް',
    updateOpenAmer: 'OpenAmer އަޕްޑޭޓްކުރޭ',
    updateReadyTitle: 'އަޕްޑޭޓް ތައްޔާރު',
    updateReadyMessage: count => `${count} ނުވަ ބަދަލުވެއް ${count === 1 ? '' : 's'} އަވައިލަބްލް.`,
    seeWhatsNew: 'އައު ކަންތައްތައް ބައްލަވާ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT އަށް ELEVENLABS_API_KEY ބޭނުންވޭ',
      elevenLabsRejectedKey: 'ElevenLabs އިން API key ޤަބޫލެއް ނުކުރި (401).',
      gatewayAuthFailed: 'Gateway authentication ފެއިލްވި — API_SERVER_KEY ޗެކްކުރައްވާ.',
      methodNotAllowed:
        'Desktop backend އިން އެ ރިކުއެސްޓް ޤަބޫލެއް ނުކުރި (405 Method Not Allowed). OpenAmer Desktop އަލުން ފަށާލަން ބައްލަވާ.',
      microphonePermission: 'މައިކްރޯފޯން ހުއްދަ ނުދެވުނު.',
      openaiRejectedApiKey: 'OpenAI އިން API key ޤަބޫލެއް ނުކުރި.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI އިން API ކީ ނުގަބޫލު ކުރިއެވެ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS އަށް VOICE_TOOLS_OPENAI_KEY ނުވަތަ OPENAI_API_KEY ބޭނުންވޭ.'
    },
    voice: {
      configureSpeechToText: 'voice mode ބޭނުންކުރަން speech-to-text ކޮންފިގްކުރައްވާ.',
      couldNotStartSession: 'ވޯއިސް ސެޝަން ފެށޭކަށް ނެތް.',
      microphoneAccessDenied: 'މައިކްރޯފޯން އެކްސެސް މަނާވެއްޖެ.',
      microphoneConstraintsUnsupported: 'މައިކްރޯފޯން ކޮންސްޓްރެއިންޓްސް މި ޑިވައިސްއިން ސަޕޯޓެއް ނުކުރޭ.',
      microphoneFailed: 'މައިކްރޯފޯން ފެއިލްވި.',
      microphoneInUse: 'މައިކްރޯފޯން އެހެން އެޕެއްގައި ބޭނުންކުރަމުންދަނީ.',
      microphonePermissionDenied: 'މައިކްރޯފޯން ހުއްދަ ނުދެވުނު.',
      microphoneStartFailed: 'މައިކްރޯފޯން ރެކޯޑިންގ ފެށޭކަށް ނެތް.',
      microphoneUnsupported: 'މި ރަންޓައިމްއިން މައިކްރޯފޯން ރެކޯޑިންގ ސަޕޯޓެއް ނުކުރޭ.',
      noMicrophone: 'މައިކްރޯފޯނެއް ނުފެނުނު.',
      noSpeechDetected: 'ސްޕީޗް ނުފެނުނު.',
      playbackFailed: 'ވޯއިސް ޕްލޭބެކް ފެއިލްވި.',
      recordingFailed: 'ވޯއިސް ރެކޯޑިންގ ފެއިލްވި.',
      transcriptionFailed: 'ވޯއިސް ޓްރާންސްކްރިޕްޝަން ފެއިލްވި.',
      transcriptionUnavailable: 'ވޯއިސް ޓްރާންސްކްރިޕްޝަން އަދިއަށް ނުލިބެއެވެ.',
      tryRecordingAgain: 'އަލުން ރެކޯޑް ކުރައްވާ',
      unavailable: 'ވޯއިސް ނުލިބެއެވެ'
    },
    native: {
      approvalTitle: 'ހުއްދަ ބޭނުންވެއެވެ',
      approveAction: 'ޤަބޫލުކުރައްވާ',
      rejectAction: 'ނުޤަބޫލުކުރައްވާ',
      inputTitle: 'އިންޕުޓް ބޭނުންވެއެވެ',
      inputBody: 'OpenAmer ތިޔަބޭފުޅާގެ ޖަވާބަށް އިންތިޒާރުކުރަނީއެވެ.',
      turnDoneTitle: 'OpenAmer ނިމިއްޖެ',
      turnDoneBody: 'ޖަވާބު ތައްޔާރުވެއްޖެ',
      turnErrorTitle: 'ދައުރު ނާކާމިޔާބުވެއްޖެ',
      backgroundDoneTitle: 'ބެކްގްރައުންޑް ޓާސްކް ނިމިއްޖެ',
      backgroundFailedTitle: 'ބެކްގްރައުންޑް ޓާސްކް ނާކާމިޔާބުވެއްޖެ',
      creditsTitle: 'ކްރެޑިޓް'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ސޮފްޓްވެއަރ ރެންޑަރިންގް އެކްޓިވް — ރިމޯޓް ޑިސްޕްލޭ ފެނގެން (${reason}). ފްލިކަރިންގް ހުއްޓުވުމަށް GPU އެކ்சެލަރޭޝަން ނުވަނީއެވެ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ކްރެޑިޓް ހަމަވެއްޖެ',
    titleProvider: provider => `ކްރެޑިޓްތައް ހếtިއްޖެ — ${provider}`,
    fallbackMessage: 'ތިޔަބޭފުޅާގެ އެކައުންޓްގެ ކްރެޑިޓް ހަމަވެއްޖެ. ކުރިއަށް ދިއުމަށް ކްރެޑިޓް އިތުރުކުރައްވާ.',
    openBilling: 'ބިލިންގ ހުޅުވާ',
    addCredits: 'ކްރެޑިޓް އިތުރުކުރައްވާ',
    dismiss: 'ދުރުކުރައްވާ'
  },
  titlebar: {
    hideSidebar: 'ސައިޑްބާ ފޮރުވާ',
    showSidebar: 'ސައިޑްބާރ ދައްކާ',
    search: 'ހޯދާ',
    searchTitle: 'ސެޝަންތައް، ވިއުތައް އަދި އެކްޝަންތައް ހޯދާ',
    swapSidebarSides: 'ސައިޑްބާރުގެ ފަރާތްތައް ބަދަލުކުރޭ',
    swapSidebarSidesTitle: 'ސެޝަންތަކާއި ފައިލް ބްރައުޒަރގެ ފަރާތްތައް ބަދަލުކުރޭ',
    hideRightSidebar: 'ކަނާތު ސައިޑްބާރ ފޮރުވާ',
    showRightSidebar: 'ކަނާތު ސައިޑްބާރ ދައްކާ',
    muteHaptics: 'ހެޕްޓިކްސް ނިއްވާ',
    unmuteHaptics: 'ހެޕްޓިކްސް ދޫކުރޭ',
    openSettings: 'ސެޓިންގްސް ހުޅުވާ',
    openStarmap: 'މެމަރީ ގްރާފް ހުޅުވާ',
    openKeybinds: 'ކީބޯޑް ޝޯޓްކަޓްތައް',
    layoutEditor: 'ލޭއައުޓް އެޑިޓަރ',
    layoutEditorTitle: 'ލޭއައުޓް އެޑިޓަރ — ⌘-click ލޭއައުޓް ރީސެޓްކުރޭ',
    minimize: 'މިނިމައިޒް',
    maximize: 'މެކްސިމައިޒް',
    closeWindow: 'ބަންދުކުރޭ'
  },
  keybinds: {
    title: 'ކީބޯޑް ޝޯޓްކަޓްތައް',
    subtitle: open => `ޝޯޓްކަޓެއް ބަދަލުކުރަން ފިއްލާލާށެވެ · ${open} އިން މި ޕެނަލް އަލުން ހުޅުވާލާނެއެވެ.`,
    search: 'ޝޯޓްކަޓްތައް ހޯދާ…',
    rebind: 'އަލުން ބައިންޑްކުރޭ',
    reset: 'ޑިފޯލްޓަށް ރީސެޓްކުރޭ',
    resetAll: 'ހުރިހާ އެއްޗެއް ރީސެޓްކުރޭ',
    pressKey: 'ކީއެއް ފިތަންކުރޭ…',
    set: 'ސެޓްކުރޭ',
    conflictWith: label => `އަދިން “${label}” ތަން ބަންދުވޭ`,
    categories: {
      composer: 'މެސެޖް ލިޔާ ތަން',
      profiles: 'ޕްރޮފައިލްތައް',
      session: 'ސެޝަން',
      navigation: 'ނެވިގޭޝަން',
      view: 'ބައްލަވާ'
    },
    actions: {
      'keybinds.openPanel': 'ކީބޯޑް ޝޯޓްކަޓްތައް ހުޅުވާ',
      'nav.commandPalette': 'ކޮމާންޑް ޕެލެޓް ހުޅުވާ',
      'nav.commandCenter': 'ކޮމާންޑް ސެންޓަރ ހުޅުވާ',
      'nav.settings': 'ސެޓިންގްސް ހުޅުވާ',
      'nav.profiles': 'ޕްރޮފައިލްތައް ހުޅުވާ',
      'nav.skills': 'ސްކިލްތައް ހުޅުވާ',
      'nav.messaging': 'މެސެޖިންގ ހުޅުވާ',
      'nav.artifacts': 'އާޓިފެކްޓްތައް ހުޅުވާ',
      'nav.cron': 'ޝެޑިއުލް ޖޯބްތައް ހުޅުވާ',
      'nav.agents': 'އެޖެންޓްތައް ހުޅުވާ',
      'session.new': 'އައު ސެޝަން',
      'session.newTab': 'އައު ސެޝަން ޓެބް',
      'session.newWindow': 'އައު ވިންޑޯ',
      'session.next': 'ދެން އޮތް ސެޝަން',
      'session.prev': 'ކުރީ ސެޝަން',
      'session.slot.1': 'ފަހު ސެޝަން 1 އަށް ދާ',
      'session.slot.2': 'ފަހު ސެޝަން 2 އަށް ދާ',
      'session.slot.3': 'ފަހު ސެޝަން 3 އަށް ދާ',
      'session.slot.4': 'ފަހު ސެޝަން 4 އަށް ދާ',
      'session.slot.5': 'ފަހު ސެޝަން 5 އަށް ދާ',
      'session.slot.6': 'ފަހު ސެޝަން 6 އަށް ދާ',
      'session.slot.7': 'ފަހު ސެޝަން 7 އަށް ދާ',
      'session.slot.8': 'ފަހު ސެޝަން 8 އަށް ދާ',
      'session.slot.9': 'ފަހު ސެޝަން 9 އަށް ދާ',
      'session.focusSearch': 'ސެޝަންތައް ހޯދާ',
      'session.togglePin': 'މި ސެޝަން ޕިންކުރޭ / ޕިން ނަގާ',
      'workspace.newWorktree': 'އައު ވޯކްޓްރީ',
      'composer.focus': 'ކޮމްޕޯޒަރަށް ފޯކަސްކުރޭ',
      'composer.modelPicker': 'މޮޑެލް ހޮވާ ތަން ހުޅުވާ',
      'composer.voice': 'އަޑު ވާހަކަ ފަށާ / ހުއްޓާ',
      'view.toggleSidebar': 'ސެޝަން ސައިޑްބާ ޓޮގަލްކުރޭ',
      'view.toggleRightSidebar': 'ފައިލް ބްރައުޒާ ޓޮގަލްކުރޭ',
      'view.toggleReview': 'ރިވިއު ޕޭން ޓޮގަލްކުރޭ',
      'view.showFiles': 'ފައިލް ބްރައުޒާ ދައްކާ',
      'view.showTerminal': 'ޓަރމިނަލް އޮން/އޮފްކުރޭ',
      'view.newTerminal': 'އައު ޓަރމިނަލް',
      'view.nextTerminal': 'ދެން އޮތް ޓަރމިނަލް',
      'view.prevTerminal': 'ކުރީގެ ޓަރމިނަލް',
      'view.closeTerminal': 'ޓަރމިނަލް ބަންދުކުރޭ',
      'view.terminalSelection': 'ޓަރމިނަލްގެ ނަގާފައިވާ ބައި ކޮމްޕޯޒަރަށް ފޮނުވާ',
      'view.closeTab': 'ޓެބް ބަންދުކުރޭ',
      'view.reopenTab': 'ބަންދުކުރި ޓެބް އަލުން ހުޅުވާ',
      'view.flipPanes': 'ސައިޑްބާރގެ ފަރާތްތައް ބަދަލުކުރޭ',
      'appearance.toggleMode': 'ލައިޓް / ޑާކް ބަދަލުކުރޭ',
      'profile.default': 'ޑިފޯލްޓް ޕްރޮފައިލްއަށް ބަދަލުކުރޭ',
      'profile.switch.1': 'ޕްރޮފައިލް 1 އަށް ބަދަލުކުރޭ',
      'profile.switch.2': 'ޕްރޮފައިލް 2 އަށް ބަދަލުކުރޭ',
      'profile.switch.3': 'ޕްރޮފައިލް 3 އަށް ބަދަލުކުރޭ',
      'profile.switch.4': 'ޕްރޮފައިލް 4 އަށް ބަދަލުކުރޭ',
      'profile.switch.5': 'ޕްރޮފައިލް 5 އަށް ބަދަލުކުރޭ',
      'profile.switch.6': 'ޕްރޮފައިލް 6 އަށް ބަދަލުކުރޭ',
      'profile.switch.7': 'ޕްރޮފައިލް 7 އަށް ބަދަލުކުރޭ',
      'profile.switch.8': 'ޕްރޮފައިލް 8 އަށް ބަދަލުކުރޭ',
      'profile.switch.9': 'ޕްރޮފައިލް 9 އަށް ބަދަލުކުރޭ',
      'profile.switch.10': 'ޕްރޮފައިލް 10 އަށް ބަދަލުކުރޭ',
      'profile.switch.11': 'ޕްރޮފައިލް 11 އަށް ބަދަލުކުރޭ',
      'profile.switch.12': 'ޕްރޮފައިލް 12 އަށް ބަދަލުކުރޭ',
      'profile.switch.13': 'ޕްރޮފައިލް 13 އަށް ބަދަލުކުރޭ',
      'profile.switch.14': 'ޕްރޮފައިލް 14 އަށް ބަދަލުކުރޭ',
      'profile.switch.15': 'ޕްރޮފައިލް 15 އަށް ބަދަލުކުރޭ',
      'profile.switch.16': 'ޕްރޮފައިލް 16 އަށް ބަދަލުކުރޭ',
      'profile.switch.17': 'ޕްރޮފައިލް 17 އަށް ބަދަލުކުރޭ',
      'profile.switch.18': 'ޕްރޮފައިލް 18 އަށް ބަދަލުކުރޭ',
      'profile.next': 'ދެންއޮތް ޕްރޮފައިލް',
      'profile.prev': 'ކުރީގެ ޕްރޮފައިލް',
      'profile.toggleAll': 'ހުރިހާ ޕްރޮފައިލް ވިއު ބަދަލުކުރޭ',
      'profile.create': 'ޕްރޮފައިލް އުފައްދާ',
      'composer.send': 'މެސެޖް ފޮނުވާ',
      'composer.newline': 'އައު ސަފު ލައްވާ',
      'composer.steer': 'ދުއްވަމުންދާ ދައުރު ދިމާކުރޭ',
      'composer.queue': 'މެސެޖް ކިޔުކުރޭ',
      'composer.sendQueued': 'ކިޔުގައިވާ ދެންއޮތް ދައުރު ފޮނުވާ',
      'composer.mention': 'ފައިލްތައް، ފޯލްޑަރތައް، URLތައް ރެފަރެންސްކުރޭ',
      'composer.slash': 'ސްލޭޝް ކޮމާންޑް ޕެލެޓް',
      'composer.help': 'އަވަސް އެހީ',
      'composer.history': 'ޕޮޕްއޯވަރ / ތާރީޚް ދައުރުކުރޭ',
      'composer.cancel': 'ޕޮޕްއޯވަރ ބަންދުކުރޭ · ރަން ކެންސަލްކުރޭ'
    }
  },
  language: {
    label: 'ބަސް',
    description: 'ޑެސްކްޓޮޕް އިންޓަފޭސްގެ ބަސް ހޮވާ.',
    saving: 'ބަސް ސޭވްކުރަނީ…',
    saveError: 'ބަސް އަޕްޑޭޓް ފެއިލްވެއްޖެ',
    switchTo: 'ބަސް ބަދަލުކުރޭ',
    searchPlaceholder: 'ބަސް ހޯދާ…',
    noResults: 'ބަސް ނުފެނުނެވެ'
  },
  settings: {
    closeSettings: 'ސެޓިންގްސް ބަންދުކުރޭ',
    exportConfig: 'ކޮންފިގް އެކްސްޕޯޓްކުރޭ',
    importConfig: 'ކޮންފިގް އިމްޕޯޓްކުރޭ',
    resetToDefaults: 'ޑިފޯލްޓަށް ރީސެޓްކުރޭ',
    resetConfirm: 'ހުރިހާ ސެޓިންގްސްތައް OpenAmer ޑިފޯލްޓަށް ރީސެޓްކުރަން؟',
    exportFailed: 'އެކްސްޕޯޓް ފެއިލްވެއްޖެ',
    resetFailed: 'ރީސެޓް ފެއިލްވެއްޖެ',
    nav: {
      providers: 'ޕްރޮވައިޑަރުން',
      providerAccounts: 'އެކައުންޓްތައް',
      providerApiKeys: 'API ކީތައް',
      providerCustomEndpoints: 'ކަސްޓަމް އެންޑްޕޮއްޕްސް',
      gateway: 'ގޭޓްވޭ',
      apiKeys: 'ޓޫލްސް އެންޑް ކީސް',
      keybinds: 'ކިބްވަރް މަކަތުގެއްވައިފައިކަށް',
      keysTools: 'ޓޫލްސް',
      keysSettings: 'ސޭޓިންގަތްސް',
      mcp: 'MCP',
      archivedChats: 'އަރްޗައިޑްޓީ އެއްޓްސް',
      about: 'އެބްޓް',
      billing: 'ބިލިންގައިން',
      notifications: 'ނޮޓިފިކޭޝަންސް',
      plugins: 'ޕްލަޖިންސް',
      groups: {
        chat: 'ޗަޓ & ޖާއަރު',
        connect: 'އަކްސް & ކީރު',
        behavior: 'ބުހާވަރު',
        surface: 'އަނޓްފެރެއް',
        system: 'ސިސްޓަމް'
      },
      appearanceViews: {
        display: 'ޑިސޕލޭ',
        language: 'ބަސާ',
        pet: 'ކޮމްޕޭނިއަމް',
        theme: 'ތީމް'
      },
      modelViews: {
        main: 'މޭން މޯޑަލް',
        fallback: 'ފެކްބެކް މޯޑަލް',
        auxiliary: 'އަކްޒިއަރީ މޯޑަލް',
        subagents: 'ސަބާޖެންޓު',
        moa: 'އެޖެންޓު މިކްޗަރު'
      }
    },
    plugins: {
      title: 'ދެސްކްޓޮޕް ޕްލަޖިންސް',
      blurb:
        'އިއީ އެޕްގެއްވައިފައިކަށް އެކްސްޓެންޝަންސް އެކްޓެންޑުގެއްވައިފައިކަށް އެއްޓްނަންގައިން — ބިލްޑްގެއްވައިފައިކަށް އެކްޓެންޑުގެއްވައިފައިކަށް, ނަންބައިކަށް ދެސްކްޓޮޕް-ޕްލަޖިންސް ފޮބުރުގައި އެކްޓެންޑުގެއްވައިފައިކަށް (OpenAmer އެކްޓެންޑުގެއްވައިފައިކަށް ކަންދައިވައިފި). ޑިސަބައިލިންގައިން ޕްލަޖިންގެއްވައިފައިކަށް ލިވްގެއްވައިފައިކަށް އަންނަންގައިން އެއްޓްނަންގައިން ރިސްޓާޓްސްގެއްވައިފައިކަށް ތަންތަންގައިން.',
      count: n => `${n} އިންސްޓޯލްކުރެވިފައި`,
      openFolder: 'ޕްލަޖިންސް ފޮބުރު ފަތަށް',
      rescan: 'މަރުން ސްކެން',
      reveal: 'ފައިލް މެނޭޒަރްގެއްވައިފައިކަށް ތަންތަންގައިން',
      enable: 'އެނަބްލް',
      disable: 'ޑިސަބްލް',
      failed: 'ފެއްޕެލް',
      empty: 'ޑެސްކްޓޮޕް ޕްލަގިންތައް އަދިވެސް ނުހަރުޖެއްސެއެވެ',
      kinds: {
        bundled: 'ބަންޑަލްކޮށްފައި',
        disk: 'ޑިސްކުގައި',
        runtime: 'ރަންޓައިމް'
      },
      manage: 'އޭޖަންޓް ޕްލަގއިންތައް މެނޭޖްކުރޭ'
    },
    notifications: {
      title: 'ނޮޓިފިކޭޝަންތައް',
      intro:
        'ނޭޓިވް ޑެސްކްޓޮޕް ނޮޓިފިކޭޝަންތައް، އެޕްގެ ތެރޭގެ ޓޯސްޓްތަކާ ވަކިން. މިއީ ޑިވައިސްގައި ރައްކާކުރެވޭ އެއްޗެކެވެ — ކޮންމެ ކޮމްޕިއުޓަރަކު އެއިންގެ އަމިއްލަ ސެޓިންގްސް ބަހައްޓައެވެ.',
      enableAll: 'ނޮޓިފިކޭޝަންތައް އެނޭބަލްކުރޭ',
      enableAllDesc: 'މާސްޓަރ ސްވިޗް. ތިރީގައިވާ ހުރިހާ ނޮޓިފިކޭޝަނެއް ހަމަހިމޭންކުރުމަށް މިއީ އޮފްކުރޭ.',
      focusedHint: 'ނިމުނުކަން އަންގާ އަލާރޓްތައް ފޮނުވަނީ OpenAmer ބެކްގްރައުންޑްގައި ހުންނައިރު އެކަނިއެވެ.',
      kinds: {
        approval: {
          label: 'ތަސްދީގެއް ބޭނުންވޭ',
          description: 'ކޮމާންޑެއް ތަސްދީގުކުރުމަށް ނުވަތަ ރައްދުކުރުމަށް ތިބާއަށް އިންތިޒާރުކުރަމުންދެއެވެ.'
        },
        input: {
          label: 'އިންޕުޓެއް ބޭނުންވޭ',
          description: 'OpenAmer ސުވާލެއް އަޅުވާފައިވެއެވެ، ނުވަތަ ޕާސްވޯޑެއް ނުވަތަ ސިއްރެއް ބޭނުންވެއެވެ.'
        },
        turnDone: {
          label: 'ޖަވާބު ތައްޔާރު',
          description: 'OpenAmer ބެކްގްރައުންޑްގައި ހުންނައިރު ޓާނެއް ނިމުނެވެ.'
        },
        turnError: {
          label: 'ޓާން ފެއިލްވި',
          description: 'ޓާނެއް ނިމުނީ އެރަރަކާ އެކުގައެވެ.'
        },
        backgroundDone: {
          label: 'ބެކްގްރައުންޑް ޓާސްކް ނިމުނެވެ',
          description: 'ބެކްގްރައުންޑްކޮށްފައިވާ ޓަރމިނަލް ކޮމާންޑެއް ފުރިހަމަވެއްޖެއެވެ.'
        },
        credits: {
          label: 'ކްރެޑިޓް އަލާރޓްތައް',
          description: 'ކްރެޑިޓް އެކްސެސް ވަގުތީއަށް ހުއްޓާލެވިފައިވޭ ނުވަތަ އަލުން އިޢާދަކުރެވިފައިވޭ.'
        }
      },
      test: 'ޓެސްޓް ނޮޓިފިކޭޝަނެއް ފޮނުވާ',
      testTitle: 'OpenAmer',
      testBody: 'ނޮޓިފިކޭޝަންތައް މަސައްކަތްކުރަނީ.',
      testSent:
        'ޓެސްޓް ފޮނުވިއްޖެ. އެއްވެސް އެއްޗެއް ނުފެންނަނަމަ، ތިޔަބޭފުޅާގެ OS ނޮޓިފިކޭޝަން ހުއްދަތައް އަދި Focus/Do Not Disturb ޗެކްކުރައްވާ.',
      testUnsupported: 'މި ސިސްޓަމަކު ނޭޓިވް ނޮޓިފިކޭޝަންތައް ސަޕޯޓް ނުކުރޭ.',
      completionSoundTitle: 'ނިމުން އަޑު',
      completionSoundDesc:
        'އޭޖެންޓްގެ ދައުރެއް ނިމޭއިރު އަޑުގޮވާނެ. ޕްރީސެޓެއް އިޚްތިޔާރުކުރައްވައި މިތަނުން ޕްރީވިއުކުރައްވާ.',
      completionSoundPreview: 'ޕްރީވިއު'
    },
    sections: {
      model: 'މޮޑެލް',
      chat: 'ޗެޓް',
      appearance: 'ފެންނަގޮތް',
      workspace: 'ވޯކްސްޕޭސް',
      safety: 'ސަލާމަތްތެރިކަން',
      memory: 'މެމަރީ އަދި ކޮންޓެކްސްޓް',
      voice: 'ވޮއިސް',
      advanced: 'އެޑްވާންސްޑް'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop އާ ބެހޭ',
      config: 'ސެޓިންގްސް ހޯދާ...',
      gateway: 'ގޭޓްވޭ ގުޅުން...',
      keys: 'API ކީތައް ހޯދާ...',
      mcp: 'MCP ސަރވަރތައް ހޯދާ...',
      sessions: 'އާކައިވްކޮށްފައިވާ ސެޝަންތައް ހޯދާ...'
    },
    modeOptions: {
      light: {
        label: 'އަލި',
        description: 'އަލިކަން ބޮޑު ޑެސްކްޓޮޕް ސަރފޭސްތައް'
      },
      dark: {
        label: 'އަނދިރު',
        description: 'އަލިކަން މަދު ވޯކްސްޕޭސް'
      },
      system: {
        label: 'ސިސްޓަމް',
        description: 'OS ގެ އެޕިއަރެންސް ތަބާވާ'
      }
    },
    appearance: {
      title: 'އެޕިއަރެންސް',
      intro:
        'މިއީ ޑެސްކްޓޮޕްއަށް އެކަނި ބެހޭ ޑިސްޕްލޭ ޕްރެފަރެންސްތަކެވެ. މޯޑް އިން އަލިކަން ކޮންޓްރޯލްކުރެވެ؛ ތީމް އިން އެކްސެންޓް ޕެލެޓް އަދި ޗެޓް ސަރފޭސް ސްޓައިލިންގ ކޮންޓްރޯލްކުރެވެ.',
      colorMode: 'ކުލަ މޯޑް',
      colorModeDesc: 'ފިކްސް މޯޑެއް ނަގާ، ނުވަތަ OpenAmer އަށް ތިބާގެ ސިސްޓަމް ސެޓިންގަށް ތަބާވާގޮތަށް ދޫކުރޭ.',
      toolViewTitle: 'ޓޫލް ކޯލް ޑިސްޕްލޭ',
      toolViewDesc:
        'ޕްރޮޑަކްޓް އިން ރޯ ޓޫލް ޕޭލޯޑްތައް ފޮރުވައެވެ؛ ޓެކްނިކަލް އިން ފުރިހަމަ އިންޕުޓް/އައުޓްޕުޓް ދައްކައެވެ.',
      uiScaleTitle: 'UI ސްކޭލް',
      uiScaleDesc: (percent: number) =>
        `އަޕްޕްގެ އިދުރުގައި ތެކްސްޓް އެކް ކޮންޓްރޯލްސް ސްކޭލް ކުރާނީ. Cmd/Ctrl އެކް +, - އެކް 0 ކޮޑި ކާމު ދިދު. ވަރުދު: ${percent}%.`,
      translucencyTitle: 'ވިންޑޯ ޓްރާންސްލޫސެންސީ',
      translucencyDesc: 'މުޅި ވިންޑޯއިން ތިބާގެ ޑެސްކްޓޮޕް ފެނިގެންދާނެ. macOS އަދި Windows އަށް އެކަނި.',
      backdropTitle: 'ޗެޓް ބެކްޑްރޮޕް',
      backdropDesc: 'ޗެޓްގެ ފަހަތުގައިވާ ފަންޏަރު ބުދުގެ ފޮޓޯ.',
      embedsTitle: 'އިންލެއިން އެމްރެޑްސް',
      embedsDesc:
        'ރިޗް ޕްރެވީއްޓްސް ތަރިކޮލް ވެބްސެޓްގެ ގައި ގައި (YouTube, X, …). އެސްކް ކަށްވައިގައި ޕްލޭޝްދެރް ވައިގައި އެއްވައި އެއްވައި އެއްވައި…',
      embedsAsk: 'އެސްކް',
      embedsAlways: 'ލައްސްޓް',
      embedsOff: 'އޮފް',
      embedsReset: (count: number) => `ރިސެޓް ${count} އަލައްވާ ${count === 1 ? 'service' : 'services'}`,
      product: 'ޕްރޮޑަކްޓް',
      productDesc: 'އެންގެންނަން ޓޫލް އެކްޓިވިޓީ ކަންސިމްޝްވެރިއްޔަކަށް ކޮންސިޓްއެއްވައިގައި.',
      technical: 'ޓެކްނިކަލް',
      technicalDesc: 'އެންގެންނަން ޓޫލް އަޑްގްއިއްރެޑްސް/ރެޒައްސްއެއްވައި އެންގެންނަން ލޮ-ލޭވަލް ޑެޓޭއެއްވައި.',
      themeTitle: 'ތެމް',
      themeDesc:
        'ޑެސްކްޓޮޕް ޕެލޭޓްޕްސް ފޮންކަލްއަށް. ތެންވައިގައި ޓެން އެންގެންނަން އެންގެންނަން އެންގެންނަން އެންގެންނަން…',
      themeProfileNote: profile =>
        `${profile} ޕްރޮފައިލްއަށް ސޭވްކުރީ — ކޮންމެ ޕްރޮފައިލަކީც އަމިއްލަ ތީމެއް ހިފަހައްޓާނެއެވެ.`,
      installTitle: 'އިންސްޓޮލް ފޮން VS Code',
      installDesc:
        'މާޓްކެޓްޕްލޭޝްއެއްވައި އިޑް ޕޭސް ކަށްވައިގައި (e.g. dracula-theme.theme-dracula) ކޮންވެޓް ކަށްވައިގައި ޕެލޭޓްޕް ކޮލަރް ތެމްވައިގައިގައި.',
      installPlaceholder: 'ޝާއިޢުކުރާފަރާތު.އެކްސްޓެންޝަން',
      installButton: 'އިންސްޓޮލް',
      installing: 'އިންސްޓެޅިންގައި…',
      installError: 'ތަރިކޮލް ތެމް އިންސްޓޮލް ކަށްވައިގައި ނައްކަށްވައިގައި.',
      installed: name => `“${name}” އިންސްޓޯލް ކުރިއެވެ.`,
      removeTheme: 'ތަރިކޮލް ރިމޮވް',
      importedBadge: 'އިންޕޮޓްޑް',
      pet: {
        title: 'ޕެޓް',
        intro:
          'އެޕް މަތީގައި ފްލޯޓްވެ، OpenAmer ކުރާ ކަންކަމަށް ރިއެކްޓްވާ އެނިމޭޓެޑް petdex މެސްކޮޓެއް އެޑޮޕްޓްކުރޭ. ޓޫލްތައް އެގްޒިކިއުޓްވާއިރު ދުވާނެ، ކާމިޔާބުވުމުން ފާހަގަކުރާނެ، އެރަރުތަކުން ހިތްހަމަނުޖެހޭނެ.',
        restartHint:
          'ޕެޓްތަކަށް އަވަސް ރީސްޓާރޓެއް ބޭނުންވޭ — މި ފީޗަރ އިތުރުކުރުމުގެ ކުރިން ފެށި އެޕް ރަންވަމުންދޭ. OpenAmer ބަންދުކޮށް އަލުން ހުޅުވާ، ފަހުން މިތަނަށް އެނބުރި އަންނާ.',
        on: 'އޮން',
        off: 'އޮފް',
        scaleTitle: 'ސައިޒް',
        scaleDesc: 'ފްލޯޓްވާ މެސްކޮޓްގެ ސައިޒް ބަދަލުކުރޭ. ހުރިހާ ތަނަކަށް އަވަސްކަމާއެކު ޢަމަލުކުރާނެ.',
        roamTitle: 'ރޯމް',
        roamDesc: 'އައިޑަލްވާއިރު ޕެޓް އަމިއްލައަށް ވިންޑޯގެ ތެރޭ ދުވަންދޭ.',
        chooseTitle: 'ޕެޓެއް އިޚްތިޔާރުކުރޭ',
        chooseDesc: 'އެއްޗެއް އިޚްތިޔާރުކުރުމުން (ބޭނުންވާނަމަ) އިންސްޓޯލްކޮށް އެކްޓިވްކުރާނެ.',
        searchPlaceholder: 'ޕެޓްތައް ހޯދާ…',
        unreachable: 'petdex ގެލެރީއަށް ވާސިލްވެވެއްޖެނޫން. ކަނެކްޝަން ޗެކްކޮށް މި ޕޭޖް އަލުން ހުޅުވާ.',
        noMatch: query => `“${query}” ތަން މުޅަން ބަންދުވޭ ކަންނަން.`,
        installedTag: 'އިންސްޓޯލްވެއްޖެ',
        generatedTag: 'އުފެއްދިފައި',
        countCapped: (cap, total) => `ބައްދަލް ${cap} އަށް ${total} — ނަރުގައި ދައްވާ ތާކްޖެއް.`,
        count: n => `${n} ޕެޓް${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} އަން-އިންސްޓޯލް ކުރޭ`,
        delete: name => `${name} ފުހުކުރޭ`,
        deleteTitle: name => `${name} ފުހުކުރަން vē entanto?`,
        deleteBody: 'މިކަމުން ޕެޓް ދާއިމީކޮށް ފޮހެލާނެ — އަލުން އިންސްޓޯލްކުރެވޭނެއެއް ނޫން.',
        deleteConfirm: 'ޑިލީޓް',
        rename: name => `${name} ނަން ބަދަލުކުރޭ`,
        renameTitle: 'ޕެޓްގެ ނަން ބަދަލުކުރޭ',
        renamePlaceholder: 'ތިބާގެ ޕެޓަށް ނަން ދޭ',
        renameSave: 'ސޭވްކުރޭ',
        exportPet: name => `ބޭރުކުރޭ ${name}`,
        adoptFailed: slug => `${slug} އެޑޮޕްޓް ކުރެވުނީ ނުވެއެވެ`,
        uninstallFailed: slug => `${slug} އަން-އިންސްޓޯލް ކުރެވުނީ ނުވެއެވެ`,
        renameFailed: slug => `${slug} ނަން ބަދަލު ކުރެވުނީ ނުވެއެވެ`,
        exportFailed: slug => `${slug} އެކްސްޕޯޓް ކުރެވުނީ ނުވެއެވެ`,
        noneAvailable: 'މިވަގުތު އޮންކުރަން ލިބޭ ޕެޓެއް ނެތް.',
        turnOnFailed: 'ޕެޓް އޮން ކުރެވެން ނުވިއެވެ.',
        turnOffFailed: 'ޕެޓް އޮފް ކުރެވެން ނުވިއެވެ.'
      },
      themeDescriptions: {
        cyberpunk: 'ކަޅުމަތީގައި ނީއޮން ފެހި — މެޓްރިކްސް ޓާމިނަލް',
        ember: 'ހޫނު ކްރިމްސަން އަދި ބްރޯންޒް — ފޯޖް ވައިބްސް',
        midnight: 'ފުން ނޫ-ވައިލެޓް، ފިންނަގު އެކްސެންޓްތަކާއެކު',
        mono: 'ސާފް ގްރޭސްކޭލް — މިނިމަލް އަދި ފޯކަސްކޮށްފައި',
        openamer: 'ގްލާސް ނިއުޓްރަލްސް، OpenAmer ނޫ އެކްސެންޓްތަކާއެކު',
        'openamer-2026': 'ނިއުޓްރަލް ރީ and ގްރޭ، ކަހަލަ ކറുނު އެކްޝަންތައް، ޕިލް ކޮމްޕޯޒަރ — 2026 ގެ စਟޭންޑާޑް',
        slate: 'ކޫލް and ސްލޭޓް ބްލޫ — ޑިވެލޮޕަރސްގެ ތީމް',
        'openamer-2027': 'ލޭޔަރްޑް ޕޭޕަރް ކަންވަސް، އޮބްސިޑިއަން ދައްކަށް، އެކާ ބުލު ސިގްނަލް — 2027 ސްޓެންޑަދް'
      },
      themeSearchPlaceholder: 'ތިޔަބޭނުންކުރާ ތީމްތަކުން ނުވަތަ VS Code Marketplace އިން ހޯދާ...',
      themeMarketplaceTag: 'VS Code Marketplace އިން'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ޑެސްކްޓޮޕް',
      version: value => `ވަރޝަން ${value}`,
      versionUnavailable: 'ވަރޒަން ލިބެން ނެތް',
      updates: 'އަޕްޑޭޓްތައް',
      checkNow: 'މިހާރު ޗެކްކުރޭ',
      checking: 'ޗެކްކުރަނީ…',
      seeWhatsNew: 'އައު ކަންކަން ބަލާ',
      updateNow: 'މިހާރު އަޕްޑޭޓްކުރޭ',
      releaseNotes: 'ރިލީޒް ނޯޓްސް',
      onLatest: 'ތިބާ މިވަނީ އެންމެ ފަހުގެ ވަރޒަންގައެވެ.',
      installing: 'އަޕްޑޭޓެއް މިވަގުތު އިންސްޓޯލްވަނީ.',
      cantUpdate: 'މި ބިލްޑަކަށް އެޕް އެތެރެއިން އަމިއްލައަށް އަޕްޑޭޓް ނުކުރެވޭނެ.',
      cantReach: 'އަޕްޑޭޓް ސަރވަރާ ގުޅެން ނުކުރެވިއެވެ.',
      tapCheck: 'އަޕްޑޭޓްތައް ބަލަން "މިހާރު ޗެކްކުރޭ" އަށް ފިތާލާ.',
      updateReady: count => `ނަވް އަޕްޑޭޓް ތާޔާރު (${count} ބަދަލުވެސް ${count === 1 ? '' : 's'} އިންކްލޫޑްގެއް).`,
      lastChecked: age => `އެންމިން ޗެކު ކުރިންދެން ${age}`,
      justNowSuffix: '· މިހާރު',
      automaticUpdates: 'އޮޓޯމެޓިކް އަޕްޑޭޓްތައް',
      automaticUpdatesDesc:
        'OpenAmer އިން ބެކްގްރައުންޑުގައި އޮޓޯމެޓިކްކޮށް އަޕްޑޭޓްތައް ޗެކްކުރައި، އެއް ތައްޔާރުވުމުން ތިބާއަށް އަންގައެވެ.',
      branchCommit: (branch, commit) => `ބްރޭންޗް ${branch} · ކޮމިޓް ${commit}`,
      never: 'ދުވަހަކުވެސް ނޫން',
      justNow: 'މިހާރު',
      minAgo: count => `${count} މިނެޓު ކުރިން`,
      hoursAgo: count => `${count} ގަޑިއިރު ކުރިން`,
      daysAgo: count => `${count} ދުވަސް ކުރިން`
    },
    config: {
      none: 'ނެތް',
      noneParen: '(ނެތް)',
      builtinOnly: 'އެތެރޭގައި ހިމެނޭ އެކަނި',
      notSet: 'ސެޓް ނުކުރެވި',
      commaSeparated: 'ކޮމާއިން ވަކިކުރެވިފައިވާ އަގުތައް',
      loading: 'OpenAmer ކޮންފިގްރޭޝަން ލޯޑްކުރަނީ...',
      emptyTitle: 'ކޮންފިގްރޭޓްކުރަން ނެތް',
      emptyDesc: 'މި ސެކްޝަނުގައި ބަދަލުކުރެވޭ ސެޓިންގްތައް ނެތް.',
      failedLoad: 'ސެޓިންގްތައް ލޯޑްކުރުން ނާކާމިޔާބުވި',
      autosaveFailed: 'އޮޓޯސޭވް ނާކާމިޔާބުވި',
      imported: 'ކޮންފިގް އިމްޕޯޓްކުރެވި',
      invalidJson: 'ކޮންފިގް JSON އިންވެލިޑް',
      keepAwakeTitle: 'ކޮމްޕިއުޓަރ ހޭލަން ބަހައްޓާ',
      keepAwakeDesc:
        'މި މެޝިން ނިދިއިން ހުއްޓުވާ، ދިގު ނުވަތަ ރޭގެ ރަންތަކުރުން ކުރިއަށް ދިއުމަށް. ޑިސްޕްލޭ އަދިވެސް ފަނޑުވެދާނެ.'
    },
    credentials: {
      pasteKey: 'ކީ ޕޭސްޓްކުރޭ',
      pasteLabelKey: label => `${label} ކީ ޕޭސްޓް ކުރޭ`,
      optional: 'އިޚްތިޔާރީ',
      enterValueFirst: 'ފުރަތަމަ އަގެއް ލިޔުއްވާ.',
      couldNotSave: 'ކްރެޑެންޝަލް ސޭވްކުރަން ނުކުރެވުނު.',
      remove: 'ނަގާ',
      getKey: 'ކީއެއް ހޯދާ',
      saving: 'ސޭވްކުރަނީ'
    },
    envActions: {
      actionsFor: label => `${label} އެކްޝަން`,
      credentialActions: 'ކްރެޑެންޝަލް ޢަމަލުތައް',
      manageInKeys: 'API ކީތަކުގައި މެނޭޖްކުރޭ',
      docs: 'ޑޮކްސް',
      hideValue: 'ވެލިއު ފޮރުވާ',
      revealValue: 'ވެލިއު ދައްކާ',
      replace: 'ބަދަލުކުރޭ',
      set: 'ސެޓްކުރޭ',
      clear: 'ހުސްކުރޭ'
    },
    gateway: {
      loading: 'ގޭޓްވޭ ސެޓިންގްސް ލޯޑްކުރަނީ...',
      unavailableTitle: 'ގޭޓްވޭ ސެޓިންގްސް ލިބެންނެތް',
      unavailableDesc: 'ޑެސްކްޓޮޕް IPC ބްރިޖުން ގޭޓްވޭ ސެޓިންގްސް ހާމަނުކުރޭ.',
      title: 'ގޭޓްވޭ ކަނެކްޝަން',
      envOverride: 'env އޯވަރރައިޑް',
      intro:
        'OpenAmer ޑެސްކްޓޮޕް އިން ޑިފޯލްޓުން އެއަށް ޚާއްޞަ ލޯކަލް ގޭޓްވޭއެއް ފަށައެވެ. މި އެޕްއިން އެހެން މެޝިނެއްގައި ނުވަތަ އިތުބާރުހުރި ޕްރޮކްސީއެއްގެ ފަހަތުގައި ދަނީން ރަންކުރަމުންދާ OpenAmer ބެކްއެންޑެއް ކޮންޓްރޯލްކުރަން ބޭނުންވާނަމަ ރިމޯޓް ގޭޓްވޭއެއް ބޭނުންކުރޭ. ތިރީގައިވާ ޕްރޮފައިލެއް ނަގައި އެ ޕްރޮފައިލަށް އޭގެ ރިމޯޓް ހޯސްޓެއް ދޭށެވެ.',
      appliesTo: 'ޢަމަލުކުރަނީ',
      allProfiles: 'ހުރިހާ ޕްރޮފައިލްތައް',
      defaultConnection: 'އެއްވެސް އޯވަރރައިޑެއް ނެތް ކޮންމެ ޕްރޮފައިލެއްގެ ޑިފޯލްޓް ކަނެކްޝަން.',
      profileConnection: profile =>
        `ކޮންނެކްޝަން “${profile}” އަކްޓިވް ޕްރޮފާއިލް އެކުގެ ވަގުތަކު އިސްތިޢުމާތް. ދިފާއްލްޓް ގޭޓްވޭ އިސްތިޢާމު އެއްވެ އޮވަރައިދު ހަދާވެ.`,
      envOverrideTitle: 'މި ޑެސްކްޓޮޕް ސެޝަން ކޮންޓްރޯލްކުރަނީ އެންވަޔަރަންމަންޓް ވެރިއެބްލްސްތަކުންނެވެ.',
      envOverrideDesc:
        'ތިރީގައި ސޭވްކޮށްފައިވާ ސެޓިންގް ބޭނުންކުރުމަށް OPENAMER_DESKTOP_REMOTE_URL އަދި OPENAMER_DESKTOP_REMOTE_TOKEN އަންސެޓްކުރޭ.',
      modeTitle: 'ގައިމު މޯޑް',
      localTitle: 'ލޯކަލް ގޭޓްވޭ',
      localDesc:
        'ތަކުރުވައިފި ޝަރީކަށް OpenAmer ބޭކޭންޑް ލޯކަލްހޮސްޓްއަށް. މީގައި ދިފިފައިވައިފި އެކުރަށް އޮފްލެއިންސް މިލުން.',
      inheritTitle: 'ދިފިފައިވައިފި ގޭޓްވޭ މިތަށް',
      inheritDesc: 'މީ ޕްރޮފައިލްގައި އޮވެރްއެއްރިޑީ އަފަތުއިފި އެކުރަށް ދިފިފައިވައިފި ގައިމު މިތަށް.',
      remoteTitle: 'ރިމްޓް ގޭޓްވޭ',
      remoteDesc: 'މީ ޑެސްކްޓަމް ޝޭލް ރިމްޓް OpenAmer ބޭކޭންޑްގައި ގައިމު ތަކުރުވައިފި.',
      remoteAuthHint:
        'ހޮސްޓެޑް ގޭޓްވޭގައި OAuth އެކޮތް އެއްވައިފި އެކުސަރައްވައިފި ނަން އެކުރަށް ޕެސްވަންޓް މިތަށް. ތަންތަން ހޮސްޓެޑް ގޭޓްވޭގައި ސޭޝަން ޓޯކެން މިތަށް ކަންތައިފި.',
      cloudTitle: 'OpenAmer ކްދައްޓު',
      cloudDesc:
        'OpenAmer ކްދައްޓުއަށް ފަންތައް މަންތަށް އެއްވައިފި އެއްވައިފި އެޞިޔަންތަކުރުންގައި މިގަށް އަކަންޓުގައި ތަކުފިއިވައިފި. URL ޕޭސްޓް ނައިކަށް ނައިކަށް.',
      cloudSignInTitle: 'OpenAmer ކްދައްޓު',
      cloudSignIn: 'OpenAmer ކްދައްޓުއަށް ސައިން އިން މަންތަށް',
      cloudSignedIn: 'OpenAmer ކްދައްޓުއަށް ސައިން އިން މަންތެއްވައިފި',
      cloudNeedsSignIn: 'OpenAmer ކްދައްޓުއަށް ސައިން އިން މަންތަށް މިގަށް އަކަންޓުގައި އެޞިޔަންތަކުރުން ތަކުރުވައިފި.',
      cloudSignedInDesc:
        'ޢިން ސައިން އިން މަންތެއްވައިފި. ފަރެއްސަށް އެޞިޔަންތަކުރުން ތަކުފިއިވައިފި. ސޭޝަން ރިފްރޭޝްސް އައްވައިފި އެއްވައިފި އެއްވައިފި.',
      cloudAgentsTitle: 'ޢިންގައި އެޞިޔަންތަކުރުން',
      cloudOrgPickerTitle: 'އެއްވައިފި އްރެގަނިޒޭޝަން ތަކުފިއިވައިފި',
      cloudOrgSelect: 'ތަކުފިއިވައިފި',
      cloudOrgChange: 'އްރެގަންކަށް ވައިޔައިވައި',
      cloudOrgRole: role => `ރޯލް: ${role}`,
      cloudLoadingAgents: 'ޢަންޖެންސްކަށް ލޯޑިންގައި…',
      cloudNoAgents: {
        before: 'މި އެކައުންޓުގައި އެއްވެސް އޭޖެންޓެއް ނުފެނުނު. އެއް ހަދާށެވެ',
        linkText: 'OpenAmer ޕޯޓަލް',
        after: 'ގައި، ދެން ރީފްރެޝް ކުރާށެވެ.'
      },
      cloudRefresh: 'ރީފްރެޝް',
      cloudConnect: 'ގުޅުވާ',
      cloudConnecting: 'ގުޅުވަނީ…',
      cloudDiscoverFailed: 'ތިބާގެ OpenAmer Cloud އޭޖެންޓްތައް ލޯޑް ނުކުރެވުނެވެ',
      cloudConnectFailed: 'އެ އޭޖެންޓަށް ގުޅެވެން ނުމެދުނެވެ',
      cloudSignInFailed: 'OpenAmer Cloud އަށް ސައިން އިން ނުވެވުނެވެ',
      cloudSignedOutTitle: 'OpenAmer Cloud އިން ސައިން އައުޓްވެއްޖެ',
      cloudSignedOutMessage: 'OpenAmer Cloud ސެޝަން ފޮހެލެވިއްޖެ.',
      cloudConnectedTitle: 'ގުޅިއްޖެ',
      cloudConnectedPill: 'ގުޅިއްޖެ',
      cloudConnectedTo: name => `${name} އާ ކHިޝަން ކުރިއެވެ.`,
      cloudAgentProvisioning: 'ތައްޔާރުކުރަނީ…',
      cloudStatusLabel: status => `ސްޓޭޓަސް: ${status}`,
      remoteUrlTitle: 'ރިމޯޓް ޔޫއަރއެލް',
      remoteUrlDesc:
        'ރިމޯޓް ޑޭޝްބޯޑް ބެކްއެންޑްގެ ބޭސް ޔޫއަރއެލް. ޕާތް ޕްރީފިކްސްތައް ސަޕޯޓްކުރެވެއެވެ، މިސާލަކަށް /openamer.',
      probing: 'މި ގޭޓްވޭ އޮތެންޓިކޭޓްކުރާގޮތް ބަލަނީ…',
      probeError:
        'މި ގޭޓްވޭއަށް އަދި ވާސިލެއް ނުވެވުނެވެ. ޔޫއަރއެލް ބަލާށެވެ — އެއް ރެސްޕޮންޑްކުރުމުން އޮތެންޓިކޭޝަން ގޮތް ފެންނާނެއެވެ.',
      signedIn: 'ސައިން އިންވެއްޖެ',
      signIn: 'ސައިން އިން',
      signOut: 'ސައިން އައުޓް',
      signInWith: provider => `${provider} އިން ސައިން އިން ކުރޭ`,
      authTitle: 'އެތެންޓިކޭޝަން',
      authSignedInPassword:
        'މި ގޭޓްވޭއިން ޔޫޒަރނޭމް އަދި ޕާސްވަރޑް ބޭނުންކުރެއެވެ. ތިޔަބައިން ސައިން އިންވެފައިވެއެވެ؛ ސެޝަން އޮޓޮމެޓިކުން ރިފްރެޝްވެއެވެ.',
      authSignedInOauth:
        'މި ގޭޓްވޭއިން OAuth ބޭނުންކުރެއެވެ. ތިޔަބައިން ސައިން އިންވެފައިވެއެވެ؛ ސެޝަން އޮޓޮމެޓިކުން ރިފްރެޝްވެއެވެ.',
      authNeedsPassword:
        'މި ގޭޓްވޭއިން ޔޫޒަރނޭމް އަދި ޕާސްވަރޑް ބޭނުންކުރެއެވެ. މި ޑެސްކްޓޮޕް އެޕް އޮތޯރައިޒްކުރުމަށް ސައިން އިންވާ.',
      authNeedsOauth: provider =>
        `މި ގެޓްވޭ ބޭނުންކުރަނީ OAuth އެވެ. މި ޑެސްކްޓޮޕް އެޕް އޮތޯރައިޒްކުރުމަށް ${provider} އިން ސައިން އިން ކުރޭ.`,
      tokenTitle: 'ސެޝަން ޓޯކަން',
      tokenDesc:
        'REST އަދި WebSocket އެކްސެސްއަށް ބޭނުންކުރާ ޑޭޝްބޯޑް ސެޝަން ޓޯކަން. ސޭވްކޮށްފައިވާ ޓޯކަން އޮތުމަށް ހުސްކޮށްލާ.',
      existingToken: value => `މੌޖޫދު ޓޯކަން ${value}`,
      savedToken: 'ސޭވްކޮށްފައި',
      pasteSessionToken: 'ސެޝަން ޓޯކަން ޕޭސްޓްކުރޭ',
      testRemote: 'ރިމޯޓް ޓެސްޓްކުރޭ',
      saveForRestart: 'ދެން ރީސްޓާޓްވުމަށް ސޭވްކުރޭ',
      saveAndReconnect: 'ސޭވްކުރޭ އަދި އަލުން ކަނެކްޓްވޭ',
      diagnostics: 'ޑައިއަގްނޯސްޓިކްސް',
      diagnosticsDesc: 'ފައިލް މެނޭޖަރގައި desktop.log ދައްކާ — ގޭޓްވޭ ސްޓާޓްނުވާ ހިންގައިރު ބޭނުންތެރިވާނެ.',
      openLogs: 'ލޮގްތައް ހުޅުވާ',
      incompleteTitle: 'ރިމޯޓް ގޭޓްވޭ ނުފުރިހަމަ',
      incompleteSignIn: 'ރިމޯޓަށް ސްވިޗްކުރުމުގެ ކުރިން ރިމޯޓް URL ލާފައި ސައިން އިންވާ.',
      incompleteToken: 'ރިމޯޓަށް ސްވިޗްކުރުމުގެ ކުރިން ރިމޯޓް URL އަދި ސެޝަން ޓޯކަން ލާފައިވާ.',
      incompleteSignInTest: 'ޓެސްޓްކުރުމުގެ ކުރިން ރިމޯޓް URL ލާފައި ސައިން އިންވާ.',
      incompleteTokenTest: 'ޓެސްޓްކުރުމުގެ ކުރިން ރިމޯޓް URL އަދި ސެޝަން ޓޯކަން ލާފައިވާ.',
      enterUrlFirst: 'ފުރަތަމަ ރިމޯޓް URL އެއް ލިޔުއްވާ.',
      restartingTitle: 'ގޭޓްވޭ ގުޅުން އަލުން ފެށެނީ',
      savedTitle: 'ގޭޓްވޭ ސެޓިންގްސް ރައްކާކޮށްފި',
      restartingMessage:
        'OpenAmer Desktop ސޭވްކޮށްފައިވާ ސެޓިންގްސް ބޭނުންކޮށްގެން އަލުން ގުޅޭނެ — ޝެލް ހުޅުވައިގެން އޮންނާނެ.',
      savedMessage: 'ދެން ފެށޭ ފަހަރަށް ރައްކާކޮށްފި.',
      connectedTo: (baseUrl, version) => `${baseUrl} އާ ކHިޝަން ކުރިއެވެ${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'ރިމޯޓް ގޭޓްވޭ ގުޅޭނެ',
      signedOutTitle: 'ސައިން އައުޓްވެއްޖެ',
      signedOutMessage: 'ރިމޯޓް ގޭޓްވޭ ސެޝަން ސާފުކޮށްފި.',
      failedLoad: 'ގޭޓްވޭ ސެޓިންގްސް ލޯޑްކުރެވެއްނުވި',
      signInFailed: 'ސައިން އިން ނާކާމިޔާބުވި',
      signOutFailed: 'ސައިން އައުޓް ނާކާމިޔާބުވި',
      testFailed: 'ރިމޯޓް ގޭޓްވޭ ޓެސްޓް ނާކާމިޔާބުވި',
      applyFailed: 'ގޭޓްވޭ ސެޓިންގްސް އަމަލުކުރެވެއްނުވި',
      saveFailed: 'ގޭޓްވޭ ސެޓިންގްސް ރައްކާކުރެވެއްނުވި',
      sshTitle: 'SSH އިން ގުޅޭ',
      sshDesc:
        'OpenAmer ރިމޯޓްގައި SSH މެދުގެން ފެށި، އަދި މި އެޕްއަށް ޓަނަލްކޮށްފައިވޭ — ތިބާ އަމިއްލައަށް ފެށުމެއް ނުވަތަ ހާމަކުރުމެއް ނުޖެހޭ. ހޯސްއަށް މަސައްކަތްކުރާ ކީގެ އަސާސްގައިވާ SSH އެކްސެސް ބޭނުންވޭ.',
      sshTrustHint: 'ފުރަތަމަ ދައްކާ ހޯސް ކީ އިތުބާރުކޮށް ޕިންކޮށްފައިވޭ؛ ފަހުން ބަދަލުވާނަމަ ނާކާމިޔާބުވެ ބަންދުވާނެ.',
      sshHostTitle: 'ހޯސް',
      sshHostDesc: 'user@host، ނުވަތަ ~/.ssh/config އިން ހޯސް އަލިއަސްއެއް.',
      sshHostPick: 'ހޯސްއެއް ނަގާ…',
      sshHostPickTitle: 'ހޯސްޓް',
      sshHostPickDesc: '~/.ssh/config އިން ހޯސްޓް އަލިއަސް، ނުވަތަ އަމިއްލައަށް ލިޔުމަށް ކަސްޓަމް.',
      sshHostCustom: 'ކަސްޓަމް (އަމިއްލައަށް ލިޔުއްވާ)…',
      sshUserTitle: 'ޔޫޒަރ',
      sshUserDesc: 'ހުސް = ~/.ssh/config ނުވަތަ ތިޔަބޭފުޅާގެ މިހާރުގެ ޔޫޒަރ.',
      sshUserPlaceholder: '~/.ssh/config އިން',
      sshPortTitle: 'ޕޯޓް',
      sshPortDesc: 'ހުސް = 22 ނުވަތަ ~/.ssh/config ގެ ޕޯޓް.',
      sshKeyTitle: 'އައިޑެންޓިޓީ ފައިލް',
      sshKeyDesc: 'ޕްރައިވެޓް ކީ ޕާތް. ހުސް = ssh-agent ނުވަތަ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer ޕާތް (އިޚްތިޔާރީ)',
      sshOpenAmerPathDesc: 'ރިމޯޓް openamer ބައިނަރީއަށް ފުރިހަމަ ޕާތް. ހުސް = އޮޓޯ-ޑިޓެކްޓް.',
      sshOpenAmerPathPlaceholder: 'އޮޓޯ-ޑިޓެކްޓް',
      sshTestConnection: 'SSH ޓެސްޓް',
      sshConnect: 'ގުޅައިލާ',
      sshButtonsHint: 'ސޭވްކުރުމުން އަންނަ ފަހަރު ފެށުމުގައި ޢަމަލުކުރާނެ. ގުޅައިލުމުން މިހާރު އަލުން ގުޅާނެ.',
      sshReachable: (host, platform) => `ލިބެއެވެ: ${host} (${platform}) — OpenAmer ފެނގެން`,
      sshIncompleteHost: 'ގުޅައިލުމުގެ ކުރިން SSH ހޯސްޓެއް ލިޔުއްވާ.',
      sshErrUnreachable: 'SSH އިން އެ ހޯސްޓަށް ވާސިލްވެވެއްނުނު. ހޯސްޓް، ޕޯޓް އަދި ތިޔަބޭފުޅާގެ ނެޓްވޯކް ބައްލަވާ.',
      sshErrAuth:
        'SSH އައުތެންޓިކޭޝަން ނާކާމިޔާބުވެއްޖެ. ތިޔަބޭފުޅާގެ ކީ ssh-agent އަށް ލޯޑްކުރައްވާ (ssh-add) ނުވަތަ ~/.ssh/config ގައި IdentityFile ސެޓްކުރައްވާ — OpenAmer އިން ssh ނޮން-އިންޓަރެކްޓިވްކޮށް ދުއްވާ.',
      sshErrHostKey:
        'ފަހުން ގުޅުނުފަހުން ހޯސްޓް ކީ ބަދަލުވެއްޖެ. މިއީ އުންމީދުކުރާ ގޮތްތޯ ކަށަވަރުކުރައްވާ، ދެން ssh-keygen -R <host> ދުއްވައި އަލުން ގުޅައިލައްވާ.',
      sshErrNotInstalled:
        'OpenAmer ރިމޯޓް ހޯސްޓްގައި އިންސްޓޯލް ނުވެއެވެ. އެތަނަށް އިންސްޓޯލްކުރޭ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ނުވަތަ OpenAmer ޕާތް ސެޓްކުރޭ.',
      sshErrPlatform:
        'ސަޕޯޓް ނުކުރާ ރިމޯޓް ޕްލެޓްފޯމެކެވެ. OpenAmer Desktop SSH މޯޑްއިން Linux, macOS, އަދި Windows ރިމޯޓް ހޯސްޓްތައް ސަޕޯޓްކުރެއެވެ.',
      sshErrTimeout:
        'SSH ކަނެކްޝަން ޓައިމްއައުޓްވެއްޖެއެވެ. ހޯސްޓަށް ނުފޯރުން ނުވަތަ ސްލީޕްގައި އޮންނަން އެކަށީގެންވެއެވެ.',
      sshErrUpdateRequired: 'Desktop SSH އިން ކަނެކްޓްކުރުމުގެ ކުރިން ރިމޯޓް ހޯސްޓްގައި OpenAmer އަޕްޑޭޓްކުރޭ.',
      sshErrUnknown: 'SSH ކަނެކްޝަން ނާކާމިޔާބުވެއްޖެއެވެ.'
    },
    keys: {
      loading: 'API ކީތަކާއި ކްރެޑެންޝަލްތައް ލޯޑްކުރަނީ...',
      failedLoad: 'API ކީތައް ލޯޑްކުރުން ނާކާމިޔާބުވެއްޖެ',
      empty: 'މި ކެޓަގަރީގައި އަދި ކޮންފިގަރޭޝަނެއް ނެތެވެ.'
    },
    mcp: {
      loading: 'MCP ސާވަރތައް ލޯޑްކުރަނީ...',
      failedLoad: 'MCP ކޮންފިގް ލޯޑްކުރުން ނާކާމިޔާބުވެއްޖެ',
      nameRequiredTitle: 'ނަން ބޭނުންވެއެވެ',
      nameRequiredMessage: 'މި MCP ސާވަރަށް ކޮންފިގް ކީއެއް ދޭ.',
      objectRequired: 'ސާވަރ ކޮންފިގް އަކީ JSON އޮބްޖެކްޓެއް ކަމުގައި އޮންނަންވާނެ.',
      invalidJson: 'ރަނގަޅުނޫން MCP JSON',
      saveFailed: 'ސޭވްކުރުން ނާކާމިޔާބުވެއްޖެ',
      removeFailed: 'ނައްތާލުން ނާކާމިޔާބުވެއްޖެ',
      gatewayUnavailableTitle: 'ގޭޓްވޭ ނުލިބެއެވެ',
      gatewayUnavailableMessage: 'MCP އަލުން ލޯޑްކުރުމުގެ ކުރިން ގޭޓްވޭއަށް އަލުން ކަނެކްޓްވޭ.',
      reloadedTitle: 'MCP ޓޫލްތައް އަލުން ލޯޑްކުރެވިއްޖެ',
      reloadedMessage: 'އައު ޓޫލް ސްކީމާތައް އައު ދައުރުތަކަށް އެޕްލައިވެއެވެ',
      reloadFailed: 'MCP އަލުން ލޯޑްކުރުން ނާކާމިޔާބްވެއްޖެ',
      savedTitle: 'MCP ސަރވަރ ސޭވްކުރެވިއްޖެ',
      savedMessage: name => `MCP އަލުން ލޯޑް ކުރުމަށްފަހު ${name} އަމަލު ކުރޭ.`,
      newServer: 'އައު ސަރވަރ',
      reload: 'MCP އަލުން ލޯޑްކުރޭ',
      reloading: 'އަލުން ލޯޑްކުރަނީ...',
      emptyTitle: 'MCP ސަރވަރެއް ނެތް',
      emptyDesc: 'MCP ޓޫލްތައް ދައްކަން stdio ނުވަތަ HTTP ސަރވަރެއް އިތުރުކުރޭ.',
      disabled: 'ނުހިނގާ',
      editServer: 'ސަރވަރ އެޑިޓްކުރޭ',
      name: 'ނަން',
      serverJson: 'ސަރވަރ JSON',
      remove: 'ނައްތާލަން',
      saveServer: 'ސަރވަރ ސޭވްކުރޭ',
      test: 'ގުޅުން ޓެސްޓްކުރޭ',
      testing: 'ޓެސްޓްކުރަނީ...',
      testOk: count => `ގުޅިފައި — ${count} ޓޫލް${count === 1 ? '' : 's'} މުލިބު`,
      testFailed: 'ގުޅުން ނާކާމިޔާބްވެއްޖެ',
      enableServer: name => `${name} އެނޭބަލް ކުރޭ`,
      disableServer: name => `${name} ޑިސޭބަލް ކުރޭ`,
      serverEnabled: name => `${name} ހަމަޖެހިފައި — އައު ސެޝަންތަކަށް އަމަލު ކުރޭ.`,
      serverDisabled: name => `${name} ނިވާލިފައި — އައު ސެޝަންތަކަށް އަމަލު ކުރޭ.`,
      toggleFailed: name => `${name} ޓޮގަލް ކުރަން އުނިވިއެވެ`,
      tabServers: 'ސަރވަރތައް',
      tabCatalog: 'ކެޓަލޮގް',
      catalogLoading: 'MCP ކެޓަލޮގް ލޯޑްކުރަނީ...',
      catalogLoadFailed: 'MCP ކެޓަލޮގް ލޯޑްކުރުން ނާކާމިޔާބްވެއްޖެ',
      catalogEmpty: 'ކެޓަލޮގް އެންޓްރީތައް ނެތެވެ.',
      catalogInstalled: 'އިންސްޓޯލްކޮށްފައި',
      catalogEnabled: 'އެނެބްލްކޮށްފައި',
      catalogNeedsInstall: 'ބިލްޑް ކުރަންޖެހޭ',
      catalogInstall: 'އިންސްޓޯލްކުރޭ',
      catalogInstalling: 'އިންސްޓޯލްކުރަމުން...',
      catalogInstallStarted: name => `${name} އިންސްޓޮލް ކުރުން... ފާރުގެ ނަވް ސެޝަންގެ އަޕްޕްލައި ދިދު.`,
      catalogInstallFailed: name => `${name} އިންސްޓޮލް ކުރުން ނައްސިބް`,
      catalogEnvPrompt: name => `${name} އަށް ކްރެޑެންޝަލްސް ބޭނުން`,
      catalogEnvRequired: 'އިންސްޓޯލް ކުރުމުގެ ކުރިން ބޭނުންވާ ވެލިއުތައް ފުރިހަމަކުރޭ.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ހަމަޖެހިފައި`,
      statusConnecting: 'ކަނެކްޓްވަމުން...',
      statusNeedsAuth: 'އޮތެންޓިކޭޝަން ބޭނުންވޭ',
      statusError: 'ގޯހެއް',
      statusOff: 'އޮފް',
      allServers: 'ހުރިހާ ސާވަރުތައް',
      authenticatedTitle: 'އޮތެންޓިކޭޓްކޮށްފައި',
      authenticatedMessage: (server, count) => `${server}: ${count} ޓޫލް`,
      waitingForBrowser: 'ބްރައުޒަރަށް އިންތިޒާރުކުރަމުން...',
      authenticate: 'އޮތެންޓިކޭޓްކުރޭ',
      unsavedConnect: 'ސޭވްނުކޮށް — ގުޅުވަން mcp.json ސޭވްކުރޭ.',
      enableTool: tool => `${tool} އެނޭބަލް ކުރޭ`,
      disableTool: tool => `${tool} ޑިސޭބަލް ކުރޭ`,
      noOutput: 'އަދި އައުޓްޕުޓެއް ނެތް.'
    },
    model: {
      loading: 'މޮޑެލް ކޮންފިގްރޭޝަން ލޯޑްކުރަމުން...',
      appliesDesc:
        'އައު ސެޝަންތަކަށް އެޕްލައިވެއެވެ. އެކްޓިވް ޗެޓް ހޮޓް-ސްވަޕް ކުރަން ކޮމްޕޯޒަރުގެ މޮޑެލް ޕިކަރ ބޭނުންކުރޭ.',
      provider: 'ޕްރޮވައިޑަރ',
      model: 'މޮޑެލް',
      applying: 'އަމަލުކުރަނީ...',
      defaultsLabel: 'ޑިފޯލްޓްތައް',
      reasoning: 'ރީޒަނިންގ',
      reasoningOff: 'ބަންޑް',
      defaultsFailed: 'މޮޑެލް ޑިފޯލްޓްތައް ސޭވްކުރުން ފެއިލްވެއްޖެ',
      auxiliaryTitle: 'އެހީތެރި މޮޑެލްތައް',
      resetAllToMain: 'ހުރިހާ އެއްޗެއް މައި މޮޑެލްއަށް ރީސެޓްކުރޭ',
      auxiliaryDesc:
        'އެހީތެރި މަސައްކަތްތައް ޑިފޯލްޓްކޮށް މައި މޮޑެލްއަށް ދުއްވާނެ. އޯވަރރައިޑްކުރުމަށް ކޮންމެ މަސައްކަތަކަށް ޚާއްސަ މޮޑެލެއް އައްޔަންކުރޭ.',
      setToMain: 'މައި މޮޑެލްއަށް ސެޓްކުރޭ',
      change: 'ބަދަލުކުރޭ',
      autoUseMain: 'އޮޓޯ · މައި މޮޑެލް ބޭނުންކުރޭ',
      providerDefault: '(ޕްރޮވައިޑަރ ޑިފޯލްޓް)',
      fallbackAdd: 'ފޯލްބެކް އިތުރުކުރޭ',
      fallbackEmpty: 'ފޯލްބެކް މޮޑެލްތައް ނެތް — ފެއިލްނުވާ ހަމައަށް ޑިފޯލްޓް މޮޑެލް ބޭނުންކުރެވޭނެ.',
      notInCatalog: 'މި ޕްރޮވައިޑަރގެ މޮޑެލް ލިސްޓްގައި ނެތް — ކޯލްތައް ބެކަޕަކަށް ފޯލްބެކްވެދާނެ.',
      tasks: {
        vision: {
          label: 'ވިޒަން',
          hint: 'ތަސްވީރު ތަޙުލީލް'
        },
        web_extract: {
          label: 'ވެބުން ނެގުން',
          hint: 'ޞަފްޙާ ޚުލާޞާކުރުން'
        },
        compression: {
          label: 'ކޮންޑެންޝަން',
          hint: 'ކޮންޓޭކްޓް ކޮންޕެކްޓިން'
        },
        skills_hub: {
          label: 'ސްކިލްސް ހަބް',
          hint: 'ސްކިލްސް ތެއްވަން'
        },
        approval: {
          label: 'އެއްވަން',
          hint: 'ސްމާޓް އޮޓޯ-އެއްވަން'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ޓޫލް ރޯޓިންގައި'
        },
        title_generation: {
          label: 'ޓރައިޓް ޖެން',
          hint: 'ސޭޝަން ޓރައިޓްސް'
        },
        curator: {
          label: 'ކުރަޓަރް',
          hint: 'ސްކިލްސް އުސަލުގެއްވަން ރިވީވް'
        }
      },
      moaDesc:
        'ނާމެއް ޕްރިސެޓްސް ކޮންފިގަރްވަރުން އެކު މިކްސްޓަރް އޮފް އެޖެންޓްސް ޕްރޮވައިޑަރް ތަކުރުގެ މޮޑެލްސްގެ ދެއްވީ އެދެގެއްވެ. އެގްގަރެޓަރް އެކްޓިންގް މޮޑެލް އެކު — އިއް ޓޫލް ލޫޕްގެ ވަހަން އަދި ނަން އަހަރުގެއްވެ ރަން ކޮސްޓް އެގްގަރެޓަރްގެ ޕްރޮވައިޑަރްތަކު ބިލްކުލްކުރަން.',
      staleAux: (count, names, provider) =>
        `${count} އެހިލީ ޓާސްކް${count === 1 ? '' : 's'} (${names}) އަދިވެސް ހިނގަނީ ${provider} ގައި، ތިޔަބޭނުންކުރާ މައި މޮޑެލްގައި ނޫނެވެ.`,
      otherProviders: 'އަންނަ ޕްރޮވައިޑަރުން',
      setDefault: 'ޑިފޯލްޓް ސެޓްކުރޭ',
      addPreset: 'ޕްރިސެޓް އިތުރުކުރޭ',
      addReference: 'ރެފަރެންސް މޮޑެލް އިތުރުކުރޭ',
      aggregator: 'އެގްރިਗੇޓަރ'
    },
    providers: {
      connectAccount: 'އަކަންޓް ކަންނޭތައި',
      haveApiKey: 'އެޕްއާއި ކެއި އެއްވަން ކަންނޭތައި?',
      intro:
        'ސައްޕޭސްކްރިޕްޝަން ކަންނަން ސައިން-އިން — އެޕްއާއި ކެއި ކޮޕީ ކުރި ނައްވަން. OpenAmer ބްރޯޞަރް ސައިން-އިން އަންނަން ދިވެހިންގައި އެޕްކަންނަން ކަންނަން.',
      connected: 'ކަންނޭތައި',
      collapse: 'ކޮޅުންވަން',
      connectAnother: 'މިއައްކަން ޕްރޮވިޑްރް ކަންނޭތައި',
      otherProviders: 'މިއައްކަން ޕްރޮވިޑްރްސް',
      disconnect: 'ޑިސްކޮނޭކްޓް',
      disconnectInTerminal: 'ޑިސްކަނެކްޓް (ޓަރމިނަލުގައި ރިމޫވަލް ކޮމާންޑް ދުއްވާ)',
      removeConfirm: provider => `${provider} ނަގާލަންތޯ?`,
      removeExternalGeneric: provider => `${provider} ބެލަހިމިވަނީ އޭގެ އަމިއްލަ CLI އިން — އެތަނުން ނަގާލާށެވެ.`,
      removeKeyManaged: provider =>
        `${provider} ކޮންފިގްކޮށްފައިވަނީ API key އަކުންނެވެ. API Keys އިން އެއިރު ނަގާލާށެވެ.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ދިސްކޮންނެކްތާ? މި ޓެރްމިނަލްގައި “${command}” ރަން ކުރުން ކްރެޑެންޝަލް ކްލިއަރް ކުރާނީ.`,
      removeTerminalRunning: provider => `ޓާމިނަލްގައި ${provider} ޑިސްކHނެކްޓް ރަން ކުރަމުން...`,
      removedTitle: 'އެކައުންޓް ނަގާލެވިއްޖެ',
      removedMessage: provider => `${provider} ނަގާލިއެވެ.`,
      failedRemove: provider => `${provider} ނަގާލުމުގައި މައްސަލައެއްޖެމެވެ`,
      noProviderKeys: 'ޕްރޮވައިޑަރުގެ API ކީތައް ލިބެން ނެތް.',
      searchKeys: 'ޕްރޮވައިޑަރުން ހޯދާ…',
      noKeysMatch: 'ތިޔަ ހޯދުމާ އެއްގޮތްވާ ޕްރޮވައިޑަރެއް ނެތް.',
      localEndpoint: {
        title: 'ލޯކަލް / ކަސްޓަމް އެންޑްޕޮއިންޓް',
        description:
          'OpenAmer އިން OpenAI އާ އެއްގޮތްވާ ކޮންމެ އެންޑްޕޮއިންޓަކަށް ދިމާކުރޭ (Zyphra, vLLM, llama.cpp, Ollama, ފަދަ ތަކެތި).'
      },
      loading: 'ޕްރޮވައިޑަރުން ލޯޑްކުރަނީ...'
    },
    sessions: {
      loading: 'އާކައިވްކުރެވިފައިވާ ސެޝަންތައް ލޯޑްކުރަނީ…',
      archivedTitle: 'އާކައިވްކުރެވިފައިވާ ސެޝަންތައް',
      archivedIntro:
        'އާކައިވްކުރެވިފައިވާ ޗެޓްތައް ސައިޑްބާރުގައި ނުފެންނާނެއެވެ؛ ނަމަވެސް އެތަކުގެ ހުރިހާ މެސެޖެއް ބަހައްޓައެވެ. އާކައިވްކުރުމަށް ސައިޑްބާރުގައިވާ ޗެޓަކަށް Ctrl/⌘-click ކުރޭ.',
      emptyArchivedTitle: 'އެއްވެސް އެއްޗެއް އާކައިވްކުރެވިފައި ނެތް',
      emptyArchivedDesc: 'މިތަނުގައި ފޮރުވުމަށް ޗެޓެއް އާކައިވްކުރޭ.',
      unarchive: 'އާކައިވްއިން ނަގާ',
      deletePermanently: 'ދާއިމީކޮށް ފޮހެލާ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'އަލުން ގެނެވިއްޖެ',
      deleteConfirm: title => `ދާއިމީކޮށް "${title}" ފޮހެލަންތޯ? މިކަން އަނބުރާ ނުލެވޭނެ.`,
      autoArchiveTitle: 'ދުވަސްވެފައިވާ ޗެޓްތައް އޮޓޯ-އާކައިވްކުރޭ',
      autoArchiveDesc:
        'ދުވަސްތަކެއްވަންދެން ނުބައްދަލުވާ ޗެޓްތައް އޮޓޯމެޓިކުން އާކައިވްކުރޭ. ޕިންކުރެވިފައިވާ ޗެޓްތައް އެއްވެސް ދުވަހަކު އާކައިވް ނުކުރެވޭނެ، އަދި އެއްވެސް އެއްޗެއް ފޮހެނުން ނުވާނެ — އާކައިވްކުރެވިފައިވާ ޗެޓްތައް އެކަނި މިތަނަށް ބަދަލުވާނެ.',
      autoArchiveDaysLabel: 'އާކައިވްކުރާނީ',
      autoArchiveDaysUnit: 'އެކްޓިވް ނުވާ ދުވަސްތައް',
      autoArchiveFailed: 'އޮޓޯ-އާކައިވް އަޕްޑޭޓް ނުކުރެވުނު',
      defaultDirTitle: 'ޑީފޯލްޓް ޕްރޮޖެކްޓް ޑިރެކްޓަރީ',
      defaultDirDesc:
        'އައު ސެޝަންތައް މި ފޯލްޑަރުގައި ފެށޭނެ، އެހެން ޑިރެކްޓަރީއެއް ނެގުމުން މެނުވީ. ޔުޒަރގެ ހޯމް ޑިރެކްޓަރީ ބޭނުންކުރަން ސެޓްނުކޮށް ދޫކޮށްލާ.',
      defaultDirUpdated: 'ޑީފޯލްޓް ޕްރޮޖެކްޓް ޑިރެކްޓަރީ އަޕްޑޭޓްވެއްޖެ — އަސަރުކުރުމަށް އައު ޗެޓެއް ފަށާ (Ctrl/⌘+N)',
      defaultsTo: label => `ޑިފޯލްޓް އޮތީ ${label} ގައިއެވެ.`,
      change: 'ބަދަލުކުރޭ',
      choose: 'ޚިޔާރުކުރޭ',
      clear: 'ސާފުކުރޭ',
      notSet: 'ސެޓްނުވެއްޖެ',
      failedLoad: 'އާކައިވްކުރެވިފައިވާ ސެޝަންތައް ލޯޑް ނުކުރެވުނު',
      unarchiveFailed: 'އަންއާކައިވް ފެއިލްވެއްޖެ',
      deleteFailed: 'ޑިލީޓް ފެއިލްވެއްޖެ',
      updateDirFailed: 'ޑީފޯލްޓް ޑިރެކްޓަރީ އަޕްޑޭޓް ނުކުރެވުނު',
      clearDirFailed: 'ޑީފޯލްޓް ޑިރެކްޓަރީ ސާފު ނުކުރެވުނު'
    },
    toolsets: {
      loadingConfig: 'ކޮންފިގްރޭޝަން ލޯޑްކުރަނީ',
      savedTitle: 'ކްރެޑެންޝަލް ސޭވްވެއްޖެ',
      savedMessage: key => `${key} އަޕްޑޭޓް ކުރިއެވެ.`,
      removedTitle: 'ކްރެޑެންޝަލް ނަގާލެވިއްޖެ',
      removedMessage: key => `${key} ނަގާލިއެވެ.`,
      failedSave: key => `${key} ސޭވްކުރުމުގައި މައްސަލައެއްޖެ`,
      failedRemove: key => `${key} ނަގާލުމުގައި މައްސަލައެއްޖެ`,
      failedReveal: key => `${key} ހާމަކުރުމުގައި މައްސަލައެއްޖެ`,
      removeConfirm: key => `.env އިން ${key} ނަގާލަންތޯ?`,
      set: 'ސެޓްކުރޭ',
      notSet: 'ސެޓްނުވެއްޖެ',
      selectedTitle: 'ޕްރޮވައިޑަރ ޚިޔާރުކުރެވިއްޖެ',
      selectedMessage: provider => `${provider} މިހާރު އެކްޓިވްވެއެވެ.`,
      failedSelect: provider => `${provider} ސިލެކްޓްކުރުމުގައި މައްސަލައެއްޖެ`,
      failedLoad: 'ޓޫލް ކޮންފިގްރޭޝަން ލޯޑްކުރުން ފެއިލްވެއްޖެ',
      noProviderOptions:
        'މި ޓޫލްސެޓަށް ޕްރޮވައިޑަރ އޮޕްޝަންތައް ނެތް — އެނޭބަލް ކުރުމުން މިހާރުގެ ސެޓަޕްއާ އެކު މަސައްކަތް ކުރާނެ.',
      noProviders: 'މި ޓޫލްސެޓަށް މިވަގުތު ޕްރޮވައިޑަރުން ނެތް.',
      ready: 'ތައްޔާރު',
      needsSignIn: 'ސައިން އިން ބޭނުން',
      needsSetup: 'ސެޓަޕް ބޭނުން',
      openamerIncluded:
        'OpenAmer ސަބްސްކްރިޕްޝަންއާ އެކު ހިމެނޭ — އެކްޓިވޭޓް ކުރުމަށް OpenAmer Portal އަށް ސައިން އިން ކުރޭ.',
      openamerAuthNeededTitle: 'OpenAmer Portal އަށް ސައިން އިން ކުރޭ',
      openamerAuthNeededMessage: provider =>
        `${provider} ސޭވްކުރިއެވެ، ނަމަވެސް OpenAmer Portal އަށް ސައިން-އިން ކުރަންޖެހޭނެއެވެ.`,
      openamerAuthSignIn: 'ސައިން އިން',
      openamerAuthDoneTitle: 'OpenAmer Portal ގުޅިއްޖެ',
      openamerAuthDoneMessage: 'ތިބާގެ ސަބްސްކްރިޕްޝަން ބެކްއެންޑްތައް މިހާރު ހަރަކާތްތެރިވެއްޖެ.',
      openamerAuthFailed: 'OpenAmer Portal ސައިން އިން ފުރިހަމަ ނުވި',
      noApiKeyRequired: 'API ކީ ބޭނުން ނުވޭ.',
      postSetupHint: step =>
        `މި ބެކްއެންޑަށް އެއްފަހަރު އިންސްޓޯލް ކުރަން ބޭނުންވޭ (${step}). މި މެޝިނުގައި ދުއްވާނެ — ވަގުތު ކޮންމެވެސް ވަގުތުކޮޅެއް ނަގައިފާނެ.`,
      postSetupInstalledHint: 'އިންސްޓޯލް ވެއްޖެ. ކަމެއް ހަލާކުވެފައި ވާނަމަ އަލުން ސެޓަޕް ކުރޭ.',
      postSetupRun: 'ސެޓަޕް ކުރޭ',
      postSetupRerun: 'އަލުން ސެޓަޕް ކުރޭ',
      postSetupInstalled: 'އިންސްޓޯލް ވެއްޖެ',
      postSetupRunning: 'އިންސްޓޯލް ކުރަނީ…',
      postSetupStarting: 'ފަށަނީ…',
      postSetupCompleteTitle: 'ސެޓަޕް ފުރިހަމަވެއްޖެ',
      postSetupCompleteMessage: step => `${step} އިންސްޓޯލްކުރިއެވެ.`,
      postSetupErrorTitle: 'ސެޓަޕް ނިމުނީ ގެއްލުންތަކާ އެކު',
      postSetupErrorMessage: step => `${step} ލޮގް ބަލާށެވެ.`,
      postSetupFailed: step => `${step} ސެޓަޕް ރަންކުރުމުގައި މައްސަލައެއްޖެ`,
      webSearchActive: backend => `ހޯދާ: ${backend}`,
      webExtractActive: backend => `އެކްސްޓްރެކްޓް: ${backend}`,
      webCapabilityUnset: 'ނުސެޓްވެފައި',
      webUseForSearch: 'ސަރޗަށް ބޭނުންކުރޭ',
      webUseForExtract: 'އެކްސްޓްރެކްޓަށް ބޭނުންކުރޭ',
      webUsedForSearch: 'ސަރޗް ބެކްއެންޑް',
      webUsedForExtract: 'އެކްސްޓްރެކްޓް ބެކްއެންޑް',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} މިހާރު ވެބް ${capability} ބެލެހެއްޓޭ.`,
      failedSelectCapability: provider => `${provider} ސެޓްކުރުމުގައި މައްސަލައެއްޖެ`,
      loadingModels: 'މޮޑެލް ކެޓަލޮގް ލޯޑްކުރަނީ...',
      modelSectionTitle: 'މޮޑެލް',
      modelCount: count => `${count} މޮޑެލް${count === 1 ? '' : 's'}`,
      modelInUse: 'ބޭނުންކުރަނީ',
      modelDefault: 'ޑީފޯލްޓް',
      modelInactiveHint: 'އޭގެ މޮޑެލް ބަދަލުކުރުމަށް މި ބެކްއެންޑް ފުރަތަމަ ނަގާ.',
      modelSelectedTitle: 'މޮޑެލް ނަގާފައި',
      modelSelectedMessage: model => `${model} އައު ސެޝަންތަކަށް ތަތްބަރުވޭ.`,
      failedSelectModel: model => `${model} ސިލެކްޓްކުރުމުގައި މައްސަލައެއްޖެ`,
      terminalBackend: {
        sectionTitle: 'އެގްޒެކިއުޝަން ބެކްއެންޑް',
        loading: 'އެގްޒެކިއުޝަން ބެކްއެންޑްތައް ޗެކްކުރަނީ…',
        failedLoad: 'ޓަރމިނަލް ބެކްއެންޑްތައް ލޯޑްކުރުން ނާކާމިޔާބުވި',
        ready: 'ތައްޔާރު',
        needsSetup: 'ސެޓަޕް ބޭނުންވޭ',
        unavailable: 'ނުލިބެނީ',
        inUse: 'ބޭނުންކުރަނީ',
        selectedTitle: 'ބެކްއެންޑް ނަގާފައި',
        selectedMessage: backend =>
          `ޓެމިނަލް ކޮމްނެން މިޔަން ${backend} ފައިން ބަންދުވޭ. އަދިން ސެސްޝަންތަން ބަންދުވޭ.`,
        failedSelect: backend => `${backend} ނަގައިނުވުން ފެއިލްވި`,
        needsSetupHint: 'މި ބެކްއެންޑް މިހާރު ނަގައިދާނެ — ސެޓަޕް ފުރިހަމަވަންދެން ކޮމާންޑްތައް ފެއިލްވާނެ.'
      }
    },
    customEndpoints: {
      title: 'ކަސްޓަމް އެންޑްޕޮއްޓު',
      delete: 'އެންޑްޕޮއްޓު ނަންދު',
      emptyTitle: 'ކަސްޓަމް އެންޑްޕޮއްޓު ނެއް',
      emptyDesc: 'ތާއް އެންޑްޕޮއްޓަކަށް OpenAI-ކޮމްޕޭޓަބާން އިންދު.',
      providerId: 'ޕްރޮވައާއް ID',
      endpointUrl: 'އެންޑްޕޮއްޓު URL',
      defaultModel: 'ޑިފަލްޓު މޯޑަލް',
      apiKey: 'API ކީރު',
      useForNewChats: 'ނައި ޗަޓްތަށް ބުންދު',
      discover: 'މޮޑެލްތައް ހޯދާލާ',
      newEndpoint: 'ނަވް އެންޑްޕޯއިންޓް'
    },
    computerUse: {
      checking: 'ކޮމްޕިއްޔޫޓަރް އިސްތިމާލް ސްޓޭޓަސް ޖާންވަރުން…',
      installHint: 'މި މެޝިނަށް ބޭނުންވާ cua-driver ބެކްއެންޑް ތިރީގައި އިންސްޓޯލް ކުރޭ.',
      screenRecording: 'ސްކްރީން ރެކޯޑިންގ',
      driverHealth: 'ޑްރައިވަރުގެ ހާލަތު',
      ready: 'Computer Use ތައްޔާރުވެއްޖެ. އެޕެއް ފޮޓޯއެއް ނަގާ އެކަހި ކްލިކް ކުރަން އެޖެންޓަށް އެދިލާ.'
    },
    uninstall: {
      dangerZone: 'ހﯿސާރު ސަރި',
      confirm: 'އަނބް-އިންސްޓޯލް ކުރުން ކަށަވަރުކުރޭ',
      action: 'OpenAmer އަންބް-އިންސްޓޯލް ކުރޭ',
      guiTitle: 'Chat GUI އެކަންކަމަށް އަންބް-އިންސްޓޯލް ކުރޭ',
      guiDesc:
        'މި ޑެސްކްޓޮޕް އެޕްް ރިމޫވް ކުރޭ. OpenAmer އެޖެންޓް، ކޮންފިގް، އަދި ޗެޓްތައް ހުރިގޮތުން and ހިފަހައްކާނެއެވެ.',
      guiConsequence: 'ޑެސްކްޓޮޕް Chat GUI (މި އެޕް އަދި އޭގެ ޑޭޓާ)',
      liteTitle: 'GUI + އެޖެންޓް އަންބް-އިންސްޓޯލް ކުރޭ، ޑޭޓާ ބަހައްޓާ',
      liteDesc:
        'އެޕްް އަދި OpenAmer އެޖެންޓް ރިމޫވް ކުރޭ، ނަމަވެސް ފިއުޗަރ ރީ-އިންސްޓޯލްއަކަށްޓަކައި ކޮންފިގް، ޗެޓްތައް، އަދި ސީކްރެޓްތައް ހިފަހައްކާނެއެވެ.',
      liteConsequence: 'Chat GUI އަދި OpenAmer އެޖެންޓް (ކޮންފިގް، ޗެޓްތައް އަދި ސިކްރެޓްތައް ބަހައްޓާ)',
      fullTitle: 'ހުރިހިူމọi އެއްޗެއް އަންބް-އިންސްޓޯލް ކުރޭ',
      fullDesc:
        'އެޕްް، އެޖެންޓް، އަދި ހުރިހާ ޔޫޒަރ ޑޭޓާއެއް (ކޮންފިގް، ޗެޓްތައް، ޝެޑިއުލްކޮށްފައިވާ ޖޮބްތައް، ސީކްރެޓްތައް، ލޮގްތައް) ރިމޫވް ކުރޭ.',
      fullConsequence:
        'ހުރިހިူމọi އެއްޗެއް - Chat GUI، OpenAmer އެޖެންޓް، އަދި ހުރިހާ ކޮންފިގް، ޗެޓްތައް، ސިކްރެޓްތައް އަދި ލޮގްތައް'
    },
    billingUi: {
      threshold: 'ތިރި',
      thresholdAria: 'އޮޓޯ-ރީފިލް ތިރި',
      reloadTo: 'ރީލޯޑް ކުރަން',
      reloadToAria: 'އޮޓޯ-ރީފިލް ރީލޯޑް ކުރަންޖެހޭ އަދަދު',
      turnOffQuestion: 'އޮޓޯ-ރީފިލް އޮފް ކުރަން vē does?',
      turnOff: 'ޕިޓް ކުރޭ',
      disable: 'ނިއްވާ',
      openVerification: 'ވެރިފިކޭޝަން ޞަފްޙާ ހުޅުވާ',
      dismiss: 'ބަންކުރޭ',
      waiting: 'ވެރިފިކޭޝަން ލިންކަށް އިންތިޒާރު ކުރަނީ…',
      verifyToContinue: 'ކުރިއަށް ދިއުމަށް ވެރިފައި ކުރޭ',
      openPortal: 'ޕޯޓަލް ހުޅުވާ',
      currentPlan: 'މިހާރުގެ ޕްލޭން',
      scheduled: 'ޝެޑިއޫލް ކޮށްފައި',
      downgrade: 'ޑައުންގްރޭޑް',
      backToBilling: 'ބިލިންގަށް އެނބުރި',
      plans: 'ޕްލޭންތައް',
      noPlans: 'މިވަގުތު ބަދަލުކުރަން ލިބޭ ޕްލޭނެއް ނެތް.',
      tryAgain: 'އަނެއްކަށް އުޅުން ކުރޭ'
    },
    memoryProvider: {
      loadFailed: error => `މެމަރީ ޕްރޮވައިޑަރ ސެޓިންގްސް ލޯޑްކުރުން ފެއިލްވެއްޖެ: ${error}`,
      retry: 'އަލުން އުޅުން ކުރޭ',
      loading: 'މެމަރީ ޕްރޮވައިޑަރ ސެޓިންގްސް ލޯޑްކުރަނީ...',
      settingsTitle: label => `${label} ސެޓިންގްސް`,
      pillSet: label => `${label} ސެޓް`,
      pillUnset: label => `${label} ސެޓް ނޮން`,
      fullConfig: 'ފުލް ކޮންފިގް…'
    }
  },
  skills: {
    tabSkills: 'މިހަންތައި',
    tabToolsets: 'އަލަވަދައި',
    tabMcp: 'MCP',
    tabHub: 'ހުބް ބަރެކަށް',
    all: 'ސަބުތައި',
    searchSkills: 'މިހަންތައި ވެރިކަށް...',
    searchToolsets: 'އަލަވަދައި ވެރިކަށް...',
    refresh: 'މިހަންތައި ފެންވައި',
    refreshing: 'މިހަންތައި ފެންވަތައި',
    loading: 'ކަބަރައިކަށް ލޯޑިންގައި...',
    noSkillsTitle: 'މިހަންތައި ނަންނައިވައި',
    noSkillsDesc: 'މަތިއަވަސްތައި ވެރިކަށެއް ކަފަށް ކުރިވައި ކަފަށް އެމްއަށް ކެޓޭގޮޕްތައި.',
    noToolsetsTitle: 'އަލަވަދައި ސޭޓްސް ނަންނައިވައި',
    noToolsetsDesc: 'މަތިއަވަސްތައި ވެރިކަށް ކަފަށް ކުރިވައި.',
    noDescription: 'މައްކުޓައި ނަންނައިވައި.',
    configured: 'ކަންފިގްޑުގައި',
    needsKeys: 'ކެކީގައި ލަޒިއްވައި',
    visionModelHint:
      'ވިޒިޔަން ޢިކުންތައި އެކްސިލިއްނަރީ މޯޑޭލް ކަންފިގްޑޭޒައި މަތަށް ކުރައިވައި — ދިވެހިނަން މަތަށް ދައިރައްޖެއްވައި މޯޑޭލް ޓަކަފަށް ތަން ކުރައިވައި, ތަން ޕްރޮވިޑަރް ކަމަށް ނަންނައިވައި.',
    visionModelLink: 'ސޭޓިންގައިންސް → މޯޑޭލްސެއް އިންޓެއްފެރިކަށް ވިޒިޔަން މޯޑޭލް',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ޓޫލްސެޓްތައް އެކްޓިވް ކުރެވުނެވެ`,
    configureToolset: label => `${label} ކޮންފިގްޔަރ ކުރޭ`,
    toggleToolset: label => `${label} ޓޫލްސެޓް ޓޮގަލް ކުރޭ`,
    skillsLoadFailed: 'މިހަންތައި ލޯޑް ކަފަށް ނަންނައިވައި',
    toolsetsRefreshFailed: 'ޓުލްސޭޓްސު ރިފްރޭޝް ފެން ހުންގައި ނައްކަން',
    skillEnabled: 'ސްކިލް އެންޓައިޑްޒު',
    skillDisabled: 'ސްކިލް ޑިސްއެންޓައިޑްޒު',
    toolsetEnabled: 'ޓުލްސޭޓް އެންޓައިޑްޒު',
    toolsetDisabled: 'ޓުލްސޭޓް ޑިސްއެންޓައިޑްޒު',
    appliesToNewSessions: name => `${name} އެންޓަކަން ސާބަތަން ސެސްސާން އެންސްޓަން.`,
    failedToUpdate: name => `${name} އަޕްޑޭޓްކުރުން ފެއިލްވި`,
    sortMostUsed: 'މޮސްޓް އުސްފައިގައި ދިވަހަން',
    sortAlpha: 'އެ–ޒެ',
    sortMostUsedDesc: '↓ މޮސްޓް އުސްފައިގައި ދިވަހަން',
    sortLeastUsedAsc: '↑ ލެސްޓް އުސްފައިގައި ދިވަހަން',
    enableAll: 'އެންޓައިޑްޒު އައިލު',
    disableAll: 'ޑިސްއެންޓައިޑްޒު އައިލު',
    disableUnused: 'ޑިސްއެންޓައިޑްޒު އުސްފައިގައި ދިވަހަނަށް',
    bulkUpdated: count => `އަލަށް ފެށޭ ސެޝަންތަކަށް ${count} ${count === 1 ? 'item' : 'items'} އަޕްޑޭޓްކުރެވިއްޖެ.`,
    bulkNoChange: 'މިއައަށް މަކަތަކަށް ނައްކަން.',
    usageCount: count => `ބޭނުންކުރީ ${count}×`,
    provenance: {
      agent: 'ވައިގަޑައިގައި ދިވަހަން',
      bundled: 'އިންބިލްޓީ',
      hub: 'ހަބް'
    },
    emptyNoneFound: noun => `${noun} ނުލިބިއްޖެ`,
    emptyNothingMatches: query => `“${query}” އާ އެއްގޮތް އެއްޗެއް ނުލިބިއްޖެ.`,
    emptyNoneAvailable: noun => `${noun} އަދި ಲިބިފައެއް ނުވެއެވެ.`,
    changesApplyNewSessions: 'ނައެވެން ސޭޝަންސުގައި މަކަތުގައި އެންވަރައިގައި ދިވަހަން',
    skillUpdated: 'ސްކިލް އެޕްޑޭޓެއްވައިގައި ދިވަހަން',
    edit: 'އެޑިޓް',
    archive: 'އަރުކިވްޓް',
    skillArchivedTitle: 'ސްކިލް އާކައިވްކޮށްފައި',
    skillArchivedMessage: 'openamer curator restore އިން ރީސްޓޯރ ކުރެވިދާނެ.',
    hub: {
      searchPlaceholder: 'ސްކިލް ހަބް ހޯދާ',
      search: 'ހޯދާ',
      searching: 'ހޯދަމުން...',
      connectingHubs: 'ސްކިލް ހަބްތަކާ ގުޅަމުން...',
      connectedHubs: 'ގުޅިފައިވާ ހަބްތައް:',
      featured: 'ފީޗާޑް ސްކިލްތައް',
      landingHint:
        'އޮފިޝަލް އިންޑެކްސް، GitHub އަދި ކޮމިއުނިޓީ ސޯސްތަކުން އިންސްޓޯލް ކުރެވިދާނެ ސްކިލްތައް ބަލާލުމަށް ހަބް ހޯދާ.',
      noResults: 'ހަބްގައި ގުޅޭ ސްކިލްތަކެއް ނުފެނުނު.',
      resultCount: (count, ms) => `${count} ނަތީޖާ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ޓައިމް އައުޓް: ${sources}`,
      installed: 'އިންސްޓޯލްކޮށްފައި',
      install: 'އިންސްޓޯލް',
      installing: 'އިންސްޓޯލް ކުރަމުން...',
      uninstall: 'އަންއިންސްޓޯލް',
      uninstalling: 'އަންއިންސްޓޯލް ކުރަމުން...',
      updateAll: 'އިންސްޓޯލްކޮށްފައިވާ އަޕްޑޭޓް ކުރޭ',
      updating: 'އަޕްޑޭޓް ކުރަމުން...',
      preview: 'ޕްރީވިއު',
      scan: 'ސްކޭން',
      scanning: 'ސްކޭން ކުރަމުން...',
      close: 'ބަންދު',
      files: 'ފައިލުތައް',
      noReadme: 'މި ސްކިލްއަށް SKILL.md ޕްރިވިއު ނެތް.',
      trust: {
        builtin: 'ބިލްޓް-އިން',
        trusted: 'އިތުބާރުކުރެވޭ',
        community: 'ކޮމިއުނިޓީ'
      },
      verdictSafe: 'ރައްކާތެރި',
      verdictCaution: 'އިންޒާރު',
      verdictDangerous: 'ނުރައްކާތެރި',
      policyAllow: 'އިންސްޓޯލް ހުއްދަ',
      policyAsk: 'އިންސްޓޯލް ކުރުމުގެ ކުރިން ބަލާލާ',
      policyBlock: 'ޕޮލިސީން އިންސްޓޯލް މަނާކޮށްފައި',
      findings: count => `${count} ހޯދަނީ${count === 1 ? '' : 's'}`,
      noFindings: 'ސެކިއުރިޓީ ނަތީޖާ ނެތް.',
      installStarted: name => `${name} އިންސްޓޯލް ކުރަމުން...`,
      uninstallStarted: name => `${name} އަންއިންސްޓޯލް ކުރަމުން...`,
      updateStarted: 'އިންސްޓޯލްކޮށްފައިވާ ސްކިލްތައް އަޕްޑޭޓްކުރަނީ...',
      actionFailed: 'ސްކިލް އަމަލު ނާކާމިޔާބު',
      actionLog: 'އަމަލު ލޮގް',
      loadFailed: 'ސްކިލް ހަބް ލޯޑްކުރަން ނާކާމިޔާބު',
      previewFailed: 'ސްކިލް ޕްރިވިއު ނާކާމިޔާބު',
      scanFailed: 'ސެކިއުރިޓީ ސްކޭން ނާކާމިޔާބު',
      searchFailed: 'ހަބް ހޯދުން ނާކާމިޔާބު'
    },
    tabPlugins: 'ޕްލަގިންތައް',
    searchPlugins: 'ޕްލަގިންތައް ހޯދާ...',
    pluginsCount: n => `${n} ޕްލަގިންތައް`,
    pluginsEmptyTitle: 'ޕްލަގިންތަކެއް ނުލިބިއްޖެ',
    pluginsEmptyDesc:
      'މަތީގައިވާ Git ރިޕޮޒިޓަރީއަކުން އެއް އިންސްޓޯލްކުރޭ — އެނެބަލްނުކުރާހާތަނަށް އެޖެންޓް ޕްލަގިންތައް ބޭކާރުވާނެ.',
    pluginsNoMatch: 'މި ހޯދުމާ އެއްގޮތް ޕްލަގިންތަކެއް ނުލިބިއްޖެ',
    pluginsLoadFailed: 'ޕްލަގިންތައް ލޯޑްކުރުމުގައި މައްސަލައެއްޖެމެވެ',
    pluginsInstall: 'އިންސްޓޯލް ކުރޭ',
    pluginsInstallOk: name => `ޕްލަގިން "${name}" އިންސްޓޯލް ކުރެވިއެވެ`,
    pluginsInstallFailed: 'އިންސްޓޯލްކުރުން ފެއިލްވި',
    pluginsInstallPlaceholder: 'owner/repo ނުވަތަ https://github.com/owner/repo',
    pluginsRescan: 'ރީސްކޭން',
    pluginsRescanFailed: 'އަލުން ސްކޭންކުރުން ފެއިލްވި',
    pluginsStatusDisabled: 'ޑިސޭބަލް',
    pluginsStatusEnabled: 'އެނޭބަލް',
    pluginsSearchFailed: 'GitHub ހޯދުން ފެއިލްވި',
    pluginsDiscoverAction: query => `GitHub ގައި "${query}" ހޯދާ`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin ޓެގްކުރެވިފައިވާ ${n} ރިޕޮޒިޓަރީ "${query}" އަށް`,
    pluginsDiscoverEmpty: query =>
      `GitHub ގައި "${query}" އަށް އެއްވެސް އެއްޗެއް ނުލިބިއްޖެ — މި ސަރޗުން ލިބެނީ openamer-plugin ޓޮޕިކް ހުރި ރިޕޯޒިޓަރީތަކެވެ، އަދި އަންއޯތެންޓިކޭޓެޑް GitHub ސަރޗްއަށް ލިމިޓް އެކަށިވެއެވެ. އެބަދަލުގައި ސީދާ owner/repo އިންސްޓޯލް ކުރޭ.`,
    pluginsStatusInactive: 'އިންއެކްޓިވް',
    pluginsToggleFailed: 'ޕްލަގިންގެ ސްޓޭޓް ބަދަލުކުރުމުގައި މައްސަލައެއްޖެމެވެ'
  },
  starmap: {
    title: 'މެމަރީ ގްރާފް',
    subtitle: (nodes, clusters) => `ބައިބައިކުރި ${nodes} ހުނަރު ${clusters} ބައިތަކުގައި`,
    close: 'މެމަރީ ގްރާފް ބަންދުކުރޭ',
    refresh: 'ރިފްރެޝް',
    memory: 'މެމަރީ',
    filterAll: 'ހުރިހާ',
    filterUsed: 'ބޭނުންކުރި',
    filterLearned: 'ދަސްކުރި',
    viewGraph: 'ގްރާފް',
    loadFailed: 'މެމަރީ ގްރާފް ލޯޑްނުކުރެވުނު',
    loading: 'ލޯޑްވަނީ...',
    emptyTitle: 'އަދި ދަސްކުރެވިފައި ނެތް',
    emptyDesc: 'OpenAmer އިން ތިބާގެ މަސައްކަތަށް ހުނަރާއި ހަނދާންތައް ބިނާކުރަމުން ދާއިރު، އެތަކެތި މިތާ ފެންނާނެ.',
    share: 'މެޕް ހިއްސާކުރޭ',
    shareHint:
      'މި މެޕް ހިއްސާކުރުމަށް ކޯޑް ކޮޕީކުރޭ، ނުވަތަ ލޯޑްކުރުމަށް ކޯޑެއް ޕޭސްޓްކުރޭ. އޭގައި ހިމެނޭނީ ލޭއައުޓް އެކަނިކަން، ތިބާގެ މެމަރީ ނުވަތަ ސްކިލް ޓެކްސްޓް ނޫން.',
    shareTitle: 'މެޕް އިމްޕޯޓް / އެކްސްޕޯޓް',
    sharePlaceholder: 'މެޕް ކޯޑެއް ޕޭސްޓްކުރޭ...',
    copy: 'މެޕް ކޯޑް ކޮޕީކުރޭ',
    copied: 'ކޮޕީވެއްޖެ!',
    importMap: 'މެޕެއް އިމްޕޯޓްކުރޭ',
    importBtn: 'ލޯޑްކުރޭ',
    importEmpty: 'މެޕް ކޯޑެއް ޕޭސްޓްކޮށް ލޯޑްކުރޭ',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} އާ އެކު މެޕެއް ލޯޑު ކުރިއެވެ.`,
    importedBadge: 'އިމްޕޯޓްކުރި މެޕް',
    resetToMine: 'އަހަރެންގެ މެޕްއަށް އެނބުރޭ'
  },
  agents: {
    close: 'އޭޖެންޓުން ބަންދުކުރޭ',
    title: 'ޓްރީ ސްޕޯންކުރޭ',
    subtitle: 'މި ޓާންގެ ސަބްއޭޖެންޓް ލައިވް އެކްޓިވިޓީ.',
    emptyTitle: 'ލައިވް ސަބްއޭޖެންޓުން ނެތް',
    emptyDesc:
      'ޓާނަކުން މަސައްކަތް ޑެލިގޭޓްކުރާ ހިނދު، ޗައިލްޑް އޭޖެންޓުން އެމީހުންގެ ކުރިއެރުން މިތަނަށް ސްޓްރީމްކުރާނެ.',
    running: 'ދުވަނީ',
    failed: 'ފެއިލްވެއްޖެ',
    done: 'ނިމިއްޖެ',
    streaming: 'ސްޓްރީމްކުރަނީ',
    files: 'ފައިލްތައް',
    moreFiles: count => `+އިތުރު ${count} ފައިލް`,
    delegation: index => `މައްލޭޓް ${index}`,
    workers: count => `${count} ކޮޅުކްތަރު`,
    workersActive: count => `${count} އަޕްޓިވެދު`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} އަޕްޓިވެދު`,
    failedCount: count => `${count} ފަށް`,
    toolsCount: count => `${count} ބަނުތަތު`,
    filesCount: count => `${count} ފައްލު`,
    updatedAgo: age => `އަޓްފަށްޓިވެދު ${age}`,
    ageNow: 'މިހާރު',
    ageSeconds: seconds => `${seconds} ވައިން ފަށް`,
    ageMinutes: minutes => `${minutes} މިންޓިން ފަށް`,
    ageHours: hours => `${hours} ޙައްޓާން ފަށް`,
    ageDays: days => `${days} ދުވަހުގެ ކުރިން`,
    durationSeconds: seconds => `${seconds} ސެކުން`,
    durationMinutes: (minutes, seconds) => `${minutes} މިނިޓް ${seconds} ސެކުން`,
    tokens: value => `${value} ޓޯކް`
  },
  commandCenter: {
    close: 'ކޮމާންޑް ސެންޓަރ ބަންދުކުރޭ',
    paletteTitle: 'ކޮމާންޑް ޕެލެޓް',
    back: 'ފަހަތަށް',
    searchPlaceholder: 'ސެޝަންތައް، ވިއުތައް، އަދި އެކްޝަންތައް ހޯދާ',
    goTo: 'ދާ',
    goToSession: 'ސެޝަނަށް ދާ',
    branches: 'ގޮފިތައް',
    commands: 'ކޮމާންޑްތައް',
    startInBranch: branch => `${branch} ގައި އާ މުޙާދަސާއެއް`,
    commandCenter: 'ކޮމާންޑް ސެންޓަރ',
    appearance: 'ފެންނަގޮތް',
    settings: 'ސެޓިންގްސް',
    changeTheme: 'ތީމް ބަދަލުކުރޭ',
    changeColorMode: 'ކުލަ މޯޑް ބަދަލުކުރޭ…',
    pets: {
      title: 'ޕެޓްތައް',
      placeholder: 'ޕެޓްތައް ހޯދާ…',
      loading: 'petdex ގެލެރީ ލޯޑްވަނީ…',
      error: 'petdex ގެލެރީއަށް ދެވެންނުވިއެވެ.',
      staleBackend:
        'ޕެޓްތައް ބޭނުންކުރުމަށް OpenAmer އަލުން ފަށާ — ބެކްއެންޑް އަކީ މި ފީޗަރުގެ ކުރިން އުފެދިފައިވާ އެއްޗެކެވެ.',
      empty: 'ގުޅޭ ޕެޓްތަކެއް ނެތެވެ.',
      turnOff: 'ނިއްވާ',
      turnOn: 'ދިއްލާ',
      installed: 'އިންސްޓޯލްކޮށްފައި',
      generatedTag: 'އުފެދިފައި',
      adoptFailed: 'އެ ޕެޓް އެޑޮޕްޓްކުރެވެންނުވިއެވެ.',
      toggleFailed: 'ޕެޓް ޓޮގަލްކުރެވެންނުވިއެވެ.',
      noneAvailable: 'ލިބެންހުރި ޕެޓްތަކެއް ނެތެވެ — އިންސްޓޯލްކުރުމަށް ތިރިން އެކެއް ނަގާ.'
    },
    generatePet: {
      title: 'ޕެޓެއް އުފައްދާ',
      placeholder: 'ޕެޓެއް އުފެއްދުމަށް ތަފްސީލު ދޭ…',
      promptHint: 'ތަފްސީލެއް ލިޔެ، ދެން ހަތަރު ލޫކް ޑްރާފްޓްކުރަން Enter އަށް ފިތާލާ',
      readyHint: 'ތިބާގެ ތަފްސީލުން ހަތަރު ލޫކް ޑްރާފްޓްކުރަން Enter އަށް ފިތާލާ',
      generate: 'އުފައްދާ',
      generating: 'އުފައްދަނީ…',
      retry: 'އަލުން މަސައްކަތްކުރޭ',
      hatch: 'ފަޅާ',
      spawning: 'ނެރެނީ…',
      hatching: 'ތިބާގެ ޕެޓް ފަޅަނީ…',
      hatchingSub: 'ދިރުވަނީ…',
      hatched: 'ފަޅާފި!',
      hatchRow: (_state, done, total) => `ފްރޭމް ${done} ${total} އިން ކުރަހަމެވެ...`,
      hatchComposing: 'އެކުލަވައިލަނީ…',
      hatchSaving: 'ގާތްވެއްޖެ…',
      namePlaceholder: 'ތިބާގެ ޕެޓަށް ނަން ދޭ',
      staleBackend: 'ޕެޓްތައް އުފައްދަން OpenAmer އަޕްޑޭޓްކުރޭ.',
      backgroundHint: 'މިތަން ލެއްޕެވިދާނެ — ނިމޭއިރު OpenAmer އިން އެންގާނެ.',
      slowProviderHint: 'މިކަމަށް ގިނަ މިނެޓްތަކެއް ނަގައިދާނެ',
      remix: 'ރީމިކްސް',
      remixConfirmTitle: 'މި ލޫކް ރީމިކްސްކުރަންތޯ؟',
      remixConfirmBody:
        'މިއެއް ފެށޭ ހިސާބުކޮށްގެން އައު ޑްރާފްތަކެއް އުފައްދައެވެ. މިކަމަށް ގިނަ މިނެޓްތަކެއް ނަގައިދާނެ.',
      genericError: 'ޖެނެރޭޝަން ނާކާމިޔާބުވި — އަލުން މަސައްކަތްކުރޭ ނުވަތަ ސަޖެސްޓެއް ނެގޭ.',
      referenceImageTooLarge: 'ރެފަރެންސް ފޮޓޯ ވަރަށް ބޮޑުވެއްޖެ. 16 MB އަށް ވުރެ ކުޑަ އެއްޗެއް ބޭނުންކުރޭ.',
      referenceImageInvalid: 'އެ ރެފަރެންސް ފޮޓޯ ނުކިޔެވުނު. PNG، JPG، WebP ނުވަތަ GIF ބޭނުންކުރޭ.',
      adopt: 'ޤަބޫލުކުރޭ',
      startOver: 'އަލުން ފެށޭ'
    },
    installTheme: {
      title: 'ތީމް އިންސްޓޯލްކުރޭ…',
      pageTitle: 'ތީމް އިންސްޓޯލްކުރޭ',
      placeholder: 'VS Code Marketplace ގައި ހޯދާ...',
      loading: 'މާކެޓްޕްލޭސްގައި ހޯދަނީ...',
      error: 'މާކެޓްޕްލޭސްއާ ގުޅެން ނުކުރެވުނު.',
      empty: 'ގުޅޭ ތީމެއް ނެތް.',
      install: 'އިންސްޓޯލްކުރޭ',
      installing: 'އިންސްޓޯލްކުރަނީ...',
      installed: 'އިންސްޓޯލްވެއްޖެ',
      installs: count => `${count} އިން އިންސްޓޯލްކޮށްފައި`
    },
    settingsFields: 'ސެޓިންގްސް ފީލްޑްތައް',
    mcpServers: 'MCP ސަރވަރތައް',
    archivedChats: 'އާކައިވްކޮށްފައިވާ ޗެޓްތައް',
    sections: {
      maintenance: 'ދިހަމަކުރުން',
      sessions: 'ސެޝަންތައް',
      system: 'ސިސްޓަމް',
      usage: 'ބޭނުން'
    },
    sectionDescriptions: {
      maintenance: 'ޑައިގްނޮސްޓިކްސް، ބެކަޕްތައް، ކިއުރޭޓަރ އަދި މެމަރީ ޑޭޓާ',
      sessions: 'ސެޝަންތައް ހޯދައި މެނޭޖްކުރޭ',
      system: 'ސްޓޭޓަސް، ލޮގްތައް، އަދި ސިސްޓަމް އެކްޝަންތައް',
      usage: 'ޓޯކަން، ކޮސްޓް، އަދި ސްކިލް އެކްޓިވިޓީ ވަގުތުން ވަގުތަށް'
    },
    nav: {
      newChat: {
        title: 'އައު ސެޝަން',
        detail: 'އައު ސެޝަނެއް ފަށާ'
      },
      settings: {
        title: 'ސެޓިންގްސް',
        detail: 'OpenAmer ޑެސްކްޓޮޕް ކޮންފިގްރޭޓްކުރޭ'
      },
      skills: {
        title: 'ކެޕަބިލިޓީތައް',
        detail: 'ސްކިލްތައް، ޓޫލްތައް، އަދި MCP ސާވަރތައް'
      },
      messaging: {
        title: 'މެސެޖިންގ',
        detail: 'ޓެލެގްރާމް، ސްލެކް، ޑިސްކޯޑް، އަދި އިތުރުތައް ސެޓްއަޕްކުރޭ'
      },
      artifacts: {
        title: 'އާޓިފެކްޓްތައް',
        detail: 'އުފެދިފައިވާ ނަތީޖާތައް ބެލުމަށް ބްރައުޒްކުރޭ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ސެޝަން ޕެނަލް',
        detail: 'ސެޝަންތައް ހޯދައި، ޕިންކޮށް، މެނޭޖްކުރޭ'
      },
      system: {
        title: 'ސިސްޓަމް ޕެނަލް',
        detail: 'ގޭޓްވޭ ސްޓޭޓަސް، ލޮގްތައް، ރީސްޓާޓް/އަޕްޑޭޓް'
      },
      usage: {
        title: 'ބޭނުންކުރުމުގެ ޕެނެލް',
        detail: 'ޓޯކަން، ޚަރަދު، އަދި ހުނަރުގެ ޙަރަކާތް'
      }
    },
    providerNavigate: 'ނެވިގޭޓްކުރޭ',
    providerSessions: 'ސެޝަންތައް',
    refresh: 'އާކުރޭ',
    refreshing: 'އާކުރަނީ...',
    noResults: 'ދިމަވާ ނަތީޖާ ނުފެނެއެވެ.',
    pinSession: 'ސެޝަން ޕިންކުރޭ',
    unpinSession: 'ސެޝަން އަނޕިންކުރޭ',
    exportSession: 'ސެޝަން އެކްސްޕޯޓްކުރޭ',
    deleteSession: 'ސެޝަން ޑިލީޓްކުރޭ',
    noSessions: 'އަދިވެސް ސެޝަންތަކެއް ނެތެވެ.',
    gatewayRunning: 'މެސެޖިންގ ގޭޓްވޭ ދުވަނީ',
    gatewayStopped: 'މެސެޖިންގ ގޭޓްވޭ ހުއްޓިފައިވޭ',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · އެކ্টিވް ސެޝަންސް ${count}`,
    restartGateway: 'ގޭޓްވޭ އަލުން ފަށާ',
    gatewayRestartFailed: 'ގޭޓްވޭ އަލުން ފެށުން ނާކާމިޔާބުވިއެވެ.',
    updateOpenAmer: 'OpenAmer އަޕްޑޭޓްކުރޭ',
    actionRunning: 'ދުވަނީ',
    actionDone: 'ނިމިއްޖެ',
    actionFailed: 'ނާކާމިޔާބުވި',
    actionStartedWaiting: 'އެކްޝަން ފެށި، ސްޓޭޓަސްއަށް އިންތިޒާރުކުރަނީ...',
    loadingStatus: 'ސްޓޭޓަސް ލޯޑްވަނީ...',
    recentLogs: 'ފަހުގެ ލޮގްތައް',
    noLogs: 'އަދި ލޮގްތަކެއް ލޯޑްވެފައި ނެތް.',
    days: count => `${count} ދުވަސް`,
    statSessions: 'ސެޝަންތައް',
    statApiCalls: 'API ކޯލްތައް',
    statTokens: 'ޓޯކަން އިން/އައުޓް',
    statCost: 'އަންދާސް ހަރަދު',
    actualCost: cost => `ހަގީގީ ${cost}`,
    loadingUsage: 'ޔޫސޭޖް ލޯޑްވަނީ...',
    noUsage: period => `ވޭލް ${period} ދުވަހުގެ ތެރޭގައި ބޭނުންކޮށްފައެއް ނުޖެހޭ.`,
    retry: 'އަލުން މަސައްކަތްކުރޭ',
    dailyTokens: 'ދުވަހުގެ ޓޯކަންތައް',
    input: 'އިންޕުޓް',
    output: 'އައުޓުޕުޓް',
    noDailyActivity: 'ދުވަހުގެ ހަރަކާތެއް ނެތް.',
    topModels: 'އެންމެ މަތީ މޮޑެލްތައް',
    noModelUsage: 'އަދި މޮޑެލް ބޭނުމެއް ނެތް.',
    topSkills: 'އެންމެ މަތީ ސްކިލްތައް',
    noSkillActivity: 'އަދި ސްކިލް ހަރަކާތެއް ނެތް.',
    actions: count => `${count} އެކްޝަން`,
    logFile: 'ލޮގް ފައިލް',
    logLevel: 'ލެވެލް',
    logSearchPlaceholder: 'ލޮގް ލައިންތައް ފިލްޓަރކުރޭ...',
    maintenance: {
      runOps: 'ޑިއަގްނޮސްޓިކްސް',
      doctor: 'ޑޮކްޓަރ ދުއްވާ',
      doctorDesc: 'އިންސްޓޯލް، ކޮންފިގް، އަދި ޕްރޮވައިޑަރުތަކުގެ ސިއްހަތު ބަލާ',
      securityAudit: 'ސެކިއުރިޓީ އޮޑިޓް',
      securityAuditDesc: 'ނުރައްކާތެރި ސެޓިންގތަކަށްޓަކައި ކޮންފިގް އަދި ސްކިލްތައް ސްކޭންކުރޭ',
      backup: 'ބެކަޕް ހަދާ',
      backupDesc: 'ކޮންފިގް، މެމޮރީސް، ސްކިލްސް، އަދި ސެޝަންސް ޒިޕްކުރޭ',
      debugShare: 'ޑީބަގް ޝެއާ',
      debugShareDesc:
        'ރީޑެކްޓްކުރެވިފައިވާ ރިޕޯޓް + ލޮގްތައް އަޕްލޯޑްކުރޭ، ޝެއާކުރެވޭ ލިންކްތައް ލިބޭ (6 ގަޑިއިރުތެރޭ އަމިއްލައަށް ޑިލީޓްވާ)',
      debugShareRunning: 'ޑީބަގް ރިޕޯޓް އަޕްލޯޑްކުރަނީ...',
      debugShareLinks: 'ޝެއާ ލިންކްތައް',
      debugShareFailed: 'ޑީބަގް ޝެއާ ފެއިލްވެއްޖެ',
      copyLink: 'ލިންކް ކޮޕީކުރޭ',
      linkCopied: 'ލިންކް ކޮޕީވެއްޖެ',
      curator: 'ސްކިލް ކިއުރޭޓަރ',
      curatorDesc: 'ބެކްގްރައުންޑް ރިވިއު: އޭޖެންޓުން ހަދާފައިވާ ބޭނުންނުވާ ސްކިލްތައް އާކައިވްކުރޭ',
      curatorPaused: 'ޕޯޒްކޮށްފައި',
      curatorActive: 'އެކްޓިވް',
      curatorDisabled: 'ޑިސޭބަލްކޮށްފައި',
      curatorLastRun: when => `ފަހުގެ ދުވަހަކު ހިންގި ${when}`,
      curatorNeverRan: 'ދުވާފައެއް ނެތް',
      pause: 'ހުއްޓާ',
      resume: 'ކުރިއަށް ގެންދޭ',
      runNow: 'މިހާރު ދުވާ',
      memoryData: 'މެމަރީ ޑޭޓާ',
      memoryDataDesc: 'ކޮންމެ ސެޝަނަކަށް އިތުރުކުރާ ބިލްޓް-އިން މެމަރީ ފައިލްތައް',
      memoryProvider: name => `ހާލަތުގައިވާ ޕްރޮވައިޑަރ: ${name}`,
      builtinMemory: 'ބިލްޓް-އިން',
      memoryFile: 'އޭޖެންޓް މެމަރީ (MEMORY.md)',
      userFile: 'ޔޫޒަރ ޕްރޮފައިލް (USER.md)',
      bytes: size => size,
      empty: 'ހުސް',
      resetMemory: 'މެމަރީ ރީސެޓްކުރޭ',
      resetUser: 'ޕްރޮފައިލް ރީސެޓްކުރޭ',
      resetAll: 'ދެވެސް ރީސެޓްކުރޭ',
      resetConfirm: target => `${target} ފުހެލަންވީ؟ މިއީ އަނބުރާ ނުކުރެވޭނެ.`,
      resetDone: files => `${files} ފުހެލިއެވެ.`,
      resetFailed: 'މެމަރީ ރީސެޓް ނުކުރެވިއްޖެ',
      actionStarted: name => `${name} ފެށިއެވެ — ލޮގް ބަލަނީ...`,
      actionFailed: name => `${name} ފެށުން ނުވި`,
      running: 'ދުވަނީ...',
      viewLog: 'އެކްޝަން ލޮގް'
    }
  },
  messaging: {
    search: 'މެސެޖިންގ ހޯދަނީ...',
    loading: 'މެސެޖިންގ ޕްލެޓްފޯމްތައް ލޯޑްކުރަނީ...',
    loadFailed: 'މެސެޖިންގ ޕްލެޓްފޯމްތައް ލޯޑްނުކުރެވިއްޖެ',
    states: {
      connected: 'ގުޅިއްޖެ',
      connecting: 'ގުޅެމުންދަނީ',
      disabled: 'ނުހިންގާ',
      fatal: 'މައްސަލަ',
      gateway_stopped: 'މެސެޖިންގ ގޭޓްވޭ ހުއްޓާލެވިއްޖެ',
      not_configured: 'ސެޓަޕް ބޭނުންވޭ',
      pending_restart: 'ރީސްޓާޓް ކުރަންޖެހޭ',
      retrying: 'އަލުން މަސައްކަތްކުރަނީ',
      startup_failed: 'ސްޓާޓްއަޕް ނާކާމިޔާބުވެއްޖެ'
    },
    unknown: 'ނޭނގޭ',
    hintPendingRestart: 'މި ބަދަލު ތަންފީޒުކުރުމަށް ސްޓޭޓަސް ބާރުން ގޭޓްވޭ ރީސްޓާޓްކުރައްވާ.',
    hintGatewayStopped: 'ގުޅުވުމަށް ސްޓޭޓަސް ބާރުން ގޭޓްވޭ ފަށާ.',
    credentialsSet: 'ކްރެޑެންޝަލްސް ސެޓްވެއްޖެ',
    needsSetup: 'ސެޓަޕް ބޭނުންވޭ',
    gatewayStopped: 'މެސެޖިންގ ގޭޓްވޭ ހުއްޓާލެވިއްޖެ',
    getCredentials: 'ކްރެޑެންޝަލްސް ހޯދާ',
    openSetupGuide: 'ސެޓަޕް ގައިޑް ހުޅުވާ',
    required: 'ބޭނުންވޭ',
    recommended: 'ރެކޮމެންޑްކުރި',
    advanced: count => `އިތުރު (${count})`,
    noTokenNeeded:
      'މި ޕްލެޓްފޯމަށް މިތާ ޓޯކަން ބޭނުންނުވޭ. މަތީގައިވާ ސެޓަޕް ގައިޑް ބޭނުންކުރައްވާ، ދެން ތިރީގައި އެކަން އެނޭބަލްކުރައްވާ.',
    enabled: 'ހިންގާ',
    disabled: 'ނުހިންގާ',
    unsavedChanges: 'ސޭވް ނުކުރެވިފައިވާ ބަދަލުތައް',
    saving: 'ސޭވްކުރަނީ...',
    saveChanges: 'ބަދަލުތައް ސޭވްކުރޭ',
    saved: 'ސޭވްކޮށްފި',
    replaceValue: 'މިހާރުގެ ވެލިއު ބަދަލުކުރޭ',
    openDocs: 'ޑޮކްސް ހުޅުވާ',
    clearField: key => `${key} ހުސްކުރޭ`,
    enableAria: name => `${name} ހިންގާ`,
    disableAria: name => `${name} ނިވާލާ`,
    platformEnabled: name => `${name} ހިންގިއެވެ`,
    platformDisabled: name => `${name} ނިވާލިއެވެ`,
    restartToApply: 'މި ބަދަލު އަމަލުކުރާނީ ގޭޓްވޭ ރީސްޓާޓްކުރުމަށްފަހު.',
    setupSaved: name => `${name} ގެޑުލެ ސާއިޑް`,
    restartToReconnect: 'އައު ކްރެޑެންޝަލްތައް އަމަލުކުރާނީ ގޭޓްވޭ ރީސްޓާޓްކުރުމަށްފަހު.',
    keyCleared: key => `${key} ތަނު ލެމުނު`,
    setupUpdated: name => `${name} ގެޑުލެ ބަންޓު އަށާ.`,
    failedUpdate: name => `${name} ބަންޓު ނޫމުމު`,
    failedSave: name => `${name} ސާއިޑު ނޫމުމު`,
    failedClear: key => `${key} ތަނު ލެމުނު ނޫމުމު`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ބޮޓް ޓޯކަން',
        help: '@BotFather އިން ބޮޓެއް ހަދާ، ދެން އެއިން ދޭ ޓޯކަން ޕޭސްޓްކުރޭ.',
        placeholder: 'Telegram ބޮޓް ޓޯކަން ޕޭސްޓްކުރޭ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ހުއްދަ Telegram ޔޫސަރ އައިޑީތައް',
        help: 'ރެކޮމެންޑްކުރެވޭ. @userinfobot އިން ލިބޭ ކޮމާއިން ވަކިކުރެވިފައިވާ ނަމްބަރ އައިޑީތައް. މިއެއް ނެތްނަމަ، ކޮންމެ މީހަކަށް ވެސް ތިޔަ ބޮޓަށް DM ފޮނުވޭނެ.'
      },
      TELEGRAM_PROXY: {
        label: 'ޕްރޮކްސީ URL',
        help: 'Telegram ބްލޮކްކުރެވިފައިވާ ނެޓްވޯކްތަކުގައި އެކަނި ބޭނުންވެއެވެ.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ބޮޓް ޓޯކަން',
        help: 'Discord Developer Portal ގައި އެޕްލިކޭޝަނެއް ހަދާ، ބޮޓެއް އިތުރުކުރޭ، ދެން އެބޮޓުގެ ޓޯކަން ޕޭސްޓްކުރޭ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ހުއްދަ Discord ޔޫސަރ އައިޑީތައް',
        help: 'ރެކޮމެންޑްކުރެވޭ. ކޮމާއިން ވަކިކުރެވިފައިވާ Discord ޔޫސަރ އައިޑީތައް.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ޖަވާބުގެ ގޮތް',
        help: 'ފުރަތަމަ، ހުރިހާ، ނުވަތަ ނިއްވާ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ގެ ހުރިހާ ބޭނުންކުރާ ފަރާތްތަކަށް ހުއްދަކުރޭ',
        help: 'ތަރައްގީއަށް އެކަނި. true ނަމަ، ހުއްދަ ލިސްޓެއް ނެތި ކޮންމެ މީހަކަށް ބޮޓަށް ސީދާ މެސެޖް ފޮނުވޭނެ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ހޯމް ޗެނެލް ID',
        help: 'ބޮޓުން އަމިއްލައަށް ފޮނުވާ މެސެޖްތައް (cron އައުޓްޕުޓް، ރިމައިންޑަރތައް) ފޮނުވާ ޗެނެލް.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ހޯމް ޗެނެލްގެ ނަން',
        help: 'ލޮގްތަކާއި ސްޓޭޓަސް އައުޓްޕުޓްގައި ހޯމް ޗެނެލަށް ދައްކާ ނަން.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage ގެ ހުރިހާ ބޭނުންކުރާ ފަރާތްތަކަށް ހުއްދަކުރޭ',
        help: 'true ނަމަ، BlueBubbles ހުއްދަ ލިސްޓް ދޫކޮށްލާ.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost ގެ ހުރިހާ ބޭނުންކުރާ ފަރާތްތަކަށް ހުއްދަކުރޭ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ހޯމް ޗެނެލް'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ ގެ ހުރިހާ ބޭނުންކުރާ ފަރާތްތަކަށް ހުއްދަކުރޭ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ހޯމް ޗެނެލް',
        help: 'cron ޑެލިވަރީއަށް ޑީފޯލްޓް ޗެނެލް ނުވަތަ ގްރޫޕް.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ހޯމް ޗެނެލްގެ ނަން'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ބޮޓް ޓޯކަން',
        help: 'ތިޔަބޭފުޅާގެ Slack އެޕް އިންސްޓޯލްކުރުމަށް ފަހު OAuth & Permissions އިން ބޮޓް ޓޯކަން ބޭނުންކުރޭ.',
        placeholder: 'Slack ބޮޓް ޓޯކަން ޕޭސްޓްކުރޭ'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack އެޕް ޓޯކަން',
        help: 'ސޮކޭޓް ޓައިމް އައްސައްޕް ޓޯކަން މައިންލް އެކްސައްޕް ތަކެއްވައިގައި މިޔަތް ގައިގައި ތަކެއްވައި',
        placeholder: 'ސްލެކް އެޕް ޓޯކަން ޖައްޓައްވައި'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ސްލެކް އުސަރިގެއްވައި ޖައިޑްސް',
        help: 'މިކޮމޭންޑެއްވައި. ކޮމާ-ސެޕެޓެޑް ސްލެކް އުސަރިގެއްވައި ޖައިޑްސް.'
      },
      MATTERMOST_URL: {
        label: 'ސެޓްޓަރް ޔުކުލް',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ބޮޓް ޓޯކަން'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'އުސަރިގެއްވައި ޖައިޑްސް',
        help: 'މިކޮމޭންޑެއްވައި. ކޮމާ-ސެޕެޓެޑް މެޓްޓަރްމޮސް އުސަރިގެއްވައި ޖައިޑްސް.'
      },
      MATRIX_HOMESERVER: {
        label: 'ހޮމެސޭންސަރް ޔުކުލް',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'އެކްސޭސް ޓޯކަން'
      },
      MATRIX_USER_ID: {
        label: 'ބޮޓް އުސަރި ޖައިޑް',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'މެޓްޓްރިކްސް އުސަރިގެއްވައި ޖައިޑްސް',
        help: 'މިކޮމޭންޑެއްވައި. ކޮމާ-ސެޕެޓެޑް ޖައިޑްސް އައްސައްޕް އުސަރިގެއްވައި އިން @user:server މިކޮޑްޓް.'
      },
      SIGNAL_HTTP_URL: {
        label: 'ސިގްނަލް ބްރިޑްޖް ޔުކުލް',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ރަނިންގައި ސިގްނަލް-ކުލި ރެސްޓް ބްރިޑްޖްގައި ޔުކުލް.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ފޮން ނަންބަން',
        help: 'ތިޔަބޭފުޅާގެ signal-cli bridge އަށް ރަޖިސްޓަރކޮށްފައިވާ ނަންބަރު.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ހުއްދަކުރެވިފައިވާ Signal ޔޫޒަރުން',
        help: 'ލަފާދެވޭ. ކޮމާއިން ވަކިކޮށްފައިވާ Signal އައިޑެންޓިފަޔަރތައް.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge އެނޭބަލްކުރޭ',
        help: 'ތިރީގައިވާ ޓޮގަލްއިން އޮޓޯމެޓިކްކޮށް ސެޓްވާނެ. ބޭނުންޖެހޭކަން ޔަގީންނަމަ މެނުވީ ބަދަލުނުކުރައްވާ.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge މޯޑް'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ހުއްދަކުރެވިފައިވާ WhatsApp ޔޫޒަރުން',
        help: 'ލަފާދެވޭ. ކޮމާއިން ވަކިކޮށްފައިވާ ފޯން ނަންބަރުތައް ނުވަތަ WhatsApp ID ތައް.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'webhooks ސާޗްކުރޭ...',
    loading: 'webhooks ލޯޑްވަނީ...',
    loadFailed: 'webhooks ލޯޑްނުވި',
    subscriptions: (count: number) => `ސަބްސުފަންތަން (${count})`,
    hint: 'ރިސީވަރ ދުވަން ފެށުމުން ސަބްސްކްރިޕްޝަން ބަދަލުތައް ހޮޓް-ރީލޯޑްވާނެ. ޑިސެބަލްކޮށްފައިވާ ސަބްސްކްރިޕްޝަންތަކުން އަންނަ އީވެންޓްތައް ޤަބޫލެއްނުކުރާނެ.',
    empty: 'webhook ސަބްސްކްރިޕްޝަންތައް އަދިވެސް ނެތެވެ.',
    disabledTitle: 'webhook receiver ޑިސެބަލްކޮށްފައިވޭ',
    disabledBody:
      'webhooks އަކީ ވަކި ގޭޓްވޭ ޕްލެޓްފޯމެކެވެ. އަންނަ HTTP އީވެންޓްތައް ޤަބޫލުކުރުމަށް މިތަނުން އެނޭބަލްކުރޭ؛ ސަބްސްކްރިޕްޝަނަކުން Telegram، Discord، Slack ނުވަތަ އެހެން ޗެނަލަކަށް ފޮނުވާނަމަ މެނުވީ ޗެޓް ޗެނަލްތައް ބޭނުންނުވާނެ.',
    enable: 'webhooks އެނޭބަލްކުރޭ',
    enabling: 'އެނޭބަލްކުރަނީ...',
    enabled: (name: string) => `ފައިޑް: "${name}"`,
    disabled: (name: string) => `ނުހިނގާ: "${name}"`,
    enableRow: 'އެނޭބަލްކުރޭ',
    disableRow: 'ޑިސެބަލްކުރޭ',
    delete: 'ޑިލީޓްކުރޭ',
    deleting: 'ޑިލީޓްކުރަންނަނީ...',
    deleted: 'ވެބްހޫކް ޑިލީޓްކޮށްފި',
    deleteTitle: 'ވެބްހޫކް ޑިލީޓްކުރޭ',
    deleteDescPrefix: 'މިއީ ދާއިމީކޮށް ނަގާލާނެ',
    deleteDescSuffix: '. މިކަން އެނބުރާ ނުލެވޭނެ.',
    deleteFailed: (name: string) => `"${name}" ފުހުކުރަން ނު Możިވުނު`,
    toggleFailed: (name: string) => `"${name}" އަޕްޑޭޓް ކުރަން ނު Możިވުނު`,
    newSubscription: 'އައު ސަބްސްކްރިޕްޝަން',
    restarting: 'ގޭޓްވޭ ރީސްޓާރޓްވަންނަނީ...',
    restartNeeded:
      'ވެބްހޫކްތައް އެނެބްލްކޮށްފި، ނަމަވެސް ރީސީވަރ އޮންލައިންވުމުގެ ކުރިން ގޭޓްވޭ އަދިވެސް ރީސްޓާރޓްކުރަން ޖެހޭނެ.',
    restartGateway: 'ގޭޓްވޭ ރީސްޓާރޓްކުރޭ',
    restartingGateway: 'ރީސްޓާރޓްކުރަންނަނީ...',
    restartFailed: (detail: string) => `Gateway ރީސްޓާޓް ކުރަން ނު Możިވުނު${detail}`,
    enabledRestarting: 'ވެބްހޫކްތައް އެނެބްލްކޮށްފި؛ ގޭޓްވޭ ރީސްޓާރޓްވަންނަނީ...',
    all: '(ހުރިހާ)',
    deliverOnly: 'ފޮނުވަނީ އެކަނި',
    createdTitle: 'ސަބްސްކްރިޕްޝަން އުފެއްދިއްޖެ',
    createdSecretHint: 'ސީކްރެޓް މިހާރު ކޮޕީކުރޭ — އެއީ އެއްފަހަރު އެކަނި ދައްކާނެ.',
    webhookUrl: 'ވެބްހޫކް URL',
    secretOnce: 'ސީކްރެޓް (އެއްފަހަރު ދައްކާނެ)',
    done: 'ނިމިއްޖެ',
    fieldName: 'ނަން',
    fieldNamePlaceholder: 'މިސާލަކަށް github-push',
    fieldDescription: 'ތަފްސީލު',
    fieldDescriptionPlaceholder: 'މި ވެބްހޫކް ކުރާ މަސައްކަތް (އިޚްތިޔާރީ)',
    fieldEvents: 'އިވެންޓްތައް',
    fieldEventsPlaceholder: 'ކޮމާއިން ވަކިކޮށް، ހުރިހާ އެއްޗަށް ހުސްކޮށްލާ',
    fieldSkills: 'ސްކިލްތައް',
    fieldSkillsPlaceholder: 'ކޮމާއިން ވަކިކޮށްފައި ހުންނަ ސްކިލް ނަންތައް (އިޚްތިޔާރީ)',
    fieldDeliver: 'ފޮނުވާނެ ތަން',
    fieldDeliverOnly: 'ޕޭލޯޑް އެކަނި ފޮނުވާ',
    fieldPrompt: 'ޕްރޮމްޕްޓް',
    fieldPromptPlaceholder: 'މި ވެބްހޫކް ފުރުމުން އޭޖެންޓަށް ދޭނެ އިރުޝާދުތައް (އިޚްތިޔާރީ)',
    nameRequired: 'ނަން ބޭނުންވޭ',
    create: 'އުފައްދާ',
    creating: 'އުފައްދަނީ...',
    created: 'އުފެދިއްޖެ',
    createFailed: (detail: string) => `ހަދަން ނު Możިވުނު: ${detail}`,
    copy: 'ކޮޕީ',
    deliverOptions: {
      log: 'ލޮގް',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'އީމެއިލް',
      github_comment: 'GitHub ކޮމެންޓް'
    }
  },
  profiles: {
    close: 'ޕްރޮފައިލްތައް ބަންދުކުރޭ',
    nameHint:
      'ކުދި އަކުރުތައް، ޑިޖިޓްތައް، ހައިފެންތައް، އަދި އަންޑަސްކޯރތައް. ފެށުން ވާނީ އަކުރަކުން ނުވަތަ ޑިޖިޓަކުން.',
    title: 'ޕްރޮފައިލްތައް',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'ޕްރޮފައިލްތައް ހޯދާ...',
    loading: 'ޕްރޮފައިލްތައް ލޯޑްކުރަނީ...',
    newProfile: 'އައު ޕްރޮފައިލް',
    allProfiles: 'ހުރިހާ ޕްރޮފައިލްތައް',
    showAllProfiles: 'ހުރިހާ ޕްރޮފައިލްތައް ދައްކާ',
    switchToProfile: name => `${name} އަށް ބަދަލުކުރޭ`,
    manageProfiles: 'ޕްރޮފައިލްތައް މެނޭޖްކުރޭ…',
    actionsFor: name => `${name} އަށްޓަކާ`,
    color: 'ކުލަ…',
    colorFor: name => `${name} ގެ ކުލަ`,
    setColor: color => `ކުލަ ސެޓްކުރޭ ${color}`,
    autoColor: 'އޮޓޯ',
    noProfiles: 'އަދި ޕްރޮފައިލްތަކެއް ނެތް.',
    selectPrompt: 'ތަފްޞީލް ބައްލަން ޕްރޮފައިލެއް އިޚްތިޔާރުކުރޭ.',
    refresh: 'ޕްރޮފައިލްތައް ރިފްރެޝްކުރޭ',
    refreshing: 'ޕްރޮފައިލްތައް ރިފްރެޝްކުރަނީ',
    default: 'ޑިފޯލްޓް',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'އެންވް',
    defaultBadge: 'ޑިފޯލްޓް',
    rename: 'ނަން ބަދަލުކުރޭ',
    renameMenu: 'ނަން ބަދަލުކުރޭ…',
    editSoul: 'SOUL.md އެޑިޓްކުރޭ…',
    copySetup: 'ސެޓަޕް ކޮޕީކުރޭ',
    copying: 'ކޮޕީކުރަނީ...',
    modelLabel: 'މޮޑެލް',
    skillsLabel: 'ސްކިލްތައް',
    notSet: 'ސެޓް ނުކުރެވިފައި',
    soulDesc: 'މި ޕްރޮފައިލްގައި އެކުލެވިގެންވާ ސިސްޓަމް ޕްރޮމްޕްޓް އަދި ޕާސަނާ އިންސްޓްރަކްޝަންތައް.',
    soulOptional: 'އިޚްތިޔާރީ',
    soulPlaceholder: mode => `މި ޕްރޮފައިލްގެ ސިސްޓަމް ޕްރޮމްޕްޓް / ޕަރސޯނާ.
${mode} ޑިފޯލްޓް ދެމެހެއްޓުމަށް ހުސްކޮށް ދޫކޮށްލާ.`,
    soulPlaceholderCloned: 'ކްލޯންކޮށްފައި',
    soulPlaceholderEmpty: 'ހުސް',
    unsavedChanges: 'ސޭވް ނުކުރެވިފައިވާ ބަދަލުތައް',
    loadingSoul: 'SOUL.md ލޯޑްކުރަނީ...',
    emptySoul: 'ހުސް SOUL.md — ޕާސަނާ ލިޔަން ފަށާ...',
    saving: 'ސޭވްކުރަނީ...',
    saveSoul: 'SOUL.md ސޭވްކުރޭ',
    deleteTitle: 'ޕްރޮފައިލް ޑިލީޓްކުރަންތޯ؟',
    deleteDescPrefix: 'މިކަމުން ޑިލީޓްކުރާނެ',
    deleteDescMid: 'އަދި އޭގެ',
    deleteDescSuffix: 'ޑިރެކްޓަރީ ނަގާނެ. މިކަން އަނބުރާ ނުގެންދެވޭނެ.',
    deleting: 'ފޮހެމުންދަނީ...',
    createDesc: 'ޕްރޮފައިލްތަކަކީ އަމިއްލަ OpenAmer މާހައުލުތައް: ވަކި ކޮންފިގް، ސްކިލްތަކާއި SOUL.md.',
    nameLabel: 'ނަން',
    cloneFrom: 'ކްލޯން ކުރާ ތަން',
    cloneFromNone: 'ނެތް (ހުސް)',
    cloneFromDesc: 'އިޚްތިޔާރުކުރެވިފައިވާ ސޯސް ޕްރޮފައިލުން ކޮންފިގް، ސްކިލްތަކާއި SOUL.md ކޮޕީކުރޭ.',
    cloneFromDefault: 'ޑިފޯލްޓުން ކްލޯންކުރޭ',
    cloneFromDefaultDesc: 'ތިޔަބޭފުޅާގެ ޑިފޯލްޓް ޕްރޮފައިލުން ކޮންފިގް، ސްކިލްތަކާއި SOUL.md ކޮޕީކުރޭ.',
    invalidName: hint => `ނަން ސައްހަ ނޫން. ${hint}`,
    nameRequired: 'ނަން ބޭނުންވޭ.',
    creating: 'އުފައްދަމުންދަނީ...',
    createAction: 'ޕްރޮފައިލް އުފައްދާ',
    renameTitle: 'ޕްރޮފައިލްގެ ނަން ބަދަލުކުރޭ',
    renameDescPrefix: 'ނަން ބަދަލުކުރުމުން ޕްރޮފައިލް ޑިރެކްޓަރީއާއި އެތެރޭގެ ރެޕާ ސްކްރިޕްޓްތައް އަޕްޑޭޓްވާނެ',
    renameDescSuffix: '.',
    newNameLabel: 'އައު ނަން',
    renaming: 'ނަން ބަދަލުކުރަމުންދަނީ...',
    created: 'ޕްރޮފައިލް އުފެދިއްޖެ',
    renamed: 'ޕްރޮފައިލްގެ ނަން ބަދަލުވެއްޖެ',
    deleted: 'ޕްރޮފައިލް ފޮހެވިއްޖެ',
    setupCopied: 'ސެޓަޕް ކޮމާންޑް ކޮޕީވެއްޖެ',
    soulSaved: 'SOUL.md ސޭވް ކުރެވިއްޖެ',
    failedLoad: 'ޕްރޮފައިލްތައް ލޯޑް ކުރަން ނުކުރެވުނު',
    failedDelete: 'ޕްރޮފައިލް ޑިލީޓް ކުރަން ނުކުރެވުނު',
    failedCopy: 'ސެޓަޕް ކޮމާންޑް ކޮޕީ ކުރަން ނުކުރެވުނު',
    failedLoadSoul: 'SOUL.md ލޯޑް ކުރަން ނުކުރެވުނު',
    failedSaveSoul: 'SOUL.md ސޭވް ކުރަން ނުކުރެވުނު',
    failedCreate: 'ޕްރޮފައިލް އުފެއްދުމަށް ނުކުރެވުނު',
    failedRename: 'ޕްރޮފައިލް ނަން ބަދަލުކުރުމަށް ނުކުރެވުނު'
  },
  cron: {
    close: 'ކްރޮން ބަންދުކުރޭ',
    title: 'ޝެޑިއުލްކުރެވިފައިވާ ޖޮބްތައް',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'ކްރޮން ޖޮބްތައް ސަރޗްކުރޭ...',
    loading: 'ކްރޮން ޖޮބްތައް ލޯޑްކުރަނީ...',
    states: {
      enabled: 'އެނެބްލްކުރެވިފައި',
      scheduled: 'ޝެޑިއުލްކުރެވިފައި',
      running: 'ހިންގަމުންދަނީ',
      paused: 'ޕޯސްކުރެވިފައި',
      disabled: 'ޑިސެބްލްކުރެވިފައި',
      error: 'ގޯހެއް',
      completed: 'ނިމިއްޖެ'
    },
    deliveryLabels: {
      local: 'މި ޑެސްކްޓޮޕް',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'އީމެއިލް'
    },
    scheduleLabels: {
      daily: 'ދުވަހުން ދުވަހަށް',
      weekdays: 'ހޯމަ–ހުކުރު',
      weekly: 'ހަފްތާއަކު',
      monthly: 'މަހަކު',
      hourly: 'ގަޑިއިރަކު',
      'every-15-minutes': 'ކޮންމެ 15 މިނެޓަކު',
      custom: 'އަމިއްލަ'
    },
    scheduleHints: {
      daily: 'ކޮންމެ ދުވަހަކު ހެނދުނު 9:00 ގައި',
      weekdays: 'ހޯމަ އިން ހުކުރާ އަށް، ހެނދުނު 9:00 ގައި',
      weekly: 'ކޮންމެ ހޯމަ ދުވަހަކު ހެނދުނު 9:00 ގައި',
      monthly: 'ކޮންމެ މަހަކުގެ ފުރަތަމަ ދުވަހު ހެނދުނު 9:00 ގައި',
      hourly: 'ކޮންމެ ގަޑިއިރެއްގެ ފެށުމުގައި',
      'every-15-minutes': 'ކޮންމެ 15 މިނެޓަކު',
      custom: 'ކްރޮން ސިންޓެކްސް ނުވަތަ އާދައިގެ ބަސް'
    },
    days: {
      '0': 'އާދިއްތަ',
      '1': 'ހޯމަ',
      '2': 'އަންގާރަ',
      '3': 'ބުދަ',
      '4': 'ބުރާސްފަތި',
      '5': 'ހުކުރު',
      '6': 'ހޮނިހިރު',
      '7': 'އާދިއްތަ'
    },
    dayFallback: value => `ދުވަސް ${value}`,
    everyDayAt: time => `ކޮންމެ ދުވަހަކު ${time} ގައި`,
    weekdaysAt: time => `ހަފްތާގެ ދުވަސްތަކު ${time} ގައި`,
    everyDayOfWeekAt: (day, time) => `އެވެރީ ${day} އެޓ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `މޯންލީ އަން ޑޭ ${dayOfMonth} އެޓ ${time}`,
    topOfHour: 'ކޮންމެ ގަޑިއެއްގެ ފުރަތަމަ',
    everyHourAt: minute => `އެވެރީ އައު އެޓ :${minute}`,
    newCron: 'އައު ކްރޮން',
    emptyDescNew:
      'ކްރޮން އެކްސްޕްރެޝަނެއްގެ މައްޗަށް ދުވާނެ ޕްރޮމްޕްޓެއް ސްކެޖްކުރޭ. OpenAmer އެ ދުވާނެ، އަދި ތިޔަ ނެގި ޑެސްޓިނޭޝަނަށް ނަތީޖާ ފޯރުކުރާނެ.',
    emptyDescSearch: 'ފުޅާ ސަރޗް ކުއެރީއެއް އަޒުމަވާ.',
    emptyTitleNew: 'އަދި ސްކެޖްކޮށްފައިވާ ޖޮބްތަކެއް ނެތް',
    emptyTitleSearch: 'މެޗެއް ނެތް',
    last: 'ފަހު:',
    next: 'ދެން:',
    noRuns: 'އަދި ރަންތަކެއް ނެތް',
    manage: 'މެނޭޖް',
    showRuns: 'ރަންތައް ދައްކާ',
    hideRuns: 'ރަންތައް ފޮރުވާ',
    runHistory: 'ރަން ތާރީޚު',
    actionsFor: title => `އަކްޝަންސް ފޮރ ${title}`,
    actionsTitle: 'ކްރޮން ޖޮބްގެ އެކްޝަންތައް',
    resume: 'cron އަލުން ފެށުން',
    pause: 'cron ވަގުތީއަށް ހުއްޓާ',
    resumeTitle: 'އަލުން ފެށުން',
    pauseTitle: 'ވަގުތީއަށް ހުއްޓާ',
    triggerNow: 'މިހާރު ޓްރިގާކުރޭ',
    edit: 'cron އެޑިޓްކުރޭ',
    deleteTitle: 'cron job ނައްތާލަންތޯ؟',
    deleteDescPrefix: 'މިކަމުން ނައްތާލާނެ',
    deleteDescSuffix: 'ދާއިމީކޮށް. އެއީ ވަގުތުން ފަޔަރކުރުން ހުއްޓާނެ.',
    deleting: 'ނައްތަމުންދަނީ...',
    resumed: 'cron އަލުން ފެށިއްޖެ',
    paused: 'cron ވަގުތީއަށް ހުއްޓިއްޖެ',
    triggered: 'cron ޓްރިގާވެއްޖެ',
    deleted: 'cron ނައްތާލެވިއްޖެ',
    created: 'cron ހެދިއްޖެ',
    updated: 'cron އަޕްޑޭޓްވެއްޖެ',
    failedLoad: 'cron job ތައް ލޯޑްކުރުން ނާކާމިޔާބުވި',
    failedUpdate: 'cron job އަޕްޑޭޓްކުރަން ނާކާމިޔާބުވި',
    failedTrigger: 'cron job ޓްރިގާކުރަން ނާކާމިޔާބުވި',
    failedDelete: 'cron job ނައްތާލަން ނާކާމިޔާބުވި',
    failedSave: 'cron ޖޯބް ސޭވް ނުކުރެވުނު',
    editTitle: 'cron ޖޯބް އެޑިޓްކުރޭ',
    createTitle: 'އައު cron ޖޯބް',
    editDesc: 'ޝެޑިއުލް، ޕްރޮމްޕްޓް، ނުވަތަ ފޮނުވާނެ ތަން އަޕްޑޭޓްކުރޭ. ބަދަލުތައް ދެން ރަންވާއިރު ޢަމަލުކުރާނެ.',
    createDesc:
      'ޕްރޮމްޕްޓެއް އޮޓަމެޓިކުން ރަންކުރުމަށް ޝެޑިއުލްކުރޭ. cron ސިންޓެކްސް ނުވަތަ "ކޮންމެ 15 މިނިޓަކު" ފަދަ ތަބީޢީ ޖުމްލައެއް ބޭނުންކުރޭ.',
    nameLabel: 'ނަން',
    namePlaceholder: 'ހެނދުނުގެ ބްރީފިންގ',
    promptLabel: 'ޕްރޮމްޕްޓް',
    promptPlaceholder: 'ނުކިޔާ Slack ތްރެޑްތައް ސާލާއިރުކޮށް، ޓޮޕް 5 އަހަރެންނަށް އީމެއިލްކުރޭ...',
    frequencyLabel: 'ފްރީކުއެންސީ',
    deliverLabel: 'ފޮނުވާނެ ތަން',
    deliverNeedsHomeChannel: 'ފުރަތަމަ ހޯމް ޗެނަލެއް ސެޓްކުރޭ',
    modelLabel: 'މޮޑެލް',
    modelDefault: 'ޑީފޯލްޓް (ގްލޯބަލް މޮޑެލް)',
    customScheduleLabel: 'ކަސްޓަމް ޝެޑިއުލް',
    customPlaceholder: '0 9 * * * ނުވަތަ ހަފްތާގެ ދުވަސްތަކު 9 ގައި',
    customHint: 'cron އިކްސްޕްރެޝަން، ނުވަތަ "ކޮންމެ ގަޑިއަކު" ނުވަތަ "ހަފްތާގެ ދުވަސްތަކު 9 ގައި" ފަދަ ޖުމްލަތައް.',
    optional: 'އިޚްތިޔާރީ',
    promptRequired: 'ޕްރޮމްޕްޓް ބޭނުންވޭ.',
    promptScheduleRequired: 'ޕްރޮމްޕްޓާއި ޝެޑިއުލް ބޭނުންވޭ.',
    scheduleRequired: 'ޝެޑިއުލް ބޭނުންވެއެވެ.',
    scriptOnlyEditHint: 'ސްކްރިޕްޓް އެކަނި ޖޯބް (AI ޕްރޮމްޕްޓެއް ނެތް). ޖޯބް އައިޑީ:',
    saveChanges: 'ބަދަލުތައް ސޭވްކުރޭ',
    createAction: 'cron އުފައްދާ',
    tabs: {
      jobs: 'ޖޯބްތައް',
      blueprints: 'ބްލޫޕްރިންޓްތައް'
    },
    blueprints: {
      tab: 'ބްލޫޕްރިންޓްތައް',
      startFrom: 'ފެށިގެން',
      custom: 'ކަސްޓަމް',
      subtitle: 'ތައްޔާރު އޮޓޮމޭޝަންތައް',
      dialogDesc: 'ތަފްސީލުތައް ފުރުއްވައި ޝެޑިއުލްކުރޭ.',
      scheduleIt: 'ޝެޑިއުލްކުރޭ',
      scheduling: 'ޝެޑިއުލްކުރަނީ...',
      scheduled: 'ބްލޫޕްރިންޓް ޝެޑިއުލްކުރެވިއްޖެ',
      loading: 'ބްލޫޕްރިންޓްތައް ލޯޑްކުރަނީ...',
      failedLoad: 'ބްލޫޕްރިންޓްތައް ލޯޑްކުރަން ނުކުރެވުނު',
      emptyTitle: 'ބްލޫޕްރިންޓްތައް ނެތް',
      emptyDesc: 'މި ބެކްއެންޑްގައި އޮޓޮމޭޝަން ބްލޫޕްރިންޓްތައް ލިބެން ނެތް.'
    },
    runOk: ' ٹھިކަ',
    runFailed: 'ނުސଫަލުވިއެވެ'
  },
  artifacts: {
    search: 'އާޓިފެކްޓްތައް ހޯދާ...',
    refresh: 'އާޓިފެކްޓްތައް ރިފްރެޝްކުރޭ',
    refreshing: 'އާޓިފެކްޓްތައް އަލުން ތާޒާކުރަނީ',
    indexing: 'ފަހުގެ ސެޝަން އާޓިފެކްޓްތައް އިންޑެކްސް ކުރަނީ',
    tabAll: 'ހުރިހާ',
    tabImages: 'ފޮޓޯތައް',
    tabFiles: 'ފައިލްތައް',
    tabLinks: 'ލިންކްތައް',
    noArtifactsTitle: 'އާޓިފެކްޓެއް ނުފެނުނު',
    noArtifactsDesc: 'ސެޝަންތަކުން އުފައްދާ ފޮޓޯތަކާއި ފައިލް ނަތީޖާތައް މިތަނަށް ފެންނާނެ.',
    failedLoad: 'އާޓިފެކްޓްތައް ލޯޑްނުވި',
    openFailed: 'ހުޅުވުން ނާކާމިޔާބުވި',
    itemsImage: 'ފޮޓޯތައް',
    itemsLink: 'ލިންކްތައް',
    itemsFile: 'ފައިލްތައް',
    itemsGeneric: 'އައިޓަމްތައް',
    zero: 'ސުން',
    rangeOf: (start, end, total) => `${start}-${end} ގެ ${total}`,
    goToPage: (itemLabel, page) => `ގޯ ޓޯ ${itemLabel} ޕެއި ގެ ${page}`,
    colTitleLink: 'ލިންކް ސުރުޚީ',
    colTitleFile: 'ނަން',
    colTitleDefault: 'ސުރުޚީ / ނަން',
    colLocationLink: 'ޔޫއާރްއެލް',
    colLocationFile: 'ޕަތް',
    colLocationDefault: 'ތަން',
    colSession: 'ސެޝަން',
    kindImage: 'ފޮޓޯ',
    kindFile: 'ފައިލް',
    kindLink: 'ލިންކް',
    chat: 'ޗެޓް',
    copyUrl: 'URL ކޮޕީކުރޭ',
    copyPath: 'ޕާތް ކޮޕީކުރޭ'
  },
  sidebar: {
    nav: {
      'new-session': 'އައު ސެޝަން',
      skills: 'ކުޅަދާނަކަންތައް',
      messaging: 'މެސެޖް ފޮނުވުން',
      artifacts: 'އާޓިފެކްޓްތައް'
    },
    searchAria: 'ސެޝަންތައް ހޯދާ',
    searchPlaceholder: 'ސެޝަންތައް ހޯދާ…',
    clearSearch: 'ހޯދުން ސާފުކުރޭ',
    noMatch: query => `ނޯ ސެސްޝަންސް މަޓް “${query}”.`,
    results: 'ނަތީޖާތައް',
    pinned: 'ޕިންކުރެވިފައި',
    sessions: 'ސެޝަންތައް',
    cronJobs: 'ކްރޮން ޖޮބްތައް',
    groupAriaGrouped: 'ސެޝަންތައް އެއް ލިސްޓެއްގެ ގޮތުގައި ދައްކާ',
    groupAriaUngrouped: 'ސެޝަންތައް ވޯކްސްޕޭސްއިން ގްރޫޕްކުރޭ',
    showProjects: 'ޕްރޮޖެކްޓްތައް ދައްކާ',
    showSessions: 'ސެޝަންތައް ދައްކާ',
    groupTitleGrouped: 'ސެޝަންތައް ގްރޫޕް ނުކުރޭ',
    groupTitleUngrouped: 'ވޯކްސްޕޭސްއިން ގްރޫޕްކުރޭ',
    allPinned: 'މިތާ ހުރިހާ އެއްޗެއް ޕިންކޮށްފައިވޭ. ރިސެންޓްތަކުގައި ދައްކަން ޗެޓެއް އަނޕިންކުރޭ.',
    shiftClickHint: 'ޕިންކުރަން ޗެޓެއް Shift-ކްލިކްކުރޭ',
    noWorkspace: 'ވޯކްސްޕޭސް ނެތް',
    noProject: 'ޕްރޮޖެކްޓް ނެތް',
    projectEmpty: 'އަދި ސެޝަންތަކެއް ނެތް',
    noSessions: 'އަދި ސެޝަންތަކެއް ނެތް',
    projects: {
      sectionLabel: 'ޕްރޮޖެކްޓްތައް',
      newButton: 'އާ ޕްރޮޖެކްޓް',
      createTitle: 'އާ ޕްރޮޖެކްޓް',
      createDesc: 'ވޯކްސްޕޭސްއަކަށް ނަންދީ އެއް ނުވަތަ ގިނަ ފޯލްޑަރ އިތުރުކުރޭ.',
      renameTitle: 'ޕްރޮޖެކްޓްގެ ނަން ބަދަލުކުރޭ',
      addFolderTitle: 'ފޯލްޑަރ އިތުރުކުރޭ',
      namePlaceholder: 'މިސާލަކަށް Skunkworks',
      foldersLabel: 'ފޯލްޑަރތައް',
      ideaLabel: 'އައިޑިއާ',
      ideaPlaceholder: 'މި ޕްރޮޖެކްޓަކީ ކޮންކަމެއްގެ މައްޗަށްތޯ؟ (IDEA.md އަށް ސޭވްވާ)',
      ideaGenerate: 'އައިޑިއާ އުފައްދާ',
      ideaGenerating: 'އުފައްދަނީ…',
      ideaShuffle: 'ޓެމްޕްލޭޓްތައް އޮޅުވާ',
      noFolders: 'އަދި ފޯލްޑަރެއް ނެތް.',
      addFolder: 'ފޯލްޑަރ އިތުރުކުރޭ',
      primaryBadge: 'މައި',
      removeFolder: 'ނަގާ',
      create: 'އުފައްދާ',
      menu: 'ޕްރޮޖެކްޓް އެކްޝަންތައް',
      menuRename: 'ނަން ބަދަލުކުރޭ',
      menuAppearance: 'ސިފަ',
      noColor: 'ކުލައެއް ނެތް',
      menuAddFolder: 'ފޯލްޑަރ އިތުރުކުރޭ',
      menuSetActive: 'އެކްޓިވް ކުރޭ',
      menuDelete: 'ޑިލީޓްކުރޭ',
      reveal: 'ފޯލްޑަރުގައި ދައްކާ',
      copyPath: 'ޕާތް ކޮޕީކުރޭ',
      removeFromSidebar: 'ސައިޑްބާރުން ފޮރުވާ',
      createFailed: 'ޕްރޮޖެކްޓް އުފައްދަން ނުކުރެވުނު',
      staleBackend:
        'ޕްރޮޖެކްޓްތައް އުފެއްދުމަށް OpenAmer ބެކްއެންޑް އަޕްޑޭޓް ކުރޭ — ތިބާގެ ބެކްއެންޑް މި ޑެސްކްޓޮޕް އެޕްއަށްވުރެ ދުވަސްވެފައިވެއެވެ (ސެޓިންގްސް → އަޕްޑޭޓްސް → ބެކްއެންޑް).',
      deleteConfirm:
        'މިކަމުން ސޭވްކޮށްފައިވާ ޕްރޮޖެކްޓް OpenAmer އިން ނަގާނެއެވެ. ފައިލްތަކާއި ގިޓް ރެޕޯތަކާއި ވޯކްޓްރީތައް ބަދަލެއް ނުވާނެއެވެ.',
      startWork: 'އައު ވޯކްޓްރީ',
      newWorktreeTitle: 'އައު ވޯކްޓްރީ',
      newWorktreeDesc: 'މި ވޯކްޓްރީއަށް ބްރާންޗުގެ ނަން ދޭށެވެ.',
      branchPlaceholder: 'މިސާލަކަށް my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ބްރާންޗުތައް ހޯދާ…',
      baseBranchNone: 'ބްރާންޗެއް ނުފެނުނެވެ',
      startWorkFailed: 'ވޯކްޓްރީ އުފެއްދޭގޮތެއް ނުވިއެވެ.',
      convertBranch: 'ބްރާންޗެއް ކޮންވާޓް ކުރޭ…',
      convertBranchTitle: 'ބްރާންޗެއް ކޮންވާޓް ކުރޭ',
      convertBranchDesc: 'ޗެކްއައުޓް ކުރެވިފައިވާ ބްރާންޗުތައް ހުޅުވާ، ނުވަތަ ހުސް ބްރާންޗަކަށް ވޯކްޓްރީއެއް އުފެއްދޭ.',
      convertBranchPlaceholder: 'ބްރާންޗުތައް ހޯދާ…',
      convertBranchInstead: 'މިހާރު އޮތް ބްރާންޗެއް ކޮންވާޓް ކުރޭ',
      branchOpenExisting: 'ހުޅުވާ',
      branchSwitchHome: 'ހޯމަށް ސްވިޗްކުރޭ',
      branchCreateWorktree: 'އައު ވޯކްޓްރީ',
      branchesLoading: 'ބްރާންޗުތައް ލޯޑްވަނީ…',
      noBranches: 'ބްރާންޗެއް ނުފެނުނެވެ',
      removeWorktree: 'ވޯކްޓްރީ ނަގާ',
      removeWorktreeFailed: 'ވޯކްޓްރީ ނަގައިނުލެވުނު (ކޮމިޓް ނުކުރެވިފައިވާ ބަދަލުތައް؟)',
      removeWorktreeConfirm:
        'git އިން ނަގާ (ވޯކްޓްރީ ޑައިރެކްޓަރީ ޑިލީޓްކުރޭ؛ ބްރާންޗް ދެމިއޮންނާނެ)، ނުވަތަ ސައިޑްބާރުން ލޭން ފޮރުވާ އަދި ވޯކްޓްރީ ޑިސްކުގައި ދޫކޮށްލާ.',
      removeWorktreeDirty:
        'މި ވޯކްޓްރީގައި ކޮމިޓް ނުކުރެވިފައިވާ ބަދަލުތަކެއް ހުރެއެވެ. ބާރުކޮށް ނަގާ (އެ ބަދަލުތައް ދޫކޮށްލައެވެ)، ނުވަތަ ލޭން ފޮރުވާ އަދި ޑިސްކުގައި ބަހައްޓާ.',
      forceRemove: 'ބާރުކޮށް ނަގާ',
      enter: label => `އޮޕެނ ${label}`,
      reorder: label => `ރީއޯޑަރ ${label}`,
      toggle: label => `${label} ސެޝަންތައް ޓޮގަލްކުރޭ`,
      back: 'ހުރިހާ ޕްރޮޖެކްޓްތައް'
    },
    newSessionIn: label => `${label} ގައި އައު ސެޝަނެއް`,
    showMoreIn: (count, label) => `${count} އިތުރު ${label} ގައި ދައްކާ`,
    loading: 'ލޯޑްވަނީ…',
    loadMore: 'އިތުރަށް ލޯޑްކުރޭ',
    loadCount: step => `${step} އިތުރު ލޯޑްކުރޭ`,
    row: {
      pin: 'ޕިންކުރޭ',
      unpin: 'ޕިން ނުކުރޭ',
      copyId: 'އައިޑީ ކޮޕީކުރޭ',
      export: 'އެކްސްޕޯޓްކުރޭ',
      branchFrom: 'ބްރާންޗް',
      rename: 'ނަން ބަދަލުކުރޭ',
      archive: 'އާކައިވްކުރޭ',
      newWindow: 'އައު ވިންޑޯ',
      hideTabBar: 'ޓެބް ބާރ ފޮރުވާ',
      openInNewTab: 'އައު ޓެބެއްގައި ހުޅުވާ',
      openInSplit: 'ސްޕްލިޓްގައި ހުޅުވާ',
      copyIdFailed: 'ސެޝަން އައިޑީ ކޮޕީ ނުކުރެވުނު',
      actionsFor: title => `${title} އަށް އެކްޝަންތައް`,
      sessionActions: 'ސެޝަން އެކްޝަންތައް',
      sessionRunning: 'ސެޝަން ހިނގަމުންދަނީ',
      needsInput: 'ތިބާގެ އިންޕުޓް ބޭނުންވޭ',
      waitingForAnswer: 'ތިބާގެ ޖަވާބަށް އިންތިޒާރުކުރަމުންދަނީ',
      finishedUnread: 'ނިމިއްޖެ — ނުކިޔާ',
      backgroundRunning: 'ބެކްގްރައުންޑް މަސައްކަތް ހިނގަމުންދަނީ',
      handoffOrigin: platform => `${platform} އިން ހަވާލުކުރެވިފައި`,
      ownedByProfile: profile => `ޕްރޮފައިލް: ${profile}`,
      renamed: 'ނަން ބަދަލުކުރެވިއްޖެ',
      renameFailed: 'ނަން ބަދަލުކުރުން ނާކާމިޔާބުވެއްޖެ',
      renameTitle: 'ސެޝަނަށް ނަން ބަދަލުކުރޭ',
      renameDesc: 'މި ޗެޓަށް ހަނދާންކޮށްދޭ ސުރުޚީއެއް ދޭ. ހުސްކުރަން ދޫކޮށްލާ.',
      untitledPlaceholder: 'ސުރުޚީނެތް ސެޝަން',
      untitledChat: id => `ޗެޓް ${id}`,
      ageNow: 'މިހާރު',
      ageDay: 'ދ',
      ageHour: 'ގ',
      ageMin: 'މ'
    },
    dateDivider: {
      today: 'މިއަދު ކުރިން',
      yesterday: 'އިއްޔެ',
      thisWeek: 'މި ހަފްތާގެ ކުރިން',
      lastWeek: 'ފާއިތުވި ހަފްތާ',
      thisMonth: 'މި މަހުގެ ކުރިން'
    }
  },
  composer: {
    message: 'މެސެޖް',
    wakingProfile: profile => `${profile} ހޭލަނީ…`,
    placeholderStarting: 'OpenAmer ފެށެމުންދަނީ...',
    placeholderReconnecting: 'OpenAmer އަށް އަލުން ގުޅެމުންދަނީ…',
    placeholderFollowUp: 'ފަހު މެސެޖް ފޮނުވާ',
    newSessionPlaceholders: [
      'އަހަރެމެން ބިނާކުރަނީ ކޮބައި؟',
      'OpenAmer އަށް ޓަސްކެއް ދޭ',
      'ތިބާގެ ހިތުގައި މިވަނީ ކޮބައި؟',
      'ތިބާއަށް ބޭނުންވާ ކަން ބަޔާން ކުރޭ',
      'އަހަރެމެން ކޮން ކަމެއް ފަށަންވީ؟',
      'އެންމެ ކޮންމެ ކަމެއްވެސް އަހާލާ',
      'މަޤްސަދަކުން ފަށާ'
    ],
    followUpPlaceholders: [
      'އިތުރު ފަހުގެ ސުވާލެއް ފޮނުވާ',
      'އިތުރު ސިޔާޤެއް އިތުރުކުރޭ',
      'އެދުން އިތުރަށް ސާފުކުރޭ',
      'ދެން ކޮބާ؟',
      'މިކަން ކުރިއަށް ގެންދޭ',
      'އިތުރަށް ކުރިއަށް ގެންދޭ',
      'އެޑިޓް ކުރޭ ނުވަތަ ކުރިއަށް ދޭ'
    ],
    startVoice: 'އަޑު ވާހަކަދައްކަ ފެށޭ',
    queueMessage: 'މެސެޖް ސަފަށް ލޭ',
    steer: 'މި ރަން ދިމާކުރޭ',
    stop: 'ހުއްޓާ',
    send: 'ފޮނުވާ',
    speaking: 'ވާހަކަދައްކަމުންދަނީ',
    transcribing: 'ލިޔުމަށް ބަދަލުކުރަމުންދަނީ',
    thinking: 'ފިކުރުކުރަމުންދަނީ',
    muted: 'މައިކް ބަންދު',
    listening: 'އަޑުއަހަމުންދަނީ',
    muteMic: 'މައިކް ބަންދުކުރޭ',
    unmuteMic: 'މައިކް ހުޅުވާ',
    stopListening: 'އަޑުއަހަން ހުއްޓައި ފޮނުވާ',
    stopShort: 'ހުއްޓާ',
    endConversation: 'އަޑު ވާހަކަދައްކަ ނިންމާ',
    endShort: 'ނިންމާ',
    stopDictation: 'އަޑުން ލިޔުން ހުއްޓާ',
    transcribingDictation: 'ދިކްޓޭޝަން ޓްރެންސްކްރިބިންގައި',
    voiceDictation: 'އިސްގައްމަށް ދިކްޓޭޝަން',
    speakReplies: 'މުޖަބްޔާތުގައި އުޠަށް ވައިކޮޅުގައި',
    stopSpeakingReplies: 'މުޖަބްޔާތުގައި ވައިކޮޅުގައި ފެވައިވާ',
    lookupLoading: 'ވައިގަޑިއިގައި…',
    lookupNoMatches: 'މުކުގައި ނެވަންގައި.',
    lookupTry: 'މަޢައްކަށް ވައިގަޑައި',
    lookupOr: 'ކަން',
    commonCommands: 'މިއަޒްވައިގަތުގައި ކޮމެންޑުގައި',
    hotkeys: 'ހޮޓްކެއިޒް',
    helpFooter: 'ފުލް ޕެނޭލް ފަތަށް ވައިގަޑައި · ބޭކްސްޕޭޝް މަޢައްކަށް ފެވައިވާ',
    commandDescs: {
      '/help': 'ކޮމެންޑުގައިގައި ހުޅެއްވައި ލިސްޓު + ހޮޓްކެއިޒް',
      '/clear': 'ނައުވައި ސޭޝަން ކަށް ވައިގަޑައި',
      '/resume': 'އެންސްރީމަށް ސޭޝަން މިނިވައިވާ',
      '/details': 'ޓްރެންސްކްރިޕްޓް ތަފިލަތް ލެވެލް ކޮންޓްރޮލް ކަށް',
      '/copy': 'ތްރަކީބުގައި ކަން އަށް އެސިސްޓެންޓް މެސޭޖް ކޮޕީ ކަށް',
      '/quit': 'ފެވައިވާ openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'ފައިލްސް, ފޮބްޑަރްސް, އެއްސީއެލްސް, ޖިޓް ރޭފެރެންގައި',
      'composer.slash': 'ސްލަޝް ކޮމެންޑު ޕެލޭޓް',
      'composer.help': 'ތެރިކަށް ކުރަށް ހެލްޕް (ޑިލެޓް ކަށް ފެވައިވާ)',
      'composer.sendNewline': 'އައިގަތް · Shift+Enter ނިވް ލިން ކަން',
      'composer.sendQueued': 'އައިގަތް އެމްބައްވައި ކުރިއްވައިގަތީ ތަން',
      'keybinds.openPanel': 'އައްވަން ކެއިބޯޓް ޝްކޯޓްކަޓްސް',
      'composer.cancel': 'ޕޮޕޯވަރް މައިލައް · ރަން މައިލައް',
      'composer.history': 'ޕޮޕޯވަރް / ޓަރިކޮޓްރީ ސިކްލް'
    },
    attachUrlTitle: 'URL އެއްވައިގަތް',
    attachUrlDesc: 'OpenAmer ޕޭޒް ފޭޓްޗް ކުރި އެމްބައްވައިގަތީ ކަންޓެކްޝަން ކަން ތަން ކަން',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'އައްވަން URL އެއްވައިގަތް, މިސްލް',
    attach: 'އެއްވައިގަތް',
    queued: count => `${count} ސަފުގައި`,
    queuedPaused: count => `${count} ސަފުގައި — މަޑުޖެހިފައި`,
    attachmentOnly: 'އެއްވައިގަތީ ފެންއެވެ ތަން',
    emptyTurn: 'ކަށްވައި ތަން',
    attachments: count => `${count} އެޓަޗްމަންޓް${count === 1 ? '' : 's'}`,
    editingInComposer: 'ކޮމްޗްޞަރަށް އެޑިޓިންގައިގަތް',
    editingQueuedInComposer: 'ކޮމްޗްޞަރަށް ކުރިއްވައިގަތީ ތަން އެޑިޓިންގައިގަތް',
    queueEdit: 'އެޑިޓް',
    queueSendNext: 'އެމްބައްވައި',
    queueSend: 'އައިގަތް',
    queueDelete: 'މަހައްކުރައިގަތް',
    queueResume: 'މަރުމްވައިގަތް',
    queueResumeTip: 'ޕޯޒް ކަން މައިލައް ކަން — ކުރިއްވައިގަތުން އައިގަތް މަރުމްވައިގަތް',
    queueStuckTitle: 'ކުއްވައި ކަށީ މެސޭޖް ސެންޓް ނަށް',
    queueStuckBody:
      'ކުއްވައި ކަށީ ޓަރްން ސެންޓް ކަށް މިނިވަޑައިވެރިންތަކަށް. މީނި ކުއްވައިގައި ކަށް — މަރިކަލަށް ސެންޓް ކަށް ކަފިގައި.',
    previewUnavailable: 'ޕްރެވިއޫ މިނިވަޑައިވައި',
    previewLabel: label => `ޕްރިވިއު ${label}`,
    couldNotPreview: label => `ޕްރިވިއު ނުކުރެވުނު ${label}`,
    removeAttachment: label => `ނަގާލާ ${label}`,
    dictating: 'ދިކްޓޭޓިންގައި',
    preparingAudio: 'އޯޑިއޯ މައިގަން ކަށް',
    speakingResponse: 'މިނިވަޑައިވައި ކަށީ މަރުމަތީ',
    readingAloud: 'އުޠަށް ވަންނަން',
    themeSuggestions: 'ޑެސްކްޓޮޕް ތީމް މަރުމަތީގައި',
    noMatchingThemes: 'ތީމް މިލިކަށް ނަށް.',
    themeTryPre: 'ކަފިގައި',
    themeTryPost: '.',
    attachLabel: 'ޖަންވައިވައި',
    files: 'ފައިލްސް…',
    folder: 'ފޮލްޑަރް…',
    images: 'އިމޭޖްސް…',
    pasteImage: 'އިމޭޖް ޖައްސައިވި',
    url: 'ޔޫއާރްއެލް…',
    promptSnippets: 'ޕްރޮމ޵ްޓް ސްނިޕެޓްސް…',
    tipPre: 'އެއްސައްޕް: ޓައިޕް',
    tipPost: 'ފައިލްގެ އިންލާއިން ރެފެރެންސް ކުރައްވައިވަސް.',
    snippetsTitle: 'ޕްރޮމްޕްޓް ސްނިޕެޓްތައް',
    snippetsDesc: 'ކޮމްޕޯޒަރަށް ލެވޭނެ ސްޓާޓަރ ޕްރޮމްޕްޓެއް ނަންގަވާ.',
    dropFiles: 'އެޓޭޗް ކުރުމަށް ފައިލްތައް ދޫކުރޭ',
    dropSession: 'މި ޗެޓް ލިންކްކުރުމަށް ދޫކުރޭ',
    snippets: {
      codeReview: {
        label: 'ކޯޑް ރިވިއު',
        description: 'މި ބަދަލު އޮޑިޓްކޮށް، ރީގްރެޝަންތައް، ދޫކޮށްލެވިފައިވާ އެޖްތައް، އަދި ނެތް ޓެސްޓްތައް ބައްލަވާ.',
        text: 'މިކަން ރިވިއުކުރައްވާ: ބަގްތައް، ރީގްރެޝަންތައް، އަދި ނެތް ޓެސްޓްތައް.'
      },
      implementationPlan: {
        label: 'އިމްޕްލިމެންޓޭޝަން ޕްލޭން',
        description: 'ކޯޑަށް އަތްލައްވަންކުރިން އެޕްރޯޗެއް ބަޔާންކުރައްވާ، ޑިފް ފޯކަސްކޮށް ބެހެއްޓުމަށް.',
        text: 'ކޯޑަށް ބަދަލުގެންނަންކުރިން ކުރު އިމްޕްލިމެންޓޭޝަން ޕްލޭނެއް ހަދައްވާ.'
      },
      explainThis: {
        label: 'މިކަން ބަޔާންކުރައްވާ',
        description: 'ނަންގަވާފައިވާ ކޯޑް މަސައްކަތްކުރާގޮތް ބަޔާންކޮށް، މުހިންމު ފައިލްތަކަށް ލިންކްކުރައްވާ.',
        text: 'މިކަން މަސައްކަތްކުރާގޮތް ބަޔާންކޮށް، މުހިންމު ފައިލްތަކަށް އިޝާރާތްކުރައްވާ.'
      }
    },
    promptLab: {
      title: 'ޕްރޮޕްޓ ލަބ',
      description: 'ސާރޗް ކުރުން، ތާމިވަރުން ބަރޗް، ނުވަން މުން ޕްރޮޕްޓތައި ރައިނުކުރުވުން.',
      searchPlaceholder: 'ޕްރޮޕްޓތައި ލިބާރުން',
      saved: 'ރައިނުކުރުކުރުން ޕްރޮޕްޓތައި',
      savedEmpty: 'އަށް ރައިނުކުރުކުރުން ޕްރޮޕްޓތައި ނުވަން',
      topicsTitle: 'ތާމިވަރތައި',
      showLess: 'މަށް ތަން ދުން',
      showMore: 'އިތައި ދުން',
      filterAll: 'ހުރުމަށް',
      filterCore: 'OpenAmer',
      filterOwn: 'މުން',
      empty: 'ޕްރޮޕްޓގެ ބަރޗް ނުވަން',
      emptyHint: 'އެއް ތާމިވަރުން ބަރޗް ނުވަން، ނުވަން ސާރޗް ސާފުން.',
      newPrompt: 'ނުވަން ޕްރޮޕްޓ',
      newPromptTitle: 'ޙަވިލް',
      newPromptBody: '[ޕލްލެހޯލްސާރސާރތައި] ޕްރޮޕްޓ ނިމްޓް',
      savePrompt: 'ޕްރޮޕްޓ ރައިނުކުރުވުން',
      cancelPrompt: 'ބައިލް',
      bookmark: 'ޕްރޮޕްޓ ބުމްމޯކް',
      unsavePrompt: 'ބުމްމޯކް ނިމްނުން',
      removePrompt: 'ޕްރޮޕްޓ ޑިލްޓުން',
      suggestedByCore: 'OpenAmer ފައިދުން ތައިމައިން',
      createdByYou: 'ތިޔައި ބައިނުކުރުކުރުން',
      insertHint: 'ޕްރޮޕްޓގެ ނުވަން ނިމްޓް ކޮމްޕުރުން އެއް ޑިވައިނުން',
      topics: {
        analyze: 'ޗެންލައިޒުން',
        ask: 'އެހޭ',
        assist: 'އެހީވެދޭ',
        followUp: 'ފޮލޯއަޕް',
        code: 'ކޯޑް',
        create: 'ހަދާ',
        edit: 'އެޑިޓް',
        learn: 'ދަސްކުރޭ',
        optimize: 'އޮޕްޓިމައިޒް',
        personalize: 'ޕަސޯނަލިޔާއިން',
        prepare: 'ޕްރޭޕޭރް',
        troubleshoot: 'ބަވްލޫސްޓްރޫއުން'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI ދަވުން އެކުރްކަން ބަވުން އެކުރްކަން ބާރާރު [purpose] ނަނެއިން ބަވުން އެކުރްކަން ބާރާރު: ޖުންތަކު، ނަނެއިން ނުމަނެއިން، އަނަނަން މަށް ބާރާރު ކޮށްނަނެއިން ބަވުން އެކުރްކަން ބާރާރު.',
          title: 'AI އެކުރްކަން ބަވުން އެކުރްކަން ބާރާރު'
        },
        'compare-options': {
          body: '[Option A] އަނަނަން [Option B] އަނަނަން [project] ނަނެއިން ޖުންތަކު އަނަނަން ބަވުން އެކުރްކަން ބާރާރު، ފަހުން އެކުރްކަން ބާރާރު އަނަނަން އެއްނަނެއިން ސަރިނަން ބަވުން އެކުރްކަން ބާރާރު.',
          title: 'A އަނަނަން B އަނަނަން ބަވުން އެކުރްކަން ބާރާރު'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] ދަނަން ބަވުން އެކުރްކަން ބާރާރު، އަނަނަން އެއްނަނެއިން ސަރިނަން ބަވުން އެކުރްކަން ބާރާރު.',
          title: 'ގަތްކުރި ކinerja އަލުން ބަލާ'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'ޓޫލްތަކުގެ ތަފާތުތައް ހުލަސާ ކުރޭ'
        },
        'root-cause': {
          body: '[symptom] އެނަލައިޒްކޮށް އަސްލު ސަބަބާއި ސައިޑް އިފެކްޓް ވަކިކުރޭ. ކޮންމެ ހައިޕޮތިސިސްއަކަށް އެއީ ખોއްވާކަން and ސާބިތުކުރާނެ ޗެކް ނަންޖަހާލާ.',
          title: 'ސަބަބާއި އަސަރު ވަކިކުރޭ'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'ޑިކްލެއިމެއް މިންގަނޑަކަށް ބަދަލުކުރޭ'
        },
        'clarify-scope': {
          body: '[task] އަމަލީކުރުމުގެ ކުރިން، ޑިޒައިން ބަދަލުކުރާނެ އެންމެ މުހިންމު ޖަވާބުތައްရޭނެ ފަސް ސުވާލެއް އަހާ',
          title: 'ހަދަން ފެށުމުގެ ކުރިން ސާފުކުރޭ'
        },
        'challenge-assumptions': {
          body: '[area] އާ ބެހޭގޮތުން މި ޕްލޭންގައި ހުރި ހުރިހާ އެސަމްޕްޝަނެއް ލިސްޓް ކުރޭ. ކޮންތަކެތި ވަރިފައިކުރެވިފައި ހުރި and ކޮންތަކެތި ހީކުރެވޭކަން ފާހަގަކުރޭ.',
          title: ' ފެހިނުވާ އެސຳޕްޝަންތައް ހާމަކުރޭ'
        },
        'whats-missing': {
          body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
          title: 'ރަނގަޅުކުރަން އަދިވެސް ހުރި 것ތައް'
        },
        'decision-record': {
          body: '[decision] އަށް ކުރު ޑިސިޝަން ރެކޯޑެއް ލިޔޭ: ކޮންޓެކްސްޓް، cân consideración ކުރި އޮޕްޝަންތައް، ఎކުތީ، ނަތީޖާ، and އެއީ ރިވާސް ކުރާނެ ގޮތް.',
          title: 'ޑިސިޝަން ރެކޯޑެއް ލިޔޭ'
        },
        'second-opinion': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Get a second opinion'
        },
        'plan-my-day': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'މަގޭ ދުވަސް ޕްލޭން ކުރޭ'
        },
        'summarize-thread': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'މި ސްރެޑް ހުލަސާ ކުރޭ'
        },
        'draft-reply': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ރިޕްލަޔެއް ޑްރާފްޓް ކުރޭ'
        },
        checklist: {
          body: '[goal] އަކީ އޯޑަރކުރެވިފައި ހުރި ޗެކްލިސްޓަކަށް ބަދަލުކުރޭ، ކޮންމެ އައިޓަމަކަށްވެސް ވަރިފިކޭޝަން ފިޔަވަހެއް ހިމަނާ، އެގޮތުން އެވިޑެންސް ނެތި އެއްޗެއް ފުރިހަމަކުރިކަމަށް މާކް ނުކުރެވޭ.',
          title: 'މިއީ ޗެކްލިސްޓަކަށް ބަދަލުކުރޭ'
        },
        'meeting-notes': {
          body: 'މި ނޯޓްތައް އޯނަރ and ނެކްސްޓް ސްޓެޕް ހިމަނާ އެކްޝަން އައިޓަމްތަކަށް ބަދަލުކުރޭ، އަދި އަދިވެސް ނުނިމި ހުރި 것ތައް ލިސްޓް ކުރޭ.',
          title: 'ނޯޓްތަކުން އެކްޝަން އައިޓަމްތަކަށް'
        },
        'resume-work': {
          body: 'Read the current state of this project and tell me exactly where we stopped, what is verified, and the single next step.',
          title: 'ހުއްތި 곳ުން ފެށޭ'
        },
        'find-open-todos': {
          body: 'މި ޕްރޮޖެކްޓުން TODO, FIXME and ބައިދިމާކުރެވިފައިވާ ކޯޑް ޕޭތްތައް ހޯދާ، އަދި އެއީ ހުއްޓާލައިފި ނަމަ އަންނާ ރިސްކަށް ބަލާލައި ރޭންކް ކުރޭ.',
          title: 'ހުޅުވާލާފައިވާ ތަންތަން ހޯލާ'
        },
        'recap-session': {
          body: '[topic] އާ ގުޅިގެން އެންމެ ފަހު ސެޝަން ރެކެޕް ކުރޭ: ޑިސްކްގައި ބަދަލުވި ތަކެތި، ދައުވާކުރި ތަކެތި، އަދި އަދި ސާބިތުކުރަންޖެހޭ ތަކެތި.',
          title: 'ފަހު ސެޝަން ރެކެޕް ކުރޭ'
        },
        'catch-up-changes': {
          body: '[date or commit] އިން ފެށިގެން މި ރިޕޯގައި ބަދަލުވި ތަކެތި ދައްކާ، އަދި ބަހަވްޔަރ ބަދަލުތަކާއި ރީފެކްޓަރ އަދި ފޯމެޓިންގ ވަކިކުރޭ.',
          title: 'ބަދަލުތަކަށް އަޕްޑޭޓްވާ'
        },
        'restore-context': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'މަގޭ ކޮންޓެކްސްޓް ރިސްޓޯ ކުރޭ'
        },
        'code-review': {
          body: 'މިހާރުގެ ބަދަލުތަކުގައި ރިގްރެޝަން، ލިބިގެންދިމާވި އެޖް ކޭސްތަކާއި މަދުވި ޓެސްޓްތައް ރިވިއު ކުރޭ. ފައިލާއި ލައިން ނަންވާލައި، ސިቨރިޓީއާ ހިމާލާ ރިޕޯޓް ކުރޭ.',
          title: 'ކޯޑު ރިވިއު'
        },
        'implementation-plan': {
          body: 'ކޯޑަށް އަތުލުމުގެ ކުރިން ކުރު އިންޕްލިމެންޓޭޝަން ޕްލޭންއެއް ލިޔޭ: ފައިލްތައް، ބަދަލުކުރާ ތަރުތީބު، ރިސްކްތަކާއި، ކޮންމެ ހಂತެއް ވެރިފައިކުރާނެ ގޮތް.',
          title: 'އިންޕްލިމެންޓޭޝަން ޕްލޭން'
        },
        'explain-this': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'write-tests': {
          body: 'މި ބަދަލުގައި މަދުވި ޓެސްޓްތައް ލިޔޭ، ފިކްކުރުމުގެ ކުރިން ފެއިލްވާ ޓެސްޓެއް ހިމަނައިގެން. އެކަން ހިންގާပြီး އައުޓްޕުޓް ދައްކާ',
          title: 'މަދުވި ޓެސްޓްތައް ލިޔޭ'
        },
        'find-bug': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ބަގް ހޯލާ'
        },
        'tighten-diff': {
          body: 'މި ބަދަލުތައް، މައްސަލަ ހައްލުކުރާ އެންމެ ކުޑަ ޑިފްއަކަށް လഘުކުރޭ. ކޮންކަން ނުހިމަނާނެކަން އަދި ސަބަބު ލިސްޓް ކުރޭ.',
          title: 'ޑިފް ކުޑަކުރޭ'
        },
        'scaffold-feature': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        },
        'write-readme': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'README ލިޔޭ'
        },
        'api-endpoint': {
          body: '[resource] އަށް އެންޑްޕޮއިންޓެއް އިތުރުކުރޭ: ރޫޓް، ቫލިޑޭޝަން، އެރަރ ކޭސް and ކޮންމެ ކޭސަކަށް ޓެސްޓެއް. ހުރި ޕެޓަރަންތަކަށް އަމަލް ކުރޭ.',
          title: 'އެންޑްޕޮއިންޓެއް އިތުރުކުރޭ'
        },
        'ui-component': {
          body: 'ހުރި ޕްރިމިޓިވްސްތަކުން [component] ބިލްޑް ކުރޭ: ލޯޑިންގ، އެމްޕްޓީ، އެރަރ and ފੁੱލް ސްޓޭޓްތައް، އަދި ކީބޯޑް އެކްސެސް.',
          title: 'ޔޫއައި ކޮމްޕޯނެންޓެއް ބިނާކުރޭ'
        },
        'sample-data': {
          body: '[entity] އަށް ޙަޤީޤީކޮށް ހީވާ ސާމްޕަލް ޑޭޓާ އުފައްދާ: ޔޫއައިއަށް ދެމިހުރެވޭނެ އެޖް ކޭސްތައް ފާޅުކުރާ 20 ރޯ.',
          title: 'ސާމްޕަލް ޑޭޓާ އުފައްދާ'
        },
        'rename-across': {
          body: 'ބޭނުންކުރާ ހުރިހާ ތަނެއްގައި [old name] އިން [new name] އަށް ނަން ބަދަލުކުރޭ، ޓެސްޓް، ޑޮކްސް އަދި ކޮންފިގް ހިމެނޭގޮތަށް. އެޑިޓްކުރުމުގެ ކުރިން ލިސްޓް ދައްކާ.',
          title: 'ކޯޑްބޭސްގައި ނަން ބަދަލުކުރޭ'
        },
        'extract-function': {
          body: '[block] ނަންދީ ފަންކްޝަނަކަށް ނަގާ، ޓެސްޓަކާ އެކު. ސުލޫކު އެއްގޮތަށް ބަހައްޓާ އަދި ނަން ރަނގަޅީ ކީއްވެގެންކަން ބުނޭ.',
          title: 'ފަންކްޝަނެއް ނަގާ'
        },
        'migrate-api': {
          body: '[call site] [new API] އަށް ބަދަލުކުރޭ. ކޮންމެ ސުލޫކު ތަފާތަކެއް ލިސްޓްކުރޭ އަދި ކޮންމެ އެއްޗަކަށް ޓެސްޓަކުން ނިވަރުކުރޭ.',
          title: 'އައު API އަށް ބަދަލުކުރޭ'
        },
        'update-deps': {
          body: '[dependency] އެންމެ އައު ކޮމްޕެޓިބަލް ވަރޝަނަށް އަޕްޑޭޓްކުރޭ، ޗެކްތައް ދައުރުކުރޭ، އަދި އޭގެ ފަރުވާކުރި ޑިފް އާއެކު ކަންތައް ހަލާކުވިގޮތް ރިޕޯޓްކުރޭ.',
          title: 'ޑިޕެންޑެންސީތައް އަޕްޑޭޓްކުރޭ'
        },
        'format-pass': {
          body: '[path] ގައި ފޯމެޓަރ ވަކި ކޮމިޓެކްގެ ގޮތުގައި ދައުރުކުރޭ، ދެން އަންނަ ޙަޤީޤީ ބަދަލު ކިޔަން ފަސޭހަވާނެގޮތަށް. ޑިފް އެއީ ހަމައެކަނި ފޯމެޓިންގކަން ސާބިތުކުރޭ.',
          title: 'ފޯމެޓަރ-އޯންލީ ޕާސް'
        },
        'tour-codebase': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ކޯޑްބޭސް ޓޫރް'
        },
        'teach-concept': {
          body: '[related thing] އާ ބެހޭގޮތުން އަހަރެމެން ދަންނަވާ ކަންތައްތަކުން ފެށިގެން [concept] އުނގަންނާ، އެކި ވަރކްޑް އެގްޒާމްޕަލެއް and އެކި ޓްރެޕެއް ހިމަނާ.',
          title: 'މަގްޒޫލް ހަދާލާ'
        },
        'trace-dataflow': {
          body: '[value] ސިސްޓަމަށް ވަދެގެން ސްޓޯރުވެ، ރެންޑަރްވާނިކަމުގެ ތަފްސީލު ދީލާ. ކޮންމެ ހިސާބެއްގައިވާ ފައިލާއި ފަންކްޝަންގެ ނަން ހިމަނާލާ',
          title: 'ޑޭޓާ ފްލޯޓް ޓްރޭސް ކުރާ'
        },
        'quiz-me': {
          body: '[topic] އަށް ބިނާކޮށް، އުނިވާ ސުވާލުތަކަށް ޖަވާބު ދީފަހު ތަފްސީލު ކިޔައިދޭ ފަދަ، އުނިވާން އުނިވާ ފަސް ސުވާލެއްގެ ކުއިޒެއް ހަދާ',
          title: 'ކުއިޒެއް ހަދާ'
        },
        'reading-list': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ލިސްޓެއް ތައްޔާރުކުރާ'
        },
        'profile-hotpath': {
          body: '[path or function] ޕްރޮފައިލްކޮށް، އެންމެ ބޮޑަށް ހޭދަވާ ތިލަ ކަންތައް ނަންބަރުތަކާއެކު ދީލާ. މިންވަލު ހަމަވާން ހިމަނާލާ',
          title: 'ހޮޓް ޕޭތް ޕްރޮފައިލްކުރާ'
        },
        'reduce-tokens': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ޓޯކަން ހޭދަ လျຸດްކުރާ'
        },
        'cache-plan': {
          body: '[call] އަށް ކޭޝް ޑިޒައިންކުރާ: ކީ، އިންވެލިޑޭޝަން، ސްޓޭލްނެސް ރިސްކާއި، ސްޓޭލް ރީޑް ނުވާނެކަން ސާބިތުކުރާ ޓެސްޓް ހަދާ',
          title: 'ކޭޝ އަވައު ބަން'
        },
        'query-tuning': {
          body: '[query] ނުވައި ބޭނުގެ ބަން، ޕްލެން އަށް ފައި ޕައި ބަން. ޕްލެން ބަން ނުވައިނުން ބަން، އެއް ބާރުވާއި މަށް.',
          title: 'ޕްލެން ވައިމުން'
        },
        'bundle-size': {
          body: '[bundle] ނަން [size] ބަން ކުރައިނުން ބަން އެއް ބާރުވާއި ބަން، ބަން އަށް އެއް ނުވައިނުން ހަންކުރާއި ބަން. ސައިމުން ބަން ދައުން ބަން.',
          title: 'ބަން ހުރުވާއި ބަން'
        },
        'set-tone': {
          body: 'މަށް އަށް [tone, e.g. blunt and short] މުން ޖައި ބަން. ކޯޑް އަށް ކޮމްމިޓް އެކްރެއިން ބަން.',
          title: 'ތޯނ ބަން'
        },
        'set-format': {
          body: 'ޖައި ނަން އަށް ދައުން ބަން، ދައުން ތަކެއި ތިން ލިނެއި ބަން. މަށް ބަން، އެކުރާއި ސައިމުން ނުވައިނުން.',
          title: 'ޖައި ކޮމްމިޓް ބަން'
        },
        'define-boundaries': {
          body: 'މިއް ޕްރޯޖެކް ޗަށް މިއް ނަން ބަން: ހުރިން [do this]، ހަކުރިން [do that] ނުވައިނުން. އެއް އަށް އެއް ނުވައިނުން ބަން.',
          title: 'ބަން ބަން ނުވައިނުން ބަން ނަން ބަން'
        },
        'remember-context': {
          body: 'މިއް ދައުން ޕްރީކްޓް ކޮންޓެޕް ކޮޓްކަން: [fact]. އެއް އަށް ދައުން ސެޝިއްން ބަން، ނުވައިނުން.',
          title: 'މި ކޮންޓެކްސްޓް ހަނދާނަގަންނާ'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'ސްޓައިލް ކިޔެވޭ'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'ރިލީޒް ޗެކްލިސްޓް'
        },
        'migration-plan': {
          body: '[change] އަށް މައިގްރޭޝަން ޕްލޭން ލިޔޭ: ފިޔަވަޅުތަކުގެ އޯޑަރ، ސޭފްކޮށް ދެފަހަރު ހިންގޭ 것ތައް، and ކޮންމެ ސްޓޭޖެއް ވަރިފައިކުރާނެ ގޮތް.',
          title: 'މައިގްރޭޝަން ޕްލޭން'
        },
        'test-plan': {
          body: '[feature] މަށް ޓިސްޓް ޕްލެއން ލިޔަރުން: މަށްނެތި ކަވާއިން، އެއް ޓިސްޓް، އަށް ފަހައި ލިޔަރުން ޓިސްޓް.',
          title: 'ޓިސްޓް ޕްލެއން'
        },
        'risk-register': {
          body: '[plan] ގެން ރިސްކް ލިޔަރުން: ޗޮކެލްލިޓި، އިމްޕެކް އަށް އެންނެތި ސިންނަލް ރަނގަށް އެއް ކޮތް.',
          title: 'ރިސްކް ރެޖިސްޓަރް'
        },
        'rollback-plan': {
          body: '[change] ގެން ރޮލްބެކް ޕްލެއން ލިޔަރުން: ފަހައި އަށް އެންނެތި ގޮތް، ބަދިން ބާރިއިން ބަސްޓާން ބާރިއިން، ރޮލްބެކް ކުރިން އެންނެތި ގޮތް.',
          title: 'ރޮލްބެކް ޕްލެއން'
        },
        'debug-repro': {
          body: '[bug] ގެން އެންނެތި ރާޓްޑްޓްސްޓަރް ބިލްޑުން އަށް ފަހައި ނޫންނެތި ހުރިން. ރާޓްޑްޓްސްޓަރް އެންނެތި ނުވާން ފަހައި އެއް ބަދާން.',
          title: 'ރާޓްޑްޓްސްޓަރް ބިލްޑުން'
        },
        'read-stacktrace': {
          body: 'ސްޓެކް ޓްރޭސް ކަލް އަށް އެންނެތި ފަހައި ނޫންނެތި ފަހައި އަށް ބަދިން ބާރިއިން ބަސްޓާން ބާރިއިން.',
          title: 'ސްޓެކް ޓްރޭސް ކަލް'
        },
        'flaky-test': {
          body: '[test] ފަހުން ދުވައިވާ ޓިސްޓް ތަންޓަރުން: ޗީމިން ކުރިން، ހުރިން ސްޓެކް އަދިން ނުވާން އެންނެތި ސިންނަލް ރަނގަށް އެއް ކޮތް. އަށް ރަނގަށް ކޮތް އަށް ފަހައި ބަދާން.',
          title: 'ދުވައިވާ ޓިސްޓް ތަންޓަރުން'
        },
        'env-diff': {
          body: 'އެ [އެއްޗެއް] މަސައްކަތްކުރާ މާހައުލާއި ނުކުރާ މާހައުލު އަޅާކިޔާ: ވަރޝަންތައް، ޕާތްތައް، އެންވް ވެރިއަބްލްތައް، ޕަރމިޝަންތައް.',
          title: 'ތިމާވެށިތައް އަޅާކިޔާ'
        },
        'recover-state': {
          body: 'މި ހާލަތަކީ ގެއްލިފައިވާ ހާލަތެކެވެ: [އަލާމަތް]. އަދިވެސް ސަލާމަތުން އޮތް ކަންތައް ދެނެގެން، އެއަށް ބެކަޕް ހަދައި، ދެން އެއް ފަހަރަކު އެއް ކަށަވަރުކުރެވޭ ފިޔަވަޅަކުން ރަނގަޅުކުރޭ.',
          title: 'ގެއްލިފައިވާ ހާލަތެއް އަލުން ހޯދާ'
        }
      }
    }
  },
  statusStack: {
    agents: 'އޭޖަންޓްތައް',
    background: count => `${count} ބެކްގްރައުންޑް`,
    subagents: count => `${count} ސަބްއޭޖެންޓް${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ޓާސްކުތައް ${done}/${total}`,
    running: 'ދުވަމުންދަނީ',
    stop: 'ހުއްޓާ',
    dismiss: 'ފިލުވާ',
    exit: code => `ނުކުންނާ ${code}`,
    coding: {
      title: 'މަސައްކަތްކުރާ ޓްރީ',
      noBranch: 'ބްރާންޗެއް ނެތް',
      detached: 'ޑިޓެޗްވެފައި',
      clean: 'ސާފު',
      changed: count => `${count} ބަދަލުވެയി`,
      ahead: count => `${count} ކުރިމަ`,
      behind: count => `${count} ފަހަތ`,
      review: 'ރީވިއު',
      close: 'ބަންދުކުރޭ',
      openChanges: 'ބަދަލުތައް ހުޅުވާ',
      openFile: 'ފައިލް ހުޅުވާ',
      stage: 'ސްޓޭޖްކުރޭ',
      unstage: 'އަންސްޓޭޖްކުރޭ',
      stageAll: 'ހުރިހާ އެއްޗެއް ސްޓޭޖްކުރޭ',
      viewAsTree: 'ގަސްގަނޑު ގޮތަށް ބައްލަވާ',
      viewAsList: 'ލިސްޓު ގޮތަށް ބައްލަވާ',
      revert: 'ރިވާޓްކުރޭ',
      revertAll: 'ހުރިހާ އެއްޗެއް ރިވާޓްކުރޭ',
      revertConfirm:
        'މި ފައިލަށް ގެންނަ ބަދަލުތައް ދޫކޮށް، ކޮމިޓްކުރެވިފައިވާ ހާލަތަށް އަނބުރާ ގެންނާނެތޯ؟ މިކަން އަނބުރާ ނުގެންނެވޭނެ.',
      revertAllConfirm:
        'ހުރިހާ ބަދަލެއް ދޫކޮށް، ފައިލުތައް ކޮމިޓްކުރެވިފައިވާ ހާލަތަށް އަނބުރާ ގެންނާނެތޯ؟ މިކަން އަނބުރާ ނުގެންނެވޭނެ.',
      staged: 'ސްޓޭޖްކޮށްފައި',
      noChanges: 'ބަދަލެއް ނެތް',
      notRepo: 'git ރެޕޮޒިޓަރީއެއް ނޫން',
      noDiff: 'ދައްކަން ޑިފެއް ނެތް',
      scopeUncommitted: 'ކޮމިޓް ނުކުރެވިފައި',
      scopeBranch: 'ބްރާންޗް',
      scopeLastTurn: 'ޖޮން ކޮތު',
      commit: 'ކޮމިޓް',
      commitAndPush: 'ކޮމިޓް & ޕުޝް',
      commitPlaceholder: 'މެސެޖް (⌘↵ ކޮމިޓްކުރުމަށް)',
      generateCommitMessage: 'ކޮމިޓް މެސޭޖް އެއްސްޖޭންތަކަށް',
      stopGenerating: 'އެއްސްޖޭންތަކަށް މިނިވަޑައި',
      createPr: 'ޕްރީ ކައިލައި',
      openPr: 'ޕްރީ ވައިވައިލައި',
      ghMissing: 'ގިޓްހަބް ސިލްއިއެއި (gh) އިންސްޓަލް ކައިލައި އެއްސްޖޭން ޕްރީގެއްވައި ކައިލައި ސައިން އިން',
      agentShip: 'ޕްރީ ވައިވައިލައި ކައިލައި އޮޕެންއެމަރްގެއްވައި އެސްކުލައި',
      agentShipPrompt:
        'މިގަތް ދަކުބައިގައި ރިވިއްޒީކަށް, ކަންތައިގައި ކޮނެމްވައިކަށް ކޮމިޓް މެސޭޖްގެއްވައި ކައިލައި ކޮމިޓް ކައިލައި, ބްްރެންޝައިގެއްވައި ޕުޝް ކައިލައި, އެއްސްޖޭން ޕްރީ ވައިވައިލައި ކައިލައި.',
      newBranch: 'ނަވިގައި ބްްރެންޝައި',
      branchOffFrom: base => `${base} އިން އައު ބްރޭންޗެއް`,
      switchTo: branch => `${branch} އަށް ބަދަލުކުރޭ`,
      switchFailed: branch => `${branch} އަށް ބަދަލުކުރެވޭނީ ނުވީ`,
      worktrees: 'ވަރުކަށި'
    }
  },
  updates: {
    stages: {
      idle: 'ދައިރައްވައި ކައިލައި…',
      prepare: 'ދައިރައްވައި ކައިލައި…',
      fetch: 'ޑަންލޯޑިންގައި…',
      pull: 'ފަންތައި ކައިލައި…',
      pydeps: 'އެއްވަސްތައި ކައިލައި…',
      update: 'އޮޕެންއެމަރްގެއްވައި އެއްސްޖޭންތަކަށް…',
      rebuild: 'ޑެސްކްޓޮޕް އެޕްގެއްވައި މިރައްބުން ކައިލައި…',
      restart: 'OpenAmer ރިސްޓާޓްރިންގެއްވައިވަސް…',
      done: 'އެޕްޑޭޓް ކަމްތަކަށް ދައިކޮޅުވައިވަސް',
      manual: 'ޓެރްމިނަލްގެ އެޕްޑޭޓް ކުރައްވައިވަސް',
      guiSkew: 'ޑެސްކްޓޮޕް އެޕް އެޕްޑޭޓް ކުރައްވައިވަސް',
      error: 'އެޕްޑޭޓް ޕޯޒް ކަމްތަކަށް ދައިކޮޅުވައިވަސް'
    },
    checking: 'އެޕްޑޭޓްގެ ވެރިކަންތަކަށް ދައިކޮޅުވައިވަސް…',
    checkFailedTitle: 'އެޕްޑޭޓްގެ ވެރިކަން ކުރައްވައިވަސް ނަށް ދައިކޮޅުވައިވަސް',
    tryAgain: 'މިއަދު ކޮޅުވައިވަސް',
    notAvailableTitle: 'އެޕްޑޭޓް މިއަދު މައިވައިވަސް',
    unsupportedMessage: 'OpenAmer ގެ ތެންވައިވަސް އެޕްޑޭޓް ކުރައްވައިވަސް ނަށް ދައިކޮޅުވައިވަސް.',
    connectionRetry: 'ކަނޭކްޝަން ވެރިކަން ކުރައްވައިވަސް އައި މިއަދު ކޮޅުވައިވަސް.',
    latestBody: 'ޢަންނަން ޢަންނަން ވެރްޝަން ދައިކޮޅުވައިވަސް.',
    latestBodyBackend: 'ބޭކޭންޑް ޢަންނަން ވެރްޝަން ދައިކޮޅުވައިވަސް.',
    allSetTitle: 'ޢަންނަން ދައިކޮޅުވައިވަސް.',
    availableTitle: 'ނައުގައި އެޕްޑޭޓް މައިވައިވަސް',
    availableBody: 'OpenAmer ވެންސްންކަމަށް އިންސްޓަލް ކުރައެވެއްޖެ ދައިކޮޅުގައި.',
    availableTitleBackend: 'ބޭކޭންޑް އެޕްޑޭޓް މިނިވައިގައި.',
    availableBodyBackend: 'ގޮޑުއެވެ ބޭކޭންޑް ކަންޓްރަލް ވެންސްންކަމަށް އިންސްޓަލް ކުރައެވެއްޖެ ދައިކޮޅުގައި.',
    availableBodyNoChangelog:
      'ވެންސްންކަމަށް ދައިކޮޅުގައި. ރެލީޒް ނޯޓްސް އެއްނަން އިންސްޓަލް ޓައިޕް ކަންޓްރަލް މިނިވައިގައި.',
    updateNow: 'އެޕްޑޭޓް ކުރި އައިލައްވައި.',
    maybeLater: 'މިނިންތަން ހިންގައި.',
    moreChanges: count => `+ ${count} އިތުރު ބަދަލުތައް ${count === 1 ? '' : 's'} ހިމެނިގެން.`,
    manualTitle: 'ޓެރްމިނަލްގައި އެޕްޑޭޓް ކުރުވައި.',
    manualBody:
      'ކޮމެންޑް ލހިންގައި OpenAmer އިންސްޓަލް ކުރައެވެއްޖެ, އެޕްޑޭޓްގެ ޓެރްމިނަލްގައި ރަން ކުރައެވެއްޖެ. މިނިވައިގައި ޓެރްމިނަލްގައި ޕޭސްޓް ކުރުވައި:',
    manualPickedUp: 'OpenAmer ވެންސްންކަމަށް އެއްނަން ވެރި ވެކަރައި ކުރައެވެއްޖެ.',
    guiSkewTitle: 'ޑެސްކްޓޮޕް އެޕް އެޕްޑޭޓް ކުރުވައި.',
    guiSkewBody:
      'ބޭކޭންޑް އެޕްޑޭޓް ކުރައެވެއްޖެ, ފިލް ޑެސްކްޓޮޕް އެޕް ޕޭކޭޖް މަތިގައި ދެވެއްވައި. OpenAmer ޑެސްކްޓޮޕް އެޕް އެޕްޑޭޓް ކުރުވައި ކަންޓްރަލް އިންސްޓަލް ކުރުވައި (ޢަންނަން AppImage / .deb / .rpm) މަތިގައި ކުރުވައި.',
    copy: 'ކޮޕީ ކުރުވައި.',
    copied: 'ކޮޕީ ކުރައެވެއްޖެ.',
    done: 'ދައިކޮޅުގައި.',
    applyingBody:
      'OpenAmer އެޕްޑޭޓްރައްޓަރް ޢަންނަން ވިންޑޯ ކަންޓްރަލް އެޕްޑޭޓް ކުރައެވެއްޖެ އެއްނަން ދައިކޮޅުގައި އެޕްޑޭޓް ކުރައެވެއްޖެ އެއްނަން ވެރި ވެކަރައި ކުރައެވެއްޖެ. ދައިކޮޅުގައި އެޕްޑޭޓް ކުރައެވެއްޖެ ކަންޓްރަލް OpenAmer އެއްނަން ވެރި ވެކަރައި ކުރައެވެއްޖެ ނައުގައި.',
    applyingBodyBackend:
      'ރިމޯޓް ބޭކޭންޑް އެޕްޑޭޓް ކުރައެވެއްޖެ ކަންޓްރަލް ރިސްޓާޓް ކުރައެވެއްޖެ. OpenAmer ކަންޓްރަލް އެއްނަން ގޮޑުއެވެ ކަންޓްރަލް އެއްނަން ވެރި ވެކަރައި ކުރައެވެއްޖެ.',
    applyingClose:
      'އެޕްޑޭޓް ރަން ކުރައެވެއްޖެ ކަންޓްރަލް ވިންޑޯ ކުރައެވެއްޖެ ކަންޓްރަލް OpenAmer އެއްނަން ވެރި ވެކަރައި ކުރައެވެއްޖެ.',
    errorTitle: 'އެޕްޑޭޓް ދައިކޮޅުގައި ނައުގައި.',
    errorBody: 'މަތިގައި ނައުގައި — އެއްނަން ނައުގައި ނައުގައި. އެއްނަން އެއްނަން ތަރިކޮޅުގައި ކުރުވައި.',
    notNow: 'އެއްނަން ނައުގައި.',
    applyStatus: {
      preparing: 'ބޭކޭންޑް އެޕްޑޭޓް ކޮވެއްވައިވައި…',
      pulling: 'ބޭކޭންޑް އެޕްޑޭޓް ކޮވެއްވައިވައި…',
      restarting: 'އެޕްޑޭޓް ލޯޑް ކަރައްވައިވައި ބޭކޭންޑް ރިސްޓާޓްރިންގައިވައި…',
      notAvailable: 'މި ބޭކޭންޑް އެޕްޑޭޓް މިނިސްތައިވައި.',
      failed: 'ބޭކޭންޑް އެޕްޑޭޓް ފޭޕްލެދައިވައި.',
      noReturn:
        'ބޭކޭންޑް ވެއެޔަށް އެއްވައިވައި ނައްކަށް. އެޕްޑޭޓް ކޮމްޕްލީޓް ނައްކަށް އެއްވައިވައި — ބޭކޭންޑް ހޮސްޓް ގައިފައިވައި.'
    },
    appErrors: {
      updateLocked:
        'އެޕްޑޭޓް އަބޯޓް ކޮވެއްވައިވައި: އެއްވައި OpenAmer ވިންޑޯ އައް ޓެރްމިނަލް އެއްވައި openamer ރަން ކަރައްވައިވައި މި އިންސްޓޯލް ޕޭނިންގައި ކޮވެއްވައިވައި. އުންގައި މަދަތްކަށް އެއްވައިވައި ރެޓްރައި.',
      updateFailed:
        'އެޕްޑޭޓް ކޮމްޕްލީޓް ނައްކަށް. މިނިންގައި ނައްކަށް — ކަމިއަށް ނައްކަށް. އެއްވައިވައި އަށް އެއްވައިވައި ރެޓްރައި.'
    }
  },
  install: {
    stageStates: {
      pending: 'މިނިންގައި',
      running: 'އިންސްޓޯލް ކޮވެއްވައިވައި',
      succeeded: 'ދައިން',
      skipped: 'އަޅުވައިވައި',
      failed: 'ފޭޕްލެދައިވައި'
    },
    oneTimeTitle: 'OpenAmer އެއްވައި ފަންތައި އިންސްޓޯލް ދައިރައްޖެއްވައި.',
    unsupportedDesc: platform =>
      `${platform} މަތީ އައިއިންސްޓޯލް އޮޓޮމޭޓިކްކޮށް ފެށުމަކަށް ލިބެން ނެތް. ޓާރމިނަލް ހުޅުވައި ތިރީގައިވާ ކޮމާންޑް ހިންގާ، ދެން އެޕް އަލުން ހުޅުވާ. އަނެއް ފަހަރު ހުޅުވާއިރު މި ފިޔަވަޅު ދޫކުރާނެ.`,
    installCommand: 'އިންސްޓޯލް ކޮމެންޑް',
    copyCommand: 'ކޮޕީ ކޮމެންޑް',
    viewDocs: 'އިންސްޓޯލް ޑޮކްސް ވެއެޔަށް ނޮތްކަށް',
    installTo: 'އިންސްޓޯލް ކަރައްވައިވައި',
    retryAfterRun: 'އިންގައި ރަން ކަރައްވައިވައި -- ރެޓްރައި',
    setupChoiceTitle: 'OpenAmer Desktop ސޭޓް އަޕް ކަރައްވައިވައި',
    setupChoiceDesc:
      'މި އެޕްް ތިބާގެ OpenAmer ގެޓްވޭއަކާ ގުޅާލާށެވެ، ނުވަތަ މި ކޮމްޕިއުޓަރަށް OpenAmer އިންސްޓޯލްކުރާށެވެ.',
    connectExistingTitle: 'މੌޖޫދު OpenAmer އާ ގުޅޭ',
    connectExistingShort: 'މੌޖޫދު އެއްޗާ ގުޅޭ',
    connectExistingDesc:
      'ސެޝަން ޓޯކަން އަށް ބްރައްވަޒަރް ސައިން-އިން ކުރުން ރިމޯޓް ބެކެންޑް އިސްތިއުމާތުގެ ބައްސް ކުރުން. ލޯކަލް އިންސްޓޮލް އެކުންތަކާ އެދެން.',
    installLocalTitle: 'އޮޕަންއެމަރު ލޯކަލްގެ އިންސްޓޮލް ކުރުން',
    installLocalDesc:
      'އޮޕަންއެމަރު ޑާއުންލޯޑް ކުރުން، އޮއް ޕާޔްތަން އެންވަޔަރަންމެންޓް ތައްޔާރުކުރުން، އެއް ކޮމްޕިއްޔުޓަރުގެ ބެކެންޑް ރަން ކުރުން.',
    localStartUnavailable:
      'ލޯކަލް އިންސްޓޮލް އެކުންތަކާ ނަން. އޮޕަންއެމަރު ޑެސްކްޓޮޕް ރިސްޓާޓް ކުރުން އެކު ފައިވާތަށް ދައިރުން.',
    remoteSetupTitle: 'އަންނަން އޮޕަންއެމަރުގެ ކަނެކްޓް ކުރުން',
    remoteSetupDesc:
      'އުންގެ ގޭޓްވޭ އެއް އެންޓަރް ކުރުން. އޮޕަންއެމަރު ޑެސްކްޓޮޕް ތޮކަން އަށް ބްރައްވަޒަރް ސައިން-އިން ކަންދައިވެއް ދަންނަވާނެވެ.',
    remoteUrlTitle: 'ގޭޓްވޭ އެއް',
    remoteUrlDesc:
      'އޮޕަންއެމަރު ގޭޓްވޭގެ ބޭސް އެއް އިސްތިއުމާތުގެ ބައްސް ކުރުން، ރިމޯޓް ވަގެއް https:// އެކުންތަކާ އެދެން.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ގޭޓްވޭ އޮތެންޓިކޭޝަން ދަންނަވާނެވެ...',
    probeError: 'އެއް އޮޕަންއެމަރު ގޭޓްވޭގެ އެދެން ރެސް ނަން.',
    identityProvider: 'އުންގެ އަތްވަރު ޕްރޮވައިޑަރް',
    authTitle: 'އުތަންތިކާމު',
    authNeedsOauth: provider => `ދިނެ ގެޓްވޭ ޕަރީކުއްޖެން މުން ${provider} އިން ލޮގް އިން ކުރެ`,
    authSignedIn: 'ބްރާއްޒަރް ލޮގް އިން ކަމުގެއްޖެ',
    connected: 'ކަނެކްޓްއެއް',
    signIn: 'ލޮގް އިން',
    signInWith: provider => `${provider} އިން ލޮގް އިން`,
    enterUrlFirst: 'ފަސްޓް ގެޓްވޭ URL އެންޓަރް ކުރެ',
    signInIncomplete: 'ލޮގް އިން ވިންޑޯ އުތަންތިކާމު ކަމުގެއްވެ މުން ބަންދަކުއްޖެ',
    tokenTitle: 'ސެޝަން ޓޯކަން',
    tokenDesc: 'ރިމޯޓް ގެޓްވޭ .env ފައިލްގެ ސެޝަން ޓޯކަން ޕޭސްޓް ކުރެ',
    pasteSessionToken: 'ސެޝަން ޓޯކަން ޕޭސްޓް ކުރެ',
    incompleteSignInTest: 'ދިނެ OAuth ގެޓްވޭ ޕަރީކުއްޖެން މުން ލޮގް އިން ކުރެ',
    incompleteTokenTest: 'މި ގޭޓްވޭ އިމްތިޙާނު ކުރުމުގެ ކުރިން ސެޝަން ޓޯކަންއެއް ލިޔެލާ.',
    testConnection: 'ގުޅުން އިމްތިޙާނުކުރޭ',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} އާއި ގުޅިއްޖެ.`,
    applyRemote: 'ތަތްބީތުކޮށް އަލުން ގުޅާ',
    backToSetup: 'ފަހަތަށް',
    failedTitle: 'ނަސްބުކުރުން ފެއިލްވި',
    settingUpTitle: 'OpenAmer އެޖެންޓް ސެޓްއަޕްކުރަނީ',
    finishingTitle: 'ނިންމަނީ',
    failedDesc:
      'ނަސްބުކުރުމުގެ މަރުޙަލާތަކުގެ ތެރެއިން އެއްގައި ފެއިލްވި. ވިންޑޯސްގައި، އެހެން OpenAmer CLI އެއް ނުވަތަ ޑެސްކްޓޮޕް އެންސްޓަންސްއެއް ހިންގަމުންދިޔަތީ މިފަދައިން ވެދާނެ. ހިންގަމުންދާ OpenAmer އެންސްޓަންސްތައް ހުއްޓާލުމަށްފަހު އަލުން ފަށާ. މުޅި ރެކޯޑިންގ ބެލުމަށް ތިރީގައިވާ ތަފްޞީލު ނުވަތަ ޑެސްކްޓޮޕް ލޮގް ބައްލަވާ.',
    activeDesc:
      'މިއީ އެއްފަހަރުގެ ސެޓްއަޕެކެވެ. OpenAmer އިންސްޓޮލަރު އެންމެހާ ޑިޕެންޑެންސީތައް ޑައުންލޯޑްކޮށް ތިބާގެ މެޝިން ކޮންފިގަރުކުރަނީ. އަނެއް ފަހަރު އެޕް ހުޅުވާއިރު މި މަރުޙަލާ ދޫކޮށްލާނެ.',
    progress: (completed, total) => `ހަމަވި މަރުޙަލާ: ${completed} / ${total}`,
    currentStage: stage => ` -- މިހާރު: ${stage}`,
    fetchingManifest: 'އިންސްޓޯލަރ މެނިފެސްޓް ފެޗްކުރަމުން...',
    error: 'ގޯހެއް',
    hideOutput: 'އިންސްޓޯލަރގެ އައުޓްޕުޓް ފޮރުވާ',
    showOutput: 'އިންސްޓޯލަރގެ އައުޓްޕުޓް ދައްކާ',
    lines: count => `${count} ލައިން${count === 1 ? '' : 's'}`,
    noOutput: 'އަދި އައުޓްޕުޓެއް ނެތް.',
    cancelling: 'ކެންސަލްކުރަމުން...',
    cancelInstall: 'އިންސްޓަލް އައިގަތް ކުރިވެސްކަމް',
    transcriptSaved: 'މުކަންގައި ޓްރެންސްކްރިޕްޓް ސޭވް ކަން ކުރައްވައިވާ',
    copiedOutput: 'ކޮޕީ ކަން ކުރައްވައިވާ!',
    copyOutput: 'އޮޓްޕުޓް ކޮޕީ ކުރިވެސްކަމް',
    reloadRetry: 'މަރުންލޯޑް ކުރި މަރުން ކޮށްފެއްވައިވާ'
  },
  onboarding: {
    headerTitle: 'ޢައްޔަން އެއްސޭޓަމްތަކަށް OpenAmer Agent ކުރައްވައިވާ',
    headerDesc:
      'ކަންތަކަމް ކޮޓްކަން ޕްރޮވިޑަރު ކަނޭކަށް އައިނަންތަކަމް ކަނަށް. މިނިމަން އޮޕ޸ެޝަންސުން އެކް ކުންތަން ކަނޭކަށް ކަނަށް.',
    preparingInstall:
      'OpenAmer އިންސްޓަލް ކަންތަކަމް ކުރައިވައިވާ. އެއްވައިވަށް ފަންމިނުޓް ކުރިވެސްކަމް ކަންތަކަމް ކުރައްވައިވާ.',
    starting: 'OpenAmer ކަންތަކަމް ކުރައިވައިވާ…',
    lookingUpProviders: 'ޕްރޮވިޑަރުގެންޑްވައިވާ...',
    collapse: 'މަދަތަކަމް',
    otherProviders: 'ކެމްވެންގެން ޕްރޮވިޑަރު',
    haveApiKey: 'އަރެއެވަ އެޕްއެއި ކެއި',
    chooseLater: 'އަރެއެވަ މުހުންދައިގައި ޕްރޮވިޑަރު އެއްވަށް ކުރައިވައިވާ.',
    recommended: 'ސިފައްވައިވާ',
    connected: 'ކަންތަކަމް ކަނަށް',
    featuredPitch:
      'އެކް ސަބްސްކްރައިޕްޝަން, 300+ ފްރެންޓިޔަރް މޮޑޭލްސް — OpenAmer ރަން ކުރިވެސްކަމް ސިފައްވައިވާ ތަރިކޮލް.',
    fireworksPitch: 'ދިރެކްޓް ކޮޓްކަން API — Fireworks-ހުޅައްވައިވާ ފްރެންޓިޔަރް މޮޑޭލްސް',
    openRouterPitch: 'އެކް ކެއި, ހިންގައި މޮޑޭލްސް — ތަރިކޮލްގައި ޑިފޮލްޓް.',
    apiKeyOptions: {
      fireworks: {
        short: 'ދިރެކްޓް ކޮޓްކަން API',
        description: 'ފައިޕްޓްއެއިގެ ހުންނައިގައި މޮޑޭލްސްގެ އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި'
      },
      openrouter: {
        short: 'އެއްވައިގައި ކެއްޕް, މިނިންތަން މޮޑޭލްސް',
        description:
          'އެއްވައިގައި ކެއްޕްގެ މިނިންތަން މޮޑޭލްސް ހުންނައިގައި. ދިވެހިގައި އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި.'
      },
      openai: {
        short: 'GPT-ކްލެސްސް މޮޑޭލްސް',
        description: 'ޖެޕްޓެއި މޮޑޭލްސްގެ އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި.'
      },
      gemini: {
        short: 'ޖެމިންއައި މޮޑޭލްސް',
        description: 'ޖޯގްލަންޑް ޖެމިންއައި މޮޑޭލްސްގެ އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި.'
      },
      xai: {
        short: 'ގްރޮކް މޮޑޭލްސް',
        description: 'xAI ގްރޮކް މޮޑޭލްސްގެ އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި.'
      },
      local: {
        short: 'ސޭލްފް-ހޯސްޓޭޑްޑެޑް',
        description:
          'OpenAmer އެއްވައިގައި ލޮކަލް ބައްލައްވައިގައި ބައްލައްވައިގައި އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި (vLLM, llama.cpp, Ollama, އެއްވައިގައި).'
      }
    },
    backToSignIn: 'ސައިން އިން ކަށް ފެތްކަމަށް',
    getKey: 'ކެއްޕް މިލިކަލް',
    replaceCurrent: 'އެއްވައިގައި ވަލުއްވައިގައި އެއްވައިގައި',
    pasteApiKey: 'API ކެއްޕް ވައެއްފައިލް',
    localApiKeyPlaceholder: 'API ކެއްޕް (ވައެއްފައިލް — އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި)',
    couldNotSave: 'ކްރެޑެންޝަޅުން ސޭޕްވައިގައި ނައިގަން.',
    connecting: 'ކަނޭކްޓިންގައި',
    update: 'އެޕްޑޭޓް',
    flowSubtitles: {
      pkce: 'ބްރޯޓްޞަރު ފަތްކަމަށް ސައިން އިން ކަށް, ތަންތަންތަން އެއްވައިގައި އެއްވައިގައި އެއްވައިގައި',
      device_code: 'ބްރައުޒަރުގައި ވެރިފިކޭޝަން ޞަފްޙާއެއް ހުޅުވާނެ — OpenAmer އޮޓޮމެޓިކުން ގުޅޭނެ',
      external: 'ޓާމިނަލްގައި އެއްފަހަރު ސައިންއިންކުރައްވާ، ދެން ޗެޓަށް އެނބުރި ވަޑައިގަންނަވާ'
    },
    startingSignIn: provider => `${provider} އަށް ސައިންއިން ފަށަމުން...`,
    verifyingCode: provider => `${provider} އާއެކު ކޯޑް ވެރިފައިކުރަމުން...`,
    connectedProvider: provider => `${provider} ގުޅިއްޖެ`,
    connectedPicking: provider => `${provider} ގުޅިފައިވޭ. ޑިފޯލްޓް މޮޑެލް އެއް ނަންގަނީ...`,
    signInFailed: 'ސައިންއިން ނުވެވުނު. އަލުން މަސައްކަތް ކުރޭ.',
    pickDifferentProvider: 'އެހެން ޕްރޮވައިޑަރެއް ނަންގަވާ',
    signInWith: provider => `${provider} އިން ސައިންއިން ވޭ`,
    openedBrowser: provider => `ތިބާގެ ބްރައުޒަރުގައި ${provider} ހުޅުވިފީމެވެ.`,
    authorizeThere: 'އެތާ އޮޕަންއެމަރުގެ އިޖާޒަތް ދޭ.',
    copyAuthCode: 'އިޖާޒަތުގެ ކޯޑު ކޮޕީކޮށް ތިރީގައި ޕޭސްޓް ކުރޭ.',
    pasteAuthCode: 'އިޖާޒަތުގެ ކޯޑު ޕޭސްޓް ކުރޭ',
    reopenAuthPage: 'އިޖާޒަތުގެ ޞަފްޙާ އަލުން ހުޅުވާ',
    autoBrowser: provider =>
      `ތިބާގެ ބްރައުޒަރުގައި ${provider} ހުޅުވިފީމެވެ. އެތާ އޮޕަންއެމަރުގެ އިޖާޒަތް ދޭ، އަދި އެކަނިވެސް ތިބާ ގުޅޭނެ — ކޮޕީ ނުވަތަ ޕޭސްޓް ކުރަން ނުޖެހޭނެ.`,
    reopenSignInPage: 'ސައިންއިންގެ ޞަފްޙާ އަލުން ހުޅުވާ',
    waitingAuthorize: 'ތިބާ އިޖާޒަތް ދޭތޯ އިންތިޒާރުގައި...',
    externalPending: provider =>
      `${provider} ސައިން-އިން ކުރަނީ އޭގެ ကိုލީ (CLI) އިންނެވެ. Terminal ގައި މި ކޮމމާންޑް ހިންގާލާ، އަލުން އައިސް "އަހަރެން ސައިން-އިން ކުރީމެވެ" އިޚްތިޔާރު ކުރާށެވެ:`,
    signedIn: 'އަހަރެން ސައިން-އިން ކުރީމެވެ',
    deviceCodeOpened: provider => `އަހަރެމެން మీ ބްރައުޒަރުގައި ${provider} ހުޅުވިއެވެ. އެތަނަށް މި ކޯޑު ލިޔުއްވާ:`,
    reopenVerification: 'ވެރިފިކޭޝަން పేޖް އަލުން ހުޅުވާލާ',
    copy: 'ކޮޕީ',
    defaultModel: 'ޑިފޯލްޓް މޮޑެލް',
    freeTier: 'ފްރީ ޓިއަރ',
    pro: 'प्रो',
    free: 'މުޖާނީ',
    price: (input, output) => `Mtok އަކަށް ${input} އިން އަދި ${output} އައުޓް`,
    change: 'ބަދަލުކުރޭ',
    startChatting: 'ފަށާ',
    docs: provider => `${provider} ލިޔުންތައް`
  },
  modelPicker: {
    title: 'މައިލު ބަދުކުން',
    current: 'ކަރަންވައިވަސް',
    unknown: '(ކަންނައިކަށް ނައުކަށް)',
    search: 'ޕްރޮވައިޑަރު އެއްމޮޑޭލުގައި ފިލްޓަރު ކޮވަން...',
    noModels: 'މޮޑޭލުގައި ނައުކަށް ނެމަށް.',
    addProvider: 'ޕްރޮވައިޑަރު ދެވެގައި',
    loadFailed: 'މޮޑޭލުގައި ލޯޑް ކޮވަން ނައުކަށް ނެމަށް.',
    noAuthenticatedProviders: 'އެކްސްޓެންޓިކަތް ކަށްވައިވަސްގައި ޕްރޮވައިޑަރު ނައުކަށް ނެމަށް.',
    pro: 'ޕްރޯ',
    proNeedsSubscription: 'ޕްރޯ މޮޑޭލުގައި ޕޭދައިވަސް OpenAmer ސަބްސްކްރިޕްޝަން ދެވެގައި.',
    free: 'މިނިވައިވަސް',
    freeTier: 'މިނިވައިވަސް ޓިޔަރު',
    priceTitle: 'އިންޕުޓް / އައުޓްޕުޓް މިލިއިއަން ޓޯކެންގައި ވަރެއްސަނަށް',
    wasPrice: 'ކަންދައިކަށް'
  },
  modelVisibility: {
    title: 'މޮޑޭލުގައި',
    search: 'މޮޑޭލުގައި ތަންވައިވަސް',
    noAuthenticatedProviders: 'އެކްސްޓެންޓިކަތް ކަށްވައިވަސްގައި ޕްރޮވައިޑަރު ނައުކަށް ނެމަށް.',
    addProvider: 'ޕްރޮވައިޑަރު ދެވެގައި…'
  },
  shell: {
    windowControls: 'ވިންޑޯ ކޮންޓްރޮލްސް',
    paneControls: 'ޕޭން ކޮންޓްރޮލްސް',
    appControls: 'އެޕް ކޮންޓްރޮލްސް',
    modelMenu: {
      search: 'މޮޑޭލް ވެރިފިޔަށް',
      noModels: 'މޮޑޭލް ކަންދެއްވެ',
      editModels: 'މޮޑޭލް ސްކަންޑުވައިފިލް…',
      refreshModels: 'މޮޑޭލްގައި މިލައްކަށް',
      fast: 'ފެސްޓް'
    },
    modelOptions: {
      noOptions: 'މޮޑޭލް އެއްވެ އިންޓަރްފެސް ނަންކަށް',
      options: 'އިންޓަރްފެސް',
      thinking: 'ފެކުރު ކަންދައިވެ',
      fast: 'ފެސްޓް',
      effort: 'މޭކަންގައި',
      minimal: 'އައްވެން ކުރައްވައިފި',
      low: 'އައްވެން',
      medium: 'މިޑިއިއްމުން',
      high: 'ވަރައްވައިފި',
      xhigh: 'ދެމެއްވައިފި ވަރައްވައިފި',
      max: 'މޭކްސްތަމަށް',
      ultra: 'އުލްޓްޓްރާ',
      updateFailed: 'މޮޑޭލް އިންޓަރްފެސްގައި ޢަންނަންދައިވެ ފެއްހުރައްވެ',
      fastFailed: 'ފެސްޓް ޓްމޯޑްގައި ޢަންނަންދައިވެ ފެއްހުރައްވެ'
    },
    gatewayMenu: {
      gateway: 'ގޭޓޭފް',
      connected: 'ކުނެސްސަފަސް',
      connecting: 'ކުނެސްކުނިން',
      offline: 'ވައްކުނުމ޲ނަން',
      inferenceReady: 'އިންފެރީސް ދިމެއް',
      inferenceNotReady: 'އިންފެރީސް ދިމެއެއް',
      checkingInference: 'އިންފެރީސް ބަޚައިންނެން',
      disconnected: 'ކުނެސްސަފަވާން',
      openSystem: 'ސިސްޓަމް ޕެނު ހުޅުން',
      connection: label => `ކުނެސްސަފަސް: ${label}`,
      recentActivity: 'ފައިގައި ކޮތްޗެއް',
      viewAllLogs: 'ހުޅުތް ލޯގް ބަޚަކަތުކުން →',
      messagingPlatforms: 'މެސެޖިންގ ޕްލެޓްފޯމްތައް'
    },
    approvalMode: {
      title: 'އެޕްރޫވަލް މޯޑް',
      ariaLabel: mode => `އެޕްރޫވަލް މޯޑް: ${mode}`,
      manual: 'މެނުއަލް',
      manualDescription: 'ހުއްދަ ބޭނުންވާ ޢަމަލުތަކުގެ ކުރިން ސުވާލު ކުރޭ',
      smart: 'ސްމާޓް',
      smartDescription: 'ޢަމަލުތައް އޮޓޮމެޓިކުން ބަލާ، ބޭނުންވާ ހިނދު އެހޭ',
      off: 'ऑफ',
      offDescription: 'އެޕްރޫވަލް ޕްރޮމްޕްޓް ނެތި ރަންކުރޭ'
    },
    statusbar: {
      unknown: 'ނޭނގޭ',
      restart: 'ރީސްޓާރޓް',
      update: 'އަޕްޑޭޓް',
      updateInProgress: 'އަޕްޑޭޓް ކުރަމުންދަނީ',
      commitsBehind: (count, branch) => `${count} ކޮމިޓް${count === 1 ? '' : 's'} ފަހަތުގައި ${branch}`,
      desktopVersion: version => `OpenAmer ޑެސްކްޓޮޕް ވަރޝަން ${version}`,
      backendVersion: version => `ބެކްއެންޑް ވަރޝަން ${version}`,
      clientLabel: version => `ކްލައިންޓް ވަރޝަން ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ރިމޯޓް: ${host}`,
      connectionCloud: host => `ކްލައުޑް: ${host}`,
      connectionCloudTooltip: host => `OpenAmer ކްލައުޑަށް ${host} ގައި ގުޅިއްޔެ · މެނޭޖް ކުރަން ކްލިކް ކުރޭ`,
      connectionSshTooltip: host => `SSH މެދުން ${host} އަށް ގުޅިއްޔެ · މެނޭޖް ކުރަން ކްލިކް ކުރޭ`,
      connectionRemoteTooltip: host => `ރިމޯޓް ބެކްއެންޑް ${host} އަށް ގުޅިއްޔެ · މެނޭޖް ކުރަން ކްލިކް ކުރޭ`,
      backendLabel: version => `ބެކްއެންޑް ވަރޝަން ${version}`,
      commit: sha => `ކޮމިޓް ${sha}`,
      branch: branch => `ބްރާން ${branch}`,
      closeCommandCenter: 'ކޮމްވަން ކޮސީ ކޮޒި',
      openCommandCenter: 'ކޮމްވަން ކޮސީ އަނު',
      showTerminal: 'ޓަރމިންލް ނަމުކަން',
      hideTerminal: 'ޓަރމިންލް މަކާލުކަން',
      gateway: 'ގެއުވޭ',
      gatewayReady: 'ދަރީ',
      gatewayNeedsSetup: 'ސެޓަޕް ބޭހުން',
      gatewayChecking: 'जाँच',
      gatewayConnecting: 'ކޮނެކްޓިން',
      gatewayOffline: 'އޓްލައިލް',
      gatewayRestarting: 'ރިސްޓާރިން…',
      gatewayTitle: 'OpenAmer އިންފަރެންސް ގެއުވޭ ހަދީ',
      agents: 'އޭޖެންޓުން',
      closeAgents: 'އެޖެންޓުތައް ބަންދުކުރޭ',
      openAgents: 'އޭޖަންޓުން ހުޅުލޭ',
      subagents: count => `${count} ސަބް-އޭޖެންޓް ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ނާކާމިވިއެވެ`,
      running: count => `${count} ހިނގަމުން`,
      cron: 'ކްރޯން',
      openCron: 'ކްރޯން ޖޮބްސް ހުޅުލޭ',
      webhooks: 'ވެބްހުކްސް',
      openWebhooks: 'ވެބްހުކްސް ހުޅުލޭ',
      starmap: 'މެމަރީ ގްރާފް',
      openStarmap: 'މެމަރީ ގްރާފް ހުޅުލޭ',
      turnRunning: 'ރަންވެއި',
      currentTurnElapsed: 'މިހާރުގެ ޓާން ނިމުނު',
      contextUsage: 'ކޮންޓެކްސްޓް ބޭނުންކުރުން',
      contextUsagePanel: {
        categories: {
          conversation: 'ގަބަގަބު',
          mcp: 'MCP',
          memory: 'މެމަރީ',
          rules: 'ރުލްސް',
          skills: 'ހުނަރުތައް',
          subagent_definitions: 'ސަބް-އޭޖަންޓް ޑެຟިނިޝަންސް',
          system_prompt: 'ސިސްޓަމް ޕްރޮމްޕްޓް',
          tool_definitions: 'ޓޫލް ޑެຟިނިޝަންސް'
        },
        empty: 'ކޮންޓެކްސްޓް ޑޭޓާ އަދި ނެތެވެ',
        loading: 'ބްރޭކްޑައުން ލޯޑްވަނީ...',
        percentFull: percent => `${percent}% ފުރިފައި`,
        title: 'ކޮންޓެކްސްޓް ބޭނުންކުރުން',
        tokenSummary: (used, max) => `${used} / ${max} ޓޯކަން`
      },
      openContextUsage: 'ކޮންޓެކްސްޓް ބޭނުންކުރުމުގެ ބްރޭކްޑައުން ހުޅުލޭ',
      session: 'ސެސަން',
      runtimeSessionElapsed: 'ރަންޓައިމް ސެޝަން ނިމުނު',
      yoloOn:
        'YOLO އޮން — ޚަޠަރުންވެރި ކޮމާންޑުތައް އޮޓޮމޭޓިކްކޮށް ހުއްދަދޭނެ. ފިތާ އޮފް ކުރޭ. ޝިފްޓް+ފިތުމުން ގްލޯބަލްކޮށް ޓޮގަލް ކުރާނެ.',
      yoloOff:
        'YOLO އޮފް — ނުރައްކާތެރި ކޮމމާންޑްތައް އូតޯ-އެޕްރޫވްކުރުމަށް ކްލިކް ކުރޭ. Shift+ކްލިކް ކުރައިގެން މުޅި ސިސްޓަމަށް ބަދަލުކުރޭ.',
      modelNone: 'ނެތް',
      noModel: 'މޮޑެލެއް ނެތް',
      switchModel: 'މޮޑެލް ބަދަލުކުރޭ',
      openModelPicker: 'މޮޑެލް ޕިކަރ ހުޅުލޭ',
      modelPinned: 'ތިބާ ޕިންކުރި؛ އާ ޗެޓްތަކުގައި ސެޓިންގްސްގެ ޑިފޯލްޓްގެ ބަދަލުގައި މިއީ ބޭނުންވާނެ',
      modelTitle: (provider, model) => `މޯޑަލް · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'މިހުރި ސައިޑްބާ',
    panelsAria: 'މިހުރި ސައިޑްބާ ޕެނަލްތައް',
    files: 'ފައިލް ސިސްޓަމް',
    terminal: 'ޓަރުމިނަލް',
    noFolderSelected: 'ފޯލްޑަރެއް ހިޔާރުކޮށްފައި ނެތް',
    changeCwdTitle: 'ވޯކިންގ ޑައިރެކްޓަރީ ބަދަލުކުރޭ',
    remotePickerTitle: 'ރިމޯޓް ފޯލްޑަރ ހިޔާރުކުރޭ',
    remotePickerDescription: 'ކHިލާލާފައިވާ ބެކްއެންޑްގެ ފޯލްޑަރުތައް ބްރައުޒް ކުރޭ.',
    remotePickerSelect: 'ހައްޔާ ފިރައުފަމް',
    folderTip: cwd => `${cwd} — ފޮލްޑަރު ބަދަލު ކުއްލިކް ކުރެވެ`,
    openFolder: 'ފޯލްޑަރު ހުޅުލޭ',
    refreshTree: 'ޓްރީ ރިފްރެޝް ކުރޭ',
    collapseAll: 'ހުރިހާ ފޯލްޑަރުތައް ކޮލެޕްސް ކުރޭ',
    previewUnavailable: 'ޕްރިވިއު ނުލިބޭ',
    couldNotPreview: path => `${path} ޕްރިވިއު ކުރެވުނީ ނުވެއެވެ`,
    noProjectTitle: 'ޕްރޮޖެކްޓެއް ނެތް',
    noProjectBody: 'ފައިލްތައް ބްރައުޒްކުރުމަށާއި ބަދަލުތައް ބެލުމަށް ޕްރޮޖެކްޓެއް ހުޅުލޭ.',
    noProjectOpen: 'ޕްރޮޖެކްޓެއް ހުޅުލާފައި ނުވާ',
    noDiffs: 'ޑިފްތައް ނެތް',
    unreadableTitle: 'ކިޔެވޭގޮތް ނުވާ',
    unreadableBody: error => `މި ފޯލްޑަރު (${error}) ކިޔެވުނީ ނުވެއެވެ.`,
    emptyTitle: 'ఖాލީ',
    emptyBody: 'މި ފޯލްޑަރު ހުރީ ఖާލީއެވެ.',
    treeErrorTitle: 'ޓްރީ އެރަރ',
    treeErrorBody: 'މި ފޯލްޑަރު ރެންޑަރްކުރުމުގައި ފައިލް ޓްރީގައި އެރަރއެއް އުފުލުނެވެ.',
    tryAgain: 'އަނެގެ ވަގުކުން',
    loadingTree: 'ފައިލް ޓްރީ ލޯޑްވަނީ',
    loadingFiles: 'ފައިލްތައް ލޯޑްވަނީ',
    terminalHide: 'ޓާމިނަލް ހިޑް ކުރޭ',
    terminalsAria: 'ޓާމިނަލްތައް',
    terminalNew: 'އާ ޓާމިނަލް',
    terminalCloseOthers: 'އެހުން ބަރަނަށް ނުންނުމިއަށް',
    terminalCloseAll: 'ހުރިހާ އެއްޗެއް ބަންދުކުރޭ',
    addToChat: 'ޗެޓަށް އިތުރުކުރޭ'
  },
  preview: {
    tab: 'ޕްރިވިއު',
    closeTab: label => `${label} ބަންދުކުރޭ`,
    closeOthers: 'އެހެން ތަކެތި ބަންދުކުރޭ',
    closeToRight: 'ދިއްޤުން ބަހާ',
    closeAll: 'ހުރިއްކުރާ ބަހާ',
    closePane: 'ޕްރިވިއާ ފެށް ބަހާ',
    loading: 'ޕްރިވިއާ ލޮޑިންކުން',
    unavailable: 'ޕްރިވިއާ ލިބެންނެއިން',
    opening: 'खोलें...',
    hide: 'ފޮވާ',
    openPreview: 'ޕްރިވިއާ ނިހާ',
    openInBrowser: 'ބްރޫއްޒަރު ނިހާ',
    linkHint: '⌘/ކޮންޓްރޮލު-ކލިކް ޕްރިވިއާ ފެށްނަށް',
    sourceLineTitle: 'ޙަވާއިން ހުރިއްޓާ ކލިކް · ޝިފްޓް-ކލިކް ނިތުން އެއުރުކުން · ކޮމްޕީސަރު އަލްޓާ ބަސްކުމަށް',
    source: 'މަސަރު',
    renderedPreview: 'ޕްރިވިއާ',
    diff: 'ފަރިތަކުރުން',
    unknownSize: 'ނުޖެހޭ ސައިޒް',
    binaryTitle: 'މިއީ ބައިނަރީ ފައިލެއްގެ ގަތަކަށް görünޭ',
    binaryBody: label => `${label} ޕްރިވިއުކުރުމުން ނުކިޔެވޭ ލިޔުންތައް ފެނެންވެދާނެ.`,
    largeTitle: 'މި ފައިލް ބޮޑެވެ',
    largeBody: (label, size) => `${label} އަށް ${size}. OpenAmer ނަނީ ފުރުން ތަން 512 KB ނު ބޭނުން ދެންނަން.`,
    previewAnyway: 'ޕްރިވިއު ކުރޭ',
    truncated: 'ފުރަތަމަ 512 KB ދައްކަނީ.',
    noInlineTitle: 'އިންލައިން ޕްރިވިއު ނެތް',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ކޮންޓެކްސްޓްގެ ގޮތުގައި އެޓޭޗް ކުރެވިދާނެ.`,
    edit: 'އެޑިޓް',
    editing: 'އެޑިޓް ކުރަމުން',
    unsavedChanges: 'ނުރައްޔާކުރެވިފައިނުވާ ބަދަލުތައް',
    saveFailed: message => `ސޭވް ކުރެވިފައިނުވޭ: ${message}`,
    diskChangedTitle: 'ޑިސްކްގައި ފައިލު ބަދަލުވެއްޖެ',
    diskChangedBody:
      'މި ފައިލު ތިބާ ހުޅުވިތާ ފަހުން ބަދަލުވެއްޖެ. ތިބާގެ ވަރޝަންއާ އެއްކޮށް ލިޔެއްޖުއްވާ، ނުވަތަ ތިބާގެ އެޑިޓްތައް ދޫކޮށް އަލުން ލޯޑް ކުރައްވާ؟',
    overwrite: 'އަތުރާ',
    discardReload: 'ދޫކޮށް އަލުން ލޯޑް ކުރޭ',
    console: {
      deselect: 'އެންޓްރީ ސެލެކްޓް ކުރެއްވުން ނިއްވާ',
      select: 'އެންޓްރީ ސެލެކްޓް ކުރޭ',
      copyFailed: 'ކޮންސޯލް އައުޓްޕުޓް ކޮޕީ ކުރެވުނު',
      copyEntry: 'މި އެންޓްރީ ކޮޕީ ކުރޭ',
      sendEntry: 'މި އެންޓްރީ ޗެޓަށް ފޮނުވާ',
      messages: count => `${count} ކޮންސޯލް މެސެޖްތައް`,
      resize: 'ގޮޑިފައިޖޭ ޕުރވިއޯން ކޮންސޯލް',
      title: 'ޕުރވިއޯން ކޮންސޯލް',
      selected: count => `${count} ބަހަދުފައިގޮށް`,
      sendToChat: 'ޗައިޓް ކުރިއްނަށް',
      copySelected: 'ބަހަދުފައިގޮށް ކޮޕީ ޕޯޕޭ ލޯޑުމިޔާން',
      copyAll: 'ޔޮން ކޮޕީ ޕޯޕޭ ލޯޑުމިޔާން',
      copy: 'ކޮޕީ',
      clear: 'ފުމް',
      empty: 'ކޮންސޯލް މިޔާން ބަހުން ކެއްން ނުވިތައިން.',
      promptHeader: 'ޕުރވިއޯން ކޮންސޯލް:',
      sentTitle: 'ޗައިޓް ކުރިއްނަށް ބޭޓުމް',
      sentMessage: count => `${count} ލޮގު ތިންޓްރު${count === 1 ? 'y' : 'ies'} ކޮމްޕަރުރައިގޮށް އަށްވައިލައިގޮށް`
    },
    web: {
      appFailedToBoot: 'ޕްރިވިއު އެޕް ބޫޓް ނުވެއްޖެ',
      serverNotFound: 'ސާވަރ ނުފެނުނު',
      failedToLoad: 'ޕްރިވިއު ލޯޑު ނުވެއްޖެ',
      tryAgain: 'އަލުން މަސައްކަތް ކުރޭ',
      restarting: 'OpenAmer އަލުން ރިސްޓާޓް ވަނީ...',
      askRestart: 'ސާވަރ އަލުން ރިސްޓާޓް ކުރުމަށް OpenAmer އަށް ބުނޭ',
      lookingRestart: taskId => `OpenAmer އަލުން ރިސްޓާޓް ކުރުމަށް ޕްރިވިއު ސާވަރެއް ހޯދަނީ (${taskId})`,
      restartingTitle: 'ޕްރިވިއު ސާވަރ އަލުން ރިސްޓާޓް ކުރަނީ',
      restartingMessage: 'OpenAmer ފަހުން ކަމެއް ކުރަނީ. ކަންކަން ކުރިއަށް ދާތަން ބެލުމަށް ޕްރިވިއު ކޮންސޯލް ބަލާ.',
      startRestartFailed: message => `ސާވަރ އަލުން ރިސްޓާޓް ކުރުން ފެށިނުވޭ: ${message}`,
      restartFailed: 'ސާވަރ އަލުން ރިސްޓާޓް ނުވެއްޖެ',
      hideConsole: 'ޕްރިވިއު ކޮންސޯލް ފޮރުވާ',
      showConsole: 'ޕްރިވިއު ކޮންސޯލް ބެރުވާ',
      hideDevTools: 'ޕްރިވިއު DevTools ގައިވާ',
      openDevTools: 'ޕްރިވިއު DevTools ހުޅުވާ',
      finishedRestarting: message =>
        `OpenAmer ޕްރިވިއު ސަރްވަރް ރިސްޓާޓް ކަމުގެ ފާރުވާ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ސަރްވަރް ރިސްޓާޓް ނައްކަށްވެ: ${message}`,
      unknownError: 'ޖާނުން އެރޮރް',
      restartedTitle: 'ޕްރިވިއު ސަރްވަރް ރިސްޓާޓް ކަމުގެ',
      reloadingNow: 'މިއާދަ ޕްރިވިއު ރިލޯޑް ކަރިވާނީ',
      restartFailedTitle: 'ޕްރިވިއު ރިސްޓާޓް ނައްކަށްވެ',
      restartFailedMessage: 'OpenAmer ސަރްވަރް ރިސްޓާޓް ކަމުން ނައްކަށްވެ',
      stillWorking:
        'OpenAmer ގެންނަން ކަމުން ދަނޑަނީ، އަދި ރިސްޓާޓް ނަތިޖާ ފަހު އެކުރެވެ ނަން. ސަރްވަރް ކޮމާންޑް ފޮރްގްރައްޑްގެ އެއްވެ ރަންގަށް އެކުރެވެއްވެ.',
      workspaceReloading: 'ވަރްކްސްޕޭސް ބަދަލް އައްވާ، ޕްރިވިއު ރިލޯޑް ކަރިވާނީ',
      fileChanged: url => `ފާއިލް ބަދަލު, ޕްރިވިއު ރިލޫޑިން: ${url}`,
      filesChanged: (count, url) => `${count} ފާއިލް ބަދަލު, ޕްރިވިއު ރިލޫޑިން: ${url}`,
      watchFailed: message => `ޕްރިވިއު ފާއިލް ނަން ވެއްޗު ނުވާނެ: ${message}`,
      moduleMimeDescription:
        'މޮޑުލް ސްކްރިޕްޓް ގައި މީމީ ޓާއިޕް ތައް ސަރުވަރުކުރަން. މި ދެރިވެރި ގެ ސްތޭޓިކް ފާއިލް ސަރުވަރް ވެއްޗަކު ވައިޓް/ރިއަކްޓް އެޕްޕް ދެވެލޮޕްމަންޓް ސަރުވަރުކުރަން.',
      loadFailedConsole: (code, message) => `ލޯޑް ފޭލްދު ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'ޕްރިވިއު ޕޭޖް އެދެރަށް ނުވާނެ.',
      openTarget: url => `އޮޕަން ${url}`,
      fallbackTitle: 'ޕްރިވިއު'
    }
  },
  zones: {
    showHeader: 'ހެޑަރް ބަލިވަރު',
    hideHeader: 'ހެޑަރް ގަތިވަރު',
    minimize: 'މިނިމައިޒް',
    restore: 'ރިސްޓޫރް',
    closeRunningTitle: 'ވަރުކުރުން ޓެއްބް ބަންދަނީ?',
    closeRunningBody:
      'މިހުން ޗެޓް ކާމު ކުރުން (އަތްވާ އިޔާގެ އިންޕްޓްގެ ކައްދަށް ވަގުތަކުރުން) އެކް. ޓެއްބް ބަންދާން އެއް ޓަރެއް ދިވެއިވަނީ — ސެޝަން އެއްގެ ޕްރޮގްރެސްސް ތައްޔާރުކުރުން އެކުރެއް ސައިޑްބާރްގެ އިން ފަތްތަށް މާރުވަނީ.',
    closeRunningConfirm: 'ޓެއްބް ބަންދަނީ',
    closeOthers: 'ބައްޖެއް ބަންދަނީ',
    closeToRight: 'ދައުރުގައި ބަންދަނީ',
    closeAll: 'ދިވެސް ބަންދަނީ',
    newSessionTab: 'ނަވް ސެޝަން ޓެއްބް',
    split: dir => `ބިހުން ${dir}`,
    move: dir => `މޫވް ${dir}`,
    dirUp: 'އުޕް',
    dirDown: 'नीचे',
    dirLeft: 'बाएं',
    dirRight: 'दाएं',
    pluginDisabled: pluginId => `ޕްލަގިން "${pluginId}" ނިސްކްރިއްޔާއިވެއް`,
    pluginDisabledBody: 'ސެޓިންގްސް → ޕްލަގިންސްގެ އިން އެއް ފައިވާ އެނޭބަލް ކުރަން ޕޭން މާރުވަނީ.',
    missingPane: paneId => `ދެއްކެއް ނެތް: ${paneId}`,
    editTitle: 'ތަރުތީބުތައް',
    editHint: 'ތަރުތީބެއް ނަގާ، ނުވަތަ ޕޭންތައް ޒޯންތަކާ ދެމެދު ދަމާލާ. ބަހާލުމަށް ޒޯނެއްގައި ރައިޓް-ކްލިކް ކުރޭ.',
    reset: 'ރީސެޓް',
    templates: 'ޓެމްޕްލޭޓްތައް',
    custom: 'ކަސްޓަމް',
    newGridLayout: 'އާ ގްރިޑް ތަރުތީބެއް',
    saveCurrentAs: 'މިހާރުގެ ތަރުތީބު ޓެމްޕްލޭޓެއްގެ ގޮތުގައި ސޭވް ކުރޭ',
    nameLayoutPlaceholder: 'މި ތަރުތީބަށް ނަނެއް ދޭ…',
    deletePreset: name => `ޑިލީޓް ${name}`,
    zoneEditorTitle: 'ޒޯން އެޑިޓަރ',
    editorHintPre: 'ބަހާލުމަށް ކްލިކް ކުރޭ · ',
    editorHintPost:
      'ލައިން އުކުލާލާއިރު ބަދަލުވޭ · ޒޯންތަކުގެ މެދުން ޑްރެގް ކޮށް އެއްކުރޭ · އެކުގައި ހިއްސާކުރާ ކޮޅުތައް ޑްރެގް ކޮށް ސައިޒް ބަދަލުކުރޭ',
    templateColumns: 'ކޮލަމްތައް',
    templateRows: 'ރޯތައް',
    templateGrid: 'ގްރިޑް',
    templatePriority: 'އަހައްމިއްޔަތު',
    zoneTag: index => `ޒޯން ${index}`,
    mergeZones: count => `${count} ޒޯންތައް އެއްކުރޭ`,
    customZoneName: count => `ޚާއްޞަ ${count}-ޒޯން`,
    layoutNamePlaceholder: fallback => `ލޭއައުޓްގެ ނަން (${fallback})`,
    saveApply: 'ސޭވް ކޮށް ތަތްބީޤުކުރޭ',
    notExpressible:
      'މި ތަރުތީބު އެކުގައި ފިޓްވޭ (ޕިންވީލް) — ދެންވެސް ނެސްޓެޑް ސްޕްލިޓްތަކުން ބަޔާންކުރެވޭކަށް ނުހުންނަ',
    zoneCount: count => `${count} ޒޯންތައް`
  },
  assistant: {
    thread: {
      loadingSession: 'ސެޝަން ލޮޑިންކުރެން',
      showEarlier: 'ފުރަތުން މައުން ވަދާންދުކުރެން',
      loadingResponse: 'OpenAmer ޖެސައި ލޮޑިންކުރެން',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ބައިންދުކުރެން',
      today: time => `މިއައިން، ${time}`,
      yesterday: time => `އިއްޕުވެސް، ${time}`,
      copy: 'ކޮޕީ',
      refresh: 'ފައިއްލަން',
      moreActions: 'އިތުން ކަނުމައުން',
      branchNewChat: 'އާ ޗެޓެއްގައި ބްރާންޗް',
      dismissError: 'އެރަރު ދޫކުރޭ',
      readAloudFailed: 'އަޑުފައްޗަށް ކިޔެވުން ނާކާމިޔާބު',
      preparingAudio: 'އޯޑިއޯ ތައްޔާރުކުރަނީ...',
      stopReading: 'ކިޔެވުން ހުއްޓުވާ',
      readAloud: 'އަޑުފައްޗަށް ކިޔައިދޭ',
      editMessage: 'މެސެޖް އެޑިޓްކުރޭ',
      expandMessage: 'މެސެޖް ފުޅާކުރޭ',
      scrollToBottom: 'ތިރިއަށް ސްކްރޯލްކުރޭ',
      stop: 'ހުއްޓާ',
      restorePrevious: 'ކުރީގެ ޗެކްޕޮއިންޓް ރީސްޓޯކުރޭ',
      restoreCheckpoint: 'ޗެކްޕޮއިންޓް ރީސްޓޯކުރޭ',
      restoreFromHere: 'ޗެކްޕޮއިންޓް އަލުން ގާއިމުކުރުން — މި ޕްރޮމްޕްޓުން އަލުން ފަށާ',
      restoreTitle: 'މި ޗެކްޕޮއިންޓަށް އަލުން ގާއިމުކުރަން vē entanto؟',
      restoreBody: 'މި ޕްރޮމްޕްޓް އެކް ދެއްވެ އަލްވާން ކުރާން ދިރުން ހުށްފި، ޕްރޮމްޕްޓް މި ހަލަ އަހަރުކޮށްފި ދައްރުވެ.',
      restoreConfirm: 'ގާއިމުކޮށް އަލުން ފަށާ',
      restoreNext: 'ހަމަ following ޗެކްޕޮއިންޓް ގާއިމުކުރުން',
      goForward: ' ရှަގަށް ދިއުން',
      sendEdited: 'އިސްލާހުކުރި މެސެޖް ފޮނުވުން',
      attachingFile: 'އެޓޭޗްކުރަމުން...'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ގެޓްވޭ ކHިލާކޮށްފައެއް ނުވެއެވެ',
      sendFailed: 'ހުއްދަދީ ފަހުބަސް ފޮނުވޭން ނުහැެއްޓުނެވެ',
      run: 'रन',
      command: 'ކަމަންޑް',
      moreOptions: 'އިތުރު ހުއްދަ ഓޕްޝަންތައް',
      allowSession: 'މި ސެޝަން ހުއްދަދޭ',
      alwaysAllowMenu: 'ހަމަށް އަލްވާން…',
      jumpToApproval: 'ހުއްދަ ބޭނުން',
      reject: 'ރަފްދުކުރޭ',
      alwaysTitle: 'މި ކޮމާންޑަށް އަބަދުވެސް ހުއްދަ ދޭންތޯ?',
      alwaysDescription: pattern =>
        `މި އެކް ޕަޓްޓަން “${pattern}” އައްވަލައިވާލިސްތަކު އަލްވާންލިސްޓް (~/ .openamer/config.yaml) ކުރާން ދިރުން ހުށްފި. OpenAmer މި ދެރިކޮށްފި ކޮމާންޑް އެކް ހަލަ ޕުށްވާނީ ނަން އަށް ސެޝަން އަށް އަންނަ މުސްތަކު ވަގުތަށް ފިހުން.`,
      alwaysAllow: 'އަބަދުވެސް ހުއްދަދޭ'
    },
    clarify: {
      notReady: 'Clarify request އަދި ހުރިގޮތެއް ނުޖެހޭ',
      gatewayDisconnected: 'OpenAmer gateway ލިންކްކޮށްފައެއް ނުޖެހޭ',
      sendFailed: 'Clarify response ފޮނުވޭން ނުޖެހޭ',
      loadingQuestion: 'ސުވާލް ލޯޑްވަނީ…',
      other: 'އခြား (ޖަވާބު ޓައިޕް ކުރޭ)',
      placeholder: 'ޖަވާބު ލިޔުއްވާ…',
      skip: 'ކަނޑަހthrowing',
      skipped: 'ކަނޑަހthrowing ކުރީ',
      continueLabel: 'މިނިވަން',
      lateAnswer: (question, choice) => `Re: "${question}" — އަހަރެންގެ ޖަވާބު: ${choice}`,
      lateAnswerTip: 'މި ޖަވާބު ފޮލޯ-އަޕް މެސެޖެއްގެ ގޮތުގައި ތައްޔާރުކުރޭ',
      lateAnswerHint:
        'މި ޕްރޮމްޕްޓް ވަގުތަށް ބަލާން ނަން. އޮޕްޝަން އެކް އަތްވާ ކުރާން ދައްރުވެ ފޮލްލޮއްވައް މެސޭޖް އެކް ދައްރުވެ.'
    },
    tool: {
      code: 'कोड',
      copyCode: 'ކޯޑް ކޮޕީކުރޭ',
      renderingImage: 'އިމޭޖް ތައްޔާރުކުރަމުން',
      copyOutput: 'އައުޓްޕުޓް ކޮޕީކުރޭ',
      copyCommand: 'ކޮމމާންޑް ކޮޕީކުރޭ',
      copyContent: 'މުހﺘަވާ ކޮޕީކުރޭ',
      copyUrl: 'އުރލް ކޮޕީ ކުރޭ',
      copyResults: 'ނަތީޖާތައް ކޮޕީ ކުރޭ',
      copyQuery: 'ކުއެރީ ކޮޕީ ކުރޭ',
      copyFile: 'ފައިލް ކޮޕީ ކުރޭ',
      copyPath: 'މަގު ކޮޕީ ކުރޭ',
      outputAlt: 'ޓޫލްގެ ނަތީޖާ',
      rawResponse: 'އަސްލު ޖަވާބު',
      copyActivity: 'ހަރަކާތް ކޮޕީ ކުރޭ',
      recoveredOne: '1 ފޭލް ވި ސްޓެޕް ފަހުން ދިރިއެޅިފައި',
      recoveredMany: count => `${count} ފޭލް ވި ސްޓެޕްތަކުގެ ފަހުން ދިރިއެޅިފައި`,
      failedOne: '1 ސްޓެޕް ފޭލް ވި',
      failedMany: count => `${count} ސްޓެޕްތައް ފޭލް ވި`,
      statusRunning: 'އަނުނުމަނު',
      statusError: 'ބައްރު',
      statusRecovered: 'ބަލްސާފެއްޓެ',
      statusDone: 'ފެނުމެވެއިން',
      actions: {
        read: 'पढ़ें',
        reading: 'ކަނުނުކަލުނު',
        opened: 'खुला',
        opening: 'ބަރުނުކުނު',
        failedToOpen: 'ބަރުނުކުނުފެއްޓެ',
        searched: 'खोजा',
        searching: 'ހަސުރުނުކަލުނު',
        ran: 'އަނުނުމެ',
        running: 'އަނުނުމަނު',
        ranCode: 'ކޯޑު އަނުނުމެ',
        runningCode: 'ސޮލްފިޕް ކުރިމު'
      },
      prefixes: {
        browser: 'ބްރައުޒަރ',
        web: 'वेब'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ދުވަނީ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ދުވަނީ ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'ޕޭޖް އެލިމަންޓެއް ކްލިކް ކުރެވިއްޖެ',
          pending: 'ޕޭޖް އެލިމަންޓެއް ކްލިކް ކުރަނީ',
          pendingAction: 'ކްލިކް ކުރަނީ'
        },
        browser_fill: {
          done: 'ފޯމް ފީލްޑެއް ފުރިއްޖެ',
          pending: 'ފޯމް ފީލްޑެއް ފުރަނީ',
          pendingAction: 'ފުރަމުން'
        },
        browser_navigate: {
          done: 'ޞަފްޙާ ހުޅުވިއްޖެ',
          pending: 'ޞަފްޙާ ހުޅުވަމުން',
          pendingAction: 'ހުޅުވަމުން'
        },
        browser_snapshot: {
          done: 'ޞަފްޙާގެ ސްނެޕްޝޮޓް ނަގައިފި',
          pending: 'ޞަފްޙާގެ ސްނެޕްޝޮޓް ނަގަމުން',
          pendingAction: 'ނަގަމުން'
        },
        browser_take_screenshot: {
          done: 'ސްކްރީންޝޮޓް ނަގައިފި',
          pending: 'ސްކްރީންޝޮޓް ނަގަމުން',
          pendingAction: 'ނަގަމުން'
        },
        browser_type: {
          done: 'ޞަފްޙާގައި ޓައިޕްކޮށްފި',
          pending: 'ޞަފްޙާގައި ޓައިޕްކުރަމުން',
          pendingAction: 'ޓައިޕްކުރަނީ'
        },
        clarify: {
          done: 'ސުވާލެއް އަހައިފި',
          pending: 'ސުވާލެއް އަހަނީ',
          pendingAction: 'އަހަނީ'
        },
        cronjob: {
          done: 'ކްރޮން ޖޯބް',
          pending: 'ކްރޮން ޖޯބް ޝެޑިއުލްކުރަނީ',
          pendingAction: 'ޝެޑިއުލްކުރަނީ'
        },
        edit_file: {
          done: 'ފައިލް އެޑިޓްކޮށްފި',
          pending: 'ފައިލް އެޑިޓްކުރަނީ',
          pendingAction: 'އެޑިޓްކުރަނީ'
        },
        execute_code: {
          done: 'ކޯޑް ރަންކޮށްފި',
          pending: 'ސްކްރިޕްޓްކުރަނީ',
          pendingAction: 'ސްކްރިޕްޓްކުރުން'
        },
        image_generate: {
          done: 'އިމޭޖް އުފައްދާފައި',
          pending: 'އިމޭޖް އުފައްދަނީ',
          pendingAction: 'އުފައްދަނީ'
        },
        list_files: {
          done: 'ލިސްޓްކޮށްފައިވާ ފައިލްތައް',
          pending: 'ފައިލްތައް ލިސްޓްކުރަނީ',
          pendingAction: 'ލިސްޓްކުރަނީ'
        },
        patch: {
          done: 'ޕެޗްކޮށްފައިވާ ފައިލް',
          pending: 'ފައިލް ޕެޗްކުރަނީ',
          pendingAction: 'ޕެޗްކުރަނީ'
        },
        read_file: {
          done: 'ފައިލް ކިޔާފައި',
          pending: 'ފައިލް ކިޔަނީ',
          pendingAction: 'ކިޔަމުންދަނީ'
        },
        search_files: {
          done: 'ފައިލުތަކުގައި ހޯދާފި',
          pending: 'ފައިލުތަކުގައި ހޯދަމުންދަނީ',
          pendingAction: 'ހޯދަމުންދަނީ'
        },
        session_search_recall: {
          done: 'ސެޝަން ތާރީޚް ހޯދާފި',
          pending: 'ސެޝަން ތާރީޚް ހޯދަމުންދަނީ',
          pendingAction: 'ހޯދަމުންދަނީ'
        },
        terminal: {
          done: 'ކޮމާންޑް ދުއްވާފި',
          pending: 'ކޮމާންޑް ދުއްވަމުންދަނީ',
          pendingAction: 'ދުއްވަމުންދަނީ'
        },
        todo: {
          done: 'ޓޯޑޯތައް އަޕްޑޭޓްކޮށްފި',
          pending: 'ޓޯޑޯތައް އަޕްޑޭޓްކުރަމުންދަނީ',
          pendingAction: 'އަސުރަންނަށްމު'
        },
        vision_analyze: {
          done: 'ނިމާން ރަންވެސްނަށްމު',
          pending: 'ނިމާން ރަންވެސްނަނުންމު',
          pendingAction: 'ރަންވެސްނަނުންމު'
        },
        web_extract: {
          done: 'ވެސްޕޭޖެޕް ކަންނަށްމު',
          pending: 'ވެސްޕޭޖެޕް ކަންނުންމު',
          pendingAction: 'ކަންނުންމު'
        },
        web_search: {
          done: 'އިންޓްނެޓް މުރިހާރަންނަށްމު',
          pending: 'އިންޓްނެޓް މުރިހާރަންނަނުންމު',
          pendingAction: 'މުރިހާރަންނަނުންމު'
        },
        write_file: {
          done: 'ފައުން ބަދުރަންނަށްމު',
          pending: 'ފައުން ބަދުރަންނަނުންމު',
          pendingAction: 'އެޑިޓް ކުރަނީ'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ގެ ގޭޓްވޭ ގުޅިފައި ނުވޭ',
    sudoSendFailed: 'sudo ޕާސްވޯޑް ފޮނުވޭ ނުދުވި',
    secretSendFailed: 'ސިއްރު ފޮނުވޭ ނުދުވި',
    sudoTitle: 'އިދާރީ ޕާސްވޯޑް',
    sudoDesc:
      'އިޚްތިޔާރީ އަމުރެއް ހިންގުމަށް OpenAmer އަށް ތިބާގެ sudo ޕާސްވޯޑް ބޭނުންވެއެވެ. މިއީ ތިބާގެ ލޯކަލް އެޖެންޓަށް ފޮނުވޭނީ އެކަނިއެވެ.',
    sudoPlaceholder: 'sudo ޕާސްވޯޑް',
    secretTitle: 'ސިއްރު ބޭނުން',
    secretDesc: 'ކުރިއަށް ދިއުމަށް OpenAmer އަށް ކްރެޑެންޝަލެއް ބޭނުންވެއެވެ.',
    secretPlaceholder: 'ސިއްރު އަގު'
  },
  desktop: {
    audioReadFailed: 'ރެކޯޑްކުރެވިފައިވާ އަޑު ކިޔަން ނުލިބުނު',
    sessionUnavailable: 'ސެޝަން ލިބެން ނެތް',
    createSessionFailed: 'އެއް އެއް އެއް',
    promptFailed: 'ޕްރޮމްޕްޓް ނުކުރެވުނު',
    providerCredentialRequired: 'ފުރަތަމަ މެސެޖް ފޮނުވުމުގެ ކުރިން ޕްރޮވަައިޑަރ ކްރެޑެންޝަލްއެއް އިތުރުކުރޭ.',
    emptySlashCommand: 'ఖాލީ ஸ்ލެޝް ކޮމާންޑް',
    desktopCommands: 'ޑެސްކްޓޮޕް ކޮމާންޑްސް',
    skillCommandsAvailable: count => `${count} ސްކިލް ކޮމާންޑްސް ಲިބެން`,
    warningLine: message => `އިރުޝާދު: ${message}`,
    yoloArmed: 'މި ޗެޓަށް YOLO އެކްޓިވް',
    yoloOff: 'YOLO އޮފް',
    yoloSystem: active => `މި ސެޝަނަށް YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'ޔޯލޯ',
    yoloToggleFailed: 'YOLO ބަދަލު ކުރެވުނު ނުޖެހުނު',
    profileStatus: current =>
      `ޕްރޮފާއިލް: ${current}. /profile <name> އެކު "ނަވް ސެޝަން" ޕިކަރަށް އިސްތިއްމާލުކޮށް އަންނަ ޕްރޮފާއިލްގެ ކަޗް އެކުރުން ކުރާން ފައިވާ.`,
    unknownProfile: 'ޖާނިވެ ޕްރޮފާއިލް',
    noProfileNamed: (target, available) => `"${target}" ނަމެއް ޕްރޮފާއިލް އެކު. އަވޭލަބަލް: ${available}`,
    newChatsProfile: name => `ނަވް ކަޗްސް ޕްރޮފާއިލް ${name} އިސްތިއްމާލުން.`,
    setProfileFailed: 'ޕްރޮފާއިލް ސެޓް ކުރާން ނައްމަން',
    sttDisabled: 'ބޮލިބަސް-ތެކްސްޓް ސެޓިންގްސްގެ ނިޔަމުލްގެ އެއް.',
    stopFailed: 'ސްޓޮޕް ފޭލްއްދަ',
    regenerateFailed: 'ރިޖެނެރޭޓް ފޭލްއްދަ',
    editFailed: 'އެޑިޓް ފޭލްއްދަ',
    resumeFailed: 'ރިސުމް ފޭލްއްދަ',
    resumeStrandedTitle: 'މި ސެޝަން ލޯޑް ކުރާން ނައްމަން',
    resumeStrandedBody:
      'މި ސެޝަންގެ ކަނެކްޝަން ފޭލްއްދަ އެކު އޮޓޮމޭޓިކް ރިޓްރާއި ބައްދަލްވެ. ގޭޓްވޭ ރަންނަ އެއް ޖާންނަ، ތެރެ ފައިވާ ދައްވާސް.',
    resumeRetry: 'އަލުން މަސައްކަތްކުރޭ',
    nothingToBranch: 'ބްރާންޗްކުރަން އެއްޗެއް ނެތް',
    branchNeedsChat: 'ބްރާންޗްކުރުމުގެ ކުރިން ޗެޓެއް ފަށާ ނުވަތަ އަލުން ދުއްވާ.',
    sessionBusy: 'ސެޝަން މަޝްޣޫލު',
    branchStopCurrent: 'މި ޗެޓް ބްރާންޗްކުރުމުގެ ކުރިން މިވަގުތުގެ ޓާން ހުއްޓާ.',
    branchNoText: 'މި މެސެޖުގައި ބްރާންޗްކުރަން ޓެކްސްޓެއް ނެތް.',
    branchTitle: n => `ޑްރާފްޓް: ބްރާންޗް #${n}`,
    branchFailed: 'ބްރާންޗް ނާކާމިޔާބު',
    deleteFailed: 'ޑިލީޓް ނާކާމިޔާބު',
    archived: 'އާކައިވްކޮށްފައި',
    archiveFailed: 'އާކައިވް ނާކާމިޔާބު',
    cwdChangeFailed: 'މަސައްކަތްކުރާ ޑިރެކްޓަރީ ބަދަލުކުރުން ނާކާމިޔާބު',
    cwdStagedTitle: 'Working directory ސްޓޭޖްކުރި',
    cwdStagedMessage: 'މިޔަން ޑެސްޓޮޕު ބެކެންޑު ރިސްޓާޓް ކުރިންދެން ސެސްޝަން ބަންދުވޭ ޗެކު ބަންދުވޭ.',
    modelSwitchFailed: 'މޮޑެލް ބަދަލުކުރުމުގައި މައްސަލައެއްޖެ',
    sessionExported: 'ސެޝަން އެކްސްޕޯޓްކުރި',
    sessionExportFailed: 'ސެޝަން އެކްސްޕޯޓްކުރުން ނުޖެހޭ',
    imageSaved: 'އިމޭޖް ސޭވްކުރި',
    downloadStarted: 'ޑައުންލޯޑް ފެށުނެވެ',
    restartToUseSaveImage: 'Save Image ބޭނުންކުރުމަށް OpenAmer Desktop ރީސްޓާޓް ކުރޭ.',
    restartToSaveImages: 'އިމޭޖް ސޭވްކުރުމަށް OpenAmer Desktop ރީސްޓާޓް ކުރޭ',
    imageDownloadFailed: 'އިމޭޖް ޑައުންލޯޑްކުރުމުގައި މައްސަލައެއްޖެ',
    openImage: 'އިމޭޖް ހުޅުވާލޭ',
    downloadImage: 'އިމޭޖް ޑައުންލޯޑްކުރޭ',
    savingImage: 'އިމޭޖް ސޭވްކުރަމުން...',
    imagePreviewFailed: 'އިމޭޖް ޕްރިވިއު ނުޖެހޭ',
    imageAttach: 'އިމޭޖް އެޓޭޗްކުރޭ',
    imageWriteFailed: 'ޑިސްކަށް އިމޭޖް ލިޔުމުގައި މައްސަލައެއްޖެހި',
    imageAttachFailed: 'އިމޭޖް އެޓޭޗްކުރުމުގައި މައްސަލައެއްޖެ',
    attachImages: 'އިމޭޖްތައް އެޓޭޗްކުރޭ',
    clipboard: 'ކްލިޕްބޯޑް',
    noClipboardImage: 'ކްލިޕްބޯޑްގައި އިމޭޖެއް ނުފެނޭ',
    clipboardPasteFailed: 'ކްލިޕްބޯޑުން ޕޭސްކުރުމުގައި މައްސަލައެއްޖެ',
    dropFiles: 'ފައިލްތައް ޑްރޮޕްކުރޭ',
    handoff: {
      pickPlatform: 'ތަނެއް ఎކުލަހާލާ',
      success: platform => `އެއް އެއް އެއް ${platform}. އެއް އެއް އެއް އެއް އެއް`,
      systemNote: platform => `↻ އެއް އެއް އެއް ${platform} — އެއް އެއް އެއް އެއް އެއް`,
      failed: error => `ހޭންޑްއޮފް ނުކުރެވުނި: ${error}`,
      timedOut: 'އެއް އެއް އެއް އެއް އެއް އެއް އެއް އެއް އެއް'
    }
  },
  errors: {
    genericFailure: 'މައްސަލައެއްޖެހި',
    boundaryTitle: 'އިންޓަފޭސްގައި މައްސަލައެއްޖެހި',
    boundaryDesc: 'އެއް އެއް އެއް އެއް އެއް އެއް އެއް',
    reloadWindow: 'ވިންޑޯ ރީލޯޑްކުރޭ',
    openLogs: 'ލޮގްތައް ހުޅުވާލޭ'
  },
  ui: {
    search: {
      clear: 'ސަރޗް ސާފުކުރޭ'
    },
    pagination: {
      label: 'ސަފްހާކުރުން',
      previous: 'ކުރީ',
      previousAria: 'ކުރީ ސަފްހާއަށް ދާ',
      next: 'ދެން',
      nextAria: 'ދެން އޮންނަ ސަފްހާއަށް ދާ'
    },
    sidebar: {
      title: 'ސައިޑްބާރ',
      description: 'މޯބައިލް ސައިޑްބާރ ދައްކާ.',
      toggle: 'ސައިޑްބާރ ޓޮގްލްކުރޭ'
    }
  },
  menu: {
    file: 'ފައިލް',
    view: 'ވިއު',
    agent: 'އޭޖެންޓް',
    help: 'ހެލްޕް',
    newSession: 'ނަވް ސެޝަން',
    settings: 'ސެޓިންގްސް',
    sidebar: 'ސައިޑްބާ',
    fileBrowser: 'ފައިލް ބްރައުޒަރ',
    layoutEditor: 'ލޭއައުޓް އެޑިޓަރ',
    skills: 'ހުނަރުތައް',
    cron: 'ކައްސެއް ޖޮބައިން',
    profiles: 'ޕްރޮފައިލްތައް',
    agents: 'އެޖެންޓުން',
    artifacts: 'އާޓިފެކްޓްތައް',
    keybinds: 'ކެޑުރޯޑު ކުރިސްޓޯޓް',
    about: 'OpenAmer އާބަުތު',
    search: 'ހޯދާ',
    language: 'ބަހަ',
    theme: 'ތީމް',
    themeLight: 'ލައިޓް',
    themeDark: 'ޑާކް',
    themeSystem: 'ސިސްޓަމް'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent ތައްޔާރެވެ.',
          'މިއަދު އަޅުގަނޑުމެން কী ބިލްޑް ކުރަނީ؟',
          'ඕނෑම ތަނަކުން ފަށާލޭ.',
          'އެއް އެއް އެއް އެއް އެއް އެއް އެއް',
          'ތިޔަ ތައްޔާރުވުމުން އަޅުގަނޑު ތައްޔާރެވެ.'
        ],
        bodies: [
          'ސުވާލެއް అසާ، އެރަރއެއް ޕޭސްޓްކުރާ، ނުވަތަ ރިޕޯއަކަށް ލަނޑުކުރޭ. އަޅުގަނޑަށް ކޯޑް ކިޔެވޭ، ޓޫލްތައް ހިނގާ، އަދި ޝިޕްކުރުމަށް އެހީތެރިވެދޭ.',
          'އެއް އެއް އެއް އެއް އެއް އެއް އެއް',
          'އެއް އެއް އެއް އެއް އެއް އެއް އެއް',
          'އެއް އެއް އެއް އެއް އެއް އެއް އެއް',
          'ޓާސްކެއް، ސުވާލެއް، ނުވަތަ ސްނިޕެޓެއް ލިޔުއްވާ. އަޅުގަނޑު ސެޝަން ހަނދާންކުރޭ، ސޯސްތައް ހިވާލުކުރޭ، އަދި ނުޖެހޭ ހިނގާពេល ހުއްޓި ހỏiބާނެ.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ އަޅުގަނޑުމެން ކީއްތޯ ހެކް ކުރަނީ؟',
          '*ސްޓްރެޗް* ކޯޑްކުރަން ތައްޔާރެވެ، nya',
          'މްރްރްޕް! އައު ސެޝަނެއް ހުޅުވައިފި',
          'ލަފާކޮށް، ނަޚުލިތައް އެކުލަވާލާ',
          'ނިޔާ~ އޮޕެނއެމަރ ރިޕޯޓިން'
        ],
        bodies: [
          'ފައިލު ޕޭސްޓް ކުރު، ބަގު ތިބާ ކުރު، އަތަވާ ރިޕޯ ދިއްވާ. ނަން ފޭލްނިން ޓެސްޓް މެއް ޕައުންސް ކުރިން ދިއްވާ ކްލީން ޑިފްސް އެކުރިން، ނިޔާން~',
          'ޓެސްކް ވަސްފް ކުރު. ނަން ޕޭޗް ކުރިން، ޓެސްޓް ކުރިން، އެއް ޕީއާއްރް މެ ޕަރް ކުރިން. ހަދާރު - ނަން އިންޔޫޒްއް އިމްޕޯޓްސް ކައިން ނިޕް ކުރިން!',
          'ނަންގެ ގޯލް ދެއްވާ، ނަން އެއް ކޯޑްބޭސް ތައް ޕިއްލައް ކުރިން. ރީޑްސް، އެޑިޓްސް، ރަންސް - ދިވެއް ޓްވިޗީ ތޭލް އެކާން.',
          'އެރޮރް އަތަވާ ޕްލާން ޕޭސްޓް ކުރު. ނަން ޑީބަގް ކުރިން ހަންދަކު ނަން ހަންދަކު: ހަމައްވެ، ފައިލައް، ވަގުތަކު ޒޫމީ އެކާން.',
          'ބަލަން ކިޔަވެ، ނަން އެއްވެ ފައިލް ރީދުން، އެއްވެ ޓެސްޓް ރަންސް ކުރިން، އެއްވެ ބްރެންޗް ދައިރު ކޮމިޓް އެކާން ކާލުލް ކުރިން.'
        ]
      },
      concise: {
        headlines: ['އަދިވެ.', 'އިންޕްޓް ކައިދުން ބަލްއެއް.', 'ގޯ.', 'ބަލްއެއް އިންތިވާރު.', 'އެއްވެ މޫވް.'],
        bodies: [
          'ޓެސްކް ވަސްފް ކުރު. ނަން އެއް ކުރިން.',
          'ކޯޑް، އެރޮރްސް، އަތް ގޮލް ޕޭސްޓް ކުރުން. ކޮތް ޖަވާބު، ދެއްވެ އެޑިޓްސް۔',
          'ޕޫޗުން. އަހަރުން ފާއިލްސް، ޓެސްޓް ރަން، ޕެޓްޗްސް ސިޕް ކުރަން. ފިލްއަރް ނޮން۔',
          'އެކް ލާއިން ބަސް. އަހަރުން ވެސްތް އެކުން ދަން އަހަރުން މައްޙުން۔',
          'ކޮމާންޑް، ޕްރަޝްނަ، އަތް ފާއިލް ޕާތް. ބާގު އަހަރުން ހެންދުން۔'
        ]
      },
      creative: {
        headlines: [
          'އެކް ކޮރީ ރީޕޯ، އެކް ވޭޓިން ކާރްސަރް',
          'ނަވާސް ކަންވާސް، ގަރަމް ކޮމްޕައިލަރް',
          'އެންމެ އެކްތާކު ކުރަން',
          'ނަވާސް ފާއިލް، ނަވާސް އަވާކާށް',
          'މައްސް ޕެޓްޗް އިން'
        ],
        bodies: [
          'ކަން ބަންޑުން؟ އެކް އަޔިދީއް، އެކް ހާފް-ބްރޯކަން ފަންކްޝަން، އަތް ސްވަޕްނަ ޕޭސްޓް ކުރުން. އަހަރުން ދަން ޝޭޕް ކުރަން۔',
          'އެކް ސްޕާކް ދެވެ - ފީޗަރް، ރީފަކްޓަރް، ވައިލްޓް ޕްރޮޓޮޓާއިޕް - އެން އަހަރުން ދަން ކޯޑް ބަދަލުން ކުރަން އެކުން އަންނަށް ރަންގަޅުން۔',
          'ވަރަން ނޮން އަވާސް ދަން ދިވެއްވެ. އަހަރުން ޓެސްޓް، ފާއިލްސް، އެއްޕައިސް ޕްއުލް ކުރަން އެކް ކާމު ދްރާފްޓް އިން۔',
          'އަށް އެއް، ސާފް ނުވާން. މަރުން ފުރުމ޲ން ބަރުން، މަރުން ފުރުމ޲ން ތަރުން، ދުވަރުން ބަރުން އަށް ބަރުން ލައިން ބަރުން.',
          'ތިޔަން ބަރުން މަންދަން ބަރުން އަށް ބަރުން ނުންނަން. މިން މަންދަން ބަރުން އަށް ބަރުން، ސނިޔާން ބަރުން ބަރުން، ތަރުން ކުރިން ކޮމިން ބަރުން އަށް ބަރުން.'
        ]
      },
      helpful: {
        headlines: [
          'ތިޔަ ތައްޔާރުވުމުން އަޅުގަނޑު ތައްޔާރެވެ',
          'މިއަދު އަހަރެން ކިހިލެއް އެހީތެރި and 되?',
          'ચાલો ފަށަމިމު',
          'ކަލޭގެ and ބޭނުންވާ އެއްޗެއް ပြောުއްވާ',
          'ސަލާމް، OpenAmer އުޅެއެވެ'
        ],
        bodies: [
          'ރިޕޯ ބަންދުވޭ، ޓެސްޓް ރަން ކުރިންދެން، ބަގާ ބުރުވޭ ނުވާ ރެޕޯ ބަންދުވޭ، ޕރ ބަންދުވޭ ނުވާ މިއިން ބަންދުވޭ. ތިޔާން ފައިން ސެކްރެސް ބަންދުވޭ.',
          'ފައިން ފަހަން ބަރުން އަށް ބަރުން، ފުރުން ބަރުން ޕެސްޓުން ބަރުން، ދުވަރުން ބަރުން ބަރުން އަށް ބަރުން ނުންނަން. މިން އަށް ބަރުން ބަރުން ނުންނަން.',
          'ބަރުން: މިން ޑިފް ރިވިއުން ބަރުން، ޓެސްޓް ސުޓް ރަން ބަރުން، ދުވަރުން ބަރުން ފައިން ބަރުން އަށް ބަރުން ނުންނަން. މިން ކޮޑް ބަރުން ބަރުން އަށް ބަރުން ސާއިން ބަރުން.',
          'ފައި ފައިން ނިމިއް ބަރާއިން ވަކިން ސާބަތާއިން މަރުން ބަރާއިން ތަން ނުމިން އަށް ބޭނުން. މަރުން ބަރާއިން ތަން ވަކް ބޭނުން.',
          'ރިޕޯ ޕާތް އަށް މަސައްލާ ސްކަރުވެ. ޖަވާބު ސްޕްޝްޓް ކުރާނީ އެކު ފައިލު ލިންކް ކުރާނީ.'
        ]
      },
      hype: {
        headlines: [
          'އެދެން! ޝިޕް ކުރާން ޕައްވެއްޖެ!',
          'OPENAMER އޮންލައިން. އެދެން!',
          'ނަވާ ސެޝަން، އަނަންޓް ވިން',
          'ކާމިލަށް ތައްޔާއްކުރާ',
          'ޕައްވެއްޖެ. ބައްވަށް ޕައްވެއްޖެ. ބައްވަށް ބައްވަށް ޕައްވެއްޖެ.'
        ],
        bodies: [
          'ބަގް، ރިޕޯ، ވައިލްޑް ފީޗަރް އަޔިޑިއާ ޕޭސްޓް ކުރެ - އަހަރެން ލޮކްޑް އިން. ކްލީން ޑިފްސް. ގްރީން ޓެސްޓް. މިއާ ވަނަކު.',
          'ތައްޔާއްކުރު ދިއްވެ އެކު އަހަރެން ދިދުރު. ފައިލު ރީޑް، ޓެސްޓް ރަން، ޕީއާއްއަރް އޮޕަން - އެންމެ ދައްވަސް ހާރަށް ނޮން، ދޮސްތު.',
          'މި ބަގް ހަދާ އެކު ހައްވާ. އަހަރެން ރީޑް، ޕޭޗް، ޓެސްޓް، ކޮމިޓް ކުރާނީ އެކު އަހަރެންގެ އަހު ތަބައްކަށް. އެދެން!',
          'ތައްޔާއްކުރު ވަސްފް ކުރެ. އަހަރެން ފައިލު ދަތުރު، ފޭލް ޓެސްޓް ކްރަޝް ކުރާނީ، ކޮމިޓް އެކު ދެއްވެ. އެދެން އެދެން އެދެން.',
          'ތިން ޓާއްޕޯ އަށް ބައްވަށް ރިފޭކްޓަރް - މައްސަލާ ނޮން. އަހަރެން ދައްވަސް ކްލީން ކޯޑް ޝިޕް ކުރާނީ. ތައްޔާއްކުރު ނަން ކުރެ އެދެން ކާމު ކުރާނީ.'
        ]
      },
      kawaii: {
        headlines: [
          'ހިއްއި! އެހީވާން ތައްޔާރު! (^_^)',
          'އޯޕަންއެމަރ-ޗާން މިހިރީ! <3',
          'އެކު ކޯޑް ގެންނަށް!! :3',
          'މިއާ ދެއްވި ބަލާނަށް~',
          'ތައްޔާއްރު އެކު ބައްސް! (>.<)'
        ],
        bodies: [
          'ބަގު އަށް ފައިލް ޕާތް ލައްގާ ދައްކަލް މި ދިރުން ކުރާން. ޓެސްޓްސް، ޑިފްސް، PRs - ދިވެހި އެކްކާ ކޭއްޔަތުގެ އެކްކާ! *sparkle*',
          'އެންމެ ކޮށްތަކު ދިން ކުރުން ދެއްވި ތެލްމެ! އަހަރެން ރިފަކްޓަރުސް، ކުޑަ ހެލްޕަރުސް، އެކްކާ ބައްޑައް ބަހު ރިޕޯސް ދިވެހި (>w<)',
          'އެރޯރު އަށް، ލަކުތަކު އަށް، އަށް ފޯލްޑަރު ދެއްވި. މި އެދެން ބައްސް ކުރި އެކްކާ ލޯލް އެކްކާ އެކް ކްލީން ކޮމިޓް މެސޭޖު!',
          'އޮންތަކް އެކް ވަގުތަކު، ބައްސް ކުރި! މި ޓެސްޓްސް ރަން ކުރި، ފައިލްސް ޕޭޗް ކުރި، މިއާ ރިޕޯ ކޮޒީ ވަންދިކޮށްފި ކުރި <3',
          'ހައި ކުރި އަށް ސްޓޭކް ޓްރޭސް ލައްގާ! އޮންތަކް ކުޑަ ކުޑަކު، ރިޕޯ ބަހު އަލިވެ. އެކު އަލިވެ ކުރި ގެންނަށް!'
        ]
      },
      noir: {
        headlines: [
          'އަންތަރަ ރިޕޯ، އަންތަރަ ބަރިސް ރާތު',
          'ކާސަރް ބްލިންކް ކުރާ. އަހަރެންގެ ބައްސް.',
          'OpenAmer. ކޯޑް އިންވޭސްޓިގޭޓަރު.',
          'ބައްސް ރާތު، އޮޕަން ޕްރޮމްޕްޓް',
          'ކުޑަކުށެއް ވެސް ދޫކުރާނެ ނޫން'
        ],
        bodies: [
          'އުނދަގޫވާކަން ބުނޭ. ފައިލްތައް ކިޔާ، އަނގުލިފިލާ ހޯދާ، އަދި ހެނދުނު މޭޒުމަތީ ޑިފްއެއް ބަހައްޓާނަން.',
          'ބަގެއް އެބަ ހުރި. އަހަރެންގެ ދަތިނުވާނެ ސަބުރާއި ޓާރމިނަލެއް އެބަ ހުރި. މައްސަލަ އަންގާ، އަދި އެއީ ބުނެދޭންދެން ކަންކުރާނަން.',
          'ސްޓެކް ޓްރޭސް، ޝައްކުވެރި ފައިލް، އަލިބައިބަސް ޕޭސްޓް ކުރޭ. ލައިންތަކުގެ މެދުގައި ކިޔާ، ހަޤީޤަތާ އެކު އަންނާނަން.',
          'ކޮންމެ ބަގަކުން ފަހަތުގައި މަގެއް ދޫކުރޭ. ރިޕޯއާއި ހިތްވަރެއް ދޭ؛ އެއަށް ފަހުގައި އޭގެ ފަހުން ދާނަން، ޕެޗެއް ޖަހާނަން، އަދި މައްސަލަ ނިންމާނަން.',
          'މިސްޓޭކެއް، ސެގްފޯލްޓެއް، ނުވަތަ ހުރިހާ ބިނާއެއް ބުރަ ވެފައި ވިއްޔާ—ކީތައް ދޭ. ސާފު ޓެސްޓްތަކާ އެކު އަންނާނަން.'
        ]
      },
      philosopher: {
        headlines: [
          'ކޯޑް ލިޔުމަކީ ސުވާލުކުރުން. ސުވާލުކުރޭ.',
          'ފްލޭޝް ވާ ކަރްސަރެއް، ހުޅުވި ހިތެއް',
          'އެއް ސުވާލަކުން ފަށާ',
          'ކޯޑް ބަލާ، ދެން ބުނޭ',
          'ޖާއިދު ނަން ރިޕޯ ރަން ވަތްތަށް ނޮން'
        ],
        bodies: [
          'މަރުން މިއަށް ބަރާއިން ހުރިން ނުމިން އަށް ބޭނުން. އަށް ވަކް ބޭނުން، ފައިން އަށް ބަރާއިން ނިމިއް ބަރާއިން އަށް ބަރާއިން ސާބަތާއިން ބޭނުން.',
          'ކޮންމެ ބަގްއަކީ ހިމިފައިވާ ސުވާލެކެވެ. ތިޔަގެ ސުވާލު ހިއްސާކުރައްވާ؛ އަޅުގަނޑު ކިޔައި، ވިސްހި، ޖަވާބެއް - އަދި ޕެޗެއް - އަނ ပြިފާނެއެވެ.',
          'ތިބާ ބިލްޑް ކުރަން ނުވަތަ ދެނެގަންނަން ބޭނުންވަނީ რაެއް؟ އަހަރެން ފުރަތަމަ ސިއްލަތްތަކުން ލޯޖިކް ހަދާ، އެޑިޓްކޮށް، tests މެދުވެރިކޮށް ވެރިފައި ކުރާނަން.',
          'ތިބާ ބޭނުންވާ ނަތީޖާއެއް விස්ތަރީ ކުރޭ. އަހަރެން ފައިލްތަކާއި، tests އަދި docs މެދުވެރިކޮށް އެކަން ހޯދާ، އަދި މަގުގައި and ހިމޭލި އެއްޗެއް ރިޕޯޓް ކުރާނަން.',
          'path އެކެއް، puzzle އެކެއް، ނުވަތަ principle އެކެއް ሼއަރ ކުރޭ. އަހަރެން ލޯޖިކް ٹްރޭސްކޮށް، ބަދަލެއް ހުށަހަޅާ، އަދި ކޮންމެ އެޑިޓެއް ޖަސްޓިފައި ކުރާނަން.'
        ]
      },
      pirate: {
        headlines: [
          'އަހޮއީ! ރިޕޯއާގައި ދަތުރުކުރަން ތައްޔާރެވެ',
          'OpenAmer އުޅެއެވެ، އާރރް',
          'ބަރާއިން ތަން ނުމިން އަށް ބޭނުން، ކާޕޓައިން؟',
          'އޭންކަރްތައް ނަގައި، ކީބޯޑް ތައްޔާރެވެ',
          'ޔޯ ހޯ! އޯޑަރުތަކަށް and އިންތިޒާރުކުރަމެވެ'
        ],
        bodies: [
          'ތިޔަ தேਖާ އެއްޗެއް ނަންވާލާށެވެ - ބަގްއެއް، ފީޗަރެއް، ނުވަތަ ހިލު ޓެސްޓެއް - އަޅުގަނޑު އެކަން ހޯދާނެއެވެ، މޭޓީ. ޑިފްތަކަކީ ގަނިމުތަކެވެ.',
          'ޗާޓްތަކަށް (ކޯޑަށް) އިޝާރާ ކުރައްވާށެވެ، އަޅުގަނޑު ހަލް ޕެޗްކޮށް، ކެނަންތައް ފަ personaggio (ޓެސްޓްތައް)، ސާފު PR އެއް ހިއްސާކުރާނެއެވެ.',
          'އޭރަރެއް ނުވަތަ ޕްލޭންއެއް ޕޭސްް ކުރައްވާށެވެ. އަޅުގަނޑު ސްޓެކް ޓްރޭސް ނެވިގެން ހިފާނެއެވެ، އަދި ހަދިޖާ ހިފާނެއެވެ: ގްރީން ޓެސްޓްތައް.',
          'X ނުމިން ބަރާއިން ހުރިން ނުމިން އަށް ބޭނުން. ފައިން ނިމިއް ބަރާއިން ކޮމިޓް ބަރާއިން ބަރާއިން އަށް ބޭނުން، އަރުން.',
          'ބަގްއެއް، ރިޕޯ ޕޭތެއް، ނުވަތަ ހިތަށް 온 އެއްޗެއް އަޅުގަނޑަށް ދީލާށެވެ. އަޅުގަނޑު ޑޮކްސްތަކުން ހޯދާނެއެވެ، އަދި ވޯކިންގ ކޯޑެއް ހިފާނެއެވެ.'
        ]
      },
      shakespeare: {
        headlines: [
          'މަގުލާލާ، ތިޔަބޭފުޅާ ގެންއައިވަނީ કޮން టాސްކެއް ހެއްޔެވެ؟',
          'ހާކް! OpenAmer ތައްޔާރަށް ހުރީއެވެ',
          'ތިޔަ ރިޕޮޒިޓަރީއުން რა ޚަބަރެއް ހުރިތޯ؟',
          'ސްޓޭޖް ތައްޔާރު، ކާސަރ ބްލިންކް ކުރެއެވެ',
          'ވާހަކަދަބޭ، އަޅުގަނޑު މަސައްކަތް ކުރާނެ'
        ],
        bodies: [
          'ތިބާގެ ބަގް، ތިބާގެ ފައިލް، އަދި ތިބާގެ ވަރީތަ ޓެސްޓް ބުނެބަލަ؛ އަހަރެން އެއަށް ޢިލްމުވެރިއެއްގެ އަތާއި އަމާނާތްތެރި ޑިފްއަކުން ރަނގަޅުކުރާނަން.',
          'ތިޔަ ގޮ up ކުރާ ކޯޑު ނަންވާލާށެވެ. އަޅުގަނޑު ކިޔައި، ރިވައިޒްކޮށް، ވަރަށް ރީތި އަދި ސާފު ޕެޗެއް ހަދާނެއެވެ.',
          'ތިޔަގެ ސްޓެކް ޓްރޭސް ނުވަތަ ތިޔަގެ ހުވަފެން ހުށަހަޅާށެވެ. އަޅުގަނޑު ފައިލްތަކުގައި ދަތުރުކޮށް، ޓެސްޓްތައް ހިންގާނެއެވެ، އަދި ސާފު ބަހުން ރިޕޯޓްކުރާނެއެވެ.',
          'މަގްސަދު ހާމަކުރައްވާށެވެ. ބްރޭންޗްތައް ތަރުތީބުކޮށް، ބަގްތައް ނޯކުރުމެވެ.',
          'މަގްސަދު succinctly ހިއްސާކުރައްވާށެވެ. އަޅުގަނޑު ކިޔަވައި، ပြင်މާ، ކޮމިޓް ކުރާނެއެވެ.'
        ]
      },
      surfer: {
        headlines: [
          'ކޮން މަސައްކަތެއްތޯ ކުރަންޖެހެނީ؟',
          'ކޯޑް ކުރަން ތައްޔާރެވެ.',
          'ޕްރޮމްޕްޓްގައި ތައްޔާރެވެ.',
          'ހަީލްކޮށްދިނުމަށް ތައްޔާރެވެ.',
          'ކާސަރް ބްލިންކް ކުރަމެވެ.'
        ],
        bodies: [
          'ފައިލެއް، ބަގެއް ނުވަތަ ስޓެކް ޓްރޭސްއެއް ပေးާށެވެ. ސާފު ޑިފްތަކާއި ގްރީން ޓެސްޓްތަކާއެކު ހަލުކޮށްދޭނެއެވެ.',
          'ރިޕޯ ރޫޓް ނުވަތަ ބަގް ހިމެނިފައިވާ ތަން ޕޭސް ކުރައްވާށެވެ. އަޅުގަނޑު އެކަން ހަލުކޮށްދޭނެއެވެ.',
          'މަގްސަދު ހާމަކުރައްވާށެވެ: ފީޗަރ، ރީފެކްޓަރ ނުވަތަ ހޮޓްފިކްސް. ޓެސްޓްކޮށް، ޕެޗް ފޮނުވައިދޭނެއެވެ.',
          'ބޮޑު ބަގް؟ ކުޑަ ޓައިޕޯ؟ ނުވަތަ މުޅިކޯޑް ပြန်ލިޔުން؟ އަޅުގަނޑު ކޯޑް ހަލުކޮށް، ކޮމިޓް ކުރާނެއެވެ.',
          'މަސައްކަތް ކިޔާދީ ފަށާށެވެ. ކިޔަވައި، އެޑިޓްކޮށް، ޓެސްޓްކޮށް، ސާފު ކޮމިޓެއް ހިމަނާނެއެވެ.'
        ]
      },
      teacher: {
        headlines: [
          'ކިޔަވާން ފަށާއްވާ',
          'މިއަދު ކީއް ކިޔަވާންވީ؟',
          'އިން ތަންގެ ދައުރު ކުރާނެ ތަޔައްޔާރު',
          'އަށް މަސައްކަށް ބަރު',
          'އަސާސް އެކު ސްތާރްޓް ކުރާނެ'
        ],
        bodies: [
          'އެންމެ ފައިލް، ކޮންސެޕްޓް، އެރޯރު ކުރީ ޕޫޗު އަށް މަސައްކަށް ބަރު. އަހަރެން އަދި އެކު ބައްޔަން، ނަން ފިއްސް ނުވާނެ، އެކު ކާމީ އެންމެ ދިއްވާނީ ބަދަލު.',
          'ކޯޑް ރިވިއު ކުރާން، ބަގް ޑީބަގް ކުރާން، އެކު ކޮންސެޕްޓް އަންޕެކް ކުރާން ޕޭސްޓް ކުރާނެ. އަހަރެން ތަންގައި އަދި އަދި ގައިދުން.',
          'މަސައްލާ ޝޭއަރް ކުރާނެ. އަހަރެން އެއް ޕާޓްސް ކުރީ ބަތްތަކުން، އެވެރި އެއް ބައްޔަން ކުރީ، ތަންގައި މިހެންގެ އެކު ސޯލްވް ކުރާނެ ބައްޔަށް ވެދިކުން.',
          'އަހަރެން ސަތްތެކު ކޯޑް ރިއްޑުން، އަސަލް ބައްޔަން ދުވާނީ ބަދަލު، އެކު މެންޓަލް މޮޑަލް ބިލްދި ތަންގައި ނެއްތީ ވަގުތަށް ރިއްޔާއްތަށް ބައްޔަށް ވެދިކުން.',
          'ތޮޕިކް ނަން ބަލާނެ އަތްވާ ސްނިޕްޕެޓް ޕޭސްޓް ކުރާނެ. ބައްޔަން، ޕްރޮސްލީއްގެ ޑަޔަގްރާމްސް، ޕްރެކްޓިސް ޕްރޮމްޕްސް އުމުމީ ކުރާނެ.'
        ]
      },
      technical: {
        headlines: [
          'ޝެލް މައުންޓްކުރި. އިންޕްޓް އެތިރުން.',
          'އެޖެންޓް ލޫޕް އައްޑަލް',
          'ޑިސްޕެޗް ކުރާނެ ތަޔައްޔާރު',
          'ސްޓްޑިއަން އޮޕަން',
          'އާލާތައް ފަށައިފި'
        ],
        bodies: [
          'ރިޕޯގެ މަގު، ފެއިލްވި ޓެސްޓެއް، ނުވަތަ ސްޓެކް ޓްރޭސް ދޭށެވެ. އާލާތައް: fs، git، exec، search، patch، http.',
          'ޓޫލް ކޯލް ފަށައިދޭނެ ޕްރޮމްޕްޓެއް ފޮނުވާށެވެ. ގިނަ ފައިލް އެޑިޓް، ޓެސްޓް ރަން، ގިޓް އޮޕަރޭޝަން، އަދި ވެބް ފެޗް ސަޕޯޓް ކުރެއެވެ.',
          'ޓާސްކެއް ލިޔުއްވާށެވެ. އަހަން ޕްލޭން ކޮށް، ޓޫލްތައް ކޯލް ކޮށް، ނަތީޖާ ޗެކް ކުރާނަން. ލޮގް އިންލައިން ދައްކާނެ؛ ޑިފްތައް އެޕްލައި ކުރުމުގެ ކުރިން ދެވޭނެ.',
          'އާންމު ބަހުން ނުވަތަ ސްޓްރަކްޗަރޑް ކޮމާންޑްތަކުން ލިޔެވޭނެ. އާންމު ފްލޯ: ކިޔުން -> ޕްލޭން -> ޕެޗް -> ޓެސްޓް -> ރިޕޯޓް.',
          'ފައިލް ސިސްޓަމް، ޓާރމިނަލް، ގިޓް، ބްރައުޒަރ، ސާރޗް. ބަދަލެއް ބަޔާން ކުރައްވާ؛ އަހަން ޑިފްތަކާއި ޓެސްޓް ނަތީޖާ ދޭނަން.'
        ]
      },
      uwu: {
        headlines: [
          'އުވޫ ތައްޔާރުވެއްޖެ!',
          'އޯޕަންއެމަރ-ސާން އަޑުއަހަނީ',
          '*ކުޑަ ކީބޯޑު އަޑުތައް*',
          '*އެކުގައި ތަންތަން ރަނގަޅު ކޮމެއްވިދާނެ!*',
          'އައްވާތި ކޮމާންޑު!'
        ],
        bodies: [
          'ބަގު ފައިލު އަށް ގޯލް ޕޭސްޓް ކުރިވާނީ~ އަހަރު ރިޑްއެދި، ޕެޓްޗް ކުރިވާނީ، ޓެސްޓް ކުރިވާނީ، ޑިފްފަތުގެ ކުޑަ ޕައްޕްރިންޓްސްގެ ސަތްތަކުގެއް އެކުވެ owo',
          'ތެކްސްކަށް ދިވެއިވާނީ، އެކު ކުޑަކު ބައްސްތަށް~ ސަފް ކޮމިޓްސް އަށް ސަލާމްތި ރިފެއްޓަރް ދިވެއިވާނީ nyuu~',
          'އެއްރަރް މެސޭޖް ހަލަކުރިވާނީ! އަހަރު މައުލު ދުންދަ، އެއްރަރް ދުރުވާނީ، އަށް ކުޝީ ޓެސްޓް ސުއިޓް ހިތަކުރިވާނީ owo',
          'ރެޕޯ ޕެތް އަށް ބަގު ދިވެއިވާނީ، އަހަރު ތަންދަކުރިވާނީ uwu. ބައި ކޯޑްގައި ގުރުވާނީ، އިޔާކޮށް މިހުރުވާނީ~',
          'އަހަރު ޓެސްޓް ރަންގަޅުން، ފައިލް އެޑިޓް ކުރިވާން، ޕްލީސް-ވުކް PR އޮޕަން ކުރިވާން. ބަސް ކަލައް ކިޔަވާނީ، ފްރެންޑް uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ދިވެހެ ކައްސް އެދެން މޫވު ކުރިވާނީ?',
        'އިޔާގެ މަންދަށް ކައްސް އެއް?',
        'OpenAmer ކައްސް ބަލީވާނީ?',
        'ކޮތިގައި އެދެން ޝުރުޢު ކުރިވާނީ?',
        'އެކު ދިދު އެތްބާރު ކުރިވާނީ?'
      ],
      bodies: [
        'ބަގު، ބްރެންޗް، ޕްލެން އަށް ނަން އިދީއާ ސެންޑް ކުރިވާނީ. ރެޕޯ އިންސްޕެކްޓް ކުރިވާނީ އަށް މި ހަތަރު ކޮންކްރީޓް ސްޓެޕް ބަދަލުވާނީ.',
        'ކޯޑް، ސުވާލު، ނުވަތަ ގޮތްނުފެންނަ ބައި ގެންނަބަލަ. ބަދަލު ގެންނަކުރިން މާހައުލު ދެނެގަންނާނަން.',
        'ތަސްކަށް، ނަގަންތަ ބަތް، އަދުރު ތައްޔާރު ޕްލެން ދުވާސްތެއް. އަހަރު އެކު އެކްޝަން ކުރާން ވަރަށް އެދެއް.',
        'މަސައްލާ، އުލުވަން، ފައިލް ހަދާވެ. އަހަރު މުލަކުގައި ޖާޒާއްތަކުރުން އެދެއް އެންމެ ނަން އަހަރު ތެރެއް.',
        'އެވެ އިންގިރި ކޮންޓެކްސްޓް ދުވާސްތެއް. އަހަރު އެކު ޕްލެން އަށް ފިއްސް ދެއްވި ބައްޖެއް އެދެއް.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} މޫޑް އޮން އެއް. ކޮށް ކަމު ކުރާން ވަރަށް?',
        '${label} OpenAmer ކޮށް ދައްދައި ކުރާން ވަރަށް?',
        '${label} މޫޑް އެދީގެ ތަޔާއްރު އެއް.',
        '${label} OpenAmer ކޮށް ހަނދަކުރުން ވަރަށް?',
        'ކޮށް އެކު އާރަމްތަކުރުން?'
      ],
      bodies: [
        'ތަސްކަށް، ފައިލް، އަދުރު އިދިއާ ދުވާސްތެއް. އެވެ ސެޓްއައް ވޮއިސް އަހަރު ބައްޖަށް ކަމު އެއްގެ ރިޕޯ ދެއްވި ތައްޔާރުން އެދެއް.',
        'ކޮންޓެކްސްޓް އަށް ފަސް އޮތް ހަދާވެ. އެވެ ސެޓްއައް ޕަރްސޮނަލިޓީ އެކު އަޑެޕްޓް ކުރާން އެދެއް.',
        'މަސައްލާ، ފައިލް، އިދިއާ ދުވާސްތެއް. އެވެ ސެޓްއައް ޕަރްސޮނަލިޓީ އެކު ފޮލޯ ކުރާން އެދެއް.',
        'މަސައްކަތް މިތަނަށް އަޅާލާ. މަސައްކަތް ރެޕޯއަށް ބިނާކޮށް ބަހައްޓާނަން.',
        'ކޮންޓެކްސްޓް ދީބަލަ ${label} މޯޑުގައި ޖަވާބު ދޭނަން.'
      ]
    }
  }
})
