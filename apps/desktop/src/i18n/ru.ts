import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/ru'

// ru — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ru = defineLocale({
  common: {
    apply: 'Применить',
    back: 'Назад',
    save: 'Сохранить',
    saving: 'Сохранение…',
    cancel: 'Отмена',
    change: 'Изменить',
    choose: 'Выбрать',
    clear: 'Очистить',
    close: 'Закрыть',
    collapse: 'Свернуть',
    confirm: 'Подтвердить',
    connect: 'Подключить',
    connecting: 'Подключение',
    continue: 'Продолжить',
    copied: 'Скопировано',
    copy: 'Копировать',
    copyFailed: 'Не удалось скопировать',
    delete: 'Удалить',
    docs: 'Документация',
    done: 'Готово',
    error: 'Ошибка',
    expand: 'Развернуть',
    failed: 'Сбой',
    formatJson: 'Форматировать JSON',
    free: 'Бесплатно',
    loading: 'Загрузка…',
    notSet: 'Не задано',
    refresh: 'Обновить',
    remove: 'Удалить',
    replace: 'Заменить',
    retry: 'Повторить',
    run: 'Запустить',
    send: 'Отправить',
    set: 'Установить',
    skip: 'Пропустить',
    update: 'Обновить',
    tryHint: term => `Попробуйте «${term}»`,
    on: 'Вкл.',
    off: 'Выкл.'
  },
  fileMenu: {
    revealFinder: 'Показать в Finder',
    revealExplorer: 'Показать в Проводнике',
    revealFileManager: 'Открыть содержащую папку',
    revealInSidebar: 'Показать в дереве файлов',
    copyPath: 'Копировать путь',
    copyRelativePath: 'Копировать относительный путь',
    rename: 'Переименовать…',
    delete: 'Удалить',
    renameTitle: 'Переименовать',
    renameLabel: 'Новое имя',
    deleteTitle: name => `Удалить ${name}?`,
    deleteBody: 'Элемент будет перемещён в Корзину — его можно восстановить оттуда.',
    pathCopied: 'Путь скопирован'
  },
  boot: {
    ready: 'OpenAmer Desktop готов',
    desktopBootFailedWithMessage: message => `Не удалось запустить десктоп: ${message}`,
    steps: {
      connectingGateway: 'Подключение к шлюзу десктопа',
      loadingSettings: 'Загрузка настроек OpenAmer',
      loadingSessions: 'Загрузка недавних сессий',
      startingDesktopConnection: 'Запуск подключения десктопа',
      startingOpenAmerDesktop: 'Запуск OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Фоновый процесс OpenAmer завершился.',
      backgroundExitedDuringStartup: 'Фоновый процесс OpenAmer завершился во время запуска.',
      backendStopped: 'Бэкенд остановлен',
      desktopBootFailed: 'Не удалось запустить десктоп',
      gatewayConnectionLost: 'Соединение со шлюзом потеряно',
      gatewaySignInRequired: 'Требуется вход в шлюз',
      ipcBridgeUnavailable: 'IPC-мост десктопа недоступен.'
    },
    failure: {
      title: 'OpenAmer не удалось запустить',
      description:
        'Фоновый шлюз не запустился. Попробуйте один из шагов восстановления ниже. Ничто здесь не удаляет ваши чаты и настройки.',
      remoteTitle: 'Требуется вход на удалённый шлюз',
      remoteDescription:
        'Сессия удалённого шлюза истекла. Войдите снова, чтобы переподключиться. Ничто здесь не удаляет ваши чаты и настройки.',
      retry: 'Повторить',
      repairInstall: 'Восстановить установку',
      useLocalGateway: 'Использовать локальный шлюз',
      gatewaySettings: 'Настройки шлюза',
      back: 'Назад',
      openLogs: 'Открыть журналы',
      repairHint: 'Восстановление повторно запускает установщик и может занять несколько минут на новом компьютере.',
      remoteSignInHint: signInLabel =>
        `Выходит из сохранённой сессии удалённого браузера, затем открывает ${signInLabel}. Используйте «Использовать локальный шлюз», чтобы вернуться к встроенному бэкенду.`,
      signOutAndSignIn: 'Выйти и войти',
      remoteFailureHint: 'Проверьте URL и вход в настройках шлюза или переключитесь на локальный шлюз.',
      hideRecentLogs: 'Скрыть недавние журналы',
      showRecentLogs: 'Показать недавние журналы',
      signedInTitle: 'Выполнен вход',
      signedInMessage: 'Переподключение к удалённому шлюзу…',
      signInIncompleteTitle: 'Вход не завершён',
      signInIncompleteMessage: 'Окно входа закрылось до завершения аутентификации.',
      signInFailed: 'Не удалось войти',
      signInToRemoteGateway: 'Войти на удалённый шлюз',
      signInWithProvider: provider => `Войти через ${provider}`,
      identityProvider: 'ваш поставщик идентификации'
    }
  },
  notifications: {
    region: 'Уведомления',
    hide: 'Скрыть',
    show: 'Показать',
    more: count => `${count} ещё ${count === 1 ? 'уведомление' : 'уведомления'}`,
    clearAll: 'Очистить всё',
    dismiss: 'Закрыть уведомление',
    details: 'Детали',
    copyDetail: 'Копировать подробности',
    copyDetailFailed: 'Не удалось скопировать подробности уведомления',
    backendOutOfDateTitle: 'Бэкенд устарел',
    backendOutOfDateMessage:
      'Ваш бэкенд OpenAmer старее этой сборки десктопа и может работать некорректно. Обновите их, чтобы синхронизировать.',
    installMethodUnsupportedTitle: 'Неподдерживаемый способ установки',
    updateOpenAmer: 'Обновить OpenAmer',
    updateReadyTitle: 'Обновление готово',
    updateReadyMessage: count => `${count} новое ${count === 1 ? 'изменение' : 'изменения'} доступно.`,
    seeWhatsNew: 'Что нового',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT требует ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs отклонил API-ключ (401).',
      gatewayAuthFailed: 'Ошибка аутентификации шлюза — проверьте ваш API_SERVER_KEY.',
      methodNotAllowed:
        'Бэкенд десктопа отклонил запрос (405 Method Not Allowed). Попробуйте перезапустить OpenAmer Desktop.',
      microphonePermission: 'Доступ к микрофону отклонён.',
      openaiRejectedApiKey: 'OpenAI отклонил API-ключ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI отклонил API-ключ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS требует VOICE_TOOLS_OPENAI_KEY или OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Настройте распознавание речи, чтобы использовать голосовой режим.',
      couldNotStartSession: 'Не удалось запустить голосовую сессию',
      microphoneAccessDenied: 'Доступ к микрофону отклонён.',
      microphoneConstraintsUnsupported: 'Ограничения микрофона не поддерживаются этим устройством.',
      microphoneFailed: 'Сбой микрофона',
      microphoneInUse: 'Микрофон уже используется другим приложением.',
      microphonePermissionDenied: 'Доступ к микрофону отклонён.',
      microphoneStartFailed: 'Не удалось начать запись с микрофона.',
      microphoneUnsupported: 'Эта среда не поддерживает запись с микрофона.',
      noMicrophone: 'Микрофон не найден.',
      noSpeechDetected: 'Речь не обнаружена',
      playbackFailed: 'Сбой воспроизведения голоса',
      recordingFailed: 'Сбой записи голоса',
      transcriptionFailed: 'Сбой транскрипции голоса',
      transcriptionUnavailable: 'Транскрипция голоса пока недоступна.',
      tryRecordingAgain: 'Попробуйте записать снова.',
      unavailable: 'Голос недоступен'
    },
    native: {
      approvalTitle: 'Требуется одобрение',
      approveAction: 'Одобрить',
      rejectAction: 'Отклонить',
      inputTitle: 'Требуется ввод',
      inputBody: 'OpenAmer ожидает вашего ответа.',
      turnDoneTitle: 'OpenAmer завершил',
      turnDoneBody: 'Ответ готов.',
      turnErrorTitle: 'Ход завершился ошибкой',
      backgroundDoneTitle: 'Фоновая задача завершена',
      backgroundFailedTitle: 'Фоновая задача завершилась ошибкой',
      creditsTitle: 'Кредиты'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Активен программный рендеринг — обнаружен удалённый дисплей (${reason}). Ускорение GPU отключено для предотвращения мерцания.`
  },
  billingBlock: {
    titleOpenamer: 'Кредиты OpenAmer исчерпаны',
    titleProvider: provider => `Кредиты исчерпаны — ${provider}`,
    fallbackMessage: 'На вашем счёте закончились кредиты. Добавьте кредиты, чтобы продолжить.',
    openBilling: 'Открыть биллинг',
    addCredits: 'Добавить кредиты',
    dismiss: 'Закрыть'
  },
  titlebar: {
    hideSidebar: 'Скрыть боковую панель',
    showSidebar: 'Показать боковую панель',
    search: 'Поиск',
    searchTitle: 'Поиск сессий, представлений и действий',
    swapSidebarSides: 'Переместить боковую панель',
    swapSidebarSidesTitle: 'Поменять стороны сессий и обозревателя файлов',
    hideRightSidebar: 'Скрыть правую боковую панель',
    showRightSidebar: 'Показать правую боковую панель',
    muteHaptics: 'Отключить отклик',
    unmuteHaptics: 'Включить отклик',
    openSettings: 'Открыть настройки',
    openStarmap: 'Открыть граф памяти',
    openKeybinds: 'Сочетания клавиш',
    layoutEditor: 'Редактор раскладки',
    layoutEditorTitle: 'Редактор раскладки — Cmd/Ctrl+клик сбрасывает раскладку',
    minimize: 'Свернуть',
    maximize: 'Развернуть',
    closeWindow: 'Закрыть'
  },
  keybinds: {
    title: 'Сочетания клавиш',
    subtitle: open => `Нажмите сочетание, чтобы переназначить · ${open} снова открывает эту панель.`,
    search: 'Поиск сочетаний…',
    rebind: 'Переназначить',
    reset: 'Сбросить по умолчанию',
    resetAll: 'Сбросить все',
    pressKey: 'Нажмите клавишу…',
    set: 'задано',
    conflictWith: label => `Также назначено на «${label}»`,
    categories: {
      composer: 'Поле ввода',
      profiles: 'Профили',
      session: 'Сеанс',
      navigation: 'Навигация',
      view: 'Вид'
    },
    actions: {
      'keybinds.openPanel': 'Открыть сочетания клавиш',
      'nav.commandPalette': 'Открыть палитру команд',
      'nav.commandCenter': 'Открыть центр команд',
      'nav.settings': 'Открыть настройки',
      'nav.profiles': 'Открыть профили',
      'nav.skills': 'Открыть навыки',
      'nav.messaging': 'Открыть сообщения',
      'nav.artifacts': 'Открыть артефакты',
      'nav.cron': 'Открыть запланированные задачи',
      'nav.agents': 'Открыть агентов',
      'session.new': 'Новая сессия',
      'session.newTab': 'Новая вкладка сессии',
      'session.newWindow': 'Новое окно',
      'session.next': 'Следующая сессия',
      'session.prev': 'Предыдущая сессия',
      'session.slot.1': 'Перейти к недавней сессии 1',
      'session.slot.2': 'Перейти к недавней сессии 2',
      'session.slot.3': 'Перейти к недавней сессии 3',
      'session.slot.4': 'Перейти к недавней сессии 4',
      'session.slot.5': 'Перейти к недавней сессии 5',
      'session.slot.6': 'Перейти к недавней сессии 6',
      'session.slot.7': 'Перейти к недавней сессии 7',
      'session.slot.8': 'Перейти к недавней сессии 8',
      'session.slot.9': 'Перейти к недавней сессии 9',
      'session.focusSearch': 'Поиск сессий',
      'session.togglePin': 'Закрепить / открепить текущую сессию',
      'workspace.newWorktree': 'Новое рабочее дерево',
      'composer.focus': 'Фокус на поле ввода',
      'composer.modelPicker': 'Открыть выбор модели',
      'composer.voice': 'Начать / остановить голосовой разговор',
      'view.toggleSidebar': 'Показать / скрыть боковую панель сессий',
      'view.toggleRightSidebar': 'Показать / скрыть браузер файлов',
      'view.toggleReview': 'Показать / скрыть панель проверки',
      'view.showFiles': 'Показать файловый браузер',
      'view.showTerminal': 'Показать/скрыть терминал',
      'view.newTerminal': 'Новый терминал',
      'view.nextTerminal': 'Следующий терминал',
      'view.prevTerminal': 'Предыдущий терминал',
      'view.closeTerminal': 'Закрыть терминал',
      'view.terminalSelection': 'Отправить выделение терминала в композер',
      'view.closeTab': 'Закрыть вкладку',
      'view.reopenTab': 'Открыть закрытую вкладку',
      'view.flipPanes': 'Поменять стороны панели',
      'appearance.toggleMode': 'Переключить светлую / тёмную тему',
      'profile.default': 'Переключиться на профиль по умолчанию',
      'profile.switch.1': 'Переключиться на профиль 1',
      'profile.switch.2': 'Переключиться на профиль 2',
      'profile.switch.3': 'Переключиться на профиль 3',
      'profile.switch.4': 'Переключиться на профиль 4',
      'profile.switch.5': 'Переключиться на профиль 5',
      'profile.switch.6': 'Переключиться на профиль 6',
      'profile.switch.7': 'Переключиться на профиль 7',
      'profile.switch.8': 'Переключиться на профиль 8',
      'profile.switch.9': 'Переключиться на профиль 9',
      'profile.switch.10': 'Переключиться на профиль 10',
      'profile.switch.11': 'Переключиться на профиль 11',
      'profile.switch.12': 'Переключиться на профиль 12',
      'profile.switch.13': 'Переключиться на профиль 13',
      'profile.switch.14': 'Переключиться на профиль 14',
      'profile.switch.15': 'Переключиться на профиль 15',
      'profile.switch.16': 'Переключиться на профиль 16',
      'profile.switch.17': 'Переключиться на профиль 17',
      'profile.switch.18': 'Переключиться на профиль 18',
      'profile.next': 'Следующий профиль',
      'profile.prev': 'Предыдущий профиль',
      'profile.toggleAll': 'Переключить вид всех профилей',
      'profile.create': 'Создать профиль',
      'composer.send': 'Отправить сообщение',
      'composer.newline': 'Вставить новую строку',
      'composer.steer': 'Направлять текущий ход',
      'composer.queue': 'Сообщение в очередь',
      'composer.sendQueued': 'Отправить следующий ход из очереди',
      'composer.mention': 'Ссылки на файлы, папки, URL',
      'composer.slash': 'Палитра слэш-команд',
      'composer.help': 'Краткая справка',
      'composer.history': 'Переключение поповера / истории',
      'composer.cancel': 'Закрыть поповер · отменить запуск'
    }
  },
  language: {
    label: 'Язык',
    description: 'Выберите язык интерфейса десктопа.',
    saving: 'Сохранение языка…',
    saveError: 'Не удалось обновить язык',
    switchTo: 'Сменить язык',
    searchPlaceholder: 'Поиск языков…',
    noResults: 'Языки не найдены'
  },
  settings: {
    closeSettings: 'Закрыть настройки',
    exportConfig: 'Экспортировать конфигурацию',
    importConfig: 'Импортировать конфигурацию',
    resetToDefaults: 'Сбросить к значениям по умолчанию',
    resetConfirm: 'Сбросить все настройки к значениям OpenAmer по умолчанию?',
    exportFailed: 'Не удалось экспортировать',
    resetFailed: 'Не удалось сбросить',
    nav: {
      providers: 'Провайдеры',
      providerAccounts: 'Учётные записи',
      providerApiKeys: 'API-ключи',
      providerCustomEndpoints: 'Пользовательские эндпоинты',
      gateway: 'Шлюз',
      apiKeys: 'Инструменты и ключи',
      keybinds: 'Сочетания клавиш',
      keysTools: 'Инструменты',
      keysSettings: 'Настройки',
      mcp: 'MCP',
      archivedChats: 'Архивные чаты',
      about: 'О программе',
      billing: 'Биллинг',
      notifications: 'Уведомления',
      plugins: 'Плагины',
      groups: {
        chat: 'Чат и ответы',
        connect: 'Доступ и ключи',
        behavior: 'Поведение',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Дисплей',
        language: 'Язык',
        pet: 'Компаньон',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Основная модель',
        fallback: 'Резервные модели',
        auxiliary: 'Вспомогательные модели',
        subagents: 'Субагенты',
        moa: 'Смесь агентов'
      }
    },
    plugins: {
      title: 'Плагины рабочего стола',
      blurb:
        'Расширения интерфейса, загружаемые в это приложение — встроенные в сборку или добавленные в папку desktop-plugins (включая созданные OpenAmer). Отключение выгружает плагин на лету и сохраняется после перезапуска.',
      count: n => `${n} установлено`,
      openFolder: 'Открыть папку плагинов',
      rescan: 'Пересканировать',
      reveal: 'Показать в файловом менеджере',
      enable: 'Включить',
      disable: 'Отключить',
      failed: 'ошибка',
      empty: 'Плагины рабочего стола ещё не установлены.',
      kinds: {
        bundled: 'встроенный',
        disk: 'на диске',
        runtime: 'среда выполнения'
      },
      manage: 'Управление плагинами агента'
    },
    notifications: {
      title: 'Уведомления',
      intro:
        'Системные уведомления рабочего стола, отдельно от всплывающих сообщений в приложении. Они локальны для устройства — на каждом компьютере свои настройки.',
      enableAll: 'Включить уведомления',
      enableAllDesc: 'Главный переключатель. Отключите его, чтобы заглушить все уведомления ниже.',
      focusedHint: 'Оповещения о завершении срабатывают только когда OpenAmer работает в фоне.',
      kinds: {
        approval: {
          label: 'Требуется подтверждение',
          description: 'Команда ждёт вашего подтверждения или отклонения.'
        },
        input: {
          label: 'Требуется ввод',
          description: 'OpenAmer задал вопрос или требует пароль или секрет.'
        },
        turnDone: {
          label: 'Ответ готов',
          description: 'Ход завершился, пока OpenAmer работал в фоне.'
        },
        turnError: {
          label: 'Ход не удался',
          description: 'Ход завершился с ошибкой.'
        },
        backgroundDone: {
          label: 'Фоновая задача завершена',
          description: 'Команда терминала, запущенная в фоне, завершилась.'
        },
        credits: {
          label: 'Оповещения о кредитах',
          description: 'Доступ к кредитам приостановлен или восстановлен.'
        }
      },
      test: 'Отправить тестовое уведомление',
      testTitle: 'OpenAmer',
      testBody: 'Уведомления работают.',
      testSent:
        'Тест отправлен. Если ничего не появилось, проверьте разрешения на уведомления в ОС и режим «Фокус»/«Не беспокоить».',
      testUnsupported: 'Эта система не поддерживает системные уведомления.',
      completionSoundTitle: 'Звук завершения',
      completionSoundDesc: 'Воспроизводится, когда агент заканчивает работу. Выберите пресет и прослушайте его здесь.',
      completionSoundPreview: 'Прослушать'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Внешний вид',
      workspace: 'Рабочее пространство',
      safety: 'Безопасность',
      memory: 'Память и контекст',
      voice: 'Голос',
      advanced: 'Дополнительно'
    },
    searchPlaceholder: {
      about: 'О приложении OpenAmer Desktop',
      config: 'Поиск настроек...',
      gateway: 'Подключение к Gateway...',
      keys: 'Поиск ключей API...',
      mcp: 'Поиск серверов MCP...',
      sessions: 'Поиск архивных сессий...'
    },
    modeOptions: {
      light: {
        label: 'Светлая',
        description: 'Яркие поверхности'
      },
      dark: {
        label: 'Тёмная',
        description: 'Пространство с меньшим блеском'
      },
      system: {
        label: 'Система',
        description: 'Следовать оформлению системы'
      }
    },
    appearance: {
      title: 'Внешний вид',
      intro:
        'Это настройки отображения только для десктопа. Режим управляет яркостью; тема управляет палитрой акцентов и стилем чата.',
      colorMode: 'Цветовой режим',
      colorModeDesc: 'Выберите фиксированный режим или позвольте OpenAmer следовать настройкам системы.',
      toolViewTitle: 'Отображение вызовов инструментов',
      toolViewDesc:
        '«Продукт» скрывает необработанные данные инструментов; «Технический» показывает полный ввод/вывод.',
      uiScaleTitle: 'Масштаб интерфейса',
      uiScaleDesc: (percent: number) =>
        `Масштабирует текст и элементы управления во всём приложении. Также работают Cmd/Ctrl с +, - и 0. Текущий: ${percent}%.`,
      translucencyTitle: 'Прозрачность окна',
      translucencyDesc: 'Видите свой рабочий стол сквозь всё окно. Только macOS и Windows.',
      backdropTitle: 'Фон чата',
      backdropDesc: 'Тусклое изображение статуи за разговором.',
      embedsTitle: 'Встроенное содержимое',
      embedsDesc:
        'Богатые предпросмотры загружаются со сторонних сайтов (YouTube, X, …). «Спрашивать» показывает заглушку, пока вы не разрешите каждый; «Всегда» загружает автоматически; «Выкл.» оставляет обычные ссылки.',
      embedsAsk: 'Спрашивать',
      embedsAlways: 'Всегда',
      embedsOff: 'Выкл.',
      embedsReset: (count: number) => `Сброс ${count} разрешён ${count === 1 ? 'сервис' : 'сервисы'}`,
      product: 'Продукт',
      productDesc: 'Дружелюбная активность инструментов с краткими сводками.',
      technical: 'Технический',
      technicalDesc: 'Включает необработанные аргументы/результаты и низкоуровневые детали.',
      themeTitle: 'Тема',
      themeDesc: 'Только палитры десктопа. Выбранный режим применяется поверх.',
      themeProfileNote: profile => `Сохранено для профиля ${profile} — каждый профиль хранит свою тему.`,
      installTitle: 'Установить из VS Code',
      installDesc:
        'Вставьте идентификатор расширения Marketplace (напр. dracula-theme.theme-dracula), чтобы преобразовать его цветовую тему в палитру десктопа.',
      installPlaceholder: 'издатель.расширение',
      installButton: 'Установить',
      installing: 'Установка…',
      installError: 'Не удалось установить эту тему.',
      installed: name => `«${name}» установлено.`,
      removeTheme: 'Удалить тему',
      importedBadge: 'Импортировано',
      pet: {
        title: 'Питомец',
        intro:
          'Заведите анимированного маскота petdex, который плавает поверх приложения и реагирует на действия OpenAmer — бежит во время выполнения инструментов, празднует при успехе и грустит при ошибках.',
        restartHint:
          'Питомцам нужен быстрый перезапуск — текущее приложение запущено до добавления этой функции. Закройте и снова откройте OpenAmer, затем вернитесь сюда.',
        on: 'Вкл.',
        off: 'Выкл.',
        scaleTitle: 'Размер',
        scaleDesc: 'Измените размер плавающего маскота. Применяется сразу везде.',
        roamTitle: 'Блуждание',
        roamDesc: 'Позвольте питомцу самостоятельно бродить по окну в простое.',
        chooseTitle: 'Выберите питомца',
        chooseDesc: 'Выбор устанавливает его (при необходимости) и делает активным.',
        searchPlaceholder: 'Поиск питомцев…',
        unreachable: 'Не удалось связаться с галереей petdex. Проверьте подключение и откройте страницу заново.',
        noMatch: query => `Нет питомцев, соответствующих "${query}".`,
        installedTag: 'установлено',
        generatedTag: 'Сгенерировано',
        countCapped: (cap, total) => `Показано ${cap} из ${total} — введите, чтобы сузить.`,
        count: n => `${n} ${n === 1 ? 'питомец' : 'питомцы'}.`,
        uninstall: name => `Удалить ${name}`,
        delete: name => `Удалить ${name}`,
        deleteTitle: name => `Удалить ${name}?`,
        deleteBody: 'Это безвозвратно удалит питомца — его нельзя будет установить заново.',
        deleteConfirm: 'Удалить',
        rename: name => `Переименовать ${name}`,
        renameTitle: 'Переименовать питомца',
        renamePlaceholder: 'Назовите питомца',
        renameSave: 'Сохранить',
        exportPet: name => `Экспортировать ${name}`,
        adoptFailed: slug => `Не удалось принять ${slug}`,
        uninstallFailed: slug => `Не удалось удалить ${slug}`,
        renameFailed: slug => `Не удалось переименовать ${slug}`,
        exportFailed: slug => `Не удалось экспортировать ${slug}`,
        noneAvailable: 'Сейчас нет доступных питомцев для включения.',
        turnOnFailed: 'Не удалось включить питомца.',
        turnOffFailed: 'Не удалось отключить питомца.'
      },
      themeDescriptions: {
        cyberpunk: 'Неоново-зелёный на чёрном — матричный терминал',
        ember: 'Тёплый багровый и бронзовый — атмосфера кузницы',
        midnight: 'Глубокий сине-фиолетовый с холодными акцентами',
        mono: 'Чистые оттенки серого — минималистично и по делу',
        openamer: 'Стеклянные нейтральные тона с синими акцентами OpenAmer',
        'openamer-2026': 'Нейтральный серый, почти чёрные действия, пилюльный композер — стандарт 2026 года',
        slate: 'Холодный сланцевый синий — тема для разработчиков',
        'openamer-2027': 'Многослойный бумажный холст, обсидиановая тьма, один синий сигнал — стандарт 2027'
      },
      themeSearchPlaceholder: 'Ищите свои темы или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer для ПК',
      version: value => `Версия ${value}`,
      versionUnavailable: 'Версия недоступна',
      updates: 'Обновления',
      checkNow: 'Проверить сейчас',
      checking: 'Проверка…',
      seeWhatsNew: 'Что нового',
      updateNow: 'Обновить сейчас',
      releaseNotes: 'Примечания к выпуску',
      onLatest: 'У вас последняя версия.',
      installing: 'Обновление сейчас устанавливается.',
      cantUpdate: 'Эта сборка не может обновить себя из приложения.',
      cantReach: 'Не удалось связаться с сервером обновлений.',
      tapCheck: 'Нажмите «Проверить сейчас», чтобы искать обновления.',
      updateReady: count => `Готово новое обновление (включено ${count} ${count === 1 ? 'изменение' : 'изменения'}).`,
      lastChecked: age => `Последняя проверка ${age}`,
      justNowSuffix: ' · только что',
      automaticUpdates: 'Автоматические обновления',
      automaticUpdatesDesc: 'OpenAmer автоматически проверяет обновления в фоне и уведомляет, когда одно готово.',
      branchCommit: (branch, commit) => `Ветка ${branch} · Коммит ${commit}`,
      never: 'никогда',
      justNow: 'только что',
      minAgo: count => `${count} мин назад`,
      hoursAgo: count => `${count} ч назад`,
      daysAgo: count => `${count} дн назад`
    },
    config: {
      none: 'Нет',
      noneParen: '(нет)',
      builtinOnly: 'Только встроенные',
      notSet: 'Не задано',
      commaSeparated: 'значения через запятую',
      loading: 'Загрузка конфигурации OpenAmer...',
      emptyTitle: 'Нечего настраивать',
      emptyDesc: 'В этом разделе нет настраиваемых параметров.',
      failedLoad: 'Не удалось загрузить настройки',
      autosaveFailed: 'Не удалось выполнить автосохранение',
      imported: 'Конфигурация импортирована',
      invalidJson: 'Некорректный JSON конфигурации',
      keepAwakeTitle: 'Не давать компьютеру засыпать',
      keepAwakeDesc:
        'Не давайте компьютеру засыпать, чтобы длительные или ночные запуски продолжались. Экран может по-прежнему затемняться.'
    },
    credentials: {
      pasteKey: 'Вставить ключ',
      pasteLabelKey: label => `Вставить ключ ${label}`,
      optional: 'Необязательно',
      enterValueFirst: 'Сначала введите значение.',
      couldNotSave: 'Не удалось сохранить учетные данные.',
      remove: 'Удалить',
      getKey: 'Получить ключ',
      saving: 'Сохранение'
    },
    envActions: {
      actionsFor: label => `Действия для ${label}`,
      credentialActions: 'Действия с учётными данными',
      manageInKeys: 'Управление в разделе API-ключей',
      docs: 'Документация',
      hideValue: 'Скрыть значение',
      revealValue: 'Показать значение',
      replace: 'Заменить',
      set: 'Задать',
      clear: 'Очистить'
    },
    gateway: {
      loading: 'Загрузка настроек шлюза...',
      unavailableTitle: 'Настройки шлюза недоступны',
      unavailableDesc: 'IPC-мост приложения не предоставляет настройки шлюза.',
      title: 'Подключение к шлюзу',
      envOverride: 'переопределение env',
      intro:
        'OpenAmer Desktop по умолчанию запускает собственный локальный шлюз. Используйте удалённый шлюз, если приложение должно управлять уже запущенным бэкендом OpenAmer на другой машине или за доверенным прокси. Выберите профиль ниже, чтобы задать ему собственный удалённый хост.',
      appliesTo: 'Применяется к',
      allProfiles: 'Все профили',
      defaultConnection: 'Подключение по умолчанию для каждого профиля без собственного переопределения.',
      profileConnection: profile =>
        `Подключение используется только когда активен профиль «${profile}». Выберите «Использовать шлюз по умолчанию», чтобы убрать переопределение.`,
      envOverrideTitle: 'Этот сеанс приложения управляется переменными среды.',
      envOverrideDesc:
        'Сбросьте OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN, чтобы использовать сохранённую ниже настройку.',
      modeTitle: 'Режим подключения',
      localTitle: 'Локальный шлюз',
      localDesc: 'Запуск приватного бэкенда OpenAmer на localhost. Это режим по умолчанию, он работает офлайн.',
      inheritTitle: 'Использовать шлюз по умолчанию',
      inheritDesc: 'Удаляет переопределение этого профиля и использует подключение по умолчанию.',
      remoteTitle: 'Удалённый шлюз',
      remoteDesc: 'Подключите эту оболочку к удалённому бэкенду OpenAmer.',
      remoteAuthHint:
        'Размещённые шлюзы используют OAuth или имя пользователя с паролем; самостоятельно размещённые — токен сессии.',
      cloudTitle: 'OpenAmer Облако',
      cloudDesc:
        'Войдите один раз в OpenAmer Cloud и выберите агентов из своей учётной записи — URL вставлять не нужно.',
      cloudSignInTitle: 'OpenAmer Облако',
      cloudSignIn: 'Вход в OpenAmer Cloud',
      cloudSignedIn: 'Выполнен вход в OpenAmer Cloud',
      cloudNeedsSignIn: 'Войдите в OpenAmer Cloud, чтобы найти агентов в своей учётной записи.',
      cloudSignedInDesc: 'Вы вошли в систему. Выберите агента ниже; сессия обновляется автоматически.',
      cloudAgentsTitle: 'Ваши агенты',
      cloudOrgPickerTitle: 'Выберите организацию',
      cloudOrgSelect: 'Выбрать',
      cloudOrgChange: 'Сменить организацию',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudLoadingAgents: 'Загрузка ваших агентов…',
      cloudNoAgents: {
        before: 'В этой учётной записи агенты не найдены. Создайте агента в ',
        linkText: 'Портал OpenAmer',
        after: ', затем обновите.'
      },
      cloudRefresh: 'Обновить',
      cloudConnect: 'Подключить',
      cloudConnecting: 'Подключение…',
      cloudDiscoverFailed: 'Не удалось загрузить ваших агентов OpenAmer Cloud',
      cloudConnectFailed: 'Не удалось подключиться к этому агенту',
      cloudSignInFailed: 'Не удалось войти в OpenAmer Cloud',
      cloudSignedOutTitle: 'Вы вышли из OpenAmer Cloud',
      cloudSignedOutMessage: 'Сеанс OpenAmer Cloud очищен.',
      cloudConnectedTitle: 'Подключено',
      cloudConnectedPill: 'Подключено',
      cloudConnectedTo: name => `Подключено к ${name}.`,
      cloudAgentProvisioning: 'Подготовка…',
      cloudStatusLabel: status => `Статус: ${status}`,
      remoteUrlTitle: 'Удалённый URL',
      remoteUrlDesc: 'Базовый URL серверной части удалённой панели. Префиксы пути поддерживаются, например /openamer.',
      probing: 'Проверка способа аутентификации шлюза…',
      probeError: 'Не удалось связаться со шлюзом. Проверьте URL — метод аутентификации появится, когда он ответит.',
      signedIn: 'Вход выполнен',
      signIn: 'Войти',
      signOut: 'Выйти',
      signInWith: provider => `Войти с помощью ${provider}`,
      authTitle: 'Аутентификация',
      authSignedInPassword:
        'Этот шлюз использует имя пользователя и пароль. Вы вошли; сеанс обновляется автоматически.',
      authSignedInOauth: 'Этот шлюз использует OAuth. Вы вошли; сеанс обновляется автоматически.',
      authNeedsPassword:
        'Этот шлюз использует имя пользователя и пароль. Войдите, чтобы авторизовать это настольное приложение.',
      authNeedsOauth: provider =>
        `Этот шлюз использует OAuth. Войдите с помощью ${provider}, чтобы авторизовать это настольное приложение.`,
      tokenTitle: 'Токен сеанса',
      tokenDesc:
        'Токен сессии панели управления для доступа через REST и WebSocket. Оставьте пустым, чтобы использовать сохранённый токен.',
      existingToken: value => `Существующий токен ${value}`,
      savedToken: 'сохранён',
      pasteSessionToken: 'Вставьте токен сессии',
      testRemote: 'Проверить удалённое подключение',
      saveForRestart: 'Сохранить до следующего перезапуска',
      saveAndReconnect: 'Сохранить и переподключиться',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Показать desktop.log в файловом менеджере — полезно, если шлюз не запускается.',
      openLogs: 'Открыть журналы',
      incompleteTitle: 'Удалённый шлюз не настроен',
      incompleteSignIn: 'Введите URL удалённого шлюза и войдите, прежде чем переключаться на удалённый режим.',
      incompleteToken: 'Введите URL удалённого шлюза и токен сессии, прежде чем переключаться на удалённый режим.',
      incompleteSignInTest: 'Введите URL удалённого шлюза и войдите перед проверкой.',
      incompleteTokenTest: 'Введите URL удалённого шлюза и токен сессии перед проверкой.',
      enterUrlFirst: 'Сначала введите URL удалённого шлюза.',
      restartingTitle: 'Перезапуск подключения к шлюзу',
      savedTitle: 'Настройки шлюза сохранены',
      restartingMessage: 'OpenAmer Desktop переподключится с сохранёнными настройками — оболочка останется открытой.',
      savedMessage: 'Сохранено до следующего перезапуска.',
      connectedTo: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Удаленный шлюз доступен',
      signedOutTitle: 'Вы вышли',
      signedOutMessage: 'Сеанс удаленного шлюза очищен.',
      failedLoad: 'Не удалось загрузить настройки шлюза',
      signInFailed: 'Не удалось войти',
      signOutFailed: 'Не удалось выйти',
      testFailed: 'Не удалось проверить удаленный шлюз',
      applyFailed: 'Не удалось применить настройки шлюза',
      saveFailed: 'Не удалось сохранить настройки шлюза',
      sshTitle: 'Подключиться по SSH',
      sshDesc:
        'OpenAmer запускается на удаленном хосте по SSH и туннелируется в это приложение — ничего не нужно запускать или открывать наружу самостоятельно. Требуется рабочий доступ к хосту по SSH с использованием ключей.',
      sshTrustHint:
        'Первый полученный ключ хоста считается доверенным и закрепляется; при последующих изменениях подключение блокируется.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'пользователь@хост или псевдоним Host из ~/.ssh/config.',
      sshHostPick: 'Выберите хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Псевдоним хоста из ~/.ssh/config или «Другой», чтобы ввести вручную.',
      sshHostCustom: 'Другой (ввести вручную)…',
      sshUserTitle: 'Пользователь',
      sshUserDesc: 'Пусто = ~/.ssh/config или текущий пользователь.',
      sshUserPlaceholder: 'из ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Пусто = 22 или порт из ~/.ssh/config.',
      sshKeyTitle: 'Файл ключа',
      sshKeyDesc: 'Путь к закрытому ключу. Пусто = ssh-agent или ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Путь к OpenAmer (необязательно)',
      sshOpenAmerPathDesc: 'Полный путь к удалённому двоичному файлу openamer. Пусто = автоопределение.',
      sshOpenAmerPathPlaceholder: 'автоопределение',
      sshTestConnection: 'Проверить SSH',
      sshConnect: 'Подключиться',
      sshButtonsHint: 'Сохранение применится при следующем запуске. «Подключиться» переподключит сейчас.',
      sshReachable: (host, platform) => `Доступен: ${host} (${platform}) — OpenAmer найден`,
      sshIncompleteHost: 'Укажите SSH-хост перед подключением.',
      sshErrUnreachable: 'Не удалось подключиться к хосту по SSH. Проверьте хост, порт и сеть.',
      sshErrAuth:
        'Не удалось пройти SSH-аутентификацию. Загрузите ключ в ssh-agent (ssh-add) или укажите IdentityFile в ~/.ssh/config — OpenAmer запускает ssh в неинтерактивном режиме.',
      sshErrHostKey:
        'Ключ хоста ИЗМЕНИЛСЯ с момента последнего подключения. Убедитесь, что это ожидаемо, затем выполните ssh-keygen -R <host> и подключитесь снова.',
      sshErrNotInstalled:
        'OpenAmer не установлен на удалённом хосте. Установите его там (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) или укажите путь к OpenAmer.',
      sshErrPlatform:
        'Неподдерживаемая удалённая платформа. Режим SSH в OpenAmer Desktop поддерживает удалённые хосты Linux, macOS и Windows.',
      sshErrTimeout:
        'Время ожидания SSH-подключения истекло. Хост может быть недоступен или находиться в спящем режиме.',
      sshErrUpdateRequired: 'Обновите OpenAmer на удалённом хосте перед подключением через настольный SSH.',
      sshErrUnknown: 'Не удалось подключиться по SSH.'
    },
    keys: {
      loading: 'Загрузка ключей API и учётных данных...',
      failedLoad: 'Не удалось загрузить ключи API',
      empty: 'В этой категории пока ничего не настроено.'
    },
    mcp: {
      loading: 'Загрузка серверов MCP...',
      failedLoad: 'Не удалось загрузить конфигурацию MCP',
      nameRequiredTitle: 'Укажите имя',
      nameRequiredMessage: 'Задайте ключ конфигурации для этого сервера MCP.',
      objectRequired: 'Конфигурация сервера должна быть объектом JSON',
      invalidJson: 'Некорректный JSON MCP',
      saveFailed: 'Не удалось сохранить',
      removeFailed: 'Не удалось удалить',
      gatewayUnavailableTitle: 'Шлюз недоступен',
      gatewayUnavailableMessage: 'Переподключите шлюз перед перезагрузкой MCP.',
      reloadedTitle: 'Инструменты MCP перезагружены',
      reloadedMessage: 'Новые схемы инструментов применяются к новым ходам.',
      reloadFailed: 'Не удалось перезагрузить MCP',
      savedTitle: 'Сервер MCP сохранён',
      savedMessage: name => `${name} применяется после перезагрузки MCP.`,
      newServer: 'Новый сервер',
      reload: 'Перезагрузить MCP',
      reloading: 'Перезагрузка...',
      emptyTitle: 'Нет MCP-серверов',
      emptyDesc: 'Добавьте stdio- или HTTP-сервер, чтобы предоставить инструменты MCP.',
      disabled: 'отключён',
      editServer: 'Изменить сервер',
      name: 'Имя',
      serverJson: 'JSON сервера',
      remove: 'Удалить',
      saveServer: 'Сохранить сервер',
      test: 'Проверить подключение',
      testing: 'Проверка...',
      testOk: count => `Подключено — доступно ${count} ${count === 1 ? 'инструмент' : 'инструменты'}`,
      testFailed: 'Ошибка подключения',
      enableServer: name => `Включить ${name}`,
      disableServer: name => `Отключить ${name}`,
      serverEnabled: name => `${name} включён — применяется к новым сессиям.`,
      serverDisabled: name => `${name} отключён — применяется к новым сессиям.`,
      toggleFailed: name => `Не удалось переключить ${name}`,
      tabServers: 'Серверы',
      tabCatalog: 'Каталог',
      catalogLoading: 'Загрузка каталога MCP...',
      catalogLoadFailed: 'Не удалось загрузить каталог MCP',
      catalogEmpty: 'Нет доступных записей каталога.',
      catalogInstalled: 'Установлено',
      catalogEnabled: 'Включено',
      catalogNeedsInstall: 'Требуется сборка',
      catalogInstall: 'Установить',
      catalogInstalling: 'Установка...',
      catalogInstallStarted: name => `Установка ${name}... применится к новым сеансам по завершении.`,
      catalogInstallFailed: name => `Не удалось установить ${name}`,
      catalogEnvPrompt: name => `${name} требует учётных данных`,
      catalogEnvRequired: 'Заполните обязательные значения перед установкой.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} включён`,
      statusConnecting: 'Подключение…',
      statusNeedsAuth: 'Требуется аутентификация',
      statusError: 'Ошибка',
      statusOff: 'Выкл.',
      allServers: 'Все серверы',
      authenticatedTitle: 'Аутентифицировано',
      authenticatedMessage: (server, count) => `${server}: ${count} инструментов`,
      waitingForBrowser: 'Ожидание браузера…',
      authenticate: 'Войти',
      unsavedConnect: 'Не сохранено — сохраните mcp.json для подключения.',
      enableTool: tool => `Включить ${tool}`,
      disableTool: tool => `Отключить ${tool}`,
      noOutput: 'Вывода пока нет.'
    },
    model: {
      loading: 'Загрузка конфигурации модели...',
      appliesDesc:
        'Применяется к новым сессиям. Используйте выбор модели в композере, чтобы сменить модель в активном чате на лету.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Применение...',
      defaultsLabel: 'По умолчанию',
      reasoning: 'Рассуждение',
      reasoningOff: 'Выкл.',
      defaultsFailed: 'Не удалось сохранить настройки моделей по умолчанию',
      auxiliaryTitle: 'Вспомогательные модели',
      resetAllToMain: 'Сбросить всё на основную',
      auxiliaryDesc:
        'Вспомогательные задачи по умолчанию выполняются на основной модели. Назначьте отдельную модель любой задаче, чтобы это переопределить.',
      setToMain: 'Использовать основную',
      change: 'Изменить',
      autoUseMain: 'авто · использовать основную модель',
      providerDefault: '(по умолчанию провайдера)',
      fallbackAdd: 'Добавить резервную модель',
      fallbackEmpty: 'Нет резервных моделей — используется модель по умолчанию, если только она не даст сбой.',
      notInCatalog: 'нет в списке моделей этого провайдера — вызовы могут перейти на резервную модель.',
      tasks: {
        vision: {
          label: 'Зрение',
          hint: 'Анализ изображений'
        },
        web_extract: {
          label: 'Веб-извлечение',
          hint: 'Суммаризация страниц'
        },
        compression: {
          label: 'Сжатие',
          hint: 'Сжатие контекста'
        },
        skills_hub: {
          label: 'Центр навыков',
          hint: 'Поиск навыков'
        },
        approval: {
          label: 'Подтверждение',
          hint: 'Умное автоподтверждение'
        },
        mcp: {
          label: 'MCP',
          hint: 'Маршрутизация инструментов MCP'
        },
        title_generation: {
          label: 'Генерация заголовков',
          hint: 'Заголовки сессий'
        },
        curator: {
          label: 'Куратор',
          hint: 'Обзор использования навыков'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — это активная модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска списывается на его провайдера.',
      staleAux: (count, names, provider) =>
        `${count} вспомогательная задача${count === 1 ? '' : 's'} (${names}) всё ещё выполняется на ${provider}, а не на вашей основной модели.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить референсную модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Подключить аккаунт',
      haveApiKey: 'Есть API-ключ?',
      intro:
        'Войдите по подписке — не нужно копировать API-ключ. OpenAmer запустит вход через браузер прямо здесь, в приложении.',
      connected: 'Подключено',
      collapse: 'Свернуть',
      connectAnother: 'Подключить другого провайдера',
      otherProviders: 'Другие провайдеры',
      disconnect: 'Отключить',
      disconnectInTerminal: 'Отключить (выполняет команду удаления в терминале)',
      removeConfirm: provider => `Удалить ${provider}?`,
      removeExternalGeneric: provider => `${provider} управляется собственным CLI — удалите его там.`,
      removeKeyManaged: provider => `${provider} настраивается через API-ключ. Удалите его в разделе «API-ключи».`,
      removeTerminalConfirm: (provider, command) =>
        `Отключить ${provider}? В терминале будет выполнена команда "${command}" для удаления учётных данных.`,
      removeTerminalRunning: provider => `Выполняется отключение ${provider} в терминале…`,
      removedTitle: 'Аккаунт удалён',
      removedMessage: provider => `${provider} удалён.`,
      failedRemove: provider => `Не удалось удалить ${provider}`,
      noProviderKeys: 'Нет доступных API-ключей провайдеров.',
      searchKeys: 'Поиск провайдеров…',
      noKeysMatch: 'Нет провайдеров по запросу.',
      localEndpoint: {
        title: 'Локальный / свой эндпоинт',
        description:
          'Настройте OpenAmer на любой OpenAI-совместимый эндпоинт (Zyphra, vLLM, llama.cpp, Ollama и т. д.).'
      },
      loading: 'Загрузка провайдеров...'
    },
    sessions: {
      loading: 'Загрузка архивированных сеансов…',
      archivedTitle: 'Архивированные сеансы',
      archivedIntro:
        'Архивированные чаты скрыты из боковой панели, но сохраняют все сообщения. Ctrl/⌘-щелкните чат в боковой панели, чтобы архивировать его.',
      emptyArchivedTitle: 'Ничего не архивировано',
      emptyArchivedDesc: 'Архивируйте чат, чтобы скрыть его здесь.',
      unarchive: 'Разархивировать',
      deletePermanently: 'Удалить навсегда',
      messages: count => `${count} ${count === 1 ? 'сообщение' : 'сообщения'}`,
      restored: 'Восстановлено',
      deleteConfirm: title => `Удалить «${title}» навсегда? Это нельзя отменить.`,
      autoArchiveTitle: 'Автоархивация неактивных чатов',
      autoArchiveDesc:
        'Автоматически архивировать чаты, к которым давно не обращались. Закреплённые чаты не архивируются, и ничего не удаляется — архивированные чаты просто перемещаются сюда.',
      autoArchiveDaysLabel: 'Архивировать через',
      autoArchiveDaysUnit: 'дней неактивности',
      autoArchiveFailed: 'Не удалось обновить автоархивацию',
      defaultDirTitle: 'Каталог проекта по умолчанию',
      defaultDirDesc:
        'Новые сеансы начинаются в этой папке, если не выбрать другую. Оставьте поле пустым, чтобы использовать домашний каталог.',
      defaultDirUpdated:
        'Каталог проекта по умолчанию обновлён — начните новый чат (Ctrl/⌘+N), чтобы изменения вступили в силу',
      defaultsTo: label => `По умолчанию — ${label}.`,
      change: 'Изменить',
      choose: 'Выбрать',
      clear: 'Очистить',
      notSet: 'Не задано',
      failedLoad: 'Не удалось загрузить архивные сеансы',
      unarchiveFailed: 'Не удалось разархивировать',
      deleteFailed: 'Не удалось удалить',
      updateDirFailed: 'Не удалось обновить каталог по умолчанию',
      clearDirFailed: 'Не удалось очистить каталог по умолчанию'
    },
    toolsets: {
      loadingConfig: 'Загрузка конфигурации',
      savedTitle: 'Учётные данные сохранены',
      savedMessage: key => `${key} обновлено.`,
      removedTitle: 'Учётные данные удалены',
      removedMessage: key => `${key} удалено.`,
      failedSave: key => `Не удалось сохранить ${key}`,
      failedRemove: key => `Не удалось удалить ${key}`,
      failedReveal: key => `Не удалось показать ${key}`,
      removeConfirm: key => `Удалить ${key} из .env?`,
      set: 'Задано',
      notSet: 'Не задано',
      selectedTitle: 'Провайдер выбран',
      selectedMessage: provider => `${provider} теперь активен.`,
      failedSelect: provider => `Не удалось выбрать ${provider}`,
      failedLoad: 'Не удалось загрузить конфигурацию инструмента',
      noProviderOptions:
        'В этом наборе инструментов нет параметров провайдера — включите его, и он заработает с текущей конфигурацией.',
      noProviders: 'Сейчас для этого набора инструментов нет доступных провайдеров.',
      ready: 'Готово',
      needsSignIn: 'Требуется вход',
      needsSetup: 'Требуется настройка',
      openamerIncluded: 'Входит в подписку OpenAmer — войдите в OpenAmer Portal для активации.',
      openamerAuthNeededTitle: 'Войти в OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} сохранён, но не активируется, пока вы не войдёте в OpenAmer Portal.`,
      openamerAuthSignIn: 'Войти',
      openamerAuthDoneTitle: 'OpenAmer Portal подключён',
      openamerAuthDoneMessage: 'Бэкенды вашей подписки теперь активны.',
      openamerAuthFailed: 'Вход в OpenAmer Portal не завершён',
      noApiKeyRequired: 'API-ключ не требуется.',
      postSetupHint: step =>
        `Этому бэкенду нужна однократная установка (${step}). Работает на этой машине — может занять несколько минут.`,
      postSetupInstalledHint: 'Установлено. Запускайте настройку повторно, только если что-то сломано.',
      postSetupRun: 'Запустить настройку',
      postSetupRerun: 'Повторить настройку',
      postSetupInstalled: 'Установлено',
      postSetupRunning: 'Установка…',
      postSetupStarting: 'Запуск…',
      postSetupCompleteTitle: 'Настройка завершена',
      postSetupCompleteMessage: step => `${step} установлен.`,
      postSetupErrorTitle: 'Настройка завершена с ошибками',
      postSetupErrorMessage: step => `Проверьте журнал ${step}.`,
      postSetupFailed: step => `Не удалось запустить настройку ${step}`,
      webSearchActive: backend => `Поиск: ${backend}`,
      webExtractActive: backend => `Извлечение: ${backend}`,
      webCapabilityUnset: 'не задано',
      webUseForSearch: 'Использовать для поиска',
      webUseForExtract: 'Использовать для извлечения',
      webUsedForSearch: 'Бэкенд поиска',
      webUsedForExtract: 'Бэкенд извлечения',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} теперь обрабатывает веб-${capability}.`,
      failedSelectCapability: provider => `Не удалось задать ${provider}`,
      loadingModels: 'Загрузка каталога моделей...',
      modelSectionTitle: 'Модель',
      modelCount: count => `${count} ${count === 1 ? 'модель' : 'модели'}`,
      modelInUse: 'Используется',
      modelDefault: 'по умолчанию',
      modelInactiveHint: 'Сначала выберите этот бэкенд, чтобы изменить его модель.',
      modelSelectedTitle: 'Модель выбрана',
      modelSelectedMessage: model => `${model} применяется к новым сеансам.`,
      failedSelectModel: model => `Не удалось выбрать ${model}`,
      terminalBackend: {
        sectionTitle: 'Бэкенд выполнения',
        loading: 'Проверка бэкендов выполнения…',
        failedLoad: 'Не удалось загрузить бэкенды терминала',
        ready: 'Готово',
        needsSetup: 'Требуется настройка',
        unavailable: 'Недоступно',
        inUse: 'Используется',
        selectedTitle: 'Бэкенд выбран',
        selectedMessage: backend =>
          `Команды терминала теперь выполняются через ${backend}. Применяется к новым сеансам.`,
        failedSelect: backend => `Не удалось выбрать ${backend}`,
        needsSetupHint:
          'Этот бэкенд можно выбрать сейчас — команды будут завершаться ошибкой, пока настройка не завершена.'
      }
    },
    customEndpoints: {
      title: 'Пользовательские конечные точки',
      delete: 'Удалить конечную точку',
      emptyTitle: 'Нет пользовательских конечных точек',
      emptyDesc: 'Добавьте ниже совместимую с OpenAI конечную точку.',
      providerId: 'ID провайдера',
      endpointUrl: 'URL конечной точки',
      defaultModel: 'Модель по умолчанию',
      apiKey: 'Ключ API',
      useForNewChats: 'Использовать для новых чатов',
      discover: 'Найти модели',
      newEndpoint: 'Новый эндпоинт'
    },
    computerUse: {
      checking: 'Проверка статуса использования компьютера…',
      installHint: 'Установите бэкенд cua-driver ниже, чтобы управлять этим компьютером.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Состояние драйвера',
      ready: 'Использование компьютера готово. Попросите агента захватить приложение и пощёлкать в нём.'
    },
    uninstall: {
      dangerZone: 'Опасная зона',
      confirm: 'Подтвердить удаление',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только GUI чата',
      guiDesc: 'Удалить это настольное приложение. Агент OpenAmer, ваша конфигурация и чаты останутся.',
      guiConsequence: 'настольный GUI чата (это приложение и его данные)',
      liteTitle: 'Удалить GUI и агента, сохранить мои данные',
      liteDesc:
        'Удалить приложение и агента OpenAmer, но сохранить конфигурацию, чаты и секреты для будущей переустановки.',
      liteConsequence: 'GUI чата и агент OpenAmer (конфигурация, чаты и секреты сохраняются)',
      fullTitle: 'Удалить всё',
      fullDesc:
        'Удалить приложение, агента и все пользовательские данные: конфигурацию, чаты, запланированные задачи, секреты, журналы.',
      fullConsequence: 'ВСЁ: GUI чата, агент OpenAmer и вся ваша конфигурация, чаты, секреты и журналы'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог автопополнения',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма пополнения при автопополнении',
      turnOffQuestion: 'Отключить автопополнение?',
      turnOff: 'Отключить',
      disable: 'Выключить',
      openVerification: 'Открыть страницу проверки',
      dismiss: 'Закрыть',
      waiting: 'Ожидание ссылки для проверки…',
      verifyToContinue: 'Подтвердите, чтобы продолжить',
      openPortal: 'Открыть портал',
      currentPlan: 'Текущий план',
      scheduled: 'Запланировано',
      downgrade: 'Понизить план',
      backToBilling: 'Назад к оплате',
      plans: 'Планы',
      noPlans: 'Сейчас нет доступных планов для перехода.',
      tryAgain: 'Повторить'
    },
    memoryProvider: {
      loadFailed: error => `Не удалось загрузить настройки провайдера памяти: ${error}`,
      retry: 'Повторить',
      loading: 'Загрузка настроек провайдера памяти...',
      settingsTitle: label => `Настройки ${label}`,
      pillSet: label => `${label} задан`,
      pillUnset: label => `${label} не задан`,
      fullConfig: 'Полная конфигурация…'
    }
  },
  skills: {
    tabSkills: 'Навыки',
    tabToolsets: 'Инструменты',
    tabMcp: 'MCP',
    tabHub: 'Обзор хаба',
    all: 'Все',
    searchSkills: 'Поиск навыков...',
    searchToolsets: 'Поиск инструментов...',
    refresh: 'Обновить навыки',
    refreshing: 'Обновление навыков',
    loading: 'Загрузка возможностей...',
    noSkillsTitle: 'Навыки не найдены',
    noSkillsDesc: 'Попробуйте более широкий поиск или другую категорию.',
    noToolsetsTitle: 'Наборы инструментов не найдены',
    noToolsetsDesc: 'Попробуйте более широкий поисковый запрос.',
    noDescription: 'Нет описания.',
    configured: 'Настроено',
    needsKeys: 'Нужны ключи',
    visionModelHint:
      'Функция распознавания изображений использует конфигурацию вспомогательной модели — модель с поддержкой изображений выбирается там, а не для каждого провайдера здесь.',
    visionModelLink: 'Выберите модель для изображений в разделе «Настройки → Модели»',
    toolsetsEnabled: (enabled, total) => `Включено наборов инструментов: ${enabled}/${total}`,
    configureToolset: label => `Настроить ${label}`,
    toggleToolset: label => `Переключить набор инструментов ${label}`,
    skillsLoadFailed: 'Не удалось загрузить навыки',
    toolsetsRefreshFailed: 'Не удалось обновить наборы инструментов',
    skillEnabled: 'Навык включён',
    skillDisabled: 'Навык отключён',
    toolsetEnabled: 'Набор инструментов включён',
    toolsetDisabled: 'Набор инструментов отключён',
    appliesToNewSessions: name => `${name} применяется к новым сеансам.`,
    failedToUpdate: name => `Не удалось обновить ${name}`,
    sortMostUsed: 'Часто используемые',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Часто используемые',
    sortLeastUsedAsc: '↑ Реже всего используемые',
    enableAll: 'Включить все',
    disableAll: 'Отключить все',
    disableUnused: 'Отключить неиспользуемые',
    bulkUpdated: count => `Обновлено ${count} ${count === 1 ? 'элемент' : 'элементы'} для новых сессий.`,
    bulkNoChange: 'Нечего изменять.',
    usageCount: count => `использовано ${count}×`,
    provenance: {
      agent: 'Изученные',
      bundled: 'Встроенные',
      hub: 'Хаб'
    },
    emptyNoneFound: noun => `Не найдено: ${noun}`,
    emptyNothingMatches: query => `Нет совпадений с «${query}».`,
    emptyNoneAvailable: noun => `Пока нет: ${noun}.`,
    changesApplyNewSessions: 'Изменения применяются к новым сессиям.',
    skillUpdated: 'Навык обновлён',
    edit: 'Изменить',
    archive: 'Архивировать',
    skillArchivedTitle: 'Навык архивирован',
    skillArchivedMessage: 'Можно восстановить через openamer curator restore.',
    hub: {
      searchPlaceholder: 'Поиск по хабу навыков',
      search: 'Поиск',
      searching: 'Поиск...',
      connectingHubs: 'Подключение к хабам навыков...',
      connectedHubs: 'Подключённые хабы:',
      featured: 'Рекомендуемые навыки',
      landingHint: 'Ищите в хабе навыки для установки из официального индекса, GitHub и источников сообщества.',
      noResults: 'В хабе не найдено подходящих навыков.',
      resultCount: (count, ms) =>
        `${count} ${count === 1 ? 'результат' : 'результаты'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Время истекло: ${sources}`,
      installed: 'Установлено',
      install: 'Установить',
      installing: 'Установка...',
      uninstall: 'Удалить',
      uninstalling: 'Удаление...',
      updateAll: 'Обновление установлено',
      updating: 'Обновление...',
      preview: 'Предпросмотр',
      scan: 'Сканировать',
      scanning: 'Сканирование...',
      close: 'Закрыть',
      files: 'Файлы',
      noReadme: 'Для этого навыка нет предпросмотра SKILL.md.',
      trust: {
        builtin: 'встроенный',
        trusted: 'доверенный',
        community: 'сообщество'
      },
      verdictSafe: 'Безопасно',
      verdictCaution: 'Осторожно',
      verdictDangerous: 'Опасно',
      policyAllow: 'Установка разрешена',
      policyAsk: 'Проверьте перед установкой',
      policyBlock: 'Установка заблокирована политикой',
      findings: count => `${count} ${count === 1 ? 'находка' : 'находки'}`,
      noFindings: 'Проблем безопасности не найдено.',
      installStarted: name => `Установка ${name}...`,
      uninstallStarted: name => `Удаление ${name}...`,
      updateStarted: 'Обновление установленных навыков...',
      actionFailed: 'Не удалось выполнить действие с навыком',
      actionLog: 'Журнал действий',
      loadFailed: 'Не удалось загрузить хаб навыков',
      previewFailed: 'Не удалось загрузить предпросмотр навыка',
      scanFailed: 'Не удалось выполнить проверку безопасности',
      searchFailed: 'Не удалось выполнить поиск в хабе'
    },
    tabPlugins: 'Плагины',
    searchPlugins: 'Поиск плагинов...',
    pluginsCount: n => `${n} плагинов`,
    pluginsEmptyTitle: 'Плагины не найдены',
    pluginsEmptyDesc: 'Установите плагин из Git-репозитория выше — плагины агента остаются неактивными до включения.',
    pluginsNoMatch: 'По запросу ничего не найдено',
    pluginsLoadFailed: 'Не удалось загрузить плагины',
    pluginsInstall: 'Установить',
    pluginsInstallOk: name => `Плагин "${name}" установлен`,
    pluginsInstallFailed: 'Ошибка установки',
    pluginsInstallPlaceholder: 'владелец/репозиторий или https://github.com/владелец/репозиторий',
    pluginsRescan: 'Пересканировать',
    pluginsRescanFailed: 'Ошибка пересканирования',
    pluginsStatusDisabled: 'выключен',
    pluginsStatusEnabled: 'включен',
    pluginsSearchFailed: 'Ошибка поиска в GitHub',
    pluginsDiscoverAction: query => `Поиск в GitHub по запросу "${query}"`,
    pluginsDiscoverResults: (n, query) => `Репозитории ${n} с тегом openamer-plugin для "${query}"`,
    pluginsDiscoverEmpty: query =>
      `В GitHub ничего не найдено по запросу "${query}" — поиск находит только репозитории с тегом openamer-plugin, а неавторизованный поиск ограничен по количеству запросов. Вместо этого укажите точный путь владелец/репозиторий выше.`,
    pluginsStatusInactive: 'неактивен',
    pluginsToggleFailed: 'Не удалось изменить состояние плагина'
  },
  starmap: {
    title: 'Граф памяти',
    subtitle: (nodes, clusters) => `${nodes} навыков в ${clusters} категориях`,
    close: 'Закрыть граф памяти',
    refresh: 'Обновить',
    memory: 'Память',
    filterAll: 'Все',
    filterUsed: 'Использовано',
    filterLearned: 'Изучено',
    viewGraph: 'Граф',
    loadFailed: 'Не удалось загрузить граф памяти',
    loading: 'Загрузка…',
    emptyTitle: 'Пока ничего не изучено',
    emptyDesc: 'Когда OpenAmer создаёт навыки и воспоминания для вашей работы, они появляются здесь.',
    share: 'Поделиться картой',
    shareHint:
      'Скопируйте код, чтобы поделиться этой картой, или вставьте его для загрузки. Он содержит только расположение, а не текст ваших воспоминаний или навыков.',
    shareTitle: 'Импорт / экспорт карты',
    sharePlaceholder: 'Вставьте код карты…',
    copy: 'Скопировать код карты',
    copied: 'Скопировано!',
    importMap: 'Импортировать карту',
    importBtn: 'Загрузить',
    importEmpty: 'Вставьте код карты для загрузки.',
    importSuccess: nodes => `Загружена карта с ${nodes} ${nodes === 1 ? 'узел' : 'узлы'}.`,
    importedBadge: 'импортированная карта',
    resetToMine: 'Назад к моей карте'
  },
  agents: {
    close: 'Закрыть агентов',
    title: 'Дерево запусков',
    subtitle: 'Активность субагентов в текущем ходе.',
    emptyTitle: 'Нет активных субагентов',
    emptyDesc: 'Когда ход делегирует работу, дочерние агенты транслируют сюда свой прогресс.',
    running: 'Выполняется',
    failed: 'Ошибка',
    done: 'Готово',
    streaming: 'Стриминг',
    files: 'Файлы',
    moreFiles: count => `+${count} ещё файлов`,
    delegation: index => `Делегирование ${index}`,
    workers: count => `${count} воркеров`,
    workersActive: count => `${count} активных`,
    agentsCount: count => `${count} ${count === 1 ? 'агент' : 'агенты'}`,
    activeCount: count => `${count} активных`,
    failedCount: count => `${count} сбоев`,
    toolsCount: count => `${count} инструментов`,
    filesCount: count => `${count} файлов`,
    updatedAgo: age => `обновлено ${age}`,
    ageNow: 'сейчас',
    ageSeconds: seconds => `${seconds} сек назад`,
    ageMinutes: minutes => `${minutes} мин назад`,
    ageHours: hours => `${hours} ч назад`,
    ageDays: days => `${days} дн назад`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} с`,
    tokens: value => `${value} токенов`
  },
  commandCenter: {
    close: 'Закрыть командный центр',
    paletteTitle: 'Палитра команд',
    back: 'Назад',
    searchPlaceholder: 'Поиск сеансов, представлений и действий',
    goTo: 'Перейти',
    goToSession: 'Перейти к сеансу',
    branches: 'Ветки',
    commands: 'Команды',
    startInBranch: branch => `Новый диалог в ${branch}`,
    commandCenter: 'Командный центр',
    appearance: 'Внешний вид',
    settings: 'Настройки',
    changeTheme: 'Сменить тему',
    changeColorMode: 'Сменить цветовой режим…',
    pets: {
      title: 'Питомцы',
      placeholder: 'Поиск питомцев…',
      loading: 'Загрузка галереи petdex…',
      error: 'Не удалось подключиться к галерее petdex.',
      staleBackend: 'Перезапустите OpenAmer, чтобы пользоваться питомцами — бэкенд не поддерживает эту функцию.',
      empty: 'Подходящих питомцев нет.',
      turnOff: 'Выключить',
      turnOn: 'Включить',
      installed: 'Установлено',
      generatedTag: 'Сгенерировано',
      adoptFailed: 'Не удалось приютить этого питомца.',
      toggleFailed: 'Не удалось переключить питомца.',
      noneAvailable: 'Нет доступных питомцев — выберите одного ниже для установки.'
    },
    generatePet: {
      title: 'Сгенерировать питомца',
      placeholder: 'Опишите питомца для генерации…',
      promptHint: 'Введите описание и нажмите Enter, чтобы получить четыре варианта.',
      readyHint: 'Нажмите Enter, чтобы получить четыре варианта по описанию.',
      generate: 'Сгенерировать',
      generating: 'Генерация…',
      retry: 'Повторить',
      hatch: 'Вывести',
      spawning: 'Создание…',
      hatching: 'Вылупляем вашего питомца…',
      hatchingSub: 'Оживляем его…',
      hatched: 'Оно вылупилось!',
      hatchRow: (_state, done, total) => `Набросок кадра ${done} из ${total}…`,
      hatchComposing: 'Собираем всё вместе…',
      hatchSaving: 'Почти готово…',
      namePlaceholder: 'Назовите питомца',
      staleBackend: 'Обновите OpenAmer, чтобы создавать питомцев.',
      backgroundHint: 'Можно закрыть — OpenAmer сообщит, когда всё будет готово.',
      slowProviderHint: 'Это может занять несколько минут',
      remix: 'Ремикс',
      remixConfirmTitle: 'Переделать этот образ?',
      remixConfirmBody: 'Это создаст новый набор черновиков на основе текущего. Процесс может занять несколько минут.',
      genericError: 'Ошибка генерации — попробуйте снова или выберите вариант.',
      referenceImageTooLarge: 'Эталонное изображение слишком большое. Используйте файл до 16 МБ.',
      referenceImageInvalid: 'Не удалось прочитать изображение. Используйте PNG, JPG, WebP или GIF.',
      adopt: 'Принять',
      startOver: 'Начать заново'
    },
    installTheme: {
      title: 'Установить тему…',
      pageTitle: 'Установить тему',
      placeholder: 'Поиск в VS Code Marketplace...',
      loading: 'Поиск в Marketplace...',
      error: 'Не удалось подключиться к Marketplace.',
      empty: 'Подходящих тем не найдено.',
      install: 'Установить',
      installing: 'Установка...',
      installed: 'Установлено',
      installs: count => `${count} установок`
    },
    settingsFields: 'Поля настроек',
    mcpServers: 'MCP серверы',
    archivedChats: 'Архив чатов',
    sections: {
      maintenance: 'Обслуживание',
      sessions: 'Сессии',
      system: 'Система',
      usage: 'Использование'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, бэкапы, куратор и данные памяти',
      sessions: 'Поиск и управление сеансами',
      system: 'Статус, журналы и системные действия',
      usage: 'Активность токенов, затрат и навыков во времени'
    },
    nav: {
      newChat: {
        title: 'Новый сеанс',
        detail: 'Начать новый сеанс'
      },
      settings: {
        title: 'Настройки',
        detail: 'Настройка приложения OpenAmer'
      },
      skills: {
        title: 'Возможности',
        detail: 'Навыки, инструменты и серверы MCP'
      },
      messaging: {
        title: 'Обмен сообщениями',
        detail: 'Настройка Telegram, Slack, Discord и других'
      },
      artifacts: {
        title: 'Артефакты',
        detail: 'Просмотр созданных результатов'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панель сеансов',
        detail: 'Поиск, закрепление и управление сеансами'
      },
      system: {
        title: 'Панель системы',
        detail: 'Статус шлюза, журналы, перезапуск/обновление'
      },
      usage: {
        title: 'Панель использования',
        detail: 'Токены, стоимость и активность навыков'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сеансы',
    refresh: 'Обновить',
    refreshing: 'Обновление...',
    noResults: 'Совпадающих результатов не найдено.',
    pinSession: 'Закрепить сеанс',
    unpinSession: 'Открепить сеанс',
    exportSession: 'Экспортировать сеанс',
    deleteSession: 'Удалить сеанс',
    noSessions: 'Сессий пока нет.',
    gatewayRunning: 'Шлюз сообщений работает',
    gatewayStopped: 'Шлюз сообщений остановлен',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активные сессии ${count}`,
    restartGateway: 'Перезапустить шлюз',
    gatewayRestartFailed: 'Не удалось перезапустить шлюз.',
    updateOpenAmer: 'Обновить OpenAmer',
    actionRunning: 'выполняется',
    actionDone: 'готово',
    actionFailed: 'сбой',
    actionStartedWaiting: 'Действие запущено, ожидание статуса...',
    loadingStatus: 'Загрузка статуса...',
    recentLogs: 'Последние логи',
    noLogs: 'Логи ещё не загружены.',
    days: count => `${count}д`,
    statSessions: 'Сессии',
    statApiCalls: 'Вызовы API',
    statTokens: 'Токены вход/выход',
    statCost: 'Оцен. стоимость',
    actualCost: cost => `факт. ${cost}`,
    loadingUsage: 'Загрузка статистики...',
    noUsage: period => `Нет использования за последние ${period} дн.`,
    retry: 'Повторить',
    dailyTokens: 'Дневные токены',
    input: 'вход',
    output: 'выход',
    noDailyActivity: 'Нет активности за день.',
    topModels: 'Лучшие модели',
    noModelUsage: 'Данные об использовании моделей отсутствуют.',
    topSkills: 'Лучшие навыки',
    noSkillActivity: 'Активность навыков отсутствует.',
    actions: count => `${count} действий`,
    logFile: 'Файл лога',
    logLevel: 'Уровень',
    logSearchPlaceholder: 'Фильтр строк лога...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Запустить проверку',
      doctorDesc: 'Проверка установки, конфигурации и провайдеров',
      securityAudit: 'Аудит безопасности',
      securityAuditDesc: 'Сканирование конфигурации и навыков на рискованные настройки',
      backup: 'Создать резервную копию',
      backupDesc: 'Архивация конфигурации, памяти, навыков и сессий',
      debugShare: 'Отладка и общий доступ',
      debugShareDesc: 'Загрузка отредактированного отчета и логов, получение ссылок (удаляются через 6ч)',
      debugShareRunning: 'Загрузка отчета об отладке...',
      debugShareLinks: 'Ссылки для доступа',
      debugShareFailed: 'Ошибка отправки данных отладки',
      copyLink: 'Копировать ссылку',
      linkCopied: 'Ссылка скопирована',
      curator: 'Куратор навыков',
      curatorDesc: 'Фоновая проверка, архивирующая устаревшие навыки, созданные агентом',
      curatorPaused: 'На паузе',
      curatorActive: 'Активно',
      curatorDisabled: 'Отключено',
      curatorLastRun: when => `Последний запуск ${when}`,
      curatorNeverRan: 'Не запускалось',
      pause: 'Пауза',
      resume: 'Продолжить',
      runNow: 'Запустить сейчас',
      memoryData: 'Данные памяти',
      memoryDataDesc: 'Встроенные файлы памяти, добавляемые в каждую сессию',
      memoryProvider: name => `Активный провайдер: ${name}`,
      builtinMemory: 'встроенный',
      memoryFile: 'Память агента (MEMORY.md)',
      userFile: 'Профиль пользователя (USER.md)',
      bytes: size => size,
      empty: 'пусто',
      resetMemory: 'Сбросить память',
      resetUser: 'Сбросить профиль',
      resetAll: 'Сбросить оба',
      resetConfirm: target => `Удалить ${target}? Это нельзя отменить.`,
      resetDone: files => `Удалено ${files}.`,
      resetFailed: 'Не удалось сбросить память',
      actionStarted: name => `${name} запущен — отслеживание журнала...`,
      actionFailed: name => `${name} не удалось запустить`,
      running: 'Выполняется...',
      viewLog: 'Журнал действий'
    }
  },
  messaging: {
    search: 'Поиск мессенджеров...',
    loading: 'Загрузка платформ обмена сообщениями...',
    loadFailed: 'Не удалось загрузить платформы обмена сообщениями',
    states: {
      connected: 'Подключено',
      connecting: 'Подключение',
      disabled: 'Отключено',
      fatal: 'Ошибка',
      gateway_stopped: 'Шлюз сообщений остановлен',
      not_configured: 'Требуется настройка',
      pending_restart: 'Требуется перезапуск',
      retrying: 'Повторная попытка',
      startup_failed: 'Не удалось запустить'
    },
    unknown: 'Неизвестно',
    hintPendingRestart: 'Перезапустите шлюз из строки состояния, чтобы применить это изменение.',
    hintGatewayStopped: 'Запустите шлюз из строки состояния для подключения.',
    credentialsSet: 'Учётные данные заданы',
    needsSetup: 'Требуется настройка',
    gatewayStopped: 'Шлюз сообщений остановлен',
    getCredentials: 'Получите учётные данные',
    openSetupGuide: 'Открыть руководство по настройке',
    required: 'Обязательно',
    recommended: 'Рекомендуется',
    advanced: count => `Дополнительно (${count})`,
    noTokenNeeded: 'Этой платформе не нужен токен. Используйте руководство выше, затем включите её ниже.',
    enabled: 'Включено',
    disabled: 'Выключено',
    unsavedChanges: 'Несохранённые изменения',
    saving: 'Сохранение...',
    saveChanges: 'Сохранить изменения',
    saved: 'Сохранено',
    replaceValue: 'Заменить текущее значение',
    openDocs: 'Открыть документацию',
    clearField: key => `Очистить ${key}`,
    enableAria: name => `Включить ${name}`,
    disableAria: name => `Выключить ${name}`,
    platformEnabled: name => `${name} включено`,
    platformDisabled: name => `${name} выключено`,
    restartToApply: 'Изменение вступит в силу после перезапуска шлюза.',
    setupSaved: name => `Настройка ${name} сохранена`,
    restartToReconnect: 'Новые учётные данные вступят в силу после перезапуска шлюза.',
    keyCleared: key => `${key} очищено`,
    setupUpdated: name => `Настройка ${name} обновлена.`,
    failedUpdate: name => `Не удалось обновить ${name}`,
    failedSave: name => `Не удалось сохранить ${name}`,
    failedClear: key => `Не удалось очистить ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Создайте бота через @BotFather, затем вставьте выданный токен.',
        placeholder: 'Вставьте токен Telegram-бота'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Разрешённые ID пользователей Telegram',
        help: 'Рекомендуется. Числовые ID через запятую из @userinfobot. Без этого любой сможет писать вашему боту в личные сообщения.'
      },
      TELEGRAM_PROXY: {
        label: 'URL прокси',
        help: 'Нужно только в сетях, где Telegram заблокирован.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Создайте приложение на портале разработчиков Discord, добавьте бота, затем вставьте его токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Разрешённые ID пользователей Discord',
        help: 'Рекомендуется. ID пользователей Discord через запятую.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Стиль ответа',
        help: 'первый, все или выкл.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Разрешить всем пользователям Discord',
        help: 'Только для разработки. Если включено, любой может писать боту в личные сообщения без списка разрешённых.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID домашнего канала',
        help: 'Канал, куда бот отправляет инициативные сообщения (вывод cron, напоминания).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Название домашнего канала',
        help: 'Отображаемое имя домашнего канала в логах и выводе статуса.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Разрешить всех пользователей iMessage',
        help: 'Если включено, пропускать список разрешённых BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Разрешить всех пользователей Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Домашний канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Разрешить всех пользователей QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Домашний канал QQ',
        help: 'Канал или группа по умолчанию для доставки по cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Название домашнего канала QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен бота Slack',
        help: 'Используйте токен бота из OAuth & Permissions после установки приложения Slack.',
        placeholder: 'Вставьте токен бота Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен приложения Slack',
        help: 'Используйте токен уровня приложения, необходимый для Socket Mode.',
        placeholder: 'Вставьте токен приложения Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID разрешённых пользователей Slack',
        help: 'Рекомендуется. ID пользователей Slack через запятую.'
      },
      MATTERMOST_URL: {
        label: 'URL сервера',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен бота'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Разрешённые ID пользователей',
        help: 'Рекомендуется. ID пользователей Mattermost через запятую.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL домашнего сервера',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен доступа'
      },
      MATRIX_USER_ID: {
        label: 'ID пользователя бота',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Разрешённые ID пользователей Matrix',
        help: 'Рекомендуется. ID пользователей через запятую в формате @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL моста Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL работающего REST-моста signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Номер телефона',
        help: 'Номер, зарегистрированный в вашем мосте signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Разрешённые пользователи Signal',
        help: 'Рекомендуется. Идентификаторы Signal через запятую.'
      },
      WHATSAPP_ENABLED: {
        label: 'Включить мост WhatsApp',
        help: 'Устанавливается автоматически переключателем ниже. Не меняйте, если не уверены, что это нужно.'
      },
      WHATSAPP_MODE: {
        label: 'Режим моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Разрешённые пользователи WhatsApp',
        help: 'Рекомендуется. Номера телефонов или ID WhatsApp через запятую.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Поиск вебхуков...',
    loading: 'Загрузка вебхуков...',
    loadFailed: 'Не удалось загрузить вебхуки',
    subscriptions: (count: number) => `Подписки (${count})`,
    hint: 'Изменения подписок применяются на лету, когда получатель запущен. Отключённые подписки отклоняют входящие события.',
    empty: 'Подписок на вебхуки пока нет.',
    disabledTitle: 'Получатель вебхуков отключён',
    disabledBody:
      'Вебхуки — отдельная платформа шлюза. Включите их здесь, чтобы принимать входящие HTTP-события; чат-каналы нужны только когда подписка доставляет в Telegram, Discord, Slack или другой канал.',
    enable: 'Включить вебхуки',
    enabling: 'Включение...',
    enabled: (name: string) => `Включено: "${name}"`,
    disabled: (name: string) => `Отключено: "${name}"`,
    enableRow: 'Включить',
    disableRow: 'Отключить',
    delete: 'Удалить',
    deleting: 'Удаление...',
    deleted: 'Вебхук удалён',
    deleteTitle: 'Удалить вебхук',
    deleteDescPrefix: 'Это безвозвратно удалит ',
    deleteDescSuffix: '. Это нельзя отменить.',
    deleteFailed: (name: string) => `Не удалось удалить "${name}"`,
    toggleFailed: (name: string) => `Не удалось обновить "${name}"`,
    newSubscription: 'Новая подписка',
    restarting: 'Шлюз перезапускается...',
    restartNeeded: 'Вебхуки включены, но шлюз всё ещё нужно перезапустить, прежде чем получатель станет доступен.',
    restartGateway: 'Перезапустить шлюз',
    restartingGateway: 'Перезапуск...',
    restartFailed: (detail: string) => `Не удалось перезапустить шлюз${detail}`,
    enabledRestarting: 'Вебхуки включены; шлюз перезапускается...',
    all: '(все)',
    deliverOnly: 'только доставка',
    createdTitle: 'Подписка создана',
    createdSecretHint: 'Скопируйте секрет сейчас — он показывается только один раз.',
    webhookUrl: 'URL вебхука',
    secretOnce: 'Секрет (показывается один раз)',
    done: 'Готово',
    fieldName: 'Имя',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Описание',
    fieldDescriptionPlaceholder: 'Что делает этот вебхук (необязательно)',
    fieldEvents: 'События',
    fieldEventsPlaceholder: 'через запятую, пусто — все',
    fieldSkills: 'Навыки',
    fieldSkillsPlaceholder: 'имена навыков через запятую (необязательно)',
    fieldDeliver: 'Доставить в',
    fieldDeliverOnly: 'Только полезная нагрузка',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Инструкции агенту при срабатывании вебхука (необязательно)',
    nameRequired: 'Требуется название',
    create: 'Создать',
    creating: 'Создание...',
    created: 'Создано',
    createFailed: (detail: string) => `Не удалось создать: ${detail}`,
    copy: 'Копировать',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Эл. почта',
      github_comment: 'Комментарий GitHub'
    }
  },
  profiles: {
    close: 'Закрыть профили',
    nameHint: 'Строчные буквы, цифры, дефисы и подчёркивания. Должно начинаться с буквы или цифры.',
    title: 'Профили',
    count: count => `${count} ${count === 1 ? 'профиль' : 'профили'}`,
    search: 'Поиск профилей...',
    loading: 'Загрузка профилей...',
    newProfile: 'Новый профиль',
    allProfiles: 'Все профили',
    showAllProfiles: 'Показать все профили',
    switchToProfile: name => `Переключиться на ${name}`,
    manageProfiles: 'Управление профилями…',
    actionsFor: name => `Действия для ${name}`,
    color: 'Цвет…',
    colorFor: name => `Цвет для ${name}`,
    setColor: color => `Задать цвет ${color}`,
    autoColor: 'Авто',
    noProfiles: 'Профилей пока нет.',
    selectPrompt: 'Выберите профиль, чтобы просмотреть его сведения.',
    refresh: 'Обновить профили',
    refreshing: 'Обновление профилей',
    default: 'по умолчанию',
    skills: count => `${count} ${count === 1 ? 'навык' : 'навыки'}`,
    env: 'окружение',
    defaultBadge: 'По умолчанию',
    rename: 'Переименовать',
    renameMenu: 'Переименовать…',
    editSoul: 'Редактировать SOUL.md…',
    copySetup: 'Копировать настройку',
    copying: 'Копирование...',
    modelLabel: 'Модель',
    skillsLabel: 'Навыки',
    notSet: 'Не задано',
    soulDesc: 'Системный промпт и инструкции персоны, заложенные в этот профиль.',
    soulOptional: 'необязательно',
    soulPlaceholder: mode => `Системный промпт / персона для этого профиля.
Оставьте пустым, чтобы сохранить ${mode} по умолчанию.`,
    soulPlaceholderCloned: 'клонирован',
    soulPlaceholderEmpty: 'пусто',
    unsavedChanges: 'Несохранённые изменения',
    loadingSoul: 'Загрузка SOUL.md...',
    emptySoul: 'Пустой SOUL.md — начните писать персону...',
    saving: 'Сохранение...',
    saveSoul: 'Сохранить SOUL.md',
    deleteTitle: 'Удалить профиль?',
    deleteDescPrefix: 'Это удалит ',
    deleteDescMid: ' и удалит его ',
    deleteDescSuffix: ' каталог. Это нельзя отменить.',
    deleting: 'Удаление...',
    createDesc: 'Профили — это независимые среды OpenAmer: собственная конфигурация, навыки и SOUL.md.',
    nameLabel: 'Название',
    cloneFrom: 'Клонировать из',
    cloneFromNone: 'Нет (пусто)',
    cloneFromDesc: 'Копирует конфигурацию, навыки и SOUL.md из выбранного исходного профиля.',
    cloneFromDefault: 'Клонировать из профиля по умолчанию',
    cloneFromDefaultDesc: 'Скопировать конфигурацию, навыки и SOUL.md из вашего профиля по умолчанию.',
    invalidName: hint => `Недопустимое имя. ${hint}`,
    nameRequired: 'Требуется имя.',
    creating: 'Создание...',
    createAction: 'Создать профиль',
    renameTitle: 'Переименовать профиль',
    renameDescPrefix: 'Переименование обновляет каталог профиля и все скрипты-обёртки в ',
    renameDescSuffix: '.',
    newNameLabel: 'Новое имя',
    renaming: 'Переименование...',
    created: 'Профиль создан',
    renamed: 'Профиль переименован',
    deleted: 'Профиль удалён',
    setupCopied: 'Команда настройки скопирована',
    soulSaved: 'SOUL.md сохранён',
    failedLoad: 'Не удалось загрузить профили',
    failedDelete: 'Не удалось удалить профиль',
    failedCopy: 'Не удалось скопировать команду настройки',
    failedLoadSoul: 'Не удалось загрузить SOUL.md',
    failedSaveSoul: 'Не удалось сохранить SOUL.md',
    failedCreate: 'Не удалось создать профиль',
    failedRename: 'Не удалось переименовать профиль'
  },
  cron: {
    close: 'Закрыть cron',
    title: 'Запланированные задачи',
    count: count => `${count} ${count === 1 ? 'задание' : 'задания'}`,
    search: 'Поиск задач cron...',
    loading: 'Загрузка задач cron...',
    states: {
      enabled: 'включено',
      scheduled: 'запланировано',
      running: 'выполняется',
      paused: 'приостановлено',
      disabled: 'отключено',
      error: 'ошибка',
      completed: 'завершено'
    },
    deliveryLabels: {
      local: 'Этот компьютер',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Эл. почта'
    },
    scheduleLabels: {
      daily: 'Ежедневно',
      weekdays: 'По будням',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      hourly: 'Ежечасно',
      'every-15-minutes': 'Каждые 15 минут',
      custom: 'Настраиваемое'
    },
    scheduleHints: {
      daily: 'Каждый день в 9:00 утра',
      weekdays: 'С понедельника по пятницу в 9:00 утра',
      weekly: 'Каждый понедельник в 9:00 утра',
      monthly: '1-го числа каждого месяца в 9:00 утра',
      hourly: 'В начале каждого часа',
      'every-15-minutes': 'Каждые 15 минут',
      custom: 'Синтаксис Cron или естественный язык'
    },
    days: {
      '0': 'Воскресенье',
      '1': 'Понедельник',
      '2': 'Вторник',
      '3': 'Среда',
      '4': 'Четверг',
      '5': 'Пятница',
      '6': 'Суббота',
      '7': 'Воскресенье'
    },
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Каждый день в ${time}`,
    weekdaysAt: time => `По будням в ${time}`,
    everyDayOfWeekAt: (day, time) => `Каждые ${day} в ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ежемесячно ${dayOfMonth} числа в ${time}`,
    topOfHour: 'В начале каждого часа',
    everyHourAt: minute => `Каждый час в :${minute}`,
    newCron: 'Новый cron',
    emptyDescNew:
      'Запланируйте запуск промпта по cron-выражению. OpenAmer выполнит его и отправит результаты в выбранное место.',
    emptyDescSearch: 'Попробуйте более широкий запрос.',
    emptyTitleNew: 'Запланированных заданий пока нет',
    emptyTitleSearch: 'Нет совпадений',
    last: 'Последний:',
    next: 'Следующий:',
    noRuns: 'Запусков пока нет',
    manage: 'Управление',
    showRuns: 'Показать запуски',
    hideRuns: 'Скрыть запуски',
    runHistory: 'История запусков',
    actionsFor: title => `Действия для ${title}`,
    actionsTitle: 'Действия с заданием cron',
    resume: 'Возобновить cron',
    pause: 'Приостановить cron',
    resumeTitle: 'Возобновить',
    pauseTitle: 'Приостановить',
    triggerNow: 'Запустить сейчас',
    edit: 'Изменить cron',
    deleteTitle: 'Удалить задание cron?',
    deleteDescPrefix: 'Это удалит ',
    deleteDescSuffix: ' навсегда. Запуск сразу прекратится.',
    deleting: 'Удаление...',
    resumed: 'Cron возобновлён',
    paused: 'Cron приостановлен',
    triggered: 'Cron запущен',
    deleted: 'Cron удалён',
    created: 'Cron создан',
    updated: 'Cron обновлён',
    failedLoad: 'Не удалось загрузить задания cron',
    failedUpdate: 'Не удалось обновить задание cron',
    failedTrigger: 'Не удалось запустить задание cron',
    failedDelete: 'Не удалось удалить задание cron',
    failedSave: 'Не удалось сохранить задание cron',
    editTitle: 'Изменить задание cron',
    createTitle: 'Новое задание cron',
    editDesc: 'Обновите расписание, промпт или получателя. Изменения применятся при следующем запуске.',
    createDesc:
      'Запланируйте автоматический запуск промпта. Используйте синтаксис cron или обычную фразу, например «каждые 15 минут».',
    nameLabel: 'Название',
    namePlaceholder: 'Утренняя сводка',
    promptLabel: 'Запрос',
    promptPlaceholder: 'Суммируй мои непрочитанные обсуждения в Slack и отправь мне топ-5 на почту...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Куда доставлять',
    deliverNeedsHomeChannel: 'сначала задайте основной канал',
    modelLabel: 'Модель',
    modelDefault: 'По умолчанию (глобальная модель)',
    customScheduleLabel: 'Пользовательское расписание',
    customPlaceholder: '0 9 * * * или по будням в 9:00',
    customHint: 'Выражение cron или фразы вроде «каждый час» или «по будням в 9:00».',
    optional: 'Необязательно',
    promptRequired: 'Требуется промпт.',
    promptScheduleRequired: 'Промпт и расписание обязательны.',
    scheduleRequired: 'Расписание обязательно.',
    scriptOnlyEditHint: 'Задание только со скриптом (без запроса к ИИ). ID задания:',
    saveChanges: 'Сохранить изменения',
    createAction: 'Создать cron',
    tabs: {
      jobs: 'Задания',
      blueprints: 'Шаблоны'
    },
    blueprints: {
      tab: 'Шаблоны',
      startFrom: 'Начать с',
      custom: 'Свой',
      subtitle: 'Готовые автоматизации',
      dialogDesc: 'Заполните данные и запланируйте.',
      scheduleIt: 'Запланировать',
      scheduling: 'Планирование...',
      scheduled: 'Шаблон запланирован',
      loading: 'Загрузка шаблонов...',
      failedLoad: 'Не удалось загрузить шаблоны',
      emptyTitle: 'Нет доступных шаблонов',
      emptyDesc: 'На этом бэкенде нет доступных шаблонов автоматизации.'
    },
    runOk: 'ОК',
    runFailed: 'Не удалось'
  },
  artifacts: {
    search: 'Поиск артефактов...',
    refresh: 'Обновить артефакты',
    refreshing: 'Обновление артефактов',
    indexing: 'Индексация артефактов недавнего сеанса',
    tabAll: 'Все',
    tabImages: 'Изображения',
    tabFiles: 'Файлы',
    tabLinks: 'Ссылки',
    noArtifactsTitle: 'Артефакты не найдены',
    noArtifactsDesc: 'Сгенерированные изображения и файлы будут появляться здесь по мере их создания сеансами.',
    failedLoad: 'Не удалось загрузить артефакты',
    openFailed: 'Не удалось открыть',
    itemsImage: 'изображения',
    itemsLink: 'ссылки',
    itemsFile: 'файлы',
    itemsGeneric: 'элементы',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} из ${total}`,
    goToPage: (itemLabel, page) => `Перейти на ${itemLabel} страницу ${page}`,
    colTitleLink: 'Заголовок ссылки',
    colTitleFile: 'Название',
    colTitleDefault: 'Заголовок / название',
    colLocationLink: 'Ссылка',
    colLocationFile: 'Путь',
    colLocationDefault: 'Расположение',
    colSession: 'Сеанс',
    kindImage: 'изображение',
    kindFile: 'файл',
    kindLink: 'ссылка',
    chat: 'Чат',
    copyUrl: 'Копировать URL',
    copyPath: 'Копировать путь'
  },
  sidebar: {
    nav: {
      'new-session': 'Новый сеанс',
      skills: 'Возможности',
      messaging: 'Обмен сообщениями',
      artifacts: 'Артефакты'
    },
    searchAria: 'Поиск сеансов',
    searchPlaceholder: 'Поиск сеансов…',
    clearSearch: 'Очистить поиск',
    noMatch: query => `Нет сеансов, соответствующих “${query}”.`,
    results: 'Результаты',
    pinned: 'Закреплённые',
    sessions: 'Сессии',
    cronJobs: 'Cron-задания',
    groupAriaGrouped: 'Показывать сессии единым списком',
    groupAriaUngrouped: 'Группировать сессии по рабочей области',
    showProjects: 'Показывать проекты',
    showSessions: 'Показывать сессии',
    groupTitleGrouped: 'Разгруппировать сессии',
    groupTitleUngrouped: 'Группировать по рабочей области',
    allPinned: 'Всё здесь закреплено. Открепите чат, чтобы он появился в недавних.',
    shiftClickHint: 'Shift-клик по чату — закрепить',
    noWorkspace: 'Нет рабочей области',
    noProject: 'Нет проекта',
    projectEmpty: 'Сессий пока нет',
    noSessions: 'Сессий пока нет',
    projects: {
      sectionLabel: 'Проекты',
      newButton: 'Новый проект',
      createTitle: 'Новый проект',
      createDesc: 'Назовите рабочую область и добавьте одну или несколько папок.',
      renameTitle: 'Переименовать проект',
      addFolderTitle: 'Добавить папку',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'О чём этот проект? (сохраняется в IDEA.md)',
      ideaGenerate: 'Сгенерировать идею',
      ideaGenerating: 'Генерация…',
      ideaShuffle: 'Перемешать шаблоны',
      noFolders: 'Папки ещё не добавлены.',
      addFolder: 'Добавить папку',
      primaryBadge: 'основная',
      removeFolder: 'Убрать',
      create: 'Создать',
      menu: 'Действия с проектом',
      menuRename: 'Переименовать',
      menuAppearance: 'Внешний вид',
      noColor: 'Без цвета',
      menuAddFolder: 'Добавить папку',
      menuSetActive: 'Сделать активной',
      menuDelete: 'Удалить',
      reveal: 'Показать в папке',
      copyPath: 'Копировать путь',
      removeFromSidebar: 'Скрыть из боковой панели',
      createFailed: 'Не удалось создать проект',
      staleBackend:
        'Обновите бэкенд OpenAmer, чтобы создавать проекты — ваш бэкенд старше этого приложения (Настройки → Обновления → Бэкенд).',
      deleteConfirm:
        'Сохранённый проект будет удалён из OpenAmer. Файлы, git-репозитории и рабочие деревья останутся нетронутыми.',
      startWork: 'Новое рабочее дерево',
      newWorktreeTitle: 'Новое рабочее дерево',
      newWorktreeDesc: 'Назовите ветку для этого рабочего дерева.',
      branchPlaceholder: 'например, my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Поиск веток…',
      baseBranchNone: 'Ветки не найдены',
      startWorkFailed: 'Не удалось создать рабочее дерево',
      convertBranch: 'Преобразовать ветку…',
      convertBranchTitle: 'Преобразовать ветку',
      convertBranchDesc: 'Открыть выгруженные ветки или создать рабочее дерево для свободной ветки.',
      convertBranchPlaceholder: 'Поиск веток…',
      convertBranchInstead: 'Преобразовать существующую ветку',
      branchOpenExisting: 'открыть',
      branchSwitchHome: 'переключить на главную',
      branchCreateWorktree: 'новое рабочее дерево',
      branchesLoading: 'Загрузка веток…',
      noBranches: 'Ветки не найдены',
      removeWorktree: 'Удалить рабочее дерево',
      removeWorktreeFailed: 'Не удалось удалить рабочее дерево (незакоммиченные изменения?)',
      removeWorktreeConfirm:
        'Удалить из git (удалит каталог рабочего дерева; ветка останется) или просто скрыть полосу в боковой панели и оставить рабочее дерево на диске.',
      removeWorktreeDirty:
        'В этом рабочем дереве есть незакоммиченные изменения. Принудительно удалить его (эти изменения будут потеряны) или просто скрыть полосу и оставить его на диске.',
      forceRemove: 'Принудительно удалить',
      enter: label => `Открыть ${label}`,
      reorder: label => `Изменить порядок ${label}`,
      toggle: label => `Показать/скрыть сеансы ${label}`,
      back: 'Все проекты'
    },
    newSessionIn: label => `Новый сеанс в ${label}`,
    showMoreIn: (count, label) => `Показать ещё ${count} в ${label}`,
    loading: 'Загрузка…',
    loadMore: 'Загрузить ещё',
    loadCount: step => `Загрузить ещё ${step}`,
    row: {
      pin: 'Закрепить',
      unpin: 'Открепить',
      copyId: 'Копировать ID',
      export: 'Экспорт',
      branchFrom: 'Ветка',
      rename: 'Переименовать',
      archive: 'Архивировать',
      newWindow: 'Новое окно',
      hideTabBar: 'Скрыть панель вкладок',
      openInNewTab: 'Открыть в новой вкладке',
      openInSplit: 'Открыть в разделённом окне',
      copyIdFailed: 'Не удалось скопировать ID сессии',
      actionsFor: title => `Действия для ${title}`,
      sessionActions: 'Действия сессии',
      sessionRunning: 'Сессия выполняется',
      needsInput: 'Требуется ваш ввод',
      waitingForAnswer: 'Ожидание вашего ответа',
      finishedUnread: 'Завершено — не прочитано',
      backgroundRunning: 'Фоновая задача выполняется',
      handoffOrigin: platform => `Передано из ${platform}`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      renamed: 'Переименовано',
      renameFailed: 'Не удалось переименовать',
      renameTitle: 'Переименовать сеанс',
      renameDesc: 'Задайте чату запоминающееся название. Оставьте пустым для очистки.',
      untitledPlaceholder: 'Сеанс без названия',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'сейчас',
      ageDay: 'д',
      ageHour: 'ч',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Ранее сегодня',
      yesterday: 'Вчера',
      thisWeek: 'Ранее на этой неделе',
      lastWeek: 'На прошлой неделе',
      thisMonth: 'Ранее в этом месяце'
    }
  },
  composer: {
    message: 'Сообщение',
    wakingProfile: profile => `Пробуждаем ${profile}…`,
    placeholderStarting: 'Запуск OpenAmer...',
    placeholderReconnecting: 'Переподключение к OpenAmer…',
    placeholderFollowUp: 'Отправить продолжение',
    newSessionPlaceholders: [
      'Что мы создаём?',
      'Дайте OpenAmer задачу',
      'О чём вы думаете?',
      'Опишите, что нужно',
      'За что возьмёмся?',
      'Спросите что угодно',
      'Начните с цели'
    ],
    followUpPlaceholders: [
      'Отправить уточнение',
      'Добавьте контекст',
      'Уточните запрос',
      'Что дальше?',
      'Продолжайте',
      'Развейте дальше',
      'Настроить или продолжить'
    ],
    startVoice: 'Начать голосовой разговор',
    queueMessage: 'Поставить в очередь',
    steer: 'Управлять текущим запуском',
    stop: 'Остановить',
    send: 'Отправить',
    speaking: 'Говорит',
    transcribing: 'Расшифровка',
    thinking: 'Думает',
    muted: 'Без звука',
    listening: 'Слушаю',
    muteMic: 'Выключить микрофон',
    unmuteMic: 'Включить микрофон',
    stopListening: 'Остановить прослушивание и отправить',
    stopShort: 'Остановить',
    endConversation: 'Завершить голосовой разговор',
    endShort: 'Завершить',
    stopDictation: 'Остановить диктовку',
    transcribingDictation: 'Расшифровка диктовки',
    voiceDictation: 'Голосовая диктовка',
    speakReplies: 'Читать ответы вслух',
    stopSpeakingReplies: 'Остановить чтение ответов вслух',
    lookupLoading: 'Поиск…',
    lookupNoMatches: 'Нет совпадений.',
    lookupTry: 'Попробуйте',
    lookupOr: 'или',
    commonCommands: 'Основные команды',
    hotkeys: 'Горячие клавиши',
    helpFooter: 'открывает полную панель · Backspace закрывает',
    commandDescs: {
      '/help': 'полный список команд + горячих клавиш',
      '/clear': 'начать новую сессию',
      '/resume': 'продолжить предыдущую сессию',
      '/details': 'управление уровнем детализации транскрипта',
      '/copy': 'копировать выделение или последнее сообщение ассистента',
      '/quit': 'выйти из OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'ссылаться на файлы, папки, URL-адреса, git',
      'composer.slash': 'палитра слэш-команд',
      'composer.help': 'эта быстрая справка (Delete — закрыть)',
      'composer.sendNewline': 'отправить · Shift+Enter — новая строка',
      'composer.sendQueued': 'отправить следующий ход из очереди',
      'keybinds.openPanel': 'все сочетания клавиш',
      'composer.cancel': 'закрыть поповер · отменить запуск',
      'composer.history': 'переключить поповер / историю'
    },
    attachUrlTitle: 'Прикрепить URL',
    attachUrlDesc: 'OpenAmer загрузит страницу и добавит её как контекст для этого хода.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Укажите полный URL, например: ',
    attach: 'Прикрепить',
    queued: count => `${count} В очереди`,
    queuedPaused: count => `${count} В очереди — приостановлено`,
    attachmentOnly: 'Ход только с вложением',
    emptyTurn: 'Пустой ход',
    attachments: count => `${count} ${count === 1 ? 'вложение' : 'вложения'}`,
    editingInComposer: 'Редактирование в поле ввода',
    editingQueuedInComposer: 'Редактирование хода из очереди в поле ввода',
    queueEdit: 'Изменить',
    queueSendNext: 'Далее',
    queueSend: 'Отправить',
    queueDelete: 'Удалить',
    queueResume: 'Продолжить',
    queueResumeTip: 'Приостановлено кнопкой «Стоп» — возобновить отправку ходов из очереди',
    queueStuckTitle: 'Сообщение из очереди не отправлено',
    queueStuckBody:
      'Поставленный в очередь ход так и не отправился. Он всё ещё в очереди — попробуйте отправить его ещё раз.',
    previewUnavailable: 'Предпросмотр недоступен',
    previewLabel: label => `Предпросмотр ${label}`,
    couldNotPreview: label => `Не удалось просмотреть ${label}`,
    removeAttachment: label => `Удалить ${label}`,
    dictating: 'Диктовка',
    preparingAudio: 'Подготовка звука',
    speakingResponse: 'Проговаривание ответа',
    readingAloud: 'Чтение вслух',
    themeSuggestions: 'Предложения тем рабочего стола',
    noMatchingThemes: 'Подходящие темы не найдены.',
    themeTryPre: 'Попробуйте ',
    themeTryPost: '.',
    attachLabel: 'Прикрепить',
    files: 'Файлы…',
    folder: 'Папка…',
    images: 'Изображения…',
    pasteImage: 'Вставить изображение',
    url: 'URL…',
    promptSnippets: 'Фрагменты запросов…',
    tipPre: 'Совет: введите ',
    tipPost: ' чтобы ссылаться на файлы прямо в тексте.',
    snippetsTitle: 'Фрагменты запросов',
    snippetsDesc: 'Выберите начальный запрос, чтобы вставить его в поле ввода.',
    dropFiles: 'Перетащите файлы для прикрепления',
    dropSession: 'Перетащите, чтобы привязать этот чат',
    snippets: {
      codeReview: {
        label: 'Проверка кода',
        description: 'Проверьте текущее изменение на регрессии, упущенные пограничные случаи и отсутствующие тесты.',
        text: 'Пожалуйста, проверьте это на наличие ошибок, регрессий и недостающих тестов.'
      },
      implementationPlan: {
        label: 'План реализации',
        description: 'Наметьте подход перед изменением кода, чтобы диф оставался сфокусированным.',
        text: 'Пожалуйста, составьте краткий план реализации перед изменением кода.'
      },
      explainThis: {
        label: 'Объяснить',
        description: 'Разберите, как работает выбранный код, и дайте ссылки на ключевые файлы.',
        text: 'Пожалуйста, объясните, как это работает, и укажите ключевые файлы.'
      }
    },
    promptLab: {
      title: 'Лаборатория промптов',
      description: 'Ищите, просматривайте по темам или сохраняйте свои промпты.',
      searchPlaceholder: 'Найти промпты',
      saved: 'Сохранённые промпты',
      savedEmpty: 'Сохранённых промптов пока нет',
      topicsTitle: 'Темы',
      showLess: 'Свернуть',
      showMore: 'Показать ещё',
      filterAll: 'Все',
      filterCore: 'OpenAmer',
      filterOwn: 'Мои',
      empty: 'Нет подходящих промптов',
      emptyHint: 'Выберите другую тему или очистите поиск.',
      newPrompt: 'Новый промпт',
      newPromptTitle: 'Название',
      newPromptBody: 'Текст промпта с [плейсхолдерами]',
      savePrompt: 'Сохранить промпт',
      cancelPrompt: 'Отмена',
      bookmark: 'Добавить промпт в закладки',
      unsavePrompt: 'Удалить закладку',
      removePrompt: 'Удалить промпт',
      suggestedByCore: 'Предложено OpenAmer',
      createdByYou: 'Создано вами',
      insertHint: 'нажатие на промпт вставляет его в поле ввода',
      topics: {
        analyze: 'Анализировать',
        ask: 'Спросить',
        assist: 'Помочь',
        followUp: 'Дальнейшие действия',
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
          body: 'Сравнить анализ с поддержкой ИИ и ручной анализ для [цель]: сильные стороны, слепые зоны и какой метод лучше в каком случае.',
          title: 'Сравнить ИИ с ручным анализом'
        },
        'compare-options': {
          body: 'Перечислить плюсы и минусы [вариант A] и [вариант B] для [проект] по одним и тем же критериям, затем рекомендовать один с обоснованием.',
          title: 'Взвесить варианты A и B'
        },
        'compare-history': {
          body: 'Сравнить результаты [проекты или подходы] за [период] и выделить выводы, которые остаются актуальными.',
          title: 'Сравнить прошлые результаты'
        },
        'summarize-differences': {
          body: 'Свести ключевые различия между [инструмент 1] и [инструмент 2] для [сценарий использования] в таблицу: возможности, стоимость, усилия, риск.',
          title: 'Сводка различий инструментов'
        },
        'root-cause': {
          body: 'Проанализировать [симптом] и отделить корневую причину от побочного эффекта. Для каждой гипотезы назвать проверку, которая её опровергнет.',
          title: 'Отделить причину от симптома'
        },
        'measure-claim': {
          body: 'Моё утверждение: [утверждение]. Определить точное измерение, которое докажет или опровергнет его, затем провести его и сообщить число.',
          title: 'Превратить утверждение в измерение'
        },
        'clarify-scope': {
          body: 'Прежде чем реализовать [task], задай мне пять вопросов, ответы на которые сильнее всего изменят дизайн.',
          title: 'Уточни перед разработкой'
        },
        'challenge-assumptions': {
          body: 'Перечисли все допущения, которые этот план делает относительно [area]. Отметь, какие подтверждены, а какие — догадки.',
          title: 'Вскрой скрытые допущения'
        },
        'whats-missing': {
          body: 'Чего здесь не хватает, чтобы считать [goal] выполненной? Назови отдельно пробелы в доказательствах, тестах, документации и обработке ошибок.',
          title: 'Чего всё ещё не хватает'
        },
        'decision-record': {
          body: 'Напиши краткий протокол решения по [decision]: контекст, рассмотренные варианты, выбор, последствия и что его отменит.',
          title: 'Напиши протокол решения'
        },
        'second-opinion': {
          body: 'Выступи как скептический рецензент [plan or code]. Где, по-твоему, он сломается первым и какая самая дешёвая защита от этого?',
          title: 'Получи второе мнение'
        },
        'plan-my-day': {
          body: 'Отсортируй открытые задачи в этом проекте по влиянию и выбери три дела, которые мне стоит сделать сегодня, с обоснованием для каждого.',
          title: 'Спланируй мой день'
        },
        'summarize-thread': {
          body: 'Суммируй этот разговор: принятые решения, открытые вопросы и что будет дальше. Не более 150 слов.',
          title: 'Суммируй эту ветку'
        },
        'draft-reply': {
          body: 'Составь черновик ответа на [message] моим голосом: коротко, по делу, без воды. Назови одно, что мне ещё нужно от них.',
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
          body: 'Изучи текущее состояние этого проекта и скажи точно, где мы остановились, что подтверждено и каков единственный следующий шаг.',
          title: 'Продолжи с места остановки'
        },
        'find-open-todos': {
          body: 'Найди в этом проекте TODO, FIXME и незавершённые участки кода, затем ранжируй их по риску, если оставить без внимания.',
          title: 'Найди открытые концы'
        },
        'recap-session': {
          body: 'Подведи итог последней сессии по [topic]: что изменилось на диске, что было только заявлено и что ещё требует доказательств.',
          title: 'Кратко перескажи последнюю сессию'
        },
        'catch-up-changes': {
          body: 'Покажи, что изменилось в этом репозитории с [дата или коммит], и раздели изменения поведения от рефакторинга и форматирования.',
          title: 'Вкратце о новых изменениях'
        },
        'restore-context': {
          body: 'Восстанови мой контекст по [задача] из репозитория и заметок: что она делает, как тестируется и где обычно ломается.',
          title: 'Восстанови мой контекст'
        },
        'code-review': {
          body: 'Проверь текущие изменения на регрессии, упущенные крайние случаи и недостающие тесты. Перечисли находки по серьёзности, с указанием файла и строки.',
          title: 'Ревью кода'
        },
        'implementation-plan': {
          body: 'Напиши краткий план реализации до правки кода: файлы, порядок изменений, риски и как проверяется каждый шаг.',
          title: 'План реализации'
        },
        'explain-this': {
          body: 'Объясни, как это работает, и укажи ключевые файлы: точка входа, поток данных и неочевидная часть.',
          title: 'Объясни этот код'
        },
        'write-tests': {
          body: 'Напиши тесты, которых не хватает для этого изменения, включая один, что падает до исправления. Запусти их и покажи вывод.',
          title: 'Напиши недостающие тесты'
        },
        'find-bug': {
          body: 'Найди, почему происходит [симптом]. Формулируй по одной гипотезе, доказывай или отвергай её измерением и только потом меняй код.',
          title: 'Найди баг'
        },
        'tighten-diff': {
          body: 'Сведи это изменение к минимальному диффу, который решает задачу. Перечисли, что ты оставишь за рамками и почему.',
          title: 'Сделай дифф минимальным'
        },
        'scaffold-feature': {
          body: 'Создай заготовку [функция] от начала до конца: модель данных, точка входа, тесты и документация. Назови каждый создаваемый файл.',
          title: 'Создай заготовку функции'
        },
        'write-readme': {
          body: 'Напиши README для этого проекта: что он делает, как его запустить, как проверить работоспособность и какие у него ограничения.',
          title: 'Напиши README'
        },
        'api-endpoint': {
          body: 'Добавь эндпоинт для [ресурс]: маршрут, валидация, случаи ошибок и тест на каждый случай. Следуй существующим шаблонам.',
          title: 'Добавь эндпоинт'
        },
        'ui-component': {
          body: 'Собери [компонент] на существующих примитивах: состояния загрузки, пустоты, ошибки и заполненности, а также доступ с клавиатуры.',
          title: 'Собери UI-компонент'
        },
        'sample-data': {
          body: 'Сгенерируй реалистичные тестовые данные для [entity]: 20 строк, которые показывают крайние случаи, которые должен выдержать интерфейс.',
          title: 'Сгенерировать тестовые данные'
        },
        'rename-across': {
          body: 'Переименуй [old name] в [new name] везде, где это используется, включая тесты, документацию и конфигурацию. Покажи список до внесения правок.',
          title: 'Переименование по всему проекту'
        },
        'extract-function': {
          body: 'Вынеси [block] в именованную функцию с тестом. Сохрани поведение и объясни, почему выбрано такое имя.',
          title: 'Вынести в функцию'
        },
        'migrate-api': {
          body: 'Переведи [call site] на [new API]. Перечисли все различия в поведении и покрой каждое тестом.',
          title: 'Переход на новый API'
        },
        'update-deps': {
          body: 'Обнови [dependency] до последней совместимой версии, запусти проверки и сообщи, что сломалось, вместе с diff, который это исправил.',
          title: 'Обновить зависимости'
        },
        'format-pass': {
          body: 'Запусти форматтер на [path] отдельным коммитом, чтобы следующее реальное изменение было читаемым. Докажи, что diff содержит только форматирование.',
          title: 'Только форматирование'
        },
        'tour-codebase': {
          body: 'Проведи меня по этому проекту: пять файлов, которые объясняют большую часть, в правильном порядке, по одному предложению на каждый.',
          title: 'Обзор проекта'
        },
        'teach-concept': {
          body: 'Объясни мне [concept], начиная с того, что я уже знаю о [related thing], с одним разобранным примером и одной ловушкой.',
          title: 'Объяснить концепцию'
        },
        'trace-dataflow': {
          body: 'Проследи путь [value] от входа в систему до места хранения и отображения. Назови каждое звено по файлу и функции.',
          title: 'Проследить поток данных'
        },
        'quiz-me': {
          body: 'Устрой мне викторину по [topic] из пяти вопросов с нарастающей сложностью, а потом объясни те, где я ошибся.',
          title: 'Викторина'
        },
        'reading-list': {
          body: 'Составь короткий список литературы по [topic]: сначала первоисточники, по каждому — что он отвечает и чего не отвечает.',
          title: 'Подобрать материалы'
        },
        'profile-hotpath': {
          body: 'Профилируй [path or function] и назови три главные затраты с цифрами. Ничего не меняй, пока измерение не повторено.',
          title: 'Профилировать горячий путь'
        },
        'reduce-tokens': {
          body: 'Сократи расход токенов на [prompt or request] вдвое, не потеряв части, влияющие на ответ. Покажи, как было и как стало.',
          title: 'Снизить стоимость токенов'
        },
        'cache-plan': {
          body: 'Спроектируй кэш для [call]: ключ, инвалидация, риск устаревания и тест, который доказывает, что устаревшее чтение невозможно.',
          title: 'Добавить кэш'
        },
        'query-tuning': {
          body: 'Сделай [query] быстрее и покажи план до и после. Если план не изменился, скажи об этом и остановись.',
          title: 'Оптимизировать запрос'
        },
        'bundle-size': {
          body: 'Объясни, из-за чего [bundle] вырос на [size], и убери это без изменения поведения. Докажи разницу в размере.',
          title: 'Уменьшить бандл'
        },
        'set-tone': {
          body: 'С этого момента отвечай в стиле [tone, e.g. blunt and short]. Код и коммиты оставляй на английском.',
          title: 'Задать тон'
        },
        'set-format': {
          body: 'Сначала дай результат, затем не более трёх supporting строк. Без вступления и итогового резюме.',
          title: 'Задать формат ответа'
        },
        'define-boundaries': {
          body: 'Запомни эти правила для этого проекта: всегда [do this], никогда [do that]. Применяй их, не спрашивая снова.',
          title: 'Определить do и do not'
        },
        'remember-context': {
          body: 'Сохрани это как постоянный контекст: [fact]. Используй в будущих сессиях, не спрашивая.',
          title: 'Запомнить контекст'
        },
        'explain-my-style': {
          body: 'Прочитай мои последние сообщения и опиши мой рабочий стиль в пяти пунктах, затем скажи, что тебе стоит изменить, чтобы ему соответствовать.',
          title: 'Изучить мой стиль'
        },
        'release-checklist': {
          body: 'Напиши чек-лист релиза для [version]: что проверено, что выпускается, что анонсируется и что является триггером отката.',
          title: 'Чек-лист релиза'
        },
        'migration-plan': {
          body: 'Напиши план миграции для [change]: порядок шагов, что безопасно выполняется дважды и как проверить каждый этап.',
          title: 'План миграции'
        },
        'test-plan': {
          body: 'Напиши план тестирования для [feature]: важные случаи, по одному тесту на каждый и какой ты напишешь первым.',
          title: 'План тестирования'
        },
        'risk-register': {
          body: 'Перечисли риски [plan] с вероятностью, влиянием и самым дешёвым ранним сигналом для каждого.',
          title: 'Реестр рисков'
        },
        'rollback-plan': {
          body: 'Напишите план отката для [change]: точные шаги возврата, какие данные нужно сохранить и как доказать, что откат сработал.',
          title: 'План отката'
        },
        'debug-repro': {
          body: 'Соберите минимальное воспроизведение [bug] и покажите, что оно падает. Никаких исправлений, пока воспроизведение не станет надёжным.',
          title: 'Собрать воспроизведение'
        },
        'read-stacktrace': {
          body: 'Прочитайте этот стек-трейс, назовите первый кадр, который относится к нашему коду, и скажите, в каком состоянии был код в этот момент.',
          title: 'Прочитать стек-трейс'
        },
        'flaky-test': {
          body: 'Выясните, почему [test] нестабилен: это тайминги, общее состояние или окружение? Приведите доказательства, затем устраните причину.',
          title: 'Укротить нестабильный тест'
        },
        'env-diff': {
          body: 'Сравните окружение, где [thing] работает, с тем, где он падает: версии, пути, переменные окружения, права доступа.',
          title: 'Сравнить окружения'
        },
        'recover-state': {
          body: 'Это состояние сломано: [symptom]. Определите, что ещё цело, сделайте резервную копию, затем восстанавливайте по одному проверяемому шагу.',
          title: 'Восстановить сломанное состояние'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенты',
    background: count => `${count} В фоне`,
    subagents: count => `${count} ${count === 1 ? 'Субагент' : 'Субагенты'}`,
    todos: (done, total) => `Задачи ${done}/${total}`,
    running: 'Выполняется',
    stop: 'Остановить',
    dismiss: 'Закрыть',
    exit: code => `выход ${code}`,
    coding: {
      title: 'Рабочее дерево',
      noBranch: 'Нет ветки',
      detached: 'отсоединено',
      clean: 'Чисто',
      changed: count => `${count} изменено`,
      ahead: count => `${count} впереди`,
      behind: count => `${count} позади`,
      review: 'Проверить',
      close: 'Закрыть',
      openChanges: 'Открыть изменения',
      openFile: 'Открыть файл',
      stage: 'Индексировать',
      unstage: 'Убрать из индекса',
      stageAll: 'Индексировать все',
      viewAsTree: 'В виде дерева',
      viewAsList: 'В виде списка',
      revert: 'Откатить',
      revertAll: 'Откатить все',
      revertConfirm:
        'Отменить изменения в этом файле и восстановить его до зафиксированного состояния? Это нельзя отменить.',
      revertAllConfirm:
        'Отменить все изменения и восстановить файлы до зафиксированного состояния? Это нельзя отменить.',
      staged: 'Подготовлено',
      noChanges: 'Нет изменений',
      notRepo: 'Не git-репозиторий',
      noDiff: 'Нет изменений для показа',
      scopeUncommitted: 'Не закоммичено',
      scopeBranch: 'Ветка',
      scopeLastTurn: 'Последний ход',
      commit: 'Закоммитить',
      commitAndPush: 'Закоммитить и отправить',
      commitPlaceholder: 'Сообщение (⌘↵ — закоммитить)',
      generateCommitMessage: 'Сгенерировать сообщение коммита',
      stopGenerating: 'Остановить генерацию',
      createPr: 'Создать PR',
      openPr: 'Открыть PR',
      ghMissing: 'Установите GitHub CLI (gh) и войдите, чтобы открывать PR',
      agentShip: 'Попросить OpenAmer открыть PR',
      agentShipPrompt:
        'Проверьте текущие изменения, закоммитьте их с понятным сообщением в формате Conventional Commits, отправьте ветку и откройте пул-реквест.',
      newBranch: 'Новая ветка',
      branchOffFrom: base => `Новая ветка от ${base}`,
      switchTo: branch => `Переключиться на ${branch}`,
      switchFailed: branch => `Не удалось переключиться на ${branch}`,
      worktrees: 'Рабочие деревья'
    }
  },
  updates: {
    stages: {
      idle: 'Подготовка…',
      prepare: 'Подготовка…',
      fetch: 'Скачивание…',
      pull: 'Почти готово…',
      pydeps: 'Завершаем…',
      update: 'Обновление OpenAmer…',
      rebuild: 'Пересборка настольного приложения…',
      restart: 'Перезапуск OpenAmer…',
      done: 'Обновление завершено',
      manual: 'Обновление из терминала',
      guiSkew: 'Обновить настольное приложение',
      error: 'Обновление приостановлено'
    },
    checking: 'Поиск обновлений…',
    checkFailedTitle: 'Не удалось проверить обновления',
    tryAgain: 'Повторить',
    notAvailableTitle: 'Обновление недоступно',
    unsupportedMessage: 'Эта версия OpenAmer не может обновиться из приложения.',
    connectionRetry: 'Проверьте подключение и повторите попытку.',
    latestBody: 'У вас последняя версия.',
    latestBodyBackend: 'Бэкенд работает на последней версии.',
    allSetTitle: 'Все готово',
    availableTitle: 'Доступно новое обновление',
    availableBody: 'Готова к установке новая версия OpenAmer.',
    availableTitleBackend: 'Доступно обновление бэкенда',
    availableBodyBackend: 'Готова к установке более новая версия подключенного бэкенда OpenAmer.',
    availableBodyNoChangelog: 'Доступна новая версия. Примечания к выпуску для этого типа установки отсутствуют.',
    updateNow: 'Обновить сейчас',
    maybeLater: 'Позже',
    moreChanges: count => `+ включено ещё ${count} ${count === 1 ? 'изменение' : 'изменения'}.`,
    manualTitle: 'Обновите через терминал',
    manualBody:
      'Вы установили OpenAmer через командную строку, поэтому обновления также выполняются там. Вставьте это в терминал:',
    manualPickedUp: 'OpenAmer перейдет на новую версию при следующем запуске.',
    guiSkewTitle: 'Обновить приложение',
    guiSkewBody:
      'Бэкенд был обновлен, но пакет приложения не изменился. Обновите или переустановите приложение OpenAmer (AppImage / .deb / .rpm) для соответствия.',
    copy: 'Копировать',
    copied: 'Скопировано',
    done: 'Готово',
    applyingBody:
      'Обновлятор OpenAmer работает в отдельном окне и автоматически перезапустит OpenAmer по завершении. Пожалуйста, не открывайте OpenAmer самостоятельно во время обновления.',
    applyingBodyBackend:
      'Удаленный бэкенд применяет обновление и будет перезагружен. OpenAmer подключится автоматически после его запуска.',
    applyingClose: 'Это окно закроется во время обновления, затем OpenAmer откроется самостоятельно.',
    errorTitle: 'Обновление не завершено',
    errorBody: 'Все в порядке — ничего не потеряно. Вы можете попробовать снова.',
    notNow: 'Не сейчас',
    applyStatus: {
      preparing: 'Обновление бэкенда...',
      pulling: 'Бэкенд обновляется...',
      restarting: 'Бэкенд перезапускается, чтобы загрузить обновление…',
      notAvailable: 'Обновление недоступно для этого бэкенда.',
      failed: 'Не удалось обновить бэкенд.',
      noReturn: 'Бэкенд не вернулся онлайн. Обновление могло не завершиться — проверьте хост бэкенда.'
    },
    appErrors: {
      updateLocked:
        'Обновление прервано: другое окно OpenAmer или терминал с запущенным openamer мешают завершить установку. Закройте его и повторите.',
      updateFailed: 'Обновление не завершилось. Не волнуйтесь — ничего не потеряно. Можно попробовать снова.'
    }
  },
  install: {
    stageStates: {
      pending: 'В ожидании',
      running: 'Установка',
      succeeded: 'Готово',
      skipped: 'Пропущено',
      failed: 'Ошибка'
    },
    oneTimeTitle: 'OpenAmer нужно установить один раз',
    unsupportedDesc: platform =>
      `Автоматическая установка при первом запуске пока недоступна на ${platform}. Откройте Терминал и выполните команду ниже, затем перезапустите это приложение. При следующих запусках этот шаг будет пропущен.`,
    installCommand: 'Команда установки',
    copyCommand: 'Копировать команду',
    viewDocs: 'Документация по установке',
    installTo: 'Будет установлено в',
    retryAfterRun: 'Я выполнил — повторить',
    setupChoiceTitle: 'Настройка OpenAmer Desktop',
    setupChoiceDesc:
      'Подключите это приложение к уже работающему шлюзу OpenAmer или установите OpenAmer локально на этот компьютер.',
    connectExistingTitle: 'Подключиться к существующему OpenAmer',
    connectExistingShort: 'Подключить существующий',
    connectExistingDesc:
      'Используйте удалённый бэкенд с токеном сеанса или входом через браузер. Локальная установка не запустится.',
    installLocalTitle: 'Установить OpenAmer локально',
    installLocalDesc: 'Скачайте OpenAmer, создайте его среду Python и запустите бэкенд на этом компьютере.',
    localStartUnavailable:
      'Не удалось запустить локальную установку. Перезапустите OpenAmer Desktop и попробуйте снова.',
    remoteSetupTitle: 'Подключиться к существующему OpenAmer',
    remoteSetupDesc: 'Введите URL шлюза. OpenAmer Desktop определит, нужен ли токен или вход через браузер.',
    remoteUrlTitle: 'URL шлюза',
    remoteUrlDesc: 'Используйте базовый URL шлюза OpenAmer, включая https:// для удалённого подключения.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Определение аутентификации шлюза...',
    probeError: 'Не удалось подключиться к этому шлюзу OpenAmer.',
    identityProvider: 'ваш поставщик удостоверений',
    authTitle: 'Аутентификация',
    authNeedsOauth: provider => `Войдите с помощью ${provider} перед проверкой этого шлюза.`,
    authSignedIn: 'Вход через браузер выполнен.',
    connected: 'Подключено',
    signIn: 'Войти',
    signInWith: provider => `Войти через ${provider}`,
    enterUrlFirst: 'Сначала введите URL шлюза.',
    signInIncomplete: 'Окно входа закрылось до завершения аутентификации.',
    tokenTitle: 'Токен сеанса',
    tokenDesc: 'Вставьте токен сеанса из файла .env удалённого шлюза.',
    pasteSessionToken: 'Вставьте токен сеанса',
    incompleteSignInTest: 'Войдите, прежде чем тестировать этот шлюз с OAuth.',
    incompleteTokenTest: 'Введите токен сеанса перед тестированием этого шлюза.',
    testConnection: 'Проверить подключение',
    testSucceeded: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Применить и переподключиться',
    backToSetup: 'Назад',
    failedTitle: 'Установка не удалась',
    settingUpTitle: 'Настройка агента OpenAmer',
    finishingTitle: 'Завершение',
    failedDesc:
      'Один из этапов установки не удался. В Windows это может произойти, если запущен другой экземпляр OpenAmer CLI или настольного приложения. Остановите все запущенные экземпляры OpenAmer и повторите попытку. Проверьте подробности ниже или журнал настольного приложения, чтобы увидеть полный отчёт.',
    activeDesc:
      'Это разовая настройка. Установщик OpenAmer загружает зависимости и настраивает ваш компьютер. При последующих запусках этот этап будет пропущен.',
    progress: (completed, total) => `${completed} из ${total} этапов завершено`,
    currentStage: stage => ` -- сейчас: ${stage}`,
    fetchingManifest: 'Получение манифеста установщика...',
    error: 'Ошибка',
    hideOutput: 'Скрыть вывод установщика',
    showOutput: 'Показать вывод установщика',
    lines: count => `${count} ${count === 1 ? 'строка' : 'строки'}`,
    noOutput: 'Вывода пока нет.',
    cancelling: 'Отмена...',
    cancelInstall: 'Отменить установку',
    transcriptSaved: 'Полный журнал сохранён в',
    copiedOutput: 'Скопировано!',
    copyOutput: 'Копировать вывод',
    reloadRetry: 'Перезагрузить и повторить'
  },
  onboarding: {
    headerTitle: 'Давайте настроим OpenAmer Agent',
    headerDesc: 'Подключите поставщика моделей, чтобы начать общение. Большинство вариантов настраиваются в один клик.',
    preparingInstall: 'OpenAmer завершает установку. При первом запуске это обычно занимает меньше минуты.',
    starting: 'Запуск OpenAmer…',
    lookingUpProviders: 'Поиск поставщиков...',
    collapse: 'Свернуть',
    otherProviders: 'Другие поставщики',
    haveApiKey: 'У меня есть API-ключ',
    chooseLater: 'Я выберу поставщика позже',
    recommended: 'Рекомендуется',
    connected: 'Подключено',
    featuredPitch: 'Одна подписка, 300+ передовых моделей — рекомендуемый способ работы с OpenAmer',
    fireworksPitch: 'Прямой API моделей — передовые модели на хостинге Fireworks',
    openRouterPitch: 'Один ключ, сотни моделей — надёжный вариант по умолчанию',
    apiKeyOptions: {
      fireworks: {
        short: 'прямой API моделей',
        description: 'Прямой доступ к моделям на хостинге Fireworks AI.'
      },
      openrouter: {
        short: 'один ключ, много моделей',
        description: 'Размещает сотни моделей за одним ключом. Хороший вариант для новых установок.'
      },
      openai: {
        short: 'Модели класса GPT',
        description: 'Прямой доступ к моделям OpenAI.'
      },
      gemini: {
        short: 'Модели Gemini',
        description: 'Прямой доступ к моделям Google Gemini.'
      },
      xai: {
        short: 'Модели Grok',
        description: 'Прямой доступ к моделям xAI Grok.'
      },
      local: {
        short: 'собственный хостинг',
        description:
          'Укажите OpenAmer локальную или размещённую на собственном хостинге конечную точку, совместимую с OpenAI (vLLM, llama.cpp, Ollama и т. д.).'
      }
    },
    backToSignIn: 'Назад ко входу',
    getKey: 'Получить ключ',
    replaceCurrent: 'Заменить текущее значение',
    pasteApiKey: 'Вставьте ключ API',
    localApiKeyPlaceholder: 'Ключ API (необязательно — только если требуется вашей конечной точкой)',
    couldNotSave: 'Не удалось сохранить учётные данные.',
    connecting: 'Подключение',
    update: 'Обновить',
    flowSubtitles: {
      pkce: 'Откроет браузер для входа, затем продолжит здесь',
      device_code: 'Открывает страницу проверки в браузере — OpenAmer подключится автоматически',
      external: 'Войдите один раз в терминале, затем вернитесь в чат'
    },
    startingSignIn: provider => `Начинаем вход для ${provider}...`,
    verifyingCode: provider => `Проверяем ваш код через ${provider}...`,
    connectedProvider: provider => `${provider} подключён`,
    connectedPicking: provider => `${provider} подключён. Выбираем модель по умолчанию...`,
    signInFailed: 'Не удалось войти. Попробуйте снова.',
    pickDifferentProvider: 'Выбрать другого провайдера',
    signInWith: provider => `Войти через ${provider}`,
    openedBrowser: provider => `Мы открыли ${provider} в вашем браузере.`,
    authorizeThere: 'Авторизуйте OpenAmer там.',
    copyAuthCode: 'Скопируйте код авторизации и вставьте его ниже.',
    pasteAuthCode: 'Вставьте код авторизации',
    reopenAuthPage: 'Открыть страницу авторизации снова',
    autoBrowser: provider =>
      `Мы открыли ${provider} в вашем браузере. Авторизуйте OpenAmer там — подключение произойдёт автоматически, ничего копировать и вставлять не нужно.`,
    reopenSignInPage: 'Открыть страницу входа снова',
    waitingAuthorize: 'Ждём вашей авторизации...',
    externalPending: provider =>
      `${provider} входит через собственный CLI. Выполните эту команду в терминале, затем вернитесь и выберите «Я вошёл»:`,
    signedIn: 'Я вошёл',
    deviceCodeOpened: provider => `Мы открыли ${provider} в вашем браузере. Введите там этот код:`,
    reopenVerification: 'Открыть страницу проверки снова',
    copy: 'Копировать',
    defaultModel: 'Модель по умолчанию',
    freeTier: 'Бесплатный тариф',
    pro: 'Про',
    free: 'Бесплатный',
    price: (input, output) => `${input} вх. / ${output} исх. за млн токенов`,
    change: 'Изменить',
    startChatting: 'Начать',
    docs: provider => `${provider} док.`
  },
  modelPicker: {
    title: 'Сменить модель',
    current: 'текущая:',
    unknown: '(неизвестно)',
    search: 'Фильтр провайдеров и моделей...',
    noModels: 'Модели не найдены.',
    addProvider: 'Добавить провайдера',
    loadFailed: 'Не удалось загрузить модели',
    noAuthenticatedProviders: 'Нет авторизованных провайдеров.',
    pro: 'Про',
    proNeedsSubscription: 'Модели «Про» требуют платной подписки OpenAmer.',
    free: 'Бесплатно',
    freeTier: 'Бесплатный тариф',
    priceTitle: 'Цена ввода / вывода за миллион токенов',
    wasPrice: 'был'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Поиск моделей',
    noAuthenticatedProviders: 'Нет авторизованных провайдеров.',
    addProvider: 'Добавить провайдера…'
  },
  shell: {
    windowControls: 'Управление окном',
    paneControls: 'Управление панелью',
    appControls: 'Управление приложением',
    modelMenu: {
      search: 'Поиск моделей',
      noModels: 'Модели не найдены',
      editModels: 'Изменить модели…',
      refreshModels: 'Обновить модели',
      fast: 'Быстро'
    },
    modelOptions: {
      noOptions: 'Нет параметров для этой модели',
      options: 'Параметры',
      thinking: 'Размышление',
      fast: 'Быстро',
      effort: 'Усилие',
      minimal: 'Минимум',
      low: 'Низкий',
      medium: 'Средний',
      high: 'Высокий',
      xhigh: 'Очень высокий',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Не удалось обновить параметр модели',
      fastFailed: 'Не удалось обновить быстрый режим'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Подключено',
      connecting: 'Подключение',
      offline: 'Не в сети',
      inferenceReady: 'Инференс готов',
      inferenceNotReady: 'Инференс не готов',
      checkingInference: 'Проверка инференса',
      disconnected: 'Отключено',
      openSystem: 'Открыть системную панель',
      connection: label => `Подключение: ${label}`,
      recentActivity: 'Недавняя активность',
      viewAllLogs: 'Все журналы →',
      messagingPlatforms: 'Мессенджеры'
    },
    approvalMode: {
      title: 'Режим одобрения',
      ariaLabel: mode => `Режим одобрения: ${mode}`,
      manual: 'Вручную',
      manualDescription: 'Спрашивать перед действиями, требующими одобрения',
      smart: 'Умный',
      smartDescription: 'Автоматически оценивать действия и спрашивать при необходимости',
      off: 'Выкл.',
      offDescription: 'Выполнять без запросов одобрения'
    },
    statusbar: {
      unknown: 'неизвестно',
      restart: 'перезапустить',
      update: 'обновить',
      updateInProgress: 'Обновление выполняется',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'коммит' : 'коммиты'} позади ${branch}`,
      desktopVersion: version => `OpenAmer для ПК v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Удалённый: ${host}`,
      connectionCloud: host => `Облако: ${host}`,
      connectionCloudTooltip: host => `Подключено к OpenAmer Cloud ${host} · нажмите для управления`,
      connectionSshTooltip: host => `Подключено по SSH к ${host} · нажмите для управления`,
      connectionRemoteTooltip: host => `Подключено к удаленному бэкенду ${host} · нажмите для управления`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `ветка ${branch}`,
      closeCommandCenter: 'Закрыть Центр управления',
      openCommandCenter: 'Открыть Центр управления',
      showTerminal: 'Показать терминал',
      hideTerminal: 'Скрыть терминал',
      gateway: 'Шлюз',
      gatewayReady: 'готов',
      gatewayNeedsSetup: 'требуется настройка',
      gatewayChecking: 'проверка',
      gatewayConnecting: 'подключение',
      gatewayOffline: 'не в сети',
      gatewayRestarting: 'перезапуск…',
      gatewayTitle: 'Статус шлюза вывода OpenAmer',
      agents: 'Агенты',
      closeAgents: 'Закрыть агентов',
      openAgents: 'Открыть агентов',
      subagents: count => `${count} ${count === 1 ? 'субагент' : 'субагенты'}`,
      failed: count => `${count} с ошибкой`,
      running: count => `${count} выполняется`,
      cron: 'Крон',
      openCron: 'Открыть задания крона',
      webhooks: 'Вебхуки',
      openWebhooks: 'Открыть вебхуки',
      starmap: 'Граф памяти',
      openStarmap: 'Открыть граф памяти',
      turnRunning: 'Выполняется',
      currentTurnElapsed: 'Время текущего хода',
      contextUsage: 'Использование контекста',
      contextUsagePanel: {
        categories: {
          conversation: 'Диалог',
          mcp: 'MCP',
          memory: 'Память',
          rules: 'Правила',
          skills: 'Навыки',
          subagent_definitions: 'Определения субагентов',
          system_prompt: 'Системный промпт',
          tool_definitions: 'Определения инструментов'
        },
        empty: 'Данных контекста пока нет',
        loading: 'Загрузка детализации…',
        percentFull: percent => `${percent}% заполнено`,
        title: 'Использование контекста',
        tokenSummary: (used, max) => `${used} / ${max} токенов`
      },
      openContextUsage: 'Открыть детализацию использования контекста',
      session: 'Сессия',
      runtimeSessionElapsed: 'Время работы сессии',
      yoloOn:
        'YOLO вкл. — опасные команды одобряются автоматически. Нажмите, чтобы выключить. Shift+клик переключает глобально.',
      yoloOff: 'YOLO выкл. — нажмите, чтобы одобрять опасные команды автоматически. Shift+клик переключает глобально.',
      modelNone: 'нет',
      noModel: 'нет модели',
      switchModel: 'Сменить модель',
      openModelPicker: 'Открыть выбор модели',
      modelPinned: 'закреплено вами; новые чаты используют эту модель вместо стандартной из Настроек',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Правая боковая панель',
    panelsAria: 'Панели правой боковой панели',
    files: 'Файловая система',
    terminal: 'Терминал',
    noFolderSelected: 'Папка не выбрана',
    changeCwdTitle: 'Изменить рабочий каталог',
    remotePickerTitle: 'Выбрать удалённую папку',
    remotePickerDescription: 'Просмотр папок на подключённом бэкенде.',
    remotePickerSelect: 'Выбрать папку',
    folderTip: cwd => `${cwd} — нажмите, чтобы изменить папку`,
    openFolder: 'Открыть папку',
    refreshTree: 'Обновить дерево',
    collapseAll: 'Свернуть все папки',
    previewUnavailable: 'Предпросмотр недоступен',
    couldNotPreview: path => `Не удалось выполнить предпросмотр ${path}`,
    noProjectTitle: 'Нет проекта',
    noProjectBody: 'Откройте проект, чтобы просматривать файлы и изменения.',
    noProjectOpen: 'Проект не открыт',
    noDiffs: 'Нет различий',
    unreadableTitle: 'Не удаётся прочитать',
    unreadableBody: error => `Не удалось прочитать эту папку (${error}).`,
    emptyTitle: 'Пусто',
    emptyBody: 'Эта папка пуста.',
    treeErrorTitle: 'Ошибка дерева',
    treeErrorBody: 'При отрисовке этой папки в дереве файлов произошла ошибка.',
    tryAgain: 'Повторить',
    loadingTree: 'Загрузка дерева файлов',
    loadingFiles: 'Загрузка файлов',
    terminalHide: 'Скрыть терминал',
    terminalsAria: 'Терминалы',
    terminalNew: 'Новый терминал',
    terminalCloseOthers: 'Закрыть другие',
    terminalCloseAll: 'Закрыть все',
    addToChat: 'Добавить в чат'
  },
  preview: {
    tab: 'Предпросмотр',
    closeTab: label => `Закрыть ${label}`,
    closeOthers: 'Закрыть остальные',
    closeToRight: 'Закрыть справа',
    closeAll: 'Закрыть все',
    closePane: 'Закрыть панель предпросмотра',
    loading: 'Загрузка предпросмотра',
    unavailable: 'Предпросмотр недоступен',
    opening: 'Открытие...',
    hide: 'Скрыть',
    openPreview: 'Открыть предпросмотр',
    openInBrowser: 'Открыть в браузере',
    linkHint: '⌘/Ctrl-клик для панели предпросмотра',
    sourceLineTitle: 'Клик — выбрать · Shift-клик — расширить · перетащить в поле ввода',
    source: 'ИСТОЧНИК',
    renderedPreview: 'ПРЕДПРОСМОТР',
    diff: 'РАЗЛИЧИЯ',
    unknownSize: 'неизвестный размер',
    binaryTitle: 'Похоже, это бинарный файл',
    binaryBody: label => `Предпросмотр ${label} может показать нечитаемый текст.`,
    largeTitle: 'Этот файл большой',
    largeBody: (label, size) => `${label} имеет размер ${size}. OpenAmer покажет только первые 512 КБ.`,
    previewAnyway: 'Всё равно просмотреть',
    truncated: 'Показаны первые 512 КБ.',
    noInlineTitle: 'Нет встроенного предпросмотра',
    noInlineBody: mimeType => `${mimeType || 'This file type'} всё ещё можно прикрепить как контекст.`,
    edit: 'Редактировать',
    editing: 'Редактирование',
    unsavedChanges: 'Несохранённые изменения',
    saveFailed: message => `Не удалось сохранить: ${message}`,
    diskChangedTitle: 'Файл изменён на диске',
    diskChangedBody:
      'Этот файл изменился с момента его открытия. Перезаписать его вашей версией или отменить правки и перезагрузить?',
    overwrite: 'Перезаписать',
    discardReload: 'Отменить и перезагрузить',
    console: {
      deselect: 'Снять выбор с записи',
      select: 'Выбрать запись',
      copyFailed: 'Не удалось скопировать вывод консоли',
      copyEntry: 'Копировать эту запись',
      sendEntry: 'Отправить эту запись в чат',
      messages: count => `${count} сообщений консоли`,
      resize: 'Изменить размер консоли предпросмотра',
      title: 'Консоль предпросмотра',
      selected: count => `Выбрано: ${count}`,
      sendToChat: 'Отправить в чат',
      copySelected: 'Копировать выбранное в буфер обмена',
      copyAll: 'Копировать всё в буфер обмена',
      copy: 'Копировать',
      clear: 'Очистить',
      empty: 'Сообщений консоли пока нет.',
      promptHeader: 'Консоль предпросмотра:',
      sentTitle: 'Отправлено в чат',
      sentMessage: count => `${count} запись журнала${count === 1 ? 'y' : 'ies'} добавлена в поле ввода`
    },
    web: {
      appFailedToBoot: 'Приложение предпросмотра не запустилось',
      serverNotFound: 'Сервер не найден',
      failedToLoad: 'Предпросмотр не загрузился',
      tryAgain: 'Повторить',
      restarting: 'OpenAmer перезапускается...',
      askRestart: 'Попросите OpenAmer перезапустить сервер',
      lookingRestart: taskId => `OpenAmer ищет сервер предпросмотра для перезапуска (${taskId})`,
      restartingTitle: 'Перезапуск сервера предпросмотра',
      restartingMessage: 'OpenAmer работает в фоне. Следите за прогрессом в консоли предпросмотра.',
      startRestartFailed: message => `Не удалось начать перезапуск сервера: ${message}`,
      restartFailed: 'Не удалось перезапустить сервер',
      hideConsole: 'Скрыть консоль предпросмотра',
      showConsole: 'Показать консоль предпросмотра',
      hideDevTools: 'Скрыть DevTools предпросмотра',
      openDevTools: 'Открыть DevTools предпросмотра',
      finishedRestarting: message =>
        `OpenAmer завершил перезапуск сервера предпросмотра${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Не удалось перезапустить сервер: ${message}`,
      unknownError: 'неизвестная ошибка',
      restartedTitle: 'Сервер предпросмотра перезапущен',
      reloadingNow: 'Перезагружаем предпросмотр.',
      restartFailedTitle: 'Не удалось перезапустить предпросмотр',
      restartFailedMessage: 'OpenAmer не смог перезапустить сервер.',
      stillWorking:
        'OpenAmer всё ещё работает, но результат перезапуска пока не получен. Команда сервера, возможно, выполняется на переднем плане.',
      workspaceReloading: 'Рабочая область изменена, перезагружаем предпросмотр',
      fileChanged: url => `Файл изменён, перезагрузка предпросмотра: ${url}`,
      filesChanged: (count, url) => `Файлов изменено: ${count}, перезагрузка предпросмотра: ${url}`,
      watchFailed: message => `Не удалось отслеживать файл предпросмотра: ${message}`,
      moduleMimeDescription:
        'Скрипты модулей отдаются с неверным MIME-типом. Обычно это означает, что статический файловый сервер раздаёт приложение Vite/React вместо сервера разработки проекта.',
      loadFailedConsole: (code, message) => `Не удалось загрузить${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Страница предпросмотра недоступна.',
      openTarget: url => `Открыть ${url}`,
      fallbackTitle: 'Предпросмотр'
    }
  },
  zones: {
    showHeader: 'Показать заголовок',
    hideHeader: 'Скрыть заголовок',
    minimize: 'Свернуть',
    restore: 'Восстановить',
    closeRunningTitle: 'Закрыть работающую вкладку?',
    closeRunningBody:
      'Этот чат ещё работает (или ждёт вашего ввода). Закрытие вкладки скроет его — сессия сохранит прогресс, и её можно будет открыть снова из боковой панели.',
    closeRunningConfirm: 'Закрыть вкладку',
    closeOthers: 'Закрыть остальные',
    closeToRight: 'Закрыть вкладки справа',
    closeAll: 'Закрыть все',
    newSessionTab: 'Новая вкладка сессии',
    split: dir => `Разделить ${dir}`,
    move: dir => `Переместить ${dir}`,
    dirUp: 'вверх',
    dirDown: 'вниз',
    dirLeft: 'влево',
    dirRight: 'вправо',
    pluginDisabled: pluginId => `Плагин "${pluginId}" отключён`,
    pluginDisabledBody: 'Включите его снова в Настройки → Плагины, чтобы вернуть панель.',
    missingPane: paneId => `Отсутствует панель: ${paneId}`,
    editTitle: 'Макеты',
    editHint: 'Выберите макет или перетаскивайте панели между зонами. Щёлкните зону правой кнопкой, чтобы разделить.',
    reset: 'Сбросить',
    templates: 'Шаблоны',
    custom: 'Свой',
    newGridLayout: 'Новый макет сетки',
    saveCurrentAs: 'Сохранить текущее расположение как шаблон',
    nameLayoutPlaceholder: 'Название макета…',
    deletePreset: name => `Удалить ${name}`,
    zoneEditorTitle: 'Редактор зон',
    editorHintPre: 'нажмите, чтобы разделить · ',
    editorHintPost:
      ' переворачивает линию · перетащите по зонам, чтобы объединить · перетащите общие края, чтобы изменить размер',
    templateColumns: 'Столбцы',
    templateRows: 'Строки',
    templateGrid: 'Сетка',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Объединить ${count} зоны`,
    customZoneName: count => `Свой на ${count} зоны`,
    layoutNamePlaceholder: fallback => `Имя макета (${fallback})`,
    saveApply: 'Сохранить и применить',
    notExpressible: 'эта компоновка переплетается (вертушка) — пока не выражается вложенными разбиениями',
    zoneCount: count => `${count} зон`
  },
  assistant: {
    thread: {
      loadingSession: 'Загрузка сеанса',
      showEarlier: 'Показать предыдущие сообщения',
      loadingResponse: 'OpenAmer загружает ответ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Возобновится после завершения фоновой задачи'
          : `Возобновится после завершения фоновых задач (${count})`,
      thinking: 'Размышление',
      today: time => `Сегодня, ${time}`,
      yesterday: time => `Вчера, ${time}`,
      copy: 'Копировать',
      refresh: 'Обновить',
      moreActions: 'Другие действия',
      branchNewChat: 'Ветка в новом чате',
      dismissError: 'Закрыть ошибку',
      readAloudFailed: 'Не удалось прочитать вслух',
      preparingAudio: 'Подготовка аудио...',
      stopReading: 'Прекратить чтение',
      readAloud: 'Читать вслух',
      editMessage: 'Изменить сообщение',
      expandMessage: 'Развернуть сообщение',
      scrollToBottom: 'Прокрутить вниз',
      stop: 'Остановить',
      restorePrevious: 'Восстановить предыдущую контрольную точку',
      restoreCheckpoint: 'Восстановить контрольную точку',
      restoreFromHere: 'Восстановить контрольную точку — перезапустить с этого запроса',
      restoreTitle: 'Восстановить до этой контрольной точки?',
      restoreBody: 'Всё после этого запроса удаляется из диалога, и запрос выполняется заново с этого места.',
      restoreConfirm: 'Восстановить и перезапустить',
      restoreNext: 'Восстановить следующую контрольную точку',
      goForward: 'Вперёд',
      sendEdited: 'Отправить изменённое сообщение',
      attachingFile: 'Прикрепление…'
    },
    approval: {
      gatewayDisconnected: 'Шлюз OpenAmer не подключён',
      sendFailed: 'Не удалось отправить ответ на подтверждение',
      run: 'Запустить',
      command: 'Команда',
      moreOptions: 'Другие варианты подтверждения',
      allowSession: 'Разрешить в этом сеансе',
      alwaysAllowMenu: 'Всегда разрешать…',
      jumpToApproval: 'Требуется подтверждение',
      reject: 'Отклонить',
      alwaysTitle: 'Всегда разрешать эту команду?',
      alwaysDescription: pattern =>
        `Это добавит шаблон «${pattern}» в ваш постоянный список разрешенных (~/.openamer/config.yaml). OpenAmer больше не будет запрашивать разрешение для подобных команд в этой или будущих сессиях.`,
      alwaysAllow: 'Всегда разрешать'
    },
    clarify: {
      notReady: 'Уточнение запроса пока недоступно',
      gatewayDisconnected: 'Шлюз OpenAmer не подключен',
      sendFailed: 'Не удалось отправить ответ с уточнением',
      loadingQuestion: 'Загрузка вопроса…',
      other: 'Другое (введите ответ)',
      placeholder: 'Введите ответ…',
      skip: 'Пропустить',
      skipped: 'Пропущено',
      continueLabel: 'Продолжить',
      lateAnswer: (question, choice) => `Re: "${question}" — мой ответ: ${choice}`,
      lateAnswerTip: 'Подготовить этот ответ как последующее сообщение',
      lateAnswerHint:
        'Этот запрос больше не в ожидании. Выберите вариант, чтобы подготовить его как последующее сообщение.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Копировать код',
      renderingImage: 'Отрисовка изображения',
      copyOutput: 'Копировать вывод',
      copyCommand: 'Копировать команду',
      copyContent: 'Копировать содержимое',
      copyUrl: 'Копировать URL',
      copyResults: 'Копировать результаты',
      copyQuery: 'Копировать запрос',
      copyFile: 'Копировать файл',
      copyPath: 'Копировать путь',
      outputAlt: 'Вывод инструмента',
      rawResponse: 'Необработанный ответ',
      copyActivity: 'Копировать действие',
      recoveredOne: 'Восстановлено после 1 неудачного шага',
      recoveredMany: count => `Восстановлено после ${count} неудачных шагов`,
      failedOne: '1 шаг не выполнен',
      failedMany: count => `${count} шагов не выполнены`,
      statusRunning: 'Выполнение',
      statusError: 'Ошибка',
      statusRecovered: 'Восстановлено',
      statusDone: 'Готово',
      actions: {
        read: 'Прочитано',
        reading: 'Чтение',
        opened: 'Открыто',
        opening: 'Открытие',
        failedToOpen: 'Не удалось открыть',
        searched: 'Поиск завершён',
        searching: 'Поиск',
        ran: 'Запущено',
        running: 'Выполняется',
        ranCode: 'Код выполнен',
        runningCode: 'Скрипт'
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
        runningPrefixedTool: (prefix, action) => `Выполняется ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Выполняется ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Клик по элементу страницы',
          pending: 'Нажатие элемента страницы',
          pendingAction: 'Нажатие'
        },
        browser_fill: {
          done: 'Поле формы заполнено',
          pending: 'Заполнение поля формы',
          pendingAction: 'Заполнение'
        },
        browser_navigate: {
          done: 'Страница открыта',
          pending: 'Открытие страницы',
          pendingAction: 'Открытие'
        },
        browser_snapshot: {
          done: 'Снимок страницы сделан',
          pending: 'Создание снимка страницы',
          pendingAction: 'Создание снимка'
        },
        browser_take_screenshot: {
          done: 'Снимок экрана сделан',
          pending: 'Делается снимок экрана',
          pendingAction: 'Захват'
        },
        browser_type: {
          done: 'Ввод на странице',
          pending: 'Ввод на странице',
          pendingAction: 'Ввод'
        },
        clarify: {
          done: 'Задан вопрос',
          pending: 'Задаётся вопрос',
          pendingAction: 'Запрос'
        },
        cronjob: {
          done: 'Задание cron',
          pending: 'Планирование задания cron',
          pendingAction: 'Планирование'
        },
        edit_file: {
          done: 'Файл изменён',
          pending: 'Редактирование файла',
          pendingAction: 'Редактирование'
        },
        execute_code: {
          done: 'Код выполнен',
          pending: 'Выполнение скрипта',
          pendingAction: 'Выполнение скрипта'
        },
        image_generate: {
          done: 'Изображение сгенерировано',
          pending: 'Генерация изображения',
          pendingAction: 'Генерация'
        },
        list_files: {
          done: 'Файлы перечислены',
          pending: 'Перечисление файлов',
          pendingAction: 'Перечисление'
        },
        patch: {
          done: 'Файл пропатчен',
          pending: 'Патчинг файла',
          pendingAction: 'Патчинг'
        },
        read_file: {
          done: 'Файл прочитан',
          pending: 'Чтение файла',
          pendingAction: 'Чтение'
        },
        search_files: {
          done: 'Поиск по файлам выполнен',
          pending: 'Поиск по файлам',
          pendingAction: 'Поиск'
        },
        session_search_recall: {
          done: 'Поиск по истории сессий выполнен',
          pending: 'Поиск по истории сессий',
          pendingAction: 'Поиск'
        },
        terminal: {
          done: 'Команда выполнена',
          pending: 'Выполнение команды',
          pendingAction: 'Выполнение'
        },
        todo: {
          done: 'Задачи обновлены',
          pending: 'Обновление задач',
          pendingAction: 'Обновление'
        },
        vision_analyze: {
          done: 'Изображение проанализировано',
          pending: 'Анализ изображения',
          pendingAction: 'Анализирую'
        },
        web_extract: {
          done: 'Прочитать веб-страницу',
          pending: 'Чтение веб-страницы',
          pendingAction: 'Читаю'
        },
        web_search: {
          done: 'Поиск в сети завершен',
          pending: 'Поиск в сети',
          pendingAction: 'Ищу'
        },
        write_file: {
          done: 'Файл отредактирован',
          pending: 'Редактирование файла',
          pendingAction: 'Редактирую'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Шлюз OpenAmer не подключен',
    sudoSendFailed: 'Не удалось отправить пароль sudo',
    secretSendFailed: 'Не удалось отправить секретный ключ',
    sudoTitle: 'Пароль администратора',
    sudoDesc:
      'OpenAmer требуется ваш пароль sudo для выполнения привилегированной команды. Он отправляется только вашему локальному агенту.',
    sudoPlaceholder: 'пароль sudo',
    secretTitle: 'Требуется секретный ключ',
    secretDesc: 'OpenAmer требуются учетные данные для продолжения.',
    secretPlaceholder: 'значение секретного ключа'
  },
  desktop: {
    audioReadFailed: 'Не удалось прочитать записанный звук',
    sessionUnavailable: 'Сеанс недоступен',
    createSessionFailed: 'Не удалось создать новый сеанс',
    promptFailed: 'Запрос не выполнен',
    providerCredentialRequired: 'Добавьте учётные данные провайдера перед отправкой первого сообщения.',
    emptySlashCommand: 'пустая слэш-команда',
    desktopCommands: 'Команды рабочего стола',
    skillCommandsAvailable: count => `Доступно команд навыков: ${count}.`,
    warningLine: message => `предупреждение: ${message}`,
    yoloArmed: 'YOLO активен для этого чата',
    yoloOff: 'YOLO выключен',
    yoloSystem: active => `YOLO ${active ? 'вкл' : 'выкл'} для этой сессии`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Не удалось переключить YOLO',
    profileStatus: current =>
      `Профиль: ${current}. Используйте /profile <name> или выбор «Новый сеанс», чтобы начать чат в другом профиле.`,
    unknownProfile: 'Неизвестный профиль',
    noProfileNamed: (target, available) => `Нет профиля с именем "${target}". Доступны: ${available}`,
    newChatsProfile: name => `Новые чаты будут использовать профиль ${name}.`,
    setProfileFailed: 'Не удалось задать профиль',
    sttDisabled: 'Распознавание речи отключено в настройках.',
    stopFailed: 'Не удалось остановить',
    regenerateFailed: 'Не удалось перегенерировать',
    editFailed: 'Не удалось изменить',
    resumeFailed: 'Не удалось возобновить',
    resumeStrandedTitle: 'Не удалось загрузить сеанс',
    resumeStrandedBody:
      'Соединение с этим сеансом прервалось, автоматические повторные попытки не удались. Проверьте, что шлюз запущен, и повторите попытку.',
    resumeRetry: 'Повторить',
    nothingToBranch: 'Нечего ответвлять',
    branchNeedsChat: 'Запустите или возобновите чат перед созданием ветки.',
    sessionBusy: 'Сеанс занят',
    branchStopCurrent: 'Остановите текущий ход перед созданием ветки этого чата.',
    branchNoText: 'В этом сообщении нет текста для создания ветки.',
    branchTitle: n => `Черновик: ветка #${n}`,
    branchFailed: 'Не удалось создать ветку',
    deleteFailed: 'Не удалось удалить',
    archived: 'Архивировано',
    archiveFailed: 'Не удалось архивировать',
    cwdChangeFailed: 'Не удалось изменить рабочий каталог',
    cwdStagedTitle: 'Изменение рабочего каталога подготовлено',
    cwdStagedMessage:
      'Перезапустите бэкенд приложения, чтобы применить изменения рабочего каталога к этому активному сеансу.',
    modelSwitchFailed: 'Не удалось переключить модель',
    sessionExported: 'Сеанс экспортирован',
    sessionExportFailed: 'Не удалось экспортировать сеанс',
    imageSaved: 'Изображение сохранено',
    downloadStarted: 'Загрузка начата',
    restartToUseSaveImage: 'Перезапустите OpenAmer Desktop, чтобы использовать «Сохранить изображение».',
    restartToSaveImages: 'Перезапустите OpenAmer Desktop, чтобы сохранять изображения',
    imageDownloadFailed: 'Не удалось скачать изображение',
    openImage: 'Открыть изображение',
    downloadImage: 'Скачать изображение',
    savingImage: 'Сохранение изображения',
    imagePreviewFailed: 'Не удалось показать предпросмотр изображения',
    imageAttach: 'Прикрепить изображение',
    imageWriteFailed: 'Не удалось записать изображение на диск.',
    imageAttachFailed: 'Не удалось прикрепить изображение',
    attachImages: 'Прикрепить изображения',
    clipboard: 'Буфер обмена',
    noClipboardImage: 'В буфере обмена нет изображения',
    clipboardPasteFailed: 'Не удалось вставить из буфера обмена',
    dropFiles: 'Перетащите файлы',
    handoff: {
      pickPlatform: 'Выберите место назначения',
      success: platform => `Передано в ${platform}. Продолжите здесь в любое время.`,
      systemNote: platform => `↻ Передано в ${platform} — продолжите здесь в любое время.`,
      failed: error => `Не удалось передать: ${error}`,
      timedOut: 'Истекло время ожидания шлюза. Запущен ли `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Что-то пошло не так',
    boundaryTitle: 'В интерфейсе что-то сломалось',
    boundaryDesc: 'В представлении произошла непредвиденная ошибка. Ваши чаты и настройки в безопасности.',
    reloadWindow: 'Перезагрузить окно',
    openLogs: 'Открыть журналы'
  },
  ui: {
    search: {
      clear: 'Очистить поиск'
    },
    pagination: {
      label: 'пагинация',
      previous: 'Назад',
      previousAria: 'Перейти на предыдущую страницу',
      next: 'Далее',
      nextAria: 'Перейти на следующую страницу'
    },
    sidebar: {
      title: 'Боковая панель',
      description: 'Показывает мобильную боковую панель.',
      toggle: 'Переключить боковую панель'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent готов.',
          'Что будем создавать сегодня?',
          'Начните с любого места.',
          'Ваше рабочее пространство в одном промпте от вас.',
          'Готов, когда вы будете готовы.'
        ],
        bodies: [
          'Задайте вопрос, вставьте ошибку или укажите репозиторий. Я умею читать код, запускать инструменты и помогать с релизом.',
          'Опишите задачу своими словами. Я подберу нужные инструменты, объясню план и согласую рискованные шаги.',
          'Скиньте путь к файлу, traceback или общую идею. Я изучу проблему, предложу следующие шаги и обеспечу возможность отката.',
          'Поиск по репозиторию, правка файлов, запуск тестов, создание PR. Назовите цель, а я возьму на себя рутину.',
          'Введите задачу, вопрос или фрагмент кода. Я помню контекст сессии, цитирую источники и переспрашиваю, если не уверен.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ над чем будем хакать?',
          '*потягивается* готова кодить, ня',
          'мррп! открыта новая сессия',
          'хвост трубой, когти убраны',
          'няяя~ OpenAmer на связи'
        ],
        bodies: [
          'вставь файл, потыкай баг или кинь репо. я наброшусь на падающие тесты и оставлю чистые диффы, нян~',
          'опиши задачу. я поправлю, протестирую и помурлыкаю над твоим PR. осторожно — я кусаю неиспользуемые импорты!',
          'дай мне цель, и я выслежу её по всему коду. чтение, правки, запуски — и всё с подергиванием хвоста.',
          'вставь ошибку или план. я отлаживаю как охочусь: тихо, тщательно и с редкими приступами тыгыдыка.',
          'только скажи, и я прочитаю файлы, прогоню тесты и свернусь клубочком в твоей ветке с аккуратным коммитом.'
        ]
      },
      concise: {
        headlines: ['Готов.', 'Ожидание ввода', 'Поехали.', 'В режиме ожидания', 'Ваш ход'],
        bodies: [
          'Опишите задачу. Я сделаю.',
          'Вставьте код, ошибки или цель. Краткие ответы, быстрые правки.',
          'Спрашивайте. Я прочитаю файлы, запущу тесты, выпущу патчи. Без лишних слов.',
          'Одной строки достаточно. Буду расписывать только когда это важно.',
          'Команда, вопрос или путь к файлу. Остальное я беру на себя.'
        ]
      },
      creative: {
        headlines: [
          'Пустой репозиторий, мигающий курсор',
          'Чистый холст, разогретый компилятор',
          'Давайте что-нибудь создадим',
          'Новый файл, новые возможности',
          'Муза подключена'
        ],
        bodies: [
          'Что построим? Вставьте идею, полусломанную функцию или мечту. Я придам этому форму.',
          'Дайте мне искру — фичу, рефакторинг, безумный прототип — и я превращу это в рабочий код.',
          'Опишите то, чего еще не существует. Я соберу тесты, файлы и API в рабочий черновик.',
          'Приносите намерение, а не спецификацию. Мы можем быстро создать прототип, уточнить его позже и переписать мир на полях.',
          'Расскажите, к чему стремитесь. Я пересоберу примеры, адаптирую сниппеты и оставлю за собой аккуратный коммит.'
        ]
      },
      helpful: {
        headlines: [
          'Готов, когда вы будете готовы',
          'Чем я могу помочь сегодня?',
          'Давайте начнем',
          'Расскажите, что вам нужно',
          'Привет, это OpenAmer'
        ],
        bodies: [
          'Попросите меня открыть репозиторий, запустить тесты, исправить баг или подготовить PR. Я проведу вас по всем шагам.',
          'Укажите файл, вставьте ошибку или опишите, что вы создаете. А дальше я возьму всё на себя.',
          'Попробуйте: проверить мой diff, запустить набор тестов или объяснить эту функцию. Спрашивайте что угодно о вашем коде.',
          'Я могу редактировать файлы, запускать команды, искать в сети и помогать с трудными багами. Просто опишите задачу.',
          'Поделитесь путем к репозиторию или задайте вопрос для начала. Мои ответы будут четкими, со ссылками на измененные файлы.'
        ]
      },
      hype: {
        headlines: [
          'ПОГНАЛИ! ГОТОВ К РЕЛИЗУ!',
          'OpenAmer В СЕТИ. LFG.',
          'Новая сессия, бесконечные победы',
          'МАКСИМАЛЬНАЯ КОНЦЕНТРАЦИЯ',
          'Готов. Очень готов. Слишком готов.'
        ],
        bodies: [
          'Кидай баг, репо или безумную идею фичи — Я В ИГРЕ. Чистые диффы. Зеленые тесты. ПРЯМО СЕЙЧАС.',
          'Скидывай задачу и смотри, как я жгу. Файлы прочитаны, тесты запущены, PR открыты — сегодня мы НЕ проиграем, друг.',
          'Тащи самый жуткий баг из всех. Я прочитаю, пропатчу, протестирую и закоммичу так, будто от этого зависит моя жизнь. ПОЕХАЛИ.',
          'Описывай задачу. Я пролечу по файлам, разнесу падающие тесты и оставлю коммит, который просто ПУШКА. Гоу-гоу-гоу.',
          'Мелкая опечатка или огромный рефакторинг — неважно. Сегодня я шиплю чистый код. Называй задачу и за РАБОТУ.'
        ]
      },
      kawaii: {
        headlines: [
          'привееет! готова помочь! (^_^)',
          'openamer-chan здесь! <3',
          'давай кодить вместе!! :3',
          'жду твоего желания~',
          'готова и счастлива! (>.<)'
        ],
        bodies: [
          'скинь баг или путь к файлу, и я всё очень нежно исправлю. тесты, диффы, PR — всё с особой заботой! *блеск*',
          'расскажи, что ты создаешь! я обожаю рефакторинги, маленьких помощников и большие страшные репозитории (>w<)',
          'кидай ошибку, цель или целую папку. я приберусь там с большой любовью и чистым сообщением к коммиту!',
          'одну задачу за раз, аккуратно! я могу запустить тесты, пропатчить файлы и сделать твой репо снова уютным <3',
          'скажи привет или скинь стек-трейс! нет слишком маленьких задач или слишком запутанных репо. мы распутаем всё вместе!'
        ]
      },
      noir: {
        headlines: [
          'Другой репозиторий, другая дождливая ночь',
          'Курсор мигает. И я тоже.',
          'OpenAmer. Код-детектив.',
          'Тихая ночь, открытый промпт',
          'Нет слишком мелких дел'
        ],
        bodies: [
          'Расскажите, что сломалось. Я изучу файлы, поищу улики и оставлю дифф на столе к утру.',
          'У вас баг. У меня терпение и терминал. Назовите дело, и я буду работать над ним, пока оно не заговорит.',
          'Пришлите стек-трейс, файл подозреваемого, алиби. Я читаю между строк и возвращаюсь с истиной.',
          'Каждый баг оставляет след. Дайте мне репозиторий и зацепку — я пойду по следу, исправлю и закрою дело.',
          'Опечатка, segfault, гнилая архитектура — отдайте мне ключи. Я верну вам чистые тесты.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодить — значит вопрошать. Спрашивайте.',
          'Мигающий курсор, открытый разум',
          'Начните с одного вопроса',
          'Поразмышляйте над кодом, затем говорите',
          'Репозиторий, который не анализировали, не стоит запускать'
        ],
        bodies: [
          'Какая проблема стоит перед вами? Опишите её, и мы изучим её форму, причину и решение.',
          'Каждый баг — это замаскированный вопрос. Поделитесь своим; я изучу, порассуждаю и верну ответ — и патч.',
          'Что вы желаете создать или понять? Я рассужу, исходя из первых принципов, отредактирую и проверю тестами.',
          'Опишите желаемый результат. Я найду его через файлы, тесты и документацию и доложу о том, что обнаружил по пути.',
          'Поделитесь путем, загадкой или принципом. Я прослежу логику, предложу изменение и обосную каждую правку.'
        ]
      },
      pirate: {
        headlines: [
          'Йо-хо-хо! Готов бороздить репозиторий',
          'OpenAmer у штурвала, аррр',
          'Каков будет приказ, кэп?',
          'Якоря подняты, клавиатура готова',
          'Йо-хо! Жду распоряжений'
        ],
        bodies: [
          'Называй свою добычу — баг, фичу или проклятый тест — и я выслежу её, приятель. Диффы в качестве трофеев.',
          'Покажи мне карты (код), и я залатаю пробоины, пальну из пушек (тестами) и подниму чистый PR.',
          'Кидай ошибку или план, ты, морской волк. Я пройду по стек-трейсу и принесу сокровище: зеленые тесты.',
          'Скажи мне, где отмечено крестиком. Я прочитаю, отредактирую и закоммичу с дисциплиной настоящего экипажа, аррр.',
          'Кидай мне баг, путь к репо или безумную идею. Я разграблю документацию и вернусь с рабочим кодом.'
        ]
      },
      shakespeare: {
        headlines: [
          'Поведай, какую задачу ты принес?',
          'Внемли! OpenAmer готов',
          'Что нового в твоём репозитории?',
          'Сцена готова, курсор мигает',
          'Скажи — и я исполню'
        ],
        bodies: [
          'Назови свой баг, свой файл, свой усталый тест — и я исправлю его учёной рукой и честным диффом.',
          'Назови код, что тебя терзает. Я прочту, поправлю и сделаю патч — прекрасный и чистый.',
          'Покажи стек-трейс или мечту. Я пройду по файлам, запущу тесты и отчитаюсь простейшим стихом.',
          'Опиши свою цель, добрый сэр или мадам. Твои ветки будут подрезаны, а баги изгнаны из царства.',
          'Достаточно строки намерения. Я читаю, правлю, коммичу — и оставляю твою историю незапятнанной.'
        ]
      },
      surfer: {
        headlines: [
          'Эй, чувак, какая задача?',
          'Волны чистые, готов кодить',
          'Держусь на гребне у промпта',
          'Рад помочь, бро',
          'Прилив, курсор мигает'
        ],
        bodies: [
          'Кидай файл, баг или жёсткий стек-трейс — я вытяну. Чистые диффы, зелёные тесты, без падений.',
          'Вставь путь к репозиторию или баг, который тебя достал. Гребём внутрь, чиним, гребём обратно. Легко.',
          'Скажи, что за дело: фича, рефакторинг, хотфикс. Прогоню тесты, выпущу патч и без напряга, бро.',
          'Большой баг? Мелкая опечатка? Всё переписать? Просто укажи. Код я беру на себя; ты отдыхай с крутыми коммитами.',
          'Назови задачу — и поехали. Читаю, правлю, тестирую и оставляю коммит плавнее рассветного патруля.'
        ]
      },
      teacher: {
        headlines: [
          'Урок начинается',
          'Чему научимся сегодня?',
          'Готов провести вас по шагам',
          'Задайте мне вопрос',
          'Начнём с основ'
        ],
        bodies: [
          'Спросите о любом файле, понятии или ошибке. Объясню причины, а не только решение, и покажу пример с разбором.',
          'Вставьте код на проверку, ошибку для отладки или понятие для разбора. Проведу по шагам.',
          'Опишите проблему. Разобью её на части, объясню каждую и помогу решить следующую самостоятельно.',
          'Вместе прочитаем код, найдём первопричину и построим мысленную модель, которую можно использовать снова.',
          'Назовите тему или вставьте фрагмент. Ждите объяснений, схем словами и заданий для практики.'
        ]
      },
      technical: {
        headlines: [
          'Оболочка подключена. Ожидание ввода.',
          'Цикл агента неактивен',
          'Готов к отправке',
          'Стандартный ввод открыт',
          'Инструменты инициализированы'
        ],
        bodies: [
          'Укажите путь к репозиторию, падающий тест или стек-трейс. Инструменты: файловая система, гит, выполнение, поиск, патч, HTTP.',
          'Отправьте запрос, чтобы вызвать инструменты. Поддерживает правки в нескольких файлах, запуски тестов, гит-операции и веб-запросы.',
          'Введите задачу. Я спланирую, вызову инструменты и проверю результат. Логи идут потоком на месте; диффы возвращаются до применения.',
          'Принимает естественный язык или структурированные команды. Типичный поток: чтение -> план -> патч -> тест -> отчёт.',
          'Файловая система, терминал, гит, браузер, поиск. Опишите изменение; я верну диффы и вывод тестов.'
        ]
      },
      uwu: {
        headlines: [
          'уву готов помогать!',
          'OpenAmer-сан слушает',
          '*тихие звуки клавиатуры*',
          'давай чинить всё вместе!',
          'жду вашу команду!'
        ],
        bodies: [
          'вставьте багованный файл или цель~ я прочитаю, пропатчу и протестирую, всё с крошечными отпечатками лапок на диффе ово',
          'Скажи задачу, даже самую маленькую~ обещаю чистые коммиты и бережные рефакторинги, ню~',
          'Кидай сюда сообщение об ошибке! Найду виновника, исправлю и оставлю за собой довольный набор тестов ово',
          'Дай путь к репозиторию или баг — и я займусь этим уву. Рычу на плохой код, добр к тебе~',
          'Могу запускать тесты, править файлы и открывать пул-реквесты с просьбой посмотреть. Только скажи слово, друг уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Что двигаем сегодня?',
        'Что у тебя на уме?',
        'На что OpenAmer должен посмотреть?',
        'С чего начнём?',
        'Что требует внимания?'
      ],
      bodies: [
        'Пришли баг, ветку, план или черновую идею. Посмотрю репозиторий и превращу это в следующий конкретный шаг.',
        'Принеси код, вопрос или застрявший участок. Прежде чем менять, оценю обстановку.',
        'Пришли задачу, проблемный путь или недодуманный план. Помогу превратить это в действие.',
        'Принесите проблему, цель или файл. Сначала проверю и предложу конкретный следующий шаг.',
        'Отправьте имеющийся контекст. Помогу собрать его в план или исправление.'
      ]
    },
    personaMode: {
      headlines: [
        'Режим ${label} включён. Над чем поработаем?',
        'Что нужно увидеть ${label} OpenAmer?',
        'Режим ${label} готов.',
        'Что поручить ${label} OpenAmer?',
        'С чего начнём?'
      ],
      bodies: [
        'Отправьте задачу, файл или черновую идею. Использую настроенный голос и буду опираться на этот репозиторий.',
        'Принесите контекст или проблемный участок. Подстроюсь под настроенную личность.',
        'Отправьте проблему, файл или идею. Буду следовать настроенной личности.',
        'Оставьте задачу здесь. Буду работать в рамках репозитория.',
        'Дайте контекст, и я отвечу в режиме ${label}.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Вид',
    agent: 'Агент',
    help: 'Справка',
    newSession: 'Новая сессия',
    settings: 'Настройки',
    sidebar: 'Боковая панель',
    fileBrowser: 'Проводник',
    layoutEditor: 'Редактор макета',
    skills: 'Навыки',
    cron: 'Запланированные задачи',
    profiles: 'Профили',
    agents: 'Агенты',
    artifacts: 'Артефакты',
    keybinds: 'Сочетания клавиш',
    about: 'О программе OpenAmer',
    search: 'Поиск',
    language: 'Язык',
    theme: 'Тема',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    themeSystem: 'Системная'
  }
})
