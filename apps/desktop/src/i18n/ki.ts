import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ki — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ki = defineLocale({
  common: {
    apply: 'Tumia',
    back: 'Subira',
    save: 'Chokia',
    saving: 'Inachokia…',
    cancel: 'Hindia',
    change: 'Badilisha',
    choose: 'Chagua',
    clear: 'Futa',
    close: 'Funga',
    collapse: 'Funga',
    confirm: 'Timia',
    connect: 'Unganisha',
    connecting: 'Inaunganisha',
    continue: 'Endelea',
    copied: 'Imakiliwa',
    copy: 'Nyakilia',
    copyFailed: 'Imeshindwa kunyakilia',
    delete: 'Futa',
    docs: 'Nyaratasi',
    done: 'Iyakua',
    error: 'Kosa',
    expand: 'Panua',
    failed: 'Imeshindwa',
    formatJson: 'Panga `JSON`',
    free: 'Bure',
    loading: 'Inapakia…',
    notSet: 'Haikusetwi',
    refresh: 'Onyesha upya',
    remove: 'Ondoa',
    replace: 'Badilisha',
    retry: 'Jaribu tena',
    run: 'Endesha',
    send: 'Tuma',
    set: 'Weka',
    skip: 'Ruka',
    update: 'Sasisha',
    tryHint: term => `“${term}”-i try-i`,
    on: 'Iko',
    off: 'Haiko'
  },
  fileMenu: {
    revealFinder: 'Onyesha kwenye `Finder`',
    revealExplorer: 'Onyesha kwenye `File Explorer`',
    revealFileManager: 'Fungua folda inayohifadhi',
    revealInSidebar: 'Onyesha katika mti wa faili',
    copyPath: 'Nimeandika njia',
    copyRelativePath: 'Nimeandika njia ya jamaa',
    rename: 'Inabadilisha jina…',
    delete: 'Futa',
    renameTitle: 'Inabadilisha jina',
    renameLabel: 'Jina jipya',
    deleteTitle: name => `Tharia ${name}?`,
    deleteBody: 'Itatupwa kwenye Taka - unaweza kuiokoa kutoka huko.',
    pathCopied: 'Njia imeandikwa'
  },
  boot: {
    ready: 'Desktop ya OpenAmer iko tayari',
    desktopBootFailedWithMessage: message => `Kwambĩrĩria kompiuta ya metha kũremwo: ${message}`,
    steps: {
      connectingGateway: 'Kuunganisha desktop ya wakati halisi',
      loadingSettings: 'Kusubiri mipangilio ya OpenAmer',
      loadingSessions: 'Kusubirisessions za hivi karibuni',
      startingDesktopConnection: 'Kuanzisha uhusiano wa desktop',
      startingOpenAmerDesktop: 'Kuanzisha Desktop ya OpenAmer…'
    },
    errors: {
      backgroundExited: 'Mchakato wa nyuma ya OpenAmer umeshuka.',
      backgroundExitedDuringStartup: 'Mchakato wa nyuma ya OpenAmer umeshuka wakati wa kuanza.',
      backendStopped: 'Backend imesimamishwa',
      desktopBootFailed: 'Boot ya desktop imeshindwa',
      gatewayConnectionLost: 'Uunganisho umepotea kwa gateway',
      gatewaySignInRequired: 'Ufungashaji unahitajika kwa gateway',
      ipcBridgeUnavailable: 'Daraja la IPC la desktop halipatikani.'
    },
    failure: {
      title: 'OpenAmer haiwezi kuanza.',
      description:
        'Gateway ya nyuma haikupanda. Jaribu hatua moja ya urejesho chini. Hapa hakuna kinachifuta mazungumzo yako au mipangilio yako.',
      remoteTitle: 'Ufungashaji unahitajika kwa gateway ya mbali',
      remoteDescription:
        'Session yako ya gateway ya mbali imekwisha. Funga tena ili uunganishwe. Hapa hakuna kinachifuta mazungumzo yako au mipangilio yako.',
      retry: 'Jaribu tena',
      repairInstall: 'Rekebisha usakinishaji',
      useLocalGateway: 'Tumia gateway ya ndani',
      gatewaySettings: 'Mipangilio ya gateway',
      back: 'Nyuma',
      openLogs: 'Fungua logs',
      repairHint: 'Rekebisha inairudisha installer na inaweza kuchukua dakika chache kwenye mashine mpya.',
      remoteSignInHint: signInLabel =>
        `Ikuumagia kĩhũthĩro-inĩ gĩa baraũsa ya kũraya kĩrĩa kĩigĩtwo, thuutha igtũrũre ${signInLabel}. Hũthĩra mũrango wa haha nĩguo ũgarũrĩre mũtambo wa thutha ũrĩa ũrĩ hamwe nayo.`,
      signOutAndSignIn: 'Funga & fungua',
      remoteFailureHint:
        'Angalia URL ya gateway na ufungashaji chini ya Mipangilio ya gateway, au badilisha kwa gateway ya ndani.',
      hideRecentLogs: 'Ficha logs za hivi karibuni',
      showRecentLogs: 'Onyesha logs za hivi karibuni',
      signedInTitle: 'Imefungwa',
      signedInMessage: 'Kuunganisha tena kwa gateway ya mbali…',
      signInIncompleteTitle: 'Ingira haikamili',
      signInIncompleteMessage: 'Dirisha la kuingira likabidhiwa kabla ya uthibitishaji kukamilika.',
      signInFailed: 'Ingira ilishindwa',
      signInToRemoteGateway: 'Ingira kwa kituo ya mbali',
      signInWithProvider: provider => `Toonya na ${provider}`,
      identityProvider: 'msimamo wako wa utambuzi'
    }
  },
  notifications: {
    region: 'Arifa',
    hide: 'Ficha',
    show: 'Onyesha',
    more: count => `${count} ingĩ ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Futa vyote',
    dismiss: 'Ondoa arifa',
    details: 'Maelezo',
    copyDetail: 'Nakili maelezo',
    copyDetailFailed: 'Haikuweza kunakili maelezo ya arifa',
    backendOutOfDateTitle: 'Backend ya OpenAmer ni ya kale',
    backendOutOfDateMessage:
      'Backend yako ya OpenAmer ni ya kale kuliko desktop build hii na inaweza isishe kwa njia sahihi. Sasisha ili kuzishana.',
    installMethodUnsupportedTitle: 'Njia ya kufungulia haistandiki',
    updateOpenAmer: 'Sasisha OpenAmer',
    updateReadyTitle: 'Sasisho linawezekana',
    updateReadyMessage: count => `${count} ũgarũku mwerũ${count === 1 ? '' : 's'} ũrĩ ho.`,
    seeWhatsNew: 'Angalia mambo mapya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT inahitaji ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs imekataa API key (401).',
      gatewayAuthFailed: 'Uthibitishaji wa kituo kilishindwa — angalia API_SERVER_KEY yako.',
      methodNotAllowed:
        'Backend ya desktop imekataa ombi hilo (405 Njia Haijulikani). Jaribu kuanzisha upya OpenAmer Desktop.',
      microphonePermission: 'Ruha ya maikrofoni ilizukaliwa.',
      openaiRejectedApiKey: 'OpenAI imekataa API key.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI nĩyarega kĩhũũrĩro kĩa API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS inahitaji VOICE_TOOLS_OPENAI_KEY au OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Lenga utambuzi wa sauti ili kutumia hali ya sauti.',
      couldNotStartSession: 'Haikuweza kuanzisha kipindi cha sauti',
      microphoneAccessDenied: 'Ufikiaji wa maikrofoni umezukaliwa.',
      microphoneConstraintsUnsupported: 'Kifaa hiki haki supports vipingilio vya maikrofoni.',
      microphoneFailed: 'Maikrofoni ilishindwa',
      microphoneInUse: 'Maikrofoni tayari inatumika na programu nyingine.',
      microphonePermissionDenied: 'Ruha ya maikrofoni ilizukaliwa.',
      microphoneStartFailed: 'Haikuweza kuanzisha kurekodiwa kwa maikrofoni.',
      microphoneUnsupported: 'Mazingira haya haya supports kurekodiwa kwa maikrofoni.',
      noMicrophone: 'Hakuna maikrofoni iliyopatikana.',
      noSpeechDetected: 'Hakuna sauti iliyochambuliwa',
      playbackFailed: 'Kucheza sauti kulishindwa',
      recordingFailed: 'Kurekodi sauti kulishindwa',
      transcriptionFailed: 'Kuandika sauti kulishindwa',
      transcriptionUnavailable: 'Sauti ya kurekodi haipatikani bado.',
      tryRecordingAgain: 'Jaribu kurekodi tena.',
      unavailable: 'Sauti isiyopatikana'
    },
    native: {
      approvalTitle: 'Idhini inahitajika',
      approveAction: 'Idhinisha',
      rejectAction: 'Kataa',
      inputTitle: 'Uingizaji unahitajika',
      inputBody: 'OpenAmer anasubiri jibu lako.',
      turnDoneTitle: 'OpenAmer imekamilika',
      turnDoneBody: 'Jibu liko tayari.',
      turnErrorTitle: 'Mwisho umeshindwa',
      backgroundDoneTitle: 'Kazi ya nyuma imekamilika',
      backgroundFailedTitle: 'Kazi ya nyuma imeshindwa',
      creditsTitle: 'Mikopo'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Ũthondeki wa mĩhianano na mũbango wa kompiuta nĩũrathii na mbere — kĩrathi kĩa kũraya nĩkĩonekĩtwo (${reason}). Kũhĩũhĩria na GPU nĩkũhingĩtwo nĩguo kĩrathi gĩtige gũthitha.`
  },
  billingBlock: {
    titleOpenamer: 'nje ya Mikopo ya OpenAmer',
    titleProvider: provider => `Mbeca cia kũhũthĩra nĩithirĩte — ${provider}`,
    fallbackMessage: 'Akaunti yako imekwisha mikopo. Ongeza mikopo ili uendelee.',
    openBilling: 'Fungua bili',
    addCredits: 'Ongeza mikopo',
    dismiss: 'Ficha'
  },
  titlebar: {
    hideSidebar: 'Ficha sidebar',
    showSidebar: 'Onyesha sidebar',
    search: 'Tafuta',
    searchTitle: 'Tafuta majaribio, maoni, na vitendo',
    swapSidebarSides: 'Badilisha upande wa kando',
    swapSidebarSidesTitle: 'Badilisha majaribio na kivinjari faili',
    hideRightSidebar: 'Ficha sidebar ya kulia',
    showRightSidebar: 'Onyesha sidebar ya kulia',
    muteHaptics: 'Ficha sauti za kugusa',
    unmuteHaptics: 'Onyesha sauti za kugusa',
    openSettings: 'Fungua mipangilio',
    openStarmap: 'Fungua grafu ya kumbukumbu',
    openKeybinds: 'Vifaa vya haraka vya kibodi',
    layoutEditor: 'Mhariri wa mpangilio',
    layoutEditorTitle: 'Mhariri wa mpangilio — ⌘-click inarejesha mpangilio',
    minimize: 'Niniha',
    maximize: 'Neneha',
    closeWindow: 'Hura'
  },
  keybinds: {
    title: 'Vifaa vya haraka vya kibodi',
    subtitle: open => `Kanda njĩra ya kũhĩa nĩguo ũmĩgarũre · ${open} nĩĩcokagia gũtũra kĩbao gĩkĩ.`,
    search: 'Tafuta vifaa vya haraka…',
    rebind: 'Rekebisha',
    reset: 'Rejesha kwa default',
    resetAll: 'Rejesha zote',
    pressKey: 'Bofya ufunguo…',
    set: 'wege',
    conflictWith: label => `O nayo ĩrĩkĩtwo na “${label}”`,
    categories: {
      composer: 'Mwandishi',
      profiles: 'Majina',
      session: 'Kipindi',
      navigation: 'Usafirishaji',
      view: 'Mtazamo'
    },
    actions: {
      'keybinds.openPanel': 'Fungua njia za mkato za keyboard',
      'nav.commandPalette': 'Fungua palette ya amri',
      'nav.commandCenter': 'Fungua kitovu cha amri',
      'nav.settings': 'Fungua mipangilio',
      'nav.profiles': 'Fungua majina',
      'nav.skills': 'Fungua ujuzi',
      'nav.messaging': 'Fungua ujumbe',
      'nav.artifacts': 'Fungua vitu vya kale',
      'nav.cron': 'Fungua kazi zilizopangwa',
      'nav.agents': 'Fungua watendaji',
      'session.new': 'Kipindi kipya',
      'session.newTab': 'Kipindi kipya cha tab',
      'session.newWindow': 'Dirisha jipya',
      'session.next': 'Kipindi kijacho',
      'session.prev': 'Kipindi kilichotangulia',
      'session.slot.1': 'Badilisha kwenye kipindi cha karibuni 1',
      'session.slot.2': 'Badilisha kwenye kipindi cha karibuni 2',
      'session.slot.3': 'Badilisha kwenye kipindi cha karibuni 3',
      'session.slot.4': 'Badilisha kwenye kipindi cha karibuni 4',
      'session.slot.5': 'Badilisha kwenye kipindi cha karibuni 5',
      'session.slot.6': 'Badilisha kwenye kipindi cha karibuni 6',
      'session.slot.7': 'Badilisha kwenye kipindi cha karibuni 7',
      'session.slot.8': 'Badilisha kwenye kipindi cha karibuni 8',
      'session.slot.9': 'Badilisha kwenye kipindi cha karibuni 9',
      'session.focusSearch': 'Tafuta vipindi',
      'session.togglePin': 'Paka / paka mbali kipindi cha sasa',
      'workspace.newWorktree': 'Mti mpya wa kazi',
      'composer.focus': 'Kazia fikira mwandishi',
      'composer.modelPicker': 'Fungua chagua mfano',
      'composer.voice': 'Anza / acha mazungumzo ya sauti',
      'view.toggleSidebar': 'Geuza upande wa vipindi',
      'view.toggleRightSidebar': 'Geuza kivinjari cha faili',
      'view.toggleReview': 'Geuza dirisha la ukaguzi',
      'view.showFiles': 'Onyes kivinjari cha faili',
      'view.showTerminal': 'Cinca terminal',
      'view.newTerminal': 'Terminal njerũ',
      'view.nextTerminal': 'Terminal ĩrĩa ĩngĩ',
      'view.prevTerminal': 'Terminal ĩrĩa mbere',
      'view.closeTerminal': 'Hinga terminal',
      'view.terminalSelection': 'Tũma mĩcagũrũ ya terminal ku composer',
      'view.closeTab': 'Hinga tab',
      'view.reopenTab': 'Hingũra tab ĩrĩa yahingĩrũo',
      'view.flipPanes': 'Cincania mbica cia sidebar',
      'appearance.toggleMode': 'Cinca mwerũ / nduma',
      'profile.default': 'Cinca ũthiĩ profaili ya mũthĩni',
      'profile.switch.1': 'Cinca ũthiĩ profaili 1',
      'profile.switch.2': 'Cinca ũthiĩ profaili 2',
      'profile.switch.3': 'Cinca ũthiĩ profaili 3',
      'profile.switch.4': 'Cinca ũthiĩ profaili 4',
      'profile.switch.5': 'Cinca ũthiĩ profaili 5',
      'profile.switch.6': 'Cinca ũthiĩ profaili 6',
      'profile.switch.7': 'Cinca ũthiĩ profaili 7',
      'profile.switch.8': 'Cinca ũthiĩ profaili 8',
      'profile.switch.9': 'Cinca ũthiĩ profaili 9',
      'profile.switch.10': 'Cinca ũthiĩ profaili 10',
      'profile.switch.11': 'Cinca ũthiĩ profaili 11',
      'profile.switch.12': 'Cinca ũthiĩ profaili 12',
      'profile.switch.13': 'Cinca ũthiĩ profaili 13',
      'profile.switch.14': 'Cinca ũthiĩ profaili 14',
      'profile.switch.15': 'Cinca ũthiĩ profaili 15',
      'profile.switch.16': 'Cinca ũthiĩ profaili 16',
      'profile.switch.17': 'Cinca ũthiĩ profaili 17',
      'profile.switch.18': 'Cinca ũthiĩ profaili 18',
      'profile.next': 'Profaili ĩrĩa ĩngĩ',
      'profile.prev': 'Profaili ĩrĩa mbere',
      'profile.toggleAll': 'Cinca kĩoneki kĩa profaili ciothe',
      'profile.create': 'Thondeka profaili',
      'composer.send': 'Tũma ũhoro',
      'composer.newline': 'Ingiza mũhari mwerũ',
      'composer.steer': 'Ongorora mũthirũ ũrĩa ũrĩho',
      'composer.queue': 'Ikia ũhoro kĩrũrĩĩ',
      'composer.sendQueued': 'Tũma mũthirũ ũrĩa ũngĩ ũrĩ kĩrũrĩĩ',
      'composer.mention': 'Regeeria mafaili, folda, URLs',
      'composer.slash': 'Paleti ya macĩrĩo ma slash',
      'composer.help': 'Msaada wa haraka',
      'composer.history': 'Kipindi cha popover / historia',
      'composer.cancel': 'Funga popover · kufuta'
    }
  },
  language: {
    label: 'Lugha',
    description: 'Chagua lugha ya desktop.',
    saving: 'Kuhifadhi lugha…',
    saveError: 'Lugha update imeshindwa',
    switchTo: 'Badilisha lugha',
    searchPlaceholder: 'Tafuta lugha…',
    noResults: 'Hakuna lugha zilizopatikana'
  },
  settings: {
    closeSettings: 'Funga mipangilio',
    exportConfig: 'Ruta mĩbango',
    importConfig: 'Rehe mĩbango',
    resetToDefaults: 'Sasisha default',
    resetConfirm: 'Cokia mĩbango yothe ta ya OpenAmer ya mbere?',
    exportFailed: 'Export imeshindwa',
    resetFailed: 'Reset imeshindwa',
    nav: {
      providers: 'Watoa huduma',
      providerAccounts: 'Akaunti',
      providerApiKeys: 'Hingo cia API',
      providerCustomEndpoints: 'Endpoints za kibinafsi',
      gateway: 'Mũrango',
      apiKeys: 'Vifaa & funguo',
      keybinds: 'Vifupisho vya keyboard',
      keysTools: 'Vifaa',
      keysSettings: 'Mipangilio',
      mcp: 'MCP',
      archivedChats: 'Mazungumzo yaliyohifadhiwa',
      about: 'Kuhusu',
      billing: 'Malipo',
      notifications: 'Menyithio',
      plugins: 'Mĩongerero',
      groups: {
        chat: 'Mĩrĩrĩrio na mĩcũko',
        connect: 'Ũhũthĩri na mĩhũri',
        behavior: 'Mũtugo',
        surface: 'Kĩoneki',
        system: 'Mũtaratara'
      },
      appearanceViews: {
        display: 'Kũonania',
        language: 'Rũthiomi',
        pet: 'Mũrata',
        theme: 'Mũhianĩre'
      },
      modelViews: {
        main: 'Mũbango mũnene',
        fallback: 'Mĩbango ya kũcoka',
        auxiliary: 'Mĩbango ya ũteithio',
        subagents: 'Atũmwo a thĩinĩ',
        moa: 'Mũtangano wa Atũmwo'
      }
    },
    plugins: {
      title: 'Plugins desktop',
      blurb:
        'UI extensions loaded katika programu hii — bundled na build, au dropped katika folder desktop-plugins (ikiwa ni zile ambazo OpenAmer anaandika). Kuzima unloads plugin live na survives restart.',
      count: n => `${n} nĩciigĩtwo`,
      openFolder: 'Fungua folda ya plugins',
      rescan: 'Re-scan',
      reveal: 'Kuonyesha katika meneja faili',
      enable: 'Washa',
      disable: 'Zima',
      failed: 'imeshindwa',
      empty: 'Gũtirĩ mĩongerero ya desktop ĩtabĩtwo rĩu.',
      kinds: {
        bundled: 'ĩrĩ hamwe',
        disk: 'disk-inĩ',
        runtime: 'Ũrũmi'
      },
      manage: 'Rũrũrũ rwa plugin cia agent'
    },
    notifications: {
      title: 'Menyithio',
      intro:
        'Menyithio ya desktop ya kĩmĩrĩ, itharĩ hamwe na toasts cia thĩinĩ wa app. Ici nĩ cia kĩndũ — kompiuta o yothe ĩhũthĩra mĩbango yayo.',
      enableAll: 'Rekeria menyithio',
      enableAllDesc: 'Kĩhingo kĩnene. Hinda gĩkĩ nĩguo menyithio ciothe ciĩ thĩinĩ ithikĩre.',
      focusedHint: 'Menyithio cia kũrĩka ciumĩkaga tu gĩkĩa OpenAmer arĩ background.',
      kinds: {
        approval: {
          label: 'Ũrũmĩrĩri nĩ gũkenere',
          description: 'Komandi ĩrĩgĩte nĩguo ũrũmĩrĩre kana ũrege.'
        },
        input: {
          label: 'Kũingiza nĩ gũkenere',
          description: 'OpenAmer ũrĩũkĩte kĩũria kana nĩ gũkenere password kana kĩhitho.'
        },
        turnDone: {
          label: 'Mũcokio nĩ tayari',
          description: 'Mũthĩngĩrĩ ũrĩkĩte gĩkĩa OpenAmer arĩ background.'
        },
        turnError: {
          label: 'Mũthĩngĩrĩ ũhĩtĩte',
          description: 'Mũthĩngĩrĩ ũrĩkĩte na kĩĩhĩtio.'
        },
        backgroundDone: {
          label: 'Wĩra wa background ũrĩkĩte',
          description: 'Komandi ya terminal ĩrĩa yarĩ background nĩ ĩrĩkĩte.'
        },
        credits: {
          label: 'Menyithio cia krediti',
          description: 'Ũhoti wa krediti nĩ gũthimĩtio kana gũcoketio.'
        }
      },
      test: 'Tũma menyithio ya kĩgero',
      testTitle: 'OpenAmer',
      testBody: 'Menyithio nĩ irĩ kũrũma.',
      testSent:
        'Kĩgero kĩtũmĩtio. Angĩkorwo gũtirĩ kĩndũ kĩonekaga, rora ũhoti wa menyithio wa OS yaku na Focus/Do Not Disturb.',
      testUnsupported: 'Sistĩmu ĩno ndĩhũthĩraga menyithio ya kĩmĩrĩ.',
      completionSoundTitle: 'Mũgambo wa kũrĩka',
      completionSoundDesc: 'Ĩhũũraga gĩkĩa mũthĩngĩrĩ wa agent ũrĩkĩte. Chagua preset na ũmone haha.',
      completionSoundPreview: 'Rora'
    },
    sections: {
      model: 'Modeli',
      chat: 'Hũũrana',
      appearance: 'Mũoneki',
      workspace: 'Kĩharo kĩa wĩra',
      safety: 'Ũgitĩ',
      memory: 'Kĩririkano na Mũtaratara',
      voice: 'Mũgambo',
      advanced: 'Mbere'
    },
    searchPlaceholder: {
      about: 'Ũndũ wa OpenAmer Desktop',
      config: 'Caria mĩbango...',
      gateway: 'Ũhuĩ wa Gateway...',
      keys: 'Caria thũmbĩ cia API...',
      mcp: 'Caria seva cia MCP...',
      sessions: 'Caria mĩcemanio mĩthirĩte...'
    },
    modeOptions: {
      light: {
        label: 'Mwerũ',
        description: 'Mesũ cia desktop mwerũ'
      },
      dark: {
        label: 'Mũĩndũ',
        description: 'Kĩharo kĩa wĩra kĩa mwerũ mũnene'
      },
      system: {
        label: 'Mũtaratara',
        description: 'Ũmĩrĩre mũonekano wa OS'
      }
    },
    appearance: {
      title: 'Mũonekano',
      intro:
        'Aya nĩ mĩbango ya kũonanĩria ya desktop gĩkĩ. Mũtaratara nĩũgũtũma mwerũ; rangi nĩyo ĩgũtũma palette ya accent na mũonekano wa chat.',
      colorMode: 'Mũtaratara wa Rangi',
      colorModeDesc: 'Chagua mũtaratara ũtarĩ ũguĩka kana ũtĩkĩrie OpenAmer ũmĩrĩre mũbango wa mũtaratara waku.',
      toolViewTitle: 'Kũonanĩria Kũĩta kwa Kĩrũũ',
      toolViewDesc: 'Kĩũmĩ kĩhĩtĩte payloads cia kĩrũũ cia mũbango; Ũhũthĩku ũonanĩria input/output yothe.',
      uiScaleTitle: 'Ũkũũ wa UI',
      uiScaleDesc: (percent: number) =>
        `Ĩnenehagia kana ĩnyihagia maandĩko na ciĩhuthĩro thĩinĩ wa thafuti yothe. Cmd/Ctrl hamwe na +, - na 0 no ihũthĩke o na cio. Rĩu: ${percent}%.`,
      translucencyTitle: 'Ũũkũ wa Window',
      translucencyDesc: 'Ona desktop yaku kũrĩa window yothe. macOS na Windows gĩkĩ.',
      backdropTitle: 'Mũthĩnĩ wa Chat',
      backdropDesc: 'Kĩũmĩ kĩa mũũri kĩrĩa kĩrĩ thĩnĩ ya mahũũnĩro.',
      embedsTitle: 'Embeds cia thĩnĩ',
      embedsDesc:
        'Previews cia ũũgĩ hĩkaga kuuma sites cia andũ angĩ (YouTube, X, …). Ũria ũonanĩria kĩũmĩ nginya ũtĩkĩria kĩmwe kĩmwe; Ciothe hĩkaga ũtũũku; Hĩndĩ ĩgũtũma links cia mũbango.',
      embedsAsk: 'Ũria',
      embedsAlways: 'Ciothe',
      embedsOff: 'Hĩndĩ',
      embedsReset: (count: number) => `Cookia ${count} ĩtĩkĩrĩtio ${count === 1 ? 'service' : 'services'}`,
      product: 'Kĩũmĩ',
      productDesc: 'Ũhũthĩku wa kĩrũũ wa kĩũndũ kĩa andũ na mũtaratara mũnaũni.',
      technical: 'Ũhũthĩku',
      technicalDesc: 'Hĩka args/results cia kĩrũũ cia mũbango na ũndũ wa thĩnĩ.',
      themeTitle: 'Rangi',
      themeDesc: 'Palettes cia desktop gĩkĩ. Mũtaratara ũchagũrĩtwo ũhũthĩkaga igũrũ.',
      themeProfileNote: profile =>
        `Nĩĩhĩtwo nĩ ũndũ wa kĩranga kĩa ${profile} — o kĩranga gĩkoragwo na mũhianĩre wakĩo.`,
      installTitle: 'Hĩka kuuma VS Code',
      installDesc:
        'Bandika ID ya extension ya Marketplace (kĩonereria dracula-theme.theme-dracula) nĩguo ũgarũre theme yayo ya rangi ta palette ya desktop.',
      installPlaceholder: 'mũcithania.kĩongere',
      installButton: 'Handa',
      installing: 'Ĩrĩhandwo…',
      installError: 'Tiũhota kũhanda theme ĩyo.',
      installed: name => `“${name}” nĩĩigĩtwo.`,
      removeTheme: 'Ruta theme',
      importedBadge: 'Ĩkĩnjirwo',
      pet: {
        title: 'Nyamũ ya mũciĩ',
        intro:
          'Tũra mascot ya petdex ĩrĩ na mwĩthĩa ĩrĩa ĩgũtũũra igũrũ wa app na ĩgũcokia mahũtĩro mũrĩa OpenAmer arĩkaga — ĩgũtungata rĩrĩa tũmĩthĩrĩti twahũthĩka, ĩgũkena rĩrĩa gũtĩĩ na ũhoro, na ĩgũmũrĩka rĩrĩa kũrĩ mahĩtĩa.',
        restartHint:
          'Nyamũ cia mũciĩ cĩthũrĩte kũhĩtũkio — app ĩrĩa ĩrĩkũgamba yambĩrĩirie mbere ya feature ĩno kĩongerwo. Ruta OpenAmer na ũmũkĩre, nĩguo ũcoke gũkũ.',
        on: 'Ĩrĩ',
        off: 'Ĩtĩrĩ',
        scaleTitle: 'Ũnene',
        scaleDesc: 'Hindũra ũnene wa mascot ĩrĩa ĩgũtũũra. Ĩhũthĩka gũcoka kũrĩa kwothe hĩndĩ ĩmwe.',
        roamTitle: 'Tũũra',
        roamDesc: 'Rekera nyamũ ĩgũtũũra thĩinĩ wa window yĩĩkĩ rĩrĩa ĩtĩrĩ kũhũthĩka.',
        chooseTitle: 'Thuura nyamũ ya mũciĩ',
        chooseDesc: 'Kũthuura ĩmwe kũĩhandaga (mũhaka bata) na gũĩtũma ĩrĩ mũhũthĩri.',
        searchPlaceholder: 'Roria nyamũ cia mũciĩ…',
        unreachable: 'Tiũhota kũgĩa na gallery ya petdex. Rora connection yaku na ũcoke ũhĩndũre page ĩno.',
        noMatch: query => `Gũtirĩ nyamũ cia mũciĩ ciiganaine na "${query}".`,
        installedTag: 'handĩtwo',
        generatedTag: 'Ĩbũkĩtwo',
        countCapped: (cap, total) => `Kuonania ${cap} cia ${total} — andĩka nĩguo ũnyihie mũigana.`,
        count: n => `${n} nyamũ ya mũciĩ${n === 1 ? '' : 's'}.`,
        uninstall: name => `Eheria ${name}`,
        delete: name => `Tharia ${name}`,
        deleteTitle: name => `Tharia ${name}?`,
        deleteBody: 'Ĩno ĩrũtaga nyamũ nginya tene — ndĩngĩhandwo rĩngĩ.',
        deleteConfirm: 'Ruta',
        rename: name => `Garũra rĩĩtwa rĩa ${name}`,
        renameTitle: 'Ĩta nyamũ rĩĩtwa rĩngĩ',
        renamePlaceholder: 'Ĩta nyamũ yaku rĩĩtwa',
        renameSave: 'Bũkĩria',
        exportPet: name => `Ruta ${name} nja`,
        adoptFailed: slug => `Gũtiarahoteka kwamũkĩra ${slug}`,
        uninstallFailed: slug => `Gũtiarahoteka kũruta ${slug}`,
        renameFailed: slug => `Gũtiarahoteka kũgarũra rĩĩtwa rĩa ${slug}`,
        exportFailed: slug => `Gũtiarahoteka kũruta ${slug} nja`,
        noneAvailable: 'Gũtĩrĩ nyamũ cia mũciĩ cĩrĩho cia kũmĩkĩra hĩndĩ ĩno.',
        turnOnFailed: 'Tiũhota kũmĩkĩra nyamũ.',
        turnOffFailed: 'Tiũhota kũmĩtĩrĩria nyamũ.'
      },
      themeDescriptions: {
        cyberpunk: 'Ũrũrũ wa neon igũrũ rĩa mũirũ — mũthia wa matrix',
        ember: 'Crimson na bronze cia ũrũrũ — mĩgambo ya forge',
        midnight: 'Bulu ya mũnyamũ wa violet na accents cia thĩni',
        mono: 'Grayscale ĩtheru — mũnini na ĩhaarĩtie',
        openamer: 'Neutrals cia glass na accents cia bulu cia OpenAmer',
        'openamer-2026': 'Rangi za kijivu, hatua za karibu nyeusi, mwandishi wa kapsula — kiwango cha 2026',
        slate: 'Bluu ya slate baridi — mandhari ya msanidi iliyolenga',
        'openamer-2027': 'Kikuyu kĩrĩrĩ, obsidian gwa kĩrĩrĩ, moja ya sinia — mwega wa 2027'
      },
      themeSearchPlaceholder: 'Tafuta mandhari zako au Soko la VS Code…',
      themeMarketplaceTag: 'Kutoka Soko la VS Code'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ya Metha',
      version: value => `Rũgano ${value}`,
      versionUnavailable: 'Version ndĩrĩho',
      updates: 'Mĩhĩtũkĩre',
      checkNow: 'Rora rĩu',
      checking: 'Ĩrĩkũrora…',
      seeWhatsNew: 'Rora maũndũ marĩa maũrũ',
      updateNow: 'Hĩtũkĩria rĩu',
      releaseNotes: 'Mabũĩ ma release',
      onLatest: 'Ũrĩ kũrĩ version ĩrĩa njerũ.',
      installing: 'Mũhĩtũkĩre ũrĩkũhandwo rĩu.',
      cantUpdate: 'Kĩigo gĩkĩ gĩtingĩhota kwĩhĩndũra kuuma thĩinĩ wa mũhũthĩri.',
      cantReach: 'Tũtingĩahotire kũgĩa na mũtũngĩri wa mĩhĩndũro.',
      tapCheck: 'Kanda Tinga rĩu nĩguo ũcaria mĩhĩndũro.',
      updateReady: count => `Mũgarũro mwerũ nĩ wĩhaarĩrie (ũrĩ na magarũrũko ${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Yacungũzirwo mũico ${age}`,
      justNowSuffix: '· rĩu rĩu',
      automaticUpdates: 'Mĩhĩndũro ya otomatiki',
      automaticUpdatesDesc: 'OpenAmer icaria mĩhĩndũro otomatiki thĩinĩ na ikũmenyithia rĩrĩa ĩmwe ĩrĩ tayari.',
      branchCommit: (branch, commit) => `Rũhonge ${branch} · Ũigĩre ${commit}`,
      never: 'hatarĩ hĩndĩ',
      justNow: 'rĩu rĩu',
      minAgo: count => `Ndagĩka ${count} ithirĩte`,
      hoursAgo: count => `Mathaa ${count} mathirĩte`,
      daysAgo: count => `Matukũ ${count} mathirĩte`
    },
    config: {
      none: 'Gũtirĩ',
      noneParen: '(gũtirĩ)',
      builtinOnly: 'Ya thĩinĩ o ĩyo',
      notSet: 'Ti ĩhĩngĩte',
      commaSeparated: 'mĩgwanĩto ĩtiganĩtie na koma',
      loading: 'Gũthoma mĩbango ya OpenAmer...',
      emptyTitle: 'Gũtirĩ kĩndũ kĩa gũthondeka',
      emptyDesc: 'Kĩrĩmĩ gĩkĩ gĩtirĩ mĩbango ĩngĩhĩndũrĩka.',
      failedLoad: 'Mĩbango ndĩahotire gũthomwa',
      autosaveFailed: 'Kũhĩnga kwa otomatiki ndĩahotire',
      imported: 'Mĩbango nĩ yĩngĩrĩtio',
      invalidJson: 'JSON ya mĩbango ndĩrĩ mwega',
      keepAwakeTitle: 'Tigĩrĩria kompyuta ĩtarĩra',
      keepAwakeDesc: 'Tigĩrĩria mũchini ũyũ kũrĩra nĩguo mĩtũkĩ ya ũtukũ ĩendelee. Kĩratũ gĩtingĩhota gũhũthia.'
    },
    credentials: {
      pasteKey: 'Ĩka kĩhũngĩro',
      pasteLabelKey: label => `Batĩka rũfungũ rwa ${label}`,
      optional: 'Ti mũhĩngĩre',
      enterValueFirst: 'Ĩngĩra mũgwanĩto mbere.',
      couldNotSave: 'Ndĩahotire kũhĩnga ũmenyikĩri.',
      remove: 'Ruta',
      getKey: 'Nora kĩhũngĩro',
      saving: 'Gũhĩnga'
    },
    envActions: {
      actionsFor: label => `Ciĩko cia ${label}`,
      credentialActions: 'Mĩtũkĩ ya ũmenyikĩri',
      manageInKeys: 'Rangĩrĩra mu API Mĩhũngĩro',
      docs: 'Mĩhũthĩre',
      hideValue: 'Hitha mũgwanĩto',
      revealValue: 'Ororia mũgwanĩto',
      replace: 'Hĩndũra',
      set: 'Hĩnga',
      clear: 'Thũrania'
    },
    gateway: {
      loading: 'Gũthoma mĩbango ya kĩhingo...',
      unavailableTitle: 'Mĩbango ya kĩhingo ndĩrĩ ho',
      unavailableDesc: 'Kĩhingo kĩa IPC kĩa desktop gĩtiororagia mĩbango ya kĩhingo.',
      title: 'Uhusikani wa Kijiji',
      envOverride: 'kubatilisha mazingira',
      intro:
        'OpenAmer Desktop inanzisha kijiji chake cha ndogo kwa default. Tumia kijiji cha mbali unapotaka programu hii kudhibiti OpenAmer backend inayoendelea kwenye kompyuta nyingine au nyuma ya mchakato wa kuaminika. Chagua wasifu hapa chini ili kipewe kijiji chake cha mbali.',
      appliesTo: 'Inatumika kwa',
      allProfiles: 'Wasifu wote',
      defaultConnection: 'Uhusikani wa default kwa kila wasifu ambao hana mabadiliko yake mwenyewe.',
      profileConnection: profile =>
        `Mũhũrĩrĩre ũhũ ũhũthagĩrwo tu rĩrĩa “${profile}” nĩguo mũhianĩre ũrĩa ũratherema. Thuura Hũthĩra mũrango wa kĩambĩrĩria nĩguo weherie mũgarũro waguo.`,
      envOverrideTitle: 'Mabadiliko ya mazingira yanadhibiti kikaizi hiki cha desktop.',
      envOverrideDesc:
        'Ondoa OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN ili kutumia mpangilio ulioko hapa chini.',
      modeTitle: 'Mode ya uunganisho',
      localTitle: 'Gateway ya ndani',
      localDesc:
        'Anza backend ya kibinafsi ya OpenAmer kwenye localhost. Hii ni default na inafanya kazi bila mtandao.',
      inheritTitle: 'Tumia gateway default',
      inheritDesc: 'Ondoa override hii ya profile na tumia uunganisho default.',
      remoteTitle: 'Gateway ya mbali',
      remoteDesc: 'unganisha shell ya desktop hii kwa backend ya OpenAmer ya mbali.',
      remoteAuthHint:
        'Gateways zilizowezeshwa hutumia OAuth au jina la mtumiaji na neno la siri; zile zilizowekwa mwenyewe zinaweza kutumia token ya session.',
      cloudTitle: 'Itu rĩa OpenAmer',
      cloudDesc:
        'Jisajili mara moja kwa OpenAmer Cloud na chagua kutoka kwa wakala kwenye akaunti yako — hakuna URL daire ya kuingiza.',
      cloudSignInTitle: 'Itu rĩa OpenAmer',
      cloudSignIn: 'Jisajili kwa OpenAmer Cloud',
      cloudSignedIn: 'Umewajisajili kwa OpenAmer Cloud',
      cloudNeedsSignIn: 'Jisajili kwa OpenAmer Cloud ili kugundua wakala kwenye akaunti yako.',
      cloudSignedInDesc: 'Umewajisajili. Chagua wakala chini; kikao kinasasishwa kiotomatiki.',
      cloudAgentsTitle: 'Wakala wako',
      cloudOrgPickerTitle: 'Chagua shirika',
      cloudOrgSelect: 'Chagua',
      cloudOrgChange: 'Badilisha shirika',
      cloudOrgRole: role => `Wĩra: ${role}`,
      cloudLoadingAgents: 'Inakusubiri wakala wako…',
      cloudNoAgents: {
        before: 'Hakuna wakala aliyopatikana kwenye akaunti hii. Fanyia moja katika',
        linkText: 'portal ya OpenAmer',
        after: 'kisha sasisha.'
      },
      cloudRefresh: 'Sasisha',
      cloudConnect: 'unganisha',
      cloudConnecting: 'Inaunganisha…',
      cloudDiscoverFailed: 'Haikuweza kupakia wakala wa OpenAmer Cloud',
      cloudConnectFailed: 'Haikuweza kuunganisha kwa wakala huo',
      cloudSignInFailed: 'Jisajili kwa OpenAmer Cloud kulitolea shida',
      cloudSignedOutTitle: 'Umeondolewa usajili kutoka OpenAmer Cloud',
      cloudSignedOutMessage: 'Imesafisha kikao cha OpenAmer Cloud.',
      cloudConnectedTitle: 'Imeunganishwa',
      cloudConnectedPill: 'Imeunganishwa',
      cloudConnectedTo: name => `Nĩĩhũrĩirwo na ${name}.`,
      cloudAgentProvisioning: 'Inatengeneza…',
      cloudStatusLabel: status => `Ũhoro: ${status}`,
      remoteUrlTitle: 'URL ya mbali',
      remoteUrlDesc:
        'URL ya msingi kwa backend dashibodi ya mbali. Mabandari ya njia yanasaidiwa, kwa mfano /openamer.',
      probing: 'Inakagua jinsi gateway hii inavyothibitisha…',
      probeError: 'Haikuweza kufikia gateway hii bado. Angalia URL — njia ya uthibitishaji itaonekea mara itakapojibu.',
      signedIn: 'Umewajisajili',
      signIn: 'Jisajili',
      signOut: 'Tokoka',
      signInWith: provider => `Toonya na ${provider}`,
      authTitle: 'Uthibitishaji',
      authSignedInPassword:
        'Kijiji hiki hutumia jina la mtumiaji na nenosiri. Umeingia; kikaizi kinajisasisha kwa automatic.',
      authSignedInOauth: 'Kijiji hiki hutumia OAuth. Umeingia; kikaizi kinajisasisha kwa automatic.',
      authNeedsPassword:
        'Kijiji hiki hutumia jina la mtumiaji na nenosiri. Ingia ili kuidhinisha programu hii ya desktop.',
      authNeedsOauth: provider =>
        `Kĩhingo gĩkĩ kĩhũthagĩra OAuth. Toonya na ${provider} nĩguo wĩtĩkĩrie apu ĩno ya kompiuta.`,
      tokenTitle: 'Alama ya kikaizi',
      tokenDesc:
        'Alama ya kikaizi inayotumika kwa dashboard kwenye ufikiaji wa REST na WebSocket. Acha tupu ili kuendelea kutumia alama iliyohifadhiwa.',
      existingToken: value => `Kĩmenyithia kĩrĩho ${value}`,
      savedToken: 'imehifadhiwa',
      pasteSessionToken: 'Bandika alama ya kikaizi',
      testRemote: 'Jaribu mbali',
      saveForRestart: 'Hifadhi kwa restart inayofuata',
      saveAndReconnect: 'Hifadhi na uunganishe tena',
      diagnostics: 'Uchunguzi',
      diagnosticsDesc: 'Onyesha `desktop.log` kwenye kihisi cha faili zako — hii ina faa kijiji kinapokosa kuanzisha.',
      openLogs: 'Fungua kumbukumbu',
      incompleteTitle: 'Kijiji cha mbali hakijakuwa kamili',
      incompleteSignIn: 'Weka URL ya mbali na uingie kabla ya kubadilisha kwenye mbali.',
      incompleteToken: 'Weka URL ya mbali na alama ya kikaizi kabla ya kubadilisha kwenye mbali.',
      incompleteSignInTest: 'Weka URL ya mbali na uingie kabla ya kujaribu.',
      incompleteTokenTest: 'Weka URL ya mbali na alama ya kikaizi kabla ya kujaribu.',
      enterUrlFirst: 'Weka URL ya mbali kwanza.',
      restartingTitle: 'Uhusikani wa kijiji unaj restart',
      savedTitle: 'Mipangilio ya kijiji imehifadhiwa',
      restartingMessage:
        'OpenAmer Desktop itaunganisha tena kwa kutumia mipangilio iliyohifadhiwa — programu itabaki wazi.',
      savedMessage: 'Imehifadhiwa kwa restart inayofuata.',
      connectedTo: (baseUrl, version) => `Nĩĩhũnganĩtio na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Kijiji cha mbali kinafikika',
      signedOutTitle: 'Umetoka',
      signedOutMessage: 'Kikaizi cha kijiji cha mbali kimefutwa.',
      failedLoad: 'Mipangilio ya kijiji haikuweza kupakiwa',
      signInFailed: 'Kuingia kumefailika',
      signOutFailed: 'Kuuma nĩ gũtĩkĩrĩte',
      testFailed: 'Kũgeria kĩhingo kĩa kũraya nĩ gũtĩkĩrĩte',
      applyFailed: 'Ti ũhoro wa kũhũthĩra mĩbango ya kĩhingo',
      saveFailed: 'Ti ũhoro wa kũhĩka mĩbango ya kĩhingo',
      sshTitle: 'Hũnga na SSH',
      sshDesc:
        'OpenAmer nĩ ĩrũgamĩte kũrĩ mũthĩni wa kũraya na SSH na ĩhũthĩrĩte tunnel harĩ app ĩno — gũtirĩ kĩndũ kĩa kũmbĩrĩria kana kũhũra. Nĩĩhũthĩra SSH ya kĩũrĩ kũrĩ host.',
      sshTrustHint: 'Kĩũrĩ kĩa mbere kĩa host kĩhĩtĩkĩrĩtie na kĩhĩtĩkĩrĩtie; mĩtũndũ ĩngĩ ĩthĩnĩte nĩ ĩhĩtĩkĩrĩte.',
      sshHostTitle: 'Mũtugĩ',
      sshHostDesc: 'user@host, kana alias ya Host kuuma ~/.ssh/config.',
      sshHostPick: 'Thuura host…',
      sshHostPickTitle: 'Mũtugĩ',
      sshHostPickDesc: 'Alias ya Host kuuma ~/.ssh/config, kana Custom nĩguo ũandĩke ĩmwe.',
      sshHostCustom: 'Custom (andĩka na guoko)…',
      sshUserTitle: 'Mũhũthĩri',
      sshUserDesc: 'Hatirĩ = ~/.ssh/config kana mũhũthĩri waku wa rĩĩrĩ.',
      sshUserPlaceholder: 'kuuma ~/.ssh/config',
      sshPortTitle: 'Mũrango',
      sshPortDesc: 'Hatirĩ = 22 kana port ya ~/.ssh/config.',
      sshKeyTitle: 'Faili ya kĩũrĩ',
      sshKeyDesc: 'Njĩra ya key ya mwene. Hatirĩ = ssh-agent kana ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Njĩra ya OpenAmer (ĩhĩtĩkĩrĩte)',
      sshOpenAmerPathDesc: 'Njĩra ĩrĩa ĩhĩĩte ya binary ya openamer kũrĩ kũraya. Hatirĩ = auto-detect.',
      sshOpenAmerPathPlaceholder: 'kwĩmenyera',
      sshTestConnection: 'Geria SSH',
      sshConnect: 'Hũnga',
      sshButtonsHint: 'Hĩka gũtĩkĩrĩka rĩrĩa ũrũgamĩte. Hũnga ũhũnga rĩĩrĩ.',
      sshReachable: (host, platform) => `Nĩĩkinyĩrĩku: ${host} (${platform}) — OpenAmer nĩĩonekire`,
      sshIncompleteHost: 'Andĩka host ya SSH mbere ya kũhũnga.',
      sshErrUnreachable: 'Ti ũhoro wa kũhũta host ĩyo na SSH. Rora host, port, na network yaku.',
      sshErrAuth:
        'Kũhĩtĩkĩrĩka kwa SSH nĩ gũtĩkĩrĩte. Hĩka key yaku mũhĩtĩkĩrĩki wa ssh-agent (ssh-add) kana ĩkie IdentityFile in ~/.ssh/config — OpenAmer ĩhũthĩrĩte ssh non-interactively.',
      sshErrHostKey:
        'Key ya host nĩ ĩGŨKĨTE kuuma rĩrĩa wahũnga mũthĩnĩ. Rora kana ĩno nĩ yĩtĩkĩrĩte, hĩndĩ ĩyo hũthĩra ssh-keygen -R <host> na ũhũnge rĩngĩ.',
      sshErrNotInstalled:
        'OpenAmer ndĩrĩ kũhĩtĩkĩrĩka kũrĩ host ya kũraya. Ĩhĩke kuo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kana ũkie njĩra ya OpenAmer.',
      sshErrPlatform:
        'Platform ya kũraya ndĩrĩ kũhũthĩrĩka. OpenAmer Desktop SSH mode nĩhũthĩrĩte Linux, macOS, na Windows remote hosts.',
      sshErrTimeout: 'Kũhũnga SSH nĩgũthirĩte. Host no ĩtĩkĩrĩke kana ĩrĩte tũrĩ.',
      sshErrUpdateRequired: 'Hĩndũrĩra OpenAmer kũrĩ host ya kũraya mbere ya kũhũnga na Desktop SSH.',
      sshErrUnknown: 'Kũhũnga SSH nĩ gũtĩkĩrĩte.'
    },
    keys: {
      loading: 'Gũthĩnja API keys na credentials...',
      failedLoad: 'Gũthĩnja API keys nĩ gũtĩkĩrĩte',
      empty: 'Gũtirĩ kĩndũ kĩhĩtĩkĩrĩtie gĩcũnĩ ĩno.'
    },
    mcp: {
      loading: 'Nĩ gũthĩnja server cia MCP...',
      failedLoad: 'Kũthĩnja config ya MCP nĩ kũhĩtĩte',
      nameRequiredTitle: 'Rĩĩtwa nĩ rĩa bata',
      nameRequiredMessage: 'Ĩha server ĩno ya MCP key ya config.',
      objectRequired: 'Config ya server nĩĩgĩrĩire gũkorwo nĩ object ya JSON',
      invalidJson: 'JSON ya MCP ndĩrĩ wega',
      saveFailed: 'Kũiga nĩ kũhĩtĩte',
      removeFailed: 'Kũruta nĩ kũhĩtĩte',
      gatewayUnavailableTitle: 'Gateway ndĩrĩ ho',
      gatewayUnavailableMessage: 'Ũnga gateway rĩngĩ mbere yo gũthĩnja MCP rĩngĩ.',
      reloadedTitle: 'Tools cia MCP nĩ cithĩnjĩtwo rĩngĩ',
      reloadedMessage: 'Schemas njerũ cia tools nĩ cihũthĩkaga ihũthĩro njerũ.',
      reloadFailed: 'Kũthĩnja MCP rĩngĩ nĩ kũhĩtĩte',
      savedTitle: 'Server ya MCP nĩ ĩigĩtĩo',
      savedMessage: name => `${name} nĩĩhũthagĩra thuutha wa gũcokia MCP.`,
      newServer: 'Server njerũ',
      reload: 'Thĩnja MCP rĩngĩ',
      reloading: 'Nĩ gũthĩnja rĩngĩ...',
      emptyTitle: 'Gũtirĩ server cia MCP',
      emptyDesc: 'Ongerera server ya stdio kana HTTP nĩguo uhũthĩre tools cia MCP.',
      disabled: 'ndĩhũthĩkĩte',
      editServer: 'Hindũra server',
      name: 'Rĩĩtwa',
      serverJson: 'JSON ya server',
      remove: 'Ruta',
      saveServer: 'Iga server',
      test: 'Gerera kũhũngana',
      testing: 'Nĩ gũgerera...',
      testOk: count => `Nĩĩhũnganĩtio — ${count} kĩndũ gĩa wĩra${count === 1 ? '' : 's'} kĩrĩho`,
      testFailed: 'Kũhũngana nĩ kũhĩtĩte',
      enableServer: name => `Etĩkĩria ${name}`,
      disableServer: name => `Thimia ${name}`,
      serverEnabled: name => `${name} nĩĩakĩtwo — nĩĩgũtũmĩka icunjĩ-inĩ njerũ cia wĩra.`,
      serverDisabled: name => `${name} nĩĩthimĩtwo — nĩĩgũtũmĩka icunjĩ-inĩ njerũ cia wĩra.`,
      toggleFailed: name => `Gũtirĩ hotekete kũgarũra ${name}`,
      tabServers: 'Server',
      tabCatalog: 'Rũthathai',
      catalogLoading: 'Nĩ gũthĩnja catalog ya MCP...',
      catalogLoadFailed: 'Kũthĩnja catalog ya MCP nĩ kũhĩtĩte',
      catalogEmpty: 'Gũtirĩ maandĩko ma catalog.',
      catalogInstalled: 'Nĩ ĩigĩtĩo',
      catalogEnabled: 'Nĩ ĩhũthĩkĩte',
      catalogNeedsInstall: 'Nĩ ĩenda gũthondekwa',
      catalogInstall: 'Iga',
      catalogInstalling: 'Nĩ gũiga...',
      catalogInstallStarted: name => `Kũĩkĩra ${name}... nĩĩgũtũmĩka icunjĩ-inĩ njerũ cia wĩra thuutha wa kũrĩka.`,
      catalogInstallFailed: name => `Gũtirĩ hotekete kũĩkĩra ${name}`,
      catalogEnvPrompt: name => `${name} nĩĩbatarĩte ũhoro wa kwĩmenyithia`,
      catalogEnvRequired: 'Wĩyũrĩrie mabĩti ma bata mbere ya gũiga.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} nĩĩakĩtwo`,
      statusConnecting: 'Nĩ gũhũngana…',
      statusNeedsAuth: 'Uthibitisho wakunoda',
      statusError: 'Mchere',
      statusOff: 'Hapana',
      allServers: 'Mithi yambili',
      authenticatedTitle: 'Athibitishwe',
      authenticatedMessage: (server, count) => `${server}: indo cia wĩra ${count}`,
      waitingForBrowser: "Inong' nyuma wa browser…",
      authenticate: 'Thibitisha',
      unsavedConnect: 'Ondinyi — chithe mcp.json kuti uunganie.',
      enableTool: tool => `Wakia ${tool}`,
      disableTool: tool => `Thimia ${tool}`,
      noOutput: "Hapana ing'ejery."
    },
    model: {
      loading: "Inong' nyuma kwenye wirinire ya mweleke...",
      appliesDesc: 'Kunakatikirwa maveere mpya. Tora tukule model mu composer kuti ubhadhare gukwa chat.',
      provider: 'Muprovideri',
      model: 'Mfano',
      applying: 'Inayofanywa...',
      defaultsLabel: 'Makubaliano',
      reasoning: 'Kufasiri',
      reasoningOff: 'Imezimwa',
      defaultsFailed: 'Kushindwa kuhifadhi mfano makubaliano',
      auxiliaryTitle: 'Mifano ya msaidizi',
      resetAllToMain: 'Rejesha yote hadi mfano kuu',
      auxiliaryDesc:
        'Kazi za msaidizi zinaendesha kwenye mfano kuu kwa default. Weka mfano maalum kwenye kazi yoyote ili uibadilisha.',
      setToMain: 'Weka hadi mfano kuu',
      change: 'Badilisha',
      autoUseMain: 'auto · tumia mfano kuu',
      providerDefault: '(default ya mtoa huduma)',
      fallbackAdd: 'Ongeza msaada',
      fallbackEmpty: 'Hakuna mifano ya msaada — mfano kuu unatumiwa isipokuukishindwa.',
      notInCatalog: 'siko si katika orodha ya mifano ya mtoa huduma hii — simu zinaweza kurudi nyuma hadi backup.',
      tasks: {
        vision: {
          label: 'Maono',
          hint: 'Uchambuzi wa picha'
        },
        web_extract: {
          label: 'Kutolewa data kutoka wavuti',
          hint: 'Muhtasari wa ukurasa'
        },
        compression: {
          label: 'Ufungashaji',
          hint: 'Ufungashaji wa muktadha'
        },
        skills_hub: {
          label: 'Hub ya ujuzi',
          hint: 'Utafutaji wa ujuzi'
        },
        approval: {
          label: 'Idhini',
          hint: 'Idhini kiotomatiki cha busara'
        },
        mcp: {
          label: 'MCP',
          hint: 'Usafirishaji wa zana za MCP'
        },
        title_generation: {
          label: 'Utengenezaji wa kichwa',
          hint: 'Vichwa vya kikao'
        },
        curator: {
          label: 'Mhifadhi',
          hint: 'Mapitio ya matumizi ya ujuzi'
        }
      },
      moaDesc:
        'Panga mapreseti yenye majina ambayo huonekana kama mifano chini ya mtoaji wa Mixture of Agents. Mkusanyiko ndiye mfano unaotumika - huendesha kila hatua ya mzunguko wa zana na mengi ya gharama ya uendeshaji hulipiwa kwa mtoaji wake.',
      staleAux: (count, names, provider) =>
        `${count} wĩra wa gũteithia${count === 1 ? '' : 's'} (${names}) nĩ ũkĩruta wĩra ${provider} o na rĩu, ti model yaku mũnene.`,
      otherProviders: 'watoaji wengine',
      setDefault: 'Weka chaguo-msingi',
      addPreset: 'Ongeza preseti',
      addReference: 'Ongeza mfano wa kumbukumbu',
      aggregator: 'Mkusanyiko'
    },
    providers: {
      connectAccount: 'Fungua akaunti',
      haveApiKey: 'Una API key badala yake?',
      intro:
        'Ingia kwa usajili — hakuna API key ya kunakili. OpenAmer inafanya sign-in ya kivinjari kwako, hapa ndani ya app.',
      connected: 'Imeunganishwa',
      collapse: 'Funga',
      connectAnother: 'Unganisha mtoa huduma mwingine',
      otherProviders: 'Watoa huduma wengine',
      disconnect: 'Tenganisha',
      disconnectInTerminal: 'Ku-disconnect (inasa utelelezo wa kufutilia mbali katika terminal)',
      removeConfirm: provider => `Ruta ${provider}?`,
      removeExternalGeneric: provider => `${provider} ĩtaaragĩrwo nĩ CLI yayo — ĩrute kũu.`,
      removeKeyManaged: provider => `${provider} ĩthondeketwo na rũfunguo rwa API. Ĩrute harĩ Funguo cia API.`,
      removeTerminalConfirm: (provider, command) =>
        `Tigania ${provider}? Ũndũ ũyũ ũrathĩĩnia "${command}" gĩthandũkũ-inĩ kĩa maathani nĩguo ũrute ũhoro wa kũingĩra.`,
      removeTerminalRunning: provider => `Gũthĩĩnia itigania rĩa ${provider} gĩthandũkũ-inĩ kĩa maathani…`,
      removedTitle: 'Akaunti imetolewa',
      removedMessage: provider => `${provider} nĩ yarutwo.`,
      failedRemove: provider => `Gũtirahoteka kũruta ${provider}`,
      noProviderKeys: 'Hakuna funguo za API za mtoa huduri zinazopatikana.',
      searchKeys: 'Tafuta watoa huduri…',
      noKeysMatch: 'Hakuna watoa huduri wanaofanana na utafutaji wako.',
      localEndpoint: {
        title: 'Mwisho wa eneo la ndani / wa desturi',
        description: 'Tumia OpenAmer kwenye mwisho wowote unaopatana na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, nk).'
      },
      loading: 'Inashughulikia watoa huduri...'
    },
    sessions: {
      loading: 'Inashughulikia vipindi vya kumbukumbu…',
      archivedTitle: 'Vipindi vya kumbukummu',
      archivedIntro:
        'Mĩario ĩrĩa ĩigĩtwo nĩ ĩhithagwo mũhari-inĩ wa rũhonge no ndũmĩrĩri ciayo ciothe igatiga irĩ ho. Nyita Ctrl/⌘ ũgĩkĩhata mũario mũhari-inĩ wa rũhonge nĩguo ũũige.',
      emptyArchivedTitle: 'Hakuna kitu kilichohifadhiwa',
      emptyArchivedDesc: 'Ficha kituo cha kumbukummu ili kukiweka hapa.',
      unarchive: 'Fungua kituo cha kumbukummu',
      deletePermanently: 'Futa milele',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Imerudishwa',
      deleteConfirm: title => `Tharia "${title}" nginya tene? Ũndũ ũyũ ndũngĩhũndũrwo.`,
      autoArchiveTitle: 'Kuficha vitu visivyofanyiwa kazi kiotomatiki',
      autoArchiveDesc:
        'Kuficha vitu ambavyo huvifanyi kwa muda mrefu. Vitambulisho havifichiwi, na hakuna kitu kinachofutwa — vitu vilivyohifadhiwa vinahamia hapa tu.',
      autoArchiveDaysLabel: 'Baada ya',
      autoArchiveDaysUnit: 'siku za kutokuwa na shughuli',
      autoArchiveFailed: 'Haiwezi kusasisha kuficha kiotomatiki',
      defaultDirTitle: 'Njia ya mradi ya default',
      defaultDirDesc:
        'Vipindi vipya huanza katika folda hii isipokuwa ukichagua nyingine. Acha isiwe imewekwa ili utumie folda yako ya nyumbani.',
      defaultDirUpdated: 'Njia ya mradi ya default imesasishwa — anza kituo kipya (Ctrl/⌘+N) ili ianze kufanya kazi',
      defaultsTo: label => `Ĩhũthagĩra ${label} angĩkorwo gũtirĩ ũrĩa ũthuurĩte.`,
      change: 'Badilisha',
      choose: 'Chagua',
      clear: 'Fua',
      notSet: 'Sio imewekwa',
      failedLoad: 'Haiwezi kupakia vipindi vya kumbukummu',
      unarchiveFailed: 'Kufungua kituo cha kumbukummu kilishindwa',
      deleteFailed: 'Futa kilishindwa',
      updateDirFailed: 'Haiwezi kusasisha njia ya default',
      clearDirFailed: 'Haiwezi fua njia ya default'
    },
    toolsets: {
      loadingConfig: 'Inashughulikia usanidi',
      savedTitle: 'Uthibitisho umehifadhiwa',
      savedMessage: key => `${key} nĩ ĩcookereriwo.`,
      removedTitle: 'Uthibitisho umetolewa',
      removedMessage: key => `${key} nĩ ĩheretwo.`,
      failedSave: key => `Gũtirĩ kwahoteka kũiga ${key}`,
      failedRemove: key => `Gũtirĩ kwahoteka kweheria ${key}`,
      failedReveal: key => `Gũtirĩ kwahoteka kuonania ${key}`,
      removeConfirm: key => `Eheria ${key} kuuma .env?`,
      set: 'Weka',
      notSet: 'Sio imewekwa',
      selectedTitle: 'Mtoa huduri umechaguliwa',
      selectedMessage: provider => `${provider} nĩ ĩratũmĩka rĩu.`,
      failedSelect: provider => `Gũtirĩ kwahoteka gũthuura ${provider}`,
      failedLoad: 'Usanidi wa chombo haukupakiwa',
      noProviderOptions: 'Thisto toolset ini ine maoptions a provider acho — enga kuvhuta uye ichoone ne setup yakho.',
      noProviders: 'Akauni ake muprovideri acho aripoti icho.',
      ready: 'Thobile',
      needsSignIn: 'Inokufuneka ukuthyolwa',
      needsSetup: 'Idinga kuvhelwa',
      openamerIncluded: 'Ingxenye ne OpenAmer subscription — thyolela ku OpenAmer Portal kuti uvusele.',
      openamerAuthNeededTitle: 'Thyolela ku OpenAmer Portal',
      openamerAuthNeededMessage: provider => `${provider} nĩ ĩigĩtwo no ndĩgatũmĩka nginya ũtoonye OpenAmer Portal.`,
      openamerAuthSignIn: 'Thyolela',
      openamerAuthDoneTitle: 'OpenAmer Portal yakho yakuhlangana',
      openamerAuthDoneMessage: 'Ma backend ya subscription yakho manje ayirile.',
      openamerAuthFailed: 'OpenAmer Portal ukuthyolwa akakapheli',
      noApiKeyRequired: 'Aka API key ayadingeki.',
      postSetupHint: step =>
        `Mũtambo ũyũ wa thutha nĩ ũbataraga gwĩkĩrwo rĩmwe (${step}). Ũrutaga wĩra kompiuta-inĩ ĩno — no ũoe ndagĩka nini.`,
      postSetupInstalledHint: 'Isetshiwe. Kuvhela setup kuphela uma chinthu chikaphele.',
      postSetupRun: 'Vuka setup',
      postSetupRerun: 'Vuka setup upenyu',
      postSetupInstalled: 'Isetshiwe',
      postSetupRunning: 'Inayini…',
      postSetupStarting: 'Tiga…',
      postSetupCompleteTitle: 'Usakithi wakamuva',
      postSetupCompleteMessage: step => `${step} nĩ ĩkĩĩtwo.`,
      postSetupErrorTitle: 'Usakithi wakamuva neyeku',
      postSetupErrorMessage: step => `Rora maandĩko ma ${step}.`,
      postSetupFailed: step => `Nĩkũremwo gũthondeka ${step}`,
      webSearchActive: backend => `Carĩa: ${backend}`,
      webExtractActive: backend => `Ruta: ${backend}`,
      webCapabilityUnset: 'Ayawashayisi',
      webUseForSearch: 'Rukuse uphefumlo',
      webUseForExtract: 'Rukuse kukwirha',
      webUsedForSearch: 'Ibhodhi yophefumlo',
      webUsedForExtract: 'Ibhodhi yokuwirha',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} nĩyo ĩrũgamĩrĩra ${capability} ya mũtaratara wa thĩ yothe rĩu.`,
      failedSelectCapability: provider => `Nĩkũremwo gũtũma ${provider}`,
      loadingModels: 'Kudlulwa kwesakhiwo…',
      modelSectionTitle: 'Isakhiwo',
      modelCount: count => `Mũhiano wa ${count}${count === 1 ? '' : 's'}`,
      modelInUse: 'Ilishiwe',
      modelDefault: 'Miganisithi',
      modelInactiveHint: 'Chagua lo mbhidhi woyambithwa kuti uutshintshwe isakhiwo yayo.',
      modelSelectedTitle: 'Isakhiwo yachagwa',
      modelSelectedMessage: model => `${model} ĩhũthagĩrwo thaa cia wĩra njerũ.`,
      failedSelectModel: model => `Nĩkũremwo gũthuura ${model}`,
      terminalBackend: {
        sectionTitle: 'Ibhodi yokutumika',
        loading: 'Kutsetsheni ibhidhi zokutumika…',
        failedLoad: 'Ayikwazanga kudlulwa kwesakhiwo zephethe',
        ready: 'Mukulirika',
        needsSetup: 'Inokweba usakithi',
        unavailable: 'Akutha',
        inUse: 'Ata chaka',
        selectedTitle: 'Ngome yathenjwe',
        selectedMessage: backend =>
          `Maathani ma kĩheo kĩa maathani nĩmarũgamio na ${backend} rĩu. Ũguo nĩ thaa cia wĩra njerũ.`,
        failedSelect: backend => `Nĩkũremwo gũthuura ${backend}`,
        needsSetupHint: 'Wakwaga ngome yoo — mabizari anoshega kwa kugwiraasa kusimbisana.'
      }
    },
    customEndpoints: {
      title: 'Mĩthia ya mũhũthĩri',
      delete: 'Thĩa mũthia',
      emptyTitle: 'Gũtĩrĩ mĩthia ya mũhũthĩri',
      emptyDesc: 'Ongerera mũthia mũhũthĩrĩka na OpenAI thĩinĩ.',
      providerId: 'ID ya mũheani',
      endpointUrl: 'URL ya mũthia',
      defaultModel: 'Mũbango wa mbere',
      apiKey: 'Mũhũri wa API',
      useForNewChats: 'Hũthĩra harĩ mĩrĩrĩrio mĩerũ',
      discover: 'Ruta mioneko',
      newEndpoint: 'Kiongozi gishari'
    },
    computerUse: {
      checking: 'Kũriganĩria ũhoro wa Computer Use…',
      installHint: 'Hũra cua-driver backend gũkũ nĩguo ũtwarĩre mashini ĩno.',
      screenRecording: 'Kũreka kũrĩkĩrĩria screen',
      driverHealth: 'Ũgima wa driver',
      ready: 'Computer Use nĩ ĩrĩ tayari. Thoma agent nĩguo akũreke kũreka app na kũhũra.'
    },
    uninstall: {
      dangerZone: 'Gĩthaka kĩa hatari',
      confirm: 'Ĩrĩkĩrĩria kũhura',
      action: 'Hura OpenAmer',
      guiTitle: 'Hura Chat GUI tu',
      guiDesc: 'Hura app ĩno ya desktop. Agent wa OpenAmer, mĩatĩro yaku, na mĩario yothe nĩ ikũũgĩra.',
      guiConsequence: 'Chat GUI ya desktop (app ĩno na data yayo)',
      liteTitle: 'Hura GUI + agent, tĩĩa data yakwa',
      liteDesc: 'Hura app na agent wa OpenAmer, no tĩĩa mĩatĩro, mĩario, na mĩhĩrĩga nĩguo ũtũme rĩngĩ thutha.',
      liteConsequence: 'Chat GUI na agent wa OpenAmer (mĩatĩro, mĩario, na mĩhĩrĩga nĩ ikũũgĩra)',
      fullTitle: 'Hura o na kĩndũ',
      fullDesc: 'Hura app, agent, na data yothe ya mũhũri - mĩatĩro, mĩario, wĩra wa kũrĩkĩrĩria, mĩhĩrĩga, na logs.',
      fullConsequence: 'O NA KĨNDŨ - Chat GUI, agent wa OpenAmer, na mĩatĩro yaku yothe, mĩario, mĩhĩrĩga, na logs'
    },
    billingUi: {
      threshold: 'Kĩga',
      thresholdAria: 'Kĩga gĩa kũhũra rĩngĩ',
      reloadTo: 'Rĩkĩrĩria nginya',
      reloadToAria: 'Mũhango wa kũhũra rĩngĩ',
      turnOffQuestion: 'Tĩĩa kũhũra rĩngĩ?',
      turnOff: 'Tĩĩa',
      disable: 'Tiga',
      openVerification: 'Hambura ibarati ya ũmanĩthĩ',
      dismiss: 'Ingata',
      waiting: 'Tũrĩgũtega kĩhonde kĩa ũmanĩthĩ…',
      verifyToContinue: 'Manĩthia nĩguo ũthiĩ mbere',
      openPortal: 'Hambura mũrango',
      currentPlan: 'Mũbango wa rĩu',
      scheduled: 'Ĩtarĩkĩtie',
      downgrade: 'Cokia mũbango thĩ',
      backToBilling: 'Coka kũrĩ kũrĩha',
      plans: 'Mabango',
      noPlans: 'Gũtirĩ mabango marĩho ma gũcũngũra rĩu.',
      tryAgain: 'Gerithia rĩngĩ'
    },
    memoryProvider: {
      loadFailed: error => `Mĩtũnga ya mũheani wa kĩũrĩ yahĩtũkĩte gũcokwo: ${error}`,
      retry: 'Gerithia rĩngĩ',
      loading: 'Tũrĩgũcoka mĩtũnga ya mũheani wa kĩũrĩ...',
      settingsTitle: label => `Mĩtũnga ya ${label}`,
      pillSet: label => `${label} ĩtũngĩtĩe`,
      pillUnset: label => `${label} ndĩtũngĩtĩe`,
      fullConfig: 'Mĩtũnga yothe…'
    }
  },
  skills: {
    tabSkills: 'Mabugoro',
    tabToolsets: 'Zvirovhe',
    tabMcp: 'MCP',
    tabHub: 'Tazama Hub',
    all: 'Mbogothu',
    searchSkills: 'Sita mafita...',
    searchToolsets: 'Sita zvirovhe...',
    refresh: 'Vandana mafita',
    refreshing: 'Vandana mafita',
    loading: 'Kudirira matumaini...',
    noSkillsTitle: 'Hakuna mafita akuthenjwe',
    noSkillsDesc: 'Jia mbiri yekubva? ...',
    noToolsetsTitle: 'Hakuna zvirovhe zakuthenjwe',
    noToolsetsDesc: 'Jia olwendo olwebwenge.',
    noDescription: 'Hakuna mavoti.',
    configured: 'Ata vavhenyithwa',
    needsKeys: 'Inahitaji indhiyo',
    visionModelHint: "Ukuva ũri kuwina mwaka wa mawunji wakwiyo — mawaka ombi ari kuva kuuru, ee n'inyi.",
    visionModelLink: 'Chagua mawaka ombi ku Mepashe → Mawaka',
    toolsetsEnabled: (enabled, total) => `Magurubu ma indo cia wĩra ${enabled}/${total} nĩmekĩrĩtwo`,
    configureToolset: label => `Thondeka ${label}`,
    toggleToolset: label => `Garũra gĩkundi kĩa indo cia wĩra kĩa ${label}`,
    skillsLoadFailed: 'Mabak ayakwama',
    toolsetsRefreshFailed: 'Ikomoni ayakwama',
    skillEnabled: 'Mabak wuru',
    skillDisabled: 'Mabak arawuru',
    toolsetEnabled: 'Ikomoni wuru',
    toolsetDisabled: 'Ikomoni arawuru',
    appliesToNewSessions: name => `${name} ĩhũthagĩrwo cihinda-inĩ njerũ cia wĩra.`,
    failedToUpdate: name => `Gũcookereria ${name} nĩkũremwo`,
    sortMostUsed: 'Kizuri',
    sortAlpha: 'A nginya Z',
    sortMostUsedDesc: '↓ Kizuri',
    sortLeastUsedAsc: '↑ Karu',
    enableAll: 'Wururu ondo',
    disableAll: 'Arawuru ondo',
    disableUnused: 'Arawuru amakaya',
    bulkUpdated: count =>
      `Nĩgũcookereriwo ${count} ${count === 1 ? 'item' : 'items'} nĩ ũndũ wa cihinda njerũ cia wĩra.`,
    bulkNoChange: 'Chilichini hakuna kuchinja.',
    usageCount: count => `nĩĩhũthĩrĩtwo ${count}×`,
    provenance: {
      agent: 'Wakakira',
      bundled: 'Ndani',
      hub: 'Ya kukos'
    },
    emptyNoneFound: noun => `Gũtirĩ ${noun} yonetwo`,
    emptyNothingMatches: query => `Gũtirĩ gĩkũigana na “${query}”.`,
    emptyNoneAvailable: noun => `Gũtirĩ ${noun} ĩrĩ ho o na rĩu.`,
    changesApplyNewSessions: 'Mieno itumika kwa mipya ya mkutano.',
    skillUpdated: 'Fita yasasarwa',
    edit: 'Kuhariri',
    archive: 'Kumbukumbu',
    skillArchivedTitle: 'Fita yakasambazwa',
    skillArchivedMessage: 'Kubuyikawekwa kupitia openamer curator restore.',
    hub: {
      searchPlaceholder: 'Tafuta kwenye fahali ya fita',
      search: 'Tafuta',
      searching: 'Tafuta...',
      connectingHubs: 'Inaunganisha na fahali za fita...',
      connectedHubs: 'Fahali zikunakunywa:',
      featured: 'Mafita mawidengano',
      landingHint: 'Tafuta fahali kuti ufinyanze mafita afururwa kwa index rasmi, GitHub, na zinzo za jamii.',
      noResults: 'Hakuna mafita afanikirana kwenye fahali.',
      resultCount: (count, ms) => `${count} macokio${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ihinda nĩrĩthirĩte: ${sources}`,
      installed: 'Imefururwa',
      install: 'Furura',
      installing: 'Inafururwa...',
      uninstall: 'Futa',
      uninstalling: 'Inafutwa...',
      updateAll: 'Sasasa imefururwa',
      updating: 'Mibukula...',
      preview: 'Kubonjo',
      scan: 'Sũnga',
      scanning: 'Sũnga...',
      close: 'Vala',
      files: 'Miti',
      noReadme: 'Ithe mbiri iyi haina `SKILL.md`.',
      trust: {
        builtin: 'Ndani',
        trusted: 'Kĩtĩ',
        community: 'Dịka'
      },
      verdictSafe: 'Ũgitĩri',
      verdictCaution: 'Ũmenyithia',
      verdictDangerous: 'Ũũru',
      policyAllow: 'Kwĩkĩra kwatĩkĩtĩo',
      policyAsk: 'Rora mbere ya kwĩkĩra',
      policyBlock: 'Kwĩkĩra kwĩngĩtĩtũo nĩ wĩhĩtwa',
      findings: count => `${count} kĩonwo${count === 1 ? '' : 's'}`,
      noFindings: 'Gũtirĩ mawoni ma ũgitĩri.',
      installStarted: name => `Gũĩkĩra ${name}...`,
      uninstallStarted: name => `Gũeheria ${name}...`,
      updateStarted: 'Kũhĩndũra ũũgĩ ũrĩa wĩkĩtĩo...',
      actionFailed: 'Kĩgero kĩa ũũgĩ nĩkĩhĩtĩkĩte',
      actionLog: 'Ibuku rĩa mĩtugo',
      loadFailed: 'Kĩũngũyũ kĩa ũũgĩ nĩkĩhĩtĩkĩte gũcokio',
      previewFailed: 'Kũrora mbere ũũgĩ nĩkũhĩtĩkĩte',
      scanFailed: 'Kũcũũria ũgitĩri nĩkũhĩtĩkĩte',
      searchFailed: 'Kũcaria kĩũngũyũ nĩkũhĩtĩkĩte'
    },
    tabPlugins: 'Plugin',
    searchPlugins: 'Rũta plugins...',
    pluginsCount: n => `${n} plugini`,
    pluginsEmptyTitle: 'Hatirĩ plugin o na imwe yaoneka',
    pluginsEmptyDesc:
      'Hũra imwe kuuma kũrĩ Git repository hĩndĩ ĩno — plugin cia agent ndĩrĩ hinya nginya rĩrĩ hũthĩrĩrwo.',
    pluginsNoMatch: 'Hatirĩ plugin o na imwe ĩhotanĩte na rũta rũu',
    pluginsLoadFailed: 'Ndĩhotikaga kũrehe plugin',
    pluginsInstall: 'Kũĩkĩra',
    pluginsInstallOk: name => `Plugin "${name}" nĩ hũthĩrĩtwo`,
    pluginsInstallFailed: 'Kũhũra nĩ kũneneire',
    pluginsInstallPlaceholder: 'owner/repo kana https://github.com/owner/repo',
    pluginsRescan: 'Rũta rĩngĩ',
    pluginsRescanFailed: 'Kũruta rĩngĩ nĩ kũneneire',
    pluginsStatusDisabled: 'ndĩhũthĩrĩtwo',
    pluginsStatusEnabled: 'nĩ hũthĩrĩtwo',
    pluginsSearchFailed: 'Rũta rwa GitHub nĩ kũneneire',
    pluginsDiscoverAction: query => `Rũta GitHub nĩ ĩrĩ "${query}"`,
    pluginsDiscoverResults: (n, query) => `Repositori ${n} irĩ na kĩmenyithia openamer-plugin cia "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hatirĩ kĩndũ GitHub kĩrĩ "${query}" — rũta rũu rũoneaga repositories hotĩte topic ya openamer-plugin, na rũta rwa GitHub rũtarĩ authentication nĩ rũrĩmĩtwo. Hũra owner/repo ĩrĩa ĩganu nĩ kũrĩ igũrũ.`,
    pluginsStatusInactive: 'ndĩrĩ hinya',
    pluginsToggleFailed: 'Ndĩhotikaga gũciana kĩrĩra kĩa plugin'
  },
  starmap: {
    title: 'Grafu ya Mũrũũgĩ',
    subtitle: (nodes, clusters) => `Ũhoti ${nodes} thĩinĩ wa mĩthemba ${clusters}`,
    close: 'Funga grafu ya mũrũũgĩ',
    refresh: 'Hĩndũra',
    memory: 'Mũrũũgĩ',
    filterAll: 'Ciothe',
    filterUsed: 'Ĩtũmĩtĩo',
    filterLearned: 'Ĩmanyĩtĩo',
    viewGraph: 'Grafu',
    loadFailed: 'Ndingĩcokie grafu ya mũrũũgĩ',
    loading: 'Nĩgũcokio…',
    emptyTitle: 'Gũtirĩ kĩndũ kĩmanyĩtĩo',
    emptyDesc: 'O ta ũrĩa OpenAmer yaka ũũgĩ na mũrũũgĩ wa wĩra waku, nĩhonekaga gũku.',
    share: 'Gaya mapa',
    shareHint:
      'Kopĩra koodĩ nĩ guo ũgaye mapa ĩno, kana ũĩkĩre ĩmwe nĩ guo ũcokie. Ĩrĩ na mũbango tũrĩ, ti mũrũũgĩ waku kana maandĩko ma ũũgĩ.',
    shareTitle: 'Ĩkĩra / Ĩrũsĩa mapa',
    sharePlaceholder: 'Ĩkĩra koodĩ ya mapa…',
    copy: 'Kopĩra koodĩ ya mapa',
    copied: 'Nĩyakopĩrĩtĩo!',
    importMap: 'Ĩkĩra mapa',
    importBtn: 'Cokia',
    importEmpty: 'Ĩkĩra koodĩ ya mapa nĩ guo ũcokie.',
    importSuccess: nodes => `Mabu ĩrĩ na ${nodes} ${nodes === 1 ? 'node' : 'nodes'} nĩyĩrĩkĩtio.`,
    importedBadge: 'mapa ĩrĩkĩtĩo',
    resetToMine: 'Coka kũrĩ mapa yakwa'
  },
  agents: {
    close: 'Funga agenti',
    title: 'Mũtĩ wa kũrũa',
    subtitle: 'Mĩtugo mĩoyo ya agenti nini ya rĩu.',
    emptyTitle: 'Kutĩ ndị na-agba mbọ',
    emptyDesc: 'Nga ũrịrị aka, ụmụ umunyori na-agba ihe ndị a ebe.',
    running: 'Ọrụ...',
    failed: 'Ijaghara',
    done: 'Ngo',
    streaming: 'Ọgbara ọhụrụ',
    files: 'Miti',
    moreFiles: count => `+${count} mafaili mangĩ`,
    delegation: index => `Ũneanĩri wa wĩra ${index}`,
    workers: count => `Aruti a wĩra ${count}`,
    workersActive: count => `${count} nĩĩrĩ wĩra`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} nĩĩrĩ wĩra`,
    failedCount: count => `${count} nĩĩremwo`,
    toolsCount: count => `Indo cia wĩra ${count}`,
    filesCount: count => `Mafaili ${count}`,
    updatedAgo: age => `Gĩcookereriirio ${age}`,
    ageNow: "N'oge a",
    ageSeconds: seconds => `Sekondi ${seconds} mbere`,
    ageMinutes: minutes => `Ndagĩka ${minutes} mbere`,
    ageHours: hours => `Mathaa ${hours} mbere`,
    ageDays: days => `Matukũ ${days} mbere`,
    durationSeconds: seconds => `Sekondi ${seconds}`,
    durationMinutes: (minutes, seconds) => `Ndagĩka ${minutes} sekondi ${seconds}`,
    tokens: value => `Itokeni ${value}`
  },
  commandCenter: {
    close: 'Vala agwa etiti',
    paletteTitle: 'Ngwá okwu',
    back: 'Rure',
    searchPlaceholder: 'Tata ithoni, ivu, ne ethii',
    goTo: 'Nduku',
    goToSession: 'Nduku ithoni',
    branches: 'Matawi',
    commands: 'Amri',
    startInBranch: branch => `Mwaranĩrio mwerũ thĩinĩ wa ${branch}`,
    commandCenter: 'Kituo cha amri',
    appearance: 'Umbo',
    settings: 'Mipangilio',
    changeTheme: 'Badilisha mandhari',
    changeColorMode: 'Badilisha hali ya rangi…',
    pets: {
      title: 'Wanyama',
      placeholder: 'Tafuta wanyama…',
      loading: 'Kuweka gallery ya petdex…',
      error: 'Haikuweza kufikia gallery ya petdex.',
      staleBackend: 'Anzisha upya OpenAmer ili utumie wanyama — backend ilitokea kabla ya kipengele hiki.',
      empty: 'Hakuna wanyama wanaofanana.',
      turnOff: 'Funga',
      turnOn: 'Fungua',
      installed: 'Imewekwa',
      generatedTag: 'Imetengenezwa',
      adoptFailed: 'Haikuweza kupitisha mnyama huyo.',
      toggleFailed: 'Haikuweza kugeuza mnyama.',
      noneAvailable: 'Hakuna wanyama inapatikana — chagua moja hapa chini ili kuiweka.'
    },
    generatePet: {
      title: 'Tengeneze mnyama',
      placeholder: 'Elezea mnyama ili umtengeneze…',
      promptHint: 'Andika maelezo, kisha bonyeza Enter ili uandike sura nne.',
      readyHint: 'Bonyeza Enter ili uandike sura nne kutokana na maelezo yako.',
      generate: 'Tengeneze',
      generating: 'Inatengenezwa…',
      retry: 'Jaribu tena',
      hatch: 'Kuchipuka',
      spawning: 'Inazalishwa…',
      hatching: 'Kuchipuka mnyama wako…',
      hatchingSub: 'Kuleta uhai ndani yake…',
      hatched: 'Imekua!',
      hatchRow: (_state, done, total) => `Gũcora furemu ya ${done} thĩinĩ wa ${total}…`,
      hatchComposing: 'Kuunganisha sehemu hizo…',
      hatchSaving: 'Karibuni sana…',
      namePlaceholder: 'Jina mnyama wako',
      staleBackend: 'Sasisha OpenAmer ili utengeneze wanyama.',
      backgroundHint: 'Unaweza kufunga hii — OpenAmer itakujulisha itakapomalizika.',
      slowProviderHint: 'Hii inaweza kuchukua dakika chache',
      remix: 'Panga',
      remixConfirmTitle: 'Panga iri iyi?',
      remixConfirmBody: 'Iri kakama mabito makai kwa iri iyi. Kakwi tatu minitini.',
      genericError: 'Kukakwa — onja, kana tichako eshuri.',
      referenceImageTooLarge: 'Picha reria kakwi. Tichako picha chitatu chikomo 16 MB.',
      referenceImageInvalid: 'Akakwi kusoma picha reria. Tichako PNG, JPG, WebP, kana GIF.',
      adopt: 'Rurura',
      startOver: 'Panga tano'
    },
    installTheme: {
      title: 'Buka themithi…',
      pageTitle: 'Buka themithi',
      placeholder: 'Tata VS Code Marketplace...',
      loading: 'Tata Marketplace...',
      error: 'Akakwi kufika Marketplace.',
      empty: 'Aiyo themithi.',
      install: 'Buka',
      installing: 'Bukira...',
      installed: 'Irupi',
      installs: count => `Maikio ${count}`
    },
    settingsFields: 'Izibato michi',
    mcpServers: 'MCP vaum',
    archivedChats: 'Vakodishwa va gachara',
    sections: {
      maintenance: 'Kubatwa',
      sessions: 'Vichwa',
      system: 'Usali',
      usage: 'Riri'
    },
    sectionDescriptions: {
      maintenance: 'Kuv?thira kuchinja kuhiri ne data ya marima',
      sessions: 'Tafuta ne kudzi vichwa',
      system: 'Status, logs, ne ma?zo ya usali',
      usage: 'Token, cost, ne m?ng? ya skill over time'
    },
    nav: {
      newChat: {
        title: 'Mpya va vichwa',
        detail: 'Thira vichwa mpya'
      },
      settings: {
        title: 'Izibato',
        detail: 'G?q? OpenAmer desktop'
      },
      skills: {
        title: 'Nguvu',
        detail: 'Ndevu, tools, ne MCP vaum'
      },
      messaging: {
        title: 'M?ng?lia',
        detail: 'G?q? Telegram, Slack, Discord, ne akūme'
      },
      artifacts: {
        title: 'Ithukuthu',
        detail: 'Buka Iziphuphu Zikorowethwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Ipeli Yesesheni',
        detail: 'Fihla, Xisa, kwaye Themba Seshonis'
      },
      system: {
        title: 'Ipeli Lesisitemu',
        detail: 'Status Yegethani, Imilo, Mishaithishe/update'
      },
      usage: {
        title: 'Ipeli Yokusetyenziswa',
        detail: 'Token, Inzuzo, kwaye Isenzo Seskil'
      }
    },
    providerNavigate: 'Hambisa',
    providerSessions: 'Seshoni',
    refresh: 'Buya',
    refreshing: 'Buya...',
    noResults: 'Hakuna Valo Vakathelekiswa Khona.',
    pinSession: 'Xisa Seshoni',
    unpinSession: 'Chentsesa Seshoni',
    exportSession: 'Rhumisa Seshoni',
    deleteSession: 'Futa Seshoni',
    noSessions: 'Hakuna Seshoni Yetu.',
    gatewayRunning: 'Igethani Yemessaging Ira',
    gatewayStopped: 'Igethani Yemessaging Ishuchi',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Itũũro iria irĩ wĩrani ${count}`,
    restartGateway: 'Mwinda gateway',
    gatewayRestartFailed: 'Mwinda gateway yatshaya.',
    updateOpenAmer: 'Sashe `OpenAmer`',
    actionRunning: 'iri',
    actionDone: 'apuraphe',
    actionFailed: 'yatshaya',
    actionStartedWaiting: 'Thuma ithuba yakuyesha, chindia ma isimo...',
    loadingStatus: 'Kuyithirira isimo...',
    recentLogs: 'Ilogs doko',
    noLogs: 'Aka aka akorirwa iNo logs.',
    days: count => `${count}m`,
    statSessions: 'Vilembe',
    statApiCalls: 'Iminywe API',
    statTokens: 'Tokens ingoro',
    statCost: 'Gukwa kuku',
    actualCost: cost => `kĩa ma ${cost}`,
    loadingUsage: 'Kuyithirira guta...',
    noUsage: period => `Gũtirĩ ũhũthĩri wa matukũ ${period} ma mũico.`,
    retry: 'Ria',
    dailyTokens: 'Tokens maga',
    input: 'ingoro',
    output: 'egoro',
    noDailyActivity: 'Aka ndu kula.',
    topModels: 'Mụd pĩrĩny',
    noModelUsage: 'Ko ijiri mụd enyene.',
    topSkills: 'Mũkũ pĩrĩny',
    noSkillActivity: 'Ko ireto mũkũ enyene.',
    actions: count => `Matendo ${count}`,
    logFile: 'Fayth ya irek',
    logLevel: 'Mũigana',
    logSearchPlaceholder: 'Rụrụ aka rụcha irek ụzọ...',
    maintenance: {
      runOps: 'Ndidi',
      doctor: 'Rụọ dokita',
      doctorDesc: 'Legea install, config, na providers',
      securityAudit: 'Nchebe ịkpa',
      securityAuditDesc: 'Nyocha config na mũkũ maka enjoba settings',
      backup: 'Mepụ backup',
      backupDesc: 'Hũthia mathondeko, maririkano, ũhoti, na itũũro hamwe',
      debugShare: 'Kakata debug',
      debugShareDesc: 'Faasịrwa redacted report + logs, nweta shareable links (auto-deletes in 6h)',
      debugShareRunning: 'Faasịrwa debug report...',
      debugShareLinks: 'Kakata links',
      debugShareFailed: 'Kakata debug nyefechakororwa',
      copyLink: 'Kọọ link',
      linkCopied: 'Ithumikire',
      curator: 'Mutorori wa sikili',
      curatorDesc: 'Ukurhuuxa sikili ochorwa na agent',
      curatorPaused: 'Mchembere',
      curatorActive: 'Irefu',
      curatorDisabled: 'Ayikwi',
      curatorLastRun: when => `Yathiĩrĩirio mũico ${when}`,
      curatorNeverRan: 'Ayakwanire',
      pause: 'Mchembere',
      resume: 'Rera',
      runNow: 'Guka sasa',
      memoryData: 'Idatha re rumwenge',
      memoryDataDesc: 'Mafayilo ya rumwenge ya kwanne aihakikishwa ku sesheni yacha',
      memoryProvider: name => `Mũheani ũrĩ wĩrani: ${name}`,
      builtinMemory: 'Makayili',
      memoryFile: 'Rumwenge rwa agent (MEMORY.md)',
      userFile: 'Profat ya mutum (USER.md)',
      bytes: size => size,
      empty: 'Baya',
      resetMemory: 'Kalandika rumwenge',
      resetUser: 'Kalandika profail',
      resetAll: 'Kalandika zimwe zacho',
      resetConfirm: target => `Eheria ${target}? Ũndũ ũyũ ndũngĩcookio.`,
      resetDone: files => `Nĩkweherio ${files}.`,
      resetFailed: 'Kudalira kukalandika rumwenge',
      actionStarted: name => `${name} nĩyambĩrĩria — gũrũmĩrĩra maandĩko...`,
      actionFailed: name => `${name} ndĩambĩrĩirie`,
      running: 'Ira...',
      viewLog: 'Log ya mate'
    }
  },
  messaging: {
    search: 'Sukuza messaging...',
    loading: 'Kuyathira messaging platforms...',
    loadFailed: 'Mmesa platforms ita kuyathira',
    states: {
      connected: 'Waumia',
      connecting: 'Ina gwengwa',
      disabled: 'Ayikire',
      fatal: 'Mmepe',
      gateway_stopped: 'Cheki ya messaging isayi',
      not_configured: 'Kubatsira',
      pending_restart: 'Chakubalwa muhuchu',
      retrying: 'Reripi',
      startup_failed: 'Kuyuvutirika pambozima'
    },
    unknown: 'Ongorari',
    hintPendingRestart: 'Cheki kubalika kuchukua ibarua status kuti ibadilie.',
    hintGatewayStopped: 'Cheki yatanga kuchukua ibarua status kuti iwengwe.',
    credentialsSet: 'Ihe ryefu rakavhuna',
    needsSetup: 'Kubatsira',
    gatewayStopped: 'Cheki ya messaging isayi',
    getCredentials: 'Thuthi mba muthathimu',
    openSetupGuide: 'Vula usavitse guusha',
    required: 'Ora',
    recommended: 'Ithinji',
    advanced: count => `Ya ũmenyo wa igũrũ (${count})`,
    noTokenNeeded: 'Platformi iyi hari token kii. Rungai usavitse guusha, wee wakini ikabari.',
    enabled: 'Iweka',
    disabled: 'Akorere',
    unsavedChanges: 'Iringa riripo minguva',
    saving: 'Kururuka...',
    saveChanges: 'Chepisha minguva',
    saved: 'Kĩhĩtĩkĩtĩ',
    replaceValue: 'Gũcunjia thayũ ya rĩu',
    openDocs: 'Hingũra maratĩ',
    clearField: key => `Tharia ${key}`,
    enableAria: name => `Ĩtĩkĩria ${name}`,
    disableAria: name => `Girĩrĩria ${name}`,
    platformEnabled: name => `${name} nĩĩtĩkĩrĩtio`,
    platformDisabled: name => `${name} nĩgĩrĩrĩtio`,
    restartToApply: 'Mũcunjio ũyũ ũgĩtĩka thutha wa kũambĩrĩria gateway rĩngĩ.',
    setupSaved: name => `Mĩpangĩre ya ${name} nĩĩhĩtĩtwo`,
    restartToReconnect: 'Mũhũthĩri mwerũ ũgĩtĩka thutha wa kũambĩrĩria gateway rĩngĩ.',
    keyCleared: key => `${key} nĩĩtharĩtio`,
    setupUpdated: name => `Mĩpangĩre ya ${name} nĩĩgarũrĩtwo.`,
    failedUpdate: name => `Kũgarũra ${name} nĩgũremwo`,
    failedSave: name => `Nĩkũremwo kũiga ${name}`,
    failedClear: key => `Nĩkũremwo kũheria ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Ĩka bot na @BotFather, nĩ ũndũ ũcio ũmĩkĩre token ĩrĩa ĩkũheaga.',
        placeholder: 'Mĩkĩra token ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDs cĩhĩtĩkĩtĩ cia mũhũthĩri wa Telegram',
        help: 'Nĩ mwĩhĩtĩkĩri. IDs cia nũmba ithũkĩte na koma kuuma @userinfobot. Ũtarĩ ũyũ, ũrĩa wothe no amũtũme bot yaku DM.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Ĩhũthĩrũo gũkũa harĩ network iria Telegram ĩhingĩte.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Ĩka application harĩ Discord Developer Portal, oĩcie bot, nĩ ũndũ ũcio ũmĩkĩre token yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDs cĩhĩtĩkĩtĩ cia mũhũthĩri wa Discord',
        help: 'Nĩ mwĩhĩtĩkĩri. IDs cia mũhũthĩri wa Discord ithũkĩte na koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mũtindo wa gũcokia',
        help: 'mbere, ciothe, kana kũima.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Hĩtĩkĩa mũhũthĩri othe wa Discord',
        help: 'Nĩ ya ũthĩniĩ rĩĩga. Rĩrĩa nĩ true, ũrĩa wothe no amũtũme bot DM hatarĩ allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya channel ya mũciĩ',
        help: 'Channel ĩrĩa bot ĩtũmaga mĩrũmu ya mbere (cron output, kũririkana).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ĩrĩtwa rĩa channel ya mũciĩ',
        help: 'Ĩrĩtwa rĩa kuonania channel ya mũciĩ harĩ logs na status output.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Hĩtĩkĩa mũhũthĩri othe wa iMessage',
        help: 'Rĩrĩa nĩ true, hĩndĩra allowlist ya BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Hĩtĩkĩa mũhũthĩri othe wa Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Channel ya mũciĩ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Hĩtĩkĩa mũhũthĩri othe wa QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Channel ya mũciĩ ya QQ',
        help: 'Channel kana group ya mũthũngũrũrũ ya ũtũmĩ wa cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ĩrĩtwa rĩa channel ya mũciĩ ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Hũthĩra token ya bot kuuma OAuth & Permissions thutha wa kũĩkĩra app yaku ya Slack.',
        placeholder: 'Mĩkĩra token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya app ya Slack',
        help: 'Hũthĩra token ya app ĩrĩa ĩhĩtĩkĩtĩo nĩ Socket Mode.',
        placeholder: 'Mĩkĩra token ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'IDs cĩhĩtĩkĩtĩ cia mũhũthĩri wa Slack',
        help: 'Nĩ mwĩhĩtĩkĩri. IDs cia mũhũthĩri wa Slack ithũkĩte na koma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Okweseritwa wa user IDs',
        help: 'Ithinji. IDs ya user ya Mattermost inweke kowininja.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya kunyirira'
      },
      MATRIX_USER_ID: {
        label: 'ID ya bot user',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Vunyarĩ Matrix user IDs',
        help: 'Sikirĩ. IDs ya user ya comma-separated in @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya Signal bridge',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya bridge REST ya signal-cli iri.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nambari ya foni',
        help: 'Nambari yakarĩria na bridge ya signal-cli yako.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Vunyarĩ Signal users',
        help: 'Sikirĩ. Identifiers ya Signal ya comma-separated.'
      },
      WHATSAPP_ENABLED: {
        label: 'Ruhisa WhatsApp bridge',
        help: 'Rora ne toggle ya che. Nyoki kwandikwa uchaka kana uchi kra.'
      },
      WHATSAPP_MODE: {
        label: 'Hali ya bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Vunyarĩ WhatsApp users',
        help: 'Sikirĩ. Nambari za foni kana IDs za WhatsApp.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Tafuta webhooks...',
    loading: 'Upa webhooks...',
    loadFailed: 'Webhooks ad tubi kupa',
    subscriptions: (count: number) => `Kwĩandĩkithia (${count})`,
    hint: 'Subscription kuchage hot-reload puku receiver iri. Adakunye subscriptions kutengwa incoming events.',
    empty: 'Maka webhooks subscriptions mchanga.',
    disabledTitle: 'Webhook receiver adakunye',
    disabledBody:
      'Webhooks ndi platformi ya gateway yao. Ruhururaga kuwena kuti thiriki ma HTTP events achikabika; matulivu ya chat irwe chete mgonjwa subscription ichiari Telegram, Discord, Slack, kana nayo channel.',
    enable: 'Ruhurura webhooks',
    enabling: 'Ruhururwa...',
    enabled: (name: string) => `Ĩambĩrĩirio: "${name}"`,
    disabled: (name: string) => `Ĩrũgamĩtio: "${name}"`,
    enableRow: 'Ruhurura',
    disableRow: 'Rukambura',
    delete: 'Futa',
    deleting: 'Futaga...',
    deleted: 'Webhook yafutwa',
    deleteTitle: 'Futa webhook',
    deleteDescPrefix: 'Iri zitachera kufuta',
    deleteDescSuffix: '. Ũndũ ũyũ ndũngĩhĩndũrĩka.',
    deleteFailed: (name: string) => `Nĩkũremwo kũheria "${name}"`,
    toggleFailed: (name: string) => `Nĩkũremwo gũcokia "${name}" na hĩndĩ`,
    newSubscription: 'Kwĩyandĩkĩra kũerũ',
    restarting: 'Kiungo kinaendelea...',
    restartNeeded:
      'Webhooks zimefunguliwa, lakini kiungo bado kinahitaji kuendelezwa kabla mpokeaji aweze kufanya kazi.',
    restartGateway: 'Endeleza kiungo',
    restartingGateway: 'Inaendelea...',
    restartFailed: (detail: string) => `Nĩkũremwo gũcokia mũrango wĩra${detail}`,
    enabledRestarting: 'Webhooks zimefunguliwa; kiungo kinaendelea...',
    all: '(zote)',
    deliverOnly: 'Tuma pekee',
    createdTitle: 'Usajili umetengenezwa',
    createdSecretHint: 'Nakili siri sasa — huonyeshwa mara moja tu.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Siri (inaonyeshwa mara moja)',
    done: 'Imefanyika',
    fieldName: 'Jina',
    fieldNamePlaceholder: 'k.m.a. github-push',
    fieldDescription: 'Maelezo',
    fieldDescriptionPlaceholder: 'Kile ambacho webhook hufanya (si lazima)',
    fieldEvents: 'Matukio',
    fieldEventsPlaceholder: 'Yaliyotengwa kwa koma, acha wazi kwa zote',
    fieldSkills: 'Uwezo',
    fieldSkillsPlaceholder: 'Majina ya uwezo yaliyotengwa kwa koma (si lazima)',
    fieldDeliver: 'Peleka kwa',
    fieldDeliverOnly: 'Peleka data pekee',
    fieldPrompt: 'Agizo',
    fieldPromptPlaceholder: 'Maelezo kwa wakala wakati webhook inapootwa (si lazima)',
    nameRequired: 'Jina linahitajika',
    create: 'Tengeneza',
    creating: 'Inatengeneza...',
    created: 'Imetengenezwa',
    createFailed: (detail: string) => `Kwambĩrĩria kũremwo: ${detail}`,
    copy: 'Nakili',
    deliverOptions: {
      log: 'Kumbukumbu',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Barua pepe',
      github_comment: 'Msimu wa GitHub'
    }
  },
  profiles: {
    close: 'Funga wasifu',
    nameHint: 'Herufi ndogo, tarakimu, mianzi, na mistari ya chini. Lazima ianze na herufi au tarakimu.',
    title: 'Wasifu',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Tafuta wasifu...',
    loading: 'Inapakia wasifu...',
    newProfile: 'Profaili njerũ',
    allProfiles: 'Profaili ciothe',
    showAllProfiles: 'Onania profaili ciothe',
    switchToProfile: name => `Garũra ũthiĩ ${name}`,
    manageProfiles: 'Tũngĩra profaili…',
    actionsFor: name => `Ciĩko cia ${name}`,
    color: 'Rangi…',
    colorFor: name => `Rangi ya ${name}`,
    setColor: color => `Wĩkĩre rangi ${color}`,
    autoColor: 'Mũtũmĩre',
    noProfiles: 'Gũtĩrĩ profaili rĩu.',
    selectPrompt: 'Thuura profaili nĩguo ũone ũndũ wayo.',
    refresh: 'Hũũria profaili',
    refreshing: 'Kũhũũria profaili',
    default: 'mũtaratara',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Mĩthiĩre',
    defaultBadge: 'Mũtaratara',
    rename: 'Hĩndũra rĩĩta',
    renameMenu: 'Hĩndũra rĩĩta…',
    editSoul: 'Hĩndũra SOUL.md…',
    copySetup: 'Kũũra mũtaratara',
    copying: 'Gũkũũra...',
    modelLabel: 'Modeli',
    skillsLabel: 'Ũũgĩ',
    notSet: 'Ti mũtaratara',
    soulDesc: 'Kĩũria kĩa mũtaratara na maelekezo ma mũndũ nĩ mĩhĩtũkĩte profaili ĩno.',
    soulOptional: 'Ti mũhaka',
    soulPlaceholder: mode => `Mataarĩria ma mũtaratara / ũmũndũ wa mũhianano ũyũ.
Tiga hatarĩ kĩndũ nĩguo ũtũũrie ${mode} ũrĩa ũrĩ o kũuma kĩambĩrĩria.`,
    soulPlaceholderCloned: 'Kũũrĩrwo',
    soulPlaceholderEmpty: 'Tĩ kĩndũ',
    unsavedChanges: 'Mĩhĩndũrĩro itahĩtĩkĩtio',
    loadingSoul: 'Kũthoma SOUL.md...',
    emptySoul: 'SOUL.md tĩ kĩndũ — ambĩrĩria kũandĩka mũndũ...',
    saving: 'Gũhĩtĩkĩria...',
    saveSoul: 'Hĩtĩkĩria SOUL.md',
    deleteTitle: 'Thũtha profaili?',
    deleteDescPrefix: 'Ĩno ĩthũtha',
    deleteDescMid: 'na ĩruta',
    deleteDescSuffix: 'folda yayo. Ũndũ ũyũ ndũngĩhĩndũrĩka.',
    deleting: 'Gũthũtha...',
    createDesc: 'Profiles ndi environments OpenAmer dza kusiyana: config, skills, na SOUL.md dza kusiyana.',
    nameLabel: 'Gikari',
    cloneFrom: 'Kopia wakwa',
    cloneFromNone: 'Tuksu (bhirim)',
    cloneFromDesc: 'Inyokora config, skills, na SOUL.md wakwa kutoka source profile yaliyithizwa.',
    cloneFromDefault: 'Kopia wakwa default',
    cloneFromDefaultDesc: 'Kopicha config, skills, na SOUL.md kuchukua profile yekedha yako.',
    invalidName: hint => `Rĩĩtwa rĩtiiganĩire. ${hint}`,
    nameRequired: 'Thamu iri.',
    creating: 'Inayikira...',
    createAction: 'Unda profile',
    renameTitle: 'Kinya profile',
    renameDescPrefix: 'Kinya kuyasasira directory ya profile na scripts ya kunyithira mukuthenya',
    renameDescSuffix: '.',
    newNameLabel: 'Mbaru',
    renaming: 'Kinya...',
    created: 'Profile yatayi',
    renamed: 'Profile yakinya',
    deleted: 'Profile yakuhewa',
    setupCopied: 'Command ya setup kopiwe',
    soulSaved: 'SOUL.md yasave',
    failedLoad: 'Yakapokere kuyithira profiles',
    failedDelete: 'Yakapokere kuyhesha profile',
    failedCopy: 'Yakapokere kukopia command ya setup',
    failedLoadSoul: 'Yakapokere kuyithira SOUL.md',
    failedSaveSoul: 'Yakapokere kusave SOUL.md',
    failedCreate: 'Yakapokere kundwa profile',
    failedRename: 'Mageni kuchana kwa kumbukumbu'
  },
  cron: {
    close: 'Mala cron',
    title: 'Shughuli zirayarika',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Tsvaga shughuli za cron...',
    loading: 'Kuyetsera shughuli za cron...',
    states: {
      enabled: 'Kwenye',
      scheduled: 'Yarairayi',
      running: 'Anotora',
      paused: 'Anopedwa',
      disabled: 'Akatengeswi',
      error: 'Kikwazo',
      completed: 'Kuhwima'
    },
    deliveryLabels: {
      local: 'Iyi desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Irimi'
    },
    scheduleLabels: {
      daily: 'Tsoka',
      weekdays: 'Ma-akarere',
      weekly: 'Nyakare',
      monthly: 'Nja',
      hourly: 'Awa',
      'every-15-minutes': 'Kwa minitisi 15',
      custom: 'Kighariri'
    },
    scheduleHints: {
      daily: 'Kwa ụtụtụ kwi awa 9:00 AM',
      weekdays: 'Aka hadi Murangari kwi awa 9:00 AM',
      weekly: 'Kwa aka kwi awa 9:00 AM',
      monthly: 'Nja nta wa kwi awa 9:00 AM',
      hourly: 'Kiri kwa awa',
      'every-15-minutes': 'Kwa minitisi 15',
      custom: 'Cron syntax kana uto'
    },
    days: {
      '0': 'Itot',
      '1': 'Aka',
      '2': 'Mbara',
      '3': 'Kere',
      '4': 'Ndirĩ',
      '5': 'Murangari',
      '6': 'Kwi',
      '7': 'Itot'
    },
    dayFallback: value => `mũthenya ${value}`,
    everyDayAt: time => `O mũthenya thaa ${time}`,
    weekdaysAt: time => `Mĩthenya ya wĩra thaa ${time}`,
    everyDayOfWeekAt: (day, time) => `O ${day} thaa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `O mweri mũthenya wa ${dayOfMonth} thaa ${time}`,
    topOfHour: 'Kiri kwa awa',
    everyHourAt: minute => `O thaa :${minute}`,
    newCron: 'Mũtaratara mwerũ wa ihinda',
    emptyDescNew:
      'Panga ũria wa gũtwarithia ta ũrĩa mũtaratara wa ihinda wĩtigĩrĩire. OpenAmer nĩĩkũũtwarithia na ĩtũme macokio kũrĩa ũthuĩte.',
    emptyDescSearch: 'Geragia gũcaria na ciugo cia gũtambũrũka.',
    emptyTitleNew: 'Gũtirĩ mawĩra mapangĩtwo ihinda o na ũmwe',
    emptyTitleSearch: 'Gũtirĩ ikĩngʼana',
    last: 'Ya mũico:',
    next: 'Ĩrĩa ĩrũmĩrĩire:',
    noRuns: 'Gũtirĩ ũtwarithia o na ũmwe',
    manage: 'Taathana',
    showRuns: 'Onania ũtwarithia',
    hideRuns: 'Hitha ũtwarithia',
    runHistory: 'Rũgano rwa ũtwarithia',
    actionsFor: title => `Ciĩko cia ${title}`,
    actionsTitle: 'Ciĩko cia wĩra wa ihinda',
    resume: 'Thiĩ na mbere na wĩra wa ihinda',
    pause: 'Rũngamĩria wĩra wa ihinda',
    resumeTitle: 'Thiĩ na mbere',
    pauseTitle: 'Rũngamĩria',
    triggerNow: 'Ambĩrĩria rĩu',
    edit: 'Thondeka wĩra wa ihinda',
    deleteTitle: 'Eheria wĩra wa ihinda?',
    deleteDescPrefix: 'Ũndũ ũyũ nĩũkweheria ',
    deleteDescSuffix: ' nginya tene. Wĩra ũcio nĩũkũrũgama o rĩu.',
    deleting: 'Nĩ kũeheria...',
    resumed: 'Wĩra wa ihinda ũcookererio',
    paused: 'Wĩra wa ihinda ũrũngiĩtwo',
    triggered: 'Wĩra wa ihinda ũambĩrĩrio',
    deleted: 'Wĩra wa ihinda ũniinĩtwo',
    created: 'Wĩra wa ihinda ũũmbĩtwo',
    updated: 'Wĩra wa ihinda ũgarũrĩtwo',
    failedLoad: 'Gũthoma mawĩra ma ihinda nĩkũremete',
    failedUpdate: 'Kũgarũra wĩra wa ihinda nĩkũremete',
    failedTrigger: 'Kwambĩrĩria wĩra wa ihinda nĩkũremete',
    failedDelete: 'Kũniina wĩra wa ihinda nĩkũremete',
    failedSave: 'Kũhiga wĩra wa ihinda nĩkũremete',
    editTitle: 'Thondeka wĩra wa ihinda',
    createTitle: 'Wĩra mwerũ wa cron',
    editDesc:
      'Update rũrũrũ, prompt, kana kũrĩkĩrĩria. Maũndũ marĩa mahindũkĩte makinyĩra wĩra ũrĩa ũreka kũambĩrĩria.',
    createDesc: 'Hũthĩra prompt nĩguo ĩrũgĩre wĩra weyene. Hũthĩra cron syntax kana ciugo ta "mĩinĩ 15 ĩrĩa ĩrĩkĩte".',
    nameLabel: 'Rĩĩtwa',
    namePlaceholder: 'Ũhoro wa rũcinĩ',
    promptLabel: 'Kĩũria',
    promptPlaceholder: 'Hũthĩra mĩandĩko ya Slack ĩtarĩ thomi na ũndũme imwe ĩrĩa ĩrĩ mĩrongo 5 ya mbeere...',
    frequencyLabel: 'Ũrĩmĩtwo',
    deliverLabel: 'Tuma kũrĩ',
    deliverNeedsHomeChannel: 'hũthĩra channel ya mũciĩ mbeere',
    modelLabel: 'Gĩtungatĩri',
    modelDefault: 'Ya kĩmenero (global model)',
    customScheduleLabel: 'Rũrũrũ rwa kũhũthĩra',
    customPlaceholder: '0 9 * * * kana thiku cia wĩra thaa 9 cia rũcinĩ',
    customHint: 'Cron expression, kana ciugo ta "ora ora" kana "thiku cia wĩra thaa 9 cia rũcinĩ".',
    optional: 'Nĩ kũhũthĩrĩka kana kũtahũthĩrĩka',
    promptRequired: 'Prompt nĩ ĩbatara kũkorwo.',
    promptScheduleRequired: 'Prompt na rũrũrũ nĩ marabatara kũkorwo.',
    scheduleRequired: 'Rũrũrũ nĩ rũbatara kũkorwo.',
    scriptOnlyEditHint: 'Wĩra wa script tu (hatirĩ AI prompt). ID ya wĩra:',
    saveChanges: 'Hinda maũndũ',
    createAction: 'Ũmbe cron',
    tabs: {
      jobs: 'Mĩwĩra',
      blueprints: 'Mĩcemanĩo'
    },
    blueprints: {
      tab: 'Mĩcemanĩo',
      startFrom: 'Thoma na',
      custom: 'Kendi',
      subtitle: 'Automation dzaari',
      dialogDesc: 'Cuba ma̱thenyo na ukaitia.',
      scheduleIt: 'Ukaitia',
      scheduling: 'Kukaitia...',
      scheduled: 'Mfumo wakutishwa',
      loading: 'Kuyithirira mifumo...',
      failedLoad: 'Kudhirowa kuyithirira mifumo',
      emptyTitle: 'Hakuna mifumo iripo',
      emptyDesc: 'Hakuna automation mifumo iripo kwa backend iyi.'
    },
    runOk: 'Sawa',
    runFailed: 'Kũrĩtũka'
  },
  artifacts: {
    search: 'Tafuta zinyorisi...',
    refresh: 'Rukomesha zinyorisi',
    refreshing: 'Kukomesha zinyorisi',
    indexing: 'Kunyorisha zinyorisi za session ya mpya',
    tabAll: 'Wonse',
    tabImages: 'Picha',
    tabFiles: 'Mafayilo',
    tabLinks: 'Viiri',
    noArtifactsTitle: 'Hakuna zinyorisi zekutano',
    noArtifactsDesc: 'Mbica cia kũũmbwa na mĩandĩko ya mĩhũthĩro nĩĩkaoneka haha rĩrĩa session ikũũmba.',
    failedLoad: 'Artifacts ndĩhotikaga kũrehe',
    openFailed: 'Kũhũra nĩ kũneneire',
    itemsImage: 'mbica',
    itemsLink: 'linki',
    itemsFile: 'mĩandĩko',
    itemsGeneric: 'ndũire',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ya ${total}`,
    goToPage: (itemLabel, page) => `Thii kũrĩ page ya ${itemLabel} ${page}`,
    colTitleLink: 'Rĩĩtwa rĩa link',
    colTitleFile: 'Rĩĩtwa',
    colTitleDefault: 'Kĩongo / rĩĩtwa',
    colLocationLink: 'URL',
    colLocationFile: 'Njĩra',
    colLocationDefault: 'Handũ',
    colSession: 'Kĩhinda',
    kindImage: 'mbica',
    kindFile: 'mũandĩko',
    kindLink: 'linki',
    chat: 'Ũrathi',
    copyUrl: 'Kopia URL',
    copyPath: 'Kope njia'
  },
  sidebar: {
    nav: {
      'new-session': 'Seshoni Mpya',
      skills: 'Ikweli',
      messaging: 'Sema',
      artifacts: 'Mamwambu'
    },
    searchAria: 'Ketaga seshoni',
    searchPlaceholder: 'Ketaga seshoni…',
    clearSearch: 'Bura ketaga',
    noMatch: query => `Hatirĩ session o na imwe ĩhotanĩte na “${query}”.`,
    results: 'Muthii',
    pinned: 'Kambasira',
    sessions: 'Seshoni',
    cronJobs: 'Ishiogi',
    groupAriaGrouped: 'Ria seshoni ngi iri',
    groupAriaUngrouped: 'Gwara seshoni ne workspace',
    showProjects: 'Ria miprojeni',
    showSessions: 'Ria seshoni',
    groupTitleGrouped: 'Kugharagia seshoni',
    groupTitleUngrouped: 'Gwara ne workspace',
    allPinned: 'Yeyote iri ndi akambasirwe. Kugharagia chat kuti rikonde mu recents.',
    shiftClickHint: 'Shift-click chat kuti kambasira',
    noWorkspace: 'Hatirĩ workspace',
    noProject: 'Hatirĩ project',
    projectEmpty: 'Gũtirĩ sesheni o rĩmwe',
    noSessions: 'Gũtirĩ sesheni o rĩmwe',
    projects: {
      sectionLabel: 'Mĩbango',
      newButton: 'Mũbango mwerũ',
      createTitle: 'Mũbango mwerũ',
      createDesc: 'Ĩta kĩharo kĩa wĩra na ũongerere folda ĩmwe kana nyingĩ.',
      renameTitle: 'Cinca rĩĩtwa rĩa mũbango',
      addFolderTitle: 'Ongerera folda',
      namePlaceholder: 'ta Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Ũhoro',
      ideaPlaceholder: 'Mũbango ũyũ nĩ ũhoro wa kĩ? (ũrekĩtwo kũrĩ IDEA.md)',
      ideaGenerate: 'Thondeka ũhoro',
      ideaGenerating: 'Gũthondeka…',
      ideaShuffle: 'Cinca templati',
      noFolders: 'Gũtirĩ folda ĩongerĩtwo.',
      addFolder: 'Ongerera folda',
      primaryBadge: 'Ya mbere',
      removeFolder: 'Ruta',
      create: 'Thondeka',
      menu: 'Maũndũ ma mũbango',
      menuRename: 'Hindura ĩtwa',
      menuAppearance: 'Mũonekano',
      noColor: 'Gũtĩrĩ rangi',
      menuAddFolder: 'Ongerera folda',
      menuSetActive: 'Ĩka ĩhũthĩrwo',
      menuDelete: 'Thiria',
      reveal: 'Onania thĩinĩ wa folda',
      copyPath: 'Kopi rũrĩrĩ',
      removeFromSidebar: 'Hithirĩria kuuma kĩrĩra-mũhaka',
      createFailed: 'Ndĩhotikaga kũũmbĩra prọjekiti',
      staleBackend:
        'Update backend ya OpenAmer nĩguo ũũmbĩre prọjekiti — backend yaku nĩ ya tene gũkĩra app ĩno ya desktop (Settings → Updates → Backend).',
      deleteConfirm:
        'Ũndũ ũyũ nĩũhokaga prọjekiti yaigĩrĩirũo kuuma OpenAmer. Maandĩko, git repos, na worktrees ndĩhũthĩrũkaga.',
      startWork: 'Worktree njerũ',
      newWorktreeTitle: 'Worktree njerũ',
      newWorktreeDesc: 'Twa branch ya worktree ĩno rĩĩtwa.',
      branchPlaceholder: 'mũhaka: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Rata branch…',
      baseBranchNone: 'Che mizani haikapati',
      startWorkFailed: 'Haikwaga kuvaka worktree',
      convertBranch: 'Rukwama branch…',
      convertBranchTitle: 'Rukwama branch',
      convertBranchDesc: 'Furuka mizani yakihiri, kana kuvaka worktree kwa mizani huru.',
      convertBranchPlaceholder: 'Tafuta mizani…',
      convertBranchInstead: 'Rukwama branch ekipo',
      branchOpenExisting: 'Furuka',
      branchSwitchHome: 'Tshintsha home',
      branchCreateWorktree: 'Worktree mbaru',
      branchesLoading: 'Inathira mizani…',
      noBranches: 'Che mizani haikapati',
      removeWorktree: 'Thika worktree',
      removeWorktreeFailed: 'Haikwaga kuthika worktree (michanganyo isiijayo?)',
      removeWorktreeConfirm:
        'Thika ku git (iyichua folder worktree; ibara mizani ira), kana ikomeza ukome lane kwisidebar kwa kusanya worktree pa disk.',
      removeWorktreeDirty:
        'Worktree iyi iki na michanganyo isiijayo. Thika kuthika (ichuchura michanganyo), kana ikomeza ukome lane kikae na icheke worktree pa disk.',
      forceRemove: 'Thika kuthika',
      enter: label => `Gũgũra ${label}`,
      reorder: label => `Gũkũrũria ${label}`,
      toggle: label => `Hindura ${label} mĩhĩtũku`,
      back: 'Mitundu yose'
    },
    newSessionIn: label => `Kĩhĩtũku kĩerũ thĩinĩ wa ${label}`,
    showMoreIn: (count, label) => `Onania ${count} ingĩ thĩinĩ wa ${label}`,
    loading: 'Inathira…',
    loadMore: 'Ongeza zaidi',
    loadCount: step => `Hĩndĩra ${step} ingĩ`,
    row: {
      pin: 'Kanga',
      unpin: 'Kangur',
      copyId: 'Nakili ID',
      export: 'Hamisha',
      branchFrom: 'Tawi',
      rename: 'Hindika',
      archive: 'Hifadhi',
      newWindow: 'Dirisha kipya',
      hideTabBar: 'Ficha bara ya tabia',
      openInNewTab: 'Fungura kwenye tabia nguva',
      openInSplit: 'Fungura kwenye mgawanyiko',
      copyIdFailed: 'Haikuwezi kunakili ID ya sesheni',
      actionsFor: title => `Mawĩko ma ${title}`,
      sessionActions: 'Vitendekezi vya sesheni',
      sessionRunning: 'Sesheni inaendelea',
      needsInput: 'Inahitaji taari yako',
      waitingForAnswer: 'Inasubiri jawabu yako',
      finishedUnread: 'Imekwisha — haijasomwa',
      backgroundRunning: 'Kazi ya nyuma inaendelea',
      handoffOrigin: platform => `Yahĩtĩirũo kuuma ${platform}`,
      ownedByProfile: profile => `Profaili: ${profile}`,
      renamed: 'Imehindikwa',
      renameFailed: 'Kuhindika kumeshindwa',
      renameTitle: 'Hindika sesheni',
      renameDesc: 'Weka hii mazungumano jina la kukumbushika. Acha tupu ili kufuta.',
      untitledPlaceholder: 'Sesheni bila jina',
      untitledChat: id => `Kũrũgana ${id}`,
      ageNow: 'sasa',
      ageDay: 'siku',
      ageHour: 'saa',
      ageMin: 'dak'
    },
    dateDivider: {
      today: 'Mapema ya leo',
      yesterday: 'E njoro',
      thisWeek: 'Mapema ya wikū',
      lastWeek: 'Wikū yaci',
      thisMonth: 'Mapema ya mwezi'
    }
  },
  composer: {
    message: 'Ujumbe',
    wakingProfile: profile => `Kũũkĩra ${profile}…`,
    placeholderStarting: 'Kusanza OpenAmer...',
    placeholderReconnecting: 'Kunganisha tena kwa OpenAmer…',
    placeholderFollowUp: 'Tuma ujumbe wa ufuatiliaji',
    newSessionPlaceholders: [
      'Tũrĩ kwaka kĩĩ?',
      'He OpenAmer ũtĩĩri',
      'Ũrĩ na kĩĩ mũinĩ?',
      'Tavetia ũrĩa ũkwendaga',
      'Tũhĩndĩre maũndũ mage?',
      'Ũria kĩndũ kĩothe',
      'Ambĩrĩria na mũbango'
    ],
    followUpPlaceholders: [
      'Tũma ũhoro mũngĩ',
      'Ongerera ũhoro mũingĩ',
      'Thondeka ũũria',
      'Kĩĩ kĩngĩ?',
      'Thiĩ mbere',
      'Thiĩ mbere mũno',
      'Hĩndĩra kana ũthiĩ mbere'
    ],
    startVoice: 'Anza mazungumano ya sauti',
    queueMessage: 'Panga ujumbe',
    steer: 'Ongoza uteuro uo sasa',
    stop: 'Jubika',
    send: 'Thuma',
    speaking: 'Mũrĩ',
    transcribing: 'Kwaĩrịta',
    thinking: 'Ũga',
    muted: 'Mũkwe',
    listening: 'Tara',
    muteMic: 'Mũkwe maɓa',
    unmuteMic: 'Rũrĩ maɓa',
    stopListening: 'Jĩma tara ma thuma',
    stopShort: 'Jĩma',
    endConversation: 'Kwụsị mijiwe',
    endShort: 'Kwụsị',
    stopDictation: 'Jĩma kũũrĩ',
    transcribingDictation: 'Kwaĩrịta kũũrĩ',
    voiceDictation: 'Kũũrĩ maɓa',
    speakReplies: 'Vũta mabala',
    stopSpeakingReplies: 'Jĩma vũta mabala',
    lookupLoading: 'Naanin…',
    lookupNoMatches: 'Kutĩĩrĩ.',
    lookupTry: 'Gẽrĩ',
    lookupOr: 'kana',
    commonCommands: 'Mabwiria maingĩ',
    hotkeys: 'Kĩbato cia haraka',
    helpFooter: 'Ĩhingũra panel yothe · backspace ĩruta',
    commandDescs: {
      '/help': 'Mũrũngo wothe wa mabwiria + kĩbato cia haraka',
      '/clear': 'ambĩrĩria mũcemanio mwerũ',
      '/resume': 'cooka kũrĩ mũcemanio mũrĩa mbere',
      '/details': 'hĩndĩra mũtĩndo wa maandĩko',
      '/copy': 'kopa kĩĩ ũthuurĩte kana ũhoro wa mũteithia wa mũthia',
      '/quit': 'uma openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'referensia: mafaĩru, mafolda, urls, git',
      'composer.slash': 'palette ya mabwiria ya slash',
      'composer.help': 'ũteithio ũyũ wa haraka (delete nĩ gũruta)',
      'composer.sendNewline': 'tumia · Shift+Enter nĩ kũndũ kũrũ',
      'composer.sendQueued': 'tumia rũrutũ rũrũrũrũ rũrĩa rũrĩ kĩndũ',
      'keybinds.openPanel': 'nyamũ ciothe cia kĩhandũ kia keyboard',
      'composer.cancel': 'firagĩria · thuthuria',
      'composer.history': 'garũra popover / historia'
    },
    attachUrlTitle: 'Ongega URL',
    attachUrlDesc: 'OpenAmer nĩĩkũruta rũrutũ rũu na ĩrũtũmie ta ũhoro wa rũrutũ rũrũ.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Andĩka URL yothe, ta ',
    attach: 'Ongega',
    queued: count => `${count} Nĩĩrĩrĩte`,
    queuedPaused: count => `${count} Nĩĩrĩrĩte — nĩĩĩrũgamĩte`,
    attachmentOnly: 'Rũrutũ rwa kĩongeko tu',
    emptyTurn: 'Rũrutũ rũtana',
    attachments: count => `${count} kĩongerero${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kũrũngĩra thĩinĩ wa composer',
    editingQueuedInComposer: 'Kũrũngĩra rũrutũ rũrĩa rũrĩ kĩndũ thĩinĩ wa composer',
    queueEdit: 'Rũngĩrĩra',
    queueSendNext: 'Rũrutũ rũrũrũrũ',
    queueSend: 'Tuma',
    queueDelete: 'Hura',
    queueResume: 'Thuthuria rĩngĩ',
    queueResumeTip: 'Nĩ kũniinĩrĩrio nĩ Stop — thuthuria kũtuma rũrutũ rũrĩa rũrĩ kĩndũ',
    queueStuckTitle: 'Ũhoro wa kĩndũ ndũtũmatwo',
    queueStuckBody: 'Rũrutũ rũrĩa rũrĩ kĩndũ nĩ rũtũmaga kũga. Rũrĩ gũkũ — geria kũrũtuma rĩngĩ.',
    previewUnavailable: 'Kũrĩ kũndũ gũtari preview',
    previewLabel: label => `Onyesho ${label}`,
    couldNotPreview: label => `Ndĩkũhotika kũonania ${label}`,
    removeAttachment: label => `Hura ${label}`,
    dictating: 'Nĩ kũandĩka na mũgambo',
    preparingAudio: 'Nĩ kũrũmbũya audio',
    speakingResponse: 'Nĩ kũnegera mũgambo',
    readingAloud: 'Nĩ kũthoma na mũgambo',
    themeSuggestions: 'Maandĩko ma desktop',
    noMatchingThemes: 'Tari maandĩko marĩ na kĩndũ kĩu.',
    themeTryPre: 'Geria ',
    themeTryPost: '.',
    attachLabel: 'Ongega',
    files: 'Maandĩko…',
    folder: 'Folda…',
    images: 'ithombe…',
    pasteImage: 'Andĩka ithombe',
    url: 'URL…',
    promptSnippets: 'Kĩndũ kia prompt…',
    tipPre: 'Ũteithio: andĩka ',
    tipPost: 'nĩ kũreke kũmenyerera maandĩko.',
    snippetsTitle: 'Kĩndũ kia prompt',
    snippetsDesc: 'Thapura prompt ya kũambĩrĩria nĩ kũĩkinyia thĩinĩ wa composer.',
    dropFiles: 'Kinyia maandĩko nĩ kũmũongega',
    dropSession: 'Kinyia nĩ kũtũma chat ĩno',
    snippets: {
      codeReview: {
        label: 'Kũrũngĩra code',
        description:
          'Thuthuria mĩnyamũ ya rĩu nĩ kũmenya kũrĩ na phuutu, mĩnyamũ ĩrĩa ĩtũmĩrĩirũo, na thithio itarĩho.',
        text: 'Thuthuria ĩno nĩ kũmenya phuutu, mĩnyamũ ĩrĩa ĩtũmĩrĩirũo, na thithio itarĩho.'
      },
      implementationPlan: {
        label: 'Mũbango wa kũhũthĩra',
        description: 'Andĩka mũbango mbere ya kũhũthĩra code nĩguo mĩnyamũ ĩtũũre ĩrĩ na kĩndũ kĩmwe.',
        text: 'Andĩka mũbango mũkũrũ mbere ya kũhũthĩra code.'
      },
      explainThis: {
        label: 'Taonania ĩno',
        description: 'Taonania ũrĩa code ĩno ĩrĩkũrũka na onania maandĩko ma kũrĩ.',
        text: 'Taonania ũrĩa ĩno ĩrĩkũrũka na onania maandĩko ma kũrĩ.'
      }
    },
    promptLab: {
      title: 'Lab ya cĩũria',
      description: 'Thiĩaria, rora kũringana na mũtaratara, kana igĩra cĩũria ciaku.',
      searchPlaceholder: 'Thiĩaria cĩũria',
      saved: 'Cĩũria cĩigĩrĩte',
      savedEmpty: 'Gũtirĩ cĩũria cĩigĩrĩte rĩu',
      topicsTitle: 'Mĩtaratara',
      showLess: 'Onania hanini',
      showMore: 'Onania hingĩ',
      filterAll: 'Ciothe',
      filterCore: 'OpenAmer',
      filterOwn: 'Ciakwa',
      empty: 'Gũtirĩ kĩũria kĩringana',
      emptyHint: 'Thuura mũtaratara ũngĩ kana thima rĩaria.',
      newPrompt: 'Kĩũria kĩerũ',
      newPromptTitle: 'Rĩĩtwa',
      newPromptBody: 'Mũandĩkĩre wa kĩũria na [mĩhaka]',
      savePrompt: 'Igĩra kĩũria',
      cancelPrompt: 'Tiga',
      bookmark: 'Menya kĩũria',
      unsavePrompt: 'Ethia kĩmenyithia',
      removePrompt: 'Thima kĩũria',
      suggestedByCore: 'Kĩhunjĩrio nĩ OpenAmer',
      createdByYou: 'Kĩthondeketwo nĩ we',
      insertHint: 'Kĩũria kĩmwe gĩikĩrĩrĩra mũandĩki',
      topics: {
        analyze: 'Cũrĩria',
        ask: 'Kikia',
        assist: 'Thamutha',
        followUp: 'Kufuatilia',
        code: 'Kandika',
        create: 'Thungika',
        edit: 'Hariri',
        learn: 'Kigia',
        optimize: 'Kubora',
        personalize: 'Githia',
        prepare: 'Yandaika',
        troubleshoot: 'Sagua matatizo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Linganisha uchambuzi wa AI uliotumika na uchambuzi wa mkono kwa [purpose]: nguvu, mapengo, na njia ipi inashinda kwa kila hali.',
          title: 'Linganisha AI na uchambuzi wa mkono'
        },
        'compare-options': {
          body: 'Orodhesha manufaa na hasara za [Option A] na [Option B] kwa [project] kwa kutumia vigezo vile vile, kisha pendekeza moja pamoja na sababu yake.',
          title: 'Pima chaguo A na B'
        },
        'compare-history': {
          body: 'Linganisha jinsi [projects or approaches] zilivyofanya kwa [time range] na toa mafunzo yanayotumika bado.',
          title: 'Linganisha utendaji wa zamani'
        },
        'summarize-differences': {
          body: 'Muhtasari tofauti kuu kati ya [tool 1] na [tool 2] kwa [use case] katika jedwali: uwezo, gharama, juhudi, hatari.',
          title: 'Muhtasari wa tofauti za zana'
        },
        'root-cause': {
          body: 'Chambua [symptom] na utengee chanzo kikuu na athari ya pembeni. Kwa kila nadharia, taja ukaguzi ambao ungeithibitisha kuwa si kweli.',
          title: 'Tenga chanzo na dalili'
        },
        'measure-claim': {
          body: 'Hoja yangu ni [claim]. Fafanua kipimo hasisi kinachothibitisha au kuthibitisha kuwa si kweli, kisha kikite na ueleze namba.',
          title: 'Badilisha hoja kuwa kipimo'
        },
        'clarify-scope': {
          body: 'Kabla ya kutekeleza [task], niulize maswali matano ambayo majibu yake yatabadilisha muundo zaidi.',
          title: 'Fafanua kabla ya kujenga'
        },
        'challenge-assumptions': {
          body: 'Orodha uragambiro wote urio rucagana ruceto kuona [area]. Eka cia kuona kuona kana cia kucece.',
          title: 'Eka uragambiro ucuki'
        },
        'whats-missing': {
          body: 'Cii cimurikire hii kucema [goal] ithi rikagambana? Eka cia kuuma kuona, maboko, macdocu na utaratibu wa errors kila mooto.',
          title: 'Cii cimurikire kigi'
        },
        'decision-record': {
          body: 'Andika rwandiko rufu rwa maamuzi kwa [decision]: mũtuko, njia zilizotaragwa, uamuzi, matokeo, na cia kuuhindura.',
          title: 'Andika rwandiko rwa maamuzi'
        },
        'second-opinion': {
          body: 'Ũka wa mũtũ wa kũnyirũra [plan or code]. Kĩrĩ kĩhĩ gĩcagĩa kĩa kũhĩrĩkĩra kũa, na kĩrĩ kĩa kũrĩa kũgĩrĩa?',
          title: 'Ruta oparwa oya mwengine'
        },
        'plan-my-day': {
          body: 'Panga ũrithi wa mũritho uyu kwa mũhitho, kĩrĩ gĩcagĩa kĩa mũritho wa maathu uũkũ wa kũhĩrĩkĩra, na sababu ya kĩrĩ kĩa.',
          title: 'Handika mũthenya wakwa'
        },
        'summarize-thread': {
          body: 'Hũmbũra rũrĩrĩ rũrũ: maũndũ marĩa mwarĩire, ciajũrĩro cia kũigana, na kĩrĩa gĩkuumĩka. Tũma rũrĩrĩ rũtũũre rũrũmũ gũkĩra ciugo 150.',
          title: 'Hũmbũra rũrĩrĩ rũrũ'
        },
        'draft-reply': {
          body: 'Andĩka mũyũryo wa [message] na mũgambo wakwa: mũrũmũ, wa ma, hatarĩ ciugo cia kũnyũga. Taura kĩndũ kĩmwe kĩrĩa ndĩrĩ uumĩte kũrĩ mao.',
          title: 'Andĩka mũyũryo'
        },
        checklist: {
          body: 'Gũcũrũra [goal] gĩtuĩke rũrutĩ rwa kũrũmbũya na kĩmenyithia gĩa kũmenya kĩrĩa kĩonwo, nĩguo gĩkĩndũ gĩtũũre gĩtari kũmenyithio ta kĩonwo hatarĩ ũira.',
          title: 'Gũcũrũra gĩtũĩke rũrutĩ rwa kũrũmbũya'
        },
        'meeting-notes': {
          body: 'Gũcũrũra mwandĩko ũyũ gĩtuĩke maũndũ ma gwĩka na mũndũ ũrĩa ũkũguĩrĩra na kĩrĩa gĩkuumĩka, na uandĩke maũndũ marĩa matari kũmenyithio.',
          title: 'Mwandĩko kũrĩ maũndũ ma gwĩka'
        },
        'resume-work': {
          body: 'Soma ũrĩa wĩra ũyũ ũrĩ naguo na ũndage kũrĩa twatigire, kĩrĩa kĩmenyo, na kĩndũ kĩmwe gĩa kũmbatĩra.',
          title: 'Tũmĩrĩre kũrĩa twatigire'
        },
        'find-open-todos': {
          body: 'Rata wĩra ũyũ nĩguo uone TODO, FIXME na mĩtũũrĩre ya kōdu ĩtarĩ kũrĩkia, na uciage kũringana na kĩrĩa gĩkũrehe thĩna angĩtigwo.',
          title: 'Rĩta mĩthia ĩthirĩte'
        },
        'recap-session': {
          body: 'Eciria mũcemanio wa mũthiru wĩgiĩ [topic]: nĩ kĩĩ kĩahindũkire thĩinĩ wa diski, nĩ kĩĩ kĩaagerirwo o, na nĩ kĩĩ kĩgĩtĩĩrĩire ũira.',
          title: 'Eciria mũcemanio wa mũthiru'
        },
        'catch-up-changes': {
          body: 'Nyonyora thingarĩa cĩrĩ ũrĩ wa code ũrĩ wa mbere [date or commit], kĩ rũgana mĩrĩra wa kĩrĩa, mĩrĩra wa code, na mĩrĩra wa mũrĩ.',
          title: 'Kĩrĩra kĩa maũndũ marĩa mahindũka'
        },
        'restore-context': {
          body: 'Reke nĩndake kĩmenyo gĩakwa kĩa [task] kuma kũrĩ repo na noti: kĩrĩa kĩrĩkũrĩka, ũrĩa kĩgerigwo, na handũ harĩa kĩnyaraga.',
          title: 'Gũca kĩmenyo gĩakwa'
        },
        'code-review': {
          body: 'Thuthuria maũndũ marĩa mahindũka nĩguo ũone kũrĩa kũna, maũndũ marĩa matigwo, na thigirĩro cia kũndũ. Heana ripoti kũringana na ũritũ, na ũtũũre ũtũũra failyi na mũrari.',
          title: 'Kũthuthuria kōdu'
        },
        'implementation-plan': {
          body: 'Andĩka mũbango mũkũrũ wa kũreka kōdu: failyi, ũrĩa maũndũ makĩndũka, kĩrĩa gĩtũũraga kĩrĩ kĩhatara, na ũrĩa gũkĩgerigwo.',
          title: 'Mũbango wa kũreka kōdu'
        },
        'explain-this': {
          body: 'Taalũra ũrĩa ũyũ ũrĩkũrĩka na njĩra ya kũndĩra failyi cia kũrĩ: handũ ha kũambĩrĩria, ũrĩa data ĩthiĩ, na maũndũ marĩa matari mĩhaka.',
          title: 'Taalũra kōdu ĩno'
        },
        'write-tests': {
          body: 'Andĩka thigirĩro cia kũndũ cia maũndũ marĩa matigwo, na ũtũũre ũandĩka ĩmwe ĩrĩa ĩgaaga mbere ya kũreka kũrĩ. Ciakie na ũone kĩrĩa kĩumĩra.',
          title: 'Andĩka thigirĩro cia kũndũ cia kũndũ'
        },
        'find-bug': {
          body: 'Rũmĩrĩra nĩkĩ [symptom] gĩkĩkoragwo. Heana wĩra ũmwe na ũmwe, ũmenye kana nĩ wa ma na kĩgerigĩro, na hinda-hinda ũhindũre kōdu.',
          title: 'Rũmĩrĩra bug'
        },
        'tighten-diff': {
          body: 'Hindũra maũndũ maya nĩguo makuoneke ma nini na mathire thĩna. Andĩka kĩrĩa ũkũtigĩra na nĩkĩ.',
          title: 'Tũma diff ĩkorwo nini'
        },
        'scaffold-feature': {
          body: 'Haka [feature] kuuma kũambĩrĩria nginya kũrĩkia: data model, handũ ha kũambĩrĩria, thigirĩro na docs. Taĩtĩra failyi ciothe ĩrĩa ũkũũmbĩ',
          title: 'Haka feature'
        },
        'write-readme': {
          body: 'Andĩka README ya prōjekiti ĩno: kĩrĩa ĩrĩkũrĩka, ũrĩa ĩkũrũrũka, ũrĩa ũkũmenya atĩ nĩ ĩrĩkũrĩka, na mĩhaka ya rĩu.',
          title: 'Andĩka README'
        },
        'api-endpoint': {
          body: 'Ongeka endpoint ya [resource]: route, validation, maũndũ ma phũtũ na thigirĩro ya kũndũ. Rũmĩrĩra mĩatũ ĩrĩa ya rĩu.',
          title: 'Ongeka endpoint'
        },
        'ui-component': {
          body: 'Umbĩka [component] na mĩatũ ĩrĩa ya rĩu: states cia loading, empty, error na full, pamwe na keyboard access.',
          title: 'Umbĩka UI component'
        },
        'sample-data': {
          body: 'Umbĩka data ya mĩhaka ya [entity]: mĩrari 20 ĩrĩa ĩonania maũndũ marĩa UI yaigĩrĩire kũmenya.',
          title: 'Umbĩka sample data'
        },
        'rename-across': {
          body: 'Gūcūra [old name] rīta [new name] kũndũ guothe kũrĩa kũhũthīrĩtwo, kũrūmīra na thigūku, maandīko na mīatīro. Onania mīanda mbere ya gūcūra.',
          title: 'Gūcūra rīta thīinī wa codebase'
        },
        'extract-function': {
          body: 'Gūthura [block] ūīke function ĩrĩ rīta na thigūku. Tīgīra mīatīro ta arĩa marī na ūgīre kīonereria kīrīta kīrī kīega.',
          title: 'Gūthura function'
        },
        'migrate-api': {
          body: 'Gūthutha [call site] kũndũ [new API]. Andīka mīatīro yothe ĩrĩa ĩgarūrĩte na ūīke thigūku ya oga.',
          title: 'Gūthutha kũndũ API njerū'
        },
        'update-deps': {
          body: 'Gūthutha [dependency] kũndũ version njerū ĩrĩa ĩrutaga wīra, rũgama thigūku, na ūhe ripoti ya kīrĩa kīathire hamwe na diff ĩrĩa ĩrīrīrīire.',
          title: 'Gūthutha dependencies'
        },
        'format-pass': {
          body: 'Kũhũthīra formatter kũndũ [path] ta commit ĩmwe nīguo gūcūra kũrĩa kũrũmīra gūthomeke wega. Onania atī diff nī ya formatter tū.',
          title: 'Kũhũthīra formatter tū'
        },
        'tour-codebase': {
          body: 'Nīhereke ūhoro wa codebase ĩno: mīanda ĩtano ĩrĩa ĩtaūrigīra mīatīro mīingī, na mũrūmīro ũrĩa wīega, na kīo kīmwe kīa kīo.',
          title: 'Gūthoma codebase'
        },
        'teach-concept': {
          body: 'Nīrutīre [concept] kũambīrīria na kīrĩa nīmenye tū kũrĩ [related thing], na ngīrīro ĩmwe na kīonereria kīmwe kĩa kīonereria.',
          title: 'Nīrutīre concept'
        },
        'trace-dataflow': {
          body: 'Rũmīrīra [value] kũambīrīria kũndũ kũingīra thīinī wa system nginya kũndũ kũhīkanīrĩtwo na kũonanīrio. Twa rīta rīa kũndũ guothe na file na function.',
          title: 'Rũmīrīra mīatīro ya data'
        },
        'quiz-me': {
          body: 'Nīniūre [topic] na mathūko mathano marĩa marutaga ũhoro mũrũmīru, na ūndīrīre marĩa ndīmenyaga.',
          title: 'Nīniūre'
        },
        'reading-list': {
          body: 'Nīhereke mīanda mīkū ya gūthoma kũrĩ [topic]: mīanda ya mbere, na kīo kīmwe kīa kīo kīrĩa kīītaūrigīra na kīrĩa gītikītaūrigīra.',
          title: 'Gūthura mīanda ya gūthoma'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] na ūteithie mīatīro ĩtatū ĩrĩa ĩhũthīraga hinda mīngī na namba. Ndūgarūre kīndū o na kīmwe nginya measurement ĩrīkīrĩtwo.',
          title: 'Profile hot path'
        },
        'reduce-tokens': {
          body: 'Hūrīra mīatīro ya token ya [prompt or request] nī kīga kīmwe tū tūtikūthire mīatīro ĩrĩa ĩgarūrania mīatīro. Onania mbere na thutha.',
          title: 'Hūrīra mīatīro ya token'
        },
        'cache-plan': {
          body: 'Design cache ya [call]: key, invalidation, staleness risk na thigūku ĩrĩa ĩonania atī stale read ndīkanīke.',
          title: 'Ongeza cache'
        },
        'query-tuning': {
          body: 'Hindika [query] na uonyeshe mpango mbele na nyuma. Kama mpango hautengenezwi, sema hivyo na usimame.',
          title: 'Lenga query'
        },
        'bundle-size': {
          body: 'Eleza kinachofanya [bundle] kukua kwa [size] na ukiondoe bila kubadilisha tabia. Onyesha uthibitisho wa tofauti ya ukubwa.',
          title: 'Punguza bundle'
        },
        'set-tone': {
          body: 'Kuanzia sasa jibu kwa [tone, kwa mfano mkali na mfupi]. Weka msimbo na commits kwa Kiingereza.',
          title: 'Weka toni'
        },
        'set-format': {
          body: 'Jibu kwa matokeo kwanza, kisha mistari mitatu ya kusaidia. Hakuna utangulizi, hakuna muhtasari mwishoni.',
          title: 'Weka muundo wa jibu'
        },
        'define-boundaries': {
          body: 'Kumbuka sheria hizi za mradi huu: kila wakati [fanya hii], kamwe [fanya hiyo]. Tumia bila kuuliza tena.',
          title: 'Fafanua zilizofanywa na zisizofanywa'
        },
        'remember-context': {
          body: 'Hifadhi hii kama muktadha wa kudumu: [fact]. Tumia katika mazungumzo yajayo bila kuuliza.',
          title: 'Kumbuka muktadha huu'
        },
        'explain-my-style': {
          body: 'Soma ujumbe wangu wa mwisho na ueleze mtindo wangu wa kazi kwa makpointi matano, kisha niambie unapaswa kubadilisha nini ili kukufaa.',
          title: 'Soma mtindo wangu'
        },
        'release-checklist': {
          body: 'Andika orodha ya ukaguzi wa kutolewa kwa [version]: nini kilichothibitishwa, nini kinachotolewa, nini kinachotangazwa, na kituo cha kurejesha.',
          title: 'Orodha ya ukaguzi wa kutolewa'
        },
        'migration-plan': {
          body: 'Andika mpango wa uhamisho kwa [change]: mpangilio wa hatua, kile kinachoweza kuendeshwa mara mbili kwa usalama, na jinsi ya kuthibitisha kila hatua.',
          title: 'Mpango wa uhamisho'
        },
        'test-plan': {
          body: 'Andika mpango wa majaribio kwa [feature]: kesi zinazohusu, kila moja test moja, na ile ungeandika kwanza.',
          title: 'Mpango wa majaribio'
        },
        'risk-register': {
          body: 'Orodhesha hatari za [plan] pamoja na uwezekano, athari na ishara ya awali ya bei rahisi kwa kila moja.',
          title: 'Kadi ya hatari'
        },
        'rollback-plan': {
          body: 'Andika mpango wa kurejesha kwa [change]: hatua sahihi za kurudi nyuma, data inayopaswa kuhifadhiwa, na jinsi ya kuthibitisha kurejesha kulifanya kazi.',
          title: 'Mpango wa kurejesha'
        },
        'debug-repro': {
          body: 'Ũkenga mũrĩ wa bug ũrĩ wa mũrĩ, ũnyonyora akĩrĩa. Ūtũ kĩrĩa mũrĩ wa bug ũrĩ wa mũrĩ.',
          title: 'Ũkenga mũrĩ wa bug'
        },
        'read-stacktrace': {
          body: 'Soma stack trace ũyu, amba frame ya mũrĩ wa mbere ĩtũ wa gĩcĩ, kĩ uba mũrĩ wa code ũrĩ wa gĩcĩ.',
          title: 'Soma stack trace'
        },
        'flaky-test': {
          body: 'Chĩrĩ kĩrĩa [test] ĩrĩ na mũrĩ: nĩ kĩrĩa wa thogora, nĩ mũrĩ wa kĩrĩa, nĩ kĩrĩa wa environment? Rũnga evidence, kĩrĩa kĩrĩa.',
          title: 'Taminga test ya mũrĩ'
        },
        'env-diff': {
          body: 'Rũgana environment ĩrĩ [thing] ĩrĩ na kĩrĩa na environment ĩrĩ ĩrĩ na kĩrĩa: versions, paths, env vars, permissions.',
          title: 'Mũrĩ ũyu ũrĩ na mũrĩ: [symptom]. Chĩrĩ kĩrĩa ĩrĩ na kĩrĩa, rũkũa, kĩrĩa mũrĩ na mũrĩ.'
        },
        'recover-state': {
          body: 'Recovera mũrĩ ũrĩ na mũrĩ',
          title: 'Rũgana environments'
        }
      }
    }
  },
  statusStack: {
    agents: 'Wakili',
    background: count => `${count} Mandhari`,
    subagents: count => `${count} Wakili mdogo${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Wĩra ${done}/${total}`,
    running: 'Nĩ kũrũkũka',
    stop: 'Tiga',
    dismiss: 'Hura',
    exit: code => `guoya ${code}`,
    coding: {
      title: 'Mũtĩ wa wĩra',
      noBranch: 'Tari branch',
      detached: 'nĩ kũregetwo',
      clean: 'Nĩ thahamu',
      changed: count => `${count} ihĩndũrĩte`,
      ahead: count => `${count} mbere`,
      behind: count => `${count} nyuma`,
      review: 'Thamine',
      close: 'Funga',
      openChanges: 'Kura Maũndũ Marĩa Maũhũreire',
      openFile: 'Kura Faĩru',
      stage: 'Getha',
      unstage: 'Futa getha',
      stageAll: 'Saba nyuma',
      viewAsTree: 'Tiga kwa mukhavara',
      viewAsList: 'Tiga kwa orooro',
      revert: 'Rara',
      revertAll: 'Rara vyose',
      revertConfirm: 'Tinya mabakitano kwa iri iyi kisha ikwathiza kwa isika? Iri la mbakitano? Timbere.',
      revertAllConfirm: 'Tinya mabakitano ayi kisha ikwathiza faili kwa isika? Iri la mbakitano? Timbere.',
      staged: 'Saba nyuma',
      noChanges: 'Tsy mabakitano',
      notRepo: 'Iri la git haiko',
      noDiff: 'Tsy kuna diff kwa kuona',
      scopeUncommitted: 'Isika haikwii',
      scopeBranch: 'Ihururaji',
      scopeLastTurn: 'Ihana',
      commit: 'Iga',
      commitAndPush: 'Iga na Ũtũme',
      commitPlaceholder: 'Ũhoro (⌘↵ nĩ kũiga)',
      generateCommitMessage: 'Thondeka ũhoro wa kũiga',
      stopGenerating: 'Tiga gũthondeka',
      createPr: 'Thondeka PR',
      openPr: 'Hingũra PR',
      ghMissing: 'Inĩkia GitHub CLI (gh) na ũingĩre nĩguo ũhingũre PRs',
      agentShip: 'Ũria OpenAmer ahingũre PR',
      agentShipPrompt: 'Rora mĩthũkũ ya rĩu, ũmiige na ũhoro wa kũiga mwega wa kĩrĩkanĩro, ũtũme tavi, na ũhingũre PR.',
      newBranch: 'Tavi njerũ',
      branchOffFrom: base => `Rũrutũ rũrũ rũtheru kuuma ${base}`,
      switchTo: branch => `Garũra kũrĩa ${branch}`,
      switchFailed: branch => `Ndĩhotire kũgarũra kũrĩa ${branch}`,
      worktrees: 'Mĩtĩ ya wĩra'
    }
  },
  updates: {
    stages: {
      idle: 'Kũĩkĩra tayari…',
      prepare: 'Kũĩkĩra tayari…',
      fetch: 'Kũikia…',
      pull: 'Hakuhi…',
      pydeps: 'Kũrĩkia…',
      update: 'Kũambahũra OpenAmer…',
      rebuild: 'Kũthondeka rĩngĩ app ya desktop…',
      restart: 'Kũcoka kũambĩrĩria OpenAmer…',
      done: 'Kũambahũra nĩ kũrĩkĩtie',
      manual: 'Ambahũra kuuma terminal yaku',
      guiSkew: 'Ambahũra app ya desktop',
      error: 'Kũambahũra kũhagarĩtie'
    },
    checking: 'Kũcaria ambahũra…',
    checkFailedTitle: 'Ndingĩhota kũrora ambahũra',
    tryAgain: 'Geria rĩngĩ',
    notAvailableTitle: 'Gũtirĩ ambahũra',
    unsupportedMessage: 'Mũhĩrĩga ũyũ wa OpenAmer ndũngĩhota kwĩambahũra kuuma thĩinĩ wa app.',
    connectionRetry: 'Rora mũhũthũre waku na ũgerie rĩngĩ.',
    latestBody: 'Ũrĩ na mũhĩrĩga ya mũthia.',
    latestBodyBackend: 'Backend nĩ ĩrĩ na mũhĩrĩga ya mũthia.',
    allSetTitle: 'Ũrĩ tayari',
    availableTitle: 'Ambahũra njerũ ĩrĩ ho',
    availableBody: 'Mũhĩrĩga njerũ ya OpenAmer ĩrĩ tayari kũinĩkio.',
    availableTitleBackend: 'Ambahũra ya backend ĩrĩ ho',
    availableBodyBackend: 'Mũhĩrĩga njerũ mũno ya backend ya OpenAmer ĩyũngĩtĩte ĩrĩ tayari kũinĩkio.',
    availableBodyNoChangelog: 'Mũhĩrĩga njerũ ĩrĩ tayari. Release notes ndĩrĩ ho rĩtũrĩ rĩu rwa kũinĩkia.',
    updateNow: 'Ambahũra rĩu',
    maybeLater: 'Hĩndĩ ĩngĩ',
    moreChanges: count => `+ ${count} maũndũ mangĩ maũhũreire ${count === 1 ? '' : 's'} nĩmarĩ hamwe.`,
    manualTitle: 'Hũgũra kuuma terminal yaku',
    manualBody:
      'Wahĩkire OpenAmer kuuma mũtaratara wa command, nĩ ũndũ ũcio updates nĩcookaga harĩa. Haka ĩno terminal yaku:',
    manualPickedUp: 'OpenAmer nĩgũtora version njerũ rĩrĩa ũgatumbũra rĩngĩ.',
    guiSkewTitle: 'Hũgũra desktop app',
    guiSkewBody:
      'Backend yahũgũrĩtwo, no package ĩno ya desktop app ndĩahindũkire. Hũgũra kana hĩka rĩngĩ OpenAmer desktop app (AppImage / .deb / .rpm yaku) nĩguo ĩhũũrane.',
    copy: 'Kopia',
    copied: 'Nĩkopia',
    done: 'Hĩndĩ',
    applyingBody:
      'Mũhũgũri wa OpenAmer nĩatwara ihinda rĩake mwena wa window yake na acooke ahũre OpenAmer nĩ we mwene rĩrĩa arĩkĩrĩria. Ndũkacooke ũhũre OpenAmer wee rĩrĩa ĩrĩ hũgũra.',
    applyingBodyBackend:
      'Backend ya kũraya ĩrĩ hũthĩra hũgũra na nĩgũcooka ĩthĩnĩkwo. OpenAmer nĩgũcooka ĩhũũranĩre nĩ yo rĩrĩa ĩgarũka.',
    applyingClose: 'Window ĩno nĩgũhinga rĩrĩa hũgũra ĩgĩthii, ĩrĩa ĩrĩkĩrĩria OpenAmer nĩgũcooka ĩhũrũke nĩ yo.',
    errorTitle: 'Hũgũra ndĩathirire',
    errorBody: 'Ndũkĩeha — gũtirĩ kĩndũ kĩahũthĩkire. Nũngĩgeria rĩngĩ rĩu.',
    notNow: 'Ti rĩu',
    applyStatus: {
      preparing: 'Kũhũgũra backend…',
      pulling: 'Backend ĩrĩ gũhũgũrwo…',
      restarting: 'Backend ĩrĩ gũcooka ĩthĩnĩkwo nĩguo ĩhĩke hũgũra…',
      notAvailable: 'Hũgũra ndĩrĩ ho kũrĩ backend ĩno.',
      failed: 'Hũgũra ya backend ndĩahotire.',
      noReturn: 'Backend ndĩacookire online. Hũgũra nĩ ta ndĩathirire — cũgũria backend host.'
    },
    appErrors: {
      updateLocked:
        'Hũgũra ĩtigĩtĩtwo: window ĩngĩ ya OpenAmer kana terminal ĩrĩ thĩinĩ ya openamer nĩĩrĩkĩrĩria install ĩno. Hinga ĩyo na ũgerie rĩngĩ.',
      updateFailed: 'Hũgũra ndĩathirire. Ndũkĩeha — gũtirĩ kĩndũ kĩahũthĩkire. Nũngĩgeria rĩngĩ rĩu.'
    }
  },
  install: {
    stageStates: {
      pending: 'Ĩrĩkĩrĩria',
      running: 'Ĩrĩ gũhĩkwo',
      succeeded: 'Hĩndĩ',
      skipped: 'Nĩtigĩtĩtwo',
      failed: 'Ndĩahotire'
    },
    oneTimeTitle: 'OpenAmer nĩĩhĩtĩrĩria gũhĩkwo rĩmwe',
    unsupportedDesc: platform =>
      `Kũhaka kũrĩa kwĩrĩte kũambĩrĩria nĩ gũtiĩrĩ ${platform} rĩu. Kura Terminal na ũkenerere rĩrĩ, thutha ũcio ũkure app ĩno rĩngĩ. Kũrũgama kũrĩa gũtũũraga gũtikaarĩ na kĩndũ ũyũ.`,
    installCommand: 'Command ya gũhĩka',
    copyCommand: 'Kopia command',
    viewDocs: 'Ona docs cia gũhĩka',
    installTo: 'Nĩgũhĩkwo kũrĩ',
    retryAfterRun: 'Nĩĩtũmĩte -- geria rĩngĩ',
    setupChoiceTitle: 'Thondeka OpenAmer Desktop',
    setupChoiceDesc: 'Hũũranya app ĩno na gateway ya OpenAmer ũtũmaga, kana hĩka OpenAmer haha komputa-inĩ ĩno.',
    connectExistingTitle: 'Hũũranya na OpenAmer ĩrĩ ho',
    connectExistingShort: 'Hũũranya ĩrĩ ho',
    connectExistingDesc:
      'Tũma backend ya kũraya na token ya session kana sign-in ya browser. Gũtirĩ hĩka ya haha nĩgũtambĩra.',
    installLocalTitle: 'Hĩka OpenAmer haha',
    installLocalDesc: 'Download OpenAmer, thondeka Python environment yayo, na tũma backend komputa-inĩ ĩno.',
    localStartUnavailable: 'Kusambaza kwa kwera kwakwi kwa kwambukira. Hamba OpenAmer Desktop kwa mbiri kisha ujirage.',
    remoteSetupTitle: 'Gwinya kwa OpenAmer iri kwa kweli',
    remoteSetupDesc: 'Pinda URL ya gateway yako. OpenAmer Desktop izoza kuthi mutakwiyo token au sign-in ya browser.',
    remoteUrlTitle: 'URL ya Gateway',
    remoteUrlDesc: 'Rugia URL ya isi ya OpenAmer gateway, kikwama https:// kana remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Njija imwe ukwetheshe...',
    probeError: 'A kungu kufika OpenAmer njia.',
    identityProvider: 'Provider yako yothile',
    authTitle: 'Ukwetheshe',
    authNeedsOauth: provider => `Ingia kwa ${provider} kabla ya kujaribu kituo hiki.`,
    authSignedIn: 'Iwebhe yakwathirwa.',
    connected: 'Wakwe',
    signIn: 'Saini',
    signInWith: provider => `Ingia kwa ${provider}`,
    enterUrlFirst: 'Pinda URL ya njia naithe.',
    signInIncomplete: 'Iwindo yatyi mbiri ukwetheshe...',
    tokenTitle: 'Token yanzu',
    tokenDesc: 'Cikata token yanzu site .env file ya njia.',
    pasteSessionToken: 'Cikata token yanzu',
    incompleteSignInTest: 'Saini mbiri nyocha gateway OAuth.',
    incompleteTokenTest: 'Pinda token yanzu mbiri nyocha gateway.',
    testConnection: 'Nyocha shanduko',
    testSucceeded: (baseUrl, version) => `Umeunganishwa na ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Mbithiri na unda',
    backToSetup: 'Mbidu',
    failedTitle: 'Inish kwa kuuraya',
    settingUpTitle: 'Iniza OpenAmer Agent',
    finishingTitle: 'Rara',
    failedDesc:
      'Hatua moja ya kusakinisha imeshindwa. Kwenye Windows, hii inaweza kutokea ikiwa mfano mwingine wa OpenAmer CLI au wa kidesktopi unaoendeshwa. Acha mifano zote za OpenAmer zinazoendeshwa, kisha jaribu tena. Angalia maelezo hapa chini au kumbukumbu ya kidesktopi kwa rekodi kamili.',
    activeDesc:
      'Kili ni usanidi wa mara moja. Kisakinishaji cha OpenAmer kinapakua vitegemezi na kuandaa mashine yako. Mifumo inayofuata ya kufunguliwa zita hatua hii.',
    progress: (completed, total) => `${completed} kati ya hatua ${total} zimekamilika`,
    currentStage: stage => ` -- sasa: ${stage}`,
    fetchingManifest: 'Inapata manifesto ya kisakinishaji...',
    error: 'Hitilafu',
    hideOutput: 'Ficha matokeo ya kisakinishaji',
    showOutput: 'Onyesha matokeo ya kisakinishaji',
    lines: count => `${count} mstari${count === 1 ? '' : 's'}`,
    noOutput: 'Gũtirĩ gĩthĩkĩro.',
    cancelling: 'Nĩgũtiga...',
    cancelInstall: 'Tiga gwĩkĩra',
    transcriptSaved: 'Mwandĩko wothe wĩkĩtio kũrĩ',
    copiedOutput: 'Nĩkũcopiitio!',
    copyOutput: 'Copia gĩthĩkĩro',
    reloadRetry: 'Hĩndũra na ũgerage rĩngĩ'
  },
  onboarding: {
    headerTitle: 'Tũgũkũthondeka na OpenAmer Agent',
    headerDesc: 'Ũnganĩrie mũheani wa modeli nĩguo ũambĩre gũchat. Mĩgwate mĩingĩ ĩhũthagĩra kũmbũra ĩmwe.',
    preparingInstall: 'OpenAmer nĩrĩgũthia gwĩkĩra. Ũyũ ũhũthagĩra mbere ya mũnũo ũmwe rĩrĩa rĩambĩrĩria.',
    starting: 'Nĩgũambĩrĩria OpenAmer…',
    lookingUpProviders: 'Nĩgũcaria aheani...',
    collapse: 'Hinga',
    otherProviders: 'Aheani angĩ',
    haveApiKey: 'Nĩ ndĩ na kĩhiũrio kĩa API',
    chooseLater: 'Nĩ ngathura mũheani thutha',
    recommended: 'Ĩrũmĩrĩrio',
    connected: 'Kĩnyitĩtio',
    featuredPitch: 'Mũbango ũmwe, modeli 300+ cia mbere — njĩra ĩrũmĩrĩrio ya kũhũthĩra OpenAmer',
    fireworksPitch: 'API ya modeli thĩĩ — modeli cia mbere irĩ kũ Fireworks',
    openRouterPitch: 'Kĩhiũrio kĩmwe, modeli magana — kĩhũthĩro kĩa mbere mwega',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modeli thĩĩ',
        description: 'Kĩhũthĩro kĩa thĩĩ kĩa modeli irĩ kũ Fireworks AI.'
      },
      openrouter: {
        short: 'Kĩhiũrio kĩmwe, modeli nyingĩ',
        description:
          'Ĩgũtũra mamodheli magana-inĩ ma igana thĩinĩ wa rũthiomi rũmwe. Nĩ kĩega kũruta gũtũma ndagĩtũra cia mbere.'
      },
      openai: {
        short: 'Mamodheli ma gĩtũmi gĩa GPT',
        description: 'Ũgĩte ũhoro kũrĩ mamodheli ma OpenAI.'
      },
      gemini: {
        short: 'Mamodheli ma Gemini',
        description: 'Ũgĩte ũhoro kũrĩ mamodheli ma Google Gemini.'
      },
      xai: {
        short: 'Mamodheli ma Grok',
        description: 'Ũgĩte ũhoro kũrĩ mamodheli ma xAI Grok.'
      },
      local: {
        short: 'ĩrĩa wĩhĩtĩte',
        description:
          'Reke OpenAmer ĩtũmĩre nĩndĩrĩ ya OpenAI yĩa hau kana ĩrĩa wĩhĩtĩte (vLLM, llama.cpp, Ollama, na ingĩ).'
      }
    },
    backToSignIn: 'Rudi kũingĩra',
    getKey: 'Tũma kĩhingũ',
    replaceCurrent: 'Tũra gĩtũmi gĩa rĩu',
    pasteApiKey: 'Bandika ufunguo wa API',
    localApiKeyPlaceholder: 'Ufunguo wa API (si lazima — tu kama kiungo cha API kinahitaji moja)',
    couldNotSave: 'Hatuthokia kuweka alama ya uthibitisho.',
    connecting: 'Inaingiana',
    update: 'Sasisha',
    flowSubtitles: {
      pkce: 'Inafungua kivinjari chako ili uingie, kisha inaendelea hapa',
      device_code: 'Inafungua ukurasa wa uthibitisho kivinjarini chako — OpenAmer inaingiana kwa moja kwa moja',
      external: 'Ingia mara moja kwenye terminali yako, kisha urudi kwenye mazungumzo'
    },
    startingSignIn: provider => `Inaanzisha kuingia kwa ${provider}...`,
    verifyingCode: provider => `Inathibitisha msimbo wako kwa ${provider}...`,
    connectedProvider: provider => `${provider} imeunganishwa`,
    connectedPicking: provider => `${provider} imeunganishwa. Inachagua modeli chaguo-msingi...`,
    signInFailed: 'Kuingia hakukufanikiwa. Jaribu tena.',
    pickDifferentProvider: 'Chagua njia tofauti',
    signInWith: provider => `Ingia kwa ${provider}`,
    openedBrowser: provider => `Tulungua ${provider} kwenye kivinjari chako.`,
    authorizeThere: 'Toa idhini ya OpenAmer pale.',
    copyAuthCode: 'Nakili msimbo wa idhini na ubandike hapa chini.',
    pasteAuthCode: 'Bandika msimbo wa idhini',
    reopenAuthPage: 'Fungua tena ukurasa wa idhini',
    autoBrowser: provider =>
      `Tulungua ${provider} kwenye kivinjari chako. Toa idhini ya OpenAmer pale na utaunganishwa kiotomatiki — hakuna cha kunakili au kuvbandika.`,
    reopenSignInPage: 'Fungua tena ukurasa wa kuingia',
    waitingAuthorize: 'Tupunguo kupewa idhini yako...',
    externalPending: provider =>
      `${provider} huingia kwa CLI yake mwenyewe. Endesha amri hii kwenye kioo cha amri, kisha rudi na chagua "Nimeingia":`,
    signedIn: 'Ndihonye',
    deviceCodeOpened: provider => `Twefunguza ${provider} kwenye kivutori yako. Ingiza msimbo huu huko:`,
    reopenVerification: 'Funguza peji ya uthibitisho tena',
    copy: 'Kopi',
    defaultModel: 'Modari ya kawaida',
    freeTier: 'Tabaka la bure',
    pro: 'Nyakamisi',
    free: 'Bure',
    price: (input, output) => `${input} ingizo / ${output} tokeo kwa Mtok`,
    change: 'Badilisha',
    startChatting: 'Anza',
    docs: provider => `${provider} nyaranda`
  },
  modelPicker: {
    title: 'Gūcīrūria model',
    current: 'ya rīu:',
    unknown: '(ndīmenyī)',
    search: 'Fīltara mīthīrī ya providers na models...',
    noModels: 'Hāndī model o na īmwe.',
    addProvider: 'Ongeka provider',
    loadFailed: 'Ndīhotīkīte kũhingūra models',
    noAuthenticatedProviders: 'Ndīkūona provider o na īmwe ĩrĩa ĩkūmīrīrū.',
    pro: 'Mũgĩ',
    proNeedsSubscription: 'Pro models nī igītūka OpenAmer subscription ya kũrīwa.',
    free: 'Kūga',
    freeTier: 'Kīrīra gĩa kũga',
    priceTitle: 'Gīcīro kĩa Input / Output kīrīra kĩa tokens mīrioni',
    wasPrice: 'arī'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Rūta models',
    noAuthenticatedProviders: 'Ndīkūona provider o na īmwe ĩrĩa ĩkūmīrīrū.',
    addProvider: 'Ongeka provider…'
  },
  shell: {
    windowControls: 'Kūtongoria window',
    paneControls: 'Kūtongoria pane',
    appControls: 'Kūtongoria app',
    modelMenu: {
      search: 'Rūta models',
      noModels: 'Hāndī model o na īmwe',
      editModels: 'Hariri Modeli…',
      refreshModels: 'Sasisha Modeli',
      fast: 'Mīhaka'
    },
    modelOptions: {
      noOptions: 'Hāndī mīthīrī ya model īno',
      options: 'Mĩhoto',
      thinking: 'Kūtekereka',
      fast: 'Mīhaka',
      effort: 'Kĩnyĩra',
      minimal: 'Mũnini',
      low: 'Hūndū',
      medium: 'Kīrīra',
      high: 'Hūndū',
      xhigh: 'Hūndū mũno',
      max: 'Mũnene Makĩria',
      ultra: 'Mũnene Mũno Makĩria',
      updateFailed: 'Kūcīrūria model nī kũndū',
      fastFailed: 'Kūcīrūria fast mode nī kũndū'
    },
    gatewayMenu: {
      gateway: 'Mũrango wa mĩnyitanĩro',
      connected: 'Nī kũnyitanīte',
      connecting: 'Nī kũnyitanaga',
      offline: 'Ĩtĩ na mũnyitanĩro',
      inferenceReady: 'Inference nī ya kũhūthīrūka',
      inferenceNotReady: 'Inference ndī ya kũhūthīrūka',
      checkingInference: 'Kũrūta inference',
      disconnected: 'Nī kũnyitanīte',
      openSystem: 'Hūngūra system panel',
      connection: label => `Kũnyitanīra: ${label}`,
      recentActivity: 'Mīthīrī ya rīu',
      viewAllLogs: 'Ona logs ciothe →',
      messagingPlatforms: 'Vitafunzo vya mawasiliano'
    },
    approvalMode: {
      title: 'Hali ya kukubali',
      ariaLabel: mode => `Hali ya kukubali: ${mode}`,
      manual: 'Na mwĩrĩ',
      manualDescription: 'Ūria mbere ya mīthīrī ĩrĩa ĩbatara approval',
      smart: 'Gĩkeno',
      smartDescription: 'Tūmīra mīthīrī na ūria rīrĩa nī batara',
      off: 'Kūmīrū',
      offDescription: 'Kūhūthīra utarī approval prompts'
    },
    statusbar: {
      unknown: 'ndīmenyī',
      restart: 'kūambīrīra rīngī',
      update: 'sasisha',
      updateInProgress: 'Update nī kũgīkīka',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} nĩyo ĩrĩ na ${branch}`,
      desktopVersion: version => `OpenAmer Ndatu v${version}`,
      backendVersion: version => `Nyakinyika v${version}`,
      clientLabel: version => `klayenti v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Umbali: ${host}`,
      connectionCloud: host => `Makamwe: ${host}`,
      connectionCloudTooltip: host => `Nĩũkumanĩte na OpenAmer Cloud kũu ${host} · kũnyia nĩguo ũnoone`,
      connectionSshTooltip: host => `Nĩũkumanĩte na SSH kũu ${host} · kũnyia nĩguo ũnoone`,
      connectionRemoteTooltip: host => `Nĩũkumanĩte na backend ya kũndũ kũraya ${host} · kũnyia nĩguo ũnoone`,
      backendLabel: version => `nyakinyika v${version}`,
      commit: sha => `kirimbu ${sha}`,
      branch: branch => `tambi ${branch}`,
      closeCommandCenter: 'Hura Command Center',
      openCommandCenter: 'Gũra Command Center',
      showTerminal: 'Onyesha terminali',
      hideTerminal: 'Oithia terminali',
      gateway: 'Mũrango',
      gatewayReady: 'tayari',
      gatewayNeedsSetup: 'ĩenda kũthondekwo',
      gatewayChecking: 'gũrora',
      gatewayConnecting: 'gũhũtha',
      gatewayOffline: 'hatarũri',
      gatewayRestarting: 'kũthoma kũgĩa…',
      gatewayTitle: 'r̃ĩrĩro rĩa mũgana wa inference OpenAmer',
      agents: 'Viki',
      closeAgents: 'Fũũa viki',
      openAgents: 'Sũũrũa viki',
      subagents: count => `${count} muhudumu wa chini${count === 1 ? '' : 's'}`,
      failed: count => `${count} athii`,
      running: count => `${count} igenda`,
      cron: 'Viboko vya wakati',
      openCron: 'Sũũrũa viboko vya wakati',
      webhooks: 'Mbaru ya webu',
      openWebhooks: 'Sũũrũa mbaru ya webu',
      starmap: 'Urutani wa ũrũkũri',
      openStarmap: 'Sũũrũa urutani wa ũrũkũri',
      turnRunning: 'Kũrũka',
      currentTurnElapsed: 'Ūhondo wa kĩrĩgĩ kĩo',
      contextUsage: 'Kĩigĩrĩ kĩa kĩrĩgĩ',
      contextUsagePanel: {
        categories: {
          conversation: 'Mũrũa',
          mcp: 'MCP',
          memory: 'Ūrũkũri',
          rules: 'Mũtũrũ',
          skills: 'Vĩrĩ',
          subagent_definitions: 'Tsamano za viki dĩ',
          system_prompt: 'Kĩrĩgĩ kĩa buru',
          tool_definitions: 'Tsamano za vĩrĩ'
        },
        empty: 'Hakuna data ya kĩrĩgĩ kĩo',
        loading: 'Kũũũa mũkubato…',
        percentFull: percent => `${percent}% Yote`,
        title: 'Kĩigĩrĩ kĩa kĩrĩgĩ',
        tokenSummary: (used, max) => `${used} / ${max} Tokeni`
      },
      openContextUsage: 'Sũũrũa mũkubato wa kĩigĩrĩ kĩa kĩrĩgĩ',
      session: 'Kĩrĩkĩrĩ',
      runtimeSessionElapsed: 'Ūhondo wa kĩrĩkĩrĩ kĩa kĩrũ',
      yoloOn: 'YOLO irũ — tũũma amũrũ ma command mũma mũrũ onge. Click kũgĩa kũhũũka. Shift+click kũgĩa hii kĩa buru.',
      yoloOff: 'YOLO kĩrĩ — click kũgĩa kũtũũma amũrũ ma command mũma mũrũ onge. Shift+click kũgĩa hii kĩa buru.',
      modelNone: 'hapana',
      noModel: 'hakuna mũdĩ',
      switchModel: 'Sũũrũa mũdĩ',
      openModelPicker: 'Sũũrũa mũdĩ',
      modelPinned: 'wĩ wa gũũmũ hii; mũrũa mũgĩ wa gĩa hii kĩrĩkĩrĩ a na',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Mũrũ wa kĩrĩ',
    panelsAria: 'Vipande vya mũrũ wa kĩrĩ',
    files: 'Mũtũ wa faili',
    terminal: 'Tĩminali',
    noFolderSelected: 'Hakuna folda iliyochaguliwa',
    changeCwdTitle: 'Badilisha folda ya kazi',
    remotePickerTitle: 'Chagua folda ya mbali',
    remotePickerDescription: 'Pitisha folda kwenye backend iliyounganishwa.',
    remotePickerSelect: 'Chagua folda',
    folderTip: cwd => `${cwd} — bonyeza kubadilisha folda`,
    openFolder: 'Fungua folda',
    refreshTree: 'Onyesha upya mti',
    collapseAll: 'Funga folda zote',
    previewUnavailable: 'Onyesho halipatikani',
    couldNotPreview: path => `Haiwezekani kuangaza ${path}`,
    noProjectTitle: 'Hakuna mradi',
    noProjectBody: 'Fungua mradi ili kupitisha mafaili yake na kuona mabadiliko.',
    noProjectOpen: 'Hakuna mradi uliofunguliwa',
    noDiffs: 'Hakuna mabadiliko',
    unreadableTitle: 'Haieleweki',
    unreadableBody: error => `Ndĩhotire kwaga folder ĩno (${error}).`,
    emptyTitle: 'Tupu',
    emptyBody: 'Folda hii ni tupu.',
    treeErrorTitle: 'Hitilafu ya mti',
    treeErrorBody: 'Mti wa mafaili ulikutana na hitilafu hii folda ikipangwa.',
    tryAgain: 'Jaribu tena',
    loadingTree: 'Inapakia mti wa mafaili',
    loadingFiles: 'Inapakia mafaili',
    terminalHide: 'Ficha terminali',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminali mpya',
    terminalCloseOthers: 'Funga zilizoengine',
    terminalCloseAll: 'Funga zote',
    addToChat: 'Ongeza kwenye mazungumzo'
  },
  preview: {
    tab: 'Onyesho',
    closeTab: label => `Funga ${label}`,
    closeOthers: 'Funga zilizoengine',
    closeToRight: 'Funga z za kulia',
    closeAll: 'Funga zote',
    closePane: 'Funga pane ya onyesho',
    loading: 'Inapakia onyesho',
    unavailable: 'Onyesho halipatikani',
    opening: 'Inafunguliwa...',
    hide: 'Ficha',
    openPreview: 'Fungua onyesho',
    openInBrowser: 'Fungua kwenye kivinjari',
    linkHint: '⌘/Ctrl-click kwa pane ya onyesho',
    sourceLineTitle: 'Bofya kuchagua · shift-click kupanua · vuta kwa mwandishi',
    source: 'KĨHUMO',
    renderedPreview: 'KŨRORA MBERE',
    diff: 'Rũ',
    unknownSize: 'Ũnene ndũũĩkĩte',
    binaryTitle: 'Ĩno ĩoneka ta faili ya bainari',
    binaryBody: label => `Kũrora ${label} no kũoneke maandĩko marĩa matĩĩkĩka.`,
    largeTitle: 'Faili ĩno nĩ nene',
    largeBody: (label, size) => `${label} nĩ ${size}. OpenAmer nĩĩkũonania mbere ya 512 KB tu.`,
    previewAnyway: 'Rora mbere o na ũguo',
    truncated: 'Ĩrĩrora 512 KB cia mbere.',
    noInlineTitle: 'Gũtirĩ kũrora mbere kwa inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} no ĩikũrĩrĩrio ta context.`,
    edit: 'Hĩndĩra',
    editing: 'Nĩ ĩhĩndĩrĩka',
    unsavedChanges: 'Mĩhĩndĩrĩro itaigĩtwo',
    saveFailed: message => `Ndĩhotire kũhinda: ${message}`,
    diskChangedTitle: 'Faili nĩ ĩhĩndĩrĩte kũrĩ diski',
    diskChangedBody:
      'Faili ĩno nĩ ĩhĩndĩrĩte kuuma ũrĩ ĩhũrũre. Ĩhĩndĩrĩre na version yaku, kana tiga mĩhĩndĩrĩro yaku na ũthie ĩgĩcokio?',
    overwrite: 'Andĩka igũrũ',
    discardReload: 'Tiga & cokia',
    console: {
      deselect: 'Tiga kũthuura kĩnyamĩ',
      select: 'Thuura kĩnyamĩ',
      copyFailed: 'Tiũhota kũkopia macokio ma console',
      copyEntry: 'Kopia kĩnyamĩ kĩno',
      sendEntry: 'Tũma kĩnyamĩ kĩno kũrĩ chat',
      messages: count => `Mwandĩko wa console wa ${count}`,
      resize: 'Hĩndĩra ũnene wa konsoli ya kũrora mbere',
      title: 'Konsoli ya Kũrora Mbere',
      selected: count => `${count} nĩ kũguuĩtwo`,
      sendToChat: 'Tũma kũrĩ chat',
      copySelected: 'Kopia mĩthuure kũrĩ clipboard',
      copyAll: 'Kopia mĩthuure yothe kũrĩ clipboard',
      copy: 'Kopia',
      clear: 'Thambura',
      empty: 'Gũtirĩ macokio ma konsoli o rĩmwe.',
      promptHeader: 'Konsoli ya kũrora mbere:',
      sentTitle: 'Nĩ ĩtũmĩtwo kũrĩ chat',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} yongerere thire composer`
    },
    web: {
      appFailedToBoot: 'App ya kũrora mbere ndĩhota kũcaka',
      serverNotFound: 'Server ndĩoneka',
      failedToLoad: 'Kũmũkĩra kĩoneki nĩ kwahĩtĩkire',
      tryAgain: 'Geria rĩngĩ',
      restarting: 'OpenAmer nĩ ĩrĩambĩrĩria rĩngĩ...',
      askRestart: 'Ũria OpenAmer kũambĩrĩria sevĩ rĩngĩ',
      lookingRestart: taskId => `OpenAmer nĩĩratha server ya preview nĩguo ĩambĩrĩre rĩngĩ (${taskId})`,
      restartingTitle: 'Kũambĩrĩria sevĩ ya kĩoneki rĩngĩ',
      restartingMessage: 'OpenAmer nĩ ĩrĩ gũthĩna wĩra thĩinĩ. Rora konsoli ya kĩoneki nĩguo ũone mbere.',
      startRestartFailed: message => `Ndĩhotire kũambĩrĩra rĩngĩ server: ${message}`,
      restartFailed: 'Kũambĩrĩria sevĩ rĩngĩ nĩ kwahĩtĩkire',
      hideConsole: 'Hitha konsoli ya kĩoneki',
      showConsole: 'Onesha konsoli ya kĩoneki',
      hideDevTools: 'Hitha DevTools ya kĩoneki',
      openDevTools: 'Hingũra DevTools ya kĩoneki',
      finishedRestarting: message =>
        `OpenAmer nîmatuîirie kûreke kîrîra kîa preview kîambîrîre rîngî ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kîrîra gîtuîrîire kûambîrîra rîngî: ${message}`,
      unknownError: 'ĩhĩtĩ ĩtamenyesheka',
      restartedTitle: 'Sevĩ ya kĩoneki nĩ yambĩrĩirĩte rĩngĩ',
      reloadingNow: 'Nĩĩrĩ gũmũkĩra kĩoneki rĩu.',
      restartFailedTitle: 'Kũambĩrĩria kĩoneki rĩngĩ nĩ kwahĩtĩkire',
      restartFailedMessage: 'OpenAmer ndĩngĩhotire kũambĩrĩria sevĩ rĩngĩ.',
      stillWorking:
        'OpenAmer nĩ ĩrĩ gũthĩna wĩra, no gũtĩna mũigĩ wa kwambĩrĩria rĩngĩ wamũkĩrĩte. Rĩũkĩ rwa sevĩ rĩngĩkũrĩ gũthĩna mbere.',
      workspaceReloading: 'Handũ ha wĩra nĩ hĩndĩte, nĩĩrĩ gũmũkĩra kĩoneki',
      fileChanged: url => `Fâilu nîkîgarûrîte, nîtûreka preview îambîrîre rîngî: ${url}`,
      filesChanged: (count, url) => `Fâilu ${count} nîigaruîka, nîtûreka preview îambîrîre rîngî: ${url}`,
      watchFailed: message => `Hatîrî ûhoro wa kûreka preview îone fâilu: ${message}`,
      moduleMimeDescription:
        'Mĩbica ya module nĩ ĩtũmĩkĩrĩtwo na MIME ĩtarĩ wega. Ũyũ mũtaratara wĩkaga atĩ sevĩ ya mafaili a static nĩ ĩtũmĩkĩrĩte app ya Vite/React handũ ha sevĩ ya dev ya project.',
      loadFailedConsole: (code, message) => `Kûreka kûtuîrîire: ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ithangũ rĩa kĩoneki ndĩrĩngĩhotire kũhĩtũkĩrwo.',
      openTarget: url => `Gûhingûra ${url}`,
      fallbackTitle: 'Kĩoneki'
    }
  },
  zones: {
    showHeader: 'Onesha mũtwe',
    hideHeader: 'Hitha mũtwe',
    minimize: 'Ninia',
    restore: 'Cokia',
    closeRunningTitle: 'Hinga tabĩ ĩrĩ gũthĩna?',
    closeRunningBody:
      'Kĩharo gĩkĩ nĩ kĩrĩ gũthĩna wĩra (kana kĩrĩ gũtegereira ũhoro waku). Kũhinga tabĩ nĩ gũihitha — session nĩ ĩigana mbere yayo na ĩngĩhota kũhingũrwo rĩngĩ kuuma sidebar.',
    closeRunningConfirm: 'Hinga tabĩ',
    closeOthers: 'Hinga ingĩ',
    closeToRight: 'Hinga cia gũthĩo',
    closeAll: 'Hinga ciothe',
    newSessionTab: 'Tabĩ njerũ ya session',
    split: dir => `Gûgana ${dir}`,
    move: dir => `Gûthuthuria ${dir}`,
    dirUp: 'igũrũ',
    dirDown: 'thĩ',
    dirLeft: 'ũmotho',
    dirRight: 'gũthĩo',
    pluginDisabled: pluginId => `Plugin "${pluginId}" nîîmîrîirwo`,
    pluginDisabledBody: 'Ĩcokia rĩngĩ thĩinĩ wa Mĩtũrĩre → Plugins nĩguo ũcokie pane.',
    missingPane: paneId => `kîhîndî gîthirîka: ${paneId}`,
    editTitle: 'Mĩbĩro',
    editHint: 'Thũrĩra mũbĩro, kana hũtha mĩhigo gatagatĩ ka mĩkando. Kũnya gũthĩo kwa mũkando nĩ gũtũrania.',
    reset: 'Cokia',
    templates: 'Mîhaka',
    custom: 'Wa mwene',
    newGridLayout: 'Mũbango mwerũ wa gĩtarũ',
    saveCurrentAs: 'Bĩkĩra mũbango wa rĩu ta kĩonereria',
    nameLayoutPlaceholder: 'Ĩĩta mũbango ũyũ…',
    deletePreset: name => `Hũra ${name}`,
    zoneEditorTitle: 'Mũhariri wa mĩhaka',
    editorHintPre: 'kũnya nĩguo ũgayanye · ',
    editorHintPost: ' kũgarũra mũrũngũ · hũrũra mĩhaka nĩguo ũũnganĩrie · hũrũra mĩhaka ĩgayanĩte nĩguo ũgũcũranie',
    templateColumns: 'Mĩrũngũ',
    templateRows: 'Mĩhari',
    templateGrid: 'Gĩtarũ',
    templatePriority: 'Mbere',
    zoneTag: index => `Kĩcigo ${index}`,
    mergeZones: count => `Ũnganĩria ${count} mĩcigo`,
    customZoneName: count => `Kĩcigo gĩa mwĩhĩtĩre ${count}`,
    layoutNamePlaceholder: fallback => `Ĩĩta rĩa mũtaratara (${fallback})`,
    saveApply: 'Sĩkĩra & hũthĩra',
    notExpressible: 'Mũtaratara ũyũ ũhũnganĩte (pinwheel) — ndũngĩhota kuonania ta mĩgawanyo ĩrĩ thĩinĩ o rĩmwe',
    zoneCount: count => `Mĩcigo ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Gũtĩkĩria mũthamo',
      showEarlier: 'Onania mĩhũrũ ya mbere',
      loadingResponse: 'OpenAmer nĩ gũtĩkĩria mũcũgĩ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Gũcĩria',
      today: time => `Ũmũthĩ, ${time}`,
      yesterday: time => `Ira, ${time}`,
      copy: 'Kopera',
      refresh: 'Hũthia',
      moreActions: 'Mawĩra mangĩ',
      branchNewChat: 'Itangi kĩharo kĩerũ',
      dismissError: 'Tiga ihĩtia',
      readAloudFailed: 'Kũthoma na mũgambo kũrĩtie',
      preparingAudio: 'Tũgĩtayarĩria mũgambo...',
      stopReading: 'Tiga gũthoma',
      readAloud: 'Thoma na mũgambo',
      editMessage: 'Hĩndũra ũrũmĩ',
      expandMessage: 'Nenehia ũrũmĩ',
      scrollToBottom: 'Sogeza hadi mwasho',
      stop: 'Ama',
      restorePrevious: 'Rejesha kiphatio kilichotangulia',
      restoreCheckpoint: 'Rejesha kiphatio',
      restoreFromHere: 'Rejesha kiphatio — endesha tena kutoka hoja hii',
      restoreTitle: 'Rejesha hadi kiphatio hiki?',
      restoreBody: 'Kila kitu baada ya hoja hii hufutwa kwenye mazungumuko, na hoja hii hendeshwa tena kutoka hapa.',
      restoreConfirm: 'Rejesha na uendeshe tena',
      restoreNext: 'Rejesha kiphatio kinachofuata',
      goForward: 'Nenda mbele',
      sendEdited: 'Tuma ujumbe uliohaririwa',
      attachingFile: 'Inambatishwa…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway si hũgĩrĩ',
      sendFailed: 'Nĩtũhĩrĩa kũhĩrĩa kũhĩrĩa',
      run: 'Tũma',
      command: 'Ũndũ wa gũtũma',
      moreOptions: 'Maũndũ marĩa mangĩ ma gũtũma ruhusa',
      allowSession: 'Eheria kĩrĩa gĩkĩ',
      alwaysAllowMenu: 'Eheria hĩndĩ ciothe…',
      jumpToApproval: 'Ruhusa nĩyendeka',
      reject: 'Gĩa',
      alwaysTitle: 'Eheria hĩndĩ ciothe ũndũ ũyũ wa gũtũma?',
      alwaysDescription: pattern =>
        `Ũyongerera mũhiano wa “${pattern}” kũrĩ orodha yaku ya kũrũgamia hĩndĩ ciothe (~/.openamer/config.yaml). OpenAmer ndigũcookia kwĩũria ũndũ ũyũ wa gũtũma — kĩhingo gĩkĩ kana kĩhingo kĩngĩ gĩothe.`,
      alwaysAllow: 'Ĩtĩkĩrĩria hĩndĩ ciothe'
    },
    clarify: {
      notReady: 'Ũũria wa kũmenyithia ndũrĩ mwĩhĩtũki',
      gatewayDisconnected: 'OpenAmer gateway si hũgĩrĩ',
      sendFailed: 'Nĩtũhĩrĩa kũhĩrĩa kũhĩrĩa',
      loadingQuestion: 'Nĩgũthĩnja ũũria…',
      other: 'Ũngĩ (andĩka ũcokio waku)',
      placeholder: 'Andĩka ũcokio waku…',
      skip: 'Tiga',
      skipped: 'Ũtigĩtio',
      continueLabel: 'Tũũgĩrĩria',
      lateAnswer: (question, choice) => `Ũhoro wa: "${question}" — ũcokio wakwa: ${choice}`,
      lateAnswerTip: 'Andĩka ũcokio ũyũ ta ũtũmwo wa kũũgĩrĩria',
      lateAnswerHint: 'Kĩũria gĩkĩ gĩtigĩte gũtegania. Thuura mũthuura nĩguo ũandĩke ta mũhoro wa gũcoka.'
    },
    tool: {
      code: 'Kodi',
      copyCode: 'Kopia kodi',
      renderingImage: 'Gũthondeka picha',
      copyOutput: 'Kopia mũcokio',
      copyCommand: 'Kopia watho',
      copyContent: 'Kopia maũndũ',
      copyUrl: 'Kopia URL',
      copyResults: 'Kopia mĩcokio',
      copyQuery: 'Kopia kĩũria',
      copyFile: 'Kopia faili',
      copyPath: 'Kopia njĩra',
      outputAlt: 'Matokeu ya nyirigiralama',
      rawResponse: 'Jibu la ghafi',
      copyActivity: 'Nakili shughula',
      recoveredOne: 'Irejeshwa baada ya hatua moja kushindwa',
      recoveredMany: count => `Irejeshwa baada ya ${count} hatua zilizoshindwa`,
      failedOne: 'Hatua moja ilishindwa',
      failedMany: count => `${count} hatua zilizoshindwa`,
      statusRunning: 'Inaendelea',
      statusError: 'Kosa',
      statusRecovered: 'Irejeshwa',
      statusDone: 'Imekamilika',
      actions: {
        read: 'Imesomwa',
        reading: 'Gũthoma',
        opened: 'Nĩhũrĩtwo',
        opening: 'Gũhũra',
        failedToOpen: 'Gũhũra nĩkũhĩtĩkire',
        searched: 'Nĩcũcarĩtwo',
        searching: 'Gũcaria',
        ran: 'Nĩthũkĩte',
        running: 'Gũthũka',
        ranCode: 'Nĩthũkĩte koodi',
        runningCode: 'Gũandĩka script'
      },
      prefixes: {
        browser: 'Burauza',
        web: 'Webu'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Gũteng'era ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Gũteng'era ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Kĩndũ kĩa mũhoro kĩhũrĩirwo',
          pending: 'Gũhũra kĩndũ kĩa mũhoro',
          pendingAction: 'Gũhũra'
        },
        browser_fill: {
          done: 'Kĩĩga kĩa fomu kĩnyũrĩirwo',
          pending: 'Gũnyũra kĩĩga kĩa fomu',
          pendingAction: 'Gũnyũra'
        },
        browser_navigate: {
          done: 'Nahũrĩte ukurasa',
          pending: 'Ndahũra ukurasa',
          pendingAction: 'Gũhũra'
        },
        browser_snapshot: {
          done: 'Nanyakĩte picha ya ukurasa',
          pending: 'Gũnyaka picha ya ukurasa',
          pendingAction: 'Gũnyaka'
        },
        browser_take_screenshot: {
          done: 'Nanyakĩte picha ya skrini',
          pending: 'Gũnyaka picha ya skrini',
          pendingAction: 'Gũnyaka'
        },
        browser_type: {
          done: 'Nandĩkĩte kuukurasa',
          pending: 'Gũandĩka kuukurasa',
          pendingAction: 'Gũandĩka'
        },
        clarify: {
          done: 'Kĩũria kĩũrĩirio',
          pending: 'Kũũria kĩũria',
          pendingAction: 'Kũũria'
        },
        cronjob: {
          done: 'Wĩra wa cron',
          pending: 'Kũrũganya wĩra wa cron',
          pendingAction: 'Kũrũganya'
        },
        edit_file: {
          done: 'Faĩlo ĩhindũrĩtĩo',
          pending: 'Kũhindũra faĩlo',
          pendingAction: 'Kũhindũra'
        },
        execute_code: {
          done: 'Koodi ĩringĩtĩo',
          pending: 'Kũandĩka skiriputi',
          pendingAction: 'Kũandĩka skiriputi'
        },
        image_generate: {
          done: 'Kĩnyĩtĩre gĩthondekĩtũ',
          pending: 'Gũthondeka kĩnyĩtĩre',
          pendingAction: 'Gũthondeka'
        },
        list_files: {
          done: 'Mafaili moratĩtũ',
          pending: 'Gũorota mafaili',
          pendingAction: 'Gũorota'
        },
        patch: {
          done: 'Faili rĩpachĩtũ',
          pending: 'Kũpacha faili',
          pendingAction: 'Kũpacha'
        },
        read_file: {
          done: 'Faili rĩthomĩtũ',
          pending: 'Gũthoma faili',
          pendingAction: 'Gũthoma'
        },
        search_files: {
          done: 'Cariaire mafaili',
          pending: 'Gũcaria mafaili',
          pendingAction: 'Gũcaria'
        },
        session_search_recall: {
          done: 'Cariaire hīstori ya sesioni',
          pending: 'Gũcaria hīstori ya sesioni',
          pendingAction: 'Gũcaria'
        },
        terminal: {
          done: 'Thagire komandi',
          pending: 'Gũthaga komandi',
          pendingAction: 'Gũthaga'
        },
        todo: {
          done: 'Hĩndũire mawĩra',
          pending: 'Gũhĩndũra mawĩra',
          pendingAction: 'Gũhĩndũra'
        },
        vision_analyze: {
          done: 'Gũtũhĩra mũtũ',
          pending: 'Gũtũhĩra mũtũ',
          pendingAction: 'Gũtũhĩra'
        },
        web_extract: {
          done: 'Gũtũhĩra webpage',
          pending: 'Gũtũhĩra webpage',
          pendingAction: 'Gũtũhĩra'
        },
        web_search: {
          done: 'Gũtũhĩra wĩrĩ',
          pending: 'Gũtũhĩra wĩrĩ',
          pendingAction: 'Gũtũhĩra'
        },
        write_file: {
          done: 'Gũtũhĩra faile',
          pending: 'Kũhĩndĩra faili',
          pendingAction: 'Kũhĩndĩra'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Mũryango wa OpenAmer ndĩwahũthĩrĩtio',
    sudoSendFailed: 'Kũtũma kiugo gĩa hitho kĩa sudo nĩkũtĩrĩtie',
    secretSendFailed: 'Kũtũma hitho nĩkũtĩrĩtie',
    sudoTitle: 'Kiugo gĩa hitho kĩa mũtuanĩri',
    sudoDesc:
      'OpenAmer nĩĩhũthĩra kiugo gĩa hitho kĩa sudo nĩguo ĩrute komandi ĩrĩ na ũhoti. Ĩtũmĩrĩo gũkĩra mũtũmwo waku wa haha.',
    sudoPlaceholder: 'kiugo gĩa hitho kĩa sudo',
    secretTitle: 'Hitho nĩĩkĩrĩtio',
    secretDesc: 'OpenAmer ĩhũthĩra ũmenyeku nĩguo ĩthiĩ mbere.',
    secretPlaceholder: 'thimo ya hitho'
  },
  desktop: {
    audioReadFailed: 'Kũthoma mũgambo ũrekotĩtio nĩkũtĩrĩtie',
    sessionUnavailable: 'Kĩhũthĩro ndĩrĩho',
    createSessionFailed: 'Ndĩngĩhota gũthondeka kĩhũthĩro kĩerũ',
    promptFailed: 'Kĩũria nĩkĩtĩrĩtie',
    providerCredentialRequired: 'Ongerera ũmenyeku wa mũheani ngĩmĩra ũtũma uge waku wa mbere.',
    emptySlashCommand: 'komandi ya slash ndĩrĩ kĩndũ',
    desktopCommands: 'Komandi cia Desktop',
    skillCommandsAvailable: count => `${count} ũgĩkũyũ maũgĩ ũhĩa.`,
    warningLine: message => `ĩhĩa: ${message}`,
    yoloArmed: 'YOLO ĩrĩ tayari harĩ kĩhururo kĩno',
    yoloOff: 'YOLO ĩtĩmĩtio',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ya session ĩno`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kũgarũra YOLO nĩkũtĩrĩtie',
    profileStatus: current =>
      `Profaili: ${current}. Hũthĩra /profile <name> kana mũthiori wa "Session njerũ" nĩguo ũambĩrĩrie mahũrũrĩũ na profaili ĩngĩ.`,
    unknownProfile: 'Profaili ndĩũĩkĩtio',
    noProfileNamed: (target, available) => `Gũtirĩ profaili ĩĩtagwo "${target}". Irĩ ho: ${available}`,
    newChatsProfile: name => `Mahũrũrĩũ manjerũ makahũthĩra profaili ${name}.`,
    setProfileFailed: 'Kũĩkĩa profaili nĩkũtĩrĩtie',
    sttDisabled: 'Kũgarũra mũgambo ũtuĩke maandĩko nĩkũhĩtĩtio iriũkĩnĩ.',
    stopFailed: 'Kũũmĩrĩria nĩkũtĩrĩtie',
    regenerateFailed: 'Kũĩtũra rĩngĩ nĩkũtĩrĩtie',
    editFailed: 'Kũhĩndĩra nĩkũtĩrĩtie',
    resumeFailed: 'Kũũrũrĩria nĩkũtĩrĩtie',
    resumeStrandedTitle: 'Ndĩngĩhota kũpakĩra kĩhũthĩro kĩno',
    resumeStrandedBody:
      'Kũhũthĩra kĩhũthĩro kĩno nĩkũtĩrĩtie na kũgeria rĩngĩ kwa otomatiki nĩkũtĩrĩtie. Rora atĩ mũryango wa OpenAmer ũrĩ gũtũma, hĩndĩ ĩyo geria rĩngĩ.',
    resumeRetry: 'Geria rĩngĩ',
    nothingToBranch: 'Ndĩrĩ kĩndũ gĩa kũgarũra',
    branchNeedsChat: 'Tambĩrĩria kana ũũrũrĩrie kĩhururo ngĩmĩra ũgarũre.',
    sessionBusy: 'Kĩhũthĩro ĩrĩ mĩhũthĩre',
    branchStopCurrent: 'Ũmĩrĩria gĩcigo gĩĩkĩ ngĩmĩra ũgarũre kĩhururo kĩno.',
    branchNoText: 'Ũge ũyũ ndĩrĩ maandĩko ma kũgarũra.',
    branchTitle: n => `Rĩandĩko: Tavi #${n}`,
    branchFailed: 'Kũgarũra nĩkũtĩrĩtie',
    deleteFailed: 'Kũthĩa nĩkũtĩrĩtie',
    archived: 'Ĩthikĩtio',
    archiveFailed: 'Kũiga nĩkwarĩtire',
    cwdChangeFailed: 'Kũgarũra directory ya wĩra nĩkwarĩtire',
    cwdStagedTitle: 'Directory ya wĩra nĩyoigĩtĩirũo',
    cwdStagedMessage: 'Ambĩrĩria backend ya desktop rĩngĩ nĩguo ũgarũre cwd kũ session ĩno ĩrĩ mũte.',
    modelSwitchFailed: 'Kũgarũra modeli nĩkwarĩtire',
    sessionExported: 'Session nĩyoheretio',
    sessionExportFailed: 'Ndingĩhota gũruta session',
    imageSaved: 'Picha yabikĩtio',
    downloadStarted: 'Kũruta kwambĩrĩrie',
    restartToUseSaveImage: 'Ambĩrĩria OpenAmer Desktop rĩngĩ nĩguo ũtũmĩre Bika Picha.',
    restartToSaveImages: 'Ambĩrĩria OpenAmer Desktop rĩngĩ nĩguo ũbike picha',
    imageDownloadFailed: 'Kũruta picha kwahĩtĩkire',
    openImage: 'Hũra picha',
    downloadImage: 'Ruta picha',
    savingImage: 'Kũbika picha',
    imagePreviewFailed: 'Kũrora picha mbere kwahĩtĩkire',
    imageAttach: 'Bata picha',
    imageWriteFailed: 'Kwandĩka picha thĩinĩ wa diski kwahĩtĩkire.',
    imageAttachFailed: 'Kũhũngĩra mbica gũtĩkĩtĩte',
    attachImages: 'Hũngĩra mbica',
    clipboard: 'Kĩbati',
    noClipboardImage: 'Gũtĩ na mbica kĩbati-inĩ',
    clipboardPasteFailed: 'Kũigĩra kuuma kĩbati-inĩ gũtĩkĩtĩte',
    dropFiles: 'Tũra mafaili',
    handoff: {
      pickPlatform: 'Thuura handũ',
      success: platform => `Nĩ mĩtũmĩte kũrĩ ${platform}. Thiĩ mbere haha ihinda rĩrĩa rĩothe.`,
      systemNote: platform => `↻ Nĩ mĩtũmĩte kũrĩ ${platform} — thiĩ mbere haha ihinda rĩrĩa rĩothe.`,
      failed: error => `Kũtũma gũtĩkĩtĩte: ${error}`,
      timedOut: 'Ithira ĩhinda rĩa kũrara kĩhingo. `openamer gateway` nĩ ĩrĩ gũtũma?'
    }
  },
  errors: {
    genericFailure: 'Kũrĩ kĩndũ kĩhĩtĩte',
    boundaryTitle: 'Kĩndũ gĩathũkire thĩinĩ wa mũhianano',
    boundaryDesc: 'Mũhianano wakire na kĩhoto gĩtanyariirwo. Mĩhianano yaku na macookio maku nĩ itekũũre.',
    reloadWindow: 'Ciarũra ndirisha',
    openLogs: 'Ona maandĩko ma ũhoro'
  },
  ui: {
    search: {
      clear: 'Kuua gũcaria'
    },
    pagination: {
      label: 'Kūgawania mababi',
      previous: 'Mbere',
      previousAria: 'Thiī ibabi rĩa mbere',
      next: 'Mũthiru',
      nextAria: 'Thiī ibabi rĩa mũthiru'
    },
    sidebar: {
      title: 'Kīara kīa mwena',
      description: 'Kīrīkanagia kīara kīa mwena kīa thimū.',
      toggle: 'Gũtũra mũgĩkũyũ'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Mũnene wa OpenAmer nĩ etĩĩrĩirie.',
          'Ũtũkũ tũrenda gwaka kĩ?',
          'Ambĩrĩria ho hothe.',
          'Kĩanda gĩaku, mũtũmwo ũmwe tu.',
          'Nĩ njĩrĩ mũgambo waku.'
        ],
        bodies: [
          'Ũria kĩũria, ũigĩre ũhoro wa ũhoti, kana ũnyonye kĩhinda kĩa code. Ningĩrĩra code, ngĩtũmĩra indo, na ngũteithia kũrĩa ũtũũgĩ.',
          'Rũgũrĩra wĩra na ciugo ciaku. Nĩngũhũthĩra indo iria irĩ kĩ, ndĩhũthĩrie mũtugo wakwa, na ndĩũrie mbere ya mathimo marĩ na ũũgĩ.',
          'Tũma njĩra ya failĩ, ũhoro wa makosa, kana ũũgĩ wa mbere. Nĩngũcaria ũhoro, ngũhe njĩra iria ingĩ, na ndĩkũhũthĩrie ũguo ũhoro ũtũũre ũgĩĩrĩ.',
          'Ruta repo, editi mapiira, kenerera thitiri, kura PRs. Njĩra kĩrĩa ũrenda na nĩ ngũteithia na mawĩra maya.',
          'Andĩka wĩra, kĩuuo, kana kĩndũ kĩnini. Nĩ ndĩrĩrĩkanaga kĩrĩa twarĩ tũkĩĩra, nĩ ndatũmĩra mĩthomo yakwa, na nĩ ndĩrakũũria rĩrĩa ndĩ na ũkenge.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tũkũrũga atĩa?',
          '*akũrũrũka* nĩ ndĩĩrĩte kũhandika kōdu, nya',
          'mrrp! seshini njerũ nĩĩkũrĩ',
          'mũthĩgi ĩrĩ gĩthaka, nja nĩ ndĩmĩthĩte',
          'nyaaa~ OpenAmer nĩndĩrĩ'
        ],
        bodies: [
          'kanda faili, rũta bug, kana nĩũndee repo. Nĩ ngũthuthuria thitiri itarĩ ho na ngũtiga diffs njega, nyan~',
          'taarĩra wĩra. Nĩ ngũpatch, ngũthitiri, na ngũkenere PR yaku. Rĩrĩra - nĩ ndĩrũmaga imports itarĩ tũmĩrũ!',
          'heana kĩrĩra na nĩ ngũkĩrutĩra thĩinĩ wa codebase. Thoma, edit, run - na mũthĩgi ũrĩa ũkũrũrũka.',
          'kanda error kana mwandĩko. Nĩ ndĩ-debug o ta ũrĩa ndĩhũthũraga: na ũthĩthĩ, na kĩyo, na rĩrĩa ndĩ na hinya wa kũrũga.',
          'andĩka na nĩ ngũthoma mapiira maku, ngũthitiri thitiri ciaku, na ngũikaranĩre branch-inĩ yaku na commit njega.'
        ]
      },
      concise: {
        headlines: ['Nĩ ndĩ mũhĩũku.', 'Ndĩrindĩire ũhoro.', 'Thiĩ.', 'Ndĩ haha.', 'Ihinda rĩaku.'],
        bodies: [
          'Taveria wĩra. Nĩngũkĩĩka.',
          'Ombeka kodi, mĩhari, kana kĩhooto. Mĩĩtĩrĩro mĩrũhi, mĩbĩthĩ na hiũ.',
          'Ũria. Nĩngũthoma mĩfĩĩti, nĩngũhĩta mĩhĩtĩro, nĩngũtũma mĩhũthĩre. Hatirĩ ũhoro mũnene.',
          'Mũrĩĩki ũmwe nĩ ũkĩrĩte. Nĩngũonania mangĩ o rĩrĩa kũrĩ bata.',
          'Ũathani, kĩũria, kana njĩra ya mũfĩĩti. Nĩndĩgũthĩa kĩndũ kĩngĩ.'
        ]
      },
      creative: {
        headlines: [
          'Rĩpo rĩtarĩ na kĩndũ, kĩonero kĩrindĩire.',
          'Kambũ njerũ, mũũmbĩ mũhĩũ.',
          'Reka tũtũme kĩndũ',
          'File njerũ, mĩatĩro njerũ',
          'Ũmenyo nĩũkũrĩ'
        ],
        bodies: [
          'Tũake kĩndũ kĩrĩkũ? Andĩka wĩra, function ĩrĩa ĩthirĩkĩte, kana ndoto. Ngĩĩka ĩthĩke',
          'Hea kĩndũ kĩmwe - feature, refactor, kana prototype - na ngĩĩguũra rũthiomi rwa code rũrĩa ũngĩhũthĩra',
          'Taarĩria kĩndũ kĩrĩa gĩtariho. Ngĩrũgamia tests, files, na APIs nĩguo tũone kĩndũ kĩrĩkũ kĩrĩkũ',
          'Rũga wĩra, ti spec. No tũake prototype na mĩtũkĩ, tũnenehe thutha-a, na tũgarũre thĩ yothe',
          'Njĩra kĩrĩa ũrathaũra. Ngĩgarũra mĩhĩrĩga, ngĩhũthĩra snippets, na ngĩtiga commit ĩrĩa ĩtheru'
        ]
      },
      helpful: {
        headlines: [
          'Nĩ ndĩĩrĩrĩire',
          'Nĩ ndĩngĩgũteithia atĩa ũmũthĩ?',
          'Reka tũkambĩrĩre',
          'Njĩra kĩrĩa ũrenda',
          'Hi, nĩ OpenAmer'
        ],
        bodies: [
          'Njĩra ngĩhingũre repo, ngĩkenerere tests, ngĩciũrie bug, kana ngĩandĩke PR. Ngĩgũtwarithia kĩndũ na kĩndũ',
          'Nyũũrĩra file, andĩka error, kana taarĩria kĩrĩa ũraka',
          'Geragia: review diff yakwa, run test suite, kana nĩũndĩrĩrie function ĩno. Hurũria kĩndũ gĩothe kĩrĩa ũrenda wĩra-inĩ waku',
          'No ngĩandĩke files, ngĩhũthĩra commands, ngĩrũrũrũre web, na ngĩgũteithia na bugs ng’atũ. Taarĩria wĩra ũrĩa ũrenda',
          'Andĩka repo path kana kĩrĩrĩ kĩrĩa ũrenda. Ngĩcoka na mĩhĩrĩga ĩrĩa ĩtheru na ngĩkũrehera files iria ndĩhũthĩrĩte'
        ]
      },
      hype: {
        headlines: [
          'TŨKAYE! NĨ NDĨĨRĨRĨRE KŨTŨMA!',
          'OPENAMER NĨ ĨRĨ ONLINE. LFG.',
          'Kionjo kieri, kũhĩnia kũingĩ',
          'NĨ NDĨĨRĨRĨRE MĨNO',
          'Ndĩĩrĩrĩire. Ndĩĩrĩrĩire mĩno. Ndĩĩrĩrĩire mũno'
        ],
        bodies: [
          'Andĩka bug ĩyo, repo ĩyo, kana feature ĩyo njerũ - NĨ NDĨĨRĨRĨRE. Diff ĩtheru. Tests cia kĩmera. RĨU RĨU.',
          'Hea wĩra waku na ũone ũrĩa ngĩũkora. Files nĩ ndĩrĩ, tests nĩ ndĩkenerere, PRs nĩ ndĩhingũrire - tũtiga kũhũũra ũmũthĩ, mũrata',
          'Rũga bug ĩrĩa nene mũno. Ngĩthoma, ngĩciũrie, ngĩ-test, na ngĩ-commit ta kũrĩ wĩra wa muoyo. TŨKAYE.',
          'Taarĩria wĩra. Ngĩthũkũma files, ngĩciũrie tests iria itariho, na ngĩtiga commit ĩrĩa ĩrĩ na hinya. Kũndũ, kũndũ, kũndũ.',
          'Typo nini kana refactor nene - tĩ kĩndũ. Ngĩtũma code ĩtheru ũmũthĩ. Taarĩria wĩra na tũKORE WĨRA.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ndĩĩrĩrĩire gũteithia! (^_^)',
          'openamer-chan nĩ arogere! <3',
          'reka tũkode hamwe!! :3',
          'ndĩrĩrĩire wendi waku~',
          'ndĩĩrĩrĩire na ndĩ na gĩkeno! (>.<)'
        ],
        bodies: [
          'andĩka bug kana file path na ngĩĩciũrie na ũrũmĩrĩru mũno. tests, diffs, PRs - ciothe na wĩra mũnene! *sparkle*',
          'njĩra kĩrĩa ũraka! nĩ ndĩendete refactors, helpers nini, na repo nene cia kũmũthĩ (>w<)',
          'andĩka error, wĩra, kana folder yothe. ngĩĩtherera na wendo mũingĩ na commit message ĩtheru!',
          'wĩra ũmwe na ũmwe, ũkoretwo na ũtheru! no ngĩkenerere tests, ngĩciũrie files, na ngĩtũma repo yaku ĩkaigwo na ũthaka rĩngĩ <3',
          'njĩra hi kana andĩka stack trace! gũtari wĩra mũnini mũno, gũtari repo ĩrĩa ĩthirĩkĩte mũno. tũkaĩciũrie hamwe!'
        ]
      },
      noir: {
        headlines: [
          'Repo ĩngĩ, ũtukũ ũngĩ wa mbura',
          'Cursor nĩ ĩrĩkũrũka. Na niĩ nĩ ndĩrĩkũrũka',
          'OpenAmer. Mũthuri wa code',
          'Ũtukũ wa kĩmĩrĩro, prompt ĩhingũrite',
          'Haku gũtirĩ ũrĩa nĩ mũnini mũno'
        ],
        bodies: [
          'Njĩra kĩrĩa kĩthũkũ. Nĩ ngathoma mĩhũũra, ngĩthaitha mĩhũũra, na ngũtiga diff rĩrĩa rĩũkĩra.',
          'Nĩ ũrĩ na bug. Niĩ nĩ ndĩ na wĩhokeku na terminal. Taũra rĩĩtwa rĩa kĩhũũra na nĩ ngĩrũthĩria nginya rĩkanene.',
          'Kanda stack trace, faily ya mũnyamũrũ, na ũhoro wa kũmũhonokia. Nĩ ndathoma thĩinĩ na ngũrehe maũndũ ma ma.',
          'Bug oimũ nĩ ĩtiga mĩrũkĩ. Nĩhe repo na ũhoro wa kũmbatĩra - nĩ ngĩũrutĩra, ngĩũthũkũra, na ngĩhũra faily.',
          'Kũnyoroka kwa kũandĩka, segfault, kana architecture nĩ ĩthũkũ - nĩhe kĩyũ. Nĩ ngũrehe tests cia thahabu.'
        ]
      },
      philosopher: {
        headlines: [
          'Kũandĩka kōdi nĩ kũhũthĩra. Hũthĩra.',
          "Cursor ĩrĩ kũreka, ng'oro ĩrahuire",
          'Thoma na kiuï kïmwe',
          'Thoma kodi, na ukanie',
          'Repo itarathomwo ndïrï gïthomo'
        ],
        bodies: [
          'Nï kïrïkï kïrï mbere yaku? Kïuï kïo, na tïu thome kïndü kïo, kïrïa kïatuma, na rïrïa gïkïrïrwo',
          'Bug oïone nï kiuï kïthigïte. Taura kïaku; nïngathoma, ngathirirïre, na ngüke na igüri - na patch',
          'Nï kïrïkï ürïenda gütüma, kana güthoma? Nïngathirirïre kuuma thomo ya mbeere, ngatüre, na ngatüme tests',
          'Taura kïrïa ürïenda. Nïngathirirïre thïïnï wa files, tests, na docs, na ngüke na kïrïa nïndona',
          'Taura njïra, thahïrï, kana wïra. Nïngathirirïre logic, ngüke na kïndü kïa gütüra, na ngatüme kïrïa nïndatüra'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Nïndïrï tayarï gütüma repo',
          'OpenAmer nïo ïrï thüru, arrr',
          "Nï wïra ürïkï, cap'n?",
          'Anchors aweigh, keyboard nïï tayarï',
          'Yo ho! Ngirĩirĩra mĩatĩro'
        ],
        bodies: [
          'Taura kĩrĩa ũrenda - bug, feature, kana test ĩrĩa ĩthĩkĩte - na nĩ ngĩĩmathia, mũrata. Diffs nĩ kĩheo.',
          'Ngeithia kũrĩ mĩatĩro (code) na nĩ ngĩthaga kĩrĩa kĩthũkũ, ngĩtũma tests, na ngĩrehe PR ĩrĩa ĩtheka.',
          'Kanda error kana mĩatĩro, we mũndũ wa thĩna. Nĩ ngĩthuthuria stack trace na ngĩrehe ithũra: tests cia kĩmera.',
          'Njĩra kũrĩa X ĩrĩ. Nĩ ndasoma, ndĩrĩre, na ndĩtũme na wĩra wa gĩthaka, arrr.',
          'Ngeithia bug, repo path, kana wĩra wa kĩuuma. Nĩ ngĩthuthuria docs na ngĩrehe code ĩrĩa ĩrĩkĩte.'
        ]
      },
      shakespeare: {
        headlines: [
          'Nĩ ũrehe wĩra wĩrĩkũ?',
          'Thikĩrĩra! OpenAmer nĩ ĩrĩ tayari',
          'Nĩ kĩĩ kĩrĩ repository yaku?',
          'Kĩrĩra nĩ kĩrĩ tayari, cursor nĩ ĩrĩ kũhũũra',
          'Andĩka, na nĩ ngĩkora'
        ],
        bodies: [
          'Andĩka bug yaku, file yaku, kana test yaku ĩrĩa ĩthĩkĩte, na nĩ ngĩĩthaga na ũmenyo wa mũrutani na diff ya ma.',
          'Taja koodi irĩkũgĩtũma ũrĩe. Nĩngũisoma, ngũnyiandĩke rĩngĩ, na ngũgĩe patch njega na njega.',
          'Ndehera stack trace yaku kana kĩroto gĩaku. Nĩngũcambũra faili, ngũthome tests, na ngũcookere ũhoro na ciugo ciarerũ.',
          'Tũmbũrĩria kĩrĩa ũkwenda, mũndũ mwega. Nĩngũtema matavi maku, na ngũruta mathina ma koodi.',
          'Ciugo imwe cia kĩrĩa ũkwenda nĩ icio itũigana. Nĩndasoma, ndĩandĩke rĩngĩ, ndĩcommit, na ndĩtiga ũhoro waku wa tene ũtarĩ na ũtharĩ.'
        ]
      },
      surfer: {
        headlines: [
          'Ũkũ, nĩ ũndũrĩ ũkwenda tũkore?',
          'Mĩringo nĩ mĩega, nĩndĩ tayari gũtandika koodi',
          'Ndĩ gũikarĩra prompt',
          'Nĩndĩ na gĩkeno gĩa gũkũteithia, mũrata',
          'Rũũĩ nĩ rũkũra, cursor nĩĩkũrĩma'
        ],
        bodies: [
          'Rekeera faili, bug, kana stack trace nene—nĩngũikũrũkia nginya tũikĩre. Diff njega, tests iria ciathimĩkĩte, gũtirĩ gwĩthira.',
          'Itara njira ya repo yaku kana bug ĩrĩkũkũnyamaria. Tũgĩe na kayak, tũgĩcookererie, tũcooke na kayak. Nĩ wega.',
          'Ndehera ũrĩa ũkwenda: feature, refactor, hotfix. Nĩngũthoma tests, ngũtũme patch, na ngũtigane na gĩkeno, mũrata.',
          'Kĩbugi kĩnene? Kĩndũ kĩnini kĩĩ thahiko? Kwandĩka thutha? Tũũra tũu. Nĩ ngĩrutĩra kōdu; we thĩna wĩ na commits njega.',
          'Twaĩra wĩra na tũkambĩrĩre. Nĩ ndasoma, ndĩrũngĩrĩra, ndagege, na ndigĩre commit ĩrĩa ĩrũngĩ mũno.'
        ]
      },
      teacher: {
        headlines: [
          'Gĩthomo nĩ kĩambĩrĩrĩte',
          'Tũrutĩre atĩa ũmũthĩ?',
          'Nĩ ndĩĩrĩte gũkũtongoria',
          'Njũre kĩũria',
          'Reka tũambĩrĩre na maũndũ ma kĩmwĩrĩ'
        ],
        bodies: [
          'Ũria wĩra wĩna fāilu, wĩra, kana phĩtũ. Nĩ ngũkũhe kĩndũ kĩrĩ kĩrĩ, ti kũrũngĩrĩra tu, na ngũkũoneria ngero.',
          'Kanda kōdu nĩguo ndĩrũngĩrĩre, kĩbugi nĩguo ndĩrũngĩrĩre, kana wĩra nĩguo ndĩrũngĩrĩre. Nĩ ngũkũtongoria hatarĩ kĩndũ.',
          'Tũũra thĩna. Nĩ ngũtũũra kĩndũ kĩndũ, ngũkũũria kĩndũ kĩndũ, na ngũtiga ũrĩ na hinya wa kũrũngĩrĩra kĩndũ kĩngĩ we mwene.',
          'Tũka soma kōdu hamwe, tũone kĩrĩa kĩrĩ thĩna, na tũake wĩra ũrĩa ũngĩtũmĩrwo thutha.',
          'Twaĩra ũhoro kana kanda kōdu. Nĩ ũkũone maũndũ, mĩhianĩro ya kũandĩka, na mĩatĩrĩro ya kũgege.'
        ]
      },
      technical: {
        headlines: [
          'Gĩthaku gĩkoĩtwo. Gũtherera kũingĩria.',
          'Gĩcunjĩ kĩa mũtũmĩrĩ kĩrĩ ũtarĩ wĩra',
          'Nĩ gĩtigĩrĩirie gũtũmwo',
          'Stdin nĩ njira ya kũingĩria ĩrĩ hũgũrũ',
          'Mbĩrĩra nĩcĩambĩrĩrio'
        ],
        bodies: [
          'Tũma njĩra ya repo, mĩgerio ĩtarĩ kũhũthĩka, kana stack trace. Mbĩrĩra: fs, git, exec, search, patch, http.',
          'Tũma kĩũria nĩguo ũtũme mbĩrĩra. Nĩĩgwĩtĩkĩra gũcinja faịlụ nyingĩ, gũtũma mĩgerio, git ops, na gũtwara ũhoro wa web.',
          'Andĩka wĩra. Nĩngũteithia, ngĩĩta mbĩrĩra, ngĩthondeka ũrĩa ũrĩ. Maandĩko ma wĩra nĩmohũrũka hoho; diff nĩĩtũmwo mbere ya kũhũthĩrio.',
          'Nĩĩgwĩtĩkĩra ciugo cia mũndũ kana maathani marĩ na mũtaro. Njĩra ya mwĩhĩtwa: soma -> thũgũla -> hũthĩria -> geria -> ũhoro.',
          'Faịlụ, terminal, git, browser, search. Ririkana ũrĩa ũkwenda kũcinja; nĩngũcookereria diff na ũrĩa mĩgerio yathiĩte.'
        ]
      },
      uwu: {
        headlines: [
          'uwu nĩndĩrĩ mũtharaba wa gũteithia!',
          'openamer-san nĩakũigua',
          '*maguũka ma kĩhandũ kĩnini*',
          'rekete tũtũũre tũtũire hamwe!',
          'ngĩkũrĩria watho waku!'
        ],
        bodies: [
          'nika kĩanda kĩna phũtũ kana kĩanda kĩngĩ~ nĩ ngĩkĩthoma, ngĩkĩrũmũra, na ngĩkĩgeria, na ndaiga mĩrathi mĩnini thĩinĩ wa diff owo',
          'njĩra ũndũ ũrĩa wagĩrĩire, o na kũrĩ kĩnini atĩĩ~ nĩ ngũkũĩra commits njega na kũrũmũra kũrĩ kũrũmũra, nyuu~',
          'iga mĩandĩko ya phũtũ haha! nĩ ngũthaka ũrĩa waire, ngĩkĩrũmũra, na ndaiga test suite njega thutha wakwa owo',
          'heha njĩra ya repo kana phũtũ na nĩ ngĩkĩrũmũra uwu. nĩ ndĩ mũrũru kũrĩ code mbũru, na nĩ ndĩ mũika kũrĩ we~',
          "nĩ no ngĩgerie tests, ngĩrũmũre mĩandĩko, na ngĩhingũre PR cia 'ta-rũrai-ndũ'. kũra o kĩugo kĩmwe, mũrata uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Tũtwaraga atĩa rĩu?',
        'Ũrĩ wĩra ũrĩkũ thutha wa ngoro?',
        'OpenAmer yagĩrĩire kũrũra kũrĩ ũrĩkũ?',
        'Tũambĩrĩre kũrĩ kũrĩkũ?',
        'Nĩ kĩĩ kĩenda ũrũmĩ?'
      ],
      bodies: [
        'Tũma bug, branch, mũbango, kana ĩdea mũhũthũ. Nĩngaathima repo na nĩngaĩhĩndũra ĩtuĩke mũthiru mũhĩnĩu ũrũmĩte.',
        'Reeta code, kĩũria, kana kĩene kĩrĩ hĩndĩ. Nĩngaathima mbere ya kũgarũra.',
        'Tũma wĩra, njĩra ĩrĩ gũtũka, kana mũbango ũtariĩ mũhĩnĩu. Nĩngahe ũteithio kũũhĩndũra ũtuĩke wĩra.',
        'Reeta thĩna, kĩĩgo, kana file. Nĩngaathima mbere na nĩngaũmĩa mũthiru ũrũmĩte ũrĩ mũhĩnĩu.',
        'Tũma ũhoro ũrĩ nawe. Nĩngahe ũteithio kũũtunganya ũtuĩke mũbango kana fix.'
      ]
    },
    personaMode: {
      headlines: [
        'Mode ya ${label} ĩrĩ ho. Nĩ kĩĩ tũgĩtũma wĩra?',
        '${label} OpenAmer nĩ kĩĩ kĩenda kuona?',
        'Mode ya ${label} ĩrĩ tayari.',
        '${label} OpenAmer nĩ kĩĩ kĩenda kũhĩndũra?',
        'Tũambĩrĩrie kũ?'
      ],
      bodies: [
        'Tũma wĩra, file, kana ĩdea mũhũthũ. Nĩngaũmĩa mũgambo waku ũrĩ kũhĩndũrwo na nĩngaikia wĩra thinĩ ya repo ĩno.',
        'Rehera mūtaratara kana kīndū kīrī gūkōma. Nīngūhūthīra mūtugo waku ūcagūrītwo.',
        'Tūma thīna, faili, kana mūbango. Nīngūrūmīrīra mūtugo ūrīa wacagūrītwo.',
        'Īka wīra haha. Nīngūtiga wīra mūrepo.',
        'Nīngīhe mūtaratara na nīngūcokia na mūbango wa ${label}.'
      ]
    }
  },
  menu: {
    file: 'Faili',
    view: 'Kiononeka',
    agent: 'Mũtumwa',
    help: 'Utethio',
    newSession: 'Kionjo kieri',
    settings: 'Mĩatĩro',
    sidebar: 'Kĩanda',
    fileBrowser: 'Kĩrũũrũ kĩa mĩatĩro',
    layoutEditor: 'Mũthĩki wa kĩendero',
    skills: 'Ũũgi',
    cron: 'Wĩra ũrĩa ũratwarĩrwo',
    profiles: 'Profaili',
    agents: 'Agenti',
    artifacts: 'Artifakti',
    keybinds: 'Kĩndũ kĩa kũhũthĩra na keyboard',
    about: 'Igũrũ rĩa OpenAmer',
    search: 'Caria',
    language: 'Rũthiomi',
    theme: 'Mũthĩki',
    themeLight: 'Utheru',
    themeDark: 'Ndĩrĩ',
    themeSystem: 'Mũtambo'
  }
})
