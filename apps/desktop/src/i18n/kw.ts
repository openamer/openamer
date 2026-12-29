import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kw — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kw = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'Nyd eus bal Kernowas an lef ayaus.',
      tryRecordingAgain: 'Cei try recourdya arghweth.',
      unavailable: 'Nys o lefs dhymp',
      configureSpeechToText: 'Kevrewgh leveryans dhe desten rag devnydhya modh lev.',
      couldNotStartSession: 'Ny yllis dalleth an esedh lev',
      microphoneAccessDenied: "Hedhas dhe'n mikrofon a veu omwithys.",
      microphoneConstraintsUnsupported: 'An devis ma ny skoodh strothansow an mikrofon.',
      microphoneFailed: 'An mikrofon a fyllyas',
      microphoneInUse: 'App aral a dhevnydh an mikrofon seulabrys.',
      microphonePermissionDenied: 'Nacys veu kummyas an mikrofon.',
      microphoneStartFailed: 'Ny allas dalleth kovskriva dre an mikrofon.',
      microphoneUnsupported: 'Ny skoodh an kerghynned eksekutya ma kovskriva dre an mikrofon.',
      noMicrophone: 'Ny veu kevys mikrofon vyth.',
      noSpeechDetected: 'Ny veu helerghys kows vyth',
      playbackFailed: 'Y fyllis daswari an lev',
      recordingFailed: 'Y fyllis kovskriva an lev',
      transcriptionFailed: 'Y fyllis treusskriva an lev'
    },
    native: {
      approvalTitle: 'Pobl yn hy rak',
      approveAction: 'Pebraty',
      rejectAction: 'Dasseddw',
      inputTitle: 'Dampnya a ra',
      inputBody: 'OpenAmer a eis o gemph dhymp.',
      turnDoneTitle: 'OpenAmer a vrys',
      turnDoneBody: 'An gemph a ys ta.',
      turnErrorTitle: 'Kaspas an dro',
      backgroundDoneTitle: 'Tasch an arlod a vrys',
      backgroundFailedTitle: 'Tasch an arlod a kaspas',
      creditsTitle: 'Kredio'
    },
    region: 'Gwarnyansow',
    hide: 'Kudha',
    show: 'Diskwedhes',
    more: count => `${count} moy ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Dilea oll',
    dismiss: 'Dilea gwarnyans',
    details: 'Manylyon',
    copyDetail: 'Kopia manylyn',
    copyDetailFailed: 'Ny allas kopia manylyn an gwarnyans',
    backendOutOfDateTitle: 'Re hen yw an rann a-dhelergh',
    backendOutOfDateMessage:
      "Hyns yw dha rann a-dhelergh OpenAmer ages an dassav skrifenyel ma, ha martesen ny wra oberi yn ta. Nowedh hi dhe'n hevelebi.",
    installMethodUnsupportedTitle: 'Fordh lea na skoodhys',
    updateOpenAmer: 'Nowedhi OpenAmer',
    updateReadyTitle: 'Nowedhyans parys',
    updateReadyMessage: count => `${count} chanj nowydh${count === 1 ? '' : 's'} kavadow.`,
    seeWhatsNew: 'Gweles an nowodhow',
    errors: {
      elevenLabsNeedsKey: 'STT ElevenLabs a res ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs a nasyas an alhwedh API (401).',
      gatewayAuthFailed: 'Gwirheans an porth a fyllyas — gwiryowgh agas API_SERVER_KEY.',
      methodNotAllowed:
        'System keyn an app bord gweyth a omwithas orth an govyn na (405 Fason Ny Asworrys). Assayewgh daslonchya OpenAmer Desktop.',
      microphonePermission: "Kummyas dhe'n mikrofon a veu omwithys.",
      openaiRejectedApiKey: 'OpenAI a omwithas orth an alhwedh API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI a omwithas orth an alhwedh API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS a res VOICE_TOOLS_OPENAI_KEY po OPENAI_API_KEY.'
    }
  },
  billingBlock: {
    titleOpenamer: 'Seyn OpenAmer a veas',
    fallbackMessage: 'Seyn an konto a veas dener. Merio kredio ha Intersectional dad.',
    openBilling: 'Digor billyn',
    addCredits: 'Merio kredio',
    dismiss: 'Dross',
    titleProvider: provider => `Kredysow deuys dhe benn — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Kudji an tu-bar',
    showSidebar: 'Diskwel an bar ktook',
    search: 'Hweth',
    searchTitle: 'Hweth sesshuns, gwelydion hag oberthoì',
    swapSidebarSides: 'Camy partho an bar ktook',
    swapSidebarSidesTitle: 'Camy partho an sesshuns hag ar browsor restr',
    hideRightSidebar: 'Kuzh an bar ktook dhe-horn',
    showRightSidebar: 'Diskwel an bar ktook dhe-horn',
    muteHaptics: 'Kuzh cwlms',
    unmuteHaptics: 'Unkuzh cwlms',
    openSettings: 'Iegas ar y gosthys',
    openStarmap: 'Iegas ar y graff kof',
    openKeybinds: 'Gwyasoù byr',
    layoutEditor: 'Editour an tref',
    layoutEditorTitle: "Editour an tref — ⌘-click a'th adlakaat",
    minimize: 'Minimizya',
    maximize: 'Maksimizya',
    closeWindow: 'Kosek'
  },
  keybinds: {
    title: 'Gwyasoù byr',
    search: 'Hweth gwyasoù byr…',
    rebind: 'Bindio anew',
    reset: 'Adlakaat da dalledh',
    resetAll: 'AdlakaatPump',
    pressKey: 'Prys pryn…',
    set: 'Seta',
    categories: {
      composer: 'Komposyer',
      profiles: 'Profiloù',
      session: 'Sessiwn',
      navigation: 'Navigasyon',
      view: 'Gwely'
    },
    actions: {
      'keybinds.openPanel': 'Openn agraf klawjyer',
      'nav.commandPalette': 'Openn pallett gwlennoù',
      'nav.commandCenter': 'Openn penn kendell',
      'nav.settings': 'Openn arventyù',
      'nav.profiles': 'Openn profiloù',
      'nav.skills': 'Openn skiantoù',
      'nav.messaging': 'Openn mesenaj',
      'nav.artifacts': 'Openn artefacts',
      'nav.cron': 'Openn jobow sewmet',
      'nav.agents': 'Openn agentow',
      'session.new': 'Sessiwn nowyd',
      'session.newTab': 'Dewlt sessiwn nowyd',
      'session.newWindow': 'Windos nowyd',
      'session.next': 'Sessiwn nes',
      'profile.switch.10': 'Kewas dha profil 10',
      'profile.switch.11': 'Kewas dha profil 11',
      'profile.switch.12': 'Kewas dha profil 12',
      'profile.switch.13': 'Kewas dha profil 13',
      'profile.switch.14': 'Kewas dha profil 14',
      'profile.switch.15': 'Kewas dha profil 15',
      'profile.switch.16': 'Kewas dha profil 16',
      'profile.switch.17': 'Kewas dha profil 17',
      'profile.switch.18': 'Kewas dha profil 18',
      'profile.next': "Profil a'n sou",
      'profile.prev': "Profil a'n dewst",
      'profile.toggleAll': 'Tremas poblyer oll brofiel',
      'profile.create': 'Krewas profil',
      'composer.send': 'Heblys mesaj',
      'composer.newline': 'Asw n skyl',
      'composer.steer': "Kewas turn y'n rug",
      'composer.queue': 'Romphas mesaj',
      'composer.sendQueued': "Heblys an turn romplas a'n sou",
      'composer.mention': 'Citeg filow, foldor, URL-ow',
      'composer.slash': 'Palet gommando slash',
      'view.showTerminal': 'Togal terminal',
      'view.newTerminal': 'Terminal nowyd',
      'view.nextTerminal': 'Terminal nes',
      'view.prevTerminal': 'Terminal kent',
      'view.closeTerminal': 'Kloaz terminal',
      'view.terminalSelection': "Send dibarth an terminal d'an composer",
      'view.closeTab': 'Kloaz tab',
      'view.reopenTab': 'Adderg an tab kloazet',
      'view.flipPanes': 'Cemmwel tu-hyw an bar klank',
      'appearance.toggleMode': 'Togal skient / tealval',
      'profile.default': "Swit d'ar profil ddefauld",
      'profile.switch.1': "Swit d'ar profil 1",
      'profile.switch.2': "Swit d'ar profil 2",
      'profile.switch.3': "Swit d'ar profil 3",
      'profile.switch.4': "Swit d'ar profil 4",
      'profile.switch.5': "Swit d'ar profil 5",
      'profile.switch.6': "Swit d'ar profil 6",
      'profile.switch.7': "Swit d'ar profil 7",
      'profile.switch.8': "Swit d'ar profil 8",
      'profile.switch.9': "Swit d'ar profil 9",
      'session.prev': 'Esedh kyns',
      'session.slot.1': 'Chanj dhe esedh diwedhes 1',
      'session.slot.2': 'Chanj dhe esedh diwedhes 2',
      'session.slot.3': 'Chanj dhe esedh diwedhes 3',
      'session.slot.4': 'Chanj dhe esedh diwedhes 4',
      'session.slot.5': 'Chanj dhe esedh diwedhes 5',
      'session.slot.6': 'Chanj dhe esedh diwedhes 6',
      'session.slot.7': 'Chanj dhe esedh diwedhes 7',
      'session.slot.8': 'Chanj dhe esedh diwedhes 8',
      'session.slot.9': 'Chanj dhe esedh diwedhes 9',
      'session.focusSearch': 'Hwilas esedhow',
      'session.togglePin': 'Spilhenna / dispilhenna an esedh a-lemmyn',
      'workspace.newWorktree': 'Gwedhen ober nowydh',
      'composer.focus': 'Fokussya an skrifell',
      'composer.modelPicker': 'Ygeri dewisell an model',
      'composer.voice': 'Dalleth / hedhi omgom gans lev',
      'view.toggleSidebar': 'Diskwedhes / kudha barr tenewen an esedhow',
      'view.toggleRightSidebar': 'Diskwedhes / kudha peurell an restrow',
      'view.toggleReview': 'Diskwedhes / kudha panell an daswel',
      'view.showFiles': 'Diskwedhes peurell an restrow',
      'composer.help': 'Gweres uskis',
      'composer.history': 'Treylya dre an fenester lammus / istori',
      'composer.cancel': 'Degea an fenester lammus · hepkori an resek'
    },
    subtitle: open => `Klyck fordh verr rag hy daskelmi · ${open} a ygor arta an panel ma.`,
    conflictWith: label => `Kelmys ynwedh orth “${label}”`
  },
  settings: {
    notifications: {
      kinds: {
        credits: {
          description: "Mynediad kredyd yn pausedig neu wedi'i aswys.",
          label: 'Kowlynti kredyt'
        },
        approval: {
          label: 'Apobasyon eus',
          description: "Ur command a c'hort d'it dhe apobi pe has anha."
        },
        input: {
          label: 'Ymplas eus',
          description: 'OpenAmer a vys a gwestion, pe war an wordhev pe war an secred.'
        },
        turnDone: {
          label: 'Dewji a kla',
          description: 'Ur tro a finish tra OpenAmer a vo a seer.'
        },
        turnError: {
          label: "Tro a c'hloas",
          description: 'Ur tro a ghoan endeves gyd an eror.'
        },
        backgroundDone: {
          label: 'Tas a seer a finish',
          description: 'Ur command terminal a seer a ghoan complete.'
        }
      },
      test: 'Yannat test',
      testTitle: 'OpenAmer',
      testBody: "Mae'r yannatomau yn gweithio.",
      testSent:
        'Test ynys. Os does dim yn ymddangos, gwiriwch beth gyda phersantiynau yannatomau eich system a Fokus/Peal heb Afon.',
      testUnsupported: "Nid y'r system hon yn cynnal yannatomau gwreWTek.",
      completionSoundTitle: 'Sund gorffen',
      completionSoundDesc: "Mae'n chwarae pan yn diweddu tro yr agent. Dewis rhaglen ac amleth hi yma.",
      completionSoundPreview: 'Amleth',
      title: 'Kowlynti',
      intro:
        "Kowlynti komputer nativ, separate a'r toasts a app. Ma dhomm leal an divwas — goll bep computer a wugh e y dewilow a'n eus.",
      enableAll: 'Yumlewi kowlynti',
      enableAllDesc: "Benk pennek. Troas hemw dhe dewluewi kowlynti a'n dowl dowl.",
      focusedHint: 'Kowlynti a gwerth finish a chlew an hepken tra OpenAmer a vo a seer.'
    },
    sections: {
      chat: 'Siarad',
      appearance: 'Golwg',
      workspace: 'Gweithle',
      safety: 'Diogelwch',
      memory: 'Coferio a chyd-destun',
      voice: 'Lais',
      advanced: 'Uwch',
      model: 'Skantlyn'
    },
    searchPlaceholder: {
      about: 'Am OpenAmer y Ddesktop',
      config: "Chwilio'r gosodiadau...",
      gateway: 'Cysylltiad geoford...',
      keys: 'Hwlha API keys...',
      mcp: 'Hwlha MCP servers...',
      sessions: 'Hwlha seshion archivio...'
    },
    nav: {
      providerCustomEndpoints: 'Endevloffa Dewis',
      gateway: 'Porth',
      apiKeys: 'Tooloy & Keys',
      keybinds: 'Kontroll Stum',
      keysTools: 'Tooloy',
      keysSettings: 'Settys',
      archivedChats: 'Chatyow Arch',
      about: 'Der',
      billing: 'Bilio',
      notifications: 'Testun',
      plugins: 'Plugin',
      providers: 'Darbaroryon',
      providerAccounts: 'Akontow',
      providerApiKeys: 'Alhwedhow API',
      mcp: 'MCP',
      groups: {
        chat: 'Kescows & gorthypow',
        connect: 'Afordyans & alhwedhow',
        behavior: 'Omdhegyans',
        surface: 'Ynterfas',
        system: 'Kevreyth'
      },
      appearanceViews: {
        display: 'Diskwedh',
        language: 'Yeth',
        pet: 'Keskoweth',
        theme: 'Thema'
      },
      modelViews: {
        main: 'Penn model',
        fallback: 'Modelow kildenn',
        auxiliary: 'Modelow gweres',
        subagents: 'Isgweresoryon',
        moa: 'Kemysk a weresoryon'
      }
    },
    plugins: {
      title: 'Pluginoy an desk-top',
      blurb:
        "K Extensions UI a charghed yn dew app — gompak ha'n build, pe daslet yn tas pluginoy an desk-top (a chammas OpenAmer a scrives). Anova an plugin a chargh yn leh hag a survives awr eno adlhog.",
      openFolder: 'Ygol tas pluginoy',
      rescan: 'Scan anew',
      reveal: 'Diskwarva yn renjel tas',
      enable: 'Ena',
      disable: 'Anova',
      failed: 'Cudon',
      empty: 'Nius y plugin komputer sa stael da.',
      kinds: {
        bundled: 'Kempas',
        disk: 'war an disk',
        runtime: 'amzer red'
      },
      count: n => `${n} ynstallys`,
      manage: 'Manajya plughynen agent'
    },
    modeOptions: {
      light: {
        label: 'Lat',
        description: 'Arvorioù sklaer an desktop'
      },
      dark: {
        label: 'Tewel',
        description: 'Kompsha gleb-dar'
      },
      system: {
        description: 'Heulia semper an OS',
        label: 'Reyth'
      }
    },
    appearance: {
      title: 'Semper',
      intro:
        'Hemmer yn gwellioù displa desktop hepken. An mod a reas brightness; an theme a reas palet lonsek hag ar stiil an iovch chat.',
      colorMode: 'Mod Liv',
      colorModeDesc: 'Dibab mod stiur po hiv an OpenAmer heulia setlynget an system.',
      toolViewTitle: 'Diskwel Galw-Teth',
      toolViewDesc: 'Kement a guddia tredanraw teth; Tekanek a welas input/output holl.',
      uiScaleTitle: 'Skal UI',
      translucencyTitle: 'Transludhezhioù U',
      translucencyDesc: 'Wel an desktop dre penn u holl. macOS ha Windows hepken.',
      backdropTitle: 'Dreva Chat',
      backdropDesc: 'An skeudenn statiw slaw an drem a dervenn a gows.',
      pet: {
        intro:
          "Adopt an petdex mascot animat a flyn war'n app ha gorth bynya a OpenAmer a wrio — running while tools execute, celebrating on success, sulking on errors.",
        restartHint:
          "Byddhag pets adkegas yn gyflyst — an app a rae erys a rae y'n nod ma vewi gret. Quit ha re-open OpenAmer, y'tha dewch y'ta lec'h ma.",
        on: 'War',
        off: 'Aweg',
        scaleTitle: 'Meyn s',
        scaleDesc: 'Maynya an mascot a flyn. Y applies e duva.',
        roamTitle: 'Ramm',
        roamDesc: "Kpermit an pet ramm a brenn yn y'n difa.",
        chooseTitle: 'Dewis pet',
        chooseDesc: 'Dewis unn a stelly an (mar eus reer) ha kemm an y aktif.',
        searchPlaceholder: 'Hwery pets…',
        unreachable: "Nep on dell dihenn an petdex gallery. Gwiria' an koneksyon hag aildrop an paj ma.",
        installedTag: 'Stellys',
        generatedTag: 'Krew',
        deleteBody: "An hyn a dyl an pet y'n oor — n'eus reinstalled.",
        deleteConfirm: 'Dil',
        renameTitle: 'Anv gal pet',
        renamePlaceholder: 'Anv eich pet',
        renameSave: 'Gorth',
        noneAvailable: 'Nep pet a v Available a gellir war an lodma.',
        turnOnFailed: "N'y koud an pet enaou.",
        turnOffFailed: "N'y koud an pet trebuch.",
        title: 'Enyval anwes',
        noMatch: query => `Nyns eus enyval anwes ow korthebi dhe "${query}".`,
        countCapped: (cap, total) => `Ow tiskwedhes ${cap} a ${total} — jynnskrif rag strinkya an dewis.`,
        count: n => `${n} enyval anwes${n === 1 ? '' : 's'}.`,
        uninstall: name => `Diynstallya ${name}`,
        delete: name => `Dilea ${name}`,
        deleteTitle: name => `Dilea ${name}?`,
        rename: name => `Dasenwel ${name}`,
        exportPet: name => `Esporthya ${name}`,
        adoptFailed: slug => `Ny veu possybyl adoptya ${slug}`,
        uninstallFailed: slug => `Ny veu possybyl diynstallya ${slug}`,
        renameFailed: slug => `Ny veu possybyl dasenwel ${slug}`,
        exportFailed: slug => `Ny veu possybyl esporthya ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Brassa ha byghana tekst ha routyansow dre an towlen oll. Cmd/Ctrl gans +, - ha 0 a ober ynwedh. A-lemmyn: ${percent}%.`,
      embedsTitle: 'Enkorransow yn-linen',
      embedsDesc:
        "Ragwelyow rych a vydh kargys dhyworth gwiasvaow tressa parti (YouTube, X, …). Govynn a dhiskwedh tellerlenwel bys may permettydh pubonan; Pub prys a's karg yn awtomatek; Dhe-ves a vir kevrennow sempel.",
      embedsAsk: 'Govynn',
      embedsAlways: 'Pupprys',
      embedsOff: 'Ladys',
      embedsReset: (count: number) => `Dassettya ${count} alowys ${count === 1 ? 'service' : 'services'}`,
      product: 'Kendergh',
      productDesc: 'Oberianteth eryow es rag tus gans berrskrifow kot.',
      technical: 'Teknek',
      technicalDesc: 'Inkludya argymentow ha sewyansow krav an eryow ha manylyon nivel isel.',
      themeTitle: 'Thema',
      themeDesc: 'Palettow an borrd-gweyth hepken. An mod dewisys a vydh arloesys a-ugh.',
      themeProfileNote: profile => `Gwithys rag an profil ${profile} — pub profil a with y thema y honan.`,
      installTitle: 'Enstallya dhyworth VS Code',
      installDesc:
        'Glus ID ystynnans Marghasle (r.e. dracula-theme.theme-dracula) rag treylya y thema liwyow yn palet an bord skrifa.',
      installPlaceholder: 'dyllor.ystynnans',
      installButton: 'Lea',
      installing: 'Ow lea…',
      installError: 'Ny allas lea an thema na.',
      installed: name => `“${name}” leys.`,
      removeTheme: 'Dilea an thema',
      importedBadge: 'Enporzhys',
      themeDescriptions: {
        cyberpunk: 'Gwer neon war dhu — terminal matriks',
        ember: 'Krudh tomm ha brons — nerthedh govel',
        midnight: 'Glas down-purpur gans aksentys yeyn',
        mono: 'Skalh loes lan — minimel ha fogys',
        openamer: 'Newtrals gweder gans aksentys glas OpenAmer',
        'openamer-2026': 'Llewyd neutra, gweithredoedd yn agos at du, cyfansoddyd pill — y safon 2026',
        slate: "Slat glas oer — thêm datblygwyr sy'n canol",
        'openamer-2027': 'Kanvas paper yn gwiskasow, obsidian tewl, unn sinyal glas — an standart 2027'
      },
      themeSearchPlaceholder: "Hwylch eich thema' war neu'r VS Code Marketplace…",
      themeMarketplaceTag: "Vo'n VS Code Marketplace"
    },
    about: {
      heading: 'OpenAmer Kompûter',
      versionUnavailable: 'Stumps niksennus',
      updates: 'Kevroù',
      checkNow: 'Chek bremañ',
      checking: 'O chek…',
      seeWhatsNew: "Gwelet a'bep nevez",
      updateNow: 'Kevra bremañ',
      releaseNotes: 'Notennoù siver',
      onLatest: "D'y ouzh ar stumps diweddh.",
      installing: "Kevr e' o installing bremañ.",
      cantUpdate: "N'allo an stumps-ma gevrañ eh a whek pennas an gamm.",
      cantReach: "Ny koud dos d'ar servijer kevroù.",
      tapCheck: 'Tapl "Chek bremañ" d\' hwilas kevroù.',
      justNowSuffix: '· a zo bremañ',
      automaticUpdates: 'Kevroù awtonom',
      automaticUpdatesDesc: "OpenAmer a chek kevroù yn awl war ar fon hag a vannou d'it outa-vo pep un zo prest.",
      never: 'nebeut',
      justNow: 'a zo bremañ',
      version: value => `Versyon ${value}`,
      updateReady: count => `Yma nowedhians nowydh parys (${count} chanj${count === 1 ? '' : 's'} ynwys).`,
      lastChecked: age => `Gwirys diwettha ${age}`,
      branchCommit: (branch, commit) => `Skorr ${branch} · Kevrians ${commit}`,
      minAgo: count => `${count} mynysenn yn-rag`,
      hoursAgo: count => `${count} eur yn-rag`,
      daysAgo: count => `${count} dydh yn-rag`
    },
    config: {
      none: 'Kena',
      noneParen: '(ken)',
      builtinOnly: 'Krog ylyn',
      notSet: 'Nabidh',
      commaSeparated: 'Gwerthoù separated gorth komma',
      loading: 'O karg konfigurasyon OpenAmer...',
      emptyTitle: 'Kena y kamm',
      emptyDesc: "N'eus na dozhiañ kemm eus an lodenn-ma.",
      failedLoad: "N'eus kud karg an dozhiañ.",
      autosaveFailed: "N'eus kud save otomatik.",
      imported: 'Daz import konfigurasyon.',
      invalidJson: 'JSON konfigurasyon namBath.',
      keepAwakeTitle: 'Lawe an computer yn difret',
      keepAwakeDesc:
        "Stop an computer a ghoes pell ha war an neudha, evit ma redad pell pe war-ves vras a dhiswel. Yn gall an disply c'hoazh tywelos."
    },
    credentials: {
      pasteKey: 'Stap an afol',
      optional: 'Dizamm',
      enterValueFirst: 'Mercher an gwerth kent.',
      couldNotSave: "N'eus possibl save an kredansial.",
      remove: 'Dilamm',
      getKey: 'Pyd an afol',
      saving: 'Owrtys',
      pasteLabelKey: label => `Glus alhwedh ${label}`
    },
    envActions: {
      credentialActions: 'Gweithredoù kredji',
      manageInKeys: 'Kethys e-bar prennder API',
      docs: 'Keleas',
      hideValue: 'Kuzh an tal',
      revealValue: 'Diskwel an tal',
      replace: 'Atammel',
      set: 'Seth',
      clear: 'Glan',
      actionsFor: label => `Gwriansow rag ${label}`
    },
    gateway: {
      loading: 'O karg ar sett syn geofrynt...',
      unavailableTitle: "Ny'rys ar sett syn geofrynt",
      unavailableDesc: "Ny'rys ar sett syn geofrynt y porth IPC an deesktop.",
      title: 'Kevgeofrynt',
      envOverride: 'Gor-drection amghibyn',
      intro:
        "Yn ddefault, ra eus OpenAmer Desktop y krogi y geofrynt leokal yntau. Defydd geofrynt pell pan vo hwished ag arvor-ma re laval an dil unen OpenAmer a'gh y krogi war bennak allos pe war-lyth y proxy yn termenig. Dibab profil isth below evit 气us eus host pell yn eyn.",
      appliesTo: 'Y splies dho',
      allProfiles: 'An holl profiloù',
      defaultConnection: "Kevgeofrynt ddefault an holl profil na veus gor-drection a'y eus.",
      envOverrideTitle: "Lpery variable amghibyn a'g control an deesktop session-ma.",
      envOverrideDesc:
        'Dibann OPENAMER_DESKTOP_REMOTE_URL hag OPENAMER_DESKTOP_REMOTE_TOKEN evit defydd an sett saves isth.',
      modeTitle: 'Mod kevreet',
      localTitle: 'Porth leol',
      localDesc: 'Kreata backend prewat OpenAmer war localhost. Honn yw an standard ha gûrd mes an internet.',
      inheritTitle: "Useva'n porth standard",
      inheritDesc: "Dilamm ean ar gyfer-owerrid a'profil ma, hag usya'n kevreet standard.",
      remoteTitle: 'Porth pell',
      remoteDesc: "Kevreata an kroen'n desk ma war backend pell OpenAmer.",
      remoteAuthHint: 'Porthow gwerthydig a wrañ OAuth orth dew ha password; porthow hun-propri a allus tokenn an ses.',
      cloudDesc: "Sign ina un weyth d'OpenAmer Cloud ha selw agentan a'kont ag hwi — URL blas na vo.",
      cloudSignIn: "Sign ina d'OpenAmer Cloud",
      cloudSignedIn: 'Kevreet war OpenAmer Cloud',
      cloudNeedsSignIn: "Sign ina d'OpenAmer Cloud ha kavya agentan a'kont ag hwi.",
      cloudSignedInDesc: "Kevreet o vew hwi. Selw agent a'r dale; an ses a adnewha a-zytaal.",
      cloudAgentsTitle: 'Ag agentan',
      cloudOrgPickerTitle: "Selw sosoc'h",
      cloudOrgSelect: 'Selw',
      cloudOrgChange: "Ditcha sosoc'h",
      cloudLoadingAgents: "O karger a'ge agentan…",
      signOut: 'Dremel dre blas',
      authTitle: 'Prendyal',
      authSignedInPassword: "An porth a yzur an anvyer hag an password. Keglynns dh'eoc'h; adkaves an sessyon awras.",
      authSignedInOauth: "An porth a yzur OAuth. Keglynns dh'eoc'h; adkaves an sessyon awras.",
      authNeedsPassword: 'Keglynna evit avel an arvent desktop.',
      tokenTitle: 'Tokon sessyon',
      tokenDesc:
        'An tokon sessyon an desker a yzer dhe iges dre REST ha WebSocket. Dre eus mar folz evit mirout an tokon savet.',
      savedToken: 'Savel',
      pasteSessionToken: 'Pebbel an tokon sessyon',
      testRemote: 'Prof pell',
      saveForRestart: 'Savel evit adlaka an kervy',
      saveAndReconnect: 'Savel ha kevrelynna',
      diagnostics: 'Diannotia',
      diagnosticsDesc: 'Diskwel `desktop.log` yn reanjer restry azo — servjew pan na vus an porth da dre.',
      openLogs: 'Drema an toulo',
      incompleteTitle: "N'eo porth pell complete",
      incompleteSignIn: 'Merkin URL pell ha keglynna a-rao ma teuswypp da beo pell.',
      incompleteToken: 'Merkin URL pell hag an tokon sessyon a-rao ma teuswypp da beo pell.',
      incompleteSignInTest: 'Merkin URL pell ha keglynna a-rao ma test.',
      incompleteTokenTest: 'Merkin URL pell hag an tokon sessyon a-rao ma test.',
      sshErrNotInstalled:
        "N'eus ket installet OpenAmer war an host pell. Install OpenAmer unnani (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) pe set the path OpenAmer.",
      sshErrPlatform:
        "N'eus ket mewn an platfom pell-gorllewin. Mod pell SSH OpenAmer a goll Linux, macOS ha Windows a goll host pell.",
      sshErrTimeout: "Kroasiet eo an SSH. Mar genys, n'eus ket reachabl an host pe y kroasit.",
      sshErrUpdateRequired: 'Diupdatek OpenAmer war an host pell a-raok kevreañ gant Desktop SSH.',
      sshErrUnknown: "C'hoas kudleet an kevreañ SSH.",
      profileConnection: profile =>
        `An junyans a vydh devnydhys pan vo “${profile}” an profil oberiant hepken. Dewis Devnydhya an porth defowt rag removya y worrewl.`,
      cloudTitle: 'Kommol OpenAmer',
      cloudSignInTitle: 'Kommol OpenAmer',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudNoAgents: {
        before: 'Nyns eus oberoryon kevys war an akont ma. Gwra onan yn ',
        linkText: 'porth OpenAmer',
        after: ', ena nowedhewgh.'
      },
      cloudRefresh: 'Nowedhi',
      cloudConnect: 'Junya',
      cloudConnecting: 'Ow junya…',
      cloudDiscoverFailed: 'Ny allas karga agas gwesyon Kommol OpenAmer',
      cloudConnectFailed: 'Ny allas junya orth an gwaz-na',
      cloudSignInFailed: 'Omgelmi orth Kommol OpenAmer a fyllis',
      cloudSignedOutTitle: 'Omdhigelmys a Gommol OpenAmer',
      cloudSignedOutMessage: 'Sesiwn Kommol OpenAmer karhys.',
      cloudConnectedTitle: 'Junys',
      cloudConnectedPill: 'Junys',
      cloudConnectedTo: name => `Junys orth ${name}.`,
      cloudAgentProvisioning: 'Provizyon…',
      cloudStatusLabel: status => `Studh: ${status}`,
      remoteUrlTitle: 'URL remota',
      remoteUrlDesc: 'URL bazya rag an backend dashboard remota. Prefiksyen kler yw dhiskythys, e.g. /openamer.',
      probing: 'Checkya pythya yth yw an gathway此 auth…',
      probeError:
        'Nyns yw possible reachya an gathway此 yet. Checkya an URL — an methode auth a res a thysk once it responds.',
      signedIn: 'Signys in',
      signIn: 'Synsa yn',
      signInWith: provider => `Sign in gans ${provider}`,
      authNeedsOauth: provider =>
        `An porthva ma a dhevnydh OAuth. Omwolgh gans ${provider} dhe awtoregi an app desktops ma.`,
      existingToken: value => `Token dhiskythys ${value}`,
      enterUrlFirst: 'Skriv an URL remota first.',
      restartingTitle: 'Koneksyoun gathway restartya',
      savedTitle: 'Settiyonyen gathway savys',
      restartingMessage: 'OpenAmer Desktop a res reconnectya using an settiyonyen savys — an shell ana a yw open.',
      savedMessage: 'Savys rag an next restart.',
      connectedTo: (baseUrl, version) => `Konektys gans ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Gathway remota reachable',
      signedOutTitle: 'Signys out',
      signedOutMessage: 'Klerys an sesioun gathway remota.',
      failedLoad: 'Failys loadya an settiyonyen gathway',
      signInFailed: 'Failys sign-in',
      signOutFailed: 'Failys sign-out',
      testFailed: 'Failys test gathway remota',
      applyFailed: 'Nyns yw possible apply-ya an settiyonyen gathway',
      saveFailed: 'Nyns yw possible save-ya an settiyonyen gathway',
      sshTitle: 'Konekt via SSH',
      sshDesc:
        'OpenAmer yw launchys war an remota over SSH ha tunneled to an app此 — nothing to start or expose yourself. Requires working key-based SSH access to an host.',
      sshTrustHint: 'An first host key presented yw trusted ha pinned; changes later a failys closed.',
      sshHostTitle: 'Ost',
      sshHostDesc: 'user@host, po alias Host dhy ~/.ssh/config.',
      sshHostPick: 'Dilis a host…',
      sshHostPickTitle: 'Ost',
      sshHostPickDesc: 'Alias Host dhy ~/.ssh/config, po Custom rag skriv un.',
      sshHostCustom: 'Custom (skriv manually)…',
      sshUserTitle: 'Devnydhyer',
      sshUserDesc: 'Blank = ~/.ssh/config po an user current.',
      sshUserPlaceholder: 'dhy ~/.ssh/config',
      sshPortTitle: 'Porth',
      sshPortDesc: 'Blank = 22 po an port ~/.ssh/config.',
      sshKeyTitle: 'Fyl identity',
      sshKeyDesc: 'Path private key. Blank = ssh-agent po ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Path OpenAmer (optional)',
      sshOpenAmerPathDesc: 'Path full to an remote openamer binary. Blank = auto-detect.',
      sshOpenAmerPathPlaceholder: 'dyskudha emgevyzya',
      sshTestConnection: 'Arta SSH',
      sshConnect: 'Junya',
      sshButtonsHint: "Gweres a dal bos publa orth an dhalc'hy. Junya a junya arnowgh.",
      sshReachable: (host, platform) => `Hedhas: ${host} (${platform}) — OpenAmer kevys`,
      sshIncompleteHost: 'Ynwor an ostyon SSH kyns junya.',
      sshErrUnreachable: 'Ny allas an ostyon-na bos hedhas dre SSH. Gwiryewgh an ostyon, an porth ha agas rouedh.',
      sshErrAuth:
        'Fyllys o omhleghans SSH. Karghe agas alhwedh yn ssh-agent (ssh-add) po gorra IdentityFile yn ~/.ssh/config — OpenAmer a drehedh ssh hep-goweth.',
      sshErrHostKey:
        'Chanjys yw alhwedh an ostyon abarth an diwezha lies ma junysowgh. Gwiryewgh bos hemma yn kewsel, hag yna eksekutya ssh-keygen -R <host> ha junya arta.'
    },
    keys: {
      loading: 'Karger an API keys hag an credentials...',
      failedLoad: "C'hoas kudleet karger an API keys",
      empty: "N'eus ket goulo e'n gategori-ma."
    },
    mcp: {
      loading: 'Karger an servici MCP...',
      failedLoad: "C'hoas kudleet karger konfig MCP",
      nameRequiredTitle: 'Ret eo anv',
      nameRequiredMessage: 'Ro an servici MCP-ma a chavel konfig.',
      objectRequired: 'Kud e konfig an servici a dhene JSON.',
      invalidJson: "JSON MCP n'eus ket valid",
      saveFailed: "C'hoas kudleet enroll",
      removeFailed: "C'hoas kudleet dibare",
      gatewayUnavailableTitle: "N'eus ket kav an Gateway",
      gatewayUnavailableMessage: 'Adkevre an Gateway a-raok karger MCP en-dro.',
      reloadedTitle: 'Tools MCP a-is karger en-dro',
      reloadedMessage: 'Schemas toolow brevy a lennewek war dtrooù newydh.',
      reloadFailed: 'Cudeg MCP a fylys',
      savedTitle: 'Teuk servyer MCP',
      newServer: 'Servyer nowyd',
      reload: 'Cudeg MCP',
      reloading: 'O cudeg...',
      emptyTitle: 'Servyer MCP byn',
      emptyDesc: 'Adds servyer stdio na HTTP i dardhuthlo dewol MCP.',
      disabled: 'Dihen',
      editServer: 'Redi servyer',
      name: 'Anv',
      serverJson: 'JSON servyer',
      remove: 'Dilemel',
      saveServer: 'Teuk servyer',
      test: 'Previ kevren',
      testing: 'O pryv...',
      testFailed: 'Kevren re fyllas',
      tabServers: 'Servyery',
      tabCatalog: 'Katalag',
      catalogLoading: 'O karg katalag MCP...',
      catalogLoadFailed: 'N y karr katalag MCP',
      catalogEmpty: 'Nius heb eis owl.',
      catalogInstalled: 'Stellyet',
      catalogEnabled: 'Enaowlys',
      catalogNeedsInstall: 'Ezhomm sevel',
      catalogInstall: 'Stelly',
      catalogInstalling: 'O stelly...',
      catalogEnvRequired: 'Llenwch an werthoù ret a-raok stelly.',
      statusConnecting: 'O kevre…',
      statusNeedsAuth: 'Ezhomm autentikasyon',
      statusError: 'Kamm',
      statusOff: 'Dius',
      allServers: 'Servriedh oll',
      authenticatedTitle: 'Autentiket',
      waitingForBrowser: "O c'horti'r porfel…",
      authenticate: 'Autentik',
      unsavedConnect: 'Anhoysiget — save `mcp.json` evit kevre.',
      noOutput: "C'hoazh nebeut ez out.",
      savedMessage: name => `${name} a dal bos gweres a dal orth reload MCP.`,
      testOk: count => `Junys — ${count} towlel${count === 1 ? '' : 's'} kavadow`,
      enableServer: name => `Gallosegi ${name}`,
      disableServer: name => `Dialla ${name}`,
      serverEnabled: name => `${name} anableys — a dheu yn-nerth rag sesyons nowydh.`,
      serverDisabled: name => `${name} diallys — a dheu yn-nerth rag sesyons nowydh.`,
      toggleFailed: name => `Fyllis skwychya ${name}`,
      catalogInstallStarted: name => `Owth ynstallya ${name}... a dheu yn-nerth rag sesyons nowydh pan vo gorfennys.`,
      catalogInstallFailed: name => `Fyllis ynstallya ${name}`,
      catalogEnvPrompt: name => `${name} a wymynn manylyon`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} anableys`,
      authenticatedMessage: (server, count) => `${server}: ${count} toulow`,
      enableTool: tool => `Anable ${tool}`,
      disableTool: tool => `Dialla ${tool}`
    },
    model: {
      loading: 'O karg konfigurasyon modol...',
      appliesDesc: 'Applies to sessions newydh. Use the model picker in the composer to hot-swap the active chat.',
      provider: 'Pevia',
      tasks: {
        compression: {
          label: 'Kompaksion',
          hint: 'Kompaksion kontekst'
        },
        skills_hub: {
          label: 'Hub skils',
          hint: 'Hunt skils'
        },
        approval: {
          label: 'Aotre',
          hint: 'Aotre awtomatik'
        },
        mcp: {
          hint: 'Kevler MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Kynvav titlo',
          hint: 'Titlow ses'
        },
        curator: {
          label: 'Kurator',
          hint: 'Peviat implijout skils'
        },
        vision: {
          label: 'Gweles',
          hint: 'Analiz imej'
        },
        web_extract: {
          label: 'Extract web',
          hint: 'Summarization pejyth'
        }
      },
      model: 'Model',
      applying: 'Ylapplya...',
      defaultsLabel: 'Defoltoù',
      reasoning: 'Rasonament',
      reasoningOff: 'Lestys',
      defaultsFailed: "Eved d'isaveg defoltoùn model",
      auxiliaryTitle: 'Modelyon auxiliary',
      resetAllToMain: "Adreset oll d'an prif",
      auxiliaryDesc: 'Rhed taskyoneu helper war y prif model yn defolt. Assign model dedikket dhe task rag override.',
      setToMain: "Set d'an prif",
      change: 'Chanjya',
      autoUseMain: 'auto · defa prif model',
      providerDefault: '(defolt provider)',
      fallbackAdd: 'Ymgorres fallback',
      fallbackEmpty: 'Nyns eus modelyon fallback — defa y model defolt esau unless e fyl',
      notInCatalog: "nyns yw yn lis modelyon provider此 — gall calls fall back d'un backup",
      moaDesc:
        "Konfiguri rhagosodau anvet a appear a modeli o dan y proffydwr Mixture of Agents. Yn yr agybiadydd yw'r model sy'n gweithredu — eichyd yn rhedeg pob cam o'r olwg offer a chyfrir rhan mwyaf o gost y rhediad i'w proffydwr.",
      staleAux: (count, names, provider) =>
        `${count} oberen weres${count === 1 ? '' : 's'} (${names}) a res hwath war ${provider}, a-der dha vosel pennaf.`,
      otherProviders: 'proffydwyr eraill',
      setDefault: 'Sefos y ddefault',
      addPreset: 'Ychwanegu rhagosod',
      addReference: 'Ychwanegu model cyfeirio',
      aggregator: 'Agybiadydd'
    },
    providers: {
      connectAccount: 'Konnekt un account',
      haveApiKey: 'Yew API key yn le?',
      intro: "Logi dre d subscription — nag API key rag kopio. OpenAmer a'gtho an logi gester ev, yma omma yn an app.",
      connected: 'Konnektet',
      collapse: 'Kuddu',
      connectAnother: 'Konnekt provider arall',
      otherProviders: 'Providers arall',
      disconnect: 'Diz-konnekt',
      removedTitle: 'Konto dilamet',
      noProviderKeys: 'Nus APIKeys provider k Available.',
      searchKeys: 'Hunt providers…',
      noKeysMatch: 'Nus providers hevel d’ your hunt.',
      localEndpoint: {
        title: 'Enboup lokal / personel',
        description: 'Point OpenAmer at endpoint OpenAI-compatible (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'O karger providers...',
      disconnectInTerminal: 'Disconnect (rhed y command removal yn y terminal)',
      removeConfirm: provider => `Kemma ${provider}?`,
      removeExternalGeneric: provider => `${provider} yw governys gans y CLI y hon — dilea e ena.`,
      removeKeyManaged: provider => `${provider} yw konfigurys dhyworth alhwedh API. Dilea e dhyworth Alhwedhow API.`,
      removeTerminalConfirm: (provider, command) =>
        `Disconnect ${provider}? Rhed此 "${command}" yn y terminal rag clear y credential`,
      removeTerminalRunning: provider => `Rhed ${provider} disconnect yn y terminal…`,
      removedMessage: provider => `${provider} a veu dileys.`,
      failedRemove: provider => `Nyns yw possible remove ${provider}`
    },
    sessions: {
      loading: 'O karger sessions archiv…',
      archivedTitle: 'Sessions archiv',
      emptyArchivedTitle: 'Nuthyng archiv',
      autoArchiveFailed: "Nepas yw' adnevas arhiv kiauto",
      defaultDirTitle: 'Kellowr defolt y projek',
      defaultDirDesc:
        "Sessyow newydh a grog y'n folder ma war again y hama. M'es kerc'hias un all, hag ebrah yn set evit y duse y gêr.",
      defaultDirUpdated: 'Kellowr defolt y projek a ve adnevased — krog chat newydh (Ctrl/⌘+N) rag effekt',
      change: 'Kewas',
      choose: 'Kercho',
      clear: 'Divoe',
      notSet: 'Nynat set',
      failedLoad: "Nepas yw' karga sessyow arhivet",
      unarchiveFailed: 'Dadarhiv a fia',
      deleteFailed: 'Dilem a fia',
      updateDirFailed: "Nepas yw' adnevas kellowr defolt",
      clearDirFailed: "Nepas yw' divoe kellowr defolt",
      archivedIntro:
        'Chats archived yw hidden dhy sidebar mes keep oll hir messages. Ctrl/⌘-click chat yn y sidebar rag archive it.',
      emptyArchivedDesc: 'Archive chat rag hide ityma.',
      unarchive: 'Dhe-archifa',
      deletePermanently: 'Kemma yn gwir',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Adhyscys',
      deleteConfirm: title => `Permanently delete "${title}"? Nyns yw possible undo此.`,
      autoArchiveTitle: 'Auto-archive chats stale',
      autoArchiveDesc:
        'Automatically archive chats nyns yw touchydh yn amser. Pinned chats nyns yw archived, ha nyns yw deleted nog — archived chats just move yma.',
      autoArchiveDaysLabel: 'Archifa wosa',
      autoArchiveDaysUnit: 'dyddow a inactivity',
      defaultsTo: label => `Defaults d'${label}.`
    },
    toolsets: {
      loadingConfig: 'Karga an konfigurasy',
      savedTitle: 'Tegel-tester savet',
      removedTitle: 'Tegel-tester tuchet',
      notSet: 'Nynat set',
      selectedTitle: 'Darprov a ve selet',
      failedLoad: "Nepas yw' karga konfigurasy an alwat",
      noProviderOptions: 'Nid eus dewisiow gorth war an reanjek — enaou hi hag hi a gweithio gans an stum kludhog.',
      noProviders: 'Nyns eus provydhoryon kavadow rag an toulset ma lemmyn.',
      ready: 'Par',
      needsSignIn: 'Ymaosodenn dewis',
      needsSetup: 'Ymaosodenn stum',
      openamerIncluded: 'Pev da OpenAmer subscription — dewis e’n Porth OpenAmer evit enaou.',
      openamerAuthNeededTitle: 'Dewis e’n Porth OpenAmer',
      openamerAuthSignIn: 'Dewis',
      openamerAuthDoneTitle: 'Porth OpenAmer kevys',
      openamerAuthDoneMessage: 'Deeuloedjoù ho subscription yn awr veo aktif.',
      openamerAuthFailed: 'Nid eus complet dewis e’n Porth OpenAmer',
      noApiKeyRequired: 'Nid eus yezh API kremlin.',
      postSetupInstalledHint: 'Sewel. Runpell stum nemor mar eus dra why.',
      postSetupRun: 'Run stum',
      postSetupRerun: 'Runpell stum',
      postSetupInstalled: 'Sewel',
      postSetupRunning: 'O stum…',
      postSetupStarting: 'O krog…',
      postSetupCompleteTitle: 'Stum a’ van',
      postSetupErrorTitle: "Stum a' gwrth gamm",
      webCapabilityUnset: 'Nyns yn hy',
      webUseForSearch: 'Usel rag chasse',
      webUseForExtract: 'Usel rag dysky',
      webUsedForSearch: 'Backend chased',
      webUsedForExtract: 'Backend dysky',
      loadingModels: 'Karger kataloog modelloù...',
      modelSectionTitle: 'Modell',
      modelInUse: "Y'n-c'hwi",
      modelDefault: 'Tepmann',
      modelInactiveHint: "Dibab dh'he backend-ma yn cynta d'hevoud e modell.",
      modelSelectedTitle: 'Modell dibabet',
      terminalBackend: {
        sectionTitle: 'Backend crugy',
        loading: 'O checker backendù crugy…',
        failedLoad: 'Nyns dorru karger backendù terminal',
        ready: 'Par',
        needsSetup: 'Ezhomm setup',
        unavailable: 'Dost nogh',
        inUse: "Y'n-c'hwi",
        selectedTitle: 'Backend dibabet',
        needsSetupHint: "C'hallit dibab dh'he backend-ma anez — commandù a fayl a-bos ma veo setup a vo complet.",
        selectedMessage: backend => `Terminal commands run now via ${backend}. Applies d'sessions new.`,
        failedSelect: backend => `Eved d'iselect ${backend}`
      },
      savedMessage: key => `${key} nowedhys.`,
      removedMessage: key => `${key} removys.`,
      failedSave: key => `Eved d'isaveg ${key}`,
      failedRemove: key => `Eved d'iremove ${key}`,
      failedReveal: key => `Eved d'ireveal ${key}`,
      removeConfirm: key => `Remove ${key} d' .env?`,
      set: 'Gosod',
      selectedMessage: provider => `Mae ${provider} yn weithredol rag`,
      failedSelect: provider => `Eved d'iselect ${provider}`,
      openamerAuthNeededMessage: provider =>
        `Mae ${provider} wedi'i gadw ond ni fydd yn cael ei weithredu nes i chi fewngofnodi i Borth OpenAmer.`,
      postSetupHint: step => `Backend此 needs one-time install (${step}). Rhed war machine-ma — gall take few minutes.`,
      postSetupCompleteMessage: step => `Mae ${step} wedi'i osod.`,
      postSetupErrorMessage: step => `Check y ${step} log.`,
      postSetupFailed: step => `Eved d'irun ${step} setup`,
      webSearchActive: backend => `Chwilio: ${backend}`,
      webExtractActive: backend => `Kemma: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `Mae ${provider} bellach yn delio â ${capability} gwe.`,
      failedSelectCapability: provider => `Eved d'iset ${provider}`,
      modelCount: count => `${count} model${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} a ombleg dhe sesyons nowydh.`,
      failedSelectModel: model => `Eved d'iselect ${model}`
    },
    closeSettings: 'Degea an settyansow',
    exportConfig: 'Esperthi an settyansow',
    importConfig: 'Ymperthi an settyansow',
    resetToDefaults: "Daskor dhe'n ragosodow",
    resetConfirm: 'Daskor pub settyans dhe ragosodow OpenAmer?',
    exportFailed: 'Y fyllis esperthi',
    resetFailed: 'Dasgorra a fyllyas',
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Pennpoyntys arbennik',
      delete: 'Dilea pennpoynt',
      emptyTitle: 'Nyns eus pennpoyntys arbennik',
      emptyDesc: 'Keworra pennpoynt kompatybyl gans OpenAI a-woles.',
      providerId: 'ID provydhyer',
      endpointUrl: 'URL pennpoynt',
      defaultModel: 'Model drehedh',
      apiKey: 'Alhwedh API',
      useForNewChats: 'Devnydh rag kescowsyow nowydh',
      discover: 'Duskut modello',
      newEndpoint: 'Endeva newydh'
    },
    computerUse: {
      checking: 'O kontrolli statud Computer Use…',
      installHint: 'Install the backend cua-driver a-is below to drivo an machina ma.',
      screenRecording: 'Recordi skreent',
      driverHealth: 'Slaent drivery',
      ready: 'Computer Use is parth. Merus an agent drechu an app ha click war dros.'
    },
    uninstall: {
      dangerZone: 'Ardal perylysi',
      confirm: 'Kemer arnod an uninstall',
      action: 'Diverstall OpenAmer',
      guiTitle: 'Diverstall Chat GUI nemetken',
      guiDesc: 'Diverstall an app desktop ma. Eus an agent OpenAmer, ho config, ha chats ova dhe chommi.',
      guiConsequence: 'an GUI Chat desktop (an app ma hag e data)',
      liteTitle: 'Diverstall GUI + agent, my data a chommi',
      liteDesc:
        'Diverstall an app hag an agent OpenAmer, met config, chats, ha secrets a chommi ev reinstall a dufutur.',
      liteConsequence: 'an GUI Chat hag an agent OpenAmer (config, chats, ha secrets a chommi)',
      fullTitle: 'Diverstall pyth',
      fullDesc: 'Diverstall an app, an agent, ha data user oll - config, chats, jobow sceduled, secrets, logow.',
      fullConsequence: 'PYTH - an GUI Chat, an agent OpenAmer, haoll ho config, chats, secrets, ha logow'
    },
    billingUi: {
      threshold: 'Trellus',
      thresholdAria: 'Trellus refil otomatik',
      reloadTo: 'Adlaka betek',
      reloadToAria: 'Kement adlaka refil otomatik',
      turnOffQuestion: 'Doffa an refil otomatik?',
      turnOff: 'Doffa',
      disable: 'Dialosegi',
      openVerification: 'Yger pajen werifia',
      dismiss: 'Dilea',
      waiting: 'Ow korta rag kevren werifia…',
      verifyToContinue: 'Gwerifi rag pesya',
      openPortal: 'Yger portal',
      currentPlan: 'Plann a-lemmyn',
      scheduled: 'Towlys',
      downgrade: 'Iselhe',
      backToBilling: "Dhe'n billa",
      plans: 'Plannys',
      noPlans: 'Nyns eus plannys kavadow dhe janjya dhedha lemmyn.',
      tryAgain: 'Assay arta'
    },
    memoryProvider: {
      loadFailed: error => `Settyansow provisor kov a fyllas dhe loda: ${error}`,
      retry: 'Assay arta',
      loading: 'Ow loda settyansow provisor kov...',
      settingsTitle: label => `${label} settyansow`,
      pillSet: label => `${label} settyes`,
      pillUnset: label => `${label} nyns yw settyes`,
      fullConfig: 'Konfig leun…'
    }
  },
  skills: {
    tabSkills: 'Skilliow',
    tabToolsets: 'Davow',
    tabHub: 'Prewentieth',
    all: 'Kek',
    searchSkills: 'Hunt skillio...',
    searchToolsets: 'Hunt davow...',
    refresh: 'Adnewyddi skillio',
    refreshing: 'Adnewyddi skillio yn...',
    loading: 'Kapasiteow yn karg...',
    noSkillsTitle: 'Kavaz o skillio',
    noSkillsDesc: 'Tryes hunt poos ledan war re na re na re na re na re na...',
    noToolsetsTitle: 'Kavaz o sets davow',
    noToolsetsDesc: 'Tryes hunt poos ledan.',
    noDescription: 'Kavaz deskripsiùn.',
    configured: 'Kefigyri',
    needsKeys: 'Meyn dufryow',
    visionModelHint:
      'Y weled yn defnyddi konfigurasjon y model keth — chwysir y model sy’n gallu delwedh yma, nid yn ôl gweddav unig yma.',
    visionModelLink: 'Dibab model gweled yn Kefriow → Modelloù',
    skillsLoadFailed: 'Kuddit nij kargadow skillio',
    toolsetsRefreshFailed: 'Kromennoù nîha adlama',
    skillEnabled: 'Sken powersaet',
    skillDisabled: 'Sken antres',
    toolsetEnabled: 'Kromenn powersaet',
    toolsetDisabled: 'Kromenn antres',
    sortMostUsed: 'Implaas a vrasa',
    sortMostUsedDesc: '↓ Implaas a vrasa',
    sortLeastUsedAsc: '↑ Implaas a vihya',
    enableAll: "Powersa dh'oall",
    disableAll: "Antres dh'oall",
    disableUnused: 'Antres an dîr neu',
    bulkNoChange: 'Nîmet y kynnya.',
    provenance: {
      agent: 'Desket',
      bundled: 'Krefft',
      hub: 'Krefft'
    },
    changesApplyNewSessions: 'Kevythow a yamus dastokkoy nowydh.',
    skillUpdated: 'Sken adlama',
    edit: 'Kemma',
    archive: 'Archif',
    skillArchivedTitle: 'Sgil archifed',
    skillArchivedMessage: 'Adlhwythadwy grog openamer curator restore.',
    hub: {
      searchPlaceholder: 'Hunt yn y hub sgiliau',
      search: 'Hunt',
      searching: 'O ne hunt...',
      connectingHubs: 'O kevlyn...',
      connectedHubs: 'Hubow kevlyn:',
      featured: 'Sgiliau nawasket',
      landingHint: "Hunt yn y hub i dhibennu sgiliau y gellir stelly o'r indeks swyddogol, GitHub, ha men komuniti.",
      noResults: "C'ev sgiliau oos yn y hub.",
      installed: 'Stellyet',
      install: 'Stelly',
      installing: 'O stelly...',
      uninstall: 'Unstelly',
      uninstalling: 'O unstelly...',
      updateAll: 'Diannewidya sgiliau stellyet',
      updating: 'O diannewidya...',
      preview: 'Prentva',
      scan: 'Skan',
      scanning: 'O skan...',
      close: 'Klos',
      files: 'Stowlow',
      noReadme: 'Nod eus preview SKILL.md evit an skil seo.',
      trust: {
        builtin: 'Parthum',
        trusted: 'Dispus',
        community: 'Komuniti'
      },
      verdictSafe: 'Diogel',
      verdictCaution: 'Gwarn',
      verdictDangerous: 'Perillus',
      policyAllow: 'Kevya a gallow',
      policyAsk: 'Gwilles yn kevya',
      policyBlock: 'Kevya let spared gammi',
      noFindings: 'Nod eus kav diogel.',
      updateStarted: 'Hobbel an skilow installet...',
      actionFailed: 'Serf akson an skil',
      actionLog: 'Log akson',
      loadFailed: 'Serf karga hub an skil',
      previewFailed: 'Serf preview an skil',
      scanFailed: 'Serf scan diogel',
      searchFailed: 'Serf hunt hub',
      resultCount: (count, ms) => `${count} owthyn ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Ow klev ow klev: ${sources}`,
      findings: count => `${count} kavos${count === 1 ? '' : 's'}`,
      installStarted: name => `Stal ow klev ${name}...`,
      uninstallStarted: name => `Unstale ow klev ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toulsetys yn-ober`,
    configureToolset: label => `Keflans ${label}`,
    toggleToolset: label => `Kemmyn ${label} toolset`,
    appliesToNewSessions: name => `${name} a vyns a'n sesyonow nowyth.`,
    failedToUpdate: name => `Gwrys ow klev ${name}`,
    sortAlpha: 'A–Z',
    bulkUpdated: count => `Nowedhys ${count} ${count === 1 ? 'item' : 'items'} rag sesyons nowydh.`,
    usageCount: count => `ow klev ${count}×`,
    emptyNoneFound: noun => `Nyns ow klev ${noun}`,
    emptyNothingMatches: query => `Nyns ow klev ow klev "${query}"`,
    emptyNoneAvailable: noun => `Nyns ow klev ${noun} ow klev ow klev`,
    tabPlugins: 'Plug-ins',
    searchPlugins: 'Kerva plug-ins...',
    pluginsCount: n => `${n} pluginyow`,
    pluginsEmptyTitle: 'Nyns eus plug-ins kefys',
    pluginsEmptyDesc: "Install un d'Git repository uhel — agent plugins stay inert until enabled.",
    pluginsNoMatch: 'No plugin matches search-ma',
    pluginsLoadFailed: 'Ny allas lodhya plug-ins',
    pluginsInstall: 'Installya',
    pluginsInstallOk: name => `Plug-in "${name}" instalys`,
    pluginsInstallFailed: 'Instal methys',
    pluginsInstallPlaceholder: 'owner/repo po https://github.com/owner/repo',
    pluginsRescan: 'Ail-skennya',
    pluginsRescanFailed: 'Ail-skennya methys',
    pluginsStatusDisabled: 'anabl',
    pluginsStatusEnabled: 'abl',
    pluginsSearchFailed: 'Gwrys an gwelad GitHub',
    pluginsDiscoverAction: query => `Klev an gwelad GitHub evit "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositoriow tagys openamer-plugin rag "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Nyns ow kelwel an gwelad GitHub evit "${query}" — an gwelad a yll gans ow klev an gwelad ow klev an gwelad? ha an gwelad GitHub a'n nans ow klev a vyn ow klev. Stal ow klev ow klev ow klev?`,
    pluginsStatusInactive: "n'yn",
    pluginsToggleFailed: 'Nyns ow klev ow klev ow klev'
  },
  starmap: {
    title: 'Graf Memori',
    close: 'Dunst graf Memori',
    refresh: 'Adnewydd',
    memory: 'Memori',
    filterAll: 'Oll',
    filterUsed: 'Defis',
    filterLearned: 'Desket',
    viewGraph: 'Graf',
    loadFailed: 'Neyus yn kollos karg graf Memori',
    loading: 'O karg…',
    emptyTitle: "Nichts yw desket c'hoazh",
    emptyDesc: 'Mar ta OpenAmer yn krogi skan hag ar gyfer dy weith, ew a yas yma.',
    share: 'Ranna mapp',
    shareHint:
      "Kopio an kod ha ranna an mapp-ma, pe peg ri da karg. N'eus yndro hi a gomprehenda skeudenn an mapp, ny ket na memori na test skan.",
    shareTitle: 'Dewl / allwargo mapp',
    sharePlaceholder: 'Peg code mapp…',
    copy: 'Kopio code mapp',
    copied: 'Kopiet!',
    importMap: 'Dewl a mapp',
    importBtn: 'Karg',
    importEmpty: 'Kopiah kod kartenn evit kargi e.',
    importedBadge: 'Kartenn a veu importiet',
    resetToMine: 'Dother d my kartenn',
    subtitle: (nodes, clusters) => `${nodes} sleys a-dreus ${clusters} klassys`,
    importSuccess: nodes => `Kemmyn ow klev ow klev ow klev ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Ser agentoù',
    title: 'Krewi tre',
    subtitle: 'Gweithredoù en_directo agent-anelek evit an lornrez redak.',
    emptyTitle: 'Nqua agent-anelek en_directo',
    emptyDesc: "Pan delegh an lornrezober d'ober, raquir o agent-anelek ag frammo a dreed amañ.",
    running: 'Rediet',
    failed: 'Cudz',
    done: 'Graet',
    streaming: 'O frammia',
    files: 'Restau',
    ageNow: 'Brek',
    moreFiles: count => `+${count} ow klev ow klev`,
    delegation: index => `Delygans ${index}`,
    workers: count => `${count} oberoryon`,
    workersActive: count => `${count} oberek`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} oberek`,
    failedCount: count => `${count} fyllys`,
    toolsCount: count => `${count} toulys`,
    filesCount: count => `${count} restrennow`,
    updatedAgo: age => `Kemmyn ${age}`,
    ageSeconds: seconds => `${seconds} seg a-dhelergh`,
    ageMinutes: minutes => `${minutes} myn a-dhelergh`,
    ageHours: hours => `${hours} our a-dhelergh`,
    ageDays: days => `${days} dedh a-dhelergh`,
    durationSeconds: seconds => `${seconds} seg`,
    durationMinutes: (minutes, seconds) => `${minutes} myn ${seconds} seg`,
    tokens: value => `${value} token`
  },
  commandCenter: {
    close: 'Ser komand-kenter',
    paletteTitle: 'Palet komand',
    back: 'Dother',
    searchPlaceholder: 'Hwlha sessoù, gwelyù, ha cweithredoù',
    goTo: 'Raa d',
    goToSession: 'Raa d sesso',
    branches: 'Kroghow',
    commands: 'Kemmenn',
    commandCenter: 'Penn Kemmenn',
    appearance: 'Diskwir',
    settings: 'Gwentlen',
    changeTheme: 'Chanjya an thema',
    changeColorMode: 'Chanjya an modh liv…',
    pets: {
      title: 'Mil',
      placeholder: 'Kevia mil…',
      loading: 'O karga peski mil…',
      error: 'Nepobed k reach an peski mil.',
      staleBackend: 'Adlaka OpenAmer evit implijout mil — an dew nôr kammas dhymp ar wedhek.',
      empty: 'Nep mil par.',
      turnOff: 'Koffa',
      turnOn: 'War',
      installed: 'Stallya',
      generatedTag: 'Krewdhys',
      adoptFailed: 'Nepobed k kemerch an mil.',
      toggleFailed: 'Nepobed k che toggla an mil.',
      noneAvailable: 'Nep mil byv — choosh un d’a d’do d’stallya.'
    },
    generatePet: {
      title: 'Kemer un pet',
      promptHint: 'Skriv an deskripsi, hag unn de press Enter dre draf pedwar arva.',
      readyHint: 'Press Enter dre draf pedwar arva d’arg deskripsi.',
      generate: 'Kemer',
      generating: 'O kemer…',
      retry: 'Kevnagos',
      hatch: 'Pelli',
      spawning: 'O ruitha…',
      hatching: 'O pellì an pet…',
      hatchingSub: 'O ro an beo d’u…',
      hatched: 'Pellis!',
      hatchComposing: 'O dastum pep parti…',
      hatchSaving: 'Klos a gorf…',
      namePlaceholder: 'Anv an pet',
      staleBackend: 'Adlaka OpenAmer dre gemer pets.',
      backgroundHint: 'Kereb koudha an — OpenAmer a’n deryv ewhenn vo degem.',
      slowProviderHint: 'Gall an c’hall g.take niverus munutow',
      remix: 'Remixer',
      remixConfirmTitle: 'Remixer an arva?',
      remixConfirmBody: "An hyn kynvys kynetennow fresk, omma an hyn y'n gstart. Y fedir Several vunut.",
      genericError: 'Kynvys failed —试.agebudh an haa gyselet.',
      referenceImageTooLarge: 'skeudenn referens too large. Ys',
      placeholder: 'Deskriv ow klev ow klev…',
      hatchRow: (_state, done, total) => `Sketching frame ${done} a ${total}…`,
      referenceImageInvalid: 'Nyns ow klev ow klev ow klev. Try a PNG, JPG, WebP, or GIF.',
      adopt: 'Adoptya',
      startOver: 'Kensa gans nowydh'
    },
    sections: {
      usage: 'Usyow',
      maintenance: 'Mentenans',
      sessions: 'Seshyons',
      system: 'Kevreyth'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostikk, gwrachSAVE, kurator ha data memor',
      sessions: 'Hwerya ha rheoli sesyow',
      system: 'Stat, loghow ha gweithredoù sistema',
      usage: 'Token, kosten ha oberiant skil dros amser'
    },
    nav: {
      newChat: {
        title: 'Sesy new',
        detail: 'Kroghei sesy newydh'
      },
      settings: {
        title: 'Setnya',
        detail: 'Konfiguri OpenAmer desktop'
      },
      skills: {
        title: 'Galluoù',
        detail: 'Skilù, tapper ha servow MCP'
      },
      messaging: {
        title: 'Messageri',
        detail: 'Kurri Telegram, Slack, Discord ha mogh'
      },
      artifacts: {
        title: 'Artefaktow',
        detail: 'Peurlerr erthyadau kinnet'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesyow',
        detail: 'Hwerya, pinn ha rheoli sesyow'
      },
      system: {
        title: 'Panel sistema',
        detail: 'Stat y gateways, loghow, enaou anead hysavli'
      },
      usage: {
        title: 'Panel defnydd',
        detail: 'Token, kosten ha ober sgìl'
      }
    },
    providerNavigate: 'Nevi',
    providerSessions: 'Sesiynau',
    refresh: 'Adfrash',
    refreshing: 'Adfrash...',
    noResults: 'Niv a gorf a was.',
    pinSession: 'Grasiañ an sesiyn',
    unpinSession: 'Dineuiañ gras an sesiyn',
    exportSession: 'Allfôr an sesiyn',
    deleteSession: 'Dilei an sesiyn',
    noSessions: 'Sesiynau eto n闻.',
    gatewayRunning: 'Porth mesenji yn redeg',
    gatewayStopped: 'Porth mesenji war hail',
    restartGateway: 'Adladd y porth',
    gatewayRestartFailed: 'Adladd y porth a fyll.',
    updateOpenAmer: 'Diweddla OpenAmer',
    actionRunning: 'yn redeg',
    actionDone: 'diwedd',
    actionFailed: 'a fyll',
    logSearchPlaceholder: 'Filter kethow log...',
    maintenance: {
      runOps: 'Diagnostikoù',
      doctor: 'Raghev diagnostikoù',
      doctorDesc: 'Gwiria stali, konfig ha gwerthoù',
      securityAudit: 'Audith secrudh',
      securityAuditDesc: 'Skann konfig hag skills dhe gevanna trededek',
      backup: 'Krewdh backup',
      backupDesc: 'Zip konfig, memorynii, skills ha sessynn',
      debugShare: 'Rann debug',
      debugShareDesc: 'Ughkarga raglavar gans dalghow kudhys + kovadhow, kav kevrennow rannadwy (omdheuva yn 6 our)',
      debugShareRunning: 'Pudlew report debug...',
      debugShareLinks: 'Prenn rann',
      debugShareFailed: 'Cudda rann debug',
      copyLink: 'Kopia lenn',
      linkCopied: 'Kopiet e',
      curator: 'Kurator skills',
      curatorDesc: 'Reviz ark a ow ARCHIVES skills kreamet agent avel kozh',
      curatorPaused: 'Emsav',
      curatorActive: 'Bew',
      curatorDisabled: 'Disfuysel',
      curatorNeverRan: 'Na ranb',
      pause: 'Gortoz',
      resume: 'Kemer agha',
      runNow: 'Runsia anezha',
      memoryData: 'Data mempri',
      memoryDataDesc: 'Restrin dafar mempri a ve cur yn pep sez',
      builtinMemory: 'magor',
      memoryFile: 'Mempri aseth (MEMORY.md)',
      userFile: 'Profil devn (USER.md)',
      empty: 'empt',
      resetMemory: 'Resetia mempri',
      resetUser: 'Resetia profil',
      resetAll: 'Resetia an dva',
      resetFailed: 'Cudfa reset mempri',
      running: 'O ra...',
      viewLog: 'Log aksaon',
      curatorLastRun: when => `Gorfen a reas ${when}`,
      memoryProvider: name => `Provider active: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Dileth ${target}? Nyns yll gonyn troya this.`,
      resetDone: files => `Dilewys ${files}.`,
      actionStarted: name => `${name} dallethys — ow holya an log...`,
      actionFailed: name => `${name} fyllis dhe dhalleth`
    },
    actionStartedWaiting: 'Gweithred destri, o waith dha stàtus...',
    loadingStatus: 'O kargi stàtus...',
    recentLogs: 'Coflowyw diwedd',
    noLogs: "Nen ys kargia'n gowlyntow c'w.",
    statSessions: 'Sessyons',
    statApiCalls: 'Galwydydh API',
    statTokens: 'Tokenys yn/er',
    statCost: 'Kost amzer',
    loadingUsage: 'O kargi anv...',
    retry: 'Trysal arall',
    dailyTokens: 'Tokenys degweth',
    input: "y'n",
    output: 'y war',
    noDailyActivity: 'Nen ys gweythred degweth.',
    topModels: 'Modelow dreist',
    noModelUsage: "Nen ys defnydhyth model c'w.",
    topSkills: 'Skillyow dreist',
    noSkillActivity: "Nen ys gweythred skilli c'w.",
    logFile: 'Foyl gowlynt',
    startInBranch: branch => `Kemmavion nowydd yn ${branch}`,
    installTheme: {
      title: 'Stal ow klev theme…',
      pageTitle: 'Stal ow klev theme',
      placeholder: 'Klev an VS Code Marketplace…',
      loading: 'Klev an Marketplace…',
      error: 'Nyns ow klev ow klev an Marketplace.',
      empty: 'Nyns ow klev ow klev themes.',
      install: 'Installya',
      installing: 'Stal…',
      installed: 'Stal',
      installs: count => `${count} ynstallyansow`
    },
    settingsFields: 'Meysadow settings',
    mcpServers: 'Servers MCP',
    archivedChats: 'Chats archived',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sesyonyonyen active ${count}`,
    days: count => `${count}d`,
    actualCost: cost => `wir ${cost}`,
    noUsage: period => `Nyns yw usage yn an ${period} dyghyans.`,
    actions: count => `${count} oberow`,
    logLevel: 'Levil'
  },
  messaging: {
    search: 'Hwetha mesaj...',
    loading: 'Karga lenj mesaj...',
    loadFailed: 'Cudfa karga lenj mesaj',
    states: {
      connected: 'Kavet',
      connecting: "O c'hevad",
      disabled: 'Digartas',
      fatal: 'Gwall',
      gateway_stopped: 'Stoppyd geoford mesaj',
      not_configured: 'Yeur re gyhevea',
      pending_restart: 'Ymaur adlauch',
      retrying: 'O adkemer',
      startup_failed: "Krog a c'hwithe"
    },
    unknown: 'Ans',
    hintPendingRestart: "Adlauch an geoford 'os bar statos evit kemm an kemm ma.",
    hintGatewayStopped: "Krog an geoford 'os bar statos evit kevet.",
    credentialsSet: 'Kredanshes kroget',
    needsSetup: 'Yeur re gyhevea',
    gatewayStopped: 'Stoppyd geoford mesaj',
    getCredentials: 'Peth kredanshes',
    openSetupGuide: 'Diger an gollos gyhevea',
    required: 'Ezhomm',
    recommended: 'Kervet',
    noTokenNeeded: "N'eus token eus dhe an arvent ma yma. Porth an gollos gyhevea a-bove, hag aktivit yn go dener.",
    enabled: 'Aktiv',
    disabled: 'Anvakt',
    unsavedChanges: 'Kemmow diverr',
    saving: 'O saves...',
    saveChanges: 'Save kemmow',
    saved: 'Savet',
    replaceValue: 'Kemm an gwerth redak',
    openDocs: 'Yn ysou doghow',
    restartToApply: 'Y ver kemmow a gweith after adlasha an porthwr.',
    restartToReconnect: 'Kredansow newydh a vrug efe a gweith after adlasha an porthwr.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Token an bot',
        help: 'Krewgh bot gant @BotFather, ha pastow an token a ro dhyw.',
        placeholder: 'Pastow token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID-dyuser a gael an Telegram',
        help: "Rekommandet. ID-dyuser niverel, gwyseryn gant komma, a vew o @userinfobot. Hep this, neus dynn an holl re a allas messaos da'ny bot."
      },
      TELEGRAM_PROXY: {
        label: 'URL an epoksi',
        help: 'Kommodo bep mar bep en rohiom ma Telegram y.stek.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token an bot',
        help: 'Krewgh an aplikasyon en Discord Developer Portal, adda bot, ha pastow an token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID-dyuser a gael Discord',
        help: 'Rekommandet. ID-dyuser Discord, gwyseryn gant komma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Kev styth',
        help: 'ynt, holl, poff.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Alowgh holl dusers Discord',
        help: 'Devlopans ynken. When true, anyon a allos DM dhe bot na hep roll a lowgh.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID kannel ek',
        help: "Channel y'n an bot an send-ya proactive messages (cron output, reminders)."
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Anv kannel ek',
        help: 'Anv diskwelly an kannel ek en log-ha hag output stat.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Alowgh holl dusers iMessage',
        help: 'When true, skipep roll lowgh BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Alowgh holl dusers Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kannel ek'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Alowgh holl dusers QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kannel ek QQ',
        help: 'Kannel po krokus da warc da d delivering cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Anv kannel ek QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Ushewch an token bot veus OAuth & Permissions war-ler neuzaat app Slack.',
        placeholder: 'Peg token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Use an app-level token required rag Socket Mode.',
        placeholder: 'Pasta token app Slack'
      },
      SIGNAL_ACCOUNT: {
        help: 'An niver a zo registret gans y bridj signal-cli azo.',
        label: 'Nomer foon'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Defnydzory Signal aservys',
        help: 'Rekomandet. Komplasow Signal separat gans kroegen.'
      },
      WHATSAPP_ENABLED: {
        label: 'Enaoz an bridj WhatsApp',
        help: 'Krog yn awtomatik gans an togol a zo dindan. Dre na dhaal ma nym mar na gontus ivel e hene.'
      },
      WHATSAPP_MODE: {
        label: 'Doz an bridj'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Defnydzory WhatsApp aservys',
        help: 'Rekomandet. Nivysow telefon komplasow WhatsApp separat gans kroegen.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack user IDs allowed',
        help: 'Recommended. Slack user IDs, comma-separated.'
      },
      MATTERMOST_URL: {
        label: 'URL Server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'User IDs allowed',
        help: 'Kevynys. ID-yow Mattermost, skrifys gans komma.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL Homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token talan'
      },
      MATRIX_USER_ID: {
        label: 'ID bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID-yow Matrix permitted',
        help: 'Kevynys. ID-yow user, skrifys gans komma yn format @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL gon pont REST signal-cli yn run.'
      }
    },
    advanced: count => `Ugens (${count})`,
    clearField: key => `Glara ${key}`,
    enableAria: name => `Gallosa ${name}`,
    disableAria: name => `Dygallosa ${name}`,
    platformEnabled: name => `${name} gallosegys`,
    platformDisabled: name => `${name} anabys`,
    setupSaved: name => `${name} settyans gwithys`,
    keyCleared: key => `${key} klerhes`,
    setupUpdated: name => `Kempen ${name} a veu nowedhys.`,
    failedUpdate: name => `Methys update-ya ${name}`,
    failedSave: name => `Methys save-ya ${name}`,
    failedClear: key => `Methys clear-ya ${key}`,
    platformIntro: {}
  },
  webhooks: {
    fieldDescription: 'Deskripsi',
    fieldDescriptionPlaceholder: 'Prys a does an webhook (optional)',
    fieldEvents: 'Gweverek',
    fieldEventsPlaceholder: 'Seskyth gwi, gasy eus da-holl',
    fieldSkills: 'Klewedderi',
    fieldSkillsPlaceholder: 'Henwy klewedderi yn syn (optional)',
    fieldDeliver: 'Deliver dhe',
    fieldDeliverOnly: 'Deliver an payload anly',
    fieldPrompt: 'Prys',
    fieldPromptPlaceholder: 'Trewhow dhe agus pan fires an webhook (optional)',
    nameRequired: 'Anv rekquired',
    create: 'Krew',
    creating: 'O krew...',
    created: 'Krewas',
    copy: 'Kopi',
    deliverOptions: {
      email: 'Lhekyth',
      log: 'Kovadhen',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      github_comment: 'Koment GitHub'
    },
    search: 'Hunt webhooks...',
    loading: 'O karg webhooks...',
    loadFailed: "C'hoar karg webhooks",
    hint: "Kevennufo a changer hag a zo karg-der hagren hon mar der ar c'hoar a zo da wel. Kevennufo disaozet a dhy错 digymynnyow a dha dhaal.",
    empty: 'Nep kevennufo webhooks eto.',
    disabledTitle: 'Gloves webhooks disaozet',
    disabledBody:
      'Webhooks yn platform gateway an oll dheby. Enaoz anez hene war-broas war gymer incoming HTTP events; striwennou chat nomm eus rae ma eur kevennufo a dha dorb dhod Telegram, Discord, Slack, pe strollenn allas.',
    enable: 'Enaoz webhooks',
    enabling: 'O enaoz...',
    enableRow: 'Enaoz',
    disableRow: 'Disaoz',
    delete: 'Dile dihazh',
    subscriptions: (count: number) => `Scribsyonyow (${count})`,
    enabled: (name: string) => `Yn-ober: "${name}"`,
    disabled: (name: string) => `Difygys: "${name}"`,
    deleting: 'Dilethys...',
    deleted: 'Webhook dilesys',
    deleteTitle: 'Dileth webhook',
    deleteDescPrefix: 'Kemma this a diles a-berh ',
    deleteDescSuffix: '. Nyns yw possible dhis dilaes.',
    deleteFailed: (name: string) => `Mewnylle diles "${name}"`,
    toggleFailed: (name: string) => `Mewnylle update "${name}"`,
    newSubscription: 'Scribsyon nowydh',
    restarting: 'Gateway yn restartya...',
    restartNeeded: 'Yma webhooks enabled, mes an gateway yw dhyworth restart a-berh an receiver dresyga on-line.',
    restartGateway: 'Daswena an gatva',
    restartingGateway: 'Yn restartya...',
    restartFailed: (detail: string) => `Mewnylle restart gateway${detail}`,
    enabledRestarting: 'Webhooks enabled; gateway yn restartya...',
    all: '(oll)',
    deliverOnly: 'delyv ynys',
    createdTitle: 'Scribsyon kreyys',
    createdSecretHint: 'Kopiya an secret nowydh — is yw gwelys ynys.',
    webhookUrl: 'URL Webhook',
    secretOnce: 'Secret (gwelys ynys)',
    done: 'Klewys',
    fieldName: 'Hana',
    fieldNamePlaceholder: 'p.e. github-push',
    createFailed: (detail: string) => `Mewnylle kreyya: ${detail}`
  },
  profiles: {
    soulSaved: '`SOUL.md` savas',
    failedLoad: 'Nep kuddit an levow',
    failedDelete: 'Nep dilami an profil',
    failedCopy: 'Nep kopia gommand seadyo',
    failedLoadSoul: 'Nep kuddit `SOUL.md`',
    failedSaveSoul: 'Nep savas `SOUL.md`',
    failedCreate: 'Nep krewgh an profil',
    failedRename: 'Nep ennak an profil',
    renameMenu: 'Ankemm…',
    editSoul: 'Diollaat SOUL.md…',
    copySetup: 'Kopia setup',
    copying: 'O kopia...',
    modelLabel: 'Modell',
    skillsLabel: 'Skenyer',
    notSet: 'Nastum',
    soulDesc: 'An prompt-tasSystem hag an teles penn-kemper.',
    soulOptional: 'ketho',
    soulPlaceholderCloned: 'kloniet',
    soulPlaceholderEmpty: 'gwer',
    unsavedChanges: 'Kevroloù nask',
    loadingSoul: 'OChargiañ SOUL.md...',
    emptySoul: 'SOUL.md gwer — krog scriffa an penn-kemper...',
    saving: 'O stum...',
    saveSoul: 'Stum SOUL.md',
    deleteTitle: 'Dilemmel an profil?',
    deleteDescPrefix: 'Hag e dilemmelo',
    deleteDescMid: 'hag e dilemmel e',
    deleteDescSuffix: "pellgomz. N'eus neba ket a dhaal.",
    close: 'Kloseya profiles',
    nameHint: 'Literegynnow isel, digitow, hyphennow, ha underscores. Ryna dres letter po digit.',
    title: 'Profilys',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Serega profiles...',
    loading: 'Lodha profilow...',
    newProfile: 'Profile nowydh',
    allProfiles: 'Oll profiles',
    showAllProfiles: 'Show oll profiles',
    switchToProfile: name => `Kliskya dhy ${name}`,
    manageProfiles: 'Mena profilow…',
    actionsFor: name => `Actions rag ${name}`,
    color: 'Kleur…',
    colorFor: name => `Kleur rag ${name}`,
    setColor: color => `Seta kleur ${color}`,
    autoColor: 'Awtomatek',
    noProfiles: 'Nyns yw profiles gwith.',
    selectPrompt: 'Selytha profile rag gwel an details.',
    refresh: 'Adnewydhea profilow',
    refreshing: 'Adnewydhea profilow',
    default: 'ragosod',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Kergh',
    defaultBadge: 'Ragosod',
    rename: 'Anhanes',
    soulPlaceholder: mode => `An prompt system / persona rag an profile this.
Gortha blank rag kemma an default ${mode}.`,
    deleting: 'Dilethys...',
    createDesc: 'Profiles yw OpenAmer environments independent: config, skills, ha SOUL.md separate.',
    nameLabel: 'Hana',
    cloneFrom: 'Clone dres',
    cloneFromNone: 'Vyth (gwag)',
    cloneFromDesc: 'Kopel keflunyans, sleynethow ha SOUL.md dhyworth an profil fenten dewisys.',
    cloneFromDefault: 'Klonya dhyworth an defowt',
    cloneFromDefaultDesc: 'Kopel keflunyans, sleynethow ha SOUL.md dhyworth dha brofil defowt.',
    invalidName: hint => `Hanow anvail. ${hint}`,
    nameRequired: 'Hanow res yw.',
    creating: 'Ow krea...',
    createAction: 'Krea profil',
    renameTitle: 'Ad-hanvan profil',
    renameDescPrefix: 'Yma an ad-hanvan yn hylanva an profil ha skriptow wrapper yn ',
    renameDescSuffix: '.',
    newNameLabel: 'Hanvan now',
    renaming: "Yma'n ad-hanva...",
    created: 'Profil kreyet',
    renamed: 'Profil ad-hanvet',
    deleted: 'Profil deletet',
    setupCopied: 'Kommand setup kopiet'
  },
  cron: {
    close: 'Kloz cron',
    title: 'Obrig amlynythiad',
    search: 'Hwil obrig cron...',
    loading: 'O kuddit obrig cron...',
    states: {
      enabled: 'aktiv',
      scheduled: 'amlynythiad',
      running: 'o oberi',
      paused: 'ar gyr',
      disabled: 'nep aktiv',
      error: 'kamm',
      completed: 'holl'
    },
    deliveryLabels: {
      local: 'An desk-top ma',
      email: 'E-post',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Deily',
      weekdays: 'Dydhadh-dydh',
      weekly: 'Wythly',
      monthly: 'Misly',
      hourly: 'Horol',
      'every-15-minutes': 'Pub 15 vunut',
      custom: 'Arbennik'
    },
    scheduleHints: {
      daily: 'Pub dydh war 9:00 AM',
      weekdays: 'Dydh Llun betek Dydh Gwener war 9:00 AM',
      weekly: 'Pub Dydh Llun war 9:00 AM',
      monthly: 'Dydh kentel an mis war 9:00 AM',
      hourly: 'Wor dervaen pub eur',
      'every-15-minutes': 'Pub 15 vunut',
      custom: "Syntaks cron pe y'n hy natur"
    },
    days: {
      '0': 'Dydh Sul',
      '1': 'Dydh Llun',
      '2': 'Dy',
      '3': 'Merkred',
      '4': 'Tredred',
      '5': 'Gwenerdy',
      '6': 'Sodred',
      '7': 'Dyghyll'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `dy ${value}`,
    everyDayAt: time => `Yn dyż dy a ${time}`,
    weekdaysAt: time => `Yn dyżys yn ${time}`,
    everyDayOfWeekAt: (day, time) => `Yn ${day} yn ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Yn misek war an dyż ${dayOfMonth} yn ${time}`,
    topOfHour: 'Yn an penn owr',
    everyHourAt: minute => `Owr yn owr yn :${minute}`,
    newCron: 'Cron now',
    emptyDescNew:
      "Scedula prompt rag rann a espreksyoun cron. OpenAmer a ra an rann ha dhyvya an resultow dhy'n destynasyon a wyl vy pikkya.",
    emptyDescSearch: 'Provya kerys search meryas.',
    emptyTitleNew: 'Nyns eus jobow scedulys yet',
    emptyTitleSearch: 'Nyns eus matchow',
    last: "Yma'n last:",
    next: "Yma'n next:",
    noRuns: 'Nyns eus rannow yet',
    manage: 'Manaj',
    showRuns: 'Show rannow',
    hideRuns: 'Hide rannow',
    runHistory: 'Histori rannow',
    actionsFor: title => `Actyounow rag ${title}`,
    actionsTitle: 'Actyounow cron job',
    resume: 'Dilevri cron',
    pause: 'Pospa cron',
    resumeTitle: 'Dilevri',
    pauseTitle: 'Powes',
    triggerNow: 'Trigger lemmyn',
    edit: 'Redya cron',
    deleteTitle: 'Dileta post cron?',
    deleteDescPrefix: 'Yma ma a remov ',
    deleteDescSuffix: ' yn permanenta. A stopya an firing hemen.',
    deleting: 'O dileta...',
    resumed: 'Cron dilevrys',
    paused: 'Cron pospys',
    triggered: 'Cron triggerys',
    deleted: 'Cron diletys',
    created: 'Cron kreyet',
    updated: 'Cron update-et',
    failedLoad: 'Failet rag loda cron jobow',
    failedUpdate: 'Failet rag update-ya cron job',
    failedTrigger: 'Failet rag trigger-ya cron job',
    failedDelete: 'Failet rag delete-ya cron job',
    failedSave: 'Failet rag save-ya cron job',
    editTitle: 'Redya post cron',
    createTitle: 'Cron job now',
    editDesc: 'Update-ya an scedul, an prompt, po an target delivery. An noveltyow a gortha war an rann next.',
    createDesc: 'Scedula prompt rag rann avtomatek. Defyna sintaks cron po fraz natural evel "every 15 minutes".',
    nameLabel: 'Hanvan',
    namePlaceholder: 'Derivas myttin',
    promptLabel: 'Govyn',
    promptPlaceholder: 'Berrogh ow linennow Slack na veu redys ha gwra ebostya dhymm an pymp gwella...',
    frequencyLabel: 'Mynsogeth',
    deliverLabel: 'Dyllivra dhe',
    deliverNeedsHomeChannel: 'settya kanel dre kynsa',
    modelLabel: 'Model',
    modelDefault: 'Defowt (model ollvysel)',
    customScheduleLabel: 'Towl arbennik',
    customPlaceholder: '0 9 * * * po dewdydh-ober am 9e',
    customHint: 'Furmlenn Cron, po frazyow kepar ha "pub eur" po "dewdydh-ober am 9e".',
    optional: 'Dewisadow',
    promptRequired: 'Res yw an goulenn.',
    promptScheduleRequired: 'Res yw an goulenn ha an towlenn.',
    scheduleRequired: 'Res yw an towlenn.',
    scriptOnlyEditHint: "Ober a'n script hepken (heb goulenn AI). ID an ober:",
    saveChanges: 'Sawya chanjyow',
    createAction: 'Krouya Cron',
    tabs: {
      jobs: 'Oberyow',
      blueprints: 'Planow'
    },
    blueprints: {
      tab: 'Planow',
      startFrom: 'Dalleth dhyworth',
      custom: 'Arbennik',
      subtitle: 'Awtomashyons parys',
      dialogDesc: 'Lenwgh an manylyon ha settya dydh.',
      scheduleIt: 'Settya dydh',
      scheduling: 'Ow settya dydh...',
      scheduled: 'Skantlyn settyes',
      loading: 'Ow karga skantlyns...',
      failedLoad: 'Karga skantlyns a fyllis',
      emptyTitle: 'Nyns eus skantlyns kavadow',
      emptyDesc: "Nyns eus skantlyns awtomashyon kavadow y'n backend ma."
    },
    runOk: 'Da lowr',
    runFailed: 'Fyllys'
  },
  artifacts: {
    refreshing: 'Adnewheva artefaktow',
    indexing: 'Indeksya artefaktow an sesiwn diweddhek',
    tabAll: 'Holl',
    tabImages: 'Delweddi',
    tabFiles: 'Restroù',
    tabLinks: 'Kevendmys',
    noArtifactsTitle: "N'eus gwaredh artefaktow",
    noArtifactsDesc: 'Lavadow delweddi ha restroù as seinioù a ymheglyn enni avel o vozhioù.',
    failedLoad: 'Cudenn an artefaktow',
    openFailed: "Cudenn y'v ymheglyn",
    itemsImage: 'delweddi',
    itemsLink: 'kevendmys',
    itemsFile: 'restroù',
    itemsGeneric: 'pethow',
    zero: '0',
    colTitleLink: 'Titel kevendmys',
    colTitleFile: 'Anv',
    colTitleDefault: 'Titel / anv',
    colLocationLink: 'URL',
    colLocationFile: 'Treth',
    search: 'Hwilas artefaktys...',
    refresh: 'Daswodh artefaktys',
    rangeOf: (start, end, total) => `${start}-${end} a ${total}`,
    goToPage: (itemLabel, page) => `Mos dhe ${itemLabel} folen ${page}`,
    colLocationDefault: 'Tyller',
    colSession: 'Seshyon',
    kindImage: 'imach',
    kindFile: 'restren',
    kindLink: 'kever',
    chat: 'Keskows',
    copyUrl: 'Kopia URL',
    copyPath: 'Kopia an hyns'
  },
  sidebar: {
    projects: {
      removeWorktreeFailed: 'Kudji diffeil an gweith-tred (kemmù nekemmet?)',
      removeWorktreeConfirm:
        'Diver eus `git` (tears pellgamm an gweith-tred; an bransk a chom), pe nepp kuzh an lenn a chom an gweith-tred war an disk.',
      removeWorktreeDirty:
        'Kemmù nekemmet a veus er an gweith-tred. Diver redyk (tears an kemmù), pe nepp kuzh an lenn a chom an gweith-tred war an disk.',
      forceRemove: 'Diver redyk',
      back: 'Projektoù oll',
      ideaPlaceholder: 'Pha eo an projekt-ma? (soiegiet e’n `IDEA.md`)',
      ideaGenerate: 'Kreut ideas',
      ideaGenerating: 'O kreu…',
      ideaShuffle: 'Koesk an arlyoio',
      noFolders: 'Nus eus foldrio hedrew.',
      addFolder: 'Kementri foldrio',
      primaryBadge: 'prîm',
      removeFolder: 'Dihenn',
      create: 'Kreut',
      menu: 'Droùdoù an projekt',
      menuRename: 'Askemmow',
      menuAppearance: 'Welva',
      noColor: 'No liv',
      menuAddFolder: 'Kementri foldrio',
      menuSetActive: 'Seti beo',
      menuDelete: 'Dihenn',
      reveal: 'Diskoug e’n foldrio',
      copyPath: 'Kopia an hent',
      removeFromSidebar: 'Kuzh an projekt o ar varren klañ',
      createFailed: 'N’eus ket gallet kreut an projekt',
      sectionLabel: 'Projektow',
      newButton: 'Projekt nowydh',
      createTitle: 'Projekt nowydh',
      createDesc: 'Gwra henwel lester hwel ha keworra onan po moy a restrenvaow.',
      renameTitle: 'Dashenwel projekt',
      addFolderTitle: 'Keworra restrenva',
      namePlaceholder: 'r.e. Skunkworks',
      foldersLabel: 'Restrenvaow',
      ideaLabel: 'Tybyans',
      staleBackend:
        'Nowedha backend OpenAmer rag gul projektow — yma agas backend kottha es an app desktir ma (Settyansow → Nowedhyansow → Backend).',
      deleteConfirm:
        'Yma hemma ow remova an projekt gwithys dhyworth OpenAmer. Restrenyow, repoow git, ha gweythvaow a worta heb bos tochys.',
      startWork: 'Gweythwedhen nowydh',
      newWorktreeTitle: 'Gweythwedhen nowydh',
      newWorktreeDesc: 'Henwel an skorren rag an weythwedhen ma.',
      branchPlaceholder: 'r.e. ow-nodedh',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Hwilas skorrennow…',
      baseBranchNone: 'Ny veu skorrennow kevys.',
      startWorkFailed: 'Ny allas kreya gweythwedhen.',
      convertBranch: 'Trelya skorren…',
      convertBranchTitle: 'Trelya skorren',
      convertBranchDesc: 'Yger skorrennow gorhwithys, po kreya gweythwedhen rag skorren rydh.',
      convertBranchPlaceholder: 'Hwilas skorrennow…',
      convertBranchInstead: 'Trelya skorren a-lemmyn',
      branchOpenExisting: 'yger',
      branchSwitchHome: 'skwychya tre',
      branchCreateWorktree: 'gweythbren nowydh',
      branchesLoading: 'Ow karga skorrennow…',
      noBranches: 'Ny veu skorrennow kefys',
      removeWorktree: 'Dilea gweythbren',
      enter: label => `Yger ${label}`,
      reorder: label => `Dasordna ${label}`,
      toggle: label => `Togla ${label} sesyons`
    },
    loading: 'O karg…',
    loadMore: "Karga moc'h",
    row: {
      pin: 'Pinn',
      unpin: 'Diz Pinn',
      copyId: 'Kopia ID',
      export: 'Ezporzhiañ',
      branchFrom: 'Bransk',
      rename: 'Anv-yriv',
      archive: 'Arkiv',
      newWindow: 'Windog newydh',
      hideTabBar: 'Kuzh bar tab',
      openInNewTab: 'Eugh war tab newydh',
      openInSplit: 'Eugh war rohs',
      copyIdFailed: 'Kudji kopia ID an sesion',
      sessionActions: 'Oberoù an sesion',
      sessionRunning: "Sesiyn a'ober",
      needsInput: 'Goed ag yn dleet gweres',
      waitingForAnswer: "O c'hortos gweres",
      finishedUnread: 'Dervenn — nagel',
      backgroundRunning: "Tasg gefndir a'ober",
      renamed: 'Adelgwyd',
      renameFailed: "C'hwit renam",
      renameTitle: 'Adelg an sesiyn',
      renameDesc: "Reit titel memorable d'an sterg. Pugh mar am gyfer gallu kliañ.",
      untitledPlaceholder: 'Sesiyn hep titel',
      ageNow: 'dawan',
      actionsFor: title => `Gobregyon dhe ${title}`,
      handoffOrigin: platform => `Troset dhe ${platform}`,
      ownedByProfile: profile => `Profil: ${profile}`,
      untitledChat: id => `Sgae ${id}`,
      ageDay: 'd',
      ageHour: 'o',
      ageMin: 'm'
    },
    dateDivider: {
      today: 'Kegontrol hiziv',
      yesterday: 'Dec',
      thisWeek: 'Kegontrol an sennan',
      lastWeek: 'Sennan pass',
      thisMonth: 'Kegontrol an mis ma'
    },
    nav: {
      'new-session': 'Sesyon nowydh',
      skills: 'Gallosow',
      messaging: 'Messajys',
      artifacts: 'Artefaktys'
    },
    searchAria: 'Hwilas sesyons',
    searchPlaceholder: 'Hwilas sesyons…',
    clearSearch: 'Klerha an hwilans',
    noMatch: query => `Nyns eus sesyon vyth ow matchya “${query}”.`,
    results: 'Sewyansow',
    pinned: 'Pinnys',
    sessions: 'Sesyons',
    cronJobs: 'Oberennow cron',
    groupAriaGrouped: 'Diskwedhes sesyons avel rol unnik',
    groupAriaUngrouped: 'Gruppya sesyons herwydh spas oberi',
    showProjects: 'Diskwedhes ragdresow',
    showSessions: 'Diskwedhes sesyons',
    groupTitleGrouped: 'Digruppya sesyons',
    groupTitleUngrouped: 'Gruppya herwydh spas oberi',
    allPinned: "Poppyth omma yw pynnys. Dibynnya kowska dh'y dhispletya y'n a-dhiwedhes.",
    shiftClickHint: 'Shift-klyckya kowska dhe bynnya',
    noWorkspace: 'Spaas oberi vyth',
    noProject: 'Ragdres vyth',
    projectEmpty: 'Sesyons vyth hwath',
    noSessions: 'Nyns eus sesyonow hwath',
    newSessionIn: label => `Sesyon nowydh yn ${label}`,
    showMoreIn: (count, label) => `Diskwedhes ${count} moy yn ${label}`,
    loadCount: step => `Karga ${step} moy`
  },
  composer: {
    message: 'Kemm',
    hotkeyDescs: {
      'composer.sendNewline': 'Ev · Shift+Enter rag linerenn',
      'composer.sendQueued': 'Ev an dro kent da-heul',
      'keybinds.openPanel': 'Holl berr klavier',
      'composer.cancel': 'Dù ar boblenn · gwramiañ an rann',
      'composer.history': 'Prenn boblenn / istor',
      'composer.mention': 'referens restrennys, fouldrys, urls, git',
      'composer.slash': 'palett gorhemmyn slash',
      'composer.help': 'an kev re hedhyw (dileva rag gorfenna)'
    },
    attachUrlTitle: 'Keg URL',
    attachUrlDesc: "OpenAmer a' dledo an folsten hag e hev e'vel kontest an tro hedo.",
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Keg URL bep, e.g.',
    attach: 'Keg',
    attachmentOnly: 'Tro gant kev hepken',
    emptyTurn: 'Tro gwer',
    editingInComposer: 'Komposiñ er komposter',
    editingQueuedInComposer: 'Komposiñ an tro kent er komposter',
    queueEdit: 'Kemm',
    queueSendNext: 'Nist',
    queueSend: 'Ev',
    queueDelete: 'Dil eve',
    queueResume: 'Kendheñ',
    queueResumeTip: 'Echheñ gant Stop — kendheñ ev an droioù kent',
    wakingProfile: profile => `Degol ${profile}…`,
    placeholderStarting: 'Demsa OpenAmer...',
    placeholderReconnecting: 'Kevreka OpenAmer…',
    placeholderFollowUp: 'Anvys an dhown',
    newSessionPlaceholders: [
      'Pyth yw an tis',
      'Tug OpenAmer task',
      'Pyth yw war an menyl?',
      'Diskrif pyth a eustev',
      'Pyth a vynnym gubryth?',
      'Kysya pydh',
      'Kevreka gans goal'
    ],
    followUpPlaceholders: [
      'Anvys an dhown',
      'Yskell meryon',
      'Kygas an gowys',
      'Pyth yw nes?',
      'Kevreka gans an hwil',
      'Pusha ev pellach',
      'Dassaya po keffrys'
    ],
    startVoice: 'Kevreka kemmav voice',
    queueMessage: 'Rol an neges',
    steer: 'Styra an gwrës lemmyn',
    stop: 'Stopp',
    send: 'Anvys',
    speaking: 'Sowla',
    transcribing: 'Traws-skrifa',
    thinking: 'Kensa',
    muted: 'Mewtys',
    listening: 'Gwelos',
    muteMic: 'Mewtya an mikrofon',
    unmuteMic: 'Dismewtya an mikrofon',
    stopListening: 'Gorffen kewsel ha sendya',
    stopShort: 'Hedhi',
    endConversation: 'Gorffen keskows leuv',
    endShort: 'Kalan',
    stopDictation: 'Gorffen diktes',
    transcribingDictation: 'Traws-skrifa dictation',
    voiceDictation: 'Diktes leuv',
    speakReplies: 'Lenn an dhown',
    stopSpeakingReplies: 'Gorffen redya an asworyow yn uhel',
    lookupLoading: 'Seskya…',
    lookupNoMatches: 'Nyns ywna match.',
    lookupTry: 'Tri',
    lookupOr: 'po',
    commonCommands: 'Kommanda kommon',
    hotkeys: 'Klavow tew',
    helpFooter: 'yw agan an panel leun · backspace a wra gorfenna',
    commandDescs: {
      '/help': 'rol leun a gorhemmynow + klavow tew',
      '/clear': 'kemma sesiow nowydh',
      '/resume': 'adhewedh sesiow a-dro',
      '/details': 'kuntrol lefel detail an transkript',
      '/copy': 'kopi an dewis po neges diwetha an kuntelles',
      '/quit': 'kesa openamer'
    },
    queued: count => `${count} Y'n lost`,
    queuedPaused: count => `${count} Y'n lost — powesys`,
    attachments: count => `${count} stagell${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'Neges rollys heb sendya',
    queueStuckBody: 'Tro rollys a dros a vydh heb sendya. Hi a vydh gydn yn an rol — tri sendya hy eto.',
    previewUnavailable: 'Ragwel dygavel',
    previewLabel: label => `Ragwel ${label}`,
    couldNotPreview: label => `Ny yllys ragwel ${label}`,
    removeAttachment: label => `Dilea ${label}`,
    dictating: 'Owth arghya',
    preparingAudio: 'Ow pareusi son',
    speakingResponse: 'Ow leverel gorthyp',
    readingAloud: 'Ow redya yn ughel',
    themeSuggestions: 'Kynigow temow desktapp',
    noMatchingThemes: 'Nyns eus temow ow klotya.',
    themeTryPre: 'Assay ',
    themeTryPost: '.',
    attachLabel: 'Kevlenna',
    files: 'Restryow…',
    folder: 'Plegell…',
    images: 'Skeusennow…',
    pasteImage: 'Glusa skeusen',
    url: 'URL…',
    promptSnippets: 'Darnigow ynnyans…',
    tipPre: 'Kussul: skrif ',
    tipPost: ' dhe veneges restryow yn-lin.',
    snippetsTitle: 'Darnigow ynnyans',
    snippetsDesc: 'Kari prompt dresk ha drosa yn an composer.',
    dropFiles: 'Drosa fyllovyon rag gathya',
    dropSession: 'Drosa rag kerya an chat ma',
    snippets: {
      codeReview: {
        label: 'Adrewidya kod',
        description: 'Audit an kemmyans ma rag regresyonyen, kasegyen an korn, ha testhonyen a vynn',
        text: 'Gorth a vynn adrewidya ma rag bugyon, regresyonyen, ha testhonyen a vynn'
      },
      implementationPlan: {
        label: 'Plan implementasyon',
        description: 'Delineya ansell rag kod so that an diff yma fokused.',
        text: 'Gorth a vynn plana implementasyon briev rag kemmyans kod.'
      },
      explainThis: {
        label: 'Esplika ma',
        description: 'Sowla pepinnag kod ha kerya fyllovyon yn klever.',
        text: 'Gorth a vynn esplika pepinnag ma ha tiskas fyllovyon yn klever.'
      }
    },
    promptLab: {
      title: 'Arbrovji promptys',
      description: 'Hwilas, peuri war-dro tem, po gwitha dha bromptyow dha honan.',
      searchPlaceholder: 'Kavos promptys',
      saved: 'Promptys gwithys',
      savedEmpty: 'Nyns eus promptys gwithys hwath',
      topicsTitle: 'Temys',
      showLess: 'Diskwedhes le',
      showMore: 'Diskwedhes moy',
      filterAll: 'Oll',
      filterCore: 'OpenAmer',
      filterOwn: 'Ow re',
      empty: 'Nyns eus prompt ow klotya',
      emptyHint: 'Dewis tem arall po klerha an hwilas.',
      newPrompt: 'Prompt nowydh',
      newPromptTitle: 'Titel',
      newPromptBody: 'Tekst prompt gans [leow gwitha]',
      savePrompt: 'Gwitha prompt',
      cancelPrompt: 'Hedhi',
      bookmark: 'Nosya prompt',
      unsavePrompt: 'Dilea nosya',
      removePrompt: 'Dilea prompt',
      suggestedByCore: 'Kynigys gans OpenAmer',
      createdByYou: 'Gwruthys genes',
      insertHint: "war prompt a'n ynworra y'n komposydh",
      topics: {
        analyze: 'Analysya',
        ask: 'Kouda',
        assist: 'Kouspes',
        followUp: 'Kouda-dihygh',
        code: 'Kod',
        create: 'Kreu',
        edit: 'Amendyas',
        learn: 'Dysgytha',
        optimize: 'Opthymysya',
        personalize: 'Personalyza',
        prepare: 'Parasa',
        troubleshoot: 'Serega'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Komparya analiza gant a AI rag analiza manuell rag [purpose]: nerow, poythow dhyll, ha peys methodya a vinn rag peys kaseg.',
          title: 'Komparya AI rag analiza manuell'
        },
        'compare-options': {
          body: 'Ranna prosw ha kontrow [Option A] ha [Option B] rag [project] yn keus criteria, ha kemma an rannow rag un.',
          title: 'Pesa an opsiynow A ha B'
        },
        'compare-history': {
          body: 'Komparya pema [projects or approaches] a gorthas dres [time range] ha kroug an dresow a yw delyas.',
          title: 'Komparya performans pas'
        },
        'summarize-differences': {
          body: 'Sammerya an differensow kynsa mester [tool 1] ha [tool 2] rag [use case] yn tabl: kapabilite, gost, efors, risk.',
          title: 'Sammerya differensow tool'
        },
        'root-cause': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Kroug an cause rag an symptom'
        },
        'measure-claim': {
          body: 'Ow klem yw [claim]. Define an measurement kynsa a vynn proveya ha disproveya an, ha kemma an ha reportya an niver.',
          title: 'Kroug klem yn measurement'
        },
        'clarify-scope': {
          body: 'Kyk an [task], kouda an pymp kowen a vynn amendya an design.',
          title: 'Klarifya rag kroug'
        },
        'challenge-assumptions': {
          body: 'Ranna paw assumption a bos a plan ma rag [area]. Mark peys a bos verifyys ha peys a bos gwestyow.',
          title: 'Esponn assumptionen dhyll'
        },
        'whats-missing': {
          body: 'Pyth a bos missing ma rag call [goal] done? Hanna gapen yn evidence, testow, docs ha error handling separately.',
          title: 'Pyth a bos missing yet'
        },
        'decision-record': {
          body: 'Skrif record decision bisk rag [decision]: context, options considered, choice, consequences, ha pyth a reverse it.',
          title: 'Skrif record decision'
        },
        'second-opinion': {
          body: 'Act as reviewer skeptical rag [plan or code]. Pyth a bos bet it breaks first, ha pyth yw an guard cheapest rag that?',
          title: 'Kevynk opinion ebon'
        },
        'plan-my-day': {
          body: 'Sort an work open yn project ma rag impact ha pick an tri thing I should do today, gant an reason rag peys.',
          title: 'Plannya ow dydh'
        },
        'summarize-thread': {
          body: 'Summarize an conversation ma: decisions made, open questions, ha pyth a happens next. Keep it under 150 words.',
          title: 'Summarize an thread ma'
        },
        'draft-reply': {
          body: 'Draft reply rag [message] yn my voice: short, factual, no filler. Hanna an one thing I still need from them.',
          title: 'Draft reply'
        },
        checklist: {
          body: 'Turn [goal] yn checklist ordered gant verification step per item, so nothing can be marked done without evidence.',
          title: 'Turn this yn checklist'
        },
        'meeting-notes': {
          body: 'Turn an notes ma yn action items gant owner ha next step, then list pyth a bos undecided yet.',
          title: 'Notes yn actions'
        },
        'resume-work': {
          body: 'Read an state current rag an project ma ha tell me exactly where we stopped, pyth a bos verifyys, ha an single next step.',
          title: 'Daskemeres le may hwrussyn hedhi'
        },
        'find-open-todos': {
          body: 'Search an project ma rag TODO, FIXME ha half-finished code paths, then rank them rag risk if left alone.',
          title: 'Kavos pennnow ygor'
        },
        'recap-session': {
          body: 'Recap an session last rag [topic]: pyth a changed on disk, pyth a bos only claimed, ha pyth a still needs proof.',
          title: 'Daskompassya an seshyon diwettha'
        },
        'catch-up-changes': {
          body: "Diskwedh dhymm pyth re janjas y'n repo ma a-dhia [dydh po kommit] ha diberth chanjyow omdhegyans dhyworth dasfurvyansow ha furvya.",
          title: 'Kevregh an noveltyon'
        },
        'restore-context': {
          body: "Adsav my kontekst rag [task] dhy'n repo ha an notyon: pyth a gwel, pyna y'n testhya, ha ble a vres",
          title: 'Adsav my kontekst'
        },
        'code-review': {
          body: 'Adrew an noveltyon current rag regresyonyon, kasegyon edge ha testhyon missing. Report an findings rag severity, gans an fil ha an lin',
          title: 'Adrew kod'
        },
        'implementation-plan': {
          body: "Skrif plan implementasyon biskos rag kod: filyon, order noveltyon, riskyon, ha pyna y'n verify pemyth step",
          title: 'Plan implementasyon'
        },
        'explain-this': {
          body: 'Esplut pyna ema this a gorthya ha point me rag an filyon key: entry point, data flow, ha an part non-obvious',
          title: 'Esplut an kod this'
        },
        'write-tests': {
          body: 'Skrif an testhyon missing rag an noveltyon this, inkludyn on an fail before an fix. Run hemma ha show an output',
          title: 'Skrif an testhyon missing'
        },
        'find-bug': {
          body: 'Find pyna [symptom] a happens. Form on hypothesis pemyth time, prove po kill it gans measurement, ha only then change kod',
          title: 'Find an bug'
        },
        'tighten-diff': {
          body: 'Reduce an noveltyon this rag an smallest diff a solve an problem. List pyth a wyl you leave out ha pyna',
          title: 'Keep an diff small'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, testhyon ha docs. Name pemyth fil a create you',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Skrif README rag an project this: pyth a gwel, pyna run it, pyna verify it works, ha an known limits',
          title: 'Skrif an README'
        },
        'api-endpoint': {
          body: 'Add endpoint rag [resource]: route, validation, error cases ha test pemyth case. Follow an existing patterns',
          title: 'Add endpoint'
        },
        'ui-component': {
          body: 'Build [component] gans an existing primitives: states rag loading, empty, error ha full, plus keyboard access',
          title: 'Build UI component'
        },
        'sample-data': {
          body: 'Generate sample data realistic rag [entity]: 20 rows a expose an edge cases an UI must survive',
          title: 'Dinyth data sampel'
        },
        'rename-across': {
          body: "Anv-rewia [old name] ha [new name] yn holl le a ystow, a'yd test, an levr hag an reth. Diskwedh an list a-raok ow kompili.",
          title: 'Anv-rewia a-dros an kod'
        },
        'extract-function': {
          body: "Teg [block] yn funksyon a hanow, gamm a test. Ret an omes a'v yn un ha diskwedh pegh an hanow a zo e.",
          title: 'Teg a funksyon'
        },
        'migrate-api': {
          body: 'Dass [call site] yn [new API]. List an holl w differans yn omes, a gamm pep un gamm a test.',
          title: 'Dass yn an API new'
        },
        'update-deps': {
          body: "Kewas [dependency] yn an versyon a'v gollobry dhymp, run an check, ha danevell pet a v broken gamm an diff a wrug agi.",
          title: 'Kewas an dewplek'
        },
        'format-pass': {
          body: "Run an formater war [path] avel un commit a-separat, ma'z an chanj a vreder a'v da e hael. Proof an diff a zo formatiow anken.",
          title: 'Pass formatiow anken'
        },
        'tour-codebase': {
          body: "Ro dhene'm tur lenn a'w kod: an pymp file a diskwedh an niver a'v, a'v ordh a prop, gamm un fraenk o each.",
          title: 'Turi an kod'
        },
        'teach-concept': {
          body: "Teach [concept] ow o what a gollus a'w [related thing], gamm un egzampl a vrug ha un trapp.",
          title: 'Teach an konshept'
        },
        'trace-dataflow': {
          body: "Dilo [value] a dremow yn diles yn an reth, a dremow yn storaj ha rendr. Anv-anv pep lamm a'v dre [file] ha [function].",
          title: 'Dilo an flow data'
        },
        'quiz-me': {
          body: 'Peth mi war [topic] gamm pymp gompes a dremow yn kalet, ha diskwedh an re a v gra.',
          title: 'Peth mi'
        },
        'reading-list': {
          body: "Ro dhene'm list lenn short war [topic]: an tredan da benn a benn, ha pep un, pet a ev answer a ha pet nynt.",
          title: 'Kurra an list lenn'
        },
        'profile-hotpath': {
          body: "Profil [path or function] ha anv-anv an tri kost a v uffer, gamm niver. Chanj nepp war c'ho an mesur a zo repeated.",
          title: 'Profil an path tomm'
        },
        'reduce-tokens': {
          body: 'Teg an kost token a [prompt or request] a dremow, hep lost an perth a chanj an answer. Diskwedh an kyns hag an afterwards.',
          title: 'Lossa an kost token'
        },
        'cache-plan': {
          body: "Design an cache war [call]: an key, an dilas, an risk a v hen, hag an test a proof nyns a lesk a v hen c'ho.",
          title: 'Yplega cache'
        },
        'query-tuning': {
          body: 'Rensa [query] yn rapas ha showya an plan yn rag ha yma. Ef na vyth an plan, dyt ha stopya.',
          title: 'Tuna an query'
        },
        'bundle-size': {
          body: 'Esplika pini a ra [bundle] growya gant [size] ha removeya hini heb delyas an behaviour. Proveya an differens size.',
          title: 'Shrinkya an bundle'
        },
        'set-tone': {
          body: 'Densa an now an answer yn [tone, e.g. blunt and short]. Keepya code ha commits yn Sowsnek.',
          title: 'Seta an tone'
        },
        'set-format': {
          body: 'Answerya gant an result yn kyn, ha an own three lines supportya. Na preambula, na summary yn an kynnet.',
          title: 'Seta an format answer'
        },
        'define-boundaries': {
          body: 'Kofya an rilesmares-ma rag an project-ma: always [do this], never [do that]. Applyya hini heb askya etyll.',
          title: 'Defineya do ha do not'
        },
        'remember-context': {
          body: 'Storeya honna yn context durable: [fact]. Useya hini yn sessions future heb askya.',
          title: 'Kofya an context-ma'
        },
        'explain-my-style': {
          body: 'Lennna an messages kynnet ha describeya an style gwerth yn pymp point, ha dyt pini a dhywres rag fitya hini.',
          title: 'Lennna an style'
        },
        'release-checklist': {
          body: 'Skriva an release checklist rag [version]: pini a yw verified, pini a ships, pini a yw announced, ha an rollback trigger.',
          title: 'Rol checkya delyans'
        },
        'migration-plan': {
          body: 'Skriva an migration plan rag [change]: order an steps, pini a runya twice yn safe, ha pini a verifyya burh stage.',
          title: 'Plen treusva'
        },
        'test-plan': {
          body: 'Skriva an test plan rag [feature]: an cases a matter, one test rag burh, ha pini a skriva first.',
          title: 'Plen prova'
        },
        'risk-register': {
          body: 'Listya an risks rag [plan] gant likelihood, impact ha an cheapest early signal rag burh.',
          title: 'Kovskrif risk'
        },
        'rollback-plan': {
          body: 'Skriva an rollback plan rag [change]: steps exact back, pini a data a yw preserved, ha pini a proveya an rollback warks.',
          title: 'Plen daskworra'
        },
        'debug-repro': {
          body: 'Drehev an daswrians lyha a [bug] ha diskwedh ev ow fyllel. Ny wrer ewnheans kyns may fo an daswrians fydhyadow.',
          title: 'Drehev daswrians'
        },
        'read-stacktrace': {
          body: "Red an trayl bern ma, henw an kynsa fram usi dhen, ha lavar py studh esa an kod ynno y'n poynt na.",
          title: 'Red an trayl bern'
        },
        'flaky-test': {
          body: 'Diskudh prag yw [test] brottel: yw prysyans, studh kevrennek po an kerghynnedh? Derivas an dustuni, ena ewnha an acheson.',
          title: 'Dotha test brottel'
        },
        'env-diff': {
          body: 'Komparya an kerghynnedh may hwra [thing] oberi gans an huni may fyll: versyons, hynsow, varyablis kerghynnedh, kummyasow.',
          title: 'Komparya kerghynnedhow'
        },
        'recover-state': {
          body: 'An studh ma yw terrys: [symptom]. Determya an pyth usi hwath kowal, gwra backup anodho, ena ewnha gans udn kamm gwiryadow yn unn tro.',
          title: 'Daskavos studh terrys'
        }
      }
    }
  },
  updates: {
    stages: {
      restart: 'O adlusk OpenAmer…',
      done: 'Diwallio a vrys',
      manual: 'Diwallio a term-terminal',
      guiSkew: 'Diwallio an arlofat desk',
      error: 'Diwallio a vo gorsed',
      idle: 'Yn barys…',
      prepare: 'Yn barys…',
      fetch: 'O lawrloda…',
      pull: 'Kith a vynn…',
      pydeps: 'O gwrysa…',
      update: 'Ow nowedhi OpenAmer…',
      rebuild: 'Ow taswul an app desktos…'
    },
    checking: 'O hwlookup diwallio…',
    checkFailedTitle: 'N’os kud diwallio',
    tryAgain: 'Try eis',
    notAvailableTitle: 'N’e diwallio kent',
    unsupportedMessage: 'N’os diwallio an OpenAmer-ma e’n onan o’n lyw.',
    connectionRetry: 'Gorthoed an arenj ha try eis.',
    latestBody: 'E’th owst dewok re vye.',
    latestBodyBackend: 'An re parser a’th owst dewok re vye.',
    allSetTitle: 'E’th oll yn hwch',
    availableTitle: 'Diwallio newydh a’v',
    availableBody: 'Dyeu a OpenAmer a’th par da stalla.',
    availableTitleBackend: 'Diwallio re parser a’v',
    availableBodyBackend: 'Dyeu a’n òsa a OpenAmer kent a’th par da stalla.',
    availableBodyNoChangelog: 'Dyeu a’n òsa a’th par. N’e’n nyth noteg an deghek.',
    updateNow: 'Diwallio redna',
    applyStatus: {
      noReturn: 'Nevol nes an teknal veer enlin. An diwedhlo vay n’bea kurrys — gwaravos an host teknal.',
      preparing: 'Ow nowedhi an backend…',
      pulling: 'An backend ow nowedhi…',
      restarting: 'An backend ow talleth arta dhe garga an nowedhyans…',
      notAvailable: 'Nyns eus kemm da wrians evit an drevn-mañ.',
      failed: "C'hwitañ a reas kemmañ an drevn."
    },
    appErrors: {
      updateLocked:
        'An diwedhlo a’n rugs: lennewer OpenAmer arall, orth termonal o’r skoegell `openamer`, y’nno an stegf yn stryp. Klos anez hi ha geve tried.',
      updateFailed: 'An diwedhlo n’a vea kurrys. K’eus van — ne losea gwyth. Ynnow kloch hennw.'
    },
    maybeLater: 'Martesen a-wosa',
    moreChanges: count => `+ ${count} moy a chanjys ${count === 1 ? '' : 's'} komprehendys.`,
    manualTitle: 'Nowedhi dhyworth dha derminal',
    manualBody:
      "Hwi a ynstallyas OpenAmer dhyworth an linen arghadow, ytho nowedhyansow a res ena ynwedh. Gludewgh hemma y'n derminal:",
    manualPickedUp: 'OpenAmer a wra kemmeres an versyon nowydh an nessa tro may hwreldh y lonchya.',
    guiSkewTitle: 'Nowedhi an app desktos',
    guiSkewBody:
      'An backend a veu nowedhys, mes ny veu an fardel app desktos ma chanjys. Nowedhewgh po dasynstallewgh an app desktos OpenAmer (dha AppImage / .deb / .rpm) rag kesunya.',
    copy: 'Kopia',
    copied: 'Kopiys',
    done: 'Gwrys',
    applyingBody:
      'An nowedhyer OpenAmer a gemmer an rewl yn y fenester y honan hag a dhas-egor OpenAmer yn awtomatek pan vo gorfennys. Mar pleg, na wra das-egor OpenAmer dha honan hag ev ow nowedhi.',
    applyingBodyBackend:
      "Yma'n backend a-bell ow kweytha an nowedhyans hag a wra dasdalleth. OpenAmer a omjunya arta yn awtomatek pan dhehwel arta.",
    applyingClose: "An fenester ma a wra degea ha'n nowedhyans ow resek, ena OpenAmer a dhas-egor y honan.",
    errorTitle: 'Ny worfennas an nowedhyans',
    errorBody: 'Heb bern — ny veu kellys travyth. Hwi a yll assaya arta lemmyn.',
    notNow: 'Na lemmyn'
  },
  install: {
    stageStates: {
      pending: 'O gortos',
      running: 'O stegf',
      succeeded: 'Dewhoys',
      skipped: 'Neusiet',
      failed: 'Cudh'
    },
    oneTimeTitle: 'OpenAmer eus un stegf unweyd',
    installCommand: 'Lenh y stegf',
    copyCommand: 'Kopia an lenh',
    viewDocs: 'Weles tebewes an stegf',
    installTo: 'Y stegf y',
    retryAfterRun: 'Runnet eo hi — geve tried',
    setupChoiceTitle: 'Kurrys OpenAmer Desktop',
    setupChoiceDesc:
      'Kevell an ar-gouez-ma dha porth OpenAmer a ranno hwi yn jennus, na stegf OpenAmer lec’hma war an computer-ma.',
    connectExistingTitle: 'Kevell dha OpenAmer a vo',
    connectExistingShort: 'Kevell an a vo',
    connectExistingDesc: 'Defnydh teknal pell gant token olevel na war-lev en-dor. N deu vaq an stegf lec’h a ranno.',
    installLocalTitle: 'Stegf OpenAmer lec’hma',
    installLocalDesc: 'Download OpenAmer, crut an hyn Python, hag ober an backend war an komputer-ma.',
    localStartUnavailable: 'Nepobed dastal an doseg leokal. Adlanchas OpenAmer Desktop ha tried again.',
    remoteSetupTitle: 'Kev gyskod an OpenAmer savaz',
    remoteSetupDesc: 'Merker URL an gateway chyou. OpenAmer Desktop a diskwedh megha token pe sign-in pellgrom.',
    remoteUrlTitle: 'URL an gateway',
    remoteUrlDesc: "Usel URL bon an OpenAmer gateway, gant https:// ma'n dia war bell.",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Diwarnodhaw an autentheg an gateway...',
    probeError: 'Nepobed dos an OpenAmer gateway hwn.',
    identityProvider: 'an tregiver identite',
    authTitle: 'Autentheg',
    authSignedIn: 'Echuennas an enaou login an pergenn.',
    connected: 'Kev gyskod',
    signIn: 'Kev gyskod',
    enterUrlFirst: 'Merker URL an gateway yn kent.',
    signInIncomplete: 'Echuennas an venthan enaou adolf an autentheg.',
    tokenTitle: 'Token an setas',
    tokenDesc: "Pegglec token an setas a'n gateway pell e'n .env file.",
    pasteSessionToken: 'Pegglec token an setas',
    incompleteSignInTest: 'Kev gyskod kent a-dug gwii an gateway OAuth-gated-ma.',
    incompleteTokenTest: 'Merryl token seshunn a-raok da gerrtesting an porth.',
    testConnection: 'Pevytham an gevre',
    applyRemote: 'Merryl ha kemmrenna',
    backToSetup: 'War-leh',
    failedTitle: 'Kuddo stellyans a-dallas',
    settingUpTitle: 'Stumpend OpenAmer Agent',
    finishingTitle: 'Kremp a-rag',
    failedDesc:
      "Kuddo unan an lètho a-dallas. On Windows, ma mar eus OpenAmer CLI na desk all y'o merowel. Stopp pep OpenAmer y'o merowel, ha reiter. Check an munudo a-ree na log an desk va rag an trask dhyal.",
    activeDesc:
      "Henn yw stumpend unweyth. Y'n stelyer OpenAmer y'n karr an egewisedh ha y'n stumpep an drim. I'n prentthoadow a war-leh, yn jumpsow an lètho-ma.",
    fetchingManifest: 'Karr manifest an stelyer...',
    error: 'Karr',
    hideOutput: 'Kuzh keth an stelyer',
    showOutput: 'Diskwel keth an stelyer',
    noOutput: 'Keth etho.',
    cancelling: 'Namm...',
    cancelInstall: 'Namm stellyans',
    transcriptSaved: 'Trask dhyal savet da',
    copiedOutput: 'Kopyet!',
    copyOutput: 'Kopyo keth',
    reloadRetry: 'Karg ha reiter',
    unsupportedDesc: platform =>
      `N'eo ket hegerz staliañ emgefreek war an distro-kentañ war ${platform} c'hoazh. Digerit an Termenell ha grit an urzh a-is, goude-se adloc'hit an arload-mañ. Er loc'hoù da heul e vo tremenet ar bazenn-mañ.`,
    authNeedsOauth: provider => `Kevreit gant ${provider} a-raok amprouiñ ar porched-mañ.`,
    signInWith: provider => `Kevreit gant ${provider}`,
    testSucceeded: (baseUrl, version) => `Kevreet ouzh ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} diwar ${total} bazenn klok`,
    currentStage: stage => ` -- bremañ: ${stage}`,
    lines: count => `Linenn ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Modello Gemini',
        description: 'Kev dos yn union dhe modello Gemini a Google.'
      },
      xai: {
        short: 'Modello Grok',
        description: 'Kev dos yn union dhe modello xAI Grok.'
      },
      local: {
        short: 'Gompys yn gervel',
        description: "Kev puent OpenAmer at arbenn lec'h yn goll an OpenAI (vLLM, llama.cpp, Ollama, etc)."
      },
      fireworks: {
        short: 'API modeles war-eeun',
        description: 'Avyonans war-eeun dhe vodeles synsys gans Fireworks AI.'
      },
      openrouter: {
        short: 'unn alhwedh, lies model',
        description: 'Syns kansow a vodeles a-dryv unn alhwedh. Defowlt da rag ynstallyansow nowydh.'
      },
      openai: {
        short: 'modeles klass GPT',
        description: 'Avyonans war-eeun dhe vodeles OpenAI.'
      }
    },
    backToSignIn: 'Distro a-dro dhe assou',
    getKey: 'Pymp a k',
    replaceCurrent: 'Damooud hiz werth',
    pasteApiKey: 'Stap a k API',
    localApiKeyPlaceholder: "K API (dewisol — hepken mar eus rod e'f arbenn un)",
    couldNotSave: 'Nep ulls gorth an kredial.',
    connecting: 'Kev gomp',
    update: 'Diwedhla',
    flowSubtitles: {
      pkce: "Y'n eus y dheula e'f browser dhe assou, hag anha kél a-rap",
      device_code: "Y'n eus pajenn hwirya e'f browser — OpenAmer肯 kend connect y'n awt",
      external: "Assou yn un war e'f termynel, hag anha kél a-dro dhe g-chat"
    },
    signInFailed: 'Cudda an assou. Geffrys art.',
    pickDifferentProvider: 'Pymp kynprovider allwedh',
    authorizeThere: 'Awlmer OpenAmer a-rap.',
    copyAuthCode: 'Kopïo an kodh aveleis ha paste-owgh e dindan.',
    pasteAuthCode: 'Paste-owgh an kodh aveleis',
    reopenAuthPage: 'Diderh an paj aveleis',
    reopenSignInPage: 'Diderh an paj lesket',
    waitingAuthorize: 'O bebyr ortho awel...',
    signedIn: 'Dewis lesket',
    reopenVerification: 'Diderh an paj pruva',
    copy: 'Kopïo',
    defaultModel: 'Modell kent',
    freeTier: 'Kamm deg',
    free: 'Deg',
    change: 'Kewlys',
    startChatting: 'Krog',
    headerTitle: "Deomp da gefluniañ OpenAmer Agent evidoc'h",
    headerDesc:
      'Kevreit ur pourchaser model evit kregiñ da gaozeal. Un klik hepken a zo ret evit an darn vrasañ eus an dibarzhioù.',
    preparingInstall: 'Yma OpenAmer ow korfenna installya. Hemm a gemer yn-dann vynysen dre vras war an kynsa tro.',
    starting: 'Ow talleth OpenAmer…',
    lookingUpProviders: 'Ow hwilas darbaroryon...',
    collapse: 'Kuntel',
    otherProviders: 'Darbaroryon erel',
    haveApiKey: 'Yma dhymm alhwedh API',
    chooseLater: 'My a wra dewis darbaror a-wosa',
    recommended: 'Argemennys',
    connected: 'Omjynnys',
    featuredPitch: 'Onn ragbren, 300+ modelow amal — an fordh argemennys dhe resek OpenAmer',
    fireworksPitch: 'API model didro — modelow amal ostys gans Fireworks',
    openRouterPitch: 'Onn alhwedh, kansow a vodelow — difyg krev',
    startingSignIn: provider => `Ow talleth ynskrifa rag ${provider}...`,
    verifyingCode: provider => `Ow verifia agas kod gans ${provider}...`,
    connectedProvider: provider => `${provider} keverys`,
    connectedPicking: provider => `${provider} keverys. Ow kwisya model defowlt...`,
    signInWith: provider => `Ynskrifa gans ${provider}`,
    openedBrowser: provider => `Ni a ygeris ${provider} yn agas porrhes.`,
    autoBrowser: provider =>
      `Odh a'n gwrys ${provider} yn ow browser. Alys OpenAmer dhywgh ha owth kelwel ow kelwel — nyn ow kopya ow pasta.`,
    externalPending: provider =>
      `${provider} a'n gwrys yn ow CLI ow gwrys. Ranna an gwrys yma yn ow terminal, ha owth ow kelwel ow kelwel ha gwrys "Odh a'n gwrys":`,
    deviceCodeOpened: provider => `Odh a'n gwrys ${provider} yn ow browser. Entra an gwrys yma:`,
    pro: 'Profyesyel',
    price: (input, output) => `${input} yn / ${output} owgh per Mtok`,
    docs: provider => `${provider} doks`
  },
  modelPicker: {
    title: 'Swaps an modell',
    current: 'redr:',
    unknown: '(anknown)',
    search: 'Filtere kowri ha modello...',
    noModels: 'Chani found modello.',
    addProvider: 'Outh kower',
    loadFailed: "Nyn a'n gwrys kelwel modelow",
    noAuthenticatedProviders: 'Nyn authentifys providers.',
    pro: 'Profyesyel',
    proNeedsSubscription: "Pro modelow a'n gwrys ow kelwel paid OpenAmer subscription.",
    free: 'Am-kos',
    freeTier: 'Tier am-kos',
    priceTitle: 'Pris ayns / mes pub milvil token',
    wasPrice: 'o'
  },
  shell: {
    gatewayMenu: {
      checkingInference: 'Diusk yn chek',
      disconnected: 'Dizhammi',
      openSystem: 'Yr ager Pannel systom',
      recentActivity: 'Oberow latelyn',
      viewAllLogs: 'Gwelet an holl logy →',
      messagingPlatforms: 'Platfoorm meskans',
      gateway: 'Porthva',
      connected: 'Kevryes',
      connecting: 'Ow kevrya',
      offline: 'Anlinen',
      inferenceReady: 'Inferens parys',
      inferenceNotReady: 'Inferens nag yw parys',
      connection: label => `Kevryans: ${label}`
    },
    approvalMode: {
      title: 'Modh avouy',
      manual: 'Trely',
      manualDescription: 'Gofiañ kementan a demands avouy',
      smart: 'Klef',
      smartDescription: 'Assessiañ an oberow hag arlooe gant an eus hon',
      off: 'Eoff',
      offDescription: 'Runn hep prompt avouy',
      ariaLabel: mode => `Modh aprovans: ${mode}`
    },
    statusbar: {
      unknown: 'Anseazh',
      restart: 'Ashaam',
      update: 'Diwedhnam',
      updateInProgress: 'Diwedhnam yn kenderth',
      closeCommandCenter: 'Ser Kontroll Kern',
      openCommandCenter: 'Yskor Kontroll Kern',
      showTerminal: 'Diskwel Terminel',
      hideTerminal: 'Kuzh an terminnell',
      gateway: 'Porth',
      gatewayReady: 'parri',
      gatewayNeedsSetup: 'a damper setup',
      gatewayChecking: 'y checkyans',
      gatewayConnecting: 'y kevre-dylysur',
      gatewayOffline: 'war-lîn',
      gatewayRestarting: 'o av-restart…',
      gatewayTitle: 'Statws porth inferans OpenAmer',
      agents: 'Agentys',
      closeAgents: 'Klos agentys',
      openAgents: 'Dop agentys',
      cron: 'Kron',
      openCron: 'Dop jobow kron',
      webhooks: 'Gwebhooks',
      openWebhooks: 'Dop gwebhooks',
      starmap: 'Graf memry',
      openStarmap: 'Dop graf memry',
      turnRunning: 'o ober',
      currentTurnElapsed: 'Trevgh an turn redr',
      openModelPicker: 'Dig dewell model',
      modelPinned: "Pinnet gans wis; serysow new a yn ynuses an holl holl eus namas an default e'n Settings.",
      commitsBehind: (count, branch) => `${count} kemmît${count === 1 ? '' : 's'} a-dren ${branch}`,
      desktopVersion: version => `OpenAmer Deskbord v${version}`,
      backendVersion: version => `Gisva v${version}`,
      clientLabel: version => `klient v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Komolen: ${host}`,
      connectionCloudTooltip: host => `Konnektet dhe OpenAmer Cloud yn ${host} · klikya rag reol`,
      connectionSshTooltip: host => `Konnektet tre SSH dhe ${host} · klikya rag reol`,
      connectionRemoteTooltip: host => `Konnektet dhe backend remot ${host} · klikya rag reol`,
      backendLabel: version => `gisva v${version}`,
      commit: sha => `commyttyans ${sha}`,
      branch: branch => `skorren ${branch}`,
      subagents: count => `${count} isagent${count === 1 ? '' : 's'}`,
      failed: count => `${count} fyllys`,
      running: count => `${count} ow resek`,
      contextUsage: 'Defnansyons kontekst',
      contextUsagePanel: {
        categories: {
          conversation: 'Keskows',
          mcp: 'MCP',
          memory: 'Kov',
          rules: 'Reglow',
          skills: 'Sleyghnethow',
          subagent_definitions: 'Definisyonyonyonyen sub-agent',
          system_prompt: 'Prompt system',
          tool_definitions: 'Definisyonyonyen tool'
        },
        empty: 'Nyns yw data kontekstt dhisyll dheu yet',
        loading: 'Lloden breakdown…',
        percentFull: percent => `${percent}% Leun`,
        title: 'Defnansyons Kontekst',
        tokenSummary: (used, max) => `${used} / ${max} Tokennow`
      },
      openContextUsage: 'Kregol breakdown defnansyons kontekst',
      session: 'Seshyon',
      runtimeSessionElapsed: 'Sessyoun runtime koflow',
      yoloOn: 'YOLO yma — auto-approving komandow peryglos. Klikya rag dhywyl. Shift+klikya rag toggle global.',
      yoloOff: 'YOLO nyns yw yma — klikya rag auto-approve komandow peryglos. Shift+klikya rag toggle global.',
      modelNone: 'nann',
      noModel: 'na model',
      switchModel: 'Klowsh model',
      modelTitle: (provider, model) => `Model · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Kontrolyow fenester',
    paneControls: 'Kontrolyow panel',
    appControls: 'Kontrolyow app',
    modelMenu: {
      search: 'Hwilas modellys',
      noModels: 'Ny veu modellys kavys',
      editModels: 'Golegi Modellys…',
      refreshModels: 'Daswul Modelow',
      fast: 'Uskis'
    },
    modelOptions: {
      noOptions: 'Nyns eus opsyonow rag an model ma',
      options: 'Opsyonow',
      thinking: 'Prederi',
      fast: 'Uskis',
      effort: 'Assay',
      minimal: 'An lyha',
      low: 'Isel',
      medium: 'Kres',
      high: 'Ughel',
      xhigh: 'Ughel dres eghen',
      max: 'Moyha',
      ultra: 'Dres Eghen',
      updateFailed: 'Nowedhans dewisyans an model a fyllis',
      fastFailed: 'Nowedhans modh uskis a fyllis'
    }
  },
  rightSidebar: {
    aria: 'Klos war dtu',
    panelsAria: 'Panelow klos war dtu',
    files: 'System restr',
    terminal: 'Termnal',
    noFolderSelected: 'Nep teker na veu dewiset',
    changeCwdTitle: 'Kevgh teker ober',
    remotePickerTitle: 'Dewis teker pell',
    remotePickerDescription: 'Pora tekeri war an dilgynn kevre.',
    remotePickerSelect: 'Dewis teker',
    openFolder: 'Dig teker',
    refreshTree: 'Dadorf an gwedh',
    collapseAll: 'Kollert holl tekeri',
    previewUnavailable: 'Bonn nethav',
    noProjectTitle: 'Nep projekt',
    noProjectBody: 'Dig projekt da pora e restr ow re hwetha e kemmow.',
    noProjectOpen: 'Projekt na veu diget',
    noDiffs: 'Nep comparez',
    unreadableTitle: 'Neth yn kreadl',
    emptyTitle: 'Prig',
    emptyBody: "N'eus ket nevel e'n folder ma.",
    treeErrorTitle: 'Error tre',
    treeErrorBody: 'Hav error dre dremm an folder ma.',
    tryAgain: "Ceall dh'aght",
    loadingTree: "O karr an tre'f restow",
    loadingFiles: 'O karr an restow',
    terminalHide: 'Kuzh an termonal',
    terminalsAria: 'Termonaloù',
    terminalNew: 'Termonal nowydh',
    terminalCloseOthers: 'Kuzh ar reir all',
    terminalCloseAll: 'Kuzh an holl',
    addToChat: 'Keg dan y chat',
    folderTip: cwd => `${cwd} — klikya dhe chanjya folen`,
    couldNotPreview: path => `Nyns yllva preview ${path}`,
    unreadableBody: error => `Nyns yllva legenn an folder此 (${error}).`
  },
  preview: {
    tab: 'Prevew',
    closeOthers: 'Kuzh ar reir all',
    closeToRight: 'Kuzh ar tu ryb',
    closeAll: 'Kuzh an holl',
    closePane: 'Kuzh banell an prevew',
    loading: 'O karr an prevew',
    unavailable: "N'eus ket prevew",
    overwrite: 'Amzerio',
    discardReload: 'Raoil & adloda',
    console: {
      deselect: 'Undiblath an asid',
      select: 'Diblath an asid',
      copyFailed: 'Kudza kopia kod an konsol',
      copyEntry: 'Kopia an asid ma',
      sendEntry: 'Herm an asid ma dhe chat',
      resize: 'Hikmat an konsol previzya',
      title: 'Konsol Previzya',
      sendToChat: 'Herm dhe chat',
      copySelected: "Kopia an dibladh dhe'r clipboard",
      copyAll: "Kopia holl dhe'r clipboard",
      copy: 'Kopia',
      clear: 'Kler',
      empty: 'Nyal tebrium konsol eto.',
      promptHeader: 'Konsol previzya:',
      sentTitle: 'Hermet dhe chat',
      messages: count => `${count} messajys konsol`,
      selected: count => `${count} dewisys`,
      sentMessage: count => `${count} entr log ${count === 1 ? 'y' : 'ies'} keworrys dhe'n komposydh`
    },
    web: {
      appFailedToBoot: 'Previzya an app kudsa war-lergh',
      serverNotFound: 'Nyal servar found',
      failedToLoad: 'Previzya kudsa karga',
      tryAgain: 'Assay arta',
      restarting: 'Yma OpenAmer yn restartya...',
      askRestart: 'Kevyn OpenAmer rag restartya an server',
      lookingRestart: taskId => `Yma OpenAmer yn searchya rag preview server rag restartya (${taskId})`,
      restartingTitle: 'Restartya preview server',
      restartingMessage: 'Yma OpenAmer yn gorthreva yn an background. Gwyl an preview console rag progress.',
      startRestartFailed: message => `Nyns yllva startya server restart: ${message}`,
      restartFailed: 'Dasdhalleth an servyer a fyllas',
      hideConsole: 'Kudha konsolen ragweles',
      showConsole: 'Diskwedha konsolen ragweles',
      hideDevTools: 'Kudha DevTools ragweles',
      openDevTools: 'Ygeri DevTools ragweles',
      finishedRestarting: message =>
        `OpenAmer re orfennas dasdalleth an serveryer ragweles${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Dasdalleth an serveryer a fyllas: ${message}`,
      unknownError: 'gwall ankoth',
      restartedTitle: 'An serveryer ragweles a dhasdallethas',
      reloadingNow: 'Ow karga an ragweles arta lemmyn.',
      restartFailedTitle: 'Dasdalleth an ragweles a fyllas',
      restartFailedMessage: 'Ny allas OpenAmer dasdalleth an serveryer.',
      stillWorking:
        "Yma OpenAmer hwath owth oberi, mes ny dheuth sewyans dasdalleth vyth hwath. Y hall an gorgh serveryer bos owth oberi y'n raglan.",
      workspaceReloading: 'An lesober a janjas, ow karga an ragweles arta',
      fileChanged: url => `An restren a janjas, ow karga an ragweles arta: ${url}`,
      filesChanged: (count, url) => `${count} chanjys restren, ow karga an ragweles arta: ${url}`,
      watchFailed: message => `Ny allas golyas restren an ragweles: ${message}`,
      moduleMimeDescription:
        'Klapkodhys modul a via servys gans an eghen MIME dheg. Hemm a styr dre vras yma servyor restren statyk ow servya app Vite/React yn le servyor displegyans an ragdres.',
      loadFailedConsole: (code, message) => `Karga a fyllas${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Ny yllir drehedhes an folen ragweles.',
      openTarget: url => `Ygeri ${url}`,
      fallbackTitle: 'Ragweles'
    },
    closeTab: label => `Kose ${label}`,
    opening: 'Kregol...',
    hide: 'Kudd',
    openPreview: 'Kregol preview',
    openInBrowser: 'Kregol yn browser',
    linkHint: '⌘/Ctrl-klikya rag preview pane',
    sourceLineTitle: 'Klikya rag selektya · shift-klikya rag estendya · drag dhe composer',
    source: 'FENTEN',
    renderedPreview: 'RAGWELES',
    diff: 'DYFFRANS',
    unknownSize: 'meuddyon anknow',
    binaryTitle: 'Yma res a gynnyn fyl la binary',
    binaryBody: label => `Preview ${label} a yll sho tekst anknow.`,
    largeTitle: 'Yma an fyl-ma yn fassel',
    largeBody: (label, size) => `${label} yw ${size}. OpenAmer a dhiskwedh an kynsa 512 KB yn unnik.`,
    previewAnyway: 'Preview genesig',
    truncated: 'Sho an 512 KB kynsa.',
    noInlineTitle: 'Na preview inline',
    noInlineBody: mimeType => `${mimeType || 'This file type'} a yll hwath bos stegys avel kontekst.`,
    edit: 'Golegi',
    editing: 'Ow kolegi',
    unsavedChanges: 'Kynsyonyonyen nyns yw savet',
    saveFailed: message => `Nyns yllva savya: ${message}`,
    diskChangedTitle: 'Fyl kynsyonyen yn disk',
    diskChangedBody: 'Yma an fyl-ma kynsyonyen dhywyl dhywyl. Overwrite gant hwi, po discard an edits ha reload?'
  },
  zones: {
    custom: 'Kustum',
    newGridLayout: 'Kador kadoriñ new',
    saveCurrentAs: 'Save an arrangement ma sawv a save reyn',
    nameLayoutPlaceholder: 'Anwl an kadoriñ ma…',
    zoneEditorTitle: 'Redaktour an zonedù',
    editorHintPre: 'Klik war y skeuñ ·',
    editorHintPost: 'troas al lin · buha dre d’ar zonedù evit meri · buha dewioù koum evit changya hag oll',
    templateColumns: 'Goluman',
    templateRows: 'Renk',
    templateGrid: 'Kador',
    templatePriority: 'Prioritet',
    notExpressible: 'An arrangement ma a yntrelkas (pinwheel) — n’eus ket na ynrysi skeuñ a’zyrkenek c’hoazh',
    showHeader: 'Diskwedhes penndro',
    hideHeader: 'Kudha penndro',
    minimize: 'Minhe',
    restore: 'Daskorr',
    closeRunningTitle: 'Klosya an tab owth oberi?',
    closeRunningBody:
      "An chat ma a ober hwath (po ow korta war dha ynworrans). Klosya an tab a'n kudh — an esedh a with y avonsyans hag a yll bos igerys arta dhyworth an barren den.",
    closeRunningConfirm: 'Klosya tab',
    closeOthers: 'Degea erell',
    closeToRight: "Degea dhe'n dheghow",
    closeAll: 'Degea oll',
    newSessionTab: 'Tab seshyon nowydh',
    split: dir => `Ranna ${dir}`,
    move: dir => `Gwaya ${dir}`,
    dirUp: 'yn-bann',
    dirDown: 'yn-dann',
    dirLeft: "dhe'n gledh",
    dirRight: "dhe'n dheghow",
    pluginDisabled: pluginId => `Plugin "${pluginId}" diweredhys`,
    pluginDisabledBody: 'Dasalloseg e yn Settyansow → Plegynnow rag dri an panel arta.',
    missingPane: paneId => `panell gellys: ${paneId}`,
    editTitle: 'Arayow',
    editHint: 'Dewis aray, po tenna panellow ynter ranndiryow. Klika dyghow war ranndir dhe ranna.',
    reset: 'Dassetya',
    templates: 'Patronys',
    deletePreset: name => `Dilea ${name}`,
    zoneTag: index => `ranndir ${index}`,
    mergeZones: count => `Kesun ${count} ranndir`,
    customZoneName: count => `Ranndir ${count} arbennek`,
    layoutNamePlaceholder: fallback => `Hanow aray (${fallback})`,
    saveApply: 'Gwitha & omri',
    zoneCount: count => `${count} ranndir`
  },
  assistant: {
    thread: {
      loadingSession: 'O kev-loadi an sessyon',
      showEarlier: 'Diskoueth kemmow kentel',
      loadingResponse: 'OpenAmer o kev-loadi ar respont',
      thinking: 'O ryv',
      copy: 'Kopia',
      refresh: 'Adlamaeth',
      moreActions: 'Keviañ mar',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Hedhyw, ${time}`,
      yesterday: time => `De, ${time}`,
      branchNewChat: 'Skorren yn keskows nowydh',
      dismissError: 'Dilea kammgemeryans',
      readAloudFailed: 'Redya yn ughel re fyllas',
      preparingAudio: 'Ow pareusi son...',
      stopReading: 'Hedhi redya',
      readAloud: 'Redya yn ughel',
      editMessage: 'Golegi messaj',
      expandMessage: 'Ystyn messaj',
      scrollToBottom: "Skrollya dhe'n goles",
      stop: 'Hedhi',
      restorePrevious: 'Daskore an destenn dhebvel',
      restoreCheckpoint: 'Daskore an destenn',
      restoreFromHere: 'Daskore an destenn — daswra adan an gervynn a-dhia’n argered ma',
      restoreTitle: 'Daskore dhe’n destenn ma?',
      restoreBody: 'An holl draow wosa’n gervynn ma a vydh dileys a’n keskows, ha’n gervynn a wra daswra a-dhia omma.',
      restoreConfirm: 'Daskore ha daswra',
      restoreNext: 'Daskore an destenn nessa',
      goForward: 'Mos yn-rag',
      sendEdited: 'Danvon an messach dasplegys',
      attachingFile: 'Ow keworra…'
    },
    approval: {
      gatewayDisconnected: "Porth OpenAmer n'eus ketjennet",
      sendFailed: 'Neput kys daproement',
      run: 'Kemer',
      command: 'Kemenn',
      moreOptions: 'Kewdhwywl edmore daproement',
      allowSession: 'Kemer al y seson',
      alwaysAllowMenu: 'Kemer pur evit…',
      jumpToApproval: 'Momm daproement',
      reject: 'Dihi',
      alwaysTitle: 'Dha gwell kemenn yn pur evit?',
      alwaysAllow: 'Kemer pur evit',
      alwaysDescription: pattern =>
        `Hemma a gressa an pattryn “${pattern}” dhe’th restren gallowyansow padus (~/.openamer/config.yaml). OpenAmer ny wra govyn arta rag arghansow kepar ha hemma — yn an sesiwn ma po neb a dheu.`
    },
    clarify: {
      notReady: "N'eus klyviet y g/request na disa eis",
      gatewayDisconnected: "Porth OpenAmer n'eus ketjennet",
      sendFailed: 'Neput kys dheut daproement',
      loadingQuestion: 'Karr gwern…',
      other: 'Rhyddh (skriv y grefn)',
      placeholder: 'Skriv y grefn…',
      skip: 'Tremen',
      skipped: 'Tremet',
      continueLabel: 'Kenderch',
      lateAnswer: (question, choice) => `Ad.: “${question}” — ow gorthyp: ${choice}`,
      lateAnswerTip: 'Draftya an gorthyp ma avel messaj holya',
      lateAnswerHint: 'Nyns yw an promptyans ma ow kwaytya namoy. Dewis opsyon rag y draftya avel messaj holya.'
    },
    tool: {
      statusRecovered: 'Adlhwythas',
      statusDone: 'Gorenned',
      actions: {
        read: 'Llynn',
        reading: 'Llynn',
        opened: 'Openys',
        opening: 'Opeun',
        failedToOpen: 'Fyllys dre opena',
        searched: 'Kemmys',
        searching: 'Kemm',
        ran: 'Runnet',
        running: 'O runnet',
        ranCode: 'Runnet kod',
        runningCode: 'Skripta'
      },
      prefixes: {
        browser: 'Pellbrowser',
        web: 'Gorbob'
      },
      titles: {
        browser_click: {
          done: 'Kliket elwent an duplik',
          pending: 'O klik elwent an duplik',
          pendingAction: 'O klik'
        },
        browser_fill: {
          done: 'Llanmer maen an low',
          pending: 'O llanmer maen an low',
          pendingAction: 'Olammer'
        },
        browser_navigate: {
          done: 'Peba opennet',
          pending: 'Peba o beo',
          pendingAction: 'Ope'
        },
        browser_snapshot: {
          done: 'Skeudenn skrin a gemer',
          pending: 'O gemer skeudenn skrin',
          pendingAction: 'O gemer'
        },
        browser_take_screenshot: {
          done: 'Skeudenn skrin a gemer',
          pending: 'O gemer skeudenn skrin',
          pendingAction: 'O gemer'
        },
        browser_type: {
          done: 'Teipet war peba',
          pending: 'Teipya war peba',
          pendingAction: 'Teipya'
        },
        clarify: {
          done: 'Hwedhys hynn',
          pending: 'Hwedh hynn',
          pendingAction: 'Hwedh'
        },
        cronjob: {
          pending: 'Amcyn cron job',
          pendingAction: 'Amcyn',
          done: 'Ober cron'
        },
        edit_file: {
          done: 'Kemmethas rest',
          pending: 'O redig restr',
          pendingAction: 'O redig'
        },
        execute_code: {
          done: 'Kod kevreus',
          pending: 'O skriptia',
          pendingAction: 'O skriptia'
        },
        image_generate: {
          done: 'Skeudenn a breitha',
          pending: 'O breitha skeudenn',
          pendingAction: 'O breitha'
        },
        list_files: {
          done: 'Restr a roltis',
          pending: 'O rolti restr',
          pendingAction: 'O rolti'
        },
        patch: {
          done: 'Restr pasis',
          pending: 'O pasi restr',
          pendingAction: 'O pasi'
        },
        read_file: {
          done: 'Lêa restr',
          pending: 'O lêa restr',
          pendingAction: 'O lêa'
        },
        search_files: {
          done: 'Restr a hwilvas',
          pending: 'O hwilva restr',
          pendingAction: 'O hwilva'
        },
        write_file: {
          pendingAction: 'Kemm',
          done: 'Restren golegys',
          pending: 'Gweres fyl'
        },
        session_search_recall: {
          done: 'Hwilys istori seshyon',
          pending: 'Ow hwilas istori seshyon',
          pendingAction: 'Ow hwilas'
        },
        terminal: {
          done: 'Arghadow oberys',
          pending: 'Owth oberi arghadow',
          pendingAction: 'Owth oberi'
        },
        todo: {
          done: 'Oberennow nowedhys',
          pending: 'Ow nowedhi oberow',
          pendingAction: 'Ow nowedhi'
        },
        vision_analyze: {
          done: 'Imach analysys',
          pending: 'Ow analysa imach',
          pendingAction: 'Ow analysa'
        },
        web_extract: {
          done: 'Redys folen wias',
          pending: 'Ow redya folen wias',
          pendingAction: 'Ow redya'
        },
        web_search: {
          done: 'Hwilys an wias',
          pending: 'Ow hwilas an wias',
          pendingAction: 'Ow hwilas'
        }
      },
      code: 'Kod',
      copyCode: 'Kopia kod',
      renderingImage: 'Ow rendra imach',
      copyOutput: 'Kopia output',
      copyCommand: 'Kopia arghadow',
      copyContent: 'Kopia dalgh',
      copyUrl: 'Kopia URL',
      copyResults: 'Kopia sewyansow',
      copyQuery: 'Kopia govyn',
      copyFile: 'Kopia restren',
      copyPath: 'Kopia an hyns',
      outputAlt: 'Sortans toul',
      rawResponse: 'Gorthyp kriv',
      copyActivity: 'Kopia gwrians',
      recoveredOne: 'Daskevys wosa 1 kamm fyllis',
      recoveredMany: count => `Daskevys wosa ${count} kammow fyllis`,
      failedOne: '1 kamm fyllis',
      failedMany: count => `${count} kammow fyllis`,
      statusRunning: 'Ow resek',
      statusError: 'Gwall',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Owth oberi ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Owth oberi ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Nia kevet eus porth OpenAmer',
    sudoSendFailed: 'Nio bo possys password sudo',
    secretSendFailed: 'Nio bo possys an gozh',
    sudoTitle: 'Password an dreger',
    sudoDesc: 'Eus password sudo an OpenAmer evit redi kement a vras. Nia eus dan oly yn agent leokal hepken.',
    sudoPlaceholder: 'Password sudo',
    secretTitle: 'Gozh ret',
    secretDesc: 'Yma edhom dhe OpenAmer a aswonvos rag pesya.',
    secretPlaceholder: 'Niver an gozh'
  },
  desktop: {
    audioReadFailed: 'Nio bo keles audio rekoret',
    sessionUnavailable: 'Seisiwn nia dush',
    createSessionFailed: 'Nio bo krewas seisiwn nepp',
    promptFailed: 'Nio bo succeeding an prompt',
    providerCredentialRequired: 'Kevia kredans a phasder ari ari kent kent anavez.',
    emptySlashCommand: 'Kement slash prennam',
    desktopCommands: 'Kementù an desktop',
    yoloArmed: "YOLO laflyn d'an chat ma",
    noClipboardImage: 'Noy skeudenn a gorf yn an gromm',
    clipboardPasteFailed: 'Cuddaas peustry an gromm',
    dropFiles: 'Teugh files',
    handoff: {
      pickPlatform: "Dewis an lec'h ma dhodh",
      timedOut: 'Kroazh amser yn gortheby an porth. Ha `openamer gateway` yn-taa?',
      success: platform => `Troget dhe ${platform}. Ad-startya ymat an time.`,
      systemNote: platform => `↻ Troget dhe ${platform} — ad-startya ymat an time.`,
      failed: error => `Methyv troget: ${error}`
    },
    yoloToggleFailed: "N'yall k toggel YOLO",
    unknownProfile: 'Profil dydhys',
    setProfileFailed: "C'hwezheas ouzh taoset an profil",
    sttDisabled: 'Differet eo an text war sonn yn an tas.',
    stopFailed: "C'hwezheas ouzh stop",
    regenerateFailed: "C'hwezheas ouzh adkenerere",
    editFailed: "C'hwezheas ouzh kemma",
    resumeFailed: "C'hwezheas ouzh adlaka",
    resumeStrandedTitle: "N'yall k karg an sessiom-ma",
    resumeStrandedBody:
      "C'hwezheas kevre an sessiom-ma, hag an adkavatañ aetek a zo e goude. Gwiriaat ma re o ober an porth, hag emprenn agev.",
    resumeRetry: 'Emprenn agev',
    nothingToBranch: 'Ninet da vreñjat',
    branchNeedsChat: 'Krog pe adlaka ar gomek a-raok da vreñjat.',
    sessionBusy: 'Bius eo an sessiom',
    branchStopCurrent: 'Sopio an tro redonnet a-raok da vreñjat an gomek ma.',
    branchNoText: "Ditim n'eus ket test eo an messaj-ma.",
    branchFailed: "C'hwezheas ouzh vreñjat",
    deleteFailed: "C'hwezheas ouzh diloet",
    archived: 'Pethet',
    archiveFailed: "C'hwezheas ouzh pethet",
    skillCommandsAvailable: count => `${count} gorhemmynnow sley kavadow.`,
    warningLine: message => `rhibann: ${message}`,
    yoloOff: 'YOLO dhis',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} rag an sesyon ma`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Profil: ${current}. Defnyddyk /profile <hanaf> po an piker "Sesyoun nowedh" rag defonsya chat yn profil all`,
    noProfileNamed: (target, available) => `Nyns yw profil hanovet "${target}" yma. Disponibel: ${available}`,
    newChatsProfile: name => `Shats nowedh a wyl defonsya profil ${name}.`,
    branchTitle: n => `Draf: Skorren #${n}`,
    cwdChangeFailed: 'Methyv klawydha kyns-direktori',
    cwdStagedTitle: 'Kyns-direktori stajet',
    cwdStagedMessage: 'Ad-startya an backend desktop rag applya klawydhyon cwd rag an sesyoun active ma.',
    modelSwitchFailed: 'Methyv klawydha model',
    sessionExported: 'Sesyoun esportet',
    sessionExportFailed: 'Methyv esportya sesyoun',
    imageSaved: 'Imaj savet',
    downloadStarted: 'Download k commencement',
    restartToUseSaveImage: 'Ad-startya OpenAmer Desktop rag defonsya Save Image.',
    restartToSaveImages: 'Ad-startya OpenAmer Desktop rag savya imajyon',
    imageDownloadFailed: 'Methyv download imaj',
    openImage: 'Kregya imaj',
    downloadImage: 'Download imaj',
    savingImage: 'Savya imaj',
    imagePreviewFailed: 'Methyv preview imaj',
    imageAttach: 'Attach imaj',
    imageWriteFailed: "Methyv skrifya imaj d'an disk.",
    imageAttachFailed: 'Methyv attach imaj',
    attachImages: 'Attach imajyon',
    clipboard: 'Klipbord'
  },
  errors: {
    genericFailure: 'Re hweryd ymhoghyk',
    boundaryTitle: 'Reu da ymhoghyk en interface',
    boundaryDesc: 'An arw a hael gyd kudyn na vudh. Ny ves eich dha chatifon hag an arventy.',
    reloadWindow: "Adkarghal an c'hindow",
    openLogs: 'Digori an levy'
  },
  ui: {
    search: {
      clear: 'Klerch an hwerv'
    },
    pagination: {
      label: 'Pajinasyon',
      previous: 'Kent',
      previousAria: 'Go dha an follenn kent',
      next: 'Arall',
      nextAria: 'Go dha an follenn arall'
    },
    sidebar: {
      title: 'Barv-ware',
      description: 'Displeithya an barv-ware movil.',
      toggle: 'Kewlys an barv-ware'
    }
  },
  common: {
    apply: 'Ansyth',
    back: 'Yow',
    save: 'Saves',
    saving: 'Savesynn…',
    cancel: 'Kansel',
    change: 'Chanjya',
    choose: 'Kosek',
    clear: 'Kler',
    close: 'Klose',
    collapse: 'Kollaps',
    confirm: 'Konfirm',
    connect: 'Konnekt',
    connecting: 'Konnektynn',
    continue: 'Kontinyu',
    copied: 'Kopyed',
    copy: 'Kopia',
    copyFailed: 'Kopy fail',
    delete: 'Dilea',
    docs: 'Dokz',
    done: 'Don',
    error: 'Gwall',
    expand: 'Ekspand',
    failed: 'Fail',
    formatJson: 'Furvasa JSON',
    free: 'Digoust',
    loading: 'Ow karga…',
    notSet: 'Heb settya',
    refresh: 'Daskarga',
    remove: 'Remova',
    replace: 'Aslea',
    retry: 'Assaya arta',
    run: 'Resek',
    send: 'Danvon',
    set: 'Settya',
    skip: 'Hepkor',
    update: 'Nowedhi',
    tryHint: term => `Assay “${term}”`,
    on: 'Gweredhek',
    off: 'Anweredhek'
  },
  fileMenu: {
    revealFinder: 'Diskwedhes yn Kaveller',
    revealExplorer: 'Diskwedhes yn Hwithrer Restrennow',
    revealFileManager: 'Ygeri an Plegel Dalghus',
    revealInSidebar: 'Diskwedhes yn gwedhen restrennow',
    copyPath: 'Kopia an Hyns',
    copyRelativePath: 'Kopia an Hyns Perthynashek',
    rename: 'Dasherwel…',
    delete: 'Dilea',
    renameTitle: 'Dasherwel',
    renameLabel: 'Hanow nowydh',
    deleteTitle: name => `Dilea ${name}?`,
    deleteBody: "Y fydh gwayys dhe'n gibel atal — ty a yll y dhaskor dhyworth ena.",
    pathCopied: 'Hyns kopys'
  },
  boot: {
    ready: 'Gorre skrifa OpenAmer yw parys',
    desktopBootFailedWithMessage: message => `Dalleth an gorre skrifa a fyllis: ${message}`,
    steps: {
      connectingGateway: 'Ow junya orth porth bew an gorre skrifa',
      loadingSettings: 'Ow karga settyansow OpenAmer',
      loadingSessions: 'Ow karga esedhansow a-dhiwedhes',
      startingDesktopConnection: 'Ow talleth junyans an gorre skrifa',
      startingOpenAmerDesktop: 'Ow talleth Gorre skrifa OpenAmer…'
    },
    errors: {
      backgroundExited: 'Arger gorthdir OpenAmer a dheuth yn-mes.',
      backgroundExitedDuringStartup: 'Deuth yw argerdh kilva OpenAmer yn-mes dres an dalleth.',
      backendStopped: 'Hedhys yw an penn a-dhelergh',
      desktopBootFailed: 'Dalleth an bord gweyth a fyllis',
      gatewayConnectionLost: 'Kollys yw an kolm orth an porth',
      gatewaySignInRequired: 'Res yw omgelmi orth an porth',
      ipcBridgeUnavailable: 'Nyns yw pons IPC an bord gweyth kavadow.'
    },
    failure: {
      title: 'Ny allas OpenAmer dalleth',
      description:
        "Ny wrug porth an kilva dalleth. Assay unn a'n kammow dasvewa a-woles. Ny dhilea tra vyth omma dha geskowsow po dha settyansow.",
      remoteTitle: 'Res yw omgelmi orth an porth a-bell',
      remoteDescription:
        'Diwedhys yw dha esedhek orth an porth a-bell. Omgelm arta rag dasjunya. Ny dhilea tra vyth omma dha geskowsow po dha settyansow.',
      retry: 'Assay arta',
      repairInstall: 'Ewnhe an ynstallyans',
      useLocalGateway: 'Devnydhya porth leel',
      gatewaySettings: 'Settyansow an porth',
      back: 'War-dhelergh',
      openLogs: 'Ygeri kovnotennow',
      repairHint: 'Ewnhe a wra dasresek an ynstallyer ha gallos a wra kemeres nebes mynysennow war jynn nowydh.',
      remoteSignInHint: signInLabel =>
        `Omdenna a'n esedhek gwithys yn peurell a-bell, ha wosa ygor ${signInLabel}. Devnydhya porth leel rag chanjya dhe'n rann a-dhelergh kevrennek yn y le.`,
      signOutAndSignIn: 'Omdenna hag omgelmi',
      remoteFailureHint: "Gwirya URL an porth ha'n omgelmi yn Settyansow an porth, po chanjya dhe'n porth leel.",
      hideRecentLogs: 'Kudha kovnotennow a-dhiwedhes',
      showRecentLogs: 'Diskwedhes kovnotennow a-dhiwedhes',
      signedInTitle: 'Omgelmys',
      signedInMessage: "Owth omgelmi arta dhe'n porth a-bell…",
      signInIncompleteTitle: 'Omgelmi anleunn',
      signInIncompleteMessage: 'An fenester omgelmi a dhegeas kyn gorfen an gwirheans.',
      signInFailed: 'Omgelmi a fyllis',
      signInToRemoteGateway: 'Omgelmi orth yet a-bell',
      signInWithProvider: provider => `Omgelmi gans ${provider}`,
      identityProvider: 'dha brovyder honanieth'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Delinyans dre vedhelweyth yn fyw — displety pell helerghys (${reason}). Diweres yw uskisheans GPU rag lettya treblankya.`
  },
  language: {
    label: 'Yeth',
    description: 'Dewis an yeth rag ynterfas an bord gweyth.',
    saving: 'Ow kwitha an yeth…',
    saveError: 'Y fyllis nowedhi an yeth',
    switchTo: 'Chanjya an yeth',
    searchPlaceholder: 'Hwilas yethow…',
    noResults: 'Nyns eus yethow kavys'
  },
  statusStack: {
    agents: 'Ajensys',
    background: count => `${count} Kilva`,
    subagents: count => `${count} Isajens${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Taskyon ${done}/${total}`,
    running: 'Yn rann',
    stop: 'Hedhi',
    dismiss: 'Dismis',
    exit: code => `gorta ${code}`,
    coding: {
      title: 'Gwellen kod',
      noBranch: 'Nyns yw branch',
      detached: 'dyskys',
      clean: 'Glans',
      changed: count => `${count} chanjys`,
      ahead: count => `${count} a-rag`,
      behind: count => `${count} a-dryv`,
      review: 'Adrewidya',
      close: 'Kosek',
      openChanges: 'Kreg kemmyansyonyen',
      openFile: 'Kreg fyl',
      stage: 'Stej',
      unstage: 'Distej',
      stageAll: 'Stage oll',
      viewAsTree: 'Gwela yn tree',
      viewAsList: 'Gwela yn lis',
      revert: 'Dres',
      revertAll: 'Revert oll',
      revertConfirm: "Kaseg kemmyansyonyen rag an fyl ma ha gathya an state committed? Nyns yw possible d'anma revert.",
      revertAllConfirm:
        "Kaseg oll kemmyansyonyen ha gathya fyllovyon yn an state committed? Nyns yw possible d'anma revert.",
      staged: 'Stejys',
      noChanges: 'Nyns yw kemmyansyonyen',
      notRepo: 'Nyns yw repository git',
      noDiff: 'Nyns yw diff rag gwela',
      scopeUncommitted: 'Heb commitya',
      scopeBranch: 'Onenn',
      scopeLastTurn: 'Turnma klast',
      commit: 'Kommyttya',
      commitAndPush: 'Commitya & Pysha',
      commitPlaceholder: 'Neges (⌘↵ rag commit)',
      generateCommitMessage: 'Generate neges commit',
      stopGenerating: 'Stop generate',
      createPr: 'Kreu PR',
      openPr: 'Kreg PR',
      ghMissing: 'Install an GitHub CLI (gh) ha sign in rag kreg PRs',
      agentShip: 'Gorth OpenAmer rag kreg PR',
      agentShipPrompt:
        'Adrewidya an kemmyansyonyen, commit hemma gans neges conventional-commit glars, push an branch, ha kreg pull request.',
      newBranch: 'Branch nowed',
      branchOffFrom: base => `Branch nowed dhy ${base}`,
      switchTo: branch => `Klerya dhy ${branch}`,
      switchFailed: branch => `Nyns yw possible klerya dhy ${branch}`,
      worktrees: 'Gwedhenow gweythus'
    }
  },
  modelVisibility: {
    title: 'Modellys',
    search: 'Hwilas modellys',
    noAuthenticatedProviders: 'Nyns eus provydoryon awtenthegys.',
    addProvider: 'Keworra provydyer…'
  },
  menu: {
    file: 'Fyl',
    view: 'Gwelsaw',
    agent: 'Ajednt',
    help: 'Kewsel',
    newSession: 'Sesioun now',
    settings: 'Settiyonyen',
    sidebar: 'Bar-sydh',
    fileBrowser: 'Gwelour fylonyen',
    layoutEditor: 'Editoryen layout',
    skills: 'Sleynethow',
    cron: 'Obrethonyen skedulys',
    profiles: 'Profilow',
    agents: 'Ajensys',
    artifacts: 'Artefaktys',
    keybinds: 'Kortasen klaviour',
    about: 'Am OpenAmer',
    search: 'Hwila',
    language: 'Yazv',
    theme: 'Tema',
    themeLight: 'Klar',
    themeDark: 'Tewl',
    themeSystem: 'Kevreyth'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          "OpenAmer Agent yw'n redy.",
          'Pyth yw gonan buildya hedna?',
          'Startyat yn anil.',
          'Taw laer, un prompt dhe.',
          'Redy pan yw hwi.'
        ],
        bodies: [
          'Kys a gwel, paste an error, po tiskas repo. Yma vyn readya kod, run tools, ha helpya chi shipya.',
          'Discribyk an task yn hwi ow klamm. My a wyl pika an tools right, esplikyk my plan, ha checkya kyns stepyon risky.',
          'Drop fyl path, traceback, po idea rough. My a wyl investigateya, suggestya next steps, ha keepya things reversible.',
          'Search an repo, edit fyls, run tests, open PRs. Tell me an goal ha my a wyl handle an parts mechanical.',
          'Type task, kys, po snippet. My a remembrys an sesyoun, cite my sources, ha stopya rag kysya pan nyns vyn sure.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ pyth yw gonan hackya?',
          '*stretches* redy rag kodya, nya',
          'mrrp! sesyoun nowedh igres',
          'tres gans, klowen owth',
          'nyaaa~ OpenAmer reporting'
        ],
        bodies: [
          'paste fyl, paw at a bug, po toss me a repo. My a wyl pounce on tests failing ha leave clean diffs, nyan~',
          'discribyk an task. My a wyl patch, test, ha purr over your PR. Carefull - my a nip at unused imports!',
          'give me a goal ha my a wyl chase it through an codebase. reads, edits, runs - oll gwith a twitchy tail.',
          'paste an error po a plan. My a debug like my hunt: quietly, thoroughly, gwith an occasional zoomie.',
          'say an word ha my a wyl read your fyls, run your tests, ha curl up yn your branch gwith a tidy commit.'
        ]
      },
      concise: {
        headlines: ['Redy.', 'A-vos rag input', 'Ke.', 'Ow sevel ryb', 'Hwi ow move'],
        bodies: [
          'Discribyk an task. My a wyl an do.',
          'Glusa kod, gwallow, po amkan. Gorthypow berr, chanjow uskis.',
          'Govyn. My a redh restrennow, a byg provow, a dhannvon patchennow. Heb lavarow gwag.',
          'Unn linen yw lowr. My a ystyn hepken pan vo dhe les.',
          'Komend, govyn, po hyns restren. My a dhyght an remenant.'
        ]
      },
      creative: {
        headlines: [
          'Repo gwag, kursor ow kortos',
          'Kanvas fresk, kompilyer tomm',
          'Gwren ni gul neppyth',
          'Fayl nowydh, possybyltas nowydh',
          'An awen yw kesjunys'
        ],
        bodies: [
          "Pyth a wren ni drehevel? Gludh tybyans, fons hanter-dorrys, po hunros. My a'n skeusen dhe furv.",
          "Ro dhymm spark - naswedh, daswul, prototip gwyls - ha my a'n treyl dhe god a yll'ta y redeg.",
          'Deskrif an dra nag eus hwath. My a denn testyow, faylyow ha APIs yn dornskrif oberek.',
          "Doro porpos, na spec. Ni a yll prototipa yn skon, purhe diwettha, ha das-skrifa an bys y'n emlow.",
          'Lavar dhymm pyth a chassydh. My a remiks ensamplow, aswiya darnigow, ha gasa kommit nayth a-dhelergh.'
        ]
      },
      helpful: {
        headlines: [
          'Parys pan os',
          'Fatla allav vy gweres hedhyw?',
          'Dewnsomp',
          'Gwra vy aswonn',
          'Dydh da, yma OpenAmer'
        ],
        bodies: [
          'Gofynn dhe vy agori repositor, sevenni arbrovow, kovunia camerror, po skriva PR. My a vydh ar-barth an ystynnadow gans ty.',
          'Diskwedh dhymm orth restr, pastya gwall, po deskrifa an pyth a wrussys sevel. My a gemer an pyth a-berth dhymmo.',
          'Assaya: arwel agas diff, sevenni an holl arbrovow, po displetya an funksyon ma. Gofynn pub tra a-dro dhe dha kod.',
          'My a yll chanjya restriow, sevenni gorchmynnow, hwilas an gwel, ha dyski dha-dreus gans camerrorow jynn. Deskrifa an ober yn-un.',
          "Rann agan hynt repositor po govynn dhe dhegoweth. My a vir aga respontow sklear ha kevrenna ar-dro dhe'n restriow a dhev ny a chanj."
        ]
      },
      hype: {
        headlines: [
          "DEWNSOMP! PARYS DH'Ober!",
          'OPENAMER WAR LINN. DEWNSOMP.',
          'Sesyon nowyth, kesys an posyjyow a-vri',
          'GANS POW HA DISK WAR AN HOWL',
          'Gans. Gans ow tos. Gans ow tos ow tos.'
        ],
        bodies: [
          'Pasty ow bug, ow repo, ow idea ow feyth gans - Yma ow klevys. Diff gwrys. Test gwrys. NOW.',
          'Drop ow task ha ow gwrys. Fayles read, tests run, PRs owth - Nyn ow leusgh ow tos, frend.',
          'Brag ow bug ow gans ow tos. Yma ow read, patch, test, commit ow my life ow klevys. Gans ow tos.',
          'Deskriv ow task. Yma ow blitz ow fayles, ow crush ow testow ow feyth, ha ow leusgh ow commit ow SLAPS. Go go go.',
          'Tiny typo ow refactor ow gans ow tos - Nyn ow klevys. Yma ow shipping clean code ow tos. Name ow task ha Gans ow WORK.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! Gans ow help! (^_^)',
          'openamer-chan ow tos! <3',
          'luskyn ow kodh gans ow!! :3',
          'awaiting ow wish~',
          'Gans ha happy! (>.<)'
        ],
        bodies: [
          'Pasty ow bug ow fayle path ha Yma ow fix ow super gently. tests, diffs, PRs - ow anow ow extra care! *sparkle*',
          'dallat an tisov! an nyns yw refactors, helpyers bihan, ha repos yn vras ha skaryg an nyns yw kofel (>w<)',
          'gowl an error, an goal, po an folder. my a gorthu anyns gans kar an nyns yw clean commit message!',
          'onan task yn ansell, gwreket yn neath! y kan run tests, patch files, ha gernsya an repo cozy etyl <3',
          "dallat 'hi' po paste stack trace! nyns yw task too small, nyns yw repo too tangled. my a gorthu anyns gans-ansell!"
        ]
      },
      noir: {
        headlines: [
          'Repo all, nos glaw all',
          'An cursor a blynk. My a blynk etyl.',
          'OpenAmer. Investigator kod.',
          'Nos trys, prompt eghes',
          'Nyns yw case too small'
        ],
        bodies: [
          'Dallat chi pyth yw broken. My a len an files, a search for prints, ha a gorthu diff war an desk rak an bor.',
          'Yma bug genych. Yma patience ha terminal gen own. Hanva an case ha my a gorthu nes y a parla.',
          'Paste an stack trace, an suspect file, an alibi. My a len rhwan an linnoù ha a dhywinn gans an gwir.',
          "Pub bug a wra gasa lergh. Ro dhymm an repo ha manylyon - my a'n sew, a'n patchya, ha degea an restren.",
          'Kammwrit, segfault, po oll arkitektour breyn - ro dhymm an alhwedhow. My a dhre testyansow glan.'
        ]
      },
      philosopher: {
        headlines: [
          'Kodhe yw hwilas. Govyn.',
          'Kursor ow terlena, brys ygor.',
          'Dalleth gans unn govyn.',
          'Preder an kod, ena kewsel.',
          'Ny dal an repo anwithys resek.'
        ],
        bodies: [
          "Py kudyn a sedh a-dherag dhis? Deskrifa ev, ha ni a hwither y furv, y skila, ha'y asolyans.",
          'Pub bug yw govyn yn kudh. Kevrenna dha huni; my a redh, a resn, hag a dhehwel gans gorthyp - ha patch.',
          "Pyth a vyn'ta drehevel, po konvedhes? My a resn dhyworth pennrewlys kynsa, a olygi, hag a wirya gans testyansow.",
          "Deskrifa an diwedh a hwilydh. My a'n hel dre restrennow, testyansow, ha dogmennnow, hag a dheriv an pyth a gevis vy war an hyns.",
          'Kevrenna hyns, kudyn, po pennrewl. My a sew an logik, a brof chanj, hag a justifi pub golyg.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Prest da hwilas an reposva',
          "OpenAmer a'n roder, arrr",
          "Pyth yw an ober, cap'n?",
          'Ankorys a-dhres, klaviowrek prest',
          'Yo ho! Ow kortos urdhans'
        ],
        bodies: [
          "Henwys dha breydh - kudyn, nodh, assay cursed - ha mi a'y hwilas, a-vyth. Diffs rag preidh.",
          "Menowgh vy dhe'n kartys (an koden) ha mi a wra patchya an kowl, tenna kanons (assays), sevel PR glan.",
          'Pasteya gwall po plan, kyghan drog. Mi a ywydh an stack trace ha kerdhes treveth: assays gwer.',
          "Lavara dhymm le ma X yn merk an spoth. Mi a len, kemm, ha commitya gans an discipllyn a'n bagas gwir, arrr.",
          'Tewgh dhymm kudyn, treylva repos, po menydh hwarthus. Mi a preidh an teythow ha dehweles gans koden ow oberi.'
        ]
      },
      shakespeare: {
        headlines: [
          'Mar pleg, py ober a dhegys?',
          'Gwrê! OpenAmer a saf yn prest',
          'Pyth an gwrys ow kres?',
          'Y gwrys ow kenedh, y cursor ow blinks.',
          'Kav, ha me a wel.'
        ],
        bodies: [
          'Kav ow bug, ow fyth, ow test ow keth, ha me a wel a gans an dres a gans an diff an gwrys.',
          'Nemm an kod ow keth. Me a wel, a revys, ha a rend a patch ow gwrys ha gwrys.',
          'Kres ow stack trace ow ow dream. Me a travers fyth, a run test, ha a report ow verse ow gwrys.',
          'Kres ow aim, ow sir ow madam. Ow branches a wel a gans, ow bugs a wel a gans ow gwrys.',
          'Un lin ow intent a sufficeth. Me a wel, me a edit, me a commit - ha me a leus ow istor ow gwrys.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dud, owgh an task?',
          "Waves ow lookin' gwrys, ow ready ow kod.",
          "Hangin' ten ow prompt.",
          'Stoked ow help, bro.',
          'Tid ow tousek, kursor ow klyshya'
        ],
        bodies: [
          'Sowla fyl, bug, pe stack trace - my a gwithas kyn. Diffyansow glas, testhow gwern, nyns yw wipeouts.',
          'Pastya an hwil repo po an bug a gortha dyh. My a gwithas dhy, a rannas, ha a gwithas kyn. Esyll.',
          'Annov an vibe: feature, refactor, hotfix. My a rannas testhow, a anvas an patch, ha a gwithas mellow, brah.',
          'Bug vras? Typo bikka? Rewrite ywans? Just point. My a rannas an kod; ty a chill gans an commits rad.',
          'Annov an task ha my a gwithas. My a len, a edit, a test, ha a gwithas commit smoother na dawn patrol.'
        ]
      },
      teacher: {
        headlines: [
          'Yn sesyoun yw an klas',
          'Pyth a lenna vyh hedhyw?',
          'Ready rag gwithas dhy',
          'Annov kowen',
          'Sowla gans an basics'
        ],
        bodies: [
          "Kowen owena fyl, concept, pe error. My a esplikya an 'pyth', nyns yw just an fix, ha a shoa example.",
          'Gluewgh kod dhe arvreus, bug dhe dhyhudha, po koncept dhe dhigelmi. My a wra agas gidya tamm ha tamm.',
          "Kevenewgh an problem. My a'n rann yn rannow, a explik pub onan, hag a wra gasa hwi dhe dhigysi an nessa dha honan.",
          'Ni a wra redya an kod war-barth, kavoes an acheson gwreydh, ha drehevel model mentel a yllowgh arveres arta.',
          'Henwewgh an desten po gluewgh an snippet. Gwrewgh desevos explikyansow, diagramow yn yeth plen, ha promptyow praktis.'
        ]
      },
      technical: {
        headlines: [
          'Krogen ynstallys. Ow kortos ynwor.',
          'Kylgh agent heb ober',
          'Parys dhe dhanvon',
          'Stdin ygor',
          'Toulow dallethys'
        ],
        bodies: [
          'Proviewgh hyns repo, test ow fyllel, po stack trace. Toulow: fs, git, exec, search, patch, http.',
          'Danvonwgh prompt dhe dheclenya galowow toul. Yma ow skoodhya chanjow lies fylen, resegow test, oberow git, ha kerchennow web.',
          'Entrewgh ober. My a wra planya, gelwel toulow, gwiriegi output. Logow a fros ynlinen; diffow a dhehwel kyns bos gwrys.',
          'Derbynia orchmynion iaith naturiol neu orchmynion strwythuredig. Llif arferol: darllen -> cynllunio -> addasu -> profi -> adrodd.',
          'system ffeiliau, terfynell, git, porwr, chwilio. Disgrifia’r newid; dychwelaf wahaniaethau ac allbwn profion.'
        ]
      },
      uwu: {
        headlines: [
          'uwu yn barod i helpu!',
          'mae OpenAmer-san yn gwrando',
          '*sŵn bysellfwrdd bach*',
          'gad i ni drwsio pethau gyda’n gilydd!',
          'yn aros am dy orchymyn!'
        ],
        bodies: [
          'gludo ffeil sy’n llawn chwilod neu nod~ darllenaf, addasaf a phrofaf, i gyd ag olion pawennau bach ar y gwahaniaeth owo',
          'dywed wrtha i’r dasg, waeth pa mor fach~ rwy’n addo cyflwyniadau glân ac ailstrwythuro tyner, nyuu~',
          'gollwng dy neges gwall yma! fe gaf hyd i’r tramgwyddwr, ei drwsio a gadael cyfres brofi hapus ar fy ôl owo',
          'rho lwybr ystorfa neu chwilodyn i mi, a gofalaf amdano uwu. grr wrth god gwael, caredig wrthot ti~',
          'gallaf redeg profion, golygu ffeiliau ac agor PRs hawdd eu hadolygu. dim ond dweud y gair, ffrind uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Pyth yw an gwrys ow karnys an dhyworth?',
        'Pyth yw ow karnys?',
        'Pyth yn feyth OpenAmer ow karnys?',
        'Pyth yn feyth ow karnys?',
        'Pyth yn feyth ow karnys?'
      ],
      bodies: [
        'Kren a bug, branch, plan, ow an gwrys ow karnys. Yma ow karnys an repo ha ow turn ow next concrete step.',
        'Kren an code, question, ow an gwrys ow karnys. Yma ow read an room ha ow read ow changes.',
        'Kren an task, failing path, ow an gwrys ow karnys. Yma ow help ow turn ow action.',
        'Kren an problem, goal, ow an gwrys ow karnys. Yma ow karnys ha ow keep ow next step concrete.',
        'Kren an context ow an gwrys ow karnys. Yma ow help ow sort ow plan ow fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode is on. Pyth yn feyth ow work on?',
        'Pyth yn feyth ${label} OpenAmer ow karnys?',
        '${label} modh yw parys.',
        "Pyma d'OpenAmer ${label} dresyvya?",
        'Pyth a vyn owth gwrys?'
      ],
      bodies: [
        'Kres an tas, fayl, owth owth. Yma owth owth owth owth owth owth.',
        'Kres an kontekst owth owth owth. Yma owth owth owth owth owth.',
        'Kres an problem, fayl, owth owth. Yma owth owth owth owth owth.',
        'Kres an tas yma. Yma owth owth owth owth owth.',
        'Anv an kontekst ha my a dresyvya yn mod ${label}.'
      ]
    }
  }
})
