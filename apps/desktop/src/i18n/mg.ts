import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mg = defineLocale({
  keybinds: {
    actions: {
      'view.showTerminal': 'Fikaritrerahana ny terminal',
      'view.newTerminal': 'Terminal tany',
      'view.nextTerminal': "Terminal amin'ny lasa",
      'view.prevTerminal': "Terminal tamin'ny tontolo",
      'view.closeTerminal': 'Hampiditra ny terminal',
      'view.terminalSelection': "Mitovy ny tsinyan'ny terminal amin'ny composer",
      'view.closeTab': 'Hampiditra ny tab',
      'view.reopenTab': 'Ampiasaina ny tab voalohany',
      'view.flipPanes': "Hevisera ny tontolo amin'ny heviny",
      'appearance.toggleMode': 'Fikaritrerahana ny lafiny sy lafiny',
      'profile.default': "Mitovy amin'ny profile voalohany",
      'profile.switch.1': "Mitovy amin'ny profile 1",
      'profile.switch.2': "Mitovy amin'ny profile 2",
      'profile.switch.3': "Mitovy amin'ny profile 3",
      'profile.switch.4': "Mitovy amin'ny profile 4",
      'profile.switch.5': "Mitovy amin'ny profile 5",
      'profile.switch.6': "Mitovy amin'ny profile 6",
      'profile.switch.7': "Mitovy amin'ny profile 7",
      'profile.switch.8': "Mitovy amin'ny profile 8",
      'profile.switch.9': "Mitovy amin'ny profile 9",
      'profile.switch.10': "Mitovy amin'ny profile 10",
      'profile.switch.11': "Mitovy amin'ny profile 11",
      'profile.switch.12': "Mitovy amin'ny profile 12",
      'profile.switch.13': "Mitovy amin'ny profile 13",
      'profile.switch.14': "Mitovy amin'ny profile 14",
      'profile.switch.15': "Mitovy amin'ny profile 15",
      'profile.switch.16': "Mitovy amin'ny profile 16",
      'profile.switch.17': "Mitovy amin'ny profile 17",
      'profile.switch.18': "Mitovy amin'ny profile 18",
      'profile.next': "Mitovy amin'ny profile 19",
      'profile.prev': "Profile tamin'ny lasa",
      'profile.toggleAll': "Fikaritrerahana ny sary amin'ny profiles",
      'profile.create': "Harena amin'ny profile",
      'composer.send': 'Mitovy ny ohabolana',
      'composer.newline': 'Ampiasaina ny loha fiteny',
      'composer.steer': "Mampitombo ny fahatsapana amin'ny fohy",
      'composer.queue': "Tsy fahatsapana amin'ny fohy",
      'composer.sendQueued': "Mitovy ny fohy voalohany amin'ny tsy fahatsapana",
      'composer.mention': 'Mitovy ny rafitra, foldery, sy URL',
      'composer.slash': "Palette ohatra amin'ny ohatra",
      'session.prev': 'Sesa teo aloha',
      'session.slot.1': 'Mifindra sesa vaovao 1',
      'session.slot.2': 'Mifindra sesa vaovao 2',
      'session.slot.3': 'Mifindra sesa vaovao 3',
      'session.slot.4': 'Mifindra sesa vaovao 4',
      'session.slot.5': 'Mifindra sesa vaovao 5',
      'session.slot.6': 'Mifindra sesa vaovao 6',
      'session.slot.7': 'Mifindra sesa vaovao 7',
      'session.slot.8': 'Mifindra sesa vaovao 8',
      'session.slot.9': 'Mifindra sesa vaovao 9',
      'session.focusSearch': 'Fidirana sesa',
      'session.togglePin': 'Pina / avela sesa ankehitriny',
      'workspace.newWorktree': 'Worktree vaovao',
      'composer.focus': 'Fokisy composer',
      'composer.modelPicker': 'Buka model picker',
      'composer.voice': 'Manomboka / mandefa resaka feo',
      'view.showFiles': 'Asehoy file browser',
      'composer.help': 'Fanampy kely',
      'composer.history': 'Popover / Tantara',
      'composer.cancel': 'Fidiovana popover · Hanafoana valin-tena',
      'keybinds.openPanel': 'Bukana kifaritra klavye',
      'nav.commandPalette': 'Bukana paleta baiko',
      'nav.commandCenter': 'Bukana ankohonana baiko',
      'nav.settings': 'Bukana fikirakirana',
      'nav.profiles': 'Bukana profilo',
      'nav.skills': 'Bukana haivana',
      'nav.messaging': 'Bukana mesaija',
      'nav.artifacts': 'Bukana artifacts',
      'nav.cron': 'Bukana asa orarina',
      'nav.agents': 'Bukana agents',
      'session.new': 'Fifindrana vaovao',
      'session.newTab': 'Tab fifindrana vaovao',
      'session.newWindow': 'Varavarankely vaovao',
      'session.next': 'Fifindrana manaraka',
      'view.toggleSidebar': 'Toggle sidebar sessions',
      'view.toggleRightSidebar': 'Havaingy ny mpitady rakitra',
      'view.toggleReview': 'Toggle pane review'
    },
    title: 'Fohy klavye',
    search: 'Mitafy shortcuts…',
    reset: 'Averina ho default',
    resetAll: 'Reset ny rehetra',
    pressKey: 'Pindaha kilasy…',
    set: 'Fikirakirana',
    categories: {
      composer: 'Mpanoratra',
      profiles: 'Profilo',
      session: 'Fifindrana',
      navigation: 'Fiarahabana',
      view: 'Fanehoana'
    },
    subtitle: open => `Kliky shortcut hamerina azy · ${open} mamaky indray ity panel ity.`,
    rebind: 'Averina',
    conflictWith: label => `Mifandraika koa amin'ny “${label}”`
  },
  boot: {
    errors: {
      gatewayConnectionLost: "Very diso amin'ny gateway",
      gatewaySignInRequired: "Mila fidirana amin'ny gateway",
      ipcBridgeUnavailable: 'Tsy azo atao ny Desktop IPC bridge.',
      backgroundExited: 'Niala ny prosesis background OpenAmer.',
      backgroundExitedDuringStartup: "Niala ny prosesis background OpenAmer teo amin'ny fanomboarana.",
      backendStopped: 'Backend nandritra',
      desktopBootFailed: 'Nanapaka ny fanomboarana Desktop'
    },
    failure: {
      title: 'Tsy naha-ompty ny OpenAmer',
      description:
        'Tsy nandeha ny gateway ambany. Subay ny dingana fahafahana manaraka. Tsy misy eto izay hamafa ny tenanao na ny fepetra.',
      remoteTitle: "Mila fidirana amin'ny gateway lavitra",
      remoteDescription:
        'Efa tapitra ny session gateway lavitrao. Midirina indray mba hifandraisana. Tsy misy eto izay hamafa ny tenanao na ny fepetra.',
      retry: 'Subay indray',
      repairInstall: 'Fanamboarana fanatanterahana',
      useLocalGateway: 'Ampiasao ny gateway an-toerana',
      gatewaySettings: 'Fepetra gateway',
      back: 'Miverina',
      openLogs: 'Bukao ny logs',
      repairHint:
        "Ny fanamboarana dia manamarina ny fanatanterahana ary afaka mandraka minitra kely amin'ny fitaovana vaovao.",
      signOutAndSignIn: 'Mivoaka & Midirana',
      remoteFailureHint:
        "Jereo ny URL gateway sy ny fidirana ao anaty fepetra gateway, na ovena ho amin'ny gateway an-toerana.",
      hideRecentLogs: 'Fenao ny logs vaovao',
      showRecentLogs: 'Asehoy ny logs vaovao',
      signedInTitle: 'Efa niditra',
      signedInMessage: "Mifandraisana indray amin'ny gateway lavitra…",
      signInIncompleteTitle: 'Tsy vita ny fidirana',
      signInIncompleteMessage: 'Nifidy ny varavarankely fidirana aloha ny farany ny fanamarina.',
      signInFailed: 'Nanapaka ny fidirana',
      signInToRemoteGateway: "Miditra amin'ny varavaram-be tany ivelany",
      identityProvider: 'mpanome toerana tenanao',
      remoteSignInHint: signInLabel =>
        `Mivelatra amin'ny session browser remote voazona, dia mamaky ${signInLabel}. Ampiasao local gateway hifindra amin'ny backend voambolena.`,
      signInWithProvider: provider => `Miditra amin'ny ${provider}`
    },
    ready: 'OpenAmer Desktop dia voarindra',
    desktopBootFailedWithMessage: message => `Nanapaka ny fanomboarana Desktop: ${message}`,
    steps: {
      connectingGateway: 'Mifandray gateway desktop live',
      loadingSettings: 'Mampiditra parameter OpenAmer',
      loadingSessions: 'Mampiditra session farany',
      startingDesktopConnection: 'Manomboka fifandraisana desktop',
      startingOpenAmerDesktop: 'Manomboka OpenAmer Desktop…'
    }
  },
  notifications: {
    region: 'Fampitandremana',
    hide: 'Afeno',
    show: 'Asehoy',
    clearAll: 'Fafao ny rehetra',
    dismiss: 'Aoka ny fampitandremana',
    details: 'Antsipiriany',
    copyDetail: 'Kopio antsipiriany',
    copyDetailFailed: "Tsy nahazo an'ny fampitandremana antsipiriany",
    backendOutOfDateTitle: 'Backend tsy vaovao',
    backendOutOfDateMessage:
      'Ny OpenAmer backend-nao kely noho ity desktop build ity ka tsy mety hanao tsara. Mamerina mba hifanaraka.',
    installMethodUnsupportedTitle: 'Fomba fampidirana tsy suportena',
    updateOpenAmer: 'Mamerina OpenAmer',
    updateReadyTitle: 'Mamerina voatokana',
    seeWhatsNew: 'Jereo ny vaovao',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT mila ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs tsy nanome toa ny API key (401).',
      gatewayAuthFailed: 'Fampidirana gateway tsy nahomby — jereo ny API_SERVER_KEY.',
      methodNotAllowed:
        'Backend desktop tsy nanome toa ny fanontany (405 Method Not Allowed). Subay manomboka haingana OpenAmer Desktop.',
      microphonePermission: 'Tsy nanome toa ny fampiasana mikrofonona.',
      openaiRejectedApiKey: 'OpenAI tsy nanome toa ny API key.',
      openaiTtsNeedsKey: 'OpenAI TTS mila VOICE_TOOLS_OPENAI_KEY na OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI nanafina ny API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Fikitra teny ho teny hampiasa voice mode.',
      couldNotStartSession: 'Tsy nahomby manomboka voice session',
      microphoneAccessDenied: 'Tsy nanome toa ny fampiasana mikrofonona.',
      microphoneConstraintsUnsupported: "Tsy ampy ny mikrofonona amin'ity fitaovana ity.",
      microphoneFailed: 'Mikrofonona tsy nahomby',
      microphoneInUse: "Mikrofonona efa ampiasaina avy amin'ny app hafa.",
      microphonePermissionDenied: 'Tsy nanome toa ny fampiasana mikrofonona.',
      microphoneStartFailed: 'Tsy nahomby manomboka fikarakarana mikrofonona.',
      microphoneUnsupported: 'Tsy ampy ity runtime ity ny fikarakarana mikrofonona.',
      noMicrophone: 'Tsy hita mikrofonona.',
      noSpeechDetected: 'Tsy hita teny',
      playbackFailed: 'Fampisehoana feo tsy nahomby',
      recordingFailed: 'Fikarakarana feo tsy nahomby',
      transcriptionFailed: 'Fanovana feo ho teny tsy nahomby',
      transcriptionUnavailable: "Tsy azo atao ny famantarana feo amin'izao fotoana izao.",
      tryRecordingAgain: 'Mandrosoa indray ny fanoratana.',
      unavailable: 'Tsy misy feo'
    },
    native: {
      approvalTitle: 'Mila valiny',
      approveAction: 'Valio',
      rejectAction: 'Havaly',
      inputTitle: 'Mila fanontanian-tànana',
      inputBody: "OpenAmer dia mandeha fanontaniana ho an'ny valiny.",
      turnDoneTitle: 'OpenAmer vita',
      turnDoneBody: 'Vita ny valiny.',
      turnErrorTitle: 'Nandositra ny taranaka',
      backgroundDoneTitle: 'Vita ny asa ambany',
      backgroundFailedTitle: 'Nandositra ny asa ambany',
      creditsTitle: 'Kredity'
    },
    more: count => `${count} koa ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Misy ${count} fanovana vaovao ${count === 1 ? '' : 's'} azo atao.`
  },
  billingBlock: {
    titleOpenamer: 'Tsy misy kredity OpenAmer intsony',
    fallbackMessage: 'Tsy misy kredity ny konta anao. Ampio kredity hampitombo.',
    openBilling: 'Buky fandraisan-vola',
    addCredits: 'Ampio kredity',
    dismiss: 'Aoka',
    titleProvider: provider => `Vita credits — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Fenoy ny tahiry an-kavaly',
    showSidebar: 'Asehoy ny sidebar',
    search: 'Mitafy',
    searchTitle: 'Mitafy sesiona, fitaovana, ary asa',
    swapSidebarSides: "Safidio ny tahin'ny sidebar",
    swapSidebarSidesTitle: "Safidio ny tahin'ny sesiona sy file browser",
    hideRightSidebar: 'Afeno ny sidebar ankavanana',
    showRightSidebar: 'Asehoy ny sidebar ankavanana',
    muteHaptics: 'Mandy haptics',
    unmuteHaptics: 'Tsy mandry haptics',
    openSettings: 'Bukà ny fepetra',
    openStarmap: 'Bukà ny grafiky memoire',
    openKeybinds: 'Fohy klavye',
    layoutEditor: 'Mpamaky layout',
    layoutEditorTitle: 'Mpamaky layout — ⌘-click resets the layout',
    minimize: 'Sokafy kely',
    maximize: 'Ampitomboy',
    closeWindow: 'Famaranana'
  },
  language: {
    label: 'Teny',
    description: "Mifidy ny teny ho an'ny interface desktop.",
    saving: 'Maka teny…',
    saveError: 'Tsy nahomby ny fanavaozana teny',
    switchTo: 'Mifindra teny',
    searchPlaceholder: 'Mitafy teny…',
    noResults: 'Tsy misy teny nahita'
  },
  settings: {
    closeSettings: 'Fidiovana parameter',
    exportConfig: 'Entina config',
    importConfig: 'Ampidina config',
    resetToDefaults: 'Verina ho taloha',
    resetConfirm: 'Verina ny parameter rehetra ho taloha OpenAmer?',
    exportFailed: 'Tsy nahomby ny fanentana',
    resetFailed: 'Tsy nahomby ny fanamarinana',
    nav: {
      providers: 'Mpanome',
      providerAccounts: 'Kaonty',
      providerApiKeys: 'Kilapia API',
      providerCustomEndpoints: 'Endpoints Manokana',
      gateway: 'Vavahady',
      apiKeys: 'Fitaovana & Kilidy',
      keybinds: 'Kibôdy Fohy',
      keysTools: 'Fitaovana',
      keysSettings: 'Parametera',
      archivedChats: 'Miresaka Voalohany',
      about: 'Momba',
      billing: 'Fandraisan-vola',
      notifications: 'Fahalalana',
      mcp: 'MCP',
      plugins: 'Fanampiny',
      groups: {
        chat: 'Resaka sy valiny',
        connect: 'Fidirana sy fanalahidy',
        behavior: 'Fitondran-tena',
        surface: 'Fisehoana',
        system: 'Rafitra'
      },
      appearanceViews: {
        display: 'Fampisehoana',
        language: 'Fiteny',
        pet: 'Mpiara-dia',
        theme: 'Lohahevitra'
      },
      modelViews: {
        main: 'Modely fototra',
        fallback: 'Modely fanoloana',
        auxiliary: 'Modely fanampiny',
        subagents: 'Mpandraharaha kely',
        moa: "Fifangaroan'ny mpandraharaha"
      }
    },
    plugins: {
      empty: "Tsy misy plugins desktop voaova eo amina'izao fotoana izao.",
      kinds: {
        bundled: 'voasamborina',
        disk: "ao amin'ny diska",
        runtime: 'fotoana fikirakirana'
      },
      title: 'Plugins Desktop',
      blurb:
        "Fanampiny UI voarain'ity applikasity — mifanohitra amin'ny build, na afaka ho azy amin'ny foldera desktop-plugins (misy izay OpenAmer manoratry). Ny fanapahana dia manala plugin velively na dia rehefa restart aza.",
      openFolder: 'Buka folderana plugins',
      rescan: 'Verina indray',
      reveal: "Asehoy amin'ny mpandraharaha rakitra",
      enable: 'Manome hery',
      disable: 'Manala hery',
      failed: 'novadika',
      count: n => `${n} voaova`,
      manage: 'Mifehy plugins agent'
    },
    notifications: {
      title: 'Fampitandremana',
      intro:
        "Fampitandremana desktop voajanahary, tsy mitovy amin'ny toasts ao amin'ny application. Izy ireo dia ao amin'ny fitaovana — ny fitaovana rehetra dia manana parameter tenany.",
      enableAll: 'Manohy ny fampitandremana',
      enableAllDesc: 'Switsy lehibe. Fafao izany mba tsy hiseho fampitandremana na inona na inona eo ambany.',
      focusedHint: "Ny fampitandremana fanavozana ihany no mitraika raha OpenAmer dia teo amin'ny background.",
      kinds: {
        approval: {
          label: 'Mila fanamarinana',
          description: 'Misy didy mandehana fanamarinana na fandienana anao.'
        },
        input: {
          label: 'Mila fanomezana',
          description: 'OpenAmer nianontany na mila tenimiafina na zava-miara-mianatra.'
        },
        turnDone: {
          label: 'Valiny voaova',
          description: "Nanavoka isan'andro raha OpenAmer teo amin'ny background."
        },
        turnError: {
          label: "Nadino ny isan'andro",
          description: "Nanavoka ny isan'andro amin'ny diso."
        },
        backgroundDone: {
          label: 'Asa background vita',
          description: 'Didy terminal background vita.'
        },
        credits: {
          label: 'Fampitandremana kredity',
          description: 'Fifidiana kredity efa janona na voavery.'
        }
      },
      test: 'Mampidirina fanazavana fitsapana',
      testTitle: 'OpenAmer',
      testBody: 'Miasa ny fanazavana.',
      testSent:
        "Fitsapana voatanao. Raha tsy misy mipetraka, jerena ny azonao amin'ny OS fanazavana sy Focus/Do Not Disturb.",
      testUnsupported: 'Tsy mampitaina fanazavana native ity sistem ity.',
      completionSoundTitle: 'Feo fanavotana',
      completionSoundDesc: "Mijery rehefa vita ny taran'ny mpandraharaha. Hitady preset ary jereo eto.",
      completionSoundPreview: 'Jereo aloha'
    },
    searchPlaceholder: {
      keys: 'Mitafy kilalao API...',
      mcp: 'Mitafy seva MCP...',
      sessions: 'Mitafy sesiona voasoratra...',
      about: 'Momba ny OpenAmer Desktop',
      config: 'Mitsidika parameter...',
      gateway: 'Fifandraisana Gateway...'
    },
    modeOptions: {
      light: {
        label: 'Mazava',
        description: 'Tafiditra mazava'
      },
      dark: {
        label: 'Mainty',
        description: 'Toerana asa tsy mangatsiaka'
      },
      system: {
        label: 'Systema',
        description: 'Mitondra toe-javatra OS'
      }
    },
    appearance: {
      title: 'Toe-javatra',
      intro:
        'Ito preference fifandraisana desktop ihany. Mode mitondra mazava; theme mitondra palette accent sy style tafiditra chat.',
      colorMode: 'Mode Loko',
      colorModeDesc: 'Safidio mode voafetra na aoka OpenAmer mitondra parameter systema anao.',
      toolViewTitle: 'Fampisehoana Antsipiriany Fitaovana',
      toolViewDesc: 'Produity manafy payload fitaovana raw; Technical mampiseho input/output dia.',
      uiScaleTitle: 'Kali UI',
      translucencyTitle: 'Fahazavana Varavarankely',
      translucencyDesc: "Jereo desktop anao amin'ny varavarankely rehetra. macOS sy Windows ihany.",
      backdropTitle: 'Tafiditra Chat',
      backdropDesc: 'Sary statue maina teo ambany conversation.',
      embedsTitle: 'Embeds Mivoaka',
      embedsDesc: "Previews avy amin'ny toerana telo. Ask: placeholder; Always: auto; Off: links fotsiny.",
      embedsAsk: 'Manao',
      embedsAlways: 'Foana',
      embedsOff: 'Midy',
      product: 'Vokatra',
      productDesc: "Asa fitaovana mifankatia olona amin'ny faritra fohy.",
      technical: 'Teknika',
      technicalDesc: 'Ampio args/valiny fitaovana tsy tratra sy detalina ambany.',
      themeTitle: 'Endrika',
      themeDesc: 'Palettes desktop fotsiny. Mode voafidy ampiasaina ambony.',
      installTitle: 'Mampidinika avy VS Code',
      installDesc: 'Sokafy id extension Marketplace ho palette desktop.',
      installPlaceholder: 'mpamaky.extension',
      installButton: 'Mampidinika',
      installing: 'Mampidinika…',
      installError: 'Tsy nahazo fampidinana ny endrika.',
      removeTheme: 'Alaivo endrika',
      importedBadge: 'Nampidirina',
      pet: {
        title: 'Biby fiainana',
        intro:
          "Ampio ny petdex mascot animée izay mandeha ibabony ny applikasa ary manamarina amin'izay ataon'ny OpenAmer — mitsidika rehefa tools mitazona, mifaly rehefa nahomby, mangina rehefa diso.",
        restartHint:
          "Pets mila fanombohana haingana — ny applikasa efa nandeha talohan'ny namoronana ity fonksion ity. Fidia ary mbola buka OpenAmer, dia avy eto indray.",
        on: 'Ena',
        off: 'Fafy',
        scaleTitle: 'Laha',
        scaleDesc: "Hamboarina ny laha mascot mandeha. Mety amin'ny foibeny rehetra.",
        roamTitle: 'Mandeha',
        roamDesc: "Aoka ny pet mandeha amin'ny varavarankely ho an'ny tenany rehefa tsy misy asa.",
        chooseTitle: 'Hitady pet',
        chooseDesc: 'Ny fidirana dia manampy azy (raha ilaina) ary manana azy ho active.',
        searchPlaceholder: 'Mitsidika pets…',
        unreachable: 'Tsy naharitra ny petdex gallery. Jerena ny fifandraisanao ary mbola buka ity pejy ity.',
        noMatch: query => `Tsy misy pets mitovy "${query}".`,
        installedTag: 'voaidina',
        generatedTag: 'Voavoka',
        countCapped: (cap, total) => `Miseho ${cap} amin'ny ${total} — soraty hampikipikina.`,
        count: n => `${n} kiaka${n === 1 ? '' : 's'}.`,
        uninstall: name => `Fafao ${name}`,
        delete: name => `Fafao ${name}`,
        deleteTitle: name => `Fafao ${name}?`,
        deleteBody: 'Ito mandrafao mandrakizay ny kiaka — tsy azo atao indray ny fanamboarana.',
        deleteConfirm: 'Fafao',
        rename: name => `Aloha anaran'ny ${name}`,
        renameTitle: "Aloha anaran'ny kiaka",
        renamePlaceholder: "Ampidiro anaran'ny kiakao",
        renameSave: 'Tahiry',
        exportPet: name => `Entina ${name}`,
        adoptFailed: slug => `Tsy nisy fahombiazana mampiasa ${slug}`,
        uninstallFailed: slug => `Tsy nisy fahombiazana hamafao ${slug}`,
        renameFailed: slug => `Tsy nisy fahombiazana hanova anaran'ny ${slug}`,
        exportFailed: slug => `Tsy nisy fahombiazana hentina ${slug}`,
        noneAvailable: "Tsy misy kiaka azo ampiasaina ho famoronana amin'izao fotoana izao.",
        turnOnFailed: 'Tsy nisy fahombiazana handray ny kiaka.',
        turnOffFailed: 'Tsy nisy fahombiazana hanidy ny kiaka.'
      },
      uiScaleDesc: (percent: number) =>
        `Mampitombo teny sy valin-tena amin'ny applikasa rehetra. Cmd/Ctrl miaraka amin'ny +, - sy 0 koa mety. Taloha: ${percent}%.`,
      embedsReset: (count: number) => `Verina ${count} azonao ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Voky ho an'ny ${profile} profile — tsirairay profile maniry ny endrikany.`,
      installed: name => `Voaidin'ny “${name}”.`,
      themeDescriptions: {
        cyberpunk: "Maitso neon amin'ny mainty — terminal matrix",
        ember: 'Mena mafana sy volamena — fihetsem-pandraharaha',
        midnight: 'Violet manga lalina misy fanamarihana mangatsiaka',
        mono: 'Grayscale madio — tsotra ary mifantatra',
        openamer: 'Neutrale maitso kristaly misy fanamarihana manga OpenAmer',
        'openamer-2026': 'Volondavenona tsy miandany, hetsika saika mainty, mpandrafitra pilina — ny fenitra 2026',
        slate: "Manga slate mangatsiaka — lohahevitra ho an'ny mpamorona mifantoka",
        'openamer-2027': 'Canvas taratasy misy sosona, mainty obsidiana, famantarana manga iray — ny fenitra 2027'
      },
      themeSearchPlaceholder: 'Karohy ny lohahevitrao na ny VS Code Marketplace…',
      themeMarketplaceTag: "Avy amin'ny VS Code Marketplace"
    },
    config: {
      none: 'Tsy misy',
      noneParen: '(tsy misy)',
      builtinOnly: 'Voaova fotsiny',
      notSet: 'Tsy voafaritra',
      commaSeparated: "valiny voasarana amin'ny virgule",
      loading: 'Mampiditra fanitsiana OpenAmer...',
      emptyTitle: 'Tsy misy ho itsaritsara',
      emptyDesc: "Tsy misy fanitsiana azo ovaina amin'ity sekoly ity.",
      failedLoad: 'Nanam-bava ny fanitsiana',
      autosaveFailed: 'Nanam-bava ny fanatanterahana automatik',
      imported: 'Fanitsiana voaingitra',
      invalidJson: 'JSON fanitsiana tsy mety',
      keepAwakeTitle: 'Aza mandry ny orinasa',
      keepAwakeDesc: 'Aza avela mandry lavitra ny orinasa na mandry alina mba hitafy ny asa. Afaka mangina ny sary.'
    },
    credentials: {
      pasteKey: 'Sokafy kilidy',
      optional: "Tsy voarain'ny lalàna",
      enterValueFirst: 'Ampidiro valiny voalohany.',
      couldNotSave: 'Tsy nahazo ny fanaovana fiarovana.',
      remove: 'Esory',
      getKey: 'Mahazo kilidy',
      pasteLabelKey: label => `Ampidiro ny lakile ${label}`,
      saving: 'Mitahiry'
    },
    gateway: {
      modeTitle: 'Fomba fifandraisana',
      localTitle: 'Varavarankely any an-tranokala',
      localDesc:
        "Manomboka backend OpenAmer manokana amin'ny localhost. Io no default ary mety hiasa tsy misy internet.",
      inheritTitle: 'Mampiasa varavarankely default',
      inheritDesc: "Alaivo ny override amin'ity profil ity ary mampiasa ny fifandraisana default.",
      remoteTitle: 'Varavarankely lavitra',
      remoteDesc: "Fandraisy ity shell desktop ity amin'ny backend OpenAmer lavitra.",
      remoteAuthHint:
        'Ny varavarankely hosted dia mampiasa OAuth na anarana sy tenimiafina; ireo self-hosted dia afaka mampiasa session token.',
      cloudDesc:
        "Maka antoka indray iray amin'ny OpenAmer Cloud ary mifidy amin'ny agents ao amin'ny compte anao — tsy misy URL ho copier.",
      cloudSignIn: "Maka antoka amin'ny OpenAmer Cloud",
      cloudSignedIn: "Efa naka antoka amin'ny OpenAmer Cloud",
      cloudNeedsSignIn: "Maka antoka amin'ny OpenAmer Cloud hahita ny agents ao amin'ny compte anao.",
      cloudSignedInDesc: "Efa naka antoka ianao. Mifidy agent atsambatra; ny session dia avy hatramin'ny aoriana.",
      cloudAgentsTitle: 'Ny agents anao',
      cloudOrgPickerTitle: 'Mifidy organisation',
      cloudOrgSelect: 'Mifidy',
      cloudOrgChange: 'Ova organisation',
      cloudLoadingAgents: 'Mampiditra ny agents anao…',
      cloudNoAgents: {
        before: "Tsy misy mpandraharaha voavela amin'ity kaonty ity. Mamorona amin'ny",
        after: ', dia avao indray.',
        linkText: 'Portal OpenAmer'
      },
      cloudRefresh: 'Avao indray',
      cloudConnect: 'Mifandraisana',
      cloudConnecting: 'Mifandraisana…',
      cloudDiscoverFailed: 'Tsy nahazo ny mpandraharaha OpenAmer Cloud anao',
      cloudConnectFailed: "Tsy nahafandraisana amin'ity mpandraharaha ity",
      cloudSignInFailed: "Nanapaka ny fidirana amin'ny OpenAmer Cloud",
      cloudSignedOutTitle: "Niala amin'ny OpenAmer Cloud",
      cloudSignedOutMessage: "Novokin'ny sesiona OpenAmer Cloud.",
      cloudConnectedTitle: 'Nifandraisana',
      cloudConnectedPill: 'Nifandraisana',
      cloudAgentProvisioning: 'Famoronana…',
      remoteUrlTitle: 'URL lavitra',
      remoteUrlDesc: "URL fototra ho an'ny backend dashboard lavitra. Metraka ny prefix lalana, ohatra /openamer.",
      probing: "Miverina ny fomba fifidianana an'ity varavarankely ity…",
      probeError:
        'Tsy nahatratra ity varavarankely ity akory. Jerena ny URL — ny fomba fifidianana dia ho hitany rehefa manamarina.',
      signedIn: 'Niditra',
      signIn: 'Miditra',
      enterUrlFirst: 'Andramo URL lavitra voalohany.',
      restartingTitle: 'Mamerina fifandraisana gateway',
      savedTitle: 'Voaazona ny fitsetrerana gateway',
      restartingMessage: "Hifandraisana indray amin'ny fitsetrerana voaazona ny OpenAmer Desktop — misokatra ny shell.",
      savedMessage: "Voaazona ho an'ny fanombohana manaraka.",
      reachableTitle: 'Azona atrehina ny gateway lavitra',
      signedOutTitle: 'Nisy fanavozana',
      signedOutMessage: 'Novokinina ny session gateway lavitra.',
      failedLoad: 'Naninona ny fampitorea fitsetrerana gateway',
      signInFailed: 'Naninona ny fidirana',
      signOutFailed: 'Naninona ny fanavozana',
      testFailed: 'Naninona ny fanadihadiana gateway lavitra',
      applyFailed: "Tsy nisy fahombiazana amin'ny fametrahana fitsetrerana gateway",
      saveFailed: "Tsy nisy fahombiazana amin'ny fanaovana fitsetrerana gateway",
      sshTitle: "Mifandraisana amin'ny SSH",
      sshDesc:
        "Voalohany ny OpenAmer amin'ny lavitra amin'ny SSH ary tondroina amin'ity app ity — tsy misy ho an'ny fanombohana na famelahan'ny tenanao. Mila fahazoana SSH key-based mety amin'ny host.",
      sshTrustHint: 'Ny host key voalohany napetraka dia mety ary voatokana; ny fanovana ho avy dia tsy mety.',
      sshHostDesc: "user@host, na alias Host avy amin'ny ~/.ssh/config.",
      sshHostPick: 'Saro host…',
      signOut: 'Mivoaka',
      authTitle: 'Fampitandremana',
      authSignedInPassword:
        "Ity varavaram-bidinana ity dia mampiasa anaran'ankizy sy teny mihitsy. Efa nisy anao; ny sesy dia avy manova azy.",
      authSignedInOauth: 'Ity varavaram-bidinana ity dia mampiasa OAuth. Efa nisy anao; ny sesy dia avy manova azy.',
      authNeedsPassword:
        "Ity varavaram-bidinana ity dia mampiasa anaran'ankizy sy teny mihitsy. Miditra hampanekena ity applikasy desktop ity.",
      tokenTitle: "Token'ny sesy",
      tokenDesc:
        "Token'ny sesy dashboard hampiasaina amin'ny fidiovana REST sy WebSocket. Aza soraty raha te-hitana ny token voarainina.",
      savedToken: 'voarainina',
      pasteSessionToken: "Sokafy token'ny sesy",
      testRemote: 'Fanorobe farany',
      saveForRestart: "Tefa ho an'ny fanomboarana manaraka",
      saveAndReconnect: 'Tefa ary midina indray',
      diagnostics: 'Fanadihadiana',
      diagnosticsDesc:
        "Hambara desktop.log amin'ny mpandrindra rakitra — mahasoa raha tsy mahomby ny varavaram-bidinana.",
      openLogs: 'Bukana ny logs',
      incompleteTitle: 'Varavaram-bidinana farany tsy vita',
      incompleteSignIn: "Ampidiro URL farany ary miditra aloha ny handroso any amin'ny farany.",
      incompleteToken: "Ampidiro URL farany ary token'ny sesy aloha ny handroso any amin'ny farany.",
      incompleteSignInTest: 'Ampidiro URL farany ary miditra aloha ny fanorobe.',
      incompleteTokenTest: "Ampidiro URL farany ary token'ny sesy aloha ny fanorobe.",
      sshHostPickDesc: "Ala-host avy amin'ny ~/.ssh/config, na Custom hampiditra.",
      sshHostCustom: 'Custom (ampiditra manualy)…',
      sshUserTitle: 'Mpiasa',
      sshUserDesc: 'Tsy misy = ~/.ssh/config na mpiasa ankehitriny.',
      sshUserPlaceholder: 'avyn ~/.ssh/config',
      sshPortDesc: 'Tsy misy = 22 na port ~/.ssh/config.',
      sshKeyTitle: 'Rakitra fanamarinana',
      sshKeyDesc: 'Lalana kilidy manokana. Tsy misy = ssh-agent na ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Lalana OpenAmer (tsy ilaina)',
      sshOpenAmerPathDesc: "Lalana complete ho an'ny binary openamer ivelany. Tsy misy = auto-detect.",
      sshTestConnection: 'Fanorabe SSH',
      sshConnect: 'Mifandray',
      sshButtonsHint:
        "Ny fanatanjahantena dia mety ho azy amin'ny fanomboarana manaraka. Mifandray indray amin'ny ankehitriny.",
      sshIncompleteHost: 'Ampidiro host SSH aloha bago mifandray.',
      sshErrUnreachable: "Tsy naharitra tamin'ity host ity amin'ny SSH. Jerena ny host, port, sy network ianao.",
      sshErrAuth:
        "Nanapaka ny fanamarinana SSH. Ampidiro ny kilidy ao amin'ny ssh-agent (ssh-add) na atao IdentityFile ao amin'ny ~/.ssh/config — OpenAmer mitovy ssh non-interactively.",
      sshErrHostKey:
        "Ny kilidy host efa NANOVA tamin'ny farany nifandray ianao. Verifia fa izany no hita, ary ataovy `ssh-keygen -R <host>` ary mifandray indray.",
      sshErrNotInstalled:
        "OpenAmer tsy voarakitra amin'ny remote host. Arakitra azy eto (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) na atao ny lalana OpenAmer.",
      sshErrPlatform:
        'Platforme remote tsy suportena. Ny SSH mode OpenAmer Desktop dia manampy ny remote hosts Linux, macOS, sy Windows.',
      sshErrTimeout: 'Nahita timeout ny fifandraisana SSH. Azo atao tsy afaka miditra ny host na matorina.',
      sshErrUpdateRequired: "Mamerina OpenAmer amin'ny remote host aloha saky hifandraisana amin'ny Desktop SSH.",
      sshErrUnknown: 'Nanapaka ny fifandraisana SSH.',
      loading: 'Mampiditra ny firafitry ny gateway...',
      unavailableTitle: 'Tsy hita ny firafitry ny gateway',
      unavailableDesc: "Ny tetezana IPC an'ny desktop dia tsy mampiseho ny firafitry ny gateway.",
      title: 'Fifandraisana Gateway',
      envOverride: 'fanovana env',
      intro:
        "Ny OpenAmer Desktop dia manomboka ny gateway lokaliny manokana amin'ny ankapobeny. Mampiasà gateway lavitra rehefa tianao hifehy backend OpenAmer efa mandeha amin'ny milina hafa na ao ambadiky ny proxy itokisana ity app ity. Mifidiana profile eto ambany mba hanomezana azy host lavitra manokana.",
      appliesTo: "Mampihatra amin'ny",
      allProfiles: 'Profile rehetra',
      defaultConnection: "Fifandraisana default ho an'ny profile rehetra izay tsy manana fanovana manokana.",
      profileConnection: profile =>
        `Fifandraisana ampiasaina ihany rehefa ny “${profile}” no profile mavitrika. Fidio ny 'Mampiasa gateway default' mba hanesorana ny fanovany.`,
      envOverrideTitle: "Ny variable an'ny tontolo (environment variables) no mifehy ity session desktop ity.",
      envOverrideDesc:
        'Esory ny OPENAMER_DESKTOP_REMOTE_URL sy ny OPENAMER_DESKTOP_REMOTE_TOKEN mba hampiasana ny firafitra voatahiry eto ambany.',
      cloudTitle: 'OpenAmer an-drahona',
      cloudSignInTitle: 'OpenAmer an-drahona',
      cloudOrgRole: role => `Andraikitra: ${role}`,
      cloudConnectedTo: name => `Mifandray amin'ny ${name}.`,
      cloudStatusLabel: status => `Sata: ${status}`,
      signInWith: provider => `Midira amin'ny alalan'ny ${provider}`,
      authNeedsOauth: provider =>
        `Ity gateway ity dia mampiasa OAuth. Midira amin'ny alalan'ny ${provider} mba hanomezan-dalana ity app desktop ity.`,
      existingToken: value => `Token efa misy ${value}`,
      connectedTo: (baseUrl, version) => `Mifandray amin'ny ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Mpampiantrano',
      sshHostPickTitle: 'Mpampiantrano',
      sshPortTitle: 'Seranana',
      sshOpenAmerPathPlaceholder: 'famantarana ho azy',
      sshReachable: (host, platform) => `Azo idirana: ${host} (${platform}) — hita ny OpenAmer`
    },
    mcp: {
      reloadFailed: 'MCP tsy nahomby miverina',
      savedTitle: 'MCP server voarakitra',
      newServer: 'Server vaovao',
      reload: 'Miverina MCP',
      reloading: 'Miverina...',
      emptyTitle: 'Tsy misy MCP server',
      emptyDesc: 'Ampio stdio na HTTP server mba hampiseho MCP tools.',
      disabled: 'Tsy mety',
      editServer: 'Fanovana server',
      name: 'Anarana',
      remove: 'Esory',
      saveServer: 'Tahiry server',
      test: 'Fampitaha fifandraisana',
      testing: 'Mampitaha...',
      testFailed: 'Fifandraisana tsy nahomby',
      tabServers: 'Server',
      tabCatalog: 'Kataloga',
      catalogLoading: 'Mampiditra MCP kataloga...',
      catalogLoadFailed: 'MCP kataloga tsy nahomby hiditra',
      loading: 'Mampiditra MCP servers...',
      failedLoad: 'Tsy nahazo ny MCP config',
      nameRequiredTitle: 'Anarana mila',
      nameRequiredMessage: "Omeo config key amin'ity MCP server ity.",
      objectRequired: 'Ilaina hoe JSON object ny server config',
      invalidJson: 'MCP JSON tsy mety',
      saveFailed: 'Nanapaka ny fanatanjana',
      removeFailed: 'Nanapaka ny fanalaña',
      gatewayUnavailableTitle: 'Gateway tsy azo atao',
      gatewayUnavailableMessage: 'Mifandraisana indray ny gateway aloha saky handraisana indray ny MCP.',
      reloadedTitle: 'MCP tools voaraisina indray',
      reloadedMessage: "Ny tool schemas vaovao dia ampiasaina amin'ny turns vaovao.",
      catalogEmpty: 'Tsy misy rakitra kataloga.',
      catalogInstalled: 'Voatahiry',
      catalogEnabled: 'Voafetra',
      catalogNeedsInstall: 'Mila fomba fanaovana',
      catalogInstall: 'Mametraka',
      catalogInstalling: 'Mametraka...',
      catalogEnvRequired: 'Jereo value ilaina aloha.',
      statusConnecting: 'Mifandray...',
      statusNeedsAuth: 'Mila fanamarinana',
      statusError: 'Diso',
      statusOff: 'Mijanona',
      allServers: 'Servisy rehetra',
      authenticatedTitle: 'Voamarinana',
      waitingForBrowser: 'Mandray browser...',
      authenticate: 'Manamarina',
      unsavedConnect: 'Tsy voatahiry — ataovy mcp.json.',
      noOutput: 'Tsy misy valiny.',
      savedMessage: name => `${name} dia mihatra rehefa averina alefa ny MCP.`,
      serverJson: 'JSON ny Server',
      testOk: count => `Mifandray — fitaovana ${count}${count === 1 ? '' : 's'} azo ampiasaina`,
      enableServer: name => `Ampidiro ny ${name}`,
      disableServer: name => `Atsaharo ny ${name}`,
      serverEnabled: name => `Alefa ny ${name} — mihatra amin'ny fotoam-pampiasana vaovao.`,
      serverDisabled: name => `Atsahatra ny ${name} — mihatra amin'ny fotoam-pampiasana vaovao.`,
      toggleFailed: name => `Tsy nahomby ny fanovana ny ${name}`,
      catalogInstallStarted: name => `Mametraka ${name}... mihatra amin'ny session vaovao rehefa vita.`,
      catalogInstallFailed: name => `Tsy nahomby ny fametrahana ny ${name}`,
      catalogEnvPrompt: name => `Mila angona fanamarinana ny ${name}`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} navitrika`,
      authenticatedMessage: (server, count) => `${server}: fitaovana ${count}`,
      enableTool: tool => `Ampidiro ny ${tool}`,
      disableTool: tool => `Atsaharo ny ${tool}`
    },
    keys: {
      loading: 'Mampiditra API keys sy credentials...',
      failedLoad: 'Tsy nahazo ny API keys',
      empty: "Tsy misy voarakitra amin'ity kategori ity hatramin'izao."
    },
    model: {
      loading: 'Mampiditra fanitsiana model...',
      appliesDesc: "Ampiasaina session vaovao. Ampiasa model picker ho an'ny chat activa.",
      provider: 'Mpanome',
      applying: 'Mampiasa...',
      defaultsLabel: 'Fotsiny',
      reasoning: 'Fikatsahana',
      reasoningOff: 'Midy',
      defaultsFailed: 'Tsy nahazo ny fotsiny model',
      auxiliaryTitle: 'Model manampy',
      resetAllToMain: 'Verina ny rehetra ho main',
      auxiliaryDesc: "Ny asa manampy mitombina amin'ny model main. Ampidiro model manokana hampanaovana.",
      setToMain: "Atoho amin'ny main",
      change: 'Ova',
      autoUseMain: 'auto · mampiasa model main',
      providerDefault: '(fotsiny mpamolavola)',
      fallbackAdd: 'Ampidiro fallback',
      fallbackEmpty: 'Tsy misy model fallback — model fotsiny no ampiasaina raha tsy misy fahadisoana.',
      notInCatalog: "tsy ao amin'ny lisitry model mpamolavola — mety hiditra amin'ny backup.",
      tasks: {
        vision: {
          hint: 'Fanadihadiana sary',
          label: 'Fahitana'
        },
        web_extract: {
          label: 'Famakiana Web',
          hint: 'Fanofanana pejy'
        },
        compression: {
          label: 'Fifidianana',
          hint: 'Fifidianana kontekisity'
        },
        skills_hub: {
          label: "Fivondronan'ny haikanto",
          hint: 'Fikarohana haikanto'
        },
        approval: {
          label: 'Fanamarinana',
          hint: 'Fanamarinana automatiky mahery'
        },
        mcp: {
          hint: 'Fandevenana fitaovana MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Fanamboarana lohateny',
          hint: "Lohatenin'ny sesy"
        },
        curator: {
          label: 'Mpandraharaha',
          hint: 'Fanehoana fampiasana haikanto'
        }
      },
      model: 'Modely',
      moaDesc:
        "Amboary ny preset mitondra anarana izay miseho ho modely ao ambanin'ny mpamatsy Mixture of Agents. Ny mpampifangaro no modely miasa - izy no mandeha amin'ny dingana rehetra amin'ny fihodinana fitaovana ary ny ankamaroan'ny vidin'ny fandehanana dia aloa amin'ny mpamatsy azy.",
      staleAux: (count, names, provider) =>
        `${count} asa fanampiny ${count === 1 ? '' : 's'} (${names}) mbola mihazakazaka amin'ny ${provider}, fa tsy ny modely fototrao.`,
      otherProviders: 'mpamatsy hafa',
      setDefault: 'Ataovy mahazatra',
      addPreset: 'Ampio preset',
      addReference: 'Ampio modely referansa',
      aggregator: 'Mpampifangaro'
    },
    providers: {
      connectAccount: 'Manambatra kaonty',
      haveApiKey: "Manana API key va amin'ny fomba fahafahana?",
      intro:
        "Miditra amin'ny abonman — tsy misy API key hokopiena. OpenAmer manohy ny fidirana amin'ny browser ho anao, eto ihany amin'ny application.",
      connected: 'Namana',
      collapse: 'Fohy',
      connectAnother: 'Manambatra mpamolavola hafa',
      otherProviders: 'Mpamolavola hafa',
      disconnect: 'Manohy ny fifandraisana',
      disconnectInTerminal: "Misaraka (mitatraka ny didy fanafa-tsoratra amin'ny terminal)",
      removedTitle: 'Kaonty voafaritra',
      noProviderKeys: 'Tsy misy kilalao API mpamorsona.',
      searchKeys: 'Mitafy mpamorsona…',
      noKeysMatch: "Tsy misy mpamorsona mitovy amin'ny fitaovanao.",
      localEndpoint: {
        title: 'End-point an-toerana / manokana',
        description:
          "Atrika OpenAmer amin'ny end-point na inona na inona mitovy amin'ny OpenAI (Zyphra, vLLM, llama.cpp, Ollama, na hafa)."
      },
      loading: 'Mampiditra mpamorsona...',
      removeConfirm: provider => `Hesorina ny ${provider}?`,
      removeExternalGeneric: provider => `Ny CLI-ny manokana no mitantana an'i ${provider} — esory ao izany.`,
      removeKeyManaged: provider => `Voarindra amin'ny lakile API i ${provider}. Esory ao amin'ny Lakile API izany.`,
      removeTerminalConfirm: (provider, command) =>
        `Hatapahina ny ${provider}? Izany dia mampandeha ny "${command}" ao amin'ny terminal mba hamafana ny fampidirana.`,
      removeTerminalRunning: provider => `Mampandeha ny fanapahana ${provider} ao amin'ny terminal…`,
      removedMessage: provider => `Nesorina ny ${provider}.`,
      failedRemove: provider => `Tsy afaka nanala ny ${provider}`
    },
    sessions: {
      autoArchiveFailed: 'Tsy nahomby ny fanitsiana auto-archive',
      defaultDirTitle: "Rakiby tokony ho voalohany ho an'ny projet",
      defaultDirDesc:
        "Ny session vaovao dia manomboka eto raha tsy mifidy hafa. Aoka ho tsy voasetrik'iray mba hampiasa ny home.",
      defaultDirUpdated: 'Voafaritra ny rakiby voalohany — manomboka chat vaovao (Ctrl/⌘+N) mba hametraka azy',
      change: 'Ova',
      choose: 'Fidy',
      clear: 'Fafao',
      notSet: "Tsy voasetrik'iray",
      failedLoad: 'Tsy nahomby ny fidirana session voatahiry',
      unarchiveFailed: 'Nanapaka ny fanavozana archive',
      deleteFailed: 'Nanapaka ny fanafoana',
      updateDirFailed: 'Tsy nahomby ny fanitsiana rakiby voalohany',
      clearDirFailed: "Tsy nahomby ny fanafahan'ny rakiby voalohany",
      loading: 'Mampiditra sesiona voasoratra…',
      archivedTitle: 'Sesiona voasoratra',
      archivedIntro:
        "Ny resaka voasoratra dia afenina avy amin'ny sidebar fa mitandrina ny hafatra rehetra. Ctrl/⌘-click ny resaka amin'ny sidebar hampiasoratra azy.",
      emptyArchivedTitle: 'Tsy misy voasoratra',
      emptyArchivedDesc: 'Soraty resaka hitafina eto.',
      unarchive: 'Alafy ny fisoratana',
      deletePermanently: 'Fafao mandrakizay',
      restored: 'Voavery',
      autoArchiveTitle: "Soraty automatikin'ny resaka lany",
      autoArchiveDesc:
        "Soraty automatikin'ny resaka tsy nanao an-tsoratra ela. Ny resaka nampidinina dia tsy maintsy hisoratra, ary tsy misy voafafa — ny resaka voasoratra no mandeha eto ihany.",
      autoArchiveDaysLabel: 'Soraty aoriana',
      autoArchiveDaysUnit: 'andro tsy niasa',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Hofafana tanteraka ny "${title}"? Tsy azo averina izany.`,
      defaultsTo: label => `Default amin'ny ${label}.`
    },
    toolsets: {
      loadingConfig: 'Mampiditra configuration',
      savedTitle: 'Voky tafiditra',
      removedTitle: 'Voky voaforoina',
      set: 'Setrika',
      notSet: "Tsy voasetrik'iray",
      selectedTitle: 'Mpanaovana voafidy',
      failedLoad: 'Tsy nahomby ny fidirana configuration tool',
      webCapabilityUnset: 'tsy voasetrika',
      webUseForSearch: 'Fikarohana',
      webUseForExtract: 'Famakafaka',
      webUsedForSearch: 'Backend fikarohana',
      webUsedForExtract: 'Backend famakafaka',
      loadingModels: "Mampiditra katalogin'ny model...",
      modelInUse: 'Ampiasaina',
      modelDefault: 'taloha',
      modelInactiveHint: 'Saroio backend aloha hova modeliny.',
      modelSelectedTitle: 'Model voasoratra',
      terminalBackend: {
        sectionTitle: 'Backend fametrahana',
        loading: 'Mijery backend fametrahana…',
        failedLoad: 'Tsy nahazo backend terminal',
        ready: 'Vita',
        needsSetup: 'Mila fametrahana',
        unavailable: 'Tsy azo atao',
        inUse: 'Ampiasaina',
        selectedTitle: 'Backend voasoratra',
        needsSetupHint: 'Afaka misaraka backend io — tsy ho vita baiko mandraka vita fametrahana.',
        selectedMessage: backend =>
          `Alefa amin'ny alalan'ny ${backend} izao ny baikon'ny terminaly. Mihatra amin'ny fotoam-piasana vaovao.`,
        failedSelect: backend => `Tsy voafantina ny ${backend}`
      },
      noProviderOptions:
        "Ity fitaovana ity tsy misy opsion mpamorsona — ahafahany manohy amin'ny fomba fijery ankehitriny.",
      noProviders: "Tsy misy mpamorsona azo atao ho an'ity fitaovana ity amin'izao fotoana izao.",
      ready: 'Mety',
      needsSignIn: 'Mila hiditra',
      needsSetup: 'Mila fametrahana',
      openamerIncluded: "Ampiditra amin'ny fanekena OpenAmer — hiditra amin'ny Portal OpenAmer hampisehoana.",
      openamerAuthNeededTitle: "Hiditra amin'ny Portal OpenAmer",
      openamerAuthSignIn: 'Hiditra',
      openamerAuthDoneTitle: 'Portal OpenAmer efa namana',
      openamerAuthDoneMessage: 'Ny backend fanekenao efa actif.',
      openamerAuthFailed: "Tsy vita ny fidirana amin'ny Portal OpenAmer",
      noApiKeyRequired: 'Tsy mila API key.',
      postSetupInstalledHint: 'Efa voarainy. Avereno ny fametrahana raha misy sira.',
      postSetupRun: 'Atao ny fametrahana',
      postSetupRerun: 'Avereno ny fametrahana',
      postSetupInstalled: 'Voarainy',
      postSetupRunning: 'Mamerina…',
      postSetupStarting: 'Manomboka…',
      postSetupCompleteTitle: 'Fametrahana vita',
      postSetupErrorTitle: "Fametrahana vita tamin'ny diso",
      savedMessage: key => `Nohavaozina ny ${key}.`,
      removedMessage: key => `Nesorina ny ${key}.`,
      failedSave: key => `Tsy nahomby ny fitahirizana ny ${key}`,
      failedRemove: key => `Tsy nahomby ny fanalana ny ${key}`,
      failedReveal: key => `Tsy nahomby ny fampisehoana ny ${key}`,
      removeConfirm: key => `Hesorina ny ${key} ao amin'ny .env?`,
      selectedMessage: provider => `Mavitrika izao ny ${provider}.`,
      failedSelect: provider => `Tsy nahomby ny fisafidianana ny ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Voatahiry ny ${provider} fa tsy hiasa raha tsy miditra ao amin'ny vavahadin'ny OpenAmer ianao.`,
      postSetupHint: step =>
        `Ity backend ity dia mila fametrahana indray mandeha (${step}). Mandeha amin'ity milina ity — mety haharitra minitra vitsivitsy.`,
      postSetupCompleteMessage: step => `Voapetraka ny ${step}.`,
      postSetupErrorMessage: step => `Zahao ny log-n'ny ${step}.`,
      postSetupFailed: step => `Tsy nahomby ny fametrahana ny ${step}`,
      webSearchActive: backend => `Karohy: ${backend}`,
      webExtractActive: backend => `Havoaka: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Ny ${provider} izao no mitantana ny ${capability} amin'ny tranonkala.`,
      failedSelectCapability: provider => `Tsy voapetraka ny ${provider}`,
      modelSectionTitle: 'Maodely',
      modelCount: count => `Maodely ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `Mihatra amin'ny fotoam-piasana vaovao ny ${model}.`,
      failedSelectModel: model => `Tsy voafantina ny ${model}`
    },
    sections: {
      model: 'Endrika',
      chat: 'Miresaka',
      appearance: 'Fanehoana',
      workspace: 'Toerana asa',
      safety: 'Fitsinjarana',
      memory: 'Sarotra & Konteksty',
      voice: 'Feo',
      advanced: 'Mahery'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: "OpenAmer ho an'ny solosaina",
      version: value => `Voaova ${value}`,
      versionUnavailable: 'Voaova tsy azo atao',
      updates: 'Voaova',
      checkNow: "Jereo amin'izao",
      checking: 'Mijery…',
      seeWhatsNew: 'Jereo izay vaovao',
      updateNow: "Voaova amin'izao",
      releaseNotes: 'Soratra momba ny voaova',
      onLatest: 'Misy ny voaova farany ianao.',
      installing: 'Misy voaova efa voarengoa.',
      cantUpdate: "Tsy afaka manova teny azy iainana ity toerana fampidirana ity avy amin'ny afovoany ny applikasy.",
      cantReach: 'Tsy naharitra ny servera voaova.',
      tapCheck: 'Kliky "Jereo amin\'izao" hita ny voaova.',
      updateReady: count =>
        `Misy voaova vaovao efa voarengoa (misy ${count} fanovana${count === 1 ? '' : 's'} ao anatiny).`,
      lastChecked: age => `Farany nijery ${age}`,
      justNowSuffix: ' · aza antoka',
      automaticUpdates: 'Voaova automatik',
      automaticUpdatesDesc:
        "OpenAmer mijery voaova automatik amin'ny afovoany ary mampahafantatra anao raha efa voarengoa.",
      branchCommit: (branch, commit) => `Sampana ${branch} · Fanekena ${commit}`,
      never: 'tsy ho ela',
      justNow: 'aza antoka',
      minAgo: count => `${count} minitra lasa`,
      hoursAgo: count => `${count} ora lasa`,
      daysAgo: count => `${count} andro lasa`
    },
    envActions: {
      actionsFor: label => `Hetsika ho an'ny ${label}`,
      credentialActions: 'Hetsika momba ny fampidirana',
      manageInKeys: "Tantano ao amin'ny API Keys",
      docs: 'Dokimantasy',
      hideValue: 'Afenoy ny sanda',
      revealValue: 'Asehoy ny sanda',
      replace: 'Soloy',
      set: 'Apetraho',
      clear: 'Fafao'
    },
    customEndpoints: {
      title: 'Teboka fifandraisana manokana',
      delete: 'Fafao ny teboka fifandraisana',
      emptyTitle: 'Tsy misy teboka fifandraisana manokana',
      emptyDesc: "Ampio etsy ambany ny teboka fifandraisana mifanaraka amin'ny OpenAI.",
      providerId: 'ID mpamatsy',
      endpointUrl: 'URL teboka fifandraisana',
      defaultModel: 'Modely voatondro',
      apiKey: "Fanalahidin'ny API",
      useForNewChats: "Ampiasao amin'ny resaka vaovao",
      discover: 'Hitana modely',
      newEndpoint: 'Endpoint vaovao'
    },
    computerUse: {
      checking: "Manamarina ny statusin'ny Computer Use…",
      installHint: 'Apetraho ny backend cua-driver eto ambany mba hitantanana ity mashina ity.',
      screenRecording: 'Fanaovana soratra ekra',
      driverHealth: 'Fahasalamana ny driver',
      ready: 'Vonona ny Computer Use. Angataho ny agent hakaiky ny app ary hanindry ny toerana.'
    },
    uninstall: {
      dangerZone: 'Faritra loza',
      confirm: 'Hamafiso ny fanapahan-kevitra',
      action: 'Esory ny OpenAmer',
      guiTitle: 'Esory ny Chat GUI ihany',
      guiDesc: 'Esory ity app desktop ity. Mijanona ny agent OpenAmer, ny config anao, ary ny resaka.',
      guiConsequence: 'ny Chat GUI desktop (ity app ity sy ny angon-drakitra azy)',
      liteTitle: 'Esory ny GUI + agent, tehirizo ny angon-drakitra',
      liteDesc:
        "Esory ny app sy ny agent OpenAmer, fa tehirizo ny config, ny resaka, ary ny sekrety ho an'ny reinstall aoriana.",
      liteConsequence: 'ny Chat GUI sy ny agent OpenAmer (tehirizina ny config, ny resaka, ary ny sekrety)',
      fullTitle: 'Esory ny rehetra',
      fullDesc:
        "Esory ny app, ny agent, ary ny angon-drakitrin'ny mpampiasa rehetra - config, resaka, asa voaraka, sekrety, logs.",
      fullConsequence: 'REHETRA - ny Chat GUI, ny agent OpenAmer, ary ny config, resaka, sekrety, ary logs anao rehetra'
    },
    billingUi: {
      threshold: 'Fetitra',
      thresholdAria: 'Fetitra ny famenoana automatique',
      reloadTo: "Avereno hatramin'ny",
      reloadToAria: "Ny amountin'ny avereno hatramin'ny famenoana automatique",
      turnOffQuestion: 'Hajao ny famenoana automatique?',
      turnOff: 'Hajao',
      disable: 'Hampio',
      openVerification: 'Sokafy ny pejy fanamarinana',
      dismiss: 'Hidio',
      waiting: 'Miandry ny rohy fanamarinana…',
      verifyToContinue: 'Amarino mba hanohy',
      openPortal: 'Sokafy ny portal',
      currentPlan: 'Ny drafy ankehitriny',
      scheduled: 'Natao',
      downgrade: 'Ampitsara',
      backToBilling: "Hiverina amin'ny faktiora",
      plans: 'Drafy',
      noPlans: "Tsy misy drafy azo ovaina amin'izao fotoana izao.",
      tryAgain: 'Andramo indray'
    },
    memoryProvider: {
      loadFailed: error => `Tsy nahomby ny fampidirana ny fandrindrana ny mpamatsy fitadidiana: ${error}`,
      retry: 'Andramo indray',
      loading: 'Miampy ny fametrahana ny mpitarika fampahafantarana...',
      settingsTitle: label => `Safidin'ny ${label}`,
      pillSet: label => `Napetraka ${label}`,
      pillUnset: label => `Tsy napetraka ${label}`,
      fullConfig: 'Fametrahana feno…'
    }
  },
  commandCenter: {
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Alefaso ny dokotera',
      doctorDesc: "Jereo ny fahasalaman'ny fametrahana, fanamboarana, ary mpamatsy",
      securityAudit: 'Famakafakana fiarovana',
      securityAuditDesc: "Sokafy fanamboarana sy fahaiza-manao amin'ny toe-javatra mety loza",
      backup: 'Mamorona backup',
      backupDesc: 'Zippina fanamboarana, fahatsiarovana, fahaiza-manao, ary fivoriana',
      debugShare: "Zarao amin'ny debug",
      debugShareDesc: "Alefaso tatitra voafafa + rakitra, azonao rohy azo zaraina (hanesy ho azy amin'ny 6h)",
      debugShareRunning: 'Mampakatra tatitra debug...',
      debugShareLinks: 'Zarao rohy',
      debugShareFailed: 'Fandefasana debug tsy nahomby',
      copyLink: 'Kopioa rohy',
      linkCopied: 'Rohy voakopiana',
      curator: 'Mpandrindra fahaiza-manao',
      curatorDesc: 'Famakafakana background mitahiry fahaiza-manao agent lany daty',
      curatorPaused: 'Nijanona',
      curatorActive: 'Miasa',
      curatorDisabled: 'Voatery',
      curatorNeverRan: 'Tsy mbola nandeha',
      pause: 'Ajanona',
      resume: 'Avereno',
      runNow: 'Alefaso izao',
      memoryData: 'Data fahatsiarovana',
      memoryDataDesc: "Rakitra fahatsiarovana anatiny nampidirina amin'ny fivoriana rehetra",
      builtinMemory: "Anatin'ny rafitra",
      memoryFile: 'Fahatsiarovana agent (MEMORY.md)',
      userFile: 'Profiara mpampiasa (USER.md)',
      empty: 'tsy misy',
      resetMemory: "Avereno amin'ny voalohany ny fahatsiarovana",
      resetUser: "Avereno amin'ny voalohany ny profil",
      resetAll: "Avereno amin'ny voalohany roa",
      resetFailed: 'Fanaovana reset fahatsiarovana tsy nahomby',
      running: 'Mandeha...',
      viewLog: 'Log fandidiana',
      curatorLastRun: when => `Farany nandeha ${when}`,
      memoryProvider: name => `Provider mavitrika: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Hamafa ${target}? Tsy azo averina izany.`,
      resetDone: files => `Voafafa ${files}.`,
      actionStarted: name => `Nanomboka ny ${name} — manaraka ny diarin'asa...`,
      actionFailed: name => `Tsy afaka nanomboka ny ${name}`
    },
    sectionEntries: {
      usage: {
        detail: 'Token, vidiny ary hetsiky ny fahaizana',
        title: "Panel-n'ny fampiasana"
      },
      sessions: {
        title: "Panel-n'ny session",
        detail: 'Hikaroka, hanamafy, ary hitantana session'
      },
      system: {
        title: "Panel-n'ny system",
        detail: "Satan'ny gateway, logs, restart/update"
      }
    },
    providerNavigate: 'Fitetezana',
    providerSessions: 'Sesiona',
    refresh: 'Havaozina',
    refreshing: 'Mavaozina...',
    noResults: 'Tsy misy valiny mifanaraka.',
    pinSession: 'Pinitra ny sesiona',
    unpinSession: 'Esory ny pinitra',
    exportSession: 'Aondrana ny sesiona',
    deleteSession: 'Fafao ny sesiona',
    noSessions: 'Tsy mbola misy sesiona.',
    gatewayRunning: "Mandeha ny vavahadin'ny hafatra",
    gatewayStopped: "Mijanona ny vavahadin'ny hafatra",
    restartGateway: 'Avereno ny vavahady',
    gatewayRestartFailed: 'Tsy nahomby ny famerenana ny vavahady.',
    updateOpenAmer: 'Havaozina OpenAmer',
    actionRunning: 'mandeha',
    actionDone: 'vita',
    actionFailed: 'tsy nahomby',
    actionStartedWaiting: 'Nanomboka ny hetsika, miandry ny sata...',
    loadingStatus: 'Maka ny sata...',
    recentLogs: 'Log farany',
    noLogs: 'Tsy mbola misy log nampidirina.',
    statSessions: 'Sesiona',
    statApiCalls: 'Antso API',
    statTokens: 'Token miditra/mivoaka',
    statCost: 'Vidiny tombanana',
    loadingUsage: 'Maka ny fanjifana...',
    retry: 'Andramo indray',
    dailyTokens: "Token isan'andro",
    input: 'miditra',
    output: 'mivoaka',
    noDailyActivity: "Tsy misy hetsika isan'andro.",
    topModels: 'Modely ambony',
    noModelUsage: 'Tsy mbola misy fampiasana modely.',
    topSkills: 'Fahaizana ambony',
    noSkillActivity: 'Tsy mbola misy hetsiky ny fahaizana.',
    logFile: 'Rakitra log',
    logLevel: 'Ambaratonga',
    logSearchPlaceholder: 'Sivano ny andalana log...',
    close: "Akatona ny foiben'ny baiko",
    paletteTitle: 'Lisitra baiko',
    back: 'Miverina',
    searchPlaceholder: 'Mitadiava fotoam-piasana, fijery ary hetsika',
    goTo: 'Mandehana any',
    goToSession: "Mandehana amin'ny fotoam-piasana",
    branches: 'Sampana',
    commands: 'Baiko',
    startInBranch: branch => `Resaka vaovao ao amin'ny ${branch}`,
    commandCenter: "Foiben'ny baiko",
    appearance: 'Endrika',
    settings: 'Fikirana',
    changeTheme: 'Hanova lohahevitra',
    changeColorMode: 'Hanova fomba loko…',
    pets: {
      title: 'Biby fiompy',
      placeholder: 'Hikaroka biby fiompy…',
      loading: 'Mampiditra ny galeria petdex…',
      error: "Tsy afaka mifandray amin'ny galeria petdex.",
      staleBackend:
        'Avereno alefa ny OpenAmer hampiasa biby fiompy — tranainy loatra ny rafitra fototra ka tsy mahazaka io fiasa io.',
      empty: 'Tsy misy biby fiompy mifanaraka.',
      turnOff: 'Hamono',
      turnOn: 'Hamelona',
      installed: 'Voapetraka',
      generatedTag: 'Voaforona',
      adoptFailed: 'Tsy afaka nandray io biby fiompy io.',
      toggleFailed: 'Tsy afaka nanova ny fampandehanana ilay biby fiompy.',
      noneAvailable: 'Tsy misy biby fiompy — mifidiana iray etsy ambany hapetraka.'
    },
    generatePet: {
      title: 'Mamorona biby fiompy',
      placeholder: 'Farito ny biby fiompy hoforonina…',
      promptHint: 'Manorata famaritana, dia tsindrio ny Enter hamoronana endrika efatra.',
      readyHint: 'Tsindrio ny Enter hamoronana endrika efatra araka ny famaritanao.',
      generate: 'Mamorona',
      generating: 'Mamorona…',
      retry: 'Andramo indray',
      hatch: 'Foy',
      spawning: 'Mamorona…',
      hatching: 'Manatody ny biby fiompinao…',
      hatchingSub: 'Mamelona azy…',
      hatched: 'Foy izy!',
      hatchRow: (_state, done, total) => `Manao kisary ny sary faha-${done} amin'ny ${total}…`,
      hatchComposing: 'Manambatra azy…',
      hatchSaving: 'Efa ho vita…',
      namePlaceholder: 'Omeo anarana ny biby fiompinao',
      staleBackend: 'Havaozy ny OpenAmer hamoronana biby fiompy.',
      backgroundHint: 'Azonao akatona ity — hampandre anao ny OpenAmer rehefa vita.',
      slowProviderHint: 'Mety haharitra minitra maromaro izany',
      remix: 'Afangaro indray',
      remixConfirmTitle: 'Afangaro indray ity endrika ity?',
      remixConfirmBody:
        'Mamorona andiana volavola vaovao miainga amin’ity iray ity izany. Mety haharitra minitra maromaro.',
      genericError: 'Tsy nahomby ny famoronana — andramo indray na mifidiana soso-kevitra.',
      referenceImageTooLarge: 'Lehibe loatra ny sary iaingana. Mampiasà sary latsaky ny 16 MB.',
      referenceImageInvalid: 'Tsy voavaky ilay sary iaingana. Andramo ny PNG, JPG, WebP, na GIF.',
      adopt: 'Ampiasao',
      startOver: 'Atombohy indray'
    },
    installTheme: {
      title: 'Hametraka lohahevitra…',
      pageTitle: 'Hametraka lohahevitra',
      placeholder: 'Hikaroka ao amin’ny tsenan’ny VS Code...',
      loading: 'Mikaroka ao amin’ny tsena...',
      error: "Tsy afaka nifandray tamin'ny tsenan'ny fanampiny.",
      empty: 'Tsy misy lohahevitra mifanaraka.',
      install: 'Hametraka',
      installing: 'Mametraka...',
      installed: 'Voapetraka',
      installs: count => `Fametrahana ${count}`
    },
    settingsFields: "Sahan'ny fikirana",
    mcpServers: 'Mpizara MCP',
    archivedChats: 'Resaka voatahiry',
    sections: {
      maintenance: 'Fikojakojana',
      sessions: 'Fotoam-piasana',
      system: 'Rafitra',
      usage: 'Fampiasana'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostika, backup, curator, ary angon-drakitra fitadidiana',
      sessions: 'Hikaroka sy hitantana session',
      system: 'Sata, logs, ary hetsika system',
      usage: 'Token, sarany, ary hetsiky ny skill mandritra ny fotoana'
    },
    nav: {
      newChat: {
        title: 'Session vaovao',
        detail: 'Hanomboka session vaovao'
      },
      settings: {
        title: 'Fikirakirana',
        detail: 'Hampifanaraka ny OpenAmer desktop'
      },
      skills: {
        title: 'Fahaiza-manao',
        detail: 'Skills, fitaovana, ary server MCP'
      },
      messaging: {
        title: 'Hafatra',
        detail: "Hampiditra an'i Telegram, Slack, Discord, sy ny sisa"
      },
      artifacts: {
        title: 'Vokatra',
        detail: 'Hijery ny vokatra nateraka'
      }
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Session mavitrika ${count}`,
    days: count => `${count} andro`,
    actualCost: cost => `tena ${cost}`,
    noUsage: period => `Tsy nisy fampiasana tao anatin'ny ${period} andro farany.`,
    actions: count => `Hetsika ${count}`
  },
  messaging: {
    search: 'Mitady hafatra...',
    loading: 'Mampiditra sehatra hafatra...',
    loadFailed: 'Tsy nahomby ny fampidirana sehatra hafatra',
    states: {
      connected: 'Mifandray',
      connecting: 'Mifandray',
      disabled: 'Tsy velona',
      fatal: 'Hadisoana',
      gateway_stopped: 'Nijanona ny vavahady fandefasana hafatra',
      not_configured: 'Mila fanandrafetana',
      pending_restart: 'Mila famerenana indray',
      retrying: 'Manandrana indray',
      startup_failed: 'Tsy nahomby ny fanombohana'
    },
    unknown: 'Tsy fantatra',
    hintPendingRestart: "Avereno indray ny vavahady ao amin'ny bara-pisehoana mba hampiharina ity fanovana ity.",
    hintGatewayStopped: "Alefa ny vavahady avy amin'ny bara-pisehoana mba hifandraisana.",
    credentialsSet: 'Napetraka ny porofo fidirana',
    needsSetup: 'Mila fanandrafetana',
    gatewayStopped: 'Nijanona ny vavahady fandefasana hafatra',
    getCredentials: 'Alao ny porofo fidiranao',
    openSetupGuide: 'Sokafy ny torolalana fanandrafetana',
    required: 'Takiana',
    recommended: 'Tolo-kevitra',
    noTokenNeeded:
      'Tsy mila token ity sehatra ity eto. Ampiasao ny torolalana fanandrafetana etsy ambony, dia alefa etsy ambany.',
    enabled: 'Velona',
    disabled: 'Tsy velona',
    unsavedChanges: 'Fiovana tsy voatahiry',
    saving: 'Mitahiry...',
    saveChanges: 'Tehirizo ny fiovana',
    saved: 'Voatahiry',
    replaceValue: 'Soloy ny sanda ankehitriny',
    openDocs: 'Sokafy ny antontan-taratasy',
    restartToApply: "Hiasa ity fanovana ity aorian'ny famerenana indray ny vavahady.",
    restartToReconnect: "Hiasa ny porofo fidirana vaovao aorian'ny famerenana indray ny vavahady.",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token bot',
        help: "Mamorona bot amin'ny @BotFather, dia apetaho ny token omeny anao.",
        placeholder: 'Apetaho ny token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID mpampiasa Telegram avela',
        help: "Tolo-kevitra. ID isa sarahan'ny faingo avy amin'ny @userinfobot. Raha tsy misy ity, na iza na iza dia afaka mandefa hafatra mivantana amin'ny bot-nao."
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: "Ilaina ihany amin'ny tambajotra izay voasakana ny Telegram."
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: "Mamorona fampiharana ao amin'ny Discord Developer Portal, ampio bot, dia apetaho ny token-ny."
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID mpampiasa Discord avela',
        help: "Tolo-kevitra. ID mpampiasa Discord sarahan'ny faingo."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Fomba famaliana',
        help: 'voalohany, rehetra, na off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Hamelana ny mpampiasa Discord rehetra',
        help: "Ho an'ny fampandrosoana ihany. Raha true, na iza na iza dia afaka mandefa DM amin'ny bot nefa tsy mila allowlist."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID-n'ny channel home",
        help: "Channel handefasan'ny bot hafatra mialoha (cron output, fampahatsiahivana)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Anaran'ny channel home",
        help: "Anarana hita ao amin'ny logs sy ny sata ho an'ny channel home."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Hamelana ny mpampiasa iMessage rehetra',
        help: "Raha true, dinganina ny allowlist an'ny BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Hamelana ny mpampiasa Mattermost rehetra'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel home'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Hamelana ny mpampiasa QQ rehetra'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel home QQ',
        help: "Channel na vondrona default ho an'ny fandefasana cron."
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Anaran'ny channel home QQ"
      },
      SLACK_BOT_TOKEN: {
        label: "Token-n'ny bot Slack",
        help: "Ampiasao ny token-n'ny bot avy amin'ny OAuth & Permissions aorian'ny fametrahana ny app Slack-nao.",
        placeholder: "Ampidiro ny token-n'ny bot Slack"
      },
      SLACK_APP_TOKEN: {
        label: "Token-n'ny app Slack",
        help: "Ampiasao ny token-n'ny app ilaina ho an'ny Socket Mode.",
        placeholder: "Ampidiro ny token-n'ny app Slack"
      },
      SLACK_ALLOWED_USERS: {
        label: "ID-n'ny mpampiasa Slack nahazo alalana",
        help: "Soso-kevitra. ID-n'ny mpampiasa Slack sarahina amin'ny faingo."
      },
      MATTERMOST_URL: {
        label: "URL-n'ny server",
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: "Token-n'ny bot"
      },
      MATTERMOST_ALLOWED_USERS: {
        label: "ID-n'ny mpampiasa nahazo alalana",
        help: "Soso-kevitra. ID-n'ny mpampiasa Mattermost sarahina amin'ny faingo."
      },
      MATRIX_HOMESERVER: {
        label: "URL-n'ny lohamilina fototra",
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Mari-pamantarana fidirana'
      },
      MATRIX_USER_ID: {
        label: "ID-n'ny mpampiasa rôbô",
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: "ID-n'ny mpampiasa Matrix ekena",
        help: "Soso-kevitra. ID-n'ny mpampiasa sarahina faingo, amin'ny endrika @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: "URL-n'ny tetezana Signal",
        placeholder: 'http://127.0.0.1:8080',
        help: "URL-n'ny tetezana REST signal-cli mandeha."
      },
      SIGNAL_ACCOUNT: {
        label: 'Laharan-telefaonina',
        help: "Ny laharana voasoratra amin'ny tetezana signal-cli-nao."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Mpampiasa Signal avela',
        help: 'Soso-kevitra. Famantarana Signal sarahina faingo.'
      },
      WHATSAPP_ENABLED: {
        label: 'Alefaso ny tetezana WhatsApp',
        help: 'Voafaritry ny bokotra etsy ambany ho azy. Aza ovaina raha tsy azonao antoka fa ilainao izany.'
      },
      WHATSAPP_MODE: {
        label: "Fomba fiasan'ny tetezana"
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Mpampiasa WhatsApp avela',
        help: 'Soso-kevitra. Nomeraon-telefaonina na ID WhatsApp sarahina faingo.'
      }
    },
    advanced: count => `Mandroso (${count})`,
    clearField: key => `Hamafa ${key}`,
    enableAria: name => `Hampandeha ${name}`,
    disableAria: name => `Hampiato ${name}`,
    platformEnabled: name => `Nalefa ny ${name}`,
    platformDisabled: name => `Natsahatra ny ${name}`,
    setupSaved: name => `Voatahiry ny fikirakirana ${name}`,
    keyCleared: key => `Voafafa ny ${key}`,
    setupUpdated: name => `Nohavaozina ny fikirakirana ${name}.`,
    failedUpdate: name => `Tsy nahomby ny fanavaozana ${name}`,
    failedSave: name => `Tsy nahomby ny fitehirizana ${name}`,
    failedClear: key => `Tsy nahomby ny famafana ${key}`,
    platformIntro: {}
  },
  assistant: {
    tool: {
      titles: {
        browser_navigate: {
          done: 'Pejy nohavaozina',
          pending: 'Manokatra pejy',
          pendingAction: 'Manokatra'
        },
        browser_snapshot: {
          done: 'Sary voarakitra',
          pending: 'Manangona sary pejy',
          pendingAction: 'Manangona'
        },
        browser_take_screenshot: {
          done: 'Sary voarakitra',
          pending: 'Manangona sary',
          pendingAction: 'Manangona'
        },
        browser_type: {
          done: "Noratra tamin'ny pejy",
          pending: "Manao soratra amin'ny pejy",
          pendingAction: 'Manao soratra'
        },
        clarify: {
          done: 'Nanao fanontaniana',
          pending: 'Manao fanontaniana',
          pendingAction: 'Manao fanontaniana'
        },
        cronjob: {
          done: 'Job Cron',
          pending: 'Mamorona job Cron',
          pendingAction: 'Mamorona'
        },
        edit_file: {
          done: 'Rakitra nohitsidika',
          pending: 'Manitsy rakitra',
          pendingAction: 'Manitsy'
        },
        execute_code: {
          done: 'Natanteraka kaody',
          pending: 'Manoratra script',
          pendingAction: 'Manoratra script'
        },
        image_generate: {
          done: 'Sary voatokana',
          pending: 'Manamboatra sary',
          pendingAction: 'Manamboatra'
        },
        list_files: {
          done: 'Rakitra voatanisa',
          pending: 'Manatanisa rakitra',
          pendingAction: 'Manatanisa'
        },
        patch: {
          done: 'Rakitra voahitsy',
          pending: 'Manitsy rakitra',
          pendingAction: 'Manitsy'
        },
        read_file: {
          done: 'Mamaky rakitra',
          pending: 'Mamaky rakitra',
          pendingAction: 'Mamaky'
        },
        search_files: {
          done: 'Rakitra voadihadiana',
          pending: 'Manadihady rakitra',
          pendingAction: 'Manadihady'
        },
        session_search_recall: {
          done: 'Tantara session voadihadiana',
          pending: "Mikaroka ny tantaran'ny sesiona",
          pendingAction: 'Mikaroka'
        },
        browser_click: {
          done: 'Notsindriana singa pejy',
          pending: 'Manindry singa pejy',
          pendingAction: 'Manindry'
        },
        browser_fill: {
          done: "Nameno ny sahan'ny taratasy",
          pending: "Mameno ny sahan'ny taratasy",
          pendingAction: 'Mameno'
        },
        terminal: {
          done: 'Nampandeha baiko',
          pending: 'Mampandeha baiko',
          pendingAction: 'Mampandeha'
        },
        todo: {
          done: 'Nohavaozina ireo asa',
          pending: 'Manavao ireo asa',
          pendingAction: 'Manavao'
        },
        vision_analyze: {
          done: 'Nandinika sary',
          pending: 'Mamakafaka sary',
          pendingAction: 'Mamakafaka'
        },
        web_extract: {
          done: 'Namaky pejy web',
          pending: 'Mamaky pejy web',
          pendingAction: 'Mamaky'
        },
        web_search: {
          done: 'Nikaroka web',
          pending: 'Mikaroka web',
          pendingAction: 'Mikaroka'
        },
        write_file: {
          done: 'Nanova rakitra',
          pending: 'Manova rakitra',
          pendingAction: 'Manova'
        }
      },
      code: 'Kaody',
      copyCode: 'Adikao ny kaody',
      renderingImage: 'Eo am-panamboarana ny sary',
      copyOutput: 'Adikao ny vokatra',
      copyCommand: 'Adikao ny baiko',
      copyContent: 'Adikao ny votoaty',
      copyUrl: 'Adikao ny URL',
      copyResults: 'Adikao ny valiny',
      copyQuery: 'Adika ny fangatahana',
      copyFile: 'Adika ny rakitra',
      copyPath: 'Adika ny lalana',
      outputAlt: 'Vokatry ny fitaovana',
      rawResponse: 'Valiny manta',
      copyActivity: 'Adika ny hetsika',
      recoveredOne: "Niverina taorian'ny dingana iray tsy nahomby",
      recoveredMany: count => `Niverina taorian'ny ${count} dingana tsy nahomby`,
      failedOne: 'Dingana 1 tsy nahomby',
      failedMany: count => `${count} dingana tsy nahomby`,
      statusRunning: 'Mandeha',
      statusError: 'Hadisoana',
      statusRecovered: 'Voavonjy',
      statusDone: 'Vita',
      actions: {
        read: 'Vakiana',
        reading: 'Mamaky',
        opened: 'Nosokafana',
        opening: 'Manokatra',
        failedToOpen: 'Tsy nahasokatra',
        searched: 'Nokarohina',
        searching: 'Mikaroka',
        ran: 'Nandefa',
        running: 'Mandefa',
        ranCode: 'Nandefa kaody',
        runningCode: 'Fanoratana script'
      },
      prefixes: {
        browser: 'Mpitety',
        web: 'Tranokala'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Mandeha ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Mandeha ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Mampiditra fivoriana',
      showEarlier: 'Asehoy ny hafatra teo aloha',
      loadingResponse: 'Mampiditra valiny i OpenAmer',
      thinking: 'Mieritreritra',
      copy: 'Adikao',
      refresh: 'Havaozina',
      moreActions: 'Asa hafa',
      branchNewChat: "Sampana amin'ny resaka vaovao",
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Androany, ${time}`,
      yesterday: time => `Omaly, ${time}`,
      dismissError: 'Esory ny fahadisoana',
      readAloudFailed: 'Tsy nahomby ny famakiana mafy',
      preparingAudio: 'Manomana feo...',
      stopReading: 'Ajanony ny famakiana',
      readAloud: 'Vakio mafy',
      editMessage: 'Ovaina ny hafatra',
      expandMessage: 'Hitarina ny hafatra',
      scrollToBottom: 'Midina any ambany indrindra',
      stop: 'Ajanony',
      restorePrevious: 'Avereno ny teboka hitanana teo aloha',
      restoreCheckpoint: 'Avereno ny teboka hitanana',
      restoreFromHere: "Avereno ny teboka hitanana — avereno alefa manomboka amin'ity fangatahana ity",
      restoreTitle: "Haverina amin'ity teboka hitanana ity?",
      restoreBody:
        "Hesorina amin'ny resaka ny zava-drehetra aorian'ity fangatahana ity, ary haverina alefa manomboka eto ny fangatahana.",
      restoreConfirm: 'Avereno & alefaso',
      restoreNext: 'Avereno ny teboka hitanana manaraka',
      goForward: 'Mandroso',
      sendEdited: 'Alefaso ny hafatra novaina',
      attachingFile: 'Mampiaraka...'
    },
    approval: {
      gatewayDisconnected: 'Tsy mifandray ny gateway OpenAmer',
      sendFailed: 'Tsy afaka nalefa ny valiny fanekena',
      run: 'Alefa',
      command: 'Baiko',
      moreOptions: 'Safidy fanekena hafa',
      allowSession: 'Avelao ity sesiôna ity',
      alwaysAllowMenu: 'Avelao lalandava…',
      jumpToApproval: 'Ilaina ny fanekena',
      reject: 'Lavina',
      alwaysTitle: 'Avelao foana ity baiko ity?',
      alwaysDescription: pattern =>
        `Manampy ny lamina “${pattern}” amin’ny lisitry ny zavatra avela maharitra ao aminao ity (~/.openamer/config.yaml). Tsy hanontany intsony i OpenAmer momba ny baiko toy ity — na amin’ity sesiona ity na amin’ny ho avy.`,
      alwaysAllow: 'Avelao foana'
    },
    clarify: {
      notReady: 'Tsy mbola vonona ny fangatahana fanazavana',
      gatewayDisconnected: "Tsy mifandray ny vavahadin'i OpenAmer",
      sendFailed: 'Tsy afaka nandefa valiny fanazavana',
      loadingQuestion: 'Eo am-pakàna ny fanontaniana…',
      other: 'Hafa (soraty ny valinao)',
      placeholder: 'Soraty ny valinao…',
      skip: 'Hatsipy',
      skipped: 'Natsipy',
      continueLabel: 'Tohizo',
      lateAnswer: (question, choice) => `Mikasika: "${question}" — valiko: ${choice}`,
      lateAnswerTip: 'Drafito ity valiny ity ho hafatra manaraka',
      lateAnswerHint:
        'Tsy miandry intsony ity fanontaniana ity. Safidio ny safidy iray hanoratana azy ho hafatra manaraka.'
    }
  },
  skills: {
    tabToolsets: 'Fitaovana',
    tabHub: 'Hijery ny Foibe',
    all: 'Rehetra',
    searchSkills: 'Karohy fahaizana...',
    searchToolsets: 'Karohy fitaovana...',
    refresh: 'Havaozy ny fahaizana',
    refreshing: 'Manavao ny fahaizana',
    loading: 'Mampiditra fahafahana...',
    noSkillsTitle: 'Tsy misy fahaizana hita',
    noSkillsDesc: 'Andramo karoka malalaka kokoa na sokajy hafa.',
    noToolsetsTitle: 'Tsy misy andian-fitaovana hita',
    noToolsetsDesc: 'Andramo fikarohana malalaka kokoa.',
    noDescription: 'Tsy misy fanazavana.',
    configured: 'Efa voarindra',
    needsKeys: 'Mila fanalahidy',
    visionModelHint:
      'Ny fahitana dia mampiasa ny fandrindrana modely fanampiny — ny modely mahay sary no safidina ao, fa tsy isaky ny mpanome eto.',
    visionModelLink: "Safidio ny modely fahitana ao amin'ny Fandrindrana → Modely",
    skillsLoadFailed: 'Tsy nahavita nampiditra ny fahaizana',
    toolsetsRefreshFailed: 'Tsy nahavita nanavao ny andian-fitaovana',
    skillEnabled: 'Fahaizana voavelona',
    skillDisabled: 'Fahaizana voaajanona',
    toolsetEnabled: 'Andian-fitaovana voavelona',
    toolsetDisabled: 'Andian-fitaovana voaajanona',
    sortMostUsed: 'Ampiasaina indrindra',
    sortMostUsedDesc: '↓ Ampiasaina indrindra',
    sortLeastUsedAsc: '↑ Ampiasaina kely indrindra',
    enableAll: 'Velomy rehetra',
    disableAll: 'Ajanony rehetra',
    disableUnused: 'Ajanony tsy ampiasaina',
    bulkNoChange: 'Tsy misy ovaina.',
    provenance: {
      agent: 'Nianatra',
      bundled: 'Tafiditra',
      hub: 'Foibe'
    },
    changesApplyNewSessions: "Ny fanovana dia mihatra amin'ny fivoriana vaovao.",
    skillUpdated: 'Fahaizana nohavaozina',
    edit: 'Hanova',
    archive: 'Arsiva',
    skillArchivedTitle: 'Fahaizana voaarsiva',
    skillArchivedMessage: "Azo averina amin'ny openamer curator restore.",
    hub: {
      searchPlaceholder: 'Karohy ny hub fahaizana',
      search: 'Karohy',
      searching: 'Mikaroka...',
      connectingHubs: "Mampifandray amin'ny hub fahaizana...",
      connectedHubs: 'Hub mifandray:',
      featured: 'Fahaizana voafantina',
      landingHint:
        "Karohy ny hub hivezivezy fahaizana azo apetraka avy amin'ny lisitra ofisialy, GitHub, ary loharano avy amin'ny fiaraha-monina.",
      noResults: "Tsy misy fahaizana mifanaraka hita ao amin'ny hub.",
      installed: 'Efa napetraka',
      install: 'Apetraho',
      installing: 'Mametraka...',
      uninstall: 'Esory',
      uninstalling: 'Manala...',
      updateAll: 'Havaozy ny efa napetraka',
      updating: 'Manavao...',
      preview: 'Topi-maso',
      scan: 'Diniho',
      scanning: 'Mandinika...',
      close: 'Hidio',
      files: 'Rakitra',
      noReadme: 'Tsy manana topi-maso SKILL.md ity fahaizana ity.',
      trust: {
        builtin: 'tranainy',
        trusted: 'azo itokisana',
        community: 'fiaraha-monina'
      },
      verdictSafe: 'Azo antoka',
      verdictCaution: 'Mitandrema',
      verdictDangerous: 'Mampidi-doza',
      policyAllow: 'Azo apetraka',
      policyAsk: "Diniho alohan'ny ampetraha",
      policyBlock: 'Voasakana ny fametrahana noho ny politika',
      noFindings: 'Tsy misy olana ara-piarovana hita.',
      updateStarted: 'Manavao ny fahaizana efa napetraka...',
      actionFailed: 'Tsy nahomby ny hetsika fahaizana',
      actionLog: "Tantaran'ny hetsika",
      loadFailed: 'Tsy afaka nampiditra ny hub fahaizana',
      previewFailed: 'Tsy nahomby ny topi-maso fahaizana',
      scanFailed: 'Tsy nahomby ny fanadinana fiarovana',
      searchFailed: "Tsy nahomby ny fikarohana ao amin'ny hub",
      resultCount: (count, ms) => `Valiny ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Tapitra ny fotoana: ${sources}`,
      findings: count => `Zavatra hita ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `Mametraka ${name}...`,
      uninstallStarted: name => `Manala ${name}...`
    },
    tabSkills: 'Fahaiza-manao',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Fitaovana ${enabled}/${total} navela`,
    configureToolset: label => `Amboary ny ${label}`,
    toggleToolset: label => `Alefaso/vonoy ny fitaovana ${label}`,
    appliesToNewSessions: name => `Mihatra amin'ny fotoam-piasana vaovao ny ${name}.`,
    failedToUpdate: name => `Tsy nohavaozina ny ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Nohavaozina ny ${count} ${count === 1 ? 'item' : 'items'} ho an'ny fotoam-piasana vaovao.`,
    usageCount: count => `nampiasaina ${count}×`,
    emptyNoneFound: noun => `Tsy nahitana ${noun}`,
    emptyNothingMatches: query => `Tsy misy mifanaraka amin'ny “${query}”.`,
    emptyNoneAvailable: noun => `Tsy mbola misy ${noun}.`,
    tabPlugins: 'Plugin',
    searchPlugins: 'Mitady plugins...',
    pluginsCount: n => `${n} fanampiny`,
    pluginsEmptyTitle: 'Tsy nahita plugins',
    pluginsEmptyDesc:
      "Apetraho iray avy amin'ny tahiry Git etsy ambony — mijanona tsy miasa ny plugins agent raha tsy alefa.",
    pluginsNoMatch: "Tsy misy plugin mifanaraka amin'ity fikarohana ity",
    pluginsLoadFailed: 'Tsy afaka naka plugins',
    pluginsInstall: 'Apetraho',
    pluginsInstallOk: name => `Plugin "${name}" napetraka`,
    pluginsInstallFailed: 'Fampidirana tsy nahomby',
    pluginsInstallPlaceholder: 'owner/repo na https://github.com/owner/repo',
    pluginsRescan: 'Miverina hijery',
    pluginsRescanFailed: 'Fijerena indray tsy nahomby',
    pluginsStatusDisabled: 'voatery',
    pluginsStatusEnabled: 'voatomboka',
    pluginsSearchFailed: 'Fikarohana GitHub tsy nahomby',
    pluginsDiscoverAction: query => `Mitady GitHub ho an'ny "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositera misy marika openamer-plugin ho an'ny "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Tsy misy ao amin'ny GitHub ho an'ny "${query}" — mitady fotsiny ireo tahiry mitondra lohateny openamer-plugin, ary voafetra amin'ny fetran'ny fikarohana GitHub tsy voamarika. Apetraho amin'ny owner/repo marina etsy ambony fa tsy izany.`,
    pluginsStatusInactive: 'tsy miasa',
    pluginsToggleFailed: 'Tsy afaka nanova ny sata plugin'
  },
  starmap: {
    title: 'Sary fitadidiana',
    subtitle: (nodes, clusters) => `Fahaiza-manao ${nodes} ao amin'ny sokajy ${clusters}`,
    close: "Akatona ny kisarin'ny fitadidiana",
    refresh: 'Havaozy',
    memory: 'Fitadidiana',
    filterAll: 'Rehetra',
    filterUsed: 'Nampiasaina',
    filterLearned: 'Nianarana',
    viewGraph: 'Kisary',
    loadFailed: "Tsy afaka nampiditra ny kisarin'ny fitadidiana",
    loading: 'Mampiditra…',
    emptyTitle: 'Tsy mbola nisy nianarana',
    emptyDesc: "Rehefa mamorona fahaiza-manao sy fitadidiana ho an'ny asanao ny OpenAmer, dia miseho eto izy ireo.",
    share: 'Zarao ny sarintany',
    shareHint:
      'Adikao ny kaody hizarana ity sarintany ity, na apetaho ny kaody iray hampidirana azy. Ny firafitra ihany no ao anatiny, fa tsy ny lahatsoratry ny fitadidianao na ny fahaiza-manaonao.',
    shareTitle: 'Manafatra / manondrana sarintany',
    sharePlaceholder: "Apetaho ny kaodin'ny sarintany…",
    copy: "Adikao ny kaodin'ny sarintany",
    copied: 'Vo adika!',
    importMap: 'Manafatra sarintany',
    importBtn: 'Ampidiro',
    importEmpty: "Apetaho ny kaodin'ny sarintany hampidirana azy.",
    importSuccess: nodes => `Nampidirina ny sarintany misy ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'sarintany nafarana',
    resetToMine: "Miverina amin'ny sarintaniko"
  },
  cron: {
    editTitle: 'Ovaina ny asa cron',
    createTitle: 'Asa cron vaovao',
    editDesc:
      "Havaozina ny fandaharam-potoana, ny baiko, na ny toerana andefasana. Mihatra amin'ny famoahana manaraka ny fanovana.",
    createDesc:
      'Fandaharo mandeha ho azy ny baiko. Ampiasao ny syntax cron na andian-teny voajanahary toy ny "isaky ny 15 minitra".',
    nameLabel: 'Anarana',
    namePlaceholder: 'Famintinana maraina',
    promptLabel: 'Baiko',
    promptPlaceholder: "Fintino ny thread Slack tsy voavakiko ary alefaso amin'ny mailaka ny 5 ambony...",
    frequencyLabel: 'Fahita matetika',
    deliverLabel: "Alefa any amin'ny",
    deliverNeedsHomeChannel: 'safidio aloha ny fantsona fototra',
    modelLabel: 'Modely',
    modelDefault: 'Mahazatra (modely maneran-tany)',
    customScheduleLabel: 'Fandaharam-potoana manokana',
    customPlaceholder: "0 9 * * * na andro fiasana amin'ny 9 maraina",
    customHint: 'Fiteny cron, na andian-teny toy ny "isaky ny ora" na "andro fiasana amin\'ny 9 maraina".',
    optional: 'Tsy voatery',
    promptRequired: 'Ilaina ny baiko.',
    promptScheduleRequired: 'Ilaina ny baiko sy ny fandaharam-potoana.',
    scheduleRequired: 'Ilaina ny fandaharam-potoana.',
    scriptOnlyEditHint: 'Asa script ihany (tsy misy baiko AI). ID asa:',
    saveChanges: 'Tehirizo ny fanovana',
    createAction: 'Hamorona cron',
    tabs: {
      jobs: 'Asa',
      blueprints: 'Drafitra'
    },
    blueprints: {
      tab: 'Drafitra',
      startFrom: "Manomboka amin'ny",
      custom: 'Manokana',
      subtitle: 'Fandaharana mandeha ho azy efa vonona',
      dialogDesc: 'Fenoy ny antsipiriany ary fandaharo izany.',
      scheduleIt: 'Fandaharo izany',
      scheduling: 'Mandahatra...',
      scheduled: 'Voafandahatra ny drafitra',
      loading: 'Mampiditra drafitra...',
      failedLoad: 'Tsy afaka nampiditra drafitra',
      emptyTitle: 'Tsy misy drafitra azo ampiasaina',
      emptyDesc: "Tsy misy drafitra fandaharana mandeha ho azy azo ampiasaina amin'ity backend ity."
    },
    close: 'Akatona ny fandaharam-potoana',
    title: 'Asa voalahatra',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Hikaroka asa voalahatra...',
    loading: 'Mampiditra asa voalahatra...',
    states: {
      enabled: 'navela',
      scheduled: 'voalahatra',
      running: 'mandeha',
      paused: 'naato',
      disabled: 'nofoanana',
      error: 'hadisoana',
      completed: 'vita'
    },
    deliveryLabels: {
      local: 'Ity solosaina ity',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mailaka'
    },
    scheduleLabels: {
      daily: "Isan'andro",
      weekdays: 'Andro fiasana',
      weekly: 'Isan-kerinandro',
      monthly: 'Isam-bolana',
      hourly: "Isan'ora",
      'every-15-minutes': 'Isaky ny 15 minitra',
      custom: 'Namboarina manokana'
    },
    scheduleHints: {
      daily: "Isan'andro amin'ny 9:00 maraina",
      weekdays: "Alatsinainy hatramin'ny Zoma amin'ny 9:00 maraina",
      weekly: "Isaky ny Alatsinainy amin'ny 9:00 maraina",
      monthly: "Ny andro voalohany isam-bolana amin'ny 9:00 maraina",
      hourly: "Isaky ny fiandohan'ny ora",
      'every-15-minutes': 'Isaky ny 15 minitra',
      custom: 'Fitsipi-panoratana Cron na fiteny mahazatra'
    },
    days: {
      '0': 'Alahady',
      '1': 'Alatsinainy',
      '2': 'Talata',
      '3': 'Alarobia',
      '4': 'Alakamisy',
      '5': 'Zoma',
      '6': 'Asabotsy',
      '7': 'Alahady'
    },
    dayFallback: value => `andro ${value}`,
    everyDayAt: time => `Isan'andro amin'ny ${time}`,
    weekdaysAt: time => `Andro fiasana amin'ny ${time}`,
    everyDayOfWeekAt: (day, time) => `Isaky ny ${day} amin'ny ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Isam-bolana amin'ny andro ${dayOfMonth} amin'ny ${time}`,
    topOfHour: "Isaky ny fiandohan'ny ora",
    everyHourAt: minute => `Isan'ora amin'ny :${minute}`,
    newCron: 'Fandaharam-potoana vaovao',
    emptyDescNew:
      "Mamorona fandaharam-potoana amin'ny fanehoan-kevitra amin'ny cron. OpenAmer dia hampandeha azy ary hanome vokatra amin'ny toerana voafidy.",
    emptyDescSearch: 'Andramo fikarohana malalaka kokoa.',
    emptyTitleNew: 'Tsy mbola misy asa voatondro',
    emptyTitleSearch: 'Tsy misy mifanaraka',
    last: 'Farany:',
    next: 'Manaraka:',
    noRuns: 'Tsy mbola nisy fandehanana',
    manage: 'Mifehy',
    showRuns: 'Asehoy fandehanana',
    hideRuns: 'Afeno fandehanana',
    runHistory: 'Tantara fandehanana',
    actionsFor: title => `Asa ho an'ny ${title}`,
    actionsTitle: 'Asa cron',
    resume: 'Miverina cron',
    pause: 'Arovy cron',
    resumeTitle: 'Miverina',
    pauseTitle: 'Ajanona',
    triggerNow: 'Manomboka izao',
    edit: 'Ovay cron',
    deleteTitle: 'Esory cron?',
    deleteDescPrefix: 'Hesorina ity ',
    deleteDescSuffix: ' maharitra. Hijanona hiasa avy hatrany.',
    deleting: 'Mamafa...',
    resumed: 'Cron miverina',
    paused: 'Najanona ny cron',
    triggered: 'Nalefa ny cron',
    deleted: 'Voafafa ny cron',
    created: 'Voaforona ny cron',
    updated: 'Nohavaozina ny Cron',
    failedLoad: 'Tsy afaka nampiditra asa Cron',
    failedUpdate: 'Tsy afaka nanavao asa Cron',
    failedTrigger: 'Tsy afaka nandefa asa Cron',
    failedDelete: 'Tsy afaka namafa asa Cron',
    failedSave: 'Tsy afaka nitahiry asa Cron',
    runOk: 'Eny',
    runFailed: 'Tsy nahomby'
  },
  artifacts: {
    search: 'Hikaroka artifacts...',
    refresh: 'Havaozina ny artifacts',
    refreshing: 'Manavao ny artifacts',
    indexing: "Fanondroana ireo artifact farany amin'ny session",
    tabAll: 'Rehetra',
    tabImages: 'Sary',
    tabFiles: 'Rakitra',
    tabLinks: 'Rohy',
    noArtifactsTitle: 'Tsy misy artifact hita',
    noArtifactsDesc: 'Hiseho eto ny sary sy ny rakitra vokatra rehefa mamokatra ny sesiona.',
    failedLoad: 'Tsy nahomby ny fampidirana ny artefacts.',
    openFailed: 'Tsy nahomby ny fanokafana.',
    itemsImage: 'sary',
    itemsLink: 'rohy',
    itemsFile: 'rakitra',
    itemsGeneric: 'zavatra',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} amin'ny ${total}`,
    goToPage: (itemLabel, page) => `Mankanesa amin'ny ${itemLabel} pejy ${page}`,
    colTitleLink: "Lohatenin'ny rohy",
    colTitleFile: 'Anarana',
    colTitleDefault: 'Lohateny / anarana',
    colLocationLink: 'URL',
    colLocationFile: 'Lalana',
    colLocationDefault: 'Toerana',
    colSession: 'Sesiona',
    kindImage: 'sary',
    kindFile: 'rakitra',
    kindLink: 'rohy',
    chat: 'Resaka',
    copyUrl: 'Adikao ny URL',
    copyPath: 'Adikao ny lalana'
  },
  profiles: {
    editSoul: 'Ovay SOUL.md…',
    copySetup: 'Adikao ny fanamboarana',
    copying: 'Mandika...',
    modelLabel: 'Modely',
    skillsLabel: 'Fahaizana',
    notSet: 'Tsy voafaritra',
    soulDesc: "Ny baiko rafitra sy ny toromarika persona tafiditra ao anatin'ity profil ity.",
    soulOptional: 'tsy voatery',
    soulPlaceholderCloned: 'voakopia',
    soulPlaceholderEmpty: 'foana',
    unsavedChanges: 'Fiovana tsy voatahiry',
    loadingSoul: 'Mampiditra SOUL.md...',
    emptySoul: 'SOUL.md foana — manomboha manoratra ny persona...',
    saving: 'Mitahiry...',
    saveSoul: 'Tehirizo SOUL.md',
    deleteTitle: 'Hamafa ny profil?',
    deleteDescPrefix: 'Ho voafafa ity',
    deleteDescMid: 'ary hesorina ny',
    deleteDescSuffix: 'lahatahiry. Tsy azo averina izany.',
    deleting: 'Mamafa...',
    createDesc: 'Ny profil dia tontolo OpenAmer mahaleo tena: misaraka ny fandrindrana, fahaizana, ary SOUL.md.',
    nameLabel: 'Anarana',
    cloneFrom: "Kopia avy amin'ny",
    cloneFromNone: 'Tsy misy (banga)',
    cloneFromDesc: "Mandika ny fandrindrana, fahaizana, ary SOUL.md avy amin'ny profil loharano voafidy.",
    cloneFromDefault: "Kopia avy amin'ny mahazatra",
    cloneFromDefaultDesc: "Adikao ny fandrindrana, fahaizana, ary SOUL.md avy amin'ny profil mahazatrao.",
    nameRequired: 'Ilaina ny anarana.',
    creating: 'Mamorona...',
    createAction: 'Mamorona profil',
    renameTitle: "Hanova anaran'ny profil",
    renameDescPrefix:
      "Ny fanovana anarana dia manavao ny lahatahirin'ny profil sy ny script wrapper rehetra ao amin'ny",
    renameDescSuffix: '.',
    newNameLabel: 'Anarana vaovao',
    renaming: 'Manova anarana...',
    created: 'Voaforona ny profil',
    renamed: 'Novana anarana ny profil',
    deleted: 'Voafafa ny profil',
    setupCopied: 'Voakopia ny baiko fanamboarana',
    soulSaved: 'Voatahiry SOUL.md',
    close: 'Akatona ny mombamomba',
    nameHint:
      "Litera madinika, tarehimarika, tsipi-panohizana ary tsipika ambany. Tsy maintsy manomboka amin'ny litera na tarehimarika.",
    title: 'Mombamomba',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Hikaroka mombamomba...',
    loading: 'Mampiditra mombamomba...',
    newProfile: 'Mombamomba vaovao',
    allProfiles: 'Ny mombamomba rehetra',
    showAllProfiles: 'Asehoy ny mombamomba rehetra',
    switchToProfile: name => `Hifindra amin'ny ${name}`,
    manageProfiles: 'Hitantana mombamomba…',
    actionsFor: name => `Hetsika ho an'ny ${name}`,
    color: 'Loko…',
    colorFor: name => `Loko ho an'ny ${name}`,
    setColor: color => `Farito ny loko ${color}`,
    autoColor: 'Mandeha ho azy',
    noProfiles: 'Tsy mbola misy mombamomba.',
    selectPrompt: 'Misafidiana mombamomba hijerena ny antsipiriany.',
    refresh: 'Havaozy ny mombamomba',
    refreshing: 'Manavao ny mombamomba',
    default: 'mahazatra',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'tontolo',
    defaultBadge: 'Fanaovana mahazatra',
    rename: 'Ovay anarana',
    renameMenu: 'Ovay anarana…',
    soulPlaceholder: mode => `Ny toromarika fototra / toetra ho an'ity mombamomba ity.
Avelao ho foana mba hitazonana ny fanaovana mahazatra ${mode}.`,
    invalidName: hint => `Anarana tsy manankery. ${hint}`,
    failedLoad: 'Tsy voaloa ny mombamomba',
    failedDelete: 'Tsy voafafa ny mombamomba',
    failedCopy: 'Tsy voadika ny baiko fanamboarana',
    failedLoadSoul: 'Tsy voaloa ny SOUL.md',
    failedSaveSoul: 'Tsy voatahiry ny SOUL.md',
    failedCreate: 'Tsy voaforona ny mombamomba',
    failedRename: "Tsy nahomby ny fanovana anaran'ny mombamomba"
  },
  composer: {
    voiceDictation: "Fanoratana amin'ny feo",
    speakReplies: 'Vakio mafy ny valiny',
    stopSpeakingReplies: 'Ajanony ny famakiana mafy ny valiny',
    lookupLoading: 'Mitady…',
    lookupNoMatches: 'Tsy misy mifanaraka.',
    lookupTry: 'Andramo',
    lookupOr: 'na',
    commonCommands: 'Baiko mahazatra',
    hotkeys: 'Fanalahidy haingana',
    helpFooter: 'manokatra ny tontonana feno · ny backspace manakatona',
    commandDescs: {
      '/help': 'lisitra feno ny baiko + fanalahidy haingana',
      '/clear': 'manomboka sesiona vaovao',
      '/resume': 'hanohy sesiona teo aloha',
      '/details': "mifehy ny haavon'ny antsipirian'ny dika",
      '/copy': "adikao ny fifantenana na ny hafatra farany avy amin'ny mpanampy",
      '/quit': "mivoaha amin'ny openamer"
    },
    hotkeyDescs: {
      'composer.mention': 'manondro rakitra, lahatahiry, url, git',
      'composer.slash': 'lisitry ny baiko slash',
      'composer.help': 'ity fanampiana haingana ity (delete hanakatona)',
      'composer.sendNewline': 'alefa · Shift+Enter ho andalana vaovao',
      'composer.sendQueued': 'alefa ny fihodinana manaraka voarindra',
      'keybinds.openPanel': 'ny fanalahidy haingana rehetra',
      'composer.cancel': 'akatona ny varavarankely kely · hanafoana ny fampandehanana',
      'composer.history': 'mifandimby varavarankely kely / tantara'
    },
    attachUrlTitle: 'Ampidiro URL',
    attachUrlDesc: "Haka ny pejy ny OpenAmer ary hampiditra azy ho fanazavana amin'ity fihodinana ity.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Ampidiro ny URL feno, ohatra',
    attach: 'Ampidiro',
    attachmentOnly: 'Fihodinana misy fametahana ihany',
    emptyTurn: 'Fihodinana foana',
    editingInComposer: "Fanovana ao amin'ny sehatra fanoratana",
    editingQueuedInComposer: "Fanovana fihodinana voarindra ao amin'ny sehatra fanoratana",
    queueEdit: 'Ovay',
    queueSendNext: 'Manaraka',
    queueSend: 'Alefa',
    queueDelete: 'Fafao',
    queueResume: 'Hanohy',
    queueResumeTip: "Najanona tamin'ny Stop — tohizo ny fandefasana ny fihodinana voarindra",
    queueStuckTitle: 'Tsy nalefa ny hafatra voarindra',
    message: 'Hafatra',
    wakingProfile: profile => `Mitsangana ${profile}…`,
    placeholderStarting: 'Manomboka OpenAmer...',
    placeholderReconnecting: "Miverina mifandray amin'ny OpenAmer…",
    placeholderFollowUp: 'Alefaso ny fanarahana',
    newSessionPlaceholders: [
      'Inona no amboarintsika?',
      'Omeo asa OpenAmer',
      'Inona no ao an-tsainao?',
      'Lazao ny zavatra ilainao',
      'Inona no tokony hiatrehantsika?',
      'Anontanio na inona na inona',
      "Manomboha amin'ny tanjona"
    ],
    followUpPlaceholders: [
      'Alefaso ny fanohizana',
      'Ampio fanazavana bebe kokoa',
      'Ahitsio ny fangatahana',
      'Inona no manaraka?',
      'Tohizo hatrany',
      'Ataovy lavitra kokoa',
      'Ahitsio na tohizo'
    ],
    startVoice: 'Atombohy ny resaka feo',
    queueMessage: 'Laharo ny hafatra',
    steer: 'Tariho ny fampandehanana ankehitriny',
    stop: 'Ajanony',
    send: 'Alefaso',
    speaking: 'Miteny',
    transcribing: 'Mamadika ho lahatsoratra',
    thinking: 'Mieritreritra',
    muted: 'Voafono',
    listening: 'Mihaino',
    muteMic: 'Fono ny mikraofona',
    unmuteMic: 'Vokafy ny mikraofona',
    stopListening: 'Ajanony ny fihainoana ary alefaso',
    stopShort: 'Ajanony',
    endConversation: 'Farano ny resaka feo',
    endShort: 'Farano',
    stopDictation: 'Ajanony ny fanoratana am-bava',
    transcribingDictation: 'Mandika ny feo voaray',
    queued: count => `${count} Milahatra`,
    queuedPaused: count => `${count} Milahatra — najanona`,
    attachments: count => `${count} rakitra nampidirina${count === 1 ? '' : 's'}`,
    queueStuckBody:
      'Nisy fihodinana tao anaty filaharana tsy nety nalefa imbetsaka. Mbola ao anaty filaharana izy — andramo alefa indray.',
    previewUnavailable: 'Tsy misy fijery mialoha',
    previewLabel: label => `Fijery mialoha ${label}`,
    couldNotPreview: label => `Tsy afaka nijery mialoha ${label}`,
    removeAttachment: label => `Esory ${label}`,
    dictating: 'Miteny',
    preparingAudio: 'Manomana feo',
    speakingResponse: 'Valiny am-peo',
    readingAloud: 'Famakiana mafy',
    themeSuggestions: 'Tolo-kevitra momba ny lohahevitry ny desktop',
    noMatchingThemes: 'Tsy misy lohahevitra mifanaraka.',
    themeTryPre: 'Andramo ',
    themeTryPost: '.',
    attachLabel: 'Ampidiro',
    files: 'Rakitra…',
    folder: 'Petehina…',
    images: 'Sary…',
    pasteImage: 'Apetraho ny sary',
    url: 'URL…',
    promptSnippets: 'Tohy famantarana prompt…',
    tipPre: 'Torohevitra: soraty ',
    tipPost: ' mba hilaza rakitra anaty.',
    snippetsTitle: 'Tohy famantarana prompt',
    snippetsDesc: 'Safidio prompt fanombohana hampiditra ao anaty toerana soratana.',
    dropFiles: 'Ampidiro rakitra',
    dropSession: "Avelao mba hifandray amin'ity resaka ity",
    snippets: {
      codeReview: {
        label: 'Fanadihadiana kodia',
        description:
          'Auditio ny fanovana ankehitriny momba ny famerenebena, ny tranga manodidina tsy nampidirina, ary ny fitsapana tsy misy.',
        text: 'Jereo ity momba ny olana, ny famerenebena, ary ny fitsapana tsy misy.'
      },
      implementationPlan: {
        label: "Tetik'asa fanatanterahana",
        description:
          "Manoratra ny fomba fanatanterahana alohan'ny manohana ny kodia ka ny fahasamihana dia hijanona voafaritra.",
        text: "Ataovy drafitra fanatanterahana fohy alohan'ny fanovana ny kaody."
      },
      explainThis: {
        label: 'Hazavao ity',
        description: "Hazavao tsikelikely ny fiasan'ny kaody voafidy ary asio rohy mankany amin'ny rakitra fototra.",
        text: "Azafady, hazavao ny fomba fiasan'ity ary tondroy ahy ny rakitra fototra."
      }
    },
    promptLab: {
      title: 'Laboratiora prompt',
      description: 'Karohy, jereo araka ny lohahevitra, na tehirizo ny prompt anao manokana.',
      searchPlaceholder: 'Tadiavo ny prompt',
      saved: 'Prompt tehirizana',
      savedEmpty: 'Tsy mbola misy prompt tehirizana',
      topicsTitle: 'Lohahevitra',
      showLess: 'Hatrehano kely',
      showMore: 'Hatrehano betsaka',
      filterAll: 'Rehetra',
      filterCore: 'OpenAmer',
      filterOwn: 'Anako',
      empty: 'Tsy misy prompt mifanaraka',
      emptyHint: 'Safidio lohahevitra hafa na fadio ny karohy.',
      newPrompt: 'Prompt vaovao',
      newPromptTitle: 'Lohateny',
      newPromptBody: 'Text prompt misy [placeholders]',
      savePrompt: 'Tehirizo ny prompt',
      cancelPrompt: 'Hanafoana',
      bookmark: "Manoratra ny prompt amin'ny bookmark",
      unsavePrompt: 'Esory ny bookmark',
      removePrompt: 'Hamafa ny prompt',
      suggestedByCore: "Atolotra an'OpenAmer",
      createdByYou: 'Nataonao',
      insertHint: "amin'ny prompt dia mametraka azy ao amin'ny mpandrafana",
      topics: {
        analyze: 'Tataro',
        ask: 'Fanontaniana',
        assist: 'Mpanampy',
        followUp: 'Fanaraha-maso',
        code: 'Kaody',
        create: 'Hamorona',
        edit: 'Hanitsiana',
        learn: 'Hianatra',
        optimize: 'Hampitao',
        personalize: 'Mameno ny manokana',
        prepare: 'Manomana',
        troubleshoot: 'Mamaly ny olana'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Ampitahao ny famakiana miaraka amin'ny AI sy ny famakiana tanteraka ho an'ny [tanjona]: ny hery, ny toerana tsy hita, ary ny fomba tsara indrindra ho an'ny toe-tsitrapy tsirairay.",
          title: 'Ampitahao ny AI sy ny famakiana tanteraka'
        },
        'compare-options': {
          body: "Lazao ny tombontsoa sy ny fomba ratsy amin'ny [Safidy A] sy [Safidy B] ho an'ny [tetikasa] amin'ny ireo fepetra mitovy, dia asehoy ny iray miaraka amin'ny antony.",
          title: 'Ampitahao ny safidy A sy B'
        },
        'compare-history': {
          body: "Ampitahao ny fomba niasan'ny [tetikasa na fomba] tao anatin'ny [fotoana] ary alao ny lesona mbola ampiharana.",
          title: 'Ampitahao ny fahombiazana teo aloha'
        },
        'summarize-differences': {
          body: "Fintino ao anaty tabilao ny fahasamihana efa manan-danja eo amin'ny [fitaovana 1] sy [fitaovana 2] ho an'ny [tranga fampiasana]: ny fahafahana, ny vidiny, ny fanaintainana, ny loza.",
          title: "Fintino ny fahasamihana eo amin'ny fitaovana"
        },
        'root-cause': {
          body: "Anilizio ny [symptoma] ary saraho ny antony fototra sy ny fiantraikra manan-danja. Ho an'ny tsapana tsirairay, anontanio ny fanamarinana hanafoanana azy.",
          title: 'Saraho ny antony sy ny symptoma'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Ovay ny fino ho fandrefesana'
        },
        'clarify-scope': {
          body: "Alohan'ny hampiharanao ny [dity], anontanio ny dimy fanontaniana ny valiny no tena hanova ny endrika.",
          title: 'Mazava aloha ny fanomanana'
        },
        'challenge-assumptions': {
          body: 'Tanisa ny fiheverana rehetra ataoni ity drafitra ity momba ny [area]. Mariho izay voamarina sy izay tombantombana.',
          title: 'Asehoy ny fiheverana miafina'
        },
        'whats-missing': {
          body: "Inona no tsy ampy eto mba hilazana fa vita ny [goal]? Lazao misaraka ny banga amin'ny porofo, fitsapana, antontan-taratasy ary fikirakirana hadisoana.",
          title: 'Inona no mbola tsy ampy'
        },
        'decision-record': {
          body: "Soraty fanambarana fanapahan-kevitra fohy ho an'ny [decision]: ny toe-javatra, ny safidy nodinihina, ny safidy natao, ny vokany, ary ny mety hamadika izany.",
          title: 'Soraty ny fanambarana fanapahan-kevitra'
        },
        'second-opinion': {
          body: "Miasà toy ny mpandinika mitsikera ny [plan or code]. Aiza ianao no haminavina fa hitsambikina aloha, ary inona no fiarovana mora indrindra amin'izany?",
          title: 'Makà hevitra faharoa'
        },
        'plan-my-day': {
          body: "Alaharo amin'ny fiantraikany ny asa misokatra amin'ity tetikasa ity ary safidio ny telo tokony hataoko anio, miaraka amin'ny antony tsirairay.",
          title: 'Drafito ny androko'
        },
        'summarize-thread': {
          body: 'Fintino ity resadresaka ity: fanapahan-kevitra noraisina, fanontaniana misokatra, ary izay hitranga manaraka. Ataovy latsaky ny 150 teny.',
          title: 'Fintino ity fifampiresahana ity'
        },
        'draft-reply': {
          body: "Drafito valiny ho an'ny [message] amin'ny feoko: fohy, mifototra amin'ny zava-misy, tsy misy fanampiny. Lazao ilay zavatra iray mbola ilaiko aminy.",
          title: 'Drafito valiny'
        },
        checklist: {
          body: "Avadiho ho lisitra voalahatra ny [goal], miaraka amin'ny dingana fanamarinana isaky ny singa, mba tsy hisy zavatra azo lazaina ho vita raha tsy misy porofo.",
          title: 'Avadiho ho lisitra fanamarinana ity'
        },
        'meeting-notes': {
          body: "Avadiho ho asa tokony hatao ireo naoty ireo miaraka amin'ny tompon'andraikitra sy ny dingana manaraka, avy eo lazao izay mbola tsy voafaritra.",
          title: 'Naoty ho asa'
        },
        'resume-work': {
          body: "Vakio ny toe-javatra misy amin'ity tetikasa ity ary lazao mazava izay niatoantsika, izay voamarina, ary ny dingana iray manaraka.",
          title: "Hanohy avy teo amin'izay niatoantsika"
        },
        'find-open-todos': {
          body: "Karohy ao amin'ity tetikasa ity ny TODO, FIXME ary ny lalana kaody tsy vita, dia alaharo amin'ny risika raha avela irery izy ireo.",
          title: 'Tadiavo ny zavatra tsy vita'
        },
        'recap-session': {
          body: "Fintino ny fotoam-piasana farany momba ny [topic]: izay niova teo amin'ny kapila, izay notononina fotsiny, ary izay mbola mila porofo.",
          title: 'Fintino ny fotoam-piasana farany'
        },
        'catch-up-changes': {
          body: "Asehoy ahy izay niova tao amin'ity repo ity hatramin'ny [date or commit] ary saraho ny fiovan'ny fitondran-tena amin'ny fanavaozana sy ny fandrafetana.",
          title: "Hampiditra amin'ny fanovana"
        },
        'restore-context': {
          body: "Avereno ny context-ko ho an'ny [task] avy amin'ny repo sy ny fanamarihana: inona no ataony, ahoana no fitsapanana, ary aiza no matetika manitsana.",
          title: 'Avereno ny context-ko'
        },
        'code-review': {
          body: "Fanaraha-maso ny fanovana ankehitriny ho an'ny regressions, edge case lasa tsy nisy ary tests tsy nisy. Ampio ny valiny araka ny faharetan'ny olana, miaraka amin'ny rakitra sy ny andalana.",
          title: 'Fanaraha-maso ny kaody'
        },
        'implementation-plan': {
          body: "Soraty ny planin'ny fampiharana fohy alohan'ny hanitsiana kaody: rakitra, filaharan'ny fanovana, loza, ary ny fomba hanamarinana ny dingana tsirairay.",
          title: "Planin'ny fampiharana"
        },
        'explain-this': {
          body: "Fanazavana ny fomba fiasan'ity sy asio anao ireo rakitra manan-danja: toerana fidirana, ny filahan'ny angona, ary ny tsy mora hitantarana.",
          title: 'Fanazavana ity kaody ity'
        },
        'write-tests': {
          body: "Soraty ny tests tsy nisy amin'ity fanovana ity, mampitohy ny iray fa tsy mandeha alohan'ny fanamboarana. Alefaso ary asehoy ny valiny.",
          title: 'Soraty ny tests tsy nisy'
        },
        'find-bug': {
          body: "Tadiavo ny antony mahatonga ny [symptom]. Manoratra hipotesy iray isaky ny ora, porofo na rarano amin'ny fan measurements, dia vao ovay ny kaody.",
          title: 'Tadiavo ny bug'
        },
        'tighten-diff': {
          body: 'Ampitsoho ity fanovana ity ho diff kely indrindra maha manaha ny olana. Lisio ny tsy hampidirinao sy ny antony.',
          title: 'Hampitsoha ny diff'
        },
        'scaffold-feature': {
          body: "Amboary ny [feature] manontolo: modely ny angona, toerana fidirana, tests ary antontan-taratasy. Anontanio ny anaran'ny rakitra tsirairay ao am-bo.",
          title: 'Amboary ny feature'
        },
        'write-readme': {
          body: "Soraty ny README ho an'ity tetik'asa ity: inona no ataony, ahoana no ampiasaina, ahoana no hanamarinana ny fiasany, ary ny fetra fantatra.",
          title: 'Soraty ny README'
        },
        'api-endpoint': {
          body: "Ampio ny endpoint ho an'ny [resource]: lalana, fanamarinana, tranga diso ary test isaky ny tranga. Ara ny lojika efa misy.",
          title: 'Ampio ny endpoint'
        },
        'ui-component': {
          body: "Amboary ny [component] amin'ny primitives efa misy: toeja loading, tsy misy, diso ary feno, miaraka amin'ny fampidirana amin'ny lakile.",
          title: 'Amboary ny singa UI'
        },
        'sample-data': {
          body: "Generao ny angona santion manan-k reality ho an'ny [entity]: 20 andalana mampiseho ny edge case tsy maintsy tratran'ny UI.",
          title: 'Generao ny angona santion'
        },
        'rename-across': {
          body: "Renameza [old name] ho [new name] amin'ny toerana rehetra ampiasaina, ka hatramin'ny tests, docs ary config. Asehoy ny lisitra alohan'ny fanovana.",
          title: 'Fanovana anarana manerana ny codebase'
        },
        'extract-function': {
          body: "Esory [block] ho function manana anarana miaraka amin'ny test. Ataovy mitovy ny fomba miasa ary lazaino ny antony mahafinaritra ny anarana.",
          title: 'Fanesorana function'
        },
        'migrate-api': {
          body: "Migrate [call site] ho [new API]. Lisitry ny fomba miasa samihafa ary sakafy tsirairay amin'ny test.",
          title: "Fampidirana amin'ny API vaovao"
        },
        'update-deps': {
          body: "Ampahafantaro [dependency] ho ny version compatibile vaovao indrindra, ataovy ny fanamarinana, ary tataho ny nandratana azy miaraka amin'ny diff nampitsara azy.",
          title: 'Fanampahafantarana ny dependancies'
        },
        'format-pass': {
          body: "Ampiharo ny formatter amin'ny [path] amin'ny commit manokana mba ho mora vakiana ny fanovana tena izy manaraka. Porofoy fa ny diff dia formatage ihany.",
          title: 'Pass formatage ihany'
        },
        'tour-codebase': {
          body: "Omeo ahy ny fitsapana famakiana ny codebase: ny dimy ireo file manazava azy indrindra, amin'ny filahana mety, misy fehezanteny iray isaky.",
          title: 'Fitsapana ny codebase'
        },
        'teach-concept': {
          body: "Ampianaro ahy ny [concept] manomboka amin'ny efa fantatro momba ny [related thing], misy ohatra iray voafohy sy loza iray.",
          title: 'Ampianaro ahy ny concept'
        },
        'trace-dataflow': {
          body: "Suivo ny [value] hatramin'ny toerana hidirany amin'ny sistema ka hatramin'ny toerana tehirizina sy asehona azy. Anontanio ny toerana tsirairay amin'ny anarana ny file sy ny function.",
          title: "Fanaraha-maso ny fiovan'ny angon-drindrina"
        },
        'quiz-me': {
          body: "Fanontaniana ahy momba ny [topic] amin'ny fanontaniana dimy mifarana mafy, dia hazavao ireo tsy hitanako.",
          title: 'Fanontaniana ahy'
        },
        'reading-list': {
          body: "Omeo ahy ny lisitry boky fohy momba ny [topic]: ny loharano voalohany aloha, ary ho an'ny iraky ny valin'ny fanontaniana azy sy ny tsy valiny.",
          title: 'Fanomanana lisitry boky vakiana'
        },
        'profile-hotpath': {
          body: "Manoratra profil ny [path or function] ary anontanio ny telo costs lehibe misy isa. Aza manova na inona na inona hatramin'ny averina atao ny fan measurements.",
          title: 'Manoratra profil ny lalana mafana'
        },
        'reduce-tokens': {
          body: "Hampitoha ny token cost ny [prompt or request] amin'ny half tsy very ny ireo faritra miova ny valiny. Asehoy ny taloha sy ny aorian'ny.",
          title: 'Hampitohana ny token cost'
        },
        'cache-plan': {
          body: "Designed ny cache ho an'ny [call]: ny key, ny invalidation, ny loza ho latsaka ny angon-drindrina ary ny test porofoy fa tsy mety misy read latsaka.",
          title: 'Manampy cache'
        },
        'query-tuning': {
          body: 'Ampio [query] haingana kokoa ary asehoy ny plan aloha sy aoriany. Raha tsy miova ny plan, lazao izany ary mijoro.',
          title: 'Amboary ny query'
        },
        'bundle-size': {
          body: "Fanazavana ny nahatonga [bundle] hivoatra hatramin'ny [size] ary esory izany nefa tsy miova ny fomba fiasana. Porofo ny fahasamihana ny haben'ny.",
          title: 'Ampitso ny bundle'
        },
        'set-tone': {
          body: "Manomboka izao, valio amin'ny [tone, ohatra: mafy fohy]. Ny code sy ny commits nohitana amin'ny teny anglisy.",
          title: 'Apetra ny fomba fiteny'
        },
        'set-format': {
          body: 'Valio ny valiny aloha, dia tsy mihoatra ny telo ny andalana fanampiana. Tsy misy fampidirana, tsy misy famintinana aoriany.',
          title: 'Apetra ny endrika famaliana'
        },
        'define-boundaries': {
          body: "Tadidio ireo fitsipika ireo ho an'ity tetik'asa ity: mandrakariva [atao izany], mihitsy [azao izany]. Ampiharo izany nefa tsy manontany intsony.",
          title: 'Faritra ny atao sy tsy atao'
        },
        'remember-context': {
          body: "Tehirizo izany ho toy ny tontolon-dalana maharitra: [zava-dehibe]. Ampiasao amin'ny sesa manaraka nefa tsy manontany.",
          title: 'Tadidio ity tontolon-dalana ity'
        },
        'explain-my-style': {
          body: "Readio ny hafatra farany atolotro ary describio ny fomba fiasako amin'ny dimy teboka, dia lazao amiko ny tokony ho ovaina hanaraka izany.",
          title: 'Readio ny fomba fiainako'
        },
        'release-checklist': {
          body: "Soraty ny lisitry ny fandefasana ho an'ny [version]: ny voamarina, ny alefa, ny an announcement, ary ny fanombohan'ny rollback.",
          title: 'Lisitry ny fandefasana'
        },
        'migration-plan': {
          body: "Soraty ny plan migadra ho an'ny [fiovana]: ny filaharana ny dingana, izay azo atao indrofa tsy mananery, ary ny fomba hanamarana ny dingana tsirairay.",
          title: 'Plan migadra'
        },
        'test-plan': {
          body: "Soraty ny plan fitsapana ho an'ny [feature]: ny tranga manan-danja, test iray isaky ny iray, ary izay soratianao voalohany.",
          title: 'Plan fitsapana'
        },
        'risk-register': {
          body: "Lisitry ny loza manan'ny [plan] miaraka amin'ny fahafahana, ny fiantraikan'ny, ary ny famantarana haingana mora indrindra ho an'ny tsirairay.",
          title: 'Lisitry ny loza'
        },
        'rollback-plan': {
          body: "Soraty ny plan rollback ho an'ny [fiovana]: ny dingana marina miverina, ny angona tsy maintsy voatahiry, ary ny fomba hanaporofana fa nahomby ny rollback.",
          title: 'Plan rollback'
        },
        'debug-repro': {
          body: "Baina reproduction aminy ho an'ny [bug] ho an'ny hoavy. Tsy mivantaka fix ho an'ny reproduction aminy ho an'ny hoavy.",
          title: 'Baina reproduction'
        },
        'read-stacktrace': {
          body: "Miala ho an'ny trace stack, nomina premier frame ho an'ny hoavy, ary momba ho an'ny etat hoavy ho an'ny fandrosoana ho an'ny fandrosoana ho.",
          title: "Miala ho an'ny trace stack"
        },
        'flaky-test': {
          body: "Mety ho an'ny test flaky: ho an'ny timing, ho an'ny state partahao aminy ho an'ny environment? Momba ho an'ny evidances, tsy hita fixa ho an'ny ka.",
          title: 'Mifehy fitsapana tsy azo antoka'
        },
        'env-diff': {
          body: "Mety ho an'ny envirina ho an'ny [thing] manam-poilala ho an'ny hoavy ho an'ny ho an'ny hoavy: versions, paths, env vars, permissions.",
          title: "Mifanohitra amin'ny tontolo iainana"
        },
        'recover-state': {
          body: "Etat ho an'ny hoavy: [symptom]. Mety ho an'ny ho an'ny ho an'ny hoavy, momba ho an'ny ho an'ny ho an'ny hoavy, back it up, tsy hita repair ho an'ny ho an'ny ho an'ny hoavy ho an'ny ho an'ny hoavy ho an'ny ho an'ny hoavy.",
          title: 'Mamerina toe-javatra simba'
        }
      }
    }
  },
  modelPicker: {
    noAuthenticatedProviders: 'Tsy misy mpamatsy voamarina.',
    proNeedsSubscription: 'Modely Pro dia mila famandrihana OpenAmer voaloa.',
    free: 'Maimaim-poana',
    freeTier: 'Sosona maimaim-poana',
    priceTitle: "Vidin'ny fampidirana / famoahana isaky ny tapitrisa tokena",
    wasPrice: 'taloha',
    title: 'Ovay ny modely',
    current: 'izao: ',
    unknown: '(tsy fantatra)',
    search: 'Sivano ny mpamatsy sy ny modely...',
    noModels: 'Tsy misy modely hita.',
    addProvider: 'Ampio mpamatsy',
    loadFailed: 'Tsy afaka nampiditra ny modely',
    pro: 'Matihanina'
  },
  modelVisibility: {
    title: 'Modely',
    search: 'Hikaroka modely',
    noAuthenticatedProviders: 'Tsy misy mpamatsy voamarina.',
    addProvider: 'Hanampy mpamatsy…'
  },
  shell: {
    windowControls: 'Fifehezana varavarankely',
    paneControls: 'Fifehezana panela',
    appControls: 'Fifehezana fampiharana',
    modelMenu: {
      search: 'Hikaroka modely',
      noModels: 'Tsy misy modely hita',
      editModels: 'Hanova modely…',
      refreshModels: 'Havaozina modely',
      fast: 'Haingana'
    },
    modelOptions: {
      noOptions: "Tsy misy safidy amin'ity modely ity",
      options: 'Safidy',
      thinking: 'Mieritreritra',
      fast: 'Haingana',
      effort: 'Ezaka',
      minimal: 'Kely indrindra',
      low: 'Ambany',
      medium: 'Antonony',
      high: 'Ambony',
      xhigh: 'Ambony be',
      max: 'Fara-tampony',
      ultra: 'Mihoatra',
      updateFailed: "Tsy nahomby ny fanavaozana safidin'ny modely",
      fastFailed: 'Tsy nahomby ny fanavaozana fomba haingana'
    },
    gatewayMenu: {
      gateway: 'Vavahady',
      connected: 'Mifandray',
      connecting: 'Mampifandray',
      offline: 'Tsy an-tserasera',
      inferenceReady: 'Vonona ny fanatsoahana',
      inferenceNotReady: 'Tsy vonona ny fanatsoahana',
      checkingInference: 'Manamarina fanatsoahana',
      disconnected: 'Tsy mifandray',
      openSystem: 'Sokafy ny tabilao system',
      connection: label => `Fifandraisana: ${label}`,
      recentActivity: 'Hetsika vao haingana',
      viewAllLogs: 'Hijery ny log rehetra →',
      messagingPlatforms: 'Sehatra fandefasana hafatra'
    },
    approvalMode: {
      title: 'Fomba fankatoavana',
      ariaLabel: mode => `Fomba fankatoavana: ${mode}`,
      manual: 'Tananana',
      manualDescription: "Manontany aloha alohan'ny hetsika mila fankatoavana",
      smart: 'Marani-tsaina',
      smartDescription: 'Manomboka ho azy ny hetsika ary manontany rehefa ilaina',
      off: 'Vonoina',
      offDescription: 'Alefaso tsy misy fangatahana fankatoavana'
    },
    statusbar: {
      unknown: 'tsy fantatra',
      restart: 'avereno',
      update: 'havaozy',
      updateInProgress: 'Eo am-panavaozana',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} ao aoriana ${branch}`,
      desktopVersion: version => `OpenAmer Birao v${version}`,
      backendVersion: version => `Fototra v${version}`,
      clientLabel: version => `Mpanjifa v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Lavitra: ${host}`,
      connectionCloud: host => `Rahona: ${host}`,
      connectionCloudTooltip: host => `Mifandray amin'ny OpenAmer Cloud ao amin'ny ${host} · kitiho mba hitantanana`,
      connectionSshTooltip: host => `Mifandray amin'ny alalan'ny SSH amin'ny ${host} · kitiho mba hitantanana`,
      connectionRemoteTooltip: host => `Mifandray amin'ny backend remote ${host} · kitiho mba hitantanana`,
      backendLabel: version => `fototra v${version}`,
      commit: sha => `fandraketana ${sha}`,
      branch: branch => `sampana ${branch}`,
      closeCommandCenter: 'Hakatona ny Command Center',
      openCommandCenter: 'Sokafy ny Command Center',
      showTerminal: 'Asehoy ny terminal',
      hideTerminal: 'Afeno ny terminaly',
      gateway: 'Vavahady',
      gatewayReady: 'vonona',
      gatewayNeedsSetup: 'mila fanamboarana',
      gatewayChecking: 'manamarina',
      gatewayConnecting: 'mifandray',
      gatewayOffline: 'tsy an-tserasera',
      gatewayRestarting: 'Miverina indray…',
      gatewayTitle: "Sataon'ny vavahady famintinana OpenAmer",
      agents: 'Mpandraharaha',
      closeAgents: 'Hidio ny mpandraharaha',
      openAgents: 'Sokafy ny mpandraharaha',
      subagents: count => `${count} mpandraharaha kely${count === 1 ? '' : 's'}`,
      failed: count => `${count} tsy nahomby`,
      running: count => `${count} mandeha`,
      cron: 'Fandaharam-potoana',
      openCron: 'Sokafy ny asa fandaharam-potoana',
      webhooks: 'Fandrika web',
      openWebhooks: 'Sokafy ny fandrika web',
      starmap: "Grafin'ny fitadidiana",
      openStarmap: "Sokafy ny grafin'ny fitadidiana",
      turnRunning: 'Mandeha',
      currentTurnElapsed: "Fotoana lany amin'ity fihodinana ity",
      contextUsage: 'Fampiasana ny tontolon-kevitra',
      contextUsagePanel: {
        categories: {
          conversation: 'Resadresaka',
          mcp: 'MCP',
          memory: 'Fitadidiana',
          rules: 'Fitsipika',
          skills: 'Fahaizana',
          subagent_definitions: 'Famaritana ny mpanampy',
          system_prompt: 'Baiko rafitra',
          tool_definitions: 'Famaritana fitaovana'
        },
        empty: 'Tsy mbola misy angona contexte',
        loading: 'Mampiditra ny fizarana…',
        percentFull: percent => `${percent}% Feno`,
        title: 'Fampiasana contexte',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Sokafy ny fizarana fampiasana contexte',
      session: 'Fotoam-piasana',
      runtimeSessionElapsed: 'Efa lasa ny fotoam-piasana runtime',
      yoloOn:
        'YOLO mandeha — manome alalana ho azy ny baiko mampidi-doza. Tsindrio raha hamono. Shift+tsindrio dia mamadika azy manerana ny rafitra.',
      yoloOff:
        'YOLO maty — tsindrio raha hanome alalana ho azy ny baiko mampidi-doza. Shift+tsindrio dia mamadika azy manerana ny rafitra.',
      modelNone: 'tsy misy',
      noModel: 'Tsy misy modely',
      switchModel: 'Ovay modely',
      openModelPicker: 'Sokafy ny mpifidy modely',
      modelPinned: "Voapininao; ny resaka vaovao dia mampiasa ity fa tsy ny mahazatra ao amin'ny Fandrindrana",
      modelTitle: (provider, model) => `Modely · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  zones: {
    hideHeader: 'Afenoy ny lohateny',
    minimize: 'Ahena',
    restore: 'Avereno',
    closeRunningTitle: 'Hidio ny tabila mandeha?',
    closeRunningBody:
      "Mbola mandeha ity resaka ity (na miandry ny fampidiranao). Ny fanidiana ny tabila dia manafina azy — mitazona ny fandrosoany ny fivoriana ary azo sokafana indray avy amin'ny sisin-dàlana.",
    closeRunningConfirm: 'Hidio ny tabila',
    closeOthers: 'Hidio ny hafa',
    closeToRight: 'Hidio ny eo ankavanana',
    closeAll: 'Hidio daholo',
    newSessionTab: 'Tabila fivoriana vaovao',
    dirUp: 'ambony',
    dirDown: 'ambany',
    dirLeft: 'ankavia',
    dirRight: 'ankavanana',
    pluginDisabledBody: "Avereno velona ao amin'ny Fandrindrana → Plugin izy mba hiverenan'ny panela.",
    editTitle: 'Fandaminana',
    editHint:
      "Misafidiana fandaminana, na tarito ny panela eo anelanelan'ny faritra. Tsindrio havanana ny faritra iray mba hizara.",
    reset: 'Avereno',
    templates: 'Modely',
    custom: 'Manokana',
    newGridLayout: 'Fandaminana grid vaovao',
    saveCurrentAs: 'Tehirizo ho templà ny fandaminana ankehitriny',
    nameLayoutPlaceholder: 'Asio anarana ity fandaminana ity…',
    zoneEditorTitle: 'Mpandamina faritra',
    editorHintPre: 'tsindrio hizara ·',
    editorHintPost:
      'mamadika ny tsipika · tarito manerana ny faritra hampifangaro · tarito ny sisiny iraisana hanovana habe',
    templateColumns: 'Tsanganana',
    templateRows: 'Andalana',
    templatePriority: 'Laharam-pahamehana',
    saveApply: 'Tehirizo & ampiharo',
    notExpressible:
      "mifamatotra (pinwheel) ity fandaminana ity — tsy azo aseho amin'ny fizarana mifanongoa izany amin'izao",
    showHeader: 'Asehoy ny loha',
    split: dir => `Zarao ${dir}`,
    move: dir => `Afindra ${dir}`,
    pluginDisabled: pluginId => `Novonoina ny plugin "${pluginId}"`,
    missingPane: paneId => `tsy hita ny takelaka: ${paneId}`,
    deletePreset: name => `Fafao ${name}`,
    templateGrid: 'Rafitra',
    zoneTag: index => `faritra ${index}`,
    mergeZones: count => `Atambaro ny faritra ${count}`,
    customZoneName: count => `Faritra ${count} manokana`,
    layoutNamePlaceholder: fallback => `Anaran'ny layout (${fallback})`,
    zoneCount: count => `Faritra ${count}`
  },
  preview: {
    discardReload: 'Ario & avereno',
    console: {
      deselect: "Esory amin'ny safidy ny singa",
      select: 'Fidio ny singa',
      copyFailed: 'Tsy afaka nandika ny vokatra console',
      copyEntry: 'Adikao ity singa ity',
      sendEntry: "Alefaso amin'ny chat ity singa ity",
      resize: "Ovay ny haben'ny console fijery mialoha",
      title: 'Console fijery mialoha',
      sendToChat: "Alefaso amin'ny chat",
      copySelected: "Adikao ao amin'ny clipboard ny voafidy",
      copyAll: "Adikao ao amin'ny clipboard ny rehetra",
      copy: 'Adikao',
      clear: 'Fafao',
      empty: 'Tsy mbola misy hafatra console.',
      promptHeader: 'Console fijery mialoha:',
      sentTitle: "Nalefa tamin'ny chat",
      messages: count => `Hafatra ao amin'ny console ${count}`,
      selected: count => `${count} voafidy`,
      sentMessage: count =>
        `Ny ${count} fidirana log ${count === 1 ? 'y' : 'ies'} dia nampidirina tao amin'ny mpamorona.`
    },
    web: {
      appFailedToBoot: "Tsy nahomby ny fanombohan'ny app fijery mialoha",
      serverNotFound: 'Tsy hita ny server',
      failedToLoad: 'Tsy nahomby ny famenoana ny fijery mialoha',
      tryAgain: 'Andramo indray',
      restarting: 'Mamerina manomboka OpenAmer...',
      askRestart: 'Angataho i OpenAmer hamerina hanomboka ny server',
      restartingTitle: 'Mamerina manomboka ny server fijery mialoha',
      restartingMessage: 'Miasa ao ambadika i OpenAmer. Jereo ny console fijery mialoha hahita ny fandrosoana.',
      restartFailed: 'Tsy nahomby ny famerenana hanomboka ny server',
      hideConsole: 'Afeno ny console fijery mialoha',
      showConsole: 'Asehoy ny console fijery mialoha',
      hideDevTools: 'Afeno ny DevTools fijery mialoha',
      openDevTools: 'Sokafy ny DevTools fijery mialoha',
      unknownError: 'hadisoana tsy fantatra',
      restartedTitle: 'Voaverina nanomboka ny server fijery mialoha',
      reloadingNow: 'Avereno izao ny fijery mialoha.',
      restartFailedTitle: 'Tsy nahomby ny famerenana hanomboka ny fijery mialoha',
      restartFailedMessage: 'Tsy afaka namerina nanomboka ny server i OpenAmer.',
      stillWorking:
        "Mbola miasa i OpenAmer, saingy tsy mbola tonga ny valin'ny famerenana hanomboka. Mety ho mandeha ao amin'ny foreground ny baiko server.",
      workspaceReloading: 'Niova ny workspace, averina ny fijery mialoha',
      moduleMimeDescription:
        "Ny script modules dia aroso amin'ny karazana MIME diso. Matetika midika izany fa misy server rakitra static manolotra app Vite/React fa tsy ny dev server an'ny tetikasa.",
      unreachableDescription: 'Tsy afaka tongavina ny pejy fijery mialoha.',
      fallbackTitle: 'Fijery mialoha',
      lookingRestart: taskId => `Mitady server santionany hamerenana ny OpenAmer (${taskId})`,
      startRestartFailed: message => `Tsy afaka nanomboka ny famerenana ny server: ${message}`,
      finishedRestarting: message =>
        `Vita ny famerenana ny server santionany an'ny OpenAmer${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Tsy nahomby ny famerenana ny server: ${message}`,
      fileChanged: url => `Niova ny rakitra, mamerina ny santionany: ${url}`,
      filesChanged: (count, url) => `${count} fiovan'ny rakitra, mamerina ny fijery mialoha: ${url}`,
      watchFailed: message => `Tsy afaka nanara-maso ny rakitra santionany: ${message}`,
      loadFailedConsole: (code, message) => `Tsy nahomby ny famandrihana${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Sokafy ${url}`
    },
    tab: 'Topi-maso',
    closeTab: label => `Hidio ${label}`,
    closeOthers: 'Hidio ny hafa',
    closeToRight: 'Hidio ny eo ankavanana',
    closeAll: 'Hidio daholo',
    closePane: 'Hidio ny faritra topi-maso',
    loading: 'Mampiditra topi-maso',
    unavailable: 'Tsy azo ny topi-maso',
    opening: 'Manokatra...',
    hide: 'Afenina',
    openPreview: 'Sokafy ny santionany',
    openInBrowser: "Sokafy ao amin'ny browser",
    linkHint: "⌘/Ctrl-click ho an'ny takelaka santionany",
    sourceLineTitle: "Kitiho hisafidianana · shift-click hanitarana · tariho mankany amin'ny mpanoratra",
    source: "LOVAN'NY",
    renderedPreview: 'SANTIONANY',
    diff: 'FIVERAVANA',
    unknownSize: 'tsy fantatra ny habeny',
    binaryTitle: 'Toa rakitra binary ity',
    binaryBody: label => `Mety hisy lahatsoratra tsy azo vakiana ny santionan'ny ${label}.`,
    largeTitle: 'Lehibe ity rakitra ity',
    largeBody: (label, size) => `${label} dia ${size}. Ny OpenAmer dia hiseho ny 512 KB voalohany ihany.`,
    previewAnyway: 'Sokafy ihany ny santionany',
    truncated: 'Mampiseho ny 512 KB voalohany.',
    noInlineTitle: 'Tsy misy santionany mivantana',
    noInlineBody: mimeType => `Ny ${mimeType || 'This file type'} dia mbola azo ampiarahina ho fanazavana.`,
    edit: 'Ovaina',
    editing: 'Manova',
    unsavedChanges: 'Fiovana tsy voatahiry',
    saveFailed: message => `Tsy afaka mitahiry: ${message}`,
    diskChangedTitle: "Niova ny rakitra ao amin'ny kapila",
    diskChangedBody:
      "Niova ity rakitra ity nanomboka tamin'ny nanokafanao azy. Soloy ny dikan-teninao, sa fafao ny fanovana nataonao ary avereno alefa?",
    overwrite: 'Soloy'
  },
  common: {
    apply: 'Ampiasa',
    back: 'Miverina',
    save: 'Tafa',
    saving: 'Mitafa…',
    cancel: 'Hanafoana',
    change: 'Ova',
    choose: 'Mifidy',
    clear: 'Fafana',
    close: 'Sira',
    collapse: 'Fohy',
    confirm: 'Manaiky',
    connect: 'Mifandray',
    connecting: 'Mifandray…',
    continue: 'Andeha',
    copied: 'Voky',
    copy: 'Voky',
    copyFailed: 'Voky tsy nahomby',
    delete: 'Fafana',
    docs: 'Rakibolana',
    done: 'Vita',
    error: 'Diso',
    expand: 'Lavitra',
    failed: 'Tsy nahomby',
    formatJson: 'Amboary ho JSON',
    free: 'Malalaka',
    loading: 'Mampiditra…',
    notSet: 'Tsy voatahiry',
    refresh: 'Fanavaozana',
    remove: 'Alaivo',
    replace: 'Solovana',
    retry: 'Mamerina',
    run: 'Andeha',
    send: 'Alefa',
    set: 'Famaritana',
    skip: 'Mandeha',
    update: 'Fanavaozana',
    tryHint: term => `Matiky “${term}”`,
    on: 'Velona',
    off: 'Vono'
  },
  fileMenu: {
    revealFinder: "Fantarana amin'ny Finder",
    revealExplorer: "Hamakafaka amin'ny File Explorer",
    revealFileManager: 'Bukana ny Folder Mifandraika',
    revealInSidebar: "Hamakafaka amin'ny filetree",
    copyPath: 'Dikao ny Lalana',
    copyRelativePath: 'Dikao ny Lalana Relatyv',
    rename: 'Aloha anarana…',
    delete: 'Fafao',
    renameTitle: 'Aloha anarana',
    renameLabel: 'Anarana vaovao',
    deleteTitle: name => `Fafana ${name}?`,
    deleteBody: "Hodina amin'ny Trash — azonao atao ny hanamboatra azy avy any.",
    pathCopied: 'Lalana voadika'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software active — display remote voahita (${reason}). GPU acceleration voafafy mba tsy hisy flickering.`
  },
  agents: {
    close: 'Akatona ireo mpanampy',
    title: "Hazon'ny famoronana",
    subtitle: "Hetsiky ny mpanampy zana-masoivoho mivantana amin'ity fihodinana ity.",
    emptyTitle: 'Tsy misy zana-masoivoho miasa mivantana',
    emptyDesc: "Rehefa mizara asa ny fihodinana iray, dia miseho eto mivantana ny fandrosoan'ny zana-masoivoho.",
    running: 'Mandeha',
    failed: 'Tsy nahomby',
    done: 'Vita',
    streaming: 'Mampita mivantana',
    files: 'Rakitra',
    moreFiles: count => `+${count} rakitra hafa`,
    delegation: index => `Fanendrena asa ${index}`,
    workers: count => `Mpiasa ${count}`,
    workersActive: count => `${count} miasa`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} mavitrika`,
    failedCount: count => `${count} tsy nahomby`,
    toolsCount: count => `Fitaovana ${count}`,
    filesCount: count => `Rakitra ${count}`,
    updatedAgo: age => `Nohavaozina ${age}`,
    ageNow: 'izao',
    ageSeconds: seconds => `${seconds} segondra lasa`,
    ageMinutes: minutes => `${minutes} minitra lasa`,
    ageHours: hours => `${hours} ora lasa`,
    ageDays: days => `${days} andro lasa`,
    durationSeconds: seconds => `${seconds} segondra`,
    durationMinutes: (minutes, seconds) => `${minutes} min ${seconds} seg`,
    tokens: value => `${value} singa`
  },
  webhooks: {
    search: 'Hikaroka webhook...',
    loading: 'Mampiditra webhook...',
    loadFailed: 'Tsy tafiditra ny webhook',
    subscriptions: (count: number) => `Famandrihana (${count})`,
    hint: 'Mihatra avy hatrany ny fanovana famandrihana rehefa mandeha ny mpandray. Mandà ny hetsika miditra ny famandrihana tsy navitrika.',
    empty: 'Tsy mbola misy famandrihana webhook.',
    disabledTitle: 'Tsy navitrika ny mpandray webhook',
    disabledBody:
      "Manana sehatra vavahady manokana ny webhook. Alefaso eto izy ireo handraisana hetsika HTTP miditra; ilaina ihany ny fantsona fifampiresahana rehefa mandefa any amin'ny Telegram, Discord, Slack, na fantsona hafa ny famandrihana.",
    enable: 'Hampandeha webhook',
    enabling: 'Mampandeha...',
    enabled: (name: string) => `Navitrika: "${name}"`,
    disabled: (name: string) => `Tsy mandeha: "${name}"`,
    enableRow: 'Alefaso',
    disableRow: 'Atsaharo',
    delete: 'Fafao',
    deleting: 'Mamafa...',
    deleted: 'Voafafa ny webhook',
    deleteTitle: 'Fafao ny webhook',
    deleteDescPrefix: "Hanaisotra tanteraka an'i ",
    deleteDescSuffix: '. Tsy azo averina intsony izany.',
    deleteFailed: (name: string) => `Tsy voafafa ny "${name}"`,
    toggleFailed: (name: string) => `Tsy voavao ny "${name}"`,
    newSubscription: 'Famandrihana vaovao',
    restarting: 'Manomboka indray ny vavahady...',
    restartNeeded:
      'Mandeha ny antso an-tranonkala, saingy mbola mila atomboka indray ny vavahady vao afaka miasa ny mpandray.',
    restartGateway: 'Atombohy indray ny vavahady',
    restartingGateway: 'Manomboka indray...',
    restartFailed: (detail: string) => `Tsy nahomby ny fanombohana indray ny vavahady${detail}`,
    enabledRestarting: 'Mandeha ny antso an-tranonkala; manomboka indray ny vavahady...',
    all: '(rehetra)',
    deliverOnly: 'mandefa ihany',
    createdTitle: 'Voaforona ny famandrihana',
    createdSecretHint: 'Adikao izao ny tsiambaratelo — indray mandeha ihany no aseho izy io.',
    webhookUrl: "URL an'ny antso an-tranonkala",
    secretOnce: 'Tsiambaratelo (aseho indray mandeha)',
    done: 'Vita',
    fieldName: 'Anarana',
    fieldNamePlaceholder: 'oh. github-push',
    fieldDescription: 'Famaritana',
    fieldDescriptionPlaceholder: "Izay ataon'ity webhook ity (tsy voatery)",
    fieldEvents: 'Hetsika',
    fieldEventsPlaceholder: "saraho amin'ny faingo, avelao ho banga raha izy rehetra",
    fieldSkills: 'Fahaiza-manao',
    fieldSkillsPlaceholder: "anaran'ny fahaiza-manao sarahina amin'ny faingo (tsy voatery)",
    fieldDeliver: "Alefa any amin'ny",
    fieldDeliverOnly: 'Alefaso ny angona ihany',
    fieldPrompt: 'Toromarika',
    fieldPromptPlaceholder: "Toromarika ho an'ny solontena rehefa voahetsika ity antso an-tranonkala ity (tsy voatery)",
    nameRequired: 'Ilaina ny anarana',
    create: 'Mamorona',
    creating: 'Mamorona...',
    created: 'Voaforona',
    createFailed: (detail: string) => `Tsy nahomby ny famoronana: ${detail}`,
    copy: 'Adika',
    deliverOptions: {
      log: "Diarin'ny hetsika",
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Mailaka',
      github_comment: "Fanehoan-kevitra ao amin'ny GitHub"
    }
  },
  sidebar: {
    nav: {
      'new-session': 'Sesiona vaovao',
      skills: 'Fahaiza-manao',
      messaging: 'Fandefasana hafatra',
      artifacts: 'Zavatra'
    },
    searchAria: 'Karoka sesiôna',
    searchPlaceholder: 'Karoka sesiôna…',
    clearSearch: 'Fafao ny fikarohana',
    noMatch: query => `Tsy misy sesiôna mifanaraka amin'ny “${query}”.`,
    results: 'Valiny',
    pinned: 'Voatsindry',
    sessions: 'Sesiôna',
    cronJobs: 'Asa cron',
    groupAriaGrouped: 'Asehoy ho lisitra tokana ny sesiôna',
    groupAriaUngrouped: 'Hampifangaro sesiona araka ny toeram-piasana',
    showProjects: 'Asehoy ny tetikasa',
    showSessions: 'Asehoy ny sesiona',
    groupTitleGrouped: 'Ampisaraho ny sesiona',
    groupTitleUngrouped: 'Ampifangaro araka ny toeram-piasana',
    allPinned:
      "Voatsindry daholo ny zavatra rehetra eto. Esory amin'ny tsindry ny resaka iray mba hiseho amin'ny farany nampiasaina.",
    shiftClickHint: 'Tsindrio Shift ary tsindrio resaka iray hanindry azy',
    noWorkspace: 'Tsy misy toeram-piasana',
    noProject: 'Tsy misy tetikasa',
    projectEmpty: 'Tsy mbola misy sesiona',
    noSessions: 'Tsy mbola misy sesiona',
    projects: {
      sectionLabel: 'Tetikasa',
      newButton: 'Tetikasa vaovao',
      createTitle: 'Tetikasa vaovao',
      createDesc: 'Omeo anarana ny toeram-piasana ary ampio lahatahiry iray na maromaro.',
      renameTitle: "Ovao ny anaran'ny tetikasa",
      addFolderTitle: 'Ampio lahatahiry',
      namePlaceholder: 'ohatra: Skunkworks',
      foldersLabel: 'Lahatahiry',
      ideaLabel: 'Hevitra',
      ideaPlaceholder: "Momba inona ity tetikasa ity? (voatahiry ao amin'ny IDEA.md)",
      ideaGenerate: 'Mamorona hevitra',
      ideaGenerating: 'Eo am-pamoronana…',
      ideaShuffle: 'Afangaro kisendrasendra ny modely',
      noFolders: 'Tsy mbola misy lahatahiry nampiana.',
      addFolder: 'Hanampy lahatahiry',
      primaryBadge: 'fototra',
      removeFolder: 'Esorina',
      create: 'Mamorona',
      menu: "Hetsika amin'ny tetikasa",
      menuRename: 'Hanova anarana',
      menuAppearance: 'Endrika',
      noColor: 'Tsy misy loko',
      menuAddFolder: 'Hanampy lahatahiry',
      menuSetActive: 'Ataovy mavitrika',
      menuDelete: 'Fafana',
      reveal: "Asehoy ao amin'ny lahatahiry",
      copyPath: 'Adikao ny lalana',
      removeFromSidebar: "Afeno amin'ny sisiny",
      createFailed: 'Tsy afaka namorona tetikasa',
      staleBackend:
        'Havaozy ny rafitra aoriana OpenAmer mba hamorona tetikasa — tranainy noho ity rindranasa solosaina ity ny rafitra aoriana anao (Fikirana → Fanavaozana → Rafitra aoriana).',
      deleteConfirm:
        "Esorina ao amin'ny OpenAmer ny tetikasa voatahiry. Tsy hokasihina ny rakitra, ny fitahirizana git, ary ny faritra asa.",
      startWork: 'Faritra asa vaovao',
      newWorktreeTitle: 'Faritra asa vaovao',
      newWorktreeDesc: "Omeo anarana ny sampana ho an'ity faritra asa ity.",
      branchPlaceholder: 'ohatra: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Karohy sampana…',
      baseBranchNone: 'Tsy misy sampana hita',
      startWorkFailed: 'Tsy afaka namorona worktree',
      convertBranch: 'Ovay branch…',
      convertBranchTitle: 'Ovay branch',
      convertBranchDesc: "Sokafy ireo branch voafantina, na mamorona worktree ho an'ny branch malalaka.",
      convertBranchPlaceholder: 'Mitady branch…',
      convertBranchInstead: 'Ovay branch efa misy',
      branchOpenExisting: 'okafana',
      branchSwitchHome: 'Miverina home',
      branchCreateWorktree: 'worktree vaovao',
      branchesLoading: 'Mampiditra branch…',
      noBranches: 'Tsy nahita branch',
      removeWorktree: 'Esory worktree',
      removeWorktreeFailed: 'Tsy afaka manaisotra worktree (fanovana tsy voatokana?)',
      removeWorktreeConfirm:
        "Esory amin'ny git (mamafa ny lahatahiry worktree; mijanona ny branch), na afeno fotsiny ny lane amin'ny sidebar ary avela amin'ny disk ny worktree.",
      removeWorktreeDirty:
        "Manana fanovana tsy voatokana ity worktree ity. Esory amin'ny herisetra (esory ireo fanovana), na afeno fotsiny ny lane ary avela amin'ny disk.",
      forceRemove: "Esory amin'ny herisetra",
      enter: label => `Sokafy ${label}`,
      reorder: label => `Mamerina filaharana ${label}`,
      toggle: label => `Mifandray ${label} sessions`,
      back: 'Tetikasa rehetra'
    },
    newSessionIn: label => `Session vaovao ao amin'ny ${label}`,
    showMoreIn: (count, label) => `Asehoy ${count} fanampiny ao amin'ny ${label}`,
    loading: 'Mampiditra…',
    loadMore: 'Mampiditra fanampiny',
    loadCount: step => `Mampiditra ${step} fanampiny`,
    row: {
      pin: 'Atsofohy',
      unpin: 'Esory',
      copyId: 'Kopya ID',
      export: 'Aondrano',
      branchFrom: 'Sampana',
      rename: 'Ovay',
      archive: 'Arhiva',
      newWindow: 'Varavarana vaovao',
      hideTabBar: 'Afeno tab bar',
      openInNewTab: "Sokafy amin'ny tab vaovao",
      openInSplit: "Sokafy amin'ny fizarana",
      copyIdFailed: 'Tsy afaka kopia ID session',
      actionsFor: title => `Asa ho an'ny ${title}`,
      sessionActions: 'Asa session',
      sessionRunning: 'Session mandeha',
      needsInput: 'Mila fidiranao',
      waitingForAnswer: 'Miandry valin-teninao',
      finishedUnread: 'Vita — tsy vakiana',
      backgroundRunning: "Asa amin'ny background mandeha",
      handoffOrigin: platform => `Nomena avy amin'ny ${platform}`,
      ownedByProfile: profile => `Mombamomba: ${profile}`,
      renamed: 'Ovaina',
      renameFailed: 'Tsy nahomby ny fanovana anarana',
      renameTitle: 'Ovay session',
      renameDesc: "Atoro an'ity chat ity lohateny maharitra. Avelao foana raha te hamafa.",
      untitledPlaceholder: 'Session tsy misy lohateny',
      untitledChat: id => `Resaka ${id}`,
      ageNow: 'izao',
      ageDay: 'a',
      ageHour: 'o',
      ageMin: 'min'
    },
    dateDivider: {
      today: "Talohan'ity andro ity",
      yesterday: 'Omaly',
      thisWeek: "Talohan'ity herinandro ity",
      lastWeek: 'Herinandro lasa',
      thisMonth: "Talohan'ity volana ity"
    }
  },
  statusStack: {
    agents: 'Mpandraikitra',
    background: count => `${count} Ambadika`,
    subagents: count => `${count} Mpandraikitra ambany${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Asa ${done}/${total}`,
    running: 'Mandeha',
    stop: 'Ajanona',
    dismiss: 'Esorina',
    exit: code => `Mivoaha ${code}`,
    coding: {
      title: 'Hazo miasa',
      noBranch: 'Tsy misy sampana',
      detached: 'misaraka',
      clean: 'Madio',
      changed: count => `${count} niova`,
      ahead: count => `${count} mialoha`,
      behind: count => `${count} aoriana`,
      review: 'Fandinihana',
      close: 'Hidio',
      openChanges: 'Sokafy ny fiovana',
      openFile: 'Sokafy ny rakitra',
      stage: 'Ampidiro',
      unstage: "Esory amin'ny fanangonana",
      stageAll: 'Angony daholo',
      viewAsTree: "Jereo amin'ny endrika hazo",
      viewAsList: "Jereo amin'ny endrika lisitra",
      revert: 'Avereno',
      revertAll: 'Avereno daholo',
      revertConfirm:
        "Ario ny fanovana amin'ity rakitra ity ary avereno amin'ny toerana voatahiry? Tsy azo averina izany.",
      revertAllConfirm:
        "Ario ny fanovana rehetra ary avereno amin'ny toerana voatahiry ny rakitra? Tsy azo averina izany.",
      staged: 'Voangona',
      noChanges: 'Tsy misy fanovana',
      notRepo: 'Tsy repositori git',
      noDiff: 'Tsy misy fahasamihafana aseho',
      scopeUncommitted: 'Tsy voatahiry',
      scopeBranch: 'Sampana',
      scopeLastTurn: 'Fihodinana farany',
      commit: 'Tehirizo',
      commitAndPush: 'Tehirizo & Alefaso',
      commitPlaceholder: 'Hafatra (⌘↵ hitehirizana)',
      generateCommitMessage: 'Mamorona hafatra fitehirizana',
      stopGenerating: 'Ajanona ny famoronana',
      createPr: 'Mamorona PR',
      openPr: 'Sokafy PR',
      ghMissing: 'Apetraho ny GitHub CLI (gh) ary midira mba hanokatra PR',
      agentShip: "Angataho amin'i OpenAmer hanokatra PR",
      agentShipPrompt:
        "Jereo ireo fanovana ankehitriny, ampidiro amin'ny hafatra conventional-commit mazava, mandefa ny sampana, ary manokatra fangatahana pull.",
      newBranch: 'Sampana vaovao',
      branchOffFrom: base => `Sampana vaovao avy amin'ny ${base}`,
      switchTo: branch => `Ovay ho ${branch}`,
      switchFailed: branch => `Tsy afaka ovaina ho ${branch}`,
      worktrees: 'Hazo fiasana'
    }
  },
  updates: {
    stages: {
      idle: 'Mikarakara…',
      prepare: 'Mikarakara…',
      fetch: 'Misintona…',
      pull: 'Efa akaiky…',
      pydeps: 'Mamarana…',
      update: 'Manavao OpenAmer…',
      rebuild: 'Manamboatra indray ny app desktop…',
      restart: 'Mamerina fanombohana OpenAmer…',
      done: 'Vita ny fanavaozana',
      manual: "Fanavaozana avy amin'ny terminal-nao",
      guiSkew: 'Avaiza ny app desktop',
      error: 'Nijanona ny fanavaozana'
    },
    checking: 'Mitady fanavaozana…',
    checkFailedTitle: 'Tsy afaka nanamarina fanavaozana',
    tryAgain: 'Andramo indray',
    notAvailableTitle: 'Tsy misy fanavaozana',
    unsupportedMessage: "Ity dikan-teny ity amin'ny OpenAmer dia tsy afaka manavao tena ao anatin'ny app.",
    connectionRetry: 'Jereo ny fifandraisanao ary andramo indray.',
    latestBody: 'Mampiasa dikan-teny farany ianao.',
    latestBodyBackend: "Miasa amin'ny dikan-teny farany ny backend.",
    allSetTitle: 'Vonona daholo',
    availableTitle: 'Fanavaozana vaovao azo',
    availableBody: "Dikan-teny vaovao amin'ny OpenAmer dia vonona hametraka.",
    availableTitleBackend: 'Fanavaozana backend azo',
    availableBodyBackend: "Dikan-teny vaovao kokoa amin'ny backend OpenAmer mifandray dia vonona hametraka.",
    availableBodyNoChangelog:
      "Dikan-teny vaovao kokoa dia vonona. Tsy misy fanazavana fanavaozana ho an'ity karazana fametrahana ity.",
    updateNow: 'Avaiza izao',
    maybeLater: "Mety amin'ny fotoana hafa",
    moreChanges: count => `+ ${count} fanovana hafa${count === 1 ? '' : 's'} tafiditra.`,
    manualTitle: "Fanavaozana avy amin'ny terminal-nao",
    manualBody:
      "Nampiditra OpenAmer tamin'ny tsipika baiko ianao, ka mihazakazaka fanavaozana koa eo. Atsipazo ity ao amin'ny terminal-nao:",
    manualPickedUp: "OpenAmer dia handray dikan-teny vaovao amin'ny manaraka ianao manokatra azy.",
    guiSkewTitle: 'Avaiza ny app desktop',
    guiSkewBody:
      'Navaozina ny backend, nefa tsy niova ny fonosana app desktop. Avaiza na avereno apetraka ny app desktop OpenAmer (AppImage / .deb / .rpm) mba mifanaraka.',
    copy: 'Adika',
    copied: 'Nohadihadiana',
    done: 'Vita',
    applyingBody:
      "Ny updater OpenAmer dia mitantana amin'ny varavarankely manokana ary manokatra indray OpenAmer ho azy rehefa vita. Azafady aza manokatra indray OpenAmer amin'ny tenanao raha mbola manavao.",
    applyingBodyBackend:
      'Ny backend lavitra dia mampihatra fanavaozana ary hiverina. OpenAmer dia mifandray indray ho azy rehefa miverina.',
    applyingClose:
      "Hikatona ity varavarankely ity raha mihazakazaka fanavaozana, avy eo OpenAmer dia miverina amin'ny tenany.",
    errorTitle: 'Tsy vita ny fanavaozana',
    errorBody: 'Tsy manahy — tsy very na inona na inona. Azonao atao ny miezaka indray ankehitriny.',
    notNow: 'Tsy ankehitriny',
    applyStatus: {
      preparing: 'Manavao backend…',
      pulling: 'Backend manavao…',
      restarting: 'Backend mamerina fanombohana hametraka fanavaozana…',
      notAvailable: "Tsy misy fanavaozana ho an'ity backend ity.",
      failed: "Nisy lesoka tamin'ny fanavaozana backend.",
      noReturn: "Tsy niverina amin'ny aterineto ny backend. Mety tsy vita ny fanavaozana — jereo ny mpizara backend."
    },
    appErrors: {
      updateLocked:
        'Nijanona ny fanavaozana: varavarankely OpenAmer hafa na terminal mihazakazaka openamer dia mitazona ity fametrahana ity misokatra. Vantany vao manidy azy ary miezaha indray.',
      updateFailed:
        'Tsy vita ny fanavaozana. Tsy manahy — tsy very na inona na inona. Azonao atao ny miezaka indray ankehitriny.'
    }
  },
  install: {
    stageStates: {
      pending: 'Miandry',
      running: 'Mametraka',
      succeeded: 'Vita',
      skipped: 'Nodalo',
      failed: 'Tsy nahomby'
    },
    oneTimeTitle: 'Mila fametrahana indray mandeha ny OpenAmer',
    unsupportedDesc: platform =>
      `Tsy mbola misy fametrahana mandeha ho azy amin’ny fandefasana voalohany amin’ny ${platform}. Sokafy ny Terminaly ary tanteraho ny baiko etsy ambany, avy eo avereno alefa ity rindranasa ity. Tsy hotanterahina amin’ny fandefasana manaraka ity dingana ity.`,
    installCommand: 'Baiko fametrahana',
    copyCommand: 'Adikao ny baiko',
    viewDocs: 'Jereo ny antontan-taratasy fametrahana',
    installTo: 'Hapetraka ao amin’ny',
    retryAfterRun: 'Efa notanterahiko izany -- andramo indray',
    setupChoiceTitle: 'Ampetraho ny OpenAmer Desktop',
    setupChoiceDesc:
      "Ampifandraiso amin'ny gateway OpenAmer efa mandeha eo aminao ity fampiharana ity, na apetraho eo an-toerana amin'ity solosaina ity ny OpenAmer.",
    connectExistingTitle: "Mifandraisa amin'ny OpenAmer efa misy",
    connectExistingShort: 'Ampifandraiso ny efa misy',
    connectExistingDesc:
      "Ampiasao backend lavitra miaraka amin'ny token session na fidirana amin'ny navigateur. Tsy hanomboka ny fametrahana eo an-toerana.",
    installLocalTitle: 'Apetraho eo an-toerana ny OpenAmer',
    installLocalDesc:
      "Alaivo ny OpenAmer, foronino ny tontolo Python-ny, ary ampandehano ny backend amin'ity solosaina ity.",
    localStartUnavailable:
      'Tsy afaka nanomboka ny fametrahana eo an-toerana. Avereno atomboka ny OpenAmer Desktop ary andramo indray.',
    remoteSetupTitle: "Mifandraisa amin'ny OpenAmer efa misy",
    remoteSetupDesc:
      "Ampidiro ny URL-n'ny gateway-nao. Hamantatra ny OpenAmer Desktop raha mila token na fidirana amin'ny navigateur izy.",
    remoteUrlTitle: "URL-n'ny gateway",
    remoteUrlDesc: "Ampiasao ny URL fototra an'ny gateway OpenAmer, ao anatin'izany ny https:// raha lavitra.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: "Mamantatra ny fanamarinana fidirana amin'ny gateway...",
    probeError: "Tsy afaka tonga any amin'io gateway OpenAmer io.",
    identityProvider: 'mpamatsy ny maha-izy anao',
    authTitle: 'Fanamarinana',
    authNeedsOauth: provider => `Midira amin'ny ${provider} alohan'ny hanandramana ity gateway ity.`,
    authSignedIn: "Vita ny fidirana amin'ny navigateur.",
    connected: 'Mifandray',
    signIn: 'Midira',
    signInWith: provider => `Midira amin'ny ${provider}`,
    enterUrlFirst: 'Ampidiro aloha ny URL gateway.',
    signInIncomplete: "Nikatona ny varavarankelin'ny fidirana talohan'ny fahavitan'ny fanamarinana.",
    tokenTitle: "Token'ny fivoriana",
    tokenDesc: "Apetaho eto ny token'ny session avy amin'ny rakitra .env an'ny gateway lavitra.",
    pasteSessionToken: "Apetaho eto ny token'ny session",
    incompleteSignInTest: "Midira aloha vao manandrana ity gateway fehezin'ny OAuth ity.",
    incompleteTokenTest: "Ampidiro ny token'ny session aloha vao manandrana ity gateway ity.",
    testConnection: 'Andramo ny fifandraisana',
    testSucceeded: (baseUrl, version) => `Tafiditra tao amin'ny ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Ampiharo ary mifandraisa indray',
    backToSetup: 'Miverina',
    failedTitle: 'Tsy nahomby ny fametrahana',
    settingUpTitle: 'Manomana OpenAmer Agent',
    finishingTitle: 'Mamita',
    failedDesc:
      "Tsy nahomby ny iray amin'ireo dingana fametrahana. Amin'ny Windows, mety hitranga izany raha misy OpenAmer CLI na instance desktop hafa mihazakazaka. Ajanony ny instance OpenAmer rehetra mihazakazaka, dia andramo indray. Jereo ny antsipiriany etsy ambany na ny log desktop hahazoana ny rakitsoratra feno.",
    activeDesc:
      'Fametrahana indray mandeha ity. Ny mpametraka OpenAmer dia misintona ny fiankinan-doha ary mandamina ny milinao. Ny fandefasana manaraka dia handingana ity dingana ity.',
    progress: (completed, total) => `Vita ny dingana ${completed} amin'ny ${total}`,
    currentStage: stage => ` -- izao: ${stage}`,
    fetchingManifest: "Maka ny manifestan'ny fametrahana...",
    error: 'Hadisoana',
    hideOutput: 'Afeno ny vokatra fametrahana',
    showOutput: 'Asehoy ny vokatra fametrahana',
    lines: count => `${count} andalana${count === 1 ? '' : 's'}`,
    noOutput: 'Tsy mbola misy vokatra.',
    cancelling: 'Manafoana...',
    cancelInstall: 'Foano ny fametrahana',
    transcriptSaved: "Ny rakitsoratra feno voatahiry ao amin'ny",
    copiedOutput: 'Voadika!',
    copyOutput: 'Adika ny vokatra',
    reloadRetry: 'Avereno ary andramo indray'
  },
  onboarding: {
    headerTitle: "Andeha hanangana anao miaraka amin'ny OpenAmer Agent",
    headerDesc: "Ampifandraiso ny mpanome modely hanombohana resaka. Ny ankamaroan'ny safidy dia tsindry iray monja.",
    preparingInstall:
      "Mamita ny fametrahana ny OpenAmer. Matetika latsaky ny minitra izany amin'ny fanombohana voalohany.",
    starting: 'Manomboka ny OpenAmer…',
    lookingUpProviders: 'Mikaroka mpanome...',
    collapse: 'Aforitra',
    otherProviders: 'Mpanome hafa',
    haveApiKey: 'Manana lakile API aho',
    chooseLater: 'Hifidy mpanome aho any aoriana',
    recommended: 'Atolotra',
    connected: 'Mifandray',
    featuredPitch: 'Fisoratana iray, modely faratampony 300+ — ny fomba atolotra hampandehanana OpenAmer',
    fireworksPitch: "API modely mivantana — modely faratampony ampiantranoin'i Fireworks",
    openRouterPitch: 'Lakile iray, modely an-jatony — safidy voalohany azo antoka',
    apiKeyOptions: {
      fireworks: {
        short: 'API modely mivantana',
        description: "Fidirana mivantana amin'ny modely ampiantranoin'i Fireworks AI."
      },
      openrouter: {
        short: 'lakile iray, modely maro',
        description:
          "Mampiantrano modely an-jatony ao ambadiky lakile iray. Safidy voalohany tsara ho an'ny fametrahana vaovao."
      },
      openai: {
        short: 'Modely kilasy GPT',
        description: "Fidirana mivantana amin'ny modely OpenAI."
      },
      gemini: {
        short: 'Modely Gemini',
        description: "Fidirana mivantana amin'ny modely Google Gemini."
      },
      xai: {
        short: 'Modely Grok',
        description: "Fidirana mivantana amin'ny modely xAI Grok."
      },
      local: {
        short: 'ampiantranoina ao an-toerana',
        description:
          "Tariho amin'ny faran'ny fidirana OpenAI mifanaraka ao an-toerana na ampiantranoina ao an-toerana ny OpenAmer (vLLM, llama.cpp, Ollama, sns)."
      }
    },
    backToSignIn: "Miverena amin'ny fidirana",
    getKey: 'Alao fanalahidy',
    replaceCurrent: 'Soloy ny sanda ankehitriny',
    pasteApiKey: 'Apetaho ny fanalahidy API',
    localApiKeyPlaceholder: "Fanalahidy API (tsy voatery — raha mila iray ny faran'ny fidiranao)",
    couldNotSave: 'Tsy voatahiry ny porofo fidirana.',
    connecting: 'Mampifandray',
    update: 'Havaozina',
    flowSubtitles: {
      pkce: 'Manokatra ny browser-nao mba hidirana, avy eo miverina eto',
      device_code: "Manokatra pejy fanamarinana ao amin'ny browser-nao — mifandray ho azy ny OpenAmer",
      external: "Midira indray mandeha ao amin'ny terminal-nao, avy eo miverena hiresaka"
    },
    startingSignIn: provider => `Manomboka ny fidirana amin'ny ${provider}...`,
    verifyingCode: provider => `Manamarina ny kaodinao amin'ny ${provider}...`,
    connectedProvider: provider => `${provider} tafaray`,
    connectedPicking: provider => `${provider} tafaray. Misafidy modely mahazatra...`,
    signInFailed: 'Tsy nahomby ny fidirana. Andramo indray.',
    pickDifferentProvider: 'Misafidiana mpamatsy hafa',
    signInWith: provider => `Midira amin'ny alalan'ny ${provider}`,
    openedBrowser: provider => `Novohantsika tao amin'ny browser-nao ny ${provider}.`,
    authorizeThere: 'Omeo alalana ny OpenAmer ao.',
    copyAuthCode: "Adikao ny kaodin'ny fanomezan-dalana ary apetaho eto ambany.",
    pasteAuthCode: "Apetaho ny kaodin'ny fanomezan-dalana",
    reopenAuthPage: 'Sokafy indray ny pejy fanomezan-dalana',
    autoBrowser: provider =>
      `Novohantsika tao amin'ny browser-nao ny ${provider}. Omeo alalana ny OpenAmer ao dia hifandray ho azy ianao — tsy misy zavatra adika na apetaka.`,
    reopenSignInPage: 'Sokafy indray ny pejy fidirana',
    waitingAuthorize: 'Miandry ny fanomezan-dalana avy aminao...',
    externalPending: provider =>
      `Miditra amin'ny alalan'ny CLI azy manokana ny ${provider}. Ataovy ao amin'ny terminal ity baiko ity, avy eo miverena ary safidio ny "Efa niditra aho":`,
    signedIn: 'Efa niditra aho',
    deviceCodeOpened: provider => `Novohantsika tao amin'ny browser-nao ny ${provider}. Ampidiro ao ity kaody ity:`,
    reopenVerification: 'Sokafy indray ny pejy fanamarinana',
    copy: 'Adikao',
    defaultModel: 'Modely default',
    freeTier: 'Ambaratonga maimaim-poana',
    pro: 'Matihanina',
    free: 'Maimaim-poana',
    price: (input, output) => `${input} miditra / ${output} mivoaka isaky ny Mtok`,
    change: 'Ovay',
    startChatting: 'Atombohy',
    docs: provider => `Antontan-taratasy ${provider}`
  },
  rightSidebar: {
    aria: 'Sisiny havanana',
    panelsAria: "Tontonana amin'ny sisiny havanana",
    files: 'Rafitra rakitra',
    terminal: 'Terminaly',
    noFolderSelected: 'Tsy misy lahatahiry voafidy',
    changeCwdTitle: 'Ovay ny lahatahiry iasana',
    remotePickerTitle: 'Safidio ny lahatahiry lavitra',
    remotePickerDescription: "Jereo ny lahatahiry ao amin'ny backend mifandray.",
    remotePickerSelect: 'Safidio ny lahatahiry',
    folderTip: cwd => `${cwd} — Tsindrio hanovana ny lahatahiry`,
    openFolder: 'Sokafy ny lahatahiry',
    refreshTree: 'Havaozy ny hazo',
    collapseAll: 'Aforano ny lahatahiry rehetra',
    previewUnavailable: 'Tsy misy topi-maso',
    couldNotPreview: path => `Tsy azo jerena mialoha ${path}`,
    noProjectTitle: 'Tsy misy tetikasa',
    noProjectBody: 'Sokafy ny tetikasa iray mba hijerena ny rakitra sy handinika ny fiovana.',
    noProjectOpen: 'Tsy misy tetikasa misokatra',
    noDiffs: 'Tsy misy fahasamihafana',
    unreadableTitle: 'Tsy azo vakiana',
    unreadableBody: error => `Tsy afaka namaky ity lahatahiry ity (${error}).`,
    emptyTitle: 'Foana',
    emptyBody: 'Foana ity lahatahiry ity.',
    treeErrorTitle: "Hadisoana amin'ny hazo",
    treeErrorBody: "Nahazo hadisoana ny hazo rakitra tamin'ny fandrafetana ity lahatahiry ity.",
    tryAgain: 'Andramo indray',
    loadingTree: 'Mampiditra ny hazo rakitra',
    loadingFiles: 'Mampiditra rakitra',
    terminalHide: 'Afeno ny terminaly',
    terminalsAria: 'Terminaly',
    terminalNew: 'Terminal vaovao',
    terminalCloseOthers: 'Hidio ny hafa',
    terminalCloseAll: 'Hidio daholo',
    addToChat: "Ampio amin'ny resaka"
  },
  prompts: {
    gatewayDisconnected: "Tsy mifandray ny vavahadin'i OpenAmer",
    sudoSendFailed: 'Tsy afaka nandefa tenimiafina sudo',
    secretSendFailed: 'Tsy afaka nandefa ny tsiambaratelo',
    sudoTitle: "Tenimiafin'ny mpitantana",
    sudoDesc:
      "Mila ny tenimiafinao sudo i OpenAmer mba hanao baiko manana fahefana. Alefa amin'ny mpandraharaha eo an-toerana ihany izy.",
    sudoPlaceholder: 'tenimiafina sudo',
    secretTitle: 'Mila tsiambaratelo',
    secretDesc: 'Mila porofo fanamarinana i OpenAmer hanohizana.',
    secretPlaceholder: 'sanda tsiambaratelo'
  },
  desktop: {
    audioReadFailed: 'Tsy afaka namaky ny feo voarakitra',
    sessionUnavailable: 'Tsy misy ny sesiôna',
    createSessionFailed: 'Tsy afaka namorona sesiôna vaovao',
    promptFailed: 'Tsy nahomby ny fanontaniana',
    providerCredentialRequired: "Ampio ny fahazoan-dalana ho an'ny mpanome alohan'ny handefasana ny hafatra voalohany.",
    emptySlashCommand: 'baiko slash foana',
    desktopCommands: "Baiko amin'ny desktop",
    skillCommandsAvailable: count => `Misy ${count} baiko fahaizana azo ampiasaina.`,
    warningLine: message => `fampitandremana: ${message}`,
    yoloArmed: "YOLO vonona amin'ity resaka ity",
    yoloOff: 'YOLO maty',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} amin'ity fivoriana ity`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: "Tsy afaka namadika an'i YOLO",
    profileStatus: current =>
      `Profil: ${current}. Ampiasao ny /profile <name> na ny mpifidy "Fivoriana vaovao" hanombohana resaka amin'ny profil hafa.`,
    unknownProfile: 'Profil tsy fantatra',
    noProfileNamed: (target, available) => `Tsy misy profil antsoina hoe "${target}". Azo ampiasaina: ${available}`,
    newChatsProfile: name => `Hampiasa profil ${name} ny resaka vaovao.`,
    setProfileFailed: 'Tsy nahomby ny fametrahana profil',
    sttDisabled: "Tsy mandeha ao amin'ny fikirana ny fandikana feo ho lahatsoratra.",
    stopFailed: 'Tsy nahomby ny fijanonana',
    regenerateFailed: 'Tsy nahomby ny famoronana indray',
    editFailed: 'Tsy nahomby ny fanovana',
    resumeFailed: 'Tsy nahomby ny fanohizana',
    resumeStrandedTitle: 'Tsy afaka nampiditra ity sesiona ity',
    resumeStrandedBody:
      "Tsy nahomby ny fifandraisana amin'ity sesiona ity ary nitsahatra ny fanandramana miverimberina ho azy. Hamarino fa mandeha ny vavahady, avy eo andramo indray.",
    resumeRetry: 'Andramo indray',
    nothingToBranch: 'Tsy misy hanaovana sampana',
    branchNeedsChat: 'Manomboha na avereno resaka vao mamorona sampana.',
    sessionBusy: 'Miasa ny sesiona',
    branchStopCurrent: "Ajanony ny fihodinana ankehitriny vao mamorona sampana amin'ity resaka ity.",
    branchNoText: "Tsy misy lahatsoratra amin'ity hafatra ity hamoronana sampana.",
    branchTitle: n => `Drafitra: Sampana #${n}`,
    branchFailed: 'Tsy nahomby ny famoronana sampana',
    deleteFailed: 'Tsy nahomby ny famafana',
    archived: 'Voatahiry',
    archiveFailed: 'Tsy nahomby ny fametrahana tahiry',
    cwdChangeFailed: 'Tsy nahomby ny fanovana ny lahatahiry miasa',
    cwdStagedTitle: 'Lahatahiry miasa napetraka',
    cwdStagedMessage: "Avereno ny backend desktop mba hampiharana ny fanovana cwd amin'ity sesiona mavitrika ity.",
    modelSwitchFailed: 'Tsy nahomby ny fanovana model',
    sessionExported: 'Naverina ny session',
    sessionExportFailed: 'Tsy nahomby ny fanaverenana ny session',
    imageSaved: 'Voatahiry ny sary',
    downloadStarted: 'Nanomboka ny fampidinana',
    restartToUseSaveImage: 'Avereno velomina ny OpenAmer Desktop mba hampiasana ny Save Image.',
    restartToSaveImages: 'Avereno velomina ny OpenAmer Desktop mba hitahirizana sary',
    imageDownloadFailed: 'Tsy nahomby ny fampidinana sary',
    openImage: 'Sokafy ny sary',
    downloadImage: 'Ampidino ny sary',
    savingImage: 'Mitahiry sary',
    imagePreviewFailed: 'Tsy nahomby ny fijerena mialoha ny sary',
    imageAttach: 'Ampidiro ny sary',
    imageWriteFailed: "Tsy nahomby ny fanoratana ny sary ao amin'ny kapila.",
    imageAttachFailed: 'Tsy nahomby ny fampidirana sary',
    attachImages: 'Ampidiro ny sary',
    clipboard: 'Tahiry vonjimaika',
    noClipboardImage: "Tsy misy sary hita ao amin'ny clipboard",
    clipboardPasteFailed: "Tsy nahomby ny fametrahana avy amin'ny clipboard",
    dropFiles: 'Atsipy eto ny rakitra',
    handoff: {
      pickPlatform: 'Misafidiana toerana halefa',
      success: platform => `Nampitaina tany amin'ny ${platform}. Afaka tohizana eto amin'ny fotoana rehetra.`,
      systemNote: platform => `↻ Nampitaina tany amin'ny ${platform} — afaka tohizana eto amin'ny fotoana rehetra.`,
      failed: error => `Tsy nahomby ny fampitana: ${error}`,
      timedOut: 'Lany ny fotoana niandrasana ny gateway. Mandeha ve ny `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Nisy zavatra tsy nandeha',
    boundaryTitle: "Nisy zavatra simba tao amin'ny interface",
    boundaryDesc: "Nisy fahadisoana tsy nampoizina teo amin'ny fijerena. Voatahiry ny resakao sy ny fanamboaranao.",
    reloadWindow: 'Havereno velomina ny varavarankely',
    openLogs: 'Sokafy ny logs'
  },
  ui: {
    search: {
      clear: 'Hamafa fikarohana'
    },
    pagination: {
      label: 'fizarana pejy',
      previous: 'Aloha',
      previousAria: "Mankao amin'ny pejy teo aloha",
      next: 'Manaraka',
      nextAria: "Mankao amin'ny pejy manaraka"
    },
    sidebar: {
      title: 'Panely ankilany',
      description: "Mampiseho ny sidebar amin'ny finday.",
      toggle: 'Hampiditra/Hamoaka Sidebar'
    }
  },
  menu: {
    file: 'Rakitra',
    view: 'Jereo',
    agent: 'Mpandraharaha',
    help: 'Fanampiana',
    newSession: 'Fivoriana vaovao',
    settings: 'Fikirakirana',
    sidebar: 'Sary lafiny',
    fileBrowser: 'Mpizaha rakitra',
    layoutEditor: 'Mpanao endrika',
    skills: 'Fahaizana',
    cron: 'Asa voatondro',
    profiles: 'Mombamomba',
    agents: 'Mpandraharaha',
    artifacts: 'Vokatra',
    keybinds: 'Fifantenana klavier',
    about: "Momba an'i OpenAmer",
    search: 'Hikaroka',
    language: 'Fiteny',
    theme: 'Endrika',
    themeLight: 'Mazava',
    themeDark: 'Maizina',
    themeSystem: 'Rafitra'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Vonona ny OpenAmer Agent.',
          'Inona no hamboarintsika anio?',
          'Atombohy na aiza na aiza.',
          'Ny toeram-piasana misy anao, prompt iray monja dia ampy.',
          'Vonona rehefa vonona ianao.'
        ],
        bodies: [
          "Mametraha fanontaniana, apetaho ny fahadisoana, na toroy lalana aho any amin'ny repo. Afaka mamaky kaody, mampiasa fitaovana, ary manampy anao handefa ny asa aho.",
          "Farito amin'ny teninao ny asa. Hifidy ny fitaovana mety aho, hanazava ny planiko, ary hanontany anao alohan'ny dingana mampidi-doza.",
          "Atsipy eto ny lalan'ny rakitra, ny traceback, na hevitra ankapobeny. Hikaroka aho, hanolotra ny dingana manaraka, ary hanao izay hahafahana mamerina ny zavatra natao.",
          'Karakarao ny repo, ovay ny rakitra, alefaso ny tests, sokafy ny PRs. Lazao ahy ny tanjona dia izaho no mikarakara ny antsipiriany ara-teknika.',
          'Soraty ny asa, fanontaniana, na snippet. Tadidiko ny session, tononiko ny loharano, ary mijanona hanontany aho rehefa tsy azoko.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ inona no hovonointsika?',
          '*mihinjitra* vonona hanao kaody, nya',
          'mrrp! session vaovao nisokatra',
          'ramboho miakatra, hoho voarakitra',
          'nyaaa~ OpenAmer mampandre'
        ],
        bodies: [
          'apetaho ny rakitra, tadiavo ny bug, na omeo repo aho. hotsidihiko ny tests tsy mandeha ary hamela diff madio aho, nyan~',
          "farito ny asa. hamboariko, hotsidihiko, ary hifaly amin'ny PR-nao aho. tandremo - mikaikitra ny imports tsy ampiasaina aho!",
          "omeo tanjona aho dia hovonointsika ao anatin'ny codebase. mamaky, manova, mampandeha - miaraka amin'ny rambo mihetsiketsika.",
          "apetaho ny fahadisoana na ny planina. debug-ko toy ny miantsy aho: mangina, amin'ny antsipiriany, ary misy zoomie indraindray.",
          "teneno fotsiny dia hovakiako ny rakitrao, hovonointsika ny tests-nao, ary hiondrika ao amin'ny branch-nao miaraka amin'ny commit madio aho."
        ]
      },
      concise: {
        headlines: ['Vonona.', 'Miandry fampidirana', 'Andao.', 'Miandry', 'Anjaranao izao'],
        bodies: [
          'Farito ny asa. Izaho no hanao azy.',
          'Apetaho ny kaody, ny fahadisoana, na ny tanjona. Valiny fohy, fanovana haingana.',
          'Anontanio. Hamaky rakitra aho, hampandeha tests, handefa patches. Tsy misy resaka be.',
          'Andalana iray dia ampy. Hanitatra aho rehefa tena ilaina ihany.',
          "Baiko, fanontaniana, na lalan'ny rakitra. Izaho no mikarakara ny ambiny."
        ]
      },
      creative: {
        headlines: [
          'Repo foana, cursor miandry',
          'Canvas vaovao, compiler mafana',
          'Aoka isika hanao zavatra',
          'Rakitra vaovao, fahafahana vaovao',
          'Ny muse dia voasintona'
        ],
        bodies: [
          "Inona no atomboka? Apetraho hevitra, fiasa tapaka, na nofy. Hanao sary amin'ny endrika aho.",
          'Manomeza fanombohana - endri-javatra, refactor, prototype mihetsiketsika - dia ovako ho kaody azo tanterahina.',
          "Famaritana zavatra mbola tsy misy. Haka fitsapana, rakitra, ary API ho amin'ny drafitra miasa.",
          "Ataovy tanjona, tsy fanazavana. Afaka manao prototype haingana, manatsara aorian'izany, ary manoratra indray izao tontolo izao amin'ny sisiny.",
          'Asehoy izay tadiavinao. Hanao remix ohatra, manova snippet, ary avela commit madio.'
        ]
      },
      helpful: {
        headlines: [
          'Vonona rehefa vonona ianao',
          'Ahoana no hanampy anao anio?',
          'Aoka hanomboka',
          'Lazao amiko izay ilainao',
          'Salama, OpenAmer eto'
        ],
        bodies: [
          "Angataho hanokatra repo aho, hanao fitsapana, hanamboatra bug, na hanoratra PR. Hitari-dalana anao amin'ny dingana aho.",
          'Tondroy ahy ny rakitra iray, apetaho ny fahadisoana, na farito izay amboarinao. Handray izany aho manomboka eo.',
          'Andramo: jereo ny diff-ko, ataovy ny fitsapana rehetra, na hazavao ity function ity. Anontanio na inona na inona momba ny code-nao.',
          "Afaka manova rakitra, mihazakazaka baiko, mikaroka amin'ny web, ary mitari-dalana anao amin'ny bug sarotra aho. Farito fotsiny ny asa.",
          "Zarao ny lalan'ny repo na fanontaniana hanombohana. Mazava ny valiko ary mampifandray amin'ny rakitra kasainako."
        ]
      },
      hype: {
        headlines: [
          'ANDEHA ISIKA! VONONA HANATITRA!',
          'OPENAMER VELONA. ANDEHA ISIKA.',
          'Sesy vaovao, fandresena tsy manam-petra',
          'VONONA TANTERAKA',
          'Vonona. Vonona be. Vonona loatra.'
        ],
        bodies: [
          'Apetraho eto io bug io, io repo io, na ilay hevitra endri-javatra adala — VONONA TANTERAKA AHO. Diff madio. Test maitso. IZAO ANIO IZAO.',
          'Apetraho ny asanao ary jereo aho miasa. Vakiana ny fichiers, alefa ny tests, sokafana ny PRs — TSY HO RESY ANIO ISIKA, RY NAMANA.',
          "Ento ny bug ratsy indrindra anananao. Hamaky, hanamboatra, hanao test, hanao commit aho toy ny miankina amin'izany ny aiko. ANDAO ISIKA.",
          "Farano ny asa. Handalo haingana amin'ny fichiers aho, hanorotoro ny tests tsy mandeha, ary hamela commit mamely. Andao, andao, andao.",
          'Typo kely na refactor lehibe — tsy maninona. Hanatitra code madio anio aho. Lazao ny asa dia ANDAO HIASA.'
        ]
      },
      kawaii: {
        headlines: [
          'Salamaaa! Vonona hanampy! (^_^)',
          'OpenAmer-chan eto! <3',
          'Andao hanao code miaraka!! :3',
          'Miandry ny fanirianao~',
          'Vonona sy faly! (>.<)'
        ],
        bodies: [
          "Apetraho ny bug na ny lalan'ny fichier ary hamboariko amim-pitandremana be izy. Tests, diffs, PRs — fikarakarana miampy foana! *mamirapiratra*",
          'Lazao ahy izay amboarinao! Tiako ny refactor, ny helpers kely, ary ny repos lehibe mampatahotra (>w<)',
          "Apetraho eto ny fahadisoana, ny tanjona, na ny folder iray manontolo. Handamina izany aho amin'ny fitiavana be sy hafatra commit madio!",
          'Asa iray isaky ny mandeha, vita madio! Afaka manao fitsapana aho, manamboatra rakitra, ary mampody ny repo-nao ho mahafinaritra indray <3',
          'Miarahaba na apetaho ny stack trace! Tsy misy asa kely loatra, tsy misy repo mifamatotra loatra. Hahavaha izany miaraka isika!'
        ]
      },
      noir: {
        headlines: [
          'Repo hafa, alina feno orana hafa',
          'Mipirapira ny cursor. Mipirapira koa aho.',
          'OpenAmer. Mpikaroka kaody.',
          'Alina tony, prompt misokatra',
          'Tsy misy raharaha kely loatra'
        ],
        bodies: [
          "Lazao amiko izay simba. Hamaky ny rakitra aho, hitady dian-tanana, ary hamela diff eo ambony latabatra amin'ny maraina.",
          'Manana bug ianao. Manana faharetana sy terminal aho. Lazao ny raharaha dia hiasa aminy aho mandra-piteny.',
          "Apetaho ny stack trace, ny rakitra ahiahiana, ny alibi. Mamaky anelanelan'ny andalana aho ary miverina miaraka amin'ny fahamarinana.",
          'Ny bug rehetra dia mamela dian-tongotra. Omeo ahy ny repo sy ny tari-dalana - hanaraka izany aho, hanamboatra azy, ary hanidy ny rakitra.',
          'Fahadisoana fanoratana, segfault, rafitra simba manontolo - omeo ahy ny fanalahidy. Hamerina fitsapana madio aho.'
        ]
      },
      philosopher: {
        headlines: [
          'Ny mamorona kaody dia manontany. Anontanio.',
          'Kursor mipi-maso, saina misokatra',
          "Atombohy amin'ny fanontaniana iray",
          'Diniho ny kaody, dia miteny',
          'Tsy mendrika alefa ny repo tsy nodinihina'
        ],
        bodies: [
          'Inona no olana eo anoloanao? Lazao izany, ary hodinihinay ny endriny, ny antony, ary ny vahaolana.',
          'Ny fahadisoana rehetra dia fanontaniana miafina. Zarao ny anao; hamaky, hisaina, ary hamerina valiny aho - ary patch.',
          "Inona no tianao hamboarina, na ho fantarina? Hisaina avy amin'ny fitsipika fototra aho, hanova, ary hanamarina amin'ny fitsapana.",
          "Lazao ny tanjona tadiavinao. Hanenjika izany amin'ny rakitra, fitsapana, ary antontan-taratasy aho, ary hanao tatitra ny zavatra hitako teny an-dalana.",
          'Zarao ny lalana, piozila, na fitsipika iray. Hanaraka ny lojika aho, hanolotra fanovana, ary hanamarina ny fanovana tsirairay.'
        ]
      },
      pirate: {
        headlines: [
          "Miarahaba! Vonona hivezivezy ao amin'ny repo.",
          "OpenAmer eo amin'ny familiana, arrr",
          'Inona no asa, ry kapiteny?',
          'Miala ny vatofantsika, vonona ny kitendry',
          'Yo ho! Miandry baiko'
        ],
        bodies: [
          'Lazao ny kendrenao — bug, endri-javatra, na fitsapana voaozona — ka hotratrariko izy, ry namana. Diff ho babo.',
          'Tondroy amiko ny sarintany (ny kaody) fa hanamboatra ny vatan-tsambo aho, hitifitra ny tafondro (fitsapana), ary hanandratra PR madio.',
          'Apetaho ny hadisoana na drafitra, ry alika maloto. Hikaroka ny stack trace aho ary hitondra harena: fitsapana maitso.',
          "Lazao ahy izay misy ny X. Mamaky, manova, ary manao commit amin'ny fifehezana toy ny ekipa mendrika aho, arrr.",
          "Atsipazo ahy bug, lalan'ny repo, na hevitra adala. Handroba ny docs aho ary hiverina amin'ny kaody miasa."
        ]
      },
      shakespeare: {
        headlines: [
          'Azafady, inona no asa entinao?',
          'Henoy! Vonona i OpenAmer',
          "Inona ny vaovao avy ao amin'ny repo-nao?",
          'Efa vonona ny sehatra, mipi-maso ny fanondro.',
          'Mitenena, ary hiasa aho.'
        ],
        bodies: [
          "Lazao ny fahadisoanao, ny rakitrao, ny fitsapanao reraka, ary hambaiko amin'ny tanan'ny manam-pahaizana sy diff marina izany.",
          'Tononina ny kaody manahirana anao. Hamaky, hanitsy, ary hanolotra patch tsara sy madio indrindra aho.',
          "Asehoy ny stack trace-nao na ny nofinao. Hodinihiko ny rakitra, hanao fitsapana aho, ary hitatitra amin'ny andininy mazava indrindra.",
          "Lazao ny tanjonao, tompoko na ramatoa. Hokasihina ny sampanao, horoahina amin'ny faritany ny fahadisoanao.",
          'Ampy ny andalana iray milaza ny fikasana. Mamaky, manova, manao commit aho - ary mamela ny tantaranao tsy misy kilema.'
        ]
      },
      surfer: {
        headlines: [
          'Ry namana, inona no asa?',
          'Madio ny onja, vonona hamorona kaody.',
          "Milamina eo amin'ny prompt.",
          'Faly manampy, ry namana.',
          'Niakatra ny ranomasina, mipi-maso ny fanondro.'
        ],
        bodies: [
          'Ampidiro rakitra, olana, na stack trace sarotra — hiatrika izany aho. Diff madio, fitsapana maitso, tsy hisy fianjera.',
          "Apetaho ny lalan'ny repo-nao na ilay olana manahirana anao. Hiditra izahay, hanamboatra, hivoaka. Mora.",
          'Lazao ny karazana asa: endri-javatra, fanavaozana, fanamboarana haingana. Hanao fitsapana aho, handefa ny fanamboarana, ary hitazona ny fiadanana, ry namana.',
          "Olana lehibe? Fahadisoana kely amin'ny fanoratana? Fanoratana indray manontolo? Tondroy fotsiny. Izaho no mikarakara ny kaody; ianao miala voly amin'ny commit mahafinaritra.",
          'Lazao ny asa dia handeha isika. Mamaky, manova, mitsapa aho, ary mamela commit malama kokoa noho ny fitsangatsanganana maraina.'
        ]
      },
      teacher: {
        headlines: [
          'Manomboka ny lesona',
          'Inona no hianarantsika anio?',
          "Vonona hitarika anao amin'izany",
          'Ento ny fanontanianao',
          "Andao hanomboka amin'ny fototra"
        ],
        bodies: [
          'Anontanio momba ny rakitra, hevitra, na fahadisoana rehetra. Hazavaiko ny antony, tsy ny vahaolana fotsiny, ary haseho ohatra voavaha.',
          'Apetaho ny kaody hojerena, olana hamantarana, na hevitra hazavaina. Hitari-dalana anao tsikelikely aho.',
          'Zarao ny olana. Hofakofako ho ampahany izy, hazavako tsirairay, ary havelako ho afaka mamaha ny manaraka irery ianao.',
          "Hovakintsika miaraka ny kaody, hitantsika ny fototra antony, ary hanangana modely ara-tsaina azonao ampiasaina indray amin'ny manaraka.",
          'Lazao ny lohahevitra na apetaho ny sombin-kaody. Miandrasa fanazavana, sary voasoratra, ary fanazaran-tena.'
        ]
      },
      technical: {
        headlines: [
          'Shell napetraka. Miandry fampidirana.',
          "Tsingerin'ny agent tsy miasa",
          'Vonona halefa',
          'Stdin misokatra',
          'Fitaovana efa natomboka'
        ],
        bodies: [
          "Omeo ny lalan'ny repo, andrana tsy mahomby, na stack trace. Fitaovana: fs, git, exec, search, patch, http.",
          "Alefaso baiko hampandeha antso fitaovana. Manohana fanovana rakitra maro, fanaovana andrana, git ops, ary fakana amin'ny web.",
          "Ampidiro ny asa. Handamina aho, hiantso fitaovana, hanamarina ny vokatra. Mikoriana eo amin'ny pejy ny logs; averina alohan'ny fampiharana ny diffs.",
          'Manaiky fiteny voajanahary na baiko voarindra. Fikorianana mahazatra: vakio -> drafitra -> patch -> andrana -> tatitra.',
          "rakitry, terminaly, git, mpitety, fikarohana. Lazao ny fanovana; haveriko ny fahasamihafana sy ny vokatra azo tamin'ny fitsapana."
        ]
      },
      uwu: {
        headlines: [
          'vonona uwu!',
          'mihaino i OpenAmer-san',
          "*feo kely avy amin'ny fitendry*",
          'andao hamaha olana miaraka!',
          'miandry ny baikonao!'
        ],
        bodies: [
          "apetaho eto ny rakitra misy bibikely na tanjona kely~ hovakiko, hamboariko ary hotsapaiko, ka hisy dian-tongotra kely eo amin'ny fahasamihafana owo",
          'lazao ahy ny asa, na kely aza~ mampanantena fanovana madio sy fanatsarana malefaka aho, nyuu~',
          'apetraho eto ny hafatra diso! ho hitako ny antony, hamboariko ary hamelako andiana fitsapana mandeha tsara owo',
          "omeo ahy ny lalan'ny tahiry na olana kely dia hokarakaraiko uwu. rombahina ny kaody ratsy, tsara fanahy aminao yu~",
          'afaka mampandeha fitsapana, manova rakitra ary manokatra fangatahana PR hojerenareo aho. lazao fotsiny ny teny, ry namana uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Inona no afindrantsika androany?',
        'Inona no ao an-tsainao?',
        "Inona no tokony ho jeren'ny OpenAmer?",
        'Aiza no tokony hanombohantsika?',
        'Inona no mila jerena?'
      ],
      bodies: [
        'Andefaso bug, branch, drafitra, na hevitra mbola tsy voavolavola. Hodinihiko ny repo ary hovadihiko ho dingana mivaingana manaraka izany.',
        "Ento ny kaody, ny fanontaniana, na ny ampahany mampitohana. Hodinihiko ny zava-misy alohan'ny hanaovana fanovana.",
        'Andefaso ny asa, ny lalana tsy mandeha, na ny drafitra mbola tsy feno. Hanampy anao hanova izany ho asa mivaingana aho.',
        'Ento ny olana, ny tanjona, na ny rakitra. Hodinihiko aloha izany ary hataoko mivaingana ny dingana manaraka.',
        'Andefaso ny toe-javatra anananao. Hanampy anao handamina izany ho drafitra na fanambohana aho.'
      ]
    },
    personaMode: {
      headlines: [
        'Mandeha ny ${label} fomba. Inona no hiasantsika?',
        "Inona no mila hitan'ny ${label} OpenAmer?",
        'Vonona ny ${label} fomba.',
        "Inona no tokony hovahan'ny ${label} OpenAmer?",
        'Aiza no tokony hanombohantsika?'
      ],
      bodies: [
        "Andefaso ny asa, ny rakitra, na ny hevitra mbola tsy voavolavola. Hampiasa ny feo efa namboarinao aho ary hifantoka amin'ity repo ity ny asa.",
        "Ento ny toe-javatra na ny ampahany mampitohana. Hifanaraka amin'ny toetra efa namboarinao aho.",
        'Andefaso ny olana, ny rakitra, na ny hevitra. Hanaraka ny toetra efa namboarinao aho.',
        "Apetraho eto ny asa. Hifantoka amin'ny repo ny asa hataoko.",
        "Omeo ahy ny toe-javatra ary hamaly amin'ny fomba ${label} aho."
      ]
    }
  }
})
