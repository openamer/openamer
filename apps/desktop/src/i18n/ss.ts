import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ss — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ss = defineLocale({
  common: {
    apply: 'Faka',
    back: 'Emuva',
    save: 'Gcina',
    saving: 'Kuyagcinwa…',
    cancel: 'Khansela',
    change: 'Shintsha',
    choose: 'Khetha',
    clear: 'Sula',
    close: 'Vala',
    collapse: 'Goqa',
    confirm: 'Qinisekisa',
    connect: 'Xhumanisa',
    connecting: 'Kuyaxhumanisa',
    continue: 'Chubeka',
    copied: 'Kukopishiwe',
    copy: 'Kopisha',
    copyFailed: 'Kukopisha kuhlulekile',
    delete: 'Susa',
    docs: 'Amadokhumenti',
    done: 'Kwenziwe',
    error: 'Iphutha',
    expand: 'Nweba',
    failed: 'Kuhlulekile',
    formatJson: 'Fometha i-JSON',
    free: 'Mahhala',
    loading: 'Kuyalayisha…',
    notSet: 'Akusetwa',
    refresh: 'Vuselela',
    remove: 'Susa',
    replace: 'Faka esikhundleni',
    retry: 'Phindza',
    run: 'Gijima',
    send: 'Thumela',
    set: 'Setha',
    skip: 'Yeqa',
    update: 'Buyekeza',
    tryHint: term => `Yetama “${term}”`,
    on: 'Vuliwe',
    off: 'Valiwe'
  },
  fileMenu: {
    revealFinder: 'Veza ku-Finder',
    revealExplorer: 'Veza ku-File Explorer',
    revealFileManager: 'Vula ifolda leliquketile',
    revealInSidebar: 'Khombisa kusihlahla samafayela',
    copyPath: 'Kopisha indlela',
    copyRelativePath: 'Kopisha indlela lehlobene',
    rename: 'Nika libito kabusha…',
    delete: 'Susa',
    renameTitle: 'Nika libito kabusha',
    renameLabel: 'Libito lelisha',
    deleteTitle: name => `Susa ${name}?`,
    deleteBody: 'Itawudluliselwa kuTrash — ungayibuyisa lapho.',
    pathCopied: 'Indlela ikopishiwe'
  },
  boot: {
    ready: 'OpenAmer Desktop isilungele',
    desktopBootFailedWithMessage: message => `Kucalisa ideskithophu kwehlulekile: ${message}`,
    steps: {
      connectingGateway: 'Kuxhumanisa isango ledesktop lebukhoma',
      loadingSettings: 'Kulayisha zilungiselelo ze-OpenAmer',
      loadingSessions: 'Kulayisha amaseshini akamuva',
      startingDesktopConnection: 'Kucala ukuxhumana kwedesktop',
      startingOpenAmerDesktop: 'Kucala OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Inqubo yangemuva ye-OpenAmer iphumile.',
      backgroundExitedDuringStartup: 'Inqubo yangemuva ye-OpenAmer iphumile ngesikhathi sokucala.',
      backendStopped: 'I-backend imile',
      desktopBootFailed: 'Kuqalisa idesktop kwehlulekile',
      gatewayConnectionLost: 'Uxhumano nesango lulahlekile',
      gatewaySignInRequired: 'Kudingeka ukungena esangweni',
      ipcBridgeUnavailable: 'Ibhubhuloho le-IPC yedesktop alitholakali.'
    },
    failure: {
      title: 'OpenAmer ayikwazanga kucala',
      description:
        'Isango langemuva asiphakamanga. Zama elinye lamanyathelo okubuyisa ngezansi. Akukho lapha lokucisha tinkhulumo noma zilungiselelo takho.',
      remoteTitle: 'Kudingeka ukungena esangweni lesikude',
      remoteDescription:
        'Iseshini yakho yesango lesikude iphelelwe sikhathi. Ngena futsi ukuze uxhume kabusha. Akukho lapha lokucisha tinkhulumo noma zilungiselelo takho.',
      retry: 'Phindza',
      repairInstall: 'Lungisa ukufakwa',
      useLocalGateway: 'Sebentisa isango lasekhaya',
      gatewaySettings: 'Zilungiselelo zesango',
      back: 'Emuva',
      openLogs: 'Vula emalogi',
      repairHint: 'Ukulungisa kuphindza kusebentise isifaki futhi kungatsatsa imizuzu lembalwa kumshini lomusha.',
      remoteSignInHint: signInLabel =>
        `Kuphuma kuseshini yesiphequluli lesikhashane legciniwe, bese kuvula ${signInLabel}. Sebentisa lisango lendzawo kuze ushintshele kuseva lefakiwe.`,
      signOutAndSignIn: 'Phuma & ngena',
      remoteFailureHint:
        'Hlola i-URL yesango nekungena ngaphansi kwezilungiselelo zesango, noma shintsha uye esangweni lasekhaya.',
      hideRecentLogs: 'Fihla emalogi akamuva',
      showRecentLogs: 'Khombisa emalogi akamuva',
      signedInTitle: 'Ungenile',
      signedInMessage: 'Kuxhumanisa kabusha esangweni lesikude…',
      signInIncompleteTitle: 'Ukungena akukaphelele',
      signInIncompleteMessage: 'Iwindi lokungena livaliwe ngaphambi kokuqeda kokuqinisekisa.',
      signInFailed: 'Ukungena kwehlulekile',
      signInToRemoteGateway: 'Ngena esangweni lesikude',
      signInWithProvider: provider => `Ngena nge-${provider}`,
      identityProvider: 'umhlinzeki wakho we-ID'
    }
  },
  notifications: {
    region: 'Taziso',
    hide: 'Fihla',
    show: 'Khombisa',
    more: count => `${count} lokunye ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Susa konke',
    dismiss: 'Vala isaziso',
    details: 'Imininingwane',
    copyDetail: 'Kopisha imininingwane',
    copyDetailFailed: 'Akukwazekanga kukopisha imininingwane yesaziso',
    backendOutOfDateTitle: 'I-backend iphelelwe yisikhathi',
    backendOutOfDateMessage:
      'I-backend yakho ye-OpenAmer indzala kunele build ye-desktop, futhi ingahle ingasebenti kahle. Yibuyekeze ukuze zihambisane.',
    installMethodUnsupportedTitle: 'Indlela yokufaka engasekelwe',
    updateOpenAmer: 'Buyekeza OpenAmer',
    updateReadyTitle: 'Ubuyekezo lulungile',
    updateReadyMessage: count => `${count} lushintjo lolusha${count === 1 ? '' : 's'} luyatfolakala.`,
    seeWhatsNew: 'Bona okusha',
    errors: {
      elevenLabsNeedsKey: 'I-STT ye-ElevenLabs idinga ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'I-ElevenLabs yale ikhiye ye-API (401).',
      gatewayAuthFailed: 'Ukugunyazwa kwe-gateway kwehlulekile — hlola API_SERVER_KEY yakho.',
      methodNotAllowed:
        'I-backend ye-desktop yale leso sicelo (405 Indlela Ayivunyelwe). Zama kuqalisa kabusha OpenAmer Desktop.',
      microphonePermission: 'Imvume yemakrofoni yaliwe.',
      openaiRejectedApiKey: 'I-OpenAI yale ikhiye ye-API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI yale sikhiya se-API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'I-TTS ye-OpenAI idinga VOICE_TOOLS_OPENAI_KEY noma OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Hlela inkulumo-kuya-umbhalo ukuthi isebentise imodi yezwi.',
      couldNotStartSession: 'Akukwazekanga kuqalisa iseshini yezwi.',
      microphoneAccessDenied: 'Ukufinyelela emakrofonini kwaliwe.',
      microphoneConstraintsUnsupported: 'Imikhawulo yemakrofoni ayisekelwa yile divayisi.',
      microphoneFailed: 'Imakrofoni yehlulekile.',
      microphoneInUse: 'Imakrofoni isivele isetshenziswa olunye uhlelo.',
      microphonePermissionDenied: 'Imvume yemakrofoni yaliwe.',
      microphoneStartFailed: 'Akukwazekanga kuqalisa ukurekhoda ngemakrofoni.',
      microphoneUnsupported: 'Le runtime ayisekeli ukurekhoda ngemakrofoni.',
      noMicrophone: 'Akutholakalanga imakrofoni.',
      noSpeechDetected: 'Akutholakalanga inkulumo.',
      playbackFailed: 'Ukudlala izwi kwehlulekile.',
      recordingFailed: 'Ukurekhoda izwi kwehlulekile.',
      transcriptionFailed: 'Ukubhala izwi kwehlulekile.',
      transcriptionUnavailable: 'Kubhalwa kwelizwi akukakabi khona.',
      tryRecordingAgain: 'Zama kuphinda urekhode.',
      unavailable: 'Lizwi alitholakali'
    },
    native: {
      approvalTitle: 'Kudingeka imvume',
      approveAction: 'Vuma',
      rejectAction: 'Nqaba',
      inputTitle: 'Kudingeka okokufaka',
      inputBody: 'OpenAmer ilindzele imphendvulo yakho.',
      turnDoneTitle: 'OpenAmer isiphelile',
      turnDoneBody: 'Imphendvulo isilungele.',
      turnErrorTitle: 'Umjikelo wehlulekile',
      backgroundDoneTitle: 'Umsebenzi wangemuva usuphelile',
      backgroundFailedTitle: 'Umsebenzi wangemuva wehlulekile',
      creditsTitle: 'Emakredithi'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Kudvweba ngesofthiwe kuyasebenta — kutfolakele sikrini lesikhashane (${reason}). Kusheshisa nge-GPU kuvaliwe kuvikela kubanita.`
  },
  billingBlock: {
    titleOpenamer: 'Uphelelwe ngemakredithi e-OpenAmer',
    titleProvider: provider => `Emakhredithi aphelile — ${provider}`,
    fallbackMessage: 'I-akhawunti yakho iphelelwe ngemakredithi. Engeza emakredithi kuze uqhubeke.',
    openBilling: 'Vula ukukhokhela',
    addCredits: 'Engeza emakredithi',
    dismiss: 'Cisha'
  },
  titlebar: {
    hideSidebar: 'Fihla ibha yaseceleni',
    showSidebar: 'Khombisa ibha yaseceleni',
    search: 'Sesha',
    searchTitle: 'Sesha amaseshini, imibono, nemisebenzi',
    swapSidebarSides: 'Shintsha tinhlangotsi tebha yaseceleni',
    swapSidebarSidesTitle: 'Shintsha tinhlangotsi tamaseshini nesiphequluli semifayela',
    hideRightSidebar: 'Fihla ibha yaseceleni yesokudla',
    showRightSidebar: 'Khombisa ibha yaseceleni yesokudla',
    muteHaptics: 'Cisha ama-haptics',
    unmuteHaptics: 'Vula ama-haptics',
    openSettings: 'Vula tisetingi',
    openStarmap: 'Vula igrafu yememori',
    openKeybinds: 'Tifinyeto tekhibhodi',
    layoutEditor: 'Umhleli wesakhiwo',
    layoutEditorTitle: 'Umhleli wesakhiwo — chofoza nge-⌘ kusetha kabusha isakhiwo',
    minimize: 'Nciphisa',
    maximize: 'Khulisa',
    closeWindow: 'Vala'
  },
  keybinds: {
    title: 'Tifinyeto tekhibhodi',
    subtitle: open => `Chafata sincamuleli kuze usabe kabusha · ${open} ivula lephaneli futsi.`,
    search: 'Sesha tifinyeto…',
    rebind: 'Hlanganisa kabusha',
    reset: 'Setha kabusha kusimo lesimisiwe',
    resetAll: 'Setha kabusha konkhe',
    pressKey: 'Cindzetela inkinobho…',
    set: 'Setha',
    conflictWith: label => `Sabelwe futsi ku-“${label}”`,
    categories: {
      composer: 'Umqambi',
      profiles: 'Emaphrofayili',
      session: 'Iseshini',
      navigation: 'Kuhamba',
      view: 'Buka'
    },
    actions: {
      'keybinds.openPanel': 'Vula izinqamuleli zekhibhodi',
      'nav.commandPalette': 'Vula iphalethi yemiyalo',
      'nav.commandCenter': 'Vula isikhungo semiyalo',
      'nav.settings': 'Vula izilungiselelo',
      'nav.profiles': 'Vula emaphrofayili',
      'nav.skills': 'Vula amakhono',
      'nav.messaging': 'Vula imilayezo',
      'nav.artifacts': 'Vula izinto ezikhiqiziwe',
      'nav.cron': 'Vula imisebenzi ehleliwe',
      'nav.agents': 'Vula ama-agent',
      'session.new': 'Iseshini entsha',
      'session.newTab': 'Ithebhu yesehini entsha',
      'session.newWindow': 'Iwindi lelisha',
      'session.next': 'Iseshini lelandzelako',
      'session.prev': 'Iseshini leyandulela',
      'session.slot.1': 'Shintsha uye kuseshini yakamuva 1',
      'session.slot.2': 'Shintsha uye kuseshini yakamuva 2',
      'session.slot.3': 'Shintsha uye kuseshini yakamuva 3',
      'session.slot.4': 'Shintsha uye kuseshini yakamuva 4',
      'session.slot.5': 'Shintsha uye kuseshini yakamuva 5',
      'session.slot.6': 'Shintsha uye kuseshini yakamuva 6',
      'session.slot.7': 'Shintsha uye kuseshini yakamuva 7',
      'session.slot.8': 'Shintsha uye kuseshini yakamuva 8',
      'session.slot.9': 'Shintsha uye kuseshini yakamuva 9',
      'session.focusSearch': 'Sesha emaseshini',
      'session.togglePin': 'Namathisela / khipha iseshini yamanje',
      'workspace.newWorktree': 'I-worktree entsha',
      'composer.focus': 'Gxila kumqambi',
      'composer.modelPicker': 'Vula isikhethi semodeli',
      'composer.voice': 'Qala / misa ingxoxo ngephimbo',
      'view.toggleSidebar': 'Khombisa / fihla uhlangotsi lwamaseshini',
      'view.toggleRightSidebar': 'Khombisa / fihla isiphequluli samafayela',
      'view.toggleReview': 'Khombisa / fihla iphani yekubuyekeza',
      'view.showFiles': 'Khombisa isiphequluli samafayela',
      'view.showTerminal': 'Shintja i-terminal',
      'view.newTerminal': 'I-terminal letsha',
      'view.nextTerminal': 'I-terminal lelandzelako',
      'view.prevTerminal': 'I-terminal lecedzile',
      'view.closeTerminal': 'Vala i-terminal',
      'view.terminalSelection': 'Tfumela lokukhetfwe ku-terminal ku-composer',
      'view.closeTab': 'Vala ithebhu',
      'view.reopenTab': 'Phinda uvule ithebhu levaliwe',
      'view.flipPanes': 'Shintsha tinhlangotsi te-sidebar',
      'appearance.toggleMode': 'Shintja kukhanya / kumnyama',
      'profile.default': 'Shintja uye kuphrofayili leyimisiwe',
      'profile.switch.1': 'Shintja uye kuphrofayili 1',
      'profile.switch.2': 'Shintja uye kuphrofayili 2',
      'profile.switch.3': 'Shintja uye kuphrofayili 3',
      'profile.switch.4': 'Shintja uye kuphrofayili 4',
      'profile.switch.5': 'Shintja uye kuphrofayili 5',
      'profile.switch.6': 'Shintja uye kuphrofayili 6',
      'profile.switch.7': 'Shintja uye kuphrofayili 7',
      'profile.switch.8': 'Shintja uye kuphrofayili 8',
      'profile.switch.9': 'Shintja uye kuphrofayili 9',
      'profile.switch.10': 'Shintja uye kuphrofayili 10',
      'profile.switch.11': 'Shintja uye kuphrofayili 11',
      'profile.switch.12': 'Shintja uye kuphrofayili 12',
      'profile.switch.13': 'Shintja uye kuphrofayili 13',
      'profile.switch.14': 'Shintja uye kuphrofayili 14',
      'profile.switch.15': 'Shintja uye kuphrofayili 15',
      'profile.switch.16': 'Shintja uye kuphrofayili 16',
      'profile.switch.17': 'Shintja uye kuphrofayili 17',
      'profile.switch.18': 'Shintja uye kuphrofayili 18',
      'profile.next': 'Iphrofayili lelandzelako',
      'profile.prev': 'Iphrofayili lecedzile',
      'profile.toggleAll': 'Shintja ukubuka kwato tonkhe tiphrofayili',
      'profile.create': 'Dala iphrofayili',
      'composer.send': 'Tfumela umlayeto',
      'composer.newline': 'Faka umugca lomutsha',
      'composer.steer': 'Lawula umjikelo losebenza',
      'composer.queue': 'Faka umlayeto emgceni',
      'composer.sendQueued': 'Tfumela umjikelo olandzelako losemgceni',
      'composer.mention': 'Bhekisela emafayela, tifolda, URLs',
      'composer.slash': 'Ipalette yemiyalo ye-slash',
      'composer.help': 'Lusito lolushesha',
      'composer.history': 'Jikeleza i-popover / umlando',
      'composer.cancel': 'Vala i-popover · khansela kugijima'
    }
  },
  language: {
    label: 'Lulwimi',
    description: 'Khetha lulwimi lwe-interface yedeskithophu.',
    saving: 'Kugcina lulwimi…',
    saveError: 'Kuhlulekile kubuyekeza lulwimi',
    switchTo: 'Shintsha lulwimi',
    searchPlaceholder: 'Sesha tilwimi…',
    noResults: 'Kute tilwimi letitfolakele'
  },
  settings: {
    closeSettings: 'Vala izilungiselelo',
    exportConfig: 'Khipha ikhonsfigi',
    importConfig: 'Ngenisa ikhonsfigi',
    resetToDefaults: 'Setha kabusha kumadefault',
    resetConfirm: 'Setha kabusha zonke izilungiselelo kumadefault e-OpenAmer?',
    exportFailed: 'Kuhlulekile ukukhipha',
    resetFailed: 'Kuhlulekile ukusetha kabusha',
    nav: {
      providers: 'Abahlinzeki',
      providerAccounts: 'Ama-akhawunti',
      providerApiKeys: 'Izinkhiye ze-API',
      providerCustomEndpoints: 'Ama-endpoint ngezifiso',
      gateway: 'Isango',
      apiKeys: 'Amathuluzi & Izinkhiye',
      keybinds: 'Izinqamuleli zekhibhodi',
      keysTools: 'Amathuluzi',
      keysSettings: 'Izilungiselelo',
      mcp: 'MCP',
      archivedChats: 'Izingxoxo ezigciniwe',
      about: 'Mayelana',
      billing: 'Ukukhokha',
      notifications: 'Taziso',
      plugins: 'Ama-plugin',
      groups: {
        chat: 'Ulwazi & impendulo',
        connect: 'Ukufinyezwa & tikhiyi',
        behavior: 'Ukuziphatha',
        surface: 'Isixhumi',
        system: 'Uhlelo'
      },
      appearanceViews: {
        display: 'Ukubonisa',
        language: 'Ulimi',
        pet: 'Umnqandli',
        theme: 'Ithemu'
      },
      modelViews: {
        main: 'Imodeli enkulu',
        fallback: 'Amamodeli okulindile',
        auxiliary: 'Amamodeli asizayo',
        subagents: 'Abasebenzi abangaphansi',
        moa: 'Isixhami sabasebenzi'
      }
    },
    plugins: {
      title: 'Ama-plugin edeskithophu',
      blurb:
        'Izandiso ze-UI ezilayishwe kule-app — zifakwe ekwakhiweni, noma zifakwe kufolda ye-desktop-plugins (kufaka netibhalwe yi-OpenAmer). Kukhubaza kukhipha i-plugin ngokuphila futhi kuqhubeka ngemva kokuqalisa kabusha.',
      count: n => `${n} kufakiwe`,
      openFolder: 'Vula ifolda yama-plugin',
      rescan: 'Skena kabusha',
      reveal: 'Veza kumphathi wefayela',
      enable: 'Nika amandla',
      disable: 'Khubaza',
      failed: 'kwehlulekile',
      empty: 'Awekho ama-plugini edeskithophu afakiwe okwamanje.',
      kinds: {
        bundled: 'kuhambisana',
        disk: 'kudiski',
        runtime: 'sikhathi sokusebenza'
      },
      manage: 'Phatha emaphulagi wejenti'
    },
    notifications: {
      title: 'Taziso',
      intro:
        'Taziso tasedeskithophu temvelo, tihlukene netitoast tasekuhlelweni. Leti tisedivayisini — ikhompyutha ngayinye igcina kuhlelwa kwayo.',
      enableAll: 'Vula taziso',
      enableAllDesc: 'Sishintsi lesikhulu. Sicime lesi kuthulisa tonkhe taziso letingezansi.',
      focusedHint: 'Taziso tekuphelela tikhala kuphela uma OpenAmer isemumva.',
      kinds: {
        approval: {
          label: 'Kudingeka imvume',
          description: 'Umyalo ulindele kutsi uwuvume noma uwunqabe.'
        },
        input: {
          label: 'Kudingeka imifaka',
          description: 'OpenAmer ibute umbuzo noma idinga iphasiwedi noma imfihlo.'
        },
        turnDone: {
          label: 'Impendvulo ilungile',
          description: 'Sikhathi sekusebenza siphelile ngesikhatsi OpenAmer isemumva.'
        },
        turnError: {
          label: 'Sikhathi sehlulekile',
          description: 'Sikhathi siphele ngephutha.'
        },
        backgroundDone: {
          label: 'Umsebenti wemumva uphelile.',
          description: 'Umyalo wetheminali losemumva uphelile.'
        },
        credits: {
          label: 'Taziso tekhredithi',
          description: 'Kufinyelela kukhredithi kumisiwe noma kubuyiselwe.'
        }
      },
      test: 'Tfumela saziso sekuhlola',
      testTitle: 'OpenAmer',
      testBody: 'Taziso tiyasebenta.',
      testSent:
        'Kuhlola kutfunyelwe. Uma kute lokubonakalako, hlola timvume tetaziso te-OS yakho kanye neKugxila/Kungaphazamisi.',
      testUnsupported: 'Lolu hlelo alusekeli taziso temvelo.',
      completionSoundTitle: 'Umsindvo wekuphelela',
      completionSoundDesc: 'Udlala uma sikhathi se-agent siphela. Khetsa isethi lehleliwe bese uyibuka lapha.',
      completionSoundPreview: 'Buka'
    },
    sections: {
      model: 'Imodeli',
      chat: 'Ingcoco',
      appearance: 'Kubonakala',
      workspace: 'Indawo yekusebenta',
      safety: 'Kuphepha',
      memory: 'Imemori Nomongo',
      voice: 'Livi',
      advanced: 'Kuchubekile'
    },
    searchPlaceholder: {
      about: 'Mayelana ne-OpenAmer Yedeskithophu',
      config: 'Sesha kuhlelwa...',
      gateway: 'Kuxhumana kwe-Gateway...',
      keys: 'Sesha emakhiya e-API...',
      mcp: 'Sesha emaseva e-MCP...',
      sessions: 'Sesha amaseshini lagcinwe...'
    },
    modeOptions: {
      light: {
        label: 'Khanya',
        description: 'Tindzawo tedesktop letikhanyako'
      },
      dark: {
        label: 'Mnyama',
        description: 'Indzawo yemsebenti lengakhanyi kakhulu'
      },
      system: {
        label: 'Sistimu',
        description: 'Landzela kubukeka kwe-OS'
      }
    },
    appearance: {
      title: 'Kubukeka',
      intro:
        'Leti tikhethelo tekubonisa tasedeskithophu kuphela. Imodi ilawula kukhanya; itimu ilawula iphalethi yekugcizelela kanye nekuhlotjiswa kwendzawo yengcoco.',
      colorMode: 'Imodi yemibala',
      colorModeDesc: 'Khetsa imodi lengagucuki noma vumela OpenAmer ilandzele silungiselelo sesistimu yakho.',
      toolViewTitle: 'Kubonisa Kwethuluzi',
      toolViewDesc:
        'Umkhicito ufihla imilayezo yethuluzi lengacocwa; Ithekhinikali ikhombisa konkhe lokufakiwe/lokukhishwe.',
      uiScaleTitle: 'Isikali se-UI',
      uiScaleDesc: (percent: number) =>
        `Kukhulisa nobe kunciphise umbhalo netilawuli kulo lonkhe luhlelo. Cmd/Ctrl kanye na-+, - na-0 nako kuyasebenta. Kwanyalo: ${percent}%.`,
      translucencyTitle: 'Kubonakala kwewindi',
      translucencyDesc: 'Bona ideskithophu yakho kulo lonkhe iwindi. macOS ne-Windows kuphela.',
      backdropTitle: 'Ingemuva yengcoco',
      backdropDesc: 'Isithombe sesifanekiso lesingacaci ngemuva kwengcoco.',
      embedsTitle: 'Okufakwe ngaphakathi',
      embedsDesc:
        'Kubuka lokunothile kulayishwa kumasayithi elabanye (YouTube, X, …). Buta ikhombisa indzawo yokubamba kuze uvumele ngakunye; Njalonjalo ikulayisha ngokuzenzakalela; Valiwe igcina linka letilula.',
      embedsAsk: 'Buta',
      embedsAlways: 'Njalonjalo',
      embedsOff: 'Valiwe',
      embedsReset: (count: number) => `Setha kabusha ${count} lokuvunyelwe ${count === 1 ? 'service' : 'services'}`,
      product: 'Umkhicito',
      productDesc: 'Umsebenti wethuluzi losebenta kahle kubantfu ngemifingqo lemifishane.',
      technical: 'Ithekhinikali',
      technicalDesc: 'Faka ematsambo netiphumo tethuluzi letingacocwa kanye nemininingwane yeleveli lephansi.',
      themeTitle: 'Itimu',
      themeDesc: 'Amaphalethi edeskithophu kuphela. Imodi lekhetsiwe isetjentiswa phezulu.',
      themeProfileNote: profile =>
        `Kugcinelwe iphrofayela ye-${profile} — iphrofayela ngayinye igcina ingcikitsi yayo.`,
      installTitle: 'Faka kusuka ku-VS Code',
      installDesc:
        'Namatsa i-id yesandiso se-Makethethi (sib. dracula-theme.theme-dracula) kute uguqule itimu yayo yemibala ibe liphalethi ledeskithophu.',
      installPlaceholder: 'umshicileli.sandziso',
      installButton: 'Faka',
      installing: 'Kuyafakwa…',
      installError: 'Akukhonakalanga kufaka leyo timu.',
      installed: name => `Kufakwe i-“${name}”.`,
      removeTheme: 'Susa itimu',
      importedBadge: 'Kungenisiwe',
      pet: {
        title: 'Sifuywa',
        intro:
          'Yamukela i-mascot ye-petdex lenyakazako lentanta phezu kwe-app futsi iphendvula kuloko OpenAmer lokwentako — igijima ngesikhatsi emathulusi asebenta, ijabula uma kuphumelela, icunula uma kuba nemaphutsa.',
        restartHint:
          'Tifuyo tidzinga kucala kabusha ngekuphangisa — i-app lejikelelayo yacala ngaphambi kwekutsi lesici sengezwe. Phuma bese uvula OpenAmer kabusha, bese ubuyela lapha.',
        on: 'Kuvuliwe',
        off: 'Kuvaliwe',
        scaleTitle: 'Bukhulu',
        scaleDesc: 'Shintsha bukhulu be-mascot lentantako. Kusebenta kuyo yonkhe indzawo ngekuphangisa.',
        roamTitle: 'Zulazula',
        roamDesc: 'Vumela sifuyo kutsi sizulazule efasiteleni ngaso sodwa ngesikhatsi kungasebenti.',
        chooseTitle: 'Khetsa sifuyo',
        chooseDesc: 'Kukhetsa kufaka sifuyo (uma kudzingeka) bese kusenta sisebente.',
        searchPlaceholder: 'Sesha tifuyo…',
        unreachable: 'Asikwati kufinyelela kugalari ye-petdex. Hlola inethiwekhi yakho bese uvula lelikhasi kabusha.',
        noMatch: query => `Kute tilwane tasekhaya letifana ne-"${query}".`,
        installedTag: 'kufakiwe',
        generatedTag: 'Kukhicitiwe',
        countCapped: (cap, total) => `Kuboniswa ${cap} kuletingu-${total} — bhala kute unciphise luhlu.`,
        count: n => `${n} silwane sasekhaya${n === 1 ? '' : 's'}.`,
        uninstall: name => `Susa ${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Susa ${name}?`,
        deleteBody: 'Loku kucisha sifuyo unomphela — ngeke siphindze sifakwe.',
        deleteConfirm: 'Susa',
        rename: name => `Yetsa kabusha ${name}`,
        renameTitle: 'Shintsha ligama lesifuyo',
        renamePlaceholder: 'Ligama lesifuyo sakho',
        renameSave: 'Gcina',
        exportPet: name => `Tfumela ngaphandle ${name}`,
        adoptFailed: slug => `Akukwazekanga kwemukela ${slug}`,
        uninstallFailed: slug => `Akukwazekanga kukhipha ${slug}`,
        renameFailed: slug => `Akukwazekanga kuyetsa kabusha ${slug}`,
        exportFailed: slug => `Akukwazekanga kutfumela ngaphandle ${slug}`,
        noneAvailable: 'Kute tifuyo letikhona kutsi tivulwe nyalo.',
        turnOnFailed: 'Akukwatiwanga kuvula sifuyo.',
        turnOffFailed: 'Akukwatiwanga kuvala sifuyo.'
      },
      themeDescriptions: {
        cyberpunk: 'Luhlaza olukhanyayo emhlabeni omnyama — i-terminal ye-matrix',
        ember: 'Bubomvu obufudumele ne-bronze — imizwa ye-forge',
        midnight: 'Okubomvu okwesibhakabhaka okujulile ngokuphepha okubanda',
        mono: 'Grayscale ehlanzekile — minimal futhi igxile',
        openamer: 'Akwemahlanga okukhanyayo ngokukhahlwa okwesibhakabhaka se-OpenAmer',
        'openamer-2026': 'Grey eziphambene, tintfo emnyama, umhlanyisi we-pill — isilinganiso se-2026',
        slate: 'Blue ye-slate epholile — itheme yomsebenzisi eqagile',
        'openamer-2027':
          'I-canvas yephepha elinezingqimba, kumnyama kwe-obsidian, isignali eyodwa eluhlaza okwesibhakabhaka — izinga lika-2027'
      },
      themeSearchPlaceholder: 'Themba izitheme zakho noma i-VS Code Marketplace…',
      themeMarketplaceTag: 'Ku-VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Yedeskithophu',
      version: value => `Inguqulo ${value}`,
      versionUnavailable: 'Inguqulo ayitholakali',
      updates: 'Tibuyeketo',
      checkNow: 'Hlola nyalo',
      checking: 'Kuyahlolwa…',
      seeWhatsNew: 'Bona lokusha',
      updateNow: 'Buyeketa nyalo',
      releaseNotes: 'Emanotsi ekukhululwa',
      onLatest: 'Usesenguqulweni yamuva.',
      installing: 'Umbuyeketo uyafakwa nyalo.',
      cantUpdate: 'Lolwakhiwo alukwati kutibuyeketa ngaphakathi kwe-app.',
      cantReach: 'Asikwati kufinyelela kuseva yekubuyeketa.',
      tapCheck: 'Cindza "Hlola nyalo" kute ufune tibuyeketo.',
      updateReady: count =>
        `Sibuyeketo lesisha sesilungile (kufakwe tingucuko letingu-${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Kugcine kuhlolwe ${age}`,
      justNowSuffix: '· nyalo nje',
      automaticUpdates: 'Tibuyeketo letizenzakalelako',
      automaticUpdatesDesc:
        'OpenAmer ihlola tibuyeketo ngokuzenzakalela ngemuva bese ikwatsa ngesikhatsi umbuyeketo ulungele.',
      branchCommit: (branch, commit) => `Ligatja ${branch} · Sibopho ${commit}`,
      never: 'akukaze',
      justNow: 'nyalo nje',
      minAgo: count => `Emaminithi langu-${count} lendlulile`,
      hoursAgo: count => `Emahora langu-${count} lendlulile`,
      daysAgo: count => `Emalanga langu-${count} lendlulile`
    },
    config: {
      none: 'Kute',
      noneParen: '(kute)',
      builtinOnly: 'Lokwakhelwe ngekhatsi kuphela',
      notSet: 'Akukasethwa',
      commaSeparated: 'emanani lahlukaniswe ngemakhoma',
      loading: 'Kulayishwa tilungiselelo te-OpenAmer...',
      emptyTitle: 'Kute lokungahlelwa',
      emptyDesc: 'Lesigaba site tilungiselelo letingashintjwa.',
      failedLoad: 'Tilungiselelo tehlulekile kulayisha',
      autosaveFailed: 'Kugcina ngekutentakalela kwehlulekile',
      imported: 'Tilungiselelo tingenisiwe',
      invalidJson: 'I-JSON yetilungiselelo ayivumelekile',
      keepAwakeTitle: 'Gcina ikhompuyutha iphapheme',
      keepAwakeDesc:
        'Vimbela lekhompuyutha kutsi ilale kuze imisebenti letsatsa sikhatsi lesidze noma yasebusuku ichubeke. Sibonisi sisengafiphala.'
    },
    credentials: {
      pasteKey: 'Namatselisa sikhiya',
      pasteLabelKey: label => `Namatselisa sikhiya se-${label}`,
      optional: 'Akuphocelelekile',
      enterValueFirst: 'Faka linani kucala.',
      couldNotSave: 'Akukwazekanga kugcina imininingwane yekungena.',
      remove: 'Susa',
      getKey: 'Tfola sikhiye',
      saving: 'Kuyagcinwa'
    },
    envActions: {
      actionsFor: label => `Tento ta-${label}`,
      credentialActions: 'Tento temininingwane yekungena',
      manageInKeys: 'Phatsa kuTikhiye te-API',
      docs: 'Imibhalo',
      hideValue: 'Fihla linani',
      revealValue: 'Veta linani',
      replace: 'Faka lokunye',
      set: 'Setha',
      clear: 'Sula'
    },
    gateway: {
      loading: 'Kulayishwa tilungiselelo telisango...',
      unavailableTitle: 'Tilungiselelo telisango atitfolakali',
      unavailableDesc: 'Libhuloho le-IPC ledeskithophu alinikezi tilungiselelo telisango.',
      title: 'Luchumano lwelisango',
      envOverride: 'Kweca kwemvelo',
      intro:
        'OpenAmer yedeskithophu icalisa lisango layo lasekhaya ngekutilungiselela. Sebentisa lisango lelikhashane nawufuna loluhlelo lulawule sisebenti sangemuva se-OpenAmer lesesivele sisebenta kulomunye umshini noma ngemuva kwemmeleli lowetsembekile. Khetsa iphrofayili ngentasi kuze uyinike umsingatsi wayo lokhashane.',
      appliesTo: 'Kusebenta ku-',
      allProfiles: 'Onkhe emaphrofayili',
      defaultConnection: 'Luchumano lolutentakalelako lwayo yonkhe iphrofayili lengenalo luchumano lwayo lolwehlukile.',
      profileConnection: profile =>
        `Loluchumano lusetjentiswa kuphela nangabe “${profile}” kuyiphrofayili lesebentako. Khetsa Sebentisa lisango lelitentakalelako kuze ususe luchumano lwayo lolwehlukile.`,
      envOverrideTitle: 'Lokugucukako kwemvelo kulawula leseshini yedeskithophu.',
      envOverrideDesc:
        'Susa emanani e-OPENAMER_DESKTOP_REMOTE_URL ne-OPENAMER_DESKTOP_REMOTE_TOKEN kuze usebentise silungiselelo lesilondvolotiwe ngentasi.',
      modeTitle: 'Imodi yekuxhumana',
      localTitle: 'I-gateway yendawo',
      localDesc:
        'Cala i-backend leyimfihlo ye-OpenAmer ku-localhost. Loku kujwayelekile futsi kusebenta ngaphandle kwe-inthanethi.',
      inheritTitle: 'Sebenzisa i-gateway lejwayelekile',
      inheritDesc: 'Susa kweqa kwephrofayili le bese usebenzisa kuxhumana lokujwayelekile.',
      remoteTitle: 'I-gateway lekude',
      remoteDesc: 'Xhumanisa le-shell yedeskithophu ku-backend ye-OpenAmer lekude.',
      remoteAuthHint:
        'Ama-gateway laphetfwe asebenzisa i-OAuth nobe ligama lomsebenti nephasiwedi; laphetfwe ngekwawo angasebenzisa i-token yeseshini.',
      cloudTitle: 'OpenAmer Yelif u',
      cloudDesc:
        'Ngena kanye ku-OpenAmer Cloud bese ukhetsa ema-agent ku-akhawunti yakho — akukho URL lokumele uyinametele.',
      cloudSignInTitle: 'Lifu le-OpenAmer',
      cloudSignIn: 'Ngena ku-OpenAmer Cloud',
      cloudSignedIn: 'Ungenile ku-OpenAmer Cloud',
      cloudNeedsSignIn: 'Ngena ku-OpenAmer Cloud kuze utfole ema-agent ku-akhawunti yakho.',
      cloudSignedInDesc: 'Ungenile. Khetsa i-agent ngezansi; iseshini ivuselelwa ngokuzenzakalela.',
      cloudAgentsTitle: 'Ema-agent akho',
      cloudOrgPickerTitle: 'Khetsa inhlangano',
      cloudOrgSelect: 'Khetsa',
      cloudOrgChange: 'Shintsha inhlangano',
      cloudOrgRole: role => `Indzima: ${role}`,
      cloudLoadingAgents: 'Kulayisha ema-agent akho…',
      cloudNoAgents: {
        before: 'Akukho ema-agent latotfolakele ku-akhawunti le. Dala i-agent ku-',
        linkText: 'phothali ye-OpenAmer',
        after: ', bese uvuselela.'
      },
      cloudRefresh: 'Vuselela',
      cloudConnect: 'Xhumanisa',
      cloudConnecting: 'Kuxhumanisa…',
      cloudDiscoverFailed: 'Akukwazekanga kulayisha ema-agent akho e-OpenAmer Cloud',
      cloudConnectFailed: 'Akukwazekanga kuxhumana nalelo agent',
      cloudSignInFailed: 'Kungena ku-OpenAmer Cloud kwehlulekile',
      cloudSignedOutTitle: 'Uphumile ku-OpenAmer Cloud',
      cloudSignedOutMessage: 'Kususwe iseshini ye-OpenAmer Cloud.',
      cloudConnectedTitle: 'Kuxhunyiwe',
      cloudConnectedPill: 'Kuxhunyiwe',
      cloudConnectedTo: name => `Kuxhunywe ku-${name}.`,
      cloudAgentProvisioning: 'Kulungiselelwa…',
      cloudStatusLabel: status => `Simo: ${status}`,
      remoteUrlTitle: 'I-URL lekude',
      remoteUrlDesc:
        'I-URL yesisekelo ye-backend yedashboard lekude. Emaprefix emikhondo ayasekelwa, isibonelo /openamer.',
      probing: 'Kuhlolwa kutsi leli gateway lifakazisa kanjani…',
      probeError: 'Akukafinyelelwa kuleli gateway. Hlola i-URL — indlela yekufakazisa itawubonakala uma liphendula.',
      signedIn: 'Ungenile',
      signIn: 'Ngena',
      signOut: 'Phuma',
      signInWith: provider => `Ngena nge-${provider}`,
      authTitle: 'Kucinisekisa',
      authSignedInPassword:
        'Lelisango lisebentisa ligama lemsebentisi neliphasiwedi. Ungenile; iseshini ivuselelwa ngekutentakalela.',
      authSignedInOauth: 'Lelisango lisebentisa i-OAuth. Ungenile; iseshini ivuselelwa ngekutentakalela.',
      authNeedsPassword:
        'Lelisango lisebentisa ligama lemsebentisi neliphasiwedi. Ngena kuze ugunyate loluhlelo lwekhompuyutha.',
      authNeedsOauth: provider =>
        `Lelisango lisebentisa i-OAuth. Ngena nge-${provider} kuze ugunyate loluhlelo lwekhompuyutha.`,
      tokenTitle: 'Lithokheni leseshini',
      tokenDesc:
        'Lithokheni leseshini yelibhodi lekulawula lelisetjentiselwa kufinyelela nge-REST ne-WebSocket. Shiya kungenalutfo kuze ugcine lithokheni lelilondvolotiwe.',
      existingToken: value => `Lithokheni lelikhona ${value}`,
      savedToken: 'kulondvolotiwe',
      pasteSessionToken: 'Namatselisa lithokheni leseshini',
      testRemote: 'Hlola luchumano lwakhashane',
      saveForRestart: 'Londvolota kuze kusetjentiswe nakucaliswa kabusha',
      saveAndReconnect: 'Londvolota uphindze uchumane',
      diagnostics: 'Kuhlola tinkinga',
      diagnosticsDesc: 'Khombisa desktop.log kumphatsi wakho wemafayela — kuyasita nangabe lisango lehluleka kucalisa.',
      openLogs: 'Vula emalogi',
      incompleteTitle: 'Lisango lakhashane alikapheleli',
      incompleteSignIn: 'Faka i-URL yakhashane bese ungena ngemvume ngaphambi kwekushintshela kulokwakhashane.',
      incompleteToken: 'Faka i-URL lekudze nelithokheni leseshini ngaphambi kwekushintshela ekudzeni.',
      incompleteSignInTest: 'Faka i-URL lekudze bese ungena ngaphambi kwekuhlola.',
      incompleteTokenTest: 'Faka i-URL lekudze nelithokheni leseshini ngaphambi kwekuhlola.',
      enterUrlFirst: 'Faka i-URL lekudze kucala.',
      restartingTitle: 'Kuchumana nelisango kuyacala kabusha',
      savedTitle: 'Tilungiselelo telisango tilondvolotiwe',
      restartingMessage:
        'I-OpenAmer yasedeskithophu itawuphindze ichumane isebentisa tilungiselelo letilondvolotiwe — ligobolondvo lihlala livulekile.',
      savedMessage: 'Kulondvolotelwe kucalisa kabusha lokutako.',
      connectedTo: (baseUrl, version) => `Kuchunywe ku-${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Lisango lelikudze liyafinyeleleka',
      signedOutTitle: 'Uphumile',
      signedOutMessage: 'Iseshini yelisango lelikudze isusiwe.',
      failedLoad: 'Tilungiselelo telisango lenethiwekhi tehlulekile kulayisha',
      signInFailed: 'Kungena ngemvume kwehlulekile',
      signOutFailed: 'Kuphuma ngemvume kwehlulekile',
      testFailed: 'Kuhlola lisango lenethiwekhi lelikhashane kwehlulekile',
      applyFailed: 'Akukakhonakali kusebentisa tilungiselelo telisango lenethiwekhi',
      saveFailed: 'Akukakhonakali kulondvolota tilungiselelo telisango lenethiwekhi',
      sshTitle: 'Xhuma nge-SSH',
      sshDesc:
        'I-OpenAmer icaliswa kumsingatsi lokhashane nge-SSH bese ixhunywa kuloluhlelo ngemhubhe — kute lokufanele ukucalise noma ukuvulele kufinyelelwa nguwe. Kudzinga kufinyelela kumsingatsi nge-SSH lesebentisa sikhiya lesisebentako.',
      sshTrustHint:
        'Sikhiya sekucala lesetfulwa ngumsingatsi siyetsenjwa futsi sigcinwe; nangabe sishintja kamuva, kuxhumana kuyavinjwa.',
      sshHostTitle: 'Umsingatsi',
      sshHostDesc: 'umsebentisi@umsingatsi, noma lelinye ligama lemsingatsi leliku-~/.ssh/config.',
      sshHostPick: 'Khetsa umsingatsi…',
      sshHostPickTitle: 'Ihosti',
      sshHostPickDesc: 'I-aliyasi ye-Hosti isuka ku ~/.ssh/config, noma i-Custom kutebhule lenye.',
      sshHostCustom: 'I-Custom (faka ngesandla)…',
      sshUserTitle: 'Umsebentisi',
      sshUserDesc: 'Kute = ~/.ssh/config noma umsebentisi wakho wamanje.',
      sshUserPlaceholder: 'kusuka ku ~/.ssh/config',
      sshPortTitle: 'Iphothi',
      sshPortDesc: 'Kute = 22 noma iphothi ye-~/.ssh/config.',
      sshKeyTitle: 'Ifayela lekukhomba',
      sshKeyDesc: 'Indlela yekhii leyimfihlo. Kute = ssh-agent noma ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Indlela ye-OpenAmer (ngokuzikhethela)',
      sshOpenAmerPathDesc: 'Indlela iphelele ku-bhinari ye-openamer lesekude. Kute = kutholakala ngokuzenzakalela.',
      sshOpenAmerPathPlaceholder: 'kutholakala ngokuzenzakalela',
      sshTestConnection: 'Hlola i-SSH',
      sshConnect: 'Xhumanisa',
      sshButtonsHint: 'Gcina kusebenta ekucaleni lokulandzelako. Xhumanisa kuxhumanisa kabusha nyalo.',
      sshReachable: (host, platform) => `Iyafinyeleleka: ${host} (${platform}) — i-OpenAmer itfolakele`,
      sshIncompleteHost: 'Faka ihosti ye-SSH ngaphambi kwekuxhumanisa.',
      sshErrUnreachable: 'Akukhonakalanga kufinyelela kuleyo hosti nge-SSH. Hlola ihosti, iphothi, netiwekhi yakho.',
      sshErrAuth:
        'Kwehluleka kucinisekisa nge-SSH. Layisha khii yakho ku-ssh-agent (ssh-add) noma setha i-IdentityFile ku ~/.ssh/config — OpenAmer isebentisa i-ssh ngaphandle kokubuta.',
      sshErrHostKey:
        'Khii yehosti ISHINTSHILE kusukela ekuxhumaniseni kwakho kwekugcina. Cinisekisa kutsi lokhu kulindelekile, bese usebentisa ssh-keygen -R <host> bese uxhumanisa kabusha.',
      sshErrNotInstalled:
        'OpenAmer ayifakiwe kuhosti lesekude. Yifake lapho (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) noma setha indlela ye-OpenAmer.',
      sshErrPlatform:
        'Ipulatifomu lesekude ayisekelwa. Imodi ye-SSH ye-OpenAmer Desktop isekela amahosti ekude e-Linux, macOS, ne-Windows.',
      sshErrTimeout: 'Kuxhumana nge-SSH kuphelelwe sikhathi. Hosti kungenzeka ayifinyeleleki noma ilele.',
      sshErrUpdateRequired: 'Buyekeza OpenAmer kuhosti lesekude ngaphambi kwekuxhumanisa ne-Desktop SSH.',
      sshErrUnknown: 'Kwehluleka kuxhumana nge-SSH.'
    },
    keys: {
      loading: 'Kulayishwa tikhii te-API nemakhredenshali...',
      failedLoad: 'Tikhii te-API tehlulekile kulayishwa',
      empty: 'Akukho lokusethiwe kule sigaba okwamanje.'
    },
    mcp: {
      loading: 'Kulayishwa emaseva e-MCP...',
      failedLoad: 'Kwehluleka kulayishwa ikhonfigi ye-MCP',
      nameRequiredTitle: 'Libito liyadzingeka',
      nameRequiredMessage: 'Nika leliseva le-MCP ikhii yekhonfigi.',
      objectRequired: 'Ikhonfigi yeseva kumele ibe yinto ye-JSON',
      invalidJson: 'I-MCP JSON ayivumelekile',
      saveFailed: 'Kwehluleka kugcina',
      removeFailed: 'Kwehluleka kususa',
      gatewayUnavailableTitle: 'Igethiweyi ayitholakali',
      gatewayUnavailableMessage: 'Xhumanisa kabusha igethiweyi ngaphambi kukulayisha kabusha i-MCP.',
      reloadedTitle: 'Amathulusi e-MCP alayishwe kabusha',
      reloadedMessage: 'Amaskima lamasha emathulusi asebenta etigabeni letisha.',
      reloadFailed: 'Ukulayisha kabusha i-MCP kwehlulekile',
      savedTitle: 'Iseva ye-MCP igciniwe',
      savedMessage: name => `${name} isebenta ngemuva kwekulayisha kabusha i-MCP.`,
      newServer: 'Iseva entsha',
      reload: 'Layisha kabusha i-MCP',
      reloading: 'Kulayishwa kabusha...',
      emptyTitle: 'Awekho amaseva e-MCP',
      emptyDesc: 'Engeza iseva ye-stdio noma ye-HTTP ukuveza amathuluzi e-MCP.',
      disabled: 'kungasebenzi',
      editServer: 'Hlela iseva',
      name: 'Igama',
      serverJson: 'I-JSON yeseva',
      remove: 'Susa',
      saveServer: 'Gcina iseva',
      test: 'Hlola ukuxhumana',
      testing: 'Kuhlolwa...',
      testOk: count => `Kuxhunyiwe — emathulusi langu-${count}${count === 1 ? '' : 's'} ayatfolakala`,
      testFailed: 'Ukuxhumana kwehlulekile',
      enableServer: name => `Nika ${name} emandla`,
      disableServer: name => `Khubata ${name}`,
      serverEnabled: name => `${name} inikwe emandla — isebenta kumaseshini lamasha.`,
      serverDisabled: name => `${name} ikhutshatiwe — isebenta kumaseshini lamasha.`,
      toggleFailed: name => `Kwehlulekile kushintja simo se-${name}`,
      tabServers: 'Amaseva',
      tabCatalog: 'Ikhathalogi',
      catalogLoading: 'Kulayishwa ikhathalogi ye-MCP...',
      catalogLoadFailed: 'Ikhathalogi ye-MCP yehlulekile kulayisha',
      catalogEmpty: 'Awekho amangeno ekhathalogi atholakalayo.',
      catalogInstalled: 'Kufakiwe',
      catalogEnabled: 'Kunikiwe amandla',
      catalogNeedsInstall: 'Idinga ukwakhiwa',
      catalogInstall: 'Faka',
      catalogInstalling: 'Kuyafakwa...',
      catalogInstallStarted: name => `Kufakwa ${name}... itawusebenta kumaseshini lamasha nasekuphelile.`,
      catalogInstallFailed: name => `Kwehlulekile kufaka ${name}`,
      catalogEnvPrompt: name => `${name} idzinga imininingwane yekungena`,
      catalogEnvRequired: 'Gcwalisa amanani adingekayo ngaphambi kokufaka.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} inikwe emandla`,
      statusConnecting: 'Kuxhunywa…',
      statusNeedsAuth: 'Idinga ukuqinisekiswa',
      statusError: 'Iphutha',
      statusOff: 'Kucishiwe',
      allServers: 'Wonke amaseva',
      authenticatedTitle: 'Kuqinisekisiwe',
      authenticatedMessage: (server, count) => `${server}: emathulusi langu-${count}`,
      waitingForBrowser: 'Kulindelwe isiphequluli…',
      authenticate: 'Qinisekisa',
      unsavedConnect: 'Akugcinwanga — gcina mcp.json ukuze uxhume.',
      enableTool: tool => `Yenta ${tool} isebente`,
      disableTool: tool => `Yenta ${tool} ingasebenti`,
      noOutput: 'Akukho okukhiphile okwamanje.'
    },
    model: {
      loading: 'Kulayishwa ukuhlelwa kwemodeli...',
      appliesDesc:
        'Kusebenza kumaseshini amasha. Sebenzisa isikhethi semodeli ku-composer ukushintsha ngokushesha ingxoxo esebenzayo.',
      provider: 'Umhlinzeki',
      model: 'Imodeli',
      applying: 'Kuyasetjentiswa...',
      defaultsLabel: 'Okujwayelekile',
      reasoning: 'Kucabanga',
      reasoningOff: 'Cishiwe',
      defaultsFailed: 'Kwehlulekile kugcina okujwayelekile kwemodeli',
      auxiliaryTitle: 'Timodeli letisizako',
      resetAllToMain: 'Setha konkhe kumodeli leyinhloko',
      auxiliaryDesc:
        'Imisebenti yekusita isebenta kumodeli leyinhloko ngekujwayelekile. Yabela imodeli lehlukile kunoma yimuphi umsebenti kute kwehlule.',
      setToMain: 'Setha kuleyinhloko',
      change: 'Shintsha',
      autoUseMain: 'otomatiki · sebenzisa imodeli leyinhloko',
      providerDefault: '(okujwayelekile komhlinzeki)',
      fallbackAdd: 'Engeza lokusekela',
      fallbackEmpty: 'Awekho emamodeli ekusekela — kusetjentiswa imodeli lejwayelekile ngaphandle uma yehluleka.',
      notInCatalog: 'Ayikho eluhleni lwemamodeli alo mhlinzeki — ticelo tingasekela kusipele.',
      tasks: {
        vision: {
          label: 'Umbono',
          hint: 'Kucwaningwa kwesifanekiso'
        },
        web_extract: {
          label: 'Kukhipha kuwebhu',
          hint: 'Kufingqa likhasi'
        },
        compression: {
          label: 'Kufinyeta',
          hint: 'Kufinyeta umongo'
        },
        skills_hub: {
          label: 'Sikhungo semakhono',
          hint: 'Kufuna likhono'
        },
        approval: {
          label: 'Imvume',
          hint: 'Kuvuma otomatiki ngobuhlakanipha'
        },
        mcp: {
          label: 'MCP',
          hint: 'Kuhambisa mathulusi e-MCP'
        },
        title_generation: {
          label: 'Kukhicita sihloko',
          hint: 'Tihloko tamaseshini'
        },
        curator: {
          label: 'Umgcini',
          hint: 'Kubuyeketa kusetjentiswa kwemakhono'
        }
      },
      moaDesc:
        'Lungiselela ama-preset anemilenko avela emamodelo ngaphansi kwemprovider ye-Mixture of Agents. I-aggregator ingumodelo osebenzayo - isebenzisa yonke ingxenye ye-tool loop futhi iningi lemali yokusebenza ilibilliwela kumprovider wayo.',
      staleAux: (count, names, provider) =>
        `${count} umsebenzi we-auxiliary${count === 1 ? '' : 's'} (${names}) usabhalela ku-${provider}, hhayi emodelo yakho enkulu.`,
      otherProviders: 'Abanye abaprovider',
      setDefault: 'Beka ekhona',
      addPreset: 'Faka i-preset',
      addReference: 'Faka imodelo yekureference',
      aggregator: 'I-aggregator'
    },
    providers: {
      connectAccount: 'Xhumanisa i-akhawunti',
      haveApiKey: 'Unayo ikhi ye-API esikhundleni?',
      intro:
        'Ngena nge-subscription — akukho ikhi ye-API yekukopisha. OpenAmer iqhuba ukungena kwesiphequluli kuwe, lapha ku-app.',
      connected: 'Kuxhunyiwe',
      collapse: 'Finyeta',
      connectAnother: 'Xhumanisa omunye umhlinzeki',
      otherProviders: 'Labanye bahlinzeki',
      disconnect: 'Nqamula',
      disconnectInTerminal: 'Nqamula (kusebentisa umyalo wekususa kutheminali)',
      removeConfirm: provider => `Susa ${provider}?`,
      removeExternalGeneric: provider => `${provider} ilawulwa yi-CLI yayo — yisuse lapho.`,
      removeKeyManaged: provider => `${provider} ihlelwe ngekhiye ye-API. Yisuse kuTikhiye te-API.`,
      removeTerminalConfirm: (provider, command) =>
        `Nqamula ${provider}? Loku kusebentisa "${command}" kutheminali kususa imininingwane yekungena.`,
      removeTerminalRunning: provider => `Kusetjentiswa umyalo wekunqamula ${provider} kutheminali…`,
      removedTitle: 'I-akhawunti isusiwe',
      removedMessage: provider => `${provider} isusiwe.`,
      failedRemove: provider => `Akukakhoni kususa ${provider}`,
      noProviderKeys: 'Kute tikhiya te-API tebahlinzeki letikhona.',
      searchKeys: 'Sesha bahlinzeki…',
      noKeysMatch: 'Kute bahlinzeki labahambisana nalokuseshako.',
      localEndpoint: {
        title: 'Liphoyinti lekugcina lasekhaya / lelenziwe ngekwesifiso',
        description:
          'Condzisa OpenAmer kunobe nguliphi liphoyinti lekugcina lelihambisana ne-OpenAI (Zyphra, vLLM, llama.cpp, Ollama, nalokunye).'
      },
      loading: 'Kulayishwa bahlinzeki...'
    },
    sessions: {
      loading: 'Kulayishwa tinhlelo letigcinwe kungobo…',
      archivedTitle: 'Tinhlelo letigcinwe kungobo',
      archivedIntro:
        'Tincociswano letigcinwe kungobo tifihliwe kubha leseceleni kodvwa tigcina yonkhe imilayeto yato. Cindzetela Ctrl/⌘ bese uchafata incociswano kubha leseceleni kute uyigcine kungobo.',
      emptyArchivedTitle: 'Kute lokugcinwe kungobo',
      emptyArchivedDesc: 'Gcina incociswano kungobo kute uyifihle lapha.',
      unarchive: 'Khipha kungobo',
      deletePermanently: 'Susa unomphela',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Kubuyiselwe',
      deleteConfirm: title => `Susa "${title}" unomphela? Loku ngeke kuhlehliswe.`,
      autoArchiveTitle: 'Faka tingcoco letingasasetjentiswa kungobo ngokuzenzakalela',
      autoArchiveDesc:
        'Faka kungobo ngokuzenzakalela tingcoco longakasebenti ngato sikhatsi lesitsite. Tingcoco letiphiniwe atifakwa kungobo, futsi kute lokususwako — tingcoco letifakwe kungobo titfutselwa lapha nje.',
      autoArchiveDaysLabel: 'Faka kungobo ngemuva kwe',
      autoArchiveDaysUnit: 'emalanga ekungasetjentiswa',
      autoArchiveFailed: 'Akukhonakalanga kubuyeketa kufakwa kungobo ngokuzenzakalela',
      defaultDirTitle: 'Ifolda yephrojekthi lechazwe kusengaphambili',
      defaultDirDesc:
        'Emaseshini lamasha acala kulefolda ngaphandle nangabe ukhetsa lenye. Kushiye kungakahlelwa kuze kusetjentiswe ifolda yakho yasekhaya.',
      defaultDirUpdated:
        'Ifolda yephrojekthi yekucala ibuyeketiwe — cala incociswano lensha (Ctrl/⌘+N) kuze luntjintjo lusebente',
      defaultsTo: label => `Ngekwakhona kusebentisa ${label}.`,
      change: 'Shintja',
      choose: 'Khetsa',
      clear: 'Sula',
      notSet: 'Akukasethwa',
      failedLoad: 'Akukwazekanga kulayisha emaseshini lafakwe engobolweni',
      unarchiveFailed: 'Kukhipha engobolweni kwehlulekile',
      deleteFailed: 'Kususa kwehlulekile',
      updateDirFailed: 'Akukwazekanga kubuyeketa ifolda yekucala',
      clearDirFailed: 'Akukwazekanga kusula ifolda yekucala'
    },
    toolsets: {
      loadingConfig: 'Kulayishwa tilungiselelo',
      savedTitle: 'Imininingwane yekungena igciniwe',
      savedMessage: key => `${key} ibuyeketiwe.`,
      removedTitle: 'Imininingwane yekungena isusiwe',
      removedMessage: key => `${key} isusiwe.`,
      failedSave: key => `Akuphumelelanga kugcina ${key}`,
      failedRemove: key => `Akuphumelelanga kususa ${key}`,
      failedReveal: key => `Akuphumelelanga kuveta ${key}`,
      removeConfirm: key => `Susa ${key} ku-.env?`,
      set: 'Kubekiwe',
      notSet: 'Akukabekwa',
      selectedTitle: 'Umhlinzeki ukhetsiwe',
      selectedMessage: provider => `${provider} seyiyasebenta.`,
      failedSelect: provider => `Kwehlulekile kukhetsa ${provider}`,
      failedLoad: 'Tilungiselelo telithuluzi tehlulekile kulayisheka',
      noProviderOptions:
        'Lelicoqo lemathuluzi alinatinkhetfo tebaniketi — livule lisebente ngetilungiselelo takho tamanje.',
      noProviders: 'Abekho baniketi labatfolakalako balelicoqo lemathuluzi nyalo.',
      ready: 'Sekulungile',
      needsSignIn: 'Kudzinga kungena ngemvume',
      needsSetup: 'Kudzinga kusetfwa',
      openamerIncluded: 'Kufakwe ekubhaliseni kwe-OpenAmer — ngena ngemvume eLisangweni le-OpenAmer kuze ukusebentise.',
      openamerAuthNeededTitle: 'Ngena ngemvume eLisangweni le-OpenAmer',
      openamerAuthNeededMessage: provider =>
        `${provider} kulondvolotiwe kodvwa ngeke kusebente uze ungene ngemvume eLisangweni le-OpenAmer.`,
      openamerAuthSignIn: 'Ngena ngemvume',
      openamerAuthDoneTitle: 'Lisango le-OpenAmer lixhunyiwe',
      openamerAuthDoneMessage: 'Tinhlelo tangemuva tekubhalisa kwakho setiyasebenta.',
      openamerAuthFailed: 'Kungena engosini ye-OpenAmer akukapheleli',
      noApiKeyRequired: 'Akudzingeki sikhiya se-API.',
      postSetupHint: step =>
        `Loluhlelo lwangemuva ludzinga kufakwa kanye kuphela (${step}). Lusebenta kulomshini — kungatsatsa emaminithi lambalwa.`,
      postSetupInstalledHint: 'Sekufakiwe. Phindza kusetha kuphela uma kukhona lokungasebenti.',
      postSetupRun: 'Calisa kusetha',
      postSetupRerun: 'Phindza kusetha',
      postSetupInstalled: 'Kufakiwe',
      postSetupRunning: 'Kuyafakwa…',
      postSetupStarting: 'Kuyacala…',
      postSetupCompleteTitle: 'Kusetha sekuphelile',
      postSetupCompleteMessage: step => `${step} sekufakiwe.`,
      postSetupErrorTitle: 'Kufaka kuphele kunemaphutsa',
      postSetupErrorMessage: step => `Hlola lirekhodi le-${step}.`,
      postSetupFailed: step => `Kwehlulekile kusebentisa luhlelo lwekufaka lwe-${step}`,
      webSearchActive: backend => `Sesha: ${backend}`,
      webExtractActive: backend => `Khipha: ${backend}`,
      webCapabilityUnset: 'akukasethwa',
      webUseForSearch: 'Sebentisela kusesha',
      webUseForExtract: 'Sebentisela kukhipha',
      webUsedForSearch: 'Injini yekusesha',
      webUsedForExtract: 'Injini yekukhipha',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} nyalo isingatsa ${capability} kuwebhu.`,
      failedSelectCapability: provider => `Kwehlulekile kusetha ${provider}`,
      loadingModels: 'Kulayisha ikhathalogi yemodeli...',
      modelSectionTitle: 'Imodeli',
      modelCount: count => `${count} imodeli${count === 1 ? '' : 's'}`,
      modelInUse: 'Kusetjentiswa',
      modelDefault: 'lokujwayelekile',
      modelInactiveHint: 'Khetsa le backend kuqala kute ushintje imodeli yayo.',
      modelSelectedTitle: 'Imodeli ikhetsiwe',
      modelSelectedMessage: model => `${model} kusebenta kumaseshini lamasha.`,
      failedSelectModel: model => `Kwehlulekile kukhetsa ${model}`,
      terminalBackend: {
        sectionTitle: 'I-backend yekusebenta',
        loading: 'Kuhlolwa ema-backend ekusebenta…',
        failedLoad: 'Akukhonakalanga kulayisha ema-backend e-terminal',
        ready: 'Kulungile',
        needsSetup: 'Idinga kuhlelelwa',
        unavailable: 'Akutholakali',
        inUse: 'Kusetjentiswa',
        selectedTitle: 'I-backend ikhetsiwe',
        selectedMessage: backend => `Imiyalo ye-terminal isebenta nge-${backend}. Kusebenta kumaseshini lamasha.`,
        failedSelect: backend => `Kwehlulekile kukhetsa ${backend}`,
        needsSetupHint: 'Ungakhetsa le backend manje — imiyalo itawuhluleka kwaze kuphele kuhlelelwa.'
      }
    },
    customEndpoints: {
      title: 'Amaphuzu asangalakale',
      delete: 'Susa iphuzu',
      emptyTitle: 'Alikho amaphuzu asangalakale',
      emptyDesc: 'Faka iphuzu elihambisana ne-OpenAI lapha phansi.',
      providerId: 'ID yomphumelisi',
      endpointUrl: 'I-URL yephuzu',
      defaultModel: 'Imodeli evamile',
      apiKey: 'Tikhiyi ye-API',
      useForNewChats: 'Yisebenzise lapha kwezincwadi ezintsha',
      discover: 'Tola tinemaketi',
      newEndpoint: 'Isiphetho esisha'
    },
    computerUse: {
      checking: 'Kuhlola isimo se-Computer Use…',
      installHint: 'Faka i-cua-driver backend enansi uku uyiphethe le mashini.',
      screenRecording: 'Kurekhoda isikrini',
      driverHealth: 'Impilo ye-driver',
      ready: 'i-Computer Use ilungile. Cela i-agent ukuthi ikhathe uhlelo futhi ikhathe izinto.'
    },
    uninstall: {
      dangerZone: 'Inda yesengozi',
      confirm: 'Qinisa ukukhipa',
      action: 'Khipa i-OpenAmer',
      guiTitle: 'Khipa i-Chat GUI kuphela',
      guiDesc: 'Susa luhlelo lwekhe desktop. i-OpenAmer agent, i-config yakho, nezingoxoxo zonke zihlala.',
      guiConsequence: 'i-Chat GUI yekhe desktop (lo hlelo nedatha yalo)',
      liteTitle: 'Khipa i-GUI + i-agent, gcina idatha yami',
      liteDesc:
        'Susa uhlelo ne-OpenAmer agent, kodwa gcina i-config, izingoxoxo, namasekheti ukuze uphinde ufake esikweni.',
      liteConsequence: 'i-Chat GUI ne-OpenAmer agent (i-config, izingoxoxo, namasekheti ziyagcinwa)',
      fullTitle: 'Khipa konke',
      fullDesc:
        'Susa uhlelo, i-agent, nedatha yonke yomsebenzisi - i-config, izingoxoxo, imisebenzi ehlebhiwe, amasekheti, namalogi.',
      fullConsequence: 'KONKE - i-Chat GUI, i-OpenAmer agent, neconfig yakho yonke, izingoxoxo, amasekheti, namalogi'
    },
    billingUi: {
      threshold: 'Umugqa',
      thresholdAria: 'Umugqa wokuziphatha ngokuphotha',
      reloadTo: 'Phinda ufake ukuze kufike ku-',
      reloadToAria: 'Inani lokuziphatha ngokuphotha lokuphinda ufake kulo',
      turnOffQuestion: 'Vala ukuziphatha ngokuphotha?',
      turnOff: 'Vala',
      disable: 'Khumisa',
      openVerification: 'Vula ikhasi lokuhlola',
      dismiss: 'Sula',
      waiting: 'Lilinde isixhumiso sokuhlola…',
      verifyToContinue: 'Hlola ukuze uqhubeke',
      openPortal: 'Vula i-portal',
      currentPlan: 'Iphakathi yamanje',
      scheduled: 'Kuhlelwe',
      downgrade: 'Yehlisa ikhasi',
      backToBilling: 'Buyela ekubhadleni',
      plans: 'Amaphakathi',
      noPlans: 'Akukho maphakathi owabeleke ukushintshwa kwawo manje.',
      tryAgain: 'Zama futhi'
    },
    memoryProvider: {
      loadFailed: error => `Kwehlulekile kulayisha tinhlelo zomhlinzeki wememori: ${error}`,
      retry: 'Zama futhi',
      loading: 'Ilayisha izilungiselo zomphathi wenkumbeko...',
      settingsTitle: label => `Tisethingi ta ${label}`,
      pillSet: label => `${label} kusetiwe`,
      pillUnset: label => `${label} akukasetwa`,
      fullConfig: 'Ukucwangisa okugcwele…'
    }
  },
  skills: {
    tabSkills: 'Emakhono',
    tabToolsets: 'Emathuluzi',
    tabMcp: 'MCP',
    tabHub: 'Phenya iHub',
    all: 'Konkhe',
    searchSkills: 'Sesha emakhono...',
    searchToolsets: 'Sesha emathuluzi...',
    refresh: 'Vuselela emakhono',
    refreshing: 'Kuvuselela emakhono',
    loading: 'Kulayisha emakhono...',
    noSkillsTitle: 'Akukho emakhono latholakele',
    noSkillsDesc: 'Zama kusesha lokubanzi noma sigaba lesihlukile.',
    noToolsetsTitle: 'Akukho masethi emathuluzi latholakele',
    noToolsetsDesc: 'Zama umbuzo wokusesha lobanzi.',
    noDescription: 'Akukho incazelo.',
    configured: 'Kulungisiwe',
    needsKeys: 'Idinga izikhi',
    visionModelHint:
      'Umbono usebentisa ilungiselelo lakho lemodele losizako — imodeli lekwati kusebenta netitfombe ikhetfwa lapho, hhayi ngumhlinzeki ngamunye lapha.',
    visionModelLink: 'Khetha imodeli yombono ku-Izilungiselelo → Amamodeli',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} amasethi emathuluzi avuliwe`,
    configureToolset: label => `Hlela ${label}`,
    toggleToolset: label => `Shintja ithulusethi ye-${label}`,
    skillsLoadFailed: 'Kwehlulekile kulayisha emakhono',
    toolsetsRefreshFailed: 'Kwehlulekile kuvuselela amasethi emathuluzi',
    skillEnabled: 'Ikhono livunyelwe',
    skillDisabled: 'Ikhono livaliwe',
    toolsetEnabled: 'Isethi yemathuluzi ivunyelwe',
    toolsetDisabled: 'Isethi yemathuluzi ivaliwe',
    appliesToNewSessions: name => `${name} kusebenta kumasession lamasha.`,
    failedToUpdate: name => `Kwehlulekile kubuyeketa ${name}`,
    sortMostUsed: 'Kusetjentiswa kakhulu',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Kusetjentiswa kakhulu',
    sortLeastUsedAsc: '↑ Kusetjentiswa kancane',
    enableAll: 'Vumela konkhe',
    disableAll: 'Vala konkhe',
    disableUnused: 'Vala lokungasetjentiswa',
    bulkUpdated: count => `Kubuyeketiwe ${count} ${count === 1 ? 'item' : 'items'} kumasession lamasha.`,
    bulkNoChange: 'Akukho lokushintjwa.',
    usageCount: count => `kusetjentiswe ${count}×`,
    provenance: {
      agent: 'Kufundziwe',
      bundled: 'Kwakhelwe ngaphakathi',
      hub: 'Ihabhu'
    },
    emptyNoneFound: noun => `Kute ${noun} latholakele`,
    emptyNothingMatches: query => `Kute lokuhambisana ne-“${query}”.`,
    emptyNoneAvailable: noun => `Akukho ${noun} okwamanje.`,
    changesApplyNewSessions: 'Tintjintjo tisebenta kumasession lamasha.',
    skillUpdated: 'Ikhono lihlaziyiwe',
    edit: 'Hlela',
    archive: 'Gcina',
    skillArchivedTitle: 'Isifundo sisuselwa.',
    skillArchivedMessage: 'Kungenziwa kabuyekeza nge-openamer curator restore.',
    hub: {
      searchPlaceholder: 'Sesha i-hub yebuchwepheshe.',
      search: 'Sesha',
      searching: 'Kusesha...',
      connectingHubs: 'Kuxhumana ne-hubs yebuchwepheshe...',
      connectedHubs: 'I-hubs ezixhunyiwe:',
      featured: 'Izifundo ezikhethwe',
      landingHint:
        'Sesha i-hub ukuze ubheke izifundo ezingenziwa kusuka ku-index esemthethweni, GitHub, kanye nemithombo yomphakathi.',
      noResults: 'Akukho isifundo esifana esitholakala ku-hub.',
      resultCount: (count, ms) => `${count} umphumela${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isikhathi siphelile: ${sources}`,
      installed: 'Kufakiwe',
      install: 'Faka',
      installing: 'Kufakwa...',
      uninstall: 'Susa',
      uninstalling: 'Kususwa...',
      updateAll: 'Buyekeza kufakiwe',
      updating: 'Kuyabuyekeza...',
      preview: 'Buka',
      scan: 'Hlola',
      scanning: 'Kuyahlolwa...',
      close: 'Vala',
      files: 'Amafayela',
      noReadme: 'Lesi sifundo asinayo i-SKILL.md yombukiso.',
      trust: {
        builtin: 'kusebenzayo',
        trusted: 'kugunyaziwe',
        community: 'umphakathi'
      },
      verdictSafe: 'Kuphephile',
      verdictCaution: 'Qaphela',
      verdictDangerous: 'Kuyingozi',
      policyAllow: 'Kuvunyelwe ukufaka',
      policyAsk: 'Bheka ngaphambi kokufaka',
      policyBlock: 'Ukufaka kuvinjelwe yisivumelwano',
      findings: count => `${count} kutfolakala${count === 1 ? '' : 's'}`,
      noFindings: 'Akukho okutholakele kwezokuphepha.',
      installStarted: name => `Kufakwa ${name}...`,
      uninstallStarted: name => `Kususwa ${name}...`,
      updateStarted: 'Kuyabuyekeza izifundo ezifakiwe...',
      actionFailed: 'Isenzo sesifundo asiphumelelanga',
      actionLog: 'Ilogi yesenzo',
      loadFailed: 'I-hub yalesifundo ayikwazanga ukulayishwa',
      previewFailed: 'Umbukiso wesifundo awuphumelelanga',
      scanFailed: 'Ukuhlolwa kwezokuphepha akwaphumelelanga',
      searchFailed: 'Ukusesha i-hub akwaphumelelanga'
    },
    tabPlugins: 'Emaphulagi',
    searchPlugins: 'Sesha emaphulagi...',
    pluginsCount: n => `${n} amaphlugini`,
    pluginsEmptyTitle: 'Kute emaphulagi latholakele',
    pluginsEmptyDesc: 'Faka lelinye ku-Git repository ngenhla — emaphulagi wejenti ahlala angasebenti kwaze kuvulwe.',
    pluginsNoMatch: 'Kute iphulagi lehambisana nalokusesha',
    pluginsLoadFailed: 'Akukhonakalanga kulayisha emaphulagi',
    pluginsInstall: 'Faka',
    pluginsInstallOk: name => `Iphulagi "${name}" ifakiwe`,
    pluginsInstallFailed: 'Kufaka kwehlulekile',
    pluginsInstallPlaceholder: 'umniketi/repo nobe https://github.com/umniketi/repo',
    pluginsRescan: 'Hlola kabusha',
    pluginsRescanFailed: 'Kuhlola kabusha kwehlulekile',
    pluginsStatusDisabled: 'kucishiwe',
    pluginsStatusEnabled: 'kuvuliwe',
    pluginsSearchFailed: 'Kusesha ku-GitHub kwehlulekile',
    pluginsDiscoverAction: query => `Sesha ku-GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} amarepository lamakwe nge-openamer-plugin a-"${query}"`,
    pluginsDiscoverEmpty: query =>
      `Kute lokutholakala ku-GitHub nge "${query}" — kusesha kuthola kuphela ema-repository lane-topic ye-openamer-plugin, futsi kusesha ku-GitHub ngaphandle kwekuqinisekisa kukhawulelwe. Faka i-owner/repo leyo ngenhla esikhundleni.`,
    pluginsStatusInactive: 'akusebenti',
    pluginsToggleFailed: 'Akukhonakalanga kushintja simo sephulagi'
  },
  starmap: {
    title: 'I-Graph yengqondo',
    subtitle: (nodes, clusters) => `Emakhono ${nodes} kumikhakha ${clusters}`,
    close: 'Vala i-Graph yengqondo',
    refresh: 'Buyekeza',
    memory: 'Imemori',
    filterAll: 'Konke',
    filterUsed: 'Kusetshenziswa',
    filterLearned: 'Kufundwe',
    viewGraph: 'I-Graph',
    loadFailed: 'Ayikwazanga ukulayisha i-Graph yengqondo',
    loading: 'Kulayishwa…',
    emptyTitle: 'Akukho okufundwe okwamanje',
    emptyDesc: 'Njengoba i-OpenAmer ikhiqiza izifundo nezinkumbulo zomsebenzi wakho, zibonakala lapha.',
    share: 'Yabelana ngekhasi',
    shareHint:
      'Kopisha ikhodi ukuze yabelane ngaleli khasi, noma faka eyodwa ukuze ilayishe. Ihlanganisa kuphela isakhiwo, hhayi inkumbulo yakho noma umbhalo wesifundo.',
    shareTitle: 'Faka / phuma ikhasi',
    sharePlaceholder: 'Faka ikhodi yekhasi…',
    copy: 'Kopisha ikhodi yekhasi',
    copied: 'Kkopishiwe!',
    importMap: 'Faka ikhasi',
    importBtn: 'Layisha',
    importEmpty: 'Namathisela ikhodi yemephu kute uyilayishe.',
    importSuccess: nodes => `Kulayishwe imephu ene-${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'imephu lengenisiwe',
    resetToMine: 'Buyela emephini yami'
  },
  agents: {
    close: 'Vala ama-ejenti',
    title: 'Letha umuthi',
    subtitle: 'Imisebenzi yomsizi ophilayo yomhla wamanje.',
    emptyTitle: 'Akunawo abaphathi abaphilayo',
    emptyDesc: 'Uma umhla uhlele umsebenzi, abaphathi abancane bakhombisa intuthuko yabo lapha.',
    running: 'Kusebenza',
    failed: 'Kuhlulekile',
    done: 'Kwenziwe',
    streaming: 'Kuxhunyaniswa',
    files: 'Amafayela',
    moreFiles: count => `+${count} amafayela angaphezulu`,
    delegation: index => `Ukudlulisa ${index}`,
    workers: count => `${count} basebenti`,
    workersActive: count => `${count} lakhutsele`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} lakhutsele`,
    failedCount: count => `${count} kwehlulekile`,
    toolsCount: count => `${count} emathulusi`,
    filesCount: count => `${count} emafayela`,
    updatedAgo: age => `luhlaziywe ${age}`,
    ageNow: 'manje',
    ageSeconds: seconds => `${seconds}s edlule`,
    ageMinutes: minutes => `${minutes}m edlule`,
    ageHours: hours => `${hours}h edlule`,
    ageDays: days => `${days}d edlule`,
    durationSeconds: seconds => `${seconds} imizuzwana`,
    durationMinutes: (minutes, seconds) => `${minutes} imizuzu ${seconds} imizuzwana`,
    tokens: value => `${value} amathokheni`
  },
  commandCenter: {
    close: 'Vala isikhungo sekhomandi',
    paletteTitle: 'Ipalette yekhomandi',
    back: 'Emuva',
    searchPlaceholder: 'Sesha izikhathi, ukubuka, kanye nezinyathelo',
    goTo: 'Hamba ku',
    goToSession: 'Hamba kuhlelo',
    branches: 'Emagatja',
    commands: 'Imiyalo',
    startInBranch: branch => `Ingxoxo entsha ku${branch}`,
    commandCenter: 'Sikhungo Semiyalo',
    appearance: 'Kubukeka',
    settings: 'Tilungiselelo',
    changeTheme: 'Shintja itimu',
    changeColorMode: 'Shintja imodi yemibala…',
    pets: {
      title: 'Tilwane',
      placeholder: 'Sesha tilwane…',
      loading: 'Kulayisha igalari ye-petdex…',
      error: 'Akukhonanga kufinyelela igalari ye-petdex.',
      staleBackend: 'Qala kabusha OpenAmer kute usebentise tilwane — i-backend yandulela lesi sici.',
      empty: 'Atikho tilwane letihambelanako.',
      turnOff: 'Cima',
      turnOn: 'Vula',
      installed: 'Kufakiwe',
      generatedTag: 'Kukhicitiwe',
      adoptFailed: 'Akukhonanga kutfola leso silwane.',
      toggleFailed: 'Akukhonanga kushintja silwane.',
      noneAvailable: 'Atikho tilwane letikhona — khetsa lesinye ngezansi kute usifake.'
    },
    generatePet: {
      title: 'Khicita silwane',
      placeholder: 'Chaza silwane kute sikhicitwe…',
      promptHint: 'Bhala incazelo, bese ucindzetela Enter kute wenze imibono emine yekubukeka.',
      readyHint: 'Cindzetela Enter kute wenze imibono emine yekubukeka kusuka encazelweni yakho.',
      generate: 'Khicita',
      generating: 'Kuyakhicita…',
      retry: 'Phindza uzame',
      hatch: 'Qandusela',
      spawning: 'Kuyatala…',
      hatching: 'Kuqandusela silwane sakho…',
      hatchingSub: 'Kuyiphilisa…',
      hatched: 'Iqandusele!',
      hatchRow: (_state, done, total) => `Ukudweba isikhala ${done} se${total}…`,
      hatchComposing: 'Kuyihlanganisa…',
      hatchSaving: 'Sekuseduze…',
      namePlaceholder: 'Bita silwane sakho',
      staleBackend: 'Buyekeza OpenAmer kute ukhicite tilwane.',
      backgroundHint: 'Ungavala loku — OpenAmer itakwazisa ngenkathi sekuphelile.',
      slowProviderHint: 'Loku kungatsatsa imizuzu leminyenti',
      remix: 'Hlanganisa kabusha',
      remixConfirmTitle: 'Hlanganisa kabusha lokhu kubukeka?',
      remixConfirmBody:
        'Lokhu kudala isethi entsha yezibhalo kusetshenziswa leyo njengendawo yokuqala. Kungathatha imizuzu eminingi.',
      genericError: 'Ukukhiqiza kuholele ekwehlulekeni — zama futhi noma khetha isiphakamiso.',
      referenceImageTooLarge: 'Isithombe sokubhekisela sikhulu kakhulu. Sebenzisa esincane kune-16 MB.',
      referenceImageInvalid: 'Ayikwazanga ukufunda isithombe sokubhekisela. Zama i-PNG, JPG, WebP, noma GIF.',
      adopt: 'Thatha',
      startOver: 'Qala kabusha'
    },
    installTheme: {
      title: 'Faka itimu…',
      pageTitle: 'Faka itimu',
      placeholder: 'Sesha i-VS Code Marketplace…',
      loading: 'Sesha i-Marketplace…',
      error: 'Ayikwazanga ukufinyelela i-Marketplace.',
      empty: 'Akunawo amathimu afanelekile.',
      install: 'Faka',
      installing: 'Faka…',
      installed: 'Fakwe',
      installs: count => `${count} kufakwa`
    },
    settingsFields: 'Izinkambu zokuSetha',
    mcpServers: 'Ama-server eMCP',
    archivedChats: 'Izikhulumi ezibhalwe phansi',
    sections: {
      maintenance: 'Kugcinwa',
      sessions: 'Tikhatsi',
      system: 'Luhlelo',
      usage: 'Ukusetshenziswa'
    },
    sectionDescriptions: {
      maintenance: 'Izincazelo, izilondolozi, umphathi, kanye nedatha yengqondo',
      sessions: 'Sesha futhi ulawule izikhathi',
      system: 'Isimo, amarekhodi, kanye nezinyathelo zesistimu',
      usage: 'I-Token, imali, kanye nokusebenza kwesiphiwo ngesikhathi'
    },
    nav: {
      newChat: {
        title: 'Isikhathi esisha',
        detail: 'Qala isikhathi esisha'
      },
      settings: {
        title: 'Izilungiselelo',
        detail: 'Lungisa i-OpenAmer desktop'
      },
      skills: {
        title: 'Amandla',
        detail: 'Iziphiwo, amathuluzi, kanye nama-server eMCP'
      },
      messaging: {
        title: 'Imilayezo',
        detail: 'Lungisa i-Telegram, i-Slack, i-Discord, kanye nalokho okunye'
      },
      artifacts: {
        title: 'Tintfo letentiwe',
        detail: 'Bheka imiphumela ekhiqizwayo'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Iphaneli yezikhathi',
        detail: 'Sesha, phaka, futhi ulawule izikhathi'
      },
      system: {
        title: 'Iphaneli yesistimu',
        detail: 'Isimo se-Gateway, amarekhodi, qala kabusha/hlaziya'
      },
      usage: {
        title: 'Iphaneli yokusetshenziswa',
        detail: 'I-Token, imali, kanye nokusebenza kwesiphiwo'
      }
    },
    providerNavigate: 'Hamba',
    providerSessions: 'Tikhatsi',
    refresh: 'Buyisela',
    refreshing: 'Kuvuselelwa...',
    noResults: 'Akukho imiphumela ifumanisikile.',
    pinSession: 'Pin-a sesheni',
    unpinSession: 'Khipha sesheni ku-pin',
    exportSession: 'Export-a sesheni',
    deleteSession: 'Sula sesheni',
    noSessions: 'Akukho sesheni kute kuva manje.',
    gatewayRunning: 'Messaging gateway isebenza',
    gatewayStopped: 'Messaging gateway imile',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesheni letisebentako ${count}`,
    restartGateway: 'Qala kabusha gateway',
    gatewayRestartFailed: 'Kuvuselelwa kwegateway kwehluleka.',
    updateOpenAmer: 'Update-a OpenAmer',
    actionRunning: 'iyasebenza',
    actionDone: 'kuphumelele',
    actionFailed: 'kwehluleka',
    actionStartedWaiting: 'Sinyatelo siqalile, kulindze kwesimo...',
    loadingStatus: 'Kulayishwa kwesimo...',
    recentLogs: 'Logs letisanda kwenteka',
    noLogs: 'Akukho logs letilayishwe.',
    days: count => `${count}l`,
    statSessions: 'Amaseshini',
    statApiCalls: 'Kubizwa kwe-API',
    statTokens: 'Tokens letingena/letiphuma',
    statCost: 'Tibiso letilindzeleke',
    actualCost: cost => `ngempela ${cost}`,
    loadingUsage: 'Kulayishwa kwokusetshentiswa...',
    noUsage: period => `Akukho kusetshentiswa emalangeni laphindze ${period}.`,
    retry: 'Zama kabusha',
    dailyTokens: 'Tokens telilanga',
    input: 'ngenisa',
    output: 'phuma',
    noDailyActivity: 'Akukho emisebenti yelilanga.',
    topModels: 'Imodeli letiphambili',
    noModelUsage: 'Akukho kusetshentiswa kwemodeli kute kuva manje.',
    topSkills: 'Timkhono letiphambili',
    noSkillActivity: 'Akukho emisebenti yemikhono kute kuva manje.',
    actions: count => `${count} tento`,
    logFile: 'Fayela le-log',
    logLevel: 'Layibhelo',
    logSearchPlaceholder: 'Hlunga imigca ye-log...',
    maintenance: {
      runOps: 'Ukuhlola',
      doctor: 'Sebenta dokotela',
      doctorDesc: 'Hlola kusetwa, kucaliseka, kanye nebalungiseli',
      securityAudit: 'Ukuhlolwa kwepolile',
      securityAuditDesc: 'Skena kusetwa nemikhono kute ubone tetingo letiyingoti',
      backup: 'Yenta backup',
      backupDesc: 'Zip-a kusetwa, tinkhumbulo, timkhono, nesesheni',
      debugShare: 'Yabelana ngokudebuga',
      debugShareDesc: 'Upload-a ripoti + logs, uthole links letabelaniseka (zizisule ngemahora 6)',
      debugShareRunning: 'Kuyilayishwa ripoti ye-debug...',
      debugShareLinks: 'Linki zokubabelana',
      debugShareFailed: 'Debug share kwehluleka',
      copyLink: 'Copy-a link',
      linkCopied: 'Link i-copy-iwe',
      curator: 'Umphathi wemnako',
      curatorDesc: 'Kuhlolwa kwengemu loku-archive-a timkhono letigugile letidaliwe ngumagent',
      curatorPaused: 'Imile',
      curatorActive: 'Isebenta',
      curatorDisabled: 'Kucishiwe',
      curatorLastRun: when => `Gugulekile ${when}`,
      curatorNeverRan: 'Ayikakaze isebente',
      pause: 'Misa',
      resume: 'Qhubeka',
      runNow: 'Sebentisa manje',
      memoryData: 'Idatha yenkhumbulo',
      memoryDataDesc: 'Emafayela ememori lakhelwe ngaphakathi lafakwa kuyo yonkhe iseshini',
      memoryProvider: name => `Umhlinzeki losebentako: ${name}`,
      builtinMemory: 'Kufakwe ngaphakathi',
      memoryFile: 'Imemori ye-ejenti (MEMORY.md)',
      userFile: 'Iphrofayili yomsebentisi (USER.md)',
      bytes: size => size,
      empty: 'Kungenalutho',
      resetMemory: 'Setha kabusha imemori',
      resetUser: 'Setha kabusha iphrofayili',
      resetAll: 'Setha kabusha kokubili',
      resetConfirm: target => `Susa ${target}? Lokhu ngeke kubuyiselwe.`,
      resetDone: files => `Kususiwe ${files}.`,
      resetFailed: 'Kwehlulekile ukusetha kabusha imemori',
      actionStarted: name => `${name} kuqalile — ilogi iyalandelwa...`,
      actionFailed: name => `${name} kwehlulekile ukuqala`,
      running: 'Kuyasebenta...',
      viewLog: 'Ilogi yetento'
    }
  },
  messaging: {
    search: 'Sesha ekuthumeleni imilayezo...',
    loading: 'Kulayishwa emapulatifomu ekuthumela imilayezo...',
    loadFailed: 'Emapulatifomu ekuthumela imilayezo ahlulekile kulayisha',
    states: {
      connected: 'Kuxhunyiwe',
      connecting: 'Kuxhumana',
      disabled: 'Kuvinjiwe',
      fatal: 'Iphutha',
      gateway_stopped: 'Isango lemiyalezo limisiwe',
      not_configured: 'Kudinga ukusetwa',
      pending_restart: 'Kudinga ukuqalisa kabusha',
      retrying: 'Kuzanywa kabusha',
      startup_failed: 'Ukuqalisa kwehlulekile'
    },
    unknown: 'Akukaziwa',
    hintPendingRestart: 'Qalisa kabusha isango lisuka kubha yesimo ukuze lolu shintsho lusebente.',
    hintGatewayStopped: 'Qalisa isango lisuka kubha yesimo ukuze uxhumane.',
    credentialsSet: 'Imininingwane yokungena isetwe',
    needsSetup: 'Kudinga ukusetwa',
    gatewayStopped: 'Isango lemiyalezo limisiwe',
    getCredentials: 'Thola imininingwane yakho yokungena',
    openSetupGuide: 'Vula umhlahlandlela wokusetwa',
    required: 'Kudingekile',
    recommended: 'Kunconywa',
    advanced: count => `Kuthuthukile (${count})`,
    noTokenNeeded:
      'Leli pulatifomu alidingi ithokheni lapha. Sebenzisa umhlahlandlela wokusetwa ongenhla, bese uyivula ngezansi.',
    enabled: 'Kuvuliwe',
    disabled: 'Kuvinjiwe',
    unsavedChanges: 'Izinguquko ezingagciniwe',
    saving: 'Iyagcina...',
    saveChanges: 'Gcina izinguquko',
    saved: 'Kugciniwe',
    replaceValue: 'Shintsha inani lamanje',
    openDocs: 'Vula imibhalo',
    clearField: key => `Sula ${key}`,
    enableAria: name => `Nika emandla ${name}`,
    disableAria: name => `Susa emandla ${name}`,
    platformEnabled: name => `${name} kunikwe emandla`,
    platformDisabled: name => `${name} kususwe emandla`,
    restartToApply: 'Lolu shintsho lusebenta ngemva kokuqalisa kabusha isango.',
    setupSaved: name => `${name} kuhlelwa kugciniwe`,
    restartToReconnect: 'Imininingwane emisha yokungena isebenta ngemva kokuqalisa kabusha isango.',
    keyCleared: key => `${key} kucishwe`,
    setupUpdated: name => `${name} kuhlelwa kubuyeketiwe.`,
    failedUpdate: name => `Kwehlulekile kubuyeketa ${name}`,
    failedSave: name => `Kwehlulekile kugcina ${name}`,
    failedClear: key => `Kwehlulekile kucisha ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Ithokheni yebhothi',
        help: 'Dala ibhothi nge-@BotFather, bese unamathisela ithokheni ekunika yona.',
        placeholder: 'Namathisela ithokheni yebhothi ye-Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Telegram avunyelwe',
        help: 'Kunconywa. Ama-ID ezinombolo ahlukaniswe ngekoma asuka ku-@userinfobot. Ngaphandle kwalokhu, noma ngubani angathumela umlayezo oqondile ebhothini yakho.'
      },
      TELEGRAM_PROXY: {
        label: 'I-URL ye-proxy',
        help: 'Idingeka kuphela kumanethiwekhi lapho i-Telegram ivinjiwe khona.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Ithokheni yebhothi',
        help: 'Dala uhlelo ku-Discord Developer Portal, engeza ibhothi, bese unamathisela ithokheni yayo.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Discord avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Discord ahlukaniswe ngekoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Sitayela sekuphendvula',
        help: 'kucala, konke, noma kuvaliwe.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Vumela bonkhe basebentisi be-Discord',
        help: 'Kuthuthukiswa kuphela. Nase kuli liciniso, noma ngubani angabhalela ibhoti nge-DM ngaphandle kohlu lwabavunyelwe.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'I-ID yesiteshi lekhaya',
        help: 'Isiteshi lapho ibhoti ithumela khona imilayeto leqalayo (umphumela we-cron, tikhumbuto).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Ligama lesiteshi sasekhaya',
        help: 'Ligama leliboniswako lesiteshi sasekhaya kumarekhodi nakumphumela wesimo.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Vumela bonkhe basebenzisi be-iMessage',
        help: 'Nangabe kuliqiniso, yeqa uhlu lwabavunyelwe lwe-BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Vumela bonkhe basebenzisi be-Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Isiteshi sasekhaya'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Vumela bonkhe basebenzisi be-QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Isiteshi sasekhaya se-QQ',
        help: 'Isiteshi noma iqembu lokujwayelekile lekuthumela nge-cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Ligama lesiteshi sasekhaya se-QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Ithokheni yebhothi ye-Slack',
        help: 'Sebenzisa ithokheni yebhothi ku-OAuth & Imvume ngemuva kwekufaka uhlelo lwakho lwe-Slack.',
        placeholder: 'Nametela ithokheni ye-bot ye-Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Ithokheni ye-app ye-Slack',
        help: 'Sebenzisa ithokheni yezinga le-app ledzingekile ku-Socket Mode.',
        placeholder: 'Nametela ithokheni ye-app ye-Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi be-Slack avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Slack ahlukaniswe ngekoma.'
      },
      MATTERMOST_URL: {
        label: 'I-URL yeseva',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Ithokheni ye-bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ama-ID abasebenzisi avunyelwe',
        help: 'Kunconywa. Ama-ID abasebenzisi be-Mattermost ahlukaniswe ngekoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'I-URL yeseva yasekhaya',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Ithokheni yekufinyelela'
      },
      MATRIX_USER_ID: {
        label: 'ID yomsebentisi we-bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Ama-ID abasebentisi be-Matrix avunyelwe',
        help: 'Kunconywa. Ama-ID abasebentisi ahlukaniswe ngekoma ngefomethi ye-@user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL yebhuliji ye-Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL yebhuliji lelisebenzako ye-signal-cli REST.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Inombolo yefoni',
        help: 'Inombolo ebhaliswe nebhuliji yakho ye-signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Basebentisi be-Signal abavunyelwe',
        help: 'Kunyeleliswa. Izihlaziyo ze-Signal lezehlukene ngemakhoma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vula i-WhatsApp bridge',
        help: 'Setwa ngendlela yezitayela ngethogli lekuhla. Shiya njalo ngaphandle kwaleso sikhathi lapho uti uliyidinga khona.'
      },
      WHATSAPP_MODE: {
        label: 'Imode ye-Bridge'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Basebenti be-WhatsApp labavumelekile',
        help: 'Kunyeleliswa. Tinombolo teluphansi nobe i-WhatsApp IDs lezehlukene ngemakhoma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Funa ama-webhooks...',
    loading: 'Kulayishwa ama-webhooks...',
    loadFailed: 'Kuhlelele kulayisha ama-webhooks',
    subscriptions: (count: number) => `Kubhaliswe (${count})`,
    hint: 'Kushintsha kwekubhalisa kuhlaziywa masinyane lapho emukeli asebenta. Kubhaliswe lokuvaliwe kuyenqaba emicimbi leyeza.',
    empty: 'Akukho kubhaliswe kwe-webhook kute kuva manje.',
    disabledTitle: 'Emukeli we-webhook uvaliswe',
    disabledBody:
      'Ama-webhooks ayinkundla yabo yegateway. Vula lapha kute emukele emicimbi ye-HTTP; imishanelo yencazelo idingeka kuphela lapho kubhaliswe kuhambisa kuya ku-Telegram, Discord, Slack, nobe kushanelo lokunye.',
    enable: 'Vula ama-webhooks',
    enabling: 'Kuvulwa...',
    enabled: (name: string) => `Kuvuliwe: "${name}"`,
    disabled: (name: string) => `Kucishiwe: "${name}"`,
    enableRow: 'Vula',
    disableRow: 'Vala',
    delete: 'Susa',
    deleting: 'Kususwa...',
    deleted: 'I-webhook isuswe',
    deleteTitle: 'Susa i-webhook',
    deleteDescPrefix: 'Loku kutawususa phakade ',
    deleteDescSuffix: '. Loku akukwati kukhutshelwa emuva.',
    deleteFailed: (name: string) => `Kuhlelele kususa "${name}"`,
    toggleFailed: (name: string) => `Kuhlelele kuvuselela "${name}"`,
    newSubscription: 'Kubhaliswe lokusha',
    restarting: 'Gateway iyaphindzeka...',
    restartNeeded: 'Ama-webhooks avuliwe, kodvwa i-gateway isadinga kuphindzeka ngaphambi kwekutsi emukeli asebente.',
    restartGateway: 'Phindzeka i-gateway',
    restartingGateway: 'Kuyaphindzeka...',
    restartFailed: (detail: string) => `Kuphindzeka kwe-gateway kuhlelele${detail}`,
    enabledRestarting: 'Ama-webhooks avuliwe; gateway iyaphindzeka...',
    all: '(konkhe)',
    deliverOnly: 'hambisa kuphela',
    createdTitle: 'Kubhaliswe kwakhiwe',
    createdSecretHint: 'Kopha imfihlo manje — ibonakala kanye kuphela.',
    webhookUrl: 'I-URL ye-Webhook',
    secretOnce: 'Imfihlo (ibonakala kanye)',
    done: 'Kuphelile',
    fieldName: 'Ligama',
    fieldNamePlaceholder: 'sib. github-push',
    fieldDescription: 'Incazelo',
    fieldDescriptionPlaceholder: 'Lokhu le-webhook lentako (akubaleki)',
    fieldEvents: 'Emicimbi',
    fieldEventsPlaceholder: 'lezehlukene ngemakhoma, shiya kute kube konkhe',
    fieldSkills: 'Emakhono',
    fieldSkillsPlaceholder: 'emagama e-skill lezehlukene ngemakhoma (akubaleki)',
    fieldDeliver: 'Hambisa kuya ku-',
    fieldDeliverOnly: 'Hambisa i-payload kuphela',
    fieldPrompt: 'Umyalo',
    fieldPromptPlaceholder: 'Tiyalo telijenti lapho le-webhook isebenta (akubaleki)',
    nameRequired: 'Ligama lidingeka',
    create: 'Yaka',
    creating: 'Kuyakhiwa...',
    created: 'Yakhiwe',
    createFailed: (detail: string) => `Kuhlelele kuyaka: ${detail}`,
    copy: 'Kopa',
    deliverOptions: {
      log: 'I-Log',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyili',
      github_comment: 'Kucinisela kwe-GitHub'
    }
  },
  profiles: {
    close: 'Vala ama-profiles',
    nameHint: 'Tinhlamvu letincane, tinombolo, imiphiko, netinkhomba. Kumele icale ngenhlamvu nobe inombolo.',
    title: 'Amaphrofayili',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Funa ama-profiles...',
    loading: 'Kulayishwa ama-profiles...',
    newProfile: 'Iphrofayili lensha',
    allProfiles: 'Onkhe amaphrofayili',
    showAllProfiles: 'Khombisa onkhe amaphrofayili',
    switchToProfile: name => `Shintsha uye ku ${name}`,
    manageProfiles: 'Phatha amaphrofayili…',
    actionsFor: name => `Tento te-${name}`,
    color: 'Umbala…',
    colorFor: name => `Umbala wa ${name}`,
    setColor: color => `Beka umbala ${color}`,
    autoColor: 'Othomathikhi',
    noProfiles: 'Akukho amaphrofayili okwamanje.',
    selectPrompt: 'Khetsa iphrofayili kute ubone imininingwane yayo.',
    refresh: 'Vuselela emaphrofayili',
    refreshing: 'Kuvuselela emaphrofayili',
    default: 'okujwayelekile',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'imvelo',
    defaultBadge: 'Okujwayelekile',
    rename: 'Qamba kabusha',
    renameMenu: 'Shintsha ligama…',
    editSoul: 'Hlela SOUL.md…',
    copySetup: 'Kopisha seta',
    copying: 'Kopisha...',
    modelLabel: 'Imodeli',
    skillsLabel: 'Amakhono',
    notSet: 'Akukasetwa',
    soulDesc: 'Imiyalelo yesistimu neyobuntu lefakwe kule profayili.',
    soulOptional: 'ngokuzikhethela',
    soulPlaceholder: mode => `Iphrompthi yesistimu / isimo saleli phrofayili.
Shiya kungenalutho ukuze ugcine ${mode} okujwayelekile.`,
    soulPlaceholderCloned: 'kukopishiwe',
    soulPlaceholderEmpty: 'kungenalutho',
    unsavedChanges: 'Tingucuko letingakagcinwa',
    loadingSoul: 'Kulayisha SOUL.md...',
    emptySoul: 'SOUL.md ayinalutho — cala kubhala buntu...',
    saving: 'Kugcina...',
    saveSoul: 'Gcina SOUL.md',
    deleteTitle: 'Susa iprofayili?',
    deleteDescPrefix: 'Loku kuzosusa',
    deleteDescMid: 'futhi kususe',
    deleteDescSuffix: 'idayirekhithori. Loku ngeke kuhlehliswe.',
    deleting: 'Kususa...',
    createDesc: 'Amaprofayili ayizindawo letihlukene te-OpenAmer: ikhonsifigi, emakhono, ne-SOUL.md lehlukene.',
    nameLabel: 'Ligama',
    cloneFrom: 'Kopisha kusuka',
    cloneFromNone: 'Lutfo (kungenalutho)',
    cloneFromDesc: 'Kopisha ikhonsifigi, emakhono, ne-SOUL.md kusuka kuprofayili lomthombo lokhetfiwe.',
    cloneFromDefault: 'Kopisha kusuka kulokujwayelekile',
    cloneFromDefaultDesc: 'Kopisha ikhonsifigi, emakhono, ne-SOUL.md kusuka kuprofayili yakho lejwayelekile.',
    invalidName: hint => `Ligama alilungile. ${hint}`,
    nameRequired: 'Ligama liyadingeka.',
    creating: 'Kudala...',
    createAction: 'Dala iprofayili',
    renameTitle: 'Shintsha ligama leprofayili',
    renameDescPrefix: 'Kushintsha ligama kuhlela idayirekhithori yeprofayili nanoma yimiphi tiskripiti tekusonga ku',
    renameDescSuffix: '.',
    newNameLabel: 'Ligama lelisha',
    renaming: 'Kushintsha ligama...',
    created: 'Iprofayili idaliwe',
    renamed: 'Iprofayili ishintshiwe ligama',
    deleted: 'Iprofayili isusiwe',
    setupCopied: 'Umyalelo weseta ukopishiwe',
    soulSaved: 'SOUL.md kugciniwe',
    failedLoad: 'Kwehlulekile ukulayisha emaphrofayili',
    failedDelete: 'Kwehlulekile kususa iphrofayili',
    failedCopy: 'Kwehlulekile kukopisha umyalo wokuhlela',
    failedLoadSoul: 'Kwehlulekile kulayisha SOUL.md',
    failedSaveSoul: 'Kwehlulekile kugcina SOUL.md',
    failedCreate: 'Kwehlulekile kwakha iphrofayili',
    failedRename: 'Kwehlulekile kuqamba kabusha iphrofayili'
  },
  cron: {
    close: 'Vala cron',
    title: 'Imisebenti lehleliwe',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Sesha imisebenti ye-cron...',
    loading: 'Kulayisha imisebenti ye-cron...',
    states: {
      enabled: 'Kuvunyelwe',
      scheduled: 'Kuhleliwe',
      running: 'Kuyasebenta',
      paused: 'Kumisiwe',
      disabled: 'Kucishiwe',
      error: 'Iphutha',
      completed: 'Kuqediwe'
    },
    deliveryLabels: {
      local: 'Le desikithophu',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'I-imeyili'
    },
    scheduleLabels: {
      daily: 'Nsuku zonkhe',
      weekdays: 'Tinsuku temsebenti',
      weekly: 'Ngeviki',
      monthly: 'Ngenyanga',
      hourly: 'Ngehora',
      'every-15-minutes': 'Njalo ngemizuzu le-15',
      custom: 'Ngokwezifiso'
    },
    scheduleHints: {
      daily: 'Ngalanga ngayinye ngo-9:00 ekuseni',
      weekdays: 'Kusukela ngoMsombuluko kuya ngoLwesihlanu ngo-9:00 ekuseni',
      weekly: 'Njalo ngoMsombuluko ngo-9:00 ekuseni',
      monthly: 'Lusuku lwekucala lwanyanga ngayinye ngo-9:00 ekuseni',
      hourly: 'Ekucaleni kwehora ngalinye',
      'every-15-minutes': 'Njalo ngemizuzu le-15',
      custom: 'I-sintaksi ye-Cron noma ulwimi lwemvelo'
    },
    days: {
      '0': 'liSontfo',
      '1': 'uMsombuluko',
      '2': 'uLwesibili',
      '3': 'uLwesithathu',
      '4': 'uLwesine',
      '5': 'uLwesihlanu',
      '6': 'uMgcibelo',
      '7': 'liSontfo'
    },
    dayFallback: value => `lusuku ${value}`,
    everyDayAt: time => `Onkhe malanga ngo-${time}`,
    weekdaysAt: time => `Ngezinsuku zeviki ngo-${time}`,
    everyDayOfWeekAt: (day, time) => `Konyenti ${day} ku ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Nyanga yonke ngelilanga ${dayOfMonth} ku ${time}`,
    topOfHour: 'Ekucaleni kwelishawu lolinye lolinye',
    everyHourAt: minute => `Lishawu lolinye lolinye ku :${minute}`,
    newCron: 'Cron leyintsha',
    emptyDescNew:
      'Hlela prompt kutsi isebente ngelulwimi lwe-cron. OpenAmer itawuyisebentisa bese ihambisa imiphumela lapho ukhetsile.',
    emptyDescSearch: 'Zama kufuna ngetifingqo letibanzi kakhulu.',
    emptyTitleNew: 'Akukho emisebenti lehlelwele kute',
    emptyTitleSearch: 'Akukho lokufanako',
    last: 'Lokugcina:',
    next: 'Lokulandzela:',
    noRuns: 'Akukho lokusebentile kute',
    manage: 'Phata',
    showRuns: 'Khombisa lokusebentile',
    hideRuns: 'Fihla lokusebentile',
    runHistory: 'Umlando wekusebentisa',
    actionsFor: title => `Tinyatselo ta ${title}`,
    actionsTitle: 'Tinyatselo temisebenti ye-cron',
    resume: 'Qhubeka ne-cron',
    pause: 'Yimisa i-cron',
    resumeTitle: 'Qhubeka',
    pauseTitle: 'Misa',
    triggerNow: 'Sebentisa nyalo',
    edit: 'Lungisa i-cron',
    deleteTitle: 'Sula umsebenti we-cron?',
    deleteDescPrefix: 'Loku kutawususa ',
    deleteDescSuffix: ' uphakade. Itawuyimisa nyalo.',
    deleting: 'Kusulwa...',
    resumed: 'I-cron isiqhubeka',
    paused: 'I-cron imiswe',
    triggered: 'I-cron isebentiswe',
    deleted: 'I-cron isulwe',
    created: 'I-cron isidaliwe',
    updated: 'I-cron isilungiswe',
    failedLoad: 'Kuhleleke kuhlala i-cron',
    failedUpdate: 'Kuhleleke kulungiswa umsebenti we-cron',
    failedTrigger: 'Kuhleleke kusebentiswa umsebenti we-cron',
    failedDelete: 'Kuhleleke kusulwa kwumsebenti we-cron',
    failedSave: 'Kuhleleke kugcinwa kwumsebenti we-cron',
    editTitle: 'Lungisa umsebenti we-cron',
    createTitle: 'Umsebenti we-cron lomusha',
    editDesc:
      'Lungisa lihlelo, prompt, nobe lapho kuhambiswa khona. Lutfo lolushintshile lutawusebenta ekugijimeni lokulandzela.',
    createDesc:
      'Hlela prompt kutsi isebente ngokuzimela. Sebentisa indlela ye-cron nobe emagama lafulu njenge "every 15 minutes".',
    nameLabel: 'Libito',
    namePlaceholder: 'Umbiko wasekuseni',
    promptLabel: 'Iphrompthi',
    promptPlaceholder: 'Fingca tincwadzi tami ta-Slack letingakafundvwa bese ungithumelela top 5 nge-email...',
    frequencyLabel: 'Kuphindzelelwa',
    deliverLabel: 'Hambisa ku',
    deliverNeedsHomeChannel: 'seta i-home channel kuqala',
    modelLabel: 'Imodeli',
    modelDefault: 'Okujwayelekile (imodeli yomhlaba)',
    customScheduleLabel: 'Lihlelo lekuhlela',
    customPlaceholder: '0 9 * * * nobe malanga ekusebenteni ngelishawu lalesishiyagalolunye ekuseni',
    customHint: 'Indlela ye-cron, nobe emagama njenge "every hour" nobe "weekdays at 9am".',
    optional: 'Kukhetsheka',
    promptRequired: 'Prompt idzingeka.',
    promptScheduleRequired: 'Prompt nelihlelo kudzingeka.',
    scheduleRequired: 'Lihlelo lidzingeka.',
    scriptOnlyEditHint: 'Umsebenti wescript kuphela (akukho AI prompt). Job id:',
    saveChanges: 'Gcina lushintsho',
    createAction: 'Dala i-cron',
    tabs: {
      jobs: 'Imisebenzi',
      blueprints: 'Ibluprint'
    },
    blueprints: {
      tab: 'Imigqa',
      startFrom: 'Qala kusuka',
      custom: 'Kwezokwenza',
      subtitle: 'Imisebenzi yokusebenza eyenziwe kusengaphambili',
      dialogDesc: 'Faka imininingwane bese uyihlela.',
      scheduleIt: 'Hlela',
      scheduling: 'Kuhleka...',
      scheduled: 'Luhluhlwane luhlekiwe',
      loading: 'Kukufaka tuhluhlwane...',
      failedLoad: 'Kungakufaki tuhluhlwane',
      emptyTitle: 'Akukhona tuhluhlwane loluya',
      emptyDesc: 'Akukhona tuhluhlwane zezokusebenza ngani lapha kweli backend.'
    },
    runOk: 'Kulungile',
    runFailed: 'Kwehlulekile'
  },
  artifacts: {
    search: 'Hlola iartefacts...',
    refresh: 'Phenduka iartefacts',
    refreshing: 'Kuphenduka iartefacts',
    indexing: 'Kukhala kweziartefacts zesesi ezimiselwe',
    tabAll: 'Bonke',
    tabImages: 'Timiji',
    tabFiles: 'Tifayile',
    tabLinks: 'Tilink',
    noArtifactsTitle: 'Akukhona iartefacts labufikanga',
    noArtifactsDesc: 'Timiji ne-emaphandla yefayile yaluhlolwa ziya kuya lapha njengalokho sesi sisebenzisa.',
    failedLoad: 'Iartefacts bangakufaki',
    openFailed: 'Ukuvula lukhatsatse',
    itemsImage: 'timiji',
    itemsLink: 'tilink',
    itemsFile: 'tifayile',
    itemsGeneric: 'tintfo',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} kwa ${total}`,
    goToPage: (itemLabel, page) => `Hamba ku-${itemLabel} ikhasi le-${page}`,
    colTitleLink: 'Ligama lelilink',
    colTitleFile: 'Ligama',
    colTitleDefault: 'Ligama / ligama',
    colLocationLink: 'URL',
    colLocationFile: 'Indlela',
    colLocationDefault: 'Indawo',
    colSession: 'Isesi',
    kindImage: 'limiji',
    kindFile: 'lifayile',
    kindLink: 'lilink',
    chat: 'Ceba',
    copyUrl: 'Kopiya URL',
    copyPath: 'Kopiya indlela'
  },
  sidebar: {
    nav: {
      'new-session': 'Isesi entsha',
      skills: 'Tinhlangano',
      messaging: 'Kukutuma imibuzo',
      artifacts: 'Iartefacts'
    },
    searchAria: 'Qonda seshini',
    searchPlaceholder: 'Qonda seshini…',
    clearSearch: 'Hlanta lokuqonda',
    noMatch: query => `Akunawo amaqoqo ahambisana ne-${query}.`,
    results: 'Imiphumela',
    pinned: 'Tepinsitwe',
    sessions: 'Seshini',
    cronJobs: 'Temsebenti le-Cron',
    groupAriaGrouped: 'Bona seshini njengelisti eyodwa',
    groupAriaUngrouped: 'Gquma seshini ngumphakati lokusebenza',
    showProjects: 'Bona tiProjekthi',
    showSessions: 'Bona seshini',
    groupTitleGrouped: 'Hlanta kungqumi seshini',
    groupTitleUngrouped: 'Gquma ngumphakati lokusebenza',
    allPinned: 'Lonke lapha letepinsitwe. Susa ipinsiti lechat kuze kube lona emahhla.',
    shiftClickHint: 'Shift-click ichathi kuze lipinsitwe',
    noWorkspace: 'Akukhuni umphakati lokusebenza',
    noProject: 'Akukhuni iprojekthi',
    projectEmpty: 'Akunakho seshini manje',
    noSessions: 'Akunakho seshini manje',
    projects: {
      sectionLabel: 'Tiprojekthi',
      newButton: 'Projekthi entsha',
      createTitle: 'Projekthi entsha',
      createDesc: 'Ligama umphakati lokusebenza ufakwe folda fungi noma kune.',
      renameTitle: 'Ligama lesiphelele iprojekthi',
      addFolderTitle: 'Faka folda',
      namePlaceholder: 'njenge Skunkworks',
      foldersLabel: 'Tifolda',
      ideaLabel: 'Litfumo',
      ideaPlaceholder: 'Liprojekthi ligaba ngani? (savetiwe ku IDEA.md)',
      ideaGenerate: 'Genele litfumo',
      ideaGenerating: 'Kugenele…',
      ideaShuffle: 'Hlobisa timplate',
      noFolders: 'Akukhoni tifolda letifakwa.',
      addFolder: 'Faka folda',
      primaryBadge: 'Muphi',
      removeFolder: 'Susa',
      create: 'Genele',
      menu: 'Temsebenti tiProjekthi',
      menuRename: 'Ligama lesiphelele',
      menuAppearance: 'Lokubonakala',
      noColor: 'Akukho mbala',
      menuAddFolder: 'Engeza ifolda',
      menuSetActive: 'Setha kusebenta',
      menuDelete: 'Cisha',
      reveal: 'Veza efoldeni',
      copyPath: 'Kopa indlela',
      removeFromSidebar: 'Fihla kubha yaseceleni',
      createFailed: 'Akukhonakalanga kwakha iphrojekthi',
      staleBackend:
        'Buyekeza i-backend ye-OpenAmer kute wakhe iphrojekthi — i-backend yakho indzala kune le-app yedeskithophu (Tilungiselelo → Tibuyekezo → I-backend).',
      deleteConfirm:
        'Loku kususa iphrojekthi lesindzisiwe ku-OpenAmer. Amafayela, ama-repo e-git, nama-worktree ahlala angashintshiwe.',
      startWork: 'I-worktree lensha',
      newWorktreeTitle: 'I-worktree lensha',
      newWorktreeDesc: 'Nika igama legatsi lalesihlahla somsebenzi.',
      branchPlaceholder: 'isb. isici-sami',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Phendla emagatsi…',
      baseBranchNone: 'Akukho magatsi atfolakele',
      startWorkFailed: 'Akukhonakalanga kwakha isihlahla somsebenzi',
      convertBranch: 'Guqula igatsi…',
      convertBranchTitle: 'Guqula igatsi',
      convertBranchDesc: 'Vula emagatsi lakhishiwe, noma wakhe isihlahla somsebenzi segatsi lelikhululekile.',
      convertBranchPlaceholder: 'Phendla emagatsi…',
      convertBranchInstead: 'Guqula igatsi lelikhona',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'shintsha ikhaya',
      branchCreateWorktree: 'i-worktree entsha',
      branchesLoading: 'Kulayishwa amagatsha…',
      noBranches: 'Akukho magatsha atfolakele',
      removeWorktree: 'Susa i-worktree',
      removeWorktreeFailed: 'Akukwazekanga kususa i-worktree (tintfo letingakagcinwa?)',
      removeWorktreeConfirm:
        'Yisuse ku-git (kucisha ifolda ye-worktree; igatsha lihlala), noma fihla nje umgca ku-bha yaseceleni bese ushiya i-worktree kudiski.',
      removeWorktreeDirty:
        'Le-worktree inetintfo letingakagcinwa. Yisuse ngenkani (kulahla leto tintfo), noma fihla nje umgca bese uyigcina kudiski.',
      forceRemove: 'Susa ngenkani',
      enter: label => `Vula ${label}`,
      reorder: label => `Hlela kabusha ${label}`,
      toggle: label => `Shintsha ${label} amaseshini`,
      back: 'Tonkhe tiphrojekthi'
    },
    newSessionIn: label => `Iseshini entsha ku-${label}`,
    showMoreIn: (count, label) => `Khombisa ${count} okwengeziwe ku-${label}`,
    loading: 'Kuyalayisha…',
    loadMore: 'Layisha okwengeziwe',
    loadCount: step => `Layisha ${step} okwengeziwe`,
    row: {
      pin: 'Phina',
      unpin: 'Khipha iphini',
      copyId: 'Kopa i-ID',
      export: 'Khipha',
      branchFrom: 'Igatsha',
      rename: 'Qamba kabusha',
      archive: 'Gcina',
      newWindow: 'Iwindi lelisha',
      hideTabBar: 'Fihla ibha yamathebhu',
      openInNewTab: 'Vula kuthebhu lelisha',
      openInSplit: 'Vula ngokuhlukanisa',
      copyIdFailed: 'Akukhonanga kukopisha i-ID yeseshini',
      actionsFor: title => `Tento te-${title}`,
      sessionActions: 'Tento teseshini',
      sessionRunning: 'Iseshini iyasebenta',
      needsInput: 'Idinga okufakwayo kwakho',
      waitingForAnswer: 'Ilindele imphendvulo yakho',
      finishedUnread: 'Kuphelile — akukafundvwa',
      backgroundRunning: 'Umsebenzi wangemuva uyasebenta',
      handoffOrigin: platform => `Kudluliselwe kusuka ku-${platform}`,
      ownedByProfile: profile => `Iphrofayela: ${profile}`,
      renamed: 'Kushintjwe libito',
      renameFailed: 'Kwehlulekile kushintja libito',
      renameTitle: 'Shintja libito leseshini',
      renameDesc: 'Nika le ngcoco sihloko lesikhumbulekako. Shiya kungenalutho kute usule.',
      untitledPlaceholder: 'Iseshini engenasihloko',
      untitledChat: id => `Ingcoco ${id}`,
      ageNow: 'nyalo',
      ageDay: 'l',
      ageHour: 'lihora',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Ekuqaleni kwalamuhla',
      yesterday: 'Izolo',
      thisWeek: 'Ekuqaleni kwaleliviki',
      lastWeek: 'Liviki leliphelile',
      thisMonth: 'Ekuqaleni kwalenyanga'
    }
  },
  composer: {
    message: 'Umlayezo',
    wakingProfile: profile => `Kuvuka ${profile}…`,
    placeholderStarting: 'Kucala OpenAmer...',
    placeholderReconnecting: 'Kuxhumanisa kabusha ne-OpenAmer…',
    placeholderFollowUp: 'Thumela lokulandzelako',
    newSessionPlaceholders: [
      'Sakha ini?',
      'Nika OpenAmer umsebenzi',
      'Ucabangani?',
      'Chaza lokho lokudzingako',
      'Sibhekane nani?',
      'Buza noma yini',
      'Qala ngomgomo'
    ],
    followUpPlaceholders: [
      'Thumela umlayeto wokulandzela',
      'Engeza umxholo lowengeziwe',
      'Lungisa sicelo',
      'Yini elandzelako?',
      'Chubeka',
      'Yicindzetela phambili',
      'Lungisa noma chubeka'
    ],
    startVoice: 'Cala ingcoco yelivi',
    queueMessage: 'Hlela umlayezo',
    steer: 'Condza umsebenzi lomanje',
    stop: 'Misa',
    send: 'Thumela',
    speaking: 'Uyakhuluma',
    transcribing: 'Kulotshwa',
    thinking: 'Uyacabanga',
    muted: 'Kuthulisiwe',
    listening: 'Uyalalela',
    muteMic: 'Thulisa imakrofoni',
    unmuteMic: 'Vula imakrofoni',
    stopListening: 'Misa kulalela bese uthumela',
    stopShort: 'Misa',
    endConversation: 'Phetsa ingcoco yelivi',
    endShort: 'Phetsa',
    stopDictation: 'Misa kubhala ngelivi',
    transcribingDictation: 'Kulotshwa umbhalo wekhulumo',
    voiceDictation: 'Ukubhala ngekhulumo',
    speakReplies: 'Funda timphendvulo ngelizwi',
    stopSpeakingReplies: 'Yeka kufunda timphendvulo ngelizwi',
    lookupLoading: 'Kubhekwa…',
    lookupNoMatches: 'Akukho lokuhambisanako.',
    lookupTry: 'Zama',
    lookupOr: 'noma',
    commonCommands: 'Imiyalo evamile',
    hotkeys: 'Amakhii asheshayo',
    helpFooter: 'ivula iphaneli lephelele · i-backspace iyayivala',
    commandDescs: {
      '/help': 'luhlu loluphelele lwemiyalo + amakhii asheshayo',
      '/clear': 'cala iseshini lensha',
      '/resume': 'qhubeka neseshini yangaphambilini',
      '/details': 'lawula izinga lemininingwane yombhalo',
      '/copy': 'kopisha lokukhetsiwe noma umlayeto wekugcina womsiti',
      '/quit': 'phuma ku-OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'bhekisela kumafayela, kumafolda, kuma-URL, ku-git',
      'composer.slash': 'iphalethi yemiyalo ye-slash',
      'composer.help': 'lolu lusito lusheshayo (delete ukuze uluvale)',
      'composer.sendNewline': 'tfumela · Shift+Enter umugca lomusha',
      'composer.sendQueued': 'tfumela lokulandelako lokusemgceni',
      'keybinds.openPanel': 'tonkhe tifinyetelo tekhibhodi',
      'composer.cancel': 'vala i-popover · khansela kugijima',
      'composer.history': 'jikisa i-popover / umlando'
    },
    attachUrlTitle: 'Namathisela i-URL',
    attachUrlDesc: 'OpenAmer itakulanda likhasi bese ilifaka njengomongo walesi sikhatsi.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Faka i-URL lephelele, isb. ',
    attach: 'Tiyabisa',
    queued: count => `${count} Kulindzile`,
    queuedPaused: count => `${count} Kulindzile — kumisiwe`,
    attachmentOnly: 'Lichaba letiyabiswa nje',
    emptyTurn: 'Lichaba lileli',
    attachments: count => `${count} isinamathiselo${count === 1 ? '' : 's'}`,
    editingInComposer: 'Kuhlola emcwaningweni',
    editingQueuedInComposer: 'Kuhlola lichaba leli-queue emcwaningweni',
    queueEdit: 'Hlola',
    queueSendNext: 'Sokudla',
    queueSend: 'Tumela',
    queueDelete: 'Bucka',
    queueResume: 'Buyisa',
    queueResumeTip: 'Kuphekisiwe ng Pheka — buyisa kutumela lichaba leli-queue',
    queueStuckTitle: 'Lumelo leli-queue lutsumiwi',
    queueStuckBody: 'Lichaba leli-queue lilahlekelanga kutumela. Libona kuyo equeue — cina kutumela ngisho.',
    previewUnavailable: 'Kuvuka akuseki',
    previewLabel: label => `Kubuka ${label}`,
    couldNotPreview: label => `Akukwati kubuka ${label}`,
    removeAttachment: label => `Susa ${label}`,
    dictating: 'Kutekela',
    preparingAudio: 'Kuhlola audio',
    speakingResponse: 'Kukhuluma impendulo',
    readingAloud: 'Kufunda ngulwimi',
    themeSuggestions: 'Tinhlobo letifaka le-desktop',
    noMatchingThemes: 'Akutsi tifaka letifanana.',
    themeTryPre: 'Cina',
    themeTryPost: '.',
    attachLabel: 'Tiyabisa',
    files: 'Tifayili…',
    folder: 'Foloda…',
    images: 'Tifanekiso…',
    pasteImage: 'Tengisa tifanekiso',
    url: 'URL…',
    promptSnippets: 'Tinsimu letiprompt…',
    tipPre: 'Tips: bhala',
    tipPost: 'kuqondisa tifayili ngendlela leyakhiwe.',
    snippetsTitle: 'Tinsimu letiprompt',
    snippetsDesc: 'Khetha siprompt lesikhuphi tsetse emcwaningweni.',
    dropFiles: 'Tsetse tifayili kutiyabisa',
    dropSession: 'Tsetse kuya kuhlangana leli-chat',
    snippets: {
      codeReview: {
        label: 'Hlola khodi',
        description: 'Hlola shukela lesikhona, tifakazi letihlekelile, tifakazi letifika, ne-test letingakufiki.',
        text: 'Ngicela hlola lesi kuya kwetifundo, tifakazi letihlekelile, ne-test letingakufiki.'
      },
      implementationPlan: {
        label: 'Luhlolo lwekuphentsa',
        description: 'Tiya luhlolo lwekhono kuya kucela khodi kuya kube luhlelo lwakhe.',
        text: 'Faka plan encincane yemisebenzi yakucode ngaphambi kokucwaninga.'
      },
      explainThis: {
        label: 'Tisatise lesi',
        description: 'Hlola kungani lesililodze lululungekile, linyake lefile emiphakatsi.',
        text: 'Tisatise kungani lolu lululungekile, tinele emiphakatsi emiphakati.'
      }
    },
    promptLab: {
      title: 'Ilebhu yemikhombiso',
      description: 'Sesha, buka ngetihloko, noma gcina imikhombiso yakho.',
      searchPlaceholder: 'Tfola imikhombiso',
      saved: 'Imikhombiso egciniwe',
      savedEmpty: 'Akukho imikhombiso egciniwe okwamanje',
      topicsTitle: 'Tihloko',
      showLess: 'Khombisa lokuncane',
      showMore: 'Khombisa lokungetulu',
      filterAll: 'Konkhe',
      filterCore: 'OpenAmer',
      filterOwn: 'Yami',
      empty: 'Akukho mkhombiso lohambelanako',
      emptyHint: 'Khetsa lesinye sihloko noma sula lusesho.',
      newPrompt: 'Umkhombiso lomusha',
      newPromptTitle: 'Sihloko',
      newPromptBody: 'Umbhalo wemkhombiso nge [tindawo tekufaka]',
      savePrompt: 'Gcina umkhombiso',
      cancelPrompt: 'Khansela',
      bookmark: 'Beka ibhukhmakhi kumkhombiso',
      unsavePrompt: 'Susa ibhukhmakhi',
      removePrompt: 'Susa umkhombiso',
      suggestedByCore: 'Kucetyiswe ngu-OpenAmer',
      createdByYou: 'Kwakhiwe nguwe',
      insertHint: 'kumkhombiso kuyifaka endzaweni yekubhala',
      topics: {
        analyze: 'Hlatiya',
        ask: 'Buza',
        assist: 'Siza',
        followUp: 'Landzelela',
        code: 'Khodi',
        create: 'Yenza',
        edit: 'Bhali',
        learn: 'Fundla',
        optimize: 'Ngubisa',
        personalize: 'Yenza ngokwedwa',
        prepare: 'Lungiselela',
        troubleshoot: 'Kulungisa izinkinga'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Qhathanisa ukuhlaziya olusiza nge-AI nokuhlaziya olwenziwa ngesandla mayelana [purpose]: amandla, izinto ezifihlakele, nokuthi ukuthi yindlela ephumelela yini.',
          title: 'Qhathanisa AI nokuhlaziya olwenziwa ngesandla'
        },
        'compare-options': {
          body: 'Bhala ubuhle nobubi be-[Option A] ne-[Option B] ye-[project] ngokusebenzisa imigomo emifanayo, bese uyakuphendula ngomhlaka.',
          title: 'Linganisa izinketho A no-B'
        },
        'compare-history': {
          body: 'Qhathanisa ukuthi [projects or approaches] bekasebenza kanjani ngesikhathi se-[time range] bese ukhipha imifundo esisabakhona.',
          title: 'Qhathanisa ukusebenza kwangaphambili'
        },
        'summarize-differences': {
          body: 'Summarize ukwehluleka okukhulu phakathi kwe-[tool 1] ne-[tool 2] ye-[use case] etafuleni: amandla, ikuphi, umzamo, ingozi.',
          title: 'Summarize ukwehluleka kwamathooli'
        },
        'root-cause': {
          body: 'Hlaziya [symptom] uhlukanise isimo esiyisisekelo neziphatho eziseceleni. Wemunye onke yehypotheses, chaza ukuhlola okuzokwenza isibe yebo.',
          title: 'Hlukanise isimo nesizathu'
        },
        'measure-claim': {
          body: 'Isitifikati sami ngu-[claim]. Chaza ukulinganisa okuqondile okuzokwenza sibe siqiniso noma singabiqiniso, bese uyakusebenzisa ubikeze inombolo.',
          title: 'Yenza isitifikati sibe ukulinganisa'
        },
        'clarify-scope': {
          body: 'Ngaphambi kokuthi ufake [task], buza imibuzo emihlanu ezimpendulo zazo ezizoshintsha kakhulu ukwakhi.',
          title: 'Hlaziya ngaphambi kokwakha'
        },
        'challenge-assumptions': {
          body: 'Listela yonke imibango leyo plani yena yenza nge-[area]. Marka leyiyo sekacisiwe neleyiyo ingumagagu.',
          title: 'Bonisa imibango efihlakele'
        },
        'whats-missing': {
          body: 'Yini ekhona lapha ukuze [goal] ithiwe isiphethile? Name izinto eziphothene eminyane, ematshebo, emadokumenti nasekuphatha amaphutha ngamahluko.',
          title: 'Yini esengakhona nje'
        },
        'decision-record': {
          body: 'Bhala incwadi yemibandello emfushane ye-[decision]: isimo, izinketho ezconsidered, isinqumo, imiphumela, nokuthi yini engabe ingakubuyisa.',
          title: 'Bhala incwadi yemibandello'
        },
        'second-opinion': {
          body: 'Yiba umhleli onesakazela ongathembeli ye-[plan or code]. Uphini lapho ungabeka ukuthi uyaphuka khona, nokuthi yini eyindlaka kakhulu engaba ingumlomo?',
          title: 'Thola umboni wesibili'
        },
        'plan-my-day': {
          body: 'Hlelela umsebenzi ovulekile walokhu kuphrojekti ngokomthelela, bese ukhetha izinto ezintathu engingenziwa namuhla, kanye nesizathu sesinye nesinye.',
          title: 'Hlela umsuku wami'
        },
        'summarize-thread': {
          body: 'Finyeza lokhu kuxoxa: imibandello eyenziwe, imibuzo evulekile, nokuthi kuzokwenzeka kanjani ngemva. Ungabi ngaphansi kwamagama angama-150.',
          title: 'Finyeza ingxoxo le'
        },
        'draft-reply': {
          body: 'Bhalisa impendulo ye-[message] ngendlela yami: emfushane, ngqo, ngaphandle kokugxila. Name into esisengisidla kuso.',
          title: 'Bhalisa impendulo'
        },
        checklist: {
          body: 'Guqula [goal] ibe yohlu olulandelanayo lwamazinga ngamunye oneminye yokuhlola, ukuze into ngayoni ibe markiwe isiphethile ngaphandle kempahla.',
          title: 'Guqula lokhu ibe yohlu lwamazinga'
        },
        'meeting-notes': {
          body: 'Guqula lezi zimiso zibe izinto ezisebenzayo ezinomphakathi nesinyathelo esilandelayo, bese ulahla loku okusengakunqunyulwa.',
          title: 'Zimiso zibe izinto ezisebenzayo'
        },
        'resume-work': {
          body: 'Funda isimo samanje salokhu kuphrojekti bese ungitshela ngqo lapho simisile, okuthi kuyini okusecisiwe, nesinyathelo esisodwa esilandelayo.',
          title: 'Qhubeka lapho simisile'
        },
        'find-open-todos': {
          body: 'Sesha lokhu kuphrojekti uthole TODO, FIXME nemindila yekhodi engaphelele, bese uhlelela ngokwezinyathelo zomsango uma zitshiywa.',
          title: 'Thola iziphetho ezivulekile'
        },
        'recap-session': {
          body: 'Bunganisa iseshini lokugcina nge-[topic]: okushintshile emdiskwini, okwakuthi kuphela, nokuthi kuyini okusengakudinga ukuprofwa.',
          title: 'Bunganisa iseshini lokugcina'
        },
        'catch-up-changes': {
          body: 'Ngitshele okushintshile kulokhu kurepo kusukela [date or commit], wahlukanise izinguquko zokuziphatha nemibandello yekhodi nokuhleleka kwefomathi.',
          title: 'Bona tingucuko'
        },
        'restore-context': {
          body: 'Akha kabusha umongo wami we-[task] kusuka ku-repo naku-manothi: kutsi wenzani, kutsi uhlolwa kanjani, nalapho uvame ukuphuka khona.',
          title: 'Buyisela umongo wami'
        },
        'code-review': {
          body: 'Hlola lushintjo lwamanje ngekubuyela emuva, emacala emikhawulo lalahliwe, netivivinyo letingekho. Bika lokutfolakele ngezinga lobucayi, kanye nefayela nelayini.',
          title: 'Hlolo lwekhodi'
        },
        'implementation-plan': {
          body: 'Bhala luhlelo lolufishane lwekufezekisa ngaphambi kwekutusa ikhodi: amafayela, ukuhleleka kwetingucuko, tingoti, nendlela lekucinisekiswa ngayo ligatja ngalinye.',
          title: 'Luhlelo lwekufezekisa'
        },
        'explain-this': {
          body: 'Chaza kutsi lokhu kusebenta kanjani bese ungikhomba emafayela labalulekile: indzawo yekungena, kuhamba kwedatha, nengxenye lengasibonakali.',
          title: 'Chaza le khodi'
        },
        'write-tests': {
          body: 'Bhala tihlolo letiswele kulolushintjo, kufaka ekhatsi leyo lehlulekako ngaphambi kwekutakelwa. Tisebentise bese ukhombisa umphumela.',
          title: 'Bhala tihlolo letiswele'
        },
        'find-bug': {
          body: 'Thola kutsi [symptom] kwenteka ngani. Yakha umbono munye ngesikhatsi, wufakazele noma wubulale ngekulinganisa, bese kube ngikho kuphela lokushintsha ikhodi.',
          title: 'Thola iphutsa'
        },
        'tighten-diff': {
          body: 'Nciphisa lolushintjo kube idiff lenshane lekuxazulula inkinga. Bhala lokungakufaki nekutsi kungani.',
          title: 'Gcina idiff incane'
        },
        'scaffold-feature': {
          body: 'Yakha [feature] kusuka ekucaleni kuya ekugcineni: imodeli yedatha, indzawo yekungena, tihlolo nemadokhumenti. Bhala yonkhe imifayela loyidalako.',
          title: 'Yakha isakhiwo sesici'
        },
        'write-readme': {
          body: 'Bhala i-README yalolu hlelo: kwenta ini, kuyisebentisa njani, kucinisekisa njani kutsi iyasebenta, nemikhawulo leyo yatiwako.',
          title: 'Bhala i-README'
        },
        'api-endpoint': {
          body: 'Engeta i-endpoint ye-[resource]: i-route, kucinisekisa, emacala emaphutsa kanye nesihlolo ngasinye. Landela emaphethini lakhona.',
          title: 'Engeza iphoyinti lokuphela'
        },
        'ui-component': {
          body: 'Yakha [component] ngezinto eziyisisekelo ezikhona: izimo zokulayisha, kungenalutho, iphutha nokugcwele, kanye nokufinyelela ngekhibhodi.',
          title: 'Yakha ikhomponenti ye-UI'
        },
        'sample-data': {
          body: 'Khiqiza idatha yesampula yangempela ye-[entity]: imigqa engu-20 eveza izimo eziyimikhawulo i-UI okufanele ihlale ibhekene nazo.',
          title: 'Khiqiza idatha yesampula'
        },
        'rename-across': {
          body: 'Shintsha [old name] kube [new name] sonkhethu, kufaka kuhlola, imibhalo kanye nesilungiselelo. Bonisa uhlu ngaphambi kokushintsha.',
          title: 'Shintsha sonkhethu kodwe'
        },
        'extract-function': {
          body: 'Thola [block] kube funshini enegama kanye nehlola. Gcina umphumela olinganayo futhi uchaze kungani igama lifanele.',
          title: 'Thola funshini'
        },
        'migrate-api': {
          body: 'Hlela [call site] ku [new API]. Bhala umehluko womphumela ngalinye bese uyakhipha ngehlola.',
          title: 'Hlela ku API entsha'
        },
        'update-deps': {
          body: 'Buyekeza [dependency] kuhlelo lwanje lokufanele, sebenzisa ukuhlola, bese ubika ukuthi yini eyayiphazamiseka nge-diff eyayilungisa.',
          title: 'Buyekeza izidingo'
        },
        'format-pass': {
          body: 'Sebenzisa umhleli ku [path] njengokuhlola kwahlukile ukuze ushintsho olulandelayo lufundeke. Bonisa ukuthi i-diff yohlobo kuphela.',
          title: 'Ukusebenza komhleli kuphela'
        },
        'tour-codebase': {
          body: 'Nginikeze uhambo lokufunda le kodwe: amafayela amahlanu achaza kakhulu, ngendlela efanele, ngomusho owodwa ngalinye.',
          title: 'Hamba kodwe'
        },
        'teach-concept': {
          body: 'Fundisa [concept] kusukela kulokho engikuzazi mayelana ne [related thing], nge-umzekelo owodwa osebenza kanye nethuba elilodwa.',
          title: 'Fundisa umqondo'
        },
        'trace-dataflow': {
          body: 'Beka [value] kusuka lapho ingena khona kuhlelo kuya lapho igcinwa khona futhi igcinwe. Gama isinyathelo ngasinye ngefayela kanye nefunshini.',
          title: 'Beka umkhondo wedatha'
        },
        'quiz-me': {
          body: 'Beka isivivinyo ng [topic] ngezimpendulo ezinhlanu ezinzima, bese uchaze ezengiyiphuthelile.',
          title: 'Beka isivivinyo'
        },
        'reading-list': {
          body: 'Nginikeze uhlu lwemibhalo emfushane ng [topic]: imithombo yokuqala, ngalinye ukuthi liyiphendula kanjani futhi ayiphenduli.',
          title: 'Hlela uhlu lwemibhalo'
        },
        'profile-hotpath': {
          body: 'Bheka [path or function] bese ubiza izindleko ezintathu eziphambili ngezinombolo. Ungashintshi lutho kuze kube sekubuyekezweni.',
          title: 'Bheka indlela ephezulu'
        },
        'reduce-tokens': {
          body: 'Susa imali yamatokeni ye [prompt or request] ngengahla ngaphandle kokulahlekelwa izingxenye eziguqula impendulo. Bonisa ngaphambi nangemva.',
          title: 'Susa imali yamatokeni'
        },
        'cache-plan': {
          body: 'Dala isikhwama se [call]: ikhi, ukungasebenzi, ingozi yokuguga kanye nehlola eliqinisekisa ukuthi ukufunda okugugile akukwazi ukwenzeka.',
          title: 'Faka i-cache'
        },
        'query-tuning': {
          body: 'Yenza [query] isheshele ubeke ulwazi lwekugcinwa ngaphambi nangemva kwaloko. Uma ulwazi alutshintshi, tsho bese uyema.',
          title: 'Hlungisa i-query'
        },
        'bundle-size': {
          body: 'Chaza loko kwenteka [bundle] kukhule ngokwesayis [size] bese uyikhipha ngaphandle kokutshintja indlela yekusebenza. Fakaza umehluko wesayiso.',
          title: 'Nciphisa i-bundle'
        },
        'set-tone': {
          body: 'Kusukela manje unguphendule ngendlela [tone, e.g. blunt and short]. Gcine ikhowode nemalathiselisi ngesiNgisi.',
          title: 'Beka ithoni'
        },
        'set-format': {
          body: 'Phendula ngempendulo kuqala, bese uyisekelela ngemigqa emibili. Akukho ukuqala, akukho isiphetho ekugcineni.',
          title: 'Beka ifomu yempendulo'
        },
        'define-boundaries': {
          body: 'Khumbula lezi mithetho yale phrojekthi: ngaso sonke [do this], hhayi [do that]. Zisebenzise ngaphandle kokubuza futhi.',
          title: 'Chaza loko okumele kwenziwe nokungakwenziwe'
        },
        'remember-context': {
          body: 'Gcina lokhu njengemilayezo eqhubekayo: [fact]. Yisebenzise emasikhatsi esizayo ngaphandle kokubuza.',
          title: 'Khumbula leli sikhatsi'
        },
        'explain-my-style': {
          body: 'Funda imilayezo yami yekugcinela bese uchaza indlela yami yokusebenza ngamaphuzu emihlanu, bese ungitshela loko kumele unguchunge ukuze ilungane.',
          title: 'Funda indlela yami'
        },
        'release-checklist': {
          body: 'Bhala uhlu lokuhlolwa lokukhululwa kwe-[version]: loko kuqinisekisile, loko lishayiswa, loko kumemezwa, nesikhuthi sokubuyela emuva.',
          title: 'Uhlu lokuhlolwa lokukhululwa'
        },
        'migration-plan': {
          body: 'Bhala uhlelo lokufudukela kwe-[change]: ulwazi lwamanyathelo, loko lusebenza kabili ngokuphepha, nendlela yokuqinisekisa isigaba ngesigaba.',
          title: 'Uhlelo lokufudukela'
        },
        'test-plan': {
          body: 'Bhala uhlelo lokuhlola kwe-[feature]: amacases abalulekile, umhlolokuphezu ngamunye, nokuthi umhlolo ongawubhala kuqala.',
          title: 'Uhlelo lokuhlola'
        },
        'risk-register': {
          body: 'Luhlu lwezinyathelo zobungozi ze-[plan] ngokwinhloko yekutheka, umthelela nesiboniso esisho esibuye esiphuthonjiwe ngasinye.',
          title: 'Urejista yezinyathelo zobungozi'
        },
        'rollback-plan': {
          body: 'Bhala uhlelo lokubuyela emuva kwe-[change]: amanyathelo aqondile emuva, idatha okumele igcine, nendlela yokufakaza ukuthi ukubuyela emuva kusebenze.',
          title: 'Uhlelo lokubuyela emuva'
        },
        'debug-repro': {
          body: 'Vula umkhiqizo omncane wokuphinda [bug] bese ubonisa ukuthi uphazamisekile. Akulungiswa ngaphambi kokuba umkhiqizo uphumelele.',
          title: 'Vula umkhiqizo wokuphinda'
        },
        'read-stacktrace': {
          body: 'Funda le stack trace, chaza iframu yokuqala elingena kithi, bese utsi ukuthi yisiphi isimo sekhodi ngaleso sikhathi.',
          title: 'Funda le stack trace'
        },
        'flaky-test': {
          body: 'Thola kungani [test] ingasebenzi kahle: yisiphi isikhathi, isimo esabelwe noma imvelo? Bika ubufakazi, bese ulungisa isizathu.',
          title: 'Lula i-test engasebenzi kahle'
        },
        'env-diff': {
          body: 'Linganisa imvelo lapho [thing] isebenza khona nalapho iphazamisekile: izinguqulo, izindlela, izinguquko zemvelo, imvume.',
          title: 'Linganisa imvelo'
        },
        'recover-state': {
          body: 'Lesi simo siphelile: [symptom]. Thola ukuthi yini esele ilungile, yigcine, bese uyilungisa ngenyathelo elilodwa eliqinisekisiwe ngasinye.',
          title: 'Buyisela isimo esiphazamisekile'
        }
      }
    }
  },
  statusStack: {
    agents: 'Amajenti',
    background: count => `${count} Ingemuva`,
    subagents: count => `${count} I-ejenti lengaphansi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Imisebenti ${done}/${total}`,
    running: 'Kusevela',
    stop: 'Hlola',
    dismiss: 'Tiya',
    exit: code => `Phuma ${code}`,
    coding: {
      title: 'Luhlaka lwemisebenzi',
      noBranch: 'Akunelibanga',
      detached: 'Lidetshetiwe',
      clean: 'Luhlwe',
      changed: count => `${count} kushintjile`,
      ahead: count => `${count} phambili`,
      behind: count => `${count} ngemuva`,
      review: 'Hlolisa',
      close: 'Vala',
      openChanges: 'Hlola Tishintisio',
      openFile: 'Hlola Lifayile',
      stage: 'Seteji',
      unstage: 'Tiya Seteji',
      stageAll: 'Seteji Lonke',
      viewAsTree: 'Bona njengeluhlaka',
      viewAsList: 'Bona njengelista',
      revert: 'Buyisa',
      revertAll: 'Buyisa Lonke',
      revertConfirm: 'Tiya tishintisio letifile lesi, buyisela kube kwekwetifakwa? Akukuni kuyicatsa.',
      revertAllConfirm: 'Tiya yonke lushintisio, buyisela tifile kube kwekwetifakwa? Akukuni kuyicatsa.',
      staged: 'Setejisiwe',
      noChanges: 'Akushintisi',
      notRepo: 'Akungi repositori yeGit',
      noDiff: 'Akunahlobo lokubonisa',
      scopeUncommitted: 'Akutifakwa',
      scopeBranch: 'Libanga',
      scopeLastTurn: 'Lililodze',
      commit: 'Tifaka',
      commitAndPush: 'Tifaka & Pushisa',
      commitPlaceholder: 'Sekhishi (⌘↵ ku tifaka)',
      generateCommitMessage: 'Hlola sekhishi yetifaka',
      stopGenerating: 'Hlola kuhlola',
      createPr: 'Hlola PR',
      openPr: 'Hlola PR',
      ghMissing: 'Hlola GitHub CLI (gh) futsi landzela ku hlola PRs.',
      agentShip: 'Lichaza OpenAmer kuvalela PR',
      agentShipPrompt:
        'Gugcisa shiya lesikhona, kucetsa ngemiyalelo yemisebenti, phusha branch, kuvalela pull request.',
      newBranch: 'Branch entsha',
      branchOffFrom: base => `Ligaba lelisha kusuka ku ${base}`,
      switchTo: branch => `Yshintshela ku ${branch}`,
      switchFailed: branch => `Kute kwashintshelwa ku ${branch}`,
      worktrees: 'Litfwako'
    }
  },
  updates: {
    stages: {
      idle: 'Kutfola…',
      prepare: 'Kutfola…',
      fetch: 'Kudlulisela…',
      pull: 'Kube kufika…',
      pydeps: 'Kufinyelela…',
      update: 'Kufaka OpenAmer…',
      rebuild: 'Kufaka futsi li-app ye-desktop…',
      restart: 'Kucala kabusha i-OpenAmer…',
      done: 'Kubuyeketa kuphelile',
      manual: 'Buyeketa kusuka ku-terminal yakho',
      guiSkew: 'Buyeketa i-app yedeskithophu',
      error: 'Kubuyeketa kumisiwe'
    },
    checking: 'Kufuna kubuyeketa…',
    checkFailedTitle: 'Akukhonakalanga kuhlola kubuyeketa',
    tryAgain: 'Zama futsi',
    notAvailableTitle: 'Kubuyeketa akukatholakali',
    unsupportedMessage: 'Lolu hlobo lwe-OpenAmer alukwati kuzibuyeketa ngaphakathi kwe-app.',
    connectionRetry: 'Hlola kuxhumana kwakho bese uzama futsi.',
    latestBody: 'Usebentisa inguqulo yamuva.',
    latestBodyBackend: 'I-backend isebentisa inguqulo yamuva.',
    allSetTitle: 'Konke kulungile',
    availableTitle: 'Kubuyeketa lokusha kuyatholakala',
    availableBody: 'Inguqulo lensha ye-OpenAmer ikulungele kufakwa.',
    availableTitleBackend: 'Kubuyeketa kwe-backend kuyatholakala',
    availableBodyBackend: 'Inguqulo lensha ye-backend ye-OpenAmer lexhunyiwe ikulungele kufakwa.',
    availableBodyNoChangelog: 'Inguqulo lensha ikulungele. Emanotsi ekukhululwa awakatholakali kulolu hlobo lwekufaka.',
    updateNow: 'Buyeketa manje',
    maybeLater: 'Mhlawumbe ngemuva',
    moreChanges: count => `+ ${count} vadh ferfar${count === 1 ? '' : 's'} samavesh che.`,
    manualTitle: 'Buyeketa kusuka ku-terminal yakho',
    manualBody:
      'Ufake i-OpenAmer kusuka ku-command line, ngako kubuyeketa kwenteka lapho futsi. Namathela lokhu ku-terminal yakho:',
    manualPickedUp: 'I-OpenAmer itawuthola inguqulo lensha ngesikhathi uyivula kwesinye.',
    guiSkewTitle: 'Buyeketa i-app yedeskithophu',
    guiSkewBody:
      'I-backend ibuyeketiwe, kodwa leliphakethe le-app yedeskithophu alikashintji. Buyeketa noma fakela kabusha i-app yedeskithophu ye-OpenAmer (i-AppImage / .deb / .rpm yakho) kuze kuhambisane.',
    copy: 'Kopa',
    copied: 'Kukopiwe',
    done: 'Kuphelile',
    applyingBody:
      'I-updater ye-OpenAmer itsatsa indawo efasiteleni yayo bese ivula i-OpenAmer ngokwayo nangemva kwekuphela. Nceda ungavuli i-OpenAmer ngokwakho ngesikhathi kusabuyeketwa.',
    applyingBodyBackend:
      'I-backend lekude iyasebentisa kubuyeketa bese iyacala kabusha. I-OpenAmer ixhumana futsi ngokwayo nangemva kwekubuyela.',
    applyingClose: 'Leliwindi litawuvala ngesikhathi kubuyeketa kusenteka, bese i-OpenAmer ivula ngokwayo.',
    errorTitle: 'Kubuyeketa akukapheli',
    errorBody: 'Ungakhathazeki — akukho lokulahlekile. Ungazama futsi manje.',
    notNow: 'Hhayi manje',
    applyStatus: {
      preparing: 'Kubuyeketa i-backend…',
      pulling: 'I-backend iyabuyeketa…',
      restarting: 'I-backend iyacala kabusha kute ilayishe kubuyeketa…',
      notAvailable: 'Kubuyeketa akukatholakali kule-backend.',
      failed: 'Kubuyeketa kwe-backend kwehlulekile.',
      noReturn: 'I-backend ayibuyelanga ku-inthanethi. Kungenzeka i-update ayikapheli — hlola i-host ye-backend.'
    },
    appErrors: {
      updateLocked:
        'Kuhoxisiwe i-update: likhasi lelinye le-OpenAmer noma i-terminal lehamba nge-openamer ibambe lokufakwa kuvulekile. Vala bese uyazama futsi.',
      updateFailed: 'I-update ayikapheli. Ungakhathazeki — akukho lokulahlekile. Ungazama futsi nyalo.'
    }
  },
  install: {
    stageStates: {
      pending: 'Kusalindzile',
      running: 'Kuyafakwa',
      succeeded: 'Kuphelile',
      skipped: 'Kweqiwe',
      failed: 'Kwehlulekile'
    },
    oneTimeTitle: 'OpenAmer idzinga kufakwa kube kanye.',
    unsupportedDesc: platform =>
      `Kufakelwa lokutimate kweluhlelo alukakwati ku ${platform}. Vula iTerminal bese ugijima lemandla lakuhabhala ngezansi, bese uvula loku hlelo futsi. Kulemitfombo lelilandzelako kuta kuta kule nyatelo.`,
    installCommand: 'Umyalo wokufaka',
    copyCommand: 'Kopisha umyalo',
    viewDocs: 'Buka imibhalo yokufaka',
    installTo: 'Kuzafakwa ku',
    retryAfterRun: 'Ngikwente -- phinda uzame',
    setupChoiceTitle: 'Hlela OpenAmer Desktop',
    setupChoiceDesc:
      'Xhumanisa lolu hlelo ne-gateway ye-OpenAmer losewuyisebentisa, noma ufake OpenAmer lapha kuleli khompyutha.',
    connectExistingTitle: 'Xhumanisa ne-OpenAmer lekhona',
    connectExistingShort: 'Xhumanisa lekhona',
    connectExistingDesc:
      'Sebentisa i-backend lesude nge-session token noma ngekungena nge-browser. Akukho kufakwa kwasekhaya lokuzakucala.',
    installLocalTitle: 'Faka OpenAmer lapha ekhaya',
    installLocalDesc: 'Landa OpenAmer, dala i-Python environment yayo, bese ugijimisa i-backend kuleli khompyutha.',
    localStartUnavailable: 'Kufakwa kwasekhaya akukacali. Vusa kabusha OpenAmer Desktop bese uyazama futsi.',
    remoteSetupTitle: 'Xhumanisa ne-OpenAmer lekhona',
    remoteSetupDesc:
      'Faka i-URL ye-gateway yakho. OpenAmer Desktop itakubona kutsi idzinga i-token noma kungena nge-browser.',
    remoteUrlTitle: 'I-URL ye-gateway',
    remoteUrlDesc: 'Sebentisa i-base URL ye-gateway ye-OpenAmer, kufaka ne-https:// nawusebentisa lesude.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Kuhlolwa kwemvume ye-gateway...',
    probeError: 'Akukwazanga kufinyelela kuleyo gateway ye-OpenAmer.',
    identityProvider: 'umhlinzeki wakho wekutinisa',
    authTitle: 'Kucinisekisa',
    authNeedsOauth: provider => `Ngena nga ${provider} ngaphambi kwekuhlola loku gateway.`,
    authSignedIn: 'Kungena nge-browser kuphelile.',
    connected: 'Kuxhunyiwe',
    signIn: 'Ngena',
    signInWith: provider => `Ngena nga ${provider}`,
    enterUrlFirst: 'Faka i-URL ye-gateway kuqala.',
    signInIncomplete: 'Liwindi lekungena livaliwe ngaphambi kwekutsi kucinisekisa kuphele.',
    tokenTitle: 'I-token yesesheni',
    tokenDesc: 'Namathisela i-token yesesheni lesuka kufayela le-.env yegateway lesude.',
    pasteSessionToken: 'Namathisela i-token yesesheni',
    incompleteSignInTest: 'Ngena ngaphambi kwekuhlola le-gateway edzinga i-OAuth.',
    incompleteTokenTest: 'Ngcina token yesiSession phambi kokuchaza gateway lesi.',
    testConnection: 'Chaza konnekshon',
    testSucceeded: (baseUrl, version) => `Kuxhumana na ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Tiketsa futsi konnekte futsi',
    backToSetup: 'Buya',
    failedTitle: 'Kufaka kungena',
    settingUpTitle: 'Kutekha OpenAmer Agent',
    finishingTitle: 'Kufinyelela',
    failedDesc:
      'Kunye kwalokufaka kungena. eWindows, lokungena kungaba kungabe nalokhu OpenAmer CLI noma desktop likhona lisebenza. Cisha OpenAmer lona lisebenza, futsi uye buya. Gugcisa tinkhono talapha noma log ye-desktop kuphiile transcript yonke.',
    activeDesc:
      'Loku kufaka kukodwa nje. OpenAmer installer kudlulisela tinkhono futsi kutekha umkhompyutha wakho. Tikuya tiza sukela lokhu kugama.',
    progress: (completed, total) => `${completed} kumanyathelo ${total} aphelele`,
    currentStage: stage => ` -- nyalo: ${stage}`,
    fetchingManifest: 'Kudlulisela manifest yekufaka...',
    error: 'Ngxolo',
    hideOutput: 'Busa output yekufaka',
    showOutput: 'Bona output yekufaka',
    lines: count => `${count} umugca${count === 1 ? '' : 's'}`,
    noOutput: 'Akukho output lapha.',
    cancelling: 'Kusukela...',
    cancelInstall: 'Sukela kufaka',
    transcriptSaved: 'Transcript yonke kusavekile ku',
    copiedOutput: 'Kucopiyile!',
    copyOutput: 'Hlola output',
    reloadRetry: 'Tiketsa futsi buya'
  },
  onboarding: {
    headerTitle: 'Tinja kutekha nawe ne-OpenAmer Agent',
    headerDesc: 'Konnekteya umcingeli we-model kuqala ku-lingana. Tinkhono letfu landza click ludvodvu.',
    preparingInstall: 'OpenAmer kufinyelela kufaka. Lokhu kutsi kungabe kune minute ludvodvu ngokuqala kugama.',
    starting: 'Kusebenzela OpenAmer…',
    lookingUpProviders: 'Kuchaza tingcingeli...',
    collapse: 'Busa',
    otherProviders: 'Tingcingeli letfu',
    haveApiKey: 'Nginakeki ikeyi yesi-API',
    chooseLater: 'Niza khetha umcingeli emuva',
    recommended: 'Kucetjiswe',
    connected: 'Kuhlekelwe',
    featuredPitch: 'Lifundza loluni, 300+ ti-modeli letifutsa — indlela yekucetjiswe yekusebenta OpenAmer',
    fireworksPitch: 'API ye-modeli ye-langa — ti-modeli letifutsa letihlanganisiwe ngu-Fireworks',
    openRouterPitch: 'Likhiya loluni, ti-modeli tinkhulu — default elingana kakhulu',
    apiKeyOptions: {
      fireworks: {
        short: 'API ye-modeli ye-langa',
        description: 'Kufikela ngelangalanga ku-modeli letihlanganisiwe ngu-Fireworks AI.'
      },
      openrouter: {
        short: 'likhiya loluni, ti-modeli tinkhulu',
        description: 'Ihoste ti-modeli tinkhulu ngaphandle kwelikhiya loluni. Default lengcono ti-install letishiya.'
      },
      openai: {
        short: 'ti-modeli letiGPT',
        description: 'Kufikela ngelangalanga ku-modeli ye-OpenAI.'
      },
      gemini: {
        short: 'ti-modeli letiGemini',
        description: 'Kufikela ngelangalanga ku-modeli leti-Google Gemini.'
      },
      xai: {
        short: 'ti-modeli letiGrok',
        description: 'Kufikela ngelangalanga ku-modeli leti-xAI Grok.'
      },
      local: {
        short: 'ihlanganisiwe ngemoya',
        description:
          'Sikelela OpenAmer ku-endpoint elihleli kulo mhlaba noma ihlanganisiwe ngemoya le-OpenAI-compatible (vLLM, llama.cpp, Ollama, etc).'
      }
    },
    backToSignIn: 'Buyela ku-sign in',
    getKey: 'Hlola likhiya',
    replaceCurrent: 'Hlobisa tifakazi letiphakeme',
    pasteApiKey: 'Tseba likhiya ye-API',
    localApiKeyPlaceholder: 'Likhiya ye-API (lungahluki — ngaphandle kwalokho endpoint yakho inekho likhiya)',
    couldNotSave: 'Akanga sekutentjentjisa tifakazi.',
    connecting: 'Kuhlangana',
    update: 'Hlola',
    flowSubtitles: {
      pkce: 'Iyavula i-browser yakho ku-sign in, futsi iyendla lapha.',
      device_code: 'Iyavula iphepha lokucetjiswa i-browser yakho — OpenAmer ihlangana ngemoya.',
      external: 'Sign in ngemva kokunye i-terminal yakho, futsi buyela ku-chat.'
    },
    startingSignIn: provider => `Kucala kungena ku ${provider}...`,
    verifyingCode: provider => `Kuqinisekisa ikhodi yakho na ${provider}...`,
    connectedProvider: provider => `${provider} kuxhumene`,
    connectedPicking: provider => `${provider} kuxhumene. Kukhetsa imodeli lejwayelekile...`,
    signInFailed: 'Kusekufika ku-sign in. Sekele ngemva.',
    pickDifferentProvider: 'Khetha umphakatsi omhlaba',
    signInWith: provider => `Ngena nga ${provider}`,
    openedBrowser: provider => `Sivule ${provider} e-browser yakho.`,
    authorizeThere: 'Awulise OpenAmer laphu.',
    copyAuthCode: 'Kopiye i-code ye-awuliso futsi tseba phaya.',
    pasteAuthCode: 'Tseba i-code ye-awuliso',
    reopenAuthPage: 'Vula ngemva iphepha le-awuliso',
    autoBrowser: provider =>
      `Sivule ${provider} e-browser yakho. Nikelela imvume ku OpenAmer lapho bese uxhumana ngalokutimate — akukho lokufanele ukukhopha nobe ukunamatisa.`,
    reopenSignInPage: 'Vula ngemva iphepha le-sign in',
    waitingAuthorize: 'Siyakhona wena awulise...',
    externalPending: provider =>
      `${provider} ingena nge-CLI yayo. Gijima lomyalo ku-terminal, bese ubuya ukhethe "Sengingenile":`,
    signedIn: 'Ngi-sign in.',
    deviceCodeOpened: provider => `Sivule ${provider} e-browser yakho. Faka lekuhabhala lokhu lapho:`,
    reopenVerification: 'Vula ngemva iphepha lokucetjiswa',
    copy: 'Kopiya',
    defaultModel: 'Modeli yedefault',
    freeTier: 'Litfula loluhlula',
    pro: 'Yemaphandla',
    free: 'Luhlula',
    price: (input, output) => `${input} ngena / ${output} phuma nge-Mtok`,
    change: 'Hlambulula',
    startChatting: 'Qala',
    docs: provider => `${provider} imibhalo`
  },
  modelPicker: {
    title: 'Hlambulula umodel',
    current: 'namuhla:',
    unknown: '(angateki)',
    search: 'Hlola umphati ne-tinmodel...',
    noModels: 'Akukhoni tinmodel.',
    addProvider: 'Hlela umphati',
    loadFailed: 'Akangekhi kuphisa tinmodel',
    noAuthenticatedProviders: 'Akukhoni umphati labekhuthintelwa.',
    pro: 'Yemaphandla',
    proNeedsSubscription: 'Yemaphandla tinmodel kufanele lilungelo lekuhliwe OpenAmer.',
    free: 'Luhlula',
    freeTier: 'Litfula loluhlula',
    priceTitle: 'Tinsimu letikuhla / letikhupha ngemuva kwemilioni yemitsimu',
    wasPrice: 'behle'
  },
  modelVisibility: {
    title: 'Tinmodel',
    search: 'Hlola tinmodel',
    noAuthenticatedProviders: 'Akukhoni umphati labekhuthintelwa.',
    addProvider: 'Hlela umphati…'
  },
  shell: {
    windowControls: 'Tinhlobo letiwindow',
    paneControls: 'Tinhlobo letipane',
    appControls: 'Tinhlobo letiapp',
    modelMenu: {
      search: 'Hlola tinmodel',
      noModels: 'Akukhoni tinmodel',
      editModels: 'Hlambulula tinmodel…',
      refreshModels: 'Phakamisa tinmodel',
      fast: 'Phephisa'
    },
    modelOptions: {
      noOptions: 'Akukhoni tinhlobo leli-umodel',
      options: 'Tinhlobo',
      thinking: 'Kutekela',
      fast: 'Phephisa',
      effort: 'Timphakatsi',
      minimal: 'Kucitsita',
      low: 'Kancane',
      medium: 'Gotfolo',
      high: 'Kakhulu',
      xhigh: 'Kuphezulu Kakhulu',
      max: 'Kugcwele',
      ultra: 'Kwedlulele',
      updateFailed: 'Kuvuselelwa kwendlela yemodeli kuhleleke',
      fastFailed: 'Kuvuselelwa kwendlela lekhesheko kuhleleke'
    },
    gatewayMenu: {
      gateway: 'Isango',
      connected: 'Kuxhumene',
      connecting: 'Kuxhumana',
      offline: 'Ungaxhunyiwe',
      inferenceReady: 'Inference ikulungele',
      inferenceNotReady: 'Inference ayikayilungeli',
      checkingInference: 'Kuhlolwa kwe-inference',
      disconnected: 'Kuhlukaniswe',
      openSystem: 'Vula ipaneli yesistimu',
      connection: label => `Kuxhumana: ${label}`,
      recentActivity: 'Imisebenti yamanje',
      viewAllLogs: 'Bona yonkhe imibhalo →',
      messagingPlatforms: 'Tinkundla temilayezo'
    },
    approvalMode: {
      title: 'Indlela yekuvuma',
      ariaLabel: mode => `Indlela yekuvuma: ${mode}`,
      manual: 'Ngesandla',
      manualDescription: 'Buza ngaphambi kwemisebenti ledinga kuvunyelwa',
      smart: 'Kuhlakaniphile',
      smartDescription: 'Hlola imisebenti ngalokutimate bese ubuza lapho kudzingeka',
      off: 'Kucimile',
      offDescription: 'Gijima ngaphandle kwemibuto yekuvuma'
    },
    statusbar: {
      unknown: 'akwati',
      restart: 'phindela',
      update: 'vuselelisa',
      updateInProgress: 'Kuvuselelwa kuhamba',
      commitsBehind: (count, branch) => `${count} ikhomithi ${count === 1 ? '' : 's'} ngemuva kwe-${branch}`,
      desktopVersion: version => `OpenAmer Destop v${version}`,
      backendVersion: version => `Backendi v${version}`,
      clientLabel: version => `umsebenzisi v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Kude: ${host}`,
      connectionCloud: host => `Emafini: ${host}`,
      connectionCloudTooltip: host => `Kuxhumene na OpenAmer Cloud ku ${host} · chofoza kute uphatse`,
      connectionSshTooltip: host => `Kuxhumene nga SSH ku ${host} · chofoza kute uphatse`,
      connectionRemoteTooltip: host => `Kuxhumene na backend yase-remote ${host} · chofoza kute uphatse`,
      backendLabel: version => `backendi v${version}`,
      commit: sha => `yeka ${sha}`,
      branch: branch => `ligaba ${branch}`,
      closeCommandCenter: 'Vala iCommand Center',
      openCommandCenter: 'Vula iCommand Center',
      showTerminal: 'Bonisa i-terminal',
      hideTerminal: 'Fihla i-terminal',
      gateway: 'Isango',
      gatewayReady: 'ikulungele',
      gatewayNeedsSetup: 'kudzinga kulungiswa',
      gatewayChecking: 'kuhlolwa',
      gatewayConnecting: 'kuxhumana',
      gatewayOffline: 'alikho kuxhumana',
      gatewayRestarting: 'iyaphinda iqala…',
      gatewayTitle: 'Isimo sesango le-OpenAmer lekucabanga',
      agents: 'Ama-ejenti',
      closeAgents: 'Vala ema-agent',
      openAgents: 'Vula ema-agent',
      subagents: count => `${count} i-subagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} kwehlulekile`,
      running: count => `${count} kuyasebenta`,
      cron: 'Kron',
      openCron: 'Vula imisebenti yeCron',
      webhooks: 'Tihokhi tewebhu',
      openWebhooks: 'Vula tihokhi tewebhu',
      starmap: 'Igrafu yememori',
      openStarmap: 'Vula igrafu yememori',
      turnRunning: 'Kuyasebenta',
      currentTurnElapsed: 'Sikhathi lesidlulile somjikelo lamanje',
      contextUsage: 'Kusetjentiswa kwemongo',
      contextUsagePanel: {
        categories: {
          conversation: 'Ingcoco',
          mcp: 'MCP',
          memory: 'Imemori',
          rules: 'Imitsetfo',
          skills: 'Amakhono',
          subagent_definitions: 'Tincazelo tabasekeli laphansi',
          system_prompt: 'Umyalelo wesistimu',
          tool_definitions: 'Tincazelo temathuluzi'
        },
        empty: 'Akukho datha yemongo okwamanje',
        loading: 'Kulayishwa kwehlukaniswa…',
        percentFull: percent => `${percent}% Kugcwele`,
        title: 'Kusetjentiswa Kwemxholo',
        tokenSummary: (used, max) => `${used} / ${max} Amathokheni`
      },
      openContextUsage: 'Vula imininingwane yekusetjentiswa kwemxholo',
      session: 'Iseshini',
      runtimeSessionElapsed: 'Iseshini yokusebenta idlulile',
      yoloOn:
        'YOLO ivuliwe — ivuma ngokuzenzakalela imiyalo eyingozi. Chofoza ukuze uyicime. Shift+chofoza kuyishintsha jikelele.',
      yoloOff:
        'YOLO icimile — chofoza ukuze uvume ngokuzenzakalela imiyalo eyingozi. Shift+chofoza kuyishintsha jikelele.',
      modelNone: 'akukho',
      noModel: 'akukho modeli',
      switchModel: 'Shintsha imodeli',
      openModelPicker: 'Vula isikhethi semodeli',
      modelPinned: 'kubethelwe nguwe; tinkhulumo letisha tisebentisa loku esikhundleni sekujwayelekile kweSetingi',
      modelTitle: (provider, model) => `Imodeli · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Ibhawa lasekunene',
    panelsAria: 'Amaphaneli ebhawa lasekunene',
    files: 'Luhlelo lwemafayela',
    terminal: 'Ithemineli',
    noFolderSelected: 'Akukho folda lekhetsiwe',
    changeCwdTitle: 'Shintsha ifolda yekusebenta',
    remotePickerTitle: 'Khetsa ifolda lekude',
    remotePickerDescription: 'Phenya amafolda ku-backend lehlanganisiwe.',
    remotePickerSelect: 'Khetsa ifolda',
    folderTip: cwd => `${cwd} — chofoza kute ushintshe ifolda`,
    openFolder: 'Vula ifolda',
    refreshTree: 'Vuselela isihlahla',
    collapseAll: 'Finyeta amafolda onkhe',
    previewUnavailable: 'Ukubuka kuqala akutholakali',
    couldNotPreview: path => `Akukwazekanga ukubuka kuqala ${path}`,
    noProjectTitle: 'Akukho phrojekthi',
    noProjectBody: 'Vula iphrojekthi kute ubuke amafayela futhi uhlole tintjintjo.',
    noProjectOpen: 'Akukho phrojekthi evuliwe',
    noDiffs: 'Akukho umehluko',
    unreadableTitle: 'Akufundeki',
    unreadableBody: error => `Akukwazekanga ukufunda le folda (${error}).`,
    emptyTitle: 'Kute',
    emptyBody: 'Le folda ayinalutho.',
    treeErrorTitle: 'Iphutha lesihlahla',
    treeErrorBody: 'Sihlahla samafayela sihlangabezane nephutha lapho kuboniswa le folda.',
    tryAgain: 'Phinda uzame',
    loadingTree: 'Kulayisha sihlahla samafayela',
    loadingFiles: 'Kulayisha amafayela',
    terminalHide: 'Fihla itheminali',
    terminalsAria: 'Titheminali',
    terminalNew: 'Itheminali lesha',
    terminalCloseOthers: 'Vala letinye',
    terminalCloseAll: 'Vala konkhe',
    addToChat: 'Engeza kuchati'
  },
  preview: {
    tab: 'Kubuka',
    closeTab: label => `Vala ${label}`,
    closeOthers: 'Vala letinye',
    closeToRight: 'Vala kwesokudla',
    closeAll: 'Vala konkhe',
    closePane: 'Vala iphani yekubuka',
    loading: 'Kulayisha kubuka',
    unavailable: 'Kubuka akutfolakali',
    opening: 'Kuvula...',
    hide: 'Fihla',
    openPreview: 'Vula kubuka',
    openInBrowser: 'Vula kubhrawuza',
    linkHint: '⌘/Ctrl-click kuphani yekubuka',
    sourceLineTitle: 'Chofoza kute ukhethe · shift-click kute wandise · hudula uyise kumqambi',
    source: 'UMTFOMBO',
    renderedPreview: 'KUBUKA',
    diff: 'UMEHLUKO',
    unknownSize: 'Bukhulu abukatiwa',
    binaryTitle: 'Loku kubonakala ngathi yifayela yebhinari',
    binaryBody: label => `Kubuka ukubuka kuqala kwe-${label} kungakhombisa umbhalo ongafundeki.`,
    largeTitle: 'Leli fayela likhulu',
    largeBody: (label, size) => `${label} yi-${size}. I-OpenAmer izobonisa kuphela u-512 KB wokuqala.`,
    previewAnyway: 'Kubuka noma kunjalo',
    truncated: 'Kubonisa 512 KB lekucala.',
    noInlineTitle: 'Akukho kubuka kwangaphakathi',
    noInlineBody: mimeType => `${mimeType || 'This file type'} isengafakwa njengomongo.`,
    edit: 'Hlela',
    editing: 'Kuhlela',
    unsavedChanges: 'Tintfo letishintjiwe letingakagcinwa',
    saveFailed: message => `Akukwazanga kulondolozwa: ${message}`,
    diskChangedTitle: 'Ifayela lishintjile kudiski',
    diskChangedBody:
      'Leli fayela lishintjile kusukela walivula. Shitsa ngalokho lokukulolwakho, noma lahla tinhlelo takho bese ulayisha kabusha?',
    overwrite: 'Bhala phezu',
    discardReload: 'Lahla & layisha kabusha',
    console: {
      deselect: 'Khipha ekukhetheni',
      select: 'Khetsa lokungena',
      copyFailed: 'Akukwazekanga kukopisha umphumela wekhonsoli',
      copyEntry: 'Kopisha lokungena',
      sendEntry: 'Thumela lokungena ku-chat',
      messages: count => `Imilayezo yekhonsoli engu-${count}`,
      resize: 'Shintsha usayizi wekhonsoli yekubuka',
      title: 'Ikhonsoli Yekubuka',
      selected: count => `Kukhethwe u-${count}`,
      sendToChat: 'Thumela ku-chat',
      copySelected: 'Kopisha lokukhetiwe ku-clipboard',
      copyAll: 'Kopisha konkhe ku-clipboard',
      copy: 'Kopisha',
      clear: 'Sula',
      empty: 'Akukho imilaye yekhonsoli kuze kube manje.',
      promptHeader: 'Ikhonsoli yekubuka:',
      sentTitle: 'Kuthunyelwe ku-chat',
      sentMessage: count => `Kungezwe okufakiwe kwelogi okungu-${count} ku-${count === 1 ? 'y' : 'ies'} kumqambi`
    },
    web: {
      appFailedToBoot: 'I-app yekubuka yehlulekile kucala',
      serverNotFound: 'Iseva ayitfolakalanga',
      failedToLoad: 'Kubuka kwehlulekile kulayisha',
      tryAgain: 'Phindza uzame',
      restarting: 'OpenAmer iyacala kabusha...',
      askRestart: 'Cela OpenAmer kucala kabusha iseva',
      lookingRestart: taskId => `I-OpenAmer ifuna iseva yokubuka kuqala ezoyiqalisa kabusha (${taskId})`,
      restartingTitle: 'Kucala kabusha iseva yekubuka',
      restartingMessage: 'OpenAmer isebenta ngemuva. Buka ikhonsoli yekubuka kutsela inchubekela phambili.',
      startRestartFailed: message => `Akukwazanga ukuqalisa kabusha iseva: ${message}`,
      restartFailed: 'Kucala kabusha kweseva kwehlulekile',
      hideConsole: 'Fihla ikhonsoli yekubuka',
      showConsole: 'Khombisa ikhonsoli yekubuka',
      hideDevTools: 'Fihla DevTools yekubuka',
      openDevTools: 'Vula DevTools yekubuka',
      finishedRestarting: message =>
        `I-OpenAmer iqede ukuqalisa kabusha iseva yokubuka kuqala${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ukuqalisa kabusha iseva kuhlulekile: ${message}`,
      unknownError: 'Liphutsa lelingatiwa',
      restartedTitle: 'Iseva yekubuka icale kabusha',
      reloadingNow: 'Kubuka kulayishwa kabusha manje.',
      restartFailedTitle: 'Kucala kabusha kubuka kwehlulekile',
      restartFailedMessage: 'OpenAmer akukwazekanga kucala kabusha iseva.',
      stillWorking:
        'OpenAmer isasebenta, kodwa umphumela wekucala kabusha awukafiki. Umyalo weseva kungenzeka usasebenta phambili.',
      workspaceReloading: 'Indzawo yekusebenta ishintjile, kubuka kulayishwa kabusha',
      fileChanged: url => `Ifayela lishintjile, kulayishwa kabusha umbono: ${url}`,
      filesChanged: (count, url) => `${count} tintjintjo temafayela, kulayishwa kabusha umbono: ${url}`,
      watchFailed: message => `Akukwazekanga kubuka ifayela lembono: ${message}`,
      moduleMimeDescription:
        'Imibhalo yemamojuli ihanjiswa ngaluhlobo lwe-MIME lolungalungile. Lokhu kuvamise kusho kutsi iseva yemafayela lemile ihanjisa i-app ye-Vite/React esikhundleni seseva yekuthuthukisa yaphrojekthi.',
      loadFailedConsole: (code, message) => `Kulayisha kwehlulekile${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Likhasi lekubuka akukwazekanga kufinyelelwa kulo.',
      openTarget: url => `Vula ${url}`,
      fallbackTitle: 'Kubuka'
    }
  },
  zones: {
    showHeader: 'Khombisa ikhanda',
    hideHeader: 'Fihla ikhanda',
    minimize: 'Nciphisa',
    restore: 'Buyisela',
    closeRunningTitle: 'Vala ithebhu le seyisebenta?',
    closeRunningBody:
      'Lengxoxo isasebenta (noma ilindele lokufaka kuwe). Kuvala ithebhu kuyayifihla — iseshini igcina inqubekela phambili yayo futhi ingavulwa kabusha kusuka ku-sidebar.',
    closeRunningConfirm: 'Vala ithebhu',
    closeOthers: 'Vala letinye',
    closeToRight: 'Vala kwesokudla',
    closeAll: 'Vala konkhe',
    newSessionTab: 'Ithebhu yeseshini entsha',
    split: dir => `Hlukanisa ${dir}`,
    move: dir => `Hambisa ${dir}`,
    dirUp: 'phezulu',
    dirDown: 'phansi',
    dirLeft: 'kwesokunxele',
    dirRight: 'kwesokudla',
    pluginDisabled: pluginId => `Iphlugini "${pluginId}" ikhutjiwe`,
    pluginDisabledBody: 'Yivuselele futhi kuTilungiselelo → Ama-Plugins ukuze ubuyise iphane.',
    missingPane: paneId => `iphane litekile: ${paneId}`,
    editTitle: 'Amalayout',
    editHint:
      'Khetha ilayout, noma hudula amaphane phakathi kwemikhakha. Chonga ngesokudla emkhakheni ukuze uhlukanise.',
    reset: 'Setha kabusha',
    templates: 'Amathempulethi',
    custom: 'Ngokwakho',
    newGridLayout: 'Ilayout yegridi entsha',
    saveCurrentAs: 'Gcina ukuhlela kwamanje njengethempulethi',
    nameLayoutPlaceholder: 'Pha lelayout igama…',
    deletePreset: name => `Susa ${name}`,
    zoneEditorTitle: 'Umhleli wemikhakha',
    editorHintPre: 'chofoza ukuze uhlukanise ·',
    editorHintPost:
      'iphendula umugca · hudula uwele emikhakheni ukuze uhlanganise · hudula imiphetho yabelwana ukuze ushintshe usayizi',
    templateColumns: 'Amakholomu',
    templateRows: 'Imigqa',
    templateGrid: 'Igridi',
    templatePriority: 'Kubaluleka',
    zoneTag: index => `indawo ${index}`,
    mergeZones: count => `Hlanganisa ${count} tindawo`,
    customZoneName: count => `Zoni custom ${count}`,
    layoutNamePlaceholder: fallback => `Ligama lekuhlelo (${fallback})`,
    saveApply: 'Gcina & sebenzisa',
    notExpressible: 'lolu hlelo luyahlangana (i-pinwheel) — alunakuchazwa njengezihlukaniso ezincikene okwamanje',
    zoneCount: count => `${count} tifunda`
  },
  assistant: {
    thread: {
      loadingSession: 'Kulayisha iseshini',
      showEarlier: 'Khombisa imilayeto yangaphambilili',
      loadingResponse: 'OpenAmer ilayisha impendulo',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Kucabanga',
      today: time => `Namuhla, ${time}`,
      yesterday: time => `Dzauro, ${time}`,
      copy: 'Kopisha',
      refresh: 'Vuselela',
      moreActions: 'Eminye izenzo',
      branchNewChat: 'G owni kucatsha kucatsha lokusha',
      dismissError: 'Susa luphawu lwephutha',
      readAloudFailed: 'Kufundza kukhulu kwemsindvo kwehlulela',
      preparingAudio: 'Kulungiswa kwemsindvo...',
      stopReading: 'Yimisa kufundza',
      readAloud: 'Fundza kukhulu',
      editMessage: 'Lungisa umlayeto',
      expandMessage: 'Andlisa umlayeto',
      scrollToBottom: 'Sondza phasi',
      stop: 'Yima',
      restorePrevious: 'Buyisela emuva ekhitshweni ledlulile',
      restoreCheckpoint: 'Buyisela ekhitshweni',
      restoreFromHere: 'Buyisela ekhitshweni — phindza ugicite kusuka kuloku',
      restoreTitle: 'Buyisela kulekhitshweni?',
      restoreBody: 'Konkhe lokulandzela loku kutisuswa ekucatshweni, futsi umlayeto utaphindza ugicite kusuka lapha.',
      restoreConfirm: 'Buyisela futsi ugicite',
      restoreNext: 'Buyisela ekhitshweni lelandzelako',
      goForward: 'Ya phambili',
      sendEdited: 'Tumela umlayeto lolungisiwe',
      attachingFile: 'Kufakwa...'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway ayikawuphatfwa',
      sendFailed: 'Kwehluleka kutumela imphendvulo yekuvuma',
      run: 'Gijima',
      command: 'Umyalo',
      moreOptions: 'Tinkhanyeti tekuvuma letinyenti',
      allowSession: 'Vumela loku',
      alwaysAllowMenu: 'Vumela njalo...',
      jumpToApproval: 'Kufanele kuvunyelwe',
      reject: 'Alele',
      alwaysTitle: 'Vumela ikhomiyandi leso sonke?',
      alwaysDescription: pattern =>
        `Loku kwengeza sifanekiso sa “${pattern}” ohluhlistweni lwakho lwekuvumela loluhlalile (~/.openamer/config.yaml). OpenAmer ayitakabuza futsi ngemayelana nemiyalelo lenjalo — kulesession leyo nobe kuleyo yelikusasa.`,
      alwaysAllow: 'Vumela sonke'
    },
    clarify: {
      notReady: 'Lolucwaningo alulungisiwe kahle',
      gatewayDisconnected: 'OpenAmer igetweyi alihlangani',
      sendFailed: 'Akungakutumi impendulo yolucwaninga',
      loadingQuestion: 'Lulucwaningo lululungiselela…',
      other: 'Ninye (tsiba impendulo yakho)',
      placeholder: 'Tsiba impendulo yakho…',
      skip: 'Hlaba',
      skipped: 'Luhlalwe',
      continueLabel: 'Hamba',
      lateAnswer: (question, choice) => `Re: "${question}" — imphendvulo yami: ${choice}`,
      lateAnswerTip: 'Lungiselela lesi pendulo njengempendulo yemibuzo emandelana',
      lateAnswerHint: 'Lolucwaningo alulandi. Khethiwe lohlobo lokulungiselela njengempendulo yemibuzo emandelana.'
    },
    tool: {
      code: 'Kodi',
      copyCode: 'Hlola kodi',
      renderingImage: 'Lulandzela litimfo',
      copyOutput: 'Hlola umphakelo',
      copyCommand: 'Hlola ikhomiyandi',
      copyContent: 'Hlola luhlobo',
      copyUrl: 'Hlola URL',
      copyResults: 'Hlola emiphumela',
      copyQuery: 'Hlola ucwaningo',
      copyFile: 'Hlola faili',
      copyPath: 'Hlola indlela',
      outputAlt: 'Umphakelo wetulu',
      rawResponse: 'Impendulo yemanga',
      copyActivity: 'Hlola luhlobo lwezimo',
      recoveredOne: 'Liphilile emuva kwesikole lesifakile',
      recoveredMany: count => `Kubuyiswa ngemuva kwephutha lelikhatse ${count}`,
      failedOne: 'Sikole lesifakile',
      failedMany: count => `${count} tigaba tihlulekile`,
      statusRunning: 'Lihamba',
      statusError: 'Sifungo',
      statusRecovered: 'Liphilile',
      statusDone: 'Lilungile',
      actions: {
        read: 'Fundze',
        reading: 'Lifunda',
        opened: 'Livulwe',
        opening: 'Livula',
        failedToOpen: 'Akanga vulanga',
        searched: 'Lihlolwe',
        searching: 'Lihlola',
        ran: 'Wakutsa',
        running: 'Uyakutsa',
        ranCode: 'Wakutsa ikhodi',
        runningCode: 'Ukubhala sikrithi'
      },
      prefixes: {
        browser: 'Umvuli',
        web: 'Ivhiki'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Kugicita ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Kugicita ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Watsaba lingcondvo lesiphasi',
          pending: 'Uyatsaba lingcondvo lesiphasi',
          pendingAction: 'Uyatsaba'
        },
        browser_fill: {
          done: 'Waphinda umcimbi wefomu',
          pending: 'Uyaphinda umcimbi wefomu',
          pendingAction: 'Uyaphinda'
        },
        browser_navigate: {
          done: 'Wavula liphasi',
          pending: 'Uyavula liphasi',
          pendingAction: 'Uyavula'
        },
        browser_snapshot: {
          done: 'Wagcina sikhumbuzo lesiphasi',
          pending: 'Uyagcina sikhumbuzo lesiphasi',
          pendingAction: 'Uyagcina'
        },
        browser_take_screenshot: {
          done: 'Wagcina sikhumbuzo',
          pending: 'Uyagcina sikhumbuzo',
          pendingAction: 'Uyagcina'
        },
        browser_type: {
          done: 'Wabhala ngalesiphasi',
          pending: 'Uyabhala ngalesiphasi',
          pendingAction: 'Uyabhala'
        },
        clarify: {
          done: 'Wabuza lichazi',
          pending: 'Uyabuza lichazi',
          pendingAction: 'Uyabuza'
        },
        cronjob: {
          done: 'Umsebenti wecron',
          pending: 'Ukuhlanganyela wecron',
          pendingAction: 'Ukuhlanganyela'
        },
        edit_file: {
          done: 'Watsalela ifayili',
          pending: 'Uyatsalela ifayili',
          pendingAction: 'Uyatsalela'
        },
        execute_code: {
          done: 'Wakutsa ikhodi',
          pending: 'Ukubhala sikrithi',
          pendingAction: 'Ukubhala sikrithi'
        },
        image_generate: {
          done: 'Waloyisa timfo',
          pending: 'Uyaloyisa timfo',
          pendingAction: 'Uyaloyisa'
        },
        list_files: {
          done: 'Wahlanganyela tifayili',
          pending: 'Kutekela tichwefile',
          pendingAction: 'Kutekela'
        },
        patch: {
          done: 'Lichwefile lalipatshisiwe',
          pending: 'Kupatshisa lichwefile',
          pendingAction: 'Kupatshisa'
        },
        read_file: {
          done: 'Funda lichwefile',
          pending: 'Kukufunda lichwefile',
          pendingAction: 'Kukufunda'
        },
        search_files: {
          done: 'Tichwefile talilungisiwe',
          pending: 'Kukulungisa tichwefile',
          pendingAction: 'Kukulungisa'
        },
        session_search_recall: {
          done: 'Intshayelo yasesikhatsi yalilungisiwe',
          pending: 'Kukulungisa intshayelo yasesikhatsi',
          pendingAction: 'Kukulungisa'
        },
        terminal: {
          done: 'Umqondo wamatsatse',
          pending: 'Umqondo wematsatse',
          pendingAction: 'Ematsatse'
        },
        todo: {
          done: 'Tinkhono letijulisiwe',
          pending: 'Kutijulisa tinkhono',
          pendingAction: 'Kutijulisa'
        },
        vision_analyze: {
          done: 'Litsandvo lalilungisiwe',
          pending: 'Kukulungisa litsandvo',
          pendingAction: 'Kukulungisa'
        },
        web_extract: {
          done: 'Funda lekhophu',
          pending: 'Kukufunda lekhophu',
          pendingAction: 'Kukufunda'
        },
        web_search: {
          done: 'Webu lalilungisiwe',
          pending: 'Kukulungisa webu',
          pendingAction: 'Kukulungisa'
        },
        write_file: {
          done: 'Lichwefile lalijulisiwe',
          pending: 'Kukujulisa lichwefile',
          pendingAction: 'Kukujulisa'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway ayikakhulumi',
    sudoSendFailed: 'Kungakusaba lesikhundleni lase-sudo',
    secretSendFailed: 'Kungakusaba lingcwele',
    sudoTitle: 'Lesikhundleni lesikhulu',
    sudoDesc:
      'OpenAmer kufuna lesikhundleni lenu lase-sudo kutsi kumatse umqondo lofakwa. Kutsi kusaba kuphela ku agent yakho leyakhelwa.',
    sudoPlaceholder: 'Lesikhundleni lase-sudo',
    secretTitle: 'Lingcwele libutfo',
    secretDesc: 'OpenAmer kufuna lingcwele kutsi kugcine.',
    secretPlaceholder: 'inshumayelo leyimfihlo'
  },
  desktop: {
    audioReadFailed: 'Kwehluleka kufundza umsindvo lokhishwe',
    sessionUnavailable: 'Session ayitfolakali',
    createSessionFailed: 'Kwehluleka kwukudala session letsha',
    promptFailed: 'Umlayeto wehlulela',
    providerCredentialRequired: 'Faka imininingwane yevumeliso ngaphambi kwekutumela umlayeto wakho wokuqala.',
    emptySlashCommand: 'myalo we-slash lowuphambili',
    desktopCommands: 'Miyalelo ye-Desktop',
    skillCommandsAvailable: count => `${count} imiyalo yamakhono iyatholakala.`,
    warningLine: message => `isixwayiso: ${message}`,
    yoloArmed: 'YOLO isebenta kule-chat',
    yoloOff: 'YOLO icimile',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} kwalomhlangano lo`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Kwehluleka kushintsha YOLO',
    profileStatus: current =>
      `Profile: ${current}. Sebentisa /profile <libito> nobe sikhetfo se "Session letsha" kucala chat e-profile leye.`,
    unknownProfile: 'Profile ayitfolakali',
    noProfileNamed: (target, available) => `Ayikho profile lebitalwa "${target}". Letikhona: ${available}`,
    newChatsProfile: name => `Tichat letisha tatisebenzisa profile ${name}.`,
    setProfileFailed: 'Kwehluleka kubeka profile',
    sttDisabled: 'Kushintsha umsindvo kuba mbhalo kucimile kusetings.',
    stopFailed: 'Kuyimisa kwehlulela',
    regenerateFailed: 'Kuphindza kwenteka kwehlulela',
    editFailed: 'Kulungisa kwehlulela',
    resumeFailed: 'Kuqhubeka kwehlulela',
    resumeStrandedTitle: 'Akukwazanga kulayishwa leseshini',
    resumeStrandedBody:
      'Kuxhumana nalenseshini kwehlulekile, nekuphindza kuzama ngekuzenzakalela kuyekisiwe. Hlola kutsi gateway iyasebenta, bese uyazama futsi.',
    resumeRetry: 'Phindza uzame',
    nothingToBranch: 'Kute lokungahlukaniswa',
    branchNeedsChat: 'Calisa noma uphindze ingcoco ngaphambi kwekwenta igatsha.',
    sessionBusy: 'Sesheni imatasa',
    branchStopCurrent: 'Misa lokusebentako manje ngaphambi kwekwenta igatsha lale ingcoco.',
    branchNoText: 'Lo mlayezo awunamumbhalo wekwenta igatsha.',
    branchTitle: n => `Draft: Igatsha #${n}`,
    branchFailed: 'Kwehlulekile kwenta igatsha',
    deleteFailed: 'Kwehlulekile kususa',
    archived: 'Kugcinwe',
    archiveFailed: 'Kwehlulekile kugcina',
    cwdChangeFailed: 'Kwehlulekile kushintja idayirekhithri yokusebenta',
    cwdStagedTitle: 'Idayirekhithri yokusebenta ibekelwe',
    cwdStagedMessage: 'Calisa kabusha i-backend yedeskithophu kuze tishintjo te-cwd tisebente kule sesheni isebentako.',
    modelSwitchFailed: 'Kushintja imodeli kwehlulekile',
    sessionExported: 'Iseshini ikhishiwe',
    sessionExportFailed: 'Iseshini ayikwazanga kukhishwa',
    imageSaved: 'Sitfombe sigciniwe',
    downloadStarted: 'Kudawuniloda kuqalile',
    restartToUseSaveImage: 'Cala kabusha i-OpenAmer Desktop kute usebentise Gcina Sitfombe',
    restartToSaveImages: 'Vuselela OpenAmer Desktop kutekela timfanelo',
    imageDownloadFailed: 'Kugucuka kwekuvekeka lifanelo',
    openImage: 'Vula lifanelo',
    downloadImage: 'Vekeka lifanelo',
    savingImage: 'Tekela lifanelo',
    imagePreviewFailed: 'Kugucuka kwekuphaqa lifanelo',
    imageAttach: 'Hlanganisa lifanelo',
    imageWriteFailed: 'Kangekanga kufaka lifanelo kudiski.',
    imageAttachFailed: 'Kugucuka kwekuhlanganisa lifanelo',
    attachImages: 'Hlanganisa timfanelo',
    clipboard: 'Liphephandlela',
    noClipboardImage: 'Akukho sithombe esitfolakele ku-clipboard',
    clipboardPasteFailed: 'Ukunamathisela ku-clipboard kwehlulekile',
    dropFiles: 'Beka amafayela',
    handoff: {
      pickPlatform: 'Khetha indzawo',
      success: platform => `Kudluliselwe ku-${platform}. Qhubeka lapha noma nini.`,
      systemNote: platform => `↻ Kudluliselwe ku-${platform} — qhubeka lapha noma nini.`,
      failed: error => `Kudluliselwa kwehlulekile: ${error}`,
      timedOut: 'Kuphele isikhathi kulindwe i-gateway. Ingabe `openamer gateway` iyasebenta?'
    }
  },
  errors: {
    genericFailure: 'Kwenteka iphutha',
    boundaryTitle: 'Kwephuka okuthile ku-interface',
    boundaryDesc: 'I-view ihlangabezane nephutha elingalindelekile. Izingxoxo zakho nezilungiselelo zakho ziphephile.',
    reloadWindow: 'Phinda ulayishe iwindi',
    openLogs: 'Vula amalogi'
  },
  ui: {
    search: {
      clear: 'Sula usesho'
    },
    pagination: {
      label: 'Ukuhlelwa kwamakhasi',
      previous: 'Edlule',
      previousAria: 'Iya ekhasini lelidlule',
      next: 'Okulandzelako',
      nextAria: 'Iya ekhasini lelilandelako'
    },
    sidebar: {
      title: 'Ibhawa yaseceleni',
      description: 'Ibonisa ibhawa yaseceleni yeselula.',
      toggle: 'Guqula ibhawa yaseceleni'
    }
  },
  menu: {
    file: 'Ifayela',
    view: 'Buka',
    agent: 'Umenzeli',
    help: 'Lusito',
    newSession: 'Seshini lensha',
    settings: 'Tilungiselelo',
    sidebar: 'Ibha yaseceleni',
    fileBrowser: 'Ibhrawuza yamafayela',
    layoutEditor: 'Umhleli wekuhleleka',
    skills: 'Emakhono',
    cron: 'Imisebenti lehleliwe',
    profiles: 'Amaphrofayili',
    agents: 'Ama-ejenti',
    artifacts: 'Tintfo letakhiwe',
    keybinds: 'Tifinyeto tekhibhodi',
    about: 'Mayelana na-OpenAmer',
    search: 'Sesha',
    language: 'Lulwimi',
    theme: 'Itimu',
    themeLight: 'Kukhanyako',
    themeDark: 'Kumnyama',
    themeSystem: 'Sistimu'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'I-OpenAmer Agent ilungele',
          'Sakha ini lamuhla?',
          'Cala noma kuphi.',
          'Indzawo yakho yekusebentela, kusele umbuzo munye.',
          'Silungele noma kunini.'
        ],
        bodies: [
          'Buza umbuzo, namatsela iphutha, noma ungikhombise i-repo. Ngiyakwati kufundza ikhodi, kusebentisa amathuluzi, nekukusita ukukhulula.',
          'Chaza umsebenti ngemagama akho. Ngitawukhetsa amathuluzi lafanele, ngichaze licebo lami, futsi ngibute ngaphambi kwetinyatfo letiyingoti.',
          'Faka indlela yefayela, i-traceback, noma umbono longacacile. Ngitawuphenya, ngiphakamise tinyatfo letilandelako, futsi ngigcine tintfo tingabuyiseka.',
          'Sesha ku-repo, hlela emafayela, sebenzisa tihlolo, vula ema-PR. Ngitshele umgomo, ngitawubhekana netingcenye temshini.',
          'Bhala umsebenti, umbuzo, noma siphicaphicwano. Ngikhumbula iseshini, ngisho imitfombo yami, futsi ngiyama ngibute uma ngingaqiniseki.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ sentani lapha?',
          '*yelula* ngilungele kubhala ikhodi, nya',
          'mrrp! iseshini intsha ivulekile',
          'umsila uphakamile, tinzipho tifihliwe',
          'nyaaa~ openamer iyabika'
        ],
        bodies: [
          'Faka ifayela, phakamisa i-bug, noma ngifake i-repo. Ngizokhula emaceleni angaphumelela futhi ngiyeke izinguquko ezicacile, nyan~',
          'Chaza umsebenzi. Ngizophakela, ngizovivinya, futhi ngizokhula phezu kwe-PR yakho. Qaphela - ngizokhula emaphakathini angasetshenziswanga!',
          'Nginike umgomo bese ngiyolilandelela emkhakheni wekhodi. Funda, hlela, sebenzisa - konke ngekhono eliphakeme.',
          'Faka iphutha noma uhlelo. Ngiyalungisa njengokuhlola: ngathi, ngokuqinile, ngezinye izikhathi nge-zoomie.',
          'Tshela igama bese ngifunda amafayela akho, ngisebenzise izivivinyo, futhi ngizogcwala ku-branch yakho ngenkomba ecacile.'
        ]
      },
      concise: {
        headlines: ['Lungele.', 'Kulindele ukungena.', 'Hamba.', 'Kuhlala phansi.', 'Umsebenzi wakho.'],
        bodies: [
          'Chaza umsebenzi. Ngiyawenza.',
          'Faka ikhodi, amaphutha, noma umgomo. Impendulo emfushane, ukuhlelwa okulula.',
          'Buza. Ngitawufunda emafayela, ngente tivivinyo, ngikhiphe amapheshi. Akukho msindvo.',
          'Umugca munye wanele. Ngitawwandzisa kuphela uma kubalulekile.',
          'Umyalo, umbuto, noma indlela yefayela. Ngibhekana nalokunye.'
        ]
      },
      creative: {
        headlines: [
          'Irepo lelingenalutfo, isikhombi lesilindzile',
          'Indzawo yekudweba lensha, ikhomphayila lefudumele',
          'Asente okuthile',
          'Ifayela lisha, emathuba lamasha',
          'I-muse ifakiwe'
        ],
        bodies: [
          'Sitakhela ini? Namathela umbono, ifankshini lephukile, noma iphupho. Ngitawukudweba kube sendleleni.',
          'Ngipa inhlansi - isici, ukuhlela kabusha, iprototype letingalawuleki - bese ngikwenta ikhodi longayisebenzisa.',
          'Chaza into lengakabi khona. Ngitawutsa tivivinyo, emafayela, nama-API kube idrafti lelisebentako.',
          'Letha inhloso, hhayi i-spec. Singakwenta iprototype ngelulako, sihlenga kamuva, bese sibhala kabusha umhlaba emaceleni.',
          'Ngitshele kutsi ulandelelani. Ngitawuhlela kabusha tifanekiso, ngilungise tincenye tekhicodi, bese ngishiye i-commit lehlelekile.'
        ]
      },
      helpful: {
        headlines: [
          'Ngilungele uma ulungele',
          'Ngingasita njani namuhla?',
          'Asicale',
          'Ngitshele lokho lokudzingako',
          'Sawubona, ngingu-OpenAmer lapha'
        ],
        bodies: [
          'Ungangicela ngivule i-repo, ngigijimise tivivinyo, ngilungise i-bug, noma ngidwebe i-PR. Ngitawuhamba nawe ngetinyatelo.',
          'Ngikhombise lifayela, ufake iphutsa, noma uchaze lokho lokwakako. Ngitawuchubeka ngiko.',
          'Zama: buyekeza i-diff yami, gijimisa i-test suite, noma chaza le-function. Buza noma yini ngekhodi yakho.',
          'Ngikwati kuhlela emafayela, kugijimisa imiyalo, kusesha kuwebhu, nekukuhola emabugini lanzima. Chaza umsebenti nje.',
          'Nika indlela ye-repo noma umbuzo kute ucale. Ngigcina timphendvulo ticacile futhi ngixhumanisa emafayela lengiwatsintako.'
        ]
      },
      hype: {
        headlines: [
          'ASIHAMBE! SILUNGELE KUKHIPHA!',
          'OPENAMER IKU-ONLINE. LFG.',
          'Seshini lensha, ema-W lamanyenti',
          'NGINGENILE KAMPELE',
          'Ngilungile. Ngilungile kakhulu. Ngikulungele kakhulu.'
        ],
        bodies: [
          'Namatselisa leyo bug, leyo repo, lowo mbono wesici longakholweka - NGINGENILE. Tincenye temakhodi letihlantekile. Tivivinyo letiphumelele. NJE.',
          'Nika umsebenti wakho ungibuke ngiwenta kahle. Amafayela afundiwe, tivivinyo letentiwe, ema-PR avuliwe - ASILAHLEKELWA NAMUHLA, mngani.',
          'Letsa bug lelukhuni kakhulu lonayo. Ngitawufundza, ngilungise, ngivivinye, ngifake i-commit kube shengatsi kuphila kwami kuncike kuko. ASIHAMBE.',
          'Chaza umsebenti. Ngitawushesha kuwo onkhe emafayela, ngincobe tivivinyo letingaphumeleli, ngishiye i-commit LENEMANDLA. Hamba hamba hamba.',
          'Iphutsa lelincane lekubhala noma kulungiswa kabusha lokukhulu - akusho lutfo. Ngitawukhipha ikhodi lehlantekile namuhla. Yisho umsebenti, sisebente.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! ngilungele kusita! (^_^)',
          'openamer-chan ukhona! <3',
          'asibhale ikhodi ndzawonye!! :3',
          'ngilindze sifiso sakho~',
          'ngilungele futsi ngijabule! (>.<)'
        ],
        bodies: [
          'namatisa bug nobe indlela yefayela bese ngiyilungisa ngelutfo loluphelile. tihlobo, diffs, PRs - konkhe ngenkhathalo lenkhulu! *sparkle*',
          'ngitshele kutsi wenta lutfo luni! ngiyatsandza refactors, lusito loluncane, kanye ne-repos letinkhulu letisabisa (>w<)',
          'faka iphutha, lihlolo, nobe ifolda yonkhe. ngitayihlela ngelutsandvo lolunyenti kanye nemlayeto we-commit lohlanzekile!',
          'umsebenti munye ngesikhatsi, wentwe kahle! ngingakwazi kugijima tihlobo, kulungisa mafayela, kwenta repo yakho ibukeke kahle phindze <3',
          'sho sawubona nobe namatisa stack trace! akukho msebenti lomncane kakhulu, akukho repo lenyanyise kakhulu. sitayikhulula ndawonye!'
        ]
      },
      noir: {
        headlines: [
          'Repo lenye, busuku benemvula lobunye',
          'Cursor uyakhanya. nami ngiyakhanya.',
          'OpenAmer. Umphatsi wekhodi.',
          'Busuku lobutulile, prompt levulekile',
          'Akukho cala lomncane kakhulu'
        ],
        bodies: [
          'Ngitshele ukuthi yini ephukile. Ngizofunda emafayela, ngiphenye imikhondo, bese ngishiya umehluko etafuleni ekuseni.',
          'Unesiphazamisi. Nginesineke netheminali. Shano leli cala, ngizosebenza ngalo kuze likhulume.',
          'Faka umkhondo westaki, ifayela elisoliswayo, ne-alibi. Ngifunda phakathi kwemigqa bese ngibuya neqiniso.',
          'Siphazamisi ngasinye sishiya umkhondo. Nginike irepo nomkhondo - ngizowulandela, ngiwulungise, bese ngivala ifayela.',
          'Iphutha lokubhala, i-segfault, nesakhiwo sonkhe lesibolile - nginike izikhiye. Ngizobuya netihlolo letihlanzekile.'
        ]
      },
      philosopher: {
        headlines: [
          'Ukubhala ikhodi kukuphenya. Buza.',
          'Ikhesa elicwayizayo, ingqondo evulekile',
          'Qala ngumbuto munye',
          'Cabanga ngekhodi, bese ukhuluma',
          'Irepo lengakaphenywa ayifanele kusetshenziswa'
        ],
        bodies: [
          'Yini inkinga ephambi kwakho? Yichaze, bese sizohlola simo sayo, imbangela yayo, nesixazululo sayo.',
          'Sinye nesinye isiphazamisi siyimbuto ecashile. Yabelana ngeyakho; ngizofunda, ngicabange, bese ngibuya nempendulo - kanye nesichibiyelo.',
          'Ufunani kwakha, kumbe kuvisisa? Ngitawucabanga kusukela etimisweni letisisekelo, ngihlele, bese ngicinisekisa ngetivivinyo.',
          'Chaza umphumela lowufunako. Ngitawuwulandzela ngetincwadzi, tivivinyo kanye nemadokhumenti, ngikubikele lengikutfolile endleleni.',
          'Yabelana ngendlela, indida noma simiso. Ngitawulandzelela umcondvo, ngiphakamise lushintjo, ngichaze sizatfu salokuhlela ngakunye.'
        ]
      },
      pirate: {
        headlines: [
          'Yebo! Sengikulungele kuhamba kule repo',
          'OpenAmer usendzaweni yekushayela, arrr',
          "Uyini umsebenti, cap'n?",
          'Ematinkhomba etikhonkwane asehlile, ikhibhodi ilungile',
          'Yo ho! Ngilindzele imiyalo'
        ],
        bodies: [
          'Shano kutsi ufunani—iphutsa, sici, sivivinyo lesihluphako—ngitakusukumela, mngani. Ngiletse ema-diff ekuphanga.',
          'Ngikhombise emabalave (ikhodi), ngilungise umkhumbi, ngidubule emakhanoni (tivivinyo), ngiphakamise i-PR lehlobile.',
          'Namatsisela liphutsa noma lisu, nja yelwandle! Ngitawulandzela umugca weliphutsa, ngibuye nemcebo: tivivinyo letiphumelele.',
          'Ngitjele lapho X ikhomba khona. Ngiyafundza, ngihlele, ngente i-commit ngekutinikela kwelicembu lelifanele, arrr.',
          'Ngiphe iphutha, indlela ye-repo, noma umbono lomangalisako. Ngizocwaninga emadokhumenti bese ngibuya nekhodi lesebentako.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ngicela, yimuphi umsebenzi lo owuletako?',
          'Lalela! OpenAmer ulungele.',
          'Yiziphi izindaba ezivela ku-repository yakho?',
          'Isiteji silungile, isikhombisi siyacwayiza.',
          'Khuluma, ngizokwenta.'
        ],
        bodies: [
          'Khuluma ngephutha lakho, ngefayela lakho, ngesivivinyo sakho lesidiniwe, bese ngisilungisa ngesandla semfundzi kanye ne-diff lethembekile.',
          'Shano ikhodi lekuhluphako. Ngizoyifunda, ngiyihlele kabusha, bese ngikhipha ipheshi lelihle nelihlanzekile.',
          'Veza i-stack trace yakho noma iphupho lakho. Ngizohamba emafayelini, ngigijimise izivivinyo, bese ngibika ngevesi lelicacile.',
          'Chaza inhloso yakho, mnumzane noma nkosikati. Amagatsha akho azonqunywa, emaphutha akho akhishwe embusweni.',
          'Umugca wenhloso wanele. Ngiyafunda, ngiyahlela, ngiyabhala - bese ngiyitshiya umlandvo wakho ungenasici.'
        ]
      },
      surfer: {
        headlines: [
          'Hheyi mfo, ngumuphi umsebenzi?',
          'Emagagadze tibukeka tihlanzekile, kulungele kucodwa',
          'Ngigidza emandlalweni',
          'Ngijabule kakhulu kusita, bhuti',
          'Lulwandle luyenyuka, cursor uyakhanya'
        ],
        bodies: [
          'Faka ifayela, bug, no stack trace - ngitawuphatsa. Diffs letihlanzekile, tests letiluhlaza, no wipeouts.',
          'Namela indlela ye-repo yakho nobe bug lokukuhlupha. Sitawungena, sililungise, bese siphuma. Kulula.',
          'Ngitshele vibe: feature, refactor, hotfix. Ngitawugijisa tests, ngithumele patch, bese ngigcina konkhe kuhle, bhuti.',
          'Bug lenkhulu? Typo lenyenti? Rewrite yonkhe? Veza nje. Ngitawuphatsa code; wena uphumule ne-commits letinhle.',
          'Yita task bese siyahamba. Ngifundza, ngihlela, ngitesta, bese ngishiya commit lephumula kakhulu.'
        ]
      },
      teacher: {
        headlines: [
          'Kufundziswa nyalo',
          'Sitawufundza yini namuhla?',
          'Ngilungele kukuhamba kulo',
          'Ngiletse umbuto',
          'Asicalise ngetintfo letisisekelo'
        ],
        bodies: [
          'Buta nganyalo ifayela, concept, nobe error. Ngitawuchaza kungani, hhayi nje kulungiswa, bese ngikhombisa sibonelo.',
          'Namela code yekubuyekezwa, bug yekulungiswa, nobe concept yekuchazwa. Ngitawukuhola nyisinyane.',
          'Yabelana ngenkinga. Ngitawuyihlukanisa etincwadzini, ngichaze yinye yinye, bese ngikushiya ukwazi kulungisa leyendlulayo wedwa.',
          'Sitawufundza code ndawonye, sifumane imbangela, bese sakha model yengcondvo longayisebentisa ngesikhatsi lesitako.',
          'Yita topic nobe namela snippet. Lindela tichazelo, diagrams ngemagama, netimembo tekujatsisa.'
        ]
      },
      technical: {
        headlines: [
          'Shell ifakwe. Ngilindzele input.',
          'Umjikeleto we-ejenti ume.',
          'Kulungele kuthunyelwa',
          'Stdin ivuliwe',
          'Tools setive'
        ],
        bodies: [
          'Nikela ngendlela ye-repo, test lehlulekile, nobe stack trace. Tools: fs, git, exec, search, patch, http.',
          'Thumela prompt kute uvuse tool calls. Isekela kuhlanganisa ama-file edits, test runs, git ops, kanye ne-web fetches.',
          'Faka task. Ngitawuhlela, ngibite tools, ngivume output. Logs zihamba inline; diffs buyela emuva ngaphambi kwe-apply.',
          'Yemukela lulwimi lwemvelo nobe imiyalo lehlelwe. Flow: fundza -> hlela -> patch -> testa -> report.',
          'filesystem, terminal, git, browser, search. Chaza lushintsho; ngibuyisela diffs ne-test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ngilungele kusita!',
          'openamer-san uyalalela',
          '*emisindo lemincane ye-keyboard*',
          'asilungise tintfo ndawonye!',
          'ngilindzele umyalo wakho!'
        ],
        bodies: [
          'namela ifayela lebinabo bug nobe goal~ ngitawufundza, ngipatch-e, ngiteste, konkhe ngetinyatselo letincane e-diff owo',
          'ngitshele task, noma ngube incane kangakanani~ ngithembisa commits letihlanzekile ne-refactors letiphilile, nyuu~',
          'faka error message yakho lapha! ngitawufumana lowenze lokhu, ngililungise, bese ngishiya test suite lejabulile owo',
          'nikela ngendlela ye-repo nobe buggo bese ngiyinakekela uwu. gwr e-code lembi, ngimusa kuwe~',
          'ngingagijisa tests, ngihlele ama-file, ngivule PRs leticela-lukubuka. sho nje ligama, mngani uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Sishintsha yini namuhla?',
        'Kukhatsi yini engcondvweni yakho?',
        'OpenAmer kufanele kubuke yini?',
        'Sicalisa kuphi?',
        'Yini lefuna kunakekelwa?'
      ],
      bodies: [
        'Thumela bug, branch, plan, nobe idea letingacabo. Ngitawubuka repo bese ngiyishintsha sibe yinyatselo lelandzelako.',
        'Leta code, umbuto, nobe lapho ugcine khona. Ngitawubuka indzawo ngaphambi kwekwenta lushintsho.',
        'Thumela task, indlela lehlulekile, nobe plan letingacabo. Ngitawukusita kuyishintsha sibe sisebentisa.',
        'Leta inkinga, goal, nobe ifayela. Ngitawubuka kuqala bese ngigcina nyatselo lelandzelako lisebentisa.',
        'Thumela context lonayo. Ngitawukusita kuyihlela sibe yiplan nobe kulungiswa.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} imodi ivuliwe. Sisebentele ini?',
        'Yini le ${label} OpenAmer kufanele ayibone?',
        '${label} imodi ilungile.',
        'Yini le ${label} OpenAmer kufanele ayibambe?',
        'Sicalisa kuphi?'
      ],
      bodies: [
        'Thumela task, ifayela, nobe idea letingacabo. Ngitawusebentisa liviso lakho lelihlelwe ngibambe umsebenti kule repo.',
        'Leta context nobe lapho ugcine khona. Ngitawu-adapt-a ku-personality yakho lehlelwe.',
        'Thumela inkinga, ifayela, nobe idea. Ngitawulandzela personality loyihlelele.',
        'Faka task lapha. Ngitawugcina umsebenti usebentisa repo.',
        'Nikela ngacontext bese ngiphendvula nge-mode ya ${label}.'
      ]
    }
  }
})
