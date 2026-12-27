import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/bg'

// bg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bg = defineLocale({
  common: {
    apply: 'Приложи',
    back: 'Назад',
    save: 'Запази',
    saving: 'Запазване…',
    cancel: 'Отказ',
    change: 'Промени',
    choose: 'Избери',
    clear: 'Изчисти',
    close: 'Затвори',
    collapse: 'Свий',
    confirm: 'Потвърди',
    connect: 'Свържи',
    connecting: 'Свързване',
    continue: 'Продължи',
    copied: 'Копирано',
    copy: 'Копирай',
    copyFailed: 'Копирането не успя',
    delete: 'Изтрий',
    docs: 'Документация',
    done: 'Готово',
    error: 'Грешка',
    expand: 'Разгъни',
    failed: 'Неуспешно',
    formatJson: 'Форматиране на JSON',
    free: 'Безплатно',
    loading: 'Зареждане…',
    notSet: 'Не е зададено',
    refresh: 'Обнови',
    remove: 'Премахни',
    replace: 'Замени',
    retry: 'Опитай отново',
    run: 'Изпълни',
    send: 'Изпрати',
    set: 'Задай',
    skip: 'Пропусни',
    update: 'Актуализирай',
    tryHint: term => `Опитайте „${term}“`,
    on: 'Вкл.',
    off: 'Изкл.'
  },
  fileMenu: {
    revealFinder: 'Покажи във Finder',
    revealExplorer: 'Покажи във File Explorer',
    revealFileManager: 'Отвори съдържащата папка',
    revealInSidebar: 'Покажи в дървото на файловете',
    copyPath: 'Копирай пътя',
    copyRelativePath: 'Копирай относителния път',
    rename: 'Преименувай…',
    delete: 'Изтрий',
    renameTitle: 'Преименуване',
    renameLabel: 'Ново име',
    deleteTitle: name => `Да се изтрие ли ${name}?`,
    deleteBody: 'Ще бъде преместено в Кошчето — може да го възстановите оттам.',
    pathCopied: 'Пътят е копиран'
  },
  boot: {
    ready: 'OpenAmer Desktop е готов',
    desktopBootFailedWithMessage: message => `Стартирането на десктопа се провали: ${message}`,
    steps: {
      connectingGateway: 'Свързване с десктоп gateway',
      loadingSettings: 'Зареждане на настройките на OpenAmer',
      loadingSessions: 'Зареждане на скорошни сесии',
      startingDesktopConnection: 'Стартиране на десктоп връзка',
      startingOpenAmerDesktop: 'Стартиране на OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Фоновият процес на OpenAmer приключи.',
      backgroundExitedDuringStartup: 'Фоновият процес на OpenAmer приключи по време на стартиране.',
      backendStopped: 'Backend-ът спря',
      desktopBootFailed: 'Стартирането на десктопа се провали',
      gatewayConnectionLost: 'Връзката с gateway беше загубена',
      gatewaySignInRequired: 'Изисква се влизане в gateway',
      ipcBridgeUnavailable: 'IPC-мостът на десктопа не е наличен.'
    },
    failure: {
      title: 'OpenAmer не можа да стартира',
      description:
        'Фоновият gateway не се стартира. Опитайте една от стъпките за възстановяване по-долу. Нищо тук не изтрива вашите разговори или настройки.',
      remoteTitle: 'Изисква се влизане в отдалечен gateway',
      remoteDescription:
        'Сесията ви в отдалечения gateway изтече. Влезте отново, за да се свържете повторно. Нищо тук не изтрива вашите разговори или настройки.',
      retry: 'Опитай отново',
      repairInstall: 'Поправи инсталацията',
      useLocalGateway: 'Използвай локален gateway',
      gatewaySettings: 'Настройки на gateway',
      back: 'Назад',
      openLogs: 'Отвори дневници',
      repairHint: 'Поправката изпълнява отново инсталатора и може да отнеме няколко минути на нова машина.',
      remoteSignInHint: signInLabel =>
        `Излиза от запазената сесия на отдалечения браузър и след това отваря ${signInLabel}. Използвайте „Използвай локален gateway“, за да се върнете към вградения backend.`,
      signOutAndSignIn: 'Излизане и влизане',
      remoteFailureHint: 'Проверете URL и влизането в настройките на gateway или преминете към локален gateway.',
      hideRecentLogs: 'Скрий скорошни дневници',
      showRecentLogs: 'Покажи скорошни дневници',
      signedInTitle: 'Влязохте',
      signedInMessage: 'Повторно свързване с отдалечения gateway…',
      signInIncompleteTitle: 'Влизането е непълно',
      signInIncompleteMessage: 'Прозорецът за влизане се затвори, преди удостоверяването да приключи.',
      signInFailed: 'Влизането се провали',
      signInToRemoteGateway: 'Влезте в отдалечения gateway',
      signInWithProvider: provider => `Влезте с ${provider}`,
      identityProvider: 'вашият доставчик на идентичност'
    }
  },
  notifications: {
    region: 'Известия',
    hide: 'Скрий',
    show: 'Покажи',
    more: count => `${count} повече ${count === 1 ? 'известие' : 'известия'}`,
    clearAll: 'Изчисти всички',
    dismiss: 'Отхвърли известието',
    details: 'Детайли',
    copyDetail: 'Копирай подробностите',
    copyDetailFailed: 'Не успя да се копират подробностите на известието',
    backendOutOfDateTitle: 'Backend-ът е остарял',
    backendOutOfDateMessage:
      'Вашият OpenAmer backend е по-стар от тази десктоп версия и може да не работи правилно. Актуализирайте, за да ги съгласувате.',
    installMethodUnsupportedTitle: 'Неподдържан метод на инсталиране',
    updateOpenAmer: 'Актуализирай OpenAmer',
    updateReadyTitle: 'Актуализацията е готова',
    updateReadyMessage: count => `${count} нова ${count === 1 ? 'промяна' : 'промени'} налична.`,
    seeWhatsNew: 'Виж какво е новото',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT изисква ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs отхвърли API ключа (401).',
      gatewayAuthFailed: 'Удостоверяването на gateway се провали — проверете вашия API_SERVER_KEY.',
      methodNotAllowed:
        'Десктоп backend-ът отхвърли тази заявка (405 Method Not Allowed). Опитайте да рестартирате OpenAmer Desktop.',
      microphonePermission: 'Разрешението за микрофон беше отказано.',
      openaiRejectedApiKey: 'OpenAI отхвърли API ключа.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI отхвърли API ключа (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS изисква VOICE_TOOLS_OPENAI_KEY или OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Настройте реч към текст, за да използвате гласов режим.',
      couldNotStartSession: 'Гласовата сесия не можа да започне',
      microphoneAccessDenied: 'Достъпът до микрофона е отказан.',
      microphoneConstraintsUnsupported: 'Ограниченията на микрофона не се поддържат на това устройство.',
      microphoneFailed: 'Неуспех на микрофона',
      microphoneInUse: 'Микрофонът вече се използва от друго приложение.',
      microphonePermissionDenied: 'Разрешението за микрофон беше отказано.',
      microphoneStartFailed: 'Записът от микрофона не можа да започне.',
      microphoneUnsupported: 'Тази среда не поддържа запис от микрофон.',
      noMicrophone: 'Не е намерен микрофон.',
      noSpeechDetected: 'Не е открита реч',
      playbackFailed: 'Възпроизвеждането на глас се провали',
      recordingFailed: 'Записът на глас се провали',
      transcriptionFailed: 'Транскрипцията на глас се провали',
      transcriptionUnavailable: 'Транскрипцията на глас все още не е налична.',
      tryRecordingAgain: 'Опитайте да запишете отново.',
      unavailable: 'Гласът не е наличен'
    },
    native: {
      approvalTitle: 'Изисква се одобрение',
      approveAction: 'Одобри',
      rejectAction: 'Отхвърли',
      inputTitle: 'Изисква се вход',
      inputBody: 'OpenAmer очаква вашия отговор.',
      turnDoneTitle: 'OpenAmer завърши',
      turnDoneBody: 'Отговорът е готов.',
      turnErrorTitle: 'Ходът се провали',
      backgroundDoneTitle: 'Фоновата задача приключи',
      backgroundFailedTitle: 'Фоновата задача се провали',
      creditsTitle: 'Кредити'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Софтуерен рендеринг активен — открит отдалечен дисплей (${reason}). GPU ускорението е деактивирано, за да се предотврати мерцането.`
  },
  billingBlock: {
    titleOpenamer: 'Край на OpenAmer кредитите',
    titleProvider: provider => `Край на кредитите — ${provider}`,
    fallbackMessage: 'Акаунтът ви няма повече кредити. Добавете кредити, за да продължите.',
    openBilling: 'Отвори фактуриране',
    addCredits: 'Добави кредити',
    dismiss: 'Отхвърли'
  },
  titlebar: {
    hideSidebar: 'Скрий страничната лента',
    showSidebar: 'Покажи страничната лента',
    search: 'Търси',
    searchTitle: 'Търсене на сесии, изгледи и действия',
    swapSidebarSides: 'Размени страната на страничната лента',
    swapSidebarSidesTitle: 'Размени страните на сесиите и файловия браузър',
    hideRightSidebar: 'Скрий дясната странична лента',
    showRightSidebar: 'Покажи дясната странична лента',
    muteHaptics: 'Заглуши хаптиката',
    unmuteHaptics: 'Включи хаптиката',
    openSettings: 'Отвори настройките',
    openStarmap: 'Отвори графа на паметта',
    openKeybinds: 'Клавишни комбинации',
    layoutEditor: 'Редактор на подредба',
    layoutEditorTitle: 'Редактор на layout — ⌘-click нулира layout',
    minimize: 'Минимизиране',
    maximize: 'Максимизиране',
    closeWindow: 'Затваряне'
  },
  keybinds: {
    title: 'Клавиатурни преки пътища',
    subtitle: open => `Кликнете върху преки път, за да го предефинирате · ${open} отваря отново този панел.`,
    search: 'Търсене на преки пътища…',
    rebind: 'Предефинирай',
    reset: 'Възстанови подразбиращите се',
    resetAll: 'Нулирай всички',
    pressKey: 'Натиснете клавиш…',
    set: 'зададе',
    conflictWith: label => `Също обвързано с “${label}”`,
    categories: {
      composer: 'Композитор',
      profiles: 'Профили',
      session: 'Сесия',
      navigation: 'Навигация',
      view: 'Преглед'
    },
    actions: {
      'keybinds.openPanel': 'Отвори клавиатурни преки пътища',
      'nav.commandPalette': 'Отвори палитра на командите',
      'nav.commandCenter': 'Отвори център на командите',
      'nav.settings': 'Отвори настройки',
      'nav.profiles': 'Отвори профили',
      'nav.skills': 'Отвори умения',
      'nav.messaging': 'Отвори съобщения',
      'nav.artifacts': 'Отвори артефакти',
      'nav.cron': 'Отвори планирани задачи',
      'nav.agents': 'Отвори агенти',
      'session.new': 'Нова сесия',
      'session.newTab': 'Нов раздел за сесия',
      'session.newWindow': 'Нов прозорец',
      'session.next': 'Следваща сесия',
      'session.prev': 'Предишна сесия',
      'session.slot.1': 'Превключи към нещодашна сесия 1',
      'session.slot.2': 'Превключи към нещодашна сесия 2',
      'session.slot.3': 'Превключи към нещодашна сесия 3',
      'session.slot.4': 'Превключи към нещодашна сесия 4',
      'session.slot.5': 'Превключи към нещодашна сесия 5',
      'session.slot.6': 'Превключи към нещодашна сесия 6',
      'session.slot.7': 'Превключи към нещодашна сесия 7',
      'session.slot.8': 'Превключи към нещодашна сесия 8',
      'session.slot.9': 'Превключи към нещодашна сесия 9',
      'session.focusSearch': 'Търсене на сесии',
      'session.togglePin': 'Закачи / откачи текуща сесия',
      'workspace.newWorktree': 'Ново работно дърво',
      'composer.focus': 'Фокус на композтора',
      'composer.modelPicker': 'Отвори избор на модел',
      'composer.voice': 'Старт / стоп гласов разговор',
      'view.toggleSidebar': 'Превключи страничен панел на сесиите',
      'view.toggleRightSidebar': 'Превключи файлов браузър',
      'view.toggleReview': 'Превключи панел за преглед',
      'view.showFiles': 'Покажи файловия браузър',
      'view.showTerminal': 'Превключи терминал',
      'view.newTerminal': 'Нов терминал',
      'view.nextTerminal': 'Следващ терминал',
      'view.prevTerminal': 'Предишен терминал',
      'view.closeTerminal': 'Затвори терминал',
      'view.terminalSelection': 'Изпрати избор от терминал към композитор',
      'view.closeTab': 'Затвори раздел',
      'view.reopenTab': 'Отвори отново затворения раздел',
      'view.flipPanes': 'Размени страни на страничния панел',
      'appearance.toggleMode': 'Превключи светло/тъмно',
      'profile.default': 'Превключи към профил по подразбиране',
      'profile.switch.1': 'Превключи към профил 1',
      'profile.switch.2': 'Превключи към профил 2',
      'profile.switch.3': 'Превключи към профил 3',
      'profile.switch.4': 'Превключи към профил 4',
      'profile.switch.5': 'Превключи към профил 5',
      'profile.switch.6': 'Превключи към профил 6',
      'profile.switch.7': 'Превключи към профил 7',
      'profile.switch.8': 'Превключи към профил 8',
      'profile.switch.9': 'Превключи към профил 9',
      'profile.switch.10': 'Превключи към профил 10',
      'profile.switch.11': 'Превключи към профил 11',
      'profile.switch.12': 'Превключи към профил 12',
      'profile.switch.13': 'Превключи към профил 13',
      'profile.switch.14': 'Превключване към профил 14',
      'profile.switch.15': 'Превключване към профил 15',
      'profile.switch.16': 'Превключване към профил 16',
      'profile.switch.17': 'Превключване към профил 17',
      'profile.switch.18': 'Превключване към профил 18',
      'profile.next': 'Следващ профил',
      'profile.prev': 'Предишен профил',
      'profile.toggleAll': 'Превключване на изглед на всички профили',
      'profile.create': 'Създай профил',
      'composer.send': 'Изпрати съобщение',
      'composer.newline': 'Вмъкни нов ред',
      'composer.steer': 'Управлявай текущия ход',
      'composer.queue': 'Постави съобщение в опашка',
      'composer.sendQueued': 'Изпрати следващ в опашката ход',
      'composer.mention': 'Референция към файлове, папки, URL',
      'composer.slash': 'Палитра за команди с /',
      'composer.help': 'Бърза помощ',
      'composer.history': 'Циклиране на поповер / история',
      'composer.cancel': 'Затвори поповер · отмени изпълнение'
    }
  },
  language: {
    label: 'Език',
    description: 'Изберете езика на интерфейса на десктопа.',
    saving: 'Запазване на езика…',
    saveError: 'Актуализирането на езика се провали',
    switchTo: 'Смени езика',
    searchPlaceholder: 'Търсене на езици…',
    noResults: 'Няма намерени езици'
  },
  settings: {
    closeSettings: 'Затвори настройките',
    exportConfig: 'Експортирай конфигурацията',
    importConfig: 'Импортирай конфигурацията',
    resetToDefaults: 'Върни към настройките по подразбиране',
    resetConfirm: 'Да се върнат ли всички настройки към стандартните на OpenAmer?',
    exportFailed: 'Експортирането се провали',
    resetFailed: 'Връщането се провали',
    nav: {
      providers: 'Доставчици',
      providerAccounts: 'Акаунти',
      providerApiKeys: 'API ключове',
      providerCustomEndpoints: 'Персонализирани крайни точки',
      gateway: 'Шлюз',
      apiKeys: 'Инструменти и ключове',
      keybinds: 'Клавишни комбинации',
      keysTools: 'Инструменти',
      keysSettings: 'Настройки',
      mcp: 'MCP',
      archivedChats: 'Архивирани разговори',
      about: 'Относно',
      billing: 'Фактуриране',
      notifications: 'Известия',
      plugins: 'Плъгини',
      groups: {
        chat: 'Чат и отговори',
        connect: 'Достъп и ключове',
        behavior: 'Поведение',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Дисплей',
        language: 'Език',
        pet: 'Помощник',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Основен модел',
        fallback: 'Резервни модели',
        auxiliary: 'Спомагателни модели',
        subagents: 'Подагенти',
        moa: 'Смес от агенти'
      }
    },
    plugins: {
      title: 'Плъгини за десктоп',
      blurb:
        'UI разширения, заредени в това приложение — включени в изграждането или поставени в папката desktop-plugins (включително тези, които пише OpenAmer). Деактивирането разтоварва плъгин на живо и се запазва при рестарт.',
      count: n => `${n} инсталирани`,
      openFolder: 'Отвори папка с плъгини',
      rescan: 'Пресканирай',
      reveal: 'Покажи в файловия мениджър',
      enable: 'Включи',
      disable: 'Изключи',
      failed: 'неуспешно',
      empty: 'Все още няма инсталирани настолни плъгини.',
      kinds: {
        bundled: 'вграден',
        disk: 'на диска',
        runtime: 'по време на изпълнение'
      },
      manage: 'Управление на плъгини за агента'
    },
    notifications: {
      title: 'Известия',
      intro:
        'Нативни настолни известия, отделени от вътрешните съобщения. Те са локални за устройството — всеки компютър пази собствените си настройки.',
      enableAll: 'Включи известия',
      enableAllDesc: 'Главен превключвател. Изключете го, за да спрете всички известия по-долу.',
      focusedHint: 'Известия за завършване се появяват само когато OpenAmer е в фона.',
      kinds: {
        approval: {
          label: 'Трябва одобрение',
          description: 'Команда чака да я одобрите или отхвърлите.'
        },
        input: {
          label: 'Трябва вход',
          description: 'OpenAmer задава въпрос или има нужда от парола или тайна.'
        },
        turnDone: {
          label: 'Отговорът е готов',
          description: 'Един ход приключи, докато OpenAmer беше в фона.'
        },
        turnError: {
          label: 'Ходът неуспешен',
          description: 'Ходът приключи с грешка.'
        },
        backgroundDone: {
          label: 'Фоновата задача приключи',
          description: 'Фонова терминална команда приключи.'
        },
        credits: {
          label: 'Известия за кредити',
          description: 'Достъпът до кредит е спрян или възстановен.'
        }
      },
      test: 'Изпрати тестово известие',
      testTitle: 'OpenAmer',
      testBody: 'Известията работят.',
      testSent:
        'Тестът е изпратен. Ако нищо не се появи, проверете разрешенията за известия на операционната система и режима Фокус/Не безпокойте.',
      testUnsupported: 'Тази система не поддържа вградени известия.',
      completionSoundTitle: 'Звук при завършване',
      completionSoundDesc: 'Свири, когато агентът приключи ход. Изберете пресет и го прегледайте тук.',
      completionSoundPreview: 'Преглед'
    },
    sections: {
      model: 'Модел',
      chat: 'Чат',
      appearance: 'Външен вид',
      workspace: 'Работно пространство',
      safety: 'Сигурност',
      memory: 'Памет и контекст',
      voice: 'Глас',
      advanced: 'Разширени'
    },
    searchPlaceholder: {
      about: 'За OpenAmer Desktop',
      config: 'Търсене на настройки...',
      gateway: 'Връзка с шлюз...',
      keys: 'Търсене на API ключове...',
      mcp: 'Търсене на MCP сървъри...',
      sessions: 'Търсене на архивирани сесии...'
    },
    modeOptions: {
      light: {
        label: 'Светла',
        description: 'Светли повърхности'
      },
      dark: {
        label: 'Тъмна',
        description: 'Пространство с малко отблясък'
      },
      system: {
        label: 'Система',
        description: 'Следва външния вид на системата'
      }
    },
    appearance: {
      title: 'Външен вид',
      intro:
        'Това са предпочитания за показване само за десктопа. Режимът контролира яркостта; темата контролира акцентната палитра и стила на разговора.',
      colorMode: 'Цветов режим',
      colorModeDesc: 'Изберете фиксиран режим или оставете OpenAmer да следва системните настройки.',
      toolViewTitle: 'Показване на извиквания на инструменти',
      toolViewDesc: 'Продуктът скрива суровите данни на инструментите; Техническият показва пълен вход/изход.',
      uiScaleTitle: 'Мащаб на интерфейса',
      uiScaleDesc: (percent: number) =>
        `Мащабира текста и контролните елементи в цялото приложение. Cmd/Ctrl с +, - и 0 също работи. Текущ: ${percent}%.`,
      translucencyTitle: 'Прозрачност на прозореца',
      translucencyDesc: 'Вижте работния си плот през целия прозорец. Само на macOS и Windows.',
      backdropTitle: 'Фон на разговора',
      backdropDesc: 'Бледият образ на статуя зад разговора.',
      embedsTitle: 'Вградено съдържание',
      embedsDesc:
        'Богатите визуализации се зареждат от сайтове на трети страни (YouTube, X, …). „Питай“ показва заместител, докато разрешите всеки; „Винаги“ ги зарежда автоматично; „Изкл.“ запазва обикновени връзки.',
      embedsAsk: 'Питай',
      embedsAlways: 'Винаги',
      embedsOff: 'Изкл.',
      embedsReset: (count: number) => `Изчистване ${count} разрешено ${count === 1 ? 'услуга' : 'услуги'}`,
      product: 'Продукт',
      productDesc: 'Приятелска активност на инструменти с кратки обобщения.',
      technical: 'Технически',
      technicalDesc: 'Включва сурови аргументи/резултати и детайли от ниско ниво.',
      themeTitle: 'Тема',
      themeDesc: 'Само десктоп палитри. Избраният режим се прилага отгоре.',
      themeProfileNote: profile => `Запазено за профила ${profile} — всеки профил пази своята тема.`,
      installTitle: 'Инсталирай от VS Code',
      installDesc:
        'Поставете идентификатор на разширение от Marketplace (напр. dracula-theme.theme-dracula), за да превърнете цветовата му тема в десктоп палитра.',
      installPlaceholder: 'издател.разширение',
      installButton: 'Инсталирай',
      installing: 'Инсталиране…',
      installError: 'Тази тема не можа да бъде инсталирана.',
      installed: name => `Инсталирано „${name}“.`,
      removeTheme: 'Премахни темата',
      importedBadge: 'Импортирано',
      pet: {
        title: 'Питомец',
        intro:
          'Приемете анимирана petdex маскота, която плава над приложението и реагира на какво прави OpenAmer — тича докато инструментите работят, празнува при успех, тъжи при грешки.',
        restartHint:
          'Питомците изискват бърз рестарт — приложението е стартирало преди да бъде добавена тази функция. Излезте и отворете OpenAmer отново, след което се върнете тук.',
        on: 'Вкл.',
        off: 'Изкл.',
        scaleTitle: 'Размер',
        scaleDesc: 'Променете размера на плаващата маскота. Прилага се везде веднага.',
        roamTitle: 'Странствувай',
        roamDesc: 'Нека любимецът се разхожда по прозореца сам докато е бездействащ.',
        chooseTitle: 'Изберете любимец',
        chooseDesc: 'Изборът инсталира любимеца (ако е необходимо) и го активира.',
        searchPlaceholder: 'Търсене на любимци…',
        unreachable: 'Не може да се свърже с галерията на Petdex. Проверете връзката и отворете страницата отново.',
        noMatch: query => `Няма любимци, съответстващи на "${query}".`,
        installedTag: 'инсталиран',
        generatedTag: 'Генериран',
        countCapped: (cap, total) => `Показване ${cap} от ${total} — въведете текст за по-малко резултати.`,
        count: n => `${n} питомец${n === 1 ? 'любимец' : 'любимци'}.`,
        uninstall: name => `Деинсталирай ${name}`,
        delete: name => `Изтрий ${name}`,
        deleteTitle: name => `Изтрий ${name}?`,
        deleteBody: 'Това изтрива любимеца перманентно — не може да бъде инсталиран отново.',
        deleteConfirm: 'Изтрий',
        rename: name => `Преименувай ${name}`,
        renameTitle: 'Преименуване на любимец',
        renamePlaceholder: 'Назовете любимеца си',
        renameSave: 'Запази',
        exportPet: name => `Експортирай ${name}`,
        adoptFailed: slug => `Не може да се осинови ${slug}`,
        uninstallFailed: slug => `Не може да се деинсталира ${slug}`,
        renameFailed: slug => `Не може да се преименува ${slug}`,
        exportFailed: slug => `Не може да се експортира ${slug}`,
        noneAvailable: 'Няма налични любимци за включване в момента.',
        turnOnFailed: 'Неуспешно включване на питомца.',
        turnOffFailed: 'Неуспешно изключване на питомца.'
      },
      themeDescriptions: {
        cyberpunk: 'Неоново зелено на черно — матричен терминал',
        ember: 'Топъл малинов и бронзов — атмосфера на ковачница',
        midnight: 'Дълбоко синьо-виолетово с хладни акценти',
        mono: 'Чист сив градиент — минималистично и съсредоточено',
        openamer: 'Стъклени неутрални тонове със сини акценти OpenAmer',
        'openamer-2026': 'Неутрални сиви, почти черни действия, капсулен редактор — стандартът за 2026 г.',
        slate: 'Хладна шиферно-синя — тема за разработчици',
        'openamer-2027': 'Многослойно хартиено платно, обсидианова тъмнина, един син сигнал — стандартът за 2027'
      },
      themeSearchPlaceholder: 'Търсете своите теми или във VS Code Marketplace…',
      themeMarketplaceTag: 'От VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'Настолна версия на OpenAmer',
      version: value => `Версия ${value}`,
      versionUnavailable: 'Версията не е налична',
      updates: 'Актуализации',
      checkNow: 'Провери сега',
      checking: 'Проверка…',
      seeWhatsNew: 'Виж какво е новото',
      updateNow: 'Актуализирай сега',
      releaseNotes: 'Бележки към изданието',
      onLatest: 'Вие сте на най-новата версия.',
      installing: 'В момента се инсталира актуализация.',
      cantUpdate: 'Тази сборка не може да се актуализира сама отвътре в приложението.',
      cantReach: 'Не успяхме да достигнем сървъра за актуализации.',
      tapCheck: 'Докоснете „Провери сега“, за да търсите актуализации.',
      updateReady: count => `Готова е нова актуализация (${count} включена ${count === 1 ? 'промяна' : 'промени'}).`,
      lastChecked: age => `Последна проверка ${age}`,
      justNowSuffix: ' · току що',
      automaticUpdates: 'Автоматични актуализации',
      automaticUpdatesDesc:
        'OpenAmer автоматично проверява за актуализации във фонов режим и ви уведомява, когато една е готова.',
      branchCommit: (branch, commit) => `Клон ${branch} · Комит ${commit}`,
      never: 'никога',
      justNow: 'току що',
      minAgo: count => `преди ${count} мин`,
      hoursAgo: count => `преди ${count} часа`,
      daysAgo: count => `преди ${count} дни`
    },
    config: {
      none: 'Няма',
      noneParen: '(няма)',
      builtinOnly: 'Само вградени',
      notSet: 'Не е зададено',
      commaSeparated: 'стойности, разделени със запетая',
      loading: 'Зареждане на конфигурацията на OpenAmer...',
      emptyTitle: 'Няма какво да се конфигурира',
      emptyDesc: 'Тази секция няма настройки за регулиране.',
      failedLoad: 'Настройките не успяха да се заредят',
      autosaveFailed: 'Автоматичното записване неуспешно',
      imported: 'Конфигурацията е импортирана',
      invalidJson: 'Невалиден JSON за конфигурация',
      keepAwakeTitle: 'Поддържайте компютъра буден',
      keepAwakeDesc: 'Спрете заспиване на машината за дълги или нощни процеси. Екранът може да се затьмни.'
    },
    credentials: {
      pasteKey: 'Поставете ключ',
      pasteLabelKey: label => `Поставете ${label} ключ`,
      optional: 'По избор',
      enterValueFirst: 'Първо въведете стойност.',
      couldNotSave: 'Неуспешно запазване на удостоверението.',
      remove: 'Премахнете',
      getKey: 'Получете ключ',
      saving: 'Записване'
    },
    envActions: {
      actionsFor: label => `Действия за ${label}`,
      credentialActions: 'Действия за идентификационни данни',
      manageInKeys: 'Управление в API ключове',
      docs: 'Документация',
      hideValue: 'Скрий стойност',
      revealValue: 'Покажи стойност',
      replace: 'Замести',
      set: 'Настрой',
      clear: 'Изчисти'
    },
    gateway: {
      loading: 'Зареждане на настройки на шлюза...',
      unavailableTitle: 'Настройките на шлюза са недостъпни',
      unavailableDesc: 'Мостът IPC на десктопа не излага настройки на шлюза.',
      title: 'Връзка на шлюза',
      envOverride: 'презапис на env',
      intro:
        'OpenAmer Desktop по подразбиране стартира свой локален шлюз. Използвайте отдалечен шлюз, когато искате това приложение да управлява вече работещ OpenAmer бекенд на друга машина или зад доверен прокси. Изберете профил по-долу, за да му дадете свой отдалечен хост.',
      appliesTo: 'Прилага се за',
      allProfiles: 'Всички профили',
      defaultConnection: 'Стандартна връзка за всеки профил, който няма собствен презапис.',
      profileConnection: profile =>
        `Връзка, използвана само когато „${profile}“ е активният профил. Изберете Използвай стандартен шлюз, за да премахнете неговия презапис.`,
      envOverrideTitle: 'Променливите на средата контролират тази десктоп сесия.',
      envOverrideDesc:
        'Премахнете OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN, за да използвате запазената настройка по-долу.',
      modeTitle: 'Режим на връзка',
      localTitle: 'Локален шлюз',
      localDesc: 'Стартирайте частен OpenAmer бекенд на localhost. Това е стандартът и работи офлайн.',
      inheritTitle: 'Използвай подразбиращ се шлюз',
      inheritDesc: 'Премахни презаписването на профила и използвай подразбиращата се връзка.',
      remoteTitle: 'Отдалечен шлюз',
      remoteDesc: 'Свържи тази десктоп оболчка с отдалечен OpenAmer бекенд.',
      remoteAuthHint:
        'Хостваните шлюзове използват OAuth или потребителско име и парола; самонастаничните могат да използват сесионен токен.',
      cloudTitle: 'Облачна версия на OpenAmer',
      cloudDesc: 'Влез веднъж в OpenAmer Cloud и избери агент от акаунта си — не е нужен URL.',
      cloudSignInTitle: 'Облачна версия на OpenAmer',
      cloudSignIn: 'Влез в OpenAmer Cloud',
      cloudSignedIn: 'Влязъл в OpenAmer Cloud',
      cloudNeedsSignIn: 'Влез в OpenAmer Cloud, за да откриеш агентите в акаунта си.',
      cloudSignedInDesc: 'Вече си влязъл. Избери агент по-долу; сесията се обновява автоматично.',
      cloudAgentsTitle: 'Твоите агенти',
      cloudOrgPickerTitle: 'Избери организация',
      cloudOrgSelect: 'Избери',
      cloudOrgChange: 'Смени организация',
      cloudOrgRole: role => `Роля: ${role}`,
      cloudLoadingAgents: 'Зареждане на агентите ви…',
      cloudNoAgents: {
        before: 'Няма намерени агенти в този акаунт. Създай един в ',
        linkText: 'Портал на OpenAmer',
        after: ', след което обнови.'
      },
      cloudRefresh: 'Обнови',
      cloudConnect: 'Свържи',
      cloudConnecting: 'Свързване…',
      cloudDiscoverFailed: 'Не може да се заредят OpenAmer Cloud агентите ви',
      cloudConnectFailed: 'Неуспешно свързване към този агент',
      cloudSignInFailed: 'Влизането в OpenAmer Cloud неуспешно',
      cloudSignedOutTitle: 'Излезли от OpenAmer Cloud',
      cloudSignedOutMessage: 'Изчистена сесията на OpenAmer Cloud.',
      cloudConnectedTitle: 'Свързано',
      cloudConnectedPill: 'Свързано',
      cloudConnectedTo: name => `Свързано към ${name}.`,
      cloudAgentProvisioning: 'Подготовка…',
      cloudStatusLabel: status => `Състояние: ${status}`,
      remoteUrlTitle: 'Отдалечен URL',
      remoteUrlDesc: 'Базов URL за бекенда на отдалечения табло. Поддържат се префикси на пътя, например /openamer.',
      probing: 'Проверка как този шлюз се автентикира…',
      probeError:
        'Все още не може да се достигне до този шлюз. Проверете URL — методът за автентикация ще се появи, когато отговори.',
      signedIn: 'Влезли',
      signIn: 'Влезте',
      signOut: 'Излезте',
      signInWith: provider => `Влезте с ${provider}`,
      authTitle: 'Автентикация',
      authSignedInPassword:
        'Този шлюз използва потребителско име и парола. Вие сте влезли; сесията се обновява автоматично.',
      authSignedInOauth: 'Този шлюз използва OAuth. Вие сте влезли; сесията се обновява автоматично.',
      authNeedsPassword:
        'Този шлюз използва потребителско име и парола. Влезте, за да оторизирате това настолно приложение.',
      authNeedsOauth: provider =>
        `Този шлюз използва OAuth. Влезте с ${provider}, за да оторизирате това настолно приложение.`,
      tokenTitle: 'Токен на сесията',
      tokenDesc:
        'Токенът на сесията на таблото, използван за REST и WebSocket достъп. Оставете празно, за да запазите записания токен.',
      existingToken: value => `Съществуващ токен ${value}`,
      savedToken: 'Запазено',
      pasteSessionToken: 'Постави сесионен токен',
      testRemote: 'Тествай отдалечено',
      saveForRestart: 'Запази за следващ рестарт',
      saveAndReconnect: 'Запази и се свържи отново',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Покажете desktop.log в файловия мениджър — полезно, когато шлюзът не стартира.',
      openLogs: 'Отвори логове',
      incompleteTitle: 'Отдалечен шлюз непълен',
      incompleteSignIn: 'Въведете отдалечен URL и влезте преди превключване към отдалечено.',
      incompleteToken: 'Въведете отдалечен URL и сесионен токен преди превключване към отдалечено.',
      incompleteSignInTest: 'Въведете отдалечен URL и влезте преди тестване.',
      incompleteTokenTest: 'Въведете отдалечен URL и сесионен токен преди тестване.',
      enterUrlFirst: 'Първо въведете отдалечен URL.',
      restartingTitle: 'Рестартиране на връзката с шлюза',
      savedTitle: 'Настройките на шлюза са запазени',
      restartingMessage: 'OpenAmer Desktop ще се превърже отново с запазените настройки — обвивката остава отворена.',
      savedMessage: 'Запазено за следващия рестарт.',
      connectedTo: (baseUrl, version) => `Свързано с ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Отдалечен шлюз достъпен',
      signedOutTitle: 'Излезли сте',
      signedOutMessage: 'Изчистена е сесията на отдалечения шлюз.',
      failedLoad: 'Настройките на шлюза не успяха да се заредят',
      signInFailed: 'Влизането неуспешно',
      signOutFailed: 'Излизането неуспешно',
      testFailed: 'Тестът на отдалечения шлюз не успя',
      applyFailed: 'Не може да се прилагат настройките на шлюза',
      saveFailed: 'Не може да се запазят настройките на шлюза',
      sshTitle: 'Свързване чрез SSH',
      sshDesc:
        'OpenAmer се стартира на отдалечения хост през SSH и се тунелира до това приложение — не е нужно да стартирате или излагате нещо сами. Изисква работещ SSH достъп на база ключ до хоста.',
      sshTrustHint: 'Първият хост ключ е доверен и закачен; по-късни промени се отхвърлят.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, или псевдоним на Host от ~/.ssh/config.',
      sshHostPick: 'Изберете хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Псевдоним на Host от ~/.ssh/config, или Custom за ръчно въвеждане.',
      sshHostCustom: 'Персонализиран (въведете ръчно)…',
      sshUserTitle: 'Потребител',
      sshUserDesc: 'Празно = ~/.ssh/config или текущият ви потребител.',
      sshUserPlaceholder: 'от ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Празно = 22 или портът от ~/.ssh/config.',
      sshKeyTitle: 'Файл на идентичност',
      sshKeyDesc: 'Път до частния ключ. Празно = ssh-agent или ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Път до OpenAmer (по избор)',
      sshOpenAmerPathDesc: 'Пълен път до отдалечения бинарен файл openamer. Празно = автоматично откриване.',
      sshOpenAmerPathPlaceholder: 'автоматично откриване',
      sshTestConnection: 'Тест на SSH',
      sshConnect: 'Свързване',
      sshButtonsHint: 'Записът се прилага при следващото стартиране. Свързване преусъществява сега.',
      sshReachable: (host, platform) => `Достъпен: ${host} (${platform}) — OpenAmer е намерен`,
      sshIncompleteHost: 'Въведете SSH хост преди свързване.',
      sshErrUnreachable: 'Не може да се свърже до този хост през SSH. Проверете хоста, порта и мрежата си.',
      sshErrAuth:
        'SSH автентикацията е неуспешна. Заредете ключа си в ssh-agent (ssh-add) или задайте IdentityFile в ~/.ssh/config — OpenAmer стартира ssh неинтерактивно.',
      sshErrHostKey:
        'Хост ключът е ПРОМЕНЕН от последната ви връзка. Уверете се, че това е очаквано, след което изпълнете ssh-keygen -R <host> и се свържете отново.',
      sshErrNotInstalled:
        'OpenAmer не е инсталиран на отдалечения хост. Инсталирайте го там (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) или задайте пътя до OpenAmer.',
      sshErrPlatform:
        'Неподдържана отдалечена платформа. Режимът Desktop SSH на OpenAmer поддържа Linux, macOS и Windows отдалечени хостове.',
      sshErrTimeout: 'SSH връзката изтече. Хостът може да е недостъпен или в спящ режим.',
      sshErrUpdateRequired: 'Актуализирайте OpenAmer на отдалечения хост преди да се свържете с Desktop SSH.',
      sshErrUnknown: 'SSH връзката е неуспешна.'
    },
    keys: {
      loading: 'Зареждане на API ключове и идентификационни данни...',
      failedLoad: 'API ключовете не успяха да се заредят',
      empty: 'Все още няма конфигурация в тази категория.'
    },
    mcp: {
      loading: 'Зареждане на MCP сървъри...',
      failedLoad: 'MCP конфигурацията не успя да се зареди',
      nameRequiredTitle: 'Име е задължително',
      nameRequiredMessage: 'Дайте на този MCP сървър конфигурационен ключ.',
      objectRequired: 'Конфигурацията на сървъра трябва да е JSON обект',
      invalidJson: 'Невалиден MCP JSON',
      saveFailed: 'Записването е неуспешно',
      removeFailed: 'Премахването е неуспешно',
      gatewayUnavailableTitle: 'Шлюзът е недостъпен',
      gatewayUnavailableMessage: 'Свържете отново шлюза преди да презаредите MCP.',
      reloadedTitle: 'MCP инструментите са презаредени',
      reloadedMessage: 'Новите схеми на инструментите се прилагат към новите обръщения.',
      reloadFailed: 'MCP презареждане неуспешно',
      savedTitle: 'MCP сървър запазен',
      savedMessage: name => `${name} се прилага след презареждане на MCP.`,
      newServer: 'Нов сървър',
      reload: 'Презареди MCP',
      reloading: 'Презареждане...',
      emptyTitle: 'Няма MCP сървъри',
      emptyDesc: 'Добавете stdio или HTTP сървър за MCP инструменти.',
      disabled: 'деактивиран',
      editServer: 'Редактирай сървър',
      name: 'Име',
      serverJson: 'JSON на сървъра',
      remove: 'Премахни',
      saveServer: 'Запази сървър',
      test: 'Тествай връзка',
      testing: 'Тестване...',
      testOk: count => `Свързано — ${count} наличен ${count === 1 ? 'инструмент' : 'инструменти'}`,
      testFailed: 'Връзка неуспешна',
      enableServer: name => `Активирай ${name}`,
      disableServer: name => `Деактивирай ${name}`,
      serverEnabled: name => `${name} активиран — важи за нови сесии.`,
      serverDisabled: name => `${name} деактивиран — важи за нови сесии.`,
      toggleFailed: name => `Неуспешно превключване на ${name}`,
      tabServers: 'Сървъри',
      tabCatalog: 'Каталог',
      catalogLoading: 'Зареждане на MCP каталог...',
      catalogLoadFailed: 'MCP каталогът не успя да се зареди',
      catalogEmpty: 'Няма налични записи в каталога.',
      catalogInstalled: 'Инсталиран',
      catalogEnabled: 'Активиран',
      catalogNeedsInstall: 'Трябва изграждане',
      catalogInstall: 'Инсталирай',
      catalogInstalling: 'Инсталиране...',
      catalogInstallStarted: name => `Инсталиране на ${name}... се прилага за нови сесии при завършване.`,
      catalogInstallFailed: name => `Неуспешно инсталиране на ${name}`,
      catalogEnvPrompt: name => `${name} изисква идентификационни данни`,
      catalogEnvRequired: 'Попълнете задължителните стойности преди инсталиране.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} е активиран`,
      statusConnecting: 'Свързване…',
      statusNeedsAuth: 'Трябва автентикация',
      statusError: 'Грешка',
      statusOff: 'Изключен',
      allServers: 'Всички сървъри',
      authenticatedTitle: 'Автентициран',
      authenticatedMessage: (server, count) => `${server}: ${count} инструмента`,
      waitingForBrowser: 'Изчакване на браузър…',
      authenticate: 'Автентикирай',
      unsavedConnect: 'Незаписани — запишете mcp.json за да се свържете.',
      enableTool: tool => `Активирай ${tool}`,
      disableTool: tool => `Деактивирай ${tool}`,
      noOutput: 'Все още няма изход.'
    },
    model: {
      loading: 'Зареждане на конфигурацията на модела...',
      appliesDesc: 'Прилага се за нови сесии. Използвайте избор на модел в композитора за бърза смяна на активния чат.',
      provider: 'Доставчик',
      model: 'Модел',
      applying: 'Прилагане...',
      defaultsLabel: 'По подразбиране',
      reasoning: 'Обосновка',
      reasoningOff: 'Изключено',
      defaultsFailed: 'Неуспешно запазване на подразбиращите се модели',
      auxiliaryTitle: 'Помощни модели',
      resetAllToMain: 'Възстановете всички към основния',
      auxiliaryDesc:
        'Помощните задачи се изпълняват на основния модел по подразбиране. Назначете специализиран модел за всяка задача за презаписване.',
      setToMain: 'Настройте на основния',
      change: 'Промяна',
      autoUseMain: 'автоматично · използвайте основния модел',
      providerDefault: '(подразбиране на доставчика)',
      fallbackAdd: 'Добавете резервен',
      fallbackEmpty: 'Няма резервни модели — се използва подразбиращият се модел, освен ако не се провали.',
      notInCatalog: 'не е в списъка с модели на този доставчик — извикванията могат да паднат на резервен.',
      tasks: {
        vision: {
          label: 'Визия',
          hint: 'Анализ на изображения'
        },
        web_extract: {
          label: 'Извличане от уеб',
          hint: 'Обобщение на страница'
        },
        compression: {
          label: 'Компресия',
          hint: 'Компактиране на контекста'
        },
        skills_hub: {
          label: 'Център за умения',
          hint: 'Търсене на умения'
        },
        approval: {
          label: 'Одобрение',
          hint: 'Умно автоматично одобряване'
        },
        mcp: {
          label: 'MCP',
          hint: 'Маршрутизация на инструменти MCP'
        },
        title_generation: {
          label: 'Генерация на заглавия',
          hint: 'Заглавия на сесиите'
        },
        curator: {
          label: 'Куратор',
          hint: 'Преглед на използване на умения'
        }
      },
      moaDesc:
        'Конфигурирайте именувани пресети, които се появяват като модели при доставчика Mixture of Agents. Агрегаторът е действащият модел — той изпълнява всяка стъпка от цикъла на инструментите и повечето от разходите за изпълнението се отчитат към неговия доставчик.',
      staleAux: (count, names, provider) =>
        `${count} спомагателна ${count === 1 ? 'задача' : 'задачи'} (${names}) все още се изпълнява на ${provider}, а не на основния ви модел.`,
      otherProviders: 'други доставчици',
      setDefault: 'Задай по подразбиране',
      addPreset: 'Добави пресет',
      addReference: 'Добави референтен модел',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Свързване на акаунт',
      haveApiKey: 'Имате ли API ключ вместо това?',
      intro:
        'Влезте с абонамент — няма API ключ за копиране. OpenAmer стартира браузърното влизане за вас, тук в приложението.',
      connected: 'Свързано',
      collapse: 'Свиване',
      connectAnother: 'Свързване на друг доставчик',
      otherProviders: 'Други доставчици',
      disconnect: 'Отключване',
      disconnectInTerminal: 'Отключване (изпълнява командата за премахване в терминала)',
      removeConfirm: provider => `Премахване на ${provider}?`,
      removeExternalGeneric: provider => `${provider} се управлява от собствения си CLI — премахнете го там.`,
      removeKeyManaged: provider => `${provider} е конфигуриран от API ключ. Премахнете го от API Keys.`,
      removeTerminalConfirm: (provider, command) =>
        `Отключване на ${provider}? Това изпълнява "${command}" в терминала за изчистване на удостоверението.`,
      removeTerminalRunning: provider => `Изпълняване на отключване на ${provider} в терминала…`,
      removedTitle: 'Акаунтът е премахнат',
      removedMessage: provider => `${provider} е премахнат.`,
      failedRemove: provider => `Не може да се премахне ${provider}`,
      noProviderKeys: 'Няма налични API ключове за доставчици.',
      searchKeys: 'Търсене на доставчици…',
      noKeysMatch: 'Няма доставчици, съответстващи на търсенето.',
      localEndpoint: {
        title: 'Локален / потребителски endpoint',
        description:
          'Насочете OpenAmer към всякакви OpenAI-компатибилен endpoint (Zyphra, vLLM, llama.cpp, Ollama и др.).'
      },
      loading: 'Зареждане на доставчици...'
    },
    sessions: {
      loading: 'Зареждане на архивирани сесии…',
      archivedTitle: 'Архивирани сесии',
      archivedIntro:
        'Архивираните чатове са скрити от страничната лента, но запазват съобщенията си. Ctrl/⌘-кликнете върху чат в страничната лента, за да го архивирате.',
      emptyArchivedTitle: 'Няма архивирано',
      emptyArchivedDesc: 'Архивирайте чат, за да го скриете тук.',
      unarchive: 'Разархивирай',
      deletePermanently: 'Изтрий перманентно',
      messages: count => `${count} ${count === 1 ? 'съобщение' : 'съобщения'}`,
      restored: 'Възстановено',
      deleteConfirm: title => `Перманентно изтриване на "${title}"? Това не може да се отмени.`,
      autoArchiveTitle: 'Автоматично архивиране на стари чатове',
      autoArchiveDesc:
        'Автоматично архивирайте чатове, които не сте допирали известно време. Закъснелите чатове никога не се архивират, и нищо не се изтрива — архивираните чатове просто се преместват тук.',
      autoArchiveDaysLabel: 'Архивирай след',
      autoArchiveDaysUnit: 'дни неактивност',
      autoArchiveFailed: 'Не може да се актуализира автоматичното архивиране',
      defaultDirTitle: 'Стандартна директория на проекта',
      defaultDirDesc:
        'Нови сесии започват в тази папка, освен ако не изберете друга. Оставете не зададена, за да се използва домашната директория.',
      defaultDirUpdated:
        'Стандартната проектна директория е обновена — стартирайте нов чат (Ctrl/⌘+N), за да вляза в сила.',
      defaultsTo: label => `По подразбиране е ${label}.`,
      change: 'Промяна',
      choose: 'Избор',
      clear: 'Изчистване',
      notSet: 'Не е зададено',
      failedLoad: 'Неуспешно зареждане на архивирани сесии',
      unarchiveFailed: 'Разархивиране неуспешно',
      deleteFailed: 'Изтриване неуспешно',
      updateDirFailed: 'Неуспешно актуализиране на стандартната директория',
      clearDirFailed: 'Неуспешно изчистване на стандартната директория'
    },
    toolsets: {
      loadingConfig: 'Зареждане на конфигурацията',
      savedTitle: 'Креденциалът е записан',
      savedMessage: key => `${key} е актуализиран.`,
      removedTitle: 'Креденциалът е премахнат',
      removedMessage: key => `${key} е премахнат.`,
      failedSave: key => `Неуспешно записване на ${key}`,
      failedRemove: key => `Неуспешно премахване на ${key}`,
      failedReveal: key => `Неуспешно показване на ${key}`,
      removeConfirm: key => `Премахнете ${key} от .env?`,
      set: 'Задайте',
      notSet: 'Не е зададено',
      selectedTitle: 'Провайдър избран',
      selectedMessage: provider => `${provider} е вече активен.`,
      failedSelect: provider => `Неуспешно избор на ${provider}`,
      failedLoad: 'Конфигурацията на инструмента не успя да се зареди',
      noProviderOptions:
        'Този набор от инструменти няма опции за доставчик — активирайте го и ще работи с текущата ви конфигурация.',
      noProviders: 'В момента няма налични доставчици за този набор от инструменти.',
      ready: 'Готово',
      needsSignIn: 'Трябва да влезете',
      needsSetup: 'Трябва настройка',
      openamerIncluded: 'Включено с абонамент OpenAmer — влезте в OpenAmer Portal за активиране.',
      openamerAuthNeededTitle: 'Влезте в OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} е запазен, но няма да се активира, докато не влезете в OpenAmer Portal.`,
      openamerAuthSignIn: 'Влезте',
      openamerAuthDoneTitle: 'OpenAmer Portal е свързан',
      openamerAuthDoneMessage: 'Вашите бекендове за абонамент са вече активни.',
      openamerAuthFailed: 'Влизането в OpenAmer Portal не завърши',
      noApiKeyRequired: 'Няма нужда от API ключ.',
      postSetupHint: step =>
        `Този бекенд изисква еднократна инсталация (${step}). Стартира на тази машина — може да отнеме няколко минути.`,
      postSetupInstalledHint: 'Инсталиран. Стартирайте настройка отново само ако нещо е счупено.',
      postSetupRun: 'Стартирайте настройка',
      postSetupRerun: 'Стартирайте настройка отново',
      postSetupInstalled: 'Инсталиран',
      postSetupRunning: 'Инсталиране…',
      postSetupStarting: 'Стартиране…',
      postSetupCompleteTitle: 'Настройка завършена',
      postSetupCompleteMessage: step => `${step} инсталиран.`,
      postSetupErrorTitle: 'Настройката завърши с грешки',
      postSetupErrorMessage: step => `Проверете ${step} лога.`,
      postSetupFailed: step => `Неуспешно стартиране на ${step} настройка`,
      webSearchActive: backend => `Търсене: ${backend}`,
      webExtractActive: backend => `Извличане: ${backend}`,
      webCapabilityUnset: 'не е зададено',
      webUseForSearch: 'Използвай за търсене',
      webUseForExtract: 'Използвай за извличане',
      webUsedForSearch: 'Бекенд за търсене',
      webUsedForExtract: 'Бекенд за извличане',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} вече обработва уеб ${capability}.`,
      failedSelectCapability: provider => `Неуспешно задаване на ${provider}`,
      loadingModels: 'Зареждане на каталог с модели...',
      modelSectionTitle: 'Модел',
      modelCount: count => `${count} ${count === 1 ? 'модел' : 'модели'}`,
      modelInUse: 'В употреба',
      modelDefault: 'по подразбиране',
      modelInactiveHint: 'Първо изберете този бекенд, за да промените модела му.',
      modelSelectedTitle: 'Модел избран',
      modelSelectedMessage: model => `${model} се прилага за нови сесии.`,
      failedSelectModel: model => `Неуспешен избор на ${model}`,
      terminalBackend: {
        sectionTitle: 'Бекенд за изпълнение',
        loading: 'Проверка на бекендите за изпълнение…',
        failedLoad: 'Не може да се заредят терминалните бекенди',
        ready: 'Готово',
        needsSetup: 'Трябва настройка',
        unavailable: 'Недостъпен',
        inUse: 'Използва се',
        selectedTitle: 'Избран бекенд',
        selectedMessage: backend =>
          `Терминалните команди сега се изпълняват чрез ${backend}. Прилага се за нови сесии.`,
        failedSelect: backend => `Неуспешно избор на ${backend}`,
        needsSetupHint: 'Можете да изберете този бекенд сега — командите ще провалят докато настройката не е завършена.'
      }
    },
    customEndpoints: {
      title: 'Персонализирани крайни точки',
      delete: 'Изтриване на крайна точка',
      emptyTitle: 'Няма персонализирани крайни точки',
      emptyDesc: 'Добавете съвместима с OpenAI крайна точка по-долу.',
      providerId: 'Идентификатор на доставчика',
      endpointUrl: 'URL на крайната точка',
      defaultModel: 'Модел по подразбиране',
      apiKey: 'API ключ',
      useForNewChats: 'Използвай за нови чатове',
      discover: 'Откриване на модели',
      newEndpoint: 'Нова крайна точка'
    },
    computerUse: {
      checking: 'Проверка на състоянието на функцията за работа с компютър…',
      installHint: 'Инсталирай долу бекенда cua-driver, за да управляваш тази машина.',
      screenRecording: 'Запис на екрана',
      driverHealth: 'Състояние на драйвера',
      ready: 'Функцията за работа с компютър е готова. Попитай агента да заснеме приложение и да кликва наоколо.'
    },
    uninstall: {
      dangerZone: 'Опасна зона',
      confirm: 'Потвърди деинсталирането',
      action: 'Деинсталирай OpenAmer',
      guiTitle: 'Деинсталирай само графичния интерфейс за чат',
      guiDesc: 'Премахни това настолно приложение. Агентът OpenAmer, конфигурацията ти и чатовете остават.',
      guiConsequence: 'настолния графичен интерфейс за чат (това приложение и данните му)',
      liteTitle: 'Деинсталирай интерфейса + агента, запази данните ми',
      liteDesc:
        'Премахни приложението и агента OpenAmer, но запази конфигурацията, чатовете и тайните за бъдеща реинсталация.',
      liteConsequence: 'графичния интерфейс за чат и агента OpenAmer (конфигурацията, чатовете и тайните се запазват)',
      fullTitle: 'Деинсталирай всичко',
      fullDesc:
        'Премахни приложението, агента и всички потребителски данни - конфигурация, чатове, планирани задачи, тайни, логове.',
      fullConsequence:
        'ВСИЧКО - графичния интерфейс за чат, агента OpenAmer и всичките ти конфигурации, чатове, тайни и логове'
    },
    billingUi: {
      threshold: 'Праг',
      thresholdAria: 'Праг за автоматично пълнене',
      reloadTo: 'Пълни до',
      reloadToAria: 'Количество за пълнене при автоматично пълнене',
      turnOffQuestion: 'Изключване на автоматичното попълване?',
      turnOff: 'Изключи',
      disable: 'Деактивирай',
      openVerification: 'Отвори страницата за проверка',
      dismiss: 'Отхвърли',
      waiting: 'Изчакване на връзка за проверка…',
      verifyToContinue: 'Потвърдете, за да продължите',
      openPortal: 'Отвори портала',
      currentPlan: 'Текущ план',
      scheduled: 'Планирано',
      downgrade: 'Понижи',
      backToBilling: 'Обратно към фактуриране',
      plans: 'Планове',
      noPlans: 'В момента няма налични планове за преминаване.',
      tryAgain: 'Опитайте отново'
    },
    memoryProvider: {
      loadFailed: error => `Настройките на доставчика на памет не можаха да се заредят: ${error}`,
      retry: 'Опитайте отново',
      loading: 'Зареждане на настройките на доставчика на памет...',
      settingsTitle: label => `Настройки на ${label}`,
      pillSet: label => `${label} зададено`,
      pillUnset: label => `${label} не е зададено`,
      fullConfig: 'Пълна конфигурация…'
    }
  },
  skills: {
    tabSkills: 'Умения',
    tabToolsets: 'Инструменти',
    tabMcp: 'MCP',
    tabHub: 'Разгледай Хъб',
    all: 'Всички',
    searchSkills: 'Търсене на умения...',
    searchToolsets: 'Търсене на инструменти...',
    refresh: 'Обнови умения',
    refreshing: 'Обновяване на умения',
    loading: 'Зареждане на възможности...',
    noSkillsTitle: 'Няма намерени умения',
    noSkillsDesc: 'Опитайте по-широко търсене или друга категория.',
    noToolsetsTitle: 'Няма намерени набори инструменти',
    noToolsetsDesc: 'Опитайте по-широко търсене.',
    noDescription: 'Няма описание.',
    configured: 'Конфигуриран',
    needsKeys: 'Трябват ключове',
    visionModelHint:
      'Вижът използва вашата допълнителна конфигурация на модел — моделът с възможност за изображения се избира там, а не по доставчик тук.',
    visionModelLink: 'Изберете визуален модел в Настройки → Модели',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} набори инструменти са включени`,
    configureToolset: label => `Конфигурирай ${label}`,
    toggleToolset: label => `Превключи набор ${label}`,
    skillsLoadFailed: 'Уменията не се заредиха',
    toolsetsRefreshFailed: 'Наборите не се обновиха',
    skillEnabled: 'Умението е включено',
    skillDisabled: 'Умението е изключено',
    toolsetEnabled: 'Наборът е включен',
    toolsetDisabled: 'Наборът е изключен',
    appliesToNewSessions: name => `${name} се прилага за нови сесии.`,
    failedToUpdate: name => `Неуспешно обновяване на ${name}`,
    sortMostUsed: 'Най-използвани',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Най-използвани',
    sortLeastUsedAsc: '↑ Най-малко използвани',
    enableAll: 'Включи всички',
    disableAll: 'Изключи всички',
    disableUnused: 'Изключи неизползваните',
    bulkUpdated: count => `Актуализирано ${count} ${count === 1 ? 'елемент' : 'елементи'} за нови сесии.`,
    bulkNoChange: 'Няма какво да се промени.',
    usageCount: count => `използван ${count}×`,
    provenance: {
      agent: 'Научен',
      bundled: 'Вграден',
      hub: 'Хъб'
    },
    emptyNoneFound: noun => `Няма намерен ${noun}`,
    emptyNothingMatches: query => `Няма съвпадения за „${query}”.`,
    emptyNoneAvailable: noun => `Все още няма наличен ${noun}.`,
    changesApplyNewSessions: 'Промените се прилагат към нови сесии.',
    skillUpdated: 'Умението е обновено',
    edit: 'Редактирай',
    archive: 'Архивирай',
    skillArchivedTitle: 'Умението е архивирано',
    skillArchivedMessage: 'Възстановяване чрез openamer curator restore.',
    hub: {
      searchPlaceholder: 'Търсене в уменията',
      search: 'Търси',
      searching: 'Търсене...',
      connectingHubs: 'Свързване с центровете за умения...',
      connectedHubs: 'Свързани центрове:',
      featured: 'Препоръчани умения',
      landingHint:
        'Търсете в центъра, за да разгледате инсталируеми умения от официалния индекс, GitHub и общностните източници.',
      noResults: 'Няма намерени съвпадащи умения в центъра.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'резултат' : 'резултати'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Изтекло време: ${sources}`,
      installed: 'Инсталирано',
      install: 'Инсталирай',
      installing: 'Инсталиране...',
      uninstall: 'Деинсталирай',
      uninstalling: 'Деинсталиране...',
      updateAll: 'Обновление инсталирано',
      updating: 'Актуализиране...',
      preview: 'Преглед',
      scan: 'Сканиране',
      scanning: 'Сканиране...',
      close: 'Затвори',
      files: 'Файлове',
      noReadme: 'Тази умение няма преглед на SKILL.md.',
      trust: {
        builtin: 'вграден',
        trusted: 'доверен',
        community: 'общност'
      },
      verdictSafe: 'Сигурен',
      verdictCaution: 'Внимание',
      verdictDangerous: 'Опасен',
      policyAllow: 'Инсталиране разрешено',
      policyAsk: 'Прегледай преди инсталиране',
      policyBlock: 'Инсталирането е блокирано от политика',
      findings: count => `${count} откритие${count === 1 ? 'находка' : 'находки'}`,
      noFindings: 'Няма сигурностни открития.',
      installStarted: name => `Инсталиране на ${name}...`,
      uninstallStarted: name => `Деинсталиране на ${name}...`,
      updateStarted: 'Актуализиране на инсталираните умения...',
      actionFailed: 'Действието на умението е неуспешно',
      actionLog: 'Дневник на действията',
      loadFailed: 'Хъбът на уменията не успя да се зареди',
      previewFailed: 'Прегледът на умението не успя',
      scanFailed: 'Сигурностното сканиране не успя',
      searchFailed: 'Неуспешно търсене в хаба'
    },
    tabPlugins: 'Плъгини',
    searchPlugins: 'Търсене на плъгини...',
    pluginsCount: n => `${n} плъгина`,
    pluginsEmptyTitle: 'Няма намерени плъгини',
    pluginsEmptyDesc:
      'Инсталирайте един от Git хранилище по-горе — плъгините за агента остават неактивни, докато не бъдат активирани.',
    pluginsNoMatch: 'Няма плъгини, съответстващи на търсенето',
    pluginsLoadFailed: 'Плъгините не можаха да бъдат заредени',
    pluginsInstall: 'Инсталиране',
    pluginsInstallOk: name => `Плъгинът "${name}" е инсталиран`,
    pluginsInstallFailed: 'Инсталацията се провали',
    pluginsInstallPlaceholder: 'собственик/хранилище или https://github.com/собственик/хранилище',
    pluginsRescan: 'Пресканиране',
    pluginsRescanFailed: 'Пресканирането се провали',
    pluginsStatusDisabled: 'деактивиран',
    pluginsStatusEnabled: 'активиран',
    pluginsSearchFailed: 'Търсенето в GitHub се провали',
    pluginsDiscoverAction: query => `Търсене в GitHub за "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} хранилища с етикет openamer-plugin за "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Няма нищо в GitHub за "${query}" — търсенето намира само хранилища с тега openamer-plugin, а неавтентизираното търсене в GitHub е ограничено. Вместо това инсталирайте точно собственик/хранилище по-горе.`,
    pluginsStatusInactive: 'неактивен',
    pluginsToggleFailed: 'Състоянието на плъгина не можа да бъде променено'
  },
  starmap: {
    title: 'Граф на паметта',
    subtitle: (nodes, clusters) => `${nodes} умения в ${clusters} категории`,
    close: 'Затвори графа на паметта',
    refresh: 'Обнови',
    memory: 'Памет',
    filterAll: 'Всички',
    filterUsed: 'Използвани',
    filterLearned: 'Научени',
    viewGraph: 'Граф',
    loadFailed: 'Не може да се зареди графа на паметта',
    loading: 'Зареждане…',
    emptyTitle: 'Все още нищо не е научено',
    emptyDesc: 'Когато OpenAmer изгражда умения и памет за работата ви, те се показват тук.',
    share: 'Сподели карта',
    shareHint:
      'Копирайте кода, за да споделите тази карта, или поставете един, за да заредите. Тя включва само оформлението, не вашата памет или текст на уменията.',
    shareTitle: 'Импорт / експорт на карта',
    sharePlaceholder: 'Поставете код на карта…',
    copy: 'Копирайте код на карта',
    copied: 'Копирано!',
    importMap: 'Импортирайте карта',
    importBtn: 'Зареди',
    importEmpty: 'Поставете код на карта, за да я заредите.',
    importSuccess: nodes => `Заредена е карта с ${nodes} ${nodes === 1 ? 'възел' : 'възли'}.`,
    importedBadge: 'импортирана карта',
    resetToMine: 'Обратно към картата ми'
  },
  agents: {
    close: 'Затвори агенти',
    title: 'Създай дърво',
    subtitle: 'На живо активност на подагенти за текущия ход.',
    emptyTitle: 'Няма на живо подагенти',
    emptyDesc: 'Когато ходът делегира работа, децата агенти излъчват напредък тук.',
    running: 'В процес',
    failed: 'Неуспешно',
    done: 'Готово',
    streaming: 'Стрийминг',
    files: 'Файлове',
    moreFiles: count => `+${count} повече файлове`,
    delegation: index => `Делегиране ${index}`,
    workers: count => `${count} работници`,
    workersActive: count => `${count} активни`,
    agentsCount: count => `${count} ${count === 1 ? 'агент' : 'агенти'}`,
    activeCount: count => `${count} активни`,
    failedCount: count => `${count} неуспешни`,
    toolsCount: count => `${count} инструменти`,
    filesCount: count => `${count} файлове`,
    updatedAgo: age => `обновен ${age}`,
    ageNow: 'сега',
    ageSeconds: seconds => `преди ${seconds}с`,
    ageMinutes: minutes => `преди ${minutes}м`,
    ageHours: hours => `преди ${hours}ч`,
    ageDays: days => `преди ${days} дн.`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Затвори командния център',
    paletteTitle: 'Командна палитра',
    back: 'Назад',
    searchPlaceholder: 'Търси сесии, прегледи и действия',
    goTo: 'Отиди на',
    goToSession: 'Отиди на сесия',
    branches: 'Клонове',
    commands: 'Команди',
    startInBranch: branch => `Нов разговор в ${branch}`,
    commandCenter: 'Център за команди',
    appearance: 'Външен вид',
    settings: 'Настройки',
    changeTheme: 'Смени тема',
    changeColorMode: 'Смени цвятов режим…',
    pets: {
      title: 'Любимци',
      placeholder: 'Търси любимци…',
      loading: 'Зареждане на галерията на Petdex…',
      error: 'Не може да се свърже с галерията на Petdex.',
      staleBackend: 'Рестартирайте OpenAmer за да използвате любимци — бекендът е по-стар от тази функция.',
      empty: 'Няма съвпадащи любимци.',
      turnOff: 'Изключи',
      turnOn: 'Включи',
      installed: 'Инсталиран',
      generatedTag: 'Генериран',
      adoptFailed: 'Не може да приемете това животно.',
      toggleFailed: 'Не може да превключите животно.',
      noneAvailable: 'Няма налични животни — изберете едно по-долу за инсталиране.'
    },
    generatePet: {
      title: 'Генерирай животно',
      placeholder: 'Опишете животно за генериране…',
      promptHint: 'Въведете описание, след което натиснете Enter за изчертаване на четири варианта.',
      readyHint: 'Натиснете Enter за изчертаване на четири варианта от вашето описание.',
      generate: 'Генерирай',
      generating: 'Генериране…',
      retry: 'Опитай отново',
      hatch: 'Излюпи',
      spawning: 'Създаване…',
      hatching: 'Излюпване на вашето животно…',
      hatchingSub: 'Оживяване…',
      hatched: 'Излюпи се!',
      hatchRow: (_state, done, total) => `Чертане на кадр ${done} от ${total}…`,
      hatchComposing: 'Сглобяване…',
      hatchSaving: 'Почти готово…',
      namePlaceholder: 'Назовете животното си',
      staleBackend: 'Актуализирайте OpenAmer за генериране на животни.',
      backgroundHint: 'Можете да затворите това — OpenAmer ще ви уведоми, когато е готово.',
      slowProviderHint: 'Това може да отнеме няколко минути',
      remix: 'Ремикс',
      remixConfirmTitle: 'Ремекс на този изглед?',
      remixConfirmBody:
        'Това генерира нов набор от чернови, използвайки този като отправна точка. Може да отнеме няколко минути.',
      genericError: 'Генерирането е неуспешно — опитайте отново или изберете предложение.',
      referenceImageTooLarge: 'Референтното изображение е твърде голямо. Използвайте такова под 16 MB.',
      referenceImageInvalid: 'Не може да се прочете референтното изображение. Опитайте PNG, JPG, WebP или GIF.',
      adopt: 'Приемете',
      startOver: 'Отново'
    },
    installTheme: {
      title: 'Инсталирайте тема…',
      pageTitle: 'Инсталирайте тема',
      placeholder: 'Търсене в VS Code Marketplace...',
      loading: 'Търсене в Marketplace...',
      error: 'Не може да се свърже с Marketplace.',
      empty: 'Няма съвпадащи теми.',
      install: 'Инсталирайте',
      installing: 'Инсталиране...',
      installed: 'Инсталирано',
      installs: count => `${count} инсталации`
    },
    settingsFields: 'Полета на настройките',
    mcpServers: 'MCP сървъри',
    archivedChats: 'Архивирани чатове',
    sections: {
      maintenance: 'Поддръжка',
      sessions: 'Сесии',
      system: 'Система',
      usage: 'Използване'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, архиви, куратор и паметни данни',
      sessions: 'Търсене и управление на сесии',
      system: 'Статус, логове и системни действия',
      usage: 'Токени, разходи и активност на уменията във времето'
    },
    nav: {
      newChat: {
        title: 'Нова сесия',
        detail: 'Стартиране на нова сесия'
      },
      settings: {
        title: 'Настройки',
        detail: 'Конфигуриране на OpenAmer desktop'
      },
      skills: {
        title: 'Възможности',
        detail: 'Умения, инструменти и MCP сървъри'
      },
      messaging: {
        title: 'Съобщения',
        detail: 'Настройка на Telegram, Slack, Discord и др.'
      },
      artifacts: {
        title: 'Артефакти',
        detail: 'Преглед на генерираните изходи'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панел сесии',
        detail: 'Търсене, залепване и управление на сесии'
      },
      system: {
        title: 'Системен панел',
        detail: 'Статус на шлюза, логове, рестарт/актуализация'
      },
      usage: {
        title: 'Панел за използване',
        detail: 'Токени, разходи и активност на уменията'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сесии',
    refresh: 'Обновяване',
    refreshing: 'Обновяване...',
    noResults: 'Няма намерени съвпадения.',
    pinSession: 'Закачи сесия',
    unpinSession: 'Откачи сесия',
    exportSession: 'Експортирай сесия',
    deleteSession: 'Изтрий сесия',
    noSessions: 'Все още няма сесии.',
    gatewayRunning: 'Съобщителният шлюз работи',
    gatewayStopped: 'Съобщителният шлюз е спрян',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активни сесии ${count}`,
    restartGateway: 'Рестартирай шлюза',
    gatewayRestartFailed: 'Рестартирането на шлюза е неуспешно.',
    updateOpenAmer: 'Актуализирай OpenAmer',
    actionRunning: 'работи',
    actionDone: 'готово',
    actionFailed: 'неуспешно',
    actionStartedWaiting: 'Действие започнато, чакам статус...',
    loadingStatus: 'Зареждане на статус...',
    recentLogs: 'Последни логове',
    noLogs: 'Все още няма заредени логове.',
    days: count => `${count}д`,
    statSessions: 'Сесии',
    statApiCalls: 'API извиквания',
    statTokens: 'Токени в/из',
    statCost: 'Оценена цена',
    actualCost: cost => `реално ${cost}`,
    loadingUsage: 'Зареждане на използване...',
    noUsage: period => `Няма използване за последните ${period} дни.`,
    retry: 'Опитай отново',
    dailyTokens: 'Дневно токени',
    input: 'вход',
    output: 'изход',
    noDailyActivity: 'Няма ежедневна активност.',
    topModels: 'Топ модели',
    noModelUsage: 'Все още няма използване на модели.',
    topSkills: 'Топ умения',
    noSkillActivity: 'Все още няма активност на умения.',
    actions: count => `${count} действия`,
    logFile: 'Файл с логове',
    logLevel: 'Ниво',
    logSearchPlaceholder: 'Филтрирай редове на лога...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Стартирай диагностика',
      doctorDesc: 'Проверете инсталацията, конфигурацията и доставчиците',
      securityAudit: 'Сигурностен аудит',
      securityAuditDesc: 'Сканирайте конфигурацията и уменията за рискови настройки',
      backup: 'Създай резервно копие',
      backupDesc: 'Архивирай конфигурация, спомени, умения и сесии',
      debugShare: 'Споделяне за дебъг',
      debugShareDesc: 'Качете анонимизиран отчет + логове, получете споделяеми линкове (автоизтриване след 6ч)',
      debugShareRunning: 'Качване на дебъг отчет...',
      debugShareLinks: 'Споделяне на линкове',
      debugShareFailed: 'Неуспешно отстраняване на споделяне',
      copyLink: 'Копирай връзка',
      linkCopied: 'Връзката е копирана',
      curator: 'Куратор на умения',
      curatorDesc: 'Фонов преглед, архивиращ стари умения на агенти',
      curatorPaused: 'Паузирано',
      curatorActive: 'Активно',
      curatorDisabled: 'Деактивирано',
      curatorLastRun: when => `Последно изпълнение ${when}`,
      curatorNeverRan: 'Никога не е стартиран',
      pause: 'Пауза',
      resume: 'Продължи',
      runNow: 'Стартирай сега',
      memoryData: 'Данни от паметта',
      memoryDataDesc: 'Вградени файлове на паметта, внедрявани в всяка сесия',
      memoryProvider: name => `Активен доставчик: ${name}`,
      builtinMemory: 'вграден',
      memoryFile: 'Памет на агента (MEMORY.md)',
      userFile: 'Профил на потребителя (USER.md)',
      bytes: size => size,
      empty: 'празно',
      resetMemory: 'Нулирай паметта',
      resetUser: 'Нулирай профила',
      resetAll: 'Нулирай и двете',
      resetConfirm: target => `Изтрий ${target}? Това не може да се отмени.`,
      resetDone: files => `Изтрит ${files}.`,
      resetFailed: 'Нулиране на паметта неуспешно',
      actionStarted: name => `${name} стартиран — проследяване на лог...`,
      actionFailed: name => `${name} не успя да стартира`,
      running: 'Работи...',
      viewLog: 'Лог на действия'
    }
  },
  messaging: {
    search: 'Търсене на съобщения...',
    loading: 'Зареждане на платформи за съобщения...',
    loadFailed: 'Платформите за съобщения не успяха да се заредят',
    states: {
      connected: 'Свързано',
      connecting: 'Свързване',
      disabled: 'Изключено',
      fatal: 'Грешка',
      gateway_stopped: 'Шлюзът за съобщения е спрян',
      not_configured: 'Изисква настройка',
      pending_restart: 'Необходим рестарт',
      retrying: 'Опитва отново',
      startup_failed: 'Стартирането неуспешно'
    },
    unknown: 'Неизвестно',
    hintPendingRestart: 'Рестартирайте шлюза от лентата за състояние, за да приложите промяната.',
    hintGatewayStopped: 'Стартирайте шлюза от лентата за състояние, за да се свържете.',
    credentialsSet: 'Удостоверения зададени',
    needsSetup: 'Изисква настройка',
    gatewayStopped: 'Шлюзът за съобщения е спрян',
    getCredentials: 'Получете своите удостоверения',
    openSetupGuide: 'Отворете ръководството за настройка',
    required: 'Задължително',
    recommended: 'Препоръчително',
    advanced: count => `Разширено (${count})`,
    noTokenNeeded:
      'Тази платформа не изисква токен тук. Използвайте ръководството за настройка по-горе, след което я активирайте по-долу.',
    enabled: 'Активирано',
    disabled: 'Деактивирано',
    unsavedChanges: 'Незаписани промени',
    saving: 'Записване...',
    saveChanges: 'Запази промените',
    saved: 'Запазено',
    replaceValue: 'Замести текущата стойност',
    openDocs: 'Отвори документацията',
    clearField: key => `Изчисти ${key}`,
    enableAria: name => `Активирай ${name}`,
    disableAria: name => `Деактивирай ${name}`,
    platformEnabled: name => `${name} активирано`,
    platformDisabled: name => `${name} деактивирано`,
    restartToApply: 'Тази промяна влиза в сила след рестарт на шлюза.',
    setupSaved: name => `Настройките на ${name} са запазени`,
    restartToReconnect: 'Новите идентификационни данни влизат в сила след рестарт на шлюза.',
    keyCleared: key => `${key} изчистен`,
    setupUpdated: name => `Настройките на ${name} бяха актуализирани.`,
    failedUpdate: name => `Неуспешно актуализиране на ${name}`,
    failedSave: name => `Неуспешно запазване на ${name}`,
    failedClear: key => `Неуспешно изчистване на ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен на бота',
        help: 'Създайте бот с @BotFather, след което поставете токена, който ви дава.',
        placeholder: 'Поставете токен на Telegram бота'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Разрешени Telegram ID-та на потребители',
        help: 'Препоръчително. Числови ID-та, разделени със запетая, от @userinfobot. Без това всеки може да пише на бота ви.'
      },
      TELEGRAM_PROXY: {
        label: 'URL на прокси',
        help: 'Необходимо само в мрежи, където Telegram е блокиран.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен на бота',
        help: 'Създайте приложение в Discord Developer Portal, добавете бот, след което поставете неговия токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Разрешени Discord ID-та на потребители',
        help: 'Препоръчително. Discord ID-та на потребители, разделени със запетая.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Стил на отговор',
        help: 'first, all, или off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Разреши на всички Discord потребители',
        help: 'Само за разработка. Когато е вярно, всеки може да пише на бота без allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID на начален канал',
        help: 'Канал, където ботът изпраща проактивни съобщения (cron изход, напомняния).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Име на начален канал',
        help: 'Показано име за началния канал в логовете и изхода на статуса.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Разреши на всички iMessage потребители',
        help: 'Когато е вярно, прескочете allowlist-а на BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Разреши на всички Mattermost потребители'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Начален канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Разреши на всички QQ потребители'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ начален канал',
        help: 'Канал или група по подразбиране за доставка на cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Име на началния канал на QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен на бота на Slack',
        help: 'Използвайте токена на бота от OAuth & Permissions след инсталиране на вашето Slack приложение.',
        placeholder: 'Поставете токен на Slack бот'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен на Slack приложение',
        help: 'Използвайте токена на ниво приложение, необходим за Socket Mode.',
        placeholder: 'Поставете токен на Slack приложение'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Разрешени ID на Slack потребители',
        help: 'Препоръчително. ID на Slack потребители, разделени със запетая.'
      },
      MATTERMOST_URL: {
        label: 'URL на сървъра',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен на бота'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Разрешени ID на потребители',
        help: 'Препоръчително. ID на Mattermost потребители, разделени със запетая.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL на домашен сървър',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен за достъп'
      },
      MATRIX_USER_ID: {
        label: 'ID на бот потребител',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Разрешени ID на Matrix потребители',
        help: 'Препоръчително. ID на потребители, разделени със запетая, във формат @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL на Signal мост',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL на работещ signal-cli REST мост.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефонен номер',
        help: 'Номерът, регистриран с вашия signal-cli мост.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Разрешени Signal потребители',
        help: 'Препоръчително. Идентификатори на Signal, разделени със запетая.'
      },
      WHATSAPP_ENABLED: {
        label: 'Активирай WhatsApp мост',
        help: 'Настройва се автоматично от превключвателя по-долу. Не го променяйте, освен ако не знаете, че ви е необходим.'
      },
      WHATSAPP_MODE: {
        label: 'Режим на моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Разрешени WhatsApp потребители',
        help: 'Препоръчително. Телефонни номера или WhatsApp ID-та, разделени със запетая.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Търсене на уебхукове...',
    loading: 'Зареждане на уебхукове...',
    loadFailed: 'Уебхуковете не успяха да се заредят',
    subscriptions: (count: number) => `Абонименти (${count})`,
    hint: 'Промените в абонаментите се презареждат веднага, когато приемникът работи. Деактивираните абонаменти отхвърлят входящи събития.',
    empty: 'Все още няма абонаменти за уебхукове.',
    disabledTitle: 'Приемникът на уебхукове е деактивиран',
    disabledBody:
      'Уебхуковете са самостоятелна платформа за шлюз. Активирайте ги тук, за да приемате входящи HTTP събития; чат каналите са необходими само когато абонаментът доставя до Telegram, Discord, Slack или друг канал.',
    enable: 'Активирай уебхукове',
    enabling: 'Активиране...',
    enabled: (name: string) => `Активиран: "${name}"`,
    disabled: (name: string) => `Деактивиран: "${name}"`,
    enableRow: 'Активирай',
    disableRow: 'Деактивирай',
    delete: 'Изтрий',
    deleting: 'Изтриване...',
    deleted: 'Уебхук изтрит',
    deleteTitle: 'Изтрий уебхук',
    deleteDescPrefix: 'Това ще премахне трайно ',
    deleteDescSuffix: '. Това не може да се отмени.',
    deleteFailed: (name: string) => `Неуспешно изтриване на "${name}"`,
    toggleFailed: (name: string) => `Неуспешно актуализиране на "${name}"`,
    newSubscription: 'Нов абонамент',
    restarting: 'Шлюзът се рестартира...',
    restartNeeded:
      'Уебхуковете са активирани, но шлюзът все още трябва да се рестартира, преди получателят да стане онлайн.',
    restartGateway: 'Рестартирай шлюза',
    restartingGateway: 'Рестартиране...',
    restartFailed: (detail: string) => `Рестартирането на шлюза е неуспешно${detail}`,
    enabledRestarting: 'Уебхуковете са активирани; шлюзът се рестартира...',
    all: '(всички)',
    deliverOnly: 'доставяй само',
    createdTitle: 'Абонаментът е създаден',
    createdSecretHint: 'Копирай тайната сега — тя се показва само веднъж.',
    webhookUrl: 'URL адрес на уебхук',
    secretOnce: 'Тайна (показва се веднъж)',
    done: 'Готово',
    fieldName: 'Име',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Описание',
    fieldDescriptionPlaceholder: 'Какво прави този уебхук (по избор)',
    fieldEvents: 'Събития',
    fieldEventsPlaceholder: 'разделени със запетая, оставете празно за всички',
    fieldSkills: 'Умения',
    fieldSkillsPlaceholder: 'разделени със запетая имена на умения (по избор)',
    fieldDeliver: 'Доставяне до',
    fieldDeliverOnly: 'Доставяне само на payload',
    fieldPrompt: 'Подкана',
    fieldPromptPlaceholder: 'Инструкции за агента при извикване на този уебхук (по избор)',
    nameRequired: 'Името е задължително',
    create: 'Създай',
    creating: 'Създаване...',
    created: 'Създаден',
    createFailed: (detail: string) => `Неуспешно създаване: ${detail}`,
    copy: 'Копирай',
    deliverOptions: {
      log: 'Дневник',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Имейл',
      github_comment: 'Коментар в GitHub'
    }
  },
  profiles: {
    close: 'Затвори профили',
    nameHint: 'Малки букви, цифри, тирета и долни черти. Трябва да започва с буква или цифра.',
    title: 'Профили',
    count: count => `${count} ${count === 1 ? 'профил' : 'профили'}`,
    search: 'Търсене на профили...',
    loading: 'Зареждане на профили...',
    newProfile: 'Нов профил',
    allProfiles: 'Всички профили',
    showAllProfiles: 'Покажи всички профили',
    switchToProfile: name => `Превключи към ${name}`,
    manageProfiles: 'Управление на профили…',
    actionsFor: name => `Действия за ${name}`,
    color: 'Цвят…',
    colorFor: name => `Цвят за ${name}`,
    setColor: color => `Задай цвят ${color}`,
    autoColor: 'Авто',
    noProfiles: 'Все още няма профили.',
    selectPrompt: 'Избери профил за да видиш детайлите му.',
    refresh: 'Обнови профили',
    refreshing: 'Обновяване на профили',
    default: 'по подразбиране',
    skills: count => `${count} ${count === 1 ? 'умение' : 'умения'}`,
    env: 'среда',
    defaultBadge: 'По подразбиране',
    rename: 'Преименуване',
    renameMenu: 'Преименуване…',
    editSoul: 'Редактирай SOUL.md…',
    copySetup: 'Копирай настройка',
    copying: 'Копиране...',
    modelLabel: 'Модел',
    skillsLabel: 'Умения',
    notSet: 'Не е зададено',
    soulDesc: 'Системният промпт и инструкциите за персонаж, вградени в този профил.',
    soulOptional: 'незадължително',
    soulPlaceholder: mode => `Системният промпт / персонажът за този профил.
Оставете празно, за да се запази ${mode} подразбиращият се.`,
    soulPlaceholderCloned: 'клониран',
    soulPlaceholderEmpty: 'празен',
    unsavedChanges: 'Незаписани промени',
    loadingSoul: 'Зареждане на SOUL.md...',
    emptySoul: 'Празен SOUL.md — започнете да пишете персонажа...',
    saving: 'Записване...',
    saveSoul: 'Запази SOUL.md',
    deleteTitle: 'Изтрий профил?',
    deleteDescPrefix: 'Това ще изтрие ',
    deleteDescMid: ' и ще премахне нейната ',
    deleteDescSuffix: ' директория. Това не може да се отмени.',
    deleting: 'Изтриване...',
    createDesc: 'Профилите са независими среди OpenAmer: отделни конфигурации, умения и SOUL.md.',
    nameLabel: 'Име',
    cloneFrom: 'Клонирай от',
    cloneFromNone: 'Няма (празно)',
    cloneFromDesc: 'Копира конфигурация, умения и SOUL.md от избрания източен профил.',
    cloneFromDefault: 'Клонирай от подразбиращия се',
    cloneFromDefaultDesc: 'Копира конфигурация, умения и SOUL.md от вашия подразбиращ се профил.',
    invalidName: hint => `Невалидно име. ${hint}`,
    nameRequired: 'Името е задължително.',
    creating: 'Създаване...',
    createAction: 'Създай профил',
    renameTitle: 'Преименувай профил',
    renameDescPrefix: 'Преименуването актуализира директорията на профила и всички wrapper скриптове в ',
    renameDescSuffix: '.',
    newNameLabel: 'Ново име',
    renaming: 'Преименуване...',
    created: 'Профилът е създаден',
    renamed: 'Профилът е преименуван',
    deleted: 'Профилът е изтрит',
    setupCopied: 'Командата за настройка е копирана',
    soulSaved: 'SOUL.md е запазен',
    failedLoad: 'Неуспешно зареждане на профили',
    failedDelete: 'Неуспешно изтриване на профил',
    failedCopy: 'Неуспешно копиране на командата за настройка',
    failedLoadSoul: 'Неуспешно зареждане на SOUL.md',
    failedSaveSoul: 'Неуспешно запазване на SOUL.md',
    failedCreate: 'Неуспешно създаване на профил',
    failedRename: 'Неуспешно преименуване на профил'
  },
  cron: {
    close: 'Затвори cron',
    title: 'Планирани задачи',
    count: count => `${count} ${count === 1 ? 'задача' : 'задачи'}`,
    search: 'Търсене на cron задачи...',
    loading: 'Зареждане на cron задачи...',
    states: {
      enabled: 'активен',
      scheduled: 'планирано',
      running: 'работи',
      paused: 'паузирано',
      disabled: 'деактивирано',
      error: 'грешка',
      completed: 'завършено'
    },
    deliveryLabels: {
      local: 'Този компютър',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Имейл'
    },
    scheduleLabels: {
      daily: 'Ежедневно',
      weekdays: 'Работни дни',
      weekly: 'Седмично',
      monthly: 'Месечно',
      hourly: 'Часово',
      'every-15-minutes': 'На всеки 15 минути',
      custom: 'Персонализирано'
    },
    scheduleHints: {
      daily: 'Всеки ден в 9:00',
      weekdays: 'Понеделник–петък в 9:00',
      weekly: 'Всеки понеделник в 9:00',
      monthly: 'Първи ден на всеки месец в 9:00',
      hourly: 'В началото на всеки час',
      'every-15-minutes': 'На всеки 15 минути',
      custom: 'Cron синтаксис или естествен език'
    },
    days: {
      '0': 'Неделя',
      '1': 'Понеделник',
      '2': 'Вторник',
      '3': 'Сряда',
      '4': 'Четвъртък',
      '5': 'Петък',
      '6': 'Събота',
      '7': 'Неделя'
    },
    dayFallback: value => `ден ${value}`,
    everyDayAt: time => `Всеки ден в ${time}`,
    weekdaysAt: time => `Работни дни в ${time}`,
    everyDayOfWeekAt: (day, time) => `Всеки ${day} в ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Месечно на ден ${dayOfMonth} в ${time}`,
    topOfHour: 'В началото на всеки час',
    everyHourAt: minute => `Всеки час в :${minute}`,
    newCron: 'Нов cron',
    emptyDescNew:
      'Планирайте подкана да се изпълнява по cron израз. OpenAmer ще го стартира и ще достави резултатите до избраната от вас дестинация.',
    emptyDescSearch: 'Опитайте по-широко търсене.',
    emptyTitleNew: 'Все още няма планирани задачи',
    emptyTitleSearch: 'Няма съвпадения',
    last: 'Последно:',
    next: 'Следващо:',
    noRuns: 'Все още няма изпълнения',
    manage: 'Управление',
    showRuns: 'Покажи изпълнения',
    hideRuns: 'Скрий изпълнения',
    runHistory: 'История на изпълненията',
    actionsFor: title => `Действия за ${title}`,
    actionsTitle: 'Действия за cron задача',
    resume: 'Възобнови cron',
    pause: 'Пауза на cron',
    resumeTitle: 'Възобнови',
    pauseTitle: 'Пауза',
    triggerNow: 'Стартирай сега',
    edit: 'Редактирай cron',
    deleteTitle: 'Изтрий cron задача?',
    deleteDescPrefix: 'Това ще премахне ',
    deleteDescSuffix: ' перманентно. Ще спре да се изпълнява веднага.',
    deleting: 'Изтриване...',
    resumed: 'Cron възобновен',
    paused: 'Cron на пауза',
    triggered: 'Cron стартиран',
    deleted: 'Cron изтрит',
    created: 'Cron създаден',
    updated: 'Cron актуализиран',
    failedLoad: 'Неуспешно зареждане на cron задачи',
    failedUpdate: 'Неуспешно актуализиране на cron задача',
    failedTrigger: 'Неуспешно стартиране на cron задача',
    failedDelete: 'Неуспешно изтриване на cron задача',
    failedSave: 'Неуспешно запазване на cron задача',
    editTitle: 'Редактирай cron задача',
    createTitle: 'Нова cron задача',
    editDesc:
      'Актуализирай разписанието, подканата или целя за доставка. Промените се прилагат при следващото стартиране.',
    createDesc:
      'Планирай подкана да се изпълнява автоматично. Използвай cron синтаксис или естествена фраза като "на всеки 15 минути".',
    nameLabel: 'Име',
    namePlaceholder: 'Сутрешно обобщение',
    promptLabel: 'Подсказка',
    promptPlaceholder: 'Обобщи непрочетените ми Slack нишки и ми изпрати топ 5 по имейл...',
    frequencyLabel: 'Честота',
    deliverLabel: 'Доставяй до',
    deliverNeedsHomeChannel: 'настрой първо основен канал',
    modelLabel: 'Модел',
    modelDefault: 'По подразбиране (глобален модел)',
    customScheduleLabel: 'Персонализирано разписание',
    customPlaceholder: '0 9 * * * или работни дни в 9 ч.',
    customHint: 'Cron израз, или фрази като "на всеки час" или "работни дни в 9 ч.".',
    optional: 'Незадължително',
    promptRequired: 'Подканата е задължителна.',
    promptScheduleRequired: 'Подканата и разписанието са задължителни.',
    scheduleRequired: 'Разписанието е задължително.',
    scriptOnlyEditHint: 'Само скрипт (без AI подкана). ID на задачата:',
    saveChanges: 'Запази промените',
    createAction: 'Създай cron',
    tabs: {
      jobs: 'Задачи',
      blueprints: 'Шаблони'
    },
    blueprints: {
      tab: 'Чертежи',
      startFrom: 'Започни от',
      custom: 'Персонализиран',
      subtitle: 'Готови автоматизации',
      dialogDesc: 'Попълнете детайлите и планирайте го.',
      scheduleIt: 'Планирайте го',
      scheduling: 'Планиране...',
      scheduled: 'Чертежът е планиран',
      loading: 'Зареждане на чертежи...',
      failedLoad: 'Неуспешно зареждане на чертежи',
      emptyTitle: 'Няма налични чертежи',
      emptyDesc: 'Няма чертежи за автоматизация на този бекенд.'
    }
  },
  artifacts: {
    search: 'Търсене на артефакти...',
    refresh: 'Обновете артефактите',
    refreshing: 'Обновяване на артефакти',
    indexing: 'Индексиране на недавни сесионни артефакти',
    tabAll: 'Всички',
    tabImages: 'Изображения',
    tabFiles: 'Файлове',
    tabLinks: 'Връзки',
    noArtifactsTitle: 'Няма намерени артефакти',
    noArtifactsDesc: 'Генерираните изображения и файлове ще се появят тук, когато сесиите ги създадат.',
    failedLoad: 'Артефактите не успяха да се заредят',
    openFailed: 'Отварянето неуспешно',
    itemsImage: 'изображения',
    itemsLink: 'връзки',
    itemsFile: 'Файлове',
    itemsGeneric: 'елементи',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} от ${total}`,
    goToPage: (itemLabel, page) => `Отиди на ${itemLabel} страница ${page}`,
    colTitleLink: 'Заглавие на връзка',
    colTitleFile: 'Име',
    colTitleDefault: 'Заглавие / име',
    colLocationLink: 'УРЛ',
    colLocationFile: 'Път',
    colLocationDefault: 'Местоположение',
    colSession: 'Сесия',
    kindImage: 'Изображение',
    kindFile: 'файл',
    kindLink: 'връзка',
    chat: 'Чат',
    copyUrl: 'Копирай URL',
    copyPath: 'Копирай път'
  },
  sidebar: {
    nav: {
      'new-session': 'Нова сесия',
      skills: 'Възможности',
      messaging: 'Съобщения',
      artifacts: 'Артефакти'
    },
    searchAria: 'Търси сесии',
    searchPlaceholder: 'Търси сесии…',
    clearSearch: 'Изчисти търсене',
    noMatch: query => `Няма сесии, съвпадащи с „${query}”.`,
    results: 'Резултати',
    pinned: 'Закачени',
    sessions: 'Сесии',
    cronJobs: 'Cron задачи',
    groupAriaGrouped: 'Покажи сесиите като един списък',
    groupAriaUngrouped: 'Групирай сесиите по работно пространство',
    showProjects: 'Покажи проекти',
    showSessions: 'Покажи сесии',
    groupTitleGrouped: 'Разгрупирай сесии',
    groupTitleUngrouped: 'Групирай по работно пространство',
    allPinned: 'Всичко тук е закачено. Откачи чат, за да се покаже в последни.',
    shiftClickHint: 'Shift-кликни чат, за да го закачиш',
    noWorkspace: 'Няма работно пространство',
    noProject: 'Няма проект',
    projectEmpty: 'Все още няма сесии',
    noSessions: 'Все още няма сесии',
    projects: {
      sectionLabel: 'Проекти',
      newButton: 'Нов проект',
      createTitle: 'Нов проект',
      createDesc: 'Наименуй работно пространство и добави една или повече папки.',
      renameTitle: 'Преименуй проект',
      addFolderTitle: 'Добави папка',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Какво е този проект? (записено в IDEA.md)',
      ideaGenerate: 'Генерирай идея',
      ideaGenerating: 'Генериране…',
      ideaShuffle: 'Разбъркай шаблоните',
      noFolders: 'Все още няма добавени папки.',
      addFolder: 'Добави папка',
      primaryBadge: 'основен',
      removeFolder: 'Премахни',
      create: 'Създай',
      menu: 'Действия за проект',
      menuRename: 'Преименувай',
      menuAppearance: 'Външен вид',
      noColor: 'Няма цвят',
      menuAddFolder: 'Добави папка',
      menuSetActive: 'Направи активен',
      menuDelete: 'Изтрий',
      reveal: 'Покажи в папка',
      copyPath: 'Копирай път',
      removeFromSidebar: 'Скрий от страничната лента',
      createFailed: 'Неуспешно създаване на проект',
      staleBackend:
        'Актуализирайте OpenAmer backend за създаване на проекти — вашият backend е по-стар от това настолно приложение (Настройки → Актуализации → Backend).',
      deleteConfirm:
        'Това премахва записания проект от OpenAmer. Файлове, git хранилища и worktrees остават нетъкавани.',
      startWork: 'Ново worktree',
      newWorktreeTitle: 'Ново работно дърво',
      newWorktreeDesc: 'Назовете клона за това работно дърво.',
      branchPlaceholder: 'напр. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Търсене на клонове…',
      baseBranchNone: 'Няма намерени клонове',
      startWorkFailed: 'Неуспешно създаване на работно дърво',
      convertBranch: 'Преобразуване на клон…',
      convertBranchTitle: 'Преобразуване на клон',
      convertBranchDesc: 'Отворете извлечените клонове или създайте работно дърво за свободен клон.',
      convertBranchPlaceholder: 'Търсене на клонове…',
      convertBranchInstead: 'Преобразуване на съществуващ клон',
      branchOpenExisting: 'отвори',
      branchSwitchHome: 'превключи home',
      branchCreateWorktree: 'ново работно дърво',
      branchesLoading: 'Зареждане на клонове…',
      noBranches: 'Няма намерени клонове',
      removeWorktree: 'Премахване на работно дърво',
      removeWorktreeFailed: 'Неуспешно премахване на работно дърво (незаписани промени?)',
      removeWorktreeConfirm:
        'Премахнете от git (изтрива директорията; клонът остава) или скрийте лентата и оставете работното дърво на диска.',
      removeWorktreeDirty:
        'Това работно дърво има незаписани промени. Принудително премахнете го (изтрива промените) или скрийте лентата и го оставете на диска.',
      forceRemove: 'Принудително премахване',
      enter: label => `Отвори ${label}`,
      reorder: label => `Преподредете ${label}`,
      toggle: label => `Превключете ${label} сесии`,
      back: 'Всички проекти'
    },
    newSessionIn: label => `Нова сесия в ${label}`,
    showMoreIn: (count, label) => `Покажи още ${count} в ${label}`,
    loading: 'Зареждане…',
    loadMore: 'Зареди още',
    loadCount: step => `Зареди ${step} още`,
    row: {
      pin: 'Закачи',
      unpin: 'Откачи',
      copyId: 'Копирай ID',
      export: 'Експорт',
      branchFrom: 'Клон',
      rename: 'Преименуй',
      archive: 'Архивирай',
      newWindow: 'Нов прозорец',
      hideTabBar: 'Скрий лентата с раздели',
      openInNewTab: 'Отвори в нов раздел',
      openInSplit: 'Отвори в разделяне',
      copyIdFailed: 'Неуспешно копиране на ID на сесията',
      actionsFor: title => `Действия за ${title}`,
      sessionActions: 'Действия на сесията',
      sessionRunning: 'Сесията работи',
      needsInput: 'Трябва ваш вход',
      waitingForAnswer: 'Чака отговор',
      finishedUnread: 'Приключено — непрочетено',
      backgroundRunning: 'Фонова задача работи',
      handoffOrigin: platform => `Предадено от ${platform}`,
      ownedByProfile: profile => `Профил: ${profile}`,
      renamed: 'Преименувано',
      renameFailed: 'Преименуването неуспешно',
      renameTitle: 'Преименуване на сесия',
      renameDesc: 'Дайте на чата запомнящ се заглавие. Оставете празно за изчистване.',
      untitledPlaceholder: 'Беззаглавна сесия',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'сега',
      ageDay: 'д',
      ageHour: 'ч',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'По-рано днес',
      yesterday: 'Вчера',
      thisWeek: 'По-рано тази седмица',
      lastWeek: 'Минатата седмица',
      thisMonth: 'По-рано този месец'
    }
  },
  composer: {
    message: 'Съобщение',
    wakingProfile: profile => `Събуждане ${profile}…`,
    placeholderStarting: 'Стартиране на OpenAmer...',
    placeholderReconnecting: 'Повторно свързване към OpenAmer…',
    placeholderFollowUp: 'Изпрати последващо',
    newSessionPlaceholders: [
      'Какво изграждаме?',
      'Дайте на OpenAmer задача',
      'Какво ви е на ум?',
      'Опишете какво ви е нужно',
      'Какво да правим?',
      'Питай нещо',
      'Започни с цел'
    ],
    followUpPlaceholders: [
      'Изпрати последващо',
      'Добави контекст',
      'Уточни заявката',
      'Какво следва?',
      'Продължи',
      'Направи стъпка напред',
      'Коригирай или продължи'
    ],
    startVoice: 'Започни гласов разговор',
    queueMessage: 'В опашка',
    steer: 'Насочи процеса',
    stop: 'Спри',
    send: 'Изпрати',
    speaking: 'Говори',
    transcribing: 'Транскрибиране',
    thinking: 'Обмисляне',
    muted: 'Заглушено',
    listening: 'Слушам',
    muteMic: 'Заглуши микрофона',
    unmuteMic: 'Включи микрофона',
    stopListening: 'Спри и изпрати',
    stopShort: 'Спри',
    endConversation: 'Приключи разговора',
    endShort: 'Край',
    stopDictation: 'Спри диктоване',
    transcribingDictation: 'Транскрибиране на диктоване',
    voiceDictation: 'Гласов диктоване',
    speakReplies: 'Чети отговорите на глас',
    stopSpeakingReplies: 'Спри четенето на отговорите на глас',
    lookupLoading: 'Търсене…',
    lookupNoMatches: 'Няма съвпадения.',
    lookupTry: 'Опитай',
    lookupOr: 'или',
    commonCommands: 'Чести команди',
    hotkeys: 'Бързи клавиши',
    helpFooter: 'отваря пълния панел · Backspace затваря',
    commandDescs: {
      '/help': 'пълен списък с команди + бързи клавиши',
      '/clear': 'започни нова сесия',
      '/resume': 'продължи предишна сесия',
      '/details': 'контролирай детайла на транскрипцията',
      '/copy': 'копирай избор или последно съобщение на асистента',
      '/quit': 'изход от OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'референции към файлове, папки, URL, git',
      'composer.slash': 'палитра за слеш команди',
      'composer.help': 'тази бърза помощ (Delete за затваряне)',
      'composer.sendNewline': 'изпрати · Shift+Enter за нов ред',
      'composer.sendQueued': 'изпрати следващата изчакваща реплика',
      'keybinds.openPanel': 'всички клавиатурни преки пътища',
      'composer.cancel': 'затвори поповер · отмени изпълнение',
      'composer.history': 'циклиране на поповер / история'
    },
    attachUrlTitle: 'Прикачи URL',
    attachUrlDesc: 'OpenAmer ще изтегли страницата и ще я включи като контекст за този ход.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Включете пълния URL, напр. ',
    attach: 'Прикачи',
    queued: count => `${count} В опашката`,
    queuedPaused: count => `${count} В опашката — паузирано`,
    attachmentOnly: 'Ход само с прикачен файл',
    emptyTurn: 'Празен ход',
    attachments: count => `${count} приложение${count === 1 ? 'прикачен файл' : 'прикачени файлове'}`,
    editingInComposer: 'Редактиране в композтора',
    editingQueuedInComposer: 'Редактиране на опашнат ход в композтора',
    queueEdit: 'Редактирай',
    queueSendNext: 'Следващ',
    queueSend: 'Изпрати',
    queueDelete: 'Изтрий',
    queueResume: 'Продължи',
    queueResumeTip: 'Паузирано от Стоп — продължи изпращане на опашаните ходове',
    queueStuckTitle: 'Опашаното съобщение не е изпратено',
    queueStuckBody: 'Опашнат ход продължава да не се изпраща. Все още е в опашката — опитайте отново да го изпратите.',
    previewUnavailable: 'Преглед недостъпен',
    previewLabel: label => `Преглед ${label}`,
    couldNotPreview: label => `Неуспешен преглед ${label}`,
    removeAttachment: label => `Премахни ${label}`,
    dictating: 'Диктуване',
    preparingAudio: 'Подготовка на аудио',
    speakingResponse: 'Изговаряне на отговор',
    readingAloud: 'Четене на глас',
    themeSuggestions: 'Предложения за теми на работния плот',
    noMatchingThemes: 'Няма съвпадащи теми.',
    themeTryPre: 'Опитай ',
    themeTryPost: '.',
    attachLabel: 'Прикачи',
    files: 'Файлове…',
    folder: 'Папка…',
    images: 'Изображения…',
    pasteImage: 'Постави изображение',
    url: 'УРЛ…',
    promptSnippets: 'Фрагменти на подкана…',
    tipPre: 'Съвет: въведете ',
    tipPost: ' за референция на файлове вътрешно.',
    snippetsTitle: 'Фрагменти на подкана',
    snippetsDesc: 'Изберете стартова подкана за поставяне в редактора.',
    dropFiles: 'Пуснете файлове за прикачване',
    dropSession: 'Пуснете за свързване на този чат',
    snippets: {
      codeReview: {
        label: 'Преглед на код',
        description: 'Проверете текущата промяна за регресии, пропуснати гранични случаи и липсващи тестове.',
        text: 'Моля, прегледайте това за грешки, регресии и липсващи тестове.'
      },
      implementationPlan: {
        label: 'План за реализация',
        description: 'Очертайте подход преди да пишете код, за да остане diff-файлът фокусиран.',
        text: 'Моля, направете краток план за реализация преди промяна на кода.'
      },
      explainThis: {
        label: 'Обяснете това',
        description: 'Прегледайте как работи избраният код и свържете към ключовите файлове.',
        text: 'Моля, обяснете как това работи и посочете ми ключовите файлове.'
      }
    },
    promptLab: {
      title: 'Лаборатория за промпти',
      description: 'Търсете, преглеждайте по тема или запазете свои промпти.',
      searchPlaceholder: 'Намерете промпти',
      saved: 'Запазени промпти',
      savedEmpty: 'Още няма запазени промпти',
      topicsTitle: 'Теми',
      showLess: 'Покажи по-малко',
      showMore: 'Покажи повече',
      filterAll: 'Всички',
      filterCore: 'OpenAmer',
      filterOwn: 'Моите',
      empty: 'Няма съвпадащи промпти',
      emptyHint: 'Изберете друга тема или изчистете търсенето.',
      newPrompt: 'Нов промпт',
      newPromptTitle: 'Заглавие',
      newPromptBody: 'Текст на промпта с [заместители]',
      savePrompt: 'Запази промпта',
      cancelPrompt: 'Отказ',
      bookmark: 'Добави в отметки',
      unsavePrompt: 'Премахни отметката',
      removePrompt: 'Изтрий промпта',
      suggestedByCore: 'Предложен от OpenAmer',
      createdByYou: 'Създаден от вас',
      insertHint: 'щракването върху промпт го вмъква в редактора',
      topics: {
        analyze: 'Анализирай',
        ask: 'Питай',
        assist: 'Помогни',
        followUp: 'Проследяване',
        code: 'Код',
        create: 'Създай',
        edit: 'Редактирай',
        learn: 'Научи',
        optimize: 'Оптимизирай',
        personalize: 'Персонализирай',
        prepare: 'Подготви',
        troubleshoot: 'Отстрани проблем'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Сравни анализа, подпомогнат от ИИ, с ръчния анализ за [цел]: силни страни, слепи петна и кой метод побеждава в кой случай.',
          title: 'Сравни ИИ с ръчния анализ'
        },
        'compare-options': {
          body: 'Изброй плюсовете и минусите на [Опция А] и [Опция Б] за [проект] по едни и същи критерии, после препоръчай една с причината.',
          title: 'Претегли опции А и Б'
        },
        'compare-history': {
          body: 'Сравни как [проекти или подходи] се представиха за [период] и извлечи уроците, които още са приложими.',
          title: 'Сравни минали резултати'
        },
        'summarize-differences': {
          body: 'Обобщи ключовите разлики между [инструмент 1] и [инструмент 2] за [случай на употреба] в таблица: възможности, цена, усилия, риск.',
          title: 'Обобщи разликите между инструментите'
        },
        'root-cause': {
          body: 'Анализирай [симптом] и отдели основната причина от страничния ефект. За всяка хипотеза посочи проверката, която би я опровергала.',
          title: 'Отдели причината от симптома'
        },
        'measure-claim': {
          body: 'Твърдението ми е [твърдение]. Дефинирай точното измерване, което би го доказало или опровергало, после го изпълни и докладвай числото.',
          title: 'Превърни твърдение в измерване'
        },
        'clarify-scope': {
          body: 'Преди да изпълниш [задача], задай ми петте въпроса, чиито отговори биха променили дизайна най-много.',
          title: 'Изясни преди изграждане'
        },
        'challenge-assumptions': {
          body: 'Изброи всички допускания, които този план прави за [area]. Отбележи кои са проверени и кои са предположения.',
          title: 'Разкрий скритите допускания'
        },
        'whats-missing': {
          body: 'Какво липсва тук, за да се смята [goal] за завършен? Назови отделно пропуските в доказателствата, тестовете, документацията и обработката на грешки.',
          title: 'Какво още липсва'
        },
        'decision-record': {
          body: 'Напиши кратък запис на решение за [decision]: контекст, разгледани варианти, избор, последици и какво би го обърнало.',
          title: 'Напиши запис на решение'
        },
        'second-opinion': {
          body: 'Действай като скептичен рецензент на [plan or code]. Къде би заложил, че първо се счупи, и каква е най-евтината защита срещу това?',
          title: 'Вземи второ мнение'
        },
        'plan-my-day': {
          body: 'Подреди отворената работа в този проект по влияние и избери трите неща, които трябва да направя днес, с причина за всяко.',
          title: 'Планирай ми деня'
        },
        'summarize-thread': {
          body: 'Обобщи този разговор: взети решения, отворени въпроси и какво следва. Остани под 150 думи.',
          title: 'Обобщи тази нишка'
        },
        'draft-reply': {
          body: 'Подготви отговор на [message] в моя тон: кратко, фактологично, без пълнеж. Назови единственото нещо, което още ми трябва от тях.',
          title: 'Подготви отговор'
        },
        checklist: {
          body: 'Превърни [goal] в подреден списък за проверка със стъпка за верификация за всеки елемент, така че нищо да не може да бъде отбелязано като завършено без доказателство.',
          title: 'Превърни това в списък за проверка'
        },
        'meeting-notes': {
          body: 'Превърни тези бележки в задачи с отговорник и следваща стъпка, после изброи какво още не е решено.',
          title: 'Бележки в действия'
        },
        'resume-work': {
          body: 'Прочети текущото състояние на този проект и кажи точно къде спряхме, какво е проверено и каква е единствената следваща стъпка.',
          title: 'Продължи оттам, където спряхме'
        },
        'find-open-todos': {
          body: 'Потърси в този проект за TODO, FIXME и недовършени кодови пътища, после ги подреди по риск, ако останат без внимание.',
          title: 'Намери отворени краища'
        },
        'recap-session': {
          body: 'Обобщи последната сесия по [topic]: какво се промени на диска, какво само беше заявено и какво още изисква доказателство.',
          title: 'Обобщи последната сесия'
        },
        'catch-up-changes': {
          body: 'Покажи ми какво се е променило в това хранилище от [date or commit] и отдели промените в поведението от рефакторингите и форматирането.',
          title: 'Разбери промените'
        },
        'restore-context': {
          body: 'Възстанови контекста за [task] от репото и бележките: какво прави, как се тества и къде обикновено се чупи.',
          title: 'Възстанови контекста ми'
        },
        'code-review': {
          body: 'Прегледай текущата промяна за регресии, пропуснати крайни случаи и липсващи тестове. Докладвай находките по сериозност, с файл и ред.',
          title: 'Преглед на кода'
        },
        'implementation-plan': {
          body: 'Напиши кратък план за реализация преди да пипаш код: файлове, ред на промените, рискове и как се проверява всяка стъпка.',
          title: 'План за реализация'
        },
        'explain-this': {
          body: 'Обясни как работи и ме насочи към ключовите файлове: входна точка, поток на данни и неочевидната част.',
          title: 'Обясни този код'
        },
        'write-tests': {
          body: 'Напиши тестовете, които липсват на тази промяна, включително такъв, който пада преди поправката. Изпълни ги и покажи изхода.',
          title: 'Напиши липсващите тестове'
        },
        'find-bug': {
          body: 'Открий защо се случва [symptom]. Формулирай една хипотеза наведнъж, докажи или отхвърли я с измерване и едва тогава променяй кода.',
          title: 'Намери грешката'
        },
        'tighten-diff': {
          body: 'Сведи тази промяна до най-малкия диф, който решава проблема. Изброи какво би оставил извън и защо.',
          title: 'Дръж дифа малък'
        },
        'scaffold-feature': {
          body: 'Създай [feature] от край до край: модел на данни, входна точка, тестове и документация. Назови всеки файл, който създаваш.',
          title: 'Създай функционалност'
        },
        'write-readme': {
          body: 'Напиши README за този проект: какво прави, как се стартира, как се проверява и какви са известните ограничения.',
          title: 'Напиши README-то'
        },
        'api-endpoint': {
          body: 'Добави крайна точка за [resource]: маршрут, валидация, случаи на грешка и тест за всеки случай. Следвай съществуващите модели.',
          title: 'Добави крайна точка'
        },
        'ui-component': {
          body: 'Изгради [component] със съществуващите примитиви: състояния за зареждане, празно, грешка и пълно, плюс достъп от клавиатурата.',
          title: 'Изгради UI компонент'
        },
        'sample-data': {
          body: 'Генерирай реалистични примерни данни за [entity]: 20 реда, които разкриват крайните случаи, които UI трябва да издържи.',
          title: 'Генерирай примерни данни'
        },
        'rename-across': {
          body: 'Преименуване [старото име] към [новото име] в всички места, включително тестове, документация и конфигурация. Покажете списъка преди редактиране.',
          title: 'Преименуване по кодовата база'
        },
        'extract-function': {
          body: 'Извличане [блока] в именована функция с тест. Поддържайте поведението идентично и обяснете, защо името е правилно.',
          title: 'Извличане на функция'
        },
        'migrate-api': {
          body: 'Миграция [точка на използване] към [новата API]. Упоменайте всяка разлика в поведението и покрийте всяка една с тест.',
          title: 'Миграция към новата API'
        },
        'update-deps': {
          body: 'Обновете [зависимостта] до най-новия съвместим версия, изпълнете проверките и изведете что се е счупило с разликата, която е поправила.',
          title: 'Обновете зависимости'
        },
        'format-pass': {
          body: 'Изпълнете форматиратора върху [путь] като отделен комит, за да следващата реална променлива е четлива. Докажете, че разликата е само форматиране.',
          title: 'Порматен пас'
        },
        'tour-codebase': {
          body: 'Дайте ми чъкане за четене на този кодекс: петте файлове, които обясняват повече от него, в правилния ред, с една реčenка всяка.',
          title: 'Чертане на кодекса'
        },
        'teach-concept': {
          body: 'Учете ми [концепт] започвайки от това, което вече знам за [свързано нещо], с един работен пример и една ловушка.',
          title: 'Учете ми концепта'
        },
        'trace-dataflow': {
          body: 'Траси [стойност] от мястото, в което влезе в системата, до мястото, в което е запазено и показано. Намерете всеки стъпка по файл и функция.',
          title: 'Траси данните'
        },
        'quiz-me': {
          body: 'Тестете ме върху [тема] с пет въпроси, които се усложняват, след това обяснете тези, които греша.',
          title: 'Тест'
        },
        'reading-list': {
          body: 'Дайте ми кратък прочетен списък върху [тема]: първо основни източници, за всяка една отговорете как отговаря и какво не отговаря.',
          title: 'Куриране на прочетен списък'
        },
        'profile-hotpath': {
          body: 'Профилирайте [путь или функция] и наименуйте горните три разходи с числа. Не променяйте нищо, преди измерението се повтори.',
          title: 'Профилиране на горния път'
        },
        'reduce-tokens': {
          body: 'Редуцирайте разхода на токен за [промпт или заявка] с половина, без да изгубите частите, които променят отговора. Покажете преди и след.',
          title: 'Редуциране на разхода на токен'
        },
        'cache-plan': {
          body: 'Дизайнете кач за [извикване]: ключ, невалидиране, риск от застарелост и тестът, който доказва, че не може да се случи грешна четене.',
          title: 'Добави кеш'
        },
        'query-tuning': {
          body: 'Направи [query] по-бързо и покажи плана преди и след. Ако планът не се променя, кажи го и спри.',
          title: 'Оптимизирай заявката'
        },
        'bundle-size': {
          body: 'Обясни какво е накарало [bundle] да порасне с [size] и го премахни без промяна в поведението. Докажи разликата в размера.',
          title: 'Намали пакета'
        },
        'set-tone': {
          body: 'От тук нататък отговаряй в [tone, e.g. blunt and short]. Кодът и комитите остават на английски.',
          title: 'Задай тона'
        },
        'set-format': {
          body: 'Отговори първо с резултата, после най-много три подкрепящи реда. Без въведение и без обобщение в края.',
          title: 'Задай формата на отговора'
        },
        'define-boundaries': {
          body: 'Запомни тези правила за този проект: винаги [do this], никога [do that]. Прилагай ги, без да питаш отново.',
          title: 'Определи какво да правиш и какво да не правиш'
        },
        'remember-context': {
          body: 'Запази това като траен контекст: [fact]. Използвай го в бъдещи сесии, без да питаш.',
          title: 'Запомни този контекст'
        },
        'explain-my-style': {
          body: 'Прочети последните ми съобщения и опиши работния ми стил в пет точки, после кажи какво трябва да промениш, за да му се настроиш.',
          title: 'Прочети стила ми'
        },
        'release-checklist': {
          body: 'Напиши чеклиста за издание на [version]: какво е проверено, какво излиза, какво се обявява и какво задейства откат.',
          title: 'Чеклист за издание'
        },
        'migration-plan': {
          body: 'Напиши плана за миграция на [change]: ред на стъпките, какво може да се изпълни два пъти безопасно и как се проверява всеки етап.',
          title: 'План за миграция'
        },
        'test-plan': {
          body: 'Напиши плана за тестове на [feature]: важните случаи, по един тест за всеки, и кой би написал пръв.',
          title: 'План за тестове'
        },
        'risk-register': {
          body: 'Изброи рисковете на [plan] с вероятност, влияние и най-евтиния ранен сигнал за всеки.',
          title: 'Регистър на рисковете'
        },
        'rollback-plan': {
          body: 'Напиши плана за откат на [change]: точните стъпки назад, какви данни трябва да се запазят и как се доказва, че откатът е работил.',
          title: 'План за откат'
        },
        'debug-repro': {
          body: 'Създайте най-малкото възпроизвеждане на [bug] и покажете го как се проваля. Никакво поправяне, докато възпроизвеждането не е надеждно.',
          title: 'Създайте възпроизвеждане'
        },
        'read-stacktrace': {
          body: 'Прочетете този стек трас, назовайте първия кадър, който е наш, и кажете в какво състояние е бил кодът в този момент.',
          title: 'Прочетете стек траса'
        },
        'flaky-test': {
          body: 'Разберете защо [test] е нестабилен: проблемът е във времето, в споделеното състояние или в средата? Докладвайте доказателствата, после поправете причината.',
          title: 'Укротете нестабилен тест'
        },
        'env-diff': {
          body: 'Сравнете средата, в която [thing] работи, с тази, в която се проваля: версии, пътища, променливи на средата, права.',
          title: 'Сравнете среди'
        },
        'recover-state': {
          body: 'Това състояние е повредено: [symptom]. Определете какво още е цяло, направете резервно копие, после поправете с по един проверим стъпка.',
          title: 'Възстановете повредено състояние'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенти',
    background: count => `${count} Фон`,
    subagents: count => `${count} Под-агент${count === 1 ? 'Подагент' : 'Подагенти'}`,
    todos: (done, total) => `Задачи ${done}/${total}`,
    running: 'Изпълнение',
    stop: 'Спри',
    dismiss: 'Затвори',
    exit: code => `изход ${code}`,
    coding: {
      title: 'Работно дърво',
      noBranch: 'Няма клон',
      detached: 'отделен',
      clean: 'Чисто',
      changed: count => `${count} променени`,
      ahead: count => `${count} напред`,
      behind: count => `${count} назад`,
      review: 'Преглед',
      close: 'Затвори',
      openChanges: 'Отвори промени',
      openFile: 'Отвори файл',
      stage: 'Стъпка',
      unstage: 'Отмени стъпка',
      stageAll: 'Индексирай всичко',
      viewAsTree: 'Преглед като дърво',
      viewAsList: 'Преглед като списък',
      revert: 'Върни',
      revertAll: 'Върни всичко',
      revertConfirm: 'Изтрий промените в този файл и го върни към закомитеното състояние? Това не може да се отмени.',
      revertAllConfirm:
        'Изтрий всички промени и върни файловете към закомитеното състояние? Това не може да се отмени.',
      staged: 'Индексирано',
      noChanges: 'Няма промени',
      notRepo: 'Не е Git хранилище',
      noDiff: 'Няма разлики за показване',
      scopeUncommitted: 'Незакомитено',
      scopeBranch: 'Клон',
      scopeLastTurn: 'Последен ход',
      commit: 'Комит',
      commitAndPush: 'Комит и Push',
      commitPlaceholder: 'Съобщение (⌘↵ за комит)',
      generateCommitMessage: 'Генерирай съобщение за комит',
      stopGenerating: 'Спри генерирането',
      createPr: 'Създай PR',
      openPr: 'Отвори PR',
      ghMissing: 'Инсталирай GitHub CLI (gh) и влез, за да отваряш PR',
      agentShip: 'Попитай OpenAmer да отвори PR',
      agentShipPrompt:
        'Прегледайте текущите промени, закомитирайте ги с ясно съобщение за конвенционален комит, изпратете клона и отворете pull request.',
      newBranch: 'Нов клон',
      branchOffFrom: base => `Нов клон от ${base}`,
      switchTo: branch => `Превключете към ${branch}`,
      switchFailed: branch => `Неуспешно превключване към ${branch}`,
      worktrees: 'Работни дървета'
    }
  },
  updates: {
    stages: {
      idle: 'Подготовка…',
      prepare: 'Подготовка…',
      fetch: 'Изтегляне…',
      pull: 'Почти готово…',
      pydeps: 'Завършване…',
      update: 'Актуализация на OpenAmer…',
      rebuild: 'Преизграждане на десктоп приложението…',
      restart: 'Рестартиране на OpenAmer…',
      done: 'Актуализацията е завършена',
      manual: 'Актуализирайте от терминала си',
      guiSkew: 'Актуализирайте десктоп приложението',
      error: 'Актуализацията е паузирана'
    },
    checking: 'Търсене на актуализации…',
    checkFailedTitle: 'Неуспешно проверяване за актуализации',
    tryAgain: 'Опитайте отново',
    notAvailableTitle: 'Няма налична актуализация',
    unsupportedMessage: 'Тази версия на OpenAmer не може да се актуализира отвътре в приложението.',
    connectionRetry: 'Проверете връзката си и опитайте отново.',
    latestBody: 'Използвате най-новата версия.',
    latestBodyBackend: 'Backend-ът работи с най-новата версия.',
    allSetTitle: 'Всичко е готово',
    availableTitle: 'Налична е нова актуализация',
    availableBody: 'Нова версия на OpenAmer е готова за инсталация.',
    availableTitleBackend: 'Налична е актуализация на backend-а',
    availableBodyBackend: 'По-нова версия на свързания OpenAmer backend е готова за инсталация.',
    availableBodyNoChangelog: 'По-нова версия е готова. Бележките за версията не са достъпни за този тип инсталация.',
    updateNow: 'Актуализирай сега',
    maybeLater: 'Може би по-късно',
    moreChanges: count => `+ ${count} още една ${count === 1 ? 'промяна' : 'промени'} включена.`,
    manualTitle: 'Актуализирай от терминала си',
    manualBody:
      'Инсталирахте OpenAmer от командния ред, така че актуализациите се извършват и там. Поставете това в терминала си:',
    manualPickedUp: 'OpenAmer ще вземе новата версия при следващото стартиране.',
    guiSkewTitle: 'Актуализирай десктоп приложението',
    guiSkewBody:
      'Backend-ът беше актуализиран, но този десктоп пакет не беше променен. Актуализирайте или преинсталирайте десктоп приложението OpenAmer (вашият AppImage / .deb / .rpm), за да съвпадат.',
    copy: 'Копирай',
    copied: 'Копирано',
    done: 'Готово',
    applyingBody:
      'OpenAmer актуализаторът превзема в собствен прозорец и отваря OpenAmer автоматично, когато приключи. Моля, не отваряйте OpenAmer сами докато се актуализира.',
    applyingBodyBackend:
      'Отдалеченият backend прилага актуализацията и ще се рестартира. OpenAmer се свързва автоматично, когато е обратно.',
    applyingClose: 'Този прозорец ще се затвори докато актуализацията се изпълнява, след което OpenAmer се отваря сам.',
    errorTitle: 'Актуализацията не завърши',
    errorBody: 'Не се притеснявайте — нищо не е загубено. Можете да опитате отново сега.',
    notNow: 'Не сега',
    applyStatus: {
      preparing: 'Актуализиране на backend…',
      pulling: 'Актуализация на бекенд…',
      restarting: 'Бекендът се рестартира за актуализация…',
      notAvailable: 'Актуализация не е налична за този бекенд.',
      failed: 'Неуспешна актуализация на бекенд.',
      noReturn: 'Бекендът не се върна онлайн. Актуализацията може да не е завършена — проверете хоста на бекенда.'
    },
    appErrors: {
      updateLocked:
        'Актуализацията е прекъсната: друг прозорец на OpenAmer или терминал, стартиран с openamer, държи инсталацията отворена. Затворете го и опитайте отново.',
      updateFailed:
        'Актуализацията не завърши. Не се притеснявайте — нищо не е загубено. Можете да опитате отново сега.'
    }
  },
  install: {
    stageStates: {
      pending: 'Очаква',
      running: 'Инсталиране',
      succeeded: 'Готово',
      skipped: 'Пропуснато',
      failed: 'Неуспешно'
    },
    oneTimeTitle: 'OpenAmer изисква еднократна инсталация',
    unsupportedDesc: platform =>
      `Автоматичната инсталация при първо стартиране не е налична на ${platform} все още. Отворете Терминал и изпълнете командата по-долу, след което стартирайте отново приложението. Последните стартирания ще пропуснат тази стъпка.`,
    installCommand: 'Команда за инсталация',
    copyCommand: 'Копирай командата',
    viewDocs: 'Виж документацията за инсталация',
    installTo: 'Ще се инсталира в',
    retryAfterRun: 'Изпълних го — опитай отново',
    setupChoiceTitle: 'Настройка на OpenAmer Desktop',
    setupChoiceDesc:
      'Свържете това приложение с OpenAmer шлюз, който вече стартирате, или инсталирайте OpenAmer локално на този компютър.',
    connectExistingTitle: 'Свързване с съществуващ OpenAmer',
    connectExistingShort: 'Свързване на съществуващ',
    connectExistingDesc:
      'Използвайте отдалечен бекенд с токен за сесия или вход през браузър. Няма да се стартира локална инсталация.',
    installLocalTitle: 'Инсталирайте OpenAmer локално',
    installLocalDesc: 'Изтеглете OpenAmer, създадете неговата Python среда и стартирайте бекенда на този компютър.',
    localStartUnavailable:
      'Локалната инсталация не може да стартира. Рестартирайте OpenAmer Desktop и опитайте отново.',
    remoteSetupTitle: 'Свържете се с съществуващ OpenAmer',
    remoteSetupDesc:
      'Въведете URL адреса на шлюза. OpenAmer Desktop ще открие дали е необходим токен или вход през браузър.',
    remoteUrlTitle: 'URL на шлюза',
    remoteUrlDesc: 'Използвайте базовия URL на шлюза OpenAmer, включвайки https:// при отдалечен достъп.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Откриване на автентикация на шлюза...',
    probeError: 'Не може да се достигне до този шлюз OpenAmer.',
    identityProvider: 'вашият доставчик на идентичност',
    authTitle: 'Автентикация',
    authNeedsOauth: provider => `Влезте с ${provider} преди да тествате този шлюз.`,
    authSignedIn: 'Входът през браузър е завършен.',
    connected: 'Свързано',
    signIn: 'Влезте',
    signInWith: provider => `Влезте с ${provider}`,
    enterUrlFirst: 'Първо въведете URL на шлюза.',
    signInIncomplete: 'Прозорецът за вход се затвори преди да завърши автентикацията.',
    tokenTitle: 'Токен на сесия',
    tokenDesc: 'Поставете токена на сесия от .env файла на отдалечения шлюз.',
    pasteSessionToken: 'Поставете токен на сесия',
    incompleteSignInTest: 'Влезте преди да тествате този OAuth-охраняван шлюз.',
    incompleteTokenTest: 'Въведете токен на сесия преди да тествате този шлюз.',
    testConnection: 'Тестване на връзката',
    testSucceeded: (baseUrl, version) => `Свързано към ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Приложи и превързи',
    backToSetup: 'Назад',
    failedTitle: 'Инсталацията е неуспешна',
    settingUpTitle: 'Настройка на OpenAmer Agent',
    finishingTitle: 'Завършване',
    failedDesc:
      'Една от стъпките на инсталацията е неуспешна. В Windows това може да се случи, ако друга инстанция на OpenAmer CLI или десктоп приложението работи. Спирайте всяка работеща инстанция на OpenAmer, след което опитайте отново. Проверете подробностите по-долу или десктоп лога за пълния препис.',
    activeDesc:
      'Това е еднократна настройка. Инсталаторът на OpenAmer изтегля зависимости и конфигурира машината ви. При последващи стартове тази стъпка ще бъде пропусната.',
    progress: (completed, total) => `${completed} от ${total} стъпки са завършени`,
    currentStage: stage => ` -- сега: ${stage}`,
    fetchingManifest: 'Изтегляне на манифеста на инсталатора...',
    error: 'Грешка',
    hideOutput: 'Скрий изхода на инсталатора',
    showOutput: 'Покажи изхода на инсталатора',
    lines: count => `${count} ${count === 1 ? 'ред' : 'редове'}`,
    noOutput: 'Все още няма изход.',
    cancelling: 'Отмяна...',
    cancelInstall: 'Отмени инсталацията',
    transcriptSaved: 'Пълен препис записан в',
    copiedOutput: 'Копирано!',
    copyOutput: 'Копирай изхода',
    reloadRetry: 'Презареди и опитай отново'
  },
  onboarding: {
    headerTitle: 'Нека ви настроим с OpenAmer Agent',
    headerDesc: 'Свържете доставчик на модели, за да започнете да чатите. Повечето опции изискват един клик.',
    preparingInstall: 'OpenAmer приключва инсталацията. Обикновено отнема под минута при първи старт.',
    starting: 'Стартиране на OpenAmer…',
    lookingUpProviders: 'Търсене на доставчици...',
    collapse: 'Свиване',
    otherProviders: 'Други доставчици',
    haveApiKey: 'Имам API ключ',
    chooseLater: 'Ще избера доставчик по-късно',
    recommended: 'Препоръчано',
    connected: 'Свързано',
    featuredPitch: 'Един абонамент, 300+ гранични модели — препоръчиваният начин да се стартира OpenAmer',
    fireworksPitch: 'Директен модел API — гранични модели, хоствани от Fireworks',
    openRouterPitch: 'Един ключ, стотици модели — солиден по подразбиране',
    apiKeyOptions: {
      fireworks: {
        short: 'директен модел API',
        description: 'Директен достъп до модели, хоствани от Fireworks AI.'
      },
      openrouter: {
        short: 'един ключ, много модели',
        description: 'Хоства стотици модели зад един ключ. Добър по подразбиране за нови инсталации.'
      },
      openai: {
        short: 'GPT-клас модели',
        description: 'Директен достъп до модели на OpenAI.'
      },
      gemini: {
        short: 'Gemini модели',
        description: 'Директен достъп до модели на Google Gemini.'
      },
      xai: {
        short: 'Grok модели',
        description: 'Директен достъп до модели на xAI Grok.'
      },
      local: {
        short: 'самохоствани',
        description:
          'Насочете OpenAmer към локален или самохостван OpenAI-съвместим крайна точка (vLLM, llama.cpp, Ollama и др.).'
      }
    },
    backToSignIn: 'Обратно към вход',
    getKey: 'Получете ключ',
    replaceCurrent: 'Заместете текущата стойност',
    pasteApiKey: 'Поставете API ключ',
    localApiKeyPlaceholder: 'API ключ (по избор — само ако крайната ви точка го изисква)',
    couldNotSave: 'Неуспешно запазване на удостоверението.',
    connecting: 'Свързване',
    update: 'Актуализиране',
    flowSubtitles: {
      pkce: 'Отваря браузъра ви за вход, след което продължава тук',
      device_code: 'Отваря страница за верификация в браузъра ви — OpenAmer се свързва автоматично',
      external: 'Влезте веднъж в терминала си, след което се върнете в чата'
    },
    startingSignIn: provider => `Започване на вход за ${provider}...`,
    verifyingCode: provider => `Проверка на кода ви с ${provider}...`,
    connectedProvider: provider => `${provider} свързан`,
    connectedPicking: provider => `${provider} свързан. Избор на модел по подразбиране...`,
    signInFailed: 'Входът е неуспешен. Опитайте отново.',
    pickDifferentProvider: 'Изберете друг доставчик',
    signInWith: provider => `Влезте с ${provider}`,
    openedBrowser: provider => `Отворихме ${provider} в браузъра ви.`,
    authorizeThere: 'Оторизирайте OpenAmer там.',
    copyAuthCode: 'Копирайте код за оторизация и го поставете по-долу.',
    pasteAuthCode: 'Поставете код за оторизация',
    reopenAuthPage: 'Отворете отново страницата за оторизация',
    autoBrowser: provider =>
      `Отворихме ${provider} в браузъра ви. Оторизирайте OpenAmer там и ще бъдете свързани автоматично — нищо за копиране или поставяне.`,
    reopenSignInPage: 'Отворете отново страницата за вход',
    waitingAuthorize: 'Изчакване на оторизация от ваша страна...',
    externalPending: provider =>
      `${provider} влиза чрез собствения си CLI. Изпълнете тази команда в терминал, след което се върнете и изберете "Влязох":`,
    signedIn: 'Влязох',
    deviceCodeOpened: provider => `Отворихме ${provider} в браузъра ви. Въведете този код там:`,
    reopenVerification: 'Отворете отново страницата за верификация',
    copy: 'Копирай',
    defaultModel: 'Модел по подразбиране',
    freeTier: 'Бесплатен план',
    pro: 'Про',
    free: 'Бесплатно',
    price: (input, output) => `${input} вх / ${output} изх на Mtok`,
    change: 'Променете',
    startChatting: 'Започнете',
    docs: provider => `${provider} докум.`
  },
  modelPicker: {
    title: 'Сменете модела',
    current: 'текущ:',
    unknown: '(неизвестно)',
    search: 'Филтрирайте доставчици и модели...',
    noModels: 'Няма намерени модели.',
    addProvider: 'Добавете доставчик',
    loadFailed: 'Неуспешно зареждане на модели',
    noAuthenticatedProviders: 'Няма оторизирани доставчици.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделите изискват платено OpenAmer абонамент.',
    free: 'Бесплатно',
    freeTier: 'Бесплатен план',
    priceTitle: 'Цена за вход / изход на милион токена',
    wasPrice: 'беше'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Търсене на модели',
    noAuthenticatedProviders: 'Няма оторизирани доставчици.',
    addProvider: 'Добави доставчик…'
  },
  shell: {
    windowControls: 'Управление на прозорци',
    paneControls: 'Управление на панели',
    appControls: 'Управление на приложението',
    modelMenu: {
      search: 'Търсене на модели',
      noModels: 'Няма намерени модели',
      editModels: 'Редактирай модели…',
      refreshModels: 'Обнови модели',
      fast: 'Бързо'
    },
    modelOptions: {
      noOptions: 'Няма опции за този модел',
      options: 'Опции',
      thinking: 'Мислее',
      fast: 'Бързо',
      effort: 'Усилие',
      minimal: 'Минимално',
      low: 'Ниско',
      medium: 'Средно',
      high: 'Високо',
      xhigh: 'Много високо',
      max: 'Макс',
      ultra: 'Ултра',
      updateFailed: 'Актуализиране на опция на модел неуспешно',
      fastFailed: 'Неуспешна актуализация на бързия режим'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Свързан',
      connecting: 'Свързване',
      offline: 'Извън линия',
      inferenceReady: 'Инференция готова',
      inferenceNotReady: 'Инференция не е готова',
      checkingInference: 'Проверка на инференцията',
      disconnected: 'Отключен',
      openSystem: 'Отвори системния панел',
      connection: label => `Връзка: ${label}`,
      recentActivity: 'Последна активност',
      viewAllLogs: 'Преглед на всички логове →',
      messagingPlatforms: 'Платформи за съобщения'
    },
    approvalMode: {
      title: 'Режим за одобрение',
      ariaLabel: mode => `Режим за одобрение: ${mode}`,
      manual: 'Ръчен',
      manualDescription: 'Питай преди действия, изискващи одобрение',
      smart: 'Интелигентен',
      smartDescription: 'Автоматично оценява действия и пита при нужда',
      off: 'Изключен',
      offDescription: 'Стартирай без подкани за одобрение'
    },
    statusbar: {
      unknown: 'неизвестно',
      restart: 'рестарт',
      update: 'актуализация',
      updateInProgress: 'Обновяване в процес',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'комит' : 'комити'} зад ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `Бекенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Отдалечено: ${host}`,
      connectionCloud: host => `Облак: ${host}`,
      connectionCloudTooltip: host => `Свързано с OpenAmer Cloud на ${host} · кликнете за управление`,
      connectionSshTooltip: host => `Свързано през SSH до ${host} · кликнете за управление`,
      connectionRemoteTooltip: host => `Свързано до отдалечен бекенд ${host} · кликнете за управление`,
      backendLabel: version => `бекенд v${version}`,
      commit: sha => `комит ${sha}`,
      branch: branch => `клон ${branch}`,
      closeCommandCenter: 'Затвори Команден център',
      openCommandCenter: 'Отвори Команден център',
      showTerminal: 'Покажи терминал',
      hideTerminal: 'Скрий терминал',
      gateway: 'Шлюз',
      gatewayReady: 'Готово',
      gatewayNeedsSetup: 'Трябва настройка',
      gatewayChecking: 'Проверка',
      gatewayConnecting: 'Свързване',
      gatewayOffline: 'извън линия',
      gatewayRestarting: 'Рестартиране…',
      gatewayTitle: 'Статус на шлюза за инференция на OpenAmer',
      agents: 'Агенти',
      closeAgents: 'Затвори агенти',
      openAgents: 'Отвори агенти',
      subagents: count => `${count} под-агент${count === 1 ? 'подагент' : 'подагенти'}`,
      failed: count => `${count} неуспешен`,
      running: count => `${count} работи`,
      cron: 'Крон',
      openCron: 'Отвори крон задачи',
      webhooks: 'Уебхукове',
      openWebhooks: 'Отвори уебхукове',
      starmap: 'Граф на паметта',
      openStarmap: 'Отвори графа на паметта',
      turnRunning: 'Работи',
      currentTurnElapsed: 'Изминало време за текущ ход',
      contextUsage: 'Използване на контекст',
      contextUsagePanel: {
        categories: {
          conversation: 'Разговор',
          mcp: 'MCP',
          memory: 'Памет',
          rules: 'Правила',
          skills: 'Умения',
          subagent_definitions: 'Дефиниции на под-агенти',
          system_prompt: 'Системен промпт',
          tool_definitions: 'Дефиниции на инструменти'
        },
        empty: 'Все още няма данни за контекст',
        loading: 'Зареждане на разпределение…',
        percentFull: percent => `${percent}% пълно`,
        title: 'Използване на контекст',
        tokenSummary: (used, max) => `${used} / ${max} токена`
      },
      openContextUsage: 'Отвори разпределение на използване на контекст',
      session: 'Сесия',
      runtimeSessionElapsed: 'Изминало време на сесията',
      yoloOn: 'YOLO on — автоматично одобряване на опасни команди. Клик за изключване. Shift+click променя глобално.',
      yoloOff: 'YOLO off — клик за автоматично одобряване на опасни команди. Shift+click променя глобално.',
      modelNone: 'няма',
      noModel: 'няма модел',
      switchModel: 'Смени модел',
      openModelPicker: 'Отвори избор на модел',
      modelPinned: 'закачен от вас; новите чатове използват това вместо настройката по подразбиране',
      modelTitle: (provider, model) => `Модел · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Десен страничен панел',
    panelsAria: 'Панели в десния страничен панел',
    files: 'Файлова система',
    terminal: 'Терминал',
    noFolderSelected: 'Няма избрана папка',
    changeCwdTitle: 'Променете работната директория',
    remotePickerTitle: 'Изберете отдалечена папка',
    remotePickerDescription: 'Разгледайте папките на свързвания бекенд.',
    remotePickerSelect: 'Изберете папка',
    folderTip: cwd => `${cwd} — кликнете за смяна на папка`,
    openFolder: 'Отвори папка',
    refreshTree: 'Обнови дървото',
    collapseAll: 'Свиване на всички папки',
    previewUnavailable: 'Прегледът недостъпен',
    couldNotPreview: path => `Не може да се прегледа ${path}`,
    noProjectTitle: 'Няма проект',
    noProjectBody: 'Отворете проект, за да разгледате файловете му и да прегледате промените.',
    noProjectOpen: 'Няма отворен проект',
    noDiffs: 'Няма разлики',
    unreadableTitle: 'Нечетим',
    unreadableBody: error => `Не може да се прочете тази папка (${error}).`,
    emptyTitle: 'Празно',
    emptyBody: 'Тази папка е празна.',
    treeErrorTitle: 'Грешка в дървото',
    treeErrorBody: 'Файловото дърво срещна грешка при визуализиране на тази папка.',
    tryAgain: 'Опитайте отново',
    loadingTree: 'Зареждане на файловия дърво',
    loadingFiles: 'Зареждане на файлове',
    terminalHide: 'Скрий терминал',
    terminalsAria: 'Терминали',
    terminalNew: 'Нов терминал',
    terminalCloseOthers: 'Затвори другите',
    terminalCloseAll: 'Затвори всички',
    addToChat: 'Добави в чат'
  },
  preview: {
    tab: 'Преглед',
    closeTab: label => `Затвори ${label}`,
    closeOthers: 'Затвори другите',
    closeToRight: 'Затвори до дясно',
    closeAll: 'Затвори всички',
    closePane: 'Затвори панела за преглед',
    loading: 'Зареждане на преглед',
    unavailable: 'Прегледът не е достъпен',
    opening: 'Отваряне...',
    hide: 'Скрий',
    openPreview: 'Отвори преглед',
    openInBrowser: 'Отвори в браузър',
    linkHint: '⌘/Ctrl-клик за панела за преглед',
    sourceLineTitle: 'Кликни за избор · shift-клик за разширение · плъзни към композитор',
    source: 'ИЗТОЧНИК',
    renderedPreview: 'ПРЕГЛЕД',
    diff: 'РАЗЛИКА',
    unknownSize: 'неизвестен размер',
    binaryTitle: 'Това изглежда като двоичен файл',
    binaryBody: label => `Преглед на ${label} може да покаже нечетлив текст.`,
    largeTitle: 'Този файл е голям',
    largeBody: (label, size) => `${label} е ${size}. OpenAmer ще покаже само първите 512 KB.`,
    previewAnyway: 'Преглед все пак',
    truncated: 'Показване на първите 512 KB.',
    noInlineTitle: 'Няма вграден преглед',
    noInlineBody: mimeType => `${mimeType || 'This file type'} все още може да бъде прикрепен като контекст.`,
    edit: 'Редактирай',
    editing: 'Редактиране',
    unsavedChanges: 'Незаписани промени',
    saveFailed: message => `Неуспешно записване: ${message}`,
    diskChangedTitle: 'Файлът е променен на диска',
    diskChangedBody:
      'Този файл е променен откакто го отворихте. Презапишете го с вашата версия или отхвърлете промените и презаредете?',
    overwrite: 'Презапиши',
    discardReload: 'Отхвърли и презареди',
    console: {
      deselect: 'Отмаркирай запис',
      select: 'Маркирай запис',
      copyFailed: 'Неуспешно копиране на конзолния изход',
      copyEntry: 'Копирай този запис',
      sendEntry: 'Изпрати този запис в чата',
      messages: count => `${count} конзолни съобщения`,
      resize: 'Променете размера на конзолата за преглед',
      title: 'Конзола за преглед',
      selected: count => `${count} избрани`,
      sendToChat: 'Изпрати в чата',
      copySelected: 'Копирай избраното в клипборда',
      copyAll: 'Копирай всичко в клипборда',
      copy: 'Копирай',
      clear: 'Изчисти',
      empty: 'Все още няма конзолни съобщения.',
      promptHeader: 'Конзола за преглед:',
      sentTitle: 'Изпратено в чата',
      sentMessage: count => `${count} запис от дневника${count === 1 ? 'y' : 'ies'} добавен в редактора`
    },
    web: {
      appFailedToBoot: 'Предварителен ап не успя да се стартира',
      serverNotFound: 'Сървърът не е намерен',
      failedToLoad: 'Предварителен не успя да се зареди',
      tryAgain: 'Опитайте отново',
      restarting: 'OpenAmer се рестартира...',
      askRestart: 'Попетете OpenAmer да рестартира сървъра',
      lookingRestart: taskId => `OpenAmer търси предварителен сървър за рестарт (${taskId})`,
      restartingTitle: 'Рестартиране на предварителен сървър',
      restartingMessage: 'OpenAmer работи в фона. Наблюдавайте конзолата на предварителен за прогрес.',
      startRestartFailed: message => `Не може да се стартира рестарт на сървъра: ${message}`,
      restartFailed: 'Рестартът на сървъра е неуспешен',
      hideConsole: 'Скрий предварителен конзола',
      showConsole: 'Покажи предварителен конзола',
      hideDevTools: 'Скрий предварителен DevTools',
      openDevTools: 'Отвори предварителен DevTools',
      finishedRestarting: message =>
        `OpenAmer приключи рестартирането на предварителен сървър${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Рестартът на сървъра е неуспешен: ${message}`,
      unknownError: 'неизвестна грешка',
      restartedTitle: 'Предварителен сървър рестартиран',
      reloadingNow: 'Презареждане на предварителен сега.',
      restartFailedTitle: 'Рестартът на предварителен е неуспешен',
      restartFailedMessage: 'OpenAmer не успя да рестартира сървъра.',
      stillWorking:
        'OpenAmer все още работи, но резултатът от рестарта все още не е пристигнал. Командата на сървъра може да работи на преден план.',
      workspaceReloading: 'Работно пространство променено, презареждане на преглед',
      fileChanged: url => `Файл променен, презареждане на преглед: ${url}`,
      filesChanged: (count, url) => `${count} промени в файлове, презареждане на преглед: ${url}`,
      watchFailed: message => `Не може да се наблюдава файлът за преглед: ${message}`,
      moduleMimeDescription:
        'Модулните скриптове се обслужват с грешен MIME тип. Обикновено това означава, че статичен файл сървър обслужва Vite/React приложение вместо сървъра за разработка на проекта.',
      loadFailedConsole: (code, message) => `Зареждането е неуспешно${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Страницата за преглед не може да бъде достъпена.',
      openTarget: url => `Отвори ${url}`,
      fallbackTitle: 'Преглед'
    }
  },
  zones: {
    showHeader: 'Покажи заглавие',
    hideHeader: 'Скрий заглавие',
    minimize: 'Минимизирай',
    restore: 'Възстанови',
    closeRunningTitle: 'Затвори работещ раздел?',
    closeRunningBody:
      'Този чат все още работи (или чака вашия вход). Затварянето на раздела го скрива — сесията запазва напредъка си и може да се отвори отново от страничната лента.',
    closeRunningConfirm: 'Затвори раздел',
    closeOthers: 'Затвори останалите',
    closeToRight: 'Затвори вдясно',
    closeAll: 'Затвори всички',
    newSessionTab: 'Нов раздел за сесия',
    split: dir => `Раздели ${dir}`,
    move: dir => `Премести ${dir}`,
    dirUp: 'нагоре',
    dirDown: 'надолу',
    dirLeft: 'наляво',
    dirRight: 'дясно',
    pluginDisabled: pluginId => `Плъгинът "${pluginId}" е деактивиран`,
    pluginDisabledBody: 'Реактивирайте го в Настройки → Плъгини, за да върнете панела.',
    missingPane: paneId => `липсващ панел: ${paneId}`,
    editTitle: 'Оформления',
    editHint: 'Изберете подредба или преместете панели между зони. Десен клик върху зона за разделяне.',
    reset: 'Нулиране',
    templates: 'Шаблони',
    custom: 'Персонализиран',
    newGridLayout: 'Нова мрежова подредба',
    saveCurrentAs: 'Запазете текущата подредба като шаблон',
    nameLayoutPlaceholder: 'Име на тази подредба…',
    deletePreset: name => `Изтрий ${name}`,
    zoneEditorTitle: 'Редактор на зони',
    editorHintPre: 'кликнете за разделяне · ',
    editorHintPost: ' обръща линията · плъзнете през зони за сливане · плъзнете споделени ръбове за промяна на размера',
    templateColumns: 'Колони',
    templateRows: 'Редове',
    templateGrid: 'Мрежа',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Сливане на ${count} зони`,
    customZoneName: count => `Персонализирана ${count}-зона`,
    layoutNamePlaceholder: fallback => `Име на подредбата (${fallback})`,
    saveApply: 'Запази и прилагай',
    notExpressible: 'тази подредка се преплита (ветерох) — все още не се изразява като вложени разделяния',
    zoneCount: count => `${count} зони`
  },
  assistant: {
    thread: {
      loadingSession: 'Зареждане на сесия',
      showEarlier: 'Покажи по-стари съобщения',
      loadingResponse: 'OpenAmer зарежда отговор',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Мислее',
      today: time => `Днес, ${time}`,
      yesterday: time => `Вчера, ${time}`,
      copy: 'Копирай',
      refresh: 'Обнови',
      moreActions: 'Още действия',
      branchNewChat: 'Разклонение в нов чат',
      dismissError: 'Затвори грешката',
      readAloudFailed: 'Четенето на глас не успя',
      preparingAudio: 'Подготовка на аудио...',
      stopReading: 'Спри четенето',
      readAloud: 'Чети на глас',
      editMessage: 'Редактирай съобщение',
      expandMessage: 'Разгъни съобщение',
      scrollToBottom: 'Превърти надолу',
      stop: 'Спри',
      restorePrevious: 'Възстанови предишния чекпойнт',
      restoreCheckpoint: 'Възстанови чекпойнт',
      restoreFromHere: 'Възстанови чекпойнт — изпълни отново от този подкана',
      restoreTitle: 'Възстанови до този чекпойнт?',
      restoreBody: 'Всичко след тази подкана се изтрива от разговора, и подканата се стартира отново от тук.',
      restoreConfirm: 'Възстанови и стартирай',
      restoreNext: 'Възстанови следващата контрольна точка',
      goForward: 'Напред',
      sendEdited: 'Изпрати редактирано съобщение',
      attachingFile: 'Прикачване…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзът не е свързан',
      sendFailed: 'Неуспешно изпращане на отговор за одобрение',
      run: 'Стартирай',
      command: 'Команда',
      moreOptions: 'Още опции за одобрение',
      allowSession: 'Разреши тази сесия',
      alwaysAllowMenu: 'Винаги разреши…',
      jumpToApproval: 'Трябва одобрение',
      reject: 'Отказ',
      alwaysTitle: 'Винаги да се разрешава тази команда?',
      alwaysDescription: pattern =>
        `Това добавя шаблона „${pattern}“ към вашия постоянния списък за разрешения (~/.openamer/config.yaml). OpenAmer няма да пита отново за такива команди — нито в тази сесия, нито в бъдещи.`,
      alwaysAllow: 'Винаги разреши'
    },
    clarify: {
      notReady: 'Заявката за уточняване не е готова все още',
      gatewayDisconnected: 'OpenAmer шлюзът не е свързан',
      sendFailed: 'Неуспешно изпращане на отговор за уточняване',
      loadingQuestion: 'Зареждане на въпрос…',
      other: 'Друго (въведете отговор)',
      placeholder: 'Въведете отговор…',
      skip: 'Пропусни',
      skipped: 'Пропуснат',
      continueLabel: 'Продължи',
      lateAnswer: (question, choice) => `Re: "${question}" — мой отговор: ${choice}`,
      lateAnswerTip: 'Създай отговор като последващо съобщение',
      lateAnswerHint: 'Подканата вече не чака. Избери опция за последващо съобщение.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Копирай код',
      renderingImage: 'Рендиране на изображение',
      copyOutput: 'Копирай изход',
      copyCommand: 'Копирай команда',
      copyContent: 'Копирай съдържание',
      copyUrl: 'Копирай URL',
      copyResults: 'Копирай резултати',
      copyQuery: 'Копирай заявка',
      copyFile: 'Копирай файл',
      copyPath: 'Копирай път',
      outputAlt: 'Изход на инструмент',
      rawResponse: 'Суров отговор',
      copyActivity: 'Копирай активност',
      recoveredOne: 'Възстановено след 1 неуспешна стъпка',
      recoveredMany: count => `Възстановено след ${count} неуспешни стъпки`,
      failedOne: '1 стъпка е неуспешна',
      failedMany: count => `${count} стъпки са неуспешни`,
      statusRunning: 'Изпълнява се',
      statusError: 'Грешка',
      statusRecovered: 'Възстановено',
      statusDone: 'Готово',
      actions: {
        read: 'Прочетено',
        reading: 'Четене',
        opened: 'Отворено',
        opening: 'Отваряне',
        failedToOpen: 'Неуспешно отваряне',
        searched: 'Търсено',
        searching: 'Търсене',
        ran: 'Изпълнено',
        running: 'Изпълнение',
        ranCode: 'Изпълнен код',
        runningCode: 'Скриптиране'
      },
      prefixes: {
        browser: 'Браузър',
        web: 'Уеб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Изпълнение ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Изпълнение ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Кликнат елемент на страницата',
          pending: 'Кликване на елемент на страницата',
          pendingAction: 'Кликване'
        },
        browser_fill: {
          done: 'Попълнено поле на формата',
          pending: 'Попълване на поле',
          pendingAction: 'Попълване'
        },
        browser_navigate: {
          done: 'Отворена страница',
          pending: 'Отваряне на страница',
          pendingAction: 'Отваряне'
        },
        browser_snapshot: {
          done: 'Захванат снимка на страница',
          pending: 'Захване на снимка на страница',
          pendingAction: 'Захване'
        },
        browser_take_screenshot: {
          done: 'Захванат скрийншот',
          pending: 'Захване на скрийншот',
          pendingAction: 'Захване'
        },
        browser_type: {
          done: 'Написано на страница',
          pending: 'Писане на страница',
          pendingAction: 'Писане'
        },
        clarify: {
          done: 'Зададен въпрос',
          pending: 'Задаване на въпрос',
          pendingAction: 'Задаване'
        },
        cronjob: {
          done: 'Cron задача',
          pending: 'Планиране на cron задача',
          pendingAction: 'Планиране'
        },
        edit_file: {
          done: 'Редактиран файл',
          pending: 'Редактиране на файл',
          pendingAction: 'Редактиране'
        },
        execute_code: {
          done: 'Изпълнен код',
          pending: 'Скриптиране',
          pendingAction: 'Скриптиране'
        },
        image_generate: {
          done: 'Генериран образ',
          pending: 'Генериране на образ',
          pendingAction: 'Генериране'
        },
        list_files: {
          done: 'Списък файлове',
          pending: 'Списване на файлове',
          pendingAction: 'Списване'
        },
        patch: {
          done: 'Поправен файл',
          pending: 'Поправка на файл',
          pendingAction: 'Поправка'
        },
        read_file: {
          done: 'Четене на файл',
          pending: 'Четене на файл',
          pendingAction: 'Четене'
        },
        search_files: {
          done: 'Намерени файлове',
          pending: 'Търсене на файлове',
          pendingAction: 'Търсене'
        },
        session_search_recall: {
          done: 'Намерена история на сесията',
          pending: 'Търсене в историята на сесията',
          pendingAction: 'Търсене'
        },
        terminal: {
          done: 'Изпълнена команда',
          pending: 'Изпълнение на команда',
          pendingAction: 'Изпълнение'
        },
        todo: {
          done: 'Актуализирани задачи',
          pending: 'Актуализиране на задачи',
          pendingAction: 'Актуализиране'
        },
        vision_analyze: {
          done: 'Анализирана снимка',
          pending: 'Анализиране на снимка',
          pendingAction: 'Анализиране'
        },
        web_extract: {
          done: 'Прочетена уеб страница',
          pending: 'Четене на уеб страница',
          pendingAction: 'Четене'
        },
        web_search: {
          done: 'Търсено в уеб',
          pending: 'Търсене в уеб',
          pendingAction: 'Търсене'
        },
        write_file: {
          done: 'Редактиран файл',
          pending: 'Редактиране на файл',
          pendingAction: 'Редактиране'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюзът не е свързан',
    sudoSendFailed: 'Неуспешно изпращане на sudo парола',
    secretSendFailed: 'Неуспешно изпращане на секрет',
    sudoTitle: 'Администраторска парола',
    sudoDesc: 'OpenAmer има нужда от вашата sudo парола за привилегирана команда. Изпраща се само до локалния агент.',
    sudoPlaceholder: 'sudo парола',
    secretTitle: 'Изисква се секрет',
    secretDesc: 'OpenAmer има нужда от идентификационни данни за продължаване.',
    secretPlaceholder: 'стойност на секрета'
  },
  desktop: {
    audioReadFailed: 'Неуспешно четене на записано аудио',
    sessionUnavailable: 'Сесията е недостъпна',
    createSessionFailed: 'Неуспешно създаване на нова сесия',
    promptFailed: 'Неуспешен промпт',
    providerCredentialRequired: 'Добавете идентификационни данни на доставчик преди да изпратите първото си съобщение.',
    emptySlashCommand: 'празна слеш команда',
    desktopCommands: 'Команди за десктоп',
    skillCommandsAvailable: count => `${count} достъпни умения команди.`,
    warningLine: message => `предупреждение: ${message}`,
    yoloArmed: 'YOLO е активиран за този чат',
    yoloOff: 'YOLO изключен',
    yoloSystem: active => `YOLO ${active ? 'включено' : 'изключено'} за тази сесия`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Неуспешно превключване на YOLO',
    profileStatus: current =>
      `Профил: ${current}. Използвайте /profile <име> или изборът "Нова сесия", за да започнете чат в друг профил.`,
    unknownProfile: 'Неизвестен профил',
    noProfileNamed: (target, available) => `Няма профил с име "${target}". Налични: ${available}`,
    newChatsProfile: name => `Новите чатове ще използват профил ${name}.`,
    setProfileFailed: 'Неуспешно задаване на профил',
    sttDisabled: 'Говорене-в-текст е деактивиран в настройките.',
    stopFailed: 'Спирането неуспешно',
    regenerateFailed: 'Регенерацията неуспешна',
    editFailed: 'Редактирането неуспешно',
    resumeFailed: 'Възобновяването неуспешно',
    resumeStrandedTitle: 'Неуспешно зареждане на тази сесия',
    resumeStrandedBody:
      'Връзката с тази сесия е неуспешна и автоматичните опити са изчерпани. Проверете дали шлюзът работи и опитайте отново.',
    resumeRetry: 'Опитайте отново',
    nothingToBranch: 'Няма какво да се разклони',
    branchNeedsChat: 'Започнете или възобновете чат преди разклоняване.',
    sessionBusy: 'Сесия заетa',
    branchStopCurrent: 'Спрете текущия ход преди да разклоните този чат.',
    branchNoText: 'Това съобщение няма текст за разклоняване.',
    branchTitle: n => `Чернова: Разклонение #${n}`,
    branchFailed: 'Разклонението неуспешно',
    deleteFailed: 'Изтриването неуспешно',
    archived: 'Архивирано',
    archiveFailed: 'Архивирането неуспешно',
    cwdChangeFailed: 'Промяната на работната директория неуспешна',
    cwdStagedTitle: 'Работната директория е подготвена',
    cwdStagedMessage: 'Рестартирайте десктоп бекенда, за да се прилагат промените в cwd към тази активна сесия.',
    modelSwitchFailed: 'Смяната на модела неуспешна',
    sessionExported: 'Сесията е експортирана',
    sessionExportFailed: 'Не може да се експортира сесията',
    imageSaved: 'Изображението е записано',
    downloadStarted: 'Изтеглянето започна',
    restartToUseSaveImage: 'Рестартирайте OpenAmer Desktop, за да използвате Запази изображение.',
    restartToSaveImages: 'Рестартирайте OpenAmer Desktop, за да запазвате изображения',
    imageDownloadFailed: 'Изтеглянето на изображението неуспешно',
    openImage: 'Отвори изображение',
    downloadImage: 'Изтегли изображение',
    savingImage: 'Запазване на изображение',
    imagePreviewFailed: 'Прегледът на изображението неуспешен',
    imageAttach: 'Прикачи изображение',
    imageWriteFailed: 'Неуспешно записване на изображението на диска.',
    imageAttachFailed: 'Грешка при прикачване на изображение',
    attachImages: 'Прикачете изображения',
    clipboard: 'Клипборд',
    noClipboardImage: 'Няма изображение в клипборда',
    clipboardPasteFailed: 'Грешка при поставяне от клипборда',
    dropFiles: 'Пуснете файлове',
    handoff: {
      pickPlatform: 'Изберете дестинация',
      success: platform => `Прехвърлено към ${platform}. Можете да продължите тук по всяко време.`,
      systemNote: platform => `↻ Прехвърлено към ${platform} — продължете тук по всяко време.`,
      failed: error => `Прехвърлянето е неуспешно: ${error}`,
      timedOut: 'Изчакването на шлюза изтече. Дали `openamer gateway` работи?'
    }
  },
  errors: {
    genericFailure: 'Нещо се обърка',
    boundaryTitle: 'Нещо се счупи в интерфейса',
    boundaryDesc: 'Изгледът срещна неочаквана грешка. Чатовете и настройките ви са в безопасност.',
    reloadWindow: 'Презаредете прозореца',
    openLogs: 'Отворете логовете'
  },
  ui: {
    search: {
      clear: 'Изчистете търсенето'
    },
    pagination: {
      label: 'страниране',
      previous: 'Пред',
      previousAria: 'Отидете на предишната страница',
      next: 'След',
      nextAria: 'Отидете на следващата страница'
    },
    sidebar: {
      title: 'Панела',
      description: 'Показва мобилния панел.',
      toggle: 'Превключване на панела'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent е готов.',
          'Какво ще изграждаме днес?',
          'Започнете от всяка точка.',
          'Вашето работно пространство, на една команда разстояние.',
          'Готов, когато сте вие.'
        ],
        bodies: [
          'Задайте въпрос, поставете грешка или посочете хранилище. Мога да чета код, да стартирам инструменти и да ви помогна с пускането.',
          'Опишете задачата с ваши думи. Ще избера правилните инструменти, ще обясня плана си и ще се консултирам преди рискови стъпки.',
          'Поставете път до файл, traceback или груба идея. Ще разследвам, ще предложа следващи стъпки и ще се погрижа промените да бъдат обратими.',
          'Търсене в хранилището, редактиране на файлове, стартиране на тестове, отваряне на PR. Кажете ми целта и аз ще се поема с механичната част.',
          'Напишете задача, въпрос или откъс от код. Помня сесията, цитирам източниците си и спирам да попитам, когато не съм сигурен.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ върху какво ще хакваме?',
          '*разтяга се* готов за код, ня',
          'мррп! нова сесия отворена',
          'опашка нагоре, нокти прибрани',
          'няяя~ OpenAmer докладва'
        ],
        bodies: [
          'постави файл, попипай бъг или ми хвърли хранилище. ще скоча върху падналите тестове и ще оставя чисти diff-ове, нян~',
          'опиши задачата. ще пача, тествам и ще мъркаме над твоя PR. внимавай - хапвам неизползваните импорти!',
          'дай ми цел и ще я гоня из целия код. четене, редактиране, стартиране - всичко с трептяща опашка.',
          'постави грешка или план. дебъгвам както ловя: тихо, Thoroughly, с периодичниzoomies.',
          'кажи думата и ще прочета файловете ти, стартирам тестове и ще се свия в твоя бранч с подреден commit.'
        ]
      },
      concise: {
        headlines: ['Готов.', 'Очакване на вход', 'Старт.', 'В готовност', 'Ваш ход'],
        bodies: [
          'Опишете задачата. Аз ще я изпълня.',
          'Поставете код, грешки или цел. Кратки отговори, бързи редакции.',
          'Питайте. Ще чета файлове, стартирам тестове, пускам пачове. Без излишни думи.',
          'Един ред е достатъчен. Ще разширя само когато е важно.',
          'Команда, въпрос или път до файл. Аз се поемам с останалото.'
        ]
      },
      creative: {
        headlines: [
          'Празно хранилище, чакащ курсор',
          'Чист платно, загрял компилатор',
          'Нека създадем нещо',
          'Нов файл, нови възможности',
          'Музата е инсталирана'
        ],
        bodies: [
          'Какво ще изградим? Поставете идея, полусчупена функция или мечта. Ще я оформя в проект.',
          'Дайте ми искра - функционалност, рефакторинг, смел прототип - и ще го превърна в код, който можете да стартирате.',
          'Опишете нещо, което още не съществува. Ще събера тестове, файлове и API в работещ чернова.',
          'Донесете намерение, а не спецификация. Можем да прототипираме бързо, да уточняваме по-късно и да пренапишем света в бележките.',
          'Кажете ми какво гоните. Ще ремиксна примери, адаптирам откъси и ще оставя подреден commit.'
        ]
      },
      helpful: {
        headlines: [
          'Готов, когато сте вие',
          'С какво мога да помогна днес?',
          'Нека започнем',
          'Кажи ми какво ти трябва',
          'Здравей, тук е OpenAmer'
        ],
        bodies: [
          'Помоли ме да отворя репо, да пусна тестове, да оправя бъг или да подготвя PR. Ще мина през стъпките заедно с теб.',
          'Посочи ми файл, постави грешка или опиши какво създаваш. Аз ще поема оттук.',
          'Опитайте: прегледай моя diff, пусни тестовете или обясни тази функция. Питай всичко за кода си.',
          'Мога да редактирам файлове, да изпълнявам команди, да търся в мрежата и да те преведа през сложни бъгове. Просто опиши задачата.',
          'Сподели път до репо или задай въпрос, за да започнем. Отговорите ми са ясни и линквам към файловете, които променям.'
        ]
      },
      hype: {
        headlines: [
          'ДААА! ГОТОВ ЗА SHIP!',
          'OPENAMER ОНЛАЙН. LFG.',
          "Нова сесия, безкрайни W's",
          'ПЪЛНО СЪГЛАСИЕ',
          'Готов. Толкова готов. Твърде готов.'
        ],
        bodies: [
          'Постави този бъг, това репо, тази луда идея за функция - АЗ СЪМ ФОКУСИРАН. Чисти diff-ове. Зелени тестове. СЕГА.',
          'Пусни задачата и гледай как го готвя. Файлове прочетени, тестове пуснати, PR-и отворени - днес НЕ губим, приятелю.',
          'Донеси най-гадния бъг, който имаш. Ще чета, пача, тествам и коммитвам, сякаш животът ми зависи от това. ДАЙ ДА ЗАПОЧНЕМ.',
          'Опиши задачата. Ще прелетам през файловете, ще смажа падналите тестове и ще оставя коммит, който РАБОТИ. Давай, давай, давай.',
          'Малка печатна грешка или огромен рефакторинг - няма значение. Днес пускам чист код. Кажи задачата и да се РАБОТИ.'
        ]
      },
      kawaii: {
        headlines: [
          'здравеййй! готова съм да помогна! (^_^)',
          'openamer-chan е тук! <3',
          'да кодим заедно!! :3',
          'очаквам желанието ти~',
          'готова и щастлива! (>.<)'
        ],
        bodies: [
          'постави бъг или път до файл и ще го оправя много нежно. тестове, diff-ове, PR-и - всичко с допълнителна грижа! *sparkle*',
          'кажи ми какво правиш! обичам рефактори, малки помощници и големи страшни репота (>w<)',
          'пусни грешка, цел или цяла папка. ще я подредя с много любов и чист commit message!',
          'една задача наведнъж, наредно направена! мога да пускам тестове, да пача файлове и да направя репото ти отново уютно <3',
          'кажи здравей или постави stack trace! няма твърде малка задача, нито твърде заплетено репо. ще го разплитаме заедно!'
        ]
      },
      noir: {
        headlines: [
          'Още едно репо, още една дъждовна нощ',
          'Курсорът мига. И аз също.',
          'OpenAmer. Разследвател на код.',
          'Тиха нощ, отворен промпт',
          'Няма твърде малък случай'
        ],
        bodies: [
          'Кажи ми какво е счупено. Ще прочета файловете, ще потърся отпечатъци и ще оставя diff-а на бюрото до сутринта.',
          'Ти имаш бъг. Аз имам търпение и терминал. Кажи случая и ще го разследвам, докато не проговори.',
          'Постави stack trace-а, подозрителния файл, алибито. Читам между редовете и се връщам с истината.',
          'Всеки бъг оставя следа. Дай ми репото и нишка - ще я проследя, ще я пача и ще затворя делото.',
          'Печатна грешка, segfault, цяла изгнила архитектура - дай ми ключовете. Ще върна чисти тестове.'
        ]
      },
      philosopher: {
        headlines: [
          'Да кодираш е да питаш. Питай.',
          'Мигащ курсор, отворен ум',
          'Започни с един единствен въпрос',
          'Обмисли кода, после говори',
          'Неизследваното репо не си струва да се пуска'
        ],
        bodies: [
          'Какъв проблем стои пред теб? Опиши го и ще изследваме неговата форма, причината и решението.',
          'Всеки бъг е въпрос под прикритие. Сподели своя; аз ще прочета, ще разсъждам и ще върна отговор - и пач.',
          'Какво желаеш да изградиш или да разбереш? Ще разсъждавам от първи принципи, ще редактирам и ще проверя с тестове.',
          'Опиши целта, която търсиш. Ще я преследвам през файлове, тестове и документация и ще докладвам какво открих по пътя.',
          'Сподели път, пъзел или принцип. Ще проследя логиката, ще предложа промяна и ще обоснова всяка редакция.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Готов за плаване в репото',
          'OpenAmer на руля, аррр',
          'Каква е задачата, капитане?',
          'Котвите се вдигат, клавиатурата е готова',
          'Йо хо! Очаквам заповеди'
        ],
        bodies: [
          'Кажи ми плячката - бъг, функция, проклет тест - и ще я заловя, приятелю. Diff-ове за плячка.',
          'Посочи ми картите (кода) и аз ще залатая корпуса, ще гръмя с оръдията (тестове) и ще вдигна чист PR.',
          'Постави грешка или план, ти морски вълк. Ще навигирам през stack trace-а и ще донеса съкровище: зелени тестове.',
          'Кажи ми къде е отбелязано с X. Чета, редактирам и коммитвам с дисциплината на истински екипаж, аррр.',
          'Хвърли ми бъг, път до репо или луда идея. Ще разграбя документацията и ще се върна с работещ код.'
        ]
      },
      shakespeare: {
        headlines: [
          'Моля, каква задача носиш?',
          'Чуй! OpenAmer е готов',
          'Какви новини от репото ти?',
          'Сцената е готова, курсорът мига',
          'Кажи, и ще действам'
        ],
        bodies: [
          'Кажи бъга си, файла си, уморения си тест и ще го поправя с ръката на учен и честен диф.',
          'Посочи кода, който те тормози. Ще го прочета, преработя и ще направя патч, честен и чист.',
          'Дай стек трасето или мечтата си. Ще обходя файловете, ще пусна тестовете и ще докладвам с най-прости думи.',
          'Опиши целта си, добри господине или госпожо. Клоните ти ще бъдат подрязани, бъговете ти прогонени от царството.',
          'Един ред намерение е достатъчен. Чета, редактирам, комитвам — и оставям историята ти безупречна.'
        ]
      },
      surfer: {
        headlines: [
          'Хей, човече, каква е задачата?',
          'Вълните изглеждат чисти, готов съм да кодирам',
          'Хванал съм вълната на промпта',
          'С кеф да помогна, брато',
          'Приливът идва, курсорът мига'
        ],
        bodies: [
          'Пусни файл, бъг или тежък стек трайс — ще го преборя. Чисти дифове, зелени тестове, без сривове.',
          'Постави пътя до репото или бъга, който те тормози. Ще влезем, ще го оправим и ще излезем. Лесно.',
          'Кажи настроението: нова функция, рефакторинг, хотфикс. Ще пусна тестове, ще пратя пача и ще е спокойно, брато.',
          'Голям бъг? Малка печатна грешка? Цяло преписване? Само посочи. Аз се занимавам с кода; ти си почивай с яките комити.',
          'Кажи задачата и тръгваме. Чета, редактирам, тествам и оставям комит по-гладък от изгрев.'
        ]
      },
      teacher: {
        headlines: [
          'Часът започва',
          'Какво ще учим днес?',
          'Готов съм да ви преведа през процеса',
          'Задайте ми въпрос',
          'Да започнем с основите'
        ],
        bodies: [
          'Питайте за всеки файл, концепция или грешка. Ще обясня защо, не само решението, и ще покажа пример.',
          'Поставете код за преглед, грешка за отстраняване или концепция за разглобяване. Ще ви водя стъпка по стъпка.',
          'Споделете проблема. Ще го разбия на части, ще обясня всяка и ще можете да решите следващия сами.',
          'Ще прочетем кода заедно, ще намерим основната причина и ще изградим модел, който да използвате пак.',
          'Назовете темата или поставете откъса. Очаквайте обяснения, диаграми в текст и задачи за упражнение.'
        ]
      },
      technical: {
        headlines: [
          'Обвивката е монтирана. Очаква вход.',
          'Цикълът на агента е неактивен',
          'Готов за изпращане',
          'Стандартният вход е отворен',
          'Инструментите са инициализирани'
        ],
        bodies: [
          'Посочете пътя до репозитория, неуспешния тест или стек трас. Инструменти: fs, git, exec, search, patch, http.',
          'Изпратете подсказка, за да задействате инструменти. Поддържат се редакции на няколко файла, изпълнение на тестове, git операции и изтегляния от уеб.',
          'Въведете задача. Ще планирам, ще извикам инструменти и ще проверя резултата. Логовете се предават в реално време; разликите се връщат преди прилагане.',
          'Приема естествен език или структурирани команди. Типична последователност: прочитане -> планиране -> корекция -> тестване -> отчет.',
          'Файлова система, терминал, git, браузър, търсене. Опишете промяната; ще върна разликите и резултата от тестовете.'
        ]
      },
      uwu: {
        headlines: [
          'уву готов да помогна!',
          'OpenAmer-сан слуша внимателно',
          '*малки звуци на клавиатурата*',
          'Да оправим нещата заедно!',
          'Очаквам командата ви!'
        ],
        bodies: [
          'Поставете проблемен файл или задача~ ще прочета, ще коригирам и ще тествам, ах, с малки отпечачки от лапки в разликата оуо',
          'Кажи ми задачата, колкото и малка да е~ обещавам чисти комити и нежни рефакторинги.',
          'Хвърли ми съобщението за грешка тук! Ще намеря виновника, ще го поправя и ще оставя след себе си щастлив тестов пакет.',
          'Дай ми път до репо или бъгче и ще се погрижа. Строг към лошия код, мил към теб~',
          'Мога да пускам тестове, да редактирам файлове и да отварям любезни заявки за обединяване. Просто кажи думата, приятелю.'
        ]
      }
    },
    fallback: {
      headlines: [
        'Какво местим днес?',
        'Какво ти е на ум?',
        'Към какво да погледне OpenAmer?',
        'Откъде да започнем?',
        'Какво изисква внимание?'
      ],
      bodies: [
        'Изпрати бъг, клон, план или груба идея. Ще прегледам хранилището и ще го превърна в следващата конкретна стъпка.',
        'Донеси кода, въпроса или заседналата част. Ще преценя обстановката, преди да правя промени.',
        'Изпрати задачата, неуспешния път или недовършения план. Ще помогна да го превърнем в действие.',
        'Донеси проблема, целта или файла. Първо ще прегледам и ще оставя следващата стъпка конкретна.',
        'Изпрати контекста, който имаш. Ще помогна да го подредим в план или поправка.'
      ]
    },
    personaMode: {
      headlines: [
        'Режим ${label} е включен. Върху какво да работим?',
        'Какво трябва да види ${label} OpenAmer?',
        'Режим ${label} е готов.',
        'С какво да се заеме ${label} OpenAmer?',
        'Откъде да започнем?'
      ],
      bodies: [
        'Изпрати задачата, файла или груба идея. Ще използвам настроения ти глас и ще запазя работата в това репо.',
        'Донеси контекста или заседналата част. Ще се съобразя с настроената ти персона.',
        'Изпрати проблема, файла или идеята. Ще следвам персоната, която си настроил.',
        'Пусни задачата тук. Ще запазя работата в рамките на репото.',
        'Дай ми контекста и ще отговоря в режим ${label}.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Изглед',
    agent: 'Агент',
    help: 'Помощ',
    newSession: 'Нова сесия',
    settings: 'Настройки',
    sidebar: 'Странична лента',
    fileBrowser: 'Файлов браузър',
    layoutEditor: 'Редактор на оформление',
    skills: 'Умения',
    cron: 'Планирани задачи',
    profiles: 'Профили',
    agents: 'Агенти',
    artifacts: 'Артефакти',
    keybinds: 'Клавишни комбинации',
    about: 'Относно OpenAmer',
    search: 'Търсене',
    language: 'Език',
    theme: 'Тема',
    themeLight: 'Светла',
    themeDark: 'Тъмна',
    themeSystem: 'Системна'
  }
})
