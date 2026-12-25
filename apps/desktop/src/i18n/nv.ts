import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// nv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const nv = defineLocale({
  fileMenu: {
    revealFileManager: "Dóó láyiní ákót'ééh dooleeł",
    revealInSidebar: "Yá'át'eehígíí t'ááłnááh yee' niiná hááhááh",
    copyPath: 'Dóó nínáánáádááh cóóhóóh',
    copyRelativePath: "Dóó nínáánáádááh yá'áłt'éehígíí cóóhóóh",
    rename: "Yá'át'eehígíí yiił yaa da…",
    delete: 'Dóó áłníí ádin',
    renameTitle: "Yá'át'eehígíí yiił yaa da",
    renameLabel: "Yá'át'eehígíí hodíílnih",
    deleteBody: "Áłníí ákót'ééh déediłʼą́ą́dóó, nítiʼ da doo ájáádłááł.",
    pathCopied: 'Dóó nínáánáádááh cóóhóóh da.',
    revealFinder: 'Finder nináanááhóóh',
    revealExplorer: 'File Explorer nináanááhóóh',
    deleteTitle: name => `Eliminar ${name}?`
  },
  boot: {
    ready: "OpenAmer computer t'ááłnááh da",
    steps: {
      connectingGateway: "OpenAmer computer gateway yiil'ąą́",
      loadingSettings: 'OpenAmer dezidííníí doodago níłį́į́dą́ą́',
      loadingSessions: "Dáádrííí yá'át'eehígíí doodago níłį́į́dą́ą́",
      startingDesktopConnection: "OpenAmer computer yiil'ąą́",
      startingOpenAmerDesktop: "OpenAmer computer t'ááłnááh…"
    },
    errors: {
      backgroundExited: "OpenAmer baa yá'át'eehígíí níį́į́ da.",
      backgroundExitedDuringStartup: "OpenAmer baa yá'át'eehígíí t'ááłnááh yá'át'eehígíí nítiʼ níį́į́ da.",
      backendStopped: "Baats'íí t'ááłnááh da",
      desktopBootFailed: "OpenAmer computer náánáła' da",
      gatewayConnectionLost: 'Beentóó dee nishłį́ģááh',
      gatewaySignInRequired: 'Beentóó dee nínídzin dooleeł',
      ipcBridgeUnavailable: "Káa' nijéé' IPC naaltsoos doo ályaat'é da."
    },
    failure: {
      signInIncompleteTitle: 'Naaltsoos bąąh nínídzin',
      signInIncompleteMessage: "Bąąh bééhóznii t'áadoo éíí bee nits'ákeesí da doo nínídzingo.",
      signInFailed: 'Naaltsoos bąąh nááshdlaa',
      signInToRemoteGateway: "Naaltsoos yéé' bąąh dahólónígíí bąąh nidaazla'",
      identityProvider: "Nidídiit'ááhíí jool'ááhíí",
      title: 'OpenAmer doo nishłį́ģááh',
      description:
        "Kʼááʼ gammageí beentóó doo nishłį́ģááh. Nanmáádá dooł k'adáádóóóh nichʼiʼ. Nídahodlil dóó nínáádááh nihił doo nitsékees.",
      remoteTitle: "Yáá' naaltsoos beentóó dee nínídzin dooleeł",
      remoteDescription:
        "Yáá' naaltsoos beentóó dee nínídzingo session tʼáá ałhąą́. Tanáá din nichʼiʼ dooleeł, nínídzin. Nídahodlil dóó nínáádááh nihił doo nitsékees.",
      retry: 'Náánáádááh',
      repairInstall: "Naaltsoos áníldoo'į́į́",
      useLocalGateway: "Nijéé' beentóó dee nizhį́į́d",
      gatewaySettings: "Beentóó naanádaal'ą́ą́",
      back: "Díí yáá' kid",
      openLogs: "Bóólogam doołts'ééh",
      repairHint: "Naaltsoos áníldoo'į́į́ áádleeł, máádáa naaltsoos yę́ę́dą́ą́ tʼáá ałso yáá' tʼáá ayá áádleeh.",
      signOutAndSignIn: 'Níníkeedgo dóó nínídzin',
      remoteFailureHint:
        "Beentóó naanádaal'ą́ą́ yę́ę́dą́ą́ URL dóó nínídzin ályaaígíí, tʼáá ałso nijéé' beentóó dee nizhį́į́d doo ályaa da dooleeł.",
      hideRecentLogs: 'Kʼááʼ gammageí bóólogam hazʼą́',
      showRecentLogs: 'Kʼááʼ gammageí bóólogam nitsékees',
      signedInTitle: 'Nínídzin',
      signedInMessage: "Yáá' naaltsoos beentóó dee nichʼiʼ…",
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y luego abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend incluido.`,
      signInWithProvider: provider => `Iniciar sesión con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Error de arranque de escritorio: ${message}`
  },
  common: {
    apply: 'Ííshjání',
    back: 'Sí-yo',
    save: 'Náánáádááh',
    saving: 'Náánááhdááh…',
    cancel: 'Tʼáąą́ą́ą́ą́',
    change: 'Áłtséego',
    choose: "Nałchoo'",
    clear: 'Íyáxnáál',
    close: "Tʼááłwo'",
    collapse: "Naak'oo'",
    confirm: 'Naaltsoosą́ą́',
    connect: 'Naaltsoh pegizh',
    connecting: 'Naaltsoh pegizh',
    continue: "Naaltsoh yázhí'",
    copied: 'Bééhózhǫ́',
    copy: 'Bééhózhǫ́',
    copyFailed: 'Bééhózhǫ́ nitsíníkááh doo láá',
    delete: 'Bíníį́į́',
    docs: "Béésht'į́į́",
    done: "Ha'át'íí",
    error: 'Ḷį́į́h',
    expand: 'Náhł̕ą́ą́h',
    failed: 'Fą́ą́h',
    formatJson: 'JSON ḵeʼé',
    free: 'D bą́ą́h dooleeł',
    loading: 'Naadą́ą́h…',
    notSet: 'T’áá niłáą́h',
    refresh: 'Yááhóóh',
    remove: 'Ííshłį́ģ',
    replace: 'Hózhǫ́į́į́',
    retry: 'T’áá nináanáádą́ą́h',
    run: 'Bééhózin',
    send: 'Hoola',
    set: 'Hózhǫ́',
    skip: 'T’áá bąą́h yáát’į́į́h',
    update: 'Yááhóóh',
    on: 'Hóócą',
    off: 'Hóócą dooleeł',
    tryHint: term => `Prueba “${term}”`
  },
  notifications: {
    region: "Haili' choo'íí",
    hide: 'Bééhózin',
    show: "T'ááłá' choo'íí",
    clearAll: "T'ááłá' hasht’é",
    dismiss: "Haili' choo'íí t'áadoo niidzin",
    details: "Yá'át'éeh",
    copyDetail: "Yá'át'éeh kop",
    copyDetailFailed: "Yá'át'éeh kope' nít'éé' doo nits'ákeesí doo.",
    backendOutOfDateTitle: "Naaltsoos yéé' nit ádoolnííł",
    backendOutOfDateMessage:
      "Nidídiit'ááhíí OpenAmer naaltsoos yéé' t'ááłá' yéé' nidzin, dóó éíí éíhe nits'ákeesí da saad. Yá'át'éehgo éíí bééhóznii da yá'át'éeh.",
    installMethodUnsupportedTitle: "Bééhóznii hólǫ́ naaltsoos ádei'ííł",
    updateOpenAmer: "OpenAmer yá'át'éehgo",
    updateReadyTitle: "Yá'át'éeh nízį́į́h",
    seeWhatsNew: "T'ááłá' yá'át'éehgóó yá'áat'ééh",
    errors: {
      elevenLabsNeedsKey: "ElevenLabs STT yéé' ELEVENLABS_API_KEY yéé' nit níkáánígóó.",
      elevenLabsRejectedKey: 'ElevenLabs tʼááłáʼíł API kíí baa nitsíníkees (401).',
      gatewayAuthFailed: 'Boone halneʼígíí tʼááłáʼíł baa nitsíníkees — sin `API_SERVER_KEY` yeeʼ é.',
      methodNotAllowed:
        'Desktop backend tʼááłáʼíł naaltsoos baa nitsíníkees (405 Method tʼááłáʼíł baa hózhǫ́). OpenAmer Desktop yeeʼígííł ąąʼ dooleeł.',
      microphonePermission: 'Mikrofón yáʼátʼééh tʼááłáʼíł baa hózhǫ́.',
      openaiRejectedApiKey: 'OpenAI tʼááłáʼíł API kíí baa nitsíníkees.',
      openaiTtsNeedsKey: 'OpenAI TTS `VOICE_TOOLS_OPENAI_KEY` doodago `OPENAI_API_KEY` yeeʼ é.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Yánátʼéh ą́ą́h yeeʼígííł voice mode yeeʼ í é.',
      couldNotStartSession: 'Yánátʼééh náánáás baa nitsáhákees.',
      microphoneAccessDenied: 'Mikrofón nitsékees.',
      microphoneConstraintsUnsupported: 'Mikrofón dooleełí hólǫ́ ííí device tʼááłáʼíł baa nitsíníkees.',
      microphoneFailed: 'Mikrofón náánáás baa nitsíníkees.',
      microphoneInUse: 'Mikrofón tʼááłáʼíł, yóóʼ app yééʼ yeeh.',
      microphonePermissionDenied: 'Mikrofón yáʼátʼééh tʼááłáʼíł baa hózhǫ́.',
      microphoneStartFailed: 'Mikrofón náánáás yánátʼééh nitsáhákees.',
      microphoneUnsupported: 'Íí náánáás yęędą́ą́h mikrofón yánátʼééh doo hólǫ́.',
      noMicrophone: 'Mikrofón doo bíníífǧo.',
      noSpeechDetected: 'Yánátʼééh doo bíníífǧo.',
      playbackFailed: 'Yánátʼééh ṣínáánáás tʼááłáʼíł baa nitsíníkees.',
      recordingFailed: 'Yánátʼééh náníílééh tʼááłáʼíł baa nitsíníkees.',
      transcriptionFailed: 'Yánátʼééh yáníázlaʼ tʼááłáʼíł baa nitsíníkees.',
      transcriptionUnavailable: "Hózhǫ́í yázhí haz'ánígííí nákání ałt'į́ da.",
      tryRecordingAgain: 'Hózhǫ́í yázhí láád níkéí da.',
      unavailable: 'Hózhǫ́í nisin daldzin da.'
    },
    native: {
      approvalTitle: 'Nináánídzin dooleeł.',
      approveAction: 'Nináánídzin.',
      rejectAction: 'Dííshjį́į́į́.',
      inputTitle: 'Nízį́į́d dooleeł.',
      inputBody: "OpenAmer nákání ałt'į́ nízį́į́d.",
      turnDoneTitle: "OpenAmer yá'át'į́į́h.",
      turnDoneBody: "Nákání t'áá ałt'į́ ha'át'į́íh.",
      turnErrorTitle: "Hózhǫ́í yázhí haz'ánígííí yíl'į́į́.",
      backgroundDoneTitle: "Kwiís yá'át'į́į́h.",
      backgroundFailedTitle: "Kwiís yíl'į́į́.",
      creditsTitle: "Ba'áryaał."
    },
    more: count => `${count} áłahgo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} áłʼąą átʼéego ályaaígíí ánáʼálʼį́į́h ${count === 1 ? '' : 's'}.`
  },
  billingBlock: {
    titleOpenamer: "OpenAmer ba'áryaał nisin daldzin da.",
    fallbackMessage: "Ninaaltsoos ba'áryaał nisin daldzin da. Ba'áryaał láád dooleeł.",
    openBilling: "Ba'áryaał biniiyé da.",
    addCredits: "Ba'áryaał láád doo.",
    dismiss: "T'áá anáhóót'į́ da.",
    titleProvider: provider => `Sin créditos — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Naaltsoos bééhózin doo.',
    showSidebar: "Baa' de'ní naaltsoos",
    search: 'Hlookupó',
    searchTitle: 'Hlookupó naanish, viewpoint, dooleeł',
    swapSidebarSides: "Hildam de'ní naaltsoos",
    swapSidebarSidesTitle: "Hildam naanish dóó file browser de'ní",
    hideRightSidebar: "Díí da' de'éí naaltsoos",
    showRightSidebar: "Baa' de'éí naaltsoos",
    muteHaptics: "Dootł'áłł'áą́ haptic",
    unmuteHaptics: "Ałtso' haptic",
    openSettings: 'Naaltsoos settings',
    openStarmap: 'Naaltsoos memory graph',
    openKeybinds: "Naaltsoos yá'átʼéehgo",
    layoutEditor: "Layout yá'átʼéehgo",
    layoutEditorTitle: 'Layout bee haneʼ — âŒ˜-click bee layout áłtsé ádíílííł',
    minimize: 'Tʼáá ályaa',
    maximize: 'Tʼáá hólǫ́',
    closeWindow: 'Chʼééh naatʼaʼ'
  },
  keybinds: {
    actions: {
      'session.prev': "Naaka' bidineé' hóó'góó",
      'session.slot.1': "Hastááji naaka' 1 hóó'góó",
      'session.slot.2': "Hastááji naaka' 2 hóó'góó",
      'session.slot.3': "Hastááji naaka' 3 hóó'góó",
      'session.slot.4': "Hastááji naaka' 4 hóó'góó",
      'session.slot.5': "Hastááji naaka' 5 hóó'góó",
      'session.slot.6': "Hastááji naaka' 6 hóó'góó",
      'session.slot.7': "Hastááji naaka' 7 hóó'góó",
      'session.slot.8': "Hastááji naaka' 8 hóó'góó",
      'session.slot.9': "Hastááji naaka' 9 hóó'góó",
      'session.focusSearch': "Naaka' yę́ę́",
      'session.togglePin': "Naaka' haz'ą́ą́' hólǫ́ / da' hólǫ́",
      'workspace.newWorktree': "Yá'átʼéehó naak'ah",
      'composer.focus': "Náánáłtséí bąąh yę́ę́ naanish'ł",
      'composer.modelPicker': "Dóówééh yee' nihookáá'",
      'composer.voice': "Saad / nishíníl héelo'",
      'view.toggleSidebar': "Naaka' sahí yíl'į́į́ł hóó'góó",
      'view.toggleRightSidebar': "Béézhin bąąh yę́ę́ hóó'góó",
      'view.toggleReview': "Naaltsoos bąąh yíl'į́į́ł hóó'góó",
      'view.showFiles': 'Béézhin bąąh yę́ę́ saad',
      'keybinds.openPanel': "Yá'át'į́į́ bich'ani' yá'át'į́į́í ííshjánílį́į́",
      'nav.commandPalette': "Yá'át'į́į́ naaltsoh yá'át'į́į́í bá bilááhdóó",
      'nav.commandCenter': "Yá'át'į́į́ naaltsoh yá'át'į́į́í bá hoog",
      'nav.settings': "Yá'át'į́į́ hólǫ́",
      'nav.profiles': "Yá'át'į́į́ nits'ínísígíí",
      'nav.skills': "Yá'át'į́į́ nínáánáádleehígíí",
      'nav.messaging': "Yá'át'į́į́ jidzíį́į́",
      'nav.artifacts': "Yá'át'į́į́ ályaaígíí",
      'nav.cron': "Yá'át'į́į́ naaltsoh yá'át'į́į́í yę́ędą́ą́ą́į́",
      'nav.agents': "Yá'át'į́į́ yá'át'į́į́ígíí",
      'session.new': "Ájáá'į́į́ t'áá ádoolnííł",
      'session.newTab': "Ájáá'į́į́ naaltsoh t'áá ádoolnííł",
      'session.newWindow': "Wíndo t'áá ádoolnííł",
      'session.next': "Ájáá'į́į́ yę́ędą́ą́ą́į́",
      'view.showTerminal': 'Bééshtłʼóól naaltsoh hólǫ́',
      'view.newTerminal': 'Bééshtłʼóól naaltsoh ałhą́ą́',
      'view.nextTerminal': 'Bééshtłʼóól naaltsoh deną́ą́',
      'view.prevTerminal': 'Bééshtłʼóól naaltsoh góneʼ',
      'view.closeTerminal': 'Bééshtłʼóól naaltsoh yiłché',
      'view.terminalSelection': 'Bééshtłʼóól naaltsoh ałhą́ą́ yiyííł naaltsoh bee ályaaígíí yííł',
      'view.closeTab': 'Naaltsoh yiłché',
      'view.reopenTab': 'Yiłchínił naaltsoh yiisdá',
      'view.flipPanes': 'Bá háí naaltsoh hózhǫ́',
      'appearance.toggleMode': 'Yaa yiljí / yaa yiilníí hólǫ́',
      'profile.default': 'Bineʼé bééshtłʼóól wééh hólǫ́',
      'profile.switch.1': 'Bééshtłʼóól wééh 1 hólǫ́',
      'profile.switch.2': 'Bééshtłʼóól wééh 2 hólǫ́',
      'profile.switch.3': 'Bééshtłʼóól wééh 3 hólǫ́',
      'profile.switch.4': 'Bééshtłʼóól wééh 4 hólǫ́',
      'profile.switch.5': 'Bééshtłʼóól wééh 5 hólǫ́',
      'profile.switch.6': 'Bééshtłʼóól wééh 6 hólǫ́',
      'profile.switch.7': 'Bééshtłʼóól wééh 7 hólǫ́',
      'profile.switch.8': 'Bééshtłʼóól wééh 8 hólǫ́',
      'profile.switch.9': 'Bééshtłʼóól wééh 9 hólǫ́',
      'profile.switch.10': "Hól'áád béésht'į́į́h 10",
      'profile.switch.11': "Hól'áád béésht'į́į́h 11",
      'profile.switch.12': "Hól'áád béésht'į́į́h 12",
      'profile.switch.13': "Hól'áád béésht'į́į́h 13",
      'profile.switch.14': "Hól'áád béésht'į́į́h 14",
      'profile.switch.15': "Hól'áád béésht'į́į́h 15",
      'profile.switch.16': "Hól'áád béésht'į́į́h 16",
      'profile.switch.17': "Hól'áád béésht'į́į́h 17",
      'profile.switch.18': "Hól'áád béésht'į́į́h 18",
      'profile.next': "Nááná bíká béésht'į́į́h",
      'profile.prev': "Náá bíká béésht'į́į́h",
      'profile.toggleAll': "T'áá béésht'į́į́h yáá' hól'áád",
      'profile.create': "Béésht'į́į́h yázhį́į́ł",
      'composer.send': "T'áadooł'áłí yík'eh",
      'composer.newline': "T'áadooł'áłí ha'át'į́į́ł",
      'composer.steer': "Yáá' yóóo' yóól'áád",
      'composer.queue': "T'áadooł'áłí yík'eh nínídzin",
      'composer.sendQueued': "Nááná bíká yáá' yík'eh",
      'composer.mention': "Nááná bíká t'áá naaltsoos, t'áá baa hane' naaltsoos, URLs yík'eh",
      'composer.slash': "Naakidi yík'eh naanishłį́į́",
      'composer.help': "Baa' hane'",
      'composer.history': 'Tʼááłáání / hishłaiyá hooláał',
      'composer.cancel': 'Tʼááłáání naaltsoos · dabojiił hoolééh'
    },
    set: 'Hanaan',
    categories: {
      composer: "Yéé'nííł'į́į́",
      profiles: "Nits'ínísígíí",
      session: "Ájáá'į́į́",
      navigation: "Ha'át'į́íh",
      view: "Gáá'į́į́"
    },
    title: "Naaltsoos yá'átʼéehgo",
    search: "Hlookupó yá'átʼéehgo…",
    rebind: "Yá'átʼéehgo ałhąą́",
    reset: "Ałhąą́ bááhaz'áánígíí",
    resetAll: "Ałhąą́ da'…",
    pressKey: "Yaa' yá'átʼéehgo…",
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    conflictWith: label => `También asignado a “${label}”`
  },
  language: {
    label: 'Bizaad',
    description: "Sa' bizaad naaltsoosígíí yee' naaltsoos.",
    saving: "Bizaad ninaa'łba'…",
    saveError: "Bizaad hoolááał doolee'ł",
    switchTo: 'Hooláa bizaad',
    searchPlaceholder: "Bizaad hane'…",
    noResults: "Bizaad dooree' bíníkees"
  },
  settings: {
    closeSettings: 'Naaltsoos naakidi',
    exportConfig: 'Naakidi bínáádah',
    importConfig: 'Naakidi bínáádah',
    resetToDefaults: 'Naaltsoos bínáádah',
    resetConfirm: "Sa' naaltsoos doolee' bínáádah OpenAmer naaltsoosígíí?",
    exportFailed: "Naakidi bínáádah doolee'ł",
    resetFailed: "Naaltsoos bínáádah doolee'ł",
    nav: {
      providers: 'Bééhózinígíí',
      providerAccounts: "Łe'ra'ígíí",
      providerApiKeys: "API bicha'ígíí",
      providerCustomEndpoints: "Díí ádoolííł naa'áánígíí",
      gateway: "Bá haz'áánígíí",
      apiKeys: "Yá'át'éehígíí éí nízó",
      keybinds: "Bich'í'íł'į́ yá'át'éehígíí",
      keysTools: "Yá'át'éehígíí",
      keysSettings: "Dííł'į́ł",
      archivedChats: "Yá'át'éehígíí nízó",
      about: "Haa'át'íí",
      billing: 'Dooléézh',
      notifications: 'Hózhǫ́',
      plugins: "Łį́ch'áíí yéé' nízó",
      mcp: 'MCP',
      groups: {
        chat: 'Bááʼááh dóó aʼaaní',
        connect: 'Ałtseʼéí dóó kʼééʼ',
        behavior: 'Béésh łééʼ',
        surface: 'Hózhóó',
        system: 'Sáanii'
      },
      appearanceViews: {
        display: 'Hózhóó',
        language: 'Béésh',
        pet: 'Ániidí',
        theme: 'Hózhóó'
      },
      modelViews: {
        main: 'Kʼad bee ályaa',
        fallback: 'Ályaa bee ályaa',
        auxiliary: 'Ályaa bee ályaa',
        subagents: 'Ályaa bee ályaa',
        moa: 'Ályaa bee ályaa'
      }
    },
    plugins: {
      title: "Kompjútá skáá' yéé' nízó",
      blurb:
        "De ápplikáasheh naaltsoh yéé' t'áá 'éíį́ — t'áá 'éíį́ígíí t'áá 'éíį́góó naaltsoh yool'íł, t'áá 'éíį́ígíí OpenAmer yíníł'į́ dóó. Yéé' t'áá 'éíį́ yooł'į́ł'į́go ákót'ée' hózhǫ́ yik'áá' dóó nina'ídą́ą́ hózhǫ́kǫ́ yik'áá'.",
      openFolder: "Naaltsoh yéé' nízó yee' nich'í'í",
      rescan: "Hózhǫ́ yík'áá'",
      reveal: "Naaltsoh yee' nich'í'í",
      enable: "Yooł'į́ł'į́",
      disable: "Yooł'į́ł'į́góó t'áá 'éíį́",
      failed: 'Náánáánáád doo leéł',
      empty: 'Tʼahdii béésh bee akʼeʼelchíhí yikááʼ áʼtʼą́ą́ʼ doo bee ályaa da.',
      kinds: {
        bundled: 'Ałʼąą ályaa',
        disk: 'diski bikááʼ',
        runtime: 'Naʼanishgi'
      },
      count: n => `${n} ályaa`,
      manage: 'Agent plugin-ii bee ádaatʼįįh'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Tʼááłáʼį́ hą́ą́łts’áą́.',
          label: 'Bee achʼįʼ yidziih'
        },
        approval: {
          label: 'Bichʼą́ą́h íílééh',
          description: 'Bee naʼanish bichʼą́ą́h íílééh doodaiiʼ doo bichʼą́ą́h íílééh da yíníłtą́.'
        },
        input: {
          label: 'Bichʼįʼ ádíílį́į́h',
          description: 'OpenAmer naʼídíkid, doodaiiʼ saad bee hooʼaah doodaiiʼ saad doo yitʼį́į da bichʼą́ą́h íílééh.'
        },
        turnDone: {
          label: 'Haneʼ ályaa',
          description: 'Turn ályaa OpenAmer doo yitʼį́į da go.'
        },
        turnError: {
          label: 'Turn baa ntłʼah',
          description: 'Turn baa ntłʼahgo ályaa.'
        },
        backgroundDone: {
          label: 'Naʼanish doo yitʼį́į da go ályaa',
          description: 'Terminal bee naʼanish doo yitʼį́į da go ályaa.'
        }
      },
      test: 'Test hólǫ́',
      testTitle: '`OpenAmer`',
      testBody: 'Tʼéiyéí tʼááłáʼį́ daazh.',
      testSent: "Test hólǫ́ daazh. Doolid yíníłʼį́, da ntsíníłts'áál?",
      testUnsupported: "Tʼéiyéí tʼááłáʼį́ da hazʼą́ ádeiłwo'.",
      completionSoundTitle: 'Tʼááłáʼį́ tʼéiyéí',
      completionSoundDesc: 'Naanish daazhgo tʼéiyéí ałdaatʼé. Eł naaltsoos hólǫ́ dóó naalnish.',
      completionSoundPreview: 'Naalnish',
      title: 'Yééʼ ádíłnííh',
      intro:
        'Béésh bee akʼeʼelchíhí yikááʼ yééʼ ádíłnííh, app biyiʼ toast doo yił aheełtʼé da. Díí béésh tʼááłáʼí bíighah — tʼááłáʼí béésh bee akʼeʼelchíhí tʼáá bí bee hooʼaah.',
      enableAll: 'Yééʼ ádíłnííh bee hoołʼaah',
      enableAllDesc: 'Áłtsé bee hoołʼaah. Díí díílééhgo, tʼáá ałtso yééʼ ádíłnííh doo yééʼ ádíłnííh da.',
      focusedHint: 'Tʼáá ályaa haneʼ tʼéiyá OpenAmer doo yitʼį́į da go bee hoołʼaah.'
    },
    sections: {
      model: 'Naaltsoos',
      chat: "Doo baa hane'",
      appearance: 'Bééhózin',
      workspace: 'Kʼééh hoog',
      safety: 'Bééhózin',
      memory: 'Yáʼátʼééh & Kʼéés',
      voice: 'Doo yáʼátʼééh',
      advanced: 'Tʼááłáʼį́ bighan'
    },
    searchPlaceholder: {
      about: '`OpenAmer` Desktop bééhózin',
      config: 'Naaltsoos hólǫ́...',
      gateway: 'Gateway tʼááłáʼį́...',
      keys: 'Húndáa API kę́y...',
      mcp: 'Húndáa MCP servers...',
      sessions: 'Húndáa archived sessions...'
    },
    modeOptions: {
      light: {
        label: 'Çáh',
        description: 'Computer diidł’ii çáh'
      },
      dark: {
        label: 'Ł’óó',
        description: 'Dáádáádaal’į́ workspace'
      },
      system: {
        label: 'Systéem',
        description: 'OS appearance náánáán'
      }
    },
    appearance: {
      title: 'Díí appearance',
      intro:
        'Ćáh éí desktop t’áá ałha’de nilį́į́h dooleeł. Mode éí brightness ałha’de nilį́į́hgo, theme éí accent palette dóó chat surface style ałha’de nilį́į́h.',
      colorModeDesc: 'Mode biiskánííl éí ałha’de nilį́į́h, OpenAmer éí system setting yá ádoolnííł.',
      toolViewDesc: 'Product éí raw tool payload t’áá ałha’de hólǫ́; Technical éí full input/output yá ádeił’į́.',
      uiScaleTitle: 'UI t’áá haykáá',
      translucencyTitle: 'Hooghan t’áá t’óó’óó',
      translucencyDesc: 'Hooghan t’áá t’óó’óógo yééhozhǫ́ computer diidł’ii béézhóh. macOS dóó Windows t’áá ałha’de.',
      backdropTitle: 'Naaltsoos bá naaltsoos',
      backdropDesc: 'Naaltsoos báhóóh nizhooláál statue tááh.',
      embedsTitle: 'Nístááh dahólónígíí',
      embedsDesc:
        'Nááná ályaaígíí baá haneʼ (YouTube, X, …). Naaltsoos éíigo ályaaígíí yííshjį́į́ ákótʼée; Naaltsoos éíigo ályaaígíí hąą́h wááy; Dééshłį́į́ tʼáá links yííshjį́į́.',
      embedsAsk: 'Hoise',
      embedsAlways: 'Hailííh',
      embedsOff: 'Dééshłį́į́',
      product: 'Dóowǫ́ł',
      productDesc: 'Łʼéego yóósą́ yééʼ dóó yááʼą́ą́ yóósą́.',
      technical: 'Tehchoki',
      technicalDesc: 'Yóósą́ yééʼ dóó tʼáá ałníílááh yóósą́.',
      themeTitle: 'Dóowǫ́ł yééʼ',
      themeDesc: 'Diné bá m’aa yééʼ dóó baa haneʼ. Yééʼ dooleet yóósą́.',
      installTitle: 'VS Code dóó nínaʼídídííh',
      installDesc:
        'Marketplace extension id yóólíłį́į́ (e.g. `dracula-theme.theme-dracula`) biiskánígíí yééʼ dóowǫ́ł yééʼ biiskání.',
      installButton: 'Nínaʼídídííh',
      installing: 'Nínaʼídídííh…',
      installError: 'Tsé táá ádeiłʼį́į́.',
      removeTheme: 'Dóowǫ́ł yééʼ naanááh…',
      importedBadge: 'Hólǫ́',
      pet: {
        title: 'Gitsisí',
        turnOnFailed: 'Bá naaltsoos bínáhásdóó daaztʼį́į́ł.',
        turnOffFailed: 'Bá naaltsoos bínáhásdóó doo daaztʼį́į́ł.',
        intro:
          "Doo baa hózhǫ́ ał'ą́ą́ doo leehíísh máso, tʼáą́ą́ yáá' OpenAmer dóó éí nitséhákees, naaltsoos yáá' naadááh, níiltso' yáá' hozhǫ́ł, nąąąą́ yáá' dóó nidaazlaʼ.",
        restartHint:
          "Máso dóó éí tʼáą́ą́ yáá' nihá dóó nízání — OpenAmer dóó éí tʼáą́ą́ yáá' nihá nínáánááh. OpenAmer yił yaa' nihá dóó lá nínáánááh.",
        on: "Ha'át'íísh",
        off: 'Hayááh',
        scaleTitle: "Ałtso'",
        scaleDesc: "Nááyíí máso ałtso' yił yáá'. Tʼáá kǝ́ yę́ę́dą́ą́ yę́ę́dą́ą́ yee'.",
        roamTitle: 'Náánááh',
        roamDesc: "Máso tʼáą́ą́ yáá' hózhǫ́ yáá' naaltsoos dóó nínáánááh.",
        chooseTitle: 'Máso ooláł',
        chooseDesc: "Óoláłígíí máso óola. Tʼáą́ą́ yáá' níiltso' yaa' naaltsoos yáá' ha'át'íísh.",
        searchPlaceholder: 'Máso ooláł…',
        unreachable:
          "Máso kódééh náánááláídi dóó nitséhákees tʼáą́ą́ yáá'. Hoołáánígíí nánídzin dóó naaltsoos tʼáą́ą́ yáá' lá nínáánááh.",
        installedTag: "Níiltso'í",
        generatedTag: 'Hólǫ́',
        deleteBody: "Tʼáą́ą́ yáá' nihá dóó nízání máso iyééh — tʼáą́ą́ yáá' nínítso'.",
        deleteConfirm: 'Iyééh',
        renameTitle: "Máso yii' nííł",
        renamePlaceholder: "Máso yii' nich'",
        renameSave: 'Nízání',
        noneAvailable: "Máso dóó éí tʼáą́ą́ yáá' ha'át'íísh dooleełíísh dooleełíísh dooleełíísh dooleełíísh.",
        noMatch: query => `No hay mascotas que coincidan con "${query}".`,
        countCapped: (cap, total) => `Mostrando ${cap} de ${total}: escribe para filtrar.`,
        count: n => `Naaldlooshii yázhí ${n}${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `Eliminar ${name}?`,
        rename: name => `Renombrar ${name}`,
        exportPet: name => `${name} chʼíníłtį́`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`
      },
      colorMode: 'Nidaashchʼąąʼígíí kʼehgo',
      toolViewTitle: 'Béésh bee nidaʼanishí bił hóneʼ',
      installPlaceholder: 'háʼíníłʼį́į́hí.áʼąʼ',
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      embedsReset: (count: number) => `${count} bee hazʼą́ą́ígíí ${count === 1 ? 'service' : 'services'} náʼádleeh`,
      themeProfileNote: profile => `Guardado para el perfil ${profile}: cada perfil mantiene su propio tema.`,
      installed: name => `Instalado “${name}”.`,
      themeDescriptions: {
        cyberpunk: "Neon yá'átʼéh'į́ tʼį́ yee' — matrix terminal",
        ember: "Hózhǫ́ crimson dóó bronze — forge yee' nitsáhákees",
        midnight: "Dóó yá'átʼéh'į́ blue-violet dóó tʼį́ yá'átʼéh'į́ accents",
        mono: "Tʼį́ yá'átʼéh'į́ grayscale — tʼáá ałhání dóó nitsáhákees",
        openamer: "Tʼį́ yá'átʼéh'į́ glass dóó OpenAmer blue yá'átʼéh'į́",
        'openamer-2026': "Tʼį́ yá'átʼéh'į́ grey, tʼį́ yee' nitsáhákees actions, pill composer — 2026 díí bee ííshjání",
        slate: 'Tʼááʼááshíʼ blue — biniiyé tʼááłáʼí'
      },
      themeSearchPlaceholder: 'Hózhóóh bee hólǫ́',
      themeMarketplaceTag: 'VS Code Marketplace łeh'
    },
    about: {
      heading: 'OpenAmer bá naaltsoos',
      versionUnavailable: 'Ałtsoos ályaayígíí nízáníáádááh.',
      updates: 'Ałtsoos yáʼátʼéego',
      checkNow: 'Hadíkid yáʼátʼéego.',
      checking: 'Yáʼátʼéego…',
      seeWhatsNew: 'Haʼátʼíí yáʼátʼéego yeeʼ.',
      updateNow: 'Hadíkid yáʼátʼéego.',
      releaseNotes: 'Ałtsoos baa haneʼ',
      onLatest: 'Ałtsoos tʼáá ałtsoos áníléeh.',
      installing: 'Ałtsoos yáʼátʼéego ádeiʼííį́į́ł.',
      cantUpdate: 'Tʼáá ałtsoos tʼáá shá ałtsoos yáʼátʼéego nínáánáánááh.',
      cantReach: 'Yáʼátʼéego naaltsoosígíí bighan daaláádzaál.',
      tapCheck: 'Hadíkid yáʼátʼéego yeeʼ doołtʼįį.',
      justNowSuffix: '· tʼáá ałtsoos',
      automaticUpdates: 'Ałtsoos yáʼátʼéego tʼáá yeeʼ nitsʼáá keedʼ.',
      automaticUpdatesDesc: 'OpenAmer tʼáá yeeʼ nitsʼáá keedʼ ałtsoos yáʼátʼéego, háí tʼáá ałtsoos nízáníáádááh.',
      never: 'Doo yáʼátʼéego',
      justNow: 'tʼáá ałtsoos',
      version: value => `Áłah siláhígíí ${value}`,
      updateReady: count =>
        `Hay una nueva actualización disponible (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      minAgo: count => `${count} miníí yę́ędą́ą́ʼ`,
      hoursAgo: count => `${count} dah naaznilígíí yę́ędą́ą́ʼ`,
      daysAgo: count => `${count} jį́ dą́ą́`
    },
    config: {
      none: "T'áá da",
      noneParen: "(T'áá da)",
      builtinOnly: "Yá'átʼéehgo bee hazʼą́ą́",
      notSet: "Nishínłt'ą́ da",
      commaSeparated: "Naanishł'iisííł baa hózhǫ́",
      loading: "OpenAmer t'ááłá'íilááł...",
      emptyTitle: "T'ááłá'íilááł t'áá da",
      emptyDesc: "T'ááłá'íilááł hózhǫ́ t'áá da",
      failedLoad: "T'ááłá'íilááł hasht'éeh",
      autosaveFailed: "Ał'ą́ą́ ádoolííł hasht'éeh",
      imported: "T'ááłá'íilááł naalnishííł",
      invalidJson: "T'ááłá'íilááł JSON hasht'éeh",
      keepAwakeTitle: "Computer yéé' doo níttsáhkoł",
      keepAwakeDesc: "Naanish yéé' doo níttsáhkoł. Éíí cha' wááshla' naa bííhóóh. Baá yéé' dííłááł."
    },
    credentials: {
      pasteKey: 'Key bééhóóh',
      optional: 'Hóół naanish',
      enterValueFirst: "Ał'ą́ą́ baa hane.",
      couldNotSave: "Bailey hasht'éeh doo hal'ą́ą́ da.",
      remove: "Yoł'ííh",
      getKey: 'Key hólǫ́',
      saving: 'Ałníí’doł',
      pasteLabelKey: label => `Pegar clave ${label}`
    },
    envActions: {
      credentialActions: "Nádóogisíí ádeił'į́į́ł",
      manageInKeys: "API náshdlaał yá'átʼeéhí áłts'éí",
      docs: 'Béésh nitsáhákees',
      hideValue: 'Dííł bínííł',
      revealValue: "Dííł yáá'...",
      replace: 'Hózhǫ́',
      set: 'Náhabaa',
      clear: 'Íyááł',
      actionsFor: label => `Acciones para ${label}`
    },
    gateway: {
      loading: "Nááná bibeehaz'áan náshdlaał lá'ádootʼéelo'...",
      unavailableTitle: "Nááná bibeehaz'áan náshdlaał doo nitsékees da",
      unavailableDesc: "Diné desktop IPC naadááh doo nááná bibeehaz'áan náshdlaał nitsékees da.",
      title: "Bibeehaz'áan ájúlaq",
      envOverride: "Saad' náshdlaał nááná saad' náshdlaał",
      intro:
        "OpenAmer Desktop tʼáá ałníí’doł bibeehaz'áan yá'átʼeéhí tʼáá ałníí’doł. Diné tʼáá app éí tʼáá ałníí’doł OpenAmer backend yóó'áł yá'átʼeéhí machine dóó yázhį́ nízáálíí proxy hózhǫ́ yóó'áł da hólǫ́, yá'átʼeéhí bibeehaz'áan ałts'éí. Diné tʼáá ałníí’doł yá'átʼeéhí host bíéhózin ałníílááł da éí doodago yá'átʼeéhí host gíí nitsáhákees.",
      appliesTo: 'Tʼáá ałníílááł da',
      allProfiles: 'Diné profile bee ályaaígíí',
      defaultConnection:
        "Díí profile bee ályaaígíí tʼáá ałníílááł da éí tʼáá ałníílááł da: nááná saad' náshdlaał tʼáá ałníílááł da éí doo ádeił'į́į́ł da.",
      envOverrideTitle: "Diné saad' yá'átʼeéhí tʼáá ałníí’doł desktop session tʼáá ałníílááł da.",
      envOverrideDesc:
        "Níínídzí OPENAMER_DESKTOP_REMOTE_URL dóó OPENAMER_DESKTOP_REMOTE_TOKEN yóó'áł da éí díí yóó'áł náshdlaał ałtsʼéí.",
      modeTitle: 'Hą́ą́ł naaltsoos',
      localTitle: 'Naalkaah naaltsoos yáʼátʼeehí',
      localDesc: 'localhost-tʼe nítį́į́ł OpenAmer naaltsoos yáʼátʼeehí tʼáábeení. Dį́į́įʼ éííł tʼáááhóyį́į́.',
      inheritTitle: 'Bąąh yilį́į́ł naaltsoos yeeh',
      inheritDesc: 'Tʼáábeení naaltsoos yáʼátʼeehí yighahígíí daʼdelííł, bąąh yilį́į́ł naaltsoos yeeh.',
      remoteTitle: 'Naadą́ą́ł naaltsoos yáʼátʼeehí',
      remoteDesc: 'Computer yáʼátʼeehígíí naadą́ą́ł OpenAmer naaltsoos yáʼátʼeehígíí bąąh nitséhíkees.',
      remoteAuthHint:
        'Naaltsoos yáʼátʼeehígíí OAuth hódzíígo yáʼátʼeehí; yééʼ yóźį́į́ yáʼátʼeehí hódzíígo. Yóźį́į́ saad tʼáábeenííłígíí naaltsoos biiskání hódzíígo.',
      cloudTitle: 'OpenAmer Nááán',
      cloudDesc: 'OpenAmer Nááán-tʼe yiʼíł Iį́į́ł, daagentsííłáádá choosh’į́į́ł — URL yázhį́į́ da’ádeetʼą́ą́.',
      cloudSignInTitle: 'OpenAmer Nááán',
      cloudSignIn: 'OpenAmer Nááán-tʼe Iį́į́ł',
      cloudSignedIn: 'OpenAmer Nááán-tʼe Iį́į́ł',
      cloudNeedsSignIn: 'OpenAmer Nááán-tʼe Iį́į́ł, daagentsííłáádá yóóʼóóŋįįį́ da’ádeetʼą́ą́.',
      cloudSignedInDesc: 'Iį́į́ł niidlíí. Daagentsííłáádá dooleełį́į́ł; naaltsoos tʼáááhóyį́į́.',
      cloudAgentsTitle: 'Daagentsííłáádá',
      cloudOrgPickerTitle: 'Saad hólǫ́',
      cloudOrgSelect: 'Saad hólǫ́',
      cloudOrgChange: 'Saad yílį́į́ł',
      cloudLoadingAgents: 'Daagentsííłáádá háádeetʼą́ą́…',
      cloudNoAgents: {
        before: "Ałna'ádą́ą́ doo ndaalą́ą́ yee' nił táłą́ą́. Naanish ályaaígíí bee yikááʼ",
        linkText: "OpenAmer portal-góne'",
        after: ', eii ndinisháłjį́.'
      },
      cloudRefresh: 'Nisháłjį́',
      cloudConnect: "Naánáła' baa hane'",
      cloudConnecting: "Naánáła' baa hané…",
      cloudDiscoverFailed: 'Dooleeł nitsékees OpenAmer Cloud nináháháłbą́ą́',
      cloudConnectFailed: "Dooleeł naanishłį́į́ yęędą́ą́ naa há nílį́į́ naánáła' baa hane'.",
      cloudSignInFailed: "Dooleeł nitseskááʼ OpenAmer Cloud bibeehaz'áanii-góne'.",
      cloudSignedOutTitle: "OpenAmer Cloud bibeehaz'áanii-góne' doo nitseskááʼ yee'.",
      cloudSignedOutMessage: 'OpenAmer Cloud naaltsoos nishíníłjį́.',
      cloudConnectedTitle: "Naánáła' baa hane'.",
      cloudConnectedPill: "Naánáła' baa hane'.",
      cloudAgentProvisioning: 'Naaltsoos yikááʼ…',
      remoteUrlTitle: 'URL tʼáádaatkáádaʼí',
      remoteUrlDesc:
        "URL naaltsoos tʼáádaatkáádaʼí-góne' bee backend-góne'. Béésh nitsékees naaltsoosígíí dooleeł, tʼéiyá e.g. /openamer.",
      probing: "Ádaaltsoos-góne' bééhoozʼį́į́ naaltsoos yee' nínááhdééh…",
      probeError:
        "Dooleeł yáʼátʼéeh ádaaltsoos-góne' naanishłį́į́. URL bee ntsékees. Bééhoozʼį́į́ naaltsoos yee' nínáánáła' baa hané yáʼátʼéeh.",
      signedIn: 'Nitseskááʼ.',
      signIn: 'Nitseskááʼ',
      signOut: 'T’ááłá’gi',
      authTitle: 'Beéhózinígíí',
      authSignedInPassword:
        'Há’át’íí gateway bééhózinígíí yééhózinígíí dooleełí. Níníz’ą́ą́h; naanish t’ááłá’gi ha’át’íí yóó’áłá’gi.',
      authSignedInOauth:
        'Há’át’íí gateway OAuth bééhózinígíí yééhózinígíí dooleełí. Níníz’ą́ą́h; naanish t’ááłá’gi ha’át’íí yóó’áłá’gi.',
      authNeedsPassword:
        'Há’át’íí gateway bééhózinígíí yééhózinígíí dooleełí. Há’át’íí computer app níníz’ą́ą́hgo éí t’ááłá’gi.',
      tokenTitle: 'Naanish token',
      tokenDesc: 'REST WebSocket yooł’áǧáhą́ą́h dooleełí dashboard naanish token. Bilááh doo nílį́į́ł yéé.',
      savedToken: 'nílį́į́dóó',
      pasteSessionToken: 'Naanish token haz’ą́ą́łkił',
      testRemote: 'Hoot’éí doo yoolį́į́ł',
      saveForRestart: 'Díí yooł’áǧáhą́ą́h doo yoolį́į́ł',
      saveAndReconnect: 'Nílį́į́ł, t’ááłá’gi',
      diagnostics: 'Dííjíį́į́ł',
      diagnosticsDesc:
        'desktop.log yił’áą́łkił nináánáh file manager — gateway doo t’ááłá’gi yéé t’ááłá’gi doo yilddđí yóó’áłá’gi.',
      openLogs: 'Naanish yáá’ yił’áą́łkił',
      incompleteTitle: 'Hoot’éí gateway doo hólǫ́',
      incompleteSignIn: 'Hoot’éí URL hane’ kint, níníz’ą́ą́hgo éí hoot’éí doo hane’.',
      incompleteToken: 'Hoot’éí URL kint naanish token kint, éí hoot’éí doo hane’.',
      incompleteSignInTest: 'Hoot’éí URL hane’ kint, níníz’ą́ą́hgo éí doo yoolį́į́ł.',
      incompleteTokenTest: 'Hoot’éí URL kint naanish token kint, éí doo yoolį́į́ł.',
      enterUrlFirst: 'Eí naanish URL-óól dahazʼą́ą́d dooleeł.',
      restartingTitle: 'Naanish gáateway naaltsoos hazʼą́ą́d.',
      savedTitle: 'Gáateway hanaanish názdaʼą́ą́d.',
      restartingMessage:
        'OpenAmer naanish gáateway-dinii náshdááh hanaanish yóóh hazʼą́ą́d yikááʼ nolyaa — yéí shell hashtʼeh yikááʼ nishdaʼ.',
      savedMessage: 'Yááʼ hazʼą́ą́d yóóó nínáláád.',
      reachableTitle: 'Naanish gáateway hashtʼeh yóóh dootłʼóód.',
      signedOutTitle: 'Nishíníłʼą́į́ dooleeł.',
      signedOutMessage: 'Naanish gáateway naaltsoos nínáánáád.',
      failedLoad: 'Gáateway hanaanish áhą́ą́h nízį́į́d.',
      signInFailed: 'Shi yíníłʼą́į́ ályaa níizgo.',
      signOutFailed: 'Nishíníłʼą́į́ ályaa níizgo.',
      testFailed: 'Naanish gáateway tʼéiyá áhą́ą́h nízį́į́d.',
      applyFailed: 'Gáateway hanaanish nídazlį́į́.',
      saveFailed: 'Gáateway hanaanish nínáláád dooleeł.',
      sshTitle: 'SSH yóóh naaltsoos.',
      sshDesc:
        'OpenAmer naanish hóótsaaí-dinii SSH yóóh ninaaltsoos, deneeʼ yéí app-óól tunnel-ááh ninaaltsoos. Tʼááą́ą́ dóó nitseskees dooleeł. Hóótsaaí-óól SSH key yóóh éí hóótsaaí yíníłʼą́į́ dooleeł.',
      sshTrustHint:
        'Thá’ééʼ baa hólǫ́ hóótsaaí key hólǫ́ naanchuud; yááʼ yóó yíkááʼ ádoolííł, hashtʼeh yíkááʼ daʼ doołwoosh.',
      sshHostTitle: 'Hóótsaaí',
      sshHostDesc: 'user@host, yóó ~.ssh/config-dinii Host alias.',
      sshHostPick: 'Hóótsaaí hólǫ́…',
      sshHostPickTitle: 'SSH dooleełíígíí',
      sshHostPickDesc: "Ałhá'át'íí yéé' ~/.ssh/config yę́ędą́ą́ hózhǫ́ yaa' yę́ędą́ą́, t'áá ną́ą́hą́ą́̌ yéé' yę́ę́ę́ą́.",
      sshHostCustom: "Ałhá'át'íí (ałhá'át'íí yéé' yę́ę́ę́ą́)…",
      sshUserTitle: "Iitle'éí",
      sshUserDesc: "Hózhǫ́ = ~/.ssh/config t'áá nį́į́hózin t'áá náshdla'ígiizh yéé'.",
      sshUserPlaceholder: "~/.ssh/config yáa'",
      sshPortTitle: "Iik'áá",
      sshPortDesc: "Hózhǫ́ = 22 t'áá ~/.ssh/config iik'áá yéé'.",
      sshKeyTitle: "Náshdla'ígiizh bééhózin",
      sshKeyDesc: "T'áá náshdla'ígiizh bééhózin. Hózhǫ́ = ssh-agent t'áá ~/.ssh/config yéé'.",
      sshOpenAmerPathTitle: "OpenAmer bééhózin yá'át' (saad'áłwo')",
      sshOpenAmerPathDesc: "OpenAmer náshdla'ígiizh t'áá náshdla'ígiizh bééhózin yę́ędą́ą́. Hózhǫ́ = ałhá'át'íí yę́ę́ę́ą́.",
      sshOpenAmerPathPlaceholder: "Ałhá'át'íí yę́ę́ę́ą́",
      sshTestConnection: 'SSH yę́ę́ę́ą́',
      sshConnect: 'Níká',
      sshButtonsHint: "Náánáásh t'áá nihołmáą́ yę́ę́ę́ą́. Níká t'áá nináánáásh yę́ę́ę́ą́.",
      sshIncompleteHost: "Níká bidááh yę́ę́ę́ą́ SSH dooleełíígíí yę́ę́ę́ą́ t'áá ną́ą́hą́ą́̌ yéé'.",
      sshErrUnreachable: "Nii SSH yę́ę́ę́ą́ dooleełíígíí dóó nitsékees dóó nitsáhákees yę́ę́ę́ą́ t'áá nidaazla' yę́ę́ę́ą́.",
      sshErrAuth:
        "SSH náshdla'ígiizh yę́ę́ę́ą́ t'áá nidaazla'. T'áá náshdla'ígiizh bééhózin ssh-agent (ssh-add) yę́ę́ę́ą́ t'áá ~/.ssh/config yę́ędą́ą́ IdentityFile yéé' yę́ę́ę́ą́ — OpenAmer ssh yę́ę́ę́ą́ t'áá níkai náshdla'ígiizh.",
      sshErrHostKey:
        "Dooleełíígíí náshdla'ígiizh yóó' daaskáán yę́ę́ę́ą́ t'áá níkai bidááh yę́ę́ę́ą́. Yéé' nílį́į̀' yę́ę́ę́ą́ yóó' áníílį́į̀' yę́ę́ę́ą́, dóó áníílį́į̀' ssh-keygen -R <host> yę́ę́ę́ą́ t'áá níká.",
      sshErrNotInstalled:
        'OpenAmer tʼéiyáí nitsíníkees yá atʼąą computer-dah. Tʼéiyáí nitsíníkeesgai (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) doodago yá atʼąą computer-dah OpenAmer ʼeʼéí yá atʼąą ʼéí hóó HTML. < /dev/null > /dev/null',
      sshErrPlatform:
        'Yá atʼąą computer tʼáá yééʼ łaʼą́. OpenAmer Desktop SSH mode tʼáá Linux, macOS, dbyeʼ Windows yá atʼąą computers bee hazʼą́.',
      sshErrTimeout: 'SSH connection ályaa. Yá atʼąą computer-do nitsékees yeeʼ nílį́į́h, tʼáá nidaazlą́ą́ yeeʼ asleep.',
      sshErrUpdateRequired: 'Yá atʼąą computer-dah OpenAmer yeeʼ update chooʼígíí, eejí Desktop SSH bee hazʼą́.',
      sshErrUnknown: 'SSH connection tʼáá hazʼą́.',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elige 'Usar puerta de enlace predeterminada' para eliminar la anulación.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudStatusLabel: status => `Átʼéego: ${status}`,
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authNeedsOauth: provider =>
        `Esta puerta de enlace utiliza OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      existingToken: value => `Token existente ${value}`,
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`
    },
    mcp: {
      reloadFailed: 'MCP nááhóóhásígíí',
      savedTitle: 'MCP naanishí bééhózin',
      newServer: "Naanishí yá'átʼééh",
      reload: 'MCP nááhóóhás',
      reloading: 'Nááhóóhás...',
      emptyTitle: 'MCP naanishí láán éí nilį́',
      emptyDesc: 'Tʼéiyá stdio doodago HTTP naanishí, MCP baa haneʼígíí yeeʼ bééhózin.',
      disabled: 'Náánílį́',
      editServer: 'Naanishí náádrilááh',
      name: "Yá'átʼéehí",
      serverJson: 'Naanishí JSON',
      remove: "Eits'í",
      saveServer: 'Naanishí bééhózin',
      test: "Naaltsoh baa hane' yá'átʼééh",
      testing: "Naaltsoh baa hane' yá'átʼééh...",
      testFailed: "Naaltsoh baa hane' nááhóóhásígíí",
      tabServers: 'Naanishí',
      tabCatalog: "K'atálogh",
      catalogLoading: "MCP k'atálogh naadááh...",
      catalogLoadFailed: "MCP k'atálogh náádááhígíí",
      loading: 'MCP servers hasʼą́ą́ yáʼátʼééh...',
      failedLoad: 'MCP config tʼáá hasʼą́ą́',
      nameRequiredTitle: 'Yáʼátʼééh yééʼ yę́ę́ą́ą́',
      nameRequiredMessage: 'Mą́ą́ MCP server-dah config key yééʼ yeeʼ diíłkid.',
      objectRequired: 'Server config éí JSON object yééʼ yeeʼ dooleé.',
      invalidJson: 'MCP JSON tʼáá łaʼą́',
      saveFailed: 'Hasʼą́ą́ tʼáá hazʼą́',
      removeFailed: 'Ałʼą́ tʼáá hazʼą́',
      gatewayUnavailableTitle: 'Gateway doo hólǫ́ yę́ę́ą́ą́',
      gatewayUnavailableMessage: 'Gateway tʼáá nitsékees yeeʼ chooʼ yóóʼał MCP reload.',
      reloadedTitle: 'MCP tools yeeʼ reload',
      reloadedMessage: 'Mą́ą́ tool schemas tʼáá ndin yáʼátʼééh tʼéiyáí baa hózin.',
      catalogEmpty: 'Naaltsoos ályaaígíí niniłd.',
      catalogInstalled: "Nááłł'į́į́ł",
      catalogEnabled: "K'enomjet'į́į́ł",
      catalogNeedsInstall: 'Doo yáʼátʼééh nílį́į́ł',
      catalogInstall: "Nááłł'į́į́ł",
      catalogInstalling: "Nááłł'į́į́ł...",
      catalogEnvRequired: 'Doo baa haneʼé nínílį́į́ dóó nihił éí yáʼátʼééh.',
      statusConnecting: "Neel'áád…",
      statusNeedsAuth: 'Doo kʼéétʼó nílį́į́ł',
      statusError: "Dool'áád",
      statusOff: "Kʼííshł'áád",
      allServers: 'Naaltsoos naałmaʼíí',
      authenticatedTitle: 'Kʼéétʼó nílį́į́ł',
      waitingForBrowser: "Browser níkéyah 'ádin…",
      authenticate: 'Kʼéétʼó',
      unsavedConnect: 'Mąą’ naaltsoos — mcp.json áshłééh nílį́į́ł.',
      noOutput: 'Doo hashtʼé nínídzin da.',
      savedMessage: name => `MCP náánáʼáltiʼgo ${name} bídahooʼaah.`,
      testOk: count => `Ałhiʼnáʼátʼą́ — ${count} bee naalnishí${count === 1 ? '' : 's'} bee hólǫ́`,
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} naalnishgo ályaa — naalnish tʼáá niłtsą́ą́ʼgo bídahooʼaah.`,
      serverDisabled: name => `${name} doo naalnish daago ályaa — naalnish tʼáá niłtsą́ą́ʼgo bídahooʼaah.`,
      toggleFailed: name => `Error al alternar ${name}`,
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name} bee ééhóziní yínízin`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} naalnishgo ályaa`,
      authenticatedMessage: (server, count) => `${server}: ${count} bee naalnishí`,
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`
    },
    keys: {
      loading: 'API keys dbyeʼ credentials hasʼą́ą́ yáʼátʼééh...',
      failedLoad: 'API keys tʼáá hasʼą́ą́',
      empty: 'Mą́ą́ category-dah tʼáá yáʼátʼééh yeeʼ hazʼą́.'
    },
    model: {
      model: 'Modél',
      applying: 'Bee ájííł...',
      defaultsLabel: "Ájít'éé",
      reasoning: 'Hózin',
      reasoningOff: 'Dzaad',
      defaultsFailed: "Náánááh dóó nílį́į́dgoó modél ájít'éé nzáádáád.",
      auxiliaryTitle: "T'áá chooʼ yee' modél",
      resetAllToMain: "Naaltsoos yęędą́ą́ yee' bee ájít'éé",
      auxiliaryDesc:
        "T'áá chooʼ yee' wééh yęędą́ą́ yee' modél bee háí ádoolííł. T'áá chooʼ yee' wééh modél bee nihołdood yę́ę́dą́ą́ yee' ádoolííł.",
      setToMain: "Naaltsoos yęędą́ą́ yee' bee ájít'éé",
      change: 'Yíkááʼ',
      autoUseMain: "auto · naaltsoos yęędą́ą́ yee' modél háí ádoolííł",
      providerDefault: "(ká provider yee' ájít'éé)",
      fallbackAdd: "Nídahodlį́į́d yee' modél t'áá chooʼ",
      fallbackEmpty: "Nídahodlį́į́d yee' modél dooleeł — ájít'éé modél háí ádoolííł, dóó eíse nílį́į́dgoó.",
      notInCatalog: "níká provider yee' modél saį́ nisin — nítįįį́hóóó yóó' daaz nídahodlį́į́d yee' modél bee haz'ą́.",
      tasks: {
        vision: {
          label: 'Naaltsoos',
          hint: 'Naaltsoos yíkááʼ'
        },
        web_extract: {
          label: 'Wébeh yíkááʼ',
          hint: "Naaltsoos yóó' nitsékees"
        },
        compression: {
          label: "Bits'ą́ą́ nitsékees",
          hint: "Yá'átʼeehígíí bá hoogíígíí"
        },
        skills_hub: {
          label: "Doo yá'átʼéehí bá hoogí",
          hint: "Doo yá'átʼéehí hanaanishaa"
        },
        approval: {
          label: 'Tʼáádaatʼé',
          hint: "Doo hane' yá'átʼéehígíí hanááshłéih"
        },
        mcp: {
          hint: 'MCP naaltso hanaanáádááł',
          label: 'MCP'
        },
        title_generation: {
          label: "Yá'átʼéehí yéé' doo shíkáá'",
          hint: "Naanáádááł yá'átʼéehí"
        },
        curator: {
          label: "Doo yá'átʼéehí éí yózhǫ́",
          hint: "Doo yá'átʼéehí ałtso yá'áátʼéegíí"
        }
      },
      loading: 'Éí hodíílnih naaltsoos...',
      appliesDesc:
        "Tʼáadoo yáʼátʼééh baa haneʼé nílį́į́ł. Naaltsoos éí naaltsoos chooser níkéyah 'ádin, tʼáadoo naaltsoos yáʼátʼééh shíłjį́į́ł.",
      provider: 'Doo yáʼátʼééh baa hane',
      moaDesc: 'Biniiyé tʼááłáʼí bee ályaa. Aggregator éí tʼááłáʼí — bee hólǫ́',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) ${provider} bee hólǫ́, tʼááłáʼí dóó`,
      otherProviders: 'áłáʼí bee hólǫ́',
      setDefault: 'Default bee ályaa',
      addPreset: 'Preset bee ályaa',
      addReference: 'Reference model bee ályaa',
      aggregator: "Ínla' yee' nitsáhákees"
    },
    providers: {
      connectAccount: "Ałtso éí yá'áádááł",
      haveApiKey: "API key hólǫ́ yéé' ííshjání?",
      intro:
        "Naanáádááł yéé' nináánááádááł — API key nígíí nitsékees doo. OpenAmer ádin dooleełí niłį́į́dááłí nínáánááádááł yéé' nínáánáádááł, tʼáá ndin yá'áálá.",
      connected: "Éí yá'áádááł",
      collapse: 'Dóó nitsíníkees',
      connectAnother: "Yá'áádááł yéé' káá' yá'áádááł",
      otherProviders: "Yéé' káá' yá'áádááł",
      disconnect: "Dáádeił'į́į́",
      disconnectInTerminal: 'Desconectar (ejecuta el comando de eliminación en la terminal)',
      removedTitle: 'Cuenta eliminada',
      noProviderKeys: 'No hay claves API de proveedores disponibles.',
      searchKeys: 'Buscar proveedores…',
      noKeysMatch: 'Ningún proveedor coincide con tu búsqueda.',
      localEndpoint: {
        title: 'Endpoint local / personalizado',
        description:
          'Apunta OpenAmer a cualquier endpoint compatible con OpenAI (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Cargando proveedores...',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} tʼáá bí CLI bee hólǫ́ — éígi náháłniił.`,
      removeKeyManaged: provider => `${provider} API bee eʼelyaaígíí bee ályaa. API bee eʼelyaaígíí bighą́ą́ʼ náháłniił.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando desconexión de ${provider} en la terminal…`,
      removedMessage: provider => `${provider} náháłneʼ.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`
    },
    sessions: {
      autoArchiveFailed: 'Naaltsoos éíílóół náánááh',
      defaultDirTitle: 'Naaltsoos bééhózinígíí',
      defaultDirDesc:
        'Kizhishi hINE tʼáá áłtséego ádoolííł, éí doodago hólǫ́ yééʼéíłááh. Doolał ałʼąą́ yóóʼ ą́ą́hóóó hólǫ́ tʼáá áłtséego ádoolííł.',
      change: 'Honzighan',
      choose: 'Hazyǫ́',
      clear: 'Ëíį́į́',
      notSet: 'Hazyǫ́į́į́',
      failedLoad: 'Naaltsoos éíílóół kizhishi náánááh bee bééhózin',
      unarchiveFailed: 'Naaltsoos éííłááh náánááh',
      deleteFailed: 'Bínííł náánááh',
      updateDirFailed: 'Naaltsoos bééhózinígíí náánááh',
      clearDirFailed: 'Naaltsoos bééhózinígíí ëíį́į́ náánááh',
      loading: 'Cargando sesiones archivadas…',
      archivedTitle: 'Sesiones archivadas',
      emptyArchivedTitle: 'Nada archivado',
      emptyArchivedDesc: 'Archivieren Sie einen Chat, um ihn hier auszublenden.',
      unarchive: 'Aus Archiv holen',
      deletePermanently: 'Endgültig löschen',
      restored: 'Wiederhergestellt',
      autoArchiveTitle: 'Veraltete Chats automatisch archivieren',
      autoArchiveDesc:
        'Chats, die Sie eine Zeit lang nicht genutzt haben, werden automatisch archiviert. Angeheftete Chats werden nie archiviert und es wird nichts gelöscht – archivierte Chats werden lediglich hierher verschoben.',
      autoArchiveDaysLabel: 'Archivieren nach',
      autoArchiveDaysUnit: 'Tagen Inaktivität',
      archivedIntro:
        'Yééʼ ádíílííł naʼádleeh sidebar bitsʼą́ą́dóó yichʼįʼ hwiiʼaah, ndi tʼáá ałtso bichʼą́ą́h naʼiistsą́ąʼii yaa áhályą́. Sidebardi naʼádleeh yééʼ ádíílííłgo Ctrl/âŒ˜-click.',
      defaultDirUpdated: 'Project directory tʼáá íiyisíí ádíílííł — áłtsé naʼádleeh hadííná (Ctrl/âŒ˜+N) bee ádíílííł.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" endgültig löschen? Dies kann nicht rückgängig gemacht werden.`,
      defaultsTo: label => `Standard ist ${label}.`
    },
    toolsets: {
      loadingConfig: 'Naaltsoos bééhózinígíí yá’át’į́į́',
      savedTitle: 'Baa nitsékees bínííł',
      removedTitle: 'Baa nitsékees bínííł',
      set: 'Hazyǫ́',
      notSet: 'Hazyǫ́į́į́',
      selectedTitle: 'Hólǫ́ yééʼéíłááh',
      failedLoad: 'Naaltsoos bééhózinígíí náánááh bee bééhózin',
      noProviderOptions:
        "Díí naaltsoos yiinííł'į́į́ł h providers yee' doo n-daatʼe da — hólǫ́ ádin aíííł'į́ díí saadáín yá'átʼéégóó.",
      noProviders: "Díí naaltsoos yiinííł'į́į́ł h providers doo ályaaígíí da.",
      ready: 'Hózhǫ́',
      needsSignIn: "Tʼáá ałháʼą́ą́ yá'átʼéégóó.",
      needsSetup: "Saadáín yá'átʼéégóó.",
      openamerIncluded:
        "OpenAmer subscription hózhǫ́ yee' — OpenAmer Portal de tʼáá ałháʼą́ą́ yá'átʼéégóó ádin hólǫ́ yá'átʼéégóó.",
      openamerAuthNeededTitle: 'OpenAmer Portal de tʼáá ałháʼą́ą́',
      openamerAuthSignIn: 'Tʼáá ałháʼą́ą́',
      openamerAuthDoneTitle: "OpenAmer Portal yá'átʼéégóó hólǫ́.",
      openamerAuthDoneMessage: "Díí subscription backends yá'átʼéégóó hólǫ́ ádin.",
      openamerAuthFailed: 'OpenAmer Portal de tʼáá ałháʼą́ą́ doo hózhǫ́ da.',
      noApiKeyRequired: "API key nígíí ałháʼą́ą́ doo yooł'į́į́į́.",
      postSetupInstalledHint: "Áádóó. Saadáín tʼáá ánílį́į́ nìyé tʼáá doo yooł'į́į́į́.",
      postSetupRun: "Saadáín yá'átʼéégóó",
      postSetupRerun: 'Saadáín tʼáá ánílį́į́',
      postSetupInstalled: 'Áádóó',
      postSetupRunning: 'Áádeiłį́į́…',
      postSetupStarting: 'Tʼáá ánááhó…',
      postSetupCompleteTitle: 'Saadáín hózhǫ́',
      postSetupErrorTitle: "Saadáín doo hózhǫ́ da; mistakes yá'átʼéégóó.",
      webCapabilityUnset: 'Nídóo yááʼ',
      webUseForSearch: 'Hanaanish bąąh yááʼ',
      webUseForExtract: 'Yołwį́į́s bąąh yááʼ',
      webUsedForSearch: 'Hanaanish naaltsoos',
      webUsedForExtract: 'Yołwį́į́s naaltsoos',
      loadingModels: 'Éí nákání katalogi nákání…',
      modelSectionTitle: 'Éí nákání',
      modelInUse: 'Hanaa yóóʼ',
      modelDefault: 'Bąąh dahazʼą́į́',
      modelInactiveHint: 'Ííí naaltsoos éí dı́į́į́s hólǫ́ dı́į́į́s.',
      modelSelectedTitle: 'Éí nákání hólǫ́',
      terminalBackend: {
        sectionTitle: 'Naaltsoos nákání',
        loading: 'Naaltsoos nákání da háí…',
        failedLoad: 'Dáádzid bá naaltsoos hólǫ́ níká anáhóldo',
        ready: 'Józhį̀',
        needsSetup: 'Ííí baa yááʼtʼéego',
        unavailable: 'Baa ályaa',
        inUse: 'Hanaa yóóʼ',
        selectedTitle: 'Naaltsoos hólǫ́',
        needsSetupHint: 'Ííí naaltsoos éí dı́į́į́s hólǫ́ dı́į́į́s — baats’ííłts’ı́į́ baa ályaa dóó ííí baa yááʼtʼéego.',
        selectedMessage: backend => `Terminalbefehle werden jetzt über ${backend} ausgeführt. Gilt für neue Sitzungen.`,
        failedSelect: backend => `Auswahl von ${backend} fehlgeschlagen`
      },
      savedMessage: key => `${key} tʼáá ájíłʼį́.`,
      removedMessage: key => `${key} dah yidoolnih.`,
      failedSave: key => `Speichern von ${key} fehlgeschlagen`,
      failedRemove: key => `Entfernen von ${key} fehlgeschlagen`,
      failedReveal: key => `Anzeigen von ${key} fehlgeschlagen`,
      removeConfirm: key => `${key} aus .env entfernen?`,
      selectedMessage: provider => `${provider} kʼad bee haneʼ.`,
      failedSelect: provider => `Auswahl von ${provider} fehlgeschlagen`,
      openamerAuthNeededMessage: provider =>
        `${provider} baa hólǫ́, nidi OpenAmer b Da'ííłta'í góne' nínítł'áago t'éiyá ádaat'éego ádeileeh.`,
      postSetupHint: step =>
        `Dieses Backend benötigt eine einmalige Installation (${step}). Wird auf diesem Rechner ausgeführt – kann einige Minuten dauern.`,
      postSetupCompleteMessage: step => `${step} biyi' anályaa.`,
      postSetupErrorMessage: step => `Überprüfen Sie das ${step}-Protokoll.`,
      postSetupFailed: step => `Ausführung des ${step}-Setups fehlgeschlagen`,
      webSearchActive: backend => `Náníshtééh: ${backend}`,
      webExtractActive: backend => `Extraktion: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} jooná'ą́ą́ béésh bee hane'é bikáa' ${capability} yá'át'ééhgo áyiilaa.`,
      failedSelectCapability: provider => `Festlegen von ${provider} fehlgeschlagen`,
      modelCount: count => `${count} bee naat'a'í${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} t'áá áłtsé naanish ánééł'į́į́hígíí bich'į' ádaat'é.`,
      failedSelectModel: model => `Auswahl von ${model} fehlgeschlagen`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Nitsáhákees endpoint',
      delete: 'Endpoint bikoʼ',
      emptyTitle: 'Tʼáá áłtsé custom endpoints',
      emptyDesc: 'OpenAI-compatible endpoint bee ályaa.',
      providerId: 'Ídíí provider',
      endpointUrl: 'URL endpoint',
      defaultModel: 'Model díí bee ííshjání',
      apiKey: 'API kʼéy',
      useForNewChats: 'Bááʼááh bee ályaa',
      discover: 'Ályaa bee ályaa',
      newEndpoint: "Nááts'áhíí endpoint"
    },
    computerUse: {
      checking: "Computer Use status yee' nich'į'…",
      installHint: 'Cua-driver backend tʼáá ałtʼį́į́h ígahíí yę́ę́dą́ą́ą́ yił ígahíí.',
      screenRecording: "Screen yee' nich'į'",
      driverHealth: "Driver yee' hólǫ́",
      ready: "Computer Use tʼáá ałtʼį́į́h. Agent ígahíí app yee' nich'į' dóó click yę́ę́dą́ą́ą́."
    },
    uninstall: {
      dangerZone: 'Weééh dooleełígíí hózhǫ́',
      confirm: "Uninstall yee' yił'į́į́h doołį́į́ł",
      action: "OpenAmer yił'į́į́h",
      guiTitle: "Chat GUI tʼáá yił'į́į́h",
      guiDesc: "Ínį́į́h desktop app yił'į́į́h. OpenAmer agent, níníz'án config, dóó chats tʼáá ałtʼį́į́h.",
      guiConsequence: 'desktop Chat GUI (íį́į́h app dóó ɣodíí data)',
      liteTitle: "GUI + agent yił'į́į́h, shí data tʼáá ałtʼį́į́h",
      liteDesc:
        "App dóó OpenAmer agent yił'į́į́h, dóó config, chats, dóó secrets tʼáá ałtʼį́į́h yę́ę́dą́ą́ą́ reinstall yił ígahíí.",
      liteConsequence: 'Chat GUI dóó OpenAmer agent (config, chats, dóó secrets tʼáá ałtʼį́į́h)',
      fullTitle: "Tʼáá ałtʼį́į́h yił'į́į́h",
      fullDesc: "App, agent, dóó user data tʼáá ałtʼį́į́h yił'į́į́h - config, chats, scheduled jobs, secrets, logs.",
      fullConsequence:
        "TʼÁÁ AŁTʼĮ́Į́H - Chat GUI, OpenAmer agent, dóó níníz'án config, chats, secrets, dóó logs tʼáá ałtʼį́į́h"
    },
    billingUi: {
      threshold: "Bá haz'į́į́h",
      thresholdAria: "Auto-refill bá haz'į́į́h",
      reloadTo: 'Reload yił',
      reloadToAria: 'Auto-refill reload yił amount',
      turnOffQuestion: "Auto-refill yiił'į́į́h?",
      turnOff: "Yiił'į́į́h",
      disable: "Yiił'į́į́h",
      openVerification: 'Bééhazʼóóh page da nitsékees',
      dismiss: 'Tʼáá áłtsé',
      waiting: 'Yáʼátʼééh verification link...',
      verifyToContinue: "Bééhazʼóóh dooleeł yee' niłjool",
      openPortal: 'Portal open',
      currentPlan: 'Kʼad plan',
      scheduled: 'Hózhóóh',
      downgrade: "Tʼáá ałhání yee' nitsáhákees",
      backToBilling: 'Billing bizaad',
      plans: 'Pláneh',
      noPlans: 'Tʼáá áłtsé plans tʼáá áłtsé',
      tryAgain: 'Ákótʼééh'
    },
    memoryProvider: {
      loadFailed: error => `Memory provider bééhaozʼóóh nitsékeesígíí: ${error}`,
      retry: 'Ákótʼééh',
      loading: "Memory provider bééhaozʼóóh ha'átʼéíí nitsékees...",
      settingsTitle: label => `${label} bee hazʼą́`,
      pillSet: label => `${label} hazʼą́`,
      pillUnset: label => `${label} doo hazʼą́ą da`,
      fullConfig: 'Bééhaozʼóóh tʼáá ałhání…'
    }
  },
  skills: {
    tabSkills: 'Déil yee’',
    tabToolsets: 'Nááhínísí',
    tabHub: 'Góhé bighání éíhání',
    all: 'T’ááł’ádeh’',
    searchSkills: 'Déil yee’ hanaanish...',
    searchToolsets: 'Nááhínísí hanaanish...',
    refresh: 'Déil yee’ yáát’éeh',
    refreshing: 'Déil yee’ yáát’éeh...',
    loading: 'Ałhá’adeh’ yéé’...',
    noSkillsTitle: 'Déil yee’ dooleeł',
    noSkillsDesc: 'Hanaanish yéé’ níká anáhóó... léi’ naaltsoos yéé’ níká anáhóó...',
    noToolsetsTitle: 'Nááhínísí yee’ dooleeł',
    noToolsetsDesc: 'Hanaanish yéé’ níká anáhóó...',
    noDescription: 'Bééhózin dooleeł',
    configured: 'Yáát’éeh',
    needsKeys: 'Yílkéeh nitį́į́h',
    visionModelHint: 'Yooł yéé’ níká ałha’deh’ yílį́į́h — naaltsoos naanish yílį́į́h naaltsoos yíká anáhóó...',
    visionModelLink: 'Naanish naaltsoos yooł yéé’ yáát’éeh → Naaltsoos ínííł’...',
    skillsLoadFailed: 'Déil yee’ ndooh łį́į́ł',
    toolsetsRefreshFailed: "Naad'áánígíí nitsíníkees doo nitsidzii'.",
    skillEnabled: 'Naaltsoos hózį́ķ.',
    skillDisabled: 'Naaltsoos hózhǫ́į́į́.',
    toolsetEnabled: "Naad'áánígíí hózį́ķ.",
    toolsetDisabled: "Naad'áánígíí hózhǫ́į́į́.",
    sortMostUsed: 'Hootʼáálááh hózhǫ́',
    sortMostUsedDesc: '↓ Hootʼáálááh hózhǫ́',
    sortLeastUsedAsc: '↑ Tʼáá bíIGH hózhǫ́',
    enableAll: 'Hashtʼeʼii hózį́ķ',
    disableAll: 'Hashtʼeʼii hózhǫ́į́į́',
    disableUnused: 'Dooleełígíí hózhǫ́į́į́',
    bulkNoChange: 'Hozį́łwoʼ nílį́į́h.',
    provenance: {
      agent: "Béyél'óóh",
      bundled: 'Dooleełígíí',
      hub: 'Naanishíí'
    },
    changesApplyNewSessions: "Béyél'óóhígíí nihookááʼ yęędą́ą́ą́ʼ yikéyah nínááníláád.",
    skillUpdated: "Naaltsoos béyél'óóh",
    edit: 'Saad',
    archive: 'Nílį́į́h',
    skillArchivedTitle: "Áaka'á niidlááh",
    skillArchivedMessage: "Áaka'á náánáła'íííh `OpenAmer` curator restore.",
    hub: {
      searchPlaceholder: "Áaka'á bééhózin hanaanish",
      search: 'Hanaanish',
      searching: "Hanaanishna'á...",
      connectingHubs: "Áaka'á bééhózinaa' neel'a'...",
      connectedHubs: "Neel'a' bééhózinaa':",
      featured: "Ha'át'íí áka'ááh",
      landingHint:
        "Áaka'á bééhózin hanaanish doo naaghah doo beehaz'ani ádaalya'íííh daats'í yá'át'éehgo nee'íílist'įį', GitHub, diné bizaad yá'át'éehgo.",
      noResults: "Áaka'á doo nitsínákeesííh bééhózin.",
      installed: 'Naagjah',
      install: 'Naaghah',
      installing: 'Naaghah...',
      uninstall: 'Náánááh',
      uninstalling: 'Náánááh...',
      updateAll: "Naagjah yá'át'éehgo",
      updating: "Yá'át'éehgo...",
      preview: 'Naanish',
      scan: "Yáá'áldoziin",
      scanning: "Yáá'áldoziin...",
      close: 'Ṭááłáál',
      files: 'Jííłł’ą́į́',
      noReadme: "Tʼéiyéí dooskʼą́ą́ yę́ą́ą́dóó `SKILL.md` d yááht'ááh náníłdootal.",
      trust: {
        builtin: "Yááł'ą́ą́",
        trusted: "Yéé'łts'ą́ą́",
        community: "Ałhaz'ą́ą́"
      },
      verdictSafe: "Ałhaz'ą́ą́",
      verdictCaution: 'Díítsaa',
      verdictDangerous: 'Nighan',
      policyAllow: 'Ínstall ályaa.',
      policyAsk: "Ínstall k'eh níníz'ą́ą́.",
      policyBlock: "Ínstall policy dóó nizhīdz'ą́ą́.",
      noFindings: "Naak'id dooleełígíí dóó naaltsoos'ą́ą́.",
      updateStarted: 'Ínstall dooskʼą́ą́ yę́ą́ą́ yíkʼad dooleeł...',
      actionFailed: "Dooskʼą́ą́ k'éíyá nizhīdz'ą́ą́.",
      actionLog: "K'éíyá bąąh",
      loadFailed: "Dooskʼą́ą́ hub nízį́ą́į́dóó nizhīdz'ą́ą́.",
      previewFailed: "Dooskʼą́ą́ yááht'ááh nizhīdz'ą́ą́.",
      scanFailed: "Naak'id dooleełígíí yóót'ááh nizhīdz'ą́ą́.",
      searchFailed: "Hub hanaanish nizhīdz'ą́ą́.",
      resultCount: (count, ms) => `${count} bee náhóót'įįd${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Zeitüberschreitung: ${sources}`,
      findings: count => `${count} náhóót'įįd${count === 1 ? '' : 's'}`,
      installStarted: name => `Installation von ${name}...`,
      uninstallStarted: name => `Deinstallation von ${name}...`
    },
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Bee naʼanishí ${enabled}/${total} ánáʼályaa`,
    configureToolset: label => `${label} konfigurieren`,
    toggleToolset: label => `${label}-Toolset umschalten`,
    appliesToNewSessions: name => `${name} naʼanish ałkʼidaaígíí biniiyé átʼé.`,
    failedToUpdate: name => `Aktualisierung von ${name} fehlgeschlagen`,
    bulkUpdated: count => `Tʼáá ániid naanish biniiyé ${count} ${count === 1 ? 'item' : 'items'} ániid ályaa.`,
    usageCount: count => `verwendet ${count}×`,
    emptyNoneFound: noun => `Kein ${noun} gefunden`,
    emptyNothingMatches: query => `Nichts entspricht „${query}“.`,
    emptyNoneAvailable: noun => `Noch kein ${noun} verfügbar.`,
    tabPlugins: 'Plugin-ii',
    searchPlugins: 'Plugin-ii baa házhóósh...',
    pluginsCount: n => `${n} bichʼąąh`,
    pluginsEmptyTitle: 'Tʼáá áłtsé plugin-ii tʼáá áko hólǫ́',
    pluginsEmptyDesc: 'Git repository-go tʼáá áłtsé ííshą́ą́ʼ — agent plugin-ii tʼáá áko hólǫ́ tʼáá áłtsé tʼáá áko hólǫ́',
    pluginsNoMatch: 'Tʼáá áłtsé plugin-ii tʼáá áko hólǫ́',
    pluginsLoadFailed: 'Plugin-ii tʼáá áko hólǫ́',
    pluginsInstall: 'Bikááʼ ádíílį́',
    pluginsInstallOk: name => `Plugin "${name}" ííshą́ą́ʼ`,
    pluginsInstallFailed: 'Ííshą́ą́ʼ tʼáá áko hólǫ́',
    pluginsInstallPlaceholder: 'owner/repo ayii https://github.com/owner/repo',
    pluginsRescan: 'Házhóósh',
    pluginsRescanFailed: 'Házhóósh tʼáá áko hólǫ́',
    pluginsStatusDisabled: 'tʼáá áko hólǫ́',
    pluginsStatusEnabled: 'áłtsé hólǫ́',
    pluginsSearchFailed: 'GitHub házhóósh tʼáá áko hólǫ́',
    pluginsDiscoverAction: query => `GitHub-go házhóósh "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin bee hashtʼeʼ dah naaznil "${query}" biniyé`,
    pluginsDiscoverEmpty: query =>
      `GitHub-go tʼáá áko hólǫ́ "${query}" — házhóósh tʼáá áłtsé openamer-plugin topic hólǫ́, ádóó GitHub házhóósh tʼáá áko hólǫ́. Owner/repo tʼáá áłtsé ííshą́ą́ʼ.`,
    pluginsStatusInactive: 'tʼáá áko hólǫ́',
    pluginsToggleFailed: 'Plugin state tʼáá áko hólǫ́'
  },
  starmap: {
    title: 'Béésh nízání',
    close: "Nízání bééshíí nídídiłk'id",
    refresh: "Hooljool'",
    memory: 'Béésh',
    filterAll: 'Ałníí',
    filterUsed: "Yá'átʼééh",
    filterLearned: "Béésh baa hane'",
    viewGraph: 'Nízání',
    loadFailed: 'Béésh nízání boo nínáán doóla.',
    loading: 'Naaltsoos…',
    emptyTitle: "Béésh baa hane' dóó yéé' nínáán.",
    emptyDesc: "OpenAmer baa ájít'į́ hólǫ́ dóó béésh yee' nich'ą́h, tʼáá ałtso nihołááh.",
    share: 'Nízání peer bead ályaaígíí',
    shareHint:
      "Nízání tʼáá ałtso peer bead kóó bee ákótʼéeh, doodago níká anáhóóhą́ą́h doó nitsáhákees. Tʼáá ałtso yee' béésh dóó hólǫ́ baa hane' tʼéiyéííí náánił baa hane'.",
    shareTitle: 'Nízání naakai / ałhaʼą́',
    sharePlaceholder: 'Nízání kóó naakai…',
    copy: 'Nízání kóó ákótʼéeh',
    copied: 'Ákótʼéeh!',
    importMap: 'Nízání naakání',
    importBtn: 'Nákání',
    importEmpty: 'Kéyah bee haneʼ bee yíłtʼį́į́h, yíłchʼįįh.',
    importedBadge: 'Kéyah naʼaztʼiʼ yíłchʼįįh',
    resetToMine: 'Shikéyah naʼaztʼiʼjį́',
    subtitle: (nodes, clusters) => `${nodes} bee dahózinígíí ${clusters} ał'ąą át'éego dah yikah`,
    importSuccess: nodes =>
      `Kéyah bee akʼéʼelchíhí ${nodes} ${nodes === 1 ? 'node' : 'nodes'} bił bee hólǫ́ǫgo dah yisdzá.`
  },
  commandCenter: {
    sections: {
      system: 'Naabłkiizh',
      usage: 'Ałį́ą́ą́h',
      maintenance: 'Bíhwiilʼá',
      sessions: 'Naʼałnish'
    },
    sectionDescriptions: {
      maintenance: "Dííshjání, náánáás ádoolnííł, naaltsoos ályaaí, dó naaltsoos yáá'át'į́į́h",
      sessions: "Naaltsoos yáá'át'į́į́h dó ályaaí",
      system: 'Nináánáás, bá nizaad, dó naabłkiizh daa ályaaí',
      usage: "Tsékiibi, náánáás, dó kik'eh doo bighan yáá'át'į́į́h"
    },
    nav: {
      newChat: {
        title: 'Naaltsoos hodíílnih',
        detail: "Naaltsoos t'áá lááhdóo"
      },
      settings: {
        title: 'Hólǫ́',
        detail: "OpenAmer desktop hólǫ́ yáá'át'į́į́h"
      },
      skills: {
        title: "Nihookáá' doo bee haz'ą́ą́h",
        detail: "Kik'eh doo bighan, nitsékees, dó MCP servers"
      },
      messaging: {
        title: 'Hłani',
        detail: "Telegram, Slack, Discord, dó t'áá'áálááh hólǫ́ yáá'át'į́į́h"
      },
      artifacts: {
        title: 'Doo yázhí',
        detail: "Doo yázhí yáá'át'į́į́h"
      }
    },
    sectionEntries: {
      sessions: {
        title: "Naaltsoos yáá'át'į́į́h",
        detail: "Naaltsoos yáá'át'į́į́h, t'áá'ázł'ą́ą́, dó ályaaí"
      },
      system: {
        title: "Naabłkiizh yáá'át'į́į́h",
        detail: "Gateway nináánáás, bá nizaad, t'áá'áálááh, dó t'áá'áálááh yáá'át'į́į́h"
      },
      usage: {
        title: 'Bikʼehgo naʼałnish bikááʼ',
        detail: 'Token, bąąh, dóó íhooʼááh naʼałnish'
      }
    },
    close: 'Beehazʼą́ą́ Bá Hooghan náádííłtsʼą́ą́ʼ',
    paletteTitle: 'Beehazʼą́ą́ Bá Palet',
    back: 'Náághah',
    searchPlaceholder: 'Haneʼ naʼnitin, yinééh, dóó ádáłʼįįł',
    goTo: 'Bikááʼgo',
    goToSession: 'Naʼnitin bá jííghá',
    branches: 'Atsáál',
    commands: 'Beehazʼą́ą́',
    commandCenter: 'Beehazʼą́ą́ Bá Hooghan',
    appearance: 'Ánnééh',
    settings: 'Bikʼehgo',
    changeTheme: 'Ánnééh łahgo ádííłʼį́į́ł',
    changeColorMode: 'Nidaashchʼąąʼígíí łahgo ádííłʼį́į́ł…',
    pets: {
      title: 'Naaldlooshii yázhí',
      placeholder: 'Haneʼ naaldlooshii yázhí…',
      loading: 'Naaldlooshii yázhí naaltsoos yíłchį́…',
      error: 'Naaldlooshii yázhí naaltsoos bichʼįʼ doo yééhósin da.',
      staleBackend: 'OpenAmer náábiʼdííłtį́į́ł naaldlooshii yázhí chodeełʼįįł — bineʼdę́ę́ʼ tʼáá shį́į́ʼ díí choyoołʼįįh.',
      empty: 'Doo naaldlooshii yázhí bee ałháʼníłtʼą́ą da.',
      turnOff: 'Níłtłʼis',
      turnOn: 'Níłʼįįh',
      installed: 'Bikʼi ííłʼįįh',
      generatedTag: 'Ályaa',
      adoptFailed: 'Doo naaldlooshii yę́ę baa áhwiinítʼįįh da.',
      toggleFailed: 'Doo naaldlooshii yę́ę bídiiltłʼis da.',
      noneAvailable: 'Naaldlooshii doo hólǫ́ǫ da — tʼáá łah bikʼi ííłʼįįh.'
    },
    generatePet: {
      title: 'Naaldlooshii bíníʼdííłʼįįh',
      placeholder: 'Naaldlooshii baa haneʼ bíníʼdííłʼįįh…',
      promptHint: 'Baa haneʼ bikʼi niłtsoos, áádóó Enter niłtłʼis — dį́į́ʼ bee naʼnitʼįįh.',
      readyHint: 'Enter niłtłʼis; baa haneʼ bitsʼą́ą́dóó dį́į́ʼ bee naʼnitʼįįh.',
      generate: 'Bíníʼdííłʼįįh',
      generating: 'Bíníʼdííłʼįįh…',
      retry: 'Łahgo bíníʼdííłʼįįh',
      hatch: 'Chʼízhdíín',
      spawning: 'Bízhchʼąął…',
      hatching: 'Ni naaldlooshii chʼízhdíín…',
      hatchingSub: 'Iiná baa yíníʼįįh…',
      hatched: 'Chʼízhdíín!',
      hatchComposing: 'Tʼáá ałtso ályaa…',
      hatchSaving: 'Kʼadę́ę́ʼ bíighah…',
      namePlaceholder: 'Ni naʼałʼąąʼ yízhí',
      staleBackend: 'OpenAmer naʼałʼąąʼ ádíílįįłgo ánídlééh.',
      backgroundHint: 'Díí kʼínílééh — OpenAmer ádzaago nił hashneʼ doo.',
      slowProviderHint: 'Díí łahgo dah alzhin yidootʼááł.',
      remix: 'Áłtsʼą́ą́ʼ ádíílįįł',
      remixConfirmTitle: 'Díí niiʼ áłtsʼą́ą́ʼ ádíílįįł?',
      remixConfirmBody:
        'Díí ániidígo naʼałtʼaʼí ádíílįįł; díí tʼéiyá bílaʼ bee haʼjį́ʼ. Tʼóó ahayóí dah alzhin yidootʼááł.',
      genericError: 'Ádíílįįł doo ákótʼéé da — łaʼ ádíílįįł doodaiiʼ łaʼ bee ádíílįįł.',
      referenceImageTooLarge: 'Eʼelyaa bee naʼídíkidígíí tʼóó nítso. 16 MB yáʼą́ą́hínígíí bee ádíílįįł.',
      referenceImageInvalid:
        'Éí eʼelyaa bee naʼídíkidígíí doo bóhoołʼaʼ da. PNG, JPG, WebP, doodaiiʼ GIF bee ádíílįįł.',
      adopt: 'Hoołʼaʼ',
      startOver: 'Áłtséédę́ę́ʼ ádíílįįł',
      hatchRow: (_state, done, total) => `Skizzieren von Frame ${done} von ${total}…`
    },
    installTheme: {
      title: 'Niiʼ bííʼnił…',
      pageTitle: 'Niiʼ bííʼnił',
      placeholder: 'VS Code Marketplace bíniʼį́į́ł...',
      loading: 'Marketplace bíniʼį́į́ł...',
      error: 'Marketplace doo bíníhoołʼaʼ da.',
      empty: 'Niiʼ áłʼąą átʼéégíí doo hólǫ́ǫ da.',
      install: 'Bííʼnił',
      installing: 'Yínííłgo...',
      installed: 'Yínííł',
      installs: count => `${count} bee hazʼą́ą́`
    },
    settingsFields: 'Nahonílééh bikááʼ',
    mcpServers: 'MCP bá naʼanishígíí',
    archivedChats: 'Yáłtiʼ yééʼáád',
    providerNavigate: 'Bikááʼ yíníł',
    providerSessions: 'Naʼałnish',
    refresh: 'Hodíínááł',
    refreshing: 'Hodíínááł...',
    noResults: 'Doo ákótʼéego nihwiiltsá da.',
    pinSession: 'Naʼałnish bikááʼ yínííł',
    unpinSession: 'Naʼałnish bikááʼ doo yínííł da',
    exportSession: 'Naʼałnish chʼįʼ yíníł',
    deleteSession: 'Naʼałnish yééʼáád',
    noSessions: 'Tʼah doo naʼałnish da.',
    gatewayRunning: 'Yáłtiʼí bee naʼanish yáʼátʼééh',
    gatewayStopped: 'Haneʼ bichʼįʼ áhásįįhí doo naalnish da',
    restartGateway: 'Bichʼįʼ áhásįįhí nááʼníłnish',
    gatewayRestartFailed: 'Bichʼįʼ áhásįįhí nááʼníłnishígíí kʼéédidiin.',
    updateOpenAmer: 'OpenAmer nááʼdíłkid',
    actionRunning: 'naalnish',
    actionDone: 'hazʼą́',
    actionFailed: 'kʼéédidiin',
    actionStartedWaiting: 'Naʼanish háálá, haʼátʼííshį́į́ baa díníis...',
    loadingStatus: 'Haʼátʼííshį́į́ nídaʼaztʼiʼ...',
    recentLogs: 'Tʼáá íídą́ą́ʼ haneʼ',
    noLogs: 'Tʼáá íídą́ą́ʼ haneʼ doo nídaʼaztʼiʼ da.',
    statSessions: 'Naʼanish',
    statApiCalls: 'API bichʼįʼ haʼní',
    statTokens: 'Token bineʼ/tʼą́ą́h',
    statCost: 'Bąąh hashtʼeʼ',
    loadingUsage: 'Bee hojíʼíʼ nídaʼaztʼiʼ...',
    retry: 'Nááʼilyá',
    dailyTokens: 'Tʼáá ákwíí jį́ token',
    input: 'bineʼ',
    output: 'tʼą́ą́h',
    noDailyActivity: 'Jį́įgo naʼanish ádin.',
    topModels: 'Model nizhóní',
    noModelUsage: 'Model choyoołʼįįhí ádin.',
    topSkills: 'Íhooʼaah nizhóní',
    noSkillActivity: 'Íhooʼaah naʼanish ádin.',
    logFile: 'Naaltsoos bee haneʼ',
    logLevel: 'Ałnííʼ',
    logSearchPlaceholder: 'Bee háchįʼ naaltsoos bee haneʼ...',
    maintenance: {
      runOps: 'Díítsʼįįh',
      doctor: 'Díítsʼįįh yił naʼanish',
      doctorDesc: 'Install, config, dóó providers baa díítsʼįįh.',
      securityAudit: 'Haʼnííh baa díítsʼįįh',
      securityAuditDesc: 'Config dóó skills baa díítsʼįįh, doo yáʼátʼééh da bee ákʼehgo.',
      backup: 'Bee haʼahé ályaa',
      backupDesc: 'Config, yééʼ, íhooʼaah, dóó sessions bee áłtsʼíísígo ályaa.',
      debugShare: 'Debug bee nanitłʼiʼ',
      debugShareDesc:
        'Haneʼ bee áłtsʼíísígo + naaltsoos bee haneʼ yidiiłtłʼiʼ, bee nanitłʼiʼ links; 6 hodin bikʼehgo tʼáá íiyisíí.',
      debugShareRunning: 'Debug haneʼ yidiiłtłʼiʼ...',
      debugShareLinks: 'Bee nanitłʼiʼ links',
      debugShareFailed: 'Debug bee nanitłʼiʼ doo ákótʼéé da.',
      copyLink: 'Link bee akʼeʼelchįįh',
      linkCopied: 'Link akʼeʼelchįįh',
      curator: 'Naʼnitin yaa áhályą́',
      curatorDesc: 'Náásgóó nátʼą́ą́ʼ: naʼnitin tʼáá ákó ályaa yázhí yaa áhályą́',
      curatorPaused: 'Kʼééh dadiʼníłzin',
      curatorActive: 'Yisdzííd',
      curatorDisabled: 'Tʼáadoo bee hólǫ́',
      curatorNeverRan: 'Tʼáadoo naʼanish da',
      pause: 'Kʼééh dadiʼníłzin',
      resume: 'Nááná yíníłʼįįh',
      runNow: 'Kʼad bił naʼanish',
      memoryData: 'Bééhózin bee nídaʼałnish',
      memoryDataDesc: 'Bééhózin naaltsoos bihólníihgo tʼáá niʼ bił naʼanish',
      builtinMemory: 'bihólníihgo',
      memoryFile: 'Naʼalʼaʼí bibééhózin (MEMORY.md)',
      userFile: 'Choinízingo bibeehazʼáanii (USER.md)',
      empty: 'tʼáá hó ádin',
      resetMemory: 'Bééhózin náás yíníłʼįįh',
      resetUser: 'Beehazʼáanii náás yíníłʼįįh',
      resetAll: 'Tʼáá ałtsʼíísí náás yíníłʼįįh',
      resetFailed: 'Bee ééhózinígíí tʼáá ákótʼéego doo ályaa da',
      running: 'Yilwoł...',
      viewLog: 'Áhodoonííł haneʼ',
      curatorLastRun: when => `Zuletzt ausgeführt ${when}`,
      memoryProvider: name => `Aktiver Anbieter: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} löschen? Dies kann nicht rückgängig gemacht werden.`,
      resetDone: files => `${files} gelöscht.`,
      actionStarted: name => `${name} naalnish ńtʼééʼ — naanish naaltsoos binááł haʼdéédįįh...`,
      actionFailed: name => `${name} doo naalnishgo ádoodleeł da`
    },
    startInBranch: branch => `Neue Konversation in ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Aktive Sitzungen ${count}`,
    days: count => `${count} jį́`,
    actualCost: cost => `tatsächlich ${cost}`,
    noUsage: period => `Keine Nutzung in den letzten ${period} Tagen.`,
    actions: count => `${count} náʼásdlį́į́ʼ`
  },
  webhooks: {
    fieldDescription: 'Bééhózin',
    fieldDescriptionPlaceholder: "Naadą́ą́' ha'át'éí (k'adíí ákót'é)",
    fieldEvents: 'Tʼááłáádé',
    fieldEventsPlaceholder: 'Dííłį́į́d, tʼááłááde tʼááłáádeh ígáí daazláníídi',
    fieldSkills: "Doo' bighanííł'áádóó",
    fieldSkillsPlaceholder: "Dííłį́į́d doo' bighanííł'áádóó yéé' (k'adíí ákót'é)",
    fieldDeliver: "Yá'átʼéehígíí",
    fieldDeliverOnly: "Yá'átʼéehígíí daaltsoh yázhí",
    fieldPrompt: 'Bíká anáhóótʼį́į́d',
    fieldPromptPlaceholder: "Naadą́ą́' hanááde yéé' nínáánáádóó háí (k'adíí ákót'é)",
    nameRequired: "Yá'átʼéehígíí bééhózin",
    create: 'Yíkádoo',
    creating: 'Yíkádootʼą́ą́dóó',
    created: 'Yíkádoo',
    copy: 'Tʼáádaal',
    deliverOptions: {
      log: 'Naaltsoh',
      email: 'Díí e-mail',
      github_comment: 'GitHub baa haneʼ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Webhook tʼááłáʼí hahkaa...',
    loading: 'Webhook tʼááłáʼí yíłchʼííł...',
    loadFailed: 'Webhook tʼááłáʼí doo yiłchʼííł da',
    hint: 'Subscription łahgo álnééhgo, receiver yiłnáago hot-reload ádoonííł. Subscription doo yiłnáa da yiníłʼįįhgo incoming events yichʼįʼ yéédááł.',
    empty: 'Webhook subscription tʼah doo hádą́ą́ʼ da.',
    disabledTitle: 'Webhook receiver doo yiłnáa da',
    disabledBody:
      'Webhook tʼááłáʼí tʼáá hó gateway platform. Kóneʼ yíníłʼįįhgo HTTP events yaaʼáhootʼįįh; chat channel tʼááłáʼí subscription Telegram, Discord, Slack, doodaiiʼ łah channel yaa yíłʼįįhgo bee hóyééh.',
    enable: 'Webhook tʼááłáʼí yíníłʼįįh',
    enabling: 'Yíníłʼįįh...',
    enableRow: 'Yíníłʼįįh',
    disableRow: 'Doo yiłnáa da lééh',
    delete: 'Néʼą́ą́h',
    deleting: 'Néʼą́ą́h...',
    deleted: 'Webhook néʼą́ą́h',
    deleteTitle: 'Webhook néʼą́ą́h',
    deleteDescPrefix: 'Díí tʼáá ákwiidííł bee néʼą́ą́h',
    deleteDescSuffix: '. Díí doo náʼádleeh da.',
    newSubscription: 'Subscription ániidí',
    restarting: 'Gateway nááʼníłchííł...',
    restartNeeded: 'Webhook tʼááłáʼí yíníłʼįįh, ndi gateway tʼah nááʼníłchííłgo receiver yiłnáá doo.',
    restartGateway: 'Géétwéé náádiilkaal',
    restartingGateway: 'Náádiilkaal...',
    enabledRestarting: 'Webhooks bee hólǫ́; géétwéé náádiilkaal...',
    all: '(tʼáá ałtso)',
    deliverOnly: 'tʼáá yíkááh',
    createdTitle: 'Subscription ályaa',
    createdSecretHint: 'Kʼad secret kʼeʼashchįįh — tʼááłáʼídi yíghą́ą́h.',
    secretOnce: 'Secret (tʼááłáʼídi yíghą́ą́h)',
    done: 'Ályaa',
    fieldName: 'Yízhí',
    fieldNamePlaceholder: 'łahgo, github-push',
    webhookUrl: 'Haʼatiin URL',
    subscriptions: (count: number) => `Abonnements (${count})`,
    enabled: (name: string) => `Bee hazʼą́: "${name}"`,
    disabled: (name: string) => `Doo bee hazʼą́ą da: "${name}"`,
    deleteFailed: (name: string) => `Löschen von "${name}" fehlgeschlagen`,
    toggleFailed: (name: string) => `Aktualisierung von "${name}" fehlgeschlagen`,
    restartFailed: (detail: string) => `Gateway-Neustart fehlgeschlagen${detail}`,
    createFailed: (detail: string) => `Erstellung fehlgeschlagen: ${detail}`
  },
  cron: {
    deliveryLabels: {
      email: "Hast'ą́ą́ e-mail",
      local: 'Díí desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Kikéyah',
      weekdays: 'Áłtséego',
      weekly: 'Áłtséígo',
      monthly: 'Ałníilgo',
      hourly: "Łéí ádei'łełgo",
      'every-15-minutes': 'Tsááłtséí 15 ádoolííł',
      custom: "Níz'į́"
    },
    scheduleHints: {
      daily: "Kikéyah, 9:00 AM góne'",
      weekdays: "Naabeeh yę́ę́–Naabeeh yił, 9:00 AM góne'",
      weekly: "Naabeeh yę́ę́ kikéyah, 9:00 AM góne'",
      monthly: "Ałníil hózhǫ́, 9:00 AM góne'",
      hourly: "Łéí ádei'łeł bee áłtséí",
      'every-15-minutes': 'Tsááłtséí 15 ádoolííł',
      custom: "Cron yił deesk'id yę́ędą́ą́ yił naaltsoos yę́ę́ł"
    },
    days: {
      '0': "Ła'íyi' da yił",
      '1': 'Naabeeh yę́ę́',
      '2': 'Damóo dóó naakijį́',
      '3': 'Damóo dóó tááʼjį́',
      '4': 'Dį́į́ʼjį́́',
      '5': 'Ashdlaʼjį́́',
      '6': 'Naʼasdzoh',
      '7': 'Damóo'
    },
    scheduleRequired: "Yá'á'ł'óógo éí neéíł'áád dooleeł.",
    scriptOnlyEditHint: "Yázhí t'ááchoo' (AI prompt hólǫ́). Wóáchoo' ID:",
    saveChanges: "Ła'áné'áád doo yę́ą́ą́",
    createAction: "Cron alkassi'",
    tabs: {
      jobs: "Wóáchoo'",
      blueprints: "Wááchoo'"
    },
    blueprints: {
      tab: "Wááchoo'",
      startFrom: "Ła'ádaal",
      custom: "Ła'ádaal",
      subtitle: "Wóáchoo' yę́ą́ą́",
      dialogDesc: "Ła'ádaal dooł ał'ą́ą́ yá'á'ł'óó.",
      scheduleIt: "Yá'á'ł'óó",
      scheduling: "Yá'á'ł'óó...",
      scheduled: "Wááchoo' yá'á'ł'óó da",
      loading: "Wááchoo' yóól'áád da...",
      failedLoad: "Wááchoo' níká anáhóld'ííł",
      emptyTitle: "Wááchoo' není da'",
      emptyDesc: "Backend bee není wááchoo' wóáchoo' dooleeł."
    },
    resume: "Cron na'nííl'ah",
    pause: 'Cron náháníáh',
    resumeTitle: "Na'nííl'ah",
    pauseTitle: 'Náháníáh',
    triggerNow: 'Bááh yę́ę́dą́ą́',
    edit: 'Cron naaltsoos',
    deleteTitle: "Cron hane' ła'ł'ą́ą́?",
    deleteDescPrefix: "Hąą́ą́ yii na'ł'ą́ą́ł'ą́ą́",
    deleteDescSuffix: "ą́ą́ą́ą́ áko. Tʼáá yaaʼ tʼáá bąą́h yii'ą́ą́.",
    deleting: "Ła'ł'ą́ą́...",
    resumed: "Cron na'nííl'ah",
    paused: 'Cron náháníáh',
    triggered: 'Cron bąą́h yę́ę́dą́ą́',
    deleted: "Cron ła'ł'ą́ą́",
    created: 'Cron ádaal',
    updated: 'Cron naaltsoos',
    failedLoad: "Cron hane' doo nitsékees",
    failedUpdate: "Cron hane' doo nitsékees",
    failedTrigger: "Cron hane' doo nitsékees",
    failedDelete: "Cron hane' doo nitsékees",
    close: 'Cron níłtʼé',
    title: 'Naʼanish bee haʼniih',
    search: 'Cron naʼanish háʼáhzį́...',
    loading: 'Cron naʼanish yíłchį́...',
    states: {
      enabled: 'bee hooʼááh',
      scheduled: 'bee haʼniih',
      running: 'naalnish',
      paused: 'kʼéédidiilá',
      disabled: 'doo bee hooʼááh da',
      error: 'Doo yáʼátʼééh da',
      completed: 'ályaa'
    },
    topOfHour: 'Tʼáá ahééʼílkidgo binááʼ',
    newCron: 'Cron ániidígíí',
    emptyDescNew:
      'Yínííł cron expression bikʼehgo hashtʼe ninááníł. OpenAmer éí yíʼííł dóó results ni bee ádíníłʼįįh yidíínóós.',
    emptyDescSearch: 'Naanáłtso naʼídíkid baa nídíníłchįįh.',
    emptyTitleNew: 'Tʼah doo naʼanish hashtʼe nináʼílyáa da',
    emptyTitleSearch: 'Doo łaʼ bee ałʼąą átʼé da',
    last: 'Ałkʼidí:',
    next: 'Níléí:',
    noRuns: 'Tʼah doo yíʼííł da',
    manage: 'Baa díníʼįįh',
    showRuns: 'Yíʼííł niʼííłʼįįh',
    hideRuns: 'Yíʼííł yiníłchʼąął',
    runHistory: 'Yíʼííł baa haneʼ',
    actionsTitle: 'Cron naʼanish áłʼįįh',
    failedSave: 'Cron naʼanish doo bee hashtʼe nináʼílyáa da',
    editTitle: 'Cron naʼanish łahgo áłʼįįh',
    createTitle: 'Ániid cron naʼanish',
    editDesc: 'Schedule, bichʼįʼ yáłtiʼ, doodaiiʼ delivery target ádídííłtsoł. Náásjí naʼanishgóó łahgo ádoonííł.',
    createDesc:
      'Bichʼįʼ yáłtiʼ tʼáá íídą́ą́ʼ naʼanish doo. Cron syntax doodaiiʼ "tʼáá 15 minut" átʼéhígi átʼéego saad chohooʼįįh.',
    nameLabel: 'Yízhí',
    namePlaceholder: 'Abíní haneʼ',
    promptLabel: 'Bichʼįʼ yáłtiʼ',
    promptPlaceholder:
      'Slack threads doo yichʼįʼ daalyaaígíí áłtsʼíísígo shił haneʼ, dóó 5 yáʼátʼéhígíí email shichʼįʼ niníłʼą́.',
    frequencyLabel: 'Baa náhásdlííʼ',
    deliverLabel: 'Háágó niníłʼą́',
    deliverNeedsHomeChannel: 'Home channel tʼáá íídą́ą́ʼ ádíílííł',
    modelLabel: 'Bee naʼanish',
    modelDefault: 'Tʼáá íiyisí (nahasdzáán tʼáá ałtso bee naʼanish)',
    customScheduleLabel: 'Tʼáá ádíílínígíí schedule',
    customPlaceholder: '0 9 * * * doodaiiʼ damiʼígíí 9am',
    customHint: 'Cron expression, doodaiiʼ saad "tʼáá ahą́ą́h" doodaiiʼ "damiʼígíí 9am" átʼéhígi átʼé.',
    optional: 'Tʼáá bíhwiinízingo',
    promptRequired: 'Bichʼįʼ yáłtiʼ bíghah yiłní.',
    promptScheduleRequired: 'Bichʼįʼ yáłtiʼ dóó schedule bíghah yiłní.',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `Jį́ ${value}`,
    everyDayAt: time => `Tʼáá ákwíí jį́ ${time}-go`,
    weekdaysAt: time => `Naʼanishgo jį́ ${time}-go`,
    everyDayOfWeekAt: (day, time) => `Tʼáá ákwíí ${day} ${time}-go`,
    monthlyOnDayAt: (dayOfMonth, time) => `Tʼáá daaztsą́, jį́ ${dayOfMonth}, ${time} bikʼeh`,
    everyHourAt: minute => `Tʼáá oolkił, :${minute} bikʼeh`,
    actionsFor: title => `${title} bínaalnish`
  },
  artifacts: {
    search: 'Wóí yóó yóóltah...',
    refresh: 'Wóí yóó náánááh doo hólǫ́',
    colLocationDefault: "Yá'át'ééh",
    colSession: 'Diné saad',
    kindImage: 'Naaltsoos eidláí',
    kindFile: 'Baa naaltsoos',
    kindLink: 'Nitsínááh',
    chat: 'Diné nitsáhákees',
    copyUrl: "URL naaltsoos ákót'éeh",
    copyPath: "Yá'át'ééh naaltsoos ákót'éeh",
    refreshing: 'Ádaalyaa náhodiilkał',
    indexing: 'Naʼalkaah yééhéz ádaalyaa bikʼehgo',
    tabAll: 'Tʼáá ałtso',
    tabImages: 'Naʼashchąąʼ',
    tabFiles: 'Naaltsoos',
    tabLinks: 'Íʼneelʼąąh',
    noArtifactsTitle: 'Ádaalyaa doo yitʼį́ da',
    noArtifactsDesc: 'Naʼashchąąʼ ályaa dóó naaltsoos ályaa kweʼé daʼdootłʼįįł, naʼalkaah ádaalyaa yiłdééh.',
    failedLoad: 'Ádaalyaa doo yíłtééh da',
    openFailed: 'Doo bihónéedząą da',
    itemsImage: 'naʼashchąąʼ',
    itemsLink: 'íʼneelʼąąh',
    itemsFile: 'naaltsoos',
    itemsGeneric: 'ádaalyaa',
    zero: '0',
    colTitleLink: 'Íʼneelʼąąh bízhiʼ',
    colTitleFile: 'Bízhiʼ',
    colTitleDefault: 'Yeeʼ bízhiʼ / bízhiʼ',
    colLocationLink: 'URL',
    colLocationFile: 'Bikʼeh',
    rangeOf: (start, end, total) => `${start}-${end}, ${total} biyiʼ`,
    goToPage: (itemLabel, page) => `${itemLabel} naaltsoos ${page} góó díníyá`
  },
  sidebar: {
    nav: {
      'new-session': "Diné saad hodííl'in",
      skills: "Ha'át'éehígíí",
      messaging: 'Diné nitsáhákeesígíí',
      artifacts: 'Diné baa hólǫ́'
    },
    searchAria: "Diné saadił yéé'áádwoh",
    searchPlaceholder: "Diné saadił yéé'áádwoh…",
    clearSearch: "Yéé'áádwoh hadaláą́ą́h",
    results: "Yéé'áádwohígíí",
    pinned: "Yá'át'ééhígíí bighan",
    sessions: 'Diné saadił',
    cronJobs: 'Krón saadił',
    groupAriaGrouped: "Diné saadił hasht'ééh tʼéiyá nít'ééh",
    projects: {
      staleBackend: "Hózhǫ́ OpenAmer naaltsoos, bina'áád hólǫ́ hazʼą́ — naaltsoos hózhǣ́ computer naaltsoos tʼááłáhí.",
      deleteConfirm:
        "Eí OpenAmer hólǫ́ bina'áád keelt'ééh ííshjánííł. Naaltsoos, git naaltsoos yázhí, doó naaltsoos hózhǣ́ tʼááłáhí doo yiltʼe' doo.",
      startWork: 'Naaltsoos hózhǣ́ hólǫ́',
      newWorktreeTitle: 'Naaltsoos hózhǣ́ hólǫ́',
      newWorktreeDesc: "Naaltsoos hilkizh yoo' yíníł'į́.",
      branchPlaceholder: 'Mísínóok bisááł',
      baseBranchPlaceholder: 'Hilkizh húnzį́į́…',
      baseBranchNone: 'Hilkizh nínááná ádoolnííł.',
      startWorkFailed: 'Naaltsoos hózhǣ́ hólǫ́ nishínílį́ł.',
      convertBranch: 'Hilkizh hózhǫ́…',
      convertBranchTitle: 'Hilkizh hózhǫ́',
      convertBranchDesc: 'Hílkizh hózhǣ́ húį́, dóół hazʼą́ hilkizh tʼááłáhí naaltsoos hózhǣ́ hólǫ́.',
      convertBranchPlaceholder: 'Hilkizh húnzį́į́…',
      convertBranchInstead: 'Hilkizh hózhǣ́ hózhǫ́',
      branchOpenExisting: 'Húį́',
      branchSwitchHome: 'Dóół hazʼą́',
      branchCreateWorktree: 'Naaltsoos hózhǣ́ hólǫ́',
      branchesLoading: "Hilkizh yi-ł'į́…",
      noBranches: 'Hilkizh nínááná ádoolnííł.',
      removeWorktree: 'Naaltsoos hózhǣ́ ííshjánííł',
      sectionLabel: 'Naʼanish',
      newButton: 'Naʼanish ániid',
      createTitle: 'Naʼanish ániid',
      createDesc: 'Naʼanishgi bizhiʼ yíníłʼįįh dóó naaltsoos biiʼ tʼáá łahdą́ą́ʼ ííʼá.',
      renameTitle: 'Naʼanish bizhiʼ łahgo ádiilnííł',
      addFolderTitle: 'Naaltsoos biiʼ ííʼá',
      namePlaceholder: 'łahgo ákótʼéego, Skunkworks',
      foldersLabel: 'Naaltsoos biiʼ',
      ideaLabel: 'Yééʼnízin',
      ideaPlaceholder: 'Díí naanish haʼátʼíí baa haneʼ? (IDEA.md biyiʼ yisdéél)',
      ideaGenerate: 'Ntsáhákees álnééh',
      ideaGenerating: 'Álnééh...',
      ideaShuffle: 'Template łahgo álnééh',
      noFolders: 'Tʼahdoo folder dahólǫ́ǫ da.',
      addFolder: 'Folder nááłnííh',
      primaryBadge: 'Íiyisíí',
      removeFolder: 'Nááłchįįh',
      create: 'Álnééh',
      menu: 'Naanish baa ádzaa',
      menuRename: 'Yízhí łahgo álnééh',
      menuAppearance: 'Bikʼeh hózhǫ́',
      noColor: 'Tʼáadoo chʼilátah da',
      menuAddFolder: 'Folder nááłnííh',
      menuSetActive: 'Nááłnishgo álnééh',
      menuDelete: 'Nááłchįįh',
      reveal: 'Folder biyiʼ ádíílįįł',
      copyPath: 'Path kʼeʼeshchįįh',
      removeFromSidebar: 'Sidebar bitsʼą́ą́ʼ yiníłʼįįh',
      createFailed: 'Naanish álnééh doo ádzaa da',
      removeWorktreeFailed: 'Doo naʼanish tsin haaʼą́ da (łahgo ályaa da?)',
      removeWorktreeConfirm:
        'Gitdóó haaʼą́ (naʼanish tsin directory yee naʼíłtá; branch hwiitʼą́), doodaiiʼ lane sidebar bitsʼą́ą́dǫ́́ yíłchʼąął dóó naʼanish tsin diskgiʼ yiłtʼą́.',
      removeWorktreeDirty:
        'Díí naʼanish tsin łahgo ályaa da. Bíniʼdii haaʼą́ (łahgo ályaa yee naʼíłtá), doodaiiʼ lane yíłchʼąął dóó diskgiʼ yiłtʼą́.',
      forceRemove: 'Bíniʼdii haaʼą́',
      back: 'Naʼanish tʼáá ałtso',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} yííłʼį́`,
      reorder: label => `${label} náánáʼáshłééh`,
      toggle: label => `${label} binaalnish náʼáłkid`
    },
    row: {
      sessionRunning: 'Késhí łaʼí ájííl’į́',
      needsInput: "Nínízį́ yá'átʼééką́",
      waitingForAnswer: 'Nínízį́ ą́ą́ dooleełíí',
      finishedUnread: "Waninish — nízį́ da-ts'í",
      backgroundRunning: "Łaʼ we’vechííł'į́ ájííl’į́",
      renamed: "Yá'átʼééhą́ą́",
      renameFailed: "Yá'átʼééhą́ą́ dooleełíí",
      renameTitle: "Késhí łaʼí yá'átʼééhą́ą́",
      renameDesc: "Késhí łaʼí háí nizhį́į́łį́į́ yá'átʼééhą́ą́ dooleełíí. Tʼáá ałhą́ą́ da-ts'í yá'átʼééhą́ą́.",
      untitledPlaceholder: "Késhí łaʼí nízį́ yá'átʼééhą́ą́",
      ageNow: 'Áłaʼ',
      ageDay: 'Deegé',
      ageHour: 'Tʼéí',
      ageMin: 'Tséí',
      pin: 'Bikʼi díníłtą́',
      unpin: 'Bikʼi naʼíłtą́',
      copyId: 'ID naʼałtą́',
      export: 'Chʼį́į́dííłʼįįł',
      branchFrom: 'Tsin bitʼą́ą́h',
      rename: 'Yízhí łahgo ályaa',
      archive: 'Hazʼą́ą́góó yiłtʼą́',
      newWindow: 'Tsésǫ́ǫ́ʼ ániidí',
      hideTabBar: 'Tab bar yíłchʼąął',
      openInNewTab: 'Tab ániidí yínííł',
      openInSplit: 'Splitdi yínííł',
      copyIdFailed: 'Doo session ID naʼałtą́ da',
      sessionActions: 'Session ádáʼątʼįįh',
      actionsFor: title => `${title} bá naʼanish`,
      handoffOrigin: platform => `${platform} bichʼįʼ nináʼályá`,
      ownedByProfile: profile => `Baa haneʼ: ${profile}`,
      untitledChat: id => `Ałchʼįʼ yátiʼ ${id}`
    },
    dateDivider: {
      today: 'Díí bee yęędą́ą́',
      yesterday: 'Díí ntsáháás',
      thisWeek: 'Łaʼ tʼéiyéí yęędą́ą́',
      lastWeek: 'Łaʼ tʼéiyéí',
      thisMonth: "Łaʼ yá'átʼéhą́ą́ yęędą́ą́"
    },
    groupAriaUngrouped: 'Yáłtiʼ naʼanishgi yiltʼééh',
    showProjects: 'Naʼanish yíníłʼįįh',
    showSessions: 'Yáłtiʼ yíníłʼįįh',
    groupTitleGrouped: 'Yáłtiʼ tʼáá áłah ádíílnííł',
    groupTitleUngrouped: 'Naʼanishgi yiltʼééh',
    allPinned: 'Kweʼé tʼáá ałtso bííʼdilnííh. Yáłtiʼ bííʼdilnííhgo hahgo yíníłʼįįh.',
    shiftClickHint: 'Yáłtiʼ bííʼdilnííhgo Shift-click',
    noWorkspace: 'Naʼanishgi ádin',
    noProject: 'Naʼanish ádin',
    projectEmpty: 'Yáłtiʼ tʼah doo hólǫ́ǫ da',
    noSessions: 'Yáłtiʼ tʼah doo hólǫ́ǫ da',
    loading: 'Náádleeh…',
    loadMore: 'Náánááłdlééh',
    noMatch: query => `“${query}” bił aheeʼ adin naalnish.`,
    newSessionIn: label => `${label} biyiʼ naalnish ániidí`,
    showMoreIn: (count, label) => `Hózhóóní ${count} tʼáá áko ${label}`,
    loadCount: step => `${step} tʼáá ałʼąą átʼéego bee náʼídííłtį́`
  },
  composer: {
    message: 'Tséí',
    queueStuckTitle: "Naaltsoos haz'ą́ą́ mensahe ha'át'íísh bee ííshjáníí",
    queueStuckBody:
      "Naaltsoos haz'ą́ą́ nízoni' į́į́ł daats'i. Łaʼ máníláádgo naaltsoos haz'ą́ą́ di yee' į́. Taną́ą́ yee' nihił į́ighah.",
    previewUnavailable: "Naadááh nízáníádiłt'ééh",
    dictating: 'Įį́į́',
    preparingAudio: "Dááhdááh nízáníádiłt'ééh",
    speakingResponse: 'Doolyééį́į́',
    readingAloud: "Ałha' naaltsoos",
    themeSuggestions: "Deé' náánáádleehígíí nitsíníkees",
    noMatchingThemes: "Díí beehaz'áaní da.",
    themeTryPre: 'Yę́ę́dą́ą́',
    themeTryPost: '.',
    attachLabel: 'Hoomah',
    files: 'Iínááh…',
    folder: 'Baa ááh…',
    images: 'Naaltsoos…',
    pasteImage: 'Naaltsoos yázhį́į́',
    promptSnippets: 'Baa ááh…',
    tipPre: "Yá'át'eeh: ha'át'íísh íííł",
    tipPost: "íííłgo iínááh bee baa hane'.",
    hotkeyDescs: {
      'composer.sendNewline': "Yá'átʼééh · Shift+Enter yázhį́į́ł",
      'composer.sendQueued': "Naanishígíí naaltsoos naaltsoos yá'átʼééh",
      'keybinds.openPanel': "Naaltsoos yá'áálą́ą́ yę́ę́ dooleeł",
      'composer.cancel': "Naaltsoos tʼáá naanish yoolééh · Yá'átʼééh yookáa'",
      'composer.history': "Naaltsoos tʼáá naanish / naaltsoos yę́ę́ yóola'",
      'composer.mention': 'Naaltsoos, daʼííłʼį́, URL, git baa haneʼ',
      'composer.slash': 'slash bee nihodooníł naashchʼąąʼ',
      'composer.help': 'Díí yázhí yíká anáłwoʼ (delete bee chʼį́į́dóółchįįł)'
    },
    attachUrlTitle: 'URL yeeł',
    attachUrlDesc: "OpenAmer naaltsoos yéé' yooł'ééhʼą́ą́ dóó yéé' yaa naaltsoos yę́ę́ yá'áálą́ą́ yę́ę́ yéé' yá'átʼééh.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: "URL tʼáá ałtʼéé' yeeł, łéé",
    attach: 'Yeeł',
    attachmentOnly: 'Yeeł bibeehazʼáanígíí tʼáá naaltsoos',
    emptyTurn: 'Hą́ą́ tʼáá naaltsoos',
    editingInComposer: "Naaltsoos yá'áálą́ą́ yę́ę́ yá'áálą́ą́",
    editingQueuedInComposer: "Naanishígíí naaltsoos naaltsoos yá'áálą́ą́ yę́ę́ yá'áálą́ą́",
    queueEdit: "Yá'áálą́ą́",
    queueSendNext: 'Naaltsoos',
    queueSend: "Yá'átʼééh",
    queueDelete: "Yookáa'",
    queueResume: 'Naaltsoos',
    queueResumeTip: "Yookáa' yóozda'í — naanishígíí naaltsoos naaltsoos yá'átʼééh",
    snippets: {
      codeReview: {
        description:
          'Kʼad łahgo áʼáłígíí baa áhályą́: ńtłʼájí nahalin, bíighah haneʼ yóóʼááh, dóó naʼídíłkid doo hólǫ́ǫ da.',
        text: 'Tʼáá shǫ́ǫ́ díí baa áhályą́: chʼosh, ńtłʼájí nahalin, dóó naʼídíłkid doo hólǫ́ǫ da.',
        label: 'Code baa nánéʼą́'
      },
      implementationPlan: {
        label: 'Ályaa biniiyé bee haneʼ',
        description: 'Áʼáł tʼáadoo níníłtʼihgóó ályaa biniiyé bee haneʼ; łahgo áʼáł tʼáá bíhooshʼaahgo hólǫ́ǫ doo.',
        text: 'Tʼáá shǫ́ǫ́ áłtsʼíísígo ályaa biniiyé bee haneʼ, áʼáł tʼáadoo łahgo áníníłgóó.'
      },
      explainThis: {
        label: 'Díí baa haneʼ',
        description: 'Áʼáł bee naʼídíłkidígíí baa haneʼ dóó naaltsoos ílínígíí bee nił ninááh.',
        text: 'Tʼáá shǫ́ǫ́ díí baa haneʼ dóó naaltsoos ílínígíí shichʼįʼ niníł.'
      }
    },
    placeholderStarting: 'OpenAmer haʼnílį́...',
    placeholderReconnecting: 'OpenAmer bichʼįʼ nínááhʼnééh…',
    placeholderFollowUp: 'Náánáʼdíłkid yíłtą́',
    startVoice: 'Sáłtiʼ haʼnílééh',
    queueMessage: 'Haneʼ naʼąąʼ',
    steer: 'Díí naʼanish yíníłchʼįʼ',
    stop: 'Kʼééʼdíní',
    send: 'Yíłtą́',
    speaking: 'Yáłtiʼ',
    transcribing: 'Naaltsoos yíníłtą́',
    thinking: 'Nitsáhákees',
    muted: 'Doo diitsʼaʼ da',
    listening: 'Yíístsʼą́ą́ʼ',
    muteMic: 'Yáłtiʼí doo diitsʼaʼ da',
    unmuteMic: 'Yáłtiʼí diitsʼaʼ',
    stopListening: 'Yíístsʼą́ą́ʼ kʼééʼdíní dóó yíłtą́',
    stopShort: 'Kʼééʼdíní',
    endConversation: 'Yáłtiʼ kʼééʼdíní',
    endShort: 'Kʼééʼdíní',
    stopDictation: 'Naaltsoos yíníłtą́ kʼééʼdíní',
    transcribingDictation: 'Naaltsoos yíníłtą́go',
    voiceDictation: 'Yáłtiʼgo naaltsoos yíníłtą́',
    speakReplies: 'Naaltsoos yíníłtaʼ diitsʼaʼgo',
    stopSpeakingReplies: 'Naaltsoos yíníłtaʼ diitsʼaʼgo kʼééʼdíní',
    lookupLoading: 'Haa néíłtaʼ…',
    lookupNoMatches: 'Doo tʼáá łahídda da.',
    lookupTry: 'Bínítʼįįh',
    lookupOr: 'doodago',
    commonCommands: 'Bee nihodooníł ałtso',
    hotkeys: 'Beeʼeldǫǫh',
    helpFooter: 'Naashchʼąąʼ tʼáá ałtso yaa yíníłʼįįh Â· backspace bee chʼį́į́díłchįįh',
    commandDescs: {
      '/help': 'Bee nihodooníł dóó beeʼeldǫǫh tʼáá ałtso',
      '/clear': 'Naʼałnish ániidí bítsééh',
      '/resume': 'Naʼałnish tʼáá łahídí bítsééh',
      '/details': 'Haneʼ akʼeʼelchíhí bíʼoh yaa ntsékees',
      '/copy': 'Tʼáá láʼą́ą́góó dóó bí nihíká adíílwoʼii haneʼ ákʼeʼelchíh',
      '/quit': 'OpenAmer chʼį́į́dóółchįįł'
    },
    url: 'URL…',
    snippetsTitle: 'Naʼídíkid yázhí',
    snippetsDesc: 'Naʼídíkid hahóózhiidígíí bee haneʼ ádíníł',
    dropFiles: 'Naaltsoos yaa náníłtʼiʼ',
    dropSession: 'Yaa náníłtʼiʼ kóó haneʼ yiłtʼįįh',
    wakingProfile: profile => `${profile} náádzííd…`,
    newSessionPlaceholders: [
      'Haʼátʼíí ádoolnííł?',
      'OpenAmer naanish baa níłneʼ',
      'Haʼátʼíí nitsékees?',
      'Haʼátʼíí nínízinígíí bąąh yáníłtiʼ',
      'Haʼátʼíí naanish ádoolnííł?',
      'Haʼátʼíí da nanídíłkid',
      'Nihił nízinígíí bee hahdíítʼááł'
    ],
    followUpPlaceholders: [
      'Łahgo naʼídíłkid',
      'Łahgo bee hazʼánígíí bikááʼ dah díílnih',
      'Niniłʼį́į́hígíí yáʼátʼéehgo áníłʼį́',
      'Haʼátʼíí shį́į́ bikééʼ?',
      'Tʼáá áníłʼį́į́h',
      'Łahgo náás aníłʼį́',
      'Áłʼį́į́h doodago náás aníłʼį́'
    ],
    queued: count => `${count} Bikééʼ dah naaznil`,
    queuedPaused: count => `${count} Bikééʼ dah naaznil — tʼáá náástsʼą́ą́ʼ`,
    attachments: count => `${count} naaltsoos bee sidá${count === 1 ? '' : 's'}`,
    previewLabel: label => `Áłtsé yíníłʼį́ ${label}`,
    couldNotPreview: label => `No se pudo previsualizar ${label}`,
    removeAttachment: label => `Eliminar ${label}`,
    promptLab: {
      title: 'Prompt gomaha',
      description: "Dííshjįį́, naaltsoos yee' nitsékees yee' hólǫ́, doodago nitsékees níní ályaa níkéyah.",
      searchPlaceholder: "Nitsékees yee' hólǫ́",
      saved: 'Nitsékees níkéyah',
      savedEmpty: "Nitsékees níkéyah doo yit'į́ yet.",
      topicsTitle: 'Naaltsoos',
      showLess: "Ts'éiyá'íí yilt'e' doo",
      showMore: "Ts'éí'ał yilt'e' doo",
      filterAll: "T'ááłádei",
      filterCore: 'OpenAmer',
      filterOwn: 'Shá',
      empty: 'Prompt doo hólǫ́',
      emptyHint: "Naaltsoos yííł'į́ yee' hodíílnih dóó dííshjįį́ yooł'į́į́ł.",
      newPrompt: "Prompt t'ááłádei",
      newPromptTitle: "Yá'átʼééh",
      newPromptBody: "Prompt yá'átʼééh [placeholders] doo bąąh dahólǫ́",
      savePrompt: 'Prompt níkéyah',
      cancelPrompt: "Yídah doołk'ił",
      bookmark: "Prompt yíkáá' doołk'ił",
      unsavePrompt: "Yíkáá' yooł'į́į́ł",
      removePrompt: "Prompt yooł'į́į́ł",
      suggestedByCore: "OpenAmer yee' nihá bąąh yá'átʼééh",
      createdByYou: 'Níní ályaa',
      insertHint: "Prompt doo nitsékees yee' yíkáá' dootł'izh",
      topics: {
        analyze: 'Dííshjįį́',
        ask: 'Ask',
        assist: 'Assist',
        followUp: 'Follow-up',
        code: 'Code',
        create: 'Create',
        edit: 'Edit',
        learn: 'Learn',
        optimize: 'Optimize',
        personalize: 'Personalize',
        prepare: 'Prepare',
        troubleshoot: 'Troubleshoot'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Compare AI with manual analysis'
        },
        'compare-options': {
          body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
          title: 'Weigh options A and B'
        },
        'compare-history': {
          body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
          title: 'Compare past performance'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'Summarize tool differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
          title: 'Separate cause from symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'Turn a claim into a measurement'
        },
        'clarify-scope': {
          body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
          title: 'Clarify before building'
        },
        'challenge-assumptions': {
          body: 'List every assumption this plan makes about [area]. Mark which ones are verified and which are guesses.',
          title: 'Expose hidden assumptions'
        },
        'whats-missing': {
          body: 'What is missing here to call [goal] done? Name gaps in evidence, tests, docs and error handling separately.',
          title: 'What is still missing'
        },
        'decision-record': {
          body: 'Write a short decision record for [decision]: context, options considered, choice, consequences, and what would reverse it.',
          title: 'Write a decision record'
        },
        'second-opinion': {
          body: 'Act as a skeptical reviewer of [plan or code]. Where would you bet it breaks first, and what is the cheapest guard against that?',
          title: 'Get a second opinion'
        },
        'plan-my-day': {
          body: 'Sort the open work in this project by impact and pick the three things I should do today, with the reason for each.',
          title: 'Plan my day'
        },
        'summarize-thread': {
          body: 'Summarize this conversation: decisions made, open questions, and what happens next. Keep it under 150 words.',
          title: 'Summarize this thread'
        },
        'draft-reply': {
          body: 'Draft a reply to [message] in my voice: short, factual, no filler. Name the one thing I still need from them.',
          title: 'Draft a reply'
        },
        checklist: {
          body: 'Turn [goal] into an ordered checklist with a verification step per item, so nothing can be marked done without evidence.',
          title: 'Turn this into a checklist'
        },
        'meeting-notes': {
          body: 'Turn these notes into action items with owner and next step, then list what is still undecided.',
          title: 'Notes into actions'
        },
        'resume-work': {
          body: 'Read the current state of this project and tell me exactly where we stopped, what is verified, and the single next step.',
          title: 'Resume where we stopped'
        },
        'find-open-todos': {
          body: 'Search this project for TODO, FIXME and half-finished code paths, then rank them by risk if left alone.',
          title: 'Find open ends'
        },
        'recap-session': {
          body: 'Recap the last session on [topic]: what changed on disk, what was only claimed, and what still needs proof.',
          title: 'Recap the last session'
        },
        'catch-up-changes': {
          body: 'Show me what changed in this repo since [date or commit] and separate behaviour changes from refactors and formatting.',
          title: 'Bááʼááhgo bee hólǫ́'
        },
        'restore-context': {
          body: 'Hózhóóhgo bee ályaa [task] tʼáá áłtsé eí tʼáá áko: tʼáá áko bee ályaa, tʼáá áko bee hólǫ́, ádóó tʼáá áko bee hólǫ́',
          title: 'Hózhóóhgo bee ályaa'
        },
        'code-review': {
          body: 'Tʼáá áko bee hólǫ́ tʼáá áko bee hólǫ́, tʼáá áko bee hólǫ́, ádóó tʼáá áko bee hólǫ́. Tʼáá áko bee hólǫ́',
          title: 'Kʼad bee ályaa'
        },
        'implementation-plan': {
          body: 'Tʼáá áko bee ályaa tʼáá áko bee ályaa: tʼáá áko, tʼáá áko, tʼáá áko, ádóó tʼáá áko bee hólǫ́',
          title: 'Ályaa bee hólǫ́'
        },
        'explain-this': {
          body: 'Tʼáá áko bee hólǫ́ ádóó tʼáá áko bee hólǫ́: tʼáá áko, tʼáá áko, ádóó tʼáá áko bee hólǫ́',
          title: 'Bee ályaa bee hólǫ́'
        },
        'write-tests': {
          body: 'Tʼáá áko bee hólǫ́ tʼáá áko bee hólǫ́, tʼáá áko bee hólǫ́. Tʼáá áko bee hólǫ́',
          title: 'Tʼáá áko bee hólǫ́'
        },
        'find-bug': {
          body: 'Tʼáá áko bee hólǫ́ [symptom]. Tʼáá áko bee hólǫ́, tʼáá áko bee hólǫ́, ádóó tʼáá áko bee hólǫ́',
          title: 'Bee hólǫ́ bee hólǫ́'
        },
        'tighten-diff': {
          body: 'Tʼáá áko bee hólǫ́ tʼáá áko bee hólǫ́. Tʼáá áko bee hólǫ́',
          title: 'Tʼáá áko bee hólǫ́'
        },
        'scaffold-feature': {
          body: 'Tʼáá áko bee hólǫ́ [feature]: tʼáá áko, tʼáá áko, tʼáá áko, ádóó tʼáá áko. Tʼáá áko bee hólǫ́',
          title: 'Feature bee hólǫ́'
        },
        'write-readme': {
          body: 'README bee hólǫ́: tʼáá áko, tʼáá áko, tʼáá áko, ádóó tʼáá áko',
          title: 'README bee hólǫ́'
        },
        'api-endpoint': {
          body: 'Tʼáá áko bee hólǫ́ [resource]: tʼáá áko, tʼáá áko, tʼáá áko, ádóó tʼáá áko. Tʼáá áko bee hólǫ́',
          title: 'Endpoint bee hólǫ́'
        },
        'ui-component': {
          body: 'Tʼáá áko bee hólǫ́ [component]: tʼáá áko, tʼáá áko, tʼáá áko, ádóó tʼáá áko',
          title: 'UI component bee hólǫ́'
        },
        'sample-data': {
          body: 'Tʼáá áko bee hólǫ́ [entity]: 20 tʼáá áko bee hólǫ́',
          title: 'Sample data bee hólǫ́'
        },
        'rename-across': {
          body: '[old name] bee ádooltʼįįh [new name] bee ádooltʼįįh hózhóóh, tʼáá áłtsé tʼáá ákótʼééʼ dį́įh, tʼáá ákótʼééʼ tʼáá ákótʼééʼ tʼáá ákótʼééʼ. Ádooltʼįįh bitsʼą́ą́dóó tʼáá ákótʼééʼ tʼáá ákótʼééʼ.',
          title: 'Codebase tʼáá ákótʼééʼ ádooltʼįįh'
        },
        'extract-function': {
          body: 'Extract [block] bee ádooltʼįįh function tʼáá ákótʼééʼ. Tʼáá ákótʼééʼ tʼáá ákótʼééʼ tʼáá ákótʼééʼ.',
          title: 'Function extract'
        },
        'migrate-api': {
          body: 'Migrate [call site] [new API] bikooh.',
          title: 'New API migrate'
        },
        'update-deps': {
          body: 'Update [dependency] tʼáá ákótʼééʼ, check, tʼáá ákótʼééʼ.',
          title: 'Dependencies update'
        },
        'format-pass': {
          body: 'Run formatter [path] commit, tʼáá ákótʼééʼ.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Codebase tʼáá ákótʼééʼ: 5 files, tʼáá ákótʼééʼ, tʼáá ákótʼééʼ.',
          title: 'Codebase tour'
        },
        'teach-concept': {
          body: 'Teach me [concept] [related thing] tʼáá ákótʼééʼ, tʼáá ákótʼééʼ.',
          title: 'Concept teach'
        },
        'trace-dataflow': {
          body: 'Trace [value] tʼáá ákótʼééʼ, tʼáá ákótʼééʼ.',
          title: 'Data flow trace'
        },
        'quiz-me': {
          body: 'Quiz me [topic] 5 questions, tʼáá ákótʼééʼ.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Reading list [topic]: tʼáá ákótʼééʼ, tʼáá ákótʼééʼ.',
          title: 'Reading list curate'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] 3 costs, tʼáá ákótʼééʼ.',
          title: 'Hot path profile'
        },
        'reduce-tokens': {
          body: 'Token cost [prompt or request] tʼáá ákótʼééʼ, tʼáá ákótʼééʼ.',
          title: 'Token cost reduce'
        },
        'cache-plan': {
          body: 'Design cache [call]: key, invalidation, staleness risk, tʼáá ákótʼééʼ.',
          title: 'Add a cache'
        },
        'query-tuning': {
          body: 'Make [query] faster and show the plan before and after. If the plan does not change, say so and stop.',
          title: 'Tune the query'
        },
        'bundle-size': {
          body: 'Explain what made [bundle] grow by [size] and remove it without changing behaviour. Prove the size difference.',
          title: 'Shrink the bundle'
        },
        'set-tone': {
          body: 'From now on answer in [tone, e.g. blunt and short]. Keep code and commits in English.',
          title: 'Set the tone'
        },
        'set-format': {
          body: 'Answer with the result first, then at most three supporting lines. No preamble, no summary at the end.',
          title: 'Set the answer format'
        },
        'define-boundaries': {
          body: 'Remember these rules for this project: always [do this], never [do that]. Apply them without asking again.',
          title: 'Define do and do not'
        },
        'remember-context': {
          body: 'Store this as durable context: [fact]. Use it in future sessions without asking.',
          title: 'Remember this context'
        },
        'explain-my-style': {
          body: 'Read my last messages and describe my working style in five points, then tell me what you should change to fit it.',
          title: 'Read my style'
        },
        'release-checklist': {
          body: 'Write the release checklist for [version]: what is verified, what ships, what is announced, and the rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Write the migration plan for [change]: order of steps, what runs twice safely, and how to verify each stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Write the test plan for [feature]: the cases that matter, one test each, and which one you would write first.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'List the risks of [plan] with likelihood, impact and the cheapest early signal for each.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Write the rollback plan for [change]: exact steps back, what data must be preserved, and how to prove the rollback worked.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: '[bug] tʼáá áánígo bee ádaatʼééh bee łáʼígo ályaa, tʼáá áánígo bee łéʼéh bee ályaa. Repro tʼáá áánígo ályaa łáʼígo hólǫ́ǫ́ʼ tʼáá áánígo ályaa.',
          title: 'Reproduction ályaa'
        },
        'read-stacktrace': {
          body: 'Stack trace bił náníshą́ą́ʼ, tʼáá áánígo bee ádaatʼééh bee łáʼígo ályaa, tʼáá áánígo bee łéʼéh bee ályaa.',
          title: 'Stack trace náníshą́ą́ʼ'
        },
        'flaky-test': {
          body: '[test] bee ádaatʼééh bee łáʼígo ályaa: timing, shared state, environment? Evidence bee ályaa, tʼáá áánígo bee łéʼéh bee ályaa.',
          title: 'Flaky test bee ályaa'
        },
        'env-diff': {
          body: '[thing] bee ádaatʼééh bee łáʼígo ályaa, bee łéʼéh bee ályaa: versions, paths, env vars, permissions.',
          title: 'Environments bee ályaa'
        },
        'recover-state': {
          body: 'State bee ádaatʼééh bee łáʼígo ályaa: [symptom]. Bee ádaatʼééh bee łáʼígo ályaa, back it up, tʼáá áánígo bee łéʼéh bee ályaa.',
          title: 'Broken state bee ályaa'
        }
      }
    }
  },
  updates: {
    stages: {
      restart: 'OpenAmer áreesdííł…',
      done: 'Naaltso éíyá',
      manual: 'Naaltso terminal góneʼ',
      guiSkew: 'Naaltso desktop app góneʼ',
      error: 'Naaltso diné',
      idle: 'Hashtʼeʼ ádíílííł…',
      prepare: 'Hashtʼeʼ ádíílííł…',
      fetch: 'Yíníłtʼą́ą́ł…',
      pull: 'Kʼadę́ę́ʼ…',
      pydeps: 'Tʼáá ákótʼéego ádíílnííł…',
      update: 'OpenAmer yíníłchʼįįh…',
      rebuild: 'Desktop app ániidígo ádíílííł…'
    },
    checking: 'Naaltso hózhǫ́…',
    checkFailedTitle: 'Naaltso hazʼą́ą́ nìł ináh',
    tryAgain: 'Dííshjį́į́ł',
    notAvailableTitle: 'Naaltso hózhǫ́di nínáánáásh',
    unsupportedMessage: 'OpenAmer díí háí app góneʼ nákuni náánáásh dooleeł.',
    connectionRetry: 'Connection hazʼą́ą́ dóó dííshjį́į́ł.',
    latestBody: 'Niná nidaazdaanígííh naaltso dééh.',
    latestBodyBackend: 'Backend nidaazdaanígííh naaltso dééh.',
    allSetTitle: 'Níníánáí',
    availableTitle: 'Naaltso dééh hózhǫ́',
    availableBody: 'OpenAmer naaltso dééh bąą́h áyiilaał bąą́h.',
    availableTitleBackend: 'Naaltso backend hózhǫ́',
    availableBodyBackend: 'Backend naaltso dééh bąą́h áyiilaał bąą́h.',
    availableBodyNoChangelog: 'Naaltso dééh bąą́h. ístól tóóye góneʼ rélées nóótés nínáánáásh.',
    updateNow: 'Naaltso daaltso',
    maybeLater: 'Bééhózin',
    manualTitle: 'Naadą́ą́gi biniiyé hane’ yęędą́ą́į́į́’ ádei’nííł',
    manualBody:
      'Naadą́ą́gi biniiyé hane’ OpenAmer ádei’nííl, éí níkání ákót’ego yęędą́ą́į́į́’ diné. Hane’ naadą́ą́gi biniiyé éí hólǫ́:',
    manualPickedUp: 'OpenAmer yęędą́ą́į́į́’ ha’át’íí ájoot’į́į́ł.',
    guiSkewTitle: 'Desktop app hane’ yęędą́ą́į́į́’ ádei’nííł',
    guiSkewBody:
      'Díí backend ájoot’į́į́ł, dą́ą́ą́’ desktop app package nitsíníkees. OpenAmer desktop app (níni AppImage / .deb / .rpm) áko’ádei’nííł, backend di biniiyé níkání ákót’ego ánáhóó’.',
    copy: 'Éí ákót’į́į́',
    copied: 'Éí ákót’į́į́',
    done: 'Hástą́ą́ į́į́',
    applyingBody:
      'OpenAmer yęędą́ą́į́į́’ bee ájoot’į́į́’ éí t’áá ákót’ego ha’át’íí biiskání ádei’nííl; hane’ ájoot’į́į́’ éí OpenAmer hasht’ehii ájoot’į́į́ł. Yęędą́ą́į́į́’ yááʼą́ą́ʼáhóóó’gó, níni OpenAmer si’á ádei’nííł dóó níkání ákót’ego háí.',
    applyingBodyBackend:
      'Díí backend yęędą́ą́į́į́’ ájoot’į́į́’ ádei’nííl, éí níkání ákót’ego hasht’ehii ájoot’į́į́ł. OpenAmer hasht’ehii bééhózin éí aanídííł’į́į́.',
    applyingClose: 'Díí tʼáá ákót’ego yęędą́ą́į́į́’ yááʼą́ą́ʼáhóó’gó ánáhóó’, éí OpenAmer hasht’ehii ánáhóó’.',
    errorTitle: 'Yęędą́ą́į́į́’ hasht’éí yílį́į́ł',
    errorBody: 'Díí doolełígíí yęędą́ą́į́į́’ hashį́į́. Díí hodíílnih hasht’ehii bikʼeh níkáni.',
    notNow: 'Díí hodíílnih',
    applyStatus: {
      preparing: 'Backend yęędą́ą́į́į́’ ájoot’į́į́…',
      pulling: 'Backend ájoot’į́į́…',
      restarting: 'Backend áko’ádei’nííł, yęędą́ą́į́į́’ nák’i áji’į́į́…',
      notAvailable: 'Díí backend di yęędą́ą́į́į́’ bíníkání anáhóó’.',
      failed: 'Backend yęędą́ą́į́į́’ hasht’éí ályaa.',
      noReturn: "Háí-sílí nínáánáánígíí da éí yílį́ł. Naaltsoos yá'átʼeehí ha'át'íísh — háí-sílí hoost yee' yílį́ł."
    },
    appErrors: {
      updateLocked:
        "Naaltsoos yá'átʼeehí nízį́ą́ą́h: tʼááh OpenAmer boo, tʼááh terminal éí openamer yóółʼįį́h, tʼááh yá'átʼeehí bee yílį́. Yóółʼįį́h yee' síłjį́.",
      updateFailed:
        "Naaltsoos yá'átʼeehí ha'át'íísh. Ha'an shí yá'áhayááh — tʼááh di yílį́. Díí hat'ą́ą́h díí yee' nínáánáánígíí."
    },
    moreChanges: count => `+ ${count} nááná łahgo ályaaígíí${count === 1 ? '' : 's'} bee hazʼą́.`
  },
  install: {
    stageStates: {
      pending: "Haan yá'átʼééh",
      running: 'Haan ályaał',
      succeeded: "Yá'átʼééh",
      skipped: "Ha'át'íísh",
      failed: 'Néitʼínííł'
    },
    oneTimeTitle: "OpenAmer yá'átʼeehíí éí álaʼátʼíísh yá'átʼeehí",
    installCommand: "Yá'átʼeehí éí tʼááłá'áłi",
    copyCommand: "Éí tʼááłá'áłi níílį́",
    viewDocs: "Yá'átʼeehí naaltsoos yee' yílį́ł",
    installTo: "Yá'átʼeehí hadááł'ééh",
    retryAfterRun: 'Tʼááh lééeh -- síłjį́',
    setupChoiceTitle: "OpenAmer Desktop nizhoni' dooleełí",
    setupChoiceDesc:
      "Díí application nihi OpenAmer gateway yee' hane', tʼááh díí computer yóółʼįį́h OpenAmer yá'átʼeehí.",
    connectExistingTitle: "Nihi yílį́ł OpenAmer yee' hane'",
    connectExistingShort: "Nihi yílį́ł yee' hane'",
    connectExistingDesc:
      "Haan daaláádzaadí session token tʼááh browser bee nizhoni' yee' hane' dooleeł. Yiighah yá'átʼeehí ha'át'íísh.",
    installLocalTitle: "OpenAmer yiighah yá'átʼeehí",
    installLocalDesc: "OpenAmer yáá'ánílééh, Python sa'ą́ą́ yę́ę́da' yínííł'į́į́d, backend yáá'ánílééh.",
    localStartUnavailable: "Áá'ánílééh sa'ą́ą́ níz'į́į́dí. OpenAmer Desktop yínííł'į́į́d, yéé' yínítry.",
    remoteSetupTitle: "OpenAmer yę́ę́ją́į́į́ yił'į́į́d",
    remoteSetupDesc: "Deeskwi URL yáá'ánílééh. OpenAmer Desktop yóó' bee yíníí'ł'į́į́d.",
    remoteUrlTitle: 'Deeskwi URL',
    remoteUrlDesc: "OpenAmer deeskwi yá' base URL yíį́į́, remote yóó' https:// yóó' dahólón.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Deeskwi be'eel'ł'án yóó' yíníí'ł'į́į́d...",
    probeError: "OpenAmer deeskwi t'áá yáá'ánílééh nílį́į́díí.",
    identityProvider: "hane' yiidą́ą́h yę́ę́da'",
    authTitle: "Be'eel'ł'án",
    authSignedIn: "Browser yíníí'ł'į́į́ yéé' hólǫ́.",
    connected: "Yiníí'ł'į́į́",
    signIn: "Yíníí'ł'į́į́",
    enterUrlFirst: "Deeskwi URL yáá'ánílééh yę́ę́ yóó'.",
    signInIncomplete: "Yíníí'ł'į́į́ naaltsooz yéé' hólǫ́ be'eel'ł'án yóó' hólǫ́ níz'į́į́dí.",
    tokenTitle: 'Naakidi token',
    tokenDesc: "Remote deeskwi yił `.env` file yił naakidi token yáá'ánílééh.",
    pasteSessionToken: "Naakidi token yáá'ánílééh",
    incompleteSignInTest: "OAuth yił'į́į́dí deeskwi yéé' nitsíníkeesgai, yíníí'ł'į́į́ yę́ę́ yóó'.",
    incompleteTokenTest: 'Naanish ádin tʼááhááź, éí nínáán gateway tʼááhááh nishááł.',
    testConnection: 'Díí bee nishááł',
    applyRemote: 'CICCÉ doo naaltsoos, naaltsoos ádin doo nishááł',
    backToSetup: "Haa'áta' doo naaltsoos",
    failedTitle: "Haa'áta' tʼááháááh doo nitsékeesááh",
    settingUpTitle: 'OpenAmer Agent nitsékeesááh',
    finishingTitle: "Nits'į́į́keesááh",
    failedDesc:
      "Naanish haa'áta' doo nitsékeesááh. DIBE yaa' nínáán, Windows dóó OpenAmer CLI tʼááhááh tʼááhááh yee' nich'ʼįʼ doo nitsékeesááh. OpenAmer tʼááhááh doo nitsékeesááh doo naaltsoos, dóó nitsékeesááh. Nígé dóó tʼááhááh yééhooz'į́į́ ádin, tʼááhááh yééhooz'į́į́ doo yáʼátʼéehgo.",
    activeDesc:
      "Díí naanish nitsékeesááh. OpenAmer installer tʼááhááh tʼááhááh doo yáʼátʼéehgo tʼááhááh ałtso, dóó máʼííshłį́į́ nitsékeesááh. Tʼááhááh tʼááhááh doo nitsékeesááh doo naaltsoos, díí haa'áta' doo nitsékeesááh.",
    fetchingManifest: "Installer manifest gijii'...",
    error: "Díí yii'...",
    hideOutput: "Installer yééhooz'į́į́ baa nitsáhákees",
    showOutput: "Installer yééhooz'į́į́ baa nitsáhkees",
    noOutput: "Yééhooz'į́į́ tʼááhááh doo hólǫ́.",
    cancelling: 'Nááná...',
    cancelInstall: 'Nitsékeesááh nááná',
    transcriptSaved: "Tʼááhááh yééhooz'į́į́ yee' nitsékeesááh",
    copiedOutput: "Da'á...!",
    copyOutput: "Yééhooz'į́į́ da'á...",
    reloadRetry: 'Nááná doo nitsékeesááh, dóó nitsékeesááh',
    unsupportedDesc: platform =>
      `La instalación automatizada del primer inicio aún no está disponible en ${platform}. Abre la Terminal y ejecuta el comando a continuación, luego reinicia esta aplicación. Los inicios posteriores omitirán este paso.`,
    authNeedsOauth: provider => `Inicia sesión con ${provider} antes de probar esta puerta de enlace.`,
    signInWith: provider => `Iniciar sesión con ${provider}`,
    testSucceeded: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ${total} tʼáá áko bee ádaatʼé`,
    currentStage: stage => ` -- ahora: ${stage}`,
    lines: count => `${count} náátsʼíílid${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Baa hózhǫ́ dooleeł OpenAmer Agent doo nínáánáádááh dooleeł.',
    headerDesc: 'Díí model provider bee ályaaígíí yaa chat doo baa hózhǫ́. Łaʼ doo naaltsoos yááł yił baa hózhǫ́.',
    preparingInstall: 'OpenAmer doo baa hózhǫ́ ínáánáádááh. Tʼááł baa bíighah baa yisdánígííł.',
    starting: 'OpenAmer doo baa hózhǫ́…',
    lookingUpProviders: 'Naakidi yinííshjíí hodíílnih…',
    collapse: 'Yááʼ yiʼ doo yił',
    otherProviders: 'Naakidi yinííshjíí tʼááł',
    haveApiKey: 'API kʼeędą́ą́h 1 dahóó',
    chooseLater: 'Naakidi yiníísh yił baa nínaʼínídą́ą́',
    recommended: 'Ałtso yááł',
    connected: 'Bee ályaaígíí',
    featuredPitch: 'Bango 1, 300+ tʼéiyáii naakidi — OpenAmer yooł yę́ę́dą́ą́h yááł naaltso',
    fireworksPitch: 'Naakidi API tʼéiyáii — Fireworks bee ályaaígíí tʼéiyáii naakidi',
    openRouterPitch: 'Kʼeędą́ą́h 1, naakidi naaltsoos — ą́ą́h yááł naaltso',
    apiKeyOptions: {
      fireworks: {
        short: 'Naakidi API tʼéiyáii',
        description: 'Fireworks AI bee ályaaígíí naakidi tʼéiyáii yékéyiiʼii.'
      },
      openrouter: {
        short: 'Kʼeędą́ą́h 1, naakidi naaltsoos',
        description: 'Naakidi naaltsoos 1 kʼeędą́ą́h bee ályaaígíí. Neeʼígíí ałtso yááł naaltso.'
      },
      openai: {
        short: 'GPT óibidizi naakidi',
        description: 'OpenAI naakidi yékéyiiʼii.'
      },
      gemini: {
        short: 'Gemini módel',
        description: "Google Gemini módel yę́ę́dą́ą́ yóó' shigháh."
      },
      xai: {
        short: 'Grok módel',
        description: "xAI Grok módel yę́ę́dą́ą́ yóó' shigháh."
      },
      local: {
        short: 'níį́į́ hólǫ́',
        description:
          "OpenAmer yii dií nitsékeesígíí yóó' naaltsoos yóó' tʼáá ałhąą́ą́ yóó' shigháh (vLLM, llama.cpp, Ollama, dllí)."
      }
    },
    backToSignIn: "Náánááh yá'átʼééh Iínííł",
    getKey: "Naaltsoos yóó' shaghááł",
    replaceCurrent: "Hózhǫ́ yę́ę́dą́ą́ yóó' hólǫ́",
    pasteApiKey: "Naaltsoos yóó' yázhį́",
    localApiKeyPlaceholder:
      "API naaltsoos (níį́į́ yóó' — tʼáá ałhąą́ą́ yóó' yee' naaltsoos yéé' yá'átʼééh tʼáá bąą́ą́ yá'átʼééh)",
    couldNotSave: "Naaltsoos yóó' yá'átʼééh choosh'į́į́ł.",
    connecting: "Hózhǫ́ yóó' nitsékeesígíí",
    update: "Yee' hólǫ́",
    flowSubtitles: {
      pkce: "Yá'átʼééh go browser yóó' nitsékeesígíí, tʼáá yá'átʼééh shigháh",
      device_code: "Browser yóó' baa hane' yóó' nitsékeesígíí — OpenAmer níká anáhóótʼiįįį́",
      external: "Terminal yóó' yá'átʼééh Iínííł, tʼáá shigháh chat yóó' nání"
    },
    signInFailed: "Iínííł choosh'į́į́ł. Tʼáá yá'átʼééh.",
    pickDifferentProvider: "Yá'átʼééh lá'átʼii yee' naaltsoos yóó' hólǫ́",
    authorizeThere: "OpenAmer yóó' tʼáá bąą́ą́ yá'átʼééh hózhǫ́ yóó' hólǫ́.",
    copyAuthCode: 'Authorization code yíníłchʼąął dóó tʼáá yáʼą́ą́h yíníłtʼįįh.',
    pasteAuthCode: 'Authorization code yíníłtʼįįh',
    reopenAuthPage: 'Authorization page ánááʼ yíníłtʼįįh',
    reopenSignInPage: 'Sign-in page ánááʼ yíníłtʼįįh',
    waitingAuthorize: 'Bee eʼelyaa yíníłʼįįhgo nił hahʼííłtą́...',
    signedIn: 'Kʼéédashdááʼ',
    reopenVerification: 'Naʼídíkid naaltsoos kʼéédíníʼá',
    copy: 'Kʼéédiilnish',
    defaultModel: 'Model tʼáá íiyisíí',
    freeTier: 'Tʼáá jiʼí azʼą́ą́',
    pro: 'Yéigo',
    free: 'Tʼáá jiʼí',
    change: 'Łaʼ ádíílnííh',
    startChatting: 'Hágo',
    startingSignIn: provider => `Iniciando sesión en ${provider}...`,
    verifyingCode: provider => `Verificando tu código con ${provider}...`,
    connectedProvider: provider => `${provider} áłah silį́į́ʼ`,
    connectedPicking: provider => `${provider} áłah silį́į́ʼ. Tʼáá ałtso bee daʼííłʼíní naʼídíłkid...`,
    signInWith: provider => `Iniciar sesión con ${provider}`,
    openedBrowser: provider => `Abrimos ${provider} en tu navegador.`,
    autoBrowser: provider =>
      `Abrimos ${provider} en tu navegador. Autoriza OpenAmer allí y te conectarás automáticamente; no es necesario copiar ni pegar nada.`,
    externalPending: provider =>
      `${provider} tʼáá bí CLI bee yízhchį́į́h. Bee naʼalkaahí biyiʼ díí binaʼanishígíí naalnish, éí biniinaa náádááh dóó "Yízhchį́į́ʼ" bíighah:`,
    deviceCodeOpened: provider => `Abrimos ${provider} en tu navegador. Ingresa este código allí:`,
    price: (input, output) => `${input} biih / ${output} chʼį́į́ʼ, Mtok tʼááłáʼí bá`,
    docs: provider => `${provider} binaaltsoos`
  },
  modelPicker: {
    loadFailed: "Módéel ha' shí háádóó éí nitséhéádóó.",
    noAuthenticatedProviders: "Ha'áłáą́ yáajúłba' doo yizh.",
    pro: "Yáát'eeł",
    proNeedsSubscription: "Módéel yáát'eełígíí OpenAmer yá'ą́ą́ bąą́ą́ yáshłéé' doo nitséhéádóó.",
    free: 'Tʼáá háí',
    freeTier: 'Tʼáá háí bąą́ą́',
    priceTitle: "Neel'ín / yá'áóóį́į́ baa hózhǫ́ token yáą́ą́ da",
    wasPrice: "Ha'át'íí",
    title: 'Model łaʼ ádíílnííh',
    current: 'kʼadígíí:',
    unknown: '(doo bééhózin da)',
    search: 'Bee nidaʼałnishii dóó model yiłchxǫ́...',
    noModels: 'Model doo bikʼínízįįʼ da.',
    addProvider: 'Bee nidaʼałnishii łaʼ ádíílnííh'
  },
  modelVisibility: {
    title: 'Módéel',
    search: 'Módéel hanaanishááł',
    noAuthenticatedProviders: "Ha'áłáą́ yáajúłba' doo yizh.",
    addProvider: "Yáajúłba' níílį́į́…"
  },
  shell: {
    windowControls: "Bádą́ą́s yáál'ánígíí",
    paneControls: "Páaneł yáál'ánígíí",
    appControls: "Naanish yáál'ánígíí",
    modelMenu: {
      search: 'Módéel hanaanishááł',
      noModels: 'Módéel doo hashtʼéí yaa.',
      editModels: "Módéel sa' yá'át'ééh…",
      refreshModels: "Módéel háí yá'át'ééh",
      fast: 'Hózhǫ́'
    },
    statusbar: {
      hideTerminal: 'Bééshtłʼóóh yeesʼ…',
      gateway: 'Bá naaltsoos',
      gatewayReady: 'Yáʼátʼéego',
      gatewayNeedsSetup: 'Éí hózhǫ́',
      gatewayChecking: 'Hanyéí',
      gatewayConnecting: 'Hanyéíh',
      gatewayOffline: 'Tʼáá inchʼíyeh',
      gatewayRestarting: 'Hózhǫ́ náánááhásǫ́į́į́…',
      gatewayTitle: 'OpenAmer tʼéiyé bá naaltsoos hólǫ́',
      agents: 'Da éí yáʼátʼéego',
      closeAgents: 'Da éí yáʼátʼéego yeesʼ…',
      openAgents: 'Da éí yáʼátʼéego naaltsoos',
      cron: 'Naanááhásǫ́į́į́',
      openCron: 'Naanááhásǫ́į́į́ daʼínííłkʼi naaltsoos',
      webhooks: 'Webhook hólǫ́',
      openWebhooks: 'Webhook hólǫ́ naaltsoos',
      starmap: 'Hózhǫ́ naaltsoos',
      openStarmap: 'Hózhǫ́ naaltsoos naaltsoos',
      turnRunning: 'Yáʼátʼééh',
      currentTurnElapsed: 'Náánááhásǫ́į́į́ yáʼátʼééh',
      contextUsage: "Ałna'ego yá'át'eehígíí",
      contextUsagePanel: {
        categories: {
          conversation: "Hane' dooleełígíí",
          memory: 'Éí íjinééh',
          rules: "Bee doo yá'át'eehígíí",
          skills: "Naadą́ą́' dooleełígíí",
          subagent_definitions: "Naakidi yá'át'eehígíí",
          system_prompt: "Sistem yá'át'eehígíí",
          tool_definitions: "Bééshtł'óól yá'át'eehígíí",
          mcp: 'MCP'
        },
        empty: "Ałna'ego yá'át'eehígíí t'áá ałtso yę́",
        loading: "Ha'át'íísh yá'át'eehígíí…",
        title: "Ałna'ego yá'át'eehígíí ałtso",
        percentFull: percent => `${percent}% diits'a'`,
        tokenSummary: (used, max) => `${used} / ${max} saad ałts'íísí`
      },
      openContextUsage: "Ałna'ego yá'át'eehígíí yá'át'eehígíí ałtso hodíílnih",
      session: 'Naanish',
      runtimeSessionElapsed: "Naanish táá yá'át'eehígíí",
      yoloOn:
        "YOLO on — ba' hane' doo yá'át'eehígíí bee haz'ą́ą́í dooleełígíí. Díísh yá'át'eehígíí hodíílnih. Shift+click naanish ałtso hólǫ́.",
      yoloOff:
        "YOLO off — díísh yá'át'eehígíí ba' hane' doo yá'át'eehígíí bee haz'ą́ą́í dooleełígíí. Shift+click naanish ałtso hólǫ́.",
      modelNone: "T'áá ałtso yę́",
      noModel: "Naadą́ą́'íígíí t'áá ałtso yę́",
      switchModel: "Naadą́ą́'íígíí hólǫ́",
      openModelPicker: 'Abrir selector de modelos',
      modelPinned: 'fijado por ti; los nuevos chats usarán este en lugar del predeterminado de Configuración',
      unknown: 'Doo bééhózin da',
      restart: 'Náádiilzhish',
      update: 'Nááʼneʼ',
      updateInProgress: 'Nááʼneʼ yileeh',
      closeCommandCenter: 'Bee Ádadíʼdiilnííł Bikʼiizhnííʼ yíníłchʼąął',
      openCommandCenter: 'Bee Ádadíʼdiilnííł Bikʼiizhnííʼ yíníłtʼįįh',
      showTerminal: 'Bichʼįʼ naʼanish yidíníłʼįįh',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ${branch} tʼáá áko`,
      desktopVersion: version => `OpenAmer bikááʼ dah naaznilí bee naalnish łahgo átʼé ${version}`,
      backendVersion: version => `Bikééʼdi naalnishígíí łahgo átʼé ${version}`,
      clientLabel: version => `cliente v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remoto: ${host}`,
      connectionCloud: host => `Nube: ${host}`,
      connectionCloudTooltip: host => `Conectado a OpenAmer Cloud en ${host} · haz clic para gestionar`,
      connectionSshTooltip: host => `Conectado vía SSH a ${host} · haz clic para gestionar`,
      connectionRemoteTooltip: host => `Conectado al backend remoto ${host} · haz clic para gestionar`,
      backendLabel: version => `Bikééʼdi naalnishígíí łahgo átʼé ${version}`,
      commit: sha => `Bee haz'ą́ ${sha}`,
      branch: branch => `rama ${branch}`,
      subagents: count => `${count} áka aná'álwo'í yázhí${count === 1 ? '' : 's'}`,
      failed: count => `${count} doo yá'át'ééh da`,
      running: count => `${count} naalnish`,
      modelTitle: (provider, model) => `Bee na'nitiní · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      options: 'Tʼáá ałʼąą átʼé',
      thinking: 'Nitsáhákees',
      fast: 'Chʼééh',
      effort: 'Ííshją́ą́',
      minimal: 'Tʼáá íiyisíí áłtsʼíísí',
      low: 'Ałtsʼíísí',
      medium: 'Ałnííʼ',
      high: 'Yáʼííʼá',
      xhigh: 'Tʼóó yáʼííʼá',
      max: 'Tʼáá ałtso',
      ultra: 'Tʼáá íiyisíí',
      updateFailed: 'Model tʼáá ałʼąą átʼéego hazhóóʼ ádzaa doo áłtséédzį́į́ da',
      fastFailed: 'Chʼééhgo bee nidaʼałkaah hazhóóʼ ádzaa doo áłtséédzį́į́ da',
      noOptions: 'Díí model bá doo łaʼ áʼą́ą́ da.'
    },
    gatewayMenu: {
      gateway: 'Chʼéʼétiin',
      connected: 'Kʼéédíʼą́',
      connecting: 'Kʼéédiʼą́ągo',
      offline: 'Doo kʼéédiʼą́ą da',
      inferenceReady: 'Bee nidaʼałkaah kʼad bee hooʼá',
      inferenceNotReady: 'Bee nidaʼałkaah doo bee hooʼáa da',
      checkingInference: 'Bee nidaʼałkaah íníłʼįįh',
      messagingPlatforms: 'Haneʼ bá dah naaznilígíí',
      disconnected: 'Doo yił naʼáhootʼįįh da',
      openSystem: 'Naʼanish naaltsoos kʼéédíníʼá',
      recentActivity: 'Kʼad nástʼą́ą́dą́ą́ʼ áłʼįįh',
      viewAllLogs: 'Tʼáá ałtso naaltsoos yíníłʼį́į́h â†’',
      connection: label => `Conexión: ${label}`
    },
    approvalMode: {
      title: 'Bee ádíílį́į́gi átʼé',
      manual: 'Bílaʼ bee',
      manualDescription: 'Bee ádíílį́į́go áʼádaatʼéhígíí tʼáá íídą́ą́ʼ naʼídíłkid',
      smart: 'Hódzą́',
      smartDescription: 'Áʼádaatʼéhígíí tʼáá ákótʼéejįʼ baa nitsékeesgo, tʼáá hazhóóʼó naʼídíłkid',
      off: 'Tʼáá ádin',
      offDescription: 'Bee ádíílį́į́ bínaʼídíłkid tʼáá ádin naʼanish',
      ariaLabel: mode => `Modo de aprobación: ${mode}`
    }
  },
  rightSidebar: {
    aria: 'Barra lateral derecha',
    panelsAria: 'Paneles de la barra lateral derecha',
    files: 'Sistema de archivos',
    terminal: 'Béésh bizaad bee naʼanishí',
    noFolderSelected: 'Ninguna carpeta seleccionada',
    changeCwdTitle: 'Cambiar directorio de trabajo',
    remotePickerTitle: 'Elegir carpeta remota',
    remotePickerDescription: 'Explora las carpetas en el backend conectado.',
    remotePickerSelect: 'Seleccionar carpeta',
    openFolder: 'Abrir carpeta',
    refreshTree: 'Actualizar árbol',
    collapseAll: 'Contraer todas las carpetas',
    previewUnavailable: 'Previsualización no disponible',
    noProjectTitle: 'Sin proyecto',
    noProjectBody: 'Abre un proyecto para explorar sus archivos y revisar los cambios.',
    noProjectOpen: 'Ningún proyecto abierto',
    noDiffs: 'Sin diferencias',
    unreadableTitle: 'Ilegible',
    emptyTitle: "Khíí'",
    emptyBody: "Nitséhéí'a' khíí'.",
    treeErrorTitle: 'Naaltsoos yiłmééł.',
    treeErrorBody: "Nitséhéí'a' naaltsoos yiłmééł.",
    tryAgain: 'Tʼááʼgóóh bíníká anááwóó.',
    loadingTree: "Nitséhéí'a' naaltsoos dééhłį́ģ.",
    loadingFiles: "Nitséhéí'a'łʼóóh dééhłį́ģ.",
    terminalHide: "Yee' bibeehaz'áan yiʼánídííł.",
    terminalsAria: "Yee' bibeehaz'áanłʼóóh",
    terminalNew: "Tʼááʼgóóh yee' bibeehaz'áan",
    terminalCloseOthers: 'Tʼááʼgóóh yááʼ yishłį́ģ',
    terminalCloseAll: 'Tʼááʼgóóh yishłį́ģ',
    addToChat: "Dootł'aałí yił nił ádeiłį́ģ",
    folderTip: cwd => `${cwd} — naaltsoos biyiʼ dah siʼání áłah áshłééh biniiyé bikʼi diilʼá`,
    couldNotPreview: path => `No se pudo previsualizar ${path}`,
    unreadableBody: error => `No se pudo leer esta carpeta (${error}).`
  },
  preview: {
    tab: 'Baá',
    closeOthers: 'Tʼááʼgóóh yááʼ yishłį́ģ',
    closeToRight: 'Ā́ą́ʼ éíyáłʼóóh yishłį́ģ',
    closeAll: 'Tʼááʼgóóh yishłį́ģ',
    closePane: 'Baá yiishtłį́ģ',
    loading: 'Baá yoołáál.',
    unavailable: 'Baá tʼááʼgóóh.',
    web: {
      tryAgain: "Bikéyah bits'ąąs",
      restarting: "OpenAmer t'áábeenííh...",
      askRestart: "OpenAmer hólǫ́ naabeeh nína t'áábeenííh bee haz'ąą hólǫ́.",
      restartingTitle: "Naabeeh nína náánáła' t'áábeenííh bee haz'ąą",
      restartingMessage: "OpenAmer t'áábeenííh bee haz'ąą. Náánáła' kónsóól éí nisin.",
      restartFailed: "Naabeeh nína t'ąąbeenííh haz'ąą níkéyah",
      hideConsole: "Náánáła' kónsóól naaltsooz",
      showConsole: "Náánáła' kónsóól anaaltsooz",
      hideDevTools: "Náánáła' DevTools naaltsooz",
      openDevTools: "Náánáła' DevTools daééh",
      unknownError: "Náánáła' t'áábeenííh haz'ąą níkéyah",
      restartedTitle: "Naabeeh nína t'áábeenííh bee haz'ąą",
      reloadingNow: "Náánáła' bee nitsínííh.",
      restartFailedTitle: "Náánáła' t'ąąbeenííh haz'ąą níkéyah",
      restartFailedMessage: "OpenAmer naabeeh nína t'ąąbeenííh haz'ąą níkéyah.",
      stillWorking:
        "OpenAmer t'áábeenííh bee haz'ąą, dóó t'áábeenííh haz'ąą nínáánáła' yéí' yet. Naabeeh nína naaltso' t'áábeenííh bee haz'ąą naaltso' yęędą́ą́ yííníłt'įį.",
      workspaceReloading: "Iínáhí náánáła' bits'ąą, náánáła' bee nitsínííh",
      moduleMimeDescription:
        "Module scripts MIME type nínózin bee nitsíníkees. Díí éí sa' naaltso' file naabeeh nína Vite/React app nitsíníkees, naaltso' éí project dev server níkéyah.",
      unreachableDescription: "Náánáła' page hólǫ́ nishínílį́.",
      fallbackTitle: "Náánáła'",
      appFailedToBoot: 'Áłtségo nánílʼį́ béésh bee naʼanish doo yichįįh da',
      serverNotFound: 'Béésh bee naʼanish doo hólǫ́ǫ da',
      failedToLoad: 'Áłtségo nánílʼį́ doo yidiiłkaad da',
      lookingRestart: taskId => `OpenAmer está buscando un servidor de previsualización para reiniciar (${taskId})`,
      startRestartFailed: message => `No se pudo iniciar el reinicio del servidor: ${message}`,
      finishedRestarting: message =>
        `OpenAmer terminó de reiniciar el servidor de previsualización${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Error al reiniciar el servidor: ${message}`,
      fileChanged: url => `Naaltsoos áłtsé ánálnééh, áłtsé yitʼínígíí náánáʼídlééh: ${url}`,
      filesChanged: (count, url) => `${count} naaltsoos áłtsé ánálnééh, áłtsé yitʼínígíí náánáʼídlééh: ${url}`,
      watchFailed: message => `Áłtsé yitʼínígíí binaaltsoos doo nídiilyé da: ${message}`,
      loadFailedConsole: (code, message) => `Doo bee haz'ą́ą da${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Dá'ííníłta' ${url}`
    },
    overwrite: 'Bikááʼ ádíílį́į́',
    discardReload: 'Kʼéédidlééh dóó nínáádííł',
    console: {
      deselect: 'Beehazʼą́ doo hazʼą́ą́ da',
      select: 'Beehazʼą́ hazʼą́ą́ʼ',
      copyFailed: 'Bee haneʼ bítʼą́ą́ʼ doo bikʼeh hólǫ́ǫ da',
      copyEntry: 'Díí beehazʼą́ bítʼą́ą́ʼ',
      sendEntry: 'Díí beehazʼą́ saad bee yátiʼgo yíníłʼį́',
      resize: 'Áłtségo nánílʼį́ bee haneʼ nineezgo ádíílį́į́',
      title: 'Áłtségo nánílʼį́ bee haneʼ',
      sendToChat: 'Saad bee yátiʼgo yíníłʼį́',
      copySelected: 'Beehazʼą́ bee achʼįʼ bítʼą́ą́ʼ',
      copyAll: 'Tʼáá áłahjįʼ bee achʼįʼ bítʼą́ą́ʼ',
      copy: 'Bítʼą́ą́ʼ',
      clear: 'Yééʼádin',
      empty: 'Bee haneʼ tʼah doo hólǫ́ǫ da.',
      promptHeader: 'Áłtségo nánílʼį́ bee haneʼ:',
      sentTitle: 'Saad bee yátiʼjígo yíníłʼį́',
      messages: count => `${count} bee iiná bíká anáwoʼígíí bichʼįʼ haneʼ`,
      selected: count => `${count} bá naháłʼą́`,
      sentMessage: count =>
        `${count} naaltsoos biyiʼ naaltsoos${count === 1 ? 'y' : 'ies'} áłah aneʼígíí biyiʼ haʼníłtą́`
    },
    opening: 'Yíníłtʼįįh...',
    hide: 'Yíníłchʼąął',
    openPreview: 'Tʼáá íídą́ą́ʼ yíníłtʼįįh',
    openInBrowser: 'Naʼídíkidii biiʼ yíníłtʼįįh',
    linkHint: 'âŒ˜/Ctrl-click — tsʼą́ą́ʼ yíníłʼį́į́hii pane',
    sourceLineTitle: 'Bídílnihgo tʼáá łahdóó ádíílį́ Â· Shift-click bee nineez ádíílį́ Â· composer baa niníłʼaah',
    source: 'HAZʼĄ́Ą́ʼ',
    renderedPreview: 'TSʼĄ́Ą́ʼ YÍNÍŁʼĮ́Į́H',
    diff: 'ŁAHGO ÁDZAA',
    unknownSize: 'Bee áníłtso doo bíhózin da',
    binaryTitle: 'Díí éí binary file nahalin',
    largeTitle: 'Díí file tʼóó áníłtso',
    previewAnyway: 'Kótʼé ndi tsʼą́ą́ʼ yíníłʼį́į́h',
    truncated: '512 KB bíniʼdzą́ą́ yíníłʼį́į́h.',
    noInlineTitle: 'Inline preview ádin',
    edit: 'Łahgo ádíílį́',
    editing: 'Łahgo ádilʼį́',
    unsavedChanges: 'Łahgo ádzaa doo yisdaʼołtą́ą da',
    diskChangedTitle: 'File disk tʼą́ą́ʼ łahgo ádzaa',
    diskChangedBody:
      'Díí file yíníʼį́į́dą́ą́ʼ łahgo ádzaa. Ní version bee áłtsé ádíílį́, doodaiiʼ łahgo ádzaa yę́ę haʼníłtą́ągo hashtʼe yíníłʼį́į́h?',
    closeTab: label => `Cerrar ${label}`,
    binaryBody: label => `La previsualización de ${label} puede mostrar texto ilegible.`,
    largeBody: (label, size) => `${label} éí ${size} átʼé. OpenAmer tʼáá áłtsé 512 KB íiyisíí haidééłtį́.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} tʼáá ájíkʼe dólééłgo bee nahaneʼígíí biyiʼ haʼnílʼį́į́h.`,
    saveFailed: message => `No se pudo guardar: ${message}`
  },
  zones: {
    showHeader: 'Bá háí ałhaʼde',
    hideHeader: 'Bá háí yázhłʼį́į́h',
    minimize: 'Hú naał ályaa',
    restore: 'Hú naał ádin',
    closeRunningTitle: 'Tááłáʼdei yázhłʼį́į́h?',
    closeRunningBody:
      'Díí tʼéiyá háííł neʼą́ą́h (tʼáadoo nínídzin éí doo nitsékees). Tááłáʼdei yázhłʼį́į́gííł éí nihoł yíníłʼį́dóó — naalnishííłʼģo yááłtʼééh, hólǫ́ hólǫ́ éí níĭ́į́į́h.',
    closeRunningConfirm: 'Tááłáʼdei yázhłʼį́į́h',
    closeOthers: 'Ótheł yázhłʼį́į́h',
    closeToRight: 'Yá yázhłʼį́į́h',
    closeAll: 'Tááłáʼdei ałhąą́ yázhłʼį́į́h',
    newSessionTab: 'Naalnishííłʼģo tááłáʼdei yęędą́ą́į́į́',
    dirUp: 'Yaa',
    dirDown: 'Hąą́',
    dirLeft: 'Din',
    dirRight: 'Yá',
    pluginDisabledBody: 'Hólǫ́ yeeʼ ánádeiį́į́h: Náánáłaʼą́ → Plugins.',
    editTitle: 'Behóóh',
    editHint:
      'Behóóh ałhąą́ yę́ę́daʼáą́ą́ą́, tʼááh tʼááh hólǫ́ n-daʼą́ą́ą́ nitsáhákees yááh nanááh. Naanish tʼááh n-daʼą́ą́ą́ ałhaʼde.',
    reset: 'Yę́ę́daʼáą́ą́ą́',
    templates: 'Móóval',
    custom: 'Íńíl',
    newGridLayout: "Kéyah yá'átʼéego yá'áhí",
    saveCurrentAs: "Dííḵ éí t'áá ṣe' yá'áhí yá'átʼéego",
    nameLayoutPlaceholder: "T'áá ṣe' yá'áhí yá'átʼéego…",
    zoneEditorTitle: "Ałníi'gi ḻe'elnih",
    editorHintPre: "Dooleeł yá'áhí yę́ę́į́ ·",
    editorHintPost: "Naaltsoh yá'áhí · ałníi'gi bee naaltsoh doo bee nidaazááh · yá'áhí bee naaltsoh doo bee yá'áhí",
    templateColumns: "Yá'áhí naanabánáshí",
    templateRows: "Yá'áhí naaltsoh",
    templateGrid: "Yá'átʼéego",
    templatePriority: 'Ííshjání',
    saveApply: 'Dííḵ & yooł',
    notExpressible: "T'áá ṣe' yá'áhí t'áá nidaazááh — yá'áhí nidaal ályaa yá'átʼéego ha'í",
    split: dir => `Ałch'į́' níłtį́ ${dir}`,
    move: dir => `Áníłtį́ ${dir}`,
    pluginDisabled: pluginId => `Bee áka'anída'awo'í "${pluginId}" doo naalnish da`,
    missingPane: paneId => `Tsésǫ' t'áádoo le'é: ${paneId}`,
    deletePreset: name => `Ádą́ą́' yilyį́į́h ${name}`,
    zoneTag: index => `Kéyah ${index}`,
    mergeZones: count => `${count} kéyah ałná'ázníl`,
    customZoneName: count => `T'áá ní nitsáhákeesgo ${count} kéyah`,
    layoutNamePlaceholder: fallback => `Bee áná'ál'į́ bizhi' (${fallback})`,
    zoneCount: count => `${count} kéyah`
  },
  assistant: {
    thread: {
      loadingSession: "Naaltsoos yá'átʼéego",
      showEarlier: "Díí saad yá'áhí yaa'",
      loadingResponse: "OpenAmer t'áá ṣe' yá'áhí yá'átʼéego",
      thinking: 'Ííshjání',
      copy: 'Naalʼą́ą́h',
      refresh: "T'áá ṣe' yá'átʼéego",
      moreActions: "Díí táá bí yá'áhí",
      branchNewChat: 'Yę́ą́ą́ łaʼą́ą́ yáʼátʼéego',
      dismissError: 'Ntsáháházání hózhǫ́ yáʼátʼéego',
      readAloudFailed: 'Níłį́į́go nishíníl',
      preparingAudio: 'Dzin nágizííł...',
      stopReading: 'Níłį́į́go tʼáá yáʼátʼéego',
      readAloud: 'Níłį́į́go',
      editMessage: 'Tsin naaltsoos ályaa',
      expandMessage: 'Tsin naaltsoos yáʼátʼéego',
      scrollToBottom: 'Dinéí béésh nitsáhákees',
      stop: 'Tʼáá yáʼátʼéego',
      restorePrevious: 'Tsélaʼ yéém naaltsoos yę́ę́ę́ą́ą́ yéém náánááh',
      restoreCheckpoint: 'Tsélaʼ yéém naaltsoos náánááh',
      restoreFromHere: "Tsélaʼ yéém naaltsoos náánááh — dííts'inááh díí bikááʼ",
      restoreTitle: 'Tsélaʼ yéém naaltsoos dííníiltsoh?',
      restoreBody:
        "Díí tsélaʼ yéém naaltsoos yę́ę́ę́ą́ą́ yéém tʼáá yáʼátʼéego, dóó díí tsélaʼ yéém naaltsoos dííts'inááh díí bikááʼ.",
      restoreConfirm: "Náánááh dóó dííts'inááh",
      restoreNext: 'Tsélaʼ yéém naaltsoos yę́ę́ę́ą́ą́ yéém náánááh',
      goForward: 'Yáʼálcá yáʼátʼéego',
      sendEdited: 'Ninaaltsoos yáʼáłaʼ',
      attachingFile: 'Ałhą́ą́ yíkááʼ…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Díí jį́, ${time}`,
      yesterday: time => `Adą́ą́dą́ą́, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer bá naaltsoos éí bibee',
      sendFailed: "Yá'átʼééhgo nichʼįʼ yázhį́į́d dooleeł",
      run: 'Dííshį́į́ł',
      command: 'Naaltsoos',
      moreOptions: "Yá'átʼééhgo bá haz'ą́ą́ hólǫ́",
      allowSession: 'Tʼáá késí bee ályaał',
      alwaysAllowMenu: 'Hózin bee ályaał…',
      jumpToApproval: "Yá'átʼééh yéé' nił dają́į́į́d",
      reject: 'Doo ályaał da',
      alwaysTitle: 'Tʼáá naaltsoos hózin bee ályaał?',
      alwaysAllow: 'Hózin bee ályaał',
      alwaysDescription: pattern =>
        `Díí “${pattern}” bee hazʼánígíí tʼáá ákótʼéego bee iiyisí bee nahazʼání biyiʼ dah naalzheeh (~/.openamer/config.yaml). OpenAmer díí nítʼééʼgo ánálnishígíí bá doo náádííłkid da — díí naanishdi dóó tʼáá ałahjįʼ naanishdi.`
    },
    clarify: {
      notReady: 'Naaltsoos yííshjání lá ákótʼéego',
      gatewayDisconnected: 'OpenAmer bá naaltsoos éí bibee',
      sendFailed: 'Naaltsoos nichʼįʼ yázhį́į́d dooleeł',
      loadingQuestion: "Naaltsoos yá'áádááh…",
      other: 'Eile (níínóó ádoolnííł)',
      placeholder: 'Níínóó ádoolnííł…',
      skip: 'Biláádaal',
      skipped: 'Biláádaal da',
      continueLabel: 'Neenáádááh',
      lateAnswerTip: 'Díí yá–áhoot’ííłko’ dooleełííl',
      lateAnswerHint: 'Díí naaltsoos t’áá ałhąą naadą́ą́hó. Ła’ choo’ígííłko’ dooleełííl.',
      lateAnswer: (question, choice) => `“${question}” biniiyé — shínaʼałkaʼígíí: ${choice}`
    },
    tool: {
      code: 'Kóódę',
      copyCode: 'Kóódę cóóhó',
      renderingImage: 'T’áá táááhí nítį́į́jį́',
      copyOutput: 'Néé’ nitsáhá cóóhó',
      copyCommand: 'Naaltsoos cóóhó',
      copyContent: 'Nitsáhá cóóhó',
      copyUrl: 'URL cóóhó',
      copyResults: 'Nits’áháshígííł cóóhó',
      copyQuery: 'Naaltsoos cóóhó',
      copyFile: 'Bééhózną́ą́h cóóhó',
      copyPath: 'Bééhózną́ą́h yá bighan cóóhó',
      outputAlt: 'Naa’nilwiidígííł nitsáhá cóóhó',
      rawResponse: 'Jają́’ nitsáhá cóóhó',
      copyActivity: 'Díí binaaltsoos cóóhó',
      recoveredOne: '1 t’áá ninaaltsoosígííł haz’ą́ą́ yá dooleełííł',
      failedOne: '1 t’áá ninaaltsoosígííł',
      statusRunning: 'Yá ninaaltsoos',
      statusError: 'Naa’ yá’át’éehí nítį́į́j',
      titles: {
        browser_fill: {
          pendingAction: "Iłba'ł",
          done: "Hólǫ́ yá'áł ályaa",
          pending: "Hólǫ́ yá'áł ályaa"
        },
        browser_navigate: {
          done: "Saad yił'ąą'",
          pending: "Saad haa'ł'ąą'",
          pendingAction: "Haa'ł'ąą'"
        },
        browser_snapshot: {
          done: "Saad naaltsoos yi'iił",
          pending: "Saad naaltsoos i'iił",
          pendingAction: "I'iił"
        },
        browser_take_screenshot: {
          done: "Naaltsoos yi'iił",
          pending: "Naaltsoos i'iił",
          pendingAction: "I'iił"
        },
        browser_type: {
          done: "Saad yi'ł'įį",
          pending: "Saad i'ł'įį",
          pendingAction: "I'ł'įį"
        },
        clarify: {
          done: "Níłqa' yi'askíí",
          pending: "Níłqa' i'askíí",
          pendingAction: "Níłqa' i'askíí"
        },
        cronjob: {
          done: 'Krón wáyo',
          pending: "Krón wáyo haa'ł'ąą'",
          pendingAction: "Haa'ł'ąą'"
        },
        edit_file: {
          done: 'Béésh yiitsékees',
          pending: "Náaltsoos ádeił'į́į́",
          pendingAction: "Ádeił'į́į́"
        },
        browser_click: {
          done: "Naaltsoos hózhǫ́ dootł'izhii",
          pending: "Naaltsoos hózhǫ́ dootł'izhii",
          pendingAction: "Dootł'izhii"
        },
        execute_code: {
          done: 'Kóód bee ályaa',
          pending: "Sa'áł'į́",
          pendingAction: "Sa'áł'į́"
        },
        image_generate: {
          done: 'Niho bee wááshindóó ályaa',
          pending: "Niho bee wááshindóó ádeił'į́į́",
          pendingAction: "Wááshindóó ádeił'į́į́"
        },
        list_files: {
          done: "Naaltsoos bee íníł'į́į́",
          pending: "Naaltsoos bee íníł'į́",
          pendingAction: "Íníł'į́"
        },
        patch: {
          done: "Naaltsoos bee yá'áł'áádóó ályaa",
          pending: "Naaltsoos bee yá'áł'áádóó ádeił'į́į́",
          pendingAction: "Yá'áł'áádóó ádeił'į́į́"
        },
        read_file: {
          done: 'Naaltsoos bee yáá?áál',
          pending: "Naaltsoos bee yáá?áál ádeił'į́į́",
          pendingAction: "Yáá?áál ádeił'į́į́"
        },
        search_files: {
          done: 'Naaltsoos bee nishíníl',
          pending: "Naaltsoos bee nishíníl ádeił'į́į́",
          pendingAction: "Nishíníl ádeił'į́į́"
        },
        session_search_recall: {
          done: "Naaltsoh haz'ánígíí haneʼ yę́ę́",
          pending: "Naaltsoh haz'ánígíí haneʼ yi-da...",
          pendingAction: 'Haneʼ yi-da...'
        },
        terminal: {
          done: 'Naaltsoh yiłtsoo yę́ę́',
          pending: 'Naaltsoh yiłtsoo yi-da...',
          pendingAction: 'Yi-da...'
        },
        todo: {
          done: "Baá haneʼ doo nitsíníkees yiłta' yę́ę́",
          pending: "Baá haneʼ doo nitsíníkees yiłta' yi-da...",
          pendingAction: "Yiłta' yi-da..."
        },
        vision_analyze: {
          done: "Dzoł yiłta' yę́ę́",
          pending: "Dzoł yiłta' yi-da...",
          pendingAction: "Yiłta' yi-da..."
        },
        web_extract: {
          done: "Naaltsoh yéé' yóóʼ yę́ę́",
          pending: "Naaltsoh yéé' yóóʼ yi-da...",
          pendingAction: 'Yóóʼ yi-da...'
        },
        web_search: {
          done: 'Yá naaltsoh haneʼ yę́ę́',
          pending: 'Yá naaltsoh haneʼ yi-da...',
          pendingAction: 'Haneʼ yi-da...'
        },
        write_file: {
          done: "Yá naaltsoh yiłta' yę́ę́",
          pending: "Yá naaltsoh yiłta' yi-da...",
          pendingAction: "Edítááłł'į́"
        }
      },
      statusRecovered: 'Nááhózhǫ́',
      statusDone: "Yá'átʼééh",
      actions: {
        read: 'Nahás',
        reading: 'Nahás',
        opened: 'Náánááh',
        opening: 'Náánááh',
        failedToOpen: 'Náánááh doo nitsáákees',
        searched: 'Hózhǫ́',
        searching: 'Hózhǫ́',
        ran: 'Daalyaah',
        running: 'Daalyaa',
        ranCode: "Bąąh yá'áł daalyaah",
        runningCode: "Bąąh yá'áł"
      },
      prefixes: {
        browser: "Naaltsoos yá'áł",
        web: 'Naaltsoos'
      },
      recoveredMany: count => `${count} naanish doo yáʼátʼéeh da silį́į́ʼgo náásgóó dah siʼą́`,
      failedMany: count => `${count} naanish doo yáʼátʼéeh da`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} daʼáníłį́`,
        runningTool: action => `${action.toLowerCase()} daʼáníłį́`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway bąąh connéectédo',
    sudoSendFailed: 'Sudo pasword bąąh nitsékees',
    secretSendFailed: 'Naaltsoos bąąh nitsékees',
    sudoTitle: "Baa ájít'į́ pasword",
    sudoDesc:
      "OpenAmer nikéyah yá'átʼééhka' sudo pasword bąąh yooł yóot'į́. Nitsékees níká bibeehazʼáanii nooká góne' éí.",
    sudoPlaceholder: 'Sudo pasword',
    secretTitle: 'Naaltsoos ałtso yázhį́',
    secretDesc: "OpenAmer nikéyah naaltsoos bąąh yooł yóot'į́.",
    secretPlaceholder: "Naaltsoos yá'átʼééhka'"
  },
  desktop: {
    audioReadFailed: 'Yázhį́ audio bąąh nitsáhkaʼ',
    sessionUnavailable: 'Session bąąh níká anáhwo',
    createSessionFailed: 'Session bąąh nitsáhákees',
    promptFailed: 'Prompt bąąh níká anáhwo',
    providerCredentialRequired: 'Baa hólǫ́ baa nitsáhákeed bąąh yooł ályaa níká first message nínáánááh.',
    emptySlashCommand: 'Slash command bąąh nitsáhákees',
    desktopCommands: 'Desktop naaltsoos',
    yoloArmed: "YOLO yee' nił dóół'į́į́",
    yoloOff: 'YOLO nitsáhákees',
    yoloTitle: 'YOLO naaltsoos',
    yoloToggleFailed: 'YOLO hózhǫ́ nílį́į́',
    unknownProfile: 'Bééhóziní profáil',
    setProfileFailed: "Profáil da'áhí nílį́į́",
    sttDisabled: 'Saad yiní ndzí nookał naaltsoos hózhǫ́.',
    stopFailed: 'Naadááh nílį́į́',
    regenerateFailed: "Nidaa'áádááh nílį́į́",
    editFailed: 'Nitsékees nílį́į́',
    resumeFailed: "Káá' ákót'éego nílį́į́",
    resumeStrandedTitle: "Naaltsoos yíí' naalnish nílį́į́",
    resumeStrandedBody:
      "Naaltsoos yíí' nichʼiʼ naalnish nílį́į́, dóó nidaa'áádááh da'áhóóhóóó. Ha'átʼíí gateway nidaazhdlaʼ yee' nił t'áá ałtso yíníłta' doolee, dóó káá' ákót'éego.",
    resumeRetry: "Káá' ákót'éego",
    nothingToBranch: 'Yę́ę́dą́ą́ doolee',
    branchNeedsChat: "Naaltsoos káá' ákót'éego doolee yę́ę́dą́ą́ doo nitsinnish.",
    sessionBusy: 'Naaltsoos hózhǫ́',
    branchStopCurrent: "Yá'átʼéehgo yíí' naadááh doolee, naaltsoos yę́ę́dą́ą́ doo nitsinnish.",
    branchNoText: "Yóó' bąąh yę́ę́dą́ą́ doolee.",
    branchFailed: 'Yę́ę́dą́ą́ nílį́į́',
    deleteFailed: 'Naabeeł nílį́į́',
    archived: 'Naaltsoos hózhǫ́',
    archiveFailed: 'Naaltsoos hózhǫ́ nílį́į́',
    noClipboardImage: 'Clipboard kʼéí yééʼé nihił éíyá',
    clipboardPasteFailed: 'Clipboard paste nihił éíyá',
    dropFiles: 'Beehazʼáánígíí dafiles',
    handoff: {
      pickPlatform: 'Niłjįʼ yeeʼ níkání',
      timedOut: 'Gateway di níkání ałhąą́ą́h daatsʼł? `openamer gateway` di níkání?',
      success: platform => `${platform} bichʼįʼ naʼanish bee nayiisiiʼ. Tʼáá hádą́ą́ʼ shį́į́ díídi éí ánáánáánish.`,
      systemNote: platform => `↻ ${platform} bichʼįʼ naʼanish bee nayiisiiʼ — tʼáá hádą́ą́ʼ shį́į́ díídi éí ánáánáánish.`,
      failed: error => `Naʼanish bee ánáʼálwoʼígíí doo ayóóʼátʼée da: ${error}`
    },
    cwdChangeFailed: 'Níłį́įhgo nináhbaλaʼí níká anáhwoʼ',
    cwdStagedTitle: 'Níłį́įhgo nináhbaλaʼí yáʼátʼį́įh',
    cwdStagedMessage:
      'Dayééł backend tʼáá ałtsoní ą́ą́h dooleełí, jizh ą́ą́h bíká nitsékeesigo níłį́įhgo nináhbaλaʼí ą́ą́h dooleełí.',
    modelSwitchFailed: 'Ałnáʼázlaʼí níká anáhwoʼ',
    sessionExported: 'Jizh níká adoolwoł',
    sessionExportFailed: 'Jizh adoolwoł níká anáhwoʼ',
    imageSaved: 'Tʼáá ałtsoní baa nitsékees',
    downloadStarted: "Doo bá naad'áád",
    restartToUseSaveImage: 'Tʼáá ałtsoní baa nitsékees yoolyoolí `OpenAmer` dayééł tʼáá ałtsoní ą́ą́h dooleełí.',
    restartToSaveImages: 'Tʼáá ałtsówa baa nitsékees yoolyoolí `OpenAmer` dayééł tʼáá ałtsoní ą́ą́h dooleełí.',
    imageDownloadFailed: "Tʼáá ałtsoní naad'áád níká anáhwoʼ",
    openImage: 'Tʼáá ałtsoní hodííłtsééh',
    downloadImage: "Tʼáá ałtsoní naad'áád",
    savingImage: 'Tʼáá ałtsoní baa nitsékees',
    imagePreviewFailed: 'Tʼáá ałtsoní baa hane níká anáhwoʼ',
    imageAttach: 'Tʼáá ałtsoní hólǫ́',
    imageWriteFailed: 'Tʼáá ałtsoní naaltsoos yá hólǫ́ níká anáhwoʼ.',
    imageAttachFailed: 'Tʼáá ałtsoní hólǫ́ níká anáhwoʼ',
    attachImages: 'Tʼáá ałtsoní hólǫ́',
    clipboard: 'Tʼáá ałtsoní naaltsoos yá hólǫ́',
    skillCommandsAvailable: count => `${count} bee áká anílwoʼígíí béésh bąąh naʼanish bee ádeestłʼį́į́ʼígíí hólǫ́.`,
    warningLine: message => `Hóshį́į́ʼ: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kʼad naʼanishígíí biniiyé`,
    profileStatus: current =>
      `Naaltsoos: ${current}. /profile <azhiʼ> éí doodago "Yáłtiʼ dah naatʼaʼí" bichʼįʼ naazhjaaʼígíí bee naaltsoos łahgo átʼéego yáłtiʼ dah naatʼą́.`,
    noProfileNamed: (target, available) => `"${target}" yóóʼ łáʼátʼééh naaltsoos ázhííʼígíí. Áádóó hólǫ́: ${available}`,
    newChatsProfile: name => `Yáłtiʼ dah naatʼaʼígíí éí naaltsoos ${name} bee naʼanish dooleeł.`,
    branchTitle: n => `Tʼáá áłahjįʼ akʼedaʼashchínígíí: Áłtsé ánáʼálwoʼígíí #${n}`
  },
  errors: {
    genericFailure: 'Łaʼ éíyá daatsʼł',
    boundaryTitle: 'Naanabeehó bikʼeʼ daatsʼł',
    boundaryDesc: 'Naanabeehó yeeʼ nihił éíyá ádoolnííł; chats(settings) nihił éíyá náánáádleeh.',
    reloadWindow: 'Naanabeehó yę́ę́dą́ą́į́į́ł',
    openLogs: 'Logs daʼį́į́ł'
  },
  ui: {
    search: {
      clear: 'Search tʼáá ałhąą́ą́h'
    },
    pagination: {
      label: 'Page yę́ę́dą́ą́į́į́',
      previous: 'Yę́ę́dą́ą́į́į́',
      previousAria: 'Yę́ę́dą́ą́į́į́ yiʼ yiʼį́į́',
      next: 'Naaltsoos',
      nextAria: 'Naaltsoos yiʼ yiʼį́į́'
    },
    sidebar: {
      title: 'Naanabeehó éíʼáí',
      description: 'Naanabeehó éíʼáí béésh nillood.',
      toggle: 'Naanabeehó éíʼáí ałhąą́ą́h'
    }
  },
  agents: {
    close: 'Naʼałʼaʼí nihodidlééh',
    title: 'Tsin bee haʼááh',
    subtitle: 'Dííjį́ naʼałʼaʼí yázhí naʼanish kʼad bee hóneʼ.',
    emptyTitle: 'Naʼałʼaʼí yázhí kʼad ádin',
    emptyDesc: 'Naʼanish yee ałhąąh yáłtiʼgo, naʼałʼaʼí yázhí binaanish kʼad bee hóneʼ.',
    running: 'Naʼanish',
    failed: 'Doo yáʼátʼééh da',
    done: 'Álnííh',
    streaming: 'Yíłchʼįįh',
    files: 'Naaltsoos',
    ageNow: 'Kʼad',
    moreFiles: count => `+${count} weitere Dateien`,
    delegation: index => `Naalnish bee ádaal'į́ ${index}`,
    workers: count => `${count} naalnishígíí`,
    workersActive: count => `${count} naalnish`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} naalnish`,
    failedCount: count => `${count} doo yáʼátʼéeh da`,
    toolsCount: count => `${count} bee naʼanishí`,
    filesCount: count => `${count} naaltsoos`,
    updatedAgo: age => `aktualisiert ${age}`,
    ageSeconds: seconds => `${seconds} tsʼídá yázhí níídą́ą́ʼ`,
    ageMinutes: minutes => `${minutes} tsʼídá níídą́ą́ʼ`,
    ageHours: hours => `${hours} dah alzhin níídą́ą́ʼ`,
    ageDays: days => `${days} jį́ níídą́ą́ʼ`,
    durationSeconds: seconds => `${seconds} sékǫ́ǫ́d`,
    durationMinutes: (minutes, seconds) => `${minutes} míníít ${seconds} sékǫ́ǫ́d`,
    tokens: value => `${value} saad ałtsʼíísí`
  },
  messaging: {
    search: 'Haneʼ haʼníłtą́...',
    loading: 'Haneʼ platform yíldééh...',
    loadFailed: 'Haneʼ platform doo yíldééh da',
    states: {
      connected: 'Bikʼi hodiʼnaʼ',
      connecting: 'Bikʼi hodiʼnaʼ...',
      disabled: 'Doo bee náhólníih da',
      fatal: 'Nidahwiilhaah',
      gateway_stopped: 'Haneʼ gateway doo naalnish da',
      not_configured: 'Bikʼehgo ályaa doo',
      pending_restart: 'Nááʼdiilyaa doo',
      retrying: 'Nááʼdiilwoł...',
      startup_failed: 'Haʼjį́ʼ doo ályaa da'
    },
    unknown: 'Doo bééhózin da',
    hintPendingRestart: 'Díí łahgo ályaa yee ákótʼéego, status bar bitsʼą́ą́dóó gateway nááʼdiilyaa.',
    hintGatewayStopped: 'Status bar bitsʼą́ą́dóó gateway haʼjį́ʼ íiníłʼą́ągo bikʼi hodilnish doo.',
    credentialsSet: 'Bee ééhózin ályaa',
    needsSetup: 'Bikʼehgo ályaa doo',
    fieldCopy: {
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Tʼáá ałtso iMessage choyoołʼįįhii chʼį́į́dii',
        help: 'Tʼáá aaníígo, BlueBubbles chʼį́į́dii naaltsoos dah yiilzhóóh'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Tʼáá ałtso Mattermost choyoołʼįįhii chʼį́į́dii'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Hooghan channel'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Tʼáá ałtso QQ choyoołʼįįhii chʼį́į́dii'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ hooghan channel',
        help: 'Cron bee yóóʼaʼááhígíí bá hazʼą́ą́ channel doodago group'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ hooghan channel bízhiʼ'
      },
      SLACK_BOT_TOKEN: {
        help: 'Slack app nił yaa ʼákonízin dóó OAuth & Permissions bitsʼą́ą́dóó bot token choyoołʼįįh',
        placeholder: 'Slack bot token yiłʼį́',
        label: 'Slack bot bee hwiilʼaah'
      },
      SLACK_APP_TOKEN: {
        help: 'Socket Mode bee tʼáá íiyisíí hazʼą́ą́ app-level token choyoołʼįįh',
        placeholder: 'Slack app token yiłʼį́',
        label: 'Slack app bee hwiilʼaah'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack choyoołʼįįhii ID chʼį́į́dii',
        help: 'Baa ndilʼaah. Slack choyoołʼįįhii ID comma bee ałchʼįʼ hadeezbin'
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Naʼanishí URL'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Choyoołʼįįhii ID chʼį́į́dii',
        help: 'Baa nínánízį́į́. Koma bee ałtsʼą́ą́ʼ Mattermost choyoołʼįįhí ID.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot bee hojílʼįįh',
        help: '@BotFather yił bot ályaa, éí bee hojílʼįįh haidííłʼįįhgo yaa náníłtʼááh.',
        placeholder: 'Telegram bot bee hojílʼįįh yaa náníłtʼááh'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram chodeiyoołʼįįhí ID bee ídíkwíí',
        help: 'Bichʼįʼ niłchʼįʼ. @userinfobot bitsʼą́ą́dóó ID tʼáá ałʼąą ánéelą́ąʼgo , bee kʼehgo. Díí doo bąąh íínáago, tʼáá háiida ni bot yichʼįʼ naʼídíłkid.'
      },
      TELEGRAM_PROXY: {
        help: 'Tʼáá Telegram doo bee chʼééh ííyáa da bíighahgi bee shóʼníłʼįįh.',
        label: 'Bíniʼ URL'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Bot bee hojílʼįįh',
        help: 'Discord Developer Portalgi application ályaa, bot ááʼ hólǫ́ǫgo, éí bee hojílʼįįh yaa náníłtʼááh.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord chodeiyoołʼįįhí ID bee ídíkwíí',
        help: 'Bichʼįʼ niłchʼįʼ. Discord user ID tʼáá ałʼąą ánéelą́ąʼgo , bee kʼehgo.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Naʼídíłkid binahjįʼ',
        help: 'ʼáłtsé, tʼáá átʼé, doodago dadíní.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord tʼáá átʼé chodeiyoołʼįįhí bee ídíkwíí',
        help: 'Tʼáá development bíighah. True yilʼįįhgo, tʼáá háiida bot yichʼįʼ naʼídíłkid doo allowlist bąąh íínáa da.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Bighan channel ID',
        help: 'Channel éí bot kʼad yíníłtʼééhgo naaltsoos yiyííłhį́įh (cron output, bee nahóʼníłʼįįh).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Bighan channel bee yééʼeeł',
        help: 'Bighan channel bee yééʼeeł logs dóó status outputgi bee hólǫ́.'
      },
      MATRIX_HOMESERVER: {
        label: 'Hooghan server URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token bee chʼąąh'
      },
      MATRIX_USER_ID: {
        label: 'Bot choyoołʼįįhí ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix choyoołʼįįhí ID bee ńdítį́įhii',
        help: 'Baa nínánízį́į́. Koma bee ałtsʼą́ą́ʼ choyoołʼįįhí ID, @user:server kʼehgo.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal naʼníʼá URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST naʼníʼá yigáago URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Béésh bee haneʼé ánezʼį́',
        help: 'signal-cli naʼníʼá bikááʼ ádíílį́į́ ánezʼį́'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal choyoołʼįįhí bee ńdítį́įhii',
        help: 'Baa nínánízį́į́. Koma bee ałtsʼą́ą́ʼ Signal bee ádahóʼnízingo.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp naʼníʼá bee hooʼaʼ',
        help: 'Toggle bitaʼgi bee ádin ádíílį́į́. Tʼáá hó ádííníidgo tʼéiyá bee naʼídíłkid.'
      },
      WHATSAPP_MODE: {
        label: 'Naʼníʼá bee áʼįįh'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp choyoołʼįįhí bee ńdítį́įhii',
        help: 'Baa nínánízį́į́. Koma bee ałtsʼą́ą́ʼ béésh bee haneʼé ánezʼį́ doodago WhatsApp ID.'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot bee hwiilʼaah'
      }
    },
    gatewayStopped: 'Haneʼé bichʼįʼígíí niʼą́',
    getCredentials: 'Ní bee ééhózinígíí nínilʼį́',
    openSetupGuide: 'Bee hazʼą́ą́ʼ binaaltsoos kʼeʼashchį́',
    required: 'Bíhwiilʼą́',
    recommended: 'Baa nínitingo',
    noTokenNeeded:
      'Díí platform kʼehgo token tʼáá ádin. Wóneʼ bee hazʼą́ą́ʼ binaaltsoos bikʼehgo, ákweʼíí yáʼąąhgo bee hooʼááł.',
    enabled: 'Bee hooʼááł',
    disabled: 'Bee hooʼááł ádin',
    unsavedChanges: 'Łahgo ályaa, tʼáá ádin yisdlį́į́',
    saving: 'Yisdlį́į́...',
    saveChanges: 'Łahgo ályaa yisdlį́į́',
    saved: 'Yisdlį́į́',
    replaceValue: 'Kʼadígíí bee ałtso',
    openDocs: 'Naaltsoos kʼeʼashchį́',
    restartToApply: 'Díí łahgo ályaa éí bichʼįʼígíí nídínóołkałgo bikʼehgo naalnish.',
    restartToReconnect: 'Bee hojílʼįįh ániidí gateway nááʼdiilyaa bikéédóó chʼį́įdiitʼééh.',
    advanced: count => `Erweitert (${count})`,
    clearField: key => `${key} leeren`,
    enableAria: name => `${name} aktivieren`,
    disableAria: name => `${name} deaktivieren`,
    platformEnabled: name => `${name} naalnishgo ályaa`,
    platformDisabled: name => `${name} doo naalnish dago ályaa`,
    setupSaved: name => `${name} bee naʼanishí baa hólneʼígíí bee hah nidaaztį́`,
    keyCleared: key => `${key} náásgiz`,
    setupUpdated: name => `${name} bee hazʼą́ą́ náásʼą́.`,
    failedUpdate: name => `Aktualisierung von ${name} fehlgeschlagen`,
    failedSave: name => `Speichern von ${name} fehlgeschlagen`,
    failedClear: key => `Leeren von ${key} fehlgeschlagen`,
    platformIntro: {}
  },
  profiles: {
    close: 'Bee haneʼ nitsáá',
    nameHint: 'Áłtsʼíísí saad, digits, hyphens, dóó underscores. Saad doodaiiʼ digit bee haʼdiiłtʼééh.',
    title: 'Bee haneʼ',
    search: 'Bee haneʼ hanááhóyééh...',
    loading: 'Haneʼ yíhoołʼą́...',
    newProfile: 'Haneʼ ániidí',
    allProfiles: 'Haneʼ tʼáá ałtso',
    showAllProfiles: 'Haneʼ tʼáá ałtso yiłʼį́',
    manageProfiles: 'Haneʼ yíłʼį́...',
    color: 'Nidaashchʼąąʼí...',
    autoColor: 'Tʼáá íiyisí',
    noProfiles: 'Tʼahdii haneʼ ádin.',
    selectPrompt: 'Haneʼ łahgóó nídíílnih, bee haneʼ yíníʼį́į́h.',
    refresh: 'Haneʼ ániidígo náníłʼį́',
    refreshing: 'Haneʼ ániidígo nánílʼį́',
    default: 'tʼáá íiyisí',
    defaultBadge: 'Tʼáá íiyisí',
    rename: 'Łahgo yoołʼį́',
    renameMenu: 'Łahgo yoołʼį́...',
    editSoul: 'SOUL.md łahgo ádiłní...',
    copySetup: 'Setup bee ʼádaʼiilʼį́',
    copying: 'Bee ʼááhwiinítʼį́...',
    modelLabel: 'Bee ályaaí',
    skillsLabel: 'Íhooʼaah',
    notSet: 'Tʼáadoo bee hazʼą́ą da',
    soulDesc: 'Díí profail biyiʼ dahólǫ́ǫgo nihaltʼeʼii bizaad dóó diné bee naʼnitin.',
    soulOptional: 'Doo bidiłtʼéhí da',
    soulPlaceholderCloned: 'Bikʼi ályaa',
    soulPlaceholderEmpty: 'Tʼáá ádin',
    unsavedChanges: 'Łahgo ályaa, tʼáadoo yisdzoh da',
    loadingSoul: 'SOUL.md yilzįįh...',
    emptySoul: 'SOUL.md tʼáá ádin — diné bee naʼnitin yíníłchįįh...',
    saving: 'Yisdzoh...',
    saveSoul: 'SOUL.md yisdzoh',
    deleteTitle: 'Profail nítłʼą́?',
    deleteDescPrefix: 'Díí nítłʼą́',
    deleteDescMid: 'dóó bi- yééʼ ádíílį́į́',
    deleteDescSuffix: 'directory. Díí doo náátʼįįh da.',
    deleting: 'Nítłʼą́...',
    createDesc: 'Profail éí tʼáá ałʼąą OpenAmer biyiʼ hólǫ́: tʼáá ałʼąą bee hazʼą́, íhooʼaah, dóó SOUL.md.',
    nameLabel: 'Yízhí',
    cloneFrom: 'Bikʼi ályaa',
    cloneFromNone: 'Tʼáá ádin (hótólníʼ)',
    cloneFromDesc: 'Bee hazʼą́ą́ʼ, íhooʼááh, dóó SOUL.md haneʼ bee bídéétʼą́ʼígíí bitsʼą́ą́dóó bił ííshją́ą́.',
    cloneFromDefault: 'Tʼáá áłtséhígíí bitsʼą́ą́dóó ádaʼiiłką́',
    cloneFromDefaultDesc: 'Bee hazʼą́ą́ʼ, íhooʼááh, dóó SOUL.md ni haneʼ tʼáá áłtséhígíí bitsʼą́ą́dóó bił ííshją́ą́.',
    nameRequired: 'Yízhí bee hazʼą́.',
    creating: 'Ályééh...',
    createAction: 'Haneʼ ályééh',
    renameTitle: 'Haneʼ yízhí łahgo ádíílį́',
    renameDescPrefix: 'Yízhí łahgo ádíílį́go haneʼ bidííłʼį́į́h dóó łaʼ naʼanishí bił naʼaztʼiʼígíí tʼáá ałtso biiʼ',
    renameDescSuffix: '.',
    newNameLabel: 'Yízhí ániidí',
    renaming: 'Yízhí łahgo ádíílį́...',
    created: 'Haneʼ ályaa',
    renamed: 'Haneʼ yízhí łahgo ályaa',
    deleted: 'Haneʼ yóóʼáʼiilaa',
    setupCopied: 'Bee hashtʼeʼííłʼįįhígíí bił ííshją́ą́',
    soulSaved: 'SOUL.md yisdaʼ',
    failedLoad: 'Haneʼ doo yihą́ąh daasdlį́į́ʼ da',
    failedDelete: 'Haneʼ doo yóóʼáʼiilaa da',
    failedCopy: 'Bee hashtʼeʼííłʼįįhígíí doo bił ííshją́ą́ da',
    failedLoadSoul: 'SOUL.md doo yihą́ąh daasdlį́į́ʼ da',
    failedSaveSoul: 'SOUL.md doo yisda da',
    failedCreate: 'Profáíl doo ályaa da',
    failedRename: 'Profáíl bízhiʼ doo łahgo ályaa da',
    env: 'Nahaaztʼą́',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Wechseln zu ${name}`,
    actionsFor: name => `${name} bighá átʼéego dah naʼałkaah`,
    colorFor: name => `${name} bidéél`,
    setColor: color => `${color} bidéél ályaa`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Díí bee nééhozinígíí bizaad dóó binantʼaʼ.
${mode} tʼáá ałtso átʼéego baa nanináago, tʼáadoo bee naaltsoos da.`,
    invalidName: hint => `Díí bizhiʼ doo ádaatʼé da. ${hint}`
  },
  statusStack: {
    coding: {
      detached: 'Kʼéédzísgo',
      clean: 'Tʼáá ádin',
      review: 'Nánáłʼįįh',
      close: 'Kʼíníłchį́',
      openChanges: 'Łahgo Ánídlį́į́h Yíłhį́į́h',
      openFile: 'Naaltsoos Yíłhį́į́h',
      stage: 'Bikʼi Diilyaa',
      unstage: 'Doo Bikʼi Diilyaa Da',
      stageAll: 'Tʼáá Átʼé Bikʼi Diilyaa',
      viewAsTree: 'Tsin Baa Náníłʼįįh',
      viewAsList: 'Naashchʼąąʼ Baa Náníłʼįįh',
      revert: 'Náánáʼíłchįįh',
      revertAll: 'Tʼáá Átʼé Náánáʼíłchįįh',
      revertConfirm:
        'Díí naaltsoos bił łahgo ánídlį́į́h kʼíníłchį́ dóó yee hashtʼeʼ hwiilyaa yę́ę bąąh náníłʼįįh? Díí doo náánáʼdíłníił da.',
      revertAllConfirm:
        'Tʼáá átʼé łahgo ánídlį́į́h kʼíníłchį́ dóó naaltsoos tʼáá átʼé yee hashtʼeʼ hwiilyaa yę́ę bąąh náníłʼįįh? Díí doo náánáʼdíłníił da.',
      staged: 'Bikʼi Diilyaa',
      noChanges: 'Łahgo Ánídlį́į́h Ádin',
      notRepo: 'Doo Git bineʼdę́ę́ʼ hazʼą́ą́góó átʼéé da',
      noDiff: 'Doo Łaʼígo Ánídlį́į́h Da',
      scopeUncommitted: 'Doo Yee Hashtʼeʼ Hwiilyaa Da',
      title: 'Áʼáł yigááł',
      noBranch: 'Alą́ąjįʼ ádin',
      scopeBranch: 'Alą́ąjįʼ',
      scopeLastTurn: 'Nááʼáłdį́į́ʼ',
      commit: 'Ályaa',
      commitAndPush: 'Ályaa dóó Yíníłchįįh',
      generateCommitMessage: 'Ályaa haneʼ bidzil',
      stopGenerating: 'Ádiłtʼéii tʼáá áníłtééh',
      createPr: 'PR ádíílííł',
      openPr: 'PR yíníłtʼįįh',
      ghMissing: 'GitHub CLI (gh) yiih yíníłtʼįįh dóó PR yíníłtʼįįhgo yíníłchįįh',
      agentShip: 'OpenAmer PR yíníłtʼįįhgo bíhníłní',
      agentShipPrompt:
        'Díí łahgo átʼéii yíníłtaʼ, yáʼátʼééhgo conventional-commit haneʼ bee hashtʼeʼ ádíílííł, branch yíníłchʼąął, dóó pull request yíníłtʼįįh.',
      newBranch: 'Branch ániidí',
      worktrees: 'Naʼanish bitʼąąʼ',
      commitPlaceholder: 'Haneʼ (âŒ˜â†µ bee hashtʼeelyaa)',
      changed: count => `${count} áłahgo ályaa`,
      ahead: count => `${count} áłtsé`,
      behind: count => `${count} bikéédę́ę́ʼ`,
      branchOffFrom: base => `Nueva rama desde ${base}`,
      switchTo: branch => `Cambiar a ${branch}`,
      switchFailed: branch => `No se pudo cambiar a ${branch}`
    },
    agents: 'Naalʼaʼí',
    running: 'Yigááł',
    stop: 'Tʼóóʼííłtsʼįįł',
    dismiss: 'Yóóʼááh',
    background: count => `${count} Łahgo naalnish`,
    subagents: count => `${count} Naalnishi yázhí${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Tareas ${done}/${total}`,
    exit: code => `salir de ${code}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent tʼáá áko hólǫ́.',
          'Tʼáá áłtsé bee ádaatʼįįh?',
          'Tʼáá áłtsé ádaatʼįįh.',
          'Níyol hólǫ́, tʼáá áłtsé prompt bee.',
          'Tʼáá áłtsé hólǫ́.'
        ],
        bodies: [
          'Ááshą́ą́ʼ, error-ii tʼáá áłtsé ííshą́ą́ʼ, ayii repo-go házhóósh. Code-ii bee ádaatʼįįh, tools-ii bee ádaatʼįįh, ádóó bee ádaatʼįįh.',
          'Task-ii bee ádaatʼįįh. Tools-ii bee ádaatʼįįh, plan-ii bee ádaatʼįįh, ádóó bee ádaatʼįįh.',
          'File path, traceback, ayii rough idea. Bee ádaatʼįįh, next steps bee ádaatʼįįh, ádóó bee ádaatʼįįh.',
          'Repo-go házhóósh, files-ii bee ádaatʼįįh, tests-ii bee ádaatʼįįh, PRs-ii bee ádaatʼįįh. Goal-ii bee ádaatʼįįh.',
          'Task, ááshą́ą́ʼ, ayii snippet. Session-ii bee ádaatʼįįh, sources-ii bee ádaatʼįįh, ádóó bee ádaatʼįįh.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tʼáá áłtsé bee ádaatʼįįh?',
          '*stretches* code-ii bee ádaatʼįįh, nya',
          'mrrp! new session hólǫ́',
          'tááʼ dį́į́ʼ, nitsáhákeʼ tʼááʼáłeʼ',
          'nyaaa~ openamer bee ádaatʼįįh'
        ],
        bodies: [
          'file paste, bug paw, dóó repo toss. failing tests pounce dóó clean diffs leave, nyan~',
          'task haalzéé. patch, test, dóó PR purr. careful - unused imports nip!',
          'goal nitsíkees dóó codebase chase. reads, edits, runs - twitchy tail bee.',
          'error dóó plan paste. hunt yéego debug: quietly, thoroughly, zoomie bee.',
          'word nitsíkees dóó files read, tests run, dóó branch curl up tidy commit bee.'
        ]
      },
      concise: {
        headlines: ['Hólǫ́.', 'Input-ii bee ádaatʼįįh', 'Áłtsé.', "Bighaa'", 'Níyol hólǫ́'],
        bodies: [
          'Task-ii bee ádaatʼįįh. Bee ádaatʼįįh.',
          'Code, errors, ayii goal. Short answers, fast edits.',
          'Ááshą́ą́ʼ. Files-ii bee ádaatʼįįh, tests-ii bee ádaatʼįįh, patches-ii bee ádaatʼįįh. No filler.',
          'One line hólǫ́. Bee ádaatʼįįh.',
          'Command, ááshą́ą́ʼ, ayii file path. Bee ádaatʼįįh.'
        ]
      },
      creative: {
        headlines: [
          "Repo blank, cursor bighaa'",
          'Canvas fresh, compiler warm',
          'Bee ádaatʼįįh',
          'File new, possibilities new',
          'Muse patched in'
        ],
        bodies: [
          "Tʼáá áłtsé bee ádaatʼįįh? Paste an idea, a half-broken function, or a dream. I'll sketch it into shape.",
          'Spark nitsíkees - feature, refactor, wild prototype - code run yéego turn.',
          'Thing exist da haalzéé. Tests, files, APIs working draft bee pull.',
          'Intent nitsíkees, spec da. Prototype fast, refine later, dóó world margins bee rewrite.',
          'Chasing haalzéé. Examples remix, snippets adapt, dóó tidy commit leave.'
        ]
      },
      helpful: {
        headlines: [
          'Tʼáá áłtsé hólǫ́',
          'Haash tʼáá áko tʼééʼ áádááł?',
          'Tʼáá áko tʼééʼ áádááł',
          'Haash tʼáá áko tʼééʼ áádááł',
          'Yáʼátʼééh, OpenAmer tʼáá áko tʼééʼ áádááł'
        ],
        bodies: [
          'Adeeʼ tʼáá áko tʼééʼ áádááł repo, tests, bug, PR. Tʼáá áko tʼééʼ áádááł.',
          'File, error, building. Tʼáá áko tʼééʼ áádááł.',
          'Try: review my diff, run the test suite, explain this function. Code.',
          'Edit files, run commands, search the web, bugs. Task.',
          'Repo path, question. Clear replies, link files.'
        ]
      },
      hype: {
        headlines: [
          'TʼÁÁ ÁKO TʼÉÉʼ ÁÁDÁÁŁ! READY TO SHIP!',
          "OpenAmer online. T'ÁÁŁÁÁH.",
          "Session háyí, infinite W's",
          "T'ÁÁ ÁKÓ'ÁNÍ DIALED IN",
          'Ready. Ready nishłį́. Ready doo.'
        ],
        bodies: [
          'Bug, repo, feature idea - I AM LOCKED IN. Clean diffs. Green tests. RIGHT NOW.',
          'Task, watch me cook. Files read, tests run, PRs opened - we are NOT losing today, friend.',
          "Gnarliest bug. Read, patch, test, commit. LET'S GO.",
          'Task. Blitz through files, crush failing tests, commit that SLAPS. Go go go.',
          "Typo, refactor - doesn't matter. Clean code today. Task, let's WORK."
        ]
      },
      kawaii: {
        headlines: [
          'hiii! shił hólǫ́! (^_^)',
          'openamer-chan nishłį́! <3',
          "Code yileeh náhásdlį́į́'!! :3",
          "Níłch'i' bee nilí~",
          'Ready dóó happy! (>.<)'
        ],
        bodies: [
          'bug, file path, fix it gently. tests, diffs, PRs - extra care! *sparkle*',
          "what you're making! refactors, tiny helpers, big scary repos (>w<)",
          'error, goal, folder. tidy it up, love, clean commit message!',
          'one task at a time, neatly! run tests, patch files, repo cozy <3',
          'say hi, stack trace! no task too small, no repo too tangled. untangle together!'
        ]
      },
      noir: {
        headlines: [
          'Repo łigai, rainy night łigai',
          'Cursor blinks. Shíí dóó.',
          'OpenAmer. Code Niyááł.',
          'Nahałtin hólǫ́, prompt yáʼátʼééh',
          'Case doo small da'
        ],
        bodies: [
          "What's broken. Read files, dust for prints, diff on the desk by morning.",
          'Bug. Patience, terminal. Name the case, work it till it talks.',
          'Stack trace, suspect file, alibi. Read between the lines, return with truth.',
          'Every bug leaves a trail. Repo, lead - follow it, patch it, close the file.',
          'Typo, segfault, rotten architecture - hand me the keys. Clean tests.'
        ]
      },
      philosopher: {
        headlines: [
          'Code yileeh yázhí inquire yileeh. Ask.',
          'Blinking cursor, open mind',
          "Question t'áá ákó'ání bee jíníłni",
          "Code bee na'nitin, dóó speak",
          'Unexamined repo doo running da'
        ],
        bodies: [
          'What problem sits before you? Describe it, examine its form, cause, solution.',
          'Every bug is a question in disguise. Share yours; read, reason, return answer - patch.',
          'What do you wish to build, or to understand? Reason from first principles, edit, verify with tests.',
          'Describe the end you seek. Pursue it through files, tests, docs, report what I found.',
          'Share a path, a puzzle, or a principle. Trace the logic, propose a change, justify each edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Repo sail yileeh ready',
          'OpenAmer helm bee, arrr',
          "Háadida task, cap'n?",
          "Áhííł dóó keyboard yá'át'ééh.",
          'Yo ho! Orders bee nilí'
        ],
        bodies: [
          'Name yer quarry - a bug, a feature, a cursed test - chase it down, matey. Diffs for plunder.',
          'Point me at the charts (the code), patch the hull, fire the cannons (tests), hoist a clean PR.',
          'Paste an error or a plan, ye scurvy dog. Navigate the stack trace, bring back treasure: green tests.',
          'Tell me where X marks the spot. Read, edit, commit with the discipline of a proper crew, arrr.',
          "Throw me a bug, a repo path, or a wild idea. Plunder the docs, return with workin' code."
        ]
      },
      shakespeare: {
        headlines: [
          "T'áá ajiłii, t'áá t'áá t'áá?",
          "T'áá ajiłii! OpenAmer yá'át'ééh.",
          "T'áá t'áá t'áá?",
          "T'áá t'áá t'áá?",
          "T'áá ajiłii, shí éí t'áá t'áá?"
        ],
        bodies: [
          "T'áá ajiłii, t'áá t'áá t'áá?",
          "T'áá ajiłii, t'áá t'áá t'áá?",
          "T'áá ajiłii, t'áá t'áá t'áá?",
          "T'áá ajiłii, t'áá t'áá t'áá?",
          "T'áá ajiłii, t'áá t'áá t'áá?"
        ]
      },
      surfer: {
        headlines: [
          'Tʼáá ajiłii, shí éí éí yáhootʼééł nihá',
          'Tʼáá ajiłii, shí éí éí yáhootʼééł nihá',
          'Prompt tʼáá áání',
          'Kʼad tʼáá áání',
          'Cursor tʼáá áání'
        ],
        bodies: [
          'File, bug, stack trace - tʼáá áání. Diffs, tests, wipeouts - tʼáá áání.',
          'Repo path, bug - tʼáá áání. Fix, paddle out. Easy.',
          'Feature, refactor, hotfix. Tests, patch, mellow.',
          'Big bug? Little typo? Rewrite? Code, commits.',
          'Task, off. Read, edit, test, commit.'
        ]
      },
      teacher: {
        headlines: [
          'Class tʼáá áání',
          'Ákoʼaał tʼáá ákoʼaał?',
          'Ready to walk',
          'Question tʼáá áání',
          'Áníínígo ályaał'
        ],
        bodies: [
          'Kʼad bee ályaał, tʼáá áłtsé tʼáá áko bee ályaał. Naahjįʼ bee ályaał, tʼáá áko bee ályaał.',
          'Kʼad bee ályaał, tʼáá áko bee ályaał. Naahjįʼ bee ályaał, tʼáá áko bee ályaał.',
          'Bee ályaał, tʼáá áko bee ályaał. Naahjįʼ bee ályaał, tʼáá áko bee ályaał.',
          'Kʼad bee ályaał, tʼáá áko bee ályaał. Naahjįʼ bee ályaał, tʼáá áko bee ályaał.',
          'Kʼad bee ályaał, tʼáá áko bee ályaał. Naahjįʼ bee ályaał, tʼáá áko bee ályaał.'
        ]
      },
      technical: {
        headlines: [
          'Shell bee ályaał. Bee ályaał.',
          'Agent loop bee ályaał',
          'Bee ályaał',
          'Stdin bee ályaał',
          'Tools bee ályaał'
        ],
        bodies: [
          'Repo path, failing test, stack trace bee ályaał. Tools: fs, git, exec, search, patch, http.',
          "Nidaalnishígíí nitsáhákees bich'į' yiyilkaah. T'áá ałtso bikáá' dah yiká anidaalkaah, t'áá ałtso ná'ásdlįįh, git naalkaah, dóó web bich'į' yiyilkaah.",
          "Naaltsoos nisin. T'áá ałtso nitsáhákees, ch'į' yiyilkaah, ch'į' yich'į' yizhchąąh. Naaltsoos nisin; t'áá ałtso yiká anidaalkaah biniyé.",
          "Saad t'áá ałtso yéigo dóó naaltsoos nisin yéigo yich'ąąh. Naalkaah: nisin -> nitsáhákees -> yiká anidaalkaah -> ná'ásdlįįh -> naaltsoos nisin.",
          "Naaltsoos k'ehjí, ch'į' yiká anidaalkaah, git, web yiká anidaalkaah, nisin. T'áá ałtso yiká anidaalkaah nisin; t'áá ałtso yiká anidaalkaah dóó ná'ásdlįįh ch'į' yizhchąąh."
        ]
      },
      uwu: {
        headlines: [
          'uwu yiká anidaalkaah!',
          'OpenAmer-san yishą́',
          '*yazhí keyboard yiká anidaalkaah*',
          "T'áá ałtso yiká anidaalkaah!",
          'Naaltsoos nisin bighą́!'
        ],
        bodies: [
          "T'áá ałtso yiká anidaalkaah yéigo dóó t'áá ałtso yiká anidaalkaah yéigo nisin, yiká anidaalkaah, dóó ná'ásdlįįh, t'áá ałtso yiká anidaalkaah yiká anidaalkaah.",
          "Naaltsoos nisin nisin, t'áá ałtso yiká anidaalkaah yiká anidaalkaah~ t'áá ałtso yiká anidaalkaah yiká anidaalkaah dóó t'áá ałtso yiká anidaalkaah, nyuu~",
          "T'áá ałtso yiká anidaalkaah nisin! T'áá ałtso yiká anidaalkaah, yiká anidaalkaah, dóó t'áá ałtso yiká anidaalkaah ná'ásdlįįh bighą́ owo",
          'give me a wepo path ow a buggo and i’ll take cawe of it uwu. gwr at bad code, kind to yu~',
          'tests bee ályaał, fiwes bee ályaał, PRs bee ályaał. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tʼáá áko bee ályaał?',
        'Ákoʼaał tʼáá ákoʼaał?',
        'OpenAmer bee ályaał?',
        'Áníínígo ályaał?',
        'Tʼáá áko bee ályaał?'
      ],
      bodies: [
        'Send a bug, branch, plan, or rough idea. I’ll inspect the repo and turn it into the next concrete step.',
        'Bring the code, question, or stuck part. I’ll read the room before making changes.',
        'Send the task, failing path, or half-formed plan. I’ll help turn it into action.',
        'Bring the problem, goal, or file. I’ll inspect first and keep the next step concrete.',
        'Send the context you have. I’ll help sort it into a plan or a fix.'
      ]
    },
    personaMode: {
      headlines: [
        "${label} mode yá'át'éí dóó shí éí shí yá'át'éí?",
        'Tʼáá áko ${label} OpenAmer bee ályaał?',
        "${label} mode yá'át'éí dóó shí éí shí yá'át'éí.",
        'Tʼáá áko ${label} OpenAmer bee ályaał?',
        "Shí éí shí yá'át'éí shí éí shí yá'át'éí?"
      ],
      bodies: [
        "Shí éí shí yá'át'éí shí éí shí yá'át'éí.",
        "Shí éí shí yá'át'éí shí éí shí yá'át'éí.",
        "Shí éí shí yá'át'éí shí éí shí yá'át'éí.",
        "Shí éí shí yá'át'éí shí éí shí yá'át'éí.",
        'Context bee ályaał, ${label} mode bee ályaał.'
      ]
    }
  },
  menu: {
    file: 'Naasháá',
    view: 'Hózhó',
    agent: 'Naalnishii',
    help: 'Úneeqoh',
    newSession: 'Béésh łééʼ',
    settings: 'Hózhóóh',
    sidebar: 'Yáʼásh',
    fileBrowser: 'Naasháá bee ályaa',
    layoutEditor: 'Hózhóóh bee ályaa',
    skills: 'Íhooʼaah',
    cron: 'Yáʼátʼééh bee ályaa',
    profiles: 'Baa haneʼ',
    agents: 'Naalnishii',
    artifacts: 'Ádaalyaa',
    keybinds: 'Kʼad bee ályaa',
    about: 'OpenAmer bee ályaa',
    search: 'Náháʼá',
    language: 'Béésh',
    theme: 'Hózhó',
    themeLight: 'Tʼáá łah',
    themeDark: 'Tʼáá tʼáá łah',
    themeSystem: 'Nahatʼá'
  }
})
