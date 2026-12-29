import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ts — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ts = defineLocale({
  keybinds: {
    actions: {
      'view.showTerminal': 'Fula bohlomeli',
      'view.newTerminal': 'Funda bohlomeli',
      'view.nextTerminal': 'Bohlomeli bokuqhela',
      'view.prevTerminal': 'Bohlomeli bokuqhela kwesibili',
      'view.closeTerminal': 'Fula bohlomeli',
      'view.terminalSelection': 'Thoma bohlomeli bokuhlola kubaqhuba',
      'view.closeTab': 'Fula tabe',
      'view.reopenTab': 'Dala tabe edlondlo',
      'view.flipPanes': 'Hlama sidebar side',
      'appearance.toggleMode': 'Fula mela / mohlomeli',
      'profile.default': 'Hlama profile yamandla',
      'profile.switch.1': 'Hlama profile 1',
      'profile.switch.2': 'Hlama profile 2',
      'profile.switch.3': 'Hlama profile 3',
      'profile.switch.4': 'Hlama profile 4',
      'profile.switch.5': 'Hlama profile 5',
      'profile.switch.6': 'Hlama profile 6',
      'profile.switch.7': 'Hlama profile 7',
      'profile.switch.8': 'Hlama profile 8',
      'profile.switch.9': 'Hlama profile 9',
      'profile.switch.10': 'Hlama profile 10',
      'profile.switch.11': 'Hlama profile 11',
      'profile.switch.12': 'Hlama profile 12',
      'profile.switch.13': 'Hlama profile 13',
      'profile.switch.14': 'Hlama profile 14',
      'profile.switch.15': 'Hlama profile 15',
      'profile.switch.16': 'Hlama profile 16',
      'profile.switch.17': 'Hlama profile 17',
      'profile.switch.18': 'Hlama profile 18',
      'profile.next': 'Hlama profile bokuqhela',
      'profile.prev': 'Hlama profile bokuqhela kwesibili',
      'profile.toggleAll': 'Fula ukuhlola wos profiles',
      'profile.create': 'Qeda profile',
      'composer.send': 'Thoma iminiso',
      'composer.newline': 'Funda loli',
      'composer.steer': 'Thoma inkhondo edlondlo',
      'composer.queue': 'Qeba iminiso',
      'composer.sendQueued': 'Thoma inkhondo yesibili yeqeba',
      'composer.mention': 'Sithatha amafayili, amakhomisho, nezinyathelo zazo',
      'composer.slash': 'Palette yamashini',
      'keybinds.openPanel': 'Ala kɔpɔrɔti',
      'nav.commandPalette': 'Ala paleti ya komando',
      'nav.commandCenter': 'Ala ntɔntɔrɛ ya komando',
      'nav.settings': 'Ala seetings',
      'nav.profiles': 'Ala profiɛ',
      'nav.skills': 'Ala sikaɾo',
      'nav.messaging': 'Ala mbozameli',
      'nav.artifacts': 'Ala arikti',
      'nav.cron': "Ala imijelo yamisiɛl'e",
      'nav.agents': 'Ala agɛntɛ',
      'session.new': 'Sesino sa novɛ',
      'session.newTab': 'Tabla sa novɛ sesino',
      'session.newWindow': 'Fɔntɔrɛ sa novɛ',
      'session.next': 'Sesino sa pɔlɛ',
      'session.prev': 'Sesino sa tɔntɔ',
      'session.slot.1': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 1',
      'session.slot.2': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 2',
      'session.slot.3': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 3',
      'session.slot.4': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 4',
      'session.slot.5': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 5',
      'session.slot.6': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 6',
      'session.slot.7': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 7',
      'session.slot.8': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 8',
      'session.slot.9': 'Shɔntɔ tɔntɔ sa sesino sa nyɔ 9',
      'session.focusSearch': 'Sɛrɛ sesino',
      'session.togglePin': 'Pini / tɔntɔla sesino yamɔ',
      'workspace.newWorktree': 'Fɔntɔrɛ ya wokrɛe',
      'composer.focus': 'Fokɔsa kompɔza',
      'composer.modelPicker': 'Ala pickɛrɛ ya modɛl',
      'composer.voice': 'Bɔla / tɔla mafɔlɔ ya vui',
      'view.toggleSidebar': 'Shɔntɔla nakɔnithi ye sesino',
      'view.toggleRightSidebar': 'Shɔntɔla fɔntɔrɛ ye bɔbɔ',
      'view.toggleReview': 'Shɔntɔla pane ya raviwɛ',
      'view.showFiles': 'Bɔbɔ ye fɔntɔrɛ',
      'composer.help': 'Mpfuno wo hatlisa',
      'composer.history': 'Cinca popover / matimu',
      'composer.cancel': 'Pfala popover Â· tshika ku fambisa'
    },
    set: 'Seta',
    categories: {
      composer: 'Kompɔza',
      profiles: 'Profiɛ',
      session: 'Sesino',
      navigation: 'Nakɔnithi',
      view: 'Vui'
    },
    title: 'Switlhari swa khibodo',
    search: 'Lavisisa switlhari…',
    rebind: 'Bopha nakambe',
    reset: 'Pfuxela eka ntolovelo',
    resetAll: 'Pfuxela hinkwaswo',
    pressKey: 'Tshikelela khibodo…',
    subtitle: open => `Tika shortcut leswaku u tlula nga yona · ${open} u pfumela panel leyi.`,
    conflictWith: label => `Na yona boha go “${label}”`
  },
  settings: {
    model: {
      model: 'Modeli',
      applying: 'Aplikating...',
      defaultsLabel: 'Dumelwa',
      reasoning: 'Rethinking',
      reasoningOff: 'Vakwe',
      defaultsFailed: 'Faka vumelana vamodeli vamodeli',
      auxiliaryTitle: 'Modeli abaphambili',
      resetAllToMain: 'Faka zonke kumodeli wamandla',
      auxiliaryDesc:
        'Imisebenzi yabaphambili ikhuphe kumodeli wamandla. Beka modeli abaphambile kunoma iyiphi imisebenzi ukuze uqobelwe.',
      setToMain: 'Faka kumodeli wamandla',
      change: 'Shintsha',
      autoUseMain: 'auto · sebentisa modeli wamandla',
      providerDefault: '(mphepo dumelwa)',
      fallbackAdd: 'Faka isivumbure',
      fallbackEmpty:
        'Hoyo akho isivumbure modeli — kumodeli wamandla uyisetshenziselwa ngaphandle kwezinye izenzela ukuba kufanele.',
      notInCatalog: 'akwakho kuyena mphepo yamodeli — amalungelo angadlala esivumbure.',
      tasks: {
        vision: {
          label: 'Bukhulu',
          hint: 'Ukuskena isithombe'
        },
        web_extract: {
          label: 'Ukuhlola webhizinisi',
          hint: 'Ukwahlola ikhasi'
        },
        compression: {
          label: 'Ukugcina',
          hint: 'Ukugcina umongo'
        },
        skills_hub: {
          label: 'Ibhokisi labafundile',
          hint: 'Isikhathi sokufuna isifundo'
        },
        approval: {
          label: 'Umbhalo wokuvuma',
          hint: 'Sokuvuma okuyingqayi'
        },
        mcp: {
          hint: 'Isihlelo somoya esivumbure esivumbure',
          label: 'MCP'
        },
        title_generation: {
          label: 'Ukwahlola isihloko',
          hint: 'Izihloko zemininingo'
        },
        curator: {
          label: 'Umncintiseli',
          hint: 'Ukwahlola isifundo sokusetshenziswa'
        }
      },
      loading: 'Ku layicha vuhlanganisi bya modolo...',
      appliesDesc:
        'Swi tirha eka tisessiono letintshwa. Tirhisa mphikeli wa modolo eka composer ku cinca hi ku hatlisa chat leyi tirhaka.',
      provider: 'Muphakeli',
      moaDesc:
        "Lulamisa presets tika leyi a nga humeleleka eka models ta ka ha Mixture of Agents provider. Aggregator i model ya nkoka — u runa ntho hinkwato ya tool loop naswona n'hani ya mali ya run i billewa eka provider ya yena.",
      staleAux: (count, names, provider) =>
        `${count} ntirho lowu pfunetaka${count === 1 ? '' : 's'} (${names}) wa ha tirha eka ${provider}, a hi modelo ya wena ya masungulo.`,
      otherProviders: 'providers tika',
      setDefault: 'Beka njhongo',
      addPreset: 'Heta preset',
      addReference: 'Heta model ya referensi',
      aggregator: 'Muhlanganisi'
    },
    providers: {
      connectAccount: 'Faka ikhonto',
      haveApiKey: 'Unayo nesisu esiyisihloko esiyisihloko?',
      intro:
        'Faka ikhonto nesisu esiyisihloko esiyisihloko — akho nesisu esiyisihloko esiyisihloko esiyisihloko. OpenAmer ikhuphe isivumbure sebhizininisi kwakho, lapho kufunekile khona kukho.',
      connected: 'Kufakwe',
      collapse: 'Faka ikhonto',
      connectAnother: 'Faka mphepo enye',
      otherProviders: 'Imithetho enyaya',
      disconnect: 'Faka ikhonto',
      disconnectInTerminal: 'Tlhukanisa (swi endla komando yo susa eka terminal)',
      removedTitle: 'Akhawunti yi susiwile',
      noProviderKeys: 'Ku hava tihlometo ta API ta muhaxi leti kumekaka.',
      searchKeys: 'Lava vahaxi…',
      noKeysMatch: 'A ku na vahaxi lava twananaka na mpfuxeto wa wena.',
      localEndpoint: {
        title: 'Endpoint ya laha / yo hlawuleka',
        description:
          "Veka OpenAmer eka endpoint yihi kumbe yihi leyi twananaka na OpenAI (Zyphra, vLLM, llama.cpp, Ollama, swin'we)."
      },
      loading: 'Ku paka vahaxi...',
      removeConfirm: provider => `Sula ${provider}?`,
      removeExternalGeneric: provider => `${provider} yi lawuriwa hi CLI ya yona — yi suse kwalaho.`,
      removeKeyManaged: provider => `${provider} yi lulamisiwile hi xilotlelo xa API. Yi suse eka Swilotlelo swa API.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} bağlantısını kes? Kimlik bilgilerini temizlemek için terminalde "${command}" komutu çalıştırılır.`,
      removeTerminalRunning: provider => `Terminalde ${provider} bağlantı kesme işlemi çalıştırılıyor…`,
      removedMessage: provider => `${provider} yi susiwile.`,
      failedRemove: provider => `${provider} kaldırılamadı`
    },
    appearance: {
      pet: {
        intro:
          'Amukela mascot ya petdex leyi papamalaka ehenhla ka app naswona yi hlamula leswi OpenAmer yi swi endlaka — yi tsutsuma loko switirhisiwa swi tirha, yi tlanga hi ntsako loko ku humelela, yi nyama loko ku va ni swihoxo.',
        restartHint:
          'Swifuwo swi lava ku sunguriwa nakambe hi ku hatlisa — app leyi tirhaka yi sungule ku nga si engetiwa xiphemu lexi. Tshika u tlhela u pfule OpenAmer, kutani u vuya la.',
        on: 'Tirha',
        off: 'Dzima',
        scaleTitle: 'Sayizi',
        scaleDesc: 'Cinca sayizi ya mascot leyi papamalaka. Yi tirha hinkwako hi ku hatlisa.',
        roamTitle: 'Buma',
        roamDesc: 'Tshika xifuwo xi bumabuma endzeni ka windu hi xoxe loko xi nga endli nchumu.',
        chooseTitle: 'Hlawula xifuwo',
        chooseDesc: "Ku hlawula xin'we swi xi hloma (loko swi laveka) naswona swi xi endla xi tirha.",
        searchPlaceholder: 'Lava swifuwo…',
        unreachable:
          'A swi kotekanga ku fikelela galari ya petdex. Kambisisa vuhlanganisi bya wena ivi u pfule tluka leri nakambe.',
        installedTag: 'yi hlomiwile',
        generatedTag: 'Yi endliwe',
        deleteBody: 'Leswi swi susa xifuwo hilaha ku nga heriki — a xi nge hlomiwi nakambe.',
        deleteConfirm: 'Susa',
        renameTitle: 'Cinca vito ra xifuwo',
        renamePlaceholder: 'Thya vito ra xifuwo xa wena',
        renameSave: 'Hlayisa',
        noneAvailable: 'A ku na swifuwo leswi nga tirhisiwaka sweswi.',
        turnOnFailed: 'A swi kotekanga ku tirhisa xifuwo.',
        turnOffFailed: 'A swi kotekanga ku dzima xifuwo.',
        title: 'Xifuyiwa',
        noMatch: query => `A ku na pets ya humana na "${query}".`,
        countCapped: (cap, total) => `Ku tshama ${cap} eka ${total} — tsala leswaku u hoxa.`,
        count: n => `${n} swifuwana${n === 1 ? '' : 's'}.`,
        uninstall: name => `Sula ${name}`,
        delete: name => `Susa ${name}`,
        deleteTitle: name => `Sula ${name}?`,
        rename: name => `Vula ${name}.`,
        exportPet: name => `Rhumela ${name} ehandle`,
        adoptFailed: slug => `A ku ponoketsa ${slug}`,
        uninstallFailed: slug => `A ku ponoketsa ku sula ${slug}`,
        renameFailed: slug => `A ku ponoketsa ku vula ${slug}.`,
        exportFailed: slug => `A ku ponoketsa ku rhendzelela ${slug}`
      },
      title: 'Mavonelo',
      intro:
        'Leri i swilaviso swa vonele swa desikithopo ntsena. Modo yi lawula ku pfunyuka; theme yi lawula palete ya mihlovo na xivumbeko xa fasete ya mbulavulo.',
      colorMode: 'Modo wa mihlovo',
      colorModeDesc: 'Hlawula modo lowu tiyeke kumbe tshika OpenAmer yi landzelela xinawu xa sisiteme ya wena.',
      toolViewTitle: 'Ku vonisa ku vitana tool',
      toolViewDesc: 'Xikokelo xi tumbeta swilo swa ximfumo swa tool; Xitekiniki xi kombisa input/output hinkwayo.',
      uiScaleTitle: 'Xikalo xa UI',
      translucencyTitle: 'Ku vonakala ka fasitere',
      translucencyDesc: 'Vona desikithopo ya wena hi fasitere hinkwayo. macOS na Windows ntsena.',
      backdropTitle: 'Xifunengeto xa mbulavulo',
      backdropDesc: 'Xifaniso xa xihaxa xo phuphuka lexi nga le ndzhaku wa mbulavulo.',
      embedsTitle: 'Swiendlisi swa le xikarhi',
      embedsDesc:
        "Swivonisi swa le mahlweni swa masayiti ya vunharhu (YouTube, X, …) swa layicha. Vutisa yi kombisa xivonisi xa nkarhi kufikela loko u pfumelela xin'we na xin'we; Nkarhi hinkwawo yi swi layicha hi ku tiswikela; Tima yi hlayisa swihlanganisi swo olova.",
      embedsAsk: 'Vutisa',
      embedsAlways: 'Nkarhi hinkwawo',
      embedsOff: 'Tima',
      product: 'Xikokelo',
      productDesc: 'Mintirho ya tool leyi olovaka eka vanhu hi swifinyeti.',
      technical: 'Xitekiniki',
      technicalDesc: 'Katsa args/results ta tool ta ximfumo na vuxokoxoko bya le hansi.',
      themeTitle: 'Xivumbeko',
      themeDesc: 'Tipalete ta desikithopo ntsena. Modo lowu hlawuriweke wu tirhisiwa ehenhla.',
      installTitle: 'Nghenisa ku suka eka VS Code',
      installDesc:
        'Nametela id ya extension ya Marketplace (xikombiso dracula-theme.theme-dracula) ku hundzula theme ya mihlovo ya yona yi va palete ya desikithopo.',
      installButton: 'Nghenisa',
      installing: 'Ku nghenisa…',
      installError: 'A swi kotekanga ku nghenisa theme yoleyo.',
      removeTheme: 'Susa theme',
      importedBadge: 'Yi nghenisiwile',
      installPlaceholder: 'muhumelerisi.ndlandlamuxo',
      uiScaleDesc: (percent: number) =>
        `Uygulamanın tamamındaki metinleri ve kontrolleri ölçeklendirir. Cmd/Ctrl ile +, - ve 0 tuşları da çalışır. Güncel: %${percent}.`,
      embedsReset: (count: number) => `Tlherisela ${count} leswi pfumeleriweke ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Hlayisile eka profile ya ${profile} — profile yin'wana i ta hlayisa theme ya yona.`,
      installed: name => `Ashiye “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Neon green ematsonghana — terminal ya matrix',
        ember: 'Crimson ya titimela ni bronze — mfumulo ya forge',
        midnight: 'Blue-violet ya leha ka swaka',
        mono: 'Grayscale ya hlanhla — nkoka na ku kongoma',
        openamer: 'Neutrals ya glass ni blue ya OpenAmer',
        'openamer-2026': 'Mampgrey e a ndlopha, swikundla e phepha, composer ya pilha — 2026 standard',
        slate: "Blue e phepha ya slate — theme ya n'wini ya vukondzisi",
        'openamer-2027': 'Layi papapier kanvases, obisidi daka, nwe blue signal — yi 2027 standard'
      },
      themeSearchPlaceholder: 'Tindzisa ematimu yotana eka VS Code Marketplace…',
      themeMarketplaceTag: 'Eka VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Vhezheni a yi kumeki',
      updates: 'Timpfuxetelo',
      checkNow: 'Kambisisa sweswi',
      checking: 'Ku kambisisa…',
      seeWhatsNew: 'Vona leswintshwa',
      updateNow: 'Pfuxetela sweswi',
      releaseNotes: 'Matsalelo ya vhezheni',
      onLatest: 'U eka vhezheni yo hetelela.',
      installing: 'Mpfuxetelo wu le ku hlomiweni sweswi.',
      cantUpdate: 'Vhezheni leyi a yi nge koti ku ti pfuxetela endzeni ka app.',
      cantReach: 'A hi kotekanga ku fikelela sevha ya mpfuxetelo.',
      tapCheck: 'Tikita "Kambisisa sweswi" ku lava timpfuxetelo.',
      justNowSuffix: '· sweswi',
      automaticUpdates: 'Timpfuxetelo to tirha hi xoxe',
      automaticUpdatesDesc:
        "OpenAmer yi kambisisa timpfuxetelo hi xoxe endzhaku naswona yi ku tivisa loko yin'we yi lulamile.",
      never: 'ni siku',
      justNow: 'sweswi',
      heading: 'OpenAmer Desikithopo',
      version: value => `Nkandziyiso ${value}`,
      updateReady: count =>
        `Mpfuxeto lowuntshwa wu lunghekile (wu katsa ku cinca ka ${count}${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Hlayisile nga ${age}`,
      branchCommit: (branch, commit) => `Dal ${branch} · Commit ${commit}`,
      minAgo: count => `Timinete ta ${count} leti hundzeke`,
      hoursAgo: count => `${count} wa tiawara leti hundzeke`,
      daysAgo: count => `${count} wa masiku lama hundzeke`
    },
    searchPlaceholder: {
      keys: 'Lavisisa tikhii ta API...',
      mcp: 'Lavisisa tiseva ta MCP...',
      sessions: 'Lavisisa tisessioni leti hlayisiweke...',
      about: 'Mayelana na OpenAmer Desktop',
      config: 'Lava swivumbeko...',
      gateway: 'Vuhlanganisi bya Gateway...'
    },
    modeOptions: {
      light: {
        label: 'Ku vonakala',
        description: 'Tifasete to pfunyuka ta desikithopo'
      },
      dark: {
        label: 'Nyama',
        description: 'Ndhawu yo tirhela yo nga pfunyuki'
      },
      system: {
        label: 'Sisiteme',
        description: 'Landzelela xivumbeko xa OS'
      }
    },
    mcp: {
      reloadFailed: 'Ku pfuxeta MCP swi tsandzekile',
      savedTitle: 'Sevara ya MCP yi hlayisiwile',
      newServer: 'Sevara leyintshwa',
      reload: 'Pfuxeta MCP',
      reloading: 'Ku pfuxeta...',
      emptyTitle: 'A ku na tisevara ta MCP',
      emptyDesc: 'Engeta sevara ya stdio kumbe HTTP ku kombisa switirhisiwa swa MCP.',
      disabled: 'swi sivelisiwile',
      editServer: 'Hlela sevara',
      name: 'Vito',
      serverJson: 'JSON ya sevara',
      remove: 'Susa',
      saveServer: 'Hlayisa sevara',
      test: 'Ringeta vuhlanganisi',
      testing: 'Ku ringeta...',
      testFailed: 'Vuhlanganisi byi tsandzekile',
      tabServers: 'Tisevara',
      tabCatalog: 'Khatalogi',
      catalogLoading: 'Ku layicha khatalogi ya MCP...',
      catalogLoadFailed: 'Khatalogi ya MCP yi tsandzekile ku layicha',
      catalogEmpty: 'A ku na swilo swa khatalogi.',
      catalogInstalled: 'Swi vekiwile',
      catalogEnabled: 'Swi pfumeleliwe',
      catalogNeedsInstall: 'Swi lava ku akiwa',
      catalogInstall: 'Veka',
      catalogInstalling: 'Ku veka...',
      catalogEnvRequired: 'Tata tintikelo leti lavekaka u nga si veka.',
      statusConnecting: 'Ku hlanganisa…',
      statusNeedsAuth: 'Swi lava ku tiyisisiwa',
      statusError: 'Xihoxo',
      statusOff: 'Dzimile',
      allServers: 'Tisevara hinkwato',
      authenticatedTitle: 'Swi tiyisisiwile',
      waitingForBrowser: 'Ku rindzela bhurawuza…',
      authenticate: 'Tiyisisa',
      unsavedConnect: 'A swi hlayisiwangi — hlayisa mcp.json ku hlanganisa.',
      noOutput: 'A ku na mbuyelo.',
      saveFailed: 'Ku hlayisa ku tsandzekile',
      removeFailed: 'Ku susa ku tsandzekile',
      gatewayUnavailableTitle: 'Gateway a yi kumeki',
      gatewayUnavailableMessage: 'Tlhamo gateway nakambe u nga si paka MCP nakambe.',
      reloadedTitle: 'Switirhisiwa swa MCP swi pakiwe nakambe',
      reloadedMessage: 'Matsalwa ya switirhisiwa leswintshwa ya tirha eka ti-turn letintshwa.',
      loading: 'Ku layisha MCP servers...',
      failedLoad: 'Ku layisha MCP config ku tsandzekile.',
      nameRequiredTitle: 'Vito ra laveka.',
      nameRequiredMessage: 'Nyika sevha leyi ya MCP khiyi ya xilulamiso.',
      objectRequired: 'Xilulamiso xa sevha xi fanele ku va xilo xa JSON.',
      invalidJson: 'MCP JSON leyi nga rikahi.',
      savedMessage: name => `${name} yi sungula ku tirha endzhaku ko layicha MCP nakambe.`,
      testOk: count => `Ku hlanganisiwile — ${count} wa switirhisiwa${count === 1 ? '' : 's'} swa kumeka`,
      enableServer: name => `Enables ${name}`,
      disableServer: name => `Disables ${name}`,
      serverEnabled: name => `${name} yi pfuriwile — yi tirha eka swiyenge leswintshwa.`,
      serverDisabled: name => `${name} yi pfariwile — yi tirha eka swiyenge leswintshwa.`,
      toggleFailed: name => `${name} değiştirilemedi`,
      catalogInstallStarted: name => `${name} yükleniyor... tamamlandığında yeni oturumlar için geçerli olur.`,
      catalogInstallFailed: name => `${name} yüklenemedi`,
      catalogEnvPrompt: name => `${name} yi lava vuxokoxoko byo nghena`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} yi pfuriwile`,
      authenticatedMessage: (server, count) => `${server}: switirhisiwa swa ${count}`,
      enableTool: tool => `Enables ${tool}`,
      disableTool: tool => `Disables ${tool}`
    },
    config: {
      none: 'A ku na',
      noneParen: '(a ku na)',
      builtinOnly: 'Ya ngaphakathi ntsena',
      notSet: 'A swi vekiwe',
      commaSeparated: 'matsalwa lama hambanyisiweke hi tikoma',
      loading: 'Ku layicha matsalelo ya OpenAmer...',
      emptyTitle: 'A ku na leswi lulamisiwaka',
      emptyDesc: 'Xiphemu lexi a xi na swilulamisi leswi lulamisiwaka.',
      failedLoad: 'Swilulamisi swi tsandzekile ku layicha',
      autosaveFailed: 'Ku hlayisa hi xiyimo ku tsandzekile',
      imported: 'Vheyini yi nghenisiwile',
      invalidJson: 'JSON ya vheyini a yi tirhiki',
      keepAwakeTitle: 'Hlayisa khompyuta yi pfungele',
      keepAwakeDesc:
        'Tshika muchini lowu wu etlela leswaku mintirho yo leha kumbe ya vusiku yi ya emahlweni. Xikrini xi nga ha dzima.'
    },
    credentials: {
      pasteKey: 'Nametela khiyi',
      optional: 'A yi boheki',
      enterValueFirst: 'Nghenisa ntikelo ku sungula.',
      couldNotSave: 'A swi kotangi ku hlayisa khredensiale.',
      remove: 'Susa',
      getKey: 'Kuma khiyi',
      saving: 'Ku hlayisa',
      pasteLabelKey: label => `Bamisa ${label} key`
    },
    envActions: {
      credentialActions: 'Mintirho ya khredensiale',
      manageInKeys: 'Lawula eka Tikhii ta API',
      docs: 'Tidokumente',
      hideValue: 'Fihla ntikelo',
      revealValue: 'Paluxa ntikelo',
      replace: 'Siva',
      set: 'Veka',
      clear: 'Sula',
      actionsFor: label => `Miyito ya ${label}`
    },
    gateway: {
      loading: 'Ku layicha swilulamisi swa gateway...',
      unavailableTitle: 'Swilulamisi swa gateway a swi kumeki',
      unavailableDesc: 'Bloro ya IPC ya desikithopo a yi paluxi swilulamisi swa gateway.',
      title: 'Nxhumo wa Gateway',
      envOverride: 'Ku cinca ka env',
      intro:
        "OpenAmer Desktop yi sungula gateway ya yona ya laha kaya hi ntolovelo. Tirhisa gateway ya le kule loko u lava leswaku app leyi yi lawula backend ya OpenAmer leyi tirhaka kale eka muchini wun'wan'wa kumbe endzhaku ka proxy leyi tshembiwaka. Hlawula profile leyi nga laha hansi ku yi nyika host ya yona ya le kule.",
      appliesTo: 'Swi tirha eka',
      allProfiles: 'Tiprofayili hinkwato',
      defaultConnection: "Nxhumo wa ntolovelo eka profil yin'wana ni yin'wana leyi nga riki na ku cinca ka yona.",
      envOverrideTitle: 'Tivhariyaboli ta mazinghenelo ti lawula sesheni leyi ya desikithopo.',
      envOverrideDesc:
        'Susa OPENAMER_DESKTOP_REMOTE_URL na OPENAMER_DESKTOP_REMOTE_TOKEN ku tirhisa setting leyi hlayisiweke laha hansi.',
      modeTitle: 'Muxaka wa vuhlanganisi',
      localTitle: 'Gediwayi ya le kaya',
      localDesc:
        'Sungula bekhendi ya xihundla ya OpenAmer eka localhost. Loku i xivumbeko xa masungulo naswona yi tirha handle ku nga ri na inthanete.',
      inheritTitle: 'Tirhisa gediwayi ya masungulo',
      inheritDesc: 'Susa ku cinca ka phurofayili leyi ivi u tirhisa vuhlanganisi bya masungulo.',
      remoteTitle: 'Gediwayi ya le kule',
      remoteDesc: 'Hlanganisa shele leyi ya desikithopo eka bekhendi ya OpenAmer ya le kule.',
      remoteAuthHint:
        'Magediwayi ya ku hlayisiwa ma tirhisa OAuth kumbe vito ra mutirhisi na phasiwede; ya ku tihlayisela yi nga tirhisa thokini ya seshini.',
      cloudDesc:
        'Nghena kambe eka OpenAmer Cloud ivi u hlawula eka maajente ya le akhawunti ya wena — a ku na URL leyi u faneleku yi namarhela.',
      cloudSignIn: 'Nghena eka OpenAmer Cloud',
      cloudSignedIn: 'U nghenile eka OpenAmer Cloud',
      cloudNeedsSignIn: 'Nghena eka OpenAmer Cloud ku kuma maajente ya le akhawunti ya wena.',
      cloudSignedInDesc: 'U nghenile. Hlawula ajente ehansi; seshini yi tihluvukisa hi yoxe.',
      cloudAgentsTitle: 'Maajente ya wena',
      cloudOrgPickerTitle: 'Hlawula nhlangano',
      cloudOrgSelect: 'Hlawula',
      cloudOrgChange: 'Cinca nhlangano',
      cloudLoadingAgents: 'Ku layicha ti-agent ta wena…',
      cloudNoAgents: {
        before: "A ku na ti-agent leti kumekeke eka akhawunti leyi. Tumbuluxa yin'we eka",
        linkText: 'OpenAmer phothali',
        after: ', endzhaku u pfuxeta.'
      },
      cloudRefresh: 'Pfuxeta',
      cloudConnect: 'Hlanganisa',
      cloudConnecting: 'Ku hlanganisa…',
      cloudDiscoverFailed: 'A swi kotekanga ku layicha ti-agent ta OpenAmer Cloud ta wena',
      cloudConnectFailed: 'A swi kotekanga ku hlanganisa na agent yoleyo',
      cloudSignInFailed: 'Ku nghena eka OpenAmer Cloud ku tsandzekile',
      cloudSignedOutTitle: 'U humile eka OpenAmer Cloud',
      cloudSignedOutMessage: 'Sesini ya OpenAmer Cloud yi susiwile.',
      cloudConnectedTitle: 'Hlanganisiwile',
      cloudConnectedPill: 'Hlanganisiwile',
      cloudAgentProvisioning: 'Ku lungiselela…',
      openLogs: 'Pfula tilogi',
      incompleteTitle: 'Giyeti yo le kule ayi hetisekanga',
      incompleteSignIn: 'Nghenisa URL yo le kule ni ku sayina u nga si cincela eka le kule.',
      incompleteToken: 'Nghenisa URL yo le kule ni tokeni ya sesini u nga si cincela eka le kule.',
      incompleteSignInTest: 'Nghenisa URL yo le kule ni ku sayina u nga si ringeta.',
      incompleteTokenTest: 'Nghenisa URL yo le kule ni tokeni ya sesini u nga si ringeta.',
      enterUrlFirst: 'Nghenisa URL yo le kule ku sungula.',
      restartingTitle: 'Ku hlanganisa giyeti ku ta sungula nakambe',
      savedTitle: 'Swilulami swa giyeti swi hlayisiwile',
      restartingMessage:
        'OpenAmer Desktop yi ta hlanganisa nakambe yi tirhisa swilulami leswi hlayisiweke — shell yi sala yi pfulekile.',
      savedMessage: 'Swi hlayiseriwe ku sungula nakambe loku landzelaka.',
      reachableTitle: 'Giyeti yo le kule yi fikeleleka',
      signedOutTitle: 'U humile',
      signedOutMessage: 'Sesini ya giyeti yo le kule yi basisiwile.',
      failedLoad: 'Swi tsandzekile ku layicha swilulami swa giyeti',
      signInFailed: 'Ku sayina ku tsandzekile',
      signOutFailed: 'Ku huma ku tsandzekile',
      testFailed: 'Ku ringa giyeti yo le kule ku tsandzekile',
      applyFailed: 'Ku tsandzekile ku tirhisa swilulami swa giyeti',
      saveFailed: 'Ku tsandzekile ku hlayisa swilulami swa giyeti',
      remoteUrlTitle: 'URL ya le kule',
      remoteUrlDesc:
        'URL ya masungulo ya backend ya dashboard ya le kule. Ti-prefix ta ndlela ta seketeliwa, xikombiso /openamer.',
      probing: 'Ku kambela ndlela leyi gateway leyi yi tiyisisa ha yona…',
      probeError:
        'A hi si fikeleli gateway leyi sweswi. Kambela URL — ndlela ya vumbhoni yi ta humelela loko yi hlamula.',
      signedIn: 'U nghenile',
      signIn: 'Nghena',
      signOut: 'Huma',
      authTitle: 'Ku tiyisisa',
      authSignedInPassword:
        'Gateway leyi yi tirhisa vito ra mutirhisi ni phasiwedi. U nghenile; seshini yi tihlaziya hi yoxe.',
      authSignedInOauth: 'Gateway leyi yi tirhisa OAuth. U nghenile; seshini yi tihlaziya hi yoxe.',
      authNeedsPassword:
        'Gateway leyi yi tirhisa vito ra mutirhisi ni phasiwedi. Nghena ku pfumelela app leyi ya desktop.',
      tokenTitle: 'Token ya seshini',
      tokenDesc:
        'Token ya seshini ya dashboard leyi tirhisiwaka eka REST ni WebSocket. Siya wu ri hava ku hlayisa token leyi hlayisiweke.',
      savedToken: 'Swi hlayisiwile',
      pasteSessionToken: 'Nametela token ya seshini',
      testRemote: 'Ringeta le kule',
      saveForRestart: 'Hlayisa ku ya eka restart leyi landzelaka',
      saveAndReconnect: 'Hlayisa ni ku hlanganisa nakambe',
      diagnostics: 'Swikambelo',
      diagnosticsDesc:
        'Paluxa desktop.log eka mufambisi wa tifayili wa wena — swa pfuna loko gateway yi tsandzeka ku sungula.',
      sshTitle: 'Xhumana hi SSH',
      sshDesc:
        'OpenAmer yi sunguriwa eka mupfuni wo kule hi SSH ivi yi hundziseriwa eka app leyi — a ku na nchumu wo sungula kumbe wo tivisa wexe. Swi lava mfikelelo wa SSH hi key lowu tirhaka eka host.',
      sshTrustHint: 'Host key yo sungula leyi humaka yi tiyisiwa ni ku piniwa; ku cinca endzhaku swi ta tsandzeka.',
      sshHostTitle: 'Mupfuni',
      sshHostDesc: 'user@host, kumbe alias ya Host eka ~/.ssh/config.',
      sshHostPick: 'Hlawula mupfuni…',
      sshHostPickTitle: 'Mupfuni',
      sshHostPickDesc: 'Alias ya Host eka ~/.ssh/config, kumbe Yihlawuriwe ku yi tayipha.',
      sshHostCustom: 'Yihlawuriwe (nghenisa hi mavoko)…',
      sshUserTitle: 'Mutirhisi',
      sshUserDesc: 'Ntsena = ~/.ssh/config kumbe mutirhisi wa wena wa sweswi.',
      sshUserPlaceholder: 'ku suka eka ~/.ssh/config',
      sshPortDesc: 'Ntsena = 22 kumbe port ya ~/.ssh/config.',
      sshKeyTitle: 'Fayili ya vutivi',
      sshKeyDesc: 'Ndhawu ya key yo hlawuleka. Ntsena = ssh-agent kumbe ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Ndhawu ya OpenAmer (hi ku hlawula)',
      sshOpenAmerPathDesc: 'Ndhawu hinkwayo ya binary ya openamer ya kule. Ntsena = kuma hi yoxe.',
      sshOpenAmerPathPlaceholder: 'Kuma hi yoxe',
      sshTestConnection: 'Ringeta SSH',
      sshPortTitle: 'Porto',
      sshConnect: 'Xhumana',
      sshButtonsHint: 'Hlayisa swi tirha eka ku sungula loku landzelaka. Xhumana swi tlhela swi xhumana sweswi.',
      sshIncompleteHost: 'Nghenisa host ya SSH u nga si xhumana.',
      sshErrUnreachable:
        'A hi swi kotangiki ku fikelela host yoleyo hi SSH. Kambisisa host, porto ni netiweke ya wena.',
      sshErrAuth:
        'Ku tiyisisa SSH ku tsandzekile. Layisha key ya wena eka ssh-agent (ssh-add) kumbe veka IdentityFile eka ~/.ssh/config — OpenAmer tirhisa ssh handle ku nga va na mbhovisi.',
      sshErrHostKey:
        'Key ya host yi CINCILE ku sukela loko u xhumana ro hetelela. Tiyisisa leswaku swi languteriwile, kutani tirhisa ssh-keygen -R <host> u tlhela u xhumana.',
      sshErrNotInstalled:
        'OpenAmer a yi vekiwi eka host ya le kule. Yi veka kona (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) kumbe veka ndlela ya OpenAmer.',
      sshErrPlatform:
        'Platiformu ya le kule a yi seketeliwi. Modi ya SSH ya OpenAmer Desktop yi seketela host ta le kule ta Linux, macOS ni Windows.',
      sshErrTimeout: 'Nkarhi wa xihlanganiso xa SSH wu herile. Host yi nga ha fikeleleki kumbe yi etlele.',
      sshErrUpdateRequired: 'Hluvukisa OpenAmer eka host ya le kule u nga si xhumana hi Desktop SSH.',
      sshErrUnknown: 'Xihlanganiso xa SSH xi tsandzekile.',
      cloudTitle: 'OpenAmer Gute',
      cloudSignInTitle: 'OpenAmer Gute',
      profileConnection: profile =>
        `Connection yo titika loko “${profile}” hi active profile. Kuma Use default gateway leswaku u sukela override ya yona.`,
      cloudOrgRole: role => `Rol: ${role}`,
      cloudConnectedTo: name => `${name} adresine bağlandı.`,
      cloudStatusLabel: status => `Xiyimo: ${status}`,
      signInWith: provider => `Khumana ngop ${provider}`,
      authNeedsOauth: provider =>
        `Gateway leyi i titika OAuth. Khumana ngop ${provider} leswaku u lumelisa app leyi ya desktop.`,
      existingToken: value => `Token leyi ya khale ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} adresine bağlandı${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Erişilebilir: ${host} (${platform}) — OpenAmer bulundu`
    },
    toolsets: {
      terminalBackend: {
        inUse: 'Yi tirhisiwa',
        selectedTitle: 'Backend yi hlawuriwile',
        needsSetupHint:
          'U nga hlawula backend leyi sweswi — swileriso swi ta tsandzeka ku fikela loko ku lungiselela ku hetiwa.',
        sectionTitle: 'Backend ya matirhelo',
        loading: 'Ku kambisisa backend ta matirhelo…',
        failedLoad: 'A swi koteki ku layicha backend ta terminal',
        ready: 'Yi lulamile',
        needsSetup: 'Yi lava ku lulamisiwa',
        unavailable: 'A yi kona',
        selectedMessage: backend =>
          `Terminal komutları artık ${backend} üzerinden çalışıyor. Yeni oturumlar için geçerlidir.`,
        failedSelect: backend => `${backend} seçilemedi`
      },
      loadingConfig: 'Ku pakiwa ka xilulamiso',
      savedTitle: 'Vutihlamuleri byi hlayisiwile.',
      removedTitle: 'Vutihlamuleri byi susiwile.',
      set: 'Veka',
      notSet: 'A swi vekiwanga',
      selectedTitle: 'Mugavi u hlawuriwile.',
      failedLoad: 'Xilulamiso xa xitirhisiwa xi tsandzekile ku pakiwa.',
      noProviderOptions:
        'Xitirhisiwa lexi a xi na mikhetho ya mugavi — xi pfumelele, naswona xi ta tirha na ndlela ya wena ya sweswi.',
      noProviders: 'A ku na vagavi eka xitirhisiwa lexi sweswi.',
      ready: 'Lunghekile',
      needsSignIn: 'Ku lava ku nghena',
      needsSetup: 'Ku lava ku lulamisiwa',
      openamerIncluded: 'Xi katsiwile ni xiboho xa OpenAmer — nghena eka OpenAmer Portal leswaku xi tirha.',
      openamerAuthNeededTitle: 'Nghena eka OpenAmer Portal',
      openamerAuthSignIn: 'Nghena',
      openamerAuthDoneTitle: 'OpenAmer Portal yi hlanganisiwile',
      openamerAuthDoneMessage: 'Ti-backend ta xinikelo ya wena ti tirha sweswi',
      openamerAuthFailed: 'Ku nghena eka OpenAmer Portal a ku hetisanga',
      noApiKeyRequired: 'A ku laveki khiyi ya API',
      postSetupInstalledHint: "Swi cheriwile. Endla setup nakambe ntsena loko swin'wana swi onhakele",
      postSetupRun: 'Endla setup',
      postSetupRerun: 'Endla setup nakambe',
      postSetupInstalled: 'Swi cheriwile',
      postSetupRunning: 'Ku cheriwa…',
      postSetupStarting: 'Ku sungula…',
      postSetupCompleteTitle: 'Setup yi hetiwile',
      postSetupErrorTitle: 'Setup yi hetiwile hi swihoxo',
      webCapabilityUnset: 'a swi vekiwa',
      webUseForSearch: 'Tirhisa eka ku lavisisa',
      webUseForExtract: 'Tirhisa eka ku humesa',
      webUsedForSearch: 'Backend ya ku lavisisa',
      webUsedForExtract: 'Backend ya ku humesa',
      loadingModels: 'Ku layicha khatalogi ya timodeli...',
      modelSectionTitle: 'Modeli',
      modelInUse: 'Yi le ku tirhisiweni',
      modelDefault: 'Ntolovelo',
      modelInactiveHint: 'Hlawula backend leyi ku sungula ku cinca model ya yona.',
      modelSelectedTitle: 'Model yi hlawuriwile',
      savedMessage: key => `${key} yi pfuxetiwile.`,
      removedMessage: key => `${key} yi susiwile.`,
      failedSave: key => `${key} kaydedilemedi`,
      failedRemove: key => `${key} kaldırılamadı`,
      failedReveal: key => `${key} gösterilemedi`,
      removeConfirm: key => `${key}, .env dosyasından kaldırılsın mı?`,
      selectedMessage: provider => `${provider} ya tirha sweswi.`,
      failedSelect: provider => `${provider} seçilemedi`,
      openamerAuthNeededMessage: provider =>
        `${provider} yi hlayisiwile kambe a yi nge tirhi ku kondza u nghena eka Photali ya OpenAmer.`,
      postSetupHint: step =>
        `Bu arka uç tek seferlik bir kurulum gerektiriyor (${step}). Bu makinede çalışır — birkaç dakika sürebilir.`,
      postSetupCompleteMessage: step => `${step} yi nghenisiwile.`,
      postSetupErrorMessage: step => `${step} günlüğünü kontrol edin.`,
      postSetupFailed: step => `${step} kurulumu çalıştırılamadı`,
      webSearchActive: backend => `Lava: ${backend}`,
      webExtractActive: backend => `Çıkart: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sweswi yi tirhana na ${capability} ya webu.`,
      failedSelectCapability: provider => `${provider} ayarlanamadı`,
      modelCount: count => `Modhele wa ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} yi tirha eka tisesixini letintshwa.`,
      failedSelectModel: model => `${model} seçilemedi`
    },
    plugins: {
      empty: 'A ku si na tiplugini ta desikithopo leti vekiwileke.',
      kinds: {
        bundled: 'Swi katsiwile',
        disk: 'Eka diski',
        runtime: 'Nkarhi wo tirha'
      },
      title: 'Swipulagini swa Desikithopo',
      blurb:
        'Swiengetelo swa UI leswi layishiweke eka app leyi — swi hlanganisiwe na ku akiwa, kumbe swi cheriwe eka folda ya desktop-plugins (ku katsa na leswi OpenAmer a swi tsalaka). Ku dzima swi humesa pulagini hi xikarhi naswona swi tshama swi tirha loko ku pfuxiwa.',
      openFolder: 'Pfula folda ya swipulagini',
      rescan: 'Hlola Nakambe',
      reveal: 'Paluxa eka mufambisi wa tifayili',
      enable: 'Tirhisa',
      disable: 'Tshika',
      failed: 'Swi Tsandzekile',
      count: n => `${n} yi nghenisiwile`,
      manage: 'Lawula plugin za agent'
    },
    notifications: {
      title: 'Switsundzuxo',
      intro:
        "Switsundzuxo swa desikithopo swa ntumbuluko, swi hambanile ni switsundzuxo swa nkarhinyana swa le ka xirhisiwa. Leswi i swa le ka xitirhisiwa — khompyuta yin'wana ni yin'wana yi hlayisa switiyiselo swa yona.",
      enableAll: 'Pfula switsundzuxo',
      enableAllDesc: 'Swichi leyikulu. Dzimisa leswi leswaku u miyela switsundzuxo hinkwaswo leswi nga laha hansi.',
      focusedHint: 'Switsundzuxo swa ku heta swi tirha ntsena loko OpenAmer yi ri endzhaku.',
      kinds: {
        approval: {
          label: 'Mpfumelelo wu laveka',
          description: 'Xileriso xi ku yimele leswaku u xi pfumelela kumbe u xi ala.'
        },
        input: {
          label: 'Ku laveka xinghenisiwa',
          description: 'OpenAmer yi vutisile xivutiso kumbe yi lave phasiwedi kumbe xihundla.'
        },
        turnDone: {
          label: 'Nhlamulo yi lungile',
          description: 'Ntirho wu herile loko OpenAmer yi ri endzhaku.'
        },
        turnError: {
          label: 'Ntirho wu tsandzekile',
          description: 'Ntirho wu herile hi xihoxo.'
        },
        backgroundDone: {
          label: 'Ntirho wa le endzhaku wu herile',
          description: 'Xileriso xa terminal lexi nga endzhaku xi herile.'
        },
        credits: {
          label: 'Switsundzuxo swa khrediti',
          description: 'Nfikelelo wa kredithe wu yimisiwile kumbe wu vuyiseriwe.'
        }
      },
      test: 'Rhumela xitiviso xa xikambelo',
      testTitle: 'OpenAmer',
      testBody: 'Switiviso swi tirha.',
      testSent:
        'Xikambelo xi rhumeriwile. Loko ku nga humi nchumu, kambela timfanelo ta switiviso ta OS ya wena ni Focus/Do Not Disturb.',
      testUnsupported: 'Sisteme leyi a yi seketeli switiviso swa ntumbuluko.',
      completionSoundTitle: 'Mpfumawulo wa ku heta',
      completionSoundDesc:
        'Yi tlanga loko muejenti a heta nkarhi wa yena. Hlawula xivumbeko xo hlawuriwa ivi u xi ringeta laha.',
      completionSoundPreview: 'Ringeta'
    },
    sessions: {
      loading: 'Ku paka tisessiono leti hlayisiweke…',
      archivedTitle: 'Tisessiono leti hlayisiweke',
      archivedIntro:
        'Mimbulavurisano leyi hlayisiweke yi tumbetiwe eka sidebar, kambe yi hlayisa marungula hinkwawo. Ctrl/âŒ˜-click eka mbulavurisano eka sidebar ku yi veka eka archive.',
      emptyArchivedTitle: 'A ku na lexi hlayisiweke',
      emptyArchivedDesc: 'Veka mbulavurisano eka archive ku yi tumbeta laha.',
      unarchive: 'Humesa eka vuhlayiselo',
      deletePermanently: 'Susa hi ku hela',
      restored: 'Swi vuyisiwile',
      autoArchiveTitle: 'Hlayisa hi xikarhi tichati leti nga tirhisiwiki',
      autoArchiveDesc:
        'Hlayisa hi xikarhi tichati leti u nga ti khumbangiki nkarhi wo leha. Tichati leti phiniweke a ti hlayisiwi nkarhi hinkwawo, naswona a ku susiwi nchumu — tichati leti hlayisiweke ti rhurhela la.',
      autoArchiveDaysLabel: 'Hlayisa endzhaku ka',
      autoArchiveDaysUnit: 'masiku ya ku nga tirhisi',
      autoArchiveFailed: 'A ku koteki ku pfuxeta ku hlayisa hi xikarhi',
      defaultDirTitle: 'Dayirekithi ya projeke hi ntolovelo',
      defaultDirDesc:
        "Tiseshini letintshwa ti sungula eka fayila leyi loko u nga hlawulanga yin'wana. Tsiya yi nga vekiwa leswaku u tirhisa dayirekithi ya le kaya.",
      change: 'Cinca',
      choose: 'Hlawula',
      clear: 'Sula',
      notSet: 'A swi vekiwe',
      failedLoad: 'A ku koteki ku loda tiseshini leti hlayisiweke',
      unarchiveFailed: 'Ku humesa eka vuhlayiselo swi tsandzekile',
      deleteFailed: 'Ku susa swi tsandzekile',
      updateDirFailed: 'A ku koteki ku pfuxeta dayirekithi hi ntolovelo',
      clearDirFailed: 'A ku koteki ku sula dayirekithi hi ntolovelo',
      defaultDirUpdated:
        'Dayirektori ya phurojeke ya ntolovelo yi pfuxetiwile — sungula chati leyintshwa (Ctrl/âŒ˜+N) leswaku yi tirha.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`,
      defaultsTo: label => `Varsayılan: ${label}.`
    },
    closeSettings: 'Pfala swilungiso',
    exportConfig: 'Humesa xivumbeko',
    importConfig: 'Nghenisa xivumbeko',
    resetToDefaults: 'Vuyisela eka default',
    resetConfirm: 'Vuyisela swilungiso hinkwaswo eka default ta OpenAmer?',
    exportFailed: 'Ku humesa swi tsandzekile',
    resetFailed: 'Ku vuyisela swi tsandzekile',
    nav: {
      providers: 'Vaphakeli',
      providerAccounts: 'Tikhonto',
      providerApiKeys: 'Tikhii ta API',
      providerCustomEndpoints: 'Swiphetho swo Hlawuleka',
      gateway: 'Nyangwa',
      apiKeys: 'Swichovachova na Tifungo',
      keybinds: 'Tindlela to Koma ta Khibhodi',
      keysTools: 'Swichovachova',
      keysSettings: 'Swilongoloxo',
      archivedChats: 'Mivulavulano yo Hlayisiwa',
      about: 'Mayelana',
      billing: 'Ku Hakela',
      notifications: 'Switiviso',
      plugins: 'Swipulagini',
      mcp: 'MCP',
      groups: {
        chat: 'Mbulavulo na tinhlamulo',
        connect: 'Mfikelelo na tikey',
        behavior: 'Mahanyelo',
        surface: 'Xikandza',
        system: 'Sisteme'
      },
      appearanceViews: {
        display: 'Vonelelo',
        language: 'Ririmi',
        pet: 'Mupfuni',
        theme: 'Xivumbeko'
      },
      modelViews: {
        main: 'Modeli leyikulu',
        fallback: 'Timmodeli to hlayisa',
        auxiliary: 'Timmodeli to pfuna',
        subagents: 'Swiyimelwana',
        moa: 'Mpfanganiso wa Swiyimeli'
      }
    },
    sections: {
      chat: 'Mbulavurisano',
      appearance: 'Mavonelo',
      workspace: 'Ndvwelo ya ntirho',
      safety: 'Vuhlayiselo',
      memory: 'Memori na Mbangu',
      voice: 'Rito',
      advanced: 'Swo hetelela',
      model: 'Modhele'
    },
    keys: {
      loading: 'Ku layisha API keys ni credentials...',
      failedLoad: 'Ku layisha API keys ku tsandzekile.',
      empty: 'A ku na nchumu lowu lulamisiweke eka kategori leyi.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Swipfelo swo hlawuleka',
      delete: 'Susa xipfelo',
      emptyTitle: 'Ku hava swipfelo swo hlawuleka',
      emptyDesc: 'Engeta xipfelo lexi fambelanaka na OpenAI laha hansi.',
      providerId: 'ID ya munyiki',
      endpointUrl: 'URL ya xipfelo',
      defaultModel: 'Modeli yo ntolovelo',
      apiKey: 'Key ya API',
      useForNewChats: 'Tirhisa eka mabulavulo lamantshwa',
      discover: 'Kuma tinholo',
      newEndpoint: 'Ntlhanho leyintshwa'
    },
    computerUse: {
      checking: 'Kuhlola ximo ra Computer Use…',
      installHint: 'Yini cua-driver backend laha hiku ya u rhula machine leyi.',
      screenRecording: 'K record ka screen',
      driverHealth: 'Mimpilo ya driver',
      ready: 'Computer Use yi swesile. Kombela agent a tsanga app a click malunghana.'
    },
    uninstall: {
      dangerZone: 'Ndlala ya tika',
      confirm: 'Kongoma uninstall',
      action: 'Tlhorisa OpenAmer',
      guiTitle: 'Uninstall Chat GUI nkope',
      guiDesc: 'Yisi desktop app leyi. OpenAmer agent, config ya wena ni chats hinkwavo ma tshama.',
      guiConsequence: 'desktop Chat GUI (app leyi ni data ya yona)',
      liteTitle: 'Uninstall GUI + agent, tsundzuka data ya mina',
      liteDesc: 'Yisi app ni OpenAmer agent, kambe u tsundzuka config, chats ni secrets ku reinstall nakambe.',
      liteConsequence: 'Chat GUI ni OpenAmer agent (config, chats ni secrets a tsundzukiwa)',
      fullTitle: 'Uninstall hinkwavo',
      fullDesc: 'Yisi app, agent ni data hinkwavo ya mutirhi - config, chats, misava ya xitimela, secrets, logs.',
      fullConsequence: 'HINKWAVO - Chat GUI, OpenAmer agent, ni config, chats, secrets ni logs hinkwavo ya wena'
    },
    billingUi: {
      threshold: 'Ximumo',
      thresholdAria: 'Ximumo ya auto-refill',
      reloadTo: 'Reload kuleha',
      reloadToAria: 'Nhloko ya auto-refill eka reload-to',
      turnOffQuestion: 'Tika auto-refill?',
      turnOff: 'Tika',
      disable: 'Tika',
      openVerification: 'Vula titlula ya ku hlayisa',
      dismiss: 'Sula',
      waiting: 'Waitela link ya ku hlayisa…',
      verifyToContinue: 'Hlayisa ku ya emsila',
      openPortal: 'Vula portal',
      currentPlan: 'Plano ya namuntlha',
      scheduled: 'Eku rulelwe',
      downgrade: 'Fana eka tlula',
      backToBilling: 'Riya eka tikero ya mali',
      plans: 'Plano',
      noPlans: 'A ku na plano yo ku shama eka namuntlha.',
      tryAgain: 'Lula'
    },
    memoryProvider: {
      loadFailed: error => `Tingana ya mfundisi wa nkondzo a hi rhendzelele: ${error}`,
      retry: 'Lula',
      loading: 'Ku titela tingana ya mfundisi wa nkondzo...',
      settingsTitle: label => `${label} matsalelo`,
      pillSet: label => `${label} vekiwe`,
      pillUnset: label => `${label} a vekiwe`,
      fullConfig: 'Config ya hinkwayo…'
    }
  },
  commandCenter: {
    branches: 'Ximfundo xa Bantfu',
    commands: 'Amahambe',
    commandCenter: 'Ximfundo xa Amahambe',
    appearance: 'Fasho',
    settings: 'Fasho xa Bantfu',
    changeTheme: 'Shwelela ximfundo',
    changeColorMode: 'Shwelela ximfundo xa baka…',
    pets: {
      placeholder: 'Sarha pets…',
      loading: 'Kufundisa petdex ximfundo xa baka…',
      error: 'Ndiya kufuna petdex ximfundo xa baka, kodwa hlangabezwa.',
      staleBackend: 'Shwelela OpenAmer ukuze usebenze ne pets — backend yafika phambili kulo mfundu.',
      empty: 'Pets ezahlukileyo ziyoxolola.',
      turnOff: 'Shwelela',
      turnOn: 'Dlula',
      installed: 'Kufundayo',
      generatedTag: 'Yenziwe',
      adoptFailed: 'Ndiya kufuna le pets.',
      toggleFailed: 'Ndiya kufunda ukuqhafaza le pets.',
      noneAvailable: 'Pets azikho — pheka elinye phakathi ukuze kufundayo.',
      title: 'Swifuwo'
    },
    generatePet: {
      title: 'Yenza pets',
      placeholder: 'Sarha pets ukuze uzenze…',
      generate: 'Yenza',
      generating: 'Kuyingeni…',
      retry: 'Thwaxa',
      spawning: 'Kuyingena…',
      hatching: 'Kuyingena le pets yakho…',
      hatchingSub: 'Kuyingena kukhona kwakhe…',
      hatched: 'Lethwayo!',
      hatchComposing: 'Kuqondisa kukhona phezulu…',
      hatchSaving: 'Njengoba kufunayo…',
      namePlaceholder: 'Sithatha isiziba se pets yakho',
      staleBackend: 'Shwelela OpenAmer ukuze uzenze ne pets.',
      backgroundHint: 'Uzokwazi ukuphuma kulo — OpenAmer uzokwenza okuningi lapho kufunayo.',
      slowProviderHint: 'Kunokwenzeka kudlule iminidi emibili noma engekekeke',
      remixConfirmTitle: 'Remix le ximfundo?',
      promptHint: 'Hlaya nhlamuselo, kutani tinya Enter ku vumba mavonele ya mune.',
      readyHint: 'Tinya Enter ku endla mavonele ya mune kusuka eka nhlamuselo ya wena.',
      hatch: 'Pfuka',
      remix: 'Hlanganisa',
      remixConfirmBody:
        'Loku swi endla ntlawa lowuntshwa wa swivumbeko hi ku tirhisa leswi swi ri masungulo. Swi nga teka timinete to hlayanyana.',
      genericError: 'Ku tumbuluxa swi tsandzekile — ringeta nakambe kumbe hlawula xibumabumelo.',
      referenceImageTooLarge: 'Xifaniso xo kongomisa xi kulu ngopfu. Tirhisa lexi nga ehansi ka 16 MB.',
      referenceImageInvalid: 'A swi kotekanga ku hlaya xifaniso xo kongomisa. Ringeta PNG, JPG, WebP, kumbe GIF.',
      adopt: 'Amukela',
      startOver: 'Sungula nakambe',
      hatchRow: (_state, done, total) => `Ku dirowa fureme ya ${done} eka ${total}…`
    },
    goToSession: 'Yana eka seshini',
    installTheme: {
      title: 'Faka xivumbeko…',
      pageTitle: 'Faka xivumbeko',
      placeholder: 'Secha eka VS Code Marketplace...',
      loading: 'Ku secha eka Marketplace...',
      error: 'A swi kotekanga ku fikelela Marketplace.',
      empty: 'A ku na swivumbeko leswi fambelanaka.',
      install: 'Faka',
      installing: 'Ku faka...',
      installed: 'Ku fakiwile',
      installs: count => `${count} wa ku nghenisiwa`
    },
    settingsFields: 'Swiyenge swa swilungiselelo',
    mcpServers: 'Tiseva ta MCP',
    archivedChats: 'Tichati leti hlayisiweke',
    sections: {
      maintenance: 'Nhlayiso',
      sessions: 'Tiseshini',
      system: 'Sisiteme',
      usage: 'Matirhiselo'
    },
    sectionDescriptions: {
      maintenance: 'Swikambisisi, tibekapu, muhlayisi, na data ya memori',
      sessions: 'Secha no lawula tiseshini',
      system: 'Xiyimo, tilogu, na swiendlo swa sisiteme',
      usage: 'Titokini, nxavo, na matirhiselo ya vuswikoti hi nkarhi'
    },
    nav: {
      newChat: {
        title: 'Seshini leyintshwa',
        detail: 'Sungula seshini leyintshwa'
      },
      settings: {
        title: 'Swilungiselelo',
        detail: 'Lulamisa OpenAmer desktop'
      },
      skills: {
        title: 'Vuswikoti',
        detail: 'Swikili, switirhisiwa, na tiseva ta MCP'
      },
      messaging: {
        title: 'Ku rhumela mihungu',
        detail: "Lulamisa Telegram, Slack, Discord, na swin'wana"
      },
      artifacts: {
        title: 'Swiendliwa',
        detail: 'Hlola mbuyelo lowu tumbuluxiweke'
      }
    },
    searchPlaceholder: 'Lavisisa ti-session, swivonele, ni maendlelo',
    goTo: 'Yana eka',
    sectionEntries: {
      sessions: {
        title: 'Phanele ya ti-session',
        detail: 'Lavisisa, khoma, ni lawula ti-session'
      },
      system: {
        title: 'Phanele ya sisiteme',
        detail: 'Xiyimo xa gateway, ti-log, sungula nakambe/pfuxeta'
      },
      usage: {
        title: 'Phanele ya matirhiselo',
        detail: 'Token, mali, ni migingiriko ya xitalu'
      }
    },
    providerNavigate: 'Famba',
    providerSessions: 'Ti-session',
    refresh: 'Pfuxeta',
    refreshing: 'Ku pfuxeta...',
    noResults: 'A ku na mbuyelo lowu fanaka.',
    pinSession: 'Khoma session',
    unpinSession: 'Tshika ku khoma session',
    exportSession: 'Humelerisa session',
    deleteSession: 'Sula session',
    noSessions: 'A ku si na ti-session.',
    close: 'Pfala sentro ya swiletelo',
    paletteTitle: 'Phaleti ya swiletelo',
    back: 'Tlhela',
    output: 'Mbuyelo',
    noDailyActivity: 'A ku na ntirho wa siku.',
    topModels: 'Timodeli ta le henhla',
    noModelUsage: 'A ku si na matirhiselo ya timodeli.',
    topSkills: 'Tivuswikoti ta le henhla',
    noSkillActivity: 'A ku si na ntirho wa tivuswikoti.',
    logFile: 'Fayili ya logi',
    logLevel: 'Xiyimo',
    logSearchPlaceholder: 'Sefa tinhlangotsi ta logi...',
    maintenance: {
      runOps: 'Tindzavisiso',
      doctor: 'Tirhisa dokodela',
      doctorDesc: 'Kambela rihanyu ra ku nghenisa, vuhleri, na vaphakeli',
      securityAudit: 'Kambelo ya vuhlayiseki',
      securityAuditDesc: 'Skena vuhleri na tivuswikoti ku kuma swilongoloko leswi nga ni khombo',
      backup: 'Endla khophi yo hlayisa',
      backupDesc: 'Paka vuhleri, timemo, tivuswikoti, na tisessioni',
      debugShare: 'Avela vudokodela',
      debugShareDesc: 'Layicha ripoto leri susuriweke + tilogi, kuma swihlanganisi swo avela (swi susa hi yoxe hi 6h)',
      debugShareRunning: 'Ku layicha ripoto ra vudokodela...',
      debugShareLinks: 'Swihlanganisi swo avela',
      debugShareFailed: 'Ku avela ka debug ku tsandzekile',
      copyLink: 'Kopa linki',
      linkCopied: 'Linki yi kopiwile',
      curator: 'Mulawuri wa swikili',
      curatorDesc: 'Nkambisiso wa le ndzhaku lowu hlayisaka swikili swa khale swa ajenti',
      curatorPaused: 'Yi yimile',
      curatorActive: 'Yi tirha',
      curatorDisabled: 'Yi titshikile',
      curatorNeverRan: 'A yi si tirha',
      pause: 'Yimisa',
      resume: 'Yisa emahlweni',
      runNow: 'Tirha sweswi',
      memoryData: 'Datha ya memori',
      memoryDataDesc: "Tifayili ta memori ta le ndzeni leti nghenisiweke eka seshini yin'wana ni yin'wana",
      builtinMemory: 'swa le ndzeni',
      memoryFile: 'Memori ya muendli (MEMORY.md)',
      userFile: 'Profayili ya mutirhisi (USER.md)',
      empty: 'Ntsena',
      resetMemory: 'Vuyisela memori',
      resetUser: 'Vuyisela profayili',
      resetAll: 'Vuyisela swimbirhi',
      resetFailed: 'Ku vuyisela memori swi tsandzekile',
      running: 'Swi le ku tirheni...',
      viewLog: 'Nongonoko wa maendlelo',
      curatorLastRun: when => `Ku tirhisiwa ko hetelela ${when}`,
      memoryProvider: name => `Muphakeri loyi a tirhaka: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Susa ${target}? A swi nge tlheriseriwi endzhaku.`,
      resetDone: files => `${files} swi susiwile.`,
      actionStarted: name => `${name} swi sungurile — ku landzelerisiwa rhekhodo...`,
      actionFailed: name => `${name} swi tsandzekile ku sungula`
    },
    statApiCalls: 'Tifono ta API',
    statTokens: 'Tithokini to nghena/to huma',
    statCost: 'Mali yo kumbetela',
    loadingUsage: 'Ku layicha ntirhiso...',
    retry: 'Ringeta nakambe',
    dailyTokens: 'Tithokini ta siku',
    input: 'Ngheniso',
    gatewayRunning: 'Giyeti ya marungula yi tirha',
    gatewayStopped: 'Giyeti ya marungula yi yimile',
    restartGateway: 'Sungula giyeti nakambe',
    gatewayRestartFailed: 'Ku sungula giyeti nakambe swi tsandzekile.',
    updateOpenAmer: 'Pfuxeta OpenAmer',
    actionRunning: 'yi tirha',
    actionDone: 'swi endliwe',
    actionFailed: 'swi tsandzekile',
    actionStartedWaiting: 'Goza ri sungurile, ku rindzela xiyimo...',
    loadingStatus: 'Ku layicha xiyimo...',
    recentLogs: 'Tilogi ta sweswinyana',
    noLogs: 'A ku si layichiwa tilogi.',
    statSessions: 'Tiseshini',
    startInBranch: branch => `Bulo lerintshwa eka ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Tisexini leti tirhaka ${count}`,
    days: count => `${count}m`,
    actualCost: cost => `ya xiviri ${cost}`,
    noUsage: period => `A ku tirhisiwanga eka masiku ya ${period} lama hundzeke.`,
    actions: count => `${count} swiendlo`
  },
  common: {
    apply: 'Tirhisa',
    back: 'Endzhaku',
    save: 'Hlayisa',
    saving: 'Ku hlayisa…',
    cancel: 'Tshika',
    change: 'Cinca',
    choose: 'Hlawula',
    clear: 'Sula',
    close: 'Pfala',
    collapse: 'Peta',
    confirm: 'Tiyisisa',
    connect: 'Hlanganisa',
    connecting: 'Ku hlanganisa',
    continue: 'Yana emahlweni',
    copied: 'Ku koperiwile',
    copy: 'Kopa',
    copyFailed: 'Ku kopa ku tsandzekile',
    delete: 'Dilita',
    docs: 'Tidokumente',
    done: 'Ku hetiwile',
    error: 'Xihoxo',
    expand: 'Andlala',
    failed: 'Swi tsandzekile',
    formatJson: 'Fomata JSON',
    free: 'Mahala',
    loading: 'Ku layicha…',
    notSet: 'A swi vekiwangi',
    refresh: 'Vuyisela',
    remove: 'Susa',
    replace: 'Siva',
    retry: 'Ringeta nakambe',
    run: 'Endla',
    send: 'Rhumela',
    set: 'Veka',
    skip: 'Tlula',
    update: 'Pfuxeta',
    on: 'Tirha',
    off: 'Dzima',
    tryHint: term => `Komba “${term}”`
  },
  fileMenu: {
    revealFinder: 'Paluxa eka Finder',
    revealExplorer: 'Paluxa eka File Explorer',
    revealFileManager: 'Vhula foldara leyi nga kona nkoko',
    revealInSidebar: 'Tshwisa eka mubokwini ya swilo',
    copyPath: 'Kopola nhlangano',
    copyRelativePath: 'Kopola nhlangano wo tisa',
    rename: 'Tana tihumana…',
    delete: 'Sula',
    renameTitle: 'Tana tihumana',
    renameLabel: 'Vito leyintshwa',
    deleteBody: 'Hi ya nga sungulwa eka Trash — u nga kombisa hi yona hakambale.',
    pathCopied: 'Nhlangano wo kopola',
    deleteTitle: name => `Sula ${name}?`
  },
  profiles: {
    newNameLabel: 'Vito lerintshwa',
    renaming: 'Ku cincia vito...',
    created: 'Profayili yi endliwe',
    renamed: 'Profayili yi cinciwile vito',
    deleted: 'Profayili yi susiwile',
    setupCopied: 'Komando yo lulamisa yi kopiwile',
    soulSaved: 'SOUL.md yi hlayisiwile',
    failedLoad: 'Ku tsandzekile ku hlaya tiprofayili',
    failedDelete: 'Ku tsandzekile ku susa profayili',
    failedCopy: 'Ku tsandzekile ku kopa komando yo lulamisa',
    failedLoadSoul: 'Ku tsandzekile ku hlaya SOUL.md',
    failedSaveSoul: 'Ku tsandzekile ku hlayisa SOUL.md',
    failedCreate: 'Ku tsandzekile ku endla profayili',
    failedRename: 'Ku tsandzekile ku cinca vito ra profayili',
    close: 'Pfala tiprofayili',
    nameHint:
      'Maletere lamatsongo, tinomboro, tihayifeni, na tihundlu. Swi fanele swi sungula hi letere kumbe nomboro.',
    title: 'Tiprofayili',
    search: 'Lava tiprofayili...',
    loading: 'Ku layicha tiprofayili...',
    newProfile: 'Profayili leyintshwa',
    allProfiles: 'Tiprofayili hinkwato',
    showAllProfiles: 'Kombisa tiprofayili hinkwato',
    manageProfiles: 'Lawula tiprofayili…',
    color: 'Muvara…',
    autoColor: 'Hi yoxe',
    noProfiles: 'A ku si na tiprofayili.',
    selectPrompt: 'Hlawula profayili ku vona vuxokoxoko bya yona.',
    refresh: 'Hindzisa malopo ya vuphu',
    refreshing: 'Ku hindzisa malopo ya vuphu',
    default: 'ndzima',
    defaultBadge: 'Ndzima',
    rename: 'Hindzisa vito',
    renameMenu: 'Hindzisa vito…',
    editSoul: 'Lula SOUL.md…',
    copySetup: 'Kopanya setup',
    copying: 'Ku kopanya...',
    skillsLabel: 'Likho',
    notSet: 'A hi nga si swika',
    soulDesc: 'Mfumo wa prompt na mahinstruction ya persona leyi nga ka profile.',
    soulOptional: 'ndzima',
    soulPlaceholderCloned: 'kopanyiwe',
    soulPlaceholderEmpty: 'a nga ri na nchumu',
    unsavedChanges: 'Tingana leti nga si yi hlayiswa',
    loadingSoul: 'Ku layisa SOUL.md...',
    emptySoul: 'SOUL.md a nga ri na nchumu — sungula ku hlayisa persona...',
    saving: 'Ku hlayisa...',
    saveSoul: 'Hlayisa SOUL.md',
    deleteTitle: 'U fikisa vuphu?',
    deleteDescPrefix: 'Loko yi fikisa',
    deleteDescMid: 'futi u yi Remove',
    deleteDescSuffix: 'folda. Leswi swi nga ta swi endla.',
    deleting: 'Ku fikisa...',
    createDesc: 'Malopo ya vuphu ya tirhona hi xitimela xa OpenAmer dyondzo, likho na SOUL.md.',
    nameLabel: 'Vito',
    cloneFrom: 'Kopana eka',
    cloneFromNone: 'A ku na nchumu (blank)',
    cloneFromDesc: 'Kopanya config, likho na SOUL.md ya profile leyi yi hlawariwe.',
    cloneFromDefault: 'Kopana eka ndzima',
    cloneFromDefaultDesc: 'Kopanya config, likho na SOUL.md ya profile ya wena ya ndzima.',
    nameRequired: 'Vito byi fanele.',
    modelLabel: 'Modolo',
    creating: 'Ku endliwa...',
    createAction: 'Endla profayili',
    renameTitle: 'Cinca vito ra profayili',
    renameDescPrefix: 'Ku cinca vito swi pfuxeta dayirekitori ya profayili ni swikripti swa wrapper leswi nga eka',
    renameDescSuffix: '.',
    env: 'mbango',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Cinca u ya eka ${name}`,
    actionsFor: name => `Swiendlo swa ${name}`,
    colorFor: name => `Muvala wa ${name}`,
    setColor: color => `Veka muvala ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Xiletelo xa sisiteme / vumunhu bya phurofayili leyi.
Siya ku nga ri na xilo leswaku u hlayisa xiyimiso xa ntolovelo xa ${mode}.`,
    invalidName: hint => `Vito a ri amukeleki. ${hint}`
  },
  cron: {
    close: 'Pfala cron',
    title: 'Mintirho leyi hleliweke',
    search: 'Lava mintirho ya cron...',
    loading: 'Ku hlaya mintirho ya cron...',
    states: {
      enabled: 'Yi pfumeleliwe',
      scheduled: 'Yi hleliwe',
      running: 'Yi tirha',
      paused: 'Yi yimisiwile',
      disabled: 'Yi sivelisiwile',
      error: 'Xihoxo',
      completed: 'Yi hetiwile'
    },
    deliveryLabels: {
      local: 'Desikithopo leyi',
      email: 'Imeyili',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Siku na siku',
      weekdays: 'Masiku ya vhiki',
      weekly: 'Vhiki na vhiki',
      monthly: "N'hweti na n'hweti",
      hourly: 'Awara na awara',
      'every-15-minutes': 'Timinete ta 15 na 15',
      custom: 'Yo hlawuriwa'
    },
    scheduleHints: {
      daily: 'Siku na siku hi 9:00 AM',
      weekdays: 'Muvhuro ku fika Ravuntlhanu hi 9:00 AM',
      weekly: "Muvhuro wun'wana ni wun'wana hi 9:00 AM",
      monthly: "Siku ro sungula ra n'hweti yin'we na yin'we hi 9:00 AM",
      hourly: "Ehenhla ka awara yin'we na yin'we",
      'every-15-minutes': "Hi timinete ta 15 tin'we na tin'we",
      custom: 'Sintaksi ya Cron kumbe ririmi ra ntumbuluko'
    },
    deleteTitle: 'U hlayiswe cron job?',
    deleteDescPrefix: 'Lowu ta tika',
    deleteDescSuffix: 'ka ngopfu. U ta sukela ku tirha loko u nga si rhala.',
    deleting: 'Ku hlayisa...',
    resumed: 'Cron yi xindulile',
    paused: 'Cron yi emile',
    triggered: 'Cron yi tirhetiwe',
    deleted: 'Cron yi hlayiswile',
    created: 'Cron yi vanzwile',
    updated: 'Cron yi hlayiswile',
    failedLoad: 'Ku landelela cron jobs hi fahlile',
    failedUpdate: 'Ku cukumisa cron job hi fahlile',
    failedTrigger: 'Ku tirhisa cron job hi fahlile',
    failedDelete: 'Ku hlayisa cron job hi fahlile',
    failedSave: 'Ku hlayisa cron job hi fahlile',
    editTitle: 'Hlaya cron job',
    createTitle: 'Cron job leyintshwa',
    editDesc: 'Cukumisa nkarhi, pfunzo, nhlangho ya ku yisa. Tintshava ta tirha loko u tlanga.',
    createDesc:
      'Lulamisa xikombelo leswaku xi tirha hi xivono. Tirhisa xivumbeko xa cron kumbe xivulwa xa ntumbuluko xo fana na "hi timinete ta 15 hinkwato".',
    nameLabel: 'Vito',
    namePlaceholder: 'Nkombiso ya makaya',
    promptLabel: 'Pfunzo',
    promptPlaceholder: 'Kongoma Slack threads a nga fundlhwile ni yisa me hi email tika 5...',
    frequencyLabel: 'Kubekana',
    deliverLabel: 'Yisa e',
    deliverNeedsHomeChannel: 'Setsa home channel tani',
    modelDefault: 'Xitshingwana (global model)',
    customScheduleLabel: 'Nkarhi wa xihokwini',
    customPlaceholder: '0 9 * * * kana weekdays hi 9am',
    customHint: 'Cron expression, kana ndzimi leyi nga ngwana, kutani "ka i hour" kana "weekdays hi 9am".',
    optional: 'Ndzi fanele',
    promptRequired: 'Pfunzo yi fanele.',
    promptScheduleRequired: 'Pfunzo ni nkarhi vi fanele.',
    scheduleRequired: 'Nkarhi yi fanele.',
    scriptOnlyEditHint: 'Job ya script tani (a nga ri na AI pfunzo). Job id:',
    saveChanges: 'Tayisa tintshava',
    createAction: 'Vumba cron',
    tabs: {
      jobs: 'Tiko',
      blueprints: 'Mimati'
    },
    next: 'Landzelaka:',
    noRuns: 'A ku na mitshovo sweswi',
    manage: 'Lawula',
    showRuns: 'Komba mitshovo',
    hideRuns: 'Fihla mitshovo',
    runHistory: 'Matimu ya mitshovo',
    actionsTitle: 'Mintirho ya ntirho wa cron',
    resume: 'Pfuxela cron',
    pause: 'Imisa cron',
    resumeTitle: 'Pfuxela',
    pauseTitle: 'Imisa',
    triggerNow: 'Endla sweswi',
    edit: 'Hlela cron',
    modelLabel: 'Xikombiso',
    blueprints: {
      tab: 'Maphlani',
      startFrom: 'Sungula eka',
      custom: 'Xihlawulekisi',
      subtitle: 'Swiendlo leswi lungisiweke',
      dialogDesc: 'Tata vuxokoxoko kutani u veka nkarhi.',
      scheduleIt: 'Veka nkarhi',
      scheduling: 'Ku hlela...',
      scheduled: 'Phulani yi hleriwe',
      loading: 'Ku layicha tiphulani...',
      failedLoad: 'Ku tsandzekile ku layicha tiphulani',
      emptyTitle: 'A ku na tiphulani leti kumekaka',
      emptyDesc: 'A ku na tiphulani ta otomethikhi leti kumekaka eka backend leyi.'
    },
    days: {
      '0': 'Sonto',
      '1': 'Muvhuro',
      '2': 'Ravumbirhi',
      '3': 'Ravunharhu',
      '4': 'Ravumune',
      '5': 'Ravuntlhanu',
      '6': 'Mugqivela',
      '7': 'Sonto'
    },
    topOfHour: "Eku sunguleni ka awara yin'wana ni yin'wana",
    newCron: 'Cron leyintshwa',
    emptyDescNew:
      'Hlela phrompthi leyi nga ta tirha hi xivulwa xa cron. OpenAmer yi ta yi tirhisa naswona yi rhumela mimbuyelo eka ndhawu leyi u yi hlawulaka.',
    emptyDescSearch: 'Ringeta xivutiso xo anama xo lavisisa.',
    emptyTitleNew: 'A ku si na mintirho leyi hleriweke',
    emptyTitleSearch: 'A ku na swi fanaka',
    last: 'Xo hetelela:',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `siku ${value}`,
    everyDayAt: time => `Siku rin’wana ni rin’wana hi ${time}`,
    weekdaysAt: time => `Masiku ya le ntirhweni hi ${time}`,
    everyDayOfWeekAt: (day, time) => `Hi ${day} wun’wana ni wun’wana hi ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `N’hweti yin’wana ni yin’wana hi siku ${dayOfMonth} hi ${time}`,
    everyHourAt: minute => `Awara yin’wana ni yin’wana hi :${minute}`,
    actionsFor: title => `Swiendlo swa ${title}`,
    runOk: 'Kulungile',
    runFailed: 'Swi tsandzekile'
  },
  webhooks: {
    createdSecretHint: "Kopa xihundla sweswi — xi kombisiwa kan'we ntsena.",
    webhookUrl: 'URL ya webhook',
    secretOnce: "Xihundla (xi kombisiwa kan'we)",
    done: 'Swi herile',
    fieldName: 'Vito',
    fieldNamePlaceholder: 'xik. github-push',
    fieldDescription: 'Nhlamuselo',
    fieldDescriptionPlaceholder: 'Leswi webhook leyi yi swi endlaka (swi nga hlawuriwa)',
    fieldEvents: 'Swiendlakalo',
    fieldEventsPlaceholder: 'hambanisa hi khoma, tshika swi ri hava eka hinkwaswo',
    fieldSkills: 'Swikili',
    fieldSkillsPlaceholder: 'mavito ya swikili lama hambanisiweke hi khoma (swi nga hlawuriwa)',
    fieldDeliver: 'Fikisa eka',
    fieldDeliverOnly: 'Fikisa payload ntsena',
    fieldPrompt: 'Xileriso',
    fieldPromptPlaceholder: 'Swileriso eka agent loko webhook leyi yi tirha (swi nga hlawuriwa)',
    nameRequired: 'Vito ri laveka',
    create: 'Vumba',
    creating: 'Ku vumba...',
    created: 'Swi vumbiwile',
    copy: 'Kopa',
    deliverOptions: {
      log: 'Nongonoko',
      email: 'Imeyili',
      github_comment: 'Mavonelo ya GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Tshama webhooks...',
    loading: 'Webhooks tshawari...',
    loadFailed: 'Webhooks a nga hulhumelani ku twariwa',
    hint: 'Kuchu tembelana ka subscriptions di hulhumela hi ku landzela laha mutirhi wa webhook a rhambu hi ku kongoma. Subscriptions tshikiyiswaka di kaneta swikotana swo tika.',
    empty: 'A ku na subscription ya webhook.',
    disabledTitle: 'Mutirhi wa webhook a nga pfumelelanga',
    disabledBody:
      'Webhooks i rhambu yotimela yo tika. Vula i leswaku u tika swakudeni swa HTTP; swichudeni swa vuxaka swi fanele ku loko subscription yi yisa eka Telegram, Discord, Slack, noma loyi nga ta.',
    enable: 'Vula webhooks',
    enabling: 'Ku vulavula...',
    enableRow: 'Vula',
    disableRow: 'Vala',
    delete: 'Hlayaki',
    deleting: 'Ku hlayaka...',
    deleted: 'Webhook a hlayiwe',
    deleteTitle: 'Hlayaka webhook',
    deleteDescPrefix: 'Loko u hlayaka webhook, u ta tika hi ku pfumelela',
    deleteDescSuffix: 'Loko u hlayaka webhook, u ta tika hi ku pfumelela',
    newSubscription: 'Subscription ya ntandhu',
    restarting: 'Gateway a nga ta sungula...',
    restartNeeded:
      'Webhooks a vuliwe, kambe gateway yi fanele ku sungulwa talha hi ku kongoma mutirhi wa webhook a nga ta rhambu.',
    restartGateway: 'Sungula gateway',
    restartingGateway: 'Ku sungula...',
    enabledRestarting: 'Webhooks a vuliwe; gateway a nga ta sungula...',
    all: '(hinkwavo)',
    deliverOnly: 'Kapa hi kambeni',
    createdTitle: 'Subscription ifumelelwe',
    subscriptions: (count: number) => `Swikhokhelo (${count})`,
    enabled: (name: string) => `Swi pfuriwile: "${name}"`,
    disabled: (name: string) => `Swi timiwile: "${name}"`,
    deleteFailed: (name: string) => `Swi tsandzile ku susa "${name}"`,
    toggleFailed: (name: string) => `Swi tsandzile ku pfuxeta "${name}"`,
    restartFailed: (detail: string) => `Ku sungula nakambe ka nyangwa swi tsandzile${detail}`,
    createFailed: (detail: string) => `Swi tsandzile ku tumbuluxa: ${detail}`
  },
  onboarding: {
    apiKeyOptions: {
      fireworks: {
        short: 'API ya modelo yo kongoma',
        description: 'Ku fikelela timodelo ta Fireworks AI hi ku kongoma.'
      },
      openrouter: {
        short: "kiyi yin'we, timodelo to tala",
        description: "Yi hlayisa madzana ya timodelo hi kiyi yin'we. Yi kahle eka ku installa lokuntshwa."
      },
      openai: {
        short: 'Timodelo ta kalasi ya GPT',
        description: 'Ku fikelela timodelo ta OpenAI hi ku kongoma.'
      },
      gemini: {
        short: 'Timodelo ta Gemini',
        description: 'Ku fikelela timodelo ta Google Gemini hi ku kongoma.'
      },
      xai: {
        short: 'Timodelo ta Grok',
        description: 'Ku fikelela timodelo ta xAI Grok hi ku kongoma.'
      },
      local: {
        short: 'ku ti-hlayisa',
        description:
          "Yisa OpenAmer eka endpoint ya muganga kumbe leyi ti-hlayiseke leyi yelanaka na OpenAI (vLLM, llama.cpp, Ollama, swin'wana)."
      }
    },
    backToSignIn: 'Tlhelela eka ku nghena',
    getKey: 'Kuma kiyi',
    replaceCurrent: 'Siva ntsengo wa sweswi',
    pasteApiKey: 'Nametela kiyi ya API',
    localApiKeyPlaceholder: "Kiyi ya API (a yi boheki — ntsena loko endpoint ya wena yi lava yin'we)",
    couldNotSave: 'A swi koteki ku hlayisa khredensiale.',
    connecting: 'Ku xhumana',
    update: 'Pfuxeta',
    flowSubtitles: {
      pkce: 'Yi pfula browser ya wena ku nghena, endzhaku yi ya emahlweni laha',
      device_code: 'Yi pfula tluka ro tiyisisa eka browser ya wena — OpenAmer yi xhumana hi yoxe',
      external: "Nghena kan'we eka terminal ya wena, endzhaku u tlhelela eka chat"
    },
    signInFailed: 'Ku nghena ku tsandzekile. Ringeta nakambe.',
    pickDifferentProvider: "Hlawula mugavi wun'wana",
    authorizeThere: 'Pfumelela OpenAmer kwale.',
    copyAuthCode: 'Kopa khodi yo pfumelela u yi nametela ehansi.',
    pasteAuthCode: 'Nametela khodi yo pfumelela',
    reopenAuthPage: 'Pfula nakambe tluka ro pfumelela',
    reopenSignInPage: 'Pfula nakambe tluka ro nghena',
    waitingAuthorize: 'Hi rindzela leswaku u pfumelela...',
    signedIn: 'Ndzi nghenile',
    reopenVerification: 'Pfula nakambe tluka ro tiyisisa',
    copy: 'Kopa',
    defaultModel: 'Modelo ya ntolovelo',
    freeTier: 'Xiyenge xa mahala',
    free: 'Mahala',
    change: 'Cinca',
    startChatting: 'Sungula',
    headerTitle: 'A hi ku lulamiseni na OpenAmer Agent',
    headerDesc:
      "Xhumana ni muphakeli wa model kuri u sungula ku vulavula. Tihlawulelo to tala ti lava ku klika kan'we.",
    preparingInstall: 'OpenAmer yi le ku heta ku faka. Leswi swi teka ehansi ka minete eka nkarhi wo sungula.',
    starting: 'Ku sungula OpenAmer…',
    lookingUpProviders: 'Ku lava vaphaakeli...',
    collapse: 'Finyeta',
    otherProviders: "Vaphaakeli van'wana",
    haveApiKey: 'Ndzi na khiyi ya API',
    chooseLater: 'Ndzi ta hlawula muphakeli endzhaku',
    recommended: 'Swisunguleriwa',
    connected: 'Xhumekile',
    featuredPitch:
      "Subsikripshini yin'we, timodela ta le mahlweni ta 300+ — ndlela leyi tsundzuxiwaka yo tirhisa OpenAmer",
    fireworksPitch: 'API ya modela yo kongoma — timodela ta le mahlweni leti hlayisiwaka hi Fireworks',
    openRouterPitch: "Khiyi yin'we, timodela ta makhume — ntolovelo wo tiya",
    startingSignIn: provider => `Ku sungula ku nghena eka ${provider}...`,
    verifyingCode: provider => `Ku tiyisisa khodi ya wena na ${provider}...`,
    connectedProvider: provider => `${provider} yi hlanganisiwe`,
    connectedPicking: provider => `${provider} yi hlanganisiwe. Ku hlawula modele wa ntolovelo...`,
    signInWith: provider => `Nghena hi ${provider}`,
    openedBrowser: provider => `Hi pfule ${provider} eka xihlamusela-marito xa wena xa inthanete.`,
    autoBrowser: provider =>
      `Hi pfule ${provider} eka xihlamusela-marito xa wena xa inthanete. Pfumelela OpenAmer kwalaho kutani u ta hlanganisiwa hi yoxe — a ku na xo kopiwa kumbe ku namarhetiwa.`,
    externalPending: provider =>
      `${provider} yi nghena hi CLI ya yona. Tirhisa xileriso lexi eka theminali, kutani u vuya u hlawula "Se ndzi nghenile":`,
    deviceCodeOpened: provider =>
      `Hi pfule ${provider} eka xihlamusela-marito xa wena xa inthanete. Nghenisa khodi leyi kwalaho:`,
    pro: 'Xiphurofexinali',
    price: (input, output) => `${input} nghena / ${output} huma hi Mtok`,
    docs: provider => `${provider} matsalwa`
  },
  preview: {
    web: {
      restartFailedMessage: 'OpenAmer a yi kotanga ku sungula nakambe sevha.',
      stillWorking:
        'OpenAmer yi ha tirha, kambe mbuyelo wa ku sungula nakambe a wu fikanga. Komandi ya sevha yi nga ha tirha emahlweni.',
      workspaceReloading: 'Ndhawu yo tirha yi cincile, ku pfula nakambe xiyanghwelo',
      moduleMimeDescription:
        "Swikripti swa module swi nyiketiwa hi muxaka lowu hoxeke wa MIME. Leswi swi vula leswo sevha ya mafayili ya static yi nyiketa app ya Vite/React ematshan'weni ya sevha yo tirha ya phurojeke.",
      unreachableDescription: 'A ri kotekanga ku fikelela tluka ra xiyanghwelo.',
      fallbackTitle: 'Xiyanghwelo',
      appFailedToBoot: 'App ya mbonelo yi tsandzekile ku sungula',
      serverNotFound: 'Server a yi kumekanga',
      failedToLoad: 'Mbonelo wu tsandzekile ku layicha',
      tryAgain: 'Ringeta nakambe',
      restarting: 'OpenAmer yi le ku sunguleni nakambe...',
      askRestart: 'Lava eka OpenAmer ku sungula server nakambe',
      restartingTitle: 'Ku sungula server ya mbonelo nakambe',
      restartingMessage: 'OpenAmer yi tirha eka ndzhaku. Languta console ya mbonelo ku vona ku ya emahlweni.',
      restartFailed: 'Ku sungula server nakambe ku tsandzekile',
      hideConsole: 'Fihla console ya mbonelo',
      showConsole: 'Komba console ya mbonelo',
      hideDevTools: 'Fihla DevTools ya mbonelo',
      openDevTools: 'Pfula DevTools ya mbonelo',
      unknownError: 'Xihoxo lexi nga tiveki',
      restartedTitle: 'Sefa ya mbonelo yi sungurile nakambe',
      reloadingNow: 'Ku layicha mbonelo nakambe sweswi.',
      restartFailedTitle: 'Ku sungula mbonelo nakambe swi tsandzekile',
      lookingRestart: taskId => `OpenAmer yi lava sevha ya nkombiso leswaku yi yi sungula nakambe (${taskId})`,
      startRestartFailed: message => `A swi kotekanga ku sungula sevha nakambe: ${message}`,
      finishedRestarting: message =>
        `OpenAmer yi hetile ku sungula sevha ya nkombiso nakambe${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ku sungula sevha nakambe swi tsandzekile: ${message}`,
      fileChanged: url => `Fayili yi cincile, ku layicha nkombiso nakambe: ${url}`,
      filesChanged: (count, url) => `${count} wa ku cinca ka tifayili, ku layicha nkombiso nakambe: ${url}`,
      watchFailed: message => `A swi kotekanga ku landzelerisa fayili ya nkombiso: ${message}`,
      loadFailedConsole: (code, message) => `Ku layicha swi tsandzekile${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Pfula ${url}`
    },
    tab: 'Xikwembo',
    closeOthers: "Sima tin'wana",
    closeToRight: 'Sima e ku ya ka ha ximoya',
    closeAll: 'Sima hinkwabye',
    closePane: 'Sima pane ya xikwembo',
    loading: 'Ku kongoma xikwembo',
    unavailable: 'Xikwembo xi nanga',
    opening: 'Ku vula...',
    hide: 'Fihla',
    openPreview: 'Vula xikwembo',
    openInBrowser: 'Vula e browser',
    sourceLineTitle: 'Klika ku hlawula · shift-click ku andlala · kokoda ku ya eka ndhawu yo tsala',
    source: 'XIHLOVO',
    renderedPreview: 'XIVONA',
    diff: 'PHAMBANO',
    linkHint: 'âŒ˜/Ctrl-click ku vona phanele yo ringanyeta',
    unknownSize: 'Sayizi leyi ngatiwiyiki',
    binaryTitle: 'Loku swi languteka tanihi fayili ya binary',
    largeTitle: 'Fayili leyi yi kulu',
    previewAnyway: 'Vona kambe',
    truncated: 'Ku kombisa 512 KB yo sungula.',
    noInlineTitle: 'Ku hava voneko ra le ndzeni',
    edit: 'Hlela',
    editing: 'Ku hlela',
    unsavedChanges: 'Mincinceto leyi nga hlayisiwangiki',
    diskChangedTitle: 'Fayili yi cincile eka diski',
    diskChangedBody:
      'Fayili leyi yi cincile ku suka loko u yi pfule. Yi tsala hi ku tlula hi vhekhini ya wena, kumbe tshikela mincinceto ya wena u tlhela u paka?',
    overwrite: 'Tsala hi ku tlula',
    discardReload: 'Tshikela u tlhela u paka',
    console: {
      deselect: 'Tshikela ku hlawula xivulwa',
      select: 'Hlawula xivulwa',
      copyFailed: 'A swi kotekanga ku kopa vuyelo bya konsolo',
      copyEntry: 'Kopa xivulwa lexi',
      sendEntry: 'Rhuma xivulwa lexi eka mbulavulo',
      resize: 'Cinca vukulu bya konsolo yo vona',
      title: 'Konsolo yo Vona',
      sendToChat: 'Rhuma eka mbulavulo',
      copySelected: 'Kopa leswi hlawuriweke eka bodo ya ku kopa',
      copyAll: 'Kopa hinkwaswo eka clipboard',
      copy: 'Kopa',
      clear: 'Sula',
      empty: 'A ku si na marungula ya console.',
      promptHeader: 'Console ya mbonelo:',
      sentTitle: 'Rumeriwe eka chat',
      messages: count => `${count} wa marungula ya khonsoli`,
      selected: count => `${count} swi hlawuriwile`,
      sentMessage: count =>
        `${count} wa minkandziyiso${count === 1 ? 'y' : 'ies'} ya rhekhodo yi engeteriwile eka bokisi ro tsala`
    },
    closeTab: label => `Pfala ${label}`,
    binaryBody: label => `Ku langutisa ${label} swi nga komba matsalwa lama nga hlayekiki.`,
    largeBody: (label, size) => `${label} i ${size}. OpenAmer yi ta komba ntsena 512 KB yo sungula.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ya ha nga namarhetiwa ku nyika mongo.`,
    saveFailed: message => `A swi kotekanga ku hlayisa: ${message}`
  },
  zones: {
    showHeader: 'Komba nhloko',
    hideHeader: 'Fihla nhloko',
    minimize: 'Hunguta',
    restore: 'Vuyisela',
    closeRunningTitle: 'Pfala thebhu leyi tirhaka?',
    closeRunningBody:
      'Chat leyi yi ha tirha (kumbe yi rindzele leswi u swi nghenisaka). Ku pfala thebhu swi yi fihla — session yi hlayisa nhluvuko wa yona naswona yi nga pfuriwa nakambe ku suka eka sidebar.',
    closeRunningConfirm: 'Pfala thebhu',
    closeOthers: "Pfala tin'wana",
    closeToRight: 'Pfala eka xinenene',
    closeAll: 'Pfala hinkwaswo',
    newSessionTab: 'Thebhu leyintshwa ya session',
    dirUp: 'ehenhla',
    dirDown: 'ehansi',
    dirLeft: 'xikhohlo',
    dirRight: 'xinenene',
    pluginDisabledBody: 'Yi pfumelela nakambe eka Swilulamisi → Plugins ku vuyisela phane.',
    editTitle: 'Mavumbiwelo',
    editHint:
      'Hlawula mavumbiwelo, kumbe huda maphane exikarhi ka swiyenge. Tsindza hi xinene eka xiyenge ku avanyisa.',
    reset: 'Vuyisela',
    templates: 'Tithempulete',
    custom: 'Ya wena',
    newGridLayout: 'Mavumbiwelo lamantshwa ya grid',
    saveCurrentAs: 'Hlayisa mavumbiwelo ya sweswi tanihi thempulete',
    nameLayoutPlaceholder: 'Tshaha vito ra mavumbiwelo lawa…',
    zoneEditorTitle: 'Muhleki wa swiyenge',
    editorHintPre: 'tsindza ku avanyisa ·',
    editorHintPost: 'tshinja ntila · huda eka swiyenge ku hlanganisa · huda mindzheko leyi avelanaka ku cinca sayizi',
    templateColumns: 'Tikholumu',
    templateRows: 'Tintila',
    templateGrid: 'Giridi',
    templatePriority: 'Nkoka',
    saveApply: 'Hlayisa & tirhisa',
    notExpressible:
      'Mavumbiwelo lawa ma hlanganela (pinwheel) — a ma ha koteki ku hlayisiwa tanihi mavanyiso lama ngheneleriseke',
    split: dir => `Avanyisa ${dir}`,
    move: dir => `Fambisa ${dir}`,
    pluginDisabled: pluginId => `Xiengetelo xa "${pluginId}" xi timiwile`,
    missingPane: paneId => `phanele leyi kayivelaka: ${paneId}`,
    deletePreset: name => `Susa ${name}`,
    zoneTag: index => `ndhawu ya ${index}`,
    mergeZones: count => `Hlanganisa tindhawu ta ${count}`,
    customZoneName: count => `Tindhawu ta ${count} leti endleriweke wena`,
    layoutNamePlaceholder: fallback => `Vito ra maendlelo (${fallback})`,
    zoneCount: count => `Tindhawu ta ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'Ku pfula session',
      stop: 'Yima',
      restorePrevious: 'Vuyisela xiyimo xo hlayisa xa le ndzhaku',
      restoreCheckpoint: 'Vuyisela xiyimo xo hlayisa',
      restoreFromHere: 'Vuyisela xiyimo xo hlayisa — tirha nakambe ku suka eka xivutiso lexi',
      restoreTitle: 'Vuyisela eka xiyimo xo hlayisa lexi?',
      restoreBody:
        'Hinkwaswo leswi nga endzhaku ka xivutiso lexi swi susiwa eka mbulavurisano, naswona xivutiso xi tirhisiwa nakambe ku suka laha.',
      restoreConfirm: 'Vuyisela & tirha nakambe',
      restoreNext: 'Vuyisela xiyimo xo hlayisa lexi landzelaka',
      goForward: 'Yana emahlweni',
      sendEdited: 'Rhumela meseji leyi lulamisiweke',
      attachingFile: 'Ku hlomathisa…',
      showEarlier: 'Kombisa marungula ya khale',
      loadingResponse: 'OpenAmer yi layicha nhlamuselo',
      thinking: 'Ku ehleketa',
      copy: 'Kopa',
      refresh: 'Pfuxeta',
      moreActions: "Mintirho yin'wana",
      branchNewChat: 'Tluka eka mbulavulo lowuntshwa',
      dismissError: 'Tshika xihoxo',
      readAloudFailed: 'Ku hlaya hi rito swi tsandzekile',
      preparingAudio: 'Ku lulamisela odiyo',
      stopReading: 'Yima ku hlaya',
      readAloud: 'Hlaya hi rito',
      editMessage: 'Hlela rungula',
      expandMessage: 'Andlala rungula',
      scrollToBottom: 'Skrola ehansi',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Namuntlha, ${time}`,
      yesterday: time => `Tolo, ${time}`
    },
    clarify: {
      loadingQuestion: 'Ku layicha xivutiso…',
      other: "Yin'wana (tsala phindzelo ya wena)",
      placeholder: 'Tsala phindzelo ya wena…',
      skip: 'Tshika',
      skipped: 'Ku tshikiwile',
      continueLabel: 'Endelela',
      lateAnswerTip: 'Veka phindzelo leyi tanihi meseji yo landzela',
      lateAnswerHint: 'Xivutiso lexi a xi ha lindi. Hlawula khetho ku xi veka tanihi meseji yo landzela.',
      notReady: 'Xikombelo xo hlamusela a xi si lulamangi',
      gatewayDisconnected: 'Ntlango wa OpenAmer a wu hlanganisiwangi',
      sendFailed: 'A swi kotangi ku rhumela phindulo yo hlamusela',
      lateAnswer: (question, choice) => `Hi mhaka ya "${question}" — nhlamulo ya mina: ${choice}`
    },
    tool: {
      code: 'Khodi',
      copyCode: 'Kopa khodi',
      renderingImage: 'Ku rendara xifaniso',
      copyOutput: 'Kopa vuyelo',
      copyCommand: 'Kopa komando',
      copyContent: 'Kopa vundzeni',
      copyUrl: 'Kopa URL',
      copyResults: 'Kopa mivuyelo',
      copyQuery: 'Kopa xivutiso',
      copyFile: 'Kopa fayili',
      copyPath: 'Kopa ndlela',
      outputAlt: 'Vuyelo bya xitirhisiwa',
      rawResponse: 'Nhlamulo yo ka yi nga hleriwi',
      copyActivity: 'Kopa ntirho',
      recoveredOne: "Ku pfuxiwile endzhaku ka goza rin'we leri tsandzekeke",
      failedOne: "Goza rin'we ri tsandzekile",
      statusRunning: 'Ku tirha',
      statusError: 'Xihoxo',
      statusRecovered: 'Ku pfuxiwile',
      statusDone: 'Ku hetiwile',
      actions: {
        read: 'Hlayiwile',
        reading: 'Ku hlaya',
        opened: 'Ku pfuliwe',
        opening: 'Ku pfula',
        failedToOpen: 'Ku tsandzekile ku pfula',
        searched: 'Ku laviwile',
        searching: 'Ku lava',
        ran: 'Ku tirhile',
        running: 'Ku tirha',
        ranCode: 'Ku tirhile khodi',
        runningCode: 'Ku endla skript'
      },
      prefixes: {
        browser: 'Brawuza',
        web: 'Inthanete'
      },
      titles: {
        browser_click: {
          done: 'Xiphemu xa tluka xi klikiwile',
          pending: 'Ku klika xiphemu xa tluka',
          pendingAction: 'Ku klika'
        },
        browser_fill: {
          done: 'Munda wa fomo wu tatisiwile',
          pending: 'Ku tata munda wa fomo',
          pendingAction: 'Ku tata'
        },
        browser_navigate: {
          done: 'Tluka ri pfuriwile',
          pending: 'Ku pfula tluka',
          pendingAction: 'Ku pfula'
        },
        browser_snapshot: {
          done: 'Xifaniso xa tluka xi tekiwile',
          pending: 'Ku teka xifaniso xa tluka',
          pendingAction: 'Ku teka'
        },
        browser_take_screenshot: {
          done: 'Xifaniso xa xikrini xi tekiwile',
          pending: 'Ku teka xifaniso xa xikrini',
          pendingAction: 'Ku khoma'
        },
        vision_analyze: {
          done: 'Xifaniso xi hlahlobiwile',
          pending: 'Ku hlahloba xifaniso',
          pendingAction: 'Ku hlahloba'
        },
        web_extract: {
          done: 'Hlaya pheji ya webu',
          pending: 'Ku hlaya pheji ya webu',
          pendingAction: 'Ku hlaya'
        },
        web_search: {
          done: 'Webu yi lavisisiwile',
          pending: 'Ku lavisisa webu',
          pendingAction: 'Ku lavisisa'
        },
        write_file: {
          done: 'Fayili yi lulamisiwile',
          pending: 'Ku lulamisa fayili',
          pendingAction: 'Ku lulamisa'
        },
        browser_type: {
          done: 'Thayipile eka tluka',
          pending: 'Ku thayipa eka tluka',
          pendingAction: 'Ku thayipa'
        },
        clarify: {
          done: 'Vutisile xivutiso',
          pending: 'Ku vutisa xivutiso',
          pendingAction: 'Ku vutisa'
        },
        cronjob: {
          done: 'Ntirho wa Cron',
          pending: 'Ku lulamisa ntirho wa Cron',
          pendingAction: 'Ku lulamisa'
        },
        edit_file: {
          done: 'Hlerile fayili',
          pending: 'Ku hlela fayili',
          pendingAction: 'Ku hlela'
        },
        execute_code: {
          done: 'Tirhisile khodi',
          pending: 'Ku tsala skripte',
          pendingAction: 'Ku tsala skripte'
        },
        image_generate: {
          done: 'Tumbuluxile xifaniso',
          pending: 'Ku tumbuluxa xifaniso',
          pendingAction: 'Ku tumbuluxa'
        },
        list_files: {
          done: 'Xaxametile mafayili',
          pending: 'Ku xaxameta mafayili',
          pendingAction: 'Ku hlela'
        },
        patch: {
          done: 'Fayili leyi lulamisiweke',
          pending: 'Ku lulamisa fayili',
          pendingAction: 'Ku lulamisa'
        },
        read_file: {
          done: 'Hlaya fayili',
          pending: 'Ku hlaya fayili',
          pendingAction: 'Ku hlaya'
        },
        search_files: {
          done: 'Tifayili leti lavisiweke',
          pending: 'Ku lava tifayili',
          pendingAction: 'Ku lava'
        },
        session_search_recall: {
          done: 'Matimu ya seshini lama lavisiweke',
          pending: 'Ku lava matimu ya seshini',
          pendingAction: 'Ku lava'
        },
        terminal: {
          done: 'Khomandho leyi tirhisiweke',
          pending: 'Ku tirhisa khomandho',
          pendingAction: 'Ku tirhisa'
        },
        todo: {
          done: 'Mintirho leyi pfuxetiweke',
          pending: 'Ku pfuxeta mintirho',
          pendingAction: 'Ku pfuxeta'
        }
      },
      recoveredMany: count => `Swi vuyiseriwile endzhaku ka magoza ya ${count} lama tsandzekeke`,
      failedMany: count => `Magoza ya ${count} ma tsandzekile`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ku tirhisa ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ku tirhisa ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'Getiweyi ya OpenAmer a yi hlanganisiwangi',
      sendFailed: 'A swi kotekanga ku rhumela nhlamulo yo pfumelela',
      run: 'Tirhisa',
      command: 'Nawu',
      moreOptions: 'Swihlawulelo swo pfumelela swo engeteleka',
      allowSession: 'Pfumelela seshini leyi',
      alwaysAllowMenu: 'Pfumelela nkarhi hinkwawo…',
      jumpToApproval: 'Pfumelelo yi lahiwile',
      reject: 'Ala',
      alwaysTitle: 'Pfumelela xileriso lexi hi nkarhi hinkwawo?',
      alwaysAllow: 'Pfumelela hi nkarhi hinkwawo',
      alwaysDescription: pattern =>
        `Leswi swi engetela patironi ya “${pattern}” eka nxaxamelo wa wena wa nkarhi hinkwawo wa leswi pfumeleriweke (~/.openamer/config.yaml). OpenAmer a yi nge he vutisi hi swileriso swo fana ni leswi — eka sexini leyi kumbe eka tin'wana ta nkarhi lowu taka.`
    }
  },
  desktop: {
    imagePreviewFailed: 'Vuhlahluvi bya xifaniso byi tsandzekile',
    imageAttach: 'Khomelela xifaniso',
    imageWriteFailed: 'Ku tsala xifaniso eka disiki swi tsandzekile.',
    imageAttachFailed: 'Ku khomelela xifaniso swi tsandzekile',
    attachImages: 'Khomelela swifaniso',
    clipboard: 'Bodo yo khomela',
    noClipboardImage: 'A ku kumekanga xifaniso eka bodo yo khomela',
    clipboardPasteFailed: 'Ku namarhela eka bodo yo khomela swi tsandzekile',
    dropFiles: 'Wisa tifayili',
    handoff: {
      pickPlatform: 'Hlawula ndhawu yo ya',
      timedOut: 'Nkarhi wu helile ku lindzela getiweyi. Xana `openamer gateway` yi tirha?',
      success: platform => `Swi hundziseriwe eka ${platform}. Yana mahlweni laha nkarhi wun'wana ni wun'wana.`,
      systemNote: platform => `↻ Swi hundziseriwe eka ${platform} — yana mahlweni laha nkarhi wun'wana ni wun'wana.`,
      failed: error => `Ku hundzisela swi tsandzekile: ${error}`
    },
    audioReadFailed: 'A swi koteki ku hlaya mpfumawulo lowu rhekodiweke',
    sessionUnavailable: 'Sesheni a yi kona',
    createSessionFailed: 'A swi koteki ku vumba sesheni leyintshwa',
    promptFailed: 'Xipfuxeto xi tsandzekile',
    providerCredentialRequired: 'Engeta xivonelo xa muphakeli u nga si rhumela rungula ro sungula.',
    emptySlashCommand: 'Komandi ya slash leyi nga hava',
    desktopCommands: 'Tikomandi ta Desktop',
    yoloArmed: 'YOLO yi lulamiserile ntsheketo lowu',
    yoloOff: 'YOLO yi dzimile',
    yoloToggleFailed: 'A swi koteki ku cinca YOLO',
    unknownProfile: 'Phurofayili leyi nga tiveki',
    setProfileFailed: 'Swi tsandzekile ku veka phurofayili',
    sttDisabled: 'Ku hundzuluxa mbulavulo ku va tsalwa swi dzimile eka swilungiso.',
    stopFailed: 'Ku yima swi tsandzekile',
    regenerateFailed: 'Ku endla nakambe swi tsandzekile',
    editFailed: 'Ku hlela swi tsandzekile',
    resumeFailed: 'Ku ya emahlweni swi tsandzekile',
    resumeStrandedTitle: 'A swi koteki ku layicha sesheni leyi',
    restartToSaveImages: 'Tlhela u sungula OpenAmer Desktop ku hlayisa swifaniso',
    imageDownloadFailed: 'Ku dawuniloda xifaniso ku tsandzekile',
    openImage: 'Pula xifaniso',
    downloadImage: 'Dawuniloda xifaniso',
    savingImage: 'Ku hlayisa xifaniso',
    resumeStrandedBody:
      'Ku hlanganisa ni sesheni leyi swi tsandzekile naswona miringo yo ringeta hi ku tirhisa ximatsi yi tshikile. Kambela leswaku gateway yi tirha, kutani ringeta nakambe.',
    resumeRetry: 'Ringeta nakambe',
    nothingToBranch: 'A ku na nchumu wo endla branch',
    branchNeedsChat: 'Sungula kumbe yisa emahlweni mbulavulo u nga si endla branch.',
    sessionBusy: 'Sesheni yi le ntirhweni',
    branchStopCurrent: 'Yimisa nkarhi wa sweswi u nga si endla branch ya mbulavulo lowu.',
    branchNoText: 'Xitiviso lexi xi hava tsalwa ro endla branch.',
    branchFailed: 'Ku endla branch swi tsandzekile',
    deleteFailed: 'Ku susa swi tsandzekile',
    archived: 'Yi vekiwile eka archive',
    archiveFailed: 'Ku veka eka archive swi tsandzekile',
    cwdChangeFailed: 'Ku cinca directory ya ntirho swi tsandzekile',
    cwdStagedTitle: 'Directory ya ntirho yi lulamisiwile',
    cwdStagedMessage: 'Sungula nakambe backend ya desktop leswaku ku cinca ka cwd ku tirha eka sesheni leyi tirhaka.',
    modelSwitchFailed: 'Ku cinca model swi tsandzekile',
    sessionExported: 'Sesheni yi humesiwe',
    sessionExportFailed: 'A swi kotekanga ku humesa sesheni',
    imageSaved: 'Xifaniso xi hlayisiwile',
    downloadStarted: 'Ku downloada swi sungurile',
    restartToUseSaveImage: 'Sungula nakambe OpenAmer Desktop leswaku u tirhisa Hlayisa Xifaniso.',
    skillCommandsAvailable: count => `Ku na swileriso swa vuswikoti swa ${count}.`,
    warningLine: message => `xilemukiso: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} eka sexini leyi`,
    yoloTitle: 'U hanya kanwe',
    profileStatus: current =>
      `Phurofayili: ${current}. Tirhisa /profile <vito> kumbe xihlawuri xa "Sexini leyintshwa" ku sungula mbulavurisano eka phurofayili yin'wana.`,
    noProfileNamed: (target, available) => `A ku na phurofayili leyi vuriwaka "${target}". Leti nga kona: ${available}`,
    newChatsProfile: name => `Mimbulavurisano leyintshwa yi ta tirhisa phurofayili ya ${name}.`,
    branchTitle: n => `Mpfapfarhuto: Rhavi #${n}`
  },
  errors: {
    genericFailure: 'Ku hoxekile',
    boundaryTitle: 'Ku thyokile eka xikandza xa mutirhisi',
    boundaryDesc:
      'Ku vona ku kumene xihoxo lexi nga languteriwangiki. Mimbulavuxaka na swilulamiselo swa wena swi hlayisekile.',
    reloadWindow: 'Pfula fasitere nakambe',
    openLogs: 'Pfula tilogi'
  },
  ui: {
    search: {
      clear: 'Sula ku lavisisa'
    },
    pagination: {
      label: 'Ku phedza mapeji',
      previous: 'Hundzeke',
      previousAria: 'Ya eka pheji leyi hundzeke',
      next: 'Landzelaka',
      nextAria: 'Ya eka pheji leyi landzelaka'
    },
    sidebar: {
      title: 'Bara ya le tlhelo',
      description: 'Yi kombisa bara ya le tlhelo ya selefouno.',
      toggle: 'Cinca bara ya le tlhelo'
    }
  },
  boot: {
    ready: 'OpenAmer Desktop i nyika',
    steps: {
      connectingGateway: 'Ku boha gateway ya desktop ya nkoka',
      loadingSettings: 'Ku loada settings za OpenAmer',
      loadingSessions: 'Ku loada mimati ya nkarhi',
      startingDesktopConnection: 'Ku sukela nkondzo ya desktop',
      startingOpenAmerDesktop: 'Ku sukela OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Ndzila ya background ya OpenAmer yi heta.',
      backgroundExitedDuringStartup: 'Ndzila ya background ya OpenAmer yi heta loko yi sungula.',
      backendStopped: 'Backend yi yima.',
      desktopBootFailed: 'Desktop yi nga hlula ku sungula',
      gatewayConnectionLost: 'Nkondzo ya gateway yi lahlekeriwe',
      gatewaySignInRequired: 'Kungeni ka gateway ki bohlokile',
      ipcBridgeUnavailable: 'Bridge ya IPC a nga kona.'
    },
    failure: {
      title: 'OpenAmer a nga swi sukela',
      description:
        'Gateway ya background a nga pfuma. Kula nga eku hatisa yindlu yo sungula leyi nga hamble below. Hakuna hiku nga sula malunghana ya swakana ni settings.',
      remoteTitle: 'Kungeni ka gateway ya remote ki bohlokile',
      remoteDescription:
        'Mimati ya gateway ya remote yi helile. Kungeni u nga boha wu hlaya. Hakuna hiku nga sula malunghana ya swakana ni settings.',
      retry: 'Kula namuntlha',
      repairInstall: 'Lulamusa u sungule installer',
      useLocalGateway: 'Use gateway ya ku tsimeka',
      gatewaySettings: 'Settings za gateway',
      back: 'Tuma',
      openLogs: 'Vhula logs',
      repairHint: 'Kulamusa u ta runa installer ni nga tekani eminyeti yakwe ya vukati eka muchini lowutsongo.',
      signOutAndSignIn: 'Kuma u nge boha',
      remoteFailureHint: 'Kula URL ya gateway na kungeni eka Gateway settings, kana switch u ka gateway ya ku tsimeka.',
      hideRecentLogs: 'Rova logs ya nkarhi',
      showRecentLogs: 'Tshwisa logs ya nkarhi',
      signedInTitle: 'U bohile',
      signedInMessage: 'Ku boha gateway ya remote a nga tlula…',
      signInIncompleteTitle: 'Ku nghena a ku hetisiwangi',
      signInIncompleteMessage: 'Fasitere ra ku nghena ri pfariwile ku nga si hela ku tiyisisa.',
      signInFailed: 'Ku nghena ku tsandzekile',
      signInToRemoteGateway: 'Nghena eka giyeti ya le kule',
      identityProvider: 'muhaxi wa vumunhu bya wena',
      remoteSignInHint: signInLabel =>
        `U huma eka seshini ya browser eka eka ya hamburgeru eka o hlayisile, emhula u pfumela ${signInLabel}. Tshanani gateway ya thoko leswaku u fikela backend leyi ya xundzheketo.`,
      signInWithProvider: provider => `Khumana ngop ${provider}`
    },
    desktopBootFailedWithMessage: message => `Khomotinyiko ya desktop hi xanile: ${message}`
  },
  messaging: {
    fieldCopy: {
      MATRIX_USER_ID: {
        label: 'ID ya mutirho wa robotha',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'IDs ya mutirho tshikiyiswaka',
        help: 'Kotombelana. IDs ya mutirho ehahlelelwaka hi nkokwana, eka @mutirho:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL ya timbilisi ya Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL ya timbilisi ye Signal-cli REST esi hatsimbiwiki.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Nomboro ya telefoni',
        help: "Nomboro leyi registriwile enhay'weni wena ya Signal-cli."
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Mutirho wa Signal tshikiyiswaka',
        help: 'Kotombelana. Tintshema ta Signal.'
      },
      WHATSAPP_ENABLED: {
        label: 'Vula timbilisi ya WhatsApp',
        help: 'I tirhwa hi swichudeni leswi hambi. Yi tsundzuka ngale ku loko u tiva leswaku u fanele.'
      },
      WHATSAPP_MODE: {
        label: 'Mburisa ya timbilisi'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Mutirho wa WhatsApp tshikiyiswaka',
        help: 'Kotombelana. Nomboro ta telefoni na IDs ta WhatsApp, ehahlelelwaka hi nkokwana.'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Pfumelela vatirhisi hinkwavo va QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Chanele ya kaya ya QQ',
        help: 'Chanele kumbe ntlawa wa ntolovelo eka ku fikisa cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Vito ra chanele ya kaya ya QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Thekeni ya bot ya Slack',
        help: 'Tirhisa thekeni ya bot ku suka eka OAuth & Permissions endzhaku ko hloma app ya Slack.',
        placeholder: 'Nametela thekeni ya bot ya Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Thekeni ya app ya Slack',
        help: 'Tirhisa thekeni ya level ya app leyi lavekaka eka Socket Mode.',
        placeholder: 'Nametela thekeni ya app ya Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Ti-ID ta vatirhisi va Slack leti pfumeleleriweke',
        help: 'Swibumabumeliwe. Ti-ID ta vatirhisi va Slack to hambanisiwa hi tikoma.'
      },
      MATTERMOST_URL: {
        label: 'URL ya sevha',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Thekeni ya bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Ti-ID ta vatirhisi leti pfumeleleriweke',
        help: 'Swibumabumeliwe. Ti-ID ta vatirhisi va Mattermost to hambanisiwa hi tikoma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL ya sevha ya kaya',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Thekeni ya ku nghena'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'TINomoro ta ID ta vatirhisi va Telegram leti pfumeleriweke',
        help: "Swi bumeriwa. TINomoro ta ID leti hambanisiweke hi tikoma kusuka eka @userinfobot. Handle leswi, munhu un'wana ni un'wana a nga rhumela bot ya wena hi DM."
      },
      TELEGRAM_PROXY: {
        label: 'URL ya proxy',
        help: 'Swi laveka ntsena eka tinethiweki leti Telegram yi pfaleriweke eka tona.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token ya bot',
        help: 'Endla aplikisheni eka Discord Developer Portal, engetela bot, kutani namarhela token ya yona.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'TINomoro ta ID ta vatirhisi va Discord leti pfumeleriweke',
        help: 'Swi bumeriwa. TINomoro ta ID ta vatirhisi va Discord leti hambanisiweke hi tikoma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Muxaka wa nhlamulo',
        help: 'first, all, kumbe off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Pfumela vatirhisi hinkwavo va Discord',
        help: "Ntirho wo tumbuluxa ntsena. Loko swi ri ntiyiso, munhu un'wana ni un'wana a nga rhumela bot hi DM handle xitayelo xa mavume."
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID ya chanele ya kaya',
        help: 'Chanele laha bot yi rhumelaka timeseji to rhangela (cron output, swikumbutso).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Vito ra chanele ya kaya',
        help: 'Vito ro kombisa ra chanele ya kaya eka logs ni output ya status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Pfumela vatirhisi hinkwavo va iMessage',
        help: 'Loko swi ri ntiyiso, tlula xitayelo xa mavume xa BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Pfumela vatirhisi hinkwavo va Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Chanele ya kaya'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Thekeni ya bot',
        help: 'Endla bot hi @BotFather, ivi u namarhela thekeni leyi u nyikiwaka yona.',
        placeholder: 'Namarhela thekeni ya bot ya Telegram'
      }
    },
    states: {
      pending_restart: 'Ku laveka ku tlhela ku sungula',
      retrying: 'Ku ringeta nakambe',
      startup_failed: 'Ku sungula ku tsandzekile',
      connected: 'Swi hlanganyetiwe',
      connecting: 'Swi le ku hlanganyeteni...',
      disabled: 'Swi siviwile',
      fatal: 'Xihoxo',
      gateway_stopped: 'Geti ya marungula yi yimile',
      not_configured: 'Swi lava ku lulamisiwa'
    },
    unknown: 'A ku tiviwi',
    hintPendingRestart: 'Tlhela u sungula gateway eka status bar leswaku ku cinca loku ku tirha.',
    hintGatewayStopped: 'Sungula gateway eka status bar leswaku u hlangana.',
    credentialsSet: 'Vutihlamuleri byi vekiwe',
    needsSetup: 'Ku laveka ku lulamisiwa',
    gatewayStopped: 'Gateway ya marungula yi yimile',
    getCredentials: 'Kuma vutihlamuleri bya wena',
    openSetupGuide: 'Pfula giyidi yo lulamisa',
    required: 'Swi laveka',
    recommended: 'Swi bumabumeriwa',
    noTokenNeeded:
      'Platform leyi a yi lavi token laha. Tirhisa giyidi yo lulamisa leyi nga laha hennhla, kutani u yi endla yi tirha laha hansi.',
    enabled: 'Swi tirhisiwile',
    disabled: 'A swi tirhi',
    unsavedChanges: 'Ku cinca loku nga hlayisiwangiki',
    saving: 'Ku hlayisa...',
    saveChanges: 'Hlayisa ku cinca',
    saved: 'Swi hlayisiwile',
    replaceValue: 'Cinca nhlengo lowu nga kona',
    openDocs: 'Pfula matsalwa',
    restartToApply: 'Ndzulamiso lowu wu ta tirha endzhaku ka ku tlhela ku sunguriwa gateway.',
    restartToReconnect: 'Tikhredenshale letintshwa ti ta tirha endzhaku ka ku tlhela ku sunguriwa gateway.',
    search: 'Lavisisa marungula...',
    loading: 'Ku layisha mapulatifomo ya marungula...',
    loadFailed: 'Ku layisha mapulatifomo ya marungula swi tsandzekile',
    advanced: count => `Swa xiyimo xa le henhla (${count})`,
    clearField: key => `Sula ${key}`,
    enableAria: name => `Pfulela ${name}`,
    disableAria: name => `Tima ${name}`,
    platformEnabled: name => `${name} yi pfuriwile`,
    platformDisabled: name => `${name} yi timiwile`,
    setupSaved: name => `Ndzulamiso wa ${name} wu hlayisiwile`,
    keyCleared: key => `${key} yi suriwile`,
    setupUpdated: name => `Ndzulamiso wa ${name} wu pfuxetiwile.`,
    failedUpdate: name => `Swi tsandzile ku pfuxeta ${name}`,
    failedSave: name => `Swi tsandzile ku hlayisa ${name}`,
    failedClear: key => `Swi tsandzile ku sula ${key}`,
    platformIntro: {}
  },
  sidebar: {
    projects: {
      primaryBadge: 'Hlozeko',
      removeFolder: 'Susa',
      create: 'Ndala',
      menu: 'Miti ya purejenti',
      menuRename: 'Fana na kutana',
      menuAppearance: 'Ntiwiso',
      noColor: 'Akuna ntjhilo',
      menuAddFolder: 'Laya folda',
      menuSetActive: 'Yimela e nkambirhi',
      menuDelete: 'Susa',
      reveal: 'Hlola folda',
      copyPath: 'Kopanya ndlela',
      removeFromSidebar: 'Fihla e-sidebarini',
      createFailed: 'A nga swi ndala purejenti',
      staleBackend:
        'Kambisa i-OpenAmer backend ku ndala purejenti — i-backend yakho ya kule ya app ya desktop (Thero → Kambiso → Backend).',
      deleteConfirm:
        'Loko ku susa purejenti leyi a nga hlayariwaka e-OpenAmer. Mizedi, i-git repos na i-worktrees mi tsakele.',
      startWork: 'Mutlwa wa ntseketelo leyintshwa',
      newWorktreeTitle: 'Mutlwa wa ntseketelo leyintshwa',
      newWorktreeDesc: 'Nika i-mutlwa wa ntseketelo leyi.',
      branchPlaceholder: 'tshimo. my-feature',
      baseBranchPlaceholder: 'Tindzela matafuli…',
      baseBranchNone: 'A nga wari ndi matafuli',
      startWorkFailed: 'A nga swi ndala mutlwa wa ntseketelo',
      convertBranch: 'Phendula mutlwa…',
      convertBranchTitle: 'Phendula mutlwa',
      convertBranchDesc:
        'Vula matafuli leyi a nga hlengetiwanga, kambiwa ndala mutlwa wa ntseketelo wa mutlwa leyi a nga rhuriwanga.',
      convertBranchPlaceholder: 'Tindzela matafuli…',
      convertBranchInstead: 'Phendula mutlwa o leri ku nga kona',
      branchOpenExisting: 'vula',
      branchSwitchHome: 'fika ekaya',
      branchCreateWorktree: 'mutlwa wa ntseketelo leyintshwa',
      branchesLoading: 'Ku layisa matafuli…',
      noBranches: 'A nga wari ndi matafuli',
      removeWorktree: 'Susa mutlwa wa ntseketelo',
      removeWorktreeFailed: 'A nga swi susa mutlwa wa ntseketelo (mintengo leyi a nga sa swariwanga?)',
      removeWorktreeConfirm:
        'Susa e-git (wusa i-directory ya mutlwa wa ntseketelo; i-mutlwa i tsakele), kambiwa fihla i-lane e-sidebarini u mutlwa wa ntseketelo u nga sala e-diskin.',
      removeWorktreeDirty:
        'Mutlwa wa ntseketelo wawu wina mintengo leyi a nga sa swariwanga. Susa ngopfu (u lahlo mintengo), kambiwa fihla i-lane u yi sa ya e-diskini.',
      forceRemove: 'Susa ngopfu',
      back: 'Purejenti hinkwato',
      ideaLabel: 'Xianakanyo',
      ideaPlaceholder: 'Xana phurojekthi leyi yi vulavula hi yini? (yi hlayisiwa eka IDEA.md)',
      ideaGenerate: 'Tumbuluxa xianakanyo',
      ideaGenerating: 'Ku tumbuluxa…',
      ideaShuffle: 'Hundzuluxa titempileti',
      noFolders: 'A ku si na tifolda leti engeteriweke.',
      addFolder: 'Engetela folda',
      sectionLabel: 'Tiphurojeke',
      newButton: 'Phurojeke leyintshwa',
      createTitle: 'Phurojeke leyintshwa',
      createDesc: "Thya ndhawu ya ntirho u engetela folodo yin'we kumbe ku tlula.",
      renameTitle: 'Cinca vito ra phurojeke',
      addFolderTitle: 'Engetela folodo',
      namePlaceholder: 'xikombiso: Skunkworks',
      foldersLabel: 'Tifolodo',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Pfula ${label}`,
      reorder: label => `Hlela ${label} nakambe`,
      toggle: label => `Cinca ku vonaka ka tiseshini ta ${label}`
    },
    loading: 'Ku layisa…',
    loadMore: 'Paka swo tala',
    row: {
      pin: 'Phina',
      unpin: 'Tshunxa phini',
      copyId: 'Kopa ID',
      export: 'Rhumela ehandle',
      branchFrom: 'Rhavi',
      rename: 'Cinca vito',
      archive: 'Veka eka ariva',
      newWindow: 'Fasitere leyintshwa',
      hideTabBar: 'Fihla bara ya tithebe',
      openInNewTab: 'Pfula eka thebe leyintshwa',
      openInSplit: 'Pfula eka xiphemu',
      copyIdFailed: 'A swi kotekanga ku kopa ID ya seshini',
      sessionActions: 'Swiendlo swa seshini',
      sessionRunning: 'Seshini ya ha tirha',
      needsInput: 'Yi lava mavonelo ya wena',
      waitingForAnswer: 'Yi rindzele phindulo ya wena',
      finishedUnread: 'Yi herile â€” a yi si hlaya',
      backgroundRunning: 'Ntirho wa le endzhaku wa ha tirha',
      renamed: 'Vito ri cincisiwile',
      renameFailed: 'Ku cinca vito ku tsandzekile',
      renameTitle: 'Cinca vito ra seshini',
      renameDesc: 'Nyika chat leyi nhloko-mhaka yo tsundzukiwa. Siya yi ri hava ku yi susa.',
      untitledPlaceholder: 'Seshini yo hava vito',
      ageNow: 'sweswi',
      ageDay: 's',
      ageHour: 'a',
      actionsFor: title => `Swiendlo swa ${title}`,
      handoffOrigin: platform => `Hundziseriwe ku suka eka ${platform}`,
      ownedByProfile: profile => `Phurofayili: ${profile}`,
      untitledChat: id => `Bulo ${id}`,
      ageMin: 'min'
    },
    nav: {
      'new-session': 'Seshini yintshwa',
      skills: 'Vuswikoti',
      messaging: 'Ku rhumela mahungu',
      artifacts: 'Swivumbiwa'
    },
    searchAria: 'Lava tisesheni',
    searchPlaceholder: 'Lava tisesheni…',
    clearSearch: 'Susa vulavisisi',
    results: 'Timbuyelo',
    pinned: 'Swi piniwile',
    sessions: 'Tisesheni',
    cronJobs: 'Mintirho ya Cron',
    groupAriaGrouped: "Komba tisesheni tanihi nongonoko wun'we",
    groupAriaUngrouped: 'Hlanganisa tisesheni hi ndhawu ya ntirho',
    showProjects: 'Komba tiphurojeke',
    showSessions: 'Komba tisesheni',
    groupTitleGrouped: 'Hlukanisa tisesheni',
    groupTitleUngrouped: 'Hlanganisa hi ndhawu ya ntirho',
    allPinned: 'Hinkwaswo laha swi piniwile. Susa phini eka chati leswaku yi vonaka eka sweswinyana.',
    shiftClickHint: 'Shift-click chati ku yi pina',
    noWorkspace: 'Ku hava ndhawu ya ntirho',
    noProject: 'Ku hava phurojeke',
    projectEmpty: 'A ku si na tisesheni',
    noSessions: 'A ku si na tisesheni',
    dateDivider: {
      today: 'Kale siku leri',
      yesterday: 'Tshamano',
      thisWeek: 'Kale vhiki leri',
      lastWeek: 'Vhiki leri hundzeke',
      thisMonth: "Kale n'hweti leyi"
    },
    noMatch: query => `A ku na tiseshini leti fambelanaka na “${query}”.`,
    newSessionIn: label => `Seshini leyintshwa eka ${label}`,
    showMoreIn: (count, label) => `Kombisa tin’wana ta ${count} eka ${label}`,
    loadCount: step => `Layicha tin’wana ta ${step}`
  },
  composer: {
    snippets: {
      codeReview: {
        text: 'Ndzi kula leswi hinkwabyo swi nga na bugs, regressions ni swi tekisi swo tika.',
        label: 'Nkambisiso wa khodi',
        description:
          'Kambisisa cinco ya sweswi hi swivuyelo swo tlhelela emurhu, milandzu leyi tshikeleriweke ni mikambisiso leyi kayivelaka.'
      },
      implementationPlan: {
        label: 'Ndlela ya u tirha',
        description: 'Kombisa ndlela ya ku ha ndzi ra swi titimela code.',
        text: 'Endla ndlela yo kondhela ya u tirha.'
      },
      explainThis: {
        label: 'Hlamusela leswaku',
        description: 'Hamba u vona ka ha code yo hlawuriwile u vaka mavhana a nkoka.',
        text: 'Hlamusela ka ha leswi swi tirha u ndzi byele eka mavhana a nkoka.'
      }
    },
    message: 'Meseji',
    placeholderStarting: 'Ku sungula OpenAmer...',
    placeholderReconnecting: 'Ku hlanganisa nakambe eka OpenAmer…',
    placeholderFollowUp: 'Rhumela meseji yo landzela',
    startVoice: 'Sungula mbulavulo wa rito',
    queueMessage: 'Veka meseji endzeleni',
    steer: 'Kongomisa ntirho lowu',
    stop: 'Yima',
    send: 'Rhumela',
    speaking: 'Ku vulavula',
    transcribing: 'Ku tsala mbulavulo',
    thinking: 'Ku ehleketa',
    muted: 'Ku pfariwile',
    listening: 'Ku yingisela',
    muteMic: 'Pfala mikrofoni',
    unmuteMic: 'Pfula mikrofoni',
    stopListening: 'Yima ku yingisela u rhumela',
    stopShort: 'Yima',
    endConversation: 'Hetisa mbulavulo wa rito',
    endShort: 'Hetisa',
    hotkeyDescs: {
      'composer.help': 'pfuno leyi ya xihatla (susa ku yi pfala)',
      'composer.sendNewline': 'rhumela · Shift+Enter ku nghenisa layini leyintshwa',
      'composer.sendQueued': 'rhumela ntirho lowu landzelaka eka ndandanda',
      'keybinds.openPanel': 'tindlela hinkwato ta khibodo',
      'composer.cancel': 'pfala popover · tshika ntirho',
      'composer.history': 'cinca popover / matimu',
      'composer.mention': 'Vula mathlele, tifolda, ti-url, git',
      'composer.slash': 'Paleti ya swileriso ya slash'
    },
    attachUrlTitle: 'Hlanganisa URL',
    attachUrlDesc: 'OpenAmer i ta lava tluka ivi yi ri katsa tanihi mongo wa nkarhi lowu.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Katsa URL hinkwayo, xik.',
    attach: 'Hlanganisa',
    attachmentOnly: 'ntirho wa swihlanganisi ntsena',
    emptyTurn: 'ntirho lowu nga ri na nchumu',
    editingInComposer: 'Ku hlela eka composer',
    editingQueuedInComposer: 'Ku hlela ntirho lowu hlayisiweke eka composer',
    queueEdit: 'Hlela',
    queueSendNext: 'Landzelaka',
    queueSend: 'Rhumela',
    queueDelete: 'Susa',
    queueResume: 'Tshwela emahlweni',
    stopDictation: 'Tshika ku vula',
    transcribingDictation: 'Ku tsala mavulavulelo',
    voiceDictation: 'Ku vula hi rito',
    speakReplies: 'Hlaya tinhlamulo hi rito',
    stopSpeakingReplies: 'Tshika ku hlaya tinhlamulo hi rito',
    lookupLoading: 'Ku lavisisa…',
    lookupNoMatches: 'A ku na swi fanaka.',
    lookupTry: 'Ringeta',
    lookupOr: 'kumbe',
    commonCommands: 'Swileriso swo toloveka',
    hotkeys: 'Tikhi to hatlisa',
    helpFooter: 'Swi pfula phaneli hinkwayo Â· backspace yi pfala',
    commandDescs: {
      '/help': 'Nxaxamelo hinkwawo wa swileriso + tikhi to hatlisa',
      '/clear': 'Sungula seshini leyintshwa',
      '/resume': 'Yisa emahlweni seshini ya khale',
      '/details': 'Lawula ntikelo wa vuxokoxoko bya tsalwa',
      '/copy': 'Kopa leswi hlawuriweke kumbe rongo ro hetelela ra muthusi',
      '/quit': 'Huma eka openamer'
    },
    tipPost: 'ku kombetela tifayili endzeni.',
    snippetsTitle: 'Swiphemu swa xivutiso',
    snippetsDesc: 'Hlawula xivutiso xo sungula ku xi nghenisa eka ndhawu yo tsala.',
    dropFiles: 'Tshikela tifayili ku ti namarhela.',
    dropSession: 'Tshikela ku xhumanisa mbulavulo lowu.',
    queueResumeTip: 'Yi yimisisiwile hi Stop — rhumela nakambe swilo leswi yimelaka',
    queueStuckTitle: 'Rongwa leri yimelaka a ri rhumeriwanga',
    queueStuckBody:
      'Rongwa leri yimelaka ri tshama ri tsandzeka ku rhumeriwa. Ri ha ri eka nongonoko — ringeta ku ri rhumela nakambe.',
    previewUnavailable: 'Xivonelo a xi kumeki',
    dictating: 'Ku dikitara',
    preparingAudio: 'Ku lulamisa odiyo',
    speakingResponse: 'Ku vula nhlamulo',
    readingAloud: 'Ku hlaya hi gelegele',
    themeSuggestions: 'Switsundzuxo swa theme ya desikithopo',
    noMatchingThemes: 'A ku na theme leyi fambelanaka.',
    themeTryPre: 'Ringeta',
    themeTryPost: '.',
    attachLabel: 'Nametela',
    files: 'Tifayili…',
    folder: 'Folida…',
    images: 'Swifaniso…',
    pasteImage: 'Nametela xifaniso',
    url: 'URL…',
    promptSnippets: 'Swiphemu swa switsundzuxo…',
    tipPre: 'Xitsundzuxo: tsala',
    wakingProfile: profile => `Ku pfuxa ${profile}…`,
    newSessionPlaceholders: [
      'Hi aka yini?',
      'Nyika OpenAmer xintirhwana',
      'U ehleketa yini?',
      'Hlamusela leswi u swi lavaka',
      'Hi fanele hi tirhana na yini?',
      'Vutisa xin’wana ni xin’wana',
      'Sungula hi xikongomelo'
    ],
    followUpPlaceholders: [
      'Rhumela xivutiso xo landzelela',
      'Engetela vuxokoxoko',
      'Antswisa xikombelo',
      'Ku landzela yini?',
      'Yana mahlweni',
      'Yisa ekule',
      'Lulamisa kumbe u ya mahlweni'
    ],
    queued: count => `${count} Yi le layinini`,
    queuedPaused: count => `${count} Yi le layinini — yi yimisiwile`,
    attachments: count => `${count} xiengetelwa${count === 1 ? '' : 's'}`,
    previewLabel: label => `Languta ${label} ka ha ri mahlweni`,
    couldNotPreview: label => `A swi kotekanga ku languta ${label} ka ha ri mahlweni`,
    removeAttachment: label => `Susa ${label}`,
    promptLab: {
      title: 'Lab ya prompt',
      description: 'Tindzika, tsala hi ya nkoka, kumbe hlayisa wena emisebenzi yakho.',
      searchPlaceholder: 'Tindzika emisebenzi',
      saved: 'Emisebenzi leyi hlayisweke',
      savedEmpty: 'A ku na emisebenzi leyi hlayisweke',
      topicsTitle: 'Minyana',
      showLess: 'Tisa ka kancane',
      showMore: 'Tisa ka tala',
      filterAll: 'Hinkwabyo',
      filterCore: 'OpenAmer',
      filterOwn: 'Ya mina',
      empty: 'A ku na prompt leyi humana',
      emptyHint: 'Kuma nkoka leyi nga ta kumbe hlayisa tindziki.',
      newPrompt: 'Prompt leyintshwa',
      newPromptTitle: 'Nhlangano',
      newPromptBody: 'Text ya prompt ni [placeholders]',
      savePrompt: 'Hlayisa prompt',
      cancelPrompt: 'Tika',
      bookmark: 'Bukumela prompt',
      unsavePrompt: 'Susa bukumela',
      removePrompt: 'Susa prompt',
      suggestedByCore: 'Yi kongonyana hi OpenAmer',
      createdByYou: 'Yi hlayiswe hi wena',
      insertHint: 'loko u tika prompt, yi fakiwa eka composer',
      topics: {
        analyze: 'Anayiza',
        ask: 'Vutisa',
        assist: 'Pfuna',
        followUp: 'Landzelela',
        code: 'Kody',
        create: 'Anha',
        edit: 'Lulama',
        learn: 'Dyondzo',
        optimize: 'Kokota',
        personalize: 'Endlaka',
        prepare: 'Lulamela',
        troubleshoot: 'Lulamela swirongo'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Hlayeha ndzondzoko leyi hlpaniwaka hi AI na ndzondzoko yo hlayiswa hi vhu hi [purpose]: matimba, swirongo leswi nga twanani, na ku loko ndlela leyi nga wina eka ndlela leyi.',
          title: 'Hlayeha AI na ndzondzoko yo hlayiswa hi vhu'
        },
        'compare-options': {
          body: 'Tsala mahu positives na negatives ta [Option A] na [Option B] hi [project] hi ku kongoma milawu leyi nga yini, kutani u bika kuhayiswa ka ndlela leyi.',
          title: 'Bika milawu A na B'
        },
        'compare-history': {
          body: 'Hlayeha leswi [projects or approaches] a swi hlayiswile hi [time range] u rhwalu leswi nga swi ta swa nkoka.',
          title: 'Hlayeha matimba ya khale'
        },
        'summarize-differences': {
          body: 'Kongoma mahu differences ya key ya [tool 1] na [tool 2] hi [use case] hi tafula: nkoka, nhlengheto, matimba, nkangala.',
          title: 'Kongoma mahu differences ta switool'
        },
        'root-cause': {
          body: 'Kondlula [symptom] u hlahluva nkangala wa nkoka u rhwalu na ku vuyela. Hi ya ka hypothesis engi, ndzi nga vula nkondlo leyi nga ta hlahluva leswaku ndi si nga.',
          title: 'Hlahluva nkangala u rhwalu na symptom'
        },
        'measure-claim': {
          body: 'Ndi ehleketi [claim]. Ndzi ta hlahluva nkondlo yo ku kongoma leswaku ndi ta pfumelisa ku pfumelisa ku disprova, kutani ndzi ta yi rhendzela u rhwalu nhlangano.',
          title: 'Hika nhlekanhi ku nkondlo'
        },
        'clarify-scope': {
          body: "U nga ta sungula [task], vutisa minhlangano ya ntsevu leyi tin'wini tona ta nga tika nhlekanhi ya nhlekanhi.",
          title: 'Hlahluva u nga ta anha'
        },
        'challenge-assumptions': {
          body: 'Hlista dyondzisiwo hinkwaswo leti pulani leyi yi endlaka hi [area]. Markha lava lavuriweke ni lava nga mavutiso.',
          title: 'Hlulukisa dyondzisiwo leti fihliweke'
        },
        'whats-missing': {
          body: 'Ku pfala yini leswi tsaleriweke kona leswi endlaka leswaku [goal] yi vuriwe yi herile? Vula swilo swo tshamela eka voko, swivumehi, maphepha ni ku hlayisa mavonelo ya vutlhari hi ndlela yo riperanyana.',
          title: 'Ku tshamela yini leswi nga riki kona'
        },
        'decision-record': {
          body: 'Tsala xirukutyo xa xiboho xo tshamela [decision]: vutshila, tinyembxelo leti hlayisiweke, xiboho, vuyelo, ni leswi nga yi hundzulaka.',
          title: 'Tsala xirukutyo xa xiboho'
        },
        'second-opinion': {
          body: 'Tshamela ku va muhloloxana loyi a nga tshembi [plan or code]. U nga vula yini leswi nga ongeka ku sungula, naswona xitshuki xo tshamela ku xivika i xana?',
          title: 'Nyika vumunhu bya vutlhari'
        },
        'plan-my-day': {
          body: 'Hlela ntirho lowu nga heriki eka projekti leyi hi ku landza vuyelo naswona hlawula swilo swintlha leswi nkarhi wa mina wa namuntlha wu fanele ku endla, ni xivutiso xa xana.',
          title: 'Hlela siku ra mina'
        },
        'summarize-thread': {
          body: 'Pfumalanya xinyoriso lexi: xiboho leti endliweke, swivutiso swo tshamela, ni leswi nga landza. Yi va ni marito yo tlula 150.',
          title: 'Pfumalanya xinyoriso lexi'
        },
        'draft-reply': {
          body: 'Tsala xiphindulo xa [message] hi ririmi ra mina: xi va xik’wana, xa ntiyiso, ku nga ri na swilo swo tshamela. Vula xilo xin’we lexi ndzi swi lavaka eka vona.',
          title: 'Tsala xiphindulo'
        },
        checklist: {
          body: 'Hundzuluxa [goal] ku va xilista xa swilo swo landzana ni ndlela yo vutisa xilo xin’we ni xin’we, leswaku ku nga ri na xilo xo vuriwa xi herile handle ka voko.',
          title: 'Hundzuluxa lexi ku va xilista'
        },
        'meeting-notes': {
          body: 'Hundzuluxa switsalwana leswi ku va ntirho wo endla ni munhu loyi a faneleke ku swi endla ni nkarhi lowu lowu landzaka, ube u hlista leswi nga riki na xiboho.',
          title: 'Switsalwana ku va ntirho'
        },
        'resume-work': {
          body: 'Hlawula vutshila bya projekti leyi naswona ndzi byelele hi ku tshamela lahi hi yimeke, leswi lavuriweke, ni nkarhi lowu lowu landzaka.',
          title: 'Sungula lahi hi yimeke'
        },
        'find-open-todos': {
          body: 'Hlela projekti leyi ku lava TODO, FIXME ni ntirho lowu nga heriki, ube u va hlawula hi ku landza vutlhari loko swi salisela.',
          title: 'Humelela swilo swo tshamela'
        },
        'recap-session': {
          body: 'Pfumalanya xinyoriso xa nkarhi lowu lowu hundzuleke eka [topic]: xana ku hundzuleka yini eka disk, xana i yini lexi vuriweke ntsena, ni leswi swi lavaka voko.',
          title: 'Pfumalanya xinyoriso xa nkarhi lowu lowu hundzuleke'
        },
        'catch-up-changes': {
          body: 'N’awisa leswi hundzuleke eka repo leyi ku sukela [date or commit] naswona u hlawula ku hundzuka ka vutshila eka ku hundzuluxa ni ku hlela.',
          title: 'Landa ku cinca'
        },
        'restore-context': {
          body: 'Hlanganisa context ya mina ya [task] kuHuma e-repo ni e-notes: leswi yi endlaka, xana yi tivisiwa njhani, na laha yi tlhelaka yi hlundzukaka.',
          title: 'Vuxongela context ya mina'
        },
        'code-review': {
          body: 'Hlolisa ku cinca loku ku rhula leswi nga tsalekiweke, mikhaka leyi salikiye na tests leti nga riki kona. Rhula swivumehi hi ku ya hi vutlhari, hi fayila na layini.',
          title: 'Hlolisa code'
        },
        'implementation-plan': {
          body: "Tsala plan yo vumba yo vutshila ku tlhela u kota ku khumba code: fayila, ndlela yo cinca, risk, na ndlela leyi n'wana un'wana wu tivisiwaka ngona.",
          title: 'Plan yo vumba'
        },
        'explain-this': {
          body: 'Hlamusela ndlela leyi yi tirhaka ngona u ndzi kombise fayila leti ririkiweke: entry point, ndlela yo famba ka data, na xiyenge lexi nga riki byari.',
          title: 'Hlamusela code leyi'
        },
        'write-tests': {
          body: 'Tsala tests leti ku cincaka loku ku salikiye, ku katsa leyi nga tivisiwaka ku tlhela ku lulamisiwa. Ti hlayise u kombise swivumehi.',
          title: 'Tsala tests leti salikiye'
        },
        'find-bug': {
          body: "Humele laha [symptom] yi humaka. Vumba hypothesis yin'we hi n'wana, yi tivise kumbe yi vuleni hi ku pima, kutani u cinca code.",
          title: 'Humele bug'
        },
        'tighten-diff': {
          body: 'Hlantswa ku cincaka loku ku va diff yo vutshila leyi lulamisaka xiphiqo. Rhula leswi u nga swi salisaka na xana hikwalahala yini.',
          title: 'Hlayisa diff yi va yo vutshila'
        },
        'scaffold-feature': {
          body: "Vumba [feature] ku sukela eku sunguleni ku fika eku maheleni: data model, entry point, tests na docs. Pfa fayila yin'wana na yin'wana leyi u yi vumbaka.",
          title: 'Vumba feature'
        },
        'write-readme': {
          body: 'Tsala README ya projekti leyi: leswi yi endlaka, ndlela yo yi hlayisa, ndlela yo tivisa leswi yi tirhaka, na vutlhari byobyari.',
          title: 'Tsala README'
        },
        'api-endpoint': {
          body: "Engetela endpoint ya [resource]: route, validation, mikhaka ya error na test yin'we hi n'wana. Landzela ndlela leyi khomekeke.",
          title: 'Engetela endpoint'
        },
        'ui-component': {
          body: 'Vumba [component] hi ku tirhisa primitives leti khomekeke: states yo load-a, yo va empty, error na full, ku katsa na keyboard access.',
          title: 'Vumba UI component'
        },
        'sample-data': {
          body: 'Vumba sample data yo vutshila ya [entity]: rows 20 leti kombisaka mikhaka leyi UI yi fanele ku tiyisela kona.',
          title: 'Vumba sample data'
        },
        'rename-across': {
          body: 'Hlela [old name] ku [new name] ehenhla loko li tirhisiwa, kuhlanganisa miwonga, swihlawuri na config. Hamba hi vhuya hi vhuya.',
          title: 'Hlela hi codebase'
        },
        'extract-function': {
          body: 'Tirhisa [block] hi function leyi nga ri na vito na test. Hlala hi ndlela leyi yi fanaka, u vuyisa leswaku vito ri kahle.',
          title: 'Tirhisa function'
        },
        'migrate-api': {
          body: 'Hlela [call site] ku [new API]. Hlela vhuya hi vhuya hi vhuya.',
          title: 'Hlela ku new API'
        },
        'update-deps': {
          body: 'Hlela [dependency] hi version leyi yi fanaka, run checks, u vuyisa leswi swi khathiwile hi diff leyi yi khathiwile.',
          title: 'Hlela dependencies'
        },
        'format-pass': {
          body: 'Run formatter hi [path] hi commit hi vhuya hi vhuya. Vuyisa diff yi yi fanaka hi formatting.',
          title: 'Phasi ya formatter ntsena'
        },
        'tour-codebase': {
          body: 'Hamba hi reading tour hi codebase: file hi file, hi vhuya hi vhuya.',
          title: 'Endzela khodi hinkwayo'
        },
        'teach-concept': {
          body: 'Fundzisa [concept] hi ku sungula hi leswi ndzi swi khoma hi [related thing], hi example yi khoma na trap.',
          title: 'Nidyondzise mianakanyo'
        },
        'trace-dataflow': {
          body: 'Trace [value] hi vhuya hi vhuya hi vhuya. Hlala hi file na function.',
          title: 'Landzelela ku famba ka data'
        },
        'quiz-me': {
          body: 'Quiz me on [topic] hi vhuya hi vhuya hi vhuya. Vuyisa leswi ndzi swi khoma.',
          title: 'Nivutise'
        },
        'reading-list': {
          body: 'Hamba hi reading list hi [topic]: primary sources hi vhuya hi vhuya.',
          title: 'Lulamisa nongonoko wa ku hlaya'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] hi vhuya hi vhuya hi vhuya. Hlala hi top three costs hi numbers.',
          title: 'Profayila ndlela leyi tirhisiwaka ngopfu'
        },
        'reduce-tokens': {
          body: 'Cut token cost hi [prompt or request] hi vhuya hi vhuya. Vuyisa before and after.',
          title: 'Hunguta ndhlando wa token'
        },
        'cache-plan': {
          body: 'Design cache hi [call]: key, invalidation, staleness risk, test hi vhuya hi vhuya.',
          title: 'Hundzu cache'
        },
        'query-tuning': {
          body: 'Heta [query] ehleketaka u ku hlayisa plan nga tlhela naswona emixhakeni. Efundzweni plan nga si tshama, u vula leswaku u yima.',
          title: 'Lulamisa query'
        },
        'bundle-size': {
          body: 'Hlamusa leswi hlangaleleleke [bundle] u grow ka [size] u susa hi ku nga tsakele. Hlaya leswi huhambeleke.',
          title: 'Kulisa bundle'
        },
        'set-tone': {
          body: 'Kusukela namuntlha, hlamusa hi [tone, e.g. blunt and short]. Kuma code na commits hi English.',
          title: 'Lulamisa tone'
        },
        'set-format': {
          body: "Hlamusa hi result leri sungula, emini kambe tin'wana leti tharu. A ku na preamble, a ku na summary end.",
          title: 'Lulamisa format ya hlamusa'
        },
        'define-boundaries': {
          body: "Tandzika tin'wana tino lawu hi project leyi: ntirho [do this], un'anga [do that]. Ma tirhise handle wa ku vula again.",
          title: 'Hlamusa leswi endlaka na leswi nga endlaka'
        },
        'remember-context': {
          body: 'Hlayisa leswaku hi context leyi nga tika: [fact]. Yi tirhisa hi sessions tintsongo handle wa ku vula.',
          title: 'Tandzika context leyi'
        },
        'explain-my-style': {
          body: "Hlaya emilayeni ya mine ya heti, u hlamusa style ya mine ya tirha hi n'wana tintaru, kutani u ndzi vula leswi u nga ta swika.",
          title: 'Hlaya style ya mine'
        },
        'release-checklist': {
          body: 'Yika checklist ya release ya [version]: leswi hlangaleleleke, leswi huma, leswi ku vula, na trigger ya rollback.',
          title: 'Checklist ya release'
        },
        'migration-plan': {
          body: 'Yika plan ya migration ya [change]: nhlanhlo ya steps, leswi huma twice hi ku kongoma, na ku hlangalela stage leyi nga leyi.',
          title: 'Plan ya migration'
        },
        'test-plan': {
          body: 'Yika plan ya test ya [feature]: cases leti dlhiki, test leyi nga leyi, na leyi u nga ta yika sungula.',
          title: 'Plan ya test'
        },
        'risk-register': {
          body: 'Hana risks ta [plan] na probability, impact na signal ya xopana leyi antswa ngopfu.',
          title: 'Register ya risks'
        },
        'rollback-plan': {
          body: 'Yika plan ya rollback ya [change]: steps ya ku tika, data leyi fanele ku hlayisiwa, na ku hlangalela leswaku rollback yi tirhile.',
          title: 'Plan ya rollback'
        },
        'debug-repro': {
          body: 'Akha xikombiso xitsongo swinene xa ku endla nakambe xa [bug] ivi u kombisa loko xi tsandzeka. U nga endli ndzulamiso ku nga si va na xikombiso xa ku endla nakambe lexi tiyisekeke.',
          title: 'Akha xikombiso xa ku endla nakambe'
        },
        'read-stacktrace': {
          body: 'Hlaya xihlayi xa stack lexi, u boxa fureme yo sungula leyi nga ya hina, naswona u vula leswaku khodi a yi ri eka xiyimo xihi eka ndhawu yoleyo.',
          title: 'Hlaya xihlayi xa stack'
        },
        'flaky-test': {
          body: 'Kuma leswaku i yini lexi endlaka leswaku [test] yi nga tiyiseki: xana i nkarhi, xiyimo lexi avelaneke kumbe mbango? Vika vumbhoni, kutani u lulamisa xivangelo.',
          title: 'Lawula test leyi nga tiyisekangiki'
        },
        'env-diff': {
          body: 'Pimanyisa mbango laha [thing] yi tirhaka kona ni laha yi tsandzekaka kona: mavhexini, tindlela, swihlawulekisi swa mbango, timfanelo.',
          title: 'Pimanyisa mimbango'
        },
        'recover-state': {
          body: "Xiyimo lexi xi thyohile: [symptom]. Kuma leswi ha ri kahle, u endla kopi ya swona, kutani u lulamisa hi xiphemu xin'we lexi tiyisekekeke hi nkarhi.",
          title: 'Vuyisa xiyimo lexi thyohile'
        }
      }
    }
  },
  statusStack: {
    agents: 'Hawutana',
    running: 'Tshembele',
    stop: 'Yima',
    dismiss: 'Hlahluva',
    coding: {
      title: 'Xitimela xa ntirho',
      noBranch: 'A nga si tsanga yindlu',
      detached: 'Ku huma',
      clean: 'Hlantswe',
      review: 'Hlaye',
      close: 'Sika',
      openChanges: 'Vula Kusinthiwa',
      openFile: 'Vula Xisemo',
      stage: 'Xuma',
      unstage: 'Hlumisa',
      stageAll: 'Xuma hinkwayo',
      viewAsTree: 'Vona hi xitimela',
      viewAsList: 'Vona hi xinyangu',
      revert: 'Rova eshwareni',
      revertAll: 'Rova hinkwayo eshwareni',
      revertConfirm:
        'Lahla kusinthiwa eka xisemu leswi u vula ku swi hlamusa eka ximo ra ku tika? Leswi a nga swi voniwi.',
      revertAllConfirm: 'Lahla kusinthiwa hinkwayo u swi hlamusa mavhana eka ximo ra ku tika? Leswi a nga swi voniwi.',
      staged: 'Xumile',
      noChanges: 'A ku na kusinthiwa',
      notRepo: 'A nga ri Git repository',
      noDiff: 'A ku na diff ya vona',
      scopeUncommitted: 'Swi nga tiki',
      scopeBranch: 'Yindlu',
      scopeLastTurn: 'Ntilo ya u sweswi',
      commit: 'Tika',
      commitAndPush: 'Tika & Huma',
      generateCommitMessage: 'Kota nhlamuselo ya ku tika',
      stopGenerating: 'Yima ku kota',
      commitPlaceholder: 'Rungula (âŒ˜â†µ ku endla commit)',
      createPr: 'Endla PR',
      openPr: 'Pfula PR',
      ghMissing: 'Faka GitHub CLI (gh) ni ku nghena leswaku u pfula ti-PR',
      agentShip: 'Vutisa OpenAmer ku pfula PR',
      agentShipPrompt:
        'Kambisisa swinco swa sweswi, endla commit ya swinco hi rungula lero vonaka ra conventional-commit, sindzisa brenchi, kutani u pfula PR.',
      newBranch: 'Brenchi leyintshwa',
      worktrees: 'Swihlahla swa ntirho',
      changed: count => `${count} swi cinciwile`,
      ahead: count => `${count} mahlweni`,
      behind: count => `${count} endzhaku`,
      branchOffFrom: base => `Rhavi lerintshwa ku suka eka ${base}`,
      switchTo: branch => `Cincela eka ${branch}`,
      switchFailed: branch => `A swi kotekanga ku cincela eka ${branch}`
    },
    background: count => `${count} Le ndzhaku`,
    subagents: count => `${count} Muyimeri lontsongo${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Mintirho ${done}/${total}`,
    exit: code => `huma ${code}`
  },
  rightSidebar: {
    terminal: 'Xitimi',
    noFolderSelected: 'Hakuna folda yo hlalelwa',
    changeCwdTitle: 'Fikisa folda ya tirho',
    remotePickerTitle: 'Kharhi folda ya xibuko',
    remotePickerDescription: 'Fikisa folda e backend yo kotana.',
    remotePickerSelect: 'Kharhi folda',
    openFolder: 'Vula folda',
    refreshTree: 'Fikisa mutlwa',
    collapseAll: 'Fihla folda hinkwabye',
    previewUnavailable: 'Xikwembo xi nanga',
    noProjectTitle: 'Hakuna phurojeka',
    noProjectBody: 'Vula phurojeka ku vona mafayili ni ku xaxeta tinhluso.',
    noProjectOpen: 'Hakuna phurojeka e vulaka',
    noDiffs: 'Hakuna tinhluso',
    unreadableTitle: 'A nga ta swi kota',
    emptyTitle: 'Hlaye',
    emptyBody: 'I folda i le hlaye.',
    treeErrorTitle: 'Xosa ya mutlwa',
    treeErrorBody: 'Mutlwa wa fayili wa xaniseka nge xosa loko a ala i folda.',
    tryAgain: 'Kombama',
    loadingTree: 'Ku kongoma mutlwa wa fayili',
    loadingFiles: 'Ku kongoma mafayili',
    terminalHide: 'Fihla xitimi',
    terminalsAria: 'Txitimi',
    terminalNew: 'Xitimi xintshwa',
    terminalCloseOthers: "Sima tin'wana",
    terminalCloseAll: 'Sima hinkwabye',
    addToChat: 'Lulela xichat',
    aria: 'Sidebar ya xinene',
    panelsAria: 'Mapaneli ya sidebar ya xinene',
    files: 'Sisiteme ya mafayili',
    folderTip: cwd => `${cwd} — tsindziyela ku cinca foldara`,
    couldNotPreview: path => `A swi kotekanga ku langutisa ${path}`,
    unreadableBody: error => `A swi kotekanga ku hlaya foldara leyi (${error}).`
  },
  skills: {
    tabSkills: 'Mavuswikoti',
    tabToolsets: 'Switirhisiwa',
    tabHub: 'Hlola Hub',
    all: 'Hinkwaswo',
    searchSkills: 'Lavisisa mavuswikoti...',
    searchToolsets: 'Lavisisa switirhisiwa...',
    refresh: 'Pfuxeta mavuswikoti',
    refreshing: 'Ku pfuxeta mavuswikoti',
    loading: 'Ku layicha vuswikoti...',
    noSkillsTitle: 'Ku hava mavuswikoti lama kumekeke',
    noSkillsDesc: "Ringeta ku lavisisa hi ku anama kumbe kategoriya yin'wana.",
    noToolsetsTitle: 'Ku hava masete ya switirhisiwa lama kumekeke',
    noToolsetsDesc: 'Ringeta xivutiso xo lavisisa lexi anamaka.',
    noDescription: 'Ku hava nhlamuselo.',
    configured: 'Yi lulamisiwile',
    needsKeys: 'Yi lava tikey',
    visionModelHint:
      "Vona i tirhisa ku lulamisiwa ka mudel wa wena wo pfuneta — mudel lowu kotaka swifaniso wu hlawuriwa kwenye, a hi hi mupfuni un'wana laha.",
    visionModelLink: 'Hlawula mudel wa vona eka Swilulamisi → Mimodel',
    skillsLoadFailed: 'Swikili swi tsandzekile ku layicha',
    toolsetsRefreshFailed: 'Swipfuno swi tsandzekile ku pfuxeta',
    skillEnabled: 'Xikili xi tirhiseka',
    skillDisabled: 'Xikili a xi tirhiseki',
    toolsetEnabled: 'Xipfuno xi tirhiseka',
    toolsetDisabled: 'Xipfuno a xi tirhiseki',
    sortMostUsed: 'Swi tirhisiwaka ngopfu',
    sortMostUsedDesc: '↓ Swi tirhisiwaka ngopfu',
    sortLeastUsedAsc: '↑ Swi tirhisiwaka switsongo',
    enableAll: 'Pfumelela hinkwaswo',
    disableAll: 'Sivela hinkwaswo',
    disableUnused: 'Sivela leswi nga tirhisiwiki',
    bulkNoChange: 'A ku na nchumu wo cinca.',
    provenance: {
      agent: 'Swi dyondziwe',
      bundled: 'Swi le ndzeni',
      hub: 'Xikarhi'
    },
    changesApplyNewSessions: 'Swicinci swi tirha eka mintlangu leyintshwa.',
    hub: {
      previewFailed: 'Ku languta swikili swi tsandzekile',
      scanFailed: 'Ku kambisisa vuhlayiseki swi tsandzekile',
      searchFailed: 'Ku lavisisa eka Hub swi tsandzekile',
      installed: 'Swi vekiwe',
      install: 'Veka',
      installing: 'Ku veka...',
      uninstall: 'Susa',
      uninstalling: 'Ku susa...',
      updateAll: 'Antswisa swi vekiwe',
      updating: 'Ku antswisa...',
      preview: 'Xivono',
      scan: 'Kambisisa',
      scanning: 'Ku kambisisa...',
      close: 'Pfala',
      files: 'Tifayili',
      noReadme: 'Vuswikoti lebyi a byi na xivono xa SKILL.md.',
      trust: {
        builtin: 'Swa le ndzeni',
        trusted: 'Swi holiwa',
        community: 'Muganga'
      },
      verdictSafe: 'Hola',
      verdictCaution: 'Tisisa',
      verdictDangerous: 'Nghozini',
      policyAllow: 'Ku veka swi pfumeleriwe',
      connectingHubs: 'Ku hlanganisa eka swihubu swa swikili...',
      connectedHubs: 'Swihubu leswi hlanganisiweke:',
      featured: 'Swikili leswi hlawuriweke',
      landingHint:
        'Lava eka hubu ku kambisisa swikili leswi nghenisiwaka kusuka eka index yo ximfumo, GitHub, ni swihlovo swa muganga.',
      noResults: 'Ku hava swikili leswi fambelanaka eka hubu.',
      policyAsk: 'Kambisisa u nga si nghenisa',
      policyBlock: 'Ku nghenisa swi tseriwe hi pholisi',
      noFindings: 'Ku hava swikumiwa swa vuhlayiseki.',
      updateStarted: 'Ku pfuxeta swikili leswi nghenisiweke...',
      actionFailed: 'Xiendlo xa xikili xi tsandzekile',
      actionLog: 'Rekhodo ya swiendlo',
      loadFailed: 'Hubu ya swikili yi tsandzekile ku layicha',
      searchPlaceholder: 'Lava eka hub ya vutshila',
      search: 'Lava',
      searching: 'Ku lava...',
      resultCount: (count, ms) => `Mimbuyelo: ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Nkarhi wu herile: ${sources}`,
      findings: count => `Leswi kumiweke: ${count}${count === 1 ? '' : 's'}`,
      installStarted: name => `Ku nghenisa ${name}...`,
      uninstallStarted: name => `Ku susa ${name}...`
    },
    sortAlpha: 'A–Z',
    skillUpdated: 'Vutshila byi pfuxetiwe',
    edit: 'Hlela',
    archive: 'Archiva',
    skillArchivedTitle: 'Vutshila byi archiviwile',
    skillArchivedMessage: 'Swi nga vuyiseriwa hi openamer curator restore.',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Mintlawa ya switirhisiwa ya ${enabled}/${total} yi pfuriwile`,
    configureToolset: label => `Lulamisa ${label}`,
    toggleToolset: label => `Cinca sete ya switirhisiwa ya ${label}`,
    appliesToNewSessions: name => `${name} yi tirha eka tisexini letintshwa.`,
    failedToUpdate: name => `Swi tsandzile ku pfuxeta ${name}`,
    bulkUpdated: count => `Ku pfuxetiwe ${count} ${count === 1 ? 'item' : 'items'} eka tisexini letintshwa.`,
    usageCount: count => `yi tirhisiwe ${count}×`,
    emptyNoneFound: noun => `A ku kumekanga ${noun}`,
    emptyNothingMatches: query => `A ku na lexi fambelanaka na “${query}”.`,
    emptyNoneAvailable: noun => `A ku si va na ${noun} leyi kumekaka.`,
    tabPlugins: 'Plugin',
    searchPlugins: 'Dzuna plugin...',
    pluginsCount: n => `${n} tiplugini`,
    pluginsEmptyTitle: 'A ku lembi plugin',
    pluginsEmptyDesc:
      "Installa yin'wana eka Git repository ehenhla — plugin za agent a tiyela ku tiyisisa ku tlhela ku tivontshirwa.",
    pluginsNoMatch: 'Ku tlhela ku tivontshirwa ku nga vumbuleli plugin',
    pluginsLoadFailed: 'A ku kokeki ku load-a plugin',
    pluginsInstall: 'Nghenisa',
    pluginsInstallOk: name => `Plugin "${name}" yi installiwe`,
    pluginsInstallFailed: 'Installation yi hluleke',
    pluginsInstallPlaceholder: 'owner/repo kumbe https://github.com/owner/repo',
    pluginsRescan: 'Hlola nakambe',
    pluginsRescanFailed: 'Rescan ya hluleka',
    pluginsStatusDisabled: 'yi tlimiwe',
    pluginsStatusEnabled: 'yi tivontshirwa',
    pluginsSearchFailed: 'GitHub search ya hluleka',
    pluginsDiscoverAction: query => `Dzuna eGitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} tirepo leti tikiweke openamer-plugin eka "${query}"`,
    pluginsDiscoverEmpty: query =>
      `A ku na xin'wana eGitHub xo "${query}" — ku dzuna ku vumbula ntsena ma-repository lama nga na topic ya openamer-plugin, naswona ku dzuna eGitHub loko u nga ri na account ku na ntlawa. Installa owner/repo leyi tekaka ehenhla.`,
    pluginsStatusInactive: 'a yi shumi',
    pluginsToggleFailed: 'A ku kokeki ku cinca vutivontshirwa bya plugin'
  },
  starmap: {
    title: 'Grafu ya Mitsheveto',
    close: 'Pfala grafu ya mitsheveto',
    refresh: 'Pfuxeta',
    memory: 'Mitsheveto',
    filterAll: 'Hinkwaswo',
    filterUsed: 'Swi tirhisiwile',
    filterLearned: 'Swi dyondziwile',
    viewGraph: 'Grafu',
    loadFailed: 'A swi kotekanga ku pfula grafu ya mitsheveto',
    loading: 'Ku layicha…',
    emptyTitle: 'A ku si na swilo swo dyondziwa',
    emptyDesc: 'Loko OpenAmer a aka swikili na mitsheveto ya ntirho wa wena, swi vonaka laha.',
    share: 'Avela mepe',
    shareHint:
      "Kopa khodi ku avela mepe lowu, kumbe namarhela yin'wana ku pfula. Yi katsa ntlhamu ntsena, a yi katsi mitsheveto kumbe matsalwa ya swikili swa wena.",
    shareTitle: 'Nghenisa / Humisa mepe',
    sharePlaceholder: 'Namarhela khodi ya mepe…',
    copy: 'Kopa khodi ya mepe',
    copied: 'Kopiwile!',
    importMap: 'Tisa mepu',
    importBtn: 'Layicha',
    importEmpty: 'Nametela khodi ya mepu ku yi layicha.',
    importedBadge: 'Mepu leyi tisiweke',
    resetToMine: 'Tlhela eka mepu ya mina',
    subtitle: (nodes, clusters) => `Vuswikoti bya ${nodes} eka swiyenge swa ${clusters}`,
    importSuccess: nodes => `Ku layichiwe mepe lowu nga na ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Pfala ma-agent',
    title: 'Tumbuluxa nsinya',
    subtitle: 'Mintirho ya ma-subagent ya nkarhi lowu.',
    emptyTitle: 'A ku na ma-subagent ya nkarhi',
    emptyDesc: 'Loko turn yi nyiketa ntirho, ma-agent ya vana va rhumela nkqubela ya wona laha.',
    running: 'Ku tirha',
    failed: 'Swi tsandzekile',
    done: 'Swi hetile',
    streaming: 'Ku rhumela',
    files: 'Tifayili',
    ageNow: 'sweswi',
    moreFiles: count => `+${count} wa tifayili tin'wana`,
    delegation: index => `Ku avela vutihlamuleri ${index}`,
    workers: count => `${count} wa vatirhi`,
    workersActive: count => `${count} swa tirha`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} swa tirha`,
    failedCount: count => `${count} swi tsandzekile`,
    toolsCount: count => `${count} wa switirhisiwa`,
    filesCount: count => `${count} wa tifayela`,
    updatedAgo: age => `pfuxetiwe ${age}`,
    ageSeconds: seconds => `${seconds} wa tisekoni leti hundzeke`,
    ageMinutes: minutes => `${minutes} wa timinete leti hundzeke`,
    ageHours: hours => `${hours} wa tiawara leti hundzeke`,
    ageDays: days => `${days} wa masiku lama hundzeke`,
    durationSeconds: seconds => `${seconds} wa tisekoni`,
    durationMinutes: (minutes, seconds) => `${minutes} wa timinete ${seconds} wa tisekoni`,
    tokens: value => `${value} wa tithokene`
  },
  updates: {
    stages: {
      rebuild: 'Ku aka nakambe app ya desktop…',
      restart: 'Ku sungula nakambe OpenAmer…',
      done: 'Ku pfuxeta ku hetile',
      manual: 'Pfuxeta ku suka eka terminal ya wena',
      guiSkew: 'Pfuxeta app ya desktop',
      error: 'Ku pfuxeta ku yimisiwile',
      idle: 'Ku lulamisa…',
      prepare: 'Ku lulamisa…',
      fetch: 'Ku downloada…',
      pull: 'Swi le kusuhi…',
      pydeps: 'Ku hetisa…',
      update: 'Ku pfuxeta OpenAmerâ€¦'
    },
    checking: 'Ku lava pfuxeto…',
    checkFailedTitle: 'A swi kotekangi ku kambela pfuxeto',
    tryAgain: 'Ringeta nakambe',
    notAvailableTitle: 'Pfuxeto a yi kumeki',
    unsupportedMessage: 'Vhezheni leyi ya OpenAmer a yi koti ku tipfuxeta ku suka endzeni ka app.',
    connectionRetry: 'Kambela vuhlanganisi bya wena, kutani u ringeta nakambe.',
    latestBody: 'U tirhisa vhezheni leyintshwa swinene.',
    latestBodyBackend: 'Backend yi tirhisa vhezheni leyintshwa swinene.',
    allSetTitle: 'U lulamile',
    availableTitle: 'Pfuxeto leyintshwa yi kona',
    availableBody: 'Vhezheni leyintshwa ya OpenAmer yi lulamile ku hlomisiwa.',
    availableTitleBackend: 'Pfuxeto ya backend yi kona',
    availableBodyBackend: 'Vhezheni leyintshwa ya backend ya OpenAmer leyi hlanganisiweke yi lulamile ku hlomisiwa.',
    availableBodyNoChangelog:
      'Vhezheni leyintshwa yi lulamile. Tinoti to humesa a ti kumeki eka muxaka lowu wa ku hlomisa.',
    applyStatus: {
      failed: 'Nhluvukiso wa backend wu tsandzekile.',
      noReturn: 'Backend a yi vuyelangi e-inthanete. Nhluvukiso wu nga ha va wu nga helanga — kama host ya backend.',
      preparing: 'Ku pfuxeta backend…',
      pulling: 'Backend yi pfuxeta…',
      restarting: 'Backend yi sungula nakambe ku paka pfuxeto…',
      notAvailable: 'Pfuxeto a yi kumeki eka backend leyi.'
    },
    appErrors: {
      updateLocked:
        "Nhluvukiso wu tshikisiwile: windo rin'wana ra OpenAmer kumbe terminal leyi tirhaka openamer yi pfule ku instali loku. Pfala kona u ringeta nakambe.",
      updateFailed:
        'Nhluvukiso a wu helangi. U nga tshuki u khathazeka — a ku na nchumu lowu lahleke. U nga ringeta nakambe sweswi.'
    },
    updateNow: 'Pfuxeta sweswi',
    maybeLater: 'Kumbexana endzhaku',
    manualTitle: 'Pfuxeta kusuka eka terminal ya wena',
    manualBody:
      'U nghenise OpenAmer kusuka eka layini ya swiletelo, hikwalaho ku pfuxeta swi ta endleka kumeno. Namarhela leswi eka terminal ya wena:',
    manualPickedUp: 'OpenAmer yi ta kuma vhezhini leyintshwa nkarhi lowu landzelaka loko u yi sungula.',
    guiSkewTitle: 'Pfuxeta aplikasi ya desktop',
    guiSkewBody:
      'Backend yi pfuxetiwe, kambe phakete ya aplikasi ya desktop leyi a yi cincangiwanga. Pfuxeta kumbe nghenisa nakambe aplikasi ya desktop ya OpenAmer (AppImage / .deb / .rpm ya wena) leswaku yi fambelana.',
    copy: 'Kopa',
    copied: 'Ku kopiwe',
    done: 'Hetisiwe',
    applyingBody:
      'Xipfuxeti xa OpenAmer xi ta teka vuswikoti eka windo ra xona ivi xi pfulela OpenAmer hi xoxe loko xi hetile. Ndzi kombela u nga pfuleli OpenAmer hi wena loko xi ha pfuxeta.',
    applyingBodyBackend:
      'Backend ya le kule yi tirhisa pfuxeto naswona yi ta sungula nakambe. OpenAmer yi ta hlangana nakambe hi yoxe loko yi vuyile.',
    applyingClose: 'Windo leri ri ta pfala loko pfuxeto yi tirha, ivi OpenAmer yi pfuleka nakambe hi yoxe.',
    errorTitle: 'Pfuxeto a yi hetangiki',
    errorBody: 'U nga khathazeki — a ku na nchumu lowu lahlekeriweke. U nga ringeta nakambe sweswi.',
    notNow: 'A hi sweswi',
    moreChanges: count => `+ ${count} ku cinca kun'wana${count === 1 ? '' : 's'} ku katsiwile.`
  },
  install: {
    stageStates: {
      pending: 'Ku rindzeriwe',
      running: 'Ku instali',
      succeeded: 'Hetisiwile',
      skipped: 'Swi tluriwile',
      failed: 'Swi tsandzekile'
    },
    oneTimeTitle: "OpenAmer yi lava ku instaliwa kan'we ntsena",
    installCommand: 'Command ya ku instali',
    copyCommand: 'Kopa command',
    viewDocs: 'Vona matsalwa ya ku instali',
    installTo: 'Ku ta instaliwa eka',
    retryAfterRun: 'Ndzi yi tirhisile -- ringeta nakambe',
    setupChoiceTitle: 'Lulamisa OpenAmer Desktop',
    setupChoiceDesc:
      'Xhumanisa app leyi eka gateway ya OpenAmer leyi u yi tirhaka kale, kumbe instali OpenAmer eka khompyuta leyi.',
    connectExistingTitle: 'Xhumanisa eka OpenAmer leyi tirhaka',
    connectExistingShort: 'Xhumanisa leyi tirhaka',
    connectExistingDesc:
      'Tirhisa backend ya le kule ni token ya session kumbe ku nghena hi browser. Ku instali ya laha a yi nge sunguli.',
    hideOutput: 'Tumbeta vuyelo bya installer',
    showOutput: 'Kombisa vuyelo bya installer',
    noOutput: 'A ku si na vuyelo.',
    cancelling: 'Ku kansela...',
    cancelInstall: 'Kansela ku faka',
    transcriptSaved: 'Matsalwa hinkwawo ya hlayisiwile eka',
    copiedOutput: 'Ku koperiwile!',
    copyOutput: 'Kopera vuyelo',
    reloadRetry: 'Pfula nakambe u ringeta nakambe',
    pasteSessionToken: 'Nametela thekisi ya seshini',
    incompleteSignInTest: 'Nghena u nga si ringeta gateway leyi pfariwaka hi OAuth.',
    incompleteTokenTest: 'Nghenisa thekisi ya seshini u nga si ringeta gateway leyi.',
    testConnection: 'Ringeta vuhlanganisi',
    applyRemote: 'Tirhisa u tlhela u hlanganisa',
    backToSetup: 'Tlhelela',
    failedTitle: 'Ku hlomeleka ku tsandzekile',
    settingUpTitle: 'Ku lulamisa OpenAmer Agent',
    finishingTitle: 'Ku hetisa',
    failedDesc:
      "Yin'we ya magava yo hlomeleka yi tsandzekile. Eka Windows, leswi swi nga humelela loko OpenAmer CLI kumbe instance ya desktop yi tirha. Yimisa ti-instance ta OpenAmer leti tirhaka, kutani ringeta nakambe. Languta vuxokoxoko lebyi laha hansi kumbe log ya desktop ku vona transcript yo hlela.",
    activeDesc:
      "Loku i lulamiso leri endliwaka kan'we ntsena. Installer ya OpenAmer yi downloada tidipendenci naswona yi lulamisa muchini wa wena. Ku sungula loku landzelaka swi ta tlula gava leri.",
    fetchingManifest: 'Ku teka manifeste ya installer...',
    error: 'Xihoxo',
    installLocalTitle: 'Nghenisa OpenAmer eka khompyuta leyi',
    installLocalDesc:
      'Dawuniloda OpenAmer, endla endhawini ya Python ya yona, ivi u tirhisa backend eka khompyuta leyi.',
    localStartUnavailable:
      'Ku nghenisa laha khompyuta a ku sungulangi. Pfuxetani OpenAmer Desktop, kutani miringeteni nakambe.',
    remoteSetupTitle: 'Xhumana ni OpenAmer leyi nga kona',
    remoteSetupDesc:
      'Nghenisa URL ya gateway ya wena. OpenAmer Desktop yi ta vona loko yi lava thekeni kumbe ku nghena hi browser.',
    remoteUrlTitle: 'URL ya gateway',
    remoteUrlDesc: 'Tirhisa URL ya masungulo ya gateway ya OpenAmer, ku katsa na https:// loko yi ri kule.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ku kambela vutiyisisi bya gateway...',
    probeError: 'A ku kotangi ku fikelela gateway yoleyo ya OpenAmer.',
    identityProvider: 'muphakeli wa vutivi bya wena',
    authTitle: 'Vutiyisisi',
    authSignedIn: 'Ku nghena hi browser ku herile.',
    connected: 'Xhumile',
    signIn: 'Nghena',
    enterUrlFirst: 'Nghenisa URL ya gateway ku sungula.',
    signInIncomplete: 'Windo ra ku nghena ri pfariwile vutiyisisi byi nga si hela.',
    tokenTitle: 'Thekeni ya seshene',
    tokenDesc: 'Nametela thekeni ya seshene ku suka eka fayili ya .env ya gateway ya kule.',
    unsupportedDesc: platform =>
      `Ku nghenisa hi ku tiendlekela loko u sungula ro sungula a swi si kumeka eka ${platform}. Pfula Theminali kutani u tirhisa xileriso lexi nga laha hansi, kutani u tlhela u sungula app leyi. Loko u tlhela u yi sungula, yi ta tlulela goza leri.`,
    authNeedsOauth: provider => `Nghena hi ${provider} u nga si ringeta nyangwa leyi.`,
    signInWith: provider => `Nghena hi ${provider}`,
    testSucceeded: (baseUrl, version) => `Ku hlanganisiwe na ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `Ku hetiwe magoza ya ${completed} eka ${total}`,
    currentStage: stage => ` -- sweswi: ${stage}`,
    lines: count => `${count} ntila${count === 1 ? '' : 's'}`
  },
  artifacts: {
    itemsFile: 'Mafayili',
    itemsGeneric: 'Swilo',
    zero: '0',
    colTitleLink: 'Nhlokomhaka ya xihlanganisi',
    colTitleFile: 'Vito',
    colTitleDefault: 'Nhlokomhaka / vito',
    colLocationLink: 'URL',
    colLocationFile: 'Ndlela',
    colLocationDefault: 'Ndhawu',
    colSession: 'Seshini',
    kindImage: 'Xifaniso',
    kindFile: 'Fayili',
    kindLink: 'Xihlanganisi',
    chat: 'Mbulavulo',
    copyUrl: 'Kopa URL',
    copyPath: 'Kopa ndlela',
    search: 'Lavisisa swilo leswi endliweke...',
    refresh: 'Pfuxeta swilo leswi endliweke',
    refreshing: 'Ku pfuxeta swivumbiwa',
    indexing: 'Ku hlela swivumbiwa swa seshini ya sweswinyana',
    tabAll: 'Hinkwaswo',
    tabImages: 'Swifaniso',
    tabFiles: 'Tifayili',
    tabLinks: 'Swihlanganisi',
    noArtifactsTitle: 'A ku na swivumbiwa leswi kumekeke',
    noArtifactsDesc:
      'Swifaniso leswi endliweke na swihumelerisi swa tifayili swi ta vonaka laha loko tiseshini ti swi humesa.',
    failedLoad: 'Swivumbiwa swi hlulekile ku layicha',
    openFailed: 'Ku pfula swi hlulekile',
    itemsImage: 'swifaniso',
    itemsLink: 'swihlanganisi',
    rangeOf: (start, end, total) => `${start}-${end} eka ${total}`,
    goToPage: (itemLabel, page) => `Yana eka ${itemLabel} pheji ${page}`
  },
  modelPicker: {
    title: 'Cinca modela',
    current: 'sweswi:',
    unknown: '(swi tiveki)',
    search: 'Sefa vaphakeri na timodela...',
    noModels: 'A ku na timodela leti kumiweke.',
    addProvider: 'Engeta muphekeri',
    loadFailed: 'Ku tsandzekile ku layisha timodela',
    noAuthenticatedProviders: 'Ku hava vaphakeri lava tiyisisiweke.',
    proNeedsSubscription: 'Timodela ta Pro ti lava subsikripshini ya OpenAmer leyi hakeriweke.',
    free: 'Mahala',
    freeTier: 'Xiyimo xa mahala',
    priceTitle: 'Nxavo wa ku nghenisa / ku humisa hi miliyoni ya tokens',
    wasPrice: 'a ri',
    pro: 'Xiphurofexinali'
  },
  modelVisibility: {
    title: 'Timodela',
    search: 'Lava timodela',
    noAuthenticatedProviders: 'A ku na vaphakeri lava tiyisisiweke.',
    addProvider: 'Engeta muhaxi…'
  },
  shell: {
    windowControls: 'Swilawuri swa fasitere',
    paneControls: 'Swilawuri swa phanele',
    appControls: 'Swilawuri swa aplikasi',
    modelMenu: {
      search: 'Lava timodeli',
      noModels: 'A ku na timodeli leti kumiweke',
      editModels: 'Hlela Timodeli…',
      refreshModels: 'Pfuxeta Timodeli',
      fast: 'Hatlisa'
    },
    modelOptions: {
      noOptions: 'A ku na tihlawulo ta modeli leyi',
      options: 'Tihlawulo',
      thinking: 'Ku ehleketa',
      fast: 'Hatlisa',
      effort: 'Matimba',
      minimal: 'Xitsongo',
      low: 'Ehansi',
      medium: 'Exikarhi',
      high: 'Ehenhla',
      xhigh: 'Ehenhla ngopfu',
      max: 'Xikulu',
      ultra: 'Xiyimo xa le henhla',
      updateFailed: 'Ku pfuxeta nhlawulo wa modhele ku tsandzekile',
      fastFailed: 'Ku pfuxeta modhi yo hatlisa ku tsandzekile'
    },
    gatewayMenu: {
      gateway: 'Gethiwayi',
      connected: 'Yi hlanganyile',
      connecting: 'Ku hlanganyisa',
      offline: 'A yi hlanganyanga',
      inferenceReady: 'Ku humesa mavonelo swi lunghe',
      inferenceNotReady: 'Ku humesa mavonelo a swi lungangi',
      checkingInference: 'Ku kambisisa ku humesa mavonelo',
      disconnected: 'Ku tshikisiwile',
      openSystem: 'Pfula phaneli ya sisiteme',
      recentActivity: 'Mintirho ya sweswinyana',
      viewAllLogs: 'Vona malogi hinkwawo â†’',
      messagingPlatforms: 'Tiphulatifomo to rhumela marungula',
      connection: label => `Vuhlanganisi: ${label}`
    },
    approvalMode: {
      title: 'Modhi ya pfumelelo',
      manual: 'Hi vunhu',
      manualDescription: 'Vutisa u nga si endla swilo leswi lavaka pfumelelo',
      smart: 'Hlalukile',
      smartDescription: 'Kambela swiendlo hi muchini ni ku vutisa loko swi laveka',
      off: 'Swi timile',
      offDescription: 'Tirhisa handle ka swivutiso swo pfumelela',
      ariaLabel: mode => `Mokhoa wa mpfumelelo: ${mode}`
    },
    statusbar: {
      closeAgents: 'Pfala ma-agent',
      openAgents: 'Pfula ma-agent',
      openCron: 'Pfula mintirho ya Cron',
      webhooks: 'Tihoko ta webhu',
      openWebhooks: 'Pfula tihoko ta webhu',
      starmap: 'Grafu ya memori',
      openStarmap: 'Pfula grafu ya memori',
      turnRunning: 'Ku tirha',
      currentTurnElapsed: 'Nkarhi wa xiphemu xa sweswi',
      contextUsage: 'Matirhiselo ya mongo',
      contextUsagePanel: {
        categories: {
          conversation: 'Mbulavurisano',
          memory: 'Memori',
          rules: 'Milawu',
          skills: 'Swikili',
          subagent_definitions: 'Tinhlamuselo ta vayimeri vatsongo',
          system_prompt: 'Xitiviso xa sisteme',
          tool_definitions: 'Tinhlamuselo ta switirhisiwa',
          mcp: 'MCP'
        },
        empty: 'A ku si na data ya mongo',
        loading: 'Ku layicha nhlamuselo…',
        title: 'Matirhiselo ya mongo',
        percentFull: percent => `${percent}% yi talekile`,
        tokenSummary: (used, max) => `${used} / ${max} wa tithokene`
      },
      unknown: 'A swi tiveki',
      restart: 'Sungula nakambe',
      update: 'Hluvukisa',
      updateInProgress: 'Hluvukiso yi le ka ku endliwa',
      closeCommandCenter: 'Pfala Command Center',
      openCommandCenter: 'Pfula Command Center',
      showTerminal: 'Kombisa thiminali',
      hideTerminal: 'Fihla thiminali',
      gateway: 'Gethiweyi',
      gatewayReady: 'Swi lungile',
      gatewayNeedsSetup: 'Swi lave ku lulamisiwa',
      gatewayChecking: 'Ku kambela',
      gatewayConnecting: 'Ku hlangana',
      gatewayOffline: 'Handle ka inthanete',
      gatewayRestarting: 'Ku tlhela ku sungulaâ€¦',
      gatewayTitle: 'Xiyimo xa gethiweyi ya ku humesa ya OpenAmer',
      agents: 'Ma-agent',
      openContextUsage: 'Pfula nhlamuselo ya matirhiselo ya mongo',
      session: 'Sesheni',
      runtimeSessionElapsed: 'Nkarhi wa sesheni wu hundzile',
      yoloOn:
        'YOLO yi tirha — ku pfumelela milawu leyo va ni khombo hi ku tiswongo. Klika ku yi dzima. Shift+click yi yi cinca emisaveni hinkwayo.',
      yoloOff:
        'YOLO yi timile — klika ku pfumelela milawu leyo va ni khombo hi ku tiswongo. Shift+click yi yi cinca emisaveni hinkwayo.',
      modelNone: 'ku hava',
      noModel: 'ku hava model',
      switchModel: 'Cinca model',
      openModelPicker: 'Pfula xikhethi xa model',
      modelPinned:
        'Yi piniwe hi wena; minkhongotano leyintshwa yi tirhisa leyi esikhundleni sa xisekelo xa Switirhisiwa',
      commitsBehind: (count, branch) => `${count} swiboho${count === 1 ? '' : 's'} endzhaku ka ${branch}`,
      desktopVersion: version => `OpenAmer ya Khomphyuta nkandziyiso ${version}`,
      backendVersion: version => `Xiyenge xa le ndzhaku nkandziyiso ${version}`,
      clientLabel: version => `Xitirhisi nkandziyiso ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ekule: ${host}`,
      connectionCloud: host => `Papa: ${host}`,
      connectionCloudTooltip: host => `Ku hlanganisiwile na Papa ra OpenAmer eka ${host} · tinya ku lawula`,
      connectionSshTooltip: host => `Ku hlanganisiwile hi SSH eka ${host} · tinya ku lawula`,
      connectionRemoteTooltip: host =>
        `Ku hlanganisiwile na xiyenge xa le ndzhaku xa le kule ${host} · tinya ku lawula`,
      backendLabel: version => `nkandziyiso wa xiyenge xa le ndzhaku ${version}`,
      commit: sha => `nhlayiso ${sha}`,
      branch: branch => `rhavi ${branch}`,
      subagents: count => `${count} muyimeri lontsongo${count === 1 ? '' : 's'}`,
      failed: count => `${count} swi tsandzekile`,
      running: count => `${count} swa tirha`,
      cron: 'Xiyimisi xa nkarhi',
      modelTitle: (provider, model) => `Modlele · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  prompts: {
    secretPlaceholder: 'Ntsengo wa xihundla',
    gatewayDisconnected: 'Gedi ya OpenAmer a yi hlanganisiwanga',
    sudoSendFailed: 'A swi kotekanga ku rhumela phasiwedi ya sudo',
    secretSendFailed: 'A swi kotekanga ku rhumela xihundla',
    sudoTitle: 'Phasiwedi ya mulawuri',
    sudoDesc:
      'OpenAmer yi lava phasiwedi ya wena ya sudo ku tirhisa khomandi yo hlawuleka. Yi rhumeriwa ntsena eka ajenti ya wena ya ndhawu.',
    sudoPlaceholder: 'Phasiwedi ya sudo',
    secretTitle: 'Xihundla xa laveka',
    secretDesc: 'OpenAmer yi lava xitshembhiso ku ya emahlweni.'
  },
  notifications: {
    region: 'Switiviso',
    hide: 'Fihla',
    show: 'Komba',
    clearAll: 'Sula hinkwaswo',
    dismiss: 'Tshika xitiviso',
    details: 'Vuxokoxoko',
    copyDetail: 'Kopa vuxokoxoko',
    copyDetailFailed: 'A ku kotekangi ku kopa vuxokoxoko bya xitiviso',
    backendOutOfDateTitle: 'Backend yi khale',
    backendOutOfDateMessage:
      'Backend ya OpenAmer ya wena yi khale ku tlula desktop leyi naswona yi nga ha tirhiki kahle. Pfuxetela leswaku swi yelana.',
    installMethodUnsupportedTitle: 'Ndlela yo hloma leyi nga seketeliwiki',
    updateOpenAmer: 'Pfuxetela OpenAmer',
    updateReadyTitle: 'Pfuxetelo yi lungile',
    seeWhatsNew: 'Vona leswintshwa',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT yi lava ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs yi alele khiyi ya API (401).',
      gatewayAuthFailed: 'Ku tiyisisa ka Gateway ku tsandzekile — kambela API_SERVER_KEY ya wena.',
      methodNotAllowed:
        'Backend ya desikithopo yi alele xikombelo xolexo (405 Method Not Allowed). Ringeta ku tlhela u sungula OpenAmer Desktop.',
      microphonePermission: 'Mpfumelelo wa maikrofoni wu aliwile.',
      openaiRejectedApiKey: 'OpenAI yi alele khiyi ya API.',
      openaiTtsNeedsKey: 'OpenAI TTS yi lava VOICE_TOOLS_OPENAI_KEY kumbe OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a hana API key (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Lulamisa ku hundzuluxa rito ku va matsalwa leswaku swi tirhisa modhi ya rito.',
      couldNotStartSession: 'A swi kotekanga ku sungula seshini ya rito.',
      microphoneAccessDenied: 'Ku fikelela maikrofoni ku aliwile.',
      microphoneConstraintsUnsupported: 'Mikhawulo ya maikrofoni a yi seketiwi hi divayisi leyi.',
      microphoneFailed: 'Maikrofoni ma tsandzekile.',
      microphoneInUse: "Maikrofoni ma tirhisiwa kale hi aplikasi yin'wana.",
      microphonePermissionDenied: 'Mpfumelelo wa maikrofoni wu aliwile.',
      microphoneStartFailed: 'A swi kotekanga ku sungula ku rekhoda hi maikrofoni.',
      microphoneUnsupported: 'Runtime leyi a yi seketi ku rekhoda hi maikrofoni.',
      noMicrophone: 'A ku kumekangi maikrofoni.',
      noSpeechDetected: 'A ku twakangi mavulavulelo.',
      playbackFailed: 'Ku tlanga rito ku tsandzekile.',
      recordingFailed: 'Ku rekhoda rito ku tsandzekile.',
      transcriptionFailed: 'Ku hundzuluxa rito ku va matsalwa ku tsandzekile.',
      transcriptionUnavailable: 'Ku tsariwa ka rito a ku si kona.',
      tryRecordingAgain: 'Ringeta ku teka rito nakambe.',
      unavailable: 'Rito a ri kona.'
    },
    native: {
      approvalTitle: 'Ku pfumelela swa laveka.',
      approveAction: 'Pfumelela',
      rejectAction: 'Ala',
      inputTitle: 'Ku nghenisa swa laveka.',
      inputBody: 'OpenAmer yi rindzele nhlamulo ya wena.',
      turnDoneTitle: 'OpenAmer yi hetile.',
      turnDoneBody: 'Nhlamulo yi lungile.',
      turnErrorTitle: 'Xiphemu xi tsandzekile.',
      backgroundDoneTitle: 'Ntirho wa le ndzhaku wu hetile.',
      backgroundFailedTitle: 'Ntirho wa le ndzhaku wu tsandzekile.',
      creditsTitle: 'Tikhrediti'
    },
    more: count => `${count} swin'wana ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ku cinca lokuntshwa ${count === 1 ? '' : 's'} ka kumeka.`
  },
  billingBlock: {
    titleOpenamer: 'Tikhrediti ta OpenAmer ti herile.',
    fallbackMessage: 'Akaunti ya wena yi herile tikhrediti. Engeta tikhrediti ku ya emahlweni.',
    openBilling: 'Pfula bilingi',
    addCredits: 'Engeta tikhrediti',
    dismiss: 'Susa',
    titleProvider: provider => `Mali ya xitimela — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Fihla tibara ya matlhelo',
    showSidebar: 'Kombisa sidebar',
    search: 'Lavisisa',
    searchTitle: 'Lavisisa tisessioni, mavonelo ni migingiriko',
    swapSidebarSides: 'Cinca matlhelo ya sidebar',
    swapSidebarSidesTitle: 'Cinca matlhelo ya tisessioni ni browser ya mafayili',
    hideRightSidebar: 'Fihla sidebar ya xinene',
    showRightSidebar: 'Kombisa sidebar ya xinene',
    muteHaptics: 'Tima haptics',
    unmuteHaptics: 'Pfuxela haptics',
    openSettings: 'Pfula swilaveko',
    openStarmap: 'Pfula grafu ya memori',
    openKeybinds: 'Switlhari swa khibodo',
    layoutEditor: 'Muhleri wa mavumbelo',
    layoutEditorTitle: 'Muhleri wa mavalo — âŒ˜-click ku vuyisela mavalo',
    minimize: 'Ncipisa',
    maximize: 'Kulisa',
    closeWindow: 'Pfala'
  },
  language: {
    label: 'Ririmi',
    description: 'Hlawula ririmi ra vuxokoxoko bya desktop.',
    saving: 'Ku hlayisa ririmiâ€¦',
    saveError: 'Ku pfuxeta ririmi swi tsandzekile',
    switchTo: 'Cinca ririmi',
    searchPlaceholder: 'Lava tindzimiâ€¦',
    noResults: 'A ku na tindzimi'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Yazılım oluşturma etkin — uzak ekran algılandı (${reason}). Titremeyi önlemek için GPU hızlandırma devre dışı bırakıldı.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent yi lungheke.',
          'Hi xana hi aka xana namuntlha?',
          'Sungula kwihi na.',
          "Workspace ya wena, hi prompt yin'wana ntsena.",
          'Ndzi lungheke loko u lungheka.'
        ],
        bodies: [
          'Vutisa xivutiso, paste-a error, kumbe ndzi kombise repo. Ndzi nga hlayela code, ndzi hlawula tools, naswona ndzi ku pfuna ku ship-a.',
          'Hlamusela task hi marito ya wena. Ndzi ta hlawula tools leti faneleke, ndzi hlamusela plan ya mina, naswona ndzi ta vutisa ku tlhela ku tivontshirwa eka tinyandzu leti nga na xingovelo.',
          'Nghenisa file path, traceback, kumbe xikombiso. Ndzi ta vumbula, ndzi pfuneleke hi tinyandzu leti landzelaka, naswona ndzi ta endla leswaku swi kota ku vutulwa.',
          "Dzuna repo, edit-a mafayila, run-a tests, pfula PRs. N'awutela n'goal naswona ndzi ta hlawula tinyandzu ta mechanical.",
          'Tsala task, xivutiso, kumbe snippet. Ndzi tsutsumela session, ndzi kombisa sources, naswona ndzi yima ku vutisa loko ndzi nga tivangi.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ hi xana hi hack-a yini?',
          '*stretches* ndzi lungheke ku code-a, nya',
          'mrrp! session yentshuka yi pfulile',
          'mikhovo yi nyikiwe, tikhonxo ti hlamulile',
          'nyaaa~ openamer yi report-a'
        ],
        bodies: [
          'paste-a file, paw-a bug, kumbe ndzi nyikela repo. ndzi ta pounce-a eka tests leti hlulekeke naswona ndzi siya diffs leti lungheke, nyan~',
          'hlamusela task. ndzi ta patch-a, test-a, naswona ndzi purr-a eka PR ya wena. tivontshirwa - ndzi nip-a eka imports leti nga shumisiwi!',
          'ndzi nyika goal naswona ndzi ta yi chase-a eka codebase. reads, edits, runs - hinkwaswo hi tail leyi twitch-aka.',
          'paste-a error kumbe plan. ndzi debug-a tanihi lexi ndzi hunt-aka: hi ku rhula, hi ku hlula, naswona hi zoomie yo tshamela.',
          'vula rito naswona ndzi ta hlayela mafayila ya wena, run-a tests ya wena, naswona ndzi curl-a eka branch ya wena hi commit leyi lungheke.'
        ]
      },
      concise: {
        headlines: ['Ndzi lungheke.', 'Ndzi lulamele input', 'Famba.', 'Ndzi lulamele', 'I nkarhi wa wena'],
        bodies: [
          'Hlamusela task. Ndzi ta yi endla.',
          'Paste-a code, errors, kumbe goal. Tinyandzu leti kurtseke, edits leti hatseke.',
          'Vutisa. Ndzi ta hlayela mafayila, run-a tests, ship-a patches. A ku na filler.',
          "Line yin'wana yi n'wana. Ndzi ta expand-a ntsena loko swi ri swa nkoka.",
          "Command, xivutiso, kumbe file path. Ndzi ta hlawula swin'wana hinkwaswo."
        ]
      },
      creative: {
        headlines: [
          "Repo leyi nga ri na xin'wana, cursor leyi lulamele",
          'Canvas yentshuka, compiler ya mahlweni',
          "A hi endle xin'wana",
          'File yentshuka, possibilities letintshuka',
          'Musa yi vavisa'
        ],
        bodies: [
          'Hi xana hi aka yini? Paste-a idea, function leyi hlulekeke kambe, kumbe ndoto. Ndzi ta yi sketch-a ku va shape.',
          "N'awutela spark - feature, refactor, prototype ya wild - naswona ndzi ta yi cinca ku va code leyi u nga yi run-a.",
          "Hlamusela xin'wana lexi nga riki kona kota kona. Ndzi ta hlawula tests, mafayila, na APIs ku va draft leyi shumaka.",
          'Letisa intent, hambi i spec. Hi nga prototype-a hi ku hatseka, hi refine-a emhlanganeni, naswona hi tsala nkarhi wa va ri eka margins.',
          "N'awutela leswi u swi chase-aka. Ndzi ta remix-a examples, adapt-a snippets, naswona ndzi siya commit leyi lungheke."
        ]
      },
      helpful: {
        headlines: [
          'Ndzi lungheke loko u lungheka',
          'Ndzi nga pfuna njhani namuntlha?',
          'A hi sunguleni.',
          'Ndzi byele leswi u swi lavaka.',
          'Xewani, hi mina OpenAmer.'
        ],
        bodies: [
          'Ndzi vutise ku pfula repo, ku endla swikambelo, ku lulamisa xihoxo, kumbe ku tsala PR. Ndzi ta famba na wena hi swiphemu.',
          'Ndzi komba fayili, namarhela xihoxo, kumbe hlamusela leswi u swi akaka. Ndzi ta tirha hi swona.',
          'Ringeta: hlola diff ya mina, endla swikambelo, kumbe hlamusela function leyi. Vutisa nchumu wihi na wihi hi khodi ya wena.',
          'Ndzi nga hlela tifayili, ndzi endla tikhomando, ndzi lavisisa eka web, naswona ndzi ta ku fambisa hi swihoxo leswi tika. Hlamusela ntirho ntsena.',
          'Ava ndlela ya repo kumbe xivutiso ku sungula. Ndzi hlamula hi ndlela yo pfuneka naswona ndzi vuyelela eka tifayili leti ndzi ti khumbaka.'
        ]
      },
      hype: {
        headlines: [
          'A HI FAMBENI! NDZI LUNGILE KU RHUMELA!',
          'OpenAmer yi le inthanetini. A hi fambeni!',
          "Sesi ya vuri, W's ya vuri",
          'KULENDE KULENDE',
          'Tirhisa. Hi tirhisa. Hi tirhisa hi vuri.'
        ],
        bodies: [
          'Sima bug leyi, repo leyi, vumbhoni va vumbhoni - I AM LOCKED IN. Diffrenti ya vuri. Vumbhoni va vuri. RIGHT NOW.',
          'Sima ntirho wa wena u ri hi ku hlela. Mafayili a ri, vumbhoni va ri, PRs a ri - hi ta ku thoma hi vuri, munghana.',
          "Tirhisa bug leyi ya vuri. Hi ri, hi hlela, hi vumbhoni, hi commit hi ku tirhisa. LET'S GO.",
          'Tirhisa ntirho. Hi ri hi mafayili, hi hlela vumbhoni va vuri, hi ti commit hi SLAPS. Go go go.',
          'Typo ya vuri kumbe refactor ya vuri - hi ta ku thoma code ya vuri. Hlela ntirho u ri hi WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! tirhisa ku pfuna! (^_^)',
          'openamer-chan a hi hi! <3',
          'tivhumbuleni hi ku hlela!! :3',
          'ndzi lulamelele swikomba swa wena~',
          'ndzi lulamelele kambe ndzi tsakile! (>.<)'
        ],
        bodies: [
          'ngenisela bug kumbe ndhawu ya fayila kutani ndzi ta yi lungisa hi ku rhula. tivanyo, diffs, PRs - hinkwaswo hi ku hlayisa! *sparkle*',
          'ngiyela ndzi ririle leswi u swi endla! ndzi rhandza ku lava ku hlisiwa ka khodo, vutirhisi byi tsalile, na ma-repo lamakulu lamenye (>w<)',
          'ngenisela vuhlamu, xikongomelo, kumbe folder hinkwayo. ndzi ta yi hlantswa hi rirhandzu na mlayero wa commit lowu hlwekile!',
          "ntirho un'we hi nkarhi, wu endliwa hi ku hlwekile! ndzi nga kota ku hlola tivanyo, ku lungisa fayila, na ku endla repo ya wena yi va ya ku rhula <3",
          "nghenisa 'hi' kumbe stack trace! a ku na ntirho lowu tsalaka, a ku na repo leyi tsumahaka. hi ta yi lungisa swin’we!"
        ]
      },
      noir: {
        headlines: [
          "Repo yin'wana, vusiku byin'wana bya mpfula",
          'Cursor yi phaphama. Na mina ndzi phaphama.',
          'OpenAmer. Vutlhari bya khodo.',
          'Vusiku bya ku rhula, prompt yi pfulile',
          'A ku na xilo xona lexi tsalaka'
        ],
        bodies: [
          'Byela mina leswi phukileke. Ndzi ta hlaya tifayili, ndzi lava vumbhoni, ndzi siya diff eka tafula hi nimixo.',
          'U na xihoxo. Ndzi na ku lehisela mbilu ni themu. Vula mhaka, ndzi ta yi tirha yi kondza yi vulavula.',
          'Nametela stack trace, fayili leyi fisiwaka, ni alibi. Ndzi hlaya exikarhi ka tindzima ndzi vuya ni ntiyiso.',
          "Xihoxo xin'wana ni xin'wana xi siya ndlela. Nyika mina repo ni xikhombisi - ndzi ta yi landzela, ndzi yi lulamisa, ndzi pfala fayili.",
          'Xihoxo xo tsala, segfault, ni maendlelo lama bolileke hinkwawo - nyika mina tikey. Ndzi ta vuya ni swikambelo swo basa.'
        ]
      },
      philosopher: {
        headlines: [
          'Ku koda i ku vutisa. Vutisa.',
          'Xikhombisi xo benya-benyaka, mianakanyo yo pfuleka.',
          "Sungula hi xivutiso xin'we.",
          'Ehleketa hi khodi, kutani vulavula.',
          'Repo leyi nga kambisisiwanga a yi fanele ku tirhisiwa.'
        ],
        bodies: [
          'Xiphiqo xihi xi le emahlweni ka wena? Xi hlamusele, kuri hi ta kambisisa xivumbeko xa xona, xivangelo xa xona, ni xintshuxo xa xona.',
          "Xihoxo xin'wana ni xin'wana i xivutiso lexi tumbeteke. Avela xivutiso xa wena; ndzi ta hlaya, ndzi ehleketa, ndzi vuya ni nhlamulo - ni lulamiso.",
          'Ndzi khensa leswaku u lavaka ku endla yini, kumbe ku tiva yini? Ndzi ta hlaya eka swiphiqo swa nkoka, ndzi hlaya, naswona ndzi vavanyisa na ku vavanyisa na swiphiqo.',
          'Hlahula ku ya emahlweni. Ndzi ta ku landza eka mafayili, swiphiqo, na switirho, naswona ndzi ta vavanyisa leswi ndzi swi khoma.',
          'Ndzavisana na xitirho, xiphemu, kumbe xiphiqo. Ndzi ta landza xiphiqo, ndzi ta vavanyisa, naswona ndzi ta vavanyisa xiphiqo lexi.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Hi ku khoma repo',
          'OpenAmer hi ku khoma, arrr',
          "Xivutelo xa ntirho, cap'n?",
          'Timbila ti pfuka, keyboard yi lungheke',
          'Yo ho! Ndzi lulamelele dyalo'
        ],
        bodies: [
          'Vula xiluva xa wena - bug, feature, kumbe test leyi dyinyisikiweyo - kutani ndzi ta yi tsemba, xitshukulu. Diffs ti xitshukulu.',
          "N'awisa mina eka mapha (code) kutani ndzi ta lulamisa xikongoni, dyisa mahloko (tests), ndzi nyandla PR leyinene.",
          'Tsemba error kumbe plan, wena xiganga. Ndzi ta hamba eka stack trace ndzi vuise xitshukulu: tests leti tlhariweke hi ku tlhariwa.',
          "N'awisa mina laha X yi markaka. Ndzi hlaya, ndzi lulamisa, ndzi commit-a hi ku titsheka ka xitshukulu lexi lulamileke, arrr.",
          'Ndzi hoxeleni xihoxo, ndlela ya repo, kumbe mianakanyo yo hlamarisa. Ndzi ta lava eka docs ndzi vuya ni khodi leyi tirhaka.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ndzi kombela, u letela ntirho wu wihi?',
          'Yingisa! OpenAmer yi lunghemele.',
          'I yini mahungu lama humaka eka repo ya wena?',
          'Xiteji xi lunghemele, khursor ya phanya.',
          'Vula, ndzi ta endla.'
        ],
        bodies: [
          'Vula xihoxo xa wena, fayili ya wena, xikambelo xa wena lexi karhatiweke, ndzi ta xi lulamisa hi voko ra mudyondzisi ni diff ya ntiyiso.',
          'Vula khodi leyi ku karhataku. Ndzi ta hlaya, ndzi ta cinca, nde ndzi ta nyika patch yo saseka ni yo tenga.',
          'Nyika stack trace ya wena kumbe ndloti wa wena. Ndzi ta famba eka tifayili, ndzi ta endla swikambelo, nde ndzi ta vika hi marito yo olova.',
          'Hlamusela xikongomelo xa wena, wanuna kumbe wansati. Tibranchi ta wena ti ta tsemiwa, swihoxo swa wena swi ta hlongoriwa.',
          "Ntila wun'we wa xikongomelo wa ringanisa. Ndzi hlaya, ndzi cinca, ndzi commit - nde ndzi siya matimu ya wena ma tenga."
        ]
      },
      surfer: {
        headlines: [
          'Xewani, ntirho wu ri wihi?',
          'Mavhisi a vumbuleni, a vumbuleni ku khoma',
          'Ku hangela ten eka prompt',
          'Nkhuluphe ku pfuna, bro',
          'Tide i vumbuleni, cursor i khoma'
        ],
        bodies: [
          'Sima fayili, xikombiso, stack trace yo khoma - Ndza ku khoma. Diffs a vumbuleni, tests a vumbuleni, a hi ku vumbuleni.',
          'Sima xiphemu xa repo kumbe xikombiso lexi xi khoma. Hi ta ku khoma, ku khoma, hi ta ku khoma. Vuyelo.',
          'Nkhumbulani hi xikombiso: feature, refactor, hotfix. Ndza khoma tests, tshintsha patch, ku khoma vuyelo, brah.',
          'Bug yo khulu? Typo yo khulu? Rewrite yo khulu? Hi ta ku khoma. Ndza khoma code; u khoma na commits yo khulu.',
          'Tirhisa ntirho, hi khoma. Ndza khoma, edit, test, ku khoma commit yo khulu.'
        ]
      },
      teacher: {
        headlines: [
          'Class i ku hlanganisa',
          'Tivona yini hi dyondza namuntlha?',
          'A vumbuleni ku khoma hi ku khoma',
          "N'awisa mina hi xivutiso",
          'A hi sunguleni hi swilo swo nkoneka'
        ],
        bodies: [
          "Vutisa hi fayila, concept, kumbe error yin'wana. Ndzi ta hlamusela mavoko, hambi ku ri fix ntsena, ndzi kombise xikombiso lexi hlamulekiweke.",
          'Tsemba code yo review-a, bug yo debug-a, kumbe concept yo hlamusela. Ndzi ta ku hamba xikana hi xikana.',
          "Hlaka xiproblema. Ndzi ta xi pfula hi tinseka, ndzi hlamusela yin'wana na yin'wana, ndzi ku siya u kota ku lulamisa leyi landzelaka u n'we.",
          'Hi ta hlaya code swin’we, hi vumbeka xitshukulu xa xiproblema, hi endla model ya mbilu leyi u nga yi tirhisa nakambe.',
          'Vula topic kumbe tsemba snippet. Lulamelele hlamuselo, diagrams hi mavoko, na prompts yo practice-a.'
        ]
      },
      technical: {
        headlines: [
          'Shell yi tsemekiwe. Ndzi lulamelele input.',
          'Agent loop yi tsetseka',
          'Luheke ku rhuma',
          'Stdin yi pfulile',
          'Tools ti lungheke'
        ],
        bodies: [
          'Nyika repo path, test leyi weleke, kumbe stack trace. Tools: fs, git, exec, search, patch, http.',
          'Rhuma prompt ku trigger-a tool calls. Yi support-a multi-file edits, test runs, git ops, na web fetches.',
          'Nghena hi task. Ndzi ta plan-a, ndzi vutisa tools, ndzi verify-a output. Logs ti rhuma inline; diffs ti vuya ku tlhariwa.',
          'Yi amukela ririmi ra tiko kumbe commands leti lulamileke. Flow: hlaya -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe-a ku cinca; ndzi vuya hi diffs na test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ndzi lungheke ku dyisa!',
          'openamer-san yi xikungetile',
          '*mitlalo ya keyboard yo tsemeka*',
          "a hi lulamiseni swilo swin'we!",
          'ndzi lulamelele dyalo ra wena!'
        ],
        bodies: [
          'tsemba fayila leyi na bug kumbe goal~ ndzi ta hlaya, patch, na test, hinkwaswo hi tiny pawprints eka diff owo',
          'ngiyela mina task, hambi yi xikani kambe~ ndzi promise-a commits leti nenekiweke na refactors leti rhuleke, nyuu~',
          'tsemba error message ra wena laha! ndzi ta vumbeka xitshukulu, ndzi xi lulamisa, ndzi siya hi happy test suite owo',
          'nyika mina repo path kumbe buggo kutani ndzi ta xi hlayisa uwu. gwr eka bad code, kind to yu~',
          'ndzi kota ku wun tests, edit fiwes, na open pwease-wook PRs. vula ntsena ririmi, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Hi fambisa yini namuntlha?',
        'Ku ri yini embiluni ya wena?',
        'OpenAmer yi fanele yi hlala yini?',
        'Hi fanele hi sungula kwihi?',
        'Yini leyi lavaka attention?'
      ],
      bodies: [
        'Rhuma bug, branch, plan, kumbe idea yo tsemeka. Ndzi ta inspect-a repo ndzi yi cinca va xikana lexi lulamileke.',
        'Letisa code, xivutiso, kumbe xiyenge lexi ku tsemeke. Ndzi ta hlaya xiyenge xexa ku endla ku cinca.',
        'Rhuma task, path leyi weleke, kumbe plan leyi nga fikelelanga. Ndzi ta ku pfuna ku yi cinca va action.',
        'Letisa xiproblema, goal, kumbe fayila. Ndzi ta inspect-a xyo xyo kutani ndzi hlayisa xikana lexi landzelaka xi ri concrete.',
        'Rhuma context leyi u na yona. Ndzi ta ku pfuna ku yi hlayisa eka plan kumbe fix.'
      ]
    },
    personaMode: {
      headlines: [
        'Mokgwa wa ${label} wu tirha. Hi fanele hi tirha eka yini?',
        'Yini leyi ${label} OpenAmer yi lavaka ku vona?',
        'Mokgwa wa ${label} wu lulamile.',
        'Yini leyi ${label} OpenAmer yi fanele yi tackle-a?',
        'Hi fanele hi sungula kwihi?'
      ],
      bodies: [
        'Rhuma task, fayila, kumbe idea yo tsemeka. Ndzi ta tirhisa voice ya wena leyi configured-eke ndzi hlayisa vutshila eka repo leyi.',
        'Letisa context kumbe xiyenge lexi ku tsemeke. Ndzi ta adapt-a eka personality ya wena leyi configured-eke.',
        'Rhuma xiproblema, fayila, kumbe idea. Ndzi ta landzela personality leyi u yi configured-eke.',
        'Tsemba task laha. Ndzi ta hlayisa vutshila eka repo.',
        'Nyika mina context kutani ndzi ta hlamula eka ${label} mode.'
      ]
    }
  },
  menu: {
    file: 'Fayili',
    view: 'Vona',
    agent: 'Muyimeri',
    help: 'Mpfuno',
    newSession: 'Sesheni leyintshwa',
    settings: 'Swilongoloko',
    sidebar: 'Bara ya tlhelo',
    fileBrowser: 'Xibrowsa xa tifayili',
    layoutEditor: 'Muhleri wa mavonelo',
    skills: 'Swikili',
    cron: 'Mintirho leyi hleriweke',
    profiles: 'Tiprofayili',
    agents: 'Tiajente',
    artifacts: 'Swivumbiwa',
    keybinds: 'Tindlela to koma ta kibodo',
    about: 'Mayelana na OpenAmer',
    search: 'Lava',
    language: 'Ririmi',
    theme: 'Themu',
    themeLight: 'Ku vonakala',
    themeDark: 'Munyama',
    themeSystem: 'Sisteme'
  }
})
