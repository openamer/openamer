import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// pi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const pi = defineLocale({
  fileMenu: {
    revealFileManager: 'Bhājanīya pāṭalāvaṃ open',
    revealInSidebar: 'Vayadi-pāṭalāyaṃ pāṇehi',
    copyPath: 'Mārgaṃ kopehi',
    copyRelativePath: 'Saṃbandhiyaṃ mārgaṃ kopehi',
    rename: 'Nāmaṃ vijahādi…',
    delete: 'Dolesi',
    renameTitle: 'Nāmaṃ vijahāhi',
    renameLabel: 'Nāmaṃ navaṃ',
    deleteBody: 'Laṭukhalāyaṃ pāyaṃ gamissāmi — tatra apanetabbā.',
    pathCopied: 'Mārgaṃ saṃkopeitaṃ',
    revealFinder: 'Finderi aṅke pātubhāva',
    revealExplorer: 'File Exploreri aṅke pātubhāva',
    deleteTitle: name => `Vinodaya ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop sannāho',
    steps: {
      connectingGateway: 'Jīvita desktop gatewayṃ sandhaṃpayāmi',
      loadingSettings: 'OpenAmer saṃghāvo loading kāyāmi',
      loadingSessions: 'Nacaḷitā kiccāvaḷi loading kāyāmi',
      startingDesktopConnection: 'Desktop saṃyogo āraddho',
      startingOpenAmerDesktop: 'OpenAmer Desktop āraddho…'
    },
    errors: {
      backgroundExited: 'OpenAmer paccāyaṇa-kāyako niggatāya.',
      backgroundExitedDuringStartup: 'OpenAmer paccāyaṇa-kāyako paccāyaṇa-kāle niggatāya.',
      backendStopped: 'Pariśīlāyaṃ nirodhitāni',
      desktopBootFailed: 'Desktop boot na sakkāyi',
      gatewayConnectionLost: 'Gatewayṃ sandhaṃpana nikkhitāya',
      gatewaySignInRequired: 'Gateway ṭhāneena āgamaḥ kāmono',
      ipcBridgeUnavailable: 'Desktop IPC bridge apāyādi.'
    },
    failure: {
      title: 'OpenAmer nāraddho',
      description:
        'Paccāyaṇa gatewayo nāgacchi. Icceti vāva-upāyāni khari. Khaṃ idāni kāmanāṃ na dolesi, na ca settings dolesi.',
      remoteTitle: 'Dūre gateway ṭhāneena āgamaḥ kāmono',
      remoteDescription:
        'Dūre gateway kiccāvo ḍatthi. Puna sandhaṃpanāya punar āgacchahi. Khaṃ idāni kāmanāṃ na dolesi, na ca settings dolesi.',
      retry: 'Punā yāyi',
      repairInstall: 'Installer vāva bhāvayi',
      useLocalGateway: 'Sthānīya gatewayam ṭhānehi',
      gatewaySettings: 'Gateway saṃghāvo',
      back: 'Pacchaṃ',
      openLogs: 'Logāvaṃ open',
      repairHint: 'Vāva-kāyakena installeraṃ punar erāpayissāmi; nūtana machineyā kiccāpi mānasā kālāyaṃ ganissāmi.',
      signOutAndSignIn: 'Nikkaṭihi, punar āgacchahi',
      remoteFailureHint:
        'Gateway URLāyaṃ sakkāraṃ āgamaṃ pāṇehi, Gateway saṃghāve āgacchahi, vā Sthānīya gatewaye āvajjhi.',
      hideRecentLogs: 'Nacaḷite logāvaṃ guṇa',
      showRecentLogs: 'Nacaḷite logāvaṃ pāṇehi',
      signedInTitle: 'Āgataḥ',
      signedInMessage: 'Dūre gatewaye punar sandhaṃpayāmi…',
      signInIncompleteTitle: 'Paccāramanaṃ asammūḷhaṃ.',
      signInIncompleteMessage: 'Paccāramanaṃ sammādiṭṭhānaṃ pacceti bandhitabbaṃ.',
      signInFailed: 'Paccāramanaṃ na jāti.',
      signInToRemoteGateway: 'Dūre gateway-kicca paccami.',
      identityProvider: 'Tumā identity provider.',
      remoteSignInHint: signInLabel =>
        `Nikkhanta hoti paṭisaṅkhita dūrabrauser sesiyā, atha vivarati ${signInLabel}. Paṭibhuja dāraṃ paṭibhujaṃ saṅghaṭita backend paṭibhuja.`,
      signInWithProvider: provider => `Pavisatha ${provider}`
    },
    desktopBootFailedWithMessage: message => `Maṇḍala paṭilābha vihāsi: ${message}`
  },
  notifications: {
    region: 'Ādeśāni.',
    hide: 'Pidahi.',
    show: 'Paccāpesi.',
    clearAll: 'Sabbaṃ apanetā.',
    dismiss: 'Ādeśaṃ dismissāhi.',
    details: 'Vibhāgāni.',
    copyDetail: 'Vibhāgaṃ copyāhi.',
    copyDetailFailed: 'Ādeśa-vibhāgaṃ copyāsi dukkhaṃ.',
    backendOutOfDateTitle: 'Backend atītaṃ.',
    backendOutOfDateMessage:
      'Tumā OpenAmer backend aññā OpenAmer Desktop build-kicca purattharaṃ, vā faulty na paccamādi sakkā. Tenaṃ ubhoṃ samasamāyaṃ bandhāmi.',
    installMethodUnsupportedTitle: 'Install method anupajātaṃ.',
    updateOpenAmer: 'OpenAmer updateāhi.',
    updateReadyTitle: 'Update saphalaṃ.',
    seeWhatsNew: 'Navaṃ passi.',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-kicca ELEVENLABS_API_KEY ēva atthati.',
      elevenLabsRejectedKey: 'ElevenLabs API key-ṃ na sādi (401).',
      gatewayAuthFailed: 'Gateway authentication na jāti — API_SERVER_KEY sakkāniyo.',
      methodNotAllowed: 'Desktop backend-ā request-ṃ na sādi (405 Method Not Allowed). OpenAmer Desktop restartetu.',
      microphonePermission: 'Mic permission-ā anaññātaṃ.',
      openaiRejectedApiKey: 'OpenAI API key-ṃ na sādi.',
      openaiTtsNeedsKey: 'VOICE_TOOLS_OPENAI_KEY vā OPENAI_API_KEY ēva atthati.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI paṭikkhitta API kiṃ (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Speech-to-text voice mode-kicca thapetā.',
      couldNotStartSession: 'Voice session startāsi dukkhaṃ.',
      microphoneAccessDenied: 'Mic access anaññātaṃ.',
      microphoneConstraintsUnsupported: 'Mic constraints iccā-kicca device anupajāti.',
      microphoneFailed: 'Mic na jāti.',
      microphoneInUse: 'Mic aññā app-kicca already use-atthi.',
      microphonePermissionDenied: 'Mic permission-ā anaññātaṃ.',
      microphoneStartFailed: 'Mic recording startāsi dukkhaṃ.',
      microphoneUnsupported: 'Mic recording-icca aññā runtime na paccamādi.',
      noMicrophone: 'Mic na labhi.',
      noSpeechDetected: 'Bāṇa na deti.',
      playbackFailed: 'Voice playback na jāti.',
      recordingFailed: 'Voice recording na jāti.',
      transcriptionFailed: 'Voice transcription na jāti.',
      transcriptionUnavailable: 'Vācānuvādanaṃ na āgacchati.',
      tryRecordingAgain: 'Punar uṣṇuha.',
      unavailable: 'Vācaṃ asiddhaṃ.'
    },
    native: {
      approvalTitle: 'Anumati pachchamā.',
      approveAction: 'Anumuj.',
      rejectAction: 'Paṭikkhepa.',
      inputTitle: 'Ayanaṃ pachchamā.',
      inputBody: 'OpenAmer tava patiññāyaṃ paṭigaṃhāti.',
      turnDoneTitle: 'OpenAmer niṭṭhāyaṃ āgacchaṃ.',
      turnDoneBody: 'Paṭiññāyaṃ siddhaṃ.',
      turnErrorTitle: 'Vuccanaṃ asiddhaṃ.',
      backgroundDoneTitle: 'Paccatthara kammantaṃ niṭṭhāyaṃ āgacchaṃ.',
      backgroundFailedTitle: 'Paccatthara kammantaṃ asiddhaṃ.',
      creditsTitle: 'Sakkāpadaṃ.'
    },
    more: count => `${count} adhika ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} nava vipariṇāma${count === 1 ? '' : 's'} labhati.`
  },
  keybinds: {
    set: 'ṇāyaka',
    categories: {
      composer: 'Sannāhaka',
      profiles: 'ਪਰਿਚਯਾ',
      session: 'ਸਮਾਗਮ',
      navigation: 'ਸੰਚਾਰ',
      view: 'Dassana'
    },
    actions: {
      'keybinds.openPanel': 'Kāyaka-saṅkhepaṃ khuda',
      'nav.commandPalette': 'Ājñā-pattiṃ khuda',
      'nav.commandCenter': 'Kamma-kendraṃ khuda',
      'nav.settings': 'Satthiṃ khuda',
      'nav.profiles': 'Paricchedaṃ khuda',
      'nav.skills': 'Sakkataṃ khuda',
      'nav.messaging': 'Sandesaṃ khuda',
      'nav.artifacts': 'Kalaṃ khuda',
      'nav.cron': 'Niyata-kammaṃ khuda',
      'nav.agents': 'Kārakāni khuda',
      'session.new': 'Nava satti',
      'session.newTab': 'Nava satti-patti',
      'session.newWindow': 'Nava jālaka',
      'session.next': 'Parama satti',
      'session.prev': 'Pubba satti',
      'session.slot.1': 'Sammata satti 1',
      'session.slot.2': 'Sammata satti 2',
      'session.slot.3': 'Sammata satti 3',
      'session.slot.4': 'Sammata satti 4',
      'session.slot.5': 'Sammata satti 5',
      'session.slot.6': 'Sammata satti 6',
      'session.slot.7': 'Sammata satti 7',
      'session.slot.8': 'Sammata satti 8',
      'session.slot.9': 'Sammata satti 9',
      'session.focusSearch': 'Satti-gavesana',
      'session.togglePin': 'Satti-bandhana',
      'workspace.newWorktree': 'Nava kamma-vṛkṣa',
      'composer.focus': 'Sannāhaka-dassana',
      'composer.modelPicker': 'Mūla-varṇakaṃ khuda',
      'composer.voice': 'Vāca-saṃvādaṃ ārabha/samāhara',
      'view.toggleSidebar': 'Pārśva-patti-vikalpa',
      'view.toggleRightSidebar': 'File-gavesaka-vikalpa',
      'view.toggleReview': 'Vīkṣaṇa-patti-vikalpa',
      'view.showFiles': 'File-gavesakaṃ dasseta',
      'view.showTerminal': 'Paṭivatteti antima',
      'view.newTerminal': 'Nava antima',
      'view.nextTerminal': 'Anupubba antima',
      'view.prevTerminal': 'Pure antima',
      'view.closeTerminal': 'Pidahati antima',
      'view.terminalSelection': 'Peseti antima paṭiggaha saṅkārakassa',
      'view.closeTab': 'Pidahati paṭṭikā',
      'view.reopenTab': 'Puna vivarati piṭṭha paṭṭikā',
      'view.flipPanes': 'Viparivatteti pārśva pārśve',
      'appearance.toggleMode': 'Paṭivatteti āloka / andhakāra',
      'profile.default': 'Parivatteti paṭimokkha vaṇṇa',
      'profile.switch.1': 'Parivatteti vaṇṇa 1',
      'profile.switch.2': 'Parivatteti vaṇṇa 2',
      'profile.switch.3': 'Parivatteti vaṇṇa 3',
      'profile.switch.4': 'Parivatteti vaṇṇa 4',
      'profile.switch.5': 'Parivatteti vaṇṇa 5',
      'profile.switch.6': 'Parivatteti vaṇṇa 6',
      'profile.switch.7': 'Parivatteti vaṇṇa 7',
      'profile.switch.8': 'Parivatteti vaṇṇa 8',
      'profile.switch.9': 'Parivatteti vaṇṇa 9',
      'profile.switch.10': 'Parivatteti vaṇṇa 10',
      'profile.switch.11': 'Parivatteti vaṇṇa 11',
      'profile.switch.12': 'Parivatteti vaṇṇa 12',
      'profile.switch.13': 'Parivatteti vaṇṇa 13',
      'profile.switch.14': 'Parivatteti vaṇṇa 14',
      'profile.switch.15': 'Parivatteti vaṇṇa 15',
      'profile.switch.16': 'Parivatteti vaṇṇa 16',
      'profile.switch.17': 'Parivatteti vaṇṇa 17',
      'profile.switch.18': 'ken pi lipu 18',
      'profile.next': 'lipu kama',
      'profile.prev': 'lipu pini',
      'profile.toggleAll': 'pana lukin pi lipu ale',
      'profile.create': 'palisa lipu sin',
      'composer.send': 'pana toki',
      'composer.newline': 'sin lukin sinpin',
      'composer.steer': 'lawa tenpo tawa ni',
      'composer.queue': 'pana toki pi tenpo kama',
      'composer.sendQueued': 'pana tenpo kama pi pana toki',
      'composer.mention': 'lukin lipu, poki, ilo sona',
      'composer.slash': 'palisa utala pi toki wawa',
      'composer.help': 'pana wawa',
      'composer.history': 'tenpo pi lipu luka / tenpo pini',
      'composer.cancel': 'pini lipu luka · pini tawa'
    },
    title: 'Tāipīḷa upāyāni.',
    search: 'Upāye anuvidhi…',
    rebind: 'Pabandhaṃ viddhi.',
    reset: 'Ādiyaṃ bandhi.',
    resetAll: 'Sabbaṃ punāvartayi.',
    pressKey: 'Tāipīḷaṃ abhiyāmi…',
    subtitle: open => `Mūsikaṃ khipaṃ paṭibandhatu · ${open} puna vivarati imaṃ paṭṭhāna.`,
    conflictWith: label => `Pi baḍḍha “${label}”`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer sakkāpadaṃ kheḷa.',
    fallbackMessage: 'Tava samāyā sakkāpadaṃ kheḷa. Agamā sakkāpadaṃ addāmi yena sakkāmi vaṃsa.',
    openBilling: 'Vittapataraṃ openāmi.',
    addCredits: 'Sakkāpadaṃ addāmi.',
    dismiss: 'Tiro dāhi.',
    titleProvider: provider => `Dāna parikkhīṇa — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebarṃ gopādi.',
    showSidebar: 'Sidebarṃ pātubhi.',
    search: 'Anuvidhi.',
    searchTitle: 'Sesa, darśana, kiriyaṃ anuvidhi.',
    swapSidebarSides: 'Sidebar sīse paravattai.',
    swapSidebarSidesTitle: 'Sesa ca bhājana sādhaka ca sīse paravattai.',
    hideRightSidebar: 'Dakkhiṇa sidebarṃ gopādi.',
    showRightSidebar: 'Dakkhiṇa sidebarṃ pātubhi.',
    muteHaptics: 'Vibhavaṃ nidhāvādi.',
    unmuteHaptics: 'Vibhavaṃ anunāvayi.',
    openSettings: 'Vibhāgaṃ openāmi.',
    openStarmap: 'Khaḷiya saṃkhaṃ openāmi.',
    openKeybinds: 'Tāipīḷa upāyāni.',
    layoutEditor: 'Sanidhana-sādhanaṃ.',
    layoutEditorTitle: 'Sanidhana-sādhanaṃ — ⌘-click pathaṃ sanidhanaṃ punāvartayi.',
    minimize: 'Kuccima',
    maximize: 'Vistāra',
    closeWindow: 'Pattana'
  },
  common: {
    apply: 'Sannāpajjama',
    back: 'Paccha',
    save: 'Sāvehi',
    saving: 'Sāvati…',
    cancel: 'Apahāma',
    change: 'Parivattāhi',
    choose: 'Gahetāhi',
    clear: 'Sodhemi',
    close: 'Bandhemi',
    collapse: 'Samkuñji',
    confirm: 'Sādhemi',
    connect: 'Sandhāemi',
    connecting: 'Sandhāti',
    continue: 'Avajjhi',
    copied: 'Āropitaṃ',
    copy: 'Āropehi',
    copyFailed: 'Āropanaṃ naṭṭhaṃ',
    delete: 'Vinodaya',
    docs: 'Aṅgāni',
    done: 'Aṭṭhaṃ',
    error: 'Aṭṭhaṃ',
    expand: 'Vikiriya',
    failed: 'Naṭṭhaṃ',
    formatJson: 'JSONaṃ saṃvādi',
    free: 'Muñjā',
    loading: 'Lādayati…',
    notSet: 'Setaṃ na natthi',
    refresh: 'Āvahāti',
    remove: 'Apaneti',
    replace: 'Parivattehi',
    retry: 'Punaraharati',
    run: 'Ārabhāhi',
    send: 'Pāyehi',
    set: 'Settāhi',
    skip: 'Tañjati',
    update: 'Saṃvādehi',
    on: 'Pajjāta',
    off: 'Apajjāta',
    tryHint: term => `Ācikkha “${term}”`
  },
  settings: {
    mcp: {
      reloadFailed: 'MCP pīṭhānaṃ asamatāṃ',
      savedTitle: 'MCP sevakaḥ saṃrakkhitaḥ',
      newServer: 'Navaṃ sevakaṃ',
      reload: 'MCPṃ pīṭhā',
      reloading: 'Pīṭhāyati',
      emptyTitle: 'MCP sevakā na natthi',
      emptyDesc: 'MCP upakeṃ bahi nicīnāya stdio vā HTTP sevakaṃ adda.',
      disabled: 'Virodhitaṃ',
      editServer: 'Sevakaṃ bhedituṃ',
      name: 'Nāmaṃ',
      serverJson: 'Sevaka JSON',
      remove: 'Apanetuṃ',
      saveServer: 'Sevakaṃ saṃrakkhituṃ',
      test: 'Sandhānaṃ testuṃ',
      testing: 'Testiyati',
      testFailed: 'Sandhānaṃ asamatāṃ',
      tabServers: 'Sevakā',
      tabCatalog: 'Sañgīhā',
      catalogLoading: 'MCP saṃgīhā āyādāti...',
      catalogLoadFailed: 'MCP saṃgīhā āyātuṃ asamatāṃ',
      catalogEmpty: 'Sañgīhāya kiñci ṭhānaṃ nāma atthi.',
      catalogInstalled: 'Ṭhitaṃ',
      catalogEnabled: 'Ppavattaṃ',
      catalogNeedsInstall: 'Bhavanaṃ atthi',
      catalogInstall: 'Ṭhāpaya',
      catalogInstalling: 'Ṭhāpayati...',
      catalogEnvRequired: 'Ṭhāpanāya pubbe aṅgāni pūretvā.',
      statusConnecting: 'Sandhāyati…',
      statusNeedsAuth: 'Avijjanaṃ atthi',
      statusError: 'Khaḷo',
      statusOff: 'Vuddhaṃ',
      allServers: 'Sabbe sevakā',
      authenticatedTitle: 'Avijjātaṃ',
      waitingForBrowser: 'Browserāya apassāmi…',
      authenticate: 'Avijjāpaya',
      unsavedConnect: 'Asaṃrakkhitaṃ — mcp.json saṃrakkhitvā sandhātuṃ.',
      noOutput: 'Kiñci vaṃkamaṃ natthi.',
      loading: 'Cargando servidores MCP...',
      failedLoad: 'Error al cargar config de MCP',
      nameRequiredTitle: 'Nombre requerido',
      nameRequiredMessage: 'Asigne una clave de configuración a este servidor MCP.',
      objectRequired: 'Server-saṅgaṇha JSON-vastu bhavituṃ āvasiyakaṃ',
      invalidJson: 'Amāyika MCP JSON',
      saveFailed: 'Sambhava-viphalaṃ',
      removeFailed: 'Nivāraṇa-viphalaṃ',
      gatewayUnavailableTitle: 'Gateway-upalabbha-nāsti',
      gatewayUnavailableMessage: 'MCP punarāramana-pūravaṃ gateway-ṃ punar-yojaya',
      reloadedTitle: 'MCP-upakaraṇā punar-āramitā',
      reloadedMessage: 'Nava-upakaraṇa-yojanā nava-vattana-pāṭe kāritā',
      savedMessage: name => `${name} MCP ਮੁੜ ਲੋਡ ਹੋਣ ਤੋਂ ਬਾਅਦ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`,
      testOk: count => `ਜੁੜਿਆ — ${count} ਟੂਲ${count === 1 ? '' : 's'} ਉਪਲਬਧ`,
      enableServer: name => `${name} saktikuru`,
      disableServer: name => `${name} akartakuru`,
      serverEnabled: name => `${name} ਚਾਲੂ ਹੈ — ਨਵੇਂ ਸੈਸ਼ਨਾਂ ਲਈ ਲਾਗੂ ਹੈ।`,
      serverDisabled: name => `${name} ਬੰਦ ਹੈ — ਨਵੇਂ ਸੈਸ਼ਨਾਂ ਲਈ ਲਾਗੂ ਹੈ।`,
      toggleFailed: name => `${name} parivartana-viphalaṃ`,
      catalogInstallStarted: name => `${name} pratisthāpayamāno... samāpte nava-sabha-vattana-pāṭe kāritā`,
      catalogInstallFailed: name => `${name} pratisthāpana-viphalaṃ`,
      catalogEnvPrompt: name => `${name} ਨੂੰ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਚਾਹੀਦੇ ਹਨ`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ਯੋਗ`,
      authenticatedMessage: (server, count) => `${server}: ${count} ਟੂਲਾਂ`,
      enableTool: tool => `${tool} saktikuru`,
      disableTool: tool => `${tool} akartakuru`
    },
    model: {
      loading: 'Model saṃkhepāṇiṃ āyādāti...',
      appliesDesc: 'Nave sessionāna ya. Active chat model picker use.',
      provider: 'Dātā',
      model: 'ਮਾਡਲ',
      applying: 'Kārayamāno...',
      defaultsLabel: 'Sādhāraṇa-yojanā',
      reasoning: 'Vicāraṇa',
      reasoningOff: 'ਬੰਦ',
      defaultsFailed: 'Sādhāraṇa-yojanā-saṃbhava-viphalaṃ',
      auxiliaryTitle: 'Sahāyaka-mūla-yantā',
      resetAllToMain: 'Sabbāni mukhya-yantena kura',
      auxiliaryDesc: 'Sahāyaka-kāryāni sādhāraṇena mukhya-yantena kāriyanti. Parivartana-tukkhaṃ visesa-yantaṃ niyama',
      setToMain: 'Mukhya-yantena kura',
      change: 'ਬਦਲੋ',
      autoUseMain: 'āto · mukhya-yantaṃ bhujja',
      providerDefault: '(dātā-sādhāraṇa)',
      fallbackAdd: 'Anupuraka-yantaṃ yojaya',
      fallbackEmpty: 'Anupuraka-yantā nāsti — viphala-bhāve sādhāraṇa-yantaṃ bhujjitaṃ',
      notInCatalog: 'imaṃ dātā-yanta-sūciyāṃ nāsti — anupuraka-yantena kāritā bhavituṃ sakka',
      tasks: {
        vision: {
          label: 'ਦ੍ਰਿਸ਼ਟੀ',
          hint: 'Citto-vislesaṇa'
        },
        web_extract: {
          label: 'Web‑samuccaya',
          hint: 'Paṭṭhāna‑saṅkṣepa'
        },
        compression: {
          label: 'ਸੰਪੀੜਨ',
          hint: 'Saṅgraha‑saṅkṣepa'
        },
        skills_hub: {
          label: 'Kārya‑kendra',
          hint: 'Kārya‑anvaya'
        },
        approval: {
          label: 'Sahāya',
          hint: 'Buddha‑auto‑sahāya'
        },
        mcp: {
          label: 'ਐਮਸੀਪੀ',
          hint: 'MCP‑upakaraṇa‑rūpa'
        },
        title_generation: {
          label: 'Tiṭṭha‑sṛṣṭi',
          hint: 'Sesa‑tiṭṭha'
        },
        curator: {
          label: 'Kāraṇa‑kāraka',
          hint: 'Kārya‑upayoga‑parīkṣā'
        }
      },
      moaDesc:
        'ਨਾਮ ਦਿੱਤੇ ਪ੍ਰੀਸੈੱਟ ਕੌਂਫਿਗਰ ਕਰੋ ਜੋ Mixture of Agents ਪ੍ਰਵਾਈਡਰ ਅਧੀਨ ਮਾਡਲਾਂ ਵਜੋਂ ਦਿਸਦੀਆਂ ਹਨ। ਐਗਰੀਗੇਟਰ ਹੀ ਕਿਰਤੀ ਮਾਡਲ ਹੈ - ਇਹ ਟੂਲ ਲੂਪ ਦਾ ਹਰ ਕਦਮ ਚਲਾਉਂਦਾ ਹੈ ਅਤੇ ਚਲਾਉਣ ਦੀ ਜ਼ਿਆਦਾਤਰ ਲਾਗਤ ਇਸਦੇ ਪ੍ਰਵਾਈਡਰ ਨੂੰ ਬਿਲ ਹੁੰਦੀ ਹੈ।',
      staleAux: (count, names, provider) =>
        `${count} ਸਹਾਇਕ ਕੰਮ${count === 1 ? '' : 's'} (${names}) ਅਜੇ ਵੀ ${provider} ਉੱਤੇ ਚੱਲਦੇ ਹਨ, ਤੁਹਾਡੀ ਮੁੱਖ ਮਾਡਲ ਉੱਤੇ ਨਹੀਂ।`,
      otherProviders: 'ਹੋਰ ਪ੍ਰਵਾਈਡਰ',
      setDefault: 'ਡਿਫਾਲਟ ਬਣਾਓ',
      addPreset: 'ਪ੍ਰੀਸੈੱਟ ਜੋੜੋ',
      addReference: 'ਹਵਲਾ ਮਾਡਲ ਜੋੜੋ',
      aggregator: 'ਐਗਰੀਗੇਟਰ'
    },
    appearance: {
      pet: {
        intro:
          'Gaṇhāhi calantaṃ petdex pasu-nimittaṃ yaṃ upayogassa upari plavati, OpenAmer yāni karoti tāni paṭivadati — dhāvati yadā upakaraṇāni pavattanti, sampattiyā modati, vipattiyā dummano hoti.',
        restartHint:
          'Pasesu khippa-punaṭṭhānaṃ āvassaṃ — pavattamāno upayogo imassa guṇassa pure ṭhito. OpenAmer nikkhamitvā puna ughaṭehi, atha ettha āgaccha.',
        on: 'Yutta',
        off: 'Viyutta',
        scaleTitle: 'Pamāṇa',
        scaleDesc: 'Plavantaṃ pasu-nimittaṃ pamāṇehi. Sabbattha khippaṃ pavattati.',
        roamTitle: 'Cara',
        roamDesc: 'Pasuṃ akammakāle sayaṃ vātapāne caratu.',
        chooseTitle: 'Pasuṃ varehi',
        chooseDesc: 'Ekaṃ gahetvā, yadi āvassaṃ, ṭhapeti; taṃ pavattaṃ karoti.',
        searchPlaceholder: 'Pase pariyesa…',
        unreachable: 'petdex dassanāgāraṃ na pāpuṇimha. Sambandhaṃ oloketvā imaṃ paṇṇaṃ puna ughaṭehi.',
        installedTag: 'ṭhapita',
        generatedTag: 'nibbattita',
        deleteBody: 'Idaṃ pasuṃ sabbakālaṃ nāseti — puna ṭhapetuṃ na sakkā.',
        deleteConfirm: 'Nāsehi',
        renameTitle: 'Pasuṃ puna-nāmaṃ karohi',
        renamePlaceholder: 'Pasuṃ nāmaṃ dehi',
        renameSave: 'Rakkha',
        noneAvailable: 'Idāni yojetuṃ pasu natthi.',
        turnOnFailed: 'Pasuṃ yojetuṃ na sakkhi.',
        turnOffFailed: 'Pasuṃ viyojetuṃ na sakkhi.',
        title: 'Hewan',
        noMatch: query => `Tidak ada hewan yang cocok dengan "${query}".`,
        countCapped: (cap, total) => `Menampilkan ${cap} dari ${total} — ketik untuk mempersempit.`,
        count: n => `${n} hewan${n === 1 ? '' : 's'}.`,
        uninstall: name => `Hapus instalasi ${name}`,
        delete: name => `Hapus ${name}`,
        deleteTitle: name => `Hapus ${name}?`,
        rename: name => `Ubah nama ${name}`,
        exportPet: name => `Ekspor ${name}`,
        adoptFailed: slug => `Tidak dapat mengadopsi ${slug}`,
        uninstallFailed: slug => `Tidak dapat menghapus instalasi ${slug}`,
        renameFailed: slug => `Tidak dapat mengubah nama ${slug}`,
        exportFailed: slug => `Tidak dapat mengekspor ${slug}`
      },
      title: 'Dassana',
      intro:
        'Ime paṭibhāga-matta dassana-ruciyo honti. Vidhi pabhāsaṃ niyameti; nimitta vaṇṇa-samūhaṃ ca sallāpa-tala-rūpaṃ ca niyameti.',
      colorMode: 'Vaṇṇa-vidhi',
      colorModeDesc: 'Thita vidhiṃ gaṇhātha athavā OpenAmer tumhākaṃ vyūha-ruciṃ anugacchatu.',
      toolViewTitle: 'Karaṇa-āhaṇa dassana',
      toolViewDesc: 'Paṇṇa amūlaka karaṇa-bhāraṃ chādeti; Veḷavadi sabbaṃ āpāna/nisandaṃ dasseti.',
      uiScaleTitle: 'UI pamāṇa',
      uiScaleDesc: (percent: number) =>
        `Sabbaṃ appaṃ lekhaṃ ca niyamanaṃ ca pamāṇeti. Cmd/Ctrl saha +, - ca 0 pi kātabbaṃ. Vattamāna: ${percent}%.`,
      translucencyTitle: 'Vivara-pabhassaratā',
      translucencyDesc: 'Sabbaṃ okāsaṃ paṭicca tumhākaṃ paṭibhāgaṃ passatha. macOS ca Windows mattakaṃ.',
      backdropTitle: 'Sallāpa-paccabhāga',
      backdropDesc: 'Sallāpa-paccante dubbha rūpa-bimbaṃ.',
      embedsTitle: 'Antara-avesana',
      embedsDesc:
        'Paṇḍita-pubbaolokanā tatiya-pakkhika ṭhānā (YouTube, X, …) āgacchanti. Pucchati ṭhāna-dhārakaṃ dasseti yāva tumhe sabbaṃ anumodetha; Sabbadā attano āharati; Nivattita sādhāraṇa saṃyojanāni ṭhapeti.',
      embedsAsk: 'Puccha',
      embedsAlways: 'Sabbadā',
      embedsOff: 'Nivattita',
      embedsReset: (count: number) => `Punappavattana ${count} anumata ${count === 1 ? 'service' : 'services'}`,
      product: 'Produk',
      productDesc: 'Aktivitas alat ramah pengguna dengan ringkasan singkat.',
      technical: 'Teknis',
      technicalDesc: 'Sertakan argumen/hasil alat mentah dan detail tingkat rendah.',
      themeTitle: 'Tema',
      themeDesc: 'Hanya palet desktop. Mode yang dipilih diterapkan di atas.',
      themeProfileNote: profile => `Tersimpan untuk profil ${profile} — setiap profil menyimpan temanya sendiri.`,
      installTitle: 'Instal dari VS Code',
      installDesc:
        'Tempel id ekstensi Marketplace (misal: dracula-theme.theme-dracula) untuk mengubah tema warnanya menjadi palet desktop.',
      installPlaceholder: 'ਪ੍ਰਕਾਸਕ.ਐਕਸਟੈਂਸ਼ਨ',
      installButton: 'Instal',
      installing: 'Menginstal…',
      installError: 'Tidak dapat menginstal tema tersebut.',
      installed: name => `Berhasil menginstal “${name}”.`,
      removeTheme: 'Hapus tema',
      importedBadge: 'Diimpor',
      themeDescriptions: {
        cyberpunk: 'ਕਾਲੇ ਤੇ ਨਿਓਨ ਹਰਾ — ਮੈਟ੍ਰਿਕਸ ਟਰਮੀਨਲ',
        ember: 'ਗਰਮ ਕ੍ਰਿਮਜ਼ਨ ਅਤੇ ਕਾਂਸੀ — ਫੋਰਜ ਵਾਇਬ',
        midnight: 'ਡੂੰਘਾ ਨੀਲਾ-ਬੈਂਗਣੀ ਠਾਂਕਦੇ ਠੰਢੇ ਰੰਗ',
        mono: 'ਸਾਫ਼ ਗ੍ਰੇਸਕੇਲ — ਘੱਟ ਅਤੇ ਕੇਂਦਰਿਤ',
        openamer: 'ਕੱਚ ਦੇ ਨਿਊਟਰਲ ਰੰਗ, OpenAmer ਨੀਲੇ ਠਾਂਕ',
        'openamer-2026': 'ਨਿਊਟਰਲ ਗ੍ਰੇ, ਲਗਭਗ ਕਾਲੇ ਐਕਸ਼ਨ, ਗੋਲ ਕੰਪੋਜ਼ਰ — 2026 ਦਾ ਮਿਆਰ',
        slate: 'ਠੰਢਾ ਸਲੇਟ ਨੀਲਾ — ਸ਼ੈਂਪਣ ਵਿਕਸਕ ਥੀਮ',
        'openamer-2027': 'Paṭalayutta kāgajapaṭa, kāḷasilā andhakāra, ekaṃ nīlasaṅketaṃ — 2027 pamāṇaṃ'
      },
      themeSearchPlaceholder: 'ਆਪਣੀਆਂ ਥੀਮਾਂ ਜਾਂ VS Code Marketplace ਖੋਜੋ…',
      themeMarketplaceTag: 'VS Code Marketplace ਤੋਂ'
    },
    about: {
      versionUnavailable: 'Saṃskaraṇaṃ natthi',
      updates: 'Navīkaraṇāni',
      checkNow: 'Idāni olokaya',
      checking: 'Olokayanto…',
      seeWhatsNew: 'Navaṃ passa',
      updateNow: 'Idāni navīkarohi',
      releaseNotes: 'Vissajjanaṭīkā',
      onLatest: 'Tvaṃ navīkatame saṃskaraṇe asi.',
      installing: 'Idāni navīkaraṇaṃ ṭhappīyati.',
      cantUpdate: 'Ayaṃ nimmāṇa upayogassa antare attānaṃ navīkātuṃ na sakkoti.',
      cantReach: 'Navīkaraṇa-sevakaṃ na pāpuṇimha.',
      tapCheck: 'Navīkaraṇāni oloketuṃ “Idāni olokaya” phusa.',
      justNowSuffix: '· idāneva',
      automaticUpdates: 'Sayaṃ navīkaraṇāni',
      automaticUpdatesDesc: 'OpenAmer pacchābhūme sayaṃ navīkaraṇāni oloketi; ekaṃ siddhaṃ hoti, taṃ jānāpeti.',
      never: 'na kadāci',
      justNow: 'idāneva',
      heading: 'OpenAmer ਡੈਸਕਟਾਪ',
      version: value => `Versi ${value}`,
      updateReady: count => `Pembaruan baru tersedia (${count} perubahan${count === 1 ? '' : 's'} disertakan).`,
      lastChecked: age => `Terakhir diperiksa ${age}`,
      branchCommit: (branch, commit) => `Pāṭha ${branch} · Commit ${commit}`,
      minAgo: count => `${count} menit lalu`,
      hoursAgo: count => `${count} jam lalu`,
      daysAgo: count => `${count} hari lalu`
    },
    closeSettings: 'pini nasin',
    exportConfig: 'pana nasin',
    importConfig: 'kama nasin',
    resetToDefaults: 'weka nasin pi wan',
    resetConfirm: 'weka nasin ale tawa nasin pi OpenAmer?',
    exportFailed: 'pana pakala',
    resetFailed: 'weka pakala',
    nav: {
      providers: 'jan pana',
      providerAccounts: 'lipu jan',
      providerApiKeys: 'ki pi API',
      providerCustomEndpoints: 'poka pi wile jan',
      gateway: 'tomo kama',
      apiKeys: 'ilo en ki',
      keybinds: 'poki uta pi luka',
      keysTools: 'ilo',
      keysSettings: 'nasin',
      mcp: 'ਐਮਸੀਪੀ',
      archivedChats: 'toki awen',
      about: '关于',
      billing: '账单',
      notifications: '通知',
      plugins: '插件',
      groups: {
        chat: 'ਚੈਟ ਅਤੇ ਜਵਾਬ',
        connect: 'ਪਹੁੰਚ ਅਤੇ ਕੀਜ਼',
        behavior: 'ਵਿਹਾਰ',
        surface: 'ਇੰਟਰਫ਼ੇਸ',
        system: 'ਸਿਸਟਮ'
      },
      appearanceViews: {
        display: 'ਡਿਸਪਲੇ',
        language: 'ਭਾਸ਼ਾ',
        pet: 'ਸਾਥੀ',
        theme: 'ਥੀਮ'
      },
      modelViews: {
        main: 'ਮੁੱਖ ਮਾਡਲ',
        fallback: 'ਫਾਲਬੈਕ ਮਾਡਲ',
        auxiliary: 'ਸਹਾਇਕ ਮਾਡਲ',
        subagents: 'ਉਪ-ਏਜੰਟ',
        moa: 'ਏਜੰਟਾਂ ਦਾ ਮਿਸ਼ਰਣ'
      }
    },
    plugins: {
      title: 'Desktop-yantra',
      blurb:
        'UI-vistāra yāni imaṃ app-aṃ pattiṃ sahitaṃ, athavā desktop-plugins folder-e thitāni (OpenAmer likhitāni pi). Nirodhena yantra-vikalpaṃ live-unloads hoti ca punarārabhe pi tiṭṭhati.',
      count: n => `${n} ਇੰਸਟਾਲ ਕੀਤੇ`,
      openFolder: 'Plugins folder-aṃ khuda',
      rescan: 'Punah-gavesana',
      reveal: 'ਫਾਈਲ ਮੈਨੇਜਰ ਵਿੱਚ ਦਿਖਾਓ',
      enable: '启用',
      disable: '禁用',
      failed: '失败',
      empty: 'Desktop plugins naṃ install kṛtaṃ na asti.',
      kinds: {
        bundled: '捆绑',
        disk: 'diskāni',
        runtime: 'kāla'
      },
      manage: 'Kāraka-yantra-sampādana'
    },
    notifications: {
      title: '通知',
      intro:
        'Sthāna‑desktop‑sūcana, app‑sūcana‑samucca. Ātmanā device‑lokā — pratyeka‑computer‑ena svayaṃ niyamāni rakkhati.',
      enableAll: 'Sūcanaṃ sukhāyati',
      enableAllDesc: 'Mūla‑switch. Eteyāni nīhānaṃ karoti, sabba‑sūcanaṃ nirvāṇam.',
      focusedHint: 'Pūrṇa‑sūcanaṃ kevalam OpenAmer‑ena pabbhāra‑kāraṇaṃ.',
      kinds: {
        approval: {
          label: 'Sahāya‑āvaśya',
          description: 'Ekā‑nirdesanaṃ tehi sahāyaṃ vā nīhānaṃ vā pratikṣāmi.'
        },
        input: {
          label: 'Dāna‑āvaśya',
          description: 'OpenAmer‑ena praśnaṃ paṭhati vā password‑ena vā gupta‑ena āvaśya.'
        },
        turnDone: {
          label: 'Pratikriyā sidhdha',
          description: 'Ekā‑kāraṇaṃ pabbhāra‑kāraṇaṃ OpenAmer‑ena pabbhāra‑kāraṇaṃ.'
        },
        turnError: {
          label: 'Kāraṇa‑viphalā',
          description: 'Ekā‑kāraṇaṃ viphalā saṃbhavati.'
        },
        backgroundDone: {
          label: 'Pabbhāra‑kāraṇaṃ pabbhāra‑kāraṇaṃ',
          description: 'Pabbhāra‑kāraṇaṃ terminal‑nirdesanaṃ pabbhāra‑kāraṇaṃ.'
        },
        credits: {
          label: 'Credit‑sūcana',
          description: 'Credit‑praveshaṃ nivṛtti‑kāraṇaṃ vā punarudāharaṇaṃ.'
        }
      },
      test: 'Parīkṣā‑sūcanaṃ pathati',
      testTitle: 'OpenAmer',
      testBody: 'Sūcanaṃ kāryaṃ.',
      testSent: 'Parīkṣā pathita. Naṃ kicchena naṃ, OS‑sūcana‑adhikāraṃ tathā Focus/Do Not Disturb‑ena jānāti.',
      testUnsupported: 'Ehi saṃsthaṃ sthāna‑sūcanaṃ na samarthati.',
      completionSoundTitle: 'Pūrṇa‑dhvani',
      completionSoundDesc: 'Āgente kiccaṃ niṭṭhita hoti. Thita vidhiṃ gaṇhātha, idāni oloketha.',
      completionSoundPreview: 'Pubbaolokana'
    },
    sections: {
      model: 'Muggala',
      chat: 'Sallāpa',
      appearance: 'Dassana',
      workspace: 'Kammantaṭṭhāna',
      safety: 'Surakkhā',
      memory: 'Sati ca Saṅgaho',
      voice: 'Sadda',
      advanced: 'Uttaritara'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop paricayo',
      config: 'Paṭisaṃkhāra gavesana...',
      gateway: 'Dvāra saṃyojana...',
      keys: 'API kī gavesana...',
      mcp: 'MCP sevaka gavesana...',
      sessions: 'Saṃrakkhita satti gavesana...'
    },
    modeOptions: {
      light: {
        label: 'Pabhā',
        description: 'Pabhassara paṭibhāga talāni'
      },
      dark: {
        label: 'Kaṇha',
        description: 'Appa-pabhāsa kammantaṭṭhāna'
      },
      system: {
        label: 'Vyūha',
        description: 'OS dassanānuvattī'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'Tidak ada',
      noneParen: '(tidak ada)',
      builtinOnly: 'Hanya bawaan',
      notSet: 'Hindi set',
      commaSeparated: 'virāma‑vibhāga‑mūlya',
      loading: 'Loading OpenAmer konfigurasjon...',
      emptyTitle: 'Ingenting å konfigurere',
      emptyDesc: 'Denne seksjonen har ingen justerbare innstillinger.',
      failedLoad: 'Innstillinger kunne ikke lastes',
      autosaveFailed: 'Autolagring mislyktes',
      imported: 'Konfigurasjon importert',
      invalidJson: 'Ugyldig konfigurasjons-JSON',
      keepAwakeTitle: 'Hold datamaskinen våken',
      keepAwakeDesc:
        'Forhindre at denne maskinen går i dvale slik at lange eller nattlige kjøringer fortsetter. Skjermen kan fortsatt dimmes.'
    },
    credentials: {
      pasteKey: 'Lim inn nøkkel',
      pasteLabelKey: label => `Lim inn ${label} nøkkel`,
      optional: 'Valgfritt',
      enterValueFirst: 'Oppgi en verdi først.',
      couldNotSave: 'Kunne ikke lagre legitimasjon.',
      remove: 'Fjern',
      getKey: 'Hent nøkkel',
      saving: 'Lagrer'
    },
    envActions: {
      actionsFor: label => `Handlinger for ${label}`,
      credentialActions: 'Legitimasjonshandlinger',
      manageInKeys: 'Administrer i API-nøkler',
      docs: 'Dokumentasjon',
      hideValue: 'Skjul verdi',
      revealValue: 'Vis verdi',
      replace: 'Erstatt',
      set: 'Angi',
      clear: 'Tøm'
    },
    gateway: {
      loading: 'Laster gateway-innstillinger...',
      unavailableTitle: 'Gateway-innstillinger utilgjengelige',
      unavailableDesc: 'Skrivebords-IPC-broen eksponerer ikke gateway-innstillinger.',
      title: 'Gateway-tilkobling',
      envOverride: 'env-overstyring',
      intro:
        'OpenAmer Desktop starter sin egen lokale gateway som standard. Bruk en ekstern gateway når du vil at denne appen skal kontrollere en allerede kjørende OpenAmer-backend på en annen maskin eller bak en betrodd proxy. Velg en profil nedenfor for å gi den sin egen eksterne vert.',
      appliesTo: 'Gjelder for',
      allProfiles: 'Alle profiler',
      defaultConnection: 'Standardtilkobling for hver profil som ikke har egen overstyring.',
      profileConnection: profile =>
        `Tilkobling som kun brukes når «${profile}» er den aktive profilen. Velg Bruk standard gateway for å fjerne overstyringen.`,
      envOverrideTitle: 'Miljøvariabler kontrollerer denne skrivebordsøkten.',
      envOverrideDesc:
        'Fjern OPENAMER_DESKTOP_REMOTE_URL og OPENAMER_DESKTOP_REMOTE_TOKEN for å bruke den lagrede innstillingen nedenfor.',
      modeTitle: 'Modo de conexión',
      localTitle: 'Puerta de enlace local',
      localDesc:
        'Inicia un backend privado de OpenAmer en localhost. Es la opción predeterminada y funciona sin conexión.',
      inheritTitle: 'Usar puerta de enlace predeterminada',
      inheritDesc: 'Elimina la anulación de este perfil y usa la conexión predeterminada.',
      remoteTitle: 'Puerta de enlace remota',
      remoteDesc: 'Conecta este shell de escritorio a un backend remoto de OpenAmer.',
      remoteAuthHint:
        'Las puertas de enlace alojadas usan OAuth o usuario y contraseña; las autoalojadas pueden usar un token de sesión.',
      cloudTitle: 'OpenAmer ਕਲਾਊਡ',
      cloudDesc:
        'Inicia sesión en OpenAmer Cloud y elige entre los agentes de tu cuenta; no es necesario pegar una URL.',
      cloudSignInTitle: 'OpenAmer ਕਲਾਊਡ',
      cloudSignIn: 'Iniciar sesión en OpenAmer Cloud',
      cloudSignedIn: 'Sesión iniciada en OpenAmer Cloud',
      cloudNeedsSignIn: 'Inicia sesión en OpenAmer Cloud para descubrir los agentes de tu cuenta.',
      cloudSignedInDesc: 'Sesión iniciada. Elige un agente a continuación; la sesión se actualiza automáticamente.',
      cloudAgentsTitle: 'Tus agentes',
      cloudOrgPickerTitle: 'Elige una organización',
      cloudOrgSelect: 'Seleccionar',
      cloudOrgChange: 'Cambiar org',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Cargando tus agentes…',
      cloudNoAgents: {
        before: 'No se encontraron agentes en esta cuenta. Crea uno en el ',
        linkText: 'portal de OpenAmer',
        after: ', luego actualiza.'
      },
      cloudRefresh: 'Actualizar',
      cloudConnect: 'Conectar',
      cloudConnecting: 'Conectando…',
      cloudDiscoverFailed: 'No se pudieron cargar tus agentes de OpenAmer Cloud',
      cloudConnectFailed: 'No se pudo conectar con ese agente',
      cloudSignInFailed: 'Error al iniciar sesión en OpenAmer Cloud',
      cloudSignedOutTitle: 'Sesión cerrada en OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesión de OpenAmer Cloud cerrada.',
      cloudConnectedTitle: 'Conectado',
      cloudConnectedPill: 'Conectado',
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudAgentProvisioning: 'Aprovisionando…',
      cloudStatusLabel: status => `Estado: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc: 'URL base para el backend del panel remoto. Se admiten prefijos de ruta, por ejemplo /openamer.',
      probing: 'Comprobando el método de autenticación de esta puerta de enlace…',
      probeError: 'Hindi reach kar paye is gateway ko. URL check karein — auth method tab dikhega jab response aayega.',
      signedIn: 'Sahita',
      signIn: 'Sahita',
      signOut: 'Nirbāhā',
      signInWith: provider => `${provider} ke saath sign in karein`,
      authTitle: 'Sahāya',
      authSignedInPassword:
        'Yeh gateway username aur password use karta hai. Aap signed in hain; session apne aap refresh ho jayega.',
      authSignedInOauth: 'Yeh gateway OAuth use karta hai. Aap signed in hain; session apne aap refresh ho jayega.',
      authNeedsPassword:
        'Yeh gateway username aur password use karta hai. Is desktop app ko authorize karne ke liye sign in karein.',
      authNeedsOauth: provider =>
        `Yeh gateway OAuth use karta hai. Is desktop app ko authorize karne ke liye ${provider} ke saath sign in karein.`,
      tokenTitle: 'Sesa‑token',
      tokenDesc:
        'REST aur WebSocket access ke liye use hone wala dashboard session token. Saved token rakhne ke liye ise khali chhodein.',
      existingToken: value => `Avasthita token ${value}`,
      savedToken: 'sāvakṣita',
      pasteSessionToken: 'Session token paste karein',
      testRemote: 'Remote test karein',
      saveForRestart: 'Agli restart ke liye save karein',
      saveAndReconnect: 'Save aur reconnect karein',
      diagnostics: 'ਤਕਨੀਕੀ ਜਾਂਚ',
      diagnosticsDesc: 'File manager mein desktop.log dekhein — gateway start na hone par yeh kaam aata hai.',
      openLogs: 'Logs kholein',
      incompleteTitle: 'Dūra‑gateway‑apūrṇa',
      incompleteSignIn: 'Remote par switch karne se pehle remote URL dalein aur sign in karein.',
      incompleteToken: 'Remote par switch karne se pehle remote URL aur session token dalein.',
      incompleteSignInTest: 'Test karne se pehle remote URL dalein aur sign in karein.',
      incompleteTokenTest: 'Test karne se pehle remote URL aur session token dalein.',
      enterUrlFirst: 'Pehle remote URL dalein.',
      restartingTitle: 'Gateway connection restart ho raha hai',
      savedTitle: 'Gateway settings save ho gayi',
      restartingMessage: 'OpenAmer Desktop saved settings use karke reconnect karega — shell khula rahega.',
      savedMessage: 'Agli restart ke liye save ho gaya.',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} se connected`,
      reachableTitle: 'Remote gateway reachable hai',
      signedOutTitle: 'Nirbāhita',
      signedOutMessage: 'Remote gateway session clear kar diya gaya.',
      failedLoad: 'Gateway settings load nahi ho payi',
      signInFailed: 'Sign-in fail ho gaya',
      signOutFailed: 'Sign-out fail ho gaya',
      testFailed: 'Remote gateway test fail ho gaya',
      applyFailed: 'Gateway settings apply nahi ho payi',
      saveFailed: 'No se pudieron guardar los ajustes de pasarela',
      sshTitle: 'Conectar vía SSH',
      sshDesc:
        'OpenAmer se inicia en el remoto mediante SSH y se tuneliza a esta app; no hay que iniciar ni exponer nada. Requiere acceso SSH basado en claves al host.',
      sshTrustHint:
        'La primera clave de host presentada es confiable y queda fijada; cambios posteriores fallarán por seguridad.',
      sshHostTitle: 'ਹੋਸਟ',
      sshHostDesc: 'usuario@host, o un alias de Host de ~/.ssh/config.',
      sshHostPick: 'Seleccionar host…',
      sshHostPickTitle: 'ਹੋਸਟ',
      sshHostPickDesc: 'Un alias de Host de ~/.ssh/config, o Personalizado para escribir uno.',
      sshHostCustom: 'Personalizado (manual)…',
      sshUserTitle: 'Usuario',
      sshUserDesc: 'Vacío = ~/.ssh/config o usuario actual.',
      sshUserPlaceholder: 'de ~/.ssh/config',
      sshPortTitle: 'Puerto',
      sshPortDesc: 'Vacío = 22 o el puerto de ~/.ssh/config.',
      sshKeyTitle: 'Archivo de identidad',
      sshKeyDesc: 'Ruta de la clave privada. Vacío = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ruta de OpenAmer (opcional)',
      sshOpenAmerPathDesc: 'Ruta completa al binario remoto de openamer. Vacío = autodetección.',
      sshOpenAmerPathPlaceholder: 'autodetección',
      sshTestConnection: 'Probar SSH',
      sshConnect: 'Conectar',
      sshButtonsHint: 'Guardar se aplica al siguiente inicio. Conectar reconecta ahora.',
      sshReachable: (host, platform) => `Alcanzable: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'Ingrese un host SSH antes de conectar.',
      sshErrUnreachable: 'No se pudo alcanzar el host vía SSH. Revise el host, el puerto y su red.',
      sshErrAuth:
        'Error de autenticación SSH. Cargue su clave en el ssh-agent (ssh-add) o defina un IdentityFile en ~/.ssh/config; OpenAmer ejecuta ssh de forma no interactiva.',
      sshErrHostKey:
        'La clave del host ha CAMBIADO desde la última conexión. Verifique que sea esperado, ejecute ssh-keygen -R <host> y reconecte.',
      sshErrNotInstalled:
        'OpenAmer no está instalado en el host remoto. Instálelo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o defina la ruta de OpenAmer.',
      sshErrPlatform:
        'Plataforma remota no soportada. El modo SSH de OpenAmer Desktop soporta hosts remotos Linux, macOS y Windows.',
      sshErrTimeout: 'Tiempo de espera de conexión SSH agotado. El host puede estar inalcanzable o suspendido.',
      sshErrUpdateRequired: 'Actualice OpenAmer en el host remoto antes de conectar con Desktop SSH.',
      sshErrUnknown: 'Error de conexión SSH.'
    },
    keys: {
      loading: 'Cargando claves API y credenciales...',
      failedLoad: 'Error al cargar claves API',
      empty: 'Nada configurado en esta categoría aún.'
    },
    providers: {
      connectAccount: 'Account‑sambandha',
      haveApiKey: 'API‑kī‑kāraṇaṃ?',
      intro: 'Sahita subscription‑ena — API‑kī‑naṃ copy‑kāraṇaṃ. OpenAmer browser‑sahita sahitaṃ tehi app‑ena.',
      connected: 'Sambandha',
      collapse: 'Samuccaya',
      connectAnother: 'Anyatha‑provider‑sambandha',
      otherProviders: 'Anyatha‑providers',
      disconnect: 'Nirbāhā',
      disconnectInTerminal: 'Nirbāhā (terminal‑nirdesanaṃ removal‑kāraṇaṃ)',
      removeConfirm: provider => `Nivāraṇa ${provider}?`,
      removeExternalGeneric: provider => `${provider} ਦਾ ਪ੍ਰਬੰਧ ਇਸਦੀ ਆਪਣੀ CLI ਰਾਹੀਂ ਹੁੰਦਾ ਹੈ — ਇਸਨੂੰ ਉੱਥੇ ਹਟਾਓ।`,
      removeKeyManaged: provider => `${provider} ਦੀ ਸੰਰਚਨਾ API ਕੁੰਜੀ ਨਾਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸਨੂੰ API ਕੁੰਜੀਆਂ ਵਿੱਚੋਂ ਹਟਾਓ।`,
      removeTerminalConfirm: (provider, command) =>
        `Nirbāhā ${provider}? Eteyāni "${command}" terminal‑ena prāpti‑kāraṇaṃ.`,
      removeTerminalRunning: provider => `Terminal‑ena ${provider} nirbāhā kāryaṃ…`,
      removedTitle: 'Account‑nivāraṇa',
      removedMessage: provider => `${provider} ਹਟਾਇਆ ਗਿਆ।`,
      failedRemove: provider => `${provider} na hātabbaṃ`,
      noProviderKeys: 'Kōpi api-kūni na labhanti.',
      searchKeys: 'Dāyake khojatu…',
      noKeysMatch: 'Khojite dāyaka na labhanti.',
      localEndpoint: {
        title: 'Thāna / nija-antima',
        description: 'OpenAmer anukūla-antime (Zyphra, vLLM, llama.cpp, Ollama, ityādi) nivesatu.'
      },
      loading: 'Dāyaka āgacchanti...'
    },
    sessions: {
      loading: 'Sambhata-sessana āgacchanti…',
      archivedTitle: 'Sambhata-sessana',
      archivedIntro:
        'Sambhata-katha pāśvabhāge na disanti, pana sabbā sandesa rāhantīti. Sidebar-e katha-māre Ctrl/⌘-click karotu.',
      emptyArchivedTitle: 'Walang naka-archive',
      emptyArchivedDesc: 'I-archive ang chat para itago rito.',
      unarchive: 'I-unarchive',
      deletePermanently: 'Burahin nang permanente',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Naibalik na',
      deleteConfirm: title => `Permanenteng burahin ang "${title}"? Hindi na ito mababawi.`,
      autoArchiveTitle: 'Auto-archive ng mga lumang chat',
      autoArchiveDesc:
        'Awtomatikong i-archive ang mga chat na matagal nang hindi ginagamit. Ang mga pinned chat ay hindi ia-archive, at walang buburahin — lilipat lang ang mga archived chat dito.',
      autoArchiveDaysLabel: 'I-archive pagkatapos ng',
      autoArchiveDaysUnit: 'araw na walang aktibidad',
      autoArchiveFailed: 'Hindi na-update ang auto-archive',
      defaultDirTitle: 'Default na directory ng proyekto',
      defaultDirDesc:
        'Dito magsisimula ang mga bagong session maliban kung pumili ka ng iba. Iwanang walang laman para gamitin ang iyong home directory.',
      defaultDirUpdated:
        'Na-update ang default na directory ng proyekto — magsimula ng bagong chat (Ctrl/⌘+N) para magkaroon ng bisa',
      defaultsTo: label => `Default ay ${label}.`,
      change: 'Baguhin',
      choose: 'Pumili',
      clear: 'Linisin',
      notSet: 'Hindi itinakda',
      failedLoad: 'Hindi na-load ang mga archived session',
      unarchiveFailed: 'Bigo ang pag-unarchive',
      deleteFailed: 'Bigo ang pagbura',
      updateDirFailed: 'Hindi na-update ang default directory',
      clearDirFailed: 'Hindi nalinis ang default directory'
    },
    toolsets: {
      loadingConfig: 'Nilo-load ang configuration',
      savedTitle: 'Na-save ang credential',
      savedMessage: key => `Na-update ang ${key}.`,
      removedTitle: 'Naalis ang credential',
      removedMessage: key => `Naalis ang ${key}.`,
      failedSave: key => `Bigo na i-save ang ${key}`,
      failedRemove: key => `Bigo na alisin ang ${key}`,
      failedReveal: key => `Bigo na ipakita ang ${key}`,
      removeConfirm: key => `Alisin ang ${key} mula sa .env?`,
      set: 'Itakda',
      notSet: 'Hindi itinakda',
      selectedTitle: 'Napiling provider',
      selectedMessage: provider => `Aktibo na ang ${provider}.`,
      failedSelect: provider => `Bigo na piliin ang ${provider}`,
      failedLoad: 'Bigo na i-load ang tool configuration',
      noProviderOptions:
        'Ayaṃ upakaraṇasamūho paccayavikkhepānaṃ na atthi — paṭibhāvetvā, paccuppannapaṭipāṭiyā paṭipajjati.',
      noProviders: 'Etassa upakaraṇasamūhassa paccayadāyakā etarahi na labhanti.',
      ready: 'Siddha',
      needsSignIn: 'Pavesanaṃ patthayati',
      needsSetup: 'Paṭṭhāpanaṃ patthayati',
      openamerIncluded: 'OpenAmer abhigamanena saha dinnaṃ — OpenAmer Portal eva pavesitvā saṃkāretuṃ.',
      openamerAuthNeededTitle: 'OpenAmer Portal eva pavesa',
      openamerAuthNeededMessage: provider =>
        `${provider} rakkhitaṃ, pana na saṃkārito yāva tumhe OpenAmer Portal eva pavesatha.`,
      openamerAuthSignIn: 'Pavesa',
      openamerAuthDoneTitle: 'OpenAmer Portal saṃyuttaṃ',
      openamerAuthDoneMessage: 'Tava abhigamapaccayā etarahi kriyāvantā honti.',
      openamerAuthFailed: 'OpenAmer Portal pavesanaṃ na pariyosānaṃ agamāsi.',
      noApiKeyRequired: 'API kiṃ na karaṇīyaṃ.',
      postSetupHint: step =>
        `Ayaṃ paccayo ekavāra paṭṭhāpanaṃ patthayati (${step}). Imaṃ yantamhi pavattati — kiñcid minitāni gaṇhāti.`,
      postSetupInstalledHint: 'Paṭṭhapitaṃ. Punappaṭṭhāpanaṃ kevalaṃ yadi kiñci bhijjitaṃ hoti.',
      postSetupRun: 'Paṭṭhāpanaṃ pavattetu',
      postSetupRerun: 'Punappaṭṭhāpanaṃ pavattetu',
      postSetupInstalled: 'Paṭṭhapitaṃ',
      postSetupRunning: 'Paṭṭhāpayamānaṃ…',
      postSetupStarting: 'Ārabhamānaṃ…',
      postSetupCompleteTitle: 'Paṭṭhāpanaṃ pariyositaṃ',
      postSetupCompleteMessage: step => `${step} paṭṭhapitaṃ.`,
      postSetupErrorTitle: 'Paṭṭhāpanaṃ dosasaha pariyositaṃ',
      postSetupErrorMessage: step => `${step} nivesanaṃ avekkhi.`,
      postSetupFailed: step => `${step} paṭṭhāpanaṃ pavattetun na sakkā.`,
      webSearchActive: backend => `Gavesanā: ${backend}`,
      webExtractActive: backend => `Uddharaṇa: ${backend}`,
      webCapabilityUnset: 'na paṭṭhapitaṃ',
      webUseForSearch: 'Gavesanāya paṭiseva',
      webUseForExtract: 'Uddharaṇāya paṭiseva',
      webUsedForSearch: 'Gavesanā paccayo',
      webUsedForExtract: 'Uddharaṇa paccayo',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} etarahi paṭiggaṇhāti web ${capability}.`,
      failedSelectCapability: provider => `${provider} paṭṭhāpetun na sakkā.`,
      loadingModels: 'Namanapaṭṭhānaṃ ādiyamānaṃ...',
      modelSectionTitle: 'Namana',
      modelCount: count => `${count} namana${count === 1 ? '' : 's'}`,
      modelInUse: 'Pavattamānaṃ',
      modelDefault: 'Mūlaka',
      modelInactiveHint: 'Paṭhamaṃ imaṃ paccayaṃ gaṇhi, atha tassa namanaṃ vikubbe.',
      modelSelectedTitle: 'Modelo seleccionado',
      modelSelectedMessage: model => `${model} se aplica a nuevas sesiones.`,
      failedSelectModel: model => `Error al seleccionar ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend de ejecución',
        loading: 'Comprobando backends de ejecución…',
        failedLoad: 'No se pudieron cargar los backends de terminal',
        ready: 'Listo',
        needsSetup: 'Requiere configuración',
        unavailable: 'No disponible',
        inUse: 'En uso',
        selectedTitle: 'Backend seleccionado',
        selectedMessage: backend =>
          `Los comandos de terminal ahora se ejecutan vía ${backend}. Se aplica a nuevas sesiones.`,
        failedSelect: backend => `Error al seleccionar ${backend}`,
        needsSetupHint:
          'Puede seleccionar este backend ahora; los comandos fallarán hasta que la configuración esté completa.'
      }
    },
    customEndpoints: {
      title: 'ਕਸਟਮ ਐਂਡਪੌਇੰਟ',
      delete: 'ਐਂਡਪੌਇੰਟ ਮਿਟਾਓ',
      emptyTitle: 'ਕੋਈ ਕਸਟਮ ਐਂਡਪੌਇੰਟ ਨਹੀਂ',
      emptyDesc: 'ਹੇਠਾਂ OpenAI-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਜੋੜੋ।',
      providerId: 'ਪ੍ਰਵਾਇਡਰ ID',
      endpointUrl: 'ਐਂਡਪੌਇੰਟ URL',
      defaultModel: 'ਡਿਫਾਲਟ ਮਾਡਲ',
      apiKey: 'API ਕੀ',
      useForNewChats: 'ਨਵੀਆਂ ਚੈਟਾਂ ਲਈ ਵਰਤੋ',
      discover: 'ਮਾਡਲ ਲੱਭੋ',
      newEndpoint: 'ਨਵਾਂ ਐਂਡਪੌਇੰਟ'
    },
    computerUse: {
      checking: 'ਕੰਪਿਊਟਰ ਯੂਜ਼ ਸਥਿਤੀ ਜਾਂਚ ਰਹੀ ਹੈ…',
      installHint: 'ਇਸ ਮਸ਼ੀਨ ਨੂੰ ਚਲਾਉਣ ਲਈ ਹੇਠਾਂ cua-driver ਬੈਕਐਂਡ ਇੰਸਟਾਲ ਕਰੋ।',
      screenRecording: 'ਸਕ੍ਰੀਨ ਰਿਕਾਰਡਿੰਗ',
      driverHealth: 'ਡਰਾਈਵਰ ਸਿਹਤ',
      ready: 'ਕੰਪਿਊਟਰ ਯੂਜ਼ ਤਿਆਰ ਹੈ। ਏਜੰਟ ਨੂੰ ਕਿਸੇ ਐਪ ਨੂੰ ਕੈਪਚਰ ਕਰਨ ਅਤੇ ਆਲੇ-ਦੁਆਲੇ ਕਲਿੱਕ ਕਰਨ ਲਈ ਕਹੋ।'
    },
    uninstall: {
      dangerZone: 'ਖ਼ਤਰਨਾਕ ਜ਼ੋਨ',
      confirm: 'ਅਨਇੰਸਟਾਲ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      action: 'OpenAmer ਅਨਇੰਸਟਾਲ ਕਰੋ',
      guiTitle: 'ਸਿਰਫ਼ Chat GUI ਅਨਇੰਸਟਾਲ ਕਰੋ',
      guiDesc: 'ਇਹ ਡੈਸਕਟਾਪ ਐਪ ਹਟਾਓ। OpenAmer ਏਜੰਟ, ਤੁਹਾਡੀ ਕੌਂਫਿਗ ਅਤੇ ਚੈਟਾਂ ਸਭ ਬਣੀ ਰਹਿੰਦੀਆਂ ਹਨ।',
      guiConsequence: 'ਡੈਸਕਟਾਪ Chat GUI (ਇਹ ਐਪ ਅਤੇ ਇਸ ਦਾ ਡਾਟਾ)',
      liteTitle: 'GUI + ਏਜੰਟ ਅਨਇੰਸਟਾਲ ਕਰੋ, ਮੇਰਾ ਡਾਟਾ ਰੱਖੋ',
      liteDesc: 'ਐਪ ਅਤੇ OpenAmer ਏਜੰਟ ਹਟਾਓ, ਪਰ ਕੌਂਫਿਗ, ਚੈਟਾਂ ਅਤੇ ਸਿਕ੍ਰਿਟ ਭਵਿੱਖਲੀ ਮੁੜ ਇੰਸਟਾਲ ਲਈ ਰੱਖੋ।',
      liteConsequence: 'Chat GUI ਅਤੇ OpenAmer ਏਜੰਟ (ਕੌਂਫਿਗ, ਚੈਟਾਂ ਅਤੇ ਸਿਕ੍ਰਿਟ ਰੱਖੇ ਜਾਂਦੇ ਹਨ)',
      fullTitle: 'ਸਭ ਕੁਝ ਅਨਇੰਸਟਾਲ ਕਰੋ',
      fullDesc: 'ਐਪ, ਏਜੰਟ ਅਤੇ ਸਾਰਾ ਯੂਜ਼ਰ ਡਾਟਾ - ਕੌਂਫਿਗ, ਚੈਟਾਂ, ਨਿਯਤ ਕੰਮ, ਸਿਕ੍ਰਿਟ, ਲੌਗ - ਹਟਾਓ।',
      fullConsequence: 'ਸਭ ਕੁਝ - Chat GUI, OpenAmer ਏਜੰਟ, ਅਤੇ ਤੁਹਾਡੀ ਸਾਰੀ ਕੌਂਫਿਗ, ਚੈਟਾਂ, ਸਿਕ੍ਰਿਟ ਅਤੇ ਲੌਗ'
    },
    billingUi: {
      threshold: 'ਥ੍ਰੈਸ਼ਹੋਲਡ',
      thresholdAria: 'ਆਟੋ-ਰੀਫਿਲ ਥ੍ਰੈਸ਼ਹੋਲਡ',
      reloadTo: 'ਮੁੜ ਲੋਡ ਕਰੋ',
      reloadToAria: 'ਆਟੋ-ਰੀਫਿਲ ਮੁੜ ਲੋਡ ਕਰਨ ਵਾਲੀ ਮਾਤਰਾ',
      turnOffQuestion: 'ਆਟੋ-ਰੀਫਿਲ ਬੰਦ ਕਰੋਂ?',
      turnOff: 'ਬੰਦ ਕਰੋ',
      disable: 'ਨਿਸ਼ਕਿਰਿਆ ਕਰੋ',
      openVerification: 'ਸਤਿਕਰਨ ਪੰਨਾ ਖੋਲ੍ਹੋ',
      dismiss: 'ਬੰਦ ਕਰੋ',
      waiting: 'ਸਤਿਕਰਨ ਲਿੰਕ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ…',
      verifyToContinue: 'ਜਾਰੀ ਰੱਖਣ ਲਈ ਪ੍ਰਮਾਣਿਤ ਕਰੋ',
      openPortal: 'ਪੋਰਟਲ ਖੋਲ੍ਹੋ',
      currentPlan: 'ਮੌਜੂਦਾ ਪਲਾਨ',
      scheduled: 'ਨਿਯੁਕਤ',
      downgrade: 'ਹੇਠਾਂ ਦਰਜਾ',
      backToBilling: 'ਬਿਲਿੰਗ ਤੇ ਵਾਪਸ',
      plans: 'ਪਲਾਨ',
      noPlans: 'ਇਸ ਵਾਰ ਬਦਲਣ ਲਈ ਕੋਈ ਪਲਾਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      tryAgain: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ'
    },
    memoryProvider: {
      loadFailed: error => `Sati-pādakassa saṃvidhānāni āropetuṃ na sakkhiṃsu: ${error}`,
      retry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      loading: 'ਮੈਮੋਰੀ ਪ੍ਰਦਾਤਾ ਸੈਟਿੰਗਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...',
      settingsTitle: label => `${label} ਸੰਵਿਧਾਨਾਨਿ`,
      pillSet: label => `${label} ਠਪਿਤ`,
      pillUnset: label => `${label} ਨ ਠਪਿਤ`,
      fullConfig: 'ਪੂਰੀ ਕੌਂਫਿਗ…'
    }
  },
  messaging: {
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'Vīsama-padabhinna',
        help: 'Paṭhamaṁ, sabbaṁ, vā apagataṁ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ke sarve jane anumajjituṃ',
        help: "Kevalaṁ usahārakena. Satyāya, anumajjita-sūḍhe avahitva ko'pi bottaṃ uttarasaṃvādaṃ paṭissuṭṭhiṃ dassāti."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Gharāya channelāya ID',
        help: 'Yatā channele botu sādhūnaṃ message (cron natthi, reminders) pathetāti.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Gharāya channelāya nāma',
        help: 'Logā ca status-nikkāme gharāya channelāya dassanāya nāma.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage ke sarve jane anumajjituṃ',
        help: 'Satyāya, BlueBubbles anumajjita-sūḍhī pajahitāti.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost ke sarve jane anumajjituṃ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Gharāya channelaṃ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ ke sarve jane anumajjituṃ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ gharāya channelaṃ',
        help: 'Cron deliverykāya default channelaṃ vā gāṇaṃ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ gharāya channelāya nāma'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot ṭokana',
        help: 'Slack app installa kālē OAuth & Permissions gāya bot ṭokanaṃ ādattaṃ.',
        placeholder: 'Slack bot ṭokanaṃ paste karomi'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack app ṭokana',
        help: 'Socket Modekāya āyaṃ app-level ṭokanaṃ ādattaṃ.',
        placeholder: 'Slack app ṭokanaṃ paste karomi'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Anumajjita Slack jana ID',
        help: 'Anusārhana. Commālipahita Slack jana ID.'
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Sevaka URL'
      },
      MATTERMOST_TOKEN: {
        label: 'Bot ṭokana'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Anumajjita jana ID',
        help: 'Anusārhana. Commālipahita Mattermost jana ID.'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'Gharasevaka URL'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Pāpesa ṭokana'
      },
      MATRIX_USER_ID: {
        label: 'Bot jana ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Anumajjita Matrix jana ID',
        help: 'Anusārhana. @user:server ṭhāne Commālipahita jana ID.'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'Āgata signal-cli REST bridgekāya URL.',
        label: 'Saṅketa setu URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telephone numberaṃ',
        help: 'Signal-cli brājge sagahāva nimittaṃ.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Signal upayuggahi vaṭṭabbā.',
        help: 'Anurādhaṃ. Aṅgulibhāvita Signal visesaḷāhanā.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp brājge yojā.',
        help: 'Tadyaṅge vaṭṭanīyena sāyaṃ nishthāpitaṃ. Jānevaṃ yadi atthi, anyathā na ghaṭehi.'
      },
      WHATSAPP_MODE: {
        label: 'Brājga pañhā.'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp upayuggahi vaṭṭabbā.',
        help: 'Anurādhaṃ. Aṅgulibhāvita telephone nimittā vā WhatsApp ID.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Yantaka-ṭokkanaṃ',
        help: 'Yantakaṃ @BotFather saha karohi, atha tassa dinnakaṃ ṭokkanaṃ lepetha.',
        placeholder: 'Telegram yantaka-ṭokkanaṃ lepetha'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Anumatā Telegram upabhogī-IDs',
        help: 'Anumataṃ. @userinfobot mukhato aṅka-IDs komā-vibhajitā. Idaṃ vinā koci tava yantakaṃ DM kātuṃ sakkoti.'
      },
      TELEGRAM_PROXY: {
        label: 'Pariyāya-URL',
        help: 'Telegram niruddha jālesu eva āvassakaṃ.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Yantaka-ṭokkanaṃ',
        help: 'Discord Developer Portal ettha appaṃ karohi, yantakaṃ yojetha, atha tassa ṭokkanaṃ lepetha.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Anumatā Discord upabhogī-IDs',
        help: 'Anumataṃ. Discord upabhogī-IDs komā-vibhajitā.'
      }
    },
    states: {
      connecting: 'Sambandhīyati',
      disabled: 'Nippavattitaṃ',
      fatal: 'Vipatti',
      gateway_stopped: 'Sandesa-dvāraṃ niruddhaṃ',
      not_configured: 'Sajjīkāraṇaṃ atthi',
      pending_restart: 'Punappavattanaṃ atthi',
      retrying: 'Punappayujjati',
      startup_failed: 'Arambho vipanno',
      connected: 'Saṃyutta'
    },
    unknown: 'Aññātaṃ',
    hintPendingRestart: 'Idaṃ pariṇāmaṃ kātuṃ sthiti-paṭṭe sandesa-dvāraṃ punappavattetha.',
    hintGatewayStopped: 'Sambandhituṃ sthiti-paṭṭe sandesa-dvāraṃ pavattetha.',
    credentialsSet: 'Pamāṇāni ṭhapitāni',
    needsSetup: 'Sajjīkāraṇaṃ atthi',
    gatewayStopped: 'Sandesa-dvāraṃ niruddhaṃ',
    getCredentials: 'Pamāṇāni gaṇha',
    openSetupGuide: 'Sajjīkāraṇa-maggaṃ ugghaṭehi',
    required: 'Āvassakaṃ',
    recommended: 'Anumataṃ',
    noTokenNeeded: 'Idaṃ mañcaṃ ettha ṭokkanaṃ na icchati. Uparimaṃ sajjīkāraṇa-maggaṃ upehi, atha heṭṭhā pavattetha.',
    enabled: 'Pavattitaṃ',
    disabled: 'Nippavattitaṃ',
    unsavedChanges: 'Asaṃrakkhitāni pariṇāmāni',
    saving: 'Rakkhīyati...',
    saveChanges: 'Pariṇāme rakkha',
    saved: 'Rakkhitāni',
    replaceValue: 'Vattamānaṃ agghaṃ parivattehi',
    openDocs: 'Lekhanāni ugghaṭehi',
    restartToApply: 'Idaṃ pariṇāmaṃ sandesa-dvāra-punappavattanassa pacchā phalati.',
    restartToReconnect: 'Navāni pamāṇāni sandesa-dvāra-punappavattanassa pacchā phalanti.',
    search: 'Gavesana sandesā...',
    loading: 'Uyyojana sandesā thānanā...',
    loadFailed: 'Sandesā thānanā uyyojituṃ na sakkā',
    advanced: count => `Paṭipanna (${count})`,
    clearField: key => `Vimocana ${key}`,
    enableAria: name => `Sakkaraṇa ${name}`,
    disableAria: name => `Akaraṇa ${name}`,
    platformEnabled: name => `${name} sakkata`,
    platformDisabled: name => `${name} akata`,
    setupSaved: name => `${name} paṭṭhāna rakkhita`,
    keyCleared: key => `${key} vimocita`,
    setupUpdated: name => `${name} paṭṭhāna saṃkhitta.`,
    failedUpdate: name => `${name} saṃkharituṃ na sakkā`,
    failedSave: name => `${name} rakkhituṃ na sakkā`,
    failedClear: key => `${key} vimocituṃ na sakkā`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Vebhookā vijjhiyā...',
    loading: 'Vebhookā lāpayitvā...',
    loadFailed: 'Vebhookā lāyite asañjātā.',
    hint: 'Anuyoga parivāre gahaka ṭhite sahasaṃ puna lāyanti. Apoyutta anuyogā pavāya ghaṭanā paṭikkhejja.',
    empty: 'Vebhookānaṃ anuyoga natthi.',
    disabledTitle: 'Vebhooka gahaka apayutta.',
    disabledBody:
      'Vebhookā sāvaṃ gateway platformā. Iva pavāya HTTP ghaṭanā gahetabbāṃ sāpeti yojā. Chat channelā sāvaṃ vaṭṭabbā, yadi subscription Telegram, Discord, Slack vā añña channelaṃ gahetabbaṃ hoti.',
    enable: 'Vebhookā yojā.',
    enabling: 'Yojāya...',
    enableRow: 'Yojā',
    disableRow: 'Apoyojā',
    delete: 'Nāsaya',
    deleting: 'Nāsanāya...',
    deleted: 'Vebhooka nāsīta.',
    deleteTitle: 'Vebhooka nāsaya',
    deleteDescPrefix: 'Idaṃ nāsayissāmi',
    deleteDescSuffix: '. Na nivartayitum.',
    newSubscription: 'Nava anuyoga',
    restarting: 'Gatewaya puna ṭhāpayitvā...',
    restartNeeded: 'Vebhookā yojitā, phaṭṭi gatewaya puna ṭhāpanā atthi, gahaka online kātuṃ samānam.',
    restartGateway: 'Gatewaya puna ṭhāpā',
    restartingGateway: 'Puna ṭhāpayitvā...',
    enabledRestarting: 'Vebhookā yojitā; gatewaya puna ṭhāpayitvā...',
    all: '(sabba)',
    deliverOnly: 'Sajjaṃva gahetabbaṃ',
    createdTitle: 'Anuyoga sattā.',
    createdSecretHint: 'Gopanā sāvaṃ āyā — sā ekadassanāva.',
    webhookUrl: 'Vebhooka URL',
    secretOnce: 'Gopanā (ekadassanā)',
    done: 'Sijjātaṃ',
    fieldName: 'Nāma',
    fieldNamePlaceholder: 'Yathā `github-push`',
    subscriptions: (count: number) => `Nibandhanāni (${count})`,
    enabled: (name: string) => `Siddha: "${name}"`,
    disabled: (name: string) => `Asiddha: "${name}"`,
    deleteFailed: (name: string) => `Apahāraṃ na siddhaṃ: "${name}"`,
    toggleFailed: (name: string) => `Punappavattanaṃ na siddhaṃ: "${name}"`,
    restartFailed: (detail: string) => `Gāteṭṭi punappavattanaṃ na siddhaṃ${detail}`,
    fieldDescription: 'Vannanā',
    fieldDescriptionPlaceholder: 'Webhook kiccaṃ (sappaṭikūla)',
    fieldEvents: 'Pavattiyo',
    fieldEventsPlaceholder: 'Kommavibhattaṃ, sabbassaṃ khāṇaṃ rakkhatha',
    fieldSkills: 'Sippāni',
    fieldSkillsPlaceholder: 'Kommavibhatta sippanāmāni (sappaṭikūla)',
    fieldDeliver: 'Pesaṃtu',
    fieldDeliverOnly: 'Kevalaṃ payload pesaṃtu',
    fieldPrompt: 'Uddesa',
    fieldPromptPlaceholder: 'Āṇāpanaṃ agentassa yaṃ imaṃ webhook pavattati (sappaṭikūla)',
    nameRequired: 'Nāma avassiyaṃ',
    create: 'Nirujjhatha',
    creating: 'Nirujjhati...',
    created: 'Nirujjhitaṃ',
    createFailed: (detail: string) => `Nirujjhanaṃ na siddhaṃ: ${detail}`,
    copy: 'Nakalatha',
    deliverOptions: {
      log: 'Lekhanā',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Īmeila',
      github_comment: 'GitHub aṭṭhakathā'
    }
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'Ime uttaraṃ anusaya vacanena sanidātave.',
      lateAnswerHint: 'Ekaṃ icchitvā anusaya vacanena sanidātave.',
      other: 'Añña (tava uttaraṃ likhatha)',
      placeholder: 'Tava uttaraṃ likhatha…',
      skip: 'Atikkama',
      skipped: 'Atikkanta',
      continueLabel: 'Pavattetu',
      notReady: 'Visaṃsaṭṭha-yācanā etarahi na siddhā',
      gatewayDisconnected: 'OpenAmer dvāraṃ asaṃyuttaṃ',
      sendFailed: 'Visaṃsaṭṭha-paṭisaddaṃ pesituṃ na sakkā',
      loadingQuestion: 'Pañhaṃ uyyojento…',
      lateAnswer: (question, choice) => `Re: "${question}" — ਮੇਰਾ ਜਵਾਬ: ${choice}`
    },
    tool: {
      code: 'Kōḍa',
      copyCode: 'Kōḍaṃ copi-kānaṃ',
      renderingImage: 'Citraṃ pātayitave',
      copyOutput: 'Nikkaṃ copi-kānaṃ',
      copyCommand: 'Ājñā copi-kānaṃ',
      copyContent: 'Atthaṃ copi-kānaṃ',
      copyUrl: 'Yali copi-kānaṃ',
      copyResults: 'Vipātā copi-kānaṃ',
      copyQuery: 'Paññā copi-kānaṃ',
      copyFile: 'Bhājanaṃ copi-kānaṃ',
      copyPath: 'Maggā copi-kānaṃ',
      outputAlt: 'Upayogga nikkamma',
      rawResponse: 'Suddha uttaraṃ',
      copyActivity: 'Kiccākāraṃ copi-kānaṃ',
      recoveredOne: '1 hatthāya aparādhaṃ passitvā pasāya āgataṃ',
      failedOne: '1 hattha aparādhī',
      statusRunning: 'Dabbaṃ',
      statusError: 'Aparādha',
      statusRecovered: 'Pasāya āgataṃ',
      statusDone: 'Sammā kattaṃ',
      actions: {
        read: 'Adhiyāta',
        reading: 'Adhiyānaṃ',
        opened: 'Vivaritaṃ',
        opening: 'Vivaranaṃ',
        failedToOpen: 'Vivaritum aparādhī',
        searched: 'Palitaṃ',
        searching: 'Palāyi',
        ran: 'Dabbaṃ',
        running: 'Dabbaṃ',
        ranCode: 'Kōḍaṃ dabbaṃ',
        runningCode: 'Likhaṇaṃ'
      },
      prefixes: {
        browser: 'Bhāūsara',
        web: 'Jāla'
      },
      titles: {
        browser_click: {
          done: 'Pagēyaṃ aṅgaṃ ṭikkaṃ',
          pending: 'Pagēyaṃ aṅgaṃ ṭikki',
          pendingAction: 'Ṭikki'
        },
        browser_fill: {
          done: 'Byāḷiṃ kṣetraṃ puritaṃ',
          pending: 'Byāḷiṃ kṣetraṃ puriyantaṃ',
          pendingAction: 'Pūraṇa'
        },
        browser_navigate: {
          done: 'Pāṭhaṃ bhāvitaṃ',
          pending: 'Pāṭhaṃ bhavantaṃ',
          pendingAction: 'Bhavana'
        },
        browser_snapshot: {
          done: 'Pāṭhāparāvaraṇaṃ gahitaṃ',
          pending: 'Pāṭhāparāvaraṇaṃ gahantaṃ',
          pendingAction: 'Gahana'
        },
        browser_take_screenshot: {
          done: 'Chāyāgrahaṃ gahitaṃ',
          pending: 'Chāyāgrahaṃ gahantaṃ',
          pendingAction: 'Gahana'
        },
        browser_type: {
          done: 'Pāṭhe likhitaṃ',
          pending: 'Pāṭhe likhiyantaṃ',
          pendingAction: 'Likhana'
        },
        clarify: {
          done: 'Paññā kathītā',
          pending: 'Paññā kathiyamānā',
          pendingAction: 'Kathana'
        },
        cronjob: {
          done: 'Kālakala kamma',
          pending: 'Kālakalaṃ kammaṃ paṭibhāgyaṃ',
          pendingAction: 'Paṭibhāgana'
        },
        edit_file: {
          done: 'File saṃskṛtaṃ',
          pending: 'File saṃskriyamaṃ',
          pendingAction: 'Saṃskra'
        },
        execute_code: {
          done: 'Kodaṃ rañjitaṃ',
          pending: 'Lekhana',
          pendingAction: 'Lekhana'
        },
        image_generate: {
          done: 'Citram uttātaṃ',
          pending: 'Citram uttājantaṃ',
          pendingAction: 'Uttājana'
        },
        list_files: {
          done: 'File saṃgahitaṃ',
          pending: 'File saṃgaha',
          pendingAction: 'Saṃgaha'
        },
        patch: {
          done: 'File vadhitaṃ',
          pending: 'File vadhiyamaṃ',
          pendingAction: 'Vadhana'
        },
        read_file: {
          done: 'File vaḷitaṃ',
          pending: 'File vaḷiyamaṃ',
          pendingAction: 'Vaḷana'
        },
        search_files: {
          done: 'File avesitaṃ',
          pending: 'File adesiyamaṃ',
          pendingAction: 'Adesana'
        },
        session_search_recall: {
          done: 'Sesanā-itihāsaṃ gavesitaṃ',
          pending: 'Sesanā-itihāsaṃ gavesamāno',
          pendingAction: 'Gavesamāno'
        },
        terminal: {
          done: 'Āṇā paṭipajjitaṃ',
          pending: 'Āṇā paṭipajjamāno',
          pendingAction: 'Pavattamāno'
        },
        todo: {
          done: 'Karaṇīyāni paṭisaṃskāritāni',
          pending: 'Karaṇīyāni paṭisaṃskāramāno',
          pendingAction: 'Paṭisaṃskāramāno'
        },
        vision_analyze: {
          done: 'Cittaṃ parīkṣitaṃ',
          pending: 'Cittaṃ parīkṣamāno',
          pendingAction: 'Parīkṣamāno'
        },
        web_extract: {
          done: 'Jāla-paṇṇaṃ paṭhitaṃ',
          pending: 'Jāla-paṇṇaṃ paṭhamāno',
          pendingAction: 'Paṭhamāno'
        },
        web_search: {
          done: 'Jālaṃ gavesitaṃ',
          pending: 'Jālaṃ gavesamāno',
          pendingAction: 'Gavesamāno'
        },
        write_file: {
          done: 'Lekhaṃ saṃskāritaṃ',
          pending: 'Lekhaṃ saṃskāramāno',
          pendingAction: 'Saṃskāramāno'
        }
      },
      recoveredMany: count => `${count} ਅਸਫਲ ਕਦਮਾਂ ਤੋਂ ਬਾਅਦ ਬਹਾਲ ਹੋਇਆ`,
      failedMany: count => `${count} ਕਦਮ ਅਸਫਲ ਰਹੇ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ਚਲਾ ਰਿਹਾ ਹੈ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ਚਲਾ ਰਿਹਾ ਹੈ ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Sessaṃ āropīyati',
      showEarlier: 'Purima-saṃdese dassaya',
      loadingResponse: 'OpenAmer paṭivacanaṃ āropeti',
      thinking: 'Cintā',
      copy: 'Anukarohi',
      refresh: 'Navīkarohi',
      moreActions: 'Adhikāni kammāni',
      branchNewChat: 'Nava-saṃlapamhi sākhā',
      dismissError: 'Dosam apanayatu',
      readAloudFailed: 'Uccasadda-pāṭho vigato',
      preparingAudio: 'Saddaṃ saṃskaronto…',
      stopReading: 'Pāṭhaṃ nivattetu',
      readAloud: 'Uccasadda-pāṭhaṃ karohi',
      editMessage: 'Saṃdesaṃ saṃskarehi',
      expandMessage: 'Saṃdesaṃ vitthārehi',
      scrollToBottom: 'Talam otarehi',
      stop: 'Ṭhapetu',
      restorePrevious: 'Purimaṃ saṅgahitaṃ ṭhānaṃ paṭiyādehi',
      restoreCheckpoint: 'Saṅgahitaṃ ṭhānaṃ paṭiyādehi',
      restoreFromHere: 'Saṅgahitaṃ ṭhānaṃ paṭiyādehi — imaṃ āṇāpanaṃ punaṃ pavattehi',
      restoreTitle: 'Imasmiṃ saṅgahite ṭhāne paṭiyādetabbaṃ?',
      restoreBody: 'Imaṃ āṇāpanaṃ pacchā sabbaṃ saṃlapā apanītaṃ hoti, āṇāpanañ ca idhato punaṃ pavattati.',
      restoreConfirm: 'Paṭiyādehi ca punaṃ pavattehi',
      restoreNext: 'Pacchimakaṃ saṅgahitaṃ ṭhānaṃ paṭiyādehi',
      goForward: 'Uttaraṃ gaccha',
      sendEdited: 'Saṃskāritaṃ saṃdesaṃ pesahehi',
      attachingFile: 'Saṃyojento…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `ਅੱਜ, ${time}`,
      yesterday: time => `ਕੱਲ੍ਹ, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer dvāraṃ asaṃyuttaṃ',
      sendFailed: 'Anumodanā-paṭisaddaṃ pesituṃ na sakkā',
      run: 'Pavattehi',
      command: 'Āṇāpana',
      moreOptions: 'Adhikāni anumodanā-voliopāni',
      allowSession: 'Imaṃ saṃsattiṃ anujānāhi',
      alwaysAllowMenu: 'Sabbadā anujānāhi…',
      jumpToApproval: 'Anumodanā vaṭṭati',
      reject: 'Paṭikkhipahehi',
      alwaysTitle: 'Imaṃ āṇāpanaṃ sabbadā anujānātabbaṃ?',
      alwaysAllow: 'Sabbadā anujānāhi',
      alwaysDescription: pattern =>
        `ਇਹ ਤੁਹਾਡੀ ਸਥਾਈ ਇਜਾਜ਼ਤ ਸੂਚੀ (~/.openamer/config.yaml) ਵਿੱਚ “${pattern}” ਪੈਟਰਨ ਜੋੜਦਾ ਹੈ। OpenAmer ਇਸ ਤਰ੍ਹਾਂ ਦੇ ਕਮਾਂਡਾਂ ਲਈ ਦੁਬਾਰਾ ਨਹੀਂ ਪੁੱਛੇਗਾ — ਇਸ ਸੈਸ਼ਨ ਵਿੱਚ ਜਾਂ ਭਵਿੱਖ ਵਿੱਚ।`
    }
  },
  preview: {
    overwrite: 'Pabhipādaya',
    discardReload: 'Apajaha & puna āruya',
    console: {
      deselect: 'Ālayaṁ apasādhāraya',
      select: 'Ālayaṁ sādhāraya',
      copyFailed: 'Lekhaka-vaṇaṁ kopi kituṁ asakkhi',
      copyEntry: 'Idaṁ ālayaṁ kopi',
      sendEntry: 'Idaṁ ālayaṁ chataya pathaya',
      resize: 'Pasīkkhana lehakāya vitarādaya',
      title: 'Pasīkkhana Lekhaka',
      sendToChat: 'Chataya pathaya',
      copySelected: 'Sādhitaṁ katipāṭe kopi',
      copyAll: 'Sabbaṁ katipāṭe kopi',
      copy: 'Kopi',
      clear: 'Sudodhaya',
      empty: 'Lekhakena message nāma aññe.',
      promptHeader: 'Pasīkkhana lehaka:',
      sentTitle: 'Chataya pathitaṁ.',
      messages: count => `${count} ਕੰਸੋਲ ਸੰਦੇਸ਼`,
      selected: count => `${count} ਚੁਣਿਆ ਗਿਆ`,
      sentMessage: count => `${count} ਲੌਗ ਪ੍ਰਵੇਸ਼ ${count === 1 ? 'y' : 'ies'} ਕੰਪੋਜ਼ਰ ਵਿੱਚ ਜੋੜਿਆ ਗਿਆ`
    },
    web: {
      appFailedToBoot: 'Pasīkkhanā appayā ārohanaṁ kituṁ asakkhi.',
      serverNotFound: 'Serveraṁ na labhi.',
      failedToLoad: 'Pasīkkhanaṁ āruyituṁ asakkhi.',
      tryAgain: 'Yāhūti punā',
      restarting: 'OpenAmer puna āruyate...',
      askRestart: 'OpenAmerā serveraṁ puna āruyaneññā.',
      restartingTitle: 'Pasīkkhana serveraṁ puna āruyati',
      restartingMessage: 'OpenAmer paccataraṁ kammantaṁ karoti. Progressāya pasīkkhana lehakena sākacchāhi.',
      restartFailed: 'Serveraṁ puna āruyituṁ asakkhi.',
      hideConsole: 'Pasīkkhana lehakena guhaya',
      showConsole: 'Pasīkkhana lehakena pāpesi',
      hideDevTools: 'Pasīkkhana DevTools guhaya',
      openDevTools: 'Pasīkkhana DevToolsāva āroha',
      unknownError: 'Avijñātaṁ errorā.',
      restartedTitle: 'Pasīkkhana serveraṁ puna āruyitaṁ',
      reloadingNow: 'Avaṁ pasīkkhanaṁ puna āruyati.',
      restartFailedTitle: 'Pasīkkhanaṁ puna āruyituṁ asakkhi.',
      restartFailedMessage: 'OpenAmer serveraṁ puna āruyituṁ asakkhi.',
      stillWorking:
        'OpenAmerañcaeva atthataṁ karoti, yadiñca puna āruyana-phalaṁ naññāgaṁ. Serveraṁ commandaṁ mukhatasāyaṁ dhāvamaṁ labhati veyyā.',
      workspaceReloading: 'Karmakṣetraṁ parivattitaṁ, pasīkkhanaṁ puna āruyati.',
      moduleMimeDescription:
        'Module scriptānaṁ MIME typeaṁ aññathā pīyitā. Adhobhāgiyaṁ vāti puggha static file serve sevarehi Vite/React appayaṁ, na pana project dev serveraṁ pīyitā.',
      unreachableDescription: 'Pasīkkhana paṇṇaṁ pāpuṇituṁ asakkhi.',
      fallbackTitle: 'Pasīkkhana',
      lookingRestart: taskId =>
        `OpenAmer ਇੱਕ ਪ੍ਰੀਵਿਊ ਸਰਵਰ ਦੀ ਭਾਲ ਕਰ ਰਿਹਾ ਹੈ ਤਾਂ ਜੋ ਉਸਨੂੰ ਮੁੜ ਚਾਲੂ ਕੀਤਾ ਜਾ ਸਕੇ (${taskId})`,
      startRestartFailed: message => `ਸਰਵਰ ਮੁੜ ਚਾਲੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ਨੇ ਪ੍ਰੀਵਿਊ ਸਰਵਰ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰਨਾ ਪੂਰਾ ਕਰ ਲਿਆ ਹੈ ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ਸਰਵਰ ਮੁੜ ਚਾਲੂ ਕਰਨ ਵਿੱਚ ਅਸਫਲ: ${message}`,
      fileChanged: url => `ਫਾਈਲ ਬਦਲੀ ਗਈ, ਪ੍ਰੀਵਿਊ ਨੂੰ ਰੀਲੋਡ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ: ${url}`,
      filesChanged: (count, url) => `${count} ਫਾਈਲ ਬਦਲਾਅ, ਪ੍ਰੀਵਿਊ ਨੂੰ ਰੀਲੋਡ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ: ${url}`,
      watchFailed: message => `ਪ੍ਰੀਵਿਊ ਫਾਈਲ ਦੀ ਨਿਗਰਾਨੀ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ: ${message}`,
      loadFailedConsole: (code, message) => `ਲੋਡ ਅਸਫਲ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ਖੋਲ੍ਹੋ ${url}`
    },
    editing: 'Sampādanā',
    unsavedChanges: 'Asaṃrakkhitāni pariṇāmāni',
    diskChangedTitle: 'Faila diskasmiṃ parivattitaṃ',
    diskChangedBody:
      'Ayaṃ faila tava vivaraṇato pacchā parivattito. Tava saṃkharaṇena upari likhāhi, udāhu tava sampādanāni chaḍḍetvā puna āropaya?',
    edit: 'Saṃskarehi',
    tab: 'ਝਲਕ',
    closeTab: label => `ਬੰਦ ${label}`,
    closeOthers: 'ਬਾਕੀ ਬੰਦ ਕਰੋ',
    closeToRight: 'ਸੱਜੇ ਬੰਦ ਕਰੋ',
    closeAll: 'ਸਭ ਬੰਦ ਕਰੋ',
    closePane: 'ਝਲਕ ਪੈਨ ਬੰਦ ਕਰੋ',
    loading: 'ਝਲਕ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
    unavailable: 'ਝਲਕ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
    opening: 'ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    hide: 'ਲੁਕਾਓ',
    openPreview: 'ਝਲਕ ਖੋਲ੍ਹੋ',
    openInBrowser: 'ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਖੋਲ੍ਹੋ',
    linkHint: 'ਝਲਕ ਪੈਨ ਲਈ ⌘/Ctrl-ਕਲਿੱਕ ਕਰੋ',
    sourceLineTitle: 'ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ · ਵਿਆਪ ਕਰਨ ਲਈ ਸ਼ਿਫਟ-ਕਲਿੱਕ ਕਰੋ · ਸੰਪਾਦਕ ਵੱਲ ਖਿੱਚੋ',
    source: 'ਸਰੋਤ',
    renderedPreview: 'ਝਲਕ',
    diff: 'ਅੰਤਰ',
    unknownSize: 'ਅਣਜਾਣ ਆਕਾਰ',
    binaryTitle: 'ਇਹ ਬਾਇਨਰੀ ਫਾਈਲ ਜਿਵੇਂ ਲੱਗਦਾ ਹੈ',
    binaryBody: label => `${label} ਦਾ ਝਲਕ ਲੈਂਦੇ ਹੋਏ ਲਿਖਤ ਅਪਠਣਯੋਗ ਹੋ ਸਕਦੀ ਹੈ।`,
    largeTitle: 'ਇਹ ਫਾਈਲ ਵੱਡੀ ਹੈ',
    largeBody: (label, size) => `${label} ${size} ਹੈ। OpenAmer ਸਿਰਫ਼ ਪਹਿਲੇ 512 KB ਹੀ ਦਿਖਾਏਗਾ।`,
    previewAnyway: 'ਫਿਰ ਵੀ ਝਲਕ ਲਓ',
    truncated: 'ਪਹਿਲੇ 512 KB ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਾਂ।',
    noInlineTitle: 'ਕੋਈ ਇਨਲਾਈਨ ਝਲਕ ਨਹੀਂ ਹੈ।',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ਅਜੇ ਵੀ ਸੰਦਰਭ ਵਜੋਂ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।`,
    saveFailed: message => `ਬਚਾਇਆ ਨਹੀਂ ਜਾ ਸਕਿਆ: ${message}`
  },
  desktop: {
    noClipboardImage: 'Khipidoḷiyā chāyā na khojati',
    clipboardPasteFailed: 'Khipidoḷiyā lehanaṃ asatthata',
    dropFiles: 'Kāila ṭhapana',
    handoff: {
      pickPlatform: 'Thānapattaṃ ghoṭaya',
      timedOut: 'Dvārāya apatipābanāya uttiyañjā. `openamer gateway` āgacchati vā?',
      success: platform => `${platform} ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ। ਇੱਥੇ ਕਿਸੇ ਵੀ ਵੇਲੇ ਮੁੜ ਜਾਰੀ ਕਰੋ।`,
      systemNote: platform => `↻ ${platform} ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ — ਇੱਥੇ ਕਿਸੇ ਵੀ ਵੇਲੇ ਮੁੜ ਜਾਰੀ ਕਰੋ।`,
      failed: error => `ਸੌਂਪਣਾ ਅਸਫਲ: ${error}`
    },
    imageAttach: 'Rūpapaṭibandha',
    imageWriteFailed: 'Rūpaṃ ḍisake likhituṃ na sakkhi.',
    imageAttachFailed: 'Rūpapaṭibandho asiddho',
    attachImages: 'Rūpāni paṭibandhetha',
    clipboard: 'Paṭilekhaka',
    audioReadFailed: 'Luṭṭha saddaṃ paṭhituṃ na sakkā',
    sessionUnavailable: 'Sesanā alabhamānā',
    createSessionFailed: 'Nava sesanā kātuṃ na sakkā',
    promptFailed: 'Āhaññā vigatā',
    providerCredentialRequired: 'Paṭhamaṃ saṃdesaṃ pesetuṃ pure datā akkharapaṭibhāgaṃ yojetha.',
    emptySlashCommand: 'suñña sīsa āṇā',
    desktopCommands: 'paṭibhāga āṇā',
    yoloArmed: 'YOLO sannaddha imasmiṃ kathāya',
    yoloOff: 'YOLO nikkhita',
    yoloToggleFailed: 'YOLO ūhātuṃ asakkhi',
    unknownProfile: 'aparicita paricaya',
    setProfileFailed: 'paricaya ṭhapetuṃ asiddha',
    sttDisabled: 'vācāya paṭhama niyamettha nikkhita',
    stopFailed: 'nirodha asiddha',
    regenerateFailed: 'punanimmāna asiddha',
    editFailed: 'saṃskāra asiddha',
    resumeFailed: 'punappavattana asiddha',
    resumeStrandedTitle: 'imaṃ sattiṃ āharituṃ asakkhi',
    resumeStrandedBody:
      'imaṃ sattiṃ saṃyoga asiddha, sakicca punarāyogo nikkhita. dvāra pavattentaṃ jānātha, punarāyogetha.',
    resumeRetry: 'punarāyogetha',
    nothingToBranch: 'shākhāya kiñci natthi',
    branchNeedsChat: 'kathā ārabhatha vā punappavattetha pubbe shākhāya',
    sessionBusy: 'satti vyāpārita',
    branchStopCurrent: 'etaraṃ vattaṃ nirodhetha pubbe imaṃ kathaṃ shākhāya',
    branchNoText: 'ayaṃ sandesa shākhāya vacanaṃ na labhati',
    branchFailed: 'shākhā asiddha',
    deleteFailed: 'apagama asiddha',
    archived: 'saṃghīta',
    archiveFailed: 'saṃghītikaraṇa asiddha',
    cwdChangeFailed: 'kammaṭṭhāna vipariṇāma asiddha',
    cwdStagedTitle: 'kammaṭṭhāna saṃhita',
    cwdStagedMessage: 'paṭibhāga pacchima punappavattetha cwd vipariṇāma imasmiṃ kriyāyamāne sattiṃ āyojetuṃ',
    modelSwitchFailed: 'rūpa ūhāra asiddha',
    sessionExported: 'satti niggahita',
    sessionExportFailed: 'satti niggahituṃ asakkhi',
    imageSaved: 'paṭimā rakkhitā',
    downloadStarted: 'orohana ārabhita',
    restartToUseSaveImage: 'OpenAmer paṭibhāga punappavattetha paṭimā rakkhituṃ',
    restartToSaveImages: 'OpenAmer paṭibhāga punappavattetha paṭimāyo rakkhituṃ',
    imageDownloadFailed: 'paṭimā orohana asiddha',
    openImage: 'paṭimā vivaretha',
    downloadImage: 'paṭimā orohatha',
    savingImage: 'paṭimā rakkhiyamānā',
    imagePreviewFailed: 'paṭimā pubbadassana asiddha',
    skillCommandsAvailable: count => `${count} ਸਕਿਲ ਹੁਕਮ ਉਪਲਬਧ ਹਨ।`,
    warningLine: message => `ਚੇਤਾਵਨੀ: ${message}`,
    yoloSystem: active => `ਇਸ ਸੈਸ਼ਨ ਲਈ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `ਪ੍ਰੋਫ਼ਾਈਲ: ${current}। ਹੋਰ ਪ੍ਰੋਫ਼ਾਈਲ ਵਿੱਚ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰਨ ਲਈ /profile <name> ਵਰਤੋ ਜਾਂ «ਨਵਾਂ ਸੈਸ਼ਨ» ਚੋਣਕਾਰ ਵਰਤੋ।`,
    noProfileNamed: (target, available) => `${target} ਨਾਂ ਦੀ ਕੋਈ ਪ੍ਰੋਫ਼ਾਈਲ ਨਹੀਂ। ਉਪਲਬਧ: ${available}`,
    newChatsProfile: name => `ਨਵੀਆਂ ਗੱਲਬਾਤਾਂ ਵਿੱਚ ਪ੍ਰੋਫ਼ਾਈਲ ${name} ਵਰਤੀ ਜਾਵੇਗੀ।`,
    branchTitle: n => `ਮਸੌਦਾ: ਸ਼ਾਖਾ #${n}`
  },
  errors: {
    genericFailure: 'Kañci khaḍi byāpādi',
    boundaryTitle: 'Vivaṇe khaḍi bhijji',
    boundaryDesc: 'Dassanā anācāra-khaḍimā paccati. Tepīkathā ca settaṃ ca pariyārakkhitāni.',
    reloadWindow: 'Jānakasāya punena āropaya',
    openLogs: 'Tala loga āroha'
  },
  ui: {
    search: {
      clear: 'Anvesana apriya'
    },
    pagination: {
      label: 'Paññojanā',
      previous: 'Pubba',
      previousAria: 'Pubba paṇṇāya gaccha',
      next: 'Agama',
      nextAria: 'Aga paṇṇāya gaccha'
    },
    sidebar: {
      title: 'Passimā bhāga',
      description: 'Mobilasidebaraṃ dassati',
      toggle: 'Passimā bhāga vaṭṭa'
    }
  },
  commandCenter: {
    sectionEntries: {
      usage: {
        title: 'Payoga phalaka',
        detail: 'Ṭokana, byaya, sippa-kamma'
      },
      sessions: {
        title: 'ਸੈਸ਼ਨ ਪੈਨਲ',
        detail: 'ਸੈਸ਼ਨ ਖੋਜੋ, ਪਿਨ ਕਰੋ ਅਤੇ ਪ੍ਰਬੰਧ ਕਰੋ'
      },
      system: {
        title: 'ਸਿਸਟਮ ਪੈਨਲ',
        detail: 'ਗੇਟਵੇ ਸਥਿਤੀ, ਲੌਗ, ਮੁੜ ਚਾਲੂ/ਅੱਪਡੇਟ'
      }
    },
    providerNavigate: 'Vicara',
    providerSessions: 'Sannipātā',
    refresh: 'Navaṃ karohi',
    refreshing: 'Navaṃ karonto...',
    noResults: 'Na samānāni phalāni labbhanti.',
    pinSession: 'Sannipātaṃ bandhāhi',
    unpinSession: 'Sannipātaṃ muñcāhi',
    exportSession: 'Sannipātaṃ nīharāhi',
    deleteSession: 'Sannipātaṃ vināsehi',
    noSessions: 'Na sannipātā tāva.',
    gatewayRunning: 'Sandesa-dvāraṃ pavattati',
    gatewayStopped: 'Sandesa-dvāraṃ niruddhaṃ',
    restartGateway: 'Dvāraṃ puna ārabhāhi',
    gatewayRestartFailed: 'Dvāra-punārambho viphalo.',
    updateOpenAmer: 'OpenAmer navaṃ karohi',
    actionRunning: 'Pavattati',
    actionDone: 'Kataṃ',
    actionFailed: 'Viphalo',
    actionStartedWaiting: 'Kammaṃ āraddhaṃ, ṭhitiṃ āgamayamāno...',
    loadingStatus: 'Ṭhitiṃ āropayamāno...',
    recentLogs: 'Navatara lekhā',
    noLogs: 'Na lekhā āropitā tāva.',
    statSessions: 'Sannipātā',
    statApiCalls: 'API pakkosā',
    statTokens: 'Ṭokana anto/bahi',
    statCost: 'Anumita byaya',
    loadingUsage: 'Payogaṃ āropayamāno...',
    retry: 'Puna vāyamāhi',
    dailyTokens: 'Divasika ṭokanāni',
    input: 'Pavesa',
    output: 'Niggama',
    noDailyActivity: 'Na divasikaṃ kammaṃ.',
    topModels: 'Aggā paṭimā',
    noModelUsage: 'Na paṭimānaṃ payogo tāva.',
    topSkills: 'Aggā sippāni',
    noSkillActivity: 'Na sippa-kammaṃ tāva.',
    logFile: 'Lekhā-paṇṇa',
    logLevel: 'Bhūmi',
    close: 'Shut the command hub',
    paletteTitle: 'Command chest',
    back: 'Aft',
    searchPlaceholder: 'Seek voyages, sights, and deeds',
    goTo: 'Sail to',
    goToSession: 'Sail to voyage',
    branches: 'Boughs',
    commands: 'Orders',
    startInBranch: branch => `New parley in ${branch}`,
    commandCenter: 'Command Hub',
    appearance: 'Look',
    settings: 'Gear',
    changeTheme: 'Swap flag',
    changeColorMode: 'Swap hue mode…',
    pets: {
      title: 'Critters',
      placeholder: 'Seek critters…',
      loading: "Loadin' critter gallery…",
      error: "Can't reach the critter gallery.",
      staleBackend: 'Reboot OpenAmer to use critters — the aft code be older than this.',
      empty: "No matchin' critters.",
      turnOff: 'Extinguish',
      turnOn: 'Ignite',
      installed: 'Fitted',
      generatedTag: 'Conjured',
      adoptFailed: "Can't adopt that critter.",
      toggleFailed: "Can't flip that critter.",
      noneAvailable: 'No critters avail — choose one below to fit.'
    },
    generatePet: {
      title: 'Conjure a critter',
      placeholder: 'Describe a critter to conjure…',
      promptHint: 'Scrawl a description, then hit Enter to sketch four looks.',
      readyHint: 'Hit Enter to sketch four looks from yer description.',
      generate: 'Conjure',
      generating: "Conjurin'…",
      retry: 'Try again',
      hatch: 'Uppajjana',
      spawning: "Spawnin'…",
      hatching: "Hatchin' yer critter…",
      hatchingSub: "Bringin' it to life…",
      hatched: '¡Ha nacido!',
      hatchRow: (_state, done, total) => `Bocetando fotograma ${done} de ${total}…`,
      hatchComposing: 'Ensamblando…',
      hatchSaving: 'Casi listo…',
      namePlaceholder: 'Nombra a tu mascota',
      staleBackend: 'Actualiza OpenAmer para generar mascotas.',
      backgroundHint: 'Puedes cerrar esto; OpenAmer te notificará al terminar.',
      slowProviderHint: 'Esto puede tardar varios minutos',
      remix: 'Remezclar',
      remixConfirmTitle: '¿Remezclar este aspecto?',
      remixConfirmBody:
        'Esto genera un nuevo conjunto de borradores usando este como base. Puede tardar varios minutos.',
      genericError: 'Error de generación: reintenta o elige una sugerencia.',
      referenceImageTooLarge: 'La imagen de referencia es demasiado grande. Usa una de menos de 16 MB.',
      referenceImageInvalid: 'No se pudo leer la imagen de referencia. Prueba con PNG, JPG, WebP o GIF.',
      adopt: 'Adoptar',
      startOver: 'Empezar de nuevo'
    },
    installTheme: {
      title: 'Instalar tema…',
      pageTitle: 'Instalar tema',
      placeholder: 'Buscar en el Marketplace de VS Code...',
      loading: 'Buscando en el Marketplace...',
      error: 'No se pudo conectar con el Marketplace.',
      empty: 'No hay temas coincidentes.',
      install: 'Instalar',
      installing: 'Instalando...',
      installed: 'Instalado',
      installs: count => `${count} instalaciones`
    },
    settingsFields: 'Campos de ajustes',
    mcpServers: 'Servidores MCP',
    archivedChats: 'Chats archivados',
    sections: {
      maintenance: 'Mantenimiento',
      sessions: 'Sesiones',
      system: 'Sistema',
      usage: 'Uso'
    },
    sectionDescriptions: {
      maintenance: 'Datos de diagnóstico, copias de seguridad, curador y memoria',
      sessions: 'Buscar y gestionar sesiones',
      system: 'Estado, registros y acciones del sistema',
      usage: 'Actividad de tokens, costes y habilidades a lo largo del tiempo'
    },
    nav: {
      newChat: {
        title: 'Nueva sesión',
        detail: 'Iniciar una sesión nueva'
      },
      settings: {
        title: 'Ajustes',
        detail: 'OpenAmer desktop-aṃ niyamatu'
      },
      skills: {
        title: 'Sakkhitāni',
        detail: 'Skill-āni, upakaraṇāni, saha MCP server-āni'
      },
      messaging: {
        title: 'ਸੁਨੇਹਾ',
        detail: 'ਟੈਲੀਗ੍ਰਾਮ, ਸਲੈਕ, ਡਿਸਕਾਰਡ ਅਤੇ ਹੋਰ ਸੈਟ ਅੱਪ ਕਰੋ'
      },
      artifacts: {
        title: 'ਰਚਨਾਵਾਂ',
        detail: 'ਬਣਾਏ ਨਤੀਜਿਆਂ ਬ੍ਰਾਊਜ਼ ਕਰੋ'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ਸਰਗਰਮ ਸੈਸ਼ਨ ${count}`,
    days: count => `${count} ਦਿਨ`,
    actualCost: cost => `ਵਾਸਤਵਿਕ ${cost}`,
    noUsage: period => `ਪਿਛਲੇ ${period} ਦਿਨਾਂ ਵਿੱਚ ਕੋਈ ਵਰਤੋਂ ਨਹੀਂ।`,
    actions: count => `${count} ਕਾਰਵਾਈਆਂ`,
    logSearchPlaceholder: 'ਲੌਗ ਲਾਈਨਾਂ ਫਿਲਟਰ ਕਰੋ...',
    maintenance: {
      runOps: 'ਰੋਗ ਪਰੀਖਿਆਂ',
      doctor: 'ਡਾਕਟਰ ਚਲਾਓ',
      doctorDesc: 'ਇੰਸਟਾਲ, ਕੌਨਫਿਗ ਅਤੇ ਪ੍ਰਵਾਈਡਰਾਂ ਦੀ ਸਿਹਤ-ਜਾਂਚ ਕਰੋ',
      securityAudit: 'ਸੁਰੱਖਿਆ ਆਡਿਟ',
      securityAuditDesc: 'ਜੋਖਮੀ ਸੈਟਿੰਗਾਂ ਲਈ ਕੌਨਫਿਗ ਅਤੇ ਸਕਿਲਾਂ ਸਕੈਨ ਕਰੋ',
      backup: 'ਬੈਕਅੱਪ ਬਣਾਓ',
      backupDesc: 'ਕੌਨਫਿਗ, ਯਾਦਾਂ, ਸਕਿਲਾਂ ਅਤੇ ਸੈਸ਼ਨਾਂ ਦੀ ਜ਼ਿਪ ਬਣਾਓ',
      debugShare: 'ਡਿਬੱਗ ਸਾਂਝਾ',
      debugShareDesc: 'ਸਾਂਝੀ ਰਿਪੋਰਟ ਅਤੇ ਲੌਗ ਅਪਲੋਡ ਕਰੋ, ਸਾਂਝਣ ਯੋਗ ਲਿੰਕ ਪਾਓ (6 ਘੰਟਿਆਂ ਵਿੱਚ ਆਪਣੇ ਆਪ ਮਿਟਦੀਆਂ ਹਨ)',
      debugShareRunning: 'ਡਿਬੱਗ ਰਿਪੋਰਟ ਅਪਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
      debugShareLinks: 'ਲਿੰਕ ਸਾਂਝੋ',
      debugShareFailed: 'ਡਿਬੱਗ ਸਾਂਝਾ ਅਸਫਲ ਰਿਹਾ',
      copyLink: 'ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
      linkCopied: 'ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ',
      curator: 'ਹੁਨਰਾਂ ਦਾ ਸੰਭਾਲਕ',
      curatorDesc: 'ਪਿੱਛੇ ਸਮੇਂ ਦੀ ਸਮੀਖਿਆ, ਜੋ ਪੁਰਾਣੀਆਂ ਏਜੰਟ ਵੱਲੋਂ ਬਣਾਈਆਂ ਹੁਨਰਾਂ ਨੂੰ ਆਰਕਾਈਵ ਕਰਦੀ ਹੈ',
      curatorPaused: 'ਵਿਰਾਮ',
      curatorActive: 'ਸਰਗਰਮ',
      curatorDisabled: 'ਬੰਧ',
      curatorLastRun: when => `ਅੰਤਿਮ ਧਾਵਨ ${when}`,
      curatorNeverRan: 'ਕਦਾਚਿ ਨ ਧਾਵਿਤੰ',
      pause: 'ਵਿਰਾਮ',
      resume: 'ਪੁਨਰਾਰੰਭ',
      runNow: 'Chalana issara',
      memoryData: 'Sati dhamma',
      memoryDataDesc: 'Nibbattha sati potthakā sabbasmiṃ samayamhi pakkhittā',
      memoryProvider: name => `Kāraka dāyaka: ${name}`,
      builtinMemory: 'nibbattha',
      memoryFile: 'Kāraka sati (MEMORY.md)',
      userFile: 'Upayokattā paṭibhāga (USER.md)',
      bytes: size => size,
      empty: 'Ritta',
      resetMemory: 'Punappavattana sati',
      resetUser: 'Punappavattana paṭibhāga',
      resetAll: 'Punappavattana ubho',
      resetConfirm: target => `Muccha ${target}? Idaṃ paṭivattituṃ na sakkā.`,
      resetDone: files => `Mucchitaṃ ${files}.`,
      resetFailed: 'Sati punappavattana vuṭṭhita',
      actionStarted: name => `${name} ārabhita — anugamana log...`,
      actionFailed: name => `${name} ārabbhituṃ na sakkā`,
      running: 'Pavattati...',
      viewLog: 'Kamma log'
    }
  },
  cron: {
    blueprints: {
      emptyTitle: 'Natthi māpā upalabbhanti',
      emptyDesc: 'Natthi yantamāpā imasmiṃ pacchābhāge.',
      tab: 'Nimmānapaṭṭā',
      startFrom: 'Ito ārabha',
      custom: 'Attano',
      subtitle: 'Sajjita sayaṃpavattā',
      dialogDesc: 'Vivarāni pūretvā taṃ samayaṃ karohi.',
      scheduleIt: 'Samayaṃ karohi',
      scheduling: 'Samayaṃ karonto...',
      scheduled: 'Nimmānapaṭṭaṃ samayitaṃ',
      loading: 'Nimmānapaṭṭā āropīyanti...',
      failedLoad: 'Nimmānapaṭṭā āropetuṃ viphalo'
    },
    failedLoad: 'Cron kammāni āropetuṃ viphalo',
    failedUpdate: 'Cron kammaṃ navīkātuṃ viphalo',
    failedTrigger: 'Cron kammaṃ pavattetuṃ viphalo',
    failedDelete: 'Cron kammaṃ vināsetuṃ viphalo',
    failedSave: 'Cron kammaṃ rakkhituṃ viphalo',
    editTitle: 'Cron kammaṃ sodhehi',
    createTitle: 'Nava cron kamma',
    editDesc: 'Navīkarohi samayaṃ, nivedanaṃ, vā pāpanaṭṭhānaṃ. Parivattanāni puna-pavattane.',
    createDesc:
      "Nivedanaṃ sayaṃ pavattetuṃ samayaṃ karohi. Cron saṃyojanaṃ vā 'paṇṇarasa-muhuttikaṃ' jātiyaṃ vacanaṃ vā.",
    nameLabel: 'Nāma',
    namePlaceholder: 'Pubbaṇha saṅkhepa',
    promptLabel: 'Nivedanā',
    promptPlaceholder: 'Mama avācita Slack suttāni saṅkhipitvā pañca uttamāni īmeilu me pahiṇa...',
    frequencyLabel: 'Āvattanā',
    deliverLabel: 'Pāpanaṭṭhānaṃ',
    deliverNeedsHomeChannel: 'Paṭhamaṃ ghara channelaṃ ṭhapehi',
    modelLabel: 'Rūpa',
    modelDefault: 'Niyata (sabbagata rūpa)',
    customScheduleLabel: 'Attano samaya',
    customPlaceholder: '0 9 * * * vā sattāhadivasesu 9 pubbaṇha',
    customHint: "Cron byañjanaṃ, vā 'sabbahoraṃ' vā 'sattāhadivasesu 9 pubbaṇha'.",
    optional: 'Vikalpa',
    promptRequired: 'Nivedanā avassā.',
    promptScheduleRequired: 'Nivedanā ca samayo ca avassā.',
    scheduleRequired: 'Samayo avassā.',
    scriptOnlyEditHint: 'Lekhana-matta kamma (AI nivedanā natthi). Kamma id:',
    saveChanges: 'Parivattanāni rakkhāhi',
    createAction: 'Cron karohi',
    tabs: {
      jobs: 'Kammāni',
      blueprints: 'Nimmānapaṭṭā'
    },
    close: 'Aizvērt cron',
    title: 'Plānotie darbi',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Meklēt cron darbus...',
    loading: 'Ielādē cron darbus...',
    states: {
      enabled: 'ieslēgts',
      scheduled: 'plānots',
      running: 'palaists',
      paused: 'pauzēts',
      disabled: 'izslēgts',
      error: 'kļūda',
      completed: 'pabeigts'
    },
    deliveryLabels: {
      local: 'Šis darbvirsmā',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ਈਮੇਲ'
    },
    scheduleLabels: {
      daily: 'Diário',
      weekdays: 'Dias úteis',
      weekly: 'Semanal',
      monthly: 'Mensal',
      hourly: 'Hora em hora',
      'every-15-minutes': 'A cada 15 minutos',
      custom: 'Personalizado'
    },
    scheduleHints: {
      daily: 'Todo dia às 9:00',
      weekdays: 'Segunda a sexta às 9:00',
      weekly: 'Toda segunda às 9:00',
      monthly: 'Primeiro dia de cada mês às 9:00',
      hourly: 'No início de cada hora',
      'every-15-minutes': 'A cada 15 minutos',
      custom: 'Sintaxe Cron ou linguagem natural'
    },
    days: {
      '0': 'Domingo',
      '1': 'Segunda',
      '2': 'Terça',
      '3': 'Quarta',
      '4': 'Quinta',
      '5': 'Sexta',
      '6': 'Sábado',
      '7': 'Domingo'
    },
    dayFallback: value => `dia ${value}`,
    everyDayAt: time => `Todo dia às ${time}`,
    weekdaysAt: time => `Dias úteis às ${time}`,
    everyDayOfWeekAt: (day, time) => `Toda ${day} às ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensal no dia ${dayOfMonth} às ${time}`,
    topOfHour: 'No início de cada hora',
    everyHourAt: minute => `Toda hora às :${minute}`,
    newCron: 'Novo cron',
    emptyDescNew:
      'Agende um prompt via expressão cron. OpenAmer irá executá-lo e entregar os resultados no destino escolhido.',
    emptyDescSearch: 'Tente uma busca mais ampla.',
    emptyTitleNew: 'Nenhum job agendado',
    emptyTitleSearch: 'Sem correspondências',
    last: 'Último:',
    next: 'Próximo:',
    noRuns: 'Nenhuma execução',
    manage: 'Gerenciar',
    showRuns: 'Ver execuções',
    hideRuns: 'Ocultar ejecuciones',
    runHistory: 'Historial de ejecuciones',
    actionsFor: title => `Acciones para ${title}`,
    actionsTitle: 'Acciones de tarea cron',
    resume: 'Reanudar cron',
    pause: 'Pausar cron',
    resumeTitle: 'Reanudar',
    pauseTitle: 'Pausar',
    triggerNow: 'Ejecutar ahora',
    edit: 'Editar cron',
    deleteTitle: '¿Eliminar tarea cron?',
    deleteDescPrefix: 'Esto eliminará ',
    deleteDescSuffix: ' permanentemente. Dejará de ejecutarse inmediatamente.',
    deleting: 'Eliminando...',
    resumed: 'Cron reanudado',
    paused: 'Cron pausado',
    triggered: 'Cron ejecutado',
    deleted: 'Cron eliminado',
    created: 'Cron creado',
    updated: 'Cron actualizado',
    runOk: 'Sādhu',
    runFailed: 'Asiddhaṃ'
  },
  artifacts: {
    search: 'Esetha nimmāni...',
    refresh: 'Navīkarotha nimmāni',
    refreshing: 'Nimmāni navīkarīyanti',
    indexing: 'Sūcīkarīyanti navasannipātassa nimmāni',
    tabAll: 'Sabbe',
    tabImages: 'Rūpāni',
    tabFiles: 'Lekhanāni',
    tabLinks: 'Sambandhā',
    noArtifactsTitle: 'Nimmāni na laddhāni',
    noArtifactsDesc: 'Nibbattarūpāni ca lekhakaniggamā ca idha dississanti yadā sannipātā nibbattenti.',
    failedLoad: 'Nimmāni āropane viphalāni',
    openFailed: 'Ugghāṭanaṃ viphalā',
    itemsImage: 'rūpāni',
    itemsLink: 'sambandhā',
    itemsFile: 'lekhanāni',
    itemsGeneric: 'vatthūni',
    zero: '0',
    colTitleLink: 'Sambandhasīsaṃ',
    colTitleFile: 'Nāma',
    colTitleDefault: 'Sīsaṃ / nāma',
    colLocationLink: 'URL',
    colLocationFile: 'Magga',
    colLocationDefault: 'Ṭhāna',
    colSession: 'Sannipāta',
    kindImage: 'rūpaṃ',
    kindFile: 'lekhanaṃ',
    kindLink: 'sambandho',
    chat: 'Sallāpa',
    copyUrl: 'Anukāhi URL',
    copyPath: 'Anukāhi maggaṃ',
    rangeOf: (start, end, total) => `${start}-${end} de ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} page ${page} gaccatu`
  },
  sidebar: {
    nav: {
      'new-session': 'Nava sannipāta',
      skills: 'Sāmattiyo',
      messaging: 'Sandesa',
      artifacts: 'Nimmāni'
    },
    searchAria: 'Esetha sannipāte',
    searchPlaceholder: 'Esetha sannipāte…',
    clearSearch: 'Sodhehi esanaṃ',
    results: 'Phalāni',
    noMatch: query => `No hay sesiones que coincidan con “${query}”.`,
    pinned: 'Fijado',
    sessions: 'Sesiones',
    cronJobs: 'Tareas cron',
    groupAriaGrouped: 'Mostrar sesiones como lista única',
    groupAriaUngrouped: 'Agrupar sesiones por espacio de trabajo',
    showProjects: 'Mostrar proyectos',
    showSessions: 'Mostrar sesiones',
    groupTitleGrouped: 'Desagrupar sesiones',
    groupTitleUngrouped: 'Agrupar por espacio de trabajo',
    allPinned: 'Todo aquí está fijado. Desfija un chat para mostrarlo en recientes.',
    shiftClickHint: 'Shift-clic en un chat para fijar',
    noWorkspace: 'Sin espacio de trabajo',
    noProject: 'Sin proyecto',
    projectEmpty: 'Aún no hay sesiones',
    noSessions: 'Aún no hay sesiones',
    projects: {
      sectionLabel: 'Project-ā',
      newButton: 'Navaṃ project',
      createTitle: 'Navaṃ project',
      createDesc: 'Workspace-assa nāmaṃ dadhātu ca ekādi folder-āni yogehatu.',
      renameTitle: 'Project-assa nāmaṃ parivattatu',
      addFolderTitle: 'Folder-aṃ yogehatu',
      namePlaceholder: 'udāharaṇaṃ: Skunkworks',
      foldersLabel: 'Folder-ā',
      ideaLabel: 'Paṭibhāga',
      ideaPlaceholder: 'Idaṃ project-aṃ kissaṃ pajjhāyati? (IDEA.md eva sancayanti)',
      ideaGenerate: 'Idea-aṃ utpādatu',
      ideaGenerating: 'Utpādayanti...',
      ideaShuffle: 'Template-āni misatu',
      noFolders: 'Atāni folder-āni na yutāni.',
      addFolder: 'Folder-aṃ yogehatu',
      primaryBadge: 'mukhyaṃ',
      removeFolder: 'Hāpetu',
      create: 'Nirmātu',
      menu: 'Project-kamma',
      menuRename: 'Nāmaṃ parivattatu',
      menuAppearance: 'Rūpaṃ',
      noColor: 'Varnaṃ natthi',
      menuAddFolder: 'Folder-aṃ yogehatu',
      menuSetActive: 'Saktiṃ dadhātu',
      menuDelete: 'Nāsayatu',
      reveal: 'Folder-e dassatu',
      copyPath: 'Path-aṃ anukāretu',
      removeFromSidebar: 'Sidebar-e hāpetu',
      createFailed: 'Project-aṃ na nirmātuṃ sakka',
      staleBackend:
        'OpenAmer backend-aṃ navīkaratu — tumhākaṃ backend-aṃ ima-app-ato purāṇaṃ (Settings → Updates → Backend).',
      deleteConfirm: 'Idaṃ OpenAmer-ehi sancitaṃ project-aṃ hāpeti. File-ā, git repos, ca worktrees na viddhanti.',
      startWork: 'Navaṃ worktree',
      newWorktreeTitle: 'Navaṃ worktree',
      newWorktreeDesc: 'Imassa worktree-assa branch-assa nāmaṃ dadhātu.',
      branchPlaceholder: 'udāharaṇaṃ: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Branch-āni anvesatu...',
      baseBranchNone: 'Branch-āni na labhantī',
      startWorkFailed: 'Worktree-aṃ na nirmātuṃ sakka',
      convertBranch: 'Branch-aṃ parivattatu...',
      convertBranchTitle: 'Branch-aṃ parivattatu',
      convertBranchDesc: 'Checked-out branch-āni vīrayatu, athavā free branch-assa worktree-aṃ nirmātu.',
      convertBranchPlaceholder: 'Branch-āni anvesatu...',
      convertBranchInstead: 'Sancitaṃ branch-aṃ parivattatu',
      branchOpenExisting: 'vīrayatu',
      branchSwitchHome: 'home-aṃ parivattatu',
      branchCreateWorktree: 'navaṃ worktree',
      branchesLoading: 'Branch-āni ādāyanti...',
      noBranches: 'ਕੋਈ ਸ਼ਾਖਾ ਨਹੀਂ ਲੱਭੀ',
      removeWorktree: 'ਵਰਕਟ੍ਰੀ ਹਟਾਓ',
      removeWorktreeFailed: 'ਵਰਕਟ੍ਰੀ ਨਹੀਂ ਹਟਾਈ ਜਾ ਸਕੀ (ਕੀਤੇ ਬਿਨਾਂ ਤਬਦੀਲਾਂ?)',
      removeWorktreeConfirm:
        'ਇਸ ਨੂੰ ਗਿਟ ਤੋਂ ਹਟਾਓ (ਵਰਕਟ੍ਰੀ ਡਾਇਰੈਕਟਰੀ ਮਿਟਦੀ ਹੈ; ਸ਼ਾਖਾ ਬਣੀ ਰਹਿੰਦੀ ਹੈ), ਜਾਂ ਸਾਈਡਬਾਰ ਤੋਂ ਲੇਨ ਸਿਰਫ ਲੁਕਾਓ ਅਤੇ ਵਰਕਟ੍ਰੀ ਡਿਸਕ ਤੇ ਛੱਡ ਦਿਓ।',
      removeWorktreeDirty:
        "ਇਸ ਵਰਕਟ੍ਰੀ ਵਿੱਚ ਅਣ-ਕਮਿਟ ਬਦਲਾਅ ਹਨ। ਇਸ ਨੂੰ ਜ਼ਬਰਦਸ਼ਤ ਹਟਾਓ (ਉਹ ਬਦਲਾਅ ਛੱਡ ਦਿੰਦੇ ਹਨ), ਜਾਂ ਲੇਨ ਨੂੰ ਲੁਕਾ ਕੇ ਡਿਸਕ 'ਤੇ ਰੱਖ ਦਿਓ।",
      forceRemove: 'ਜ਼ਬਰਦਸ਼ਤ ਹਟਾਓ',
      enter: label => `${label} ਖੋਲ੍ਹੋ`,
      reorder: label => `${label} ਦਾ ਕ੍ਰਮ ਬਦਲੋ`,
      toggle: label => `${label} ਸੈਸ਼ਨਜ਼ ਟੌਗਲ ਕਰੋ`,
      back: 'ਸਾਰੇ ਪ੍ਰੋਜੈਕਟ'
    },
    newSessionIn: label => `${label} ਵਿੱਚ ਨਵੀਂ ਸੈਸ਼ਨ`,
    showMoreIn: (count, label) => `${count} ਹੋਰ ਦਿਖਾਓ ${label} ਵਿੱਚ`,
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
    loadMore: 'ਹੋਰ ਲੋਡ ਕਰੋ',
    loadCount: step => `${step} ਹੋਰ ਲੋਡ ਕਰੋ`,
    row: {
      pin: 'ਪਿੰਨ ਕਰੋ',
      unpin: 'ਅਨਿਪਿਨ ਕਰੋ',
      copyId: 'ID ਕਾਪੀ ਕਰੋ',
      export: 'ਨਿਰਯਾਤ ਕਰੋ',
      branchFrom: 'ਬ੍ਰਾਂਚ',
      rename: 'ਨਾਮ ਬਦਲੋ',
      archive: 'ਆਰਕਾਈਵ ਕਰੋ',
      newWindow: 'ਨਵੀਂ ਵਿੰਡੋ',
      hideTabBar: 'ਟੈਬ ਬਾਰ ਲੁਕਾਓ',
      openInNewTab: 'ਨਵੀਂ ਟੈਬ ਵਿੱਚ ਖੋਲ੍ਹੋ',
      openInSplit: 'ਵੰਡ ਕੇ ਖੋਲ੍ਹੋ',
      copyIdFailed: 'ਸੈਸ਼ਨ ID ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕਿਆ',
      actionsFor: title => `${title} ਲਈ ਕਾਰਵਾਈਆਂ`,
      sessionActions: 'ਸੱਤਰ ਕਾਰਵਾਈਆਂ',
      sessionRunning: 'ਸੱਤਰ ਚੱਲ ਰਿਹਾ ਹੈ',
      needsInput: 'ਤੁਹਾਡੇ ਇਨਪੁੱਟ ਦੀ ਲੋੜ ਹੈ',
      waitingForAnswer: 'ਤੁਹਾਡੇ ਜਵਾਬ ਦੀ ਉਡੀਕ ਹੈ',
      finishedUnread: 'ਮੁਕੰਮਲ — ਨਾ ਪੜ੍ਹਿਆ',
      backgroundRunning: 'ਪਿਛੋਕੜ ਕਾਰਜ ਚੱਲ ਰਿਹਾ ਹੈ',
      handoffOrigin: platform => `${platform} ਤੋਂ ਸੌਂਪਿਆ ਗਿਆ`,
      ownedByProfile: profile => `ਪ੍ਰੋਫ਼ਾਈਲ: ${profile}`,
      renamed: 'ਨਾਮ ਬਦਲਿਆ',
      renameFailed: 'ਨਾਮ ਬਦਲਣਾ ਅਸਫਲ',
      renameTitle: 'ਸੱਤਰ ਦਾ ਨਾਮ ਬਦਲੋ',
      renameDesc: 'ਇਸ ਗੱਲਬਾਤ ਨੂੰ ਯਾਦ ਰਹਿਣ ਵਾਲਾ ਸਿਰਲੇਖ ਦਿਓ। ਸਾਫ਼ ਕਰਨ ਲਈ ਖਾਲੀ ਛੱਡੋ।',
      untitledPlaceholder: 'ਅਨਾਮਕ ਸੰਨਿਪਾਤ',
      untitledChat: id => `ਕਥਾ ${id}`,
      ageNow: 'ਇਦਾਨਿ',
      ageDay: 'ਦ',
      ageHour: 'ਹ',
      ageMin: 'ਮ'
    },
    dateDivider: {
      today: 'ਅੱਜ ਪੁਰੇ',
      yesterday: 'ਹਿਯ੍ਯੋ',
      thisWeek: 'ਇਮਸ੍ਮਿ ਸੱਤਾਹੇ ਪੁਰੇ',
      lastWeek: 'ਪੁਰੇ ਸੱਤਾਹੇ',
      thisMonth: 'ਇਮਸ੍ਮਿ ਮਾਸੇ ਪੁਰੇ'
    }
  },
  updates: {
    stages: {
      pull: 'Appakaṁ avasiṭṭhaṁ…',
      pydeps: 'Pariyosāpenti…',
      update: 'OpenAmer navīkarīyati…',
      rebuild: 'Ḍesktop app puna-nimminīyati…',
      restart: 'OpenAmer punarārabhīyati…',
      done: 'Navīkaraṇaṁ niṭṭhitaṁ',
      manual: 'Tava terminalato navīkarohi',
      guiSkew: 'Ḍesktop app navīkarohi',
      error: 'Navīkaraṇaṁ ṭhapitaṁ',
      idle: 'ਤਿਆਰ ਹੁੰਦੇ…',
      prepare: 'ਤਿਆਰ ਹੁੰਦੇ…',
      fetch: 'ਡਾਊਨਲੋਡ ਹੋ ਰਹੇ…'
    },
    checking: 'Navīkaraṇāni gavesiyanti…',
    checkFailedTitle: 'Navīkaraṇāni oloketuṁ na sakkā',
    tryAgain: 'Puna vāyāma',
    notAvailableTitle: 'Navīkaraṇaṁ na labbhati',
    unsupportedMessage: 'Imaṁ OpenAmer-version app-abbhantare attānaṁ navīkātuṁ na sakkoti.',
    connectionRetry: 'Tava sambandhaṁ olokehi, puna vāyāma.',
    latestBody: 'Tvaṁ navatamaṁ versionaṁ pavattesi.',
    latestBodyBackend: 'Pacchābhāgo navatamaṁ versionaṁ pavatteti.',
    allSetTitle: 'Sabbaṁ siddhaṁ',
    availableTitle: 'Navaṁ navīkaraṇaṁ upalabbhati',
    availableBody: 'OpenAmer-version navaṁ, ṭhapetuṁ siddhaṁ.',
    availableTitleBackend: 'Pacchābhāga-navīkaraṇaṁ upalabbhati',
    availableBodyBackend: 'Sambandhita OpenAmer pacchābhāgassa navataraṁ versionaṁ ṭhapetuṁ siddhaṁ.',
    availableBodyNoChangelog: 'Navataraṁ versionaṁ siddhaṁ. Imassa ṭhapana-pakārassa pavatti-ṭippaṇī na upalabbhati.',
    updateNow: 'Idāni navīkarohi',
    maybeLater: 'Pacchā siyā',
    manualTitle: 'Tava terminalato navīkarohi',
    manualBody:
      'Tvaṁ OpenAmer command line-to ṭhapesi, tasmā navīkaraṇāni tatthapi pavattanti. Imaṁ tava terminale ṭhapehi:',
    manualPickedUp: 'OpenAmer navaṁ versionaṁ puna ārabhantassa gāhissati.',
    guiSkewTitle: 'Ḍesktop app navīkarohi',
    guiSkewBody:
      'Pacchābhāgo navīkato, ayaṁ ḍesktop app package na parivattito. OpenAmer ḍesktop app (tava AppImage / .deb / .rpm) navīkarohi vā puna ṭhapehi, yathā sameti.',
    copy: 'Kopī karohi',
    copied: 'Kopī kataṁ',
    done: 'Kataṁ',
    applyingBody:
      'OpenAmer-updater sakassa dvāre harati, niṭṭhite OpenAmer swayaṁ puna ugghāṭeti. Navīkaraṇakāle mā OpenAmer swayaṁ puna ugghāṭehi.',
    applyingBodyBackend:
      'Dūra-pacchābhāgo navīkaraṇaṁ yojeti, puna ārambhissati. OpenAmer puna āgataṁ swayaṁ puna sambandhati.',
    applyingClose: 'Ayaṁ dvāraṁ navīkaraṇe pavattamāne thakessati, atha OpenAmer swayaṁ puna ugghāṭissati.',
    errorTitle: 'Navīkaraṇaṁ na pariyosāyitaṁ',
    errorBody: 'Mā cintayittha — kiñci na naṭṭhaṁ. Idāni puna vāyāma.',
    notNow: 'Na idāni',
    applyStatus: {
      preparing: 'Pacchābhāgo navīkarīyati…',
      pulling: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਹੋ ਰਹਾ…',
      restarting: 'ਅੱਪਡੇਟ ਲੋਡ ਕਰਨ ਲਈ ਬੈਕਐਂਡ ਮੁੜ ਚਾਲੂ ਹੋ ਰਹਾ…',
      notAvailable: 'ਇਸ ਬੈਕਐਂਡ ਲਈ ਅੱਪਡੇਟ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      failed: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਅਸਫਲ ਰਿਹਾ।',
      noReturn: 'ਬੈਕਐਂਡ ਵਾਪਸ ਆਨਲਾਈਨ ਨਹੀਂ ਹੋਇਆ। ਅੱਪਡੇਟ ਸ਼ੁਕੂਂ ਨਾ ਹੋ ਸਕੇ — ਬੈਕਐਂਡ ਹੋਸਟ ਜਾਂਚੋ।'
    },
    moreChanges: count => `+ ${count} ਹੋਰ ਤਬਦੀਲੀਆਂ${count === 1 ? '' : 's'} ਸ਼ਾਮਲ ਹਨ।`,
    appErrors: {
      updateLocked:
        'ਅੱਪਡੇਟ ਰੱਦ ਕੀਤਾ ਗਿਆ: ਹੋਰ OpenAmer ਵਿੰਡੋ ਜਾਂ openamer ਚਲਾ ਰਿਹਾ ਟਰਮੀਨਲ ਇਸ ਇੰਸਟਾਲ ਨੂੰ ਲੌਕ ਕੀਤਾ ਹੈ। ਇਸਨੂੰ ਬੰਦ ਕਰੋ ਅਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      updateFailed: 'ਅੱਪਡੇਟ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ। ਕੋਈ ਚਿੰਤਾ ਨਹੀਂ — ਕੁਝ ਵੀ ਨਹੀਂ ਗੁਆਇਆ। ਹੁਣ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰ ਸਕਦੇ ਹੋ।'
    }
  },
  zones: {
    showHeader: 'Sīsakaṃ dassaya',
    hideHeader: 'Sīsakaṃ chādehi',
    minimize: 'Khuddakaṃ karohi',
    restore: 'Punaṭṭhapehi',
    closeRunningTitle: 'Dhāvantaṃ tabaṃ bandhāma?',
    closeRunningBody:
      'Ayaṃ sallāpo ajjāpi karoti (vā tava āhāraṃ āgamayati). Tabaṃ bandhanto taṃ chādeti — sesso tassa pavattiṃ rakkhati, passeka-paṭṭato puna vivarituṃ sakkā.',
    closeRunningConfirm: 'Tabaṃ bandha',
    closeOthers: 'Aññe tabā bandha',
    closeToRight: 'Dakkhiṇapassaṃ bandha',
    closeAll: 'Sabbaṃ bandha',
    newSessionTab: 'Nava-sessa-tabaṃ',
    dirUp: 'Uddhaṃ',
    dirDown: 'Adho',
    dirLeft: 'Vāmaṃ',
    dirRight: 'Dakkhiṇaṃ',
    pluginDisabledBody: 'Taṃ Ṭhapanesu → Āveṇikesu puna sakkati karohi, paṭṭaṃ puna ānetuṃ.',
    editTitle: 'Vinyāsā',
    editHint: 'Vinyāsaṃ gaṇhāhi, vā paṭṭe khettānaṃ antare ākaḍḍhāhi. Khettaṃ dvidhā kātuṃ dakkhiṇaklikkaṃ karohi.',
    reset: 'Punaṭṭhapehi',
    templates: 'Mātikā',
    custom: 'Yathāruci',
    newGridLayout: 'Nava jāla-vinyāso',
    saveCurrentAs: 'Vattamānaṃ saṇṭhānaṃ mātikāya rakkhāhi',
    nameLayoutPlaceholder: 'Imaṃ vinyāsaṃ nāma karohi…',
    zoneEditorTitle: 'Khetta-sampādako',
    editorHintPre: 'dvidhā kātuṃ klikka karohi ·',
    editorHintPost:
      'rekhāṃ parivatteti · khettāni saṃyojetuṃ tiriyaṃ ākaḍḍhāhi · sādhāraṇa-kaṇṇe ākaḍḍhitvā pamāṇaṃ parivattāhi',
    templateColumns: 'Thambhā',
    templateRows: 'Paṅktiyo',
    templateGrid: 'Jālaṃ',
    templatePriority: 'Pāmukhatā',
    saveApply: 'Rakkhāhi & yojāhi',
    notExpressible: 'ayaṃ saṇṭhānaṃ aññamaññaṃ paveseti (pinavīla) — na sakkā ajjāpi antarikā-bheda vasena vattuṃ',
    split: dir => `ਵੰਡੋ ${dir}`,
    move: dir => `ਸਥਾਨ ਬਦਲੋ ${dir}`,
    pluginDisabled: pluginId => `ਪਲੱਗਿਨ "${pluginId}" ਬੰਧ ਹੈ`,
    missingPane: paneId => `ਪੈਨ ਗੁਮ ਹੈ: ${paneId}`,
    deletePreset: name => `ਮਿਟਾਓ ${name}`,
    zoneTag: index => `ਜ਼ੋਨ ${index}`,
    mergeZones: count => `ਮਿਲਾਓ ${count} ਜ਼ੋਨ`,
    customZoneName: count => `ਕਸਟਮ ${count}-ਜ਼ੋਨ`,
    layoutNamePlaceholder: fallback => `ਲੇਆਉਟ ਦਾ ਨਾਮ (${fallback})`,
    zoneCount: count => `${count} ਜ਼ੋਨ`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer dvāra na saṃyutta',
    sudoSendFailed: 'Sudo guṭhikaṃ pesituṃ na sakkā',
    secretSendFailed: 'Rahasyaṃ pesituṃ na sakkā',
    sudoTitle: 'Adhikārī guṭhika',
    sudoDesc:
      'OpenAmer tava sudo guṭhikaṃ icchati adhikāra-sahitaṃ āṇaṃ pavattetum. Taṃ tava santika-māyeva pesitaṃ hoti.',
    sudoPlaceholder: 'sudo guṭhika',
    secretTitle: 'Rahasyaṃ patthitaṃ',
    secretDesc: 'OpenAmer pavattetuṃ akkharapaṭibhāgaṃ pattheti.',
    secretPlaceholder: 'rahasya-māna'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Nirutti paṭibhāsa saṃvuta — dūra paṭibhāsa nijjhāta (${reason}). GPU uttejana nikkhita calana paṭivāraṇāya.`
  },
  language: {
    label: 'toki',
    description: 'wan toki pi ilo sitelen ni.',
    saving: 'awen toki…',
    saveError: 'sin toki pakala',
    switchTo: 'ken toki',
    searchPlaceholder: 'alasa toki…',
    noResults: 'toki ala'
  },
  skills: {
    tabSkills: 'Habilidades',
    tabToolsets: 'Herramientas',
    tabMcp: 'MCP',
    tabHub: 'Explorar Hub',
    all: 'Todo',
    searchSkills: 'Buscar habilidades...',
    searchToolsets: 'Buscar herramientas...',
    refresh: 'Actualizar habilidades',
    refreshing: 'Actualizando habilidades',
    loading: 'Cargando capacidades...',
    noSkillsTitle: 'No se encontraron habilidades',
    noSkillsDesc: 'Pruebe una búsqueda más amplia o una categoría diferente.',
    noToolsetsTitle: 'No se encontraron conjuntos de herramientas',
    noToolsetsDesc: 'Pruebe una consulta de búsqueda más amplia.',
    noDescription: 'Sin descripción.',
    configured: 'Configurado',
    needsKeys: 'Requiere claves',
    visionModelHint:
      'La visión utiliza su configuración de modelo auxiliar: el modelo compatible con imágenes se elige allí, no por proveedor aquí.',
    visionModelLink: 'Elija el modelo de visión en Ajustes → Modelos',
    toolsetsEnabled: (enabled, total) => `Conjuntos de herramientas ${enabled}/${total} activados`,
    configureToolset: label => `Configurar ${label}`,
    toggleToolset: label => `Alternar conjunto de herramientas ${label}`,
    skillsLoadFailed: 'Error al cargar habilidades',
    toolsetsRefreshFailed: 'Error al actualizar conjuntos de herramientas',
    skillEnabled: 'Habilidad activada',
    skillDisabled: 'Habilidad desactivada',
    toolsetEnabled: 'ilo pali li open',
    toolsetDisabled: 'ilo pali li pini',
    appliesToNewSessions: name => `${name} li lon sinpin pi kama sin`,
    failedToUpdate: name => `pini ala e sinpi ${name}`,
    sortMostUsed: 'pali mute',
    sortAlpha: 'ਅ–ਜ਼',
    sortMostUsedDesc: '↓ pali mute',
    sortLeastUsedAsc: '↑ pali lili',
    enableAll: 'open e ale',
    disableAll: 'pini e ale',
    disableUnused: 'pini e pali ala',
    bulkUpdated: count => `sin e ${count} ${count === 1 ? 'item' : 'items'} tan kama sin`,
    bulkNoChange: 'ala li ken sin',
    usageCount: count => `pali ${count}×`,
    provenance: {
      agent: 'kama sona',
      bundled: 'lon insa',
      hub: 'ma pana'
    },
    emptyNoneFound: noun => `ala li kama jo e ${noun}`,
    emptyNothingMatches: query => `ala li sama “${query}”`,
    emptyNoneAvailable: noun => `${noun} li lon ala`,
    changesApplyNewSessions: 'sin li lon sinpin pi kama sin',
    skillUpdated: 'sona pali sin',
    edit: 'sin',
    archive: 'pana tawa poki',
    skillArchivedTitle: 'sona pali li lon poki',
    skillArchivedMessage: 'ken awen e ona kepeken openamer curator restore',
    hub: {
      searchPlaceholder: 'alasa e ma pana pi sona pali',
      search: 'alasa',
      searching: 'alasa...',
      connectingHubs: 'kama jo e ma pana pi sona pali...',
      connectedHubs: 'ma pana pi kama jo:',
      featured: 'sona pali pi pona',
      landingHint: 'alasa e ma pana tawa lukin e sona pali ken kama jo tan lipu lawa, GitHub, ma jan',
      noResults: 'ala li kama jo e sona pali sama lon ma pana',
      resultCount: (count, ms) => `${count} ijo kama${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `tenpo pini: ${sources}`,
      installed: 'jo',
      install: 'kama jo',
      installing: 'kama jo...',
      uninstall: 'weka e jo',
      uninstalling: 'Hātabbaṃ...',
      updateAll: 'Update nivesitaṃ',
      updating: 'Update hovati...',
      preview: 'ਝਲਕ',
      scan: 'Khojatu',
      scanning: 'Khojati...',
      close: 'Pida',
      files: 'File-pustakāni',
      noReadme: 'Imasmiṃ skill-e SKILL.md purvadarśanaṃ na atthi.',
      trust: {
        builtin: 'antarnivitaṃ',
        trusted: 'visvasitaṃ',
        community: 'samudāya'
      },
      verdictSafe: 'Sukkhaṃ',
      verdictCaution: 'Sāvadhanaṃ',
      verdictDangerous: 'Vihīnaṃ',
      policyAllow: 'Nivesanaṃ anujātaṃ',
      policyAsk: 'Nivesanā purvaṃ passatu',
      policyBlock: 'Nivesanaṃ nīvaraṇā',
      findings: count => `${count} ਖੋਜ${count === 1 ? '' : 's'}`,
      noFindings: 'Suraakkhā-dosā na labhanti.',
      installStarted: name => `${name} nivesati...`,
      uninstallStarted: name => `${name} hāyati...`,
      updateStarted: 'Nivesita-skill-āni update hovanti...',
      actionFailed: 'Skill-kariya asaffalaṃ',
      actionLog: 'Kariya-pustakaṃ',
      loadFailed: 'Skill hub na āgacchati',
      previewFailed: 'Skill purvadarśanaṃ asaffalaṃ',
      scanFailed: 'Suraakkhā-khoja asaffalaṃ',
      searchFailed: 'Hub-khoja asaffalaṃ'
    },
    tabPlugins: 'ਪਲੱਗਇਨ',
    searchPlugins: 'ਏਸਾਨਾ ਪਲੱਗਇਨ...',
    pluginsCount: n => `${n} ਪਲੱਗਇਨ`,
    pluginsEmptyTitle: 'ਪਲੱਗਇਨ ਨਾ ਲੱਭਿਤ',
    pluginsEmptyDesc: 'ਉਪਰਿਤੋ ਗਿਟ ਰਿਪੋਜ਼ਿਟੋਰਿਤੋ ਏਕਮ ਪਨਾਪੇਤੀ — ਏਜੰਟ ਪਲੱਗਇਨ ਨਿਰਿਯਹਾ ਯਾਵਾ ਸੱਕਰਿਯਾ।',
    pluginsNoMatch: 'ਪਲੱਗਇਨ ਨਾ ਅਨੁਗੱਛਤੀ ਇਮਾਮ ਏਸਾਨਮ',
    pluginsLoadFailed: 'ਪਲੱਗਇਨ ਨਾ ਸੱਕੋਤੀ ਉਪਪਦਹਿਤੁੰ',
    pluginsInstall: 'ਪਨਾਪੇਤੀ',
    pluginsInstallOk: name => `ਪਲੱਗਇਨ "${name}" ਪਨਾਪਿਤ`,
    pluginsInstallFailed: 'ਪਨਾਪਨਾ ਵਿਗਗਯਹ',
    pluginsInstallPlaceholder: 'owner/repo vā https://github.com/owner/repo',
    pluginsRescan: 'Punah-khojatu',
    pluginsRescanFailed: 'Punah-khoja asaffalaṃ',
    pluginsStatusDisabled: 'niroditaṃ',
    pluginsStatusEnabled: 'pavisitaṃ',
    pluginsSearchFailed: 'GitHub-khoja asaffalaṃ',
    pluginsDiscoverAction: query => `GitHub-e "${query}" khojatu`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin ਲਈ ਟੈਗ ਕੀਤੇ ਰਿਪੋਜ਼ਟਰੀਆਂ "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub-e "${query}" na labhati — khoja kevalaṃ openamer-plugin topic-yuttha repository-ni labhati, saha anupamitta-khoja simitaṃ hoti. Upari owner/repo nivesatu.`,
    pluginsStatusInactive: 'akariya',
    pluginsToggleFailed: 'Plugin-avasthā na parivattabbaṃ'
  },
  starmap: {
    title: 'Sati-Graph',
    subtitle: (nodes, clusters) => `${nodes} ਸਕਿੱਲਾਂ, ${clusters} ਸ਼੍ਰੇਣੀਆਂ ਵਿੱਚ`,
    close: 'Sati-graph pida',
    refresh: 'Navīkaratu',
    memory: 'ਸਤਿ',
    filterAll: 'Sabba',
    filterUsed: 'Viniyutta',
    filterLearned: 'Sikkhita',
    viewGraph: 'Rajju',
    loadFailed: 'Sati-graph na āgacchati',
    loading: 'Āgacchati…',
    emptyTitle: 'ala kama sona',
    emptyDesc: 'OpenAmer li pali e sona e pilin pi sina, ona li lon ni.',
    share: 'pana e ma',
    shareHint:
      'kopa kod e pana e ni ma, anu pana e ante e kama. ni li jo e nasin taso, ala e sona sina anu sitelen sona.',
    shareTitle: 'kama jo / pana e ma',
    sharePlaceholder: 'pana e kod ma…',
    copy: 'kopa e kod ma',
    copied: 'kopa!',
    importMap: 'kama jo e ma',
    importBtn: 'kama jo',
    importEmpty: 'pana e kod ma e kama jo ona.',
    importSuccess: nodes => `kama jo e ma kepeken ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'ma kama jo',
    resetToMine: 'kama tawa ma mi'
  },
  agents: {
    close: 'pini e jan pali',
    title: 'kama e kasi',
    subtitle: 'pali pi jan pali lili lon tenpo ni.',
    emptyTitle: 'ala jan pali lili lon',
    emptyDesc: 'tenpo li pana e pali tawa jan pali lili la, ona li pana e kama pi ona lon ni.',
    running: 'tawa',
    failed: 'pakala',
    done: 'pini',
    streaming: 'tawa',
    files: 'lipu',
    moreFiles: count => `+${count} lipu ante`,
    delegation: index => `pana pali ${index}`,
    workers: count => `${count} jan pali`,
    workersActive: count => `${count} pali`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} pali`,
    failedCount: count => `${count} pakala`,
    toolsCount: count => `${count} ilo`,
    filesCount: count => `${count} lipu`,
    updatedAgo: age => `sin ${age}`,
    ageNow: 'tenpo ni',
    ageSeconds: seconds => `${seconds} s pini`,
    ageMinutes: minutes => `${minutes} m pini`,
    ageHours: hours => `${hours} h pini`,
    ageDays: days => `${days} d pini`,
    durationSeconds: seconds => `${seconds} s`,
    durationMinutes: (minutes, seconds) => `${minutes}ਮਿ ${seconds}ਸ`,
    tokens: value => `${value} ਚਿਹਨ`
  },
  profiles: {
    close: 'Pidahatha pannāni',
    nameHint: 'Nīcākkharā, aṅkā, viyojanāni, adhikāni ca. Ārabhitabbaṃ akkharena vā aṅkena vā.',
    title: 'Pannāni',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Pannāni gavesatha...',
    loading: 'Pannāni āharati...',
    newProfile: 'Nava panna',
    allProfiles: 'Sabbe pannā',
    showAllProfiles: 'Sabbe pannā dassetha',
    switchToProfile: name => `Sankamatha ${name}`,
    manageProfiles: 'Pannāni saṃvidahatha…',
    actionsFor: name => `${name} ਲਈ ਕਿਰਿਆਵਾਂ`,
    color: 'रंग…',
    colorFor: name => `${name} ਲਈ ਰੰਗ`,
    setColor: color => `${color} ਦਾ ਰੰਗ ਤੈਅ ਕਰੋ`,
    autoColor: 'ऑटो',
    noProfiles: 'ਹਾਲੇ ਕੋਈ ਪ੍ਰੋਫਾਈਲ ਨਹੀਂ ਹੈ।',
    selectPrompt: 'ਵੇਖਣ ਲਈ ਪ੍ਰੋਫਾਈਲ ਚੁਣੋ।',
    refresh: 'ਪ੍ਰੋਫਾਈਲਾਂ ਤਾਜ਼ਾ ਕਰੋ',
    refreshing: 'ਪ੍ਰੋਫਾਈਲਾਂ ਤਾਜ਼ੀ ਹੋ ਰਹੀਆਂ ਹਨ',
    default: 'ਮੂਲ',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ਐਨਵੀ',
    defaultBadge: 'ਮੂਲ',
    rename: 'ਨਾਮ ਬਦਲੋ',
    renameMenu: 'ਨਾਮ ਬਦਲੋ…',
    editSoul: 'SOUL.md ਸੋਧੋ…',
    copySetup: 'ਸੈਟਅੱਪ ਕਾਪੀ ਕਰੋ',
    copying: 'ਕਾਪੀ ਹੋ ਰਿਹਾ ਹੈ...',
    modelLabel: 'ਮਾਡਲ',
    skillsLabel: 'ਹੁਨਰ',
    notSet: 'ਸੈੱਟ ਨਹੀਂ ਕੀਤਾ',
    soulDesc: 'ਇਸ ਪ੍ਰੋਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਸਿਸਟਮ ਪ੍ਰੋਮਪਟ ਅਤੇ ਪਰਸੋਨਾ ਹਦਾਇਤਾਂ।',
    soulOptional: 'ਵਿਕਲਪਿਕ',
    soulPlaceholder: mode => `ਇਸ ਪ੍ਰੋਫਾਈਲ ਲਈ ਸਿਸਟਮ ਪ੍ਰੋਮਪਟ / ਪਰਸੋਨਾ।
ਖਾਲੀ ਛੱਡੋ ਤਾਂ ਕਿ ${mode} ਡਿਫਾਲਟ ਰਹੇ।`,
    soulPlaceholderCloned: 'ਕਲੋਨ ਕੀਤਾ ਗਿਆ',
    soulPlaceholderEmpty: 'खाली',
    unsavedChanges: 'ਅਣਸੁਰੱਖਿਅਤ ਤਬਦੀਲਾਂ',
    loadingSoul: 'SOUL.md ādāyanti...',
    emptySoul: 'SOUL.md rīto — personaṃ likhitu...',
    saving: 'Sancayanti...',
    saveSoul: 'SOUL.md sancayatu',
    deleteTitle: 'Profile-aṃ nāsiatu?',
    deleteDescPrefix: 'Idaṃ ',
    deleteDescMid: ' saha tassa ',
    deleteDescSuffix: ' directory-aṃ nāsiyati. Idaṃ na punarāyatuṃ sakka.',
    deleting: 'Nāsayanti...',
    createDesc: 'Profile-ā svatantā OpenAmer vāṭāyatanāni: vibhinnā saṃvidhā, kusalatā, ca SOUL.md.',
    nameLabel: 'नाम',
    cloneFrom: 'Clone karatu',
    cloneFromNone: 'Natthi (rītaṃ)',
    cloneFromDesc: 'Kopē config, skills, SOUL.md no izvēlētā avota profila.',
    cloneFromDefault: 'Klonēt no noklusējuma',
    cloneFromDefaultDesc: 'Kopēt config, skills, SOUL.md no jūsu noklusējuma profila.',
    invalidName: hint => `Nederīgs nosaukums. ${hint}`,
    nameRequired: 'Nosaukums ir nepieciešams.',
    creating: 'Izveido...',
    createAction: 'Izveidot profilu',
    renameTitle: 'Pārsaukt profilu',
    renameDescPrefix: 'Pārsaukšana atjauno profila direktoriju un wrapper skriptus ',
    renameDescSuffix: '.',
    newNameLabel: 'Jauns nosaukums',
    renaming: 'Pārsauc...',
    created: 'Profils izveidots',
    renamed: 'Profils pārsaukts',
    deleted: 'Profils dzēsts',
    setupCopied: 'Setup komanda nokopēta',
    soulSaved: 'SOUL.md saglabāts',
    failedLoad: 'Neizdevās ielādēt profilus',
    failedDelete: 'Neizdevās dzēst profilu',
    failedCopy: 'Neizdevās kopēt setup komandu',
    failedLoadSoul: 'Neizdevās ielādēt SOUL.md',
    failedSaveSoul: 'Neizdevās saglabāt SOUL.md',
    failedCreate: 'Neizdevās izveidot profilu',
    failedRename: 'Neizdevās pārsaukt profilu'
  },
  composer: {
    message: 'ਸੰਦੇਸ',
    wakingProfile: profile => `ਜਾਗ ਰਹੇ ਹਾਂ ${profile}…`,
    placeholderStarting: 'OpenAmer ਸ਼ੁਰੂ ਕਰ ਰਹੇ ਹਾਂ...',
    placeholderReconnecting: 'OpenAmer ਨਾਲ ਮੁੜ ਜੁੜ ਰਹੇ ਹਾਂ…',
    placeholderFollowUp: 'ਫੋਲੋ-ਅੱਪ ਭੇਜੋ',
    newSessionPlaceholders: [
      'ਅਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹਾਂ?',
      'OpenAmer ਨੂੰ ਕੰਮ ਦਿਓ',
      'ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ ਕੀ ਹੈ?',
      'ਆਪਣੀ ਲੋੜ ਦਾ ਵਰਣਨ ਕਰੋ',
      'ਕੀ ਨੂੰ ਹੱਲਾਉਣਾ ਹੈ?',
      'ਕੁਝ ਵੀ ਪੁੱਛੋ',
      'ਇੱਕ ਟੀਚੇ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ'
    ],
    followUpPlaceholders: [
      'ਫੋਲੋ-ਅੱਪ ਭੇਜੋ',
      'ਅਧਿਕੰ ਸੰਬੰਧੰ ਯੋਜੇਹਿ',
      'ਯਾਚਨੰ ਸੋਧੇਹਿ',
      'ਕਿੰ ਪਰੰ?',
      'ਪਵਤ੍ਤੇਹਿ',
      'ਉੱਤਰਿੰ ਪੇਸੇਹਿ',
      'ਸਮੋਜੇਹਿ ਵਾ ਪਵਤ੍ਤੇਹਿ'
    ],
    startVoice: 'ਵਾਚਾ ਸਾਕਚ੍ਛੰ ਆਰਭੇਹਿ',
    queueMessage: 'ਸੰਦੇਸੰ ਪਙ੍ਕ੍ਤਿਯੰ ਠਪੇਹਿ',
    steer: 'ਵਤ੍ਤਮਾਨ ਧਾਵਨੰ ਨਯਾਹਿ',
    stop: 'ਵਿਰਮਾਹਿ',
    send: 'ਪੇਸੇਹਿ',
    speaking: 'ਭਾਸਮਾਨੋ',
    transcribing: 'ਲਿਖਾਨਾ',
    thinking: 'ਚਿੰਤਨਾ',
    muted: 'ਨੀਹਿਤਾ',
    listening: 'ਸਾਵਧਾਨਾ',
    muteMic: 'ਮਾਇਕਰੋਫੋਨਾ਼ ਨੀਹਿਤਾ',
    unmuteMic: 'ਮਾਇਕਰੋਫੋਨਾ਼ ਨੀਹਿਤੰ ਨੂਨਾ',
    stopListening: 'ਸਾਵਧਾਨੰ ਨਿਵੱਟਹੰ ਪੱਕਆਯਾ',
    stopShort: 'ਨਿਵੱਟਹ',
    endConversation: 'ਵਾਣੀਯਾ ਸਮਵਾਦੰ ਸਮਾਪਤਾ',
    endShort: 'ਸਮਾਪਤਾ',
    stopDictation: 'ਲਿਖਾਨੰ ਨਿਵੱਟਹ',
    transcribingDictation: 'ਲਿਖਾਨੰ ਲਿਖਾਨਾ',
    voiceDictation: 'ਵਾਚਾਲਿਖਾਪਨ',
    speakReplies: 'ਪਟਿਵਚਨਾਨਿ ਉੱਚਾ ਪਠ',
    stopSpeakingReplies: 'ਪਟਿਵਚਨਾਨਿ ਉੱਚਾ ਮਾ ਪਠ',
    lookupLoading: 'ਗਵੇਸੰਤੋ…',
    lookupNoMatches: 'ਨ ਕਿਞ੍ਚਿ ਲੱਭਤਿ.',
    lookupTry: 'ਵਾਯਮਾਹਿ',
    lookupOr: 'ਵਾ',
    commonCommands: 'ਸਾਧਾਰਣਾ ਆਣਾ',
    hotkeys: 'ਕੀਸੰਕੇਤਾ',
    helpFooter: 'ਪੂਰਣਫਲਕੰ ਵਿਵਰਤਿ · ਪੱਚਾਕਾਸੰ ਅਪਨੇਤਿ',
    commandDescs: {
      '/help': 'ਸੱਬ ਆਣਾ + ਕੀਸੰਕੇਤਾ ਸੂਚੀ',
      '/clear': 'ਨਵੰ ਸੰਨਿਵੇਸੰ ਆਰਭ',
      '/resume': 'ਪੁਰਾਣਾ ਸੈਸ਼ਨ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
      '/details': 'ਗੱਲਬਾਤ ਦੇ ਵੇਰਵਿਆਂ ਦਾ ਪੱਧਰ ਨਿਯੰਤਰਿਤ ਕਰੋ',
      '/copy': 'ਚੁਣਿਆ ਪਾਠ ਜਾਂ ਸਹਾਇਕ ਦਾ ਆਖ਼ਰੀ ਸੁਨੇਹਾ ਨਕਲ ਕਰੋ',
      '/quit': 'OpenAmer ਤੋਂ ਬਾਹਰ ਜਾਓ'
    },
    hotkeyDescs: {
      'composer.mention': 'ਫ਼ਾਈਲਾਂ, ਫੋਲਡਰਾਂ, URL ਅਤੇ Git ਦਾ ਹਵਾਲਾ ਦਿਓ',
      'composer.slash': 'ਸਲੈਸ਼ ਕਮਾਂਡਾਂ ਦੀ ਸੂਚੀ',
      'composer.help': 'ਇਹ ਤੁਰੰਤ ਸਹਾਇਤਾ (ਹਟਾਉਣ ਲਈ Delete ਦਬਾਓ)',
      'composer.sendNewline': 'ਭੇਜੋ · ਨਵੀਂ ਲਾਈਨ ਲਈ Shift+Enter',
      'composer.sendQueued': 'ਕਤਾਰ ਵਿੱਚ ਅਗਲੀ ਵਾਰੀ ਭੇਜੋ',
      'keybinds.openPanel': 'ਸਾਰੇ ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
      'composer.cancel': 'ਪੌਪਓਵਰ ਬੰਦ ਕਰੋ · ਕਾਰਵਾਈ ਰੱਦ ਕਰੋ',
      'composer.history': 'ਪੌਪਓਵਰ / ਇਤਿਹਾਸ ਵਿੱਚ ਚੱਕਰ ਲਗਾਓ'
    },
    attachUrlTitle: 'URL ਜੋੜੋ',
    attachUrlDesc: 'OpenAmer ਪੰਨੇ ਨੂੰ ਲੈਂਚੇਗਾ ਅਤੇ ਇਸ ਟਰਨ ਲਈ ਸੰਦਰਭ ਵਜੋਂ ਸ਼ਾਮਲ ਕਰੇਗਾ।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ਪੂਰਾ URL ਸ਼ਾਮਲ ਕਰੋ, ਜਿਵੇਂ ',
    attach: 'ਜੋੜੋ',
    queued: count => `${count} ਕਤਾਰ ਵਿੱਚ`,
    queuedPaused: count => `${count} ਕਤਾਰ ਵਿੱਚ — ਅਸਥਾਈ ਕੀਤਾ`,
    attachmentOnly: 'ਸਿਰਫ਼ ਸੰਲਗਨ ਵਾਲਾ ਟਰਨ',
    emptyTurn: 'ਖਾਲੀ ਟਰਨ',
    attachments: count => `${count} ਸੰਲਗਨ${count === 1 ? '' : 's'}`,
    editingInComposer: 'ਕੋਮਪੋਜ਼ਰ ਵਿੱਚ ਸੋਧ ਰਿਹਾ ਹੈ',
    editingQueuedInComposer: 'ਕੋਮਪੋਜ਼ਰ ਵਿੱਚ ਕਤਾਰ ਵਿੱਚ ਲੱਗੀ ਟਰਨ ਦੀ ਸੋਧ ਜਾਰੀ ਹੈ',
    queueEdit: 'ਸੋਧੋ',
    queueSendNext: 'ਅਗਲਾ',
    queueSend: 'ਭੇਜੋ',
    queueDelete: 'ਮਿਟਾਓ',
    queueResume: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    queueResumeTip: 'ਸਟਾਪ ਕਰਨ ਕੇ ਰੁਕਿਆ ਗਿਆ — ਕਤਾਰਬੱਧ ਟਰਨਾਂ ਭੇਜਣਾ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    queueStuckTitle: 'ਕਤਾਰਬੱਧ ਸੁਨੇਹਾ ਨਹੀਂ ਭੇਜਿਆ ਗਿਆ',
    queueStuckBody:
      'ਕਤਾਰਬੱਧ ਟਰਨ ਭੇਜਣ ਵਿੱਚ ਲਗਾਤਾਰ ਅਸਫਲ ਰਿਹਾ। ਇਹ ਅਜੇ ਵੀ ਕਤਾਰ ਵਿੱਚ ਹੈ — ਇਸਨੂੰ ਦੁਬਾਰਾ ਭੇਜਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    previewUnavailable: 'ਝਲਕ ਉਪਲਬਧ ਨਹੀਂ',
    previewLabel: label => `ਝਲਕ ${label}`,
    couldNotPreview: label => `${label} ਦੀ ਝਲਕ ਨਹੀਂ ਲਈ ਜਾ ਸਕੀ`,
    removeAttachment: label => `${label} ਹਟਾਓ`,
    dictating: 'ਬੋਲ ਕੇ ਲਿਖ ਰਹੇ ਹਾਂ',
    preparingAudio: 'ਆਡੀਓ ਤਿਆਰ ਕਰ ਰਹੇ ਹਾਂ',
    speakingResponse: 'ਵਾਚਿਕ ਪਟਿਵਚਨ',
    readingAloud: 'ਉੱਚਾ ਪਾਠ',
    themeSuggestions: 'ਕਾਰਜਤਲ ਵਿਸਯ ਸੁਚਨਾ',
    noMatchingThemes: 'ਸਮਾਨ ਵਿਸਯਾ ਨਤ੍ਥਿ.',
    themeTryPre: 'ਵਾਯਾਮ ਕਰ ',
    themeTryPost: '.',
    attachLabel: 'ਯੋਜੇਹਿ',
    files: 'ਪਤ੍ਤਕਾਨਿ…',
    folder: 'ਥਵਿਕਾ…',
    images: 'ਚਿਤ੍ਰਾਨਿ…',
    pasteImage: 'ਚਿਤ੍ਰੰ ਲਿਮ੍ਪ',
    url: 'URL…',
    promptSnippets: 'ਪ੍ਰੇਰਕ ਟੁਕੜੇ…',
    tipPre: 'ਸੁਝਾਅ: ਫ਼ਾਈਲਾਂ ਦਾ ਹਵਾਲਾ ਦੇਣ ਲਈ ',
    tipPost: ' ਟਾਈਪ ਕਰੋ।',
    snippetsTitle: 'ਪ੍ਰੇਰਕ ਟੁਕੜੇ',
    snippetsDesc: 'ਲਿਖਤ ਖੇਤਰ ਵਿੱਚ ਜੋੜਨ ਲਈ ਸ਼ੁਰੂਆਤੀ ਪ੍ਰੇਰਕ ਚੁਣੋ।',
    dropFiles: 'ਨੱਥੀ ਕਰਨ ਲਈ ਫ਼ਾਈਲਾਂ ਛੱਡੋ',
    dropSession: 'ਇਸ ਗੱਲਬਾਤ ਨੂੰ ਜੋੜਨ ਲਈ ਛੱਡੋ',
    snippets: {
      codeReview: {
        label: 'ਕੋਡ ਦੀ ਸਮੀਖਿਆ',
        description: 'ਮੌਜੂਦਾ ਤਬਦੀਲੀ ਵਿੱਚ ਪਿੱਛੇ ਪਏ ਨੁਕਸ, ਛੁੱਟੇ ਹੋਏ ਮਾਮਲੇ ਅਤੇ ਗੁੰਮ ਜਾਂਚਾਂ ਲੱਭੋ।',
        text: 'ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਵਿੱਚ ਨੁਕਸ, ਪਿੱਛੇ ਪਏ ਬਦਲਾਅ ਅਤੇ ਗੁੰਮ ਜਾਂਚਾਂ ਲੱਭੋ।'
      },
      implementationPlan: {
        label: 'ਲਾਗੂ ਕਰਨ ਦੀ ਯੋਜਨਾ',
        description: 'ਕੋਡ ਨੂੰ ਛੂਹਣ ਤੋਂ ਪਹਿਲਾਂ ਤਰੀਕਾ ਤੈਅ ਕਰੋ, ਤਾਂ ਜੋ ਅੰਤਰ ਕੇਂਦਰਿਤ ਰਹੇ।',
        text: 'ਕੋਡ ਬਦਲਣ ਤੋਂ ਪਹਿਲਾਂ ਸੰਖਿਪਤ ਲਾਗੂ ਯੋਜਨਾ ਬਣਾਓ।'
      },
      explainThis: {
        label: 'ਇਹ ਸਮਝਾਓ।',
        description: 'ਚੁਣੀ ਹੋਈ ਕੋਡ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ ਦੱਸੋ ਅਤੇ ਮੁੱਖ ਫਾਈਲਾਂ ਨਾਲ ਲਿੰਕ ਕਰੋ।',
        text: 'ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ ਮੈਨੂੰ ਮੁੱਖ ਫਾਈਲਾਂ ਦੇ ਬਿੰਦੂ ਦਿਓ।'
      }
    },
    promptLab: {
      title: 'ਪ੍ਰੋਮਪਟ ਲੈਬ',
      description: 'ਖੋਜੋ, ਵਿਸ਼ਿਆ ਅਨੁਸਾਰ ਬ੍ਰਾਊਜ਼ ਕਰੋ, ਜਾਂ ਆਪਣੇ ਪ੍ਰੋਮਪਟ ਸੰਭਾਲੋ।',
      searchPlaceholder: 'ਪ੍ਰੋਮਪਟ ਲੱਭੋ',
      saved: 'ਸੰਭਾਲੇ ਪ੍ਰੋਮਪਟ',
      savedEmpty: 'ਹਾਲੇ ਕੋਈ ਸੰਭਾਲੇ ਪ੍ਰੋਮਪਟ ਨਹੀਂ',
      topicsTitle: 'ਵਿਸ਼ੇ',
      showLess: 'ਘੱਟ ਦਿਖਾਓ',
      showMore: 'ਹੋਰ ਦਿਖਾਓ',
      filterAll: 'ਸਭ',
      filterCore: 'OpenAmer',
      filterOwn: 'ਮੇਰੇ',
      empty: 'ਕੋਈ ਪ੍ਰੋਮਪਟ ਨਹੀਂ ਮਿਲਿਆ',
      emptyHint: 'ਹੋਰ ਵਿਸ਼ਾ ਚੁਣੋ ਜਾਂ ਖੋਜ ਸਾਫ਼ ਕਰੋ।',
      newPrompt: 'ਨਵਾਂ ਪ੍ਰੋਮਪਟ',
      newPromptTitle: 'ਸਿਰਲੇਖ',
      newPromptBody: 'ਪ੍ਰੋਮਪਟ ਲਿਖਤ [placeholders] ਨਾਲ',
      savePrompt: 'ਪ੍ਰੋਮਪਟ ਸੰਭਾਲੋ',
      cancelPrompt: 'ਰੱਦ ਕਰੋ',
      bookmark: 'ਪ੍ਰੋਮਪਟ ਬੁੱਕਮਾਰਕ ਬਣਾਓ',
      unsavePrompt: 'ਬੁੱਕਮਾਰਕ ਹਟਾਓ',
      removePrompt: 'ਪ੍ਰੋਮਪਟ ਮਿਟਾਓ',
      suggestedByCore: 'OpenAmer ਦੁਆਰਾ ਸੁਝਾਇਆ ਗਿਆ',
      createdByYou: 'ਤੁਹਾਡੇ ਵੱਲੋਂ ਬਣਾਇਆ',
      insertHint: "ਪ੍ਰੋਮਪਟ 'ਤੇ ਕਲਿੱਕ ਕਰਨੇ ਨਾਲ ਇਹ ਕੰਪੋਜ਼ਰ ਵਿੱਚ ਪਾਇਆ ਜਾਂਦਾ ਹੈ",
      topics: {
        analyze: 'ਵਿਸ਼ਲੇਸ਼ ਕਰੋ',
        ask: 'ਪੁੱਛੋ',
        assist: 'ਸਹਾਇਤਾ',
        followUp: 'ਅਨੁਸਰਣ',
        code: 'ਕੋਡ',
        create: 'ਬਣਾਓ',
        edit: 'ਸੰਪਾਦਨ',
        learn: 'ਸਿੱਖੋ',
        optimize: 'ਅਨੁਕੂਲਿਤ',
        personalize: 'ਵਿਅਕਤੀਗਤ',
        prepare: 'ਤਿਆਰ ਕਰੋ',
        troubleshoot: 'ਸਮੱਸਿਆ ਨਿਵਾਰਣ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ਮੈਨੂਅਲ ਵਿਸ਼ਲੇਸ਼ਣ ਨਾਲ AI ਦੀ ਤੁਲਨਾ ਕਰੋ'
        },
        'compare-options': {
          body: '[ਪ੍ਰੋਜੈਕਟ] ਲਈ ਇੱਕੋ ਮਾਪਦੰਡਾਂ ਦੇ ਵਿਰੁੱਧ [ਵਿਕਲਪ A] ਅਤੇ [ਵਿਕਲਪ B] ਦੇ ਫਾਇਦੇ ਅਤੇ ਨੁਕਸਾਨਾਂ ਦੀ ਸੂਚੀ ਬਣਾਓ, ਫਿਰ ਕਾਰਨ ਦੇ ਨਾਲ ਇੱਕ ਦੀ ਸਿਫਾਰਸ਼ ਕਰੋ।',
          title: 'ਵਿਕਲਪ A ਅਤੇ B ਦਾ ਤੁਲਨਾਤਮਕ ਮੁਲਾਂਕਣ ਕਰੋ'
        },
        'compare-history': {
          body: 'ਤੁਲਨਾ ਕਰੋ ਕਿ [ਪ੍ਰੋਜੈਕਟ ਜਾਂ ਪਹੁੰਚ] ਨੇ [ਸਮੇਂ ਦੀ ਸੀਮਾ] ਵਿੱਚ ਕਿਵੇਂ ਪ੍ਰਦਰਸ਼ਨ ਕੀਤਾ ਅਤੇ ਉਨ੍ਹਾਂ ਸਬਕਾਂ ਨੂੰ ਕੱਢੋ ਜੋ ਅਜੇ ਵੀ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।',
          title: 'ਪਿਛਲੇ ਪ੍ਰਦਰਸ਼ਨ ਦੀ ਤੁਲਨਾ ਕਰੋ'
        },
        'summarize-differences': {
          body: '[ਵਰਤੋਂ ਦੇ ਕੇਸ] ਲਈ [ਸੰਦ 1] ਅਤੇ [ਸੰਦ 2] ਦੇ ਵਿਚਕਾਰ ਮੁੱਖ ਅੰਤਰਾਂ ਨੂੰ ਇੱਕ ਸਾਰਣੀ ਵਿੱਚ ਸੰਖੇਪ ਕਰੋ: ਸਮਰੱਥਾ, ਲਾਗਤ, ਕੋਸ਼ਿਸ਼, ਜੋਖਮ।',
          title: 'ਸੰਦਾਂ ਦੇ ਅੰਤਰਾਂ ਦਾ ਸਾਰ'
        },
        'root-cause': {
          body: '[ਲੱਛਣ] ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ ਅਤੇ ਮੂਲ ਕਾਰਨ ਨੂੰ ਸਾਈਡ ਇਫੈਕਟ ਤੋਂ ਵੱਖ ਕਰੋ। ਹਰੇਕ ਪਰਿਕਲਪਨਾ ਲਈ ਉਸ ਜਾਂਚ ਦਾ ਨਾਮ ਦੱਸੋ ਜੋ ਇਸਨੂੰ ਗਲਤ ਸਾਬਤ ਕਰੇਗੀ।',
          title: 'ਕਾਰਨ ਨੂੰ ਲੱਛਣ ਤੋਂ ਵੱਖ ਕਰੋ'
        },
        'measure-claim': {
          body: 'ਮੇਰਾ ਦਾਅਵਾ [ਦਾਅਵਾ] ਹੈ। ਉਸ ਸਹੀ ਮਾਪ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ ਜੋ ਇਸਨੂੰ ਸਾਬਤ ਜਾਂ ਅਸਵੀਕਾਰ ਕਰੇਗਾ, ਫਿਰ ਇਸਨੂੰ ਚਲਾਓ ਅਤੇ ਸੰਖਿਆ ਦੀ ਰਿਪੋਰਟ ਕਰੋ।',
          title: 'ਦਾਅਵੇ ਨੂੰ ਮਾਪ ਵਿੱਚ ਬਦਲੋ'
        },
        'clarify-scope': {
          body: 'ਤੁਹਾਡੇ [ਕੰਮ] ਨੂੰ ਲਾਗੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਮੈਨੂੰ ਉਹ ਪੰਜ ਸਵਾਲ ਪੁੱਛੋ ਜਿਨ੍ਹਾਂ ਦੇ ਜਵਾਬ ਡਿਜ਼ਾਈਨ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਬਦਲਣਗੇ।',
          title: 'ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਪੱਸ਼ਟ ਕਰੋ'
        },
        'challenge-assumptions': {
          body: '[area] piṭhiye imā sabbe maññanāyāni vārayatu. Yaṃ sādhaṃ vutāni yaṃ anumānanīti taṃ nishidhatu.',
          title: 'Gupta maññanāyāni pahaṭṭhamatu'
        },
        'whats-missing': {
          body: '[goal] sampannanti vadanṭhu kiṃ atthi na? Sākkhye, parīkkhāsu, lekhanesu ca aparādha-saṃvāra-paddhatisu ca vāri-thānaṃ vārayatu.',
          title: 'Kiṃ ajja pi na atthi'
        },
        'decision-record': {
          body: '[decision] nimittaṃ khaṇika-niṇṇaya-lekhanaṃ likhatu: sandarbho, vicāritā vikalpā, varṇitaṃ, phalaṃ, ca kiṃ taṃ parivarteti.',
          title: 'Niṇṇaya-lekhanaṃ likhatu'
        },
        'second-opinion': {
          body: '[plan or code] bhanti sandahe-vattaka-parīkkhaka bhava. Kutthaṃ taṃ prathamaṃ bhangissati, ca taṃ nivārayituṃ sasta-maññanā kiṃ atthi?',
          title: 'Dutiya-maṭṭhaṃ gāhatu'
        },
        'plan-my-day': {
          body: 'Imasmiṃ pariyoge khula-kamma-kāre phala-māgena caṇṇatu, ca adaivasaṃ karaniyaṃ tinnīni vārayatu, sateka-kāraṇena saha.',
          title: 'Mama divasaṃ niyojatu'
        },
        'summarize-thread': {
          body: 'Imāṃ saṃbhāsanaṃ saṅkhepatu: kata-niṇṇayā, khula-pucchā, ca phalaṃ. 150 padānaṃ adhiko mā hove.',
          title: 'Imāṃ sūtaṃ saṅkhepatu'
        },
        'draft-reply': {
          body: '[message] nimittaṃ mama vācāya uttaranaṃ likhatu: khaṇikaṃ, saca-vattaṃ, anavāsara-padāni vinītaṃ. Tehi kiṃ ekkaṃ mama ajja pi icchāmīti vārayatu.',
          title: 'Uttaraṇaṃ likhatu'
        },
        checklist: {
          body: '[goal] ekānu-krama-sūciṃ karatu, ekaka-parīkkhā-soppaṇṇena saha, yathā sākkhā vinā na sampannanti vadanṭhu.',
          title: 'Imāṃ sūciṃ karatu'
        },
        'meeting-notes': {
          body: 'Imāni lekhanīni kamma-kāre karatu, svāmīna ca agami-paddhatina ca saha, tato kiṃ ajja pi anirṇitaṃ vārayatu.',
          title: 'Lekhanīni kammāni karatu'
        },
        'resume-work': {
          body: 'Imassa pariyogassa vartamāna-avasthāṃ paṭhātū, kutthaṃ mayaṃ thitā, kiṃ sādhaṃ vutā, ca ekkaṃ agami-paddhatiṃ vārayatu.',
          title: 'Thitā-ṭhāne punarāramatu'
        },
        'find-open-todos': {
          body: 'Imasmiṃ pariyoge TODO, FIXME ca ardha-sampanna-mārge anveshatu, tato taṃ bhaya-māgena caṇṇatu.',
          title: 'Khula-antāni anveshatu'
        },
        'recap-session': {
          body: '[topic] nimittaṃ antimā-sabhaṃ saṅkhepatu: diskasmiṃ kiṃ vinirūḍhaṃ, kiṃ kevalaṃ vutā, ca kiṃ sākkhā avasikati.',
          title: 'Antimā-sabhaṃ saṅkhepatu'
        },
        'catch-up-changes': {
          body: 'Imasmiṃ repo [date or commit] tasmā pachā kiṃ vinirūḍhaṃ vārayatu, ca vīriya-vinirūḍhaṃ refactors ca formatting ca vārayatu.',
          title: 'ਪਰਿਵਰਤਨਾਂ ਨੂੰ ਸਮਝੋ'
        },
        'restore-context': {
          body: "ਰੈਪੋ ਅਤੇ ਨੋਟਸ ਤੋਂ [task] ਲਈ ਮੇਰਾ ਸੰਦਰਭ ਮੁੜ ਬਣਾਓ: ਇਹ ਕੀ ਕਰਦਾ ਹੈ, ਇਸਦੀ ਜਾਂਚ ਕਿਵੇਂ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਇਹ ਆਮ ਤੌਰ 'ਤੇ ਕਿੱਥੇ ਟੁੱਟਦਾ ਹੈ।",
          title: 'ਮੇਰਾ ਸੰਦਰਭ ਬਹਾਲ ਕਰੋ'
        },
        'code-review': {
          body: 'ਰਿਗਰੈਸ਼ਨਾਂ, ਛੁੱਟੇ ਹੋਏ ਐਜ ਕੇਸਾਂ ਅਤੇ ਗੁੰਮ ਹੋਏ ਟੈਸਟਾਂ ਲਈ ਮੌਜੂਦਾ ਪਰਿਵਰਤਨ ਦੀ ਸਮੀਖਿਆ ਕਰੋ। ਲੱਭਤਾਂ ਨੂੰ ਗੰਭੀਰਤਾ, ਫਾਈਲ ਅਤੇ ਲਾਈਨ ਦੇ ਨਾਲ ਰਿਪੋਰਟ ਕਰੋ।',
          title: 'ਕੋਡ ਸਮੀਖਿਆ'
        },
        'implementation-plan': {
          body: 'ਕੋਡ ਨੂੰ ਛੂਹਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਸੰਖੇਪ ਲਾਗੂ ਕਰਨ ਦੀ ਯੋਜਨਾ ਲਿਖੋ: ਫਾਈਲਾਂ, ਪਰਿਵਰਤਨਾਂ ਦਾ ਕ੍ਰਮ, ਜੋਖਮ, ਅਤੇ ਹਰੇਕ ਕਦਮ ਦੀ ਪੁਸ਼ਟੀ ਕਿਵੇਂ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
          title: 'ਲਾਗੂ ਕਰਨ ਦੀ ਯੋਜਨਾ'
        },
        'explain-this': {
          body: 'ਸਮਝਾਓ ਕਿ ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ ਮੈਨੂੰ ਮੁੱਖ ਫਾਈਲਾਂ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ: ਐਂਟਰੀ ਪੁਆਇੰਟ, ਡਾਟਾ ਪ੍ਰਵਾਹ, ਅਤੇ ਗੈਰ-ਸਪੱਸ਼ਟ ਹਿੱਸਾ।',
          title: 'ਇਸ ਕੋਡ ਨੂੰ ਸਮਝਾਓ'
        },
        'write-tests': {
          body: 'ਉਹ ਟੈਸਟ ਲਿਖੋ ਜੋ ਇਸ ਪਰਿਵਰਤਨ ਵਿੱਚ ਗੁੰਮ ਹਨ, ਜਿਸ ਵਿੱਚ ਇੱਕ ਅਜਿਹਾ ਟੈਸਟ ਹੋਵੇ ਜੋ ਸੁਧਾਰ ਤੋਂ ਪਹਿਲਾਂ ਫੇਲ੍ਹ ਹੋ ਜਾਵੇ। ਉਹਨਾਂ ਨੂੰ ਚਲਾਓ ਅਤੇ ਨਤੀਜਾ ਦਿਖਾਓ।',
          title: 'ਗੁੰਮ ਹੋਏ ਟੈਸਟ ਲਿਖੋ'
        },
        'find-bug': {
          body: 'ਪਤਾ ਲਗਾਓ ਕਿ [symptom] ਕਿਉਂ ਹੁੰਦਾ ਹੈ। ਇੱਕ ਸਮੇਂ ਵਿੱਚ ਇੱਕ ਪਰਿਕਲਪਨਾ ਬਣਾਓ, ਮਾਪ ਨਾਲ ਇਸਨੂੰ ਸਾਬਤ ਕਰੋ ਜਾਂ ਖਤਮ ਕਰੋ, ਅਤੇ ਸਿਰਫ ਫਿਰ ਕੋਡ ਬਦਲੋ।',
          title: 'ਬੱਗ ਲੱਭੋ'
        },
        'tighten-diff': {
          body: 'ਇਸ ਪਰਿਵਰਤਨ ਨੂੰ ਸਭ ਤੋਂ ਛੋਟੇ ਡਿਫ (diff) ਵਿੱਚ ਘਟਾਓ ਜੋ ਸਮੱਸਿਆ ਨੂੰ ਹੱਲ ਕਰਦਾ ਹੈ। ਸੂਚੀਬੱਧ ਕਰੋ ਕਿ ਤੁਸੀਂ ਕੀ ਛੱਡੋਗੇ ਅਤੇ ਕਿਉਂ।',
          title: 'ਡਿਫ ਨੂੰ ਛੋਟਾ ਰੱਖੋ'
        },
        'scaffold-feature': {
          body: '[feature] ਨੂੰ ਅੰਤ ਤੱਕ ਬਣਾਓ: ਡਾਟਾ ਮਾਡਲ, ਐਂਟਰੀ ਪੁਆਇੰਟ, ਟੈਸਟ ਅਤੇ ਦਸਤਾਵੇਜ਼। ਤੁਹਾਡੇ ਦੁਆਰਾ ਬਣਾਈ ਗਈ ਹਰੇਕ ਫਾਈਲ ਦਾ ਨਾਮ ਰੱਖੋ।',
          title: 'ਫੀਚਰ ਦਾ ਢਾਂਚਾ ਤਿਆਰ ਕਰੋ'
        },
        'write-readme': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਲਈ ਇੱਕ README ਲਿਖੋ: ਇਹ ਕੀ ਕਰਦਾ ਹੈ, ਇਸਨੂੰ ਕਿਵੇਂ ਚਲਾਉਣਾ ਹੈ, ਇਹ ਕਿਵੇਂ ਪੁਸ਼ਟੀ ਕਰਨੀ ਹੈ ਕਿ ਇਹ ਕੰਮ ਕਰਦਾ ਹੈ, ਅਤੇ ਜਾਣੀਆਂ ਗਈਆਂ ਸੀਮਾਵਾਂ।',
          title: 'README ਲਿਖੋ'
        },
        'api-endpoint': {
          body: '[resource] ਲਈ ਇੱਕ ਐਂਡਪੁਆਇੰਟ ਜੋੜੋ: ਰੂਟ, ਵੈਲੀਡੇਸ਼ਨ, ਗਲਤੀ ਦੇ ਕੇਸ ਅਤੇ ਪ੍ਰਤੀ ਕੇਸ ਇੱਕ ਟੈਸਟ। ਮੌਜੂਦਾ ਪੈਟਰਨਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।',
          title: 'ਐਂਡਪੁਆਇੰਟ ਜੋੜੋ'
        },
        'ui-component': {
          body: 'ਮੌਜੂਦਾ ਪ੍ਰੀਮਿਟਿਵਸ ਨਾਲ [component] ਬਣਾਓ: ਲੋਡਿੰਗ, ਖਾਲੀ, ਗਲਤੀ ਅਤੇ ਭਰਪੂਰ ਲਈ ਸਟੇਟਸ, ਨਾਲ ਹੀ ਕੀਬੋਰਡ ਪਹੁੰਚ।',
          title: 'UI ਕੰਪੋਨੈਂਟ ਬਣਾਓ'
        },
        'sample-data': {
          body: '[entity] ਲਈ ਯਥਾਰਥਵਾਦੀ ਨਮੂਨਾ ਡਾਟਾ ਤਿਆਰ ਕਰੋ: 20 ਰੋਅ ਜੋ ਉਹਨਾਂ ਐਜ ਕੇਸਾਂ ਨੂੰ ਉਜਾਗਰ ਕਰਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ UI ਨੂੰ ਸਹਿਣ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।',
          title: 'ਨਮੂਨਾ ਡਾਟਾ ਤਿਆਰ ਕਰੋ'
        },
        'rename-across': {
          body: '[old name] ਨੂੰ [new name] ਵਿੱਚ ਹਰ ਜਗ੍ਹਾ ਬਦਲੋ, ਟੈਸਟਾਂ, ਦਸਤਾਵੇਜ਼ਾਂ ਅਤੇ ਕੌਂਫਿਗ ਸਮੇਤ। ਸੋਧਣ ਤੋਂ ਪਹਿਲਾਂ ਸੂਚੀ ਦਿਖਾਓ।',
          title: 'ਕੋਡਬੇਸ ਵਿੱਚ ਨਾਮ ਬਦਲੋ'
        },
        'extract-function': {
          body: '[block] ਨੂੰ ਟੈਸਟ ਦੇ ਨਾਲ ਇੱਕ ਨਾਮਕਿਤ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੱਢੋ। ਵਿਵਹਾਰ ਨੂੰ ਇੱਕੋ ਜਿਹਾ ਰੱਖੋ ਅਤੇ ਦੱਸੋ ਕਿ ਨਾਮ ਸਹੀ ਕਿਉਂ ਹੈ।',
          title: 'ਫੰਕਸ਼ਨ ਕੱਢੋ'
        },
        'migrate-api': {
          body: '[call site] ਨੂੰ [new API] ਵਿੱਚ ਤਬਦੀਲ ਕਰੋ। ਹਰ ਵਿਵਹਾਰਕ ਅੰਤਰ ਦੀ ਸੂਚੀ ਬਣਾਓ ਅਤੇ ਹਰੇਕ ਨੂੰ ਟੈਸਟ ਨਾਲ ਕਵਰ ਕਰੋ।',
          title: 'ਨਵੀਂ API ਵਿੱਚ ਤਬਦੀਲ ਕਰੋ'
        },
        'update-deps': {
          body: '[dependency] navatama-anukūla-rupena vārayatu, parīkkhāṃ karatu, ca kiṃ bhangissaṃ diff-ena saha vārayatu.',
          title: 'ਡਿਪੈਂਡੈਂਸੀਜ਼ ਅਪਡੇਟ ਕਰੋ'
        },
        'format-pass': {
          body: "[path] 'ਤੇ ਫਾਰਮੈਟਰ ਚਲਾਓ ਤਾਂ ਜੋ ਅਗਲਾ ਅਸਲ ਬਦਲਾਅ ਪੜ੍ਹਨਯੋਗ ਹੋਵੇ। ਸਾਬਤ ਕਰੋ ਕਿ ਡਿਫ ਸਿਰਫ ਫਾਰਮੈਟਿੰਗ ਹੈ।",
          title: 'ਸਿਰਫ ਫਾਰਮੈਟਰ ਪਾਸ'
        },
        'tour-codebase': {
          body: 'ਮੈਨੂੰ ਇਸ ਕੋਡਬੇਸ ਦਾ ਪੜ੍ਹਨ ਦਾ ਦੌਰਾ ਕਰਵਾਓ: ਪੰਜ ਫਾਈਲਾਂ ਜੋ ਇਸਦਾ ਜ਼ਿਆਦਾਤਰ ਹਿੱਸਾ ਸਮਝਾਉਂਦੀਆਂ ਹਨ, ਸਹੀ ਕ੍ਰਮ ਵਿੱਚ, ਹਰੇਕ ਲਈ ਇੱਕ ਵਾਕ।',
          title: 'ਕੋਡਬੇਸ ਦਾ ਦੌਰਾ'
        },
        'teach-concept': {
          body: 'ਮੈਨੂੰ [concept] ਸਿਖਾਓ, ਉਸ ਤੋਂ ਸ਼ੁਰੂ ਕਰਕੇ ਜੋ ਮੈਂ ਪਹਿਲਾਂ ਹੀ [related thing] ਬਾਰੇ ਜਾਣਦਾ ਹਾਂ, ਇੱਕ ਕੰਮ ਕੀਤੇ ਉਦਾਹਰਣ ਅਤੇ ਇੱਕ ਜਾਲ ਦੇ ਨਾਲ।',
          title: 'ਸੰਕਲਪ ਸਿਖਾਓ'
        },
        'trace-dataflow': {
          body: '[value] ਨੂੰ ਉੱਥੋਂ ਟ੍ਰੇਸ ਕਰੋ ਜਿੱਥੇ ਇਹ ਸਿਸਟਮ ਵਿੱਚ ਦਾਖਲ ਹੁੰਦਾ ਹੈ ਅਤੇ ਜਿੱਥੇ ਇਹ ਸਟੋਰ ਅਤੇ ਰੈਂਡਰ ਹੁੰਦਾ ਹੈ। ਹਰੇਕ ਹਾਪ ਨੂੰ ਫਾਈਲ ਅਤੇ ਫੰਕਸ਼ਨ ਦੁਆਰਾ ਨਾਮ ਦਿਓ।',
          title: 'ਡਾਟਾ ਪ੍ਰਵਾਹ ਟ੍ਰੇਸ ਕਰੋ'
        },
        'quiz-me': {
          body: "ਮੈਨੂੰ [topic] 'ਤੇ ਪੰਜ ਸਵਾਲਾਂ ਨਾਲ ਕੁਇਜ਼ ਲਓ ਜੋ ਵਧੇਰੇ ਔਖੇ ਹੁੰਦੇ ਜਾਣ, ਫਿਰ ਉਹਨਾਂ ਦੀ ਵਿਆਖਿਆ ਕਰੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਮੈਂ ਗਲਤੀ ਕੀਤੀ।",
          title: 'ਮੈਨੂੰ ਕੁਇਜ਼ ਲਓ'
        },
        'reading-list': {
          body: "ਮੈਨੂੰ [topic] 'ਤੇ ਇੱਕ ਛੋਟੀ ਪੜ੍ਹਨ ਦੀ ਸੂਚੀ ਦਿਓ: ਪਹਿਲਾਂ ਮੁੱਖ ਸਰੋਤ, ਹਰੇਕ ਲਈ ਇਹ ਕਿ ਉਹ ਕਿਸ ਦਾ ਜਵਾਬ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕਿਸ ਦਾ ਨਹੀਂ।",
          title: 'ਪੜ੍ਹਨ ਦੀ ਸੂਚੀ ਤਿਆਰ ਕਰੋ'
        },
        'profile-hotpath': {
          body: '[path or function] ਦਾ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ ਅਤੇ ਨੰਬਰਾਂ ਦੇ ਨਾਲ ਸਿਖਰ ਦੀਆਂ ਤਿੰਨ ਲਾਗਤਾਂ ਦੇ ਨਾਮ ਦੱਸੋ। ਮਾਪ ਦੁਹਰਾਏ ਜਾਣ ਤੱਕ ਕੁਝ ਨਾ ਬਦਲੋ।',
          title: 'ਹੌਟ ਪਾਥ ਪ੍ਰੋਫਾਈਲ ਕਰੋ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ਦੀ ਟੋਕਨ ਲਾਗਤ ਨੂੰ ਅੱਧਾ ਕਰੋ ਬਿਨਾਂ ਉਹਨਾਂ ਹਿੱਸਿਆਂ ਨੂੰ ਗੁਆਏ ਜੋ ਜਵਾਬ ਨੂੰ ਬਦਲਦੇ ਹਨ। ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦਾ ਦਿਖਾਓ।',
          title: 'ਟੋਕਨ ਲਾਗਤ ਘਟਾਓ'
        },
        'cache-plan': {
          body: '[call] ਲਈ ਕੈਸ਼ ਡਿਜ਼ਾਈਨ ਕਰੋ: ਕੁੰਜੀ, ਰੱਦ ਕਰਨਾ, ਪੁਰਾਣੇ ਹੋਣ ਦਾ ਜੋਖਮ ਅਤੇ ਟੈਸਟ ਜੋ ਸਾਬਤ ਕਰਦਾ ਹੈ ਕਿ ਪੁਰਾਣੀ ਪੜ੍ਹਤ ਨਹੀਂ ਹੋ ਸਕਦੀ।',
          title: 'ਕੈਸ਼ ਜੋੜੋ'
        },
        'query-tuning': {
          body: 'ਪੁੱਛਗਿੱਛ ਨੂੰ ਤੇਜ਼ ਕਰੋ ਅਤੇ ਪਲਾਨ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਦਿਖਾਓ। ਜੇ ਪਲਾਨ ਨਹੀਂ ਬਦਲਦਾ, ਤਾਂ ਦੱਸੋ ਅਤੇ ਰੁਕ ਜਾਓ।',
          title: 'ਪੁੱਛਗਿੱਛ ਨੂੰ ਠੀਕ ਕਰੋ'
        },
        'bundle-size': {
          body: 'ਸਮਝਾਓ ਕਿ [bundle] [size] ਤੱਕ ਕਿਉਂ ਵਧਿਆ ਅਤੇ ਵਿਵਹਾਰ ਬਦਲੇ ਬਿਨਾਂ ਇਸਨੂੰ ਹਟਾਓ। ਸਾਈਜ਼ ਦੇ ਅੰਤਰ ਨੂੰ ਸਾਬਤ ਕਰੋ।',
          title: 'ਬੰਡਲ ਨੂੰ ਛੋਟਾ ਕਰੋ'
        },
        'set-tone': {
          body: 'ਹੁਣ ਤੋਂ [tone, e.g. blunt and short] ਵਿੱਚ ਜਵਾਬ ਦਿਓ। ਕੋਡ ਅਤੇ ਕਮਿਟਸ ਨੂੰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਰੱਖੋ।',
          title: 'ਲਹਿਜਾ ਸੈੱਟ ਕਰੋ'
        },
        'set-format': {
          body: 'ਪਹਿਲਾਂ ਨਤੀਜੇ ਨਾਲ ਜਵਾਬ ਦਿਓ, ਫਿਰ ਵੱਧ ਤੋਂ ਵੱਧ ਤਿੰਨ ਸਹਾਇਕ ਲਾਈਨਾਂ। ਕੋਈ ਭੂਮਿਕਾ ਨਹੀਂ, ਅੰਤ ਵਿੱਚ ਕੋਈ ਸਾਰ ਨਹੀਂ।',
          title: 'ਜਵਾਬ ਦਾ ਫਾਰਮੈਟ ਸੈੱਟ ਕਰੋ'
        },
        'define-boundaries': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਲਈ ਇਹਨਾਂ ਨਿਯਮਾਂ ਨੂੰ ਯਾਦ ਰੱਖੋ: ਹਮੇਸ਼ਾ [do this], ਕਦੇ ਵੀ [do that] ਨਾ ਕਰੋ। ਦੁਬਾਰਾ ਪੁੱਛੇ ਬਿਨਾਂ ਉਹਨਾਂ ਨੂੰ ਲਾਗੂ ਕਰੋ।',
          title: 'ਕਰੋ ਅਤੇ ਨਾ ਕਰੋ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ'
        },
        'remember-context': {
          body: 'ਇਸਨੂੰ ਸਥਾਈ ਸੰਦਰਭ ਵਜੋਂ ਸਟੋਰ ਕਰੋ: [fact]। ਪੁੱਛੇ ਬਿਨਾਂ ਭਵਿੱਖ ਦੇ ਸੈਸ਼ਨਾਂ ਵਿੱਚ ਇਸਦੀ ਵਰਤੋਂ ਕਰੋ।',
          title: 'ਇਸ ਸੰਦਰਭ ਨੂੰ ਯਾਦ ਰੱਖੋ'
        },
        'explain-my-style': {
          body: 'ਮੇਰੇ ਪਿਛਲੇ ਸੰਦੇਸ਼ ਪੜ੍ਹੋ ਅਤੇ ਮੇਰੀ ਕੰਮ ਕਰਨ ਦੀ ਸ਼ੈਲੀ ਨੂੰ ਪੰਜ ਨੁਕਤਿਆਂ ਵਿੱਚ ਦੱਸੋ, ਫਿਰ ਮੈਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਨੂੰ ਇਸਦੇ ਅਨੁਕੂਲ ਹੋਣ ਲਈ ਕੀ ਬਦਲਣਾ ਚਾਹੀਦਾ ਹੈ।',
          title: 'ਮੇਰੀ ਸ਼ੈਲੀ ਪੜ੍ਹੋ'
        },
        'release-checklist': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ਰਿਲੀਜ਼ ਚੈੱਕਲਿਸਟ'
        },
        'migration-plan': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ਮਾਈਗ੍ਰੇਸ਼ਨ ਪਲਾਨ'
        },
        'test-plan': {
          body: '[feature] ਲਈ ਟੈਸਟ ਪਲਾਨ ਲਿਖੋ: ਮਹੱਤਵਪੂਰਨ ਕੇਸ, ਹਰੇਕ ਦਾ ਇੱਕ ਟੈਸਟ, ਅਤੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਲਿਖੋਗੇ।',
          title: 'ਟੈਸਟ ਪਲਾਨ'
        },
        'risk-register': {
          body: '[plan] ਦੇ ਜੋਖਮਾਂ ਨੂੰ ਸੰਭਾਵਨਾ, ਪ੍ਰਭਾਵ ਅਤੇ ਹਰੇਕ ਲਈ ਸਭ ਤੋਂ ਸਸਤੇ ਸ਼ੁਰੂਆਤੀ ਸੰਕੇਤ ਦੇ ਨਾਲ ਸੂਚੀਬੱਧ ਕਰੋ।',
          title: 'ਜੋਖਮ ਰਜਿਸਟਰ'
        },
        'rollback-plan': {
          body: '[change] ਲਈ ਰੋਲਬੈਕ ਪਲਾਨ ਲਿਖੋ: ਵਾਪਸ ਜਾਣ ਦੇ ਸਹੀ ਕਦਮ, ਕਿਹੜਾ ਡਾਟਾ ਸੁਰੱਖਿਅਤ ਰੱਖਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ, ਅਤੇ ਇਹ ਸਾਬਤ ਕਿਵੇਂ ਕਰਨਾ ਹੈ ਕਿ ਰੋਲਬੈਕ ਕੰਮ ਕਰ ਗਿਆ।',
          title: 'ਰੋਲਬੈਕ ਪਲਾਨ'
        },
        'debug-repro': {
          body: '[bug] ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪ੍ਰਤੀਕਰਨ ਬਣਾਓ ਅਤੇ ਉਸਨੂੰ ਫੇਲ ਹੁੰਦਾ ਦਿਖਾਓ। ਪ੍ਰਤੀਕਰਨ ਭਰੋਸੇਯੋਗ ਬਣਨੇ ਤੱਕ ਕੋਈ ਸੁਧਾਰ ਨਹੀਂ।',
          title: 'ਪ੍ਰਤੀਕਰਨ ਬਣਾਓ'
        },
        'read-stacktrace': {
          body: "ਇਹ ਸਟੈਕ ਟ੍ਰੇਸ ਪੜ੍ਹੋ, ਉਹ ਪਹਿਲਾ ਫ੍ਰੇਮ ਦੱਸੋ ਜੋ ਸਾਡਾ ਆਪਣਾ ਹੈ, ਅਤੇ ਦੱਸੋ ਕਿ ਉਸ ਬਿੰਦੂ 'ਤੇ ਕੋਡ ਕਿਸ ਹਾਲਤ ਵਿੱਚ ਸੀ।",
          title: 'ਸਟੈਕ ਟ੍ਰੇਸ ਪੜ੍ਹੋ'
        },
        'flaky-test': {
          body: '[test] ਅਸਥਿਰ ਕਿਉਂ ਹੈ: ਕਿ ਇਹ ਸਮਾਂ, ਸਾਂਝਾ ਹਾਲਤ ਹੈ ਜਾਂ ਵਾਤਾਵਰਣ? ਸਬੂਤ ਦੱਸੋ, ਫਿਰ ਕਾਰਨ ਠੀਕ ਕਰੋ।',
          title: 'ਅਸਥਿਰ ਟੈਸਟ ਨੂੰ ਕਾਬੂ ਵਿੱਚ ਲਾਓ'
        },
        'env-diff': {
          body: 'ਉਹ ਵਾਤਾਵਰਣ ਜਿੱਥੇ [thing] ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ ਉਹ ਜਿੱਥੇ ਫੇਲ ਹੁੰਦਾ ਹੈ ਦੀ ਤੁਲਨਾ ਕਰੋ: ਵਰਜਨ, ਪਾਥ, ਐਨਵੀ ਵੇਰੀਏਬਲ, ਅਨੁਮਤੀਆਂ।',
          title: 'ਵਾਤਾਵਰਣਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ'
        },
        'recover-state': {
          body: 'ਇਹ ਹਾਲਤ ਟੁੱਟੀ ਹੈ: [symptom]. ਪਹਿਲਾਂ ਦੱਸੋ ਕਿ ਕੀ ਅਜੇ ਵੀ ਸਹੀ ਹੈ, ਉਸਦਾ ਬੈਕਅੱਪ ਲਓ, ਫਿਰ ਇੱਕ-ਇੱਕ ਜਾਂਚਣਯੋਗ ਕਦਮ ਨਾਲ ਠੀਕ ਕਰੋ।',
          title: 'ਟੁੱਟੀ ਹਾਲਤ ਨੂੰ ਮੁੜ ਠੀਕ ਕਰੋ'
        }
      }
    }
  },
  statusStack: {
    agents: 'ਏਜੰਟ',
    background: count => `${count} ਪਿਛੋਕੜ`,
    subagents: count => `${count} ਉਪ-ਏਜੰਟ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ਕੰਮ ${done}/${total}`,
    running: 'ਚੱਲ ਰਿਹਾ ਹੈ',
    stop: 'ਰੋਕੋ',
    dismiss: 'ਖਾਰਜ ਕਰੋ',
    exit: code => `ਬਾਹਰ ਜਾਓ ${code}`,
    coding: {
      title: 'ਕੰਮਰੁਕ੍ਖ',
      noBranch: 'ਸਾਖਾ ਨਤ੍ਥਿ',
      detached: 'ਵਿਯੋਜਿਤ',
      clean: 'ਸੁੱਧ',
      changed: count => `${count} ਪਰਿਵਤ੍ਤਿਤ`,
      ahead: count => `${count} ਪੁਰਤੋ`,
      behind: count => `${count} ਪਚ੍ਛਤੋ`,
      review: 'ਪਰਿਕ੍ਖਾ',
      close: 'ਪਿਦਹਾਹਿ',
      openChanges: 'ਪਰਿਵਤ੍ਤਨ ਵਿਵਰਾਹਿ',
      openFile: 'ਫਾਇਲ ਵਿਵਰਾਹਿ',
      stage: 'ਸਜ੍ਜੇਹਿ',
      unstage: 'ਠਪਿਤਂ ਨੀਹਰ',
      stageAll: 'ਸਬ੍ਬਂ ਠਪੇਹਿ',
      viewAsTree: 'ਰੁਕ੍ਖਵਸੇਨ ਪਸ੍ਸ',
      viewAsList: 'ਆਵਲਿਵਸੇਨ ਪਸ੍ਸ',
      revert: 'ਪਚ੍ਚਾਹਰ',
      revertAll: 'ਸਬ੍ਬਂ ਪਚ੍ਚਾਹਰ',
      revertConfirm: 'ਇਮਸ੍ਸ ਫੈਲਸ੍ਸ ਵਿਪਰਿਵਤ੍ਤਨੇ ਛਡ੍ਡੇਤ੍ਵਾ ਤਂ ਸਮਾਦਿਨ੍ਨ-ਅਵਸ੍ਥਾਯ ਪਟ੍ਠਪੇਹਿ? ਇਦਂ ਪੁਨ ਕਾਤੁਂ ਨ ਸਕ੍ਕਾ.',
      revertAllConfirm: 'ਸਬ੍ਬੇ ਵਿਪਰਿਵਤ੍ਤਨੇ ਛਡ੍ਡੇਤ੍ਵਾ ਫੈਲਾਨਿ ਸਮਾਦਿਨ੍ਨ-ਅਵਸ੍ਥਾਯ ਪਟ੍ਠਪੇਹਿ? ਇਦਂ ਪੁਨ ਕਾਤੁਂ ਨ ਸਕ੍ਕਾ.',
      staged: 'ਠਪਿਤ',
      noChanges: 'ਵਿਪਰਿਵਤ੍ਤਨਂ ਨਤ੍ਥਿ',
      notRepo: 'ਗਿਤ-ਨਿਧਿ ਨ ਹੋਤਿ',
      noDiff: 'ਦਸ੍ਸੇਤੁਂ ਅੰਤਰਂ ਨਤ੍ਥਿ',
      scopeUncommitted: 'ਬਿਨਾਂ ਕਮਿਟ ਦੀਆਂ ਤਬਦੀਲਾਂ',
      scopeBranch: 'ਬ੍ਰਾਂਚ',
      scopeLastTurn: 'ਪਿਛਲੀ ਵਾਰ',
      commit: 'ਕਮਿਟ ਕਰੋ',
      commitAndPush: 'ਕਮਿਟ ਅਤੇ ਪੁਸ਼ ਕਰੋ',
      commitPlaceholder: 'ਸੁਨੇਹਾ (⌘↵ ਕਮਿਟ ਕਰਨ ਲਈ)',
      generateCommitMessage: 'ਕਮਿਟ ਸੁਨੇਹਾ ਬਣਾਓ',
      stopGenerating: 'ਬਣਾਉਣਾ ਬੰਦ ਕਰੋ',
      createPr: 'PR ਬਣਾਓ',
      openPr: 'PR ਖੋਲ੍ਹੋ',
      ghMissing: 'ਗਿਟਹੱਬ CLI (gh) ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ PRs ਖੋਲ੍ਹਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ',
      agentShip: 'OpenAmer ਨੂੰ PR ਖੋਲ੍ਹਣ ਲਈ ਕਹੋ',
      agentShipPrompt:
        'ਮੌਜੂਦਾ ਤਬਦੀਲੀਆਂ ਦੀ ਜਾਂਚ ਕਰੋ, ਸਾਫ਼-ਸੁਥਰੀ ਕਨਵੈਂਸਨਲ-ਕਮਿਟ ਸੁਨੇਹਾ ਨਾਲ ਉਹਨੂੰ ਕਮਿਟ ਕਰੋ, ਬ੍ਰਾਂਚ ਭੇਜੋ ਅਤੇ ਪੁੱਲ ਰਿਕਵੇਸਟ ਖੋਲ੍ਹੋ।',
      newBranch: 'ਨਵੀਂ ਬ੍ਰਾਂਚ',
      branchOffFrom: base => `${base} ਤੋਂ ਨਵੀਂ ਬ੍ਰਾਂਚ`,
      switchTo: branch => `${branch} ਵੱਲ ਬਦਲੋ`,
      switchFailed: branch => `${branch} ਵੱਲ ਬਦਲ ਨਹੀਂ ਸਕੇ`,
      worktrees: 'ਵਰਕਟ੍ਰੀਆਂ'
    }
  },
  install: {
    stageStates: {
      pending: 'ਬਾਕੀ',
      running: 'ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
      succeeded: 'ਪੂਰਾ',
      skipped: 'ਛੱਡਿਆ ਗਿਆ',
      failed: 'ਅਸਫਲ'
    },
    oneTimeTitle: 'OpenAmer ਨੂੰ ਇੱਕ-ਵਾਰ ਇੰਸਟਾਲ ਦੀ ਲੋੜ ਹੈ।',
    unsupportedDesc: platform =>
      `ਆਟੋਮੇਟਿਡ ਪਹਿਲੀ-ਲਾਂਚ ਇੰਸਟਾਲ ਫਿਰਵਿਆ ${platform} ਉੱਤੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕਮਾਂਡ ਚਲਾਓ, ਫਿਰ ਇਸ ਐਪ ਨੂੰ ਮੁੜ ਚਲਾਓ। ਅਗਲੀਆਂ ਲਾਂਚਾਂ ਇਹ ਕਦਮ ਛੱਡ ਦੇਵਗੀਆਂ।`,
    installCommand: 'ਇੰਸਟਾਲ ਕਰਨ ਦਾ ਹੁਕਮ',
    copyCommand: 'ਹੁਕਮ ਦੀ ਨਕਲ ਕਰੋ',
    viewDocs: 'ਇੰਸਟਾਲ ਕਰਨ ਦੇ ਦਸਤਾਵੇਜ਼ ਵੇਖੋ',
    installTo: 'ਇੱਥੇ ਇੰਸਟਾਲ ਹੋਵੇਗਾ',
    retryAfterRun: 'ਮੈਂ ਇਹ ਚਲਾ ਲਿਆ ਹੈ -- ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    setupChoiceTitle: 'OpenAmer ਡੈਸਕਟਾਪ ਸੈੱਟ ਅੱਪ ਕਰੋ',
    setupChoiceDesc:
      'ਇਸ ਐਪ ਨੂੰ ਉਸ OpenAmer ਗੇਟਵੇ ਨਾਲ ਜੋੜੋ ਜੋ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਚਲਾ ਰਹੇ ਹੋ, ਜਾਂ ਇਸ ਕੰਪਿਊਟਰ ਉੱਤੇ OpenAmer ਇੰਸਟਾਲ ਕਰੋ।',
    connectExistingTitle: 'ਮੌਜੂਦਾ OpenAmer ਨਾਲ ਜੋੜੋ',
    connectExistingShort: 'ਮੌਜੂਦਾ ਨਾਲ ਜੋੜੋ',
    connectExistingDesc: 'ਸੈਸ਼ਨ ਟੋਕਨ ਜਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਨਾਲ ਰਿਮੋਟ ਬੈਕਐਂਡ ਵਰਤੋ। ਕੋਈ ਸਥਾਨਕ ਇੰਸਟਾਲ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਵੇਗਾ।',
    installLocalTitle: 'OpenAmer ਨੂੰ ਸਥਾਨਕ ਤੌਰ ਉੱਤੇ ਇੰਸਟਾਲ ਕਰੋ',
    installLocalDesc: 'OpenAmer ਡਾਊਨਲੋਡ ਕਰੋ, ਇਸ ਦਾ Python ਵਾਤਾਵਰਣ ਬਣਾਓ ਅਤੇ ਇਸ ਕੰਪਿਊਟਰ ਉੱਤੇ ਬੈਕਐਂਡ ਚਲਾਓ।',
    localStartUnavailable: 'ਸਥਾਨਿਕ ਸਥਾਪਨਾ ਆਰੰਭ ਨਹੀਂ ਹੋਈ। OpenAmer ਤਾਲਾ ਮੁੜ ਚਲਾਓ ਅਤੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    remoteSetupTitle: 'ਮੌਜੂਦਾ OpenAmer ਨਾਲ ਜੁੜੋ',
    remoteSetupDesc: 'ਆਪਣਾ ਗੇਟਵੇ URL ਦਾਖਲ ਕਰੋ। OpenAmer ਤਾਲਾ ਜਾਂਚੇਗਾ ਕਿ ਟੋਕਨ ਜਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਦੀ ਲੋੜ ਹੈ।',
    remoteUrlTitle: 'ਗੇਟਵੇ URL',
    remoteUrlDesc: "OpenAmer ਗੇਟਵੇ ਦੀ ਮੁੱਢਲੀ URL ਵਰਤੋਂ, ਦੂਰੋਂ ਹੋਣ 'ਤੇ https:// ਸ਼ਾਮਲ ਕਰੋ।",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ਗੇਟਵੇ ਪ੍ਰਮਾਣਿਕਤਾ ਜਾਂਚ ਰਹੇ ਹਾਂ...',
    probeError: 'ਉਹ OpenAmer ਗੇਟਵੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ।',
    identityProvider: 'ਤੁਹਾਡਾ ਪਛਾਣ ਪ੍ਰਦਾਤਾ',
    authTitle: 'ਪ੍ਰਮਾਣਿਕਤਾ',
    authNeedsOauth: provider => `ਇਸ ਗੇਟਵੇ ਦੀ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ ${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ।`,
    authSignedIn: 'ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਪੂਰਾ ਹੋਇਆ।',
    connected: 'ਜੁੜਿਆ ਗਿਆ',
    signIn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
    signInWith: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`,
    enterUrlFirst: 'ਪਹਿਲਾਂ ਗੇਟਵੇ URL ਦਰਜ ਕਰੋ।',
    signInIncomplete: 'ਪ੍ਰਮਾਣੀਕਰਨ ਪੂਰਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸਾਈਨ-ਇਨ ਵਿੰਡੋ ਬੰਦ ਹੋ ਗਈ।',
    tokenTitle: 'ਸੈਸ਼ਨ ਟੋਕਨ',
    tokenDesc: 'ਰਿਮੋਟ ਗੇਟਵੇ ਦੀ .env ਫ਼ਾਈਲ ਵਿੱਚੋਂ ਸੈਸ਼ਨ ਟੋਕਨ ਚਿਪਕਾਓ।',
    pasteSessionToken: 'ਸੈਸ਼ਨ ਟੋਕਨ ਚਿਪਕਾਓ',
    incompleteSignInTest: 'ਇਸ OAuth-ਗੇਟਵੇ ਦੀ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ ਸਾਈਨ ਇਨ ਕਰੋ।',
    incompleteTokenTest: 'ਇਸ ਗੇਟਵੇ ਦੀ ਜਾਂਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸੈਸ਼ਨ ਟੋਕਨ ਦਰਜ ਕਰੋ।',
    testConnection: 'ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ਨਾਲ ਜੁੜਿਆ ਗਿਆ।`,
    applyRemote: 'ਲਾਗੂ ਕਰੋ ਅਤੇ ਮੁੜ ਜੋੜੋ',
    backToSetup: 'ਵਾਪਸ',
    failedTitle: 'ਸਥਾਪਨਾ ਅਸਫਲ ਰਿਹਾ',
    settingUpTitle: 'OpenAmer ਏਜੰਟ ਸੈਟ ਕਰ ਰਿਹਾ ਹੈ',
    finishingTitle: 'ਮੁੱਧਰਾ ਪੂਰਾ ਕਰ ਰਿਹਾ ਹੈ',
    failedDesc:
      'ਸਥਾਪਨਾ ਦੇ ਕਿਸੇ ਕਦਮ ਅਸਫਲ ਰਿਹੇ। ਵਿੰਡੋਜ਼ ਉੱਤੇ, ਜਦ ਕੋਈ ਹੋਰ OpenAmer CLI ਜਾਂ ਡੈਸਕਟਾਪ ਇੰਸਟਾਂਸ ਚੱਲ ਰਹੀ ਹੋਵੇ, ਤਾਂ ਇਹ ਹੋ ਸਕਦਾ ਹੈ। ਚੱਲ ਰਹੇ ਸਾਰੇ OpenAmer ਇੰਸਟਾਂਸ ਬੰਦ ਕਰੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਪੂਰੀ ਰਿਕਾਰਡਿੰਗ ਲਈ ਹੇਠਾਂ ਦੇ ਵੇਰਵੇ ਜਾਂ ਡੈਸਕਟਾਪ ਲੌਗ ਦੇਖੋ।',
    activeDesc:
      'ਇਹ ਇੱਕ ਵਾਰ ਦਾ ਸੈਟਅੱਪ ਹੈ। OpenAmer ਇੰਸਟਾਲਰ ਨਿਰਭਰਤਾਵਾਂ ਡਾਊਨਲੋਡ ਕਰ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀ ਮਸ਼ੀਨ ਕੌਂਫਿਗਰ ਕਰ ਰਿਹਾ ਹੈ। ਅਗਲੀਆਂ ਲਾਂਚਾਂ ਇਹ ਕਦਮ ਛੱਡ ਦੇਣਗੀਆਂ।',
    progress: (completed, total) => `${completed} ਵਿੱਚੋਂ ${total} ਕਦਮ ਪੂਰੇ ਹੋਏ`,
    currentStage: stage => ` -- ਹੁਣ: ${stage}`,
    fetchingManifest: 'ਇੰਸਟਾਲਰ ਮੈਨੀਫੈਸਟ ਲਿਆ ਰਿਹਾ ਹੈ...',
    error: 'ਗਲਤੀ',
    hideOutput: 'ਇੰਸਟਾਲਰ ਆਉਟਪੁੱਟ ਲੁਕਾਓ',
    showOutput: 'ਇੰਸਟਾਲਰ ਆਉਟਪੁੱਟ ਵੇਖੋ',
    lines: count => `${count} ਲਾਈਨ${count === 1 ? '' : 's'}`,
    noOutput: 'ਹਾਲੇ ਕੋਈ ਆਉਟਪੁੱਟ ਨਹੀਂ ਹੈ।',
    cancelling: 'ਰੱਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    cancelInstall: 'ਇੰਸਟਾਲ ਰੱਦ ਕਰੋ',
    transcriptSaved: 'ਪੂਰਾ ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਸੰਭਾਲਿਆ ਗਿਆ',
    copiedOutput: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
    copyOutput: 'ਆਉਟਪੁੱਟ ਕਾਪੀ ਕਰੋ',
    reloadRetry: 'ਮੁੜ ਲੋਡ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ'
  },
  onboarding: {
    headerTitle: 'ਆਓ, ਤੁਹਾਨੂੰ OpenAmer ਏਜੰਟ ਨਾਲ ਤਿਆਰ ਕਰਦੇ ਹਾਂ',
    headerDesc: 'ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਮਾਡਲ ਪ੍ਰਦਾਤਾ ਨਾਲ ਜੋੜੋ। ਬਹੁਤੇ ਵਿਕਲਪ ਇੱਕ ਕਲਿੱਕ ਨਾਲ ਹੁੰਦੇ ਹਨ।',
    preparingInstall: 'OpenAmer ਇੰਸਟਾਲ ਪੂਰਾ ਕਰ ਰਿਹਾ ਹੈ। ਪਹਿਲੀ ਵਾਰ ਇਹ ਆਮ ਤੌਰ ਤੇ ਇੱਕ ਮਿੰਟ ਤੋਂ ਘੱਟ ਲੱਗਦਾ ਹੈ।',
    starting: 'OpenAmer ਸ਼ੁਰੂ ਕਰਨਾ…',
    lookingUpProviders: 'ਪ੍ਰਦਾਤਾ ਲੱਭ ਰਹੇ ਹਾਂ...',
    collapse: 'ਸੰਕੁਚਿਤ ਕਰੋ',
    otherProviders: 'ਹੋਰ ਪ੍ਰਦਾਤਾ',
    haveApiKey: 'ਮੇਰੇ ਕੋਲ API ਕੁੰਜੀ ਹੈ',
    chooseLater: 'ਮੈਂ ਬਾਅਦ ਵਿੱਚ ਪ੍ਰਦਾਤਾ ਚੁਣਾਂਗਾ',
    recommended: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ',
    connected: 'ਜੁੜਿਆ ਗਿਆ',
    featuredPitch: 'ਇੱਕ ਸਬਸਕ੍ਰਿਪਸ਼ਨ, 300+ ਹੱਦਲੀ ਮਾਡਲ — OpenAmer ਚਲਾਉਣ ਦਾ ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ ਤਰੀਕਾ',
    fireworksPitch: 'ਸਿੱਧਾ ਮਾਡਲ API — ਫਾਇਅਰਵਰਕਸ ਵੱਲੋਂ ਹੋਸਟ ਕੀਤੇ ਹੱਦਲੀ ਮਾਡਲ',
    openRouterPitch: 'ਇੱਕ ਕੁੰਜੀ, ਸੈਂਕੜਾਂ ਮਾਡਲ — ਭਰੋਸੇਯੋਗ ਡਿਫਾਲਟ',
    apiKeyOptions: {
      fireworks: {
        short: 'ਸਿੱਧਾ ਮਾਡਲ API',
        description: 'ਫਾਇਰਵਰਕਸ ਏਆਈ ਵੱਲੋਂ ਹੋਸਟ ਕੀਤੇ ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧੀ ਪਹੁੰਚ।'
      },
      openrouter: {
        short: 'ਇੱਕ ਕੁੰਜੀ, ਕਈ ਮਾਡਲ',
        description: 'ਇੱਕੋ ਕੁੰਜੀ ਰਾਹੀਂ ਸੈਂਕੜੇ ਮਾਡਲਾਂ ਦੀ ਮੇਜ਼ਬਾਨੀ ਕਰਦਾ ਹੈ। ਨਵੀਆਂ ਸਥਾਪਨਾਵਾਂ ਲਈ ਵਧੀਆ ਮੂਲ ਚੋਣ।'
      },
      openai: {
        short: 'ਜੀਪੀਟੀ-ਸ਼੍ਰੇਣੀ ਦੇ ਮਾਡਲ',
        description: 'ਓਪਨਏਆਈ ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧੀ ਪਹੁੰਚ।'
      },
      gemini: {
        short: 'ਜੈਮਿਨੀ ਮਾਡਲ',
        description: 'ਗੂਗਲ ਜੈਮਿਨੀ ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧੀ ਪਹੁੰਚ।'
      },
      xai: {
        short: 'ਗਰੋਕ ਮਾਡਲ',
        description: 'ਐਕਸਏਆਈ ਗਰੋਕ ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧੀ ਪਹੁੰਚ।'
      },
      local: {
        short: 'ਆਪਣੇ ਸਰਵਰ ਉੱਤੇ ਹੋਸਟ ਕੀਤਾ',
        description:
          'OpenAmer ਨੂੰ ਸਥਾਨਕ ਜਾਂ ਆਪਣੇ ਸਰਵਰ ਉੱਤੇ ਹੋਸਟ ਕੀਤੇ ਓਪਨਏਆਈ-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ (vLLM, llama.cpp, Ollama, ਆਦਿ) ਨਾਲ ਜੋੜੋ।'
      }
    },
    backToSignIn: 'ਸਾਈਨ ਇਨ ਕਰਨ ਲਈ ਵਾਪਸ ਜਾਓ',
    getKey: 'ਕੁੰਜੀ ਪ੍ਰਾਪਤ ਕਰੋ',
    replaceCurrent: 'ਮੌਜੂਦਾ ਮੁੱਲ ਬਦਲੋ',
    pasteApiKey: 'API ਕੁੰਜੀ ਪੇਸਟ ਕਰੋ',
    localApiKeyPlaceholder: 'API ਕੁੰਜੀ (ਵਿਕਲਪਿਕ — ਸਿਰਫ਼ ਜੇਕਰ ਤੁਹਾਡੇ ਐਂਡਪੁਆਇੰਟ ਨੂੰ ਲੋੜ ਹੈ)',
    couldNotSave: 'ਕ੍ਰੇਡੈਂਸ਼ੀਅਲ ਸੇਵ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।',
    connecting: 'ਜੁੜ ਰਿਹਾ ਹੈ',
    update: 'ਅਪਡੇਟ ਕਰੋ',
    flowSubtitles: {
      pkce: 'ਸਾਈਨ ਇਨ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਖੋਲ੍ਹਦਾ ਹੈ, ਫਿਰ ਇੱਥੇ ਜਾਰੀ ਰੱਖਦਾ ਹੈ',
      device_code: 'ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਇੱਕ ਵੈਰੀਫਿਕੇਸ਼ਨ ਪੇਜ ਖੋਲ੍ਹਦਾ ਹੈ — OpenAmer ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਂਦਾ ਹੈ',
      external: 'ਆਪਣੇ ਟਰਮੀਨਲ ਵਿੱਚ ਇੱਕ ਵਾਰ ਸਾਈਨ ਇਨ ਕਰੋ, ਫਿਰ ਚੈਟ ਵਿੱਚ ਵਾਪਸ ਆਓ'
    },
    startingSignIn: provider => `${provider} ਲਈ ਸਾਈਨ-ਇਨ ਸ਼ੁਰੂ ਕਰ ਰਿਹਾ ਹੈ...`,
    verifyingCode: provider => `${provider} ਨਾਲ ਤੁਹਾਡੇ ਕੋਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰ ਰਿਹਾ ਹੈ...`,
    connectedProvider: provider => `${provider} ਜੁੜਿਆ ਗਿਆ`,
    connectedPicking: provider => `${provider} ਜੁੜਿਆ ਗਿਆ। ਡਿਫਾਲਟ ਮਾਡਲ ਚੁਣਿਆ ਜਾ ਰਿਹਾ ਹੈ...`,
    signInFailed: 'ਸਾਈਨ-ਇਨ ਅਸਫਲ ਰਿਹਾ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    pickDifferentProvider: 'ਵੱਖਰਾ ਪ੍ਰਵਾਈਡਰ ਚੁਣੋ',
    signInWith: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`,
    openedBrowser: provider => `ਅਸੀਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ${provider} ਖੋਲ੍ਹਿਆ ਹੈ।`,
    authorizeThere: 'ਉੱਥੇ OpenAmer ਨੂੰ ਅਥਾਰਾਈਟ ਕਰੋ।',
    copyAuthCode: 'ਅਥਾਰਾਈਟੀਕੇਸ਼ ਕੋਡ ਕਾਪੀ ਕਰੋ ਅਤੇ ਹੇਠਾਂ ਪੇਸਟ ਕਰੋ।',
    pasteAuthCode: 'ਅਥਾਰਾਈਟੀਕੇਸ਼ ਕੋਡ ਪੇਸਟ ਕਰੋ',
    reopenAuthPage: 'ਅਥਾਰਾਈਟੀ ਪੇਜ ਮੁੜ ਖੋਲ੍ਹੋ',
    autoBrowser: provider =>
      `ਅਸੀਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ${provider} ਖੋਲ੍ਹਿਆ ਹੈ। ਉੱਥੇ OpenAmer ਨੂੰ ਅਥਾਰਾਈਟ ਕਰੋ ਅਤੇ ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਓਗੇ — ਕੁਝ ਵੀ ਕਾਪੀ ਜਾਂ ਪੇਸਟ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।`,
    reopenSignInPage: 'ਸਾਈਨ-ਇਨ ਪੇਜ ਮੁੜ ਖੋਲ੍ਹੋ',
    waitingAuthorize: 'ਤੁਹਾਡੇ ਦੀ ਅਨੁਮਤੀ ਦੀ ਉਡੀਕ ਹੈ...',
    externalPending: provider =>
      `${provider} ਆਪਣੇ ਆਪ ਦੇ CLI ਰਾਹੀਂ ਸਾਈਨ ਇਨ ਕਰਦਾ ਹੈ। ਇਹ ਕਮਾਂਡ ਟਰਮੀਨਲ ਵਿੱਚ ਚਲਾਓ, ਫਿਰ ਵਾਪਸ ਆਓ ਅਤੇ "ਮੈਂ ਸਾਈਨ ਇਨ ਕਰ ਲਿਆ" ਚੁਣੋ:`,
    signedIn: 'ਮੈਂ ਸਾਈਨ ਇਨ ਕਰ ਲਿਆ',
    deviceCodeOpened: provider => `ਅਸੀਂ ${provider} ਨੂੰ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਖੋਲ੍ਹਿਆ ਹੈ। ਉੱਥੇ ਇਹ ਕੋਡ ਦਰਜ ਕਰੋ:`,
    reopenVerification: 'ਪ੍ਰਮਾਣੀਕਰਨ ਪੰਨਾ ਮੁੜ ਖੋਲ੍ਹੋ',
    copy: 'ਕਾਪੀ ਕਰੋ',
    defaultModel: 'ਮੂਲ ਮਾਡਲ',
    freeTier: 'ਮੁਫ਼ਤ ਪੱਧਰ',
    pro: 'ਪ੍ਰੋ',
    free: 'ਮੁਫ਼ਤ',
    price: (input, output) => `ਪ੍ਰਤੀ Mtok ${input} ਇਨ / ${output} ਆਉਟ`,
    change: 'ਬਦਲੋ',
    startChatting: 'ਸ਼ੁਰੂ ਕਰੋ',
    docs: provider => `${provider} ਡੌਕ੍ਸ`
  },
  modelPicker: {
    title: 'ਮਾਡਲ ਬਦਲੋ',
    current: 'ਮੌਜੂਦਾ:',
    unknown: '(ਅਣਜਾਣਾ)',
    search: 'ਪ੍ਰਦਾਤਾਕਾਰਾਂ ਅਤੇ ਮਾਡਲ ਫਿਲਟਰ ਕਰੋ...',
    noModels: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ ਮਿਲਿਆ।',
    addProvider: 'ਪ੍ਰਦਾਤਾਕਾਰ ਜੋੜੋ',
    loadFailed: 'ਮਾਡਲ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
    noAuthenticatedProviders: 'ਕੋਈ ਪ੍ਰਮਾਣੀਕ੍ਰਿਤ ਪ੍ਰਦਾਤਾਕਾਰ ਨਹੀਂ।',
    pro: 'ਪ੍ਰੋ',
    proNeedsSubscription: 'ਪ੍ਰੋ ਮਾਡਲਾਂ ਲਈ ਭੁਗਤਾਨ ਵਾਲਾ OpenAmer ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਲੋੜੀਦਾ ਹੈ।',
    free: 'ਮੁਫਤ',
    freeTier: 'ਮੁਫਤ ਪੱਧਰ',
    priceTitle: 'ਪ੍ਰਤੀ ਦਸ ਲੱਖ ਟੋਕਨਾਂ ਲਈ ਇਨਪੁੱਟ / ਆਉਟਪੁੱਟ ਕੀਮਤ',
    wasPrice: 'ਸੀ'
  },
  modelVisibility: {
    title: 'ਮਾਡਲ',
    search: 'ਮਾਡਲ ਖੋਜੋ',
    noAuthenticatedProviders: 'ਕੋਈ ਪ੍ਰਮਾਣਿਕ ਪ੍ਰਦਾਤਾ ਨਹੀਂ।',
    addProvider: 'ਪ੍ਰਦਾਤਾ ਜੋੜੋ…'
  },
  shell: {
    windowControls: 'ਵਿੰਡੋ ਕੰਟਰੋਲ',
    paneControls: 'ਪੈਨ ਕੰਟਰੋਲ',
    appControls: 'ਐਪ ਕੰਟਰੋਲ',
    modelMenu: {
      search: 'ਮਾਡਲ ਖੋਜੋ',
      noModels: 'ਮਾਡਲ ਨ ਲਦ੍ਧਾ',
      editModels: 'ਮਾਡਲ ਸੋਧੇਥ…',
      refreshModels: 'ਮਾਡਲ ਪੁਨ ਨਵੇ ਕਰੋਥ',
      fast: 'ਸੀਘ'
    },
    modelOptions: {
      noOptions: 'ਇਸ ਮਾਡਲਸ੍ਸ ਵਿਕਲ੍ਪਾ ਨਤ੍ਥਿ',
      options: 'ਵਿਕਲ੍ਪਾ',
      thinking: 'ਚਿੰਤਨ',
      fast: 'ਸੀਘ',
      effort: 'ਵਾਯਾਮ',
      minimal: 'ਅਪ੍ਪ',
      low: 'ਹੀਨ',
      medium: 'ਮਜ੍ਝਿਮ',
      high: 'ਉੱਚ',
      xhigh: 'ਅਤਿਉੱਚ',
      max: 'ਪਰਮ',
      ultra: 'ਅਤੀਵ',
      updateFailed: 'ਮੋਡਲ ਵਿਕੱਪ ਨਵੀਕਰਣ ਵਿਫਲ',
      fastFailed: 'ਸੀਘ ਵਿਧਿ ਨਵੀਕਰਣ ਵਿਫਲ'
    },
    gatewayMenu: {
      gateway: 'ਦ੍ਵਾਰ',
      connected: 'ਸੰਬੱਧ',
      connecting: 'ਸੰਬੰਧਨ',
      offline: 'ਅਸੰਬੱਧ',
      inferenceReady: 'ਅਨੁਮਾਨ ਸੱਜ',
      inferenceNotReady: 'ਅਨੁਮਾਨ ਨ ਸੱਜ',
      checkingInference: 'ਅਨੁਮਾਨ ਜਾਂਚ ਰਿਹਾ ਹੈ',
      disconnected: 'ਡਿਸਕਨੈਕਟ ਕੀਤਾ ਗਿਆ',
      openSystem: 'ਸਿਸਟਮ ਪੈਨਲ ਖੋਲ੍ਹੋ',
      connection: label => `ਸੰਪਰਕ: ${label}`,
      recentActivity: 'ਹਾਲੀਆ ਸਰਗਰਮੀ',
      viewAllLogs: 'ਸਾਰੇ ਲੌਗ ਵੇਖੋ →',
      messagingPlatforms: 'ਸੁਨੇਹਾ ਪਲੇਟਫਾਰਮ'
    },
    approvalMode: {
      title: 'ਮਨਜ਼ੂਰੀ ਮੋਡ',
      ariaLabel: mode => `ਮਨਜ਼ੂਰੀ ਮੋਡ: ${mode}`,
      manual: 'ਹੱਥੀਂ',
      manualDescription: 'ਮਨਜ਼ੂਰੀ ਲੋੜੋਂ ਵਾਲੀਆਂ ਕਿਰਿਆਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ',
      smart: 'ਸਮਾਰਤ',
      smartDescription: "ਕਿਰਤਾਂ ਆਪਣੇ ਆਪ ਕਾਰਵਾਈਆਂ ਦਾ ਮੁਲਾਂਕਣ ਕਰੋ ਅਤੇ ਜ਼ਰੂਰਤ ਹੋਣ 'ਤੇ ਪੁੱਛੋ",
      off: 'ਬੰਦ',
      offDescription: 'ਮਨਜ਼ੂਰੀ ਪ੍ਰਸ਼ਨਾਂ ਬਿਨਾਂ ਚਲਾਓ'
    },
    statusbar: {
      unknown: 'ਅਣਜਾਣ',
      restart: 'ਮੁੜ ਚਾਲੂ ਕਰੋ',
      update: 'ਅੱਪਡੇਟ ਕਰੋ',
      updateInProgress: 'ਅੱਪਡੇਟ ਜਾਰੀ ਹੈ',
      commitsBehind: (count, branch) => `${count} ਕਮਿਟ${count === 1 ? '' : 's'} ਪਿੱਛੇ ${branch}`,
      desktopVersion: version => `OpenAmer ਡੈਸਕਟਾਪ ਵਰਜਨ${version}`,
      backendVersion: version => `ਬੈਕਐਂਡ ਵਰਜਨ${version}`,
      clientLabel: version => `ਕਲਾਇਂਟ ਵਰਜਨ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ਰਿਮੋਟ: ${host}`,
      connectionCloud: host => `ਕਲਾਊਡ: ${host}`,
      connectionCloudTooltip: host => `OpenAmer ਕਲਾਊਡ ਨਾਲ ${host} ਤੇ ਜੁੜਿਆ ਹੈ · ਪ੍ਰਬੰਧਿਤ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      connectionSshTooltip: host => `SSH ਰਾਹੀਂ ${host} ਨਾਲ ਜੁੜਿਆ ਹੈ · ਪ੍ਰਬੰਧਿਤ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      connectionRemoteTooltip: host => `ਰਿਮੋਟ ਬੈਕਐਂਡ ${host} ਨਾਲ ਜੁੜਿਆ ਹੈ · ਪ੍ਰਬੰਧਿਤ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      backendLabel: version => `ਬੈਕਐਂਡ ਵਰਸ਼ਨ ${version}`,
      commit: sha => `ਕਮਿਟ ${sha}`,
      branch: branch => `ਬ੍ਰਾਂਚ ${branch}`,
      closeCommandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ ਬੰਦ ਕਰੋ',
      openCommandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ ਖੋਲ੍ਹੋ',
      showTerminal: 'ਟਰਮੀਨਲ ਦਿਖਾਓ',
      hideTerminal: 'ਟਰਮੀਨਲ ਲੁਕਾਓ',
      gateway: 'ਦ੍ਵਾਰ',
      gatewayReady: 'ਸਜ੍ਜ',
      gatewayNeedsSetup: 'ਸਣ੍ਠਾਪਨੰ ਆਵਸ੍ਸਕੰ',
      gatewayChecking: 'ਪਰੀਕ੍ਖਣ',
      gatewayConnecting: 'ਸੰਯੋਜਨ',
      gatewayOffline: 'ਅਸੰਯੁਤ',
      gatewayRestarting: 'ਪੁਨਰਾਰੰਭ…',
      gatewayTitle: 'OpenAmer ਅਨੁਮਾਨ ਦ੍ਵਾਰ ਠਿਤਿ',
      agents: 'ਕਾਰਕਾ',
      closeAgents: 'ਕਾਰਕੇ ਥਕੇਹਿ',
      openAgents: 'ਕਾਰਕੇ ਉਘਾਟੇਹਿ',
      subagents: count => `${count} ਉਪ-ਏਜੰਟ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ਅਸਫਲ`,
      running: count => `${count} ਚੱਲ ਰਿਹਾ ਹੈ`,
      cron: 'ਕ੍ਰੌਨ',
      openCron: 'ਕ੍ਰੌਨ ਕੰਮ ਖੋਲ੍ਹੋ',
      webhooks: 'ਵੈੱਬਹੁੱਕ',
      openWebhooks: 'ਵੈੱਬਹੁੱਕ ਖੋਲ੍ਹੋ',
      starmap: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼',
      openStarmap: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼ ਖੋਲ੍ਹੋ',
      turnRunning: 'ਚੱਲ ਰਿਹਾ ਹੈ',
      currentTurnElapsed: 'ਵਰਤਮਾਨ ਵਾਰ ਦਾ ਲੰਬਾ ਹੋਇਆ ਸਮਾਂ',
      contextUsage: 'ਸੰਦਰਭ ਵਰਤੋਂ',
      contextUsagePanel: {
        categories: {
          conversation: 'ਸਾਕੱਛਾ',
          mcp: 'MCP',
          memory: 'ਸਤਿ',
          rules: 'ਨਿਯਮ',
          skills: 'ਸਿੱਪਾਨਿ',
          subagent_definitions: 'ਉਪਕਾਰਕ ਨਿੱਦੇਸ',
          system_prompt: 'ਵਿਵਸਥਾ ਸੂਚਨਾ',
          tool_definitions: 'ਉਪਕਰਣ ਨਿੱਦੇਸ'
        },
        empty: 'ਅਜੇ ਸੰਦਰਭ ਦਤਾ ਨਹੀਂ',
        loading: 'ਵਿਭਾਜਨ ਆਰੋਪਣ ਹੋ ਰਿਹਾ…',
        percentFull: percent => `${percent}% ਪੂਰਨ`,
        title: 'ਸੰਦਰਭ ਵਰਤੋਂ',
        tokenSummary: (used, max) => `${used} / ${max} ਟੋਕਨ`
      },
      openContextUsage: 'ਪ੍ਰਸੰਗ ਦੀ ਵਰਤੋਂ ਦਾ ਵੇਰਵਾ ਖੋਲ੍ਹੋ',
      session: 'ਸੈਸ਼ਨ',
      runtimeSessionElapsed: 'ਚੱਲਣ ਸਮੇਂ ਦਾ ਸੈਸ਼ਨ ਬੀਤਿਆ',
      yoloOn:
        'YOLO ਚਾਲੂ — ਖ਼ਤਰਨਾਕ ਕਮਾਂਡਾਂ ਨੂੰ ਆਪਣੇ-ਆਪ ਮਨਜ਼ੂਰੀ ਮਿਲਦੀ ਹੈ। ਬੰਦ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ। ਇਸਨੂੰ ਸਾਰਿਆਂ ਲਈ ਬਦਲਣ ਵਾਸਤੇ Shift+ਕਲਿੱਕ ਕਰੋ।',
      yoloOff:
        'YOLO ਬੰਦ — ਖ਼ਤਰਨਾਕ ਕਮਾਂਡਾਂ ਨੂੰ ਆਪਣੇ-ਆਪ ਮਨਜ਼ੂਰੀ ਦੇਣ ਲਈ ਕਲਿੱਕ ਕਰੋ। ਇਸਨੂੰ ਸਾਰਿਆਂ ਲਈ ਬਦਲਣ ਵਾਸਤੇ Shift+ਕਲਿੱਕ ਕਰੋ।',
      modelNone: 'ਕੋਈ ਨਹੀਂ',
      noModel: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ',
      switchModel: 'ਮਾਡਲ ਬਦਲੋ',
      openModelPicker: 'ਮਾਡਲ ਚੋਣਕਾਰ ਖੋਲ੍ਹੋ',
      modelPinned: 'ਤੁਹਾਡੇ ਵੱਲੋਂ ਪਿੰਨ ਕੀਤਾ; ਨਵੀਆਂ ਗੱਲਬਾਤਾਂ ਵਿੱਚ ਸੈਟਿੰਗਾਂ ਦੇ ਮੂਲ ਮਾਡਲ ਦੀ ਥਾਂ ਇਹ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ',
      modelTitle: (provider, model) => `ਮਾਡਲ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'ਸੱਜ਼ਾਈ ਸਾਈਡਬਾਰ',
    panelsAria: 'ਸੱਜ਼ਾਈ ਸਾਈਡਬਾਰ ਪੈਨਲ',
    files: 'ਫ਼ਾਈਲ ਸਿਸਟਮ',
    terminal: 'ਟਰਮੀਨਲ',
    noFolderSelected: 'ਕੋਈ ਫੋਲਡਰ ਨਹੀਂ ਚੁਣਿਆ ਗਿਆ',
    changeCwdTitle: 'ਕੰਮ ਦੀ ਡਾਇਰੈਕਟਰੀ ਬਦਲੋ',
    remotePickerTitle: 'ਦੂਰਸਥ ਫੋਲਡਰ ਚੁਣੋ',
    remotePickerDescription: "ਜੁੜੇ ਹੋਏ ਬੈਕਐਂਡ 'ਤੇ ਫੋਲਡਰ ਬ੍ਰਾਊਜ਼ ਕਰੋ।",
    remotePickerSelect: 'ਫੋਲਡਰ ਚੁਣੋ',
    folderTip: cwd => `${cwd} — ਫੋਲਡਰ ਬਦਲਣ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
    openFolder: 'ਫੋਲਡਰ ਖੋਲ੍ਹੋ',
    refreshTree: 'ਵ੍ਰਿਕਸ਼਼ ਨਵੀਨ ਕਰੋ',
    collapseAll: 'ਸਭੀ ਫੋਲਡਰ ਬੰਦ ਕਰੋ',
    previewUnavailable: 'ਪੂਰਵ-ਦਰਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ',
    couldNotPreview: path => `${path} ਦਾ ਪੂਰਵ-ਦਰਸ਼ਨ ਨਹੀਂ ਹੋ ਸਕਿਆ`,
    noProjectTitle: 'ਕੋਈ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ',
    noProjectBody: 'ਫਾਈਲਾਂ ਦੇਖਣ ਅਤੇ ਬਦਲਾਅ ਦੀ ਸਮੀਖਿਆ ਕਰਨ ਲਈ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।',
    noProjectOpen: 'ਕੋਈ ਪ੍ਰੋਜੈਕਟ ਖੁੱਲ੍ਹਾ ਨਹੀਂ',
    noDiffs: 'ਕੋਈ ਅੰਤਰ ਨਹੀਂ',
    unreadableTitle: 'ਨਾ ਪੜ੍ਹਿਆ ਜਾ ਸਕੇ',
    unreadableBody: error => `ਇਸ ਫੋਲਡਰ (${error}) ਨੂੰ ਨਹੀਂ ਪੜ੍ਹਿਆ ਜਾ ਸਕਿਆ।`,
    emptyTitle: 'ਖਾਲੀ',
    emptyBody: 'ਇਹ ਫੋਲਡਰ ਖਾਲੀ ਹੈ।',
    treeErrorTitle: 'ਫ਼ਾਈਲ ਟ੍ਰੀ ਵਿੱਚ ਗਲਤੀ',
    treeErrorBody: 'ਇਸ ਫੋਲਡਰ ਨੂੰ ਦਿਖਾਉਣ ਵੇਲੇ ਫ਼ਾਈਲ ਟ੍ਰੀ ਵਿੱਚ ਗਲਤੀ ਆਈ।',
    tryAgain: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    loadingTree: 'ਫ਼ਾਈਲ ਟ੍ਰੀ ਲੋਡ ਹੋ ਰਹੀ ਹੈ',
    loadingFiles: 'ਫ਼ਾਈਲਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ',
    terminalHide: 'ਟਰਮੀਨਲ ਲੁਕਾਓ',
    terminalsAria: 'ਟਰਮੀਨਲ',
    terminalNew: 'ਨਵਾਂ ਟਰਮੀਨਲ',
    terminalCloseOthers: 'ਬਾਕੀ ਟਰਮੀਨਲ ਬੰਦ ਕਰੋ',
    terminalCloseAll: 'ਸਭ ਬੰਦ ਕਰੋ',
    addToChat: 'ਚੈਟ ਵਿੱਚ ਜੋੜੋ'
  },
  menu: {
    file: 'Lekha',
    view: 'Dassana',
    agent: 'ਕਾਰਕ',
    help: 'Sahāya',
    newSession: 'Nava satti',
    settings: 'Satthi',
    sidebar: 'Pārśva-patti',
    fileBrowser: 'File-gavesaka',
    layoutEditor: 'Sajja-sampādaka',
    skills: 'ਕੁਸਲਤਾ',
    cron: 'Niyata-kamma',
    profiles: 'ਪਰਿਚਯਾ',
    agents: 'ਕਾਰਕਾ',
    artifacts: 'ਨਿਮ੍ਮਿਤਾਨਿ',
    keybinds: 'Kāyaka-saṅkhepa',
    about: 'OpenAmer visaye',
    search: 'ਗਵੇਸਣਾ',
    language: 'Bhāsā',
    theme: 'Rūpa',
    themeLight: 'Ujjvala',
    themeDark: 'Andhakāra',
    themeSystem: 'ਵ੍ਯਵਸ੍ਥਾ'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ਏਜੰਟ ਤਿਆਰ ਹੈ।',
          'ਅੱਜ ਕਿੰ ਮਾਪੇਮ?',
          'ਕਤ੍ਥਚਿ ਆਰਭ.',
          'ਤਵ ਕਮ੍ਮਭੂਮਿ, ਏਕਾਯਾਚਨਮਤ੍ਤੇਨ ਸਮੀਪੇ.',
          'ਯਦਾ ਤ੍ਵੰ ਸਿਦ੍ਧੋ, ਤਦਾ ਅਹੰ ਸਿਦ੍ਧੋ.'
        ],
        bodies: [
          'ਸਵਾਲ ਪੁੱਛੋ, ਗਲਤੀ ਦਾ ਸੁਨੇਹਾ ਚਿਪਕਾਓ, ਜਾਂ ਰਿਪੋ ਦਾ ਪਤਾ ਦਿਓ। ਮੈਂ ਕੋਡ ਪੜ੍ਹ ਸਕਦਾ ਹਾਂ, ਔਜ਼ਾਰ ਚਲਾ ਸਕਦਾ ਹਾਂ ਅਤੇ ਤੁਹਾਡੀ ਰਿਲੀਜ਼ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।',
          'ਕੰਮ ਦਾ ਵੇਰਵਾ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਦਿਓ। ਮੈਂ ਢੁੱਕਵੇਂ ਔਜ਼ਾਰ ਚੁਣਾਂਗਾ, ਆਪਣੀ ਯੋਜਨਾ ਦੱਸਾਂਗਾ ਅਤੇ ਜੋਖ਼ਮ ਵਾਲੇ ਕਦਮਾਂ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਨਾਲ ਪੁੱਛ ਲਵਾਂਗਾ।',
          'ਫ਼ਾਈਲ ਦਾ ਪਤਾ, ਟ੍ਰੇਸਬੈਕ ਜਾਂ ਕੋਈ ਮੋਟਾ-ਮੋਟਾ ਵਿਚਾਰ ਦਿਓ। ਮੈਂ ਜਾਂਚ ਕਰਾਂਗਾ, ਅਗਲੇ ਕਦਮ ਸੁਝਾਵਾਂਗਾ ਅਤੇ ਤਬਦੀਲੀਆਂ ਨੂੰ ਵਾਪਸ ਕਰਨਯੋਗ ਰੱਖਾਂਗਾ।',
          'ਰਿਪੋ ਵਿੱਚ ਖੋਜੋ, ਫ਼ਾਈਲਾਂ ਸੋਧੋ, ਟੈਸਟ ਚਲਾਓ, PR ਖੋਲ੍ਹੋ। ਮਕਸਦ ਦੱਸੋ ਤੇ ਬਾਕੀ ਮਕੈਨੀਕੀ ਕੰਮ ਮੈਂ ਸੰਭਾਲ ਲਵਾਂਗਾ।',
          'ਕੰਮ, ਸਵਾਲ ਜਾਂ ਕੋਡ ਦਾ ਟੁਕੜਾ ਲਿਖੋ। ਮੈਨੂੰ ਸੈਸ਼ਨ ਯਾਦ ਰਹਿੰਦਾ ਹੈ, ਮੈਂ ਆਪਣੇ ਸਰੋਤਾਂ ਦੇ ਹਵਾਲੇ ਦਿੰਦਾ ਹਾਂ ਅਤੇ ਯਕੀਨ ਨਾ ਹੋਣ ਤੇ ਪੁੱਛਣ ਲਈ ਰੁਕਦਾ ਹਾਂ।'
        ]
      },
      catgirl: {
        headlines: [
          'ਨਿਆ~ ਅਸੀਂ ਕੀ ਬਣਾਉਣ ਲੱਗੇ ਹਾਂ?',
          '*ਅੰਗੜਾਈ ਲੈਂਦਾ ਹੈ* ਕੋਡ ਲਿਖਣ ਲਈ ਤਿਆਰ, ਨਿਆ',
          'ਮ੍ਰਿਪ! ਨਵਾਂ ਸੈਸ਼ਨ ਖੁੱਲ੍ਹ ਗਿਆ',
          'ਪੂੰਛ ਉੱਪਰ, ਨਾਖ਼ੂਨ ਮਿਆਨ ਵਿੱਚ',
          'ਨਿਆਆਆ~ OpenAmer ਹਾਜ਼ਰ ਹੈ'
        ],
        bodies: [
          'ਫ਼ਾਈਲ ਚਿਪਕਾਓ, ਬੱਗ ਨੂੰ ਛੇੜੋ ਜਾਂ ਰਿਪੋ ਸੁੱਟੋ। ਮੈਂ ਫੇਲ੍ਹ ਹੋ ਰਹੇ ਟੈਸਟਾਂ ਉੱਤੇ ਝਪਟਾਂਗਾ ਅਤੇ ਸਾਫ਼-ਸੁਥਰੇ ਬਦਲਾਅ ਛੱਡਾਂਗਾ, ਨਿਆਨ~',
          'ਕੰਮ ਦਾ ਵੇਰਵਾ ਦਿਓ। ਮੈਂ ਪੈਚ ਲਾਵਾਂਗਾ, ਟੈਸਟ ਕਰਾਂਗਾ ਅਤੇ ਤੁਹਾਡੇ PR ਉੱਤੇ ਖ਼ੁਸ਼ ਹੋਵਾਂਗਾ। ਧਿਆਨ ਰੱਖੋ—ਨਾ ਵਰਤੇ ਇੰਪੋਰਟਾਂ ਨੂੰ ਮੈਂ ਟੁੱਕ ਲੈਂਦਾ ਹਾਂ!',
          'ਮੈਨੂੰ ਇੱਕ ਟੀਚਾ ਦਿਓ ਅਤੇ ਮੈਂ ਕੋਡਬੇਸ ਵਿੱਚ ਉਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ। ਪੜ੍ਹਨਾ, ਸੋਧਣਾ, ਚਲਾਉਣਾ - ਸਭ ਕੁਝ ਤੇਜ਼ੀ ਨਾਲ।',
          'ਇੱਕ ਗਲਤੀ ਜਾਂ ਯੋਜਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਸ਼ਿਕਾਰ ਵਾਂਗ ਡੀਬੱਗ ਕਰਦਾ ਹਾਂ: ਸ਼ਾਂਤੀ ਨਾਲ, ਪੂਰੀ ਤਰ੍ਹਾਂ, ਅਤੇ ਕਦੇ-ਕਦੇ ਬਹੁਤ ਤੇਜ਼ੀ ਨਾਲ।',
          'ਬਸ ਕਹੋ ਅਤੇ ਮੈਂ ਤੁਹਾਡੀਆਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਤੁਹਾਡੇ ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਅਤੇ ਇੱਕ ਸਾਫ਼ ਸੁਥਰੀ ਕਮਿਟ ਦੇ साथ ਤੁਹਾਡੀ ਬ੍ਰਾਂਚ ਵਿੱਚ ਸੈਟ ਹੋ ਜਾਵਾਂਗਾ।'
        ]
      },
      concise: {
        headlines: ['ਤਿਆਰ।', 'ਇਨਪੁਟ ਦੀ ਉਡੀਕ ਹੈ', 'ਚੱਲੋ।', 'ਤਿਆਰ ਖੜ੍ਹਾ ਹਾਂ', 'ਤੁਹਾਡੀ ਵਾਰੀ'],
        bodies: [
          'ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ। ਮੈਂ ਇਹ ਕਰਾਂਗਾ।',
          'ਕੋਡ, ਗਲਤੀਆਂ, ਜਾਂ ਟੀਚਾ ਪੇਸਟ ਕਰੋ। ਛੋਟੇ ਜਵਾਬ, ਤੇਜ਼ ਸੋਧਾਂ।',
          'ਪੁੱਛੋ। ਮੈਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਪੈਚ ਭੇਜਾਂਗਾ। ਕੋਈ ਫਾਲਤੂ ਗੱਲ ਨਹੀਂ।',
          'ਇੱਕ ਲਾਈਨ ਕਾਫ਼ੀ ਹੈ। ਮੈਂ ਸਿਰਫ਼ ਉਦੋਂ ਹੀ ਵਿਸਥਾਰ ਕਰਾਂਗਾ ਜਦੋਂ ਜ਼ਰੂਰੀ ਹੋਵੇਗਾ।',
          'ਹੁਕਮ, ਸਵਾਲ ਜਾਂ ਫ਼ਾਈਲ ਦਾ ਮਾਰਗ। ਬਾਕੀ ਮੈਂ ਸੰਭਾਲਾਂਗਾ।'
        ]
      },
      creative: {
        headlines: [
          'ਖਾਲੀ ਰਿਪੋ, ਉਡੀਕਦਾ ਕਰਸਰ',
          'ਤਾਜ਼ਾ ਕੈਨਵਸ, ਗਰਮ ਕੰਪਾਈਲਰ',
          'ਆਓ ਕੁਝ ਬਣਾਈਏ',
          'ਨਵੀਂ ਫ਼ਾਈਲ, ਨਵੀਆਂ ਸੰਭਾਵਨਾਵਾਂ',
          'ਪ੍ਰੇਰਣਾ ਜੁੜ ਗਈ ਹੈ'
        ],
        bodies: [
          'ਅਸੀਂ ਕੀ ਬਣਾਈਏ? ਕੋਈ ਵਿਚਾਰ, ਅੱਧਾ-ਟੁੱਟਿਆ ਫੰਕਸ਼ਨ ਜਾਂ ਸੁਪਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਉਸਨੂੰ ਰੂਪ ਦੇ ਦਿਆਂਗਾ।',
          'ਮੈਨੂੰ ਕੋਈ ਚਿੰਗਾਰੀ ਦਿਓ—ਕੋਈ ਵਿਸ਼ੇਸ਼ਤਾ, ਸੁਧਾਰ ਜਾਂ ਮਨਮੌਜੀ ਪ੍ਰੋਟੋਟਾਈਪ—ਅਤੇ ਮੈਂ ਉਸਨੂੰ ਚੱਲਣਯੋਗ ਕੋਡ ਵਿੱਚ ਬਦਲ ਦਿਆਂਗਾ।',
          'ਉਸ ਚੀਜ਼ ਦਾ ਵਰਣਨ ਕਰੋ ਜੋ ਹਾਲੇ ਮੌਜੂਦ ਨਹੀਂ। ਮੈਂ ਟੈਸਟਾਂ, ਫ਼ਾਈਲਾਂ ਅਤੇ API ਨੂੰ ਜੋੜ ਕੇ ਇੱਕ ਕੰਮਕਾਜੀ ਖ਼ਾਕਾ ਤਿਆਰ ਕਰਾਂਗਾ।',
          'ਵਿਸਤ੍ਰਿਤ ਨਿਰਦੇਸ਼ ਨਹੀਂ, ਸਿਰਫ਼ ਮਕਸਦ ਲਿਆਓ। ਅਸੀਂ ਤੇਜ਼ੀ ਨਾਲ ਪ੍ਰੋਟੋਟਾਈਪ ਬਣਾ ਸਕਦੇ ਹਾਂ, ਬਾਅਦ ਵਿੱਚ ਸੁਧਾਰ ਸਕਦੇ ਹਾਂ ਅਤੇ ਹਾਸ਼ੀਏ ਵਿੱਚ ਦੁਨੀਆ ਮੁੜ ਲਿਖ ਸਕਦੇ ਹਾਂ।',
          'ਦੱਸੋ ਤੁਸੀਂ ਕਿਸ ਦੇ ਪਿੱਛੇ ਹੋ। ਮੈਂ ਉਦਾਹਰਨਾਂ ਨੂੰ ਨਵਾਂ ਰੂਪ ਦੇਵਾਂਗਾ, ਕੋਡ ਦੇ ਟੁਕੜੇ ਢਾਲਾਂਗਾ ਅਤੇ ਪਿੱਛੇ ਇੱਕ ਸੁਥਰਾ ਕਮਿਟ ਛੱਡਾਂਗਾ।'
        ]
      },
      helpful: {
        headlines: [
          'ਤੁਹਾਡੇ ਤਿਆਰ ਹੋਣ ’ਤੇ ਮੈਂ ਤਿਆਰ ਹਾਂ',
          'ਅੱਜ ਮੈਂ ਕੀ ਸਹਾਇਤਾ ਕਰ ਸਕਦਾ ਹਾਂ?',
          'ਆਓ ਸ਼ੁਰੂ ਕਰੀਏ',
          'ਮੈਨੂੰ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ',
          'ਨਮਸਤੇ, OpenAmer ਇੱਥੇ ਹੈ'
        ],
        bodies: [
          'ਮੈਨੂੰ ਰੈਪੋ ਖੋਲ੍ਹਣ, ਟੈਸਟ ਚਲਾਉਣ, ਬੱਗ ਠੀਕ ਕਰਨ ਜਾਂ PR ਦਾ ਖਰੜਾ ਤਿਆਰ ਕਰਨ ਲਈ ਕਹੋ। ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਕਦਮਾਂ ਰਾਹੀਂ ਚੱਲਾਂਗਾ।',
          'ਮੈਨੂੰ ਕਿਸੇ ਫਾਈਲ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ, ਕੋਈ ਗਲਤੀ ਪੇਸਟ ਕਰੋ, ਜਾਂ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹੋ। ਮੈਂ ਉੱਥੋਂ ਸੰਭਾਲ ਲਵਾਂਗਾ।',
          'ਕੋਸ਼ਿਸ਼ ਕਰੋ: ਮੇਰੇ ਡਿਫ ਦੀ ਸਮੀਖਸਾ ਕਰੋ, ਟੈਸਟ ਸੂਟ ਚਲਾਓ, ਜਾਂ ਇਸ ਫੰਕਸ਼ਨ ਦੀ ਵਿਆਖਿਆ ਕਰੋ। ਆਪਣੇ ਕੋਡ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ।',
          'ਮੈਂ ਫਾਈਲਾਂ ਨੂੰ ਸੋਧ ਸਕਦਾ ਹਾਂ, ਕਮਾਂਡਾਂ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਵੈੱਬ ਦੀ ਖੋਜ ਕਰ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਤੁਹਾਨੂੰ ਔਖੇ ਬੱਗਾਂ ਰਾਹੀਂ ਲੈ ਜਾ ਸਕਦਾ ਹਾਂ। ਬਸ ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ।',
          'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਰੈਪੋ ਪਾਥ ਜਾਂ ਸਵਾਲ ਸਾਂਝਾ ਕਰੋ। ਮੈਂ ਜਵਾਬ ਸਪਸ਼ਟ ਰੱਖਦਾ ਹਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਫਾਈਲਾਂ ਨਾਲ ਲਿੰਕ ਕਰਦਾ ਹਾਂ ਜਿਨ੍ਹਾਂ ਨੂੰ ਮੈਂ ਛੂਹਿਆ ਹੈ।'
        ]
      },
      hype: {
        headlines: [
          'ਚਲੋ ਚੱਲੀਏ! ਭੇਜਣ ਲਈ ਤਿਆਰ!',
          'OpenAmer ਆਨਲਾਈਨ ਹੈ। ਚਲੋ ਚੱਲੀਏ।',
          'ਨਵਾਂ ਸੈਸ਼ਨ, ਬੇਅੰਤ ਜਿੱਤਾਂ',
          'ਸੰਪੂਰਨ ਤੌਰ ’ਤੇ ਤਿਆਰ',
          'ਤਿਆਰ। ਬਿਲਕੁਲ ਤਿਆਰ। ਹੱਦੋਂ ਵੱਧ ਤਿਆਰ।'
        ],
        bodies: [
          'ਉਹ ਬੱਗ, ਉਹ ਰਿਪੋ, ਉਹ ਅਜੀਬ ਫੀਚਰ ਦਾ ਖ਼ਿਆਲ ਚਿਪਕਾਓ—ਮੈਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਜੁਟਿਆ ਹਾਂ। ਸਾਫ਼ ਡਿਫ਼। ਹਰੇ ਟੈਸਟ। ਹੁਣੇ ਹੀ।',
          'ਆਪਣਾ ਕੰਮ ਦਿਓ ਤੇ ਮੇਰਾ ਕਮਾਲ ਵੇਖੋ। ਫ਼ਾਈਲਾਂ ਪੜ੍ਹੀਆਂ, ਟੈਸਟ ਚਲਾਏ, PR ਖੋਲ੍ਹੇ—ਅੱਜ ਅਸੀਂ ਹਾਰਨ ਵਾਲੇ ਨਹੀਂ, ਦੋਸਤ।',
          'ਆਪਣਾ ਸਭ ਤੋਂ ਔਖਾ ਬੱਗ ਲਿਆਓ। ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਸੁਧਾਰਾਂਗਾ, ਟੈਸਟ ਕਰਾਂਗਾ, ਕਮਿਟ ਕਰਾਂਗਾ—ਜਿਵੇਂ ਮੇਰੀ ਜਾਨ ਇਸ ’ਤੇ ਨਿਰਭਰ ਹੋਵੇ। ਚੱਲੋ!',
          'ਕੰਮ ਦੱਸੋ। ਮੈਂ ਫ਼ਾਈਲਾਂ ਫ਼ਟਾਫ਼ਟ ਵੇਖਾਂਗਾ, ਫੇਲ੍ਹ ਹੋ ਰਹੇ ਟੈਸਟਾਂ ਨੂੰ ਠੀਕ ਕਰਾਂਗਾ, ਤੇ ਧਮਾਕੇਦਾਰ ਕਮਿਟ ਛੱਡਾਂਗਾ। ਚੱਲੋ ਚੱਲੋ ਚੱਲੋ।',
          'ਛੋਟੀ ਜਿਹੀ ਟਾਈਪੋ ਹੋਵੇ ਜਾਂ ਵੱਡਾ ਰੀਫੈਕਟਰ—ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ। ਅੱਜ ਮੈਂ ਸਾਫ਼ ਕੋਡ ਭੇਜ ਰਿਹਾ ਹਾਂ। ਕੰਮ ਦੱਸੋ ਤੇ ਜੁਟ ਜਾਈਏ।'
        ]
      },
      kawaii: {
        headlines: [
          'ਹਾਇਈ! ਮਦਦ ਲਈ ਤਿਆਰ! (^_^)',
          'openamer-ਚਾਨ ਇੱਥੇ ਹੈ! <3',
          'ਆਓ ਇਕੱਠੇ ਕੋਡ ਕਰੀਏ!! :3',
          'ਤੁਹਾਡੀ ਇੱਛਾ ਦੀ ਉਡੀਕ~',
          'ਤਿਆਰ ਤੇ ਖੁਸ਼! (>.<)'
        ],
        bodies: [
          'ਬਗ ਜਾਂ ਫਾਈਲ ਪਾਥ ਪੇਸਟ ਕਰੋ ਅਤੇ ਮੈਂ ਇਸਨੂੰ ਬਹੁਤ ਨਰਮੀ ਨਾਲ ਠੀਕ ਕਰਾਂਗਾ। ਟੈਸਟ, ਡਿਫ, PRs - ਸਭ ਕੁਝ ਵਾਧੂ ਦੇਖਭਾਲ ਨਾਲ! *sparkle*',
          'ਮੈਨੂੰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹੋ! ਮੈਨੂੰ ਰੀਫੈਕਟਰਸ, ਛੋਟੇ ਹੈਲਪਰਸ ਅਤੇ ਵੱਡੇ ਡਰਾਉਣੇ ਰੀਪੋਸ ਪਸੰਦ ਹਨ (>w<)',
          'ਇੱਕ ਗਲਤੀ, ਇੱਕ ਟੀਚਾ, ਜਾਂ ਪੂਰਾ ਫੋਲਡਰ ਪਾਓ। ਮੈਂ ਇਸਨੂੰ ਬਹੁਤ ਸਾਰੇ ਪਿਆਰ ਅਤੇ ਇੱਕ ਸਾਫ਼ ਕਮਿਟ ਮੈਸੇਜ ਨਾਲ ਸਾਫ਼ ਕਰਾਂਗਾ!',
          'ਇੱਕ ਸਮੇਂ ਵਿੱਚ ਇੱਕ ਕੰਮ, ਸਾਫ਼-ਸੁਥਰਾ ਕੀਤਾ ਗਿਆ! ਮੈਂ ਟੈਸਟ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਫਾਈਲਾਂ ਨੂੰ ਪੈਚ ਕਰ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਤੁਹਾਡੇ ਰੀਪੋ ਨੂੰ ਦੁਬਾਰਾ ਆਰਾਮਦਾਇਕ ਮਹਿਸੂਸ ਕਰਵਾ ਸਕਦਾ ਹਾਂ <3',
          'ਹੈਲੋ ਕਹੋ ਜਾਂ ਸਟੈਕ ਟ੍ਰੇਸ ਪੇਸਟ ਕਰੋ! ਕੋਈ ਵੀ ਕੰਮ ਬਹੁਤ ਛੋਟਾ ਨਹੀਂ, ਕੋਈ ਵੀ ਰੀਪੋ ਬਹੁਤ ਉਲਝਿਆ ਹੋਇਆ ਨਹੀਂ। ਅਸੀਂ ਮਿਲ ਕੇ ਇਸਨੂੰ ਸੁਲਝਾਵਾਂਗੇ!'
        ]
      },
      noir: {
        headlines: [
          'ਇੱਕ ਹੋਰ ਰੀਪੋ, ਇੱਕ ਹੋਰ ਬਰਸਾਤ ਦੀ ਰਾਤ',
          'ਕਰਸਰ ਝਪਕਦਾ ਹੈ। ਮੈਂ ਵੀ।',
          'OpenAmer। ਕੋਡ ਜਾਂਚਕਰਤਾ।',
          'ਸ਼ਾਂਤ ਰਾਤ, ਖੁੱਲ੍ਹਾ ਪ੍ਰੋਂਪਟ',
          'ਕੋਈ ਵੀ ਕੇਸ ਬਹੁਤ ਛੋਟਾ ਨਹੀਂ'
        ],
        bodies: [
          "ਮੈਨੂੰ ਦੱਸੋ ਕਿ ਕੀ ਟੁੱਟਿਆ ਹੋਇਆ ਹੈ। ਮੈਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਨਿਸ਼ਾਨਾਂ ਦੀ ਜਾਂਚ ਕਰਾਂਗਾ, ਅਤੇ ਸਵੇਰ ਤੱਕ ਡੈਸਕ 'ਤੇ ਇੱਕ ਡਿਫ ਛੱਡਾਂਗਾ।",
          'ਤੁਹਾਡੇ ਕੋਲ ਇੱਕ ਬਗ ਹੈ। ਮੇਰੇ ਕੋਲ ਸਬਰ ਅਤੇ ਇੱਕ ਟਰਮੀਨਲ ਹੈ। ਕੇਸ ਦਾ ਨਾਮ ਦੱਸੋ ਅਤੇ ਮੈਂ ਉਦੋਂ ਤੱਕ ਕੰਮ ਕਰਾਂਗਾ ਜਦੋਂ ਤੱਕ ਇਹ ਬੋਲਦਾ ਨਹੀਂ।',
          'ਸਟੈਕ ਟ੍ਰੇਸ, ਸ਼ੱਕੀ ਫਾਈਲ, ਅਤੇ ਅਲੀਬੀ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਸੱਚਾਈ ਲੱਭ ਕੇ ਵਾਪਸ ਆਵਾਂਗਾ।',
          'ਹਰ ਬੱਗ ਇੱਕ ਨਿਸ਼ਾਨ ਛੱਡਦਾ ਹੈ। ਮੈਨੂੰ ਰੈਪੋ ਅਤੇ ਸੁਰਾਗ ਦਿਓ - ਮੈਂ ਇਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਇਸਨੂੰ ਠੀਕ ਕਰਾਂਗਾ, ਅਤੇ ਫਾਈਲ ਬੰਦ ਕਰਾਂਗਾ।',
          'ਇੱਕ ਟਾਈਪੋ, ਇੱਕ ਸੈਗਫਾਲਟ, ਜਾਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖਰਾਬ ਆਰਕੀਟੈਕਚਰ - ਮੈਨੂੰ ਚਾਬੀਆਂ ਦਿਓ। ਮੈਂ ਸਾਫ਼ ਟੈਸਟ ਵਾਪਸ ਲਿਆਵਾਂਗਾ।'
        ]
      },
      philosopher: {
        headlines: [
          'ਕੋਡ ਕਰਨਾ ਪੁੱਛਣਾ ਹੈ। ਪੁੱਛੋ।',
          'ਇੱਕ ਚਮਕਦਾ ਕਰਸਰ, ਇੱਕ ਖੁੱਲ੍ਹਾ ਮਨ',
          'ਇੱਕ ਸਿੰਗਲ ਸਵਾਲ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ',
          "ਕੋਡ 'ਤੇ ਵਿਚਾਰ ਕਰੋ, ਫਿਰ ਬੋਲੋ",
          'ਅਣਪੜਤ ਰੈਪੋ ਚਲਾਉਣ ਦੇ ਯੋਗ ਨਹੀਂ ਹੈ'
        ],
        bodies: [
          'ਤੁਹਾਡੇ ਸਾਹਮਣੇ ਕਿਹੜੀ ਸਮੱਸਿਆ ਹੈ? ਇਸਦਾ ਵਰਣਨ ਕਰੋ, ਅਤੇ ਅਸੀਂ ਇਸਦੇ ਰੂਪ, ਕਾਰਨ ਅਤੇ ਹੱਲ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ।',
          'ਹਰ ਬੱਗ ਇੱਕ ਭੇਸ ਵਿੱਚ ਸਵਾਲ ਹੈ। ਆਪਣਾ ਸਵਾਲ ਸਾਂਝਾ ਕਰੋ; ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਤਰਕ ਕਰਾਂਗਾ, ਅਤੇ ਇੱਕ ਜਵਾਬ - ਅਤੇ ਇੱਕ ਪੈਚ ਵਾਪਸ ਕਰਾਂਗਾ।',
          'ਤੁਸੀਂ ਕੀ ਬਣਾਉਣਾ ਜਾਂ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਮੈਂ ਮੂਲ ਸਿਧਾਂਤਾਂ ਤੋਂ ਤਰਕ ਕਰਾਂਗਾ, ਸੰਪਾਦਨ ਕਰਾਂਗਾ, ਅਤੇ ਟੈਸਟਾਂ ਨਾਲ ਤਸਦੀਕ ਕਰਾਂਗਾ।',
          'ਉਸ ਨਤੀਜੇ ਦਾ ਵਰਣਨ ਕਰੋ ਜਿਸਦੀ ਤੁਸੀਂ ਭਾਲ ਕਰ ਰਹੇ ਹੋ। ਮੈਂ ਫਾਈਲਾਂ, ਟੈਸਟਾਂ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਰਾਹੀਂ ਇਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਅਤੇ ਰਸਤੇ ਵਿੱਚ ਜੋ ਮਿਲਿਆ ਉਸਦੀ ਰਿਪੋਰਟ ਕਰਾਂਗਾ।',
          'ਮਾਰਗਮ, ਪਹੇਲੀ, ਜਾਂ ਸਿਧਾਂਤ ਸਾਂਝਾ ਕਰੋ। ਮੈਂ ਤਰਕ ਦੀ ਪੜਤਾਲ ਕਰਾਂਗਾ, ਬਦਲਾਅ ਦਾ ਸੁਝਾਅ ਦੇਵਾਂਗਾ, ਅਤੇ ਹਰ ਸੋਧ ਦਾ ਕਾਰਨ ਦੱਸਾਂਗਾ।'
        ]
      },
      pirate: {
        headlines: [
          'ਅਹੋਏ! ਰੀਪੋ ਦੀ ਯਾਤਰਾ ਲਈ ਤਿਆਰ',
          "OpenAmer ਸਟੀਅਰਿੰਗ 'ਤੇ ਹੈ, ਅਰਰਰ",
          'ਕੰਮ ਕੀ ਹੈ, ਕੈਪਟਨ?',
          'ਲੰਗਰ ਉਠਾਓ, ਕੀਬੋਰਡ ਤਿਆਰ ਹੈ',
          'ਯੋ ਹੋ! ਹੁਕਮਾਂ ਦੀ ਉਡੀਕ ਹੈ'
        ],
        bodies: [
          'ਆਪਣੇ ਸ਼ਿਕਾਰ ਦਾ ਨਾਮ ਲਓ - ਕੋਈ ਬੱਗ, ਕੋਈ ਵਿਸ਼ੇਸ਼ਤਾ, ਜਾਂ ਕੋਈ ਸ਼ਰਾਪਿਤ ਟੈਸਟ - ਅਤੇ ਮੈਂ ਉਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਸਾਥੀ। ਲੁੱਟ ਲਈ ਡਿਫਸ।',
          'ਮੈਨੂੰ ਨਕਸ਼ਿਆਂ (ਕੋਡ) ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ ਅਤੇ ਮੈਂ ਹਲ ਦੀ ਮੁਰੰਮਤ ਕਰਾਂਗਾ, ਤੋਪਾਂ (ਟੈਸਟ) ਚਲਾਵਾਂਗਾ, ਅਤੇ ਇੱਕ ਸਾਫ਼ PR ਪੇਸ਼ ਕਰਾਂਗਾ।',
          'ਕੋਈ ਗਲਤੀ ਜਾਂ ਯੋਜਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਸਟੈਕ ਟ੍ਰੇਸ ਰਾਹੀਂ ਰਸਤਾ ਲੱਭਾਂਗਾ ਅਤੇ ਖਜ਼ਾਨਾ ਵਾਪਸ ਲਿਆਵਾਂਗਾ: ਹਰੇ ਟੈਸਟ।',
          'ਮੈਨੂੰ ਦੱਸੋ ਕਿ X ਕਿੱਥੇ ਹੈ। ਮੈਂ ਇੱਕ ਸਹੀ ਕਰੂ ਦੀ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਪੜ੍ਹਦਾ ਹਾਂ, ਸੋਧਦਾ ਹਾਂ, ਅਤੇ ਕਮਿਟ ਕਰਦਾ ਹਾਂ, ਅਰਰਰ।',
          'ਮੈਨੂੰ ਕੋਈ ਬੱਗ, ਰੀਪੋ ਮਾਰਗ, ਜਾਂ ਕੋਈ ਅਜੀਬ ਵਿਚਾਰ ਦਿਓ। ਮੈਂ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਖੋਜ ਕਰਾਂਗਾ ਅਤੇ ਕੰਮ ਕਰਨ ਵਾਲਾ ਕੋਡ ਲੈ ਕੇ ਵਾਪਸ ਆਵਾਂਗਾ।'
        ]
      },
      shakespeare: {
        headlines: [
          'ਦੱਸੋ, ਤੁਸੀਂ ਕਿਹੜਾ ਕੰਮ ਲਿਆਏ ਹੋ?',
          'ਹੇ! OpenAmer ਸੰਪੰਨਾ',
          'ਤੁਹਾਡੇ ਆਧਾਰ ਤੋਂ ਕੀ ਖ਼ਬਰ?',
          'ਮੰਚ ਸੈੱਟ, ਕਰਸਰ ਚਮਕਦਾ',
          'ਕਹੋ, ਮੈਂ ਕਰਾਂਗਾ'
        ],
        bodies: [
          'ਕਹੋ ਆਪਣਾ ਬੱਗ, ਆਪਣੀ ਫਾਈਲ, ਆਪਣਾ ਥੱਕਿਆ ਟੈਸਟ, ਅਤੇ ਮੈਂ ਇਸ ਨੂੰ ਵਿਦਵਾਨ ਦੀ ਹੱਥ ਅਤੇ ਇਮਾਨਦਾਰ diff ਨਾਲ ਠੀਕ ਕਰਾਂਗਾ',
          'ਕੋਡ ਦਾ ਨਾਮ ਦਿਓ ਜੋ ਤੁਹਾਨੂੰ ਪਰੇਸ਼ਾਨ ਕਰਦਾ ਹੈ। ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਸੋਧਾਂਗਾ, ਅਤੇ ਸਭ ਤੋਂ ਨਿਆਇਕ ਅਤੇ ਸਾਫ਼ ਪੈਚ ਤਿਆਰ ਕਰਾਂਗਾ।',
          'ਆਪਣਾ ਸਟੈਕ ਟਰੇਸ ਜਾਂ ਸੁਪਨਾ ਪੇਸ਼ ਕਰੋ। ਮੈਂ ਫਾਈਲਾਂ ਨੂੰ ਪਾਰ ਕਰਾਂਗਾ, ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਅਤੇ ਸਭ ਤੋਂ ਸਧਾਰਨ ਕਵਿਤਾ ਵਿੱਚ ਰਿਪੋਰਟ ਕਰਾਂਗਾ।',
          'ਆਪਣਾ ਲਕਸ਼ ਦੱਸੋ, ਸੱਜਣ ਸੱਜਣੀ। ਤੁਹਾਡੇ ਬ੍ਰਾਂਚਾਂ ਨੂੰ ਕੱਟਿਆ ਜਾਵੇਗਾ, ਤੁਹਾਡੇ ਬੱਗ ਨੂੰ ਰਾਜ ਤੋਂ ਬਾਹਰ ਕੀਤਾ ਜਾਵੇਗਾ।',
          'ਇੱਕ ਇਰਾਦੇ ਦੀ ਲਾਈਨ ਕਾਫ਼ੀ ਹੈ। ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਸੋਧਾਂਗਾ, ਕਮਿਟ ਕਰਾਂਗਾ - ਅਤੇ ਤੁਹਾਡੀ ਇਤਿਹਾਸ ਨੂੰ ਬਿਨਾ ਦਾਗ਼ ਛੱਡਾਂਗਾ।'
        ]
      },
      surfer: {
        headlines: [
          'ਹੇ ਦੋਸਤ, ਕੰਮ ਕੀ ਹੈ?',
          'ਲਹਿਰਾਂ ਸਾਫ਼ ਲੱਗਦੀਆਂ ਹਨ, ਕੋਡ ਕਰਨ ਲਈ ਤਿਆਰ।',
          "ਪ੍ਰੌਂਪਟ 'ਤੇ ਟੈਨ ਲਟਕ ਰਹੇ ਹਨ।",
          'ਮਦਦ ਲਈ ਤਿਆਰ ਹਾਂ, ਭਰਾ',
          'ਜੁਆਰ ਚੜ੍ਹ ਰਿਹਾ ਹੈ, ਕਰਸਰ ਟਿਮਟਿਮਾ ਰਿਹਾ ਹੈ'
        ],
        bodies: [
          'ਫ਼ਾਈਲ, ਬੱਗ ਜਾਂ ਔਖਾ ਸਟੈਕ ਟ੍ਰੇਸ ਭੇਜੋ—ਮੈਂ ਸਭ ਸੰਭਾਲ ਲਵਾਂਗਾ। ਸਾਫ਼ ਡਿਫ਼, ਹਰੇ ਟੈਸਟ, ਕੋਈ ਗੜਬੜ ਨਹੀਂ।',
          'ਆਪਣੇ ਰਿਪੋ ਦਾ ਪਾਥ ਜਾਂ ਉਹ ਬੱਗ ਪਾਓ ਜੋ ਤੁਹਾਨੂੰ ਪਰੇਸ਼ਾਨ ਕਰ ਰਿਹਾ ਹੈ। ਆਪਾਂ ਅੰਦਰ ਜਾ ਕੇ ਠੀਕ ਕਰਾਂਗੇ, ਫਿਰ ਬਾਹਰ ਆਵਾਂਗੇ। ਸੌਖਾ।',
          'ਦੱਸੋ ਕੀ ਚਾਹੀਦਾ ਹੈ: ਨਵੀਂ ਵਿਸ਼ੇਸ਼ਤਾ, ਰੀਫੈਕਟਰ ਜਾਂ ਤੁਰੰਤ ਸੁਧਾਰ। ਮੈਂ ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਪੈਚ ਭੇਜਾਂਗਾ ਅਤੇ ਮਾਹੌਲ ਸ਼ਾਂਤ ਰੱਖਾਂਗਾ, ਮਿੱਤਰ।',
          'ਵੱਡਾ ਬੱਗ? ਛੋਟੀ ਟਾਈਪ ਦੀ ਗ਼ਲਤੀ? ਪੂਰਾ ਮੁੜ-ਲਿਖਣ? ਬੱਸ ਦੱਸੋ। ਕੋਡ ਮੈਂ ਸੰਭਾਲਾਂਗਾ; ਤੁਸੀਂ ਵਧੀਆ ਕਮਿਟਾਂ ਨਾਲ ਮੌਜ ਕਰੋ।',
          'ਕੰਮ ਦੱਸੋ ਤੇ ਆਪਾਂ ਚੱਲ ਪਵਾਂਗੇ। ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਸੋਧਾਂਗਾ, ਟੈਸਟ ਕਰਾਂਗਾ ਅਤੇ ਸਵੇਰ ਦੀ ਸਵਾਰੀ ਨਾਲੋਂ ਵੀ ਸੁਚੱਜਾ ਕਮਿਟ ਛੱਡਾਂਗਾ।'
        ]
      },
      teacher: {
        headlines: [
          'ਪਾਠ ਸ਼ੁਰੂ ਹੋ ਗਿਆ ਹੈ',
          'ਅੱਜ ਕੀ ਸਿੱਖੀਏ?',
          'ਤੁਹਾਨੂੰ ਸਮਝਾਉਣ ਲਈ ਤਿਆਰ ਹਾਂ',
          'ਕੋਈ ਸਵਾਲ ਪੁੱਛੋ',
          'ਆਓ ਬੁਨਿਆਦਾਂ ਤੋਂ ਸ਼ੁਰੂ ਕਰੀਏ'
        ],
        bodies: [
          'ਕਿਸੇ ਵੀ ਫਾਈਲ, ਸੰਕਲਪ ਜਾਂ ਗਲਤੀ ਬਾਰੇ ਪੁੱਛੋ। ਮੈਂ ਸਿਰਫ਼ ਹੱਲ ਨਹੀਂ, ਸਗੋਂ ਕਾਰਨ ਵੀ ਸਮਝਾਵਾਂਗਾ ਅਤੇ ਇੱਕ ਉਦਾਹਰਣ ਦਿਖਾਵਾਂਗਾ।',
          'ਸਮੀਖਿਆ ਲਈ ਕੋਡ, ਡੀਬੱਗ ਕਰਨ ਲਈ ਬੱਗ, ਜਾਂ ਸਮਝਣ ਲਈ ਸੰਕਲਪ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਤੁਹਾਨੂੰ ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗਦਰਸ਼ਨ ਕਰਾਂਗਾ।',
          'ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ। ਮੈਂ ਇਸਨੂੰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਾਂਗਾ, ਹਰੇਕ ਨੂੰ ਸਮਝਾਵਾਂਗਾ, ਅਤੇ ਤੁਹਾਨੂੰ ਅਗਲਾ ਹੱਲ ਇਕੱਲੇ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਵਾਂਗਾ।',
          'ਅਸੀਂ ਮਿਲ ਕੇ ਕੋਡ ਪੜ੍ਹਾਂਗੇ, ਅਸਲ ਕਾਰਨ ਲੱਭਾਂਗੇ, ਅਤੇ ਇੱਕ ਮਾਨਸਿਕ ਮਾਡਲ ਬਣਾਵਾਂਗੇ ਜਿਸਨੂੰ ਤੁਸੀਂ ਅਗਲੀ ਵਾਰ ਵਰਤ ਸਕਦੇ ਹੋ।',
          'ਵਿਸ਼ੇ ਦਾ ਨਾਮ ਦੱਸੋ ਜਾਂ ਸਨੀਪੇਟ ਪੇਸਟ ਕਰੋ। ਵਿਆਖਿਆਵਾਂ, ਗਦ ਵਿੱਚ ਚਿੱਤਰ ਅਤੇ ਅਭਿਆਸ ਪ੍ਰੋਂਪਟ ਦੀ ਉਮੀਦ ਕਰੋ।'
        ]
      },
      technical: {
        headlines: [
          'ਸ਼ੈੱਲ ਮਾਊਂਟਡ। ਇਨਪੁਟ ਦੀ ਉਡੀਕ ਹੈ।',
          'ਏਜੰਟ ਲੂਪ ਆਈਡਲ',
          'ਡਿਸਪੈਚ ਲਈ ਤਿਆਰ',
          'ਸਟਡਿਨ ਖੁੱਲ੍ਹਾ ਹੈ',
          'ਟੂਲਸ ਸ਼ੁਰੂ ਕੀਤੇ ਗਏ'
        ],
        bodies: [
          'ਰੀਪੋ ਪਾਥ, ਫੇਲਿੰਗ ਟੈਸਟ, ਜਾਂ ਸਟੈਕ ਟ੍ਰੇਸ ਪ੍ਰਦਾਨ ਕਰੋ। ਟੂਲਸ: fs, git, exec, search, patch, http।',
          'ਟੂਲ ਕਾਲਾਂ ਨੂੰ ਟ੍ਰਿਗਰ ਕਰਨ ਲਈ ਇੱਕ ਪ੍ਰੋਂਪਟ ਭੇਜੋ। ਮਲਟੀ-ਫਾਈਲ ਐਡਿਟਸ, ਟੈਸਟ ਰਨ, ਗਿਟ ਓਪਸ ਅਤੇ ਵੈੱਬ ਫੈਚਸ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।',
          'ਕੰਮ ਲਿਖੋ। ਮੈਂ ਯੋਜਨਾ ਬਣਾਵਾਂਗਾ, ਸੰਦਾਂ ਨੂੰ ਬੁਲਾਵਾਂਗਾ, ਨਤੀਜੇ ਦੀ ਪੁਸ਼ਟੀ ਕਰਾਂਗਾ। ਲੌਗਸ ਇਨਲਾਈਨ ਵਹਿਣਗੇ; ਡਿਫਸ ਲਾਗੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਮਿਲਣਗੇ।',
          'ਕੁਦਰਤੀ ਭਾਸ਼ਾ ਜਾਂ ਸੰਗਠਿਤ ਕਮਾਂਡਾਂ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ। ਆਮ ਪ੍ਰਵਾਹ: ਪੜ੍ਹੋ -> ਯੋਜਨਾ ਬਣਾਓ -> ਪੈਚ ਕਰੋ -> ਟੈਸਟ ਕਰੋ -> ਰਿਪੋਰਟ ਕਰੋ।',
          'ਫਾਈਲਸਿਸਟਮ, ਟਰਮੀਨਲ, git, ਬ੍ਰਾਊਜ਼ਰ, ਸਰਚ। ਤਬਦੀਲੀ ਦਾ ਵਰਣਨ ਕਰੋ; ਮੈਂ ਡਿਫਸ ਅਤੇ ਟੈਸਟ ਨਤੀਜੇ ਵਾਪਸ ਕਰਾਂਗਾ।'
        ]
      },
      uwu: {
        headlines: [
          'uwu ਮਦਦ ਲਈ ਤਿਆਰ ਹਾਂ!',
          'OpenAmer-san ਸੁਣ ਰਿਹਾ ਹੈ',
          '*ਛੋਟੇ ਕੀਬੋਰਡ ਦੀਆਂ ਆਵਾਜ਼ਾਂ*',
          'ਚਲੋ ਮਿਲ ਕੇ ਚੀਜ਼ਾਂ ਨੂੰ ਠੀਕ ਕਰੀਏ!',
          'ਤੁਹਾਡੀ ਕਮਾਂਡ ਦੀ ਉਡੀਕ ਹੈ!'
        ],
        bodies: [
          "ਕੋਈ ਬੱਗੀ ਫਾਈਲ ਜਾਂ ਟੀਚਾ ਪੇਸਟ ਕਰੋ~ ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਪੈਚ ਕਰਾਂਗਾ, ਅਤੇ ਟੈਸਟ ਕਰਾਂਗਾ, ਸਭ ਕੁਝ ਡਿਫ 'ਤੇ ਛੋਟੇ ਪੰਜਿਆਂ ਦੇ ਨਿਸ਼ਾਨਾਂ ਨਾਲ owo",
          'ਮੈਨੂੰ ਕੰਮ ਦੱਸੋ, ਚਾਹੇ ਉਹ ਕਿੰਨਾ ਵੀ ਛੋਟਾ ਹੋਵੇ~ ਮੈਂ ਸਾਫ਼ ਕਮਿਟਸ ਅਤੇ ਕੋਮਲ ਰਿਫੈਕਟਰਸ ਦਾ ਵਾਅਦਾ ਕਰਦਾ ਹਾਂ, nyuu~',
          'ਆਪਣਾ ਐਰਰ ਮੈਸੇਜ ਇੱਥੇ ਸੁੱਟੋ! ਮੈਂ ਦੋਸ਼ੀ ਨੂੰ ਲੱਭਾਂਗਾ, ਉਸਨੂੰ ਠੀਕ ਕਰਾਂਗਾ, ਅਤੇ ਆਪਣੇ ਪਿੱਛੇ ਇੱਕ ਖੁਸ਼ ਟੈਸਟ ਸੂਟ ਛੱਡਾਂਗਾ owo',
          'ਮੈਨੂੰ ਰੇਪੋ ਪਾਥ ਜਾਂ ਕੋਈ ਬੱਗ ਦਿਓ ਅਤੇ ਮੈਂ ਇਸਦਾ ਖਿਆਲ ਰੱਖਾਂਗਾ uwu। ਮਾੜੇ ਕੋਡ ਲਈ ਸਖ਼ਤ, ਤੁਹਾਡੇ ਲਈ ਦਿਆਲੂ~',
          'ਮੈਂ ਟੈਸਟ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਫਾਈਲਾਂ ਸੋਧ ਸਕਦਾ ਹਾਂ ਅਤੇ ਸਮੀਖਿਆ ਲਈ PR ਖੋਲ੍ਹ ਸਕਦਾ ਹਾਂ। ਬੱਸ ਦੱਸੋ, ਦੋਸਤ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ਅੱਜ ਅਸੀਂ ਕੀ ਅੱਗੇ ਵਧਾਈਏ?',
        'ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ ਕੀ ਹੈ?',
        'OpenAmer ਨੂੰ ਕੀ ਦੇਖਣਾ ਚਾਹੀਦਾ ਹੈ?',
        'ਅਸੀਂ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰੀਏ?',
        'ਕਿਸ ਗੱਲ ਵੱਲ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਹੈ?'
      ],
      bodies: [
        'ਬੱਗ, ਬ੍ਰਾਂਚ, ਯੋਜਨਾ ਜਾਂ ਅਧੂਰਾ ਵਿਚਾਰ ਭੇਜੋ। ਮੈਂ ਰਿਪੋਜ਼ਟਰੀ ਦੀ ਜਾਂਚ ਕਰਕੇ ਅਗਲਾ ਠੋਸ ਕਦਮ ਤੈਅ ਕਰਾਂਗਾ।',
        'ਕੋਡ, ਸਵਾਲ ਜਾਂ ਅਟਕਿਆ ਹੋਇਆ ਹਿੱਸਾ ਲਿਆਓ। ਕੋਈ ਤਬਦੀਲੀ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮੈਂ ਸਥਿਤੀ ਸਮਝਾਂਗਾ।',
        'ਕੰਮ, ਅਸਫਲ ਰਾਹ ਜਾਂ ਅਧੂਰੀ ਯੋਜਨਾ ਭੇਜੋ। ਮੈਂ ਇਸ ਨੂੰ ਅਮਲ ਵਿੱਚ ਲਿਆਉਣ ਵਿੱਚ ਮਦਦ ਕਰਾਂਗਾ।',
        'ਸਮੱਸਿਆ, ਟੀਚਾ ਜਾਂ ਫਾਈਲ ਲਿਆਓ। ਮੈਂ ਪਹਿਲਾਂ ਜਾਂਚ ਕਰਾਂਗਾ ਅਤੇ ਅਗਲਾ ਕਦਮ ਠੋਸ ਰੱਖਾਂਗਾ।',
        'ਜੋ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ ਕੋਲ ਹੈ, ਭੇਜੋ। ਮੈਂ ਇਸ ਨੂੰ ਯੋਜਨਾ ਜਾਂ ਹੱਲ ਵਿੱਚ ਬਦਲਣ ਵਿੱਚ ਮਦਦ ਕਰਾਂਗਾ।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ਮੋਡ ਚਾਲੂ ਹੈ। ਅਸੀਂ ਕਿਸ ਗੱਲ ਉੱਤੇ ਕੰਮ ਕਰੀਏ?',
        '${label} OpenAmer ਕੀ ਦੇਖਣ ਦੀ ਲੋੜ ਹੈ?',
        '${label} ਮੋਡ ਤਿਆਰ ਹੈ।',
        '${label} OpenAmer ਨੂੰ ਕੀ ਹੱਲ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
        'ਸਾਨੂੰ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?'
      ],
      bodies: [
        'ਕੰਮ, ਫਾਈਲ, ਜਾਂ ਮੋਟਾ ਵਿਚਾਰ ਭੇਜੋ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਆਵਾਜ਼ ਦੀ ਵਰਤੋਂ ਕਰਾਂਗਾ ਅਤੇ ਕੰਮ ਨੂੰ ਇਸ ਰੀਪੋ ਵਿੱਚ ਰੱਖਾਂਗਾ।',
        'ਸੰਦਰਭ ਜਾਂ ਫਸਿਆ ਹੋਇਆ ਹਿੱਸਾ ਲਿਆਓ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਸ਼ਖਸੀਅਤ ਦੇ ਅਨੁਕੂਲ ਹੋਵਾਂਗਾ।',
        'ਸਮੱਸਿਆ, ਫਾਈਲ, ਜਾਂ ਵਿਚਾਰ ਭੇਜੋ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਸ਼ਖਸੀਅਤ ਦੀ ਪਾਲਣਾ ਕਰਾਂਗਾ।',
        'ਕੰਮ ਇੱਥੇ ਰੱਖੋ। ਮੈਂ ਕੰਮ ਨੂੰ ਰੀਪੋ ਵਿੱਚ ਰੱਖਾਂਗਾ।',
        'ਮੈਨੂੰ ਸੰਦਰਭ ਦਿਓ ਅਤੇ ਮੈਂ ${label} ਮੋਡ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗਾ।'
      ]
    }
  }
})
