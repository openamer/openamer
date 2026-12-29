import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// fj — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fj = defineLocale({
  common: {
    error: 'Krokodo',
    expand: 'Vakalobaka',
    failed: 'Usa laukau',
    formatJson: 'Vakabaka JSON',
    free: 'Vakabuka',
    loading: 'E kua…',
    notSet: 'O se set',
    refresh: 'Fakahau',
    remove: 'Ane',
    replace: 'Succ',
    retry: 'Triedo tale',
    run: 'Vakarere',
    send: 'Vakatoro',
    set: 'Vakatonotoka',
    skip: 'Omiti',
    update: 'Fakau',
    on: 'E ka tu',
    off: 'E ka noho',
    apply: 'Tau',
    back: 'Toe',
    save: 'Takahogi',
    saving: 'O takahogi…',
    cancel: 'Sakacau',
    change: 'Vakavutaki',
    choose: 'Vakatoro',
    clear: 'Tasi',
    close: 'Tumatama',
    collapse: 'Vakacudru',
    confirm: 'Vakamaori',
    connect: 'Vakabuka',
    connecting: 'O vakabuka…',
    continue: 'Tautau',
    copied: 'I vakacopi',
    copy: 'Vakacopi',
    copyFailed: 'I nodratu na vakacopi',
    delete: 'Dusitauti',
    docs: 'Vakadokaiti',
    done: 'I oti',
    tryHint: term => `Vakavaka “${term}”`
  },
  fileMenu: {
    revealFinder: 'Whakitu i Finder',
    revealExplorer: 'Whakitu i File Explorer',
    revealFileManager: 'Ava i fola e kei',
    revealInSidebar: 'Fakaʻite i filetree',
    copyPath: 'Kopi i te ara',
    copyRelativePath: 'Kopi i te ara pili',
    rename: 'Pasi ki igo…',
    delete: 'T注销',
    renameTitle: 'Pasi ki igo',
    renameLabel: 'Igo foʻou',
    deleteBody: 'E hoko koe ki le Trash — e faʻafou koe mai i kina.',
    pathCopied: 'U taʻ kopi i te ara',
    deleteTitle: name => `Muci ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop e tonu',
    steps: {
      connectingGateway: 'E oko atu ki te kēiti o te desktop e ora',
      loadingSettings: 'E uta i ngā tikera o OpenAmer',
      loadingSessions: 'E uta i ngā sesani tainipake',
      startingDesktopConnection: 'E amata te konekisi desktop',
      startingOpenAmerDesktop: 'E amata OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'E mutu te kauputu o OpenAmer i muri.',
      backgroundExitedDuringStartup: 'E mutu te kauputu o OpenAmer i muri i le tīmātanga.',
      backendStopped: 'E mutu te tuimā',
      desktopBootFailed: 'E hapa te tīmātanga o te Desktop.',
      gatewayConnectionLost: 'E lavu na yaso ki na kociki',
      gatewaySignInRequired: 'E gava na dodoco ki na kociki',
      ipcBridgeUnavailable: 'E sega ni koci e na hoko IPC ni te deskitopa.'
    },
    failure: {
      title: 'OpenAmer e sega ni iotoyawa',
      description:
        "Sa sega na kociki ni keceri ni iotoyawa. Ta kailagi na eka ni vakarorogo se eka ni kusi e kaci kina. E sega na koci oqo e ma'amua na talanoa niu na seti.",
      remoteTitle: 'E gava na dodoco ki na kociki iva',
      remoteDescription:
        "Sa oti na sesi ni kociki iva. Dodoco tale ki na vakayabani. E sega na koci oqo e ma'amua na talanoa niu na seti.",
      retry: 'Try tale',
      repairInstall: "Sakiusa'i te iotoyawa",
      useLocalGateway: 'Vakayabo na kociki ni teke',
      gatewaySettings: 'Na seti ni kociki',
      back: 'Lio',
      openLogs: 'Kuvaka na makologo',
      repairHint: "E gaca na sakiusa'i oqo ni vakayabaka na iotoyawa, ka tale na miniti vakaiveni ki se komputa poi.",
      signOutAndSignIn: 'Coke na koki, e na dodoco tale',
      remoteFailureHint:
        'Bisitina na URL ni kociki, kae e dodoco ki ga under na seti ni kociki, se vakayabo na kociki ni teke.',
      hideRecentLogs: 'Lalo na makologo ni sa oti loo',
      showRecentLogs: 'Kusi na makologo ni sa oti loo',
      signedInTitle: 'Sa dodoco',
      signedInMessage: 'Sa hanu vakayabani ki na kociki iva…',
      signInIncompleteTitle: 'E ʻaʻanoa le saini',
      signInIncompleteMessage: 'I takai le matapulu o le saini i mua i se faʻamafaʻina o le saini.',
      signInFailed: 'E koe le saini',
      signInToRemoteGateway: 'Saini ki le gateway mamao',
      identityProvider: 'o lau fokaiyani o le ʻataga',
      remoteSignInHint: signInLabel =>
        `Siga na session ni browser remote e sa save-i, sa rawa ni coloni ${signInLabel}. Vakayagataka na local gateway me veisau ki na bundled backend.`,
      signInWithProvider: provider => `Saini vata kei na ${provider}`
    },
    desktopBootFailedWithMessage: message => `Sega ni boot-i desktop: ${message}`
  },
  notifications: {
    region: 'Fesoʻotai',
    hide: 'Fino',
    show: 'Fakaʻauna',
    clearAll: 'Pōlō katoa',
    dismiss: 'Tāmatea le fesoʻotai',
    details: 'Au faʻamatala',
    copyDetail: 'Kopi i le faʻamatala',
    copyDetailFailed: 'Le ʻaai fua e kopi i le faʻamatala o le fesoʻotai',
    backendOutOfDateTitle: 'E lē tuʻimau ai le backend',
    backendOutOfDateMessage:
      'E sili tuʻaʻi le backend o OpenAmer i se faʻatupunga o le desktop nei, ʻe ono ʻe se ʻaʻoga lelei. Whakamou ia i faʻamou ai.',
    installMethodUnsupportedTitle: 'E le faʻaogaina le auala o le faʻaputu',
    updateOpenAmer: 'Whakamou OpenAmer',
    updateReadyTitle: 'E tali faʻamou',
    seeWhatsNew: 'Vaa o ai mea fou',
    errors: {
      elevenLabsNeedsKey: 'E tofiʻa e ElevenLabs STT i le ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs e salaga ki na tavutini API (401).',
      gatewayAuthFailed: 'Auta i vakarorogo i tuilevaka — tio ki na API_SERVER_KEY.',
      methodNotAllowed:
        'Na irawa ni desktop e sega ni talia na kerekere oya (405 Method Not Allowed). Tovolea mo tekivu tale na OpenAmer Desktop.',
      microphonePermission: 'E salaga na vakataleka o mikrofoni.',
      openaiRejectedApiKey: 'OpenAI e salaga ki na tavutini API.',
      openaiTtsNeedsKey: 'OpenAI TTS e needi na VOICE_TOOLS_OPENAI_KEY na OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `Sega ni ciqomi na API key ena OpenAI (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Vakaconfigure na lali-korotu vakatomo na node lali.',
      couldNotStartSession: 'E bale na vakatubuke o na seshen lali',
      microphoneAccessDenied: 'E salaga na mana o mikrofoni.',
      microphoneConstraintsUnsupported: 'E sega ni supporti na vakasa o mikrofoni o na ga vikoro.',
      microphoneFailed: 'E tuilevaka na mikrofoni',
      microphoneInUse: 'E vakatarai na mikrofoni ki na aplikashini e to ni.',
      microphonePermissionDenied: 'E salaga na vakataleka o mikrofoni.',
      microphoneStartFailed: 'E bale na vakatubuke o na rekoti mikrofoni.',
      microphoneUnsupported: 'E sega ni supporti na runtime o na rekoti mikrofoni.',
      noMicrophone: 'E sega ni makrofoni.',
      noSpeechDetected: 'E sega ni koro e vakamamatamata',
      playbackFailed: 'E tuilevaka na tawaseva lali',
      recordingFailed: 'E tuilevaka na rekoti lali',
      transcriptionFailed: 'E tuilevaka na vakututubuki o na lali',
      transcriptionUnavailable: 'E sega ni saqiti na laivoti vaka vosa.',
      tryRecordingAgain: 'Tale ni saqiti.',
      unavailable: 'E sega ni saqiti na vaka vosa.'
    },
    native: {
      approvalTitle: 'E gaga na whakamana.',
      approveAction: 'Whakamana',
      rejectAction: 'Tolakava',
      inputTitle: 'E gaga na vakatawa.',
      inputBody: 'E vakatarawaitari na OpenAmer e na valo ni o.',
      turnDoneTitle: 'E oti na OpenAmer',
      turnDoneBody: 'E valevu na valo.',
      turnErrorTitle: 'E gau na hoko.',
      backgroundDoneTitle: 'E oti na kaosi ni mate eneo te muma.',
      backgroundFailedTitle: 'E gau na kaosi ni mate eneo te muma.',
      creditsTitle: 'Viyo'
    },
    more: count => `${count} e ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} vakayawa e ${count === 1 ? '' : 's'} e sa vakayawa.`
  },
  billingBlock: {
    titleOpenamer: 'E sega na viyo o OpenAmer.',
    fallbackMessage: 'E sega na viyo o noga account. Addi na viyo kei na hoki.',
    openBilling: 'Sura na nadi vakabauti',
    addCredits: 'Addi na viyo',
    dismiss: 'Tudua',
    titleProvider: provider => `Sega ni tiko na credit — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Caka na kasa ni to-kasa.',
    showSidebar: 'Rodo na pakauka',
    search: 'Suqe',
    searchTitle: 'Suqe na sesioni, kilau, ni ga',
    swapSidebarSides: 'Vakacuruvuru na toka ni pakauka',
    swapSidebarSidesTitle: 'Vakacuruvuru na toka ni sesioni ni kebeleti ni vakabuka',
    hideRightSidebar: 'Lolo na pakauka ni tokaright',
    showRightSidebar: 'Rodo na pakauka ni tokaright',
    muteHaptics: 'Cakala na haptics',
    unmuteHaptics: 'Dauka na haptics',
    openSettings: 'Kuva na tekiti',
    openStarmap: 'Kuva na graph ni manya',
    openKeybinds: 'Lakovi vakacutecu',
    layoutEditor: 'Vakayavesi na layout',
    layoutEditorTitle: 'Qauqau ni layaouti — ⌘-qiqiri e vola na layaouti',
    minimize: 'Vakalailai',
    maximize: 'Vakalevu',
    closeWindow: 'Vakaoti'
  },
  keybinds: {
    title: 'Lakovi vakacutecu',
    search: 'Suqe na lakovi vakacutecu…',
    rebind: 'Sivita',
    reset: 'Seti vei ni tara',
    resetAll: 'Seti vei',
    pressKey: 'Cudrau na vitesa…',
    set: 'Vakabarahi',
    categories: {
      composer: 'Vakakirike',
      profiles: 'Vakacaucau',
      session: 'Vakayari',
      navigation: 'Taonavigationi',
      view: 'Vakataimani'
    },
    actions: {
      'keybinds.openPanel': 'Openi vakabuka vakavosa',
      'nav.commandPalette': 'Openi vakabuka kaukeu',
      'nav.commandCenter': 'Openi vakabuka kaukeu',
      'nav.settings': 'Openi vakabuka',
      'nav.profiles': 'Openi vakacaucau',
      'nav.skills': 'Openi vakasaq',
      'nav.messaging': 'Openi vakarorogo',
      'nav.artifacts': 'Openi vakayotogi',
      'nav.cron': 'Openi vakatau',
      'nav.agents': 'Openi vakatawa',
      'session.new': "Vakayari va'o",
      'session.newTab': "Tabo vakayari va'o",
      'session.newWindow': "Windows va'o",
      'session.next': 'Vakayari ka tu ni',
      'session.prev': 'Taumaga oqo kina',
      'session.slot.1': 'Fasilita ki sesi kutai 1',
      'session.slot.2': 'Fasilita ki sesi kutai 2',
      'session.slot.3': 'Fasilita ki sesi kutai 3',
      'session.slot.4': 'Fasilita ki sesi kutai 4',
      'session.slot.5': 'Fasilita ki sesi kutai 5',
      'session.slot.6': 'Fasilita ki sesi kutai 6',
      'session.slot.7': 'Fasilita ki sesi kutai 7',
      'session.slot.8': 'Fasilita ki sesi kutai 8',
      'session.slot.9': 'Fasilita ki sesi kutai 9',
      'session.focusSearch': 'Dauka sesis',
      'session.togglePin': 'Tubo/Odutuboa oqo sesi kina',
      'workspace.newWorktree': 'Vakabau va‘o',
      'composer.focus': 'Vakina komposera',
      'composer.modelPicker': 'Vokai ni model',
      'composer.voice': 'Tohi/Tositia vakaberesani lewa',
      'view.toggleSidebar': 'Fasilita taubalaba ni sesis',
      'view.toggleRightSidebar': 'Fasilita taubalaba ni fa',
      'view.toggleReview': 'Fasilita taubalaba ni vakatilailai',
      'view.showFiles': 'Dai fa',
      'view.showTerminal': 'Fasili on/off na terminal',
      'view.newTerminal': 'Terminal ova',
      'view.nextTerminal': 'Terminal cake',
      'view.prevTerminal': 'Terminal mua',
      'view.closeTerminal': 'Katakara na terminal',
      'view.terminalSelection': 'Vakasaa na terminal e filif ki na komoposa',
      'view.closeTab': 'Katakara na tab',
      'view.reopenTab': 'Soso tale na tab e katakara',
      'view.flipPanes': 'Vakacurucuru na saidaba',
      'appearance.toggleMode': 'Fasili na madula/moumou',
      'profile.default': 'Vakasawisea ki na parafil ki ni levu',
      'profile.switch.1': 'Vakasawisea ki na parafil 1',
      'profile.switch.2': 'Vakasawisea ki na parafil 2',
      'profile.switch.3': 'Vakasawisea ki na parafil 3',
      'profile.switch.4': 'Vakasawisea ki na parafil 4',
      'profile.switch.5': 'Vakasawisea ki na parafil 5',
      'profile.switch.6': 'Vakasawisea ki na parafil 6',
      'profile.switch.7': 'Vakasawisea ki na parafil 7',
      'profile.switch.8': 'Vakasawisea ki na parafil 8',
      'profile.switch.9': 'Vakasawisea ki na parafil 9',
      'profile.switch.10': 'Vatogia ki profili 10',
      'profile.switch.11': 'Vatogia ki profili 11',
      'profile.switch.12': 'Vatogia ki profili 12',
      'profile.switch.13': 'Vatogia ki profili 13',
      'profile.switch.14': 'Vatogia ki profili 14',
      'profile.switch.15': 'Vatogia ki profili 15',
      'profile.switch.16': 'Vatogia ki profili 16',
      'profile.switch.17': 'Vatogia ki profili 17',
      'profile.switch.18': 'Vatogia ki profili 18',
      'profile.next': 'Profili ni kamosi',
      'profile.prev': 'Profili ni oti',
      'profile.toggleAll': 'Togoli ega ni profili dina',
      'profile.create': 'Krechti profili',
      'composer.send': 'Vakau mesi',
      'composer.newline': 'Vakauru rerekekai',
      'composer.steer': 'Vatauraua i vakarakaraga e tora',
      'composer.queue': 'Vakabwaiti mesi',
      'composer.sendQueued': 'Vakau i vakarakaraga ni kamosi e vakabwaiti',
      'composer.mention': 'Vakamamaca fao, folodo, URL',
      'composer.slash': "Paleti ni komando '/'",
      'composer.help': 'Awa vakarakarakasa vavoo',
      'composer.history': 'Sui na popover / hisetori',
      'composer.cancel': 'Katakalo popover · vakabaka i vakayaga'
    },
    subtitle: open => `Kiliki e na shortcut me veisau · ${open} me rawa ni rawa tale na panel oqo.`,
    conflictWith: label => `Vakayagataki talega ena “${label}”`
  },
  language: {
    label: 'Gagana',
    description: 'Fidilia te gagana ki te interfisi a desktop.',
    saving: 'E gangani te gagana…',
    saveError: 'Ko yawa ki na vakadeva i gagana.',
    switchTo: 'Fasousa gagana',
    searchPlaceholder: 'Ona gagana…',
    noResults: 'E se taro na gagana'
  },
  settings: {
    closeSettings: 'Katakalo i nisetup',
    exportConfig: 'Eksposta i te konfigurasi',
    importConfig: 'Impoti i te konfigurasi',
    resetToDefaults: 'Faselevele ki na tautoga',
    resetConfirm: 'Faselevele i nisetup kece ki na tautoga a OpenAmer?',
    exportFailed: 'Ko yawa ki na eksposta',
    resetFailed: 'Ko yawa ki na faselevele',
    nav: {
      providers: 'Vakamemaca',
      providerAccounts: 'Vakaisaga',
      providerApiKeys: 'I takete API',
      providerCustomEndpoints: "Taua fa'apitokai",
      gateway: 'Viti maliti',
      apiKeys: 'Instruments & Mesi',
      keybinds: 'Tohotohi kikifikate',
      keysTools: 'Instruments',
      keysSettings: "Fa'atonutau",
      archivedChats: 'Talanoa lautarake',
      about: 'Moa',
      billing: 'Puni',
      notifications: 'Fakamōhiga',
      plugins: 'Polaxini',
      mcp: 'MCP',
      groups: {
        chat: 'Veivosaki & isau',
        connect: 'Voleka & ki',
        behavior: 'Itovo',
        surface: 'Veimata',
        system: 'Vakarau'
      },
      appearanceViews: {
        display: 'Vakaraitaki',
        language: 'Vosa',
        pet: 'Itokani',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Ivakarau bibi',
        fallback: 'Ivakarau ni sosomi',
        auxiliary: 'Ivakarau ni veivuke',
        subagents: 'Ajeni lailai',
        moa: 'Vakalutulutu ni Ajeni'
      }
    },
    plugins: {
      empty: 'E sega na kawenaka desktop e lomawai.',
      kinds: {
        bundled: 'e tukuna',
        disk: 'ki diski',
        runtime: 'ki na ga'
      },
      title: 'Polaxini laukalakai',
      blurb:
        "Fa'extensions UI e loo ki lenei app — e fa'awase ena build, se e ulu ki lenei foloda `desktop-plugins` (e lua mo na e tusa `OpenAmer` e writes). Fakaseya e movetotoka plugin ki seutea mo e fa'asa mo na toe tu.",
      openFolder: 'Toki lenei foloda polaxini',
      rescan: 'Toe lau',
      reveal: "Faka'ataraina ki lvei kaimani",
      enable: 'Fakamumui',
      disable: 'Fakaseya',
      failed: 'E tu kakahi',
      count: n => `${n} installerat`,
      manage: 'Vakasaqasaqa na plugin ni ejenta'
    },
    notifications: {
      title: 'Moeka',
      intro:
        'Moeka desktop a gena, kesi mai na moeka a tikidara. Oqo moeka o ga kompyuta — e tofa na seti o ga kompyuta e tofa.',
      enableAll: 'Sewisea na moeka',
      enableAllDesc: 'Swichi matua. Katako o ni mumina na moeka ka lalo.',
      focusedHint: 'E lalawa tikali na moeka oti ki na ga e a OpenAmer e loma.',
      kinds: {
        approval: {
          label: 'E lava na matani',
          description: 'E na takete na fakamau me matani ka tokotoka.'
        },
        input: {
          label: 'E lava na input',
          description: 'E hia OpenAmer na dotsi ka e gaganivi na paswod ka secret.'
        },
        turnDone: {
          label: 'E vala na tisili',
          description: 'E oti na ka ki na ga e a OpenAmer e loma.'
        },
        turnError: {
          label: 'E gau na ka',
          description: 'E oti na ka e a gaga.'
        },
        backgroundDone: {
          label: 'E oti na ka i loma',
          description: 'E oti na fakamau terminal i loma.'
        },
        credits: {
          label: 'Moeka vakabond',
          description: 'O suspendi na fusi vakarau, se o vakarau kina.'
        }
      },
      test: 'Vakarau na pule vakarai',
      testTitle: 'OpenAmer',
      testBody: 'E vakatokotona na vakarau vakarasi.',
      testSent:
        'I kana e sa vakarau. I kana e sega e rau, tikodra na vakarau vakarasi ni vakama OS, Tautaua/Ei Vakarau.',
      testUnsupported: 'E sega ni kudei na vakarau vakarasi vakaboronagi.',
      completionSoundTitle: 'Revo ni Oti',
      completionSoundDesc: 'E taukea le revo ni oti na vakarau vakatawa. O fili na preset vakarau vakatokotona e kina.',
      completionSoundPreview: 'Sikura'
    },
    searchPlaceholder: {
      keys: 'Ie vakasei e tauka API...',
      mcp: 'Ie vakasei e tauka MCP...',
      sessions: 'Ie vakasei e tauka vakarorogoesi...',
      about: 'I OpenAmer Guduri',
      config: 'Teu na goro...',
      gateway: 'Fetokai ki te kila...'
    },
    modeOptions: {
      light: {
        label: 'Mama',
        description: 'Mama'
      },
      dark: {
        label: 'Bena',
        description: 'Eni iva ni loloma'
      },
      system: {
        label: 'VSystems',
        description: 'Tautau na folutau ni OS'
      }
    },
    appearance: {
      title: 'Folutau',
      intro:
        "E desktop kei na nafua mona. E na faananoa e na mama na mode, ka ono e theme na kula ni ma'adina na vakamamaca na chat.",
      colorMode: 'Mama ni Kula',
      colorModeDesc: 'E vakachoice e mode e tu vak forever, na `OpenAmer` e matali na vakarorogoesi ni v Systems.',
      toolViewTitle: 'Folutau ni Vakaitau',
      toolViewDesc: 'E na vakabisese e Product e tauka raw ni vakaitau; e na parataki e Technical e input/output kei.',
      uiScaleTitle: 'Vakaraba ni UI',
      translucencyTitle: 'Mamaca ni Viti',
      translucencyDesc: 'Vakamatata e desktop na lalai ni viti kei. macOS kei Windows kei.',
      backdropTitle: 'Lave e Chat',
      backdropDesc: 'E ni makawa na image ni tau vake e kea na vakaroro.',
      pet: {
        intro:
          'Vakoritori maskati `petdex` e fulei e le ga ka vakatawa na ga e rade e vakayali iravi, e dena na vakarokoroko, ka e loloma ki na vihise.',
        restartHint:
          'E gaga na kauti ki na restart vakavovovu — e sa tu na ga o rae e a adda na feature. Lau ki OpenAmer, ka toe opening, ka dokolo na ni.',
        on: 'E',
        off: 'Lasi',
        scaleTitle: 'Vakabari',
        scaleDesc: 'Suo na vakabari o le maskati e fulei. E vakayali vaka totokonai.',
        roamTitle: 'Lakalaka',
        roamDesc: 'Voisili maskati e nafidali na gatuwa ki nona i lalo, ge e no gaga.',
        chooseTitle: 'Fili e kauti',
        chooseDesc: 'O fili e na vakayali (kana e vuli) ka e gaga.',
        searchPlaceholder: 'Dakuci kauti…',
        unreachable: 'E sa dui na levu o le `petdex`. Dakuci na connection, ka toe opening na ni.',
        installedTag: 'e vakayali',
        generatedTag: 'e vakaburu',
        deleteBody: 'O sa taulevu na kauti — e sa gafa na vakayali.',
        deleteConfirm: 'Caka',
        renameTitle: 'Vakabunibuni kauti',
        renamePlaceholder: 'Vosa na kauti',
        renameSave: 'Vakatoro',
        noneAvailable: 'E sega ni kauti e sa rawa na vakagaga.',
        turnOnFailed: 'Eda tu ga qarqe le pet.',
        turnOffFailed: 'Eda tu ga muta le pet.',
        title: 'Manu',
        noMatch: query => `Sega ni tiko na pet e vaka “${query}”.`,
        countCapped: (cap, total) => `Vakaraitaki ${cap} mai na ${total} — volai me rawa ni kunea.`,
        count: n => `${n} dýr${n === 1 ? '' : 's'}.`,
        uninstall: name => `Muci ${name}`,
        delete: name => `Muci ${name}`,
        deleteTitle: name => `Muci ${name}?`,
        rename: name => `Veisaui na yaca ${name}`,
        exportPet: name => `Eksportera ${name}`,
        adoptFailed: slug => `Sega ni rawa ni adopt ${slug}`,
        uninstallFailed: slug => `Sega ni rawa ni uninstall ${slug}`,
        renameFailed: slug => `Sega ni rawa ni veisaui na yaca ${slug}`,
        exportFailed: slug => `Sega ni rawa ni export ${slug}`
      },
      embedsTitle: 'Tauera vakai',
      embedsDesc:
        'E loadi na tauvaka vakalevu mai na site mai vakavanou (YouTube, X, …). Na “Tarohia” e vakadrau na vakatau ki oti na koe vakatokona na site tayataya; na “Vakariteki” e loadi vakariteki; na “Mati” e vakadeu na linki tasala.',
      embedsAsk: 'Tarohia',
      embedsAlways: 'Vakariteki',
      embedsOff: 'Mati',
      product: 'Vakasa',
      productDesc: 'Veitakati vakaviti veivakasa na kani a nga iraka.',
      technical: 'Tekinika',
      technicalDesc: 'E vakauru na argumenti tasala, na resulti, ma na kii tikakika levu.',
      themeTitle: 'Vakaviti',
      themeDesc: 'Na palette ta desktop vakarikodi. Na vakaviti tauvola e vakaitau ena levu.',
      installTitle: 'Instali mai VS Code',
      installDesc:
        'Peste i na ID a na extension a na Marketplace (e.g. dracula-theme.theme-dracula) ke vakaviti na palette ta desktop.',
      installButton: 'Instali',
      installing: 'E instali…',
      installError: 'E ivali na instali a na vakaviti.',
      removeTheme: 'Aisea na vakaviti',
      importedBadge: 'Vakairau',
      installPlaceholder: '`publisher.extension`',
      uiScaleDesc: (percent: number) =>
        `Veisaui na size ni volavola kei na controls ena app vakatovata. Cmd/Ctrl vata kei na +, - kei na 0 e rawa talega. Sa tiko: ${percent}%.`,
      embedsReset: (count: number) => `Endursetja ${count} loyvdu ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Save-i me na profile ${profile} — na profile yadua e tiko na nona theme.`,
      installed: name => `Sautu na “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Droka neon ena loaloa — terminal ni matrix',
        ember: 'Damudamu katakata kei na kopa — ivakarau ni valenikaukamea',
        midnight: 'Karakarawa-violet titobu kei na vakaivotavota malumu',
        mono: 'Grayscale savasava — vakalailai ka vakatau',
        openamer: 'Glass neutral kei na vakaivotavota karakarawa ni OpenAmer',
        'openamer-2026': 'Grey neutral, cakacaka voleka loaloa, komposa ni pil — na ivakarau ni 2026',
        slate: 'Bluu slate malumu — theme ni daivelopa yalova',
        'openamer-2027': 'Kanisa tiko tiko, obsidian dark, one blue signal — the 2027 standard'
      },
      themeSearchPlaceholder: 'Vakasaqara na nomu themes se na VS Code Marketplace…',
      themeMarketplaceTag: 'Mai na VS Code Marketplace'
    },
    sections: {
      model: 'Siseto',
      chat: 'Talanoa',
      appearance: 'Vakalutui',
      workspace: 'Sopolitoa',
      safety: 'Tautaua',
      memory: 'Manatu & Vakadivuva',
      voice: 'Revo',
      advanced: 'Vakauku'
    },
    config: {
      none: 'Walea',
      noneParen: '(walea)',
      builtinOnly: 'Walea ki na mea vakabuti pe',
      notSet: 'E a seti',
      commaSeparated: 'ni lewa e koma e tuata',
      loading: "Okamautu na fa'akava ni `OpenAmer`...",
      emptyTitle: "E le levu levu e fa'akava.",
      emptyDesc: 'E a i tokai na tulou e saa vakayoyoyou.',
      failedLoad: "E a lavo na fa'akava e okamautu.",
      autosaveFailed: "Te sa'akapi fua e a lavo.",
      imported: "U sa importu na fa'akava",
      invalidJson: "E a bula na `JSON` ni fa'akava",
      keepAwakeTitle: "Tauma na computer vaka'oqagai.",
      keepAwakeDesc: 'Bocega na computer ni manoko vakaviti o kodo vakaviti. E rili ga na vala.'
    },
    credentials: {
      pasteKey: 'Vakapasi ki',
      optional: 'A se ka gani tu',
      enterValueFirst: 'Enerima na lewa e toka vodoe.',
      couldNotSave: 'E a tawa na vakaputukau ni vakama.',
      remove: 'M.havei',
      getKey: 'Mai ki na mokuli',
      saving: 'Teitaki',
      pasteLabelKey: label => `Paste-i na key ${label}`
    },
    about: {
      heading: 'OpenAmer Teisevu',
      versionUnavailable: 'Eda pulafu na vijisioni.',
      updates: 'Na isusutusi',
      checkNow: 'Vilailai levu',
      checking: 'Eda vilaila…',
      seeWhatsNew: 'Vilailai na foou',
      updateNow: 'Susutusi levu',
      releaseNotes: 'Na vakaoteri',
      onLatest: 'Eda tu na vijisioni ka tauri.',
      installing: 'Eda kautohi na susutusi.',
      cantUpdate: 'E gisti i vakayagoa na vakayagoa e malolo loma ni app.',
      cantReach: 'Eda yago na server ni susutusi.',
      tapCheck: 'Caka na "Vilailai levu" kei na wilivili na susutusi.',
      justNowSuffix: '· vei levu',
      automaticUpdates: 'Na susutusi otautu',
      automaticUpdatesDesc:
        'E vilaila na OpenAmer na susutusi otautu i loma, ka e vakamama na galo kei na susutusi e sa valivali.',
      never: 'Kabani',
      justNow: 'vei levu',
      version: value => `Útgáva ${value}`,
      updateReady: count => `Sautu na update vou (${count} change${count === 1 ? '' : 's'} e tiko).`,
      lastChecked: age => `Sautu na check tikoga ${age}`,
      branchCommit: (branch, commit) => `Greina ${branch} · Commit ${commit}`,
      minAgo: count => `${count} minuttir síðan`,
      hoursAgo: count => `${count} auwa sa oti`,
      daysAgo: count => `${count} siga sa oti`
    },
    envActions: {
      credentialActions: 'Veitaki na kredentitio',
      manageInKeys: 'Vakaitaua ki na Keys API',
      docs: 'Vakaitaua',
      hideValue: 'Fuli na vai',
      revealValue: 'Nakita na vai',
      replace: 'Sostuu',
      set: 'Vakauru',
      clear: 'Puri',
      actionsFor: label => `Na actions me na ${label}`
    },
    gateway: {
      loading: 'E okauti na teitaki vakabauti...',
      unavailableTitle: 'E sega ni kama na teitaki vakabauti',
      unavailableDesc: 'E sega ni kama na palaka IPC vakadesktop na teitaki vakabauti.',
      title: 'Vakabauti',
      envOverride: 'Vakatau mai na manawa',
      intro:
        'By default, e na startu na OpenAmer Desktop na gateway vakatoa ni korolei. Vakabauti ki na gateway e noho mude na app vakabauti ki na backend OpenAmer e sa tu, e toke i se iva? Vakabauti ki na backend e toke i se iva na proxy a trust. Lomaho na profile lalo ni vakauru na host vakatoa nona.',
      appliesTo: 'E vakaitau ki',
      allProfiles: 'Na profile kei',
      defaultConnection: 'Na vakabauti tautokofefe ki na profile kei e sega ni nona override.',
      envOverrideTitle: 'Na mukti vakamanawa e vakabauti na sesesõ vakadesktop nei.',
      envOverrideDesc:
        'Yavesa na OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN vakabauti e sa vakaisa lalo.',
      cloudNoAgents: {
        before: 'E se le vakayali e lo koniseta. Tukua e du i roto i le',
        linkText: 'vakapoti OpenAmer',
        after: ', ka taketesi.'
      },
      cloudRefresh: 'Taketesi',
      cloudConnect: 'Koneketa',
      cloudConnecting: 'E sa koneketa…',
      cloudDiscoverFailed: 'E du e uta levu na vakayali OpenAmer Cloud ni vakayau',
      cloudConnectFailed: 'E du e koneketa ki na vakayali e',
      cloudSignInFailed: 'E du makase na cumu ki OpenAmer Cloud',
      cloudSignedOutTitle: 'E sa mua na OpenAmer Cloud',
      cloudSignedOutMessage: 'E sa tekisece na vakasesega OpenAmer Cloud.',
      cloudConnectedTitle: 'E sa koneketa',
      cloudConnectedPill: 'E sa koneketa',
      cloudAgentProvisioning: 'E sa vakarakorowega…',
      remoteUrlTitle: 'URL ni saa tu levu',
      remoteUrlDesc: 'URL tan levu na tutaba lomapane tu levu. E tu na lomadede e mua, oqo na /openamer.',
      probing: 'E sa vakadidike se vakama na vakapoti e…',
      probeError: 'E du e saia mai vei na vakapoti e. Vakadidike na URL — na vakama e na vosa kieda e sa responds.',
      signedIn: 'E sa cumu',
      signIn: 'Cumu',
      signOut: 'Cau',
      authTitle: 'Autentikasi',
      authSignedInPassword:
        'E gvee vakabuka kei e tilivongeni a vitesau ni. Oti vakamamaru; e novi vakaroroko kautani a sesio.',
      authSignedInOauth: 'E vakabuka OAuth a vitesau ni. Oti vakamamaru; e novi vakaroroko kautani a sesio.',
      authNeedsPassword: 'E gvee vakabuka kei e tilivongeni a vitesau ni. Cau ka vakamamaru lvei a desktop app ni.',
      tokenTitle: 'Viti ni sesio',
      tokenDesc:
        'E viti ni sesio ni dasibodi e vakabukai na REST kei na WebSocket. Tukuni e na tu na qarawasewa a viti.',
      savedToken: 'e qarawasewa',
      pasteSessionToken: 'Lutu e viti ni sesio',
      testRemote: 'Vakatesti te vitesau iremote',
      saveForRestart: 'Vakabuka ki na vosa ni toe levu',
      saveAndReconnect: 'Vakabuka ka reconnect vakaui',
      diagnostics: 'Vakadignostiki',
      diagnosticsDesc: 'Vakarasa na desktop.log e manajere fa ni vakabuka — e gaga na levu e tu na vitesau.',
      openLogs: 'Vakabuka na log',
      incompleteTitle: 'E titi na vitesau iremote',
      incompleteSignIn: 'Vakaurau e URL iremote ka cau vakatau na switch vitesau iremote.',
      incompleteToken: 'Vakaurau e URL iremote kei e viti ni sesio vakatau na switch vitesau iremote.',
      incompleteSignInTest: 'Vakaurau e URL iremote ka cau vakatau na vakatesti.',
      incompleteTokenTest: 'Vakaurau e URL iremote kei e viti ni sesio vakatau na vakatesti.',
      enterUrlFirst: 'Daqamaka e URL mamao lai.',
      restartingTitle: 'Kea sarusara na yavosa ni te hoko',
      savedTitle: 'E saqatova na teitulavi ni te hoko',
      restartingMessage: 'Na OpenAmer Desktop e na tubu kina na teitulavi e saqatova — e sa noni na shell.',
      savedMessage: 'E saqatova ki na sarusara ka te kede.',
      reachableTitle: 'E sa tu na hoko ni te hoko mamao',
      signedOutTitle: 'I sa tubu',
      signedOutMessage: 'E sa tudei na sesini ni te hoko mamao.',
      failedLoad: 'E sa gaga na load ni na teitulavi ni te hoko',
      signInFailed: 'E sa gaga na sign-in',
      signOutFailed: 'E sa gaga na sign-out',
      testFailed: 'E sa gaga na vakatokotoka ni te hoko mamao',
      applyFailed: 'E sa gaga na apply ki na teitulavi ni te hoko',
      saveFailed: 'E sa gaga na save ni na teitulavi ni te hoko',
      sshTitle: 'Hoko mai ki SSH',
      sshDesc:
        'Na OpenAmer e sa launch ki te host mamao ki SSH ka tuni ki na app ni vakadeu — e gaga na levu. E gaga na moni ki te host e SSH e vuagi ki grogoti.',
      sshTrustHint: 'Na ki noni na ki ni te host e trust ka pin — na gaga e mua na vakalutu.',
      sshHostTitle: 'Srua',
      sshHostDesc: '`user@host`, se na irini Host mai na `~/.ssh/config`.',
      sshHostPick: 'Digitaka e dua na host…',
      sshHostPickTitle: 'Hosita',
      sshHostPickDesc: 'E ia na hosita aliasi mai `~/.ssh/config`, na Toa mo vakatauraga e kina.',
      sshHostCustom: 'Toa (vakatauraga)…',
      sshUserTitle: 'Kay',
      sshUserDesc: 'E tubu = `~/.ssh/config` na kay e tauri.',
      sshUserPlaceholder: 'mai `~/.ssh/config`',
      sshPortTitle: 'Matakone',
      sshPortDesc: 'E tubu = 22 na matakone o `~/.ssh/config`.',
      sshKeyTitle: "Fa faka'identity",
      sshKeyDesc: 'Ala o ki e ki yagisagi. E tubu = `ssh-agent` na `~/.ssh/config`.',
      sshOpenAmerPathTitle: 'Ala o `OpenAmer` (naivo)',
      sshOpenAmerPathDesc: 'Ala oti o ki e binary e wareware o `openamer`. E tubu = vakadewa.',
      sshOpenAmerPathPlaceholder: 'Vakadewa',
      sshTestConnection: 'Doko SSH',
      sshConnect: 'Cicilabala',
      sshButtonsHint: 'E vaka-NEXT na kama tuvalu oqo. O na cicilabala na yawa ni.',
      sshIncompleteHost: 'Vakoroisau e kina na hosita o SSH.',
      sshErrUnreachable:
        'E gaga na dogobuva e cicilabala ki na hosita e ga over SSH. Nakita na hosita, na matakone, na network.',
      sshErrAuth:
        'E manawa na fakafotu o SSH. Vakoload e ki yagisagi ki na `ssh-agent` (`ssh-add`) na vakawinaya e `IdentityFile` ki `~/.ssh/config` — e vakatau na `OpenAmer` na `ssh` se rawa vakina.',
      sshErrHostKey:
        'E suli na ki hosita talu e na yawa o na cicilabala tuvalu. Vakadokodoka na vakarorogo e na tamana, ka gava na `ssh-keygen -R <host>` ka cicilabala tale.',
      sshErrNotInstalled:
        'Egei e instalasi `OpenAmer` ki te host remote. Instalasi ki reena (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) ki na seti te `OpenAmer` path.',
      sshErrPlatform:
        'E se faa tau na plataforma remote. E faa tau na `OpenAmer Desktop SSH mode` ki noda `Linux`, `macOS`, ma `Windows` remote.',
      sshErrTimeout: 'E mavea le fihiki `SSH`. E possible se e legei te host ka e moe.',
      sshErrUpdateRequired: 'Whakamupua le `OpenAmer` ki te host remote ka mua ni ka connect ki na `Desktop SSH`.',
      sshErrUnknown: 'E kama e mavea le fihiki `SSH`.',
      modeTitle: 'Moq vakatubutuba',
      localTitle: 'Gateway viti',
      localDesc: 'Tovo i OpenAmer backend vakapribati ki localhost. Ko na e matamata, ka ganoa lali ki ni tarawau.',
      inheritTitle: 'Vakay gateway e matamata',
      inheritDesc: 'Tuma i vakayoverride ʻo ʻe profile ni ka vakay vakatubutuba e matamata.',
      remoteTitle: 'Gateway i ʻoga',
      remoteDesc: 'Caksu i vaka-shell ʻo ni desktop ki i OpenAmer backend i ʻoga.',
      remoteAuthHint:
        'Gateway e loloi e vakayabo OAuth kioa usernames ia ni password; gateway e loloi ʻo ia e ganoa e vakayabo session token.',
      cloudDesc: 'Ulukuntu vakali ki OpenAmer Cloud ka vakay mai na drau ʻo ʻe account ʻo — kotoa ʻo ʻe URL vakabuka.',
      cloudSignIn: 'Ulukuntu ki OpenAmer Cloud',
      cloudSignedIn: 'Na ulukuntu ki OpenAmer Cloud',
      cloudNeedsSignIn: 'Ulukuntu ki OpenAmer Cloud ka vakasa ia na drau ʻo ʻe account ʻo.',
      cloudSignedInDesc: 'Na ulukuntu. Vakay mai i drau ni voso; e šūshita na session vakatawa.',
      cloudAgentsTitle: 'ʻO ʻe drau ʻo',
      cloudOrgPickerTitle: 'Vakay soqata',
      cloudOrgSelect: 'Vakay',
      cloudOrgChange: 'Vakay soqata',
      cloudLoadingAgents: 'E load tina ʻo ʻe drau…',
      cloudTitle: 'OpenAmer Voso',
      cloudSignInTitle: 'OpenAmer Voso',
      profileConnection: profile =>
        `Na connection oqo e vakayagataki ga ni “${profile}” na profile e sa active. Vulica na Use default gateway me rawa ni rawa na nona override.`,
      cloudOrgRole: role => `Itavi: ${role}`,
      cloudConnectedTo: name => `Connected ki na ${name}.`,
      cloudStatusLabel: status => `iTuvaki: ${status}`,
      signInWith: provider => `Saini vata kei na ${provider}`,
      authNeedsOauth: provider =>
        `Na gateway oqo e vakayagataka na OAuth. Saini vata kei na ${provider} me authorize na desktop app oqo.`,
      existingToken: value => `Token e tiko ${value}`,
      connectedTo: (baseUrl, version) => `Connected ki na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Rawa ni kunea: ${host} (${platform}) — OpenAmer e kunea`
    },
    keys: {
      loading: 'E loading na API keys ma na credentials...',
      failedLoad: 'E kama e loading na API keys',
      empty: 'Egei e faa konfiguracia i le categori ni.'
    },
    mcp: {
      loading: 'E loading na MCP servers...',
      failedLoad: 'E kama e loading te MCP config',
      nameRequiredTitle: 'E hia kei le igo',
      nameRequiredMessage: 'Vakaua le config key ki na MCP server ni.',
      objectRequired: 'E hia kei le JSON object te config o na server',
      invalidJson: 'E se totongi te MCP JSON',
      saveFailed: 'E kama e save',
      removeFailed: 'E kama e remove',
      gatewayUnavailableTitle: 'E legei te gateway',
      gatewayUnavailableMessage: 'Fihiki mai te gateway ka mua ni ka reload na MCP.',
      reloadedTitle: 'E reload na MCP tools',
      reloadedMessage: 'E faa tau na schema o nga ta tools ki nga hoko mata.',
      reloadFailed: 'Ta faila na toe laivi MCP',
      savedTitle: 'I vakabuna na server',
      newServer: 'Server i vou',
      reload: 'Toe laivi MCP',
      reloading: 'I laivi...',
      emptyTitle: 'Ta dua na server o MCP',
      emptyDesc: 'O addi na server o stdio ki na HTTP server',
      disabled: 'I kabongobongo',
      editServer: 'Vak edit na server',
      name: 'I vina',
      serverJson: 'JSON ni server',
      remove: 'Vak remove',
      saveServer: 'Vakabuna na server',
      test: 'Vak test na connection',
      testing: 'I test...',
      testFailed: 'Ta faila na connection',
      tabServers: 'Server',
      tabCatalog: 'Katalogi',
      catalogLoading: 'I load katalogi ni MCP...',
      catalogLoadFailed: 'Ta faila na load ni katalogi ni MCP',
      catalogEmpty: 'E sauqaqa na yawa ni katalogi.',
      catalogInstalled: 'Vakaitokani',
      catalogEnabled: 'Iloilo',
      catalogNeedsInstall: 'E gaga ni build',
      catalogInstall: 'Vakaisaea',
      catalogInstalling: 'E vakaisaea...',
      catalogEnvRequired: 'Ciciraka na mua e gaga ni vakaisaea.',
      statusConnecting: 'E fey...',
      statusNeedsAuth: 'E gaga na vakautu',
      statusError: 'Erima',
      statusOff: 'Cama',
      allServers: 'Sau i server',
      authenticatedTitle: 'E vakautu',
      waitingForBrowser: 'E vakatarawaiti na browser...',
      authenticate: 'Vakautu',
      unsavedConnect: 'E sa tau se save — goro `mcp.json` o kouta.',
      noOutput: 'E sauqaqa na cavuti.',
      savedMessage: name => `${name} ena cakacaka ni oti na vakavouci ni MCP.`,
      testOk: count => `Connected — ${count} tool${count === 1 ? '' : 's'} e rawa ni vakayagataka`,
      enableServer: name => `Vakayagataka ${name}`,
      disableServer: name => `Vakamalumutaka ${name}`,
      serverEnabled: name => `${name} sa vakayagataki — ena cakacaka ki na sesini vou.`,
      serverDisabled: name => `${name} sa vakamalumutaki — ena cakacaka ki na sesini vou.`,
      toggleFailed: name => `Sega ni rawa ni toggle ${name}`,
      catalogInstallStarted: name => `Sautu na ${name}... e rawa ni vakayagataki ena session vou ni oti.`,
      catalogInstallFailed: name => `Sega ni rawa ni install ${name}`,
      catalogEnvPrompt: name => `${name} sa gadreva na ivakadinadina`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} sa vakayagataki`,
      authenticatedMessage: (server, count) => `${server}: ${count} na i tuvaki`,
      enableTool: tool => `Vakalouya ${tool}`,
      disableTool: tool => `Vakavulavula ${tool}`
    },
    model: {
      loading: 'E loa na konfigurasi ni modeli...',
      appliesDesc:
        'E yaco ki na veitalanoa vou. Vakayagataka na digidigi ni model ena composer me veisautaki vakatotolo na veitalanoa sa oqo tiko.',
      provider: 'Kamuniaga',
      model: 'Tauka',
      applying: 'E lolotu...',
      defaultsLabel: 'Tautoga o gowe',
      reasoning: 'Fakalili',
      reasoningOff: 'Nomo',
      defaultsFailed: 'Utege n tautoga o gowe o e tauka',
      auxiliaryTitle: 'Tauka vakamama',
      resetAllToMain: 'Vakareseti voseva ki e tauka matua',
      auxiliaryDesc:
        'E tauka matua e gowe e vakayavi e taska vakamama. Vakabeke tauka to e taska tautoga o gowe o se vakachange.',
      setToMain: 'Vakatokotona ki e tauka matua',
      change: 'Vakania',
      autoUseMain: 'Oteta · vakayoga tauka matua',
      providerDefault: '(tautoga o gowe o te provideara)',
      fallbackAdd: 'Vakabeke tauka vakabeke',
      fallbackEmpty: 'A i tauka vakabeke — e vakayoga e tauka tautoga o gowe ka e e failu.',
      notInCatalog: 'e sau ki te tauka list o koo provideara — e ka nafusi e tauka vakabeke.',
      tasks: {
        vision: {
          label: 'Kite',
          hint: 'Analyis o e yawa'
        },
        web_extract: {
          label: 'Extract mai webe',
          hint: 'Tak summary o e peji'
        },
        compression: {
          label: 'Takomaga',
          hint: 'Cudrataki duai'
        },
        skills_hub: {
          label: "Ma' hubi o kōkōhā",
          hint: 'Dauka kōkōhā'
        },
        approval: {
          label: 'Fidua',
          hint: 'Fidua otomatika ena vakarakarataki smart'
        },
        mcp: {
          hint: 'Taliitiga tools MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Generesena yavoti',
          hint: 'Yavoti o sesiseni'
        },
        curator: {
          label: 'Kurata',
          hint: 'Ditakitaga vakaivagavoga o kōkōhā'
        }
      },
      moaDesc:
        'Vakarautaka na presets yaca e basika me vaka na models ena lalai ni Mixture of Agents. Na iVakaisosomi na model cakacaka - e qarava na yavu kece ni tool loop, ka sa na tarai na vuqa ni isau ni cakacaka ki na nona provider.',
      staleAux: (count, names, provider) =>
        `${count} itavi veivuke${count === 1 ? '' : 's'} (${names}) e cakacaka tikoga ena ${provider}, ka sega ena nomu model bibi.`,
      otherProviders: 'providers tale',
      setDefault: 'Vakatau na default',
      addPreset: 'Kurira na preset',
      addReference: 'Kurira na model veivakatau',
      aggregator: 'iVakaisosomi'
    },
    providers: {
      disconnectInTerminal: 'Katalei (e vakayaco na komodo e tawa na taro e terminal)',
      removedTitle: 'Na account e sa taro',
      noProviderKeys: 'Basi e tu na key e API e ga provider.',
      searchKeys: 'Dilo e provider…',
      noKeysMatch: 'Basi e provider e guri ki na dilo yi.',
      localEndpoint: {
        title: 'Endpoint e vakaviti / e vakatupu',
        description: 'Vakatau OpenAmer ki na endpoint e OpenAI-compatible (Zyphra, vLLM, llama.cpp, Ollama, keimodi).'
      },
      loading: 'E loloi na provider...',
      connectAccount: 'Soro na account',
      haveApiKey: 'E ia na API key se?',
      intro:
        'Curu yani ena dua na subscription — e sega ni API key mo kopitaka. OpenAmer e vakayacora na curu yani ena browser vei iko, eke ga ena app.',
      connected: 'I soro',
      collapse: 'Cudra',
      connectAnother: 'Soro na provider tale',
      otherProviders: 'Provider o\u2006lo',
      disconnect: 'Weaka',
      removeConfirm: provider => `Muci ${provider}?`,
      removeExternalGeneric: provider => `E vakategataki na ${provider} ena nona CLI — sereka e tiko kina.`,
      removeKeyManaged: provider => `E vakarautaki na ${provider} mai na API key. Sereka mai na API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Oqo e rawa ni vakayagataka na "${command}" ena terminal me muci na credential.`,
      removeTerminalRunning: provider => `Sautu na ${provider} disconnect ena terminal…`,
      removedMessage: provider => `Sa sereka na ${provider}.`,
      failedRemove: provider => `Sega ni rawa ni muci ${provider}`
    },
    sessions: {
      loading: 'E loloi na talanoa e sa toqa…',
      archivedTitle: 'Na talanoa e sa toqa',
      emptyArchivedTitle: 'Basi e na talanoa e sa toqa',
      emptyArchivedDesc: 'Toqa e na talanoa ba e loma kina.',
      unarchive: 'Doka',
      deletePermanently: 'Dilai ma na mudei',
      restored: 'E sa doka',
      autoArchiveTitle: 'Toqa vakautomatic na talanoa e tu luli',
      autoArchiveDesc:
        'Toqa vakautomatic na talanoa e sa no ita e levu. Na talanoa e vakabai basi e toqa na mudei, ka basi e taro — na talanoa e toqa qai vakavovodo kina.',
      autoArchiveDaysLabel: 'Toqa muri',
      autoArchiveDaysUnit: 'na mota e no tiko',
      autoArchiveFailed: 'E saa tauva e teuakina otomatika',
      defaultDirTitle: 'Direkoti vakaprojeka taucina',
      defaultDirDesc:
        'E na tibi na vao e tiko ki lisi ni soko ki se na tau na hoko. E kore e seti koe etoi, ka na tiko ki lisi ni kodo ni gome.',
      change: 'Vakalolo',
      choose: 'Fili',
      clear: 'Tikai',
      notSet: 'E saa seti',
      failedLoad: 'E saa kama e vao e teuakina',
      unarchiveFailed: 'E saa vakatala e weaka teuakina',
      deleteFailed: 'E saa vakatala e delete',
      updateDirFailed: 'E saa tauva direkoti taucina',
      clearDirFailed: 'E saa tikai direkoti taucina',
      archivedIntro:
        'Na ivakavakarautaki ni qasayabula sa dui-nanuma ni na saituva sa na cakacaka na veiyavayavakatani. Ctrl/⌘-qiqiri ni qasayabula vakaturaga e na saituva kina sa vakavunigami.',
      defaultDirUpdated:
        'Na nodra vakaleteniva ni waraki ni waraki e wasea — solia na qasayabula vaou (Ctrl/⌘+N) se na tu vei yaya',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Muci vaka-permanently na "${title}"? Sega ni rawa ni veisau tale oqo.`,
      defaultsTo: label => `Default ki na ${label}.`
    },
    toolsets: {
      loadingConfig: 'E kama e konfigurasi',
      savedTitle: 'E saa gadi e tikiti',
      removedTitle: 'E saa weaka e tikiti',
      set: 'Seti',
      notSet: 'E saa seti',
      selectedTitle: 'U ni fili e fakahoko',
      failedLoad: 'E saa kama e konfigurasi ni ilo',
      noProviderOptions: 'I toolset yo ni kawa tu na provider — gero ena kei na setup ou.',
      noProviders: 'A e gaga na provider vakatau ki na toolset yo.',
      ready: 'Vakatayari',
      needsSignIn: 'E gaga ni caki',
      needsSetup: 'E gaga ni vakaconfigi',
      openamerIncluded: 'E tokai na subscription OpenAmer — caki ki OpenAmer Portal vakaganado.',
      openamerAuthNeededTitle: 'Caki ki OpenAmer Portal',
      openamerAuthSignIn: 'Caki',
      openamerAuthDoneTitle: 'OpenAmer Portal e vakaoti',
      openamerAuthDoneMessage: 'I backend ou e subscription e tu na uloa.',
      openamerAuthFailed: 'I caki ki OpenAmer Portal e tawai oti',
      noApiKeyRequired: 'A e gaga na API key.',
      postSetupInstalledHint: 'E vakalutu. Vakaconfigi tani na levu e gaga.',
      postSetupRun: 'Vakaconfigi',
      postSetupRerun: 'Vakaconfigi tani',
      postSetupInstalled: 'E vakalutu',
      postSetupRunning: 'Vakalutu…',
      postSetupStarting: 'Vakatokani…',
      postSetupCompleteTitle: 'I vakaconfigi e oti',
      postSetupErrorTitle: 'I vakaconfigi e oti na ni levu.',
      webCapabilityUnset: 'Egaa tevaka',
      webUseForSearch: 'Kabana ki Tauka',
      webUseForExtract: 'Kabana ki Toho',
      webUsedForSearch: 'Moto ni Tauka',
      webUsedForExtract: 'Moto ni Toho',
      loadingModels: 'E loa na makasini…',
      modelSectionTitle: 'Makasini',
      modelInUse: 'E vakayaga',
      modelDefault: 'Taudeni',
      modelInactiveHint: 'Xilisa olo na moto ni tauka qe na vakayacovata na makasini.',
      modelSelectedTitle: 'E fili na makasini',
      terminalBackend: {
        sectionTitle: 'Moto ni Vakayacagaba',
        loading: 'E saqoqonu na moto ni vakayacagaba…',
        failedLoad: 'E manu se load na moto ni terminal',
        ready: 'E vakarevi',
        needsSetup: 'E gaga ni tevaka',
        unavailable: 'E do na ga',
        inUse: 'E vakayaga',
        selectedTitle: 'E fili na moto',
        needsSetupHint: 'E rawa na fili na moto oqo — na komoka e sega na raka kae oti na tevaka.',
        selectedMessage: backend =>
          `Na komandi ni terminal e cakacaka vakavua oqo ena ${backend}. E vakayagataki ena veisiga vou.`,
        failedSelect: backend => `Sega na vakavua na vakuna ${backend}`
      },
      savedMessage: key => `Sa vakavouretaki na ${key}.`,
      removedMessage: key => `Sa kautani na ${key}.`,
      failedSave: key => `Sega ni rawa ni save ${key}`,
      failedRemove: key => `Sega ni rawa ni muci ${key}`,
      failedReveal: key => `Sega ni rawa ni vakaraitaki ${key}`,
      removeConfirm: key => `Muci ${key} mai na .env?`,
      selectedMessage: provider => `Sa cakacaka na ${provider}.`,
      failedSelect: provider => `Sega ni rawa ni select ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Sa maroroi na ${provider}, ia e na sega ni vakayacori me yacova ni o sa curu ki OpenAmer Portal.`,
      postSetupHint: step =>
        `Na backend oqo e gadreva na one-time install (${step}). E cakacaka ena machine oqo — rawa ni luvu e vica na miniti.`,
      postSetupCompleteMessage: step => `Sa vakacurumi na ${step}.`,
      postSetupErrorMessage: step => `Vakavaka na ${step} log.`,
      postSetupFailed: step => `Sega ni rawa ni run na ${step} setup`,
      webSearchActive: backend => `Vaqaqa: ${backend}`,
      webExtractActive: backend => `Vakavotukanataki: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Sa qarava oqo na ${provider} na ${capability} ni mataveilawa.`,
      failedSelectCapability: provider => `Sega na vakavua na ${provider}`,
      modelCount: count => `${count} ivakaraitaki${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `E baleta na soqoni vou na ${model}.`,
      failedSelectModel: model => `Sega na vakavua na vakuna ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Idinia vakayadua',
      delete: 'Bokoca na idinia',
      emptyTitle: 'Sega ni idinia vakayadua',
      emptyDesc: 'Kuria e ruku na idinia e salavata kei OpenAI.',
      providerId: 'ID ni dausolia',
      endpointUrl: 'URL ni idinia',
      defaultModel: 'Ivakarau taumada',
      apiKey: 'Ki ni API',
      useForNewChats: 'Vakayagataka vei veivosaki vou',
      discover: 'Sosoqe modeli',
      newEndpoint: 'Punti vao'
    },
    computerUse: {
      checking: 'E tika na le Computer Use…',
      installHint: 'Instale i te cua-driver backend eno lalo ni vakayabi na mashine.',
      screenRecording: 'Recordi ni Screen',
      driverHealth: 'Te bula ni driver',
      ready: 'E ready na le Computer Use. Vakafesani agenti ki na capture e app e na click.'
    },
    uninstall: {
      dangerZone: 'Ero ni vakavovodo',
      confirm: 'Vakaconfirme e uninstall',
      action: 'Uninstalli OpenAmer',
      guiTitle: 'Uninstalli Chat GUI vakei',
      guiDesc: 'Remove i te desktop app. E stay na OpenAmer agent, na config, kei na chats.',
      guiConsequence: 'te desktop Chat GUI (te app vaka i na data)',
      liteTitle: 'Uninstalli GUI + agent, vakatau na data',
      liteDesc:
        'Remove i te app kei na OpenAmer agent, me vakatau na config, chats, kei na secrets vakade future reinstall.',
      liteConsequence: 'te Chat GUI kei na OpenAmer agent (e vakatau na config, chats, kei na secrets)',
      fullTitle: 'Uninstalli koto',
      fullDesc: 'Remove i te app, te agent, kei na data vakaivaka kei - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'KOTO - te Chat GUI, te OpenAmer agent, kei na config, chats, secrets, kei na logs vakaivaka'
    },
    billingUi: {
      threshold: 'Te threshold',
      thresholdAria: 'Te threshold ni auto-refill',
      reloadTo: 'Vakareload ki',
      reloadToAria: 'Te vakarokoroko ni auto-refill vakareload',
      turnOffQuestion: 'Cakacaka off i te auto-refill?',
      turnOff: 'Cakacaka off',
      disable: 'Vakadikiti',
      openVerification: 'Dolava na tabana ni vakadeitaki',
      dismiss: 'Bokoca',
      waiting: 'Wawa tiko na isema ni vakadeitaki…',
      verifyToContinue: 'Vakadeitaka mo tomani',
      openPortal: 'Dolava na portal',
      currentPlan: 'iTuvatuva oqo',
      scheduled: 'Sa virikotori',
      downgrade: 'Vakalailaitaka',
      backToBilling: 'Lesu ki na veisaumi',
      plans: 'iTuvatuva',
      noPlans: 'E sega ni dua na iTuvatuva e rawa ni veisautaki ena gauna qo.',
      tryAgain: 'Tovolea tale'
    },
    memoryProvider: {
      loadFailed: error => `Sa sega ni rawa ni lodi na ituvatuva ni memori: ${error}`,
      retry: 'Tovolea tale',
      loading: 'Sa lodi tiko na ituvatuva ni memori...',
      settingsTitle: label => `iTuvatuva ni ${label}`,
      pillSet: label => `Sa vakarautaki ${label}`,
      pillUnset: label => `${label} sega ni vakarautaki`,
      fullConfig: 'iVakarau taucoko…'
    }
  },
  skills: {
    skillArchivedTitle: 'Igo ni vakabeba',
    skillArchivedMessage: 'I vakatawa na `openamer curator restore`.',
    hub: {
      searchPlaceholder: 'Dodo i vakabivi ni igo',
      search: 'Dodo',
      searching: 'E dodo...',
      connectingHubs: 'E oko kina ki na vakabivi ni igo...',
      connectedHubs: 'Na vakabivi ni igo e oko kina:',
      featured: 'Igo vakavovono',
      landingHint:
        'Dodo i vakabivi ni igo me vakarau i igo e vakaitaua kina mai na indisi vakaviti, GitHub, na vakabivi vakaviti.',
      noResults: 'E tau na igo e tilotiloa i vakabivi ni igo.',
      installed: 'Ni vakaitaua',
      install: 'Vakaitaua',
      installing: 'E vakaitaua...',
      uninstall: 'Vakabeka',
      uninstalling: 'E vakabeka...',
      updateAll: 'Vakaserau na vakaitaua',
      updating: 'E vakaserau...',
      preview: 'Vakasoromuva',
      scan: 'Vakabara',
      scanning: 'E vakabara...',
      close: 'Vakatogotoka',
      files: 'Faila',
      noReadme: 'E koa na SKILL.md o vakasa.',
      trust: {
        builtin: 'i lomu ni vakabuna',
        trusted: 'i lololevu',
        community: 'i vakayabaki'
      },
      verdictSafe: 'Vakarakarame',
      verdictCaution: 'Vakarorogo',
      verdictDangerous: 'Vakakou',
      policyAllow: 'E tu na cakamasi.',
      policyAsk: 'Vakororoi kina na cakamasi',
      policyBlock: 'E tau na cakamasi na pisirasi.',
      noFindings: 'E koa na mau ni vakarakarame.',
      updateStarted: 'E vakatevutaki na vakasa e cakamasi...',
      actionFailed: 'E koa na vakadrau na vakasa.',
      actionLog: 'Nisea ni vakadrau',
      loadFailed: 'E koa na vakacurucuru ni vakasa.',
      previewFailed: 'E koa na vakatawawa ni vakasa.',
      scanFailed: 'E koa na vakasesega ni vakarakarame.',
      searchFailed: 'E koa na vakadrau ni vakacurucuru.',
      resultCount: (count, ms) => `${count} macala${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Sega ni vakayacora: ${sources}`,
      findings: count => `${count} ka kune${count === 1 ? '' : 's'}`,
      installStarted: name => `Sereki ${name}...`,
      uninstallStarted: name => `Sereki tani ${name}...`
    },
    tabSkills: 'Vosa manu',
    tabToolsets: 'Vose',
    tabHub: 'Buka na Hub',
    all: 'Motu',
    searchSkills: 'Tafaki vosa manu...',
    searchToolsets: 'Tafaki vose...',
    refresh: 'Whakafreshi vosa manu',
    refreshing: 'E whakafreshi ana vosa manu',
    loading: 'E uta rau...',
    noSkillsTitle: 'E a taufa na vosa manu',
    noSkillsDesc: 'Tafaki mai e te tafaki e laiti soo na vakalevu, se vaka i to another category.',
    noToolsetsTitle: 'E a taufa na vose',
    noToolsetsDesc: 'Tafaki mai e te tafaki e laiti soo na vakalevu.',
    noDescription: 'E a tavai na faasinakina.',
    configured: 'I faasai',
    needsKeys: 'E gaga na giti',
    visionModelHint:
      'E faaogia e na ‘Vision’ na faasainu o na modeli o guri — e fili eo na modeli e gaga na manu, ka e oti na fili ki na modeli e a duadua, ka levu na levu.',
    visionModelLink: 'Fili na modeli o ‘Vision’ ki na Filitaga → na Modeli',
    skillsLoadFailed: 'E faaopa na vosa manu',
    toolsetsRefreshFailed: 'Ie tu na koko vakarorogo ki na refresh',
    skillEnabled: 'I vakatumaga na kilik',
    skillDisabled: 'Kena vakatumaga na kilik',
    toolsetEnabled: 'I vakatumaga na koko vakarorogo',
    toolsetDisabled: 'Kena vakatumaga na koko vakarorogo',
    sortMostUsed: 'Vakarusuli vakadrau',
    sortMostUsedDesc: '↓ Vakarusuli vakadrau',
    sortLeastUsedAsc: '↑ Vakarusuli vakadilidi',
    enableAll: 'Vakatumaga ke',
    disableAll: 'Caca ke',
    disableUnused: 'Caca na veivai',
    bulkNoChange: 'E sega ni koto ka vakaoti.',
    provenance: {
      agent: 'Ako',
      bundled: 'Vaka i vuturaga',
      hub: 'Vucesa'
    },
    changesApplyNewSessions: 'I vakaoti na sesea vaovau.',
    skillUpdated: 'I vakalakovi na kilik',
    edit: 'Vakayaga',
    archive: 'Vakabuka',
    sortAlpha: 'A–Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Sa vakayagataki e ${enabled}/${total} na ilawalawa ni iyaya`,
    configureToolset: label => `Vakatutua ${label}`,
    toggleToolset: label => `Vakavua na toolset ${label}`,
    appliesToNewSessions: name => `Ena yaga na ${name} ena soqoni vou.`,
    failedToUpdate: name => `Sega na vakavua na update ${name}`,
    bulkUpdated: count => `Sa vakavoui ${count} ${count === 1 ? 'item' : 'items'} me baleta na soqoni vou.`,
    usageCount: count => `vakayagataki ${count}×`,
    emptyNoneFound: noun => `Sega ni sota na ${noun}`,
    emptyNothingMatches: query => `Sega ni tiko e dua e vakataki “${query}”.`,
    emptyNoneAvailable: noun => `Sega ni tiko na ${noun} ena gauna oqo.`,
    tabPlugins: 'Na Plugin',
    searchPlugins: 'Savu na plugin...',
    pluginsCount: n => `${n} na veitokoni`,
    pluginsEmptyTitle: 'Sega ni kune na plugin',
    pluginsEmptyDesc:
      'Sereka e dua mai na Git repository e cake — na plugin ni ejenta e tiko ga mega se bera ni vakavulavula.',
    pluginsNoMatch: 'Sega ni tiko na plugin e vaka na vakatovutovutaki oqo',
    pluginsLoadFailed: 'Sega ni rawa ni load-i na plugin',
    pluginsInstall: 'Vakadewataki',
    pluginsInstallOk: name => `Sa sereki na Plugin "${name}"`,
    pluginsInstallFailed: 'Sega ni rawa na serekina',
    pluginsInstallPlaceholder: 'owner/repo se https://github.com/owner/repo',
    pluginsRescan: 'Vakasaqasaqa tale',
    pluginsRescanFailed: 'Sega ni rawa na vakasaqasaqata tale',
    pluginsStatusDisabled: 'sega ni vakavulavula',
    pluginsStatusEnabled: 'sa vakavulavula',
    pluginsSearchFailed: 'Sega ni rawa na vakatovutovutaki e GitHub',
    pluginsDiscoverAction: query => `Savu e GitHub na "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} na repository e vakamakaki openamer-plugin me baleta na "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Sega ni tiko e GitHub na "${query}" — na vakatovutovutaki oqo e kune ga na repository e tiko na topic openamer-plugin, ka vakasaqasaqati na GitHub search me sega ni vakayagataki na authentication. Sereka na owner/repo dodonu e cake.`,
    pluginsStatusInactive: 'sega ni cakacaka',
    pluginsToggleFailed: 'Sega ni rawa ni veisautaki na tudei ni plugin'
  },
  starmap: {
    title: 'Kerek manoya',
    close: 'Close kerek manoya',
    refresh: "Fo'ou",
    memory: 'Manoya',
    filterAll: 'Doka',
    filterUsed: 'Vakarayawa',
    filterLearned: 'Vakoreti',
    viewGraph: 'Kerek',
    loadFailed: 'E gaga vakarau kerek manoya',
    loading: 'E lole…',
    emptyTitle: 'E sa sega na vakoreti',
    emptyDesc:
      'E vakorokoroko na OpenAmer na vakasaumea na manoya, ka doka na manoya e tokona na kerek mo na vakarokoroko na vakasaumea na ga.',
    share: 'Vakam share mapa',
    shareHint:
      'Dusi na kodo vakam share na mapa, ko ka paste kawe na kodo ka lauso. E a tau na layout ka sega na manoya mo na vakarokoroko na vakasaumea na ga.',
    shareTitle: 'Import / export mapa',
    sharePlaceholder: 'Paste ka kodo mapa…',
    copy: 'Dusi kodo mapa',
    copied: 'Dusia!',
    importMap: 'Import mapa',
    importBtn: 'Lauso',
    importEmpty: 'Koputa kodeni mapa oka load.',
    importedBadge: 'Mapa e sa importu',
    resetToMine: 'Lau na mapaqu',
    subtitle: (nodes, clusters) => `${nodes} maqosa ena ${clusters} iwasewase`,
    importSuccess: nodes => `Sereki e dua na map ena ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  commandCenter: {
    branches: 'Vao',
    commands: 'Veikau',
    commandCenter: 'Veikau',
    appearance: 'Bula',
    settings: 'Vosetupo',
    changeTheme: 'Suia i mata',
    changeColorMode: 'Suia i vakaraiti…',
    pets: {
      title: 'Manu',
      placeholder: 'Daru manu…',
      loading: 'E lo e pitori a petdex…',
      error: 'E gaba a rawa ki e pitori a petdex.',
      staleBackend:
        'Tala-cekai OpenAmer o vakayeni manu — e tu lelevi e backend au e sega ni iloiloya na levu ni manu.',
      empty: 'E sega ni manu e tauvata.',
      turnOff: 'Tamatea',
      turnOn: 'Tudrau',
      installed: 'E vakadonu',
      generatedTag: 'E vakatau',
      adoptFailed: 'E gaba a vakadrai e manu levu.',
      toggleFailed: 'E gaba a suia e manu.',
      noneAvailable: 'E sega ni manu e noa — soro e levu o ka lalo ni vakadonu.'
    },
    generatePet: {
      title: 'Genera mai se manu',
      placeholder: 'Kunisa se manu kei ceakina…',
      promptHint: 'Tautauna se kunisaga, kina e Enter ka vakatau e mata e valu.',
      readyHint: 'Kina e Enter ka vakatau e mata e valu.',
      generate: 'Genera',
      generating: 'Genera…',
      retry: 'Toe try',
      hatch: 'Futa',
      spawning: 'Tubua…',
      hatching: 'E futa se manu…',
      hatchingSub: 'Daukea na manu…',
      hatched: 'E futa!',
      hatchComposing: 'Tuta na manu…',
      hatchSaving: 'Yu du…',
      namePlaceholder: 'Bosa na manu',
      staleBackend: 'Whakamumuna OpenAmer kei genera mai manu.',
      backgroundHint: 'E rawa i na katakata — na OpenAmer e vosa na levu.',
      slowProviderHint: 'E rawa na miniti vairahi',
      remix: 'Sakala kina',
      remixConfirmTitle: 'Sakala kina ite?',
      remixConfirmBody: 'E vakabuka ko seti makawa ni korokoro, ko gaga na e vakabuka. E ono na miniti vakai.',
      genericError: 'Koro na vakabuka — totry tale naica ko grogus isusua.',
      referenceImageTooLarge: 'E levu lo du yatudrau ni iloya. Vakaitau ko eiti ka 16 MB.',
      referenceImageInvalid: 'E tawaitei na vakabuka yatudrau ni iloya. Try na PNG, JPG, WebP, na GIF.',
      adopt: 'Kabuka',
      startOver: 'Tovo',
      hatchRow: (_state, done, total) => `Sereki frame ${done} mai na ${total}…`
    },
    installTheme: {
      title: 'Vakaitau i karoko…',
      pageTitle: 'Vakaitau i karoko',
      placeholder: 'Rau na Vakarauakina ni VS Code…',
      loading: 'E vakarau na Vakarauakina…',
      error: 'E tawaicei na Vakarauakina.',
      empty: 'E ono na karoko e ulutau.',
      install: 'Vakaitau',
      installing: 'E vakaitau…',
      installed: 'Na vakaitau',
      installs: count => `${count} vakacurumi`
    },
    settingsFields: 'Laivo ni vakarorogo',
    mcpServers: 'Servea MCP',
    archivedChats: 'Korosesela e vakabukawa',
    sections: {
      maintenance: 'Vakayabani',
      sessions: 'Vorovoro',
      system: 'Sistema',
      usage: 'Yosun'
    },
    sectionDescriptions: {
      maintenance: 'Dit diagnosesi, kopies, kuratora, uaua datamemoria',
      sessions: 'Cau, gobo na seseni',
      system: 'Bokita, rau, gausa sistema',
      usage: 'Token, nudi, vakasaqayavaki i na levu'
    },
    nav: {
      newChat: {
        title: 'Seseni vao',
        detail: 'Sokovu seseni vao'
      },
      settings: {
        title: 'Setingsi',
        detail: 'Sokovu komputa OpenAmer'
      },
      skills: {
        title: 'Vakasaqayavaki',
        detail: 'Vakasaqayavaki, itarata, serusa MCP'
      },
      messaging: {
        title: 'Vitate',
        detail: 'Sokovu Telegram, Slack, Discord, ke e na levu'
      },
      artifacts: {
        title: 'Kaimomo',
        detail: 'Dola na kaimomo'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'I-paneli ni seseni',
        detail: 'Cau, kasa, vakamanagesi na seseni'
      },
      system: {
        title: 'I-paneli ni sistema',
        detail: 'Bokita yateva, rau, toe vakabiriki/Whakatuwai'
      },
      usage: {
        title: 'Paneli vakayakai',
        detail: 'Tokena, uzova, na veivousa moni'
      }
    },
    providerNavigate: 'Nararawa',
    providerSessions: 'Vakarorogo',
    refresh: 'Whakaputai',
    refreshing: 'E whakaputa...',
    noResults: 'E lai simu e rawa.',
    pinSession: 'Kakaua vakarorogo',
    unpinSession: 'Hoki kakaua vakarorogo',
    exportSession: 'Vakahori vakarorogo',
    deleteSession: 'Cakacaka vakarorogo',
    noSessions: 'E lai rawa vakarorogo.',
    gatewayRunning: 'E rima vitesaua vikasoro',
    gatewayStopped: 'E gu vitesaua vikasoro',
    restartGateway: 'Sakoki vitesaua',
    gatewayRestartFailed: 'E saivali na sakoki vitesaua.',
    updateOpenAmer: 'Whakaputai OpenAmer',
    actionRunning: 'e rima',
    actionDone: 'sa oti',
    actionFailed: 'saivali',
    actionStartedWaiting: 'I ka vaka tauyau, e waiti i se ka...',
    loadingStatus: 'E load mai i se ka...',
    recentLogs: 'Gani tudei',
    noLogs: 'E sega ni levu na gani.',
    statSessions: 'Vakarau viti',
    statApiCalls: 'Vokai API',
    statTokens: 'Token ena/tanima',
    statCost: 'Buka lili',
    loadingUsage: 'E load mai i kago...',
    retry: 'Vakabuka tani',
    dailyTokens: 'Token o gausa',
    input: 'Vakau',
    output: 'Lako',
    noDailyActivity: 'E sega na activity o gausa.',
    topModels: 'Model levu',
    noModelUsage: 'E sega ni kago i se model.',
    topSkills: 'Skill levu',
    noSkillActivity: 'E sega na activity o se skill.',
    logFile: 'Faili gani',
    logLevel: 'Waninga',
    logSearchPlaceholder: 'Sivuresa lavi...',
    maintenance: {
      runOps: 'Matafifi',
      doctor: 'Dokita',
      doctorDesc: 'Tiqeti na kosetupuci, na ono i vakaratoka, na vakaratoka',
      securityAudit: 'Auditing tiyalo',
      securityAuditDesc: 'Sivuresa na ono i vakaratoka ni vakayau ni lomawai',
      backup: 'Vakarorogo',
      backupDesc: 'Dibia na ono i vakaratoka, memorisi, vakayau, ni vakadroka',
      debugShare: 'Vakaitau na matafifi',
      debugShareDesc:
        'Lawa adiana na reporti ni vakayabaki + lavi, ka gaga na link ni vakaitau (e tiko na delete ni 6h)',
      debugShareRunning: 'E lawa na reporti ni matafifi...',
      debugShareLinks: 'Link ni vakaitau',
      debugShareFailed: 'E dovela na vakaitau ni matafifi',
      copyLink: 'Dai link',
      linkCopied: 'E dabeci na link',
      curator: 'Kuratori ni vakayau',
      curatorDesc: 'Vakafofolodi na reviti e sa vakarorogo na vakayau lalai ni vakayau e vakarokoroko na agent',
      curatorPaused: 'E tu miori',
      curatorActive: 'E tu',
      curatorDisabled: 'E takai',
      curatorNeverRan: 'Ta vale kaberi',
      pause: 'E tu',
      resume: 'Foki mai',
      runNow: 'Doko now',
      memoryData: 'Ditau ni memory',
      memoryDataDesc: 'Fa yawa ni memory vakarakorogo e inject ki na session ko',
      builtinMemory: 'Vakarakorogo',
      memoryFile: 'Memory ni agent (MEMORY.md)',
      userFile: 'Profili ni kaka (USER.md)',
      empty: 'Tu',
      resetMemory: 'Karekare memory',
      resetUser: 'Karekare profili',
      resetAll: 'Karekare o',
      resetFailed: 'I sara na karekare memory',
      running: 'E doko...',
      viewLog: 'Rekodi ni veiqarqar',
      curatorLastRun: when => `Tikina vakavua ${when}`,
      memoryProvider: name => `Provider cakacaka: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Muia ${target}? Ena sega ni rawa ni vakavua tale.`,
      resetDone: files => `Muia ${files}.`,
      actionStarted: name => `Sa tekivu na ${name} — wiliki tiko na itinitini ni ivolatukutuku...`,
      actionFailed: name => `Sega ni tekivu rawa na ${name}`
    },
    close: 'Katakatau vakarokoroko ni vakacommand',
    paletteTitle: 'Pele ni vakacommand',
    back: 'Lau',
    searchPlaceholder: 'Daku na sesini, vakasa, vakacau',
    goTo: 'Lao ki',
    goToSession: 'Lao ki na sesini',
    startInBranch: branch => `Veitalanoa vou ena ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Veisiga cakacaka ${count}`,
    days: count => `${count} siga`,
    actualCost: cost => `vakavua ${cost}`,
    noUsage: period => `Sega ni vakayagataki ena ${period} na siga`,
    actions: count => `${count} cakacaka`
  },
  messaging: {
    search: 'Olo messaging...',
    loading: 'E load na platform ni messaging...',
    loadFailed: 'I sara na load ni platform ni messaging',
    states: {
      connected: 'Vilibili',
      connecting: 'Qoqota',
      disabled: 'Istopo',
      fatal: 'Kusala',
      gateway_stopped: 'I stoppedo le gateway ni vaka-Levity',
      not_configured: 'Eit i teutau',
      pending_restart: 'Eit i toe tauva cei',
      retrying: 'O takaraga',
      startup_failed: 'I kila na start'
    },
    unknown: "Teuma ta'e rai",
    hintPendingRestart: 'Toe vakachangi le gateway mai ki na bar ni status ki na apply vakena.',
    hintGatewayStopped: 'Vakabuka le gateway mai ki na bar ni status ki na cemo.',
    credentialsSet: 'I seti na credential',
    needsSetup: 'Eit i teutau',
    gatewayStopped: 'I stoppedo le gateway ni vaka-Levity',
    getCredentials: 'Mauka i na credential o',
    openSetupGuide: 'Vakabuka i te dalomu ni teutau',
    required: 'Eit pakari',
    recommended: 'E na kumi levu',
    noTokenNeeded:
      'I sega ni token vakatauwa ki na platform ni. Vakalakaa i te dalomu ni teutau ni lalo, kae vakabuka ki na lalo.',
    enabled: 'I vakabuka',
    disabled: 'Disabla',
    unsavedChanges: 'Veitubaki levu',
    saving: 'Ose levu...',
    saveChanges: 'Lawaketa veitubaki',
    saved: 'Ise levu',
    replaceValue: 'Suo le value ni oti',
    openDocs: 'Tuka vaka-Viti',
    restartToApply: 'E na vakaviti na change ni mai kina sa restart na gateway.',
    restartToReconnect: 'E na vakaviti na credentials vakau ni mai kina sa restart na gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokena ni bot',
        help: 'Vuoqa bot mai na @BotFather, kaeaja paste na tokena e sa tokena koe.',
        placeholder: 'Paste na tokena ni bot ni Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs ni vakabauta ni vakayagiti ni Telegram',
        help: 'E taivouga. IDs nomeri mai na @userinfobot e vavili na comma. Ite leva, e gaga na ovoi e DM na bot ni vakou.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ni proxy',
        help: 'E gusa only ki na network vayau na Telegram e bloke'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Tokena ni bot',
        help: 'Vuoqa application ki na Discord Developer Portal, add bot, kaeaja paste na tokena.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs ni vakabauta ni vakayagiti ni Discord',
        help: 'E taivouga. IDs ni vakayagiti ni Discord e vavili na comma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mata i tali',
        help: 'mua, kei ka, sao no.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vakalevu cei grog a Discord',
        help: 'Qarqara vakadevelopment tikai. E na levu, e rauva e gafa e vakayagataki na bot ni koro vata ga e tu e vakama.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ni oni i home',
        help: 'Oni e tukuna na bot na mesi e saqata (na cron output, na parastasi).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Vavaka ni oni i home',
        help: 'Yaca ni vakaraitaki ni home channel ena logs kei na status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vakalevu cei grog a iMessage',
        help: 'E na levu, e sivuru na BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vakalevu cei grog a Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Oni i home'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vakalevu cei grog a QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Oni i home ni QQ',
        help: 'Oni vakadefault na mataboro ba na cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Vavaka ni oni i home ni QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ni bot ni Slack',
        help: 'Vakayagataka na token ni bot mai na OAuth & Permissions ni oti na nomu vakaisovaki na app ni Slack.',
        placeholder: 'Makena na token ni bot ni Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ni app ni Slack',
        help: 'Vakabeqa i token ni app-level eo e gaga na gumi Socket Mode.',
        placeholder: 'Xopy i token ni Slack app'
      },
      SIGNAL_ACCOUNT: {
        help: 'Na numerou e vakareregistara ki vakayavi signal-cli',
        label: 'Nomeri ni fono'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Na kayomesedamasi o Signal e vutai',
        help: 'O vakivakaledu. Na ID o Signal e noho na comma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vakayavi na vakayavi o WhatsApp',
        help: 'E vakadeu na giuva levu e na vakagorogi ai lalo. Toce na vakagorogi ka koyeni levu na giuva levu.'
      },
      WHATSAPP_MODE: {
        label: 'Moda o na vakayavi'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Na kayomesedamasi o WhatsApp e vutai',
        help: 'O vakivakaledu. Na numerou o telefoni ko na ID o WhatsApp e noho na comma.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs ni users ni Slack e vakarorogo',
        help: "E fa' rekomendi. IDs ni users ni Slack e fa'aseda i comma."
      },
      MATTERMOST_URL: {
        label: 'URL ni serve',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ni bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'IDs ni users e vakarorogo',
        help: "E fa' rekomendi. IDs ni users ni Mattermost e fa'aseda i comma."
      },
      MATRIX_HOMESERVER: {
        label: 'URL ni homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ni access'
      },
      MATRIX_USER_ID: {
        label: 'ID ni user ni bot',
        placeholder: '`@openamer:example.org`'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs ni users ni Matrix e vakarorogo',
        help: "E fa' rekomendi. IDs ni users e fa'aseda i comma, e tu e format @user:server."
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ni Signal bridge',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ni signal-cli REST bridge e rili.'
      }
    },
    advanced: count => `Vakavulewa (${count})`,
    clearField: key => `Vakamumu ${key}`,
    enableAria: name => `Vakavua ${name}`,
    disableAria: name => `Vakamumu ${name}`,
    platformEnabled: name => `Sa vakatarai na ${name}`,
    platformDisabled: name => `Sa tarovi na ${name}`,
    setupSaved: name => `Sa maroroi na ituvatuva ni ${name}`,
    keyCleared: key => `Sa vakasavasavataki na ${key}`,
    setupUpdated: name => `Sa vakavouya na vakarautaki ni ${name}.`,
    failedUpdate: name => `Sega na vakavua na update ${name}`,
    failedSave: name => `Sega na vakavua na save ${name}`,
    failedClear: key => `Sega na vakavua na vakamumu ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Daukeci na webhooks...',
    loading: 'E loa na webhooks...',
    loadFailed: 'E saivali na webhooks',
    hint: 'Na vakabiriki ni subscription e vakaroload na soro gena E rawa na receiver. Na subscription e cicirevaka e na filakita na incoming events.',
    empty: 'E sega na subscription o na webhooks.',
    disabledTitle: 'E cicirevaka na receiver o na webhooks',
    disabledBody:
      'Na webhooks e samokelevu na platform o na gateway vakayavi. Vakayavi vaka vakayavi na iVau ni HTTP e mai; na kula vakavutori e gDou e gDou na subscription e vakarivolori ki na Telegram, Discord, Slack, ko na kula e vosa.',
    enable: 'Vakayavi na webhooks',
    enabling: 'E vakayavi...',
    enableRow: 'Vakayavi',
    disableRow: 'Cicirevaka',
    delete: 'Volovi',
    deleting: "Oke lo'a...",
    deleted: 'Ua oke te webhook',
    deleteTitle: 'Oke i te webhook',
    deleteDescPrefix: 'A ka tawa manu',
    deleteDescSuffix: ". A ka fa'otu na'i.",
    newSubscription: 'Makububutoga hou',
    restarting: "Toe fa'otinu i te gateway...",
    restartNeeded: "E ua enable i te webhooks, kedi e muna toe fa'otinu te gateway kei na ga lurai na tale ma.",
    restartGateway: "Toe fa'otinu i te gateway",
    restartingGateway: "Toe fa'otinu...",
    enabledRestarting: "E ua enable i te webhooks; oke lo'a toe fa'otinu i te gateway...",
    all: "(so'o)",
    deliverOnly: 'taimata',
    createdTitle: 'Ua kuri te makububutoga',
    createdSecretHint: "Kopoti i te secret i konei — e fa'otinu na'i.",
    webhookUrl: 'URL o te webhook',
    secretOnce: "Secret (e fa'otinu)",
    done: 'Vosa',
    fieldName: 'Vaga',
    fieldNamePlaceholder: 'o.g. github-push',
    deliverOptions: {
      github_comment: 'Komentario GitHub',
      log: 'Viti',
      email: 'Imeli',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'Wasinikidau',
    fieldDescriptionPlaceholder: 'Ii vodo oqo webhook (vei paketti)',
    fieldEvents: 'Vili',
    fieldEventsPlaceholder: 'E na koma vakarorogo, tubua na tu',
    fieldSkills: 'Voci',
    fieldSkillsPlaceholder: 'E na koma vakarorogo o nodedo iqoma ni voci (vei paketti)',
    fieldDeliver: 'Vakatubuga ki',
    fieldDeliverOnly: 'Vakatubuga na payload tasala',
    fieldPrompt: 'Vakohii',
    fieldPromptPlaceholder: 'Fakaisaga na agent ena vili oqo webhook (vei paketti)',
    nameRequired: 'Tinaka e gaga',
    create: 'Vakarokoroko',
    creating: 'E vakarokoroko...',
    created: 'Vakarokoroko',
    copy: 'Dokovi',
    subscriptions: (count: number) => `Na yalovinaka (${count})`,
    enabled: (name: string) => `Sa vakayagataki: "${name}"`,
    disabled: (name: string) => `Sa vakabokoci: "${name}"`,
    deleteFailed: (name: string) => `Sega na vakavua na muia "${name}"`,
    toggleFailed: (name: string) => `Sega na vakavua na update "${name}"`,
    restartFailed: (detail: string) => `Sega ni rawa na gateway restart${detail}`,
    createFailed: (detail: string) => `Sega na vakavua na buli: ${detail}`
  },
  profiles: {
    close: 'Katakacai profili',
    nameHint: 'Lemu vulaga levo, nomusoro, hifoliu, ni matani. E ulutai na lewa koa na nomusoro koa.',
    title: 'Profili',
    search: 'Diduu profili...',
    loading: 'E lolotu profili...',
    newProfile: 'Profili vao',
    allProfiles: 'Profili dai',
    showAllProfiles: 'Nondroka profili dai',
    manageProfiles: 'Vakayavani profili…',
    color: 'Vokola…',
    autoColor: 'Otomatika',
    noProfiles: 'E tovo profili.',
    selectPrompt: 'Filia profili ka mo vakasa.',
    refresh: 'Fokotu profili',
    refreshing: 'E fokotu profili',
    default: 'samasiga',
    env: 'yalo',
    defaultBadge: 'Samasiga',
    rename: 'Cau ni vokacani',
    renameMenu: 'Suqa…',
    editSoul: 'Vakabirau i SOUL.md…',
    copySetup: 'Dai na setup',
    copying: 'O dai...',
    modelLabel: 'Wawale',
    skillsLabel: 'Vakasa',
    notSet: "Ta'e seti",
    soulDesc: 'Ka vakarorogo vakai ni vakayagatia na system prompt kei na persona ni vakaoti vakatolu.',
    soulOptional: 'Wale kana',
    soulPlaceholderCloned: 'I darua',
    soulPlaceholderEmpty: 'E tubudevu',
    unsavedChanges: "Na tubudau ni vakayaga e sa'i vola",
    loadingSoul: 'O load SOUL.md...',
    emptySoul: 'SOUL.md e tubudevu — vakatubuka na persona...',
    saving: 'O save...',
    saveSoul: 'Vakalutu SOUL.md',
    deleteTitle: 'O ka tawaka ka profile?',
    deleteDescPrefix: 'O ka tawaka',
    deleteDescMid: 'ka kutu e tawaka na',
    deleteDescSuffix: "directory. E sa'i vakafid Back.",
    deleting: 'Ok deletesa...',
    createDesc: 'E lima mai na profile OpenAmer: e ikalaitoi na config, skills, ke SOUL.md.',
    nameLabel: 'Vosa',
    cloneFrom: 'Clones mai',
    cloneFromNone: 'Wose (vakabuca)',
    cloneFromDesc: 'E copies mai na config, skills, ke SOUL.md mai na profile source e choose.',
    cloneFromDefault: 'Clones mai na profile tautoga',
    cloneFromDefaultDesc: 'E copies mai na config, skills, ke SOUL.md mai na profile tautoga.',
    nameRequired: 'E tikeri na vosa.',
    creating: 'E priimisi...',
    createAction: 'Priimi profil',
    renameTitle: 'Vokai profil ni oti',
    renameDescPrefix: 'E oti na direktori o na profil ke na wrapper scripts kei',
    renameDescSuffix: '.',
    newNameLabel: 'Vosa vakivuvi',
    renaming: 'E oti...',
    created: 'E vlokoi na profil',
    renamed: 'E oti na profil',
    deleted: 'E sauti na profil',
    setupCopied: 'E copies i te setup command',
    soulSaved: 'SOUL.md ua takete',
    failedLoad: 'Usa lauta profaili',
    failedDelete: 'Usa kurewa profaili',
    failedCopy: 'Usa kopia komoro ni setup',
    failedLoadSoul: 'Usa lauta SOUL.md',
    failedSaveSoul: 'Usa takete SOUL.md',
    failedCreate: 'Usa vakabirai profaili',
    failedRename: 'Usa vakabareka i nena i profaili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Sereki ki na ${name}`,
    actionsFor: name => `Na cakacaka vei ${name}`,
    colorFor: name => `Kola vei ${name}`,
    setColor: color => `Vakatutua kola ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Na system prompt / persona vei na profile oqo.
Biutaka ga me tiko na ${mode} default.`,
    invalidName: hint => `Yaca e sega ni dodonu. ${hint}`
  },
  cron: {
    close: 'Mumui cron',
    title: 'Yauyau ni kaopo',
    search: 'Dilo yauyau ni cron...',
    loading: 'E tadota yauyau ni cron...',
    states: {
      enabled: 'gani',
      scheduled: 'vakarorogo',
      running: 'e tora',
      paused: 'ua tu',
      disabled: 'maloki',
      error: 'somosomo',
      completed: 'ua oti'
    },
    deliveryLabels: {
      local: 'Desktopa ni vaka',
      email: 'i-meeli',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Sekede',
      '1': 'Monite',
      '2': 'Tusita',
      '3': 'Tusarota',
      '4': 'Cakacaka',
      '5': 'Vakabau',
      '6': 'Vosabau',
      '7': 'Cakisabai'
    },
    topOfHour: 'I le tumai ni every hour',
    newCron: 'Cron vaovao',
    emptyDescNew:
      'Vakayaga e tatale mo vakayaga eke na cron expression. OpenAmer e na vakayaga ka vakasa na kae vakatau.',
    emptyDescSearch: 'Esekerau na se ni lavo vakavutai.',
    emptyTitleNew: 'E voa kerei na timoti ni vakayaga',
    emptyTitleSearch: 'E voa kerei na mavo',
    last: 'Mulikena:',
    next: 'Na mudi:',
    noRuns: 'E voa kerei na vakayaga',
    manage: 'Vakayali',
    showRuns: 'Nakita na vakayaga',
    hideRuns: 'Loko na vakayaga',
    runHistory: 'Vakasoroa na vakayaga',
    actionsTitle: 'Vakau ni vakayaga Cron',
    resume: 'Toa ki cron',
    pause: 'Tomu cron',
    resumeTitle: 'Toa ki',
    pauseTitle: 'Tomu',
    triggerNow: 'Fogo ətai',
    edit: 'Vakaukauta cron',
    deleteTitle: 'Cacoi kaavo cron?',
    deleteDescPrefix: 'Na kouta',
    deleteDescSuffix: 'mo na lili. Na lomaki na fogo.',
    deleting: 'E cacoi...',
    resumed: 'Na toa ki na cron',
    paused: 'Na tomu na cron',
    triggered: 'Na fogo na cron',
    deleted: 'Na cacoi na cron',
    created: 'Na vakarokoroko na cron',
    updated: 'Na vakarorogo na cron',
    failedLoad: 'E ivali se na kaavo cron',
    failedUpdate: 'E ivali se na vakarorogo na kaavo cron',
    failedTrigger: 'E ivali se na fogo na kaavo cron',
    failedDelete: 'E ivali se na cacoi na kaavo cron',
    failedSave: 'Ue sagohi te cron job',
    editTitle: 'Sakara cron job',
    createTitle: "Cron job va'o",
    editDesc: 'Vakarahi na vakaraimeri, na eparata, se na ko eparata. E vakaqaravi na kitima ki na rini e tu koo.',
    createDesc:
      'Vakaraimeria na eparata bena rini oti. Vakayudua na vakavuvi cron se na vakavuvi vakavai vaka "vata 15 miniti".',
    nameLabel: 'Yota',
    namePlaceholder: 'Vakarakaraka vunimata',
    promptLabel: 'Eparata',
    promptPlaceholder: 'Vakateka na i ni soro Slack ni sa tu vore na do, ka e me imeili na do e 5 na levu...',
    frequencyLabel: 'Vatevateveni',
    deliverLabel: 'Vakarorogo ki',
    deliverNeedsHomeChannel: 'Seti e kanal hosedali lai',
    modelLabel: 'Samiti',
    modelDefault: 'Vakarotoro (samiti globali)',
    customScheduleLabel: 'Vakaraimeri tokoniti',
    customPlaceholder: '0 9 * * * se na tigi ni vakabare na 9am',
    customHint: 'Vakavuvi cron, se na vakavuvi vaka "vata e ivala" se "na tigi ni vakabare na 9am".',
    optional: 'Bure',
    promptRequired: 'E grequa na eparata.',
    promptScheduleRequired: 'E grequa na eparata kei na vakaraimeri.',
    scheduleRequired: 'Me qoroyi na vakatokani.',
    scriptOnlyEditHint: "Vutoko ni script keva (ai 'o 'ai prompt). Job id:",
    saveChanges: 'Vakabaka na vakabaitau',
    createAction: 'Vakauru i cron',
    tabs: {
      jobs: 'Vutoko',
      blueprints: 'Vakabari'
    },
    blueprints: {
      tab: 'Vakabari',
      startFrom: 'Vakatokani koo',
      custom: 'Vakakowa',
      subtitle: 'Vakautomationi ni oti',
      dialogDesc: 'Vakauta na taumubilu kei na vakatokani.',
      scheduleIt: 'Vakatokani',
      scheduling: 'I vakatokani...',
      scheduled: 'I vakatokani na vakabari',
      loading: 'I loo na vakabari...',
      failedLoad: 'I lawe na load ni vakabari',
      emptyTitle: 'E sega ni vakabari',
      emptyDesc: 'E sega ni vakautomationi vakabari e r_available ki na backend.'
    },
    scheduleLabels: {
      daily: 'I vakaoti',
      weekdays: 'Nga vili o nga pauka',
      weekly: 'I vili',
      monthly: 'I vukau',
      hourly: 'I hora',
      'every-15-minutes': 'I 15 miniti',
      custom: 'Vakatokona'
    },
    scheduleHints: {
      daily: 'I vakaoti ki 9:00 AM',
      weekdays: 'I Moniti ki Jiusidi ki 9:00 AM',
      weekly: 'I Monite ki 9:00 AM',
      monthly: 'I tubu ni viti o gaga i vukau ki 9:00 AM',
      hourly: 'I te i vakabuka ni hora',
      'every-15-minutes': 'I 15 miniti',
      custom: 'No keka Cron vakatawa na i gagaba'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `siga ${value}`,
    everyDayAt: time => `Siga vata ena ${time}`,
    weekdaysAt: time => `Siga cakacaka ena ${time}`,
    everyDayOfWeekAt: (day, time) => `Siga vata ${day} ena ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Siga vata ena siga ${dayOfMonth} ena ${time}`,
    everyHourAt: minute => `Avei na auera ena :${minute}`,
    actionsFor: title => `Na cakacaka vei ${title}`,
    runOk: 'Sa vinaka',
    runFailed: 'Sega ni rawati'
  },
  artifacts: {
    search: 'Dauka na vakabunibuni...',
    refresh: 'Fokai na vakabunibuni',
    refreshing: 'Laukuina na fiti',
    indexing: 'Laukuina na fiti ni vakavakavi tudei',
    tabAll: "Ro'o",
    tabImages: 'Tusi',
    tabFiles: 'Viti',
    tabLinks: 'Maho',
    noArtifactsTitle: 'Ko lava na fiti',
    noArtifactsDesc: 'Na vosa na tusi ni vakabure e na roro na vakavakavi e sa na kuvu na fiti.',
    failedLoad: 'E sa yabaki na fiti ena hoko',
    openFailed: 'E sa yabaki na vakadreda',
    itemsImage: 'tusi',
    itemsLink: 'maho',
    itemsFile: 'viti',
    itemsGeneric: 'viti',
    zero: '0',
    colTitleLink: 'Olo tau ni maho',
    colTitleFile: 'Vosa',
    colTitleDefault: 'Olo tau / vosa',
    colLocationLink: 'URL',
    colLocationFile: 'Vaqara',
    colLocationDefault: 'Vakavi',
    colSession: 'Seshoni',
    kindImage: 'Siga',
    kindFile: 'Faila',
    kindLink: 'Hoko',
    chat: 'Tutubaki',
    copyUrl: 'Kop URL',
    copyPath: 'Kop nena',
    rangeOf: (start, end, total) => `${start}-${end} mai na ${total}`,
    goToPage: (itemLabel, page) => `Lako ki ${itemLabel} peji ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Seshoni vao',
      skills: 'Vakavutau',
      messaging: 'Tutubaki',
      artifacts: 'Vakavrakai'
    },
    searchAria: 'Dusi seshoni',
    searchPlaceholder: 'Dusi seshoni…',
    clearSearch: 'Tisebeli dusi',
    results: 'Tulauti',
    pinned: 'Vakalaka',
    sessions: 'Seshoni',
    cronJobs: 'Tautau vakaviti',
    groupAriaGrouped: 'Nesesea seshoni ke e na tavosa',
    projects: {
      removeWorktreeFailed: "E gava i kautu te worktree (e sa'i fokomodo?)",
      removeWorktreeConfirm:
        'Kaukatia mai i git (e kautu te direkitori; e noho na branch), se taitai na lane mai na sidebar ka vakabeka te worktree ki diski.',
      removeWorktreeDirty:
        "E sa'i fokomodo te worktree. Kaukatia vakavutaki (e sa'i fokomodo), se taitai na lane ka vakabeka te worktree ki diski.",
      forceRemove: 'Kaukatia vakavutaki',
      back: 'E kauka o ia tikitema',
      sectionLabel: 'Vakasa',
      newButton: 'Vakasa vao',
      createTitle: 'Vakasa vao',
      createDesc: 'Vakasa na vakayau ka enauta na tutubau e tasi se keimemoe.',
      renameTitle: 'Vakasa toa na vakasa',
      addFolderTitle: 'Enauta tutubau',
      namePlaceholder: 's.t. Skunkworks',
      foldersLabel: 'Tutubau',
      ideaLabel: 'Vakasoro',
      ideaPlaceholder: 'Mea na tokauti ka vakarorogo? (e sa voli ki IDEA.md)',
      ideaGenerate: 'Vakaroroa ega',
      ideaGenerating: 'Vakaroroa tawa…',
      ideaShuffle: 'Vakaukautau na taratara',
      noFolders: 'E sa vakabare be na folda.',
      addFolder: 'Lisa folda',
      primaryBadge: 'Vodododonaga',
      removeFolder: 'Muvaka',
      create: 'Vakarokorokoa',
      menu: 'Vakaviti i vakarorogo',
      menuRename: 'Vakabuku adei',
      menuAppearance: 'Vakaratani',
      noColor: 'E vakabuti na koulorodo',
      menuAddFolder: 'Lisa folda',
      menuSetActive: 'Vakabuti marama',
      menuDelete: 'Vakamomo',
      reveal: 'Vakasauna kina na folda',
      copyPath: 'Kopya e path',
      removeFromSidebar: 'Fana na sidebar',
      createFailed: 'E sa tau sara vakarorogo',
      staleBackend:
        'Vakorauvoci i te tautoka ni OpenAmer kei na vakabuka ni projeti — e levu i te tautoka soko koe ni te programu ni desktop (Seti → I Vakorauvoci → Tautoka).',
      deleteConfirm:
        'E vakamabaka i te projeti ni loloi mai vei OpenAmer. E ma si rawa na vosa, na vokovoko ni git, na vaitree vakau.',
      startWork: 'Vaitree vakau vovo',
      newWorktreeTitle: 'Vaitree vakau vovo',
      newWorktreeDesc: 'Vakamumuca i te mata ni te vaitree vakau.',
      branchPlaceholder: 'o. e. my-feature',
      baseBranchPlaceholder: 'Daku na mata…',
      baseBranchNone: 'E a rawa na mata',
      startWorkFailed: 'E gaga na vakabuka i te vaitree vakau',
      convertBranch: 'Vakaruvi i te mata…',
      convertBranchTitle: 'Vakaruvi i te mata',
      convertBranchDesc: 'Vakabuka na mata e vakabuka, na vakabuka i te vaitree vakau ni mata e malolo.',
      convertBranchPlaceholder: 'Daku na mata…',
      convertBranchInstead: 'Vakaruvi i te mata e ni tevi',
      branchOpenExisting: 'vakabuka',
      branchSwitchHome: 'vakayoyi i te home',
      branchCreateWorktree: 'vaitree vakau vovo',
      branchesLoading: 'E loalo na mata…',
      noBranches: 'E a rawa na mata',
      removeWorktree: 'Vakamabaka i te vaitree vakau',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Vakataki ${label}`,
      reorder: label => `Vakavua na iyalayala ${label}`,
      toggle: label => `Vakavua na session ${label}`
    },
    loading: "E lo'oa…",
    loadMore: 'Kauka tani',
    row: {
      pin: 'Kabeka',
      unpin: 'O cabeka',
      copyId: 'Kopi i ID',
      export: 'Vakatau',
      branchFrom: 'Ova',
      rename: 'Fasilia i igoa',
      archive: 'Vakama',
      newWindow: 'Fidjeliu vao',
      hideTabBar: 'Luma i vun tab bar',
      openInNewTab: 'Vakatokai i tab vao',
      openInSplit: 'Vakatokai vakadivide',
      copyIdFailed: 'E gava i kopi i ID o te sesiseni',
      sessionActions: 'Vakadomo o te sesiseni',
      sessionRunning: 'Karo e tö',
      needsInput: 'E gaga na yau',
      waitingForAnswer: 'E vakatarogi naAnswer',
      finishedUnread: 'I otri — e se ca',
      backgroundRunning: 'Vosa e tudei e tö',
      renamed: 'I su ni vakacake',
      renameFailed: 'I otri na su ni vakacake',
      renameTitle: 'Vakacake na karo',
      renameDesc: 'Solova e dua na yaca ni veitalanoa oqo e daunanumi. Biuta ga me lala me vakasavi.',
      untitledPlaceholder: 'Karo e se titi',
      ageNow: 'nisoo',
      actionsFor: title => `Cakacaka me baleti ${title}`,
      handoffOrigin: platform => `Soli mai vei ${platform}`,
      ownedByProfile: profile => `iTukutuku: ${profile}`,
      untitledChat: id => `Veitalanoa ${id}`,
      ageDay: 'siga',
      ageHour: 'aua',
      ageMin: 'miniti'
    },
    groupAriaUngrouped: 'Vakarorogo na vakaviti vakayau',
    showProjects: 'Parodha na vakasa',
    showSessions: 'Parodha na vakaviti',
    groupTitleGrouped: 'Horoa na vakaviti',
    groupTitleUngrouped: 'Vakarorogo vakayau',
    allPinned: 'Ea takete na me’a koto kina. Horoa talanoa vakabai na parodha i na talanoa kua sauni.',
    shiftClickHint: 'Mamaca na talanoa ma Shift-click vakamamaca',
    noWorkspace: 'Bosa na vakayau',
    noProject: 'Bosa na vakasa',
    projectEmpty: 'Bosa na vakaviti yawa',
    noSessions: 'Bosa na vakaviti yawa',
    dateDivider: {
      today: 'Goana ni ga',
      yesterday: 'Naati',
      thisWeek: 'Goana ni vose',
      lastWeek: 'Viti e tiko',
      thisMonth: 'Goana ni vula'
    },
    noMatch: query => `Sega ni tiko na session e vakataki “${query}”.`,
    newSessionIn: label => `Session vou ena ${label}`,
    showMoreIn: (count, label) => `Vakaraitaka e ${count} tale ena ${label}`,
    loadCount: step => `Vakavodoka e ${step} tale`
  },
  composer: {
    placeholderStarting: 'Ka sa na OpenAmer...',
    placeholderReconnecting: 'Ka sa toe vakarau na OpenAmer…',
    placeholderFollowUp: 'Vakisaa i tovo',
    startVoice: 'Vakaoso i korolewa vose',
    queueMessage: 'Vakacurumea i vakama',
    steer: 'Tali i vakasaumea ni tudei',
    stop: 'Sega',
    send: 'Vakisaa',
    speaking: 'O vosa',
    transcribing: 'O tarasusa',
    thinking: 'O vakarorogo',
    muted: 'Sa vakaloudi',
    listening: 'O grogorogo',
    muteMic: 'Vakaloudi i makrofoni',
    unmuteMic: 'Vakafokai i makrofoni',
    stopListening: 'Sega o grogorogo ka vakisaa',
    stopShort: 'Sega',
    endConversation: 'Vakagatai i korolewa vose',
    endShort: 'Vakagata',
    stopDictation: 'Sega i vakaturaga',
    transcribingDictation: 'Vakacacau na fidilio',
    voiceDictation: 'Fidilio voso',
    speakReplies: 'Lau na isoro',
    stopSpeakingReplies: 'Toka na lau na isoro',
    lookupLoading: 'Vakaseka…',
    lookupNoMatches: 'E sega na miviga.',
    lookupTry: 'Vakamamaca',
    lookupOr: 'se',
    commonCommands: 'Oqo tikina',
    hotkeys: 'Pasina vakawowowona',
    helpFooter: 'e avaketia na ipaneli tuvalu · backspace e mukava',
    commandDescs: {
      '/help': 'ronggo ni tikina oqo + pasina vakawowowona',
      '/clear': 'Vakatokomu na sesini vao',
      '/resume': 'Vakatokomu na sesini tauri',
      '/details': 'Vakatau na kano ni bulesara',
      '/copy': 'A kopia na fili se isoro a mata tauri',
      '/quit': 'Mivi na OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'Vakamapu faili, vuli, url, git',
      'composer.slash': 'Paleti oqo /',
      'composer.help': 'Oqo ngana vakaviri (delete e mukava)',
      'composer.sendNewline': 'Ara · Shift+Enter ena newline',
      'composer.sendQueued': 'Ara e turni ni vailata',
      'keybinds.openPanel': 'O shortcut ni keyboard kece',
      'composer.cancel': 'Movo popover · doka e run',
      'composer.history': 'Vakaloa popover / history'
    },
    attachUrlTitle: 'Kakau se URL',
    attachUrlDesc: 'Na OpenAmer e fetch na page ka includa e ia mo context ni ena turni.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Includa se URL tani, oqo e.g.',
    attach: 'Kakau',
    attachmentOnly: 'Turni attachment ke',
    emptyTurn: 'Turni vamate',
    editingInComposer: 'Editedi ena composer',
    editingQueuedInComposer: 'Editedi e turni ni vailata ena composer',
    queueEdit: 'Editedi',
    queueSendNext: 'Ogo',
    queueSend: 'Ara',
    queueDelete: 'Dokai',
    queueResume: 'Fokotu',
    queueResumeTip: 'E nofoti na Stop — fokotu e vakarorogo ni turni ni vailata',
    snippetsTitle: 'Vakatawa',
    snippetsDesc: "Vakabodobi na vakatawa va'opotpoto mo vakabarea.",
    dropFiles: 'Vadoudou na fa mo vakabarea.',
    dropSession: 'Vadoudou mo vakalinki na vakavutaki ni vileso.',
    snippets: {
      codeReview: {
        label: 'Tatausarako kodo',
        description:
          'Tatau vakatitimatimatini na vakabara o koko, vakatapu e sa lavo tisea, kea na vakatamana e sa lava.',
        text: 'Tupou tatausara tiko na kodo, vakatapu, kea na vakatamana e sa lava.'
      },
      implementationPlan: {
        label: 'Vakaburutara vakabimplementasi',
        description: 'Vakaburutara na yawa vakatari ka toki vakabodo na kodo, vakasa na diff.',
        text: 'Tupou vakaburutara vakabimplementasi vaitarovi ka toki vakabodo na kodo.'
      },
      explainThis: {
        label: 'Vakamamataka tiko',
        description: 'Vakamama na yawa e galo na kodo o lo, ka vakalinki na fa rarama.',
        text: 'Tupou vakamamataka na yawa e galo, ka vakalinki na fa rarama.'
      }
    },
    message: 'Yoron',
    queueStuckTitle: 'Karere e saa tau levu ka e saa vakabai',
    queueStuckBody: 'E saa vakabai na vakarorogo e saa tau levu. E gaga tau levu — ni kai vakarorogo.',
    previewUnavailable: 'Previu e se ari',
    dictating: 'E takete',
    preparingAudio: 'E teuteu le audio',
    speakingResponse: 'E saa vakata na valevaka',
    readingAloud: 'E saa lavo',
    themeSuggestions: 'E sau na kate komputa',
    noMatchingThemes: 'E se ra kate e duadua.',
    themeTryPost: '.',
    attachLabel: 'Vakawhau',
    files: 'Eruvou…',
    folder: 'Vate…',
    images: 'Atas…',
    pasteImage: 'Vakapasi ata',
    promptSnippets: 'Ererere prompt…',
    tipPre: 'Vakihoko: kiria',
    tipPost: 'mo vakagaga eruvou.',
    themeTryPre: 'Ko',
    url: 'URL…',
    wakingProfile: profile => `Vakayadrati ${profile}…`,
    newSessionPlaceholders: [
      'Na cava eda tara tiko?',
      'Solia e dua na cakacaka vei OpenAmer',
      'Na cava o vakasamataka tiko?',
      'Vakamacalataka na ka o gadreva',
      'Na cava meda cakava?',
      'Taroga na ka ga',
      'Tekivu ena dua na takete'
    ],
    followUpPlaceholders: [
      'Vakauta e dua na taro tarava',
      'Kuria na ivakamacala',
      'Vakamatailalaitaka na kerekere',
      'Na cava e tarava?',
      'Tomana tiko',
      'Tosoa tale',
      'Veisautaka se tomana'
    ],
    queued: count => `${count} Waraka tiko`,
    queuedPaused: count => `${count} E tuvatuva ni wawa — vakacegui`,
    attachments: count => `${count} ivakabiri${count === 1 ? '' : 's'}`,
    previewLabel: label => `Raica taumada ${label}`,
    couldNotPreview: label => `Sega ni rawa ni raici taumada ${label}`,
    removeAttachment: label => `Kauta laivi ${label}`,
    promptLab: {
      title: 'Vale ni ivakaroti',
      description: 'Vakasaqara, raica na veimataqali, se maroroi na ivakaroti nomu.',
      searchPlaceholder: 'Kunea na ivakaroti',
      saved: 'Ivakaroti sa maroroi',
      savedEmpty: 'Sega ni ivakaroti sa maroroi',
      topicsTitle: 'Veimataqali',
      showLess: 'Vakaraitaka vakalailai',
      showMore: 'Vakaraitaka vakalevu',
      filterAll: 'Kece',
      filterCore: 'OpenAmer',
      filterOwn: 'Noqu',
      empty: 'Sega ni ivakaroti e veiganiti',
      emptyHint: 'Digitaka e dua tale na veimataqali se vakavacua na vakasaqara.',
      newPrompt: 'Ivakaroti vou',
      newPromptTitle: 'Iulutaga',
      newPromptBody: 'Itukutuku ni ivakaroti kei [veivanua ni veisosomi]',
      savePrompt: 'Maroroi na ivakaroti',
      cancelPrompt: 'Vakavacua',
      bookmark: 'Vakailoga na ivakaroti',
      unsavePrompt: 'Vakavacua na vakailoga',
      removePrompt: 'Vakarusa na ivakaroti',
      suggestedByCore: 'Ivakasala mai vei OpenAmer',
      createdByYou: 'Buli mai vei iko',
      insertHint: 'e na dua na ivakaroti e vakacuruma ki na ivolavola',
      topics: {
        analyze: 'Vakadikeva',
        ask: 'Torrutaka',
        assist: 'Tautaua',
        followUp: 'Tosega',
        code: 'Kodo',
        create: 'Vakarorogo',
        edit: 'Vakayori',
        learn: 'Opi',
        optimize: 'Vakawelawela',
        personalize: 'Vakatau',
        prepare: 'Vakama',
        troubleshoot: 'Vakasaqata'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Vakatautau i vakasaqata vakarorogo vakawase AI mai na vakasaqata vakatawa na [purpose]: na koto vakawinikina, na koto e saqata, na i method e rere ga kina.',
          title: 'Vakatautau AI mai na vakasaqata vakatawa'
        },
        'compare-options': {
          body: 'Vakasaqata na koto vakawinikina na koto e saqata o [Option A] mai [Option B] na [project] vakayabati na i vakatawa e duadua, ka gadeki na i e tawa na kohia.',
          title: 'Vakabuka na fili A mai B'
        },
        'compare-history': {
          body: 'Vakatautau na kako o [projects or approaches] na [time range], ka sori na i lesoni e sa raiti.',
          title: 'Vakatautau na kako o na ga'
        },
        'summarize-differences': {
          body: 'Vakayau na i differensi vakawinikina o [tool 1] mai [tool 2] na [use case] na i tebali: vakasaqata, vakabuka, kato, risk.',
          title: 'Vakayau na i differensi o na i tool'
        },
        'root-cause': {
          body: 'Vakasaqata [symptom] ka vakabuka na kaukau e vakararama mai na i fakatupuga. Na i hypothesis ta du na i check e vakararama na kaukau.',
          title: 'Vakabuka na kaukau mai na i fakatupuga'
        },
        'measure-claim': {
          body: 'Na kodoqu o [claim]. Vakadefina na i measurement tafadua e vakarorogo na kaukau, ka vakayori ka vakasaqata na i nombu.',
          title: 'Vakarorogo na kodoqu ki na i measurement'
        },
        'clarify-scope': {
          body: 'I nao gase vakayori [task], torrutaka mai na i galo lima e na i vakayali e vakabuka na i design.',
          title: 'Vakamaqoma mudi na i vakarorogo'
        },
        'challenge-assumptions': {
          body: 'Soli vakavulici na veika e vakasamataki tiko ena plan oqo me baleta na [area]. Vakavulici vakacava era sa vakadewavaki ka vakacava era vakatovotovo ga.',
          title: 'Vakavulici na veika e vakasamataki tiko'
        },
        'whats-missing': {
          body: 'Na cava e yali tikoga me vaka me sa oti na [goal]? Solia vakavulici na veika e yali ena vakode, test, docs kei na error handling.',
          title: 'Na cava e yali tikoga'
        },
        'decision-record': {
          body: 'Soli vakavulici na rekoda ni veisau me baleta na [decision]: ituvaki, na veisau e vakasamataki, na veisau e vakayagataki, na kena ibalebale, kei na cava e rawa ni vukutaka.',
          title: 'Soli na rekoda ni veisau'
        },
        'second-opinion': {
          body: 'Vakayagataka na nomu vakasama me vaka na dua e sega ni vakabauta na [plan or code]. Na cava e rawa ni vuna na kena sivi, kei na cava na sala yava me taqomaki kina?',
          title: 'Kua na dua tale na vakasama'
        },
        'plan-my-day': {
          body: 'Soli vakavulici na cakacaka e sega ni oti ena project oqo ena kena ibalebale ka vakavulici na tolu na ka me cakava eda eda siga, vaka na kena vuna.',
          title: 'Plan-a na noqu siga'
        },
        'summarize-thread': {
          body: 'Soli vakavulici na veitalanoa oqo: na veisau e sa vakadewavaki, na veitursiga e sega ni sa vakasautaki, kei na cava e rawa ni yaco tuadega. Me vakusa na 150 na vosa.',
          title: 'Soli vakavulici na veitalanoa oqo'
        },
        'draft-reply': {
          body: 'Soli na vakasama ni sauma me baleta na [message] ena noqu vosa: vakalailai, vakadewavaki, sega ni tiko na vosa vaka-vakatovotovo. Solia na dua na ka e sega ni sa vakaivakarau mai vei ira.',
          title: 'Soli na vakasama ni sauma'
        },
        checklist: {
          body: 'Vakasautaka na [goal] me vaka na checklist e tiko na kena iyalayala ni vakadewavaki ena veika kece, me kua ni vakavulici me oti me sega na vakode.',
          title: 'Vakasautaka me vaka na checklist'
        },
        'meeting-notes': {
          body: 'Vakasautaka na notes oqo me vaka na cakacaka e tiko na kena dau-cakacaka kei na ituvaki ni tuadega, sakataposa solia na veika e sega ni vakadewavaki.',
          title: 'Notes ki na cakacaka'
        },
        'resume-work': {
          body: 'Waqaa na ituvaki ni project oqo ka vakavulici vakadewavaki na vanua eda sa tucake kina, na cava e sa vakadewavaki, kei na dua na ituvaki ni tuadega.',
          title: 'Kua na vanua eda sa tucake kina'
        },
        'find-open-todos': {
          body: 'Search-a na project oqo me baleta na TODO, FIXME kei na code e sega ni oti, sakataposa vakavulici na kena risk kevaka e vakayali.',
          title: 'Kua na veika e sega ni oti'
        },
        'recap-session': {
          body: 'Soli vakavulici na session makawa me baleta na [topic]: na cava e veisau ena disk, na cava e vakatovotovo ga, kei na cava e sega ni tiko na vakode.',
          title: 'Soli vakavulici na session makawa'
        },
        'catch-up-changes': {
          body: 'Vakavulici na veika e veisau ena repo oqo mai na [date or commit] ka vakavulici na veisau ni cakacaka mai na refactors kei na formatting.',
          title: 'Kau taura na gaussa'
        },
        'restore-context': {
          body: 'Vakadusi na vakarorogo vaku ena [task] mai na repo kei na basisa: na ga e vakayagani, na ga e testi kina, kei na ga e usu mavo.',
          title: 'Vakadusi na vakarorogo vaku'
        },
        'code-review': {
          body: 'Vakatawa na ga e tudei ena vakayagani vakayaga kei na ga e loloma: na vakayagani vakayaga, na edge case e sa loloma, kei na test e sa tu vakayaga. Vakasa na vakadidigo vakayaga, kei na file kei na laini.',
          title: 'Vakatawa na code'
        },
        'implementation-plan': {
          body: 'Vakayaga na vakaoti vakayagani e tawa kei na code: na file, na vakarorogo, na vakayali, kei na ga e vakama kina na kooti e soa.',
          title: 'Vakaoti vakayagani'
        },
        'explain-this': {
          body: 'Vakamacau na ga e vakayagani kina kei na file vakarorogo: na vakasa e vakatokani, na vakayagani data, kei na ga e sa levu.',
          title: 'Vakamacau na code'
        },
        'write-tests': {
          body: 'Vakayaga na test e sa tu vakayaga ena ga e tudei, kei na e tawa e sa yago kina na ga e sa oti. Vakayaga kei na vakaraita na ga e tudei.',
          title: 'Vakayaga na test e sa tu vakayaga'
        },
        'find-bug': {
          body: 'Vakasa na ga e vakayagani kina [symptom]. Vakayaga na vakasa e tawa, vakadodo kina na vakarorogo vakayaga, kei na ga e sa oti na code.',
          title: 'Vakasa na bug'
        },
        'tighten-diff': {
          body: 'Vakadidimo na ga e tudei ki na diff e tiniest e vakayagani na problema. Vakayaga na ga e sa leva kei na ga e vakayagani kina.',
          title: 'Vakadidimo na diff'
        },
        'scaffold-feature': {
          body: 'Vakayaga [feature] mai na vakasa ki na vakasa: na vakarorogo data, na vakasa e vakatokani, na test kei na base. Vakayaga na file e soa e vakayagani.',
          title: 'Vakayaga na feature'
        },
        'write-readme': {
          body: 'Vakayaga na README ena vokovoko: na ga e vakayagani, na ga e vakayagani kina, na ga e vakama kina e vakayagani, kei na ga e sa vakatawa.',
          title: 'Vakayaga na README'
        },
        'api-endpoint': {
          body: 'Vakayaga na endpoint ena [resource]: na route, na vakayali, na ga e yago kina, kei na test e tawa ki na ga e soa. Vakadusi na vakarorogo e tudei.',
          title: 'Vakayaga na endpoint'
        },
        'ui-component': {
          body: 'Vakayaga [component] mai na vakayagani e tudei: na vakasa e tawa, e tu vakayaga, e yago, kei e tu vakayaga, kei na ga e vakayagani na keyboard.',
          title: 'Vakayaga na UI component'
        },
        'sample-data': {
          body: 'Vakayaga na data vakarorogo ena [entity]: na laini 20 e vakayagani na edge case e sa tu vakayaga na UI.',
          title: 'Vakayaga na data vakarorogo'
        },
        'rename-across': {
          body: 'Veisaui [old name] ki [new name] ena veisiga kece e vakayagataki kina, vakaitauvata kei na tests, docs kei na config. Vakalauyala na lisiti ni bera ni veisautaki.',
          title: 'Veisaui ena codebase taucoko'
        },
        'extract-function': {
          body: 'Vakavulici [block] ki na function e vakataki vakataki kei na test. Me vakaoti ga na kena cakacaka ka vakamacalataka na vuna e dodonu kina na yaca.',
          title: 'Vakavulici e dua na function'
        },
        'migrate-api': {
          body: 'Veisautaka [call site] ki na [new API]. Sोत्aka na veisauga kece ni cakacaka ka vakavulici vakaitauvata kei na test.',
          title: 'Veisautaka ki na API vou'
        },
        'update-deps': {
          body: 'Update-aka [dependency] ki na version vou duadua e rawa ni vakayagataki, vakayacora na checks, ka vakaraitaka na ka e sa rui vakaivakavaki kei na diff e vakadodonutaka.',
          title: 'Update-aka na dependencies'
        },
        'format-pass': {
          body: 'Vakayacora na formatter ena [path] me vaka e dua na commit vakataki, me rawa ni vunitaki vinaka na veisauga vou. Vakaraitaka ni na formatting wale ga na diff.',
          title: 'Vakayavora formatter taso'
        },
        'tour-codebase': {
          body: 'Vakavulici au ena codebase oqo: na lima na faila era vakamacalataka na levu ni cakacaka, ena iyalayala dodonu, kei na dua na sentence me na dua vei ira.',
          title: 'Tour na codebase'
        },
        'teach-concept': {
          body: 'Vakavulici au ena [concept] me tekivutaka mai na ka au sa kila me baleta na [related thing], kei na dua na ivakaraitaki vakataki kei na dua na cala e rawa ni yaco.',
          title: 'Vakavulici au ena concept'
        },
        'trace-dataflow': {
          body: 'Vakayacora na trace ni [value] mai na vanua e tekivutaka ena system ki na vanua e vakavulici kina ka vakaraitaki. Yacava na veisiga kece ena faila kei na function.',
          title: 'Trace na data flow'
        },
        'quiz-me': {
          body: 'Vakavulici au ena [topic] kei na lima na taro era sa qase tiko, na kena tiko na vakamacala ena taro au cala kina.',
          title: 'Quiz au'
        },
        'reading-list': {
          body: 'Yaca na lisiti ni vutuni ni [topic]: na primary sources e tekivutaki, na ka e vakamacalataka kei na ka e sega ni vakamacalataka.',
          title: 'Curate e dua na reading list'
        },
        'profile-hotpath': {
          body: 'Profile-aka [path or function] ka yaca na tolu na costs levu duadua kei na numera. Me kua ni veisautaki e dua na ka me bera ni vakayacori tale na measurement.',
          title: 'Profile na hot path'
        },
        'reduce-tokens': {
          body: 'Lutuva na token cost ni [prompt or request] me rua na kena isau me kua ni sivi na veisauga e veisautaka na Sautu. Vakaraitaka na bera ni veisau kei na oti ni veisau.',
          title: 'Lutuva na token cost'
        },
        'cache-plan': {
          body: 'Design-aka na cache ni [call]: key, invalidation, staleness risk kei na test e vakaraitaka ni sega ni rawa ni yaco na stale read.',
          title: 'Walu cake cache'
        },
        'query-tuning': {
          body: 'Me vakavulavula [query] ka vakaraitaka na plan sa oti. Ke sega ni veisau na plan, vakaraitaka ka tinia.',
          title: 'Vakavinikina na query'
        },
        'bundle-size': {
          body: 'Vakamacalataka na vuna e tubu kina na [bundle] ena [size] ka kauta tani me kua ni veisau na cakacaka. Vakaraitaka na veisau ni size.',
          title: 'Vakalailai na bundle'
        },
        'set-tone': {
          body: 'Mai oqo, saumaki ena [tone, e.g. blunt and short]. Me tiko na code kei na commits ena vosa Vaklish.',
          title: 'Vakatutua na tone'
        },
        'set-format': {
          body: 'Saumaki vakasama na iyalayala e liu, sa vacu e tolu na laini vakaivakarau. Me kua ni tiko na itekivu kei na iotioti.',
          title: 'Vakatutua na iyalayala ni saumaki'
        },
        'define-boundaries': {
          body: 'Nanuma na ruluna oqo ni projeki: saumaki ena [do this], me kua ni [do that]. Vakayagataka me kua ni vakersau',
          title: 'Vakatutua na cakacaka kei na sega ni cakacaka'
        },
        'remember-context': {
          body: 'Vakavulavula oqo me tiko tudei: [fact]. Vakayagataka ena veisiga mai oqo me kua ni vakersau',
          title: 'Nanuma na context oqo'
        },
        'explain-my-style': {
          body: 'Waqa na noqu iyalayala e liu ka vakamacalataka na noqu cakacaka ena lima na point, sa vacu vakaraitaka na veisau e dodonu mo cakava.',
          title: 'Waqa na noqu style'
        },
        'release-checklist': {
          body: 'Sereka na checklist ni release ni [version]: na ka sa vakadinadinataki, na ka e sivi, na ka e vakaraitaki, kei na trigger ni rollback.',
          title: 'Checklist ni release'
        },
        'migration-plan': {
          body: 'Sereka na plan ni migration ni [change]: na iyalayala ni veisiga, na ka e rawa ni cakava rua, kei na sala ni vakadinadinataki na veisiga.',
          title: 'Plan ni migration'
        },
        'test-plan': {
          body: 'Sereka na plan ni test ni [feature]: na veika e bibi, dua na test me baleta na dua, kei na test e liu mo vola.',
          title: 'Plan ni test'
        },
        'risk-register': {
          body: 'Sereka na risiki ni [plan] vata kei na kena rawa, na kena vakavuna, kei na signal e yava me rairai tu',
          title: 'Register ni risiki'
        },
        'rollback-plan': {
          body: 'Sereka na plan ni rollback ni [change]: na iyalayala ni veisiga me suti tale, na data e dodonu me tiko, kei na sala ni vakadinadinataki ni sa sautu na rollback.',
          title: 'Plan ni rollback'
        },
        'debug-repro': {
          body: 'Tara na ivakaraitaki lailai duadua ni [bug] ka vakaraitaka ni sega ni cakacaka. Kakua ni vakavoui ni se bera ni vakadeitaki na ivakaraitaki.',
          title: 'Tara e dua na ivakaraitaki'
        },
        'read-stacktrace': {
          body: 'Wilika na stack trace oqo, vakatokara na frame imatai e nei keimami, ka tukuna na ituvaki ni code ena gauna yacova yani.',
          title: 'Wilika na stack trace'
        },
        'flaky-test': {
          body: 'Vakasaqara na vuna e sega ni vakadeitaki kina na [test]: e baleta na gauna, na ituvaki veiwasei, se na itovaki ni vanua? Ripota na ivakaraitaki, qai vakavoui na vu ni leqa.',
          title: 'Vakadeitaka na test sega ni vakadeitaki'
        },
        'env-diff': {
          body: 'Vakatautaurataka na itovaki ni vanua e cakacaka kina na [thing] kei na vanua e cala kina: veitabagauna, sala, veivakadidike ni itovaki, kei na veivakadonui.',
          title: 'Vakatautaurataka na itovaki ni vanua'
        },
        'recover-state': {
          body: 'Sa cala na ituvaki oqo: [symptom]. Vakadeitaka na ka e se vinaka tiko, vakamaroroi, qai vakavoui ena dua na kalawa e vakadeitaki ena dua na gauna.',
          title: 'Vakavouya na ituvaki sa cala'
        }
      }
    }
  },
  statusStack: {
    agents: 'Vakamateki',
    running: 'Roko',
    stop: 'Tuso',
    dismiss: 'Yamatia',
    coding: {
      title: 'Vakawe',
      noBranch: 'Cau ni ga e se',
      detached: 'E sa weka tani',
      clean: 'Dakuteka',
      review: 'Siviti',
      close: 'Katakici',
      openChanges: 'Cura i na Vakalovorova',
      openFile: "Cura i na Fa'otua",
      stage: 'Vakatarawaiti',
      unstage: 'Katara i ka taraiti',
      stageAll: 'Vakatarawaiti soqo',
      viewAsTree: 'Noda e vaka Krau',
      viewAsList: 'Noda e vaka Tini',
      revert: 'Vakalakahi',
      revertAll: 'Vakalakahi soqo',
      revertConfirm:
        "Be e lusi i na vakalovorova ki na fa'otua ka vakatoro e na fa'otua ki na ulutaki? E sega ni vakabisia.",
      revertAllConfirm: "Be e lusi i na vakalovorova soqo ka vakatoro na fa'otua ki na ulutaki? E sega ni vakabisia.",
      staged: 'E sa taraiti',
      noChanges: 'E sega ni vakalovorova',
      notRepo: 'E sega ni vaka-Git i na koo',
      noDiff: 'E sega ni vakadokodoke',
      scopeUncommitted: 'E sega ni ulutaki',
      scopeBranch: 'Vakabuka',
      scopeLastTurn: 'Viti na kawa',
      commit: 'Vakaisewa',
      commitAndPush: 'Vakaisewa & Dusauti',
      generateCommitMessage: 'Vakaisewa vou',
      stopGenerating: 'Tamatisea',
      createPr: 'Vakarokoroka PR',
      openPr: 'Vakavokai PR',
      ghMissing: 'Instalei GitHub CLI (gh) ka vakaisoro mo vakavokai PR',
      agentShip: 'Vakana OpenAmer mo vakavokai PR',
      agentShipPrompt:
        'Dokodo na mua oqo, vakaisewa ki na vou conventional-commit ma adiseka, guta na rara, ka dokodo na pull request.',
      newBranch: 'Rara vao',
      worktrees: 'Vakayapa',
      commitPlaceholder: 'Qasayabula (⌘↵ ni vola)',
      changed: count => `${count} veisau`,
      ahead: count => `${count} e liu`,
      behind: count => `${count} e muri`,
      branchOffFrom: base => `Tabana vou mai na ${base}`,
      switchTo: branch => `Vukica ki na ${branch}`,
      switchFailed: branch => `Sega ni rawa ni vukici ki na ${branch}`
    },
    background: count => `${count} Cakacaka e daku`,
    subagents: count => `${count} Dauveivuke lailai${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Cakacaka ${done}/${total}`,
    exit: code => `curu i tuba ${code}`
  },
  updates: {
    stages: {
      idle: 'Vakavalokalo…',
      prepare: 'Vakavalokalo…',
      fetch: 'A sevesi…',
      pull: 'Vakarorogo…',
      pydeps: 'Vakaisai…',
      update: 'Vakaukau OpenAmer…',
      rebuild: 'Vakaturuaki aplikesheni desktop…',
      restart: "O fa'anotu toe OpenAmer…",
      done: "U sa oti e fo'ou",
      manual: "Fo'ou mai na terminali",
      guiSkew: "Fo'ou e apiseiseni",
      error: "U tau na fo'ou"
    },
    maybeLater: 'Muri kama',
    manualTitle: 'Whakawhaka mai i terminali',
    manualBody:
      'O vakaisovaki OpenAmer mai na command line, o koya e rawa talega ni vakayacori na updates ikea. Vakapipita oqo ena nomu terminal:',
    manualPickedUp: 'Ka picking mai OpenAmer i te vershioni nui inaigi āku kā whakatuwhera.',
    guiSkewTitle: 'Whakawhaka mai i desktop app',
    guiSkewBody:
      'Ua whakawhaka mai te backend, kāore aua changed te paketi o nei desktop app. Whakawhaka mai ki te reinstall vulei i te OpenAmer desktop app (to AppImage / .deb / .rpm) ki te aligns.',
    copy: 'Tākopi',
    copied: 'Ua tākopi',
    done: 'Ua vaka',
    applyingBody:
      'Na updater ni OpenAmer ena cakacaka ena kena wini, ka na vakadomora tale vakamatata na OpenAmer ni oti. Kakua ni vakadomora tale na OpenAmer ena gauna e vakaraitaka tiko.',
    applyingBodyBackend:
      'Kei te whakamahi te remote backend i te whakawhaka mai, ka restart vulei. Ka reconnect vulei i OpenAmer āku ko hoki mai.',
    applyingClose: 'Ka close tēnei window āku e rere ana te whakawhaka mai, ka reopen vulei i OpenAmer iā ia.',
    errorTitle: 'Kāore i oti te whakawhaka mai',
    errorBody: 'E ia — kāore i lost. E taa e faa try vulei inaigi.',
    notNow: 'Kāore fō nei',
    applyStatus: {
      preparing: 'Kei te whakawhaka mai te backend…',
      pulling: 'Kei te whakawhaka mai te backend…',
      restarting: 'Kei te restart te backend ki te load i te whakawhaka mai…',
      notAvailable: 'E kāore te whakawhaka mai mō te backend nei.',
      failed: 'Kāore i angsuccess te whakawhaka mai o te backend.',
      noReturn: 'Ta cogi tu na backend. E on giga na update — vakacheke na host ka backend.'
    },
    checking: "O loloi na fo'ou…",
    checkFailedTitle: "E sa'i ake e si ko na fo'ou",
    tryAgain: "Talo fa'otinu",
    notAvailableTitle: "E sa tavuli na fo'ou",
    unsupportedMessage: "E sa'i na vakorokoroki e se versioni ni OpenAmer vakatau na app vakabuti.",
    connectionRetry: "Vakili na totokoni iva, ka na tolo fa'otinu.",
    latestBody: 'O vakatau na versioni muta.',
    latestBodyBackend: 'O vakatau na versioni muta na backend.',
    allSetTitle: 'Sa vakarau tu na ka kece',
    availableTitle: "E sa vakama na fo'ou muta",
    availableBody: 'E sa valIVALI na versioni muta o OpenAmer.',
    availableTitleBackend: "E sa vakama na fo'ou backend",
    availableBodyBackend: 'E sa valIVALI na versioni muta o backend connected o OpenAmer.',
    availableBodyNoChangelog: 'E sa valIVALI na versioni muta. E sa tavuli na fanau o vakorokoroki mai na itypeseni.',
    updateNow: "Fo'ou tada",
    appErrors: {
      updateLocked:
        'E soso na update: e tabaka na OpenAmer window ke na terminal e tabaka na openamer. Mamo ki na fenua e tauri vakay rere.',
      updateFailed: 'E on giga na update. E oni na levu — e tawali na me e lost. E vaka na koe e gero.'
    },
    moreChanges: count => `+ ${count} tale na veisau${count === 1 ? '' : 's'} sa okati.`
  },
  install: {
    stageStates: {
      pending: 'Tautawaita',
      running: 'E installing',
      succeeded: 'Vota',
      skipped: 'E taituraga',
      failed: 'E soso'
    },
    oneTimeTitle: 'E giga na OpenAmer e tauri na install ta vakaviti',
    installCommand: 'Amaka ki na install',
    copyCommand: 'Amaka ki na kopy',
    viewDocs: 'Ra na dokumenti ni install',
    installTo: 'E na install ki na',
    retryAfterRun: 'E a run au — vakay rere',
    setupChoiceTitle: 'Vakayodonu na OpenAmer Desktop',
    setupChoiceDesc:
      'Fasilitia na OpenAmer gateway e tauri na koe e tabaka, ke na install OpenAmer ki na komputa ni ga oqo.',
    connectExistingTitle: 'Fasilitia na OpenAmer e tauri',
    connectExistingShort: 'Fasilitia na e tauri',
    connectExistingDesc:
      'Vakayodonu na backend e ika toqo ke na session token ke na browser sign-in. E na start na local install.',
    installLocalTitle: 'Na install OpenAmer ki na ga oqo',
    installLocalDesc: 'Tauka `OpenAmer`, vakaua na taujau Python, ka vakaua na backend ki na komputa niqo.',
    localStartUnavailable: 'E e si tu na vakaoti ki na vakaua. Ka restart na `OpenAmer Desktop` ka tovo vakale.',
    remoteSetupTitle: 'Konekti ki na `OpenAmer` e sa tu',
    remoteSetupDesc:
      'Enerau na URL ni te gateway. Na `OpenAmer Desktop` e gesea koea na gadi vakaoti ki na tokisapo na browser.',
    remoteUrlTitle: 'URL ni te gateway',
    remoteUrlDesc:
      'Vakamamuna na URL vakatau ni te gateway ni `OpenAmer`, o gaga na `https://` ka vakatau na gateway e tu i te tulaga.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'E gesea na vakamafvai ki te gateway...',
    probeError: 'E e si ake na gesea na gateway ni `OpenAmer`.',
    identityProvider: 'na vakarokoroko ni koe',
    authTitle: 'Vakamafvai',
    authSignedIn: 'E oti na hoko ki na browser.',
    connected: 'E konekoti',
    signIn: 'Hoko',
    enterUrlFirst: 'Enerau bau na URL ni te gateway.',
    signInIncomplete: 'E mukuti na kesi ni hoko ki na browser ki na oti na vakamafvai.',
    tokenTitle: 'Toki ni te sesiji',
    tokenDesc: 'Kopaea na tokisapo ni te sesiji mai na `.env` file ni te gateway e tu i te tulaga.',
    pasteSessionToken: 'Kopaea na tokisapo ni te sesiji',
    incompleteSignInTest: 'Hoko koe ki na vakamafvai ki te gateway e vakamafvai ki na OAuth.',
    incompleteTokenTest: 'Enqera tauka ni vakalolo ka qa qa o vakamatarau na gateway.',
    testConnection: 'Vakamamaru vuturaga',
    applyRemote: 'Vakayori hoki ka kabo vuturaga',
    backToSetup: 'Toe',
    failedTitle: "Ko mavala o fa'ainisitili",
    settingUpTitle: "Ko fa'akina e OpenAmer Agent",
    finishingTitle: 'Ko oti koo',
    failedDesc:
      "Ko mavala o na i tikiti o fa'ainisitili. E rawa Windows, e na rawa na sa ena OpenAmer CLI ki na fa'atue o teise e taukai. Vak stop na fa'atue OpenAmer e taukai, ka toe ni kabo. Vakarorogo na i tikiti o ka ra ko e katepiti ni teise ki na log o teise.",
    activeDesc:
      "O fa'akina mokoi ni vakavoo. Ko OpenAmer installer e kaakau mai na i vakarDependencies hoki ko fa'akonfiguri e'anga vakalou. Na i fa'atoro ni tuimela e na kalaki na i tikiti oqo.",
    fetchingManifest: 'Ko kaakau mai e installer manifest...',
    error: 'Erora',
    hideOutput: "Cakau na i katakata o fa'ainisitili",
    showOutput: "Nena na i katakata o fa'ainisitili",
    noOutput: 'Cikau, iai na i katakata.',
    cancelling: 'Ko tai...',
    cancelInstall: "Tai ki e fa'ainisitili",
    transcriptSaved: 'Ko gacoi e na katoa o te transcript ki',
    copiedOutput: 'E vakacopi!',
    copyOutput: 'Vakacopi e na i katakata',
    reloadRetry: 'Faa load hoki ka toe ni kabo',
    unsupportedDesc: platform =>
      `Se bera ni rawa na vakacurumi vakataki koya ena imatai ni dolavi ena ${platform}. Dolava na Katuba ni ivakaro ka vakayacora na ivakaro e ra, qai dolava tale na porokaramu qo. Ena sega ni caka tale na ikalawa qo ena dolavi e tarava.`,
    authNeedsOauth: provider => `Curu ena ${provider} ni bera ni vakatovolei na katuba ni sema qo.`,
    signInWith: provider => `Curu ena ${provider}`,
    testSucceeded: (baseUrl, version) => `Sa sema ki na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Sa oti e ${completed} mai na ${total} na ikalawa`,
    currentStage: stage => ` -- oqo: ${stage}`,
    lines: count => `${count} na laini${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Vakarauka koe ki OpenAmer Agent',
    headerDesc: 'Konekti ki ae tauke model ka vakatokai. E toka gome na filifia.',
    preparingInstall: 'OpenAmer e sa oti na instali. E toka se wala e na miniti ica e levu.',
    starting: 'Ke ka sa vakatokai OpenAmer…',
    lookingUpProviders: 'E lau-rei na tauke…',
    collapse: 'Bekabeka',
    otherProviders: 'Tauke eso',
    haveApiKey: 'E lava a ke API key',
    chooseLater: 'Na filifia ke tauke ka gade',
    recommended: 'Na rekomendi',
    connected: 'E konek',
    featuredPitch: 'Subskripshen vua, 300+ model e tu i eda — na ara rekomendi e runi OpenAmer',
    fireworksPitch: 'API model direct — model e tu i eda e hosti na Fireworks',
    openRouterPitch: 'API key vua, model timoti — filifia lelei',
    apiKeyOptions: {
      fireworks: {
        short: 'API model direct',
        description: 'Access direct ki na model e hosti na Fireworks AI.'
      },
      openrouter: {
        short: 'API key vua, model levu',
        description: 'E hosti na model timoti e rua na API key vua. Filifia lelei mo instali vou.'
      },
      openai: {
        short: 'Model e parivodatoga na GPT',
        description: 'Access direct ki na model OpenAI.'
      },
      gemini: {
        short: 'Môdeli Gemini',
        description: 'Tafeqa tuʻi ki na môdeli a Google Gemini.'
      },
      xai: {
        short: 'Môdeli Grok',
        description: 'Tafeqa tuʻi ki na môdeli a xAI Grok.'
      },
      local: {
        short: 'Itea host',
        description:
          'Ori OpenAmer ki se endpoint lokal o se itea host e OpenAI-compatible (vLLM, llama.cpp, Ollama, sns.).'
      }
    },
    backToSignIn: 'Foki ki te huanga mai',
    getKey: 'Toka se',
    replaceCurrent: 'Suia na value e tera',
    pasteApiKey: 'Faapina le se API',
    localApiKeyPlaceholder: 'Se API (optional — ka gena gena kama e endpoint e hoo)',
    couldNotSave: 'E gafa te penapena o te credential.',
    connecting: 'Kai kōkō',
    update: 'Whakamupdate',
    flowSubtitles: {
      pkce: 'E kai te browser kei te huanga mai, kae continue ki konei',
      device_code: 'E kai se paga fakamanatunuga i roto i la browser — e kai OpenAmer oti',
      external: 'Huanga mai iane i roto i la terminal, kae foki mai ki te talanoa'
    },
    signInFailed: 'E faili te huanga mai. Ngana hou.',
    pickDifferentProvider: 'Filifili se provider e keke.',
    authorizeThere: 'Whakamana OpenAmer i rethere.',
    copyAuthCode: "Kopyae fa'code o te vakamasomesu mo paste ia ki lalo.",
    pasteAuthCode: "Paste fa'code o te vakamasomesu",
    reopenAuthPage: 'Toe avatalei e te pege o te vakamasomesu',
    reopenSignInPage: 'Toe avatalei e te pege o te hoko mai',
    waitingAuthorize: 'E vakatamali na tamatarau vakamasomesu...',
    signedIn: 'E hoko mai au',
    reopenVerification: 'Toe avatalei e te pege o te vakamafakainca',
    copy: 'Kopya',
    defaultModel: 'Modeli matua',
    freeTier: "Tasitei ma'free",
    pro: 'Mata vinaka',
    free: "Ma'free",
    change: 'Suia',
    startChatting: 'Amata',
    startingSignIn: provider => `Sa tekivu na curu ki ${provider}...`,
    verifyingCode: provider => `Sa vakadeitaki tiko na nomu nabavuni vei ${provider}...`,
    connectedProvider: provider => `Sa semati o ${provider}`,
    connectedPicking: provider => `Sa semati o ${provider}. Sa digitaki tiko e dua na ivakaraitaki taumada...`,
    signInWith: provider => `Curu ena ${provider}`,
    openedBrowser: provider => `Keitou sa dolava na ${provider} ena nomu barausa.`,
    autoBrowser: provider =>
      `Keitou sa dolava na ${provider} ena nomu barausa. Vakatara na OpenAmer e kea mo semati vakataki koya — sega ni gadrevi me lavetaki se vakabiri e dua na ka.`,
    externalPending: provider =>
      `E curu na ${provider} ena kena CLI ga. Cakava na ivakaro oqo ena katubaleka ni ivakaro, qai lesu mai ka digitaka "Au sa curu":`,
    deviceCodeOpened: provider => `Keitou sa dolava na ${provider} ena nomu barausa. Vakacuruma na nabavuni oqo e kea:`,
    price: (input, output) => `${input} curu / ${output} lako tani ena Mtok`,
    docs: provider => `${provider} na ivola`
  },
  modelPicker: {
    title: 'Suia modeli',
    current: 'Taitai:',
    unknown: '(te ila)',
    search: 'Suia e te takamana modeli...',
    noModels: 'E toa la modeli.',
    addProvider: 'Tā e takamana',
    loadFailed: 'E le gali na cika i tau modu',
    noAuthenticatedProviders: 'E sega ni na vosa na makamakau ni vakatoro.',
    pro: 'Niusila',
    proNeedsSubscription: 'E gaurа e modu ni Niusila i subskripshen ni OpenAmer ni vakabivita.',
    free: 'Vakabivi',
    freeTier: 'Vakabivi',
    priceTitle: 'Vakarorogo ni Cika/Caqa ena milioni ni tokoni',
    wasPrice: 'e'
  },
  modelVisibility: {
    title: 'Modu',
    search: 'Civivo na modu',
    noAuthenticatedProviders: 'E sega ni na vosa na makamakau ni vakatoro.',
    addProvider: 'Cusi na makamakau…'
  },
  shell: {
    windowControls: 'Niyake vakavili',
    paneControls: 'Niyake vakavili',
    appControls: 'Niyake vakavili',
    modelMenu: {
      search: 'Civivo na modu',
      noModels: 'E sega na modu e rau',
      editModels: 'Vakabirauti na Modu…',
      refreshModels: 'Vakafou na Modu',
      fast: 'Vakarabai'
    },
    gatewayMenu: {
      checkingInference: 'Siaka ko vakainference',
      disconnected: 'Vaietaki',
      openSystem: 'Openi te paneli e vakatokani',
      recentActivity: 'Veitouvi e taluvu',
      viewAllLogs: 'Kilani na logs e sooti →',
      messagingPlatforms: 'Platomformi vakatokani mesi',
      gateway: 'Viani',
      connected: 'Vakaikotau',
      connecting: 'I vakaikotau',
      offline: 'I sa wekeweke',
      inferenceReady: 'Te inferensi e sa rawa',
      inferenceNotReady: 'E sa rawa madi te inferensi',
      connection: label => `iSema: ${label}`
    },
    approvalMode: {
      title: 'Mo reka tu',
      manual: 'Manuali',
      manualDescription: 'Tarohia qooqoo o gega e sa vakamanatoa',
      smart: 'Vakatoa',
      smartDescription: 'Vakatevitia na gega o taro koo vei e sa gani',
      off: 'Cakacau',
      offDescription: 'Cika binaa ni titi vakamanatoa',
      ariaLabel: mode => `iVakarau ni veivakadonui: ${mode}`
    },
    statusbar: {
      unknown: 'Te levu na',
      restart: 'Foki',
      update: 'Whakamumuna',
      updateInProgress: 'Ko tu faanongo whakamumuna',
      closeCommandCenter: 'Closei te Kiromama Vakamauri',
      openCommandCenter: 'Openi te Kiromama Vakamauri',
      showTerminal: 'Whakaaturi te terminali',
      openModelPicker: 'Ava e filemodel',
      modelPinned: 'e vakamanamana gena e n Songsomu; e na gtalabaki e chat kau e gani e n Settings tautoga',
      hideTerminal: 'Hidi terminali',
      gateway: 'Vate punsema',
      gatewayReady: 'parata',
      gatewayNeedsSetup: 'eonoiaji',
      gatewayChecking: 'eitaroina',
      gatewayConnecting: 'eihono',
      gatewayOffline: 'laivoa',
      gatewayRestarting: "e toe fa'otu…",
      gatewayTitle: "Le fa'anotu o le vate fakapana a OpenAmer",
      agents: 'Kauti',
      closeAgents: 'Mumui kauti',
      openAgents: 'Tudou kauti',
      cron: 'Karone',
      openCron: 'Tudou mahi karone',
      webhooks: 'Uebhuki',
      openWebhooks: 'Tudou uebhuki',
      starmap: 'Kalapeti pamene',
      openStarmap: 'Tudou kalapeti pamene',
      turnRunning: 'E rere',
      currentTurnElapsed: 'Le taimi e āhiahia o le huri e tudei',
      contextUsage: 'Votevokai',
      contextUsagePanel: {
        categories: {
          conversation: 'Vakavutau',
          memory: 'Manimemo',
          rules: 'Tulou',
          skills: 'Toka',
          subagent_definitions: 'Tinakore taufi',
          system_prompt: 'Galatatoka mai',
          tool_definitions: 'Tinakore yawa',
          mcp: 'MCP'
        },
        empty: 'Ara data konteksti',
        loading: 'Okawa…',
        title: 'Votevokai konteksti',
        percentFull: percent => `${percent}% Tawa`,
        tokenSummary: (used, max) => `${used} / ${max} Tikina ni vosa`
      },
      openContextUsage: 'Dakuina votevokai konteksti',
      session: 'Viti',
      runtimeSessionElapsed: 'Viti yawa',
      yoloOn:
        'YOLO on — e vakarokorokai automatiki na isoro ni levu. Click ena sa OFF. Shift+click e vakay-toggle k Globally.',
      yoloOff: 'YOLO off — Click ena vakarokoroka automatiki na isoro ni levu. Shift+click e vakay-toggle k Globally.',
      modelNone: 'Wale',
      noModel: 'Caka modeli',
      switchModel: 'Vakacau modeli',
      commitsBehind: (count, branch) => `${count} na veisau${count === 1 ? '' : 's'} e muri ${branch}`,
      desktopVersion: version => `OpenAmer ni delanidesi, ilavelave ${version}`,
      backendVersion: version => `iVakarau e muri, ilavelave ${version}`,
      clientLabel: version => `iVakasema, ilavelave ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Yawa: ${host}`,
      connectionCloud: host => `O: ${host}`,
      connectionCloudTooltip: host => `Semati ki na O ni OpenAmer ena ${host} · kilikitaka mo lewa`,
      connectionSshTooltip: host => `Semati ena SSH ki ${host} · kilikitaka mo lewa`,
      connectionRemoteTooltip: host => `Semati ki na sistemu yawa e muri ${host} · kilikitaka mo lewa`,
      backendLabel: version => `Sistemu e muri, ivakadewa ${version}`,
      commit: sha => `Veisau maroroi ${sha}`,
      branch: branch => `Tabana ${branch}`,
      subagents: count => `${count} dauveivuke lailai${count === 1 ? '' : 's'}`,
      failed: count => `${count} sega ni rawa`,
      running: count => `${count} cakacaka tiko`,
      modelTitle: (provider, model) => `iVakaraitaki · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      noOptions: 'E sega na ndodonoka ki te modela',
      options: 'Ndodonoka',
      thinking: 'Pilota',
      fast: 'Vite',
      effort: 'Kaukau',
      minimal: 'I lolote',
      low: 'I loaloa',
      medium: 'I wastani',
      high: 'I kaukau',
      xhigh: 'I kaukau soa',
      max: 'I soro duadua',
      ultra: 'I soro duadua lauta',
      updateFailed: 'I sogo i te vakatau i te modela',
      fastFailed: 'I sogo i te vakatau o te mode vite'
    }
  },
  rightSidebar: {
    aria: 'Idovodovo ki je',
    panelsAria: 'Takete ni idovodovo ki je',
    files: 'Sistema ni faila',
    terminal: 'Termina',
    noFolderSelected: 'O le folodo e fili',
    changeCwdTitle: 'Vakatau e te directory levu',
    remotePickerTitle: 'Fili e folodo e levanoudaku',
    remotePickerDescription: 'Madake folodo e ga na backend e connected.',
    remotePickerSelect: 'Fili e folodo',
    openFolder: 'Ava e folodo',
    refreshTree: 'Fasilia e n sere',
    collapseAll: 'Bulbuka e n folodo kei',
    previewUnavailable: 'E sa lavu e prevyu',
    noProjectTitle: 'O le projekiti',
    noProjectBody: 'Ava e projekiti vakamedake e na faila kei ena vakayapas.',
    noProjectOpen: 'O le projekiti e ava',
    noDiffs: 'O le difusi',
    unreadableTitle: 'E sa lavu ena lomawa',
    emptyTitle: 'Watekoro',
    emptyBody: 'E watekoro na vakabaka.',
    treeErrorTitle: 'Koro na sakhavu',
    treeErrorBody: 'E xa niuqama na sakhavu ni vakabaka ena loloqo vakabaka.',
    tryAgain: 'Ora katakata',
    loadingTree: 'E tadola na sakhavu ni vakabaka',
    loadingFiles: 'E tadola na vakabaka',
    terminalHide: 'Daisa na terminal',
    terminalsAria: 'Na terminal',
    terminalNew: 'Terminal vaovoo',
    terminalCloseOthers: 'Katakata na ka te',
    terminalCloseAll: 'Katakata kotoa',
    addToChat: 'Vakororogo ki na chat',
    folderTip: cwd => `${cwd} — kiliki me veisautaka na waqani`,
    couldNotPreview: path => `Sega ni rawa ni raici taumada na ${path}`,
    unreadableBody: error => `Sega ni rawa ni wiliki na waqani qo (${error}).`
  },
  preview: {
    tab: 'Prevyu',
    closeOthers: 'Katakata na ka te',
    closeToRight: 'Katakata na ka taumini',
    closeAll: 'Katakata kotoa',
    closePane: 'Katakata na pane ni prevyu',
    loading: 'E tadola na prevyu',
    unavailable: 'E sega ni prevyu',
    opening: 'Vakatokanga...',
    hide: 'Tago',
    openPreview: 'Vakatoka i-vakachapula',
    openInBrowser: 'Vakatoka ki te browser',
    sourceLineTitle: 'Klik me digitaka · shift-klik me vakabalavu · dreta ki na composer',
    source: 'ITUKU',
    renderedPreview: 'VAKACHAPULA',
    diff: 'TE DIFFERENCE',
    unknownSize: 'Te itauka e se tauvata',
    binaryTitle: 'E file binari',
    largeTitle: 'E levu na file',
    previewAnyway: 'Vakachapula tale',
    truncated: 'E sa rogo na 512 KB e tokomu.',
    noInlineTitle: 'E sega na vakachapula i-loko',
    edit: 'Vakarorogo',
    editing: 'E vakarorogoya',
    unsavedChanges: 'Ga taketake na tusa e sa kepa',
    diskChangedTitle: 'E sa tauvatani na file ki na diski',
    diskChangedBody:
      'E sa tauvatani na file tawa na kai oti. Ena kojotoka e levu na versio e ou, na sega ena gade na tusa e ou ka reload?',
    overwrite: 'Tauko',
    discardReload: 'Hegogi ka lauta',
    console: {
      deselect: 'Hegogi ka fili o te iveriti',
      select: 'Fili te iveriti',
      copyFailed: 'E ivalidi se kopo i te teuteu o te konsol',
      copyEntry: 'Kopo te iveriti ni',
      sendEntry: 'Vaka te iveriti ni ki te talanoa',
      resize: 'Suʻi te lailai o te konsol o te previu',
      title: 'Konsol o te Previu',
      sendToChat: 'Vaka ki te talanoa',
      copySelected: 'Kopo ka fili ki te klipibodi',
      copyAll: 'Kopo katoa ki te klipibodi',
      copy: 'Kopo',
      clear: 'Togali',
      empty: 'E ivalidi te mōjimo konsol.',
      promptHeader: 'Konsol o te previu:',
      sentTitle: 'I vakarorogo ki te talanoa',
      messages: count => `${count} na itukutuku ni katubaleka ni ivakaro`,
      selected: count => `${count} sa digitaki`,
      sentMessage: count =>
        `${count} na itukutuku ni volaitukutuku ${count === 1 ? 'y' : 'ies'} sa kuri ena vanua ni volavola`
    },
    web: {
      appFailedToBoot: 'E ivalidi te previu app ia kama',
      serverNotFound: 'E ivalidi te serve',
      failedToLoad: 'E ivalidi te previu ia uta',
      tryAgain: 'Tatau age',
      restarting: 'OpenAmer ke toe restart...',
      askRestart: 'Vakauta OpenAmer ena restart te server',
      restartingTitle: 'Te restart o te preview server',
      restartingMessage:
        'E cakacaka tiko na OpenAmer ena background. Raica na preview console me mo raica na kena yaco.',
      restartFailed: 'E fail te restart o te server',
      hideConsole: 'Hide te preview console',
      showConsole: 'Show te preview console',
      hideDevTools: 'Hide te preview DevTools',
      openDevTools: 'Open te preview DevTools',
      unknownError: 'Error e bua',
      restartedTitle: 'E restart te preview server',
      reloadingNow: 'E reload te preview izao.',
      restartFailedTitle: 'E fail te restart o te preview',
      restartFailedMessage: 'E tauke na OpenAmer ena restart te server.',
      stillWorking:
        'OpenAmer e continue works, koi na restart result e ka sona tu. E na possibility te server command e run i te foreground.',
      workspaceReloading: 'EChanged te workspace, e reload te preview',
      moduleMimeDescription:
        'Te MIME type o Module scripts e sa tau vakaviti. E da gani vakati te static file server e serves ke app a Vite/React, e gena ko e project dev server.',
      unreachableDescription: 'E tauke na reach te preview page.',
      fallbackTitle: 'Te m preview',
      lookingRestart: taskId =>
        `E vakasaqara tiko o OpenAmer e dua na seva ni raici taumada me tekivu tale (${taskId})`,
      startRestartFailed: message => `Sega ni tekivutaki rawa na tekivu tale ni seva: ${message}`,
      finishedRestarting: message =>
        `Sa vakacavara o OpenAmer na tekivu tale ni seva ni raici taumada${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sega ni tekivu tale rawa na seva: ${message}`,
      fileChanged: url => `Sa veisau na faile, vakavodoki tale na raici taumada: ${url}`,
      filesChanged: (count, url) => `${count} na veisau ni faile, vakavodoki tale na raici taumada: ${url}`,
      watchFailed: message => `Sega ni vakaraici rawa na faile ni raici taumada: ${message}`,
      loadFailedConsole: (code, message) => `Sega ni vakavodoki rawa${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Dolava ${url}`
    },
    linkHint: '⌘/Ctrl-qiqiri ni na wasea wasea ni na nodra ivakamataki',
    closeTab: label => `Sogota na ${label}`,
    binaryBody: label => `Na raici taumada ni ${label} e rawa ni vakaraitaka na matanivola e sega ni wiliki rawa.`,
    largeBody: (label, size) => `Na ${label} e ${size}. Ena vakaraitaka ga na OpenAmer na imatai ni 512 KB.`,
    noInlineBody: mimeType => `E se rawa ni kabi na ${mimeType || 'This file type'} me ikuri ni itukutuku.`,
    saveFailed: message => `Sega ni rawa ni maroroi: ${message}`
  },
  zones: {
    showHeader: 'Nanao header',
    hideHeader: 'Tago header',
    minimize: 'Whakaiti',
    restore: 'Dekote',
    closeRunningTitle: 'Mude e na tab o lo tau?',
    closeRunningBody:
      'Lo chat e cikoci (wala koo e vakarawaiti ki o vakatawa). E mude na tab e oti, e tago kina — e gqai lo seseni e tukulei na mahoko ni makina, ia e rau kina mai na taba ni vasagala.',
    closeRunningConfirm: 'Mude tab',
    closeOthers: 'Mude na tab tale',
    closeToRight: 'Mude na tab e taba ni monogi',
    closeAll: 'Mude na tab soqo',
    newSessionTab: 'Tab vakapau',
    dirUp: 'loma',
    dirDown: 'lalo',
    dirLeft: 'vasagala',
    dirRight: 'monogi',
    pluginDisabledBody: 'Vakagainisi kina ki Sauti → Vakawiris, vakadakaiti na pane.',
    editTitle: 'Vakarokoroko',
    editHint:
      'Filimasi e vakarokoroko, wala koo e vakadraiva na fale vaka hilibe na viti. Click monogi e na viti vakawase.',
    reset: 'Vakarokoroko',
    templates: 'Vakauvuli',
    custom: 'Tohitoka',
    newGridLayout: 'Vaʻosara kiko fōlō',
    saveCurrentAs: 'Caki na saungataki gauerara seme as a template',
    nameLayoutPlaceholder: 'Fisinaca se lvei vaʻosara…',
    zoneEditorTitle: 'Edita vaʻo',
    editorHintPre: 'Kiloki ki na vakalalaka ·',
    editorHintPost: 'fakavi se lola · tauka ki na vaʻo ki na tuimā · tauka na magaleksi na tuimā ki na fakangatanga',
    templateColumns: 'Pila',
    templateRows: 'Vate',
    templateGrid: 'Kiko',
    templatePriority: 'Manamaca',
    saveApply: 'Caki ka takai',
    notExpressible: 'E tuimā na saungataki (vate polo) — kua ʻe se toʻe fakahau ki na vakalalaka tuʻunga',
    split: dir => `Wasea ${dir}`,
    move: dir => `Tosoa ${dir}`,
    pluginDisabled: pluginId => `Sa vakamatei na ikuri "${pluginId}"`,
    missingPane: paneId => `katubaleka lailai e yali: ${paneId}`,
    deletePreset: name => `Bokoca ${name}`,
    zoneTag: index => `yasa ${index}`,
    mergeZones: count => `Vakadua na yasa e ${count}`,
    customZoneName: count => `Yasa e ${count} vakatabakidua`,
    layoutNamePlaceholder: fallback => `Yaca ni ituvatuva (${fallback})`,
    zoneCount: count => `yasa e ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'E uta na tulaga',
      showEarlier: 'Näkyä vei keva',
      loadingResponse: 'E uta se taukavecuvi na OpenAmer',
      thinking: 'Mameno',
      copy: 'Dai',
      refresh: 'Fakafou',
      moreActions: 'Vei kua fakamoeʻa',
      branchNewChat: 'Vase i chat e kai',
      dismissError: 'Tutubua e gaqetaka',
      readAloudFailed: "Fa'otinau e se gaqetaka",
      preparingAudio: 'E loloi kabi...',
      stopReading: 'Toso e laubale',
      readAloud: 'Laubale',
      editMessage: 'Vakayau e kai',
      expandMessage: 'Vakalaka e kai',
      scrollToBottom: 'Vakadrilo ki te pito',
      stop: 'Toso',
      restorePrevious: 'Dokacovi e te wili e ika tale',
      restoreCheckpoint: 'Dokacovi e te wili',
      restoreFromHere: 'Dokacovi e te wili — vakabivoli i kai ni',
      restoreTitle: 'Dokacovi ki te wili ni?',
      restoreBody: 'E sa tau e kai ni, e sa manumaso e kai, ka vakabivoli te kai.',
      restoreConfirm: 'Dokacovi & vakabivoli',
      restoreNext: 'Dokacovi e te wili e kaivo',
      goForward: 'Kaa ki mua',
      sendEdited: 'Curu e kai e vakayau',
      attachingFile: 'E vakatubekeni…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Nikua, ${time}`,
      yesterday: time => `Nanoa, ${time}`
    },
    approval: {
      gatewayDisconnected: 'E sega ni connect i te vayamila a OpenAmer',
      sendFailed: 'E sega ni gauru ki te response ni whakawhana',
      run: 'Cakale',
      command: 'Kamanu',
      moreOptions: 'Mo ni option ni whakawhana',
      allowSession: 'Yawa i te sesiseni ni',
      alwaysAllowMenu: 'Yawa ga katoa…',
      jumpToApproval: 'E necessary e whakawhana',
      reject: 'Takala',
      alwaysTitle: 'Yawa ga katoa i te kamanu ni?',
      alwaysAllow: 'Yawa ga katoa',
      alwaysDescription: pattern =>
        `Qo ena vakuria na iwalewale “${pattern}” ki na nomu lisi tudei ni veivakadonui (~/.openamer/config.yaml). Ena sega ni taroga tale o OpenAmer na ivakaro vakaoqo — ena gauna ni vakayagataki qo se ena dua tale na gauna mai muri.`
    },
    clarify: {
      notReady: 'E sega ga ready i te hohopa ni vakamālō',
      gatewayDisconnected: 'E sega ni connect i te vayamila a OpenAmer',
      sendFailed: 'E sega ni gauru ki te response ni vakamālō',
      loadingQuestion: 'E load i te question…',
      other: 'O ni (lbw i te jawabu)',
      placeholder: 'Lbw i te jawabu…',
      skip: 'Omiti',
      skipped: 'E omiti',
      continueLabel: 'Tau hoki',
      lateAnswerTip: 'Vakawachati na vala vakivi',
      lateAnswerHint: 'E sa na vivili na prompt ni. Filotofo na e vakawachati koi na kora vakivi.',
      lateAnswer: (question, choice) => `Me baleta na "${question}" — noqu isau: ${choice}`
    },
    tool: {
      code: 'Koda',
      copyCode: 'Kopai koda',
      renderingImage: 'E lialiaka na sisea',
      copyOutput: 'Kopai te_OUTPUT',
      copyCommand: 'Kopai na komodo',
      copyContent: 'Kopai te_CONTENT',
      copyUrl: 'Kopai na URL',
      copyResults: 'Kopai na vili',
      copyQuery: 'Kopai na oqo',
      copyFile: 'Kopai na faila',
      copyPath: 'Kopai na teki',
      outputAlt: 'Te_OUTPUT ni yau',
      rawResponse: 'Vala ta raw',
      copyActivity: 'Kopai na galasi',
      recoveredOne: 'E vuli kede ni na levu e na step e failuro',
      failedOne: 'E failuro na e levu na step',
      statusRunning: 'E taukoki',
      statusError: 'E noqo',
      statusRecovered: 'Vea kauti',
      statusDone: 'Vita',
      actions: {
        read: 'Vilivili',
        reading: 'Vilivili',
        opened: 'Kuna bukaan',
        opening: 'Kuna bukaan',
        failedToOpen: 'Ue bukaan',
        searched: 'Ie rapu',
        searching: 'Rapu',
        ran: 'Ivlaku',
        running: 'Ivlaku',
        ranCode: 'Ivlaku kodo',
        runningCode: 'Vakacokoniti kodo'
      },
      prefixes: {
        browser: 'Puleti',
        web: 'iNeti'
      },
      titles: {
        browser_click: {
          done: 'Dau kaukau vakacacau',
          pending: 'Dau kaukau vakacacau',
          pendingAction: 'Dau'
        },
        browser_fill: {
          done: 'Vakaisa vakamarama',
          pending: 'Vakaisa vakamarama',
          pendingAction: 'Fatani'
        },
        browser_navigate: {
          done: 'Kauti e sora',
          pending: 'Sora na kauti',
          pendingAction: 'Sora'
        },
        browser_snapshot: {
          done: 'Kuta e te kauti',
          pending: 'Kuta na kauti',
          pendingAction: 'Kuta'
        },
        browser_take_screenshot: {
          done: 'Kuta e te ekran',
          pending: 'Kuta na ekran',
          pendingAction: 'Kuta'
        },
        browser_type: {
          done: 'Kauti e vakayaga',
          pending: 'Vakayaga na kauti',
          pendingAction: 'Vakayaga'
        },
        clarify: {
          done: 'E vakataroga na taroga',
          pending: 'Vakataroga na taroga',
          pendingAction: 'Vakataroga'
        },
        cronjob: {
          done: 'Kaumea vakabuka',
          pending: 'Vakatokona na kaumea vakabuka',
          pendingAction: 'Vakatokona'
        },
        edit_file: {
          done: 'E vakabara na faila',
          pending: 'Doiga faila',
          pendingAction: 'Doigai'
        },
        execute_code: {
          done: 'Dokau kodi',
          pending: 'Kodokodo',
          pendingAction: 'Kodokodo'
        },
        image_generate: {
          done: 'Nusupucini kuo laiti',
          pending: 'Laiti nusupucini',
          pendingAction: 'Laiti'
        },
        list_files: {
          done: 'Faila kuo lisiti',
          pending: 'Faila e lisiti',
          pendingAction: 'Lisiti'
        },
        patch: {
          done: 'Faila kuo yobisi',
          pending: 'Faila e yobisi',
          pendingAction: 'Yobisi'
        },
        read_file: {
          done: 'Faila kuo oni',
          pending: 'Faila e oni',
          pendingAction: 'Oni'
        },
        search_files: {
          done: 'Faila kuo dusi',
          pending: 'Faila e dusi',
          pendingAction: 'Dusi'
        },
        session_search_recall: {
          done: 'Sa vaqaqai na itukutuku ni veitalanoa',
          pending: 'Sa vaqaqai tiko na itukutuku ni veitalanoa',
          pendingAction: 'E daru'
        },
        terminal: {
          done: 'E galue',
          pending: 'E galue',
          pendingAction: 'E galue'
        },
        todo: {
          done: 'Vakauveki veikaukau',
          pending: 'E vakauveki veikaukau',
          pendingAction: 'E vakauveki'
        },
        vision_analyze: {
          done: 'Sa vakadikevi na iyaloyalo',
          pending: 'Sa vakadikevi tiko na iyaloyalo',
          pendingAction: 'E vakasaqau'
        },
        web_extract: {
          done: 'Dau i le web page',
          pending: 'E dau i le web page',
          pendingAction: 'E dau'
        },
        web_search: {
          done: 'Daru i le web',
          pending: 'E daru i le web',
          pendingAction: 'E daru'
        },
        write_file: {
          done: 'Vakacala i le file',
          pending: 'E vakacala i le file',
          pendingAction: 'Koea'
        }
      },
      recoveredMany: count => `Vakalesui mai ni oti na ikalawa e ${count} a sega ni rawa`,
      failedMany: count => `Druka e ${count} na ikalawa`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Sa cakacaka tiko ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Sa cakacaka tiko ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'E sega ni rawa vakatogolo i te YOLO',
    unknownProfile: 'Profa e sega ni ono',
    setProfileFailed: "E sa tau fa' seti i te profa",
    sttDisabled: 'E sa tau kabina te vakabuta-gaga ki na seta.',
    stopFailed: "E sa tau fa'otogi",
    regenerateFailed: 'E sa tau toe sitema',
    editFailed: 'E sa tau vakabuni',
    resumeFailed: 'E sa tau toe takali',
    resumeStrandedTitle: "E sa tau fa'load i te pasisessioni nei",
    resumeStrandedBody:
      "E sa tau fa'connect i te pasisessioni nei, sa oti na tries automatic. Vakanna na kwanetisevei e sa rawa, ka toe keno.",
    resumeRetry: 'Toe keno',
    nothingToBranch: 'E sega na mea e vakaroro',
    branchNeedsChat: "E fa'amata na talanoa, na toki vakaroro i te talanoa nei.",
    sessionBusy: 'E fena te pasisessioni',
    branchStopCurrent: "E fa'otogi te turn nei, na toki vakaroro i te talanoa nei.",
    branchNoText: 'E sega ni gaga o te meseji nei e vakaroro mai.',
    branchFailed: "E sa tau fa'vakaroro",
    deleteFailed: 'E sa tau deleti',
    archived: "Fa'archivio",
    archiveFailed: "E sa tau fa'archivio",
    cwdChangeFailed: 'I vole levu na suke tauka ni galo',
    cwdStagedTitle: 'Vei suqe ki tauka ni galo e sa vakadevei',
    cwdStagedMessage:
      'Fefedi na backend vakapesi vakataimaga vakayalatyaga na suke tauka ni galo `cwd` ki na sesiseni ni ono.',
    modelSwitchFailed: 'I vole levu na sui model',
    sessionExported: 'I a exporta na sesiseni',
    sessionExportFailed: 'E sa tauvoli exporta na sesiseni',
    imageSaved: 'I a tauboga na sē',
    downloadStarted: 'I a starti na download',
    restartToUseSaveImage: 'Fefedi na vakapesi vakataimaga OpenAmer vakayalatyaga na “Tauboga Sē”.',
    restartToSaveImages: 'Fefedi na vakapesi vakataimaga OpenAmer vakatauboga na sē.',
    imageDownloadFailed: 'I vole levu na download sē',
    openImage: 'Sē e kama',
    downloadImage: 'Oloadi na sē',
    savingImage: 'E sa tau na tauboga sē',
    imagePreviewFailed: 'I vole levu ki sa ransiga sē',
    imageAttach: 'Vakavotogi sē',
    imageWriteFailed: 'I dune na vakawrite sē ki diski.',
    imageAttachFailed: 'I vole levu ki vakavotogi sē',
    attachImages: 'Vakavotogi na sē',
    clipboard: 'Kopiboard',
    noClipboardImage: "Ta'ea e tau imasi ioka i kilokopo",
    clipboardPasteFailed: 'E manu ia ki te lolomasi',
    dropFiles: 'Teu e tau faila',
    handoff: {
      pickPlatform: 'Filia e tau vakabaka',
      timedOut: 'E yaqati na tinu vakavutai ki te gateway. E cini `openamer gateway`?',
      success: platform => `Sa soli ki vei ${platform}. Tekivu tale ike ena gauna ga.`,
      systemNote: platform => `↻ Sa soli ki vei ${platform} — tekivu tale ike ena gauna ga.`,
      failed: error => `Sega ni rawa na soli: ${error}`
    },
    audioReadFailed: 'E sega ni lavo i le audio e sa rekordera',
    sessionUnavailable: 'E sega ni gaca na vakasesa',
    createSessionFailed: 'E sega ni kakau na vakasesa vao',
    promptFailed: 'E sega ni vakamanu na prompt',
    providerCredentialRequired: 'Vakayirau na teka mate o provider ka tokoma na message vakasa.',
    emptySlashCommand: 'Komanda slash e tu dore',
    desktopCommands: 'Komanda desktop',
    yoloArmed: 'YOLO e vakabuka ki na chat ni oqo',
    yoloOff: 'YOLO e bute',
    skillCommandsAvailable: count => `Sa tu e ${count} na ivakaro ni maqosa.`,
    warningLine: message => `vakasala: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ena gauna ni cakacaka oqo`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profaili: ${current}. Vakayagataka na /profile <name> se na iDigitaki "Seseini vou" me tekivu na veivosaki ena dua tale na profaili.`,
    noProfileNamed: (target, available) => `Sega na profaili e vakatokai "${target}". E vakarautaki: ${available}`,
    newChatsProfile: name => `Na veivosaki vou era na vakayagataka na profaili ${name}.`,
    branchTitle: n => `Vola ni toqa: Tabana #${n}`
  },
  errors: {
    genericFailure: 'E manu e tau ka',
    boundaryTitle: 'E niu faa e tau mea i te interfesi',
    boundaryDesc: "E ari e tau vaka'ono e te va'eview. E malomalo na vakasikoga na vakasikoga.",
    reloadWindow: 'Whakaoriteti te windowsi',
    openLogs: 'Tuu e tau logi'
  },
  ui: {
    search: {
      clear: 'Tafea e te suau'
    },
    pagination: {
      label: 'Te vakabare',
      previous: 'Mua',
      previousAria: 'E mua ki te peja',
      next: 'Murimuri',
      nextAria: 'E muri ki te peja'
    },
    sidebar: {
      title: "Te pa'e vasava",
      description: "E vakatautau e te pa'e vasava o te telefoni.",
      toggle: "Vakatogotogo e te pa'e vasava"
    }
  },
  agents: {
    close: 'Katakatau vakawakai',
    title: 'Rakau vakawakai',
    subtitle: 'Galo vakawakai e soqooi na hoko nei.',
    emptyTitle: 'Ono e vakawakai e soqooi',
    emptyDesc: 'Loka e delegatii na galou, e liqaa na vakawakai manunu na progress niqo here.',
    running: 'Taukau',
    failed: 'Nekatena',
    done: 'Vosa',
    streaming: 'Wase liqa',
    files: 'Faivori',
    ageNow: 'niseni/ni',
    moreFiles: count => `+${count} na faila tale`,
    delegation: index => `Veitokoni ${index}`,
    workers: count => `${count} tamata cakacaka`,
    workersActive: count => `${count} e cakacaka tiko`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} e cakacaka tiko`,
    failedCount: count => `${count} e sega ni rawa`,
    toolsCount: count => `${count} na iyaya`,
    filesCount: count => `${count} na faile`,
    updatedAgo: age => `sautu ${age}`,
    ageSeconds: seconds => `${seconds} na sekodi sa oti`,
    ageMinutes: minutes => `${minutes} na miniti sa oti`,
    ageHours: hours => `${hours} na auwa sa oti`,
    ageDays: days => `${days} na siga sa oti`,
    durationSeconds: seconds => `${seconds} na sekodi`,
    durationMinutes: (minutes, seconds) => `${minutes} miniti ${seconds} sekodi`,
    tokens: value => `${value} tikini vosa`
  },
  prompts: {
    gatewayDisconnected: 'E sega ni konekisi OpenAmer gateway',
    sudoSendFailed: 'E sega ni grogotova na paswota sudo',
    secretSendFailed: 'E sega ni grogotova na kekena',
    sudoTitle: 'Paswota o administrator',
    sudoDesc:
      'OpenAmer e goga na paswota sudo me vakayawa na komanda o gaga levu. E grogotova ki na agent ni gaigai o gaga.',
    sudoPlaceholder: 'Paswota sudo',
    secretTitle: 'O goga na kekena',
    secretDesc: 'OpenAmer e goga na teka mate ka vakorohoga.',
    secretPlaceholder: 'Kikina o na kekena'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering e sa vakayagataki — remote display e sa kunea (${reason}). GPU acceleration e sa vaka-off me kua ni vaka-flickering.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Sa vakarau na OpenAmer Agent.',
          'Na cava eda na bulia nikua?',
          'Komaki na tekivutaki.',
          'Na nomu workspace, e dua ga na prompt',
          'Sa vakarau me vaka na nomu vakarau.'
        ],
        bodies: [
          'Taci na taro, paste-i na cala, se vakaraitaka e dua na repo. Au rawa ni wilaki na code, vakayagataka na tools, ka vukei iko me sivi.',
          'Vakamacalataka na cakacaka ena nomu vosa. Au na vulica na tools dodonu, vakamacalataka na noqu inaki, ka taro vakalevu ni bera na veisau vakalevu.',
          'Taba na file path, na traceback, se dua na vakanananu. Au na vakasaqasaqa, vakaraitaka na veisau, ka vakavulavula me rawa ni veisautaki tale.',
          'Savu na repo, veisautaka na file, vakasaqasaqata na tests, qai bulia na PRs. Vakaraitaka na inaki ka au na cakava na veika vakatekinika.',
          'Taba na cakacaka, taro, se snippet. Au nanuma na session, vakaraitaka na noqu iyalayala, ka taro ni au sega ni kila.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ na cava eda na hacking-i?',
          '*stretches* sa vakarau me code-i, nya',
          'mrrp! sa vou na session',
          'e cake na iku, e vuni na kuku',
          'nyaaa~ sa report-i na openamer'
        ],
        bodies: [
          'paste-i na file, paw at a bug, se toss-i na repo. au na pounce-i na tests e cala ka biuta na clean diffs, nyan~',
          'vakamacalataka na cakacaka. au na patch, test, ka purr over na nomu PR. vasu - au nip-i na unused imports!',
          'solia vei au na inaki ka au na chase-i ena codebase. reads, edits, runs - kece vata kei na twitchy tail.',
          'paste-i na cala se na inaki. au debug vaka na noqu hunt: quietly, thoroughly, with the occasional zoomie.',
          'vosa ga ka au na wilaki na nomu file, run-i na nomu tests, ka curl up ena nomu branch kei na tidy commit.'
        ]
      },
      concise: {
        headlines: ['Sa vakarau.', 'Vakarau tiko me rawa na input', 'Lako.', 'Tiko vakarau', 'Na nomu veisau'],
        bodies: [
          'Vakamacalataka na cakacaka. Au na cakava.',
          'Paste-i na code, na cala, se na inaki. Veivosa leweqelewe, veisau vakataki.',
          'Taro. Au na wilaki na file, run-i na tests, ship-i na patches. Sega ni tiko na veivosa vaka-filler.',
          'E rawa na dua na laini. Au na vakamacalataka ga ni rawa ni yaga.',
          'Command, taro, se file path. Au na cakava na sole.'
        ]
      },
      creative: {
        headlines: [
          'E dua na repo vakavou, e dua na cursor e vakarau tiko',
          'Kevu na kava, lomani na compiler',
          'Me da bulia e dua na ka',
          'File vou, veika vou e rawa ni yaco',
          'Sautu na muse'
        ],
        bodies: [
          'Na cava eda na bulia? Paste-i na vakanananu, na function e sa sauma, se na vunau. Au na sketch-i me rawa na yaco.',
          'Solia vei au na spark - na feature, na refactor, na wild prototype - ka au na veisautaka me code e rawa ni run-i.',
          'Vakamacalataka na ka e sega ni tiko. Au na kune na tests, na file, kei na APIs me rawa na draft.',
          'Kauta na inaki, sega ni spec. Eda rawa ni prototype vakataki, vakatovutovutaka qai veisautaka na vuravura ena margins.',
          'Vakaraitaka na ka o via kune. Au na remix-i na examples, adapt-i na snippets, ka biuta na tidy commit.'
        ]
      },
      helpful: {
        headlines: [
          'Sa vakarau me vaka na nomu vakarau',
          'Na cava au rawa ni vukei iko kina nikua?',
          'Me da tekivutaka',
          'Vakaivakataka na cava o via rawata',
          'Bula, o OpenAmer ga oqo'
        ],
        bodies: [
          'Kerea vei au me’u bulaki e dua na repo, vakasaqasaqa na test, vakavinaka e dua na bug, se cakava e dua na PR. Au na vukei iko ena veisiga ni cakacaka.',
          'Vakavunui au ki e dua na faila, paste-aka e dua na cala, se vakamacalataka na cava o cakava tiko. Au na tekivutaka mai kina.',
          'Vakasaqasaqa: review-aka na noqu diff, vakasaqasaqa na test suite, se vakamacalataka na function oqo. Kerea e dua na ka me baleta na nomu code.',
          'Au rawa ni veisautaka na faila, vakasaqasaqa na command, vulai ena web, ka vukei iko ena bug dredre. Vakamacalataka ga na cakacaka.',
          'Wasia e dua na repo path se dua na taro me tekivu. Au na vakamacalataka vakavinaka na veisau ka vakatakila na faila au veisautaka.'
        ]
      },
      hype: {
        headlines: [
          'ME DA VUCA! SREADY ME DA VAKAVUTAKA!',
          'OPENAMER E ENILAINI. ME DA LAKO!',
          'Session vou, win vakaivakataka',
          'SREADY VAKALOMANI',
          'Sready. Sready sara. Sready vakalevu.'
        ],
        bodies: [
          'Paste-aka na bug oya, na repo oya, na vakanananu feature vaka-wild oya - AU SREADY. Diff vakavinaka. Test matau. NIKUA GA.',
          'Vakavunui na nomu cakacaka ka raica au au cakava. Faila vula, test vakasaqasaqa, PR bulaki - eda na sega ni luvu nikua, na noqu itokani.',
          'Kauta mai na bug dredre duadua. Au na wilaki, vakavinaka, test, ka commit vaka me baleta na noqu bula. ME DA VUCA.',
          'Vakamacalataka na cakacaka. Au na vula vaka-blitz ena faila, vakavinaka na test cala, ka biuka e dua na commit vinaka. Go go go.',
          'Typo lapu se refactor levu - e sega ni vakatau. Au na vakavutaka na code vakavinaka nikua. Vakatakila na cakacaka ka me da cakacaka.'
        ]
      },
      kawaii: {
        headlines: [
          'bulaiii! sready me vukei iko! (^_^)',
          'sa到 openamer-chan! <3',
          'me da code vata!! :3',
          'namaki tiko na nomu via rawata~',
          'sready ka marau! (>.<)'
        ],
        bodies: [
          'paste-aka e dua na bug se faila path ka au na vakavinaka vakavinaka. test, diff, PR - kece ena veivakadeitaki! *sparkle*',
          'vakamacalataka na cava o cakava tiko! au lomani na refactor, helper lalai, kei na repo levu ka dredre (>w<)',
          'kauta mai e dua na cala, na nomu inaki, se folder kece. au na vakavinaka vakavinaka kei na commit message vakavinaka!',
          'dua na cakacaka ena dua na gauna, vakavinaka! au rawa ni vakasaqasaqa na test, vakavinaka na faila, ka vakavulici na nomu repo me sautu tale <3',
          'ciqoma au se paste-aka e dua na stack trace! sega na cakacaka e lalai sara, sega na repo e dredre sara. eda na vakavinaka vata!'
        ]
      },
      noir: {
        headlines: [
          'Repo tale, siga vula tale',
          'E vaka-blink na cursor. Au vaka-blink tale ga.',
          'OpenAmer. Na vuli ni code.',
          'Bati ni siga, open prompt',
          'Sega na case e lalai sara'
        ],
        bodies: [
          'Vakamacalataka na ka e sau. Au na wilaki na faila, vulai na prints, ka biuka e dua na diff ena tebalu ena mataka.',
          'E tiko e dua na bug. Au tiko na patience kei na terminal. Vakatakila na case ka au na cakacaka me yacova na kena vakamacalaka.',
          'Paste-aka na stack trace, na faila vaka-suspect, na alibi. Au na wilaki na vakamacala ka kauta mai na dina.',
          'Kece na bug e tiko na kena iyalayala. Solia vei au na repo kei na iyalayala - au na vuli, vakavinaka, ka takali na faila.',
          'E dua na typo, e dua na segfault, architecture sa ruku - solia vei au na ki. Au na kauta mai na test vakavinaka.'
        ]
      },
      philosopher: {
        headlines: [
          'Na code oya na taro. Kerea.',
          'Cursor e vaka-blink, vakasama e open',
          'Tekivutaka ena dua na taro',
          "Vakasama na code, sa'u vosa",
          'Na repo e sega ni vuli e sega ni rawa ni vakasaqasaqa'
        ],
        bodies: [
          'Na cava na leqa e tu vaka-ituvaki vei iko? Vakamacalataka, ka eda na vuli ena kena iyalayala, na kena vuna, kei na kena vakavinakataki.',
          'Kece na bug e taro e vaka-disguise. Wasia na nomu; au na wilaki, vakasama, ka kauta mai na Sautu - kei na patch.',
          'Na cava o via bulaki, se via kila? Au na vakasama mai na first principles, veisautaka, ka vakadeitaka ena test.',
          'Vakamacalataka na inaki o via rawata. Au na vuli ena faila, test, kei na docs, ka vakatakila na ka au vulai.',
          'Wasia e dua na path, puzzle, se principle. Au na vuli ena logic, vakaraitaka e dua na veisau, ka vakamacalataka na veisau kece.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Sready me vaka-sail na repo',
          'OpenAmer ena helm, arrr',
          "Na cava na cakacaka, cap'n?",
          'Anchors aweigh, keyboard sready',
          'Yo ho! Namaki tiko na orders'
        ],
        bodies: [
          'Vakatakila na nomu quarry - bug, feature, test vaka-cursed - ka au na vuli, matey. Diff me baleta na plunder.',
          'Vakavunui au ki na charts (na code) ka au na vakavinaka na hull, vakasaqasaqa na cannons (tests), hoist e dua na PR vakavinaka.',
          'Paste-aka e dua na cala se plan, ye scurvy dog. Au na navigate na stack trace ka kauta mai na treasure: test matau.',
          'Vakamacalataka na vanua e mark-aki na X. Au na wilaki, veisautaka, ka commit vaka na discipline ni crew vinaka, arrr.',
          'Vakavirikaki mai e dua na leqa, e dua na sala ni repositori, se e dua na vakasama bula. Au na vakayacani na ivola ka lesu mai kei na kode e cakacaka.'
        ]
      },
      shakespeare: {
        headlines: [
          'Kerekere, na cava na cakacaka o kauta mai?',
          'Rogoca! Sa vakarau tu o OpenAmer',
          'Na cava na rongo mai na nomu iVakarau ni kode?',
          'Sa vakarau na vanua, sa diba na iVakaraitaki ni vanua',
          'Vosa, au na cakava'
        ],
        bodies: [
          "Vosa na nomu leqa, na nomu faile, na nomu veitarataravi sa oca, ka'u na vakavoui ena liga ni dau vuli kei na veisau dina.",
          'Vosa na kode e vakaluluku vei iko. Au na wilika, vakavoui, ka vakarautaka na iVakavou totoka ka savasava.',
          'Vakaraitaka na nomu iVakaraitaki ni sala ni leqa se na nomu tadra. Au na lako curuma na faile, cakava na veitarataravi, ka ripota ena vosa rawarawa duadua.',
          'Vakamacalataka na nomu inaki, turaga se marama. Na nomu tabana ena vakalekalekai, na nomu leqa ena kautani mai na vanua.',
          "E dua na laini ni inaki e sa rauta. Au wilika, au veisautaka, au vakadeitaka - ka'u na biuta na nomu itukutuku me savasava."
        ]
      },
      surfer: {
        headlines: [
          'Bula, na cava na itavi?',
          'Sa savasava na ua, sa vakarau me vola kode.',
          'Tuvana na matu ni ua ena iVakaraitaki ni vosa.',
          'Marau meu veivuke, taciqu.',
          'Sa vuqa na ua, sa qiri na cursor.'
        ],
        bodies: [
          'Vakatau mai na faile, na bug, se na stack trace dredre - au na kauta. Diff savasava, tests drokadroka, sega na leqa.',
          'Vakapiritia mai na path ni nomu repo se na bug e vakalegaleqa iko. Keitou na vodo curu, vakadodonu, qai vodo yani. Rawarawa.',
          'Tukuna mai na itovo: feature, refactor, hotfix. Au na qaravi tests, vakauta na patch, ka vakacegu, taciqu.',
          'Bug levu? Typo lailai? Rewrite taucoko? Dau vakaraitaka ga. Au na qarava na code; o iko mo vakacegu ena commit veivakamarautaki.',
          'Vakayacana na task qai tekivu. Au wilika, veisautaka, qaravi tests, ka biuta na commit e malumu cake mai na dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Sa tekivu na kalasi.',
          'Na cava eda na vulica nikua?',
          'Sa vakarau meu vakamacalataka vei iko.',
          'Kauta mai e dua na taro.',
          'Me da tekivu ena yavu.'
        ],
        bodies: [
          'Taroga na faile, vakasama, se cala. Au na vakamacalataka na vuna, sega walega na iwali, ka vakaraitaka e dua na ivakaraitaki.',
          'Vakacuruma na code me raici, e dua na bug me vakadidiketaki, se vakasama me vakamacalataki. Au na tuberi iko yadua na ikalawa.',
          'Wasea na leqa. Au na wasea na veiwase, vakamacalataka yadua, ka vakakina mo rawa ni vakayacora na tarava o iko duadua.',
          'Tou na wilika vata na code, kunea na vu dina, ka tara e dua na model ni vakasama mo rawa ni vakayagataka tale ena gauna tarava.',
          'Tukuna na ulutaga se vakacuruma na tiki ni code. Namuda na vakamacala, ivakaraitaki ena vosa, kei na ivakavakavaki ni vuli.'
        ]
      },
      technical: {
        headlines: [
          'Sa vakadreti na shell. Sa wawa na ivakacurumi.',
          'Ejeni veilawa sa bobo.',
          'Sa vakarau me vakau.',
          'Sa dolava na stdin.',
          'Sa vakarautaki na iyaya.'
        ],
        bodies: [
          'Solía na sala ni repo, vakatovolei sa cala, se vakaraitaki ni stack. Iyaya: fs, git, exec, search, patch, http.',
          'Tala e dua na ivakavakavaki me vakatekivu na kaci ni iyaya. E tokona na veivakadreti ni faile e vuqa, vakayacori ni vakatovolei, cakacaka ni git, kei na kauta mai na web.',
          'Yavu na cakacaka. Au na vakarautaka, vakayagataka na iyalayala, vakadewataki na kena iyalayala. Na ivolivoli e sota vata; na veisau e huri oqo ni bera ni vakayagataka.',
          'Yaga na vosa vakamataka se na ivakarau ni nodra iyalayala. Na iwalewale: wilia -> vakarautaka -> vakasaqa -> vakavivika -> vakatatala.',
          'filesystem, terminal, git, browser, search. Vakamacalataka na veisau; au na vakaivakavivika na veisau kei na iyalayala ni vakavivika.'
        ]
      },
      uwu: {
        headlines: [
          'uwu vakarau me vuke!',
          'openamer-san e vakarorogo tiko',
          '*na matai ni kava ni kava*',
          'me datou vakavinikata vata!',
          'vakarorogo tiko ki na nomu ivakarau!'
        ],
        bodies: [
          'taka e dua na faili e tiko na cala se na nomu inaki~ au na wilia, vakasaqa, kei na vakavivika, vata kei na yavu ni liga e na veisau owo',
          'vakamacalataka na cakacaka, se cava beka na levu ni yacana~ au na vakaivakavivika na commit kei na veisau vakavinika, nyuu~',
          'taka na nomu ivola ni cala eke! au na kunea na cala, vakavinikata, ka biuta na vakavivika e vakacegu owo',
          'solia vei au na repo path se na cala ka au na vakadeitaka uwu. roro ki na kodu cala, vakacegu vei iko~',
          'Au rawa ni vakasaqasaqa na test, vakasaqa na faila, kei na vakavivika na PR. Vosa ga, na noqu itokani'
        ]
      }
    },
    fallback: {
      headlines: [
        'Na cava eda na vakasaqa tiko eda na veisaui tiko nikua?',
        'Na cava e tiko ena nomu vakanananu?',
        'Na cava era na rawa ni raica na OpenAmer?',
        'E vei eda na tekivutaka?',
        'Na cava e gadreva na noda raica?'
      ],
      bodies: [
        'Tuaraki e dua na bug, branch, plan, se vakanananu vakalailai. Au na raica na repo ka vakavulika moqa ena iyalayala ni veisau.',
        'Kauta mai na code, vakasaqasaqa, se na vanua e vaka me tiko na leqa. Au na raica vakalevu oti na veisau.',
        'Tuaraki na cakacaka, na sala e sega ni rawa, se plan e sega ni vakavulika. Au na vukea me vakavulika moqa na cakacaka.',
        'Kauta mai na leqa, inaki, se faila. Au na raica vakalevu oti ka vakavulika na iyalayala ni veisau.',
        'Tuaraki na iyalayala o tiko kina. Au na vukea me vakavulika moqa na plan se na vakavinaka.'
      ]
    },
    personaMode: {
      headlines: [
        'Sa vakavulika tiko na mode ${label}. Na cava eda na cakava?',
        'Na cava e gadrevi me raica na ${label} OpenAmer?',
        'Sa vakarau na ${label} ivakarau.',
        'Na cava me qaravi na ${label} OpenAmer?',
        'Evei me da tekivu kina?'
      ],
      bodies: [
        'Vakauta na itavi, faila, se vakasama taumada. Au na vakayagataka na domo o sa vakarautaka ka vakadeitaka na cakacaka ki na repo oqo.',
        'Kauta mai na vakamacala se na tiki e dredre. Au na veisautaka ki na itovo o sa vakarautaka.',
        'Vakauta na leqa, faila, se vakasama. Au na muria na itovo o sa vakarautaka.',
        'Biuta na itavi ike. Au na vakadeitaka na cakacaka ki na repo.',
        'Solía mai na vakamacala, au na sauma ena ${label} ivakarau.'
      ]
    }
  },
  menu: {
    file: 'Faila',
    view: 'Raica',
    agent: 'Ejeni',
    help: 'Vukei',
    newSession: 'Seseini vou',
    settings: 'Veituberi',
    sidebar: 'Bala ni yasa',
    fileBrowser: 'Dikeva na faila',
    layoutEditor: 'Edita ni ivakarau',
    skills: 'Vuku',
    cron: 'Cakacaka vakarurugaki',
    profiles: 'Profaili',
    agents: 'Dauveiqaravi',
    artifacts: 'iBuli',
    keybinds: 'Seke ni kiibodi',
    about: 'Baleta na OpenAmer',
    search: 'Vaqaqa',
    language: 'Vosa',
    theme: 'Tema',
    themeLight: 'Rarama',
    themeDark: 'Butobuto',
    themeSystem: 'Sistem'
  }
})
