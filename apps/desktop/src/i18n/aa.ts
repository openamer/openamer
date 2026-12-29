import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// aa — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const aa = defineLocale({
  common: {
    error: 'Galtó',
    expand: 'Fayyaq',
    failed: 'Hummata',
    formatJson: 'JSON qaybi',
    free: 'Baxa',
    loading: 'Abla…',
    notSet: 'Malkit',
    refresh: 'Uqun',
    remove: 'Baxs',
    replace: 'Baddal',
    retry: 'Maraq',
    run: 'Uqun',
    send: 'Rub',
    set: 'Hays',
    skip: 'Kalla',
    update: 'Yeyy',
    on: 'Qaraar',
    off: 'Baxa',
    apply: 'Daacris',
    back: 'Gaddi',
    save: 'Kayd',
    saving: 'Kaydak…',
    cancel: 'Bayis',
    change: 'Baddelis',
    choose: 'Door',
    clear: 'Sali',
    close: 'Cuf',
    collapse: 'Qanxis',
    confirm: 'Nummas',
    connect: 'Xak',
    connecting: 'Xakak',
    continue: 'Itkat',
    copied: 'Nuunime',
    copy: 'Nuun',
    copyFailed: 'Nuun rabe',
    delete: 'Tir',
    docs: 'Kutbe',
    done: 'Xongol',
    tryHint: term => `“${term}” cubbus`
  },
  fileMenu: {
    revealFinder: 'Finder addal yay',
    revealExplorer: 'File Explorer addal yay',
    revealFileManager: 'Tôlal yan folder fak',
    revealInSidebar: 'Faylil caxâl uybuys',
    copyPath: 'Gita koppi',
    copyRelativePath: 'Gita xaqul koppi',
    rename: 'Magac bax…',
    delete: 'Xiqa',
    renameTitle: 'Magac bax',
    renameLabel: 'Qusba magac',
    deleteBody: 'Trashâ fan ittankum — teetih gacisuh dudda.',
    pathCopied: 'Gita koppiimte',
    deleteTitle: name => `${name} bayistaa?`
  },
  boot: {
    ready: 'OpenAmer Desktop massoowa',
    steps: {
      connectingGateway: 'Live desktop gateway ittankum',
      loadingSettings: 'OpenAmer settings yayla',
      loadingSessions: 'Sessions qusbê yayla',
      startingDesktopConnection: 'Desktop connection abta',
      startingOpenAmerDesktop: 'OpenAmer Desktop abta…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process yufne.',
      backgroundExitedDuringStartup: 'OpenAmer background process startup addal yufne.',
      backendStopped: 'Backend yafte.',
      desktopBootFailed: 'Desktop boot rade.',
      gatewayConnectionLost: 'Gateway xagar bayte',
      gatewaySignInRequired: 'Gateway sign-in faxximta',
      ipcBridgeUnavailable: 'Desktop IPC bridge mantaba.'
    },
    failure: {
      title: 'OpenAmer tambulle wayte',
      description: 'Derre gateway mawqin. Cobolle gita takke. Tamaah ku chats kee settings ma bayissa.',
      remoteTitle: 'Giox gateway sign-in faxximta',
      remoteDescription: 'Ku giox gateway session yaggale. Maraacak sign-in. Tamaah ku chats kee settings ma bayissa.',
      retry: 'Maraacit',
      repairInstall: 'Install cobolle',
      useLocalGateway: 'Local gateway ittifat',
      back: 'Gombe',
      openLogs: 'Logs fakim',
      repairHint: 'Cobolle installer maraaciseeh, qusba machineh addat daqiiqoola takke.',
      remoteFailureHint: 'Gateway URL kee sign-in Gateway settings addat ximmit, hinnay local gateway fan ittifat.',
      hideRecentLogs: 'Logs qusba qellis',
      showRecentLogs: 'Logs qusba nay',
      signedInTitle: 'Callaagimte',
      signedInMessage: 'Giox gateway fan maraacak xagarit…',
      signInIncompleteTitle: 'Culim matammo',
      signInIncompleteMessage: 'Culim daafat xaqiijin tammam duma arkibte.',
      signInFailed: 'Culim mafaxximte',
      signInToRemoteGateway: 'Foyxah yan afaatih culim',
      identityProvider: 'ku nammay yacee',
      gatewaySettings: 'Gaatee sittinnoota',
      signOutAndSignIn: 'Kaffisi & seeni',
      remoteSignInHint: signInLabel =>
        `Kuusimte xerih biraawser fanteenit yan culma cabba, tohuk lakal ${signInLabel} fakkanta. Edde anuk yemeete backend fan gufak, baaxoh gexoh afa xoqoy.`,
      signInWithProvider: provider => `${provider} luk cula`
    },
    desktopBootFailedWithMessage: message => `Deskitop ma qimbisinna: ${message}`
  },
  notifications: {
    region: 'Warkat',
    hide: 'Qellis',
    show: 'Aybul',
    clearAll: 'Duum caxxis',
    dismiss: 'Warkat qellis',
    details: 'Xaah',
    copyDetail: 'Xaah kobii',
    copyDetailFailed: 'Warkatih xaah kobii mafaxximte',
    backendOutOfDateTitle: 'Backend wakti siise',
    backendOutOfDateMessage:
      'OpenAmer backend ta desktop buildik xayuk raqteeh nummah taamitam maayakoona. Ittin muxxusuh Update.',
    installMethodUnsupportedTitle: 'Cabis kara mamuxxusimta',
    updateOpenAmer: 'OpenAmer Update',
    updateReadyTitle: 'Update qari',
    seeWhatsNew: 'Cusumta uble',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ELEVENLABS_API_KEY faxxam.',
      elevenLabsRejectedKey: 'ElevenLabs API caagi (401) te wheelem.',
      gatewayAuthFailed: 'Gateway cagloyta te wheelem — API_SERVER_KEY kutbeh.',
      methodNotAllowed:
        'Desktop backend woh request te wheelem (405 Method Not Allowed). OpenAmer Desktop eddeqqaltoh kablale.',
      microphonePermission: 'Maayikrofoon idini te wheelem.',
      openaiRejectedApiKey: 'OpenAI API caagi te wheelem.',
      openaiTtsNeedsKey: 'OpenAI TTS VOICE_TOOLS_OPENAI_KEY hinnay OPENAI_API_KEY faxxam.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API miftac cine (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Speech-to-text voice modeh xagteh masso.',
      couldNotStartSession: 'Voice session eddeqqaltoh ankinnay',
      microphoneAccessDenied: 'Maayikrofon idini te wheelem.',
      microphoneConstraintsUnsupported: 'Maayikrofon constraints ta meqeela macellim.',
      microphoneFailed: 'Maayikrofoon te wheelem',
      microphoneInUse: 'Maayikrofoon aka app edde istixxaameninni.',
      microphonePermissionDenied: 'Maayikrofoon idini te wheelem.',
      microphoneStartFailed: 'Maayikrofoon recording eddeqqaltoh ankinnay.',
      microphoneUnsupported: 'Ta runtime maayikrofon recording macellima.',
      noMicrophone: 'Maayikrofoon maayannino.',
      noSpeechDetected: 'Yaab maayannino',
      playbackFailed: 'Voice playback te wheelem',
      recordingFailed: 'Voice recording te wheelem',
      transcriptionFailed: 'Voice transcription te wheelem',
      transcriptionUnavailable: 'Maysó transkripsiyoon matan.',
      tryRecordingAgain: 'Maysó duubit qaagit.',
      unavailable: 'Maysó matan.'
    },
    native: {
      approvalTitle: 'Oggol faxximta.',
      approveAction: 'Oggol',
      rejectAction: 'Moggol',
      inputTitle: 'Cagala faxximta.',
      inputBody: 'OpenAmer ku gacsah qaggaaqa.',
      turnDoneTitle: 'OpenAmer xummumte.',
      turnDoneBody: 'Gacsa wagit.',
      turnErrorTitle: 'Fanti kasaarite.',
      backgroundDoneTitle: 'Derre taama xummumte.',
      backgroundFailedTitle: 'Derre taama kasaarite.',
      creditsTitle: 'Kredoot'
    },
    more: count => `${count} muxxo ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} qusba milaagu${count === 1 ? '' : 's'} geytimta.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer kredoot matan.',
    fallbackMessage: 'Ku akaawnti kredootik gabbem. Ittah gexamkeh kredoot ossi.',
    openBilling: 'Bil aagi.',
    addCredits: 'Kredoot ossi.',
    dismiss: 'Cubbuse.',
    titleProvider: provider => `Kireedit gaba kale — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Sidebar qellisi.',
    showSidebar: 'Garbi daaboo caglis',
    search: 'Ceeq',
    searchTitle: 'Sessiyoona, malaay, kee abtoota ceeq',
    swapSidebarSides: 'Garbi daaboo garbitte baddalis',
    swapSidebarSidesTitle: 'Sessiyoonaa kee fayilii daaboo garbitte baddalis',
    hideRightSidebar: 'Migdi garbi daaboo qellis',
    showRightSidebar: 'Migdi garbi daaboo caglis',
    muteHaptics: 'Haptiks dibaag',
    unmuteHaptics: 'Haptiks fak',
    openSettings: 'Settiingis fak',
    openStarmap: 'Xus graph fak',
    openKeybinds: 'Kibord shortcut',
    layoutEditor: 'Layout editoor',
    layoutEditorTitle: 'Layowt editer — ⌘-kiliik layowt-ka yiqiicci',
    minimize: 'Gaba-gaba',
    maximize: 'Gubba-gubba',
    closeWindow: 'Qaf'
  },
  keybinds: {
    title: 'Kibord shortcut',
    search: 'Shortcut ceeq…',
    rebind: 'Bind baddalis',
    reset: 'Default massosso',
    resetAll: 'Inkih massosso',
    pressKey: 'Key tuug…',
    set: 'Diris',
    categories: {
      composer: 'Qembise',
      profiles: 'Profiilool',
      session: 'Muddo',
      navigation: 'Gexo',
      view: 'Muuqa'
    },
    actions: {
      'keybinds.openPanel': 'Kibordh gexooyin fak',
      'nav.commandPalette': 'Amri palet fak',
      'nav.commandCenter': 'Amri qusbih fak',
      'nav.settings': 'Cahardiyo fak',
      'nav.profiles': 'Profiilool fak',
      'nav.skills': 'Aqooyin fak',
      'nav.messaging': 'Ergiya fak',
      'nav.artifacts': 'Artifaktool fak',
      'nav.cron': 'Meelay taamaayin fak',
      'nav.agents': 'Wakiilool fak',
      'session.new': 'Qusba muddo',
      'session.newTab': 'Qusba muddo tab',
      'session.newWindow': 'Qusba daaqad',
      'session.next': 'Kuske muddo',
      'session.prev': 'Duma majlis',
      'session.slot.1': 'Dudda majlis 1 fan gac',
      'session.slot.2': 'Dudda majlis 2 fan gac',
      'session.slot.3': 'Dudda majlis 3 fan gac',
      'session.slot.4': 'Dudda majlis 4 fan gac',
      'session.slot.5': 'Dudda majlis 5 fan gac',
      'session.slot.6': 'Dudda majlis 6 fan gac',
      'session.slot.7': 'Dudda majlis 7 fan gac',
      'session.slot.8': 'Dudda majlis 8 fan gac',
      'session.slot.9': 'Dudda majlis 9 fan gac',
      'session.focusSearch': 'Majlis ceesit',
      'session.togglePin': 'Amma majlis qide / qide kal',
      'workspace.newWorktree': 'Naw taama-caxa',
      'composer.focus': 'Composer fan gex',
      'composer.modelPicker': 'Model doora bax',
      'composer.voice': 'Sagla afa qag / udur',
      'view.toggleSidebar': 'Majlis garbi cax',
      'view.toggleRightSidebar': 'Faayili korma cax',
      'view.toggleReview': 'Mirgi cax',
      'view.showFiles': 'Faayili korma aysi',
      'view.showTerminal': 'Termiinal bedel',
      'view.newTerminal': 'Termiinal qusba',
      'view.nextTerminal': 'Termiinal korma',
      'view.prevTerminal': 'Termiinal duma',
      'view.closeTerminal': 'Termiinal cuf',
      'view.terminalSelection': 'Termiinal dooro komposer rub',
      'view.reopenTab': 'Cufne tab fak',
      'view.flipPanes': 'Saydbaar garbi bedel',
      'appearance.toggleMode': 'If / Dite bedel',
      'profile.default': 'Default profil ah bedel',
      'profile.switch.1': 'Profil 1 ah bedel',
      'profile.switch.2': 'Profil 2 ah bedel',
      'profile.switch.3': 'Profil 3 ah bedel',
      'profile.switch.4': 'Profil 4 ah bedel',
      'profile.switch.5': 'Profil 5 ah bedel',
      'profile.switch.6': 'Profil 6 ah bedel',
      'profile.switch.7': 'Profil 7 ah bedel',
      'profile.switch.8': 'Profil 8 ah bedel',
      'profile.switch.9': 'Profil 9 ah bedel',
      'profile.switch.10': 'Profil 10 fan korsa',
      'profile.switch.11': 'Profil 11 fan korsa',
      'profile.switch.12': 'Profil 12 fan korsa',
      'profile.switch.13': 'Profil 13 fan korsa',
      'profile.switch.14': 'Profil 14 fan korsa',
      'profile.switch.15': 'Profil 15 fan korsa',
      'profile.switch.16': 'Profil 16 fan korsa',
      'profile.switch.17': 'Profil 17 fan korsa',
      'profile.switch.18': 'Profil 18 fan korsa',
      'profile.next': 'Garab profil',
      'profile.prev': 'Derre profil',
      'profile.toggleAll': 'Inkih profilool migaa korsa',
      'profile.create': 'Profil ginni',
      'composer.send': 'Farmo ruuba',
      'composer.newline': 'Linii cusub geli',
      'composer.steer': 'Taamok yan dor meexa',
      'composer.queue': 'Farmo safar',
      'composer.sendQueued': 'Safari yan garab dor ruuba',
      'composer.mention': 'Fayilool, galfool, URLool xagana',
      'composer.slash': 'Slash amri paleet',
      'composer.help': 'Cato sissik',
      'composer.history': 'Popover / taariix korsa',
      'composer.cancel': 'Popover xig · ruk bayis',
      'view.closeTab': 'Tab cuf'
    },
    subtitle: open => `Qagaaqagitak qimbisuh gaban qidaadit xukkuta · ${open} ta leeda qagaaqagitak fakka.`,
    conflictWith: label => `“${label}” fanah kaadu yasgalle`
  },
  language: {
    label: 'Af',
    description: 'Desktop interface af dooro.',
    saving: 'Af daacisak…',
    saveError: 'Af cusub faalet',
    switchTo: 'Af bedel',
    searchPlaceholder: 'Af cee…',
    noResults: 'Af meyta'
  },
  settings: {
    closeSettings: 'Settings xig',
    exportConfig: 'Config export',
    importConfig: 'Config import',
    resetToDefaults: 'Defaults fan qag',
    resetConfirm: 'Settings inkih OpenAmer defaults fan qag?',
    exportFailed: 'Export faalet',
    resetFailed: 'Reset faalet',
    nav: {
      providerAccounts: 'Akaawil',
      providerApiKeys: 'API fura',
      providerCustomEndpoints: 'Xagarri Ada',
      gateway: 'Afak',
      apiKeys: 'Mukul kee Qarraaqa',
      keybinds: 'Kitabta Gaba-cad',
      keysTools: 'Mukul',
      keysSettings: 'Qaddiise',
      archivedChats: 'Waddi Kayd',
      about: 'Xusuus',
      billing: 'Hisab',
      notifications: 'Xaggixiyo',
      plugins: 'Plugin',
      providers: 'Uummattoota',
      mcp: 'MCP',
      groups: {
        chat: 'Fadí & jaawóy',
        connect: 'Accés & fóoy',
        behavior: 'Hawl',
        surface: 'Abbis',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Dusaa',
        language: 'Af',
        pet: 'Raad',
        theme: 'Téma'
      },
      modelViews: {
        main: 'Modèl ab',
        fallback: 'Modèl baka',
        auxiliary: 'Modèl gargaare',
        subagents: 'Sub-agent',
        moa: 'Wixín agent'
      }
    },
    plugins: {
      title: 'Desktop pluginoon',
      blurb:
        'UI farakta ta appih addal yeyyeeqen — buildih addal luken, hinnay desktop-plugins folderih addal qambisen (OpenAmer yazbeh tan caalatal). Disable kah abek plugin live yayxeereeh restartak lakal raaqa.',
      openFolder: 'Plugin folder qambis',
      rescan: 'Wada gexo',
      reveal: 'File manager addal yaybul',
      enable: 'Daahis',
      disable: 'Daggoyse',
      failed: 'Kasaare',
      empty: 'Desktop plug-in mali cukusan.',
      kinds: {
        bundled: 'wadar tan',
        disk: 'disk addal',
        runtime: 'Taamah wakti'
      },
      count: n => `${n} qidimte`,
      manage: 'Agenti plugiinoot maamal'
    },
    notifications: {
      title: 'Notifikaasion',
      intro:
        'Asli desktop notifikaasion, appil addal tan toastittek baxsime. Ta notifikaasion device addal tan — kulli kompiyutar isih settings kak yaxxeere.',
      enableAll: 'Notifikaasion daacris',
      enableAllDesc: 'Master switch. Ta switch dafe, gexah notifikaasion inkih calle.',
      focusedHint: 'Xumur notifikaasion OpenAmer derre addal yan waqdi kelta.',
      kinds: {
        approval: {
          label: 'Idni faxximta',
          description: 'Amri sih xaagite, atu kaa raggaasitoh hinnay teetitoh.'
        },
        input: {
          label: 'Cukus faxximta',
          description: 'OpenAmer esek yab yeexe, hinnay password hinnay qellisa faxximta.'
        },
        turnDone: {
          label: 'Gaaba xayyoysime',
          description: 'Foor xumurte OpenAmer derre addal yan waqdi.'
        },
        turnError: {
          label: 'Foor kasaarite',
          description: 'Foor ceelalloh xumurte.'
        },
        backgroundDone: {
          label: 'Derre taama xumurte.',
          description: 'Derre terminal amri xumurte.'
        },
        credits: {
          label: 'Kredit notifikaasion',
          description: 'Kareedit cattim xayyoysime hinnay caagisime.'
        }
      },
      test: 'Notifikasyoon test ruub',
      testTitle: 'OpenAmer',
      testBody: 'Notifikasyoonitte taamitak.',
      testSent: 'Test ruubime. Tu yewqe weqek, OS notifikasyoon idni kee Focus/Do Not Disturb xagten.',
      testUnsupported: 'Ta sirri native notifikasyoon mafakka.',
      completionSoundTitle: 'Xabanqo Sada',
      completionSoundDesc: 'Agent turn xabanqo waqdi tani. Preset doorit, takke preview ab.',
      completionSoundPreview: 'Dura'
    },
    sections: {
      appearance: 'Mudun',
      workspace: 'Taamim Baxxil',
      safety: 'Naggiina',
      memory: 'Cusbii kee Context',
      voice: 'Sagvan',
      advanced: 'Fakim',
      model: 'Modeli',
      chat: 'Chaat'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop elle',
      config: 'Settings daafis...',
      gateway: 'Gateway xirrik...',
      keys: 'API keys cund...',
      mcp: 'MCP servers cund...',
      sessions: 'Archived sessions cund...'
    },
    modeOptions: {
      light: {
        label: 'Ifu',
        description: 'Desktop surface ifu-le'
      },
      dark: {
        label: 'Dite',
        description: 'Workspace ifu-hinna'
      },
      system: {
        label: 'Sistem',
        description: 'OS mili katay'
      }
    },
    appearance: {
      title: 'Mili',
      intro: 'Ama desktop dubuk mili doo. Mode ifu qaddaa; theme accent boco kee chat surface mili qaddaa.',
      colorMode: 'Boco Mode',
      colorModeDesc: 'Fixed mode dooro hinnay OpenAmer ku sistem setting katay.',
      toolViewTitle: 'Tool Call Mili',
      toolViewDesc: 'Product raw tool payloads qellisa; Technical input/output inkih cabbisa.',
      translucencyDesc: 'Ku desktop window inkih addal able. macOS kee Windows dubuk.',
      backdropDesc: 'Chat derreh sanam sawir ifu-hinna.',
      embedsTitle: 'Addal Embed',
      embedsDesc:
        'Gaddo-le previews qarboq-le saayitittek (YouTube, X, …) oobaan. Esser isin inkih idini takkeen innah bakkal yaybul; Waqti inkih nimmaysan oobaan; Cuf tu-male linkitte wadirta.',
      embedsAsk: 'Esser',
      embedsAlways: 'Waqti inkih',
      embedsOff: 'Cuf',
      product: 'Maysa',
      productDesc: 'Aadama fan yanqul-le meqela-ayti qasir caglusa.',
      technical: 'Taaknik',
      technicalDesc: 'Meqela args/results kee gubal-le detailitteh addal hays.',
      themeTitle: 'Xeel',
      themeDesc: 'Desktop palette-qittek kalah. Doorime-le caalih bagul oobis.',
      installTitle: 'VS Code-k oobis',
      installDesc:
        'Marketplace extension id (e.g. dracula-theme.theme-dracula) duugis, isi kee boolo xeel desktop palette-ih gurrusuh.',
      installButton: 'Oobis',
      installing: 'Oobisak…',
      installError: 'Tama xeel oobisuh duudewe.',
      removeTheme: 'Xeel bayis',
      importedBadge: 'Kenney',
      pet: {
        title: 'Xayawaan',
        intro:
          'OpenAmer abba haytam yaabbeh, app bagul gexxa animated petdex mascot qaybisa — qalab taamak yexce waqdi gurrutta, xaya takke waqdi faata, foh takke waqdi qaxa.',
        restartHint:
          'Pets qusba restart xaqih — taamak sugte app features additak duma. OpenAmer xidhaah, kaak lakal fak, edde lakal a gexo fan kaa.',
        on: 'Yeey',
        off: 'Mali',
        scaleTitle: 'Baxxa',
        scaleDesc: 'Floating mascot baxxa badal. Ummaan gexo xaqul saak dagortim.',
        roamTitle: 'Mare',
        roamDesc: 'Xaylo yabta waqdi window bagul ittih mare.',
        chooseTitle: 'Xaylo door',
        chooseDesc: 'Tokkee dooruk: install (beynuuh) waah active kaa.',
        searchPlaceholder: 'Xaylool diir…',
        unreachable: 'petdex gallery geyaami. Connection cub, a gexo lakal fak.',
        installedTag: 'installan',
        generatedTag: 'Yaggaliime',
        deleteBody: "A xaylo daa'imih tirtirqa — inkinnah installanim mali.",
        deleteConfirm: 'Tirtir',
        renameTitle: 'Xaylo maga badal',
        renamePlaceholder: 'Xaylo maga',
        renameSave: 'Kaydii',
        noneAvailable: 'A waqdi baxsimmoon xaylo mali.',
        turnOnFailed: 'Xayawaanan baxsimuh ma dudne.',
        turnOffFailed: 'Xayawaanan dammaqsimuh ma dudne.',
        noMatch: query => `"${query}" luk sittat tan buxah gino hinna.`,
        countCapped: (cap, total) => `${cap} ${total} addal aybullam — qaybiisuh kutub.`,
        count: n => `${n} buxah saqi${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} asentih kaa xabis`,
        delete: name => `${name} bayis`,
        deleteTitle: name => `${name} baysaa?`,
        rename: name => `${name} migaq milaag`,
        exportPet: name => `${name} iro ruub`,
        adoptFailed: slug => `${slug} beytem maduudinno`,
        uninstallFailed: slug => `${slug} duugam maduudne`,
        renameFailed: slug => `${slug} migaq milaagam maduudne`,
        exportFailed: slug => `${slug} iroh rubam maduudne`
      },
      uiScaleTitle: 'UI miila',
      translucencyTitle: 'Xiqqoo qilleensa',
      backdropTitle: 'Chaat guddina',
      uiScaleDesc: (percent: number) =>
        `Inkih tan abnissoh addat kutbe kee xoqoysimitteh caddo milaaga. Cmd/Ctrl luk +, - kee 0 kaadu taama abta. Away: ${percent}%.`,
      embedsReset: (count: number) => `Qimbô caddol gacis ${count} idniseh ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} maysaxxagah kaydime — kulli maysaxxaga isi mabla dacrisa.`,
      installPlaceholder: 'tayyaaqe.ossotin',
      installed: name => `“${name}” asentime.`,
      themeDescriptions: {
        cyberpunk: 'Neon green black ku — matrix terminal',
        ember: 'Crimson qabuqaa na bronze — forge qoqa',
        midnight: 'Blue-violet qoto na cool qoqa',
        mono: 'Grayscale qabuqaa — minimal na focused',
        openamer: 'Glass neutrals na OpenAmer blue qoqa',
        'openamer-2026': 'Grey nii dheere, action qabsooy, pill composer — 2026 standard',
        slate: 'Cool slate blue — developer theme ku qorob',
        'openamer-2027': 'Warqat taban kambas, obsidian dite, inki balu signal — 2027 standarti'
      },
      themeSearchPlaceholder: 'Raadi themes yada VS Code Marketplace…',
      themeMarketplaceTag: 'VS Code Marketplace dinka'
    },
    about: {
      versionUnavailable: 'Versioon mannu',
      updates: 'War cusub',
      checkNow: 'Akkal xaagit',
      checking: 'Xaagak…',
      seeWhatsNew: 'Cusubtah walal',
      updateNow: 'Akkal war cusub',
      releaseNotes: 'War muxxah',
      onLatest: 'Atu cusub versioonil',
      installing: 'War cusub akkal geytima.',
      cantUpdate: 'Tah build isih appih addat ma yaymoole.',
      cantReach: 'War cusub server ma xaagne.',
      tapCheck: 'War cusub xaaguuh "Akkal xaagit" qaqab.',
      justNowSuffix: '· akkal',
      automaticUpdates: 'Isih war cusub',
      automaticUpdatesDesc: 'OpenAmer war cusub isih derre addat xaagah, isih guddu waqdi koo warissah.',
      never: 'abada',
      justNow: 'akkal',
      heading: 'OpenAmer Miidah amó',
      version: value => `Rakiibo ${value}`,
      updateReady: count => `Qusba qusbusiyya massowte (${count} milaagu${count === 1 ? '' : 's'} edde anuk).`,
      lastChecked: age => `Elle cabo elle wagiten waqdi ${age}`,
      branchCommit: (branch, commit) => `Firqá ${branch} · Massos ${commit}`,
      minAgo: count => `${count} miniti naharal`,
      hoursAgo: count => `${count} saaqata naharal`,
      daysAgo: count => `${count} ayro naharal`
    },
    config: {
      none: 'Mali',
      noneParen: '(mali)',
      builtinOnly: 'Sissikuk tan cagalah',
      notSet: 'Mabaxxinte',
      commaSeparated: 'komaatan yabxige qimmi',
      loading: 'OpenAmer meklah yawqema...',
      emptyTitle: 'Meklaah tu mali',
      emptyDesc: 'Ta qaybih addat meklah tu mali.',
      failedLoad: 'Mekla yawqem faxxem maay',
      autosaveFailed: 'Autosave faxxem maay',
      imported: 'Mekla celtimte',
      invalidJson: 'Mekla JSON qafyite way',
      keepAwakeTitle: 'Kompiyutar uyqumay',
      keepAwakeDesc: 'Ta maakinih xinik yan waytah yooka barah qadooray. Siiqan faxxem daggoyta.'
    },
    credentials: {
      pasteKey: 'Mifta xaage',
      optional: 'Faxximtan',
      couldNotSave: 'Daqaarih maxaagid.',
      remove: 'Teyse',
      getKey: 'Mifta barit',
      saving: 'Wadlisak',
      enterValueFirst: 'Qimmi kormam cubut.',
      pasteLabelKey: label => `${label} qulfu xabbacis`
    },
    envActions: {
      credentialActions: 'Ammanto abni',
      manageInKeys: 'API Keys addal massos',
      docs: 'Dokumenti',
      hideValue: 'Baxa qellis',
      revealValue: 'Baxa aybul',
      replace: 'Baddalis',
      set: 'Diris',
      clear: 'Racmis',
      actionsFor: label => `${label} taamaami`
    },
    gateway: {
      loading: 'Gateway massosso yeyyeeqak...',
      unavailableTitle: 'Gateway massosso mannaagimta',
      unavailableDesc: 'Desktop IPC bridge gateway massosso maaybullee.',
      title: 'Gateway xokkoyo',
      envOverride: 'env baddalis',
      intro:
        'OpenAmer Desktop yayse local gateway fidóh masso. Remote gateway kee fayda hay, ta appi kalah tan maaqinih addal hinnay ammaanak yan proxyh addal yawqe OpenAmer backend maysossam faxxek. A-daqay profileh yayse remote host caglisuh door.',
      appliesTo: 'Edde tan',
      allProfiles: 'Dumah profile',
      defaultConnection: 'Yayse baddalis malin dumah profileh fidóh xokkoyo.',
      envOverrideTitle: 'Environment variables ta desktop session maysossak yan.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL kee OPENAMER_DESKTOP_REMOTE_TOKEN bayis, a-daqay wadlisne massosso kee fayda haytuh.',
      modeTitle: 'Xattaabir caalih',
      localTitle: 'Baaxol afak',
      localDesc: 'localhost amol qellisime OpenAmer backend baxsisa. Ta default, internet maleh taamita.',
      inheritTitle: 'Default afak ittifaax',
      inheritDesc: 'Ta profile override beyse, default xattaabir ittifaax.',
      remoteTitle: 'Gexo afak',
      remoteDesc: 'Ta desktop shell gexo OpenAmer backend xattaabisa.',
      remoteAuthHint:
        'Hosted afak OAuth hinnay username kee password ittifaaxan; self-hosted afak session token ittifaaxan.',
      cloudDesc: 'OpenAmer Cloud inki adda cul, ku accountih agentitik fil — URL kah afka mali.',
      cloudSignIn: 'OpenAmer Cloud cul',
      cloudSignedIn: 'OpenAmer Cloud culte',
      cloudNeedsSignIn: 'OpenAmer Cloud cul, ku accountih agentit geytamkeh.',
      cloudSignedInDesc: 'Culte. Gubi agent fil; session otomatikih uqfenta.',
      cloudAgentsTitle: 'Ku agentit',
      cloudOrgPickerTitle: 'Inki organization fil',
      cloudOrgSelect: 'Fil',
      cloudOrgChange: 'Org bedel',
      cloudLoadingAgents: 'Ku agentit laadisa…',
      cloudNoAgents: {
        before: 'Ta akawntil agenti mageen. Goytah gina',
        linkText: 'OpenAmer portal addal',
        after: ', tohuk lakat qusbusa.'
      },
      cloudRefresh: 'Qusbusa',
      cloudConnect: 'Xisso',
      cloudConnecting: 'Xissiisak…',
      cloudDiscoverFailed: 'Ku OpenAmer Cloud agenti mafaxinna',
      cloudConnectFailed: 'Tama agent xissiimuh mafaxinna',
      cloudSignInFailed: 'OpenAmer Cloud culimmi mafaxinna',
      cloudSignedOutTitle: 'OpenAmer Cloud fayyime',
      cloudSignedOutMessage: 'OpenAmer Cloud sessiyon qusbuse.',
      cloudConnectedTitle: 'Xissime',
      cloudConnectedPill: 'Xissime',
      cloudAgentProvisioning: 'Baxsisaak…',
      remoteUrlTitle: 'Gexxa URL',
      remoteUrlDesc: 'Gexxa dashboard backendih xagta URL. Path prefixi faxxime, lawcal /openamer.',
      probing: 'Xaaguysak: tama gateway mannal cubbusa…',
      probeError: 'Tama gateway xaguh mafaxinna. URL xaaguysa — cubbusa tammo yeyse waqdi ifa.',
      signedIn: 'Culime',
      signIn: 'Cul',
      signOut: 'Awq',
      authTitle: 'Culim',
      authSignedInPassword: 'Ta gateway isim kee password yaxaagite. Atu culte; session otomaatikiti refresh ab.',
      authSignedInOauth: 'Ta gateway OAuth yaxaagite. Atu culte; session otomaatikiti refresh ab.',
      authNeedsPassword: 'Ta gateway isim kee password yaxaagite. Ta desktop app oggoluh cul.',
      tokenTitle: 'Session asta',
      tokenDesc: 'Dashboard session asta REST kee WebSocket culimih yaxaagite. Kaydisen asta daggoyseh bado cab.',
      savedToken: 'kaydisen',
      pasteSessionToken: 'Session asta paste ab',
      testRemote: 'Remote test ab',
      saveForRestart: 'Xayoh restartih kaydi',
      saveAndReconnect: 'Kaydiitih reconnect ab',
      diagnosticsDesc: 'Desktop.log ku file managerit yaybul — gateway start abe waadik faxxam.',
      openLogs: 'Logs fak',
      incompleteTitle: 'Remote gateway kamil hinna',
      restartingTitle: 'Gateway xikiyya xagtem',
      savedTitle: 'Gateway massosso dacrisen',
      restartingMessage: 'OpenAmer Desktop dacrisen massossoh xikla — shell fakimak raaqa.',
      savedMessage: 'Aka xagteh dacrisen.',
      reachableTitle: 'Remote gateway xagtek',
      signedOutTitle: 'Baxsen',
      signedOutMessage: 'Remote gateway session duquursen.',
      failedLoad: 'Gateway massosso luktuh hin gufne',
      signInFailed: 'Culim hin gufne',
      signOutFailed: 'Baxim hin gufne',
      testFailed: 'Remote gateway mokkor hin gufne',
      applyFailed: 'Gateway massosso hin oysiten',
      saveFailed: 'Gateway massosso hin dacrisen',
      sshTitle: 'SSH fayxikim',
      sshDesc:
        'OpenAmer remoteh SSH fayxikim oobisen te appah tunnelisen — isi starten hinnay exposeen mali. Hostah key-based SSH access oomah yan.',
      sshTrustHint: 'Fakim yan host key aminan pinned; wadir yan waytoor closed fail.',
      sshHostDesc: 'user@host, hinnay ~/.ssh/configuk Host alias.',
      sshHostPick: 'Host door…',
      sshHostPickDesc: '~/.ssh/configih Host aliis, hinnay Custom hantim culus.',
      sshHostCustom: 'Custom (gabah culus)…',
      sshUserDesc: 'Bante = ~/.ssh/config hinnay ku User aan.',
      sshUserPlaceholder: '~/.ssh/configih',
      sshPortDesc: 'Bante = 22 hinnay ~/.ssh/configih Port.',
      sshKeyDesc: 'Private keyih gita. Bante = ssh-agent hinnay ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmerih gita (fakulta)',
      sshOpenAmerPathDesc: 'Remote openamer binaryih gita inkih. Bante = auto-detect.',
      sshTestConnection: 'SSH qimri',
      sshConnect: 'Xokkoy',
      sshButtonsHint: 'Save qarkatak launchih addat qarih. Connect ximmah xokkoy.',
      sshErrUnreachable: 'SSHtih addat woo Hostih xagge waynem. Host, Port kee ku network cubbus.',
      sshErrAuth:
        'SSH authentication mabaxsimte. Ku key ssh-agentih addat culus (ssh-add) hinnay ~/.ssh/configih addat IdentityFile hay — OpenAmer ssh interactive maleh qarih.',
      sshErrHostKey:
        'Host key ku duma xokkoyk lakal BEDDELTE. Ta faxxam cubbus, edde ssh-keygen -R <host> qarih kaadu xokkoy.',
      sshErrNotInstalled:
        'OpenAmer gaytá hostal culsumen. Tet aracal culsume (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) hinnay OpenAmer gita weeliy.',
      sshErrPlatform:
        'Gaytá platformay taceem matan. OpenAmer Desktop SSH mode Linux, macOS kee Windows gaytá hostow tace.',
      sshErrTimeout: 'SSH xikoomi wakti cabtem. Host xagtem matan hinnay raatot yan.',
      sshErrUpdateRequired: 'Desktop SSH edde xikteh duma gaytá hostal OpenAmer waylis.',
      sshErrUnknown: 'SSH xikoomi fasahte.',
      incompleteSignIn: 'Remote URL culis; remote taamitak naharat cul.',
      incompleteToken: 'Remote URL kee session asta culis; remote taamitak naharat.',
      incompleteSignInTest: 'Remote URL culis; testing abak naharat cul.',
      incompleteTokenTest: 'Remote URL kee session asta culis; testing abak naharat.',
      enterUrlFirst: 'Remote URL culim fakim.',
      sshIncompleteHost: 'Xokkoyk duma SSH Host culus.',
      sshKeyTitle: 'Identite fayl',
      sshOpenAmerPathPlaceholder: 'iska-baar',
      diagnostics: 'Daignostik',
      sshUserTitle: 'Fayyadamaa',
      sshHostTitle: 'Meesha',
      sshHostPickTitle: 'Meesha',
      sshPortTitle: 'Madda',
      profileConnection: profile =>
        `Angaaraw xoqoysimam “${profile}” taama abta porofaayil kinni waqdi calli. A milaagu duuguh, Sugte gexso afa xoqoysim doorit.`,
      cloudTitle: 'OpenAmer Qammur',
      cloudSignInTitle: 'OpenAmer Qammur',
      cloudOrgRole: role => `Doora: ${role}`,
      cloudConnectedTo: name => `${name} luk angaaraw abne.`,
      cloudStatusLabel: status => `Caalata: ${status}`,
      signInWith: provider => `${provider} luk cul`,
      authNeedsOauth: provider =>
        `Ta gexso afa OAuth xoqoysimta. Ta qarok kombiyuuter porogiraamih idini acuh ${provider} luk cul.`,
      existingToken: value => `Yan sumaaqisso ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} luk cattiime`,
      sshReachable: (host, platform) => `Geytimam duudda: ${host} (${platform}) — OpenAmer geytime`
    },
    keys: {
      loading: 'API urtu kee tascasse qaddosak...',
      failedLoad: 'API urtu qaddosem fasahte.',
      empty: 'Ta kategoril qimbisem matan.'
    },
    mcp: {
      loading: 'MCP servers qaddosak...',
      failedLoad: 'MCP config qaddosem fasahte.',
      nameRequiredTitle: 'Migaaq faxe.',
      nameRequiredMessage: 'Ta MCP server config urtu acuwa.',
      objectRequired: 'Server config JSON object yakke.',
      invalidJson: 'MCP JSON meeseyse.',
      saveFailed: 'Moklisem fasahte.',
      removeFailed: 'Teyseem fasahte.',
      gatewayUnavailableTitle: 'Gateway xagtem matan.',
      gatewayUnavailableMessage: 'MCP qaddosak duma gateway xikis.',
      reloadedTitle: 'MCP tools qaddosen.',
      reloadedMessage: 'Qusbá tools schema tirtot qambaale.',
      reloadFailed: 'MCP oorsiyya moklte',
      savedTitle: 'MCP serveer dakirime',
      newServer: 'Qusba serveer',
      reload: 'MCP oorsiyya',
      reloading: 'Oorsiyyan...',
      emptyTitle: 'MCP serveeroota mali',
      emptyDesc: 'MCP tools yaybulleynah stdio hinnay HTTP serveer oslis.',
      disabled: 'dadqisime',
      editServer: 'Serveer deedal',
      name: 'Migaaq',
      serverJson: 'Serveer JSON',
      remove: 'Xiqa',
      saveServer: 'Serveer dakir',
      test: 'Xidid mokla',
      testing: 'Moklayt...',
      testFailed: 'Xidid moklte',
      tabServers: 'Serveeroota',
      tabCatalog: 'Kataloog',
      catalogLoading: 'MCP kataloog oorsiyyan...',
      catalogLoadFailed: 'MCP kataloog oorsiyya moklte',
      catalogEmpty: 'Kataloog cubbusitte mali.',
      catalogInstalled: 'Installeh tan',
      catalogEnabled: 'Enableh tan',
      catalogNeedsInstall: 'Build faxa',
      catalogInstall: 'Installe',
      catalogInstalling: 'Installe...',
      catalogEnvRequired: 'Installek duma faxxalto qimmitte cubbus.',
      statusConnecting: 'Xeeraysa…',
      statusNeedsAuth: 'Xaqul faxa',
      statusError: 'Galti',
      statusOff: 'Dabuk',
      allServers: 'Inkih serveritte',
      authenticatedTitle: 'Xaqulak tan',
      waitingForBrowser: 'Browser qambalta…',
      authenticate: 'Xaqul',
      unsavedConnect: 'Mabaxsimin — mcp.json baxsis xeeraysuh.',
      noOutput: 'Output mali.',
      savedMessage: name => `${name} MCP qagitak culsaanamih lakal taamitta.`,
      testOk: count => `Cattiime — ${count} mihrat${count === 1 ? '' : 's'} geytimta`,
      enableServer: name => `${name} abnis`,
      disableServer: name => `${name} waassis`,
      serverEnabled: name => `${name} fakime — qusbah culmal taamitta.`,
      serverDisabled: name => `${name} cufume — qusbah culmal taamitta.`,
      toggleFailed: name => `${name} milaagam maduudinna`,
      catalogInstallStarted: name => `${name} bicisak... gaba kalta waqdi qusba dootitteh taama abta.`,
      catalogInstallFailed: name => `${name} bicisam maduudinna`,
      catalogEnvPrompt: name => `${name} culma maysaxxaga faxa`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} kiccisime`,
      authenticatedMessage: (server, count) => `${server}: ${count} uwwayti`,
      enableTool: tool => `${tool} abnis`,
      disableTool: tool => `${tool} waassis`
    },
    model: {
      loading: 'Modelih konfig qaggaasisa...',
      appliesDesc: 'Qusbuh sessiyoonih tamiito. Composerih model doora qimbis, xagtem chat hot-swap.',
      provider: 'Yeyyeeqe',
      tasks: {
        compression: {
          label: 'Culsum',
          hint: 'Xaaguh culsum'
        },
        skills_hub: {
          label: 'Skilolih buxa',
          hint: 'Skilolih gurru'
        },
        approval: {
          label: 'Idni',
          hint: 'Xexxa idni oyto'
        },
        mcp: {
          hint: 'MCP tamossoh daare',
          label: 'MCP'
        },
        title_generation: {
          label: 'Caylattih gen',
          hint: 'Sesiyoonih caylattitte'
        },
        curator: {
          label: 'Curaator',
          hint: 'Skilolih adah qimbis'
        },
        vision: {
          label: 'Muna',
          hint: 'Sura fikri'
        },
        web_extract: {
          label: 'Web edde baah',
          hint: 'Gayyaabih koobis'
        }
      },
      model: 'Moodel',
      applying: 'Oobisama...',
      defaultsLabel: 'Muddoyti',
      reasoning: 'Fikri',
      reasoningOff: 'Damaate',
      defaultsFailed: 'Moodel muddoyti oobisuh abe waam',
      auxiliaryTitle: 'Cattah moodelwa',
      resetAllToMain: 'Inkih kaxxa moodelil gacis',
      auxiliaryDesc:
        'Cattah taamoomi muddok kaxxa moodelil taamitan. Taamak kinnim kaxxa moodelik baxissuh catta moodel hayis.',
      setToMain: 'Kaxxa moodelil oobis',
      change: 'Baddel',
      autoUseMain: 'auto · kaxxa moodel istixriim',
      providerDefault: '(provider muddo)',
      fallbackAdd: 'Gacak moodel osis',
      fallbackEmpty: 'Gacak moodelwa matan — muddo moodel istixriimama, usuk rabeek gamad.',
      notInCatalog: 'A provider moodelwa giddah matan — calls gacak backupil gacen.',
      moaDesc:
        'Presets magac leh u samee, Mixture of Agents provider hoosta ku models yahoo u muuqdo. Aggregator waa model-ka fudud — wuxuu run karaa qayb kasta oo tool loop, run cost-ka badankiisa wuxuu lacag buugaa provider-kiisa.',
      staleAux: (count, names, provider) =>
        `${count} caagi tuma${count === 1 ? '' : 's'} (${names}) wadir ${provider} bagul taabuke, ku massah model bagul hinna.`,
      otherProviders: 'Providers kale',
      setDefault: 'Default u dhig',
      addPreset: 'Preset ku dar',
      addReference: 'Reference model ku dar',
      aggregator: 'Qimbisa'
    },
    providers: {
      connectAccount: 'Akaawunti xagnis',
      haveApiKey: 'API fureyni maay?',
      intro:
        'Sabskiriyoonil sign in — API fureyni mabcina. OpenAmer biraawserih sign in koo gudbisah, aynah appih addal.',
      connected: 'Xagnisime',
      collapse: 'Qusbus',
      connectAnother: 'Gaytah provider xagnis',
      otherProviders: 'Gaytah provideroota',
      disconnect: 'Xagnisik texe',
      disconnectInTerminal: 'Ceyis (terminalal removal command yaymoole)',
      removedTitle: 'Akaawunt bayisime',
      noProviderKeys: 'Provider API furaa mali.',
      searchKeys: 'Provider xisne…',
      noKeysMatch: 'Xisnek provider mali.',
      localEndpoint: {
        title: 'Baaxo / agbi endpoint',
        description:
          'OpenAmer OpenAI-llih xaqteh yan endpoint yarrih fan uyguule (Zyphra, vLLM, llama.cpp, Ollama, kee kinnih).'
      },
      loading: 'Provider yaymoole...',
      removeConfirm: provider => `${provider} bayisnaa?`,
      removeExternalGeneric: provider => `${provider} isi CLI-k gexsitima — tohuk kal.`,
      removeKeyManaged: provider => `${provider} API furruk massoowe. API furritteh addat kal.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} kalalnaa? Toh aqoonsimak baysaanamkeh amri madqah addat "${command}" abta.`,
      removeTerminalRunning: provider => `Amri madqah addat ${provider} kalal abaanam…`,
      removedMessage: provider => `${provider} bayte.`,
      failedRemove: provider => `${provider} baysaanam maduudin`
    },
    sessions: {
      loading: 'Archived session yaymoole…',
      archivedTitle: 'Archived session',
      emptyArchivedTitle: 'Archivetewe mali',
      emptyArchivedDesc: 'Chat archivey qellisuh takka.',
      unarchive: 'Archivek bayis',
      deletePermanently: 'Dumal bayis',
      restored: 'Qaftote',
      autoArchiveTitle: 'Chat daafe auto-archive',
      autoArchiveDesc:
        'Chat atuk waktik waktih xagtem mali auto-archive. Pinned chat abadan archivetewe mali, numin bayisimta mali — archived chat takka uyguule.',
      autoArchiveDaysLabel: 'Archivek lakal',
      autoArchiveDaysUnit: 'ayro taama mali',
      autoArchiveFailed: 'Auto-archive kollem maqaanne',
      defaultDirTitle: 'Default projekt direktori',
      defaultDirDesc: 'Qusub sessioonit ta foldaril oroban; kale dooritak, elle maabbe. Ku qarâ direktori istixxaamah.',
      change: 'Badalis',
      choose: 'Doori',
      clear: 'Baxsim',
      notSet: 'Elle maabbe',
      failedLoad: 'Archived sessioonit aysuk maqaanne',
      unarchiveFailed: 'Unarchive maqaanne',
      deleteFailed: 'Tirso maqaanne',
      updateDirFailed: 'Default direktori kollem maqaanne',
      clearDirFailed: 'Default direktori baxsim maqaanne',
      archivedIntro:
        'Arkiifay chatoot sidebaar-ka ka furan yihiin laakin waxbarashooyinkooda oo dhan wata. Ctrl/⌘-kiliik chat sidebaar-ka u arkiifi.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" inkih duugnaa? Toh lakal gacisaanam maduudda.`,
      defaultDirUpdated:
        'Default project directory la cusboonaysiiyay — chat cusub bilow (Ctrl/⌘+N) si uu awood u yeelo',
      defaultsTo: label => `Doorime sinni wak ${label} takke.`
    },
    toolsets: {
      loadingConfig: 'Konfiguratsion aysuk',
      savedTitle: 'Credential kaydime',
      removedTitle: 'Credential tirsime',
      set: 'Elle abe',
      notSet: 'Elle maabbe',
      selectedTitle: 'Provider doorime',
      failedLoad: 'Tool konfiguratsion aysuk maqaanne',
      noProviderOptions: 'Ta taamoomi yacee dooritte malin — caglise, ku qimbisik addal taama ittam.',
      noProviders: 'Ta taamoomih yacee dooritte adxi yaniim mali.',
      ready: 'Xayyoysime',
      needsSignIn: 'Culim faxa',
      needsSetup: 'Qimbis faxa',
      openamerIncluded: 'OpenAmer ligdih addal tan — caglisuh OpenAmer Portal cul.',
      openamerAuthNeededTitle: 'OpenAmer Portal cul',
      openamerAuthSignIn: 'Cul',
      openamerAuthDoneTitle: 'OpenAmer Portal xagte',
      openamerAuthDoneMessage: 'Ku ligdi backenditte adxi caglisen.',
      openamerAuthFailed: 'OpenAmer Portal culim dudumte mali.',
      noApiKeyRequired: 'API key faxximte mali.',
      postSetupInstalledHint: 'Dabaqisime. Tu muxxoo tekkek, qimbis marok ugiy.',
      postSetupRun: 'Qimbis ugiy',
      postSetupRerun: 'Qimbis marok ugiy',
      postSetupInstalled: 'Dabaqisime',
      postSetupRunning: 'Dabaqisima...',
      postSetupStarting: 'Bilqisa...',
      postSetupCompleteTitle: 'Qimbis dudumte',
      postSetupErrorTitle: 'Qimbis muxxookah dudumte',
      webCapabilityUnset: 'mabaxsimin',
      webUseForSearch: 'Cunduh itiy',
      webUseForExtract: 'Ekstraktih itiy',
      webUsedForSearch: 'Cundih backend',
      webUsedForExtract: 'Ekstraktih backend',
      loadingModels: 'Model catalog yeyyeeqak...',
      modelInUse: 'Itiyol',
      modelInactiveHint: 'Model caglamuh, kaa aysuk backend door.',
      modelSelectedTitle: 'Model doorime',
      terminalBackend: {
        sectionTitle: 'Abtoh backend',
        loading: 'Abto backend xiirik…',
        failedLoad: 'Terminal backend yeyyeeqe waan',
        ready: 'Xayyoysime',
        needsSetup: 'Setup faxa',
        unavailable: 'Yagcemen',
        inUse: 'Itiyol',
        selectedTitle: 'Backend doorime',
        needsSetupHint: 'Atu ta backend dooritam duddah — setup xayyoysimuk amri yinqixiyu.',
        selectedMessage: backend => `Amriyyitte away ${backend} fan gexxa. Qusba taama fakkimittel taamita.`,
        failedSelect: backend => `${backend} dooritak ma xiqin`
      },
      modelSectionTitle: 'Nummu',
      modelDefault: 'kaba',
      savedMessage: key => `${key} qusba abam xiqte.`,
      removedMessage: key => `${key} bayte.`,
      failedSave: key => `${key} dacrisaanam maduudin`,
      failedRemove: key => `${key} baysaanam maduudin`,
      failedReveal: key => `${key} uybullaanam maduudin`,
      removeConfirm: key => `${key} .env keessaa baysnaa?`,
      selectedMessage: provider => `${provider} away taamitak geytima.`,
      failedSelect: provider => `${provider} dooritaanam maduudin`,
      openamerAuthNeededMessage: provider =>
        `${provider} dacrisime, takkay immay OpenAmer Unkaqah culta fanah ma taamita.`,
      postSetupHint: step =>
        `Ta gamadal taamitta inki adda yantifiqen qangorissiyya faxxa (${step}). Ta makiinah addat taamitta — dago daqiiqah wakti beytam duudda.`,
      postSetupCompleteMessage: step => `${step} rakisime.`,
      postSetupErrorMessage: step => `${step} galme cubbus.`,
      postSetupFailed: step => `${step} massoosiyya gexisaanam maduudin`,
      webSearchActive: backend => `Gorris: ${backend}`,
      webExtractActive: backend => `Eys: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} away web ${capability} miraacisa.`,
      failedSelectCapability: provider => `${provider} massoysaanam ma duudinna`,
      modelCount: count => `${count} moodaala${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} qusba taama fakkimittel taamita.`,
      failedSelectModel: model => `${model} dooritak ma xiqin`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Endpoint gageen',
      delete: 'Endpoint haa',
      emptyTitle: 'Endpoint gageen tay',
      emptyDesc: 'Endpoint OpenAI la qaafid ku dar.',
      providerId: 'ID provider',
      endpointUrl: 'URL endpoint',
      defaultModel: 'Modèl default',
      apiKey: 'Fóoy API',
      useForNewChats: 'Fadí cusub ku istiimaal',
      discover: 'Qafo models',
      newEndpoint: 'Endpoint cusub'
    },
    computerUse: {
      checking: 'Computer Use status qafo…',
      installHint: 'Haye cua-driver backend install-ka machine-ka drive nii.',
      screenRecording: 'Screen recording',
      driverHealth: 'Driver health-ka',
      ready: 'Computer Use ready-ka. Agent-ka app capture nii click gude qis-ka.'
    },
    uninstall: {
      dangerZone: 'Xigsi zone',
      confirm: 'Uninstall confirm-ka',
      action: 'OpenAmer uninstall-ka',
      guiTitle: 'Chat GUI qofa uninstall-ka',
      guiDesc: 'Desktop app-ka remove-ka. OpenAmer agent-ka, config-ka, chats-ka hedda gollay.',
      guiConsequence: 'Desktop Chat GUI-ka (app-ka, data-ka)',
      liteTitle: 'GUI + agent uninstall-ka, data-ka gollay',
      liteDesc: 'App-ka, OpenAmer agent-ka remove-ka, config, chats, secrets ... reinstall ... gollay.',
      liteConsequence: 'Chat GUI-ka, OpenAmer agent-ka (config, chats, secrets gollay)',
      fullTitle: 'Hedda uninstall-ka',
      fullDesc: 'App-ka, agent-ka, user data hedda remove-ka - config, chats, scheduled jobs, secrets, logs.',
      fullConsequence: 'HEDDA - Chat GUI-ka, OpenAmer agent-ka, config, chats, secrets, logs hedda'
    },
    billingUi: {
      threshold: 'Xagar',
      thresholdAria: 'Auto-refill threshold-ka',
      reloadTo: 'Reload nii',
      reloadToAria: 'Auto-refill reload-ka amount',
      turnOffQuestion: 'Auto-refill off nii?',
      turnOff: 'Off nii',
      disable: 'Dheere',
      openVerification: 'Fur verification bog fur',
      dismiss: 'Dheere',
      waiting: 'Wara verification link raqta…',
      verifyToContinue: 'Verify qof furto continue',
      openPortal: 'Fur portal fur',
      currentPlan: 'Plan igi',
      scheduled: 'Qofto',
      downgrade: 'Hoorsa',
      backToBilling: 'Billing ta eeg',
      plans: 'Qorshe',
      noPlans: 'Plans yoo hinno yiila yiin yookaa.',
      tryAgain: 'Wanqii de mula'
    },
    memoryProvider: {
      loadFailed: error => `Xusuusta provider settings ximbisem manngelina: ${error}`,
      retry: 'Wanqii de mula',
      loading: 'Memory provider settings load yaa...',
      settingsTitle: label => `${label} xelta`,
      pillSet: label => `${label} tabse`,
      pillUnset: label => `${label} matabse`,
      fullConfig: 'Config full…'
    }
  },
  skills: {
    tabSkills: 'Xamille',
    tabToolsets: 'Qalab',
    tabHub: 'Hub gurmuq',
    all: 'Inkih',
    searchSkills: 'Xamille gurmuq...',
    searchToolsets: 'Qalab gurmuq...',
    refresh: 'Xamille cakkiis',
    refreshing: 'Xamille cakkiisak',
    loading: 'Duddoo sookeysak...',
    noSkillsTitle: 'Xamille ma geyimta',
    noSkillsDesc: 'Faanah gurmuq hinnay baxxaq texxeem.',
    noToolsetsTitle: 'Qalab xisne ma geyimta',
    noToolsetsDesc: 'Faanah gurmuq xaagu.',
    noDescription: 'Fanal mali.',
    configured: 'Malsisime',
    needsKeys: 'Cayni faxe',
    visionModelHint:
      'Mabla ku caxi miseel malsime yakke — suura dudda miseel usun addal faxeem, provider inkih addal maay aad.',
    visionModelLink: 'Mabla miseel Malsime → Miseela addal faxeem',
    skillsLoadFailed: 'Xamille sookeysimte wayte',
    toolsetsRefreshFailed: 'Uduunitte cusubaysimta waayeh',
    skillEnabled: 'Xirfad fantiime',
    skillDisabled: 'Xirfad fantiime waayeh',
    toolsetEnabled: 'Uduun fantiime',
    toolsetDisabled: 'Uduun fantiime waayeh',
    sortMostUsed: 'Bad oysime',
    sortMostUsedDesc: '↓ Bad oysime',
    sortLeastUsedAsc: '↑ Dikki oysime',
    enableAll: 'Inkih fantiysa',
    disableAll: 'Inkih cabsa',
    disableUnused: 'Oysoome waayeh cabsa',
    bulkNoChange: 'Baxsimtam mali.',
    provenance: {
      agent: 'Bartime',
      bundled: 'Sissik tan',
      hub: 'Madda'
    },
    changesApplyNewSessions: 'Baxsimte cusub sesiyoonitteh xagta.',
    skillUpdated: 'Xirfad cusubaysime',
    edit: 'Baxsa',
    archive: 'Arxiif',
    skillArchivedTitle: 'Skill arkiveh tan',
    skillArchivedMessage: 'openamer curator restore edde xangeenim dudda.',
    hub: {
      searchPlaceholder: 'Skill hub ceela',
      search: 'Ceela',
      searching: 'Ceeleynah...',
      connectingHubs: 'Skill hubbo xagooqah...',
      connectedHubs: 'Xagooqe hubbo:',
      featured: 'Doorinte skillbo',
      landingHint: 'Hub ceela: rasmi index, GitHub, kee ummatta xaagu addal dahabsim dudda skillbo wagitta.',
      noResults: 'Hub addal xagana skill mageenna.',
      installed: 'Dahabsime',
      install: 'Dahabsa',
      installing: 'Dahabsah...',
      uninstall: 'Dahabsimek taymo',
      uninstalling: 'Dahabsimek taymoh...',
      updateAll: 'Dahabsime cuqulsa',
      updating: 'Cuqulsah...',
      preview: 'Ilmoyta',
      scan: 'Iskaan',
      scanning: 'Iskaaneh...',
      close: 'Cuf',
      files: 'Faylil',
      noReadme: 'Ta skill SKILL.md fooca ma le.',
      trust: {
        builtin: 'Gudah yan',
        trusted: 'Amanle',
        community: 'Ummatta'
      },
      verdictSafe: 'Nagay',
      verdictCaution: 'Daggoo',
      verdictDangerous: 'Balo le',
      policyAllow: 'Dabuukisuh idini',
      policyAsk: 'Dabuukisak duma xemmis',
      policyBlock: 'Dabuukis qaadil waasime',
      noFindings: 'Amni dafee ma le.',
      updateStarted: 'Dabuukisime skill tuurisak...',
      actionFailed: 'Skill abni maay',
      actionLog: 'Abni xaagu',
      loadFailed: 'Skill hub edde yan maay',
      previewFailed: 'Skill preview maay',
      scanFailed: 'Amni scan maay',
      searchFailed: 'Hub qellis maay',
      resultCount: (count, ms) => `${count} gaba kalti${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Wakti gaba kale: ${sources}`,
      findings: count => `${count} geytimem${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} daffeysan...`,
      uninstallStarted: name => `${name} kalisaan...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} mihratitte buttitte fakiman`,
    configureToolset: label => `${label} massoys`,
    toggleToolset: label => `${label} mihratitte butta fak hinnay gib`,
    appliesToNewSessions: name => `${name} qusba taama fakkimittel taamita.`,
    failedToUpdate: name => `${name} qusbusak ma xiqin`,
    sortAlpha: 'Aak Z fan',
    bulkUpdated: count => `Qusba taama waktitteh ${count} ${count === 1 ? 'item' : 'items'} qusbusen.`,
    usageCount: count => `${count} adda xoqoysimen`,
    emptyNoneFound: noun => `${noun} mageytiminna`,
    emptyNothingMatches: query => `“${query}” lih ramaddu way mali.`,
    emptyNoneAvailable: noun => `Away ${noun} geytimam mali.`,
    tabPlugins: 'Plugiinoot',
    searchPlugins: 'Plugiinoot qimbisa...',
    pluginsCount: n => `${n} plugiinoot`,
    pluginsEmptyTitle: 'Plugiinoot matan',
    pluginsEmptyDesc: 'Amoytuk Git repoog inkim rakib — agenti plugiinoot mabaxsiminnaanih gidet qusbaaxan.',
    pluginsNoMatch: 'Tah qimbisiyyah plugiin mali',
    pluginsLoadFailed: 'Pluginoota yadliseem ma dudne',
    pluginsInstall: 'Culsa',
    pluginsInstallOk: name => `Plugin "${name}" culsimte`,
    pluginsInstallFailed: 'Culsim moofe',
    pluginsInstallPlaceholder: 'owner/repo hinnay https://github.com/owner/repo',
    pluginsRescan: 'Gurraak qimbise',
    pluginsRescanFailed: 'Gurraak qimbis moofe',
    pluginsStatusDisabled: 'dudsiime waam',
    pluginsStatusEnabled: 'dudsiime',
    pluginsSearchFailed: 'GitHub gurraak gey moofe',
    pluginsDiscoverAction: query => `GitHub "${query}" gurraak gey`,
    pluginsDiscoverResults: (n, query) => `${n} repooyita openamer-plugin sumaqle "${query}" keh`,
    pluginsDiscoverEmpty: query =>
      `GitHubil "${query}" mattu mali — barbaad openamer-plugin topic le repositoriyoota kalah akke waytah, kaadu firma malah GitHub barbaad xayiifan. Amaal migdi owner/repo soolis.`,
    pluginsStatusInactive: 'mabaqilla',
    pluginsToggleFailed: 'Plugin caalat mabaxsimannino'
  },
  starmap: {
    title: 'Xusuus Garaaf',
    close: 'Xusuus garaaf cuf',
    refresh: 'Cusey',
    memory: 'Xusuus',
    filterAll: 'Inkih',
    filterUsed: 'Xaqe',
    filterLearned: 'Baritte',
    viewGraph: 'Garaaf',
    loadFailed: 'Xusuus garaaf oobisna waayem',
    loading: 'Oobisak…',
    emptyTitle: 'Hadda barittem matan',
    emptyDesc: 'OpenAmer kubaddooy xusuus taamakkih yessooqeeh, takke taamat adda yabal.',
    share: 'Maap qaybsi',
    shareHint:
      'Maap a qaybsittaah koodi buuq, hinnay oobisittah koodi dacris. Usuk kalabtu qibaadá qeebis, xusuus hinnay kubaddo koo qeebis.',
    shareTitle: 'Maap galis / teedis',
    sharePlaceholder: 'Maap koodi dacris…',
    copy: 'Maap koodi buuq',
    copied: 'Buuqimeh!',
    importMap: 'Maap galis',
    importBtn: 'Oobis',
    importEmpty: 'Xaagu kooda tarmis gurruusit.',
    importedBadge: 'xaagu galte',
    resetToMine: 'Yi xaaguk gac',
    subtitle: (nodes, clusters) => `${nodes} dudditte ${clusters} buttittel`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} le arac sumaq daffeysen.`
  },
  agents: {
    close: 'Abeltoyta cubbus',
    title: 'Caxa gintis',
    subtitle: 'Ta muddok abeltoyti ugtun.',
    emptyTitle: 'Ugtun abeltoyti mali',
    emptyDesc: 'Muddo taama yagallak, xaylo abeltoyti ken arooca aaxaguk tan.',
    running: 'Taagima',
    failed: 'Baxte',
    done: 'Abte',
    streaming: 'Taturta',
    files: 'Fayiloota',
    ageNow: 'aaxige',
    moreFiles: count => `+${count} daga fayilitte`,
    delegation: index => `Taama culsiyya ${index}`,
    workers: count => `${count} taamiteynit`,
    workersActive: count => `${count} taamitak geytima`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} taamitak geytima`,
    failedCount: count => `${count} waasite`,
    toolsCount: count => `${count} taama uwwayti`,
    filesCount: count => `${count} fayilitte`,
    updatedAgo: age => `qusbuse ${age}`,
    ageSeconds: seconds => `${seconds} sekondi naharal`,
    ageMinutes: minutes => `${minutes} daqiiqa naharal`,
    ageHours: hours => `${hours} saaqatak naharat`,
    ageDays: days => `${days} ayrot naharat`,
    durationSeconds: seconds => `${seconds} sekondi`,
    durationMinutes: (minutes, seconds) => `${minutes} miniti ${seconds} sekondi`,
    tokens: value => `${value} tookin`
  },
  commandCenter: {
    close: 'Amar qari cubbus',
    paletteTitle: 'Amar taamusi',
    back: 'Gac',
    searchPlaceholder: 'Muddooy, iltooy, taamoomi gurrus',
    goTo: 'Gelli',
    goToSession: 'Muddok gelli',
    branches: 'Cellaal',
    commands: 'Amroota',
    commandCenter: 'Amroota Xiq',
    appearance: 'Mukti',
    settings: 'Qaddoosite',
    changeTheme: 'Moodu badal',
    changeColorMode: 'Bunni inna badal…',
    pets: {
      title: 'Bexuwa',
      placeholder: 'Bexuwa madoof…',
      loading: 'Petdex galari soolisa…',
      error: 'Petdex galari fan ma xaaginnu.',
      staleBackend: 'Bexuwa ittamkeh OpenAmer taqbiy — backend ta caalatak duma.',
      empty: 'Mixa bexuwa malin.',
      turnOff: 'Dabqo',
      turnOn: 'Urruq',
      installed: 'Dugsume',
      generatedTag: 'Yasgime',
      adoptFailed: 'Tama bexu xayyam ma duddinnu.',
      toggleFailed: 'Bexu canga ma duddinnu.',
      noneAvailable: 'Bexuwa mannan — dugsitam gubal takke dooro.'
    },
    generatePet: {
      title: 'Xayawaan gin',
      placeholder: 'Xayawaan ginteh inna waris…',
      promptHint: 'Tiraab korsit, lakal Enter teetiy afar weeloola ginuh.',
      readyHint: 'Enter teetiy ku tiraabuk afar weeloola ginuh.',
      generate: 'Gin',
      generating: 'Ginam…',
      retry: 'Gurra',
      hatch: 'Baxsim',
      spawning: 'Ginam…',
      hatching: 'Ku xayawaan baxsimam…',
      hatchingSub: 'Kaa nuwwuh oobisam…',
      hatched: 'Baxsimte!',
      hatchComposing: 'Kaa walmisam…',
      hatchSaving: 'Xayyowte…',
      namePlaceholder: 'Ku xayawaan magac',
      staleBackend: 'OpenAmer xayawaan ginuh cus.',
      backgroundHint: 'Ta daggosso — OpenAmer xaamite waqdi kuh warisak.',
      slowProviderHint: 'Tah badan daqiiqaa qaadik.',
      remix: 'Cus',
      remixConfirmTitle: 'Ta weeloola cus?',
      remixConfirmBody: 'Tah qusba drafts ginta, ta qimbisiyya qimbisle. Dabaq takkeeh xiinit.',
      genericError: 'Ginam mali — iseeq marookis hinnay suggestion dooris.',
      referenceImageTooLarge: 'Reference image kaxxa. 16 MB gide fayida.',
      referenceImageInvalid: 'Reference image akriyewway. PNG, JPG, WebP, hinnay GIF fayida.',
      adopt: 'Qabal',
      startOver: 'Qusba qimbis',
      hatchRow: (_state, done, total) => `Firaam ${done} ${total} addal sawirak…`
    },
    installTheme: {
      title: 'Theme soolis…',
      pageTitle: 'Theme soolis',
      placeholder: 'VS Code Marketplace cee...',
      loading: 'Marketplace ceeh...',
      error: 'Marketplace gufne wayte.',
      empty: 'Theme celtu mali.',
      install: 'Soolis',
      installing: 'Soolisak...',
      installed: 'Soolisime',
      installs: count => `${count} darsitte`
    },
    settingsFields: 'Massoysiyya baxo',
    mcpServers: 'MCP sarvaritte',
    archivedChats: 'Dagnabte xawaara',
    sections: {
      maintenance: 'Dacay',
      sessions: 'Foora',
      system: 'Nidaam',
      usage: 'Istixmaar'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, kayd, kurator, kee xusuut daata',
      sessions: 'Fadhi barbaadi kee maamul',
      system: 'Xaali, log, kee nidaam taamoomi',
      usage: 'Token, xaara, kee xikmata taama wakti gudul'
    },
    nav: {
      newChat: {
        title: 'Fadhi cusub',
        detail: 'Fadhi cusub bilow'
      },
      settings: {
        title: 'Settiin',
        detail: 'OpenAmer desktop qindeer'
      },
      skills: {
        title: 'Daddi',
        detail: 'Xikmoota, meeqe, kee MCP server'
      },
      messaging: {
        title: 'Ergi',
        detail: 'Telegram, Slack, Discord, kee kalah qindeer'
      },
      artifacts: {
        title: 'Ginno',
        detail: 'Ginno daafe'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Fadhi panel',
        detail: 'Fadhi barbaadi, pin, kee maamul'
      },
      system: {
        title: 'Nidaam panel',
        detail: 'Gateway xaali, log, bilow/cusubays'
      },
      usage: {
        title: 'Fayyisa panel',
        detail: 'Token, kharash, fi xirfita harkita'
      }
    },
    refresh: 'Yakki',
    refreshing: 'Yakkita...',
    noResults: 'Ma bayyina u ballan.',
    pinSession: 'Jab session',
    unpinSession: 'Jab kaa session',
    exportSession: 'Kax session',
    deleteSession: 'Sax session',
    noSessions: 'Session ma bayyin.',
    gatewayRunning: 'Messaging gateway yaki',
    gatewayStopped: 'Messaging gateway saxay',
    restartGateway: 'Gateway kaa yaki',
    gatewayRestartFailed: 'Gateway kaa yaki saxay.',
    updateOpenAmer: 'OpenAmer kaa yaki',
    actionRunning: 'yaki',
    actionDone: 'furan',
    actionFailed: 'saxay',
    actionStartedWaiting: 'Fal yaki, hawak status...',
    loadingStatus: 'Status soo gali...',
    recentLogs: 'Logs bahri',
    noLogs: 'Logs ma soo galin.',
    statSessions: 'Seysinoota',
    statApiCalls: 'API daawwitoota',
    statTokens: "Tookinoota keessaa/baay'ee",
    statCost: 'Qiimma filannoo',
    loadingUsage: 'Fayyadama barbaachisaa...',
    retry: 'Dabaluu',
    dailyTokens: 'Tookinoota guyyaa',
    input: "Deebi'a",
    output: "Baay'ee",
    noDailyActivity: 'Fayyadama guyyaa miti.',
    topModels: 'Moodeloota guddachaa',
    noModelUsage: 'Fayyadama moodeelaa miti akka.',
    topSkills: 'Dandeenya guddachaa',
    noSkillActivity: 'Fayyadama dandeenyaa miti akka.',
    logFile: 'Faayilii loogii',
    logLevel: 'Heerra',
    logSearchPlaceholder: "Loogii sari'i filadhu...",
    maintenance: {
      runOps: 'Daignoostiksoota',
      doctor: 'Daktooraa fufu',
      doctorDesc: 'Fayyaa install, config, fi providers raawwatu',
      securityAudit: 'Ammi ammaan',
      securityAuditDesc: 'Konfiig iyo xirfado skanee xaddimaha hatar leh',
      backup: 'Nus qabso samee',
      backupDesc: 'Konfiig, xusuus, xirfado, iyo kulanbo zip garee',
      debugShare: 'Waxbarasho wadaag',
      debugShareDesc: 'Rapor iyo logs la qariyey soo geli, linkaha la wadaagin karo hel (6saac gudah isaga dhaqaaqo)',
      debugShareRunning: 'Raporta waxbarasho waxaa la soo gelayaa...',
      debugShareLinks: 'Linkaha wadaag',
      debugShareFailed: 'Wadaagga waxbarasho waa dilay',
      copyLink: 'Linkiga nuqul',
      linkCopied: 'Linkigu waa la nuqulay',
      curator: 'Xirfad qaabiye',
      curatorDesc: 'Dib u eegis dibadda ah oo xirfadaha agent-ku sameeyey ee daadisan kaydiso',
      curatorPaused: 'Joojiyey',
      curatorActive: 'Shaqeynaya',
      curatorDisabled: 'Diidmo',
      curatorNeverRan: 'Mar kasta ma orday',
      pause: 'Jooji',
      resume: 'Dib u billow',
      runNow: 'Hadda ordo',
      memoryData: 'Xusuus macluumaat',
      memoryDataDesc: 'Jirta xusuus fayallootti seensiin jiru',
      builtinMemory: 'jirta',
      memoryFile: 'Ajeenti xusuus (MEMORY.md)',
      userFile: 'Fayyadamaa profaayil (USER.md)',
      empty: "bo'uu",
      resetMemory: 'Xusuus dib u dhisi',
      resetUser: 'Profaayil dib u dhisi',
      resetAll: 'Laman dib u dhisi',
      resetFailed: 'Xusuus dib u dhisin dhibaate',
      running: 'Wali jira...',
      viewLog: 'Hawlgal xusuus',
      curatorLastRun: when => `Ellecabô gexso ${when}`,
      memoryProvider: name => `Taamitah yan acayse: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} duugtaa? Tama gacsaanam maduddan.`,
      resetDone: files => `${files} duugumeh.`,
      actionStarted: name => `${name} qimbiseh — elle yuktube kataata...`,
      actionFailed: name => `${name} qimbisaanam maduudin`
    },
    providerNavigate: 'Wadda',
    providerSessions: 'Jalsaat',
    startInBranch: branch => `Qusba walal ${branch} addat`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Taamitak geytimta fadhitte ${count}`,
    days: count => `${count} ayro`,
    actualCost: cost => `numma ${cost}`,
    noUsage: period => `Elle cabo ${period} ayroorah addat xoqoysimiyya matan.`,
    actions: count => `${count} abtoota`
  },
  messaging: {
    search: 'Erga messaging...',
    loading: 'Messaging fannaan deemi...',
    loadFailed: 'Messaging fannaan deemin dhibaate',
    states: {
      connected: 'Xidhiidh',
      connecting: 'Xidhiidhaya',
      disabled: 'Kumman',
      fatal: 'Dhibaate',
      gateway_stopped: 'Messaging gaate joogtay',
      not_configured: 'Setteebi yoh',
      pending_restart: 'Reeboot yoh',
      retrying: 'Dabale',
      startup_failed: 'Bilow kisi'
    },
    unknown: 'Ma yekiin',
    hintPendingRestart: 'Geytwee status bar-ka kadda reebooti, kana badlo.',
    hintGatewayStopped: 'Geytwee status bar-ka kadda bilowi, kana connecti.',
    credentialsSet: "Ma'lumaat kadda",
    needsSetup: 'Setteebi yoh',
    gatewayStopped: 'Messaging geytwee kisi',
    getCredentials: "Ma'lumaadaka ka soo",
    openSetupGuide: 'Setteebi guide-ka fur',
    required: 'Lazim',
    recommended: 'Kusii',
    noTokenNeeded:
      'Kana platform token ma baahni halkan. Guide-ka setteebi kor kadda isticmaali, kadibna hoos kadda enable-i.',
    enabled: 'Furan',
    disabled: 'Xiran',
    unsavedChanges: 'Badlo aan la keydin',
    saving: 'Keydaya...',
    saveChanges: 'Badlaha keydi',
    saved: 'La keydiyay',
    replaceValue: 'Beddel qiimaha hadda',
    openDocs: 'Fur dokumentiyada',
    restartToApply: 'Isbeddelkan wuxuu dhaqan galayaa ka dib markii dib loo furayo gateway-ka.',
    restartToReconnect:
      'Dokumentiyada oggolasho ee cusub waxay dhaqan galaysaa ka dib markii dib loo furayo gateway-ka.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token-ka bot-ka',
        help: 'Samee bot @BotFather ku, kadibna ku qaad token-ka uu ku siinayo.',
        placeholder: 'Ku qaad token-ka bot-ka Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID-yooyinka isticmaalaha Telegram ee la oggolay',
        help: "Waa loo talo. ID tirooyinka tiro badan oo @userinfobot ka yimid. Tan la'aan, qof kastaa wuxuu bot-kaaga u sheegi karaa DM."
      },
      TELEGRAM_PROXY: {
        label: 'URL-ka proxy-ka',
        help: 'Waa loo baahnaa oo keliya shabakadaha ee Telegram-ka la xannibay.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token-ka bot-ka',
        help: 'Samee barnaam ku portal-ka horumarra Discord, ku dar bot, kadibna ku qaad token-ka isaga.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID-yooyinka isticmaalaha Discord ee la oggolay',
        help: 'Waa loo talo. ID-yooyinka isticmaalaha Discord ee bannaanka ku kala duwan.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Qaabka jawaabta',
        help: 'kowaad, dhammaan, ama xannib.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Oggol isticmaalaha Discord ee dhammaan',
        help: 'Horumarka oo keliya. Markii run ta ah, qof kastaa wuxuu bot-ka u sheegi karaa DM adigoon ogol liis la ahin.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID-ka kana',
        help: 'Kana hiddere, bot-ka fule yaadto (cron output, yaadto).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Serta-ka kana',
        help: 'Serta kana, log-ka yahay status-ka.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Hinnay iMessage kutoh-ota hay',
        help: 'Soh yahay, BlueBubbles tuhuma-ka miissu.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Hinnay Mattermost kutoh-ota hay'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kana'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Hinnay QQ kutoh-ota hay'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kana QQ',
        help: 'Kana hore, cron delivery-ka.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Serta-ka kana QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token-ka bot Slack',
        help: 'App-ka Slack install-kah, Permissions & OAuth-ka dheeme token-ka bot fudh.',
        placeholder: 'Token-ka bot Slack kaali'
      },
      SLACK_APP_TOKEN: {
        label: 'Token-ka app Slack',
        help: 'App-level token-ka Socket Mode-ka require-ti fudh.',
        placeholder: 'Token-ka app Slack kaali'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user ID-ota hay',
        help: 'Hinnay uusay. Slack user ID-ota comma separator.'
      },
      WHATSAPP_ENABLED: {
        help: 'Kabaaluu keessaa dabalateetti. Maalumaa isin argitan yoo miti malee haa jiru.',
        label: 'WhatsApp körpüsünü aktivləşdirin'
      },
      WHATSAPP_MODE: {
        label: 'Jirruu walitti dhufeera'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'WhatsApp fayyadamtoota gargaaru',
        help: 'Barbaachisaa. Lakkoofsa bilbilaa waliin walqabatee ama WhatsApp IDs.'
      },
      MATTERMOST_URL: {
        placeholder: 'https://mattermost.example.com',
        label: 'Seerfir URL'
      },
      MATTERMOST_TOKEN: {
        label: 'Boot token'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Yaaqeen yimman ID',
        help: 'Yaaqeen. Mattermost user ID comma-ay yiqi.'
      },
      MATRIX_HOMESERVER: {
        label: 'Gara server URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Yadda token'
      },
      MATRIX_USER_ID: {
        label: 'Boot istifadəçi ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Yaraşan Matrix istifadəçi ID-ləri',
        help: 'Təklif olunur. @istifadəçi:server formatında vergüllə ayrılmış istifadəçi ID-ləri.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal körpü URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'İşləyən signal-cli REST körpüsünün URL-i.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Telefon numarası',
        help: 'Sizin signal-cli körpünüzlə qeydiyyatdan keçmiş nömrə.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Yaraşan Signal istifadəçiləri',
        help: 'Təklif olunur. Vergüllə ayrılmış Signal identifikatorları.'
      }
    },
    advanced: count => `Daddossele (${count})`,
    clearField: key => `${key} saytuni`,
    enableAria: name => `${name} taamisse`,
    disableAria: name => `${name} taamah kal`,
    platformEnabled: name => `${name} taamissameh`,
    platformDisabled: name => `${name} taamâ kalisime`,
    setupSaved: name => `${name} massoyna dacrisimte`,
    keyCleared: key => `${key} bayisime`,
    setupUpdated: name => `${name} massoyna qusbusimte.`,
    failedUpdate: name => `${name} qusbusaanam maduudinne`,
    failedSave: name => `${name} dacrisaanam maduudinne`,
    failedClear: key => `${key} bayisaanam maduudinne`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks raawwatamu...',
    loading: 'Webhooks gurgurruu...',
    loadFailed: 'Webhooks gurgurruu hin dandeenye',
    hint: "Jalqaba kennamummaa receiver jiraachuu danda'a hot-reload ta'e. Kennamummaa baayyee dhufte hin qabne.",
    empty: 'Amma kennamummaa webhook hin jiru.',
    disabledTitle: 'Webhook receiver baayyee',
    disabledBody:
      'Webhooks platform gateway keenyaan qaba. Kana keessaa gargaaruuf dhufte HTTP qabachuuf; caanalota dhahaa kennamummaa Telegram, Discord, Slack, ama caanaloo biroo deebisuuf gargaaru.',
    enable: 'Webhooks gargaaru',
    enabling: 'Gargarratti...',
    enableRow: 'Gargaaru',
    disableRow: 'Baayyee',
    delete: 'Haddaa',
    deleting: 'Haddaa jiru...',
    deleted: 'Webhook haddaa',
    deleteTitle: 'Webhook haddaa',
    deleteDescPrefix: 'Kana daandii baayyee',
    deliverOnly: 'Afoota qabtena keli',
    createdTitle: 'Kufi samee.',
    createdSecretHint: 'Gufi hadda bewsa — halkan bira.',
    webhookUrl: 'URL webhoki',
    secretOnce: 'Gufi (halkan bira)',
    done: 'Haya',
    fieldName: 'Maqaa',
    fieldNamePlaceholder: 'misal github-push',
    fieldDescription: 'Ibsa',
    fieldDescriptionPlaceholder: 'Webhoki ma qaana (ixtiyaadi)',
    fieldEvents: 'Qaabe',
    fieldEventsPlaceholder: 'bira kufe, dakk gufi u haba',
    fieldSkills: 'Qudur',
    fieldSkillsPlaceholder: 'maqaale qudur (ixtiyaadi)',
    fieldDeliver: 'Qabto',
    fieldDeliverOnly: 'Afoota keli',
    fieldPrompt: 'Ergay',
    fieldPromptPlaceholder: 'Qixiyo erga u fudude (ixtiyaadi)',
    nameRequired: 'Maqaa ina maqaa',
    create: 'Samee',
    creating: 'Yime...',
    created: 'Yime',
    copy: 'Koppi',
    deliverOptions: {
      email: 'Imeel',
      github_comment: 'GitHub komento',
      log: 'Warqad',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    deleteDescSuffix: '. Bu geri qaytarıla bilməz.',
    newSubscription: 'Yeni abunəlik',
    restarting: 'Gateway yenidən başladılır...',
    restartNeeded:
      'Webhook-lar aktivdir, amma alıcı onlayn ola bilməsi üçün gateway-in yenidən başlanması hələ tələb olunur.',
    restartGateway: 'Gateway-i yenidən başladın',
    restartingGateway: 'Yenidən başladılır...',
    enabledRestarting: 'Webhook-lar aktivləşdirildi; gateway yenidən başladılır...',
    all: '(hamısı)',
    subscriptions: (count: number) => `Rukisso (${count})`,
    enabled: (name: string) => `Oggolime: "${name}"`,
    disabled: (name: string) => `Waassime: "${name}"`,
    deleteFailed: (name: string) => `"${name}" bayisaanam xiqe weyte`,
    toggleFailed: (name: string) => `"${name}" qusuboysaanam xiqe weyte`,
    restartFailed: (detail: string) => `Fanta qagitak qimbisaanam xiqe weyte${detail}`,
    createFailed: (detail: string) => `Ginsaanam xiqe weyte: ${detail}`
  },
  profiles: {
    search: 'Profilool ceeq...',
    loading: 'Profilool qimbisak...',
    newProfile: 'Qusba profil',
    allProfiles: 'Inkih profilool',
    showAllProfiles: 'Inkih profilool uybul',
    manageProfiles: 'Profilool mokal…',
    color: 'Boco…',
    autoColor: 'Otomaatik',
    noProfiles: 'Profilool magan.',
    selectPrompt: 'Profil dooro, isi caddo uybul.',
    refresh: 'Profilool qagis',
    refreshing: 'Profilool qagisak',
    default: 'asli',
    env: 'daar',
    defaultBadge: 'Asli',
    rename: 'Magaaq',
    renameMenu: 'Magaaq…',
    editSoul: 'SOUL.md tiriis…',
    copySetup: 'Deexo koppi',
    copying: 'Koppisak...',
    modelLabel: 'Moodul',
    skillsLabel: 'Xaaxinno',
    notSet: 'Ma la qaban',
    soulDesc: 'Bu profilka teegayta systemka iyo tilmaamaha persona.',
    soulOptional: 'ikhtiyaari',
    soulPlaceholderCloned: 'la noqday',
    soulPlaceholderEmpty: 'foon',
    unsavedChanges: 'Isbedelo aan la keydin',
    loadingSoul: 'SOUL.md daa u soo gelayaa...',
    emptySoul: 'SOUL.md foon — bilaab persona qora...',
    saving: 'Keydayaa...',
    saveSoul: 'SOUL.md keydiso',
    deleteTitle: 'Profilka tirtir?',
    deleteDescPrefix: "Kani waxaa baabbi'in doonaa",
    deleteDescMid: 'iyo tirtiirida',
    deleteDescSuffix: 'folderka. Kani laga noqon karo.',
    deleting: 'Tirtiraa...',
    createDesc: 'Profiloyinka waa OpenAmer maahmaahyo madaxban: config, xaaxinno, iyo SOUL.md kala duwan.',
    nameLabel: 'Magac',
    cloneFrom: 'Noqo ka',
    cloneFromNone: "Ma hin qaban (bo'o)",
    cloneFromDesc: "Konfig, xahamoyta, o SOUL.md ka akkaakkamu bu'u profil qaxxo.",
    cloneFromDefault: 'Ka default qaxxo',
    cloneFromDefaultDesc: 'Konfig, xahamoyta, o SOUL.md ka ke default profil qaxxo.',
    nameRequired: 'Maqas lazim yah.',
    creating: 'Yohin...',
    createAction: 'Profil yoh',
    renameTitle: 'Profil maqas bedel',
    renameDescPrefix: "Maqas bedel profil direktori o kulle wrapper script yakan bu'u",
    renameDescSuffix: '.',
    newNameLabel: 'Saga maqas',
    renaming: 'Maqas bedelin...',
    created: 'Profil yohin',
    renamed: 'Profil maqas bedelin',
    deleted: 'Profil hasin',
    setupCopied: 'Setup amr qaxxin',
    soulSaved: 'SOUL.md keydin',
    failedLoad: "Profilya so'o gelin yohin gelin",
    failedDelete: 'Profil hasin yohin gelin',
    failedCopy: 'Setup amr qaxxin yohin gelin',
    close: 'Profoolih xakko',
    nameHint: 'Haraf yarro, tiro, hisaabo, underscore. Haraf ama tiro yicci yahay.',
    title: 'Profoolih',
    failedLoadSoul: 'SOUL.md soocci bayyici',
    failedSaveSoul: 'SOUL.md keeddi bayyici',
    failedCreate: 'Profool yime bayyici',
    failedRename: 'Profool magac beddi bayyici',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} fan hig`,
    actionsFor: name => `${name} abnisso`,
    colorFor: name => `${name} bisi`,
    setColor: color => `${color} bisi door`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Ta porofaayilih isiisitêm amri / persona.
${mode} qimbô doorit dacrisuh, maro cab.`,
    invalidName: hint => `Migaq ma faxximta. ${hint}`
  },
  cron: {
    scheduleLabels: {
      daily: 'Kada yow',
      weekdays: 'Simal yowyo',
      weekly: 'Kada simal',
      monthly: 'Kada ayyo',
      hourly: "Kada sa'at",
      'every-15-minutes': 'Kada 15 daqiiqo',
      custom: "Doo'ita"
    },
    scheduleHints: {
      daily: "Kada yow sa'at 9:00 subax",
      weekdays: "Isnin ka jima'a ilaa sa'at 9:00 subax",
      weekly: "Kada Isnin sa'at 9:00 subax",
      monthly: "Kada ayyo yow kaddo sa'at 9:00 subax",
      hourly: "Kada sa'at gaba",
      'every-15-minutes': 'Kada 15 daqiiqo',
      custom: "Cron syntax ama af doo'ita"
    },
    days: {
      '0': 'Axad',
      '1': 'Isnin',
      '2': 'Talaado',
      '3': 'Arbaco',
      '4': 'Khamiis',
      '5': "Jima'a",
      '6': 'Sabti',
      '7': 'Axad'
    },
    topOfHour: "Kul saa'ati wori",
    newCron: 'Cron caddi',
    emptyDescNew: 'Cron ifraagih prompt-u yooki. OpenAmer yooki yahenna natiijah-u meeqa doonay.',
    emptyDescSearch: 'Faan raaciyo kaa foogaa.',
    emptyTitleNew: 'Hanu cron shaqo een',
    emptyTitleSearch: 'Maacin een',
    last: 'Dama:',
    next: 'Dambaya:',
    noRuns: 'Hanu orod een',
    manage: 'Maaree',
    showRuns: 'Orodih soo bandhig',
    hideRuns: 'Orodih qari',
    runHistory: 'Orod tarikh',
    actionsTitle: 'Cron shaqo falan',
    resume: 'Cron dib u billow',
    pause: 'Cron jooji',
    resumeTitle: 'Dib u billow',
    pauseTitle: 'Jooji',
    triggerNow: 'Gabaan yah',
    edit: 'Cron bedel',
    deleteTitle: 'Cron shaqo iska kaa?',
    deleteDescPrefix: 'Yaa iska kaa',
    deleteDescSuffix: "daa'iman. Gabaan wuu joogaa.",
    deleting: 'Iska kaa...',
    resumed: 'Cron dib u noqday',
    paused: 'Cron joogtay',
    triggered: 'Cron gabaan yahay',
    deleted: 'Cron iska kaa',
    created: 'Cron abuuray',
    updated: 'Cron cusboonaysiiyay',
    failedLoad: 'Cron shaqooyinka gelitaan waayay',
    failedUpdate: 'Cron shaqo cusboonaysiin waayay',
    failedTrigger: 'Cron shaqo gabaan u yeelitaan waayay',
    failedDelete: 'Cron shaqo iska kaa waayay',
    failedSave: 'Cron shaqo keyditaan waayay',
    editTitle: 'Cron shaqo bedel',
    createTitle: 'Cron shaqo cusub',
    editDesc:
      "Jadwalka, su'aasha, ama gaariga diyaaradda cusboonaysi. Bedelada wuu ku soo noqon doonaa daban horteeda.",
    createDesc: 'Prompti yimee automatic yi\'akko. Cron syntax aw "every 15 minutes" kaaka natural phrase yimee.',
    nameLabel: 'Maqa',
    namePlaceholder: 'Subax warqad',
    promptLabel: "Su'aal",
    promptPlaceholder: "Slack threads unread-an koo summarize yimee, email-koo top 5 yi'akko...",
    frequencyLabel: "Yaa'ak",
    deliverLabel: "Mi yi'akko",
    deliverNeedsHomeChannel: 'Home channel awali set yimee',
    modelLabel: 'Namuna',
    modelDefault: 'Default (dunida namuna)',
    customScheduleLabel: 'Schedule xusuusi',
    customPlaceholder: '0 9 * * * aw weekdays 9am',
    customHint: 'Cron expression, aw phrases kaaka "every hour" aw "weekdays at 9am".',
    optional: 'Ixtiyaari',
    promptRequired: "Su'aal waajib yahay.",
    promptScheduleRequired: "Su'aal oo schedule waajib yahay.",
    scheduleRequired: 'Schedule waajib yahay.',
    scriptOnlyEditHint: 'Script-only job (AI prompt ma jiro). Job id:',
    saveChanges: 'Badlaha keydiso',
    createAction: 'Cron abuur',
    tabs: {
      jobs: 'Hawlaha',
      blueprints: 'Tilmaamaha'
    },
    blueprints: {
      tab: 'Tilmaamaha',
      startFrom: 'Ka bilow',
      custom: 'Gaar ah',
      subtitle: 'Awtoomaasiyadaha diyaar ah',
      dialogDesc: 'Buuxi faahfaahinta oo isku diyaari',
      scheduleIt: 'Isku diyaari',
      scheduling: 'Isku diyaaraya...',
      scheduled: 'Tilmaamuhu waa la isku diyaariyay',
      loading: 'Tilmaamaha laga soo gelayaa...',
      failedLoad: 'Tilmaamaha laga soo gelay waa khasaaray',
      emptyTitle: 'Tilmaamo kama jiro',
      emptyDesc: 'Tilmaamo awtoomaasiyad ah kama jiro backend-kan.'
    },
    states: {
      enabled: 'fidda',
      scheduled: 'waqtay',
      running: 'orrota',
      paused: 'kabatay',
      disabled: 'fiddan',
      error: 'khatay',
      completed: 'furan'
    },
    deliveryLabels: {
      local: 'Yihi desktop',
      email: 'Imeel',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    close: 'Cron xakko',
    title: 'Waqtih qaban hawl',
    search: 'Cron jabih raac...',
    loading: 'Cron jabih soocci...',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ayro ${value}`,
    everyDayAt: time => `Kulli ayro ${time} saaqatal`,
    weekdaysAt: time => `Taamah ayroora ${time}-l`,
    everyDayOfWeekAt: (day, time) => `Kulli ${day} ${time}-l`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kulli alsa ${dayOfMonth} ayroh ${time}-l`,
    everyHourAt: minute => `Kulli saaqata :${minute}-l`,
    actionsFor: title => `${title}-h abnisso`,
    runOk: 'Eey',
    runFailed: 'Malfe'
  },
  artifacts: {
    search: 'Raadi sanduuqaha...',
    refresh: 'Cusboonaysii sanduuqaha',
    refreshing: 'Cusboonaysaya sanduuqaha',
    indexing: 'Sanduqaha kala saaraynaya seshanka dambe',
    tabAll: 'Dhammaan',
    tabImages: 'Sawirrada',
    tabFiles: 'Fayallo',
    tabLinks: 'Laankak',
    noArtifactsTitle: 'Artefak kahan yihin',
    noArtifactsDesc: 'Sawiro fayallooyta sesiyoonak yiiccihin kaan yagah',
    failedLoad: 'Artefak yiiccih kahan',
    openFailed: 'Fur kahan',
    itemsImage: 'sawiro',
    itemsLink: 'laankak',
    itemsFile: 'fayallo',
    itemsGeneric: 'ayyo',
    zero: '0',
    colTitleLink: 'Laankak saaxo',
    colTitleFile: 'Maqa',
    colTitleDefault: 'Saaxo / maqa',
    colLocationLink: 'URL',
    colLocationFile: 'Marga',
    colLocationDefault: 'Meeca',
    colSession: 'Sesiyo',
    kindImage: 'sawir',
    kindFile: 'fayal',
    kindLink: 'laanki',
    chat: 'Caak',
    copyUrl: 'URL kobi',
    copyPath: 'Mara kobi',
    rangeOf: (start, end, total) => `${start}-${end} ${total} fan`,
    goToPage: (itemLabel, page) => `${itemLabel} ${page} gal fan gex`
  },
  sidebar: {
    nav: {
      'new-session': 'Jilsa adis',
      skills: 'Awood',
      messaging: 'Warqad dhig',
      artifacts: 'Hantita'
    },
    searchAria: 'Jilsa raadi',
    searchPlaceholder: 'Jilsa raadi…',
    clearSearch: 'Raadi furi',
    results: 'Natiijo',
    pinned: 'Xidhi',
    sessions: 'Jilsa',
    cronJobs: 'Cron shaqo',
    groupAriaGrouped: 'Jilsa liiska halka ah muuji',
    groupAriaUngrouped: 'Jilsa shaqo meelaha kala xidhi',
    showProjects: 'Mashruuca muuji',
    showSessions: 'Jilsa muuji',
    groupTitleGrouped: 'Jilsa kala soo saar',
    groupTitleUngrouped: 'Taama baxal butta',
    allPinned: 'Amat tanim inkih qidirsimeh tan. Xawaara qidiruk, dakik xawaarootal taybulamkeh.',
    shiftClickHint: 'Shift-click xawaara qidiruh',
    noWorkspace: 'Taama baxa mali',
    noProject: 'Taama mali',
    projectEmpty: 'Sesiyoon mali',
    noSessions: 'Sesiyoon mali',
    projects: {
      sectionLabel: 'Taamoomi',
      newButton: 'Qusba taama',
      createTitle: 'Qusba taama',
      createDesc: 'Taama baxah maggo, faldar osis.',
      renameTitle: 'Taama maggo qusubis',
      addFolderTitle: 'Faldar osis',
      namePlaceholder: 'Malato: Skunkworks',
      foldersLabel: 'Faldaroota',
      ideaLabel: 'Fikira',
      ideaPlaceholder: 'Taama maca xagta? (IDEA.md adda yaymozgile)',
      ideaGenerate: 'Fikira gin',
      ideaGenerating: 'Ginamme…',
      ideaShuffle: 'Templatoota mixe',
      noFolders: 'Foldaasih kahan yahin.',
      addFolder: 'Foldaasih yah',
      primaryBadge: 'awwala',
      removeFolder: 'Kicin',
      create: 'Yah',
      menu: 'Projeckih gabaanih',
      menuRename: 'Magaca kala bedel',
      menuAppearance: 'Mare',
      noColor: 'Midhih kahan',
      menuAddFolder: 'Foldaasih yah',
      menuSetActive: 'Ficil yah',
      menuDelete: 'Kicin',
      reveal: 'Foldaasih keessoo mare',
      copyPath: 'Mara kopicci',
      removeFromSidebar: 'Barri kaa ka qaban',
      createFailed: 'Projeck yahin ma yahin',
      staleBackend:
        'OpenAmer backend kaa gabaan yah projeckih yahin — backend kaa kan desktop app kaa ka horree (Settings → Updates → Backend).',
      deleteConfirm: 'Yaan OpenAmer kaa projeck kaa kayyis kicin. Fayiliih, git reposih, worktreeh kahan yihin.',
      startWork: 'Worktree ciddi',
      newWorktreeTitle: 'Worktree ciddi',
      newWorktreeDesc: 'Yakanih worktree-ka branch-ka magacaabi.',
      branchPlaceholder: 'tusaale: feature-yo',
      baseBranchPlaceholder: 'Branch-yo raadi…',
      baseBranchNone: 'Branch-yo la helin',
      startWorkFailed: 'Worktree sameyn karin',
      convertBranch: 'Branch mid bedel…',
      convertBranchTitle: 'Branch mid bedel',
      convertBranchDesc: 'Branch-yo la furay fur, ama worktree samee branch xor ah.',
      convertBranchPlaceholder: 'Branch-yo raadi…',
      convertBranchInstead: 'Branch jira bedel',
      branchOpenExisting: 'fur',
      branchSwitchHome: 'guri bedel',
      branchCreateWorktree: 'worktree cusub',
      branchesLoading: 'Branch-yo soo dejin…',
      noBranches: 'Branch-yo la helin',
      removeWorktree: 'Worktree ka saar',
      removeWorktreeFailed: 'Worktree ka saarin karin (bedeladoon aan la commit-gelin?)',
      removeWorktreeConfirm:
        'Git-ka ka saar (worktree directory-ka waa laga saarayaa; branch-ka wuu joogaa), ama fagaare lane-ka sidebar-ka ka daaweeyo worktree-ka disk-ka ugu daawo.',
      removeWorktreeDirty:
        'Worktree-kan waxaa jira bedeladoon aan la commit-gelin. Ku saar awood (bedeladoona waa laga saarayaa), ama fagaare lane-ka daawee worktree-ka disk-ka ugu daawo.',
      forceRemove: 'Awood ku saar',
      back: 'Hedh hantoo',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} fak`,
      reorder: label => `${label} qagitak caddoysa`,
      toggle: label => `${label} daffeynitte milaag`
    },
    row: {
      backgroundRunning: 'Dabaloo kaa teesso',
      renamed: 'Magaci la beddelay',
      renameFailed: 'Magaci beddelka khaasay',
      renameTitle: 'Kulan magaci beddel',
      renameDesc: 'Kan kulan magac yaad yaab leh sii. Coro u taga ee la tirtiro.',
      untitledPlaceholder: "Magaci la'aan kulan",
      ageNow: 'Halkan',
      ageDay: 'K',
      ageHour: 'S',
      ageMin: 'D',
      pin: 'Boda',
      unpin: 'Boda ma tir',
      copyId: 'ID naqli',
      export: 'Bale',
      branchFrom: 'Laan',
      rename: 'Maqaa beddel',
      archive: 'Fuud',
      newWindow: 'Fur furdha cusub',
      hideTabBar: 'Bar tab qarsoon',
      openInNewTab: 'Fur tab cusub',
      openInSplit: 'Fur ku kala qayb',
      copyIdFailed: 'ID kultiim lama naqlin karin',
      sessionActions: 'Horo kultiim',
      sessionRunning: 'Kultiim wada',
      needsInput: 'Wadartaada ku baahan tahay',
      waitingForAnswer: 'Jawaabtaada u suqeeysan',
      finishedUnread: 'Xumur — lama akhriyay',
      actionsFor: title => `${title} abtooti`,
      handoffOrigin: platform => `${platform} kabuk ware`,
      ownedByProfile: profile => `Ceelo: ${profile}`,
      untitledChat: id => `Walal ${id}`
    },
    dateDivider: {
      today: 'Kenan ka hor',
      yesterday: 'Kah',
      thisWeek: 'Siman ka hor',
      lastWeek: 'Siman ka hore',
      thisMonth: 'Bil ka hor'
    },
    loading: 'Waa la soo rarayaa…',
    loadMore: 'Soo rar kale',
    noMatch: query => `“${query}” luk walta fokkaaqo ma yan.`,
    newSessionIn: label => `${label} addat qusba daffeyna`,
    showMoreIn: (count, label) => `${count} dabal ${label} addal aybul.`,
    loadCount: step => `${step} daga oobis`
  },
  composer: {
    message: 'Warqad',
    placeholderStarting: 'OpenAmer furaya...',
    placeholderReconnecting: 'OpenAmer ku celcelaya…',
    placeholderFollowUp: 'Dib u dir',
    startVoice: 'Codka kulan bilow',
    lookupLoading: 'Doonayo…',
    lookupNoMatches: 'Ma fakkeen.',
    lookupTry: 'Fakir',
    lookupOr: 'aw',
    commonCommands: 'Wali amarro',
    hotkeys: 'Xaqiijji kala',
    helpFooter: "Baxa buuxa furtaa · backspace kaa'isa",
    commandDescs: {
      '/help': 'Amarro buuxa + xaqiijji kala',
      '/clear': 'Jalsa ciddi bilow',
      '/resume': 'Jalsa hore soo noqo',
      '/details': 'Nidaamka faahfaahinta dhexdaalo',
      '/copy': 'Doorashada ama warqadda ka dambeysa ka koobi',
      '/quit': 'Openamer ka bax'
    },
    hotkeyDescs: {
      'composer.mention': 'Talo file-yo, folder-yo, url-yo, git',
      'composer.slash': 'Slash amarro palette',
      'composer.help': 'Caawimaad danbe (tirtir ka saar)',
      'composer.sendNewline': 'Dir · Shift+Enter sida cusub',
      'composer.sendQueued': 'Dibadeedka hore u dir',
      'keybinds.openPanel': 'Dhammaan xaqiijji kala',
      'composer.cancel': 'Xir popover · jooji run',
      'composer.history': 'yahakko popover / tarikih'
    },
    queueMessage: 'Waari sira geli',
    steer: 'Amma dhaqsiisu laayi',
    stop: 'Dhiisi',
    send: 'Dirri',
    speaking: 'Dubbisu',
    transcribing: 'Ketisi',
    thinking: 'Hundumsi',
    muted: 'Ogum',
    listening: 'Dhageysi',
    muteMic: 'Mikirofoon ogumi',
    unmuteMic: 'Mikirofoon furri',
    stopListening: 'Dhageysi dhiisi fi dirri',
    stopShort: 'Dhiisi',
    endConversation: 'Af dubbisuu dhiisi',
    endShort: 'Xaqiiji',
    stopDictation: 'Ketisi dhiisi',
    transcribingDictation: 'Qoraa ketisi',
    voiceDictation: 'Af ketisi',
    speakReplies: 'Deebioota akhrisi gargaara',
    stopSpeakingReplies: 'Deebioota akhrisi gargaara dhiisi',
    attachUrlTitle: 'URL kaydi',
    attachUrlDesc: 'OpenAmer sahifa soo deji doonaa, kana waliigii ugu dar doonaa.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL-ka buuxda geli, tusaale:',
    attach: 'Kaydi',
    attachmentOnly: 'Kaydiga kaliya ee jeeryada',
    emptyTurn: 'Jeer aan waxba lehayn',
    editingInComposer: 'Composer-ku wax ka beddelayaa',
    editingQueuedInComposer: 'Composer-ku jeerka sugaya wax ka beddelayaa',
    queueEdit: 'Beddel',
    queueSendNext: 'Dambena',
    queueSend: 'Dir',
    queueDelete: 'Tirtir',
    queueResume: 'Dib u billow',
    queueResumeTip: 'Joojin waa la joojiyey — dib u billow diridda jeeryada sugaya',
    queueStuckTitle: 'Fariinta sugaya aan loo dirin',
    queueStuckBody:
      'Jeer sugaya ayaa isku dayay in loo diro, waana dhibaateeyey. Weli waa sugaya — isku day mar kale in la diro.',
    previewUnavailable: 'Muujin ma ahan',
    dictating: 'Dikteeshan',
    snippets: {
      codeReview: {
        label: 'Koodo owwi',
        description: 'Regressiyon, kaa hin qaban, test hin argamu owwi',
        text: 'Buug, regressiyon, test hin argamu owwi'
      },
      implementationPlan: {
        label: 'Hawlo qaban',
        description: 'Koodo hin qabatan hawlo owwi',
        text: 'Koodo hin qabatan hawlo qaban'
      },
      explainThis: {
        label: 'Yaa ifa',
        description: 'Koodo ifa, faayilo keessa jira',
        text: 'Yaa ifa, faayilo keessa jira'
      }
    },
    files: 'Faylawa…',
    folder: 'Guddo…',
    images: 'Suuro…',
    pasteImage: 'Suura maxxaf',
    url: 'Liink…',
    promptSnippets: 'Qaanso faylawa…',
    tipPre: 'Qaabbo: barax',
    tipPost: 'faylawa gudbeen ku dheeraa.',
    snippetsTitle: 'Qaanso faylawa',
    snippetsDesc: 'Qabxii qaabxis buuloof, qaallena safka aye.',
    dropFiles: 'Faylawa hiigto, ku lifto',
    dropSession: 'Hiigto, chatka kana liink garee.',
    preparingAudio: 'Odiya furayta',
    speakingResponse: 'Jawab yabiyta',
    readingAloud: 'Korayta',
    themeSuggestions: 'Desktop tema fursitay',
    noMatchingThemes: 'Tema maqan yihin.',
    themeTryPre: 'Furay',
    themeTryPost: '.',
    attachLabel: 'Gebay',
    wakingProfile: profile => `${profile} ugsa…`,
    newSessionPlaceholders: [
      'Maca xissak nan?',
      'OpenAmer abto uy',
      'Maca cubbitak sugta?',
      'Koo faxximtam baxxaqis',
      'Maca abnaa?',
      'Macaay essera',
      'Maqsudul qimbis'
    ],
    followUpPlaceholders: [
      'Kataysa farmo rub',
      'Daga oyti ossot',
      'Essenta baxxaqis',
      'Tohuk lakal maca?',
      'Duma gex',
      'Daga naharat gex',
      'Massoysa hinnay diggoys'
    ],
    queued: count => `${count} Saffal yan`,
    queuedPaused: count => `${count} Saffal yan — solteh`,
    attachments: count => `${count} Xayyo${count === 1 ? '' : 's'}`,
    previewLabel: label => `Naharsi mabal ${label}`,
    couldNotPreview: label => `${label} naharsi mabal mabahinna`,
    removeAttachment: label => `${label} bayis`,
    promptLab: {
      title: 'Dabta bira',
      description: 'Bar, ku mowdufo u baan, wala dabtooyinkaaga keydi.',
      searchPlaceholder: 'Dabtooyinka bar',
      saved: 'Dabtooyinka la keydiyay',
      savedEmpty: 'Dabtooyin la keydiyay ma jiraan',
      topicsTitle: 'Mowdufo',
      showLess: 'Wax yar ka dibiya',
      showMore: 'Wax ka badan ka dibiya',
      filterAll: 'Waa',
      filterCore: 'OpenAmer',
      filterOwn: 'Kheygani',
      empty: 'Dabti midna ma jiraan',
      emptyHint: 'Mowdu kale qor wala raadiinta saar.',
      newPrompt: 'Dabti cusub',
      newPromptTitle: 'Cinwaan',
      newPromptBody: 'Qoraalka dabti ee [meelo madbacan]',
      savePrompt: 'Dabti keydi',
      cancelPrompt: 'Jooji',
      bookmark: 'Dabti calaamadi',
      unsavePrompt: 'Calaamada dabti ka saar',
      removePrompt: 'Dabti tir',
      suggestedByCore: 'OpenAmer ayaa soo jeediyay',
      createdByYou: 'Adiga ayaa abuuray',
      insertHint: 'Dabti la gujiyay ayaa loo geliyaa qorayaasha',
      topics: {
        analyze: 'Falanqee',
        ask: 'Waga',
        assist: 'Filla',
        followUp: 'Dhaqaa',
        code: 'Kood',
        create: 'Samee',
        edit: 'Gul',
        learn: 'Baro',
        optimize: 'Hag',
        personalize: 'Fofor',
        prepare: 'Diyaad',
        troubleshoot: 'Filla oga'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Wix filla AI-kan iyo filla gacliga ah [purpose] ku: qof, qab, iyo ka filla method-ka ah case kasta.',
          title: 'Wix AI-kan iyo filla gacliga ah'
        },
        'compare-options': {
          body: 'Wix [Option A] iyo [Option B] [project] ku qof iyo qab, ku qara criteria-ka ah, kadibna ka soo jeedi mid mid ah sababta.',
          title: 'Wix A iyo B'
        },
        'compare-history': {
          body: 'Wix [projects or approaches] [time range] ku qara, kadibna ka soo qaado casharka hadda jira.',
          title: 'Wix qara hore'
        },
        'summarize-differences': {
          body: 'Ku soo koobee farqiga ugu muhiimka ah ee [tool 1] iyo [tool 2] [use case] ku, miis: awood, qiimaha, ku shaqaal, khatar.',
          title: 'Ku soo koobee farqiga tool-ka'
        },
        'root-cause': {
          body: 'Wix [symptom] oo kala saaro sababta asalka ah iyo cawaaqibka. Hypothesis kasta ku magacaw hubin la sheegi karo inuu been sheegiyo.',
          title: 'Kala saaro sababta iyo calaamadaha'
        },
        'measure-claim': {
          body: 'Waxaan sheegay [claim]. Qeex cabbirka saxda ah ee ka dhigi doona inuu xaqiijiyo ama been sheegiyo, kadibna fuli oo sheeg tirada.',
          title: 'Cabbir ka dhig claim'
        },
        'clarify-scope': {
          body: "Ka hor [task] fuli, i weydii su'aalo shan oo jawaabtooda ugu badan la beddelayo qaab dhismeedka.",
          title: 'Caddayn ka hor dhisidda'
        },
        'challenge-assumptions': {
          body: 'Kani plan [area] gaba’u mada’u hunda qaba’u. Gaba’u mada’u hunda qaba’u, qaba’u mada’u hunda qaba’u.',
          title: 'Hiddan mada’u qaba’u'
        },
        'whats-missing': {
          body: '[goal] tammaachitay hunda qaba’u? Evidence, tests, docs, error handling gaba’u mada’u hunda qaba’u.',
          title: 'Maay qaba’u'
        },
        'decision-record': {
          body: '[decision] gaba’u mada’u: context, options, choice, consequences, reverse mada’u.',
          title: 'Decision record qaba’u'
        },
        'second-opinion': {
          body: '[plan or code] skeptical reviewer ta’u. Maay qaba’u, maay qaba’u?',
          title: 'Luba’u mada’u'
        },
        'plan-my-day': {
          body: 'Project-i open work impact-i qaba’u, har’a qaba’u sadi mada’u, reason qaba’u.',
          title: 'Guyyayi plan qaba’u'
        },
        'summarize-thread': {
          body: 'Kani conversation summarize qaba’u: decisions, open questions, next steps. 150 words-i gaba’u.',
          title: 'Thread summarize qaba’u'
        },
        'draft-reply': {
          body: '[message] reply qaba’u: short, factual, no filler. Maay qaba’u?',
          title: 'Reply draft qaba’u'
        },
        checklist: {
          body: '[goal] ordered checklist qaba’u, verification step qaba’u, evidence qaba’u.',
          title: 'Checklist qaba’u'
        },
        'meeting-notes': {
          body: 'Notes action items qaba’u, owner, next step, undecided mada’u.',
          title: 'Notes action qaba’u'
        },
        'resume-work': {
          body: 'Project-i current state qaba’u, maay qaba’u, maay verified, next step.',
          title: 'Stopped qaba’u resume qaba’u'
        },
        'find-open-todos': {
          body: 'Project-i TODO, FIXME, half-finished code paths search qaba’u, risk rank qaba’u.',
          title: 'Open ends qaba’u'
        },
        'recap-session': {
          body: '[topic] last session recap qaba’u: disk change, claimed, proof qaba’u.',
          title: 'Last session recap qaba’u'
        },
        'catch-up-changes': {
          body: 'Repo-i [date or commit] change qaba’u, behaviour changes, refactors, formatting separate qaba’u.',
          title: 'Bedelamo gabaay'
        },
        'restore-context': {
          body: 'Repo itti notes-kaatni [task] gabaay context-koo dabu: maay gabaay, akkamit teseet gabaay, itti gabaay dabu.',
          title: 'Context-koo dabu'
        },
        'code-review': {
          body: 'Bedelamo gabaay regressions, dropped edge cases itti missing tests-kaatni review gabaay. Findings-kaatni severity, file itti line-kaatni report gabaay.',
          title: 'Koodi dibbiir'
        },
        'implementation-plan': {
          body: 'Code-kaatni bedelamo gabaay short implementation plan qora: files, bedelamo order, risks, itti step-kaatni akkamit verify gabaay.',
          title: 'Tammin qadim'
        },
        'explain-this': {
          body: 'Kani akkamit gabaay explain gabaay itti key files-kaatni point gabaay: entry point, data flow, itti non-obvious part.',
          title: 'Code-kaatni explain gabaay'
        },
        'write-tests': {
          body: 'Bedelamo missing tests-kaatni qora, fix-kaatni gabaay gabaay fail gabaay teseet-kaatni itti. Run gabaay itti output-kaatni show gabaay.',
          title: 'Missing tests-kaatni qora'
        },
        'find-bug': {
          body: '[symptom] maay gabaay find gabaay. Hypothesis-kaatni tana-tana form gabaay, measurement-kaatni prove itti kill gabaay, itti code-kaatni bedelamo.',
          title: 'Bug-kaatni find gabaay'
        },
        'tighten-diff': {
          body: 'Bedelamo-kaatni smallest diff-kaatni reduce gabaay problem-kaatni solve gabaay. Maay leave out gabaay itti maay gabaay list gabaay.',
          title: 'Diff-kaatni small dabu'
        },
        'scaffold-feature': {
          body: '[feature] end to end scaffold gabaay: data model, entry point, tests itti docs. Create gabaay file-kaatni hunda name gabaay.',
          title: 'Feature scaffold gabaay'
        },
        'write-readme': {
          body: 'Project-kaatni README qora: maay gabaay, akkamit run gabaay, akkamit verify gabaay, itti known limits.',
          title: 'README qora'
        },
        'api-endpoint': {
          body: '[resource] endpoint add gabaay: route, validation, error cases itti case-kaatni teseet. Existing patterns-kaatni follow gabaay.',
          title: 'Endpoint add gabaay'
        },
        'ui-component': {
          body: '[component] existing primitives-kaatni build gabaay: loading, empty, error itti full states, plus keyboard access.',
          title: 'UI component build gabaay'
        },
        'sample-data': {
          body: '[entity] realistic sample data generate gabaay: 20 rows edge cases-kaatni UI survive gabaay expose gabaay.',
          title: 'Sample data generate gabaay'
        },
        'rename-across': {
          body: 'Bara [old name] ka [new name] kalloo bini, kashaa, doks, konfig. Bari liistii ka hor ka beddel.',
          title: 'Bara guud ahaan koodhka.'
        },
        'extract-function': {
          body: 'Ka soo saar [block] hawl magac leh oo kashaa. Ilaali habdhaqanka isku mid ah, sheeg sababta magaca saxda.',
          title: 'Ka soo saar hawl.'
        },
        'migrate-api': {
          body: 'Ku wareeji [call site] [new API]. Liis garee farqiga habdhaqanka, kashaa.',
          title: 'Ku wareeji API-ga cusub.'
        },
        'update-deps': {
          body: 'Casriye [dependency] nooca ugu dambeeya, socodsii hubinta, soo sheeg waxa jebiyay dif.',
          title: 'Casriye ku tiirsanaanta.'
        },
        'format-pass': {
          body: 'Socodsii qaabeynta [path] sida beddelka gaarka ah, caddee dif-ga kaliya qaabeyn.',
          title: 'Guud ahaan qaabeyn.'
        },
        'tour-codebase': {
          body: 'Ku soo bandhig safar akhris ah: shan faylka ugu muhiimsan, hal jumlad midkiiba.',
          title: 'Ku soo bandhig koodhka.'
        },
        'teach-concept': {
          body: 'Baro [concept] laga bilaabo [related thing], hal tusaale shaqeynaya, hal khiyaano.',
          title: 'Baro fikradda.'
        },
        'trace-dataflow': {
          body: 'Raadi [value] laga bilaabo galo ilaa kayd, magacaa faylka iyo hawsha.',
          title: 'Raadi socodka xogta.'
        },
        'quiz-me': {
          body: "Ku tijaabi [topic] shan su'aal oo sii adag, sharax kuwa aan fahmin.",
          title: 'Tijaabi.'
        },
        'reading-list': {
          body: 'Liiska akhriska gaaban ee [topic]: ilaha ugu muhiimsan, waxa uu ka jawaabaa, waxa aan ka jawaabin.',
          title: 'Samee liiska akhriska.'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] oo magacaabi saddexda kharash ee ugu sareeya, waxba ha beddelin ilaa cabbirka la soo celiyo.',
          title: 'Profile wadada kulul.'
        },
        'reduce-tokens': {
          body: 'Ka dhigo kharashka token-ka [prompt or request] 50%, muujiso ka hor iyo ka dib.',
          title: 'Yaree kharashka token-ka.'
        },
        'cache-plan': {
          body: "Naqshadeyso kaydka [call]: furaha, baabi'inta, khatarta daacadnimo, kashaa muujinaya in akhris daacadnimo aan dhicin.",
          title: 'Cache yoo dar'
        },
        'query-tuning': {
          body: '[query] dheere soof, plan ka fudude henna baa dubbata. Plan ma beddele, hikkaa baa ka fudude, higu.',
          title: 'Query ka tune qab'
        },
        'bundle-size': {
          body: 'Wixxige [bundle] [size] dheere yoo ma kah. Behayi ma beddelto, eele. [size] farq ka soof.',
          title: 'Bundle ka fudude'
        },
        'set-tone': {
          body: 'Heddan ka, [tone, e.g. blunt and short] deega ka fudude. Code ta commit ta Inglish ka eele.',
          title: 'Tone ka saq'
        },
        'set-format': {
          body: 'Deega ka resul ta fudude henna, higu taale gollin gollin. Fudude ma eele, gollin gollin ma eele.',
          title: 'Deega format ka saq'
        },
        'define-boundaries': {
          body: 'Heddan ta, yaadde: [do this] hunda, [do that] ma eele. Higu ta henna, ka fudude.',
          title: 'Qabta ta qabta ma qabta qab'
        },
        'remember-context': {
          body: 'Heddan context ta dheere ka saq: [fact]. Kale ta kule, higu ka fudude, ma saq.',
          title: 'Heddan context yaadde'
        },
        'explain-my-style': {
          body: 'Fudude ta ma, fool ta ma higu taale gollin gollin qab. Henna, ma kah ma beddelayo hikkaa ka fudude.',
          title: 'Fool ta ma fude'
        },
        'release-checklist': {
          body: 'Release checklist ka [version] ta qab: ma soofantay, ma sooray, ma baqiday, rollback trigger ta.',
          title: 'Tamqise caylis'
        },
        'migration-plan': {
          body: 'Migration plan ka [change] ta qab: tarkibta, ma higu taale soofantay, henna gollin gollin ma soofantay.',
          title: 'Guddu qadim'
        },
        'test-plan': {
          body: 'Test plan ka [feature] ta qab: case ta ma qof qab, test tokkon tokkon, henna ma fudude.',
          title: 'Mokor qadim'
        },
        'risk-register': {
          body: 'Risk ta [plan] ta qab: sootu ta, asar ta, henna ma qabbaqabe signal ta.',
          title: 'Bala caylis'
        },
        'rollback-plan': {
          body: 'Rollback plan ka [change] ta qab: tarkibta henna dubbata, data ma laalin, henna rollback ka soofantay.',
          title: 'Gacissi qadim'
        },
        'debug-repro': {
          body: 'Samee soo saarista ugu yar ee [bug] oo muujiso inay fashilanto. Hagaajin ka hor inta aan la hubin.',
          title: 'Samee soo saarista'
        },
        'read-stacktrace': {
          body: 'Akhriso raadka xidhka, magacaaw qaabka ugu horreeya ee naga tirsan, oo sheeg xaaladda koodhka wakhtigaas.',
          title: 'Akhriso raadka xidhka'
        },
        'flaky-test': {
          body: 'Ogow sababta [test] uu u yahay mid aan degganayn: ma yahay wakhtiga, xaaladda wadaagta ama deegaanka? Warbixi caddeynta, ka dibna hagaaji sababta.',
          title: 'Maamul tijaabo aan degganayn'
        },
        'env-diff': {
          body: 'Isbarbardhig deegaanka halka [thing] uu shaqeeyo iyo kan uu fashilmo: noocyada, waddooyinka, doorsoomayaasha deegaanka, oggolaanshaha.',
          title: 'Isbarbardhig deegaanada'
        },
        'recover-state': {
          body: "Xaaladdan waa burburay: [symptom]. Go'aanso waxa weli sax ah, kaydi, ka dibna hagaaji hal tallaabo la xaqiijin karo mar kasta.",
          title: 'Soo celi xaalad burburay'
        }
      }
    }
  },
  statusStack: {
    agents: 'Aganto',
    running: 'Worri',
    stop: 'Dhiisi',
    dismiss: 'Kaali',
    coding: {
      title: 'Worri qaba',
      noBranch: 'Branchi hin jiru',
      detached: 'Kaa hin qaban',
      clean: 'Nadi',
      review: 'Owwi',
      close: 'Xakki',
      openChanges: 'Kaaloo furri',
      openFile: 'Fayl Fak',
      stage: 'Qeebis',
      unstage: 'Qeebisik Bax',
      stageAll: 'Inkih Qeebis',
      viewAsTree: 'Caxa inna Ilaal',
      viewAsList: 'Tirro inna Ilaal',
      revert: 'Cella',
      revertAll: 'Inkih Cella',
      revertConfirm: 'Ta faylil badalloota mokorros, kaadu koomit-tekke guddi fan wadir? Tama wadirim makki.',
      revertAllConfirm: 'Inkih badal mokorros, kaadu faylool koomit-tekke guddi fan wadir? Tama wadirim makki.',
      staged: 'Qeebise',
      noChanges: 'Badal mali',
      notRepo: 'Git repo hinna',
      noDiff: 'Diff mali',
      scopeUncommitted: 'Koomitim hinna',
      scopeBranch: 'Xaa',
      scopeLastTurn: 'Dumal foor',
      commit: 'Koomit',
      commitAndPush: 'Koomit & Sokkolis',
      generateCommitMessage: 'Fadit boka commit',
      stopGenerating: 'Fadit dheere',
      createPr: 'Samee PR',
      openPr: 'Fude PR',
      ghMissing: 'Install GitHub CLI (gh) dheena fudud in fude PR-yada',
      agentShip: 'Qeey OpenAmer in fude PR',
      agentShipPrompt:
        'Wixi chanqii ku sobo, boka conventional-commit kacal ku commit, branch push, pull request fude.',
      newBranch: 'Branch horre',
      worktrees: 'Worktree-yada',
      changed: count => `${count} beddelimeh`,
      ahead: count => `${count} foocal`,
      behind: count => `${count} gamadal`,
      commitPlaceholder: 'Fariin (⌘↵ si aad u dhameeyso)',
      branchOffFrom: base => `${base}-ak qusba baxsa`,
      switchTo: branch => `${branch} fan milaag`,
      switchFailed: branch => `${branch} fan milaagam maduudinna`
    },
    background: count => `${count} Lakal`,
    subagents: count => `${count} Gubi abniseyna${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taamoomi ${done}/${total}`,
    exit: code => `ew ${code}`
  },
  updates: {
    stages: {
      error: 'Maqasin qabaxay',
      idle: 'Ku soobo…',
      prepare: 'Ku soobo…',
      fetch: 'Soo giddin…',
      pull: 'Hadi…',
      pydeps: 'Xigfata…',
      update: 'OpenAmer soo cusub…',
      rebuild: 'Desktop app mar unin…',
      restart: 'OpenAmer mar u fudude…',
      done: 'Soo cusub wata',
      manual: 'Terminal keeha soo cusub',
      guiSkew: 'Desktop app soo cusub'
    },
    checking: 'Maqasin rakkay…',
    checkFailedTitle: 'Maqasin fakitin yekkin',
    tryAgain: 'Dabale fak',
    notAvailableTitle: 'Maqasin yelli',
    unsupportedMessage: 'OpenAmer-kan wersiyoni app-ka kadda maqasin yekkin.',
    connectionRetry: 'Xidhkaaga fak dabale.',
    latestBody: 'Wersiyoni ugu dambeysa waddayda.',
    latestBodyBackend: 'Backend-ka wersiyoni ugu dambeysa waddayaa.',
    allSetTitle: 'Kulul waxaa dhamaatay',
    availableTitle: 'Maqasin cusub jira',
    availableBody: 'OpenAmer wersiyon cusub diyaar garow.',
    availableTitleBackend: 'Backend maqasin jira',
    availableBodyBackend: 'Xidhiidhka OpenAmer backend wersiyon cusub diyaar garow.',
    availableBodyNoChangelog: 'Wersiyon cusub diyaar garow. Warbixin kama jiro install-kan.',
    updateNow: 'Hadda maqas',
    maybeLater: 'Ma dhacdo dibedda',
    manualTitle: 'Terminal-kaaga ka maqas',
    manualBody: 'OpenAmer command line-kaaga ka dhigtay, maqasinkana halkaas waddaan. Terminal-kaaga ku dar:',
    manualPickedUp: 'OpenAmer wersiyoni cusub mar kale markaad furto.',
    guiSkewTitle: 'Desktop app-ki yakan',
    guiSkewBody:
      'Backend-ki yakan, amma desktop app package-kan ma yakanin. OpenAmer desktop app-ki (AppImage / .deb / .rpm) yakan ama reinstall yakanu.',
    copy: 'Kopi',
    copied: 'Kopiyay',
    done: 'Fur',
    applyingBody:
      'OpenAmer updater-kan keessa window-kiisaa yakan, OpenAmer automatic yakan furay. Updating waxtaa OpenAmer-ki yakan furatin.',
    applyingBodyBackend:
      'Remote backend-ki update-ki yakan, restart yakan. OpenAmer automatic yakan reconnect yakan furay.',
    applyingClose: 'Window-kan update run waxtaa close yakan, OpenAmer keessatti reopen yakan.',
    errorTitle: 'Update ma furin',
    errorBody: 'Kalaatin — heesh ma bahin. Hikka try yakan.',
    notNow: 'Hikka ma',
    applyStatus: {
      preparing: 'Backend yakan…',
      pulling: 'Backend yakan…',
      restarting: 'Backend restart yakan update-ki load yakan…',
      notAvailable: 'Update backend-kan available ma.',
      failed: 'Backend update fail yakan.',
      noReturn: 'Backend online ma yakan. Update complete ma yakan — backend host check yakan.'
    },
    appErrors: {
      updateLocked:
        'Update abort yakan: OpenAmer window waye terminal openamer run yakan install-kan hold yakan. Close yakan retry yakan.',
      updateFailed: 'Update complete ma yakan. Kalaatin — heesh ma bahin. Hikka try yakan.'
    },
    moreChanges: count => `+ ${count} daga milaagu${count === 1 ? '' : 's'} edde anuk.`
  },
  install: {
    stageStates: {
      pending: 'Sugaya',
      running: 'Soo raa',
      succeeded: 'Hudde',
      skipped: 'Qarisii',
      failed: 'Guuri'
    },
    failedTitle: 'Dabaloo yicci',
    settingUpTitle: 'OpenAmer Agent kaa dabeessaa',
    finishingTitle: 'Kammeessaa',
    failedDesc:
      "Dabaloo addaa yicci. Windows ka, OpenAmer CLI ama desktop kaa jira yicci. OpenAmer kaa jira wahidda, deebi'ee yaalo. Faahfaahin hoo akka desktop log yaalo akka buuxa yaali.",
    activeDesc:
      'Yoo wahid dabaloo yoo. OpenAmer installer baaxayaal soo dejiyaa akka makiinak kaa dabeessaa. Dabaloo kaleessaa adda yoo baheessaa.',
    fetchingManifest: 'Installer manifest soo dejiyaa...',
    error: 'Khalad',
    hideOutput: 'Installer output qari',
    showOutput: 'Installer output agri',
    noOutput: 'Output jira.',
    cancelling: 'Baqayaa...',
    cancelInstall: 'Dabaloo baqi',
    transcriptSaved: 'Buuxa transcript keessatti keessiyey',
    copiedOutput: 'Kopeeyey!',
    copyOutput: 'Output kopee',
    reloadRetry: "Dabali'i deebi'ee yaalo",
    oneTimeTitle: 'OpenAmer waa in kati mar la soo rawoo.',
    installCommand: 'Ergaga soo raaw',
    copyCommand: 'Ergaga awwal',
    viewDocs: 'Dokumentigii soo raaw eeg',
    installTo: 'Waxa ku la ab xidin',
    retryAfterRun: 'Waxaan ku shaqeeyay -- dib u qor',
    setupChoiceTitle: 'OpenAmer Kombuyar qiiqis',
    setupChoiceDesc:
      'App-kan ku xir OpenAmer gateway aad hore u shaqeeyso, ama OpenAmer kombuyar-kan halkan ku qiiqis.',
    connectExistingTitle: 'Ku xir OpenAmer hore u jira',
    connectExistingShort: 'Ku xir midka hore u jira',
    connectExistingDesc:
      'Session token ama browser sign-in leh backend fog ah isticmaal. Qiiqistu halkan ma bilaabi do.',
    installLocalTitle: 'OpenAmer halkan ku qiiqis',
    installLocalDesc: 'OpenAmer soo daabac, Python environment-kiisa samee, backend-kana kombuyar-kan ku shaqee.',
    localStartUnavailable: 'Qiiqistu halkan ma furmi karin. OpenAmer Kombuyar dib u fur, dib u qor.',
    remoteSetupTitle: 'Ku xir OpenAmer hore u jira',
    remoteSetupDesc:
      'Gal URL-ka gateway-kaada. OpenAmer Kombuyar wuxuu ogaan doonaa haddii token ama browser sign-in u baahan yahay.',
    remoteUrlTitle: 'URL-ka gateway-ka',
    remoteUrlDesc: 'Isticmaal URL-ka asalka ah ee OpenAmer gateway-ka, oo ku dar https:// marka u fog yahay.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Waa ogaanaya authentication-ka gateway-ka...',
    probeError: 'Ma gaari karin OpenAmer gateway-kaas.',
    identityProvider: 'provider-kaaga aqoonsiga',
    authTitle: 'Aqoonsiga',
    authSignedIn: 'Browser sign-in waa la dhammeeyay.',
    connected: 'Kinni',
    signIn: 'Kimi',
    enterUrlFirst: 'Kille URL-ka sodda kimi.',
    signInIncomplete: 'Fanka kimi dargi, otentikasyon inahob.',
    tokenTitle: 'Fadhi tokena',
    tokenDesc: 'Afai kille .env fayla-ka fadhi tokena galgi.',
    pasteSessionToken: 'Fadhi tokena galgi',
    incompleteSignInTest: 'OAuth-gayeg kille-yi testi dargi, kimi.',
    incompleteTokenTest: 'Fadhi tokena kimi dargi, kille-yi testi.',
    testConnection: 'Kinni testi',
    applyRemote: 'Togga ka kinni-kulli.',
    backToSetup: 'Du',
    unsupportedDesc: platform =>
      `Naharsi qimbisiyyah isi-daffeyna ${platform} addat away hinnay tan. Amrih maskax fak kaadu gubal yan amri ab, tohuk lakal ta abnisso qagitak qimbis. Lakal yan qimbisiyyi ta qaada caban.`,
    authNeedsOauth: provider => `Ta culma gitah mokkor abtaak naharat ${provider} luk cul.`,
    signInWith: provider => `${provider} luk cul`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} luk xaginte.`,
    progress: (completed, total) => `${completed} ${total} qadamak duddu`,
    currentStage: stage => ` -- away: ${stage}`,
    lines: count => `${count} safa${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent kaa dabeessina',
    headerDesc: 'Model provider wali galchi akka hadhannaa yaali. Filannoo badhaan tokko click qaba.',
    preparingInstall: 'OpenAmer dabaloo kammeessaa. Yoo wahid jira, daqiiqaa tokko ka yoo baheessaa.',
    starting: 'OpenAmer kaa bilisaa…',
    lookingUpProviders: 'Adeegayaalihi raadiya...',
    collapse: 'Gudbi',
    otherProviders: 'Adeegayaalihi kale',
    haveApiKey: 'API key leeyahay',
    chooseLater: 'Dibadda adeegayaal waan dooran doonaa',
    recommended: 'Ku filan',
    connected: 'Xiriir la leh',
    featuredPitch: 'Is-diiwaangelin hal, 300+ mudello horumar leh — habka ku filan ee OpenAmer u gudbin',
    fireworksPitch: 'API mudello toos ah — Fireworks-ku haysta mudello horumar leh',
    openRouterPitch: 'Kiiro hal, boqolka mudello — default xooggan',
    apiKeyOptions: {
      fireworks: {
        short: 'API mudello toos ah',
        description: 'Heli toos ah mudellaha Fireworks AI u haysta.'
      },
      openrouter: {
        short: 'Kiiro hal, mudello badan',
        description: 'Boqolka mudello wata kiiro hal. Default wanaagsan installations cusub.'
      },
      openai: {
        short: 'Mudello GPT-clas ah',
        description: 'Heli toos ah mudello OpenAI.'
      },
      gemini: {
        short: 'Mudello Gemini',
        description: 'Heli toos ah mudello Google Gemini.'
      },
      xai: {
        short: 'Mudello Grok',
        description: 'Heli toos ah mudello xAI Grok.'
      },
      local: {
        short: 'nafta-urur',
        description: 'OpenAmer yoo local yoo nafta-urur OpenAI-yooba endpoint-kee (vLLM, llama.cpp, Ollama, etc) eessa'
      }
    },
    backToSignIn: 'Sign in-kee yoo',
    getKey: 'Key-kee soo',
    replaceCurrent: 'Halkan value-kee yoo',
    pasteApiKey: 'API key-kee yoo',
    localApiKeyPlaceholder: 'API key (optional — endpoint-kee yoo keessan)',
    couldNotSave: 'Credential-kee yoo',
    connecting: 'Yoo',
    update: 'Yoo',
    flowSubtitles: {
      pkce: 'Browser-kee yoo sign in-kee, halkan yoo',
      device_code: 'Browser-kee verification page-kee yoo — OpenAmer automatically yoo',
      external: 'Terminal-kee sign in-kee yoo, chat-kee yoo'
    },
    signInFailed: 'Sign-in failed. Again yoo',
    pickDifferentProvider: 'Provider different yoo',
    authorizeThere: 'OpenAmer yoo authorize yoo',
    copyAuthCode: 'Authorization code-kee copy yoo, below yoo',
    pasteAuthCode: 'Authorization code-kee yoo',
    reopenAuthPage: 'Authorization page-kee re-open yoo',
    reopenSignInPage: 'Sign-in page-kee re-open yoo',
    waitingAuthorize: 'Ooda-ka suq...',
    signedIn: 'Kinni',
    reopenVerification: 'Fanka kimi-kulli',
    copy: 'Copiya',
    defaultModel: 'Areti nama',
    freeTier: 'Bilto hilla',
    pro: 'Horre',
    free: 'Bilto',
    change: 'Bedel',
    startChatting: 'Bilow',
    startingSignIn: provider => `${provider} culma qimbisak...`,
    verifyingCode: provider => `Ku kood ${provider} luk asmassuk...`,
    connectedProvider: provider => `${provider} xaginte`,
    connectedPicking: provider => `${provider} xaginte. Qimbô moodel dooritak...`,
    signInWith: provider => `${provider} luk cul`,
    openedBrowser: provider => `${provider} ku interneet wagittal fakne.`,
    autoBrowser: provider =>
      `${provider} ku interneet wagittal fakne. Tohul OpenAmer idinih, tohuk lakal isih xagintam — koppi hinnay gabat haytam faxximta wayta.`,
    externalPending: provider =>
      `${provider} isi CLI gitaak cula. A amri amri culusiyyak gexis, tohuk lakal gac oo "Culeeh an" doorit:`,
    deviceCodeOpened: provider => `${provider} ku interneet wagittal fakne. A kood tohul culs:`,
    price: (input, output) => `Mtok kullih ${input} culma / ${output} awma`,
    docs: provider => `${provider} sanaditte`
  },
  modelPicker: {
    free: 'Fayya',
    freeTier: 'Fayya daraj',
    priceTitle: 'Galto / Bexo cena miliyon tokenih',
    wasPrice: 'yekke',
    title: 'Model bedel',
    current: 'Halkan:',
    unknown: '(maaluuma)',
    search: 'Providers iyo models door...',
    noModels: 'Model kuma helin.',
    addProvider: 'Provider dar',
    loadFailed: 'Models gelin karin',
    noAuthenticatedProviders: 'Authenticated provider kuma jirin.',
    proNeedsSubscription: 'Pro models OpenAmer subscription lahaanshii u baahan yihiin.',
    pro: 'Mihratle'
  },
  modelVisibility: {
    title: 'Modeelitte',
    search: 'Modeelitte cee',
    noAuthenticatedProviders: 'Xaqiijisime yaceen hin tan.',
    addProvider: 'Yacee osis…'
  },
  shell: {
    windowControls: 'Daafat maamusa',
    paneControls: 'Qayb maamusa',
    appControls: 'Tamriseyna maamusa',
    modelMenu: {
      search: 'Modeelitte cee',
      noModels: 'Modeelitte hin argitinnon',
      editModels: 'Modeelitte caagi…',
      refreshModels: 'Modeelitte uqbisi',
      fast: 'Sissik'
    },
    modelOptions: {
      noOptions: 'Ta modeelih dooroota hin tan',
      options: 'Dooroota',
      thinking: 'Fikri',
      fast: 'Sissik',
      effort: 'Qixi',
      minimal: 'Xiqqi',
      low: 'Gubi',
      medium: 'Giddi',
      high: 'Fayya',
      xhigh: 'Fayya dabal',
      max: 'Dudda',
      ultra: 'Dudda dabal',
      updateFailed: 'Model dooro cokkalti baxsime',
      fastFailed: 'Sissi cokkal cokkalti baxsime'
    },
    gatewayMenu: {
      gateway: 'Afgita',
      connected: 'Xakime',
      connecting: 'Xakimak',
      offline: 'Agla',
      inferenceReady: 'Fiddima xayi',
      inferenceNotReady: 'Fiddima xayi hinna',
      checkingInference: 'Fiddima yagurren',
      disconnected: 'Xakime waqte',
      openSystem: 'Sistem panel fakim',
      recentActivity: 'Madqaaqal qixi',
      viewAllLogs: 'Logoota inkih wagit →',
      messagingPlatforms: 'Xabar platformoota',
      connection: label => `Xagiyya: ${label}`
    },
    approvalMode: {
      title: 'Moomiyo caalih',
      manual: 'Gaban',
      manualDescription: 'Moomiyo faxxinta abtoota duma esser',
      smart: 'Aqli',
      smartDescription: 'Abtoota otomatikil cubultaay faxxak esser',
      off: 'Damma',
      offDescription: 'Moomiyo essero maleh exce',
      ariaLabel: mode => `Oggol gurrá: ${mode}`
    },
    statusbar: {
      unknown: 'Aysinna',
      restart: 'Irgi ugsa',
      update: 'Agay',
      updateInProgress: 'Agay abak suge',
      closeCommandCenter: 'Command Center cuf',
      openCommandCenter: 'Command Center fak',
      showTerminal: 'Terminal uybulluy',
      hideTerminal: 'Terminal qellisa',
      gateway: 'Af',
      gatewayReady: 'Uqbi',
      gatewayNeedsSetup: 'Setup faxxam',
      contextUsagePanel: {
        categories: {
          rules: 'Mangad',
          skills: 'Dudda',
          subagent_definitions: 'Subagent tafsere',
          system_prompt: 'Sistam kallaci',
          tool_definitions: 'Malko tafsere',
          conversation: 'Wada hadal',
          memory: 'Xusuus',
          mcp: 'MCP'
        },
        empty: 'Xaagu data wakalah matan',
        loading: 'Calla baxsim…',
        title: 'Xaagu yaymo',
        percentFull: percent => `${percent}% Duudume`,
        tokenSummary: (used, max) => `${used} / ${max} Qangor`
      },
      openContextUsage: 'Xaagu yaymo baxsim fak',
      session: 'Muddo',
      runtimeSessionElapsed: 'Yaymo muddo gexe',
      yoloOn: 'YOLO ayl — balaa mangad matak awqe. Dammaqul baxis. Shift+click baaxo gudduh yefsux.',
      yoloOff: 'YOLO daab — balaa mangad matak awqe dammaqul. Shift+click baaxo gudduh yefsux.',
      modelNone: 'Maga',
      noModel: 'Model maga',
      switchModel: 'Model badal',
      openModelPicker: 'Model dooro fak',
      modelPinned: 'Atu teetik qidne; qusub chat Qeebi default badal ta xaagu.',
      openCron: 'Cron fur',
      openWebhooks: 'Webhooks fur',
      starmap: 'Xusuus Grafik',
      openStarmap: 'Xusuus grafik fur',
      turnRunning: 'Wadda',
      currentTurnElapsed: 'Waqti dhacay',
      contextUsage: 'Maahmaah isticmaal',
      gatewayChecking: 'hubbinaya',
      gatewayConnecting: 'xiriirinaya',
      gatewayRestarting: 'dib u billowdaya…',
      closeAgents: 'Agents xidhi',
      openAgents: 'Agents fur',
      gatewayOffline: 'Kaban',
      gatewayTitle: 'OpenAmer fikir albaab xaalad',
      agents: 'Hawlwalaal',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} ${branch} lakal`,
      desktopVersion: version => `OpenAmer Kompiiter qaynata ${version}`,
      backendVersion: version => `Derre-taama qaynata ${version}`,
      clientLabel: version => `Xoqoysimá qaynata ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Xeero: ${host}`,
      connectionCloud: host => `Qammurre: ${host}`,
      connectionCloudTooltip: host => `${host} fan OpenAmer Qammurre luk angaaraw luk · gexsuh xukkut`,
      connectionSshTooltip: host => `SSH xoqoysimak ${host} luk angaaraw luk · gexsuh xukkut`,
      connectionRemoteTooltip: host => `Xeero derre-taama ${host} luk angaaraw luk · gexsuh xukkut`,
      backendLabel: version => `derre-taama qaynata ${version}`,
      commit: sha => `dacayri ${sha}`,
      branch: branch => `lafa ${branch}`,
      subagents: count => `${count} gubi taama-abba${count === 1 ? '' : 's'}`,
      failed: count => `${count} ma xayyowinna`,
      running: count => `${count} gexak geytima`,
      cron: 'Waqtih taamoomi',
      webhooks: 'Interneetih yeeraysoosa',
      modelTitle: (provider, model) => `Ceelallo · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Migdi gabal',
    panelsAria: 'Migdi gabal panello',
    tryAgain: 'Dabaloo',
    loadingTree: 'Fayil isi keesso',
    loadingFiles: 'Fayilo keesso',
    terminalHide: 'Terminal yah',
    terminalsAria: 'Terminalak',
    terminalNew: 'Terminal gaban',
    terminalCloseOthers: 'Kala xak',
    terminalCloseAll: 'Kul xak',
    addToChat: 'Chat ko yah',
    files: 'Fayili nidaam',
    terminal: 'Terminaal',
    noFolderSelected: 'Foldar doorimte mali',
    changeCwdTitle: 'Taama foldar wagitto',
    remotePickerTitle: 'Gexso foldar door',
    remotePickerDescription: 'Xakabte baakend lih foldarrada wagrix',
    remotePickerSelect: 'Foldar door',
    openFolder: 'Foldar fak',
    refreshTree: 'Caxa xaqiiji',
    collapseAll: 'Foldarrada inkih kus',
    previewUnavailable: 'Ilow mali',
    noProjectTitle: 'Mashruuc mali',
    noProjectBody: 'Mashruuc fak, kay fayillii wagrix, wagittool xaamit',
    noProjectOpen: 'Mashruuc fakimte mali',
    noDiffs: 'Diff mali',
    unreadableTitle: 'Maqriimta',
    emptyTitle: 'Mali',
    emptyBody: 'Ta foldar mali.',
    treeErrorTitle: 'Caxa gaf',
    treeErrorBody: 'Fayili caxa ta foldar rendarimak gaf gexte.',
    folderTip: cwd => `${cwd} — foolder milaagisuh xukkutu`,
    couldNotPreview: path => `${path} naharsi wagita madorrin`,
    unreadableBody: error => `Ta foolder akriyuh madudne (${error}).`
  },
  preview: {
    tab: 'Eegis',
    closeOthers: 'Kala xak',
    closeToRight: 'Sagale xak',
    closeAll: 'Kul xak',
    closePane: 'Eegis fana xak',
    loading: 'Eegis keesso',
    unavailable: 'Eegis ma qaban',
    opening: 'Furaya...',
    hide: 'Yah',
    openPreview: 'Eegis fur',
    openInBrowser: 'Browser fur',
    console: {
      copyFailed: 'Konsol akkayit ma hin fakkeen',
      copyEntry: 'Yih fakkeen',
      sendEntry: "Yih chat irra deebi'",
      resize: "Preview konsol balli'",
      title: 'Preview Konsol',
      sendToChat: "Chat irra deebi'",
      copySelected: 'Filatam clipboard irra fakkeen',
      copyAll: 'Hammam clipboard irra fakkeen',
      copy: 'Fakkeen',
      clear: 'Addi',
      empty: 'Konsol sagageeni ma hin jiru.',
      promptHeader: 'Preview konsol:',
      sentTitle: "Chat irra deebi'e",
      deselect: 'Kayd dooro haq',
      select: 'Kayd dooro',
      messages: count => `${count} konsol farmooma`,
      selected: count => `${count} doorimte`,
      sentMessage: count => `${count} galme margaq${count === 1 ? 'y' : 'ies'} kutbe biciseynal ossimte`
    },
    web: {
      appFailedToBoot: 'Preview app boot hin dandeenye',
      serverNotFound: 'Server ma hin argamne',
      failedToLoad: 'Preview load hin dandeenye',
      tryAgain: 'Daballe fakkeen',
      restarting: 'OpenAmer restart yallo...',
      askRestart: 'OpenAmer server restart yoo haa',
      restartingTitle: 'Preview server restart yallo',
      restartingMessage: 'OpenAmer wokak addal taamita. Kakawsa console wagita karkassuh.',
      restartFailed: 'Server kak gexo mabaxin',
      hideConsole: 'Kakawsa console qellisa',
      showConsole: 'Kakawsa console ayyaaqe',
      hideDevTools: 'Kakawsa DevTools qellisa',
      openDevTools: 'Kakawsa DevTools fakti',
      unknownError: 'aaxaguk meece balli',
      restartedTitle: 'Kakawsa server kak gexe',
      reloadingNow: 'Kakawsa ama waqdi kak gexak.',
      restartFailedTitle: 'Kakawsa kak gexo mabaxin',
      restartFailedMessage: 'OpenAmer server kak gexuh dudum mabaxin.',
      stillWorking: 'OpenAmer am taamita, kinnih immay kak gexo naba mameete. Server amri foocal taamitak yen.',
      workspaceReloading: 'Taama gita yewqe, kakawsa kak gexak',
      moduleMimeDescription:
        'Module scriptoota beyna MIME type luk tamqen. Ama baadil static file server project dev server badal Vite/React app tamqenta.',
      unreachableDescription: 'Kakawsa gita xaguh dudum mabaxin.',
      fallbackTitle: 'Kakawsa',
      lookingRestart: taskId => `OpenAmer qagitak qimbisuh naharsi wagita sarver gorrisak geytima (${taskId})`,
      startRestartFailed: message => `Sarver qagit qimbisaanam ma duudinna: ${message}`,
      finishedRestarting: message =>
        `OpenAmer mabal sarver qagit qimbisaanam gaba kale${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Sarver qagit qimbisaanam ma xiqinna: ${message}`,
      fileChanged: url => `Fayil milaagime, mabal qagit qusbusak geytima: ${url}`,
      filesChanged: (count, url) => `${count} fayil milaagi, mabal qagit qusbusak geytima: ${url}`,
      watchFailed: message => `Mabal fayil dacrisaanam ma duudinna: ${message}`,
      loadFailedConsole: (code, message) => `Qusbusaanam ma xiqinna${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} fak`
    },
    sourceLineTitle: 'Qagxi dooroonuh · shift-qagxi farcisuh · gurrus qaddooseh',
    source: 'MADAR',
    renderedPreview: 'WAGIT',
    diff: 'FARCIS',
    unknownSize: 'maqdar hin yaaxig',
    binaryTitle: 'Ta fayl binary faylih innaa',
    largeTitle: 'Ta fayl kaxxa',
    previewAnyway: 'Wagit inkinnah',
    truncated: 'Qambis: kayso 512 KB.',
    noInlineTitle: 'Qangaral wagit hin tan',
    edit: 'Weeso',
    editing: 'Weeysa',
    unsavedChanges: 'Weesimte farcis',
    diskChangedTitle: 'Fayl diskil weesimte',
    diskChangedBody:
      'Ta fayl fakite waqditik weesimte. Ku weesoh alaalsal yaayise, hinnay ku weesitte qambaal kaay weeseeh fak?',
    overwrite: 'Alaalsal yaayise',
    discardReload: 'Qambaal weeseeh fak',
    closeTab: label => `${label} cuf`,
    linkHint: '⌘/Ctrl-kiliik preview pane',
    binaryBody: label => `${label} naharsi wagita akriyuh duude wayta kutbe yaybulleem duudda.`,
    largeBody: (label, size) => `${label} ${size} kinni. OpenAmer naharsi 512 KB calli yaybulle.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} walii-galal innah ossimtam duudda.`,
    saveFailed: message => `Qagisuh madudne: ${message}`
  },
  zones: {
    showHeader: 'Qubul ayyaaqe',
    hideHeader: 'Qubul qellisa',
    minimize: 'Xinnuh gex',
    restore: 'Cella',
    zoneEditorTitle: 'Zoon editeer',
    editorHintPre: 'lakkooyto kala bax ·',
    editorHintPost:
      'liinita ujeeddo · zoono kala dhex dhaqaaqo si ay isku darraan · wadajirka gacanaha u dhaqaaqo si ay wax ka beddelaan',
    templateColumns: 'Kolamno',
    templateRows: 'Safafyo',
    templateGrid: 'Shabakad',
    templatePriority: 'Awliyo',
    saveApply: 'Keydiso & isticmaal',
    notExpressible:
      'kan dib u dhisan waxay isku xiran yihiin (pinwheel) — hadda kama hadlin karo sida nested splits ah',
    closeRunningTitle: 'Qaybta shaqeeyaysa xir?',
    closeRunningBody:
      'Wadalkan hadda wuxuu weli ka shaqeeyaa (ama wuxuu ku sugal yahay qaadashadaada). Marka aad qaybta xirto, ayaa lagu yaqaan—khaladku wuxuu haystaa horumarkiisa, wuxuuna ka dib furahaa dhinaca bar.',
    closeRunningConfirm: 'Qaybta xir',
    closeOthers: 'Qaybta horra xir',
    closeToRight: 'Qaybta midixu xir',
    closeAll: 'Qaybta tama xir',
    newSessionTab: 'Qayb khalad cusub',
    dirUp: 'Horre',
    dirDown: 'Hotte',
    dirLeft: 'Bidixu',
    dirRight: 'Midixu',
    pluginDisabledBody: 'Ku dib firso Qabeeyinka → Plug-in-yada si aad u soo celiso qaybta.',
    editTitle: 'Qaabab',
    editHint: 'Qaab dooro, ama qaybta u dhexeeyaa meelaha. Meel midig-click garee si aad u kala sooco.',
    reset: 'Dib u qaab',
    templates: 'Tamplaate',
    custom: 'Gaar ah',
    newGridLayout: 'Qaab qaacido cusub',
    saveCurrentAs: 'Qaabka hadda sida templaate u keydi',
    nameLayoutPlaceholder: 'Qaabkan wax u magac…',
    split: dir => `${dir} bax`,
    move: dir => `${dir} sirri`,
    pluginDisabled: pluginId => `Xissiima "${pluginId}" ugusime`,
    missingPane: paneId => `Yan wayta mabal: ${paneId}`,
    deletePreset: name => `${name} duug`,
    zoneTag: index => `dariifa ${index}`,
    mergeZones: count => `${count} dariifa walit hay`,
    customZoneName: count => `Isih doorimte ${count}-dariifa`,
    layoutNamePlaceholder: fallback => `Mablah migaq (${fallback})`,
    zoneCount: count => `${count} dariifa`
  },
  assistant: {
    thread: {
      loadingSession: 'Kulan soo gelinaya',
      showEarlier: 'Muujin warqadaha hore',
      loadingResponse: 'OpenAmer waxay soo gelinaysaa jawaab',
      thinking: 'Fikirinaya',
      copy: 'Nuqul',
      refresh: 'Cusboonaysii',
      moreActions: 'Ficilaha badan',
      branchNewChat: 'Kala bax wada hadal cusub',
      dismissError: 'Tirtir khalad',
      readAloudFailed: 'Kor u aqri waa khalad',
      preparingAudio: 'Audio diyaar garoobaya...',
      stopReading: 'Dubbisa',
      readAloud: 'Dubbisa gogaa',
      editMessage: 'Erga gabaaba',
      expandMessage: 'Erga baasa',
      scrollToBottom: 'Gadi dabala',
      stop: 'Dubbisa',
      restorePrevious: 'Checkpoint ka halkan bakka',
      restoreCheckpoint: 'Checkpoint bakka',
      restoreFromHere: "Checkpoint bakka — prompt kana irra deebi'ee jijjiirama",
      restoreTitle: 'Checkpoint kanatti bakka?',
      restoreBody: "Prompt kana gadi yoo waliin isiniif haala, prompt kana irra deebi'ee jijjiirama.",
      restoreConfirm: "Bakka & deebi'ee jijjiirama",
      restoreNext: 'Checkpoint ka jaba bakka',
      goForward: 'Jaba deemi',
      sendEdited: 'Erga ka gabaabame erga',
      attachingFile: 'Kabachaa jira…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Asaaku, ${time}`,
      yesterday: time => `Kimaali, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway haa kabanna',
      sendFailed: 'Erga ka aanan ergi karan',
      run: 'Jijjiirama',
      command: 'Amara',
      moreOptions: 'Geban akkaakak',
      allowSession: 'Yalli jirta aada',
      alwaysAllowMenu: 'Halkan aada…',
      jumpToApproval: 'Akkaakak yalo',
      reject: 'Abki',
      alwaysTitle: 'Halkan amma yalli aada?',
      alwaysAllow: 'Halkan aada',
      alwaysDescription: pattern =>
        `Tama “${pattern}” weeloh abnis sinni waarah idinih rorsat (~/.openamer/config.yaml) ossa. OpenAmer tah innah yan amritteh qagitak sin essera matan — tama fadhat hinnay lakal tan fadhitteh.`
    },
    clarify: {
      notReady: 'Sagal yallo baadu kaban',
      gatewayDisconnected: 'OpenAmer meesso yallo wah',
      sendFailed: 'Sagal jab marri kaban',
      loadingQuestion: "Su'aal soo geliya…",
      other: 'Kale (jabkaaga qor)',
      placeholder: 'Jabkaaga qor…',
      skip: 'Ka tag',
      skipped: 'Ka tagay',
      continueLabel: 'Wadhadh',
      lateAnswerTip: 'Jabkan qoraal dib u noqo u samee',
      lateAnswerHint: "Su'aalkan waa dib u sugmaya. Dooro dooro qoraal dib u noqo u samee.",
      lateAnswer: (question, choice) => `“${question}” wagittaamal — yi gacsa: ${choice}`
    },
    tool: {
      code: 'Kood',
      copyCode: 'Kood nuqul',
      renderingImage: 'Sawir dabeessina',
      copyOutput: 'Cikkinna kopii',
      copyCommand: 'Amar kopii',
      copyContent: 'Meqalu kopii',
      copyUrl: 'URL kopii',
      copyResults: "Nataa'ij kopii",
      copyQuery: "Su'aal kopii",
      copyFile: 'Fayl kopii',
      copyPath: 'Mara kopii',
      outputAlt: 'Uurumsa cikkinna',
      rawResponse: 'Jawab gibil',
      copyActivity: 'Harkita kopii',
      recoveredOne: "Kab 1 addi ba'duu fakka",
      failedOne: "1 addi ba'du",
      statusRunning: 'Dhaqeessa',
      statusError: 'Khalal',
      statusRecovered: 'Fakka',
      statusDone: 'Dhammaaday',
      actions: {
        read: 'Akhriso',
        reading: 'Akhrina',
        opened: 'Furan',
        opening: 'Furaya',
        failedToOpen: 'Furin gelle',
        searched: "Ra'ay",
        searching: "Ra'aya",
        ran: 'Dhufe',
        running: 'Dhufeya',
        ranCode: 'Kood dhufe',
        runningCode: 'Skriptiya'
      },
      prefixes: {
        browser: 'Brauzar',
        web: 'Wab'
      },
      titles: {
        browser_click: {
          done: 'Safha elemanto xannaba',
          pending: 'Safha elemanto xannabaya',
          pendingAction: 'Xannabaya'
        },
        browser_fill: {
          done: 'Form filid buuxa',
          pending: 'Form filid buuxaya',
          pendingAction: 'Buuxaya'
        },
        browser_navigate: {
          done: 'Safha furan',
          pending: 'Safha furaya',
          pendingAction: 'Furaya'
        },
        browser_type: {
          pendingAction: 'Yakkita',
          done: 'Bogga ku qoray',
          pending: 'Bogga ku qoraya'
        },
        clarify: {
          done: "Su'aal yi'ay",
          pending: "Su'aal yi'ayta",
          pendingAction: "Yi'ayta"
        },
        cronjob: {
          done: 'Cron xirfad',
          pending: 'Cron xirfad qabanta',
          pendingAction: 'Qabanta'
        },
        edit_file: {
          done: "Fayl yi'ay",
          pending: "Fayl yi'ayta",
          pendingAction: "Yi'ayta"
        },
        execute_code: {
          done: "Kood yi'ay",
          pending: "Skript yi'ayta",
          pendingAction: "Skript yi'ayta"
        },
        image_generate: {
          done: "Sawir yi'ay",
          pending: "Sawir yi'ayta",
          pendingAction: "Yi'ayta"
        },
        list_files: {
          done: "Faylo yi'ay",
          pending: "Faylo yi'ayta",
          pendingAction: "Liist yi'ayta"
        },
        patch: {
          done: "Fayl la'ay",
          pending: 'Fayil yahakko',
          pendingAction: 'Yahakko'
        },
        read_file: {
          done: 'Fayil akko',
          pending: 'Fayil akkooy',
          pendingAction: 'Akkooy'
        },
        search_files: {
          done: 'Fayilooh fakko',
          pending: 'Fayilooh fakkooy',
          pendingAction: 'Fakkooy'
        },
        session_search_recall: {
          done: 'Sessiin tarik fakko',
          pending: 'Sessiin tarik fakkooy',
          pendingAction: 'Fakkooy'
        },
        terminal: {
          done: "Amar geli'e",
          pending: "Amar geli'oy",
          pendingAction: "Geli'oy"
        },
        todo: {
          done: 'Todos yahakko',
          pending: 'Todos yahakkooy',
          pendingAction: 'Yahakkooy'
        },
        vision_analyze: {
          done: 'Soorri fakko',
          pending: 'Soorri fakkooy',
          pendingAction: 'Fakkooy'
        },
        web_extract: {
          done: 'Websayti akak',
          pending: 'Websayti akakaya',
          pendingAction: 'Akakaya'
        },
        web_search: {
          done: 'Web saytay',
          pending: 'Web saytaya',
          pendingAction: 'Saytaya'
        },
        write_file: {
          done: 'Fayli geybay',
          pending: 'Fayli geybayay',
          pendingAction: 'Geybayay'
        },
        browser_snapshot: {
          done: 'Bogga sawir qaadmay',
          pending: 'Bogga sawir qaadaya',
          pendingAction: 'Qaadaya'
        },
        browser_take_screenshot: {
          done: 'Sawir qaadmay',
          pending: 'Sawir qaadaya',
          pendingAction: 'Qaadaya'
        }
      },
      recoveredMany: count => `${count} gexso kibboowe weehik lakal qagitak massoowe`,
      failedMany: count => `${count} gexso kibboowe wayte`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} gexak geytima`,
        runningTool: action => `${action.toLowerCase()} gexak geytima`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer geytweyt ma yekkine',
    sudoSendFailed: "Sudo paswirdi yi'in ma bahin",
    secretSendFailed: "Sirri yi'in ma bahin",
    sudoTitle: 'Adminstratör paswirdi',
    sudoDesc: "OpenAmer kaa sudo paswirdi lazimay hakki amri rakaba. Ka mahali agen wahid yi'in bahin.",
    sudoPlaceholder: 'sudo paswirdi',
    secretTitle: 'Sirri lazim',
    secretDesc: 'OpenAmer wahid shahaada lazimay rakkaba.',
    secretPlaceholder: 'sirri qiimah'
  },
  desktop: {
    audioReadFailed: "Rekordeyte owdi akaki yi'in ma bahin",
    sessionUnavailable: 'Seshin ma bahin',
    branchNeedsChat: 'Maxcó caxah duma fayya hinnay qagte.',
    sessionBusy: 'Sessió xayuk.',
    branchStopCurrent: 'A maxcó caxah duma áddah yan waqdu dhaab.',
    branchNoText: 'A farriimah caxam kee maxco mali.',
    branchFailed: 'Caxa mabaxin.',
    deleteFailed: 'Tirtir mabaxin.',
    archived: 'Arkiiveh.',
    archiveFailed: 'Arkiiv mabaxin.',
    cwdChangeFailed: 'Taamah giti bedel mabaxin.',
    cwdStagedTitle: 'Taamah giti qiddiime.',
    cwdStagedMessage: 'A xayuk sessióh cwd bedeltoh tamqise gidah desktop backend qagte.',
    modelSwitchFailed: 'Model bedel mabaxin.',
    sessionExported: 'Sessió expeere.',
    sessionExportFailed: 'Sessió expeere mamaxin.',
    imageSaved: 'Sawir kaydiime.',
    downloadStarted: 'Daunlood fayya.',
    restartToUseSaveImage: 'Sawir kaydiyyah OpenAmer Desktop qagte.',
    restartToSaveImages: 'Sawirro kaydiyyah OpenAmer Desktop qagte.',
    imageDownloadFailed: 'Sawir daunlood mabaxin.',
    openImage: 'Sawir fak.',
    downloadImage: 'Suura bukkus',
    savingImage: 'Suura dacrisa',
    imagePreviewFailed: 'Suura fooret xagge waam',
    imageAttach: 'Suura hatattem',
    imageWriteFailed: 'Suura diskil kutbe waam.',
    imageAttachFailed: 'Suura hatat waam',
    attachImages: 'Suura hatatta',
    clipboard: 'Kiliibood',
    noClipboardImage: 'Kiliiboodih addal suura ma geentim',
    clipboardPasteFailed: 'Kiliiboodik hatat waam',
    dropFiles: 'Fayili radda',
    handoff: {
      pickPlatform: 'Xaah dooro',
      timedOut: 'Geetiweyih qagalta yefken. `openamer gateway` abtaa?',
      success: platform => `${platform} fanah tabse. Faxxa wakti akkel wadis.`,
      systemNote: platform => `↻ ${platform} fanah tabse — faxxa wakti akkel wadis.`,
      failed: error => `Tabsi ma suginna: ${error}`
    },
    createSessionFailed: 'Sessiin yakan yoh yihin',
    promptFailed: 'Promooti yihin',
    providerCredentialRequired: "Provider credential yiiso wara yakan biy'o",
    emptySlashCommand: 'Boyna slash command',
    yoloArmed: 'YOLO chat kan armed',
    yoloToggleFailed: 'YOLO toggle yihin',
    unknownProfile: 'Profile yakan yoh',
    setProfileFailed: 'Profile set yihin',
    sttDisabled: 'Speech-to-text settings ka disabled',
    stopFailed: 'Stop yihin',
    regenerateFailed: 'Regenerate yihin',
    editFailed: 'Edit yihin',
    resumeFailed: 'Resume yihin',
    resumeStrandedTitle: 'Sessiin kan load yihin',
    resumeStrandedBody:
      'Sessiin kan connection yihin, automatic retries gave up. Gateway running yihin check, kaan yakan retry.',
    nothingToBranch: 'Branch yoh boyna',
    desktopCommands: 'Miiro amarro',
    yoloOff: 'YOLO kaban',
    resumeRetry: 'Dib u isku day',
    skillCommandsAvailable: count => `${count} xiqtoh amritte geytimta.`,
    warningLine: message => `Qakkisa: ${message}`,
    yoloSystem: active => `Ta fanta YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profaayil: ${current}. Gersi profaayilil walal qimbissuh /profile <migaq> hinnay "Qusba fanta" doorisso xoqoysim.`,
    noProfileNamed: (target, available) => `"${target}" migaq leh profaayil mali. Geytimta: ${available}`,
    newChatsProfile: name => `Qusba walalitte ${name} profaayil xoqoysimelon.`,
    branchTitle: n => `Qimbise: Kalali #${n}`
  },
  ui: {
    pagination: {
      previous: 'Hor',
      previousAria: 'Sahanka hor yi',
      next: 'Socda',
      nextAria: 'Sahanka socda yi',
      label: 'Buxak buxa'
    },
    sidebar: {
      title: 'Dabqad',
      description: 'Mobile-ka dabqad soo bandhiga.',
      toggle: 'Dabqad bedel'
    },
    search: {
      clear: 'Ceeqa haq'
    }
  },
  errors: {
    genericFailure: 'Tama cubbusa',
    boundaryTitle: 'Xaganah addal tu moxxa',
    boundaryDesc: 'Mokla tuqusiyyah xagge. Maxaasaa kee madooba salama.',
    reloadWindow: 'Shubbak qagalta',
    openLogs: 'Daftar fakim'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Sofweerih misilsimiyya taama le — xerih leeloh tanim geytime (${reason}). Bilqis cabsiisuh GPU sissikuk taamisiyya ugutimte.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent niyoo.',
          "Maqaa ma qophaa'aa jira?",
          'Baraaruu kamiyyuu jalqabi.',
          'Meeshaa kee, gaaffii tokko qofaaf fageenya.',
          "Yeroo ati qophaa'uu, nan jira."
        ],
        bodies: [
          "Gaaffii gaafadhu, dogoggora maxxansi, yookaan repo naaf dhiyeessi. Koodii dubbisu, meeshaalee hojjachuu, fi si gargaaruu nan danda'a.",
          'Hojii ibsi jecha kee keessatti. Meeshaalee sirrii filadhu, karoora koo ibsi, fi tarkaanfii balaa dura na gaafadhu.',
          "Teessoo faayilii, tracebaki, yookaan yaada xinnaa dhiyeessi. Qoradhu, tarkaanfii itti aanu dhiyeessi, fi wantoota deebisuu danda'amu qindeessi.",
          'Repo barbaadi, faayilii gulaali, testii hojiirra oolchu, PR bana. Kaayyoo naaf ibsi, fi qooda maashinaa koo hojjadhu.',
          'Hojii, gaaffii, yookaan snippet barreessi. Seensa yaadadha, madda koo ibsi, fi yeroo hin hubanne na gaafadhu.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ma qopheessuu jirta?',
          "*bifa qabbaneessa* qophaa'aa, nya",
          'mrrp! seensa haaraa bani',
          "harka olka'i, qabbana qabbana",
          'nyaaa~ openamer gabaasa'
        ],
        bodies: [
          'faayilii maxxansi, dogoggora naaf dhiyeessi, yookaan repo naaf dhiyeessi. Testii dogoggora irratti harka naaf dhiyeessi, fi jijjiirama qulqulluu dhiyeessi, nyan~',
          'Hojii ibsi. Naaf patch, test, fi PR kee irratti purr gochuuf. Eega - hin fayyadamne importnni naaf hin jira.',
          'Kaayyoo naaf dhiyeessi, fi codebase keessatti hordofsi. dubbii, gulaalii, hojiirra oolchu - hunda qabbana qabbana.',
          'Dogoggora yookaan karoora maxxansi. Debug gochuuf, akkasumas, qabbana, qabbana, fi yeroo tokko tokko zoomie.',
          'Jecha sana dubbadhu, fi faayilii kee dubbisi, testii kee hojiirra oolchu, fi branch kee keessatti cuunfaa qulqulluu gochuuf.'
        ]
      },
      concise: {
        headlines: ['Gari.', 'Gabaatni gari', 'Daba.', 'Gari gabaatni', 'Nee gari'],
        bodies: [
          'Task-ni gabaat. An gari gabaat.',
          'Code, error, ykn goal-ni paste go. Gabaat gabaat, fast edit.',
          'Gaaf. An file-ni gabaat, test-ni run go, patch-ni ship go. Filler-ni maba.',
          'Toh line gari. An gabaat gabaat gari.',
          'Command, gaaf, ykn file path. An gari gabaat.'
        ]
      },
      creative: {
        headlines: [
          'Blank repo, gari cursor',
          'Kaanu gash, kompiila gash.',
          'Toh gabaat go',
          'Fayili gash, gash woy.',
          'Muse-ni patch go'
        ],
        bodies: [
          'Ma gabaat go? Idea, half-broken function, ykn dream-ni paste go. An gari gabaat.',
          'Spark-ni gabaat - feature, refactor, ykn wild prototype - an code-ni gari go.',
          'Maba gabaat toh thing-ni gabaat. An test, file, ykn API-ni working draft-ni gari go.',
          'Intent-ni gabaat, spec-ni maba. An prototype fast go, later refine go, ykn world-ni rewrite go.',
          'Ma chase go gabaat. An examples-ni remix go, snippets-ni adapt go, ykn tidy commit-ni gari go.'
        ]
      },
      helpful: {
        headlines: [
          'Ati qabaatun, ani qabaatun',
          'Turaa, ani turaa mabaatun?',
          'Habaatun qabaatun',
          'Ati mabaatun qabaatun',
          'Hi, OpenAmer ani'
        ],
        bodies: [
          'Repo fati, tests qabaatun, bug qabaatun, ykn PR qabaatun na gabaatun. Ani ati qabaatun qabaatun.',
          'File na gabaatun, error na gabaatun, ykn ati mabaatun qabaatun na gabaatun. Ani qabaatun qabaatun.',
          'Qabaatun: diff na gabaatun, test suite qabaatun, ykn function na gabaatun. Ati code qabaatun na gabaatun.',
          'Ani file qabaatun, commands qabaatun, web qabaatun, ykn bug qabaatun qabaatun. Ati task na gabaatun.',
          'Repo path ykn question na gabaatun. Ani qabaatun qabaatun, file na gabaatun.'
        ]
      },
      hype: {
        headlines: [
          'HABAATUN! SHIP QABAATUN!',
          'OPENAMER ONLAYN. BUTTA DIYAABA.',
          'Seshin gash, W gash.',
          'Gash gash.',
          'Qabaatun. Qabaatun. Qabaatun.'
        ],
        bodies: [
          'Bug, repo, ykn feature idea na gabaatun - ANI LOCKED IN. Clean diffs. Green tests. RIGHT NOW.',
          'Task na gabaatun, ani qabaatun. Files read, tests run, PRs opened - ani ati qabaatun, friend.',
          "Gnarliest bug na gabaatun. Ani read, patch, test, commit qabaatun. LET'S GO.",
          'Task na gabaatun. Ani files qabaatun, tests qabaatun, commit qabaatun. Go go go.',
          'Tiny typo ykn huge refactor - mabaatun. Ani clean code ship qabaatun. Task na gabaatun, WORK qabaatun.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! niyoo gash! (^_^)',
          'openamer-chan niyoo! <3',
          'koodii gash!! :3',
          'willi woy~',
          'niyoo woy! (>.<)'
        ],
        bodies: [
          'bug gash fayili path gash, niyoo gash. test, diff, PR - gash gash.',
          'maayya itti gabaas! refactors, xiqqaatut helpers, kabaa gabaatut repos hunda gabaas (>w<)',
          'error, gollu, ykn folder hunda gabaas. ani gabaatut love kabaa clean commit message itti gabaas!',
          "tahil tahaal, gabaatut! ani tests run gochuu, files patch gochuu, kabaa repo cozy gochuu danda'a <3",
          'hi goy ykn stack trace paste goy! tahil xiqqaatut, repo gabaatut. nu hunda gabaatut untangle gochuu!'
        ]
      },
      noir: {
        headlines: [
          'Repo biraa, rainy night biraa',
          'Cursor blinks. Ani saba.',
          'OpenAmer. Koodii qorannoo.',
          'Nageenya halkan, gosa banuu',
          'Case xiqqaatut hin jiru'
        ],
        bodies: [
          'Maayya broken goy. Ani files aqquba, prints dust gochuu, kabaa diff desk itti gabaas morning itti.',
          'Bug qabta. Ani patience kabaa terminal qaba. Case ismee, ani itti work gochuu talk gochuu itti.',
          'Stack trace, faayili tuhunsime, kee alibi dabqo. Anu linootik addal akriyey, numma luk gaca.',
          'Kulli bug waddo caba. Repoo kee casho yoo kee - anu katayyo, patchi aba, faayili xibbisiyyo.',
          'Typo, segfault, kee inkih udurume architecture - furrayna yoo kee. Anu saytun testoota gacseyyo.'
        ]
      },
      philosopher: {
        headlines: [
          'Koodi abuuk kal fimti. Esseed.',
          'Cursor dafqita, fakri fakka',
          'Inki esserih abbaala.',
          'Koodi fikiri, tohuk lakal yaaba.',
          'Qayxisime waan repo taamitiyyah ma yiggali.'
        ],
        bodies: [
          'Koo foocal maca mushkil datta? Kaa waris, nanu kay weeloola, kay sababa, kee kay xallu qayxisenno.',
          'Kulli bug essero kafinna. Ku essero waris; anu akriyey, fikiriyeey, essero gacseyyo - kee patchi.',
          'Maca abuu faxxa, hinnak maca faham faxxa? Anu kalah abniih fikiriyeey, weelosey, testootal xaqiisiyyo.',
          'Faxxa gudduysa waris. Anu faayilool, testoota, kee docs addal katayyo, kaadu gittô addal geyem warseyyo.',
          'Waliin karaa, rakkoo, yookiin seera qoodaa. Anis yaada sirreessu, jijjiirama dhiyeessu, fi sirreessa hundaa ragaa kenna.'
        ]
      },
      pirate: {
        headlines: [
          'Ahooy! Qophii repo daawwachuu',
          'OpenAmer qajeelcha, arrr',
          "Maaltu hojii, cap'n?",
          "Ankaraa fuula, keyboard qophaa'e",
          'Yo ho! Ajajaa eeggachaa'
        ],
        bodies: [
          'Maqaa qabeenya kee - dogoggora, dandeettii, yookiin testii balaa - naaf ibsi, jaalallee. Diffs gurgurtaa.',
          'Naaf agarsiisi kaardii (koodii) fi naaf sirreessi, kanneen kanneen (testii) qopheessi, PR qulqulluu ijaaru.',
          'Dogoggora yookiin karoora galchi, sirri. Anis stack trace ilaalaa fi qabeenya deebisu: testii magariisaa.',
          'X gabaatni itti qaba hamma itti qaba. Ani qabaatni, qabaatni, kani qabaatni qaba, arrr.',
          "Bug, repo path, ykn yaada guddaa naaf kenni. Ani docs keessa nan dakhadha, koodii hojjetamuun nan deebi'a."
        ]
      },
      shakespeare: {
        headlines: [
          'Maaloo, hojii akkamii naaf waamte?',
          "Dhageeffadhu! OpenAmer qophaa'ee jira",
          'Repository kee irraa odeeffannoo akkamii qabda?',
          "Iddoon qophaa'eera, cursori ni calaqqisa",
          'Dubbadhu, ani immoo nan hojjedha'
        ],
        bodies: [
          'Bug kee, faayila kee, test dadhabe kee dubbadhu, ani immoo harka beektummaa fi diff dhugaaan nan sirreessa.',
          'Koodii si rakkise sana maqaa kenni. Ani nan dubbisa, nan sirreessa, patch qulqulluu fi bareedaa nan kenna.',
          'Stack trace kee ykn abjuu kee dhiyeessi. Faayiloota keessa nan dakhadha, test nan hojjedha, fi dubbiin salphaan nan gabaasa.',
          "Kaayyoo kee ibsi, gobbii ykn dubarti qaalii. Branch-keen ni qulqullaa'u, bug-keen immoo biyya kanaa irraa ni gataamu.",
          'Sajii kaayyoo tokko gahaadha. Nan dubbisa, nan sirreessa, nan commit godha - seenaa kee immoo qulqulluun nan dhiisa.'
        ]
      },
      surfer: {
        headlines: [
          'Yoo, maay tasku mabaay?',
          'Waves qisat, code-u gadi',
          'Prompt-i gadi qisat',
          'Gargaaruu qisat, bro',
          'Tide-i gadi, cursor-i qisat'
        ],
        bodies: [
          'File, bug, ykn stack trace-i gadi gari - ani qisat. Clean diffs, green tests, wipeouts hin jiru.',
          'Repo path ykn bug-i gadi gari. Nu qisat, fix-u, qisat. Easy.',
          'Vibe-i natti himi: feature, refactor, hotfix. Ani tests-i qisat, patch-i ship-u, mellow-u qisat, brah.',
          'Big bug? Little typo? Whole rewrite? Qisat. Ani code-i qisat; ati rad commits-i chill-u.',
          'Task-i isimi himi, nu qisat. Ani read, edit, test, commit-i dawn patrol-i gadi smooth-u qisat.'
        ]
      },
      teacher: {
        headlines: ['Class-i qisat', "Har'a ma qisat-u?", 'Kahadey kashin kashin', 'Bashin kashin', 'Kashin kashin'],
        bodies: [
          'Bashin kashin, kashin kashin, kashin kashin. Kashin kashin, kashin kashin, kashin kashin.',
          'Bashin kashin, kashin kashin, kashin kashin. Kashin kashin, kashin kashin.',
          'Bashin kashin. Kashin kashin, kashin kashin, kashin kashin.',
          'Kashin kashin, kashin kashin, kashin kashin.',
          'Bashin kashin, kashin kashin. Kashin kashin, kashin kashin, kashin kashin.'
        ]
      },
      technical: {
        headlines: [
          'Shell mounted. Input-i qisat.',
          'Ageenti luub baahay',
          'Dispatch-at qaba',
          'Stdin qaba',
          'Meletoota qaxaxu'
        ],
        bodies: [
          'Repo gabaa, gabaa-u-mabaatun tist, yookaan stack trace qaxu. Meletoota: fs, git, exec, search, patch, http.',
          'Meletoota qaxaxu gabaa tura. Multi-file edits, tist runs, git ops, yookaan web fetches qaxaxu.',
          'Task qaxu. Ani plan gabaa, meletoota qaxaxu, yookaan output qaxaxu. Logs inline qaxaxu; diffs apply-u-mabaatun qaxaxu.',
          'Natural language yookaan structured commands qaxaxu. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Change gabaa qaxu; ani diffs yookaan test output qaxaxu.'
        ]
      },
      uwu: {
        headlines: [
          'uwu gargaaru ready!',
          'openamer-san dhagaytu',
          '*kibood dhagaya yanna*',
          'itay turaa gabaay!',
          'tahkumakku qabaay!'
        ],
        bodies: [
          'bug qabu fayla yookan goaw~ anay qaraa, qabaay, itestaa, diffu gabaay turaa owo',
          'tasku nabaay, mabaay qabaay~ anay cwean commits ituraa, gentwe refactors, nyuu~',
          'errwor message hure qabaay! anay cuwpritu qabaay, fixaa, happy test suite ituraa owo',
          'repo path yookan buggo qabaay, anay ituraa uwu. bad code gwr, yu kind~',
          'anay tests ituraa, fayla editaa, pwease-wook PRs ituraa. wowd nabaay, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Maaynu gabaa-yoo?',
        'Maca fikirtak?',
        'OpenAmer maca wagittam?',
        'Maqanak baxsimna?',
        'Maca dikkil faxa?'
      ],
      bodies: [
        'Bug, branch, plan, hinnay garab fikir ruub. Repo cubbusey, kaak next concrete step abey.',
        'Code, essera, hinnay xagarak yan part baah. Badal abok duma room akriyyo.',
        'Task, radda path, hinnay kalak baxsimte plan ruub. Action abah catta.',
        'Gali dhibcaha, yoolka, ama faylka. Waxaan ka fiirsan doonaa marka hore oo waxaan sii wadi doonaa tallaabada xigta si cad.',
        'Dir macnaha aad haysato. Waxaan kaa caawin doonaa in aan u kala qaybinno qorshe ama xal.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} moodi waa hawlgal. Maxaan ka shaqeynaa?',
        'Maxaa ${label} OpenAmer u baahan yahay inuu arko?',
        '${label} moodi diyaar yahay.',
        'Maxaa ${label} OpenAmer u baahan yahay inuu xalliyo?',
        'Xaggee ayaan bilaabi karnaa?'
      ],
      bodies: [
        'Dir hawsha, faylka, ama fikradda guud. Waxaan isticmaali doonaa codkaaga la dejiyay oo waxaan ka dhigi doonaa shaqada ku saleysan kaydka.',
        'Gali macnaha ama qaybta ku xayiran. Waxaan la qabsan doonaa shakhsiyaddaada la dejiyay.',
        'Dir dhibcaha, faylka, ama fikradda. Waxaan raaci doonaa shakhsiyadda aad dejisay.',
        'Hoos u dhig hawsha halkan. Waxaan ka dhigi doonaa shaqada ku saleysan kaydka.',
        'I sii macnaha oo waxaan ku jawaabi doonaa moodi ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fayli',
    view: 'Ilal',
    agent: 'Wakiil',
    help: 'Gargaarsa',
    newSession: 'Haada session',
    settings: 'Sattengs',
    sidebar: 'Gada-gaba',
    fileBrowser: 'Fayli-ilal',
    layoutEditor: 'Layout-edit',
    skills: 'Aqoon',
    cron: 'Yitay-shigila',
    profiles: 'Profil',
    agents: 'Agentitte',
    artifacts: 'Artifaktitte',
    keybinds: 'Keyboard-gaba',
    about: 'OpenAmer gaba',
    search: 'Gurra',
    language: 'Afar-qaf',
    theme: 'Teem',
    themeLight: 'Qayyo',
    themeDark: 'Dukka',
    themeSystem: 'Nidaam'
  }
})
