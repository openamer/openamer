import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// sw — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const sw = defineLocale({
  common: {
    apply: 'Tumia',
    back: 'Rudi',
    save: 'Hifadhi',
    saving: 'Inahifadhi…',
    cancel: 'Ghairi',
    change: 'Badilisha',
    choose: 'Chagua',
    clear: 'Futa',
    close: 'Funga',
    collapse: 'Kunjaga',
    confirm: 'Thibitisha',
    connect: 'Unganisha',
    connecting: 'Inaunganisha',
    continue: 'Endelea',
    copied: 'Imenakiliwa',
    copy: 'Nakili',
    copyFailed: 'Kunakili kumeshindikana',
    delete: 'Futa',
    docs: 'Nyaraka',
    done: 'Imekamilika',
    error: 'Hitilafu',
    expand: 'Panua',
    failed: 'Imeshindikana',
    formatJson: 'Umbiza JSON',
    free: 'Bure',
    loading: 'Inapakia…',
    notSet: 'Haijawekwa',
    refresh: 'Onyesha upya',
    remove: 'Ondoa',
    replace: 'Badilisha',
    retry: 'Jaribu tena',
    run: 'Endesha',
    send: 'Tuma',
    set: 'Weka',
    skip: 'Ruka',
    update: 'Sasisha',
    tryHint: term => `Jaribu “${term}”`,
    on: 'Washa',
    off: 'Zima'
  },
  fileMenu: {
    revealFinder: 'Onyesha kwenye Finder',
    revealExplorer: 'Onyesha kwenye File Explorer',
    revealFileManager: 'Fungua folda inayoshikilia',
    revealInSidebar: 'Onyesha kwenye mti wa faili',
    copyPath: 'Nakili njia',
    copyRelativePath: 'Nakili njia linganifu',
    rename: 'Badilisha jina…',
    delete: 'Futa',
    renameTitle: 'Badilisha jina',
    renameLabel: 'Jina jipya',
    deleteTitle: name => `Futa ${name}?`,
    deleteBody: 'Itahamishwa kwenye Tupio — unaweza kuirejesha kutoka hapo.',
    pathCopied: 'Njia imenakiliwa'
  },
  boot: {
    ready: 'OpenAmer Desktop iko tayari',
    desktopBootFailedWithMessage: message => `Boot ya desktop imeshindikana: ${message}`,
    steps: {
      connectingGateway: 'Inaunganisha lango la kompyuta hai',
      loadingSettings: 'Inapakia mipangilio ya OpenAmer',
      loadingSessions: 'Inapakia vikao vya hivi karibuni',
      startingDesktopConnection: 'Inaanzisha muunganisho wa kompyuta',
      startingOpenAmerDesktop: 'Inaanzisha OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Mchakato wa chinichini wa OpenAmer umeisha.',
      backgroundExitedDuringStartup: 'Mchakato wa chinichini wa OpenAmer umeisha wakati wa kuanza.',
      backendStopped: 'Mfumo wa nyuma umesimama',
      desktopBootFailed: 'Uanzishaji wa kompyuta umeshindikana',
      gatewayConnectionLost: 'Imepoteza muunganisho na lango',
      gatewaySignInRequired: 'Kuingia kwenye lango kunahitajika',
      ipcBridgeUnavailable: 'Daraja la IPC la kompyuta halipatikani.'
    },
    failure: {
      title: 'OpenAmer haikuweza kuanza',
      description:
        'Lango la chinichini halikuanza. Jaribu mojawapo ya hatua za urejeshaji hapa chini. Hakuna kinachofuta mazungumzo au mipangilio yako.',
      remoteTitle: 'Kuingia kwenye lango la mbali kunahitajika',
      remoteDescription:
        'Kikao chako cha lango la mbali kimeisha muda. Ingia tena ili kuunganisha upya. Hakuna kinachofuta mazungumzo au mipangilio yako.',
      retry: 'Jaribu tena',
      repairInstall: 'Rekebisha usakinishaji',
      useLocalGateway: 'Tumia lango la ndani',
      gatewaySettings: 'Mipangilio ya lango',
      back: 'Rudi',
      openLogs: 'Fungua kumbukumbu',
      repairHint: 'Urekebishaji huendesha kisakinishi tena na unaweza kuchukua dakika chache kwenye mashine mpya.',
      remoteSignInHint: signInLabel =>
        `Inatoka kwenye kikao cha kivinjari cha mbali kilichohifadhiwa, kisha inafungua ${signInLabel}. Tumia gateway ya ndani ili kubadilisha kwenda kwenye backend iliyojumuishwa.`,
      signOutAndSignIn: 'Toka na uingie tena',
      remoteFailureHint:
        'Angalia URL ya lango na kuingia chini ya Mipangilio ya lango, au badilisha hadi lango la ndani.',
      hideRecentLogs: 'Ficha kumbukumbu za hivi karibuni',
      showRecentLogs: 'Onyesha kumbukumbu za hivi karibuni',
      signedInTitle: 'Umeingia',
      signedInMessage: 'Inaunganisha upya na lango la mbali…',
      signInIncompleteTitle: 'Kuingia hakujakamilika',
      signInIncompleteMessage: 'Dirisha la kuingia limefungwa kabla ya uthibitishaji kukamilika.',
      signInFailed: 'Kuingia kumeshindikana',
      signInToRemoteGateway: 'Ingia kwenye gateway ya mbali',
      signInWithProvider: provider => `Ingia kwa ${provider}`,
      identityProvider: 'mtoa huduma wako wa utambulisho'
    }
  },
  notifications: {
    region: 'Arifa',
    hide: 'Ficha',
    show: 'Onyesha',
    more: count => `${count} zaidi ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Futa zote',
    dismiss: 'Ondoa taarifa',
    details: 'Maelezo',
    copyDetail: 'Nakili maelezo',
    copyDetailFailed: 'Imeshindikana kunakili maelezo ya taarifa',
    backendOutOfDateTitle: 'Backend imepitwa na wakati',
    backendOutOfDateMessage:
      'Backend yako ya OpenAmer ni ya zamani kuliko toleo hili la desktop na inaweza isifanye kazi kwa usahihi. Sasisha ili zilingane.',
    installMethodUnsupportedTitle: 'Njia ya usakinishaji haiyungwi mkono',
    updateOpenAmer: 'Sasisha OpenAmer',
    updateReadyTitle: 'Sasisho lipo tayari',
    updateReadyMessage: count => `${count} mabadiliko mapya${count === 1 ? '' : 's'} yanapatikana.`,
    seeWhatsNew: 'Ona nini kipya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT inahitaji ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs imekataa API key (401).',
      gatewayAuthFailed: 'Uthibitishaji wa Gateway umeshindikana — kagua API_SERVER_KEY yako.',
      methodNotAllowed:
        'Mfumo wa nyuma wa programu ya kompyuta umekataa ombi hilo (405 Njia Hairuhusiwi). Jaribu kuanzisha upya OpenAmer ya Kompyuta.',
      microphonePermission: 'Ruhusa ya kutumia maikrofoni imekataliwa.',
      openaiRejectedApiKey: 'OpenAI imekataa ufunguo wa API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI imekataa ufunguo wa API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'TTS ya OpenAI inahitaji VOICE_TOOLS_OPENAI_KEY au OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Sanidi ubadilishaji wa sauti kuwa maandishi ili kutumia hali ya sauti.',
      couldNotStartSession: 'Imeshindikana kuanza kipindi cha sauti',
      microphoneAccessDenied: 'Ufikiaji wa maikrofoni umekataliwa.',
      microphoneConstraintsUnsupported: 'Masharti ya maikrofoni hayatumiki kwenye kifaa hiki.',
      microphoneFailed: 'Maikrofoni imeshindwa kufanya kazi',
      microphoneInUse: 'Maikrofoni tayari inatumiwa na programu nyingine.',
      microphonePermissionDenied: 'Ruhusa ya kutumia maikrofoni imekataliwa.',
      microphoneStartFailed: 'Imeshindikana kuanza kurekodi kwa maikrofoni.',
      microphoneUnsupported: 'Mazingira haya ya utekelezaji hayaruhusu kurekodi kwa maikrofoni.',
      noMicrophone: 'Hakuna maikrofoni iliyopatikana.',
      noSpeechDetected: 'Hakuna usemi uliotambuliwa',
      playbackFailed: 'Uchezaji wa sauti umeshindwa',
      recordingFailed: 'Urekodi wa sauti umeshindwa',
      transcriptionFailed: 'Unukuzi wa sauti umeshindwa',
      transcriptionUnavailable: 'Unukuzi wa sauti bado haupatikani.',
      tryRecordingAgain: 'Jaribu kurekodi tena.',
      unavailable: 'Sauti haipatikani'
    },
    native: {
      approvalTitle: 'Uidhinishaji unahitajika',
      approveAction: 'Idhinisha',
      rejectAction: 'Kataa',
      inputTitle: 'Ingizo linahitajika',
      inputBody: 'OpenAmer inasubiri jibu lako.',
      turnDoneTitle: 'OpenAmer imekamilika',
      turnDoneBody: 'Jibu liko tayari.',
      turnErrorTitle: 'Zamu imeshindikana',
      backgroundDoneTitle: 'Kazi ya chinichini imekamilika',
      backgroundFailedTitle: 'Kazi ya chinichini imeshindikana',
      creditsTitle: 'Salio'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Uonyeshaji kwa programu unatumika — skrini ya mbali imetambuliwa (${reason}). Uharakishaji wa GPU umezimwa ili kuzuia kumetameta.`
  },
  billingBlock: {
    titleOpenamer: 'Salio la OpenAmer limeisha',
    titleProvider: provider => `Salio limeisha — ${provider}`,
    fallbackMessage: 'Akaunti yako haina salio. Ongeza salio ili kuendelea.',
    openBilling: 'Fungua malipo',
    addCredits: 'Ongeza salio',
    dismiss: 'Ondoa'
  },
  titlebar: {
    hideSidebar: 'Ficha upau wa kando',
    showSidebar: 'Onyesha upau wa kando',
    search: 'Tafuta',
    searchTitle: 'Tafuta vikao, mionekano, na vitendo',
    swapSidebarSides: 'Badilisha pande za upau wa kando',
    swapSidebarSidesTitle: 'Badilisha pande za vikao na kivinjari cha faili',
    hideRightSidebar: 'Ficha upau wa kando wa kulia',
    showRightSidebar: 'Onyesha upau wa kando wa kulia',
    muteHaptics: 'Nyamazisha mtikisiko',
    unmuteHaptics: 'Washa mtikisiko',
    openSettings: 'Fungua mipangilio',
    openStarmap: 'Fungua grafu ya kumbukumbu',
    openKeybinds: 'Njia za mkato za kibodi',
    layoutEditor: 'Kihariri cha mpangilio',
    layoutEditorTitle: 'Kihariri cha mpangilio — ⌘-click huweka upya mpangilio',
    minimize: 'Punguza',
    maximize: 'Panua',
    closeWindow: 'Funga'
  },
  keybinds: {
    title: 'Njia za mkato za kibodi',
    subtitle: open => `Bofya njia ya mkato ili kuikabidhi upya · ${open} hufungua tena kidirisha hiki.`,
    search: 'Tafuta njia za mkato…',
    rebind: 'Badilisha kiungo',
    reset: 'Weka upya kwa chaguo-msingi',
    resetAll: 'Weka upya zote',
    pressKey: 'Bonyeza kitufe…',
    set: 'weka',
    conflictWith: label => `Pia imekabidhiwa kwa “${label}”`,
    categories: {
      composer: 'Kitungio',
      profiles: 'Wasifu',
      session: 'Kipindi',
      navigation: 'Urambazaji',
      view: 'Mwonekano'
    },
    actions: {
      'keybinds.openPanel': 'Fungua mikato ya kibodi',
      'nav.commandPalette': 'Fungua orodha ya amri',
      'nav.commandCenter': 'Fungua kituo cha amri',
      'nav.settings': 'Fungua mipangilio',
      'nav.profiles': 'Fungua wasifu',
      'nav.skills': 'Fungua ujuzi',
      'nav.messaging': 'Fungua ujumbe',
      'nav.artifacts': 'Fungua kazi zilizoundwa',
      'nav.cron': 'Fungua kazi zilizoratibiwa',
      'nav.agents': 'Fungua mawakala',
      'session.new': 'Kipindi kipya',
      'session.newTab': 'Kichupo kipya cha kipindi',
      'session.newWindow': 'Dirisha jipya',
      'session.next': 'Kipindi kinachofuata',
      'session.prev': 'Kipindi kilichotangulia',
      'session.slot.1': 'Badili hadi kipindi cha hivi karibuni 1',
      'session.slot.2': 'Badili hadi kipindi cha hivi karibuni 2',
      'session.slot.3': 'Badili hadi kipindi cha hivi karibuni 3',
      'session.slot.4': 'Badili hadi kipindi cha hivi karibuni 4',
      'session.slot.5': 'Badili hadi kipindi cha hivi karibuni 5',
      'session.slot.6': 'Badili hadi kipindi cha hivi karibuni 6',
      'session.slot.7': 'Badili hadi kipindi cha hivi karibuni 7',
      'session.slot.8': 'Badili hadi kikao cha hivi karibuni cha 8',
      'session.slot.9': 'Badili hadi kikao cha hivi karibuni cha 9',
      'session.focusSearch': 'Tafuta vikao',
      'session.togglePin': 'Bandika / ondoa kibandiko cha kikao cha sasa',
      'workspace.newWorktree': 'Mti mpya wa kazi',
      'composer.focus': 'Lenga kisanduku cha kuandika',
      'composer.modelPicker': 'Fungua kichagua modeli',
      'composer.voice': 'Anza / simamisha mazungumzo ya sauti',
      'view.toggleSidebar': 'Onyesha / ficha utepe wa vikao',
      'view.toggleRightSidebar': 'Onyesha / ficha kivinjari cha faili',
      'view.toggleReview': 'Onyesha / ficha kidirisha cha ukaguzi',
      'view.showFiles': 'Onyesha kivinjari cha faili',
      'view.showTerminal': 'Onyesha/ficha terminali',
      'view.newTerminal': 'Terminali mpya',
      'view.nextTerminal': 'Terminali inayofuata',
      'view.prevTerminal': 'Terminali iliyotangulia',
      'view.closeTerminal': 'Funga terminali',
      'view.terminalSelection': 'Tuma uteuzi wa terminali kwenye kitungio',
      'view.closeTab': 'Funga kichupo',
      'view.reopenTab': 'Fungua tena kichupo kilichofungwa',
      'view.flipPanes': 'Badilisha upande wa utepe wa pembeni',
      'appearance.toggleMode': 'Badilisha hali angavu / nyeusi',
      'profile.default': 'Badilisha hadi wasifu chaguomsingi',
      'profile.switch.1': 'Badilisha hadi wasifu wa 1',
      'profile.switch.2': 'Badilisha hadi wasifu 2',
      'profile.switch.3': 'Badilisha hadi wasifu 3',
      'profile.switch.4': 'Badilisha hadi wasifu 4',
      'profile.switch.5': 'Badilisha hadi wasifu 5',
      'profile.switch.6': 'Badilisha hadi wasifu 6',
      'profile.switch.7': 'Badilisha hadi wasifu 7',
      'profile.switch.8': 'Badilisha hadi wasifu 8',
      'profile.switch.9': 'Badilisha hadi wasifu 9',
      'profile.switch.10': 'Badilisha hadi wasifu 10',
      'profile.switch.11': 'Badilisha hadi wasifu 11',
      'profile.switch.12': 'Badilisha hadi wasifu 12',
      'profile.switch.13': 'Badilisha hadi wasifu 13',
      'profile.switch.14': 'Badili hadi wasifu wa 14',
      'profile.switch.15': 'Badili hadi wasifu wa 15',
      'profile.switch.16': 'Badili hadi wasifu wa 16',
      'profile.switch.17': 'Badili hadi wasifu wa 17',
      'profile.switch.18': 'Badili hadi wasifu wa 18',
      'profile.next': 'Wasifu unaofuata',
      'profile.prev': 'Wasifu uliotangulia',
      'profile.toggleAll': 'Washa/zima mwonekano wa wasifu wote',
      'profile.create': 'Unda wasifu',
      'composer.send': 'Tuma ujumbe',
      'composer.newline': 'Ingiza mstari mpya',
      'composer.steer': 'Elekeza zamu inayoendelea',
      'composer.queue': 'Weka ujumbe kwenye foleni',
      'composer.sendQueued': 'Tuma zamu inayofuata kwenye foleni',
      'composer.mention': 'Rejelea faili, folda, URL',
      'composer.slash': 'Paleti ya amri za mkwaju',
      'composer.help': 'Msaada wa haraka',
      'composer.history': 'Zungusha popover / historia',
      'composer.cancel': 'Funga popover · ghairi utekelezaji'
    }
  },
  language: {
    label: 'Lugha',
    description: 'Chagua lugha ya kiolesura cha eneo-kazi.',
    saving: 'Inahifadhi lugha…',
    saveError: 'Sasisho la lugha limeshindikana',
    switchTo: 'Badilisha lugha',
    searchPlaceholder: 'Tafuta lugha…',
    noResults: 'Hakuna lugha zilizopatikana'
  },
  settings: {
    closeSettings: 'Funga mipangilio',
    exportConfig: 'Hamisha usanidi',
    importConfig: 'Ingiza usanidi',
    resetToDefaults: 'Rudisha kwenye chaguo-msingi',
    resetConfirm: 'Rudisha mipangilio yote kwenye chaguo-msingi za OpenAmer?',
    exportFailed: 'Uhamishaji umeshindikana',
    resetFailed: 'Urejeshaji umeshindikana',
    nav: {
      providers: 'Watoa huduma',
      providerAccounts: 'Akaunti',
      providerApiKeys: 'Funguo za API',
      providerCustomEndpoints: 'Endpoints maalum',
      gateway: 'Lango',
      apiKeys: 'Zana na Funguo',
      keybinds: 'Njia za mkato za kibodi',
      keysTools: 'Zana',
      keysSettings: 'Mipangilio',
      mcp: 'MCP',
      archivedChats: 'Gumzo zilizohifadhiwa',
      about: 'Kuhusu',
      billing: 'Malipo',
      notifications: 'Arifa',
      plugins: 'Viendelezi',
      groups: {
        chat: 'Gumzo na majibu',
        connect: 'Ufikiaji na funguo',
        behavior: 'Tabia',
        surface: 'Kiolesura',
        system: 'Mfumo'
      },
      appearanceViews: {
        display: 'Onyesho',
        language: 'Lugha',
        pet: 'Mwenza',
        theme: 'Mandhari'
      },
      modelViews: {
        main: 'Modeli kuu',
        fallback: 'Modeli mbadala',
        auxiliary: 'Modeli saidizi',
        subagents: 'Mawakala wadogo',
        moa: 'Mchanganyiko wa Mawakala'
      }
    },
    plugins: {
      title: 'Viendelezi vya eneo-kazi',
      blurb:
        'Viendelezi vya UI vilivyopakiwa kwenye programu hii — vimeunganishwa na toleo, au kuwekwa kwenye folda ya desktop-plugins (pamoja na vile OpenAmer huandika). Kuzima huondoa kiendelezi papo hapo na hudumu baada ya kuwasha upya.',
      count: n => `${n} imesakinishwa`,
      openFolder: 'Fungua folda ya viendelezi',
      rescan: 'Changanua upya',
      reveal: 'Onyesha kwenye kidhibiti faili',
      enable: 'Washa',
      disable: 'Zima',
      failed: 'imeshindikana',
      empty: 'Hakuna programu-jalizi za eneo-kazi zilizosakinishwa bado.',
      kinds: {
        bundled: 'imejumuishwa',
        disk: 'kwenye diski',
        runtime: 'muda wa utekelezaji'
      },
      manage: 'Simamia plugini za wakala'
    },
    notifications: {
      title: 'Arifa',
      intro:
        'Arifa asilia za eneo-kazi, tofauti na arifa za ndani ya programu. Hizi ni za kifaa — kila kompyuta huhifadhi mipangilio yake.',
      enableAll: 'Washa arifa',
      enableAllDesc: 'Swichi kuu. Izime hii ili kunyamazisha arifa zote hapa chini.',
      focusedHint: 'Arifa za kukamilika hutokea tu wakati OpenAmer iko chinichini.',
      kinds: {
        approval: {
          label: 'Uidhinishaji unahitajika',
          description: 'Amri inasubiri uidhinishe au uikatae.'
        },
        input: {
          label: 'Uingizaji unahitajika',
          description: 'OpenAmer imeuliza swali au inahitaji nenosiri au siri.'
        },
        turnDone: {
          label: 'Jibu liko tayari',
          description: 'Zamu ilikamilika wakati OpenAmer iko chinichini.'
        },
        turnError: {
          label: 'Zamu imeshindikana',
          description: 'Zamu ilimalizika kwa hitilafu.'
        },
        backgroundDone: {
          label: 'Kazi ya chinichini imekamilika',
          description: 'Amri ya terminal iliyowekwa chinichini imekamilika.'
        },
        credits: {
          label: 'Arifa za krediti',
          description: 'Ufikiaji wa krediti umesitishwa au umerejeshwa.'
        }
      },
      test: 'Tuma arifa ya majaribio',
      testTitle: 'OpenAmer',
      testBody: 'Arifa zinafanya kazi.',
      testSent:
        'Jaribio limetumwa. Ikiwa hakuna kinachoonekana, angalia ruhusa za arifa za Mfumo wako wa Uendeshaji na Makini/Usisumbue.',
      testUnsupported: 'Mfumo huu hautoi mkono arifa asilia.',
      completionSoundTitle: 'Sauti ya kukamilika',
      completionSoundDesc: 'Hupigwa wakati zamu ya wakala inakamilika. Chagua chaguo tayari na uione hapa.',
      completionSoundPreview: 'Hakiki'
    },
    sections: {
      model: 'Modeli',
      chat: 'Gumzo',
      appearance: 'Muonekano',
      workspace: 'Nafasi ya kazi',
      safety: 'Usalama',
      memory: 'Kumbukumbu na Muktadha',
      voice: 'Sauti',
      advanced: 'Juu'
    },
    searchPlaceholder: {
      about: 'Kuhusu OpenAmer Desktop',
      config: 'Tafuta mipangilio...',
      gateway: 'Muunganisho wa lango...',
      keys: 'Tafuta funguo za API...',
      mcp: 'Tafuta seva za MCP...',
      sessions: 'Tafuta vikao vilivyohifadhiwa...'
    },
    modeOptions: {
      light: {
        label: 'Mwanga',
        description: 'Nyuso angavu za eneo-kazi'
      },
      dark: {
        label: 'Giza',
        description: 'Eneo la kazi lenye mwanga hafifu'
      },
      system: {
        label: 'Mfumo',
        description: 'Fuata mwonekano wa OS'
      }
    },
    appearance: {
      title: 'Mwonekano',
      intro:
        'Hizi ni mapendeleo ya onyesho ya eneo-kazi pekee. Hali hudhibiti mwangaza; mandhari hudhibiti rangi ya aksenti na mtindo wa uso wa gumzo.',
      colorMode: 'Hali ya Rangi',
      colorModeDesc: 'Chagua hali isiyobadilika au acha OpenAmer ifuate mipangilio ya mfumo wako.',
      toolViewTitle: 'Onyesho la Wito wa Zana',
      toolViewDesc: 'Bidhaa huficha data ghafi ya zana; Kiufundi huonyesha pembejeo/mazao kamili.',
      uiScaleTitle: 'Ukubwa wa UI',
      uiScaleDesc: (percent: number) =>
        `Badilisha ukubwa wa maandishi na vidhibiti kwenye programu nzima. Cmd/Ctrl pamoja na +, - na 0 pia hufanya kazi. Sasa: ${percent}%.`,
      translucencyTitle: 'Uwazi wa Dirisha',
      translucencyDesc: 'Ona eneo-kazi lako kupitia dirisha zima. macOS na Windows pekee.',
      backdropTitle: 'Mandhari ya Nyuma ya Gumzo',
      backdropDesc: 'Picha hafifu ya sanamu nyuma ya mazungumzo.',
      embedsTitle: 'Uambatishaji wa Ndani',
      embedsDesc:
        'Onyesho tajiri hupakiwa kutoka tovuti za wahusika wengine (YouTube, X, …). Uliza huonyesha kishika nafasi hadi uidhinishe kila moja; Daima huzipakia kiotomatiki; Zima huweka viungo tupu.',
      embedsAsk: 'Uliza',
      embedsAlways: 'Daima',
      embedsOff: 'Zima',
      embedsReset: (count: number) => `Weka upya ${count} iliyoruhusiwa ${count === 1 ? 'service' : 'services'}`,
      product: 'Bidhaa',
      productDesc: 'Shughuli za zana zinazofaa binadamu zenye muhtasari mfupi.',
      technical: 'Kiufundi',
      technicalDesc: 'Jumuisha hoja/matokeo ghafi ya zana na maelezo ya kina cha chini.',
      themeTitle: 'Mandhari',
      themeDesc: 'Rangi za eneo-kazi pekee. Hali iliyochaguliwa hutumika juu.',
      themeProfileNote: profile => `Imehifadhiwa kwa wasifu wa ${profile} — kila wasifu huhifadhi mandhari yake.`,
      installTitle: 'Sakinisha kutoka VS Code',
      installDesc:
        'Bandika kitambulisho cha kiendelezi cha Marketplace (k.m. dracula-theme.theme-dracula) ili kubadilisha mandhari yake ya rangi kuwa palette ya eneo-kazi.',
      installPlaceholder: 'mchapishaji.kiendelezi',
      installButton: 'Sakinisha',
      installing: 'Inasakinisha…',
      installError: 'Imeshindwa kusakinisha mandhari hiyo.',
      installed: name => `“${name}” imesakinishwa.`,
      removeTheme: 'Ondoa mandhari',
      importedBadge: 'Imeingizwa',
      pet: {
        title: 'Kipenzi',
        intro:
          "Pokea kinyago cha petdex chenye uhuishaji kinachoelea juu ya programu na kuitikia OpenAmer anachofanya — kikikimbia wakati zana zinatekelezwa, kikisherehekea kinapofanikiwa, kikinyong'onyea kinapokosea.",
        restartHint:
          'Wanyama kipenzi wanahitaji kuwashwa upya haraka — programu inayoendesha ilianza kabla kipengele hiki kuongezwa. Toka na ufungue OpenAmer tena, kisha urudi hapa.',
        on: 'Imewashwa',
        off: 'Imezimwa',
        scaleTitle: 'Ukubwa',
        scaleDesc: 'Badilisha ukubwa wa kinyago kinachoelea. Hutumika kila mahali papo hapo.',
        roamTitle: 'Zunguka',
        roamDesc: 'Acha mnyama kipenzi azunguke kwenye dirisha peke yake akiwa bila shughuli.',
        chooseTitle: 'Chagua mnyama kipenzi',
        chooseDesc: 'Kuchagua moja huisakinisha (ikihitajika) na kuifanya iwe hai.',
        searchPlaceholder: 'Tafuta wanyama kipenzi…',
        unreachable: 'Imeshindwa kufikia galari ya petdex. Angalia muunganisho wako na ufungue ukurasa huu tena.',
        noMatch: query => `Hakuna wanyama vipenzi wanaolingana na "${query}".`,
        installedTag: 'imesakinishwa',
        generatedTag: 'Imezalishwa',
        countCapped: (cap, total) => `Inaonyesha ${cap} kati ya ${total} — andika ili kupunguza matokeo.`,
        count: n => `Wanyama vipenzi ${n}${n === 1 ? '' : 's'}.`,
        uninstall: name => `Sakinusha ${name}`,
        delete: name => `Futa ${name}`,
        deleteTitle: name => `Futa ${name}?`,
        deleteBody: 'Hii hufuta mnyama kipenzi kabisa — hauwezi kusakinishwa tena.',
        deleteConfirm: 'Futa',
        rename: name => `Badilisha jina la ${name}`,
        renameTitle: 'Badilisha jina la kipenzi',
        renamePlaceholder: 'Ipe jina mnyama wako',
        renameSave: 'Hifadhi',
        exportPet: name => `Hamisha ${name}`,
        adoptFailed: slug => `Imeshindikana kuasili ${slug}`,
        uninstallFailed: slug => `Imeshindikana kusakinusha ${slug}`,
        renameFailed: slug => `Imeshindikana kubadilisha jina la ${slug}`,
        exportFailed: slug => `Imeshindikana kuhamisha ${slug}`,
        noneAvailable: 'Hakuna wanyama kipenzi wanaoweza kuwashwa sasa hivi.',
        turnOnFailed: 'Imeshindwa kuwasha mnyama kipenzi.',
        turnOffFailed: 'Imeshindwa kuzima mnyama kipenzi.'
      },
      themeDescriptions: {
        cyberpunk: 'Kijani cha neon kwenye nyeusi — terminal ya matrix',
        ember: 'Nyekundu joto na shaba — hisia za chomelea',
        midnight: 'Bluu-zambarau iliyokolea na msisitizo baridi',
        mono: 'Kijivu safi — rahisi na yenye umakini',
        openamer: 'Rangi za kioo zisizo na rangi zenye msisitizo wa bluu wa OpenAmer',
        'openamer-2026': 'Grei zuri, hatua karibu nyeusi, mtayarishaji wa kiji — kiwango cha 2026',
        slate: 'Blu ya slate baridi — mandhari ya msanidi inayolenga',
        'openamer-2027': 'Turubai ya karatasi yenye tabaka, giza la obsidian, ishara moja ya bluu — kiwango cha 2027'
      },
      themeSearchPlaceholder: 'Tafuta mandhari zako au VS Code Marketplace…',
      themeMarketplaceTag: 'Kutoka VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ya Kompyuta',
      version: value => `Toleo ${value}`,
      versionUnavailable: 'Toleo halipatikani',
      updates: 'Masasisho',
      checkNow: 'Angalia sasa',
      checking: 'Inaangalia…',
      seeWhatsNew: 'Ona yaliyo mpya',
      updateNow: 'Sasisha sasa',
      releaseNotes: 'Maelezo ya toleo',
      onLatest: 'Uko kwenye toleo la hivi punde.',
      installing: 'Sasisho linasakinishwa sasa.',
      cantUpdate: 'Toleo hili haliwezi kujisasisha kutoka ndani ya programu.',
      cantReach: 'Hatukuweza kufikia seva ya masasisho.',
      tapCheck: 'Gusa "Angalia sasa" kutafuta masasisho.',
      updateReady: count => `Sasisho jipya liko tayari (mabadiliko ${count}${count === 1 ? '' : 's'} yamejumuishwa).`,
      lastChecked: age => `Ilikaguliwa mwisho ${age}`,
      justNowSuffix: '· sasa hivi',
      automaticUpdates: 'Masasisho ya kiotomatiki',
      automaticUpdatesDesc: 'OpenAmer hukagua masasisho kiotomatiki chinichini na kukujulisha linapokuwa tayari.',
      branchCommit: (branch, commit) => `Tawi ${branch} · Hifadhi ya mabadiliko ${commit}`,
      never: 'kamwe',
      justNow: 'sasa hivi',
      minAgo: count => `Dakika ${count} zilizopita`,
      hoursAgo: count => `Saa ${count} zilizopita`,
      daysAgo: count => `Siku ${count} zilizopita`
    },
    config: {
      none: 'Hakuna',
      noneParen: '(hakuna)',
      builtinOnly: 'Ya ndani pekee',
      notSet: 'Haijawekwa',
      commaSeparated: 'thamani zilizotenganishwa kwa koma',
      loading: 'Inapakia usanidi wa OpenAmer...',
      emptyTitle: 'Hakuna cha kusanidi',
      emptyDesc: 'Sehemu hii haina mipangilio inayoweza kubadilishwa.',
      failedLoad: 'Imeshindwa kupakia mipangilio',
      autosaveFailed: 'Uhifadhi wa kiotomatiki umeshindwa',
      imported: 'Usanidi umeingizwa',
      invalidJson: 'JSON ya usanidi si sahihi',
      keepAwakeTitle: 'Zuia kompyuta kulala',
      keepAwakeDesc:
        'Zuia mashine hii kulala ili michakato mirefu au ya usiku mzima iendelee. Skrini bado inaweza kupungua mwanga.'
    },
    credentials: {
      pasteKey: 'Bandika ufunguo',
      pasteLabelKey: label => `Bandika ufunguo wa ${label}`,
      optional: 'Hiari',
      enterValueFirst: 'Weka thamani kwanza.',
      couldNotSave: 'Imeshindwa kuhifadhi kitambulisho.',
      remove: 'Ondoa',
      getKey: 'Pata ufunguo',
      saving: 'Inahifadhi'
    },
    envActions: {
      actionsFor: label => `Vitendo vya ${label}`,
      credentialActions: 'Vitendo vya kitambulisho',
      manageInKeys: 'Dhibiti katika Funguo za API',
      docs: 'Nyaraka',
      hideValue: 'Ficha thamani',
      revealValue: 'Onyesha thamani',
      replace: 'Badilisha',
      set: 'Weka',
      clear: 'Futa'
    },
    gateway: {
      loading: 'Inapakia mipangilio ya lango...',
      unavailableTitle: 'Mipangilio ya lango haipatikani',
      unavailableDesc: 'Daraja la IPC la eneo-kazi halionyeshi mipangilio ya lango.',
      title: 'Muunganisho wa Lango',
      envOverride: 'ubatilishaji wa env',
      intro:
        'OpenAmer Desktop huanzisha lango lake la ndani kwa chaguo-msingi. Tumia lango la mbali unapotaka programu hii idhibiti backend ya OpenAmer inayoendesha tayari kwenye mashine nyingine au nyuma ya proksi inayoaminika. Chagua wasifu hapa chini ili kuipa seva yake ya mbali.',
      appliesTo: 'Inatumika kwa',
      allProfiles: 'Wasifu wote',
      defaultConnection: 'Muunganisho chaguo-msingi kwa kila wasifu usio na ubatilishaji wake.',
      profileConnection: profile =>
        `Muunganisho hutumika tu wakati “${profile}” ni wasifu unaotumika. Chagua Tumia lango chaguomsingi ili kuondoa mpangilio wake maalumu.`,
      envOverrideTitle: 'Vigeu vya mazingira vinadhibiti kipindi hiki cha eneo-kazi.',
      envOverrideDesc:
        'Ondoa OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN ili kutumia mpangilio uliohifadhiwa hapa chini.',
      modeTitle: 'Hali ya muunganisho',
      localTitle: 'Lango la ndani',
      localDesc:
        'Anzisha mfumo wa nyuma wa OpenAmer wa faragha kwenye mwenyeji wa ndani. Hili ndilo chaguo-msingi na hufanya kazi bila intaneti.',
      inheritTitle: 'Tumia lango chaguo-msingi',
      inheritDesc: 'Ondoa mpangilio maalum wa wasifu huu na utumie muunganisho chaguo-msingi.',
      remoteTitle: 'Lango la mbali',
      remoteDesc: 'Unganisha kiolesura hiki cha kompyuta na mfumo wa nyuma wa OpenAmer wa mbali.',
      remoteAuthHint:
        'Malango yanayopangishwa hutumia OAuth au jina la mtumiaji na nenosiri; unayojipangishia yanaweza kutumia tokeni ya kipindi.',
      cloudTitle: 'Wingu la OpenAmer',
      cloudDesc:
        'Ingia mara moja kwenye Wingu la OpenAmer na uchague kati ya mawakala kwenye akaunti yako — hakuna URL ya kubandika.',
      cloudSignInTitle: 'Wingu la OpenAmer',
      cloudSignIn: 'Ingia kwenye Wingu la OpenAmer',
      cloudSignedIn: 'Umeingia kwenye Wingu la OpenAmer',
      cloudNeedsSignIn: 'Ingia kwenye Wingu la OpenAmer ili kuona mawakala kwenye akaunti yako.',
      cloudSignedInDesc: 'Umeingia. Chagua wakala hapa chini; kipindi huonyeshwa upya kiotomatiki.',
      cloudAgentsTitle: 'Mawakala wako',
      cloudOrgPickerTitle: 'Chagua shirika',
      cloudOrgSelect: 'Chagua',
      cloudOrgChange: 'Badilisha shirika',
      cloudOrgRole: role => `Jukumu: ${role}`,
      cloudLoadingAgents: 'Inapakia mawakala wako…',
      cloudNoAgents: {
        before: 'Hakuna mawakala waliopatikana kwenye akaunti hii. Unda mmoja kwenye ',
        linkText: 'tovuti ya OpenAmer',
        after: ', kisha onyesha upya.'
      },
      cloudRefresh: 'Onyesha upya',
      cloudConnect: 'Unganisha',
      cloudConnecting: 'Inaunganisha…',
      cloudDiscoverFailed: 'Imeshindwa kupakia mawakala wako wa OpenAmer Wingu',
      cloudConnectFailed: 'Imeshindwa kuunganisha kwa wakala huyo',
      cloudSignInFailed: 'Kuingia kwenye OpenAmer Wingu kumeshindikana',
      cloudSignedOutTitle: 'Umeondoka kwenye OpenAmer Wingu',
      cloudSignedOutMessage: 'Kipindi cha OpenAmer Wingu kimefutwa.',
      cloudConnectedTitle: 'Imeunganishwa',
      cloudConnectedPill: 'Imeunganishwa',
      cloudConnectedTo: name => `Imeunganishwa kwa ${name}.`,
      cloudAgentProvisioning: 'Inaandaa…',
      cloudStatusLabel: status => `Hali: ${status}`,
      remoteUrlTitle: 'URL ya mbali',
      remoteUrlDesc:
        'URL ya msingi kwa ajili ya backend ya dashibodi ya mbali. Viambishi vya njia vinakubalika, kwa mfano /openamer.',
      probing: 'Inakagua jinsi lango hili linavyothibitisha...',
      probeError: 'Hakuweza kufikia lango hili bado. Angalia URL — njia ya uthibitisho itaonekana mara tu itakapojibu.',
      signedIn: 'Umeingia',
      signIn: 'Ingia',
      signOut: 'Toka',
      signInWith: provider => `Ingia kwa ${provider}`,
      authTitle: 'Uthibitishaji',
      authSignedInPassword:
        'Lango hili hutumia jina la mtumiaji na nenosiri. Umeingia; kipindi husasishwa kiotomatiki.',
      authSignedInOauth: 'Lango hili hutumia OAuth. Umeingia; kipindi husasishwa kiotomatiki.',
      authNeedsPassword:
        'Lango hili hutumia jina la mtumiaji na nenosiri. Ingia ili kuidhinisha programu hii ya mezani.',
      authNeedsOauth: provider =>
        `Lango hili linatumia OAuth. Ingia kwa ${provider} ili kuruhusu programu hii ya desktop.`,
      tokenTitle: 'Tokeni ya kipindi',
      tokenDesc:
        'Tokeni ya kipindi cha dashibodi hutumika kwa ufikiaji wa REST na WebSocket. Acha wazi ili kubaki na tokeni iliyohifadhiwa.',
      existingToken: value => `Token iliyopo ${value}`,
      savedToken: 'imehifadhiwa',
      pasteSessionToken: 'Bandika tokeni ya kipindi',
      testRemote: 'Jaribu mbali',
      saveForRestart: 'Hifadhi kwa kuanzisha upya ijayo',
      saveAndReconnect: 'Hifadhi na unganisha tena',
      diagnostics: 'Uchunguzi',
      diagnosticsDesc: 'Onyesha desktop.log kwenye kidhibiti cha faili — muhimu lango linaposhindwa kuanza.',
      openLogs: 'Fungua kumbukumbu',
      incompleteTitle: 'Lango la mbali halijakamilika',
      incompleteSignIn: 'Weka URL ya mbali na uingie kabla ya kubadilisha kwenda mbali.',
      incompleteToken: 'Weka URL ya mbali na tokeni ya kipindi kabla ya kubadilisha kwenda mbali.',
      incompleteSignInTest: 'Weka URL ya mbali na uingie kabla ya kujaribu.',
      incompleteTokenTest: 'Weka URL ya mbali na tokeni ya kipindi kabla ya kujaribu.',
      enterUrlFirst: 'Weka URL ya mbali kwanza.',
      restartingTitle: 'Muunganisho wa lango unaanzishwa upya',
      savedTitle: 'Mipangilio ya lango imehifadhiwa',
      restartingMessage:
        'OpenAmer Desktop itaunganisha tena kwa kutumia mipangilio iliyohifadhiwa — ganda litabaki wazi.',
      savedMessage: 'Imehifadhiwa kwa kuanzisha upya ijayo.',
      connectedTo: (baseUrl, version) => `Imeunganishwa kwa ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Lango la mbali linaweza kufikiwa',
      signedOutTitle: 'Umetoka',
      signedOutMessage: 'Kipindi cha lango la mbali kimefutwa.',
      failedLoad: 'Mipangilio ya lango imeshindwa kupakiwa',
      signInFailed: 'Kuingia kumeshindikana',
      signOutFailed: 'Kutoka kumeshindikana',
      testFailed: 'Jaribio la lango la mbali limeshindikana',
      applyFailed: 'Imeshindwa kutumia mipangilio ya lango',
      saveFailed: 'Imeshindwa kuhifadhi mipangilio ya lango',
      sshTitle: 'Unganisha kupitia SSH',
      sshDesc:
        'OpenAmer huzinduliwa kwenye mwenyeji wa mbali kupitia SSH na kupitishwa kwa handaki hadi programu hii — hakuna cha kuanzisha au kuweka wazi mwenyewe. Inahitaji ufikiaji wa SSH kwa ufunguo unaofanya kazi kwenye mwenyeji.',
      sshTrustHint:
        'Ufunguo wa kwanza wa mwenyeji unaowasilishwa huaminiwa na kubandikwa; mabadiliko ya baadaye hukataliwa kwa usalama.',
      sshHostTitle: 'Mwenyeji',
      sshHostDesc: 'user@host, au jina la mbadala la Host kutoka ~/.ssh/config.',
      sshHostPick: 'Chagua mwenyeji…',
      sshHostPickTitle: 'Mwenyeji',
      sshHostPickDesc: "Jina mbadala la Host kutoka ~/.ssh/config, au 'Custom' ili kuandika moja.",
      sshHostCustom: 'Custom (ingiza mwenyewe)...',
      sshUserTitle: 'Mtumiaji',
      sshUserDesc: 'Wazi = ~/.ssh/config au mtumiaji wako wa sasa.',
      sshUserPlaceholder: 'kutoka ~/.ssh/config',
      sshPortTitle: 'Bandari',
      sshPortDesc: 'Wazi = 22 au bandari ya ~/.ssh/config.',
      sshKeyTitle: 'Faili ya utambulisho',
      sshKeyDesc: 'Njia ya ufunguo wa siri. Wazi = ssh-agent au ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Njia ya OpenAmer (hiari)',
      sshOpenAmerPathDesc: 'Njia kamili ya binary ya openamer ya mbali. Wazi = tambua kiotomatiki.',
      sshOpenAmerPathPlaceholder: 'tambua kiotomatiki',
      sshTestConnection: 'Jaribu SSH',
      sshConnect: 'Unganisha',
      sshButtonsHint: 'Hifadhi itatumika wakati wa kuzindua wakati ujao. Unganisha inaunganisha tena sasa.',
      sshReachable: (host, platform) => `Inafikika: ${host} (${platform}) — OpenAmer imepatikana`,
      sshIncompleteHost: 'Ingiza host ya SSH kabla ya kuunganisha.',
      sshErrUnreachable: 'Hakuweza kufikia host hiyo kupitia SSH. Angalia host, bandari, na mtandao wako.',
      sshErrAuth:
        'Uthibitisho wa SSH umefeli. Pakia ufunguo wako kwenye ssh-agent (ssh-add) au weka IdentityFile katika ~/.ssh/config — OpenAmer inatumia ssh bila mwingiliano.',
      sshErrHostKey:
        'Ufunguo wa host UMEBADILIKA tangu mara ya mwisho kuunganisha. Hakikisha hili linatarajiwa, kisha endesha ssh-keygen -R <host> na uunganishe tena.',
      sshErrNotInstalled:
        'OpenAmer haijasakinishwa kwenye host ya mbali. Isakinishe huko (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) au weka njia ya OpenAmer.',
      sshErrPlatform:
        'Jukwaa la mbali halikubaliki. OpenAmer Desktop SSH mode inasaidia host za mbali za Linux, macOS, na Windows.',
      sshErrTimeout: 'Muunganisho wa SSH umeisha muda. Host inaweza kuwa haifikiki au imelala.',
      sshErrUpdateRequired: 'Sasisha OpenAmer kwenye host ya mbali kabla ya kuunganisha kwa Desktop SSH.',
      sshErrUnknown: 'Muunganisho wa SSH umefeli.'
    },
    keys: {
      loading: 'Inapakia funguo za API na sifa...',
      failedLoad: 'Funguo za API zimeshindwa kupakia',
      empty: 'Hakuna kitu kilichosanidiwa katika kundi hili bado.'
    },
    mcp: {
      loading: 'Inapakia seva za MCP...',
      failedLoad: 'Sanidi ya MCP imeshindwa kupakia',
      nameRequiredTitle: 'Jina linahitajika',
      nameRequiredMessage: 'Ipe seva hii ya MCP ufunguo wa sanidi.',
      objectRequired: 'Mipangilio ya seva lazima iwe kitu cha JSON',
      invalidJson: 'JSON ya MCP si sahihi',
      saveFailed: 'Kuhifadhi kumeshindikana',
      removeFailed: 'Kuondoa kumeshindikana',
      gatewayUnavailableTitle: 'Lango halipatikani',
      gatewayUnavailableMessage: 'Unganisha tena lango kabla ya kupakia upya MCP.',
      reloadedTitle: 'Zana za MCP zimepakiwa upya',
      reloadedMessage: 'Miundo mipya ya zana inatumika kwa mizunguko mipya.',
      reloadFailed: 'Kupakia upya MCP kumeshindikana',
      savedTitle: 'Seva ya MCP imehifadhiwa',
      savedMessage: name => `${name} inatumika baada ya kupakia upya MCP.`,
      newServer: 'Seva mpya',
      reload: 'Pakia upya MCP',
      reloading: 'Inapakia upya...',
      emptyTitle: 'Hakuna seva za MCP',
      emptyDesc: 'Ongeza seva ya stdio au HTTP ili kufichua zana za MCP.',
      disabled: 'imezimwa',
      editServer: 'Hariri seva',
      name: 'Jina',
      serverJson: 'JSON ya seva',
      remove: 'Ondoa',
      saveServer: 'Hifadhi seva',
      test: 'Jaribu muunganisho',
      testing: 'Inajaribu...',
      testOk: count => `Imeunganishwa — zana ${count} ${count === 1 ? '' : 's'} zinapatikana`,
      testFailed: 'Muunganisho umeshindikana',
      enableServer: name => `Washa ${name}`,
      disableServer: name => `Zima ${name}`,
      serverEnabled: name => `${name} imewashwa — inatumika kwa vikao vipya.`,
      serverDisabled: name => `${name} imezimwa — inatumika kwa vikao vipya.`,
      toggleFailed: name => `Imeshindwa kuwasha/kuzima ${name}`,
      tabServers: 'Seva',
      tabCatalog: 'Katalogi',
      catalogLoading: 'Inapakia katalogi ya MCP...',
      catalogLoadFailed: 'Katalogi ya MCP imeshindwa kupakia',
      catalogEmpty: 'Hakuna maingizo ya katalogi yanayopatikana.',
      catalogInstalled: 'Imesakinishwa',
      catalogEnabled: 'Imewezeshwa',
      catalogNeedsInstall: 'Inahitaji kujengwa',
      catalogInstall: 'Sakinisha',
      catalogInstalling: 'Inasakinisha...',
      catalogInstallStarted: name => `Inasakinisha ${name}... itatumika kwa vikao vipya ikikamilika.`,
      catalogInstallFailed: name => `Imeshindwa kusakinisha ${name}`,
      catalogEnvPrompt: name => `${name} inahitaji vitambulisho`,
      catalogEnvRequired: 'Jaza thamani zinazohitajika kabla ya kusakinisha.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} imewashwa`,
      statusConnecting: 'Inaunganisha…',
      statusNeedsAuth: 'Inahitaji uthibitishaji',
      statusError: 'Hitilafu',
      statusOff: 'Imezimwa',
      allServers: 'Seva zote',
      authenticatedTitle: 'Imethibitishwa',
      authenticatedMessage: (server, count) => `${server}: zana ${count}`,
      waitingForBrowser: 'Inasubiri kivinjari…',
      authenticate: 'Thibitisha',
      unsavedConnect: 'Haijahifadhiwa — hifadhi mcp.json ili kuunganisha.',
      enableTool: tool => `Washa ${tool}`,
      disableTool: tool => `Zima ${tool}`,
      noOutput: 'Hakuna pato bado.'
    },
    model: {
      loading: 'Inapakia usanidi wa modeli...',
      appliesDesc:
        'Inatumika kwa vipindi vipya. Tumia kichaguzi cha modeli kwenye sehemu ya kuandika ili kubadilisha mazungumzo amilifu papo hapo.',
      provider: 'Mtoa huduma',
      model: 'Modeli',
      applying: 'Inatumika...',
      defaultsLabel: 'Chaguo-msingi',
      reasoning: 'Ufikiri',
      reasoningOff: 'Imezimwa',
      defaultsFailed: 'Imeshindwa kuhifadhi chaguo-msingi za modeli',
      auxiliaryTitle: 'Modeli saidizi',
      resetAllToMain: 'Rudisha zote kwa modeli kuu',
      auxiliaryDesc:
        'Kazi za usaidizi huendeshwa kwenye modeli kuu kwa chaguo-msingi. Weka modeli maalum kwa kazi yoyote ili kubadilisha.',
      setToMain: 'Weka kwa kuu',
      change: 'Badilisha',
      autoUseMain: 'otomatiki · tumia modeli kuu',
      providerDefault: '(chaguo-msingi la mtoa huduma)',
      fallbackAdd: 'Ongeza mbadala',
      fallbackEmpty: 'Hakuna modeli mbadala — modeli chaguo-msingi hutumika isiposhindwa.',
      notInCatalog: 'haiko kwenye orodha ya modeli za mtoa huduma huyu — maombi yanaweza kurudi kwenye mbadala.',
      tasks: {
        vision: {
          label: 'Uoni',
          hint: 'Uchambuzi wa picha'
        },
        web_extract: {
          label: 'Uchimbaji wa wavuti',
          hint: 'Muhtasari wa ukurasa'
        },
        compression: {
          label: 'Mkandamizo',
          hint: 'Ukandamizaji wa muktadha'
        },
        skills_hub: {
          label: 'Kitovu cha ujuzi',
          hint: 'Utafutaji wa ujuzi'
        },
        approval: {
          label: 'Idhini',
          hint: 'Idhini otomatiki mahiri'
        },
        mcp: {
          label: 'MCP',
          hint: 'Uelekezaji wa zana za MCP'
        },
        title_generation: {
          label: 'Uzalishaji wa kichwa',
          hint: 'Vichwa vya vipindi'
        },
        curator: {
          label: 'Msimamizi',
          hint: 'Ukaguzi wa matumizi ya ujuzi'
        }
      },
      moaDesc:
        'Panga preseti zenye majina zinazoonekana kama modeli chini ya mtoa wa Mixture of Agents. Mkusanyiko ndio modeli inayotumika - inafanya kila hatua ya mzunguko wa zana na sehemu kubwa ya gharama ya uendeshaji hubebwa kwa mtoa wake.',
      staleAux: (count, names, provider) =>
        `${count} kazi saidizi${count === 1 ? '' : 's'} (${names}) bado inaendeshwa kwenye ${provider}, si model yako kuu.`,
      otherProviders: 'watoa wengine',
      setDefault: 'Weka chaguo-msingi',
      addPreset: 'Ongeza preseti',
      addReference: 'Ongeza modeli ya kumbukumbu',
      aggregator: 'Mkusanyiko'
    },
    providers: {
      connectAccount: 'Unganisha akaunti',
      haveApiKey: 'Una ufunguo wa API badala yake?',
      intro:
        'Ingia kwa usajili — hakuna ufunguo wa API wa kunakili. OpenAmer huendesha uingiaji wa kivinjari kwa ajili yako, hapa hapa kwenye programu.',
      connected: 'Imeunganishwa',
      collapse: 'Kunja',
      connectAnother: 'Unganisha mtoa huduma mwingine',
      otherProviders: 'Watoa huduma wengine',
      disconnect: 'Tenganisha',
      disconnectInTerminal: 'Tenganisha (huendesha amri ya kuondoa kwenye terminal)',
      removeConfirm: provider => `Ondoa ${provider}?`,
      removeExternalGeneric: provider => `${provider} inasimamiwa na CLI yake yenyewe — iondoe huko.`,
      removeKeyManaged: provider => `${provider} inasanidiwa kwa ufunguo wa API. Iondoe kutoka Funguo za API.`,
      removeTerminalConfirm: (provider, command) =>
        `Tenganisha ${provider}? Hii itaendesha "${command}" kwenye terminal kufuta kitambulisho.`,
      removeTerminalRunning: provider => `Inaendesha utenganishaji wa ${provider} kwenye terminal…`,
      removedTitle: 'Akaunti imeondolewa',
      removedMessage: provider => `${provider} imeondolewa.`,
      failedRemove: provider => `Imeshindwa kuondoa ${provider}`,
      noProviderKeys: 'Hakuna funguo za API za mtoa huduma zinazopatikana.',
      searchKeys: 'Tafuta watoa huduma…',
      noKeysMatch: 'Hakuna watoa huduma wanaolingana na utafutaji wako.',
      localEndpoint: {
        title: 'Kituo cha ndani / maalum',
        description:
          'Elekeza OpenAmer kwenye kituo chochote kinacholingana na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, n.k.).'
      },
      loading: 'Inapakia watoa huduma...'
    },
    sessions: {
      loading: 'Inapakia sesheni zilizohifadhiwa…',
      archivedTitle: 'Sesheni zilizohifadhiwa',
      archivedIntro:
        'Gumzo zilizohifadhiwa hufichwa kwenye upau wa kando lakini huhifadhi jumbe zake zote. Ctrl/⌘-click gumzo kwenye upau wa kando ili kulihifadhi.',
      emptyArchivedTitle: 'Hakuna kilichohifadhiwa',
      emptyArchivedDesc: 'Hifadhi gumzo ili kulificha hapa.',
      unarchive: 'Ondoa kwenye hifadhi',
      deletePermanently: 'Futa kabisa',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Imerejeshwa',
      deleteConfirm: title => `Futa "${title}" kabisa? Hili haliwezi kutenduliwa.`,
      autoArchiveTitle: 'Hifadhi kiotomatiki gumzo zilizopitwa na wakati',
      autoArchiveDesc:
        'Hifadhi kiotomatiki gumzo ambazo hujazigusa kwa muda. Gumzo zilizobandikwa hazihifadhiwi kamwe, na hakuna kinachofutwa — gumzo zilizohifadhiwa huhamia hapa tu.',
      autoArchiveDaysLabel: 'Hifadhi baada ya',
      autoArchiveDaysUnit: 'siku bila shughuli',
      autoArchiveFailed: 'Imeshindwa kusasisha hifadhi kiotomatiki',
      defaultDirTitle: 'Saraka chaguo-msingi ya mradi',
      defaultDirDesc:
        'Sesheni mpya huanza katika folda hii isipokuwa uchague nyingine. Acha bila kuweka ili kutumia saraka yako ya nyumbani.',
      defaultDirUpdated: 'Saraka chaguo-msingi ya mradi imesasishwa — anza gumzo jipya (Ctrl/⌘+N) ili iweze kutumika',
      defaultsTo: label => `Chaguo-msingi ni ${label}.`,
      change: 'Badilisha',
      choose: 'Chagua',
      clear: 'Futa',
      notSet: 'Haijawekwa',
      failedLoad: 'Imeshindwa kupakia sesheni zilizohifadhiwa',
      unarchiveFailed: 'Imeshindwa kuondoa kwenye hifadhi',
      deleteFailed: 'Imeshindwa kufuta',
      updateDirFailed: 'Imeshindwa kusasisha saraka chaguo-msingi',
      clearDirFailed: 'Imeshindwa kufuta saraka chaguo-msingi'
    },
    toolsets: {
      loadingConfig: 'Inapakia usanidi',
      savedTitle: 'Kitambulisho kimehifadhiwa',
      savedMessage: key => `${key} imesasishwa.`,
      removedTitle: 'Kitambulisho kimeondolewa',
      removedMessage: key => `${key} imeondolewa.`,
      failedSave: key => `Imeshindwa kuhifadhi ${key}`,
      failedRemove: key => `Imeshindwa kuondoa ${key}`,
      failedReveal: key => `Imeshindwa kufichua ${key}`,
      removeConfirm: key => `Ondoa ${key} kwenye .env?`,
      set: 'Weka',
      notSet: 'Haijawekwa',
      selectedTitle: 'Mtoa huduma amechaguliwa',
      selectedMessage: provider => `${provider} sasa ni amilifu.`,
      failedSelect: provider => `Imeshindwa kuchagua ${provider}`,
      failedLoad: 'Usanidi wa zana umeshindwa kupakia',
      noProviderOptions:
        'Seti hii ya zana haina chaguo za mtoa huduma — iwashe na itafanya kazi na usanidi wako wa sasa.',
      noProviders: 'Hakuna watoa huduma wanaopatikana kwa seti hii ya zana kwa sasa.',
      ready: 'Tayari',
      needsSignIn: 'Inahitaji kuingia',
      needsSetup: 'Inahitaji usanidi',
      openamerIncluded: 'Imejumuishwa na usajili wa OpenAmer — ingia OpenAmer Portal ili kuiwasha.',
      openamerAuthNeededTitle: 'Ingia OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} imehifadhiwa lakini haitaamilishwa hadi uingie kwenye OpenAmer Portal.`,
      openamerAuthSignIn: 'Ingia',
      openamerAuthDoneTitle: 'OpenAmer Portal imeunganishwa',
      openamerAuthDoneMessage: 'Backend za usajili wako sasa zinafanya kazi.',
      openamerAuthFailed: 'Kuingia OpenAmer Portal hakukamilika',
      noApiKeyRequired: 'Hakuna ufunguo wa API unaohitajika.',
      postSetupHint: step =>
        `Backend hii inahitaji usakinishaji wa mara moja (${step}). Inaendeshwa kwenye mashine hii — inaweza kuchukua dakika chache.`,
      postSetupInstalledHint: 'Imesakinishwa. Endesha usanidi tena ikiwa tu kuna kitu kimeharibika.',
      postSetupRun: 'Endesha usanidi',
      postSetupRerun: 'Endesha usanidi tena',
      postSetupInstalled: 'Imesakinishwa',
      postSetupRunning: 'Inasakinisha…',
      postSetupStarting: 'Inaanza…',
      postSetupCompleteTitle: 'Usanidi umekamilika',
      postSetupCompleteMessage: step => `${step} imesakinishwa.`,
      postSetupErrorTitle: 'Usanidi umekamilika na hitilafu',
      postSetupErrorMessage: step => `Angalia logi ya ${step}.`,
      postSetupFailed: step => `Imeshindwa kuendesha usanidi wa ${step}`,
      webSearchActive: backend => `Tafuta: ${backend}`,
      webExtractActive: backend => `Toa: ${backend}`,
      webCapabilityUnset: 'haijawekwa',
      webUseForSearch: 'Tumia kwa Utafutaji',
      webUseForExtract: 'Tumia kwa Uchimbaji',
      webUsedForSearch: 'Backend ya Utafutaji',
      webUsedForExtract: 'Backend ya Uchimbaji',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sasa inashughulikia wavuti ${capability}.`,
      failedSelectCapability: provider => `Imeshindwa kuweka ${provider}`,
      loadingModels: 'Inapakia katalogi ya modeli...',
      modelSectionTitle: 'Modeli',
      modelCount: count => `${count} modeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Inatumika',
      modelDefault: 'chaguo-msingi',
      modelInactiveHint: 'Chagua backend hii kwanza ili kubadilisha modeli yake.',
      modelSelectedTitle: 'Modeli imechaguliwa',
      modelSelectedMessage: model => `${model} inatumika kwa vikao vipya.`,
      failedSelectModel: model => `Imeshindwa kuchagua ${model}`,
      terminalBackend: {
        sectionTitle: 'Backend ya utekelezaji',
        loading: 'Inakagua backend za utekelezaji…',
        failedLoad: 'Haikuweza kupakia backend za terminali',
        ready: 'Tayari',
        needsSetup: 'Inahitaji usanidi',
        unavailable: 'Haipatikani',
        inUse: 'Inatumika',
        selectedTitle: 'Backend imechaguliwa',
        selectedMessage: backend => `Amri za terminal sasa zinaendeshwa kupitia ${backend}. Inatumika kwa vikao vipya.`,
        failedSelect: backend => `Imeshindwa kuchagua ${backend}`,
        needsSetupHint: 'Unaweza kuchagua backend hii sasa — amri zitashindwa hadi usanidi ukamilike.'
      }
    },
    customEndpoints: {
      title: 'Vituo maalum',
      delete: 'Futa kituo',
      emptyTitle: 'Hakuna vituo maalum',
      emptyDesc: 'Ongeza kituo kinachooana na OpenAI hapa chini.',
      providerId: 'ID ya mtoa huduma',
      endpointUrl: 'URL ya kituo',
      defaultModel: 'Modeli chaguo-msingi',
      apiKey: 'Ufunguo wa API',
      useForNewChats: 'Tumia kwa gumzo mpya',
      discover: 'Gundua modeli',
      newEndpoint: 'Ncha mpya'
    },
    computerUse: {
      checking: 'Inakagua hali ya Matumizi ya Kompyuta…',
      installHint: 'Sakinisha seva ya nyuma ya cua-driver hapa chini ili kuendesha mashine hii.',
      screenRecording: 'Kurekodi Skrini',
      driverHealth: 'Afya ya kiendeshi',
      ready: 'Matumizi ya Kompyuta yako tayari. Mwambie wakala akamate programu na abofye huku na kule.'
    },
    uninstall: {
      dangerZone: 'Eneo la hatari',
      confirm: 'Thibitisha kuondoa',
      action: 'Ondoa OpenAmer',
      guiTitle: 'Ondoa GUI ya Gumzo pekee',
      guiDesc: 'Ondoa programu hii ya kompyuta. Wakala wa OpenAmer, usanidi wako, na gumzo zote zitabaki.',
      guiConsequence: 'GUI ya Gumzo ya kompyuta (programu hii na data yake)',
      liteTitle: 'Ondoa GUI + wakala, hifadhi data yangu',
      liteDesc:
        'Ondoa programu na wakala wa OpenAmer, lakini hifadhi usanidi, gumzo, na siri kwa usakinishaji upya ujao.',
      liteConsequence: 'GUI ya Gumzo na wakala wa OpenAmer (usanidi, gumzo, na siri zimehifadhiwa)',
      fullTitle: 'Ondoa kila kitu',
      fullDesc: 'Ondoa programu, wakala, na data yote ya mtumiaji - usanidi, gumzo, kazi zilizopangwa, siri, logi.',
      fullConsequence: 'KILA KITU - GUI ya Gumzo, wakala wa OpenAmer, na usanidi wako wote, gumzo, siri, na logi'
    },
    billingUi: {
      threshold: 'Kiwango',
      thresholdAria: 'Kiwango cha kujaza kiotomatiki',
      reloadTo: 'Pakia upya hadi',
      reloadToAria: 'Kiasi cha kujaza kiotomatiki hadi',
      turnOffQuestion: 'Zima kujaza kiotomatiki?',
      turnOff: 'Zima',
      disable: 'Zima',
      openVerification: 'Fungua ukurasa wa uthibitishaji',
      dismiss: 'Ondoa',
      waiting: 'Inasubiri kiungo cha uthibitishaji…',
      verifyToContinue: 'Thibitisha ili kuendelea',
      openPortal: 'Fungua lango',
      currentPlan: 'Mpango wa sasa',
      scheduled: 'Imepangwa',
      downgrade: 'Punguza daraja',
      backToBilling: 'Rudi kwenye malipo',
      plans: 'Mipango',
      noPlans: 'Hakuna mipango inayopatikana ya kubadilisha sasa.',
      tryAgain: 'Jaribu tena'
    },
    memoryProvider: {
      loadFailed: error => `Mipangilio ya mtoa huduma wa kumbukumbu imeshindwa kupakia: ${error}`,
      retry: 'Jaribu tena',
      loading: 'Inapakia mipangilio ya mtoa huduma wa kumbukumbu...',
      settingsTitle: label => `Mipangilio ya ${label}`,
      pillSet: label => `${label} imewekwa`,
      pillUnset: label => `${label} haijawekwa`,
      fullConfig: 'Usanidi kamili…'
    }
  },
  skills: {
    tabSkills: 'Ujuzi',
    tabToolsets: 'Zana',
    tabMcp: 'MCP',
    tabHub: 'Vinjari Hub',
    all: 'Zote',
    searchSkills: 'Tafuta ujuzi...',
    searchToolsets: 'Tafuta zana...',
    refresh: 'Onyesha upya ujuzi',
    refreshing: 'Inaonyesha upya ujuzi',
    loading: 'Inapakia uwezo...',
    noSkillsTitle: 'Hakuna ujuzi uliopatikana',
    noSkillsDesc: 'Jaribu utafutaji mpana au kategoria tofauti.',
    noToolsetsTitle: 'Hakuna seti za zana zilizopatikana',
    noToolsetsDesc: 'Jaribu hoja pana ya utafutaji.',
    noDescription: 'Hakuna maelezo.',
    configured: 'Imesanidiwa',
    needsKeys: 'Inahitaji funguo',
    visionModelHint:
      'Maono hutumia usanidi wa modeli msaidizi — modeli inayoweza picha huchaguliwa hapo, si kwa mtoa huduma hapa.',
    visionModelLink: 'Chagua modeli ya maono katika Mipangilio → Modeli',
    toolsetsEnabled: (enabled, total) => `seti za zana za ${enabled}/${total} zimewashwa`,
    configureToolset: label => `Sanidi ${label}`,
    toggleToolset: label => `Badilisha seti ya zana ya ${label}`,
    skillsLoadFailed: 'Imeshindwa kupakia ujuzi',
    toolsetsRefreshFailed: 'Imeshindwa kuonyesha upya seti za zana',
    skillEnabled: 'Ujuzi umewezeshwa',
    skillDisabled: 'Ujuzi umezimwa',
    toolsetEnabled: 'Seti ya zana imewezeshwa',
    toolsetDisabled: 'Seti ya zana imezimwa',
    appliesToNewSessions: name => `${name} inatumia kwa vipindi vya mpya.`,
    failedToUpdate: name => `Imeshindwa kusasisha ${name}`,
    sortMostUsed: 'Zinazotumika zaidi',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Zinazotumika zaidi',
    sortLeastUsedAsc: '↑ Zinazotumika kidogo',
    enableAll: 'Wezesha zote',
    disableAll: 'Zima zote',
    disableUnused: 'Zima zisizotumika',
    bulkUpdated: count => `Imesasishwa ${count} ${count === 1 ? 'item' : 'items'} kwa vikao vipya.`,
    bulkNoChange: 'Hakuna cha kubadilisha.',
    usageCount: count => `imetumika ${count}×`,
    provenance: {
      agent: 'Imejifunza',
      bundled: 'Imejengewa ndani',
      hub: 'Kituo'
    },
    emptyNoneFound: noun => `Hakuna ${noun} iliyopatikana`,
    emptyNothingMatches: query => `Hakuna kinacholingana na “${query}”.`,
    emptyNoneAvailable: noun => `Hakuna ${noun} inayopatikana bado.`,
    changesApplyNewSessions: 'Mabadiliko yanatumika kwa vikao vipya.',
    skillUpdated: 'Ujuzi umesasishwa',
    edit: 'Hariri',
    archive: 'Kumbukumbu',
    skillArchivedTitle: 'Ujuzi umehifadhiwa kwenye kumbukumbu',
    skillArchivedMessage: 'Inaweza kurejeshwa kupitia openamer curator restore.',
    hub: {
      searchPlaceholder: 'Tafuta kwenye kitovu cha ujuzi',
      search: 'Tafuta',
      searching: 'Inatafuta...',
      connectingHubs: 'Inaunganisha na vitovu vya ujuzi...',
      connectedHubs: 'Vitovu vilivyounganishwa:',
      featured: 'Ujuzi ulioangaziwa',
      landingHint:
        'Tafuta kwenye kitovu ili kuvinjari ujuzi unaoweza kusakinishwa kutoka orodha rasmi, GitHub, na vyanzo vya jamii.',
      noResults: 'Hakuna ujuzi unaolingana uliopatikana kwenye kitovu.',
      resultCount: (count, ms) => `${count} matokeo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Muda umeisha: ${sources}`,
      installed: 'Imesakinishwa',
      install: 'Sakinisha',
      installing: 'Inasakinisha...',
      uninstall: 'Ondoa',
      uninstalling: 'Inaondoa...',
      updateAll: 'Sasisha uliosakinishwa',
      updating: 'Inasasisha...',
      preview: 'Onyesho la awali',
      scan: 'Changanua',
      scanning: 'Inachanganua...',
      close: 'Funga',
      files: 'Faili',
      noReadme: 'Ujuzi huu hauna onyesho la SKILL.md.',
      trust: {
        builtin: 'iliyojengwa ndani',
        trusted: 'inaaminika',
        community: 'jamii'
      },
      verdictSafe: 'Salama',
      verdictCaution: 'Tahadhari',
      verdictDangerous: 'Hatari',
      policyAllow: 'Usakinishaji unaruhusiwa',
      policyAsk: 'Kagua kabla ya kusakinisha',
      policyBlock: 'Usakinishaji umezuiwa na sera',
      findings: count => `${count} ugunduzi${count === 1 ? '' : 's'}`,
      noFindings: 'Hakuna matokeo ya usalama.',
      installStarted: name => `Inasakinisha ${name}...`,
      uninstallStarted: name => `Inaondoa ${name}...`,
      updateStarted: 'Inasasisha ujuzi uliosakinishwa...',
      actionFailed: 'Kitendo cha ujuzi kimeshindwa',
      actionLog: 'Kumbukumbu ya vitendo',
      loadFailed: 'Kitovu cha ujuzi kimeshindwa kupakia',
      previewFailed: 'Onyesho la ujuzi limeshindwa',
      scanFailed: 'Uchanganuzi wa usalama umeshindwa',
      searchFailed: 'Utafutaji kwenye kitovu umeshindwa'
    },
    tabPlugins: 'Plugini',
    searchPlugins: 'Tafuta plugins...',
    pluginsCount: n => `${n} plugini`,
    pluginsEmptyTitle: 'Hakuna plugin zilizopatikana',
    pluginsEmptyDesc:
      'Sakinisha moja kutoka kwenye repository ya Git hapo juu — plugin za agent hubaki bila kufanya kazi hadi ziwashwe.',
    pluginsNoMatch: 'Hakuna plugin inayolingana na utafutaji huu',
    pluginsLoadFailed: 'Imeshindwa kupakia plugins',
    pluginsInstall: 'Sakinisha',
    pluginsInstallOk: name => `Plugin "${name}" imesakinishwa`,
    pluginsInstallFailed: 'Usakinishaji umeshindwa',
    pluginsInstallPlaceholder: 'mmiliki/repo au https://github.com/mmiliki/repo',
    pluginsRescan: 'Skani tena',
    pluginsRescanFailed: 'Skani tena imeshindwa',
    pluginsStatusDisabled: 'imezimwa',
    pluginsStatusEnabled: 'imewashwa',
    pluginsSearchFailed: 'Utafutaji wa GitHub umeshindwa',
    pluginsDiscoverAction: query => `Tafuta GitHub kwa "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} hifadhi zilizowekwa alama ya openamer-plugin kwa "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Hakuna kitu kwenye GitHub kwa "${query}" — utafutaji unapata tu repository zenye mada ya openamer-plugin, na utafutaji wa GitHub usio na uthibitisho una kikomo cha kasi. Sakinisha mmiliki/repo kamili hapo juu badala yake.`,
    pluginsStatusInactive: 'haihai',
    pluginsToggleFailed: 'Imeshindwa kubadilisha hali ya plugin'
  },
  starmap: {
    title: 'Grafu ya Kumbukumbu',
    subtitle: (nodes, clusters) => `${nodes} ujuzi katika ${clusters} makundi`,
    close: 'Funga grafu ya kumbukumbu',
    refresh: 'Sasisha',
    memory: 'Kumbukumbu',
    filterAll: 'Zote',
    filterUsed: 'Zilizotumika',
    filterLearned: 'Zilizojifunza',
    viewGraph: 'Grafu',
    loadFailed: 'Imeshindwa kupakia grafu ya kumbukumbu',
    loading: 'Inapakia…',
    emptyTitle: 'Bado hakuna kilichojifunza',
    emptyDesc: 'OpenAmer anapojenga ujuzi na kumbukumbu kwa kazi yako, zinaonekana hapa.',
    share: 'Shiriki ramani',
    shareHint:
      'Nakili msimbo ili kushiriki ramani hii, au bandika mmoja ili kuipakia. Unajumuisha mpangilio tu, si maandishi ya kumbukumbu au ujuzi wako.',
    shareTitle: 'Ingiza / Hamisha ramani',
    sharePlaceholder: 'Bandika msimbo wa ramani…',
    copy: 'Nakili msimbo wa ramani',
    copied: 'Imenakiliwa!',
    importMap: 'Ingiza ramani',
    importBtn: 'Pakia',
    importEmpty: 'Bandika msimbo wa ramani ili kuipakia.',
    importSuccess: nodes => `Imepakia ramani yenye ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'ramani iliyoingizwa',
    resetToMine: 'Rudi kwenye ramani yangu'
  },
  agents: {
    close: 'Funga mawakala',
    title: 'Mti wa kuzalisha',
    subtitle: 'Shughuli mubashara za mawakala wadogo kwa zamu ya sasa.',
    emptyTitle: 'Hakuna mawakala wadogo mubashara',
    emptyDesc: 'Zamu inapokabidhi kazi, mawakala watoto hutiririsha maendeleo yao hapa.',
    running: 'Inaendelea',
    failed: 'Imeshindwa',
    done: 'Imekamilika',
    streaming: 'Inatiririsha',
    files: 'Faili',
    moreFiles: count => `+${count} faili zaidi`,
    delegation: index => `Uwakilishi ${index}`,
    workers: count => `${count} wafanyakazi`,
    workersActive: count => `${count} hai`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} hai`,
    failedCount: count => `${count} imeshindwa`,
    toolsCount: count => `${count} zana`,
    filesCount: count => `${count} faili`,
    updatedAgo: age => `imesasishwa ${age}`,
    ageNow: 'sasa',
    ageSeconds: seconds => `sekunde ${seconds} zilizopita`,
    ageMinutes: minutes => `dakika ${minutes} zilizopita`,
    ageHours: hours => `saa ${hours} zilizopita`,
    ageDays: days => `siku ${days} zilizopita`,
    durationSeconds: seconds => `sekunde ${seconds}`,
    durationMinutes: (minutes, seconds) => `dakika ${minutes} sekunde ${seconds}`,
    tokens: value => `${value} toki`
  },
  commandCenter: {
    close: 'Funga kituo cha amri',
    paletteTitle: 'Paleti ya amri',
    back: 'Rudi',
    searchPlaceholder: 'Tafuta vikao, mitazamo, na vitendo',
    goTo: 'Nenda kwa',
    goToSession: 'Nenda kwenye kikao',
    branches: 'Matawi',
    commands: 'Amri',
    startInBranch: branch => `Mazungumzo mapya katika ${branch}`,
    commandCenter: 'Kituo cha Amri',
    appearance: 'Mwonekano',
    settings: 'Mipangilio',
    changeTheme: 'Badilisha mandhari',
    changeColorMode: 'Badilisha hali ya rangi…',
    pets: {
      title: 'Vipenzi',
      placeholder: 'Tafuta vipenzi…',
      loading: 'Inapakia matunzio ya petdex…',
      error: 'Imeshindwa kufikia matunzio ya petdex.',
      staleBackend: 'Anzisha upya OpenAmer ili kutumia vipenzi — sehemu ya nyuma ni ya zamani kuliko kipengele hiki.',
      empty: 'Hakuna vipenzi vinavyolingana.',
      turnOff: 'Zima',
      turnOn: 'Washa',
      installed: 'Imesakinishwa',
      generatedTag: 'Imetengenezwa',
      adoptFailed: 'Imeshindwa kumchukua kipenzi hicho.',
      toggleFailed: 'Imeshindwa kubadilisha hali ya kipenzi.',
      noneAvailable: 'Hakuna vipenzi vinavyopatikana — chagua kimoja hapa chini ili kusakinisha.'
    },
    generatePet: {
      title: 'Tengeneza kipenzi',
      placeholder: 'Eleza kipenzi cha kutengeneza…',
      promptHint: 'Andika maelezo, kisha bonyeza Enter ili kuandaa sura nne.',
      readyHint: 'Bonyeza Enter ili kuandaa sura nne kutoka maelezo yako.',
      generate: 'Tengeneza',
      generating: 'Inatengeneza…',
      retry: 'Jaribu tena',
      hatch: 'Angua',
      spawning: 'Inazalisha…',
      hatching: 'Inaangua kipenzi chako…',
      hatchingSub: 'Inakipa uhai…',
      hatched: 'Imeanguliwa!',
      hatchRow: (_state, done, total) => `Inachora fremu ${done} ya ${total}…`,
      hatchComposing: 'Inaunganisha vipengele…',
      hatchSaving: 'Karibu kukamilika…',
      namePlaceholder: 'Ipe jina kipenzi chako',
      staleBackend: 'Sasisha OpenAmer ili kutengeneza vipenzi.',
      backgroundHint: 'Unaweza kufunga hii — OpenAmer itakujulisha ikikamilika.',
      slowProviderHint: 'Hii inaweza kuchukua dakika kadhaa',
      remix: 'Changanya',
      remixConfirmTitle: 'Changanya mwonekano huu?',
      remixConfirmBody:
        'Hii huzalisha seti mpya ya rasimu kwa kutumia hii kama msingi. Inaweza kuchukua dakika kadhaa.',
      genericError: 'Uzalishaji umeshindikana — jaribu tena au chagua pendekezo.',
      referenceImageTooLarge: 'Picha rejea ni kubwa mno. Tumia iliyo chini ya MB 16.',
      referenceImageInvalid: 'Imeshindwa kusoma picha rejea hiyo. Jaribu PNG, JPG, WebP, au GIF.',
      adopt: 'Kubali',
      startOver: 'Anza upya'
    },
    installTheme: {
      title: 'Sakinisha mandhari…',
      pageTitle: 'Sakinisha mandhari',
      placeholder: 'Tafuta kwenye Soko la VS Code...',
      loading: 'Inatafuta kwenye Soko...',
      error: 'Imeshindwa kufikia Soko.',
      empty: 'Hakuna mandhari zinazolingana.',
      install: 'Sakinisha',
      installing: 'Inasakinisha...',
      installed: 'Imesakinishwa',
      installs: count => `${count} usakinishaji`
    },
    settingsFields: 'Sehemu za mipangilio',
    mcpServers: 'Seva za MCP',
    archivedChats: 'Gumzo zilizohifadhiwa',
    sections: {
      maintenance: 'Matengenezo',
      sessions: 'Vipindi',
      system: 'Mfumo',
      usage: 'Matumizi'
    },
    sectionDescriptions: {
      maintenance: 'Utambuzi, nakala rudufu, mlezi, na data ya kumbukumbu',
      sessions: 'Tafuta na dhibiti vipindi',
      system: 'Hali, rekodi, na vitendo vya mfumo',
      usage: 'Tokeni, gharama, na shughuli za ujuzi kwa muda'
    },
    nav: {
      newChat: {
        title: 'Kipindi kipya',
        detail: 'Anzisha kipindi kipya'
      },
      settings: {
        title: 'Mipangilio',
        detail: 'Sanidi OpenAmer desktop'
      },
      skills: {
        title: 'Uwezo',
        detail: 'Ujuzi, zana, na seva za MCP'
      },
      messaging: {
        title: 'Ujumbe',
        detail: 'Weka Telegram, Slack, Discord, na zaidi'
      },
      artifacts: {
        title: 'Vifaa',
        detail: 'Vinjari matokeo yaliyozalishwa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Paneli ya vipindi',
        detail: 'Tafuta, bandika, na dhibiti vipindi'
      },
      system: {
        title: 'Paneli ya mfumo',
        detail: 'Hali ya lango, rekodi, anzisha upya/sasisha'
      },
      usage: {
        title: 'Paneli ya matumizi',
        detail: 'Shughuli za tokeni, gharama na ujuzi'
      }
    },
    providerNavigate: 'Sogeza',
    providerSessions: 'Vikao',
    refresh: 'Onyesha upya',
    refreshing: 'Inaonyesha upya...',
    noResults: 'Hakuna matokeo yanayolingana.',
    pinSession: 'Bana kikao',
    unpinSession: 'Ondoa pini ya kikao',
    exportSession: 'Hamisha kikao',
    deleteSession: 'Futa kikao',
    noSessions: 'Hakuna vikao bado.',
    gatewayRunning: 'Lango la ujumbe linafanya kazi',
    gatewayStopped: 'Lango la ujumbe limesimama',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Vikao hai ${count}`,
    restartGateway: 'Anzisha upya lango',
    gatewayRestartFailed: 'Kuanzisha upya lango kumeshindikana.',
    updateOpenAmer: 'Sasisha OpenAmer',
    actionRunning: 'inafanya kazi',
    actionDone: 'imekamilika',
    actionFailed: 'imeshindikana',
    actionStartedWaiting: 'Kitendo kimeanza, kinasubiri hali...',
    loadingStatus: 'Inapakia hali...',
    recentLogs: 'Logi za hivi karibuni',
    noLogs: 'Hakuna logi zilizopakiwa bado.',
    days: count => `${count} siku`,
    statSessions: 'Vikao',
    statApiCalls: 'Miito ya API',
    statTokens: 'Tokeni ndani/nje',
    statCost: 'Gharama inakadiriwa',
    actualCost: cost => `halisi ${cost}`,
    loadingUsage: 'Inapakia matumizi...',
    noUsage: period => `Hakuna matumizi katika siku ${period} zilizopita.`,
    retry: 'Jaribu tena',
    dailyTokens: 'Tokeni za kila siku',
    input: 'ingizo',
    output: 'matokeo',
    noDailyActivity: 'Hakuna shughuli za kila siku.',
    topModels: 'Modeli bora',
    noModelUsage: 'Hakuna matumizi ya modeli bado.',
    topSkills: 'Ujuzi bora',
    noSkillActivity: 'Hakuna shughuli za ujuzi bado.',
    actions: count => `${count} vitendo`,
    logFile: 'Faili ya logi',
    logLevel: 'Kiwango',
    logSearchPlaceholder: 'Chuja mistari ya log...',
    maintenance: {
      runOps: 'Uchunguzi',
      doctor: 'Endesha daktari',
      doctorDesc: 'Kagua afya ya usakinishaji, usanidi, na watoa huduma',
      securityAudit: 'Ukaguzi wa usalama',
      securityAuditDesc: 'Skani usanidi na ujuzi kwa mipangilio hatari',
      backup: 'Tengeneza nakala',
      backupDesc: 'Zip usanidi, kumbukumbu, ujuzi, na vikao',
      debugShare: 'Shiriki debug',
      debugShareDesc: 'Pakia ripoti iliyofutwa sehemu + logs, pata viungo vya kushiriki (hujifuta baada ya saa 6)',
      debugShareRunning: 'Inapakia ripoti ya debug...',
      debugShareLinks: 'Viungo vya kushiriki',
      debugShareFailed: 'Kushiriki debug imeshindwa',
      copyLink: 'Nakili kiungo',
      linkCopied: 'Kiungo kimenakiliwa',
      curator: 'Msimamizi wa ujuzi',
      curatorDesc: 'Mapitio ya nyuma yanayohifadhi ujuzi wa zamani ulioundwa na agent',
      curatorPaused: 'Imesitishwa',
      curatorActive: 'Hai',
      curatorDisabled: 'Imezimwa',
      curatorLastRun: when => `Ilitekelezwa mara ya mwisho ${when}`,
      curatorNeverRan: 'Haijawahi kutekelezwa',
      pause: 'Sitisha',
      resume: 'Endelea',
      runNow: 'Tekeleza sasa',
      memoryData: 'Data ya kumbukumbu',
      memoryDataDesc: 'Faili za kumbukumbu zilizojengwa ndani huingizwa katika kila kikao',
      memoryProvider: name => `Mtoa huduma anayefanya kazi: ${name}`,
      builtinMemory: 'iliyojengwa ndani',
      memoryFile: 'Kumbukumbu ya Wakala (MEMORY.md)',
      userFile: 'Wasifu wa mtumiaji (USER.md)',
      bytes: size => size,
      empty: 'tupu',
      resetMemory: 'Weka upya kumbukumbu',
      resetUser: 'Weka upya wasifu',
      resetAll: 'Weka upya zote',
      resetConfirm: target => `Futa ${target}? Hii haiwezi kurudishwa.`,
      resetDone: files => `Imefutwa ${files}.`,
      resetFailed: 'Kuweka upya kumbukumbu kulishindwa',
      actionStarted: name => `${name} imeanza — inafuatilia logi...`,
      actionFailed: name => `${name} imeshindwa kuanza`,
      running: 'Inatekeleza...',
      viewLog: 'Logi ya vitendo'
    }
  },
  messaging: {
    search: 'Tafuta ujumbe...',
    loading: 'Inapakia majukwaa ya ujumbe...',
    loadFailed: 'Majukwaa ya ujumbe yalishindwa kupakiwa',
    states: {
      connected: 'Imeunganishwa',
      connecting: 'Inaunganisha',
      disabled: 'Imezimwa',
      fatal: 'Hitilafu',
      gateway_stopped: 'Getwayi ya ujumbe imesimama',
      not_configured: 'Inahitaji usanidi',
      pending_restart: 'Inahitaji kuanzishwa upya',
      retrying: 'Inajaribu tena',
      startup_failed: 'Kuanza kulishindwa'
    },
    unknown: 'Haijulikani',
    hintPendingRestart: 'Anzisha upya gatewayi kutoka kwenye bar ya hali ili kutumia mabadiliko haya.',
    hintGatewayStopped: 'Anzisha gatewayi kutoka kwenye bar ya hali ili kuunganisha.',
    credentialsSet: 'Sifa zimepangwa',
    needsSetup: 'Inahitaji usanidi',
    gatewayStopped: 'Getwayi ya ujumbe imesimama',
    getCredentials: 'Pata sifa zako',
    openSetupGuide: 'Fungua mwongozo wa usanidi',
    required: 'Inahitajika',
    recommended: 'Inapendekezwa',
    advanced: count => ` ya Juu (${count})`,
    noTokenNeeded: 'Jukwaa hili halihitaji tokeni hapa. Tumia mwongozo wa usanidi hapo juu, kisha iwashe hapa chini.',
    enabled: 'Imewezeshwa',
    disabled: 'Imezimwa',
    unsavedChanges: 'Mabadiliko hayajahifadhiwa',
    saving: 'Inahifadhi...',
    saveChanges: 'Hifadhi mabadiliko',
    saved: 'Imehifadhiwa',
    replaceValue: 'Badilisha thamani ya sasa',
    openDocs: 'Fungua nyaraka',
    clearField: key => `Futa ${key}`,
    enableAria: name => `Washa ${name}`,
    disableAria: name => `Zima ${name}`,
    platformEnabled: name => `${name} imewashwa`,
    platformDisabled: name => `${name} imezimwa`,
    restartToApply: 'Mabadiliko haya yataanza kufanya kazi baada ya kuanzisha upya gatewayi.',
    setupSaved: name => `${name} usanidi umehifadhiwa`,
    restartToReconnect: 'Sifa mpya zitaanza kufanya kazi baada ya kuanzisha upya gatewayi.',
    keyCleared: key => `${key} imefutwa`,
    setupUpdated: name => `${name} usanidi ulisasishwa.`,
    failedUpdate: name => `Imeshindwa kusasisha ${name}`,
    failedSave: name => `Imeshindwa kuhifadhi ${name}`,
    failedClear: key => `Imeshindwa kufuta ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Tokeni ya bot',
        help: 'Tengeneza bot kwa @BotFather, kisha bandika tokeni inayokupa.',
        placeholder: 'Bandika tokeni ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID za watumiaji wa Telegram zilizoruhusiwa',
        help: 'Inapendekezwa. ID za namba zilizotenganishwa kwa koma kutoka @userinfobot. Bila hii, mtu yeyote anaweza kutuma ujumbe wa DM kwa bot yako.'
      },
      TELEGRAM_PROXY: {
        label: 'URL ya Proxy',
        help: 'Inahitajika tu kwenye mitandao ambapo Telegram imezuia.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya Bot',
        help: 'Tengeneza programu katika Portal ya Mdevelopment wa Discord, ongeza bot, kisha bandika token yake.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID za watumiaji wa Discord zilizoruhusiwa',
        help: 'Inapendekezwa. ID za watumiaji wa Discord zilizotenganishwa kwa koma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mtindo wa kujibu',
        help: 'first, all, au off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ruhusu watumiaji wote wa Discord',
        help: 'Tengenezo tu. Wakati ni kweli, mtu yeyote anaweza kutuma DM kwa bot bila orodha ya ruhusa.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya chaneli ya nyumbani',
        help: 'Chaneli ambapo bot inatuma ujumbe wa kujitegemea (matokeo ya cron, kumbukumbu).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Jina la chaneli ya nyumbani',
        help: 'Jina la kuonyesha kwa chaneli ya nyumbani katika logi na matokeo ya hali.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ruhusu watumiaji wote wa iMessage',
        help: 'Wakati ni kweli, epuka orodha ya ruhusa ya BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ruhusu watumiaji wote wa Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chaneli ya nyumbani'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ruhusu watumiaji wote wa QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chaneli ya nyumbani ya QQ',
        help: 'Chaneli au kikundi cha msingi kwa utoaji wa cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Jina la chaneli ya nyumbani ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Tumia token ya bot kutoka OAuth & Permissions baada ya kusakinisha programu yako ya Slack.',
        placeholder: 'Bandika token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya programu ya Slack',
        help: 'Tumia token ya kiwango cha programu kinachohitajika kwa Socket Mode.',
        placeholder: 'Bandika token ya programu ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID za watumiaji wa Slack zilizoruhusiwa',
        help: 'Inapendekezwa. ID za watumiaji wa Slack zilizotenganishwa kwa koma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya seva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya Bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID za watumiaji zilizoruhusiwa',
        help: 'Inapendekezwa. ID za watumiaji wa Mattermost zilizotenganishwa kwa koma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya Homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token ya ufikiaji'
      },
      MATRIX_USER_ID: {
        label: 'ID ya mtumiaji wa bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID za watumiaji wa Matrix zilizoruhusiwa',
        help: 'Inapendekezwa. ID za watumiaji zilizotenganishwa kwa koma katika muundo wa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya mostari wa Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya mostari wa signal-cli unaofanya kazi kwa REST.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nambari ya simu',
        help: 'Nambari iliyosajiliwa na mostari wako wa signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Watumiaji wa Signal walio ruhusiwa',
        help: 'Inapendekezwa. Viambishi vya Signal vilivyotenganishwa kwa koma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Washa mostari wa WhatsApp',
        help: 'Inayosanidiwa kiotomatiki kwa toggle hapa chini. Achia bila kubadilisha isipokuwa unajua unahitaji.'
      },
      WHATSAPP_MODE: {
        label: 'Njia ya mostari'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Watumiaji wa WhatsApp walio ruhusiwa',
        help: 'Inapendekezwa. Nambari za simu au ID za WhatsApp zilizotenganishwa kwa koma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Tafuta webhooks...',
    loading: 'Inapakia webhooks...',
    loadFailed: 'Webhooks hawakuweza kupakiwa',
    subscriptions: (count: number) => `Usajili (${count})`,
    hint: 'Mabadiliko ya usajili yana reload kiotomatiki baada ya mpokeaji kuendesha. Usajili uliokuwepo unakataa matukio yanayotokea.',
    empty: 'Hakuna usajili wa webhook bado.',
    disabledTitle: 'Mpokeaji wa webhook umezimwa',
    disabledBody:
      'Webhooks ni jukwaa la kujitegemea. Washa hapa ili kupokea matukio ya HTTP yanayotokea; chaneli za mazungumzo zinahitajika tu wakati usajili unawasilisha kwa Telegram, Discord, Slack, au chaneli nyingine.',
    enable: 'Washa webhooks',
    enabling: 'Inawasha...',
    enabled: (name: string) => `Zimewashwa: "${name}"`,
    disabled: (name: string) => `Zimezimwa: "${name}"`,
    enableRow: 'Washa',
    disableRow: 'Zima',
    delete: 'Futa',
    deleting: 'Inafuta...',
    deleted: 'Webhook imefutwa',
    deleteTitle: 'Futa webhook',
    deleteDescPrefix: 'Hii itaondoa kabisa ',
    deleteDescSuffix: '. Hii haiwezi kurudishwa.',
    deleteFailed: (name: string) => `Imeshindwa kufuta "${name}"`,
    toggleFailed: (name: string) => `Imeshindwa kusasisha "${name}"`,
    newSubscription: 'Usajili mpya',
    restarting: 'Gateway inaanza upya...',
    restartNeeded:
      'Webhooks zimewezeshwa, lakini gateway bado inahitaji kuanza upya kabla ya mpokeaji kuweza kufanya kazi.',
    restartGateway: 'Anzisha gateway upya',
    restartingGateway: 'Inaanza upya...',
    restartFailed: (detail: string) => `Kuanza upya kwa gateway kumeshindwa${detail}`,
    enabledRestarting: 'Webhooks zimewezeshwa; gateway inaanza upya...',
    all: '(zote)',
    deliverOnly: 'wasilisha tu',
    createdTitle: 'Usajili umeundwa',
    createdSecretHint: 'Nakili siri sasa — inaonyeshwa mara moja tu.',
    webhookUrl: 'URL ya Webhook',
    secretOnce: 'Siri (inaonyeshwa mara moja)',
    done: 'Tayari',
    fieldName: 'Jina',
    fieldNamePlaceholder: 'mfano. github-push',
    fieldDescription: 'Maelezo',
    fieldDescriptionPlaceholder: 'Kazi ya webhook hii (hiari)',
    fieldEvents: 'Matukio',
    fieldEventsPlaceholder: 'tenganisha kwa mkato, acha wazi kwa yote',
    fieldSkills: 'Ujuzi',
    fieldSkillsPlaceholder: 'majina ya ujuzi yaliyotenganishwa kwa mkato (hiari)',
    fieldDeliver: 'Wasilisha kwenda',
    fieldDeliverOnly: 'Wasilisha payload pekee',
    fieldPrompt: 'Kidokezo',
    fieldPromptPlaceholder: 'Maelekezo kwa wakala wakati webhook hii inapofanya kazi (hiari)',
    nameRequired: 'Jina linahitajika',
    create: 'Unda',
    creating: 'Inaunda...',
    created: 'Imeundwa',
    createFailed: (detail: string) => `Imeshindwa kuunda: ${detail}`,
    copy: 'Nakili',
    deliverOptions: {
      log: 'Logi',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Barua pepe',
      github_comment: 'Maoni ya GitHub'
    }
  },
  profiles: {
    close: 'Funga wasifu',
    nameHint: 'Herufi ndogo, tarakimu, vishituko, na mistari ya chini. Lazima ianze na herufi au tarakimu.',
    title: 'Wasifu',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Tafuta wasifu...',
    loading: 'Inapakia wasifu...',
    newProfile: 'Wasifu mpya',
    allProfiles: 'Wasifu wote',
    showAllProfiles: 'Onyesha wasifu wote',
    switchToProfile: name => `Badili kwenda ${name}`,
    manageProfiles: 'Simamia wasifu…',
    actionsFor: name => `Hatua kwa ${name}`,
    color: 'Rangi…',
    colorFor: name => `Rangi ya ${name}`,
    setColor: color => `Weka rangi ${color}`,
    autoColor: 'Otomatiki',
    noProfiles: 'Hakuna wasifu bado.',
    selectPrompt: 'Chagua wasifu ili kuona maelezo yake.',
    refresh: 'Sasisha wasifu',
    refreshing: 'Inasasisha wasifu',
    default: 'ya kawaida',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'mazingira',
    defaultBadge: 'Chaguomsingi',
    rename: 'Badili jina',
    renameMenu: 'Badilisha jina…',
    editSoul: 'Hariri SOUL.md…',
    copySetup: 'Nakili usanidi',
    copying: 'Inanakili...',
    modelLabel: 'Modeli',
    skillsLabel: 'Ujuzi',
    notSet: 'Haijawekwa',
    soulDesc: 'Maelekezo ya mfumo na maagizo ya utu yaliyojumuishwa katika wasifu huu.',
    soulOptional: 'hiari',
    soulPlaceholder: mode => `Maelekezo ya mfumo / persona kwa wasifu huu.
acha wazi ili kubaki na ya kawaida ya ${mode}.`,
    soulPlaceholderCloned: 'imenakiliwa',
    soulPlaceholderEmpty: 'tupu',
    unsavedChanges: 'Mabadiliko hayajahifadhiwa',
    loadingSoul: 'Inapakia SOUL.md...',
    emptySoul: 'SOUL.md tupu — anza kuandika utu...',
    saving: 'Inahifadhi...',
    saveSoul: 'Hifadhi SOUL.md',
    deleteTitle: 'Futa wasifu?',
    deleteDescPrefix: 'Hii itafuta',
    deleteDescMid: 'na kuondoa',
    deleteDescSuffix: 'saraka. Hili haliwezi kutenduliwa.',
    deleting: 'Inafuta...',
    createDesc: 'Wasifu ni mazingira huru ya OpenAmer: usanidi, ujuzi, na SOUL.md tofauti.',
    nameLabel: 'Jina',
    cloneFrom: 'Nakili kutoka',
    cloneFromNone: 'Hakuna (tupu)',
    cloneFromDesc: 'Hunakili usanidi, ujuzi, na SOUL.md kutoka wasifu chanzo uliochaguliwa.',
    cloneFromDefault: 'Nakili kutoka chaguo-msingi',
    cloneFromDefaultDesc: 'Nakili usanidi, ujuzi, na SOUL.md kutoka wasifu wako chaguo-msingi.',
    invalidName: hint => `Jina si sahihi. ${hint}`,
    nameRequired: 'Jina linahitajika.',
    creating: 'Inaunda...',
    createAction: 'Unda wasifu',
    renameTitle: 'Badilisha jina la wasifu',
    renameDescPrefix: 'Kubadilisha jina husasisha saraka ya wasifu na skripti zozote za kifuniko katika',
    renameDescSuffix: '.',
    newNameLabel: 'Jina jipya',
    renaming: 'Inabadilisha jina...',
    created: 'Wasifu umeundwa',
    renamed: 'Wasifu umebadilishwa jina',
    deleted: 'Wasifu umefutwa',
    setupCopied: 'Amri ya usanidi imenakiliwa',
    soulSaved: 'SOUL.md imehifadhiwa',
    failedLoad: 'Imeshindwa kupakia wasifu',
    failedDelete: 'Imeshindwa kufuta wasifu',
    failedCopy: 'Imeshindwa kunakili amri ya usanidi',
    failedLoadSoul: 'Imeshindwa kupakia SOUL.md',
    failedSaveSoul: 'Imeshindwa kuhifadhi SOUL.md',
    failedCreate: 'Imeshindwa kuunda wasifu',
    failedRename: 'Imeshindwa kubadilisha jina la wasifu'
  },
  cron: {
    close: 'Funga cron',
    title: 'Kazi zilizopangwa',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Tafuta kazi za cron...',
    loading: 'Inapakia kazi za cron...',
    states: {
      enabled: 'imewashwa',
      scheduled: 'imepangwa',
      running: 'inaendesha',
      paused: 'imesimamishwa',
      disabled: 'imezimwa',
      error: 'hitilafu',
      completed: 'imekamilika'
    },
    deliveryLabels: {
      local: 'Kompyuta hii',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Barua pepe'
    },
    scheduleLabels: {
      daily: 'Kila siku',
      weekdays: 'Siku za wiki',
      weekly: 'Kila wiki',
      monthly: 'Kila mwezi',
      hourly: 'Kila saa',
      'every-15-minutes': 'Kila dakika 15',
      custom: 'Maalum'
    },
    scheduleHints: {
      daily: 'Kila siku saa 9:00 asubuhi',
      weekdays: 'Jumatatu hadi Ijumaa saa 9:00 asubuhi',
      weekly: 'Kila Jumatatu saa 9:00 asubuhi',
      monthly: 'Siku ya kwanza ya kila mwezi saa 9:00 asubuhi',
      hourly: 'Mwanzoni mwa kila saa',
      'every-15-minutes': 'Kila dakika 15',
      custom: 'Sintaksia ya cron au lugha asilia'
    },
    days: {
      '0': 'Jumapili',
      '1': 'Jumatatu',
      '2': 'Jumanne',
      '3': 'Jumatano',
      '4': 'Alhamisi',
      '5': 'Ijumaa',
      '6': 'Jumamosi',
      '7': 'Jumapili'
    },
    dayFallback: value => `siku ${value}`,
    everyDayAt: time => `Kila siku saa ${time}`,
    weekdaysAt: time => `Siku za kazi saa ${time}`,
    everyDayOfWeekAt: (day, time) => `Kila ${day} saa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kila mwezi siku ya ${dayOfMonth} saa ${time}`,
    topOfHour: 'Kila saa kamili',
    everyHourAt: minute => `Kila saa kwa :${minute}`,
    newCron: 'Cron mpya',
    emptyDescNew:
      'Panga kidokezo kiendeshwe kwa usemi wa cron. OpenAmer atakiendesha na kuwasilisha matokeo unapochagua.',
    emptyDescSearch: 'Jaribu utafutaji mpana zaidi.',
    emptyTitleNew: 'Bado hakuna kazi zilizopangwa',
    emptyTitleSearch: 'Hakuna matokeo',
    last: 'Mwisho:',
    next: 'Ijayo:',
    noRuns: 'Bado hakuna utekelezaji',
    manage: 'Dhibiti',
    showRuns: 'Onyesha utekelezaji',
    hideRuns: 'Ficha utekelezaji',
    runHistory: 'Historia ya utekelezaji',
    actionsFor: title => `Vitendo vya ${title}`,
    actionsTitle: 'Vitendo vya kazi ya cron',
    resume: 'Endeleza cron',
    pause: 'Sitisha cron',
    resumeTitle: 'Endeleza',
    pauseTitle: 'Sitisha',
    triggerNow: 'Endesha sasa',
    edit: 'Hariri cron',
    deleteTitle: 'Futa kazi ya cron?',
    deleteDescPrefix: 'Hii itaondoa',
    deleteDescSuffix: 'kabisa. Itaacha kufanya kazi mara moja.',
    deleting: 'Inafuta...',
    resumed: 'Cron imeendelezwa',
    paused: 'Cron imesitishwa',
    triggered: 'Cron imeendeshwa',
    deleted: 'Cron imefutwa',
    created: 'Cron imeundwa',
    updated: 'Cron imesasishwa',
    failedLoad: 'Imeshindwa kupakia kazi za cron',
    failedUpdate: 'Imeshindwa kusasisha kazi ya cron',
    failedTrigger: 'Imeshindwa kuendesha kazi ya cron',
    failedDelete: 'Imeshindwa kufuta kazi ya cron',
    failedSave: 'Imeshindwa kuhifadhi kazi ya cron',
    editTitle: 'Hariri kazi ya cron',
    createTitle: 'Kazi mpya ya cron',
    editDesc: 'Sasisha ratiba, kidokezo, au lengo la uwasilishaji. Mabadiliko yatatumika kwenye utekelezaji ujao.',
    createDesc:
      'Panga kidokezo kiendeshwe kiotomatiki. Tumia sintaksia ya cron au maneno ya kawaida kama "kila dakika 15".',
    nameLabel: 'Jina',
    namePlaceholder: 'Muhtasari wa asubuhi',
    promptLabel: 'Kidokezo',
    promptPlaceholder: 'Fupisha nyuzi zangu za Slack ambazo hazijasomwa na unitumie barua pepe tano bora...',
    frequencyLabel: 'Marudio',
    deliverLabel: 'Wasilisha kwa',
    deliverNeedsHomeChannel: 'weka chaneli ya nyumbani kwanza',
    modelLabel: 'Modeli',
    modelDefault: 'Chaguo-msingi (modeli ya jumla)',
    customScheduleLabel: 'Ratiba maalum',
    customPlaceholder: '0 9 * * * au siku za kazi saa 9 asubuhi',
    customHint: 'Usemi wa Cron, au misemo kama "kila saa" au "siku za kazi saa 9 asubuhi".',
    optional: 'Hiari',
    promptRequired: 'Kidokezo kinahitajika.',
    promptScheduleRequired: 'Kidokezo na ratiba vinahitajika.',
    scheduleRequired: 'Ratiba inahitajika.',
    scriptOnlyEditHint: 'Kazi ya script pekee (bila kidokezo cha AI). Kitambulisho cha kazi:',
    saveChanges: 'Hifadhi mabadiliko',
    createAction: 'Unda cron',
    tabs: {
      jobs: 'Kazi',
      blueprints: 'Michoro'
    },
    blueprints: {
      tab: 'Michoro',
      startFrom: 'Anza kutoka',
      custom: 'Maalum',
      subtitle: 'Otomatiki tayari',
      dialogDesc: 'Jaza maelezo na upange ratiba.',
      scheduleIt: 'Panga ratiba',
      scheduling: 'Inapanga ratiba...',
      scheduled: 'Mchoro umepangwa ratiba',
      loading: 'Inapakia michoro...',
      failedLoad: 'Imeshindwa kupakia mipangilio',
      emptyTitle: 'Hakuna mipangilio inayopatikana',
      emptyDesc: 'Hakuna mipangilio ya ufanisi inayopatikana kwenye backend hii.'
    },
    runOk: 'Sawa',
    runFailed: 'Imeshindikana'
  },
  artifacts: {
    search: 'Tafuta vitu...',
    refresh: 'Weka upya vitu',
    refreshing: 'Inaweka upya vitu',
    indexing: 'Kuingiza vitu vya kikao cha hivi karibuni',
    tabAll: 'Yote',
    tabImages: 'Picha',
    tabFiles: 'Faili',
    tabLinks: 'Viungo',
    noArtifactsTitle: 'Hakuna vitu vilivyopatikana',
    noArtifactsDesc: 'Picha zilizotengenezwa na matokeo ya faili yatakuonekana hapa wakati kikao kinachotengeneza.',
    failedLoad: 'Vitu vimekosa kupakia',
    openFailed: 'Ufungaji umeshindwa',
    itemsImage: 'picha',
    itemsLink: 'viungo',
    itemsFile: 'faili',
    itemsGeneric: 'vitu',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} kati ya ${total}`,
    goToPage: (itemLabel, page) => `Nenda kwenye ukurasa ${itemLabel} ${page}`,
    colTitleLink: 'Kichwa cha kiungo',
    colTitleFile: 'Jina',
    colTitleDefault: 'Kichwa / jina',
    colLocationLink: 'URL',
    colLocationFile: 'Njia',
    colLocationDefault: 'Mahali',
    colSession: 'Kipindi',
    kindImage: 'picha',
    kindFile: 'faili',
    kindLink: 'kiungo',
    chat: 'Majadiliano',
    copyUrl: 'Nakili URL',
    copyPath: 'Nakili njia'
  },
  sidebar: {
    nav: {
      'new-session': 'Kikao kipya',
      skills: 'Uwezo',
      messaging: 'Ujumbe',
      artifacts: 'Vitu'
    },
    searchAria: 'Tafuta kikao',
    searchPlaceholder: 'Tafuta kikao…',
    clearSearch: 'Futa utafutaji',
    noMatch: query => `Hakuna mikutano inayoendana na “${query}”.`,
    results: 'Matokeo',
    pinned: 'Imeambatishwa',
    sessions: 'Vikao',
    cronJobs: 'Kazi za Cron',
    groupAriaGrouped: 'Onyesha mikutano kama orodha moja',
    groupAriaUngrouped: 'Panga vikao kwa nafasi ya kazi',
    showProjects: 'Onyesha miradi',
    showSessions: 'Onyesha vikao',
    groupTitleGrouped: 'Tenganisha vikao',
    groupTitleUngrouped: 'Panga kwa nafasi ya kazi',
    allPinned: 'Kila kitu hapa kimebandikwa. Ondoa bandiko la gumzo ili lionekane katika za hivi karibuni.',
    shiftClickHint: 'Bofya gumzo kwa Shift ili kubandika',
    noWorkspace: 'Hakuna nafasi ya kazi',
    noProject: 'Hakuna mradi',
    projectEmpty: 'Hakuna vikao bado',
    noSessions: 'Hakuna vikao bado',
    projects: {
      sectionLabel: 'Miradi',
      newButton: 'Mradi mpya',
      createTitle: 'Mradi mpya',
      createDesc: 'Taja nafasi ya kazi na ongeza folda moja au zaidi.',
      renameTitle: 'Badilisha jina la mradi',
      addFolderTitle: 'Ongeza folda',
      namePlaceholder: 'k.m. Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Wazo',
      ideaPlaceholder: 'Mradi huu unahusu nini? (huhifadhiwa kwenye IDEA.md)',
      ideaGenerate: 'Zalisha wazo',
      ideaGenerating: 'Inazalisha…',
      ideaShuffle: 'Changanya violezo',
      noFolders: 'Hakuna folda zilizoongezwa bado.',
      addFolder: 'Ongeza folda',
      primaryBadge: 'msingi',
      removeFolder: 'Ondoa',
      create: 'Unda',
      menu: 'Vitendo vya mradi',
      menuRename: 'Badilisha jina',
      menuAppearance: 'Muonekano',
      noColor: 'Hakuna rangi',
      menuAddFolder: 'Ongeza folda',
      menuSetActive: 'Weka amilifu',
      menuDelete: 'Futa',
      reveal: 'Fichua kwenye folda',
      copyPath: 'Nakili njia',
      removeFromSidebar: 'Ficha kutoka kwenye upau wa kando',
      createFailed: 'Imeshindwa kuunda mradi',
      staleBackend:
        'Sasisha backend ya OpenAmer ili kuunda miradi — backend yako ni ya zamani kuliko programu hii ya mezani (Mipangilio → Masasisho → Backend).',
      deleteConfirm:
        'Hii huondoa mradi uliohifadhiwa kutoka OpenAmer. Faili, hifadhi za git, na worktree hazibadilishwa.',
      startWork: 'Worktree mpya',
      newWorktreeTitle: 'Worktree mpya',
      newWorktreeDesc: 'Taja tawi la worktree hii.',
      branchPlaceholder: 'k.m. kipengele-changu',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Tafuta matawi…',
      baseBranchNone: 'Hakuna matawi yaliyopatikana',
      startWorkFailed: 'Imeshindwa kuunda worktree',
      convertBranch: 'Badilisha tawi…',
      convertBranchTitle: 'Badilisha tawi',
      convertBranchDesc: 'Fungua matawi yaliyotolewa, au unda worktree kwa tawi lisilotumika.',
      convertBranchPlaceholder: 'Tafuta matawi…',
      convertBranchInstead: 'Badilisha tawi lililopo',
      branchOpenExisting: 'fungua',
      branchSwitchHome: 'Badilisha hadi nyumbani',
      branchCreateWorktree: 'worktree mpya',
      branchesLoading: 'Inapakia matawi…',
      noBranches: 'Hakuna matawi yaliyopatikana',
      removeWorktree: 'Ondoa worktree',
      removeWorktreeFailed: 'Imeshindwa kuondoa worktree (mabadiliko ambayo hayajafanyiwa commit?)',
      removeWorktreeConfirm:
        'Iondoe kutoka git (hufuta folda ya worktree; tawi hubaki), au ficha tu mstari kwenye upau wa kando na uache worktree kwenye diski.',
      removeWorktreeDirty:
        'Worktree hii ina mabadiliko ambayo hayajafanyiwa commit. Iondoe kwa nguvu (hutupa mabadiliko hayo), au ficha tu mstari na uiache kwenye diski.',
      forceRemove: 'Ondoa kwa nguvu',
      enter: label => `Fungua ${label}`,
      reorder: label => `Rekebisha ${label}`,
      toggle: label => `Tengeneza ${label} mikutano`,
      back: 'Miradi yote'
    },
    newSessionIn: label => `Kikao kipya katika ${label}`,
    showMoreIn: (count, label) => `Onyesha ${count} zaidi katika ${label}`,
    loading: 'Inapakia…',
    loadMore: 'Pakia zaidi',
    loadCount: step => `Weka ${step} zaidi`,
    row: {
      pin: 'Bandika',
      unpin: 'Bandua',
      copyId: 'Nakili ID',
      export: 'Hamisha',
      branchFrom: 'Tawi',
      rename: 'Badilisha jina',
      archive: 'Hifadhi',
      newWindow: 'Dirisha jipya',
      hideTabBar: 'Ficha upau wa tabo',
      openInNewTab: 'Fungua kwenye tabo mpya',
      openInSplit: 'Fungua kwenye mgawanyo',
      copyIdFailed: 'Imeshindwa kunakili ID ya kipindi',
      actionsFor: title => `Vitendo kwa ${title}`,
      sessionActions: 'Vitendo vya kipindi',
      sessionRunning: 'Kikao kinakimaliza',
      needsInput: 'Inahitaji maoni yako',
      waitingForAnswer: 'Inasubiri jibu lako',
      finishedUnread: 'Imekamilika — isiyosomwa',
      backgroundRunning: 'Kazi ya nyuma inakimaliza',
      handoffOrigin: platform => `Imepewa kutoka ${platform}`,
      ownedByProfile: profile => `Wasifu: ${profile}`,
      renamed: 'Imebadilishwa jina',
      renameFailed: 'Ubadilishaji umeshindwa',
      renameTitle: 'Badilisha jina la kikao',
      renameDesc: 'Weka kichwa kinachoweza kukumbukwa kwa mazungumzo haya. Nywa tupu ili kufuta.',
      untitledPlaceholder: 'Kikao bila kichwa',
      untitledChat: id => `Mazungumzo ${id}`,
      ageNow: 'sasa',
      ageDay: 'sk',
      ageHour: 'sa',
      ageMin: 'dak'
    },
    dateDivider: {
      today: 'Mbele leo',
      yesterday: 'Jana',
      thisWeek: 'Mapema wiki hii',
      lastWeek: 'Wiki iliyopita',
      thisMonth: 'Mapema mwezi huu'
    }
  },
  composer: {
    message: 'Ujumbe',
    wakingProfile: profile => `Inaamka ${profile}…`,
    placeholderStarting: 'Inaanza OpenAmer...',
    placeholderReconnecting: 'Inaunganisha tena kwa OpenAmer…',
    placeholderFollowUp: 'Tuma ufuatiliaji',
    newSessionPlaceholders: [
      'Tunajenga nini?',
      'Mpe OpenAmer kazi',
      'Unafikiria nini?',
      'Eleza unachohitaji',
      'Tushughulikie nini?',
      'Uliza chochote',
      'Anza na lengo'
    ],
    followUpPlaceholders: [
      'Tuma ufuatiliaji',
      'Ongeza maelezo zaidi',
      'Boresha ombi',
      'Nini kifuatacho?',
      'Endelea',
      'Endeleza zaidi',
      'Rekebisha au endelea'
    ],
    startVoice: 'Anza mazungumzo ya sauti',
    queueMessage: 'Weka ujumbe kwenye foleni',
    steer: 'Elekeza utekelezaji wa sasa',
    stop: 'Sitisha',
    send: 'Tuma',
    speaking: 'Inazungumza',
    transcribing: 'Inaandika maandishi',
    thinking: 'Inafikiri',
    muted: 'Imenyamazishwa',
    listening: 'Inasikiliza',
    muteMic: 'Nyamazisha maikrofoni',
    unmuteMic: 'Washa maikrofoni',
    stopListening: 'Sitisha kusikiliza na tuma',
    stopShort: 'Sitisha',
    endConversation: 'Maliza mazungumzo ya sauti',
    endShort: 'Maliza',
    stopDictation: 'Simamisha imla',
    transcribingDictation: 'Inanakili imla',
    voiceDictation: 'Imla kwa sauti',
    speakReplies: 'Soma majibu kwa sauti',
    stopSpeakingReplies: 'Acha kusoma majibu kwa sauti',
    lookupLoading: 'Inatafuta…',
    lookupNoMatches: 'Hakuna matokeo.',
    lookupTry: 'Jaribu',
    lookupOr: 'au',
    commonCommands: 'Amri za kawaida',
    hotkeys: 'Vitufe vya mkato',
    helpFooter: 'hufungua paneli kamili · backspace hufunga',
    commandDescs: {
      '/help': 'orodha kamili ya amri + vitufe vya mkato',
      '/clear': 'anza kikao kipya',
      '/resume': 'endelea na kikao cha awali',
      '/details': 'dhibiti kiwango cha maelezo ya maandishi',
      '/copy': 'nakili uteuzi au ujumbe wa mwisho wa msaidizi',
      '/quit': 'toka openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'rejelea faili, folda, urls, git',
      'composer.slash': 'paleti ya amri za slash',
      'composer.help': 'msaada huu wa haraka (delete kufunga)',
      'composer.sendNewline': 'tuma · Shift+Enter kwa mstari mpya',
      'composer.sendQueued': 'tuma zamu inayofuata kwenye foleni',
      'keybinds.openPanel': 'njia zote za mkato za kibodi',
      'composer.cancel': 'funga popover · ghairi uendeshaji',
      'composer.history': 'zungusha popover / historia'
    },
    attachUrlTitle: 'Ambatisha URL',
    attachUrlDesc: 'OpenAmer ataleta ukurasa na kuujumuisha kama muktadha wa zamu hii.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Jumuisha URL kamili, k.m.',
    attach: 'Ambatisha',
    queued: count => `${count} Kwenye foleni`,
    queuedPaused: count => `${count} Kwenye foleni — imesimamishwa`,
    attachmentOnly: 'Zamu ya kiambatisho pekee',
    emptyTurn: 'Zamu tupu',
    attachments: count => `${count} kiambatisho${count === 1 ? '' : 's'}`,
    editingInComposer: 'Inahariri kwenye kijandishi',
    editingQueuedInComposer: 'Inahariri zamu iliyofoleni kwenye kijandishi',
    queueEdit: 'Hariri',
    queueSendNext: 'Ijayo',
    queueSend: 'Tuma',
    queueDelete: 'Futa',
    queueResume: 'Endelea',
    queueResumeTip: 'Imesitishwa na Stop — endelea kutuma zamu zilizofoleni',
    queueStuckTitle: 'Ujumbe kwenye foleni haujatumwa',
    queueStuckBody:
      'Zamu iliyo kwenye foleni ilishindwa kutumwa mara kwa mara. Bado iko kwenye foleni — jaribu kuituma tena.',
    previewUnavailable: 'Onyesho la awali halipatikani',
    previewLabel: label => `Hakiki ${label}`,
    couldNotPreview: label => `Imeshindwa kuhakiki ${label}`,
    removeAttachment: label => `Ondoa ${label}`,
    dictating: 'Inaandika kwa sauti',
    preparingAudio: 'Inatayarisha sauti',
    speakingResponse: 'Inazungumza jibu',
    readingAloud: 'Inasoma kwa sauti',
    themeSuggestions: 'Mapendekezo ya mandhari ya eneo-kazi',
    noMatchingThemes: 'Hakuna mandhari zinazolingana.',
    themeTryPre: 'Jaribu',
    themeTryPost: '.',
    attachLabel: 'Ambatisha',
    files: 'Faili…',
    folder: 'Folda…',
    images: 'Picha…',
    pasteImage: 'Bandika picha',
    url: 'URL…',
    promptSnippets: 'Vipande vya maelekezo…',
    tipPre: 'Kidokezo: andika',
    tipPost: 'kurejelea faili ndani ya mstari.',
    snippetsTitle: 'Vipande vya maelekezo',
    snippetsDesc: 'Chagua maelekezo ya kuanzia ili kuyaingiza kwenye kikasha cha uandishi.',
    dropFiles: 'Dondosha faili ili kuambatisha',
    dropSession: 'Dondosha ili kuunganisha gumzo hili',
    snippets: {
      codeReview: {
        label: 'Ukaguzi wa msimbo',
        description:
          'Kagua mabadiliko ya sasa kwa hitilafu zinazorudi, hali za pembezoni zilizoachwa, na majaribio yaliyokosekana.',
        text: 'Tafadhali kagua hili kwa hitilafu, matatizo yanayorudi, na majaribio yaliyokosekana.'
      },
      implementationPlan: {
        label: 'Mpango wa utekelezaji',
        description: 'Bainisha mbinu kabla ya kugusa msimbo ili tofauti ibaki ikiwa na lengo moja.',
        text: 'Tafadhali tengeneza mpango mfupi wa utekelezaji kabla ya kubadilisha msimbo.'
      },
      explainThis: {
        label: 'Eleza hili',
        description: 'Pitia jinsi msimbo uliochaguliwa unavyofanya kazi na uweke viungo vya faili muhimu.',
        text: 'Tafadhali eleza jinsi hili linavyofanya kazi na unielekeze kwenye faili muhimu.'
      }
    },
    promptLab: {
      title: 'Maabara ya vidokezo',
      description: 'Tafuta, vinjari kwa mada, au hifadhi vidokezo vyako.',
      searchPlaceholder: 'Tafuta vidokezo',
      saved: 'Vidokezo vilivyohifadhiwa',
      savedEmpty: 'Bado hakuna vidokezo vilivyohifadhiwa',
      topicsTitle: 'Mada',
      showLess: 'Onyesha kidogo',
      showMore: 'Onyesha zaidi',
      filterAll: 'Zote',
      filterCore: 'OpenAmer',
      filterOwn: 'Vyangu',
      empty: 'Hakuna kidokezo kinacholingana',
      emptyHint: 'Chagua mada nyingine au futa utafutaji.',
      newPrompt: 'Kidokezo kipya',
      newPromptTitle: 'Kichwa',
      newPromptBody: 'Maandishi ya kidokezo yenye [nafasi za kujaza]',
      savePrompt: 'Hifadhi kidokezo',
      cancelPrompt: 'Ghairi',
      bookmark: 'Weka alamisho kwenye kidokezo',
      unsavePrompt: 'Ondoa alamisho',
      removePrompt: 'Futa kidokezo',
      suggestedByCore: 'Kilipendekezwa na OpenAmer',
      createdByYou: 'Kiliundwa na wewe',
      insertHint: 'kwenye kidokezo hukiingiza kwenye sehemu ya kuandika',
      topics: {
        analyze: 'Changanua',
        ask: 'Uliza',
        assist: 'Saidia',
        followUp: 'Fuatilia',
        code: 'Msimbo',
        create: 'Unda',
        edit: 'Hariri',
        learn: 'Jifunze',
        optimize: 'Boresha',
        personalize: 'Binafsisha',
        prepare: 'Andaa',
        troubleshoot: 'Tatua matatizo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Linganisha uchambuzi unaosaidiwa na AI na uchambuzi wa mikono kwa [purpose]: nguvu, mapengo, na ni mbinu gani inashinda kwa kesi gani.',
          title: 'Linganisha AI na uchambuzi wa mikono'
        },
        'compare-options': {
          body: 'Orodhesha faida na hasara za [Option A] na [Option B] kwa [project] kwa vigezo sawa, kisha pendekeza moja ukiwa na sababu.',
          title: 'Pima chaguo A na B'
        },
        'compare-history': {
          body: 'Linganisha jinsi [projects or approaches] zilivyofanya kazi katika [time range] na toa masomo ambayo bado yanatumika.',
          title: 'Linganisha utendaji wa awali'
        },
        'summarize-differences': {
          body: 'Fupisha tofauti kuu kati ya [tool 1] na [tool 2] kwa [use case] katika jedwali: uwezo, gharama, juhudi, hatari.',
          title: 'Fupisha tofauti za zana'
        },
        'root-cause': {
          body: 'Chambua [symptom] na tenganisha chanzo kikuu na athari ya pembeni. Kwa kila dhana, taja ukaguzi ambao ungeikanusha.',
          title: 'Tenganisha sababu na dalili'
        },
        'measure-claim': {
          body: 'Dai langu ni [claim]. Bainisha kipimo halisi ambacho kingethibitisha au kukanusha, kisha uendeshe jaribio hilo na uripoti nambari.',
          title: 'Geuza dai kuwa kipimo'
        },
        'clarify-scope': {
          body: 'Kabla ya kutekeleza [task], niulize maswali matano ambayo majibu yake yangebadilisha zaidi muundo.',
          title: 'Fafanua kabla ya kujenga'
        },
        'challenge-assumptions': {
          body: 'Orodhesha kila hojaanisi ambayo mpango huu unafanya kuhusu [area]. Onyesha ni ipi zilizothibitishwa na ni ipi zinazokadiriwa.',
          title: 'Onyesha hojaanisi zilizofichwa'
        },
        'whats-missing': {
          body: 'Ni nini hasijaji hapa ili kuitwa [goal] imekamilika? Taja mapengo ya ushahidi, majaribio, nyaraka na usimamizi wa makosa kando.',
          title: 'Ni nini bado hasijaji'
        },
        'decision-record': {
          body: 'Andika kumbukumbu fupi ya uamuzi kwa [decision]: muktadha, chaguzi zilizotathminiwa, uamuzi, matokeo, na kitu ambacho kingebeta.',
          title: 'Andika kumbukumbu ya uamuzi'
        },
        'second-opinion': {
          body: 'Jifanya kama mw-reviewer wa mashaka wa [plan or code]. Ungeweka pesa wapi itakatika kwanza, na nini kingeche kuliko nini?',
          title: 'Pata maoni ya pili'
        },
        'plan-my-day': {
          body: 'Panga kazi zilizo wazi katika mradi huu kwa athari, na chagua vitu vitatu vinavyopaswa kufanya leo, pamoja na sababu ya kila kimoja.',
          title: 'Panga siku yangu'
        },
        'summarize-thread': {
          body: 'Muhtasari mazungumzo haya: maamuzi yaliyofanywa, maswali yaliyo wazi, na yanayotokea sasa. Iwe chini ya maneno 150.',
          title: 'Muhtasari mada hii'
        },
        'draft-reply': {
          body: 'Andika majibu ya [message] kwa sauti yangu: fupi, ya ukweli, bila maneno ya kucheleza. Taja kitu kimoja ambacho bado ninahitaji kutoka kwao.',
          title: 'Andika majibu'
        },
        checklist: {
          body: 'Badilisha [goal] kuwa orodha ya vitu iliyopangwa, yenye hatua ya uthibitishaji kwa kila kipengee, ili hakuna kitu kiweze kuwekewa alama ya kumalika bila ushahidi.',
          title: 'Badilisha hii kuwa orodha ya vitu'
        },
        'meeting-notes': {
          body: 'Badilisha maelezo haya kuwa vitu vya kazi yenye mmiliki na hatua inayofuata, kisha orodhesha yaliyo bado hayajatathminiwa.',
          title: 'Maelezo kuwa vitu vya kazi'
        },
        'resume-work': {
          body: 'Soma hali ya sasa ya mradi huu na niambie hasa tulipo simama, ni nini kilichothibitishwa, na hatua moja inayofuata.',
          title: 'Endelea tulipo simama'
        },
        'find-open-todos': {
          body: 'Tafuta katika mradi huu TODO, FIXME na njia za msimbo hazijikamilika, kisha zipange kwa hatari ikiwa zitaachwa.',
          title: 'Tafuta kazi zilizobaki'
        },
        'recap-session': {
          body: 'Muhtasari wa seshi iliyopita kuhusu [topic]: kilichobadilika kwenye diski, kilichodaiwa tu, na kitu gani bado kinahitaji uthibitisho.',
          title: 'Muhtasari wa seshi iliyopita'
        },
        'catch-up-changes': {
          body: 'Onyesha ni nini kilichobadilika katika repo hii tangu [date or commit], na utengeue mabadiliko ya tabia na mabadiliko ya muundo na ya mtindo wa maandishi.',
          title: 'Fuatilia mabadiliko'
        },
        'restore-context': {
          body: 'Jenga upya muktadha wangu kwa [task] kutoka repo na maelezo: inafanya nini, inajaribiwa vipi, na wapi inashindwa kwa kawaida.',
          title: 'Rejesha muktadha wangu'
        },
        'code-review': {
          body: 'Pitia mabadiliko ya sasa kwa matatizo ya kurudi nyuma, hali za kipekee zilizoondolewa na majaribio yaliyokosekana. Ripoti matokeo kwa ukali, ukionyesha faili na mstari.',
          title: 'Ukaguzi wa msimbo'
        },
        'implementation-plan': {
          body: 'Andika mpango mfupi wa utekelezaji kabla ya kubadilisha msimbo: faili, mpangilio wa mabadiliko, hatari, na jinsi kila hatua inavyothibitishwa.',
          title: 'Mpango wa utekelezaji'
        },
        'explain-this': {
          body: 'Eleza jinsi hii inavyofanya kazi na nionyeshe faili muhimu: kuingia, mtiririko wa data, na sehemu isiyo wazi.',
          title: 'Eleza msimbo huu'
        },
        'write-tests': {
          body: 'Andika majaribio ambayo mabadiliko haya yamekosekana, pamoja na moja inayofeli kabla ya marekebisho. Yendeshe na onyesha matokeo.',
          title: 'Andika majaribio yaliyokosekana'
        },
        'find-bug': {
          body: 'Tafuta kwa nini [symptom] hutokea. Fanya dhana moja kwa wakati mmoja, ithibitisha au ikabidhi kwa kipimo, kisha tu badilisha msimbo.',
          title: 'Tafuta hitilafu'
        },
        'tighten-diff': {
          body: 'Punguza mabadiliko haya hadi diff ndogo zaidi inayotatua tatizo. Orodhesha unachopenda kuacha nini na kwa nini.',
          title: 'Weka diff ndogo'
        },
        'scaffold-feature': {
          body: 'Jenga [feature] kuanzia mwishi hadi mwisho: modeli ya data, kuingia, majaribio na nyaraka. Taja kila faili unayounda.',
          title: 'Jenga kipengele'
        },
        'write-readme': {
          body: 'Andika README ya mradi huu: unafanya nini, jinsi ya kuendesha, jinsi ya kuthibitisha inavyofanya kazi, na mipaka inayojulikana.',
          title: 'Andika README'
        },
        'api-endpoint': {
          body: 'Ongeza endpoint kwa [resource]: njia, uthibitishaji, hali za hitilafu na jaribio kwa kila hali. Fuata mifumo iliyopo.',
          title: 'Ongeza endpoint'
        },
        'ui-component': {
          body: 'Jenga [component] kwa kutumia vipengele vilivyopo: hali za kupakia, tupu, hitilafu na kamili, pamoja na ufikiaji wa klawiatura.',
          title: 'Jenga kipengele cha UI'
        },
        'sample-data': {
          body: 'Tengeneza data ya sampuli inayoaminika kwa [entity]: safi 20 zinazonyesha hali za kipekee ambazo UI lazima ishikilie.',
          title: 'Tengeneza data ya sampuli'
        },
        'rename-across': {
          body: 'Badilisha jina [old name] kuwa [new name] kila mahali inapotumika, ikiwa ni pamoja na majaribio, hati na mipangilio. Onyesha orodha kabla ya kuhariri.',
          title: 'Badilisha majina kwenye msimbo wote'
        },
        'extract-function': {
          body: 'Toa [block] uwe kitendakazi chenye jina na jaribio. Weka tabia isibadilike na eleza kwa nini jina linafaa.',
          title: 'Toa kitendakazi'
        },
        'migrate-api': {
          body: 'Hamisha [call site] hadi [new API]. Orodhesha kila tofauti ya tabia na uipe kila moja jaribio.',
          title: 'Hamisha kwenda API mpya'
        },
        'update-deps': {
          body: 'Sasisha [dependency] hadi toleo jipya linaloendana, endesha ukaguzi, na ripoti kilichovunjika na diff iliyokirekebisha.',
          title: 'Sasisha vitegemezi'
        },
        'format-pass': {
          body: 'Endesha kifomati kwenye [path] kama commit tofauti ili mabadiliko halisi yajayo yawe rahisi kusoma. Thibitisha kuwa diff ni ya uumbizaji tu.',
          title: 'Pitio la kifomati pekee'
        },
        'tour-codebase': {
          body: 'Nipe mwongozo wa kusoma msimbo huu: faili tano zinazoeleza zaidi yake, kwa mpangilio sahihi, kila moja na sentensi moja.',
          title: 'Pitia msimbo'
        },
        'teach-concept': {
          body: 'Nifundishe [concept] kuanzia kile ninachokijua kuhusu [related thing], na mfano mmoja uliotatuliwa na mtego mmoja.',
          title: 'Nifundishe dhana'
        },
        'trace-dataflow': {
          body: 'Fuatilia [value] kuanzia inapoingia kwenye mfumo hadi inapohifadhiwa na kuonyeshwa. Taja kila hatua kwa faili na kitendakazi.',
          title: 'Fuatilia mtiririko wa data'
        },
        'quiz-me': {
          body: 'Nihoji kuhusu [topic] kwa maswali matano yanayozidi kuwa magumu, kisha eleza yale ninayokosa.',
          title: 'Nihoji'
        },
        'reading-list': {
          body: 'Nipe orodha fupi ya kusoma kuhusu [topic]: vyanzo vya msingi kwanza, kwa kila kimoja inajibu nini na haijibu nini.',
          title: 'Andaa orodha ya kusoma'
        },
        'profile-hotpath': {
          body: 'Pima [path or function] na taja gharama tatu za juu kwa namba. Usibadilishe chochote hadi kipimo kirudiwe.',
          title: 'Pima njia moto'
        },
        'reduce-tokens': {
          body: 'Punguza gharama ya tokeni ya [prompt or request] kwa nusu bila kupoteza sehemu zinazobadilisha jibu. Onyesha kabla na baada.',
          title: 'Punguza gharama ya tokeni'
        },
        'cache-plan': {
          body: 'Buni akiba kwa [call]: ufunguo, ubatilishaji, hatari ya uchakavu na jaribio linalothibitisha kuwa usomaji wa kizamani hauwezi kutokea.',
          title: 'Ongeza kache'
        },
        'query-tuning': {
          body: 'Fanya [query] iwe haraka na onyesha mpango kabla ya na baada ya. Kama mpango haubadiliki, sema hivyo na usimame.',
          title: 'Sasisha swali'
        },
        'bundle-size': {
          body: 'Eleza kilichosababisha [bundle] kukua kwa [size] na kiondoe bila kubadilisha tabia. Onyesha uthibitisho wa tofauti ya ukubwa.',
          title: 'Punguza ukubwa wa bundle'
        },
        'set-tone': {
          body: 'Kuanzia sasa jibu kwa [tone, kwa mfano, mkali na fupi]. Weka msimbo na majukumu kwa Kiingereza.',
          title: 'Weka toni'
        },
        'set-format': {
          body: 'Jibu kwa kutoa kwanza, kisha hakuna zaidi ya mistari mitatu ya kusaidia. Hakuna utangulizi, hakuna muhtasari mwishoni.',
          title: 'Weka muundo wa jibu'
        },
        'define-boundaries': {
          body: 'Kumbuka sheria hizi za mradi huu: kila wakati [fanya hivi], kamwe [fanya hivyo]. Zitumie bila kuuliza tena.',
          title: 'Fafanua unapaswa kufanya na usipafanye'
        },
        'remember-context': {
          body: 'Hifadhi hili kama muktadha wa kudumu: [fact]. Tumia katika vipindi vya baadaye bila kuuliza.',
          title: 'Kumbuka muktadha huu'
        },
        'explain-my-style': {
          body: 'Soma ujumbe wangu wa mwisho na ueleze mtindo wangu wa kazi kwa pointi tano, kisha niambie unapaswa kubadilisha nini ili kukaa mtindo wake.',
          title: 'Soma mtindo wangu'
        },
        'release-checklist': {
          body: 'Andika orodha ya ukaguzi wa kutolewa kwa [version]: nini kilivyothibitishwa, nini kinachotolewa, nini kinachotangazwa, na kituo cha kurudi nyuma.',
          title: 'Orodha ya ukaguzi wa kutolewa'
        },
        'migration-plan': {
          body: 'Andika mpango wa uhamisho kwa [change]: mpangilio wa hatua, nini kinachoweza kuendeshwa mara mbili kwa usalama, na jinsi ya kuthibitisha kila hatua.',
          title: 'Mpango wa uhamisho'
        },
        'test-plan': {
          body: 'Andika mpango wa majaribio kwa [feature]: kesi zinazohusu, kila moja testi moja, na niupi ungeandika kwanza.',
          title: 'Mpango wa majaribio'
        },
        'risk-register': {
          body: 'Orodhesha hatari za [plan] pamoja na uwezekano, athari na ishara ya mapema rahisi zaidi kwa kila moja.',
          title: 'Kumbukumbu ya hatari'
        },
        'rollback-plan': {
          body: 'Andika mpango wa kurudi nyuma kwa [change]: hatua sahihi za kurudi, data gani lazima zihifadhiwe, na jinsi ya kuthibitisha kuwa kurudi nyuma kulifanya kazi.',
          title: 'Mpango wa kurudi nyuma'
        },
        'debug-repro': {
          body: 'Tengeneza mfano mdogo zaidi wa [bug] na uonyeshe ukishindwa. Usirekebishe kabla mfano wa hitilafu haujaaminika.',
          title: 'Tengeneza mfano wa hitilafu'
        },
        'read-stacktrace': {
          body: 'Soma ufuatiliaji huu wa rafu, taja fremu ya kwanza iliyo yetu, na sema msimbo ulikuwa katika hali gani wakati huo.',
          title: 'Soma ufuatiliaji wa rafu'
        },
        'flaky-test': {
          body: 'Gundua kwa nini [test] haitabiriki: ni muda, hali inayoshirikiwa au mazingira? Ripoti ushahidi, kisha rekebisha sababu.',
          title: 'Dhibiti jaribio lisilothabiti'
        },
        'env-diff': {
          body: 'Linganisha mazingira ambapo [thing] hufanya kazi na ambapo hushindwa: matoleo, njia, vigeu vya mazingira, ruhusa.',
          title: 'Linganisha mazingira'
        },
        'recover-state': {
          body: 'Hali hii imeharibika: [symptom]. Tambua kilicho bado kizima, fanya nakala rudufu, kisha rekebisha kwa hatua moja inayoweza kuthibitishwa kwa wakati mmoja.',
          title: 'Rejesha hali iliyoharibika'
        }
      }
    }
  },
  statusStack: {
    agents: 'Mawakala',
    background: count => `${count} Mandharinyuma`,
    subagents: count => `${count} Wakala mdogo${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Kazi ${done}/${total}`,
    running: 'Inaendesha',
    stop: 'Simamisha',
    dismiss: 'Ondoa',
    exit: code => `toka ${code}`,
    coding: {
      title: 'Mti wa kazi',
      noBranch: 'Hakuna tawi',
      detached: 'imejitenga',
      clean: 'Safisha',
      changed: count => `${count} zimebadilika`,
      ahead: count => `${count} mbele`,
      behind: count => `${count} nyuma`,
      review: 'Kagua',
      close: 'Funga',
      openChanges: 'Fungua mabadiliko',
      openFile: 'Fungua faili',
      stage: 'Weka',
      unstage: 'Ondoa kwenye hatua',
      stageAll: 'Weka zote kwenye hatua',
      viewAsTree: 'Tazama kama mti',
      viewAsList: 'Tazama kama orodha',
      revert: 'Rejesha',
      revertAll: 'Rejesha zote',
      revertConfirm:
        'Utupilie mbali mabadiliko ya faili hii na kuirejesha kwenye hali iliyohifadhiwa? Hatua hii haiwezi kutenduliwa.',
      revertAllConfirm:
        'Utupilie mbali mabadiliko yote na kurejesha faili kwenye hali iliyohifadhiwa? Hatua hii haiwezi kutenduliwa.',
      staged: 'Zimewekwa kwenye hatua',
      noChanges: 'Hakuna mabadiliko',
      notRepo: 'Hii si hazina ya git',
      noDiff: 'Hakuna tofauti ya kuonyesha',
      scopeUncommitted: 'Haijafanyiwa commit',
      scopeBranch: 'Tawi',
      scopeLastTurn: 'Zamu ya mwisho',
      commit: 'Fanya commit',
      commitAndPush: 'Fanya commit na push',
      commitPlaceholder: 'Ujumbe (⌘↵ kufanya commit)',
      generateCommitMessage: 'Tengeneza ujumbe wa commit',
      stopGenerating: 'Acha kutengeneza',
      createPr: 'Unda PR',
      openPr: 'Fungua PR',
      ghMissing: 'Sakinisha GitHub CLI (gh) na uingie ili kufungua PR',
      agentShip: 'Omba OpenAmer afungue PR',
      agentShipPrompt:
        'Kagua mabadiliko ya sasa, yafanye commit na ujumbe wazi wa conventional-commit, sukuma tawi, na ufungue pull request.',
      newBranch: 'Tawi jipya',
      branchOffFrom: base => `Tawi jipya kutoka ${base}`,
      switchTo: branch => `Badilisha hadi ${branch}`,
      switchFailed: branch => `Imeshindwa kubadilisha hadi ${branch}`,
      worktrees: 'Miti ya kazi'
    }
  },
  updates: {
    stages: {
      idle: 'Inajiandaa…',
      prepare: 'Inajiandaa…',
      fetch: 'Inapakua…',
      pull: 'Karibu kumaliza…',
      pydeps: 'Inamalizia…',
      update: 'Inasasisha OpenAmer…',
      rebuild: 'Inajenga upya programu ya kompyuta…',
      restart: 'Inaanzisha upya OpenAmer…',
      done: 'Sasisho limekamilika',
      manual: 'Sasisha kutoka terminal yako',
      guiSkew: 'Sasisha programu ya kompyuta',
      error: 'Sasisho limesitishwa'
    },
    checking: 'Inatafuta masasisho…',
    checkFailedTitle: 'Imeshindwa kuangalia masasisho',
    tryAgain: 'Jaribu tena',
    notAvailableTitle: 'Sasisho halipatikani',
    unsupportedMessage: 'Toleo hili la OpenAmer haliwezi kujisasisha kutoka ndani ya programu.',
    connectionRetry: 'Angalia muunganisho wako na ujaribu tena.',
    latestBody: 'Unatumia toleo la hivi punde.',
    latestBodyBackend: 'Seva ya nyuma inatumia toleo la hivi punde.',
    allSetTitle: 'Uko tayari.',
    availableTitle: 'Sasisho jipya linapatikana.',
    availableBody: 'Toleo jipya la OpenAmer liko tayari kusakinishwa.',
    availableTitleBackend: 'Sasisho la seva ya nyuma linapatikana.',
    availableBodyBackend: 'Toleo jipya zaidi la seva ya nyuma ya OpenAmer iliyounganishwa liko tayari kusakinishwa.',
    availableBodyNoChangelog:
      'Toleo jipya zaidi liko tayari. Maelezo ya toleo hayapatikani kwa aina hii ya usakinishaji.',
    updateNow: 'Sasisha sasa',
    maybeLater: 'Labda baadaye',
    moreChanges: count => `+ ${count} mabadiliko zaidi${count === 1 ? '' : 's'} yamejumuishwa.`,
    manualTitle: 'Sasisha kutoka kwenye terminali yako',
    manualBody:
      'Uliweka OpenAmer kupitia mstari wa amri (command line), hivyo sasisho pia hufanyika huko. Nakili hii kwenye terminal yako:',
    manualPickedUp: 'OpenAmer itapakia toleo jipya wakati utakapozindua tena.',
    guiSkewTitle: 'Sasisha programu ya desktop',
    guiSkewBody:
      'Backend imesasishwa, lakini kifurushi hiki cha programu ya desktop hakikubadilishwa. Sasisha au weka upya programu ya desktop ya OpenAmer (AppImage / .deb / .rpm yako) ili ziendane.',
    copy: 'Nakili',
    copied: 'Imenakiliwa',
    done: 'Imekamilika',
    applyingBody:
      'Kisasishaji cha OpenAmer hufanya kazi katika dirisha lake na kufungua OpenAmer kiotomatiki baada ya kukamilika. Tafadhali usifungue OpenAmer mwenyewe wakati inasasishwa.',
    applyingBodyBackend:
      'Backend ya mbali inatumia sasisho na itaanza upya. OpenAmer itaunganishwa kiotomatiki itakaporudi.',
    applyingClose: 'Dirisha hili litafungwa wakati sasisho likiendelea, kisha OpenAmer itajifungua yenyewe.',
    errorTitle: 'Sasisho halikukamilika',
    errorBody: 'Usijali — hakuna kitu kilichopotea. Unaweza kujaribu tena sasa.',
    notNow: 'Sio sasa',
    applyStatus: {
      preparing: 'Inasasisha backend…',
      pulling: 'Backend inasasishwa…',
      restarting: 'Backend inaanza upya ili kupakia sasisho…',
      notAvailable: 'Sasisho halipatikani kwa backend hii.',
      failed: 'Sasisho la backend limefeli.',
      noReturn: 'Backend haijarudi mtandaoni. Sasisho huenda halijakamilika — kagua host ya backend.'
    },
    appErrors: {
      updateLocked:
        'Sasisho limebatilishwa: dirisha jingine la OpenAmer au terminal inayokimbiza openamer imezuia usakinishaji huu. Ifunge na ujaribu tena.',
      updateFailed: 'Sasisho halikukamilika. Usijali — hakuna kitu kilichopotea. Unaweza kujaribu tena sasa.'
    }
  },
  install: {
    stageStates: {
      pending: 'Inasubiri',
      running: 'Inasakinisha',
      succeeded: 'Imekamilika',
      skipped: 'Imerukwa',
      failed: 'Imefeli'
    },
    oneTimeTitle: 'OpenAmer inahitaji usakinishaji wa mara moja',
    unsupportedDesc: platform =>
      `Usakinishaji wa kiotomatiki wa uzinduo wa kwanza haupatikani kwenye ${platform} bado. Fungua Terminal na ukimbize amri hapa chini, kisha uzindue tena programu hii. Uzinduo wa baadaye utaruka hatua hii.`,
    installCommand: 'Amri ya usakinishaji',
    copyCommand: 'Nakili amri',
    viewDocs: 'Angalia nyaraka za usakinishaji',
    installTo: 'Itasakiniwa kwenye',
    retryAfterRun: 'Nimeikimbiza -- jaribu tena',
    setupChoiceTitle: 'Sanidi OpenAmer Desktop',
    setupChoiceDesc:
      'Unganisha programu hii kwenye gateway ya OpenAmer ambayo tayari unaiendesha, au sakinisha OpenAmer ndani ya kompyuta hii.',
    connectExistingTitle: 'Unganisha kwenye OpenAmer iliyopo',
    connectExistingShort: 'Unganisha iliyopo',
    connectExistingDesc:
      'Tumia backend ya mbali yenye token ya kikao au kuingia kupitia kivinjari. Hakuna usakinishaji wa ndani utakaanza.',
    installLocalTitle: 'Sakinisha OpenAmer ndani',
    installLocalDesc: 'Pakua OpenAmer, tengeneza mazingira yake ya Python, na uendeshe backend kwenye kompyuta hii.',
    localStartUnavailable: 'Usakinishaji wa ndani haukuweza kuanza. Anzisha upya OpenAmer Desktop na ujaribu tena.',
    remoteSetupTitle: 'Unganisha kwenye OpenAmer iliyopo',
    remoteSetupDesc:
      'Ingiza URL ya gateway yako. OpenAmer Desktop itatambua ikiwa inahitaji token au kuingia kupitia kivinjari.',
    remoteUrlTitle: 'URL ya Gateway',
    remoteUrlDesc: 'Tumia URL ya msingi ya gateway ya OpenAmer, ikijumuisha https:// ikiwa ni ya mbali.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Inatambua uthibitishaji wa gateway...',
    probeError: 'Hakuweza kufikia gateway hiyo ya OpenAmer.',
    identityProvider: 'mtoa huduma wako wa utambulisho',
    authTitle: 'Uthibitishaji',
    authNeedsOauth: provider => `Ingia kwa ${provider} kabla ya kujaribu gateway hii.`,
    authSignedIn: 'Kuingia kupitia kivinjari kumekamilika.',
    connected: 'Imeunganishwa',
    signIn: 'Ingia',
    signInWith: provider => `Ingia kwa ${provider}`,
    enterUrlFirst: 'Ingiza URL ya gateway kwanza.',
    signInIncomplete: 'Dirisha la kuingia limefungwa kabla ya uthibitishaji kukamilika.',
    tokenTitle: 'Token ya kikao',
    tokenDesc: 'Nakili token ya kikao kutoka kwenye faili la .env la gateway ya mbali.',
    pasteSessionToken: 'Nakili token ya kikao',
    incompleteSignInTest: 'Ingia kabla ya kujaribu gateway hii inayolindwa na OAuth.',
    incompleteTokenTest: 'Ingiza token ya kikao kabla ya kujaribu gateway hii.',
    testConnection: 'Jaribu muunganisho',
    testSucceeded: (baseUrl, version) => `Imeunganishwa na ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Tumia na unganisha tena',
    backToSetup: 'Rudi',
    failedTitle: 'Usakinishaji umeshindikana',
    settingUpTitle: 'Inasanidi OpenAmer Agent',
    finishingTitle: 'Inakamilisha',
    failedDesc:
      'Hatua moja ya usakinishaji imeshindikana. Kwenye Windows, hili linaweza kutokea ikiwa nakala nyingine ya OpenAmer CLI au ya desktop inaendelea kufanya kazi. Simamisha nakala zozote za OpenAmer zinazoendelea, kisha ujaribu tena. Angalia maelezo hapa chini au logi ya desktop kwa rekodi kamili.',
    activeDesc:
      'Huu ni usanidi wa mara moja. Kisakinishi cha OpenAmer kinapakua vitegemezi na kusanidi mashine yako. Uzinduzi unaofuata utaruka hatua hii.',
    progress: (completed, total) => `Hatua ${completed} kati ya ${total} zimekamilika`,
    currentStage: stage => ` -- sasa: ${stage}`,
    fetchingManifest: 'Inapakua faili ya maelezo ya kisakinishi...',
    error: 'Hitilafu',
    hideOutput: 'Ficha matokeo ya kisakinishi',
    showOutput: 'Onyesha matokeo ya kisakinishi',
    lines: count => `${count} mstari${count === 1 ? '' : 's'}`,
    noOutput: 'Hakuna matokeo bado.',
    cancelling: 'Inaghairi...',
    cancelInstall: 'Ghairi usakinishaji',
    transcriptSaved: 'Nakala kamili imehifadhiwa kwenye',
    copiedOutput: 'Imenakiliwa!',
    copyOutput: 'Nakili matokeo',
    reloadRetry: 'Pakia upya na ujaribu tena'
  },
  onboarding: {
    headerTitle: 'Tukusanidi na OpenAmer Agent',
    headerDesc: 'Unganisha mtoa huduma wa modeli ili kuanza kuzungumza. Chaguo nyingi zinahitaji mbofyo mmoja.',
    preparingInstall:
      'OpenAmer inakamilisha usakinishaji. Hii kwa kawaida huchukua chini ya dakika moja kwenye mbio za kwanza.',
    starting: 'Inaanzisha OpenAmer…',
    lookingUpProviders: 'Inatafuta watoa huduma...',
    collapse: 'Kunja',
    otherProviders: 'Watoa huduma wengine',
    haveApiKey: 'Nina ufunguo wa API',
    chooseLater: 'Nitachagua mtoa huduma baadaye',
    recommended: 'Inapendekezwa',
    connected: 'Imeunganishwa',
    featuredPitch: 'Usajili mmoja, modeli 300+ za kiwango cha juu — njia inayopendekezwa ya kuendesha OpenAmer',
    fireworksPitch: 'API ya modeli moja kwa moja — modeli za kiwango cha juu zinazohifadhiwa na Fireworks',
    openRouterPitch: 'Ufunguo mmoja, mamia ya modeli — chaguo-msingi thabiti',
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modeli moja kwa moja',
        description: 'Ufikiaji wa moja kwa moja kwa modeli zinazohifadhiwa na Fireworks AI.'
      },
      openrouter: {
        short: 'ufunguo mmoja, modeli nyingi',
        description: 'Inahifadhi mamia ya modeli chini ya ufunguo mmoja. Chaguo-msingi kizuri kwa usakinishaji mpya.'
      },
      openai: {
        short: 'Modeli za daraja la GPT',
        description: 'Ufikiaji wa moja kwa moja kwa modeli za OpenAI.'
      },
      gemini: {
        short: 'Modeli za Gemini',
        description: 'Ufikiaji wa moja kwa moja wa modeli za Google Gemini.'
      },
      xai: {
        short: 'Modeli za Grok',
        description: 'Ufikiaji wa moja kwa moja wa modeli za xAI Grok.'
      },
      local: {
        short: 'inayojiendesha',
        description:
          'Elekeza OpenAmer kwenye kituo cha ndani au kinachojiendesha kinachooana na OpenAI (vLLM, llama.cpp, Ollama, n.k).'
      }
    },
    backToSignIn: 'Rudi kwenye kuingia',
    getKey: 'Pata ufunguo',
    replaceCurrent: 'Badilisha thamani ya sasa',
    pasteApiKey: 'Bandika ufunguo wa API',
    localApiKeyPlaceholder: 'Ufunguo wa API (si lazima — ikiwa tu kituo chako kinahitaji)',
    couldNotSave: 'Imeshindwa kuhifadhi kitambulisho.',
    connecting: 'Inaunganisha',
    update: 'Sasisha',
    flowSubtitles: {
      pkce: 'Inafungua kivinjari chako ili kuingia, kisha inapita hapa',
      device_code: 'Inafungua ukurasa wa uthibitishaji katika kivinjari chako — OpenAmer inakuunganisha kiotomatiki',
      external: 'Ingia mara moja katika terminal yako, kisha rudi kwenye mazungumzo'
    },
    startingSignIn: provider => `Inaanza kuingia kwa ajili ya ${provider}...`,
    verifyingCode: provider => `Inathibitisha msimbo wako na ${provider}...`,
    connectedProvider: provider => `${provider} imeunganishwa`,
    connectedPicking: provider => `${provider} imeunganishwa. Inachagua modeli chaguo-msingi...`,
    signInFailed: 'Uingiliaji umeshindwa. Jaribu tena.',
    pickDifferentProvider: 'Chagua muamili tofauti',
    signInWith: provider => `Ingia na ${provider}`,
    openedBrowser: provider => `Tuliifungua ${provider} katika kivinjari chako.`,
    authorizeThere: 'Thibitisha OpenAmer hapo.',
    copyAuthCode: 'Nakili msimbo wa uthibitisho na uweke hapa chini.',
    pasteAuthCode: 'Weka msimbo wa uthibitisho',
    reopenAuthPage: 'Fungua tena ukurasa wa uthibitisho',
    autoBrowser: provider =>
      `Tuliifungua ${provider} katika kivinjari chako. Thibitisha OpenAmer hapo na utakuwa umeunganishwa kiotomatiki — hakuna kitu cha nakili au kuweka.`,
    reopenSignInPage: 'Fungua tena ukurasa wa kuingia',
    waitingAuthorize: 'Inasubiri unathibitisha...',
    externalPending: provider =>
      `${provider} huingia kupitia CLI yake mwenyewe. Endesha amri hii kwenye terminal, kisha rudi na uchague "Nimeingia":`,
    signedIn: 'Nimeingia',
    deviceCodeOpened: provider => `Tuliifungua ${provider} katika kivinjari chako. Ingiza msimbo huu hapo:`,
    reopenVerification: 'Fungua tena ukurasa wa uthibitishaji',
    copy: 'Nakili',
    defaultModel: 'Mfumo wa msingi',
    freeTier: 'Kiwango cha Bilali',
    pro: 'Ya kipekee',
    free: 'Bilali',
    price: (input, output) => `${input} ndani / ${output} nje kwa Mtok`,
    change: 'Badilisha',
    startChatting: 'Kwanza',
    docs: provider => `Nyaraka za ${provider}`
  },
  modelPicker: {
    title: 'Badilisha model',
    current: 'Sasa:',
    unknown: '(hamjui)',
    search: 'Futa wateja na model...',
    noModels: 'Modeli hazitakavyofuata.',
    addProvider: 'Pata wateja',
    loadFailed: 'Hali hainaweza kuunda modeli.',
    noAuthenticatedProviders: 'Wateja hazina uamuzi.',
    pro: 'Ya kipekee',
    proNeedsSubscription: 'Modeli ya Pro zinahitaji subscripti ya OpenAmer ya kipekee.',
    free: 'Bilali',
    freeTier: 'Kiwango cha Bilali',
    priceTitle: 'Tofauti ya fedha ya tokseni kila million.',
    wasPrice: 'likuwa'
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Pata modeli.',
    noAuthenticatedProviders: 'Wateja hazina uamuzi.',
    addProvider: 'Pata wateja…'
  },
  shell: {
    windowControls: 'Matengenezo ya window.',
    paneControls: 'Matengenezo ya pane.',
    appControls: 'Matengenezo ya app.',
    modelMenu: {
      search: 'Pata modeli.',
      noModels: 'Modeli hazitakavyofuata',
      editModels: 'Badilisha Modeli…',
      refreshModels: 'Ubahariri Modeli.',
      fast: 'Haraka'
    },
    modelOptions: {
      noOptions: 'Haina chaguo hii modeli.',
      options: 'Chaguo.',
      thinking: 'Kuamua.',
      fast: 'Haraka.',
      effort: 'Utawala.',
      minimal: 'Kidogo.',
      low: 'Chini.',
      medium: 'Mlinganyo.',
      high: 'Juu.',
      xhigh: 'Juu sana',
      max: 'Upeo',
      ultra: 'Kupita Upeo',
      updateFailed: 'Sasisho la chaguo la modeli limekosa',
      fastFailed: 'Sasisho la hali ya haraka limekosa'
    },
    gatewayMenu: {
      gateway: 'Lango',
      connected: 'Imeunganishwa',
      connecting: 'Inounganisha',
      offline: 'Nje ya mtandao',
      inferenceReady: 'Utoaji tayari',
      inferenceNotReady: 'Utoaji hauko tayari',
      checkingInference: 'Inakagua utoaji',
      disconnected: 'Imevunjika',
      openSystem: 'Fungua paneli ya mfumo',
      connection: label => `Muunganisho: ${label}`,
      recentActivity: 'Shughuli za hivi karibuni',
      viewAllLogs: 'Tazama rekodi zote →',
      messagingPlatforms: 'Majukwaa ya ujumbe'
    },
    approvalMode: {
      title: 'Njia ya idhini',
      ariaLabel: mode => `Njia ya idhini: ${mode}`,
      manual: 'Kwa mkono',
      manualDescription: 'Uliza kabla ya vitendo vinavyohitaji idhini',
      smart: 'Mahiri',
      smartDescription: 'Tathmini vitendo kiotomatiki na uliza wakati unahitajika',
      off: 'Zima',
      offDescription: 'Tumia bila maombi ya idhini'
    },
    statusbar: {
      unknown: 'hayajulikana',
      restart: 'anzisha tena',
      update: 'sasa',
      updateInProgress: 'Sasisho inakamilika',
      commitsBehind: (count, branch) => `${count} commiti${count === 1 ? '' : 's'} nyuma ya ${branch}`,
      desktopVersion: version => `OpenAmer Desktopi v${version}`,
      backendVersion: version => `Mfumo wa nyuma v${version}`,
      clientLabel: version => `mteja v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Uzoefu: ${host}`,
      connectionCloud: host => `Wingu: ${host}`,
      connectionCloudTooltip: host => `Imeunganishwa na Wingu la OpenAmer katika ${host} · bonyeza ili kusimamia`,
      connectionSshTooltip: host => `Imeunganishwa kupitia SSH kwa ${host} · bonyeza ili kusimamia`,
      connectionRemoteTooltip: host => `Imeunganishwa kwa backend ya mbali ${host} · bonyeza ili kusimamia`,
      backendLabel: version => `Mfumo wa nyuma v${version}`,
      commit: sha => `commiti ${sha}`,
      branch: branch => `tawi ${branch}`,
      closeCommandCenter: 'Funga Kituo cha Amri',
      openCommandCenter: 'Fungua Kituo cha Amri',
      showTerminal: 'Onyesha terminal',
      hideTerminal: 'Ficha terminal',
      gateway: 'Lango',
      gatewayReady: 'tayari',
      gatewayNeedsSetup: 'inahitaji usanidi',
      gatewayChecking: 'inakagua',
      gatewayConnecting: 'inaunganisha',
      gatewayOffline: 'nje ya mtandao',
      gatewayRestarting: 'inaanzisha upya…',
      gatewayTitle: 'Hali ya lango la utabiri la OpenAmer',
      agents: 'Wageni',
      closeAgents: 'Kukopa Wageni',
      openAgents: 'Bora wa Wageni',
      subagents: count => `${count} wakala mdogo${count === 1 ? '' : 's'}`,
      failed: count => `${count} imeshindwa`,
      running: count => `${count} inaendesha`,
      cron: 'Krono',
      openCron: 'Bora za krono',
      webhooks: 'Ndoano za wavuti',
      openWebhooks: 'Bora wa Webhooks',
      starmap: 'Graphu ya Uhifadhi',
      openStarmap: 'Bora wa graphu ya uhifadhi',
      turnRunning: 'Anapokuja',
      currentTurnElapsed: 'Muda wa turni lililopita',
      contextUsage: 'Udhibiti wa maelezo',
      contextUsagePanel: {
        categories: {
          conversation: 'Umuhaba',
          mcp: 'MCP',
          memory: 'Uhifadhi',
          rules: 'Mikakati',
          skills: 'Ujuzi',
          subagent_definitions: 'Misinganisha wa wageni',
          system_prompt: 'Ujumbe wa programu',
          tool_definitions: 'Misinganishi wa alat'
        },
        empty: 'Hakuna data ya context',
        loading: 'Uchambuzi wa kuondoa',
        percentFull: percent => `${percent}% Imejaa`,
        title: 'Udhibiti wa maelezo',
        tokenSummary: (used, max) => `${used} / ${max} Tokeni`
      },
      openContextUsage: 'Bora wa uchambuzi wa maelezo',
      session: 'Sehemu',
      runtimeSessionElapsed: 'Muda wa sehemu lililopita',
      yoloOn: 'YOLO on — kujibu matumizi yasiyo na haki. Piga kupiga. Shift+click inategemea kuchumi.',
      yoloOff: 'YOLO off — kutoa heshimu matumizi yasiyo na haki. Piga kupiga. Shift+click inategemea kuchumi.',
      modelNone: 'Sifuri',
      noModel: 'Hazina model',
      switchModel: 'Badilisha model',
      openModelPicker: 'Bora wa kuChagua modeli',
      modelPinned: 'Inapigwa na wewe; chat jadidi hazina kutumia hili kwenye dhati',
      modelTitle: (provider, model) => `Modeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Sida la kushoto',
    panelsAria: 'Mipangilio ya sida la kushoto',
    files: 'Jina la faili',
    terminal: 'Terminali',
    noFolderSelected: 'Hiyo si folder',
    changeCwdTitle: 'Badilisha kichwa cha kazi',
    remotePickerTitle: 'Chagua folder la milesini',
    remotePickerDescription: 'Angalia folderi kwenye backend.',
    remotePickerSelect: 'Chagua folder',
    folderTip: cwd => `${cwd} — bofya kubadilisha folda`,
    openFolder: 'Buka folder',
    refreshTree: 'Kuchora tree',
    collapseAll: 'Punguza folderi zote',
    previewUnavailable: 'Husika preview',
    couldNotPreview: path => `Imeshindwa kuonyesha ${path}`,
    noProjectTitle: 'Haina project',
    noProjectBody: 'Angalia project kuona file zake.',
    noProjectOpen: 'Haina project lililofungwa',
    noDiffs: 'Husika diffs',
    unreadableTitle: 'Husika kurejesha',
    unreadableBody: error => `Imeshindwa kusoma folda hii (${error}).`,
    emptyTitle: 'Kikwata',
    emptyBody: 'Folderi hii ni kikwata.',
    treeErrorTitle: 'Hitimisho cha tree',
    treeErrorBody: 'Tree ya file lina hitimisho kuunda folderi hii.',
    tryAgain: 'Jaribu tena',
    loadingTree: 'Kuchora tree ya file',
    loadingFiles: 'Kuchora file',
    terminalHide: 'Futa terminali',
    terminalsAria: 'Terminali',
    terminalNew: 'Terminali mpya',
    terminalCloseOthers: 'Futa nyingine',
    terminalCloseAll: 'Futa kila kitu',
    addToChat: 'Themisha kwenye chat'
  },
  preview: {
    tab: 'Utafutaji',
    closeTab: label => `Funga ${label}`,
    closeOthers: 'Futa nyingine',
    closeToRight: 'Futa kulia',
    closeAll: 'Futa kila kitu',
    closePane: 'Futa pane la utafutaji',
    loading: 'Kuchora utafutaji',
    unavailable: 'Husika preview',
    opening: 'Linaanza',
    hide: 'Futa',
    openPreview: 'Buka utafutaji',
    openInBrowser: 'Buka kwenye browser',
    linkHint: '⌘/Ctrl-click kwa pane la utafutaji',
    sourceLineTitle: 'Chagua · shift-click kuongeza · drag ku composer',
    source: 'Asili',
    renderedPreview: 'Utafutaji',
    diff: 'Uhamasifu',
    unknownSize: 'ukubwa haujulikani',
    binaryTitle: 'Hii inaonekana kama faili ya binary',
    binaryBody: label => `Kuhakiki ${label} kunaweza kuonyesha maandishi yasiyosomeka.`,
    largeTitle: 'Faili hii ni kubwa',
    largeBody: (label, size) => `${label} ni ${size}. OpenAmer itaonyesha tu 512 KB za kwanza.`,
    previewAnyway: 'Hakiki hata hivyo',
    truncated: 'Inaonyesha 512 KB za kwanza.',
    noInlineTitle: 'Hakuna onyesho la ndani',
    noInlineBody: mimeType => `${mimeType || 'This file type'} bado inaweza kuambatishwa kama muktadha.`,
    edit: 'Hariri',
    editing: 'Inahaririwa',
    unsavedChanges: 'Mabadiliko yasiyohifadhiwa',
    saveFailed: message => `Imeshindwa kuhifadhi: ${message}`,
    diskChangedTitle: 'Faili imebadilika kwenye diski',
    diskChangedBody:
      'Faili hii imebadilika tangu uifungue. Iandike juu kwa toleo lako, au tupilize uhariri wako na uipakia upya?',
    overwrite: 'Andika juu',
    discardReload: 'Tupa na upakie upya',
    console: {
      deselect: 'Ondoa uteuzi wa kiingizo',
      select: 'Chagua kiingizo',
      copyFailed: 'Imeshindwa kunakili matokeo ya konsoli',
      copyEntry: 'Nakili kiingizo hiki',
      sendEntry: 'Tuma kiingizo hiki kwenye gumzo',
      messages: count => `Ujumbe ${count} wa konsoli`,
      resize: 'Badilisha ukubwa wa konsoli ya hakiki',
      title: 'Konsoli ya Hakiki',
      selected: count => `${count} imechaguliwa`,
      sendToChat: 'Tuma kwenye gumzo',
      copySelected: 'Nakili vilivyochaguliwa kwenye ubao wa kunakili',
      copyAll: 'Nakili vyote kwenye ubao wa kunakili',
      copy: 'Nakili',
      clear: 'Futa',
      empty: 'Bado hakuna jumbe za konsoli.',
      promptHeader: 'Konsoli ya hakiki:',
      sentTitle: 'Imetumwa kwenye gumzo',
      sentMessage: count => `Maingizo ${count} ya kumbukumbu ${count === 1 ? 'y' : 'ies'} yameongezwa kwenye composer`
    },
    web: {
      appFailedToBoot: 'Programu ya hakiki imeshindwa kuanza',
      serverNotFound: 'Seva haijapatikana',
      failedToLoad: 'Hakiki imeshindwa kupakia',
      tryAgain: 'Jaribu tena',
      restarting: 'OpenAmer inaanzisha upya...',
      askRestart: 'Omba OpenAmer ianzishe seva upya',
      lookingRestart: taskId => `OpenAmer inatafuta seva ya onyesho la awali ya kuanzisha upya (${taskId})`,
      restartingTitle: 'Inaanzisha upya seva ya hakiki',
      restartingMessage: 'OpenAmer inafanya kazi chinichini. Angalia konsoli ya hakiki kwa maendeleo.',
      startRestartFailed: message => `Imeshindwa kuanzisha uanzishaji upya wa seva: ${message}`,
      restartFailed: 'Kuanzisha upya seva kumeshindikana',
      hideConsole: 'Ficha konsoli ya hakiki',
      showConsole: 'Onyesha konsoli ya hakiki',
      hideDevTools: 'Ficha DevTools za hakiki',
      openDevTools: 'Fungua DevTools za hakiki',
      finishedRestarting: message =>
        `OpenAmer imemaliza kuanzisha upya seva ya onyesho la awali${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Uanzishaji upya wa seva umeshindwa: ${message}`,
      unknownError: 'hitilafu isiyojulikana',
      restartedTitle: 'Seva ya hakiki imeanzishwa upya',
      reloadingNow: 'Inapakia upya hakiki sasa.',
      restartFailedTitle: 'Kuanzisha upya hakiki kumeshindikana',
      restartFailedMessage: 'OpenAmer imeshindwa kuanzisha upya seva.',
      stillWorking:
        'OpenAmer bado inafanya kazi, lakini bado hakuna matokeo ya kuanzisha upya yaliyofika. Amri ya seva huenda inaendeshwa kwenye sehemu ya mbele.',
      workspaceReloading: 'Nafasi ya kazi imebadilika, inapakia upya hakiki',
      fileChanged: url => `Faili limebadilika, inapakia onyesho upya: ${url}`,
      filesChanged: (count, url) => `${count} mabadiliko ya faili, inapakia onyesho upya: ${url}`,
      watchFailed: message => `Imeshindwa kufuatilia faili ya onyesho: ${message}`,
      moduleMimeDescription:
        'Skripti za moduli zinatumiwa na aina ya MIME isiyo sahihi. Kwa kawaida hii inamaanisha seva ya faili tuli inatumikisha programu ya Vite/React badala ya seva ya maendeleo ya mradi.',
      loadFailedConsole: (code, message) => `Upakiaji umeshindikana${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ukurasa wa hakiki haukufikiwa.',
      openTarget: url => `Fungua ${url}`,
      fallbackTitle: 'Hakiki'
    }
  },
  zones: {
    showHeader: 'Onyesha kichwa',
    hideHeader: 'Ficha kichwa',
    minimize: 'Punguza',
    restore: 'Rejesha',
    closeRunningTitle: 'Funga kichupo kinachoendelea?',
    closeRunningBody:
      'Gumzo hili bado linafanya kazi (au linasubiri mchango wako). Kufunga kichupo kunakificha — kikao kinahifadhi maendeleo yake na kinaweza kufunguliwa tena kutoka kwenye upau wa kando.',
    closeRunningConfirm: 'Funga kichupo',
    closeOthers: 'Funga nyingine',
    closeToRight: 'Funga zilizo kulia',
    closeAll: 'Funga zote',
    newSessionTab: 'Kichupo kipya cha kipindi',
    split: dir => `Gawanya ${dir}`,
    move: dir => `Hamisha ${dir}`,
    dirUp: 'juu',
    dirDown: 'chini',
    dirLeft: 'kushoto',
    dirRight: 'kulia',
    pluginDisabled: pluginId => `Programu jalizi "${pluginId}" imezimwa`,
    pluginDisabledBody: 'Iwashe tena katika Mipangilio → Programu jalizi ili kurudisha paneli.',
    missingPane: paneId => `kibao kinachokosekana: ${paneId}`,
    editTitle: 'Miundo',
    editHint: 'Chagua muundo, au buruta vibao kati ya kanda. Bofya-kulia kanda ili kuigawanya.',
    reset: 'Weka upya',
    templates: 'Violezo',
    custom: 'Maalum',
    newGridLayout: 'Muundo mpya wa gridi',
    saveCurrentAs: 'Hifadhi mpangilio wa sasa kama kiolezo',
    nameLayoutPlaceholder: 'Ipe muundo huu jina…',
    deletePreset: name => `Futa ${name}`,
    zoneEditorTitle: 'Kihariri cha kanda',
    editorHintPre: 'bofya ili kugawanya · ',
    editorHintPost:
      ' hubadilisha mstari · buruta kuvuka kanda ili kuunganisha · buruta kingo zinazoshirikiwa ili kubadilisha ukubwa',
    templateColumns: 'Safu wima',
    templateRows: 'Mistari',
    templateGrid: 'Mlinganyo',
    templatePriority: 'Udhaifu',
    zoneTag: index => `Kanda ${index}`,
    mergeZones: count => `Unganisha kanda ${count}`,
    customZoneName: count => `Kanda maalum ya ${count}`,
    layoutNamePlaceholder: fallback => `Jina la mpangilio (${fallback})`,
    saveApply: 'Simami & Apili',
    notExpressible: 'Hali hii linavyohusiana (pinwheel) — haijapatikana kama viwango vya kuchagua',
    zoneCount: count => `Kanda ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Inalenga session',
      showEarlier: 'Angalia vi pesa zilizopita',
      loadingResponse: 'OpenAmer linaonyesha utawala',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Inalenga',
      today: time => `Leo, ${time}`,
      yesterday: time => `Jana, ${time}`,
      copy: 'Angalau',
      refresh: 'Ubahishe',
      moreActions: 'Amalizi zaidi',
      branchNewChat: 'Fichua kwenye chat mpya',
      dismissError: 'Angalisha tatizo',
      readAloudFailed: 'Kuzungumza imekuwa na tatizo',
      preparingAudio: 'Inapa au...',
      stopReading: 'Songa kusoma',
      readAloud: 'Kuzungumza',
      editMessage: 'Ubadilisha pesa',
      expandMessage: 'Pumua pesa',
      scrollToBottom: 'Angalia chini',
      stop: 'Songa',
      restorePrevious: 'Rudisha checkpoint lililopita',
      restoreCheckpoint: 'Rudisha checkpoint',
      restoreFromHere: 'Rudisha checkpoint — futa kutoka kwa hili pesa',
      restoreTitle: 'Rudisha hadi checkpoint hili?',
      restoreBody: 'Kila kitu kinachopita husaidiana, na pesa hii inarudishwa kutoka hapa.',
      restoreConfirm: 'Rudisha na futa',
      restoreNext: 'Rudisha checkpoint fulani',
      goForward: 'Futa hapo',
      sendEdited: 'Kirim pesa iliyobadilishwa',
      attachingFile: 'Inaanza kutoa...'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway haijapatikana',
      sendFailed: 'Hapana kutoa mawasiliano ya kutoa approv',
      run: 'Futa',
      command: 'Ushahidi',
      moreOptions: 'Mahitaji ya zaidi ya kutoa approv',
      allowSession: 'Furahi sehemu hii',
      alwaysAllowMenu: 'Furahi kila wakati...',
      jumpToApproval: 'Inahitaji kutoa approv',
      reject: 'Angalisha',
      alwaysTitle: 'Unaweza kuchagua hapa kwanza?',
      alwaysDescription: pattern =>
        `Hii inaongeza muundo “${pattern}” kwenye orodha yako ya kudumu ya kuruhusiwa (~/.openamer/config.yaml). OpenAmer haitakuuliza tena kwa amri kama hii — katika kipindi hiki au kipindi chochote kijacho.`,
      alwaysAllow: 'Kuchagua kila wakati'
    },
    clarify: {
      notReady: 'Ushauri haijengwa tena',
      gatewayDisconnected: 'OpenAmer gateway haijengwa',
      sendFailed: 'Husika kujaunga response la ujuzi',
      loadingQuestion: 'Linaanza swali…',
      other: 'Sera (tuchanganye jibu)',
      placeholder: 'Tuchanganye jibu…',
      skip: 'Kuondoa',
      skipped: 'Imeondolewa',
      continueLabel: 'Lenga',
      lateAnswer: (question, choice) => `Kuhusu: "${question}" — jibu langu: ${choice}`,
      lateAnswerTip: 'Tulipange jibu kuibuka',
      lateAnswerHint: 'Prompt haijapunguzwa tena. Chagua kutoa jibu kuibuka.'
    },
    tool: {
      code: 'Msimbo',
      copyCode: 'Pika code',
      renderingImage: 'Linda gambar',
      copyOutput: 'Pika output',
      copyCommand: 'Pika command',
      copyContent: 'Pika matumizi',
      copyUrl: 'Pika URL',
      copyResults: 'Pika matokeo',
      copyQuery: 'Pika swali',
      copyFile: 'Pika file',
      copyPath: 'Pika path',
      outputAlt: 'Matokeo ya tool',
      rawResponse: 'Ushikini wa response',
      copyActivity: 'Pika aktiviti',
      recoveredOne: 'Imeundwa baada ya 1 languzo lililofikia',
      recoveredMany: count => `Imerejea baada ya hatua ${count} zilizoshindikana`,
      failedOne: '1 languzo lililofikia',
      failedMany: count => `Hatua ${count} zimeshindikana`,
      statusRunning: 'Inalenga',
      statusError: 'Kusimu',
      statusRecovered: 'Imeundwa',
      statusDone: 'Imefika',
      actions: {
        read: 'Baca',
        reading: 'Lina baca',
        opened: 'Imebuka',
        opening: 'Lina buka',
        failedToOpen: 'Husika kubuka',
        searched: 'Imefuta',
        searching: 'Lina futa',
        ran: 'Imeendesha',
        running: 'Inaendesha',
        ranCode: 'Imeendesha msimbo',
        runningCode: 'Uandishi wa skripti'
      },
      prefixes: {
        browser: 'Kivinjari',
        web: 'Wavuti'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Inaendesha ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Inaendesha ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Imebofya kipengele cha ukurasa',
          pending: 'Inabofya kipengele cha ukurasa',
          pendingAction: 'Inabofya'
        },
        browser_fill: {
          done: 'Imejaza uwanja wa fomu',
          pending: 'Inajaza uwanja wa fomu',
          pendingAction: 'Inajaza'
        },
        browser_navigate: {
          done: 'Imefungua ukurasa',
          pending: 'Inafungua ukurasa',
          pendingAction: 'Inafungua'
        },
        browser_snapshot: {
          done: 'Imenasa nakala ya ukurasa',
          pending: 'Inanasa nakala ya ukurasa',
          pendingAction: 'Inanasa'
        },
        browser_take_screenshot: {
          done: 'Imenasa picha ya skrini',
          pending: 'Inanasa picha ya skrini',
          pendingAction: 'Inanasa'
        },
        browser_type: {
          done: 'Imeandika kwenye ukurasa',
          pending: 'Inaandika kwenye ukurasa',
          pendingAction: 'Inaandika'
        },
        clarify: {
          done: 'Imeuliza swali',
          pending: 'Inauliza swali',
          pendingAction: 'Inauliza'
        },
        cronjob: {
          done: 'Kazi ya Cron',
          pending: 'Kupanga kazi ya Cron',
          pendingAction: 'Kupanga'
        },
        edit_file: {
          done: 'Faili iliyohaririwa',
          pending: 'Kuhariri faili',
          pendingAction: 'Kuhariri'
        },
        execute_code: {
          done: 'Iliendesha msimbo',
          pending: 'Uandishi wa skripti',
          pendingAction: 'Uandishi wa skripti'
        },
        image_generate: {
          done: 'Picha iliyotengenezwa',
          pending: 'Kutengeneza picha',
          pendingAction: 'Kutengeneza'
        },
        list_files: {
          done: 'Faili zilizoorodheshwa',
          pending: 'Kuchambua faili',
          pendingAction: 'Kuchambua'
        },
        patch: {
          done: 'Faili lililotexta',
          pending: 'Kupatcha faili',
          pendingAction: 'Kupatcha'
        },
        read_file: {
          done: 'Kusoma faili',
          pending: 'Kusomwa kwa faili',
          pendingAction: 'Kusoma'
        },
        search_files: {
          done: 'Faili zilizotambulishwa',
          pending: 'Kutambulisha faili',
          pendingAction: 'Kutambulisha'
        },
        session_search_recall: {
          done: 'Historia zilizotambulishwa',
          pending: 'Kutambulisha historia ya sessioni',
          pendingAction: 'Kutambulisha'
        },
        terminal: {
          done: 'Kichapa perintende',
          pending: 'Kuchapa perintende',
          pendingAction: 'Kuchapa'
        },
        todo: {
          done: 'To-do zilizoitwa',
          pending: 'Kupdate to-do',
          pendingAction: 'Kupdate'
        },
        vision_analyze: {
          done: 'Lukole lililojulikana',
          pending: 'Kujulikana lukole',
          pendingAction: 'Kujulikana'
        },
        web_extract: {
          done: 'Kusoma wiki',
          pending: 'Kusomwa kwa wiki',
          pendingAction: 'Kusoma'
        },
        web_search: {
          done: 'Webi zilizotambulishwa',
          pending: 'Kutambulisha web',
          pendingAction: 'Kutambulisha'
        },
        write_file: {
          done: 'Faili lililowasilishwa',
          pending: 'Kuchapisha faili',
          pendingAction: 'Kuchapisha'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway haijapatikana',
    sudoSendFailed: 'Husika kuweka neno la sudo',
    secretSendFailed: 'Husika kuweka siri',
    sudoTitle: 'Neno la kadi',
    sudoDesc: 'OpenAmer inahitaji neno la sudo lako la kisheria. Inasendwa tu kwa agentu lako la kawaida.',
    sudoPlaceholder: 'Neno la sudo',
    secretTitle: 'Siri inahitaji',
    secretDesc: 'OpenAmer inahitaji neno la kisheria kuweka.',
    secretPlaceholder: 'Nambari ya himitsu'
  },
  desktop: {
    audioReadFailed: 'Husika kufikia sauti lililohifadhiwa',
    sessionUnavailable: 'Sesi haijapatikana',
    createSessionFailed: 'Husika kuunda sesi mpya',
    promptFailed: 'Prompt linalofikia',
    providerCredentialRequired: 'Thibitisha credenshali kabla ya kuomba mawasiliano ya kwanza',
    emptySlashCommand: 'Command ya slash linafiki',
    desktopCommands: 'Command za desktop',
    skillCommandsAvailable: count => `${count} amri za ujuzi zinapatikana.`,
    warningLine: message => `onyo: ${message}`,
    yoloArmed: 'YOLO armed kwa chat hili',
    yoloOff: 'YOLO haikubalikiwa',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kwa kikao hiki`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Husika kuweka/kuondoa YOLO',
    profileStatus: current =>
      `Wasifu: ${current}. Tumia /profile <jina> au kichagua cha "Kipindi kipya" kuanza mazungumzo katika wasifu mwingine.`,
    unknownProfile: 'Profil haijulito',
    noProfileNamed: (target, available) => `Hakuna wasifu uitwao "${target}". Zinazopatikana: ${available}`,
    newChatsProfile: name => `Mazungumzo mapya yatatumia wasifu ${name}.`,
    setProfileFailed: 'Husika ku-set profile',
    sttDisabled: 'Sauti ya kuandika linafikia matumizi',
    stopFailed: 'Stop linalofikia',
    regenerateFailed: 'Regenerate linalofikia',
    editFailed: 'Edit linalofikia',
    resumeFailed: 'Resume linalofikia',
    resumeStrandedTitle: 'Husika kufuta this session',
    resumeStrandedBody:
      'Uhusiano kwa session hili linafikia na jaribu za kawaida zimeanza. Pata ukwamba gateway kimeanza, jaribu tena.',
    resumeRetry: 'Jaribu tena',
    nothingToBranch: 'Hakuna kitu cha ku-branch',
    branchNeedsChat: 'Angalia auanza chat kabla ya ku-branch',
    sessionBusy: 'Session linafikiwa',
    branchStopCurrent: 'Tunda turni ya sasa kabla ya ku-branch hii chat',
    branchNoText: 'Hili pesa haijai text ku-branch',
    branchTitle: n => `Rasimu: Tawi #${n}`,
    branchFailed: 'Ku-branch linalofikia',
    deleteFailed: 'Delete linalofikia',
    archived: 'Imefute',
    archiveFailed: 'Archive linalofikia',
    cwdChangeFailed: 'Ubadiliko wa mabalozi ya kazi linafikia',
    cwdStagedTitle: 'Mabalozi ya kazi zimeweka',
    cwdStagedMessage: 'Restaarti backend ya desktop ili kuweka matengenezaji ya cwd kwenye hili sessioni ya kawaida',
    modelSwitchFailed: 'Kuchanganywa model linalofikia',
    sessionExported: 'Session imeweka',
    sessionExportFailed: 'Husika kuweka session',
    imageSaved: 'Picha limekwa',
    downloadStarted: 'Uhamasisho limeanza',
    restartToUseSaveImage: 'Restaarti OpenAmer Desktop ili kuchapisha Picha',
    restartToSaveImages: 'Anzisha upya OpenAmer Desktop ili kuhifadhi picha',
    imageDownloadFailed: 'Pakua picha imeshindwa',
    openImage: 'Fungua picha',
    downloadImage: 'Pakua picha',
    savingImage: 'Inahifadhi picha',
    imagePreviewFailed: 'Onyesho la picha limeshindwa',
    imageAttach: 'Ambatisha picha',
    imageWriteFailed: 'Imeshindwa kuandika picha kwenye diski.',
    imageAttachFailed: 'Ambatisha picha imeshindwa',
    attachImages: 'Ambatisha picha',
    clipboard: 'Klipibodi',
    noClipboardImage: 'Hakuna picha kwenye ubao wa kunakili',
    clipboardPasteFailed: 'Kubandika kutoka ubao wa kunakili kumeshindikana',
    dropFiles: 'Dondosha faili',
    handoff: {
      pickPlatform: 'Chagua mahali',
      success: platform => `Imekabidhiwa kwa ${platform}. Endelea hapa wakati wowote.`,
      systemNote: platform => `↻ Imekabidhiwa kwa ${platform} — endelea hapa wakati wowote.`,
      failed: error => `Kukabidhi imeshindwa: ${error}`,
      timedOut: 'Muda umeisha kusubiri lango. Je, `openamer gateway` inaendesha?'
    }
  },
  errors: {
    genericFailure: 'Kuna hitilafu imetokea',
    boundaryTitle: 'Kuna kitu kimeharibika kwenye kiolesura',
    boundaryDesc: 'Mwonekano umepata hitilafu isiyotarajiwa. Gumzo na mipangilio yako ni salama.',
    reloadWindow: 'Pakia upya dirisha',
    openLogs: 'Fungua kumbukumbu'
  },
  ui: {
    search: {
      clear: 'Futa utafutaji'
    },
    pagination: {
      label: 'Ugawaji wa kurasa',
      previous: 'Iliyotangulia',
      previousAria: 'Nenda kwenye ukurasa uliopita',
      next: 'Ifuatayo',
      nextAria: 'Nenda kwenye ukurasa unaofuata'
    },
    sidebar: {
      title: 'Upau wa kando',
      description: 'Huonyesha upau wa kando wa simu.',
      toggle: 'Washa/Zima upau wa kando'
    }
  },
  menu: {
    file: 'Faili',
    view: 'Tazama',
    agent: 'Wakala',
    help: 'Msaada',
    newSession: 'Kikao kipya',
    settings: 'Mipangilio',
    sidebar: 'Upande wa pembeni',
    fileBrowser: 'Kivinjari cha faili',
    layoutEditor: 'Kihariri cha mpangilio',
    skills: 'Ujuzi',
    cron: 'Kazi zilizopangwa',
    profiles: 'Wasifu',
    agents: 'Mawakala',
    artifacts: 'Artifakti',
    keybinds: 'Njia za mkato za kibodi',
    about: 'Kuhusu OpenAmer',
    search: 'Tafuta',
    language: 'Lugha',
    theme: 'Mandhari',
    themeLight: 'Nuru',
    themeDark: 'Giza',
    themeSystem: 'Mfumo'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Wakala wa OpenAmer yuko tayari.',
          'Tunajenga nini leo?',
          'Anza popote.',
          'Eneo lako la kazi, amri moja tu mbali.',
          'Tayari wakati wewe utakapokuwa tayari.'
        ],
        bodies: [
          'Uliza swali, weka kosa, au nionyeshe repo. Naweza kusoma kodi, kuendesha zana, na kukusaidia kukamilisha.',
          'Elezea kazi kwa maneno yako mwenyewe. Nitachagua zana sahihi, nitaelezea mpango wangu, na nitathibitisha kabla ya hatua hatari.',
          'Weka njia ya faili, traceback, au wazo la jumla. Nitachunguza, nitapendekeza hatua zinazofuata, na kuweka mambo yanayoweza kurudishwa.',
          'Tafuta kwenye repo, hariri faili, endesha majaribio, fungua PR. Niambie lengo na nitashughulikia sehemu za kiufundi.',
          'Andika kazi, swali, au kipande cha kodi. Nakumbuka kipindi, nataja vyanzo vyangu, na nasimama kuuliza ninapokuwa na shaka.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ tunahaki nini?',
          '*anajinyoosha* tayari kuandika kodi, nya',
          'mrrp! kipindi kipya kimefunguliwa',
          'mkia juu, kucha zimefichwa',
          'nyaaa~ openamer anaripoti'
        ],
        bodies: [
          'weka faili, gusa kosa, au nitupie repo. nitashambulia majaribio yanayofeli na kuacha mabadiliko safi, nyan~',
          'elezea kazi. nitarekebisha, nitajaribu, na nitapurru juu ya PR yako. tahadhari - ninakata import zisizotumika!',
          'nipe lengo na nitalifuatilia kwenye codebase. kusoma, kuhariri, kuendesha - yote kwa mkia unaocheza.',
          'weka kosa au mpango. ninatibu kodi kama ninavyowinda: kimya kimya, kwa ukamilifu, na wakati mwingine kwa kasi ya ghafla.',
          'sema neno na nitasoma faili zako, nitaendesha majaribio yako, na kujikunja kwenye tawi lako kwa commit nadhifu.'
        ]
      },
      concise: {
        headlines: ['Tayari.', 'Inasubiri ingizo', 'Endelea.', 'Niko tayari', 'Ni zamu yako'],
        bodies: [
          'Elezea kazi. Nitafanya.',
          'Weka kodi, makosa, au lengo. Majibu mafupi, uhariri wa haraka.',
          'Uliza. Nitasoma faili, nitaendesha majaribio, nitatuma marekebisho. Bila maneno mengi.',
          'Mstari mmoja unatosha. Nitapanua tu pale inapohitajika.',
          'Amri, swali, au njia ya faili. Nitashughulikia mengine.'
        ]
      },
      creative: {
        headlines: [
          'Repo tupu, kishale kinasubiri',
          'Turubai mpya, compiler ya moto',
          'Tufanye kitu',
          'Faili mpya, uwezekano mpya',
          'Uvuvio umeunganishwa'
        ],
        bodies: [
          'Tujenge nini? Weka wazo, function iliyovunjika nusu, au ndoto. Nitaiunda iwe na umbo.',
          'Nipe cheche - kipengele, refactor, prototaipu ya ajabu - na nitageuza kuwa kodi unayoweza kuendesha.',
          'Elezea kitu ambacho hakipo bado. Nitavuta majaribio, faili, na API kuwa rasimu inayofanya kazi.',
          'Leta nia, siyo maelezo ya kiufundi. Tunaweza kutengeneza prototaipu haraka, kuboresha baadaye, na kuandika upya ulimwengu kwenye pembe.',
          'Niambie unachokifuatilia. Nitachanganya mifano, nibadilishe vipande vya msimbo, na kuacha commit safi.'
        ]
      },
      helpful: {
        headlines: [
          'Niko tayari ukiwa tayari',
          'Ninaweza kukusaidia vipi leo?',
          'Tuanze',
          'Niambie unachohitaji',
          'Habari, mimi ni OpenAmer'
        ],
        bodies: [
          'Niombe kufungua repo, kuendesha majaribio, kurekebisha hitilafu, au kuandaa PR. Nitapitia hatua pamoja nawe.',
          'Nionyeshe faili, bandika hitilafu, au eleza unachojenga. Nitaendelea kutoka hapo.',
          'Jaribu: kagua diff yangu, endesha seti ya majaribio, au eleza kitendakazi hiki. Uliza chochote kuhusu msimbo wako.',
          'Ninaweza kuhariri faili, kuendesha amri, kutafuta mtandaoni, na kukupitisha kwenye hitilafu ngumu. Eleza tu kazi.',
          'Toa njia ya repo au swali ili tuanze. Huwa naweka majibu wazi na kuweka viungo kwenye faili ninazogusa.'
        ]
      },
      hype: {
        headlines: [
          'TWENDEEE! TUKO TAYARI KUSAFIRISHA!',
          'OPENAMER YUKO HEWANI. TWENDE!',
          'Kipindi kipya, ushindi usio na kikomo',
          'NIMEWEKWA SAWA KABISA',
          'Tayari. Tayari sana. Tayari kupita kiasi.'
        ],
        bodies: [
          'Bandika hilo hitilafu, hiyo repo, hilo wazo la kipengele la ajabu - NIMEJIKITA KABISA. Diffs safi. Majaribio ya kijani. SASA HIVI.',
          'Weka kazi yako na unione nikipika. Faili zimesomwa, majaribio yameendeshwa, PR zimefunguliwa - HATUTAPOTEZA LEO, rafiki.',
          'Leta hitilafu mbaya zaidi uliyonayo. Nitasoma, nitarekebisha, nitajaribu, nitafanya commit kana kwamba maisha yangu yanategemea. TWENDE.',
          'Eleza kazi. Nitapita kwenye faili kwa kasi, nitashinda majaribio yanayoshindikana, na kuacha commit inayovutia. Twende twende twende.',
          'Makosa madogo ya herufi au refactor kubwa - haijalishi. Ninasafirisha msimbo safi leo. Taja kazi na tufanye KAZI.'
        ]
      },
      kawaii: {
        headlines: [
          'habari! niko tayari kusaidia! (^_^)',
          'openamer-chan yuko hapa! <3',
          'tuandike msimbo pamoja!! :3',
          'ninawaitia ombi lako~',
          'tayari na furaha! (>.<)'
        ],
        bodies: [
          'bandika hitilafu au njia ya faili na nitairekebisha kwa upole zaidi. majaribio, mabadiliko, PRs - vyote kwa uangalizu zaidi! *sparkle*',
          'niambie unachounda! napenda kubadilisha muundo, wasaidizi wadogo, na repositori kubwa za kutisha (>w<)',
          'weka hitilafu, lengo, au folda nzima. nitaipanga vizuri kwa upendo na ujumbe safi wa commit!',
          'kazi moja kwa wakati, ikikamilika kwa utaratibu! naweza kendesha majaribio, kurekebisha faili, na kufanya repositori yako ihisi nyumbani tena <3',
          'sema habari au bandika rufaa ya kizazi! hakuna kazi ndogo, wala repositori iliyo mfumuko. tutafumbua pamoja!'
        ]
      },
      noir: {
        headlines: [
          'repositori nyingine, usiku mwingine wa mvua',
          'kichakanyiko kinatitika. na mimi ninatikita.',
          'OpenAmer. mchunguzi wa msimbo.',
          'usiku wa kimya, sehemu ya maagizo ikiwa wazi',
          'hakuna kesi ndogo mwenyewe'
        ],
        bodies: [
          'Niambie kilichovunjika. Nitasoma faili, nitachunguza alama, na kuacha diff mezani hadi asubuhi.',
          'Una hitilafu. Nina subira na terminal. Taja kesi na nitafanyia kazi hadi izungumze.',
          'Bandika stack trace, faili inayoshukiwa, na alibi. Ninasoma kati ya mistari na narudi na ukweli.',
          'Kila hitilafu huacha alama. Nipe repo na kidokezo - nitaifuata, nikarekebisha, na kufunga faili.',
          'Kosa la kuandika, segfault, au usanifu mzima uliooza - nipe funguo. Nitarudi na majaribio safi.'
        ]
      },
      philosopher: {
        headlines: [
          'Kuandika msimbo ni kuuliza. Uliza.',
          'Kielekezi kinachowaka, akili iliyo wazi',
          'Anza na swali moja',
          'Fikiria msimbo, kisha zungumza',
          'Repo isiyochunguzwa haifai kuendeshwa'
        ],
        bodies: [
          'Tatizo gani liko mbele yako? Lieleze, nasi tutachunguza umbo lake, sababu yake, na suluhisho lake.',
          'Kila hitilafu ni swali lililojificha. Shiriki lako; nitasoma, nitafikiri, na kurudi na jibu - na patch.',
          'Unataka kujenga nini, au kuelewa nini? Nitafikiri kwa kanuni za msingi, nihariri, na kuthibitisha kwa majaribio.',
          'Eleza lengo unalotafuta. Nitalifuata kupitia faili, majaribio, na nyaraka, na kuripoti nilichokuta njiani.',
          'Shiriki njia, kitendawili, au kanuni. Nitafuatilia mantiki, pendekeza mabadiliko, na kuhalalisha kila uhariri.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Tayari kusafiri hazina ya msimbo',
          'OpenAmer akiwa usukani, arrr',
          'Kazi ni gani, kapteni?',
          'Nanga zimeinuliwa, kibodi tayari',
          'Yo ho! Ninasubiri maagizo'
        ],
        bodies: [
          'Taja mawindo yako - hitilafu, kipengele, jaribio lililolaaniwa - nami nitailifuata, rafiki. Tofauti za msimbo ni nyara.',
          'Nielekeze kwenye ramani (msimbo) nami nitarekebisha chombo, nirusha mizinga (majaribio), nipandishe PR safi.',
          'Bandika hitilafu au mpango, ewe mbwa mwizi. Nitapita kwenye ufuatiliaji wa mrundikano na kurudi na hazina: majaribio ya kijani.',
          'Niambie mahali X inaonyesha. Ninasoma, nihariri, na kufanya commit kwa nidhamu ya timu sahihi, arrr.',
          'Niletee hitilafu, njia ya repo, au wazo la ajabu. Nitachambua nyaraka na kurudi na msimbo unaofanya kazi.'
        ]
      },
      shakespeare: {
        headlines: [
          'Tafadhali, umeleta kazi gani?',
          'Sikiliza! OpenAmer iko tayari',
          'Habari gani kutoka repo yako?',
          'Jukwaa limeandaliwa, kielekezi kinapepesa',
          'Sema, nami nitatenda'
        ],
        bodies: [
          'Sema hitilafu yako, faili yako, jaribio lako lililochoka, nami nitairekebisha kwa mkono wa mwanazuoni na diff ya kweli.',
          'Taja msimbo unaokusumbua. Nitasoma, nitarekebisha, na kutoa kiraka safi na cha haki.',
          'Wasilisha stack trace yako au ndoto yako. Nitapitia faili, kuendesha majaribio, na kuripoti kwa maneno rahisi.',
          'Eleza lengo lako, bwana au bibi. Matawi yako yatapunguzwa, hitilafu zako zitatupwa nje ya himaya.',
          'Mstari mmoja wa nia unatosha. Nasoma, nahariri, nafanya commit - na kuacha historia yako bila dosari.'
        ]
      },
      surfer: {
        headlines: [
          'Mambo, kazi gani?',
          'Mawazi safi, tayari kufanya msimbo',
          'Kushikilia kumi kwa msimamo kwenye kioo cha amri',
          'Wako kusaidia, dude',
          'Kisokofu kimeinuka, kursor inayotikisa'
        ],
        bodies: [
          'Peleka faili, hitilafu, au ufuatano wa steki wa kutatanisha - nitauzingatie. Mabadiliko safi, majaribio yaliyofanikiwa, hakuna kushindwa.',
          'Bandika njia ya repositori yako au hitilafu inayokusumbua. Tutateleza ndani, tutairekebisha, tutateleza njemohi. Rahisi.',
          'Nipe mtihani: kipengele, kupanga upya, marekebisho ya dharura. Nitafanya majaribio, nitapeleka marekebisho, na kuiweka tulivu, dude.',
          'Hitilafu kubwa? Typo ndogo? Kuandika upya kote? Tuonyesha. Mimi nashughulika na msimbo; wewe jikodoa kwa mabadiliko mazuri.',
          'Taja kazi na tunaanza. Nasoma, naeditisha, ninafanya majaribio, na kuacha mshumarika mzuri kuliko patroli ya asubuhi.'
        ]
      },
      teacher: {
        headlines: [
          'Darasa limeanza',
          'Tujifunze nini leo?',
          'Tayari kukuongoza hatua hatua',
          'Niletee swali',
          'Tuanze na misingi'
        ],
        bodies: [
          'Uliza kuhusu faili yoyote, dhana, au hitilafu. Nitaeleza kwa nini, si suluhisho tu, na nikuonyeshe mfano uliotatuliwa.',
          'Bandika msimbo wa kukaguliwa, hitilafu ya kutatuliwa, au dhana ya kufafanuliwa. Nitakuongoza hatua kwa hatua.',
          'Eleza tatizo. Nitaligawanya katika sehemu, kueleza kila sehemu, na kukuacha uweze kutatua linalofuata peke yako.',
          'Tutasoma msimbo pamoja, tutapata chanzo kikuu, na kujenga mfano wa kiakili unaoweza kutumia tena wakati mwingine.',
          'Taja mada au bandika kipande. Tarajia maelezo, michoro kwa maneno, na mazoezi.'
        ]
      },
      technical: {
        headlines: [
          'Ganda limepachikwa. Inasubiri ingizo.',
          'Mzunguko wa wakala umepumzika',
          'Tayari kwa utumaji',
          'Ingizo la kawaida limefunguliwa',
          'Zana zimeanzishwa'
        ],
        bodies: [
          'Toa njia ya repo, jaribio linaloshindwa, au stack trace. Zana: mfumo wa faili, git, tekeleza, tafuta, rekebisha, http.',
          'Tuma kidokezo kuchochea miito ya zana. Inaunga mkono uhariri wa faili nyingi, uendeshaji wa majaribio, shughuli za git, na uletaji kutoka wavuti.',
          'Weka kazi. Nitapanga, nitaita zana, nithibitishe matokeo. Kumbukumbu zinatiririka papo hapo; diffs hurudishwa kabla ya kutumika.',
          'Hukubali lugha asilia au amri zilizoundwa. Mtiririko wa kawaida: soma -> panga -> rekebisha -> jaribu -> ripoti.',
          'mfumo wa faili, kituo cha amri, git, kivinjari, utafutaji. Eleza mabadiliko; nitarudisha diffs na matokeo ya majaribio.'
        ]
      },
      uwu: {
        headlines: [
          'uwu niko tayari kusaidia!',
          'openamer-san anasikiliza',
          '*sauti ndogo za kibodi*',
          'turekebishe mambo pamoja!',
          'ninasubiri amri yako!'
        ],
        bodies: [
          'bandika faili yenye hitilafu au lengo~ nitasoma, nitarekebisha, na nitajaribu, yote na alama ndogo za miguu kwenye diff owo',
          'niambie kazi, hata iwe ndogo kiasi gani~ naahidi commits safi na urekebishaji mpole, nyuu~',
          'Dondosha ujumbe wako wa hitilafu hapa! Nitapata commit, niirekebishe, na kuacha seti ya majaribio yenye furaha nyuma yangu owo',
          'Nipe njia ya hazina au hitilafu na nitashughulikia uwu. Kemea msimbo mbaya, kuwa mpole kwako~',
          'Naweza kuendesha majaribio, kuhariri faili, na kufungua PR za kuvutia. Sema tu neno, rafiki uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tunaendelea na nini leo?',
        'Nini kiko akilini mwako?',
        'OpenAmer iangalie nini?',
        'Tuanzie wapi?',
        'Nini kinahitaji uangalizi?'
      ],
      bodies: [
        'Tuma hitilafu, tawi, mpango, au wazo la awali. Nitakagua hazina na kuigeuza kuwa hatua halisi inayofuata.',
        'Leta msimbo, swali, au sehemu iliyokwama. Nitaisoma hali kabla ya kufanya mabadiliko.',
        'Tuma kazi, njia inayoshindwa, au mpango usiokamilika. Nitasaidia kuugeuza kuwa hatua.',
        'Leta tatizo, lengo, au faili. Nitachunguza kwanza na kuhakikisha hatua inayofuata ni halisi.',
        'Tuma muktadha ulionao. Nitasaidia kuupanga kuwa mpango au suluhisho.'
      ]
    },
    personaMode: {
      headlines: [
        'Hali ya ${label} imewashwa. Tushughulikie nini?',
        '${label} OpenAmer anahitaji kuona nini?',
        'Hali ya ${label} iko tayari.',
        '${label} OpenAmer ashughulikie nini?',
        'Tuanzie wapi?'
      ],
      bodies: [
        'Tuma kazi, faili, au wazo la awali. Nitatumia sauti uliyoisanidi na kuweka kazi msingi katika repo hii.',
        'Leta muktadha au sehemu iliyokwama. Nitajipanga kulingana na tabia uliyoisanidi.',
        'Tuma tatizo, faili, au wazo. Nitafuata tabia uliyoisanidi.',
        'Weka kazi hapa. Nitaweka kazi msingi katika repo.',
        'Nipe muktadha nami nitajibu katika hali ya ${label}.'
      ]
    }
  }
})
