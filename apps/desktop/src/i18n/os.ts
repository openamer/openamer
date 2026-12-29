import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// os — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const os = defineLocale({
  common: {
    apply: 'Æрхæсс',
    back: 'Фæстæ',
    save: 'Æвæр',
    saving: 'Æвæрд цæуы…',
    cancel: 'Раздах',
    change: 'Баив',
    choose: 'Равзар',
    clear: 'Схаф',
    close: 'Бахгæн',
    collapse: 'Бафснай',
    confirm: 'Бæлвырд кæн',
    connect: 'Баст кæн',
    connecting: 'Баст кæны',
    continue: 'Дарддæр',
    copied: 'Копи æрцыд',
    copy: 'Копи',
    copyFailed: 'Копи нæ рауад',
    delete: 'Схуысс',
    docs: 'Документтæ',
    done: 'Æххæст',
    error: 'Рӕдыд',
    expand: 'Раст кӕнын',
    failed: 'Фӕлдыст',
    formatJson: 'JSON формат',
    free: 'Ӕнӕфед',
    loading: 'Ӕвгӕд…',
    notSet: 'Нӕ сӕвӕрд',
    refresh: 'Сфӕлхат кӕнын',
    remove: 'Айсын',
    replace: 'Аивын',
    retry: 'Байраг кӕнын',
    run: 'Кусын',
    send: 'Арвитын',
    set: 'Сӕвӕр',
    skip: 'Ахӕссын',
    update: 'Ног кӕнын',
    on: 'Бакӕнгӕ',
    off: 'Астӕнгӕ',
    tryHint: term => `Фӕлварут «${term}»`
  },
  fileMenu: {
    revealFileManager: 'Мидӕггаг папкӕ бакусын',
    revealInSidebar: 'Файлты бӕласы равдисын',
    copyPath: 'Фӕндаг копи кӕнын',
    copyRelativePath: 'Хӕстӕг фӕндаг копи кӕнын',
    rename: 'Ном ивын…',
    delete: 'Схалын',
    renameTitle: 'Ном ивын',
    renameLabel: 'Ног ном',
    deleteBody: 'Уый Trash-мӕ ацӕудзӕн — уымӕй йӕ фӕстӕмӕ ӕрбахӕссӕн ис.',
    pathCopied: 'Фӕндаг копи ӕрцыд',
    revealFinder: 'Finder-ы равдисын',
    revealExplorer: 'File Explorer-ы равдисын',
    deleteTitle: name => `Аппарут ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop цӕттӕ у',
    steps: {
      connectingGateway: 'Live Desktop-ы шлюзмӕ бастдзинад',
      loadingSettings: 'OpenAmer-ы параметртӕ ӕвзарын',
      loadingSessions: 'Фӕстаг сеанстӕ ӕвзарын',
      startingDesktopConnection: 'Desktop-ы бастдзинад райдайын',
      startingOpenAmerDesktop: 'OpenAmer Desktop райдайын…'
    },
    errors: {
      backgroundExited: 'OpenAmer-ы фоны процесс рацыд.',
      backgroundExitedDuringStartup: 'OpenAmer-ы фоны процесс райдайыны рӕстӕджы рацыд.',
      backendStopped: 'Backend стӕгмӕ ӕрцыд',
      desktopBootFailed: 'Desktop-ы райдайын нӕ рауад',
      gatewayConnectionLost: 'Шлюзимæ бастдзинад фесафт',
      gatewaySignInRequired: 'Шлюзмæ бацын хъæуы',
      ipcBridgeUnavailable: 'Десктоп IPC-хид нæй.'
    },
    failure: {
      title: 'OpenAmer нæ райдыдта',
      description:
        'Фоны шлюз нæ срæзыд. Дæлдæр равзар иу расткæныны къахдзæф. Ам ницы фесафы дæ ныхасдзинæдтæ кæнæ уаг.',
      remoteTitle: 'Дард шлюзмæ бацын хъæуы',
      remoteDescription:
        'Дæ дард шлюзы сесси аскъуыд. Бастдзинад сфидар кæнынмæ ногæй бац. Ам ницы фесафы дæ ныхасдзинæдтæ кæнæ уаг.',
      retry: 'Ногæй бакæс',
      repairInstall: 'Исталад сфидар кæн',
      useLocalGateway: 'Локал шлюзæй пайда кæн',
      gatewaySettings: 'Шлюзы уагтæ',
      back: 'Фæстæмæ',
      openLogs: 'Логтæ байгом кæн',
      repairHint: 'Сфидар кæнын установкæ ногæй бавæры æмæ ног машинæйы истæуы цалдæр минутты.',
      signOutAndSignIn: 'Рацæу æмæ бац',
      remoteFailureHint: 'Шлюзы URL æмæ бацыны уаг сбæрæг кæн Шлюзы уагты дæл, кæнæ локал шлюзмæ ахиз.',
      hideRecentLogs: 'Фæстаг логтæ басæтт',
      showRecentLogs: 'Фæстаг логтæ равдис',
      signedInTitle: 'Бацыд',
      signedInMessage: 'Дард шлюзмæ ногæй бастдзинад кæны…',
      signInIncompleteTitle: 'Бахизд нæ сæххæст',
      signInIncompleteMessage: 'Бахизы формæ æхгæд æрцыд, аутентификаци нæ фæци.',
      signInFailed: 'Бахизд нæ фæци',
      signInToRemoteGateway: 'Бахиз дарддæр шлюзмæ',
      identityProvider: 'дæ идентификацийы провайдер',
      remoteSignInHint: signInLabel =>
        `Лыстӕг кӕны ӕвӕрд дӕлдӕр браузеры сесси, стӕй бакӕны ${signInLabel}. Минавард серверон хаймӕ кусынмӕ раивыны тыххӕй пайда кӕнут бынӕттон шлюзӕй.`,
      signInWithProvider: provider => `Бахизут ${provider}-ы фӕрцы`
    },
    desktopBootFailedWithMessage: message => `Десктопы райдайӕн нӕ рауад: ${message}`
  },
  notifications: {
    region: 'Хъусынгæнинæгтæ',
    hide: 'Ауадзын',
    show: 'Равдисын',
    clearAll: 'Æппæт схафын',
    dismiss: 'Хъусынгæнинаг аппæрст кæнын',
    details: 'Детальтæ',
    copyDetail: 'Деталь копи кæнын',
    copyDetailFailed: 'Хъусынгæнинагы деталь копи кæнын нæ бантыст',
    backendOutOfDateTitle: 'Бэкенд зæронд у',
    backendOutOfDateMessage:
      'Дæ OpenAmer бэкенд зæронддæр у ацы desktop-версийæ æмæ гæнæн ис æмæ раст нæ куса. Сфидар кæн, цæмæй æмхуызон уой.',
    installMethodUnsupportedTitle: 'Савæрды метод æмбæлгæ нæ у',
    updateOpenAmer: 'OpenAmer сфидар кæн',
    updateReadyTitle: 'Сфидар кæнын æххæст у',
    seeWhatsNew: 'Кæс, цы ног ис',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-æн хъæуы ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs нæ бавæрдта API ключ (401).',
      gatewayAuthFailed: 'Шлюзы аутентификаци нæ рауад — сбæрæг кæн дæ API_SERVER_KEY.',
      methodNotAllowed:
        'Десктопон бэкенд нæ бавæрдта уыцы курдиат (405 Метод нæ хъæуы). Бафæлвæр OpenAmer Desktop ногæй сæвæрын.',
      microphonePermission: 'Микрофонмæ бар нæ радтой.',
      openaiRejectedApiKey: 'OpenAI нæ бавæрдта API ключ.',
      openaiTtsNeedsKey: 'OpenAI TTS хъæуы VOICE_TOOLS_OPENAI_KEY кæнæ OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `ОпенАИ API-ы дӕр нӕ райста (${status} нӕтӕригъӕд_апи_дӕр).`
    },
    voice: {
      configureSpeechToText: 'Дзургæйы текстмæ сæвæр, цæмæй пайда кæна хъæлæсон режимæй.',
      couldNotStartSession: 'Хъæлæсон сесси райдайын нæ рауад.',
      microphoneAccessDenied: 'Микрофонмæ бар нæ радтой.',
      microphoneConstraintsUnsupported: 'Ацы ифтонггæнæн микрофоны ограниченитæ нæ æхгæны.',
      microphoneFailed: 'Микрофон нæ куыста.',
      microphoneInUse: 'Микрофонæй ныридæгæн пайда кæны æндæр программæ.',
      microphonePermissionDenied: 'Микрофонмæ бар нæ радтой.',
      microphoneStartFailed: 'Микрофонæй запис райдайын нæ рауад.',
      microphoneUnsupported: 'Ацы æххæстгæнæг микрофонæй запис нæ æхгæны.',
      noMicrophone: 'Микрофон не ссардæуыд.',
      noSpeechDetected: 'Дзурд нæ ссардæуыд.',
      playbackFailed: 'Хъæлæс кæнын нæ рауад.',
      recordingFailed: 'Хъæлæсон запис нæ рауад.',
      transcriptionFailed: 'Хъæлæсон транскрипци нæ рауад.',
      transcriptionUnavailable: 'Хъæлæсы транскрипци нырма нæй.',
      tryRecordingAgain: 'Ногæй аудиофыст бафæлвар.',
      unavailable: 'Хъæлæс нæй.'
    },
    native: {
      approvalTitle: 'Батæрх æмбæлы.',
      approveAction: 'Батæрх кæн.',
      rejectAction: 'Нæ батæрх кæн.',
      inputTitle: 'Бакæлæн æмбæлы.',
      inputBody: 'OpenAmer дæ дзуаппы æнхъæлмæ кæсы.',
      turnDoneTitle: 'OpenAmer фæци.',
      turnDoneBody: 'Дзуапп цæттæ у.',
      turnErrorTitle: 'Раунд нæ рауад.',
      backgroundDoneTitle: 'Фоны хъуыддаг фæци.',
      backgroundFailedTitle: 'Фоны хъуыддаг нæ рауад.',
      creditsTitle: 'Кредиттæ.'
    },
    more: count => `Ногдӕр ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ног ивд${count === 1 ? '' : 's'} ӕвӕрд у.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer-ы кредиттæ фæуыд.',
    fallbackMessage: 'Дæ аккаунты кредиттæ фæуыд. Дарддæр цæуынмæ кредиттæ бафтау.',
    openBilling: 'Биллинг гом кæн.',
    addCredits: 'Кредиттæ бафтау.',
    dismiss: 'Æрбафснай.',
    titleProvider: provider => `Кредиттӕ каст фӕци — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Фарсбаз басæтт.',
    showSidebar: 'Равдис фарс',
    search: 'Агур',
    searchTitle: 'Агур сесситæ, равдыстытæ æмæ архайдтæ',
    swapSidebarSides: 'Аив фарсы фарстæ',
    swapSidebarSidesTitle: 'Аив сесситы æмæ файлы браузеры фарстæ',
    hideRightSidebar: 'Басæтт рахиз фарс',
    showRightSidebar: 'Равдис рахиз фарс',
    muteHaptics: 'Хаптикæ басæтт',
    unmuteHaptics: 'Хаптикæ байгом кæн',
    openSettings: 'Сæвæрдтæ байгом',
    openStarmap: 'Мемори график байгом',
    openKeybinds: 'Клавиатурæйы фæрæзтæ',
    layoutEditor: 'Уаджы редактор',
    layoutEditorTitle: 'Ӕвӕрды редактор — ⌘-ӕн ӕмӕ ӕргомгӕнӕнӕй ӕвӕрд райдайӕнмӕ тӕхы',
    minimize: 'Чысыл кæнын',
    maximize: 'Стыр кæнын',
    closeWindow: 'Æхгæнын'
  },
  keybinds: {
    title: 'Клавиатурæйы фæрæзтæ',
    search: 'Агур фæрæзтæ…',
    rebind: 'Аив',
    reset: 'Стандартмæ сæвæр',
    resetAll: 'Æппæт сæвæр',
    pressKey: 'Клавишæ ныхас…',
    set: 'Сæвæр',
    categories: {
      composer: 'Фыссыны бынат',
      profiles: 'Профилтæ',
      session: 'Сесси',
      navigation: 'Навигаци',
      view: 'Уынд'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатурон хæццæтæ бахом кæнын',
      'nav.commandPalette': 'Командæты палитрæ бахом кæнын',
      'nav.commandCenter': 'Командæты центр бахом кæнын',
      'nav.settings': 'Бæрæггæнæнтæ бахом кæнын',
      'nav.profiles': 'Профилтæ бахом кæнын',
      'nav.skills': 'Дæсныдзинæдтæ бахом кæнын',
      'nav.messaging': 'Хабæрттæ бахом кæнын',
      'nav.artifacts': 'Артефакттæ бахом кæнын',
      'nav.cron': 'Плангонд куыстытæ бахом кæнын',
      'nav.agents': 'Агенттæ бахом кæнын',
      'session.new': 'Ног сесси',
      'session.newTab': 'Ног сесси таб',
      'session.newWindow': 'Ног рæт',
      'session.next': 'Иннæ сесси',
      'session.prev': 'Раздæры сесси',
      'session.slot.1': 'Фæстаг сесси 1-мæ аив',
      'session.slot.2': 'Фæстаг сесси 2-мæ аив',
      'session.slot.3': 'Фæстаг сесси 3-мæ аив',
      'session.slot.4': 'Фæстаг сесси 4-мæ аив',
      'session.slot.5': 'Фæстаг сесси 5-мæ аив',
      'session.slot.6': 'Фæстаг сесси 6-мæ аив',
      'session.slot.7': 'Фæстаг сесси 7-мæ аив',
      'session.slot.8': 'Фæстаг сесси 8-мæ аив',
      'session.slot.9': 'Фæстаг сесси 9-мæ аив',
      'session.focusSearch': 'Сесситæ агур',
      'session.togglePin': 'Ныры сесси æвæр / сис',
      'workspace.newWorktree': 'Ног кусæн бæлас',
      'composer.focus': 'Композермæ фокус',
      'composer.modelPicker': 'Модель æвзарæн байгом кæн',
      'composer.voice': 'Зæллаг ныхас райдай / æрлæуу',
      'view.toggleSidebar': 'Сесситы фарс аив',
      'view.toggleRightSidebar': 'Файлыты браузер аив',
      'view.toggleReview': 'Бæлвырдгæнæн панель аив',
      'view.showFiles': 'Файлыты браузер равдис',
      'view.showTerminal': 'Терминал æвдисын/басæттын',
      'view.newTerminal': 'Ног терминал',
      'view.nextTerminal': 'Иннæ терминал',
      'view.prevTerminal': 'Раздæры терминал',
      'view.closeTerminal': 'Терминал æхгæнын',
      'view.terminalSelection': 'Терминалы æвзæрст композитормæ æрвитын',
      'view.closeTab': 'Таб æхгæнын',
      'view.reopenTab': 'Æхгæд таб байгом кæнын',
      'view.flipPanes': 'Фарс панелы фарстытæ аивын',
      'appearance.toggleMode': 'Рухс / тар аивын',
      'profile.default': 'Стандартон профилмæ аивын',
      'profile.switch.1': 'Профил 1-мæ аивын',
      'profile.switch.2': 'Профил 2-мæ аивын',
      'profile.switch.3': 'Профил 3-мæ аивын',
      'profile.switch.4': 'Профил 4-мæ аивын',
      'profile.switch.5': 'Профил 5-мæ аивын',
      'profile.switch.6': 'Профил 6-мæ аивын',
      'profile.switch.7': 'Профил 7-мæ аивын',
      'profile.switch.8': 'Профил 8-мæ аивын',
      'profile.switch.9': 'Профил 9-мæ аивын',
      'profile.switch.10': '10-æм профилмæ аив',
      'profile.switch.11': '11-æм профилмæ аив',
      'profile.switch.12': '12-æм профилмæ аив',
      'profile.switch.13': '13-æм профилмæ аив',
      'profile.switch.14': '14-æм профилмæ аив',
      'profile.switch.15': '15-æм профилмæ аив',
      'profile.switch.16': '16-æм профилмæ аив',
      'profile.switch.17': '17-æм профилмæ аив',
      'profile.switch.18': '18-æм профилмæ аив',
      'profile.next': 'Иннæ профил',
      'profile.prev': 'Раздæры профил',
      'profile.toggleAll': 'Æппæт профилты уынд аив',
      'profile.create': 'Профил скæн',
      'composer.send': 'Хабар рарвит',
      'composer.newline': 'Ног рæнхъ бахæсс',
      'composer.steer': 'Цæуæг раундмæ разамынд ратт',
      'composer.queue': 'Хабар рæнхъмæ бавæр',
      'composer.sendQueued': 'Рæнхъы иннæ раунд рарвит',
      'composer.mention': 'Файлтæ, папкæтæ, URL-тæм ссылкæ',
      'composer.slash': 'Слэш-командæты палитрæ',
      'composer.help': 'Тагъд æххуыс',
      'composer.history': 'Поповер / историйы цикл',
      'composer.cancel': 'Поповер æхгæн · æххæстгæнæн ныууадз'
    },
    subtitle: open => `Басут ӕвиппайды ӕмгъуыдмӕ, цӕмӕй ӕй раивут · ${open} ногӕй байгом кӕны ацы панель.`,
    conflictWith: label => `«${label}»-имæ дæр баст у`
  },
  language: {
    label: 'Æвзаг',
    description: 'Равзар десктопон интерфейсы æвзаг.',
    saving: 'Æвзаг хадзы…',
    saveError: 'Æвзаджы ивд нæ рауад',
    switchTo: 'Æвзаг аив',
    searchPlaceholder: 'Æвзæгтæ агурын…',
    noResults: 'Æвзæгтæ нæ ссардæуыд'
  },
  settings: {
    closeSettings: 'Параметртæ æхгæн',
    exportConfig: 'Конфиг экспорт кæн',
    importConfig: 'Конфиг импорт кæн',
    resetToDefaults: 'Стандарттæм æрæвæр',
    resetConfirm: 'Æппæт параметртæ OpenAmer-ы стандарттæм æрæвæрын?',
    exportFailed: 'Экспорт нæ рауад',
    resetFailed: 'Æрæвæрын нæ рауад',
    nav: {
      providers: 'Провайдертæ',
      providerAccounts: 'Аккаунттæ',
      providerApiKeys: 'API ключтæ',
      providerCustomEndpoints: 'Хи æндпоинттæ',
      gateway: 'Шлюз',
      apiKeys: 'Инструменттæ æмæ кълючтæ',
      keybinds: 'Клавиатурæйы фæрæзтæ',
      keysTools: 'Инструменттæ',
      keysSettings: 'Уагдæттæ',
      archivedChats: 'Архивгонд чаттæ',
      about: 'Тыххæй',
      billing: 'Биллинг',
      notifications: 'Хабæрттæ',
      plugins: 'Плагинтæ',
      mcp: 'MCP',
      groups: {
        chat: 'Чат æмæ дзуаппытæ',
        connect: 'Бацæуад æмæ дæгътæ',
        behavior: 'Архайд',
        surface: 'Интерфейс',
        system: 'Системæ'
      },
      appearanceViews: {
        display: 'Экран',
        language: 'Æвзаг',
        pet: 'Æмгар',
        theme: 'Темæ'
      },
      modelViews: {
        main: 'Сæйраг модель',
        fallback: 'Резервон моделтæ',
        auxiliary: 'Æххуысгæнæг моделтæ',
        subagents: 'Дæллаг агенттæ',
        moa: 'Агентты æмбаст'
      }
    },
    plugins: {
      title: 'Десктоп плагинтæ',
      blurb:
        'UI фæрæзтæ ацы программæмæ æвæрд æрцыдысты — рауагъдимæ иумæ, кæнæ desktop-plugins фолдермæ æвæрд (OpenAmer кæй фыссы, уыдон дæр). Æхгæнын плагин кустæй рагæй æвзæры æмæ ногæй кустмæ куы рауайа, уæд дæр баззайы.',
      openFolder: 'Плагинты фолдер байгом кæн',
      rescan: 'Ногæй скан кæн',
      reveal: 'Файлы менеджеры равдис',
      enable: 'Байгом кæн',
      disable: 'Æхгæн кæн',
      failed: 'фæкъуылымпы',
      empty: 'Десктопон плагинтæ нæма æвæрд æрцыдысты.',
      kinds: {
        bundled: 'бастгонд',
        disk: 'дискыл',
        runtime: 'Куысты рæстæг'
      },
      count: n => `${n} æвæрд у`,
      manage: 'Агентты плагинаты уравнӕн'
    },
    notifications: {
      title: 'Хабæрттæ',
      intro:
        'Нативон десктопон хабæрттæ, æппæрццæг æпп-арты тосттæй. Уыдон иу компьютеры мидæг сты — алкæцы компьютер дæр йæхи уагæвæрдтæ хæссы.',
      enableAll: 'Хабæрттæ баиу',
      enableAllDesc: 'Сæйраг фадæн. Ацы ахицæн кæн, цæмæй дæлдæр æппæт хабæрттæ æнæхъус уой.',
      focusedHint: 'Æххæстгæныны хабæрттæ æрмæстдæр æрцæуынц, куы OpenAmer фоны у.',
      kinds: {
        approval: {
          label: 'Бар хъæуы',
          description: 'Командæ æнхъæлмæ кæсы, цæмæй æй барад кæнæ нымад кæн.'
        },
        input: {
          label: 'Бацисæн хъæуы',
          description: 'OpenAmer фарст бафарста кæнæ хъæуы пароль æви тайнæ.'
        },
        turnDone: {
          label: 'Дзуапп цæттæ',
          description: 'Раунд æххæст æрцыд, куы OpenAmer фоны уыд.'
        },
        turnError: {
          label: 'Раунд нæ фæрæзт',
          description: 'Раунд æххæст æрцыд рæдыдимæ.'
        },
        backgroundDone: {
          label: 'Фоны куыст æххæст æрцыд',
          description: 'Фоны терминалы командæ æххæст æрцыд.'
        },
        credits: {
          label: 'Кредиты хабæрттæ',
          description: 'Кредиттæм бафарст æрлæууыд кæнæ рацаразтæ.'
        }
      },
      test: 'Тестон хабардард рарвит',
      testTitle: 'OpenAmer',
      testBody: 'Хабардардтæ кусынц.',
      testSent: 'Тест рарвыст. Куы ницы фæзыны, уæд сбæрæг кæн ОС-ы хабардардты бартæ æмæ Focus/Do Not Disturb.',
      testUnsupported: 'Ацы системæ нæ дæтты хион хабардардтæ.',
      completionSoundTitle: 'Æххæсты зæл',
      completionSoundDesc: 'Агенты куыст æххæст куы вæййы, уæд зæлы. Равзар æрæвæрд æмæ йæ ацы ран фен.',
      completionSoundPreview: 'Разгляд'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Фæлгонц',
      workspace: 'Куысты бынат',
      safety: 'Æдасдзинад',
      memory: 'Зонды & Контекст',
      voice: 'Хъæлæс',
      advanced: 'Æвзаргæ'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop-ы тыххæй',
      config: 'Параметртæ агурын...',
      gateway: 'Шлюзы бастдзинад...',
      keys: 'API дӕлгӕтӕ агур...',
      mcp: 'MCP сервертӕ агур...',
      sessions: 'Архивгонд сесситӕ агур...'
    },
    appearance: {
      embedsTitle: 'Инлайн æмбæрзтæ',
      embedsDesc:
        'Хъæздыг разæвдисæнтæ æрбацæуынц æртыккаг сайттæй (YouTube, X, …). «Фæрсын» æвдисы бынатбаттæ, ыннæдæр куы бауадзай, уæдмæ; «Æдзух» сæ автоматиконæй æрбахæссы; «Аф» нысан кæны хуымæтæг æрвитæнтæ.',
      embedsAsk: 'Фæрсын',
      embedsAlways: 'Æдзух',
      embedsOff: 'Аф',
      product: 'Продукт',
      productDesc: 'Адæймагæн æхсызгон инструментты архайд, джыпп бæрæггæнæнтæимæ.',
      technical: 'Техникон',
      technicalDesc: 'Бахаф инструментты æцæг аргументтæ/рауæгъдтæ æмæ бындурон деталтæ.',
      themeTitle: 'Темæ',
      themeDesc: 'Æрмæстдæр æвæрæн палитрæтæ. Æвзæрст режим æвæрд æрцæуы сæрмæ.',
      installTitle: 'Сæвæр VS Code-йæ',
      installDesc:
        'Бахаф Marketplace-ы æрбадтыты id (зæгъæм, dracula-theme.theme-dracula), цæмæй йæ хуызонтемæ æвæрæн палитрæмæ раивтай.',
      installButton: 'Сæвæр',
      installing: 'Сæвæры…',
      installError: 'Уыцы темæ сæвæрæн нæ бантыст.',
      removeTheme: 'Темæ сис',
      importedBadge: 'Æрбахаст',
      pet: {
        title: 'Хæдзарон цæрæгой',
        intro:
          'Æрбафснай анимацион petdex-ы маскот, кæцы app-ы уæлæ лæууы æмæ реагир кæны, OpenAmer цы кæны, уымæ — зилы, куы æххæст кæнынц инструменттæ, бæргæ кæны æнтыстæй, хъынцъым кæны рæдыдтыты.',
        restartHint:
          'Питомецтæн хъæуы тагъд ногæй райдайæн — архайæг app райдыдта раздæр, ацы функцийæ æрбафтыды размæ. Рахиз æмæ OpenAmer ногæй гом кæн, стæй æрбаздæх ам.',
        on: 'Баст',
        off: 'Æбаст',
        scaleTitle: 'Ас',
        scaleDesc: 'Ив лæууæг маскоты ас. Æппæтæй æввахсдæр æрцæуы.',
        roamTitle: 'Зил',
        roamDesc: 'Бар ратт цæрæгойæн йæхæдæг зилын къæртты, куы æнæархайæг у, уæд.',
        chooseTitle: 'Равзар цæрæгой',
        chooseDesc: 'Иу равзарæн æй сæвæры (кæд хъæуы, уæд) æмæ йæ архайæг кæны.',
        searchPlaceholder: 'Агур цæрæгойтæ…',
        unreachable: 'petdex галереймæ бахизæн нæ разынди. Сбæрæг кæн дæ бастдзинад æмæ ацы фарс ногæй гом кæн.',
        installedTag: 'Сæвæрд',
        generatedTag: 'Арæзт',
        deleteBody: 'Ацы æнусонæй аныхъуылы цæрæгой — æй ногæй æрæвæрын нæ бон.',
        deleteConfirm: 'Аныхъуыл',
        renameTitle: 'Цæрæгойæн ном ив',
        renamePlaceholder: 'Дæ цæрæгойæн ном ратт',
        renameSave: 'Æвæр',
        noneAvailable: 'Ныртæккæ нæй цæрæгойтæ, кæцытæ баст кæнæн.',
        turnOnFailed: 'Питомецы активон кæнын нæ бафтыд.',
        turnOffFailed: 'Питомецы активон нæ кæнын нæ бафтыд.',
        noMatch: query => `«${query}»-имæ æрцæугæ хæдзарон цæрæгойтæ нæй.`,
        countCapped: (cap, total) => `Равдыст у ${cap} ${total}-ӕй — сӕ къаддӕр кӕнынӕн ныффысс.`,
        count: n => `${n} хæдзарон цæрæгой${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} скъӕф`,
        delete: name => `${name} сыхал`,
        deleteTitle: name => `${name} сыхалын?`,
        rename: name => `${name}-ы ном баив`,
        exportPet: name => `${name} экспорт кӕн`,
        adoptFailed: slug => `${slug} райсын нӕ бантыст`,
        uninstallFailed: slug => `${slug} скъӕфын нӕ бантыст`,
        renameFailed: slug => `${slug}-ы ном баивын нӕ бантыст`,
        exportFailed: slug => `${slug} экспорт кӕнын нӕ бантыст`
      },
      title: 'Фӕлгонц',
      intro:
        'Атӕ сты дӕсны равдысты фӕлгонцдӕттӕ. Режим контрол кӕны рухсдзинадӕй; тема контрол кӕны акценты палитрӕ ӕмӕ чаты ӕрмӕг стиль.',
      colorMode: 'Хуызы режим',
      colorModeDesc: 'Равзар фиксион режим кенӕ OpenAmer-ӕн бар ратт, цӕмӕ фӕдзурӕ системӕйы уагмӕ.',
      toolViewTitle: 'Кузӕнмӕ сидыны равдыст',
      toolViewDesc: 'Продукт бамбары кузӕнты ӕввӕрдтӕ; Техникаон равдысты ӕппӕт бацӕуӕн ӕмӕ рацӕуӕн.',
      uiScaleTitle: 'UI-ы масштаб',
      translucencyTitle: 'Рудзынгы рухсӕн',
      translucencyDesc: 'Дӕ дӕснӕ фенӕ ӕгас рудзынгы фӕрцы. Тӕккӕ macOS ӕмӕ Windows.',
      backdropTitle: 'Чаты фон',
      backdropDesc: 'Ныхасы фӕстӕ къаддзаг статуйы ныв.',
      uiScaleDesc: (percent: number) =>
        `Тексты æмæ æрхæсæнты ас сивыцы æппæт æфтуанты. Cmd/Ctrl +, - æмæ 0-имæ дæр кусы. Ныр: ${percent}%.`,
      embedsReset: (count: number) => `${count} сæйраг уавæрмæ ратæхын æнгъезы ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `«${profile}» профилæн бахызт у — алцы профил дæр йæхи темæ хæссы.`,
      installPlaceholder: 'рауадзæг.уæлæмхасæн',
      installed: name => `«${name}» æвæрд у.`,
      themeDescriptions: {
        cyberpunk: 'Неон зелен на чернӕм — матрицӕ терминал',
        ember: 'Хуыл зегрӕн ӕм бронзӕ — кузнӕ ӕмӕл',
        midnight: 'Тӕрӕк бӕстӕг-зӕгрӕн хӣтӕ сӕкӕт акцентӕ',
        mono: 'Цӕвӕг сӕрӕгъ — минимум ӕм тӕрӕк',
        openamer: 'Стекӕлӕ сӕрӕгъ ӕм OpenAmer бӕстӕг акцентӕ',
        'openamer-2026': 'Дымышджыг сӕргъӕн, цӕгъуыг фыцӕм, таблеткӕ-композитор — 2026-ӕм стандарт',
        slate: 'Хуи слейт кӕабдз — фокусӕм ӕм разработчики',
        'openamer-2027': 'Фæлтæрджын гæзæм канвас, обсидиан тар, иу цъæх сигнал — 2027 азы стандарт'
      },
      themeSearchPlaceholder: 'Ищы твои темæ-æмæй VS Code Marketplace-ы…',
      themeMarketplaceTag: 'VS Code Marketplace-æй'
    },
    modeOptions: {
      light: {
        label: 'Рухс',
        description: 'Дӕсны рухс ӕрмӕгтӕ'
      },
      dark: {
        label: 'Тар',
        description: 'Къаддзаг рухс кусӕн бынат'
      },
      system: {
        label: 'Системӕ',
        description: 'ОС-ы фӕлгонцмӕ фӕдзур'
      }
    },
    about: {
      heading: 'OpenAmer десктоп',
      versionUnavailable: 'Верси нæй',
      updates: 'Нывæрдтæ',
      checkNow: 'Ныр сбæрæг кæн',
      checking: 'Бæрæг кæны…',
      seeWhatsNew: 'Ног цы ис, уый фен',
      updateNow: 'Ныр нывæр',
      releaseNotes: 'Рауагъды фыстæгтæ',
      onLatest: 'Ды фæстаг версийы дæ.',
      installing: 'Ныр нывæрд æвæрд цæуы.',
      cantUpdate: 'Ацы билд апп-ы мидæгæй йæхи нывæрд кæнын нæ фæрæзта.',
      cantReach: 'Нывæрды сервермæ нæ бахæццæ.',
      tapCheck: 'Нывæрдтæ агурæн «Ныр сбæрæг кæн»-ыл зыл.',
      justNowSuffix: '· ныртæккæ',
      automaticUpdates: 'Автоматикон нывæрдтæ',
      automaticUpdatesDesc:
        'OpenAmer бэкграунды автоматикон æгъдауæй сбæрæг кæны нывæрдтæ æмæ дæ зонды кæны, кæд иу æвæрд æрцæуа.',
      never: 'никæд',
      justNow: 'ныртæккæ',
      version: value => `Верси ${value}`,
      updateReady: count => `Ног ноггӕнӕн цӕттӕ у (${count} ивд${count === 1 ? '' : 's'} йӕ мидӕг).`,
      lastChecked: age => `Фӕстаг фӕлвард: ${age}`,
      branchCommit: (branch, commit) => `Къабаз ${branch} · Фидаргонд ${commit}`,
      minAgo: count => `${count} минуты размӕ`,
      hoursAgo: count => `${count} сахаты размӕ`,
      daysAgo: count => `${count} боны размӕ`
    },
    config: {
      none: 'Нӕй',
      noneParen: '(нӕй)',
      builtinOnly: 'Бынатон ӕрмӕст',
      notSet: 'Нӕ ӕвӕрд',
      commaSeparated: 'Запятойӕй дихгонд нысаниуджытӕ',
      loading: 'OpenAmer-ы конфигураци бафтауын...',
      emptyTitle: 'Конфигураци кӕнын нӕй',
      emptyDesc: 'Ацы хайы нӕй фӕивгӕ параметртӕ.',
      failedLoad: 'Параметртӕ бафтауын нӕ рауад',
      autosaveFailed: 'Автохъахъхъӕнын нӕ рауад',
      imported: 'Конфигураци ӕрбахаст',
      invalidJson: 'JSON конфигураци нӕвӕрӕх',
      keepAwakeTitle: 'Компьютер фынӕй ма уадз',
      keepAwakeDesc:
        'Ацы машинӕ фынӕй ма уадз, цӕмӕй дӕргӕ кӕнӕ ӕхсӕвӕй ӕхсӕвмӕ цӕуӕг куыстытӕ дарддӕр цӕуой. Экран ма фӕлмӕн кӕнӕд.'
    },
    credentials: {
      pasteKey: 'Кӕрдӕг бавӕр',
      optional: 'Ӕнӕмӕнг',
      enterValueFirst: 'Фыццаг нысаниуаг бавӕр.',
      couldNotSave: 'Кредентиал хъахъхъӕнын нӕ рауад.',
      remove: 'Схафын',
      getKey: 'Кӕрдӕг райсын',
      saving: 'Æвæрын',
      pasteLabelKey: label => `${label}-ы дындз инӕвӕр`
    },
    envActions: {
      credentialActions: 'Креденциалон архайдтæ',
      manageInKeys: 'API дæргъты рæвдын',
      docs: 'Документтæ',
      hideValue: 'Нысаниуæг басæттын',
      revealValue: 'Нысаниуæг равдисын',
      replace: 'Ивын',
      set: 'Сæвæрын',
      clear: 'Сыгъдæг кæнын',
      actionsFor: label => `${label}-ӕн ӕмӕлттӕ`
    },
    gateway: {
      loading: 'Гейтуэйы уагдæттæ æвæрын...',
      unavailableTitle: 'Гейтуэйы уагдæттæ нæй',
      unavailableDesc: 'Десктопон IPC-хыд гейтуэйы уагдæттæ нæ равдисы.',
      title: 'Гейтуэйимæ бастдзинад',
      envOverride: 'Æрбадзауы ивд',
      intro:
        'OpenAmer Desktop йæхи локалон гейтуэй æвæры априори. Пайда кæн æддаг гейтуэйæй, кæд дæ фæнды ацы апп контрол кæна æвæрд OpenAmer-ы бэкенд æндæр машинæйы кæнæ æууæнды проксийы фæстæ. Равзар дæлдæр профиль, цæмæй йын уа йæхи æддаг хост.',
      appliesTo: 'Хауы',
      allProfiles: 'Æппæт профилтæ',
      defaultConnection: 'Априори бастдзинад алы профилæн, кæцынæн нæй йæхи ивд.',
      envOverrideTitle: 'Æрбадзауы ивддзаутæ ацы десктопон сесси контрол кæнынц.',
      envOverrideDesc:
        'Аппæрст кæн OPENAMER_DESKTOP_REMOTE_URL æмæ OPENAMER_DESKTOP_REMOTE_TOKEN, цæмæй пайда кæнай дæлдæр æвæрд уагимæ.',
      modeTitle: 'Бастдзинады режим',
      localTitle: 'Локалон шлюз',
      localDesc: 'Локалон хостыл приватон OpenAmer бэкенд байгом кæн. Уый стандартон у æмæ офлайн кусы.',
      inheritTitle: 'Стандартон шлюз пайда кæн',
      inheritDesc: 'Ацы профилы ивд раппæрст кæн æмæ стандартон бастдзинад пайда кæн.',
      remoteTitle: 'Дард шлюз',
      remoteDesc: 'Ацы десктопон оболочкæ баст кæн дард OpenAmer бэкендимæ.',
      remoteAuthHint:
        'Хостингон шлюзтæ пайда кæнынц OAuth кæнæ архайæджы ном æмæ пароль; хи-хостонтæ та сессион токен пайда кæнæн ис.',
      cloudDesc: 'Иу хатт OpenAmer Cloud-мæ бахиз æмæ дæ аккаунты агенттæй равзар — URL бафтауæн нæй.',
      cloudSignIn: 'OpenAmer Cloud-мæ бахиз',
      cloudSignedIn: 'Бахизтæ OpenAmer Cloud-мæ',
      cloudNeedsSignIn: 'OpenAmer Cloud-мæ бахиз, цæмæй дæ аккаунты агенттæ ссаруай.',
      cloudSignedInDesc: 'Бахизтæ. Дæлдæр агент равзар; сессион автоматиконæй ног кæны.',
      cloudAgentsTitle: 'Дæ агенттæ',
      cloudOrgPickerTitle: 'Организаци равзар',
      cloudOrgSelect: 'Равзар',
      cloudOrgChange: 'Организаци ив',
      cloudLoadingAgents: 'Дæ агенттæ æвдухынц…',
      cloudNoAgents: {
        before: 'Ацы аккаунты агенттæ не ссардæуыд. Сфæлдис иу',
        linkText: 'OpenAmer портал',
        after: ', уый фæстæ ног кæн.'
      },
      cloudRefresh: 'Ног кæн',
      cloudConnect: 'Баст кæн',
      cloudConnecting: 'Баст кæны…',
      cloudDiscoverFailed: 'Нæ бантыст дæ OpenAmer Cloud агенттæ сдзаг кæнын',
      cloudConnectFailed: 'Уыцы агентмæ баст кæнын нæ бантыст',
      cloudSignInFailed: 'OpenAmer Cloud-мæ бацыд нæ бантыст',
      cloudSignedOutTitle: 'OpenAmer Cloud-æй рацыд',
      cloudSignedOutMessage: 'OpenAmer Cloud-ы сесси сыгъдæг æрцыд.',
      cloudConnectedTitle: 'Баст æрцыд',
      cloudConnectedPill: 'Баст æрцыд',
      cloudAgentProvisioning: 'Цæттæ кæны…',
      remoteUrlTitle: 'Ремот URL',
      remoteUrlDesc: 'Базон URL ремоут дашборды бэкендæн. Пулы префикстæ дæр æххуыс кæнынц, зæгъæм /openamer.',
      probing: 'Ацы шлюз куыд аутентификаци кæны, уый бæрæг кæны…',
      probeError:
        'Ацы шлюзмæ нырмæ æрхæццæ нæ бантыст. Сбæрæг кæн URL — аутентификацийы метод куы раргом уа, уæд æвдисдзысты.',
      signedIn: 'Бацыд',
      signIn: 'Бацын',
      signOut: 'Рахиз',
      authTitle: 'Аутентификаци',
      authSignedInPassword: 'Ацы шлюз пайда кæны архайæджы ном æмæ паролæй. Ды бацыдтæ; сесси автоматиконæй ног кæны.',
      authSignedInOauth: 'Ацы шлюз пайда кæны OAuth. Ды бацыдтæ; сесси автоматиконæй ног кæны.',
      authNeedsPassword:
        'Ацы шлюз пайда кæны архайæджы ном æмæ паролæй. Бацæу, цæмæй ацы десктопон программæ авторизацигонд æрцæуа.',
      tokenTitle: 'Сессион токен',
      tokenDesc: 'Дашборды сессион токен, REST æмæ WebSocket-мæ бацынæн. Афтидæй ныууадз, цæмæй æвæрд токен баззайа.',
      savedToken: 'Æвæрд',
      pasteSessionToken: 'Сессион токен сæвæр',
      testRemote: 'Ремот тест кæн',
      saveForRestart: 'Æвæр иннæ райдайæнмæ',
      saveAndReconnect: 'Æвæр æмæ ногæй баст',
      diagnostics: 'Диагностикæ',
      diagnosticsDesc: '`desktop.log` равдис дæ файлон менеджеры — пайдайаг у, шлюз куы нæ райдайа.',
      openLogs: 'Логтæ бахæсс',
      incompleteTitle: 'Ремот шлюз æнæххæст',
      incompleteSignIn: 'Ремот URL бафысс æмæ бацæу, ремотмæ раивыны размæ.',
      incompleteToken: 'Ремот URL æмæ сессион токен бафысс, ремотмæ раивыны размæ.',
      incompleteSignInTest: 'Ремот URL бафысс æмæ бацæу, тест кæныны размæ.',
      incompleteTokenTest: 'Ремот URL æмæ сессион токен бафысс, тест кæныны размæ.',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Хост-алиас ~/.ssh/config-æй, кæнæ «Хиæд» — йæ хиæд ныффысс.',
      sshHostCustom: 'Хиæд (руками бафысс)…',
      sshUserTitle: 'Пайдагæг',
      sshUserDesc: 'Афтид = ~/.ssh/config кæнæ дæ ныры пайдагæг.',
      sshUserPlaceholder: '~/.ssh/config-æй',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Афтид = 22 кæнæ ~/.ssh/config-ы порт.',
      sshKeyTitle: 'Идентификацийы файл',
      sshKeyDesc: 'Хиæд ключы фæндаг. Афтид = ssh-agent кæнæ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-ы фæндаг (опционал)',
      sshOpenAmerPathDesc: 'Æддæг openamer бинарон файлы æнæхъæн фæндаг. Афтид = автоматиконæй бæрæн.',
      sshOpenAmerPathPlaceholder: 'Автоматиконæй бæрæн',
      sshTestConnection: 'SSH тест',
      sshConnect: 'Баст кæн',
      sshButtonsHint:
        'Æвæрд бавæрд цæуы иннæ хатт программæ байгом кæныны рæстæг. Баст кæн ныр бастдзинад ногæй саразы.',
      sshIncompleteHost: 'Баст кæныны размæ SSH-хост бафысс.',
      sshErrUnreachable: 'Уыцы хостмæ SSH-æй бахæццæ нæ фæрæзтæн. Сбæрæг кæн хост, порт æмæ дæ сеть.',
      sshErrAuth:
        'SSH-ы аутентификаци нæ рауæд. Дæ ключ ssh-agent-мæ бавæр (ssh-add) кæнæ ~/.ssh/config-ы IdentityFile сæвæр — OpenAmer ssh-ы интерактивонæй нæ архайы.',
      sshErrHostKey:
        'Хосты ключ ФÆИВТЫД, ды кæд фæстаг хатт бастдзинад сарæзтай. Бæрæг кæн, æмæ уый æнхъæлддзаг у, стæй ssh-keygen -R <host> æххæст кæн æмæ ногæй баст кæн.',
      enterUrlFirst: 'Фыццаг æдде URL бафысс.',
      restartingTitle: 'Шлюзы бастдзинад ногæй райдайы',
      savedTitle: 'Шлюзы параметртæ хъахъхъæд æрцыдысты',
      restartingMessage: 'OpenAmer Desktop хъахъхъæд параметртæй ногæй бастдзинад сараздзæн — оболочкæ гомæй баззайы.',
      savedMessage: 'Иннæ хатт райдайынæн хъахъхъæд æрцыд.',
      reachableTitle: 'Æдде шлюз балæууæн у',
      signedOutTitle: 'Рацыд',
      signedOutMessage: 'Æдде шлюзы сесси сыгъдæг æрцыд.',
      failedLoad: 'Шлюзы параметртæ бахæссын нæ бантыст',
      signInFailed: 'Бахизын нæ бантыст',
      signOutFailed: 'Рацыд нæ бантыст',
      testFailed: 'Æдде шлюзы тест нæ бантыст',
      applyFailed: 'Шлюзы параметртæ æвæрын нæ бантыст',
      saveFailed: 'Шлюзы параметртæ хъахъхъæнын нæ бантыст',
      sshTitle: 'SSH-æй бастдзинад саразын',
      sshDesc:
        'OpenAmer æдде SSH-йæ райдайы æмæ ацы программæмæ туннелæй æрбаст æрцæуы — дæхæдæг ницы райдайын кæнæ раргом кæнын хъæуы. Хостмæ дæгъæлтæй куыстаг SSH-бастдзинад хъæуы.',
      sshTrustHint: 'Фыццаг равдыст хост-дæгъæл æууæнды æмæ фиксиргонд у; фæстæдæр ивддзинæдтæ æхгæдæй фæцæуынц.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, кæнæ Host-алиас ~/.ssh/config-æй.',
      sshHostPick: 'Хост равзар…',
      sshErrNotInstalled:
        'OpenAmer дард хостмæ нæ сæвæрд æрцыд. Æй уым сæвæрут (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) кæнæ OpenAmer-ы фæндаг сæвæрут.',
      sshErrPlatform:
        'Дард платформæ æххуыс нæ кæны. OpenAmer Desktop SSH режим æххуыс кæны Linux, macOS æмæ Windows дард хосттæн.',
      sshErrTimeout: 'SSH бастдзинад тайм-аут радта. Хост, æвæццæгæн, æнæбары кæнæ æнкъарæны ис.',
      sshErrUpdateRequired: 'OpenAmer дард хостæй ногдзау кæнут, Desktop SSH-æй бастдзинадæй размæ.',
      sshErrUnknown: 'SSH бастдзинад нæ бантыст.',
      profileConnection: profile =>
        `Бастдзинад пайда кӕны ӕрмӕстдӕр уӕд, ӕмӕ «${profile}» активон профиль у. Йӕ хицӕн арӕзт сыхалынӕн бавзар «Стандартон шлюзӕй пайда кӕнын».`,
      cloudTitle: 'OpenAmer Мигъ',
      cloudSignInTitle: 'OpenAmer Мигъ',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `Баст у ${name}-имӕ.`,
      cloudStatusLabel: status => `Уавӕр: ${status}`,
      signInWith: provider => `Бахиз ${provider}-ы фæрцы`,
      authNeedsOauth: provider =>
        `Ацы шлюз OAuth-æй пайда кæны. Бахиз ${provider}-ы фæрцы, цæмæй ацы дæстопы æвæрдæн бар раттай.`,
      existingToken: value => `Иуæй ис токен ${value}`,
      connectedTo: (baseUrl, version) => `Баст у ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-мæ`,
      sshReachable: (host, platform) => `Хæццæг у: ${host} (${platform}) — OpenAmer ссард æрцыд`
    },
    mcp: {
      reloadFailed: 'MCP ногӕй ӕвзарын нӕ бантыст',
      savedTitle: 'MCP-сервер ӕвӕрд',
      newServer: 'Ног сервер',
      reload: 'MCP ногӕй ӕвзарын',
      reloading: 'Ногӕй ӕвзарын...',
      emptyTitle: 'MCP-сервертӕ нӕй',
      emptyDesc: 'MCP-мизандтӕ равдисынӕн бафтау stdio кӕнӕ HTTP сервер.',
      disabled: 'ӕхгӕд',
      editServer: 'Сервер ивын',
      name: 'Ном',
      serverJson: 'Серверы JSON',
      remove: 'Схафын',
      saveServer: 'Сервер ӕвӕрын',
      test: 'Бастдзинад фӕлварын',
      testing: 'Фӕлварын...',
      testFailed: 'Бастдзинад нӕ бантыст',
      tabServers: 'Сервертӕ',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP-каталог ӕвзарын...',
      catalogLoadFailed: 'MCP-каталог ӕвзарын нӕ бантыст',
      loading: 'MCP сервертæ æвæрын...',
      failedLoad: 'MCP конфигураци æвæрын нæ бантыст',
      nameRequiredTitle: 'Ном хъæуы',
      nameRequiredMessage: 'Ацы MCP серверæн конфигурацийы ключ раттут.',
      objectRequired: 'Серверы конфигураци хъуамæ уа JSON объект',
      invalidJson: 'Нæ раст MCP JSON',
      saveFailed: 'Сæвæрын нæ бантыст',
      removeFailed: 'Схафын нæ бантыст',
      gatewayUnavailableTitle: 'Гейтвей нæ ис',
      gatewayUnavailableMessage: 'Гейтвеймæ ногæй бастут, MCP ногæй æвæрынмæ размæ.',
      reloadedTitle: 'MCP инструменттæ ногæй æвæрд æрцыдысты',
      reloadedMessage: 'Ног инструментты схемæтæ ног хатттæм архайынц.',
      catalogEmpty: 'Каталогы записьтæ нæй',
      catalogInstalled: 'Æрæвæрд',
      catalogEnabled: 'Æххæстгонд',
      catalogNeedsInstall: 'Аразын хъæуы',
      catalogInstall: 'Æрæвæрын',
      catalogInstalling: 'Æрæвæрд цæуы...',
      catalogEnvRequired: 'Æрæвæрын размæ хъæугæ нывæзтæ бафыссут.',
      statusConnecting: 'Æрхæцын…',
      statusNeedsAuth: 'Аутентификаци хъæуы',
      statusError: 'Рæдыд',
      statusOff: 'Æхгæд',
      allServers: 'Æппæт сервертæ',
      authenticatedTitle: 'Аутентификацигонд',
      waitingForBrowser: 'Браузермæ æнхъæлмæ кæсæм…',
      authenticate: 'Аутентификаци кæнын',
      unsavedConnect: 'Æфсæст нæу — бастдзинад скæнынмæ mcp.json бафсæстут.',
      noOutput: 'Рауагъд нæй ма.',
      savedMessage: name => `${name} кусы MCP ногæй æрзилыны фæстæ.`,
      testOk: count => `Баст у — ${count} къуыстгæрз${count === 1 ? '' : 's'} хæццæг у`,
      enableServer: name => `Бакæн ${name}`,
      disableServer: name => `Ахæц ${name}`,
      serverEnabled: name => `${name} баконд у — ног сеанстæн кусы.`,
      serverDisabled: name => `${name} ахæст у — ног сеанстæн кусы.`,
      toggleFailed: name => `${name}-ы уавæр ивын нæ бантыст`,
      catalogInstallStarted: name => `${name} æвæрд цæуы... Фæуыны фæстæ ног сесситы кусы.`,
      catalogInstallFailed: name => `${name} æвæрын нæ бантыст`,
      catalogEnvPrompt: name => `${name}-æн авторизацийы рардтæ хъæуы`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} куыстмæ хаст у`,
      authenticatedMessage: (server, count) => `${server}: ${count} фæрæзы`,
      enableTool: tool => `${tool} куыстмæ хæссын`,
      disableTool: tool => `${tool}-йы куыст ауромын`
    },
    keys: {
      loading: 'API ключытæ æмæ бæрæггæнæнтæ æвæрын...',
      failedLoad: 'API ключытæ æвæрын нæ бантыст',
      empty: 'Ацы категорийы нысангонд ницы ис.'
    },
    model: {
      loading: 'Моделы конфигураци æрхæссын...',
      appliesDesc: 'Ног сеанстæм хауы. Активон чат тагъд аивынмæ композеры модел æвзарæнмæ спайда кæнут.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Æвæрд цæуы...',
      defaultsLabel: 'Æвæрдтæ',
      reasoning: 'Хъуыдыдзинад',
      reasoningOff: 'Æнæархайд',
      defaultsFailed: 'Моделы æвæрдтæ нæ бафснайдæуыдысты',
      auxiliaryTitle: 'Æххуысгæнæг моделтæ',
      resetAllToMain: 'Æппæт сæйрагмæ раздæхын',
      auxiliaryDesc: 'Æххуысгæнæг хæстæ æвæрдмæ гæсгæ архайынц сæйраг модельыл. Ивынæн алкæцы хæсæн дæхи модель æвæр.',
      setToMain: 'Сæйрагмæ æвæрын',
      change: 'Ивын',
      autoUseMain: 'авто · пайда кæнын сæйраг модель',
      providerDefault: '(провайдеры æвæрд)',
      fallbackAdd: 'Резервон æфтауын',
      fallbackEmpty: 'Резервон модельтæ нæй — æвæрд модель пайда кæны, ыннæй куы нæ фæцæуа.',
      notInCatalog: 'ацы провайдеры модельты номхыгъды нæй — нывæндтæ резервмæ фæстæмæ рацæуынц.',
      tasks: {
        vision: {
          label: 'Визуал',
          hint: 'Нывы анализ'
        },
        web_extract: {
          label: 'Вебæй раргом',
          hint: 'Фарсы бафхæрд'
        },
        compression: {
          label: 'Компресси',
          hint: 'Контекст компакци'
        },
        skills_hub: {
          label: 'Хъуыддæгты центр',
          hint: 'Хъуыддаг агурын'
        },
        approval: {
          label: 'Бауагъд',
          hint: 'Фæрæзджын авто-бауагъд'
        },
        mcp: {
          hint: 'MCP мигæнæнты рарвыст',
          label: 'MCP'
        },
        title_generation: {
          label: 'Сæргъы генераци',
          hint: 'Сесситы сæргътæ'
        },
        curator: {
          label: 'Куратор',
          hint: 'Хъуыддæгты пайдайы æркаст'
        }
      },
      moaDesc:
        'Нымайтæ пресеттæ настрани, кӕтӕрӕн моделлæ хуись у «Mixture of Agents» провайдеры асты. Агрегатор — ныббæр модел: у него иу æрвæзаг фыцӕм, иу-иуæг табухæгæй, и сӕвгъуыр хуидгӕни у биллинг ег провайдеры.',
      staleAux: (count, names, provider) =>
        `${count} æххуысгæнæг хæслæвæрд ${count === 1 ? '' : 's'} (${names}) ноджы архайы ${provider}-ы, нæ дæ сæйраг модель.`,
      otherProviders: 'ӕмдæ провайдертæ',
      setDefault: 'Тауиагъуы',
      addPreset: 'Пресета бадтæ',
      addReference: 'Нысоувæг модел бадтæ',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Аккаунт баст кæнын',
      haveApiKey: 'API ключ дæр ис?',
      intro:
        'Абонементæй бахизын — копи кæнынæн API ключ нæй. OpenAmer браузеры бахизыны процесс дæуæн аразы, ацы программæйы.',
      connected: 'Баст',
      collapse: 'Бафснайын',
      connectAnother: 'Æндæр провайдер баст кæнын',
      otherProviders: 'Æндæр провайдертæ',
      disconnect: 'Бастдзинад сæттын',
      disconnectInTerminal: 'Бастдзинад аскъуынын (терминалы рахафыны командæ æххæст кæны)',
      removedTitle: 'Аккаунт рахаст æрцыд',
      noProviderKeys: 'Провайдерты API-ключтæ нæй.',
      searchKeys: 'Провайдертæ агурын…',
      noKeysMatch: 'Дæ агуырдмæ провайдертæ нæ ссардæуы.',
      localEndpoint: {
        title: 'Локалон / хæдбар ендпоинт',
        description: 'OpenAmer сæвæр æникид OpenAI-совместим ендпоинтмæ (Zyphra, vLLM, llama.cpp, Ollama, æмæ æндæртæ).'
      },
      loading: 'Провайдертæ æвзарын...',
      removeConfirm: provider => `${provider} аппарын?`,
      removeExternalGeneric: provider => `${provider} йæхи CLI-йæ æрвынавд цæуы — уым æй аппарут.`,
      removeKeyManaged: provider => `${provider} API-йы ключæй æрвынавд у. Æй аппарут «API-йы ключтæ»-йæ.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} аиувæзын? Авторизацийы рардтæ сыхалынæн терминалы «${command}» æххæстгонд цæудзæн.`,
      removeTerminalRunning: provider => `Терминалы ${provider} ӕхгӕнынад ӕххӕст кӕнын…`,
      removedMessage: provider => `${provider} аппӕрст ӕрцыд.`,
      failedRemove: provider => `${provider} аппарын нӕ бантыст`
    },
    sessions: {
      loading: 'Архивгонд сесситæ æвзарын…',
      archivedTitle: 'Архивгонд сесситæ',
      emptyArchivedTitle: 'Архивгонд ницы',
      emptyArchivedDesc: 'Ныхас архив кæн, цæмæй æй ам æмбæхсай.',
      unarchive: 'Архивæй ракæнын',
      deletePermanently: 'Æнæгъæлæн фесафын',
      restored: 'Æрæвæрд æрцыд',
      autoArchiveTitle: 'Зæронд ныхæстæ автоархив кæнын',
      autoArchiveDesc:
        'Автоматиконæй архив кæн ныхæстæ, кæцытыл дæргъвæтин рæстæг ницы сарæзтай. Æрцавд ныхæстæ никуы архивгонд æрцæуынц, æмæ ницы фесафы — архивгонд ныхæстæ ам æрбацæуынц.',
      autoArchiveDaysLabel: 'Архив кæнын фæстæ',
      autoArchiveDaysUnit: 'æнæархайды бонтæ',
      autoArchiveFailed: 'Автоматикон архив нӕ феивта',
      defaultDirTitle: 'Проекты стандартон папкӕ',
      defaultDirDesc:
        'Ног сесситӕ райдайынц ацы папкӕйӕ, иннӕ равзарынмӕ. Хомагон директори пайда кӕнынӕн ӕй ӕнӕӕвӕрдӕй ныууадз.',
      change: 'Ивын',
      choose: 'Равзарын',
      clear: 'Сыгъдӕ',
      notSet: 'Нӕ ӕвӕрд',
      failedLoad: 'Архивон сесситӕ нӕ бауадзыд',
      unarchiveFailed: 'Архивӕй рахӕссын нӕ рауад',
      deleteFailed: 'Сӕттын нӕ рауад',
      updateDirFailed: 'Стандартон папкӕ нӕ феивта',
      clearDirFailed: 'Стандартон папкӕ нӕ сыгъдӕ кодта',
      archivedIntro:
        'Архивгонд чӕттӕ фарсы панелӕй ӕмбӕхст сты, фӕлӕ сӕ ӕппӕт фыстӕгтӕ хъахъхъӕнынц. Чӕт архивмӕ бахӕссыны тыххӕй ыл фарсы панелы Ctrl/⌘ ӕрцауынӕй ӕркъул кӕн.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `«${title}» ӕнӕздахгӕ аппарын? Ацы ӕххӕстгонд ӕрмӕг фӕстӕмӕ нӕ раздахӕн ис.`,
      defaultDirUpdated:
        'Проекты папкӕйы стандартон равзӕрст ноггонд ӕрцыд — йӕ фӕлгонцгӕнӕны тыххӕй райдай ног чӕт (Ctrl/⌘+N)',
      defaultsTo: label => `Стандартонӕй — ${label}.`
    },
    toolsets: {
      noProviderOptions:
        'Ацы инструментты æмбырдæн провайдеры варианттæ нæй — æй æххуысгæнæг кæн, уæд уый дæ ныры æрæвæрдимимæ кусы.',
      noProviders: 'Ацы инструментты æмбырдæн ныр провайдертæ нæй.',
      ready: 'Цæттæ',
      needsSignIn: 'Бахиз хъæуы',
      needsSetup: 'Æрæвæрд хъæуы',
      openamerIncluded: 'OpenAmer-ы абонементы мидæг ис — активон кæнынæн OpenAmer Portal-мæ бахиз.',
      openamerAuthNeededTitle: 'OpenAmer Portal-мæ бахиз',
      openamerAuthSignIn: 'Бахиз',
      openamerAuthDoneTitle: 'OpenAmer Portal баст æрцыд',
      openamerAuthDoneMessage: 'Дæ абонементы бэкендтæ ныр активон сты.',
      openamerAuthFailed: 'OpenAmer Portal-мæ бахиз нæ фæци',
      noApiKeyRequired: 'API-ключ нæ хъæуы.',
      postSetupInstalledHint: 'Æрæвæрд æрцыд. Æрæвæрд ногæй æрмæстдæр исты фехæлд куы уа, уæд райдай.',
      postSetupRun: 'Æрæвæрд райдай',
      postSetupRerun: 'Æрæвæрд ногæй райдай',
      postSetupInstalled: 'Æрæвæрд æрцыд',
      postSetupRunning: 'Æрæвæрын…',
      postSetupStarting: 'Райдайын…',
      postSetupCompleteTitle: 'Æрæвæрд фæци',
      postSetupErrorTitle: 'Æрæвæрд рæдыдтытимæ фæци',
      loadingConfig: 'Конфигураци ӕвӕрын',
      savedTitle: 'Бӕрӕггӕнӕн ӕвӕрд',
      removedTitle: 'Бӕрӕггӕнӕн рахӕссӕд',
      set: 'Ӕвӕрд',
      notSet: 'Нӕ ӕвӕрд',
      selectedTitle: 'Провайдер равзӕрд',
      failedLoad: 'Тулы конфигураци нӕ бауадзыд',
      webCapabilityUnset: 'нæ æвæрд',
      webUseForSearch: 'Агуырдæн пайда кæнын',
      webUseForExtract: 'Рахатынæн пайда кæнын',
      webUsedForSearch: 'Агуырды бэкенд',
      webUsedForExtract: 'Рахатыны бэкенд',
      loadingModels: 'Моделлæты каталог æвзарæг...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Пайдайы',
      modelDefault: 'стандарт',
      modelInactiveHint: 'Фыццаг равзар ацы бэкенд, цæмæй ивай йæ модель.',
      modelSelectedTitle: 'Модель равзæрст',
      terminalBackend: {
        sectionTitle: 'Æххæсткæныны бэкенд',
        loading: 'Æххæсткæныны бэкендтæ бæрæг кæнын…',
        failedLoad: 'Терминалы бэкендтæ æвзарын нæ бантыст',
        ready: 'Цæттæ',
        needsSetup: 'Сæвæрд хъæуы',
        unavailable: 'Нæй',
        inUse: 'Пайдайы',
        selectedTitle: 'Бэкенд равзæрст',
        needsSetupHint: 'Ныр ацы бэкенд равзарæн ис — командæтæ нæ бакусдзысты, онг цæмæй сæвæрд æххæст уа.',
        selectedMessage: backend => `Терминалы командæтæ ныр ${backend}-ы фæрцы куыст кæнынц. Ног сеанстæм хъæуы.`,
        failedSelect: backend => `${backend} равзарын нæ бантыст`
      },
      savedMessage: key => `${key} ноггонд ӕрцыд.`,
      removedMessage: key => `${key} аппӕрст ӕрцыд.`,
      failedSave: key => `${key} бахъахъхъӕнын нӕ бантыст`,
      failedRemove: key => `${key} аппарын нӕ бантыст`,
      failedReveal: key => `${key} равдисын не ’рцыд`,
      removeConfirm: key => `${key} .env-æй сыхалын?`,
      selectedMessage: provider => `${provider} ныр актив у.`,
      failedSelect: provider => `${provider} равзарын не ’рцыд`,
      openamerAuthNeededMessage: provider =>
        `${provider} æвæрд у, фæлæ актив нæ рауыйдзæн, цалынмæ OpenAmer Порталмæ нæ бахизай.`,
      postSetupHint: step =>
        `Ацы бекенд æрмæст æнæрхъæн æвæрын домы (${step}). Ацы компьютеры кусы — æрцыдæй бирæ минут рацæуа.`,
      postSetupCompleteMessage: step => `${step} æвæрд у.`,
      postSetupErrorMessage: step => `${step}-ы журнал бакæс.`,
      postSetupFailed: step => `${step}-ы æвæрд аразын не ’рцыд`,
      webSearchActive: backend => `Агурд: ${backend}`,
      webExtractActive: backend => `Ракæнын: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ныр вебы ${capability} æххæст кæны.`,
      failedSelectCapability: provider => `${provider} æвæрын нæ бантыст`,
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ног сеанстæм хъæуы.`,
      failedSelectModel: model => `${model} равзарын нæ бантыст`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Хиконд æндæпптæ',
      delete: 'Æндæпп схафын',
      emptyTitle: 'Хиконд æндæпптæ нæй',
      emptyDesc: 'Дæлдæр бафтау ОпенАИ-имæ æмбæлгæ æндæпп.',
      providerId: 'Провайдеры ID',
      endpointUrl: 'Æндæппы URL',
      defaultModel: 'Стандартон модель',
      apiKey: 'API дæгъ',
      useForNewChats: 'Ног чаттæн пайда кæн',
      discover: 'Дысконтæй моделтæ',
      newEndpoint: 'Нæвæг эндпойнт'
    },
    computerUse: {
      checking: 'Проверяем статус Computer Use…',
      installHint: 'Установите ниже бэкенд cua-driver, чтобы управлять этой машиной.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Состояние драйвера',
      ready: 'Computer Use готов. Попросите агента захватить программæ и пощёлкать мышью.'
    },
    uninstall: {
      dangerZone: 'Опаснæй зона',
      confirm: 'Подтвердите удаление',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только Chat GUI',
      guiDesc: 'Удалите эту настольнæй программæ. Агент OpenAmer, ваши конфигураци и чаттæ останутся.',
      guiConsequence: 'настольнæй Chat GUI (эта программæ и её данные)',
      liteTitle: 'Удалить GUI + агента, сохранить мои данные',
      liteDesc:
        'Удалите программæ и агента OpenAmer, но сохраните конфигураци, чаттæ и секреттæ для будущей переустановки.',
      liteConsequence: 'Chat GUI и агента OpenAmer (конфигураци, чаттæ и секреттæ сохраняются)',
      fullTitle: 'Удалить бæрæ',
      fullDesc:
        'Удалите программæ, агента и все пользовательскæй данные — конфигураци, чаттæ, запланированнæй задачæтæ, секреттæ, логтæ.',
      fullConsequence: 'БÆРÆ — Chat GUI, агент OpenAmer и все ваши конфигураци, чаттæ, секреттæ и логтæ'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог автопополнения',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма, до которой пополнять автоматически',
      turnOffQuestion: 'Отключить автопополнение?',
      turnOff: 'Отключить',
      disable: 'Активы кӕн',
      openVerification: 'Байу хуыз ыгӕх',
      dismiss: 'Хъурын',
      waiting: 'Байу хуызми сӕкӕт ӕххӕм…',
      verifyToContinue: 'Байу кӕн, дыргӕн ӕргӕвӕн',
      openPortal: 'Портал ыгӕх',
      currentPlan: 'Халӕг план',
      scheduled: 'Намӕргӕн',
      downgrade: 'План уимын кӕн',
      backToBilling: 'Тӕухӕммӕ ӕргӕвӕн',
      plans: 'Планӕ',
      noPlans: 'Халӕг иуӕгӕм план кӕн уимын ӕххӕм.',
      tryAgain: 'Фыцӕг ӕххӕм'
    },
    memoryProvider: {
      loadFailed: error => `Хӕмӕр хӣдӕдӕны настройкӕ ӕххӕм ыгӕлӕм: ${error}`,
      retry: 'Фыцӕг ӕххӕм',
      loading: 'Хӕмӕр хӣдӕдӕны настройкӕ ыгӕуинаг…',
      settingsTitle: label => `${label} настройкӕ`,
      pillSet: label => `${label} ӕмӕлгӕн`,
      pillUnset: label => `${label} ӕмӕлгӕн уины`,
      fullConfig: 'Пӕлӕг конфигураци…'
    }
  },
  skills: {
    tabSkills: 'Дæсныйæдтæ',
    tabToolsets: 'Фæрæзтæ',
    tabHub: 'Hub-ы фæлгæсын',
    all: 'Æппæт',
    searchSkills: 'Дæсныйæдтæ агурын...',
    searchToolsets: 'Фæрæзтæ агурын...',
    refresh: 'Дæсныйæдтæ ног кæнын',
    refreshing: 'Дæсныйæдтæ ног кæнынц',
    loading: 'Фадæттæ æвзарынц...',
    noSkillsTitle: 'Дæсныйæдтæ не ссардæуыд',
    noSkillsDesc: 'Бафæлвар уæрæхдæр агуырд кæнæ æндæр категори.',
    noToolsetsTitle: 'Фæрæзты æмбырдтæ не ссардæуыд',
    noToolsetsDesc: 'Бафæлвар уæрæхдæр агуырды фарст.',
    noDescription: 'Æвдыст нæй.',
    configured: 'Конфигурацигонд',
    needsKeys: 'Æхсæртæ хъæуы',
    visionModelHint:
      'Кæсыны функци пайда кæны дæ æххуыс моделы конфигурациæй — нывты фадæттæ кæмæ ис, уыцы модель æвзарынц уым, нæ алы провайдеры дæр ам.',
    visionModelLink: 'Кæсыны модель равзар Æвæрæнтæ → Моделтæ',
    skillsLoadFailed: 'Дæсныйæдтæ æвзарын нæ бантыст',
    toolsetsRefreshFailed: 'Мигæнæнты æмбырдтæ ног кæнын нæ бантыст',
    skillEnabled: 'Дæсныйад ифтонггонд',
    skillDisabled: 'Дæсныйад æхгæд',
    toolsetEnabled: 'Мигæнæнты æмбырд ифтонггонд',
    toolsetDisabled: 'Мигæнæнты æмбырд æхгæд',
    sortMostUsed: 'Æппæты арæхстдæр',
    sortMostUsedDesc: '↓ Æппæты арæхстдæр',
    sortLeastUsedAsc: '↑ Æппæты къаддæр архайдта',
    enableAll: 'Æппæт ифтонг кæнын',
    disableAll: 'Æппæт æхгæнын',
    disableUnused: 'Æнæархайдта æхгæнын',
    bulkNoChange: 'Ивын нæй.',
    provenance: {
      agent: 'Ахуыргонд',
      bundled: 'Бындурон',
      hub: 'Хаб'
    },
    changesApplyNewSessions: 'Ивдтытæ ног сесситæм хæцынц.',
    skillUpdated: 'Дæсныйад ноггонд',
    edit: 'Ивын',
    archive: 'Архив',
    skillArchivedTitle: 'Дæсныйад архивгонд',
    skillArchivedMessage: 'openamer curator restore-æй рафæлхат кæнынæн ис.',
    hub: {
      searchPlaceholder: 'Дæсныйады центр агур',
      search: 'Агур',
      searching: 'Агуры...',
      connectingHubs: 'Дæсныйады центртæм бастдзинад...',
      connectedHubs: 'Баст центртæ:',
      featured: 'Æвзæрст дæсныйæдтæ',
      landingHint: 'Агур центр, цæмæй фенай æвæринаг дæсныйæдтæ официалон индексæй, GitHub æмæ æхсæнады источниктæй.',
      noResults: 'Центры æмбæлон дæсныйæдтæ нæ ссардæуыд.',
      installed: 'Æвæрд',
      install: 'Æвæрын',
      installing: 'Æвæры...',
      uninstall: 'Айсын',
      uninstalling: 'Айсы...',
      updateAll: 'Æвæрдтытæ ног кæнын',
      updating: 'Ног кæны...',
      preview: 'Разбакаст',
      scan: 'Скан кæнын',
      scanning: 'Скан кæны...',
      close: 'Æхгæн',
      files: 'Файлтæ',
      noReadme: 'Ацы дæсныйадæн нæй SKILL.md-ы разæркаст.',
      trust: {
        builtin: 'бындурон',
        trusted: 'æууæнкджын',
        community: 'æхсæнад'
      },
      verdictSafe: 'Æдас',
      verdictCaution: 'Хъусдард',
      verdictDangerous: 'Тæссаг',
      policyAllow: 'Æвæрынæн бар',
      policyAsk: 'Æвæрынæй размæ сбæрæг кæн',
      policyBlock: 'Æвæрын политикæйæ æхгæд',
      noFindings: 'Æдасдзинады ссардтæ нæй.',
      updateStarted: 'Æвæрд дæсныйæдты ног кæнын...',
      actionFailed: 'Дæсныйады архайд нæ рауад',
      actionLog: 'Архайды лог',
      loadFailed: 'Дæсныйады хаб æвæрын нæ рауад',
      previewFailed: 'Дæсныйады разæркаст нæ рауад',
      scanFailed: 'Æдасдзинады скан нæ рауад',
      searchFailed: 'Хабы агуырд нæ рауад',
      resultCount: (count, ms) => `${count} фӕстиуӕг${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Уæхт сабис: ${sources}`,
      findings: count => `${count} ссард${count === 1 ? '' : 's'}`,
      installStarted: name => `Инсталлацион ${name}...`,
      uninstallStarted: name => `Деинсталлацион ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} кусæнгæрзты æмбырдтæ æртых сты`,
    configureToolset: label => `${label}-ы æвæрæнтæ араз`,
    toggleToolset: label => `${label} кусæнгæрзты æмбырд æртых кæн / ахуыр кæн`,
    appliesToNewSessions: name => `${name} ног сеанстæм хъæуы.`,
    failedToUpdate: name => `${name} ног кæнын нæ бантыст`,
    sortAlpha: 'А–Я',
    bulkUpdated: count => `Обновлен ${count} ${count === 1 ? 'item' : 'items'} ногд сессионтытыты.`,
    usageCount: count => `использ. ${count}×`,
    emptyNoneFound: noun => `${noun} не сыргуыт`,
    emptyNothingMatches: query => `“${query}”-ы хъызын небæр у.`,
    emptyNoneAvailable: noun => `${noun} гинаиуæ небæр у.`,
    tabPlugins: 'Плагинаты',
    searchPlugins: 'Плагинаты фынд...',
    pluginsCount: n => `${n} плагинтæ`,
    pluginsEmptyTitle: 'Плагинаты най фындта',
    pluginsEmptyDesc: 'Гит репозиторийы cimaстæ уын æрв плагин — агентты плагинаты иуæвдзыллӕр, уый кафыуыл.',
    pluginsNoMatch: 'Иу плагин фындты хъуы уынын',
    pluginsLoadFailed: 'Плагинаты уарзыст уынын',
    pluginsInstall: 'Бафтыд',
    pluginsInstallOk: name => `Плагин "${name}" уарзыдта`,
    pluginsInstallFailed: 'Уарзыдзын уынын',
    pluginsInstallPlaceholder: 'власник/репозиторий æмæн https://github.com/owner/repo',
    pluginsRescan: 'Нæвæр фынд',
    pluginsRescanFailed: 'Нæвæр фынд уынын',
    pluginsStatusDisabled: 'иуæвдзыл',
    pluginsStatusEnabled: 'кафыуыл',
    pluginsSearchFailed: 'ГитХабы фынд уынын',
    pluginsDiscoverAction: query => `ГитХабы фынд "${query}"ы хъуы`,
    pluginsDiscoverResults: (n, query) => `${n} репозитори openamer-plugin тæгæн «${query}» æнæ`,
    pluginsDiscoverEmpty: query =>
      `ГитХабы "${query}"ы хъуы иу фындта — фынд æмӕ openamer-plugin топикæй кафыуыл репозиторийты фынд, уæд аутентификаци дзыл ГитХаб фынд лимитты. Цугъау owner/repo cimaстæ уарзыд.`,
    pluginsStatusInactive: 'иуæвдзыл',
    pluginsToggleFailed: 'Плагины дӕ уынын хъуыуыл'
  },
  starmap: {
    title: 'Ӕрмӕджы граф',
    close: 'Ӕрмӕджы граф сӕттын',
    refresh: 'Ног кӕнын',
    memory: 'Ӕрмӕг',
    filterAll: 'Иууылдӕр',
    filterUsed: 'Пайдайӕ',
    filterLearned: 'Базыдта',
    viewGraph: 'Граф',
    loadFailed: 'Ӕрмӕджы граф ӕвзарын нӕ бантыст',
    loading: 'Ӕвзарын…',
    emptyTitle: 'Нырма ницы базыдта',
    emptyDesc: 'Куыд OpenAmer дӕ куыстӕн фӕрцитӕ ӕмӕ ӕрмӕгтӕ аразы, афтӕ уыдон фӕзынынц ам.',
    share: 'Картӕ хабарын',
    shareHint:
      'Ацы картӕ хабарынӕн код копи кӕның, кӕнӕ йӕ бафтау ӕвзарынӕн. Уый бахасты ӕрмӕстдӕр фӕлгонц, дӕ ӕрмӕг кӕнӕ фӕрциты текст нӕ.',
    shareTitle: 'Картӕ импорт / экспорт кӕнын',
    sharePlaceholder: 'Картӕйы код бафтау…',
    copy: 'Картӕйы код копи кӕнын',
    copied: 'Копи ӕрцыд!',
    importMap: 'Картӕ импорт кӕнын',
    importBtn: 'Ӕвзарын',
    importEmpty: 'Картæйы код æвæрут æмæ йæ бафтаут.',
    importedBadge: 'Импортгонд картæ',
    resetToMine: 'Мæ картæмæ раздæх',
    subtitle: (nodes, clusters) => `${nodes} арӕхстдзинады ${clusters} категорийы`,
    importSuccess: nodes => `Загружен карт ${nodes} ${nodes === 1 ? 'node' : 'nodes'}-имæ.`
  },
  agents: {
    close: 'Агентты æхгæнын',
    title: 'Баздыгъд бæлас',
    subtitle: 'Ныры хатты субагентты цæугæ архайд.',
    emptyTitle: 'Цæугæ субагенттæ нæй',
    emptyDesc: 'Куы рауагъд куыст æрвиты, уæд сывæллæттæ-агенттæ сæ прогресс ардæм потокæй æвдисынц.',
    running: 'Цæуы',
    failed: 'Æнтыст нæ',
    done: 'Æххæст',
    streaming: 'Трансляци',
    files: 'Файлтæ',
    ageNow: 'ныр',
    moreFiles: count => `+${count} æвзон файл`,
    delegation: index => `Делегацион ${index}`,
    workers: count => `${count} кусӕджы`,
    workersActive: count => `${count} активон`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} активон`,
    failedCount: count => `${count} фӕкъуыхды`,
    toolsCount: count => `${count} кусӕнгӕрзы`,
    filesCount: count => `${count} файлы`,
    updatedAgo: age => `обновлено ${age}`,
    ageSeconds: seconds => `${seconds} сек размӕ`,
    ageMinutes: minutes => `${minutes} мин размӕ`,
    ageHours: hours => `${hours} сах размӕ`,
    ageDays: days => `${days} боны размӕ`,
    durationSeconds: seconds => `${seconds} сек`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} сек`,
    tokens: value => `${value} токены`
  },
  commandCenter: {
    close: 'Командæйы центры æхгæнын',
    paletteTitle: 'Командæйы палитрæ',
    back: 'Фæстæмæ',
    searchPlaceholder: 'Сесситæ, æвдыстытæ æмæ архайдтытæ агурын',
    goTo: 'Ацæуын',
    goToSession: 'Сессимæ ацæуын',
    generatePet: {
      title: 'Æрхуы сараз',
      placeholder: 'Æрхуы æвдыст кæн, цæмæй æй саразой…',
      promptHint: 'Ныффысс æвдыст, стæй зыл Enter — цыппар хуызы бацæттæ кæндзæн.',
      readyHint: 'Зыл Enter, цæмæй дæ æвдыстæй цыппар хуызы бацæттæ кæной.',
      generate: 'Сараз',
      generating: 'Саразынц…',
      retry: 'Бафæлвар',
      hatch: 'Разын',
      spawning: 'Саразынц…',
      hatching: 'Дæ æрхуы разы…',
      hatchingSub: 'Йæ цард кæны…',
      hatched: 'Разыд!',
      hatchComposing: 'Иумæ йæ кæны…',
      hatchSaving: 'Æввахс…',
      namePlaceholder: 'Æрхуыйы ном сæвæр',
      staleBackend: 'Баныгæн OpenAmer, цæмæй æрхуытæ сарай.',
      backgroundHint: 'Æй æхгæнæн ис — OpenAmer дæ фæдзурдзынæ, куы сцæуа.',
      slowProviderHint: 'Æй цалдæр минуты сцæуы',
      remix: 'Ремикс',
      remixConfirmTitle: 'Ацы хуызы ремикс?',
      remixConfirmBody: 'Ацы ног драфтты æмбырд саразы, ацы иу бындурæй пайда кæныны фæрцы. Гæнæн ис цалдæр минутмæ.',
      genericError: 'Генераци нæ бантыст — ногæй фæлварæ, кæнæ фæндон райс.',
      referenceImageTooLarge: 'Æвдисæн ныв тынг стыр у. Пайда кæн 16 МБ-æй къылдæр нывæй.',
      referenceImageInvalid: 'Уыцы æвдисæн ныв бакæсын нæ бантыст. Фæлвар PNG, JPG, WebP кæнæ GIF.',
      adopt: 'Райсын',
      startOver: 'Ногæй райдайын',
      hatchRow: (_state, done, total) => `Эскиз фрейма ${done} из ${total}…`
    },
    installTheme: {
      title: 'Темæ сæвæрын…',
      pageTitle: 'Темæ сæвæрын',
      placeholder: 'VS Code Marketplace-ы агур...',
      loading: 'Marketplace-ы агуры...',
      error: 'Marketplace-мæ бахæццæн нæ бантыст.',
      empty: 'Æмвæрст темæтæ нæй.',
      install: 'Сæвæрын',
      installing: 'Сæвæрын...',
      installed: 'Сæвæрд',
      installs: count => `${count} ӕвӕрды`
    },
    settingsFields: 'Æвæрдты фæзтæ',
    mcpServers: 'MCP-сервертæ',
    archivedChats: 'Архивгонд чаттæ',
    sections: {
      maintenance: 'Хъахъхъæнынад',
      sessions: 'Сесситæ',
      system: 'Системӕ',
      usage: 'Пайда'
    },
    sectionDescriptions: {
      maintenance: 'Диагностикӕ, резервон копиктӕ, куратор ӕмӕ меморийы дӕнттӕ',
      sessions: 'Сесситӕ агур ӕмӕ сӕ рауадз',
      system: 'Статус, логтӕ ӕмӕ системон архайдтӕ',
      usage: 'Токентӕ, хардз ӕмӕ дӕсныйадты архайд рӕстӕджы дӕргъы'
    },
    nav: {
      newChat: {
        title: 'Ног сесси',
        detail: 'Ног сесси райдай'
      },
      settings: {
        title: 'Уагӕвӕрдтӕ',
        detail: 'OpenAmer десктопы уагӕвӕрдтӕ'
      },
      skills: {
        title: 'Мӕнттӕ',
        detail: 'Дӕсныйадтӕ, инструменттӕ ӕмӕ MCP сервертӕ'
      },
      messaging: {
        title: 'Хабарӕвӕрд',
        detail: 'Telegram, Slack, Discord ӕмӕ иннӕтӕ сӕвӕр'
      },
      artifacts: {
        title: 'Артефакттӕ',
        detail: 'Генерацигонд рауадзынгтӕ фен'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сесситы панель',
        detail: 'Сесситӕ агур, сӕ фиксаци кӕн ӕмӕ сӕ рауадз'
      },
      system: {
        title: 'Системӕйы панель',
        detail: 'Шлюзы статус, логтӕ, ногӕй райдайын/нывдар'
      },
      usage: {
        title: 'Пайдайыны панель',
        detail: 'Токен, аргъ ӕмӕ дӕсныды архайд'
      }
    },
    providerNavigate: 'Навигаци',
    providerSessions: 'Сесситӕ',
    refresh: 'Ног кӕнын',
    refreshing: 'Ног кӕны...',
    noResults: 'Ӕмхуызон фӕстиуӕгтӕ не ссарынц.',
    pinSession: 'Сесси бафикса кӕнын',
    unpinSession: 'Сесси рафикса кӕнын',
    exportSession: 'Сесси экспорт кӕнын',
    deleteSession: 'Сесси аппарын',
    noSessions: 'Сесситӕ нӕма ис.',
    gatewayRunning: 'Хабарты шлюз архайы',
    gatewayStopped: 'Хабарты шлюз сӕйрад',
    restartGateway: 'Шлюз ногӕй райдайын',
    gatewayRestartFailed: 'Шлюз ногӕй райдайын нӕ фӕци.',
    updateOpenAmer: 'OpenAmer ног кӕнын',
    actionRunning: 'архайы',
    actionDone: 'ӕххӕст',
    actionFailed: 'нӕ фӕци',
    maintenance: {
      curatorNeverRan: 'Никуы нæ архайдта',
      pause: 'Æрлæууын',
      resume: 'Дарддæр кæнын',
      runNow: 'Ныр æххæст кæнын',
      memoryData: 'Меморийы дæттæ',
      memoryDataDesc: 'Алы сессимæ бахæст меморийы файлтæ бавæрынц',
      builtinMemory: 'бахæст',
      memoryFile: 'Агенты мемори (MEMORY.md)',
      userFile: 'Пайдагæнджы профиль (USER.md)',
      empty: 'афтид',
      resetMemory: 'Мемори сног кæнын',
      resetUser: 'Профиль сног кæнын',
      resetAll: 'Дыууæ дæр сног кæнын',
      resetFailed: 'Мемори сног кæнын нæ бантыст',
      running: 'Æххæст кæны...',
      viewLog: 'Архайдты журнал',
      runOps: 'Диагностикæ',
      doctor: 'Доктор æрвитын',
      doctorDesc: 'Æрæвæрд, конфиг æмæ провайдерты æнæниздзинад сбæрæг кæнут',
      securityAudit: 'Æдасдзинады аудит',
      securityAuditDesc: 'Конфиг æмæ дæсныйæдтæ тæссаг уагæвæрдтыл сбæрæг кæнут',
      backup: 'Резервон копи саразын',
      backupDesc: 'Конфиг, меморитæ, дæсныйæдтæ æмæ сесситæ zip-кæнут',
      debugShare: 'Дебаг хæлиу кæнын',
      debugShareDesc:
        'Редакцигонд отчёт æмæ логтæ æвæрут, хæлиуæн ссылкæтæ ссарут (6 сахаты фæстæ автоматиконæй аиуæг кæны)',
      debugShareRunning: 'Дебаг отчёт æвæрын...',
      debugShareLinks: 'Хæлиуæн ссылкæтæ',
      debugShareFailed: 'Дебаг хæлиу нæ рауад',
      copyLink: 'Ссылкæ копи кæнын',
      linkCopied: 'Ссылкæ копигонд æрцыд',
      curator: 'Дæсныйæдты куратор',
      curatorDesc: 'Фоны æркæсæн, агент кæй сарæзта, уыцы зæронд дæсныйæдтæ архив кæны',
      curatorPaused: 'Æрлæууыд',
      curatorActive: 'Активон',
      curatorDisabled: 'Æхгæд',
      curatorLastRun: when => `Последний запуск ${when}`,
      memoryProvider: name => `Активный провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Удалить ${target}? Это действие нельзя отменить.`,
      resetDone: files => `Удалено ${files}.`,
      actionStarted: name => `${name} райдыдта — журналмæ цæст дарын...`,
      actionFailed: name => `${name} райдайын нæ фæразта`
    },
    logSearchPlaceholder: 'Логы рæнхъытæ фильтр кæнут...',
    branches: 'Къабæзтæ',
    commands: 'Командæтæ',
    startInBranch: branch => `Новы conversación ${branch}-ы`,
    commandCenter: 'Командный центр',
    appearance: 'Вид',
    settings: 'Настройки',
    changeTheme: 'Сменить тему',
    changeColorMode: 'Сменить цветовой режим…',
    pets: {
      title: 'Уæлæртæ',
      placeholder: 'Поиск уæлæртæ…',
      loading: 'Загрузка галереи petdex…',
      error: 'Не удалось связаться с галереей petdex.',
      staleBackend: 'Перезапустите OpenAmer для использования уæлæртæ — бэкенд старый у.',
      empty: 'Уæлæртæ не сыргуыт.',
      turnOff: 'Выключить',
      turnOn: 'Включить',
      installed: 'Установлено',
      generatedTag: 'Сгенерировано',
      adoptFailed: 'Не удалось усыновить этого уæлæртæ.',
      toggleFailed: 'Не удалось переключить уæлæртæ.',
      noneAvailable: 'Уæлæртæ небæр у — выберите один ниже для установки.'
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активны сессии ${count}`,
    actionStartedWaiting: 'Действие начато, ожидание статуса...',
    loadingStatus: 'Загрузка статуса...',
    recentLogs: 'Последние логи',
    noLogs: 'Логи еще не загружены.',
    days: count => `${count}б`,
    statSessions: 'Сеанстӕ',
    statApiCalls: 'API вызовы',
    statTokens: 'Токены вх/вых',
    statCost: 'Прибл. стоимость',
    actualCost: cost => `фактически ${cost}`,
    loadingUsage: 'Загрузка использования...',
    noUsage: period => `Нет использования за последние ${period} дня.`,
    retry: 'Повторить',
    dailyTokens: 'Дневные токены',
    input: 'ввод',
    output: 'вывод',
    noDailyActivity: 'Нет дневной активности.',
    topModels: 'Лучшие модели',
    noModelUsage: 'Модели еще не использовались.',
    topSkills: 'Лучшие навыки',
    noSkillActivity: 'Активность навыков еще не зафиксирована.',
    actions: count => `${count} архайды`,
    logFile: 'Файл лога',
    logLevel: 'Уровень'
  },
  messaging: {
    search: 'Мессенджертæ агурын...',
    loading: 'Мессенджертæ æвзарын...',
    loadFailed: 'Мессенджертæ æвзарын нæ бантыст',
    states: {
      connected: 'Бастæй',
      connecting: 'Баст кæны',
      disabled: 'Æнæархайгæ',
      fatal: 'Рæдыд',
      gateway_stopped: 'Хабæртты гейт æрлæууыд',
      not_configured: 'Хъæуы æрæвæрд',
      pending_restart: 'Хъæуы ногæй райдайын',
      retrying: 'Ногæй фæлвары',
      startup_failed: 'Райдайын нæ бантыст'
    },
    unknown: 'Æнæзонгæ',
    hintPendingRestart: 'Ацы ивддзинад æххæст кæнынæн статусбарæй гейты ногæй райдай кæн.',
    hintGatewayStopped: 'Бастдзинадæн статусбарæй гейты райдай кæн.',
    credentialsSet: 'Æвдисæйнæгтæ æрæвæрд',
    needsSetup: 'Хъæуы æрæвæрд',
    gatewayStopped: 'Хабæртты гейт æрлæууыд',
    getCredentials: 'Æвдисæйнæгтæ райс',
    openSetupGuide: 'Æрæвæрды къухдариуæг байгом кæн',
    required: 'Æнæмæнг',
    recommended: 'Рекомендацигонд',
    noTokenNeeded:
      'Ацы платформæн ам токен нæ хъæуы. Уæлдæр æрæвæрды къухдариуæгæй пайда кæн, стæй дæлдæр æй байгом кæн.',
    enabled: 'Архайгæ',
    fieldCopy: {
      SLACK_APP_TOKEN: {
        help: 'Socket Mode-æн хъæуы æпп-æмвæзады токен.',
        placeholder: 'Slack-ы æпп-токен бауадзут',
        label: 'Слэчы æфтуаны токен'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Slack-ы бардзинады архайджыты ID-тæ',
        help: 'Хорз. Slack-ы архайджыты ID-тæ, хъæппæй хицæнгонд.'
      },
      MATTERMOST_URL: {
        label: 'Серверы URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Боты токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Бардзинады архайджыты ID-тæ',
        help: 'Хорз. Mattermost-ы архайджыты ID-тæ, хъæппæй хицæнгонд.'
      },
      MATRIX_HOMESERVER: {
        label: 'Хæдзарон серверы URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Бардзинады токен'
      },
      MATRIX_USER_ID: {
        label: 'Боты архайæджы ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Matrix-ы бардзинады архайджыты ID-тæ',
        help: 'Хорз. Архайджыты ID-тæ, @user:server форматæй, хъæппæй хицæнгонд.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal-бриджы URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Архайæг signal-cli REST-бриджы URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефоны номер',
        help: 'Дӕ signal-cli-мостмӕ регистрацигонд номыр.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Барӕгонд Signal-архайджытӕ',
        help: 'Рекомендацигонд. Signal-идентификатортӕ запятойтӕй.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp-мост бакусын кӕнын',
        help: 'Дӕллаг переключательӕй автоматиконӕй ӕвӕрд цӕуы. Йӕ ма фехъуыс, уӕдмӕ дӕм хъуыддаг кӕй у, уый нӕ зонай.'
      },
      WHATSAPP_MODE: {
        label: 'Мосты режим'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Барӕгонд WhatsApp-архайджытӕ',
        help: 'Рекомендацигонд. Телефон номертӕ кӕнӕ WhatsApp ID-тӕ запятойтӕй.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Боты токен',
        help: '@БотФазеры ӕххуысӕй бот саразут, стӕй уын куы радта, уыцы токен аппӕрут.',
        placeholder: 'Телеграмы боты токен аппӕрут'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Телеграмы бардджын архайджыты ID-тӕ',
        help: 'Рекомендаци кӕнӕм. @Юзеринфоботӕй райсгӕ нымӕцон ID-тӕ запятойтӕй хицӕн кӕнут. Уый нӕй куы уа, уӕд алчи дӕр уӕ ботмӕ хъусынгӕнӕг фыста кӕнын.'
      },
      TELEGRAM_PROXY: {
        label: 'Проксийы URL',
        help: 'Хъӕуы ӕрмӕст уыцы хызты, кӕм Телеграм блокгонд у.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Боты токен',
        help: 'Дискорды аразджыты порталы ӕфтуан саразут, бот бафтаут, стӕй йӕ токен аппӕрут.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Дискорды фæрæзгæ архайджыты идентификатортæ',
        help: 'Рекомендаци. Дискорды архайджыты идентификатортæ запъятойтæй дих кæнут.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Дзуаппы стиль',
        help: 'Фыццаг, иууылдæр кæнæ æхгæд.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дискорды алы архайæгæн дæр бар ратт',
        help: 'Æрмæстдæр æвзæрынæн. Куы уа æцæг, уæд алы адæймаг дæр боты хицæн фыстæджытæ хæссын кæндзæн фæрæзгæты номхыгъдæй уæлдай.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Сæйраг каналы идентификатор',
        help: 'Бот хæдæг æмæндзæнтæ кæмæ арвыст кæны, уыцы канал (кроны фæстиуджытæ, æрымысынадтæ).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Сæйраг каналы ном',
        help: 'Сæйраг каналы ном, кæцы равдыст цæуы журналты æмæ уавæры информацийы.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'АйМесседжы алы архайæгæн дæр бар ратт',
        help: 'Куы уа æцæг, уæд БлуБаблзы фæрæзгæты номхыгъд ма бæрæг кæн.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Маттермост-ы алы архайæгæн дæр бар ратт'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Сæйраг канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ-йы алы архайæгæн дæр бар ратт'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-йы сæйраг канал',
        help: 'Кроны æрвитынæн стандартон канал кæнæ къорд.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ-йы сæйраг каналы ном'
      },
      SLACK_BOT_TOKEN: {
        label: 'Слэчы боты токен',
        help: 'Дæ Слэчы æфтуан æвæрæд кæныны фæстæ райс боты токен «OAuth æмæ бартæ» хайæй.',
        placeholder: 'Ныффысс Слэчы боты токен'
      }
    },
    advanced: count => `Дополнительно (${count})`,
    disabled: 'Сæст',
    unsavedChanges: 'Несохраненные изменения',
    saving: 'Бафснайын...',
    saveChanges: 'Ивдтытæ бафснай',
    saved: 'Бафснайд',
    replaceValue: 'Ныртæккы нысаниуæг баив',
    openDocs: 'Документаци байгом кæн',
    clearField: key => `${key} сæрф`,
    enableAria: name => `${name} бавæр`,
    disableAria: name => `${name} сис`,
    platformEnabled: name => `${name} бавæрд у`,
    platformDisabled: name => `${name} сист у`,
    restartToApply: 'Ацы ивддзинад кусыны райдайдзæн шлюз ногæй скæныны фæстæ.',
    setupSaved: name => `${name} арæзт бахъахъхъæд ис`,
    restartToReconnect: 'Авторизацийы ног æрмæг кусыны райдайдзæн шлюз ногæй скæныны фæстæ.',
    keyCleared: key => `${key} сæрфт у`,
    setupUpdated: name => `${name} арæзт ивд æрцыд.`,
    failedUpdate: name => `Нӕ бантыст ног кӕнын ${name}`,
    failedSave: name => `Нӕ бантыст бахъахъхъӕнын ${name}`,
    failedClear: key => `Нӕ бантыст ссӕрфын ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Агур webhooks...',
    loading: 'Webhooks ӕвзарст цӕуы...',
    loadFailed: 'Webhooks ӕвзарст нӕ рауад',
    hint: 'Подпискӕты ивддзинӕдтӕ hot-reload кӕнынц, ресивер кусын куы райдайа. Ӕстӕг подпискӕтӕ иннӕфарсӕй цӕуӕг цаутӕ нӕ райсынц.',
    empty: 'Webhook-подпискӕтӕ нырма нӕй.',
    disabledTitle: 'Webhook-ресивер ӕстӕг',
    disabledBody:
      'Webhooks сты сӕхи gateway-платформӕ. Сӕ ам бакусын кӕн, цӕмӕй иннӕфарсӕй цӕуӕг HTTP-цаутӕ райсай; чат-каналтӕ хъӕуы ӕрмӕстдӕр, подпискӕ Telegram, Discord, Slack кӕнӕ ӕндӕр каналмӕ кӕй ратты.',
    enable: 'Webhooks бакусын кӕнын',
    enabling: 'Бакусын кӕны...',
    enableRow: 'Бакусын кӕнын',
    disableRow: 'Ӕстӕг кӕнын',
    delete: 'Хӕссын',
    deleting: 'Аппарын...',
    deleted: 'Вебхук аппæрд æрцыд',
    deleteTitle: 'Вебхук аппарын',
    deleteDescPrefix: 'Ацы æнусонæй аппардзæн',
    deleteDescSuffix: '. Ацы æнæфæстæхицæн у.',
    newSubscription: 'Ног абонемент',
    restarting: 'Шлюз рестарт кæны...',
    restartNeeded: 'Вебхуктæ æххæстгонд сты, фæлæ ресивер онлайныл æвзæрын размæ шлюз рестарт кæнын хъæуы.',
    restartGateway: 'Шлюз рестарт кæнын',
    restartingGateway: 'Рестарт кæны...',
    enabledRestarting: 'Вебхуктæ æххæстгонд сты; шлюз рестарт кæны...',
    all: '(æппæт)',
    deliverOnly: 'Æрмæст æрвитын',
    createdTitle: 'Абонемент сконд æрцыд',
    createdSecretHint: 'Секрет ныр къопи кæн — уый æрмæст иу хатт æвдисынц.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Секрет (иу хатт æвдист)',
    done: 'Æххæст',
    fieldName: 'Ном',
    fieldNamePlaceholder: 'зæгъæм, github-push',
    fieldDescription: 'Ӕвгъуыд',
    fieldDescriptionPlaceholder: 'Ацы webhook цы кӕны (ӕнӕмӕнг)',
    fieldEvents: 'Цаутӕ',
    fieldEventsPlaceholder: 'Запятойӕй хицӕн; ӕппӕтӕн ныууадзут',
    fieldSkills: 'Курдиаттӕ',
    fieldSkillsPlaceholder: 'Запятойӕй хицӕн курдиатты нӕмттӕ (ӕнӕмӕнг)',
    fieldDeliver: 'Кӕмӕ ӕрвитын',
    fieldDeliverOnly: 'Ӕрвитын ӕрмӕстдӕр payload',
    fieldPrompt: 'Фарст',
    fieldPromptPlaceholder: 'Инструкцитӕ агентӕн, ацы webhook куы срӕзы, уӕд (ӕнӕмӕнг)',
    nameRequired: 'Ном хъӕуы',
    create: 'Скӕнын',
    creating: 'Скӕнын...',
    created: 'Скӕст',
    copy: 'Копи',
    deliverOptions: {
      log: 'Лог',
      email: 'Эл. почтӕ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      github_comment: 'GitHub-ы комментарий'
    },
    subscriptions: (count: number) => `Фыссынтæ (${count})`,
    enabled: (name: string) => `Куыстмæ æвæрд: "${name}"`,
    disabled: (name: string) => `Куыстæй æхгæд: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ныффесын нæ бантыст`,
    toggleFailed: (name: string) => `"${name}" ног кæнын нæ бантыст`,
    restartFailed: (detail: string) => `Шлюз ногæй райдайын кæнын нæ бантыст${detail}`,
    createFailed: (detail: string) => `Сфæлдисын нæ бантыст: ${detail}`
  },
  profiles: {
    renameMenu: 'Ном ивын…',
    editSoul: 'SOUL.md ивын…',
    copySetup: 'Копи кæнын конфигураци',
    copying: 'Копи кæны...',
    modelLabel: 'Модель',
    skillsLabel: 'Дæсныйдзинæдтæ',
    notSet: 'Æвæрд нæу',
    soulDesc: 'Системæйы промпт æмæ персонæйы амынддæттæ, ацы профилы баст.',
    soulOptional: 'æнæмæнг нæу',
    soulPlaceholderCloned: 'клонист',
    soulPlaceholderEmpty: 'афтид',
    unsavedChanges: 'Нæ бавæрд ивддзинæдтæ',
    loadingSoul: 'SOUL.md æвæрын...',
    emptySoul: 'Афтид SOUL.md — персонæ фыссын райдай...',
    saving: 'Бавæрын...',
    saveSoul: 'SOUL.md бавæрын',
    deleteTitle: 'Профиль схафын?',
    deleteDescPrefix: 'Ацы схафдзæн',
    deleteDescMid: 'æмæ йæ схафын',
    deleteDescSuffix: 'директори. Ацы æнæфæстæмæ.',
    deleting: 'Апп кæнын...',
    createDesc: 'Профилтæ сты хæдбар OpenAmer-ы средæтæ: хицæн конфиг, фæлтæрддзинæдтæ æмæ SOUL.md.',
    nameLabel: 'Ном',
    cloneFrom: 'Клон кæнын цæуæй',
    cloneFromNone: 'Ницы (æнæ)',
    cloneFromDesc: 'Копи кæны конфиг, фæлтæрддзинæдтæ æмæ SOUL.md æвзæрст исходон профилæй.',
    cloneFromDefault: 'Клон кæнын стандартæй',
    cloneFromDefaultDesc: 'Копи кæнын конфиг, фæлтæрддзинæдтæ æмæ SOUL.md дæ стандарт профилæй.',
    nameRequired: 'Ном хъæуы.',
    creating: 'Саразын...',
    createAction: 'Профил саразын',
    renameTitle: 'Профилы ном ивын',
    renameDescPrefix: 'Ном ивын аивы профилы каталог æмæ æппæт оберткæ-скрипттæ, кæцытæ ис',
    renameDescSuffix: '.',
    newNameLabel: 'Ног ном',
    renaming: 'Ном ивын...',
    created: 'Профил сарæзт',
    renamed: 'Профилы ном ивд',
    deleted: 'Профил аппд',
    setupCopied: 'Саразыны командæ копи æрцыд',
    close: 'Профильтæ сæхгæн',
    nameHint: 'Гыццыл дамгъæтæ, нымæцтæ, дефистæ æмæ бынты æрвæрстытæ. Райдайын хъæуы дамгъæйæ кæнæ нымæцæй.',
    title: 'Профильтæ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профильтæ агур...',
    loading: 'Профильтæ æрхæссын...',
    newProfile: 'Ног профиль',
    allProfiles: 'Æппæт профильтæ',
    showAllProfiles: 'Æппæт профильтæ равдис',
    switchToProfile: name => `${name}-мæ баив`,
    manageProfiles: 'Профильтæй архай…',
    actionsFor: name => `Хъуыуыл ${name}ы хъуы`,
    color: 'Цæуыг…',
    colorFor: name => `Цæуыг ${name}ы хъуы`,
    setColor: color => `Цæуыг ${color} уарзыд`,
    autoColor: 'Авто',
    noProfiles: 'Профилаты фæстæй иу.',
    selectPrompt: 'Профил уыцайд деталы уынын хъуы.',
    refresh: 'Профилаты нæвæр уарзыд',
    refreshing: 'Профилаты нæвæр уарзыдзын',
    default: 'хъуыуæг',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'æркæнынад',
    defaultBadge: 'Стандартн',
    rename: 'Нæвæр ном уарзыд',
    soulPlaceholder: mode => `Системты промпт / персона профилы хъуы.
Хъуыуæг иуæвдзыл, ${mode} хъуыуæг хъуыуыл.`,
    invalidName: hint => `Ном дзы уынын. ${hint}`,
    soulSaved: 'SOUL.md хъуыуылдта',
    failedLoad: 'Профилаты уарзыст уынын',
    failedDelete: 'Профил даххъуыст уынын',
    failedCopy: 'Уарзыдзын команда копир уынын',
    failedLoadSoul: 'SOUL.md уарзыст уынын',
    failedSaveSoul: 'SOUL.md хъуыуыст уынын',
    failedCreate: 'Профил кæныст уынын',
    failedRename: 'Профил нæвæр ном уарзыст уынын'
  },
  cron: {
    failedSave: 'Cron-куыст бавæрын нæ бантыст',
    editTitle: 'Cron-куыст ивын',
    createTitle: 'Ног cron-куыст',
    editDesc: 'График, промпт кæнæ рарвитыны нысан фестын. Ивддзинæдтæ архайдзысты иннæ æххæсты рæстæг.',
    createDesc:
      'Промпт æвæр, цæмæй æххæст æрцæуа автоматиконæй. Пайда кæн cron-синтаксисæй кæнæ æрдзон фразæй, зæгъæм «алы 15 минуты».',
    nameLabel: 'Ном',
    namePlaceholder: 'Райсомы бацагаф',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Мæ нæкæсгæ Slack-тредты афыст сараз æмæ мын æппæты хуыздæр 5 имейлæй рарвит...',
    frequencyLabel: 'Æркаст',
    deliverLabel: 'Рарвитын',
    deliverNeedsHomeChannel: 'Фыццаг сæйраг канал æвæр',
    modelLabel: 'Модель',
    modelDefault: 'Æнæивгæ (глобалон модель)',
    customScheduleLabel: 'Хи график',
    customPlaceholder: '0 9 * * * кæнæ къуырийы бонты 9:00',
    customHint: 'Cron-нывыс, кæнæ фразæтæ, зæгъæм «алы сахат» кæнæ «къуырийы бонты 9:00».',
    optional: 'Æнæмæнг нæу',
    promptRequired: 'Промпт æнæмæнг хъæуы.',
    promptScheduleRequired: 'Промпт æмæ график æнæмæнг хъæуы.',
    resume: 'cron дарддæр кæнын',
    pause: 'cron æрлæууын кæнын',
    resumeTitle: 'Дарддæр кæнын',
    pauseTitle: 'Æрлæууын',
    triggerNow: 'Ныр активизаци кæнын',
    edit: 'cron ивын',
    deleteTitle: 'cron куыст хафын?',
    deleteDescPrefix: 'Ацы хафдзæн',
    deleteDescSuffix: 'æнусонæй. Уый ныртæккæ архайынæй æрлæудзæн.',
    deleting: 'Хафын...',
    resumed: 'cron дарддæр æрцыд',
    paused: 'cron æрлæууыд',
    triggered: 'cron активизаци æрцыд',
    deleted: 'cron хафт æрцыд',
    created: 'cron сарæзт æрцыд',
    updated: 'cron ивд æрцыд',
    failedLoad: 'cron куыстытæ æрбакæнын нæ бантыст',
    failedUpdate: 'cron куыст ивын нæ бантыст',
    failedTrigger: 'cron куыст активизаци кæнын нæ бантыст',
    failedDelete: 'cron куыст хафын нæ бантыст',
    scheduleRequired: 'График хъæуы.',
    scriptOnlyEditHint: 'Скриптон куыст (AI-фарст нæй). Куысты id:',
    saveChanges: 'Ивдтытæ бахъахъхъæнын',
    createAction: 'Cron саразын',
    tabs: {
      jobs: 'Куыстытæ',
      blueprints: 'Блюпринттæ'
    },
    blueprints: {
      tab: 'Блюпринттæ',
      startFrom: 'Райдайæн',
      custom: 'Хиæй',
      subtitle: 'Æххæст автоматизацитæ',
      dialogDesc: 'Деталтæ бафыссут æмæ йæ график сæвæрут.',
      scheduleIt: 'График сæвæр',
      scheduling: 'График сæвæры...',
      scheduled: 'Блюпринт график сæвæрд æрцыд',
      loading: 'Блюпринттæ æрбафтауы...',
      failedLoad: 'Блюпринттæ æрбафтауын нæ рауад',
      emptyTitle: 'Блюпринттæ нæй',
      emptyDesc: 'Ацы бэкенды автоматизацийы блюпринттæ нæй.'
    },
    close: 'Cron даххъуыд',
    title: 'Плануыгдзыл уæззаг',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Cron уæззагты фынд...',
    loading: 'Cron уæззагты уарзыдзын...',
    states: {
      enabled: 'кафыуыл',
      scheduled: 'плануыгдта',
      running: 'хъуыуылдзыл',
      paused: 'уастылта',
      disabled: 'иуæвдзыл',
      error: 'бузг',
      completed: 'уарзыдта'
    },
    deliveryLabels: {
      local: 'Фыс десктоп',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электрон пост'
    },
    scheduleLabels: {
      daily: 'Хуыцауы бон',
      weekdays: 'Уæззаг бон',
      weekly: 'Уыцауы бон',
      monthly: 'Майы бон',
      hourly: 'Сæхъуы бон',
      'every-15-minutes': 'Хуыцæу 15 минут',
      custom: 'Сæрмагонд'
    },
    scheduleHints: {
      daily: 'Хуыцауы бон 9:00-ы',
      weekdays: 'Къуырисæр фændыр 9:00-ы',
      weekly: 'Хуыцауы къуырисæр 9:00-ы',
      monthly: 'Алы мæйы фыццаг бон райсом 9:00',
      hourly: 'Алы сахаты райдиан',
      'every-15-minutes': 'Алы 15 минут',
      custom: 'Кроны синтаксис кæнæ æрдзон æвзаг'
    },
    days: {
      '0': 'Хуыцаубон',
      '1': 'Къуырисæр',
      '2': 'Дыццӕг',
      '3': 'Ӕртыццӕг',
      '4': 'Цыппӕрӕм',
      '5': 'Майрӕмбон',
      '6': 'Сабат',
      '7': 'Хуыцаубон'
    },
    dayFallback: value => `бон ${value}`,
    everyDayAt: time => `Алы бон ${time}`,
    weekdaysAt: time => `Къуырийы бонты ${time}`,
    everyDayOfWeekAt: (day, time) => `Алы ${day} ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Алы мӕйы ${dayOfMonth} бон ${time}`,
    topOfHour: 'Алы сахаты райдайӕны',
    everyHourAt: minute => `Алы сахат :${minute}-йы`,
    newCron: 'Ног крон',
    emptyDescNew:
      'Кроны ивгъуыдмæ гæсгæ промпт æххæст кæныны график. OpenAmer йæ æххæст кæндзæн æмæ фæстиуджытæ рарвитдзæн æвзæрст бынатмæ.',
    emptyDescSearch: 'Уæрæхдæр агуырд бафæлвар.',
    emptyTitleNew: 'Нысангонд кусджытæ ма ис',
    emptyTitleSearch: 'Сæмбæлдытæ не ис',
    last: 'Фæстаг:',
    next: 'Иннæ:',
    noRuns: 'Æххæстдзинæдтæ ма ис',
    manage: 'Разамын',
    showRuns: 'Æххæстдзинæдтæ равдисын',
    hideRuns: 'Æххæстдзинæдтæ басакка кæнын',
    runHistory: 'Рунды хъады',
    actionsFor: title => `Дыгъдæрттæ ${title}-ы стæм`,
    actionsTitle: 'Cron job-ы дыгъдæрттæ',
    runOk: 'Хорз',
    runFailed: 'Нæ рауад'
  },
  artifacts: {
    refreshing: 'Артефакттæ ног кæнын',
    indexing: 'Фæстаг сессийы артефактты индексаци кæнын',
    tabAll: 'Æппæт',
    tabImages: 'Нывтæ',
    tabFiles: 'Файлтæ',
    tabLinks: 'Æрвитæнтæ',
    noArtifactsTitle: 'Артефакттæ нæ ссарын',
    noArtifactsDesc: 'Генерацигонд нывтæ æмæ файлты радтытæ ам зындзысты, сесситæ сæ куы саразой.',
    failedLoad: 'Артефакттæ æрбаласын нæ бантыст',
    openFailed: 'Гом кæнын нæ бантыст',
    itemsImage: 'нывтæ',
    itemsLink: 'æрвитæнтæ',
    itemsFile: 'файлтæ',
    itemsGeneric: 'элементтæ',
    zero: '0',
    colTitleLink: 'Æрвитæны сæргонд',
    colTitleFile: 'Ном',
    colTitleDefault: 'Сæргонд / ном',
    colLocationLink: 'URL',
    colLocationFile: 'Фæндаг',
    search: 'Артефакттæ агур...',
    refresh: 'Артефакттæ ног кæн',
    colLocationDefault: 'Бынат',
    colSession: 'Сесси',
    kindImage: 'ныв',
    kindFile: 'файл',
    kindLink: 'ӕрвитӕн',
    chat: 'Чат',
    copyUrl: 'URL копи',
    copyPath: 'Фӕрдыг копи',
    rangeOf: (start, end, total) => `${start}-${end} æмæ ${total}`,
    goToPage: (itemLabel, page) => `Цыд ${itemLabel} цæхцæхы ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Ног сесси',
      skills: 'Фӕрӕзтытӕ',
      messaging: 'Хабӕрттӕ',
      artifacts: 'Артефакттӕ'
    },
    searchAria: 'Сесситӕ агурын',
    searchPlaceholder: 'Сесситӕ агурын…',
    clearSearch: 'Агуырд ныццӕхгӕн',
    results: 'Результаттӕ',
    pinned: 'Ӕвӕрст',
    sessions: 'Сесситӕ',
    cronJobs: 'Cron куыстытӕ',
    groupAriaGrouped: 'Сесситӕ иу номхыгъдыл равдисын',
    groupAriaUngrouped: 'Сесситæ кусæн бынатыл иу кæнын',
    showProjects: 'Проекттæ равдисын',
    showSessions: 'Сесситæ равдисын',
    groupTitleGrouped: 'Сесситæ хицæн кæнын',
    groupTitleUngrouped: 'Кусæн бынатыл иу кæнын',
    allPinned: 'Ам æппæт дæр æрæвæрд æрцыд. Чат æрæвæрдæй сис, цæмæй æй фæстагты равдиса.',
    shiftClickHint: 'Чат æрæвæрынæн Shift-æй бакъуыст кæн',
    noWorkspace: 'Кусæн бынат нæй',
    noProject: 'Проект нæй',
    projectEmpty: 'Сесситæ нæма ис',
    noSessions: 'Сесситæ нæма ис',
    projects: {
      sectionLabel: 'Проекттæ',
      newButton: 'Ног проект',
      createTitle: 'Ног проект',
      createDesc: 'Кусæн бынаты ном сæвæр æмæ иу кæнæ фылдæр папкæтæ бафтау.',
      renameTitle: 'Проекты ном ивын',
      addFolderTitle: 'Папкæ бафтауын',
      namePlaceholder: 'з.æ. Skunkworks',
      foldersLabel: 'Папкæтæ',
      ideaLabel: 'Хъуыды',
      staleBackend:
        'Раив OpenAmer-ы бэкенд проекттæ аразынæн — дæ бэкенд ацы десктоп-программæйæ зæронддæр у (Settings → Updates → Backend).',
      deleteConfirm:
        'Ацы æвæрд проект OpenAmer-æй сыхафы. Файлтæ, git-репозиторитæ æмæ worktree-тæ æнæивгæ баззайдзысты.',
      startWork: 'Ног worktree',
      newWorktreeTitle: 'Ног worktree',
      newWorktreeDesc: 'Ацы worktree-æн къабазы ном ратт.',
      branchPlaceholder: 'æвæстиатæн: my-feature',
      baseBranchPlaceholder: 'Къабазтæ агур…',
      baseBranchNone: 'Къабазтæ не ссардтой',
      startWorkFailed: 'Worktree аразын нæ бантыст',
      convertBranch: 'Къабаз раив…',
      convertBranchTitle: 'Къабаз раив',
      convertBranchDesc: 'Баххæст къабазтæ багом кæн, æви сæрибар къабазæн worktree араз.',
      convertBranchPlaceholder: 'Къабазтæ агур…',
      convertBranchInstead: 'Исгæ къабаз раив',
      branchOpenExisting: 'багом кæн',
      branchSwitchHome: 'home-мæ баив',
      branchCreateWorktree: 'ног worktree',
      branchesLoading: 'Къабазтæ æвгъауынц…',
      noBranches: 'Къабазтæ не ссардтой',
      removeWorktree: 'Worktree сыхаф',
      removeWorktreeFailed: 'Worktree аиуварс кæнын нæ бафæндыд (коммитгонд нæ æрцыд ивындзинæдтæ?)',
      removeWorktreeConfirm:
        'Git-æй аиуварс æй кæн (worktree-ы директори сыхафы; къабаз баззайы), кæнæ лæн фарс панелæй басæтт æмæ worktree дискыл ныууадз.',
      removeWorktreeDirty:
        'Ацы worktree-йы ис коммитгонд нæ æрцыд ивындзинæдтæ. Тæрхъуыдæй æй аиуварс кæн (уыцы ивындзинæдтæ фесафынц), кæнæ лæн басæтт æмæ дискыл æй ныууадз.',
      forceRemove: 'Тæрхъуыдæй аиуварс кæн',
      back: 'Æппæт проекттæ',
      ideaPlaceholder: 'Цы быть æфсæн у незæрæн? (хабæрттæ IDEA.md-ы)',
      ideaGenerate: 'Идейæ рæсуг кæн',
      ideaGenerating: 'Рæсуг кæнæн...',
      ideaShuffle: 'Шаблонæтæ цæхцæх кæн',
      noFolders: 'Фолдерæтæ нæй хъады',
      addFolder: 'Фолдер æвдæр кæн',
      primaryBadge: 'основной',
      removeFolder: 'Сæрæг кæн',
      create: 'Скъæтт',
      menu: 'Проекты дыгъдæрттæ',
      menuRename: 'Ногдæр ном кæн',
      menuAppearance: 'Апперанс',
      noColor: 'Цæрæс нæй',
      menuAddFolder: 'Фолдер æвдæр кæн',
      menuSetActive: 'Актив кæн',
      menuDelete: 'Сæрæг кæн',
      reveal: 'Фолдеры хъæттæ',
      copyPath: 'Путь копируй',
      removeFromSidebar: 'Сайдбары хъæттæ',
      createFailed: 'Проект скъæттæн нæс',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Уар ${label}`,
      reorder: label => `Рæтты кæн ${label}`,
      toggle: label => `Сессионæтæ ${label} сæрæг/уар`
    },
    loading: 'Æвгъауы…',
    loadMore: 'Фылдæр æвгъау',
    row: {
      pin: 'Пин кæн',
      unpin: 'Пин сис',
      copyId: 'ID копи кæн',
      export: 'Экспорт кæн',
      branchFrom: 'Къабаз',
      rename: 'Ном ив',
      archive: 'Архив кæн',
      newWindow: 'Ног уиндаг',
      hideTabBar: 'Табты бар басæтт',
      openInNewTab: 'Ног табы гом кæн',
      openInSplit: 'Дихы гом кæн',
      copyIdFailed: 'Сессийы ID копи кæнын нæ бафæндыд',
      sessionActions: 'Сессийы архайдтæ',
      sessionRunning: 'Сесси кусы',
      needsInput: 'Дæ бацыд хъæуы',
      waitingForAnswer: 'Дæ дзуапп æнхъæлмæ кæсы',
      finishedUnread: 'Æххæст — нæ бакæсгæ',
      backgroundRunning: 'Фон хъуыддаг кусы',
      renamed: 'Ном ивд',
      renameFailed: 'Ном ивын нæ бантыст',
      renameTitle: 'Сессийы ном ивын',
      renameDesc: 'Ацы чатæн хъуыдымæ хæссæг ном ратт. Схафынмæ æнæномæй ныууадз.',
      untitledPlaceholder: 'Æнæном сесси',
      ageNow: 'ныр',
      ageDay: 'б',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `Дыгъдæрттæ ${title}-ы стæм`,
      handoffOrigin: platform => `Передан ${platform}-ы`,
      ownedByProfile: profile => `Профил: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Абон раздæр',
      yesterday: 'Знон',
      thisWeek: 'Ацы къуыри раздæр',
      lastWeek: 'Ивгъуыд къуыри',
      thisMonth: 'Ацы мæй раздæр'
    },
    noMatch: query => `Сессионæтæ “${query}”-ы хъæттæ нæс`,
    newSessionIn: label => `Ногдæр сессион ${label}-ы`,
    showMoreIn: (count, label) => `Уар ${count} нæг ${label}-ы`,
    loadCount: step => `Уар ${step} нæг`
  },
  composer: {
    message: 'Хабар',
    placeholderStarting: 'OpenAmer райдайы...',
    placeholderReconnecting: 'OpenAmer-мæ ногæй баст кæны…',
    placeholderFollowUp: 'Фæдыл хабар арвит',
    startVoice: 'Хъæлæсон ныхас райдай',
    queueMessage: 'Хабар рæгъмæ бавæр',
    steer: 'Ныры æххæст рауадз',
    stop: 'Æрлæуу',
    send: 'Арвит',
    speaking: 'Дзуры',
    transcribing: 'Транскрипци кæны',
    thinking: 'Хъуыды кæны',
    muted: 'Æхгæд',
    listening: 'Хъусы',
    muteMic: 'Микрофон æхгæн',
    unmuteMic: 'Микрофон байгом кæн',
    stopListening: 'Хъусын æрлæуу æмæ арвит',
    stopShort: 'Æрлæуу',
    endConversation: 'Хъæлæсон ныхас æхгæн',
    endShort: 'Æхгæн',
    stopDictation: 'Диктант æрлæуу',
    hotkeyDescs: {
      'composer.sendNewline': 'Арвит · Shift+Enter — ног рæнхъ',
      'composer.sendQueued': 'Арвит иннæ рæнхъы рауагъд',
      'keybinds.openPanel': 'Æппæт къары командæтæ',
      'composer.cancel': 'Æхгæн поповер · рауагъд ныууадз',
      'composer.history': 'Поповер / истори зылд',
      'composer.mention': 'ссылаться на файлы, папки, URL-адреса и Гит',
      'composer.slash': 'палитра команд со слэшем',
      'composer.help': 'эта краткая справка (удалить, чтобы закрыть)'
    },
    attachUrlTitle: 'Басвæр URL',
    attachUrlDesc: 'OpenAmer æрвитдзæн фарс æмæ йæ бафтаудзæн ацы рауагъды контекстæн.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Бафтау æххæст URL, зæгъæм:',
    attach: 'Басвæр',
    attachmentOnly: 'Æрмæст басвæрд рауагъд',
    emptyTurn: 'Афтид рауагъд',
    editingInComposer: 'Композеры ивын',
    editingQueuedInComposer: 'Композеры рæнхъы рауагъд ивын',
    queueEdit: 'Баивын',
    queueSendNext: 'Иннæ',
    queueSend: 'Арвит',
    queueDelete: 'Схос',
    queueResume: 'Дарддæр',
    queueResumeTip: 'Stop æй æрлæууыд — дарддæр арвит рæнхъы рауагъдтæ',
    queueStuckTitle: 'Рæнхъы хабар нæ арвыст',
    queueStuckBody: 'Рæнхъы хатт арвысын нæ фæуыд. Уый ма рæнхъы ис — бафæлвар æй ногæй арвысын.',
    previewUnavailable: 'Разæркаст нæй',
    dictating: 'Диктовкæ кæны',
    preparingAudio: 'Аудио цæттæ кæны',
    speakingResponse: 'Дзуапп дзуры',
    readingAloud: 'Хъæрæй кæсы',
    themeSuggestions: 'Десктопы темæты хъуыдытæ',
    noMatchingThemes: 'Æмхуызон темæтæ нæй.',
    themeTryPre: 'Бафæлвар',
    themeTryPost: '.',
    attachLabel: 'Баиуар',
    files: 'Файлтæ…',
    folder: 'Папкæ…',
    images: 'Нывтæ…',
    pasteImage: 'Ныв бафснай',
    promptSnippets: 'Промпты фрагменттæ…',
    tipPre: 'Фæнд: ныффысс',
    tipPost: 'файлтæм инлайн æрвитæн кæнын.',
    snippetsTitle: 'Фарстыты фрагменттæ',
    snippetsDesc: 'Райдайæн фарст равзар æмæ йæ композермæ баппай',
    dropFiles: 'Файлтæ баиуынæн æрæвæр',
    dropSession: 'Ацы чат баст кæнынæн æрæвæр',
    snippets: {
      codeReview: {
        label: 'Коды æркаст',
        description: 'Ныры ивддзинады регресситæ, æрæфтыд кæрон уавæртæ æмæ æнæ тесттæ сбæрæг кæн',
        text: 'Дæ хорзæхæй, ацы æркаст кæн рæдыдтæ, регресситæ æмæ æнæ тестты тыххæй'
      },
      implementationPlan: {
        label: 'Æххæстгæнæн план',
        description: 'Кодмæ къух æвæрынæй раздæр арæзт бафысс, цæмæй diff фокусы баззайа',
        text: 'Дæ хорзæхæй, код ивынæй раздæр æххæстгæнæн цыбыр план сараз'
      },
      explainThis: {
        label: 'Ацы бамбарын кæн',
        description: 'Равзаргæ код куыд кусы, уый бамбарын кæн æмæ сæйраг файлтæм ссылкæ рат',
        text: 'Дæ хорзæхæй, ацы куыд кусы, уый бамбарын кæн æмæ сæйраг файлтæм æрвит'
      }
    },
    wakingProfile: profile => `Уар ${profile}...`,
    newSessionPlaceholders: [
      'Цы кæнæм?',
      'OpenAmer-æй таск ратт',
      'Цы у дæ умайы?',
      'Цы пæлдуг у, хъатт кæн',
      'Цы хъæттæ кæнæм?',
      'Цыддæр зæгъ',
      'Цæу goal-ы'
    ],
    followUpPlaceholders: [
      'Ногдæр хабæрттæ цæу',
      'Контекст æвдæр кæн',
      'Запрос рæсуг кæн',
      'Цы у нæг?',
      'Цæу уæй æвдæр',
      'Нæг рæсуг кæн',
      'Рæсуг кæн я цæу'
    ],
    transcribingDictation: 'Диктационæтæ транскрибируй',
    voiceDictation: 'Голос диктацион',
    speakReplies: 'Ответтæ хъæттæ кæн',
    stopSpeakingReplies: 'Ответтæ хъæттæн æнæс',
    lookupLoading: 'Рæсуг кæн...',
    lookupNoMatches: 'Хъæттæ нæс',
    lookupTry: 'Цæу',
    lookupOr: 'я',
    commonCommands: 'Общие команды',
    hotkeys: 'Хоткей-тæ',
    helpFooter: 'полный панель уар кæнæн · backspace-ы хъæттæ кæн',
    commandDescs: {
      '/help': 'полный список команд и горячих клавиш',
      '/clear': 'начать новую сессию',
      '/resume': 'возобновить предыдущую сессию',
      '/details': 'регулировать подробность транскрипта',
      '/copy': 'копировать выделенный текст или последнее сообщение ассистента',
      '/quit': 'выйти из OpenAmer'
    },
    queued: count => `${count} В очереди`,
    queuedPaused: count => `${count} Рӕнхъы — ӕрлӕууыд`,
    attachments: count => `${count} бастдзинад${count === 1 ? '' : 's'}`,
    previewLabel: label => `Разӕрд ${label}`,
    couldNotPreview: label => `Разӕрдын нӕ фестад ${label}`,
    removeAttachment: label => `Афӕлхаф ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Промптты лаборатори',
      description: 'Агурут, темæтæм гæсгæ фенут кæнæ уæхи промпттæ фæвæрут.',
      searchPlaceholder: 'Промпттæ ссарут',
      saved: 'Æвæрд промпттæ',
      savedEmpty: 'Æвæрд промпттæ нæма ис',
      topicsTitle: 'Темæтæ',
      showLess: 'Фæкъаддæр равдисут',
      showMore: 'Фылдæр равдисут',
      filterAll: 'Æппæт',
      filterCore: 'OpenAmer',
      filterOwn: 'Мæнæй',
      empty: 'Промпт нæ сæмбæлы',
      emptyHint: 'Æндæр темæ равзарут кæнæ агуыд сыхайут.',
      newPrompt: 'Ног промпт',
      newPromptTitle: 'Сæргонд',
      newPromptBody: 'Промпты текст [бынатæвæрджытимæ]',
      savePrompt: 'Промпт æвæрут',
      cancelPrompt: 'Æрæппæлут',
      bookmark: 'Промпт нысан кæнут',
      unsavePrompt: 'Нысан сыхайут',
      removePrompt: 'Промпт аппарут',
      suggestedByCore: 'OpenAmer-ы фæндгонд',
      createdByYou: 'Дæуæй конд',
      insertHint: 'Промптыл бавæры йæ композермæ',
      topics: {
        analyze: 'Анализ кæнут',
        ask: 'Спросить',
        assist: 'Помогать',
        followUp: 'Дополнение',
        code: 'Код',
        create: 'Создать',
        edit: 'Редактировать',
        learn: 'Учиться',
        optimize: 'Оптимизировать',
        personalize: 'Персонализировать',
        prepare: 'Подготовить',
        troubleshoot: 'Диагностика'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Сравни анализ с поддержкой ИИ и ручной анализ для [purpose]: сильные стороны, слепые зоны и какой метод лучше в каком случае.',
          title: 'Сравни ИИ с ручным анализом'
        },
        'compare-options': {
          body: 'Перечисли плюсы и минусы [Option A] и [Option B] для [project] по одним и тем же критериям, затем порекомендуй один с обоснованием.',
          title: 'Взвесь варианты A и B'
        },
        'compare-history': {
          body: 'Сравни результаты [projects or approaches] за [time range] и извлеки уроки, которые всё ещё применимы.',
          title: 'Сравни прошлые результаты'
        },
        'summarize-differences': {
          body: 'Сведи ключевые различия между [tool 1] и [tool 2] для [use case] в таблицу: возможности, стоимость, усилия, риск.',
          title: 'Сведи различия инструментов'
        },
        'root-cause': {
          body: 'Проанализируй [symptom] и отдели первопричину от побочного эффекта. Для каждой гипотезы назови проверку, которая её опровергнет.',
          title: 'Отдели причину от симптома'
        },
        'measure-claim': {
          body: 'Моё утверждение: [claim]. Определи точное измерение, которое докажет или опровергнет его, затем проведи его и сообщи число.',
          title: 'Преврати утверждение в измерение'
        },
        'clarify-scope': {
          body: 'Прежде чем реализовать [task], задай мне пять вопросов, ответы на которые больше всего изменят дизайн.',
          title: 'Уточни перед разработкой'
        },
        'challenge-assumptions': {
          body: 'Перечисли все допущения, которые делает этот план относительно [area]. Отметь, какие из них проверены, а какие — предположения.',
          title: 'Выяви скрытые допущения'
        },
        'whats-missing': {
          body: 'Чего здесь не хватает, чтобы считать [goal] завершённой? Назови отдельно пробелы в доказательствах, тестах, документации и обработке ошибок.',
          title: 'Чего всё ещё не хватает'
        },
        'decision-record': {
          body: 'Напиши краткую запись о решении по [decision]: контекст, рассмотренные варианты, выбор, последствия и что могло бы его изменить.',
          title: 'Напиши запись о решении'
        },
        'second-opinion': {
          body: 'Выступи скептическим рецензентом [plan or code]. Где, по-твоему, он сломается первым и какая самая дешёвая защита от этого?',
          title: 'Получи второе мнение'
        },
        'plan-my-day': {
          body: 'Отсортируй незавершённые задачи в этом проекте по влиянию и выбери три дела, которые мне стоит сделать сегодня, с обоснованием каждого.',
          title: 'Составь план моего дня'
        },
        'summarize-thread': {
          body: 'Сделай краткое резюме этого разговора: принятые решения, открытые вопросы и что будет дальше. Не более 150 слов.',
          title: 'Сделай резюме этой ветки'
        },
        'draft-reply': {
          body: 'Составь черновик ответа на [message] моим тоном: коротко, по делу, без воды. Назови одно, что мне ещё нужно от них.',
          title: 'Составь черновик ответа'
        },
        checklist: {
          body: 'Преврати [goal] в упорядоченный чек-лист с шагом проверки для каждого пункта, чтобы ничего нельзя было отметить выполненным без доказательств.',
          title: 'Преврати это в чек-лист'
        },
        'meeting-notes': {
          body: 'Преврати эти заметки в задачи с ответственным и следующим шагом, затем перечисли, что ещё не решено.',
          title: 'Заметки в задачи'
        },
        'resume-work': {
          body: 'Изучи текущее состояние этого проекта и точно скажи, где мы остановились, что проверено и какой следующий шаг.',
          title: 'Продолжи с того места, где мы остановились'
        },
        'find-open-todos': {
          body: 'Найди в этом проекте TODO, FIXME и незавершённые участки кода, затем ранжируй их по риску, если оставить без внимания.',
          title: 'Найди незавершённые концы'
        },
        'recap-session': {
          body: 'Подведи итог последней сессии по [topic]: что изменилось на диске, что было только заявлено и что ещё требует доказательств.',
          title: 'Подведи итог последней сессии'
        },
        'catch-up-changes': {
          body: 'Покажи, что изменилось в этом репозитории с момента [date or commit], и отдели изменения поведения от рефакторинга и форматирования.',
          title: 'Хуйзæмæй сбæккæн'
        },
        'restore-context': {
          body: 'Аз репозитори æмæ тæдæй [task]-ы контекстæй зæбæр: мæн унæг, мæн æмæ тестæн, æмæ урæг дзæгæл сломæй.',
          title: 'Мæн контекстæй байу'
        },
        'code-review': {
          body: 'Бæстæй хуйзæм регрессæй, кæдæй æдæм кæуий æмæ тестæм уагæй тæркæй фындæй. Фындæй цыдæгæдæй байæн рапорт кæн, файл æмæ линией.',
          title: 'Кодæй фындæй'
        },
        'implementation-plan': {
          body: 'Кодæй тæу кæдæй краткæй план кæн: файлæй, хуйзæмæй рæхь, рискæй, æмæ хæрæг кæдæй æхæмæй бæстæй.',
          title: 'Кæдæй план'
        },
        'explain-this': {
          body: 'Ад æй унæг æмæ мæнæй æхæмæй кæдæй файлæй кæу: входæй нук, датæй флоу, æмæ зæвырдад зы рахь.',
          title: 'Ад код унæг кæн'
        },
        'write-tests': {
          body: 'Ад хуйзæмæй уагæй тестæм кæн, иуан уагæй дæри тæркæй хуйзæмæй кæдæй фæлæй тест дæ. Тестæм улæу æмæ вывод кæу.',
          title: 'Уагæй тестæм кæн'
        },
        'find-bug': {
          body: 'Кæу [symptom] хуйзæм унæг иу. Иу гипотезæ кæдæй кæн, измерæнией дæри докажи æмæ йæ улæу, æмæ зæгææ код ухæм.',
          title: 'Баг иу'
        },
        'tighten-diff': {
          body: 'Ад хуйзæмæй иуæй кæдæй зы хуйзæмæй уагæй ды кæн. Мæн кæйгæдæй дæри улæу æмæ кæуий унæгæй рахь кæн.',
          title: 'Хуйзæмæй ды кæдæй урæг ды кæн'
        },
        'scaffold-feature': {
          body: '[feature] аз иуæй кæдæй скелет кæн: датæй модел, входæй нук, тестæм æмæ документаци. Кæдæй файл кæйгæдæй ном кæу.',
          title: 'Функци скелет кæн'
        },
        'write-readme': {
          body: 'Ад проектæй README кæн: мæн унæг, мæн улæу, мæн æхæмæй бæстæй, æмæ билæгæй цысфæр.',
          title: 'README кæн'
        },
        'api-endpoint': {
          body: '[resource]-æй эндпойнт кæн: роут, валидаци, ошибкæй кæуий æмæ кæдæй кæуæй тест. Бæстæй шаблонæм кæдæй.',
          title: 'Эндпойнт кæн'
        },
        'ui-component': {
          body: '[component] бæстæй примитивæм кæн: загрузкæй, пустæй, ошибкæй æмæ пылæй тæлæм, клавиатурæй дæгæдæй кæдæй.',
          title: 'UI компонент кæн'
        },
        'sample-data': {
          body: '[entity]-æй реалистикæй тестæй датæ кæн: 20 рæд, кæуий UI-ы урæг дзæгæл сломæй.',
          title: 'Тестæй датæ кæн'
        },
        'rename-across': {
          body: 'Переименуй [old name] в [new name] везде, где он используется, включая тесты, документацию и конфигурацию. Покажи список до редактирования.',
          title: 'Переименование по всему коду'
        },
        'extract-function': {
          body: 'Вынеси [block] в именованную функцию с тестом. Сохрани поведение без изменений и объясни, почему имя подходит.',
          title: 'Вынести функцию'
        },
        'migrate-api': {
          body: 'Переведи [call site] на [new API]. Перечисли все различия в поведении и покрой каждое тестом.',
          title: 'Переход на новый API'
        },
        'update-deps': {
          body: 'Обнови [dependency] до новейшей совместимой версии, запусти проверки и сообщи, что сломалось, вместе с диффом, который это исправил.',
          title: 'Обновить зависимости'
        },
        'format-pass': {
          body: 'Запусти форматтер на [path] отдельным коммитом, чтобы следующее реальное изменение было читаемым. Докажи, что дифф содержит только форматирование.',
          title: 'Только форматирование'
        },
        'tour-codebase': {
          body: 'Проведи меня по этому коду: пять файлов, которые объясняют большую часть, в правильном порядке, по одному предложению на каждый.',
          title: 'Обзор кода'
        },
        'teach-concept': {
          body: 'Объясни мне [concept], начиная с того, что я уже знаю о [related thing], с одним разобранным примером и одной ловушкой.',
          title: 'Объяснить понятие'
        },
        'trace-dataflow': {
          body: 'Проследи за [value] от входа в систему до места, где он хранится и отображается. Назови каждый переход по файлу и функции.',
          title: 'Проследить поток данных'
        },
        'quiz-me': {
          body: 'Устрой мне викторину по [topic] из пяти вопросов с нарастающей сложностью, а потом объясни те, где я ошибся.',
          title: 'Викторина'
        },
        'reading-list': {
          body: 'Дай мне короткий список литературы по [topic]: сначала первоисточники, по каждому — что он отвечает и чего не отвечает.',
          title: 'Составить список литературы'
        },
        'profile-hotpath': {
          body: 'Профилируй [path or function] и назови три главные затраты с цифрами. Ничего не меняй, пока измерение не будет повторено.',
          title: 'Профилировать горячий путь'
        },
        'reduce-tokens': {
          body: 'Сократи расход токенов на [prompt or request] вдвое, не потеряв части, влияющие на ответ. Покажи до и после.',
          title: 'Снизить расход токенов'
        },
        'cache-plan': {
          body: 'Спроектируй кэш для [call]: ключ, инвалидация, риск устаревания и тест, доказывающий, что устаревшее чтение невозможно.',
          title: 'Добавить кэш'
        },
        'query-tuning': {
          body: 'Сделать [query] быстрее и показать план до и после. Если план не изменился, сказать об этом и остановиться.',
          title: 'Настроить запрос'
        },
        'bundle-size': {
          body: 'Объяснить, из-за чего [bundle] вырос на [size], и убрать это без изменения поведения. Доказать разницу в размере.',
          title: 'Уменьшить бандл'
        },
        'set-tone': {
          body: 'С этого момента отвечать в [tone, e.g. blunt and short]. Код и коммиты оставлять на английском.',
          title: 'Задать тон'
        },
        'set-format': {
          body: 'Сначала давать результат, затем не более трёх подтверждающих строк. Без вступления и без итога в конце.',
          title: 'Задать формат ответа'
        },
        'define-boundaries': {
          body: 'Запомнить эти правила для этого проекта: всегда [do this], никогда [do that]. Применять их, не спрашивая снова.',
          title: 'Определить, что делать и чего не делать'
        },
        'remember-context': {
          body: 'Сохранить это как постоянный контекст: [fact]. Использовать в будущих сессиях, не спрашивая.',
          title: 'Запомнить этот контекст'
        },
        'explain-my-style': {
          body: 'Прочитать мои последние сообщения и описать мой стиль работы в пяти пунктах, затем сказать, что тебе следует изменить, чтобы ему соответствовать.',
          title: 'Изучить мой стиль'
        },
        'release-checklist': {
          body: 'Написать чек-лист релиза для [version]: что проверено, что выпускается, что объявляется и что служит триггером отката.',
          title: 'Чек-лист релиза'
        },
        'migration-plan': {
          body: 'Написать план миграции для [change]: порядок шагов, что безопасно выполнять дважды и как проверить каждый этап.',
          title: 'План миграции'
        },
        'test-plan': {
          body: 'Написать план тестирования для [feature]: важные случаи, по одному тесту на каждый, и какой тест ты бы написал первым.',
          title: 'План тестирования'
        },
        'risk-register': {
          body: 'Перечислить риски [plan] с вероятностью, влиянием и самым дешёвым ранним сигналом для каждого.',
          title: 'Реестр рисков'
        },
        'rollback-plan': {
          body: 'Написать план отката для [change]: точные шаги назад, какие данные нужно сохранить и как доказать, что откат сработал.',
          title: 'План отката'
        },
        'debug-repro': {
          body: 'Создаймæ æдæрæгдæн сахьыт [bug] и сæхæ æмæлтæ фæрæз. Æвзагæнæй ды зилæ æмæлтæ æмæ ды сахьыт уæлдзæн.',
          title: 'Создаймæ сахьыт'
        },
        'read-stacktrace': {
          body: 'Читатьмæ ацы стекæн, номырмæ æхæмæ фрейм, кæрцы нæмæ, и æмæлтæ, кæдæ уæ код уæлдзæн.',
          title: 'Читатьмæ стекæн'
        },
        'flaky-test': {
          body: 'Кæрцымæ, кæдæ [test] уæлдзæн хуыссæдз: æмæлтæ, æппæтæ кæйдзæмæ и тагъдæмæ? Докладымæ дæлгæти, уæлдзæмæ сæркæг.',
          title: 'Æмæлтæмæ хуыссæдз тест'
        },
        'env-diff': {
          body: 'Сæвæрмæ тагъдæмæ, кæдæ [thing] фæуæлдзæн, и тагъдæмæ, кæдæ уæ фæлæмæ: верси, путь, переменнæ, иуæдæ.',
          title: 'Сæвæрмæ тагъдæмæ'
        },
        'recover-state': {
          body: 'Ацы кæйдзæмæ фæлæмæ: [symptom]. Кæрцымæ, кæдæ æмæ уæлдзæн, копирмæ, уæлдзæмæ — по одному проверяемому шагу.',
          title: 'Фæрæзæмæ фæлæмæ кæйдзæмæ'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Сыгъдæг кæн',
      review: 'Фен',
      close: 'Æхгæд кæн',
      openChanges: 'Ивдтытæ байгом кæн',
      openFile: 'Файл байгом кæн',
      stage: 'Æрæвæр',
      unstage: 'Сценæй раи',
      stageAll: 'Æппæт æрæвæр',
      viewAsTree: 'Бæласы хуызæн фен',
      viewAsList: 'Номхыгъды хуызæн фен',
      revert: 'Раздæхын',
      revertAll: 'Æппæт раздæхын',
      revertConfirm:
        'Ацы файлы ивдтытæ ныппырх кæн æмæ йæ коммитгонд уавæрмæ æрбаздæх? Ацы æнæмæнг нæ фæстæмæ ракæнæн ис.',
      revertAllConfirm:
        'Æппæт ивдтытæ ныппырх кæн æмæ файлты коммитгонд уавæрмæ æрбаздæх? Ацы æнæмæнг нæ фæстæмæ ракæнæн ис.',
      staged: 'Æрæвæрд',
      noChanges: 'Ивдтытæ нæй',
      notRepo: 'Git-репозитори нæу',
      noDiff: 'Æвдисынæн хицæн нæй',
      scopeUncommitted: 'Коммитгонд нæу',
      scopeBranch: 'Къабаз',
      title: 'Куысгæ бæлас',
      noBranch: 'Къабала нæй',
      detached: 'Ахицæн',
      scopeLastTurn: 'Фӕстаг раунд',
      commit: 'Коммит',
      commitAndPush: 'Коммит ӕмӕ пуш',
      generateCommitMessage: 'Коммиты хабар саразын',
      stopGenerating: 'Генераци ныууадзын',
      createPr: 'PR саразын',
      openPr: 'PR байгом кӕнын',
      ghMissing: 'GitHub CLI (gh) сӕвӕрын ӕмӕ PR-тӕ байгом кӕнынмӕ бахизын',
      agentShip: 'OpenAmer-ӕй PR байгом кӕнын курын',
      agentShipPrompt:
        'Ныртӕккӕйы ивддзинӕдтӕ сбӕрӕг кӕнын, сӕ коммит кӕнын ӕвдыст conventional-commit хабарӕй, къабаз пуш кӕнын ӕмӕ pull request байгом кӕнын.',
      newBranch: 'Ног къабаз',
      worktrees: 'Куысты бӕлӕстӕ',
      changed: count => `${count} ивыд`,
      ahead: count => `${count} уæлдæр`,
      behind: count => `${count} фæстæ`,
      commitPlaceholder: 'Хъæлдзæг (⌘↵ фæххуыс кæн)',
      branchOffFrom: base => `Нæуæг æхсæнад ${base}-æй`,
      switchTo: branch => `Фæххуыс кæн ${branch}-мæ`,
      switchFailed: branch => `Нæй фæххуыс кæнын ${branch}-мæ`
    },
    agents: 'Агенттæ',
    running: 'Куысы',
    stop: 'Æрлæууын',
    dismiss: 'Ахицæн кæн',
    background: count => `${count} Фон`,
    subagents: count => `${count} Дӕлгӕнаг агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Хӕсттӕ ${done}/${total}`,
    exit: code => `рахиз ${code}`
  },
  updates: {
    maybeLater: 'Фæстæдæр',
    manualTitle: 'Терминалæй ногдзинад',
    manualBody: 'OpenAmer командæйы рæнхъæй ратæвæрдтай, æмæ ногдзинад дæр уым цæуы. Ацы текст терминалмæ бафысс:',
    manualPickedUp: 'OpenAmer ног верси райсдзæн иннæ хатт куы байгом кæнай.',
    guiSkewTitle: 'Десктопон æпп баныгæн',
    guiSkewBody:
      'Бэкенд баныгæд цыд, фæлæ ацы десктопон æппы пакет нæ фæивта. OpenAmer десктопон æпп (AppImage / .deb / .rpm) баныгæн кæнæ ногæй ратæвæр, цæмæй æмбæла.',
    copy: 'Копи',
    copied: 'Копигонд',
    done: 'Æххæст',
    applyingBody:
      'OpenAmer ногдзинады программæ йæхи къулы сæрдар кæндзæн æмæ, куы фæуа, уæд OpenAmer автоматиконæй байгом кæндзæн. Дæ хæрзгæнæг, ногдзинад куы цæуы, уæд OpenAmer дæхæдæг ма байгом кæн.',
    applyingBodyBackend:
      'Дистанцион бэкенд ногдзинад æвæры æмæ ногæй байгом кæндзæн. OpenAmer автоматиконæй баиу кæндзæн, куы фæстæмæ æрбаййа, уæд.',
    applyingClose: 'Ацы къул æхгæд кæндзæн, ногдзинад куы цæуы, уæд; уый фæстæ OpenAmer йæхæдæг байгом кæндзæн.',
    errorTitle: 'Ногдзинад нæ фæцис',
    errorBody: 'Мæт ма кæн — ницы фесæфт. Ныр та бафæлвæр.',
    notNow: 'Ныр нæ',
    applyStatus: {
      preparing: 'Бэкенд баныгæд цæуы…',
      pulling: 'Бэкенд ногдзинад æвæры…',
      restarting: 'Бэкенд ногæй байгом кæны, цæмæй ногдзинад бафтауа…',
      notAvailable: 'Ацы бэкендæн ногдзинад нæй.',
      failed: 'Бэкенды ногдзинад нæ рауад.',
      noReturn: 'Бэкенд ногæй онлайн не сси. Апдейт кæд нæ фæци — бэкенды хост бакæс.'
    },
    stages: {
      restart: 'OpenAmer ногæй æрвитын…',
      done: 'Ногкæнынад æххæст',
      manual: 'Ногкæнынад дæ терминалæй',
      guiSkew: 'Ног кæн десктопон приложени',
      error: 'Ногкæнынад æрлæууыд',
      idle: 'Хъазутӕ кӕнын…',
      prepare: 'Хъазутӕ кӕнын…',
      fetch: 'Æрбавгӕнын…',
      pull: 'Æввахс…',
      pydeps: 'Кӕронмӕ æркӕнын…',
      update: 'OpenAmer ног кӕнын…',
      rebuild: 'Десктоп программӕ ногӕй аразын…'
    },
    checking: 'Ногкæнынад æгурын…',
    checkFailedTitle: 'Ногкæнынад нæ бабæлвырд кодтон',
    tryAgain: 'Ногæй фæлвар',
    notAvailableTitle: 'Ногкæнынад нæй',
    unsupportedMessage: 'OpenAmer-ы ацы верси йæхæдæг приложенийы мидæгæй нæ ног кæны.',
    connectionRetry: 'Дæ бастдзинад бабæлвырд кæн æмæ ногæй фæлвар.',
    latestBody: 'Дæ верси æппæты ног у.',
    latestBodyBackend: 'Бэкенд кусы æппæты ног версиимæ.',
    allSetTitle: 'Æппæт цæттæ у',
    availableTitle: 'Ног ногкæнынад ис',
    availableBody: 'OpenAmer-ы ног верси сæвæрынмæ цæттæ у.',
    availableTitleBackend: 'Бэкенды ногкæнынад æй',
    availableBodyBackend: 'Баст OpenAmer-ы бэкенды ногдæр верси сæвæрынмæ цæттæ у.',
    availableBodyNoChangelog: 'Ногдæр верси цæттæ у. Ацы установкæйы типæн рауагъды нотæтæ нæй.',
    updateNow: 'Ныр ног кæн',
    appErrors: {
      updateLocked:
        'Апдейт æрæгъуыд: иннæ OpenAmer-ы дзæуи кæнæ терминал, openamer-имæ архайæг, ацы установкæйы дарæ. Йæ сæхгæн æмæ ногæй фæлвар.',
      updateFailed: 'Апдейт нæ фæци. Ма тæрс — ницы фесæфт. Ныр ногæй фæлварæн.'
    },
    moreChanges: count => `+ ${count} æндæр хъуамæйы нысан ${count === 1 ? '' : 's'} бафæлвард.`
  },
  install: {
    stageStates: {
      pending: 'Æнхъæлмæ',
      running: 'Установкæ кæны',
      succeeded: 'Æххæст',
      skipped: 'Ауагъд',
      failed: 'Нæ фæци'
    },
    oneTimeTitle: 'OpenAmer-æн хъæуы иу хатты установкæ',
    installCommand: 'Установкæйы командæ',
    copyCommand: 'Командæ копи кæн',
    viewDocs: 'Установкæйы документаци бакæс',
    installTo: 'Æвæрд цæудзæн',
    retryAfterRun: 'Æз æй æххæст кодтон -- ногæй фæлвар',
    setupChoiceTitle: 'OpenAmer Desktop сараз',
    setupChoiceDesc:
      'Ацы апп бæтт OpenAmer-ы шлюзæй, кæцы уæддæр архайы, кæнæ OpenAmer ацы компьютермæ локалонæй æвæр.',
    connectExistingTitle: 'Æвæрд OpenAmer-мæ бæтт',
    connectExistingShort: 'Æвæрд бæтт',
    connectExistingDesc:
      'Пайда кæн æддейæ бэкендæй сессийы токенимæ кæнæ браузеры бахизæндимæ. Локалон установкæ нæ райдайдзæн.',
    installLocalTitle: 'OpenAmer локалонæй æвæр',
    installLocalDesc: 'Æрбавгæн OpenAmer, сараз ын Python-ы æргъæвд æмæ æххæст кæн бэкенд ацы компьютерæй.',
    localStartUnavailable:
      'Локалон инсталляци райдайын нæ бафæрæзта. Ногæй райдай OpenAmer Desktop æмæ бафæлвæр ногæй.',
    remoteSetupTitle: 'Бастдзинад кæн æвæрд OpenAmer-имæ',
    remoteSetupDesc: 'Бафысс дæ шлюзы URL. OpenAmer Desktop базыддзæн, хъæуы токен æви браузерæй бацæуын.',
    remoteUrlTitle: 'Шлюзы URL',
    remoteUrlDesc: 'Пайда кæн OpenAmer-ы шлюзы бындурон URL-æй; æддæмæ уæвгæйæ ма бафтау https://.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюзы аутентификаци сбæрæг кæны...',
    probeError: 'Уыцы OpenAmer-ы шлюзмæ бахæццæ нæ бафæрæзта.',
    identityProvider: 'Дæ идентификацийы провайдер',
    authTitle: 'Аутентификаци',
    authSignedIn: 'Браузерæй бацæуын æххæст æрцыд.',
    connected: 'Баст',
    signIn: 'Бахиз',
    enterUrlFirst: 'Фыццаг бафысс шлюзы URL.',
    signInIncomplete: 'Бацæуыны уæлвæз æхгæд æрцыд, аутентификаци æххæст æрцыды размæ.',
    tokenTitle: 'Сессийы токен',
    tokenDesc: 'Бафтау сессийы токен æддæмæ уæвæг шлюзы .env файлæй.',
    pasteSessionToken: 'Бафтау сессийы токен',
    incompleteSignInTest: 'Бахиз, OAuth-æй хъахъхъæд шлюз æфæлвæрын размæ.',
    incompleteTokenTest: 'Ацы шлюз байзæрдынæй размæ сессийы токен бафысс.',
    testConnection: 'Бастдзинад бафæлвар',
    applyRemote: 'Бафтау æмæ ногæй бастдзинад скæн',
    backToSetup: 'Фæстæмæ',
    failedTitle: 'Æвæрд нæ рауад',
    settingUpTitle: 'OpenAmer Agent саразын',
    finishingTitle: 'Фæуд кæнын',
    failedDesc:
      'Æвæрды къахдзæфтæй иу нæ рауад. Windows-ы ахæмдзинад вæййы, кæд æндæр OpenAmer CLI кæнæ desktop-экземпляр кусы. Æппæт кусæг OpenAmer-экземпляртæ сæвæр, стæй ногæй фæлвар. Детæлтæ дæлдæр кæнæ desktop-логмæ бакас, æппæт транскрипт фенонмæ.',
    activeDesc:
      'Ацы савæрд иу хатт кæнын. OpenAmer installer æвзаргæтæ æртæхы æмæ дæ машинæ конфигураци кæны. Иннæ хатт куы байгом уа, ацы къахдзæф ахиздзæн.',
    fetchingManifest: 'Installer-ы манифест æртæхын...',
    error: 'Рæдыд',
    hideOutput: 'Installer-ы рауагъд басæтт',
    showOutput: 'Installer-ы рауагъд равдис',
    noOutput: 'Рауагъд нæй ма.',
    cancelling: 'Сæттын...',
    cancelInstall: 'Æвæрд сæтт',
    transcriptSaved: 'Æппæт транскрипт æвæрд æрцыд:',
    copiedOutput: 'Копи æрцыд!',
    copyOutput: 'Рауагъд копи кæн',
    reloadRetry: 'Ногæй æрбавгæн æмæ фæлвар',
    unsupportedDesc: platform =>
      `Автоматон бастæй рацæуæн æнæйаг кæнын нæй ${platform}-ы ныр. Ацы терминал æмæ æрвит команды, уæд апп нæуæгæй рацæу. Кæронмæ рацæуæнты фæстæ ацы æхсæн нæ уæд.`,
    authNeedsOauth: provider => `Ацы gateway фæлварынмæ фæххуыс кæн ${provider}-ы.`,
    signInWith: provider => `Фæххуыс кæн ${provider}-ы`,
    testSucceeded: (baseUrl, version) => `Баст ${baseUrl}${version ? ` (${version})` : ''}-мæ.`,
    progress: (completed, total) => `${completed} из ${total} шагов завершено`,
    currentStage: stage => ` -- сейчас: ${stage}`,
    lines: count => `${count} строка${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini-ы моделтæ',
        description: 'Google Gemini-ы моделтæм æнæмæнг бацæуæн.'
      },
      xai: {
        short: 'Grok-ы моделтæ',
        description: 'xAI Grok-ы моделтæм æнæмæнг бацæуæн.'
      },
      local: {
        short: 'хи хицæн хост',
        description:
          'OpenAmer-ы æрæвæр локалон кæнæ хи хицæн хостгонд OpenAI-кæнгæ endpoint-мæ (vLLM, llama.cpp, Ollama, æмæ а.д.).'
      },
      fireworks: {
        short: 'моделты директ API',
        description: 'Fireworks AI-йы хостгонд моделтӕм директ байзӕрд.'
      },
      openrouter: {
        short: 'иу дӕлӕвӕрд, бирӕ моделтӕ',
        description: 'Иу дӕлӕвӕрды фӕстӕ сӕдӕтӕ моделты хост кӕны. Ног инсталляцитӕн хорз стандарт.'
      },
      openai: {
        short: 'GPT-къласы моделтӕ',
        description: 'OpenAI-ы моделтӕм директ байзӕрд.'
      }
    },
    backToSignIn: 'Базырдмæ æрбаздæх',
    getKey: 'Ключ райс',
    replaceCurrent: 'Нырыккон ныв баив',
    pasteApiKey: 'API-ключ баппаста',
    localApiKeyPlaceholder: 'API-ключ (фæкуыст — æрмæстдæр кæд дæ endpoint-æн хъæуы)',
    couldNotSave: 'Æвдисæн нæ бавæрд.',
    connecting: 'Æрбаст кæны',
    update: 'Баив',
    flowSubtitles: {
      pkce: 'Дæ браузер ачиндзын кæны базырдмæ, уый фæстæ дарддæр кæны ам',
      device_code: 'Дæ браузеры бачиндзын кæны бæрæггæнæн фарс — OpenAmer æрбаст кæны автоматикæй',
      external: 'Базырд иу хатт дæ терминалы, уый фæстæ æрбаздæх чатмæ'
    },
    signInFailed: 'Базырд нæ рауад. Фæлвар æй.',
    pickDifferentProvider: 'Æндæр провайдер равзар',
    authorizeThere: 'Уым OpenAmer-æн бар ратт.',
    headerTitle: 'Ӕрцӕуӕм, уӕ OpenAmer Agent-имӕ баиуарӕм',
    headerDesc: 'Моделты провайдер баст кӕн, цӕмӕй ныхас райдайай. Фылдӕр варианттӕ иу кликӕй иуарӕнц.',
    preparingInstall: 'OpenAmer-ы инсталляци фӕуы. Фыццаг хатт минутӕй къаддӕр и.',
    starting: 'OpenAmer райдайы…',
    lookingUpProviders: 'Провайдертӕ агурын...',
    collapse: 'Ӕрбаст кӕнын',
    otherProviders: 'Ӕндӕр провайдертӕ',
    haveApiKey: 'Мӕм API дӕлӕвӕрд ис',
    chooseLater: 'Провайдер фӕстӕдӕр равзарын',
    recommended: 'Рекомендацигонд',
    connected: 'Баст',
    featuredPitch: 'Иу абонемент, 300+ фронтирон моделтӕ — OpenAmer-ы куыстӕн рекомендацигонд фӕндаг',
    fireworksPitch: 'Моделты директ API — Fireworks-ы хостгонд фронтирон моделтӕ',
    openRouterPitch: 'Иу дӕлӕвӕрд, сӕдӕтӕ моделтӕ — хорз стандарт',
    copyAuthCode: 'Авторизацийы код копи кæн æмæ йæ дæлдæр сæвæр.',
    pasteAuthCode: 'Авторизацийы код сæвæр',
    reopenAuthPage: 'Авторизацийы страницæ ногæй багом',
    reopenSignInPage: 'Бакомы страницæ ногæй багом',
    waitingAuthorize: 'Дæ авторизацимæ æнхъæлдæм...',
    signedIn: 'Æз бакомдæн',
    reopenVerification: 'Бæлвырддзинады страницæ ногæй багом',
    copy: 'Копи',
    defaultModel: 'Стандартон модель',
    freeTier: 'Æнæфыст къæпхæн',
    free: 'Æнæфыст',
    change: 'Баив',
    startChatting: 'Райдай',
    startingSignIn: provider => `Начинаю вход для ${provider}...`,
    verifyingCode: provider => `Проверяю ваш код с ${provider}...`,
    connectedProvider: provider => `${provider} подключён`,
    connectedPicking: provider => `${provider} подключён. Выбираю модель по умолчанию...`,
    signInWith: provider => `Войти с ${provider}`,
    openedBrowser: provider => `Мы открыли ${provider} в вашем браузере.`,
    autoBrowser: provider =>
      `Мы открыли ${provider} в вашем браузере. Авторизируйте OpenAmer там, и вы будете подключены автоматически — ничего не нужно копировать или вставлять.`,
    externalPending: provider =>
      `${provider} входит через свой собственный CLI. Запустите эту команду в терминале, затем вернитесь и выберите "Я вошёл":`,
    deviceCodeOpened: provider => `Мы открыли ${provider} в вашем браузере. Введите этот код там:`,
    pro: 'Проф',
    price: (input, output) => `${input} уæ / ${output} æ æ Mtok`,
    docs: provider => `${provider} док`
  },
  modelPicker: {
    title: 'Модель баив',
    current: 'ныры:',
    unknown: '(æнæбæрæг)',
    search: 'Провайдертæ æмæ модельтæ фильтр кæн...',
    noModels: 'Модельтæ нæ ссардтой.',
    addProvider: 'Провайдер бафтау',
    loadFailed: 'Моделтæ æвзарын нæ бантыст',
    noAuthenticatedProviders: 'Аутентификацигонд провайдертæ нæй.',
    proNeedsSubscription: 'Pro модельтæн хъæуы фист OpenAmer абонемент.',
    free: 'Æнæфист',
    freeTier: 'Æнæфист къæпхæн',
    priceTitle: 'Бацæуæн / Рацæуæн аргъ милуан токенмæ',
    wasPrice: 'уыд',
    pro: 'Проф'
  },
  shell: {
    modelOptions: {
      noOptions: 'Ацы модельӕн опцитӕ нӕй',
      options: 'Опцитӕ',
      thinking: 'Хъуыды кӕнын',
      fast: 'Тӕрхъуыд',
      effort: 'Хъару',
      minimal: 'Минималон',
      low: 'Низӕг',
      medium: 'Астӕуон',
      high: 'Бӕрзонд',
      xhigh: 'Тынг бӕрзонд',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Моделы опциты фӕивд нӕ бантыст',
      fastFailed: 'Тӕрхъуыд режимы фӕивд нӕ бантыст'
    },
    gatewayMenu: {
      gateway: 'Гейтвей',
      connected: 'Баст',
      connecting: 'Баст кӕны',
      offline: 'Офлайн',
      inferenceReady: 'Инференс ӕззиугӕ',
      inferenceNotReady: 'Инференс нӕ ӕззиугӕ',
      checkingInference: 'Инференс иртæсын',
      disconnected: 'Æнæбаст',
      openSystem: 'Системæйы панель багом кæн',
      recentActivity: 'Фæстаг архайд',
      viewAllLogs: 'Æппæт логтæ фен →',
      messagingPlatforms: 'Хабардзынады платформæтæ',
      connection: label => `Сылдæ: ${label}`
    },
    windowControls: 'Рувæнды контролтæ',
    paneControls: 'Панелы контролтæ',
    appControls: 'Программæйы контролтæ',
    modelMenu: {
      search: 'Моделтæ агурын',
      noModels: 'Моделтæ не ссарынц',
      editModels: 'Моделтæ ивын…',
      refreshModels: 'Моделтæ ног кæнын',
      fast: 'Тагъд'
    },
    approvalMode: {
      title: 'Бæлвырдгæнæн режим',
      manual: 'Хæдæг',
      manualDescription: 'Бæлвырдгæнæн домгæ архайдтæ размæ бафарс',
      smart: 'Зондджын',
      smartDescription: 'Архайдтæ автоматиконæй аргъ кæн æмæ куы хъæуа, уæд бафарс',
      off: 'Æнæархайгæ',
      offDescription: 'Бæлвырдгæнæн фарстытæ æнæ æххæст кæн',
      ariaLabel: mode => `Утверждæнæнæ: ${mode}`
    },
    statusbar: {
      unknown: 'Æнæбæрæг',
      restart: 'Ногæй райдайын',
      update: 'Ног кæнын',
      updateInProgress: 'Ног кæнын цæуы',
      closeCommandCenter: 'Командæйы центр æхгæн',
      openCommandCenter: 'Командæйы центр багом кæн',
      showTerminal: 'Терминал æвдис',
      contextUsage: 'Контексты пайда',
      contextUsagePanel: {
        categories: {
          conversation: 'Ныхас',
          memory: 'Бамбыст',
          rules: 'Æгъдæуттæ',
          skills: 'Хъомыстæ',
          subagent_definitions: 'Суб-агентты æмбарынгæнæнтæ',
          system_prompt: 'Системæйы промпт',
          tool_definitions: 'Мигæнæнты æмбарынгæнæнтæ',
          mcp: 'MCP'
        },
        empty: 'Контексты датæтæ нæма ис',
        loading: 'Декъуынгæйæ рафыст…',
        title: 'Контексты пайда',
        percentFull: percent => `${percent}% дзаг`,
        tokenSummary: (used, max) => `${used} / ${max} токены`
      },
      openContextUsage: 'Контексты пайдайы рафыст бакæсын',
      session: 'Сесси',
      runtimeSessionElapsed: 'Сессийы архайды рæстæг рацыд',
      yoloOn:
        'YOLO æвзæрст — тæссаг командæтæ автоматиконæй фидар кæны. Æхгæнынмæ бакæс. Shift+click æй глобалонæй ивы.',
      yoloOff: 'YOLO æхгæд — тæссаг командæтæ автоматиконæй фидар кæнынмæ бакæс. Shift+click æй глобалонæй ивы.',
      modelNone: 'нæй',
      noModel: 'модел нæй',
      switchModel: 'Модел ивын',
      hideTerminal: 'Терминал басын',
      gateway: 'Гейтвей',
      gatewayReady: 'Хъазуат',
      gatewayNeedsSetup: 'Садзын хъæуы',
      gatewayChecking: 'Бæлвырд кæны',
      gatewayConnecting: 'Баст кæны',
      gatewayOffline: 'Æнæбаст',
      gatewayRestarting: 'Ногæй скуысы…',
      gatewayTitle: 'OpenAmer-ы хъуыдыкæныны гейтвейы статус',
      agents: 'Агенттæ',
      closeAgents: 'Агентты сæхгæнын',
      openAgents: 'Агентты байгом кæнын',
      cron: 'Крон',
      openCron: 'Крон-хæстæ байгом кæнын',
      webhooks: 'Вебхуктæ',
      openWebhooks: 'Вебхуктæ байгом кæнын',
      starmap: 'Зæрдылдарæны график',
      openStarmap: 'Зæрдылдарæны график байгом кæнын',
      turnRunning: 'Куысы',
      currentTurnElapsed: 'Ацы къæпхæны рацыд рæстæг',
      openModelPicker: 'Модель равзарæн байгом кæн',
      modelPinned: 'Ды æй бафидардтай; ног чаттæ Æвæрдты стандарты бæсты уый пайда кæнынц',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} зæ ${branch}`,
      desktopVersion: version => `OpenAmer Десктоп v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Рэмот: ${host}`,
      connectionCloud: host => `Мигъ: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Мигъмæ баст ${host} · баххæст кæнынмæ ныхъхъаз`,
      connectionSshTooltip: host => `SSH-æй баст ${host} · баххæст кæнынмæ ныхъхъаз`,
      connectionRemoteTooltip: host => `Дард бэкендмæ баст ${host} · баххæст кæнынмæ ныхъхъаз`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `къабаз ${branch}`,
      subagents: count => `${count} дæлагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} нæ баххæст`,
      running: count => `${count} кусы`,
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  modelVisibility: {
    title: 'Моделтæ',
    search: 'Моделтæ агурын',
    noAuthenticatedProviders: 'Аутентификацигонд провайдертæ нæй.',
    addProvider: 'Провайдер æфтауын…'
  },
  rightSidebar: {
    aria: 'Рагъулон фарс',
    panelsAria: 'Рагъулон фарсы панельтæ',
    files: 'Файлты системæ',
    terminal: 'Терминал',
    noFolderSelected: 'Папкæ нæ равзæрст',
    changeCwdTitle: 'Куысгæ каталог аивын',
    remotePickerTitle: 'Дистанцион папкæ равзар',
    remotePickerDescription: 'Баст бэкенды папкæтæм æркаст кæн.',
    remotePickerSelect: 'Папкæ равзар',
    openFolder: 'Папкæ байгом кæн',
    refreshTree: 'Бæлас ног кæн',
    collapseAll: 'Æппæт папкæтæ бахъуыз кæн',
    previewUnavailable: 'Развæлгъау нæй',
    noProjectTitle: 'Проект нæй',
    noProjectBody: 'Проект байгом кæн, цæмæй йæ файлтæм æркаст кæнай æмæ ивдтытæ сбæрæг кæнай.',
    noProjectOpen: 'Байгом проект нæй',
    noDiffs: 'Диффтæ нæй',
    unreadableTitle: 'Бакæсæн нæй',
    emptyTitle: 'Афтид',
    emptyBody: 'Ацы папкæ афтид у.',
    treeErrorTitle: 'Бæласы рæдыд',
    treeErrorBody: 'Файлы бæлас ацы папкæ равдисгæйæ рæдыд рауад.',
    tryAgain: 'Ногæй фæлвар',
    loadingTree: 'Файлы бæлас æвзары',
    loadingFiles: 'Файлтæ æвзары',
    terminalHide: 'Терминал æмбæхс',
    terminalsAria: 'Терминалтæ',
    terminalNew: 'Ног терминал',
    terminalCloseOthers: 'Æндæртæ æхгæн',
    terminalCloseAll: 'Æппæт æхгæн',
    addToChat: 'Чатмæ бафтау',
    folderTip: cwd => `${cwd} — клик къабæрæг кæн фæлварæн`,
    couldNotPreview: path => `Нæй уыдзы превью æвдисæн ${path}`,
    unreadableBody: error => `Нæй уыдзы фæлварæнæй ахуыр кæнын (${error}).`
  },
  preview: {
    tab: 'Разæркаст',
    closeOthers: 'Æндæртæ æхгæн',
    closeToRight: 'Рахиз æхгæн',
    closeAll: 'Æппæт æхгæн',
    closePane: 'Разæркасты панель æхгæн',
    loading: 'Разæркаст æвзары',
    unavailable: 'Разæркаст нæй',
    opening: 'Рагом кæны...',
    hide: 'Ауадзын',
    openPreview: 'Развæлгъау рагом кæнын',
    openInBrowser: 'Браузеры рагом кæнын',
    sourceLineTitle: 'Клик æвзарынæн · Shift-клик даргъ кæнынæн · композермæ тын',
    source: 'РАЙДАД',
    renderedPreview: 'РАЗВÆЛГЪАУ',
    diff: 'ХИÆМХЪÆУЫН',
    unknownSize: 'Æнæзонгæ ас',
    binaryTitle: 'Ацы файл бинарон файл хуызæн кæсы',
    largeTitle: 'Ацы файл стыр у',
    previewAnyway: 'Æнæмæнгæй развæлгъау кæнын',
    truncated: 'Æвдисы фыццаг 512 КБ.',
    noInlineTitle: 'Inline-развæлгъау нæй',
    edit: 'Ивын',
    editing: 'Ивыны',
    unsavedChanges: 'Æнæбахъæд ивдтытæ',
    diskChangedTitle: 'Файл дискыл ивд æрцыд',
    diskChangedBody:
      'Ацы файл ивд æрцыд, куы йæ рагом кодтай, уæдæй. Йæ дæ версиимæ ныффай, кæнæ дæ ивдтытæ ауадз æмæ йæ ногæй рагом кæн?',
    overwrite: 'Бафыссын',
    discardReload: 'Ныппырх кӕнын ӕмӕ ногӕй ӕрбафтын',
    console: {
      deselect: 'Ныфыст равзӕрд сисын',
      select: 'Ныфыст равзарын',
      copyFailed: 'Консолы рацыды копи кӕнын нӕ фӕуыд',
      copyEntry: 'Ацы ныфыст копи кӕнын',
      sendEntry: 'Ацы ныфыст чатмӕ арвитын',
      resize: 'Фенын консолы ас ивын',
      title: 'Фенын консол',
      sendToChat: 'Чатмӕ арвитын',
      copySelected: 'Равзӕрд къопибуфермӕ копи кӕнын',
      copyAll: 'Ӕппӕт къопибуфермӕ копи кӕнын',
      copy: 'Копи кӕнын',
      clear: 'Сыгъд кӕнын',
      empty: 'Консолы фыстӕгтӕ нӕма ис.',
      promptHeader: 'Фенын консол:',
      sentTitle: 'Чатмӕ арвыст',
      messages: count => `${count} консольные сообщения`,
      selected: count => `${count} выбрано`,
      sentMessage: count => `${count} лог-запись${count === 1 ? 'y' : 'ies'} добавлен в композер`
    },
    web: {
      appFailedToBoot: 'Фенын аппликаци нӕ бафтыд',
      serverNotFound: 'Сервер нӕ ссардӕуыд',
      failedToLoad: 'Фенын ӕрбафтын нӕ фӕуыд',
      tryAgain: 'Ногæй фæлвар',
      restarting: 'OpenAmer ногæй байдайы...',
      askRestart: 'OpenAmeræй сервер ногæй байдайын курын',
      restartingTitle: 'Разæвдысты сервер ногæй байдайы',
      restartingMessage: 'OpenAmer кусы æнæвдисæгæй. Разæвдысты консолы фенæн прогресс.',
      restartFailed: 'Серверы ногæй байдайын нæ рауад',
      hideConsole: 'Разæвдысты консоль басæттын',
      showConsole: 'Разæвдысты консоль равдисын',
      hideDevTools: 'Разæвдысты DevTools басæттын',
      openDevTools: 'Разæвдысты DevTools байгом кæнын',
      unknownError: 'Æнæзонгæ рæдыд',
      restartedTitle: 'Разæвдысты сервер ногæй байдыд',
      reloadingNow: 'Ныр разæвдыст ногæй æвзарын.',
      restartFailedTitle: 'Разæвдысты ногæй байдайын нæ рауад',
      restartFailedMessage: 'OpenAmer сервер ногæй байдайын нæ бафæрæзта.',
      stillWorking: 'OpenAmer ма кусы, фæлæ ногæй байдайыны хабар нæма æрбацыд. Серверы командæ, гæнæн ис, разæй кусы.',
      workspaceReloading: 'Куысты бынат фæивта, разæвдыст ногæй æвзарын',
      moduleMimeDescription:
        'Модулон скрипттæ æвзарынц æвзæр MIME-типæй. Ацы хъуыддаг фылдæр хатт нысан кæны: статикон файлты сервер æвзары Vite/React æппæрцæуæг, проектæн йæ dev-серверы бæсты.',
      unreachableDescription: 'Разæвдысты фарсмæ æрхæццæ нæ рауад.',
      fallbackTitle: 'Разæвдыст',
      lookingRestart: taskId => `OpenAmer сервер предпросмотра ищет перезапуска (${taskId})`,
      startRestartFailed: message => `Не удалось запустить перезапуск сервера: ${message}`,
      finishedRestarting: message =>
        `OpenAmer сервер предпросмотра перезапуск завершил${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Перезапуск сервера не удался: ${message}`,
      fileChanged: url => `Файл изменен, перезагрузка предпросмотра: ${url}`,
      filesChanged: (count, url) => `${count} изменения файла, перезагрузка предпросмотра: ${url}`,
      watchFailed: message => `Не удалось наблюдать файл предпросмотра: ${message}`,
      loadFailedConsole: (code, message) => `Загрузка не удалась${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Открыть ${url}`
    },
    closeTab: label => `Фæлварæн фæлварæн кæнын ${label}`,
    linkHint: '⌘/Ctrl-клик кæн превью панелы',
    binaryBody: label => `${label}-ы превью æвдисæн цыдæр ныхасы нæхъæн текст æвдисын кæны.`,
    largeBody: (label, size) => `${label} у ${size}. OpenAmer фæстæмæ дæр 512 КБ æвдисдзæн.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} æмæ уыдзы контекстмæ æдæмæ хауын.`,
    saveFailed: message => `Нæй уыдзы хъусын: ${message}`
  },
  zones: {
    showHeader: 'Сæр равдисын',
    hideHeader: 'Сæр басусæг кæнын',
    minimize: 'Фæкъаддæр кæнын',
    restore: 'Раргом кæнын',
    closeRunningTitle: 'Кусæг таб æхгæнын?',
    closeRunningBody:
      'Ацы чат ма кусы (кæнæ дæ бацæуæг æнхъæлмæ кæсы). Таб æхгæнынæй уый басусæг вæййы — сесси йæ прогресс хæссы æмæ йæ фарсбарылæй ногæй гом кæнынæн ис.',
    closeRunningConfirm: 'Таб æхгæнын',
    closeOthers: 'Иннæтæ æхгæнын',
    closeToRight: 'Рахизæй æхгæнын',
    closeAll: 'Æппæт æхгæнын',
    newSessionTab: 'Ног сессийы таб',
    dirUp: 'Уæлæ',
    dirDown: 'Дæлæ',
    dirLeft: 'Галиу',
    dirRight: 'Рахиз',
    pluginDisabledBody: 'Йæ ногæй бакусын кæнын «Уагæвæрдтæ → Плагинтæ»-йы, панель фæстæмæ æрбахæссынæн.',
    editTitle: 'Фæзуаттæ',
    editHint: 'Фæзуат равзар, кæнæ панельтæ зонæты ’хсæн асæтт. Зонæ дих кæнынæн рахиз кнопкæй ныццæв.',
    reset: 'Фæстæмæ æвæрын',
    templates: 'Хуызæгтæ',
    custom: 'Хион',
    newGridLayout: 'Ног сеткæйы æрæзт',
    saveCurrentAs: 'Ныры æрæзт шаблонæй бавæр',
    nameLayoutPlaceholder: 'Ацы æрæзтæн ном рат…',
    zoneEditorTitle: 'Зонæты редактор',
    editorHintPre: 'Клик æмæ хайын ·',
    editorHintPost: 'линийы аивы · зонæтыл хæцын æмæ баиу кæнын · иумæйаг фæрстæм хæцын æмæ ас аивын',
    templateColumns: 'Колонкæтæ',
    templateRows: 'Рæнхъытæ',
    templateGrid: 'Сеткæ',
    templatePriority: 'Приоритет',
    saveApply: 'Бавæр æмæ архай',
    notExpressible: 'Ацы æрæзт æрбæттæн кæны (пинвил) — нырма нæ бæззы нывæндон хайадты хуызæн',
    split: dir => `Ахицӕн кӕн ${dir}`,
    move: dir => `Змӕлд кӕн ${dir}`,
    pluginDisabled: pluginId => `Плагин "${pluginId}" ӕнӕкусгӕ`,
    missingPane: paneId => `Панель нӕй: ${paneId}`,
    deletePreset: name => `Аппӕрст кӕн ${name}`,
    zoneTag: index => `зонӕ ${index}`,
    mergeZones: count => `Баиуар ${count} зонӕтӕ`,
    customZoneName: count => `Хицӕн ${count}-зонӕ`,
    layoutNamePlaceholder: fallback => `Ӕвӕрды ном (${fallback})`,
    zoneCount: count => `${count} зонӕтӕ`
  },
  assistant: {
    thread: {
      loadingSession: 'Сесси багæнгæ',
      showEarlier: 'Раздæры фыстæгтæ æвдисын',
      loadingResponse: 'OpenAmer дзуапп багæнгæ у',
      thinking: 'Хъуыды кæны',
      copy: 'Копи',
      refresh: 'Ног кæнын',
      moreActions: 'Фылдæр архайдтæ',
      branchNewChat: 'Ног чаты къабаз',
      dismissError: 'Рæдыд æрæвæрын',
      readAloudFailed: 'Хъæрæй кæсын нæ рауад',
      preparingAudio: 'Аудио цæттæ цæуы...',
      stopReading: 'Кæсын æрлæууын',
      readAloud: 'Хъæрæй кæсын',
      editMessage: 'Хабар ивын',
      expandMessage: 'Хабар рарæзун',
      scrollToBottom: 'Бынмæ æрхизын',
      stop: 'Æрлæууын',
      restorePrevious: 'Раздæры чекпойнт сæрæвæрын',
      restoreCheckpoint: 'Чекпойнт сæрæвæрын',
      restoreFromHere: 'Чекпойнт сæрæвæрын — ацы промптæй ногæй æххæст кæнын',
      restoreTitle: 'Ацы чекпойнтмæ сæрæвæрын?',
      restoreBody: 'Ацы промптæй фæстæдæр цыдæриддæр ис, уый ныхасæй сисд æрцæуы, æмæ промпт амæй ногæй æххæст кæны.',
      restoreConfirm: 'Сæрæвæрын æмæ ногæй æххæст кæнын',
      restoreNext: 'Иннæ чекпойнт сæрæвæрын',
      goForward: 'Размæ цæуын',
      sendEdited: 'Ивд хабар арвитын',
      attachingFile: 'Баст цæуы...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Абон, ${time}`,
      yesterday: time => `Знон, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюз æбаст не у',
      sendFailed: 'Бар раттыны дзуапп арвитын нæ бантыст',
      run: 'Æххæст кæн',
      command: 'Командæ',
      moreOptions: 'Бар раттыны фылдæр варианттæ',
      allowSession: 'Ацы сеансæн бар ратт',
      alwaysAllowMenu: 'Æдзух бар ратт…',
      jumpToApproval: 'Бар раттын хъæуы',
      reject: 'Нæ бар кæн',
      alwaysTitle: 'Ацы командæн æдзух бар раттын?',
      alwaysAllow: 'Æдзух бар ратт',
      alwaysDescription: pattern =>
        `Уый кæны «${pattern}» паттерн дзынд разныхорæн списокы (~/.openamer/config.yaml). OpenAmer больше не спросит уыцы командæй — нæхæтæг æвидæр.`
    },
    clarify: {
      notReady: 'Баясгæнæн бафарст ныридæг нæ цæттæ',
      gatewayDisconnected: 'OpenAmer шлюз æбаст не у',
      sendFailed: 'Баясгæнæн дзуапп арвитын нæ бантыст',
      loadingQuestion: 'Фарст æвæрын…',
      other: 'Æндæр (дзуапп ныффысс)',
      placeholder: 'Дзуапп ныффысс…',
      skip: 'Ахиз',
      skipped: 'Ахизт',
      continueLabel: 'Дарддæр',
      lateAnswerTip: 'Ацы дзуапп дарддæр хабарæн черновик скæн',
      lateAnswerHint: 'Ацы промпт нал æнхъæлмæ кæсы. Йæ дарддæр хабарæн черновик скæнынæн равзар вариант.',
      lateAnswer: (question, choice) => `Re: "${question}" — мæ ответ: ${choice}`
    },
    tool: {
      statusRecovered: 'Растгонд',
      statusDone: 'Æххæст',
      actions: {
        read: 'Каст',
        reading: 'Касын',
        opened: 'Гомгонд',
        opening: 'Гом кæнын',
        failedToOpen: 'Гом кæнын нæ рауад',
        searched: 'Агуырд',
        searching: 'Агурын',
        ran: 'Æххæстгонд',
        running: 'Æххæст кæнын',
        ranCode: 'Код æххæстгонд',
        runningCode: 'Скрипт кæнын'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        browser_click: {
          done: 'Фарсы элемент цъыпайд',
          pending: 'Фарсы элемент цъыпайын',
          pendingAction: 'Цъыпайын'
        },
        browser_fill: {
          done: 'Формæйы бынат æххæстгонд',
          pending: 'Формæйы бынат æххæст кæнын',
          pendingAction: 'Бафтауын'
        },
        browser_navigate: {
          done: 'Байгомгонд фарс',
          pending: 'Фарс байгом кæнын',
          pendingAction: 'Байгом кæнын'
        },
        browser_snapshot: {
          done: 'Фарсы снимок æрцахст',
          pending: 'Фарсы снимок æрцахсын',
          pendingAction: 'Æрцахсын'
        },
        browser_take_screenshot: {
          done: 'Экраны снимок æрцахст',
          pending: 'Экраны снимок æрцахсын',
          pendingAction: 'Æрцахсын'
        },
        browser_type: {
          done: 'Фарсыл ныффыст',
          pending: 'Фарсыл фыссын',
          pendingAction: 'Фыссын'
        },
        clarify: {
          done: 'Фарст бафарст',
          pending: 'Фарст бафарсын',
          pendingAction: 'Бафарсын'
        },
        cronjob: {
          done: 'Cron-куыст',
          pending: 'Cron-куыст нысан кæнын',
          pendingAction: 'Нысан кæнын'
        },
        edit_file: {
          done: 'Ивд файл',
          pending: 'Файл ивын',
          pendingAction: 'Ивын'
        },
        session_search_recall: {
          done: 'Сессийы истори агуырдта',
          pending: 'Сессийы истори агуры',
          pendingAction: 'Агуры'
        },
        terminal: {
          done: 'Командæ æххæст кодта',
          pending: 'Командæ æххæст кæны',
          pendingAction: 'Æххæст кæны'
        },
        todo: {
          done: 'Хъуыддæгтæ ногæй фæивта',
          pending: 'Хъуыддæгтæ ногæй ивы',
          pendingAction: 'Ногæй ивы'
        },
        vision_analyze: {
          done: 'Ныв анализ скодта',
          pending: 'Ныв анализ кæны',
          pendingAction: 'Анализ кæны'
        },
        web_extract: {
          done: 'Веб-страницæ бакаст',
          pending: 'Веб-страницæ касы',
          pendingAction: 'Касы'
        },
        web_search: {
          done: 'Веб агуырдта',
          pending: 'Веб агуры',
          pendingAction: 'Агуры'
        },
        write_file: {
          done: 'Файл баивта',
          pending: 'Файл ивы',
          pendingAction: 'Редакци кæнын'
        },
        execute_code: {
          done: 'Код æххæстгонд',
          pending: 'Скрипт кæнын',
          pendingAction: 'Скрипт кæнын'
        },
        image_generate: {
          done: 'Сарæзт ныв',
          pending: 'Ныв саразын',
          pendingAction: 'Саразын'
        },
        list_files: {
          done: 'Номхыгъдгонд файлтæ',
          pending: 'Файлтæ номхыгъд кæнын',
          pendingAction: 'Номхыгъд кæнын'
        },
        patch: {
          done: 'Патчгонд файл',
          pending: 'Файл патч кæнын',
          pendingAction: 'Патч кæнын'
        },
        read_file: {
          done: 'Файл каст',
          pending: 'Файл кæсын',
          pendingAction: 'Кæсын'
        },
        search_files: {
          done: 'Файлтæ агуырд',
          pending: 'Файлтæ агурын',
          pendingAction: 'Агурын'
        }
      },
      code: 'Код',
      copyCode: 'Код копи кæн',
      renderingImage: 'Ныв рендеринг',
      copyOutput: 'Рауадзæн копи кæн',
      copyCommand: 'Командæ копи кæн',
      copyContent: 'Мидис копи кæн',
      copyUrl: 'URL копи кæн',
      copyResults: 'Результаттæ копи кæн',
      copyQuery: 'Фарст копи кæн',
      copyFile: 'Файл копи кæн',
      copyPath: 'Фæндаг копи кæн',
      outputAlt: 'Инструмент рауадзæн',
      rawResponse: 'Сыгъдæг дзуапп',
      copyActivity: 'Архайд копи кæн',
      recoveredOne: '1 нæбантыст къахæджы фæстæ растад',
      failedOne: '1 къахæг нæ бантыст',
      statusRunning: 'Цæуы',
      statusError: 'Рæдыд',
      recoveredMany: count => `Восстановлено пæсд ${count} фæлгæн шагæнты`,
      failedMany: count => `${count} шаг æфсæрдыг`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Кæнæд ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Кæнæд ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer-ы шлюз баст нæу',
    sudoSendFailed: 'sudo-йы пароль арвысын нæ бантыст',
    secretSendFailed: 'Секрет арвысын нæ бантыст',
    sudoTitle: 'Администраторы пароль',
    sudoDesc:
      'OpenAmer-æн хъæуы дæ sudo-йы пароль привилегирован командæ æххæст кæнынæн. Уый арвыст цæуы æрмæст дæ локальон агентмæ.',
    sudoPlaceholder: 'sudo-йы пароль',
    secretTitle: 'Секрет хъæуы',
    secretDesc: 'OpenAmer-æн дарддæр цæуынæн хъæуы креденциал.',
    secretPlaceholder: 'Секреты нысаниуæг'
  },
  desktop: {
    audioReadFailed: 'Фыст аудио бакæсын нæ бантыст',
    sessionUnavailable: 'Сесси нæй',
    createSessionFailed: 'Ног сесси саразын нæ бантыст',
    promptFailed: 'Промпт нæ бантыст',
    providerCredentialRequired: 'Дæ фыццаг хабар арвысынæй размæ бафтау провайдеры креденциал.',
    emptySlashCommand: 'афтид slash-командæ',
    desktopCommands: 'Десктопы командæтæ',
    yoloArmed: 'YOLO ацы чатæн æрæвæрд æрцыд',
    yoloOff: 'YOLO нæй',
    yoloToggleFailed: 'YOLO-йы ивд нæ бантыст',
    unknownProfile: 'Æнæзонгæ профиль',
    setProfileFailed: 'Профиль æвæрын нæ бантыст',
    sttDisabled: 'Дзургæйы текстмæ аивын æвæрдтыты æхгæд у.',
    stopFailed: 'Æрлæууын нæ бантыст',
    regenerateFailed: 'Ногæй саразын нæ бантыст',
    editFailed: 'Ивын нæ бантыст',
    resumeFailed: 'Дарддæр кæнын нæ бантыст',
    resumeStrandedTitle: 'Ацы сесси нæ бафтыд',
    resumeStrandedBody:
      'Ацы сессимæ бастдзинад нæ бантыст æмæ автоматикон ногæй бафæлвæрдтæ фæстагмæ æрцыдысты. Шлюз кусы, уый сбæрæг кæн, стæй ногæй бафæлвæр.',
    resumeRetry: 'Ногæй бафæлвæр',
    nothingToBranch: 'Къабаз кæнынæн ницы ис',
    branchNeedsChat: 'Къабаз кæнынмæ раздæр чат райдай кæн æви дарддæр кæн.',
    sessionBusy: 'Сесси æххæст у',
    branchStopCurrent: 'Ацы чаты къабаз кæнынмæ раздæр ныры раунд æрлæуу кæн.',
    branchNoText: 'Ацы фыстæгæй къабаз кæнынæн текст нæй.',
    branchFailed: 'Къабаз кæнын нæ бантыст',
    deleteFailed: 'Хафын нæ бантыст',
    archived: 'Архивгонд',
    archiveFailed: 'Архив кæнын нæ бантыст',
    cwdChangeFailed: 'Кусæг директори ивын нæ бантыст',
    cwdStagedTitle: 'Кусæг директори æвæрд æрцыд',
    cwdStagedMessage: 'Десктоп бэкенд ногæй райс, цæмæй cwd ивддзинæдтæ ацы активон сессимæ бахæссой.',
    modelSwitchFailed: 'Модель ивын нæ бантыст',
    sessionExported: 'Сесси экспорт æрцыд',
    sessionExportFailed: 'Сесси экспорт кæнын нæ бантыст',
    imageSaved: 'Ныв æвæрд æрцыд',
    downloadStarted: 'Æрбаласын райдыдта',
    restartToUseSaveImage: 'Ныв æвæрынмæ пайда кæнынæн OpenAmer Desktop ногæй райс.',
    restartToSaveImages: 'Нывтæ æвæрынæн OpenAmer Desktop ногæй райс',
    imageDownloadFailed: 'Ныв æрбаласын нæ бантыст',
    openImage: 'Ныв багом кæн',
    downloadImage: 'Ныв æрбалас',
    savingImage: 'Ныв æвæрын',
    imagePreviewFailed: 'Ныв разæвæрд нæ бантыст',
    imageAttach: 'Ныв баиу кæн',
    imageWriteFailed: 'Ныв дискмæ ныффыссын нæ бантыст.',
    imageAttachFailed: 'Ныв баиу кæнын нæ бантыст',
    attachImages: 'Нывтæ баиу кæн',
    clipboard: 'Клипборд',
    skillCommandsAvailable: count => `${count} скилл-командæ available.`,
    warningLine: message => `бæлхæн: ${message}`,
    yoloSystem: active => `ЙОЛО ${active ? 'on' : 'off'} ацы сессийы`,
    yoloTitle: 'ЙОЛО',
    profileStatus: current =>
      `Профиль: ${current}. Уырысс /profile <name> æмæ алкъуыбыр «Нæуæг сессийы» кæнын, æндæр профильы чат райдайынæн.`,
    noProfileNamed: (target, available) => `Профиль «${target}» нæй. Æрмæст: ${available}`,
    newChatsProfile: name => `Нæуæг чаттæ профили ${name}ы райдайдзынæн.`,
    branchTitle: n => `Черновик: ветвь №${n}`,
    noClipboardImage: 'Буфер обмены нæма ссывзы сæр',
    clipboardPasteFailed: 'Буфер обмены нæ бафæрст',
    dropFiles: 'Файлтæ ныууагът',
    handoff: {
      pickPlatform: 'Иу аргъ куыд æрбавæрын',
      success: platform => `${platform}мæ æрвыст. Цыма уыцы ныхæстæ кæнын мауæд.`,
      systemNote: platform => `↻ ${platform}мæ æрвыст — уыцы ныхæстæ кæнын мауæд.`,
      failed: error => `Передача не удалась: ${error}`,
      timedOut: 'Время ожидания шлюза истекло. Запущен ли `openamer gateway`?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Программон нывгӕнӕн кусӕ — дӕлдӕр экраны фӕзынд (${reason}). GPU-ы ӕвзӕрӕн ӕхгӕд у, цӕмӕй экран ма фӕлӕбурӕд.`
  },
  errors: {
    genericFailure: 'Что-то пошло не так',
    boundaryTitle: 'В интерфейсе что-то сломалось',
    boundaryDesc: 'Произошла непредвиденная ошибка. Ваши чаты и настройки не пострадали.',
    reloadWindow: 'Перезагрузить окно',
    openLogs: 'Открыть журналы'
  },
  ui: {
    search: {
      clear: 'Аразы тӕргӕ'
    },
    pagination: {
      label: 'страницӕты номыр',
      previous: 'Раст',
      previousAria: 'Раст страницӕмӕ',
      next: 'Дард',
      nextAria: 'Дард страницӕмӕ'
    },
    sidebar: {
      title: 'Фарсон панель',
      description: 'Мобилон фарсон панель равдысы.',
      toggle: 'Фарсон панель ивын'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Агент OpenAmer готов.',
          'Что мы создаём сегодня?',
          'Начните с чего угодно.',
          'Ваше рабочее пространство — в одном запросе.',
          'Готов, когда вы готовы.'
        ],
        bodies: [
          'Удзурд рац, ошибкæ рацæхæр, уæддæ репо-йæ линк радæл. Æз код уынын дæр, инструментты хъусын дæр, дæShipping-ы кæнæн дæр уын',
          'Таскæр дæ хъæдæг найрæд. Æз зæронд инструментты сæрхæссæн, планæр радзынæн æмæ рисконд хъæдæгтæй радзæрæн',
          'Файлы путь, traceback уæддæр уынонд идеæ радæл. Æз уынонæн, кæдæй цæуын æмæ кæдæй зæгъдæн',
          'Репо-йæ поиск кæн, файлты æхсæн кæн, тестытæ хъусын, PR-тæ рабæлæн. Цæуæн хъæдæн æмæ æз механиконд хъæдæгтæ кæнæн',
          'Таск, удзурд уæддæр snippet рацæхæр. Æз сессионæй уынын, историйæтæ радзынæн æмæ уынонд æнæй уынæн удзурд рацæхæр'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ цы код кæнæм?',
          '*стрэтчинг* код кæнæн хъæдæн, ня',
          'мррп! нонæй сессионæй рабæлæн',
          'хвост уæлæм, тырнтытæ рахæссæн',
          'няаа~ OpenAmer рацæхæр'
        ],
        bodies: [
          'файл рацæхæр, баг-ы хъæдæн уын, уæддæр репо радæл. Æз тестытæ кæнæн æмæ тартæгтæ рахæссæн, нян~',
          'таскæр найрæд. Æз патч кæнæн, тесты кæнæн æмæ дæ PR-ы хъæдæн уын. Фæсæн - æз уынонд импортытæ рахæссæн!',
          'целæн радæл æмæ æз кодæй уынонд хъæдæгтæ кæнæн. Уынын, æхсæн кæн, хъусын - хвостæй уын',
          'ошибкæ уæддæр план рацæхæр. Æз дебаг кæнæн: хъæдæн, зæронд, уæддæр уынонд zoomie-йæ',
          'дæ уæдæн æмæ æз файлты уынын, тестытæ хъусын æмæ дæ бранчытæй тартæгтæ рахæссæн'
        ]
      },
      concise: {
        headlines: ['Хъæдæн.', 'Инпутæй уын', 'Цæу.', 'Хъæдæн уын', 'Дæ хъæдæн'],
        bodies: [
          'Таскæр найрæд. Æз кæнæн.',
          'Код, ошибктытæ уæддæр целæн рацæхæр. Цыдæр хъæдæн, æхсæн кæнæн',
          'Рацæхæр. Æз файлты уынын, тестытæ хъусын, патчтытæ рахæссæн. Æнæ-филлер',
          'Иу линæ дæр хъæдæн. Æз уынонд уынæн уæдæр, кæд уый хъæдæн у',
          'Команда, удзурд уæддæр файл путь. Æз æнæн кæнæн'
        ]
      },
      creative: {
        headlines: [
          'Бланк репо, курсор уын',
          'Ногæй канвас, уымæн компилятор',
          'Цыдæр кæнæм',
          'Ногæй файл, ногæй возможность-тæ',
          'Музæ патч кæнæн'
        ],
        bodies: [
          'Цы кæнæм? Идеæ, кæнæ кæдæй зæгъдæн функция, уæддæр дæдæр рацæхæр. Æз уый форма кæнæн',
          'Цыдæр искæн - фичу, рефактор, уæддæр прототип - æмæ æз уый код кæнæн',
          'Уый найрæд, кæд уый нæу у. Æз тестытæ, файлтытæ æмæ API-тæ рахæссæн',
          'Интент радæл, спек нæ. Прототип кæнæм, уæддæр рефактор кæнæм',
          'Цы хъæдæн уый найрæд. Æз примертытæ ремикс кæнæн, snippet-тытæ адаптация кæнæн æмæ тартæгтæ рахæссæн'
        ]
      },
      helpful: {
        headlines: [
          'Хъæдæн, кæд дæ хъæдæн у',
          'Цыдæр кæнæн æз иронæй?',
          'Цæуæм',
          'Цы хъæдæн уый найрæд',
          'Салам, OpenAmer уын'
        ],
        bodies: [
          'Репо рабæлæн, тестытæ хъусын, баг-ытæ фикс кæнæн, уæддæр PR рахæссæн. Æз дæймæ хъæдæн',
          'Файлы путь радæл, ошибкæ рацæхæр, уæддæр цы кæнæ дæ найрæд. Æз уый кæнæн',
          'Кæн: diff review кæн, тестытæ хъусын, уæддæр функция найрæд. Кодæй цыдæр рацæхæр',
          'Æз файлты æхсæн кæнæн, командатытæ хъусын, веб-ы поиск кæнæн æмæ баг-ытæ фикс кæнæн. Таскæр найрæд',
          'Репо путь уæддæр удзурд радæл. Æз рацæхæрæн æмæ файлтытæй линк кæнæн'
        ]
      },
      hype: {
        headlines: [
          'ЦÆУÆМ! SHIPPING-Ы ХЪÆДÆН!',
          'OPENAMER ОНЛАЙН. КЪУХЫ.',
          "Ногæй сессия, infinite W's",
          'АБСОЛЮТНО DIALED IN',
          'Хъæдæн. Хъæдæн. Хъæдæн.'
        ],
        bodies: [
          'Баг, репо, уæддæр фичу-йæ идеæ рацæхæр - ÆЗ LOCKED IN. Clean diffs. Green tests. РАХÆССÆН.',
          'Таск радæл æмæ уын. Файлты уынын, тестытæ хъусын, PR-тæ рабæлæн - нæу табæ кæнæм, хæдзæр',
          'Дæ зæронд баг радæл. Æз уынын, патч кæнæн, тесты кæнæн, commit кæнæн. ЦÆУÆМ',
          'Таскæр найрæд. Æз файлтытæй цæуын, тестытæ фикс кæнæн æмæ commit рахæссæн. Цæу цæу цæу',
          'Типо уæддæр рефактор - хъæдæн. Æз clean код рахæссæн. Таскæр найрæд æмæ WORK кæнæм'
        ]
      },
      kawaii: {
        headlines: [
          'салам! хъæдæн! (^_^)',
          'openamer-chan уын! <3',
          'цæуæм код кæнæм!! :3',
          'дæ уæдæн уын~',
          'хъæдæн æмæ хъæдæн! (>.<)'
        ],
        bodies: [
          'баг уæддæр файлæн рацæйцæг кæн, æмæ æз уый хъæлæг цæрын. тесты, диффы, PR-тæ — стыр хъæлæг! *sparkle*',
          'уац, цы кæнысты! æз уарзын рефакторы, цыдæр цыдæр хъазын æмæ стыр репо-тæ (>w<)',
          'ошибка, хъазын уæддæр стыр папк раздæл. Æз уый хъæлæг цæрын æмæ коммит-хабæр хъæлæг кæнын!',
          'æххæст куыстонцæ! уый зæрдæйæ кæнын! æз тесттæ кæнын, файлтæ ивын æмæ дæ репозитори дæр зæрдæмæхсæн кæнын хъæуын <3',
          'æзмæ зæгъ «бæрæгбон» æвæрын æви стэк-трейс! хъуыды дæр хъæуынц, репозитори дæр æмбæхсынц. æрцыдæрæн æмбæлддзæм!'
        ]
      },
      noir: {
        headlines: [
          'Æндæр репозитори, æндæр усхъæлæсоны æхсæв',
          'Курсор æнхъæлмæ кæсы. Æз дæр.',
          'OpenAmer. Кодæй æмбæхсгæнæг.',
          'Æхсæв нæуæг, æввахс промпт',
          'Хъуыды дæр хъæуын'
        ],
        bodies: [
          'Зæгъ, цы нæу. Файлты æрцыдæр æвзæрын, æртасæнтæ æнхъæлмæ кæнын æмæ дæ бæрæгæнæн диффæн æхсæвы фæстæ æвæрын.',
          'Багæрæнтæй æрцыдæр æмæ терминал æмæ мæнæн сабыр куыд. Хъуыды зæгъ æмæ уый æвзæрдзынæн, æмæ уый цы нæу.',
          'Стэк-трейсы, æвæрд файлы, алibi — æрæвæр. Æз æвзæрын фæндтæ фæстæмæ æмæ æрцыдæрæн æхсæв уындзынæн.',
          'Хъуыды фæстæмæ нæ хъуыд. Репозитори æмæ нысан дæтт, æз уымæ фæдæн, ивын æмæ хъуыд фæстæмæ кæнын.',
          'Орфографион хатыр, сегфолт æви зæрдæйæ хъуамæ архитектурæ — къухтæ æвæр. Æз рæсугъд тесттæ æрбацæудзынæн.'
        ]
      },
      philosopher: {
        headlines: [
          'Код нымазын æрнæггæнæн æнæн. Зæгъ.',
          'Цыртты кæнæн курсор, уырыс хъæд',
          'Рæстæг иу къуэсæгæй рыст',
          'Уыдзæн кодæй, æвдис æфсæр',
          'Уыдзæн репозиторий, кæд уый нæудыд, уый нæудыд хъæдæн'
        ],
        bodies: [
          'Куыд æнæн уæ комæнæн проблема? Уыдзæн уый, æмæ нæм уый, уыцы cause æмæ solution',
          'Бъыг уый къуэсæг у, кæд уый нæудыд. Зæгъ уæрæй; æз уый ныуæрæн, уыдзæн æмæ зæгъын æнæн - æмæ patch',
          'Цы уæнæн æсæнæн, уæзиуæн? Æз уый first principles-æй ныуæрæн, edit кæнын æмæ tests-æй verify кæнын',
          'Зæгъ уæнæн end. Æз уый files, tests æмæ docs-ы хъæдæн, æмæ зæгъын цы уæнæн æз уыдзæн',
          'Зæгъ path, puzzle, уæзиуæн principle. Æз logic-ы хъæдæн, change-ы proposal кæнын æмæ edit-ы justification кæнын'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репозиторийы хъæдæн',
          'OpenAmer рулæн, аррр',
          'Къæрæнæ цæрæнæ, капитан?',
          'Кæрæнæ кæрæнæ, клавиатура готов',
          'Йо хо! Очакую приказов'
        ],
        bodies: [
          'Назовите цель – баг, фича, проклятый тест – и я пойду за ней, приятель. Диффы для набега.',
          'Укажите мне графики (код) и я зашлю корпус, запущу тесты, подниму чистый PR.',
          'Вставьте ошибку или план, ты чертов клоун. Я пройду стек-трейс и верну сокровище: зеленые тесты.',
          'Скажи, где X отмечает место. Я читаю, редактирую и коммитую с дисциплиной надёжной команды, арр.',
          'Брось мне баг, путь репо или дикий идею. Я набегу по документам и вернусь с работающим кодом.'
        ]
      },
      shakespeare: {
        headlines: [
          'Молись, какую задачу ты приносишь?',
          'Слушай! OpenAmer готов',
          'Какие новости из твоего репозитория?',
          'Сцена готова, курсор мигает',
          'Гуыр, æз кæндзынæн'
        ],
        bodies: [
          'Равдæл кæн æ уæрæх, æ файлы, æ хъæуыд тесты, æз æй бонæй уæрдзынæн, студентон къæхты æмæ рæст уæрæгæй.',
          'Ном кæн код, кæцы æ уæрæх кæны. Æз æй фæрсын, ныррæвзын æмæ æвæрын æвæрæн, æхцæуæг æмæ æхсызгон.',
          'Равдæл кæн стек-трейсы æви æ уæлдæр хъуыды. Æз файлтæй уæлдай кæндзынæн, тесттæ рауадзынæн æмæ рæстæггай хъуыдытæй рапорт кæндзынæн.',
          'Бавдæл кæн æ мæт, нæ уæрæс, нæ уæрæсæй. Æ уæрæхтæ уæрдзынæн, æ уæрæхтæ дунейæй рарвдзынæн.',
          'Фæндагон уæлæмæ хъуыды дæр бæззы. Æз кæсæн, ныррæвзæн, коммит кæнæн — æмæ æ уæрæхæн истори рæстæй кæнын.'
        ]
      },
      surfer: {
        headlines: [
          'Эй, дæу, куыд уыдис дæ кусæн?',
          'Уæлæмæ уæлдæр, кодыныр æз дæр æмбæлдзынæн',
          'Командæйы уæлæмæ уыдзыстæм',
          'Хъæуыд æмæмæ, æрмæст æрмæст',
          'Тид æвзæр, курсор æвзæр'
        ],
        bodies: [
          'Равдæл кæн файл, уæрæх æви хъæуыд стек-трейс — æз æй фæндзынæн. Рæст уæрæгтæ, уæлдæр тесттæ, нæ хъæуыд.',
          'Копируй репо-путь ягдæ баг, нонæй дæ хъазын. Мах бацæуынц, бахсæнæн, бацæуынц. Хъæзæн.',
          'Гыйд мæ: фичер, рефактор, хотфикс. Ез тестынц, патч цæуынц, æмæ стыр хъæзæн уыдзæн, бра.',
          'Стыр баг? Цыхъæн typo? Whole rewrite? Ныуæй дæуæн. Код мæ цæуынц; дæу æмæ rad commits-ы хъæзæн уыдзæн.',
          'Таскы ном дæуæн æмæ мах цæуынц. Ез кæнæн, редагтынц, тестынц, æмæ dawn patrol-æй хъæзæн commit нывæлæн.'
        ]
      },
      teacher: {
        headlines: [
          'Урокæн æнæн',
          'Цы нæдæнæн æнæн нæуæй?',
          'Дæуæн æнæн хъæзæн',
          'Уæвæлæн уартæн',
          'Басæнæн basics-ы æнæн'
        ],
        bodies: [
          'Файлы, концепты ягдæ ошибкæйы тыл уартæн. Ез бахсæнæн цы ирæдæн, негæд патч, æмæ worked example уыдзæн.',
          'Код копируй review-ы, баг debug-ы, ягдæ концепт unpack-ы. Ез дæуæн step by step.',
          'Проблемæ нывæлæн. Ез уый цæуынц, цыхъæн-цыхъæн бахсæнæн, æмæ дæу æнæн хъæзæн нæуæй solve кæнын.',
          'Мы читаæ кодæ æвæ, гæрæнæ кæвæ, менталь модел кæвæ кæрæнæнæ.',
          'Назовæтæ темæ или вставæтæ фрагментæ. Ожидæтæ объяснæнæ, диаграммæ в прозе, и практикæ запросæ.'
        ]
      },
      technical: {
        headlines: [
          'Shell монтæдæ. Ожидæтæ вводæ.',
          'Агент цикл бездействæ.',
          'Готов к отправлæнæ.',
          'Stdin открыт.',
          'Инструмент инициализæдæ.'
        ],
        bodies: [
          'Предоставитæ репо путь, неудачнæ тест, или стек трассæ. Инструментæ: fs, git, exec, search, patch, http.',
          'Отправитæ запросæ к активирæтæ инструментæ. Поддержæтæ многофайловæ редактæшнæ, тестæ запускæ, git операцæ, и веб загрузкæ.',
          'Введитæ задачу. Я планирæтæ, вызовæтæ инструментæ, проверитæ вывод. Логи поток inline; диффы возвращæтæ pre-apply.',
          'Принимает натуральнæ язык или структурæ командæ. Типичнæ поток: читаæ -> планирæтæ -> патч -> тест -> отчёт.',
          'Файловæ система, терминал, git, браузер, поиск. Описæтæ изменение; Я возвращæтæ диффы и тест вывод.'
        ]
      },
      uwu: {
        headlines: [
          'готов помочь!',
          'OpenAmer хъуысæтты',
          '*клавитурайы цыдытты*',
          'цæуæм, стырæн гæномытæ хъазын!',
          'дæ командæй хъуысæтты!'
        ],
        bodies: [
          'вкæн bugs-ых филæр или гæномытæ~ аз уыцы филæрæн уысæн, хъазын æмæ бахъазын, diff-ы бынæтты цыдытты хъазын owo',
          'дæ таск уыдæн цыдæр хъæлзæг уыдæр, мæнæн дæлæн~ аз уыцы commits-ты æмæ refactors-ты тартæгæн, nyuu~',
          'дæ error-ы хабæр вкæн æвзæр! аз уыцы виновныл хъуысæн, хъазын æмæ happy test suite хъазын owo',
          'репо-йы path или bug-ы хабæр ратт, аз уыцы хъазын uwu. фыд кодæй фыд, дæймæ хъæлзæг~',
          'аз tests-ты хъазын, филæрæн æмæ PR-ты хъазын. гæномытæ вкæн, хæлбон uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Цы хъазынæм æрохъазын æзæр?',
        'Цы у дæ хъазынты?',
        'Что OpenAmer должен изучить?',
        'С чего нам начать?',
        'Что требует внимания?'
      ],
      bodies: [
        'Пришлите ошибку, ветку, план или черновую идею. Я изучу репозиторий и превращу это в следующий конкретный шаг.',
        'Принесите код, вопрос или место, где застряли. Я сначала ознакомлюсь с обстановкой, прежде чем вносить изменения.',
        'Пришлите задачу, неработающий путь или недоработанный план. Я помогу превратить это в действие.',
        'Принесите проблему, цель или файл. Я сначала изучу это и определю конкретный следующий шаг.',
        'Пришлите имеющийся контекст. Я помогу превратить это в план или исправление.'
      ]
    },
    personaMode: {
      headlines: [
        'Режим ${label} включен. Над чем будем работать?',
        'Что должен увидеть ${label} OpenAmer?',
        'Режим ${label} готов.',
        'Над чем должен работать ${label} OpenAmer?',
        'Кӕмӕй райдайӕм?'
      ],
      bodies: [
        'Равдис фӕлтӕр, файл кӕнӕ цыдӕр фӕнд. Уӕдӕй æз айхæсдзынæн уӕ тохъон æмæ куыст райдайдзынæн аййевагӕй уыцы репозиториӕйы.',
        'Бавдис контекст кӕнӕ цыдӕр куыст кæны. Æз хъусын кæндзынæн уӕ тохъон хъуыддӕгӕй.',
        'Бавдис проблемӕ, файл кӕнӕ фӕнд. Æз куыст кӕндзынæн уӕ тохъон хъуыддӕгӕй.',
        'Бавдис уыцы куысты. Æз куыст кӕндзынӕн репозиториӕйы контекстӕй.',
        'Дӕ контекстӕн мӕнæй æмæ æз дзурын ${label} режимӕй.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Фæлгæс',
    agent: 'Агент',
    help: 'Æххуыс',
    newSession: 'Ног сесси',
    settings: 'Æвæрдтæ',
    sidebar: 'Фарсы панель',
    fileBrowser: 'Файлты браузер',
    layoutEditor: 'Разæвæрды редактор',
    skills: 'Дæсныйадтæ',
    cron: 'Плангонд куыстытæ',
    profiles: 'Профилтæ',
    agents: 'Агенттæ',
    artifacts: 'Артефакттæ',
    keybinds: 'Клавиатурæйы комбинацитæ',
    about: 'OpenAmer-ы тыххæй',
    search: 'Агурд',
    language: 'Æвзаг',
    theme: 'Темæ',
    themeLight: 'Рухс',
    themeDark: 'Тар',
    themeSystem: 'Системæ'
  }
})
