import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// rw — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const rw = defineLocale({
  common: {
    apply: 'Koresha',
    back: 'Subira',
    save: 'Bika',
    saving: 'Birabikwa…',
    cancel: 'Reka',
    change: 'Hindura',
    choose: 'Hitamo',
    clear: 'Siba',
    close: 'Funga',
    collapse: 'Nyunyuza',
    confirm: 'Emeza',
    connect: 'Huza',
    connecting: 'Birahuzwa',
    continue: 'Komeza',
    copied: 'Byakoporowe',
    copy: 'Kopora',
    copyFailed: 'Kopora byanze',
    delete: 'Kuraho',
    docs: 'Inyandiko',
    done: 'Byarangiye',
    error: 'Ikosa',
    expand: 'Kwagura',
    failed: 'Byanze',
    formatJson: 'Guhindura JSON',
    free: 'Ubuntu',
    loading: 'Biratunganywa…',
    notSet: 'Ntibyashyizweho',
    refresh: 'Vugurura',
    remove: 'Kuraho',
    replace: 'Simbuza',
    retry: 'Ongera ugerageze',
    run: 'Tangiza',
    send: 'Ohereza',
    set: 'Shyiraho',
    skip: 'Simbuka',
    update: 'Kuvugurura',
    on: 'Birakora',
    off: 'Birazimye',
    tryHint: term => `Gerage “${term}”`
  },
  fileMenu: {
    revealFinder: 'Erekana muri Finder',
    revealExplorer: 'Erekana muri File Explorer',
    revealFileManager: 'Fungura ububiko burimo',
    revealInSidebar: 'Erekana mu giti cya dosiye',
    copyPath: 'Koporora inzira',
    copyRelativePath: 'Koporora inzira ishingiye',
    rename: 'Hindura izina…',
    delete: 'Siba',
    renameTitle: 'Hindura izina',
    renameLabel: 'Izina rishya',
    deleteBody: "Kizajyanwa mu gasanduku k'imyanda — ushobora kukigarura aho.",
    pathCopied: 'Inzira yakoporowe',
    deleteTitle: name => `Siba ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop yiteguye',
    steps: {
      connectingGateway: 'Guhuza irembo rya desktop nzima',
      loadingSettings: 'Gupakira amasetingi ya OpenAmer',
      loadingSessions: 'Gupakira ibikorwa bya vuba',
      startingDesktopConnection: 'Gutangiza guhuza desktop',
      startingOpenAmerDesktop: 'Gutangiza OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: "Porosesi y'inyuma ya OpenAmer yarangiye.",
      backgroundExitedDuringStartup: "Porosesi y'inyuma ya OpenAmer yarangiye mu gihe cyo gutangira.",
      backendStopped: "Serivisi y'inyuma yahagaze",
      desktopBootFailed: 'Gutangira desktop byanze',
      gatewayConnectionLost: 'Guhuza na gateway byatakaye',
      gatewaySignInRequired: 'Kwinjira kuri gateway birakenewe',
      ipcBridgeUnavailable: 'Ikiraro cya IPC kuri desktop nticyabonetse.'
    },
    failure: {
      title: 'OpenAmer ntiyashoboye gutangira',
      description:
        'Gateway yo mu nyuma ntiyazamutse. Gerageza imwe mu ntambara zo gukosora hepfo. Nta kintu hano gisiba ibiganiro cyangwa amagenamiterere yawe.',
      remoteTitle: 'Kwinjira kuri gateway ya kure birakenewe',
      remoteDescription:
        'Igihe cyo kwinjira kuri gateway ya kure cyarangiye. Ongera winjire kugira ngo wongere guhuza. Nta kintu hano gisiba ibiganiro cyangwa amagenamiterere yawe.',
      retry: 'Ongera ugerageze',
      repairInstall: 'Kosora ishyirwaho',
      useLocalGateway: 'Koresha gateway yaho',
      gatewaySettings: 'Amagenamiterere ya gateway',
      back: 'Subira inyuma',
      openLogs: 'Fungura logs',
      repairHint: 'Gukosora kongera gutangiza installer kandi bishobora gutwara iminota mike kuri mudasobwa nshya.',
      signOutAndSignIn: 'Sohoka & winjire',
      remoteFailureHint:
        "Genzura URL ya gateway n'ukwinjira mu Amagenamiterere ya Gateway, cyangwa ujye kuri gateway yaho.",
      hideRecentLogs: 'Hisha logs ziheruka',
      showRecentLogs: 'Erekana logs ziheruka',
      signedInTitle: 'Winjiye',
      signedInMessage: 'Turongera guhuza na gateway ya kure…',
      signInIncompleteTitle: 'Kwinjira ntibyarangiye',
      signInIncompleteMessage: 'Idirishya ryo kwinjira ryafunze mbere y’uko kwemeza birangira.',
      signInFailed: 'Kwinjira byanze',
      signInToRemoteGateway: 'Injira mu irembo rya kure',
      identityProvider: 'umutanga w’irangamuntu yawe',
      remoteSignInHint: signInLabel =>
        `Sohoka muri session y'ururimi rw'imbere yabitswe, hanyuma fungura ${signInLabel}. Koresha gateway yo hano kugira ngo uhindukire ube ukoresha backend yaje na OpenAmer.`,
      signInWithProvider: provider => `Yinjire ukoresheje ${provider}`
    },
    desktopBootFailedWithMessage: message => `Gutangira kuri desktop byaranze: ${message}`
  },
  notifications: {
    region: 'Imenyesha',
    hide: 'Hisha',
    show: 'Erekana',
    clearAll: 'Siba byose',
    dismiss: 'Kuraho imenyesha',
    details: 'Ibisobanuro',
    copyDetail: 'Koporora isobanuro',
    copyDetailFailed: 'Ntibyashobotse gukoporora isobanuro ry’imenyesha',
    backendOutOfDateTitle: 'Backend ntiyigezweho',
    backendOutOfDateMessage:
      'Backend ya OpenAmer yawe ni iya kera kuruta iyi verisiyo ya desktop kandi ishobora kutagenda neza. Vugurura kugira ngo zihuze.',
    installMethodUnsupportedTitle: 'Uburyo bwo gushyiraho ntibushyigikiwe',
    updateOpenAmer: 'Vugurura OpenAmer',
    updateReadyTitle: 'Ivugurura ryiteguye',
    seeWhatsNew: 'Reba ibishya',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ikeneye ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yanze urufunguzo rwa API (401).',
      gatewayAuthFailed: "Igenzura ry'irembo ryanze — reba API_SERVER_KEY yawe.",
      methodNotAllowed:
        'Desktop backend yanze ubwo busabe (405 Uburyo ntibwemewe). Gerageza kongera gutangiza OpenAmer Desktop.',
      microphonePermission: 'Uruhushya rwa mikoro rwanze.',
      openaiRejectedApiKey: 'OpenAI yanze urufunguzo rwa API.',
      openaiTtsNeedsKey: 'OpenAI TTS isaba VOICE_TOOLS_OPENAI_KEY cyangwa OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yanze imfunguzo ya API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: "Genzura guhindura ijwi mu nyandiko kugira ngo hakoreshwe uburyo bw'ijwi.",
      couldNotStartSession: "Ntibyashobotse gutangiza ikiganiro cy'ijwi.",
      microphoneAccessDenied: 'Kubona mikoro byanze.',
      microphoneConstraintsUnsupported: "Imbogamizi za mikoro ntizishyigikiwe n'iki gikoresho.",
      microphoneFailed: 'Mikoro yananiwe.',
      microphoneInUse: 'Mikoro isanzwe ikoreshwa na porogaramu indi.',
      microphonePermissionDenied: 'Uruhushya rwa mikoro rwanze.',
      microphoneStartFailed: 'Ntibyashobotse gutangiza gufata amajwi kuri mikoro.',
      microphoneUnsupported: 'Iyi runtime ntishyigikira gufata amajwi kuri mikoro.',
      noMicrophone: 'Nta mikoro yabonetse.',
      noSpeechDetected: 'Nta jwi ryumvikanye.',
      playbackFailed: 'Gukina ijwi byanze.',
      recordingFailed: 'Gufata ijwi byanze.',
      transcriptionFailed: 'Guhindura ijwi mu nyandiko byanze.',
      transcriptionUnavailable: 'Guhindura ijwi mu nyandiko ntibiraboneka.',
      tryRecordingAgain: 'Ongera ugerageze gufata ijwi.',
      unavailable: 'Ijwi ntiriboneka.'
    },
    native: {
      approvalTitle: 'Kwemeza birakenewe.',
      approveAction: 'Emeza.',
      rejectAction: 'Kanga.',
      inputTitle: 'Ibyinjizwa birakenewe.',
      inputBody: 'OpenAmer itegereje igisubizo cyawe.',
      turnDoneTitle: 'OpenAmer yarangiye.',
      turnDoneBody: 'Igisubizo cyiteguye.',
      turnErrorTitle: 'Uwo mwanya wananiye.',
      backgroundDoneTitle: 'Umukoro wo inyuma warangiye.',
      backgroundFailedTitle: 'Umukoro wo inyuma wananiwe.',
      creditsTitle: 'Amakredi'
    },
    more: count => `Izindi ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Impinduka nshya ${count}${count === 1 ? '' : 's'} zirahari.`
  },
  billingBlock: {
    titleOpenamer: 'Nta makredi ya OpenAmer asigaye.',
    fallbackMessage: 'Konti yawe nta makredi isigaranye. Ongeraho amakredi kugira ngo ukomeze.',
    openBilling: 'Fungura ubwishyu',
    addCredits: 'Ongeraho amakredi',
    dismiss: 'Hisha',
    titleProvider: provider => `Amafaranga yarashize — ${provider}`
  },
  titlebar: {
    hideSidebar: "Hisha umurongo w'iruhande",
    showSidebar: "Erekana umurongo w'urubavu",
    search: 'Shakisha',
    searchTitle: "Shakisha sesiyo, ibigaragara, n'ibikorwa",
    swapSidebarSides: "Hindura impande z'umurongo w'urubavu",
    swapSidebarSidesTitle: "Hindura impande za sesiyo n'ubushakashatsi bw'adosiye",
    hideRightSidebar: "Hisha umurongo w'urubavu w'iburyo",
    showRightSidebar: "Erekana umurongo w'urubavu w'iburyo",
    muteHaptics: 'Zimya gukoma',
    unmuteHaptics: 'Tangiza gukoma',
    openSettings: 'Fungura igenamiterere',
    openStarmap: "Fungura igishushanyo cy'ubwibuke",
    openKeybinds: "Inzira ngufi z'urufunguzo",
    layoutEditor: "Umuhinduzi w'imiterere",
    layoutEditorTitle: "Umuhinduzi w'imiterere â€” kanda âŒ˜ kugira ngo usubize imiterere",
    minimize: 'Kugabanya',
    maximize: 'Kwagura',
    closeWindow: 'Funga'
  },
  keybinds: {
    title: "Inzira ngufi z'urufunguzo",
    search: 'Shakisha inzira ngufi…',
    rebind: 'Hindura urufunguzo',
    reset: 'Subiza ku buryo busanzwe',
    resetAll: 'Subiza byose',
    pressKey: 'Kanda urufunguzo…',
    set: 'Shyiraho',
    categories: {
      composer: 'Kwandika',
      profiles: 'Profili',
      session: 'Sesiyo',
      navigation: 'Kugenda',
      view: 'Reba'
    },
    actions: {
      'keybinds.openPanel': "Fungura amahitamo y'urufunguzo",
      'nav.commandPalette': "Fungura urutonde rw'amabwiriza",
      'nav.commandCenter': "Fungura ikigo cy'amabwiriza",
      'nav.settings': 'Fungura Igenamiterere',
      'nav.profiles': 'Fungura Profili',
      'nav.skills': 'Fungura ubuhanga',
      'nav.messaging': 'Fungura ubutumwa',
      'nav.artifacts': 'Fungura ibihangwa',
      'nav.cron': 'Fungura imirimo yateganyijwe',
      'nav.agents': 'Fungura abakozi',
      'session.new': 'Sesiyo nshya',
      'session.newTab': 'Icyapa gishya cya sesiyo',
      'session.newWindow': 'Idirishya rishya',
      'session.next': 'Sesiyo ikurikira',
      'session.prev': 'Ikiganiro gishize',
      'session.slot.1': 'Hindukira ku kiganiro giheruka 1',
      'session.slot.2': 'Hindukira ku kiganiro giheruka 2',
      'session.slot.3': 'Hindukira ku kiganiro giheruka 3',
      'session.slot.4': 'Hindukira ku kiganiro giheruka 4',
      'session.slot.5': 'Hindukira ku kiganiro giheruka 5',
      'session.slot.6': 'Hindukira ku kiganiro giheruka 6',
      'session.slot.7': 'Hindukira ku kiganiro giheruka 7',
      'session.slot.8': 'Hindukira ku kiganiro giheruka 8',
      'session.slot.9': 'Hindukira ku kiganiro giheruka 9',
      'session.focusSearch': 'Shakisha ibiganiro',
      'session.togglePin': 'Shimangira / kuraho ikiganiro kigezweho',
      'workspace.newWorktree': 'Ahakorerwa hashya',
      'composer.focus': 'Wibande ku kwandika',
      'composer.modelPicker': "Fungura ihitamo ry'icyitegererezo",
      'composer.voice': "Tangira / uhagarike ikiganiro cy'ijwi",
      'view.toggleSidebar': "Hindura uruhande rw'ibiganiro",
      'view.toggleRightSidebar': "Hindura ishakiro ry'adosiye",
      'view.toggleReview': "Hindura akabande k'isuzuma",
      'view.showFiles': "Erekana ishakiro ry'adosiye",
      'view.showTerminal': 'Hindura terminal',
      'view.newTerminal': 'Terminal nshya',
      'view.nextTerminal': 'Terminal ikurikira',
      'view.prevTerminal': 'Terminal yabanje',
      'view.closeTerminal': 'Funga terminal',
      'view.terminalSelection': 'Ohereza ibyahiswemo muri terminal kuri composer',
      'view.closeTab': 'Funga tab',
      'view.reopenTab': 'Fungura tab yafunzwe',
      'view.flipPanes': 'Hindura uruhande rwa sidebar',
      'appearance.toggleMode': 'Hindura ubucye / umwijima',
      'profile.default': 'Hindura ujye kuri profili isanzwe',
      'profile.switch.1': 'Hindura ujye kuri profili 1',
      'profile.switch.2': 'Hindura ujye kuri profili 2',
      'profile.switch.3': 'Hindura ujye kuri profili 3',
      'profile.switch.4': 'Hindura ujye kuri profili 4',
      'profile.switch.5': 'Hindura ujye kuri profili 5',
      'profile.switch.6': 'Hindura ujye kuri profili 6',
      'profile.switch.7': 'Hindura ujye kuri profili 7',
      'profile.switch.8': 'Hindura ujye kuri profili 8',
      'profile.switch.9': 'Hindura ujye kuri profili 9',
      'profile.switch.10': 'Hindukira kuri profili 10',
      'profile.switch.11': 'Hindukira kuri profili 11',
      'profile.switch.12': 'Hindukira kuri profili 12',
      'profile.switch.13': 'Hindukira kuri profili 13',
      'profile.switch.14': 'Hindukira kuri profili 14',
      'profile.switch.15': 'Hindukira kuri profili 15',
      'profile.switch.16': 'Hindukira kuri profili 16',
      'profile.switch.17': 'Hindukira kuri profili 17',
      'profile.switch.18': 'Hindukira kuri profili 18',
      'profile.next': 'Profili ikurikira',
      'profile.prev': 'Profili yabanje',
      'profile.toggleAll': 'Hindura irebera rya profili zose',
      'profile.create': 'Kora profili',
      'composer.send': 'Ohereza ubutumwa',
      'composer.newline': 'Shyiramo umurongo mushya',
      'composer.steer': 'Yobora uruzinduko ruri gukora',
      'composer.queue': 'Shyira ubutumwa ku murongo',
      'composer.sendQueued': 'Ohereza uruzinduko rukurikira ruri mu murongo',
      'composer.mention': 'Erekana dosiye, ububiko na URL',
      'composer.slash': "Urutonde rw'amabwiriza ya slash",
      'composer.help': 'Ubufasha bwihuse',
      'composer.history': 'Guhindura popover / amateka',
      'composer.cancel': 'Funga popover · hagarika gukora'
    },
    subtitle: open => `Kanda shortcut kugira ngo uyihindure · ${open} yongera gufungura iri paneli.`,
    conflictWith: label => `Ibindi bishyizwe kuri “${label}”`
  },
  language: {
    label: 'Ururimi',
    description: "Hitamo ururimi rw'imbonerahamwe ya desktop.",
    saving: 'Kubika ururimi…',
    saveError: 'Kuvugurura ururimi byanze',
    switchTo: 'Hindura ururimi',
    searchPlaceholder: 'Shakisha indimi…',
    noResults: 'Nta ndimi zabonetse'
  },
  settings: {
    closeSettings: 'Funga amagenamiterere',
    exportConfig: 'Ohereza hanze konfigurasiyo',
    importConfig: 'Injiza konfigurasiyo',
    resetToDefaults: "Subiza ku by'ibanze",
    resetConfirm: "Gusubiza amagenamiterere yose ku by'ibanze bya OpenAmer?",
    exportFailed: 'Kohereza hanze byanze',
    resetFailed: 'Gusubiza byanze',
    nav: {
      providers: 'Abatanga serivisi',
      providerAccounts: 'Amakonte',
      providerApiKeys: 'Imfunguzo za API',
      providerCustomEndpoints: 'Ama endpoint yihariye',
      gateway: 'Irembo',
      apiKeys: "Ibikoresho n'Imifunguzo",
      keybinds: 'Inzira zihuse za klavye',
      keysTools: 'Ibikoresho',
      keysSettings: 'Igenamiterere',
      archivedChats: 'Ibiganiro byabitswe',
      about: 'Ibyerekeye',
      billing: 'Kwishyura',
      notifications: 'Imenyesha',
      plugins: 'Ibyongera',
      mcp: 'MCP',
      groups: {
        chat: "Ikiganiro n'ibisubizo",
        connect: "Kugera n'imfunguzo",
        behavior: 'Imyitwarire',
        surface: 'Imigaragarire',
        system: 'Sisitemu'
      },
      appearanceViews: {
        display: 'Kugaragaza',
        language: 'Ururimi',
        pet: 'Umufasha',
        theme: 'Insanganyamatsiko'
      },
      modelViews: {
        main: 'Moderi nyamukuru',
        fallback: 'Moderi zisimbura',
        auxiliary: 'Moderi zifasha',
        subagents: 'Abakozi bato',
        moa: "Uruvange rw'abakozi"
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Uburyo bwo kubona inguzanyo buhagaritswe cyangwa bwasubijwe.',
          label: "Iburira ry'amakrediti"
        },
        approval: {
          label: 'Birakeneye kwemezwa',
          description: 'Itegeko ritegereje ko wemera cyangwa wanga.'
        },
        input: {
          label: 'Ibyinjizwa birakenewe',
          description: "OpenAmer yabajije ikibazo cyangwa akeneye ijambo ry'ibanga cyangwa ibanga."
        },
        turnDone: {
          label: 'Igisubizo kiriteguye',
          description: 'Icyiciro cyarangiye igihe OpenAmer yari inyuma.'
        },
        turnError: {
          label: 'Icyiciro cyananiranye',
          description: "Icyiciro cyarangiye n'ikosa."
        },
        backgroundDone: {
          label: 'Igikorwa cyo inyuma cyarangiye',
          description: 'Itegeko rya terminal ryo inyuma ryarangiye.'
        }
      },
      test: "Ohereza itangazo ry'igerageza",
      testTitle: 'OpenAmer',
      testBody: 'Amatangazo arakora.',
      testSent:
        "Igerageza ryoherejwe. Niba nta kintu kigaragara, reba impushya z'amatangazo za sisitemu yawe no mu 'Kwibanda/Ntukanganye'.",
      testUnsupported: 'Iyi sisitemu ntabwo ishyigikira amatangazo kavukire.',
      completionSoundTitle: 'Ijwi ryo Kurangiza',
      completionSoundDesc: 'Rivugira iyo agenti irangije. Hitamo ihitamo hanyuma uyigerageze hano.',
      completionSoundPreview: 'Igerageza',
      title: 'Imenyesha',
      intro:
        "Imenyesha kavukire z'ibiro, zitandukanye n'ibimenyetso bya porogaramu. Izi ni iz'igikoresho — buri mudasobwa igumana igenamiterere ryayo.",
      enableAll: 'Emeza imenyesha',
      enableAllDesc: 'Akabuto gakuru. Kuyizimya bihisha imenyesha zose ziri hepfo.',
      focusedHint: 'Iburira ryo kurangiza riba gusa iyo OpenAmer iri inyuma.'
    },
    sections: {
      model: 'Moderi',
      chat: 'Kuganira',
      appearance: 'Isura',
      workspace: 'Ahantu ho gukorera',
      safety: 'Umutekano',
      memory: 'Ubwibuke & Imiterere',
      voice: 'Ijwi',
      advanced: 'Byateye imbere'
    },
    searchPlaceholder: {
      about: 'Ibyerekeye OpenAmer Desktop',
      config: 'Shakisha igenamiterere...',
      gateway: "Ihuza ry'irembo...",
      keys: 'Shakisha imfunguzo za API...',
      mcp: 'Shakisha seriveri za MCP...',
      sessions: 'Shakisha ibiganiro byabitswe...'
    },
    modeOptions: {
      light: {
        label: 'Umucyo',
        description: 'Ubuso bwa desktop burabagirana'
      },
      dark: {
        label: 'Umwijima',
        description: 'Ahakorerwa akazi hataraba cyane'
      },
      system: {
        label: 'Sisitemu',
        description: 'Kurikiza isura ya OS'
      }
    },
    appearance: {
      title: 'Imigaragarire',
      intro:
        "Izi ni ibyifuzo by'iyerekwa bya mudasobwa gusa. Uburyo bugenzura uburasira; insanganyamatsiko igenzura urutonde rw'amabara y'ishingiro n'imisusire y'ubuso bw'ibiganiro.",
      colorMode: "Uburyo bw'amabara",
      colorModeDesc: 'Hitamo uburyo buhoraho cyangwa ureke OpenAmer ikurikize igenamiterere rya sisitemu yawe.',
      toolViewTitle: "Kwerekana ihamagara ry'igikoresho",
      toolViewDesc:
        "Uburyo bworoshye buhisha amakuru mbisi y'igikoresho; ubuhanga bwerekana ibyinjijwe/ibisohoka byose.",
      uiScaleTitle: 'Igipimo cya UI',
      translucencyTitle: 'Umucyo unyuze mu idirishya',
      translucencyDesc: 'Reba desktop yawe unyuze mu idirishya ryose. macOS na Windows gusa.',
      backdropTitle: "Inyuma y'ibiganiro",
      backdropDesc: "Ishusho y'igishushanyo ififitse inyuma y'ibiganiro.",
      pet: {
        intro:
          "Fata mascot ya petdex ifite animasiyo iguruka hejuru y'porogaramu kandi yitabira ibyo OpenAmer ikora — yiruka mu gihe ibikoresho bikora, yishimira intsinzi, kandi yirakara ku makosa.",
        restartHint:
          "Inyamanswa zo mu rugo zikeneye gusubiramo vuba — porogaramu iri gukora yatangiye mbere y'uko iyi ngingo yongerwaho. Funga unongere ufungure OpenAmer, hanyuma ugaruke hano.",
        on: 'Birakora',
        off: 'Birazimye',
        scaleTitle: 'Ingano',
        scaleDesc: 'Hindura ingano ya mascot iguruka. Bikoreshwa ahantu hose ako kanya.',
        roamTitle: 'Kuzerera',
        roamDesc: 'Reka inyamanswa izerere mu idirishya yonyine igihe idakora.',
        chooseTitle: 'Hitamo inyamanswa',
        chooseDesc: 'Guhitamo imwe kuyishyiraho (niba bikenewe) no kuyigira ikora.',
        searchPlaceholder: 'Shakisha inyamanswa…',
        unreachable:
          'Ntibyashobotse kugera kuri galeri ya petdex. Reba umurongo wawe hanyuma wongere ufungure iyi paji.',
        installedTag: 'byashyizweho',
        generatedTag: 'Byakozwe',
        deleteBody: 'Ibi bisiba inyamanswa burundu — ntushobora kuyongera kuyishyiraho.',
        deleteConfirm: 'Siba',
        renameTitle: "Hindura izina ry'inyamanswa",
        renamePlaceholder: "Izina ry'inyamanswa yawe",
        renameSave: 'Bika',
        noneAvailable: 'Nta nyamanswa ibonetse yo gukora ubu.',
        turnOnFailed: 'Ntibyakunze gukangura inyamanswa.',
        turnOffFailed: 'Ntibyakunze kuzimya inyamanswa.',
        title: 'Inyamanswa yo mu rugo',
        noMatch: query => `Nta nsitu zihuye na "${query}".`,
        countCapped: (cap, total) => `Haragaragara ${cap} muri ${total} — andika kugira ngo ugabanye.`,
        count: n => `${n} itungo${n === 1 ? '' : 's'}.`,
        uninstall: name => `Kurusha ${name}`,
        delete: name => `Siba ${name}`,
        deleteTitle: name => `Siba ${name}?`,
        rename: name => `Hindura izina rya ${name}`,
        exportPet: name => `Ohereza ${name} hanze`,
        adoptFailed: slug => `Ntibashoboye kwakira ${slug}`,
        uninstallFailed: slug => `Ntibashoboye kurusha ${slug}`,
        renameFailed: slug => `Ntibashoboye guhindura izina rya ${slug}`,
        exportFailed: slug => `Ntibashoboye kohereza ${slug} hanze`
      },
      embedsTitle: 'Ibishyizwemo mu murongo',
      embedsDesc:
        "Ibyerekanwa byuzuye bikura ku masite y'abandi (YouTube, X, …). Baza bigaragaza ikimenyetso cy'ahantu kugeza wemeye buri rimwe; Buri gihe bibikura mu buryo bwikora; Bifunze bigumana amahuza asanzwe.",
      embedsAsk: 'Baza',
      embedsAlways: 'Buri gihe',
      embedsOff: 'Bifunze',
      product: 'Igicuruzwa',
      productDesc: "Ibikorwa by'igikoresho byoroshye kuri muntu n'incamake ngufi.",
      technical: 'Ibya tekiniki',
      technicalDesc: "Shyiramo ibintu by'igikoresho bibisi n'ibisubizo hamwe n'amakuru yo mu rwego rwo hasi.",
      themeTitle: 'Insanganyamatsiko',
      themeDesc: 'Amabara ya desktop gusa. Uburyo bwatoranyijwe bukoreshwa hejuru.',
      installTitle: 'Shyiramo uhereye kuri VS Code',
      installDesc:
        "Shyiraho ID y'inyongera yo kuri Marketplace (urugero: dracula-theme.theme-dracula) kugira ngo uhindure insanganyamatsiko y'amabara yayo mu mabara ya desktop.",
      installButton: 'Shyiramo',
      installing: 'Turashyiramo…',
      installError: 'Ntibyashobotse gushyiramo iyo nsanganyamatsiko.',
      removeTheme: 'Kuraho insanganyamatsiko',
      importedBadge: 'Byinjijwe',
      installPlaceholder: 'umwanditsi.iyongera',
      uiScaleDesc: (percent: number) =>
        `Yongera cyangwa ugabanye ingano y'inyandiko n'ibikoresho muri app yose. Cmd/Ctrl hamwe na +, - na 0 na byo bikora. Ubu: ${percent}%.`,
      embedsReset: (count: number) => `Subiza ku ntangiriro ${count} byemewe ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Byabitswe kuri profile ya ${profile} — buri profile ifite theme yayo.`,
      installed: name => `Yashyizweho “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Icyatsi cya neon ku mukara — teriminali ya matrix',
        ember: "Umutuku ushyushye n'umuringa — imeze y'ubucuzi",
        midnight: "Ubururu bwirabura-viole n'amabara y'inyongera akonje",
        mono: "Amabara y'ivu asukuye — bike kandi byibanze",
        openamer: "Amabara y'ikirahuri adafite ibara hamwe n'amabara y'ubururu ya OpenAmer",
        'openamer-2026': "Igrayo z'ibuye, ibintu biri kuwegerayo, mpangiro pill — ikigeragezo cya 2026",
        slate: "Ibururu y'uburakari bw'icyuma — ishimire igatandukanye ku mushyirizaji",
        'openamer-2027':
          "Ubuso bw'impapuro zikarishye, umukara w'obsidian, ikimenyetso kimwe cy'ubururu — urugero rwa 2027"
      },
      themeSearchPlaceholder: 'Shakisha imishusho yawe cyangwa iya VS Code Marketplace…',
      themeMarketplaceTag: 'Kuva kuri VS Code Marketplace'
    },
    config: {
      none: 'Nta na kimwe',
      noneParen: '(nta na kimwe)',
      builtinOnly: 'Ibiri mu porogaramu gusa',
      notSet: 'Ntibyashyizweho',
      commaSeparated: "indangagaciro zitandukanyijwe n'akato",
      loading: 'Gupakira igenamiterere rya OpenAmer...',
      emptyTitle: 'Nta cyo gushyiraho',
      emptyDesc: 'Iki gice nta igenamiterere rihindurwa rifite.',
      failedLoad: 'Gupakira igenamiterere byanze.',
      autosaveFailed: 'Kubika mu buryo bwikora byanze.',
      imported: 'Igenamiterere ryinjijwe.',
      invalidJson: "JSON y'igenamiterere ntariyo.",
      keepAwakeTitle: 'Komeza mudasobwa itarara',
      keepAwakeDesc:
        "Kubuza iyi mashini kuryama kugira ngo imirimo miremire cyangwa iy'ijoro ikomeze. Ikigaragaza gishobora kuguma gicyeye."
    },
    credentials: {
      pasteKey: 'Shyiraho urufunguzo',
      optional: 'Si ngombwa',
      enterValueFirst: 'Banza winjize agaciro.',
      couldNotSave: "Ntibyashobotse kubika umenyetso w'ubwemerere.",
      remove: 'Kuraho',
      getKey: 'Shaka urufunguzo',
      saving: 'Kubika',
      pasteLabelKey: label => `Shyiramo imfunguzo ya ${label}`
    },
    envActions: {
      credentialActions: "Ibikorwa by'ibyangombwa",
      manageInKeys: 'Genzura mu Mfunguzo za API',
      docs: 'Inyandiko',
      hideValue: 'Hisha agaciro',
      revealValue: 'Erekana agaciro',
      replace: 'Simbuza',
      set: 'Shyiraho',
      clear: 'Siba',
      actionsFor: label => `Ibikorwa bya ${label}`
    },
    gateway: {
      loading: "Gupakira amagenamiterere y'irembo...",
      unavailableTitle: "Amagenamiterere y'irembo ntashobora kuboneka",
      unavailableDesc: "Umuyoboro wa IPC wa desktop ntugaragaza amagenamiterere y'irembo.",
      title: "Ihuza ry'irembo",
      envOverride: 'Kurenga kwa env',
      intro:
        'OpenAmer Desktop itangira irembo ryayo rya hafi ku buryo busanzwe. Koresha irembo rya kure iyo ushaka ko iyi porogaramu igenzura OpenAmer backend isanzwe ikora ku yindi mashini cyangwa inyuma ya proxy yizewe. Hitamo umwirondoro hepfo kugira ngo uhe buri wese host ya kure.',
      appliesTo: 'Bikurikizwa kuri',
      allProfiles: 'Umwirondoro wose',
      defaultConnection: 'Ihuza risanzwe kuri buri mwirondoro utagira ihindurwa ryawo.',
      envOverrideTitle: "Impinduka z'ibidukikije zigenzura iyi session ya desktop.",
      envOverrideDesc:
        'Kuraho OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN kugira ngo ukoreshe igenamiterere ryabitswe hepfo.',
      cloudNoAgents: {
        before: 'Nta ma agent abonetse kuri iyi konti. Kora imwe muri',
        linkText: 'Portal ya OpenAmer',
        after: ', hanyuma uvugurure.'
      },
      cloudRefresh: 'Vugurura',
      cloudConnect: 'Huza',
      cloudConnecting: 'Guhuza…',
      cloudDiscoverFailed: 'Ntibyashobotse gutangiza ma agent ya OpenAmer Cloud',
      cloudConnectFailed: 'Ntibyashobotse guhuza na uwo agent',
      cloudSignInFailed: 'Kwinjira muri OpenAmer Cloud byanze',
      cloudSignedOutTitle: 'Wavuye muri OpenAmer Cloud',
      cloudSignedOutMessage: 'Session ya OpenAmer Cloud yasibwe.',
      cloudConnectedTitle: 'Byahuze',
      cloudConnectedPill: 'Byahuze',
      cloudAgentProvisioning: 'Turategura…',
      remoteUrlTitle: 'URL ya kure',
      remoteUrlDesc:
        "URL shingiro y'uburyo bw'inyuma bw'imbonerahamwe yo kure. Imbere y'inzira zishyigikiwe, urugero /openamer.",
      probing: 'Kureba uko iri rembo ryemeza…',
      probeError: 'Ntibyashobotse kugera kuri iri rembo. Reba URL — uburyo bwo kwemeza buzagaragara iyo risubije.',
      signedIn: 'Winjiye',
      signIn: 'Injira',
      signOut: 'Sohoka',
      authTitle: 'Kwemeza',
      authSignedInPassword:
        "Iyi rembo ikoresha izina ry'umukoresha n'ijambo ry'ibanga. Winjiye; iyi session yivugurura yikora.",
      authSignedInOauth: 'Iyi rembo ikoresha OAuth. Winjiye; iyi session yivugurura yikora.',
      authNeedsPassword:
        "Iyi rembo ikoresha izina ry'umukoresha n'ijambo ry'ibanga. Injira wemere iyi porogaramu ya mudasobwa.",
      tokenTitle: 'Token ya session',
      tokenDesc:
        "Token ya session y'imbonerahamwe ikoreshwa mu kugera kuri REST na WebSocket. Siga ubusa kugira ngo ugumane token yabitswe.",
      savedToken: 'yabitswe',
      pasteSessionToken: 'Shyiraho token ya session',
      testRemote: 'Gerageza kure',
      saveForRestart: 'Bika ku gutangira gukurikira',
      saveAndReconnect: 'Bika kandi wongere uhuze',
      diagnostics: 'Isuzuma',
      diagnosticsDesc: 'Erekana desktop.log mu mucunguzi wawe wa dosiye — birafasha iyo rembo inanirwa gutangira.',
      openLogs: 'Fungura logs',
      incompleteTitle: "Rembo y'akure ntizuzuye",
      incompleteSignIn: "Shyiramo URL y'akure kandi winjire mbere yo guhindukira ku kure.",
      incompleteToken: "Shyiramo URL y'akure na token ya session mbere yo guhindukira ku kure.",
      incompleteSignInTest: "Shyiramo URL y'akure kandi winjire mbere yo kugerageza.",
      incompleteTokenTest: "Shyiramo URL y'akure na token ya session mbere yo kugerageza.",
      sshHostPickTitle: 'Uwakira',
      sshHostPickDesc: "Izina ry'Uwakira riva muri ~/.ssh/config, cyangwa Guhanga kugira ngo wandike.",
      sshHostCustom: "Guhanga (andika n'ukuboko)…",
      sshUserTitle: 'Umukoresha',
      sshUserDesc: 'Ubusa = ~/.ssh/config cyangwa umukoresha wawe ubu.',
      sshUserPlaceholder: 'biva muri ~/.ssh/config',
      sshPortTitle: 'Icyambu',
      sshPortDesc: 'Ubusa = 22 cyangwa icyambu cya ~/.ssh/config.',
      sshKeyTitle: "Dosiye y'indangamuntu",
      sshKeyDesc: "Inzira y'urufunguzo bwite. Ubusa = ssh-agent cyangwa ~/.ssh/config.",
      sshOpenAmerPathTitle: 'Inzira ya OpenAmer (si ngombwa)',
      sshOpenAmerPathDesc: 'Inzira yuzuye ya porogaramu openamer yo kuri kure. Ubusa = kuyimenya nyine.',
      sshOpenAmerPathPlaceholder: 'Kumenya nyine',
      sshTestConnection: 'Gupima SSH',
      sshConnect: 'Huza',
      sshButtonsHint: 'Kubika bikoreshwa mu gutangira gukurikira. Huza yongera guhuza ubu.',
      sshIncompleteHost: 'Andika uwakira wa SSH mbere yo guhuza.',
      sshErrUnreachable:
        'Ntibishobotse kugera kuri uwo uwakira ukoresheje SSH. Reba uwakira, icyambu, na netiweki yawe.',
      sshErrAuth:
        'Kwemeza SSH byanze. Shiramo urufunguzo rwawe muri ssh-agent (ssh-add) cyangwa ushyireho IdentityFile muri ~/.ssh/config — OpenAmer itangiza ssh nta gutegereza ibisubizo.',
      sshErrHostKey:
        "Urufunguzo rw'uwakira RWAHINDUTSE kuva ubwo wahuzaga bwa nyuma. Emeza ko ari byo wateganyije, hanyuma ukoreshe ssh-keygen -R <host> wongere uhuze.",
      sshErrNotInstalled:
        'OpenAmer ntabwo yashyizwe kuri host iri kure. Yishyireyo (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) cyangwa ushyireho inzira ya OpenAmer.',
      sshErrPlatform:
        'Urubuga rwa kure ntirwemewe. Uburyo bwa SSH bwa OpenAmer Desktop bukora kuri Linux, macOS, na Windows host zo kure.',
      sshErrTimeout: 'Ihuza SSH ryarenze igihe. Host ishobora kuba idagerwaho cyangwa yasinziriye.',
      sshErrUpdateRequired: 'Vugurura OpenAmer kuri host iri kure mbere yo guhuza na Desktop SSH.',
      sshErrUnknown: 'Ihuza SSH ryanze.',
      modeTitle: 'Uburyo bwo guhuza',
      localTitle: 'Irembo ryaho',
      localDesc: "Tangiza backend y'ibanga ya OpenAmer kuri localhost. Ni iyisanzwe kandi ikora nta interineti.",
      inheritTitle: 'Koresha irembo risanzwe',
      inheritDesc: "Kuraho ihindurwa ry'iyi profili ukoreshe ihuzwa risanzwe.",
      remoteTitle: 'Irembo rya kure',
      remoteDesc: 'Huza iyi shell yo kuri mudasobwa na backend ya OpenAmer iri kure.',
      remoteAuthHint:
        "Irembo rikorera kuri interineti rikoresha OAuth cyangwa izina ry'ukoresha n'ijambo ry'ibanga; iryikorewe aho riri rishobora gukoresha token y'igihe.",
      cloudDesc: 'Injira rimwe muri OpenAmer Cloud uhitemo agent iri kuri konti yawe — nta URL yo kwomeka.',
      cloudSignIn: 'Injira muri OpenAmer Cloud',
      cloudSignedIn: 'Winjiye muri OpenAmer Cloud',
      cloudNeedsSignIn: 'Injira muri OpenAmer Cloud kugira ngo ubone agents ziri kuri konti yawe.',
      cloudSignedInDesc: 'Winjiye. Hitamo agent hepfo; session ihita yisubiramo.',
      cloudAgentsTitle: 'Agents zawe',
      cloudOrgPickerTitle: 'Hitamo umuryango',
      cloudOrgSelect: 'Hitamo',
      cloudOrgChange: 'Hindura umuryango',
      cloudLoadingAgents: 'Kurekura abakozi bawe…',
      enterUrlFirst: 'Banza winjize URL ya kure.',
      restartingTitle: 'Guhuza na gateway biri gutangira bushya',
      savedTitle: 'Igenamiterere rya gateway ryabitswe',
      restartingMessage: 'OpenAmer Desktop izongera guhuza ikoresheje igenamiterere ryabitswe — shell iguma ifunguye.',
      savedMessage: 'Byabitswe kugira ngo bikoreshwe mu gutangira gutaha.',
      reachableTitle: 'Gateway yo kure irahari',
      signedOutTitle: 'Wasohotse',
      signedOutMessage: 'Icyifuzo cya gateway yo kure cyasibwe.',
      failedLoad: 'Igenamiterere rya gateway nticyashoboye gutangira',
      signInFailed: 'Kwinjira nticyakunze',
      signOutFailed: 'Gusohoka nticyakunze',
      testFailed: 'Igeragezwa rya gateway yo kure ntiryakunze',
      applyFailed: 'Ntibyashobotse gushyira mu bikorwa igenamiterere rya gateway',
      saveFailed: 'Ntibyashobotse kubika igenamiterere rya gateway',
      sshTitle: 'Huza ukoresheje SSH',
      sshDesc:
        'OpenAmer itangizwa kuri kure hakoreshejwe SSH hanyuma ikanyuzwa mu mwobo ugana muri iyi porogaramu — nta kintu ugomba gutangiza cyangwa gushyira ahagaragara wowe ubwawe. Bisaba ko SSH ikoresheje urufunguzo iba ikora kuri host.',
      sshTrustHint:
        'Urufunguzo rwa mbere rwa host rwagaragajwe rwizewe kandi rwashyizweho; impinduka zinyuma zinanirwa gukomeza.',
      sshHostDesc: 'user@host, cyangwa izina rya Host riva muri ~/.ssh/config.',
      sshHostPick: 'Hitamo umubatabuzi…',
      cloudTitle: 'Igicu cya OpenAmer',
      cloudSignInTitle: 'Igicu cya OpenAmer',
      sshHostTitle: 'Uwakira',
      profileConnection: profile =>
        `Connection ikoreshwa gusa iyo “${profile}” ariyo profile ikoreshwa. Hitamo 'Koresha gateway isanzwe' kugira ngo ukuresheho.`,
      cloudOrgRole: role => `Uruherere: ${role}`,
      cloudConnectedTo: name => `Yahuza na ${name}.`,
      cloudStatusLabel: status => `Imimerere: ${status}`,
      signInWith: provider => `Yinjire ukoresheje ${provider}`,
      authNeedsOauth: provider =>
        `Iyi gateway ikoresha OAuth. Yinjire ukoresheje ${provider} kugira ngo wemere this desktop app.`,
      existingToken: value => `Token isanzwe ${value}`,
      connectedTo: (baseUrl, version) => `Yahuza na ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Yagezweho: ${host} (${platform}) — OpenAmer yabonwe`
    },
    keys: {
      loading: "Turazamura API keys n'ibyangombwa...",
      failedLoad: 'API keys zanze kuzamuka',
      empty: 'Nta kintu cyarashyizweho muri iki cyiciro.'
    },
    mcp: {
      loading: 'Turazamura seriveri za MCP...',
      failedLoad: 'Igenamiterere rya MCP ryanze kuzamuka',
      nameRequiredTitle: 'Izina rirakenewe',
      nameRequiredMessage: "Ha iyi seriveri ya MCP urufunguzo rw'igenamiterere.",
      objectRequired: 'Igenamiterere rya seriveri rigomba kuba JSON object',
      invalidJson: 'MCP JSON ntibemewe',
      saveFailed: 'Kubika byanze',
      removeFailed: 'Gukuraho byanze',
      gatewayUnavailableTitle: 'Gateway ntiboneka',
      gatewayUnavailableMessage: 'Ongera uhuze gateway mbere yo kuzamura MCP.',
      reloadedTitle: 'Ibikoresho bya MCP byazamuwe',
      reloadedMessage: "Schema nshya z'ibikoresho zirakoreshwa mu biganiro bishya.",
      reloadFailed: 'Kongera gutangiza MCP byanze',
      savedTitle: 'Seriveri ya MCP yabitswe',
      newServer: 'Seriveri nshya',
      reload: 'Kongera gutangiza MCP',
      reloading: 'Turakongera gutangiza...',
      emptyTitle: 'Nta seriveri za MCP',
      emptyDesc: 'Ongeraho seriveri ya stdio cyangwa HTTP kugira ngo werekane ibikoresho bya MCP.',
      disabled: 'Byahagaritswe',
      editServer: 'Hindura seriveri',
      name: 'Izina',
      serverJson: 'JSON ya seriveri',
      remove: 'Kuraho',
      saveServer: 'Bika seriveri',
      test: 'Gerageza ihuriro',
      testing: 'Turagerageza...',
      testFailed: 'Ihuriro ryanze',
      tabServers: 'Seriveri',
      tabCatalog: 'Katologu',
      catalogLoading: 'Turakura katologu ya MCP...',
      catalogLoadFailed: 'Gupakira katologu ya MCP byanze',
      catalogEmpty: 'Nta byanditswe muri kataloge bihari.',
      catalogInstalled: 'Byashyizweho',
      catalogEnabled: 'Birakoreshwa',
      catalogNeedsInstall: 'Bisaba kubakwa',
      catalogInstall: 'Shyiraho',
      catalogInstalling: 'Turashyiraho...',
      catalogEnvRequired: 'Uzuza ibisabwa mbere yo gushyiraho.',
      statusConnecting: 'Turihuza…',
      statusNeedsAuth: 'Bisaba kwemeza',
      statusError: 'Ikosa',
      statusOff: 'Birazimitse',
      allServers: 'Seriveri zose',
      authenticatedTitle: 'Byemejwe',
      waitingForBrowser: 'Turategereje mushakisha…',
      authenticate: 'Emeza',
      unsavedConnect: 'Ntibyabitswe — bika mcp.json kugira ngo uhuze.',
      noOutput: 'Nta bisohoka bihari.',
      savedMessage: name => `${name} bizatangira gukurikizwa MCP yongeye gutangizwa.`,
      testOk: count => `Byahagaritswe — ${count} tool${count === 1 ? '' : 's'} bihakanye`,
      enableServer: name => `Yunganize ${name}`,
      disableServer: name => `Kurusha ${name}`,
      serverEnabled: name => `${name} byakoreshejwe — bizakurikizwa mu mikoro mishya.`,
      serverDisabled: name => `${name} byahagaritswe — bizakurikizwa mu mikoro mishya.`,
      toggleFailed: name => `Kugira ngo uhindure ${name} byaranze`,
      catalogInstallStarted: name => `Kushyira ${name} mu nshuro... bizakora kuri session nshya iyo birangiye.`,
      catalogInstallFailed: name => `Kushyira ${name} mu nshuro byaranze`,
      catalogEnvPrompt: name => `${name} bisaba amakuru yo kwinjira`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} byakoreshejwe`,
      authenticatedMessage: (server, count) => `${server}: ibikoresho ${count}`,
      enableTool: tool => `Yunganize ${tool}`,
      disableTool: tool => `Kurusha ${tool}`
    },
    model: {
      loading: "Turashakisha imiterere y'icyitegererezo...",
      appliesDesc:
        "Bikoreshwa kuri sesiyo nshya. Koresha umutori w'icyitegererezo mu mwanditsi kugira ngo uhindure ikiganiro gikora vuba.",
      provider: 'Utanga',
      model: 'Modeli',
      applying: 'Gushyira mu bikorwa...',
      defaultsLabel: 'Ibisanzwe',
      reasoning: 'Gutekereza',
      reasoningOff: 'Birazimye',
      defaultsFailed: 'Kubika ibisanzwe bya modeli byanze',
      auxiliaryTitle: 'Modeli zifasha',
      resetAllToMain: 'Subiza byose kuri nyamukuru',
      auxiliaryDesc:
        "Imirimo y'ubufasha ikoresha modeli nyamukuru ku buryo busanzwe. Tanga modeli yihariye ku murimo uwo ari wo kugira ngo uyihindure.",
      setToMain: 'Shyira kuri nyamukuru',
      change: 'Hindura',
      autoUseMain: 'byikora · koresha modeli nyamukuru',
      providerDefault: "(ibisanzwe by'umutanga)",
      fallbackAdd: 'Ongeraho ubusubizo',
      fallbackEmpty: "Nta modeli z'ubusubizo — modeli isanzwe irakoreshwa keretse inaniranye.",
      notInCatalog: "ntiri ku rutonde rwa modeli z'uyu mutanga — guhamagara bishobora gusubira ku busubizo.",
      tasks: {
        vision: {
          label: 'Kureba',
          hint: "Isesengura ry'ishusho"
        },
        web_extract: {
          label: 'Gukuramo urubuga',
          hint: "Incamake y'urupapuro"
        },
        compression: {
          label: 'Kugabanya ingano',
          hint: 'Kugabanya ibiri mu mwanya'
        },
        skills_hub: {
          label: "Ikigo cy'ubuhanga",
          hint: 'Gushakisha ubuhanga'
        },
        approval: {
          label: 'Kwemeza',
          hint: 'Kwemeza byikora mu bwenge'
        },
        mcp: {
          hint: "Gutunganya inzira y'ibikoresho bya MCP",
          label: 'MCP'
        },
        title_generation: {
          label: 'Gukora umutwe',
          hint: "Imitwe y'ibiganiro"
        },
        curator: {
          label: 'Umucunguzi',
          hint: "Isuzuma ry'ikoreshwa ry'ubuhanga"
        }
      },
      moaDesc:
        "Hindura ibisanzwe bishingiye kugira ngo bigaragare nk'imodeli munsi y'um provider wa Mixture of Agents. Ibyakanyamaso ni icyo gukora — igena gukora buri gahunda y'ikoresho ry'ibikoresho, n'igiciro cyinshi cy'igihe gishyikirizwa provider ye.",
      staleAux: (count, names, provider) =>
        `${count} umurimo w'inyongera${count === 1 ? '' : 's'} (${names}) uracyakoreshwa kuri ${provider}, si moderi yawe y'ibanze.`,
      otherProviders: 'abandi provider',
      setDefault: 'Shyiraho ibisanzwe',
      addPreset: 'Ongero ibisanzwe',
      addReference: "Ongero modeli y'icyerefero",
      aggregator: 'Ibyakanyamaso'
    },
    providers: {
      disconnectInTerminal: 'Kureka (bikora itegeko ryo gukura muri terminal)',
      removedTitle: 'Konti yakuweho',
      noProviderKeys: "Nta mfunguzo za API z'abatanga ziboneka.",
      searchKeys: 'Shakisha abatanga…',
      noKeysMatch: "Nta batanga bahuye n'ibyo ushakisha.",
      localEndpoint: {
        title: 'Endpoint yaho / yihariye',
        description:
          "Erekana OpenAmer kuri endpoint iyo ari yo yose ihuye na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, n'ibindi)."
      },
      loading: 'Turazamura abatanga...',
      disconnect: 'Kureka guhuza',
      connectAccount: 'Huza konti',
      haveApiKey: 'Ufite urufunguzo rwa API aho kwinjira?',
      intro:
        'Injira ukoresheje iyandikishe — nta rufunguzo rwa API rwo kwandukura. OpenAmer ikora kwinjira mu mushakishamakuru mu mwanya wawe, hano mu porogaramu.',
      connected: 'Byahujwe',
      collapse: 'Kunyunyuza',
      connectAnother: 'Huza undi mutanga serivisi',
      otherProviders: 'Abandi batanga serivisi',
      removeConfirm: provider => `Kurusha ${provider}?`,
      removeExternalGeneric: provider => `${provider} bicungwa na CLI yabyo — bikureyo.`,
      removeKeyManaged: provider => `${provider} bigenwa hakoreshejwe urufunguzo rwa API. Bikure mu Mfunguzo za API.`,
      removeTerminalConfirm: (provider, command) =>
        `Kuvana ${provider}? Ibi bizakoresha "${command}" muri terminal kugira ngo bisibe imfunguzo.`,
      removeTerminalRunning: provider => `Kurikiza ${provider} disconnect muri terminal…`,
      removedMessage: provider => `${provider} yakuweho.`,
      failedRemove: provider => `Ntibashoboye kurusha ${provider}`
    },
    sessions: {
      loading: 'Turazamura ibiganiro byabitswe…',
      archivedTitle: 'Ibiganiro byabitswe',
      emptyArchivedTitle: 'Nta kiganiro cyabitswe',
      emptyArchivedDesc: 'Bika ikiganiro kugira ngo ugihishe hano.',
      unarchive: 'Kura mu bibitswe',
      deletePermanently: 'Siba burundu',
      restored: 'Byagaruwe',
      autoArchiveTitle: 'Bika ibiganiro bitagezweho byikora',
      autoArchiveDesc:
        'Bika ibiganiro utakoresheje igihe kirekire byikora. Ibiganiro byashyizwe hejuru ntibibikwa na rimwe, kandi nta kintu gisibwa — ibiganiro byabitswe bimuka hano gusa.',
      autoArchiveDaysLabel: 'Bika nyuma ya',
      autoArchiveDaysUnit: 'iminsi utakoresheje',
      autoArchiveFailed: 'Ntibyashobotse kuvugurura ububiko bwikora',
      defaultDirTitle: "Ububiko busanzwe bw'umushinga",
      defaultDirDesc:
        'Ibiganiro bishya bitangira muri iyi dosiye keretse uhisemo indi. Siga bidashyizweho kugira ngo ukoreshe ububiko bwawe.',
      change: 'Hindura',
      choose: 'Hitamo',
      clear: 'Siba',
      notSet: 'Ntibyashyizweho',
      failedLoad: 'Ntibyashobotse gupakira ibiganiro byabitswe',
      unarchiveFailed: 'Gukura mu bubiko byanze',
      deleteFailed: 'Gusiba byanze',
      updateDirFailed: 'Ntibyashobotse kuvugurura ububiko busanzwe',
      clearDirFailed: 'Ntibyashobotse gusiba ububiko busanzwe',
      archivedIntro:
        "Ibiganiro byabitswe ntibigaragara mu rubari rw'ibyuma ariko bigumana ubutumwa bwabyo bwose. Kanda Ctrl/âŒ˜ ku kiganiro kiri mu rubari rw'ibyuma kugira ngo ubibike.",
      defaultDirUpdated:
        "Ububiko bw'imishinga busanzwe bwavuguruwe â€” tangiza ikiganiro gishya (Ctrl/âŒ˜+N) kugira ngo bishyire mu bikorwa",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Siba burundu "${title}"? Ibi ntibishobora gusubizwa.`,
      defaultsTo: label => `Isanzwe ari ${label}.`
    },
    toolsets: {
      loadingConfig: 'Gupakira igenamiterere',
      savedTitle: 'Icyemezo cyabitswe',
      removedTitle: 'Icyemezo cyakuweho',
      set: 'Shyiraho',
      notSet: 'Ntibyashyizweho',
      selectedTitle: 'Umutanga yahiswemo',
      failedLoad: "Ntibyashobotse gupakira igenamiterere ry'igikoresho",
      noProviderOptions:
        "Iyi seti y'ibikoresho nta mahitamo y'abatanga ifite — iyemerere ikorane n'igenamiterere ryawe ririho.",
      noProviders: "Nta batanga serivisi bahari kuri iyi seti y'ibikoresho ubu.",
      ready: 'Byiteguye',
      needsSignIn: 'Bisaba kwinjira',
      needsSetup: 'Bisaba gushyiraho',
      openamerIncluded: 'Biri mu abonement ya OpenAmer — injira muri OpenAmer Portal kugira ngo ubikoreshe.',
      openamerAuthNeededTitle: 'Injira muri OpenAmer Portal',
      openamerAuthSignIn: 'Injira',
      openamerAuthDoneTitle: 'OpenAmer Portal yahujwe',
      openamerAuthDoneMessage: "Ibikoresho by'inyuma by'abonement yawe ubu bikora.",
      openamerAuthFailed: 'Kwinjira muri OpenAmer Portal ntibyarangiye',
      noApiKeyRequired: 'Nta funguzo ya API isabwa.',
      postSetupInstalledHint: 'Byashyizweho. Ongera gushyiraho gusa niba hari ikitakora.',
      postSetupRun: 'Tangiza gushyiraho',
      postSetupRerun: 'Ongera gushyiraho',
      postSetupInstalled: 'Byashyizweho',
      postSetupRunning: 'Biracyashyirwaho…',
      postSetupStarting: 'Biratangira…',
      postSetupCompleteTitle: 'Gushyiraho byarangiye',
      postSetupErrorTitle: 'Gushyiraho byarangiye ariko hari amakosa',
      webCapabilityUnset: 'Ntibyashyizweho',
      webUseForSearch: 'Koresha mu Gushakisha',
      webUseForExtract: 'Koresha mu Kubikuza',
      webUsedForSearch: "Backend y'ishakisha",
      webUsedForExtract: 'Backend yo kubikuza',
      loadingModels: 'Turashyira urutonde rwa moderi...',
      modelSectionTitle: 'Moderi',
      modelInUse: 'Irakoreshwa',
      modelDefault: 'Mburabuzi',
      modelInactiveHint: 'Hitamo iyi backend mbere kugira ngo uhindure moderi yayo.',
      modelSelectedTitle: 'Moderi yahiswemo',
      terminalBackend: {
        sectionTitle: "Backend y'ibikorwa",
        loading: "Turi kugenzura backend z'ibikorwa…",
        failedLoad: 'Ntibyashobotse gutangiza backend za terminal',
        ready: 'Byiteguye',
        needsSetup: 'Bisaba gutegurwa',
        unavailable: 'Ntibiboneka',
        inUse: 'Irakoreshwa',
        selectedTitle: 'Backend yahiswemo',
        needsSetupHint: 'Ushobora guhitamo iyi backend ubu — amabwiriza azananirwa kugeza gutegurwa birangiye.',
        selectedMessage: backend =>
          `Amategeko ya Terminal ubu akorera binyuze muri ${backend}. Bikoreshwa mu bihe bishya.`,
        failedSelect: backend => `Byashyizeye guhitamo ${backend}`
      },
      savedMessage: key => `${key} yavuguruwe.`,
      removedMessage: key => `${key} yakuweho.`,
      failedSave: key => `Kubika ${key} byaranze`,
      failedRemove: key => `Kurusha ${key} byaranze`,
      failedReveal: key => `Kugaragaza ${key} byaranze`,
      removeConfirm: key => `Kurusha ${key} muri .env?`,
      selectedMessage: provider => `${provider} ubu irakora.`,
      failedSelect: provider => `Guhitamo ${provider} byaranze`,
      openamerAuthNeededMessage: provider => `${provider} yabitswe ariko ntizakora utarinjiye ku rubuga rwa OpenAmer.`,
      postSetupHint: step =>
        `Iyi backend isaba gushyirwa mu nshuro rimwe (${step}). Ikora kuri iyi mashini — ishobora gutwara iminota mike.`,
      postSetupCompleteMessage: step => `${step} yashyizwemo.`,
      postSetupErrorMessage: step => `Reba log ya ${step}.`,
      postSetupFailed: step => `Kugenza setup ya ${step} byaranze`,
      webSearchActive: backend => `Shakisha: ${backend}`,
      webExtractActive: backend => `Kurura: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ubu icunga ${capability} byo ku rubuga.`,
      failedSelectCapability: provider => `Byashyizeye gushyiraho ${provider}`,
      modelCount: count => `Modeli ya ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ikoreshwa mu byiciro bishya.`,
      failedSelectModel: model => `Byashyizeye guhitamo ${model}`
    },
    about: {
      versionUnavailable: 'Verisiyo ntiboneka',
      updates: 'Amavugurura',
      checkNow: 'Reba ubu',
      checking: 'Kugenzura…',
      seeWhatsNew: 'Reba ibishya',
      updateNow: 'Vugurura ubu',
      releaseNotes: 'Ibyavuguruwe',
      onLatest: 'Uri kuri verisiyo nshya.',
      installing: 'Hari ivugurura ririmo kwishyirwa.',
      cantUpdate: 'Iyi verisiyo ntishobora kwivugurura mu porogaramu.',
      cantReach: "Ntitwabashije kugera kuri seriveri y'ivugurura.",
      tapCheck: 'Kanda "Reba ubu" ushake amavugurura.',
      justNowSuffix: '· nonaha',
      automaticUpdates: 'Amavugurura yikora',
      automaticUpdatesDesc:
        'OpenAmer igenzura amavugurura mu buryo bwikora mu nda, kandi ikumenyesha iyo ivugurura rigeze.',
      never: 'nta na rimwe',
      justNow: 'nonaha',
      heading: 'OpenAmer yo kuri mudasobwa',
      version: value => `Verisiyo ${value}`,
      updateReady: count => `Update nshya yageze (${count} ihinduka${count === 1 ? '' : 's'} zirimo).`,
      lastChecked: age => `Yagezweho bwa nyuma ${age}`,
      branchCommit: (branch, commit) => `Ishami ${branch} · Iyemeza ${commit}`,
      minAgo: count => `Hashize iminota ${count}`,
      hoursAgo: count => `Hashize amasaha ${count}`,
      daysAgo: count => `Hashize iminsi ${count}`
    },
    plugins: {
      empty: "Nta byongerwa by'ibiro bishyizweho.",
      kinds: {
        bundled: 'bifatanijwe',
        disk: 'kuri disiki',
        runtime: "igihe cy'ikorwa"
      },
      title: 'Ibyongera bya desktop',
      blurb:
        "Ibinyongera bya UI bipakiwe muri iyi porogaramu — bifatanijwe n'ubwubatsi, cyangwa bishyizwe mu dosiyeri ya desktop-plugins (harimo n'izo OpenAmer yandika). Guhagarika bikuraho plugin ako kanya kandi bikomeza kubaho nyuma yo kongera gutangira.",
      openFolder: "Fungura dosiyeri y'ibyongera",
      rescan: 'Ongera usuzume',
      reveal: 'Garagariza mu mucungerezi wa dosiye',
      enable: 'Emera',
      disable: 'Hagarika',
      failed: 'Byanze',
      count: n => `${n} byashyizwemo`,
      manage: 'Kurega plugins za agent'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Amahuriro yihariye',
      delete: 'Siba ihuriro',
      emptyTitle: 'Nta mahuriro yihariye',
      emptyDesc: 'Ongeraho ihuriro rihuye na OpenAI hepfo.',
      providerId: "ID y'utanga serivisi",
      endpointUrl: "URL y'ihuriro",
      defaultModel: 'Moderi isanzwe',
      apiKey: 'Urufunguzo rwa API',
      useForNewChats: 'Koresha mu biganiro bishya',
      discover: 'Tambura imodero',
      newEndpoint: 'Endi pointi nshya'
    },
    computerUse: {
      checking: 'Kugenzura imyitirire ya Computer Use…',
      installHint: 'Inshyiramo backend ya cua-driver hano hasi kugira iyi mashine.',
      screenRecording: 'Kwandika ekran',
      driverHealth: "Ubumwe bw'umushusho",
      ready: 'Computer Use irashyira. Saba agenti gufata porogaramu no kuhitamo hano hothere.'
    },
    uninstall: {
      dangerZone: "Agasimbo k'akaga",
      confirm: 'Emeza gukuramo',
      action: 'Kuramo OpenAmer',
      guiTitle: 'Kuramo GUI ya Chat gusa',
      guiDesc: "Remo porogaramu y'desktop. Agenti ya OpenAmer, imyitirire yawe, n'ibiganiro byose birabikira.",
      guiConsequence: "GUI ya Chat y'desktop (porogaramu iyi n'ibidata byayo)",
      liteTitle: 'Kuramo GUI + agenti, ubike ibidata byanjye',
      liteDesc:
        "Remo porogaramu n'agenti ya OpenAmer, ariko ubike imyitirire, ibiganiro, n'ibinyamakemwa by'ukubikira nyuma.",
      liteConsequence: "GUI ya Chat n'agenti ya OpenAmer (imyitirire, ibiganiro, n'ibinyamakemwa birabikira)",
      fullTitle: 'Kuramo byose',
      fullDesc:
        "Remo porogaramu, agenti, n'ibidata byose by'umukoresha - imyitirire, ibiganiro, imirimo yateganyijwe, ibinyamakemwa, amakuru.",
      fullConsequence:
        "BYOSE - GUI ya Chat, agenti ya OpenAmer, n'imbi wose w'imyitirire, ibiganiro, ibinyamakemwa, n'amakuru yawe"
    },
    billingUi: {
      threshold: 'Umwero',
      thresholdAria: 'Umwero wo kuzuzwa byikora',
      reloadTo: 'Zuzamo kugeza kuri',
      reloadToAria: 'Amafaranga yo kuzuzwa byikora kugeza kuri',
      turnOffQuestion: 'Gufunga kuzuzwa byikora?',
      turnOff: 'Funga',
      disable: 'Hagarika',
      openVerification: 'Fungura urupapuro rwo kwemeza',
      dismiss: 'Hakana',
      waiting: 'Gutegereza ihuriro ryo kwemeza…',
      verifyToContinue: 'Emeza kugira ngo ukomeze',
      openPortal: 'Fungura urubuga',
      currentPlan: 'Gahunda iriho',
      scheduled: 'Byateganyijwe',
      downgrade: 'Kugabanya',
      backToBilling: 'Subira ku kwishyura',
      plans: 'Gahunda',
      noPlans: 'Nta gahunda zihari zo guhindukiraho ubu.',
      tryAgain: 'Gerageza ukundi'
    },
    memoryProvider: {
      loadFailed: error => `Igenamiterere ry'umutanga w'ububiko bw'ibuka ntiryashoboye gupakira: ${error}`,
      retry: 'Ongera ugerageze',
      loading: "Gupakira igenamiterere ry'umutanga w'ububiko bw'ibuka...",
      settingsTitle: label => `Igenamiterere rya ${label}`,
      pillSet: label => `${label} yashyizweho`,
      pillUnset: label => `${label} ntiyashyizweho`,
      fullConfig: 'Igenamiterere ryuzuye…'
    }
  },
  skills: {
    skillArchivedTitle: 'Ubuhanga bwarabitswe',
    skillArchivedMessage: 'Bishobora kugarurwa ukoresheje openamer curator restore.',
    hub: {
      searchPlaceholder: "Shakisha mu ihuriro ry'ubuhanga",
      search: 'Shakisha',
      searching: 'Gushakisha...',
      connectingHubs: "Guhuza n'ibihuriro by'ubuhanga...",
      connectedHubs: 'Ibihuriro byahujwe:',
      featured: 'Ubuhanga bwatoranyijwe',
      landingHint:
        "Shakisha mu ihuriro urebe ubuhanga bushobora kwishyirwa mu buryo buva ku rutonde rwemewe, GitHub, n'amasoko y'abaturage.",
      noResults: 'Nta buhanga buhuye nabwo bwabonetse mu ihuriro.',
      installed: 'Byashyizweho',
      install: 'Shyiraho',
      installing: 'Gushyiraho...',
      uninstall: 'Kuraho',
      uninstalling: 'Gukuraho...',
      updateAll: 'Vugurura ibyashyizweho',
      updating: 'Guvugurura...',
      preview: 'Reba mbere',
      scan: 'Sikana',
      scanning: 'Gusikana...',
      close: 'Funga',
      files: 'Amadosiye',
      noReadme: 'Ubu bumenyi ntibufite ibyo kureba bya SKILL.md.',
      trust: {
        builtin: 'Byubatswe',
        trusted: 'Byizewe',
        community: 'Umuryango'
      },
      verdictSafe: 'Nta kaga',
      verdictCaution: 'Iburira',
      verdictDangerous: 'Biteye akaga',
      policyAllow: 'Gushyiraho byemewe',
      policyAsk: 'Suzuma mbere yo gushyiraho',
      policyBlock: 'Gushyiraho byabujijwe na politiki',
      noFindings: "Nta bibazo by'umutekano byabonetse.",
      updateStarted: 'Kuvugurura ubumenyi bwashyizweho...',
      actionFailed: "Igikorwa cy'ubumenyi cyananiranye",
      actionLog: 'Ibyakozwe',
      loadFailed: "Hub y'ubumenyi ntiyashoboye gupakira",
      previewFailed: "Ishusho y'ubumenyi yananiranye",
      scanFailed: "Isuzuma ry'umutekano ryananiranye",
      searchFailed: 'Gushakisha mu hub byananiranye',
      resultCount: (count, ms) => `${count} ibisubizo${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Igihe cyarangiye: ${sources}`,
      findings: count => `${count} ibyabonetse${count === 1 ? '' : 's'}`,
      installStarted: name => `Ishyirwamo rya ${name}...`,
      uninstallStarted: name => `Gukuramo ${name}...`
    },
    tabSkills: 'Ubuhanga',
    tabToolsets: 'Ibikoresho',
    tabHub: 'Genzura Hub',
    all: 'Byose',
    searchSkills: 'Shakisha ubuhanga...',
    searchToolsets: 'Shakisha ibikoresho...',
    refresh: 'Vugurura ubuhanga',
    refreshing: 'Biravugurura ubuhanga',
    loading: 'Biratwara ubushobozi...',
    noSkillsTitle: 'Nta buhanga bwabonetse',
    noSkillsDesc: 'Gerageza gushakisha byagutse cyangwa icyiciro gitandukanye.',
    noToolsetsTitle: "Nta seti z'ibikoresho zabonetse",
    noToolsetsDesc: 'Gerageza gushakisha byagutse.',
    noDescription: 'Nta nsobanuro.',
    configured: 'Byashyizweho',
    needsKeys: 'Bikeneye imifunguzo',
    visionModelHint:
      "Vision ikoresha iyindi miterere y'icyitegererezo cyawe y'inyongera — icyitegererezo gishoboye amashusho gihitirwa aho, ntabwo ari kuri buri mutanga hano.",
    visionModelLink: "Hitamo icyitegererezo cy'amashusho muri Igenamiterere → Icyitegererezo",
    skillsLoadFailed: 'Gupakira ubuhanga byanze',
    toolsetsRefreshFailed: 'Kuvugurura ibikoresho byanze',
    skillEnabled: 'Ubuhanga bwashyizweho',
    skillDisabled: 'Ubuhanga bwahagaritswe',
    toolsetEnabled: 'Ibikoresho byashyizweho',
    toolsetDisabled: 'Ibikoresho byahagaritswe',
    sortMostUsed: 'Bikoreshwa cyane',
    sortMostUsedDesc: '↓ Bikoreshwa cyane',
    sortLeastUsedAsc: '↑ Bikoreshwa gake',
    enableAll: 'Shyiraho byose',
    disableAll: 'Hagarika byose',
    disableUnused: 'Hagarika bitakoreshwa',
    bulkNoChange: 'Nta cyo guhindura.',
    provenance: {
      agent: 'Byize',
      bundled: 'Byubakiwe mu',
      hub: 'Ihuriro'
    },
    changesApplyNewSessions: 'Impinduka zikurikizwa muri sesiyo nshya.',
    skillUpdated: 'Ubuhanga bwavuguruwe',
    edit: 'Hindura',
    archive: 'Ububiko',
    sortAlpha: 'A kugeza Z',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Amatsinda y'ibikoresho ${enabled}/${total} arakora`,
    configureToolset: label => `Komeza gushyiraho ${label}`,
    toggleToolset: label => `Hindura ibikoresho bya ${label}`,
    appliesToNewSessions: name => `${name} bireba ibiganiro bishya.`,
    failedToUpdate: name => `Byashyizeye guhindura ${name}`,
    bulkUpdated: count => `Yasasaga ${count} ${count === 1 ? 'item' : 'items'} ku misi mishya.`,
    usageCount: count => `byakoreshejwe ${count}×`,
    emptyNoneFound: noun => `Nta ${noun} yabonetse`,
    emptyNothingMatches: query => `Nta kintu kihuye na “${query}”.`,
    emptyNoneAvailable: noun => `Nta ${noun} bihari ubu.`,
    tabPlugins: 'Ibyongerwa',
    searchPlugins: 'Shaka plugins...',
    pluginsCount: n => `${n} ibyongerwa`,
    pluginsEmptyTitle: 'Nta plugin yabonetse',
    pluginsEmptyDesc: 'Shyiramo imwe ukoresheje Git repository hejuru — plugins za agent ntizikora kugeza utangije.',
    pluginsNoMatch: "Nta plugin ihuye n'ibyo washakiye",
    pluginsLoadFailed: 'Ntibashoboye gushyira plugins',
    pluginsInstall: 'Shyiraho',
    pluginsInstallOk: name => `Plugin "${name}" yashyizweho`,
    pluginsInstallFailed: 'Gushyiraho byaranze',
    pluginsInstallPlaceholder: 'nyirabyo/repo cyangwa https://github.com/nyirabyo/repo',
    pluginsRescan: 'Soma nanone',
    pluginsRescanFailed: 'Gusoma nanone byaranze',
    pluginsStatusDisabled: 'izimije',
    pluginsStatusEnabled: 'yakezwe',
    pluginsSearchFailed: 'Gushaka kuri GitHub byaranze',
    pluginsDiscoverAction: query => `Shaka "${query}" kuri GitHub`,
    pluginsDiscoverResults: (n, query) => `Depo ${n} zifite tag openamer-plugin za "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nta cyo bashyize kuri GitHub kuri "${query}" — gushaka kubona gusa repositories zifite topic ya openamer-plugin, kandi gushaka kuri GitHub utari winjiye bifite imipaka. Shyiramo nyirabyo/repo neza hejuru.`,
    pluginsStatusInactive: 'itari gukora',
    pluginsToggleFailed: 'Ntibashoboye guhindura imiterere ya plugin'
  },
  starmap: {
    title: 'Grafu ya Memori',
    close: 'Funga grafu ya memori',
    refresh: 'Vugurura',
    memory: 'Memori',
    filterAll: 'Byose',
    filterUsed: 'Byakoreshejwe',
    filterLearned: 'Byize',
    viewGraph: 'Grafu',
    loadFailed: 'Ntibyashobotse gupakira grafu ya memori',
    loading: 'Biratunganywa…',
    emptyTitle: 'Nta byize kugeza ubu',
    emptyDesc: "Mu gihe OpenAmer yubaka ubuhanga na memori by'akazi kawe, bigaragara hano.",
    share: 'Sangiza ikarita',
    shareHint:
      "Koporora kode kugira ngo usangize iyi ikarita, cyangwa ukomekeho imwe kuyipakira. Irimo gusa imiterere, ntabwo irimo memori yawe cyangwa inyandiko y'ubuhanga.",
    shareTitle: 'Zana / ohereza ikarita',
    sharePlaceholder: "Komeka kode y'ikarita…",
    copy: "Koporora kode y'ikarita",
    copied: 'Byakoporowe!',
    importMap: 'Zana ikarita',
    importBtn: 'Pakira',
    importEmpty: "Shyiramo kode y'ikarita kugira ngo uyifungure.",
    importedBadge: 'ikarita yinjijwe',
    resetToMine: 'Subira ku ikarita yanjye',
    subtitle: (nodes, clusters) => `Ubuhanga ${nodes} mu byiciro ${clusters}`,
    importSuccess: nodes => `Yizeye ibarua rihariye ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Funga abakozi',
    title: 'Kora igiti',
    subtitle: "Ibikorwa by'abakozi bato by'iki gihe.",
    emptyTitle: 'Nta bakozi bato bakora',
    emptyDesc: 'Igihe urugendo rwohereza akazi, abakozi bana bagenda bagaragaza aho bigeze hano.',
    running: 'Birakora',
    failed: 'Byanze',
    done: 'Byarangiye',
    streaming: 'Biracyanyura',
    files: 'Dosiye',
    ageNow: 'ubu',
    moreFiles: count => `+${count} izindi dosiye`,
    delegation: index => `Kugaburira ${index}`,
    workers: count => `abakozi ${count}`,
    workersActive: count => `${count} bakora`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} bakora`,
    failedCount: count => `${count} byananiranye`,
    toolsCount: count => `ibikoresho ${count}`,
    filesCount: count => `dosiye ${count}`,
    updatedAgo: age => `byahinduwe ${age}`,
    ageSeconds: seconds => `hashize amasegonda ${seconds}`,
    ageMinutes: minutes => `hashize iminota ${minutes}`,
    ageHours: hours => `hashize amasaha ${hours}`,
    ageDays: days => `hashize iminsi ${days}`,
    durationSeconds: seconds => `${seconds} seg.`,
    durationMinutes: (minutes, seconds) => `${minutes} min. ${seconds} seg.`,
    tokens: value => `${value} duce`
  },
  commandCenter: {
    close: "Funga ikigo cy'amabwiriza",
    paletteTitle: "Urutonde rw'amabwiriza",
    back: 'Subira',
    searchPlaceholder: "Shakisha ibiganiro, amashusho n'ibikorwa",
    goTo: 'Jya kuri',
    goToSession: 'Jya ku kiganiro',
    branches: 'Amashami',
    commands: 'Amabwiriza',
    commandCenter: "Ikigo ry'Amabwiriza",
    appearance: 'Imigaragarire',
    settings: 'Igenamiterere',
    changeTheme: 'Hindura insanganyamatsiko',
    changeColorMode: "Hindura uburyo bw'amabara…",
    pets: {
      title: 'Amatungo',
      placeholder: 'Shakisha amatungo…',
      loading: 'Turimo gupakira galeri ya petdex…',
      error: 'Ntibyashobotse kugera kuri galeri ya petdex.',
      staleBackend: "Ongera utangize OpenAmer kugira ngo ukoreshe amatungo — serivisi y'inyuma yabanje iyi ngingo.",
      empty: 'Nta matungo ahuye.',
      turnOff: 'Zimya',
      turnOn: 'Kora',
      installed: 'Byashyizweho',
      generatedTag: 'Byakozwe',
      adoptFailed: 'Ntibyashobotse kwakira iyo tungo.',
      toggleFailed: 'Ntibyashobotse guhindura iyo tungo.',
      noneAvailable: 'Nta matungo aboneka — hitamo imwe hepfo kugira ngo uyishyireho.'
    },
    generatePet: {
      remixConfirmBody:
        "Ibi bitanga urukurikirane rushya rw'ibyanditswe bifata iyi nk' intangiriro. Bishobora gutwara iminota myinshi.",
      genericError: 'Gukora byanze — ongera ugerageze cyangwa uhitemo igitekerezo.',
      referenceImageTooLarge: "Ifoto y'ireferensi ni nini cyane. Koresha imwe iri munsi ya 16 MB.",
      referenceImageInvalid: "Ntibyashobotse gusoma iyo foto y'ireferensi. Gerageza PNG, JPG, WebP, cyangwa GIF.",
      adopt: 'Emera',
      startOver: 'Tangira bushya',
      title: 'Kora itungo',
      placeholder: 'Sobanura itungo ushaka gukora…',
      promptHint: 'Andika ibisobanuro, hanyuma ukande Enter kugira ngo utegure imigaragarire ine.',
      readyHint: 'Kanda Enter kugira ngo utegure imigaragarire ine uhereye ku bisobanuro byawe.',
      generate: 'Kora',
      generating: 'Birimo gukorwa…',
      retry: 'Gerageza ukundi',
      hatch: 'Vuka',
      spawning: 'Birimo kuvuka…',
      hatching: 'Turimo kuvutsa itungo ryawe…',
      hatchingSub: 'Turimo kugiha ubuzima…',
      hatched: 'Ryavutse!',
      hatchComposing: 'Turimo kubihuza…',
      hatchSaving: 'Hafi kurangira…',
      namePlaceholder: "Tanga izina ry'itungo ryawe",
      staleBackend: 'Vugurura OpenAmer kugira ngo ikore ibitungo.',
      backgroundHint: 'Ushobora kufunga ibi — OpenAmer izakumenyesha nibyarangira.',
      slowProviderHint: 'Ibi bishobora kumara iminota myinshi',
      remix: 'Hindura',
      remixConfirmTitle: 'Hindura iyi mugaragarire?',
      hatchRow: (_state, done, total) => `Gushushanya ifishi ${done} muri ${total}…`
    },
    installTheme: {
      title: 'Shyiraho insanganyamatsiko…',
      pageTitle: 'Shyiraho insanganyamatsiko',
      placeholder: 'Shakisha muri VS Code Marketplace...',
      loading: 'Turashakisha muri Marketplace...',
      error: 'Ntibyashobotse kugera kuri Marketplace.',
      empty: 'Nta nsanganyamatsiko zihuye.',
      install: 'Shyiraho',
      installing: 'Turashyiraho...',
      installed: 'Byashyizweho',
      installs: count => `Amashyirwaho ${count}`
    },
    settingsFields: "Imyanya y'igenamiterere",
    mcpServers: 'Seriveri za MCP',
    archivedChats: 'Ibiganiro byabitswe',
    sections: {
      maintenance: 'Kubungabunga',
      sessions: 'Amasesiyo',
      system: 'Sisitemu',
      usage: 'Ikoreshwa'
    },
    sectionDescriptions: {
      maintenance: "Ibisuzuma, kopi z'ubwiteganyirize, umucungezi, n'amakuru y'ububiko",
      sessions: 'Shakisha kandi ucunge ibiganiro',
      system: "Imiterere, logi, n'ibikorwa bya sisitemu",
      usage: "Tokeni, ikiguzi, n'ibikorwa by'ubuhanga mu gihe"
    },
    nav: {
      newChat: {
        title: 'Ikiganiro gishya',
        detail: 'Tangira ikiganiro gishya'
      },
      settings: {
        title: 'Igenamiterere',
        detail: 'Gena OpenAmer desktop'
      },
      skills: {
        title: 'Ubushobozi',
        detail: 'Ubuhanga, ibikoresho, na seriveri za MCP'
      },
      messaging: {
        title: 'Ubutumwa',
        detail: "Shyiraho Telegram, Slack, Discord, n'ibindi"
      },
      artifacts: {
        title: 'Ibisohoka',
        detail: 'Reba ibisohoka byakozwe'
      }
    },
    sectionEntries: {
      sessions: {
        title: "Panel y'ibiganiro",
        detail: 'Shakisha, shimika, kandi ucunge ibiganiro'
      },
      system: {
        title: 'Panel ya sisitemu',
        detail: "Imiterere y'urwaho, logi, kongera gutangiza/kuvugurura"
      },
      usage: {
        title: "Icyerekezo cy'imikoreshereze",
        detail: "Ikimenyetso, ikiguzi, n'ibikorwa by'ubuhanga"
      }
    },
    providerNavigate: 'Genda',
    providerSessions: 'Ibiganiro',
    refresh: 'Vugurura',
    refreshing: 'Biravugururwa...',
    noResults: 'Nta bisubizo bihuye byabonetse.',
    pinSession: 'Shyira ikiganiro ku isonga',
    unpinSession: 'Kura ikiganiro ku isonga',
    exportSession: 'Ohereza ikiganiro hanze',
    deleteSession: 'Siba ikiganiro',
    noSessions: 'Nta biganiro birahari.',
    gatewayRunning: "Irembo ry'ubutumwa rirakora",
    gatewayStopped: "Irembo ry'ubutumwa ryahagaritswe",
    restartGateway: 'Ongera utangize irembo',
    gatewayRestartFailed: 'Gusubiza irembo byanze.',
    updateOpenAmer: 'Vugurura OpenAmer',
    actionRunning: 'birakora',
    actionDone: 'Byarangiye',
    actionFailed: 'Byanze',
    actionStartedWaiting: 'Igikorwa cyatangiye, dutegereje imimerere...',
    loadingStatus: 'Imimerere iri gukururwa...',
    recentLogs: 'Ibyanditswe biheruka',
    noLogs: 'Nta byanditswe byakuruwe.',
    statSessions: 'Ibiganiro',
    statApiCalls: 'Amahamagariro ya API',
    statTokens: 'Token zinjiye/zisohotse',
    statCost: 'Ikiguzi giteganyijwe',
    loadingUsage: 'Ikoreshwa riri gukururwa...',
    retry: 'Ongera ugerageze',
    dailyTokens: "Token z'umunsi",
    input: 'Zinjiye',
    output: 'Zisohotse',
    noDailyActivity: "Nta bikorwa by'umunsi.",
    topModels: 'Modeli zikoreshwa cyane',
    noModelUsage: 'Nta ikoreshwa rya modeli.',
    topSkills: 'Ubuhanga bukoreshwa cyane',
    noSkillActivity: "Nta bikorwa by'ubuhanga.",
    logFile: "Dosiye y'ibyanditswe",
    logLevel: 'Urwego',
    logSearchPlaceholder: 'Shungura imirongo ya log...',
    maintenance: {
      runOps: 'Ibisuzuma',
      doctor: 'Kora doctor',
      doctorDesc: "Genzura ubuzima bw'ishyirwaho, ikonfigurasiyo, n'abatanga serivisi",
      securityAudit: "Igenzura ry'umutekano",
      securityAuditDesc: "Genzura ikonfigurasiyo n'ubuhanga ku miterere y'akaga",
      backup: "Kora kopi y'ubwirinzi",
      backupDesc: "Shyira mu zip ikonfigurasiyo, ibibukwa, ubuhanga n'ibice",
      debugShare: "Sangiza raporo y'ubugenzuzi",
      debugShareDesc: 'Ohereza raporo yakuweho ibanga + log, ubone amahuza ashobora gusangizwa (yikuraho mu masaha 6)',
      debugShareRunning: "Gutohereza raporo y'ubugenzuzi...",
      debugShareLinks: 'Amahuza yo gusangiza',
      debugShareFailed: 'Gusangiza ubugenzuzi byanze',
      copyLink: 'Koporora umuhuza',
      linkCopied: 'Umuhuza wakoporowe',
      curator: "Umucunguzi w'ubuhanga",
      curatorDesc: "Isuzuma ry'inyuma ribika ubuhanga bushaje bwakozwe na agent",
      curatorPaused: 'Byahagaritswe',
      curatorActive: 'Bikora',
      curatorDisabled: 'Byazimijwe',
      curatorNeverRan: 'Ntiyigeze ikorwa',
      pause: 'Hagarika',
      resume: 'Komeza',
      runNow: 'Kora nonaha',
      memoryData: 'Amakuru ya memori',
      memoryDataDesc: 'Dosiye za memori ziri mu gikoresho zishyirwa muri buri sesiyo',
      builtinMemory: 'Byubatswe',
      memoryFile: "Memori y'umukozi (MEMORY.md)",
      userFile: "Umwirondoro w'umukoresha (USER.md)",
      empty: 'Ubusa',
      resetMemory: 'Subiza memori',
      resetUser: 'Subiza umwirondoro',
      resetAll: 'Subiza byombi',
      resetFailed: 'Gusubiza memori byanze',
      running: 'Birakora...',
      viewLog: 'Ibyakozwe',
      curatorLastRun: when => `Yashyizeye bushya ${when}`,
      memoryProvider: name => `Utanga serivisi ukora: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Siba ${target}? Ibi ntibishobora gusubizwa.`,
      resetDone: files => `Yasibwe ${files}.`,
      actionStarted: name => `${name} yatangiye — gukurikirana ibyandikwa mu nyandiko y'ibikorwa...`,
      actionFailed: name => `${name} yananiwe gutangira`
    },
    startInBranch: branch => `Ikiganiro gishya muri ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Ibihe bikora ${count}`,
    days: count => `${count} minsi`,
    actualCost: cost => `ibyashyizeye ${cost}`,
    noUsage: period => `Nta gukoresha mu minsi ${period} ishize.`,
    actions: count => `Ibikorwa ${count}`
  },
  messaging: {
    search: 'Shakisha ubutumwa...',
    loading: "Gutangiza imiyoboro y'ubutumwa...",
    loadFailed: "Gutangiza imiyoboro y'ubutumwa byanze",
    states: {
      connected: 'Byahujwe',
      connecting: 'Irimo guhuza',
      disabled: 'Byahagaritswe',
      fatal: 'Ikosa',
      gateway_stopped: "Irembo ry'ubutumwa ryahagaritswe",
      not_configured: 'Ikeneye gutegurwa',
      pending_restart: 'Bikenewe gusubiramo',
      retrying: 'Irimo kongera kugerageza',
      startup_failed: 'Gutangira byanze'
    },
    unknown: 'Ntibizwi',
    hintPendingRestart: "Subiramo irembo uhereye ku murongo w'uburyo kugira ngo ushyire iyi mpinduka mu bikorwa.",
    hintGatewayStopped: "Tangiza irembo uhereye ku murongo w'uburyo kugira ngo uhuze.",
    credentialsSet: 'Ibyangombwa byashyizweho',
    needsSetup: 'Ikeneye gutegurwa',
    gatewayStopped: "Irembo ry'ubutumwa ryahagaritswe",
    getCredentials: 'Kubona ibyangombwa byawe',
    openSetupGuide: 'Fungura ubuyobozi bwo gutegura',
    required: 'Birakenewe',
    recommended: 'Birasabwa',
    noTokenNeeded:
      'Uru rubuga ntirukeneye tokeni hano. Koresha ubuyobozi bwo gutegura buri hejuru, hanyuma urushyire mu bikorwa hepfo.',
    enabled: 'Byemewe',
    disabled: 'Byahagaritswe',
    unsavedChanges: 'Impinduka zitabitswe',
    saving: 'Birabika...',
    saveChanges: 'Bika impinduka',
    saved: 'Byabitswe',
    replaceValue: "Simbuza agaciro k'ubu",
    openDocs: 'Fungura inyandiko',
    restartToApply: 'Iyi mpinduka itangira gukora nyuma yo kongera gutangiza gateway.',
    restartToReconnect: 'Ibyangombwa bishya bitangira gukora nyuma yo kongera gutangiza gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Kora bot ukoresheje @BotFather, hanyuma ushyireho token iguha.',
        placeholder: 'Shyiraho token ya bot ya Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "ID z'abakoresha Telegram zemererwa",
        help: "Birasabwa. ID z'imibare zitandukanyijwe n'akoma ziva kuri @userinfobot. Ntibishyizweho, umuntu wese ashobora kohereza ubutumwa bwite kuri bot yawe."
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Bikenewe gusa kuri netiweki aho Telegram ihagaritswe.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Kora porogaramu muri Discord Developer Portal, wongereho bot, hanyuma ushyireho token yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: "ID z'abakoresha Discord zemererwa",
        help: "Birasabwa. ID z'abakoresha Discord zitandukanyijwe n'akoma."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Uburyo bwo gusubiza',
        help: 'mbere, byose, cyangwa kuzimya.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Emerera abakoresha bose ba Discord',
        help: "Iterambere gusa. Iyo ari true, umuntu wese ashobora kohereza ubutumwa bwite kuri bot nta rutonde rw'ibyemewe."
      },
      DISCORD_HOME_CHANNEL: {
        label: "ID y'umuyoboro w'ibanze",
        help: 'Umuyoboro aho bot yohereza ubutumwa bwiteguye (ibisohoka bya cron, ibyibutsa).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: "Izina ry'umuyoboro w'ibanze",
        help: "Izina ryo kwerekana ry'umuyoboro w'ibanze mu byanditswe no mu bisohoka by'imiterere."
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Emerera abakoresha bose ba iMessage',
        help: "Iyo ari true, simbuka urutonde rw'ibyemewe rwa BlueBubbles."
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Emerera abakoresha bose ba Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: "Umuyoboro w'ibanze"
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Emerera abakoresha bose ba QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: "Umuyoboro w'ibanze wa QQ",
        help: 'Umuyoboro cyangwa itsinda risanzwe ryo koherezamo cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: "Izina ry'umuyoboro w'ibanze wa QQ"
      },
      SLACK_BOT_TOKEN: {
        label: 'Token ya bot ya Slack',
        help: 'Koresha token ya bot uva muri OAuth & Permissions nyuma yo gushyiraho porogaramu yawe ya Slack.',
        placeholder: 'Komeka token ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token ya porogaramu ya Slack',
        help: 'Koresha token y’urwego rwa porogaramu isabwa na Socket Mode.',
        placeholder: 'Shyiraho token ya porogaramu ya Slack.'
      },
      SIGNAL_ACCOUNT: {
        help: 'Nomero yandikishijwe muri signal-cli bridge yawe.',
        label: 'Nimero ya telefoni'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Abakoresha Signal bemererwa',
        help: 'Birasabwa. Ibimenyetso bya Signal bitandukanyijwe na virgule.'
      },
      WHATSAPP_ENABLED: {
        label: 'Emeza bridge ya WhatsApp',
        help: 'Bishyirwa mu buryo bwikora na toggle yo hepfo. Ntibihindure keretse uzi ko ubikeneye.'
      },
      WHATSAPP_MODE: {
        label: 'Uburyo bwa bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Abakoresha WhatsApp bemererwa',
        help: 'Birasabwa. Numero za telefone cyangwa IDs za WhatsApp zitandukanyijwe na virgule.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID z’abakoresha Slack zemererwa.',
        help: 'Birasabwa. ID z’abakoresha Slack zitandukanyijwe n’akitso.'
      },
      MATTERMOST_URL: {
        label: 'URL ya seriveri.',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token ya bot.'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID z’abakoresha zemererwa.',
        help: 'Birasabwa. ID z’abakoresha Mattermost zitandukanyijwe n’akitso.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya seriveri y’urugo.',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token y’uruhushya.'
      },
      MATRIX_USER_ID: {
        label: 'ID y’umukoresha wa bot.',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID z’abakoresha Matrix zemererwa.',
        help: 'Birasabwa. ID z’abakoresha zitandukanyijwe n’akitso mu buryo bwa @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL y’ikiraro cya Signal.',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL y’ikiraro cya signal-cli REST gikora.'
      }
    },
    advanced: count => `Byashyizeye (${count})`,
    clearField: key => `Siba ${key}`,
    enableAria: name => `Komeza ${name}`,
    disableAria: name => `Hagarika ${name}`,
    platformEnabled: name => `${name} yashyizwe mu bikorwa`,
    platformDisabled: name => `${name} yahagaritswe`,
    setupSaved: name => `Igenamiterere rya ${name} ryabitswe`,
    keyCleared: key => `${key} byasibwe`,
    setupUpdated: name => `Igenamiterere rya ${name} ryavuguruwe.`,
    failedUpdate: name => `Byashyizeye guhindura ${name}`,
    failedSave: name => `Byashyizeye kubika ${name}`,
    failedClear: key => `Byashyizeye gusiba ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Shakisha webhooks...',
    loading: 'Webhooks zirimo gutangira...',
    loadFailed: 'Gutangira webhooks byanze',
    hint: "Impinduka z'iyandikishe zongera gukora ako kanya iyo receiver itangiye. Iyandikishe zifunze zanga ibyabaye binjira.",
    empty: 'Nta iyandikishe rya webhook rirahari.',
    disabledTitle: 'Receiver ya webhook yazimijwe',
    disabledBody:
      "Webhooks ni urubuga rwazo rwa gateway. Zemeze hano kugira ngo wakire ibyabaye bya HTTP binjira; imiyoboro y'ibiganiro ikenewe gusa iyo iyandikishe itanga kuri Telegram, Discord, Slack, cyangwa undi muyoboro.",
    enable: 'Emeza webhooks',
    enabling: 'Birimo kwemezwa...',
    enableRow: 'Emeza',
    disableRow: 'Zimya',
    delete: 'Siba',
    deleting: 'Gusiba...',
    deleted: 'Webhook yasibwe',
    deleteTitle: 'Siba webhook',
    deleteDescPrefix: 'Ibi bizakuraho burundu',
    deleteDescSuffix: '. Ntibishobora gusubizwa.',
    newSubscription: 'Icyiyandikisho gishya',
    restarting: 'Gateway irongera gutangira...',
    restartNeeded:
      'Webhooks zashyizweho, ariko gateway iracyakeneye kongera gutangira kugira ngo umwakiriye abashe gukora.',
    restartGateway: 'Ongera utangire gateway',
    restartingGateway: 'Irongera gutangira...',
    enabledRestarting: 'Webhooks zashyizweho; gateway irongera gutangira...',
    all: '(byose)',
    deliverOnly: 'ohereza gusa',
    createdTitle: 'Icyiyandikisho cyashyizweho',
    createdSecretHint: 'Koporora ibanga ubu — rigaragara rimwe gusa.',
    webhookUrl: 'URL ya webhook',
    secretOnce: 'Ibanga (rigaragara rimwe)',
    done: 'Byarangiye',
    fieldName: 'Izina',
    fieldNamePlaceholder: 'urugero: github-push',
    fieldDescription: 'Ibisobanuro',
    fieldDescriptionPlaceholder: 'Icyo webhook ikora (si ngombwa)',
    fieldEvents: 'Ibikorwa',
    fieldEventsPlaceholder: "bitandukanyijwe n'akabago, siga ubusa kuri byose",
    fieldSkills: 'Ubuhanga',
    fieldSkillsPlaceholder: "amazina y'ubuhanga atandukanyijwe n'akabago (si ngombwa)",
    fieldDeliver: 'Ohereza kuri',
    fieldDeliverOnly: 'Ohereza ibirimo gusa',
    fieldPrompt: 'Icyifuzo',
    fieldPromptPlaceholder: 'Amabwiriza ku mukozi iyo webhook itangiye (si ngombwa)',
    nameRequired: 'Izina rirakenewe',
    create: 'Kurema',
    creating: 'Biracyaremwa...',
    created: 'Byaremwe',
    copy: 'Koporora',
    deliverOptions: {
      log: 'Ibyanditswe',
      email: 'Imeyili',
      github_comment: 'Igitekerezo kuri GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Kwishyura (${count})`,
    enabled: (name: string) => `Byafunguwe: "${name}"`,
    disabled: (name: string) => `Byahagaritswe: "${name}"`,
    deleteFailed: (name: string) => `Byashyizeye gusiba "${name}"`,
    toggleFailed: (name: string) => `Byashyizeye guhindura "${name}"`,
    restartFailed: (detail: string) => `Gusubiriza Gateway gukora byashyizeye${detail}`,
    createFailed: (detail: string) => `Byashyizeye kurema: ${detail}`
  },
  profiles: {
    renameMenu: 'Hindura izina…',
    editSoul: 'Hindura SOUL.md…',
    copySetup: 'Koporora igenamiterere',
    copying: 'Birakopororwa...',
    modelLabel: 'Modeli',
    skillsLabel: 'Ubuhanga',
    notSet: 'Ntibyashyizweho',
    soulDesc: "Amabwiriza ya sisitemu n'ay'imiterere ashyizwe muri iyi profili.",
    soulOptional: 'Bidategetswe',
    soulPlaceholderCloned: 'Yakoporowe',
    soulPlaceholderEmpty: 'Ubusa',
    unsavedChanges: 'Impinduka zitarabikwa',
    loadingSoul: 'Birakura SOUL.md...',
    emptySoul: 'SOUL.md ni ubusa — tangira kwandika imiterere...',
    saving: 'Birabikwa...',
    saveSoul: 'Bika SOUL.md',
    deleteTitle: 'Gusiba profili?',
    deleteDescPrefix: 'Ibi bizasiba',
    deleteDescMid: 'kandi bikureho',
    deleteDescSuffix: 'ububiko. Ibi ntibishobora gusubirwamo.',
    deleting: 'Gusiba...',
    createDesc: 'Profili ni ibidukikije byigenga bya OpenAmer: igenamiterere, ubumenyi, na SOUL.md bitandukanye.',
    nameLabel: 'Izina',
    cloneFrom: 'Koporora uhereye kuri',
    cloneFromNone: 'Nta na kimwe (ubusa)',
    cloneFromDesc: "Koporora igenamiterere, ubumenyi, na SOUL.md mu profili y'inkomoko yatoranyijwe.",
    cloneFromDefault: 'Koporora uhereye ku mburabuzi',
    cloneFromDefaultDesc: 'Koporora igenamiterere, ubumenyi, na SOUL.md mu profili yawe mburabuzi.',
    nameRequired: 'Izina ni ngombwa.',
    creating: 'Gukora...',
    createAction: 'Kora profili',
    renameTitle: 'Hindura izina rya profili',
    renameDescPrefix: "Guhindura izina bivugurura ububiko bwa profili na scripts z'umufuniko muri",
    renameDescSuffix: '.',
    newNameLabel: 'Izina rishya',
    renaming: 'Guhindura izina...',
    created: 'Profili yarakozwe',
    renamed: 'Izina rya profili ryahinduwe',
    deleted: 'Profili yasibwe',
    setupCopied: 'Itegeko ryo gutunganya ryakoporowe',
    soulSaved: 'SOUL.md yabitswe',
    failedLoad: 'Kunanirwa gupakira profili',
    failedDelete: 'Kunanirwa gusiba profili',
    failedCopy: 'Kunanirwa gukoporora itegeko ryo gushyiraho',
    failedLoadSoul: 'Kunanirwa gupakira SOUL.md',
    failedSaveSoul: 'Kunanirwa kubika SOUL.md',
    failedCreate: 'Kunanirwa gukora profili',
    failedRename: 'Kunanirwa guhindura izina rya profili',
    close: 'Funga profili',
    nameHint:
      "Inyuguti nto, imibare, uturongo duto, n'uturongo two hasi. Bigomba gutangira n'inyuguti cyangwa umubare.",
    title: 'Profili',
    search: 'Shakisha profili...',
    loading: 'Gutegura profili...',
    newProfile: 'Profili nshya',
    allProfiles: 'Profili zose',
    showAllProfiles: 'Erekana profili zose',
    manageProfiles: 'Genzura profili…',
    color: 'Ibara…',
    autoColor: 'Byikora',
    noProfiles: 'Nta profili zirahari.',
    selectPrompt: 'Hitamo profili kureba amakuru yayo.',
    refresh: 'Vugurura profili',
    refreshing: 'Guvugurura profili',
    default: 'isanzwe',
    env: 'ibidukikije',
    defaultBadge: 'Isanzwe',
    rename: 'Hindura izina',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Hindura kuri ${name}`,
    actionsFor: name => `Ibikorwa bya ${name}`,
    colorFor: name => `Ibara rya ${name}`,
    setColor: color => `Shyiraho ibara ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Amategeko ya sisitemu / persona y'iyi profile.
Ireke icuze kugira ngo ugume ${mode} isanzwe.`,
    invalidName: hint => `Izina ridahuye. ${hint}`
  },
  cron: {
    close: 'Funga cron',
    title: 'Imirimo yateganyijwe',
    search: 'Shakisha imirimo ya cron...',
    loading: 'Turatunganya imirimo ya cron...',
    states: {
      enabled: 'Byashyizweho',
      scheduled: 'Yateganyijwe',
      running: 'Birakora',
      paused: 'Byahagaritswe',
      disabled: 'Bidashyizweho',
      error: 'Ikosa',
      completed: 'Byarangiye'
    },
    deliveryLabels: {
      local: 'Iyi desktop',
      email: 'Imeyili',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Ku cyumweru',
      '1': 'Kuwa mbere',
      '2': 'Ku wa kabiri',
      '3': 'Ku wa gatatu',
      '4': 'Ku wa kane',
      '5': 'Ku wa gatanu',
      '6': 'Ku wa gatandatu',
      '7': 'Ku cyumweru'
    },
    topOfHour: 'Buri saha mu ntangiriro',
    newCron: 'Cron nshya',
    emptyDescNew:
      'Tegura ubutumwa bwo gukora ku mvugo ya cron. OpenAmer izabukora kandi itange ibisubizo aho wahisemo.',
    emptyDescSearch: 'Gerageza gushakisha mu buryo bwagutse.',
    emptyTitleNew: 'Nta kazi kateganyijwe',
    emptyTitleSearch: 'Nta byahuye',
    last: 'Iheruka:',
    next: 'Ikurikira:',
    noRuns: 'Nta byakozwe',
    manage: 'Gucunga',
    showRuns: 'Erekana ibyakozwe',
    hideRuns: 'Hisha ibyakozwe',
    runHistory: "Amateka y'ibyakozwe",
    actionsTitle: 'Ibikorwa bya cron',
    resume: 'Komeza cron',
    pause: 'Hagarika cron',
    resumeTitle: 'Komeza',
    pauseTitle: 'Hagarika',
    triggerNow: 'Tangiza nonaha',
    edit: 'Hindura cron',
    deleteTitle: 'Gusiba akazi ka cron?',
    deleteDescPrefix: 'Ibi bizakuraho',
    deleteDescSuffix: 'burundu. Bizahita bihagarika gukora.',
    deleting: 'Turasiba...',
    resumed: 'Cron yongeye gutangira',
    paused: 'Cron yahagaritswe',
    triggered: 'Cron yatangijwe',
    deleted: 'Cron yasibwe',
    created: 'Cron yashizweho',
    updated: 'Cron yavuguruwe',
    failedLoad: 'Ntibishobotse gupakira akazi ka cron',
    failedUpdate: 'Ntibishobotse kuvugurura akazi ka cron',
    failedTrigger: 'Ntibishobotse gutangiza akazi ka cron',
    failedDelete: 'Ntibishobotse gusiba akazi ka cron',
    failedSave: 'Byanze kubika akazi ka cron',
    editTitle: 'Hindura akazi ka cron',
    createTitle: 'Akazi gashya ka cron',
    editDesc: 'Hindura gahunda, ubutumwa, cyangwa aho kohereza. Impinduka zizakoreshwa ku gushya.',
    createDesc:
      'Tegura ubutumwa bwo gukora byikora. Koresha cron syntax cyangwa interuro isanzwe nka "buri minota 15".',
    nameLabel: 'Izina',
    namePlaceholder: 'Incamake yo mu gitondo',
    promptLabel: 'Ubutumwa',
    promptPlaceholder:
      "Shimira incamake y'udutsiko twa Slack ntwasomye maze unyoherereze mu imeyili ibintu 5 bya mbere...",
    frequencyLabel: 'Inshuro',
    deliverLabel: 'Kohereza kuri',
    deliverNeedsHomeChannel: "banza ushyireho umuyoboro w'ibanze",
    modelLabel: 'Moderi',
    modelDefault: 'Mburabuzi (moderi rusange)',
    customScheduleLabel: 'Gahunda yihariye',
    customPlaceholder: "0 9 * * * cyangwa ku minsi y'akazi saa tatu",
    customHint: 'Imyandikire ya Cron, cyangwa interuro nka "buri saha" cyangwa "ku minsi y\'akazi saa tatu".',
    optional: 'Si ngombwa',
    promptRequired: 'Ubutumwa burakenewe.',
    promptScheduleRequired: 'Ubutumwa na gahunda birakenewe.',
    scheduleRequired: 'Gahunda ni ngombwa.',
    scriptOnlyEditHint: "Akazi ka script gusa (nta AI prompt). ID y'akazi:",
    saveChanges: 'Bika impinduka',
    createAction: 'Kora cron',
    tabs: {
      jobs: 'Imirimo',
      blueprints: 'Ibishushanyo'
    },
    blueprints: {
      tab: 'Ibishushanyo',
      startFrom: 'Tangira kuri',
      custom: 'Gihariwe',
      subtitle: 'Ibikorwa byikora byiteguye',
      dialogDesc: 'Uzuza ibisobanuro hanyuma uyishyire ku gahunda.',
      scheduleIt: 'Shyira ku gahunda',
      scheduling: 'Turashyira ku gahunda...',
      scheduled: 'Ibishushanyo byashyizwe ku gahunda',
      loading: 'Turakura ibishushanyo...',
      failedLoad: 'Gukura ibishushanyo byanze',
      emptyTitle: 'Nta bishushanyo bihari',
      emptyDesc: "Nta bishushanyo by'ibikorwa byikora biboneka kuri iyi backend."
    },
    scheduleLabels: {
      daily: 'Buri munsi',
      weekdays: "Iminsi y'akazi",
      weekly: 'Buri cyumweru',
      monthly: 'Buri kwezi',
      hourly: 'Buri saha',
      'every-15-minutes': 'Buri miniti 15',
      custom: 'Bihariye'
    },
    scheduleHints: {
      daily: 'Buri munsi saa tatu',
      weekdays: 'Kuwa mbere kugeza kuwa gatanu saa tatu',
      weekly: 'Buri kuwa mbere saa tatu',
      monthly: 'Umunsi wa mbere wa buri kwezi saa tatu',
      hourly: 'Mu ntangiriro ya buri saha',
      'every-15-minutes': 'Buri miniti 15',
      custom: 'Imyandikire ya Cron cyangwa ururimi rusanzwe'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `umunsi ${value}`,
    everyDayAt: time => `Buri munsi saa ${time}`,
    weekdaysAt: time => `Iminsi y'akazi saa ${time}`,
    everyDayOfWeekAt: (day, time) => `Buri ${day} saa ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Buri kwezi ku munsi ${dayOfMonth} saa ${time}`,
    everyHourAt: minute => `Buri saha saa :${minute}`,
    actionsFor: title => `Ibikorwa bya ${title}`,
    runOk: 'Yego',
    runFailed: 'Byanze'
  },
  artifacts: {
    search: 'Shakisha ibyakozwe...',
    refresh: 'Vugurura ibyakozwe',
    refreshing: 'Kuvugurura ibihangano',
    indexing: 'Gupanga mu rutonde ibihangano bya sesiyo ziheruka',
    tabAll: 'Byose',
    tabImages: 'Amafoto',
    tabFiles: 'Dosiye',
    tabLinks: 'Amahuza',
    noArtifactsTitle: 'Nta bihangano byabonetse',
    noArtifactsDesc: "Amafoto yakozwe n'ibisohoka mu dosiye bizagaragara hano iyo sesiyo zibikora.",
    failedLoad: 'Ibihangano byananiwe gupakira',
    openFailed: 'Gufungura byananiwe',
    itemsImage: 'amafoto',
    itemsLink: 'amahuza',
    itemsFile: 'dosiye',
    itemsGeneric: 'ibintu',
    zero: '0',
    colTitleLink: "Umutwe w'ihuza",
    colTitleFile: 'Izina',
    colTitleDefault: 'Umutwe / izina',
    colLocationLink: 'URL',
    colLocationFile: 'Inzira',
    colLocationDefault: 'Ahantu',
    colSession: 'Sesiyo',
    kindImage: 'ishusho',
    kindFile: 'dosiye',
    kindLink: 'ihuza',
    chat: 'Ikiganiro',
    copyUrl: 'Koporora URL',
    copyPath: 'Koporora inzira',
    rangeOf: (start, end, total) => `${start}-${end} muri ${total}`,
    goToPage: (itemLabel, page) => `Jya ku rupapuro rwa ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Sesiyo nshya',
      skills: 'Ubushobozi',
      messaging: 'Ubutumwa',
      artifacts: 'Ibyahangwa'
    },
    searchAria: 'Shakisha sesiyo',
    searchPlaceholder: 'Shakisha sesiyo…',
    clearSearch: 'Siba gushakisha',
    results: 'Ibisubizo',
    pinned: 'Byapinitswe',
    sessions: 'Sesiyo',
    cronJobs: 'Imirimo ya Cron',
    groupAriaGrouped: "Erekana sesiyo nk'urutonde rumwe",
    groupAriaUngrouped: "Shyira ibiganiro mu matsinda ku mwanya w'akazi",
    showProjects: 'Erekana imishinga',
    showSessions: 'Erekana ibiganiro',
    groupTitleGrouped: 'Tandukanya ibiganiro',
    groupTitleUngrouped: "Shyira mu matsinda ku mwanya w'akazi",
    allPinned: 'Byose hano byapinwe. Kuraho ipin ku kiganiro kugira ngo kigaragare mu bya vuba.',
    shiftClickHint: 'Shift-click ku kiganiro kugira ngo gipinwe',
    noWorkspace: "Nta mwanya w'akazi",
    noProject: 'Nta mushinga',
    projectEmpty: 'Nta biganiro birabaho',
    noSessions: 'Nta biganiro birabaho',
    projects: {
      sectionLabel: 'Imishinga',
      newButton: 'Umushinga mushya',
      createTitle: 'Umushinga mushya',
      createDesc: "Tanga izina ry'umwanya w'akazi maze wongereho dosiye imwe cyangwa nyinshi.",
      renameTitle: "Hindura izina ry'umushinga",
      addFolderTitle: 'Ongeraho dosiye',
      namePlaceholder: 'urugero: Skunkworks',
      foldersLabel: 'Dosiye',
      ideaLabel: 'Igitekerezo',
      ideaPlaceholder: 'Uyu mushinga werekeye iki? (bikubikwa muri IDEA.md)',
      ideaGenerate: 'Kora igitekerezo',
      ideaGenerating: 'Birakorwa…',
      ideaShuffle: 'Vanga inyandikorugero',
      noFolders: 'Nta bubiko bwongeweho.',
      addFolder: 'Ongeraho ububiko',
      primaryBadge: 'ibanze',
      removeFolder: 'Kuraho',
      create: 'Kora',
      menu: "Ibikorwa by'umushinga",
      menuRename: 'Hindura izina',
      menuAppearance: 'Imigaragarire',
      noColor: 'Nta ibara',
      menuAddFolder: 'Ongeraho ububiko',
      menuSetActive: "Gena nk'igikora",
      menuDelete: 'Siba',
      reveal: 'Garagaza mu bubiko',
      copyPath: 'Koporora inzira',
      removeFromSidebar: 'Hisha mu ruhande',
      createFailed: 'Ntibyashobotse gukora umushinga',
      staleBackend:
        'Vugurura backend ya OpenAmer kugira ngo ikore imishinga — backend yawe ni ishaje kurusha iyi porogaramu ya mudasobwa (Igenamiterere → Ivugurura → Backend).',
      deleteConfirm:
        'Ibi bikuraho umushinga wabitswe muri OpenAmer. Amadosiye, repos za git, na worktrees ntibihinduka.',
      startWork: 'Worktree nshya',
      newWorktreeTitle: 'Worktree nshya',
      newWorktreeDesc: "Tanga izina ry'ishami ry'iyi worktree.",
      branchPlaceholder: 'urugero: my-feature',
      baseBranchPlaceholder: 'Shakisha amashami…',
      baseBranchNone: 'Nta mashami abonetse',
      startWorkFailed: 'Ntibyashobotse gukora worktree',
      convertBranch: 'Hindura ishami…',
      convertBranchTitle: 'Hindura ishami',
      convertBranchDesc: "Fungura amashami yamaze gufatwa, cyangwa ukore worktree y'ishami ritarafatwa.",
      convertBranchPlaceholder: 'Shakisha amashami…',
      convertBranchInstead: 'Hindura ishami risanzweho',
      branchOpenExisting: 'fungura',
      branchSwitchHome: 'Hindura ahabanza',
      branchCreateWorktree: 'worktree nshya',
      branchesLoading: 'Amashami aratunganywa…',
      noBranches: 'Nta mashami abonetse',
      removeWorktree: 'Kuraho worktree',
      removeWorktreeFailed: 'Ntibyakunze gukuraho worktree (hari impinduka zitaraandikwa?)',
      removeWorktreeConfirm:
        'Kuyikura muri git (bisiba dosiye ya worktree; ishami riguma), cyangwa uhisha gusa umurongo mu rubavu ureke worktree kuri disiki.',
      removeWorktreeDirty:
        'Iyi worktree ifite impinduka zitaraandikwa. Kuyikuraho ku gahato (bisiba izo mpinduka), cyangwa uhisha umurongo gusa uyireke kuri disiki.',
      forceRemove: 'Kuraho ku gahato',
      back: 'Imishinga yose',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Fungura ${label}`,
      reorder: label => `Hindura urutonde rwa ${label}`,
      toggle: label => `Hindura ibihe bya ${label}`
    },
    loading: 'Biratwara…',
    loadMore: 'Erekana byinshi',
    row: {
      pin: 'Shyira ku rutonde',
      unpin: 'Kura ku rutonde',
      copyId: 'Koporora ID',
      export: 'Ohereza hanze',
      branchFrom: 'Ishami',
      rename: 'Hindura izina',
      archive: 'Bika',
      newWindow: 'Idirishya rishya',
      hideTabBar: "Hisha umurongo w'amatab",
      openInNewTab: 'Fungura mu tab nshya',
      openInSplit: 'Fungura mu gice',
      copyIdFailed: 'Ntibyakunze gukoporora ID ya sesiyo',
      sessionActions: 'Ibikorwa bya sesiyo',
      sessionRunning: 'Ikiganiro kirakora',
      needsInput: 'Ikeneye ibyo utanga',
      waitingForAnswer: 'Itegereje igisubizo cyawe',
      finishedUnread: 'Byarangiye — bitarasomwa',
      backgroundRunning: 'Igikorwa cyo inyuma kirakora',
      renamed: 'Byahinduwe izina',
      renameFailed: 'Guhindura izina byanze',
      renameTitle: "Hindura izina ry'ikiganiro",
      renameDesc: 'Tanga iri kiganiro umutwe wibukika. Siga ubusa kugira ngo usibe.',
      untitledPlaceholder: 'Ikiganiro kitagira umutwe',
      ageNow: 'ubu',
      actionsFor: title => `Ibikorwa bya ${title}`,
      handoffOrigin: platform => `Byoherejwe na ${platform}`,
      ownedByProfile: profile => `Umwirondoro: ${profile}`,
      untitledChat: id => `Ikiganiro ${id}`,
      ageDay: 'iminsi',
      ageHour: 'amasaha',
      ageMin: 'iminota'
    },
    dateDivider: {
      today: 'Mbere uyu munsi',
      yesterday: 'Ejo hashize',
      thisWeek: 'Mbere iki cyumweru',
      lastWeek: 'Icyumweru gishize',
      thisMonth: 'Mbere uku kwezi'
    },
    noMatch: query => `Nta bihe bihuye na “${query}”.`,
    newSessionIn: label => `Igihe gishya muri ${label}`,
    showMoreIn: (count, label) => `Erekana ibindi ${count} muri ${label}`,
    loadCount: step => `Fungura ibindi ${step}`
  },
  composer: {
    placeholderStarting: 'Gutangira OpenAmer...',
    placeholderReconnecting: 'Kongera guhuza na OpenAmer…',
    placeholderFollowUp: 'Ohereza ubutumwa bukurikira',
    startVoice: "Tangira ikiganiro cy'ijwi",
    queueMessage: 'Shyira ubutumwa mu murongo',
    steer: 'Yobora ibirimo gukorwa',
    stop: 'Hagarika',
    send: 'Ohereza',
    speaking: 'Kuvuga',
    transcribing: 'Kwandika amajwi',
    thinking: 'Gutekereza',
    muted: 'Byahagaritswe',
    listening: 'Kumva',
    muteMic: 'Funga maikoro',
    unmuteMic: 'Fungura maikoro',
    stopListening: 'Hagarika kumva wohereze',
    stopShort: 'Hagarika',
    endConversation: "Soza ikiganiro cy'ijwi",
    endShort: 'Soza',
    stopDictation: 'Hagarika kwandika',
    transcribingDictation: 'Guhindura amajwi mu nyandiko',
    voiceDictation: 'Kwandika ukoresheje ijwi',
    speakReplies: 'Soma ibisubizo ku ijwi',
    stopSpeakingReplies: 'Hagarika gusoma ibisubizo ku ijwi',
    lookupLoading: 'Turashakisha…',
    lookupNoMatches: 'Nta byabonetse.',
    lookupTry: 'Gerageza',
    lookupOr: 'cyangwa',
    commonCommands: 'Amategeko asanzwe',
    hotkeys: 'Utubuto twihuse',
    helpFooter: 'ifungura panel yuzuye · backspace irayikuraho',
    commandDescs: {
      '/help': "Urutonde rwuzuye rw'amategeko + utubuto twihuse",
      '/clear': 'Tangiza ikiganiro gishya',
      '/resume': 'Komeza ikiganiro cyabanje',
      '/details': "Genzura urwego rw'ibisobanuro by'inyandiko",
      '/copy': "Koporora ibyatoranyijwe cyangwa ubutumwa bwa nyuma bw'umufasha",
      '/quit': 'Sohoka muri openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'Vuga fayili, ububiko, URLs, git',
      'composer.slash': "Palette y'amategeko ya slash",
      'composer.help': 'Ubu bufasha bwihuse (delete kugira ngo ufunge)',
      'composer.sendNewline': 'ohereza · Shift+Enter ku murongo mushya',
      'composer.sendQueued': 'ohereza igikorwa gikurikira gitegereje',
      'keybinds.openPanel': 'inzira ngufi zose za klavye',
      'composer.cancel': 'funga popover · hagarika gukora',
      'composer.history': 'hindura popover / amateka'
    },
    attachUrlTitle: 'Ongeraho URL',
    attachUrlDesc: "OpenAmer izakura iyi paji hanyuma iyongere ku gikorwa nk'amakuru y'inyongera.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Shyiramo URL yuzuye, urugero:',
    attach: 'Ongeraho',
    attachmentOnly: "Igikorwa cy'umugereka gusa",
    emptyTurn: 'Igikorwa ubusa',
    editingInComposer: 'Guhindura mu mwanditsi',
    editingQueuedInComposer: 'Guhindura igikorwa gitegereje mu mwanditsi',
    queueEdit: 'Hindura',
    queueSendNext: 'Ikurikira',
    queueSend: 'Ohereza',
    queueDelete: 'Siba',
    queueResume: 'Komeza',
    queueResumeTip: 'Byahagaritswe na Hagarika — komeza kohereza ibikorwa bitegereje',
    snippetsTitle: "Utudirishanyo tw'ibibazo",
    snippetsDesc: 'Hitamo ikibazo cyo gutangira ngo ugishyire aho kwandika.',
    dropFiles: 'Shyira amadosiye hano kugira ngo ubifatishe.',
    dropSession: 'Shyira hano kugira ngo uhuze iki kiganiro.',
    snippets: {
      codeReview: {
        label: "Isubirwamo ry'ikode",
        description:
          "Genzura impinduka ziriho urebe ibyahindutse nabi, imimerere y'imbibi yirengagijwe, n'ibizamini bibura.",
        text: "Nyamuneka genzura ibi urebe amakosa, ibyahindutse nabi, n'ibizamini bibura."
      },
      implementationPlan: {
        label: 'Gahunda yo gushyira mu bikorwa',
        description: 'Tanga gahunda ngufi mbere yo gukora kode kugira ngo impinduka zibe zifite intego.',
        text: 'Nyamuneka kora gahunda ngufi yo gushyira mu bikorwa mbere yo guhindura kode.'
      },
      explainThis: {
        label: 'Sobanura ibi',
        description: "Sobanura uko kode yatoranyijwe ikora kandi utange amahuza y'amafishi y'ingenzi.",
        text: "Nyamuneka sobanura uko ibi bikora kandi umenyeshe amafishi y'ingenzi."
      }
    },
    message: 'Ubutumwa',
    queueStuckTitle: 'Ubutumwa buri mu murongo ntibwoherejwe',
    queueStuckBody:
      'Ubutumwa buri mu murongo bwakomeje kunanirwa koherezwa. Buracari mu murongo — gerageza kubwohereza ukundi.',
    previewUnavailable: 'Igaragaza mbere ntiriboneka',
    dictating: 'Kwandika mu ijwi',
    preparingAudio: 'Gutegura amajwi',
    speakingResponse: 'Kuvuga igisubizo',
    readingAloud: 'Gusoma mu ijwi',
    themeSuggestions: "Ibyifuzo by'insanganyamatsiko ya mudasobwa",
    noMatchingThemes: 'Nta nsanganyamatsiko zihuye.',
    themeTryPre: 'Gerageza',
    themeTryPost: '.',
    attachLabel: 'Ongeraho',
    files: 'Dosiye…',
    folder: 'Ububiko…',
    images: 'Amafoto…',
    pasteImage: 'Komeka ifoto',
    promptSnippets: "Ibice bigufi by'ibyifuzo…",
    tipPre: 'Icyitonderwa: andika',
    tipPost: 'Kugira ngo werekeze dosiye mu murongo.',
    url: 'URL…',
    wakingProfile: profile => `Gukangura ${profile}…`,
    newSessionPlaceholders: [
      'Turubaka iki?',
      'Ha OpenAmer umurimo',
      'Uratekereza iki?',
      'Sobanura icyo ukeneye',
      'Dukore ku ki?',
      'Baza icyo ushaka',
      'Tangirira ku ntego'
    ],
    followUpPlaceholders: [
      'Ohereza ubutumwa bukurikiraho',
      'Ongeraho ibisobanuro',
      'Sobanura neza icyifuzo',
      'Igikurikira ni iki?',
      'Komeza',
      'Bigeza kure kurushaho',
      'Hindura cyangwa ukomeze'
    ],
    queued: count => `${count} Biri ku murongo`,
    queuedPaused: count => `${count} Biri ku murongo — byahagaritswe by'agateganyo`,
    attachments: count => `${count} umugereka${count === 1 ? '' : 's'}`,
    previewLabel: label => `Reba mbere ${label}`,
    couldNotPreview: label => `Ntibyashobotse kureba mbere ${label}`,
    removeAttachment: label => `Kuraho ${label}`,
    promptLab: {
      title: "Laboratori y'ibibazo",
      description: 'Shakisha, urebe hakurikijwe iganiro, cyangwa ubike ibibazo byawe.',
      searchPlaceholder: 'Shakisha ibibazo',
      saved: 'Ibibazo byabitswe',
      savedEmpty: 'Nta bibibazo byabitswe kugeza ubu',
      topicsTitle: 'Ibiganiro',
      showLess: 'Garagaza mike',
      showMore: 'Garagaza byinshi',
      filterAll: 'Byose',
      filterCore: 'OpenAmer',
      filterOwn: 'Byanjye',
      empty: 'Nta ikibazo gihuye',
      emptyHint: 'Hitamo ikindi giganiro cyangwa ubure ubushakushatsi.',
      newPrompt: 'Ikibazo gishya',
      newPromptTitle: 'Umutitwe',
      newPromptBody: "Umwandiko w'ikibazo ufite [imyakahe]",
      savePrompt: 'Bika ikibazo',
      cancelPrompt: 'Hagarika',
      bookmark: 'Shyira ikibazo mu kiganza',
      unsavePrompt: 'Kuramo mu kiganza',
      removePrompt: 'Futa ikibazo',
      suggestedByCore: 'Byasuggestiwe na OpenAmer',
      createdByYou: 'Byakozwe na wowe',
      insertHint: 'Kuhitamo ikibazo kugira ngo gishyirwe mu mwandikora',
      topics: {
        analyze: 'Isesengura',
        ask: 'Baza',
        assist: 'Gufasha',
        followUp: 'Kurikira',
        code: 'Kwandika',
        create: 'Kubungoza',
        edit: 'Guhindura',
        learn: 'Kwiga',
        optimize: 'Kunoza',
        personalize: 'Guhindura ku buryo bwanjye',
        prepare: 'Gutegura',
        troubleshoot: 'Gutatanya ibibazo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: "Compareza isesengura ryifasho AI n'isesengura ry'umugongo kuri [purpose]: ingufu, ibibazo bidatuwe, no uburyo butwaye ku buryo bw'akazu.",
          title: "Compareza AI n'isesengura ry'umugongo"
        },
        'compare-options': {
          body: "Sobanura inyunguranyiriro n'ibibi bya [Option A] na [Option B] ku [project] hakoreshejwe ibyifasho bimwe gusa, hanyuma umburagareza kimwe w'umwuka w'impamake.",
          title: 'Gereranya ibitangwa A na B'
        },
        'compare-history': {
          body: 'Compareza uko [projects or approaches] byari bikoranye mu [time range] hanyuma ukure am lessons zikoreshwa kandi.',
          title: 'Compareza ibyari byashize'
        },
        'summarize-differences': {
          body: "Mu ikigero, garagaza ibintu bitandukanye by'ingenzi hagati [tool 1] na [tool 2] kuri [use case]: ubushobozi, ikiguzi, ikigero gukora, ibyago.",
          title: "Garagaza ibintu bitandukanye by'ibikoresho"
        },
        'root-cause': {
          body: "Isesengura [symptom] usepararize urwego rw'umubarendanga n'ibikora ku buryo. Kuri buri hypothesis, withe icyo kugenzura gishobora guhakana.",
          title: "Separaza urwego n'ikimenyetso"
        },
        'measure-claim': {
          body: 'Utekereza kwa [claim] ni [claim]. Define igipimo nyakuri gishobora kugirango cyangwa gukubana, hanyuma ugishyire kandi wandike umubare.',
          title: 'Hindura igitekerezo kigipimo'
        },
        'clarify-scope': {
          body: "Mbere yo gushyira [task] mu bikorwa, baza ibibazo bitandatu by'amahumwe y'ibisobanuro byuzuye guhindura imyunguranyiriro.",
          title: 'Sobanura mbere yo kubaka'
        },
        'challenge-assumptions': {
          body: "Shyiramo ku rutonde rw'ibyo iki gahinga gishinja ku [area]. Shyira ibimweho ibyo byemezwe n'ibyo byaba impungenge.",
          title: 'Eza ibisobanuro byihishe'
        },
        'whats-missing': {
          body: 'Ni iki gisobanura hano kugira ngo [goal] yarangije? Tanga ibibazo mu bishinga, ibizamiso, ibinyamakuru no gucunga amakosa, ukayibandanya.',
          title: 'Ni iki gisobanura kugezaho'
        },
        'decision-record': {
          body: "Andika inyandiko y'icyemezo igufi ku [decision]: umusanzu, amahitamo yasharuganywe, icyemezo, ingaruka, n'icyakemura gishobora guhindura.",
          title: "Andika inyandiko y'icyemezo"
        },
        'second-opinion': {
          body: "Kora nk'umuharuzi w'ibibazo ku [plan or code]. Ni heho ubona ko byakemura mbere, kandi ni ubuhe bwirinzi bwa kaga bwakora?",
          title: 'Shaka igitekerezo cya kabiri'
        },
        'plan-my-day': {
          body: 'Tanga imirimo idataranzwe muri uyu mushinga ukurikijwe ingaruka, maze ushyire ibintu bitatu byakagera uyu munsi, buri kimwe gifite impamvu.',
          title: 'Tegura umunsi wanjye'
        },
        'summarize-thread': {
          body: "Finya iyi miganira: ibyemezwe, ibibazo bibigira igisobanuro, n'ibizabera. Uburyo munsi 150 ibisobanuro.",
          title: 'Finya iyi nkoresho'
        },
        'draft-reply': {
          body: 'Andika igisubizo ku [message] mu ndimi yanjye: igifshort, gikora, nta bujiji. Shyira ikintu kimwe gikigomba gukibona.',
          title: 'Andika igisubizo'
        },
        checklist: {
          body: "Hindura [goal] ubu ni ikigendegendo cy'ibintu, buri kimwe gifite igipimo cy'kugenzura, kugira ngo nta gintu cyashyirwa ku byarangiye ibiho.",
          title: 'Hindura iki kuba ikigendegendo'
        },
        'meeting-notes': {
          body: "Hindura aya makuru ibintu gukora, buri kimwe gifite nyir'ubugendereza n'igipimo gikurikira, hanyuma ushyire ku rutonde ibisobanura.",
          title: 'Imakuru ibintu gukora'
        },
        'resume-work': {
          body: "Soma imiterere y'ubu mushinga wandu ubu ubwire ukuri aho twahagarara, ibyo byemezwe, n'igipimo gikurikira kimwe.",
          title: 'Komeza aho twahagarara'
        },
        'find-open-todos': {
          body: "Shakisha muri uyu mushinga TODO, FIXME n'inzira za code zitaragare, hanyuma ubwite urwego rw'akaga.",
          title: 'Shakisha ibintu bitagara'
        },
        'recap-session': {
          body: "Subiriza ikiganiro cya nyuma kuri [topic]: ibyahindutse ku disiki, ibyo byari gusa byasubijwe, n'ibyo bigomba ikimenyetso.",
          title: 'Subiriza ikiganiro cya nyuma'
        },
        'catch-up-changes': {
          body: "Nyereka ibyahindutse muri uyu repo kuva [date or commit], ukayandika ibintu byahindutse imyitwarire, ibihinduriro by'uburyo bwo kwandika code, n'ihinduriro ry'inyandiko.",
          title: 'Kureba impinduka'
        },
        'restore-context': {
          body: "Ongera kubaka imiterere yanjye ya [task] ukoresheje repo n'ibika: icyo ikora, uko igeragezwa, n'aho ikunze kugira ibibazo.",
          title: 'Subiza imiterere yanjye'
        },
        'code-review': {
          body: "Sura impinduka zigeze hano urebe niba hari ibyari byakemutse bikongera kuboneka, ibyitwa edge cases byibagiwe, n'ibigeragezwa bibura. Tangiza raporo ukurikije uburemere bw'ikibazo, uvuga ifayiri n'umurongo.",
          title: 'Gusuzuma kode'
        },
        'implementation-plan': {
          body: "Andika gahunda ngufi y'uko bizashyirwa mu bikorwa mbere yo gukora kode: ifayiri, uruturukiro rw'impinduka, ibyago, n'uko intambwe imwe n'imwe izageragezwa.",
          title: "Gahunda y'ishyirwa mu bikorwa"
        },
        'explain-this': {
          body: "Sobanura uko ibi bikora unyereke ifayiri z'ingenzi: aho itangirira, uko amakuru atambuka, n'ibice bitoroshye gusobanukirwa.",
          title: 'Sobanura iyi kode'
        },
        'write-tests': {
          body: "Andika ibigeragezwa (tests) bibura muri iyi mpinduka, harimo n'icyo cyatsindwa mbere yo gukosora. Bishyire mu bikorwa unyereke ibyavuyemo.",
          title: 'Andika ibigeragezwa bibura'
        },
        'find-bug': {
          body: 'Shaka impamvu [symptom] ibaho. Gira igitekerezo kimwe icyo ari cyo cyose, gishakire ibimenyetso cyangwa ukireke, hanyuma gusa uhindure kode.',
          title: 'Shaka ikosa (bug)'
        },
        'tighten-diff': {
          body: "Gabanya iyi mpinduka ukoresheje diff ntoya ishobora gukemura ikibazo. Garagaza ibyo waba wavuye n'impamvu.",
          title: 'Gira diff ntoya'
        },
        'scaffold-feature': {
          body: "Tegura [feature] ku buryo bwuzuye: imiterere y'amakuru, aho itangirira, ibigeragezwa n'inyandiko. Vita ifayiri yose uremye.",
          title: 'Tegura feature'
        },
        'write-readme': {
          body: "Andika README y'uyu mushinga: icyo ikora, uko bayikoresha, uko bagerageza niba ikora, n'imipaka yizwi.",
          title: 'Andika README'
        },
        'api-endpoint': {
          body: "Ongera endpoint ya [resource]: inzira (route), kwemeza amakuru, ibyago by'amakosa n'igigeragezwa kuri buri kintu. Kurikiza uburyo bumeze.",
          title: 'Ongera endpoint'
        },
        'ui-component': {
          body: "Kora [component] ukoresheje ibyari bisanzwe: imiterere yo gutegereza, iy'ubusa, iy'ikosa n'iyuzuye, hamwe n'ukoresha keyboard.",
          title: 'Kora UI component'
        },
        'sample-data': {
          body: "Kora amakuru y'icyitegererezo ya [entity]: imirongo 20 yerekana ibyago byose UI igomba kwihanganira.",
          title: "Kora amakuru y'icyitegererezo"
        },
        'rename-across': {
          body: 'Hindura [old name] ube [new name] aho hose ikoreshwa, harimo ibizamini, inyandiko na config. Erekana urutonde mbere yo guhindura.',
          title: 'Hindura izina muri codebase yose'
        },
        'extract-function': {
          body: "Sohora [block] uyishyire mu function ifite izina n'ikizamini. Komeza imyitwarire imeze kimwe kandi uvuge impamvu izina ari ryo.",
          title: 'Sohora function'
        },
        'migrate-api': {
          body: "Imura [call site] ujye kuri [new API]. Tanga urutonde rwa buri tandukaniro mu myitwarire kandi utorere buri rimwe n'ikizamini.",
          title: 'Imura kuri API nshya'
        },
        'update-deps': {
          body: "Vugurura [dependency] ujye kuri verisiyo nshya ihuye, kora ibigenzura, kandi utange raporo y'ibyacitse n'iyo diff yabikosoye.",
          title: 'Vugurura dependencies'
        },
        'format-pass': {
          body: "Koresha formatter kuri [path] nka commit yihariye kugira ngo impinduka nyayo ikurikira isomeke. Erekana ko diff ari iy'imitunganyirize gusa.",
          title: 'Gutunganya na formatter gusa'
        },
        'tour-codebase': {
          body: "Mpa urugendo rwo gusoma iyi codebase: dosiye eshanu zisobanura byinshi, mu rutonde rwiza, buri imwe n'interuro imwe.",
          title: 'Zenguruka codebase'
        },
        'teach-concept': {
          body: "Nyigisha [concept] uhereye ku byo nzi kuri [related thing], n'urugero rumwe rwakozwe n'umutego umwe.",
          title: 'Nyigisha igitekerezo'
        },
        'trace-dataflow': {
          body: 'Kurikirana [value] kuva aho yinjira muri sisitemu kugera aho ibikwa kandi igaragazwa. Vuga buri ntambwe ku dosiye na function.',
          title: "Kurikirana inzira y'amakuru"
        },
        'quiz-me': {
          body: "Mpa ikizamini kuri [topic] n'ibibazo bitanu bigenda bikomera, hanyuma usobanure ibyo natsinzwe.",
          title: 'Mpa ikizamini'
        },
        'reading-list': {
          body: "Mpa urutonde rugufi rwo gusoma kuri [topic]: amasoko y'ibanze mbere, kuri buri rimwe icyo asubiza n'icyo adasubiza.",
          title: 'Hitamo urutonde rwo gusoma'
        },
        'profile-hotpath': {
          body: "Kora profili ya [path or function] kandi uvuge ibiciro bitatu by'ibanze n'imibare. Ntuhindure kintu kugeza ibipimo byasubukuwe.",
          title: "Kora profili y'inzira ikoreshwa cyane"
        },
        'reduce-tokens': {
          body: 'Gabanya igiciro cya token cya [prompt or request] mo kabiri utatakaje ibice bihindura igisubizo. Erekana mbere na nyuma.',
          title: 'Gabanya igiciro cya token'
        },
        'cache-plan': {
          body: "Tegura cache ya [call]: urufunguzo, invalidation, ingorabahizi y'ibishaje, n'ikizamini kigaragaza ko gusoma ibishaje bidashobora kubaho.",
          title: 'Ongeraho cache'
        },
        'query-tuning': {
          body: 'Bika [query] byihuta kandi werekane gahunda mbere na nyuma. Niba gahunda ntibihinduka, byivuga maze ukareke.',
          title: 'Tuneza query'
        },
        'bundle-size': {
          body: "Sobanura icyatuma [bundle] yagura na [size] uyirimo ukabikora impamvu zihindutse. Urikore. Uratike icyo butandukanirwa ry'ubunyangamwezi.",
          title: 'Bika bundle'
        },
        'set-tone': {
          body: 'Kukira ubu ihereganye mu [tone, e.g. blunt and short]. Erega code na commits mu Icyongereza.',
          title: 'Shyiraho tone'
        },
        'set-format': {
          body: "Jibere n'ibisubizo mbere, hanyuma ibirango byitatu byo kwifasha. Nta giceguza, nta isesengura ry'umwaro.",
          title: "Shyiraho uburyo bw'ibisubizo"
        },
        'define-boundaries': {
          body: 'Iibukize aya mabwiriza kuri uyu mushinga: buri gihoraho [do this], ntihoze [do that]. Urukore nta kugira ubu.',
          title: 'Sobanura kora na ntukore'
        },
        'remember-context': {
          body: "Bika ibi nk'umusoburo wihariye: [fact]. Urikore mu maseshatura y'umusanzwe utagomba kubazwa.",
          title: 'Iibukize iki gisoburo'
        },
        'explain-my-style': {
          body: 'Soma ubutumwa bwanjye bwa nyuma wandike uburyo nkora mu ibintu byfive, hanyuma ubwire icyo wategerezwa guhindura kugira ngo bikwize.',
          title: 'Soma uburyo nkora'
        },
        'release-checklist': {
          body: "Andika urutonde rw'okureleasinga rw'[version]: icyo byaragenzwe, icyo cyashyirwa mu izina, icyo byatangazijwe, n'ihinduriro rikubikira rollback.",
          title: "Urutonde rw'okureleasinga"
        },
        'migration-plan': {
          body: "Andika gahunda y'ihinduriro rya [change]: urubanza rw'ibintu, icyo gishobora gukora kabiri k'umutekano, n'uburyo bwo kugenzura buri stage.",
          title: "Gahunda y'ihinduriro"
        },
        'test-plan': {
          body: "Andika gahunda y'ikigisha kya [feature]: ibintu bigaragaza, ikigisha kimwe kuri buri, n'iki wategerezwa kwandika mbere.",
          title: "Gahunda y'ikigisha"
        },
        'risk-register': {
          body: "Urandanye ibibazo byo mu [plan] ukoresheje akaga k'ibyo byakabije, ingaruka, n'ikimenyetso gikuru cy'inyuma cyane kuri buri.",
          title: "Urutonde rw'ibibazo"
        },
        'rollback-plan': {
          body: "Andika gahunda ya rollback ya [change]: ibintu byose byo kugaruka, amakuru agomba gukirwa, n'uburyo bwo kugaragaza ko rollback yabaye.",
          title: 'Gahunda ya rollback'
        },
        'debug-repro': {
          body: 'Kora uburyo buto bwo kwerekana [bug] kandi werekane ko bushidikanya. Nta gukosora mbere y’uko uburyo bwo kwerekana bwizewe.',
          title: 'Kora uburyo bwo kwerekana'
        },
        'read-stacktrace': {
          body: 'Soma iyi stack trace, vuga frame ya mbere ari iyacu, kandi uvuge uko kode yari imeze icyo gihe.',
          title: 'Soma stack trace'
        },
        'flaky-test': {
          body: 'Menya impamvu [test] idahoraho: ni igihe, imiterere isangiwe, cyangwa ibidukikije? Tanga ibimenyetso, hanyuma ukosore impamvu.',
          title: 'Tunganya test idahoraho'
        },
        'env-diff': {
          body: 'Gereranya ibidukikije aho [thing] ikora n’aho inanirwa: verisiyo, inzira, variables z’ibidukikije, uburenganzira.',
          title: 'Gereranya ibidukikije'
        },
        'recover-state': {
          body: 'Iyi miterere yarangijwe: [symptom]. Menya ibikiri byiza, bishyire mu bubiko, hanyuma utunganye intambwe imwe yagenzuwe icyarimwe.',
          title: 'Garura imiterere yarangijwe'
        }
      }
    }
  },
  statusStack: {
    agents: 'Abakozi',
    running: 'Birakora',
    stop: 'Hagarika',
    dismiss: 'Kuraho',
    coding: {
      title: "Ububiko bw'imirimo",
      noBranch: 'Nta ishami',
      detached: 'Yatandukanyijwe',
      clean: 'Sukura',
      review: 'Suzuma',
      close: 'Funga',
      openChanges: 'Fungura impinduka',
      openFile: 'Fungura dosiye',
      stage: 'Shyira',
      unstage: 'Kuraho',
      stageAll: 'Shyira byose',
      viewAsTree: "Reba nk'igiti",
      viewAsList: "Reba nk'urutonde",
      revert: 'Subiza',
      revertAll: 'Subiza byose',
      revertConfirm: 'Kureka impinduka kuri iyi dosiye no kuyisubiza uko yabitswe? Ntibishobora gusubizwa.',
      revertAllConfirm: 'Kureka impinduka zose no gusubiza dosiye uko zabitswe? Ntibishobora gusubizwa.',
      staged: 'Byashyizwe',
      noChanges: 'Nta mpinduka',
      notRepo: 'Ntabwo ari ububiko bwa git',
      noDiff: 'Nta itandukaniro ryo kwerekana',
      scopeUncommitted: 'Ntibyemejwe',
      scopeBranch: 'Ishami',
      scopeLastTurn: 'Icyiciro cya nyuma',
      commit: 'Emeza',
      commitAndPush: 'Emeza & Ohereza',
      generateCommitMessage: "Kora ubutumwa bw'emeza",
      stopGenerating: 'Hagarika gukora',
      createPr: 'Kora PR',
      openPr: 'Fungura PR',
      ghMissing: 'Shyiramo GitHub CLI (gh) maze winjire kugira ngo ufungure PRs',
      agentShip: 'Saba OpenAmer gufungura PR',
      agentShipPrompt:
        "Suzuma impinduka zihari, zemeze n'ubutumwa bw'emeza busobanutse bukurikije amabwiriza, ohereza ishami, maze ufungure PR.",
      newBranch: 'Ishami rishya',
      worktrees: "Ibiti by'akazi",
      commitPlaceholder: 'Ubutumwa (âŒ˜â†µ kugira ngo wemeze)',
      changed: count => `${count} byahindutse`,
      ahead: count => `Iri imbere ho ${count}`,
      behind: count => `Iri inyuma ho ${count}`,
      branchOffFrom: base => `Ishami rishya riva kuri ${base}`,
      switchTo: branch => `Hindukira kuri ${branch}`,
      switchFailed: branch => `Ntibyashobotse guhindukira kuri ${branch}`
    },
    background: count => `${count} Mu mbuganyuma`,
    subagents: count => `${count} Umukozi wungirije${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imirimo ${done}/${total}`,
    exit: code => `sohoka ${code}`
  },
  updates: {
    stages: {
      restart: 'Turongera gutangiza OpenAmer…',
      done: 'Ivugurura ryarangiye',
      manual: 'Vugurura uhereye kuri terminal yawe',
      guiSkew: 'Vugurura porogaramu yo kuri mudasobwa',
      error: 'Ivugurura ryahagaritswe',
      idle: 'Turitegura…',
      prepare: 'Turitegura…',
      fetch: 'Turakura…',
      pull: 'Turageze hafi…',
      pydeps: 'Turangiza…',
      update: 'Tuvugurura OpenAmer…',
      rebuild: 'Tubaka nanone porogaramu ya mudasobwa…'
    },
    checking: 'Turi gushaka ivugurura…',
    checkFailedTitle: 'Ntibyashobotse kugenzura ivugurura',
    tryAgain: 'Gerageza nanone',
    notAvailableTitle: 'Nta vugurura riboneka',
    unsupportedMessage: 'Iyi verisiyo ya OpenAmer ntishobora kwivugurura ubwayo iva mu porogaramu.',
    connectionRetry: 'Genzura interineti yawe hanyuma ugerageze nanone.',
    latestBody: 'Uri gukoresha verisiyo nshya.',
    latestBodyBackend: 'Backend iri gukoresha verisiyo nshya.',
    allSetTitle: 'Byose byiteguye',
    availableTitle: 'Hari ivugurura rishya',
    availableBody: 'Verisiyo nshya ya OpenAmer yiteguye gushyirwa.',
    availableTitleBackend: 'Hari ivugurura rya backend',
    availableBodyBackend: 'Verisiyo nshya ya backend ya OpenAmer yahujwe yiteguye gushyirwa.',
    availableBodyNoChangelog: "Verisiyo nshya yiteguye. Inyandiko z'ivugurura ntiziboneka kuri ubu bwoko bwo gushyira.",
    updateNow: 'Vugurura nonaha',
    maybeLater: 'Ahari nyuma',
    manualTitle: 'Vugurura uhereye kuri terminal yawe',
    manualBody:
      "Washyize OpenAmer uhereye ku murongo w'amategeko, bityo ivugurura na byo bikorwa aho. Shyiramo ibi muri terminal yawe:",
    manualPickedUp: 'OpenAmer izafata verisiyo nshya ubutaha uyitangije.',
    guiSkewTitle: 'Vugurura porogaramu ya desktop',
    guiSkewBody:
      'Backend yavuguruwe, ariko iyi pakeji ya desktop ntiyahinduwe. Vugurura cyangwa ongera ushyireho porogaramu ya desktop OpenAmer (AppImage / .deb / .rpm yawe) kugira ngo ihure nayo.',
    copy: 'Koporora',
    copied: 'Byakoporowe',
    done: 'Byarangiye',
    applyingBody:
      'Porogaramu ivugurura OpenAmer ifata mu idirishya ryayo hanyuma yongere ifungure OpenAmer mu buryo bwikora iyo birangiye. Ntukongere ufungure OpenAmer wowe ubwawe mu gihe ivugurura.',
    applyingBodyBackend:
      'Backend iri kure irashyira mu bikorwa ivugurura kandi izongera itangire. OpenAmer iyihuza yikora iyo yagarutse.',
    applyingClose: 'Iri dirishya rizafunga mu gihe ivugurura rikora, hanyuma OpenAmer yongere ifunguke yikora.',
    errorTitle: 'Ivugurura ntiryangiye',
    errorBody: 'Ntaguhangayike — nta kintu cyatakaye. Ushobora kongera kugerageza nonaha.',
    notNow: 'Ntabwo ubu',
    applyStatus: {
      preparing: 'Turi kuvugurura backend…',
      pulling: 'Backend iri kuvugururwa…',
      restarting: 'Backend irongera gutangira kugira ngo ishyireho ivugurura…',
      notAvailable: 'Ivugurura ntiriboneka kuri iyi backend.',
      failed: 'Ivugurura rya backend ryananiranye.',
      noReturn:
        "Seriveri y'inyuma ntiyongeye kuba kuri interineti. Ivugurura rishobora kuba ritakozwe — genzura host ya seriveri y'inyuma."
    },
    appErrors: {
      updateLocked:
        'Ivugurura ryahagaritswe: indi dirishani ya OpenAmer cyangwa terminal ikoresha openamer ifunga iyi installation. Yifunge hanyuma ugerageze.',
      updateFailed: 'Ivugurura ntiryakozwe. Ntuhangayike — nta kintu cyatakaye. Ushobora kongera ugerageza ubu.'
    },
    moreChanges: count => `+ izindi mpinduka ${count}${count === 1 ? '' : 's'} zirimo.`
  },
  install: {
    installLocalDesc: 'Kurura OpenAmer, ukore environment ya Python, hanyuma utangize backend kuri iyi mudasobwa.',
    localStartUnavailable:
      'Gushyiraho local ntibyashoboye gutangira. Ongera utangize OpenAmer Desktop hanyuma ugerageze.',
    remoteSetupTitle: 'Huza na OpenAmer ihari',
    remoteSetupDesc:
      'Shyiramo URL ya gateway yawe. OpenAmer Desktop izamenya niba ikeneye token cyangwa kwinjira muri browser.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Koresha URL shingiro ya gateway ya OpenAmer, ushiremo https:// iyo uri kure.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kugenzura uburyo bwo kwemeza kuri gateway...',
    probeError: 'Ntibyashobotse kugera kuri iyo gateway ya OpenAmer.',
    identityProvider: "umutanga w'umwirondoro wawe",
    authTitle: 'Kwemeza',
    authSignedIn: 'Kwinjira muri browser byarangiye.',
    connected: 'Byahujwe',
    signIn: 'Injira',
    enterUrlFirst: 'Banza ushiremo URL ya gateway.',
    signInIncomplete: "Idirishya ryo kwinjira ryafunze mbere y'uko kwemeza kurangira.",
    tokenTitle: "Token y'igihe cy'ukoresha",
    tokenDesc: "Shyiramo token y'igihe cy'ukoresha uyikuye mu dosiye .env ya gateway iri kure.",
    pasteSessionToken: "Shyiramo token y'igihe cy'ukoresha",
    incompleteSignInTest: 'Injira mbere yo kugerageza iyi gateway isaba OAuth.',
    stageStates: {
      pending: 'Bitegereje',
      running: 'Birashyirwaho',
      succeeded: 'Byarangiye',
      skipped: 'Byasimbuwe',
      failed: 'Byananiwe'
    },
    oneTimeTitle: 'OpenAmer ikeneye gushyirwaho rimwe gusa',
    installCommand: 'Itegeko ryo gushyiraho',
    copyCommand: 'Koporora itegeko',
    viewDocs: 'Reba inyandiko zo gushyiraho',
    installTo: 'Bizashyirwaho mu',
    retryAfterRun: 'Nayikoresheje -- ongera ugerageze',
    setupChoiceTitle: 'Gutunganya OpenAmer Desktop',
    setupChoiceDesc:
      'Huzuza iyi porogaramu na gateway ya OpenAmer usanzwe ukoresha, cyangwa ushyire OpenAmer kuri iyi mudasobwa.',
    connectExistingTitle: 'Huzuza kuri OpenAmer ihari',
    connectExistingShort: 'Huzuza ihari',
    connectExistingDesc:
      "Koresha seriveri y'inyuma ya kure ufite token y'ikiganiro cyangwa winjire ukoresheje mushakisha. Nta gushyiraho kuri iyi mudasobwa kuzatangira.",
    installLocalTitle: 'Shyiramo OpenAmer kuri mudasobwa yawe',
    incompleteTokenTest: "Injiza token y'ikiganiro mbere yo kugerageza uyu muhora.",
    testConnection: 'Gerageza guhuza',
    applyRemote: 'Emeza unongere uhuze',
    backToSetup: 'Subira inyuma',
    failedTitle: 'Gushyiraho byanze',
    settingUpTitle: 'Gutegura OpenAmer Agent',
    finishingTitle: 'Kurangiza',
    failedDesc:
      'Imwe mu ntambwe zo gushyiraho yanze. Kuri Windows, ibi bishobora kubaho iyo OpenAmer CLI cyangwa desktop indi ikora. Hagarika OpenAmer zose zikora, hanyuma ugerageze ukundi. Reba amakuru ari hasi cyangwa log ya desktop kugira ngo ubone inyandiko yuzuye.',
    activeDesc:
      'Iyi ni igenamiterere rimwe gusa. Installer ya OpenAmer iri gukurura ibikenewe no kugena mudasobwa yawe. Gutangiza gukurikira bizasimbuka iyi ntambwe.',
    fetchingManifest: "Gukurura manifest y'ishyirwa...",
    error: 'Ikosa',
    hideOutput: 'Hisha ibisohoka bya installer',
    showOutput: 'Erekana ibisohoka bya installer',
    noOutput: 'Nta bisohotse kugeza ubu.',
    cancelling: 'Birahagarikwa...',
    cancelInstall: 'Hagarika gushyiraho',
    transcriptSaved: 'Inyandiko yuzuye yabitswe muri',
    copiedOutput: 'Byakoporowe!',
    copyOutput: 'Koporora ibisohoka',
    reloadRetry: 'Ongera utangize kandi ugerageze',
    unsupportedDesc: platform =>
      `Kwinjiza byikora ku nshuro ya mbere ntibiraboneka kuri ${platform}. Fungura umurongo w'amabwiriza maze ukoreshe ibwiriza rikurikira, hanyuma wongere utangize iyi porogaramu. Ku nshuro zikurikira, iyi ntambwe izasimbukwa.`,
    authNeedsOauth: provider => `Injira ukoresheje ${provider} mbere yo kugerageza iri rembo.`,
    signInWith: provider => `Injira ukoresheje ${provider}`,
    testSucceeded: (baseUrl, version) => `Byahujwe na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Intambwe ${completed} muri ${total} zuzuye`,
    currentStage: stage => ` -- ubu: ${stage}`,
    lines: count => `Umurongo ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Reka tugutegure kuri OpenAmer Agent',
    headerDesc: 'Huza utanga moderi utangire kuganira. Amahitamo menshi afata gukanda rimwe.',
    preparingInstall: "OpenAmer irimo kurangiza gushyiraho. Bisanzwe bifata munsi y'umunota ku ikoreshwa rya mbere.",
    starting: 'Gutangiza OpenAmer…',
    lookingUpProviders: 'Turashakisha abatanga...',
    collapse: 'Kunyeganya',
    otherProviders: 'Abandi batanga',
    haveApiKey: 'Mfite urufunguzo rwa API',
    chooseLater: 'Nzahitamo utanga nyuma',
    recommended: 'Byashishikarizwa',
    connected: 'Byahujwe',
    featuredPitch:
      "Kwiyandikisha kumwe, moderi zirenga 300 z'ambere — ni yo nzira yashishikarizwa yo gukoresha OpenAmer",
    fireworksPitch: "API ya moderi itaziguye — moderi z'ambere zicumbikiwe na Fireworks",
    openRouterPitch: "Urufunguzo rumwe, moderi amagana — ni ihitamo ry'ibanze rikomeye",
    apiKeyOptions: {
      fireworks: {
        short: 'API ya moderi itaziguye',
        description: 'Kubona mu buryo butaziguye moderi zicumbikiwe na Fireworks AI.'
      },
      openrouter: {
        short: 'urufunguzo rumwe, moderi nyinshi',
        description:
          "Icumbika moderi amagana inyuma y'urufunguzo rumwe. Ni ihitamo ryiza ry'ibanze ku mashyirwaho mashya."
      },
      openai: {
        short: 'Moderi zo mu cyiciro cya GPT',
        description: 'Kubona mu buryo butaziguye moderi za OpenAI.'
      },
      gemini: {
        short: 'Moderi za Gemini',
        description: 'Kugera kuri moderi za Google Gemini mu buryo butaziguye.'
      },
      xai: {
        short: 'Moderi za Grok',
        description: 'Kugera kuri moderi za xAI Grok mu buryo butaziguye.'
      },
      local: {
        short: 'Kuri seriveri yawe',
        description:
          "Erekana OpenAmer ku endpoint ihuye na OpenAI yo mu karere cyangwa yakiriye kuri seriveri yawe (vLLM, llama.cpp, Ollama, n'ibindi)."
      }
    },
    backToSignIn: 'Subira ku kwinjira',
    getKey: 'Fata urufunguzo',
    replaceCurrent: 'Simbuza agaciro kariho',
    pasteApiKey: 'Komeka API key',
    localApiKeyPlaceholder: 'Urufunguzo rwa API (si ngombwa — gusa niba endpoint yawe iyisaba)',
    couldNotSave: 'Ntibyashobotse kubika ibyangombwa byo kwinjira.',
    connecting: 'Guhuza',
    update: 'Vugurura',
    flowSubtitles: {
      pkce: 'Ifungura mushakisha wawe kugira ngo winjire, hanyuma ikomeze hano',
      device_code: 'Ifungura paji yo kwemeza muri mushakisha wawe — OpenAmer ihuza yikora',
      external: 'Injira rimwe muri terminal yawe, hanyuma ugaruke mu kiganiro'
    },
    signInFailed: 'Kwinjira byanze. Ongera ugerageze.',
    pickDifferentProvider: 'Hitamo undi mutanga serivisi',
    authorizeThere: 'Tanga uburenganzira kuri OpenAmer aho.',
    copyAuthCode: "Koporora kode y'uburenganzira maze uyishyire hepfo.",
    pasteAuthCode: "Shyira kode y'uburenganzira",
    reopenAuthPage: "Ongera ufungure urupapuro rw'uburenganzira",
    reopenSignInPage: 'Ongera ufungure urupapuro rwo kwinjira',
    waitingAuthorize: 'Turategereje ko wemera...',
    signedIn: 'Nimaze kwinjira',
    reopenVerification: 'Ongera ufungure urupapuro rwo kwemeza',
    copy: 'Koporora',
    defaultModel: 'Moderi isanzwe',
    freeTier: "Icyiciro cy'ubuntu",
    pro: 'Umwuga',
    free: 'Ubuntu',
    change: 'Hindura',
    startChatting: 'Tangira',
    startingSignIn: provider => `Gutangira kwinjira kuri ${provider}...`,
    verifyingCode: provider => `Kugenzura kode yawe kuri ${provider}...`,
    connectedProvider: provider => `${provider} yahujwe`,
    connectedPicking: provider => `${provider} yahujwe. Guhitamo moderi ibanza...`,
    signInWith: provider => `Injira ukoresheje ${provider}`,
    openedBrowser: provider => `Twafunguye ${provider} muri mushakisha yawe.`,
    autoBrowser: provider =>
      `Twafunguye ${provider} muri mushakisha yawe. Emererayo OpenAmer maze uhuzwe mu buryo bwikora — nta cyo gukoporora cyangwa komeka.`,
    externalPending: provider =>
      `${provider} yinjirira muri CLI yayo. Koresha iri tegeko mu mwanya w'amategeko, hanyuma ugaruke uhitemo "Ninjiye":`,
    deviceCodeOpened: provider => `Twafunguye ${provider} muri mushakisha yawe. Injizayo iyi kode:`,
    price: (input, output) => `${input} y'ibyinjira / ${output} y'ibisohoka kuri miliyoni y'utumenyetso`,
    docs: provider => `Inyandiko ${provider}`
  },
  modelPicker: {
    title: 'Hindura moderi',
    current: 'ubu:',
    unknown: '(ntibizwi)',
    search: 'Shungura abatanga na moderi...',
    noModels: 'Nta moderi zabonetse.',
    addProvider: 'Ongeraho umutanga',
    loadFailed: 'Ntibyashobotse gutangiza modeli',
    noAuthenticatedProviders: 'Nta batanga serivisi bemewe.',
    proNeedsSubscription: 'Modeli za Pro zisaba kwiyandikisha kwa OpenAmer kwishyuwe.',
    free: 'Ubuntu',
    freeTier: "Urwego rw'ubuntu",
    priceTitle: "Igiciro cy'ibyinjiye / ibisohotse kuri miliyoni ya tokens",
    wasPrice: 'yari',
    pro: 'Inzobere'
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'Kugenzura igitekerezo',
      disconnected: 'Yatandukanyijwe',
      openSystem: 'Fungura panel ya sisitemu',
      recentActivity: 'Ibikorwa biheruka',
      viewAllLogs: 'Reba ibyanditswe byose →',
      messagingPlatforms: "Imbuga z'ubutumwa",
      gateway: 'Irembo',
      connected: 'Bihujwe',
      connecting: 'Birahuzwa',
      offline: 'Nta murongo',
      inferenceReady: 'Gusuzuma byiteguye',
      inferenceNotReady: 'Gusuzuma ntibyiteguye',
      connection: label => `Ihuza: ${label}`
    },
    approvalMode: {
      title: 'Uburyo bwo kwemeza',
      manual: 'Intoki',
      manualDescription: "Baza mbere y'ibikorwa bisaba kwemezwa",
      smart: 'Ubwenge',
      smartDescription: 'Suzuma ibikorwa mu buryo bwikora kandi ubaze iyo bikenewe',
      off: 'Birazimitse',
      offDescription: 'Gukora nta kwemeza',
      ariaLabel: mode => `Uburyo bwo kwemeza: ${mode}`
    },
    statusbar: {
      unknown: 'ntibizwi',
      restart: 'Ongera utangire',
      update: 'Vugurura',
      updateInProgress: 'Ivugurura ririmo gukorwa',
      closeCommandCenter: "Funga Ikigo cy'Amabwiriza",
      openCommandCenter: "Fungura Ikigo cy'Amabwiriza",
      showTerminal: 'Erekana terminal',
      openModelPicker: 'Fungura umutoranyo wa modeli',
      modelPinned: "Yapinnywe nawe; ibiganiro bishya bikoresha iyi mu cyimbo cy'iyisanzwe yo mu Igenamiterere",
      hideTerminal: 'Hisha terminal',
      gateway: 'Irembo',
      gatewayReady: 'Byiteguye',
      gatewayNeedsSetup: 'Bikeneye gushyirwaho',
      gatewayChecking: 'Biragenzurwa',
      gatewayConnecting: 'Birahuzwa',
      gatewayOffline: 'Ntibiri kumurongo',
      gatewayRestarting: 'Birasubiramo…',
      gatewayTitle: "Imiterere y'irembo rya OpenAmer ryo gusuzuma",
      agents: 'Abakozi',
      closeAgents: 'Funga abakozi',
      openAgents: 'Fungura abakozi',
      openCron: 'Fungura imirimo ya Cron',
      openWebhooks: 'Fungura webhooks',
      starmap: "Ishusho y'ububiko",
      openStarmap: "Fungura ishusho y'ububiko",
      turnRunning: 'Birakora',
      currentTurnElapsed: "Igihe cyakoreshejwe ku nshuro y'ubu",
      contextUsage: "Ikoreshwa ry'ibirimo",
      contextUsagePanel: {
        categories: {
          conversation: 'Ikiganiro',
          memory: 'Ububiko',
          rules: 'Amategeko',
          skills: 'Ubuhanga',
          subagent_definitions: "Ibisobanuro by'abakozi bato",
          system_prompt: 'Ubutumwa bwa sisitemu',
          tool_definitions: "Ibisobanuro by'ibikoresho",
          mcp: 'MCP'
        },
        empty: "Nta makuru y'ibirimo araboneka",
        loading: 'Gupakira isesengura…',
        title: "Ikoreshwa ry'ibirimo",
        percentFull: percent => `Byuzuye ${percent}%`,
        tokenSummary: (used, max) => `Uduce tw'inyandiko ${used} / ${max}`
      },
      openContextUsage: "Fungura isesengura ry'ikoreshwa ry'ibirimo",
      session: 'Isesheni',
      runtimeSessionElapsed: "Igihe cy'isesheni cyakoreshejwe",
      yoloOn:
        "YOLO irakora — kwemeza amabwiriza ateye akaga bikorwa mu buryo bwikora. Kanda kuyizimya. Shift+click iyihindura ku rwego rw'isi yose.",
      yoloOff:
        "YOLO ifunze — kanda kwemeza amabwiriza ateye akaga mu buryo bwikora. Shift+click iyihindura ku rwego rw'isi yose.",
      modelNone: 'nta cyo',
      noModel: 'nta modeli',
      switchModel: 'Hindura modeli',
      webhooks: 'Amawebuhuku',
      commitsBehind: (count, branch) => `${count} komiti${count === 1 ? '' : 's'} inyuma ya ${branch}`,
      desktopVersion: version => `OpenAmer yo kuri mudasobwa verisiyo ${version}`,
      backendVersion: version => `Igice cy'inyuma verisiyo ${version}`,
      clientLabel: version => `Porogaramu y'umukiriya verisiyo ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Iya kure: ${host}`,
      connectionCloud: host => `Igicu: ${host}`,
      connectionCloudTooltip: host => `Ihujwe na OpenAmer yo mu gicu kuri ${host} · kanda ucunge`,
      connectionSshTooltip: host => `Uhujwe na ${host} ukoresheje SSH · kanda ucunge`,
      connectionRemoteTooltip: host => `Uhujwe na seriveri ya kure ${host} · kanda ucunge`,
      backendLabel: version => `seriveri y'inyuma verisiyo ${version}`,
      commit: sha => `impinduka ${sha}`,
      branch: branch => `ishami ${branch}`,
      subagents: count => `${count} umufasha wungirije${count === 1 ? '' : 's'}`,
      failed: count => `${count} byananiranye`,
      running: count => `${count} birakora`,
      cron: 'Imirimo iteganyijwe',
      modelTitle: (provider, model) => `Moderi · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: "Igenzura ry'idirishya",
    paneControls: "Igenzura ry'igice",
    appControls: "Igenzura ry'porogaramu",
    modelMenu: {
      search: 'Shakisha modeli',
      noModels: 'Nta modeli zabonetse',
      editModels: 'Hindura modeli…',
      refreshModels: 'Vugurura modeli',
      fast: 'Byihuse'
    },
    modelOptions: {
      noOptions: 'Nta mahitamo kuri iyi moderi',
      options: 'Amahitamo',
      thinking: 'Gutekereza',
      fast: 'Byihuse',
      effort: 'Imbaraga',
      minimal: 'Bike cyane',
      low: 'Bike',
      medium: 'Hagati',
      high: 'Byinshi',
      xhigh: 'Byinshi cyane',
      max: 'Ntarengwa',
      ultra: 'Birenze',
      updateFailed: 'Kuvugurura amahitamo ya moderi byanze',
      fastFailed: 'Kuvugurura uburyo bwihuse byanze'
    }
  },
  rightSidebar: {
    emptyTitle: 'Ubusa',
    emptyBody: 'Iyi dosiye ntacyo irimo.',
    treeErrorTitle: "Ikosa ry'igiti",
    treeErrorBody: "Igiti cy'adosiye cyahuye n'ikosa mu kwerekana iyi dosiye.",
    tryAgain: 'Ongera ugerageze',
    loadingTree: "Gutakura igiti cy'adosiye",
    loadingFiles: 'Gutakura adosiye',
    terminalHide: 'Hisha terminal',
    terminalsAria: 'Amateminali',
    terminalNew: 'Terminal nshya',
    terminalCloseOthers: 'Funga ibindi',
    terminalCloseAll: 'Funga byose',
    addToChat: 'Ongeraho mu kiganiro',
    aria: "Umurongo w'iburyo",
    panelsAria: "Paneli z'umurongo w'iburyo",
    files: 'Sisitemu ya dosiye',
    terminal: "Ihuriro ry'amategeko",
    noFolderSelected: 'Nta bubiko bwatoranyijwe',
    changeCwdTitle: 'Hindura ububiko ukoreramo',
    remotePickerTitle: 'Hitamo ububiko bwa kure',
    remotePickerDescription: 'Reba ububiko kuri backend ihujwe.',
    remotePickerSelect: 'Hitamo ububiko',
    openFolder: 'Fungura ububiko',
    refreshTree: 'Vugurura igiti',
    collapseAll: 'Kunga ububiko bwose',
    previewUnavailable: 'Igaragaza ntiriboneka',
    noProjectTitle: 'Nta mushinga',
    noProjectBody: 'Fungura umushinga kugira ngo urebe dosiye zawo kandi usuzume impinduka.',
    noProjectOpen: 'Nta mushinga wafunguwe',
    noDiffs: 'Nta itandukaniro',
    unreadableTitle: 'Ntibisomwa',
    folderTip: cwd => `${cwd} — kanda uhindure ububiko`,
    couldNotPreview: path => `Ntibyashobotse kureba mbere ${path}`,
    unreadableBody: error => `Ntibyashobotse gusoma ubu bubiko (${error}).`
  },
  preview: {
    tab: 'Reba mbere',
    closeOthers: 'Funga ibindi',
    closeToRight: 'Funga ibiri iburyo',
    closeAll: 'Funga byose',
    closePane: "Funga agace k'ireba mbere",
    loading: 'Gutakura ireba mbere',
    unavailable: 'Ireba mbere ntiriboneka',
    web: {
      tryAgain: 'Ongera ugerageze',
      restarting: 'OpenAmer irimo kongera gutangira...',
      askRestart: 'Saba OpenAmer kongera gutangiza seriveri',
      restartingTitle: "Turongera gutangiza seriveri y'ibyerekanwa",
      restartingMessage: "OpenAmer ikora mu nyuma. Reba konsole y'ibyerekanwa kugira ngo umenye aho bigeze.",
      restartFailed: 'Kongera gutangiza seriveri byanze',
      hideConsole: "Hisha konsole y'ibyerekanwa",
      showConsole: "Erekana konsole y'ibyerekanwa",
      hideDevTools: "Hisha DevTools y'ibyerekanwa",
      openDevTools: "Fungura DevTools y'ibyerekanwa",
      unknownError: 'ikosa ritazwi',
      restartedTitle: "Seriveri y'ibyerekanwa yongeye gutangira",
      reloadingNow: 'Turongera gutangiza ibyerekanwa ubu.',
      restartFailedTitle: 'Kongera gutangiza ibyerekanwa byanze',
      restartFailedMessage: 'OpenAmer ntiyashoboye kongera gutangiza seriveri.',
      stillWorking:
        'OpenAmer iracyakora, ariko nta gisubizo cyo kongera gutangiza kirageze. Komande ya seriveri ishobora kuba irimo gukora imbere.',
      workspaceReloading: "Umwanya w'akazi wahindutse, turongera gutangiza ibyerekanwa",
      moduleMimeDescription:
        "Amaskripti ya module atangwa na MIME type itari yo. Akenshi ibi bivuze ko seriveri y'amafayili static itanga porogaramu ya Vite/React aho kuba seriveri y'iterambere y'umushinga.",
      unreachableDescription: "Paje y'ibyerekanwa ntiyashoboye kugerwaho.",
      fallbackTitle: 'Ibyerekanwa',
      appFailedToBoot: "Porogaramu y'ibyerekwa yananiwe gutangira",
      serverNotFound: 'Seriveri ntiyabonetse',
      failedToLoad: 'Ibyerekwa byananiwe gupakira',
      lookingRestart: taskId => `OpenAmer irashaka seriveri y'ibanze yo kongera gutangiza (${taskId})`,
      startRestartFailed: message => `Ntibyashobotse gutangira kongera gutangiza seriveri: ${message}`,
      finishedRestarting: message =>
        `OpenAmer yarangije kongera gutangiza seriveri y'ibanze${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Kongera gutangiza seriveri byananiranye: ${message}`,
      fileChanged: url => `Dosiye yahindutse, kongera kwerekana ibanze: ${url}`,
      filesChanged: (count, url) => `Impinduka ${count} muri dosiye, kongera kwerekana ibanze: ${url}`,
      watchFailed: message => `Ntibyashobotse gukurikirana dosiye y'ibanze: ${message}`,
      loadFailedConsole: (code, message) => `Gupakira byananiranye${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Fungura ${url}`
    },
    opening: 'Birifungura...',
    hide: 'Hisha',
    openPreview: 'Fungura iboneka mbere',
    openInBrowser: 'Fungura muri mushakishamakuru',
    sourceLineTitle: 'Kanda uhitore · shift-click wague · kurura ujye aho wandikira',
    source: 'INKOMOKO',
    renderedPreview: 'IBONEKA MBERE',
    diff: 'ITANDUKANIRO',
    unknownSize: 'ingano itazwi',
    binaryTitle: "Ibi bisa nk'idosiye y'ibinari",
    largeTitle: 'Iyi dosiye ni nini',
    previewAnyway: 'Reba mbere nubwo bimeze',
    truncated: 'Kwerekana 512 KB za mbere.',
    noInlineTitle: 'Nta iboneka mbere mu murongo',
    edit: 'Hindura',
    editing: 'Birahindurwa',
    unsavedChanges: 'Impinduka zitabitswe',
    diskChangedTitle: 'Dosiye yahindutse kuri disiki',
    diskChangedBody:
      'Iyi dosiye yahindutse kuva uyifungura. Yisimbuze verisiyo yawe, cyangwa ureke impinduka zawe hanyuma wongere uyikure?',
    overwrite: 'Yisimbuze',
    discardReload: 'Reka & ongera uyikure',
    console: {
      deselect: 'Kuraho guhitamo ikintu',
      select: 'Hitamo ikintu',
      copyFailed: 'Ntibyashobotse gukoporora ibisohoka bya console',
      copyEntry: 'Koporora iki kintu',
      sendEntry: 'Ohereza iki kintu mu kiganiro',
      resize: "Hindura ingano ya console y'iboneza",
      title: "Console y'iboneza",
      sendToChat: 'Ohereza mu kiganiro',
      copySelected: "Koporora ibyahiswemo mu bubiko bw'akanya",
      copyAll: "Koporora byose mu bubiko bw'akanya",
      copy: 'Koporora',
      clear: 'Siba',
      empty: 'Nta butumwa bwa console burahari.',
      promptHeader: "Console y'iboneza:",
      sentTitle: 'Byoherejwe mu kiganiro',
      messages: count => `Ubutumwa ${count} bwo mu gice cy'amabwiriza`,
      selected: count => `${count} byatoranyijwe`,
      sentMessage: count => `Inyandiko ${count} z'ibyabaye ${count === 1 ? 'y' : 'ies'} zongewe mu mwanditsi`
    },
    linkHint: "âŒ˜/Ctrl-click kugira ngo ubone akabari k'ibyitegerezo",
    closeTab: label => `Funga ${label}`,
    binaryBody: label => `Kureba mbere ${label} bishobora kwerekana inyandiko idasomeka.`,
    largeBody: (label, size) => `${label} ifite ${size}. OpenAmer izerekana gusa kilobayiti 512 za mbere.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} iracyashobora kugerekwa nk'amakuru afasha.`,
    saveFailed: message => `Ntibyashobotse kubika: ${message}`
  },
  zones: {
    showHeader: 'Erekana umutwe',
    hideHeader: 'Hisha umutwe',
    minimize: 'Gabanura',
    restore: 'Garura',
    closeRunningTitle: 'Gufunga tab iri gukora?',
    closeRunningBody:
      'Iki kiganiro kiracyakora (cyangwa gitegereje ibyo winjiza). Gufunga tab birabihisha — sesiyo igumana aho igeze kandi ishobora kongera gufungurwa mu ruhande.',
    closeRunningConfirm: 'Funga tab',
    closeOthers: 'Funga izindi',
    closeToRight: 'Funga ibiri iburyo',
    closeAll: 'Funga zose',
    newSessionTab: 'Tab nshya ya sesiyo',
    dirUp: 'hejuru',
    dirDown: 'hasi',
    dirLeft: 'ibumoso',
    dirRight: 'iburyo',
    pluginDisabledBody: "Ongera uyemere muri Igenamiterere → Ibikoresho by'inyongera kugira ngo akabari kagaruke.",
    editTitle: 'Imipangire',
    editHint: "Hitamo imipangire, cyangwa kurura utubari hagati y'uturere. Kanda iburyo ku karere kugira ngo ugabanye.",
    reset: 'Subiza',
    templates: 'Inyandikorugero',
    custom: 'Gihariwe',
    newGridLayout: "Imiterere nshya y'urusaku",
    saveCurrentAs: "Bika imiterere iriho nk'icyitegererezo",
    nameLayoutPlaceholder: "Tanga izina ry'iyi miterere…",
    zoneEditorTitle: "Muhinduzi w'uduce",
    editorHintPre: 'kanda kugira ngo utandukanye ·',
    editorHintPost:
      'hindura umurongo · kurura unyuze mu duce kugira ngo uhuze · kurura imbibi zisangiwe kugira ngo uhindure ingano',
    templateColumns: 'Inkingi',
    templateRows: 'Imirongo',
    templateGrid: 'Urusaku',
    templatePriority: 'Icyihutirwa',
    saveApply: 'Bika & ushyire mu bikorwa',
    notExpressible: "iyi miterere irafatana (pinwheel) — ntishobora kugaragazwa nk'ibice byometse kugeza ubu",
    split: dir => `Gabanya ${dir}`,
    move: dir => `Himura ${dir}`,
    pluginDisabled: pluginId => `Icomeka "${pluginId}" ryahagaritswe`,
    missingPane: paneId => `Igice kibura: ${paneId}`,
    deletePreset: name => `Siba ${name}`,
    zoneTag: index => `Agace ${index}`,
    mergeZones: count => `Huza uduce ${count}`,
    customZoneName: count => `Imiterere yihariye y'uduce ${count}`,
    layoutNamePlaceholder: fallback => `Izina ry'imiterere (${fallback})`,
    zoneCount: count => `Uduce ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Gupakira ikiganiro',
      showEarlier: 'Erekana ubutumwa bwa mbere',
      loadingResponse: 'OpenAmer iri gupakira igisubizo',
      thinking: 'Gutekereza',
      copy: 'Koporora',
      refresh: 'Vugurura',
      moreActions: 'Ibindi bikorwa',
      branchNewChat: 'Ishami mu kiganiro gishya',
      dismissError: 'Kuraho ikosa',
      readAloudFailed: 'Gusoma mu ijwi byanze',
      preparingAudio: 'Turategura amajwi...',
      stopReading: 'Hagarika gusoma',
      readAloud: 'Soma mu ijwi',
      editMessage: 'Hindura ubutumwa',
      expandMessage: 'Kurambura ubutumwa',
      scrollToBottom: 'Manuka ku mpera',
      stop: 'Hagarika',
      restorePrevious: 'Subiza aho hambere ho kugarukira',
      restoreCheckpoint: 'Subiza aho ho kugarukira',
      restoreFromHere: 'Subiza aho ho kugarukira — ongera uhereye kuri iri bwiriza',
      restoreTitle: 'Subiza kuri aho hantu ho kugarukira?',
      restoreBody:
        "Ibiri nyuma y'iri bwiriza byose bikurwa mu kiganiro, kandi iri bwiriza rizongera gukora uhereye aha.",
      restoreConfirm: 'Subiza & ongera',
      restoreNext: 'Subiza aho ho kugarukira hakurikira',
      goForward: 'Jya imbere',
      sendEdited: 'Ohereza ubutumwa bwahinduwe',
      attachingFile: 'Turi kwongeraho...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Uyu munsi, ${time}`,
      yesterday: time => `Ejo hashize, ${time}`
    },
    tool: {
      titles: {
        edit_file: {
          pending: 'Guhindura dosiye',
          pendingAction: 'Guhindura',
          done: 'Dosiye yahinduwe'
        },
        execute_code: {
          done: 'Yakoresheje kode',
          pending: 'Gukora script',
          pendingAction: 'Gukora script'
        },
        image_generate: {
          done: 'Yakoze ishusho',
          pending: 'Gukora ishusho',
          pendingAction: 'Gukora'
        },
        list_files: {
          done: 'Yashyize dosiye ku rutonde',
          pending: 'Gushyira dosiye ku rutonde',
          pendingAction: 'Gushyira ku rutonde'
        },
        patch: {
          done: 'Yakosoye dosiye',
          pending: 'Gukosora dosiye',
          pendingAction: 'Gukosora'
        },
        read_file: {
          done: 'Yasomye dosiye',
          pending: 'Gusoma dosiye',
          pendingAction: 'Gusoma'
        },
        search_files: {
          done: 'Yashakishije dosiye',
          pending: 'Gushakisha dosiye',
          pendingAction: 'Gushakisha'
        },
        browser_fill: {
          pendingAction: 'Kuzuza',
          done: "Umwanya w'ifishi wujujwe",
          pending: "Kuzuza umwanya w'ifishi"
        },
        browser_navigate: {
          done: 'Paji yafunguwe',
          pending: 'Gufungura paji',
          pendingAction: 'Gufungura'
        },
        browser_snapshot: {
          done: "Ifoto y'ipaji yafashwe",
          pending: "Gufata ifoto y'ipaji",
          pendingAction: 'Gufata'
        },
        browser_take_screenshot: {
          done: 'Ifoto ya ecran yafashwe',
          pending: 'Gufata ifoto ya ecran',
          pendingAction: 'Gufata'
        },
        browser_type: {
          done: 'Yanditse kuri paji',
          pending: 'Kwandika kuri paji',
          pendingAction: 'Kwandika'
        },
        clarify: {
          done: 'Yabajije ikibazo',
          pending: 'Kubaza ikibazo',
          pendingAction: 'Kubaza'
        },
        cronjob: {
          done: 'Umurimo wa Cron',
          pending: 'Gutegura umurimo wa Cron',
          pendingAction: 'Gutegura'
        },
        browser_click: {
          done: "Byakanda ku kintu cy'urupapuro",
          pending: "Birakanda ku kintu cy'urupapuro",
          pendingAction: 'Gukanda'
        },
        session_search_recall: {
          done: "Amateka y'ikiganiro yashakishijwe",
          pending: "Gushakisha amateka y'ikiganiro",
          pendingAction: 'Gushakisha'
        },
        terminal: {
          done: 'Itegeko ryakozwe',
          pending: 'Gukora itegeko',
          pendingAction: 'Gukora'
        },
        todo: {
          done: 'Ibikorwa byavuguruwe',
          pending: 'Kuvugurura ibikorwa',
          pendingAction: 'Kuvugurura'
        },
        vision_analyze: {
          done: 'Ifoto yasesenguwe',
          pending: 'Gusesengura ifoto',
          pendingAction: 'Gusesengura'
        },
        web_extract: {
          done: 'Urupapuro rwa interineti rwasomwe',
          pending: 'Gusoma urupapuro rwa interineti',
          pendingAction: 'Gusoma'
        },
        web_search: {
          done: 'Urubuga rwashakishijwe',
          pending: 'Gushakisha urubuga',
          pendingAction: 'Gushakisha'
        },
        write_file: {
          done: 'Dosiye yahinduwe',
          pending: 'Guhindura dosiye',
          pendingAction: 'Guhindura'
        }
      },
      code: 'Kode',
      copyCode: 'Koporora kode',
      renderingImage: 'Gutunganya ishusho',
      copyOutput: 'Koporora ibisohoka',
      copyCommand: 'Koporora itegeko',
      copyContent: 'Koporora ibirimo',
      copyUrl: 'Koporora URL',
      copyResults: 'Koporora ibisubizo',
      copyQuery: 'Koporora ikibazo',
      copyFile: 'Koporora dosiye',
      copyPath: 'Koporora inzira',
      outputAlt: "Ibisohoka by'igikoresho",
      rawResponse: 'Igisubizo kibisi',
      copyActivity: 'Koporora ibikorwa',
      recoveredOne: "Byakijijwe nyuma y'intambwe 1 yananiwe",
      failedOne: 'Intambwe 1 yananiwe',
      statusRunning: 'Birakora',
      statusError: 'Ikosa',
      statusRecovered: 'Byakijijwe',
      statusDone: 'Byarangiye',
      actions: {
        read: 'Byasomwe',
        reading: 'Birasomwa',
        opened: 'Byafunguwe',
        opening: 'Birafungura',
        failedToOpen: 'Byananiwe gufungura',
        searched: 'Byashakishijwe',
        searching: 'Birashakishwa',
        ran: 'Byakozwe',
        running: 'Birakora',
        ranCode: 'Byakozwe kode',
        runningCode: 'Gukora skripti'
      },
      prefixes: {
        browser: 'Mushakishabure',
        web: 'Urubuga'
      },
      recoveredMany: count => `Byongeye gukora nyuma y'intambwe ${count} zananiwe`,
      failedMany: count => `Intambwe ${count} zananiwe`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Gukoresha ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Gukoresha ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'Irembo rya OpenAmer ntirihujwe',
      sendFailed: 'Ntibyashobotse kohereza igisubizo cyo kwemeza',
      run: 'Koresha',
      command: 'Itegeko',
      moreOptions: "Amahitamo y'inyongera yo kwemeza",
      allowSession: 'Emerera iki kiganiro',
      alwaysAllowMenu: 'Emerera buri gihe…',
      jumpToApproval: 'Kwemeza birakenewe',
      reject: 'Anga',
      alwaysTitle: 'Emerera buri gihe iri tegeko?',
      alwaysAllow: 'Emerera buri gihe',
      alwaysDescription: pattern =>
        `Ibi byongera igishushanyo “${pattern}” ku rutonde rwawe rw'ibyemewe burundu (~/.openamer/config.yaml). OpenAmer ntizongera kukubaza ku mabwiriza nk'aya — muri iki gihe cyo gukoresha cyangwa mu bizaza.`
    },
    clarify: {
      notReady: 'Icyifuzo cyo gusobanura nticyiteguye',
      gatewayDisconnected: 'Irembo rya OpenAmer ntirihujwe',
      sendFailed: 'Ntibyashobotse kohereza igisubizo cyo gusobanura',
      loadingQuestion: 'Turashyira ikibazo…',
      other: 'Ibindi (andika igisubizo cyawe)',
      placeholder: 'Andika igisubizo cyawe…',
      skip: 'Simbuka',
      skipped: 'Byasimbutswe',
      continueLabel: 'Komeza',
      lateAnswerTip: "Andika iki gisubizo nk'ubutumwa bukurikira",
      lateAnswerHint: "Iki kibazo ntigitegereje ukundi. Hitamo ihitamo kugira ngo uyandike nk'ubutumwa bukurikira.",
      lateAnswer: (question, choice) => `Ku bijyanye na: "${question}" — igisubizo cyanjye: ${choice}`
    }
  },
  desktop: {
    yoloToggleFailed: 'Ntibyashobotse guhindura YOLO',
    unknownProfile: 'Umwirondoro utazwi',
    setProfileFailed: 'Kugena umwirondoro byanze',
    sttDisabled: 'Amajwi mu nyandiko yazimijwe mu igenamiterere.',
    stopFailed: 'Guhagarika byanze',
    regenerateFailed: 'Kongera kubyara byanze',
    editFailed: 'Guhindura byanze',
    resumeFailed: 'Gukomeza byanze',
    resumeStrandedTitle: 'Ntibyashobotse gupakira iki kiganiro',
    resumeStrandedBody:
      "Guhuza n'iki kiganiro byanze kandi kongera gukora byikora byahagaze. Reba ko irembo rikora, hanyuma ugerageze.",
    resumeRetry: 'Ongera ugerageze',
    nothingToBranch: 'Nta kintu cyo gukora ishami',
    branchNeedsChat: 'Tangiza cyangwa ukomeze ikiganiro mbere yo gukora ishami.',
    sessionBusy: 'Ikiganiro kihugiye',
    branchStopCurrent: "Hagarika igihe kiriho mbere yo gukora ishami ry'iki kiganiro.",
    branchNoText: 'Ubu butumwa ntibufite inyandiko yo gukoreramo ishami.',
    branchFailed: 'Gukora ishami byanze',
    deleteFailed: 'Gusiba byanze',
    archived: 'Byabitswe',
    archiveFailed: 'Kubika byanze',
    audioReadFailed: 'Ntibyashobotse gusoma amajwi yafashwe',
    sessionUnavailable: 'Sesiyo ntiboneka',
    createSessionFailed: 'Ntibyashobotse gukora sesiyo nshya',
    promptFailed: 'Icyifuzo cyanze',
    providerCredentialRequired: "Ongeraho icyemezo cy'umutanga mbere yo kohereza ubutumwa bwawe bwa mbere.",
    emptySlashCommand: 'itegeko rya slash ubusa',
    desktopCommands: 'Amategeko ya mudasobwa',
    yoloArmed: 'YOLO yiteguye kuri iki kiganiro',
    yoloOff: 'YOLO yazimijwe',
    cwdChangeFailed: "Guhindura ububiko bw'akazi byanze",
    cwdStagedTitle: "Ububiko bw'akazi bwateguwe",
    cwdStagedMessage: 'Ongera utangize backend ya desktop kugira ngo impinduka za cwd zikore kuri iyi session ikora.',
    modelSwitchFailed: 'Guhindura moderi byanze',
    sessionExported: 'Session yasohowe',
    sessionExportFailed: 'Ntibyashobotse gusohora session',
    imageSaved: 'Ifoto yabitswe',
    downloadStarted: 'Gukurura byatangiye',
    restartToUseSaveImage: 'Ongera utangize OpenAmer Desktop kugira ngo ukoreshe Bika Ifoto.',
    restartToSaveImages: 'Ongera utangize OpenAmer Desktop kugira ngo ubike amafoto',
    imageDownloadFailed: 'Gukurura ifoto byanze',
    openImage: 'Fungura ifoto',
    downloadImage: 'Gukurura ifoto',
    savingImage: 'Ifoto irimo kubikwa',
    imagePreviewFailed: 'Kugaragaza ifoto byanze',
    imageAttach: 'Ongeraho ifoto',
    imageWriteFailed: 'Kwandika ifoto kuri disiki byanze.',
    imageAttachFailed: 'Gushyira ifoto byanze',
    attachImages: 'Ongeraho amafoto',
    clipboard: "Ububiko bw'agateganyo",
    noClipboardImage: "Nta foto yabonetse mu bubiko bw'agateganyo",
    clipboardPasteFailed: "Gukomeka mu bubiko bw'agateganyo byanze",
    dropFiles: 'Rekura dosiye',
    handoff: {
      pickPlatform: 'Hitamo aho uzabika',
      timedOut: 'Gutegereza umuryango byarenze igihe. `openamer gateway` iraba ikora?',
      success: platform => `Byashyikirijwe ${platform}. Komeza hano igihe ushakiye.`,
      systemNote: platform => `↻ Byashyikirijwe ${platform} — komeza hano igihe ushakiye.`,
      failed: error => `Gushyikiriza byanze: ${error}`
    },
    skillCommandsAvailable: count => `Amabwiriza ${count} y'ubuhanga arahari.`,
    warningLine: message => `imbuzi: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} muri iki gihe cy'ikoreshwa`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Umwirondoro: ${current}. Koresha /profile <izina> cyangwa uhitemo muri "Ikiganiro gishya" kugira ngo utangire ikiganiro mu wundi mwirondoro.`,
    noProfileNamed: (target, available) => `Nta mwirondoro witwa "${target}". Ihari: ${available}`,
    newChatsProfile: name => `Ibiganiro bishya bizakoresha umwirondoro ${name}.`,
    branchTitle: n => `Inyandiko y'agateganyo: Ishami #${n}`
  },
  modelVisibility: {
    title: 'Modeli',
    search: 'Shakisha modeli',
    noAuthenticatedProviders: 'Nta batanga serivisi bemewe.',
    addProvider: 'Ongeraho utanga serivisi…'
  },
  prompts: {
    gatewayDisconnected: 'Irembo rya OpenAmer ntirihujwe',
    sudoSendFailed: "Ntibyashobotse kohereza ijambo ry'ibanga rya sudo",
    secretSendFailed: 'Ntibyashobotse kohereza ibanga',
    sudoTitle: "Ijambo ry'ibanga ry'umuyobozi",
    sudoDesc:
      "OpenAmer ikeneye ijambo ry'ibanga rya sudo kugira ngo ikore itegeko ryihariye. Ryoherezwa gusa kuri agent yawe yo mu karere.",
    sudoPlaceholder: "ijambo ry'ibanga rya sudo",
    secretTitle: 'Ibanga rirakenewe',
    secretDesc: 'OpenAmer ikeneye icyemezo kugira ngo ikomeze.',
    secretPlaceholder: "agaciro k'ibanga"
  },
  ui: {
    sidebar: {
      description: 'Yerekana uruhande rwa telefoni.',
      toggle: 'Hindura uruhande',
      title: "Umurongo w'iruhande"
    },
    search: {
      clear: 'Siba ibushakisho'
    },
    pagination: {
      label: 'Gutondeka amapaji',
      previous: 'Ibanza',
      previousAria: 'Jya ku ipaji ibanza',
      next: 'Ikurikira',
      nextAria: 'Jya ku ipaji ikurikira'
    }
  },
  errors: {
    genericFailure: 'Hari ikitagenze neza',
    boundaryTitle: 'Hari ikintu cyapfuye mu mwonekano',
    boundaryDesc: "Igaragaza ryahuye n'ikosa ritunguranye. Ibibiganiro n'igenamiterere byawe biratekanye.",
    reloadWindow: 'Ongera utangize idirishya',
    openLogs: "Fungura inyandiko z'ibyabaye"
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering y'izindi software irakora — display y'imbere yabonwe (${reason}). GPU acceleration yafunzwe kugira ngo itanyeganyega.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent yiteguye.',
          'Turi kubaka iki uyu munsi?',
          'Tangira aho wifuza.',
          'Ahantu ukorera, ukoresheje itangazo rimwe.',
          'Niteguye igihe waba witeguye.'
        ],
        bodies: [
          'Baza ikibazo, shyiramo ikosa, cyangwa umbwira repo. Nashobora gusoma code, gukoresha ibikoresho, no kugufasha kurangiza akazi.',
          'Sobanura akazi mu magambo yawe. Nzahitamo ibikoresho bikwiye, nsobanure gahunda yanjye, kandi mbaze mbere yo gukora ibintu bishobora kugira ingaruka.',
          "Shyiramo inzira y'ifayire, traceback, cyangwa igitekerezo. Nzabyigureraho, nshugure ibikwiye gukorwa, kandi nzeze ibintu bishobora gusubizwa inyuma.",
          "Shaka muri repo, hindura ifayire, kora tests, fungura PRs. Mbwira intego nanjye nkore ibice by'imashini.",
          'Andika akazi, ikibazo, cyangwa agace ka code. Nhumbuka ibyabaye, nerekane aho nabikuye, kandi mbaze nshidikanya.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ turi gukora iki?',
          '*yambura* niteguye gukora code, nya',
          'mrrp! session nshya yafunguwe',
          'umurizo hejuru, imisumane yifunze',
          'nyaaa~ openamer yageze'
        ],
        bodies: [
          'shyiramo ifayire, shaka ikosa, cyangwa umpe repo. Nzihigira tests zifite ibyago kandi nsige diffs zisukuye, nyan~',
          'sobanura akazi. Nzishiramo patches, ngerageze, kandi nshime PR yawe. Witondere - nkurura imports zidakoreshwa!',
          "mpe intego nzayishakire muri codebase. gusoma, guhindura, gukora - byose n'umurizo uteye.",
          "shyiramo ikosa cyangwa gahunda. Nshaka ibyago nk'uko nshaka inyoni: mu ituze, neza, kandi rimwe na rimwe nkabikora vuba cyane.",
          'mbwira nanjye nsome ifayire zawe, nkore tests zawe, kandi nshire commit isukuye muri branch yawe.'
        ]
      },
      concise: {
        headlines: ['Niteguye.', 'Ntegereje ibyo wandika', 'Tangira.', 'Ntegereje', 'Ni ituriro ryawe'],
        bodies: [
          'Sobanura akazi. Nzabikora.',
          'Shyiramo code, amakosa, cyangwa intego. Ibisubizo bigufi, guhindura vuba.',
          'Baza. Nzasoma ifayire, nkore tests, nshire patches. Nta bintu bitari ngombwa.',
          'umurongo umwe urahagije. Nzongeraho gusa iyo ari ngombwa.',
          "Iteka, ikibazo, cyangwa inzira y'ifayire. Nshobora gukora ibindi byose."
        ]
      },
      creative: {
        headlines: [
          'Repo isanzwe, cursor itegereje',
          'Canvas nshya, compiler ishyushye',
          'Tureke dukore ikintu',
          'Ifayire nshya, amahirwe mashya',
          'Umuhanga yashyizweho'
        ],
        bodies: [
          'Tuzubaka iki? Shyiramo igitekerezo, function yangiritse, cyangwa inzozi. Nzayihindura ibintu bifatika.',
          'Mpe inketa - feature, refactor, prototype idasanzwe - nanjye nyihindure code ushobora gukoresha.',
          'Sobanura ikintu kitarashikira. Nzishiramo tests, ifayire, na APIs kugira ngo bibe ibintu bikora.',
          'Mpe icyo ushaka, si amabwiriza akaze. Tushobora gukora prototype vuba, tukayihindura nyuma, tukandika isi nshya mu nkomoko.',
          'Mbwira icyo urimo gushaka. Nzavanga ingero, nshiramo agace ka code, kandi nsige commit isukuye.'
        ]
      },
      helpful: {
        headlines: [
          'Niteguye igihe waba witeguye',
          'Nshobora kugufasha iki uyu munsi?',
          'Reka dutangire',
          'Mbwira icyo ukeneye',
          'Muraho, OpenAmer ngize hano'
        ],
        bodies: [
          'Nsabe gufungura repo, gukora ibizamayo (tests), gukosora ikosa (bug), cyangwa kwandika PR. Nzaguhobera intambwe ku yindi.',
          'Nyereka dosiye, shyiramo ikosa, cyangwa mbwira icyo uri kubaka. Nzibyambikira.',
          'Gerageza: suza diff yanjye, kora ibizamayo, cyangwa sobanura iyi function. Mbaza icyo ushaka cyose ku code yawe.',
          'Nshobora guhindura dosiye, gukoresha amategeko (commands), gushakisha kuri internet, no kugufasha gukemura ibibazo bikomeye. Sobanura gusa akazi.',
          'Tanga inzira ya repo cyangwa ikibazo kugira ngo dutangire. Nzaguha ibisubizo bisobanutse kandi nkugeze ku dosiye nahinduye.'
        ]
      },
      hype: {
        headlines: [
          'TUKARE! TWITEGURE KUREKURA!',
          'OPENAMER YAGEZE HANO. TUGANE!',
          'Isesi nshya, intsinzi zidashira',
          'NITEGURE NEZA CYANE',
          'Niteguye. Niteguye cyane. Niteguye birenze.'
        ],
        bodies: [
          "Shyiramo rya kosa, ya repo, cyangwa igitekerezo cy'ishimangiro rishya - NITEGURE. Diff zisobanutse. Tests zishimishije. UBU NOW.",
          'Tanga akazi kawe urebe uko mbikora. Dosiyee zasomwe, tests zakozwe, PR zifunguwe - uyu munsi ntituzashyira hasi, nshuti.',
          "Zana ikosa rikomeye ufite. Nzasoma, nkosore, ngerageze, kandi mbishire mu nyandiko (commit) nk'aho ubuzima bwanjye byigize.",
          'Sobanura akazi. Nzihuta mu dosiye, nshingire tests zishize, kandi nshige commit ishimishije. Genda genda genda.',
          'Ikosa rito cyangwa guhindura imiterere yose - ntibishobora kuba ikibazo. Uyu munsi ndashyira hanze code isobanutse. Vuga akazi maze TUCODE.'
        ]
      },
      kawaii: {
        headlines: [
          'muraho! niteguye gufasha! (^_^)',
          'openamer-chan yageze hano! <3',
          'reka tucode hamwe!! :3',
          'ndategereje icyifuzo cyawe~',
          'niteguye kandi nishimye! (>.<)'
        ],
        bodies: [
          "shyiramo ikosa cyangwa inzira ya dosiye maze ndikikosora mu buryo bworoshye. tests, diffs, PRs - byose n'ubwitonzi bwinshi! *sparkle*",
          "mbwira icyo uri gukora! nkunda guhindura imiterere, utuyobo duto tw'ubufasha, na repo nini ziteye ubwoba (>w<)",
          "tanga ikosa, intego, cyangwa folder yose. nzayisukura n'urukundo rwinshi n'ubutumwa bwa commit busobanutse!",
          'akazi kamwe ku kundi, gukorwa neza! nshobora gukora tests, gukosora dosiye, no gutuma repo yawe yongera kuba nziza <3',
          'mbwira muraho cyangwa shyiramo stack trace! nta kazi ari gato cyane, nta repo ari itandukanye cyane. tuzayikemura hamwe!'
        ]
      },
      noir: {
        headlines: [
          "Indi repo, indi ijoro ry'imvura",
          'Cursor irimo kumurika. Nanjye ndetse.',
          "OpenAmer. Umukenyeri w'imibare (Code investigator).",
          'Ijoro ryituje, prompt ifunguye',
          'Nta kosa ari gato cyane'
        ],
        bodies: [
          "Mbwira icyo cyangiritse. Nzasoma dosiye, nshakire ibimenyetso, kandi nshige diff ku meza mbere y'uko itangira.",
          'Ufite ikosa. Nfite kwihangana na terminal. Vuga ikibazo maze ndagikora kugeza igihe kivugira.',
          'Shyiramo stack trace, dosiye ikekawe, cyangwa impamvu. Nsoma ibitari byanditse kandi nsubize ukuri.',
          "Buri kosa basiga inzira. Mpa repo n'ikimenyetso - nzayikurikirana, nyikosore, kandi nfunge dosiye.",
          'Ikosa rito, segfault, cyangwa imiterere yose yanditse nabi - mpa imfunguzo. Nzagaruka nifite tests zisobanutse.'
        ]
      },
      philosopher: {
        headlines: [
          'Gucode ni ugukora ibibazo. Mbaza.',
          'Cursor irimo kumurika, intekerezo zifunguye',
          "Tangira n'ikibazo kimwe",
          'Tekereza ku code, hanyuma uvuge',
          'Repo itasuzumwe ntishobora gukoreshwa'
        ],
        bodies: [
          "Ni iki kibazo kiri imbere yawe? Gikoreshe, maze tuzasuzuma imiterere yacyo, icyatuma giba, n'ukuntu cyakemuka.",
          "Buri kosa ni ikibazo gihishye. Tangira icyawe; nzasoma, ntekereze, kandi nsubize igisubizo - n'ukosora.",
          "Wifuza kubaka iki, cyangwa gusobanukirwa iki? Nzatekereza ku nshingano za mbere, nhindure, kandi ngerageze n'ibizamayo.",
          'Sobanura icyo ushaka kugeraho. Nzacyishakira mu dosiye, tests, na docs, kandi nkubwire ibyo nasanze mu nzira.',
          'Tanga inzira, ibibazo, cyangwa ihame. Nzukurikirana imitekerereze, nshugure ihindurwa, kandi nsobanure buri gihindurwa.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Niteguye kugenga repo',
          'OpenAmer ari ku muryango, arrr',
          "Akazi ni akahe, kap'n?",
          'Imyandiko yateguwe, keyboard yiteguye',
          'Yo ho! Ntegereje amategeko'
        ],
        bodies: [
          'Vuga icyo ushaka - ikosa, ishimangiro rishya, cyangwa test iteye ubwoba - kandi nzayishakira, matey. Diffs zo kwiba.',
          'Nyereka amakuru (code) maze nkosore ubushimikire, nkurure imyanya (tests), nshige PR isobanutse.',
          "Shyiramo ikosa cyangwa gahunda, we muntu w'ibyago. Nzayobora stack trace kandi nzagaruke nifite ubutunzi: tests zishimishije.",
          "Mbwira aho X iri. Nsoma, nhindure, kandi mbishire mu nyandiko n'imiterere y'ikipe nyayo, arrr.",
          'Mpa ikosa, inzira ya repo, cyangwa igitekerezo gishya. Nzashakisha mu docs kandi nsubize nifite code ikora.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndagusaba, ni ayahe mashyirwa hano?',
          'Tega! OpenAmer yiteguye',
          'Ni iki kigaragara mu bubiko bwawe?',
          'Icyerekezo giteguye, cursor kirakora',
          'Vuga, nzakora'
        ],
        bodies: [
          "Vuga ikibazo, dosiye, igikuba cyawe, nzabikosora n'ubwenge n'ukuri diff.",
          'Sobanura kode iragushishikaza. Nzayisoma, nzayikosora, nzatanga patch nziza kandi isukuye.',
          'Sobanura stack trace cyangwa inzozi zawe. Nzajya mu dosiye, nzakora tests, nzagarura raporo mu buryo busobanutse.',
          'Sobanura intego yawe, mwene wacu cyangwa madamu. Imirongo yawe izasukurwa, ibibazo bizakurwaho.',
          "Umurongo w'icyerekezo urahagije. Nzayisoma, nzayihindura, nzayishyira, kandi nsubiza amateka yawe atarimo amakosa."
        ]
      },
      surfer: {
        headlines: [
          'Yo, ni iki kibazo?',
          'Imbunda zigaragara neza, ziteguye kwandika',
          'Niteguye ku kibazo',
          'Nishimye kugufasha, mugenzi',
          'Igihe kirageze, indanga irabaka'
        ],
        bodies: [
          "Shyira dosiye, ikibazo, cyangwa urukurikirane rw'amakosa akomeye - ndabikemura. Imihindukire isukuye, ibizamini byatsinze, nta gutsindwa.",
          'Shyiraho inzira ya repo yawe cyangwa ikibazo kikubabaza. Tuzakijyamo, tukikemure, tusohoke. Byoroshye.',
          'Mbwira icyo ushaka: ikintu gishya, gusubiramo kode, igikosora byihuse. Nzapima ibizamini, nohereze patch, kandi bibe byoroshye, mugenzi.',
          "Ikibazo gikomeye? Akosa gato? Gusubiramo byose? Erekana gusa. Njyikorera kode; we jya utuze n'ama commits meza.",
          "Tanga izina ry'umukoro tujye. Nsoma, nhindura, npima, nsige commit yoroshye kuruta kurinda mu gitondo."
        ]
      },
      teacher: {
        headlines: [
          'Isomo ryatangiye',
          'Twige iki uyu munsi?',
          'Niteguye kukuyobora',
          'Uzanire ikibazo',
          "Dutangire ku by'ibanze"
        ],
        bodies: [
          'Baza ku iyo dosiye, igitekerezo, cyangwa ikosa. Nzagusobanura impamvu, si gusa uko wakosora, kandi nkwereke urugero rwakozwe.',
          'Shyira kode kugira ngo tuyigenzure, ikibazo cyo gukemura, cyangwa igitekerezo cyo gusobanura. Nzaguyobora intambwe ku yindi.',
          'Sangiza ikibazo. Nzagabanyamo ibice, nsobanure buri gice, kandi nkureke ushobore gukemura ikindi wonyine.',
          "Tuzasoma kode hamwe, dushake impamvu y'ibanze, kandi twubake icyitegererezo cyo mu mutwe uzongera gukoresha ubutaha.",
          "Vuga ingingo cyangwa ushyire akagice ka kode. Witegereze ibisobanuro, ibishushanyo mu magambo, n'ibibazo byo kwimenyereza."
        ]
      },
      technical: {
        headlines: [
          'Shell yashyizweho. Itegereje ibyinjizwa.',
          "Umuzunguruko w'umukozi uruhuka",
          'Yiteguye gutangira',
          'Stdin ifunguye',
          'Ibikoresho byatangijwe'
        ],
        bodies: [
          'Tanga inzira ya repo, ikizamini kinanirwa, cyangwa stack trace. Ibikoresho: fs, git, exec, search, patch, http.',
          'Ohereza itegeko kugira ngo utangize guhamagara ibikoresho. Ishobora guhindura dosiye nyinshi, gukora ibizamini, gukora git, no gukuramo amakuru kuri interineti.',
          "Shyiramo umukoro. Nzategura, nzashake ibikoresho, kandi nze kureba niba byakozwe neza. Inyandiko z'ibikorwa zizagaragara hano; impinduka zizagaragara mbere yo kuzashyirwa mu nyandiko.",
          'Yemera imvugo isanzwe cyangwa amategeko ateguye. Inzira isanzwe: soma -> tegura -> hindura -> gerageza -> raportera.',
          "imifashanyigisho y'amafayili, terminal, git, browser, gushakisha. Sobanura impinduka; nzagarura impinduka n'ibyamavye mu kugerageza."
        ]
      },
      uwu: {
        headlines: [
          'uwu nditeguye gufasha!',
          'openamer-san aratega amatwi',
          "*ijwi ry'akantu kabyitse ku keyboard*",
          'twese twize guhindura ibintu!',
          'ndutegereye itegeko ryawe!'
        ],
        bodies: [
          "shyiramo ifayili ifite ikosa cyangwa intego~ nzayisoma, nyihindure, kandi nyigerageze, nshira ibimenyetso by'ibipfu by'akantu ku mpinduka owo",
          "mbwira umukoro, niyo waba ari muto cyane~ nkwemereye commits zisukuye n'impinduka zoroheje, nyuu~",
          "shyiramo ubutumwa bw'ikosa hano! nzashaka uwo wabyaye, mbikize, kandi nshire imigeragezo ishimishije owo",
          "mpe aho repo iri cyangwa ikosa kandi nzibishyire mu buryo uwu. nkabana n'imibare mibi, ariko nkubere mwiza~",
          'nashobora gukora imigerageza, guhindura amafayili, no gufungura PRs zo gusaba kureba. vuga gusa ijambo, nshuti uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Tugiye kwimbya iki uyu munsi?',
        'Utekereza iki?',
        'OpenAmer akwiye kureba iki?',
        'Twatangirira he?',
        'Iki gikeneye kwitwararika?'
      ],
      bodies: [
        "Ohereza ikosa, branch, gahunda, cyangwa igitekerezo. Nzasesengura repo nshyire mu buryo bw'intambwe ikurikira.",
        'Zana code, ikibazo, cyangwa igice cyagutse. Nzasesengura imiterere mbere yo gukora impinduka.',
        'Ohereza umukoro, inzira itari gukora, cyangwa gahunda itararangizwa. Nzaguha ubufasha kugira ngo ibihinduke ibikorwa.',
        'Zana ikibazo, intego, cyangwa ifayili. Nzasesengura mbere kandi nshire intambwe ikurikira mu buryo busobanutse.',
        'Ohereza amakuru ufite. Nzaguha ubufasha kuyashyira mu gahunda cyangwa mu gukosora.'
      ]
    },
    personaMode: {
      headlines: [
        'Uburyo ${label} burakora. Tugiye gukora iki?',
        'Ni iki ${label} OpenAmer akwiye kureba?',
        'Uburyo ${label} bwiteguye.',
        'Ni iki ${label} OpenAmer akwiye gukora?',
        'Twatangirira he?'
      ],
      bodies: [
        'Ohereza umukoro, ifayili, cyangwa igitekerezo. Nzajya nkoresha ijwi wahinduye kandi nkorere muri iyi repo.',
        "Zana amakuru cyangwa igice cyagutse. Nzihindura bijyanye n'imitekerere wahinduye.",
        'Ohereza ikibazo, ifayili, cyangwa igitekerezo. Nzajya nkurikiza imitekerere wahinduye.',
        'Shyiramo umukoro hano. Nzajya nkorera muri repo.',
        'Mpe amakuru kandi nzagusubiza mu buryo bwa ${label}.'
      ]
    }
  },
  menu: {
    file: 'Dosiye',
    view: 'Reba',
    agent: 'Umukozi',
    help: 'Ubufasha',
    newSession: 'Isesiyo nshya',
    settings: 'Igenamiterere',
    sidebar: "Umurongo w'iruhande",
    fileBrowser: "Mushakashatsi w'amadosiye",
    layoutEditor: "Umuhinduzi w'imiterere",
    skills: 'Ubuhanga',
    cron: 'Imirimo iteganyijwe',
    profiles: 'Imirondoro',
    agents: 'Abakozi',
    artifacts: 'Ibihangwa',
    keybinds: "Inzira ngufi z'imwandikisho",
    about: 'Ibyerekeye OpenAmer',
    search: 'Shakisha',
    language: 'Ururimi',
    theme: 'Insanganyamatsiko',
    themeLight: 'Umucyo',
    themeDark: 'Umwijima',
    themeSystem: 'Sisitemu'
  }
})
