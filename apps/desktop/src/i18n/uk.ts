import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/uk'

// uk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const uk = defineLocale({
  common: {
    apply: 'Застосувати',
    back: 'Назад',
    save: 'Зберегти',
    saving: 'Збереження…',
    cancel: 'Скасувати',
    change: 'Змінити',
    choose: 'Вибрати',
    clear: 'Очистити',
    close: 'Закрити',
    collapse: 'Згорнути',
    confirm: 'Підтвердити',
    connect: 'Підключити',
    connecting: 'Підключення',
    continue: 'Продовжити',
    copied: 'Скопійовано',
    copy: 'Копіювати',
    copyFailed: 'Не вдалося скопіювати',
    delete: 'Видалити',
    docs: 'Документація',
    done: 'Готово',
    error: 'Помилка',
    expand: 'Розгорнути',
    failed: 'Невдало',
    formatJson: 'Форматувати JSON',
    free: 'Безкоштовно',
    loading: 'Завантаження…',
    notSet: 'Не задано',
    refresh: 'Оновити',
    remove: 'Вилучити',
    replace: 'Замінити',
    retry: 'Спробувати знову',
    run: 'Запустити',
    send: 'Надіслати',
    set: 'Задати',
    skip: 'Пропустити',
    update: 'Оновити',
    tryHint: term => `Спробуйте «${term}»`,
    on: 'Увімк.',
    off: 'Вимк.'
  },
  fileMenu: {
    revealFinder: 'Показати у Finder',
    revealExplorer: 'Показати у Провіднику',
    revealFileManager: 'Відкрити теку, що містить',
    revealInSidebar: 'Показати у дереві файлів',
    copyPath: 'Копіювати шлях',
    copyRelativePath: 'Копіювати відносний шлях',
    rename: 'Перейменувати…',
    delete: 'Видалити',
    renameTitle: 'Перейменувати',
    renameLabel: 'Нова назва',
    deleteTitle: name => `Видалити ${name}?`,
    deleteBody: 'Буде переміщено до Кошика — звідти можна відновити.',
    pathCopied: 'Шлях скопійовано'
  },
  boot: {
    ready: 'OpenAmer Desktop готовий',
    desktopBootFailedWithMessage: message => `Не вдалося запустити стільницю: ${message}`,
    steps: {
      connectingGateway: 'З’єднання зі шлюзом стільниці',
      loadingSettings: 'Завантаження налаштувань OpenAmer',
      loadingSessions: 'Завантаження нещодавніх сесій',
      startingDesktopConnection: 'Запуск з’єднання стільниці',
      startingOpenAmerDesktop: 'Запуск OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Фоновий процес OpenAmer завершився.',
      backgroundExitedDuringStartup: 'Фоновий процес OpenAmer завершився під час запуску.',
      backendStopped: 'Бекенд зупинено',
      desktopBootFailed: 'Не вдалося запустити стільницю',
      gatewayConnectionLost: 'З’єднання зі шлюзом втрачено',
      gatewaySignInRequired: 'Потрібен вхід до шлюзу',
      ipcBridgeUnavailable: 'IPC-міст стільниці недоступний.'
    },
    failure: {
      title: 'OpenAmer не вдалося запустити',
      description:
        'Фоновий шлюз не запустився. Спробуйте один із кроків відновлення нижче. Нічого тут не видаляє ваші чати чи налаштування.',
      remoteTitle: 'Потрібен вхід на віддалений шлюз',
      remoteDescription:
        'Ваша сесія віддаленого шлюзу спливла. Увійдіть знову, щоб перепідключитися. Нічого тут не видаляє ваші чати чи налаштування.',
      retry: 'Спробувати знову',
      repairInstall: 'Відновити встановлення',
      useLocalGateway: 'Використати локальний шлюз',
      gatewaySettings: 'Налаштування шлюзу',
      back: 'Назад',
      openLogs: 'Відкрити журнали',
      repairHint: 'Відновлення повторно запускає інсталятор і може тривати кілька хвилин на новій машині.',
      remoteSignInHint: signInLabel =>
        `Виходить із збереженої сесії віддаленого браузера, потім відкриває ${signInLabel}. Використовуйте «Використати локальний шлюз», щоб повернутися до вбудованого бекенду.`,
      signOutAndSignIn: 'Вийти та увійти',
      remoteFailureHint: 'Перевірте URL та вхід у налаштуваннях шлюзу або перейдіть на локальний шлюз.',
      hideRecentLogs: 'Приховати нещодавні журнали',
      showRecentLogs: 'Показати нещодавні журнали',
      signedInTitle: 'Вхід виконано',
      signedInMessage: 'Перепідключення до віддаленого шлюзу…',
      signInIncompleteTitle: 'Вхід не завершено',
      signInIncompleteMessage: 'Вікно входу закрилося до завершення автентифікації.',
      signInFailed: 'Помилка входу',
      signInToRemoteGateway: 'Увійти на віддалений шлюз',
      signInWithProvider: provider => `Увійти через ${provider}`,
      identityProvider: 'ваш провайдер ідентифікації'
    }
  },
  notifications: {
    region: 'Сповіщення',
    hide: 'Приховати',
    show: 'Показати',
    more: count => `${count} ще ${count === 1 ? 'сповіщення' : 'сповіщення'}`,
    clearAll: 'Очистити все',
    dismiss: 'Відхилити сповіщення',
    details: 'Деталі',
    copyDetail: 'Копіювати подробиці',
    copyDetailFailed: 'Не вдалося скопіювати подробиці сповіщення',
    backendOutOfDateTitle: 'Бекенд застарів',
    backendOutOfDateMessage:
      'Ваш бекенд OpenAmer старіший за цю збірку стільниці та може працювати некоректно. Оновіть, щоб узгодити.',
    installMethodUnsupportedTitle: 'Непідтримуваний спосіб встановлення',
    updateOpenAmer: 'Оновити OpenAmer',
    updateReadyTitle: 'Оновлення готове',
    updateReadyMessage: count => `${count} нова ${count === 1 ? 'зміна' : 'зміни'} доступна.`,
    seeWhatsNew: 'Що нового',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT потребує ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs відхилив API-ключ (401).',
      gatewayAuthFailed: 'Помилка автентифікації шлюзу — перевірте ваш API_SERVER_KEY.',
      methodNotAllowed:
        'Бекенд стільниці відхилив цей запит (405 Method Not Allowed). Спробуйте перезапустити OpenAmer Desktop.',
      microphonePermission: 'Дозвіл на мікрофон відхилено.',
      openaiRejectedApiKey: 'OpenAI відхилив API-ключ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI відхилив API-ключ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS потребує VOICE_TOOLS_OPENAI_KEY або OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Налаштуйте розпізнавання мовлення, щоб використовувати голосовий режим.',
      couldNotStartSession: 'Не вдалося запустити голосову сесію',
      microphoneAccessDenied: 'Доступ до мікрофона відхилено.',
      microphoneConstraintsUnsupported: 'Обмеження мікрофона не підтримуються цим пристроєм.',
      microphoneFailed: 'Збій мікрофона',
      microphoneInUse: 'Мікрофон уже використовується іншою програмою.',
      microphonePermissionDenied: 'Дозвіл на мікрофон відхилено.',
      microphoneStartFailed: 'Не вдалося почати запис із мікрофона.',
      microphoneUnsupported: 'Це середовище не підтримує запис із мікрофона.',
      noMicrophone: 'Мікрофон не знайдено.',
      noSpeechDetected: 'Мовлення не виявлено',
      playbackFailed: 'Збій відтворення голосу',
      recordingFailed: 'Збій запису голосу',
      transcriptionFailed: 'Збій транскрипції голосу',
      transcriptionUnavailable: 'Транскрипція голосу ще недоступна.',
      tryRecordingAgain: 'Спробуйте записати знову.',
      unavailable: 'Голос недоступний'
    },
    native: {
      approvalTitle: 'Потрібне схвалення',
      approveAction: 'Схвалити',
      rejectAction: 'Відхилити',
      inputTitle: 'Потрібне введення',
      inputBody: 'OpenAmer чекає на вашу відповідь.',
      turnDoneTitle: 'OpenAmer завершив',
      turnDoneBody: 'Відповідь готова.',
      turnErrorTitle: 'Хід завершився помилкою',
      backgroundDoneTitle: 'Фонове завдання завершено',
      backgroundFailedTitle: 'Фонове завдання завершилося помилкою',
      creditsTitle: 'Кредити'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Увімкнено програмний рендеринг — виявлено віддалений дисплей (${reason}). Прискорення GPU вимкнено, щоб уникнути мерехтіння.`
  },
  billingBlock: {
    titleOpenamer: 'Кредити OpenAmer вичерпано',
    titleProvider: provider => `Кредити вичерпано — ${provider}`,
    fallbackMessage: 'На вашому рахунку закінчилися кредити. Додайте кредити, щоб продовжити.',
    openBilling: 'Відкрити білінг',
    addCredits: 'Додати кредити',
    dismiss: 'Відхилити'
  },
  titlebar: {
    hideSidebar: 'Приховати бічну панель',
    showSidebar: 'Показати бічну панель',
    search: 'Пошук',
    searchTitle: 'Пошук сесій, подань і дій',
    swapSidebarSides: 'Перемістити бічну панель',
    swapSidebarSidesTitle: 'Поміняти сторонами сесії та оглядач файлів',
    hideRightSidebar: 'Приховати праву бічну панель',
    showRightSidebar: 'Показати праву бічну панель',
    muteHaptics: 'Вимкнути тактильний відгук',
    unmuteHaptics: 'Увімкнути тактильний відгук',
    openSettings: 'Відкрити налаштування',
    openStarmap: 'Відкрити граф пам’яті',
    openKeybinds: 'Комбінації клавіш',
    layoutEditor: 'Редактор розкладки',
    layoutEditorTitle: 'Редактор розкладки — Cmd/Ctrl+клік скидає розкладку',
    minimize: 'Згорнути',
    maximize: 'Розгорнути',
    closeWindow: 'Закрити'
  },
  keybinds: {
    title: 'Клавіатурні скорочення',
    subtitle: open => `Натисніть скорочення, щоб перепризначити його · ${open} знову відкриває цю панель.`,
    search: 'Пошук скорочень…',
    rebind: 'Перепризначити',
    reset: 'Скинути до типового',
    resetAll: 'Скинути все',
    pressKey: 'Натисніть клавішу…',
    set: 'встановлено',
    conflictWith: label => `Також прив’язано до «${label}»`,
    categories: {
      composer: 'Компонувальник',
      profiles: 'Профілі',
      session: 'Сеанс',
      navigation: 'Навігація',
      view: 'Вигляд'
    },
    actions: {
      'keybinds.openPanel': 'Відкрити клавіатурні скорочення',
      'nav.commandPalette': 'Відкрити палітру команд',
      'nav.commandCenter': 'Відкрити командний центр',
      'nav.settings': 'Відкрити налаштування',
      'nav.profiles': 'Відкрити профілі',
      'nav.skills': 'Відкрити навички',
      'nav.messaging': 'Відкрити повідомлення',
      'nav.artifacts': 'Відкрити артефакти',
      'nav.cron': 'Відкрити заплановані завдання',
      'nav.agents': 'Відкрити агентів',
      'session.new': 'Новий сеанс',
      'session.newTab': 'Нова вкладка сеансу',
      'session.newWindow': 'Нове вікно',
      'session.next': 'Наступний сеанс',
      'session.prev': 'Попередній сеанс',
      'session.slot.1': 'Перейти до недавнього сеансу 1',
      'session.slot.2': 'Перейти до недавнього сеансу 2',
      'session.slot.3': 'Перейти до недавнього сеансу 3',
      'session.slot.4': 'Перейти до недавнього сеансу 4',
      'session.slot.5': 'Перейти до недавнього сеансу 5',
      'session.slot.6': 'Перейти до недавнього сеансу 6',
      'session.slot.7': 'Перейти до недавнього сеансу 7',
      'session.slot.8': 'Перейти до недавнього сеансу 8',
      'session.slot.9': 'Перейти до недавньої сесії 9',
      'session.focusSearch': 'Пошук сесій',
      'session.togglePin': 'Закріпити / відкріпити поточну сесію',
      'workspace.newWorktree': 'Нове робоче дерево',
      'composer.focus': 'Фокус на полі введення',
      'composer.modelPicker': 'Відкрити вибір моделі',
      'composer.voice': 'Почати / зупинити голосову розмову',
      'view.toggleSidebar': 'Показати/сховати бічну панель сесій',
      'view.toggleRightSidebar': 'Показати/сховати браузер файлів',
      'view.toggleReview': 'Показати/сховати панель перегляду',
      'view.showFiles': 'Показати браузер файлів',
      'view.showTerminal': 'Показати/сховати термінал',
      'view.newTerminal': 'Новий термінал',
      'view.nextTerminal': 'Наступний термінал',
      'view.prevTerminal': 'Попередній термінал',
      'view.closeTerminal': 'Закрити термінал',
      'view.terminalSelection': 'Надіслати виділене з термінала до поля введення',
      'view.closeTab': 'Закрити вкладку',
      'view.reopenTab': 'Знову відкрити закриту вкладку',
      'view.flipPanes': 'Поміняти бік бічної панелі',
      'appearance.toggleMode': 'Перемкнути світлу / темну тему',
      'profile.default': 'Перейти до стандартного профілю',
      'profile.switch.1': 'Перейти до профілю 1',
      'profile.switch.2': 'Перейти до профілю 2',
      'profile.switch.3': 'Перейти до профілю 3',
      'profile.switch.4': 'Перейти до профілю 4',
      'profile.switch.5': 'Перейти до профілю 5',
      'profile.switch.6': 'Перейти до профілю 6',
      'profile.switch.7': 'Перейти до профілю 7',
      'profile.switch.8': 'Перейти до профілю 8',
      'profile.switch.9': 'Перейти до профілю 9',
      'profile.switch.10': 'Перейти до профілю 10',
      'profile.switch.11': 'Перейти до профілю 11',
      'profile.switch.12': 'Перейти до профілю 12',
      'profile.switch.13': 'Перейти до профілю 13',
      'profile.switch.14': 'Перейти до профілю 14',
      'profile.switch.15': 'Перейти до профілю 15',
      'profile.switch.16': 'Перейти до профілю 16',
      'profile.switch.17': 'Перейти до профілю 17',
      'profile.switch.18': 'Перейти до профілю 18',
      'profile.next': 'Наступний профіль',
      'profile.prev': 'Попередній профіль',
      'profile.toggleAll': 'Перемкнути показ усіх профілів',
      'profile.create': 'Створити профіль',
      'composer.send': 'Надіслати повідомлення',
      'composer.newline': 'Вставити новий рядок',
      'composer.steer': 'Керувати поточним ходом',
      'composer.queue': 'Додати повідомлення в чергу',
      'composer.sendQueued': 'Надіслати наступний хід із черги',
      'composer.mention': 'Посилатися на файли, папки, URL',
      'composer.slash': 'Палітра слеш-команд',
      'composer.help': 'Швидка довідка',
      'composer.history': 'Перемикати поповер / історію',
      'composer.cancel': 'Закрити поповер · скасувати запуск'
    }
  },
  language: {
    label: 'Мова',
    description: 'Виберіть мову інтерфейсу стільниці.',
    saving: 'Збереження мови…',
    saveError: 'Не вдалося оновити мову',
    switchTo: 'Змінити мову',
    searchPlaceholder: 'Пошук мов…',
    noResults: 'Мови не знайдено'
  },
  settings: {
    closeSettings: 'Закрити налаштування',
    exportConfig: 'Експортувати конфігурацію',
    importConfig: 'Імпортувати конфігурацію',
    resetToDefaults: 'Скинути до типових',
    resetConfirm: 'Скинути всі налаштування до типових значень OpenAmer?',
    exportFailed: 'Помилка експорту',
    resetFailed: 'Помилка скидання',
    nav: {
      providers: 'Провайдери',
      providerAccounts: 'Облікові записи',
      providerApiKeys: 'API-ключі',
      providerCustomEndpoints: 'Користувацькі кінцеві точки',
      gateway: 'Шлюз',
      apiKeys: 'Інструменти та ключі',
      keybinds: 'Комбінації клавіш',
      keysTools: 'Інструменти',
      keysSettings: 'Налаштування',
      mcp: 'MCP',
      archivedChats: 'Архівовані чати',
      about: 'Про програму',
      billing: 'Білінг',
      notifications: 'Сповіщення',
      plugins: 'Плагіни',
      groups: {
        chat: 'Чат і відповіді',
        connect: 'Доступ і ключі',
        behavior: 'Поведінка',
        surface: 'Інтерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Відображення',
        language: 'Мова',
        pet: 'Супутник',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Основна модель',
        fallback: 'Резервні моделі',
        auxiliary: 'Допоміжні моделі',
        subagents: 'Субагенти',
        moa: 'Суміш агентів'
      }
    },
    plugins: {
      title: 'Настільні плагіни',
      blurb:
        'Розширення інтерфейсу, завантажені в цей застосунок — вбудовані у збірку або додані до теки desktop-plugins (зокрема ті, що створює OpenAmer). Вимкнення вивантажує плагін наживо й зберігається після перезапусків.',
      count: n => `${n} встановлено`,
      openFolder: 'Відкрити теку плагінів',
      rescan: 'Пересканувати',
      reveal: 'Показати у файловому менеджері',
      enable: 'Увімкнути',
      disable: 'Вимкнути',
      failed: 'не вдалося',
      empty: 'Настільні плагіни ще не встановлено.',
      kinds: {
        bundled: 'вбудовано',
        disk: 'на диску',
        runtime: 'середовище виконання'
      },
      manage: 'Керування плагінами агента'
    },
    notifications: {
      title: 'Сповіщення',
      intro:
        'Системні настільні сповіщення, окремі від внутрішніх сповіщень. Вони локальні для пристрою — кожен комп’ютер зберігає власні налаштування.',
      enableAll: 'Увімкнути сповіщення',
      enableAllDesc: 'Головний перемикач. Вимкніть його, щоб заглушити всі сповіщення нижче.',
      focusedHint: 'Сповіщення про завершення спрацьовують лише тоді, коли OpenAmer у фоновому режимі.',
      kinds: {
        approval: {
          label: 'Потрібне схвалення',
          description: 'Команда очікує, щоб ви її схвалили або відхилили.'
        },
        input: {
          label: 'Потрібне введення',
          description: 'OpenAmer поставив запитання або потребує пароля чи секрету.'
        },
        turnDone: {
          label: 'Відповідь готова',
          description: 'Хід завершився, поки OpenAmer був у фоновому режимі.'
        },
        turnError: {
          label: 'Хід не вдався',
          description: 'Хід завершився з помилкою.'
        },
        backgroundDone: {
          label: 'Фонове завдання завершено',
          description: 'Команду термінала у фоні завершено.'
        },
        credits: {
          label: 'Сповіщення про кредити',
          description: 'Доступ до кредитів призупинено або відновлено.'
        }
      },
      test: 'Надіслати тестове сповіщення',
      testTitle: 'OpenAmer',
      testBody: 'Сповіщення працюють.',
      testSent:
        'Тест надіслано. Якщо нічого не з’явилося, перевірте дозволи на сповіщення в ОС і режим Фокус/Не турбувати.',
      testUnsupported: 'Ця система не підтримує системні сповіщення.',
      completionSoundTitle: 'Звук завершення',
      completionSoundDesc: 'Відтворюється після завершення ходу агента. Виберіть пресет і прослухайте його тут.',
      completionSoundPreview: 'Прослухати'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Вигляд',
      workspace: 'Робочий простір',
      safety: 'Безпека',
      memory: 'Пам’ять і контекст',
      voice: 'Голос',
      advanced: 'Додатково'
    },
    searchPlaceholder: {
      about: 'Про OpenAmer Desktop',
      config: 'Пошук налаштувань...',
      gateway: 'Підключення до шлюзу...',
      keys: 'Пошук API-ключів...',
      mcp: 'Пошук серверів MCP...',
      sessions: 'Пошук архівованих сеансів...'
    },
    modeOptions: {
      light: {
        label: 'Світла',
        description: 'Яскраві поверхні'
      },
      dark: {
        label: 'Темна',
        description: 'Простір з меншим блиском'
      },
      system: {
        label: 'Система',
        description: 'Слідувати оформленню системи'
      }
    },
    appearance: {
      title: 'Вигляд',
      intro:
        'Це налаштування показу лише для стільниці. Режим керує яскравістю; тема керує палітрою акцентів і стилем чату.',
      colorMode: 'Кольоровий режим',
      colorModeDesc: 'Виберіть фіксований режим або дозвольте OpenAmer слідувати налаштуванням системи.',
      toolViewTitle: 'Показ викликів інструментів',
      toolViewDesc: '«Продукт» приховує сирі дані інструментів; «Технічний» показує повний ввід/вивід.',
      uiScaleTitle: 'Масштаб інтерфейсу',
      uiScaleDesc: (percent: number) =>
        `Масштабує текст і елементи керування в усьому застосунку. Також працюють Cmd/Ctrl із +, - та 0. Поточний: ${percent}%.`,
      translucencyTitle: 'Прозорість вікна',
      translucencyDesc: 'Бачте свою стільницю крізь усе вікно. Лише macOS і Windows.',
      backdropTitle: 'Фон чату',
      backdropDesc: 'Тьмяне зображення статуї за розмовою.',
      embedsTitle: 'Вбудований вміст',
      embedsDesc:
        'Багаті попередні перегляди завантажуються зі сторонніх сайтів (YouTube, X, …). «Питати» показує заповнювач, доки ви не дозволите кожен; «Завжди» завантажує автоматично; «Вимк.» лишає прості посилання.',
      embedsAsk: 'Питати',
      embedsAlways: 'Завжди',
      embedsOff: 'Вимк.',
      embedsReset: (count: number) => `Дозволено скидань: ${count} з ${count === 1 ? 'сервіс' : 'сервіси'}`,
      product: 'Продукт',
      productDesc: 'Дружній показ активності інструментів із короткими зведеннями.',
      technical: 'Технічний',
      technicalDesc: 'Включає сирі аргументи/результати та низькорівневі деталі.',
      themeTitle: 'Тема',
      themeDesc: 'Лише палітри стільниці. Вибраний режим застосовується поверх.',
      themeProfileNote: profile => `Збережено для профілю ${profile} — кожен профіль тримає свою тему.`,
      installTitle: 'Встановити з VS Code',
      installDesc:
        'Вставте ідентифікатор розширення Marketplace (напр. dracula-theme.theme-dracula), щоб перетворити його колірну тему на палітру стільниці.',
      installPlaceholder: 'видавець.розширення',
      installButton: 'Встановити',
      installing: 'Встановлення…',
      installError: 'Не вдалося встановити цю тему.',
      installed: name => `«${name}» встановлено.`,
      removeTheme: 'Вилучити тему',
      importedBadge: 'Імпортовано',
      pet: {
        title: 'Таран',
        intro:
          'Оберіть анімованого маскота petdex, який плаває над застосунком і реагує на дії OpenAmer — біжить під час виконання інструментів, святкує успіх, сумує через помилки.',
        restartHint:
          'Таран потребує швидкого перезапуску — застосунок запущено до додавання цієї функції. Закрийте та відкрийте OpenAmer знову, потім поверніться сюди.',
        on: 'Увімкнено',
        off: 'Вимкнено',
        scaleTitle: 'Розмір',
        scaleDesc: 'Змініть розмір плаваючого маскота. Застосується скрізь миттєво.',
        roamTitle: 'Блукай',
        roamDesc: 'Дозвольте тарану блукати у вікні самостійно під час простою.',
        chooseTitle: 'Виберіть тарана',
        chooseDesc: 'Вибір встановить його (за потреби) та зробить активним.',
        searchPlaceholder: 'Пошук таран…',
        unreachable: "Не вдалося зв'язатися з галереєю petdex. Перевірте з'єднання та відкрийте цю сторінку знову.",
        noMatch: query => `Немає таран, що відповідає "${query}".`,
        installedTag: 'встановлено',
        generatedTag: 'Згенеровано',
        countCapped: (cap, total) => `Показано ${cap} з ${total} — введіть текст, щоб звузити результати.`,
        count: n => `${n} ${n === 1 ? 'улюбленець' : 'улюбленці'}.`,
        uninstall: name => `Видалити ${name}`,
        delete: name => `Видалити ${name}`,
        deleteTitle: name => `Видалити ${name}?`,
        deleteBody: 'Це остаточно видалить улюбленця — його не можна буде встановити знову.',
        deleteConfirm: 'Видалити',
        rename: name => `Перейменувати ${name}`,
        renameTitle: 'Перейменувати улюбленця',
        renamePlaceholder: 'Назвіть улюбленця',
        renameSave: 'Зберегти',
        exportPet: name => `Експортувати ${name}`,
        adoptFailed: slug => `Не вдалося прихистити ${slug}`,
        uninstallFailed: slug => `Не вдалося видалити ${slug}`,
        renameFailed: slug => `Не вдалося перейменувати ${slug}`,
        exportFailed: slug => `Не вдалося експортувати ${slug}`,
        noneAvailable: 'Зараз немає улюбленців, яких можна ввімкнути.',
        turnOnFailed: 'Не вдалося ввімкнути улюбленця.',
        turnOffFailed: 'Не вдалося вимкнути улюбленця.'
      },
      themeDescriptions: {
        cyberpunk: 'Неоново-зелений на чорному — матричний термінал',
        ember: 'Теплий багряний і бронзовий — атмосфера кузні',
        midnight: 'Глибокий синьо-фіолетовий із холодними акцентами',
        mono: 'Чистий сірий — мінімалістичний і зосереджений',
        openamer: 'Скляні нейтральні тони з синіми акцентами OpenAmer',
        'openamer-2026': 'Нейтральні сірі, майже чорні дії, таблетковий композитор — стандарт 2026 року',
        slate: 'Холодний сланцево-синій — зосереджена тема для розробників',
        'openamer-2027': 'Багатошарове паперове полотно, обсидіаново-темне, один синій сигнал — стандарт 2027'
      },
      themeSearchPlaceholder: 'Шукайте свої теми або у VS Code Marketplace…',
      themeMarketplaceTag: 'З VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Десктоп',
      version: value => `Версія ${value}`,
      versionUnavailable: 'Версія недоступна',
      updates: 'Оновлення',
      checkNow: 'Перевірити зараз',
      checking: 'Перевірка…',
      seeWhatsNew: 'Що нового',
      updateNow: 'Оновити зараз',
      releaseNotes: 'Примітки до випуску',
      onLatest: 'У вас найновіша версія.',
      installing: 'Зараз встановлюється оновлення.',
      cantUpdate: 'Ця збірка не може оновити себе зсередини застосунку.',
      cantReach: 'Не вдалося зв’язатися з сервером оновлень.',
      tapCheck: 'Торкніться «Перевірити зараз», щоб шукати оновлення.',
      updateReady: count => `Доступне нове оновлення (${count} зміну${count === 1 ? 'зміна' : 'зміни'} включено).`,
      lastChecked: age => `Остання перевірка ${age}`,
      justNowSuffix: ' · щойно',
      automaticUpdates: 'Автоматичні оновлення',
      automaticUpdatesDesc: 'OpenAmer автоматично перевіряє оновлення у фоні та повідомляє, коли одне готове.',
      branchCommit: (branch, commit) => `Гілка ${branch} · Коміт ${commit}`,
      never: 'ніколи',
      justNow: 'щойно',
      minAgo: count => `${count} хв тому`,
      hoursAgo: count => `${count} год тому`,
      daysAgo: count => `${count} дн тому`
    },
    config: {
      none: 'Немає',
      noneParen: '(немає)',
      builtinOnly: 'Лише вбудовані',
      notSet: 'Не задано',
      commaSeparated: 'значення через кому',
      loading: 'Завантаження конфігурації OpenAmer...',
      emptyTitle: 'Нічого налаштовувати',
      emptyDesc: 'У цьому розділі немає налаштувань.',
      failedLoad: 'Не вдалося завантажити налаштування',
      autosaveFailed: 'Не вдалося автозберегти',
      imported: 'Конфігурацію імпортовано',
      invalidJson: 'Некоректний JSON конфігурації',
      keepAwakeTitle: "Не давати комп'ютеру засинати",
      keepAwakeDesc:
        "Не давайте цьому комп'ютеру засинати, щоб тривалі або нічні запуски не зупинялися. Дисплей усе одно може тьмяніти."
    },
    credentials: {
      pasteKey: 'Вставити ключ',
      pasteLabelKey: label => `Вставити ключ ${label}`,
      optional: 'Необов’язково',
      enterValueFirst: 'Спочатку введіть значення.',
      couldNotSave: 'Не вдалося зберегти облікові дані.',
      remove: 'Видалити',
      getKey: 'Отримати ключ',
      saving: 'Збереження'
    },
    envActions: {
      actionsFor: label => `Дії для ${label}`,
      credentialActions: 'Дії з обліковими даними',
      manageInKeys: 'Керувати в API-ключах',
      docs: 'Документація',
      hideValue: 'Приховати значення',
      revealValue: 'Показати значення',
      replace: 'Замінити',
      set: 'Встановити',
      clear: 'Очистити'
    },
    gateway: {
      loading: 'Завантаження налаштувань шлюзу...',
      unavailableTitle: 'Налаштування шлюзу недоступні',
      unavailableDesc: 'Міст IPC робочого столу не надає налаштувань шлюзу.',
      title: 'Підключення до шлюзу',
      envOverride: 'Перевизначення змінної середовища',
      intro:
        'OpenAmer Desktop за замовчуванням запускає власний локальний шлюз. Використовуйте віддалений шлюз, якщо хочете, щоб цей застосунок керував уже запущеним бекендом OpenAmer на іншій машині або за довіреним проксі. Виберіть профіль нижче, щоб задати для нього власний віддалений хост.',
      appliesTo: 'Застосовується до',
      allProfiles: 'Усі профілі',
      defaultConnection: 'Стандартне підключення для кожного профілю без власного перевизначення.',
      profileConnection: profile =>
        `Підключення використовується, лише коли активний профіль “${profile}”. Виберіть «Використовувати стандартний шлюз», щоб видалити його перевизначення.`,
      envOverrideTitle: 'Змінні середовища керують цим настільним сеансом.',
      envOverrideDesc:
        'Очистіть OPENAMER_DESKTOP_REMOTE_URL і OPENAMER_DESKTOP_REMOTE_TOKEN, щоб використати збережене налаштування нижче.',
      modeTitle: 'Режим підключення',
      localTitle: 'Локальний шлюз',
      localDesc: 'Запустіть приватний бекенд OpenAmer на localhost. Це стандартний варіант, який працює офлайн.',
      inheritTitle: 'Використовувати стандартний шлюз',
      inheritDesc: 'Видалити перевизначення цього профілю й використовувати стандартне підключення.',
      remoteTitle: 'Віддалений шлюз',
      remoteDesc: 'Підключіть цю настільну оболонку до віддаленого бекенду OpenAmer.',
      remoteAuthHint:
        "Розміщені шлюзи використовують OAuth або ім'я користувача та пароль; самостійно розміщені можуть використовувати токен сеансу.",
      cloudTitle: 'OpenAmer Хмара',
      cloudDesc:
        'Увійдіть один раз в OpenAmer Cloud і виберіть одного з агентів у своєму обліковому записі — не потрібно вставляти URL.',
      cloudSignInTitle: 'OpenAmer Хмара',
      cloudSignIn: 'Увійти в OpenAmer Cloud',
      cloudSignedIn: 'Ви увійшли в OpenAmer Cloud',
      cloudNeedsSignIn: 'Увійдіть в OpenAmer Cloud, щоб побачити агентів у своєму обліковому записі.',
      cloudSignedInDesc: 'Ви увійшли. Виберіть агента нижче; сеанс оновлюється автоматично.',
      cloudAgentsTitle: 'Ваші агенти',
      cloudOrgPickerTitle: 'Виберіть організацію',
      cloudOrgSelect: 'Вибрати',
      cloudOrgChange: 'Змінити організацію',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudLoadingAgents: 'Завантаження ваших агентів…',
      cloudNoAgents: {
        before: 'На цьому акаунті агентів не знайдено. Створіть одного в ',
        linkText: 'Портал OpenAmer',
        after: ', потім оновіть.'
      },
      cloudRefresh: 'Оновити',
      cloudConnect: 'Підключити',
      cloudConnecting: 'Підключення…',
      cloudDiscoverFailed: 'Не вдалося завантажити ваших агентів OpenAmer Cloud',
      cloudConnectFailed: 'Не вдалося підключитися до цього агента',
      cloudSignInFailed: 'Не вдалося увійти в OpenAmer Cloud',
      cloudSignedOutTitle: 'Виконано вихід з OpenAmer Cloud',
      cloudSignedOutMessage: 'Сесію OpenAmer Cloud очищено.',
      cloudConnectedTitle: 'Підключено',
      cloudConnectedPill: 'Підключено',
      cloudConnectedTo: name => `Підключено до ${name}.`,
      cloudAgentProvisioning: 'Підготовка…',
      cloudStatusLabel: status => `Статус: ${status}`,
      remoteUrlTitle: 'Віддалений URL',
      remoteUrlDesc: 'Базовий URL для віддаленого бекенду панелі. Підтримуються префікси шляху, наприклад /openamer.',
      probing: 'Перевірка способу автентифікації шлюзу…',
      probeError: "Шлюз поки недоступний. Перевірте URL — метод автентифікації з'явиться після відповіді.",
      signedIn: 'Виконано вхід',
      signIn: 'Увійти',
      signOut: 'Вийти',
      signInWith: provider => `Увійдіть через ${provider}`,
      authTitle: 'Автентифікація',
      authSignedInPassword:
        "Цей шлюз використовує ім'я користувача та пароль. Ви увійшли; сесія оновлюється автоматично.",
      authSignedInOauth: 'Цей шлюз використовує OAuth. Ви увійшли; сесія оновлюється автоматично.',
      authNeedsPassword:
        "Цей шлюз використовує ім'я користувача та пароль. Увійдіть, щоб авторизувати цей десктопний застосунок.",
      authNeedsOauth: provider =>
        `Цей шлюз використовує OAuth. Увійдіть через ${provider}, щоб авторизувати цей десктопний застосунок.`,
      tokenTitle: 'Токен сесії',
      tokenDesc: 'Токен сесії панелі для доступу до REST і WebSocket. Залиште порожнім, щоб зберегти наявний токен.',
      existingToken: value => `Наявний токен ${value}`,
      savedToken: 'збережено',
      pasteSessionToken: 'Вставте токен сесії',
      testRemote: 'Перевірити віддалено',
      saveForRestart: 'Зберегти до наступного перезапуску',
      saveAndReconnect: 'Зберегти й підключитися знову',
      diagnostics: 'Діагностика',
      diagnosticsDesc: 'Показати desktop.log у файловому менеджері — корисно, коли шлюз не запускається.',
      openLogs: 'Відкрити журнали',
      incompleteTitle: 'Віддалений шлюз не налаштовано',
      incompleteSignIn: 'Введіть віддалену URL-адресу та увійдіть, перш ніж перемикатися на віддалений режим.',
      incompleteToken: 'Введіть віддалену URL-адресу та токен сеансу, перш ніж перемикатися на віддалений режим.',
      incompleteSignInTest: 'Введіть віддалену URL-адресу та увійдіть, перш ніж тестувати.',
      incompleteTokenTest: 'Введіть віддалену URL-адресу та токен сеансу, перш ніж тестувати.',
      enterUrlFirst: 'Спершу введіть віддалену URL-адресу.',
      restartingTitle: "Перезапуск з'єднання зі шлюзом",
      savedTitle: 'Налаштування шлюзу збережено',
      restartingMessage:
        'OpenAmer Desktop перепідключиться зі збереженими налаштуваннями — оболонка залишиться відкритою.',
      savedMessage: 'Збережено для наступного перезапуску.',
      connectedTo: (baseUrl, version) => `Підключено до ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Віддалений шлюз доступний',
      signedOutTitle: 'Вийдено з облікового запису',
      signedOutMessage: 'Сеанс віддаленого шлюзу очищено.',
      failedLoad: 'Не вдалося завантажити налаштування шлюзу',
      signInFailed: 'Не вдалося увійти',
      signOutFailed: 'Не вдалося вийти',
      testFailed: 'Тест віддаленого шлюзу не вдався',
      applyFailed: 'Не вдалося застосувати налаштування шлюзу',
      saveFailed: 'Не вдалося зберегти налаштування шлюзу',
      sshTitle: 'Підключитися через SSH',
      sshDesc:
        'OpenAmer запускається на віддаленому хості через SSH і тунелюється до цього застосунку — нічого не потрібно запускати чи відкривати вручну. Потрібен робочий доступ до хоста через SSH за ключем.',
      sshTrustHint: 'Перший показаний ключ хоста вважається довіреним і закріплюється; подальші зміни відхиляються.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host або псевдонім Host із ~/.ssh/config.',
      sshHostPick: 'Виберіть хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Псевдонім Host із ~/.ssh/config або «Власний», щоб ввести його.',
      sshHostCustom: 'Власний (введіть вручну)…',
      sshUserTitle: 'Користувач',
      sshUserDesc: 'Порожньо = ~/.ssh/config або ваш поточний користувач.',
      sshUserPlaceholder: 'з ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Порожньо = 22 або порт із ~/.ssh/config.',
      sshKeyTitle: 'Файл ключа',
      sshKeyDesc: 'Шлях до приватного ключа. Порожньо = ssh-agent або ~/.ssh/config.',
      sshOpenAmerPathTitle: "Шлях до OpenAmer (необов'язково)",
      sshOpenAmerPathDesc: 'Повний шлях до віддаленого двійкового файлу openamer. Порожньо = автовизначення.',
      sshOpenAmerPathPlaceholder: 'автовизначення',
      sshTestConnection: 'Перевірити SSH',
      sshConnect: 'Підключитися',
      sshButtonsHint: 'Збереження застосується під час наступного запуску. «Підключитися» перепідключить зараз.',
      sshReachable: (host, platform) => `Досяжний: ${host} (${platform}) — OpenAmer знайдено`,
      sshIncompleteHost: 'Введіть SSH-хост перед підключенням.',
      sshErrUnreachable: 'Не вдалося досягти цього хоста через SSH. Перевірте хост, порт і мережу.',
      sshErrAuth:
        'Помилка автентифікації SSH. Завантажте ключ у ssh-agent (ssh-add) або вкажіть IdentityFile у ~/.ssh/config — OpenAmer запускає ssh неінтерактивно.',
      sshErrHostKey:
        'Ключ хоста ЗМІНИВСЯ з моменту останнього підключення. Переконайтеся, що це очікувано, потім виконайте ssh-keygen -R <host> і підключіться знову.',
      sshErrNotInstalled:
        'OpenAmer не встановлено на віддаленому хості. Встановіть його там (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) або вкажіть шлях до OpenAmer.',
      sshErrPlatform:
        'Непідтримувана віддалена платформа. Режим SSH OpenAmer Desktop підтримує віддалені хости Linux, macOS і Windows.',
      sshErrTimeout: 'Час очікування SSH-підключення вичерпано. Хост може бути недосяжним або неактивним.',
      sshErrUpdateRequired: 'Оновіть OpenAmer на віддаленому хості перед підключенням через Desktop SSH.',
      sshErrUnknown: 'Не вдалося підключитися через SSH.'
    },
    keys: {
      loading: 'Завантаження API-ключів і облікових даних...',
      failedLoad: 'Не вдалося завантажити API-ключі',
      empty: 'У цій категорії ще нічого не налаштовано.'
    },
    mcp: {
      loading: 'Завантаження MCP-серверів...',
      failedLoad: 'Не вдалося завантажити конфігурацію MCP',
      nameRequiredTitle: 'Потрібна назва',
      nameRequiredMessage: 'Вкажіть ключ конфігурації для цього MCP-сервера.',
      objectRequired: "Конфігурація сервера має бути JSON-об'єктом",
      invalidJson: 'Недійсний MCP JSON',
      saveFailed: 'Помилка збереження',
      removeFailed: 'Помилка видалення',
      gatewayUnavailableTitle: 'Шлюз недоступний',
      gatewayUnavailableMessage: 'Перепідключіть шлюз перед перезавантаженням MCP.',
      reloadedTitle: 'Інструменти MCP перезавантажено',
      reloadedMessage: 'Нові схеми інструментів застосовуються до нових сесій.',
      reloadFailed: 'Помилка перезавантаження MCP',
      savedTitle: 'MCP-сервер збережено',
      savedMessage: name => `${name} застосується після перезавантаження MCP.`,
      newServer: 'Новий сервер',
      reload: 'Перезавантажити MCP',
      reloading: 'Перезавантаження...',
      emptyTitle: 'Немає MCP-серверів',
      emptyDesc: 'Додайте stdio або HTTP-сервер для доступу до інструментів MCP.',
      disabled: 'вимкнено',
      editServer: 'Редагувати сервер',
      name: 'Назва',
      serverJson: 'Сервер JSON',
      remove: 'Видалити',
      saveServer: 'Зберегти сервер',
      test: 'Перевірити підключення',
      testing: 'Перевірка...',
      testOk: count => `Підключено — ${count} ${count === 1 ? 'інструмент' : 'інструменти'} доступно`,
      testFailed: 'Не вдалося підключитися',
      enableServer: name => `Увімкнути ${name}`,
      disableServer: name => `Вимкнути ${name}`,
      serverEnabled: name => `${name} увімкнено — застосовується до нових сеансів.`,
      serverDisabled: name => `${name} вимкнено — застосовується до нових сеансів.`,
      toggleFailed: name => `Не вдалося перемкнути ${name}`,
      tabServers: 'Сервери',
      tabCatalog: 'Каталог',
      catalogLoading: 'Завантаження каталогу MCP...',
      catalogLoadFailed: 'Не вдалося завантажити каталог MCP',
      catalogEmpty: 'Немає доступних записів каталогу.',
      catalogInstalled: 'Встановлено',
      catalogEnabled: 'Увімкнено',
      catalogNeedsInstall: 'Потрібне збирання',
      catalogInstall: 'Встановити',
      catalogInstalling: 'Встановлення...',
      catalogInstallStarted: name => `Встановлення ${name}... застосується до нових сеансів після завершення.`,
      catalogInstallFailed: name => `Не вдалося встановити ${name}`,
      catalogEnvPrompt: name => `${name} потребує облікових даних`,
      catalogEnvRequired: 'Заповніть потрібні значення перед встановленням.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} увімкнено`,
      statusConnecting: 'Підключення…',
      statusNeedsAuth: 'Потрібна автентифікація',
      statusError: 'Помилка',
      statusOff: 'Вимкнено',
      allServers: 'Усі сервери',
      authenticatedTitle: 'Автентифіковано',
      authenticatedMessage: (server, count) => `${server}: ${count} інструментів`,
      waitingForBrowser: 'Очікування браузера…',
      authenticate: 'Автентифікувати',
      unsavedConnect: 'Незбережено — збережіть mcp.json, щоб підключитися.',
      enableTool: tool => `Увімкнути ${tool}`,
      disableTool: tool => `Вимкнути ${tool}`,
      noOutput: 'Ще немає виводу.'
    },
    model: {
      loading: 'Завантаження конфігурації моделі...',
      appliesDesc:
        'Застосовується до нових сесій. Скористайтеся вибором моделі в редакторі, щоб швидко замінити модель активного чату.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Застосування...',
      defaultsLabel: 'За замовчуванням',
      reasoning: 'Міркування',
      reasoningOff: 'Вимкнено',
      defaultsFailed: 'Не вдалося зберегти типові налаштування моделі',
      auxiliaryTitle: 'Допоміжні моделі',
      resetAllToMain: 'Скинути всі до основної',
      auxiliaryDesc:
        'Допоміжні завдання за замовчуванням виконуються основною моделлю. Призначте окрему модель будь-якому завданню, щоб перевизначити це.',
      setToMain: 'Встановити як основну',
      change: 'Змінити',
      autoUseMain: 'авто · використовувати основну модель',
      providerDefault: '(за замовчуванням провайдера)',
      fallbackAdd: 'Додати резервну',
      fallbackEmpty: 'Немає резервних моделей — використовується типова модель, якщо вона не збоїть.',
      notInCatalog: 'немає в списку моделей цього провайдера — запити можуть перейти на резервну модель.',
      tasks: {
        vision: {
          label: 'Зір',
          hint: 'Аналіз зображень'
        },
        web_extract: {
          label: 'Витяг з вебу',
          hint: 'Підсумок сторінки'
        },
        compression: {
          label: 'Стиснення',
          hint: 'Ущільнення контексту'
        },
        skills_hub: {
          label: 'Хаб навичок',
          hint: 'Пошук навичок'
        },
        approval: {
          label: 'Схвалення',
          hint: 'Розумне автосхвалення'
        },
        mcp: {
          label: 'MCP',
          hint: 'Маршрутизація інструментів MCP'
        },
        title_generation: {
          label: 'Генерація заголовків',
          hint: 'Заголовки сеансів'
        },
        curator: {
          label: 'Куратор',
          hint: 'Огляд використання навичок'
        }
      },
      moaDesc:
        'Налаштуйте іменовані пресети, які відображаються як моделі в постачальника Mixture of Agents. Агрегатор — це активна модель: він виконує кожен крок циклу інструментів, і більшість вартості зараховується на його постачальника.',
      staleAux: (count, names, provider) =>
        `${count} допоміжне завдання ${count === 1 ? '' : 's'} (${names}) досі виконується на ${provider}, а не на вашій основній моделі.`,
      otherProviders: 'інші постачальники',
      setDefault: 'Встановити за замовчуванням',
      addPreset: 'Додати пресет',
      addReference: 'Додати референсну модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Під’єднати обліковий запис',
      haveApiKey: 'Натомість маєте API-ключ?',
      intro:
        'Увійдіть із підпискою — не потрібно копіювати API-ключ. OpenAmer запустить вхід у браузері для вас прямо тут, у застосунку.',
      connected: 'Під’єднано',
      collapse: 'Згорнути',
      connectAnother: 'Під’єднати іншого провайдера',
      otherProviders: 'Інші провайдери',
      disconnect: 'Від’єднати',
      disconnectInTerminal: 'Від’єднати (виконує команду видалення в терміналі)',
      removeConfirm: provider => `Видалити ${provider}?`,
      removeExternalGeneric: provider => `${provider} керується власним CLI — видаліть його там.`,
      removeKeyManaged: provider => `${provider} налаштовується через API-ключ. Видаліть його в API-ключах.`,
      removeTerminalConfirm: (provider, command) =>
        `Від’єднати ${provider}? Це виконає "${command}" у терміналі, щоб очистити облікові дані.`,
      removeTerminalRunning: provider => `Виконується від’єднання ${provider} у терміналі…`,
      removedTitle: 'Акаунт видалено',
      removedMessage: provider => `${provider} видалено.`,
      failedRemove: provider => `Не вдалося видалити ${provider}`,
      noProviderKeys: 'Немає доступних API-ключів постачальників.',
      searchKeys: 'Пошук постачальників…',
      noKeysMatch: 'Жоден постачальник не відповідає пошуку.',
      localEndpoint: {
        title: 'Локальна / власна кінцева точка',
        description:
          'Спрямуйте OpenAmer на будь-яку кінцеву точку, сумісну з OpenAI (Zyphra, vLLM, llama.cpp, Ollama тощо).'
      },
      loading: 'Завантаження постачальників...'
    },
    sessions: {
      loading: 'Завантаження архівованих сеансів…',
      archivedTitle: 'Архівовані сеанси',
      archivedIntro:
        'Архівовані чати приховані з бічної панелі, але зберігають усі повідомлення. Клацніть чат у бічній панелі з Ctrl/⌘, щоб архівувати його.',
      emptyArchivedTitle: 'Нічого не архівовано',
      emptyArchivedDesc: 'Архівуйте чат, щоб приховати його тут.',
      unarchive: 'Розархівувати',
      deletePermanently: 'Видалити назавжди',
      messages: count => `${count} ${count === 1 ? 'повідомлення' : 'повідомлення'}`,
      restored: 'Відновлено',
      deleteConfirm: title => `Остаточно видалити "${title}"? Цю дію не можна скасувати.`,
      autoArchiveTitle: 'Автоархівувати застарілі чати',
      autoArchiveDesc:
        'Автоматично архівувати чати, до яких ви давно не торкалися. Закріплені чати ніколи не архівуються, і нічого не видаляється — архівовані чати просто переміщуються сюди.',
      autoArchiveDaysLabel: 'Архівувати через',
      autoArchiveDaysUnit: 'днів без активності',
      autoArchiveFailed: 'Не вдалося оновити автоархівування',
      defaultDirTitle: 'Типовий каталог проєкту',
      defaultDirDesc:
        'Нові сеанси починаються в цій папці, якщо не вибрати іншу. Залиште не заданим, щоб використовувати домашній каталог.',
      defaultDirUpdated: 'Типовий каталог проєкту оновлено — почніть новий чат (Ctrl/⌘+N), щоб це набуло чинності',
      defaultsTo: label => `За замовчуванням: ${label}.`,
      change: 'Змінити',
      choose: 'Вибрати',
      clear: 'Очистити',
      notSet: 'Не задано',
      failedLoad: 'Не вдалося завантажити архівовані сеанси',
      unarchiveFailed: 'Не вдалося розархівувати',
      deleteFailed: 'Не вдалося видалити',
      updateDirFailed: 'Не вдалося оновити типовий каталог',
      clearDirFailed: 'Не вдалося очистити каталог за замовчуванням'
    },
    toolsets: {
      loadingConfig: 'Завантаження конфігурації',
      savedTitle: 'Облікові дані збережено',
      savedMessage: key => `${key} оновлено.`,
      removedTitle: 'Облікові дані видалено',
      removedMessage: key => `${key} видалено.`,
      failedSave: key => `Не вдалося зберегти ${key}`,
      failedRemove: key => `Не вдалося видалити ${key}`,
      failedReveal: key => `Не вдалося відобразити ${key}`,
      removeConfirm: key => `Видалити ${key} з .env?`,
      set: 'Встановлено',
      notSet: 'Не встановлено',
      selectedTitle: 'Провайдера вибрано',
      selectedMessage: provider => `${provider} тепер активний.`,
      failedSelect: provider => `Не вдалося вибрати ${provider}`,
      failedLoad: 'Помилка завантаження конфігурації інструмента',
      noProviderOptions:
        'Цей набір інструментів не має параметрів провайдера — увімкніть його, і він працюватиме з вашим поточним налаштуванням.',
      noProviders: 'Наразі для цього набору інструментів немає доступних провайдерів.',
      ready: 'Готово',
      needsSignIn: 'Потрібен вхід',
      needsSetup: 'Потрібне налаштування',
      openamerIncluded: 'Доступно за передплатою OpenAmer — увійдіть до OpenAmer Portal, щоб активувати.',
      openamerAuthNeededTitle: 'Увійти до OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} збережено, але не активується, доки ви не увійдете до OpenAmer Portal.`,
      openamerAuthSignIn: 'Увійти',
      openamerAuthDoneTitle: 'OpenAmer Portal підключено',
      openamerAuthDoneMessage: 'Ваші бекенди передплати тепер активні.',
      openamerAuthFailed: 'Вхід до OpenAmer Portal не завершено',
      noApiKeyRequired: 'API-ключ не потрібен.',
      postSetupHint: step =>
        `Цей бекенд потребує одноразового встановлення (${step}). Виконується на цьому комп’ютері — може тривати кілька хвилин.`,
      postSetupInstalledHint: 'Встановлено. Повторіть налаштування, лише якщо щось не працює.',
      postSetupRun: 'Запустити налаштування',
      postSetupRerun: 'Повторити налаштування',
      postSetupInstalled: 'Встановлено',
      postSetupRunning: 'Встановлення…',
      postSetupStarting: 'Запуск…',
      postSetupCompleteTitle: 'Налаштування завершено',
      postSetupCompleteMessage: step => `${step} встановлено.`,
      postSetupErrorTitle: 'Налаштування завершилося з помилками',
      postSetupErrorMessage: step => `Перевірте журнал ${step}.`,
      postSetupFailed: step => `Не вдалося запустити налаштування ${step}`,
      webSearchActive: backend => `Пошук: ${backend}`,
      webExtractActive: backend => `Видобування: ${backend}`,
      webCapabilityUnset: 'не задано',
      webUseForSearch: 'Використовувати для пошуку',
      webUseForExtract: 'Використовувати для видобування',
      webUsedForSearch: 'Бекенд пошуку',
      webUsedForExtract: 'Бекенд видобування',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} тепер обробляє веб-${capability}.`,
      failedSelectCapability: provider => `Не вдалося встановити ${provider}`,
      loadingModels: 'Завантаження каталогу моделей...',
      modelSectionTitle: 'Модель',
      modelCount: count => `${count} ${count === 1 ? 'модель' : 'моделі'}`,
      modelInUse: 'Використовується',
      modelDefault: 'за замовчуванням',
      modelInactiveHint: 'Спочатку виберіть цей бекенд, щоб змінити його модель.',
      modelSelectedTitle: 'Модель вибрано',
      modelSelectedMessage: model => `${model} застосовується до нових сеансів.`,
      failedSelectModel: model => `Не вдалося вибрати ${model}`,
      terminalBackend: {
        sectionTitle: 'Бекенд виконання',
        loading: 'Перевірка бекендів виконання…',
        failedLoad: 'Не вдалося завантажити бекенди термінала',
        ready: 'Готово',
        needsSetup: 'Потрібне налаштування',
        unavailable: 'Недоступно',
        inUse: 'Використовується',
        selectedTitle: 'Бекенд вибрано',
        selectedMessage: backend =>
          `Команди термінала тепер виконуються через ${backend}. Застосовується до нових сесій.`,
        failedSelect: backend => `Не вдалося вибрати ${backend}`,
        needsSetupHint:
          'Цей бекенд можна вибрати вже зараз — команди не працюватимуть, доки налаштування не завершиться.'
      }
    },
    customEndpoints: {
      title: 'Власні кінцеві точки',
      delete: 'Видалити кінцеву точку',
      emptyTitle: 'Немає власних кінцевих точок',
      emptyDesc: 'Додайте нижче кінцеву точку, сумісну з OpenAI.',
      providerId: 'Ідентифікатор постачальника',
      endpointUrl: 'URL кінцевої точки',
      defaultModel: 'Модель за замовчуванням',
      apiKey: 'Ключ API',
      useForNewChats: 'Використовувати для нових чатів',
      discover: 'Знайти моделі',
      newEndpoint: 'Новий ендпоінт'
    },
    computerUse: {
      checking: 'Перевірка стану функції «Використання комп’ютера»…',
      installHint: 'Установіть бекенд cua-driver нижче, щоб керувати цим пристроєм.',
      screenRecording: 'Запис екрана',
      driverHealth: 'Стан драйвера',
      ready: 'Використання комп’ютера готове. Попросіть агента захопити застосунок і поклацати.'
    },
    uninstall: {
      dangerZone: 'Небезпечна зона',
      confirm: 'Підтвердити видалення',
      action: 'Видалити OpenAmer',
      guiTitle: 'Видалити лише GUI чату',
      guiDesc: 'Видалити цей настільний застосунок. Агент OpenAmer, ваша конфігурація та чати залишаться.',
      guiConsequence: 'настільний GUI чату (цей застосунок і його дані)',
      liteTitle: 'Видалити GUI + агент, зберегти мої дані',
      liteDesc:
        'Видалити застосунок і агент OpenAmer, але зберегти конфігурацію, чати й секрети для майбутнього перевстановлення.',
      liteConsequence: 'GUI чату й агент OpenAmer (конфігурація, чати й секрети зберігаються)',
      fullTitle: 'Видалити все',
      fullDesc:
        'Видалити застосунок, агента й усі дані користувача — конфігурацію, чати, заплановані завдання, секрети, журнали.',
      fullConsequence: 'УСЕ — GUI чату, агент OpenAmer, а також усю вашу конфігурацію, чати, секрети й журнали'
    },
    billingUi: {
      threshold: 'Поріг',
      thresholdAria: 'Поріг автопоповнення',
      reloadTo: 'Поповнити до',
      reloadToAria: 'Сума, до якої поповнювати автоматично',
      turnOffQuestion: 'Вимкнути автопоповнення?',
      turnOff: 'Вимкнути',
      disable: 'Вимкнути',
      openVerification: 'Відкрити сторінку перевірки',
      dismiss: 'Закрити',
      waiting: 'Очікування посилання для перевірки…',
      verifyToContinue: 'Підтвердьте, щоб продовжити',
      openPortal: 'Відкрити портал',
      currentPlan: 'Поточний план',
      scheduled: 'Заплановано',
      downgrade: 'Знизити план',
      backToBilling: 'Назад до оплати',
      plans: 'Плани',
      noPlans: 'Зараз немає планів, на які можна перейти.',
      tryAgain: 'Спробувати ще раз'
    },
    memoryProvider: {
      loadFailed: error => `Не вдалося завантажити налаштування постачальника пам'яті: ${error}`,
      retry: 'Повторити',
      loading: "Завантаження налаштувань постачальника пам'яті...",
      settingsTitle: label => `Налаштування ${label}`,
      pillSet: label => `${label} встановлено`,
      pillUnset: label => `${label} не встановлено`,
      fullConfig: 'Повна конфігурація…'
    }
  },
  skills: {
    tabSkills: 'Навички',
    tabToolsets: 'Інструменти',
    tabMcp: 'MCP',
    tabHub: 'Перегляд хабу',
    all: 'Усі',
    searchSkills: 'Пошук навичок...',
    searchToolsets: 'Пошук інструментів...',
    refresh: 'Оновити навички',
    refreshing: 'Оновлення навичок',
    loading: 'Завантаження можливостей...',
    noSkillsTitle: 'Навичок не знайдено',
    noSkillsDesc: 'Спробуйте ширший пошук або іншу категорію.',
    noToolsetsTitle: 'Наборів інструментів не знайдено',
    noToolsetsDesc: 'Спробуйте ширший пошуковий запит.',
    noDescription: 'Немає опису.',
    configured: 'Налаштовано',
    needsKeys: 'Потрібні ключі',
    visionModelHint:
      'Vision використовує вашу конфігурацію допоміжної моделі — модель, що працює із зображеннями, обирається там, а не окремо для кожного постачальника тут.',
    visionModelLink: 'Виберіть модель Vision у розділі Налаштування → Моделі',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} наборів інструментів увімкнено`,
    configureToolset: label => `Налаштувати ${label}`,
    toggleToolset: label => `Перемкнути набір інструментів ${label}`,
    skillsLoadFailed: 'Не вдалося завантажити навички',
    toolsetsRefreshFailed: 'Не вдалося оновити набори інструментів',
    skillEnabled: 'Навичку увімкнено',
    skillDisabled: 'Навичку вимкнено',
    toolsetEnabled: 'Набір інструментів увімкнено',
    toolsetDisabled: 'Набір інструментів вимкнено',
    appliesToNewSessions: name => `${name} застосовується до нових сеансів.`,
    failedToUpdate: name => `Не вдалося оновити ${name}`,
    sortMostUsed: 'Найуживаніші',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Найуживаніші',
    sortLeastUsedAsc: '↑ Найменш уживані',
    enableAll: 'Увімкнути все',
    disableAll: 'Вимкнути все',
    disableUnused: 'Вимкнути невикористовувані',
    bulkUpdated: count => `Оновлено ${count} ${count === 1 ? 'елемент' : 'елементи'} для нових сеансів.`,
    bulkNoChange: 'Нічого змінювати.',
    usageCount: count => `використано ${count}×`,
    provenance: {
      agent: 'Засвоєно',
      bundled: 'Вбудований',
      hub: 'Хаб'
    },
    emptyNoneFound: noun => `${noun} не знайдено`,
    emptyNothingMatches: query => `Нічого не відповідає «${query}».`,
    emptyNoneAvailable: noun => `Поки що немає ${noun}.`,
    changesApplyNewSessions: 'Зміни застосуються до нових сесій.',
    skillUpdated: 'Навичку оновлено',
    edit: 'Редагувати',
    archive: 'Архівувати',
    skillArchivedTitle: 'Навичку архівовано',
    skillArchivedMessage: 'Можна відновити через openamer curator restore.',
    hub: {
      searchPlaceholder: 'Пошук у хабі навичок',
      search: 'Пошук',
      searching: 'Пошук...',
      connectingHubs: 'Підключення до хабів навичок...',
      connectedHubs: 'Підключені хаби:',
      featured: 'Рекомендовані навички',
      landingHint:
        'Шукайте в хабі, щоб переглядати навички для встановлення з офіційного індексу, GitHub і джерел спільноти.',
      noResults: 'У хабі не знайдено відповідних навичок.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'результат' : 'результати'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Час вичерпано: ${sources}`,
      installed: 'Встановлено',
      install: 'Встановити',
      installing: 'Встановлення...',
      uninstall: 'Видалити',
      uninstalling: 'Видалення...',
      updateAll: 'Оновлення встановлено',
      updating: 'Оновлення...',
      preview: 'Попередній перегляд',
      scan: 'Сканувати',
      scanning: 'Сканування...',
      close: 'Закрити',
      files: 'Файли',
      noReadme: 'Цей навичка не має попереднього перегляду SKILL.md.',
      trust: {
        builtin: 'вбудовано',
        trusted: 'довірено',
        community: 'спільнота'
      },
      verdictSafe: 'Безпечно',
      verdictCaution: 'Обережно',
      verdictDangerous: 'Небезпечно',
      policyAllow: 'Встановлення дозволено',
      policyAsk: 'Переглянути перед встановленням',
      policyBlock: 'Встановлення заблоковано політикою',
      findings: count => `${count} ${count === 1 ? 'знахідка' : 'знахідки'}`,
      noFindings: 'Загроз безпеки не виявлено.',
      installStarted: name => `Встановлення ${name}...`,
      uninstallStarted: name => `Видалення ${name}...`,
      updateStarted: 'Оновлення встановлених навичок...',
      actionFailed: 'Помилка дії навички',
      actionLog: 'Журнал дій',
      loadFailed: 'Помилка завантаження хаба навичок',
      previewFailed: 'Помилка попереднього перегляду навички',
      scanFailed: 'Помилка сканування безпеки',
      searchFailed: 'Помилка пошуку в хабі'
    },
    tabPlugins: 'Плагіни',
    searchPlugins: 'Пошук плагінів...',
    pluginsCount: n => `${n} плагінів`,
    pluginsEmptyTitle: 'Плагінів не знайдено',
    pluginsEmptyDesc:
      'Встановіть плагін із Git-репозиторію вище — плагіни агента залишаються неактивними до їхнього увімкнення.',
    pluginsNoMatch: 'За цим запитом нічого не знайдено',
    pluginsLoadFailed: 'Не вдалося завантажити плагіни',
    pluginsInstall: 'Установити',
    pluginsInstallOk: name => `Плагін "${name}" встановлено`,
    pluginsInstallFailed: 'Помилка встановлення',
    pluginsInstallPlaceholder: 'власник/репозиторій або https://github.com/власник/репозиторій',
    pluginsRescan: 'Пересканувати',
    pluginsRescanFailed: 'Помилка пересканування',
    pluginsStatusDisabled: 'вимкнено',
    pluginsStatusEnabled: 'увімкнено',
    pluginsSearchFailed: 'Помилка пошуку на GitHub',
    pluginsDiscoverAction: query => `Пошук на GitHub за запитом "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозиторіїв із тегом openamer-plugin для "${query}"`,
    pluginsDiscoverEmpty: query =>
      `На GitHub нічого не знайдено за запитом "${query}" — пошук знаходить лише репозиторії з тегом openamer-plugin, а неавторизований пошук GitHub має обмеження за кількістю запитів. Замість цього введіть точний шлях власник/репозиторій вище.`,
    pluginsStatusInactive: 'неактивний',
    pluginsToggleFailed: 'Не вдалося змінити стан плагіна'
  },
  starmap: {
    title: "Граф пам'яті",
    subtitle: (nodes, clusters) => `${nodes} навичок у ${clusters} категоріях`,
    close: "Закрити граф пам'яті",
    refresh: 'Оновити',
    memory: "Пам'ять",
    filterAll: 'Усі',
    filterUsed: 'Використані',
    filterLearned: 'Вивчені',
    viewGraph: 'Граф',
    loadFailed: "Не вдалося завантажити граф пам'яті",
    loading: 'Завантаження…',
    emptyTitle: 'Ще нічого не вивчено',
    emptyDesc: "Коли OpenAmer створює навички та спогади для вашої роботи, вони з'являються тут.",
    share: 'Поділитися картою',
    shareHint:
      "Скопіюйте код, щоб поділитися цією картою, або вставте код, щоб завантажити. Він містить лише розташування, а не текст вашої пам'яті чи навичок.",
    shareTitle: 'Імпорт / експорт карти',
    sharePlaceholder: 'Вставте код карти…',
    copy: 'Копіювати код карти',
    copied: 'Скопійовано!',
    importMap: 'Імпортувати карту',
    importBtn: 'Завантажити',
    importEmpty: 'Вставте код мапи, щоб завантажити її.',
    importSuccess: nodes => `Завантажено карту з ${nodes} ${nodes === 1 ? 'вузол' : 'вузли'}.`,
    importedBadge: 'імпортована мапа',
    resetToMine: 'Назад до моєї мапи'
  },
  agents: {
    close: 'Закрити агентів',
    title: 'Створити дерево',
    subtitle: 'Активність субагентів у реальному часі для поточного ходу.',
    emptyTitle: 'Немає активних субагентів',
    emptyDesc: 'Коли хід делегує роботу, дочірні агенти транслюють свій прогрес тут.',
    running: 'Виконується',
    failed: 'Не вдалося',
    done: 'Готово',
    streaming: 'Потокове передавання',
    files: 'Файли',
    moreFiles: count => `+${count} ще файлів`,
    delegation: index => `Делегування ${index}`,
    workers: count => `${count} працівників`,
    workersActive: count => `${count} активних`,
    agentsCount: count => `${count} ${count === 1 ? 'агент' : 'агенти'}`,
    activeCount: count => `${count} активних`,
    failedCount: count => `${count} невдалих`,
    toolsCount: count => `${count} інструментів`,
    filesCount: count => `${count} файлів`,
    updatedAgo: age => `оновлено ${age}`,
    ageNow: 'зараз',
    ageSeconds: seconds => `${seconds} с тому`,
    ageMinutes: minutes => `${minutes} хв тому`,
    ageHours: hours => `${hours} год тому`,
    ageDays: days => `${days} дн тому`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} хв ${seconds} с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Закрити командний центр',
    paletteTitle: 'Палітра команд',
    back: 'Назад',
    searchPlaceholder: 'Пошук сеансів, переглядів і дій',
    goTo: 'Перейти до',
    goToSession: 'Перейти до сеансу',
    branches: 'Гілки',
    commands: 'Команди',
    startInBranch: branch => `Нова розмова в ${branch}`,
    commandCenter: 'Центр команд',
    appearance: 'Вигляд',
    settings: 'Налаштування',
    changeTheme: 'Змінити тему',
    changeColorMode: 'Змінити колірний режим…',
    pets: {
      title: 'Улюбленці',
      placeholder: 'Пошук улюбленців…',
      loading: 'Завантаження галереї petdex…',
      error: 'Не вдалося підключитися до галереї petdex.',
      staleBackend: 'Перезапустіть OpenAmer, щоб користуватися улюбленцями — бекенд створено до появи цієї функції.',
      empty: 'Немає відповідних улюбленців.',
      turnOff: 'Вимкнути',
      turnOn: 'Увімкнути',
      installed: 'Встановлено',
      generatedTag: 'Згенеровано',
      adoptFailed: 'Не вдалося прихистити цього улюбленця.',
      toggleFailed: 'Не вдалося перемкнути улюбленця.',
      noneAvailable: 'Немає доступних улюбленців — виберіть одного нижче, щоб установити.'
    },
    generatePet: {
      title: 'Згенерувати улюбленця',
      placeholder: 'Опишіть улюбленця для генерації…',
      promptHint: 'Введіть опис і натисніть Enter, щоб створити чотири варіанти.',
      readyHint: 'Натисніть Enter, щоб створити чотири варіанти за вашим описом.',
      generate: 'Створити',
      generating: 'Створення…',
      retry: 'Повторити',
      hatch: 'Вилупити',
      spawning: 'Поява…',
      hatching: 'Ваш улюбленець вилуплюється…',
      hatchingSub: 'Оживляємо…',
      hatched: 'Воно вилупилося!',
      hatchRow: (_state, done, total) => `Ескіз кадру ${done} з ${total}…`,
      hatchComposing: 'Збираємо все докупи…',
      hatchSaving: 'Майже готово…',
      namePlaceholder: 'Дайте ім’я улюбленцю',
      staleBackend: 'Оновіть OpenAmer, щоб створювати улюбленців.',
      backgroundHint: 'Можна закрити — OpenAmer повідомить, коли все буде готово.',
      slowProviderHint: 'Це може тривати кілька хвилин',
      remix: 'Ремікс',
      remixConfirmTitle: 'Зробити ремікс цього варіанту?',
      remixConfirmBody: 'Це створить новий набір варіантів на основі цього. Це може тривати кілька хвилин.',
      genericError: 'Не вдалося згенерувати — спробуйте ще раз або виберіть підказку.',
      referenceImageTooLarge: 'Референсне зображення завелике. Використовуйте файл до 16 МБ.',
      referenceImageInvalid: 'Не вдалося прочитати це референсне зображення. Спробуйте PNG, JPG, WebP або GIF.',
      adopt: 'Застосувати',
      startOver: 'Почати спочатку'
    },
    installTheme: {
      title: 'Установити тему…',
      pageTitle: 'Установити тему',
      placeholder: 'Пошук у VS Code Marketplace...',
      loading: 'Пошук у Marketplace...',
      error: 'Не вдалося зв’язатися з Marketplace.',
      empty: 'Немає відповідних тем.',
      install: 'Установити',
      installing: 'Установлення...',
      installed: 'Установлено',
      installs: count => `${count} встановлень`
    },
    settingsFields: 'Поля налаштувань',
    mcpServers: 'Сервери MCP',
    archivedChats: 'Архівовані чати',
    sections: {
      maintenance: 'Обслуговування',
      sessions: 'Сесії',
      system: 'Система',
      usage: 'Використання'
    },
    sectionDescriptions: {
      maintenance: "Діагностика, резервні копії, куратор і дані пам'яті",
      sessions: 'Пошук і керування сеансами',
      system: 'Статус, журнали й системні дії',
      usage: 'Токени, витрати й активність навичок у часі'
    },
    nav: {
      newChat: {
        title: 'Новий сеанс',
        detail: 'Почати новий сеанс'
      },
      settings: {
        title: 'Налаштування',
        detail: 'Налаштувати OpenAmer desktop'
      },
      skills: {
        title: 'Можливості',
        detail: 'Навички, інструменти й сервери MCP'
      },
      messaging: {
        title: 'Повідомлення',
        detail: 'Налаштувати Telegram, Slack, Discord та інші'
      },
      artifacts: {
        title: 'Артефакти',
        detail: 'Переглянути створені результати'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панель сеансів',
        detail: 'Пошук, закріплення й керування сеансами'
      },
      system: {
        title: 'Панель системи',
        detail: 'Статус шлюзу, журнали, перезапуск/оновлення'
      },
      usage: {
        title: 'Панель використання',
        detail: 'Токени, витрати й активність навичок'
      }
    },
    providerNavigate: 'Навігація',
    providerSessions: 'Сесії',
    refresh: 'Оновити',
    refreshing: 'Оновлення...',
    noResults: 'Немає відповідних результатів.',
    pinSession: 'Закріпити сесію',
    unpinSession: 'Відкріпити сесію',
    exportSession: 'Експортувати сесію',
    deleteSession: 'Видалити сесію',
    noSessions: 'Сесій ще немає.',
    gatewayRunning: 'Шлюз повідомлень працює',
    gatewayStopped: 'Шлюз повідомлень зупинено',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активні сесії ${count}`,
    restartGateway: 'Перезапустити шлюз',
    gatewayRestartFailed: 'Не вдалося перезапустити шлюз.',
    updateOpenAmer: 'Оновити OpenAmer',
    actionRunning: 'працює',
    actionDone: 'готово',
    actionFailed: 'не вдалося',
    actionStartedWaiting: 'Дію розпочато, очікування статусу...',
    loadingStatus: 'Завантаження статусу...',
    recentLogs: 'Останні журнали',
    noLogs: 'Журнали ще не завантажено.',
    days: count => `${count}д`,
    statSessions: 'Сеанси',
    statApiCalls: 'Виклики API',
    statTokens: 'Токени вх./вих.',
    statCost: 'Орієнт. вартість',
    actualCost: cost => `фактично ${cost}`,
    loadingUsage: 'Завантаження використання...',
    noUsage: period => `Немає використання за останні ${period} днів.`,
    retry: 'Повторити',
    dailyTokens: 'Токени за день',
    input: 'вхідні',
    output: 'вихідні',
    noDailyActivity: 'Немає щоденної активності.',
    topModels: 'Топ-моделі',
    noModelUsage: 'Використання моделей ще немає.',
    topSkills: 'Топ навички',
    noSkillActivity: 'Ще немає активності навичок.',
    actions: count => `${count} дій`,
    logFile: 'Файл журналу',
    logLevel: 'Рівень',
    logSearchPlaceholder: 'Фільтрувати рядки журналу...',
    maintenance: {
      runOps: 'Діагностика',
      doctor: 'Запустити перевірку',
      doctorDesc: 'Перевірити стан інсталяції, конфігурації та провайдерів',
      securityAudit: 'Аудит безпеки',
      securityAuditDesc: 'Сканувати конфігурацію та навички на ризиковані параметри',
      backup: 'Створити резервну копію',
      backupDesc: 'Заархівувати конфігурацію, спогади, навички та сеанси',
      debugShare: 'Обмін даними налагодження',
      debugShareDesc: 'Завантажте відредагований звіт + журнали, отримайте посилання (автовидалення через 6 год)',
      debugShareRunning: 'Завантаження звіту про налагодження...',
      debugShareLinks: 'Посилання для обміну',
      debugShareFailed: 'Не вдалося надіслати дані налагодження',
      copyLink: 'Копіювати посилання',
      linkCopied: 'Посилання скопійовано',
      curator: 'Куратор навичок',
      curatorDesc: 'Фоновий огляд, що архівує застарілі навички, створені агентом',
      curatorPaused: 'Призупинено',
      curatorActive: 'Активно',
      curatorDisabled: 'Вимкнено',
      curatorLastRun: when => `Останній запуск ${when}`,
      curatorNeverRan: 'Не запускалося',
      pause: 'Призупинити',
      resume: 'Відновити',
      runNow: 'Запустити зараз',
      memoryData: 'Дані пам’яті',
      memoryDataDesc: 'Вбудовані файли пам’яті, що додаються до кожного сеансу',
      memoryProvider: name => `Активний постачальник: ${name}`,
      builtinMemory: 'вбудований',
      memoryFile: 'Пам’ять агента (MEMORY.md)',
      userFile: 'Профіль користувача (USER.md)',
      bytes: size => size,
      empty: 'порожньо',
      resetMemory: 'Скинути пам’ять',
      resetUser: 'Скинути профіль',
      resetAll: 'Скинути обидва',
      resetConfirm: target => `Видалити ${target}? Цю дію не можна скасувати.`,
      resetDone: files => `Видалено ${files}.`,
      resetFailed: 'Не вдалося скинути пам’ять',
      actionStarted: name => `${name} запущено — стеження за журналом...`,
      actionFailed: name => `${name} не вдалося запустити`,
      running: 'Працює...',
      viewLog: 'Журнал дій'
    }
  },
  messaging: {
    search: 'Пошук повідомлень...',
    loading: 'Завантаження платформ обміну повідомленнями...',
    loadFailed: 'Не вдалося завантажити платформи обміну повідомленнями',
    states: {
      connected: 'Підключено',
      connecting: 'Підключення',
      disabled: 'Вимкнено',
      fatal: 'Помилка',
      gateway_stopped: 'Шлюз обміну повідомленнями зупинено',
      not_configured: 'Потрібне налаштування',
      pending_restart: 'Потрібен перезапуск',
      retrying: 'Повторна спроба',
      startup_failed: 'Помилка запуску'
    },
    unknown: 'Невідомо',
    hintPendingRestart: 'Перезапустіть шлюз з панелі стану, щоб застосувати цю зміну.',
    hintGatewayStopped: 'Запустіть шлюз зі смуги стану, щоб підключитися.',
    credentialsSet: 'Дані доступу задано',
    needsSetup: 'Потрібне налаштування',
    gatewayStopped: 'Шлюз обміну повідомленнями зупинено',
    getCredentials: 'Отримати дані доступу',
    openSetupGuide: 'Відкрити посібник з налаштування',
    required: "Обов'язково",
    recommended: 'Рекомендовано',
    advanced: count => `Додатково (${count})`,
    noTokenNeeded: 'Цій платформі тут не потрібен токен. Скористайтеся посібником вище, потім увімкніть її нижче.',
    enabled: 'Увімкнено',
    disabled: 'Вимкнено',
    unsavedChanges: 'Незбережені зміни',
    saving: 'Збереження...',
    saveChanges: 'Зберегти зміни',
    saved: 'Збережено',
    replaceValue: 'Замінити поточне значення',
    openDocs: 'Відкрити документацію',
    clearField: key => `Очистити ${key}`,
    enableAria: name => `Увімкнути ${name}`,
    disableAria: name => `Вимкнути ${name}`,
    platformEnabled: name => `${name} увімкнено`,
    platformDisabled: name => `${name} вимкнено`,
    restartToApply: 'Зміна набуде чинності після перезапуску шлюзу.',
    setupSaved: name => `Налаштування ${name} збережено`,
    restartToReconnect: 'Нові облікові дані набудуть чинності після перезапуску шлюзу.',
    keyCleared: key => `${key} очищено`,
    setupUpdated: name => `Налаштування ${name} оновлено.`,
    failedUpdate: name => `Не вдалося оновити ${name}`,
    failedSave: name => `Не вдалося зберегти ${name}`,
    failedClear: key => `Не вдалося очистити ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Створіть бота через @BotFather, потім вставте отриманий токен.',
        placeholder: 'Вставте токен Telegram-бота'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Дозволені ID користувачів Telegram',
        help: 'Рекомендовано. Числові ID, розділені комами, від @userinfobot. Без цього будь-хто може писати вашому боту в приватні повідомлення.'
      },
      TELEGRAM_PROXY: {
        label: 'URL проксі',
        help: 'Потрібно лише в мережах, де Telegram заблоковано.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Створіть застосунок у Discord Developer Portal, додайте бота, потім вставте його токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Дозволені ID користувачів Discord',
        help: 'Рекомендовано. ID користувачів Discord через кому.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Стиль відповідей',
        help: 'first, all або off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дозволити всіх користувачів Discord',
        help: 'Лише для розробки. Якщо true, будь-хто може писати боту в DM без списку дозволених.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID домашнього каналу',
        help: 'Канал, куди бот надсилає проактивні повідомлення (вивід cron, нагадування).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Назва домашнього каналу',
        help: 'Відображувана назва домашнього каналу в журналах і статусі.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Дозволити всіх користувачів iMessage',
        help: 'Якщо true, пропускати список дозволених BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Дозволити всіх користувачів Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Домашній канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Дозволити всіх користувачів QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Домашній канал QQ',
        help: 'Типовий канал або група для доставки cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Назва домашнього каналу QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен бота Slack',
        help: 'Використовуйте токен бота з OAuth & Permissions після встановлення застосунку Slack.',
        placeholder: 'Вставте токен бота Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен застосунку Slack',
        help: 'Використайте токен рівня застосунку, потрібний для Socket Mode.',
        placeholder: 'Вставте токен застосунку Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Дозволені ідентифікатори користувачів Slack',
        help: 'Рекомендовано. Ідентифікатори користувачів Slack через кому.'
      },
      MATTERMOST_URL: {
        label: 'URL сервера',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен бота'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Дозволені ідентифікатори користувачів',
        help: 'Рекомендовано. Ідентифікатори користувачів Mattermost через кому.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL домашнього сервера',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен доступу'
      },
      MATRIX_USER_ID: {
        label: 'Ідентифікатор користувача бота',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дозволені ідентифікатори користувачів Matrix',
        help: 'Рекомендовано. Ідентифікатори користувачів у форматі @user:server через кому.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL мосту Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL запущеного REST-моста signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Номер телефону',
        help: 'Номер, зареєстрований у вашому мості signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Дозволені користувачі Signal',
        help: 'Рекомендовано. Ідентифікатори Signal через кому.'
      },
      WHATSAPP_ENABLED: {
        label: 'Увімкнути міст WhatsApp',
        help: 'Встановлюється автоматично перемикачем нижче. Не змінюйте, якщо не знаєте, що це потрібно.'
      },
      WHATSAPP_MODE: {
        label: 'Режим моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Дозволені користувачі WhatsApp',
        help: 'Рекомендовано. Номери телефонів або ідентифікатори WhatsApp через кому.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Пошук вебхуків...',
    loading: 'Завантаження вебхуків...',
    loadFailed: 'Не вдалося завантажити вебхуки',
    subscriptions: (count: number) => `Підписки (${count})`,
    hint: 'Зміни підписок застосовуються гарячим перезавантаженням, коли приймач запущено. Вимкнені підписки відхиляють вхідні події.',
    empty: 'Підписок на вебхуки ще немає.',
    disabledTitle: 'Приймач вебхуків вимкнено',
    disabledBody:
      'Вебхуки — це окрема платформа шлюзу. Увімкніть їх тут, щоб приймати вхідні HTTP-події; канали чату потрібні лише тоді, коли підписка доставляє в Telegram, Discord, Slack або інший канал.',
    enable: 'Увімкнути вебхуки',
    enabling: 'Увімкнення...',
    enabled: (name: string) => `Увімкнено: "${name}"`,
    disabled: (name: string) => `Вимкнено: "${name}"`,
    enableRow: 'Увімкнути',
    disableRow: 'Вимкнути',
    delete: 'Видалити',
    deleting: 'Видалення...',
    deleted: 'Вебхук видалено',
    deleteTitle: 'Видалити вебхук',
    deleteDescPrefix: 'Це назавжди видалить ',
    deleteDescSuffix: '. Цю дію неможливо скасувати.',
    deleteFailed: (name: string) => `Не вдалося видалити "${name}"`,
    toggleFailed: (name: string) => `Не вдалося оновити "${name}"`,
    newSubscription: 'Нова підписка',
    restarting: 'Шлюз перезапускається...',
    restartNeeded: 'Вебхуки увімкнено, але шлюз усе ще потрібно перезапустити, перш ніж приймач зможе вийти онлайн.',
    restartGateway: 'Перезапустити шлюз',
    restartingGateway: 'Перезапуск...',
    restartFailed: (detail: string) => `Не вдалося перезапустити шлюз${detail}`,
    enabledRestarting: 'Вебхуки увімкнено; шлюз перезапускається...',
    all: '(усі)',
    deliverOnly: 'лише доставка',
    createdTitle: 'Підписку створено',
    createdSecretHint: 'Скопіюйте секрет зараз — він показується лише один раз.',
    webhookUrl: 'URL вебхука',
    secretOnce: 'Секрет (показується один раз)',
    done: 'Готово',
    fieldName: 'Назва',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Опис',
    fieldDescriptionPlaceholder: 'Що робить цей вебхук (необов’язково)',
    fieldEvents: 'Події',
    fieldEventsPlaceholder: 'через кому; залиште порожнім для всіх',
    fieldSkills: 'Навички',
    fieldSkillsPlaceholder: 'назви навичок через кому (необов’язково)',
    fieldDeliver: 'Куди доставляти',
    fieldDeliverOnly: 'Доставляти лише дані',
    fieldPrompt: 'Запит',
    fieldPromptPlaceholder: 'Інструкції для агента, коли спрацьовує цей вебхук (необов’язково)',
    nameRequired: 'Потрібна назва',
    create: 'Створити',
    creating: 'Створення...',
    created: 'Створено',
    createFailed: (detail: string) => `Не вдалося створити: ${detail}`,
    copy: 'Копіювати',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ел. пошта',
      github_comment: 'Коментар GitHub'
    }
  },
  profiles: {
    close: 'Закрити профілі',
    nameHint: 'Малі літери, цифри, дефіси та підкреслення. Має починатися з літери або цифри.',
    title: 'Профілі',
    count: count => `${count} ${count === 1 ? 'профіль' : 'профілі'}`,
    search: 'Пошук профілів...',
    loading: 'Завантаження профілів...',
    newProfile: 'Новий профіль',
    allProfiles: 'Усі профілі',
    showAllProfiles: 'Показати всі профілі',
    switchToProfile: name => `Перемкнути на ${name}`,
    manageProfiles: 'Керувати профілями…',
    actionsFor: name => `Дії для ${name}`,
    color: 'Колір…',
    colorFor: name => `Колір для ${name}`,
    setColor: color => `Задати колір ${color}`,
    autoColor: 'Авто',
    noProfiles: 'Профілів ще немає.',
    selectPrompt: 'Виберіть профіль, щоб переглянути його деталі.',
    refresh: 'Оновити профілі',
    refreshing: 'Оновлення профілів',
    default: 'типовий',
    skills: count => `${count} ${count === 1 ? 'навичка' : 'навички'}`,
    env: 'середовище',
    defaultBadge: 'Типовий',
    rename: 'Перейменувати',
    renameMenu: 'Перейменувати…',
    editSoul: 'Редагувати SOUL.md…',
    copySetup: 'Копіювати налаштування',
    copying: 'Копіювання...',
    modelLabel: 'Модель',
    skillsLabel: 'Навички',
    notSet: 'Не задано',
    soulDesc: 'Системний запит і інструкції персони, вбудовані в цей профіль.',
    soulOptional: "необов'язково",
    soulPlaceholder: mode => `Системний запит / персона для цього профілю.
Залиште поле порожнім, щоб зберегти стандартне значення ${mode}.`,
    soulPlaceholderCloned: 'клоновано',
    soulPlaceholderEmpty: 'порожньо',
    unsavedChanges: 'Незбережені зміни',
    loadingSoul: 'Завантаження SOUL.md...',
    emptySoul: 'Порожній SOUL.md — почніть писати персону...',
    saving: 'Збереження...',
    saveSoul: 'Зберегти SOUL.md',
    deleteTitle: 'Видалити профіль?',
    deleteDescPrefix: 'Це видалить ',
    deleteDescMid: ' і видалить його ',
    deleteDescSuffix: ' каталог. Цю дію не можна скасувати.',
    deleting: 'Видалення...',
    createDesc: 'Профілі — це незалежні середовища OpenAmer: окремі конфігурація, навички й SOUL.md.',
    nameLabel: 'Назва',
    cloneFrom: 'Клонувати з',
    cloneFromNone: 'Немає (порожньо)',
    cloneFromDesc: 'Копіює конфігурацію, навички та SOUL.md з вибраного вихідного профілю.',
    cloneFromDefault: 'Клонувати з типового',
    cloneFromDefaultDesc: 'Копіювати конфігурацію, навички та SOUL.md з вашого типового профілю.',
    invalidName: hint => `Неприпустима назва. ${hint}`,
    nameRequired: "Назва обов'язкова.",
    creating: 'Створення...',
    createAction: 'Створити профіль',
    renameTitle: 'Перейменувати профіль',
    renameDescPrefix: 'Перейменування оновлює каталог профілю та всі скрипти-обгортки в ',
    renameDescSuffix: '.',
    newNameLabel: 'Нова назва',
    renaming: 'Перейменування...',
    created: 'Профіль створено',
    renamed: 'Профіль перейменовано',
    deleted: 'Профіль видалено',
    setupCopied: 'Команду налаштування скопійовано',
    soulSaved: 'SOUL.md збережено',
    failedLoad: 'Не вдалося завантажити профілі',
    failedDelete: 'Не вдалося видалити профіль',
    failedCopy: 'Не вдалося скопіювати команду налаштування',
    failedLoadSoul: 'Не вдалося завантажити SOUL.md',
    failedSaveSoul: 'Не вдалося зберегти SOUL.md',
    failedCreate: 'Не вдалося створити профіль',
    failedRename: 'Не вдалося перейменувати профіль'
  },
  cron: {
    close: 'Закрити cron',
    title: 'Заплановані завдання',
    count: count => `${count} ${count === 1 ? 'завдання' : 'завдання'}`,
    search: 'Пошук завдань cron...',
    loading: 'Завантаження завдань cron...',
    states: {
      enabled: 'увімкнено',
      scheduled: 'заплановано',
      running: 'виконується',
      paused: 'призупинено',
      disabled: 'вимкнено',
      error: 'помилка',
      completed: 'завершено'
    },
    deliveryLabels: {
      local: 'Цей комп’ютер',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Ел. пошта'
    },
    scheduleLabels: {
      daily: 'Щодня',
      weekdays: 'Будні',
      weekly: 'Щотижня',
      monthly: 'Щомісяця',
      hourly: 'Щогодини',
      'every-15-minutes': 'Кожні 15 хвилин',
      custom: 'Власний'
    },
    scheduleHints: {
      daily: 'Щодня о 9:00',
      weekdays: 'З понеділка по п’ятницю о 9:00',
      weekly: 'Щопонеділка о 9:00',
      monthly: 'Першого дня кожного місяця о 9:00',
      hourly: 'На початку кожної години',
      'every-15-minutes': 'Кожні 15 хвилин',
      custom: 'Синтаксис Cron або природна мова'
    },
    days: {
      '0': 'Неділя',
      '1': 'Понеділок',
      '2': 'Вівторок',
      '3': 'Середа',
      '4': 'Четвер',
      '5': 'П’ятниця',
      '6': 'Субота',
      '7': 'Неділя'
    },
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Щодня о ${time}`,
    weekdaysAt: time => `По буднях о ${time}`,
    everyDayOfWeekAt: (day, time) => `Кожні ${day} о ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Щомісяця ${dayOfMonth}-го о ${time}`,
    topOfHour: 'На початку кожної години',
    everyHourAt: minute => `Щогодини о :${minute}`,
    newCron: 'Новий cron',
    emptyDescNew:
      'Заплануйте виконання запиту за cron-виразом. OpenAmer виконає його й надішле результати до обраного вами призначення.',
    emptyDescSearch: 'Спробуйте ширший пошуковий запит.',
    emptyTitleNew: 'Запланованих завдань ще немає',
    emptyTitleSearch: 'Збігів немає',
    last: 'Останній:',
    next: 'Наступний:',
    noRuns: 'Запусків ще немає',
    manage: 'Керувати',
    showRuns: 'Показати запуски',
    hideRuns: 'Приховати запуски',
    runHistory: 'Історія запусків',
    actionsFor: title => `Дії для ${title}`,
    actionsTitle: 'Дії з Cron-завданням',
    resume: 'Відновити Cron',
    pause: 'Призупинити Cron',
    resumeTitle: 'Відновити',
    pauseTitle: 'Призупинити',
    triggerNow: 'Запустити зараз',
    edit: 'Редагувати Cron',
    deleteTitle: 'Видалити Cron-завдання?',
    deleteDescPrefix: 'Це видалить ',
    deleteDescSuffix: ' назавжди. Воно негайно припинить запускатися.',
    deleting: 'Видалення...',
    resumed: 'Cron відновлено',
    paused: 'Cron призупинено',
    triggered: 'Cron запущено',
    deleted: 'Cron видалено',
    created: 'Cron створено',
    updated: 'Cron оновлено',
    failedLoad: 'Не вдалося завантажити cron-завдання',
    failedUpdate: 'Не вдалося оновити cron-завдання',
    failedTrigger: 'Не вдалося запустити cron-завдання',
    failedDelete: 'Не вдалося видалити cron-завдання',
    failedSave: 'Не вдалося зберегти cron-завдання',
    editTitle: 'Редагувати cron-завдання',
    createTitle: 'Нове cron-завдання',
    editDesc: 'Оновіть розклад, підказку або ціль доставки. Зміни застосуються під час наступного запуску.',
    createDesc:
      'Заплануйте автоматичний запуск підказки. Використовуйте синтаксис cron або природну фразу, як-от "кожні 15 хвилин".',
    nameLabel: 'Назва',
    namePlaceholder: 'Ранковий брифінг',
    promptLabel: 'Підказка',
    promptPlaceholder: 'Підсумуйте мої непрочитані гілки Slack і надішліть мені топ-5 електронною поштою...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Доставити до',
    deliverNeedsHomeChannel: 'спочатку встановіть домашній канал',
    modelLabel: 'Модель',
    modelDefault: 'Типово (глобальна модель)',
    customScheduleLabel: 'Власний розклад',
    customPlaceholder: '0 9 * * * або будні о 9:00',
    customHint: 'Cron-вираз або фрази на кшталт "щогодини" чи "будні о 9:00".',
    optional: "Необов'язково",
    promptRequired: 'Потрібен запит.',
    promptScheduleRequired: 'Потрібні запит і розклад.',
    scheduleRequired: 'Потрібен розклад.',
    scriptOnlyEditHint: 'Завдання лише зі скриптом (без AI-запиту). ID завдання:',
    saveChanges: 'Зберегти зміни',
    createAction: 'Створити cron',
    tabs: {
      jobs: 'Завдання',
      blueprints: 'Шаблони'
    },
    blueprints: {
      tab: 'Шаблони',
      startFrom: 'Почати з',
      custom: 'Власний',
      subtitle: 'Готові автоматизації',
      dialogDesc: 'Заповніть деталі й заплануйте.',
      scheduleIt: 'Запланувати',
      scheduling: 'Планування...',
      scheduled: 'Шаблон заплановано',
      loading: 'Завантаження шаблонів...',
      failedLoad: 'Не вдалося завантажити шаблони',
      emptyTitle: 'Немає доступних шаблонів',
      emptyDesc: 'На цьому бекенді немає доступних шаблонів автоматизації.'
    },
    runOk: 'Гаразд',
    runFailed: 'Не вдалося'
  },
  artifacts: {
    search: 'Пошук артефактів...',
    refresh: 'Оновити артефакти',
    refreshing: 'Оновлення артефактів',
    indexing: 'Індексування останніх артефактів сеансу',
    tabAll: 'Усі',
    tabImages: 'Зображення',
    tabFiles: 'Файли',
    tabLinks: 'Посилання',
    noArtifactsTitle: 'Артефактів не знайдено',
    noArtifactsDesc: 'Створені зображення та файлові результати з’являться тут, коли сеанси їх створять.',
    failedLoad: 'Не вдалося завантажити артефакти',
    openFailed: 'Не вдалося відкрити',
    itemsImage: 'зображення',
    itemsLink: 'посилання',
    itemsFile: 'файли',
    itemsGeneric: 'елементи',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} з ${total}`,
    goToPage: (itemLabel, page) => `Перейти до ${itemLabel} сторінки ${page}`,
    colTitleLink: 'Заголовок посилання',
    colTitleFile: 'Назва',
    colTitleDefault: 'Заголовок / назва',
    colLocationLink: 'URL',
    colLocationFile: 'Шлях',
    colLocationDefault: 'Розташування',
    colSession: 'Сеанс',
    kindImage: 'зображення',
    kindFile: 'файл',
    kindLink: 'посилання',
    chat: 'Чат',
    copyUrl: 'Копіювати URL',
    copyPath: 'Копіювати шлях'
  },
  sidebar: {
    nav: {
      'new-session': 'Новий сеанс',
      skills: 'Можливості',
      messaging: 'Обмін повідомленнями',
      artifacts: 'Артефакти'
    },
    searchAria: 'Пошук сеансів',
    searchPlaceholder: 'Пошук сеансів…',
    clearSearch: 'Очистити пошук',
    noMatch: query => `Немає сеансів, що відповідають “${query}”.`,
    results: 'Результати',
    pinned: 'Закріплені',
    sessions: 'Сесії',
    cronJobs: 'Cron-завдання',
    groupAriaGrouped: 'Показувати сесії одним списком',
    groupAriaUngrouped: 'Групувати сесії за робочим простором',
    showProjects: 'Показувати проєкти',
    showSessions: 'Показувати сесії',
    groupTitleGrouped: 'Розгрупувати сесії',
    groupTitleUngrouped: 'Групувати за робочим простором',
    allPinned: 'Усе тут закріплено. Відкріпіть чат, щоб показати його в недавніх.',
    shiftClickHint: 'Shift-клік на чаті, щоб закріпити',
    noWorkspace: 'Немає робочого простору',
    noProject: 'Немає проєкту',
    projectEmpty: 'Ще немає сесій',
    noSessions: 'Ще немає сесій',
    projects: {
      sectionLabel: 'Проєкти',
      newButton: 'Новий проєкт',
      createTitle: 'Новий проєкт',
      createDesc: 'Назвіть робочий простір і додайте одну або кілька папок.',
      renameTitle: 'Перейменувати проєкт',
      addFolderTitle: 'Додати теку',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Теки',
      ideaLabel: 'Ідея',
      ideaPlaceholder: 'Про що цей проєкт? (зберігається в IDEA.md)',
      ideaGenerate: 'Згенерувати ідею',
      ideaGenerating: 'Генерування…',
      ideaShuffle: 'Перемішати шаблони',
      noFolders: 'Теки ще не додано.',
      addFolder: 'Додати теку',
      primaryBadge: 'основна',
      removeFolder: 'Видалити',
      create: 'Створити',
      menu: 'Дії проєкту',
      menuRename: 'Перейменувати',
      menuAppearance: 'Вигляд',
      noColor: 'Без кольору',
      menuAddFolder: 'Додати теку',
      menuSetActive: 'Зробити активною',
      menuDelete: 'Видалити',
      reveal: 'Показати в папці',
      copyPath: 'Копіювати шлях',
      removeFromSidebar: 'Сховати з бічної панелі',
      createFailed: 'Не вдалося створити проєкт',
      staleBackend:
        'Оновіть бекенд OpenAmer, щоб створювати проєкти — ваш бекенд старіший за цю програму (Налаштування → Оновлення → Бекенд).',
      deleteConfirm:
        'Це видаляє збережений проєкт з OpenAmer. Файли, репозиторії git і робочі дерева залишаються без змін.',
      startWork: 'Нове робоче дерево',
      newWorktreeTitle: 'Нове робоче дерево',
      newWorktreeDesc: 'Назвіть гілку для цього робочого дерева.',
      branchPlaceholder: 'напр. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Пошук гілок…',
      baseBranchNone: 'Гілок не знайдено',
      startWorkFailed: 'Не вдалося створити робоче дерево',
      convertBranch: 'Перетворити гілку…',
      convertBranchTitle: 'Перетворити гілку',
      convertBranchDesc: 'Відкривайте вилучені гілки або створіть робоче дерево для вільної гілки.',
      convertBranchPlaceholder: 'Пошук гілок…',
      convertBranchInstead: 'Перетворити наявну гілку',
      branchOpenExisting: 'відкрити',
      branchSwitchHome: 'Перемкнути на головну',
      branchCreateWorktree: 'Нове робоче дерево',
      branchesLoading: 'Завантаження гілок…',
      noBranches: 'Гілок не знайдено',
      removeWorktree: 'Видалити робоче дерево',
      removeWorktreeFailed: 'Не вдалося видалити робоче дерево (незакомічені зміни?)',
      removeWorktreeConfirm:
        'Видалити його з git (видаляє каталог робочого дерева; гілка залишається) або просто сховати смугу з бічної панелі й залишити робоче дерево на диску.',
      removeWorktreeDirty:
        'Це робоче дерево має незакомічені зміни. Примусово видалити його (відкине ці зміни) або просто сховати смугу й залишити його на диску.',
      forceRemove: 'Примусово видалити',
      enter: label => `Відкрити ${label}`,
      reorder: label => `Перевпорядкувати ${label}`,
      toggle: label => `Перемкнути сеанси ${label}`,
      back: 'Усі проєкти'
    },
    newSessionIn: label => `Новий сеанс у ${label}`,
    showMoreIn: (count, label) => `Показати ще ${count} у ${label}`,
    loading: 'Завантаження…',
    loadMore: 'Завантажити ще',
    loadCount: step => `Завантажити ще ${step}`,
    row: {
      pin: 'Закріпити',
      unpin: 'Відкріпити',
      copyId: 'Копіювати ID',
      export: 'Експорт',
      branchFrom: 'Відгалузити',
      rename: 'Перейменувати',
      archive: 'Архівувати',
      newWindow: 'Нове вікно',
      hideTabBar: 'Сховати панель вкладок',
      openInNewTab: 'Відкрити в новій вкладці',
      openInSplit: 'Відкрити в розділеному вікні',
      copyIdFailed: 'Не вдалося скопіювати ID сесії',
      actionsFor: title => `Дії для ${title}`,
      sessionActions: 'Дії сесії',
      sessionRunning: 'Сесія виконується',
      needsInput: 'Потрібне ваше введення',
      waitingForAnswer: 'Очікування вашої відповіді',
      finishedUnread: 'Завершено — не прочитано',
      backgroundRunning: 'Фонове завдання виконується',
      handoffOrigin: platform => `Передано від ${platform}`,
      ownedByProfile: profile => `Профіль: ${profile}`,
      renamed: 'Перейменовано',
      renameFailed: 'Не вдалося перейменувати',
      renameTitle: 'Перейменувати сесію',
      renameDesc: "Дайте цьому чату назву, яку легко запам'ятати. Залиште порожнім, щоб очистити.",
      untitledPlaceholder: 'Сесія без назви',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'зараз',
      ageDay: 'д',
      ageHour: 'год',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Раніше сьогодні',
      yesterday: 'Учора',
      thisWeek: 'Раніше цього тижня',
      lastWeek: 'Минулого тижня',
      thisMonth: 'Раніше цього місяця'
    }
  },
  composer: {
    message: 'Повідомлення',
    wakingProfile: profile => `Прокидаємося ${profile}…`,
    placeholderStarting: 'Запуск OpenAmer...',
    placeholderReconnecting: 'Повторне підключення до OpenAmer…',
    placeholderFollowUp: 'Надіслати уточнення',
    newSessionPlaceholders: [
      'Що ми створюємо?',
      'Дайте OpenAmer завдання',
      'Що у вас на думці?',
      'Опишіть, що вам потрібно',
      'За що візьмемося?',
      'Запитайте будь-що',
      'Почніть із мети'
    ],
    followUpPlaceholders: [
      'Надіслати уточнення',
      'Додайте більше контексту',
      'Уточніть запит',
      'Що далі?',
      'Продовжуйте',
      'Розвиньте далі',
      'Змініть або продовжте'
    ],
    startVoice: 'Почати голосову розмову',
    queueMessage: 'Поставити повідомлення в чергу',
    steer: 'Спрямувати поточний запуск',
    stop: 'Зупинити',
    send: 'Надіслати',
    speaking: 'Промовляє',
    transcribing: 'Транскрибує',
    thinking: 'Думаю',
    muted: 'Вимкнено',
    listening: 'Слухаю',
    muteMic: 'Вимкнути мікрофон',
    unmuteMic: 'Увімкнути мікрофон',
    stopListening: 'Припинити слухати й надіслати',
    stopShort: 'Зупинити',
    endConversation: 'Завершити голосову розмову',
    endShort: 'Завершити',
    stopDictation: 'Зупинити диктування',
    transcribingDictation: 'Розпізнаю диктування',
    voiceDictation: 'Голосове диктування',
    speakReplies: 'Читати відповіді вголос',
    stopSpeakingReplies: 'Зупинити читання відповідей уголос',
    lookupLoading: 'Шукаю…',
    lookupNoMatches: 'Збігів немає.',
    lookupTry: 'Спробуйте',
    lookupOr: 'або',
    commonCommands: 'Поширені команди',
    hotkeys: 'Гарячі клавіші',
    helpFooter: 'відкриває повну панель · backspace закриває',
    commandDescs: {
      '/help': 'повний список команд + гарячих клавіш',
      '/clear': 'почати новий сеанс',
      '/resume': 'продовжити попередній сеанс',
      '/details': 'керувати рівнем деталізації транскрипту',
      '/copy': 'копіювати виділене або останнє повідомлення асистента',
      '/quit': 'вийти з OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'посилання на файли, теки, URL-адреси, git',
      'composer.slash': 'палітра слеш-команд',
      'composer.help': 'ця коротка довідка (delete — закрити)',
      'composer.sendNewline': 'надіслати · Shift+Enter — новий рядок',
      'composer.sendQueued': 'надіслати наступний хід із черги',
      'keybinds.openPanel': 'усі комбінації клавіш',
      'composer.cancel': 'закрити поповер · скасувати запуск',
      'composer.history': 'перемикати поповер / історію'
    },
    attachUrlTitle: 'Прикріпити URL-адресу',
    attachUrlDesc: 'OpenAmer завантажить сторінку й додасть її як контекст для цього ходу.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Вкажіть повну URL-адресу, напр. ',
    attach: 'Прикріпити',
    queued: count => `${count} У черзі`,
    queuedPaused: count => `${count} У черзі — призупинено`,
    attachmentOnly: 'Репліка лише з вкладенням',
    emptyTurn: 'Порожня репліка',
    attachments: count => `${count} ${count === 1 ? 'вкладення' : 'вкладення'}`,
    editingInComposer: 'Редагування в полі введення',
    editingQueuedInComposer: 'Редагування репліки з черги в полі введення',
    queueEdit: 'Редагувати',
    queueSendNext: 'Далі',
    queueSend: 'Надіслати',
    queueDelete: 'Видалити',
    queueResume: 'Продовжити',
    queueResumeTip: 'Призупинено через «Стоп» — відновити надсилання реплік у черзі',
    queueStuckTitle: 'Повідомлення з черги не надіслано',
    queueStuckBody:
      'Репліку з черги постійно не вдавалося надіслати. Вона досі в черзі — спробуйте надіслати її ще раз.',
    previewUnavailable: 'Попередній перегляд недоступний',
    previewLabel: label => `Переглянути ${label}`,
    couldNotPreview: label => `Не вдалося переглянути ${label}`,
    removeAttachment: label => `Видалити ${label}`,
    dictating: 'Диктування',
    preparingAudio: 'Підготовка аудіо',
    speakingResponse: 'Озвучування відповіді',
    readingAloud: 'Читання вголос',
    themeSuggestions: 'Пропозиції тем оформлення',
    noMatchingThemes: 'Немає відповідних тем.',
    themeTryPre: 'Спробуйте ',
    themeTryPost: '.',
    attachLabel: 'Прикріпити',
    files: 'Файли…',
    folder: 'Папка…',
    images: 'Зображення…',
    pasteImage: 'Вставити зображення',
    url: 'URL…',
    promptSnippets: 'Фрагменти запитів…',
    tipPre: 'Порада: введіть ',
    tipPost: ' щоб посилатися на файли в тексті.',
    snippetsTitle: 'Фрагменти запитів',
    snippetsDesc: 'Виберіть початковий запит, щоб вставити його в поле введення.',
    dropFiles: 'Перетягніть файли, щоб прикріпити',
    dropSession: 'Перетягніть, щоб прив’язати цей чат',
    snippets: {
      codeReview: {
        label: 'Огляд коду',
        description: 'Перевірте поточну зміну на регресії, пропущені граничні випадки й відсутні тести.',
        text: 'Перевірте це на помилки, регресії та відсутні тести.'
      },
      implementationPlan: {
        label: 'План реалізації',
        description: 'Опишіть підхід перед написанням коду, щоб diff залишався цілеспрямованим.',
        text: 'Будь ласка, складіть стислий план реалізації перед зміною коду.'
      },
      explainThis: {
        label: 'Пояснити це',
        description: 'Розберіть, як працює вибраний код, і надайте посилання на ключові файли.',
        text: 'Будь ласка, поясніть, як це працює, і вкажіть на ключові файли.'
      }
    },
    promptLab: {
      title: 'Лабораторія промптів',
      description: 'Шукайте, переглядайте за темами або зберігайте власні промпти.',
      searchPlaceholder: 'Знайти промпти',
      saved: 'Збережені промпти',
      savedEmpty: 'Ще немає збережених промптів',
      topicsTitle: 'Теми',
      showLess: 'Показати менше',
      showMore: 'Показати більше',
      filterAll: 'Усі',
      filterCore: 'OpenAmer',
      filterOwn: 'Мої',
      empty: 'Немає відповідних промптів',
      emptyHint: 'Виберіть іншу тему або очистіть пошук.',
      newPrompt: 'Новий промпт',
      newPromptTitle: 'Назва',
      newPromptBody: 'Текст промпту з [заповнювачами]',
      savePrompt: 'Зберегти промпт',
      cancelPrompt: 'Скасувати',
      bookmark: 'Додати промпт у закладки',
      unsavePrompt: 'Видалити закладку',
      removePrompt: 'Видалити промпт',
      suggestedByCore: 'Запропоновано OpenAmer',
      createdByYou: 'Створено вами',
      insertHint: 'на промпті вставляє його в поле введення',
      topics: {
        analyze: 'Аналізувати',
        ask: 'Запитати',
        assist: 'Допомогти',
        followUp: 'Уточнення',
        code: 'Код',
        create: 'Створити',
        edit: 'Редагувати',
        learn: 'Навчитися',
        optimize: 'Оптимізувати',
        personalize: 'Персоналізувати',
        prepare: 'Підготувати',
        troubleshoot: 'Діагностувати'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Порівняйте AI-аналіз із ручним аналізом для [purpose]: сильні сторони, сліпі зони та який метод кращий у якому випадку.',
          title: 'Порівняти AI з ручним аналізом'
        },
        'compare-options': {
          body: 'Наведіть переваги та недоліки [Option A] і [Option B] для [project] за однаковими критеріями, а потім рекомендуйте один із них із обґрунтуванням.',
          title: 'Зважити варіанти A і B'
        },
        'compare-history': {
          body: 'Порівняйте, як [projects or approaches] показали себе за [time range], і сформулюйте висновки, які залишаються актуальними.',
          title: 'Порівняти минулі результати'
        },
        'summarize-differences': {
          body: 'Підсумуйте ключові відмінності між [tool 1] і [tool 2] для [use case] у вигляді таблиці: можливості, вартість, зусилля, ризик.',
          title: 'Підсумувати відмінності інструментів'
        },
        'root-cause': {
          body: 'Проаналізуйте [symptom] і відокремте первинну причину від побічного ефекту. Для кожної гіпотези назвіть перевірку, яка б її спростувала.',
          title: 'Відокремити причину від симптому'
        },
        'measure-claim': {
          body: 'Моє твердження: [claim]. Визначте точне вимірювання, яке доведе або спростує його, потім виконайте його та наведіть число.',
          title: 'Перетворити твердження на вимірювання'
        },
        'clarify-scope': {
          body: "Перед тим як реалізувати [task], поставте мені п'ять запитань, відповіді на які найбільше змінили б дизайн.",
          title: 'Уточнити перед розробкою'
        },
        'challenge-assumptions': {
          body: 'Перелічіть усі припущення, які цей план робить щодо [area]. Позначте, які з них підтверджені, а які — здогадки.',
          title: 'Розкрийте приховані припущення'
        },
        'whats-missing': {
          body: 'Чого тут не вистачає, щоб вважати [goal] завершеним? Окремо назвіть прогалини в доказах, тестах, документації та обробці помилок.',
          title: 'Чого все ще не вистачає'
        },
        'decision-record': {
          body: 'Напишіть короткий запис рішення щодо [decision]: контекст, розглянуті варіанти, вибір, наслідки та що б його скасувало.',
          title: 'Напишіть запис рішення'
        },
        'second-opinion': {
          body: 'Дійте як скептичний рецензент [plan or code]. Де, на вашу думку, він зламається першим і яка найдешевша протидія?',
          title: 'Отримайте другу думку'
        },
        'plan-my-day': {
          body: 'Упорядкуйте відкриті задачі в цьому проєкті за впливом і виберіть три речі, які я маю зробити сьогодні, з причиною для кожної.',
          title: 'Сплануйте мій день'
        },
        'summarize-thread': {
          body: 'Підсумуйте цю розмову: ухвалені рішення, відкриті питання та що буде далі. Не більше ніж 150 слів.',
          title: 'Підсумуйте цю гілку'
        },
        'draft-reply': {
          body: 'Складіть чернетку відповіді на [message] моїм голосом: коротко, фактично, без води. Назвіть одне, що мені ще потрібно від них.',
          title: 'Складіть чернетку відповіді'
        },
        checklist: {
          body: 'Перетворіть [goal] на впорядкований чекліст із кроком перевірки для кожного пункту, щоб ніщо не можна було позначити як завершене без доказів.',
          title: 'Перетворіть це на чекліст'
        },
        'meeting-notes': {
          body: 'Перетворіть ці нотатки на задачі з відповідальним і наступним кроком, а потім перелічіть, що залишилося невирішеним.',
          title: 'Нотатки в дії'
        },
        'resume-work': {
          body: 'Прочитайте поточний стан цього проєкту і точно скажіть, де ми зупинилися, що підтверджено та який один наступний крок.',
          title: 'Продовжте з того місця, де ми зупинилися'
        },
        'find-open-todos': {
          body: 'Знайдіть у цьому проєкті TODO, FIXME та незавершені кодові шляхи, а потім упорядкуйте їх за ризиком, якщо залишити без уваги.',
          title: 'Знайдіть незакриті кінці'
        },
        'recap-session': {
          body: 'Підсумуйте останню сесію щодо [topic]: що змінилося на диску, що було лише заявлено і що ще потребує доказу.',
          title: 'Підсумуйте останню сесію'
        },
        'catch-up-changes': {
          body: 'Покажіть, що змінилося в цьому репозиторії з моменту [date or commit], і відокремте зміни поведінки від рефакторингу та форматування.',
          title: 'Ознайомитися зі змінами'
        },
        'restore-context': {
          body: 'Відновіть мій контекст для [task] з репозиторію та нотаток: що він робить, як тестується і де зазвичай ламається.',
          title: 'Відновити мій контекст'
        },
        'code-review': {
          body: 'Перегляньте поточну зміну на регресії, втрачені крайові випадки та відсутні тести. Звітуйте про знахідки за серйозністю, із файлом і рядком.',
          title: 'Огляд коду'
        },
        'implementation-plan': {
          body: 'Напишіть короткий план реалізації перед тим, як чіпати код: файли, порядок змін, ризики та як перевіряється кожен крок.',
          title: 'План реалізації'
        },
        'explain-this': {
          body: 'Поясніть, як це працює, і вкажіть ключові файли: точка входу, потік даних і неочевидна частина.',
          title: 'Пояснити цей код'
        },
        'write-tests': {
          body: 'Напишіть тести, яких бракує цій зміні, зокрема той, що падає до виправлення. Запустіть їх і покажіть вивід.',
          title: 'Написати відсутні тести'
        },
        'find-bug': {
          body: 'Знайдіть, чому виникає [symptom]. Формулюйте по одній гіпотезі, підтверджуйте або відкидайте її вимірюванням, і лише потім змінюйте код.',
          title: 'Знайти помилку'
        },
        'tighten-diff': {
          body: 'Зведіть цю зміну до найменшого діфу, що розв’язує проблему. Перелічіть, що ви б залишили осторонь і чому.',
          title: 'Тримати діф малим'
        },
        'scaffold-feature': {
          body: 'Створіть каркас [feature] від початку до кінця: модель даних, точка входу, тести й документація. Назвіть кожен створений файл.',
          title: 'Створити каркас функції'
        },
        'write-readme': {
          body: 'Напишіть README для цього проєкту: що він робить, як його запустити, як перевірити роботу та відомі обмеження.',
          title: 'Написати README'
        },
        'api-endpoint': {
          body: 'Додайте ендпоінт для [resource]: маршрут, валідація, випадки помилок і тест на кожен випадок. Дотримуйтесь наявних патернів.',
          title: 'Додати ендпоінт'
        },
        'ui-component': {
          body: 'Побудуйте [component] на наявних примітивах: стани завантаження, порожній, помилки й повний, а також доступ з клавіатури.',
          title: 'Створити компонент UI'
        },
        'sample-data': {
          body: 'Згенеруйте реалістичні тестові дані для [entity]: 20 рядків, що виявляють крайові випадки, які має витримати UI.',
          title: 'Згенерувати тестові дані'
        },
        'rename-across': {
          body: 'Перейменуйте [old name] на [new name] скрізь, де це використовується, включно з тестами, документацією та конфігурацією. Покажіть список перед редагуванням.',
          title: 'Перейменувати в кодовій базі'
        },
        'extract-function': {
          body: 'Винесіть [block] в окрему іменовану функцію з тестом. Збережіть поведінку ідентичною та поясніть, чому назва правильна.',
          title: 'Винести функцію'
        },
        'migrate-api': {
          body: 'Переведіть [call site] на [new API]. Перелічіть усі відмінності в поведінці та покрийте кожну тестом.',
          title: 'Перейти на новий API'
        },
        'update-deps': {
          body: 'Оновіть [dependency] до найновішої сумісної версії, запустіть перевірки та повідомте, що зламалося, разом із дифом, який це виправив.',
          title: 'Оновити залежності'
        },
        'format-pass': {
          body: 'Запустіть форматер на [path] окремим комітом, щоб наступна справжня зміна була читабельною. Доведіть, що диф містить лише форматування.',
          title: 'Прохід лише форматування'
        },
        'tour-codebase': {
          body: "Проведіть мене читанням по цій кодовій базі: п'ять файлів, які пояснюють більшість, у правильному порядку, по одному реченню на кожен.",
          title: 'Огляд кодової бази'
        },
        'teach-concept': {
          body: 'Навчіть мене [concept], починаючи з того, що я вже знаю про [related thing], з одним прикладом і однією пасткою.',
          title: 'Навчити мене концепції'
        },
        'trace-dataflow': {
          body: 'Простежте [value] від моменту входу в систему до місця зберігання та відображення. Назвіть кожен перехід за файлом і функцією.',
          title: 'Простежити потік даних'
        },
        'quiz-me': {
          body: "Перевірте мене з [topic] п'ятьма запитаннями, які дедалі складніші, а потім поясніть ті, у яких я помилився.",
          title: 'Перевірити мене'
        },
        'reading-list': {
          body: 'Дайте короткий список літератури з [topic]: спочатку первинні джерела, для кожного — на що воно відповідає і на що ні.',
          title: 'Скласти список літератури'
        },
        'profile-hotpath': {
          body: 'Профілюйте [path or function] та назвіть три найбільші витрати з числами. Нічого не змінюйте, доки вимірювання не буде повторено.',
          title: 'Профілювати критичний шлях'
        },
        'reduce-tokens': {
          body: 'Зменште витрати токенів на [prompt or request] удвічі, не втративши частини, що впливають на відповідь. Покажіть до і після.',
          title: 'Зменшити витрати токенів'
        },
        'cache-plan': {
          body: 'Спроєктуйте кеш для [call]: ключ, інвалідація, ризик застарілості та тест, який доводить, що прочитати застарілі дані неможливо.',
          title: 'Додати кеш'
        },
        'query-tuning': {
          body: 'Зробити [query] швидшим і показати план до та після. Якщо план не змінився, сказати про це і зупинитися.',
          title: 'Налаштувати запит'
        },
        'bundle-size': {
          body: 'Пояснити, що спричинило збільшення [bundle] на [size], і прибрати це без зміни поведінки. Довести різницю в розмірі.',
          title: 'Зменшити бандл'
        },
        'set-tone': {
          body: 'Відтепер відповідати в стилі [tone, e.g. blunt and short]. Код і коміти залишати англійською.',
          title: 'Встановити стиль'
        },
        'set-format': {
          body: 'Спершу давати результат, потім не більше трьох підтверджуючих рядків. Без вступу, без підсумку в кінці.',
          title: 'Встановити формат відповіді'
        },
        'define-boundaries': {
          body: "Запам'ятати ці правила для цього проєкту: завжди [do this], ніколи [do that]. Застосовувати їх без повторного запиту.",
          title: 'Визначити, що робити і чого не робити'
        },
        'remember-context': {
          body: 'Зберегти це як постійний контекст: [fact]. Використовувати в майбутніх сесіях без запиту.',
          title: "Запам'ятати цей контекст"
        },
        'explain-my-style': {
          body: "Прочитати мої останні повідомлення, описати мій стиль роботи у п'яти пунктах, потім сказати, що тобі слід змінити, щоб відповідати йому.",
          title: 'Прочитати мій стиль'
        },
        'release-checklist': {
          body: 'Написати чекліст релізу для [version]: що перевірено, що виходить, що оголошується і що є тригером відкату.',
          title: 'Чекліст релізу'
        },
        'migration-plan': {
          body: 'Написати план міграції для [change]: порядок кроків, що можна безпечно запускати двічі і як перевірити кожен етап.',
          title: 'План міграції'
        },
        'test-plan': {
          body: 'Написати план тестів для [feature]: важливі випадки, по одному тесту на кожен, і який ти написав би першим.',
          title: 'План тестів'
        },
        'risk-register': {
          body: 'Перелічити ризики [plan] з ймовірністю, впливом і найдешевшим раннім сигналом для кожного.',
          title: 'Реєстр ризиків'
        },
        'rollback-plan': {
          body: 'Написати план відкату для [change]: точні кроки назад, які дані треба зберегти і як довести, що відкат спрацював.',
          title: 'План відкату'
        },
        'debug-repro': {
          body: 'Створи мінімальне відтворення [bug] і покажи, що воно падає. Ніяких виправлень, доки відтворення не стане надійним.',
          title: 'Створити відтворення'
        },
        'read-stacktrace': {
          body: 'Прочитай цей стек-трейс, назви перший кадр, що належить нам, і скажи, у якому стані був код у цій точці.',
          title: 'Прочитати стек-трейс'
        },
        'flaky-test': {
          body: "З'ясуй, чому [test] нестабільний: це таймінги, спільний стан чи середовище? Повідом докази, потім виправ причину.",
          title: 'Приборкати нестабільний тест'
        },
        'env-diff': {
          body: 'Порівняй середовище, де [thing] працює, з тим, де воно падає: версії, шляхи, змінні середовища, дозволи.',
          title: 'Порівняти середовища'
        },
        'recover-state': {
          body: 'Цей стан зламано: [symptom]. Визнач, що ще ціле, зроби резервну копію, потім виправляй по одному перевірюваному кроку за раз.',
          title: 'Відновити зламаний стан'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенти',
    background: count => `${count} Фон`,
    subagents: count => `${count} ${count === 1 ? 'Субагент' : 'Субагенти'}`,
    todos: (done, total) => `Завдання ${done}/${total}`,
    running: 'Виконується',
    stop: 'Зупинити',
    dismiss: 'Відхилити',
    exit: code => `вихід ${code}`,
    coding: {
      title: 'Робоче дерево',
      noBranch: 'Немає гілки',
      detached: 'від’єднано',
      clean: 'Чисто',
      changed: count => `${count} змінено`,
      ahead: count => `${count} попереду`,
      behind: count => `${count} позаду`,
      review: 'Переглянути',
      close: 'Закрити',
      openChanges: 'Відкрити зміни',
      openFile: 'Відкрити файл',
      stage: 'Додати в індекс',
      unstage: 'Зняти з індексу',
      stageAll: 'Додати все до індексу',
      viewAsTree: 'Переглянути як дерево',
      viewAsList: 'Переглянути як список',
      revert: 'Відкотити',
      revertAll: 'Відкотити все',
      revertConfirm:
        'Скасувати зміни в цьому файлі й відновити його до зафіксованого стану? Цю дію неможливо скасувати.',
      revertAllConfirm: 'Скасувати всі зміни й відновити файли до зафіксованого стану? Цю дію неможливо скасувати.',
      staged: 'Проіндексовано',
      noChanges: 'Немає змін',
      notRepo: 'Не є git-репозиторієм',
      noDiff: 'Немає відмінностей для показу',
      scopeUncommitted: 'Незафіксовані',
      scopeBranch: 'Гілка',
      scopeLastTurn: 'Останній хід',
      commit: 'Зафіксувати',
      commitAndPush: 'Закомітити й надіслати',
      commitPlaceholder: 'Повідомлення (⌘↵ — закомітити)',
      generateCommitMessage: 'Згенерувати повідомлення коміту',
      stopGenerating: 'Зупинити генерацію',
      createPr: 'Створити PR',
      openPr: 'Відкрити PR',
      ghMissing: 'Установіть GitHub CLI (gh) і увійдіть, щоб відкривати PR',
      agentShip: 'Попросіть OpenAmer відкрити PR',
      agentShipPrompt:
        'Перегляньте поточні зміни, зробіть коміт із чітким повідомленням у стилі conventional commit, надішліть гілку й відкрийте запит на злиття.',
      newBranch: 'Нова гілка',
      branchOffFrom: base => `Нова гілка з ${base}`,
      switchTo: branch => `Переключитися на ${branch}`,
      switchFailed: branch => `Не вдалося переключитися на ${branch}`,
      worktrees: 'Робочі дерева'
    }
  },
  updates: {
    stages: {
      idle: 'Підготовка…',
      prepare: 'Підготовка…',
      fetch: 'Завантаження…',
      pull: 'Майже готово…',
      pydeps: 'Завершення…',
      update: 'Оновлення OpenAmer…',
      rebuild: 'Перезбирання застосунку…',
      restart: 'Перезапуск OpenAmer…',
      done: 'Оновлення завершено',
      manual: 'Оновіть із термінала',
      guiSkew: 'Оновити застосунок',
      error: 'Оновлення призупинено'
    },
    checking: 'Пошук оновлень…',
    checkFailedTitle: 'Не вдалося перевірити оновлення',
    tryAgain: 'Спробувати ще раз',
    notAvailableTitle: 'Оновлення недоступне',
    unsupportedMessage: 'Ця версія OpenAmer не може оновитися зсередини застосунку.',
    connectionRetry: 'Перевірте з’єднання та спробуйте ще раз.',
    latestBody: 'У вас найновіша версія.',
    latestBodyBackend: 'Серверна частина працює на найновішій версії.',
    allSetTitle: 'Усе готово',
    availableTitle: 'Доступне нове оновлення',
    availableBody: 'Нова версія OpenAmer готова до встановлення.',
    availableTitleBackend: 'Доступне оновлення бекенду',
    availableBodyBackend: 'Новіша версія підключеного бекенду OpenAmer готова до встановлення.',
    availableBodyNoChangelog: 'Новіша версія готова. Примітки до випуску недоступні для цього типу встановлення.',
    updateNow: 'Оновити зараз',
    maybeLater: 'Можливо, пізніше',
    moreChanges: count => `+ ${count} додаткова ${count === 1 ? 'зміна' : 'зміни'} включена.`,
    manualTitle: 'Оновіть із термінала',
    manualBody:
      'Ви встановили OpenAmer з командного рядка, тому оновлення також запускаються там. Вставте це у термінал:',
    manualPickedUp: 'OpenAmer підхопить нову версію під час наступного запуску.',
    guiSkewTitle: 'Оновити десктопний застосунок',
    guiSkewBody:
      'Бекенд оновлено, але цей пакет десктопного застосунку не змінився. Оновіть або перевстановіть десктопний застосунок OpenAmer (ваш AppImage / .deb / .rpm), щоб узгодити версії.',
    copy: 'Копіювати',
    copied: 'Скопійовано',
    done: 'Готово',
    applyingBody:
      'Оновлювач OpenAmer відкриється у власному вікні й автоматично перезапустить OpenAmer після завершення. Будь ласка, не відкривайте OpenAmer самостійно під час оновлення.',
    applyingBodyBackend:
      'Віддалений бекенд застосовує оновлення й перезапуститься. OpenAmer автоматично перепідключиться, коли він повернеться.',
    applyingClose: 'Це вікно закриється під час оновлення, після чого OpenAmer відкриється самостійно.',
    errorTitle: 'Оновлення не завершено',
    errorBody: 'Нічого страшного — нічого не втрачено. Можете спробувати ще раз зараз.',
    notNow: 'Не зараз',
    applyStatus: {
      preparing: 'Оновлення бекенду…',
      pulling: 'Бекенд оновлюється…',
      restarting: 'Бекенд перезапускається, щоб завантажити оновлення…',
      notAvailable: 'Оновлення недоступне для цього бекенду.',
      failed: 'Не вдалося оновити бекенд.',
      noReturn: 'Бекенд не повернувся в мережу. Оновлення могло не завершитися — перевірте хост бекенду.'
    },
    appErrors: {
      updateLocked:
        'Оновлення перервано: інше вікно OpenAmer або термінал із запущеним openamer блокує цю інсталяцію. Закрийте його та повторіть спробу.',
      updateFailed: 'Оновлення не завершилося. Нічого страшного — нічого не втрачено. Можете спробувати ще раз зараз.'
    }
  },
  install: {
    stageStates: {
      pending: 'Очікує',
      running: 'Встановлюється',
      succeeded: 'Готово',
      skipped: 'Пропущено',
      failed: 'Не вдалося'
    },
    oneTimeTitle: 'OpenAmer потрібно встановити один раз',
    unsupportedDesc: platform =>
      `Автоматичне встановлення під час першого запуску ще недоступне на ${platform}. Відкрийте Термінал і виконайте наведену нижче команду, потім перезапустіть цей застосунок. Під час наступних запусків цей крок буде пропущено.`,
    installCommand: 'Команда встановлення',
    copyCommand: 'Копіювати команду',
    viewDocs: 'Переглянути документацію зі встановлення',
    installTo: 'Буде встановлено в',
    retryAfterRun: 'Команду виконано — повторити',
    setupChoiceTitle: 'Налаштувати настільну версію OpenAmer',
    setupChoiceDesc:
      'Підключіть цей застосунок до наявного шлюзу OpenAmer або встановіть OpenAmer локально на цей комп’ютер.',
    connectExistingTitle: 'Підключитися до наявного OpenAmer',
    connectExistingShort: 'Підключити наявний',
    connectExistingDesc:
      'Використовуйте віддалений бекенд із сесійним токеном або входом через браузер. Локальне встановлення не почнеться.',
    installLocalTitle: 'Встановити OpenAmer локально',
    installLocalDesc: 'Завантажте OpenAmer, створіть його середовище Python і запустіть бекенд на цьому комп’ютері.',
    localStartUnavailable:
      'Не вдалося запустити локальне встановлення. Перезапустіть OpenAmer Desktop і спробуйте знову.',
    remoteSetupTitle: 'Підключитися до наявного OpenAmer',
    remoteSetupDesc: 'Введіть URL шлюзу. OpenAmer Desktop визначить, чи потрібен токен або вхід через браузер.',
    remoteUrlTitle: 'URL шлюзу',
    remoteUrlDesc: 'Використовуйте базовий URL шлюзу OpenAmer, включно з https:// для віддаленого доступу.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Визначення автентифікації шлюзу...',
    probeError: 'Не вдалося зв’язатися з цим шлюзом OpenAmer.',
    identityProvider: 'ваш провайдер ідентичності',
    authTitle: 'Автентифікація',
    authNeedsOauth: provider => `Увійдіть через ${provider}, перш ніж тестувати цей шлюз.`,
    authSignedIn: 'Вхід через браузер виконано.',
    connected: 'Підключено',
    signIn: 'Увійти',
    signInWith: provider => `Увійти через ${provider}`,
    enterUrlFirst: 'Спочатку введіть URL шлюзу.',
    signInIncomplete: 'Вікно входу закрилося до завершення автентифікації.',
    tokenTitle: 'Токен сеансу',
    tokenDesc: 'Вставте токен сеансу з файлу .env віддаленого шлюзу.',
    pasteSessionToken: 'Вставити токен сеансу',
    incompleteSignInTest: 'Увійдіть, перш ніж тестувати цей шлюз із захистом OAuth.',
    incompleteTokenTest: 'Введіть токен сеансу, перш ніж тестувати цей шлюз.',
    testConnection: 'Перевірити з’єднання',
    testSucceeded: (baseUrl, version) => `Підключено до ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Застосувати й перепідключитися',
    backToSetup: 'Назад',
    failedTitle: 'Не вдалося встановити',
    settingUpTitle: 'Налаштування OpenAmer Agent',
    finishingTitle: 'Завершуємо',
    failedDesc:
      'Один з кроків встановлення не вдався. У Windows це може статися, якщо запущено інший примірник OpenAmer CLI або настільного застосунку OpenAmer. Зупиніть усі запущені примірники OpenAmer, потім повторіть спробу. Перегляньте подробиці нижче або журнал настільного застосунку для повного звіту.',
    activeDesc:
      'Це одноразове налаштування. Інсталятор OpenAmer завантажує залежності та налаштовує ваш комп’ютер. Наступні запуски пропускатимуть цей крок.',
    progress: (completed, total) => `${completed} з ${total} кроків завершено`,
    currentStage: stage => ` -- зараз: ${stage}`,
    fetchingManifest: 'Отримання маніфесту інсталятора...',
    error: 'Помилка',
    hideOutput: 'Приховати вивід інсталятора',
    showOutput: 'Показати вивід інсталятора',
    lines: count => `${count} ${count === 1 ? 'рядок' : 'рядки'}`,
    noOutput: 'Виводу ще немає.',
    cancelling: 'Скасування...',
    cancelInstall: 'Скасувати встановлення',
    transcriptSaved: 'Повний журнал збережено в',
    copiedOutput: 'Скопійовано!',
    copyOutput: 'Копіювати вивід',
    reloadRetry: 'Перезавантажити й повторити'
  },
  onboarding: {
    headerTitle: 'Давайте налаштуємо OpenAmer Agent',
    headerDesc:
      'Підключіть постачальника моделі, щоб почати спілкуватися. Більшість параметрів налаштовується одним кліком.',
    preparingInstall: 'OpenAmer завершує встановлення. Зазвичай це займає менше хвилини під час першого запуску.',
    starting: 'Запуск OpenAmer…',
    lookingUpProviders: 'Пошук постачальників...',
    collapse: 'Згорнути',
    otherProviders: 'Інші провайдери',
    haveApiKey: 'У мене є API-ключ',
    chooseLater: 'Виберу провайдера пізніше',
    recommended: 'Рекомендовано',
    connected: 'Підключено',
    featuredPitch: 'Одна підписка, 300+ передових моделей — рекомендований спосіб запуску OpenAmer',
    fireworksPitch: 'Прямий API моделей — передові моделі на хостингу Fireworks',
    openRouterPitch: 'Один ключ, сотні моделей — надійний варіант за замовчуванням',
    apiKeyOptions: {
      fireworks: {
        short: 'прямий API моделей',
        description: 'Прямий доступ до моделей, розміщених Fireworks AI.'
      },
      openrouter: {
        short: 'один ключ, багато моделей',
        description: 'Розміщує сотні моделей за одним ключем. Гарний варіант за замовчуванням для нових інсталяцій.'
      },
      openai: {
        short: 'Моделі класу GPT',
        description: 'Прямий доступ до моделей OpenAI.'
      },
      gemini: {
        short: 'Моделі Gemini',
        description: 'Прямий доступ до моделей Google Gemini.'
      },
      xai: {
        short: 'Моделі Grok',
        description: 'Прямий доступ до моделей xAI Grok.'
      },
      local: {
        short: 'Власний хостинг',
        description:
          'Спрямуйте OpenAmer на локальну або самостійно розміщену кінцеву точку, сумісну з OpenAI (vLLM, llama.cpp, Ollama тощо).'
      }
    },
    backToSignIn: 'Повернутися до входу',
    getKey: 'Отримати ключ',
    replaceCurrent: 'Замінити поточне значення',
    pasteApiKey: 'Вставити API-ключ',
    localApiKeyPlaceholder: 'Ключ API (необов’язково — лише якщо ваш ендпоінт його вимагає)',
    couldNotSave: 'Не вдалося зберегти облікові дані.',
    connecting: 'Підключення',
    update: 'Оновити',
    flowSubtitles: {
      pkce: 'Відкриває браузер для входу, потім продовжує тут',
      device_code: 'Відкриває сторінку перевірки у вашому браузері — OpenAmer підключиться автоматично',
      external: 'Увійдіть один раз у терміналі, потім поверніться до чату'
    },
    startingSignIn: provider => `Початок входу для ${provider}...`,
    verifyingCode: provider => `Перевірка вашого коду з ${provider}...`,
    connectedProvider: provider => `${provider} підключено`,
    connectedPicking: provider => `${provider} підключено. Вибираємо модель за замовчуванням...`,
    signInFailed: 'Не вдалося увійти. Спробуйте ще раз.',
    pickDifferentProvider: 'Виберіть іншого провайдера',
    signInWith: provider => `Увійти через ${provider}`,
    openedBrowser: provider => `Ми відкрили ${provider} у вашому браузері.`,
    authorizeThere: 'Авторизуйте OpenAmer там.',
    copyAuthCode: 'Скопіюйте код авторизації та вставте його нижче.',
    pasteAuthCode: 'Вставте код авторизації',
    reopenAuthPage: 'Знову відкрити сторінку авторизації',
    autoBrowser: provider =>
      `Ми відкрили ${provider} у вашому браузері. Авторизуйте OpenAmer там, і вас буде підключено автоматично — нічого копіювати чи вставляти.`,
    reopenSignInPage: 'Знову відкрити сторінку входу',
    waitingAuthorize: 'Очікуємо на вашу авторизацію...',
    externalPending: provider =>
      `${provider} входить через власний CLI. Виконайте цю команду в терміналі, потім поверніться та виберіть «Я увійшов»:`,
    signedIn: 'Я увійшов',
    deviceCodeOpened: provider => `Ми відкрили ${provider} у вашому браузері. Введіть цей код там:`,
    reopenVerification: 'Повторно відкрити сторінку підтвердження',
    copy: 'Копіювати',
    defaultModel: 'Модель за замовчуванням',
    freeTier: 'Безкоштовний рівень',
    pro: 'Про',
    free: 'Безкоштовно',
    price: (input, output) => `${input} вхідних / ${output} вихідних за Mtok`,
    change: 'Змінити',
    startChatting: 'Почати',
    docs: provider => `${provider} док.`
  },
  modelPicker: {
    title: 'Змінити модель',
    current: 'поточна:',
    unknown: '(невідомо)',
    search: 'Фільтрувати постачальників і моделі...',
    noModels: 'Моделей не знайдено.',
    addProvider: 'Додати провайдера',
    loadFailed: 'Не вдалося завантажити моделі',
    noAuthenticatedProviders: 'Немає автентифікованих провайдерів.',
    pro: 'Професійний',
    proNeedsSubscription: 'Професійні моделі потребують платної підписки OpenAmer.',
    free: 'Безкоштовний',
    freeTier: 'Безкоштовний тариф',
    priceTitle: 'Ціна введення / виведення за мільйон токенів',
    wasPrice: 'було'
  },
  modelVisibility: {
    title: 'Моделі',
    search: 'Пошук моделей',
    noAuthenticatedProviders: 'Немає автентифікованих провайдерів.',
    addProvider: 'Додати провайдера…'
  },
  shell: {
    windowControls: 'Керування вікном',
    paneControls: 'Керування панеллю',
    appControls: 'Керування застосунком',
    modelMenu: {
      search: 'Пошук моделей',
      noModels: 'Моделей не знайдено',
      editModels: 'Редагувати моделі…',
      refreshModels: 'Оновити моделі',
      fast: 'Швидко'
    },
    modelOptions: {
      noOptions: 'Немає параметрів для цієї моделі',
      options: 'Параметри',
      thinking: 'Мислення',
      fast: 'Швидко',
      effort: 'Зусилля',
      minimal: 'Мінімальне',
      low: 'Низьке',
      medium: 'Середнє',
      high: 'Високе',
      xhigh: 'Дуже високе',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Не вдалося оновити параметр моделі',
      fastFailed: 'Не вдалося оновити швидкий режим'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Підключено',
      connecting: 'Підключення',
      offline: 'Поза мережею',
      inferenceReady: 'Інференс готовий',
      inferenceNotReady: 'Інференс не готовий',
      checkingInference: 'Перевірка інференсу',
      disconnected: "Від'єднано",
      openSystem: 'Відкрити системну панель',
      connection: label => `Підключення: ${label}`,
      recentActivity: 'Остання активність',
      viewAllLogs: 'Переглянути всі журнали →',
      messagingPlatforms: 'Платформи обміну повідомленнями'
    },
    approvalMode: {
      title: 'Режим схвалення',
      ariaLabel: mode => `Режим схвалення: ${mode}`,
      manual: 'Вручну',
      manualDescription: 'Запитувати перед діями, що потребують схвалення',
      smart: 'Розумний',
      smartDescription: 'Автоматично оцінювати дії та запитувати за потреби',
      off: 'Вимкнено',
      offDescription: 'Виконувати без запитів на схвалення'
    },
    statusbar: {
      unknown: 'невідомо',
      restart: 'перезапустити',
      update: 'оновити',
      updateInProgress: 'Триває оновлення',
      commitsBehind: (count, branch) => `${count} комітів${count === 1 ? 'коміт' : 'коміти'} відстає від ${branch}`,
      desktopVersion: version => `OpenAmer для комп’ютера, версія ${version}`,
      backendVersion: version => `Бекенд v${version}`,
      clientLabel: version => `клієнт v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Віддалений: ${host}`,
      connectionCloud: host => `Хмара: ${host}`,
      connectionCloudTooltip: host => `Підключено до OpenAmer Cloud за адресою ${host} · натисніть, щоб керувати`,
      connectionSshTooltip: host => `Підключено через SSH до ${host} · натисніть, щоб керувати`,
      connectionRemoteTooltip: host => `Підключено до віддаленого бекенду ${host} · натисніть, щоб керувати`,
      backendLabel: version => `бекенд v${version}`,
      commit: sha => `коміт ${sha}`,
      branch: branch => `гілка ${branch}`,
      closeCommandCenter: 'Закрити центр команд',
      openCommandCenter: 'Відкрити центр команд',
      showTerminal: 'Показати термінал',
      hideTerminal: 'Сховати термінал',
      gateway: 'Шлюз',
      gatewayReady: 'готово',
      gatewayNeedsSetup: 'потрібне налаштування',
      gatewayChecking: 'перевірка',
      gatewayConnecting: 'підключення',
      gatewayOffline: 'поза мережею',
      gatewayRestarting: 'перезапуск…',
      gatewayTitle: 'Статус шлюзу інференсу OpenAmer',
      agents: 'Агенти',
      closeAgents: 'Закрити агентів',
      openAgents: 'Відкрити агентів',
      subagents: count => `${count} ${count === 1 ? 'субагент' : 'субагенти'}`,
      failed: count => `${count} невдалих`,
      running: count => `${count} виконується`,
      cron: 'Крон',
      openCron: 'Відкрити завдання Крона',
      webhooks: 'Вебхуки',
      openWebhooks: 'Відкрити вебхуки',
      starmap: "Граф пам'яті",
      openStarmap: "Відкрити граф пам'яті",
      turnRunning: 'Виконується',
      currentTurnElapsed: 'Час поточного ходу',
      contextUsage: 'Використання контексту',
      contextUsagePanel: {
        categories: {
          conversation: 'Розмова',
          mcp: 'MCP',
          memory: "Пам'ять",
          rules: 'Правила',
          skills: 'Навички',
          subagent_definitions: 'Визначення субагентів',
          system_prompt: 'Системний промпт',
          tool_definitions: 'Визначення інструментів'
        },
        empty: 'Даних про контекст ще немає',
        loading: 'Завантаження розподілу…',
        percentFull: percent => `${percent}% заповнено`,
        title: 'Використання контексту',
        tokenSummary: (used, max) => `${used} / ${max} токенів`
      },
      openContextUsage: 'Відкрити деталізацію використання контексту',
      session: 'Сеанс',
      runtimeSessionElapsed: 'Минуло часу сеансу',
      yoloOn:
        'YOLO увімкнено — автосхвалення небезпечних команд. Натисніть, щоб вимкнути. Shift+клік перемикає глобально.',
      yoloOff: 'YOLO вимкнено — натисніть, щоб автосхвалювати небезпечні команди. Shift+клік перемикає глобально.',
      modelNone: 'немає',
      noModel: 'немає моделі',
      switchModel: 'Змінити модель',
      openModelPicker: 'Відкрити вибір моделі',
      modelPinned: 'закріплено вами; нові чати використовують це замість типового з налаштувань',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Права бічна панель',
    panelsAria: 'Панелі правої бічної панелі',
    files: 'Файлова система',
    terminal: 'Термінал',
    noFolderSelected: 'Папку не вибрано',
    changeCwdTitle: 'Змінити робочу теку',
    remotePickerTitle: 'Вибрати віддалену папку',
    remotePickerDescription: 'Перегляд папок на підключеному бекенді.',
    remotePickerSelect: 'Вибрати папку',
    folderTip: cwd => `${cwd} — натисніть, щоб змінити папку`,
    openFolder: 'Відкрити теку',
    refreshTree: 'Оновити дерево',
    collapseAll: 'Згорнути всі теки',
    previewUnavailable: 'Попередній перегляд недоступний',
    couldNotPreview: path => `Не вдалося переглянути ${path}`,
    noProjectTitle: 'Немає проєкту',
    noProjectBody: 'Відкрийте проєкт, щоб переглядати його файли та зміни.',
    noProjectOpen: 'Проєкт не відкрито',
    noDiffs: 'Немає відмінностей',
    unreadableTitle: 'Нечитабельно',
    unreadableBody: error => `Не вдалося прочитати цю теку (${error}).`,
    emptyTitle: 'Порожньо',
    emptyBody: 'Ця тека порожня.',
    treeErrorTitle: 'Помилка дерева',
    treeErrorBody: 'Під час відображення цієї теки в дереві файлів сталася помилка.',
    tryAgain: 'Спробувати ще раз',
    loadingTree: 'Завантаження дерева файлів',
    loadingFiles: 'Завантаження файлів',
    terminalHide: 'Сховати термінал',
    terminalsAria: 'Термінали',
    terminalNew: 'Новий термінал',
    terminalCloseOthers: 'Закрити інші',
    terminalCloseAll: 'Закрити всі',
    addToChat: 'Додати до чату'
  },
  preview: {
    tab: 'Попередній перегляд',
    closeTab: label => `Закрити ${label}`,
    closeOthers: 'Закрити інші',
    closeToRight: 'Закрити праворуч',
    closeAll: 'Закрити всі',
    closePane: 'Закрити панель попереднього перегляду',
    loading: 'Завантаження попереднього перегляду',
    unavailable: 'Попередній перегляд недоступний',
    opening: 'Відкриття...',
    hide: 'Сховати',
    openPreview: 'Відкрити попередній перегляд',
    openInBrowser: 'Відкрити в браузері',
    linkHint: '⌘/Ctrl+клік для панелі попереднього перегляду',
    sourceLineTitle: 'Клік, щоб вибрати · Shift+клік, щоб розширити · перетягніть до поля введення',
    source: 'ДЖЕРЕЛО',
    renderedPreview: 'ПОПЕРЕДНІЙ ПЕРЕГЛЯД',
    diff: 'ВІДМІННОСТІ',
    unknownSize: 'невідомий розмір',
    binaryTitle: 'Схоже, це двійковий файл',
    binaryBody: label => `Попередній перегляд ${label} може показувати нечитабельний текст.`,
    largeTitle: 'Цей файл великий',
    largeBody: (label, size) => `${label} має розмір ${size}. OpenAmer покаже лише перші 512 КБ.`,
    previewAnyway: 'Усе одно переглянути',
    truncated: 'Показано перші 512 КБ.',
    noInlineTitle: 'Без вбудованого попереднього перегляду',
    noInlineBody: mimeType => `${mimeType || 'This file type'} усе ще можна додати як контекст.`,
    edit: 'Редагувати',
    editing: 'Редагування',
    unsavedChanges: 'Незбережені зміни',
    saveFailed: message => `Не вдалося зберегти: ${message}`,
    diskChangedTitle: 'Файл змінено на диску',
    diskChangedBody:
      'Цей файл змінено з моменту відкриття. Перезаписати його вашою версією або відхилити редагування й перезавантажити?',
    overwrite: 'Перезаписати',
    discardReload: 'Відхилити й перезавантажити',
    console: {
      deselect: 'Зняти вибір із запису',
      select: 'Вибрати запис',
      copyFailed: 'Не вдалося скопіювати вивід консолі',
      copyEntry: 'Копіювати цей запис',
      sendEntry: 'Надіслати цей запис у чат',
      messages: count => `${count} повідомлень консолі`,
      resize: 'Змінити розмір консолі попереднього перегляду',
      title: 'Консоль попереднього перегляду',
      selected: count => `${count} вибрано`,
      sendToChat: 'Надіслати в чат',
      copySelected: 'Копіювати вибране в буфер обміну',
      copyAll: 'Копіювати все в буфер обміну',
      copy: 'Копіювати',
      clear: 'Очистити',
      empty: 'Повідомлень консолі ще немає.',
      promptHeader: 'Консоль попереднього перегляду:',
      sentTitle: 'Надіслано в чат',
      sentMessage: count => `${count} запис журналу${count === 1 ? 'y' : 'ies'} додано до поля введення`
    },
    web: {
      appFailedToBoot: 'Не вдалося запустити застосунок перегляду',
      serverNotFound: 'Сервер не знайдено',
      failedToLoad: 'Не вдалося завантажити перегляд',
      tryAgain: 'Спробувати ще раз',
      restarting: 'OpenAmer перезапускається...',
      askRestart: 'Попросіть OpenAmer перезапустити сервер',
      lookingRestart: taskId => `OpenAmer шукає сервер перегляду для перезапуску (${taskId})`,
      restartingTitle: 'Перезапуск сервера перегляду',
      restartingMessage: 'OpenAmer працює у фоновому режимі. Стежте за поступом у консолі перегляду.',
      startRestartFailed: message => `Не вдалося почати перезапуск сервера: ${message}`,
      restartFailed: 'Не вдалося перезапустити сервер',
      hideConsole: 'Сховати консоль перегляду',
      showConsole: 'Показати консоль перегляду',
      hideDevTools: 'Сховати інструменти розробника перегляду',
      openDevTools: 'Відкрити інструменти розробника перегляду',
      finishedRestarting: message => `OpenAmer завершив перезапуск сервера перегляду${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Не вдалося перезапустити сервер: ${message}`,
      unknownError: 'невідома помилка',
      restartedTitle: 'Сервер перегляду перезапущено',
      reloadingNow: 'Перегляд перезавантажується.',
      restartFailedTitle: 'Не вдалося перезапустити попередній перегляд',
      restartFailedMessage: 'OpenAmer не вдалося перезапустити сервер.',
      stillWorking:
        'OpenAmer досі працює, але результат перезапуску ще не надійшов. Команда сервера може виконуватися на передньому плані.',
      workspaceReloading: 'Робочу область змінено, перезавантажуємо попередній перегляд',
      fileChanged: url => `Файл змінено, перезавантажуємо попередній перегляд: ${url}`,
      filesChanged: (count, url) => `Змін файлів: ${count}, перезавантажуємо попередній перегляд: ${url}`,
      watchFailed: message => `Не вдалося відстежувати файл попереднього перегляду: ${message}`,
      moduleMimeDescription:
        'Модульні скрипти подаються з неправильним MIME-типом. Зазвичай це означає, що сервер статичних файлів обслуговує застосунок Vite/React замість сервера розробки проєкту.',
      loadFailedConsole: (code, message) => `Не вдалося завантажити${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Сторінка попереднього перегляду недоступна.',
      openTarget: url => `Відкрити ${url}`,
      fallbackTitle: 'Попередній перегляд'
    }
  },
  zones: {
    showHeader: 'Показати заголовок',
    hideHeader: 'Приховати заголовок',
    minimize: 'Згорнути',
    restore: 'Відновити',
    closeRunningTitle: 'Закрити активну вкладку?',
    closeRunningBody:
      'Цей чат усе ще працює (або чекає на ваше введення). Закриття вкладки приховає його — сеанс збереже свій прогрес, і його можна знову відкрити з бічної панелі.',
    closeRunningConfirm: 'Закрити вкладку',
    closeOthers: 'Закрити інші',
    closeToRight: 'Закрити праворуч',
    closeAll: 'Закрити все',
    newSessionTab: 'Нова вкладка сеансу',
    split: dir => `Розділити ${dir}`,
    move: dir => `Перемістити ${dir}`,
    dirUp: 'вгору',
    dirDown: 'вниз',
    dirLeft: 'ліворуч',
    dirRight: 'праворуч',
    pluginDisabled: pluginId => `Плагін "${pluginId}" вимкнено`,
    pluginDisabledBody: 'Увімкніть його знову в Налаштування → Плагіни, щоб повернути панель.',
    missingPane: paneId => `відсутня панель: ${paneId}`,
    editTitle: 'Макети',
    editHint: 'Виберіть макет або перетягніть панелі між зонами. Клацніть правою кнопкою на зоні, щоб розділити.',
    reset: 'Скинути',
    templates: 'Шаблони',
    custom: 'Власний',
    newGridLayout: 'Новий макет сітки',
    saveCurrentAs: 'Зберегти поточне розташування як шаблон',
    nameLayoutPlaceholder: 'Назвіть цей макет…',
    deletePreset: name => `Видалити ${name}`,
    zoneEditorTitle: 'Редактор зон',
    editorHintPre: 'клацніть, щоб розділити · ',
    editorHintPost:
      ' перевертає лінію · перетягніть по зонах, щоб об’єднати · перетягніть спільні межі, щоб змінити розмір',
    templateColumns: 'Стовпці',
    templateRows: 'Рядки',
    templateGrid: 'Сітка',
    templatePriority: 'Пріоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Об’єднати ${count} зон`,
    customZoneName: count => `Власна ${count}-зона`,
    layoutNamePlaceholder: fallback => `Назва макета (${fallback})`,
    saveApply: 'Зберегти й застосувати',
    notExpressible: 'це компонування переплітається (вертушка) — поки не можна виразити як вкладені розділення',
    zoneCount: count => `${count} зон`
  },
  assistant: {
    thread: {
      loadingSession: 'Завантаження сесії',
      showEarlier: 'Показати попередні повідомлення',
      loadingResponse: 'OpenAmer завантажує відповідь',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Продовжить, коли завершиться фонове завдання'
          : `Продовжить, коли завершаться ${count} фонових завдань`,
      thinking: 'Думає',
      today: time => `Сьогодні, ${time}`,
      yesterday: time => `Вчора, ${time}`,
      copy: 'Копіювати',
      refresh: 'Оновити',
      moreActions: 'Більше дій',
      branchNewChat: 'Відгалузити в новому чаті',
      dismissError: 'Закрити помилку',
      readAloudFailed: 'Не вдалося прочитати вголос',
      preparingAudio: 'Підготовка аудіо...',
      stopReading: 'Зупинити читання',
      readAloud: 'Прочитати вголос',
      editMessage: 'Редагувати повідомлення',
      expandMessage: 'Розгорнути повідомлення',
      scrollToBottom: 'Прокрутити вниз',
      stop: 'Зупинити',
      restorePrevious: 'Відновити попередню контрольну точку',
      restoreCheckpoint: 'Відновити контрольну точку',
      restoreFromHere: 'Відновити контрольну точку — перезапустити з цього запиту',
      restoreTitle: 'Відновити до цієї контрольної точки?',
      restoreBody: 'Усе після цього запиту буде видалено з розмови, і запит знову запуститься звідси.',
      restoreConfirm: 'Відновити й перезапустити',
      restoreNext: 'Відновити наступну контрольну точку',
      goForward: 'Перейти вперед',
      sendEdited: 'Надіслати відредаговане повідомлення',
      attachingFile: 'Прикріплення…'
    },
    approval: {
      gatewayDisconnected: 'Шлюз OpenAmer не підключено',
      sendFailed: 'Не вдалося надіслати відповідь на запит дозволу',
      run: 'Запустити',
      command: 'Команда',
      moreOptions: 'Більше параметрів дозволу',
      allowSession: 'Дозволити на цю сесію',
      alwaysAllowMenu: 'Завжди дозволяти…',
      jumpToApproval: 'Потрібен дозвіл',
      reject: 'Відхилити',
      alwaysTitle: 'Завжди дозволяти цю команду?',
      alwaysDescription: pattern =>
        `Це додає шаблон “${pattern}” до вашого постійного списку дозволів (~/.openamer/config.yaml). OpenAmer більше не питатиме для таких команд — ні в цій сесії, ні в майбутніх.`,
      alwaysAllow: 'Завжди дозволяти'
    },
    clarify: {
      notReady: 'Запит на уточнення ще не готовий',
      gatewayDisconnected: 'Шлюз OpenAmer не підключено',
      sendFailed: 'Не вдалося надіслати відповідь на уточнення',
      loadingQuestion: 'Завантаження запитання…',
      other: 'Інше (введіть свою відповідь)',
      placeholder: 'Введіть свою відповідь…',
      skip: 'Пропустити',
      skipped: 'Пропущено',
      continueLabel: 'Продовжити',
      lateAnswer: (question, choice) => `Re: "${question}" — моя відповідь: ${choice}`,
      lateAnswerTip: 'Створити цю відповідь як наступне повідомлення',
      lateAnswerHint: 'Цей запит більше не очікує. Оберіть варіант, щоб створити його як наступне повідомлення.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Копіювати код',
      renderingImage: 'Відображення зображення',
      copyOutput: 'Копіювати вивід',
      copyCommand: 'Копіювати команду',
      copyContent: 'Копіювати вміст',
      copyUrl: 'Копіювати URL',
      copyResults: 'Копіювати результати',
      copyQuery: 'Копіювати запит',
      copyFile: 'Копіювати файл',
      copyPath: 'Копіювати шлях',
      outputAlt: 'Вивід інструмента',
      rawResponse: 'Необроблена відповідь',
      copyActivity: 'Копіювати дію',
      recoveredOne: 'Відновлено після 1 невдалого кроку',
      recoveredMany: count => `Відновлено після ${count} невдалих кроків`,
      failedOne: '1 крок не виконано',
      failedMany: count => `${count} кроків не виконано`,
      statusRunning: 'Виконання',
      statusError: 'Помилка',
      statusRecovered: 'Відновлено',
      statusDone: 'Готово',
      actions: {
        read: 'Прочитано',
        reading: 'Читання',
        opened: 'Відкрито',
        opening: 'Відкриття',
        failedToOpen: 'Не вдалося відкрити',
        searched: 'Пошук виконано',
        searching: 'Пошук',
        ran: 'Запущено',
        running: 'Виконується',
        ranCode: 'Код виконано',
        runningCode: 'Скриптування'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Виконується ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Виконується ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Натиснуто елемент сторінки',
          pending: 'Натискання елемента сторінки',
          pendingAction: 'Натискання'
        },
        browser_fill: {
          done: 'Заповнено поле форми',
          pending: 'Заповнення поля форми',
          pendingAction: 'Заповнення'
        },
        browser_navigate: {
          done: 'Відкрито сторінку',
          pending: 'Відкриття сторінки',
          pendingAction: 'Відкриття'
        },
        browser_snapshot: {
          done: 'Захоплено знімок сторінки',
          pending: 'Захоплення знімка сторінки',
          pendingAction: 'Захоплення'
        },
        browser_take_screenshot: {
          done: 'Захоплено знімок екрана',
          pending: 'Захоплення знімка екрана',
          pendingAction: 'Захоплення'
        },
        browser_type: {
          done: 'Введено на сторінці',
          pending: 'Введення на сторінці',
          pendingAction: 'Введення'
        },
        clarify: {
          done: 'Задано запитання',
          pending: 'Ставлю запитання',
          pendingAction: 'Запитую'
        },
        cronjob: {
          done: 'Завдання cron',
          pending: 'Планування завдання cron',
          pendingAction: 'Планування'
        },
        edit_file: {
          done: 'Файл відредаговано',
          pending: 'Редагування файлу',
          pendingAction: 'Редагування'
        },
        execute_code: {
          done: 'Код виконано',
          pending: 'Сценарій',
          pendingAction: 'Сценарій'
        },
        image_generate: {
          done: 'Зображення згенеровано',
          pending: 'Генерування зображення',
          pendingAction: 'Генерування'
        },
        list_files: {
          done: 'Файли перелічено',
          pending: 'Перелік файлів',
          pendingAction: 'Перелік'
        },
        patch: {
          done: 'Файл пропатчено',
          pending: 'Патчення файлу',
          pendingAction: 'Патчення'
        },
        read_file: {
          done: 'Файл прочитано',
          pending: 'Читання файлу',
          pendingAction: 'Читання'
        },
        search_files: {
          done: 'Пошук файлів виконано',
          pending: 'Пошук файлів',
          pendingAction: 'Пошук'
        },
        session_search_recall: {
          done: 'Пошук в історії сесії виконано',
          pending: 'Пошук в історії сесії',
          pendingAction: 'Пошук'
        },
        terminal: {
          done: 'Команду виконано',
          pending: 'Виконання команди',
          pendingAction: 'Виконання'
        },
        todo: {
          done: 'Завдання оновлено',
          pending: 'Оновлення завдань',
          pendingAction: 'Оновлення'
        },
        vision_analyze: {
          done: 'Зображення проаналізовано',
          pending: 'Аналіз зображення',
          pendingAction: 'Аналіз'
        },
        web_extract: {
          done: 'Вебсторінку прочитано',
          pending: 'Читання вебсторінки',
          pendingAction: 'Читання'
        },
        web_search: {
          done: 'Пошук у вебі виконано',
          pending: 'Пошук у вебі',
          pendingAction: 'Пошук'
        },
        write_file: {
          done: 'Файл відредаговано',
          pending: 'Редагування файлу',
          pendingAction: 'Редагування'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Шлюз OpenAmer не підключено',
    sudoSendFailed: 'Не вдалося надіслати пароль sudo',
    secretSendFailed: 'Не вдалося надіслати секрет',
    sudoTitle: 'Пароль адміністратора',
    sudoDesc:
      'OpenAmer потребує ваш пароль sudo для виконання привілейованої команди. Він надсилається лише вашому локальному агенту.',
    sudoPlaceholder: 'пароль sudo',
    secretTitle: 'Потрібен секрет',
    secretDesc: 'OpenAmer потребує облікових даних, щоб продовжити.',
    secretPlaceholder: 'значення секрету'
  },
  desktop: {
    audioReadFailed: 'Не вдалося прочитати записане аудіо',
    sessionUnavailable: 'Сеанс недоступний',
    createSessionFailed: 'Не вдалося створити новий сеанс',
    promptFailed: 'Помилка запиту',
    providerCredentialRequired: 'Додайте облікові дані провайдера перед надсиланням першого повідомлення.',
    emptySlashCommand: 'порожня слэш-команда',
    desktopCommands: 'Команди робочого столу',
    skillCommandsAvailable: count => `Доступно ${count} команд навичок.`,
    warningLine: message => `попередження: ${message}`,
    yoloArmed: 'YOLO активовано для цього чату',
    yoloOff: 'YOLO вимкнено',
    yoloSystem: active => `YOLO ${active ? 'увімкнено' : 'вимкнено'} для цього сеансу`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Не вдалося перемкнути YOLO',
    profileStatus: current =>
      `Профіль: ${current}. Використайте /profile <name> або вибірник «Нова сесія», щоб почати чат в іншому профілі.`,
    unknownProfile: 'Невідомий профіль',
    noProfileNamed: (target, available) => `Немає профілю з назвою "${target}". Доступні: ${available}`,
    newChatsProfile: name => `Нові чати використовуватимуть профіль ${name}.`,
    setProfileFailed: 'Не вдалося встановити профіль',
    sttDisabled: 'Розпізнавання мовлення вимкнено в налаштуваннях.',
    stopFailed: 'Не вдалося зупинити',
    regenerateFailed: 'Не вдалося згенерувати ще раз',
    editFailed: 'Не вдалося редагувати',
    resumeFailed: 'Не вдалося відновити',
    resumeStrandedTitle: 'Не вдалося завантажити цю сесію',
    resumeStrandedBody:
      'Підключення до цієї сесії не вдалося, а автоматичні повторні спроби вичерпано. Перевірте, чи працює шлюз, і спробуйте ще раз.',
    resumeRetry: 'Повторити',
    nothingToBranch: 'Немає чого розгалужувати',
    branchNeedsChat: 'Почніть або відновіть чат перед розгалуженням.',
    sessionBusy: 'Сесія зайнята',
    branchStopCurrent: 'Зупиніть поточний хід, перш ніж розгалужувати цей чат.',
    branchNoText: 'У цьому повідомленні немає тексту для розгалуження.',
    branchTitle: n => `Чернетка: гілка #${n}`,
    branchFailed: 'Не вдалося створити гілку',
    deleteFailed: 'Не вдалося видалити',
    archived: 'Архівовано',
    archiveFailed: 'Не вдалося архівувати',
    cwdChangeFailed: 'Не вдалося змінити робочу директорію',
    cwdStagedTitle: 'Робочу директорію підготовлено',
    cwdStagedMessage:
      'Перезапустіть бекенд застосунку, щоб застосувати зміни робочої директорії до цього активного сеансу.',
    modelSwitchFailed: 'Не вдалося перемкнути модель',
    sessionExported: 'Сеанс експортовано',
    sessionExportFailed: 'Не вдалося експортувати сеанс',
    imageSaved: 'Зображення збережено',
    downloadStarted: 'Завантаження розпочато',
    restartToUseSaveImage: 'Перезапустіть OpenAmer Desktop, щоб скористатися функцією збереження зображення.',
    restartToSaveImages: 'Перезапустіть OpenAmer Desktop, щоб зберігати зображення',
    imageDownloadFailed: 'Не вдалося завантажити зображення',
    openImage: 'Відкрити зображення',
    downloadImage: 'Завантажити зображення',
    savingImage: 'Збереження зображення',
    imagePreviewFailed: 'Не вдалося попередньо переглянути зображення',
    imageAttach: 'Прикріплення зображення',
    imageWriteFailed: 'Не вдалося записати зображення на диск.',
    imageAttachFailed: 'Не вдалося прикріпити зображення',
    attachImages: 'Прикріпити зображення',
    clipboard: 'Буфер обміну',
    noClipboardImage: 'У буфері обміну немає зображення',
    clipboardPasteFailed: 'Не вдалося вставити з буфера обміну',
    dropFiles: 'Перетягніть файли',
    handoff: {
      pickPlatform: 'Виберіть призначення',
      success: platform => `Передано ${platform}. Можна продовжити тут будь-коли.`,
      systemNote: platform => `↻ Передано ${platform} — можна продовжити тут будь-коли.`,
      failed: error => `Не вдалося передати: ${error}`,
      timedOut: 'Час очікування шлюзу вичерпано. Чи запущено `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Щось пішло не так',
    boundaryTitle: 'В інтерфейсі сталася помилка',
    boundaryDesc: 'У поданні сталася неочікувана помилка. Ваші чати й налаштування збережено.',
    reloadWindow: 'Перезавантажити вікно',
    openLogs: 'Відкрити журнали'
  },
  ui: {
    search: {
      clear: 'Очистити пошук'
    },
    pagination: {
      label: 'пагінація',
      previous: 'Попередня',
      previousAria: 'Перейти на попередню сторінку',
      next: 'Наступна',
      nextAria: 'Перейти на наступну сторінку'
    },
    sidebar: {
      title: 'Бічна панель',
      description: 'Показує мобільну бічну панель.',
      toggle: 'Перемкнути бічну панель'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent готовий.',
          'Що ми сьогодні створюємо?',
          'Почніть з будь-чого.',
          'Ваш робочий простір за одним запитом.',
          'Готовий, коли ви будете готові.'
        ],
        bodies: [
          'Поставте запитання, вставте помилку або вкажіть репозиторій. Я можу читати код, запускати інструменти та допомагати з релізом.',
          'Опишіть завдання своїми словами. Я підберу потрібні інструменти, поясню свій план і узгоджу ризиковані кроки.',
          'Скиньте шлях до файлу, traceback або приблизну ідею. Я досліджу, запропоную наступні кроки та забезпечу можливість відкату.',
          'Шукайте в репозиторії, редагуйте файли, запускайте тести, відкривайте PR. Поставте мету, а я візьму на себе технічну рутину.',
          "Введіть завдання, запитання або фрагмент коду. Я пам'ятаю сесію, цитую джерела та зупиняюся, щоб запитати, якщо не впевнений."
        ]
      },
      catgirl: {
        headlines: [
          'ня~ над чим хакаємо?',
          '*потягується* готовий кодити, ня',
          'мррп! відкрито нову сесію',
          'хвіст піднято, кігті сховано',
          "няаа~ OpenAmer на зв'язку"
        ],
        bodies: [
          'встав файл, пошерсти баг або кинь репозиторій. я накинуся на невдалі тести й залишу чисті дифи, нян~',
          'опиши завдання. я пропатчу, протестую і замурчу над твоїм PR. обережно — я кусаю за невикористані імпорти!',
          'дай мені ціль, і я вистежу її по всьому коду. читаю, редагую, запускаю — і все це з рухливим хвостом.',
          'встав помилку або план. я дебажу як полюю: тихо, ретельно і з періодичними «зуміс».',
          'скажи слово, і я прочитаю твої файли, запущу тести й згорнуся клубочком у твоїй гілці з охайним комітом.'
        ]
      },
      concise: {
        headlines: ['Готово.', 'Очікування введення', 'Вперед.', 'У режимі очікування', 'Ваш хід'],
        bodies: [
          'Опишіть завдання. Я його виконаю.',
          'Вставте код, помилки або мету. Короткі відповіді, швидкі правки.',
          'Запитуйте. Я читатиму файли, запускатиму тести, відправлятиму патчі. Без води.',
          'Одного рядка достатньо. Я розпишу деталі лише тоді, коли це важливо.',
          'Команда, запитання або шлях до файлу. Решту я візьму на себе.'
        ]
      },
      creative: {
        headlines: [
          'Порожній репозиторій, курсор у очікуванні',
          'Чисте полотно, розігрітий компілятор',
          'Створімо щось',
          'Новий файл, нові можливості',
          'Муза підключена'
        ],
        bodies: [
          'Що ми побудуємо? Вставте ідею, напівзламану функцію або мрію. Я надам їй форми.',
          'Дайте мені іскру — функцію, рефакторинг, дикий прототип — і я перетворю це на робочий код.',
          'Опишіть те, чого ще не існує. Я підберу тести, файли та API для робочого чернетки.',
          'Приносьте задум, а не специфікацію. Ми можемо швидко створити прототип, потім уточнити його і переписати світ на полях.',
          'Розкажіть, чого ви прагнете. Я перемішаю приклади, адаптую фрагменти та залишу за собою охайний коміт.'
        ]
      },
      helpful: {
        headlines: [
          'Готовий, коли ви будете готові',
          'Чим я можу допомогти сьогодні?',
          'Почнімо',
          'Скажіть, що вам потрібно',
          'Привіт, це OpenAmer'
        ],
        bodies: [
          'Попросіть мене відкрити репозиторій, запустити тести, виправити баг або створити чернетку PR. Я проведу вас через усі кроки.',
          'Вкажіть на файл, вставте помилку або опишіть, що ви створюєте. А далі я візьму все на себе.',
          'Спробуйте: переглянь мій diff, запусти набір тестів або поясни цю функцію. Запитуйте що завгодно про свій код.',
          'Я можу редагувати файли, запускати команди, шукати в мережі та допомагати з підступними багами. Просто опишіть завдання.',
          'Поділіться шляхом до репозиторію або запитанням, щоб почати. Мої відповіді будуть чіткими, з посиланнями на файли, які я змінюю.'
        ]
      },
      hype: {
        headlines: [
          'ПОГНАЛИИИ! ГОТОВИЙ ДО РЕЛІЗУ!',
          'OPENAMER В СЕТІ. LFG.',
          'Нова сесія, нескінченні перемоги',
          'МАКСИМАЛЬНА КОНЦЕНТРАЦІЯ',
          'Готовий. Дуже готовий. Занадто готовий.'
        ],
        bodies: [
          'Вставляйте той баг, той репо, ту божевільну ідею фічі — Я ПОВНІСТЮ В ГРІ. Чисті diff-и. Зелені тести. ПРЯМО ЗАРАЗ.',
          'Кидайте завдання і дивіться, як я готую. Файли прочитані, тести запущені, PR відкриті — сьогодні ми НЕ програємо, друже.',
          'Несіть найгірший баг, що у вас є. Я прочитаю, виправлю, протестую і закоммічу так, ніби від цього залежить моє життя. ПОГНАЛИ.',
          'Опишіть завдання. Я пролечу крізь файли, розгромлю невдалі тести та залишу коміт, що просто РОЗРИВАЄ. Вперед, вперед, вперед.',
          'Дрібна одруківка чи величезний рефакторинг — не має значення. Сьогодні я відправляю чистий код. Назвіть завдання і за РОБОТУ.'
        ]
      },
      kawaii: {
        headlines: [
          'привііііт! готова допомогти! (^_^)',
          'openamer-chan тут! <3',
          'давай кодити разом!! :3',
          'чекаю на твоє бажання~',
          'готова і щаслива! (>.<)'
        ],
        bodies: [
          'встав баг або шлях до файлу, і я виправлю все дуже ніжно. тести, diff-и, PR — усе з особливою турботою! *іскри*',
          'розкажи, що ти створюєш! я люблю рефакторинги, крихітних помічників і великі страшні репозиторії (>w<)',
          "кидай помилку, ціль або цілу папку. я наведу лад із великою любов'ю та чистим повідомленням до коміту!",
          'одне завдання за раз, і все акуратно! я можу запускати тести, латати файли та знову зробити твій репо затишним <3',
          'скажи привіт або встав stack trace! немає занадто малих завдань чи занадто заплутаних репо. ми розплутаємо це разом!'
        ]
      },
      noir: {
        headlines: [
          'Інший репозиторій, інша дощова ніч',
          'Курсор блимає. І я також.',
          'OpenAmer. Код-детектив.',
          'Тиха ніч, відкритий промпт',
          'Немає занадто дрібних справ'
        ],
        bodies: [
          'Скажіть мені, що зламалося. Я прочитаю файли, зніму відбитки і залишу diff на столі до ранку.',
          'У вас баг. У мене терпіння і термінал. Назвіть справу, і я працюватиму над нею, поки вона не заговорить.',
          'Вставте stack trace, підозрілий файл, алібі. Я читаю між рядків і повертаюся з істиною.',
          'Кожен баг залишає слід. Дайте мені репозиторій і зачіпку — я піду по сліду, виправлю і закрию справу.',
          'Одруківка, segfault, ціла гнила архітектура — віддайте мені ключі. Я поверну з чистими тестами.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодувати — значить запитувати. Запитуйте.',
          'Блимаючий курсор, відкритий розум',
          'Почніть з одного запитання',
          'Поміркуйте над кодом, а потім говоріть',
          'Недосліджений репозиторій не варто запускати'
        ],
        bodies: [
          'Яка проблема стоїть перед вами? Опишіть її, і ми дослідимо її форму, причину та рішення.',
          'Кожен баг — це замасковане запитання. Поділіться своїм; я прочитаю, поміркую і поверну відповідь — та патч.',
          'Що ви бажаєте створити або зрозуміти? Я міркуватиму від перших принципів, редагуватиму та перевірятиму тестами.',
          'Опишіть результат, якого прагнете. Я досягну його через файли, тести та документацію і повідомлю про те, що знайшов по дорозі.',
          'Поділіться шляхом, головоломкою або принципом. Я простежу логіку, запропоную зміну та обґрунтую кожну правку.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Готовий пливти по репозиторію',
          'OpenAmer біля штурвала, аррр',
          'Яке завдання, капітане?',
          'Якорі піднято, клавіатура готова',
          'Йо-хо! Чекаю на накази'
        ],
        bodies: [
          'Назвіть свою здобич — баг, фічу, проклятий тест — і я вистежу її, друже. Diff-и на розграбування.',
          'Вкажіть мені на карти (код), і я залатаю корпус, вистрілю з гармат (тести) та підніму чистий PR.',
          'Встав помилку або план, ти, морський вовче. Я навігацію по stack trace і принесу скарб: зелені тести.',
          'Скажіть мені, де стоїть хрестик X. Я читаю, редагую і комічу з дисципліною справжньої команди, аррр.',
          'Кидайте мені баг, шлях до репозиторію або божевільну ідею. Я пограбую документацію і повернуся з робочим кодом.'
        ]
      },
      shakespeare: {
        headlines: [
          'Молю, яке завдання ти приніс?',
          'Слухай! OpenAmer готовий',
          'Які новини з твого репозиторію?',
          'Сцена готова, курсор блимає',
          'Скажи — і я діятиму'
        ],
        bodies: [
          'Назви свій баг, свій файл, свій стомлений тест — і я виправлю це рукою знавця й чесним діффом.',
          'Назви код, що тебе мучить. Я прочитаю, перегляну й створю патч — чесний і чистий.',
          'Покажи своє трасування стека або свою мрію. Я пройду файлами, запущу тести й доповім найпростішим віршем.',
          'Опишіть мету, добродію чи добродійко. Ваші гілки обріжуть, а баги виженуть з царини.',
          'Достатньо одного рядка наміру. Я читаю, редагую, комічу — і залишаю вашу історію незаплямованою.'
        ]
      },
      surfer: {
        headlines: [
          'Гей, друже, яке завдання?',
          'Хвилі чисті — готовий кодувати',
          'Тримаюся на хвилі біля запиту',
          'Радий допомогти, бро',
          'Приплив піднявся — курсор блимає'
        ],
        bodies: [
          'Кидайте файл, баг, складний стек-трейс — я витримаю. Чисті діфи, зелені тести, без падінь.',
          'Вставте шлях до репо або баг, який вас гризе. Запливемо, виправимо, відпливемо. Легко.',
          'Скажіть, що робимо: фіча, рефакторинг, хотфікс. Запущу тести, відправлю патч і збережу спокій, бро.',
          'Великий баг? Дрібна друкарська помилка? Повний перепис? Просто вкажіть. Я займуся кодом; ви відпочивайте з крутими комітами.',
          'Назвіть завдання — і почнемо. Я читаю, редагую, тестую й залишаю коміт, плавніший за світанковий патруль.'
        ]
      },
      teacher: {
        headlines: [
          'Заняття розпочато',
          'Що вивчаємо сьогодні?',
          'Готовий провести вас крок за кроком',
          'Давайте запитання',
          'Почнімо з основ'
        ],
        bodies: [
          'Запитуйте про будь-який файл, концепцію чи помилку. Я поясню причину, а не лише виправлення, і покажу приклад із розв’язанням.',
          'Вставте код для огляду, помилку для налагодження або концепцію для розбору. Я проведу вас крок за кроком.',
          'Опишіть проблему. Я розіб’ю її на частини, поясню кожну й залишу вас здатними наступну розв’язати самостійно.',
          'Разом прочитаємо код, знайдемо першопричину й побудуємо ментальну модель, яку ви зможете використати наступного разу.',
          'Назвіть тему або вставте фрагмент. Очікуйте пояснення, схеми словами й завдання для практики.'
        ]
      },
      technical: {
        headlines: [
          'Оболонку підключено. Очікую введення.',
          'Цикл агента неактивний',
          'Готово до відправлення',
          'Стандартний ввід відкрито',
          'Інструменти ініціалізовано'
        ],
        bodies: [
          'Вкажіть шлях до репозиторію, тест, що падає, або стек-трейс. Інструменти: файлова система, git, виконання, пошук, патч, http.',
          'Надішліть запит, щоб запустити виклики інструментів. Підтримує редагування кількох файлів, запуск тестів, операції git і вебзапити.',
          'Введіть завдання. Я спланую, викличу інструменти, перевірю результат. Журнали надходять потоком у реальному часі; діфи повертаються до застосування.',
          'Приймає природну мову або структуровані команди. Типовий процес: читання -> план -> патч -> тест -> звіт.',
          'файлова система, термінал, git, браузер, пошук. Опишіть зміну; я поверну діфи та вивід тестів.'
        ]
      },
      uwu: {
        headlines: [
          'уву готовий допомогти!',
          'OpenAmer-сан слухає',
          '*тихенькі звуки клавіатури*',
          'нумо все виправити разом!',
          'Чекаю на твою команду!'
        ],
        bodies: [
          'Встав багнутий файл або ціль~ я прочитаю, виправлю й перевірю, а в діффі будуть маленькі лапки ово',
          'Скажи мені завдання, хоч яке дрібне~ обіцяю чисті коміти й ніжні рефакторинги, ню~',
          'Кинь сюди текст помилки! Я знайду винуватця, виправлю й залишу за собою щасливий набір тестів ово',
          'Дай мені шлях до репо або баг і я подбаю про це уву. Гарчу на поганий код, а до тебе — ніжно~',
          'Я можу запускати тести, редагувати файли й відкривати PR «гляньте-будь-ласка». Лише скажи слово, друже уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Що ми сьогодні рухаємо?',
        'Що в тебе на думці?',
        'На що має глянути OpenAmer?',
        'З чого почнемо?',
        'Що потребує уваги?'
      ],
      bodies: [
        'Надішли баг, гілку, план або сиру ідею. Я огляну репо й перетворю це на наступний конкретний крок.',
        'Принесіть код, запитання чи застряглу частину. Спершу оціню ситуацію, а потім змінюватиму.',
        'Надішліть завдання, шлях із помилкою або недопрацьований план. Допоможу перетворити це на дії.',
        'Принесіть проблему, мету або файл. Спершу перевірю й зроблю наступний крок конкретним.',
        'Надішліть наявний контекст. Допоможу впорядкувати його в план або виправлення.'
      ]
    },
    personaMode: {
      headlines: [
        'Режим ${label} увімкнено. Над чим працюємо?',
        'Що має побачити ${label} OpenAmer?',
        'Режим ${label} готовий.',
        'За що має взятися ${label} OpenAmer?',
        'З чого почнемо?'
      ],
      bodies: [
        'Надішліть завдання, файл чи нечітку ідею. Використаю ваш налаштований голос і триматиму роботу в цьому репозиторії.',
        'Принесіть контекст або проблемне місце. Підлаштуюся під налаштовану вами особистість.',
        'Надішліть проблему, файл або ідею. Дотримуватимуся налаштованої вами особистості.',
        'Киньте завдання сюди. Я триматиму роботу в межах репозиторію.',
        'Дай контекст — і я відповім у режимі ${label}.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Вигляд',
    agent: 'Агент',
    help: 'Довідка',
    newSession: 'Новий сеанс',
    settings: 'Налаштування',
    sidebar: 'Бічна панель',
    fileBrowser: 'Переглядач файлів',
    layoutEditor: 'Редактор компонування',
    skills: 'Навички',
    cron: 'Заплановані завдання',
    profiles: 'Профілі',
    agents: 'Агенти',
    artifacts: 'Артефакти',
    keybinds: 'Клавіатурні скорочення',
    about: 'Про OpenAmer',
    search: 'Пошук',
    language: 'Мова',
    theme: 'Тема',
    themeLight: 'Світла',
    themeDark: 'Темна',
    themeSystem: 'Системна'
  }
})
