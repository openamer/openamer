import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// cu — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const cu = defineLocale({
  common: {
    error: 'Ошибка',
    expand: 'Развернуть',
    failed: 'Не удалось',
    formatJson: 'Формат JSON',
    free: 'Бесплатно',
    loading: 'Загрузка…',
    notSet: 'Не задано',
    refresh: 'Обновить',
    remove: 'Удалить',
    replace: 'Заменить',
    retry: 'Повторить',
    run: 'Запустить',
    send: 'Отправить',
    set: 'Задать',
    skip: 'Пропустить',
    update: 'Обновить',
    on: 'Вкл.',
    off: 'Выкл.',
    apply: 'Применити',
    back: 'Назад',
    save: 'Сохранити',
    saving: 'Сохранение…',
    cancel: 'Отменити',
    change: 'Изменити',
    choose: 'Выбрати',
    clear: 'Очистити',
    close: 'Закрыти',
    collapse: 'Свернути',
    confirm: 'Подтвердити',
    connect: 'Соединити',
    connecting: 'Соединение',
    continue: 'Продолжити',
    copied: 'Скопировано',
    copy: 'Копировать',
    copyFailed: 'Копирование не удалось',
    delete: 'Удалить',
    docs: 'Документы',
    done: 'Готово',
    tryHint: term => `Испытай «${term}»`
  },
  fileMenu: {
    revealFinder: 'Показать в Finder',
    revealExplorer: 'Показать в File Explorer',
    revealFileManager: 'Открыть содержащую папку',
    revealInSidebar: 'Показать в дереве файлов',
    copyPath: 'Копировать путь',
    copyRelativePath: 'Копировать относительный путь',
    rename: 'Переименовать…',
    delete: 'Удалить',
    renameTitle: 'Переименовать',
    renameLabel: 'Новое имя',
    deleteBody: 'Будет перемещено в корзину — вы можете восстановить его оттуда.',
    pathCopied: 'Путь скопирован',
    deleteTitle: name => `Изъяти ${name}?`
  },
  boot: {
    ready: 'Настольная программа OpenAmer готова',
    steps: {
      connectingGateway: 'Подключение к шлюзу рабочего стола',
      loadingSettings: 'Загрузка настроек OpenAmer',
      loadingSessions: 'Загрузка недавних сеансов',
      startingDesktopConnection: 'Начало подключения к рабочему столу',
      startingOpenAmerDesktop: 'Запуск настольной программы OpenAmer…'
    },
    errors: {
      backgroundExited: 'Фоновый процесс OpenAmer завершился.',
      backgroundExitedDuringStartup: 'Фоновый процесс OpenAmer завершился при запуске.',
      backendStopped: 'Сервер остановлен',
      desktopBootFailed: 'Не удалось загрузить рабочий стол',
      gatewayConnectionLost: 'Свѣза со шлюзомъ потеряна',
      gatewaySignInRequired: 'Требува се входъ въ шлюза',
      ipcBridgeUnavailable: 'Настолен мостъ IPC е недостъпенъ.'
    },
    failure: {
      signInIncompleteTitle: 'Входъ не завершёнъ',
      signInIncompleteMessage: 'Окно входа закрылось прежде, нежели входъ былъ завершёнъ.',
      signInFailed: 'Не удалось войти',
      signInToRemoteGateway: 'Войти въ удалённый шлюзъ',
      identityProvider: 'вашъ источникъ личности',
      title: 'OpenAmer не може да се пусне',
      description:
        'Фоновиятъ шлюзъ не се пусне. Опитайте една отъ възстановителнитѣ стъпки по-долу. Нищо тукъ не изтрива чатовете или настройките ви.',
      remoteTitle: 'Требува се входъ въ отдалечения шлюзъ',
      remoteDescription:
        'Сесията ви съ отдалечения шлюзъ изтече. Влезте пакъ, за да се свържете. Нищо тукъ не изтрива чатовете или настройките ви.',
      retry: 'Опитайте пакъ',
      repairInstall: 'Поправете инсталацията',
      useLocalGateway: 'Използвайте локаленъ шлюзъ',
      gatewaySettings: 'Настройки на шлюза',
      back: 'Назадъ',
      openLogs: 'Отворете журналитѣ',
      repairHint: 'Поправянето пуска инсталатора повторно и може да отнеме няколко минути на нова машина.',
      signOutAndSignIn: 'Изходъ и входъ',
      remoteFailureHint: 'Провѣрете адреса и входа за шлюза въ настройкитѣ му или се превключете към локалния шлюзъ.',
      hideRecentLogs: 'Скриване на новитѣ журнали',
      showRecentLogs: 'Показване на новитѣ журнали',
      signedInTitle: 'Входътъ е извършенъ',
      signedInMessage: 'Съвръзване съ отдалечения шлюзъ…',
      remoteSignInHint: signInLabel =>
        `Выходит из сохраненнаго сеанса удаленнаго браузера, занем же открывает ${signInLabel}. Используй местный шлюз, дабы переключитися на встроенный бэкенд.`,
      signInWithProvider: provider => `Войти чрез ${provider}`
    },
    desktopBootFailedWithMessage: message => `Запуск на рабочем столе не удался: ${message}`
  },
  notifications: {
    region: 'Увѣдомленія',
    hide: 'Скрыть',
    show: 'Показать',
    clearAll: 'Очистить всё',
    dismiss: 'Отклонить увѣдомленіе',
    details: 'Подробности',
    copyDetail: 'Копировать подробности',
    copyDetailFailed: 'Не удалось скопировать подробности увѣдомленія',
    backendOutOfDateTitle: 'Серверная часть устарела',
    backendOutOfDateMessage:
      'Ваша серверная часть OpenAmer старше этой настольной сборки и может работать неправильно. Обновите её, чтобы согласовать ихъ.',
    installMethodUnsupportedTitle: 'Недопустимый способъ установки',
    updateOpenAmer: 'Обновить OpenAmer',
    updateReadyTitle: 'Обновленіе готово',
    seeWhatsNew: 'Что новаго',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT требует ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs отвергъ ключъ API (401).',
      gatewayAuthFailed: 'Аутентификация шлюза не удалась — проверьте API_SERVER_KEY.',
      methodNotAllowed:
        'Настольный сервер отвергъ этот запросъ (405 Method Not Allowed). Попробуйте перезапустить OpenAmer Desktop.',
      microphonePermission: 'Доступъ къ микрофону былъ запрещенъ.',
      openaiRejectedApiKey: 'OpenAI отвергъ ключъ API.',
      openaiTtsNeedsKey: 'OpenAI TTS требуетъ VOICE_TOOLS_OPENAI_KEY или OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI отвергъ ключъ API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Настройте распознавание речи для голосового режима.',
      couldNotStartSession: 'Не удалось начать голосовой сеансъ',
      microphoneAccessDenied: 'Доступъ къ микрофону запрещенъ.',
      microphoneConstraintsUnsupported: 'Ограничения микрофона не поддерживаются этим устройствомъ.',
      microphoneFailed: 'Микрофонъ не работаетъ',
      microphoneInUse: 'Микрофонъ уже используется другимъ приложеніемъ.',
      microphonePermissionDenied: 'Доступъ къ микрофону былъ запрещенъ.',
      microphoneStartFailed: 'Не удалось начать запись съ микрофона.',
      microphoneUnsupported: 'Эта среда не поддерживаетъ запись съ микрофона.',
      noMicrophone: 'Микрофонъ не найденъ.',
      noSpeechDetected: 'Речь не обнаружена',
      playbackFailed: 'Воспроизведеніе голоса не удалось',
      recordingFailed: 'Запись голоса не удалась',
      transcriptionFailed: 'Распознавание голоса не удалось',
      transcriptionUnavailable: 'Преписъ гласа нѣсть у наличіи',
      tryRecordingAgain: 'Попытайтесѧ записати паки',
      unavailable: 'Гласъ недоступенъ'
    },
    native: {
      approvalTitle: 'Требуется одобрение',
      approveAction: 'Одобрити',
      rejectAction: 'Отклонити',
      inputTitle: 'Требуется вводъ',
      inputBody: 'OpenAmer ожидаетъ вашегоъ отвѣта.',
      turnDoneTitle: 'OpenAmer окончилъ работу',
      turnDoneBody: 'Отвѣтъ готовъ.',
      turnErrorTitle: 'Ходъ не удасѧ',
      backgroundDoneTitle: 'Фоновая задача окончена',
      backgroundFailedTitle: 'Фоновая задача не удасѧ',
      creditsTitle: 'Кредиты'
    },
    more: count => `${count} ещё ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} новое изменение${count === 1 ? '' : 's'} доступно.`
  },
  titlebar: {
    showSidebar: 'Покажи боковую панель',
    search: 'Поиск',
    searchTitle: 'Ищи сеансы, виды и действия',
    swapSidebarSides: 'Поменяй местами стороны боковых панелей',
    swapSidebarSidesTitle: 'Поменяй местами сеансы и обозреватель файлов',
    hideRightSidebar: 'Скрой правую боковую панель',
    showRightSidebar: 'Покажи правую боковую панель',
    muteHaptics: 'Заглуши вибрацию',
    unmuteHaptics: 'Включи вибрацию',
    openSettings: 'Открой настройки',
    openStarmap: 'Открой граф памяти',
    openKeybinds: 'Горячие клавиши',
    layoutEditor: 'Редактор макета',
    hideSidebar: 'Скрыть боковую панель',
    layoutEditorTitle: 'Редакторъ раскладки — ⌘-кликъ сбрасываетъ раскладку',
    minimize: 'Свернуть',
    maximize: 'Развернуть',
    closeWindow: 'Закрыть'
  },
  keybinds: {
    title: 'Горячие клавиши',
    search: 'Поиск горячих клавиш…',
    rebind: 'Переназначить',
    reset: 'Сбросить к умолчанию',
    resetAll: 'Сбросить все',
    pressKey: 'Нажми клавишу…',
    set: 'Установити',
    categories: {
      composer: 'Составитель',
      profiles: 'Профили',
      session: 'Сесїа',
      navigation: 'Навигацїа',
      view: 'Видъ'
    },
    actions: {
      'keybinds.openPanel': 'Открыти клавиатурныя сокращенія',
      'nav.commandPalette': 'Открыти палитру командъ',
      'nav.commandCenter': 'Открыти центръ командъ',
      'nav.settings': 'Открыти настройки',
      'nav.profiles': 'Открыти профили',
      'nav.skills': 'Открыти навыки',
      'nav.messaging': 'Открыти сообщенія',
      'nav.artifacts': 'Открыти артефакты',
      'nav.cron': 'Открыти запланированныя задачи',
      'nav.agents': 'Открыти агенты',
      'session.new': 'Новая сесїа',
      'session.newTab': 'Новая вкладка сесїи',
      'session.newWindow': 'Новое окно',
      'session.next': 'Слѣдующая сесїа',
      'session.prev': 'Предыдущаѧ сессиѧ',
      'session.slot.1': 'Переключити на недавнюю сессию 1',
      'session.slot.2': 'Переключити на недавнюю сессию 2',
      'session.slot.3': 'Переключити на недавнюю сессию 3',
      'session.slot.4': 'Переключити на недавнюю сессию 4',
      'session.slot.5': 'Переключити на недавнюю сессию 5',
      'session.slot.6': 'Переключити на недавнюю сессию 6',
      'session.slot.7': 'Переключити на недавнюю сессию 7',
      'session.slot.8': 'Переключити на недавнюю сессию 8',
      'session.slot.9': 'Переключити на недавнюю сессию 9',
      'session.focusSearch': 'Искати сессии',
      'session.togglePin': 'Закрепити / открепити текущую сессию',
      'workspace.newWorktree': 'Новоє рабочеє дерево',
      'composer.focus': 'Фокусировати на вводѣ',
      'composer.modelPicker': 'Открыти выбор модели',
      'composer.voice': 'Начать / остановить голосовой разговор',
      'view.toggleSidebar': 'Переключити панель сессий',
      'view.toggleRightSidebar': 'Переключити обозрѣватель файлов',
      'view.toggleReview': 'Переключити панель рецензїи',
      'view.showFiles': 'Показати обозрѣватель файлов',
      'view.showTerminal': 'Переключить терминал',
      'view.newTerminal': 'Новый терминал',
      'view.nextTerminal': 'Следующий терминал',
      'view.prevTerminal': 'Предыдущий терминал',
      'view.closeTerminal': 'Закрыть терминал',
      'view.terminalSelection': 'Передать выбор терминала в редактор',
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
      'profile.switch.10': 'Переключитися на профиль 10',
      'profile.switch.11': 'Переключитися на профиль 11',
      'profile.switch.12': 'Переключитися на профиль 12',
      'profile.switch.13': 'Переключитися на профиль 13',
      'profile.switch.14': 'Переключитися на профиль 14',
      'profile.switch.15': 'Переключитися на профиль 15',
      'profile.switch.16': 'Переключитися на профиль 16',
      'profile.switch.17': 'Переключитися на профиль 17',
      'profile.switch.18': 'Переключитися на профиль 18',
      'profile.next': 'Слѣдующій профиль',
      'profile.prev': 'Предыдущій профиль',
      'profile.toggleAll': 'Переключить видъ всѣхъ профилей',
      'profile.create': 'Создать профиль',
      'composer.send': 'Послать сообщеніе',
      'composer.newline': 'Вставить новую строку',
      'composer.steer': 'Направить текущій ходъ',
      'composer.queue': 'Поставить сообщеніе въ очередь',
      'composer.sendQueued': 'Послать слѣдующій ходъ изъ очереди',
      'composer.mention': 'Сослаться на файлы, папки, URL-адреса',
      'composer.slash': 'Палитра слэшъ-командъ',
      'composer.help': 'Быстрая справка',
      'composer.history': 'Перемѣна поповера / исторіи',
      'composer.cancel': 'Закрыть поповеръ · отмѣнить запускъ'
    },
    subtitle: open => `Кликните по ярлыку, дабы переназначитьъ его · ${open} вновь откроетъ сію панель.`,
    conflictWith: label => `Также связанъ съ «${label}»`
  },
  billingBlock: {
    titleOpenamer: 'Кредиты OpenAmer исчерпаны',
    fallbackMessage: 'Кредиты на вашемъ счетѣ исчерпаны. Добавьте кредиты, чтобы продолжить.',
    openBilling: 'Открыть оплату',
    addCredits: 'Добавить кредиты',
    dismiss: 'Отклонить',
    titleProvider: provider => `Кредиты исчерпаны — ${provider}`
  },
  language: {
    label: 'Языкъ',
    description: 'Изберите языкъ для настольнаго интерфейса.',
    saving: 'Сохраненіе языка…',
    saveError: 'Не удалось обновить языкъ',
    switchTo: 'Смѣнить языкъ',
    searchPlaceholder: 'Искать языки…',
    noResults: 'Языки не найдены'
  },
  settings: {
    closeSettings: 'Закрыть настройки',
    exportConfig: 'Экспортировать конфигурацію',
    importConfig: 'Импортировать конфигурацію',
    resetToDefaults: 'Сбросить къ умолчаніямъ',
    resetConfirm: 'Сбросить ли всѣ настройки къ умолчаніямъ OpenAmer?',
    exportFailed: 'Экспортъ не удался',
    resetFailed: 'Сбросъ не удался',
    nav: {
      providers: 'Поставщики',
      providerAccounts: 'Учетныя записи',
      providerApiKeys: 'Ключи API',
      providerCustomEndpoints: 'Свои конечныя точки',
      gateway: 'Врата',
      apiKeys: 'Орудия и ключи',
      keybinds: 'Сокращения клавишъ',
      keysTools: 'Орудия',
      keysSettings: 'Настройки',
      archivedChats: 'Архивныя беседы',
      about: 'О',
      billing: 'Платежи',
      notifications: 'Извещения',
      plugins: 'Плагины',
      mcp: 'MCP',
      groups: {
        chat: 'Бесѣда и отвѣты',
        connect: 'Доступъ и ключи',
        behavior: 'Поведеніе',
        surface: 'Обличіе',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Показъ',
        language: 'Языкъ',
        pet: 'Спутникъ',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Главная модель',
        fallback: 'Запасныя модели',
        auxiliary: 'Вспомогательныя модели',
        subagents: 'Подъагенты',
        moa: 'Смѣшеніе агентовъ'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Доступъ кредита приостановленъ или восстановленъ.',
          label: 'Сигнали за кредит'
        },
        approval: {
          label: 'Нужно е одобрение',
          description: 'Една команда чака да бъде одобрена или отхвърлена.'
        },
        input: {
          label: 'Нужен е вход',
          description: 'OpenAmer зададе въпрос или нужда парола или тайна.'
        },
        turnDone: {
          label: 'Отговорът е готов',
          description: 'Един ход завърши, докато OpenAmer беше във фонов режим.'
        },
        turnError: {
          label: 'Провал на хода',
          description: 'Един ход завърши с грешка.'
        },
        backgroundDone: {
          label: 'Фонова задача завърши',
          description: 'Фоновата команда в терминала завърши.'
        }
      },
      test: 'Отправить тестовое уведомленіе',
      testTitle: 'OpenAmer',
      testBody: 'Уведомленія работаютъ.',
      testSent:
        'Тестъ отправленъ. Если ничего не появится, проверьте права уведомленій ОС и режимы Focus/Не беспокоить.',
      testUnsupported: 'Эта система не поддерживаетъ встроенныя уведомленія.',
      completionSoundTitle: 'Звукъ завершенія',
      completionSoundDesc: 'Звучитъ при окончаніи очереди агента. Выберите заготовку и прослушайте её здесь.',
      completionSoundPreview: 'Прослушать',
      title: 'Известия',
      intro:
        'Естествени настолни известия, отделени от вътрешните съобщения. Те са местни на устройството — всяк компютър пази своите настройки.',
      enableAll: 'Включи известията',
      enableAllDesc: 'Главен превключател. Изключи го, за да заглушиш всички известия по-долу.',
      focusedHint: 'Сигналите за завършване се задействат само докато OpenAmer е във фонов режим.'
    },
    sections: {
      model: 'Модель',
      chat: 'Чатъ',
      appearance: 'Внѣшній видъ',
      workspace: 'Рабочая область',
      safety: 'Безопасность',
      memory: 'Память и контекстъ',
      voice: 'Голосъ',
      advanced: 'Дополнительно'
    },
    searchPlaceholder: {
      about: 'О настольномъ OpenAmer',
      config: 'Искать настройки...',
      gateway: 'Соединеніе съ шлюзомъ...',
      keys: 'Искати ключи API...',
      mcp: 'Искати серверы MCP...',
      sessions: 'Искати архивныя сессии...'
    },
    plugins: {
      empty: 'Никакви настолни плагини още не са инсталирани.',
      kinds: {
        bundled: 'съединени',
        disk: 'на диск',
        runtime: 'време на изпълнение'
      },
      title: 'Плагины стола',
      blurb:
        'Расширения UI, загружаемыя в сие приложение — встроенныя в сборку или положенныя в папку desktop-plugins (включая тѣ, яже пишет OpenAmer). Отключение выгружает плагин вживе и сохраняется при перезапуске.',
      openFolder: 'Открыти папку плагинов',
      rescan: 'Пересмотрити',
      reveal: 'Показати в файловом управнике',
      enable: 'Включити',
      disable: 'Отключити',
      failed: 'неудача',
      count: n => `${n} установлено`,
      manage: 'Управлять плагинами агентовъ'
    },
    config: {
      none: 'Ничто',
      noneParen: '(нищо)',
      builtinOnly: 'Только въстроенное',
      notSet: 'Не установлено',
      commaSeparated: 'значения, разделённые запятыми',
      loading: 'Загружаю конфигурацию OpenAmer...',
      emptyTitle: 'Ничего не настроить',
      emptyDesc: 'В этом разделе нет регулируемых настроек.',
      failedLoad: 'Настройки не удалось загрузить',
      autosaveFailed: 'Автосохранение не удалось',
      imported: 'Конфигурация импортирована',
      invalidJson: 'Неверный JSON конфигурации',
      keepAwakeTitle: 'Держать компьютер бодрым',
      keepAwakeDesc:
        'Остановить сон этой машины, чтобы длительные или ночные процессы продолжались. Экран может всё ещё затемняться.'
    },
    credentials: {
      pasteKey: 'Вставить ключ',
      optional: 'Опционально',
      enterValueFirst: 'Сначала введите значение.',
      couldNotSave: 'Не удалось сохранить учётные данные.',
      remove: 'Удалить',
      getKey: 'Получить ключ',
      saving: 'Съхранѥниѥ',
      pasteLabelKey: label => `Вставити ${label} ключъ`
    },
    sessions: {
      autoArchiveFailed: 'Не обновити автозапис',
      defaultDirTitle: 'По умолчанию каталог проекта',
      defaultDirDesc:
        'Новые сеансы в этой папке, если не выберете другую. Оставьте неустановленным, чтобы использовать домашний каталог.',
      change: 'Изменить',
      choose: 'Выбрать',
      clear: 'Очистить',
      notSet: 'Не установлено',
      failedLoad: 'Не удалось загрузить архивированные сеансы',
      unarchiveFailed: 'Не удалось восстановить',
      deleteFailed: 'Не удалось удалить',
      updateDirFailed: 'Не удалось обновить каталог по умолчанию',
      clearDirFailed: 'Не удалось очистить каталог по умолчанию',
      loading: 'Загрузка архивныхъ сессій…',
      archivedTitle: 'Архивныя сессіи',
      archivedIntro:
        'Архивныя чаты скрыты изъ боковой панели, но сохраняютъ всѣ свои сообщенія. Ctrl/⌘-щелчокъ по чату въ боковой панели архивируетъ его.',
      emptyArchivedTitle: 'Ничто не архивировано',
      emptyArchivedDesc: 'Архивируйте чат, дабы скрыть его здесь.',
      unarchive: 'Разархивировать',
      deletePermanently: 'Удалить навеки',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Восстановлено',
      deleteConfirm: title => `Удалить навеки «${title}»? Сие невозвратимо.`,
      autoArchiveTitle: 'Автоархивирование давних чатов',
      autoArchiveDesc:
        'Автоматически архивировать чаты, к коим долго не прикасались. Приколотые чаты никогда не архивируются, и ничто не удаляется — архивированные чаты лишь переносятся сюда.',
      autoArchiveDaysLabel: 'Архивировать после',
      autoArchiveDaysUnit: 'дней бездействия',
      defaultDirUpdated:
        'Каталог проекта по умолчанию обновлён — начните новый чат (Ctrl/⌘+N), дабы сие вступило в силу',
      defaultsTo: label => `По умолчанию ${label}.`
    },
    toolsets: {
      loadingConfig: 'Загрузка конфигурации',
      savedTitle: 'Удостоверение сохранено',
      removedTitle: 'Удостоверение удалено',
      set: 'Установить',
      notSet: 'Не установлено',
      selectedTitle: 'Поставщик выбран',
      failedLoad: 'Не удалось загрузить конфигурацию инструмента',
      noProviderOptions: 'Тъ сей инструментъ безъ поставленія провидовъ — включи го и работи съ текущимъ устроємъ.',
      noProviders: 'Ни провидовъ ныне недоступны для сей инструмента.',
      ready: 'Готовъ',
      needsSignIn: 'Треба въходъ',
      needsSetup: 'Треба настройка',
      openamerIncluded: 'Включено съ подпискою OpenAmer — войди в Порталъ OpenAmer, чтобы активировать.',
      openamerAuthNeededTitle: 'Войти в Порталъ OpenAmer',
      openamerAuthSignIn: 'Войти',
      openamerAuthDoneTitle: 'Порталъ OpenAmer соединён',
      openamerAuthDoneMessage: 'Твои подписочные серверы теперь активны.',
      openamerAuthFailed: 'Входъ в Порталъ OpenAmer не завершён',
      noApiKeyRequired: 'API ключъ не нуженъ',
      postSetupInstalledHint: 'Установлено. Повторно запусти настройку только если что-то сломано.',
      postSetupRun: 'Запусти настройку',
      postSetupRerun: 'Повторно запусти настройку',
      postSetupInstalled: 'Установлено',
      postSetupRunning: 'Устанавливаю…',
      postSetupStarting: 'Запускаю…',
      postSetupCompleteTitle: 'Настройка завершена',
      postSetupErrorTitle: 'Настройка завершена с ошибками',
      webCapabilityUnset: 'не установлено',
      webUseForSearch: 'Использовать за поиском',
      webUseForExtract: 'Использовать за извлечением',
      webUsedForSearch: 'задний конец поиска',
      webUsedForExtract: 'задний конец извлечения',
      loadingModels: 'Загружаю каталог моделей...',
      modelSectionTitle: 'Модель',
      modelInUse: 'В употреблении',
      modelDefault: 'по умолчанию',
      modelInactiveHint: 'Выберите этот бэкенд первым, чтобы изменить его модель.',
      modelSelectedTitle: 'Модель выбрана',
      terminalBackend: {
        sectionTitle: 'задний конец выполнения',
        loading: 'Проверка задних концов выполнения…',
        failedLoad: 'Не удалось загрузить терминальные бэкенды',
        ready: 'Готов',
        needsSetup: 'Требует настройки',
        unavailable: 'Недоступно',
        inUse: 'В употреблении',
        selectedTitle: 'Бэкенд выбран',
        needsSetupHint:
          'Вы можете выбрать этот бэкенд сейчас — команды будут не работать, пока настройка не завершена.',
        selectedMessage: backend => `Коман́ды те́рминала ны́не вы́полня́ются че́рез ${backend}. Применя́ется к но́вым сеа́нсам.`,
        failedSelect: backend => `Не уда́лось вы́брать ${backend}`
      },
      savedMessage: key => `${key} обновлено.`,
      removedMessage: key => `${key} удалено.`,
      failedSave: key => `Не удалось сохранить ${key}`,
      failedRemove: key => `Не удалось удалить ${key}`,
      failedReveal: key => `Не удалось открыть ${key}`,
      removeConfirm: key => `Удалить ${key} из .env?`,
      selectedMessage: provider => `${provider} ныне активно.`,
      failedSelect: provider => `Не удалось выбрать ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} сохранено, но не активируется, дондеже не войдёте в OpenAmer Portal.`,
      postSetupHint: step =>
        `Сей бэкенд требует единовременной установки (${step}). Работает на сем машине — может занять несколько минут.`,
      postSetupCompleteMessage: step => `${step} установлено.`,
      postSetupErrorMessage: step => `Проверьте журнал ${step}.`,
      postSetupFailed: step => `Не уда́лось запусти́ть ${step} устано́вку`,
      webSearchActive: backend => `По́иск: ${backend}`,
      webExtractActive: backend => `Извлече́ние: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ны́не управля́ет ве́бом ${capability}.`,
      failedSelectCapability: provider => `Не уда́лось установи́ть ${provider}`,
      modelCount: count => `${count} моде́ль${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} применя́ется к но́вым сеа́нсам.`,
      failedSelectModel: model => `Не уда́лось вы́брать ${model}`
    },
    appearance: {
      embedsTitle: 'Встроенные вставки',
      embedsDesc:
        'Богатые превью загружаются с сторонних сайтов (YouTube, X, …). Запрос показывает заполнитель до разрешения; всегда загружаются автоматически; Откл. оставляет обычные ссылки.',
      embedsAsk: 'Запросить',
      embedsAlways: 'Всегда',
      embedsOff: 'Откл.',
      product: 'Продукт',
      productDesc: 'Деятельность инструмента с краткими резюме',
      technical: 'Технический',
      technicalDesc: 'Включить исходные аргументы/результаты и детали низкого уровня',
      themeTitle: 'Тема',
      themeDesc: 'Только настольные палитры. Выбранный режим применяется поверх',
      installTitle: 'Установить из VS Code',
      installDesc:
        'Вставьте id расширения Marketplace (напр. dracula-theme.theme-dracula), чтобы преобразовать его цветовую схему в настольную палитру',
      installButton: 'Установить',
      installing: 'Устанавливается…',
      installError: 'Не удалось установить эту тему',
      removeTheme: 'Удалить тему',
      importedBadge: 'Импортировано',
      pet: {
        title: 'Питомец',
        intro:
          'Приими оживленнаго образа petdex, иже паритъ над приложенїемъ и отвѣщаетъ на дѣянїя OpenAmer — течетъ, егда орудїя дѣются, радуется о успѣсѣ, сѣтуетъ о погрѣшенїихъ.',
        restartHint:
          'Животная требуютъ скораго возобновленїя — текущее приложенїе начася прежде, нежели сїя возможность приложена бысть. Изыди и паки отверзи OpenAmer, потомъ возвратися сѣмо.',
        on: 'Включено',
        off: 'Отключено',
        scaleTitle: 'Размѣръ',
        scaleDesc: 'Измѣни размѣръ парящаго образа. Дѣйствуетъ всюду абие.',
        roamTitle: 'Странствовати',
        roamDesc: 'Да странствуетъ животное по окну самовластно, егда праздно.',
        chooseTitle: 'Избери животное',
        chooseDesc: 'Избранїе единаго уставляетъ е (аще потребно) и творитъ е дѣйственно.',
        searchPlaceholder: 'Взыщи животная…',
        unreachable: 'Не бысть мочно достигнути галереи petdex. Испытай соединенїе твое и паки отверзи страницу сїю.',
        installedTag: 'уставлено',
        generatedTag: 'Сътворено',
        deleteBody: 'Сїе въ вѣкъ погубляетъ животное — не можетъ паки уставлено быти.',
        deleteConfirm: 'Погуби',
        renameTitle: 'Преименуй животное',
        renamePlaceholder: 'Наречи имя животному',
        renameSave: 'Сохрани',
        noneAvailable: 'Нѣсть животныхъ, яже мочно нынѣ включити.',
        turnOnFailed: 'Не бысть мочно включити животное.',
        turnOffFailed: 'Не бысть мочно отключити животное.',
        noMatch: query => `Не найдено питомцевъ, соотвѣтствующихъ "${query}".`,
        countCapped: (cap, total) => `Показано ${cap} изъ ${total} — введите, дабы сузить выборъ.`,
        count: n => `${n} питомца ${n === 1 ? '' : 's'}.`,
        uninstall: name => `Деинсталлировать ${name}`,
        delete: name => `Удалить ${name}`,
        deleteTitle: name => `Изгласити ${name}?`,
        rename: name => `Преименовати ${name}`,
        exportPet: name => `Экспортировати ${name}`,
        adoptFailed: slug => `Не возможно прияти ${slug}`,
        uninstallFailed: slug => `Не возможно сняти ${slug}`,
        renameFailed: slug => `Не возможно преименовати ${slug}`,
        exportFailed: slug => `Не возможно експортировати ${slug}`
      },
      title: 'Вид',
      intro:
        'Сии суть предпочтения вида токмо для стола. Режим управляет светлостию; тема управляет палитрою акцента и убранством поверхности беседы.',
      colorMode: 'Режим цвета',
      colorModeDesc: 'Избери постоянный режим или дай OpenAmer последовати настройке системы.',
      toolViewTitle: 'Показ вызова орудий',
      toolViewDesc: 'Продукт скрывает сырые данные орудий; Технический показывает полный вход/выход.',
      uiScaleTitle: 'Масштаб UI',
      translucencyTitle: 'Просвечиваемость окна',
      translucencyDesc: 'Зри свой стол сквозь все окно. Токмо macOS и Windows.',
      backdropTitle: 'Фон беседы',
      backdropDesc: 'Бледный образ статуи за беседою.',
      installPlaceholder: 'Издатель.Продължениѥ',
      uiScaleDesc: (percent: number) =>
        `Масштабируетъ текстъ и управленіе по всему приложенію. Также дѣйствуетъ Cmd/Ctrl вмѣстѣ съ +, - и 0. Нынѣ: ${percent}%.`,
      embedsReset: (count: number) => `Сбросъ ${count} дозволенъ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Сохранено дляъ профиля ${profile} — каждыйъ профиль имѣетъ свою тему.`,
      installed: name => `Установлено «${name}».`,
      themeDescriptions: {
        cyberpunk: 'Неоново зелено по чрънѣ — матричьнъ терминалъ',
        ember: 'Тепла багрѧница и мѣдь — дыханиѥ кузни',
        midnight: 'Глѫбокъ синѥвиолетовъ съ хладными украшеньми',
        mono: 'Чиста сѣростъ — просто и събрано',
        openamer: 'Стекльны нейтралы съ синими украшеньми OpenAmer',
        'openamer-2026': 'Нейтральныи серыи, почти черныи действия, капсульныи составитель — стандарт 2026 года',
        slate: 'Прохладныи сине-серыи — сосредоточенная тема разработчика',
        'openamer-2027': 'Слоисто хартиѥно платно, обсидианьска тъмнина, единъ синъ сигналъ — образьць 2027'
      },
      themeSearchPlaceholder: 'Ищите свои темы или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    modeOptions: {
      light: {
        label: 'Светло',
        description: 'Светлыя поверхности стола'
      },
      dark: {
        label: 'Темно',
        description: 'Рабочее место без блиска'
      },
      system: {
        label: 'Система',
        description: 'Последовати виду ОС'
      }
    },
    about: {
      heading: 'OpenAmer Настольный',
      versionUnavailable: 'Версїя недоступна',
      updates: 'Обновленїя',
      checkNow: 'Испытай нынѣ',
      checking: 'Испытую…',
      seeWhatsNew: 'Виждь новая',
      updateNow: 'Обнови нынѣ',
      releaseNotes: 'Записки изданїя',
      onLatest: 'Ты еси на новѣйшей версїи.',
      installing: 'Обновленїе нынѣ уставляется.',
      cantUpdate: 'Сїе зданїе не можетъ само обновитися изъ приложенїя.',
      cantReach: 'Не бысть мочно достигнути сервера обновленїй.',
      tapCheck: 'Прикоснися «Испытай нынѣ», да взыщеши обновленїя.',
      justNowSuffix: '· нынѣ',
      automaticUpdates: 'Самодѣйственныя обновленїя',
      automaticUpdatesDesc:
        'OpenAmer испытуетъ обновленїя самодѣйственно въ тайнѣ и извѣщаетъ тя, егда едино будетъ готово.',
      never: 'никогда',
      justNow: 'нынѣ',
      version: value => `Версія ${value}`,
      updateReady: count => `Новѣ обновленіе готово (${count} измѣненіе${count === 1 ? '' : 's'} включено).`,
      lastChecked: age => `Послѣдняя провѣрка ${age}`,
      branchCommit: (branch, commit) => `${branch} Вѣтвь · ${commit} Коммитъ`,
      minAgo: count => `${count} мин. назадъ`,
      hoursAgo: count => `${count} часовъ назадъ`,
      daysAgo: count => `${count} дней назадъ`
    },
    gateway: {
      sshErrHostKey:
        'Ключь хоста ИЗМѢНЕНЪ ѥсть ѿнелиже послѣдьнее соединилъ сѧ еси. Искꙋси, аще се ожидаѥмо ѥсть, тогда твори ssh-keygen -R <host> и паки соедини сѧ.',
      sshErrNotInstalled:
        'OpenAmer не ѥсть поставленъ на дальнѣмь хостѣ. Постави и тамо (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) или положи пѫть OpenAmer.',
      sshErrPlatform:
        'Неподдержима дальнаѧ платформа. OpenAmer Desktop SSH образъ приѥмлѥть Linux, macOS и Windows дальныѧ хостꙑ.',
      sshErrTimeout: 'Съединениѥ SSH истече. Хостъ можетъ быти недостижимъ или спѧщь.',
      sshErrUpdateRequired: 'Обнови OpenAmer на дальнѣмь хостѣ преже съединениꙗ съ Desktop SSH.',
      sshErrUnknown: 'Съединениѥ SSH не събꙑсть сѧ.',
      cloudLoadingAgents: 'Загружаѭ твоѧ агенты…',
      cloudNoAgents: {
        before: 'Не обрѣтени агенты въ семъ счетѣ. Сътвори единъ въ',
        linkText: 'Порталъ OpenAmer',
        after: ', потомъ обнови.'
      },
      cloudRefresh: 'Обнови',
      cloudConnect: 'Съедини',
      cloudConnecting: 'Съединяѭ…',
      cloudDiscoverFailed: 'Не могѫ загрузити твоѧ агенты OpenAmer Cloud',
      cloudConnectFailed: 'Не могѫ съединити съ тѣмъ агентомъ',
      cloudSignInFailed: 'Входъ въ OpenAmer Cloud не успѣ',
      cloudSignedOutTitle: 'Изыдохъ изъ OpenAmer Cloud',
      cloudSignedOutMessage: 'Очистихъ сессію OpenAmer Cloud.',
      cloudConnectedTitle: 'Съединенъ',
      cloudConnectedPill: 'Съединенъ',
      cloudAgentProvisioning: 'Уготовляѭ…',
      remoteUrlTitle: 'URL удаленнаго',
      remoteUrlDesc: 'Основный URL для удаленнаго сервера панели. Приставки путей поддержаны, напримѣръ /openamer.',
      probing: 'Провѣряѭ, како сей шлюзъ удостовѣряетъ…',
      probeError: 'Не могѫ достигнути сего шлюза еще. Провѣри URL — способъ удостовѣренія явится, егда отвѣтитъ.',
      signedIn: 'Вшелъ еси',
      signIn: 'Вниди',
      signOut: 'Изыди',
      authTitle: 'Удостовѣреніе',
      authSignedInPassword: 'Сей шлюзъ употребляетъ имя и пароль. Ты вшелъ еси; сессіа обновляется сама собою.',
      authSignedInOauth: 'Сей шлюзъ употребляетъ OAuth. Ты вшелъ еси; сессіа обновляется сама собою.',
      authNeedsPassword: 'Сей шлюзъ употребляетъ имя и пароль. Вниди, да уполномочиши сіе настольное приложеніе.',
      tokenTitle: 'Токенъ сессіи',
      tokenDesc:
        'Токенъ сессіи панели, употребляемый для доступа къ REST и WebSocket. Остави пусто, да сохраниши сохраненный токенъ.',
      savedToken: 'сохраненъ',
      pasteSessionToken: 'Вложи токенъ сессіи',
      testRemote: 'Испытай удаленное',
      saveForRestart: 'Сохрани къ слѣдующему возобновленію',
      saveAndReconnect: 'Сохрани и съедини паки',
      diagnostics: 'Діагностика',
      diagnosticsDesc: 'Покажи desktop.log въ твоемъ управникѣ файловъ — полезно, егда шлюзъ не можетъ начати.',
      openLogs: 'Отверзи дневники',
      incompleteTitle: 'Удаленный шлюзъ несовершенъ',
      incompleteSignIn: 'Введи удаленный URL и вниди, прежде прехода на удаленное.',
      incompleteToken: 'Введи удаленный URL и токенъ сессіи, прежде прехода на удаленное.',
      incompleteSignInTest: 'Введи удаленный URL и вниди, прежде испытанія.',
      loading: 'Приѥмлѭтъ сѧ настроѥниꙗ вратъ...',
      unavailableTitle: 'Настроѥниꙗ вратъ недобꙑтъчьна',
      unavailableDesc: 'Мостъ IPC настольнаѥго не ѩвлꙗѥтъ настроѥний вратъ.',
      title: 'Съвѧзь вратъ',
      envOverride: 'Прѣмѣна окрѫжениꙗ',
      intro:
        'OpenAmer настольнъ по ѹставѹ начинаѥтъ своѧ врата мѣстна. Аще хощеши, да приложениѥ се ѡправлꙗѥтъ ѹже текѫщꙑимъ OpenAmer задн҄имъ на инѣй машинѣ или за вѣрьномъ посрѣдникѣ, тъгда приими врата дал҄ьнꙗ. Избери образъ нижє, да даси ѥму свои дал҄ьнъ господарь.',
      appliesTo: 'Прилагаѥтъ сѧ къ',
      allProfiles: 'Вьсѧ образꙑ',
      defaultConnection: 'Ѹставьна съвѧзь вьсѣкому образѹ, ѥже не имать своего прѣодолѣниꙗ.',
      envOverrideTitle: 'Окрѫжьнꙑѧ прѣмѣнꙑѧ ѡбладаѭтъ симъ настольнꙑимъ събраниѥмъ.',
      envOverrideDesc:
        'Ѿстави OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN не поставлѥна, да приложиши съхранѥное настроѥниѥ нижє.',
      modeTitle: 'Образъ съвѧзи',
      localTitle: 'Мѣстнаѧ врата',
      localDesc: 'Начьни частнъ OpenAmer задн҄и на localhost. Се ѥсть ѹставьно и дѣлаѥтъ безъ мрѣжѧ.',
      inheritTitle: 'Прими ѹставьнѫѧ врата',
      inheritDesc: 'Ѿими прѣодолѣниѥ сего образа и прими ѹставьнѫѧ съвѧзь.',
      remoteTitle: 'Дал҄ьнꙗѧ врата',
      remoteDesc: 'Съвѧжи сиѭ настольнѫѭ ѡболочкѫ съ дал҄ьн҄имъ OpenAmer задн҄имъ.',
      remoteAuthHint:
        'Гостимыѧ врата приѥмлѭтъ OAuth или имѧ и слово таиньно; самовластьныѧ же могѫтъ приѧти знамениѥ събраниꙗ.',
      cloudDesc: 'Въниди ѥдиною въ OpenAmer Cloud и избери ѿ посъланникъ въ твоѥмъ счѫтѣ — нѣсть нѫждꙑ вълагати URL.',
      cloudSignIn: 'Въниди въ OpenAmer Cloud',
      cloudSignedIn: 'Вънидєнъ въ OpenAmer Cloud',
      cloudNeedsSignIn: 'Въниди въ OpenAmer Cloud, да обрѧщеши посъланникꙑ въ твоѥмъ счѫтѣ.',
      cloudSignedInDesc: 'Вънидєнъ ѥси. Избери посъланника нижє; събраниѥ само сѧ обновлꙗѥтъ.',
      cloudAgentsTitle: 'Твои посъланници',
      cloudOrgPickerTitle: 'Избери ѹстроѥниѥ',
      cloudOrgSelect: 'Избери',
      cloudOrgChange: 'Прѣмѣни ѹстроѥниѥ',
      incompleteTokenTest: 'Въведи URL далечьнъ и знаменїе сессїи прѣждє искушенїа.',
      enterUrlFirst: 'Въведи прѣждє URL далечьнъ.',
      restartingTitle: 'Съвѫзъ вратъ обновлѧетсѧ',
      savedTitle: 'Настроєніа вратъ съхранєна',
      restartingMessage: 'OpenAmer Desktop пакы съвѧжетсѧ съхранєными настроєніи — оболочка пребываетъ отвръста.',
      savedMessage: 'Съхранєно до слѣдѹющаго възставленїа.',
      reachableTitle: 'Врата далечьна достижима',
      signedOutTitle: 'Отписанъ',
      signedOutMessage: 'Сессїа вратъ далечьныхъ очищєна.',
      failedLoad: 'Настроєніа вратъ не прочтєна',
      signInFailed: 'Входъ не успѣ',
      signOutFailed: 'Отписанїе не успѣ',
      testFailed: 'Искушенїе вратъ далечьныхъ не успѣ.',
      applyFailed: 'Не приложєна настроєніа вратъ',
      saveFailed: 'Настроєніа вратъ не съхранєна',
      sshTitle: 'Съвѧжи чрєзъ SSH',
      sshDesc:
        'OpenAmer запускаєтсѧ на далечьнѣмъ чрєзъ SSH и тунєлюєтсѧ къ сємѹ приложєнію — нѣсть чєго начинати или ѡбнажати. Трѣбуєтъ дѣйствѹющаго достѫпа SSH по ключѹ къ хостѹ.',
      sshTrustHint: 'Прьвый предъставлєнный ключъ хоста довѣрєнъ и ѹтверждєнъ; послѣждьнїа измѣнєнїа отказѫтъ.',
      sshHostTitle: 'Хостъ',
      sshHostDesc: 'user@host, или имѧ хоста изъ ~/.ssh/config.',
      sshHostPick: 'Избери хостъ…',
      sshHostPickTitle: 'Хостъ',
      sshHostPickDesc: 'Имѧ хоста изъ ~/.ssh/config, или Своє, да въпишєши.',
      sshHostCustom: 'Своє (въведи рѫкоѭ)…',
      sshUserTitle: 'Пользователь',
      sshUserDesc: 'Пусто = ~/.ssh/config или твой нынѣшнїй пользователь.',
      sshUserPlaceholder: 'изъ ~/.ssh/config',
      sshPortTitle: 'Портъ',
      sshPortDesc: 'Пусто = 22 или портъ изъ ~/.ssh/config.',
      sshKeyTitle: 'Файлъ тождества',
      sshKeyDesc: 'Пѫть къ тайномѹ ключѹ. Пусто = ssh-agent или ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Пѫть OpenAmer (ащє хощеши)',
      sshOpenAmerPathDesc: 'Плънъ пѫть къ далечьномѹ двоичномѹ openamer. Пусто = самоѡбрѣтєнїе.',
      sshOpenAmerPathPlaceholder: 'Самоѡбрѣтєнїе',
      sshTestConnection: 'Искѹси SSH',
      sshConnect: 'Съвѧжи',
      sshButtonsHint: 'Съхранєнїе приложитсѧ въ слѣдѹющємъ начинанїи. Съвѧжи — пакы съвѧжєтсѧ нынѣ.',
      sshIncompleteHost: 'Въведи хостъ SSH прѣждє съвѧзованїа.',
      sshErrUnreachable: 'Не възможе достигнѫти того хоста чрєзъ SSH. Испытай хостъ, портъ и твоѭ сѣть.',
      sshErrAuth:
        'Удостовѣрєнїе SSH не успѣ. Въложи ключъ твой въ ssh-agent (ssh-add) или постави IdentityFile въ ~/.ssh/config — OpenAmer дѣйствѹєтъ ssh безъ въпрошєнїа.',
      profileConnection: profile =>
        `Соединеніе употребляется токмо, когда «${profile}» есть активный профиль. Изберите «Употребляти шлюзъ по умолчанію», дабы убрати его переопредѣленіе.`,
      cloudTitle: 'OpenAmer Облакъ',
      cloudSignInTitle: 'OpenAmer Облакъ',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `Соединено съ ${name}.`,
      cloudStatusLabel: status => `Статусъ: ${status}`,
      signInWith: provider => `Войти посредствомъ ${provider}`,
      authNeedsOauth: provider =>
        `Сей шлюзъ употребляетъ OAuth. Войдите посредствомъ ${provider}, дабы авторизовати сію настольную программу.`,
      existingToken: value => `Существующій токенъ ${value}`,
      connectedTo: (baseUrl, version) => `Соединено съ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Доступно: ${host} (${platform}) — OpenAmer обретен`
    },
    keys: {
      loading: 'Загрꙋжаѭ ключи API и вѣрительства...',
      failedLoad: 'Не ꙋспѣ загрꙋзити ключи API',
      empty: 'Ничто же ѥще не устроено въ семъ разрѧдѣ.'
    },
    mcp: {
      loading: 'Загрꙋжаѭ MCP серверꙑ...',
      failedLoad: 'MCP устроениѥ не загрꙋзи сѧ',
      nameRequiredTitle: 'Имѧ трѣбꙋѥт сѧ',
      nameRequiredMessage: 'Дай семꙋ MCP серверꙋ ключь устроениꙗ.',
      objectRequired: 'Устроениѥ сервера должно быти JSON объѥктъ.',
      invalidJson: 'MCP JSON неправъ',
      saveFailed: 'Съхранениѥ не събꙑсть сѧ',
      removeFailed: 'Ѿѧтиѥ не събꙑсть сѧ',
      gatewayUnavailableTitle: 'Врата недостѫпна',
      gatewayUnavailableMessage: 'Паки соедини врата преже възгрꙋжениꙗ MCP.',
      reloadedTitle: 'MCP орѫдиꙗ възгрꙋжена',
      reloadedMessage: 'Новꙑ орѫдиꙗ образꙑ прилагаѭт сѧ новꙑмъ обращениѥмъ.',
      reloadFailed: 'MCP възгрꙋжениѥ не събꙑсть сѧ',
      savedTitle: 'MCP серверъ съхраненъ',
      newServer: 'Новъ серверъ',
      reload: 'Възгрꙋзи MCP',
      reloading: 'Възгрꙋжаѭ...',
      emptyTitle: 'Нѣстъ MCP серверовъ',
      emptyDesc: 'Приложи stdio или HTTP серверъ да ꙗвиши MCP орѫдиꙗ.',
      disabled: 'Ѿключено',
      editServer: 'Исправи серверъ',
      name: 'Имѧ',
      serverJson: 'JSON сервера',
      remove: 'Ѿѧти',
      saveServer: 'Съхрани серверъ',
      test: 'Искꙋси съединениѥ',
      testing: 'Искꙋшаѭ...',
      testFailed: 'Съединениѥ не събꙑсть сѧ',
      tabServers: 'Сервери',
      tabCatalog: 'Каталогъ',
      catalogLoading: 'Загрꙋжаѭ MCP каталогъ...',
      unsavedConnect: 'не сохранено — сохраните mcp.json, чтобы соединиться.',
      noOutput: 'Пока нет вывода.',
      savedMessage: name => `${name} применяется после перезагрузки MCP.`,
      testOk: count => `Съединено — ${count} орѫдиѥ${count === 1 ? '' : 's'} достѫпьно`,
      enableServer: name => `Включити ${name}`,
      disableServer: name => `Выключити ${name}`,
      serverEnabled: name => `${name} включено — применяется к новым сессиям.`,
      serverDisabled: name => `${name} отключено — применяется к новым сессиям.`,
      toggleFailed: name => `Не удалось переключити ${name}`,
      catalogLoadFailed: 'Не удалось загрузити каталогъ MCP',
      catalogEmpty: 'Нетъ записей каталога.',
      catalogInstalled: 'Установлено',
      catalogEnabled: 'Включено',
      catalogNeedsInstall: 'Требуетъ сборки',
      catalogInstall: 'Установити',
      catalogInstalling: 'Установка...',
      catalogInstallStarted: name => `Установка ${name}... применится къ новым сеансам по завершении.`,
      catalogInstallFailed: name => `Не удалось установити ${name}`,
      catalogEnvPrompt: name => `${name} требует учётных данных`,
      catalogEnvRequired: 'Заполните требуемыя значенія передъ установкою.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} включено`,
      statusConnecting: 'Соединеніе…',
      statusNeedsAuth: 'Требуетъ аутентификаціи',
      statusError: 'Ошибка',
      statusOff: 'Отключено',
      allServers: 'Всѣ серверы',
      authenticatedTitle: 'Аутентификованъ',
      authenticatedMessage: (server, count) => `${server}: ${count} орудій`,
      waitingForBrowser: 'Ожиданіе браузера…',
      authenticate: 'Аутентификовати',
      enableTool: tool => `Включити ${tool}`,
      disableTool: tool => `Отключити ${tool}`
    },
    envActions: {
      credentialActions: 'Дѣиства вѣрительствъ',
      manageInKeys: 'Управлꙗти въ API Keys',
      docs: 'Докумєнты',
      hideValue: 'Съкрыти стойность',
      revealValue: 'Ѧвити стойность',
      replace: 'Прѣмѣнити',
      set: 'Поставити',
      clear: 'Очистити',
      actionsFor: label => `Дѣйствія для ${label}`
    },
    model: {
      loading: 'Загружается конфигурация модели...',
      appliesDesc:
        'Применяется к новым сессиям. Используйте выборщик модели в композере для быстрой смены активного чата.',
      provider: 'Поставщик',
      model: 'Модель',
      applying: 'Применяется...',
      defaultsLabel: 'По умолчанию',
      reasoning: 'Размышление',
      reasoningOff: 'Выкл.',
      defaultsFailed: 'Не удалось сохранить значения модели по умолчанию.',
      auxiliaryTitle: 'Вспомогательные модели',
      resetAllToMain: 'Сбросить все к основной',
      auxiliaryDesc:
        'Помощники выполняются на основной модели по умолчанию. Назначьте выделенную модель для любой задачи, чтобы переопределить.',
      setToMain: 'Установить как основную',
      change: 'Изменить',
      autoUseMain: 'авто · использовать основную модель',
      providerDefault: '(поставщик по умолчанию)',
      fallbackAdd: 'Добавить резервную модель',
      fallbackEmpty: 'Нет резервных моделей — используется модель по умолчанию, если она не сработает.',
      notInCatalog: 'нѣтъ въ спискѣ моделей сего поставщика — вызовы могутъ обратиться къ запасной.',
      tasks: {
        vision: {
          label: 'Зрѣніе',
          hint: 'Анализъ изображеній'
        },
        web_extract: {
          label: 'Извлеченіе изъ вѣба',
          hint: 'Суммированіе страницъ'
        },
        compression: {
          label: 'Сжатіе',
          hint: 'Уплотненіе контекста'
        },
        skills_hub: {
          label: 'Центръ навыковъ',
          hint: 'Поискъ навыковъ'
        },
        approval: {
          label: 'Одобреніе',
          hint: 'Умное автоодобреніе'
        },
        mcp: {
          label: 'MCP',
          hint: 'Маршрутизація орудій MCP'
        },
        title_generation: {
          label: 'Генерація заголовковъ',
          hint: 'Заголовки сессій'
        },
        curator: {
          label: 'Хранитель',
          hint: 'Обзоръ употребленія навыковъ'
        }
      },
      moaDesc:
        'Настройте именованныи пресеты, которыи появляются как модели у провайдера Mixture of Agents. Агрегатор есть действующая модель — он исполняет каждый шаг цикла инструментов, и большая часть стоимости запуска выставляется его провайдеру.',
      staleAux: (count, names, provider) =>
        `${count} вспомогательная задача${count === 1 ? '' : 's'} (${names}) по-прежнему исполняется на ${provider}, а не на вашей основной модели.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить справочную модель',
      aggregator: 'Агрегатор'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    providers: {
      connectAccount: 'Соединить счётъ',
      haveApiKey: 'Имѣете ли ключъ API вмѣсто того?',
      intro:
        'Войдите съ подпискою — не нужно копировать ключъ API. OpenAmer самъ выполнитъ входъ въ браузерѣ прямо здѣсь, въ приложеніи.',
      connected: 'Соединено',
      collapse: 'Свернуть',
      connectAnother: 'Соединить другого провайдера',
      otherProviders: 'Другіе провайдеры',
      disconnect: 'Отсоединить',
      disconnectInTerminal: 'Отсоединить (исполняетъ команду удаленія въ терминалѣ)',
      removeConfirm: provider => `Удалити ${provider}?`,
      removeExternalGeneric: provider => `${provider} управляется собственным CLI — удалите его там.`,
      removeKeyManaged: provider => `${provider} настраивается ключом API. Удалите его из «Ключей API».`,
      removeTerminalConfirm: (provider, command) =>
        `Разорвати соединение съ ${provider}? Сие запустит «${command}» въ терминале для очищения учетных данных.`,
      removeTerminalRunning: provider => `Запуск разрыва соединения ${provider} въ терминале…`,
      removedTitle: 'Учетная запись удалена',
      removedMessage: provider => `${provider} был удалён.`,
      failedRemove: provider => `Не удалось удалити ${provider}`,
      noProviderKeys: 'Нетъ доступныхъ ключей API провайдеровъ.',
      searchKeys: 'Искать провайдеровъ…',
      noKeysMatch: 'Никто изъ провайдеровъ не соотвѣтствуетъ поиску.',
      localEndpoint: {
        title: 'Локальная / своя конечная точка',
        description:
          'Направьте OpenAmer на любой совмѣстимый съ OpenAI конечный адресъ (Zyphra, vLLM, llama.cpp, Ollama и проч.).'
      },
      loading: 'Загрузка провайдеровъ...'
    },
    customEndpoints: {
      title: 'Свои конечныя точки',
      delete: 'Удалити конечную точку',
      emptyTitle: 'Нѣсть своихъ конечныхъ точекъ',
      emptyDesc: 'Приложи ниже совмѣстимую съ OpenAI конечную точку.',
      providerId: 'ID доставника',
      endpointUrl: 'URL конечныя точки',
      defaultModel: 'Обычная модель',
      apiKey: 'Ключь API',
      useForNewChats: 'Употребляти въ новыхъ бесѣдахъ',
      discover: 'Обрѣсти модели',
      newEndpoint: 'Новъ конецъ'
    },
    computerUse: {
      checking: 'Провѣряется состояніе Computer Use…',
      installHint: 'Установите нижесѣдующую сѫдру cua-driver, дабы управляти сею машиною.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Состояніе драйвера',
      ready: 'Computer Use готовъ. Попросите агента снять приложеніе и пощёлкать по нему.'
    },
    uninstall: {
      dangerZone: 'Опасная зона',
      confirm: 'Подтвердить удаленіе',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только Chat GUI',
      guiDesc: 'Удалить сіе настольное приложеніе. Агентъ OpenAmer, ваша конфигурація и чаты остаются.',
      guiConsequence: 'настольный Chat GUI (сіе приложеніе и его данныя)',
      liteTitle: 'Удалить GUI и агента, сохранити мои данныя',
      liteDesc:
        'Удалить приложеніе и агента OpenAmer, но сохранить конфигурацію, чаты и секреты для будущаго переустановленія.',
      liteConsequence: 'Chat GUI и агентъ OpenAmer (конфигурація, чаты и секреты сохраняются)',
      fullTitle: 'Удалить все',
      fullDesc:
        'Удалить приложеніе, агента и всѣ пользовательскія данныя — конфигурацію, чаты, запланированныя задачи, секреты, журналы.',
      fullConsequence: 'ВСЁ — Chat GUI, агентъ OpenAmer и всѣ ваши конфигураціи, чаты, секреты и журналы'
    },
    billingUi: {
      threshold: 'Порогъ',
      thresholdAria: 'Порогъ автопополненія',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма пополненія при автопополненіи',
      turnOffQuestion: 'Выключить автопополненіе?',
      turnOff: 'Выключить',
      disable: 'Отключи',
      openVerification: 'Отверзи страницѫ провѣрениꙗ',
      dismiss: 'Отложи',
      waiting: 'Ждемъ съвѧзи провѣрениꙗ…',
      verifyToContinue: 'Провѣри, да продлъжиши',
      openPortal: 'Отверзи врата',
      currentPlan: 'Нынѣшний чинъ',
      scheduled: 'Назначено',
      downgrade: 'Понизи',
      backToBilling: 'Възврати сѧ къ платежемъ',
      plans: 'Чинове',
      noPlans: 'Нынѣ нѣсть чиновъ, въ нѧже премѣнити сѧ.',
      tryAgain: 'Паки искуси'
    },
    memoryProvider: {
      loadFailed: error => `Настройкы памяти не възложишѧ сѧ: ${error}`,
      retry: 'Искуси паки',
      loading: 'Възлагаѭтъ сѧ настройкы памяти…',
      settingsTitle: label => `Настройкы ${label}`,
      pillSet: label => `${label} поставлено`,
      pillUnset: label => `${label} не поставлено`,
      fullConfig: 'Пълное устроѥниѥ…'
    }
  },
  skills: {
    toolsetsRefreshFailed: 'наборъ инструментов не обновились',
    skillEnabled: 'умение включено',
    skillDisabled: 'умение отключено',
    toolsetEnabled: 'наборъ инструментов включен',
    toolsetDisabled: 'наборъ инструментов отключен',
    sortMostUsed: 'наиболее употреблённые',
    sortAlpha: 'А–З',
    sortMostUsedDesc: '↓ наиболее употреблённые',
    sortLeastUsedAsc: '↑ наименее употреблённые',
    enableAll: 'включить все',
    disableAll: 'отключить все',
    disableUnused: 'отключить неиспользуемые',
    bulkNoChange: 'Ничего не менять.',
    provenance: {
      agent: 'изучено',
      bundled: 'встроенное',
      hub: 'центр'
    },
    changesApplyNewSessions: 'Изменения применяются к новым сессиям.',
    skillUpdated: 'умение обновлено',
    edit: 'редактировать',
    archive: 'архив',
    hub: {
      close: 'Закрити',
      files: 'Файлы',
      noReadme: 'Това умение нема прегледа SKILL.md.',
      trust: {
        builtin: 'встроено',
        trusted: 'доверено',
        community: 'сообщество'
      },
      verdictSafe: 'Безопасно',
      verdictCaution: 'Внимание',
      verdictDangerous: 'Опасно',
      policyAllow: 'Установка разрешена',
      policyAsk: 'Проверьте перед установкой',
      policyBlock: 'Установка заблокирована политикой',
      noFindings: 'Без результатов по безопасности.',
      updateStarted: 'Обновление установленных умений...',
      actionFailed: 'Действие умения не выполнено',
      actionLog: 'Журнал действий',
      loadFailed: 'Центр умений не удалось загрузить',
      previewFailed: 'Предварительный просмотр умения не выполнен',
      scanFailed: 'Сканирование безопасности не выполнено',
      searchFailed: 'Поиск в центре не выполнен',
      searchPlaceholder: 'Искати умѣние центру',
      search: 'Искати',
      searching: 'Искати...',
      connectingHubs: 'Соединяющи се с умѣние центрами...',
      connectedHubs: 'Соединяны центры:',
      featured: 'Избранныя умѣния',
      landingHint:
        'Искати центру, чтобы просматривать установливаемыя умѣния из официального индекса, GitHub и общественных источников.',
      noResults: 'Ниже совпадающих умѣний не найдено в центру.',
      installed: 'Установлено',
      install: 'Установити',
      installing: 'Устанавливаю...',
      uninstall: 'Удалити',
      uninstalling: 'Удаляю...',
      updateAll: 'Обновить установленные',
      updating: 'Обновляю...',
      preview: 'Предварительный',
      scan: 'Скан',
      scanning: 'Сканирую...',
      resultCount: (count, ms) => `${count} результат${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Истекло время: ${sources}`,
      findings: count => `${count} поиск${count === 1 ? '' : 's'}`,
      installStarted: name => `Установка ${name}...`,
      uninstallStarted: name => `Удаление ${name}...`
    },
    skillArchivedTitle: 'Умѣние архівано',
    skillArchivedMessage: 'Възстановимо чрез openamer куратор восстановити',
    tabSkills: 'Навы́ки',
    tabToolsets: 'Инструме́нты',
    tabMcp: 'MCP',
    tabHub: 'Обзо́рный центр',
    all: 'Всё',
    searchSkills: 'Иска́ть навы́ки...',
    searchToolsets: 'Иска́ть инструме́нты...',
    refresh: 'Обновить навыки',
    refreshing: 'Обновленіе навыковъ',
    loading: 'Загрузка возможностей...',
    noSkillsTitle: 'Навыки не найдены',
    noSkillsDesc: 'Попробуйте болѣе широкій поискъ или иную категорію.',
    noToolsetsTitle: 'Наборы инструментовъ не найдены',
    noToolsetsDesc: 'Попробуйте болѣе широкій поисковый запросъ.',
    noDescription: 'Описанія нѣтъ.',
    configured: 'Настроено',
    needsKeys: 'Требуются ключи',
    visionModelHint:
      'Зреніе используетъ вашу конфигурацію вспомогательной модели — модель, способную къ изображеніямъ, избирается тамъ, а не по каждому провайдеру здѣсь.',
    visionModelLink: 'Изберите модель зрѣнія въ Настройки → Модели',
    toolsetsEnabled: (enabled, total) => `включено ${enabled}/${total} наборов инструментов`,
    configureToolset: label => `Настроить ${label}`,
    toggleToolset: label => `Переключить набор ${label}`,
    skillsLoadFailed: 'Не удалось загрузить навыки',
    appliesToNewSessions: name => `${name} применяется к новым сессиям.`,
    failedToUpdate: name => `Не удалось обновить ${name}`,
    bulkUpdated: count => `Обновлено ${count} ${count === 1 ? 'item' : 'items'} для новых сессий.`,
    usageCount: count => `использовано ${count}×`,
    emptyNoneFound: noun => `Не найдено ${noun}`,
    emptyNothingMatches: query => `Ничего не соответствует «${query}».`,
    emptyNoneAvailable: noun => `Пока нет доступных ${noun}.`,
    tabPlugins: 'Расшире́ния',
    searchPlugins: 'Иска́ть расшире́ния...',
    pluginsCount: n => `${n} расшире́ний`,
    pluginsEmptyTitle: 'Расшире́ния не найде́ны',
    pluginsEmptyDesc:
      'Установи́те одно́ из репозито́рия Git вы́ше — расшире́ния аге́нта остаю́тся неде́йствительными до́ включе́ния.',
    pluginsNoMatch: 'Ни одно́ расшире́ние не соотве́тствует э́тому по́иску',
    pluginsLoadFailed: 'Не уда́лось загрузи́ть расшире́ния',
    pluginsInstall: 'Установи́ть',
    pluginsInstallOk: name => `Плагин «${name}» установлен`,
    pluginsInstallFailed: 'Установка не удалась',
    pluginsInstallPlaceholder: 'владелец/репозиторий или https://github.com/owner/repo',
    pluginsRescan: 'Пересканировать',
    pluginsRescanFailed: 'Пересканированіе не удалось',
    pluginsStatusDisabled: 'отключено',
    pluginsStatusEnabled: 'включено',
    pluginsSearchFailed: 'Поискъ въ GitHub не удался',
    pluginsDiscoverAction: query => `Искати въ GitHub «${query}»`,
    pluginsDiscoverResults: (n, query) => `${n} репозиториев с меткой openamer-plugin для «${query}»`,
    pluginsDiscoverEmpty: query =>
      `Ничего не обретено въ GitHub по запросу «${query}» — поиск находит токмо репозитории съ тегом openamer-plugin, а неавторизованный поиск ограничен. Установи точный путь владелец/репозиторий выше.`,
    pluginsStatusInactive: 'неактивно',
    pluginsToggleFailed: 'Не удалось измѣнить состояніе плагина'
  },
  starmap: {
    title: 'Памѣтъ графъ',
    close: 'Закрити памѣтъ графъ',
    refresh: 'Обновити',
    memory: 'Памѣтъ',
    filterAll: 'Всѣ',
    filterUsed: 'Использованъ',
    filterLearned: 'Ученъ',
    viewGraph: 'Графъ',
    loadFailed: 'Не могу загрузити памѣтъ графъ',
    loading: 'Загружаю…',
    emptyTitle: 'Ничто не учено',
    emptyDesc: 'OpenAmer строит умения и воспоминания, они появляются здесь.',
    share: 'Поделиться картой',
    shareHint:
      'Скопируй код, чтобы поделиться картой, или вставь один, чтобы загрузить. Он содержит только расположение, не память и не текст умения.',
    shareTitle: 'Импорт/экспорт карты',
    sharePlaceholder: 'Вставь код карты…',
    copy: 'Скопировать код карты',
    copied: 'Скопировано!',
    importMap: 'Импортировать карту',
    importBtn: 'Загрузить',
    importEmpty: 'Вставь кода мапы, зачати',
    importedBadge: 'импортована мапа',
    resetToMine: 'Назад к мапе моей',
    subtitle: (nodes, clusters) => `${nodes} навыков в ${clusters} категориях`,
    importSuccess: nodes => `Загружена карта с ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Закрити агентів',
    title: 'Создати дерево',
    subtitle: 'Живе активность подагента за ход',
    emptyTitle: 'Нет живых подагентов',
    emptyDesc: 'Когда ход делегирует работу, дочерние агенты потоком передают прогресс здесь',
    running: 'Работает',
    failed: 'Неудачно',
    done: 'Готово',
    streaming: 'Поток',
    files: 'Файлы',
    ageNow: 'сейчас',
    moreFiles: count => `+${count} ещё файлов`,
    delegation: index => `Делегирование ${index}`,
    workers: count => `${count} исполнителей`,
    workersActive: count => `${count} активных`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} активных`,
    failedCount: count => `${count} неудачных`,
    toolsCount: count => `${count} орудий`,
    filesCount: count => `${count} файловъ`,
    updatedAgo: age => `обновлено ${age}`,
    ageSeconds: seconds => `${seconds}с назадъ`,
    ageMinutes: minutes => `${minutes}м назадъ`,
    ageHours: hours => `${hours}ч назадъ`,
    ageDays: days => `${days}д назадъ`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Закрити командный центр',
    paletteTitle: 'Палитра команд',
    back: 'Назад',
    searchPlaceholder: 'Поиск сессий, видов и действий',
    goTo: 'Перейти к',
    goToSession: 'Перейти к сессии',
    generatePet: {
      remixConfirmBody:
        'Тъто создава новъ наборъ черновъ, употребяющиъ сей какъ началъ. Можеъ потрастиъ несколько минутъ.',
      genericError: 'Создаване неуспешно — пробуйте снова или выберите предложение.',
      referenceImageTooLarge: 'Ссылка на изображение слишком велика. Используйте изображение менее 16 МБ.',
      referenceImageInvalid: 'Не удалось прочитать ссылку на изображение. Попробуйте PNG, JPG, WebP или GIF.',
      adopt: 'Принять',
      startOver: 'Начать заново',
      title: 'Создать питомца',
      placeholder: 'Опишите питомца для создания…',
      promptHint: 'Введите описание, затем нажмите Enter, чтобы набросать четыре вида.',
      readyHint: 'Нажмите Enter, чтобы набросать четыре вида из вашего описания.',
      generate: 'Создать',
      generating: 'Создаётся…',
      retry: 'Повторить',
      hatch: 'Вылупиться',
      spawning: 'Выводится…',
      hatching: 'Вылупляем вашего питомца…',
      hatchingSub: 'Воскрешаем его…',
      hatched: 'Он вылупился!',
      hatchComposing: 'Собираем его…',
      hatchSaving: 'Почти готово…',
      hatchRow: (_state, done, total) => `Очертование кадра ${done} из ${total}…`,
      namePlaceholder: 'Назови питомца',
      staleBackend: 'Обнови OpenAmer, дабы создавати питомцев.',
      backgroundHint: 'Можеши закрыти сие — OpenAmer возвестит тя, егда совершит.',
      slowProviderHint: 'Сие может длитися несколько минут',
      remix: 'Смеси',
      remixConfirmTitle: 'Сместити сию наружность?'
    },
    installTheme: {
      title: 'Установить тему…',
      pageTitle: 'Установить тему',
      placeholder: 'Поискать в VS Code Marketplace...',
      loading: 'Ищем в Marketplace...',
      error: 'Не удалось достичь Marketplace.',
      empty: 'Нет подходящих тем.',
      install: 'Установить',
      installing: 'Устанавливаем...',
      installed: 'Установлено',
      installs: count => `${count} установок`
    },
    settingsFields: 'Поля настроек',
    mcpServers: 'Серверы MCP',
    archivedChats: 'Архив чатов',
    sections: {
      maintenance: 'Обслуживание',
      sessions: 'Сессии',
      system: 'Система',
      usage: 'Использованіе'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резервные копии, куратор и данные памяти',
      sessions: 'Поиск и управление сеансами',
      system: 'Статус, журналы и действия системы',
      usage: 'Токен, стоимость и активность навыков во времени'
    },
    nav: {
      newChat: {
        title: 'Новый сеанс',
        detail: 'Начать новый сеанс'
      },
      settings: {
        title: 'Настройки',
        detail: 'Настроить OpenAmer desktop'
      },
      skills: {
        title: 'Возможности',
        detail: 'Навыки, инструменты и серверы MCP'
      },
      messaging: {
        title: 'Сообщения',
        detail: 'Настроить Telegram, Slack, Discord и прочее'
      },
      artifacts: {
        title: 'Артефакты',
        detail: 'Просмотреть сгенерированные выходы'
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
        title: 'Панель употребл.',
        detail: 'Токен, цена, умение'
      }
    },
    providerNavigate: 'Переход',
    providerSessions: 'Сессии',
    refresh: 'Обновить',
    refreshing: 'Обновление...',
    noResults: 'Совпадений нет.',
    pinSession: 'Прикрепить сессию',
    unpinSession: 'Отвязать сессию',
    exportSession: 'Экспортировать сессию',
    deleteSession: 'Удалить сессию',
    noSessions: 'Сессий нет.',
    gatewayRunning: 'Шлюз сообщений работает',
    gatewayStopped: 'Шлюз сообщений остановлен',
    restartGateway: 'Перезапустить шлюз',
    gatewayRestartFailed: 'Перезапуск шлюза не удался.',
    updateOpenAmer: 'Обновить OpenAmer',
    actionRunning: 'запущен',
    actionDone: 'готово',
    actionFailed: 'неудачно',
    actionStartedWaiting: 'Дѣлѣ начато, ждѣтъ статусъ...',
    loadingStatus: 'Загружаю статусъ...',
    recentLogs: 'Недавни журналы',
    noLogs: 'Журналы не загружены.',
    statSessions: 'Сессии',
    statApiCalls: 'Вызовы API',
    statTokens: 'Токены вход/выход',
    statCost: 'Оценка стоимости',
    loadingUsage: 'Загружаю использование...',
    retry: 'Повторить',
    dailyTokens: 'Ежедневные токены',
    input: 'вход',
    output: 'выход',
    noDailyActivity: 'Нет ежедневной активности.',
    topModels: 'Лучшие модели',
    noModelUsage: 'Нет использования модели.',
    topSkills: 'Лучшие навыки',
    noSkillActivity: 'Нет активности навыка.',
    logFile: 'Файл журнала',
    logLevel: 'Уровень',
    maintenance: {
      curatorDisabled: 'Не дѣйствуетъ',
      curatorNeverRan: 'Николиже не течено',
      pause: 'Прѣстани',
      resume: 'Продлъжи',
      runNow: 'Тецы нынѣ',
      memoryData: 'Даньныя памѧти',
      memoryDataDesc: 'Въстроеныя писмена памяти, въ вьсяко сѣдание вълагаемы',
      builtinMemory: 'Въстроено',
      memoryFile: 'Памѧть дѣятелꙗ (MEMORY.md)',
      userFile: 'Образъ чловѣка (USER.md)',
      empty: 'Праздно',
      resetMemory: 'Обнови памѧть',
      resetUser: 'Обнови образъ',
      resetAll: 'Обнови обоя',
      resetFailed: 'Обновлѥниѥ памѧти не успѣ',
      running: 'Течетъ...',
      viewLog: 'Запись дѣяний',
      linkCopied: 'Ссылка скопирована',
      curator: 'Управитель умения',
      curatorDesc: 'Проверка фона, архивирующая устаревшие навыки агента',
      curatorPaused: 'Приостановлено',
      curatorActive: 'Активно',
      runOps: 'Диагностика',
      doctor: 'Врачевати',
      doctorDesc: 'Врачевати установку, устав и поставщиков',
      securityAudit: 'Опись безопасности',
      securityAuditDesc: 'Описати устав и умения на опасные уставы',
      backup: 'Сотворити копию',
      backupDesc: 'Собрати в архив устав, памяти, умения и сессии',
      debugShare: 'Деление отладки',
      debugShareDesc: 'Вознести усеченный отчет + журналы, получити делимые ссылки (само удалится в 6ч)',
      debugShareRunning: 'Возношу отчет отладки...',
      debugShareLinks: 'Ссылки для деления',
      debugShareFailed: 'Отладка не удалась',
      copyLink: 'Скопировать ссылку',
      curatorLastRun: when => `Последний запуск ${when}`,
      memoryProvider: name => `Активный провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Удалить ${target}? Это необратимо.`,
      resetDone: files => `Удалено ${files}.`,
      actionStarted: name => `${name} запущен — слежение за журналом...`,
      actionFailed: name => `${name} не запустился`
    },
    pets: {
      turnOn: 'Включи',
      installed: 'Установлено',
      generatedTag: 'Сотворено',
      adoptFailed: 'Не удалось усыновить этого питомца.',
      toggleFailed: 'Не удалось переключить питомца.',
      noneAvailable: 'Питомцы недоступны — выберите один ниже для установки.',
      title: 'Звѣри',
      placeholder: 'Искати звѣрей…',
      loading: 'Загружается галерея petdex…',
      error: 'Не уда́лось дости́чь галереи petdex.',
      staleBackend: 'Перезапустите OpenAmer, дабы пользоватися звѣрями — серверъ предшествует сей возможности.',
      empty: 'Нетъ подходящихъ звѣрей.',
      turnOff: 'Выключити'
    },
    branches: 'Вѣтви',
    commands: 'Повелѣнія',
    startInBranch: branch => `Нова бесѣда въ ${branch}`,
    commandCenter: 'Центръ повелѣній',
    appearance: 'Видъ',
    settings: 'Настройки',
    changeTheme: 'Смѣнити тему',
    changeColorMode: 'Смѣнити цвѣтовый режимъ…',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активны сессии ${count}`,
    days: count => `${count} д`,
    actualCost: cost => `действительно ${cost}`,
    noUsage: period => `Нет употребления в последние ${period} дней.`,
    actions: count => `${count} действий`,
    logSearchPlaceholder: 'Фильтровати строки журнала...'
  },
  messaging: {
    states: {
      connecting: 'Соединение',
      disabled: 'Отключено',
      fatal: 'Ошибка',
      gateway_stopped: 'Портал сообщений остановлен',
      not_configured: 'Требуется настройка',
      pending_restart: 'Требуется перезапуск',
      retrying: 'Повторная попытка',
      startup_failed: 'Запуск не удался',
      connected: 'Съединено'
    },
    unknown: 'Неизвестно',
    hintPendingRestart: 'Перезапустите шлюз из строки состояния, чтобы применить это изменение.',
    hintGatewayStopped: 'Запустите шлюз из строки состояния, чтобы соединиться.',
    credentialsSet: 'Установлены учётные данные',
    needsSetup: 'Требуется настройка',
    gatewayStopped: 'Портал сообщений остановлен',
    getCredentials: 'Получите свои учётные данные',
    openSetupGuide: 'Откройте руководство по настройке',
    required: 'Обязательно',
    recommended: 'Рекомендовано',
    noTokenNeeded:
      'Эта платформа не требует токена здесь. Используйте руководство по настройке выше, затем включите его ниже.',
    enabled: 'Включено',
    search: 'Ищи вѣщания...',
    loading: 'Въгружаю вѣщательныя платформы...',
    loadFailed: 'Вѣщательныя платформы не въгрузишася',
    disabled: 'Не дѣйствуетъ',
    unsavedChanges: 'Несъхранены измѣны',
    saving: 'Съхраняю...',
    saveChanges: 'Съхрани измѣны',
    saved: 'Съхранено',
    replaceValue: 'Замѣни нынѣшнюю стойность',
    openDocs: 'Отвори писания',
    restartToApply: 'Сия измѣна начнетъ дѣйствовати по възобновлении вратъ.',
    restartToReconnect: 'Новыя вѣрительныя начнутъ дѣйствовати по възобновлении вратъ.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Знаменье бота',
        help: 'Сътвори бота съ @BotFather, потомъ въложи знаменье, еже ти дастъ.',
        placeholder: 'Въложи знаменье Telegram бота'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Позволеныя ID пользователей Telegram',
        help: 'Съвѣтуемо. Числьныя ID, запятыми раздѣлены, отъ @userinfobot. Безъ сего вьсякъ можетъ писати твоему боту.'
      },
      TELEGRAM_PROXY: {
        label: 'URL посредника',
        help: 'Трѣбѣ токмо въ сѣтехъ, идеже Telegram затворенъ.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Знаменье бота',
        help: 'Сътвори приложение въ Discord Developer Portal, приложи бота, таже въложи его знаменье.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Позволеныя ID пользователей Discord',
        help: 'Рекомендовано. Идентификаторы пользователей Discord, разделённые запятыми.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Стиль ответа',
        help: 'первый, все, или выключено.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Разрешить всех пользователей Discord',
        help: 'Только разработка. При истинном, любой может отправить DM боту без списка разрешений.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Идентификатор домашнего канала',
        help: 'Канал, где бот отправляет проактивные сообщения (вывод cron, напоминания).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Название домашнего канала',
        help: 'Отображаемое имя домашнего канала в логах и выводе статуса.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Разрешить всех пользователей iMessage',
        help: 'При истинном, пропустить список разрешений BlueBubbles.'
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
        label: 'Имя домашнего канала QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен бота Slack',
        help: 'Возьмите токен бота из OAuth & Permissions после установки вашего приложения Slack.',
        placeholder: 'Вставьте токен бота Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Токенъ приложенія Slack',
        help: 'Используйте токенъ уровня приложенія, требуемый для Socket Mode.',
        placeholder: 'Вставьте токенъ приложенія Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Дозволенныя ID пользователей Slack',
        help: 'Рекомендуется. ID пользователей Slack, разделённыя запятыми.'
      },
      MATTERMOST_URL: {
        label: 'URL сервера',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токенъ бота'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Дозволенныя ID пользователей',
        help: 'Рекомендуется. ID пользователей Mattermost, разделённыя запятыми.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL домашняго сервера',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токенъ доступа'
      },
      MATRIX_USER_ID: {
        label: 'ID пользователя бота',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дозволенныя ID пользователей Matrix',
        help: 'Рекомендуется. ID пользователей въ форматѣ @user:server, разделённыя запятыми.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL моста Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL работающаго REST-моста signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Номеръ телефона',
        help: 'Номеръ, зарегистрированный въ вашемъ мостѣ signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Дозволенныя пользователи Signal',
        help: 'Рекомендуется. Идентификаторы Signal, разделённыя запятыми.'
      },
      WHATSAPP_ENABLED: {
        label: 'Включите мостъ WhatsApp',
        help: 'Само собою уставляется чрез переключатель ниже. Не трогай, разве знаеши, что тебѣ сие нужно.'
      },
      WHATSAPP_MODE: {
        label: 'Режим моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Дозволенниї Ватсапп-пользователи',
        help: 'Затѣмнено. Номера телефоновъ или Ватсапп-идентификаторы, раздѣленныя запятыми.'
      }
    },
    advanced: count => `Расширенный (${count})`,
    clearField: key => `Очистить ${key}`,
    enableAria: name => `Включить ${name}`,
    disableAria: name => `Отключить ${name}`,
    platformEnabled: name => `${name} включён`,
    platformDisabled: name => `${name} отключён`,
    setupSaved: name => `Настройка ${name} сохранена`,
    keyCleared: key => `${key} очищен`,
    setupUpdated: name => `Настройка ${name} обновлена.`,
    failedUpdate: name => `Не удалось обновить ${name}`,
    failedSave: name => `Не удалось сохранить ${name}`,
    failedClear: key => `Не удалось очистить ${key}`,
    platformIntro: {}
  },
  profiles: {
    renameMenu: 'Переименовать…',
    editSoul: 'Редактировать SOUL.md…',
    copySetup: 'Скопировать настройку',
    copying: 'Копирање…',
    modelLabel: 'Модел',
    skillsLabel: 'Навыки',
    notSet: 'Не установлено',
    soulDesc: 'Системный запрос и инструкции персонажа встроены в этот профиль.',
    soulOptional: 'необязательно',
    soulPlaceholderCloned: 'клонировано',
    soulPlaceholderEmpty: 'пусто',
    unsavedChanges: 'Несохранённые изменения',
    loadingSoul: 'Загрузка SOUL.md…',
    emptySoul: 'Пустой SOUL.md — начните писать персонажа…',
    saving: 'Сохранение…',
    saveSoul: 'Сохранить SOUL.md',
    deleteTitle: 'Удалить профиль?',
    deleteDescPrefix: 'Это удалит',
    deleteDescMid: 'и удалить его',
    deleteDescSuffix: 'каталог. Это нельзя отменить.',
    rename: 'Преименовати',
    deleting: 'Истребляется...',
    createDesc: 'Профили сѫть независимы OpenAmer срѣды: раздѣльны конфигъ, навыкы и SOUL.md.',
    nameLabel: 'Имѧ',
    cloneFrom: 'Копировати отъ',
    cloneFromNone: 'Ничто (пусто)',
    cloneFromDesc: 'Копируетъ конфигъ, навыкы и SOUL.md отъ избраннаго источника профилꙗ.',
    cloneFromDefault: 'Копировати отъ обычнаго',
    cloneFromDefaultDesc: 'Копировати конфигъ, навыкы и SOUL.md отъ твоего обычнаго профилꙗ.',
    nameRequired: 'Имѧ нужно есть.',
    creating: 'Създавается...',
    createAction: 'Създати профиль',
    renameTitle: 'Преименовати профиль',
    renameDescPrefix: 'Преименованіе обновлꙗетъ каталогъ профилꙗ и вси скрипты-обвивкы въ',
    renameDescSuffix: '.',
    newNameLabel: 'Новое имѧ',
    renaming: 'Преименуется...',
    created: 'Профиль създанъ',
    renamed: 'Профиль преименованъ',
    deleted: 'Профиль истребленъ',
    setupCopied: 'Повелѣніе настроити копировано',
    soulSaved: 'SOUL.md сохраненъ',
    failedLoad: 'Неуспѣхъ: загрузити профили',
    failedDelete: 'Неуспѣхъ: истребити профиль',
    failedCopy: 'Неуспѣхъ: копировати повелѣніе настроити',
    failedLoadSoul: 'Неуспѣхъ: загрузити SOUL.md',
    failedSaveSoul: 'Неуспѣхъ: сохранити SOUL.md',
    failedCreate: 'Неуспѣхъ: създати профиль',
    failedRename: 'Неуспѣхъ: преименовати профиль',
    close: 'Закрыть профили',
    nameHint: 'Малые буквы, цифры, дефисы и подчёркивания. Начинается с буквы или цифры.',
    title: 'Профили',
    search: 'Искать профили...',
    loading: 'Загружаю профили...',
    newProfile: 'Новый профиль',
    allProfiles: 'Все профили',
    showAllProfiles: 'Показать все профили',
    manageProfiles: 'Управлять профилями…',
    color: 'Цвет…',
    autoColor: 'Авто',
    noProfiles: 'Профили пока нет.',
    selectPrompt: 'Выберите профиль, чтобы увидеть детали.',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Переключиться на ${name}`,
    actionsFor: name => `Действия для ${name}`,
    colorFor: name => `Цвет для ${name}`,
    setColor: color => `Задать цвет ${color}`,
    refresh: 'Обновить профили',
    refreshing: 'Обновление профилей',
    default: 'по умолчанию',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'окружение',
    defaultBadge: 'По обычаю',
    soulPlaceholder: mode => `Системьное наставление / личина сего образа.
Остави праздно, да будет ${mode} по обычаю.`,
    invalidName: hint => `Имя неверно. ${hint}`
  },
  cron: {
    scheduleRequired: 'Планъ необходимъ.',
    scriptOnlyEditHint: 'Только скриптъ работа (без AI запроса). Идентификаторъ работы:',
    saveChanges: 'Сохрани изменения',
    createAction: 'Создай крон',
    tabs: {
      jobs: 'Работы',
      blueprints: 'Схемы'
    },
    blueprints: {
      tab: 'Схемы',
      startFrom: 'Начни от',
      custom: 'Свой',
      subtitle: 'Готовые автоматизации',
      dialogDesc: 'Заполни детали и распиши его.',
      scheduleIt: 'Расписай его',
      scheduling: 'Расписываю...',
      scheduled: 'Схема расписана',
      loading: 'Загружаю схемы...',
      failedLoad: 'Не удалось загрузить схемы',
      emptyTitle: 'Схемы недоступны',
      emptyDesc: 'На этом бекенде нет доступных автоматических схем.'
    },
    failedSave: 'Неуспехъ сохранения крон-работы',
    editTitle: 'Редактирати крон-работу',
    createTitle: 'Нова крон-работа',
    editDesc: 'Обновити расписание, запросъ, или цель доставкъ. Изменения применяются при следующем запуске.',
    createDesc:
      "Запланити запросъ на автоматический запуск. Использовать синтаксис крон или естественную фразу, как 'каждые 15 минут'.",
    nameLabel: 'Имя',
    namePlaceholder: 'Утренний брифинг',
    promptLabel: 'Запрос',
    promptPlaceholder: 'Суммити мои непрочитанные Slack-потоки и послать мне по почте топ-5...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Доставити в',
    deliverNeedsHomeChannel: 'сначала установить домашний канал',
    modelLabel: 'Модель',
    modelDefault: 'По умолчанию (глобальная модель)',
    customScheduleLabel: 'Пользовательское расписание',
    customPlaceholder: '0 9 * * * или будни в 9 утра',
    customHint: "Выражение крон, или фразы как 'каждый час' или 'будни в 9 утра'.",
    optional: 'Опционально',
    promptRequired: 'Запрос обязателен.',
    promptScheduleRequired: 'Запрос и расписание обязательны.',
    close: 'Затворити cron',
    title: 'Заданныꙗ дѣла',
    search: 'Искати cron дѣла...',
    loading: 'Грузѧтся cron дѣла...',
    states: {
      enabled: 'въключено',
      scheduled: 'задано',
      running: 'течетъ',
      paused: 'прѣстано',
      disabled: 'изключено',
      error: 'погрѣшность',
      completed: 'съврьшено'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    deliveryLabels: {
      local: 'Сей стол',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Електронна почта'
    },
    scheduleLabels: {
      daily: 'На всяк день',
      weekdays: 'Седмичны дни',
      weekly: 'На всяку седмицу',
      monthly: 'На всяк месяц',
      hourly: 'На всяк час',
      'every-15-minutes': 'На всякие 15 минут',
      custom: 'Свое'
    },
    scheduleHints: {
      daily: 'На всяк день в 9:00 утра',
      weekdays: 'От понедельника до пятка в 9:00 утра',
      weekly: 'На всяк понедельник в 9:00 утра',
      monthly: 'В первый день всякого месяца в 9:00 утра',
      hourly: 'В начале всякого часа',
      'every-15-minutes': 'На всякие 15 минут',
      custom: 'Синтаксис Крон или естественный язык'
    },
    days: {
      '0': 'Неделя',
      '1': 'понедельникъ',
      '2': 'вторникъ',
      '3': 'среда',
      '4': 'четвергъ',
      '5': 'пятокъ',
      '6': 'суббота',
      '7': 'воскресенье'
    },
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Ежедневно въ ${time}`,
    weekdaysAt: time => `По будням въ ${time}`,
    everyDayOfWeekAt: (day, time) => `Каждый ${day} въ ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ежемесячно въ день ${dayOfMonth} въ ${time}`,
    topOfHour: 'въ началѣ каждаго часа',
    everyHourAt: minute => `Ежечасно въ :${minute}`,
    newCron: 'новый cron',
    emptyDescNew:
      'Задайте промптъ для выполнения по cron-выраженію. OpenAmer исполнитъ его и доставитъ результаты въ избранное вами мѣсто.',
    emptyDescSearch: 'Попробуйте болѣе общій поисковый запросъ.',
    emptyTitleNew: 'Задачъ по расписанію пока нѣтъ',
    emptyTitleSearch: 'Совпаденій нѣтъ',
    last: 'Предыдущее:',
    next: 'Слѣдующее:',
    noRuns: 'Запусковъ пока нѣтъ',
    manage: 'Управлять',
    showRuns: 'Показать запуски',
    hideRuns: 'Скрыть запуски',
    runHistory: 'Исторїѧ запусков',
    actionsFor: title => `Действия для ${title}`,
    actionsTitle: 'Дѣйствїѧ задачъ cron',
    resume: 'Продолжїти cron',
    pause: 'Приостановїти cron',
    resumeTitle: 'Продолжїти',
    pauseTitle: 'Приостановїти',
    triggerNow: 'Запустїти нынѣ',
    edit: 'Измѣнїти cron',
    deleteTitle: 'Удаліти задачу cron?',
    deleteDescPrefix: 'Сїе удалітъ ',
    deleteDescSuffix: ' навсегда. Оно немедленно перестанетъ срабатывать.',
    deleting: 'Удаленїе…',
    resumed: 'Cron возобновлена',
    paused: 'Cron приостановлена',
    triggered: 'Cron сработала',
    deleted: 'Cron удалена',
    created: 'Cron создана',
    updated: 'Cron обновлена',
    failedLoad: 'Не удалось загрузить задачи cron',
    failedUpdate: 'Не удалось обновить задачу cron',
    failedTrigger: 'Не удалось запустить задачу cron',
    failedDelete: 'Не удалось удалить задачу cron',
    runOk: 'Добро',
    runFailed: 'Неуспѣхъ'
  },
  artifacts: {
    search: 'Ищи артефакты...',
    refresh: 'Обнови артефакты',
    refreshing: 'Обновити артефакти',
    indexing: 'Индексирование последних сессий артефактов',
    tabAll: 'всѣ',
    tabImages: 'изображения',
    tabFiles: 'файлы',
    tabLinks: 'ссылки',
    noArtifactsTitle: 'артефакты не найдены',
    noArtifactsDesc: 'Сгенерированные изображения и файлы появятся здесь, как сессии их создадут.',
    failedLoad: 'артефакты не удалось загрузить',
    openFailed: 'открытие не удалось',
    itemsImage: 'изображения',
    itemsLink: 'ссылки',
    itemsFile: 'файлы',
    itemsGeneric: 'предметы',
    zero: '0',
    colTitleLink: 'заголовок ссылки',
    colTitleFile: 'имя',
    colTitleDefault: 'заголовок / имя',
    colLocationLink: 'URL',
    colLocationFile: 'путь',
    colLocationDefault: 'Место',
    colSession: 'Сеанс',
    kindImage: 'Изображение',
    kindFile: 'Файл',
    kindLink: 'Ссылка',
    chat: 'Чат',
    copyUrl: 'Копировать URL',
    copyPath: 'Копировать путь',
    rangeOf: (start, end, total) => `${start}-${end} от ${total}`,
    goToPage: (itemLabel, page) => `Идти на ${itemLabel} страницу ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Новый сеанс',
      skills: 'Возможности',
      messaging: 'Сообщения',
      artifacts: 'Артефакты'
    },
    searchAria: 'Поиск сеансов',
    searchPlaceholder: 'Поиск сеансов…',
    clearSearch: 'Очистить поиск',
    results: 'Результаты',
    pinned: 'Прикреплено',
    sessions: 'Сеансы',
    cronJobs: 'Cron задания',
    groupAriaGrouped: 'Показать сеансы как один список',
    projects: {
      removeWorktreeFailed: 'Не смоъ убитиъ работное дерево (непокрити изменения?)',
      removeWorktreeConfirm:
        'Убитиъ из гита (удалить работное дерево; ветка остаётся), или скрыть путь и оставить на диске',
      removeWorktreeDirty:
        'Работное дерево имеет непокрити изменения. Принудительно убитиъ (отбросить изменения), или скрыть путь и оставить на диске',
      forceRemove: 'Принудительно убитиъ',
      back: 'Всѣ проекти',
      sectionLabel: 'Проекты',
      newButton: 'Новый проект',
      createTitle: 'Новый проект',
      createDesc: 'Назови рабочее пространство и приложи одну или нѣсколько папокъ.',
      renameTitle: 'Переименовать проект',
      addFolderTitle: 'Добавить папку',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'О чемъ этотъ проектъ? (сохраняется въ IDEA.md)',
      ideaGenerate: 'Создать идею',
      ideaGenerating: 'Сотворяется…',
      ideaShuffle: 'Перемѣшать образцы',
      noFolders: 'Папки ещё не добавлены.',
      addFolder: 'Добавить папку',
      primaryBadge: 'главный',
      removeFolder: 'Отторгнуть',
      create: 'Сотворить',
      menu: 'Дѣйствія проекта',
      menuRename: 'Переименовать',
      menuAppearance: 'Видъ',
      noColor: 'Нетъ цвѣта',
      menuAddFolder: 'Добавить папку',
      menuSetActive: 'Сдѣлать активнымъ',
      menuDelete: 'Удалить',
      reveal: 'Показать въ папкѣ',
      copyPath: 'Копировать путь',
      removeFromSidebar: 'Скрыть изъ боковой панели',
      createFailed: 'Не возможно создать проектъ',
      staleBackend:
        'Обновите серверъ OpenAmer, чтобы создавать проекты — вашъ серверъ старѣе сего настольнаго приложенія (Настройки → Обновленія → Серверъ).',
      deleteConfirm:
        'Темъ сохранённый проектъ удаляется изъ OpenAmer. Файлы, git-репозиторіи и рабочія деревья остаются нетронутыми.',
      startWork: 'Новое рабочее дерево',
      newWorktreeTitle: 'Новое рабочее дерево',
      newWorktreeDesc: 'Назовите вѣтвь дляъ сего рабочаго дерева.',
      branchPlaceholder: 'напр. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Искать вѣтви…',
      baseBranchNone: 'Не обрѣтени вѣтви',
      startWorkFailed: 'Не возможь создати рабочее древо',
      convertBranch: 'Преобразити вѣтвь…',
      convertBranchTitle: 'Преобразити вѣтвь',
      convertBranchDesc: 'Открыти проверенныя вѣтви, или создати рабочее древо для свободныя вѣтви.',
      convertBranchPlaceholder: 'Искати вѣтви…',
      convertBranchInstead: 'Преобразити существующую вѣтвь',
      branchOpenExisting: 'открыти',
      branchSwitchHome: 'перейти въ домъ',
      branchCreateWorktree: 'новое рабочее древо',
      branchesLoading: 'Загружаются вѣтви…',
      noBranches: 'Не обрѣтени вѣтви',
      removeWorktree: 'Удалити рабочее древо',
      enter: label => `Открыти ${label}`,
      reorder: label => `Переупорядочити ${label}`,
      toggle: label => `Переключити сеансы ${label}`
    },
    loading: 'Загружаю…',
    loadMore: 'Загрузи больше',
    row: {
      pin: 'Прикрепи',
      unpin: 'Открепи',
      copyId: 'Копируй ИД',
      export: 'Экспортируй',
      branchFrom: 'Ветвь',
      rename: 'Переименуй',
      archive: 'Архивируй',
      newWindow: 'Ново окно',
      hideTabBar: 'Скрыть панель вкладок',
      openInNewTab: 'Откритиъ в новій вкладке',
      openInSplit: 'Откритиъ в разделении',
      copyIdFailed: 'Не смоъ копировать ИД сеанса',
      sessionActions: 'Действия сеанса',
      sessionRunning: 'Сесія ходитъ',
      needsInput: 'Треба ввода',
      waitingForAnswer: 'Ждѣтъ вашъ ответъ',
      finishedUnread: 'Завершено — непрочитано',
      backgroundRunning: 'Задний задание ходитъ',
      renamed: 'Переименовано',
      renameFailed: 'Переименование неуспешно',
      renameTitle: 'Переименовать сеанс',
      renameDesc: 'Назначьте чату памятное название. Оставьте пустым, чтобы очистить.',
      untitledPlaceholder: 'Без названия сеанс',
      ageNow: 'сейчас',
      actionsFor: title => `Действия для ${title}`,
      handoffOrigin: platform => `Передано от ${platform}`,
      ownedByProfile: profile => `Образъ: ${profile}`,
      untitledChat: id => `Беседа ${id}`,
      ageDay: 'д',
      ageHour: 'х',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Ранее сегодня',
      yesterday: 'Вчера',
      thisWeek: 'Ранее в этой неделе',
      lastWeek: 'Прошлая неделя',
      thisMonth: 'Ранее в этом месяце'
    },
    noMatch: query => `Нѣтъ сессий, совпадающихъ съ «${query}».`,
    groupAriaUngrouped: 'Собрати сессии по рабочему пространству',
    showProjects: 'Показати проекты',
    showSessions: 'Показати сессии',
    groupTitleGrouped: 'Отмѣнити группировку сессий',
    groupTitleUngrouped: 'Собрати по рабочему пространству',
    allPinned: 'Здѣсь все прикрѣплены. Открѣпи чатъ, да явится въ недавнихъ.',
    shiftClickHint: 'Щелкни чатъ съ Shift, да прикрѣпить',
    noWorkspace: 'Нѣтъ рабочаго пространства',
    noProject: 'Нѣтъ проекта',
    projectEmpty: 'Сессий пока нѣтъ',
    noSessions: 'Сессий пока нѣтъ',
    newSessionIn: label => `Новый сеанс въ ${label}`,
    showMoreIn: (count, label) => `Показати еще ${count} въ ${label}`,
    loadCount: step => `Загрузити еще ${step}`
  },
  composer: {
    hotkeyDescs: {
      'composer.sendNewline': 'прати · Shift+Enter за новий рядок',
      'composer.sendQueued': 'прати следующее в очереди',
      'keybinds.openPanel': 'все клавиатурные сокращения',
      'composer.cancel': 'закрыть всплывающее окно · отменить запуск',
      'composer.history': 'переключить всплывающее окно / историю',
      'composer.mention': 'ссылайся на файлы, папки, URL-ы, git',
      'composer.slash': 'палитра команд со слэшем',
      'composer.help': 'сия краткая помощь (удали, да отойдёт)'
    },
    attachUrlTitle: 'Прикрепить URL',
    attachUrlDesc: 'OpenAmer возьмет страницу и включит ее как контекст для этого хода.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Включить полный URL, например',
    attach: 'Прикрепить',
    attachmentOnly: 'Только вложение',
    emptyTurn: 'Пустой ход',
    editingInComposer: 'Редактирование в редакторе',
    editingQueuedInComposer: 'Редактирование очередного хода в редакторе',
    queueEdit: 'Редактировать',
    queueSendNext: 'Следующий',
    queueSend: 'Отправить',
    queueDelete: 'Удалить',
    queueResume: 'Возобновить',
    queueResumeTip: 'Приостановлено остановкой — возобновить отправку очередных ходов',
    message: 'Сообщение',
    queueStuckTitle: 'Почерегъ послание не послѣно',
    queueStuckBody: 'Почерегъ ходъ неуспѣшно послать. Онъ всё ещё в почереге — пробуй послать его снова.',
    previewUnavailable: 'Предварительное обозрение недоступно',
    dictating: 'Диктовать',
    preparingAudio: 'Подготовка аудио',
    speakingResponse: 'Говорить ответ',
    readingAloud: 'Чтение вслух',
    themeSuggestions: 'Предложения тем для рабочего стола',
    noMatchingThemes: 'Нет подходящих тем.',
    themeTryPre: 'Попробуй',
    themeTryPost: '.',
    attachLabel: 'Прикрепить',
    files: 'Файлы…',
    folder: 'Папка…',
    images: 'Изображения…',
    pasteImage: 'Вставить изображение',
    promptSnippets: 'Сниппеты подсказок…',
    tipPre: 'Совет: вводи',
    tipPost: 'чтобы ссылаться на файлы в строке.',
    wakingProfile: profile => `Пробуждение ${profile}…`,
    placeholderStarting: 'Запускаю OpenAmer...',
    placeholderReconnecting: 'Соединяюсь с OpenAmer заново…',
    placeholderFollowUp: 'Отправить продолжение',
    newSessionPlaceholders: [
      'Что мы созидаем?',
      'Дайте OpenAmer задачу',
      'Что у вас на уме?',
      'Опишите, что вам нужно',
      'За что примемся?',
      'Спрашивайте что угодно',
      'Начните с цели'
    ],
    followUpPlaceholders: [
      'Отправить уточнение',
      'Добавьте контекста',
      'Уточните просьбу',
      'Что дальше?',
      'Продолжайте',
      'Двигайте дальше',
      'Изменить или продолжить'
    ],
    startVoice: 'Начать голосовой разговор',
    queueMessage: 'Поставить сообщение в очередь',
    steer: 'Направить текущий запуск',
    stop: 'Остановить',
    send: 'Отправить',
    speaking: 'Говорю',
    transcribing: 'Пишетъ',
    thinking: 'Думаетъ',
    muted: 'Заглушенъ',
    listening: 'Слушаетъ',
    muteMic: 'Заглушити микрофонъ',
    unmuteMic: 'Включити микрофонъ',
    stopListening: 'Престати слушати и послати',
    stopShort: 'Стопъ',
    endConversation: 'Пресечь гласный разговоръ',
    endShort: 'Пресечь',
    stopDictation: 'Престати диктовать',
    transcribingDictation: 'Пишетъ диктовку',
    voiceDictation: 'Гласная диктовка',
    speakReplies: 'Читати отвѣты вслухъ',
    stopSpeakingReplies: 'Престати читати отвѣты вслухъ',
    lookupLoading: 'Ищетъ…',
    lookupNoMatches: 'Нѣтъ совпаденій.',
    lookupTry: 'Попытатися',
    lookupOr: 'или',
    commonCommands: 'Обычныя повелѣнія',
    hotkeys: 'Горячія клавиши',
    helpFooter: 'открываетъ полную панель · backspace закрываетъ',
    commandDescs: {
      '/help': 'полный списокъ повелѣній + клавишъ',
      '/clear': 'начати новую сессію',
      '/resume': 'продолжити прежнюю сессію',
      '/details': 'управляй подробностьюю записи беседы',
      '/copy': 'копируй избрание или последнее послание помощника',
      '/quit': 'выйди из OpenAmer'
    },
    queued: count => `${count} Въ чрѣдѣ`,
    queuedPaused: count => `${count} В очереди — приостановлено`,
    attachments: count => `${count} вложение${count === 1 ? '' : 's'}`,
    previewLabel: label => `Просмотр ${label}`,
    couldNotPreview: label => `Не удалось предпросмотрити ${label}`,
    removeAttachment: label => `Удалити ${label}`,
    url: 'URL…',
    snippetsTitle: 'Образцы запросов',
    snippetsDesc: 'Избери начальный запрос, да положишь его в поле ввода.',
    dropFiles: 'Перетащи файлы, да присоединятся',
    dropSession: 'Перетащи, да свяжется сия беседа',
    snippets: {
      codeReview: {
        label: 'Обзор кода',
        description: 'Испытай нынешнее изменение на отступления, упущенные крайние случаи и недостающие испытания.',
        text: 'Моли, обзри сие на ошибки, отступления и недостающие испытания.'
      },
      implementationPlan: {
        label: 'План осуществления',
        description: 'Начерти подход прежде, нежели коснёшися кода, да различие останется целеустремленным.',
        text: 'Моли, сотвори краткий план осуществления прежде, нежели измениши код.'
      },
      explainThis: {
        label: 'Изъясни сіе',
        description: 'Покажи, како избранный кодъ дѣйствуетъ, и укажи главныя файлы.',
        text: 'Молимъ, изъясни, како сіе дѣйствуетъ, и укажи главныя файлы.'
      }
    },
    promptLab: {
      title: 'Лабораторїа подсказокъ',
      description: 'Ищи, обозри по темамъ, или сохрани своя подсказки.',
      searchPlaceholder: 'Найти подсказки',
      saved: 'Сохраненныя подсказки',
      savedEmpty: 'Нетъ ещё сохраненныхъ подсказокъ',
      topicsTitle: 'Темы',
      showLess: 'Показать менѣе',
      showMore: 'Показать болѣе',
      filterAll: 'Всё',
      filterCore: 'OpenAmer',
      filterOwn: 'Мои',
      empty: 'Ни одна подсказка не совпала',
      emptyHint: 'Избери другую тему или очисти поискъ.',
      newPrompt: 'Новая подсказка',
      newPromptTitle: 'Заголовокъ',
      newPromptBody: 'Текстъ подсказки съ [подстановками]',
      savePrompt: 'Сохранить подсказку',
      cancelPrompt: 'Отмѣна',
      bookmark: 'Добавить подсказку въ закладки',
      unsavePrompt: 'Убрать изъ закладокъ',
      removePrompt: 'Удалить подсказку',
      suggestedByCore: 'Предложено OpenAmer',
      createdByYou: 'Создано тобою',
      insertHint: 'кликъ по подсказкѣ вставляетъ еѣ въ редакторъ',
      topics: {
        analyze: 'Анализировать',
        ask: 'Вопрошати',
        assist: 'Помогати',
        followUp: 'Послѣдованіе',
        code: 'Кодъ',
        create: 'Создавати',
        edit: 'Редактировати',
        learn: 'Учитися',
        optimize: 'Оптимизировати',
        personalize: 'Персонализировати',
        prepare: 'Приготовити',
        troubleshoot: 'Диагностировати неполадки'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Сравнити анализъ съ пособіемъ ИИ и ручной анализъ для [цѣли]: сильныя стороны, слѣпыя мѣста, и какой методъ лучшъ въ какомъ случаѣ.',
          title: 'Сравнити ИИ съ ручнымъ анализомъ'
        },
        'compare-options': {
          body: 'Перечислити достоинства и недостатки [варианта А] и [варианта Б] для [проекта] по однимъ и тѣмъ же критеріямъ, затѣмъ рекомендовать одинъ съ причиною.',
          title: 'Взвѣсити варианты А и Б'
        },
        'compare-history': {
          body: 'Сравнити, какъ [проекты или подходы] показали себя за [временной промежутокъ], и извлечь уроки, которые до сихъ поръ примѣнимы.',
          title: 'Сравнити прошлые результаты'
        },
        'summarize-differences': {
          body: 'Свести ключевыя разлѣчія между [инструментомъ 1] и [инструментомъ 2] для [случая употребленія] въ таблицу: возможности, стоимость, усиліе, рискъ.',
          title: 'Свести разлѣчія инструментовъ'
        },
        'root-cause': {
          body: 'Разобрать [симптомъ] и отдѣлить первопричину отъ побочнаго дѣйствія. Для каждой гипотезы назвать проверку, которая ея опровергнетъ.',
          title: 'Отдѣлить причину отъ симптома'
        },
        'measure-claim': {
          body: 'Моё утвержденіе есть [утвержденіе]. Опредѣлить точное измѣреніе, которое докажетъ или опровергнетъ его, затѣмъ выполнить его и сообщить число.',
          title: 'Обратить утвержденіе въ измѣреніе'
        },
        'clarify-scope': {
          body: 'Прежде чѣмъ ты реализуешь [задачу], спроси меня пять вопросовъ, отвѣты на которые наиболѣе измѣнятъ замыселъ.',
          title: 'Уточнить прежде созданія'
        },
        'challenge-assumptions': {
          body: 'Перечисли всякое предположение, еже план сий имать о [area]. Обозначь, яже суть проверены, и яже суть догадки.',
          title: 'Яви сокровенныя предположения'
        },
        'whats-missing': {
          body: 'Чего зде с недостает, да наречем [goal] совершена? Назови недостания в свидениях, испытаниях, писаниях и в обращении с ошибками — каждоя отдельно.',
          title: 'Чего еще недостает'
        },
        'decision-record': {
          body: 'Напиши краткую запись решения о [decision]: обстоятельства, разсмотренныя возможности, избрание, последствия, и что бы его отменило.',
          title: 'Напиши запись решения'
        },
        'second-opinion': {
          body: 'Действуй яко скептический судия [plan or code]. Где бы ты поставил, яко оно преломится первее, и какая есть дешевейшая стража против того?',
          title: 'Ищи мнение другое'
        },
        'plan-my-day': {
          body: 'Упорядочи неделанное дело в проекте сем по действию и избери три вещи, яже мне подобает днесь сотворити, с причиною для каждой.',
          title: 'Устрои мой день'
        },
        'summarize-thread': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Сведи сию нить'
        },
        'draft-reply': {
          body: 'Начертай ответ к [message] моим гласом: кратко, по существу, без украшений. Назови едину вещь, юже мне от них нужно.',
          title: 'Начертай ответ'
        },
        checklist: {
          body: 'Преврати [goal] в упорядоченный список с проверочным шагом на каждый пункт, да ничто не будет помечено совершена без свидений.',
          title: 'Преврати сие в список'
        },
        'meeting-notes': {
          body: 'Преврати сии записки в дела с исполнителем и следующим шагом, потом перечисли, что еще не решено.',
          title: 'Записки в дела'
        },
        'resume-work': {
          body: 'Прочти нынешнее состояние проекта сего и скажи точно, где мы остановихомся, что есть проверено, и единственный следующий шаг.',
          title: 'Продолжи, иде остановихомся'
        },
        'find-open-todos': {
          body: 'Ищи в проекте сем TODO, FIXME и недоделанныя пути кода, потом упорядочи их по опасности, аще оставлены.',
          title: 'Ищи недоделанное'
        },
        'recap-session': {
          body: 'Перескажи последнюю сессию о [topic]: что изменилось на диску, что было только речено, и что еще требует доказательства.',
          title: 'Перескажи последнюю сессию'
        },
        'catch-up-changes': {
          body: 'Покажи ми, что изменилось в сем хранилище с [date or commit], и отдели изменения поведения от переделок и украшений.',
          title: 'Усвѣдити промены'
        },
        'restore-context': {
          body: 'Побудити моє контекстъ за [task] из репозиториї и записей: что делает, как тестируется, и где обычно ломается',
          title: 'Восстановити моє контекстъ'
        },
        'code-review': {
          body: 'Провести ревизию текущего изменения за регрессии, упущенные крайние случаи и отсутствующие тесты. Сообщить результаты по степени тяжести, с указанием файла и строки',
          title: 'Ревизия кода'
        },
        'implementation-plan': {
          body: 'Написати краткий план реализации до изменения кода: файлы, порядок изменений, риски, и как каждый шаг проверяется',
          title: 'План реализации'
        },
        'explain-this': {
          body: 'Объяснить, как это работает и указать ключевые файлы: точку входа, поток данных и непонятную часть',
          title: 'Объяснить этот код'
        },
        'write-tests': {
          body: 'Написать тесты, которые отсутствуют в этом изменении, включая один, который не проходит до исправления. Запустить их и показать вывод',
          title: 'Написать отсутствующие тесты'
        },
        'find-bug': {
          body: 'Найти причину [symptom] происходить. Сформировать одну гипотезу за раз, доказать или опровергнуть измерением, и только потом менять код',
          title: 'Найти ошибку'
        },
        'tighten-diff': {
          body: 'Уменьшить это изменение до минимального диффа, решающего проблему. Перечислить, что оставить и почему',
          title: 'Сохранять дифф малым'
        },
        'scaffold-feature': {
          body: 'Создать [feature] от начала до конца: модель данных, точку входа, тесты и документацию. Назвать каждый созданный файл',
          title: 'Создать функцию'
        },
        'write-readme': {
          body: 'Написать README для этого проекта: что делает, как запустить, как проверить работу и известные ограничения',
          title: 'Написать README'
        },
        'api-endpoint': {
          body: 'Добавить конечную точку для [resource]: маршрут, валидацию, случаи ошибок и тест для каждого случая. Следовать существующим шаблонам',
          title: 'Добавить конечную точку'
        },
        'ui-component': {
          body: 'Собрать [component] с существующими примитивами: состояния загрузки, пустоты, ошибки и полной, плюс доступ с клавиатуры',
          title: 'Собрать UI-компонент'
        },
        'sample-data': {
          body: 'Сгенерировать реалистичные примерные данные для [entity]: 20 строк, показывающих крайние случаи, которые UI должен выдержать',
          title: 'Сгенерировать примерные данные'
        },
        'rename-across': {
          body: 'Переименуй [old name] въ [new name] вездѣ, гдѣ сія употребляется, включая тесты, документацію и конфигурацію. Покажи списокъ прежде чѣмъ редактировать.',
          title: 'Переименование по всему кодовому основанію'
        },
        'extract-function': {
          body: 'Извлеки [block] въ имярекную функцію съ тестомъ. Поведеніе оставь тождественнымъ и объясни, почему имя сія есть правильное.',
          title: 'Извлеченіе функціи'
        },
        'migrate-api': {
          body: 'Переведи [call site] на [new API]. Перечисли всякое различіе въ поведеніи и покрой каждое тестомъ.',
          title: 'Переходъ на новый API'
        },
        'update-deps': {
          body: 'Обнови [dependency] до новѣйшей совместимой версіи, запусти проверки и сообщи, что сломалось, съ диффомъ, который это исправилъ.',
          title: 'Обновленіе зависимостей'
        },
        'format-pass': {
          body: 'Запусти форматтеръ на [path] отдѣльнымъ коммитомъ, дабы слѣдующее истинное измѣненіе было читаемо. Докажи, что диффъ есть только форматированіе.',
          title: 'Проходъ одного лишь форматтера'
        },
        'tour-codebase': {
          body: 'Дай ми проходъ по чтенію сего кодоваго основанія: пять файловъ, которые объясняютъ болѣе всего, въ правильномъ порядкѣ, по одному предложенію на каждый.',
          title: 'Обзоръ кодоваго основанія'
        },
        'teach-concept': {
          body: 'Научи мя [concept], начиная съ того, что уже знаю о [related thing], съ однимъ разобраннымъ примѣромъ и одною ловушкою.',
          title: 'Научи мя сему понятію'
        },
        'trace-dataflow': {
          body: 'Прослѣди [value] отъ того, гдѣ оно входитъ въ систему, до того, гдѣ хранится и выводится. Назови каждыйъ переходъ по файлу и функціи.',
          title: 'Прослѣживаніе потока данныхъ'
        },
        'quiz-me': {
          body: 'Испытай мя по [topic] пятью вопросами, которые становятся труднѣе, а потомъ объясни тѣ, на которые я не отвѣтилъ.',
          title: 'Испытай мя'
        },
        'reading-list': {
          body: 'Дай ми краткій списокъ для чтенія по [topic]: первыми первоисточники, по каждому — что онъ отвѣчаетъ и чего не отвѣчаетъ.',
          title: 'Составь списокъ для чтенія'
        },
        'profile-hotpath': {
          body: 'Профилируй [path or function] и назови три наибольшія расхода съ числами. Ничего не мѣняй, пока измѣреніе не будетъ повторено.',
          title: 'Профилированіе горячего пути'
        },
        'reduce-tokens': {
          body: 'Убавь расходъ токеновъ на [prompt or request] вдвое, не теряя тѣхъ частей, что мѣняютъ отвѣтъ. Покажи до и послѣ.',
          title: 'Уменьши расходъ токеновъ'
        },
        'cache-plan': {
          body: 'Спроектируй кэшъ для [call]: ключъ, инвалидація, рискъ устарѣнія и тестъ, доказывающій, что чтеніе устарѣвшаго не можетъ случиться.',
          title: 'Добави кэш'
        },
        'query-tuning': {
          body: 'Ускори [query] и покажи план до и после. Если план не изменится, скажи сие и остановись.',
          title: 'Настрой запрос'
        },
        'bundle-size': {
          body: 'Объясни, что заставило [bundle] возрасти на [size], и удали сие, не меняя поведения. Докажи разницу в размере.',
          title: 'Уменьши бандл'
        },
        'set-tone': {
          body: 'Отныне отвечай в [tone, e.g. blunt and short]. Код и коммиты оставляй на английском.',
          title: 'Установи тон'
        },
        'set-format': {
          body: 'Отвечай сперва результатом, затем не более трех подтверждающих строк. Без предисловия и без итога в конце.',
          title: 'Установи формат ответа'
        },
        'define-boundaries': {
          body: 'Запомни сии правила для проекта сего: всегда [do this], никогда [do that]. Применяй их, не вопрошая более.',
          title: 'Определи, что делать и чего не делать'
        },
        'remember-context': {
          body: 'Сохрани сие как долговременный контекст: [fact]. Употребляй его в будущих сессиях, не вопрошая.',
          title: 'Запомни сей контекст'
        },
        'explain-my-style': {
          body: 'Прочти мои последние речи и опиши мой стиль работы в пяти пунктах, затем скажи, что тебе следует изменить, чтобы соответствовать ему.',
          title: 'Прочти мой стиль'
        },
        'release-checklist': {
          body: 'Напиши список проверок для выпуска [version]: что проверено, что выпускается, что объявляется и что служит поводом к откату.',
          title: 'Список проверок выпуска'
        },
        'migration-plan': {
          body: 'Напиши план перехода для [change]: порядок шагов, что безопасно запускать дважды и как проверять каждый этап.',
          title: 'План перехода'
        },
        'test-plan': {
          body: 'Напиши план испытаний для [feature]: важные случаи, по одному испытанию на каждый, и какое ты написал бы первым.',
          title: 'План испытаний'
        },
        'risk-register': {
          body: 'Перечисли риски [plan] с вероятностью, влиянием и самым дешевым ранним признаком для каждого.',
          title: 'Реестр рисков'
        },
        'rollback-plan': {
          body: 'Напиши план отката для [change]: точные шаги назад, какие данные должны быть сохранены и как доказать, что откат удался.',
          title: 'План отката'
        },
        'debug-repro': {
          body: 'Створи найменшу репродукцію [bug] і покажи, як вона падає. Не виправляй до надійної репродукції.',
          title: 'Створи репродукцію'
        },
        'read-stacktrace': {
          body: 'Прочитай цей стек-трейс, назви перший кадр, що належить нам, і опиши стан коду в той момент.',
          title: 'Прочитай стек-трейс'
        },
        'flaky-test': {
          body: 'Визнайди, чому [test] є ненайствивим: чи це час, спільний стан або середовище? Звіт про докази, потім виправ причину.',
          title: 'Усправь ненайствиву тест'
        },
        'env-diff': {
          body: 'Порівняй середовище, де [thing] працює, з тим, де вона падає: версії, шляхи, змінні оточення, дозволи.',
          title: 'Порівняй середовища'
        },
        'recover-state': {
          body: 'Цей стан розбитий: [symptom]. Визнач, що ще цілісний, створі резервну копію, потім відремонтуй одним виправним кроком за разом.',
          title: 'Віднови стан'
        }
      }
    }
  },
  updates: {
    applyStatus: {
      noReturn: 'Бэкенд не вернулся. Обновление не завершено — проверьте хост бэкенда.',
      preparing: 'Обновление бэкенда…',
      pulling: 'Бэкенд обновляется…',
      restarting: 'Бэкенд перезапускается для загрузки обновления…',
      notAvailable: 'Обновление для сего бэкенда недоступно.',
      failed: 'Обновление бэкенда не удалось.'
    },
    appErrors: {
      updateLocked:
        'Обновление прервано: другое окно OpenAmer или терминал удерживает установку. Закройте и повторите.',
      updateFailed: 'Обновление не завершено. Не беспокойтесь — ничего не потеряно. Попробуйте снова.'
    },
    stages: {
      idle: 'Уготовлѧѥмсѧ…',
      prepare: 'Уготовлѧѥмсѧ…',
      fetch: 'Съвлачаѥмъ…',
      pull: 'Вмалѣ…',
      pydeps: 'Скончеваѥмъ…',
      update: 'Обновляѥмъ OpenAmer…',
      rebuild: 'Призидаѥмъ приложенїе стола…',
      restart: 'Начинаѥмъ пакы OpenAmer…',
      done: 'Обновленїе скончано',
      manual: 'Обновити отъ твоегѡ терминала',
      guiSkew: 'Обновити приложенїе стола',
      error: 'Обновленїе удержано'
    },
    checking: 'Взыскаѥмъ обновленїя…',
    checkFailedTitle: 'Не возмогохомъ искати обновленїй',
    tryAgain: 'Покуситися пакы',
    notAvailableTitle: 'Обновленїе нѣсть достѫпно',
    unsupportedMessage: 'Сїя версїя OpenAmer не можетъ сама себе обновити изъ внѫтрь приложенїя.',
    connectionRetry: 'Испытай твое съединенїе и иски пакы.',
    latestBody: 'Ты имѣеши послѣднюю версїю.',
    latestBodyBackend: 'Заднѧѧ часть имать послѣднюю версїю.',
    allSetTitle: 'Вьсѧ уготована',
    availableTitle: 'Ново обновленїе достѫпно',
    availableBody: 'Новая версія OpenAmer готова къ установкѣ.',
    availableTitleBackend: 'Доступно обновленіе серверной части',
    availableBodyBackend: 'Новѣйшая версія подключенной серверной части OpenAmer готова къ установкѣ.',
    availableBodyNoChangelog: 'Новѣйшая версія готова. Замѣтки о выпускѣ недоступны для сего типа установки.',
    updateNow: 'Обновить сейчасъ',
    maybeLater: 'Можетъ быть, позже',
    moreChanges: count => `+ ${count} болѣе измѣненій ${count === 1 ? '' : 's'} включено.`,
    manualTitle: 'Обновленіе изъ вашего терминала',
    manualBody:
      'Вы установили OpenAmer изъ командной строки, поэтому обновленія выполняются тамъ же. Вставьте сѣ въ вашъ терминалъ:',
    manualPickedUp: 'OpenAmer подхватитъ новую версію при слѣдующемъ запускѣ.',
    guiSkewTitle: 'Обновить настольное приложеніе',
    guiSkewBody:
      'Серверная часть была обновлена, но пакетъ настольнаго приложенія не измѣнился. Обновите или переустановите настольное приложеніе OpenAmer (вашъ AppImage / .deb / .rpm), чтобы привести его въ соответствіе.',
    copy: 'Копировать',
    copied: 'Скопировано',
    done: 'Готово',
    applyingBody:
      'Обновитель OpenAmer беретъ управление въ свое окно и сам откроет OpenAmer, когда окончитъ. Не открывайте OpenAmer сами, пока идет обновление.',
    applyingBodyBackend:
      'Удаленный бэкенд применяет обновление и перезапустится. OpenAmer сам подключится, когда он вернется.',
    applyingClose: 'Сие окно закроется во время обновления, и OpenAmer откроется сам.',
    errorTitle: 'Обновление не окончилось',
    errorBody: 'Не изыдите — ничто не потеряно. Можете попробовать снова теперь.',
    notNow: 'Не теперь'
  },
  install: {
    stageStates: {
      pending: 'Ожидание',
      running: 'Устанавливается',
      succeeded: 'Готово',
      skipped: 'Пропущено',
      failed: 'Не удалось'
    },
    oneTimeTitle: 'OpenAmer требует однократной установки',
    installCommand: 'Команда установки',
    copyCommand: 'Команда копирования',
    viewDocs: 'Посмотреть документацию установки',
    installTo: 'Установится в',
    retryAfterRun: 'Я запустил — повторите',
    setupChoiceTitle: 'Настроить OpenAmer Desktop',
    setupChoiceDesc:
      'Подключите это приложение к уже запущенному шлюзу OpenAmer, либо установите OpenAmer локально на этом компьютере.',
    connectExistingTitle: 'Подключиться к существующему OpenAmer',
    connectExistingShort: 'Подключить существующий',
    connectExistingDesc:
      'Используйте удалённый бэкенд с токеном сеанса или входом через браузер. Локальная установка не начнётся.',
    installLocalTitle: 'Установить OpenAmer локально',
    unsupportedDesc: platform =>
      `Автоматическая установка при первом запуске еще не доступна на ${platform}. Открой Терминал, выполни команду ниже, а затем перезапусти приложение. Последующие запуски пропустят сей шаг.`,
    installLocalDesc: 'Скачайте OpenAmer, создайте его окружение Python и запустите бэкенд на сем компьютере.',
    localStartUnavailable: 'Локальная установка не могла начаться. Перезапустите OpenAmer Desktop и попробуйте снова.',
    remoteSetupTitle: 'Соединиться с существующим OpenAmer',
    remoteSetupDesc: 'Введите URL вашего шлюза. OpenAmer Desktop определит, нужен ли токен или вход через браузер.',
    remoteUrlTitle: 'URL шлюза',
    remoteUrlDesc: 'Используйте базовый URL шлюза OpenAmer, включая https://, если он удаленный.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Определение аутентификации шлюза...',
    probeError: 'Не удалось достичь сего шлюза OpenAmer.',
    identityProvider: 'ваш поставщик идентичности',
    authTitle: 'Аутентификация',
    authNeedsOauth: provider => `Войди через ${provider}, прежде чем испытывать сей шлюз.`,
    authSignedIn: 'Браузерноѥ вхожденіѥ совершено.',
    connected: 'Сопрѧжено',
    signIn: 'Вниди',
    signInWith: provider => `Вниди съ ${provider}`,
    enterUrlFirst: 'Прежде введи URL шлюза.',
    signInIncomplete: 'Окно вхожденія затворися прежде, нежели совершено бысть удостовѣреніѥ.',
    tokenTitle: 'Токенъ сеанса',
    tokenDesc: 'Встави токенъ сеанса изъ файла .env удаленнаго шлюза.',
    pasteSessionToken: 'Встави токенъ сеанса',
    incompleteSignInTest: 'Прежде испыта́нія сего шлюза, требуѥтся внидти.',
    incompleteTokenTest: 'Прежде испыта́нія сего шлюза, введи токенъ сеанса.',
    testConnection: 'Испытати соединеніѥ',
    testSucceeded: (baseUrl, version) => `Сопряжено съ ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Приложити и возсоединити',
    backToSetup: 'Назадъ',
    failedTitle: 'Установленіѥ не удалось',
    settingUpTitle: 'Настроити OpenAmer Agent',
    finishingTitle: 'Завершающѥ',
    failedDesc:
      'Единъ изъ шаговъ установки не удался. Въ Windows сіе можетъ быти, аще иноѥ приложеніѥ OpenAmer CLI или настольное приложеніѥ запущено. Останови вся приложенія OpenAmer, яже запущены, и паки испытай. Подробности ниже или журналъ настольнаго приложенія содержатъ полный ходъ.',
    activeDesc:
      'Сіе настройка единою творится. Установщикъ OpenAmer загружаетъ зависимости и настраиваетъ твою машину. При послѣдующихъ запускахъ сей шагъ будетъ пропущенъ.',
    progress: (completed, total) => `Завершено ${completed} изъ ${total} шаговъ`,
    currentStage: stage => ` — нынѣ: ${stage}`,
    fetchingManifest: 'Получаемъ манифестъ установщика...',
    error: 'Ошибка',
    hideOutput: 'Скрыти выводъ установщика',
    showOutput: 'Покажи изводъ на инсталатора',
    lines: count => `${count} ред${count === 1 ? '' : 's'}`,
    noOutput: 'Още нѣма изводъ.',
    cancelling: 'Отмѣнявамъ...',
    cancelInstall: 'Отмѣни инсталацията',
    transcriptSaved: 'Пълниятъ преписъ е спасенъ въ',
    copiedOutput: 'Копирано!',
    copyOutput: 'Копирай извода',
    reloadRetry: 'Презареди и опитай пак'
  },
  onboarding: {
    headerTitle: 'Устроим тебе с Агентом OpenAmer',
    headerDesc: 'Свяжи поставщика модели, чтобы начать разговор. Большинство вариантов — один щелчок',
    preparingInstall: 'OpenAmer завершает установку. Обычно занимает менее минуты при первом запуске',
    starting: 'Запускаем OpenAmer…',
    lookingUpProviders: 'Ищем поставщиков…',
    collapse: 'Свернуть',
    otherProviders: 'Другие поставщики',
    haveApiKey: 'У меня есть ключ API',
    chooseLater: 'Выберу поставщика позже',
    recommended: 'Рекомендовано',
    connected: 'Подключено',
    featuredPitch: 'Одна подписка, 300+ моделей frontier — рекомендованный способ запуска OpenAmer',
    fireworksPitch: 'Прямой API модели — модели frontier, размещённые Fireworks',
    openRouterPitch: 'Один ключ, сотни моделей — надёжный вариант по умолчанию',
    apiKeyOptions: {
      fireworks: {
        short: 'прямой API модели',
        description: 'Прямой доступ к моделям, размещённым Fireworks AI'
      },
      openrouter: {
        short: 'один ключ, много моделей',
        description: 'Размещает сотни моделей за одним ключом. Хороший вариант по умолчанию для новых установок'
      },
      openai: {
        short: 'Модели класса GPT',
        description: 'Прямой доступ к моделям OpenAI'
      },
      gemini: {
        short: 'Модели Gemini',
        description: 'Прякъ достѣпъ до моделите на Google Gemini.'
      },
      xai: {
        short: 'Модели Grok',
        description: 'Прякъ достѣпъ до моделите на xAI Grok.'
      },
      local: {
        short: 'собственъ хостъ',
        description:
          'Насочи OpenAmer къмъ мѣстенъ или самостоятелно хостванъ крайенъ пунктъ, съвместимъ със OpenAI (vLLM, llama.cpp, Ollama и т. н.).'
      }
    },
    backToSignIn: 'Обратно къмъ входъ',
    getKey: 'Вземи ключъ',
    replaceCurrent: 'Замѣни текущата стойность',
    pasteApiKey: 'Постави ключа на API',
    localApiKeyPlaceholder: 'Ключъ на API (незадължителенъ — само ако крайният пунктъ го изисква)',
    couldNotSave: 'Не можа да спася удостовѣрението.',
    connecting: 'Свързвамъ се',
    update: 'Обнови',
    flowSubtitles: {
      pkce: 'Отваря браузъра ти за входъ, следъ което продължава тукъ',
      device_code: 'Отваря страница за потвърждение въ браузъра ти — OpenAmer се свързва самъ',
      external: 'Войди единожде въ терминалѣ своемъ, потомъ возвратися къ бесѣдѣ'
    },
    startingSignIn: provider => `Начало входа для ${provider}...`,
    verifyingCode: provider => `Проверка кода через ${provider}...`,
    connectedProvider: provider => `${provider} соединено`,
    connectedPicking: provider => `${provider} соединено. Избираемъ модель по умолчанію...`,
    signInFailed: 'Входъ не удасться. Попытайся паки.',
    pickDifferentProvider: 'Избери иного посредника',
    signInWith: provider => `Войти через ${provider}`,
    openedBrowser: provider => `Мы открыли ${provider} въ твоем браузере.`,
    authorizeThere: 'Разрѣши OpenAmer тамо.',
    copyAuthCode: 'Скопируй кодъ разрѣшенія и вставь его ниже.',
    pasteAuthCode: 'Вставь кодъ разрѣшенія',
    reopenAuthPage: 'Открой вновь страницу разрѣшенія',
    autoBrowser: provider =>
      `Мы открыли ${provider} въ твоем браузере. Авторизуй OpenAmer там, и ты будешь соединен автоматически — ничего копировать или вставлять не нужно.`,
    reopenSignInPage: 'Открой вновь страницу входа',
    waitingAuthorize: 'Ожидается, дондеже ты разрѣшиши...',
    externalPending: provider =>
      `${provider} входитъ чрезъ свою CLI. Выполните сїю команду въ терминалѣ, потомъ вернитесь и изберите «Я вошелъ»:`,
    signedIn: 'Я вхожу',
    deviceCodeOpened: provider => `Мы открыли ${provider} въ твоем браузере. Введи там сей код:`,
    reopenVerification: 'Открой вновь страницу провѣрки',
    copy: 'Скопируй',
    defaultModel: 'Модель по умолчанию',
    freeTier: 'Ступень безплатная',
    pro: 'Про',
    free: 'Даром',
    price: (input, output) => `${input} входъ / ${output} исходъ за Мтокъ`,
    change: 'Измѣнити',
    startChatting: 'Начати',
    docs: provider => `${provider} документы`
  },
  shell: {
    modelOptions: {
      noOptions: 'Нема опций за тъ моделъ',
      options: 'Опции',
      thinking: 'Думати',
      fast: 'Быстрый',
      effort: 'Усилие',
      minimal: 'Минимальный',
      low: 'Низкий',
      medium: 'Средний',
      high: 'Высокий',
      xhigh: 'Очень высокий',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Обновление опций модели не удалось',
      fastFailed: 'Обновление быстрого режима не удалось'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Подключено',
      connecting: 'Подключение',
      offline: 'Оффлайн',
      inferenceReady: 'Инференс готов',
      inferenceNotReady: 'Инференс не готов',
      checkingInference: 'Проверка на извода',
      disconnected: 'Отключено',
      openSystem: 'Открыти системну панель',
      connection: label => `Соединение: ${label}`,
      recentActivity: 'Недавна дейност',
      viewAllLogs: 'Витити вси логове →',
      messagingPlatforms: 'Платформи за съобщения'
    },
    statusbar: {
      hideTerminal: 'Скриј терминал',
      gateway: 'Врата',
      gatewayReady: 'готов',
      gatewayNeedsSetup: 'необходно наладити',
      gatewayChecking: 'проверяю',
      gatewayConnecting: 'соединяю',
      gatewayOffline: 'не в сети',
      gatewayRestarting: 'перезапускаю…',
      gatewayTitle: 'Станъ OpenAmer инференцовъ вратъ',
      agents: 'агенти',
      closeAgents: 'закрыть агенти',
      openAgents: 'открыть агенти',
      cron: 'крон',
      openCron: 'открыть кроновые задания',
      webhooks: 'вебхуки',
      openWebhooks: 'открыть вебхуки',
      starmap: 'графъ памяти',
      openStarmap: 'открыть графъ памяти',
      turnRunning: 'запущено',
      currentTurnElapsed: 'текущая очередь прошла',
      openModelPicker: 'Отвори избор модели',
      modelPinned: 'прикреплено тобою; новые беседы используют это вместо настройки по умолчанию',
      contextUsage: 'Контекст употребл.',
      contextUsagePanel: {
        categories: {
          conversation: 'Разговор',
          memory: 'Память',
          rules: 'Правила',
          skills: 'Умения',
          subagent_definitions: 'Определения подагентов',
          system_prompt: 'Системный запрос',
          tool_definitions: 'Определения инструментов',
          mcp: 'MCP'
        },
        empty: 'Нетъ дань контекста',
        loading: 'Загружаю разбивку…',
        title: 'Контекст употребл.',
        percentFull: percent => `${percent}% исполнено`,
        tokenSummary: (used, max) => `${used} / ${max} Знаковъ`
      },
      openContextUsage: 'Открыть разбивку употребл. контекста',
      session: 'Сессия',
      runtimeSessionElapsed: 'Время сессии прошло',
      yoloOn:
        'YOLO включено — автоодобрение опасных команд. Нажмите, чтобы выключить. Shift+click переключает глобально.',
      yoloOff: 'YOLO выключено — нажмите, чтобы автоодобрить опасные команды. Shift+click переключает глобально.',
      modelNone: 'нет',
      noModel: 'нет модели',
      switchModel: 'Переключить модель',
      unknown: 'неизвестно',
      restart: 'Рестартиране',
      update: 'Обновяване',
      updateInProgress: 'Обновяването е в ход',
      commitsBehind: (count, branch) => `${count} комит${count === 1 ? '' : 's'} зад ${branch}`,
      desktopVersion: version => `OpenAmer Настольный v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Удаленно: ${host}`,
      connectionCloud: host => `Облако: ${host}`,
      connectionCloudTooltip: host => `Соединено съ OpenAmer Cloud на ${host} · нажми для управления`,
      connectionSshTooltip: host => `Соединено по SSH съ ${host} · нажми для управления`,
      connectionRemoteTooltip: host => `Соединено съ удаленным бэкендом ${host} · нажми для управления`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммитъ ${sha}`,
      branch: branch => `вѣтвь ${branch}`,
      closeCommandCenter: 'Закрыть Командный центр',
      openCommandCenter: 'Открыть Командный центр',
      showTerminal: 'Показать терминал',
      subagents: count => `${count} подъагентъ${count === 1 ? '' : 's'}`,
      failed: count => `${count} не успѣ`,
      running: count => `${count} течетъ`,
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    windowControls: 'Управленія окна',
    paneControls: 'Управленія панели',
    appControls: 'Управленія приложенія',
    modelMenu: {
      search: 'Искати модели',
      noModels: 'Модели не найдени',
      editModels: 'Редактирати модели…',
      refreshModels: 'Обновити модели',
      fast: 'Быстро'
    },
    approvalMode: {
      title: 'Режим на одобрение',
      ariaLabel: mode => `Режим на одобрение: ${mode}`,
      manual: 'Ръчно',
      manualDescription: 'Питати преди действия, изискващи одобрение',
      smart: 'Умно',
      smartDescription: 'Автоматично оценявати действията и питати, когато е нужно',
      off: 'Изключено',
      offDescription: 'Работи без искания за одобрение'
    }
  },
  rightSidebar: {
    aria: 'Правая боковая панель',
    panelsAria: 'Панели правой боковой панели',
    files: 'Файловая система',
    terminal: 'Терминал',
    noFolderSelected: 'Папка не выбрана',
    changeCwdTitle: 'Измени рабочий каталог',
    remotePickerTitle: 'Выбери удалённую папку',
    remotePickerDescription: 'Просматривай папки на подключённом сервере.',
    remotePickerSelect: 'Выбери папку',
    openFolder: 'Открой папку',
    refreshTree: 'Обнови дерево',
    collapseAll: 'Сверни все папки',
    previewUnavailable: 'Предпросмотр недоступен',
    noProjectTitle: 'Нет проекта',
    noProjectBody: 'Открой проект, чтобы просматривать его файлы и проверять изменения.',
    noProjectOpen: 'Проект не открыт',
    noDiffs: 'Нет различий',
    unreadableTitle: 'Нечитаемый',
    emptyTitle: 'Пустъ',
    emptyBody: 'Това папка пуста.',
    treeErrorTitle: 'Ошибка в дрѣве',
    treeErrorBody: 'Дерево файлов обошло ошибку при отображении этой папки.',
    tryAgain: 'Попробуй снова',
    loadingTree: 'Загружаю дрѣво файлов',
    loadingFiles: 'Загружаю файлы',
    terminalHide: 'Спрятать терминал',
    terminalsAria: 'Терминалы',
    terminalNew: 'Новый терминал',
    terminalCloseOthers: 'Закрыть остальные',
    terminalCloseAll: 'Закрыть все',
    addToChat: 'Добавить в чат',
    folderTip: cwd => `${cwd} — нажми, да измѣниши папку`,
    couldNotPreview: path => `Не можно предзрѣти ${path}`,
    unreadableBody: error => `Не можно прочести сїю папку (${error}).`
  },
  preview: {
    tab: 'Предпросмотр',
    closeOthers: 'Закрыть остальные',
    closeToRight: 'Закрыть справа',
    closeAll: 'Закрыть все',
    closePane: 'Закрыть панель предпросмотра',
    loading: 'Загружаю предпросмотр',
    unavailable: 'Предпросмотр недоступен',
    closeTab: label => `Затвори ${label}`,
    opening: 'Открывается...',
    hide: 'Скрыти',
    openPreview: 'Открыть предпросмотр',
    openInBrowser: 'Открыть в браузере',
    linkHint: '⌘/Ctrl-клик для панели предпросмотра',
    sourceLineTitle: 'Клик для выбора · shift-клик для расширения · перетащить в композитор',
    source: 'ИСТОЧНИК',
    renderedPreview: 'ПРЕДПРОСМОТР',
    diff: 'РАЗЛИЧИЕ',
    unknownSize: 'неизвестный размер',
    binaryTitle: 'Сие походит на двоичный файл',
    binaryBody: label => `Предзрѣнїе ${label} можетъ показати нечтомый текстъ.`,
    largeTitle: 'Сей файл велик',
    largeBody: (label, size) => `${label} есть ${size}. OpenAmer покажет только первые 512 КБ.`,
    previewAnyway: 'Предпросмотреть вопреки',
    truncated: 'Показываются первые 512 КБ.',
    noInlineTitle: 'Нет встроенного предпросмотра',
    noInlineBody: mimeType => `${mimeType || 'This file type'} всё ещё может быть приложен в качестве контекста.`,
    edit: 'Редактировать',
    editing: 'Редактирование',
    unsavedChanges: 'Несохраненные изменения',
    saveFailed: message => `Не удалось сохранить: ${message}`,
    diskChangedTitle: 'Файл изменен на диске',
    diskChangedBody:
      'Сий файл измѣнися, понеже ты его открылъ. Перезапиши его твоимъ изданіемъ, или отвержи твои правки и перезагрузи?',
    overwrite: 'Перезаписати',
    discardReload: 'Отвергнути и перезагрузити',
    console: {
      deselect: 'Отмѣнити выборъ записи',
      select: 'Избрать запись',
      copyFailed: 'Не удасться скопировати выводъ консоли',
      copyEntry: 'Скопировати сію запись',
      sendEntry: 'Послати сію запись въ чатъ',
      messages: count => `${count} сообщений консоли`,
      resize: 'Измѣнити размѣръ консоли предпросмотра',
      title: 'Консоль предпросмотра',
      selected: count => `${count} выбрано`,
      sendToChat: 'Послати въ чатъ',
      copySelected: 'Скопировати избранное въ буферъ',
      copyAll: 'Скопировати всё въ буферъ',
      copy: 'Скопировати',
      clear: 'Очистити',
      empty: 'Пока нѣтъ сообщеній консоли.',
      promptHeader: 'Консоль предпросмотра:',
      sentTitle: 'Послано въ чатъ',
      sentMessage: count => `${count} запись журнала ${count === 1 ? 'y' : 'ies'} добавлена въ редакторъ`
    },
    web: {
      appFailedToBoot: 'Предпросмотровое приложеніе не запустися',
      serverNotFound: 'Серверъ не найденъ',
      failedToLoad: 'Предпросмотръ не загрузися',
      tryAgain: 'Попытайся паки',
      restarting: 'OpenAmer перезапущается...',
      askRestart: 'Проси OpenAmer перезапустити сервер',
      lookingRestart: taskId => `OpenAmer ищет сервер предпросмотра для перезапуска (${taskId})`,
      restartingTitle: 'Перезапускъ сервера предпросмотра',
      restartingMessage: 'OpenAmer трудится втайне. Наблюдай консоль предпросмотра о ходе дѣла.',
      startRestartFailed: message => `Не удалось начать перезапуск сервера: ${message}`,
      restartFailed: 'Перезапускъ сервера не удастся',
      hideConsole: 'Скрыти консоль предпросмотра',
      showConsole: 'Показати консоль предпросмотра',
      hideDevTools: 'Скрыти DevTools предпросмотра',
      openDevTools: 'Открыти DevTools предпросмотра',
      finishedRestarting: message =>
        `OpenAmer завершил перезапуск сервера предпросмотра${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Перезапуск сервера не удался: ${message}`,
      unknownError: 'неизвѣстная ошибка',
      restartedTitle: 'Серверъ предпросмотра перезапущенъ',
      reloadingNow: 'Нынѣ перезагружается предпросмотръ.',
      restartFailedTitle: 'Перезапускъ предпросмотра не удастся',
      restartFailedMessage: 'OpenAmer не возможно перезапустити серверъ.',
      stillWorking:
        'OpenAmer еще трудится, но результата перезапуска еще не пришелъ. Команда сервера можетъ работати на переднемъ планѣ.',
      workspaceReloading: 'Рабочее мѣсто измѣнилось, перезагружается предпросмотръ',
      fileChanged: url => `Файл изменён, перезагрузка предпросмотра: ${url}`,
      filesChanged: (count, url) => `${count} изменений файлов, перезагрузка предпросмотра: ${url}`,
      watchFailed: message => `Не можаше смотрити файлъ прѣдъзрѣниꙗ: ${message}`,
      moduleMimeDescription:
        'Модульныя скрипты подаются невѣрнымъ типом MIME. Обычно сіе значитъ, что статическій файловый серверъ подаетъ приложеніе Vite/React вмѣсто сервера разработки проекта.',
      loadFailedConsole: (code, message) => `Възложениѥ не успѣ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Страница прѣдъзрѣниꙗ недостижима.',
      openTarget: url => `Отврѣти ${url}`,
      fallbackTitle: 'Прѣдъзрѣние'
    }
  },
  assistant: {
    thread: {
      branchNewChat: 'Раздѣлити в новом разговорѣ',
      dismissError: 'Отменити грешку',
      readAloudFailed: 'Чтение вслух неуспешно',
      preparingAudio: 'Подготовка аудио...',
      stopReading: 'Прекрати чтение',
      readAloud: 'Читать вслух',
      editMessage: 'Редактировать сообщение',
      expandMessage: 'Развернуть сообщение',
      scrollToBottom: 'Прокрутить до низа',
      stop: 'Стоп',
      restorePrevious: 'Восстановить предыдущий контрольный пункт',
      restoreCheckpoint: 'Восстановить контрольный пункт',
      restoreFromHere: 'Восстановить контрольный пункт — повторить с этой подсказки',
      restoreTitle: 'Восстановить до этого контрольного пункта?',
      restoreBody: 'Всё после этой подсказки удалено из беседы, и подсказка запускается снова отсюда.',
      restoreConfirm: 'Восстановить и повторить',
      restoreNext: 'Восстановить следующий контрольный пункт',
      goForward: 'Идти вперёд',
      sendEdited: 'Отправить отредактированное сообщение',
      attachingFile: 'Прикрепление…',
      loadingSession: 'Загрузка сессии',
      showEarlier: 'Показать прежния сообщения',
      loadingResponse: 'OpenAmer загружает ответ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Думает',
      today: time => `Днѣсь, ${time}`,
      yesterday: time => `Вчера, ${time}`,
      copy: 'Копировати',
      refresh: 'Обновити',
      moreActions: 'Болѣе дѣйствій'
    },
    clarify: {
      lateAnswerTip: 'Составити ответъ как следующее сообщение',
      lateAnswerHint: 'Запросъ не ждётъ. Выберите опцию, чтобы составить как ответъ последующий',
      notReady: 'Запросъ уточненія еще не готовъ',
      gatewayDisconnected: 'Шлюзъ OpenAmer не соединенъ',
      sendFailed: 'Не удалось отправить отвѣтъ на уточненіе',
      loadingQuestion: 'Загружается вопросъ…',
      other: 'Иное (впишите вашъ отвѣтъ)',
      placeholder: 'Впишите вашъ отвѣтъ…',
      skip: 'Пропустити',
      skipped: 'Пропущено',
      continueLabel: 'Продолжити',
      lateAnswer: (question, choice) => `О: "${question}" — мои отвѣтъ: ${choice}`
    },
    tool: {
      code: 'Кодъ',
      copyCode: 'Копировать кода',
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
      rawResponse: 'Сырой ответ',
      copyActivity: 'Копировать активность',
      recoveredOne: 'Восстановлено после 1 неудачного шага',
      failedOne: '1 шаг неудачен',
      statusRunning: 'Запущено',
      statusError: 'Ошибка',
      titles: {
        read_file: {
          done: 'Прочести писанїе',
          pending: 'Читаетъ писанїе',
          pendingAction: 'Читаетъ'
        },
        search_files: {
          done: 'Искана писанїя',
          pending: 'Ищетъ писанїя',
          pendingAction: 'Ищетъ'
        },
        session_search_recall: {
          done: 'Искана исторїа сѣданїй',
          pending: 'Ищетъ исторїю сѣданїй',
          pendingAction: 'Ищетъ'
        },
        terminal: {
          done: 'Исполнено повелѣнїе',
          pending: 'Исполняетъ повелѣнїе',
          pendingAction: 'Исполняетъ'
        },
        todo: {
          done: 'Обновлена дѣла',
          pending: 'Обновляетъ дѣла',
          pendingAction: 'Обновляетъ'
        },
        vision_analyze: {
          done: 'Разсмотрѣнъ образъ',
          pending: 'Разсматриваетъ образъ',
          pendingAction: 'Разсматриваетъ'
        },
        web_extract: {
          done: 'Прочести страницу',
          pending: 'Читаетъ страницу',
          pendingAction: 'Читаетъ'
        },
        web_search: {
          done: 'Искана сѣть',
          pending: 'Ищетъ сѣть',
          pendingAction: 'Ищетъ'
        },
        write_file: {
          done: 'Измѣнено писанїе',
          pending: 'Измѣняетъ писанїе',
          pendingAction: 'Измѣняетъ'
        },
        browser_click: {
          done: 'Нажатъ елементъ страницы',
          pending: 'Нажиманіе елемента страницы',
          pendingAction: 'Нажиманіе'
        },
        browser_fill: {
          done: 'Напълнено поле формы',
          pending: 'Напълняніе поля формы',
          pendingAction: 'Напълняніе'
        },
        browser_navigate: {
          done: 'Отвръзена страница',
          pending: 'Отвръзаніе страницы',
          pendingAction: 'Отвръзаніе'
        },
        browser_snapshot: {
          done: 'Възятъ снимокъ страницы',
          pending: 'Възиманіе снимка страницы',
          pendingAction: 'Възиманіе'
        },
        browser_take_screenshot: {
          done: 'Възятъ снимокъ екрана',
          pending: 'Възиманіе снимка екрана',
          pendingAction: 'Възиманіе'
        },
        browser_type: {
          done: 'Написано на страницѣ',
          pending: 'Писаніе на страницѣ',
          pendingAction: 'Писаніе'
        },
        clarify: {
          done: 'Поставленъ въпросъ',
          pending: 'Поставленіе въпроса',
          pendingAction: 'Поставленіе'
        },
        cronjob: {
          done: 'Кронъ работа',
          pending: 'Назначеніе Кронъ работы',
          pendingAction: 'Назначеніе'
        },
        edit_file: {
          done: 'Исправленъ файлъ',
          pending: 'Правление файла',
          pendingAction: 'Правление'
        },
        execute_code: {
          done: 'Запуск кода',
          pending: 'Скриптование',
          pendingAction: 'Скриптование'
        },
        image_generate: {
          done: 'Создан образ',
          pending: 'Создание образа',
          pendingAction: 'Создание'
        },
        list_files: {
          done: 'Список файлов',
          pending: 'Перечисление файлов',
          pendingAction: 'Перечисление'
        },
        patch: {
          done: 'Исправленный файл',
          pending: 'Исправление файла',
          pendingAction: 'Исправление'
        }
      },
      recoveredMany: count => `Възстановлено по ${count} неоуспѣшныхъ стопахъ`,
      failedMany: count => `${count} степени не успѣша`,
      statusRecovered: 'Восстановлено',
      statusDone: 'Готово',
      actions: {
        read: 'Прочитано',
        reading: 'Чтеніе',
        opened: 'Открыто',
        opening: 'Открытіе',
        failedToOpen: 'Не удалось открыть',
        searched: 'Обыскано',
        searching: 'Поискъ',
        ran: 'Выполнено',
        running: 'Выполняется',
        ranCode: 'Выполненъ кодъ',
        runningCode: 'Скриптованіе'
      },
      prefixes: {
        browser: 'Обозрѣватель',
        web: 'Вебъ'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Творитсѧ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Творитсѧ ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'Шлюзъ OpenAmer не соединенъ',
      sendFailed: 'Не удалось отправить отвѣтъ на одобреніе',
      run: 'Запустити',
      command: 'Команда',
      moreOptions: 'Болѣе вариантовъ одобренія',
      allowSession: 'Дозволити сію сессію',
      alwaysAllowMenu: 'Всегда дозволять…',
      jumpToApproval: 'Требуется одобреніе',
      reject: 'Отклонити',
      alwaysTitle: 'Всегда дозволити сію команду?',
      alwaysDescription: pattern =>
        `Сіе добавитъ шаблонъ «${pattern}» въ постоянный вашъ списокъ дозволеннаго (~/.openamer/config.yaml). OpenAmer болѣе не спроситъ о командахъ, подобныхъ сіей, — ни въ сіей сессіи, ни въ какой-либо будущей.`,
      alwaysAllow: 'Всегда дозволити'
    }
  },
  desktop: {
    noClipboardImage: 'Слика не в буфере обмена',
    clipboardPasteFailed: 'Вставка из буфера обмена не удалась',
    dropFiles: 'Пусти файлы',
    handoff: {
      pickPlatform: 'Выбери место',
      timedOut: 'Время ожидания шлюза истекло. Работает ли `openamer gateway`?',
      success: platform => `Прѣдано ${platform}. Продлъжи здѣ когда хощеши.`,
      systemNote: platform => `↻ Прѣдано ${platform} — продлъжи здѣ когда хощеши.`,
      failed: error => `Прѣданиѥ не успѣ: ${error}`
    },
    audioReadFailed: 'Не возможе прочести записаное слышанїе',
    sessionUnavailable: 'Сѣданїе недоступно',
    createSessionFailed: 'Не возможе създати новое сѣданїе',
    promptFailed: 'Вопросъ не успѣ',
    providerCredentialRequired: 'Приложи вѣру поставьника прѣжде посланиꙗ пьрвѧѧ вѣсти.',
    emptySlashCommand: 'Праздьно повелѣниѥ съ косою',
    desktopCommands: 'Повелѣниꙗ стола',
    yoloArmed: 'YOLO въоруженъ за сиѭ бесѣдѫ',
    yoloOff: 'YOLO отъключено',
    yoloToggleFailed: 'Не могѫ прѣключити YOLO',
    unknownProfile: 'Непознанъ образъ',
    setProfileFailed: 'Не постави сѧ образъ',
    sttDisabled: 'Глаголъ въ писмѧ отъключенъ ѥстъ въ уставѣхъ.',
    stopFailed: 'Не успѣ стати',
    regenerateFailed: 'Пакꙑ родити не успѣ',
    editFailed: 'Исправити не успѣ',
    resumeFailed: 'Продлъжити не успѣ',
    resumeStrandedTitle: 'Не можаше отврѣти сиѥ сѣданиѥ',
    resumeStrandedBody:
      'Съвѧзь къ сему сѣданиѭ не успѣ, и самодѣиствьнꙑѧ пакꙑ отъпадошѧ. Виждь, аще врата дѣиствꙋѭтъ, и пакꙑ искꙋси.',
    resumeRetry: 'Пакꙑ искꙋси',
    nothingToBranch: 'Нѣсть чьто вѣтвити',
    branchNeedsChat: 'Начьни или продлъжи бесѣдѫ прѣжде вѣтвлѥниꙗ.',
    sessionBusy: 'Сѣданиѥ занѧто',
    branchStopCurrent: 'Остави нꙑнѣшьнее течениѥ прѣжде вѣтвлѥниꙗ сеѩ бесѣдꙑ.',
    branchNoText: 'Си вѣсть не имать писмене, отъ негоже вѣтвити.',
    branchFailed: 'Вѣтвлѥниѥ не успѣ',
    deleteFailed: 'Истреблѥниѥ не успѣ',
    archived: 'Въ архивѣ',
    archiveFailed: 'Въ архивъ положити не успѣ',
    cwdChangeFailed: 'Прѣмѣна работнаго дома не успѣ',
    cwdStagedTitle: 'Работъ домъ уготованъ',
    cwdStagedMessage: 'Начьни пакꙑ заднѫѭ часть стола, да приложиши измѣнѥниꙗ cwd къ сему дѣиствꙋющемꙋ сѣданиѭ.',
    modelSwitchFailed: 'Прѣмѣна образьца не успѣ',
    sessionExported: 'Сѣданиѥ изнесено',
    sessionExportFailed: 'Не можаше изнести сѣданиѥ',
    imageSaved: 'Образъ съхраненъ',
    downloadStarted: 'Приѧтиѥ начѧто',
    restartToUseSaveImage: 'Начьни пакꙑ OpenAmer Столъ, да полꙋчиши Съхранити образъ.',
    restartToSaveImages: 'Начьни пакꙑ OpenAmer Столъ, да съхраниши образꙑ.',
    imageDownloadFailed: 'Приѧтиѥ образа не успѣ',
    openImage: 'Отвръзи образъ',
    downloadImage: 'Приими образъ',
    savingImage: 'Съхранѥниѥ образа',
    skillCommandsAvailable: count => `Ѻбразовъ повелѣній ${count} суть наличны.`,
    warningLine: message => `предупрежденіе: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} на сіе собесѣдованіе`,
    yoloTitle: 'Ѥдиною живеши',
    profileStatus: current =>
      `Образецъ: ${current}. Употребите /profile <имѧ> или избраніе «Новое собесѣдованіе», да начнете бесѣду во иномъ образцѣ.`,
    noProfileNamed: (target, available) => `Нѣтъ образца съ именемъ «${target}». Наличны: ${available}`,
    newChatsProfile: name => `Новыя бесѣды начнутсѧ въ образцѣ ${name}.`,
    branchTitle: n => `Начьртаниѥ: Вѣтвь #${n}`,
    imagePreviewFailed: 'Не удалось предпросмотреть образ',
    imageAttach: 'Прикрепление образа',
    imageWriteFailed: 'Не удалось записать образ на диск.',
    imageAttachFailed: 'Не удалось прикрепить изображение',
    attachImages: 'Прикрепить изображения',
    clipboard: 'Буфер обмена'
  },
  errors: {
    genericFailure: 'Что-то пошло не так',
    boundaryTitle: 'Что-то сломалось в интерфейсе',
    boundaryDesc: 'Вид столкнулся с неожиданной ошибкой. Ваши беседы и настройки в безопасности.',
    reloadWindow: 'Перезагрузить окно',
    openLogs: 'Открыть журналы'
  },
  ui: {
    search: {
      clear: 'Очистить поиск'
    },
    pagination: {
      label: 'Пагинация',
      previous: 'Пред',
      previousAria: 'Перейти к предыдущей странице',
      next: 'След',
      nextAria: 'Перейти к следующей странице'
    },
    sidebar: {
      title: 'Боковая панель',
      description: 'Показывает мобильную боковую панель.',
      toggle: 'Переключить боковую панель'
    }
  },
  statusStack: {
    coding: {
      noChanges: 'Нѣсть измѣненїй',
      notRepo: 'Нѣсть хранилища git',
      noDiff: 'Нѣсть разнствїя показати',
      scopeUncommitted: 'Не съвръшено',
      scopeBranch: 'Вѣтвь',
      scopeLastTurn: 'Послѣднїй ходъ',
      commit: 'Съвръшити',
      commitAndPush: 'Съвръшити и изнести',
      generateCommitMessage: 'Сътворити посланїе съвръшенїя',
      stopGenerating: 'Престати творити',
      createPr: 'Сътворити PR',
      openPr: 'Отврѣсти PR',
      ghMissing: 'Поставити GitHub CLI (gh) и внити, да отвръзеши PR',
      agentShip: 'Просити OpenAmer отврѣсти PR',
      agentShipPrompt:
        'Съглядати нынѣшнїя измѣненїя, съвръшити я съ яснымъ посланїемъ conventional-commit, изнести вѣтвь и отврѣсти PR.',
      newBranch: 'Нова вѣтвь',
      worktrees: 'Древа дѣлъ',
      title: 'Древо трудовъ',
      noBranch: 'Нѣсть вѣтви',
      detached: 'Отрѣшено',
      clean: 'Чисто',
      changed: count => `${count} измѣнено`,
      ahead: count => `${count} впереди`,
      behind: count => `${count} позади`,
      review: 'Разсмотри',
      close: 'Затвори',
      openChanges: 'Отверзи измѣненія',
      openFile: 'Отверзи файлъ',
      stage: 'Уготови',
      unstage: 'Отстави',
      stageAll: 'Уготови вся',
      viewAsTree: 'Видъ въ видѣ древа',
      viewAsList: 'Видъ въ видѣ списка',
      revert: 'Возвратити',
      revertAll: 'Возвратити вси',
      revertConfirm:
        'Отбросить измѣненія въ семъ файлѣ и возвратить его въ состояніе, зафиксированное въ репозиторіи? Это не можетъ быть отмѣнено.',
      revertAllConfirm:
        'Отбросить всѣ измѣненія и возвратить файлы въ состояніе, зафиксированное въ репозиторіи? Это не можетъ быть отмѣнено.',
      staged: 'Приготовлено',
      commitPlaceholder: 'Сообщеніе (⌘↵ для фиксаціи)',
      branchOffFrom: base => `Новая ветвь от ${base}`,
      switchTo: branch => `Переключити на ${branch}`,
      switchFailed: branch => `Не удалось переключити на ${branch}`
    },
    agents: 'Дѣлатели',
    background: count => `${count} Фонъ`,
    subagents: count => `${count} Подъдѣлатель${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Дѣла ${done}/${total}`,
    running: 'Исполняется',
    stop: 'Престани',
    dismiss: 'Остави',
    exit: code => `изыди ${code}`
  },
  prompts: {
    gatewayDisconnected: 'Врата OpenAmer не съединена',
    sudoSendFailed: 'Не возможе послати таину sudo',
    secretSendFailed: 'Не возможе послати таину',
    sudoTitle: 'Таина начальника',
    sudoDesc:
      'OpenAmer требуетъ твою таину sudo, да исполнитъ повелѣнїе съ властию. Посылается токмо твоему мѣстному служителю.',
    sudoPlaceholder: 'Таина sudo',
    secretTitle: 'Таина потребна',
    secretDesc: 'OpenAmer требуетъ таину, да продолжитъ.',
    secretPlaceholder: 'Значенїе таины'
  },
  webhooks: {
    copy: 'Копирити',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Почта',
      github_comment: 'GitHub коментарий'
    },
    disabledBody:
      'Вебхуки — своя платформа шлюза. Включите их, чтобы принимать HTTP‑события; каналы чата нужны только при доставке подписки в Telegram, Discord, Slack или иной канал.',
    enable: 'Включити вебхуки',
    enabling: 'Включение…',
    enableRow: 'Включити',
    disableRow: 'Отключити',
    delete: 'Удалити',
    deleting: 'Удаление…',
    deleted: 'Вебхук удалён',
    deleteTitle: 'Удалити вебхук',
    deleteDescPrefix: 'Это навсегда удалит',
    deleteDescSuffix: '. Это нельзя отменить.',
    newSubscription: 'Новая подписка',
    restarting: 'Перезапуск шлюза…',
    restartNeeded: 'Вебхуки включены, но шлюз всё ещё требует перезапуска, прежде чем получатель сможет войти в сеть.',
    restartGateway: 'Перезапустить шлюз',
    restartingGateway: 'Перезапуск…',
    enabledRestarting: 'Вебхуки включены; шлюз перезапускается…',
    all: '(все)',
    deliverOnly: 'только доставлять',
    createdTitle: 'Подписка создана',
    search: 'Искати вебхуки...',
    loading: 'Загружаются вебхуки...',
    loadFailed: 'Не удалось загрузить вебхуки',
    subscriptions: (count: number) => `Подписки (${count})`,
    hint: 'Измѣненія подписокъ нагрязочно обновляются, егда приёмникъ дѣйствуетъ. Отключенныя подписки отвергаютъ входящія событія.',
    empty: 'Пока нѣтъ вебхукъ-подписокъ.',
    disabledTitle: 'Приёмникъ вебхуковъ отключёнъ',
    enabled: (name: string) => `Включено: "${name}"`,
    disabled: (name: string) => `Отключено: "${name}"`,
    deleteFailed: (name: string) => `Не удалось удалить "${name}"`,
    toggleFailed: (name: string) => `Не удалось обновить "${name}"`,
    restartFailed: (detail: string) => `Не удалось перезапустить шлюзъ${detail}`,
    createdSecretHint: 'Скопируй тайну нынѣ — она показывается только одинъ разъ.',
    webhookUrl: 'URL вебхука',
    secretOnce: 'Тайна (показывается одинъ разъ)',
    done: 'Готово',
    fieldName: 'Имя',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Описаніе',
    fieldDescriptionPlaceholder: 'Что дѣлаетъ сей вебхукъ (необязательно)',
    fieldEvents: 'Событія',
    fieldEventsPlaceholder: 'разделенные запятыми, оставьте пустым для всех',
    fieldSkills: 'Навыки',
    fieldSkillsPlaceholder: 'имена навыков через запятую (необязательно)',
    fieldDeliver: 'Доставлять в',
    fieldDeliverOnly: 'Только полезная нагрузка',
    fieldPrompt: 'Запрос',
    fieldPromptPlaceholder: 'Наставления для агента, когда срабатывает сия вебхук (необязательно)',
    nameRequired: 'Требуется имя',
    create: 'Создать',
    creating: 'Создание...',
    created: 'Создано',
    createFailed: (detail: string) => `Не удалось создать: ${detail}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Дѣйствуетъ программное отрисованіе — обнаруженъ удалённый дисплей (${reason}). Ускореніе GPU отключено, дабы избѣжать мерцанія.`
  },
  modelPicker: {
    title: 'Измѣнити модель',
    current: 'нынѣшній:',
    unknown: '(неизвѣстно)',
    search: 'Отцѣдити доставникы и модели...',
    noModels: 'Модели не обрѣтены.',
    addProvider: 'Приложити доставника',
    loadFailed: 'Не возможе загрузити модели',
    noAuthenticatedProviders: 'Нѣсть удостовѣренныхъ доставникъ.',
    pro: 'Про',
    proNeedsSubscription: 'Модели Про требуютъ платнаго подписанія OpenAmer.',
    free: 'Безплатный',
    freeTier: 'Безплатный чинъ',
    priceTitle: 'Цѣна входа / исхода за милліонъ токеновъ',
    wasPrice: 'бяше'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Искати модели',
    noAuthenticatedProviders: 'Нѣсть удостовѣренныхъ доставникъ.',
    addProvider: 'Приложити доставника…'
  },
  zones: {
    showHeader: 'Показати заглавие',
    hideHeader: 'Съкрыти заглавие',
    minimize: 'Съкрътити',
    restore: 'Възстановити',
    closeRunningTitle: 'Затворити текѫштѫѭ въкладкѫ?',
    closeRunningBody:
      'Сꙗ бесѣда еще троудится (или ждетъ твоего въвода). Затворение въкладкы съкрываетъ ю — сѣданиѥ хранитъ своѥ спѣꙗние и можетъ быти пакы отврѣно отъ боковыꙗ панели.',
    closeRunningConfirm: 'Затворити въкладкѫ',
    closeOthers: 'Затворити инꙑ',
    closeToRight: 'Затворити ꙗже одеснѫѭ',
    closeAll: 'Затворити всѧ',
    newSessionTab: 'Нова въкладка сѣданиꙗ',
    split: dir => `Раздѣлити ${dir}`,
    move: dir => `Прѣмѣстити ${dir}`,
    dirUp: 'горѣ',
    dirDown: 'долѣ',
    dirLeft: 'лѣвѫѭ',
    dirRight: 'деснѫѭ',
    pluginDisabled: pluginId => `Прилогъ "${pluginId}" отключенъ`,
    pluginDisabledBody: 'Пакы въключити ѥ въ Настройкахъ → Прилозѣхъ, дабы възвратити панель.',
    missingPane: paneId => `нѣсть панели: ${paneId}`,
    editTitle: 'Расположениꙗ',
    editHint: 'Избери расположение, или влѣци панели междѫ областьми. Деснѫѭ кнопкѫ на область, да раздѣлиши.',
    reset: 'Сброс',
    templates: 'Образцы',
    custom: 'Особый',
    newGridLayout: 'Новое расположение сетки',
    saveCurrentAs: 'Сохранить нынешнее расположение как образец',
    nameLayoutPlaceholder: 'Имя сему расположению…',
    deletePreset: name => `Истреби ${name}`,
    zoneEditorTitle: 'Редактор зон',
    editorHintPre: 'кликни, да разделити · ',
    editorHintPost: 'перевертывает линию · влечи сквозь зоны, да слити · влещи общии краи, да изменити величину',
    templateColumns: 'Столбцы',
    templateRows: 'Ряды',
    templateGrid: 'Сетка',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Съвъкѹпи ${count} области`,
    customZoneName: count => `Своꙗ ${count}-область`,
    layoutNamePlaceholder: fallback => `Имѧ начертаниꙗ (${fallback})`,
    saveApply: 'Сохранити и применити',
    notExpressible: 'сѐ расположение сцепляется (вертушка) — пока не выразити вложенными разделениями',
    zoneCount: count => `${count} зоны`
  },
  menu: {
    file: 'Файл',
    view: 'Видъ',
    agent: 'Агентъ',
    help: 'Помощь',
    newSession: 'Нова сессия',
    settings: 'Настройки',
    sidebar: 'Бокова панель',
    fileBrowser: 'Обозрѣватель файловъ',
    layoutEditor: 'Редакторъ раскладки',
    skills: 'Умѣнія',
    cron: 'Запланированныя задачи',
    profiles: 'Профили',
    agents: 'Агенты',
    artifacts: 'Артефакты',
    keybinds: 'Клавиши ускоренія',
    about: 'О OpenAmer',
    search: 'Поискъ',
    language: 'Языкъ',
    theme: 'Тема',
    themeLight: 'Свѣтлая',
    themeDark: 'Тёмная',
    themeSystem: 'Системная'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Агент OpenAmer готов.',
          'Что сегодня созидаем?',
          'Начните откуда угодно.',
          'Ваше рабочее пространство — в одном запросе.',
          'Готовы, когда вы готовы.'
        ],
        bodies: [
          'Задайте вопрос, вставьте ошибку или укажите репозиторий. Я умею читать код, запускать орудия и помогать вам выпускать.',
          'Опишите задачу своими словами. Я изберу нужные орудия, объясню план и спрошу прежде небезопасных шагов.',
          'Оставьте путь к файлу, трассировку или сырую мысль. Я исследую, предложу следующие шаги и сохраню всё обратимым.',
          'Искать в репозитории, править файлы, гонять тесты, открывать PR. Скажите цель — а механику возьму на себя.',
          'Введите задачу, вопрос или фрагмент кода. Я помню сию беседу, укажу источники и остановлюсь, чтобы спросить, когда сомневаюсь.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ над чем нынче хакаем?',
          '*потягивается* готов кодить, ня',
          'мрр! новая сессия открыта',
          'хвост вверх, когти в ножны',
          'няаа~ OpenAmer докладывает'
        ],
        bodies: [
          'вставьте файл, почешите баг или киньте мне репозиторий. я накинусь на падающие тесты и оставлю чистые диффы, нян~',
          'опишите задачу. я пропатчу, протестирую и промурлычу над вашим PR. осторожно — я кусаю неиспользуемые импорты!',
          'дайте мне цель, и я пойду за ней по кодовой базе. чтения, правки, запуски — всё с подрагивающим хвостом.',
          'вставьте ошибку или план. я отлаживаю, как охочусь: тихо, тщательно, изредка впадая в зумию.',
          'скажи слово — и я прочту твои файлы, запущу твои тесты, и прилягу в твоей ветке с опрятным коммитом.'
        ]
      },
      concise: {
        headlines: ['Готов.', 'Жду ввода', 'Вперед.', 'Наготове.', 'Твой ход'],
        bodies: [
          'Опиши задачу. Я сделаю.',
          'Вставь код, ошибку или цель. Короткие ответы, быстрые правки.',
          'Спрашивай. Я прочту файлы, запущу тесты, доставлю патчи. Без лишнего.',
          'Одной строки довольно. Я разверну, лишь когда это важно.',
          'Команда, вопрос или путь к файлу. Остальное — моё дело.'
        ]
      },
      creative: {
        headlines: [
          'Пустой репозиторий, курсор ожидания',
          'Свежий холст, тёплый компилятор',
          'Сотворим что-нибудь',
          'Новый файл, новые возможности',
          'Муза вшита'
        ],
        bodies: [
          'Что будем строить? Вставь идею, полуразбитую функцию или мечту. Я облеку её в форму.',
          'Дай мне искру — новую возможность, рефакторинг, дерзкий прототип — и я превращу её в код, который ты запустишь.',
          'Опиши то, чего ещё нет. Я соберу тесты, файлы и API в рабочий черновик.',
          'Принеси намерение, а не спецификацию. Быстро прототипируем, доработаем позже и перепишем мир на полях.',
          'Скажи, к чему ты гнёшься. Я перемешаю примеры, приспособлю сниппеты и оставлю опрятный коммит.'
        ]
      },
      helpful: {
        headlines: [
          'Готов, когда ты готов',
          'Чем помочь ныне?',
          'Начнём',
          'Скажи, что тебе нужно',
          'Привѣтъ, OpenAmer здѣсь'
        ],
        bodies: [
          'Попроси мя открыть хранилище, пустить испытания, исправити багъ или сочинити PR. Пройду шаги вмѣстѣ съ тобою.',
          'Укажи ми на файлъ, вставь ошибку или опиши, что строишь. Оттуда и начну.',
          'Попробуй: разобрати мой diff, пусти испытания или объясни эту функцію. Спрашивай о своемъ кодѣ что угодно.',
          'Могу правити файлы, выполняти команды, искати вѣтѣ и провести тя через трудные баги. Просто опиши задачу.',
          'Дай путь къ хранилищу или вопросъ. Отвѣчаю ясно и ссылаюся на тронутыя файлы.'
        ]
      },
      hype: {
        headlines: [
          'ПОѢХАЛИ! ГОТОВО КО ВЫПУСКУ!',
          'OPENAMER ОНЛАЙНЪ. ПОѢХАЛИ.',
          'Нова сессия, безконечныя W',
          'АБСОЛЮТНО НАСТРОЕНЪ',
          'Готовъ. Такъ готовъ. Слишком готовъ.'
        ],
        bodies: [
          'Вставь тотъ багъ, то хранилище, ту дикую идею фичи — Я ВСЕЦѢЛЪ. Чистые diff. Зеленыя испытания. ПРЯМО СЕЙЧАСЪ.',
          'Дай задачу и смотри, какъ я работаю. Файлы прочитаны, испытания пущены, PR открыты — сегодня мы НЕ проигрываемъ, другъ.',
          'Принеси самый страшный багъ. Прочитаю, исправлю, испытаю, закоммичу, будто жизнь отъ того зависитъ. ПОѢХАЛИ.',
          'Опиши задачу. Пробьюсь сквозь файлы, задавлю падающия испытания и оставлю коммитъ, что ХВАТАЕТЪ. Впередъ, впередъ, впередъ.',
          'Малая опечатка или великий рефакторингъ — не важно. Сегодня выпускаю чистый кодъ. Назови задачу и РАБОТАЕМЪ.'
        ]
      },
      kawaii: {
        headlines: [
          'привѣтъ! готовъ помогати! (^_^)',
          'openamer-chan здѣсь! <3',
          'давайте кодировать вмѣстѣ!! :3',
          'жду твоего желания~',
          'готовъ и счастливъ! (>.<)'
        ],
        bodies: [
          'вставь багъ или путь къ файлу, и я исправлю его кротко. испытания, diff, PR — всякое съ особою тщательностью! *блескъ*',
          'скажи, что ты дѣлаешь! люблю рефакторинги, малыхъ помощниковъ и великия страшныя хранилища одинаково (>w<)',
          'дай ошибку, цель или цѣлую папку. приберу ее съ любовью и чистымъ сообщеніемъ коммита!',
          'одна задача за разъ, сдѣлано чисто! могу пускать испытания, правити файлы и сдѣлать твое хранилище уютнымъ снова <3',
          'скажи здравствуй или вставь трассировку стека! нет задачи слишком малой, нет репозитория слишком запутанного. вместе распутаем!'
        ]
      },
      noir: {
        headlines: [
          'Другой репозиторий, другая дождливая ночь',
          'Курсор мигает. И я мигаю.',
          'OpenAmer. Следователь по коду.',
          'Тихая ночь, открытая строка',
          'Нет дела слишком малого'
        ],
        bodies: [
          'Скажи, что сломано. Я прочту файлы, поищу следы и оставлю diff на столе к утру.',
          'У тебя ошибка. У меня терпение и терминал. Назови дело, и я буду работать с ним, покуда не заговорит.',
          'Вставь трассировку стека, подозреваемый файл, алиби. Я читаю между строк и возвращаюсь с истиной.',
          'Каждая ошибка оставляет след. Дай мне репозиторий и зацепку — я пойду по следу, исправлю и закрою дело.',
          'Опечатка, segfault, вся гнилая архитектура — дай мне ключи. Я принесу чистые тесты.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодить есть вопрошать. Спрашивай.',
          'Мигающий курсор, открытый ум',
          'Начни с одного вопроса',
          'Рассмотри код, потом говори',
          'Непроверенный репозиторий не стоит запуска'
        ],
        bodies: [
          'Какая задача предстоит пред тобой? Опиши её, и мы рассмотрим её образ, причину и решение.',
          'Каждая ошибка — вопрос в ином виде. Поделися своим; я прочту, рассужду и верну ответ — и правку.',
          'Чего желаешь ты — создать или понять? Я рассужду от первых начал, отредактирую и проверю тестами.',
          'Опиши цель, которую ищешь. Я иду к ней через файлы, тесты и документы и отчитаюсь о найденном в пути.',
          'Поделися путём, задачей или началом. Я прослежу логику, предложу изменение и обосную каждую правку.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Готов пуститься в путь по репозиторию',
          'OpenAmer за штурвалом, арр',
          'Что за дело, капитан?',
          'Якоря подняты, клавиатура готова',
          'Йо хо! Ожидаю приказов'
        ],
        bodies: [
          'Нареки добычу свою — ошибку, новую возможность, проклятый тест — и я пойду за ней, приятель. Диффы — добыча.',
          'Укажи мне на карты (код), и я латаю корпус, стреляю из пушек (тесты), поднимаю чистый PR.',
          'Вставь ошибку или план, пёс паршивый. Я пройду по стеку и принесу сокровище: зелёные тесты.',
          'Скажи, где X помечает место. Я читаю, правлю и коммичу с усердием доброй команды, арр.',
          'Брось мне ошибку, путь репозитория или дерзкую идею. Я ограблю доки и вернусь с рабочим кодом.'
        ]
      },
      shakespeare: {
        headlines: [
          'Моли, какое задание ты приносишь?',
          'Внемли! OpenAmer готов',
          'Что новостей от репозитория твоего?',
          'Сцена готова, курсор мигает',
          'Говори, и я буду действовать'
        ],
        bodies: [
          'Говори: ошибку свою, файл свой, усталый тест, и я исправлю его рукой учёного и честным диффом.',
          'Назови код, который тебя тревожит. Я прочту, исправлю и подам патч самый стройный и чистый.',
          'Представь свой стек-трейс или мечту свою. Я обойду файлы, прогоню тесты и отчитаюсь простейшей стихой.',
          'Опиши цель свою, добрый сэр или леди. Ветки твои будут подстрижены, ошибки твои изгнаны из царства.',
          'Одной строки намерения довольно. Я читаю, правлю, коммичу — и оставляю историю твою неосквернённой.'
        ]
      },
      surfer: {
        headlines: [
          'Йо, чувак, что за задача?',
          'Волны чистые, готов кодить',
          'Десять пальцев у промпта',
          'Готов помочь, брат',
          'Прилив поднялся, курсор мигает'
        ],
        bodies: [
          'Брось файл, ошибку, злой стек-трейс — я выдержу. Чистые диффы, зелёные тесты, без падений.',
          'Вставь путь репозитория или ошибку, что тебя гложет. Мы грепём, чиним, выплываем. Легко.',
          'Скажи настроение: фича, рефакторинг, хотфикс. Я прогоню тесты, отправлю патч и сохраню спокойствие, братан.',
          'Ошибка большая? Опечатка малая? Полное переписывание? Просто укажи. Кодом займусь я; ты отдыхай с клёвыми коммитами.',
          'Нареци задачу — и въ путь. Читаю, правлю, тестую и оставляю коммит глаже утренней стражи.'
        ]
      },
      teacher: {
        headlines: [
          'Урокъ идетъ',
          'Что будемъ учить нынѣ?',
          'Готовъ тебѣ ее разъяснить',
          'Принеси мнѣ вопросъ',
          'Начнемъ съ основъ'
        ],
        bodies: [
          'Спроси о любомъ файлѣ, понятіи или ошибкѣ. Объясню почему, а не только какъ исправить, и покажу примѣръ съ разборомъ.',
          'Вставь кодъ дляъ разбора, ошибку дляъ поиска или понятіе дляъ распаковки. Проведу тебя шагъ за шагомъ.',
          'Поделися проблемою. Разобью ее на части, объясню каждую и оставлю тебя способнымъ самому рѣшить слѣдующую.',
          'Вместе прочитаемъ кодъ, найдемъ корень и создадимъ умственную модель, которую ты сможешь употребить въ другой разъ.',
          'Назови тему или вставь отрывокъ. Ожидай объясненій, схемъ въ словесной формѣ и упражненій.'
        ]
      },
      technical: {
        headlines: [
          'Оболочка примонтирована. Ожидаю ввода.',
          'Циклъ агента въ покоѣ',
          'Готовъ къ отправкѣ',
          'Stdin открытъ',
          'Инструменты инициализированы'
        ],
        bodies: [
          'Дай путь къ репозиторію, падающій тестъ или трассировку стека. Инструменты: fs, git, exec, search, patch, http.',
          'Пошли запросъ, чтобы вызвать вызовы инструментовъ. Поддерживаетъ правку многихъ файловъ, запускъ тестовъ, операціи git и полученіе изъ веба.',
          'Введи задачу. Я спланирую, вызову инструменты, проверю выводъ. Логи текутъ въ строчку; различенія возвращаются до примененія.',
          'Принимаетъ естественный языкъ или структурированныя команды. Типичный ходъ: чтеніе -> планъ -> патчъ -> тестъ -> отчетъ.',
          'filesystem, terminal, git, browser, search. Опиши измѣненіе; я верну различенія и выводъ тестовъ.'
        ]
      },
      uwu: {
        headlines: [
          'уву готовъ помогать!',
          'OpenAmer-санъ тоскуетъ',
          '*малые звуки клавиатуры*',
          'вместе все исправимъ!',
          'Ожидаю вашей команды!'
        ],
        bodies: [
          'вставьте багованный файл или задачу~ я прочту, исправлю и протестирую, с крошечными следочками на диффе ово',
          'скажите мне задачу, как бы мала она ни была~ обещаю чистые коммиты и нежные рефакторы, ню~',
          'бросьте сюда ваше сообщение об ошибке! найду виновника, исправлю и оставлю за собой счастливый набор тестов ово',
          'дайте мне путь к багу, и я позабочусь о нём уву. смотрю на плохой код, добр к вам~',
          'могу гонять тесты, править файлы и открывать приятно выглядящие PR. просто скажите слово, друг уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Что мы сегодня движем?',
        'Что у вас на уме?',
        'На что OpenAmer должен посмотреть?',
        'Откуда начнём?',
        'Что требует внимания?'
      ],
      bodies: [
        'Пришлите баг, ветку, план или сырую идею. Я осмотрю репозиторий и превращу это в следующий конкретный шаг.',
        'Принесите код, вопрос или застрявшую часть. Я прочту обстановку прежде, чем вносить изменения.',
        'Пришлите задачу, падающий путь или наполовину оформленный план. Я помогу превратить это в действие.',
        'Принесите проблему, цель или файл. Сначала осмотрю, а следующий шаг сделаю конкретным.',
        'Пришлите контекст, какой есть. Я помогу разложить его в план или исправление.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим включён. Над чем работаем?',
        'Чьто ${label} OpenAmer трѣбоуѥтъ видѣти?',
        '${label} режим готов.',
        'Чьто подобаѥтъ ${label} OpenAmer дѣлати?',
        'Откуда начнём?'
      ],
      bodies: [
        'Пришлите задачу, файл или сырую идею. Я возьму ваш настроенный голос и буду держать работу в сем репозитории.',
        'Принесите контекст или застрявшую часть. Я подстроюсь под вашу настроенную личность.',
        'Пришлите проблему, файл или идею. Я буду следовать личности, которую вы настроили.',
        'Бросьте задачу сюда. Я буду держать работу в репозитории.',
        'Даждь ми съдрьжаниѥ, и отъвѣщаю въ ${label} образѣ.'
      ]
    }
  }
})
