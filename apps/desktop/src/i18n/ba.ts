import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ba — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ba = defineLocale({
  common: {
    apply: 'Ҡулланыу',
    back: 'Артҡа',
    save: 'Һаҡлау',
    saving: 'Һаҡлана…',
    cancel: 'Кире ҡағыу',
    change: 'Үҙгәртеү',
    choose: 'Һайлау',
    clear: 'Таҙартыу',
    close: 'Ябыу',
    collapse: 'Йыйыу',
    confirm: 'Раҫлау',
    connect: 'Тоташтырыу',
    connecting: 'Тоташтырыла…',
    continue: 'Дауам итеү',
    copied: 'Күсерелде',
    copy: 'Күсереү',
    copyFailed: 'Күсереп булманы',
    delete: 'Юйыу',
    docs: 'Документтар',
    done: 'Әҙер',
    error: 'Хата',
    expand: 'Йәйеү',
    failed: 'Уңышһыҙ',
    formatJson: 'JSON форматлау',
    free: 'Түләүһеҙ',
    loading: 'Йөкләнә…',
    notSet: 'Ҡуйылмаған',
    refresh: 'Яңыртыу',
    remove: 'Юйыу',
    replace: 'Алмаштырыу',
    retry: 'Ҡабатлау',
    run: 'Эшләтеү',
    send: 'Ебәреү',
    set: 'Билдәләү',
    skip: 'Үткәреү',
    update: 'Яңыртыу',
    tryHint: term => `Probajte „${term}“`,
    on: 'Ҡабыҙылған',
    off: 'Һүндерелгән'
  },
  fileMenu: {
    revealFinder: 'Finder-ҙа күрһәтеү',
    revealExplorer: 'File Explorer-ҙа күрһәтеү',
    revealFileManager: 'Иҫәпләүсе фолдерны ачыу',
    revealInSidebar: 'Файл ағаһында күрсәтәү',
    copyPath: 'Йолны көйләү',
    copyRelativePath: 'Нисби йолны көйләү',
    rename: 'Йөҙләү…',
    delete: 'Үсәү',
    renameTitle: 'Йөҙләү',
    renameLabel: 'Яңы исем',
    deleteTitle: name => `Obrisati ${name}?`,
    deleteBody: 'Бу кошмакка көчәреләсек — һеҙ аны икенаннан кайтаруҙға мөмкин.',
    pathCopied: 'Йол көйләнгән'
  },
  boot: {
    ready: 'OpenAmer Desktop һөҙөмлө',
    desktopBootFailedWithMessage: message => `Boot desktopa nije uspio: ${message}`,
    steps: {
      connectingGateway: 'Тик урынлыҡ стол шлюзға уланыу',
      loadingSettings: 'OpenAmer настройкаларын юклау',
      loadingSessions: 'Яҡын сессиялар юклап булыр',
      startingDesktopConnection: 'Стол уланыусы башлап булыр',
      startingOpenAmerDesktop: 'OpenAmer Desktop башлап булыр…'
    },
    errors: {
      backgroundExited: 'OpenAmer фон процессе тотоусы.',
      backgroundExitedDuringStartup: 'OpenAmer фон процессе башлау һөйләсе тотоусы.',
      backendStopped: 'Бэкенд тотоусы',
      desktopBootFailed: 'Стол башлаусы биклеген',
      gatewayConnectionLost: 'Шлюзға тоташыу өҙөлдө',
      gatewaySignInRequired: 'Шлюзға инеү талап ителә',
      ipcBridgeUnavailable: 'Эш өҫтәле IPC күпере эшләмәй.'
    },
    failure: {
      title: 'OpenAmer эшләй алманы',
      description:
        'Фон шлюзы эшләп китмәне. Түбәндәге тергеҙеү аҙымдарының береһен һынап ҡарағыҙ. Бында бер нәмә лә чаттарығыҙҙы йәки көйләүҙәрегеҙҙе юймай.',
      remoteTitle: 'Алыҫ шлюзға инеү талап ителә',
      remoteDescription:
        'Алыҫ шлюз сеансығыҙ тамамланды. Яңынан тоташыу өсөн ҡабат инегеҙ. Бында бер нәмә лә чаттарығыҙҙы йәки көйләүҙәрегеҙҙе юймай.',
      retry: 'Ҡабатлау',
      repairInstall: 'Урнатыуҙы төҙәтеү',
      useLocalGateway: 'Урындағы шлюзды ҡулланыу',
      gatewaySettings: 'Шлюз көйләүҙәре',
      back: 'Артҡа',
      openLogs: 'Яҙмаларҙы асыу',
      repairHint: 'Төҙәтеү урынлаштырыусыны ҡабат эшләтә һәм яңы машинала бер нисә минут ваҡыт алырға мөмкин.',
      remoteSignInHint: signInLabel =>
        `Odjavljuje se iz sačuvanih udaljenih sesija pretraživača, zatim otvara ${signInLabel}. Koristite lokalni gateway za prebacivanje na ugrađeni backend.`,
      signOutAndSignIn: 'Сығыу һәм инеү',
      remoteFailureHint: 'Шлюз URL-ын һәм инеүҙе Шлюз көйләүҙәрендә тикшерегеҙ, йәки урындағы шлюзға күсегеҙ.',
      hideRecentLogs: 'Һуңғы яҙмаларҙы йәшереү',
      showRecentLogs: 'Һуңғы яҙмаларҙы күрһәтеү',
      signedInTitle: 'Инеү башҡарылды',
      signedInMessage: 'Алыҫ шлюзға ҡабат тоташыу…',
      signInIncompleteTitle: 'Инеү тамамланмаған',
      signInIncompleteMessage: 'Инеү тәҙрәһе аутентификация тамамланғансы ябылды.',
      signInFailed: 'Инеү уңышһыҙ',
      signInToRemoteGateway: 'Алыҫ шлюзға инеү',
      signInWithProvider: provider => `Prijavite se putem ${provider}`,
      identityProvider: 'Һеҙҙең шәхес провайдерығыҙ'
    }
  },
  notifications: {
    region: 'Белдереүҙәр',
    hide: 'Йәшереү',
    show: 'Күрһәтеү',
    more: count => `Još ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Барыһын да таҙартыу',
    dismiss: 'Белдереүҙе ябыу',
    details: 'Ентеклеләр',
    copyDetail: 'Ентекләүҙе күсереү',
    copyDetailFailed: 'Белдереү ентекләүен күсереп булманы',
    backendOutOfDateTitle: 'Backend иҫке',
    backendOutOfDateMessage:
      'Һеҙҙең OpenAmer backend был десктоп өсөн төҙөлгән версиянан иҫке һәм дөрөҫ эшләмәҫкә мөмкин. Уларҙы тура килтереү өсөн яңыртығыҙ.',
    installMethodUnsupportedTitle: 'Хуплауланмаған урынлаштырыу ысулы',
    updateOpenAmer: 'OpenAmer яңыртыу',
    updateReadyTitle: 'Яңыртыу әҙер',
    updateReadyMessage: count => `Dostupna ${count} nova izmjena${count === 1 ? '' : 's'}.`,
    seeWhatsNew: 'Яңылыҡтарҙы ҡарау',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT өсөн ELEVENLABS_API_KEY кәрәк.',
      elevenLabsRejectedKey: 'ElevenLabs API асҡысын кире ҡаҡты (401).',
      gatewayAuthFailed: 'Шлюз аутентификацияһы уңышһыҙ — API_SERVER_KEY тикшерегеҙ.',
      methodNotAllowed:
        'Эш өҫтәле бэкенды был һорауҙы кире ҡаҡты (405 Method Not Allowed). OpenAmer Desktop-ты яңынан ҡуҙғатып ҡарағыҙ.',
      microphonePermission: 'Микрофон рөхсәте кире ҡағылды.',
      openaiRejectedApiKey: 'OpenAI API асҡысын кире ҡаҡты.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI je odbio API ključ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS өсөн VOICE_TOOLS_OPENAI_KEY йәки OPENAI_API_KEY кәрәк.'
    },
    voice: {
      configureSpeechToText: 'Тауыш режимын ҡулланыу өсөн телдән текстҡа әйләндереүҙе көйләгеҙ.',
      couldNotStartSession: 'Тауыш сессияһын башлап булманы.',
      microphoneAccessDenied: 'Микрофонға инеү тыйылды.',
      microphoneConstraintsUnsupported: 'Был ҡоролма микрофон сикләүҙәрен хупламай.',
      microphoneFailed: 'Микрофон хатаһы.',
      microphoneInUse: 'Микрофонды башҡа ҡушымта ҡуллана.',
      microphonePermissionDenied: 'Микрофон рөхсәте кире ҡағылды.',
      microphoneStartFailed: 'Микрофондан яҙҙырыуҙы башлап булманы.',
      microphoneUnsupported: 'Был эшләү мөхите микрофондан яҙҙырыуҙы хупламай.',
      noMicrophone: 'Микрофон табылманы.',
      noSpeechDetected: 'Телмәр табылманы.',
      playbackFailed: 'Тауышты уйнатыу хатаһы.',
      recordingFailed: 'Тауыш яҙҙырыу хатаһы.',
      transcriptionFailed: 'Тауышты текстҡа әйләндереү хатаһы.',
      transcriptionUnavailable: 'Тауышты текстҡа күсереү әлегә мөмкин түгел.',
      tryRecordingAgain: 'Яңынан яҙып ҡарағыҙ.',
      unavailable: 'Тауыш ҡулланылмай'
    },
    native: {
      approvalTitle: 'Раҫлау кәрәк',
      approveAction: 'Раҫлау',
      rejectAction: 'Кире ҡағыу',
      inputTitle: 'Индереү кәрәк',
      inputBody: 'OpenAmer һеҙҙең яуабығыҙҙы көтә.',
      turnDoneTitle: 'OpenAmer тамамланды',
      turnDoneBody: 'Яуап әҙер.',
      turnErrorTitle: 'Әңгәмә уңышһыҙ',
      backgroundDoneTitle: 'Фон бурысы тамамланды',
      backgroundFailedTitle: 'Фон бурысы уңышһыҙ',
      creditsTitle: 'Кредиттар'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Softversko renderiranje aktivno — detektovan udaljeni ekran (${reason}). GPU ubrzanje je onemogućeno kako bi se spriječilo treperenje.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредиттары бөттө',
    titleProvider: provider => `Nema kredita — ${provider}`,
    fallbackMessage: 'Иҫәп яҙмағыҙҙа кредиттар бөттө. Дауам итеү өсөн кредиттар өҫтәгеҙ.',
    openBilling: 'Түләүҙәрҙе асыу',
    addCredits: 'Кредиттар өҫтәү',
    dismiss: 'Ябыу'
  },
  titlebar: {
    hideSidebar: 'Ҡабырға панелде йәшереү',
    showSidebar: 'Ҡабырға панелен күрһәтеү',
    search: 'Эҙләү',
    searchTitle: 'Сессияларҙы, күренештәрҙе һәм ғәмәлдәрҙе эҙләү',
    swapSidebarSides: 'Ҡабырға панеленең яҡтарын алмаштырыу',
    swapSidebarSidesTitle: 'Сессиялар менән файл браузеры яҡтарын алмаштырыу',
    hideRightSidebar: 'Уң ҡабырға панелен йәшереү',
    showRightSidebar: 'Уң ҡабырға панелен күрһәтеү',
    muteHaptics: 'Тактиль кире бәйләнеште һүндереү',
    unmuteHaptics: 'Тактиль кире бәйләнеште ҡабыҙыу',
    openSettings: 'Көйләүҙәрҙе асыу',
    openStarmap: 'Хәтер графын асыу',
    openKeybinds: 'Клавиатура ҡыҫҡа юлдары',
    layoutEditor: 'Макет редакторы',
    layoutEditorTitle: 'Компоновка редакторы — ⌘ баҫыу компоновканы ташлай',
    minimize: 'Бәләкәйләтеү',
    maximize: 'Ҙурайтыу',
    closeWindow: 'Ябыу'
  },
  keybinds: {
    title: 'Клавиатура ҡыҫҡа юлдары',
    subtitle: open => `Kliknite prečicu da je ponovo dodijelite · ${open} ponovo otvara ovaj panel.`,
    search: 'Ҡыҫҡа юлдарҙы эҙләү…',
    rebind: 'Яңынан бәйләү',
    reset: 'Ғәҙәттәгесә тергеҙеү',
    resetAll: 'Барыһын да тергеҙеү',
    pressKey: 'Клавиша баҫығыҙ…',
    set: 'белдереү',
    conflictWith: label => `Također dodijeljeno na „${label}“`,
    categories: {
      composer: 'Композитор',
      profiles: 'Профильдар',
      session: 'Сессия',
      navigation: 'Навигация',
      view: 'Көрүнәш'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатура кыскартамаларын ачу',
      'nav.commandPalette': 'Буйрук палитрасын ачу',
      'nav.commandCenter': 'Буйрук центрын ачу',
      'nav.settings': 'Настройкаларны ачу',
      'nav.profiles': 'Профильдарны ачу',
      'nav.skills': 'Көникмәләрне ачу',
      'nav.messaging': 'Хабарлашмаларны ачу',
      'nav.artifacts': 'Артефактларны ачу',
      'nav.cron': 'Рейсәттәге ишләрне ачу',
      'nav.agents': 'Агентларны ачу',
      'session.new': 'Яңа сессия',
      'session.newTab': 'Яңа сессия вкладкасы',
      'session.newWindow': 'Яңа терезе',
      'session.next': 'Келесе сессия',
      'session.prev': 'Үткән сессия',
      'session.slot.1': 'Һуңғы 1-се сессияға күсеү',
      'session.slot.2': 'Һуңғы 2-се сессияға күсеү',
      'session.slot.3': 'Һуңғы 3-се сессияға күсеү',
      'session.slot.4': 'Һуңғы 4-се сессияға күсеү',
      'session.slot.5': 'Һуңғы 5-се сессияға күсеү',
      'session.slot.6': 'Һуңғы 6-се сессияға күсеү',
      'session.slot.7': 'Һуңғы 7-се сессияға күсеү',
      'session.slot.8': 'Һуңғы 8-се сессияға күсеү',
      'session.slot.9': 'Һуңғы 9-се сессияға күсеү',
      'session.focusSearch': 'Сессияларҙы эҙләү',
      'session.togglePin': 'Ағымдағы сессияны ҡаҙау / ҡаҙауҙан сығарыу',
      'workspace.newWorktree': 'Яңы эш ағасы',
      'composer.focus': 'Композерға фокус',
      'composer.modelPicker': 'Модель һайлағысты асыу',
      'composer.voice': 'Тауышлы һөйләшеүҙе башлау / туҡтатыу',
      'view.toggleSidebar': 'Сессиялар ян панелен күсереү',
      'view.toggleRightSidebar': 'Файл ҡараусыны күсереү',
      'view.toggleReview': 'Тикшереү панелен күсереү',
      'view.showFiles': 'Файл ҡараусыны күрһәтеү',
      'view.showTerminal': 'Терминалды күрһәтеү/йәшереү',
      'view.newTerminal': 'Яңы терминал',
      'view.nextTerminal': 'Киләһе терминал',
      'view.prevTerminal': 'Элекке терминал',
      'view.closeTerminal': 'Терминалды ябыу',
      'view.terminalSelection': 'Терминалда һайланғанды композерға ебәреү',
      'view.closeTab': 'Табты ябыу',
      'view.reopenTab': 'Ябылған табты ҡабат асыу',
      'view.flipPanes': 'Ҡаптал панелдең яҡтарын алмаштырыу',
      'appearance.toggleMode': 'Яҡты/ҡара режимды күсереү',
      'profile.default': 'Стандарт профилгә күсеү',
      'profile.switch.1': '1-се профилгә күсеү',
      'profile.switch.2': '2-се профилгә күсеү',
      'profile.switch.3': '3-сө профилгә күсеү',
      'profile.switch.4': '4-се профилгә күсеү',
      'profile.switch.5': '5-се профилгә күсеү',
      'profile.switch.6': '6-сы профилгә күсеү',
      'profile.switch.7': '7-се профилгә күсеү',
      'profile.switch.8': '8-се профилгә күсеү',
      'profile.switch.9': '9-сы профилгә күсеү',
      'profile.switch.10': '10-сы профилгә күсеү',
      'profile.switch.11': '11-се профилгә күсеү',
      'profile.switch.12': '12-се профилгә күсеү',
      'profile.switch.13': '13-сө профилгә күсеү',
      'profile.switch.14': '14-се профилгә күсеү',
      'profile.switch.15': '15-се профилгә күсеү',
      'profile.switch.16': '16-сы профилгә күсеү',
      'profile.switch.17': '17-се профилгә күсеү',
      'profile.switch.18': '18-се профилгә күсеү',
      'profile.next': 'Киләһе профиль',
      'profile.prev': 'Алдағы профиль',
      'profile.toggleAll': 'Бөтә профилдәр күренешен алмаштырыу',
      'profile.create': 'Профиль булдырыу',
      'composer.send': 'Хәбәр ебәреү',
      'composer.newline': 'Яңы юл өҫтәү',
      'composer.steer': 'Барыусы әйләнеште йүнәлтеү',
      'composer.queue': 'Хәбәрҙе сиратҡа ҡуйыу',
      'composer.sendQueued': 'Сираттағы киләһе әйләнеште ебәреү',
      'composer.mention': 'Файлдар, папкалар, URL-дарға һылтанма',
      'composer.slash': 'Слэш командалар палитраһы',
      'composer.help': 'Тиҙ ярҙам',
      'composer.history': 'Поповер / тарихты әйләндереү',
      'composer.cancel': 'Поповерҙы ябыу · башҡарыуҙы туҡтатыу'
    }
  },
  language: {
    label: 'Тел',
    description: 'Эш өҫтәле интерфейсы өсөн телде һайлағыҙ.',
    saving: 'Тел һаҡлана…',
    saveError: 'Телде яңыртыу уңышһыҙ булды',
    switchTo: 'Телде алмаштырыу',
    searchPlaceholder: 'Телдәрҙе эҙләү…',
    noResults: 'Телдәр табылманы'
  },
  settings: {
    closeSettings: 'Көйләүҙәрҙе ябыу',
    exportConfig: 'Конфигурацияны экспортлау',
    importConfig: 'Конфигурацияны импортлау',
    resetToDefaults: 'Ғәҙәти көйгә ҡайтарыу',
    resetConfirm: 'Барлыҡ көйләүҙәрҙе OpenAmer ғәҙәти көйөнә ҡайтарырғамы?',
    exportFailed: 'Экспортлау уңышһыҙ булды',
    resetFailed: 'Ҡайтарыу уңышһыҙ булды',
    nav: {
      providers: 'Провайдерҙар',
      providerAccounts: 'Иҫәп яҙмалары',
      providerApiKeys: 'API асҡыстары',
      providerCustomEndpoints: 'Махсус ос нөктәләре',
      gateway: 'Шлюз',
      apiKeys: 'Ҡоралдар һәм асҡыстар',
      keybinds: 'Клавиатура ҡыҫҡартмалары',
      keysTools: 'Ҡоралдар',
      keysSettings: 'Көйләүҙәр',
      mcp: 'МКП',
      archivedChats: 'Архивланған чаттар',
      about: 'Тураһында',
      billing: 'Түләүҙәр',
      notifications: 'Белдереүҙәр',
      plugins: 'Плагиндар',
      groups: {
        chat: 'Чат һәм яуаптар',
        connect: 'Инеү һәм асҡыстар',
        behavior: 'Тәртип',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Күрһәтеү',
        language: 'Тел',
        pet: 'Юлдаш',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Төп модель',
        fallback: 'Резерв модельдәр',
        auxiliary: 'Ярҙамсы модельдәр',
        subagents: 'Суб-агенттар',
        moa: 'Агенттар ҡатнашмаһы'
      }
    },
    plugins: {
      title: 'Эш өҫтәле плагиндары',
      blurb:
        'Был ҡушымтаға тейәлгән UI киңәйтмәләре — йыйылма менән бергә килтерелә йәки desktop-plugins папкаһына һалына (OpenAmer яҙғандарын да индереп). Һүндереү плагинды шунда уҡ тейәүҙән сығара һәм яңынан эшләтеп ебәреүҙәрҙән һуң да һаҡлана.',
      count: n => `${n} instalirano`,
      openFolder: 'Плагиндар папкаһын асыу',
      rescan: 'Ҡабат сканерлау',
      reveal: 'Файл менеджерында күрһәтеү',
      enable: 'Ҡабыҙыу',
      disable: 'Һүндереү',
      failed: 'уңышһыҙ',
      empty: 'Әлегә эш өҫтәле плагиндары ҡуйылмаған.',
      kinds: {
        bundled: 'бергә ҡушылған',
        disk: 'дискта',
        runtime: 'эшләү ваҡыты'
      },
      manage: 'Агент плагиндарын идара итеү'
    },
    notifications: {
      title: 'Белдереүҙәр',
      intro:
        'Тәбиғи эш өҫтәле белдереүҙәре, ҡушымта эсендәге toast-тарҙан айырым. Улар ҡоролмала ғына — һәр компьютер үҙ көйләүҙәрен һаҡлай.',
      enableAll: 'Белдереүҙәрҙе ҡабыҙыу',
      enableAllDesc: 'Төп переключатель. Түбәндәге бөтә белдереүҙәрҙе өнһөҙ итеү өсөн быны һүндерегеҙ.',
      focusedHint: 'Тамамланыу иҫкәртеүҙәре OpenAmer фонда булғанда ғына эшләй.',
      kinds: {
        approval: {
          label: 'Раҫлау кәрәк',
          description: 'Бер команда һеҙҙең уны раҫлауығыҙҙы йәки кире ҡағыуығыҙҙы көтә.'
        },
        input: {
          label: 'Индереү кәрәк',
          description: 'OpenAmer һорау бирҙе йәки пароль йәки сер кәрәк.'
        },
        turnDone: {
          label: 'Яуап әҙер',
          description: 'OpenAmer фонда булғанда бер әйләнеш тамамланды.'
        },
        turnError: {
          label: 'Әйләнеш уңышһыҙ',
          description: 'Әйләнеш хата менән тамамланды.'
        },
        backgroundDone: {
          label: 'Фон эше тамамланды',
          description: 'Фонға ебәрелгән терминал командаһы тамамланды.'
        },
        credits: {
          label: 'Кредит иҫкәртеүҙәре',
          description: 'Кредиттәргә ҡуҙҙылыҡ һуңтарылған йәки ҡайтарылған.'
        }
      },
      test: 'Үтәрке хәбәрләүе тапшырыу',
      testTitle: 'OpenAmer',
      testBody: 'Хәбәрләүҙәр эшләйләр.',
      testSent:
        'Үтәрке тапшырылды. Әгәр бер нәрсә күрһәнмә, операцион системаның хәбәрләү һөкүмиәттәренә һәм Фокус/Тының күртмәгән режимына ҡараңыз.',
      testUnsupported: 'Был система төп хәбәрләүҙәргә дәмләми.',
      completionSoundTitle: 'Тамамланған саҡы',
      completionSoundDesc: 'Агент йөргәндә тамамланғанда уйната. Пресет һайлап, уны һәрсәндә ҡараңыз.',
      completionSoundPreview: 'Ҡарапты'
    },
    sections: {
      model: 'Модел',
      chat: 'Сәйләм',
      appearance: 'Күренәш',
      workspace: 'Эш урыны',
      safety: 'Хәүсәндәлек',
      memory: 'Хәтер һәм контекст',
      voice: 'Тауыш',
      advanced: 'Өҙгәндәр'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop турала',
      config: 'Үзгәрүҙәр һәрсә...',
      gateway: 'Шлюз тоташуы...',
      keys: 'API асҡыстарын эҙләү...',
      mcp: 'MCP серверҙарын эҙләү...',
      sessions: 'Архивланған сессияларҙы эҙләү...'
    },
    modeOptions: {
      light: {
        label: 'Яҡты',
        description: 'Сағыу эш өҫтө өҫлөктәре'
      },
      dark: {
        label: 'Ҡараңғы',
        description: 'Күҙ ҡамаштырмаған эш урыны'
      },
      system: {
        label: 'Система',
        description: 'ОС күренешенә эйәреү'
      }
    },
    appearance: {
      title: 'Тышҡы күренеш',
      intro:
        'Был көйләүҙәр тик эш өҫтөндәге күрһәтеү өсөн. Режим яҡтылыҡты контролдә тота; тема акцент палитраһын һәм чат өҫлөгө дизайнын көйләй.',
      colorMode: 'Төҫ режимы',
      colorModeDesc: 'Билдәләнгән режимды һайлағыҙ йәки OpenAmer система көйләүегеҙгә эйәрһен.',
      toolViewTitle: 'Ҡорал саҡырыуын күрһәтеү',
      toolViewDesc: 'Product сей ҡорал мәғлүмәттәрен йәшерә; Technical тулы индереү/сығарыуҙы күрһәтә.',
      uiScaleTitle: 'Интерфейс масштабы',
      uiScaleDesc: (percent: number) =>
        `Skalira tekst i kontrole u cijeloj aplikaciji. Cmd/Ctrl sa +, - i 0 također rade. Trenutno: ${percent}%.`,
      translucencyTitle: 'Тәҙрәнең ярым үтә күренеүсәнлеге',
      translucencyDesc: 'Бөтөн тәҙрә аша эш өҫтөгөҙҙө күрегеҙ. Тик macOS һәм Windows өсөн.',
      backdropTitle: 'Чат арты фоны',
      backdropDesc: 'Әңгәмә артындағы тоноҡ һын һүрәте.',
      embedsTitle: 'Эсендәге өҫтәмәләр',
      embedsDesc:
        'Бай алдан ҡарауҙар өсөнсө яҡ сайттарынан (YouTube, X, …) йөкләнә. «Һорау» һәр береһенә рөхсәт биргәнгә тиклем ваҡытлыса урын күрһәтә; «Һәр ваҡыт» уларҙы автоматик йөкләй; «Һүнгән» ябай һылтанмаларҙы ҡалдыра.',
      embedsAsk: 'Һорау',
      embedsAlways: 'Һәр ваҡыт',
      embedsOff: 'Һүнгән',
      embedsReset: (count: number) => `Resetovanje ${count} dozvoljeno ${count === 1 ? 'service' : 'services'}`,
      product: 'Продукт',
      productDesc: 'Ҡыҫҡа йомғаҡлауҙар менән кеше өсөн аңлайышлы ҡорал әүҙемлеге.',
      technical: 'Техник',
      technicalDesc: 'Сей ҡорал аргументтарын/һөҙөмтәләрен һәм түбән кимәл ентеклелектәрен индерергә.',
      themeTitle: 'Тема',
      themeDesc: 'Тик эш өҫтәле палитралары. Һайланған режим өҫтөнә ҡулланыла.',
      themeProfileNote: profile => `Sačuvano za profil ${profile} — svaki profil čuva vlastitu temu.`,
      installTitle: 'VS Code-тан урнаштырырға',
      installDesc:
        'Уның төҫ темаһын эш өҫтәле палитраһына әйләндереү өсөн Marketplace киңәйтеүенең id-һын ҡуйығыҙ (мәҫәлән, dracula-theme.theme-dracula).',
      installPlaceholder: 'нәшриятчы.көйләү',
      installButton: 'Урнаштырырға',
      installing: 'Урнаштырыла…',
      installError: 'Был теманы урнаштырып булманы.',
      installed: name => `Instalirano „${name}“.`,
      removeTheme: 'Теманы юйырға',
      importedBadge: 'Импортланған',
      pet: {
        title: 'Йорт хайуаны',
        intro:
          'Ҡушымта өҫтөндә йөҙөп йөрөгән анимациялы petdex талисманын ҡабул итегеҙ — ул OpenAmer эшләгәнгә реакция яһай: ҡоралдар эшләгәндә йүгерә, уңышта ҡотлай, хаталарҙа көйөнә.',
        restartHint:
          'Питомецтарға тиҙ генә ҡабаттан эшләтеп ебәреү кәрәк — эшләп торған ҡушымта был функция өҫтәлгәнгә тиклем асылған. OpenAmer-ҙан сығып, уны ҡабат асығыҙ, һуңынан бында әйләнеп ҡайтығыҙ.',
        on: 'Ҡабыҙ',
        off: 'Һүндер',
        scaleTitle: 'Үлсәм',
        scaleDesc: 'Йөҙөп йөрөгән талисмандың үлсәмен үҙгәртегеҙ. Бөтә ерҙә лә шунда уҡ ҡулланыла.',
        roamTitle: 'Йөрөү',
        roamDesc: 'Питомец буш торғанда тәҙрә буйлап үҙаллы йөрөһөн.',
        chooseTitle: 'Питомец һайлағыҙ',
        chooseDesc: 'Һайлағанда ул (кәрәк булһа) ҡуйыла һәм әүҙемләшә.',
        searchPlaceholder: 'Питомецтар эҙләү…',
        unreachable: 'petdex галереяһына тоташа алманыҡ. Бәйләнешегеҙҙе тикшереп, был битте ҡабат асығыҙ.',
        noMatch: query => `Nema ljubimaca koji odgovaraju „${query}“.`,
        installedTag: 'ҡуйылған',
        generatedTag: 'Булдырылған',
        countCapped: (cap, total) => `Prikazano ${cap} od ${total} — kucajte za sužavanje pretrage.`,
        count: n => `${n} ljubimac${n === 1 ? '' : 's'}.`,
        uninstall: name => `Deinstaliraj ${name}`,
        delete: name => `Obriši ${name}`,
        deleteTitle: name => `Obrisati ${name}?`,
        deleteBody: 'Был питомецты бөтөнләй юя — уны ҡабат ҡуйып булмаясаҡ.',
        deleteConfirm: 'Юйыу',
        rename: name => `Preimenuj ${name}`,
        renameTitle: 'Питомецтың исемен үҙгәртеү',
        renamePlaceholder: 'Питомецҡа исем бирегеҙ',
        renameSave: 'Һаҡлау',
        exportPet: name => `Izvezi ${name}`,
        adoptFailed: slug => `Nije bilo moguće usvojiti ${slug}`,
        uninstallFailed: slug => `Nije bilo moguće deinstalirati ${slug}`,
        renameFailed: slug => `Nije bilo moguće preimenovati ${slug}`,
        exportFailed: slug => `Nije bilo moguće izvesti ${slug}`,
        noneAvailable: 'Әле ҡабыҙыр өсөн питомецтар юҡ.',
        turnOnFailed: 'Питомецты ҡабыҙып булманы.',
        turnOffFailed: 'Питомецты һүндереп булманы.'
      },
      themeDescriptions: {
        cyberpunk: 'Ҡара фонда неон йәшел — матрица терминалы',
        ember: 'Йылы ҡыҙыл һәм бронза — тимерлек рухы',
        midnight: 'Һыуыҡ акценттар менән тәрән зәңгәр-миләүшә',
        mono: 'Таҙа һоро төҫтәр — минималь һәм иғтибарлы',
        openamer: 'Нейтраль быяла төҫтәр, OpenAmer зәңгәр акценттары менән',
        'openamer-2026':
          'Нейтраль һоро төҫтәр, тиерлек ҡара төймәләр, таблетка формаһындағы яҙыу ҡоралы — 2026 стандарты',
        slate: 'Һалҡын һоро-зәңгәр — эшмәкәр темаһы',
        'openamer-2027': 'Ҡатламлы ҡағыҙ киндер, обсидиан ҡара, бер зәңгәр сигнал — 2027 стандарты'
      },
      themeSearchPlaceholder: 'Темаларығыҙҙы йәки VS Code маркетплейсын эҙләгеҙ…',
      themeMarketplaceTag: 'VS Code маркетплейсынан'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer эш өҫтәле',
      version: value => `Verzija ${value}`,
      versionUnavailable: 'Версия билдәһеҙ',
      updates: 'Яңыртыуҙар',
      checkNow: 'Хәҙер тикшер',
      checking: 'Тикшерелә…',
      seeWhatsNew: 'Яңылыҡтарҙы ҡара',
      updateNow: 'Хәҙер яңырт',
      releaseNotes: 'Сығарылыш яҙмалары',
      onLatest: 'Һеҙ иң һуңғы версияла.',
      installing: 'Әле яңыртыу ҡуйыла.',
      cantUpdate: 'Был төҙөлөш үҙен ҡушымта эсенән яңырта алмай.',
      cantReach: 'Яңыртыу серверына тоташа алманыҡ.',
      tapCheck: 'Яңыртыуҙарҙы эҙләү өсөн «Хәҙер тикшер» төймәһенә баҫығыҙ.',
      updateReady: count => `Novo ažuriranje je spremno (uključuje ${count} izmjena${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Posljednja provjera ${age}`,
      justNowSuffix: '· әле генә',
      automaticUpdates: 'Автоматик яңыртыуҙар',
      automaticUpdatesDesc:
        'OpenAmer яңыртыуҙарҙы артҡы планда автоматик рәүештә тикшерә һәм яңыртыу әҙер булғанда һеҙгә хәбәр итә.',
      branchCommit: (branch, commit) => `Grana ${branch} · Commit ${commit}`,
      never: 'һис ҡасан',
      justNow: 'әле генә',
      minAgo: count => `prije ${count} min`,
      hoursAgo: count => `prije ${count} sati`,
      daysAgo: count => `prije ${count} dana`
    },
    config: {
      none: 'Юҡ',
      noneParen: '(юҡ)',
      builtinOnly: 'Тик эске',
      notSet: 'Ҡуйылмаған',
      commaSeparated: 'өтөр менән айырылған ҡиммәттәр',
      loading: 'OpenAmer конфигурацияһы йөкләнә...',
      emptyTitle: 'Көйләү өсөн бер нәмә лә юҡ',
      emptyDesc: 'Был бүлектә көйләп була торған көйләүҙәр юҡ.',
      failedLoad: 'Көйләүҙәр йөкләнмәне',
      autosaveFailed: 'Автоһаҡлау башҡарылманы',
      imported: 'Конфигурация импортланды',
      invalidJson: 'Дөрөҫ булмаған JSON конфигурацияһы',
      keepAwakeTitle: 'Компьютерҙы уяу тотоу',
      keepAwakeDesc: 'Был машина йоҡламаһын, оҙайлы йәки төнгө эштәр дауам итһен. Дисплей барыбер тоноҡлана ала.'
    },
    credentials: {
      pasteKey: 'Асҡысты ҡуйыу',
      pasteLabelKey: label => `Zalijepi ${label} ključ`,
      optional: 'Мәжбүри түгел',
      enterValueFirst: 'Тәүҙә ҡиммәт индерегеҙ.',
      couldNotSave: 'Ышаныс мәғлүмәтен һаҡлап булманы.',
      remove: 'Алып ташлау',
      getKey: 'Асҡыс алыу',
      saving: 'Һаҡлау'
    },
    envActions: {
      actionsFor: label => `Akcije za ${label}`,
      credentialActions: 'Ышаныс мәғлүмәттәре ғәмәлдәре',
      manageInKeys: 'API Keys-та идара итеү',
      docs: 'Документтар',
      hideValue: 'Ҡиммәтте йәшереү',
      revealValue: 'Ҡиммәтте күрһәтеү',
      replace: 'Алмаштырыу',
      set: 'Билдәләү',
      clear: 'Таҙартыу'
    },
    gateway: {
      loading: 'Шлюз көйләүҙәре йөкләнә...',
      unavailableTitle: 'Шлюз көйләүҙәре мөмкин түгел',
      unavailableDesc: 'Эш өҫтәле IPC күпере шлюз көйләүҙәрен асып бирмәй.',
      title: 'Шлюзға тоташыу',
      envOverride: 'env өҫтөнлөк',
      intro:
        'OpenAmer Desktop ғәҙәттә үҙенең локаль шлюзын эшләтеп ебәрә. Был ҡушымта икенсе машинала йәки ышаныслы прокси артында инде эшләп торған OpenAmer backend-ын контролләһен өсөн, алыҫ шлюз ҡулланығыҙ. Уға үҙенең алыҫ хостын биреү өсөн, түбәндә профиль һайлағыҙ.',
      appliesTo: 'Ҡулланыла',
      allProfiles: 'Бөтә профилдәр',
      defaultConnection: 'Үҙ өҫтөнлөгө булмаған һәр профиль өсөн ғәҙәттәге тоташыу.',
      profileConnection: profile =>
        `Уланыш һеҙ «${profile}» актив профиль булғанда гына ишләте. «Төп шлюз ишләте» һөйләсе танып, аның ишләүсе булдырыу.`,
      envOverrideTitle: 'Был эш өҫтәле сеансы менән мөхит үҙгәреүсәндәре идара итә.',
      envOverrideDesc:
        'Түбәндәге һаҡланған көйләүҙе ҡулланыу өсөн OPENAMER_DESKTOP_REMOTE_URL һәм OPENAMER_DESKTOP_REMOTE_TOKEN-ды юйығыҙ.',
      modeTitle: 'Тоташыу режимы',
      localTitle: 'Урындағы шлюз',
      localDesc: 'Localhost-та шәхси OpenAmer backend эшләтеү. Был ғәҙәттәге режим һәм офлайн эшләй.',
      inheritTitle: 'Ғәҙәттәге шлюзды ҡулланыу',
      inheritDesc: 'Был профилдең айырым көйләүен юйып, ғәҙәттәге тоташыуҙы ҡулланыу.',
      remoteTitle: 'Алыҫ шлюз',
      remoteDesc: 'Был эш өҫтәле ҡабығын алыҫ OpenAmer backend-ға тоташтырыу.',
      remoteAuthHint:
        'Хостингтағы шлюздар OAuth йәки ҡулланыусы исеме менән пароль ҡуллана; үҙегеҙ ҡуйған шлюздар сеанс токенын ҡулланыуы мөмкин.',
      cloudTitle: 'OpenAmer болото',
      cloudDesc:
        'OpenAmer Cloud-ҡа бер тапҡыр инеп, иҫәп яҙмағыҙҙағы агенттарҙан һайлағыҙ — йәбештерергә URL кәрәкмәй.',
      cloudSignInTitle: 'OpenAmer болото',
      cloudSignIn: 'OpenAmer Cloud-ҡа инеү',
      cloudSignedIn: 'OpenAmer Cloud-ҡа ингәнһегеҙ',
      cloudNeedsSignIn: 'Иҫәп яҙмағыҙҙағы агенттарҙы табыу өсөн OpenAmer Cloud-ҡа инегеҙ.',
      cloudSignedInDesc: 'Һеҙ ингәнһегеҙ. Түбәндә агент һайлағыҙ; сеанс автоматик рәүештә яңыртыла.',
      cloudAgentsTitle: 'Һеҙҙең агенттарығыҙ',
      cloudOrgPickerTitle: 'Ойошма һайлағыҙ',
      cloudOrgSelect: 'Һайлау',
      cloudOrgChange: 'Ойошманы үҙгәртеү',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudLoadingAgents: 'Агенттарығыҙ йөкләнә…',
      cloudNoAgents: {
        before: 'Был иҫәптә агенттар табылманы. Берәүен бында булдырығыҙ:',
        linkText: 'OpenAmer порталы',
        after: ', шунан яңыртығыҙ.'
      },
      cloudRefresh: 'Яңыртыу',
      cloudConnect: 'Тоташыу',
      cloudConnecting: 'Тоташып…',
      cloudDiscoverFailed: 'OpenAmer Cloud агенттарығыҙҙы йөкләп булманы',
      cloudConnectFailed: 'Ул агентҡа тоташып булманы',
      cloudSignInFailed: 'OpenAmer Cloud-ҡа инеү уңышһыҙ булды',
      cloudSignedOutTitle: 'OpenAmer Cloud-тан сыҡтығыҙ',
      cloudSignedOutMessage: 'OpenAmer Cloud сессияһы таҙартылды.',
      cloudConnectedTitle: 'Тоташты',
      cloudConnectedPill: 'Тоташты',
      cloudConnectedTo: name => `${name}-га уланды.`,
      cloudAgentProvisioning: 'Әҙерләнә…',
      cloudStatusLabel: status => `Һаҡ: ${status}`,
      remoteUrlTitle: 'Алыҫ URL',
      remoteUrlDesc: 'Алыҫ мәғлүмәт панеленең артҡы өлөшө өсөн төп URL. Юл префикстары ҡулланыла, мәҫәлән /openamer.',
      probing: 'Был шлюздың аутентификация ысулы тикшерелә…',
      probeError: 'Был шлюзға әлегә етеп булманы. URL-ды тикшерегеҙ — ул яуап биргәс, аутентификация ысулы күренәсәк.',
      signedIn: 'Индә',
      signIn: 'Инеү',
      signOut: 'Иҫәптән сығыу',
      signInWith: provider => `${provider} биләнен киреү`,
      authTitle: 'Аутентификация',
      authSignedInPassword:
        'Был шлюз ҡулланыусы исеме һәм паролде ҡуллана. Һеҙ иҫәпкә ингәнһегеҙ; сеанс автоматик рәүештә яңыртыла.',
      authSignedInOauth: 'Был шлюз OAuth ҡуллана. Һеҙ иҫәпкә ингәнһегеҙ; сеанс автоматик рәүештә яңыртыла.',
      authNeedsPassword:
        'Был шлюз ҡулланыусы исеме һәм паролде ҡуллана. Был өҫтәл ҡушымтаһын авторизациялау өсөн иҫәпкә инегеҙ.',
      authNeedsOauth: provider => `Бу шлюз OAuth ишләте. Бу стол программасын рөхсәт итәүгә ${provider} биләнен киреү.`,
      tokenTitle: 'Сеанс токены',
      tokenDesc:
        'REST һәм WebSocket-ҡа инеү өсөн ҡулланылған идара панеле сеанс токены. Һаҡланған токенды һаҡлап ҡалыу өсөн буш ҡалдырығыҙ.',
      existingToken: value => `Мөҙөлжә токен ${value}`,
      savedToken: 'һаҡланған',
      pasteSessionToken: 'Сеанс токенын ҡуйығыҙ',
      testRemote: 'Алыҫ шлюзды һынау',
      saveForRestart: 'Киләһе ҡабыҙыуға һаҡлау',
      saveAndReconnect: 'Һаҡлау һәм яңынан тоташтырыу',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'desktop.log файлын файл менеджерығыҙҙа күрһәтеү — шлюз эшләй башлай алмағанда файҙалы.',
      openLogs: 'Логтарҙы асыу',
      incompleteTitle: 'Алыҫ шлюз тулы түгел',
      incompleteSignIn: 'Алыҫ режимға күсер алдынан алыҫ URL-ды индерегеҙ һәм иҫәпкә инегеҙ.',
      incompleteToken: 'Алыҫ режимға күсер алдынан алыҫ URL-ды һәм сеанс токенын индерегеҙ.',
      incompleteSignInTest: 'Һынау алдынан алыҫ URL-ды индерегеҙ һәм иҫәпкә инегеҙ.',
      incompleteTokenTest: 'Һынау алдынан алыҫ URL-ды һәм сеанс токенын индерегеҙ.',
      enterUrlFirst: 'Тәүҙә алыҫтағы URL-ды индерегеҙ.',
      restartingTitle: 'Шлюз тоташтырыуы яңынан башлана',
      savedTitle: 'Шлюз көйләүҙәре һаҡланды',
      restartingMessage: 'OpenAmer Desktop һаҡланған көйләүҙәр менән яңынан тоташа — шелл асыҡ ҡала.',
      savedMessage: 'Киләһе яңынан башлау өсөн һаҡланды.',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-га уланды`,
      reachableTitle: 'Алыҫтағы шлюзға ирешеп була',
      signedOutTitle: 'Аккаунттан сыҡтығыҙ',
      signedOutMessage: 'Алыҫтағы шлюз сеансы таҙартылды.',
      failedLoad: 'Шлюз көйләүҙәрен йөкләп булманы',
      signInFailed: 'Инеү уңышһыҙ булды',
      signOutFailed: 'Сығыу уңышһыҙ булды',
      testFailed: 'Алыҫтағы шлюзды тикшереү уңышһыҙ булды',
      applyFailed: 'Шлюз көйләүҙәрен ҡулланып булманы',
      saveFailed: 'Шлюз көйләүҙәрен һаҡлап булманы',
      sshTitle: 'SSH аша тоташтырыу',
      sshDesc:
        'OpenAmer алыҫ машинала SSH аша эшләтелә һәм ошо ҡушымтаға туннелләнә — үҙегеҙ бер нимә лә башларға йәки асырға кәрәкмәй. Хостҡа эшләүсе асҡыслы SSH инеү талап ителә.',
      sshTrustHint: 'Беренсе күрһәтелгән хост асҡысы ышаныслы һәм беркетелә; артабанғы үҙгәрештәр кире ҡағыла.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, йәки ~/.ssh/config файлындағы Host псевдонимы.',
      sshHostPick: 'Хост һайлағыҙ…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config файлынан хост псевдонимы, йәки үҙегеҙ яҙыу өсөн Custom.',
      sshHostCustom: 'Custom (ҡул менән индереү)…',
      sshUserTitle: 'Ҡулланыусы',
      sshUserDesc: 'Буш = ~/.ssh/config йәки ағымдағы ҡулланыусығыҙ.',
      sshUserPlaceholder: '~/.ssh/config файлынан',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Буш = 22 йәки ~/.ssh/config порты.',
      sshKeyTitle: 'Идентификация файлы',
      sshKeyDesc: 'Шәхси асҡыс юлы. Буш = ssh-agent йәки ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer юлы (мәжбүри түгел)',
      sshOpenAmerPathDesc: 'Алыҫтағы openamer бинарена тулы юл. Буш = автоасыҡлау.',
      sshOpenAmerPathPlaceholder: 'автоасыҡлау',
      sshTestConnection: 'SSH-ты һынау',
      sshConnect: 'Тоташыу',
      sshButtonsHint: 'Һаҡлау киләһе асылғанда ҡулланыла. Тоташыу хәҙер яңынан тоташа.',
      sshReachable: (host, platform) => `Етәү: ${host} (${platform}) — OpenAmer табылды`,
      sshIncompleteHost: 'Тоташмаҫтан алда SSH хостын индерегеҙ.',
      sshErrUnreachable: 'Ул хостҡа SSH аша тоташа алманыҡ. Хосты, портты һәм селтәрегеҙҙе тикшерегеҙ.',
      sshErrAuth:
        'SSH аутентификацияһы уңышһыҙ. Асҡысығыҙҙы ssh-agent-ҡа йөкләгеҙ (ssh-add) йәки ~/.ssh/config файлында IdentityFile ҡуйығыҙ — OpenAmer ssh-ты интерактив булмаған рәүештә эшләтә.',
      sshErrHostKey:
        'Һуңғы тоташыуҙан бирле хост асҡысы ҮҘГӘРГӘН. Был көтөлгәнме икәнен тикшерегеҙ, шундан һуң `ssh-keygen -R <host>` эшләтеп, яңынан тоташығыҙ.',
      sshErrNotInstalled:
        'OpenAmer алыҫ хостта ҡуйылмаған. Уны шунда ҡуйығыҙ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) йәки OpenAmer юлын билдәләгеҙ.',
      sshErrPlatform:
        'Алыҫ платформа ҡулланылмай. OpenAmer Desktop SSH режимы Linux, macOS һәм Windows алыҫ хосттарын яҡлай.',
      sshErrTimeout: 'SSH тоташтырыу ваҡыты үтте. Хостҡа етеп булмаҫҡа йәки ул йоҡлаған булырға мөмкин.',
      sshErrUpdateRequired: 'Desktop SSH менән тоташтырғансы, алыҫ хостта OpenAmer-ҙы яңыртығыҙ.',
      sshErrUnknown: 'SSH тоташтырыу уңышһыҙ булды.'
    },
    keys: {
      loading: 'API асҡыстары һәм инеү мәғлүмәттәре йөкләнә...',
      failedLoad: 'API асҡыстары йөкләнмәне',
      empty: 'Был категорияла әлегә бер нәмә лә көйләнмәгән.'
    },
    mcp: {
      loading: 'MCP серверҙары йөкләнә...',
      failedLoad: 'MCP конфигурацияһы йөкләнмәне',
      nameRequiredTitle: 'Исем кәрәк',
      nameRequiredMessage: 'Был MCP серверына конфигурация асҡысы бирегеҙ.',
      objectRequired: 'Сервер конфигурацияһы JSON объекты булырға тейеш',
      invalidJson: 'Яраҡһыҙ MCP JSON',
      saveFailed: 'Һаҡлау уңышһыҙ булды',
      removeFailed: 'Алып ташлау уңышһыҙ булды',
      gatewayUnavailableTitle: 'Шлюз менән бәйләнеш юҡ',
      gatewayUnavailableMessage: 'MCP-ны ҡабат йөкләү алдынан шлюзға ҡабат тоташығыҙ.',
      reloadedTitle: 'MCP ҡоралдары ҡабат йөкләнде',
      reloadedMessage: 'Яңы ҡорал схемалары яңы әйләнештәргә ҡулланыла.',
      reloadFailed: 'MCP яңыртылманы',
      savedTitle: 'MCP сервер һаҡланды',
      savedMessage: name => `${name} MCP кайта юклаудан кийин күшәндә.`,
      newServer: 'Яңы сервер',
      reload: 'MCP яңыртыу',
      reloading: 'Яңыртыла...',
      emptyTitle: 'MCP серверҙар юҡ',
      emptyDesc: 'MCP ҡоралдарын асыу өсөн stdio йәки HTTP сервер өҫтәгеҙ.',
      disabled: 'һүндерелгән',
      editServer: 'Серверҙы мөхәррирләү',
      name: 'Исем',
      serverJson: 'Сервер JSON',
      remove: 'Юйыу',
      saveServer: 'Серверҙы һаҡлау',
      test: 'Бәйләнеште тикшереү',
      testing: 'Тикшерелә...',
      testOk: count => `Уланды — ${count} аспап${count === 1 ? '' : 's'} мөҙөлжә`,
      testFailed: 'Бәйләнеш уңышһыҙ',
      enableServer: name => `${name}-ны ишләтеү`,
      disableServer: name => `${name}-ны тотоу`,
      serverEnabled: name => `${name} ишләте — яңа сессияларға күшәндә.`,
      serverDisabled: name => `${name} тототылды — яңа сессияларға күшәндә.`,
      toggleFailed: name => `${name}-ны алмаштырыу ишләмәде`,
      tabServers: 'Серверҙар',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогы йөкләнә...',
      catalogLoadFailed: 'MCP каталогы йөкләнмәне',
      catalogEmpty: 'Каталогта яҙмалар юҡ.',
      catalogInstalled: 'Урнаштырылған',
      catalogEnabled: 'Әүҙемләштерелгән',
      catalogNeedsInstall: 'Йыйыу кәрәк',
      catalogInstall: 'Урнаштырырға',
      catalogInstalling: 'Урнаштырыла...',
      catalogInstallStarted: name => `${name} юклап булдыра... авыртылғанда яңа сессияларға күшәндә.`,
      catalogInstallFailed: name => `${name} юклау ишләмәде`,
      catalogEnvPrompt: name => `${name} күрсәткеләр талап итә`,
      catalogEnvRequired: 'Урнаштырыр алдынан кәрәкле ҡиммәттәрҙе тултырығыҙ.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ишләте`,
      statusConnecting: 'Тоташтырыла...',
      statusNeedsAuth: 'Аутентификация кәрәк',
      statusError: 'Хата',
      statusOff: 'Һүндерелгән',
      allServers: 'Барлыҡ серверҙар',
      authenticatedTitle: 'Аутентификацияланған',
      authenticatedMessage: (server, count) => `${server}: ${count} аспап`,
      waitingForBrowser: 'Браузер көтөлә...',
      authenticate: 'Аутентификацияларға',
      unsavedConnect: 'Һаҡланмаған — тоташыу өсөн mcp.json һаҡлағыҙ.',
      enableTool: tool => `${tool}-ны ишләтеү`,
      disableTool: tool => `${tool}-ны тотоу`,
      noOutput: 'Әлегә сығарылыш юҡ.'
    },
    model: {
      loading: 'Модель конфигурацияһы йөкләнә...',
      appliesDesc:
        'Яңы сеанстарға ҡағыла. Әүҙем чатты шунда уҡ алмаштырыу өсөн яҙыу өлкәһендәге модель һайлағысты ҡулланығыҙ.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Ҡулланыла...',
      defaultsLabel: 'Ғәҙәти ҡиммәттәр',
      reasoning: 'Фекерләү',
      reasoningOff: 'Һүнгән',
      defaultsFailed: 'Моделдең ғәҙәти ҡиммәттәрен һаҡлау мөмкин булманы',
      auxiliaryTitle: 'Ярҙамсы модельдәр',
      resetAllToMain: 'Барыһын да төп моделгә ҡайтарыу',
      auxiliaryDesc:
        'Ярҙамсы бурыстар ғәҙәттә төп моделдә эшләй. Башҡаса итеү өсөн теләһә ниндәй бурысҡа айырым модель тәғәйенләгеҙ.',
      setToMain: 'Төп моделгә ҡуйырға',
      change: 'Үҙгәртергә',
      autoUseMain: 'авто · төп моделде ҡулланырға',
      providerDefault: '(провайдер ғәҙәтиһе)',
      fallbackAdd: 'Резерв өҫтәргә',
      fallbackEmpty: 'Резерв модельдәр юҡ — ғәҙәти модель хаталанмаһа, шул ҡулланыла.',
      notInCatalog: 'был провайдерҙың модель исемлегендә юҡ — саҡырыуҙар резерв вариантҡа күсергә мөмкин.',
      tasks: {
        vision: {
          label: 'Күреү',
          hint: 'Рәсемде анализлау'
        },
        web_extract: {
          label: 'Веб-мәғлүмәт алыу',
          hint: 'Битте ҡыҫҡаса йомғаҡлау'
        },
        compression: {
          label: 'Ҡыҫыу',
          hint: 'Контексты ҡыҫыу'
        },
        skills_hub: {
          label: 'Күнекмәләр үҙәге',
          hint: 'Күнекмә эҙләү'
        },
        approval: {
          label: 'Раҫлау',
          hint: 'Аҡыллы авто-раҫлау'
        },
        mcp: {
          label: 'МКП',
          hint: 'MCP ҡоралдарын маршрутлау'
        },
        title_generation: {
          label: 'Исем яһау',
          hint: 'Сессия исемдәре'
        },
        curator: {
          label: 'Куратор',
          hint: 'Күнекмә ҡулланыуын тикшереү'
        }
      },
      moaDesc:
        'Агенттар ҡатнашлығы провайдеры аҫтында модель рәүешендә күренәсәк исемләнгән пресеттарҙы көйләгеҙ. Агрегатор — эш итеүсе модель: ул ҡоралдар циклының һәр аҙымын башҡара, һәм эшләү сығымдарының күп өлөшө уның провайдерына иҫәпләнә.',
      staleAux: (count, names, provider) =>
        `${count} ярҙамсы бурыс${count === 1 ? '' : 's'} (${names}) әле лә ${provider} өҫтөндә башҡарыла, ә төп моделдә түгел.`,
      otherProviders: 'башҡа провайдерҙар',
      setDefault: 'Ғәҙәттәге итеп ҡуйыу',
      addPreset: 'Пресет өҫтәү',
      addReference: 'Референс модель өҫтәү',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Иҫәп яҙмаһын тоташтырыу',
      haveApiKey: 'Уның урынына API асҡысы бармы?',
      intro:
        'Яҙылыу аша инеү — күсерергә API асҡысы юҡ. OpenAmer браузерҙа инеүҙе һеҙҙең өсөн ошо ҡушымтала уҡ башҡара.',
      connected: 'Тоташтырылған',
      collapse: 'Йыйыу',
      connectAnother: 'Башҡа провайдер тоташтырыу',
      otherProviders: 'Башҡа провайдерҙар',
      disconnect: 'Айырыу',
      disconnectInTerminal: 'Бәйләнеште өҙөү (терминалда юйыу командаһын эшләтә)',
      removeConfirm: provider => `${provider}-ны өчерәсе?`,
      removeExternalGeneric: provider => `${provider} өсө CLI биләнен басҡарыла — аны онда өчерәсе.`,
      removeKeyManaged: provider => `${provider} API кілте биләнен конфигурацияланған. Аны API Килттәрҙән өчерәсе.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider}-ны ажырату? Бу терминалда "${command}" ишләте, күрсәткеләрҙе тазалауға.`,
      removeTerminalRunning: provider => `Терминалда ${provider} ажырату ишләтеп булдыра…`,
      removedTitle: 'Иҫәп яҙмаһы юйылды',
      removedMessage: provider => `${provider} өчүрүлдө.`,
      failedRemove: provider => `${provider}-ны өчерә алмадык`,
      noProviderKeys: 'Провайдерҙың API асҡыстары юҡ.',
      searchKeys: 'Провайдерҙарҙы эҙләү…',
      noKeysMatch: 'Эҙләүегеҙгә тап килгән провайдерҙар юҡ.',
      localEndpoint: {
        title: 'Локаль / үҙ эндпоинт',
        description:
          'OpenAmer өсөн теләһә ниндәй OpenAI-ға ярашлы эндпоинтты күрһәтегеҙ (Zyphra, vLLM, llama.cpp, Ollama һ.б.).'
      },
      loading: 'Провайдерҙар йөкләнә...'
    },
    sessions: {
      loading: 'Архивланған сессиялар йөкләнә…',
      archivedTitle: 'Архивланған сессиялар',
      archivedIntro:
        'Архивланған һөйләшеүҙәр ҡабырға панелендә йәшеренгән, ләкин бөтә хәбәрҙәрен һаҡлай. Архивлау өсөн ҡабырға панелендәге һөйләшеүгә Ctrl/⌘ менән баҫығыҙ.',
      emptyArchivedTitle: 'Бер нәмә лә архивланмаған',
      emptyArchivedDesc: 'Бында йәшереү өсөн чатты архивлағыҙ.',
      unarchive: 'Архивтан сығарыу',
      deletePermanently: 'Бөтөнләй юйыу',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Тергеҙелде',
      deleteConfirm: title => `«${title}» дайым өчерәсе? Бу кайтарып булмас.`,
      autoArchiveTitle: 'Иҫкергән чаттарҙы автоархивлау',
      autoArchiveDesc:
        'Оҙаҡ ваҡыт файҙаланмаған чаттарҙы автоматик архивлай. Беркетелгән чаттар бер ҡасан да архивланмай, бер нәмә лә юйылмай — архивланған чаттар бында күсә.',
      autoArchiveDaysLabel: 'Архивларға:',
      autoArchiveDaysUnit: 'эшләмәгән көндән һуң',
      autoArchiveFailed: 'Автоархивты яңыртып булманы',
      defaultDirTitle: 'Проекттың ғәҙәттәге директорияһы',
      defaultDirDesc:
        'Яңы сеанстар был папкала башлана, әгәр икенсеһен һайламаһағыҙ. Өй директорияһығыҙҙы ҡулланыу өсөн уны билдәләнмәгән килеш ҡалдырығыҙ.',
      defaultDirUpdated:
        'Ғәҙәттәге проект директорияһы яңыртылды — үҙгәрештәр көсөнә инеү өсөн яңы һөйләшеү (Ctrl/⌘+N) башлағыҙ',
      defaultsTo: label => `Төптәге ${label}.`,
      change: 'Үҙгәртергә',
      choose: 'Һайларға',
      clear: 'Таҙартырға',
      notSet: 'Билдәләнмәгән',
      failedLoad: 'Архивланған сеанстарҙы йөкләп булманы',
      unarchiveFailed: 'Архивтан сығарып булманы',
      deleteFailed: 'Юйып булманы',
      updateDirFailed: 'Ғәҙәттәге директорияны яңыртып булманы',
      clearDirFailed: 'Ғәҙәттәге директорияны таҙартып булманы'
    },
    toolsets: {
      loadingConfig: 'Конфигурация йөкләнә',
      savedTitle: 'Инеү мәғлүмәттәре һаҡланды',
      savedMessage: key => `${key} яңартылды.`,
      removedTitle: 'Инеү мәғлүмәттәре юйылды',
      removedMessage: key => `${key} өчүрүлдө.`,
      failedSave: key => `${key} саклау ишләмәде`,
      failedRemove: key => `${key} өчерү ишләмәде`,
      failedReveal: key => `${key} күрсәтеү ишләмәде`,
      removeConfirm: key => `${key}-ны .env-дан өчерәсе?`,
      set: 'Билдәләнгән',
      notSet: 'Билдәләнмәгән',
      selectedTitle: 'Провайдер һайланды',
      selectedMessage: provider => `${provider} һаҙер актив.`,
      failedSelect: provider => `Neuspjela selekcija ${provider}`,
      failedLoad: 'Ҡоралдар конфигурацияһын йөкләп булманы',
      noProviderOptions:
        'Был ҡоралдар йыйылмаһында провайдер көйләүҙәре юҡ — ҡабыҙһағыҙ, ағымдағы көйләүегеҙ менән эшләй.',
      noProviders: 'Был ҡоралдар йыйылмаһы өсөн әле провайдерҙар юҡ.',
      ready: 'Әҙер',
      needsSignIn: 'Инеү кәрәк',
      needsSetup: 'Көйләү кәрәк',
      openamerIncluded: 'OpenAmer яҙылымы менән бергә — әүҙемләштереү өсөн OpenAmer Portal-ға инегеҙ.',
      openamerAuthNeededTitle: 'OpenAmer Portal-ға инегеҙ',
      openamerAuthNeededMessage: provider =>
        `${provider} je sačuvan, ali se neće aktivirati dok se ne prijavite na OpenAmer Portal.`,
      openamerAuthSignIn: 'Инеү',
      openamerAuthDoneTitle: 'OpenAmer Portal тоташтырылды',
      openamerAuthDoneMessage: 'Яҙылымығыҙҙың backend-тары хәҙер әүҙем.',
      openamerAuthFailed: 'OpenAmer Portal-ға инеү тамамланманы',
      noApiKeyRequired: 'API асҡысы талап ителмәй.',
      postSetupHint: step =>
        `Ovaj backend zahtijeva jednokratnu instalaciju (${step}). Pokreće se na ovom računaru — može potrajati nekoliko minuta.`,
      postSetupInstalledHint: 'Ҡуйылды. Көйләүҙе тик берәй нәмә боҙолһа ғына ҡабат эшләтегеҙ.',
      postSetupRun: 'Көйләүҙе эшләтеү',
      postSetupRerun: 'Көйләүҙе ҡабат эшләтеү',
      postSetupInstalled: 'Ҡуйылды',
      postSetupRunning: 'Ҡуйыла…',
      postSetupStarting: 'Башлана…',
      postSetupCompleteTitle: 'Көйләү тамамланды',
      postSetupCompleteMessage: step => `${step} instaliran.`,
      postSetupErrorTitle: 'Көйләү хаталар менән тамамланды',
      postSetupErrorMessage: step => `Provjerite ${step} zapis.`,
      postSetupFailed: step => `Neuspješan pokret ${step} postavke`,
      webSearchActive: backend => `Pretraga: ${backend}`,
      webExtractActive: backend => `Ekstrakcija: ${backend}`,
      webCapabilityUnset: 'Билдәләнмәгән',
      webUseForSearch: 'Эҙләү өсөн ҡулланыу',
      webUseForExtract: 'Сығарыу өсөн ҡулланыу',
      webUsedForSearch: 'Эҙләү бэкенды',
      webUsedForExtract: 'Сығарыу бэкенды',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} sada upravlja web ${capability}.`,
      failedSelectCapability: provider => `Neuspješno postavljanje ${provider}`,
      loadingModels: 'Моделдәр каталогы йөкләнә...',
      modelSectionTitle: 'Модель',
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelInUse: 'Ҡулланыла',
      modelDefault: 'Ғәҙәттәге',
      modelInactiveHint: 'Уның моделен үҙгәртеү өсөн тәүҙә ошо бэкендты һайлағыҙ.',
      modelSelectedTitle: 'Модель һайланған',
      modelSelectedMessage: model => `${model} se primjenjuje na nove sesije.`,
      failedSelectModel: model => `Neuspjela selekcija ${model}`,
      terminalBackend: {
        sectionTitle: 'Башҡарыу бэкенды',
        loading: 'Башҡарыу бэкендтары тикшерелә…',
        failedLoad: 'Терминал бэкендтарын йөкләп булманы',
        ready: 'Әҙер',
        needsSetup: 'Көйләү кәрәк',
        unavailable: 'Мөмкин түгел',
        inUse: 'Ҡулланыла',
        selectedTitle: 'Бэкенд һайланған',
        selectedMessage: backend =>
          `Terminalne komande se sada pokreću putem ${backend}. Primjenjuje se na nove sesije.`,
        failedSelect: backend => `Neuspjela selekcija ${backend}`,
        needsSetupHint: 'Был бэкендты хәҙер һайлай алаһығыҙ — көйләү тамамланғансы командалар үтәлмәйәсәк.'
      }
    },
    customEndpoints: {
      title: 'Үҙ тоташтырыу нөктәләре',
      delete: 'Тоташтырыу нөктәһен юйыу',
      emptyTitle: 'Үҙ тоташтырыу нөктәләре юҡ',
      emptyDesc: 'Түбәндә OpenAI менән эшләүсе тоташтырыу нөктәһен өҫтәгеҙ.',
      providerId: 'Провайдер идентификаторы',
      endpointUrl: 'Тоташтырыу нөктәһе URL-ы',
      defaultModel: 'Ғәҙәттәге модель',
      apiKey: 'API асҡысы',
      useForNewChats: 'Яңы чаттар өсөн ҡулланыу',
      discover: 'Моделдәрҙе табыу',
      newEndpoint: 'Яңы эндпойнт'
    },
    computerUse: {
      checking: 'Компьютер ҡулланышы статусын тикшеренеү…',
      installHint: 'Был компьютерды иләртеү өсөн түбәндәге cua-driver бэкендин уйғуртыңыз.',
      screenRecording: 'Экранды яҙыу',
      driverHealth: 'Драйвер һәлүклеге',
      ready: 'Компьютер ҡулланышы тайын. Агенттан ҡушымды яҙып, төртөүен талап итең.'
    },
    uninstall: {
      dangerZone: 'Хавфлы зона',
      confirm: 'Өгөртүне растау',
      action: 'OpenAmer-ты өгөртү',
      guiTitle: 'Ҡәҙ Chat GUI-ны ғына өгөртү',
      guiDesc: 'Был десктоп ҡушымды өгөртүңөз. OpenAmer агенты, конфигурацияһыҙыҙ һәм чаттарыҙ ҡалыша.',
      guiConsequence: 'десктоп Chat GUI (был ҡушым һәм мәҗбурләре)',
      liteTitle: 'GUI + агентты өгөртү, мәҗбурләремде ҡалдыр',
      liteDesc:
        'ҡушымды һәм OpenAmer агентын өгөртү, ләкин ҡайта уйғыртыу өсөн конфигурация, чаттар һәм сертләрҙе ҡалдыр.',
      liteConsequence: 'Chat GUI һәм OpenAmer агенты (конфигурация, чаттар һәм сертләр ҡала)',
      fullTitle: 'Бөтөһөн өгөртү',
      fullDesc:
        'ҡушымды, агентты һәм бөтә ҡулланыусы мәҗбурләр - конфигурация, чаттар, йөгелмәләр, сертләр, журналдар - өгөртү.',
      fullConsequence:
        'БӘТӘСЕ - Chat GUI, OpenAmer агенты һәм бөтә конфигурацияһыҙыҙ, чаттарыҙ, сертләреҙ һәм журналдарыҙ'
    },
    billingUi: {
      threshold: 'Бүрк',
      thresholdAria: 'Автоматик толтырыу бүргө',
      reloadTo: 'Ҡуңырға ҡайта йөклөү',
      reloadToAria: 'Автоматик толтырыу ҡайта йөклөү суммаһы',
      turnOffQuestion: 'Автоматик толтырыу өсөн өткәргөн?',
      turnOff: 'Өткәр',
      disable: 'Туҡтатыу',
      openVerification: 'Тикшереү битен асыу',
      dismiss: 'Ябыу',
      waiting: 'Тикшереү һылтанмаһын көтәбеҙ…',
      verifyToContinue: 'Дауам итеү өсөн раҫлағыҙ',
      openPortal: 'Порталды асыу',
      currentPlan: 'Ағымдағы план',
      scheduled: 'Планлаштырылған',
      downgrade: 'Түбәнәйтеү',
      backToBilling: 'Түләүҙәргә кире',
      plans: 'Пландар',
      noPlans: 'Әлеге ваҡытта күсеү өсөн пландар юҡ.',
      tryAgain: 'Ҡабатлап ҡарағыҙ'
    },
    memoryProvider: {
      loadFailed: error => `Хәтер провайдеры көйләүҙәре йөкләнмәне: ${error}`,
      retry: 'Ҡабатлау',
      loading: 'Хәтер провайдеры көйләүҙәре йөкләнә...',
      settingsTitle: label => `${label} көйләүҙәре`,
      pillSet: label => `${label} ҡуйылған`,
      pillUnset: label => `${label} ҡуйылмаған`,
      fullConfig: 'Тулы конфигурация…'
    }
  },
  skills: {
    tabSkills: 'Күнекмәләр',
    tabToolsets: 'Ҡоралдар',
    tabMcp: 'МКП',
    tabHub: 'Hub-ты ҡарау',
    all: 'Барыһы',
    searchSkills: 'Күнекмәләр эҙләү...',
    searchToolsets: 'Ҡоралдар эҙләү...',
    refresh: 'Күнекмәләрҙе яңыртыу',
    refreshing: 'Күнекмәләр яңыртыла',
    loading: 'Мөмкинлектәр йөкләнә...',
    noSkillsTitle: 'Күнекмәләр табылманы',
    noSkillsDesc: 'Киңерәк эҙләүҙе йәки башҡа категорияны һынап ҡарағыҙ.',
    noToolsetsTitle: 'Ҡоралдар йыйылмалары табылманы',
    noToolsetsDesc: 'Киңерәк эҙләү һорауын һынап ҡарағыҙ.',
    noDescription: 'Тасуирлама юҡ.',
    configured: 'Көйләнгән',
    needsKeys: 'Асҡыстар кәрәк',
    visionModelHint:
      'Vision ярҙамсы модель конфигурацияһын ҡуллана — һүрәтте аңлай алған модель шунда һайлана, бында провайдерға айырым түгел.',
    visionModelLink: 'Күреү моделен Көйләүҙәр → Моделдәр бүлегендә һайлағыҙ.',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} setovi alata omogućeni`,
    configureToolset: label => `Konfiguriši ${label}`,
    toggleToolset: label => `Prebaci ${label} set alata`,
    skillsLoadFailed: 'Күнекмәләр йөкләнмәне',
    toolsetsRefreshFailed: 'Ҡоралдар йыйылмалары яңыртылманы',
    skillEnabled: 'Күнекмә ҡушылды',
    skillDisabled: 'Күнекмә һүндерелде',
    toolsetEnabled: 'Ҡоралдар йыйылмаһы ҡушылды',
    toolsetDisabled: 'Ҡоралдар йыйылмаһы һүндерелде',
    appliesToNewSessions: name => `${name} se primjenjuje na nove sesije.`,
    failedToUpdate: name => `Neuspješno ažuriranje ${name}`,
    sortMostUsed: 'Иң күп ҡулланылған',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Иң күп ҡулланылған',
    sortLeastUsedAsc: '↑ Иң әҙ ҡулланылған',
    enableAll: 'Барыһын да ҡуш',
    disableAll: 'Барыһын да һүндер',
    disableUnused: 'Ҡулланылмағандарҙы һүндер',
    bulkUpdated: count => `Ažuriran ${count} ${count === 1 ? 'item' : 'items'} za nove sesije.`,
    bulkNoChange: 'Үҙгәртер нәмә юҡ.',
    usageCount: count => `iskorišteno ${count}×`,
    provenance: {
      agent: 'Өйрәнелгән',
      bundled: 'Эсендәге',
      hub: 'Үҙәк'
    },
    emptyNoneFound: noun => `Nema pronađenih ${noun}`,
    emptyNothingMatches: query => `Ništa se ne poklapa sa „${query}“.`,
    emptyNoneAvailable: noun => `${noun} još nije dostupan.`,
    changesApplyNewSessions: 'Үҙгәртеүҙәр яңы сеанстарға ҡулланыла.',
    skillUpdated: 'Күнекмә яңыртылды',
    edit: 'Үҙгәртергә',
    archive: 'Архив',
    skillArchivedTitle: 'Күнекмә архивланған',
    skillArchivedMessage: 'openamer curator restore аша тергеҙергә мөмкин.',
    hub: {
      searchPlaceholder: 'Күнекмә үҙәген эҙләү',
      search: 'Эҙләү',
      searching: 'Эҙләнә...',
      connectingHubs: 'Күнекмә үҙәктәренә тоташыу...',
      connectedHubs: 'Тоташҡан үҙәктәр:',
      featured: 'Тәҡдим ителгән күнекмәләр',
      landingHint:
        'Рәсми индекс, GitHub һәм йәмғиәт сығанаҡтарынан ҡуйыла торған күнекмәләрҙе ҡарау өсөн үҙәктә эҙләгеҙ.',
      noResults: 'Үҙәктә тап килгән күнекмәләр табылманы.',
      resultCount: (count, ms) => `${count} rezultat${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Isteklo vrijeme: ${sources}`,
      installed: 'Ҡуйылған',
      install: 'Урнаштырыу',
      installing: 'Урнаштырыла...',
      uninstall: 'Алып ташлау',
      uninstalling: 'Алып ташлана...',
      updateAll: 'Ҡуйылғандарҙы яңыртыу',
      updating: 'Яңыртыла...',
      preview: 'Алдан ҡарау',
      scan: 'Сканерлау',
      scanning: 'Сканерлана...',
      close: 'Ябыу',
      files: 'Файлдар',
      noReadme: 'Был күнекмәнең SKILL.md алдан ҡарауы юҡ.',
      trust: {
        builtin: 'төҙөлгән',
        trusted: 'ышаныслы',
        community: 'йәмәғәт'
      },
      verdictSafe: 'Хәүефһеҙ',
      verdictCaution: 'Иғтибар',
      verdictDangerous: 'Хәүефле',
      policyAllow: 'Урынлаштырыу рөхсәт ителгән',
      policyAsk: 'Урынлаштырыр алдынан ҡарағыҙ',
      policyBlock: 'Урынлаштырыу сәйәсәт менән тыйылған',
      findings: count => `${count} nalazak${count === 1 ? '' : 's'}`,
      noFindings: 'Хәүефһеҙлек табылдыҡтары юҡ.',
      installStarted: name => `Instalacija ${name}...`,
      uninstallStarted: name => `Deinstalacija ${name}...`,
      updateStarted: 'Урынлаштырылған күнекмәләр яңыртыла...',
      actionFailed: 'Күнекмә ғәмәле башҡарылманы',
      actionLog: 'Ғәмәлдәр журналы',
      loadFailed: 'Күнекмәләр үҙәге йөкләнмәне',
      previewFailed: 'Күнекмәне алдан ҡарау башҡарылманы',
      scanFailed: 'Хәүефһеҙлек тикшереүе башҡарылманы',
      searchFailed: 'Үҙәктә эҙләү башҡарылманы'
    },
    tabPlugins: 'Плагиндар',
    searchPlugins: 'Плагиндарҙы эҙләү...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагиндар табылманы',
    pluginsEmptyDesc: 'Өҫтәге Гит репозиторийынан берәүен ҡуйығыҙ — агент плагиндары ҡушылғансы эшләмәй.',
    pluginsNoMatch: 'Был эҙләүгә бер плагин да тап килмәй',
    pluginsLoadFailed: 'Плагиндарҙы йөкләп булманы',
    pluginsInstall: 'Ҡуйыу',
    pluginsInstallOk: name => `«${name}» плагины ҡуйылды`,
    pluginsInstallFailed: 'Урынлаштырыу уңышһыҙ булды',
    pluginsInstallPlaceholder: 'owner/repo йәки https://github.com/owner/repo',
    pluginsRescan: 'Яңынан тикшереү',
    pluginsRescanFailed: 'Яңынан тикшереү уңышһыҙ',
    pluginsStatusDisabled: 'һүндерелгән',
    pluginsStatusEnabled: 'ҡушылған',
    pluginsSearchFailed: 'GitHub эҙләүе уңышһыҙ булды',
    pluginsDiscoverAction: query => `GitHub-та "${query}" эҙләү`,
    pluginsDiscoverResults: (n, query) => `${n} "${query}" өсөн openamer-plugin тегы менән билдәләнгән репозиторийҙар`,
    pluginsDiscoverEmpty: query =>
      `GitHub-та "${query}" өсөн бер ни ҙә юҡ — эҙләү openamer-plugin тегы булған репозиторийҙарҙы ғына таба, ә авторизацияланмаған GitHub эҙләүе сикләүле. Уның урынына өҫтәге теүәл owner/repo ҡуйығыҙ.`,
    pluginsStatusInactive: 'әүҙем түгел',
    pluginsToggleFailed: 'Плагин хәлен үҙгәртеп булманы'
  },
  starmap: {
    title: 'Хәтер графы',
    subtitle: (nodes, clusters) => `${nodes} vještina u ${clusters} kategorijama`,
    close: 'Хәтер графын ябыу',
    refresh: 'Яңыртыу',
    memory: 'Хәтер',
    filterAll: 'Барыһы',
    filterUsed: 'Ҡулланылған',
    filterLearned: 'Өйрәнелгән',
    viewGraph: 'Граф',
    loadFailed: 'Хәтер графын йөкләп булманы',
    loading: 'Йөкләнә…',
    emptyTitle: 'Әлегә бер ни ҙә өйрәнелмәгән',
    emptyDesc: 'OpenAmer эшегеҙ өсөн күнекмәләр һәм хәтерҙәр төҙөгән һайын, улар бында күренә.',
    share: 'Карта менән уртаҡлашыу',
    shareHint:
      'Был картаны уртаҡлашыу өсөн кодты күсерегеҙ, йәки йөкләү өсөн берәүен ҡуйығыҙ. Унда тик урынлашыу ғына, ә хәтерегеҙ йәки күнекмә тексы юҡ.',
    shareTitle: 'Картаны импортлау / экспортлау',
    sharePlaceholder: 'Карта кодын ҡуйығыҙ…',
    copy: 'Карта кодын күсереү',
    copied: 'Күсерелде!',
    importMap: 'Картаны импортлау',
    importBtn: 'Йөкләү',
    importEmpty: 'Карта кодын йөкләү өсөн ҡуйығыҙ.',
    importSuccess: nodes => `Učitana mapa sa ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Индерелгән карта',
    resetToMine: 'Минең картама ҡайтыу'
  },
  agents: {
    close: 'Агенттарҙы ябыу',
    title: 'Ағас тыуҙырыу',
    subtitle: 'Ағымдағы әйләнеш өсөн тере суб-агент эшмәкәрлеге.',
    emptyTitle: 'Тере суб-агенттар юҡ',
    emptyDesc: 'Әйләнеш эште тапшырғанда, бала агенттар үҙ барышын бында ағымлай.',
    running: 'Эшләүҙә',
    failed: 'Уңышһыҙ',
    done: 'Тамамланды',
    streaming: 'Ағымда',
    files: 'Файлдар',
    moreFiles: count => `+${count} više datoteka`,
    delegation: index => `Delegacija ${index}`,
    workers: count => `${count} radnika`,
    workersActive: count => `${count} aktivno`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktivno`,
    failedCount: count => `${count} neuspješno`,
    toolsCount: count => `${count} alata`,
    filesCount: count => `${count} файлдар`,
    updatedAgo: age => `${age} яңартылды`,
    ageNow: 'хәҙер',
    ageSeconds: seconds => `${seconds} с. б.`,
    ageMinutes: minutes => `${minutes} м. б.`,
    ageHours: hours => `${hours} с. б.`,
    ageDays: days => `${days} к. б.`,
    durationSeconds: seconds => `${seconds} с.`,
    durationMinutes: (minutes, seconds) => `${minutes} м. ${seconds} с.`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Команда үҙәген ябыу',
    paletteTitle: 'Команда палитраһы',
    back: 'Кире',
    searchPlaceholder: 'Сессияларҙы, күренештәрҙе һәм ғәмәлдәрҙе эҙләү',
    goTo: 'Күсеү',
    goToSession: 'Сессияға күсеү',
    branches: 'Тармаҡтар',
    commands: 'Командалар',
    startInBranch: branch => `${branch}-да яңы сөйләш`,
    commandCenter: 'Командалар үҙәге',
    appearance: 'Күренеш',
    settings: 'Көйләүҙәр',
    changeTheme: 'Теманы үҙгәртергә',
    changeColorMode: 'Төҫ режимын үҙгәртергә…',
    pets: {
      title: 'Хайуандар',
      placeholder: 'Хайуандарҙы эҙләү…',
      loading: 'petdex галереяһы йөкләнә…',
      error: 'petdex галереяһына тоташа алманыҡ.',
      staleBackend: 'Хайуандарҙы ҡулланыу өсөн OpenAmer-ҙы ҡабаттан эшләтегеҙ — backend был мөмкинлектән алдараҡ.',
      empty: 'Тап килгән хайуандар юҡ.',
      turnOff: 'Һүндерергә',
      turnOn: 'Ҡабыҙырға',
      installed: 'Ҡуйылған',
      generatedTag: 'Яһалған',
      adoptFailed: 'Ул хайуанды ҡабул итә алманыҡ.',
      toggleFailed: 'Хайуанды ҡабыҙып/һүндереп булманы.',
      noneAvailable: 'Хайуандар юҡ — ҡуйыр өсөн түбәндәгеләрҙән һайлағыҙ.'
    },
    generatePet: {
      title: 'Йорт хайуанын булдыр',
      placeholder: 'Булдырыласаҡ хайуанды тасуирла…',
      promptHint: 'Тасуирлама яҙығыҙ, дүрт күренеш әҙерләү өсөн Enter баҫығыҙ.',
      readyHint: 'Тасуирламағыҙ буйынса дүрт күренеш әҙерләү өсөн Enter баҫығыҙ.',
      generate: 'Булдыр',
      generating: 'Булдырыла…',
      retry: 'Ҡабатла',
      hatch: 'Сығар',
      spawning: 'Барлыҡҡа килә…',
      hatching: 'Хайуанығыҙҙы сығарабыҙ…',
      hatchingSub: 'Уны терелтәбеҙ…',
      hatched: 'Ул сыҡты!',
      hatchRow: (_state, done, total) => `${done}/${total} фрейм сызыу…`,
      hatchComposing: 'Уны йыйып бөтәбеҙ…',
      hatchSaving: 'Әҙ генә ҡалды…',
      namePlaceholder: 'Хайуанығыҙға исем бирегеҙ',
      staleBackend: 'Хайуандар булдырыу өсөн OpenAmer-ҙы яңыртығыҙ.',
      backgroundHint: 'Быны ябырға мөмкин — эш бөткәс, OpenAmer һеҙгә хәбәр итер.',
      slowProviderHint: 'Был бер нисә минут алырға мөмкин.',
      remix: 'Ремикс',
      remixConfirmTitle: 'Был күренешкә ремикс яһарға?',
      remixConfirmBody:
        'Был ошоно старт нөктәһе итеп ҡулланып яңы ҡараламалар йыйылмаһын булдыра. Бер нисә минут ваҡыт алырға мөмкин.',
      genericError: 'Булдырыу уңышһыҙ булды — ҡабатлап ҡарағыҙ йәки тәҡдим һайлағыҙ.',
      referenceImageTooLarge: 'Өлгө рәсем бик ҙур. 16 MB-тан кәмерәк рәсем ҡулланығыҙ.',
      referenceImageInvalid: 'Ул өлгө рәсемде уҡып булманы. PNG, JPG, WebP йәки GIF ҡулланып ҡарағыҙ.',
      adopt: 'Ҡабул итеү',
      startOver: 'Яңынан башлау'
    },
    installTheme: {
      title: 'Теманы ҡуйыу…',
      pageTitle: 'Теманы ҡуйыу',
      placeholder: 'VS Code Marketplace-тан эҙләү...',
      loading: 'Marketplace-та эҙләү...',
      error: 'Marketplace-ҡа тоташа алманыҡ.',
      empty: 'Тап килгән темалар юҡ.',
      install: 'Ҡуйыу',
      installing: 'Ҡуйыла...',
      installed: 'Ҡуйылды',
      installs: count => `${count} орнату`
    },
    settingsFields: 'Көйләүҙәр ҡырҙары',
    mcpServers: 'MCP серверҙары',
    archivedChats: 'Архивланған чаттар',
    sections: {
      maintenance: 'Хеҙмәтләндереү',
      sessions: 'Сессиялар',
      system: 'Система',
      usage: 'Ҡулланыу'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резерв күсермәләре, куратор һәм хәтер мәғлүмәттәре',
      sessions: 'Сессияларҙы эҙләү һәм идара итеү',
      system: 'Статус, логтар һәм система ғәмәлдәре',
      usage: 'Токен, хаҡ һәм ваҡыт эсендә күнекмә әүҙемлеге'
    },
    nav: {
      newChat: {
        title: 'Яңы сессия',
        detail: 'Яңы сессия башлау'
      },
      settings: {
        title: 'Көйләүҙәр',
        detail: 'OpenAmer десктопын көйләү'
      },
      skills: {
        title: 'Мөмкинлектәр',
        detail: 'Күнекмәләр, ҡоралдар һәм MCP серверҙары'
      },
      messaging: {
        title: 'Хәбәр итеү',
        detail: 'Telegram, Slack, Discord һәм башҡаларҙы көйләү'
      },
      artifacts: {
        title: 'Артефакттар',
        detail: 'Булдырылған һөҙөмтәләрҙе ҡарау'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессиялар панеле',
        detail: 'Сессияларҙы эҙләү, беркетеү һәм идара итеү'
      },
      system: {
        title: 'Система панеле',
        detail: 'Шлюз статусы, логтар, ҡабаттан ҡуҙғытыу/яңыртыу'
      },
      usage: {
        title: 'Ҡулланыу панеле',
        detail: 'Токен, хаҡ һәм күнекмә әүҙемлеге'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сессиялар',
    refresh: 'Яңыртыу',
    refreshing: 'Яңыртыла...',
    noResults: 'Тап килгән һөҙөмтәләр юҡ.',
    pinSession: 'Сессияны беркетеү',
    unpinSession: 'Сессияны беркетеүҙе алыу',
    exportSession: 'Сессияны экспортлау',
    deleteSession: 'Сессияны юйыу',
    noSessions: 'Әлегә сессиялар юҡ.',
    gatewayRunning: 'Хәбәрҙәр шлюзы эшләй',
    gatewayStopped: 'Хәбәрҙәр шлюзы туҡтатылған',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Фаил сессиялар ${count}`,
    restartGateway: 'Шлюзды яңынан ҡабыҙыу',
    gatewayRestartFailed: 'Шлюзды яңынан ҡабыҙыу уңышһыҙ булды.',
    updateOpenAmer: 'OpenAmer-ҙы яңыртыу',
    actionRunning: 'эшләй',
    actionDone: 'башҡарылды',
    actionFailed: 'уңышһыҙ',
    actionStartedWaiting: 'Действие начато, ожидаем статус...',
    loadingStatus: 'Загрузка состояния...',
    recentLogs: 'Недавние логи',
    noLogs: 'Нет логов.',
    days: count => `${count} к.`,
    statSessions: 'Сессии',
    statApiCalls: 'API вызовы',
    statTokens: 'Токены в/из',
    statCost: 'Примерная стоимость',
    actualCost: cost => `фактик ${cost}`,
    loadingUsage: 'Загрузка использования...',
    noUsage: period => `Соңғы ${period} күнде ишләтеп булмаган.`,
    retry: 'Повторить',
    dailyTokens: 'Ежедневные токены',
    input: 'Ввод',
    output: 'Вывод',
    noDailyActivity: 'Нет ежедневной активности.',
    topModels: 'Үтәм моделар',
    noModelUsage: 'Модель һөйләнмәгән',
    topSkills: 'Үтәм навыктар',
    noSkillActivity: 'Навык фәалиәте юк',
    actions: count => `${count} әйләнмәләр`,
    logFile: 'Лог файл',
    logLevel: 'Дәрэҗә',
    logSearchPlaceholder: 'Лог сапларын сүзәү...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Докторны башлау',
      doctorDesc: 'Урнаштыру, конфиг, провайдерларны текшереү',
      securityAudit: 'Көпсәлек аудиты',
      securityAuditDesc: 'Конфиг һәм навыктарда тәуепле настройкаларды ізләү',
      backup: 'Резерв нусха ясау',
      backupDesc: 'Конфиг, эсләкләр, навыктар, сессияларны архивлау',
      debugShare: 'Отладка улашыу',
      debugShareDesc: 'Күпсәлекке карата репорт+логлар юклау, ссылкалар алу (6с.да өчәлә)',
      debugShareRunning: 'Отладка репортын юклау...',
      debugShareLinks: 'Ссылкаларны улашыу',
      debugShareFailed: 'Отладка улашыусы кәсеп булды',
      copyLink: 'Ссылканы көшереү',
      linkCopied: 'Ссылка көшәрелде',
      curator: 'Үләш кураторы',
      curatorDesc: 'Агент ясаған эскәгән үләшләрҙе архивлап тора торған фонлыҡ карау',
      curatorPaused: 'Төшәтелде',
      curatorActive: 'Белсенле',
      curatorDisabled: 'Өсәтелде',
      curatorLastRun: when => `Соңғы ишләү ${when}`,
      curatorNeverRan: 'Һеч вакыт ишләмәгән',
      pause: 'Төшәтә',
      resume: 'Давам итәрер',
      runNow: 'Һазер ишләтәрер',
      memoryData: 'Йомшак мәғлүмәттәре',
      memoryDataDesc: 'Һәр сессияға китерә торған билд-ин йомшак файлдары',
      memoryProvider: name => `Фаил провайдер: ${name}`,
      builtinMemory: 'билд-ин',
      memoryFile: 'Агент йомшагы (MEMORY.md)',
      userFile: 'Кулланучы профиле (USER.md)',
      bytes: size => size,
      empty: 'Бош',
      resetMemory: 'Йомшакты кайта башлау',
      resetUser: 'Профильды кайта башлау',
      resetAll: 'Икеусе һеңе кайта башлау',
      resetConfirm: target => `${target}-ны өчүрәсе? Бул кайтарылмас.`,
      resetDone: files => `${files} өчүрүлдү.`,
      resetFailed: 'Йомшакты кайта башлау йөкләшмәде',
      actionStarted: name => `${name} башлады — лог куйыу...`,
      actionFailed: name => `${name} башлап булмады`,
      running: 'Иштеүдә...',
      viewLog: 'Хәрекат логы'
    }
  },
  messaging: {
    search: 'Хабарлашмаларды изләү...',
    loading: 'Хабарлашма платформаларын юклау...',
    loadFailed: 'Хабарлашма платформаларын юклау икешләне',
    states: {
      connected: 'Көшәлгән',
      connecting: 'Көшәүдә',
      disabled: 'Өчүрҙә',
      fatal: 'Хәта',
      gateway_stopped: 'Хабарлашма шлюзы тоһтатылды',
      not_configured: 'Настройка талап ителгән',
      pending_restart: 'Кайта иске күсәтү талап ителгән',
      retrying: 'Каятадан урыннау',
      startup_failed: 'Иске күсәтү икешләне'
    },
    unknown: 'Белгесе',
    hintPendingRestart: 'Статус барынан шлюзыны кайта иске күсәтәге, бу өзгәртеүни күңелләтәге.',
    hintGatewayStopped: 'Статус барынан шлюзыны иске күсәтәге, уланыу үчен.',
    credentialsSet: 'Киләү мәғлүмәттәре белдерелде',
    needsSetup: 'Настройка талап ителгән',
    gatewayStopped: 'Хабарлашма шлюзы тоһтатылды',
    getCredentials: 'Күслеүсеҙҙегезне алыңыз',
    openSetupGuide: 'Күрһәтмә нигезләү һөйләмене ачыңыз',
    required: 'Миндетле',
    recommended: 'Тавсия итәлек',
    advanced: count => `Күрәш (${count})`,
    noTokenNeeded:
      'Бу платформа бу ердә токен талап итмәй. Югарыдағы күрһәтмә нигезләү һөйләмене колдонуңыз, андан кийин төбәндә ишке түшерегез.',
    enabled: 'Ишке түшерелгән',
    disabled: 'Ысыҡ ташлаған',
    unsavedChanges: 'Сакланмаған үҙгәртеүләр',
    saving: 'Саклап булып...',
    saveChanges: 'Үҙгәртеүләрне саклау',
    saved: 'Сакланды',
    replaceValue: 'Һазырғы мәғлүматны алмаштыру',
    openDocs: 'Документтарны ачыу',
    clearField: key => `${key}-ны тазалау`,
    enableAria: name => `${name}-ны ишләтеү`,
    disableAria: name => `${name}-ны тотау`,
    platformEnabled: name => `${name} ишләтеүге алды`,
    platformDisabled: name => `${name} тотатылды`,
    restartToApply: 'Бу үҙгәртеү шлюзны кайта ишке түшүргән соң күче барға кире.',
    setupSaved: name => `${name} настройка сакланды`,
    restartToReconnect: 'Яңы күслеүсеҙҙәр шлюзны кайта ишке түшүргән соң күче барға кире.',
    keyCleared: key => `${key} тазаланды`,
    setupUpdated: name => `${name} настройка яңартылды.`,
    failedUpdate: name => `${name}-ны яңартып булмады`,
    failedSave: name => `${name}-ны саклап булмады`,
    failedClear: key => `${key}-ны тазалап булмады`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токены',
        help: '@BotFather арҡылы бот ясаңыз, андан кийин берергә токенны ясып китерегез.',
        placeholder: 'Telegram бот токенны ясып китерегез'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Рөхсәт итәлек Telegram хулланусы ID-ҙары',
        help: 'Тавсия итәлек. @userinfobot дан вирғүл арҡылы аерылған сан ID-ҙар. Бусыз кем дегенсе СМС юлап билә.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Телеграм блокланған торларда ләҙер хәҙерле.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токены',
        help: 'Discord Developer Portal-да өлөштә ясап, бот қошып, аның токенын юлда.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Рөхсәт итәлгән Discord хәҙерле ID-ҙары',
        help: 'Тавсия итәлә. Үтәү билен аертелгән Discord хәҙерле ID-ҙары.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Жауап усылы',
        help: 'Беренсе, һәмме, яки йәҡ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Барлыҡ Discord хәҙерлесе рөхсәт итәү',
        help: 'Һәммәтә ясауға ләҙер. Дөңөлтә, кем деген ботка DM юлашырға рөхсәт ите, рөхсәт листынсыз.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Үй канал ID',
        help: 'Бот проактив хабарлар юлай торған канал (cron нәтиҗәсе, эскәртеүләр).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Үй канал исеме',
        help: 'Логларда һәм статус нәтиҗәсендә үй каналы исеме.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Барлыҡ iMessage хәҙерлесе рөхсәт итәү',
        help: 'Дөңөлтә, BlueBubbles рөхсәт листына атырма.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Барлыҡ Mattermost хәҙерлесе рөхсәт итәү'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Үй канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Барлыҡ QQ хәҙерлесе рөхсәт итәү'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ үй канал',
        help: 'По умолчанию канал или группа для cron доставки.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Имя канала QQ по умолчанию.'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен бота Slack.',
        help: 'Используйте токен бота Slack после установки приложения.',
        placeholder: 'Вставьте токен бота Slack.'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен приложения Slack.',
        help: 'Используйте токен приложения для Socket Mode.',
        placeholder: 'Вставьте токен приложения Slack.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Разрешенные ID пользователей Slack.',
        help: 'Рекомендуемый. Разделенные запятой ID Slack.'
      },
      MATTERMOST_URL: {
        label: 'Серверный URL.',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен бота.'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Разрешенные ID.',
        help: 'Рекомендуемый. ID Mattermost, разделенные запятой.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL хостинга.',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен доступа.'
      },
      MATRIX_USER_ID: {
        label: 'ID пользователя бота.',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Рөхсәт итәлек Matrix хулланучы ID-ҙары',
        help: 'Тавсия итәлек. @user:server форматында, үтәү билен аертелгән хулланучы ID-ҙары.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal көпүрө URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Ишләп тора signal-cli REST көпүрөсе URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефон нөмөре',
        help: 'Сезнең signal-cli көпүрөсеге тіркелгән нөмөр.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Рөхсәт итәлек Signal хулланучылар',
        help: 'Тавсия итәлек. Үтәү билен аертелгән Signal идентификаторлары.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp көпүрөсене ишләтеү',
        help: 'Төмөнкө тумблер арҡылы автоматик белдерелә. Эгер сез һажатыңыңы белмәсәңез, һаҡлай утырыу.'
      },
      WHATSAPP_MODE: {
        label: 'Көпүрө режемы'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Рөхсәт итәлек WhatsApp хулланучылар',
        help: 'Тавсия итәлек. Үтәү билен аертелгән телефон нөмөрҙәр яки WhatsApp ID-ҙары.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Веб-хукларды изләү...',
    loading: 'Веб-хуклар юклап тора...',
    loadFailed: 'Веб-хуклар юклалмады',
    subscriptions: (count: number) => `Объяналар (${count})`,
    hint: 'Ағзалыҡлар үзгәртеү қабул ишләгенде яңыланый. Абруй итәлек ағзалыҡлар кирәү ивентларды рад итә.',
    empty: 'Хәзерге вакытта веб-хук ағзалыҡлары юҡ.',
    disabledTitle: 'Веб-хук қабул итеп ирәү абруй итәлек',
    disabledBody:
      'Веб-хуклар өсө шлюз платформасы. Бул ергә теләгенде HTTP ивентларға рөхсәт итәсе; чат каналлары һазер теләнгәнде, әгәр обуна Telegram, Discord, Slack яки башка каналға береш итәсе.',
    enable: 'Веб-хукларды иҫәске асыр',
    enabling: 'Иҫәске асырыу...',
    enabled: (name: string) => `Иске аштырылган: "${name}"`,
    disabled: (name: string) => `Өчүртелгән: "${name}"`,
    enableRow: 'Иҫәске асыр',
    disableRow: 'Өчүр',
    delete: 'Юл',
    deleting: 'Юлап бетереү...',
    deleted: 'Веб-хук юлынды',
    deleteTitle: 'Веб-хукны юл',
    deleteDescPrefix: 'Бу даими юлап бетереш',
    deleteDescSuffix: '. Бул кайтарып булмас.',
    deleteFailed: (name: string) => `"${name}" өчүртелмәде`,
    toggleFailed: (name: string) => `"${name}" яңартылмады`,
    newSubscription: 'Яңы обуна',
    restarting: 'Шлюз кайта иҫәске тутырыла...',
    restartNeeded:
      'Веб-хуклар иҫәске асылған, ләкин шлюз һазер кайта иҫәске тутырыу теләсе, кабыл итәүче онлайн булырга тиклем.',
    restartGateway: 'Шлюзны кайта иҫәске тутыр',
    restartingGateway: 'Кайта иҫәске тутырыу...',
    restartFailed: (detail: string) => `Шлюз қайта иске түштермеде${detail}`,
    enabledRestarting: 'Веб-хуклар иҫәске асылған; шлюз кайта иҫәске тутырыла...',
    all: '(бөтө)',
    deliverOnly: 'береш һөҙөндә',
    createdTitle: 'Обуна ясалды',
    createdSecretHint: 'Серҙе хәҙер күсереп алығыҙ — ул бары бер тапҡыр ғына күрһәтелә.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Сер (бер тапҡыр күрһәтелә)',
    done: 'Әҙер',
    fieldName: 'Исем',
    fieldNamePlaceholder: 'мәҫ., github-push',
    fieldDescription: 'Тасуирлама',
    fieldDescriptionPlaceholder: 'Был вебхук нимә эшләй (мотлаҡ түгел)',
    fieldEvents: 'Ваҡиғалар',
    fieldEventsPlaceholder: 'өтөр менән айырылған, бөтәһе өсөн буш ҡалдырығыҙ',
    fieldSkills: 'Күнекмәләр',
    fieldSkillsPlaceholder: 'өтөр менән айырылған күнекмә исемдәре (мотлаҡ түгел)',
    fieldDeliver: 'Тапшырыу урыны',
    fieldDeliverOnly: 'Тик payload ғына тапшырырға',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Был вебхук эшләгәндә агент өсөн күрһәтмәләр (мотлаҡ түгел)',
    nameRequired: 'Исем мотлаҡ',
    create: 'Булдырыу',
    creating: 'Булдырыла...',
    created: 'Булдырылды',
    createFailed: (detail: string) => `Ясау мөмкин булмады: ${detail}`,
    copy: 'Күсәмәлеү',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электрон почта',
      github_comment: 'GitHub комментарий'
    }
  },
  profiles: {
    close: 'Профильдәрҙе ябыу',
    nameHint: 'Кесе хәтфтәр, һәрбийҙәр, дефистар һәм астынғы сызықтар. Хәтф йәки һәрбий менән башланырға тик.',
    title: 'Профильдәр',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профильдәрҙе эҙләү...',
    loading: 'Профильдәр йөкләнә...',
    newProfile: 'Яңы профиль',
    allProfiles: 'Бөтә профильдәр',
    showAllProfiles: 'Бөтә профильдәрҙе күрсәтеү',
    switchToProfile: name => `${name}-га ауылыу`,
    manageProfiles: 'Профильдәрҙе идара итеү…',
    actionsFor: name => `${name} үчөн әрекеттәр`,
    color: 'Төс…',
    colorFor: name => `${name} үчөн рәнг`,
    setColor: color => `Рәнг беләү ${color}`,
    autoColor: 'Автоматик',
    noProfiles: 'Профильдәр әһә.',
    selectPrompt: 'Детальдәрын ҡарау өсөн профиль һайлағыҙ.',
    refresh: 'Профилдәрҙе яңыртыу',
    refreshing: 'Профилдәр яңыртыла...',
    default: 'ғәҙәти',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'мөхит',
    defaultBadge: 'Ғәҙәти',
    rename: 'Исемен үҙгәртеү',
    renameMenu: 'Исемен үҙгәртеү…',
    editSoul: 'SOUL.md үҙгәртеү…',
    copySetup: 'Көйләүҙе күсереү',
    copying: 'Күсерелә...',
    modelLabel: 'Модель',
    skillsLabel: 'Күнекмәләр',
    notSet: 'Билдәләнмәгән',
    soulDesc: 'Был профилгә һалынған системалы промпт һәм персона күрһәтмәләре.',
    soulOptional: 'мәжбүри түгел',
    soulPlaceholder: mode => `Бул профиль үчөн система промпты / персонаж.
Бош калдырыу аркасында ${mode} стандарт сакланый.`,
    soulPlaceholderCloned: 'клонланған',
    soulPlaceholderEmpty: 'буш',
    unsavedChanges: 'Һаҡланмаған үҙгәрештәр',
    loadingSoul: 'SOUL.md йөкләнә...',
    emptySoul: 'Буш SOUL.md — персонаны яҙа башлағыҙ...',
    saving: 'Саклап булдыр...',
    saveSoul: 'SOUL.md-ны саклау',
    deleteTitle: 'Профильды өчүрәсе?',
    deleteDescPrefix: 'Бу  өчәтәсе',
    deleteDescMid: 'һәм аның  өчәтәсе',
    deleteDescSuffix: 'директориясе. Бул керте алмас.',
    deleting: 'Өчәтә...',
    createDesc: 'Профильдар тәуәлсез OpenAmer иртелегендәре: бөлек конфиг, кыйынлыҡлар һәм SOUL.md.',
    nameLabel: 'Исем',
    cloneFrom: 'Клонлап алыу',
    cloneFromNone: 'Юҡ (бош)',
    cloneFromDesc: 'Сайланган манба профильдан конфиг, кыйынлыҡлар һәм SOUL.md көчәреп алына.',
    cloneFromDefault: 'Тәүәлсез профильдан клонлап алыу',
    cloneFromDefaultDesc: 'Сезнең тәүәлсез профилезнен конфиг, кыйынлыҡлар һәм SOUL.md көчәреп алыу.',
    invalidName: hint => `Насып исем. ${hint}`,
    nameRequired: 'Исем талап итәлә.',
    creating: 'Яратып булдыр...',
    createAction: 'Профиль ярату',
    renameTitle: 'Профильға яңы исем бетереү',
    renameDescPrefix: 'Исем өҫгәртеү профиль директорияһын һәм  ичиндеги эшләп бетерәү скриптларын яңарта',
    renameDescSuffix: '.',
    newNameLabel: 'Яңы исем',
    renaming: 'Исем өҫгәртеү...',
    created: 'Профиль ясалды',
    renamed: 'Профиль исеме өҫгәртелде',
    deleted: 'Профиль өчүрделде',
    setupCopied: 'Ҡоролма буйруғы көшәтелде',
    soulSaved: 'SOUL.md сакланды',
    failedLoad: 'Профильдар юклап булмады',
    failedDelete: 'Профиль өчәрергә булмады',
    failedCopy: 'Ҡоролма буйруғын көшәрергә булмады',
    failedLoadSoul: 'SOUL.md юклап булмады',
    failedSaveSoul: 'SOUL.md саклап булмады',
    failedCreate: 'Профиль ясап булмады',
    failedRename: 'Профиль исемене өҫгәртергә булмады'
  },
  cron: {
    close: 'Cron-ны ябыу',
    title: 'Рейсәттәге ишләр',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron ишләрен изләү...',
    loading: 'Cron ишләре юклап булыр...',
    states: {
      enabled: 'иске асылған',
      scheduled: 'рейсәттә',
      running: 'запущен',
      paused: 'приостановлен',
      disabled: 'отключен',
      error: 'ошибка',
      completed: 'завершен'
    },
    deliveryLabels: {
      local: 'Этот рабочий стол',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электрон почта'
    },
    scheduleLabels: {
      daily: 'Ежедневно',
      weekdays: 'Понедельники–пятницы',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      hourly: 'Часно',
      'every-15-minutes': 'каждые 15 минут',
      custom: 'Пользовательский'
    },
    scheduleHints: {
      daily: 'Каждый день в 9:00 утра',
      weekdays: 'Понедельник–пятница в 9:00 утра',
      weekly: 'Каждый понедельник в 9:00 утра',
      monthly: 'Хар айың беренсе күнө сағат 9:00-да',
      hourly: 'Хар сағаттың башына',
      'every-15-minutes': 'Хар 15 минутта',
      custom: 'Cron синтаксис немесе теле языҡ'
    },
    days: {
      '0': 'Якшәмбе',
      '1': 'Дүшәмбе',
      '2': 'Сишәмбе',
      '3': 'Чәршәмбе',
      '4': 'Күнешәмбе',
      '5': 'Юма',
      '6': 'Шәмбе',
      '7': 'Якшәмбе'
    },
    dayFallback: value => `күн ${value}`,
    everyDayAt: time => `Хәр күн ${time}-да`,
    weekdaysAt: time => `Хәфте күннәре ${time}-да`,
    everyDayOfWeekAt: (day, time) => `Хәр ${day} ${time}-да`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ай сайын ${dayOfMonth}-күн ${time}-да`,
    topOfHour: 'Хар сағаттың башына',
    everyHourAt: minute => `Хәр саат :${minute}-да`,
    newCron: 'Яңы cron',
    emptyDescNew:
      'Крон ифадесе буйынса ишләтәсе промптны рәвешләндерегез. OpenAmer аны ишләтеп, һуңғы нәтижәләрне сиз тапкан юлга йөндәтәсе.',
    emptyDescSearch: 'Күплөк изләү сөрен тегеүсе.',
    emptyTitleNew: 'Хәзерге вакытта рәвешләнгән ишләр юҡ',
    emptyTitleSearch: 'Уйышлар юҡ',
    last: 'Ахырғы:',
    next: 'Кеүексе:',
    noRuns: 'Һələ иҫтеп юлланмаған',
    manage: 'Башҡарғы',
    showRuns: 'Иҫтеп юлланмаларҙы күрһәт',
    hideRuns: 'Иҫтеп юлланмаларҙы яшерыу',
    runHistory: 'Иҫтеп юлланма тарихы',
    actionsFor: title => `${title} үчөн әрекеттәр`,
    actionsTitle: 'Cron ишләрендәге әйләнмәләр',
    resume: 'Cron-ны дауам итәү',
    pause: 'Cron-ны тотоу',
    resumeTitle: 'Дауам итәү',
    pauseTitle: 'Тотоу',
    triggerNow: 'Һазер икмәкләндір',
    edit: 'Cron-ны өҫгәртү',
    deleteTitle: 'Cron ишен өчүрәсеҙме?',
    deleteDescPrefix: 'Бу  өчәрер',
    deleteDescSuffix: 'даими. Ул дара тотота.',
    deleting: 'Өчәреп булып...',
    resumed: 'Cron дауам итәүгә алды',
    paused: 'Cron тототылды',
    triggered: 'Cron икмәкләнде',
    deleted: 'Cron өчүрүлдү',
    created: 'Крон ясалды',
    updated: 'Крон яңартылды',
    failedLoad: 'Крон ишләрен юклап булмады',
    failedUpdate: 'Крон ишен яңартып булмады',
    failedTrigger: 'Крон ишен ишләтеп булмады',
    failedDelete: 'Крон ишен өчүрә алмады',
    failedSave: 'Крон ишен саклап булмады',
    editTitle: 'Крон ишен өзгәртеү',
    createTitle: 'Яңы крон ише',
    editDesc: 'График, сурау же итәү максатын яңартыңыз. Өзгәртеүләр кесеки ишләүдә күче барға кирер.',
    createDesc:
      'Сурауны автоматик ишләтәсе график ясаңыз. Крон синтаксисе же "һәр 15 минут" сыяҡ натурал ифаде колдоноңоз.',
    nameLabel: 'Исем',
    namePlaceholder: 'Иртәге хабарлама',
    promptLabel: 'Сурау',
    promptPlaceholder: 'Мин уҡымаған Slack тредҙарең хөҙөмөтәп, эл. почтамға топ 5-ен юлда...',
    frequencyLabel: 'Һаулыҡ',
    deliverLabel: 'Итәү',
    deliverNeedsHomeChannel: 'биринче урын каналын белдерергә',
    modelLabel: 'Модель',
    modelDefault: 'Стандарт (глобаль модель)',
    customScheduleLabel: 'Мөхәррир график',
    customPlaceholder: '0 9 * * * яки һөфтә күнҙәрҙә 9-да',
    customHint: 'Cron ифадесе, яки "һәр сағат" яки "һөфтә күнҙәрҙә 9-да" килеп юлламалар',
    optional: 'Ихтиярлы',
    promptRequired: 'Талпыш талап итәлә.',
    promptScheduleRequired: 'Талпыш һәм график талап итәлә.',
    scheduleRequired: 'График талап итәлә.',
    scriptOnlyEditHint: 'Скрипт-хусы вакыт (AI талпыш юк). Иш ID:',
    saveChanges: 'Өзгәртеүҙәрҙе саҡла',
    createAction: 'Cron яһау',
    tabs: {
      jobs: 'Ишләр',
      blueprints: 'Моделләр'
    },
    blueprints: {
      tab: 'Моделләр',
      startFrom: 'Башлау',
      custom: 'Мөхәррир',
      subtitle: 'Тайынланған автоматизациялар',
      dialogDesc: 'Төплөктәрҙе толтырып, график яһау.',
      scheduleIt: 'График яһау',
      scheduling: 'График яһау...',
      scheduled: 'Модел графикланды',
      loading: 'Мәшхүрләр юкланый...',
      failedLoad: 'Мәшхүрләр юклалмады',
      emptyTitle: 'Мәшхүрләр йоҡ',
      emptyDesc: 'Бу бэкендта автоматизация мәшхүрләре йоҡ.'
    },
    runOk: 'Ярай',
    runFailed: 'Уңышһыҙ'
  },
  artifacts: {
    search: 'Артефактларды изләү...',
    refresh: 'Артефактларды яңарту',
    refreshing: 'Артефактлар яңартыла',
    indexing: 'Соңғы сессия артефактлары индекслап бетереү',
    tabAll: 'Бары',
    tabImages: 'Рәсемләр',
    tabFiles: 'Файлдар',
    tabLinks: 'Ссылкалар',
    noArtifactsTitle: 'Артефактлар табылмады',
    noArtifactsDesc: 'Ясалган рәсемләр һәм файл натыйжалары сессиялар ясап буйганда бул жерде күрсәтелә.',
    failedLoad: 'Артефактлар юклалмады',
    openFailed: 'Асыу иәшәүсе',
    itemsImage: 'рәсемләр',
    itemsLink: 'ссылкалар',
    itemsFile: 'файлдар',
    itemsGeneric: 'элементтар',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} бетене ${page}-га бару`,
    colTitleLink: 'Ссылка исеме',
    colTitleFile: 'Исем',
    colTitleDefault: 'Хуң / исем',
    colLocationLink: 'URL',
    colLocationFile: 'Йол',
    colLocationDefault: 'Урын',
    colSession: 'Сессия',
    kindImage: 'Рәсем',
    kindFile: 'Файл',
    kindLink: 'Ссылка',
    chat: 'Чат',
    copyUrl: 'URL-ны көшәү',
    copyPath: 'Йолды көшәү'
  },
  sidebar: {
    nav: {
      'new-session': 'Яңа сессия',
      skills: 'Мөмкинлекләр',
      messaging: 'Хәбәрләшү',
      artifacts: 'Артефактлар'
    },
    searchAria: 'Сессияларды изләү',
    searchPlaceholder: 'Сессияларды изләү…',
    clearSearch: 'Иҙгеү тозалау',
    noMatch: query => `“${query}” гәүәле сессия йок`,
    results: 'Нәтиҙәр',
    pinned: 'Биреләнгән',
    sessions: 'Сессиялар',
    cronJobs: 'Cron ишләре',
    groupAriaGrouped: 'Сессияларды бер рөхсәттә күрсәтәү',
    groupAriaUngrouped: 'Сессияларды эш аңыуына карап гуртһау',
    showProjects: 'Лойиҙларды күрсәтәү',
    showSessions: 'Сессияларды күрсәтәү',
    groupTitleGrouped: 'Сессияларны гуртһауны бейәтәү',
    groupTitleUngrouped: 'Эш аңыуына карап гуртһау',
    allPinned: 'Бул ердә һәр нәрсә биреләнгән. Сөйләшүкне биреләүдән алып, яҡындагыларға күрсәтәү.',
    shiftClickHint: 'Shift+басылма арҡасында сөйләшүкне биреләү',
    noWorkspace: 'Эш аңыуы юҡ',
    noProject: 'Лойиҙ юҡ',
    projectEmpty: 'Һәзерсе сессиялар юҡ',
    noSessions: 'Һәзерсе сессиялар юҡ',
    projects: {
      sectionLabel: 'Лойиҙлар',
      newButton: 'Яңы лойиҙ',
      createTitle: 'Яңы лойиҙ',
      createDesc: 'Иҫемләш тормоҡы нигезләнәү һәм бер несе папкаларҙы қошу.',
      renameTitle: 'Лойиҙҙы иҫемләү',
      addFolderTitle: 'Папка қошу',
      namePlaceholder: 'Мәсәлән, Skunkworks',
      foldersLabel: 'Папкалар',
      ideaLabel: 'Фикыр',
      ideaPlaceholder: 'Бу лойиҙ ни һаҡлау? (IDEA.md-га яҙыла)',
      ideaGenerate: 'Фикыр ясау',
      ideaGenerating: 'Ясала…',
      ideaShuffle: 'Шаблондарҙы аралаштыру',
      noFolders: 'Һələ папкалар қосылмаған.',
      addFolder: 'Папка қошу',
      primaryBadge: 'Баш',
      removeFolder: 'Өчерү',
      create: 'Ясау',
      menu: 'Лойиҙ әҙәмләре',
      menuRename: 'Иҫемләү',
      menuAppearance: 'Күренеш',
      noColor: 'Рәнг юҡ',
      menuAddFolder: 'Папка қошу',
      menuSetActive: 'Фаол итәү',
      menuDelete: 'Уҙату',
      reveal: 'Каталогында күрсәтәү',
      copyPath: 'Йолды көйләү',
      removeFromSidebar: 'Янлыҡ панелдан яшерәү',
      createFailed: 'Лойиҡа ясаламады',
      staleBackend:
        'OpenAmer бэкендын яңартып, лойиҡалар ясауға рөхсәт бериң — синең бэкенд бу десктоп приложение-дан эскә (Настройкалар → Яңартыулар → Бэкенд).',
      deleteConfirm:
        'Бу OpenAmer-дан сакланған лойиҡаны уҙата. Файлдар, git репозиторийлар һәм worktree-лар үзгәрмәс калараҡ.',
      startWork: 'Яңы worktree',
      newWorktreeTitle: 'Яңы worktree',
      newWorktreeDesc: 'Бу worktree үсән булмаһы исемең бериң.',
      branchPlaceholder: 'мәс. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Булмаҡларды изләү…',
      baseBranchNone: 'Булмаҡлар табылмады',
      startWorkFailed: 'Worktree ясаламады',
      convertBranch: 'Булмаҡны айландыру…',
      convertBranchTitle: 'Булмаҡны айландыру',
      convertBranchDesc: 'Асылған булмаҡларды ач, яки бош булмаҡ үсән worktree яса.',
      convertBranchPlaceholder: 'Булмаҡларды изләү…',
      convertBranchInstead: 'Мөҗөл булмаҡны айландыру',
      branchOpenExisting: 'ачыу',
      branchSwitchHome: 'үй бетене алмаштыру',
      branchCreateWorktree: 'яңы worktree',
      branchesLoading: 'Ағаҙлар юкланый…',
      noBranches: 'Ағаҙ табылмады',
      removeWorktree: 'Worktree-ны өчүрү',
      removeWorktreeFailed: 'Worktree-ны өчүрә алмады (сакланмаган үҙгәртеүләр бар?)',
      removeWorktreeConfirm:
        'Git-тен өчүрү (worktree директориясын өчүрә, ағаҙ калдыра), яки мәҙән тарафлыҡтан юлдашты юәшерәп, worktree-ны дискка калдырыу',
      removeWorktreeDirty:
        'Бул worktree-да сакланмаган үҙгәртеүләр бар. Мажбурлап өчүрү (шул үҙгәртеүләрне йыҡыу), яки юлдашты юәшерәп, дискка калдырыу',
      forceRemove: 'Мажбурлап өчүрү',
      enter: label => `${label}-ны ачу`,
      reorder: label => `${label}-ны тартипка китерү`,
      toggle: label => `${label} сессияларын алмаштыру`,
      back: 'Бүтә лойиҙлар'
    },
    newSessionIn: label => `${label}-да яңа сессия`,
    showMoreIn: (count, label) => `Prikaži još ${count} u ${label}`,
    loading: 'Юкланый…',
    loadMore: 'Тәүге юклау',
    loadCount: step => `Тәгә ${step} юклау`,
    row: {
      pin: 'Булаҡлау',
      unpin: 'Булаҡлауны бейәтеү',
      copyId: 'ID-ны көйләү',
      export: 'Экспорт',
      branchFrom: 'Ағаҙ',
      rename: 'Йөҙөнө үҙгәртү',
      archive: 'Архив',
      newWindow: 'Яңы терезе',
      hideTabBar: 'Вкладкалар панелен йәшерәү',
      openInNewTab: 'Яңы вкладкада ачыу',
      openInSplit: 'Бөлекте ачыу',
      copyIdFailed: 'Сессия ID-ын көчерә алмадык',
      actionsFor: title => `${title} үчөн әрекеттәр`,
      sessionActions: 'Сессия әйләнештәре',
      sessionRunning: 'Сессия иштеүде',
      needsInput: 'Сезнең киреүегез теләү',
      waitingForAnswer: 'Сезнең жауабыгызды күтә',
      finishedUnread: 'Якты — укыланмаган',
      backgroundRunning: 'Фон тапшырма иштеүде',
      handoffOrigin: platform => `${platform}-дан бертелгән`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      renamed: 'Йөңәлтеү өлгөн',
      renameFailed: 'Йөңәлтеү мөмкин булмады',
      renameTitle: 'Сессияны йөңәлтәү',
      renameDesc: 'Бу сөйләшүгә эшләнгән исем бериң. Бош калдырырға тошондо тошондо.',
      untitledPlaceholder: 'Исемсез сессия',
      untitledChat: id => `Сөйләш ${id}`,
      ageNow: 'хәзер',
      ageDay: 'к',
      ageHour: 'с',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Бүген беренсе',
      yesterday: 'Түне',
      thisWeek: 'Бу һефте беренсе',
      lastWeek: 'Утган һефте',
      thisMonth: 'Бу ай беренсе'
    }
  },
  composer: {
    message: 'Хабар',
    wakingProfile: profile => `Уяна ${profile}…`,
    placeholderStarting: 'OpenAmer башлап булдыра...',
    placeholderReconnecting: 'OpenAmer-ға кайта уланып булдыра…',
    placeholderFollowUp: 'Күсеwau юлла',
    newSessionPlaceholders: [
      'Без ни ясайбыз?',
      'OpenAmer-га тапсырма бериң',
      'Син ни һайал итәсең?',
      'Син һажәт иткән нәрсәңне тасуф ит',
      'Без ни ишләп бетерәй?',
      'Һәр нәрсә сора',
      'Маҡсат белән башла'
    ],
    followUpPlaceholders: [
      'Давом итәсе сороңны юлла',
      'Төш контекст кош',
      'Сороңны яҡшыла',
      'Кеүек ни?',
      'Давом итәрергә телә',
      'Тартып узат',
      'Өзгәртегесе я давом итәрегесе'
    ],
    startVoice: 'Сөйләшү башла',
    queueMessage: 'Куйрук хабар',
    steer: 'Мөҙдәге иш башкару',
    stop: 'Тоҡта',
    send: 'Юлла',
    speaking: 'Сөйләй',
    transcribing: 'Яҙып булдыра',
    thinking: 'Уйлап булдыра',
    muted: 'Тикләнгән',
    listening: 'Тыңлап булдыра',
    muteMic: 'Микрофонны тиклә',
    unmuteMic: 'Микрофонны ундарҡа алыу',
    stopListening: 'Тынлап бетереп, юлла',
    stopShort: 'Төш',
    endConversation: 'Сөйләшүҙ бетәү',
    endShort: 'Бетәү',
    stopDictation: 'Диктантты төшәтәү',
    transcribingDictation: 'Диктантты һәҙерләү',
    voiceDictation: 'Сәс диктанты',
    speakReplies: 'Жауапларды ыҡыу',
    stopSpeakingReplies: 'Жауапларды ыҡыуны төшәтәү',
    lookupLoading: 'Иҫкәртәү…',
    lookupNoMatches: 'Уйышлар юҡ.',
    lookupTry: 'Һөҙмәт итәгеҙ',
    lookupOr: 'яки',
    commonCommands: 'Мөмкин булған буйруҡтар',
    hotkeys: 'Тыш клавиштар',
    helpFooter: 'тол панель аша · backspace яшаш',
    commandDescs: {
      '/help': 'буйруҡтар һәм тыш клавиштардың тол рөхсәте',
      '/clear': 'яңа сессия башлау',
      '/resume': 'алдыңғы сессияны дауам итәү',
      '/details': 'транскрипт мәгълюмәт дәрежесе буйынса идарә итәү',
      '/copy': 'сайланған немесе соңғы ярдәмсе хәбәрене көшәрергә',
      '/quit': 'OpenAmer-дан чығыу'
    },
    hotkeyDescs: {
      'composer.mention': 'файлдар, папкалар, URL, git касылмасы',
      'composer.slash': 'слэш команда палитраһы',
      'composer.help': 'быу ярдәм (үчәрергә - delete)',
      'composer.sendNewline': 'йөндәрергә · Shift+Enter - яңа сап',
      'composer.sendQueued': 'келесе күтәреләгән үренни йөндәрергә',
      'keybinds.openPanel': 'бөтөн клавиатура кысқа юлдары',
      'composer.cancel': 'поповерны ябыу · ишты бейәтәү',
      'composer.history': 'поповер / тарих арасында айлану'
    },
    attachUrlTitle: 'URL кабыл итәү',
    attachUrlDesc: 'OpenAmer бетне алып, аны бу үренгә контекст катары кабыл итер.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'тулы URL-ны кабыл итәгез, мисален',
    attach: 'Кабыл итәү',
    queued: count => `${count} Навбатта`,
    queuedPaused: count => `${count} Навбатта — тоҡталған`,
    attachmentOnly: 'фаqat кабыл иткән үрен',
    emptyTurn: 'бош үрен',
    attachments: count => `${count} файл${count === 1 ? '' : 's'}`,
    editingInComposer: 'композиторда таҙырыу',
    editingQueuedInComposer: 'композиторда күтәреләгән үренне таҙырыу',
    queueEdit: 'ТӨЗӘТ',
    queueSendNext: 'КЕЙЕНГЕ',
    queueSend: 'ЮБЕРҮ',
    queueDelete: 'ӨЧЕРҮ',
    queueResume: 'ДАВАМ ИТЕРҮ',
    queueResumeTip: 'ТОХТАТУ БИЛӘН ТОХТАТЫЛҒАН — КУЙЫЛҒАН УРИНЛАРНЫ ЮБЕРҮНЕ ДАВАМ ИТЕРҮ',
    queueStuckTitle: 'КУЙЫЛҒАН ХАБАР ЮБЕРИЛМӘГӘН',
    queueStuckBody: 'БИР КУЙЫЛҒАН УРЫН ЮБЕРҮДӘ КАТА БЕРҘЕ. УЛ ХӘЛЕ КУЙЫЛҒАНДА — ЯНА ЮБЕРҮГӘ ҺӘРЕКӘТ ИТЕГЕЗ.',
    previewUnavailable: 'АЛДЫН АЛА КӨРҘҮ ЙОҠ',
    previewLabel: label => `Карап бак ${label}`,
    couldNotPreview: label => `Карап бактырыу мөмкин булмады ${label}`,
    removeAttachment: label => `Учур ${label}`,
    dictating: 'ДИКТАТОРЛАП БАТЫРҒА',
    preparingAudio: 'АУДИО ТӨШӘЛӘ',
    speakingResponse: 'ЖАУАП АҒЫЛЛАП БАТЫРҒА',
    readingAloud: 'АҒЫЛЛАП УҠЫП БАТЫРҒА',
    themeSuggestions: 'СТОЛ УСТЫ ТЕМАЛАРЫ ҺӘКЛӘНДӘРЕ',
    noMatchingThemes: 'МОС КЕЛҘӘН ТЕМАЛАР ЙОҠ.',
    themeTryPre: 'ҺӘРЕКӘТ ИТЕГЕЗ',
    themeTryPost: '.',
    attachLabel: 'БЕЛӘШТЕРҮ',
    files: 'ФАЙЛЛАР…',
    folder: 'КАТАЛОГ…',
    images: 'Изображения…',
    pasteImage: 'Вставить изображение',
    url: 'URL…',
    promptSnippets: 'Промпт‑фрагменты…',
    tipPre: 'Совет: введите',
    tipPost: 'Для ссылки на файлы',
    snippetsTitle: 'Промпт‑фрагменты…',
    snippetsDesc: 'Выберите шаблон для вставки',
    dropFiles: 'Положите файлы для прикрепления',
    dropSession: 'Свяжите этот чат',
    snippets: {
      codeReview: {
        label: 'Просмотр кода',
        description:
          'Аудит текущей изменения на наличие регрессий, пропущенных краевых случаев и отсутствующих тестов.',
        text: 'Пожалуйста, проверьте на ошибки, регрессии и отсутствующие тесты.'
      },
      implementationPlan: {
        label: 'План реализации',
        description: 'Определите подход перед изменением кода, чтобы diff оставался сосредоточенным.',
        text: 'Сделайте краткий план реализации перед изменением кода.'
      },
      explainThis: {
        label: 'Объясните это',
        description: 'Покажите, как работает выбранный код, и укажите ключевые файлы.',
        text: 'Пожалуйста, объясните, как это работает, и укажите ключевые файлы.'
      }
    },
    promptLab: {
      title: 'Промпт лабораторияһы',
      description: 'Үҙеңде, тема буйынса ҡараҙ, йәки үҙ промпттарыңды һаҡла.',
      searchPlaceholder: 'Промпттар табыу',
      saved: 'Һаҡланған промпттар',
      savedEmpty: 'Һаҡланған промпттар әһә юҡ',
      topicsTitle: 'Темалар',
      showLess: 'Аҙыр күрһәт',
      showMore: 'Күбрәк күрһәт',
      filterAll: 'Барлыҡы',
      filterCore: 'OpenAmer',
      filterOwn: 'Миндә',
      empty: 'Промпт тапҡан юҡ',
      emptyHint: 'Башҡа тема һуҡлаһыңыз йәки һәҙирҙе таҡла.',
      newPrompt: 'Яңы промпт',
      newPromptTitle: 'Тағыл',
      newPromptBody: '[Урын-алмаштар] менән промпт тексты',
      savePrompt: 'Промптты һаҡла',
      cancelPrompt: 'Баш тарт',
      bookmark: 'Промптты бейҙеккә алыу',
      unsavePrompt: 'Бейҙекте алып ташла',
      removePrompt: 'Промптты юҡ ит',
      suggestedByCore: 'OpenAmer тарапынан тәкдим ителгән',
      createdByYou: 'Һеҙ тарапынан яҙылған',
      insertHint: 'промптҙа баҫҡыҙ — уны яҙу редакторына өстәй',
      topics: {
        analyze: 'Талдау',
        ask: 'Үҙеү',
        assist: 'Ярҙамлыу',
        followUp: 'Эслеш',
        code: 'Код',
        create: 'Яҙыу',
        edit: 'Төҙәмәләү',
        learn: 'Өҙөнөү',
        optimize: 'Оптимизациялау',
        personalize: 'Шәхсиләштереү',
        prepare: 'Әҙерләү',
        troubleshoot: 'Мәселеләрҙе хәл итеү'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] өсөн AI ярҙамлы талдауҙы ҡул менән талдау менән салыштыр: көсөндөр, күҙһөмдөр һәм ҡайҙан мөмкинлек өҫтөнөш өсөн өстөн өтөр.',
          title: 'AI-ты ҡул менән талдау менән салыштыр'
        },
        'compare-options': {
          body: '[Option A] һәм [Option B] варианттарының [project] өсөн бер уҡ та критерий буйынса өстөн һәм кеменеклерегән тәкшер, һуң берәүһен сөнөбе менән тәҡдим ит.',
          title: 'A һәм B варианттарын салыштыр'
        },
        'compare-history': {
          body: '[projects or approaches] [time range] даурында нисек эшләгәнен салыштыр һәм һәр ҡашан ҡулланыла торған һөҙүмдәр алы.',
          title: 'Үткән эшләмде салыштыр'
        },
        'summarize-differences': {
          body: '[tool 1] һәм [tool 2] ҡоралының [use case] өсөн төп айырмаларын таблицада ҡыҙартып һәм: мөмкинлек, хараҡат, көрәш, ҡурҡ.',
          title: 'Ҡоралдар айырмаларын ҡыҙартып һәм'
        },
        'root-cause': {
          body: '[symptom] талда, таңып сөнөн яуып эффекттан айыр. Һәр гипотеза өсөн уны һөҙөткән тикшереүҙе ата.',
          title: 'Сөнөн таңыптан айыр'
        },
        'measure-claim': {
          body: 'Менең телгәмем — [claim]. Уны икеләү йәки йоқ итеүсе өсөн төп үлчәүне билгелә, һуң үлчәп, һөҙөмдә һәрбит күрсәт.',
          title: 'Телгәмәне үлчәүгә әйләндер'
        },
        'clarify-scope': {
          body: '[task] ғамҙдәргән алдында миңгә үҙҙеңде дизайнды иң күп үҙгәртә торған биш күрәтле төшөрмә һөйлә.',
          title: 'Төҙөргән алдында аныҡла'
        },
        'challenge-assumptions': {
          body: 'Был план [area] ҡағыҙында үткән һәр бөтө һөкүмде исемлеккә индер. Ҡайҙары ҙаңланған, Ҡайҙары ҡараһан икәнлеген билләр.',
          title: 'Йәшерен һөкүмдәр асыл'
        },
        'whats-missing': {
          body: '[goal] уңылған итеп әйтү өсөн бында нимә етмәй? Дәлилдәр, тестар, документация һәм хаталарды эшләү бушлығын айырып һәр итеп.',
          title: 'Әләһидә нимә етмәй'
        },
        'decision-record': {
          body: '[decision] өсөн ҡыҫҡа қырҙан ҡарар ҡабул ҡағыҙында яҙ: шарт, ҡаралған варианттар, һуңар, эҙелмәләр һәм уны йылмаштырырға нимә керек.',
          title: 'Ҡарар ҡабул ҡағыҙында яҙ'
        },
        'second-opinion': {
          body: '[plan or code] ҡара һөкүмите менән сынғыс рецензент кеү эшлә. Уның иң беренсе ҡайҙа ватылғанын һәм уға иң арзан ҡағыҙ һәрт һуңарды әйт.',
          title: 'Икенсе фекер алы'
        },
        'plan-my-day': {
          body: 'Был проекттағы ашыҡ эштәрҙе төкөмдәр буйынса йәйлә һәм бүгөн миңгә өлдө көндө өсөн өсө һәр итеп һәм уның сәбәбен айт.',
          title: 'Көндөм бүлә'
        },
        'summarize-thread': {
          body: 'Был әңгәмәне ҡыҫҡарла: ҡабул ителгән ҡарарлар, асыҡ һөрҙөрҙәр һәм алдағы күрәләк. 150 һүҙҙең аҫтында ҡалдыр.',
          title: 'Был тарипты ҡыҫҡарла'
        },
        'draft-reply': {
          body: '[message] ға миндәм тауышымда яуап яҙ: ҡыҫҡа, фактик, артыҡ сөйләүҙеҙ. Уларҙан миңгә әләһидә бер нәмә керек икән әйт.',
          title: 'Яуап яҙ'
        },
        checklist: {
          body: '[goal] һәр элемент өсөн тикшерү аҡымдары булған тартиплы бәҙелгә әйләндер, шундаҡы дәлилдәрҙең бөтәнөсөн бүгелгән итеп белгеләнмәһен.',
          title: 'Былды бәҙелгә әйләндер'
        },
        'meeting-notes': {
          body: 'Был яҙмаларҙы эш һөрҙәргә әйләндер, һуңарҙы һәм күрәк аҡымдарын күрсәт, һуңар алдағы тартипты бәҙелгә.',
          title: 'Яҙмаларҙы эшкә әйләндер'
        },
        'resume-work': {
          body: 'Был проекттың хәҙерки хәләтен уҡып, ҡайҙа туҡтағаныбыҙҙы, нимә тикшергән һәм күрәк күрәк аҡымды айт.',
          title: 'Туҡтаған урындан дауам ит'
        },
        'find-open-todos': {
          body: 'Был проектта TODO, FIXME һәм ярым өткән код юлдарын тап, уларҙы ялғыз ҡалдырылған хәлдә хәвдәр буйынса йәйлә.',
          title: 'Асыҡ үрән тап'
        },
        'recap-session': {
          body: '[topic] буйынса һуңғы сеансты ҡыҫҡарла: дискта нимә үҙгәргән, нимә тик әйтелгән һәм әләһидә дәлилдәр керек.',
          title: 'Соңғы сессияны қысқаша жынау'
        },
        'catch-up-changes': {
          body: '[дата немесе коммит] бұрыннан бері бұл репозиторийде не өзгергенін көрсетіңіз және мінез-құлық өзгерістерін рефакторинг пен форматтаудан бөліңіз.',
          title: 'Өзгерістерді жынақтау'
        },
        'restore-context': {
          body: '[тапсырма] бойынша контекстімді репозиторий мен ескертпелерден қалпына келтіріңіз: не істейді, қалай сыналады, қайда әдетте бұзылады.',
          title: 'Контекстімді қалпына келтіру'
        },
        'code-review': {
          body: 'Ағымдағы өзгерісді регрессиялар, жіберіп қалған шеткі жағдайлар және жоқ сынақтар үшін қараңыз. Нәтижелерді ауырлығы бойынша, файл және жолымен бірге хабарлаңыз.',
          title: 'Кодты қарау'
        },
        'implementation-plan': {
          body: 'Кодқа қол тигізуден бұрын қысқа іске асыру жоспары жазыңыз: файлдар, өзгерістер реті, тәуекелдер және әр қадам қалай тексеріледі.',
          title: 'Іске асыру жоспары'
        },
        'explain-this': {
          body: 'Бұл қалай жұмыс істейтінін түсіндіріңіз және маңызды файлдарға сілтеме жасаңыз: кіру нүктесі, деректер ағыны және бірден байқалмайтын бөлік.',
          title: 'Бұл кодты түсіндіру'
        },
        'write-tests': {
          body: 'Бұл өзгеріске жетіспейтін сынақтарды жазыңыз, оның ішінде түзетуден бұрын сәтсіз болатын біреуі. Оларды іске қосып, нәтижені көрсетіңіз.',
          title: 'Жоқ сынақтарды жазу'
        },
        'find-bug': {
          body: '[симптом] неге болатынын табыңыз. Бір меңзірде бір гипотеза құрыңыз, оны өлшеумен дәлелдеңіз немесе жоққа шығарыңыз, содан кейін ғана кодты өзгертіңіз.',
          title: 'Қатені табу'
        },
        'tighten-diff': {
          body: 'Бұл өзгерісті мәселені шешетін ең аз diff-ке дейін қысқартыңыз. Недені қалдырмақ екеніңізді және неге қалдыратыныңызды тізімдеңіз.',
          title: 'Diff-ті шағын ұстау'
        },
        'scaffold-feature': {
          body: '[мүмкіндік]ті бастан-аяқ сүйектеңіз: деректер моделі, кіру нүктесі, сынақтар және құжаттама. Жасаған әр файлдың атын атаңыз.',
          title: 'Мүмкіндікті сүйектеу'
        },
        'write-readme': {
          body: 'Осы жобаға README жазыңыз: не істейді, қалай іске қосады, жұмысы қалай тексеріледі және белгілі шектеулер.',
          title: 'README жазу'
        },
        'api-endpoint': {
          body: '[ресурс] үшін endpoint қосыңыз: маршрут, валидация, қате жағдайлары және әр жағдайға бір сынақ. Бар үлгілерді ұстаңыз.',
          title: 'Endpoint қосу'
        },
        'ui-component': {
          body: '[компонент]ті бар примитивтермен жасаңыз: жүктелу, бос, қате және толық күйлер, сондай-ақ пернетақта арқылы басқару.',
          title: 'UI компонент жасау'
        },
        'sample-data': {
          body: 'Реалистик мисал мәғлүмәттәрен [entity] өсөн булдырырға: UI үтеп үтүе кәрәкле 20 юл, чикле хәлдәрҙе аҫтында күрһәтә.',
          title: 'Мисал мәғлүмәттәрен булдырырға'
        },
        'rename-across': {
          body: '[old name]-ны [new name]-ға ауыстырырға, тесттар, документтар, конфигурация да. Төзәтмәләрдән элек исемлек күрһәтегеҙ.',
          title: 'Код нигеҙендә ауыстырырға'
        },
        'extract-function': {
          body: '[block]-ты исемле функцияға алмаштырырға, тест менән. Хәрәкәт бердәй, исем дөрөҫлөгөн аңлатығыҙ.',
          title: 'Функцияны алмаштырырға'
        },
        'migrate-api': {
          body: '[call site]-ны [new API]-ға күсергә. Һәр айырманы исемләп, һәрберен тест менән тәьмин итегеҙ.',
          title: 'Яңы API-ға күсерергә'
        },
        'update-deps': {
          body: '[dependency]-ны иң яңа ярашлы версияға яңыртырга, тикшеренеүҙәрҙе башҡарығыҙ, һәм ниндидер хата булғандығын дифф менән билдәләйтегеҙ.',
          title: 'Кушымталарҙы яңыртырга'
        },
        'format-pass': {
          body: '[path]-та форматировканы аерым коммит итеп башҡарығыҙ, шунан һуңғы үҙгәреш аңлаешлы булһын. Дифф форматлау гына икәнлеген дәлилләгез.',
          title: 'Форматировканы гына үтек'
        },
        'tour-codebase': {
          body: 'Код нигеҙен 5 файл менән таныштырырға: иң мөһиме, дөрес тәртиптә, һәрберендә бер җөмлә.',
          title: 'Код нигеҙен ҡарарға'
        },
        'teach-concept': {
          body: '[concept]-ны [related thing] тураһында белгәнемә нигеҙләнеп өйрәтегеҙ, бер эшләнгән мисал һәм бер кыҫҡарма менән.',
          title: 'Концептты өйрәтегеҙ'
        },
        'trace-dataflow': {
          body: '[value]-ны системаға кергәндән башлап, һаҡланған һәм күрсәтелгәнгә тиклем йолаһын изәгез. Һәр аттап файл һәм функция исемен билдәләйтегеҙ.',
          title: 'Мәғлүмәт йолаһын изәгез'
        },
        'quiz-me': {
          body: '[topic] буйынса 5 һорау бирегеҙ, һәрберсе ауырраҡ, һәм мин дөрөҫ булмағандарын аңлатығыҙ.',
          title: 'Сорау бирегеҙ'
        },
        'reading-list': {
          body: '[topic] буйынса кыска уҡыу исемлеген бирегеҙ: беренсе төп чыганактар, һәрберенең ни яуап бирә, ни бирә алмағанын күрһәтегеҙ.',
          title: 'Уҡыу исемлеген тәртипкә сал'
        },
        'profile-hotpath': {
          body: '[path or function]-ны профиллағыҙ, иң ҙур өстәлгән 3 хыялны сандар менән билдәләйтегеҙ. Тикшеренеү яңынан башталмасына тиклем берни дә үҙгәртмәгез.',
          title: 'Ырыҫ йолаһын профилла'
        },
        'reduce-tokens': {
          body: '[prompt or request]-тың токен хыялын яртыга кыскартығыҙ, ләкин җавапны үҙгәртмәгән өлештәрҙе югалтмағыҙ. Алдан-алтыра күрсәтегеҙ.',
          title: 'Токен ҡыҙырын кеҫәйт'
        },
        'cache-plan': {
          body: '[call] өсөн кэш төҙөм: аҡтар, инвалидация, күскәнлек хәвфи һәм күскән уҡыу мөмкин булмауын дәлиләйҙәнгән тест.',
          title: 'Кэш өҫтө'
        },
        'query-tuning': {
          body: '[query] тиҙерәк ҡыл һәм планды элек һәм һуң күрсәт. План үҙгәрмәһә, шулай итеп әйт һәм туҡта.',
          title: '[query]-ны яхшырт'
        },
        'bundle-size': {
          body: '[bundle] [size] бәйенә өсөүгә нисек күрәк булғанын һәм эш-хәрәләте үҙгәрмәйенсә әҙәр өҙөн. Күләм айырмаһын дәлилә.',
          title: 'Бандлды кеҫәйт'
        },
        'set-tone': {
          body: 'Хәҙер алдан [tone, e.g. blunt and short] жауап бир. Кодты һәм коммиттар инглиз телендә ҡал.',
          title: 'Тонды белгилә'
        },
        'set-format': {
          body: 'Жауапты ҡөҙөр менән башла, аҫтан күрәнән артыҡ өҙөн юҡ. Кереш һәм аҙында йомоҡ юҡ.',
          title: 'Жауап формаһын белгилә'
        },
        'define-boundaries': {
          body: 'Осы проект өсөн ҡағиҙаларды иҙе: һәр ваҡыт [do this], һәр ваҡыт [do that] ҡылма. Һәрҙа тағыҙып үтмәйсә ҡулланы.',
          title: 'Ҡағиҙаны һәм ҡыйылманы билгелә'
        },
        'remember-context': {
          body: 'Оны тоҙоҡло контекст итеп һәрлә: [fact]. Киләсә сеанстарҙа һәрҙа тағыҙып ҡулланы.',
          title: 'Осы контекстты иҙе'
        },
        'explain-my-style': {
          body: 'Һуңғы хәбәрҙәрҙе уҡып, эш стилемде биш пунктта һәрлә, һуң минем уныңға ярашыу өсөн нимә үҙгәртәһен әйт.',
          title: 'Стилемде уҡы'
        },
        'release-checklist': {
          body: '[version] өсөн релиз текшерү исемлеген яҙ: нимә тикшәргән, нимә тапшырыла, нимә иглан ҡылған, ҡайтарыу шарты.',
          title: 'Релиз текшерү исемлеге'
        },
        'migration-plan': {
          body: '[change] өсөн миграция планын яҙ: аҡымдар тәртибе, ике тапҡын хәвфһеҙ икән икән, һәр этапты нисек тикшәрә.',
          title: 'Миграция планы'
        },
        'test-plan': {
          body: '[feature] өсөн тест планын яҙ: мөһим һөртөргөләр, һәр һөртөргөлгә бер тест, һәм ҡайһыны беренсе итеп яҙасаң.',
          title: 'Тест планы'
        },
        'risk-register': {
          body: '[plan] хәвфтәрен ихтималлығы, тәьсире һәм һәр һөртөргөлгә иң арзан иртә билгеләүе менән исемлә.',
          title: 'Хәвф регистры'
        },
        'rollback-plan': {
          body: '[change] үчен кертіү планын языҙ: тереңгә ҡайтыуҙың аныҡ ҡадамдары, һәр ниндәй мәҙлумәт һуҙылыу керек, һәм кертіү уңышлы булғанын нисек дәлиләргә күрсәтәм.',
          title: 'Кертіү планы'
        },
        'debug-repro': {
          body: '[bug] бүгендәргә иң бәләкәй воспроизведение һөкүмите һөкүмите һәм уның уңыҡҙыны күрсәтегез. Воспроизведение тағы тикшән булмағанса төҙәтүгә кермәй.',
          title: 'Воспроизведение һөкүмите'
        },
        'read-stacktrace': {
          body: 'Ошбу стек эҙеүен уҡығыҙ, безгә ҡараған иң беренсе кадрҙы атап үткәр, һәм шул ваҡытта кодтың хәлен айтып бир.',
          title: 'Стек эҙеүен уҡығыҙ'
        },
        'flaky-test': {
          body: '[test] нисек һәр уҡым тикшәрләнгән икән: ваҡыт, уртаҡ бүләк һәм төшөнмә сәүәбендәме? Дәлилдәрҙе һөкүмите, һәм сәүәбен төҙәт.',
          title: 'Һәр уҡым тикшәрләнгән тестты тышта'
        },
        'env-diff': {
          body: '[thing] эшләгән төшөнмәне уның уңыҙмаған төшөнмәһе менән салыштырығыҙ: версиялар, юлдар, төшөнмә үҙгәндәре, хоҡуҙлар.',
          title: 'Төшөнмәләрҙе салыштырығыҙ'
        },
        'recover-state': {
          body: 'Ошбу хәл бүргән: [symptom]. Нисек әҙер саҡлалғанын билдәрегез, һәр күнмәле өҫтөп һуҙығыҙ, һәм бер һәр тикшәрләнә торған ҡадам менән төҙәтегез.',
          title: 'Бүргән хәлде асылығыҙ'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенты',
    background: count => `${count} Фон`,
    subagents: count => `${count} Суб агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Тапсырмалар ${done}/${total}`,
    running: 'Ишләп тора',
    stop: 'Төшәтәү',
    dismiss: 'Баш тарту',
    exit: code => `Чығыу ${code}`,
    coding: {
      title: 'Ишләү ағачы',
      noBranch: 'Яҡын юҡ',
      detached: 'Ажыратылған',
      clean: 'Таза',
      changed: count => `${count} өзгәрде`,
      ahead: count => `${count} алда`,
      behind: count => `${count} артта`,
      review: 'Көрәү',
      close: 'Ябыу',
      openChanges: 'Өзгәртеүләрне ачу',
      openFile: 'Файлды ачу',
      stage: 'Саҡлау',
      unstage: 'Саҡлаудан алыу',
      stageAll: 'Барын саҡлау',
      viewAsTree: 'Ағаҡ кабында көрәү',
      viewAsList: 'Тизмә кабында көрәү',
      revert: 'Кайтарыу',
      revertAll: 'Барын кайтарыу',
      revertConfirm: 'Бу файлдагы өзгәртеүләрне йөкләү һәм комиттелгән һәлгә кайтарыу? Бул яҡтырыусыз.',
      revertAllConfirm: 'Бароңғы өзгәртеүләрне йөкләү һәм файлдарды комиттелгән һәлгә кайтарыу? Бул яҡтырыусыз.',
      staged: 'Индекска алынған',
      noChanges: 'Өзгәртеүсе',
      notRepo: 'Git репозиторияһы эмес',
      noDiff: 'Көрсәтәсе дифф юҡ',
      scopeUncommitted: 'Коммитланмаған',
      scopeBranch: 'Буйыҡ',
      scopeLastTurn: 'Соңғы асыл',
      commit: 'Коммит',
      commitAndPush: 'Коммит һәм Пуш',
      commitPlaceholder: 'Хәбәр (⌘↵ — раҫлау)',
      generateCommitMessage: 'Коммит хабырҙыын яһау',
      stopGenerating: 'Яһауны тотау',
      createPr: 'PR яһау',
      openPr: 'PR ачыу',
      ghMissing: 'GitHub CLI (gh) ни орнатып, PRларды ачыуға киреү',
      agentShip: 'OpenAmer-ға PR ачыусы талап итәү',
      agentShipPrompt:
        'Мौजूда өзгәртеүләрне карап, аларны анык conventional-коммит хабырҙы билән коммит итәге, буйыҡты пуш итәге, һәм pull request ачыу.',
      newBranch: 'Яңы буйыҡ',
      branchOffFrom: base => `Яңы булма ${base}-дан`,
      switchTo: branch => `${branch}-га өт`,
      switchFailed: branch => `${branch}-га өтә алмады`,
      worktrees: 'Иш ағаҙлары'
    }
  },
  updates: {
    stages: {
      idle: 'Тайярланмоqda…',
      prepare: 'Тайярланып булып тура…',
      fetch: 'Юкләүдә…',
      pull: 'Аз калды…',
      pydeps: 'Аяҡлауда…',
      update: 'OpenAmer яңартылып булып тура…',
      rebuild: 'Стол программаһы қайта ясалып булып тура…',
      restart: 'OpenAmer қайта баҫырылып булып тура…',
      done: 'Яңарту аяҡланды',
      manual: 'Терминалдан яңарту',
      guiSkew: 'Стол программаһын яңарту',
      error: 'Яңарту тоҡтатылды'
    },
    checking: 'Яңартулар хәйләнеп булып тура…',
    checkFailedTitle: 'Яңартуларны текшере алмадык',
    tryAgain: 'Яна урынбаҡ',
    notAvailableTitle: 'Яңарту юҡ',
    unsupportedMessage: 'OpenAmer-ның бул версияһы программа икенде өзө яңарта алмас.',
    connectionRetry: 'Уланышыңызы текшереп, яна урынбаҡ.',
    latestBody: 'Сез эң яңы версияны ишләтесез.',
    latestBodyBackend: 'Бэкенд эң яңы версияда ишләп тура.',
    allSetTitle: 'Һәр нәрсә тайяр',
    availableTitle: 'Яңы яңарту мөмкин',
    availableBody: 'OpenAmer-ның яңы версиясы орнатуга тайяр.',
    availableTitleBackend: 'Backend яңартуы мөмкин',
    availableBodyBackend: 'Уланыштырылған OpenAmer backend-ының яңы версиясы орнатуга тайяр.',
    availableBodyNoChangelog: 'Яңы версия тайяр. Бул орнату түреүсе релиза белдереүсе йөк.',
    updateNow: 'Хазер яңарту',
    maybeLater: 'Мөмкин, кейин',
    moreChanges: count => `+ ${count} яна үзгәртеү${count === 1 ? '' : 's'} күрсәтелгән.`,
    manualTitle: 'Терминалдан яңарту',
    manualBody:
      'Сез OpenAmer-ны буйрук сатырынан орнаттыңыз, шунда яңартулар анда да иштей. Буларны терминалға ясап языңыз:',
    manualPickedUp: 'OpenAmer килесе иске күсереүсе яңы версияны ала.',
    guiSkewTitle: 'Десктоп программаһын яңарту',
    guiSkewBody:
      'Backend яңартылды, ама бул десктоп программа пакеты үзгәртелмәде. OpenAmer десктоп программаһын (AppImage / .deb / .rpm) яңартыңыз яки кайта орнатыңыз.',
    copy: 'Көшерү',
    copied: 'Көшертелде',
    done: 'Бытырды',
    applyingBody:
      'OpenAmer яңартусы өсө тәрәфле тәрәзәсе иштей, яңарту бытканда OpenAmer-ны автоматик иске күсерер. Зинһар, яңарту иштей булғанда OpenAmer-ны өсө иске күсетергә теләмәсеңиз.',
    applyingBodyBackend: 'Узак backend яңартуны қолданый, кайта иске тотора. OpenAmer аны кайта уландыра.',
    applyingClose: 'Бул тәрәзә яңарту иштегенде ябылыр, соң OpenAmer өсө иске тотора.',
    errorTitle: 'Яңарту аяҡланмады',
    errorBody: 'Күршәңмәсең — һеҙ нәрсә йоҡталмады. Сез хазер кайта урынсаҡласа алаһығыҙ.',
    notNow: 'Хазер эмес',
    applyStatus: {
      preparing: 'Бэкенд яңартылырға…',
      pulling: 'Бэкенд яңартылырға…',
      restarting: 'Бэкенд яңартыуны юклаш үчөн кайта ишләп башлай…',
      notAvailable: 'Бу бэкенд үчөн яңартыу юк.',
      failed: 'Бэкенд яңартыусы кәте икән.',
      noReturn: 'Бэкенд кайта онлайнға килмәде. Яңартыу аяҡланмаган булыр — бэкенд хосты текшерегез.'
    },
    appErrors: {
      updateLocked:
        'Яңартыу тохтатылды: башка OpenAmer терезе яки openamer ишләтәсе терминал бул орнатыуны ачык тутып тора. Ябып, кайта урынбаҡсаҡ.',
      updateFailed: 'Яңартыу аяҡланмады. Ҡорҡыу яҡ — һеҙ ниһәң һеҙ булмады. Сез хазер кайта урынбаҡсалаһыҡ.'
    }
  },
  install: {
    stageStates: {
      pending: 'Күтә',
      running: 'Орнатыла',
      succeeded: 'Аяҡланды',
      skipped: 'Бурылды',
      failed: 'Кәте'
    },
    oneTimeTitle: 'OpenAmer бер тапҡыр орнатыу талап итә',
    unsupportedDesc: platform =>
      `Автоматик биринче иске күшәтеү ${platform}-да һәзерге йөк. Terminal-ны ач һәм төмөндеги буйруҡны ишләтеге, соң эшләне бул программаны кайта иске күшәтерге. Киләсе иске күшәтеүләр бу этапны ашап юбәрер.`,
    installCommand: 'Орнатыу буйруғы',
    copyCommand: 'Көшерү буйруғы',
    viewDocs: 'Орнатыу документацияһын караҡ',
    installTo: 'Орнатыла тормо',
    retryAfterRun: 'Мин ишләттем — кайта урынбаҡса',
    setupChoiceTitle: 'OpenAmer Desktop-ны һөйләштерү',
    setupChoiceDesc:
      'Осы қолданбаны сіздің әлдеқада іске қосып жүрген OpenAmer шлюзіне қосыңыз немесе OpenAmer-ды осы компьютерге жергілікті орнатыңыз.',
    connectExistingTitle: 'Мавжут OpenAmer-га уланыу',
    connectExistingShort: 'Мавжутны уланыу',
    connectExistingDesc:
      'Сессия токены яки браузер арҡалы киреү билен узак backend-ны колдону. Маҡал урынлаштыру башламас.',
    installLocalTitle: 'OpenAmer-ды жергілікті орнату',
    installLocalDesc: 'OpenAmer-ны юклау, аның Python мөһите-н ясау, һәм backend-ны бу компьютерда ишләтеү.',
    localStartUnavailable: 'Жергілікті орнату басталмады. OpenAmer Desktop-ты қайта іске қосып, қайта көріңіз.',
    remoteSetupTitle: 'Мавжут OpenAmer-га уланыу',
    remoteSetupDesc:
      'Шлюз URL-ыңызыны кирәтегез. OpenAmer Desktop токен яки браузер арҡалы киреү керекме яки юкын аныҡлай.',
    remoteUrlTitle: 'Шлюз URL',
    remoteUrlDesc: 'OpenAmer шлюзының неғиз URL-ын колдону, узак булса https://-ны да кабыл итегез.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюз аутентификацияһы аныҡланмоqda...',
    probeError: 'Шул OpenAmer шлюзына етә алмадык.',
    identityProvider: 'һөкүмәтле күрһәтеүсе',
    authTitle: 'Аутентификация',
    authNeedsOauth: provider => `Бул шлюзны тест итәге ${provider} биләне кереге.`,
    authSignedIn: 'Браузер арҡалы киреү аяҡланды.',
    connected: 'Уланды',
    signIn: 'Кереү',
    signInWith: provider => `${provider} биләне кереге`,
    enterUrlFirst: 'Алгачнан, шлюз URL-ын киритергә.',
    signInIncomplete: 'Кеүәт тереше аутентификация аяҡланмас бүрэн ябылды.',
    tokenTitle: 'Сессия токены',
    tokenDesc: 'Сессия токенын узак шлюз .env файлынан көчөп ясап.',
    pasteSessionToken: 'Сессия токенын ясап',
    incompleteSignInTest: 'Бул OAuth-билешмә шлюзыны тест итәге алдында кеүәт итәгеҙ.',
    incompleteTokenTest: 'Бул шлюзы тест итәге алдында сессия токенын киритергә.',
    testConnection: 'Уланышты тест итәү',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-га уланды.`,
    applyRemote: 'Кулланып, кайта уланыу',
    backToSetup: 'Артка',
    failedTitle: 'Урнаштыру мөмкин булмады',
    settingUpTitle: 'OpenAmer Agent-ны һөйләштерү',
    finishingTitle: 'Яктыру',
    failedDesc:
      'Урнаштыру қадамдарының берсе мөмкин булмады. Windows-да, башка OpenAmer CLI яки десктоп нөсәсе иштегән булса, бул юлға аша. Иштеүдәге OpenAmer нөсәселәрҙе тотап, кайта урынбап көрергә. Төмөндәге тафсылылар яки десктоп логыны текшерергә, толык транскрипт үчүн.',
    activeDesc:
      'Бул бер тапҡыр һөйләштерү. OpenAmer урнаштырғысы тәртиплештерҙе юклай һәм синең мәшинеңне һөйләштерә. Киләсе иске коюлар бул қадамны атлай.',
    progress: (completed, total) => `${completed} ${total} қадарҙар тукталған`,
    currentStage: stage => ` -- һазер: ${stage}`,
    fetchingManifest: 'Урнаштырғы манифесты алынып бетере...',
    error: 'Хәта',
    hideOutput: 'Урнаштырғы нәтиҗәсен яшерәү',
    showOutput: 'Урнаштырғы нәтиҗәсен күрсәтәү',
    lines: count => `${count} сатр${count === 1 ? '' : 's'}`,
    noOutput: 'Хәзерге кәҡ нәтиҗә йок.',
    cancelling: 'Бейитәү...',
    cancelInstall: 'Урнашты бейитәү',
    transcriptSaved: 'Төп транскрипт сакланды:',
    copiedOutput: 'Көчүрделде!',
    copyOutput: 'Ҡыҙылышты көчүрәү',
    reloadRetry: 'Яңартып, кайта урындырыу'
  },
  onboarding: {
    headerTitle: 'Сезге OpenAmer Agent-ны һөйләйәк',
    headerDesc: 'Модель провайдерын уланыу үчөн уланыу. Көп вариант бер кликка урынбаса.',
    preparingInstall: 'OpenAmer урнашты аяҡтап. Был әдетте бер минуттан аз урын алдыра, беренсе ишләтеп башлағанда.',
    starting: 'OpenAmer башлап булып...',
    lookingUpProviders: 'Провайдерлар хайланып булып...',
    collapse: 'Ёҡыту',
    otherProviders: 'Башҡа провайдерлар',
    haveApiKey: 'Минде API кілт бар',
    chooseLater: 'Мин провайдерны кейин тапсырамын',
    recommended: 'Тавсия итәләнгән',
    connected: 'Уланган',
    featuredPitch: 'Бер абонемент, 300+ иң алдаки модельдар — OpenAmer-ны ишләтеүгә тавсия итәләнгән йол',
    fireworksPitch: 'Төҙәте модель API — Fireworks тарафынан тартылган иң алдаки модельдар',
    openRouterPitch: 'Бер кілт, йөзләк модельдар — иң һайда сакланған стандарт',
    apiKeyOptions: {
      fireworks: {
        short: 'туп модель API',
        description: 'Fireworks AI хостаған модельдарға туп күрсәт'
      },
      openrouter: {
        short: 'бер кілт, көп модель',
        description: 'Бер килт аркасында йөзләк модель. Яңа орнатуларға яхшы стандарт.'
      },
      openai: {
        short: 'GPT-классы модельдар',
        description: 'OpenAI модельдарына туп күрсәт'
      },
      gemini: {
        short: 'Gemini модельдары',
        description: 'Google Gemini модельдарына туп күрсәт'
      },
      xai: {
        short: 'Grok модельдары',
        description: 'xAI Grok модельдарына туп күрсәт'
      },
      local: {
        short: 'өз хостинда',
        description:
          'OpenAmer-ны yerel яки өз хостиндағы OpenAI-га уйған endpoint-ка (vLLM, llama.cpp, Ollama, б.ш.) бағыттау.'
      }
    },
    backToSignIn: 'Керүгә кайтыу',
    getKey: 'Килт алу',
    replaceCurrent: 'Хазырғы мәғнәт алмаштыру',
    pasteApiKey: 'API килтене кошо',
    localApiKeyPlaceholder: 'API килт (истәлекле — ягын endpoint килт талап иткәнде)',
    couldNotSave: 'Кредитал саклап булмады.',
    connecting: 'Көсәү',
    update: 'Яңарту',
    flowSubtitles: {
      pkce: 'Браузерыңыҡ ача, киреүгә теләшә, андан соң бул жердә давам итә',
      device_code: 'Браузерыңыҡда текшерү бетене ача — OpenAmer автоматик түрдә уланыра',
      external: 'Терминалда бер тапҡыр киреү, соң чатка кайтыу'
    },
    startingSignIn: provider => `${provider} үчен киреү башлап булды...`,
    verifyingCode: provider => `${provider} биләнесе кодыңызы текшереп булды...`,
    connectedProvider: provider => `${provider} уланды`,
    connectedPicking: provider => `${provider} уланды. Стандарт модель талашланмоqda...`,
    signInFailed: 'Кереү ишкә түгел. Яна урынбаҡ.',
    pickDifferentProvider: 'Башка провайдер тапҡыр',
    signInWith: provider => `${provider} биләнесе киреү`,
    openedBrowser: provider => `Без ${provider}-ны синең браузерыңда ачтык.`,
    authorizeThere: 'Анда OpenAmer-ҡа рөхсәт бериң.',
    copyAuthCode: 'Рөхсәт кодын көйләп, төмөндә яҙың.',
    pasteAuthCode: 'Рөхсәт кодын яҙың',
    reopenAuthPage: 'Рөхсәт бетене яна ача',
    autoBrowser: provider =>
      `Без ${provider}-ны синең браузерыңда ачтык. Анда OpenAmer-ны рөхсәт итәгеҙ, си автоматлык тарза уланасыз — көчермәсе керек, ясап күрсәтермәсе керек.`,
    reopenSignInPage: 'Кереү бетене яна ача',
    waitingAuthorize: 'Сез рөхсәт беергә теләсеҙне күтәрер...',
    externalPending: provider =>
      `${provider} өсө CLI-арҡа кирер. Бул буйруҡны терминалда ишләтегеҙ, соң кире кайтып "Мин кирдем" деген талап итегеҙ:`,
    signedIn: 'Мин кирдем',
    deviceCodeOpened: provider => `Без ${provider}-ны синең браузерыңда ачтык. Анда бул кодны киртегеҙ:`,
    reopenVerification: 'Текшерү бетене яна ача',
    copy: 'Көйләү',
    defaultModel: 'Төп модель',
    freeTier: 'Булмас тариф',
    pro: 'Про',
    free: 'Булмас',
    price: (input, output) => `${input} кир / ${output} тыш Mtok-га`,
    change: 'Өзгәртеү',
    startChatting: 'Башлау',
    docs: provider => `${provider} документтар`
  },
  modelPicker: {
    title: 'Модельны үҙгәртеү',
    current: 'мевжут:',
    unknown: '(белгесе)',
    search: 'Провайдерлар һәм модельларны сүзәү...',
    noModels: 'Модельлар табылмады.',
    addProvider: 'Провайдер қошу',
    loadFailed: 'Модельлар юклап булмады',
    noAuthenticatedProviders: 'Авторизацияланган провайдерлар юҡ.',
    pro: 'Про',
    proNeedsSubscription: 'Про модельлар OpenAmerға төлөндә аға булдырыу талап итә.',
    free: 'Булыш',
    freeTier: 'Булыш тараҡы',
    priceTitle: 'Миллон токенға киреү / чығыу баһасы',
    wasPrice: 'булған'
  },
  modelVisibility: {
    title: 'Модельлар',
    search: 'Модельларны изләү',
    noAuthenticatedProviders: 'Авторизацияланган провайдерлар юҡ.',
    addProvider: 'Провайдер қошу…'
  },
  shell: {
    windowControls: 'Эшәк баскычлары',
    paneControls: 'Панель баскычлары',
    appControls: 'Программа баскыру',
    modelMenu: {
      search: 'Модельдарды изләү',
      noModels: 'Модельдар табылмады',
      editModels: 'Модельдарды өҫгәртү…',
      refreshModels: 'Модельдарны яңарту',
      fast: 'Тыҡ'
    },
    modelOptions: {
      noOptions: 'Бу модель үсәен параметрҙар йоҡ',
      options: 'Параметрҙар',
      thinking: 'Ылтыру',
      fast: 'Тыҡ',
      effort: 'Үрәш',
      minimal: 'Минималь',
      low: 'Төмән',
      medium: 'Орта',
      high: 'Юҡары',
      xhigh: 'Һеҙ юҡары',
      max: 'Макс',
      ultra: 'Ультра',
      updateFailed: 'Модель параметры яңартыусы һәтә',
      fastFailed: 'Тыҡ режим яңартыусы һәтә'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Уландырылды',
      connecting: 'Уландырыла',
      offline: 'Офлайн',
      inferenceReady: 'Вывод тайяр',
      inferenceNotReady: 'Вывод тайяр түгел',
      checkingInference: 'Вывод текшереү',
      disconnected: 'Алынатылды',
      openSystem: 'Система панелын ачыу',
      connection: label => `Уланыш: ${label}`,
      recentActivity: 'Соңғы фаъалиәт',
      viewAllLogs: 'Бәр логларға карау →',
      messagingPlatforms: 'Хәбәрләшү платформалары'
    },
    approvalMode: {
      title: 'Рәсәйләш рәвеше',
      ariaLabel: mode => `Рөхсәт режемы: ${mode}`,
      manual: 'Ручной',
      manualDescription: 'Рәсәйләш талап итә һәрәкаттардан берен сорау',
      smart: 'Ақыллы',
      smartDescription: 'Әйелле баҡылау һәм керек булғанда сорау',
      off: 'Идәш',
      offDescription: 'Рәсәйләшсә иштеү'
    },
    statusbar: {
      unknown: 'белгесе',
      restart: 'Ҡуҙыр',
      update: 'Яңыртыу',
      updateInProgress: 'Яңыртыу барғанда',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} ${branch}-нан артта`,
      desktopVersion: version => `OpenAmer Иш столы v${version}`,
      backendVersion: version => `Сервер яғы v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Удаленный: ${host}`,
      connectionCloud: host => `Булut: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-га ${host}-да уланды · баскыру үчен басыңыз`,
      connectionSshTooltip: host => `SSH арҡа ${host}-га уланды · баскыру үчен басыңыз`,
      connectionRemoteTooltip: host => `Удаленный backend-га ${host}-да уланды · баскыру үчен басыңыз`,
      backendLabel: version => `сервер яғы v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `булак ${branch}`,
      closeCommandCenter: 'Бүйлек бүләгін ябыу',
      openCommandCenter: 'Бүйлек бүләгін асыу',
      showTerminal: 'Терминалды күрсәтеү',
      hideTerminal: 'Терминалды йәшүрү',
      gateway: 'Шлюз',
      gatewayReady: 'Тай',
      gatewayNeedsSetup: 'Өҙөшләнгән',
      gatewayChecking: 'Текшереү',
      gatewayConnecting: 'Тоташтырыу',
      gatewayOffline: 'Онлайн түгел',
      gatewayRestarting: 'Ҡуҙырылған…',
      gatewayTitle: 'OpenAmer инференс шлюзының статусы',
      agents: 'Агенттар',
      closeAgents: 'Агенттарҙы ябыу',
      openAgents: 'Агенттарҙы асыу',
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} йомшалды`,
      running: count => `${count} ишләп тора`,
      cron: 'Крон',
      openCron: 'Крон ҡурамтарын асыу',
      webhooks: 'Вебхуки',
      openWebhooks: 'Открыть вебхуки',
      starmap: 'Граф памяти',
      openStarmap: 'Открыть граф памяти',
      turnRunning: 'Запущен',
      currentTurnElapsed: 'Время прошедшего хода',
      contextUsage: 'Использование контекста',
      contextUsagePanel: {
        categories: {
          conversation: 'Разговор',
          mcp: 'МКП',
          memory: 'Память',
          rules: 'Правила',
          skills: 'Навыки',
          subagent_definitions: 'Определения субагентов',
          system_prompt: 'Системный промпт',
          tool_definitions: 'Определения инструментов'
        },
        empty: 'Нет данных контекста',
        loading: 'Загрузка разбора…',
        percentFull: percent => `${percent}% Тук`,
        title: 'Контекстное использование',
        tokenSummary: (used, max) => `${used} / ${max} Токен`
      },
      openContextUsage: 'Открыть разбор контекстного использования',
      session: 'Сессия',
      runtimeSessionElapsed: 'Эш сеансы ваҡыты үтте',
      yoloOn:
        'YOLO ҡабыҙылған — хәүефле командаларҙы автоматик раҫлай. Һүндереү өсөн баҫығыҙ. Shift+click уны бөтә ерҙә лә алмаштыра.',
      yoloOff:
        'YOLO һүндерелгән — хәүефле командаларҙы автоматик раҫлау өсөн баҫығыҙ. Shift+click уны бөтә ерҙә лә алмаштыра.',
      modelNone: 'юҡ',
      noModel: 'модель юҡ',
      switchModel: 'Моделде алмаштырыу',
      openModelPicker: 'Модель һайлаусыны асыу',
      modelPinned: 'һеҙ ҡаҙаҡлаған; яңы чаттар Көйләүҙәрҙәге ғәҙәттәге урынына быны ҡуллана',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Уң ҡабырға панеле',
    panelsAria: 'Уң ҡабырға панелдәре',
    files: 'Файл системаһы',
    terminal: 'Терминал',
    noFolderSelected: 'Папка һайланмаған',
    changeCwdTitle: 'Эш каталогын үҙгәртеү',
    remotePickerTitle: 'Алыҫ папканы һайлау',
    remotePickerDescription: 'Тоташтырылған бэкендтағы папкаларҙы ҡарау.',
    remotePickerSelect: 'Папка һайлау',
    folderTip: cwd => `${cwd} — папканы үҙгәртеү үчен басыңыз`,
    openFolder: 'Папканы асыу',
    refreshTree: 'Ағасты яңыртыу',
    collapseAll: 'Бөтә папкаларҙы йыйыу',
    previewUnavailable: 'Көрсәтмә йөк',
    couldNotPreview: path => `${path}-ны алдын ала күрсәтә алмадык`,
    noProjectTitle: 'Лойиһа йөк',
    noProjectBody: 'Лойиһаны ачып, файларын карап, үҙгәртеүләрне текшерегез.',
    noProjectOpen: 'Ачык лойиһа йөк',
    noDiffs: 'Фарҡлар йөк',
    unreadableTitle: 'Оҡыла алмай',
    unreadableBody: error => `Бул папканы (${error}) укып булмады.`,
    emptyTitle: 'Бош',
    emptyBody: 'Бул папка бош.',
    treeErrorTitle: 'Ағас хәтәсе',
    treeErrorBody: 'Файл ағасы бул папканы күрсәтәсе хәтә булды.',
    tryAgain: 'Яна урынбаҡ',
    loadingTree: 'Файл ағасы юкланый',
    loadingFiles: 'Файлдар юкланый',
    terminalHide: 'Терминалды яшерегез',
    terminalsAria: 'Терминалдар',
    terminalNew: 'Яңы терминал',
    terminalCloseOthers: 'Башҡаларны ябыу',
    terminalCloseAll: 'Барын ябыу',
    addToChat: 'Чатка кош'
  },
  preview: {
    tab: 'Көрсәтмә',
    closeTab: label => `Zatvori ${label}`,
    closeOthers: 'Башҡаларны ябу',
    closeToRight: 'Уң тарафҡа ябу',
    closeAll: 'Һәммесе ябу',
    closePane: 'Алдын карау панелын ябу',
    loading: 'Алдын карау юкланый',
    unavailable: 'Алдын карау йөк',
    opening: 'Ашылыр...',
    hide: 'Яшерергә',
    openPreview: 'Алдын карау аш',
    openInBrowser: 'Браузерда аш',
    linkHint: 'Ҡарау панеле өсөн ⌘/Ctrl менән баҫығыҙ',
    sourceLineTitle: 'Басып тандау · Shift-басып күрсәтеү · композиторға сүрәтәү',
    source: 'МАНБА',
    renderedPreview: 'АЛДЫН КАРАУ',
    diff: 'ФАРҠ',
    unknownSize: 'белгесе һажым',
    binaryTitle: 'Бу бинар файлға окшош',
    binaryBody: label => `Pregled ${label} može prikazati nečitljiv tekst.`,
    largeTitle: 'Бу файл үлкен',
    largeBody: (label, size) => `${label} je ${size}. OpenAmer će prikazati samo prvih 512 KB.`,
    previewAnyway: 'Һәр икенсе алдын карау',
    truncated: 'Беренсе 512 КБ күрсәтелә.',
    noInlineTitle: 'Инлайн көйләшмә юҡ',
    noInlineBody: mimeType => `${mimeType || 'This file type'} se i dalje može dodati kao kontekst.`,
    edit: 'Өзгәртеү',
    editing: 'Өзгәртеү',
    unsavedChanges: 'Сакланмаған өзгәртеүләр',
    saveFailed: message => `Nije moguće sačuvati: ${message}`,
    diskChangedTitle: 'Файл дискка өзгәртелде',
    diskChangedBody:
      'Бул файл асып салғаныннан берен өзгәртелде. Аны һуңғы нөсхәңе белән юлда, яки өзгәртеүҙәрҙе йыбып, кайта юклай?',
    overwrite: 'Юлдау',
    discardReload: 'Йыбып, кайта юклау',
    console: {
      deselect: 'Кирештә белдереүне йыбыу',
      select: 'Кирештә белдереү',
      copyFailed: 'Консоль һөйөйәте көйләү булмады',
      copyEntry: 'Бул кирештә көйләү',
      sendEntry: 'Бул кирештә чатқа юлдау',
      messages: count => `Poruke konzole ${count}`,
      resize: 'Көйләшмә консоль һажмын өзгәртеү',
      title: 'Көйләшмә консоль',
      selected: count => `Odabrano ${count}`,
      sendToChat: 'Чатқа юлдау',
      copySelected: 'Белдерелгәнне буферга көйләү',
      copyAll: 'Барлығын буферга көйләү',
      copy: 'Көйләү',
      clear: 'Тазалау',
      empty: 'Консоль хабарларын һәле юк.',
      promptHeader: 'Алдын ала карау консоле:',
      sentTitle: 'Чатка юбылған',
      sentMessage: count => `Dodano ${count} zapisa dnevnika ${count === 1 ? 'y' : 'ies'} u composer`
    },
    web: {
      appFailedToBoot: 'Алдын ала карау приложениясе башлап булмады',
      serverNotFound: 'Сервер табылмады',
      failedToLoad: 'Алдын ала карау юктелмеде',
      tryAgain: 'Яна урынбак',
      restarting: 'OpenAmer кайта башлап жатыр...',
      askRestart: 'OpenAmer-ға серверне кайта башлаусыны сөйлә',
      lookingRestart: taskId => `OpenAmer traži server za pregled radi ponovnog pokretanja (${taskId})`,
      restartingTitle: 'Алдын ала карау сервере кайта башлап жатыр',
      restartingMessage: 'OpenAmer фонеда иштеп жатыр. Алдын ала карау консолен күрһәтегеҙ, эшләү процессе.',
      startRestartFailed: message => `Nije moguće pokrenuti ponovno pokretanje servera: ${message}`,
      restartFailed: 'Серверне кайта башлау икеш итте',
      hideConsole: 'Алдын ала карау консолен яшерергә',
      showConsole: 'Алдын ала карау консолен күрсәтергә',
      hideDevTools: 'Алдын ала карау DevTools-ны яшерергә',
      openDevTools: 'Алдын ала карау DevTools-ны асырға',
      finishedRestarting: message =>
        `OpenAmer je završio ponovno pokretanje servera za pregled ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Ponovno pokretanje servera nije uspjelo: ${message}`,
      unknownError: 'белгесе хәта',
      restartedTitle: 'Алдын ала карау сервере кайта башлады',
      reloadingNow: 'Алдын ала карау һәзер кайта юкланып жатыр.',
      restartFailedTitle: 'Алдын ала карау кайта башлау икеш итте',
      restartFailedMessage: 'OpenAmer серверны кайта иске аштыра алмады.',
      stillWorking:
        'OpenAmer һәле иштеп тора, ләкин кайта иске аштыру нәтиәсе һәле килмәгән. Сервер буйруғы алдын ала режемдә иштеү мүмкин.',
      workspaceReloading: 'Иш аңымасы үтәү, алдын ала карау кайта юклап тора',
      fileChanged: url => `Datoteka promijenjena, ponovno učitavanje pregleda: ${url}`,
      filesChanged: (count, url) => `Promjena ${count} datoteka, ponovno učitavanje pregleda: ${url}`,
      watchFailed: message => `Nije moguće pratiti datoteku pregleda: ${message}`,
      moduleMimeDescription:
        'Модуль скрипттары натыйжасыз MIME төрө белемлегендә берәлән. Был әдеттә статик файл сервере проект dev сервере һуңғы Vite/React приложение-ны берәү билдәләй.',
      loadFailedConsole: (code, message) => `Učitavanje nije uspjelo ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Алдын ала карау бетесеге етә алмады.',
      openTarget: url => `Otvori ${url}`,
      fallbackTitle: 'Алдын ала карау'
    }
  },
  zones: {
    showHeader: 'Башлыҡты күрсәт',
    hideHeader: 'Башлыҡты яшәт',
    minimize: 'Минимизация итәү',
    restore: 'Тикләү',
    closeRunningTitle: 'Иштеүде булған вкладка-ны ябу?',
    closeRunningBody:
      'Был чат һәле иштеп тора (йәки һөйләңез күтәре). Вкладка-ны ябу оны яшәйт — сессия һөйләгесе саҡлана һәм сайдбардан кайта ачыла ала.',
    closeRunningConfirm: 'Вкладка-ны ябу',
    closeOthers: 'Башҡаларны ябу',
    closeToRight: 'Уңға ябу',
    closeAll: 'Барлығын ябу',
    newSessionTab: 'Яңы сессия вкладкаһы',
    split: dir => `Podijeli ${dir}`,
    move: dir => `Pomakni ${dir}`,
    dirUp: 'Үп',
    dirDown: 'Төбә',
    dirLeft: 'Сол',
    dirRight: 'уң',
    pluginDisabled: pluginId => `Dodatak "${pluginId}" onemogućen`,
    pluginDisabledBody: 'Настройкалар → Плагиндар арҡылыҡта кайта ишләтеү, панель кайта һөйләнә.',
    missingPane: paneId => `nedostaje okvira: ${paneId}`,
    editTitle: 'Йөйләштер',
    editHint: 'Йөйләш теләү яки панельдарҙы зоналар араһында сүрәтеү. Зонаға уң тыкмасымен басып бөлеү.',
    reset: 'Каятару',
    templates: 'Шаблондар',
    custom: 'Мөхәррир',
    newGridLayout: 'Яңы тор йөйләше',
    saveCurrentAs: 'Һазырҡы йөйләшен шаблон кайыһында һаҡлап калыру',
    nameLayoutPlaceholder: 'Бу йөйләшҙе исемләндерергә…',
    deletePreset: name => `Obriši ${name}`,
    zoneEditorTitle: 'Зона мөхәррире',
    editorHintPre: 'басып бөлеү ·',
    editorHintPost: 'сыҡты ауытыра · зоналар араһында сүрәтеп бирергә · үлеш лиҙәрҙе сүрәтеп өлчөм үҙгәртеү',
    templateColumns: 'Устулдар',
    templateRows: 'Сәтрләр',
    templateGrid: 'Тор',
    templatePriority: 'Урынлаштыру',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Spoji zone ${count}`,
    customZoneName: count => `Prilagođena ${count}-zona`,
    layoutNamePlaceholder: fallback => `Naziv izgleda (${fallback})`,
    saveApply: 'Хаҡлап, колдану',
    notExpressible: 'бу йөйләш интерлок итеп тора (пинвил) — һәзерле икенсе бөлеп бетерә алмас',
    zoneCount: count => `${count} zona`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессия юклап тора',
      showEarlier: 'Әлдеки хабарларны күрсәт',
      loadingResponse: 'OpenAmer жауапты юклай',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Уйлап ятыр',
      today: time => `Danas, ${time}`,
      yesterday: time => `Jučer, ${time}`,
      copy: 'Көшәрергә',
      refresh: 'Яңарту',
      moreActions: 'Тағы әйләмләр',
      branchNewChat: 'Яңа чатта саклау',
      dismissError: 'Хатаны яшир',
      readAloudFailed: 'Уҡыу мөмкин булмады',
      preparingAudio: 'Аудио дайынланмоqda...',
      stopReading: 'Уҡыуны тохтату',
      readAloud: 'Уҡыу',
      editMessage: 'Хабарны өчүртәү',
      expandMessage: 'Хабарны күрсәтәү',
      scrollToBottom: 'Төмөнгө күрһәт',
      stop: 'Тохтату',
      restorePrevious: 'Әлдеки чекпоинтты кайтару',
      restoreCheckpoint: 'Чекпоинтты кайтару',
      restoreFromHere: 'Чекпоинтты кайтару — бу промпттан башлап кайта ишләт',
      restoreTitle: 'Бу чекпоинтқа кайтарыу?',
      restoreBody: 'Бу промпттан соңғы һәр нәрсә сухбаттан алына, һәм промпт яңадан шуръайланый.',
      restoreConfirm: 'Тикшереп, кайта ишләтеү',
      restoreNext: 'Келесечек чекпоинтны тикшереү',
      goForward: 'Илгери бару',
      sendEdited: 'Өзгәртелгән хабарны юбәрергә',
      attachingFile: 'Байланыштырыу…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзы уланмаған',
      sendFailed: 'Рөхсәт җавабы юбырылмады',
      run: 'Ишләтеү',
      command: 'Буйруҡ',
      moreOptions: 'Тагын рөхсәт варианттары',
      allowSession: 'Бу сессияга рөхсәт итәү',
      alwaysAllowMenu: 'Даими рөхсәт итәү…',
      jumpToApproval: 'Рөхсәт талашлы',
      reject: 'Рәд итәү',
      alwaysTitle: 'Бу буйруҡқа даими рөхсәт итәү бе?',
      alwaysDescription: pattern =>
        `Ovo dodaje obrazac „${pattern}” na vašu trajnu listu dopuštenih (~/.openamer/config.yaml). OpenAmer više neće tražiti dozvolu za ovakve naredbe — u ovoj niti niti u budućim.`,
      alwaysAllow: 'Даими рөхсәт итәү'
    },
    clarify: {
      notReady: 'Төшөндүрме сөрауы һәле тайяр булмаған',
      gatewayDisconnected: 'OpenAmer шлюзы уланмаған',
      sendFailed: 'Төшөндүрме сөрауы юбырылмады',
      loadingQuestion: 'Юклау суалы…',
      other: 'Башка (жауабыңызыны язың)',
      placeholder: 'Жауабыңызыны язың…',
      skip: 'Аша',
      skipped: 'Ашты',
      continueLabel: 'Давам итәсе',
      lateAnswer: (question, choice) => `Re: "${question}" — moj odgovor: ${choice}`,
      lateAnswerTip: 'Бул жауапты күрәсете хәбәр ҡабыл итеп яза',
      lateAnswerHint: 'Бул куйыу тәртиптә юҡ. Күрәсете хәбәр ҡабыл итеп язау үчен вариант таңлаң.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Кодны көчәрергә',
      renderingImage: 'Рәсем рендерергә',
      copyOutput: 'Һөйләмдә көчәрергә',
      copyCommand: 'Буюрма көчәрергә',
      copyContent: 'Маҡсатты көчәрергә',
      copyUrl: 'URL көчәрергә',
      copyResults: 'Нәтиҗәләрдә көчәрергә',
      copyQuery: 'Сорғуны көчәрергә',
      copyFile: 'Файлды көчәрергә',
      copyPath: 'Йолны көчәрергә',
      outputAlt: 'Асҡартма һөйләме',
      rawResponse: 'Төп юлдау',
      copyActivity: 'Фәалиетте көшереү',
      recoveredOne: '1 нәтиҗәсез кадамнан соң тикләнгән',
      recoveredMany: count => `Oporavljeno nakon ${count} neuspjelih koraka`,
      failedOne: '1 кадам нәтиҗәсез',
      failedMany: count => `${count} koraka nije uspjelo`,
      statusRunning: 'Ишләүде',
      statusError: 'Хәта',
      statusRecovered: 'Тикләнгән',
      statusDone: 'Битәрелгән',
      actions: {
        read: 'Укылған',
        reading: 'Уҡыу',
        opened: 'Асылған',
        opening: 'Асыу',
        failedToOpen: 'Асыу нәтиҗәсез',
        searched: 'Иҙәнгән',
        searching: 'Иҙәү',
        ran: 'Ишләнгән',
        running: 'Ишләүде',
        ranCode: 'Код ишләнгән',
        runningCode: 'Скриптлау'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Pokretanje ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Pokretanje ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Басылған бет элементы',
          pending: 'Бет элементына басыу',
          pendingAction: 'Басыу'
        },
        browser_fill: {
          done: 'Толтырылган форма майдоны',
          pending: 'Форма майдонын толтыру',
          pendingAction: 'Толтыру'
        },
        browser_navigate: {
          done: 'Асылған бет',
          pending: 'Бетте ашу',
          pendingAction: 'Ашу'
        },
        browser_snapshot: {
          done: 'Сәкләнгән бет снимкаһы',
          pending: 'Бет снимкаһын саклау',
          pendingAction: 'Саклау'
        },
        browser_take_screenshot: {
          done: 'Сәкләнгән скриншот',
          pending: 'Скриншот саклау',
          pendingAction: 'Саклау'
        },
        browser_type: {
          done: 'Бетте терәү',
          pending: 'Бетте терәү',
          pendingAction: 'Терәү'
        },
        clarify: {
          done: 'Сороп берелгән',
          pending: 'Сороу һыңғау',
          pendingAction: 'Сороу'
        },
        cronjob: {
          done: 'Cron иш',
          pending: 'Cron ишен планлаштыру',
          pendingAction: 'Планлаштыру'
        },
        edit_file: {
          done: 'Өзгәртелгән файл',
          pending: 'Файл өҙгәртеү',
          pendingAction: 'Өҙгәртеү'
        },
        execute_code: {
          done: 'Код ишләттелде',
          pending: 'Скрипт яҙыу',
          pendingAction: 'Скрипт яҙыу'
        },
        image_generate: {
          done: 'Ясалған сурет',
          pending: 'Сурет ясау',
          pendingAction: 'Ясау'
        },
        list_files: {
          done: 'Тизделгән файлдар',
          pending: 'Файлдарды тиздеү',
          pendingAction: 'Тиздеү'
        },
        patch: {
          done: 'Патчланған файл',
          pending: 'Файлга патч биреү',
          pendingAction: 'Патч биреү'
        },
        read_file: {
          done: 'Файл оҡу',
          pending: 'Файл оҡулыу',
          pendingAction: 'Оҡу'
        },
        search_files: {
          done: 'Файлдар табылды',
          pending: 'Файлдар изәге',
          pendingAction: 'Изау'
        },
        session_search_recall: {
          done: 'Сессия тарихы табылды',
          pending: 'Сессия тарихы изәге',
          pendingAction: 'Изау'
        },
        terminal: {
          done: 'Буйруҡ ишләте',
          pending: 'Буйруҡ ишләтеп ятна',
          pendingAction: 'Ишләтеп ятна'
        },
        todo: {
          done: 'Тапшырмалар яңартылды',
          pending: 'Тапшырмалар яңартыу',
          pendingAction: 'Яңартыу'
        },
        vision_analyze: {
          done: 'Рәсем талланды',
          pending: 'Рәсем таллану',
          pendingAction: 'Таллану'
        },
        web_extract: {
          done: 'Веб-бет оҡу',
          pending: 'Веб-бет оҡулыу',
          pendingAction: 'Оҡу'
        },
        web_search: {
          done: 'Интернетты издеү',
          pending: 'Интернетты издеп булып',
          pendingAction: 'Издеү'
        },
        write_file: {
          done: 'ТӨҺРӘТҘЛӘНҘН Файл',
          pending: 'Файлды тӧҙәтәү',
          pendingAction: 'Тӧҙәтәү'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюз уланмаған',
    sudoSendFailed: 'sudo паролын юбәре алмады',
    secretSendFailed: 'Секрет юбәре алмады',
    sudoTitle: 'Администратор паролы',
    sudoDesc: 'OpenAmer-ға sudo паролы керек, әйләне комманда ишләтеүгә. Бул һеҙ сизнең яҡын агентәге юбырыла.',
    sudoPlaceholder: 'sudo паролы',
    secretTitle: 'Секрет керек',
    secretDesc: 'OpenAmer-ға даусылма керек, давам итәүгә.',
    secretPlaceholder: 'секрет мәғнәсе'
  },
  desktop: {
    audioReadFailed: 'Йөкләнгән аудионы оҡйы алмады',
    sessionUnavailable: 'Сессия йөк',
    createSessionFailed: 'Яңа сессия ясап булмады',
    promptFailed: 'Иске китерү бишәү',
    providerCredentialRequired: 'Добавьте учетные данные провайдера перед отправкой первого сообщения.',
    emptySlashCommand: 'пустой слеш‑команда',
    desktopCommands: 'Десктопные команды',
    skillCommandsAvailable: count => `Dostupne su ${count} naredbe vještina.`,
    warningLine: message => `уяныш: ${message}`,
    yoloArmed: 'YOLO включен для этого чата',
    yoloOff: 'YOLO выключен',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} бу сессия үсене`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Не удалось переключить YOLO',
    profileStatus: current =>
      `Профиль: ${current}. /profile <исем> ни йөкләнгә яки «Яңа сессия» тандаусыны колдонып, башка профильда чат башлаң.`,
    unknownProfile: 'Неизвестный профиль',
    noProfileNamed: (target, available) => `"${target}" исемле профиль юҡ. Мөмкин: ${available}`,
    newChatsProfile: name => `Яңа чатлар профиль ${name} ни колдоноһо.`,
    setProfileFailed: 'Не удалось установить профиль',
    sttDisabled: 'Режим распознавания речи отключен в настройках.',
    stopFailed: 'Остановка не удалась',
    regenerateFailed: 'Перегенерация не удалась',
    editFailed: 'Редактирование не удалось',
    resumeFailed: 'Возобновление не удалось',
    resumeStrandedTitle: 'Не удалось загрузить эту сессию',
    resumeStrandedBody:
      'Соединение с этой сессией не удалось, автоматические повторные попытки были отменены. Проверьте, запущен ли шлюз, затем попробуйте снова.',
    resumeRetry: 'Повторить',
    nothingToBranch: 'Ничего для ветвления',
    branchNeedsChat: 'Запустите или возобновите чат перед ветвлением.',
    sessionBusy: 'Сессия занята',
    branchStopCurrent: 'Бу чатты клонлоо алдында ағымдағы үрөштө тото.',
    branchNoText: 'Бу хабарлама клонлоо үчүн текст итеп ятмас.',
    branchTitle: n => `Черновик: Булак #${n}`,
    branchFailed: 'Клонлоо иләнгән',
    deleteFailed: 'Уҙаш иләнгән',
    archived: 'Архивланган',
    archiveFailed: 'Архивлаш иләнгән',
    cwdChangeFailed: 'Иш каталогыны үҙгәртеү иләнгән',
    cwdStagedTitle: 'Иш каталогы сакланган',
    cwdStagedMessage: 'Десктоп бэкендты кайта ишләтеү, cwd үҙгәртеүләрне бу актив сессияға кирүтәү үчүн.',
    modelSwitchFailed: 'Модельны ауыстыру иләнгән',
    sessionExported: 'Сессия экспортланган',
    sessionExportFailed: 'Сессияны экспортлоо мөмкин булмады',
    imageSaved: 'Рәсем сакланган',
    downloadStarted: 'Юклау башлады',
    restartToUseSaveImage: 'OpenAmer Desktop-ты кайта ишләтеү, «Рәсемне саклау» функциясын колдоноо үчүн.',
    restartToSaveImages: 'OpenAmer Desktop-ты кайта ишләтеү, рәсемнәрҙе саклау үчүн',
    imageDownloadFailed: 'Рәсем юклау иләнгән',
    openImage: 'Рәсемне аш',
    downloadImage: 'Рәсемне юклау',
    savingImage: 'Рәсем сакланый',
    imagePreviewFailed: 'Рәсем алдын ала карау һәтәле',
    imageAttach: 'Рәсем кыҫыу',
    imageWriteFailed: 'Рәсем диске яҙыу һәтәле.',
    imageAttachFailed: 'Рәсем кыҫыу һәтәле',
    attachImages: 'Рәсемнәрҙе кыҫыу',
    clipboard: 'Буфер',
    noClipboardImage: 'Буферда рәсем табылмады',
    clipboardPasteFailed: 'Буфердан йәшерү һәтәле',
    dropFiles: 'Файлдарҙы ташлау',
    handoff: {
      pickPlatform: 'Мөһим тауыш',
      success: platform => `${platform}-га беренде. Бул яҡы истәлекте дауам итә алаһыҡ.`,
      systemNote: platform => `↻ ${platform}-га беренде — бул яҡы истәлекте дауам итә алаһыҡ.`,
      failed: error => `Берү һәтәле: ${error}`,
      timedOut: 'Шлюз күтәү вакыты асып кетте. `openamer gateway` иштеүде ми?'
    }
  },
  errors: {
    genericFailure: 'Бер нәрсә һәтәле',
    boundaryTitle: 'Интерфейста бер нәрсә сыҡылды',
    boundaryDesc: 'Карау күтәлмәгән хәта белән душты. Сезнең чаттарыңыз һәм настройкаларыңыз һеҙәп калды.',
    reloadWindow: 'Эшәккә йөндөш',
    openLogs: 'Логларҙы ачыу'
  },
  ui: {
    search: {
      clear: 'Езләүҙе тазалау'
    },
    pagination: {
      label: 'Бетләштерү',
      previous: 'Алдыңғы',
      previousAria: 'Алдыңғы беткә өтәү',
      next: 'Кесе',
      nextAria: 'Кесе биткә өт'
    },
    sidebar: {
      title: 'Яндар панел',
      description: 'Мобиль яндар панелы күрсәтелә.',
      toggle: 'Яндар панелын алмаштыр'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer агенты әҙер.',
          'Бөгөн нимә төҙөйөбөҙ?',
          'Теләгән ерҙән башлағыҙ.',
          'Эш урыныңыҙ — бер генә һорау алыҫлығында.',
          'Һеҙ әҙер саҡта — мин дә әҙер.'
        ],
        bodies: [
          'Һорау бирегеҙ, хата тексын йәбештерегеҙ йәки репозиторийҙы күрһәтегеҙ. Мин кодты уҡый, ҡоралдарҙы эшләтә, релизға сығарырға ярҙам итә алам.',
          'Эште үҙ һүҙҙәрегеҙ менән тасуирлағыҙ. Мин кәрәкле ҡоралдарҙы һайлайым, планымды аңлатам һәм хәүефле аҙымдарҙан алда һеҙ менән кәңәшләшәм.',
          'Файл юлын, хата эҙен йәки яҡынса идеяны ташлағыҙ. Мин тикшерәм, артабанғы аҙымдарҙы тәҡдим итәм һәм эштәрҙе кире ҡайтарырлыҡ итеп тотам.',
          'Репозиторийҙа эҙләгеҙ, файлдарҙы үҙгәртегеҙ, тестарҙы эшләтегеҙ, PR асығыҙ. Маҡсатты әйтегеҙ — механик эштәрен мин башҡарам.',
          'Яҙығыҙ тапшырманы, һорауҙы яки код фрагментын. Мин сессияны һыҙғалам, сылҡауҙарҙы күрһәтәм һәм ыशयғанда һорау биреләм.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ ниме һакерлап ятҡаҙ?',
          '*сунала* код яҙыуға әҙер, ня',
          'мррп! яңа сессия ачылды',
          'ҡойма юғары, тырнаҡтар яҫырланды',
          'няаа~ OpenAmer хәбәр итә'
        ],
        bodies: [
          'файл ҡуяғыҙ, багты ищем яки репозиторийҙы биреғыҙ. Мин һынауҙарҙың һынауҙына һөйләп, таҙа диффтар ҡалдырам, нян~',
          'тапшырманы таһипләп яҙығыҙ. Мин патч яҙам, сынауҙар үткәрәм һәм PR-ығыҙға ҡарап ҡыртылайм. һаҡ буғыҙ — ҡулланылмаған импорттарҙы нешәләм!',
          'маҡсатығыҙы әйтеғыҙ, мин уны код базаһында ищем. уҡыйм, төҙәтәм, эштэрәм — ҡоймам ҡыбырланып',
          'хатаны яки планды ҡуяғыҙ. Мин дебаглайм һорауҙар кеүе: тыныулы, еңең, ара-ара һирәлеп',
          'бер сүҙ әйтеғыҙ, мин файлдарығыҙы уҡыйм, сынауҙарығыҙы үткәрәм һәм таҙа коммит ҡалдырып бранчығыҙҙа йатҡалам.'
        ]
      },
      concise: {
        headlines: ['Әҙер.', 'Керетеү көтөлә', 'Башла.', 'Әҙер', 'Һеҙҙең сират'],
        bodies: [
          'Эште тасуирла. Мин башҡарам.',
          'Код, хаталар йәки маҡсат өҫтә. Ҡыҫҡа яуаптар, тиҙ төҙәтеүҙәр.',
          'Һора. Мин файлдарҙы уҡыйым, тестарҙы эшләтәм, патчтарҙы сығарам. Артыҡ һүҙһеҙ.',
          'Бер юл етә. Мин бары тик кәрәк саҡта ғына киңәйтәм.',
          'Команда, һорау йәки файл юлы. Ҡалғанын мин эшләйем.'
        ]
      },
      creative: {
        headlines: [
          'Буш репозиторий, көтөүсе курсор',
          'Яңы кәнвас, йылы компилятор',
          'Әйҙә берәй нәмә эшләйек.',
          'Яңы файл, яңа мөмкинлекләр',
          'Музе патчланган'
        ],
        bodies: [
          'Ниндәй төзергә? Идея, ярым-урынлы функция, йә хыялны урнаштырырга. Мин аны формалаштырам.',
          'Мине бер искә төшерегез - функция, рефактор, ярым-җитештерелгән прототип - һәм мин аны сезнең эшләнә торган кодка әйләндерермен.',
          'Әлегә юк булган нәрсәне тасвирлагыз. Мин тестлар, файллар, APIларны эшләп торган эскизга җыярмын.',
          'Максат китерегез, спецификация түгел. Бик тиз прототип ясап, соңыннан камилләштереп, дөньяны чикләрендә язарбыз.',
          'Ниндәй эзлисез? Мин мисалларны ремикслар, кисәкләрне көйлирмен, тәртипле коммит калдырырмын.'
        ]
      },
      helpful: {
        headlines: [
          'Сез әзер булганда',
          'Бүген ничек ярдәм итә алам?',
          'Башлыйк',
          'Ниндәй кирәклеген әйтегез',
          'Сәлам, OpenAmer'
        ],
        bodies: [
          'Репо асыу, тесттарны үтәргә, багны төзәтергә йәки PR төзергә сорағыҙ. Мин адымнарҙы бергә үтәм.',
          'Файлға күрсәтегеҙ, хатаны урнаштырығыҙ, йәки төҙөүегеҙҙе тасвирлағыҙ. Мин шуннан башлап эшлим.',
          'Сынағыҙ: айырмалығымды ҡарағыҙ, тестлар җыенын үтәргә, йәки был функцияны аңлатығыҙ. Кодтарығыҙ тураһында һорағыҙ.',
          'Мин файлдарҙы үҙгәртә алам, командаҙарҙы үтәргә, вебта изләү, һәм ҡыйын багларҙы аңлатып үтәм. Тапшырманы гына тасвирлағыҙ.',
          'Репо юлы йәки һорауҙы уртаҡлағыҙ. Яуаптарҙы ачык тотам, торған файлдарға сылтама бирәм.'
        ]
      },
      hype: {
        headlines: [
          'КИРӘЙЕҢ! ТАРТЫРҒА ТӘЙЕР!',
          'OPENAMER Онлайн. LFG.',
          "Яңы сессия, чиксез W'лар",
          'Тулысынча тоташтырылды',
          'Тайер. Тагын да тайер. Тикшерелеп тайер.'
        ],
        bodies: [
          'Баг, репо, диверс фичә идеяһын урнаштырығыҙ - Мин тулыһынса тоташтырылдым. Таза айырмалар. Яшел тесттар. ХӘЗРӘ.',
          "Тапшырмағыҙҙы ташығыҙ һәм минең эшләвен ҡарағыҙ. Файлдар укылды, тесттар үтте, PR'лар ачыкланды - Беҙ бүген юғалмайбыҙ, дус.",
          'Иң кыен багны алып килегез. Мин укыяч, төзәтер, тест ясар, коммит ясарым, тормышым шуннан тора. КӘЙТЕРЕЙТЕ.',
          'Эшне тасвирлагыз. Мин файлдар аша тиз үтеп, уңышсыз тестларны җимерер, һәм кҮТЕРЕШ коммит калдырермен. Алга, алга, алга.',
          'Кечкенә хатабызмы, зур рефактормы – мөһим түгел. Бүген чиста код җибәрәм. Эшне атаңыз һәм ЭШЛӘГЕЗ.'
        ]
      },
      kawaii: {
        headlines: [
          'һии! Ярдәм итәргә әзер! (^_^).',
          'openamer-chan монда! <3',
          'Код язарга бергә! :3',
          'Сезнең теләгегезне көтәм~',
          'Әзер һәм бәхетле! (>.<)'
        ],
        bodies: [
          'Багны яки файл юлын кертегез, мин аны бик җентекле төзәтермен. Тестлар, диффлар, PRлар – барысын да өстәмә игътибар белән! *sparkle*',
          'Нинди эшлисез, миңа әйтегез! Мин рефакторларны, кечкенә ярдәмнәрне, зур куркыныч реполарны яратам (>w<)',
          'Хат, максат, яки бөтен папканы ташлагыз. Мин аны күп мәхәббәт белән тәртипкә китерермен һәм чиста коммит хәбәрен бирермен!',
          'Бер эшне берьюлы, тәртипле итеп тәмамлыйм! Мин тестларны эшләтә алам, файлларны төзәтә алам, һәм репоңны яңадан җылы итәрмен <3',
          'Сәләм әйтегез йәки стек трассаны кертегез! Бурыч бик кече түгел, репо бик кыен түгел.'
        ]
      },
      noir: {
        headlines: [
          'Бас репо, бас йомшак төн.',
          'Курсор нурыян. Мин дә шулай.',
          'OpenAmer. Код тикшерүче.',
          'Тыныс төн, ачык запрос.',
          'Беренсе кече түгел.'
        ],
        bodies: [
          'Ниндәй бозулғанын әйтегез. Файлларны укыйм, эзләрне табам, иртәгәгә диффны өстәлгә ташырам.',
          'Сездә баг бар. Миндә сабырлыҡ һәм терминал. Хәлне атағыҙ, мин аны эшләп, сөйләшкәнгә кадәр эшлим.',
          'Стек трассаны, шикле файлны, алиби кертегез. Сызыклар арасында укыйм, дөреслек белән кире киләм.',
          'Һәр баг эз калдыра. Репо һәм юл бирегез - мин аны тотам, төзәтәм, файлны ябам.',
          'Тайп, сегфолт, бөтен каты архитектура - ачкычларны бирегез. Мин чиста тестларны кире китерәм.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодлау - сорау. Сорагыз.',
          'Мильсиндән курсор, açıҡ уйлау',
          'Бер һурақтан башлағыҙ',
          'Кодты ҡарағыҙ, һайыҙ, һөйләгеҙ',
          'Тиretéлмәгән репозиторийҙы эшкә ҡуюға йәлеп булмый'
        ],
        bodies: [
          'Сиҙең алдығыҙҙа ҡайһы проблема тора? Таһиплағыҙ, һәм беҙ уның формаһына, сәбәбе һәм есьеүенә ҡарағыбыҙ',
          'Һәр баг — ул яшырылған һурақ. Үҙеңекиһене бүләшәгеҙ; мин уҡуым, уйлауым һәм яуап — һәм патч — китереүем',
          'Нимә ҡура ҡурайырға яҡын ҡылаһыҙ, яҡын ҡылаһыҙ? Мин беренсе принципларҙан сығалаҡ уйлап, төҙәтеп, тесттарҙа тикшереүем',
          'Үҙеңеҙгә ҡаҙалаған нәтижәне таһиплағыҙ. Мин файлдар, тесттар һәм документтар аша уны иҙеүем, һәм юлда тапҡандарымны һөйләйым',
          'Путь, таҫма яҡын ҡылаһыҙ, яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин логиканы һыҙығабым, үҙгәреү teklif итеүем һәм һәр төҙәтүен асҡыртабым'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репозиторийҙа еҙергә әҙер',
          'OpenAmer рульдә, аррр',
          'Задачә нимә, капитан?',
          'Якорьҙәр ҡалҡытылды, клавиатура әҙер',
          'Йо хо! Бойҙарҙы көтеүем'
        ],
        bodies: [
          'Ҡыҙыҡтыҙыҙы әйтегеҙ — баг, функция, лаънәтле тест — һәм мин уны эҙеүем, дус. Диффарҙы ҡыҙыҡ ҡылып алырға',
          'Карталарға (кодҡа) күрһәтегеҙ, һәм мин корпусты патчлайым, пушкаларҙы (тесттарҙы) атырым, таҙа PR ҡуйһырым',
          'Ошибканы яҡын ҡылаһыҙ, яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин стек-трейста навигация итеүем һәм ҡаҙына китереүем: йәшёл тесттар',
          'X ниреҫтә икән итегеҙ. Мин уҡуым, төҙәтүем һәм нағыҙ экипаж дисциплинаһына нигеҙләнеп коммит итеүем, аррр',
          'Маған баг, репозиторий путь яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин документтарҙы иҙеүем һәм эшлегән код ҡайтарыбым'
        ]
      },
      shakespeare: {
        headlines: [
          'Зинһар, ниндәй эш менән килдегеҙ?',
          'Тыңлағыҙ! OpenAmer әҙер тора',
          'Репозиторийығыҙҙан нима яҡын ҡылаһыҙ?',
          'Сцена әҙер, курсор мильсиндәнә',
          'Сөйләгеҙ, һәм мин эш итәм'
        ],
        bodies: [
          'Багығыҙы, файлығыҙы, чархатҡан тестығыҙы әйтегеҙ, һәм мин уны ғалим ҡулына һәм һөйлегәй диффа менән төҙәтүем',
          'Сиҙең әсэрегеҙ кодты әйтегеҙ. Мин уҡуым, ҡабатлауым һәм иң гүзәл һәм таҙа патч яһайым',
          'Стек-трейсығыҙы яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин файлдарҙы үтәм, тесттарҙы һөйләйым һәм иң яҡын һөйләү менән яуап биреүем',
          'Маҡсатығыҙҙы һүрәтләгеҙ, хөрмәтле әфәнде йәки ханым. Тармаҡтарығыҙ ҡырҡылыр, хаталарығыҙ батшалыҡтан ҡыуылыр.',
          'Ниеттегеҙҙең бер һыҙығы етеш. Мин уҡуым, төҙәтүем, коммит итеүем — һәм тарихығыҙы таҙа ҡалдырабым'
        ]
      },
      surfer: {
        headlines: [
          'Йо, дус, задача нимә?',
          'Толҡындар таҙа, код яҙырға әҙер',
          'Промпт-та «хангин тен»',
          'Ярдам итеүгә хыжҡалдым, бро',
          'Прилив килде, курсор мильсиндәнә'
        ],
        bodies: [
          'Файл, баг, ҡилеп ҡаған стек-трейс ташлағыҙ — мин уны еҫеүем. Таҙа диффарҙар, йәшёл тесттар, һынауҙар һизелемәҫ',
          'Репозиторий путь яҡын ҡылаһыҙ яҡын ҡылаһыҙ. Беҙ еҙеп китебеҙ, төҙәтебеҙ, еҙеп ҡайтебеҙ. Оңай',
          'Вайбы әйтегеҙ: функция, рефактор, хотфикс. Мин тесттарҙы һөйләйым, патчты ебәрем һәм уны тыныш ҡалдырабым, бра',
          'Үләк баг? Кеҫкенә опечатка? Тулы яҙыу? Тирәк күрһәтегеҙ. Кодты мин эшрәтем; сиҙ әҙер коммиттар менән тыныш ҡалығыҙ',
          'Задачәне әйтегеҙ һәм беҙ китебеҙ. Мин уҡуым, төҙәтүем, тикшереүем һәм таңлау patrol-ҙән таҙараҡ коммит ҡалдырабым'
        ]
      },
      teacher: {
        headlines: [
          'Уҡыу башлалды',
          'Бүген нимәне өйрәнебеҙ?',
          'Сиҙеңҙән уны үткәрергә әҙер',
          'Маған һурақ китерегеҙ',
          'Нигеҙҙәрҙән башлаеҡ'
        ],
        bodies: [
          'Һәр ниндәй файл, концепция яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин ни үчүн икәнлеген аңлатҡандыр, тик төҙәтүен түгел, һәм эшлегән мисал күрһәтеүем',
          'Ревьюгә код, дебаггә баг яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Мин сиҙеңҙе аҙыҡ-аҙыҡ ебебеүем',
          'Проблеманы бүләшәгеҙ. Мин уны өлкөмдәргә бүләм, һәр береһен аңлатабым, һәм киләһеһен үҙеңеҙ еҫеүегеҙгә көмәк итеүем',
          'Беҙ кодты бергә уҡубеҙ, сәбәбен табабыҙ һәм киләһегә ҡайта ҡулланырға менталь модель ҡурайбыҙ',
          'Теманы әйтегеҙ яҡын ҡылаһыҙ. Аңлатмалар, прозалағыҙ диаграммалар һәм практикалы һурақтарҙы көтегеҙ'
        ]
      },
      technical: {
        headlines: [
          'Shell ҡуналанылды. Ввод көтеүем',
          'Агент циклы тыныш',
          'Ебәрүгә әҙер',
          'Stdin açıҡ',
          'Инструменттар инициализацияланды'
        ],
        bodies: [
          'Репозиторий путь, ебәрмәгән тест яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Инструменттар: fs, git, exec, search, patch, http',
          'Инструменттарҙы эшкә ҡую өсөн промпт ебәрегеҙ. Күп файллы төҙәтүләр, тесттар, git операциялары һәм веб-запростарҙы һөйләй',
          'Задачәне ентерегеҙ. Мин план яһайым, инструменттарҙы çağырабым, нәтижәне тикшереүем. Логтар онлайн килә; диффарҙар ҡуналанылғанғас ҡайтарыла',
          'Табиғи тел яҡын ҡылаһыҙ, яҡын ҡылаһыҙ. Тип итеү: уҡыу -> план -> патч -> тест -> отчет',
          'filesystem, terminal, git, browser, search. Үҙгәреүен таһиплағыҙ; мин диффарҙы һәм тест нәтижәләрен ҡайтарыбым'
        ]
      },
      uwu: {
        headlines: [
          'uwu ярдам итеүгә әҙер!',
          'openamer-san көтә',
          '*киҫкен клавиатура тавышы*',
          "wet's әйберләрне бергә төзәтә!",
          'команданы көтәм!'
        ],
        bodies: [
          'Кирәкле файлны яисә goaw~ җибәрегез, мин укыячакмын, төзәтәм, тест ясыйм, диффта кече лапка эзләре белән owo',
          'Эшне миңа бирегез, ничек булса да smoww~ мин чиста коммитлар һәм гел refactorлар вәгъдә итәм, nyuu~',
          'Хата тураһындағы хәбәрҙе бында ҡалдырығыҙ! Ғәйеплене табырмын, төҙәтермен һәм артымдан шатлыҡлы тестар йыйылмаһы ҡалдырырмын.',
          'Миңә репозиторий юлын йәки хатаны бирегеҙ — мин уны хәл итермен. Насар кодҡа ҡәтғи, һеҙгә игелекле.',
          'Мин тестар эшләтә, файлдарҙы мөхәррирләй һәм ҡарарға һораулы PR асырға булдыра алам. Бер һүҙ әйтегеҙ, дуҫым.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Бөгөн нимәне алға этәбеҙ?',
        'Ни уйлайһығыҙ?',
        'OpenAmer нимәгә ҡарарға тейеш?',
        'Ҡайҙан башларбыҙ?',
        'Нимәгә иғтибар кәрәк?'
      ],
      bodies: [
        'Хата, тармаҡ, план йәки яҡынса идея ебәрегеҙ. Мин репозиторийҙы тикшерермен һәм уны киләһе аныҡ аҙымға әйләндерермен.',
        'Кодты, һорауҙы йәки тотҡарлыҡҡа тап булған өлөштө килтерегеҙ. Үҙгәрештәр индергәнсе, хәлде өйрәнермен.',
        'Бурысты, эшләмәгән юлды йәки ярым әҙер планды ебәрегеҙ. Уны ғәмәлгә әйләндерергә ярҙам итермен.',
        'Проблеманы, маҡсатты йәки файлды килтерегеҙ. Тәүҙә тикшерермен һәм киләһе аҙымды аныҡ тотормон.',
        'Булған контексты ебәрегеҙ. Уны планға йәки төҙәтеүгә әйләндерергә ярҙам итәм.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режимы ҡушылған. Нимә өҫтөндә эшләйбеҙ?',
        '${label} OpenAmer нимәне күрергә тейеш?',
        '${label} режимы әҙер.',
        '${label} OpenAmer нимәне хәл итергә тейеш?',
        'Ҡайҙан башлайбыҙ?'
      ],
      bodies: [
        'Задачаны, файлды йәки башланғыс идеяны ебәрегеҙ. Һеҙ көйләгән тауышты ҡулланам һәм эште ошо репозиторийға бәйләп тотам.',
        'Контексты йәки тотҡарлыҡҡа тарыған өлөштө килтерегеҙ. Һеҙ көйләгән шәхескә яраҡлашам.',
        'Проблеманы, файлды йәки идеяны ебәрегеҙ. Һеҙ көйләгән шәхескә эйәрермен.',
        'Задачаны бында ҡалдырығыҙ. Эште репозиторийға бәйләп тотам.',
        'Контексты бирегеҙ, мин ${label} режимында яуап бирәм.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Күренеш',
    agent: 'Агент',
    help: 'Ярҙам',
    newSession: 'Яңы сеанс',
    settings: 'Көйләүҙәр',
    sidebar: 'Ҡабырға панеле',
    fileBrowser: 'Файлдарға ҡарау',
    layoutEditor: 'Ҡалып редакторы',
    skills: 'Мәһәртләр',
    cron: 'Планлы эштәр',
    profiles: 'Профильлар',
    agents: 'Агенттар',
    artifacts: 'Артефакттар',
    keybinds: 'Клавиатура ҡыҫҡа юлдары',
    about: 'OpenAmer тураһында',
    search: 'Иҫәү',
    language: 'Тел',
    theme: 'Тема',
    themeLight: 'Яҡты',
    themeDark: 'Ҡараңғы',
    themeSystem: 'Система'
  }
})
