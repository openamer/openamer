import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tt — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tt = defineLocale({
  common: {
    apply: 'Үгәтү',
    back: 'Артка',
    save: 'Сакла',
    saving: 'Сакланып тора…',
    cancel: 'Буш итү',
    change: 'Үзгәртү',
    choose: 'Сайлау',
    clear: 'Чистарту',
    close: 'Ябыу',
    collapse: 'Төкәйтү',
    confirm: 'Растау',
    connect: 'Тоташтыру',
    connecting: 'Тоташтырылды',
    continue: 'Дәвам итү',
    copied: 'Көчәрелде',
    copy: 'Көчәрү',
    copyFailed: 'Көчәрелмәде',
    delete: 'Удалить',
    docs: 'Документлар',
    done: 'Тәмәм',
    error: 'Хата',
    expand: 'Үзәйтү',
    failed: 'Уңшмады',
    formatJson: 'JSON форматлаштыру',
    free: 'Ирекле',
    loading: 'Йөкләнү…',
    notSet: 'Билгәнмәгән',
    refresh: 'Яңарту',
    remove: 'Алып таштору',
    replace: 'Алмаштыру',
    retry: 'Кабатлау',
    run: 'Ишләтү',
    send: 'Үзгән',
    set: 'Урынлатыр',
    skip: 'Төшкән ою',
    update: 'Яңарту',
    on: 'Эшләкле',
    off: 'Сүнөк',
    tryHint: term => `„${term}” ни сөйләшегез`
  },
  fileMenu: {
    revealFinder: "Finder'дә күрсәтү",
    revealExplorer: "File Explorer'дә күрсәтү",
    revealFileManager: 'Үз эчендәге папканы ачу',
    revealInSidebar: 'Файл тәрәсендә күрсәтү',
    copyPath: 'Юлны күчәрү',
    copyRelativePath: 'Нисбәй юлны күчәрү',
    rename: 'Үзгәрнеү…',
    delete: 'Билгәннәү',
    renameTitle: 'Үзгәрнеү',
    renameLabel: 'Яңа исем',
    deleteBody: 'Ул күк сәндиккә ташырылачак — аны шунда киреп калтарырга була.',
    pathCopied: 'Юл күчәрелде',
    deleteTitle: name => `${name} ни өчирәсе?`
  },
  boot: {
    ready: 'OpenAmer Desktop әзер',
    steps: {
      connectingGateway: 'Терәкле desktop-шлюзга тоташу',
      loadingSettings: 'OpenAmer көйләмәләре йөкләнә',
      loadingSessions: 'Күпәрлек сеанслар йөкләнә',
      startingDesktopConnection: 'Desktop тоташуны башлау',
      startingOpenAmerDesktop: 'OpenAmer Desktop башлау…'
    },
    errors: {
      backgroundExited: 'OpenAmer фоны процессы тәкшерелде.',
      backgroundExitedDuringStartup: 'OpenAmer фоны процессы эшләп чыгының алдында тәкшерелде.',
      backendStopped: 'Арткы сервер туктады',
      desktopBootFailed: 'Desktop-ны эшләп чыгыны мөмкин булмады',
      gatewayConnectionLost: 'Шлюзга бәйләшү өзләнде',
      gatewaySignInRequired: 'Шлюзга керү талап ителә',
      ipcBridgeUnavailable: 'Десктоп IPC күпере табылмады.'
    },
    failure: {
      title: 'OpenAmer-ны эшләп күрә алмады',
      description:
        'Фон шлюзы эшләп күрмәде. Түбәндәге чараларның берәсен тыла. Мондагыларның берсе дә чатларыгызны яки көйләкләүләрегезне юк итмәй.',
      remoteTitle: 'Ер чыгыгы шлюзга керү талап ителә',
      remoteDescription:
        'Ер чыгыгы шлюз сеансыңың вакыты чыкты. Кайта керү өчен тагын керегез. Мондагыларның берсе дә чатларыгызны яки көйләкләүләрегезне юк итмәй.',
      retry: 'Кабат тыла',
      repairInstall: 'Урнаштыруны төзәү',
      useLocalGateway: 'Җирле шлюзны кулланырга',
      gatewaySettings: 'Шлюз көйләкләре',
      back: 'Артка',
      openLogs: 'Логларны ачу',
      repairHint: 'Төзәү урнаштыруны яңадан эшләтә һәм яңа машинада берничә минут алачак.',
      signOutAndSignIn: 'Чыгып, тагын керү',
      remoteFailureHint: 'Шлюз көйләкләрендә шлюз URL-ын һәм керүне тикшергез, яки җирле шлюзга күчегез.',
      hideRecentLogs: 'Соңгы логларны яшыру',
      showRecentLogs: 'Соңгы логларны күрсәтү',
      signedInTitle: 'Кергән',
      signedInMessage: 'Ер чыгыгы шлюзга кабат тоташу…',
      signInIncompleteTitle: 'Керу тәмәмләнгән түгел',
      signInIncompleteMessage: 'Керү тәрәзе аныклаганчы тагылды.',
      signInFailed: 'Керү хәлдә күнде',
      signInToRemoteGateway: 'Ер чыдагы кашкашка керегез',
      identityProvider: 'сезнең идентификация провайдереңыз',
      remoteSignInHint: signInLabel =>
        `Сақланган узак браузер сессияседан чыга, соң ${signInLabel} ни ача. Якиндә шлюз белән берләштерілгән бэкендка өчәш.`,
      signInWithProvider: provider => `${provider} белән кирегез`
    },
    desktopBootFailedWithMessage: message => `Стол үтәүәсе башкача: ${message}`
  },
  notifications: {
    region: 'Белдерүләр',
    hide: 'Яшыр',
    show: 'Күрсәт',
    clearAll: 'Барлыгын тазарту',
    dismiss: 'Белдерүне тарту',
    details: 'Үзенчәлекләр',
    copyDetail: 'Үзенчәлекне күчәрмәк',
    copyDetailFailed: 'Белдерү үзенчәлеген күчәрмәк мөмкин булмады',
    backendOutOfDateTitle: 'Арткы сервер искә түшкән',
    backendOutOfDateMessage:
      'Сезнең OpenAmer арткы сервере ның бу версиясе дискантык версиядән йөшкәр һәм дөрес ишләмәсләр. Яңартуны үткәреп, аларны туры килергән иткәгез.',
    installMethodUnsupportedTitle: 'Танылмаган урнаштыру ыкмасы',
    updateOpenAmer: 'OpenAmer-ны яңарту',
    updateReadyTitle: 'Яңарту әзер',
    seeWhatsNew: 'Яңалыкларны карау',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT өчен ELEVENLABS_API_KEY кирәк.',
      elevenLabsRejectedKey: 'ElevenLabs API ачкысын кабул итмәде (401).',
      gatewayAuthFailed: 'Шлюзны аутентификациясы уңышсыз булды — API_SERVER_KEY-ны тикшерегез.',
      methodNotAllowed:
        'Десктоп серверы шул запросны кабул итмәде (405 Method Not Allowed). OpenAmer Desktop-ны кабат татарга а тырып карагыз.',
      microphonePermission: 'Микрофон өчен рөхсәт бирелмәде.',
      openaiRejectedApiKey: 'OpenAI API ачкысын кабул итмәде.',
      openaiTtsNeedsKey: 'OpenAI TTS өчен VOICE_TOOLS_OPENAI_KEY яки OPENAI_API_KEY кирәк.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API кілтене рәд итте (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Тавыш режимын кулланыр өчен сөйләмне текшереүне конфигурацияләгез.',
      couldNotStartSession: 'Тавыш сессиясен баштарып булмады',
      microphoneAccessDenied: 'Микрофонга керү рөхсәте бирелмәде.',
      microphoneConstraintsUnsupported: 'Бу җаһыт микрофонның шул чикләмәләре дә ярымай.',
      microphoneFailed: 'Микрофон эшләмәде',
      microphoneInUse: 'Микрофон инде башка кунаг тарафыннан кулланыла.',
      microphonePermissionDenied: 'Микрофон өчен рөхсәт бирелмәде.',
      microphoneStartFailed: 'Микрофон язуын баштарып булмады.',
      microphoneUnsupported: 'Бу чардау микрофон язуны дә ярымай.',
      noMicrophone: 'Микрофон табылмады.',
      noSpeechDetected: 'Сөйләү ашырылмады',
      playbackFailed: 'Тавышны уйнату уңышсыз булды',
      recordingFailed: 'Тавышны язып алу уңышсыз булды',
      transcriptionFailed: 'Тавышны текшерү уңышсыз булды',
      transcriptionUnavailable: 'Тавыш язылуы әле табылмаган.',
      tryRecordingAgain: 'Тагын таҗып кара.',
      unavailable: 'Тавыш уңшыз'
    },
    native: {
      approvalTitle: 'Төбәнлек кирәк',
      approveAction: 'Төбәнләү',
      rejectAction: 'Күрү',
      inputTitle: 'Кереш кирәк',
      inputBody: 'OpenAmer сезнең җавабың күтә.',
      turnDoneTitle: 'OpenAmer тәмәмләде',
      turnDoneBody: 'Җавап әзер.',
      turnErrorTitle: 'Оратыш уңшыз',
      backgroundDoneTitle: 'Фон эше тәмәмләде',
      backgroundFailedTitle: 'Фон эше уңшыз',
      creditsTitle: 'Кредитлар'
    },
    more: count => `${count} ярама ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} яңа үзгәртү ${count === 1 ? '' : 's'} бар.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредитлары беттә',
    fallbackMessage: 'Сыгырыңның кредитлары беткән. Дәрәҗ җәмәрәй кредит өстә.',
    openBilling: 'Түләмә ачу',
    addCredits: 'Кредит өстәү',
    dismiss: 'Ябык',
    titleProvider: provider => `Кредитлар тутылды — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Як панельнә яшыру',
    showSidebar: 'Яндык панельне күрсәт',
    search: 'Эзләү',
    searchTitle: 'Сеансларны, күзөнүләрне һәм гамыйләрне эзләү',
    swapSidebarSides: 'Яндык панель тарапларын алмаштыр',
    swapSidebarSidesTitle: 'Сеанслар һәм файллар браузеры тарапларын алмаштыр',
    hideRightSidebar: 'Уң як панельне яшер',
    showRightSidebar: 'Уң як панельне күрсәт',
    muteHaptics: 'Тактиль аңлатманы өчүр',
    unmuteHaptics: 'Тактиль аңлатманы үңгәрт',
    openSettings: 'Көйләмәләрне ачу',
    openStarmap: 'Хәтер графын ачу',
    openKeybinds: 'Клавиатура түгеләре',
    layoutEditor: 'Урнашма редакторы',
    layoutEditorTitle: 'Көләш редакторы â€” âŒ˜-click көләшны танып килгән хәленә кайтара',
    minimize: 'Кечерәйтү',
    maximize: 'Зурайту',
    closeWindow: 'Ябу'
  },
  keybinds: {
    title: 'Клавиатура түгеләре',
    search: 'Түгеләрне эзләү…',
    rebind: 'Яңа бәйләү',
    reset: 'Стандартка кайтарыр',
    resetAll: 'Барлыгын кайтарыр',
    pressKey: 'Түгелгә басыңыз…',
    set: 'Җилек',
    categories: {
      composer: 'Композитор',
      profiles: 'Профильләр',
      session: 'Сессия',
      navigation: 'Навигация',
      view: 'Күрү'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатура кыскартмаларын ачу',
      'nav.commandPalette': 'Команда палітрысын ачу',
      'nav.commandCenter': 'Команда үзәген ачу',
      'nav.settings': 'Көйлекләрне ачу',
      'nav.profiles': 'Профильләрне ачу',
      'nav.skills': 'Күнекмәләрне ачу',
      'nav.messaging': 'Хәбәрләшүне ачу',
      'nav.artifacts': 'Артефактларны ачу',
      'nav.cron': 'Күрәделеләгән эшләрне ачу',
      'nav.agents': 'Агентларны ачу',
      'session.new': 'Яңа сессия',
      'session.newTab': 'Яңа сессия вкладкасы',
      'session.newWindow': 'Яңа тәрәзә',
      'session.next': 'Киләсек сессия',
      'session.prev': 'Алдағы сессия',
      'session.slot.1': 'Соңгы сессия 1-гә күчү',
      'session.slot.2': 'Соңгы сессия 2-гә күчү',
      'session.slot.3': 'Соңгы сессия 3-гә күчү',
      'session.slot.4': 'Соңгы сессия 4-гә күчү',
      'session.slot.5': 'Соңгы сессия 5-гә күчү',
      'session.slot.6': 'Соңгы сессия 6-гә күчү',
      'session.slot.7': 'Соңгы сессия 7-гә күчү',
      'session.slot.8': 'Соңгы сессия 8-гә күчү',
      'session.slot.9': 'Соңгы сессия 9-гә күчү',
      'session.focusSearch': 'Сессияләрне эзләү',
      'session.togglePin': 'Хәзерге сессияне кәлу / кәлуне алыш',
      'workspace.newWorktree': 'Яңы рабоч ялу',
      'composer.focus': 'Мәҗбур кеүенә көчү',
      'composer.modelPicker': 'Модельне сайлау',
      'composer.voice': 'Тавышлы диалогны баштар / туктатыр',
      'view.toggleSidebar': 'Сессия бок панелен алмаштыру',
      'view.toggleRightSidebar': 'Файллар браузерын алмаштыру',
      'view.toggleReview': 'Үзәргән панелне алмаштыру',
      'view.showFiles': 'Файллар браузерыне күрсәтү',
      'view.showTerminal': 'Терминалны күрү / яшыру',
      'view.newTerminal': 'Яңы терминал',
      'view.nextTerminal': 'Киләсе терминал',
      'view.prevTerminal': 'Алдагы терминал',
      'view.closeTerminal': 'Терминалны ябу',
      'view.terminalSelection': 'Терминал таңдауын композиторга тапшыру',
      'view.closeTab': 'Табигны ябу',
      'view.reopenTab': 'Ябык табигны кайта ачу',
      'view.flipPanes': 'Бок панельнең якларын алмаштыру',
      'appearance.toggleMode': 'Ак / кара теманы күзгә күчү',
      'profile.default': 'Стандарт профилгә күчү',
      'profile.switch.1': '1-нче профилгә күчү',
      'profile.switch.2': '2-нче профилгә күчү',
      'profile.switch.3': '3-нче профилгә күчү',
      'profile.switch.4': '4-нче профилгә күчү',
      'profile.switch.5': '5-нче профилгә күчү',
      'profile.switch.6': '6-нчы профилгә күчү',
      'profile.switch.7': '7-нче профилгә күчү',
      'profile.switch.8': '8-нче профилгә күчү',
      'profile.switch.9': '9-нчы профилгә күчү',
      'profile.switch.10': '10-нчы профилгә күчү',
      'profile.switch.11': '11-нче профилгә күчү',
      'profile.switch.12': '12-нче профилгә күчү',
      'profile.switch.13': '13-нче профилгә күчү',
      'profile.switch.14': '14-нче профилгә күчү',
      'profile.switch.15': '15-нче профилгә күчү',
      'profile.switch.16': '16-нчы профилгә күчү',
      'profile.switch.17': '17-нче профилгә күчү',
      'profile.switch.18': '18-нче профилгә күчү',
      'profile.next': 'Киләсе профилгә күчү',
      'profile.prev': 'Алдаш профилгә күчү',
      'profile.toggleAll': 'Барлык профил күрүне алмаштыру',
      'profile.create': 'Профиль тудыр',
      'composer.send': 'Хәбәр жинау',
      'composer.newline': 'Яңы юл өстү',
      'composer.steer': 'Актив бортырны идар итү',
      'composer.queue': 'Хәбәр чиратка өткәрү',
      'composer.sendQueued': 'Киләсе чираттагы хәбәрне жинау',
      'composer.mention': 'Файллар, папкалар, URL-ларга өткән',
      'composer.slash': 'Слеш командалар панелы',
      'composer.help': 'Тиз ярлык',
      'composer.history': 'Поповер / тарихны алмаштыру',
      'composer.cancel': 'Поповерны ябу · ишне туктату'
    },
    subtitle: open => `Кыскармача басып, кайта белеш · ${open} бу панелне кайта ача.`,
    conflictWith: label => `„${label}”гә берләштерелгән`
  },
  language: {
    label: 'Тәл',
    description: 'Күчкәрмә интерфейс өчен тәлне сайлау.',
    saving: 'Тәл саклалды…',
    saveError: 'Тәлне яңарту уңшыз булды',
    switchTo: 'Тәлне күчү',
    searchPlaceholder: 'Тәлләрне эзләү…',
    noResults: 'Тәлләр табылмады'
  },
  settings: {
    closeSettings: 'Көйләүләрне ябу',
    exportConfig: 'Көйләүне чыгару',
    importConfig: 'Көйләүне импортлау',
    resetToDefaults: 'Үрнә саналарына кайтару',
    resetConfirm: 'Барлык көйләүләр OpenAmer үрнә саналарына кайтарылсынмы?',
    exportFailed: 'Чыгару уңшыз булды',
    resetFailed: 'Кайтару уңшыз булды',
    nav: {
      providers: 'Провайдерлар',
      providerAccounts: 'Аккаунтлар',
      providerApiKeys: 'API ачкычлары',
      providerCustomEndpoints: 'Үзгәрмә чишнәләр',
      gateway: 'Шлюз',
      apiKeys: 'Кораллар һәм ачкычлар',
      keybinds: 'Клавиатура кыскартулары',
      keysTools: 'Кораллар',
      keysSettings: 'Көйләр',
      archivedChats: 'Архивланган сөйләшүләр',
      about: 'Тәрлек',
      billing: 'Түләү',
      notifications: 'Хәбәрләр',
      plugins: 'Плагиннар',
      mcp: 'MCP',
      groups: {
        chat: 'Чат һәм җаваплар',
        connect: 'Керү һәм ачкычлар',
        behavior: 'Тәртип',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Күрсәтү',
        language: 'Тел',
        pet: 'Юлдаш',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Төп модель',
        fallback: 'Резерв модельләр',
        auxiliary: 'Ярдәмче модельләр',
        subagents: 'Суб-агентлар',
        moa: 'Агентлар катнашмасы'
      }
    },
    plugins: {
      empty: 'Әле тасма плагиннары урынга кушылмаган.',
      kinds: {
        bundled: 'кушылган',
        disk: 'дискта',
        runtime: 'эшләш вакыты'
      },
      title: 'Компьютер плагиннары',
      blurb:
        'Бу кушылмага йөкләнгән UI өзгәрмәләре — сборка белән килә яки `desktop-plugins` папкасына таштала (OpenAmer язылган плагиннар да җителә). Сүндирү плагинны дәү күчтә өч тәшкәрә һәм яңа тавыш күрүләшләрендә дә саклана.',
      openFolder: 'Плагиннар папкасын ачу',
      rescan: 'Җанә тарту',
      reveal: 'Файл менеджерында күрсәтү',
      enable: 'Өчү',
      disable: 'Сүндирү',
      failed: 'Уңныксыз',
      count: n => `${n} урнаштырылды`,
      manage: 'Агент плагиннарын башкару'
    },
    notifications: {
      title: 'Белгүләр',
      intro:
        'Тасманың үзенчә белгүләре, программа эчендәге күрсәтмәләрдән аерым. Алар җирлеккә хаб — һәр компьютер үзененң хәбәрләүләре бар.',
      enableAll: 'Белгүләрне эшләү',
      enableAllDesc: 'Главный ягыгы. Аны сүндырсаң, астындагы бөтә белгүләр дә очыла.',
      focusedHint: 'Гамәрләү белгүләре OpenAmer артта булганда гына күрсәтелә.',
      kinds: {
        approval: {
          label: 'Раслык кирәк',
          description: 'Бер команда раслыгыңны яки чишәрүеңне көтә.'
        },
        input: {
          label: 'Кереш кирәк',
          description: 'OpenAmer сораг үткәрде яки пароль, яки серкәт кирәк.'
        },
        turnDone: {
          label: 'Җавап тая',
          description: 'OpenAmer артта булганда бер очмә тамамланды.'
        },
        turnError: {
          label: 'Очмә уңшыз чикты',
          description: 'Очмә хәто белән тәмәмланды.'
        },
        backgroundDone: {
          label: 'Арттагы тапшырма тамамланды',
          description: 'Арткы терминал командасы тәмәмланды.'
        },
        credits: {
          label: 'Кредит белгүләре',
          description: 'Кредиткә үрүнд токтатылган яки тергәтелгән.'
        }
      },
      test: 'Тест хәбәрләү',
      testTitle: 'OpenAmer',
      testBody: 'Хәбәрләүләр эшләп тора.',
      testSent:
        'Тест җибәрелде. Әгәр нәрсе күрүнмәсә, ОС хәбәрләү рөхсәтләрен һәм Focus/Do Not Disturb режимын тикшерегез.',
      testUnsupported: 'Бу система тәүбел хәбәрләүләрне дә ярымай.',
      completionSoundTitle: 'Тамамлану тавышы',
      completionSoundDesc: 'Агентның бәрлеш кешене тамамланганда уйнатыла. Көй сайлап, аларны монда алдын күрегез.',
      completionSoundPreview: 'Алдын күрү'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Күренеш',
      workspace: 'Эш урыны',
      safety: 'Хәвфезлык',
      memory: 'Хәтер һәм контекст',
      voice: 'Тавыс',
      advanced: 'Өзгәрәкчә'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop турында',
      config: 'Көйләрне эзләү...',
      gateway: 'Gateway бәйләнеше...',
      keys: 'API түлпарларын эзләү...',
      mcp: 'MCP серверларын эзләү...',
      sessions: 'Архивлаштырылган сеансларны эзләү...'
    },
    modeOptions: {
      light: {
        label: 'Ярык',
        description: 'Ярык рабочий стол өстендә өрнәгән тачны'
      },
      dark: {
        label: 'Караңгы',
        description: 'Күз тартмаган эш урыны'
      },
      system: {
        label: 'Система',
        description: 'Система көрүнүшен күләш'
      }
    },
    appearance: {
      title: 'Көрүнеш',
      intro:
        'Булар күндәлек интерфейсның гына көрүнүш параметрлары. Режим яктынлыкны; тема акцент төс тәрәбен һәм сөйләшү өстендәге стильне билгәнә.',
      colorMode: 'Төс режимы',
      colorModeDesc: 'Определен режимны сайла һәм OpenAmer система көйләвен күләш.',
      toolViewTitle: 'Корал чакырышын күрсәтү',
      toolViewDesc: '«Файда» чиста корал мәлумлатларын яшерә; «Техник» тулы керү/чыгуны күрсәтә.',
      uiScaleTitle: 'Интерфейс масштабы',
      translucencyTitle: 'Түзәнчәлек',
      translucencyDesc: 'Бөтен түзәнчәк аша эш столын күр. macOS һәм Windows гына.',
      backdropTitle: 'Сөйләшү фоны',
      backdropDesc: 'Сөйләшү артындагы балкак һәйкал рәсеме.',
      pet: {
        intro:
          'Җигерәкләнгән petdex таймагыны кабул итегез — ул OpenAmer өстәндә калкып тора һәм аның эшләгәндә реакция күрсәтә.',
        restartHint:
          'Хайуаннарга тиз гәр яңарыру кирәк — эшләп торган кушымта бу мөмкинлек өстәлмәгәчән эчендә башланган. OpenAmer-ны ябыгыз һәм яңадан ачыгыз, аннан соң бу биккә кайтыгыз.',
        on: 'Күп',
        off: 'Өчү',
        scaleTitle: 'Үләм',
        scaleDesc: 'Калкып торган таймакның үләмен үзгәртегез. Үзгәреш бөтә кушымтада бер укытта таралды.',
        roamTitle: 'Көчә',
        roamDesc: 'Хайуан туктаусыз вакытта тәрәкне күзгә иялеп, окноның эчендә үзенче көрәп йөргән итәргәнче.',
        chooseTitle: 'Хайуан сайлаң',
        chooseDesc: 'Сайлау аны урнатыр (кирәк булса) һәм эшлекке гыя итәр.',
        searchPlaceholder: 'Хайуаннарны эзләң…',
        unreachable: 'Хайуан галереясына барып булмады. Бәләлдәрегезне тикшер һәм бу биккә яңадан ачыгыз.',
        installedTag: 'урнатылган',
        generatedTag: 'Туган',
        deleteBody: 'Бу хайуанны даими рәвшен өчәрәк — аны яңа урнату мөмкин түгел.',
        deleteConfirm: 'Өчәр',
        renameTitle: 'Хайуанның атын үзгәрт',
        renamePlaceholder: 'Хайуаныгызны атаң',
        renameSave: 'Сакла',
        noneAvailable: 'Хәзерге вакытта тагып курырга ярык хайуанлар юк.',
        turnOnFailed: 'Күнчекне уялта алмады.',
        turnOffFailed: 'Күнчекне сүндерә алмады.',
        title: 'Хайван',
        noMatch: query => `"${query}"гә туры киләсе хайванлар юк.`,
        countCapped: (cap, total) => `${cap} дан ${total} күрсәтелде — кыскарту өчен языгыз.`,
        count: n => `${n} хайван${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ни калдыру`,
        delete: name => `${name} ни өчүрү`,
        deleteTitle: name => `${name} ни өчирәсе?`,
        rename: name => `${name} ни яңа исемләү`,
        exportPet: name => `${name} ни экспорт итү`,
        adoptFailed: slug => `${slug} ни кабул итә алмадык`,
        uninstallFailed: slug => `${slug} ни калдыра алмадык`,
        renameFailed: slug => `${slug} ни яңа исемләй алмадык`,
        exportFailed: slug => `${slug} ни экспорт итә алмадык`
      },
      embedsTitle: 'Эчке кертелүләр',
      embedsDesc:
        'Бай экалаштырулар өч ягындагы сайтлардан (YouTube, X, â€¦) йөкләнә. «Сора» һәркайсысына рөхсәт биргәнчегә кадый урын түләкес күрсәтә; «Үргәнчә» аларны автоматик йөкләй; «Түгел» гади сылтамаларны саклай.',
      embedsAsk: 'Сора',
      embedsAlways: 'Үргәнчә',
      embedsOff: 'Түгел',
      product: 'Продукт',
      productDesc: 'Кешегә якын эшчәнлекләр җәм кыска бәяндәләр.',
      technical: 'Техник',
      technicalDesc: 'Чиста корал параметрларын, нәтиҗәләрне һәм түбән дәрәҗәләрне күрсәтү.',
      themeTitle: 'Тема',
      themeDesc: 'Только үстәл палитралары. Сайланган режим өстендә куелады.',
      installTitle: 'VS Codeтан урнаштыру',
      installDesc:
        'Marketplace кеңектәү идентификаторын (мәсәлән, dracula-theme.theme-dracula) кертеп, аның төс темасын үстәл палитрасына әйләндерүгә.',
      installButton: 'Урнаштыру',
      installing: 'Урнаштырылаâ€¦',
      installError: 'Тән теманы урнаштыру мөмкин булмады.',
      removeTheme: 'Теманы алып ташту',
      importedBadge: 'Импортланган',
      installPlaceholder: 'баспашы.қеңейту',
      uiScaleDesc: (percent: number) =>
        `Бүтә апликацияда текст һәм баскычлар масштабы. Cmd/Ctrl +, - һәм 0 да ишләй. Хазер: ${percent}%.`,
      embedsReset: (count: number) => `${count} ни кайтару рөхсәт ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} профил өчен сакланды — һәр профил өз темасын саклай.`,
      installed: name => `„${name}” урнаштырылды.`,
      themeDescriptions: {
        cyberpunk: 'Карада неон яшел — матрица терминалы',
        ember: 'Җылы кырмызы һәм бронза — тимерлек рухы',
        midnight: 'Тирән зәңгәр-шәмәхә, салкын акцентлар белән',
        mono: 'Чиста соры гамма — минималь һәм тупланган',
        openamer: 'Пыяла нейтраль төсләр, OpenAmer зәңгәр акцентлары белән',
        'openamer-2026': 'Үртач төскәр төсләр, җигмән кара төсле амаллар, төш рәвешле төзү — 2026 стандарты',
        slate: 'Салкын таш көк — уңайлаштырылган үзелүче тема',
        'openamer-2027': 'Лаер карандаш, оқир түңе, бәхәләр сиңал — 2027 стандарт'
      },
      themeSearchPlaceholder: 'Үз темаларыңызны яки VS Code Marketplace-ны эзләгез…',
      themeMarketplaceTag: 'VS Code Marketplace-тан'
    },
    about: {
      heading: 'OpenAmer түзәнчесе',
      versionUnavailable: 'Версия мөмкин түгел',
      updates: 'Яңартулар',
      checkNow: 'Хәзер тикшерү',
      checking: 'Тикшерү…',
      seeWhatsNew: 'Яңы нәрсәләр',
      updateNow: 'Хәзер яңарту',
      releaseNotes: 'Үзгәрмә турында',
      onLatest: 'Сез иң соңгы версиядасыз.',
      installing: 'Яңартыу тарафыннан утындырыла.',
      cantUpdate: 'Бу төзелеш үз-үзенә кунагын эчендә яңартылә алмый.',
      cantReach: 'Яңарту серверына барып булмады.',
      tapCheck: 'Яңартуларны табып үтү өчен «Хәзер тикшерү» төймәсенә басың.',
      justNowSuffix: '· хәзер',
      automaticUpdates: 'Автоматик яңартулар',
      automaticUpdatesDesc:
        'OpenAmer арт фонында яңартуларны автоматик тикшерә һәм алар әзер булганда сезгә хәбәр бирә.',
      never: 'һәрвакыт',
      justNow: 'хәзер',
      version: value => `Версия ${value}`,
      updateReady: count => `Яңа яңарту һазер (${count} үзгәртү ${count === 1 ? '' : 's'} күрсәтелгән).`,
      lastChecked: age => `Соңгы тапшыру ${age}`,
      branchCommit: (branch, commit) => `Булак ${branch} · Коммит ${commit}`,
      minAgo: count => `${count} мин берен`,
      hoursAgo: count => `${count} сагать берен`,
      daysAgo: count => `${count} көн берен`
    },
    config: {
      none: 'Юк',
      noneParen: '(юк)',
      builtinOnly: 'Тек үзгә кертелгән',
      notSet: 'Билгәнләнмәгән',
      commaSeparated: 'Җибәр белән аерылган кыйматлар',
      loading: 'OpenAmer конфигурациясе йөкләнә...',
      emptyTitle: 'Конфигурацияләү өчен бер нәрсә юк',
      emptyDesc: 'Бу бүлеккә үзгәртә торган көйләүләр юк.',
      failedLoad: 'Көйләүләрне йөкләү белән уңылмады',
      autosaveFailed: 'Автоматик саклау белән уңылмады',
      imported: 'Конфигурация импортланды',
      invalidJson: 'Конфигурация JSON-ы ярамсыз',
      keepAwakeTitle: 'Компьютерны уйланын өстендә тотып тор',
      keepAwakeDesc:
        'Озын яки төн буйлап эшләүләр дәвам итсен өчен бу компьютерны уйланын туктатмагыз. Экран тагын өчүртелә ала.'
    },
    credentials: {
      pasteKey: 'Ачкычны куегыз',
      optional: 'Факультатив',
      enterValueFirst: 'Билгән кыйматны кертегез.',
      couldNotSave: 'Төшүрмәне саклап булмады.',
      remove: 'Бәргә',
      getKey: 'Ачкыч алыгыз',
      saving: 'Саклана',
      pasteLabelKey: label => `${label} кілтене ясап юлла`
    },
    envActions: {
      credentialActions: 'Таныллык операцияләре',
      manageInKeys: 'API ачкычларында идарә итү',
      docs: 'Документлар',
      hideValue: 'Нәмгәне яшыр',
      revealValue: 'Нәмгәне күрсәт',
      replace: 'Алмаштыр',
      set: 'Билгән',
      clear: 'Чистар',
      actionsFor: label => `${label} өчен әйләнмәләр`
    },
    gateway: {
      loading: 'Шлюз көйләүләре йөкләнә...',
      unavailableTitle: 'Шлюз көйләүләре табылмады',
      unavailableDesc: 'Desktop IPC көүреше шлюз көйләүләрен ачмайды.',
      title: 'Шлюз тоташы',
      envOverride: 'env көйләмәсен үстенә итеп кую',
      intro:
        'OpenAmer Desktop үзенең җерлек шлюзын башкара. Бу куелкыны башка машинада яки ышәнгәр ишәнчил ролендә эшләп торган OpenAmer backend-не идарә итәргән күрсәк, алыс шлюз кулланыгыз. Аңа аерым алыс хост бирү өчен астагы профильне сайлагыз.',
      appliesTo: 'Үзгә кәрә',
      allProfiles: 'Барлык профильләр',
      defaultConnection: 'Үз өстенә көйләмәсе булмаган һәр профиль өчен төплек тоташ.',
      envOverrideTitle: 'Эколә күрәнәлешәре булган desktop сеансын идарә итә.',
      envOverrideDesc:
        'Астагы сакланган көйләүне кулланыр өчен OPENAMER_DESKTOP_REMOTE_URL һәм OPENAMER_DESKTOP_REMOTE_TOKEN уншылмаган итеп калдырыгыз.',
      cloudNoAgents: {
        before: 'Бу аккаунтта агент табылмады. Оны OpenAmer порталында ясаңыз',
        linkText: 'OpenAmer порталы',
        after: ', аннан соң яңартыңыз.'
      },
      cloudRefresh: 'Яңартыу',
      cloudConnect: 'Тоташтыру',
      cloudConnecting: 'Тоташтырылды…',
      cloudDiscoverFailed: 'OpenAmer Cloud агентларыңызды жүктеп булмады',
      cloudConnectFailed: 'Бу агентке тоташтырып булмады',
      cloudSignInFailed: 'OpenAmer Cloud-ка керү уңашмады',
      cloudSignedOutTitle: 'OpenAmer Cloud-тан чыгылдыңыз',
      cloudSignedOutMessage: 'OpenAmer Cloud сессиясы тазаланды.',
      cloudConnectedTitle: 'Тоташтырылды',
      cloudConnectedPill: 'Тоташтырылды',
      cloudAgentProvisioning: 'Урнатылдыруда…',
      remoteUrlTitle: 'Үзәк URL',
      remoteUrlDesc: 'Үзәк дашборд серверіне баш URL. Юл префикстері дәйекләнәді, мәсилен /openamer.',
      probing: 'Бу шлюзның аутентификация ысуын тикшерү…',
      probeError: 'Бу шлюзга әле булмады. URL-ны тикшеріңіз — ул жауап бергәндә аутентификация ысуы күрсәтеләчәк.',
      signedIn: 'Кердіңіз',
      signIn: 'Керу',
      signOut: 'Чыгу',
      authTitle: 'Аутентификация',
      authSignedInPassword: 'Бу шлюз кул исемне һәм парольне куллана. Сез кергәнсез; сеанс автоматик яңарыла.',
      authSignedInOauth: 'Бу шлюз OAuth-ны куллана. Сез кергәнсез; сеанс автоматик яңарыла.',
      authNeedsPassword: 'Бу шлюз кул исемне һәм парольне куллана. Бу десктоп кундыргына рөхсәт алу өчен керегез.',
      tokenTitle: 'Сеанс токены',
      tokenDesc:
        'REST һәм WebSocket-ка кисеү өчен кулланылган идарә панелі сеанс токены. Сақланган токенни саклау өчен буш калдырыгыз.',
      savedToken: 'сакланган',
      pasteSessionToken: 'Сеанс токенын урынга кую',
      testRemote: 'Чалыны сынау',
      saveForRestart: 'Киләбэдәй эшләгәндә саклау',
      saveAndReconnect: 'Саклау һәм яңанан тоташу',
      diagnostics: 'Диагностика',
      diagnosticsDesc: '`desktop.log` файлын файллар менеджерында күрсәтегез — шлюз эшләмәгәндә ул файдалы.',
      openLogs: 'Журналларны ачу',
      incompleteTitle: 'Чалы шлюзы толык түгел',
      incompleteSignIn: 'Чалыга күчүдән алда чалы URL-ын кертегез һәм керегез.',
      incompleteToken: 'Чалыга күчүдән алда чалы URL-ын һәм сеанс токенын кертегез.',
      incompleteSignInTest: 'Сынауга алда чалы URL-ын кертегез һәм керегез.',
      incompleteTokenTest: 'Сынауга алда чалы URL-ын һәм сеанс токенын кертегез.',
      enterUrlFirst: 'Эҗер remote URL-ны кертегез.',
      restartingTitle: 'Шлюз бәйләвесе кайта эшләтелә',
      savedTitle: 'Шлюз көйләүләре сакланды',
      restartingMessage: 'OpenAmer Desktop сакланган көйләүләр нигезендә кайта тоташа — shell ачык кала.',
      savedMessage: 'Киләсек яңару өчен сакланды.',
      reachableTitle: 'Ерт шлюз белән бәйләү мөмкин',
      signedOutTitle: 'Чыгырылдың',
      signedOutMessage: 'Ерт шлюз сессиясы тазаланды.',
      failedLoad: 'Шлюз көйләүләрен юкларга мөккин булмады',
      signInFailed: 'Керү уңайсыз булды',
      signOutFailed: 'Чыгу уңайсыз булды',
      testFailed: 'Ерт шлюзны тикшеру мөккин булмады',
      applyFailed: 'Шлюз көйләүләрен кулланырга мөккин булмады',
      saveFailed: 'Шлюз көйләүләрен сакларга мөккин булмады',
      sshTitle: 'SSH аша тоташ',
      sshDesc:
        'OpenAmer SSH аша ерт хостта эшләй һәм бу тәкшәмәгә туннель итеп килешә — бер нәрсә дә эшләтергә яки үз-һеңне ачырга кирәк. Хостка ачкыч нигезендәге SSH керү мөккин булуы талап.',
      sshTrustHint:
        'Беренче та күрсәтелгән хост ачкычы ышанычлы дип беркелеүләнә; соңгы үзгәрүләр хәлфызлык белән тәмәмлана.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, яки ~/.ssh/config-тагы Host төрәк исеме.',
      sshHostPick: 'Хостны сайлагыз…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '`~/.ssh/config` файлындагы Хост псевдонимы яки үзгәчәне кулдан язу өчен Үзгәчә.',
      sshHostCustom: 'Үзгәчә (кулдан язың)…',
      sshUserTitle: 'Кулланучы',
      sshUserDesc: 'Бушай = `~/.ssh/config` яки әлеге кулланучы.',
      sshUserPlaceholder: '`~/.ssh/config` файлыннан',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Бушай = 22 яки `~/.ssh/config` порты.',
      sshKeyTitle: 'Ачкыч файлы',
      sshKeyDesc: 'Шахси ачкычның юлы. Бушай = `ssh-agent` яки `~/.ssh/config`.',
      sshOpenAmerPathTitle: 'OpenAmer юлы (мәҗбур)',
      sshOpenAmerPathDesc: 'Ерда яшәүче `openamer` икенләгенең тулы юлы. Бушай = автомат аныклау.',
      sshOpenAmerPathPlaceholder: 'Автомат аныклау',
      sshTestConnection: 'SSH тикшерү',
      sshConnect: 'Тоташу',
      sshButtonsHint: 'Саклау келешә ачылыш тарихына куештырылачак. Тоташу хәзер көн яңадан тоташачак.',
      sshIncompleteHost: 'Тоташыр алдында SSH хост күрсәтегез.',
      sshErrUnreachable: 'SSH аша шул хостка тоташа алмадык. Хост, порт һәм түләвыгызны тикшерегез.',
      sshErrAuth:
        'SSH танылмау уңашмады. Ачкычыгызны `ssh-agent` өчене адып куегыз (`ssh-add`) яки `~/.ssh/config` файлында IdentityFile билгезләгез — OpenAmer `ssh` командасын интерактив режимдасыз эшләтә.',
      sshErrHostKey:
        'Хост ачкычы соңгы тоташуыгыздан соң үзгәргән. Бу көткән үзгәреш икән, тикшергәндә соң `ssh-keygen -R <host>` командасын җәмәреп, яңадан тоташыгыз.',
      sshErrNotInstalled:
        'OpenAmer чыгыр хостта урынгасыз. Анда урнатыгыз (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) яки OpenAmer юлын күркәт.',
      sshErrPlatform:
        'Дөгөшсен чыгыр платформасы. OpenAmer Desktop SSH режимы Linux, macOS һәм Windows чыгыр хостларын дә ярый.',
      sshErrTimeout: 'SSH бәйләнешүенең вакыты чыкты. Хостның буйынса кириү мөмкин түгел, яки ул йоклап тора.',
      sshErrUpdateRequired: 'Чыгыр хостта OpenAmer-ны яңартыгыз, аннан соң Desktop SSH белән тоташыгыз.',
      sshErrUnknown: 'SSH бәйләнешүе уңышсыз булды.',
      modeTitle: 'Бәйләнү режимы',
      localTitle: 'Җирле шлюз',
      localDesc: 'localhost-та шәхси OpenAmer серверыны эшләтегез. Бу стандарт вариант һәм офлайн эшләй.',
      inheritTitle: 'Стандарт шлюзны куллану',
      inheritDesc: 'Бу профильнең үзгәрмәсен алып ташлагыз һәм стандарт бәйләнүне кулланыгыз.',
      remoteTitle: 'Чит шлюз',
      remoteDesc: 'Бу десктоп күшәмчәсен чита OpenAmer серверына бәйләгез.',
      remoteAuthHint:
        'Хострланган шлюзлар OAuth яки кулланучи исем һәм парольне куллана; үзендә хостланган шлюзлар сессия токенын кулланырга мөмкин.',
      cloudTitle: 'OpenAmer Бүлты',
      cloudDesc:
        'OpenAmer Бүлтына бер тапкыр керәгез һәм аккаунтыгыздагы агентлардан сайлагыз — URL куертырганың кирәк юк.',
      cloudSignInTitle: 'OpenAmer Бүлты',
      cloudSignIn: 'OpenAmer Бүлтына керү',
      cloudSignedIn: 'OpenAmer Бүлтына кергәнсез',
      cloudNeedsSignIn: 'Аккаунтыгыздагы агентларны табыр өчен OpenAmer Бүлтына кергез.',
      cloudSignedInDesc: 'Сез кергәнсез. Түбәндә агент сайлагыз; сессия автоматик рәвәрләнә.',
      cloudAgentsTitle: 'Агентларыңыз',
      cloudOrgPickerTitle: 'Оешурын сайлау',
      cloudOrgSelect: 'Сайлау',
      cloudOrgChange: 'Оешурынны үзгәртү',
      cloudLoadingAgents: 'Агентларыңыз йөкләнә…',
      profileConnection: profile =>
        `Уланыш «${profile}» фаол профиль булганда гына ишләтеле. «Төп шлюзны колдану»ны сайлап, аның иваз итүсе буйручылығын юккаре.`,
      cloudOrgRole: role => `Рөл: ${role}`,
      cloudConnectedTo: name => `${name}гә уланды.`,
      cloudStatusLabel: status => `Хәл: ${status}`,
      signInWith: provider => `${provider} белән керегез`,
      authNeedsOauth: provider =>
        `Бу шлюз OAuth колданый. Бу стол программасын рөхсәтләндерү өчен ${provider} белән керегез.`,
      existingToken: value => `Мөҗдә токен ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}гә уланды`,
      sshReachable: (host, platform) => `Ясап була: ${host} (${platform}) — OpenAmer табылды`
    },
    keys: {
      loading: 'API ачкычларын һәм танышу мәгълуматларын йөкләнә...',
      failedLoad: 'API ачкычларын йөкләү уңышсыз булды',
      empty: 'Бу категориядә әле ничә тәртип белгәнәм.'
    },
    mcp: {
      loading: 'MCP серверларын йөкләнә...',
      failedLoad: 'MCP конфигурациясен йөкләү уңышсыз булды',
      nameRequiredTitle: 'Атама кирәк',
      nameRequiredMessage: 'Бу MCP серверга конфигурация ачкычы бирегез.',
      objectRequired: 'Сервер конфигурациясе JSON объекты булырга тиеш',
      invalidJson: 'JSON дөрес түгел',
      saveFailed: 'Саклау уңышсыз',
      removeFailed: 'Чишү уңышсыз',
      gatewayUnavailableTitle: 'Гейтвей мөмкин түгел',
      gatewayUnavailableMessage: 'MCP-ны тагын йөкләгән алдыннан гейтвейга яңа тоташыгыз.',
      reloadedTitle: 'MCP кораллары тагын йөкләнде',
      reloadedMessage: 'Яңа корал схемалары яңа борчаклар өчен куела.',
      reloadFailed: 'MCP-ның яңыдан йөкләнүе уңышсыз булды',
      savedTitle: 'MCP серверы сакланды',
      newServer: 'Яңа сервер',
      reload: 'MCP-ны яңыдан йөкләү',
      reloading: 'Яңыдан йөкләнә...',
      emptyTitle: 'MCP серверлары юк',
      emptyDesc: 'MCP коралларын ачу өчен stdio яки HTTP сервер өстәгез.',
      disabled: 'Өскәртелгән',
      editServer: 'Серверне редактировать',
      name: 'Исем',
      serverJson: 'Сервер JSON',
      remove: 'Юклап ташлау',
      saveServer: 'Серверне саклау',
      test: 'Бәйләнешне текшеру',
      testing: 'Текшерелә...',
      testFailed: 'Бәйләнеш уңышсыз булды',
      tabServers: 'Серверлар',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогы йөкләнә...',
      catalogLoadFailed: 'MCP каталогын йөкләү уңышсыз булды',
      catalogEmpty: 'Каталогда язылулар юк.',
      catalogInstalled: 'Ундырылды',
      catalogEnabled: 'Эшләтегезләнгән',
      catalogNeedsInstall: 'Төзү кирәк',
      catalogInstall: 'Ундыру',
      catalogInstalling: 'Ундырыла...',
      catalogEnvRequired: 'Ундырудан алда кирәкле мәҗбурләрне тутырыгыз.',
      statusConnecting: 'Төбәнәшү…',
      statusNeedsAuth: 'Аутентификация кирәк',
      statusError: 'Хато',
      statusOff: 'Сүндырылган',
      allServers: 'Барлык серверлар',
      authenticatedTitle: 'Аутентификация үткән',
      waitingForBrowser: 'Браузер көтелә...',
      authenticate: 'Аутентификация',
      unsavedConnect: 'Сакланмаган — үзәрнәү өчен `mcp.json` саклагыз.',
      noOutput: 'Чыгару әле юк.',
      savedMessage: name => `${name} MCP кайта юкланган соң күчеге кире.`,
      testOk: count => `Уланды — ${count} алат${count === 1 ? '' : 's'} мөҗдә`,
      enableServer: name => `${name}ны ияче`,
      disableServer: name => `${name}ны асырма`,
      serverEnabled: name => `${name} ияче — яңа сессияларга күчеле.`,
      serverDisabled: name => `${name} асырма — яңа сессияларга күчеле.`,
      toggleFailed: name => `${name}ны алыштыру иясе булмады`,
      catalogInstallStarted: name => `${name} урнаштырыла... якуйланганда яңа сессияларга күчеле.`,
      catalogInstallFailed: name => `${name}ны урнаштыру иясе булмады`,
      catalogEnvPrompt: name => `${name}га кереш маҡсатлы`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ияче`,
      authenticatedMessage: (server, count) => `${server}: ${count} алат`,
      enableTool: tool => `${tool}ны ияче`,
      disableTool: tool => `${tool}ны асырма`
    },
    model: {
      loading: 'Модель конфигурациясе йөкләнә...',
      appliesDesc: 'Яңы сеанслар өчен куелды. Актив чатны үзгәртү өчен композиторда модель сайлагыз.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Үзеләнә...',
      defaultsLabel: 'Үрнәклар',
      reasoning: 'Акыл',
      reasoningOff: 'Өчен',
      defaultsFailed: 'Модель үрнәкларын саклау мөмкин булмады',
      auxiliaryTitle: 'Өрдәм модельләре',
      resetAllToMain: 'Үрнәкларның һәммәсен төпкә тарту',
      auxiliaryDesc:
        'Көрәкләү тапшырмалары һәрдай төп модельдә эшләнә. Төп модельгә урын урынында аерым тапшырмага аерым модель билгән очрагында билгән.',
      setToMain: 'Төпкә билгән',
      change: 'Үзгәртү',
      autoUseMain: 'автомат · төп модельне кулланыр',
      providerDefault: '(провайдер үрнәге)',
      fallbackAdd: 'Резерв модель өстәү',
      fallbackEmpty: 'Резерв модельләр юк — уңышсыз булганда үрнәк модель кулланыла.',
      notInCatalog: 'булган модельләр исемендә түгел — резерв модельгә күчү мөмкин.',
      tasks: {
        vision: {
          label: 'Күрү',
          hint: 'Сурәт анализы'
        },
        web_extract: {
          label: 'Вебтан мәзүр алу',
          hint: 'Битне кыскалау'
        },
        compression: {
          label: 'Кысу',
          hint: 'Контекстның кысуы'
        },
        skills_hub: {
          label: 'Күнекмәләр үзәге',
          hint: 'Күнекмәләр эзләү'
        },
        approval: {
          label: 'Расреш',
          hint: 'Акыллы автомат расреш'
        },
        mcp: {
          hint: 'MCP коралын юллаштыру',
          label: 'MCP'
        },
        title_generation: {
          label: 'Атама генерациясе',
          hint: 'Сессия атамалары'
        },
        curator: {
          label: 'Куратор',
          hint: 'Күнекмәләр кулланышын тикшеру'
        }
      },
      moaDesc:
        'Mixture of Agents провайдеры астында модельләр булыйча исемләнгән пресетларны конфигурацияләгез. Агрегатор — эшләп торган модель: ул корал циклының һәр адымын үтити, һәм чыгымның күпчелеге аның провайдерына тарифлана.',
      staleAux: (count, names, provider) =>
        `${count} ярдәмче бурыч${count === 1 ? '' : 's'} (${names}) әле дә ${provider} эшли, сезнең төп моделегездә түгел.`,
      otherProviders: 'башка провайдерлар',
      setDefault: 'Үрнәүне билгән',
      addPreset: 'Пресет өстәү',
      addReference: 'Сылтама модель өстәү',
      aggregator: 'Агрегатор'
    },
    providers: {
      disconnectInTerminal: 'Тоташтыруны өзү (терминалда юк итү командасын башкара)',
      removedTitle: 'Аккаунт алынды',
      noProviderKeys: 'Провайдерләрнең API ачкылары юк.',
      searchKeys: 'Провайдерләрне эзләү…',
      noKeysMatch: 'Эзешүңәзгә туры килгән провайдерлар юк.',
      localEndpoint: {
        title: 'Җирле / үзгәчә адрес',
        description:
          'OpenAmer-ны OpenAI белән тагылашган һәр төрле адреска күрсәтегез (Zyphra, vLLM, llama.cpp, Ollama һ.б.).'
      },
      loading: 'Провайдерләр йөкләнә…',
      connectAccount: 'Аккаунтка тоташтыру',
      haveApiKey: 'API ачкычы бармы?',
      intro: 'Подписка белән кергез — API ачкычын күчәрүгә кирәк. `OpenAmer` дә кунагызда браузер аша керүне үткәрә.',
      connected: 'Тоташылды',
      collapse: 'Төкләү',
      connectAnother: 'Тагын да провайдерга тоташтыру',
      otherProviders: 'Башка провайдерлар',
      disconnect: 'Өзгәреш',
      removeConfirm: provider => `${provider}ны юккаре?`,
      removeExternalGeneric: provider => `${provider} өз CLI-сы тарафынан башкаруыла — аны монда юккаре.`,
      removeKeyManaged: provider => `${provider} API кілтенең буенча конфигурацияланган. Аны API килтләрдән юккаре.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider}ны алырга? Бу терминалда "${command}" ишләте, кереш маҡсатлыны тазалау өчен.`,
      removeTerminalRunning: provider => `Терминалда ${provider} алырга ишләте…`,
      removedMessage: provider => `${provider} юккарелде.`,
      failedRemove: provider => `${provider}ны юккаре ала алмадык`
    },
    sessions: {
      loading: 'Архивлашган сеанслар йөкләнә…',
      archivedTitle: 'Архивлашган сеанслар',
      emptyArchivedTitle: 'Архивланган нәрсә юк',
      emptyArchivedDesc: 'Чатны монда күрсен өчен архивлатыгыз.',
      unarchive: 'Архивтан чыгару',
      deletePermanently: 'Тәк кенә ташлау',
      restored: 'Кертелде',
      autoArchiveTitle: 'Искән чатларны автоматик архивлау',
      autoArchiveDesc:
        'Озак урында тоткан чатларны автоматик архивлау. Тагылган чатлар һәрчак архивланмый, һәр нәрсә дә ташланмый — архивланган чатлар кына монда күчә.',
      autoArchiveDaysLabel: 'Архивлау',
      autoArchiveDaysUnit: 'өскәннән көн',
      autoArchiveFailed: 'Автоматик архивны яңгартып булмады',
      defaultDirTitle: 'Проектның стандарт папкасы',
      defaultDirDesc:
        'Яңги сеанслар башка папканы сайламаганда ошбу папкада башлана. Көнәрлек папканы кулланыр өчен буш калдырыгыз.',
      change: 'Үзгәрт',
      choose: 'Сайла',
      clear: 'Чистар',
      notSet: 'Билгән түгел',
      failedLoad: 'Архивланган сеансларны йөкләп булмады',
      unarchiveFailed: 'Архивтан чыгару уңашмады',
      deleteFailed: 'Юк итү уңашмады',
      updateDirFailed: 'Стандарт папканы яңгартып булмады',
      clearDirFailed: 'Стандарт папканы чистарып булмады',
      archivedIntro:
        'Архивланган чатлар бүркимдән яшырылган, ләкин аларның барлык хәбәрләре саклана. Чатны архивлаш өчен бүркимдә Ctrl/âŒ˜-click басыгыз.',
      defaultDirUpdated: 'Үрнәк проекты директориясе яңартылды — аның көченә керү өчен яңы чат башлагыз (Ctrl/âŒ˜+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `«${title}»ны даими юккаре итәсе? Бу кайтарылмас.`,
      defaultsTo: label => `Төпчә ${label}га теләнгән.`
    },
    toolsets: {
      loadingConfig: 'Конфигурация йөкләнә',
      savedTitle: 'Ишетке мәгълуматы сакланды',
      removedTitle: 'Ишетке мәгълуматы алынды',
      set: 'Билгән',
      notSet: 'Билгән түгел',
      selectedTitle: 'Тапшыргыч сайланды',
      failedLoad: 'Корал конфигурациясен йөкләп булмады',
      noProviderOptions: 'Бу инструментлар төркемендә тапшырма вариантлары юк — аны кулданган үзгәреш белән уйнатыгыз.',
      noProviders: 'Бу инструментлар төркеме өчен хәзердә тапшырмалар юк.',
      ready: 'Тайяр',
      needsSignIn: 'Керү кирәк',
      needsSetup: 'Урнаштыру талап',
      openamerIncluded: 'OpenAmer язылуына керә — активлаштыру өчен OpenAmer Portalına кергез.',
      openamerAuthNeededTitle: 'OpenAmer Portalına керү',
      openamerAuthSignIn: 'Керү',
      openamerAuthDoneTitle: 'OpenAmer Portal кергән',
      openamerAuthDoneMessage: 'Сезнең язылу серверларыңыз хәзер актив.',
      openamerAuthFailed: 'OpenAmer Portalına керү гамәләшмәде',
      noApiKeyRequired: 'API ачкысы кирәк түгел.',
      postSetupInstalledHint: 'Урнаштырылды. Нәрсә дә бузилса, урнаштыруны гына кайта үткәрегез.',
      postSetupRun: 'Урнаштыруны үткәрү',
      postSetupRerun: 'Урнаштыруны кайта үткәрү',
      postSetupInstalled: 'Урнаштырылды',
      postSetupRunning: 'Урнаштырыла…',
      postSetupStarting: 'Башлана…',
      postSetupCompleteTitle: 'Урнаштыру төгөлләнде',
      postSetupErrorTitle: 'Урнаштыру хаталар белән төгөлләнде',
      webCapabilityUnset: 'Урнатылмаган',
      webUseForSearch: 'Эзләү өчен кулланыгыз',
      webUseForExtract: 'Чыгару өчен кулланыгыз',
      webUsedForSearch: 'Эзләү бэкенди',
      webUsedForExtract: 'Чыгару бэкенди',
      loadingModels: 'Модель каталогы йөкләнә...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Кулланылып тора',
      modelDefault: 'Стандарт',
      modelInactiveHint: 'Моделне үзгәртү өчен бу бэкендне беренче сайлагыз.',
      modelSelectedTitle: 'Модель сайланды',
      terminalBackend: {
        sectionTitle: 'Эшләү бэкенди',
        loading: 'Эшләү бэкендләре тикшерүлә...',
        failedLoad: 'Терминал бэкендләрен йөкләп булмады',
        ready: 'Әзер',
        needsSetup: 'Оюштыру кирәк',
        unavailable: 'Мөмкин түгел',
        inUse: 'Кулланылып тора',
        selectedTitle: 'Бэкенд сайланды',
        needsSetupHint: 'Бу бэкендне хәзер сайласагыз да, оюштыру тәмәмланганчә командалар эшләмәячәк.',
        selectedMessage: backend => `Терминал буйруклары һазәрле ${backend} аркасында ишләй. Яңа сессияларга тиклем.`,
        failedSelect: backend => `${backend} саялап булмады`
      },
      savedMessage: key => `${key} яңартылды.`,
      removedMessage: key => `${key} юккарелде.`,
      failedSave: key => `${key}ны саклау иясе булмады`,
      failedRemove: key => `${key}ны юккаре иясе булмады`,
      failedReveal: key => `${key}ны күрсәте ала алмадык`,
      removeConfirm: key => `${key}ны .env-дан юккаре?`,
      selectedMessage: provider => `${provider} һазәрле актив.`,
      failedSelect: provider => `${provider} саялап булмады`,
      openamerAuthNeededMessage: provider => `${provider} сакланды, ләкин OpenAmer Portalгә кирәсеңезгәчә активланмас.`,
      postSetupHint: step =>
        `Бу бэкенд бер жөтәлек урнаштыруны талап итә (${step}). Бу машинада ишләй — бернече минут кала ала.`,
      postSetupCompleteMessage: step => `${step} урнаштырылды.`,
      postSetupErrorMessage: step => `${step} логын текшерегез.`,
      postSetupFailed: step => `${step} настройкасын ишләтеп булмады`,
      webSearchActive: backend => `Изләү: ${backend}`,
      webExtractActive: backend => `Чыгару: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} һазәрле веб ${capability} бик итә.`,
      failedSelectCapability: provider => `${provider} белдереп булмады`,
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} яңа сессияларга тиклем.`,
      failedSelectModel: model => `${model} саялап булмады`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Үз эндпоинтлары',
      delete: 'Эндпоинтны бетерү',
      emptyTitle: 'Үз эндпоинтлары юк',
      emptyDesc: 'Түбәндә OpenAI-га ярашлы эндпоинт өстәгез.',
      providerId: 'Провайдер ID',
      endpointUrl: 'Эндпоинт URL',
      defaultModel: 'Гадәттәге модель',
      apiKey: 'API ачкычы',
      useForNewChats: 'Яңа чатлар өчен куллану',
      discover: 'Модельләрне табу',
      newEndpoint: 'Яңы эндпойнт'
    },
    computerUse: {
      checking: 'Computer Use хәлбәре тикшерелә…',
      installHint: 'Бу машинаны идарәт өчен астагы cua-driver backend-не урнатыгыз.',
      screenRecording: 'Экранны языу',
      driverHealth: 'Драйвер сәгадәлеге',
      ready: 'Computer Use әзер. Агенттан программаны алып, төрткән төрле анырга сорагыз.'
    },
    uninstall: {
      dangerZone: 'Хавф зонасы',
      confirm: 'Бушкартуны раслау',
      action: 'OpenAmer-ны бушкарту',
      guiTitle: 'Бары тик Chat GUI гына бушкарту',
      guiDesc: 'Бу десктоп программасын бегерегез. OpenAmer агенты, конфигурациягыз һәм сөйләшүләрегез барлыгы кала.',
      guiConsequence: 'десктоп Chat GUI (бу программа һәм аның мәгълуматлары)',
      liteTitle: 'GUI + агентны бушкарту, мәгълуматларымды саклау',
      liteDesc:
        'Программаны һәм OpenAmer агентын бегерегез, ләкин конфигурация, сөйләшүләр һәм йәшерләр киләчәк кабат урнату өчен саклансын.',
      liteConsequence: 'Chat GUI һәм OpenAmer агенты (конфигурация, сөйләшүләр һәм йәшерләр саклана)',
      fullTitle: 'Үзәрсә әчен бушкарту',
      fullDesc:
        'Программаны, агентны һәм барлык кулланучы мәгълуматларны — конфигурация, сөйләшүләр, расписание буенча эшләр, йәшерләр, журналлар — бегерегез.',
      fullConsequence:
        'ҮЗӘРСӘ ӘЧЕН — Chat GUI, OpenAmer агенты һәм барлык конфигурациягыз, сөйләшүләрегез, йәшерләрегез һәм журналларыгыз'
    },
    billingUi: {
      threshold: 'Күрсәткеч',
      thresholdAria: 'Авто-толтыру күрсәткече',
      reloadTo: 'Толтырып алу',
      reloadToAria: 'Авто-толтыру өчен тутырып алу күләме',
      turnOffQuestion: 'Авто-толтыруны өчирәкме?',
      turnOff: 'Өчирү',
      disable: 'Сүндерү',
      openVerification: 'Тикшерү битен ачу',
      dismiss: 'Ябу',
      waiting: 'Тикшерү сылтамасы көтелә…',
      verifyToContinue: 'Дәвам итү өчен тикшерегез',
      openPortal: 'Порталны ачу',
      currentPlan: 'Агымдагы план',
      scheduled: 'Планлаштырылган',
      downgrade: 'Түбәнрәк планга күчү',
      backToBilling: 'Түләүләргә кире',
      plans: 'Планнар',
      noPlans: 'Хәзер күчәргә планнар юк.',
      tryAgain: 'Кабатлап карагыз'
    },
    memoryProvider: {
      loadFailed: error => `Хәтер провайдеры көйләүләрен йөкләү уңышсыз булды: ${error}`,
      retry: 'Кабатлау',
      loading: 'Хәтер провайдеры көйләүләре йөкләнә...',
      settingsTitle: label => `${label} көйләүләре`,
      pillSet: label => `${label} куелган`,
      pillUnset: label => `${label} куелмаган`,
      fullConfig: 'Тулы конфигурация…'
    }
  },
  skills: {
    hub: {
      close: 'Ябык',
      files: 'Файллар',
      noReadme: 'Бу күнекнең SKILL.md көрүнеше юк.',
      trust: {
        builtin: 'Икеле',
        trusted: 'Ишәнгән',
        community: 'Җәмгыять'
      },
      verdictSafe: 'Хәйбез',
      verdictCaution: 'Абайлау',
      verdictDangerous: 'Куркыныч',
      policyAllow: 'Өстәү рөхсәтелде',
      policyAsk: 'Өстәү алдында тикшерү',
      policyBlock: 'Саясат тарафыннан өстәү тәкшермеде',
      noFindings: 'Хәйбез нәтиҗәләре юк.',
      updateStarted: 'Өстәлгән күнекләр яңартыла...',
      actionFailed: 'Күнек гамәле уңшыз булды',
      actionLog: 'Гамәл журналы',
      loadFailed: 'Күнек үзәге йөкләнмәде',
      previewFailed: 'Күнек көрүнеше уңшыз булды',
      scanFailed: 'Хәйбез сканерлауы уңшыз булды',
      searchFailed: 'Күнек үзәгендә эдәнлек уңшыз булды',
      searchPlaceholder: 'Навык хабында эзләү',
      search: 'Эзләү',
      searching: 'Эзләү...',
      connectingHubs: 'Навык хабларына тоташу...',
      connectedHubs: 'Тоташкан хаблар:',
      featured: 'Атаклы навыклар',
      landingHint:
        'Индекста, GitHub да һәм җәмгәүрлек чыганакларында урнаштырыла алуган навыкларны күрү өчен хабны эзләгез.',
      noResults: 'Хабта ярашты навыклар табылмады.',
      installed: 'Урнаштырылган',
      install: 'Урнаштыру',
      installing: 'Урнаштырылуда...',
      uninstall: 'Өчүрү',
      uninstalling: 'Өчүрүлә...',
      updateAll: 'Урнаштырылганны яңарту',
      updating: 'Яңартуда...',
      preview: 'Алдын көрү',
      scan: 'Сканерлау',
      scanning: 'Сканерлау...',
      resultCount: (count, ms) => `${count} нәтиҗә${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Вакт бүтә: ${sources}`,
      findings: count => `${count} табуда${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} урнаштырыла...`,
      uninstallStarted: name => `${name} учырыла...`
    },
    skillArchivedTitle: 'Навык архивланды',
    skillArchivedMessage: 'openamer curator restore аша калтарыла ала.',
    toolsetsRefreshFailed: 'Кораллар жиылыгы яңыртылмады',
    skillEnabled: 'Квалификация күчтәтелде',
    skillDisabled: 'Квалификация күчтәтелмәде',
    toolsetEnabled: 'Кораллар жиылыгы күчтәтелде',
    toolsetDisabled: 'Кораллар жиылыгы күчтәтелмәде',
    sortMostUsed: 'Иң күп кулланылган',
    sortMostUsedDesc: '↓ Иң күп кулланылган',
    sortLeastUsedAsc: '↑ Иң аз кулланылган',
    enableAll: 'Барын да күчтәт',
    disableAll: 'Барын да күчтәтмә',
    disableUnused: 'Кулланылмаганнарны күчтәтмә',
    bulkNoChange: 'Үзгәрәшәр юк.',
    provenance: {
      agent: 'Өйрәнгән',
      bundled: 'Бушлеккә кертелгән',
      hub: 'Үзәк'
    },
    changesApplyNewSessions: 'Үзгәрәшләр яңа сеансларга кулланыла.',
    skillUpdated: 'Квалификация яңыртылды',
    edit: 'Үзгәрт',
    archive: 'Архивлаштыр',
    tabSkills: 'Квалификациялар',
    tabToolsets: 'Кораллар',
    tabHub: 'Хабны карау',
    all: 'Бәсе',
    searchSkills: 'Квалификацияларны эзләү...',
    searchToolsets: 'Коралларны эзләү...',
    refresh: 'Квалификацияларны яңарту',
    refreshing: 'Квалификациялар яңартыла',
    loading: 'Мөмкинлекләр йөкләнә...',
    noSkillsTitle: 'Квалификациялар табылмады',
    noSkillsDesc: 'Көрәгәнрәк эзләүне яки бүр төркемне алыгыз.',
    noToolsetsTitle: 'Кораллар төркемнәре табылмады',
    noToolsetsDesc: 'Көрәгәнрәк эзләү соралмасын алыгыз.',
    noDescription: 'Тасвирлау юк.',
    configured: 'Урнатылган',
    needsKeys: 'Ачкычлар керек',
    visionModelHint:
      'Күрү өчен сезнең өзгәрүшле конфигурациясе кулланыла — рәсемләрне дә белә торган модел шунда сайлана, һәр төрле алыш тарафыннан түгел.',
    visionModelLink: 'Настройкалар → Моделләр бүгендә күрү моделен сайлагыз',
    skillsLoadFailed: 'Квалификациялар йөкләнмәде',
    sortAlpha: 'А–Я',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} алатлар юлга түгелде`,
    configureToolset: label => `${label} настройла`,
    toggleToolset: label => `${label} алатларын алмаштыр`,
    appliesToNewSessions: name => `${name} яңа сессияларга тиклем.`,
    failedToUpdate: name => `${name} яңартып булмады`,
    bulkUpdated: count => `Яңа сессиялар өчен ${count} ${count === 1 ? 'item' : 'items'} яңартылды.`,
    usageCount: count => `колланган ${count}×`,
    emptyNoneFound: noun => `${noun} табылмады`,
    emptyNothingMatches: query => `“${query}”гә карашмас`,
    emptyNoneAvailable: noun => `${noun} һазәрче юк.`,
    tabPlugins: 'Плагиннар',
    searchPlugins: 'Плагиннарны эзләтегез...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагиннар табылмады',
    pluginsEmptyDesc: 'Югарыдагы Git репозиторийыннан установлятегез — агент плагиннары aktив edilenгә кадәр эшләмәй.',
    pluginsNoMatch: 'Бу эзләү буенча плагиннар табылмады',
    pluginsLoadFailed: 'Плагиннарны йөкләу мөмкин булмады',
    pluginsInstall: 'Урнаштыру',
    pluginsInstallOk: name => `Плагин "${name}" установляланды`,
    pluginsInstallFailed: 'Установкаm булмады',
    pluginsInstallPlaceholder: 'ияһе/репо яки https://github.com/ияһе/репо',
    pluginsRescan: 'Кайта сканирлау',
    pluginsRescanFailed: 'Кайта сканирлау булмады',
    pluginsStatusDisabled: 'өшетелгән',
    pluginsStatusEnabled: 'актив',
    pluginsSearchFailed: 'GitHub эзләүе булмады',
    pluginsDiscoverAction: query => `GitHub-дан "${query}"-ны эзләтегез`,
    pluginsDiscoverResults: (n, query) => `${n} репозиторий "${query}" өчен openamer-plugin тегы белән билгеләнгән`,
    pluginsDiscoverEmpty: query =>
      `GitHub-да "${query}" буенча converse табылмады — эзләү только openamer-plugin темасы булган репозиторийларны таба, ә авторизациясыз эзләү чикләнгән. Югарыга төгәл ияһе/репо язабыз.`,
    pluginsStatusInactive: 'инактив',
    pluginsToggleFailed: 'Плагин хәләтен үзгәртү мөмкин булмады'
  },
  starmap: {
    title: 'Хәтер графигы',
    close: 'Хәтер графигын ябу',
    refresh: 'Яңарту',
    memory: 'Хәтер',
    filterAll: 'Барлык',
    filterUsed: 'Кулланылган',
    filterLearned: 'Өйрөнгән',
    viewGraph: 'График',
    loadFailed: 'Хәтер графигын йөкләп булмады',
    loading: 'Йөкләнә…',
    emptyTitle: 'Әлегә әйрәнгән нәрсә юк',
    emptyDesc: 'OpenAmer җиңлешләр һәм хәтерләр төзгәндә, алар монда күренә.',
    share: 'Картаны уртаклашу',
    shareHint:
      'Бу картаны уртаклашу өчен кодны күчәрегез, йәки йөкләү өчен уртаклагыз. Анда картаның төзелеше генә бар, хәтер яки җиңлеш текстлары юк.',
    shareTitle: 'Картаны импорт / экспорт',
    sharePlaceholder: 'Карта кодун уртаклагыз…',
    copy: 'Карта кодун күчәрү',
    copied: 'Күчәрелде!',
    importMap: 'Картаны импорт',
    importBtn: 'Йөкләү',
    importEmpty: 'Күзлек кодын куеп алып, аны йөкләү өчен.',
    importedBadge: 'Импортланган күзлек',
    resetToMine: 'Мениң күзлегемә кайту',
    subtitle: (nodes, clusters) => `${nodes} күсешләр ${clusters} категорияларда`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} белән карта юкланды.`
  },
  agents: {
    close: 'Агентларны ябу',
    title: 'Агент токларын тудыру',
    subtitle: 'Аваымдагы агентларның эшләве.',
    emptyTitle: 'Туры под агентлар юк',
    emptyDesc: 'Аұым эшне под агентларга тапшырганда, аларның файдалары монда күрсәтелә.',
    running: 'Эшләп тора',
    failed: 'Үңселекле',
    done: 'Тәмәм',
    streaming: 'Урталаш',
    files: 'Файллар',
    ageNow: 'хәзер',
    moreFiles: count => `+${count} яңа файл`,
    delegation: index => `Дәгатләштерү ${index}`,
    workers: count => `${count} эшләр`,
    workersActive: count => `${count} актив`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} aktiv`,
    failedCount: count => `${count} mislykkedes`,
    toolsCount: count => `${count} værktøjer`,
    filesCount: count => `${count} filer`,
    updatedAgo: age => `яңартылды ${age}`,
    ageSeconds: seconds => `for ${seconds}s siden`,
    ageMinutes: minutes => `for ${minutes}m siden`,
    ageHours: hours => `for ${hours}t siden`,
    ageDays: days => `for ${days}d siden`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Команда үзәгәсен ябу',
    paletteTitle: 'Команда палитрасы',
    back: 'Артка',
    searchPlaceholder: 'Сессияларны, күзләүләрне һәм гамәләрне эзләү',
    goTo: 'Килү',
    goToSession: 'Сессияга килү',
    branches: 'Тармаклар',
    commands: 'Командалар',
    commandCenter: 'Команда үзәге',
    appearance: 'Күренеш',
    settings: 'Көйләр',
    changeTheme: 'Теманы үзгәртү',
    changeColorMode: 'Реңк режимын үзгәртү…',
    pets: {
      title: 'Маллар',
      placeholder: 'Малларны эзләү…',
      loading: 'Petdex галереясы йөкләнә…',
      error: 'Petdex галереясына җите алмадык.',
      staleBackend: 'Малларны кулланыр өчен OpenAmerны яңадан ишләтегез — сервер бу мөмкинлеккән дә бурыннан.',
      empty: 'Тапкыр маллар юк.',
      turnOff: 'Өчрәтү',
      turnOn: 'Көйрәтү',
      installed: 'Ундырылды',
      generatedTag: 'Ясалды',
      adoptFailed: 'Бу малны ала алмадык.',
      toggleFailed: 'Малның хәлен үзгәрте алмадык.',
      noneAvailable: 'Маллар юк — ундырыр өчен астыннан берне сайлагыз.'
    },
    generatePet: {
      title: 'Хайуан тудыр',
      placeholder: 'Тудыру өчен хайуанны тасу…',
      promptHint: 'Тасүны языгыз, соң Enter төшене китегез.',
      readyHint: 'Enter төшене китегез, тасүыгыздан дөрт үрним тудырыгыз.',
      generate: 'Тудыр',
      generating: 'Тудырыла…',
      retry: 'Кабат ташла',
      hatch: 'Өрел',
      spawning: 'Өрелә башла…',
      hatching: 'Хайуаныңыз өрелән…',
      hatchingSub: 'Аны тереккә ашып…',
      hatched: 'Өрелә!',
      hatchComposing: 'Аны җиү…',
      hatchSaving: 'Дем ала…',
      namePlaceholder: 'Хайуаныңызны ата',
      staleBackend: 'Хайуаннар тудыру өчен OpenAmer-ны яңартыгыз.',
      backgroundHint: 'Бу таныкны ябык талә аласыз — әлегә OpenAmer аңлатә.',
      slowProviderHint: 'Бу берничә минут ала ала',
      remix: 'Үзгәрт',
      remixConfirmTitle: 'Бу үрнимне үзгәртәксезме?',
      remixConfirmBody: 'Бу яңы төрле тапламаларны бу нөмәдән башлап тудыра. Бу берничә минут ала ала.',
      genericError: 'Тудыру оныкланмады — тагырда кырыгыз яки тәкъдимне сайлагыз.',
      referenceImageTooLarge: 'Салыш рәсеме чык күп. 16 МБ-дан кечәргәнне куегыз.',
      referenceImageInvalid: 'Бу салыш рәсемне укып булмады. PNG, JPG, WebP яки GIF куегыз.',
      adopt: 'Кабул кылу',
      startOver: 'Баштан ташла',
      hatchRow: (_state, done, total) => `Фрейм ${done} сызып булды ${total} дан…`
    },
    installTheme: {
      title: 'Теманы урнату…',
      pageTitle: 'Теманы урнату',
      placeholder: 'VS Code Marketplace-не эзләү...',
      loading: 'Marketplace-не эзләү...',
      error: 'Marketplace-не таба алмадык.',
      empty: 'Темалар табылмады.',
      install: 'Урнату',
      installing: 'Урнатыла...',
      installed: 'Урнатылды',
      installs: count => `${count} installationer`
    },
    settingsFields: 'Параметрлар кыркалары',
    mcpServers: 'MCP серверлары',
    archivedChats: 'Архивланган сөйләшүләр',
    sections: {
      maintenance: 'Техник хезмәт',
      sessions: 'Сессияләр',
      system: 'Система',
      usage: 'Кулданлану'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резерв копиялар, куратор һәм үрнәк мәгълуматлары',
      sessions: 'Сеансларны табык һәм идарә ит',
      system: 'Хәлбәр, журналлар һәм система эшләр',
      usage: 'Токен, чыгым һәм күнекмә эш Activity вакытлары'
    },
    nav: {
      newChat: {
        title: 'Яңы сеанс',
        detail: 'Яңа сеанс башла'
      },
      settings: {
        title: 'Көйләүләр',
        detail: 'OpenAmer эш өстәлен көйләү'
      },
      skills: {
        title: 'Мөмкинлекләр',
        detail: 'Күнекмәләр, кораллар һәм MCP серверлары'
      },
      messaging: {
        title: 'Хәбәрләшү',
        detail: 'Telegram, Slack, Discord һәм башкаларны урнаты'
      },
      artifacts: {
        title: 'Артефактлар',
        detail: 'Турылган чыгаруларны кара'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сеанслар панелы',
        detail: 'Сеансларны табык, берке һәм идарә ит'
      },
      system: {
        title: 'Система панелы',
        detail: 'Гейтвей хәлбәре, журналлар, яңарту/җиңәртү'
      },
      usage: {
        title: 'Куллануш панели',
        detail: 'Токен, чыгым һәм квалификация эшчәнлеге'
      }
    },
    providerNavigate: 'Күчү',
    providerSessions: 'Сессияләр',
    refresh: 'Яңарту',
    refreshing: 'Яңартыла...',
    noResults: 'Тапмаш нәтиҗәләр табылмады.',
    pinSession: 'Сессияне беркеш',
    unpinSession: 'Сессияне беркештан алу',
    exportSession: 'Сессияне экспортлау',
    deleteSession: 'Сессияне юк итү',
    noSessions: 'Сессияләр әле юк.',
    gatewayRunning: 'Хәбәрләү шлюзы эшләп тора',
    gatewayStopped: 'Хәбәрләү шлюзы туктады',
    restartGateway: 'Шлюзны яңадан башлау',
    gatewayRestartFailed: 'Шлюзны яңадан башлый алмады.',
    updateOpenAmer: 'OpenAmer-ны яңарту',
    actionRunning: 'эшләп тора',
    actionDone: 'тәмамланды',
    actionFailed: 'уңшсыз булды',
    actionStartedWaiting: 'Гамәләм башланды, статус көтелә...',
    loadingStatus: 'Статус йөкләнә...',
    recentLogs: 'Соңгы логлар',
    noLogs: 'Логлар әле йөкләнмәгән.',
    statSessions: 'Сессияләр',
    statApiCalls: 'API чакырышлары',
    statTokens: 'Керү/чыгу токеннары',
    statCost: 'Бәя төшем',
    loadingUsage: 'Куллану йөкләнә...',
    retry: 'Кабатлау',
    dailyTokens: 'Көнлек токеннар',
    input: 'Керү',
    output: 'Чыгу',
    noDailyActivity: 'Көнлек активлык юк.',
    topModels: 'Иң күп кулланган модельләр',
    noModelUsage: 'Модельләр әле кулланмаган.',
    topSkills: 'Иң күп кулланган күнекмәләр',
    noSkillActivity: 'Күнекмәләр әле кулланмаган.',
    logFile: 'Лог файлы',
    logLevel: 'Дәрәҗә',
    logSearchPlaceholder: 'Log çizgilerini süz...',
    maintenance: {
      runOps: 'Diagnostika',
      doctor: 'Diagnostika çaldyr',
      doctorDesc: 'Gurnamany, konfigurasiýany we ýetkeziji köplerini barla',
      securityAudit: 'Howpsuzlyk barlagy',
      securityAuditDesc: 'Konfigurasiýany we hünärleri howply sazlamalara görä skanla',
      backup: 'Ätiýaçlyk nusga döret',
      backupDesc: 'Konfigurasiýany, ýatgylary, hünärleri we seanslary zipläňdür',
      debugShare: 'Näsazlyk maglumatyny paýlaş',
      debugShareDesc:
        'Redaksiýalanan hasabat we loglary ýükle, paýlaşylýan baglanyşyklar al (6 sagatdan soň awtomatik ýok edilýär)',
      debugShareRunning: 'Näsazlyk hasabady ýüklenýär...',
      debugShareLinks: 'Paýlaşyk baglanyşyklar',
      debugShareFailed: 'Näsazlyk maglumatyny paýlaşmak üstünlikli bolmady',
      copyLink: 'Baglanyşygy göçür',
      linkCopied: 'Baglanyşyk göçürildi',
      curator: 'Hünär gözegçisi',
      curatorDesc: 'Agent tarapyndan döredilen köne hünärleri arhiwleýän fon barlagy',
      curatorPaused: 'Besikde',
      curatorActive: 'Işjeň',
      curatorDisabled: 'Aýrylan',
      curatorNeverRan: 'Һәрвакыт та эшләмгән',
      pause: 'Тәүш',
      resume: 'Дәргәү',
      runNow: 'Хәзер җиштерү',
      memoryData: 'Хәтер мәгълуматы',
      memoryDataDesc: 'Үзгә күрә хәтер файллары һәр сеансга өстәлә',
      builtinMemory: 'Үзгә күрә',
      memoryFile: 'Агент хәтере (MEMORY.md)',
      userFile: 'Кулланучы профиле (USER.md)',
      empty: 'Буш',
      resetMemory: 'Хәтерне чишар',
      resetUser: 'Профильне чишар',
      resetAll: 'Икесен дә чишар',
      resetFailed: 'Хәтерне чишар уңайсыз булды',
      running: 'Эшләп тора...',
      viewLog: 'Гамәл журналы',
      curatorLastRun: when => `Соңгы ишләтү ${when}`,
      memoryProvider: name => `Фаол провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} ни өчәрерсеңез? Бул кайтарылмас.`,
      resetDone: files => `${files} өчirildi.`,
      actionStarted: name => `${name} startet — følger log...`,
      actionFailed: name => `${name} kunne ikke starte`
    },
    startInBranch: branch => `Яңа сөйләшү ${branch} да`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Фаол сессиялар ${count}`,
    days: count => `${count}к`,
    actualCost: cost => `фактический ${cost}`,
    noUsage: period => `Соңгы ${period} көндә колдану юк.`,
    actions: count => `${count} handlinger`
  },
  messaging: {
    search: 'Хәбәрләүләр эдләнә...',
    loading: 'Хәбәрләү платформалары йөкләнә...',
    loadFailed: 'Хәбәрләү платформаларын йөкләү уңайсыз булды',
    states: {
      connected: 'Үзләште',
      connecting: 'Qoşulyawda',
      disabled: 'Öçürilen',
      fatal: 'Ýalňyşlyk',
      gateway_stopped: 'Habar bermek ş-geýlegi togtaldy',
      not_configured: 'Gurluş talap edilýär',
      pending_restart: 'Gaýtadan başlatmak zerur',
      retrying: 'Gaýtalanýar',
      startup_failed: 'Başlatmak başartmady'
    },
    unknown: 'Näbelli',
    hintPendingRestart: 'Bu üýtgeşikligi goý bermek üçin ş-geýlegi status panelinden gaýtadan başladyň.',
    hintGatewayStopped: 'Birikmek üçin ş-geýlegi status panelinden başladyň.',
    credentialsSet: 'Giriş maglumatlary goýlandy',
    needsSetup: 'Gurluş talap edilýär',
    gatewayStopped: 'Habar bermek ş-geýlegi togtaldy',
    getCredentials: 'Giriş maglumatlaryny alyň',
    openSetupGuide: 'Gurluş gollanmasyny açyň',
    required: 'Zerur',
    recommended: 'Maslahat berilýär',
    noTokenNeeded: 'Bu platformada token zerur däl. Ýokardaky gurluş gollanmasyny ulanyň, soňra ony aşakda işjeň ediň.',
    enabled: 'Işjeň',
    disabled: 'Җүшкән',
    unsavedChanges: 'Сакланмаган үзгәрүләр',
    saving: 'Сакланып бар...',
    saveChanges: 'Үзгәрүләрне саклау',
    saved: 'Сакланды',
    replaceValue: 'Акыргызның мәҗбурын алмаштыру',
    openDocs: 'Документларны ачу',
    restartToApply: 'Бу үзгәрүлү шлюз яңадан эшләгәннән соң көчәп эшләячәк.',
    restartToReconnect: 'Яңы керү мәҗбурләре шлюз яңадан эшләгәннән соң көчәп эшләячәк.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токены',
        help: '@BotFather белән бот тудырыгыз, аннан соң бирелгән токенны куегыз.',
        placeholder: 'Telegram бот токенын куегыз'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Рөхсәт ителгән Telegram кулланучы ID лары',
        help: 'Рекомендация. @userinfobotтан алынган саннарга бүлген ID лар. Бугез тешүегез тегез, һәр кешегез ботка шәхси хәбәр йөртә ала ала.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Telegram блокланган түлдәрдә гына кирәк.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токены',
        help: 'Discord Developer Portalда үзгәрмә тудырыгыз, бот өстәгез, аннан соң аның токенын куегыз.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Рөхсәт ителгән Discord кулланучы ID лары',
        help: 'Рекомендация. Диңдәшнәп бүлген Discord кулланучы ID лары.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Җавап стиле',
        help: 'беренче, барлык яки өч.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Барлык Discord кулланучыларына рәхсәт',
        help: 'Только разработка. Эшләнгәндә, рәхсәтләр тізлегенә кирмәгән һәр кеше ботка җибәрләй ала.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Баш канал ID',
        help: 'Бот алдан тапшырылган хәбәрләрне (cron чыгаруы, искәртүләр) жиберә торган канал.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Баш канал исеме',
        help: 'Баш каналның логларда һәм статус чыгаруында күрсәтеләчән күрү исеме.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Барлык iMessage кулланучыларына рәхсәт',
        help: 'Эшләнгәндә, BlueBubbles рәхсәтләр тізлеген төк ат үткәрә.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Барлык Mattermost кулланучыларына рәхсәт'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Баш канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Барлык QQ кулланучыларына рәхсәт'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ баш каналы',
        help: 'Cron жеткәзү өчен куелган канал яки түркем.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ баш каналы исеме'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токены',
        help: 'Slack приложениеңне урнаштырганнан соң OAuth & Permissions бүлегеннән бот токенын алыгъ.',
        placeholder: 'Slack бот токенын куегыз'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack приложение токены',
        help: 'Socket Mode өчен программа токены',
        placeholder: 'Slack программа токенын кертегез'
      },
      SIGNAL_ACCOUNT: {
        help: 'signal-cli күпермәсе белән теркәлгән номер.',
        label: 'Телефон номеры'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Рөшмәтелгән Signal кунуллары',
        help: 'Кушәмчала. Аерымлаштырылган Signal идентификаторлары, үрнәк аша.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp күпермәсен активлау',
        help: 'Түгелдә автоматик рәвеште үзгәрә. Авыгыңны кереш, әгәр аның кирәклеген белмәсәңез.'
      },
      WHATSAPP_MODE: {
        label: 'Күпермә режимы'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Рөшмәтелгән WhatsApp кунуллары',
        help: 'Кушәмчала. Аерымлаштырылган телефон номерлары яки WhatsApp идентификаторлары.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Рәшнәтелгән Slack кулланучы ID-ләре',
        help: 'Күрәнде. Комма белән айырылган Slack кулланучы ID-ләре.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL-ы',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токены'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Рәшнәтелгән Mattermost кулланучы ID-ләре',
        help: 'Күрәнде. Комма белән айырылган Mattermost кулланучы ID-ләре.'
      },
      MATRIX_HOMESERVER: {
        label: 'Өй сервер URL-ы',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Керү токены'
      },
      MATRIX_USER_ID: {
        label: 'Бот кулланучы ID-ы',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Рәшнәтелгән Matrix кулланучы ID-ләре',
        help: 'Күрәнде. @user:server форматында комма белән айырылган кулланучы ID-ләре.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal күппер URL-ы',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Эшләп торган signal-cli REST күпперенең URL-ы.'
      }
    },
    advanced: count => `Күптәр (${count})`,
    clearField: key => `${key} ни тазалау`,
    enableAria: name => `${name} ни ияче итү`,
    disableAria: name => `${name} ни иячесез итү`,
    platformEnabled: name => `${name} aktiveret`,
    platformDisabled: name => `${name} deaktiveret`,
    setupSaved: name => `${name} opsætning gemt`,
    keyCleared: key => `${key} ryddet`,
    setupUpdated: name => `${name} sozlanu yangalandı.`,
    failedUpdate: name => `${name} ни яңарту иәшәт`,
    failedSave: name => `${name} ни саклау иәшәт`,
    failedClear: key => `${key} ни тазалау иәшәт`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Вебхукларны эзләү...',
    loading: 'Вебхуклар йөкләнә...',
    loadFailed: 'Вебхукларны йөкләү уңашмады',
    hint: 'Абонентлек үзгәрүләре приёмник эшләгәндә гына яңарытылачак. Өзгәрләнгән абонентлекләр киләр вакыйаларны кабул итмәячәк.',
    empty: 'Вебхук абонентлекләре әле.',
    disabledTitle: 'Вебхук приёмниги өзгәрләнгән',
    disabledBody:
      'Вебхуклар — аларның үзенең күпермә платформасы. Киләр HTTP вакыйаларын кабул итү өчен аларны монда активлагыз; чат каналлары Telegram, Discord, Slack яки башка каналга тапшырганда гына кирәк.',
    enable: 'Вебхукларны активлау',
    enabling: 'Активлау...',
    enableRow: 'Активлау',
    disableRow: 'Токтату',
    delete: 'Юк итү',
    deleting: 'Юктыру...',
    deleted: 'Вебхук юктелде',
    deleteTitle: 'Вебхукны юктар',
    deleteDescPrefix: 'Бу элегент',
    deleteDescSuffix: '. Юккарыгы кире алмас.',
    newSubscription: 'Яңы язылу',
    restarting: 'Шлюз яңыртылыш...',
    restartNeeded: 'Вебхуклар күчетелгән, ләкин приёмник онлайнга килгәнче шлюзны тагын яңыртырга кирәк.',
    restartGateway: 'Шлюзны яңырт',
    restartingGateway: 'Яңыртылыш...',
    enabledRestarting: 'Вебхуклар күчетелде; шлюз яңыртылыш...',
    all: '(һәрсү)',
    deliverOnly: 'Гына тапшыр',
    createdTitle: 'Язылу тәшкиллаштырылды',
    createdSecretHint: 'Яшырын ключны хәзер алыгыз — ул бер гына күрсәтелә.',
    webhookUrl: 'Вебхук URL-ы',
    secretOnce: 'Яшырын ключ (бер гына күрсәтелә)',
    done: 'Бүде',
    fieldName: 'Исем',
    fieldNamePlaceholder: 'Мәсәлән github-push',
    deliverOptions: {
      github_comment: 'GitHub комментарий',
      log: 'Көндәлек',
      email: 'Электрон почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'Таслыма',
    fieldDescriptionPlaceholder: 'Бу вебхук нәрсә эшләве (киятәшле)',
    fieldEvents: 'Вакытлар',
    fieldEventsPlaceholder: 'запят белән аерылган, барлык өчен буш калдырың',
    fieldSkills: 'Күнлекләр',
    fieldSkillsPlaceholder: 'запят белән аерылган күнлекләр исемләре (киятәшле)',
    fieldDeliver: 'Тапшырырга',
    fieldDeliverOnly: 'Үзгәрмене гына тапшырырга',
    fieldPrompt: 'Күрсәтмә',
    fieldPromptPlaceholder: 'Агентка күрсәтмәләр (киятәшле)',
    nameRequired: 'Имә талап',
    create: 'Төзү',
    creating: 'Төзү...',
    created: 'Төзелде',
    copy: 'Күчәйтү',
    subscriptions: (count: number) => `Подписки (${count})`,
    enabled: (name: string) => `Включено: "${name}"`,
    disabled: (name: string) => `Выключено: "${name}"`,
    deleteFailed: (name: string) => `Ошибка удаления "${name}"`,
    toggleFailed: (name: string) => `Ошибка обновления "${name}"`,
    restartFailed: (detail: string) => `Перезапуск шлюза не удался${detail}`,
    createFailed: (detail: string) => `Ошибка создания: ${detail}`
  },
  profiles: {
    close: 'Профильләрне ябык',
    nameHint: 'Кеше хәрифләре, цифралар, дефислар һәм асты сызыклар. Хәриф яки цифра белән башланырга тиеш.',
    title: 'Профильләр',
    search: 'Профильләрне эзләү...',
    loading: 'Профильләр йөкләнә...',
    newProfile: 'Яңа профиль',
    allProfiles: 'Барлык профильләр',
    showAllProfiles: 'Барлык профильләрне күрсәт',
    manageProfiles: 'Профильләрне идарә итү…',
    color: 'Төс…',
    autoColor: 'Автоматик',
    noProfiles: 'Профильләр әле юк.',
    selectPrompt: 'Детальләрен күрү өчен профильне сайлаң.',
    refresh: 'Профильләрне яңарту',
    refreshing: 'Профильләр яңартыла',
    default: 'әүвалгы',
    env: 'әүрәнчә',
    defaultBadge: 'Әүвалгы',
    rename: 'Яңа исем бирү',
    renameMenu: 'Атаманы үзгәртү…',
    editSoul: 'SOUL.md… өзгәртү',
    copySetup: 'Көшүмә копияләш',
    copying: 'Копиялау...',
    modelLabel: 'Модел',
    skillsLabel: 'Күнекмәләр',
    notSet: 'Билгәнмәгән',
    soulDesc: 'Бу профилгә кертелгән система сөнәми һәм әһәят күрсәтмәләре.',
    soulOptional: 'Ихтимарий',
    soulPlaceholderCloned: 'Копияланды',
    soulPlaceholderEmpty: 'Буш',
    unsavedChanges: 'Сакланмаган үзгәрешләр',
    loadingSoul: 'SOUL.md йөкләнә...',
    emptySoul: 'SOUL.md буш — әһәятне язышны башлагыз...',
    saving: 'Саклау...',
    saveSoul: 'SOUL.md-ны саклау',
    deleteTitle: 'Профильне юйыргамы?',
    deleteDescPrefix: 'Бу',
    deleteDescMid: 'өзгәртә һәм аның',
    deleteDescSuffix: 'директориясен юып ташлар. Буны кирекә кайтарып булмак.',
    deleting: 'Өзгәртү...',
    createDesc: 'Профильләр — аерым OpenAmer өлкәләре: конфигурация, күнлекләр һәм SOUL.md аерым укылалар.',
    nameLabel: 'Исем',
    cloneFrom: 'Клонлаштыр',
    cloneFromNone: 'Юк (буш)',
    cloneFromDesc: 'Сайланган чыгару профиленнән конфигурацияне, күнлекләрне һәм SOUL.md файлын копиялай.',
    cloneFromDefault: 'Әйләмә профиленән клонлаштыр',
    cloneFromDefaultDesc: 'Әйләмә профилеңдән конфигурацияне, күнлекләрне һәм SOUL.md файлын копиялаң.',
    nameRequired: 'Ишем мәҗбур.',
    creating: 'Төзү...',
    createAction: 'Профиль төзү',
    renameTitle: 'Профильне яңардыру',
    renameDescPrefix: 'Яңардыру профиль каталогын да һәртә обертка скриптларын да яңарта',
    renameDescSuffix: '.',
    newNameLabel: 'Яңа исем',
    renaming: 'Яңардыру...',
    created: 'Профиль төзелде',
    renamed: 'Профиль яңардырылды',
    deleted: 'Профиль юк ителде',
    setupCopied: 'Җөйләү командасы копияланды',
    soulSaved: 'SOUL.md сакланды',
    failedLoad: 'Профильләрне йөкләү уңышсыз',
    failedDelete: 'Профильне өчүрү уңышсыз',
    failedCopy: 'Урнаштыру командасын күчәйтү уңышсыз',
    failedLoadSoul: 'SOUL.md-ны йөкләү уңышсыз',
    failedSaveSoul: 'SOUL.md-ны саклау уңышсыз',
    failedCreate: 'Профиль төзү уңышсыз',
    failedRename: 'Профильне яңга исемләү уңышсыз',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Переключиться на ${name}`,
    actionsFor: name => `Действия для ${name}`,
    colorFor: name => `Цвет для ${name}`,
    setColor: color => `Установить цвет ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Системный промпт / личность для этого профиля.
Оставьте пустым, чтобы использовать настройки ${mode} по умолчанию.`,
    invalidName: hint => `Недопустимое имя. ${hint}`
  },
  cron: {
    close: 'Кронды ябу',
    title: 'График эшләр',
    search: 'Крон эшләрен эзләү...',
    loading: 'Крон эшләре йөкләнә...',
    states: {
      enabled: 'Икемләнгән',
      scheduled: 'Куелган',
      running: 'Эшләүдә',
      paused: 'Туктатылган',
      disabled: 'Өчүрләнгән',
      error: 'Хата',
      completed: 'Тәмәмләнгән'
    },
    deliveryLabels: {
      local: 'Бу рабочий стол',
      email: 'Электрон почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Якшәмбе',
      '1': 'Дүйнеш',
      '2': 'Җомби',
      '3': 'Чәршам',
      '4': 'Пәмби',
      '5': 'Алда',
      '6': 'Шәм',
      '7': 'Якшәм'
    },
    topOfHour: 'Һәр сәгать башында',
    newCron: 'Яңы cron',
    emptyDescNew:
      'Cron тәшребе бүенчә эшләчәк җәрләүне планлаштырың. OpenAmer аны җәйгә күрсәтелгән урынга тапшырачак.',
    emptyDescSearch: 'Күрәзгәрле нәрсә белән эзләүне试.',
    emptyTitleNew: 'Әлегә планлаштырылган мәҗбурләр юк',
    emptyTitleSearch: 'Тапкылар юк',
    last: 'Соңгы:',
    next: 'Киләчәк:',
    noRuns: 'Тагын җәйләр юк',
    manage: 'Идарә итү',
    showRuns: 'Җәйләрне күрсәтү',
    hideRuns: 'Җәйләрне яшыру',
    runHistory: 'Җәйләр тарихы',
    actionsTitle: 'Cron мәҗбурләре гамәлдәрлеге',
    resume: 'Cron-ны дәват итү',
    pause: 'Cron-ны туктату',
    resumeTitle: 'Дәват итү',
    pauseTitle: 'Туктату',
    triggerNow: 'Хәзер икенке кушыру',
    edit: 'Cron-ны үзгәртү',
    deleteTitle: 'Cron тапшырмасы юк итәргәнме?',
    deleteDescPrefix: 'Бу тот мөҗбер алып ташлачак',
    deleteDescSuffix: '. Ул тик күрсән гурьяның туктатылачак.',
    deleting: 'Юк итү...',
    resumed: 'Cron дәват ителде',
    paused: 'Cron туктатылды',
    triggered: 'Cron икенке кушырылды',
    deleted: 'Cron юк ителде',
    created: 'Cron булдырылды',
    updated: 'Cron үзгәртелде',
    failedLoad: 'Cron тапшырмаларын ача алмадың',
    failedUpdate: 'Cron тапшырмасын үзгәртеп булдырып алмадың',
    failedTrigger: 'Cron тапшырмасын икенке кушырып булдырып алмадың',
    failedDelete: 'Cron тапшырмасын юк итеп булдырып алмадың',
    failedSave: 'Cron мәҗбурәтен саклау мөмкин булмады',
    editTitle: 'Cron мәҗбурәтен үзгәртү',
    createTitle: 'Яңа cron мәҗбурәте',
    editDesc: 'Сәгаф, сөн сәгафне яки тапшыру максатын яңартыгыз. Үзгәрешләр киләсең табышда куебылачак.',
    createDesc:
      'Сөн сәгафне автоматик тапшыруны үрнәккә куегыз. Cron синтаксисын яки «һәр 15 минут» кебек фразаны куегыз.',
    nameLabel: 'Исем',
    namePlaceholder: 'Иртән тапшырымы',
    promptLabel: 'Сөн сәгаф',
    promptPlaceholder: 'Миңа укылмаган Slack тарипларыны кыскалап, иң яхшы 5... үзен email аша жибәрегез',
    frequencyLabel: 'Еш күлелешле',
    deliverLabel: 'Түзгә тапшырыгыз',
    deliverNeedsHomeChannel: 'Алдыннан өй каналын урнатыгыз',
    modelLabel: 'Модель',
    modelDefault: 'Күндәлек (глобаль модель)',
    customScheduleLabel: 'Өзгә салынган сәгаф',
    customPlaceholder: '0 9 * * * яки эш көннәрендә сәгагыз 9да',
    customHint: 'Cron үрнәге яки «һәр сәгат» кебек фразалар.',
    optional: 'Мөмкин түлә',
    promptRequired: 'Сөн сәгаф талап.',
    promptScheduleRequired: 'Сөн сәгаф һәм сәгаф талап.',
    scheduleRequired: 'График күрсәтү мәҗбур.',
    scriptOnlyEditHint: 'Код гына, AI соңгыз киргән. Тапшырма идентификаторы:',
    saveChanges: 'Үзгәрүләрне сакла',
    createAction: 'cron төз',
    tabs: {
      jobs: 'Тапшырмалар',
      blueprints: 'Сценарийлар'
    },
    blueprints: {
      tab: 'Сценарийлар',
      startFrom: 'Башлау:',
      custom: 'Үзгә төз',
      subtitle: 'Тәйяр автоматлаштырулар',
      dialogDesc: 'Детальләрне тутырып, график билгелә.',
      scheduleIt: 'График билгелә',
      scheduling: 'График билгеләнә...',
      scheduled: 'Сценарий графикка куелды',
      loading: 'Сценарийлар йөкләнә...',
      failedLoad: 'Сценарийларны йөкләү уңшыз булды',
      emptyTitle: 'Сценарийлар юк',
      emptyDesc: 'Бу серверда автоматлаштыру сценарийлары юк.'
    },
    scheduleLabels: {
      daily: 'Көндәлек',
      weekdays: 'Эш көннәре',
      weekly: 'Айлык',
      monthly: 'Айлык',
      hourly: 'Сәгатлык',
      'every-15-minutes': 'Һәр 15 минутта',
      custom: 'Үзгәчә'
    },
    scheduleHints: {
      daily: 'Һәр көн 9:00 AM чакта',
      weekdays: 'Дүйәмчәден пәрсенчәгә кадәр һәр көн 9:00 AM',
      weekly: 'Һәр дүйәмчәдә 9:00 AM',
      monthly: 'Һәр айның беренче көнөндә 9:00 чакта',
      hourly: 'Һәр сәгатьнең башында',
      'every-15-minutes': 'Һәр 15 минутта',
      custom: 'Cron синтаксисы яки табигый тел'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Каждый день в ${time}`,
    weekdaysAt: time => `Будни в ${time}`,
    everyDayOfWeekAt: (day, time) => `Каждый ${day} в ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ежемесячно ${dayOfMonth} числа в ${time}`,
    everyHourAt: minute => `Каждый час в :${minute}`,
    actionsFor: title => `Действия для ${title}`,
    runOk: 'Ярар',
    runFailed: 'Уңышсыз'
  },
  artifacts: {
    search: 'Артефактларны табык...',
    refresh: 'Артефактларны яңартык',
    refreshing: 'Артефактлар яңартыла',
    indexing: 'Соңгы сеанс артефактлары индекслаштырыла',
    tabAll: 'Барлык',
    tabImages: 'Сурәтләр',
    tabFiles: 'Файллар',
    tabLinks: 'Сылтамалар',
    noArtifactsTitle: 'Артефактлар табылмады',
    noArtifactsDesc: 'Төзелган сурәтләр һәм файл чыгарулары сеанслар барганда монда күрсәтелә.',
    failedLoad: 'Артефактларны йөкләү уңышсыз',
    openFailed: 'Ачу уңышсыз',
    itemsImage: 'сурәтләр',
    itemsLink: 'сылтамалар',
    itemsFile: 'файллар',
    itemsGeneric: 'элементлар',
    zero: '0',
    colTitleLink: 'Сылтама таҗырыбы',
    colTitleFile: 'Исем',
    colTitleDefault: 'Таҗыр / исем',
    colLocationLink: 'URL',
    colLocationFile: 'Юл',
    colLocationDefault: 'Урын',
    colSession: 'Сессия',
    kindImage: 'Рәсем',
    kindFile: 'Файл',
    kindLink: 'Сылтама',
    chat: 'Чат',
    copyUrl: 'URL күчермәләү',
    copyPath: 'Юл күчермәләү',
    rangeOf: (start, end, total) => `${start}-${end} из ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} бетене ${page} кирү`
  },
  sidebar: {
    nav: {
      'new-session': 'Яңа сессия',
      skills: 'Мөмкинлекләр',
      messaging: 'Хәбәрләшү',
      artifacts: 'Артефактлар'
    },
    searchAria: 'Сессияләрне эзләү',
    searchPlaceholder: 'Сессияләрне эзләү…',
    clearSearch: 'Эзләүне чишыру',
    results: 'Нәтиҗәләр',
    pinned: 'Төрәкләнгән',
    sessions: 'Сессияләр',
    cronJobs: 'Крон вакытлары',
    groupAriaGrouped: 'Сессияләрне бер юлда күрсәтү',
    groupAriaUngrouped: 'Эш урыны буенча сессияләрне төркемләү',
    showProjects: 'Проектларны күрсәтү',
    showSessions: 'Сессияләрне күрсәтү',
    groupTitleGrouped: 'Сессияләрне төркемләүдән алып тарату',
    groupTitleUngrouped: 'Эш урыны буенча төркемләү',
    allPinned: 'Монда барлык әйләр билгәндә. Чатны соңгыларда күрсәтү өчен билгәндән алыгыз.',
    shiftClickHint: 'Билгәнү өчен чатны Shift + төсмәдә басыгыз',
    noWorkspace: 'Эш урыны юк',
    noProject: 'Проект юк',
    projectEmpty: 'Сессияләр юк әле',
    noSessions: 'Сессияләр юк әле',
    projects: {
      sectionLabel: 'Проектлар',
      newButton: 'Яңа проект',
      createTitle: 'Яңа проект',
      createDesc: 'Эш урынына исем бирегез һәм бер яки берничә папка өстәгез.',
      renameTitle: 'Проектның исемен үзгәртү',
      addFolderTitle: 'Папка өстәү',
      namePlaceholder: 'мәс. Skunkworks',
      foldersLabel: 'Папкалар',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Бу проект нәрсә турында? (`IDEA.md` файлына сакланды)',
      ideaGenerate: 'Идея тудыру',
      ideaGenerating: 'Тудырыла…',
      ideaShuffle: 'Калыпларны аралаштыру',
      noFolders: 'Әле папкалар өстәлмәгән.',
      addFolder: 'Папка өстәү',
      primaryBadge: 'төп',
      removeFolder: 'Алып ташлау',
      create: 'Тудыру',
      menu: 'Проект гамәлдәрлеге',
      menuRename: 'Яңа исем бирү',
      menuAppearance: 'Күренеш',
      noColor: 'Төс юк',
      menuAddFolder: 'Папка өстәү',
      menuSetActive: 'Актив итеп билгән',
      menuDelete: 'Өчүрү',
      reveal: 'Папкада күрсәтү',
      copyPath: 'Юлны копияләү',
      removeFromSidebar: 'Ярын панельдән яшерү',
      createFailed: 'Проект тудырып бумады',
      staleBackend:
        'OpenAmer backend-e täşeñçä döretmek üçin ýeniläň — hüneň backend-i bu desktop programmasyndan köne (Sağlaýlar → Ýenilemeler → Backend).',
      deleteConfirm: 'Bu OpenAmer-de ýatlanan taslamany aýyrar. Faýllar, git repo-lar we iş agajlary üýtgemdirilmez.',
      startWork: 'Täze iş agajy',
      newWorktreeTitle: 'Täze iş agajy',
      newWorktreeDesc: 'Bu iş agajy üçin şahganyň adyny giriziň.',
      branchPlaceholder: 'mysyz: my-feature',
      baseBranchPlaceholder: 'Şahgalary gözle…',
      baseBranchNone: 'Şahga tapylmady',
      startWorkFailed: 'İş agajyny döretmek bolmady',
      convertBranch: 'Şahgany öwür…',
      convertBranchTitle: 'Şahgany öwür',
      convertBranchDesc: 'Barlan şahgalary açyň ýa-da boş şaha üçin iş agajy dörediň.',
      convertBranchPlaceholder: 'Şahgalary gözle…',
      convertBranchInstead: 'Bar bolan şahgany öwür',
      branchOpenExisting: 'aç',
      branchSwitchHome: 'baş sahypa geç',
      branchCreateWorktree: 'täze iş agajy',
      branchesLoading: 'Şahgalary ýüklenýär…',
      noBranches: 'Şahga tapylmady',
      removeWorktree: 'İş agajyny aýyr',
      removeWorktreeFailed: 'Эш төрене бешәргән мөмкин түгел (үзгәрмәләр сакланмаган?)',
      removeWorktreeConfirm:
        'Аны gitтан алып таш (эш төре каталогы юк ителә; филиал кала), яки ләйны аша бүлештән җишер әмдә эш төрене дискта калдыр.',
      removeWorktreeDirty:
        'Бу эш төрендә сакланмаган үзгәрмәләр бар. Аны көчә белән бешәр (үзгәрмәләр юк ителә), яки ләйны җишер әмдә дискта сакла.',
      forceRemove: 'Көчә белән бешәр',
      back: 'Барлык проектлар',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Открыть ${label}`,
      reorder: label => `Изменить порядок ${label}`,
      toggle: label => `Переключить сессии ${label}`
    },
    loading: 'Йөкләнә…',
    loadMore: 'Тагын йөкләү',
    row: {
      pin: 'Төбәләү',
      unpin: 'Төбәләүне алу',
      copyId: 'ID көчәрмәү',
      export: 'Чыгару',
      branchFrom: 'Филиал',
      rename: 'Яңа исем бирү',
      archive: 'Архивлау',
      newWindow: 'Яңа тәрәзә',
      hideTabBar: 'Вкладка панелын җишерү',
      openInNewTab: 'Яңа вкладкада ачу',
      openInSplit: 'Бүлеп ачу',
      copyIdFailed: 'Сеанс ID-н көчәрә алмады',
      sessionActions: 'Сеанс мәҗбурләре',
      sessionRunning: 'Сессия ишәлә',
      needsInput: 'Турын кереш таләп',
      waitingForAnswer: 'Җавабыңыз күтә',
      finishedUnread: 'Тамамланды — укылмады',
      backgroundRunning: 'Үзгәндә мәшғул ишәлә',
      renamed: 'Атауы өзгәртелде',
      renameFailed: 'Атауын өзгәртеү уңшымады',
      renameTitle: 'Сессияне атау',
      renameDesc: 'Бу чатка ярыклы исем бирегез. Әйтик өчен бушны калдырыгыз.',
      untitledPlaceholder: 'Атаусыз сессия',
      ageNow: 'хәзер',
      ageDay: 'к',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `${title} өчен әйләнмәләр`,
      handoffOrigin: platform => `${platform} дан берілгән`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Бүген иртәгә',
      yesterday: 'Иртәгә',
      thisWeek: 'Осы җилегезнең иртәгәсендә',
      lastWeek: 'Үткән җилегез',
      thisMonth: 'Осы айның иртәгәсендә'
    },
    noMatch: query => `Сессии по запросу «${query}» не найдены.`,
    newSessionIn: label => `${label} да яңа сессия`,
    showMoreIn: (count, label) => `Көрсәт ${count} яна ${label} да`,
    loadCount: step => `${step} яраны юклә`
  },
  composer: {
    message: 'Хәбәр',
    placeholderStarting: 'OpenAmer икенчеләп башлана...',
    placeholderReconnecting: 'OpenAmer белән яңадан тоташу…',
    placeholderFollowUp: 'Үзгән хәбәр юрыгы',
    startVoice: 'Тавыш әңгәмәсен башлау',
    queueMessage: 'Хәбәр чиратка кую',
    steer: 'Агымдағы җәмәрне үзгәрү',
    stop: 'Туктату',
    send: 'Үтәрү',
    speaking: 'Сөйләшә',
    transcribing: 'Күчәү',
    thinking: 'Уйлану',
    muted: 'Тавышсыз',
    listening: 'Тыңлау',
    muteMic: 'Микрофонны ябу',
    unmuteMic: 'Микрофонны ачу',
    stopListening: 'Тыңлауны туктатып үтәрү',
    stopShort: 'Туктату',
    endConversation: 'Тавыш әңгәмәсен тәмамлау',
    endShort: 'Тәмамлау',
    stopDictation: 'Диктовканы туктату',
    transcribingDictation: 'Диктовка язылу',
    voiceDictation: 'Диктовка',
    speakReplies: 'Җи үрәннәрне укып чыгару',
    stopSpeakingReplies: 'Җи үрәннәрне укып чыгаруны туктату',
    lookupLoading: 'Эзләү…',
    lookupNoMatches: 'Тапклаулар юк.',
    lookupTry: 'Аҗалап кара',
    lookupOr: 'яки',
    commonCommands: 'Гадәми командалар',
    hotkeys: 'Төзгеч тәйдәр',
    helpFooter: 'Тулы панельне ача · backspace ябыра',
    commandDescs: {
      '/help': 'Командаларның + төзгеч тәйдәрнең тулы исемлеге',
      '/clear': 'Яңа сеанс башлау',
      '/resume': 'Элекке сеансны дәрәҗләү',
      '/details': 'Транскрипциянең тулылыгын идарә итү',
      '/copy': 'Үзбәлешне яки соңгы ассистент хәбәрен күчәрмәк',
      '/quit': 'OpenAmer-тан чыгу'
    },
    hotkeyDescs: {
      'composer.mention': 'Файллар, папкалар, URL-лар, Git',
      'composer.slash': 'Слэш командалары панелі',
      'composer.help': 'Бу тиз галдәү (ябыру өчен тәрҗә)',
      'composer.sendNewline': 'Җибәрү · Shift+Enter — яңы юл өчен',
      'composer.sendQueued': 'Җибәрү: киләсесе көткән тагынманы',
      'keybinds.openPanel': 'Барлык клавиатура кыска төймәләре',
      'composer.cancel': 'Поповерны ябыр · Җибәрүне туктату',
      'composer.history': 'Поповер / тарихны алмаштыру'
    },
    attachUrlTitle: 'URL җайлау',
    attachUrlDesc: 'OpenAmer бәләне ачачак һәм аны бу тагынма өчен контекст булак итеп кутачак.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Тулы URL-ны кертегез, мәс.',
    attach: 'Җайлау',
    attachmentOnly: 'Үзенча җайланма булган тагынма',
    emptyTurn: 'Буш тагынма',
    editingInComposer: 'Композерда тәҗкилнә',
    editingQueuedInComposer: 'Көткән тагынма композерда тәҗкилнә',
    queueEdit: 'Тәҗкиләү',
    queueSendNext: 'Киләсе',
    queueSend: 'Җибәрү',
    queueDelete: 'Юк итү',
    queueResume: 'Дәрҗәле өтү',
    queueResumeTip: 'Туқтату туктатты — көткән тагынмаларны җибәрүне дәрҗәле итегез',
    snippetsTitle: 'Көрсәтмә өзгәнмәләре',
    snippetsDesc: 'Таҗриба төзеүчегә куярга башлангыч көрсәтмә сайлаң.',
    dropFiles: 'Файллар куярга өршәгез',
    dropSession: 'Бу чатны сылтамалау өчен куыгыз',
    snippets: {
      codeReview: {
        label: 'Кодны тикшерү',
        description: 'Регрессиялар, чекка очраклар һәм житешмәгән тестләр буенча үзгәрешне тикшерү.',
        text: 'Зурлыклар, регрессиялар һәм житешмәгән тестләр буенча моны тикшерүгез.'
      },
      implementationPlan: {
        label: 'Үзгәреш планы',
        description: 'Кодны үзгәрткәнче ысуны аныклап бирегез, шундак та фәрк кең генә каласын.',
        text: 'Кодны үзгәрткәнче кыска үзгәреш планы тәкәл итүгез.'
      },
      explainThis: {
        label: 'Аныклап бирегез',
        description: 'Сайланган кодның ничек эшләгән аңлатыгыз һәм төп файлларга сылтамалар күрсәтегез.',
        text: 'Моның ничек эшләгән аңлатыгыз һәм төп файлларга күрсәтегез.'
      }
    },
    queueStuckTitle: 'Көткән хәбәр җиберелмәде',
    queueStuckBody:
      'Көткән әйләнмәне җибәрү дәрҗә уңышсыз калды. Ул җемлек тәрәбендә һәрдая — тагын җибәреп каратыгыз.',
    previewUnavailable: 'Җиһазны алдан карау мөмкин түгел',
    dictating: 'Диктовка',
    preparingAudio: 'Аудионы әзерләү',
    speakingResponse: 'Җауапны сөйләү',
    readingAloud: 'Күчәнә чыгару',
    themeSuggestions: 'Компьютер темалары өчен тәкъдимнәр',
    noMatchingThemes: 'Сөйләшә торган темалар юк.',
    themeTryPre: 'Тәтқыл',
    themeTryPost: '.',
    attachLabel: 'Куш',
    files: 'Файллар…',
    folder: 'Папка…',
    images: 'Рәсемнәр…',
    pasteImage: 'Рәсемнә куе',
    promptSnippets: 'Сорау киртәләре…',
    tipPre: 'Тәкъдим:',
    tipPost: 'Үзгәрмәләргә текст эчендә турында әйтү өчен',
    url: 'URL…',
    wakingProfile: profile => `${profile} уянып тора…`,
    newSessionPlaceholders: [
      'Без ни ясап булырбыз?',
      'OpenAmerгә тапшырма бер',
      'Сезнең ойларыңызда ни?',
      'Сезгә ни керек аны тусыныртыр',
      'Ни белән башлайык?',
      'Хәр ни рәвеш итәсе',
      'Максат белән башла'
    ],
    followUpPlaceholders: [
      'Давам итәсе хәбәр юлла',
      'Яраны контекст кош',
      'Тапшырманы яңарту',
      'Кеше ни?',
      'Давам итәрергә телә',
      'Яраны арттыр',
      'Өзгәртәсе я давам итәрергә'
    ],
    queued: count => `${count} Навбатта`,
    queuedPaused: count => `${count} Навбатта — тотырылган`,
    attachments: count => `${count} файлы${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} алдын ала күрсәтә`,
    couldNotPreview: label => `${label} күрсәтә алмадык`,
    removeAttachment: label => `${label} ни алырга ташла`,
    promptLab: {
      title: 'Күрсәтмә лабораториясе',
      description: 'Эзләгез, тема буенча карагыз яки үз күрсәтмәләрегезне саклагыз.',
      searchPlaceholder: 'Күрсәтмәләр табу',
      saved: 'Сакланган күрсәтмәләр',
      savedEmpty: 'Әлегә сакланган күрсәтмәләр юк',
      topicsTitle: 'Темалар',
      showLess: 'Кимрәк күрсәтү',
      showMore: 'Күбрәк күрсәтү',
      filterAll: 'Барысы',
      filterCore: 'OpenAmer',
      filterOwn: 'Минем',
      empty: 'Туры килгән күрсәтмә юк',
      emptyHint: 'Башка тема сайлагыз яки эзләүне чистартыгыз.',
      newPrompt: 'Яңа күрсәтмә',
      newPromptTitle: 'Исем',
      newPromptBody: '[урын тутыргычлар] белән күрсәтмә тексты',
      savePrompt: 'Күрсәтмәне саклау',
      cancelPrompt: 'Баш тарту',
      bookmark: 'Күрсәтмәне билгеләп кую',
      unsavePrompt: 'Билгеләүне бетерү',
      removePrompt: 'Күрсәтмәне бетерү',
      suggestedByCore: 'OpenAmer тәкъдим иткән',
      createdByYou: 'Сез ясаган',
      insertHint: 'күрсәтмәгә басу аны хәбәр язу кырына кертә',
      topics: {
        analyze: 'Анализлау',
        ask: 'Сора',
        assist: 'Яры',
        followUp: 'Дәүләш',
        code: 'Код',
        create: 'Төз',
        edit: 'Үзгәрт',
        learn: 'Өйрән',
        optimize: 'Оптимальләштыр',
        personalize: 'Шәхсиләш',
        prepare: 'Әзерлә',
        troubleshoot: 'Мәселәлә'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] өчен AI ярылыгында анализны кул белән анализ белән чагыштыр: көчләр, күрмәгән яклар, һәр очрак өчен кайсы ыкны күршек.',
          title: 'AI-ны кул белән анализ белән чагыштыр'
        },
        'compare-options': {
          body: '[project] өчен [Option A] һәм [Option B] вариантларының уң ягын һәм натиҗәләрен бер түрле критерийлар буенча тизлек, анчара берне сәбәбе белән тәкәм.',
          title: 'A һәм B вариантларын салмакла'
        },
        'compare-history': {
          body: '[projects or approaches] ничек [time range] дәүре арасында эшләгәнлеген чагыштыр һәм әле дә көндәлекле сабакларны чыгар.',
          title: 'Үткән нәтиҗәләрне чагыштыр'
        },
        'summarize-differences': {
          body: '[use case] өчен [tool 1] һәм [tool 2] арасындагы төп аңмакларны таблицада күрсәт: мөмкинлек, чыгым, көрәнәшлек, куркыныч.',
          title: 'Коралларның аңмакларын кыскача'
        },
        'root-cause': {
          body: '[symptom] анализла, тамыр сәбәпне ян нәтиҗәдән аерып. Һәр гипотеза өчен аны юк иткән тикшерүне ата.',
          title: 'Сәбәпне симптомдан аерып'
        },
        'measure-claim': {
          body: 'Мән га [claim]. Аны дәлил итәчәк яки юк итәчәк төгрәк үлчәүне билгелә, анчара үлчә һәм санны хәбәр ит.',
          title: 'Гаепне үлчәүгә әйләндер'
        },
        'clarify-scope': {
          body: '[task] гамәлгә ашырганчы, дизайнны иң күп үзгәртәчәк биш күнәрне сора.',
          title: 'Төзү алдында ачыкла'
        },
        'challenge-assumptions': {
          body: 'Бу кеше [area] турында ничек уйлашалар дип исемләрне күрсәт. Кайлары дәлилләнгән, кайлары тапшырм икән билгеңне билдәр.',
          title: 'Яшерелгән уйлашларны ач'
        },
        'whats-missing': {
          body: '[goal] дип әле бүген дип әйтү өчен нәрсә ким? Дәлил, тест, документация һәм хатаны эшләү өчен кимләрне айрым-айрым ата.',
          title: 'Әле нәрсә ким'
        },
        'decision-record': {
          body: '[decision] өчен кыска карар язма: контекст, каралган вариантлар, сайланган карар, нәтиҗәләр һәм аны ничек ашырга була.',
          title: 'Карар язма'
        },
        'second-opinion': {
          body: '[plan or code] өчен скептик бәгеләүче булып эшлә. Ул иң беренче кайда сынмак, һәм аңа каршы иң арзан саклагыч нәрсә?',
          title: 'Икенче фикер алы'
        },
        'plan-my-day': {
          body: 'Бу проекттагы ачык эшләрне тәьсир буенча тәртипкә сал, бүген мин эшләргә тик өч нәрсәне һәр берсенә сәбәбе белән сайла.',
          title: 'Минем көнемне планлаштыр'
        },
        'summarize-thread': {
          body: 'Бу сөйләшүне кыскалаштыр: кабул ителгән карарлар, ачык сораулар һәм киләсебә нәрсә булачак. 150 сүз астында кал.',
          title: 'Бу тармакны кыскалаштыр'
        },
        'draft-reply': {
          body: '[message] га минем тавышымда җаваб төзе: кыска, фактик, артык сүзсyz. Алардан минем әле бер нәрсәгә кирәк икән ата.',
          title: 'Җаваб төзе'
        },
        checklist: {
          body: '[goal] ны тәртипле бәлге кәрткә әйләндер, һәр пунктка тикшерү адымы өстә, шундак дәлилсyz бүген дип билгең бәр нәрсә дә әйтелмәс.',
          title: 'Буны бәлге кәрткә әйләндер'
        },
        'meeting-notes': {
          body: 'Бу язмаларны җавап өчен гамбургыларга әйләндер, һәрберсенә үз иясе һәм киләсе адым белән, аннаң соң әле каралмаган нәрсәләрне исемлә.',
          title: 'Язмаларны җәмәргә әйләндер'
        },
        'resume-work': {
          body: 'Бу проектның хәзерге хәлфен укы, кайта туктаган урыныбызны, дәлилләнгән нәрсәләрне һәм бер гына киләсе адымны тәгьте әйт.',
          title: 'Туктаган урыннан дәм алы'
        },
        'find-open-todos': {
          body: 'Бу проектта TODO, FIXME һәм ярым тәмәмләнгән код юлларын табы, аларны ялгыз калдырылса тәкшерергә булган куркыныч буенча тәртипкә сал.',
          title: 'Ачык калган уртакларны тап'
        },
        'recap-session': {
          body: '[topic] буенча үткән сеансны кыскача искәр: дискта ничек үзгәрде, нәрсә гына әйтелде, һәм нәрсә әле дәлил тапкыр.',
          title: 'Үткән сеансны кыскача искәр'
        },
        'catch-up-changes': {
          body: '[date or commit] дан соң бу репозиторийдә ничек үзгәргәнне күрсәт, үзгәрүләрне эшләү үзгәрүләреннән, рефакторинг һәм форматлаштырудан аерып.',
          title: 'Үзгәрешләр белән таныш булыгыз'
        },
        'restore-context': {
          body: '[task] өчен контекстымны репозиторийдан һәм язмалардан яңадан торгыз: ул нәрсә эшли, ничек сынала һәм гадәттә кайда ватыла.',
          title: 'Контекстны восстановить'
        },
        'code-review': {
          body: 'Регрессияләр, йогалылган чикки кеселекләр һәм җитмәгән тестлар өчен агымдагы үзгәрешләрне карагыз. Нәтиҗәләрне файлы һәм сәтере белән, җереслегенә карап тапшырыгыз.',
          title: 'Кодны карау'
        },
        'implementation-plan': {
          body: 'Код белән эшләүдән алдан кыска әDetermination план языгыз: файллар, үзгәрешләр тәртибе, тотуклар һәм һәр адымның ничек тикшерелеше.',
          title: 'Эшкә Tau план'
        },
        'explain-this': {
          body: 'Бу ничек эшли икән иясләтегез һәм төп файлларга күрсәтегез: кереш ноктасы, даталар агымы һәм күренмәгән өлкәләр.',
          title: 'Бу кодны иясләтегез'
        },
        'write-tests': {
          body: 'Бу үзгәреш өчен җитмәгән тестларны языгыз, шул исәптән төзелешкә кадәр эшләмәгән тестны да. Аларны запускигез һәм нәтиҗәне күрсәтегез.',
          title: 'Җитмәгән тестларны языгыз'
        },
        'find-bug': {
          body: '[symptom] ни өчен чыга икән табыгыз. Бервакытта бер гипотеза төзегез, аны үлчәүләр белән испатлагыз яки инкар итегез, ә аннан соң гына кодны үзгәретегез.',
          title: 'Хатаны табыгыз'
        },
        'tighten-diff': {
          body: 'Бу үзгәрешне проблеманы çözүче иң кечкенә diff-ка чыгарыгыз. Нәрсәләрне ни өчен алып ташлауыгызны перечислигез.',
          title: 'Diff-ны кечкенә саклагыз'
        },
        'scaffold-feature': {
          body: '[feature] өчен структура төзегез: дата моделе, кереш ноктасы, тестлар һәм документация. Төзелгән һәр файлның исемен күрсәтегез.',
          title: 'Функция структурасын төзегез'
        },
        'write-readme': {
          body: 'Бу проект өчен README языгыз: ул нәрсә эшли, аны ничек запускить, ничек эшли икән тикшерергә һәм белелгән чикләуләр.',
          title: 'README языгыз'
        },
        'api-endpoint': {
          body: '[resource] өчен endpoint өсез: маршрут, валидация, хаталар һәм һәр случайга тест. Барлык Existing паттерннарны кулланыгыз.',
          title: 'Endpoint өсез'
        },
        'ui-component': {
          body: 'Барлык примитивләр белән [component] төзегез: йөкләү, boş, хата һәм тулы күренешләр, шулай ук клавиатура белән доступ.',
          title: 'UI компонентын төзегез'
        },
        'sample-data': {
          body: '[entity] өчен чынбарлыкка туры килгән үрнәк мәгълүмат булдыр: интерфейс исән калырга тиешле кырый очракларны күрсәтүче 20 юл.',
          title: 'Нમуна даталар ясагыз'
        },
        'rename-across': {
          body: '[old name] исемен [new name] дип үзгәрт: аны тест, документация, конфигурация һәм башка һәр урында да куллан. Үзгәртүгә алдында исемнәр исемлеген күрсәт.',
          title: 'Бүтә код базасында исемен үзгәрт'
        },
        'extract-function': {
          body: '[block] блогын атамалы функциягә аерып, тест белән. Хәлкәрне үзгәртмә, исемнең ничек дөрес икәнен әйт.',
          title: 'Функция аерып чыгар'
        },
        'migrate-api': {
          body: '[call site] урынын [new API] күчәр. Һәр хәлкәр аермасын исемләп, һәрберсен тест белән капла.',
          title: 'Яңа API күчәр'
        },
        'update-deps': {
          body: '[dependency] бәйләнмәсен иң яңа уйнашган версиягә яңарт, тикшерүләрне үткәр, нәрсә бозылганны һәм аны төзәгән дифф белән хәбәр ит.',
          title: 'Бәйләнмәләрне яңарту'
        },
        'format-pass': {
          body: '[path] урынына форматлаучыны аерым коммитта үткәр, чынки киләсек үзгәртү укылырлык булсын. Диффның форматлау гына икәнлеген дәлил күрсәт.',
          title: 'Форматлау гына'
        },
        'tour-codebase': {
          body: 'Бу код базасын укып танышу: аның күп өлешен аңлатаган биш файл, дөрес тәртиптә, һәрберсе турында бер сөйләм.',
          title: 'Код базасын күзгә күт'
        },
        'teach-concept': {
          body: '[related thing] турында минем белгәннән башлап [concept] өйрет: бер үрнәк һәм бер тәш.',
          title: 'Төшен өйрет'
        },
        'trace-dataflow': {
          body: '[value]ның системага керү урынынан сакланып күрсәтелгән урынына кадәр юлын күзгә күт. Һәр адымны файл һәм функция буенча ата.',
          title: 'Мәлумат агымын күзгә күт'
        },
        'quiz-me': {
          body: '[topic] буенча миңә сорау: кыюлана торган биш сорау, аннан соң мин уйламаганнарын аңлат.',
          title: 'Миңә сорау'
        },
        'reading-list': {
          body: '[topic] буенча кыска укыу исемлеге: беренче чыганаклар, һәрберсе өчен ничегә жавап бирә һәм ничегә жавап бирмә.',
          title: 'Укыу исемлеген төз'
        },
        'profile-hotpath': {
          body: '[path or function]ны профилировкала, иң зур өч чыгынны саны белән ата. Үлчәү кабатланганчә үзгәртү кылма.',
          title: 'Эскәрлекле юлны профилировкала'
        },
        'reduce-tokens': {
          body: '[prompt or request]ның токен чыгынын ярымга кискән, жавапны үзгәртә торган өзбәлхәннәрне юытма. Алдын һәм соң күрсәт.',
          title: 'Токен чыгынын кимдер'
        },
        'cache-plan': {
          body: '[call] өчен кэш проектировкала: ачкыч, инвалидация, вакытлау куркынычы һәм вакытлау укылу мөмкин түгел икәнлеген дәлилләгән тест.',
          title: 'Кэш өстә'
        },
        'query-tuning': {
          body: '[query] ны тизрәк итегез, планны алдан-алдан күрсәтегез. План үзгәрмәсә, әйтегез һәм туктатыгыз.',
          title: 'Сорауны көйлә'
        },
        'bundle-size': {
          body: '[bundle] ны [size] ка ничек үсешенә аңлатыгыз, тәртипне үзгәртмичә бетерегез. Күләм аермасын дәлилләгез.',
          title: 'Бандлы кыска'
        },
        'set-tone': {
          body: 'Бүгеннән башлап җавапны [tone, e.g. blunt and short] стиле белән бирегез. Кодны һәм коммитларны инглиз телендә саклагыз.',
          title: 'Тонны билгелә'
        },
        'set-format': {
          body: 'Нәтиҗәне беренче бирегез, аннары максимум өч ярдәмче юл. Алдан сүз, ахырда кыскача йомгак юк.',
          title: 'Җавап форматны билгелә'
        },
        'define-boundaries': {
          body: 'Бу проект өчен кагыйдәләр: һәрвакыт [do this], беркайчан да [do that] юк. Яңадан сораусыз кулланыгыз.',
          title: 'Do һәм do not билгелә'
        },
        'remember-context': {
          body: 'Буны озак вакытлы контекст итеп саклагыз: [fact]. Киләсе сессияләрдә сораусыз кулланыгыз.',
          title: 'Контекстны истә тот'
        },
        'explain-my-style': {
          body: 'Минем соңгы хәбәрләремне укып, эш стилемне биш пунктта тасвирлагыз, аннары аны туры китерү өчен нәрсә үзгәртергә тиешсез икәнен әйтегез.',
          title: 'Минем стилемне ук'
        },
        'release-checklist': {
          body: ' [version] өчен чыгарылыш тикшерү исемлеген языгыз: нәрсә тикшерелгән, нәрсә җибәрелгән, нәрсә хәбәр ителгән, һәм кире кайтару триггерын.',
          title: 'Чыгарылыш тикшерү исемлеге'
        },
        'migration-plan': {
          body: ' [change] өчен миграция планы языгыз: адымнар тәртибе, нәрсә ике тапкыр куркынычсыз эшли, һәм һәр этапны ничек тикшерергә.',
          title: 'Миграция планы'
        },
        'test-plan': {
          body: ' [feature] өчен тест планы языгыз: мөһим очраклар, һәрберсе өчен бер тест, һәм беренче нинди тестны языр идегез.',
          title: 'Тест планы'
        },
        'risk-register': {
          body: ' [plan] рискы исемлеген төзегез: мөмкинчелек, йогынты, һәм һәрберсенә иң арзан иртә сигнал.',
          title: 'Риск регистры'
        },
        'rollback-plan': {
          body: ' [change] өчен кире кайтару планы языгыз: төгәл адымнар, нинди мәгълүмат сакланырга тиеш, һәм кире кайтару ничек эшләгәнен ничек дәлилләргә.',
          title: 'Кире кайтару планы'
        },
        'debug-repro': {
          body: '[bug] ның иң кечкәнле күрәнәшен төзе һәм аның уңылмаганын күрсәт. Күрәнәш уңылмаганчы төзәтү юк.',
          title: 'Күрәнәш төзе'
        },
        'read-stacktrace': {
          body: 'Бу стек-трейсне укы, безгә караган иң беренче кадрны ата, һәм шул вакытта кодның кая халыдә булганын әйт.',
          title: 'Стек-трейсне укы'
        },
        'flaky-test': {
          body: '[test] күзгән икән: ул вакыт, уртаклашылган халәт яки тирәүлеккә карамы? Дәлилне тап, аннан соң сәбәбен төзәт.',
          title: 'Күзгән тестне икәрләү'
        },
        'env-diff': {
          body: '[thing] эшләгән тирәүлекне аның уңымаган тирәүлеге белән чагыштыр: версияләр, юллар, төрән үзгәрмәләре, хокуклар.',
          title: 'Тирәүлекләрне чагыштыр'
        },
        'recover-state': {
          body: 'Бу халәт бозылган: [symptom]. Нәрсәнең әле дөрәмле икән бил, аның резерв копиясен ал, аннан соң бер үзенәрле адым буенча төзәт.',
          title: 'Бозылган халәтне тергез'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Таза',
      review: 'Карау',
      close: 'Ябыу',
      openChanges: 'Үзгәрүләрне ачу',
      openFile: 'Файлны ачу',
      stage: 'Индексләү',
      unstage: 'Индекстан алу',
      stageAll: 'Барлыгын индексләү',
      viewAsTree: 'Деревә күренеш',
      viewAsList: 'Сүзәк күренеш',
      revert: 'Кайтарыу',
      revertAll: 'Барлыгын кайтарыу',
      revertConfirm:
        'Бу файлдагы үзгәрүләрне ташлап, аны коммитләнгән хәлбәргә кайтарырга мөмкин. Буны кирек итә алмас.',
      revertAllConfirm:
        'Һәр үзгәрүләрне ташлап, файлларны коммитләнгән хәлбәргә кайтарырга мөмкин. Буны кирек итә алмас.',
      staged: 'Индексләнгән',
      noChanges: 'Үзгәрүләр юк',
      notRepo: 'Git репозиториясе түгел',
      noDiff: 'Күрсәтерлек аҡым юк',
      scopeUncommitted: 'Фиксацияләнмәгән',
      scopeBranch: 'Тармак',
      title: 'Эшләү төре',
      noBranch: 'Тармак юк',
      detached: 'Аерылган',
      scopeLastTurn: 'Соңгы тарым',
      commit: 'Комит',
      commitAndPush: 'Комит һәм ыңгу',
      generateCommitMessage: 'Комит хәбәре тудыру',
      stopGenerating: 'Тудырыны туктату',
      createPr: 'PR булдыру',
      openPr: 'PR ачу',
      ghMissing: 'GitHub CLI (gh) урнаштыру һәм PR ачу өчен кереш',
      agentShip: 'OpenAmer-га PR ачырга боюр',
      agentShipPrompt:
        'Агымдагы үзгәрмәләрне тикшер, аларны ачык конвенция-комит хәбәре белән комит итеп, тармакны ыңгу һәм pull request ачу.',
      newBranch: 'Яңы тармак',
      worktrees: 'Эш төрләре',
      commitPlaceholder: 'Хәбәр (тапшыру өчен âŒ˜â†µ)',
      changed: count => `${count} үзгәртелде`,
      ahead: count => `${count} алда`,
      behind: count => `${count} артта`,
      branchOffFrom: base => `${base} дан яңа буелчак`,
      switchTo: branch => `${branch} га алыш`,
      switchFailed: branch => `${branch}-га өчәләп булмады`
    },
    agents: 'Агентлар',
    running: 'Эшләп тора',
    stop: 'Туктатырга',
    dismiss: 'Ябык',
    background: count => `${count} Фон`,
    subagents: count => `${count} Субәгент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Тапшырмалар ${done}/${total}`,
    exit: code => `чыгу ${code}`
  },
  updates: {
    stages: {
      idle: 'Әзерләнәбез…',
      prepare: 'Әзерләнәбез…',
      fetch: 'Юклеү…',
      pull: 'Үңәсе язып…',
      pydeps: 'Йәгалап…',
      update: 'OpenAmer яңартыла…',
      rebuild: 'Өстәмә кушымтасы яңадан төзелә…',
      restart: 'OpenAmer яңартылмакта…',
      done: 'Яңарту тәмәмләнде',
      manual: 'Терминалдан яңарту',
      guiSkew: 'Десктоп кулламбасын яңарту',
      error: 'Яңарту түктелде'
    },
    checking: 'Яңартулар эстелә…',
    checkFailedTitle: 'Яңартуларны тикшерү мөмкин булмады',
    tryAgain: 'Кабат киртегез',
    notAvailableTitle: 'Яңарту мөмкин түгел',
    unsupportedMessage: 'OpenAmer-ның бу версиясе кулламба эчендә үзен яңарта алмый.',
    connectionRetry: 'Төзәлмәне тикшерәгез һәм кабат киртегез.',
    latestBody: 'Сез иң яңа версияне кулланасыз.',
    latestBodyBackend: 'Тышкы сервер иң яңа версияде эшләп тора.',
    allSetTitle: 'Бар нәрсә әзер',
    availableTitle: 'Яңа яңарту бар',
    availableBody: 'OpenAmer-ның яңа версиясе ундыруга әзер.',
    availableTitleBackend: 'Тышкы сервердә яңарту бар',
    availableBodyBackend: 'Тоташтырылган OpenAmer тышкы серверының яңырары версиясе ундыруга әзер.',
    availableBodyNoChangelog: 'Яңырары версия әзер. Бу ундыру төре өчен чәтләү аңлатмалары юк.',
    updateNow: 'Хәзер яңарту',
    maybeLater: 'Бунынга соң',
    manualTitle: 'Терминалдан яңартыгыз',
    manualBody:
      'OpenAmer-ны команда юлы аркылы урнатыдыгыз, шуңа күрә яңартулар да шунда эшләнә. Аны терминалыгызга кертеп язың:',
    manualPickedUp: 'OpenAmer яңа версияне киләсе ачыганда алып итәчәк.',
    guiSkewTitle: 'Дискык кулданманы яңартыгыз',
    guiSkewBody:
      'Сервер өчине яңартылды, әмма бу дискык кулданма пакеты үзгәрмәде. OpenAmer дискык кулданмасын (AppImage / .deb / .rpm) яңартыгыз яки кайта урнатыгыз.',
    copy: 'Күчермә',
    copied: 'Көшөрелде',
    done: 'Бүделде',
    applyingBody:
      'Яңартучы үз тәрәзәсендә ишне алып, тәмәмләгәндә OpenAmer-ны автоматик рәвешдә яңадан ача. Яңарту вакытында OpenAmer-ны үзегез ачмагыз.',
    applyingBodyBackend:
      'Ерте сервер өчине яңартуны кулланып, ул кайта эшләйчәк. Ул кайтканда OpenAmer автоматик рәвешдә тоташа.',
    applyingClose: 'Бу тәрәзә яңарту барышында ябылачак, андан соң OpenAmer үзе ныңып ачылачак.',
    errorTitle: 'Яңарту тәмәмләнмәде',
    errorBody: 'Ничек түгел — һәр нәрсә калган. Хәзер тагын сынап карагыз.',
    notNow: 'Хәзер түгел',
    applyStatus: {
      preparing: 'Сервер өчине яңартыла…',
      pulling: 'Сервер өчине яңартыла…',
      restarting: 'Яңартуны йөкләү өчен сервер өчине кайта эшләнә…',
      notAvailable: 'Бу сервер өчен яңарту мөмкин түгел.',
      failed: 'Сервер өчен яңарту уңышсыз булды.',
      noReturn: 'Фонд серверы онлайнга кайтармады. Яңартыу тәмәмланмаган булсын мөмкин — сервер хостын тикшерү.'
    },
    appErrors: {
      updateLocked:
        'Яңартыу токтатылды: башка OpenAmer тәрәзе яки openamer эшләп торган терминал буш урнынны тота тор. Уны ябыгыз һәм тагына.',
      updateFailed: 'Яңартыу тәмәмланмады. Бәхетсез — бәр нәрә гәләм булмады. Хәзер тагына аласыз.'
    },
    moreChanges: count => `+ ${count} яна үзгәртеү${count === 1 ? '' : 's'} күрсәтелгән.`
  },
  install: {
    stageStates: {
      pending: 'Көзәтелә',
      running: 'Урнатылә',
      succeeded: 'Тәмәм',
      skipped: 'Үткән',
      failed: 'Уңшылмады'
    },
    oneTimeTitle: 'OpenAmer-га бер мәртәлек урнату кирәк',
    installCommand: 'Урнату командасы',
    copyCommand: 'Команданы күчәрү',
    viewDocs: 'Урнату документларын карау',
    installTo: 'Урнатылачак урын',
    retryAfterRun: 'Мен аны үрнәдем — тагына',
    setupChoiceTitle: 'OpenAmer Desktop-ны көйләү',
    setupChoiceDesc:
      'Бу кушымманы сез үрнәткән OpenAmer шлюзына тоташтырыгыз яки OpenAmer-ны бу компьютерда җирле урнатыгыз.',
    connectExistingTitle: 'Бар булган OpenAmer-га тоташу',
    connectExistingShort: 'Бар булганга тоташу',
    connectExistingDesc:
      'Ертәкәрү фонд серверыны сессия токены яки браузерда керү белән кулланыгыз. Җирле урнату башланмачак.',
    installLocalTitle: 'OpenAmer-ны җирле урнату',
    installLocalDesc: 'OpenAmer-ны юккагыз, аның Python курылгысын бул күргәндә яңадан.',
    localStartUnavailable: 'Локаль урнаштыруны башлап булмады. OpenAmer Desktop-ны яңадан куягыз һәм тагын тикшерегез.',
    remoteSetupTitle: 'Иң бар OpenAmer-га тоташ',
    remoteSetupDesc:
      'Шлюз URL-ын кертегез. OpenAmer Desktop аның токенга яки браузерда керүгә мөһтирүү кирәкме-иң ачыклаячак.',
    remoteUrlTitle: 'Шлюз URL-ы',
    remoteUrlDesc: 'OpenAmer шлюзының база URL-ын кулланыгыз, чыгында https:// булса.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюз аутентификациясе ачыклана...',
    probeError: 'Шул OpenAmer шлюзына тоташа алмады.',
    identityProvider: 'гыйзның идентификация тәшкече',
    authTitle: 'Аутентификация',
    authSignedIn: 'Браузерда керү тәмәмләнде.',
    connected: 'Тоташты',
    signIn: 'Керү',
    enterUrlFirst: 'Беренчеләк шлюз URL-ын кертегез.',
    signInIncomplete: 'Аутентификация тәмәмләнгәнче керү тәрәзәсе ябылды.',
    tokenTitle: 'Сессия токены',
    tokenDesc: 'Ерак шлюзның .env файлыннан сессия токенен кертегез.',
    pasteSessionToken: 'Сессия токенен кертегез',
    incompleteSignInTest: 'Бу OAuth-ка белгәнләнгән шлюзны сынау алдында кергез.',
    incompleteTokenTest: 'Бу шлюзны тикшерү өчен сессия токенын кертелә.',
    testConnection: 'Соединениене тикшерү',
    applyRemote: 'Үзгәртү һәм яңынан тоташу',
    backToSetup: 'Кагыйлау',
    failedTitle: 'Урнаштыру үңелмәде',
    settingUpTitle: 'OpenAmer Agent урнаштырыла',
    finishingTitle: 'Йәмәләү',
    failedDesc:
      'Урнаштыруның бер адымы үңелмәде. Windows-та бу башка OpenAmer CLI яки desktop өсәнлеге эшләгәндә килешә. Эшләп тораган OpenAmer өсәнлекләрене туктатыгыз, аннан соң кабат тарытыгыз. Тулы журнал түбәндәгә яки desktop журналында.',
    activeDesc:
      'Бу бермәртәк кешеп. OpenAmer урнаштыручы талапларны йүкләп, жиһезеңе конфигурацияли. Киләчә запускалар бу адымны тәкшермәчә.',
    fetchingManifest: 'Урнаштыручы манифесты алына...',
    error: 'Хата',
    hideOutput: 'Урнаштыручы чыгаруын яшерү',
    showOutput: 'Урнаштыручы чыгаруын күрсәтү',
    noOutput: 'Чыгару әле юк.',
    cancelling: 'Кушырмау...',
    cancelInstall: 'Урнаштыруны кушырмау',
    transcriptSaved: 'Тулы журнал сакланды:',
    copiedOutput: 'Копияләнды!',
    copyOutput: 'Чыгаруны копияләу',
    reloadRetry: 'Яңадан йөкләп, кабат тарыту',
    unsupportedDesc: platform =>
      `Автоматик илк иске кабул ${platform}-да язмас. Терминалны ачып, төмендеги команданы ишләтегез, соң программаны кайта иске кабул итәгез. Киләсе иске кабуллар бу этапны атлап китәсе.`,
    authNeedsOauth: provider => `Бу шлюзны тештергә кабат, ${provider} белән кирәгез.`,
    signInWith: provider => `${provider} белән кирәгез`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-га уланды.`,
    progress: (completed, total) => `${completed} / ${total} авырма тамамланды`,
    currentStage: stage => ` -- һазер: ${stage}`,
    lines: count => `${count} сатр${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent белән эшләшкән әйтергән',
    headerDesc: 'Чат башлау өчен модель тәркичегә үләшү. Күпчелек вариантлар бер басу белән тотала.',
    preparingInstall: 'OpenAmer урнаштырышны тәмамлай. Беренче тапкырда бу гузәртән астында.',
    starting: 'OpenAmer эшләштелә…',
    lookingUpProviders: 'Тәркичеләр эзмәле…',
    collapse: 'Кебәү',
    otherProviders: 'Үзгә тәркичеләр',
    haveApiKey: 'Миндә API ачкыч бар',
    chooseLater: 'Мин тәркиченә соңра сайлармын',
    recommended: 'Рекомендацияләнгән',
    connected: 'Үләнгән',
    featuredPitch: 'Бер язылу, 300+ фронтир модель — OpenAmer-ны эшләүнең ташлама ык',
    fireworksPitch: 'Төрки модель API — Fireworks хостындағы фронтир модельләр',
    openRouterPitch: 'Бер ачкыч, йөзләгән модель — нык ташлама',
    apiKeyOptions: {
      fireworks: {
        short: 'Төрки модель API',
        description: 'Fireworks AI хостындаган модельләргә турыдан өстөм.'
      },
      openrouter: {
        short: 'Бер ачкыч, күп модель',
        description: 'Бер ачкыч артында йөзләгән модельләр. Яңа урнаштырулар өчен яхшы ташлама.'
      },
      openai: {
        short: 'GPT төрендәге модельләр',
        description: 'OpenAI модельләргә турыдан өстөм.'
      },
      gemini: {
        short: 'Gemini моделары',
        description: 'Google Gemini моделарына турыдан киреү.'
      },
      xai: {
        short: 'Grok моделары',
        description: 'xAI Grok моделарына турыдан киреү.'
      },
      local: {
        short: 'Үз сервериндә',
        description: 'OpenAmer локаль яки OpenAI-га ярык андый ноктага (vLLM, llama.cpp, Ollama, һ.б.) юнәлтегез.'
      }
    },
    backToSignIn: 'Керешкә кайту',
    getKey: 'Ключ алу',
    replaceCurrent: 'Хәзерге мәҗбурне алмаштыру',
    pasteApiKey: 'API ключын керту',
    localApiKeyPlaceholder: 'API ключы (мәҗбур дә талаб ителсә генә)',
    couldNotSave: 'Кереш мәҗбурын саклап булмады.',
    connecting: 'Тоташу',
    update: 'Яңарту',
    flowSubtitles: {
      pkce: 'Браузерыгызда керүне ача, аннан даһи шунда дәвам итә',
      device_code: 'Браузерыгызда раслау бәгыен ача — OpenAmer автоматик тоташа',
      external: 'Терминалыгызда бер керем төркиен, аннан чатның кайтыгыз'
    },
    signInFailed: 'Кереш уңшыз булды. Тагыр киригез.',
    pickDifferentProvider: 'Икәр провайдер сайлау',
    authorizeThere: 'Анда OpenAmer-ны рәхисләгез.',
    copyAuthCode: 'Рөхсәт кодын күчәмгә языгыз һәм түбәндә куегыз.',
    pasteAuthCode: 'Рөхсәт кодын куегыз',
    reopenAuthPage: 'Рөхсәт биткәне яңадан ачыгыз',
    reopenSignInPage: 'Кереш биткәне яңадан ачыгыз',
    waitingAuthorize: 'Рөхсәт бирергә көтүдә...',
    signedIn: 'Мин кердем',
    reopenVerification: 'Тикшерү биткәне яңадан ачыгыз',
    copy: 'Күчәмгә языу',
    defaultModel: 'Үрнәч модель',
    freeTier: 'Түлә тариф',
    pro: 'Про тариф',
    free: 'Түлә',
    change: 'Үзгәртү',
    startChatting: 'Башлау',
    startingSignIn: provider => `${provider} өчен кирү башлап булды...`,
    verifyingCode: provider => `${provider} белән кодны текшереп булды...`,
    connectedProvider: provider => `${provider} уланды`,
    connectedPicking: provider => `${provider} уланды. Стандарт модель талашлы...`,
    signInWith: provider => `${provider} белән кирәгез`,
    openedBrowser: provider => `Без ${provider}-ны синең браузерыңда ачтык.`,
    autoBrowser: provider =>
      `Без ${provider}-ны синең браузерыңда ачтык. Анда OpenAmer-ны рөхсәт итәгез, сиз автоматик уланырсыз — көчәреп ясау яки ясап китәргә хәҗәт юк.`,
    externalPending: provider =>
      `${provider} өз CLI-сы аркылы кирә. Бу команданы терминалда ишләтегез, соң кайтып "Мин кирдем"-ны талап:`,
    deviceCodeOpened: provider => `Без ${provider}-ны синең браузерыңда ачтык. Анда бу кодны киритәгез:`,
    price: (input, output) => `${input} кирү / ${output} чыгу Mtok-га`,
    docs: provider => `${provider} документлар`
  },
  modelPicker: {
    title: 'Модельне алмаштыру',
    current: 'агымдағы:',
    unknown: '(белгәсез)',
    search: 'Провайдерлар һәм модельләрне фильтрләү...',
    noModels: 'Модельләр табылмады.',
    addProvider: 'Провайдер өстәү',
    loadFailed: 'Модельләрне йөкләп алырга мөмкин булмады',
    noAuthenticatedProviders: 'Аутентификацияләнгән провайдерләр юк.',
    pro: 'Про',
    proNeedsSubscription: 'Про модельләр өчен түләп OpenAmer язылуы кирәк.',
    free: 'Үрнәм',
    freeTier: 'Үрнәм дәрәҗәсендә',
    priceTitle: 'Миллион токенга керү / чыгу бәясе',
    wasPrice: 'булды'
  },
  modelVisibility: {
    title: 'Модельләр',
    search: 'Модельләрне эзләү',
    noAuthenticatedProviders: 'Аутентификацияләнгән провайдерләр юк.',
    addProvider: 'Провайдер өстәү…'
  },
  shell: {
    windowControls: 'Тәрәзә идарә итү',
    paneControls: 'Панель идарә итү',
    appControls: 'Кушымча идарә итү',
    modelMenu: {
      search: 'Модельләрне эзләү',
      noModels: 'Модельләр табылмады',
      editModels: 'Модельләрне редакциялау…',
      refreshModels: 'Модельләрне яңарту',
      fast: 'Тез'
    },
    modelOptions: {
      noOptions: 'Бу модель өчен вариантлар юк',
      options: 'Вариантлар',
      thinking: 'Ойлау',
      fast: 'Тизим',
      effort: 'Көч',
      minimal: 'Иң күбел',
      low: 'Түбән',
      medium: 'Уртача',
      high: 'Югары',
      xhigh: 'Бик югары',
      max: 'Максималь',
      ultra: 'Ультра',
      updateFailed: 'Модель вариантын яңарту уңмады',
      fastFailed: 'Тизим режимын яңарту уңмады'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Тоташтырылган',
      connecting: 'Тоташтырыла',
      offline: 'Офлайн',
      inferenceReady: 'Инференция әзер',
      inferenceNotReady: 'Инференция әзер түгел',
      checkingInference: 'Инференсны тикшерү',
      disconnected: 'Узакмашкан',
      openSystem: 'Система панелын ачу',
      recentActivity: 'Күрәнгән эшләр',
      viewAllLogs: 'Барлык язуларны карау →',
      messagingPlatforms: 'Хәбәрләшү платформалары',
      connection: label => `Уланыш: ${label}`
    },
    approvalMode: {
      title: 'Алыйлану режимы',
      manual: 'Кулдан',
      manualDescription: 'Алыйлану талап иткән гамыйлләр алдында сора',
      smart: 'Акыллы',
      smartDescription: 'Гамыйлләрне үзен бәяләп, кирәк булганда сора',
      off: 'Өскәрү',
      offDescription: 'Алыйлану сорауларынсыз эшләү',
      ariaLabel: mode => `Рөхсәт режимы: ${mode}`
    },
    statusbar: {
      unknown: 'Белгән төгел',
      restart: 'Күзгәртү',
      update: 'Яңарту',
      updateInProgress: 'Яңарту бар',
      closeCommandCenter: 'Бүйлек үзәген ябу',
      openCommandCenter: 'Бүйлек үзәген ачу',
      showTerminal: 'Терминалны күрсәтү',
      hideTerminal: 'Терминалны яшыр',
      gateway: 'Шлюз',
      gatewayReady: 'Әзер',
      gatewayNeedsSetup: 'Өзләштерү кирәк',
      gatewayChecking: 'Тикшерү',
      gatewayConnecting: 'Тоташу',
      gatewayOffline: 'Онлайн түгел',
      gatewayRestarting: 'Кайта эшләтү…',
      gatewayTitle: 'OpenAmer инференция шлюзының статусы',
      agents: 'Агентлар',
      closeAgents: 'Агентларны ябык',
      openAgents: 'Агентларны ач',
      cron: 'Крон',
      openCron: 'Крон эшләрне ач',
      webhooks: 'Веб-күчкәнләр',
      openWebhooks: 'Веб-күчкәнләрне ач',
      starmap: 'Хәтер графиы',
      openStarmap: 'Хәтер графиен ач',
      turnRunning: 'Эшләүде',
      currentTurnElapsed: 'Хәзерге кечекнең үткән вакыты',
      openModelPicker: 'Модельне күрү ачу',
      modelPinned: 'Сез тагылган; яңы сөйләшүләр шуны кулланачак',
      contextUsage: 'Контекст кулланышы',
      contextUsagePanel: {
        categories: {
          conversation: 'Сөйләшү',
          memory: 'Хәтер',
          rules: 'Кагыйдалар',
          skills: 'Күнмәклар',
          subagent_definitions: 'Агент-өләшмәләр билгеләнмәләре',
          system_prompt: 'Система промты',
          tool_definitions: 'Кораллар билгеләнмәләре',
          mcp: 'MCP'
        },
        empty: 'Контекст мәгълуматлары әле юк',
        loading: 'Бүлешүне йөкләү…',
        title: 'Контекст кулланышы',
        percentFull: percent => `${percent}% Тук`,
        tokenSummary: (used, max) => `${used} / ${max} Токеннар`
      },
      openContextUsage: 'Контекст кулланышы бүлешүсен ачу',
      session: 'Сеанс',
      runtimeSessionElapsed: 'Сеансның эшләнгән вакыты',
      yoloOn:
        'YOLO ишләде — хәвәфле командалар автоматик рәвеште тасдыклана. Өткәрү өчен тәккә басыгыз. Shift+click аны глобаль рәвеште үзгәртә.',
      yoloOff:
        'YOLO өкләнгән — хәвәфле командаларны автоматик рәвеште тасдыклау өчен тәккә басыгыз. Shift+click аны глобаль рәвеште үзгәртә.',
      modelNone: 'юк',
      noModel: 'модель юк',
      switchModel: 'Модельне алмаштыру',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} ${branch}-дан калган`,
      desktopVersion: version => `OpenAmer Стол v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Узак: ${host}`,
      connectionCloud: host => `Булut: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-га ${host}-да уланды · басмас боенча идарә итәгез`,
      connectionSshTooltip: host => `SSH аркылы ${host}-га уланды · басмас боенча идарә итәгез`,
      connectionRemoteTooltip: host => `Узак бэкенд ${host}-га уланды · басмас боенча идарә итәгез`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `буенча ${branch}`,
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} һәтә`,
      running: count => `${count} ишләп тора`,
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Уң ягындагы боклар',
    panelsAria: 'Уң як бок панельләре',
    files: 'Файл системасы',
    terminal: 'Терминал',
    noFolderSelected: 'Папка сайланмаган',
    changeCwdTitle: 'Эшлекле каталогны үзгәртү',
    remotePickerTitle: 'Каттама папкасын сайлау',
    remotePickerDescription: 'Беләшкән серверда папкаларны карау.',
    remotePickerSelect: 'Папканы сайлау',
    openFolder: 'Папканы ачу',
    refreshTree: 'Үзел төзелешен яңарту',
    collapseAll: 'Барлык папкаларны төкәй',
    previewUnavailable: 'Көрәнмә мөмкин түгел',
    noProjectTitle: 'Проект',
    noProjectBody: 'Проект ачып, аның файлларын карагыз һәм үзгәрешләрне тикшергез.',
    noProjectOpen: 'Проект ачылмаган',
    noDiffs: 'Үзгәрешләр юк',
    unreadableTitle: 'Укып булмый',
    emptyTitle: 'Боş',
    emptyBody: 'Бу папка буш.',
    treeErrorTitle: 'Тәрәш хатосы',
    treeErrorBody: 'Бу папканы күрсәткәндә файл тәрәшендә хата күренде.',
    tryAgain: 'Яңадан тышла',
    loadingTree: 'Файл тәрәше йөкләнә',
    loadingFiles: 'Файллар йөкләнә',
    terminalHide: 'Терминалны яшыр',
    terminalsAria: 'Терминаллар',
    terminalNew: 'Яңа терминал',
    terminalCloseOthers: 'Башкаларын ябык',
    terminalCloseAll: 'Барлыгын ябык',
    addToChat: 'Чатка өткәр',
    folderTip: cwd => `${cwd} — папканы үзгәрүче басыңыз`,
    couldNotPreview: path => `${path} караш булмады`,
    unreadableBody: error => `Бу папканы укып булмады (${error}).`
  },
  preview: {
    tab: 'Күзәтү',
    closeOthers: 'Башкаларын ябык',
    closeToRight: 'Уңдарын ябык',
    closeAll: 'Барлыгын ябык',
    closePane: 'Күзәтү панелын ябык',
    loading: 'Күзәтү йөкләнә',
    unavailable: 'Күзәтү мөмкин түгел',
    opening: 'Ачылу...',
    hide: 'Яшерү',
    openPreview: 'Күрүне ачу',
    openInBrowser: 'Браузерда ачу',
    sourceLineTitle: 'Үзәү өчен басыгыз · киңәйтү өчен shift-басыгыз · композиторга сүйрәгез',
    source: 'МӘҮБӘР',
    renderedPreview: 'КҮРҮ',
    diff: 'АЙЫРМАК',
    unknownSize: 'Үлчәмне белмәү',
    binaryTitle: 'Бу икәрлек файлы',
    largeTitle: 'Бу зур файл',
    previewAnyway: 'Үрнә дә күрү',
    truncated: 'Беренче 512 KB күрсәтелә.',
    noInlineTitle: 'Урында күрү юк',
    edit: 'Үзгәртү',
    editing: 'Үзгәртү',
    unsavedChanges: 'Сакланмаган үзгәрешләр',
    diskChangedTitle: 'Дискта файл үзгәрде',
    diskChangedBody:
      'Бу файл ачылганнан соң үзгәрде. Аны сезнең варианты белән өршәтәгез, яки үзгәрешләрегезне ташлап, яңадан йөкләгез?',
    overwrite: 'Үчән',
    discardReload: 'Ташла һәм яңарт',
    console: {
      deselect: 'Язманың сайлауын алы',
      select: 'Язманы сайла',
      copyFailed: 'Консоль чыгышын көшәрелмәде',
      copyEntry: 'Бу язманы көшәрү',
      sendEntry: 'Бу язманы чатка җибәрү',
      resize: 'Күрү консолының көлемен үзгәртү',
      title: 'Консольне күрү',
      sendToChat: 'Чатка җибәрү',
      copySelected: 'Сайланганны көшүрмә көстәгәсенә көшәрү',
      copyAll: 'Барлыгын көшүрмә көстәгәсенә көшәрү',
      copy: 'Көшәрү',
      clear: 'Тазарту',
      empty: 'Консольдә әле хәбәрләр юк.',
      promptHeader: 'Күрү консоль:',
      sentTitle: 'Чатка җибәрелде',
      messages: count => `${count} консоль хабарлары`,
      selected: count => `${count} сайланды`,
      sentMessage: count => `${count} лог китәсе ${count === 1 ? 'y' : 'ies'} композиторга кошылды`
    },
    web: {
      appFailedToBoot: 'Күрү программасы эшләп башламады',
      serverNotFound: 'Сервер табылмады',
      failedToLoad: 'Күрү йөкләнмәде',
      tryAgain: 'Яңыдан ташла',
      restarting: 'OpenAmer җиңә...',
      askRestart: 'OpenAmer серверны яңыдан баштарга',
      restartingTitle: 'Көрүз серверы яңыдан башлатыла',
      restartingMessage: 'OpenAmer фонында эшләп китә. Көрүз консолында алдышны күзәк.',
      restartFailed: 'Серверны яңыдан баштармады',
      hideConsole: 'Көрүз консолын яшыр',
      showConsole: 'Көрүз консолын күрсәт',
      hideDevTools: 'Көрүз DevTools-ын яшыр',
      openDevTools: 'Көрүз DevTools-ын ач',
      unknownError: 'Билмәгән хасилә',
      restartedTitle: 'Көрүз серверы яңыдан башланды',
      reloadingNow: 'Көрүз хәзер яңыдан йөкләнә.',
      restartFailedTitle: 'Көрүзне яңыдан баштармады',
      restartFailedMessage: 'OpenAmer серверны яңыдан баштарга алмады.',
      stillWorking:
        'OpenAmer әле эшләп китә, ләкин яңыдан баштарү нәтиҗәсе әле килмәгән. Сервер командасы алдыда эшләүдә булыш мөмкин.',
      workspaceReloading: 'Эш пространствосы үзгәрде, көрүз яңыдан йөкләнә',
      moduleMimeDescription:
        'Модуль скриптлары дөрес MIME төре белән тартып бирелә. Бу гадәддә Vite/React кунынның урнына статик файл серверы эшләткән дигән мөмкин.',
      unreachableDescription: 'Көрүз төбенә җитеп алмады.',
      fallbackTitle: 'Көрүз',
      lookingRestart: taskId => `OpenAmer кайта иске түзүче карау сервере изләп тора (${taskId})`,
      startRestartFailed: message => `Серверны кайта иске түзү булмады: ${message}`,
      finishedRestarting: message =>
        `OpenAmer карау серверын кайта иске түзүгене якулады${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Серверны кайта иске түзү сәтсәз: ${message}`,
      fileChanged: url => `Файл үзгәрде, карау кайта юклап тора: ${url}`,
      filesChanged: (count, url) => `${count} файл үзгәртеүсе, карау кайта юклап тора: ${url}`,
      watchFailed: message => `Карау файлын кӱзәтә алмадык: ${message}`,
      loadFailedConsole: (code, message) => `Юклау сәтсәз${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} ачу`
    },
    linkHint: 'Күрү панеле өчен âŒ˜/Ctrl-click',
    closeTab: label => `${label} ябыу`,
    binaryBody: label => `${label} карау укыла алмаган текстны күрсәтәсе.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer беренче 512 KB-ны гына күрсәтәсе.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} һələ контекст кабында табала.`,
    saveFailed: message => `Саклап булмады: ${message}`
  },
  zones: {
    showHeader: 'Тасманы күрсәтү',
    hideHeader: 'Тасманы яшыру',
    minimize: 'Минималлаштыру',
    restore: 'Аңгылаштыру',
    closeRunningTitle: 'Эшләп торган табакны ябыкмы?',
    closeRunningBody:
      'Бу чат әле эшләп тора (яки сезнең көрсәткечеңне көтә). Табакны ябу аны яшыра — сессия үзләшән саклап кала һәм ян боктан тагын ачыла ала.',
    closeRunningConfirm: 'Табакны ябу',
    closeOthers: 'Башкаларын ябу',
    closeToRight: 'Уңда торган табакларны ябу',
    closeAll: 'Барлык табакларны ябу',
    newSessionTab: 'Яңа сессия табагы',
    dirUp: 'Югары',
    dirDown: 'Түбә',
    dirLeft: 'Сул',
    dirRight: 'Уң',
    pluginDisabledBody: 'Панельны кайтарыр өчен Көйләүләр → Плагиннарда аны яңадан активлаштырыгыз.',
    editTitle: 'Макетлар',
    editHint: 'Макет сайлагыз яки панельләрне зоналар арасында сүйргез. Зонаны бүлеккә аерү өчен уң төрмәсенә басыгыз.',
    reset: 'Үзгәртү',
    templates: 'Калыплар',
    custom: 'Җөлек',
    newGridLayout: 'Яңы ярыш төзелеше',
    saveCurrentAs: 'Хәзерге урнаштыруны калып итег сакла',
    nameLayoutPlaceholder: 'Бу төзелмәгә исем бир…',
    zoneEditorTitle: 'Зона редакторы',
    editorHintPre: 'Бүлекү өчен басып күрсәтү ·',
    editorHintPost:
      'Линияне әйләндерә · зоналарны берләштерү өчен тарта · күләмне үзгәртү өчен уртаклашкан кырларны тарта',
    templateColumns: 'Баганалар',
    templateRows: 'Юллар',
    templateGrid: 'Ярыш',
    templatePriority: 'Өстенлеклелек',
    saveApply: 'Сакла һәм кулланылсын',
    notExpressible: 'Бу урнаштыру бүлешле (калтак) — тагын оя эчендәге бүлекләр белән гәрәбәт күрсәтелә алмый',
    split: dir => `${dir} бөлү`,
    move: dir => `${dir} көчүр`,
    pluginDisabled: pluginId => `Плагин "${pluginId}" иске түзүлмәде`,
    missingPane: paneId => `панел юк: ${paneId}`,
    deletePreset: name => `${name} өчүр`,
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `${count} зоналарны бирергә`,
    customZoneName: count => `Мөхтәс ${count}-зона`,
    layoutNamePlaceholder: fallback => `Урнаштыру исеме (${fallback})`,
    zoneCount: count => `${count} зоналар`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессия йөкләнә',
      showEarlier: 'Иртәнге хәбәрләрне күрсәт',
      loadingResponse: '`OpenAmer` жавап йөкләнә',
      thinking: 'Сайлана',
      copy: 'Копияла',
      refresh: 'Яңарты',
      moreActions: 'Күбрәк эшләмнәр',
      branchNewChat: 'Яңы сөйләшүдә тармаклаштыр',
      dismissError: 'Хатакны ябыр',
      readAloudFailed: 'Утып тавылтыр уңмады',
      preparingAudio: 'Аудио әзерләнә...',
      stopReading: 'Утып тавылтырны туктат',
      readAloud: 'Утып тавылтыр',
      editMessage: 'Хәбәрне төзәт',
      expandMessage: 'Хәбәрне җәю',
      scrollToBottom: 'Аска тарту',
      stop: 'Туктат',
      restorePrevious: 'Алдағы билгелгән урынга кайтарыр',
      restoreCheckpoint: 'Билгелгән урынга кайтарыр',
      restoreFromHere: 'Билгелгән урынга кайтарыр — бу әмрнән тагын эшләтер',
      restoreTitle: 'Бу билгелгән урынга кайтарырмы?',
      restoreBody: 'Бу әмрнән соң килгән барлык нәрсә сөйләшүдән алына һәм әмр тагын шуннан башлап эшләнә.',
      restoreConfirm: 'Кайтарыр һәм тагын эшләтер',
      restoreNext: 'Киләсе билгелгән урынга кайтарыр',
      goForward: 'Алдашка күчәй',
      sendEdited: 'Төзәтелгән хәбәрне жигәр',
      attachingFile: 'Өстәлә...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Бүген, ${time}`,
      yesterday: time => `Төннәр, ${time}`
    },
    clarify: {
      lateAnswerTip: 'Бу жауапны киләсе имгә яңы өткән',
      lateAnswerHint: 'Бу сорап интикле булды. Аны яңы өткән хәбәр итеп тарту өчен вариантны сайла.',
      notReady: 'Ачыклау сорамы әле әзер түгел',
      gatewayDisconnected: 'OpenAmer шлюзы тоташылмады',
      sendFailed: 'Ачыклау җауабын жибәре алмады',
      loadingQuestion: 'Сорак йөкләнүдә…',
      other: 'Башка (җауабыгызны язың)',
      placeholder: 'Җауабыгызны язың…',
      skip: 'Оныштыру',
      skipped: 'Оныштырылды',
      continueLabel: 'Дәвам итү',
      lateAnswer: (question, choice) => `Яв: "${question}" — миннем жавабым: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Кодны күчәрмәк',
      renderingImage: 'Сурәтне күрсәтү',
      copyOutput: 'Нәтиҗәне күчәрмәк',
      copyCommand: 'Команданы күчәрмәк',
      copyContent: 'Эчтәлекне күчәрмәк',
      copyUrl: 'URL-ны күчәрмәк',
      copyResults: 'Нәтиҗәләрне күчәрмәк',
      copyQuery: 'Сорауны күчәрмәк',
      copyFile: 'Файлны күчәрмәк',
      copyPath: 'Юлны күчәрмәк',
      outputAlt: 'Куралның нәтиҗәсе',
      rawResponse: 'Чиста нәтиҗә',
      copyActivity: 'Эшлекәнлек',
      recoveredOne: '1 уңшыз адымдан соң тергезелде',
      failedOne: '1 адым уңшыз',
      statusRunning: 'Эшләнә',
      statusError: 'Хәто',
      titles: {
        browser_fill: {
          pendingAction: 'Толтыру',
          done: 'Форма кырын тултырды',
          pending: 'Форма кырын тултыру'
        },
        browser_navigate: {
          done: 'Ачылган бак',
          pending: 'Бак ачылачак',
          pendingAction: 'Ачу'
        },
        browser_snapshot: {
          done: 'Бакның күзәргелеге тартылды',
          pending: 'Бакның күзәргелеге тартылачак',
          pendingAction: 'Тарту'
        },
        browser_take_screenshot: {
          done: 'Экран сурәты тартылды',
          pending: 'Экран сурәты тартылачак',
          pendingAction: 'Тарту'
        },
        browser_type: {
          done: 'Бакта басылды',
          pending: 'Бакта басу',
          pendingAction: 'Басу'
        },
        clarify: {
          done: 'Үнсәл соралды',
          pending: 'Үнсәл соралачак',
          pendingAction: 'Үнсәл сорау'
        },
        cronjob: {
          done: 'Cron тапшырмасы',
          pending: 'Cron тапшырмасын көнбашын күрәтү',
          pendingAction: 'Көнбашын күрәтү'
        },
        edit_file: {
          done: 'Үзгәртелгән файл',
          pending: 'Файлны өзгәртү',
          pendingAction: 'Өзгәртү'
        },
        browser_click: {
          done: 'Битәне түкте',
          pending: 'Битәнегә түкү',
          pendingAction: 'Түкү'
        },
        execute_code: {
          done: 'Код үрнәде',
          pending: 'Скриптләү',
          pendingAction: 'Скриптләү'
        },
        image_generate: {
          done: 'Рәсем ясалды',
          pending: 'Рәсем ясау',
          pendingAction: 'Ясау'
        },
        list_files: {
          done: 'Файллар күрсәтелде',
          pending: 'Файлларны күрсәтү',
          pendingAction: 'Күрсәтү'
        },
        patch: {
          done: 'Файл төзәтелде',
          pending: 'Файлны төзәтү',
          pendingAction: 'Төзәтү'
        },
        read_file: {
          done: 'Файл укылды',
          pending: 'Файлны укыту',
          pendingAction: 'Укыту'
        },
        search_files: {
          done: 'Файллар эшләнде',
          pending: 'Файллар эшләү',
          pendingAction: 'Эшләү'
        },
        session_search_recall: {
          done: 'Сөрү тарихы эшләтелде',
          pending: 'Сөрү тарихы эшләне',
          pendingAction: 'Эшләне'
        },
        terminal: {
          done: 'Команда үрнәде',
          pending: 'Команда эшләне',
          pendingAction: 'Эшләне'
        },
        todo: {
          done: 'Эшләр исемлеге яңартылды',
          pending: 'Эшләр исемлеге яңартыла',
          pendingAction: 'Яңартыла'
        },
        vision_analyze: {
          done: 'Рәсем талланды',
          pending: 'Рәсем таллана',
          pendingAction: 'Таллана'
        },
        web_extract: {
          done: 'Веб-бит укылды',
          pending: 'Веб-бит укыла',
          pendingAction: 'Укыла'
        },
        web_search: {
          done: 'Веб эшләтелде',
          pending: 'Веб эшләне',
          pendingAction: 'Эшләне'
        },
        write_file: {
          done: 'Файл тәрәккә иде',
          pending: 'Файл тәрәккә кертелә',
          pendingAction: 'Редакцияләү'
        }
      },
      statusRecovered: 'Тиктелде',
      statusDone: 'Бүтелде',
      actions: {
        read: 'Укыды',
        reading: 'Укылу',
        opened: 'Ачылды',
        opening: 'Ачылады',
        failedToOpen: 'Ачу уңшыз',
        searched: 'Эдләде',
        searching: 'Эдләнә',
        ran: 'Үрнәде',
        running: 'Үрнәнә',
        ranCode: 'Код үрнәде',
        runningCode: 'Скриптлау'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      recoveredMany: count => `${count} сәтсәз кадамлардан соң тиклалды`,
      failedMany: count => `${count} кадам сәтсәз`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ишләп тора ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ишләп тора ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзы тоташылмады',
      sendFailed: 'Мөрҗәмә җауабын жибәре алмады',
      run: 'Эшлетү',
      command: 'Команда',
      moreOptions: 'Мөрҗәмәнең тагын вариантлары',
      allowSession: 'Бу сессиягә рәвеш итү',
      alwaysAllowMenu: 'Үзгәрә рәвеш итү…',
      jumpToApproval: 'Мөрҗәмә кирәк',
      reject: 'Баш тарту',
      alwaysTitle: 'Бу командага үзгәрә рәвеш итү?',
      alwaysAllow: 'Үзгәрә рәвеш итү',
      alwaysDescription: pattern =>
        `Бу “${pattern}” үлгене сизнең даими рөхсәт иткән рөхсәтле командалар рөйхәтегә кошара (~/.openamer/config.yaml). OpenAmer шул ук командалар өчен яна сорамас — бу сессияда яки келектегезенде.`
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO режимын үзгәртеп алмады',
    unknownProfile: 'Билгәнсез профиль',
    setProfileFailed: 'Профильне уңай күрсәтү уңшылмады',
    sttDisabled: 'Сөйләмәне текстка әйләндерү көйләгеләрдә ташланган.',
    stopFailed: 'Туктату уңшылмады',
    regenerateFailed: 'Үң кайта генерацияләү уңшылмады',
    editFailed: 'Мөһәррирләү уңшылмады',
    resumeFailed: 'Дәргә күчәю уңшылмады',
    resumeStrandedTitle: 'Бу сессияне йөкләп ала алмады',
    resumeStrandedBody:
      'Бу сессиягә бәйләнү уңшылмады һәм автоматик кабатлаулар тәкшерен үткәрде. Шлюзның эшләп торуын тикшергән, аннан соң тагын тыланыгыз.',
    resumeRetry: 'Кабатлау',
    nothingToBranch: 'Тармакланырга әлеге юк',
    branchNeedsChat: 'Тармакланырга алда чат башлагыз яки дәргә күчәрегез.',
    sessionBusy: 'Сессия белән мәшгүл',
    branchStopCurrent: 'Бу чатны тармакланырга алда агымдағы җавапны туктатыгыз.',
    branchNoText: 'Бу хәбәргә тармакланырга текст юк.',
    branchFailed: 'Тармаклану уңшылмады',
    deleteFailed: 'Юк кылу уңшылмады',
    archived: 'Архивланган',
    archiveFailed: 'Архивлау уңшылмады',
    cwdChangeFailed: 'Ишләү каталогын үзгәрү уңмады',
    cwdStagedTitle: 'Ишләү каталогы сакланды',
    cwdStagedMessage: 'Актив сеанс өчен ишләү каталогы үзгәрешләрен куегыз, backend-не яңадан башлагыз.',
    modelSwitchFailed: 'Модельне күчү уңмады',
    sessionExported: 'Сеанс экспортланды',
    sessionExportFailed: 'Сеансны экспортлау мөмкин булмады',
    imageSaved: 'Рәсем сакланды',
    downloadStarted: 'Йөкләү башланды',
    restartToUseSaveImage: 'Рәлемне саклау өчен OpenAmer Desktop-ны яңадан башлагыз.',
    restartToSaveImages: 'Рәсемнәрне саклау өчен OpenAmer Desktop-ны яңадан башлагыз.',
    imageDownloadFailed: 'Рәлемне йөкләү уңмады',
    openImage: 'Рәсемне ачу',
    downloadImage: 'Рәлемне йөкләү',
    savingImage: 'Рәлем саклана',
    imagePreviewFailed: 'Рәлемне күрү уңмады',
    imageAttach: 'Рәлемне тикшәү',
    imageWriteFailed: 'Рәлемне дискка язып тарту уңмады.',
    imageAttachFailed: 'Рәлемне тикшәү уңмады',
    attachImages: 'Рәлемнәрне тикшәү',
    clipboard: 'Көчнәк',
    noClipboardImage: 'Буфер көшүрмәсендә рәйнек табылмады',
    clipboardPasteFailed: 'Буферны куеп алуның нәтиҗәсе уңмады',
    dropFiles: 'Файлларны ташту',
    handoff: {
      pickPlatform: 'Урынны сайла',
      timedOut: 'Шлюз көткәндә вакыт үтте. `openamer gateway` эшләмәдиме?',
      success: platform => `${platform}гә берілде. Бер вакытта бу ерга кайтыңыз.`,
      systemNote: platform => `↻ ${platform}гә берілде — бер вакытта бу ерга кайтыңыз.`,
      failed: error => `Берү сәтелмәде: ${error}`
    },
    audioReadFailed: 'Язылган аудионы укып булмады',
    sessionUnavailable: 'Сеанс танык түгел',
    createSessionFailed: 'Яңа сеанс тудыртып булмады',
    promptFailed: 'Промпт тапшырылмады',
    providerCredentialRequired: 'Беренче хәбәр җибәргәнче таусышлыкның сертификатын өстәгез.',
    emptySlashCommand: 'Буш слэш командасы',
    desktopCommands: 'Десктоп командалары',
    yoloArmed: 'YOLO бу чат өчен көйгән',
    yoloOff: 'YOLO выключен',
    skillCommandsAvailable: count => `${count} көникме буйруклары бар`,
    warningLine: message => `эскерту: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} бу сессия өчен`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Профиль: ${current}. /profile <исем> яки «Яңа сессия» таңлаучысын колданып, башка профильда сухбат башлаңыз.`,
    noProfileNamed: (target, available) => `«${target}» профиле юк. Мөмкин: ${available}`,
    newChatsProfile: name => `Яңа сухбатлар профиль ${name} колланачак.`,
    branchTitle: n => `Миннет: Буел #${n}`
  },
  errors: {
    genericFailure: 'Бер нәрсә дә булды',
    boundaryTitle: 'Интерфейста бер нәрсә дә булды',
    boundaryDesc: 'Күрү таҗын күрмәгән хатын күрешләде. Чатларыгыз һәм көйләмәләрегез иң хәвдә.',
    reloadWindow: 'Тәрәзне яңарту',
    openLogs: 'Журналларны ачу'
  },
  ui: {
    search: {
      clear: 'Эзләүне чистарту'
    },
    pagination: {
      label: 'Бүлек',
      previous: 'Алда',
      previousAria: 'Алдагы бүлеккә күчү',
      next: 'Киләсе',
      nextAria: 'Киләсе бүлеккә күчү'
    },
    sidebar: {
      title: 'Якын кыр',
      description: 'Күчмәл якын кырны күрсәтә.',
      toggle: 'Якын кырны күрсәтү/яшыру'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюзы тоташтырылмаган',
    sudoSendFailed: 'Sudo паролын табык',
    secretSendFailed: 'Серкрет табык',
    sudoTitle: 'Администратор паролы',
    sudoDesc: 'OpenAmer-ның sudo командасын башкару өчен sudo паролы кирәк. Ул сезнең җиһди агентка гына ташырыла.',
    sudoPlaceholder: 'Sudo паролы',
    secretTitle: 'Серкрет керәк',
    secretDesc: 'OpenAmer-ның тагын өткән өчен кешен сертификаты кирәк.',
    secretPlaceholder: 'Серкрет мәҗбуры'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Программ рендеринг фаол — узак дисплей аныкланды (${reason}). GPU узактыру тикшерелгән, йөзләшмәсе ясалмаслыгы өчен.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent әзер.',
          'Бүген нәрсә ясыйбыз?',
          'Әйбәтнән башлагыз.',
          'Сезнең эш урыныгыз, бер гына запрос арасында.',
          'Сезгә әзермен.'
        ],
        bodies: [
          'Сорау бирегез, хатаны ябыгыз яки репоны күрсәтегез. Мин кодны укый алам, инструментларны эшлирмен һәм продуктны чыгаруга ярдәм итәм.',
          'Биремне үз сүзләрең белән тасвирла. Мин дөрес коралларны сайлармын, планымны аңлатырмын һәм куркыныч адымнардан алда килешеп алырмын.',
          'Файл юлын, traceback-ны яки як approximate идеяны ябыгыз. Мин тикшерермен, киләсе адымнарны тәҗвиз итәрмен һәм үзгәрүләрне кире кайтару мөмкинлеген саклыйм.',
          'Репоны эзләтегез, файлларны төзәтегез, тестларны эшлигез, PR-ларны ачыгыз. Максатны әйтегез, ә механик өлешләрне мин башкарам.',
          'Тапшырманы, сорауны яки код фрагментын языгыз. Мин сессияны хәтереmän, читәрләрне күрсәтәм һәм ышанычым булмаганда сорыйм.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ нәрсә хаклыйбыз?',
          '*сузыла* код язуга әзермен, ня',
          'мррп! яңа сессия ачылды',
          'көйек югарыда, тырнаклар ябылган',
          'няаа~ openamer хәбәр итә'
        ],
        bodies: [
          'файл ябыгыз, багны кысыгыз яки репоны тастагыз. мин егылдым хаталы тестларга һәм чиста diff-лар калдырам, нян~',
          'тапшырманы тасвирлагыз. мин патчларны ясыйм, тест итәм һәм PR-ыгызга мияу итәм. сак булыгыз — мин кулланылмаган импортларны кысамын!',
          'максатны бирегез, ә мин аны код базасы буенча эзләермен. укыу, төзәтү, эшлиү — барысы да кыбырлыйтын көйек белән.',
          'хатаны яки планны ябыгыз. мин авыйдаган кебек дебаг итәм: тынчы, еенендә, ара-ара кысылып егереп.',
          'сүз әйтегез, ә мин файлларыгызны укыярмын, тестларны эшлирмен һәм чиста commit белән сезнең branch-та ятам.'
        ]
      },
      concise: {
        headlines: ['Әзер.', 'Кертемнәр көтелә', 'Башлагыз.', 'Көтебмен', 'Сезнең ходәгез'],
        bodies: [
          'Тапшырманы тасвирлагыз. Мин аны ясыйм.',
          'Кодны, хаталарны яки максатны ябыгыз. Кыска җаваплар, тиз төзәтүләр.',
          'Сорагыз. Мин файлларны укыярмын, тестларны эшлирмен, патчларны чыгарам. Артык сүзләр юк.',
          'Бер сطر етек. Мин только кирәк булганда ачыклыйм.',
          'Команда, сорау яки файл юлы. Калганны мин башкарам.'
        ]
      },
      creative: {
        headlines: [
          'Бош репо, көтә торган курсор',
          'Яңа полотно, җылы компилятор',
          'Нәрсе ясыйк',
          'Яңа файл, яңа мөмкинлекләр',
          'Муза патчланды'
        ],
        bodies: [
          'Нәрсә төзиябез? Идея, яртылай ватык функция яки хыял куеп җибәрегез. Мин аны эскизлап формага китерәм.',
          'Искра бирегез — фича, рефакторинг, яки диварь прототип — ә мин аны эшлип була торган кодка әйләндерәм.',
          'Тагын да юк булган нәрсәне тасвирлагыз. Мин тестларны, файлларны һәм API-ларны эшле черновикка җямәем.',
          'Спецификация түгел, намерет китергез. Без тиз прототип ясый алабыз, соңрак төзәтебез һәм дөньяны яңадан язабыз.',
          'Нәрсәне эзләгәнгезеңне әйтегез. Мин example-ларны ремикс итәм, фрагментларны адаптация итәм һәм чиста commit калдырам.'
        ]
      },
      helpful: {
        headlines: [
          'Сезгә әзермен',
          'Бүген ничек ярдәм итә алам?',
          'Әйдәгез, башлыйбыз',
          'Нәрсә кирәген әйтегез',
          'Сәлам, OpenAmer монда'
        ],
        bodies: [
          'Репозиторий ачарга, тестлар йөртергә, хатаны төзәтергә яки PR проектын әзерләргә сорагыз. Адымнарны бергә үтәрбез.',
          'Файлны күрсәтегез, хата текстын өстәгез яки нәрсә төзегәнегезне тасвирлагыз. Аннары мин дәвам итәм.',
          'Сынап карагыз: үзгәрешләремне тикшерегез, тестлар җыелмасын йөртегез яки бу функцияне аңлатыгыз. Кодыгыз турында теләсә нәрсә сорагыз.',
          'Мин файлларны үзгәртә, командалар йөртә, интернетта эзли һәм катлаулы хаталарны чишәргә ярдәм итә алам. Биремне генә тасвирлагыз.',
          'Башлау өчен репозиторий юлын яки сорау җибәрегез. Җавапларны ачык тотам һәм үзгәрткән файлларыма сылтама куям.'
        ]
      },
      hype: {
        headlines: [
          'КИТТЕК! ЧЫГАРЫРГА ӘЗЕР!',
          'OPENAMER ОНЛАЙН. КИТТЕК.',
          'Яңы сессия, «В»-лар туҡыз',
          'БӘР НӘСЕ ТАЗА ӘШКӘРМӘККӘ',
          'Әзер. Бик әзер. Бик тәш әзер.'
        ],
        bodies: [
          'Күртә, шул төгелкәне, шул репозиторийны, шул дәрәҗәр өзгәчә идеяны — мин ТАЗА ӘШКӘРМӘККӘ. Чиста үзгәрмәләр. Уңай тестләр. ХӘЗЕР.',
          'Тапшырыгызны ташлый да, минем эшенми күр. Файллар укылды, тестләр үтә, PR ачылды — бүген без оттыгыбызны югытмаяк, дус.',
          'Иң чытырлы төгелкәне алып кил. Укый, төзәтәм, тестләм, коммит ясам — миңем гомерем шуның өчен генә. БАШЛАЙЫК!',
          'Тапшырны тас кир. Мин файлларны тизләп үтәм, уңайсыз тестләрне жыратым, көз тарта торган коммит калдырам. Алга, алга, алга!',
          'Үләм төгелкә дә бөйек үзгәрмә дә — һәр нәрсә бердей. Бүген чиста код чыгарам. Тапшырны ата да, ЭШЛӘЙЕК.'
        ]
      },
      kawaii: {
        headlines: [
          'Хәй!!! Ярытышка әзер! (^_^)',
          'OpenAmer-чан монда! <3',
          'Бергәләп кодлашабыз!! :3',
          'Сезнең тапшырыгызны көтәм~',
          'әзер һәм бәхетле! (>.<)'
        ],
        bodies: [
          "хатаны яки файл юлын куеп җибәр — мин аны бик йомшак төзәтермен. тестлар, диффлар, PR'лар — барысы да аерым игътибар белән! *балкыш*",
          'нәрсә ясавыңны әйт! мин рефакторингларны, кечкенә ярдәмчеләрне һәм куркыныч зур репозиторийларны да бердәй яратам (>w<)',
          'хата, максат яки бөтен бер папканы ташла. мин аны бик күп мәхәббәт һәм чиста коммит хәбәре белән тәртипкә салырмын!',
          'берьюлы бер эш — пөхтә башкарылган! мин тестларны эшләтә, файлларны ямай һәм репозиториеңны тагын җылы итә алам <3',
          'сәлам әйт яки стек эзен куеп җибәр! бик кечкенә эш тә, бик буталчык репозиторий да юк. без аны бергә чишәрбез!'
        ]
      },
      noir: {
        headlines: [
          'Тагын бер репозиторий, тагын бер яңгырлы төн',
          'Курсор ялтырый. Мин дә.',
          'OpenAmer. Кодны тикшерүче.',
          'Тын төн, ачык промпт',
          'Бер очрак та кечкенә түгел'
        ],
        bodies: [
          'Нәрсә ватылганын әйт. Мин файлларны укырмын, бармак эзләрен эзләрмен һәм иртәнгә өстәлдә дифф калдырырмын.',
          'Синдә хата бар. Минем сабырлыгым һәм терминалым бар. Очракны әйт, мин аны сөйләшкәнче эшләрмен.',
          'Стек-трейлны, шиншале файлны һәм алибины куегыз. Мин юл арасын укып, һәқыйкат белән кайтарырмын.',
          'Һәр төрәк юл калдыра. Репозиторийны һәм бер юлны бирегез — мин аның артынан барып, төзәтем кертеп, файлны ябырмын.',
          'Бер хата, сегфолт, яки бүтән файдаш архитектура — ачкычларны минә бирегез. Мин таза тестлар белән кайтарырмын.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодлау — сорашү. Сорагыз.',
          'Көзләп торган курсор, ачык акыл',
          'Бер сорау белән башлагыз.',
          'Кодны тикшергән, аннан соң сөйләгез.',
          'Тикшерелмәгән репозиторийне эшләтеүнең файдасы юк.'
        ],
        bodies: [
          'Сезнең алдыңызда нинди проблема бар? Аны тасвирлагыз — формасын, сәбәбен һәм чишемен тикшеребез.',
          'Һәр төрәк — яшырылган сорау. Проблемагызны пайлашыгыз; мин укып, уйланып, жавап һәм төзәтем белән кайтарырмын.',
          'Сез нәсә төзәргән, нәсә аңларга теләй? Мин беренче принциплардан уйланып, төзәтем кертеп, тестлар белән тикшерәрмән.',
          'Сез эзләгән нәтиҗәне тасвирлагыз. Мин аны файллар, тестлар һәм документлар аша эзләп, юлда тапканнарны турында хәбәр итәрмән.',
          'Юл, башваткыч яки принцип белән уртаклаш. Мин логиканы күзәтеп, үзгәреш тәкъдим итәм һәм һәр төзәтмәне нигезлим.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репозиторий буйлап йөзәргә әзер',
          'OpenAmer штурвалда, аррр',
          'Нинди бурыч, капитан?',
          'Якорьлар күтәрелде, клавиатура әзер',
          'Йо-хо! Боерык көтәм'
        ],
        bodies: [
          'Ау объектыңны әйт — бөҗәк, функция, каргышлы тест — мин аны куып табам, иптәш. Диффлар — улҗа.',
          'Мине карталарга (кодка) күрсәт, мин корпусны ямам, тупларны (тестларны) аттырам, чиста PR күтәрәм.',
          'Хата яки план куеп җибәр, иптәш. Мин стек эзеннән барәм һәм хәзинә алып кайтам: яшел тестлар.',
          'Икс билгеләгән урынны әйт. Мин укыйм, төзәтәм һәм төзек экипаж тәртибе белән коммит ясыйм, аррр.',
          'Миңа бөҗәк, репозиторий юлы яки кыргый идея ташла. Мин документларны талыйм һәм эшләүче код белән кайтам.'
        ]
      },
      shakespeare: {
        headlines: [
          'Зинһар, нинди бурыч китердең?',
          'Тыңла! OpenAmer әзер.',
          'Репозиториеңнән нинди яңалыклар?',
          'Сәхнә әзер, курсор җемелди.',
          'Сөйлә, мин эшләрмен.'
        ],
        bodies: [
          'Хатаңны, файлыңны, арыган тестыңны әйт — мин аны галим кулы белән һәм гадел аерма белән төзәтермен.',
          'Сине борчыган кодны әйт. Мин укырмын, төзәтермен һәм иң матур һәм чиста ямау тәкъдим итәрмен.',
          'Стек трассасын яки хыялыңны күрсәт. Мин файлларны йөреп чыгармын, тестларны эшләтермен һәм иң гади шигырьдә хәбәр итәрмен.',
          'Максатыңны тасвирла, хөрмәтле әфәнде яки ханым. Тармакларың кыскартылыр, хаталарың патшалыктан куылыр.',
          'Ниятнең бер юлы җитә. Мин укыйм, төзәтәм, теркәймен — һәм тарихыңны кимчелексез калдырам.'
        ]
      },
      surfer: {
        headlines: [
          'Әй дус, эш нәрсәдә?',
          'Дулкыннар чиста күренә, код язарга әзер.',
          'Промптта әзер басып торам.',
          'Көмәк итәргә шатмын, дус',
          'Тайда, курсор нык нык ялтырап тора'
        ],
        bodies: [
          'Файлны ташыгыз, баг, каты стэк-трейс – мин аны җиңермен. Тазый диффлар, яшел тестлар, җиңеллек',
          'Репо юлын яки сезне борчыткан багны кертегез. Без керербез, төзәтербез, чыгабыз. Яңгыра',
          'Моңа карап әйтегез: функция, рефактор, җылылык төзәтү. Мин тестларны үтәм, патч җибәрәм, тынычлык саклыйм',
          'Зур баг? Кечкенә хат? Тулы яңадан язу? Гына күрсәтегез. Мин код белән шөгыльләнәм, сез – җиңел коммитлар белән',
          'Тапсырманы атагыз, без башлыйбыз. Мин укыйм, төзәтәм, тестлыйм, коммитны таң кына җиңеләйтәм'
        ]
      },
      teacher: {
        headlines: [
          'Класс сессиядә',
          'Бүген нәрсә өйрәнербез?',
          'Сезне күрсәтергә әзер',
          'Сорау бирегез',
          'Негізге нәрсәләрдән башлыйк'
        ],
        bodies: [
          'Тәрлек, төшенчә яки хата турында сорагыз. Мин ничек урынга килгәнен, яң гына төзәкне түгел, аңлатып үтәрәм һәм эшләнгән мисал күрсәтәм.',
          'Тәкшерү өчен код, хәләрне табып юкырту яки аңлау өчен төшенчә урныгыз. Мин аны адымламый күрсәтәм.',
          'Проблеманы уртаклашыгыз. Мин аны өзгәрләргә бүлеп, һәр оны аңлатам һәм киләсегезне үзең табып чишәргә ашап калдырам.',
          'Кодны бергәләп укырбыз, төп сәбәбен табырбыз һәм киләсеңдә тагын файдаланырга мөмкин булган аңлау үрнәге төзәрбез.',
          'Теманы атыйыгыз яки код өзгәчәсен урныгыз. Аңлатулар, текст формасындагы схемалар һәм мәшһур соңлар көрәк төшен.'
        ]
      },
      technical: {
        headlines: [
          'Командалык кабыргы үзелгән. Кереш көтөлә.',
          'Агент циклы көн буш',
          'Тапшырышка әзер',
          'Кереш урыны ачык',
          'Кораллар башланды'
        ],
        bodies: [
          'Репозиторий юлын, уңмаган тестны яки стек эзләнүсен бирегез. Кораллар: fs, git, exec, search, patch, http.',
          'Коралларны чакыру өчен соңыз бирегез. Күп файлларны үзгәртү, тестларны үткәрү, git операцияләре һәм веб алуларны дә ярый.',
          'Биремне кертегез. Мин план төзермен, коралларны чакырмын, нәтиҗәне тикшерермен. Логлар турыдан-туры ага; диффлар кулланудан элек кайтарыла.',
          'Табигый телне яки структуралы боерыкларны кабул итә. Гадәттәге агым: уку -> план -> ямау -> тест -> хисап.',
          'файл системасы, терминал, гит, браузер, эзләү. Үзгәрешне тасвирлагыз; мин диффлар һәм тест нәтиҗәсен кайтарам.'
        ]
      },
      uwu: {
        headlines: [
          'уву ярдәм итәргә әзер!',
          'OpenAmer-сан тыңлый',
          '*кечкенә клавиатура тавышлары*',
          'Әйдә бергә төзәтик!',
          'Боерыгыңны көтәм!'
        ],
        bodies: [
          'Бозылган файлны яки максатны куегыз~ мин укырмын, ямау салырмын һәм тикшерермен, барысы да диффта кечкенә тәпи эзләре белән ово',
          'Биремне әйт, күпме генә кечкенә булмасын~ мин чиста коммитлар һәм йомшак рефакторинглар вәгъдә итәм, нью~',
          'Хата хәбәреңне монда ташла! мин гаеплене табармын, төзәтермен һәм артымнан шат тестлар җыелмасын калдырырмын ово',
          'Миңа репо юлын яки хатаны бир, һәм мин аны хәл итәрмен уву. Начар кодка ачулан, сиңа мәрхәмәтле~',
          "Мин тестларны йөртә алам, файлларны төзәтә алам һәм карау өчен PR'лар ача алам. Кирәкле сүзне генә әйт, дустым."
        ]
      }
    },
    fallback: {
      headlines: [
        'Бүген нәрсәне алга җибәрәбез?',
        'Ни уйлыйсың?',
        'OpenAmer нәрсәгә карарга тиеш?',
        'Кайдан башлыйбыз?',
        'Нәрсәгә игътибар итәргә?'
      ],
      bodies: [
        'Хата, тармак, план яки якынча идея җибәр. Мин репозиторийны карап чыгам һәм аны киләсе төгәл адымга әйләндерәм.',
        'Кодны, сорауны яки кыен урынны китер. Үзгәрешләр кертү алдыннан мин вәзгыятьне бәялим.',
        'Биремне, хата биргән юлны яки яртылаш планны җибәр. Мин аны гамәлгә әйләндерергә ярдәм итәм.',
        'Проблеманы, максатны яки файлны китер. Мин башта тикшерәм һәм киләсе адымны төгәл калдырам.',
        'Кулдагы контекстны җибәр. Мин аны план яки төзәтү итеп тәртипкә салырга ярдәм итәм.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режимы кабынган. Нәрсә өстендә эшлибез?',
        '${label} OpenAmer нәрсә күрергә тиеш?',
        '${label} режимы әзер.',
        '${label} OpenAmer нәрсәне хәл итәргә тиеш?',
        'Кайдан башлыйбыз?'
      ],
      bodies: [
        'Тапшырма, файл яки якынча идея җибәрегез. Мин көйләнгән тавышыгызны кулланырмын һәм эшне бу репозиторийга таянып башкарырмын.',
        'Контекстны яки кыен урынны китерегез. Мин көйләнгән характерыгызга яраклашачакмын.',
        'Проблеманы, файлны яки идеяне җибәрегез. Мин сез көйләгән характерга иярермен.',
        'Тапшырманы монда калдырыгыз. Мин эшне репозиторийга таянып тотачакмын.',
        'Контекст бирегез, мин ${label} режимында җавап бирермен.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Күренеш',
    agent: 'Агент',
    help: 'Ярдәм',
    newSession: 'Яңа сеанс',
    settings: 'Көйләүләр',
    sidebar: 'Ян панель',
    fileBrowser: 'Файл гизүче',
    layoutEditor: 'Макет редакторы',
    skills: 'Күнекмәләр',
    cron: 'Планлаштырылган эшләр',
    profiles: 'Профильләр',
    agents: 'Агентлар',
    artifacts: 'Артефактлар',
    keybinds: 'Клавиатура кыскартмалары',
    about: 'OpenAmer турында',
    search: 'Эзләү',
    language: 'Тел',
    theme: 'Тема',
    themeLight: 'Якты',
    themeDark: 'Караңгы',
    themeSystem: 'Система'
  }
})
