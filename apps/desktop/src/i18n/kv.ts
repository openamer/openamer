import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kv — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kv = defineLocale({
  common: {
    apply: 'Вӧчны',
    back: 'Бӧр',
    save: 'Видзны',
    saving: 'Видзӧм…',
    cancel: 'Дугдӧдны',
    change: 'Вежны',
    choose: 'Бӧрйыны',
    clear: 'Сӧстӧмтны',
    close: 'Тупкыны',
    collapse: 'Дженьыдтны',
    confirm: 'Кывкӧртӧдны',
    connect: 'Йитны',
    connecting: 'Йитчӧм…',
    continue: 'Водзӧ',
    copied: 'Копируйтӧма',
    copy: 'Копируйтны',
    copyFailed: 'Копируйтӧм эз артмы',
    delete: 'Кусавны',
    docs: 'Документъяс',
    done: 'Вӧчӧма',
    error: 'Помылка',
    expand: 'Кыскыдчинь',
    failed: 'Не удъялас',
    formatJson: 'JSON форматировать',
    free: 'Вольный',
    loading: 'Лодзасьны…',
    notSet: 'Ог уджалӧ',
    refresh: 'Новленны',
    remove: 'Выдавить',
    replace: 'Возьмавны',
    retry: 'Возьмав',
    run: 'Куйны',
    send: 'Сылысьны',
    set: 'Уджавны',
    skip: 'Воймыны',
    update: 'Новленны',
    tryHint: term => `Попробуйте «${term}»`,
    on: 'Он',
    off: 'Офф'
  },
  fileMenu: {
    revealFileManager: 'Восьтны пыртӧм папка',
    revealInSidebar: 'Петкӧдны файлпуын',
    copyPath: 'Копируйтны туй',
    copyRelativePath: 'Копируйтны относительнӧй туй',
    rename: 'Ним вежны…',
    delete: 'Кусны',
    renameTitle: 'Ним вежны',
    renameLabel: 'Выль ним',
    deleteBody: 'Сійӧ вуджӧдӧма Кусӧмторӧ — сэтысь позьӧ бӧр лӧсьӧдны.',
    pathCopied: 'Туй копируйтӧма',
    revealFinder: "Виссьыны Finder'ысь",
    revealExplorer: 'Виссьыны файловый менеджерысь',
    deleteTitle: name => `Удалить ${name}?`
  },
  boot: {
    ready: 'OpenAmer Desktop дась',
    steps: {
      connectingGateway: 'Йитчӧ ловъя десктоп шлюзкӧд',
      loadingSettings: 'OpenAmer настройкаяс тыртӧм',
      loadingSessions: 'Недыр сайын сессияяс тыртӧм',
      startingDesktopConnection: 'Десктоп йитӧд заводитчӧ',
      startingOpenAmerDesktop: 'OpenAmer Desktop заводитчӧ…'
    },
    errors: {
      backgroundExited: 'OpenAmer фон процесс петӧма.',
      backgroundExitedDuringStartup: 'OpenAmer фон процесс заводитчӧм дырйи петӧма.',
      backendStopped: 'Бэкенд сувтӧма',
      desktopBootFailed: 'Десктоп заводитчӧм абу артмӧма',
      gatewayConnectionLost: 'Йитӧд шлюзкӧд вошӧма',
      gatewaySignInRequired: 'Шлюзӧ пырӧм колӧ',
      ipcBridgeUnavailable: 'Десктоп IPC-мост абу.'
    },
    failure: {
      title: 'OpenAmer эз вермы стартуйтны',
      description:
        'Фонса шлюз эз стартуйт. Видлы улысь восстановление шагъясысь ӧтисӧ. Тані нинӧм оз вешты тэнад чатъяссӧ либӧ настройкаясӧ.',
      remoteTitle: 'Ылысса шлюзӧ пырӧм колӧ',
      remoteDescription:
        'Тэнад ылысса шлюз сессия помасьӧма. Выльысь пыр, медым выльысь йитчыны. Тані нинӧм оз вешты тэнад чатъяссӧ либӧ настройкаясӧ.',
      retry: 'Выльысь видлы',
      repairInstall: 'Установкасӧ бурмӧдны',
      useLocalGateway: 'Локальнӧй шлюзӧн вӧдитны',
      gatewaySettings: 'Шлюзлӧн настройкаяс',
      back: 'Бӧр',
      openLogs: 'Логъяс восьтыны',
      repairHint: 'Бурмӧдӧм выльысь запускайтӧ установщиксӧ да вермӧ босьтны некымын минута выль машина вылын.',
      signOutAndSignIn: 'Петны да пырны',
      remoteFailureHint: 'Шлюз настройкаясын видзӧд шлюзлӧн URL-сӧ да пырӧмсӧ, либӧ вудж локальнӧй шлюзӧ.',
      hideRecentLogs: 'Недырся логъяссӧ дзебны',
      showRecentLogs: 'Недырся логъяссӧ петкӧдлыны',
      signedInTitle: 'Пырӧма',
      signedInMessage: 'Ылысса шлюзкӧд выльысь йитчӧ…',
      signInIncompleteTitle: 'Пырӧм тырмытӧм',
      signInIncompleteMessage: 'Пырӧм ӧшинь тупксьӧма аутентификация помалӧдз.',
      signInFailed: 'Пырӧм эз артмы',
      signInToRemoteGateway: 'Пырны ылыс шлюзӧ',
      identityProvider: 'Тэнад идентификация провайдер',
      remoteSignInHint: signInLabel =>
        `Выходит из сохраненной удаленной сессии браузера, затем открывает ${signInLabel}. Используйте локальный шлюз, чтобы переключиться на встроенный бэкенд.`,
      signInWithProvider: provider => `Войти через ${provider}`
    },
    desktopBootFailedWithMessage: message => `Ошибка загрузки рабочего стола: ${message}`
  },
  notifications: {
    region: 'Юӧртӧмъяс',
    hide: 'Дзебны',
    show: 'Петкӧдны',
    clearAll: 'Ставсӧ вештыны',
    dismiss: 'Юӧртӧмсӧ вештыны',
    details: 'Тӧдчӧмъяс',
    copyDetail: 'Копируйтны тӧдчӧм',
    copyDetailFailed: 'Эз артмы копируйтны юӧртӧм тӧдчӧмсӧ',
    backendOutOfDateTitle: 'Бэкенд важмис',
    backendOutOfDateMessage:
      'Тэнад OpenAmer бэкенд важджык тайӧ десктоп сборкасьыс да вермас оз уджавны веськыда. Обновитны, медым найӧс ӧтилаӧ воштыны.',
    installMethodUnsupportedTitle: 'Пуктан ног оз лӧсяв',
    updateOpenAmer: 'Обновитны OpenAmer',
    updateReadyTitle: 'Обновление дась',
    seeWhatsNew: 'Видзӧдны, мый выль',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-лы колӧ ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs отверг API ключ (401).',
      gatewayAuthFailed: 'Шлюз аутентификации не удался — проверьте API_SERVER_KEY.',
      methodNotAllowed:
        'Настольный бэкенд отклонил запрос (405 Method Not Allowed). Попробуйте перезапустить OpenAmer Desktop.',
      microphonePermission: 'Разрешение на микрофон отклонено.',
      openaiRejectedApiKey: 'OpenAI отклонил API ключ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI отклонил API-ключ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS требует VOICE_TOOLS_OPENAI_KEY или OPENAI_API_KEY.'
    },
    voice: {
      transcriptionUnavailable: 'Голосӧн гижӧм на оз воссьы.',
      tryRecordingAgain: 'Нӧшта кӧсйы гижны.',
      unavailable: 'Голос абу.',
      configureSpeechToText: 'Настройте речь-в-текст для голосового режима.',
      couldNotStartSession: 'Не удалось запустить голосовую сессию',
      microphoneAccessDenied: 'Доступ к микрофону запрещен.',
      microphoneConstraintsUnsupported: 'Ограничения микрофона не поддерживаются этим устройством.',
      microphoneFailed: 'Микрофон не работает',
      microphoneInUse: 'Микрофон уже используется другим приложением.',
      microphonePermissionDenied: 'Разрешение на микрофон отклонено.',
      microphoneStartFailed: 'Не удалось начать запись с микрофона.',
      microphoneUnsupported: 'Эта среда выполнения не поддерживает запись с микрофона.',
      noMicrophone: 'Микрофон не найден.',
      noSpeechDetected: 'Речь не обнаружена',
      playbackFailed: 'Воспроизведение голоса не удалось',
      recordingFailed: 'Запись голоса не удалась',
      transcriptionFailed: 'Транскрипция голоса не удалась'
    },
    native: {
      approvalTitle: 'Колӧ вынсьӧдӧм.',
      approveAction: 'Вынсьӧдны.',
      rejectAction: 'Эновтны.',
      inputTitle: 'Колӧ пыртӧм.',
      inputBody: 'OpenAmer виччысьӧ тэнад вочавидзӧмтӧ.',
      turnDoneTitle: 'OpenAmer помаліс.',
      turnDoneBody: 'Вочавидзӧм дась.',
      turnErrorTitle: 'Ход эз артмы.',
      backgroundDoneTitle: 'Фонса удж помаліс.',
      backgroundFailedTitle: 'Фонса удж эз артмы.',
      creditsTitle: 'Кредитъяс.'
    },
    more: count => `Нӧшта ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `Воис ${count} выль вежӧм${count === 1 ? '' : 's'}.`
  },
  titlebar: {
    showSidebar: 'Петкӧдны бок панель',
    search: 'Корсьны',
    searchTitle: 'Корсьны сессияяс, видзӧдласъяс да действиеяс',
    swapSidebarSides: 'Вежны бок панель бокъяс',
    swapSidebarSidesTitle: 'Вежны сессияяс да файл браузер бокъяс',
    hideRightSidebar: 'Дзебны веськыд бок панель',
    showRightSidebar: 'Петкӧдны веськыд бок панель',
    muteHaptics: 'Чӧвтны тактиль сигналъяс',
    unmuteHaptics: 'Лэдзны тактиль сигналъяс',
    openSettings: 'Восьтыны настройкаяс',
    openStarmap: 'Восьтыны память граф',
    openKeybinds: 'Клавиатура дженьыд туйяс',
    layoutEditor: 'Макет редактор',
    layoutEditorTitle: 'Макет редактор — ⌘-клик бӧр лӧсьӧдӧ макет',
    hideSidebar: 'Сайдбарсӧ дзебны.',
    minimize: 'Ичӧтмӧдны',
    maximize: 'Ыджыдмӧдны',
    closeWindow: 'Пӧднавны'
  },
  keybinds: {
    title: 'Клавиатура дженьыд туйяс',
    search: 'Корсьны дженьыд туйяс…',
    rebind: 'Вежны клавиша',
    reset: 'Бӧр лӧсьӧдны стандарт вылӧ',
    resetAll: 'Ставсӧ бӧр лӧсьӧдны',
    pressKey: 'Зепты клавиша…',
    set: 'Пуктны',
    categories: {
      composer: 'Гижысь',
      profiles: 'Профильяс',
      session: 'Сессия',
      navigation: 'Навигация',
      view: 'Вид'
    },
    actions: {
      'keybinds.openPanel': 'Восьтны клавишаяслӧн дженьыдъяс',
      'nav.commandPalette': 'Восьтны командаяс палитра',
      'nav.commandCenter': 'Восьтны команда шӧрин',
      'nav.settings': 'Восьтны настройкаяс',
      'nav.profiles': 'Восьтны профильяс',
      'nav.skills': 'Восьтны кучикъяс',
      'nav.messaging': 'Восьтны юӧръяс',
      'nav.artifacts': 'Восьтны артефактъяс',
      'nav.cron': 'Восьтны планӧн уджъяс',
      'nav.agents': 'Восьтны агентъяс',
      'session.new': 'Выль сессия',
      'session.newTab': 'Выль сессия вкладка',
      'session.newWindow': 'Выль ӧшинь',
      'session.next': 'Мӧд сессия',
      'session.prev': 'Воддза сессия',
      'session.slot.1': 'Вуджны бӧръя сессия 1 вылӧ',
      'session.slot.2': 'Вуджны бӧръя сессия 2 вылӧ',
      'session.slot.3': 'Вуджны бӧръя сессия 3 вылӧ',
      'session.slot.4': 'Вуджны бӧръя сессия 4 вылӧ',
      'session.slot.5': 'Вуджны бӧръя сессия 5 вылӧ',
      'session.slot.6': 'Вуджны бӧръя сессия 6 вылӧ',
      'session.slot.7': 'Вуджны бӧръя сессия 7 вылӧ',
      'session.slot.8': 'Вуджны бӧръя сессия 8 вылӧ',
      'session.slot.9': 'Вуджны бӧръя сессия 9 вылӧ',
      'session.focusSearch': 'Корсьны сессияяс',
      'session.togglePin': 'Пуктыны / вештыны ӧнія сессия',
      'workspace.newWorktree': 'Выль уджпу',
      'composer.focus': 'Композер вылӧ фокус',
      'composer.modelPicker': 'Восьтыны модель бӧрйысь',
      'composer.voice': 'Кутны / сувтӧдны гӧлӧс сёрни',
      'view.toggleSidebar': 'Сессияяс бок панельсӧ вежны',
      'view.toggleRightSidebar': 'Файл видзӧдысьсӧ вежны',
      'view.toggleReview': 'Видлалан панельсӧ вежны',
      'view.showFiles': 'Петкӧдны файл видзӧдысь',
      'view.showTerminal': 'Терминал восьтны/петыртны',
      'view.newTerminal': 'Выль терминал',
      'view.nextTerminal': 'Мӧд терминал',
      'view.prevTerminal': 'Воддза терминал',
      'view.closeTerminal': 'Петырны терминал',
      'view.terminalSelection': 'Ыстыны терминалысь бӧрйӧмсӧ композерӧ',
      'view.closeTab': 'Петырны вкладка',
      'view.reopenTab': 'Восьтны петыртӧм вкладка',
      'view.flipPanes': 'Вежны бок панельлысь бокъяссӧ',
      'appearance.toggleMode': 'Вежны югыд / пемыд',
      'profile.default': 'Вуджны водзвывса профиль вылӧ',
      'profile.switch.1': 'Вуджны профиль 1 вылӧ',
      'profile.switch.2': 'Вуджны профиль 2 вылӧ',
      'profile.switch.3': 'Вуджны профиль 3 вылӧ',
      'profile.switch.4': 'Вуджны профиль 4 вылӧ',
      'profile.switch.5': 'Вуджны профиль 5 вылӧ',
      'profile.switch.6': 'Вуджны профиль 6 вылӧ',
      'profile.switch.7': 'Вуджны профиль 7 вылӧ',
      'profile.switch.8': 'Вуджны профиль 8 вылӧ',
      'profile.switch.9': 'Вуджны профиль 9 вылӧ',
      'profile.switch.10': 'Вуджны профиль 10 вылӧ',
      'profile.switch.11': 'Вуджны профиль 11 вылӧ',
      'profile.switch.12': 'Вуджны профиль 12 вылӧ',
      'profile.switch.13': 'Вуджны профиль 13 вылӧ',
      'profile.switch.14': 'Вуджны профиль 14 вылӧ',
      'profile.switch.15': 'Вуджны профиль 15 вылӧ',
      'profile.switch.16': 'Вуджны профиль 16 вылӧ',
      'profile.switch.17': 'Вуджны профиль 17 вылӧ',
      'profile.switch.18': 'Вуджны профиль 18 вылӧ',
      'profile.next': 'Локтан профиль',
      'profile.prev': 'Колян профиль',
      'profile.toggleAll': 'Вуджӧдны став профильяслысь видзӧдлас',
      'profile.create': 'Профиль лӧсьӧдны',
      'composer.send': 'Юӧр ыстыны',
      'composer.newline': 'Выль строка пыртны',
      'composer.steer': 'Мунӧ ходӧн веськӧдны',
      'composer.queue': 'Юӧр очередьӧ пуктыны',
      'composer.sendQueued': 'Локтан очередьса ход ыстыны',
      'composer.mention': 'Файлъяс, папкаяс, URL-яс вылӧ индыны',
      'composer.slash': 'Слэш командаяс палитра',
      'composer.help': 'Тэрыб отсӧг',
      'composer.history': 'Поповер / история бергӧдлӧм',
      'composer.cancel': 'Поповерсӧ пӧднавны · запусксӧ дугӧдны'
    },
    subtitle: open => `Нажмите на сочетание, чтобы переназначить его · ${open} снова открывает эту панель.`,
    conflictWith: label => `Также назначено на «${label}»`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредитъяс бырисны.',
    fallbackMessage: 'Тэнад аккаунтыд кредитъяс бырисны. Водзӧ мунӧм могысь содтӧй кредитъяс.',
    openBilling: 'Восьты биллинг.',
    addCredits: 'Содтӧй кредитъяс.',
    dismiss: 'Вештыны.',
    titleProvider: provider => `Кредиты закончились — ${provider}`
  },
  language: {
    label: 'Кыв',
    description: 'Бӧрйӧй кыв десктоп интерфейслы.',
    saving: 'Кыв видзӧм…',
    saveError: 'Кыв выльмӧдӧм эз артмы',
    switchTo: 'Кыв вежны',
    searchPlaceholder: 'Кывъяс корсьны…',
    noResults: 'Кывъяс эз шедӧй'
  },
  settings: {
    closeSettings: 'Настройкаяс пӧднавны',
    exportConfig: 'Конфиг экспортны',
    importConfig: 'Конфиг импортны',
    resetToDefaults: 'Стандартъяс вылӧ бӧрӧдны',
    resetConfirm: 'Став настройкаясӧ OpenAmer стандартъяс вылӧ бӧрӧдны?',
    exportFailed: 'Экспорт эз артмы',
    resetFailed: 'Бӧрӧдӧм эз артмы',
    nav: {
      providers: 'Провайдеръяс',
      providerAccounts: 'Аккаунтъяс',
      providerApiKeys: 'API ключьяс',
      providerCustomEndpoints: 'Асшӧр конечнӧй точкаяс',
      gateway: 'Шлюз',
      apiKeys: 'Инструментъяс да ключьяс',
      keybinds: 'Клавиатуралӧн шорткодъяс',
      keysTools: 'Инструментъяс',
      keysSettings: 'Настройкаяс',
      archivedChats: 'Архив чатъяс',
      about: 'Йылысь',
      billing: 'Платежъяс',
      notifications: 'Юӧртӧмъяс',
      plugins: 'Плагинъяс',
      mcp: 'MCP',
      groups: {
        chat: 'Чат и ответы',
        connect: 'Доступ и ключи',
        behavior: 'Поведение',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Отображение',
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
      title: 'Десктоп плагинъяс',
      blurb:
        'UI кыпӧдчӧмъяс, кодъяс пыртӧмаӧсь тайӧ приложениеӧ — сборкакӧд ӧтувтӧмӧсь либӧ desktop-plugins папкаӧ пуктӧмӧсь (OpenAmer гижӧмъяссӧ тшӧтш). Плагинсӧ выключитӧм сійӧс туй вылын лэдзӧ да выльысь заводитӧмъяс бӧрын кольччӧ.',
      openFolder: 'Восьт плагинъяслӧн папка',
      rescan: 'Выльысь сканер',
      reveal: 'Петкӧд файл менеджерын',
      enable: 'Включитны',
      disable: 'Выключитны',
      failed: 'Ӧшӧм',
      empty: 'Десктоп плагинъяс на эз сувтӧд.',
      kinds: {
        bundled: 'Ӧтувтӧм',
        disk: 'Диск вылын',
        runtime: 'Уджан дыр'
      },
      count: n => `${n} пуктӧма`,
      manage: 'Агент плагинъяс управление'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Кредит вылӧ пырӧм дугдӧма либӧ бӧр лӧсьӧдӧма.',
          label: 'Кредитъяс йылысь юӧртӧмъяс'
        },
        approval: {
          label: 'Колӧ вынсьӧдӧм',
          description: 'Команда виччысьӧ тіянӧс — вынсьӧдӧй либӧ отказ сетӧй.'
        },
        input: {
          label: 'Колӧ пыртӧм',
          description: 'OpenAmer юаліс юалӧм либӧ сылы колӧ пароль либӧ секрет.'
        },
        turnDone: {
          label: 'Вочакыв дась',
          description: 'Тур помаліс, кор OpenAmer фонса вӧлі.'
        },
        turnError: {
          label: 'Тур эз артмы',
          description: 'Тур помаліс ошибкаӧн.'
        },
        backgroundDone: {
          label: 'Фонса удж помаліс',
          description: 'Фонса терминал команда помаліс.'
        }
      },
      test: 'Ыстыны тестовӧй юӧртчӧм',
      testTitle: 'OpenAmer',
      testBody: 'Юӧртчӧмъяс уджалӧны.',
      testSent: 'Тест ыстӧма. Нинӧм эз пет кӧ, видзӧдӧй ОС-лӧн юӧртчӧмъяс вылӧ разрешениеяс да Фокус/Эн мешай.',
      testUnsupported: 'Тайӧ система оз поддерживайт нативнӧй юӧртчӧмъяс.',
      completionSoundTitle: 'Помалӧм шы',
      completionSoundDesc: 'Ворсӧ, кор агентлӧн ход помалӧ. Бӧрйы пресет да видзӧд татысь.',
      completionSoundPreview: 'Видзӧдӧм',
      title: 'Юӧртӧмъяс',
      intro:
        'Ас десктоп юӧртӧмъяс, приложение пытшкӧсса тостъясысь торъя. Найӧ устройство вылын локальнӧйӧсь — быд компьютер аслыс настройкаяссӧ видзӧ.',
      enableAll: 'Юӧртӧмъясӧс лэдзны',
      enableAllDesc: 'Медшӧр переключатель. Кусӧдӧй тайӧс, медым улысса став юӧртӧмъяссӧ чӧвтӧдны.',
      focusedHint: 'Помалӧм йылысь юӧртӧмъяс сӧмын сэк петӧны, кор OpenAmer фонса.'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Вид',
      workspace: 'Уджалан ин',
      safety: 'Безопасность',
      memory: 'Память да контекст',
      voice: 'Гӧлӧс',
      advanced: 'Водзвывса'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop йылысь',
      config: 'Корсьны настройкаяс...',
      gateway: 'Шлюзкӧд йитчӧм...',
      keys: 'Корсьны API ключьяс...',
      mcp: 'Корсьны MCP серверъяс...',
      sessions: 'Корсьны архив сессияяс...'
    },
    modeOptions: {
      light: {
        label: 'Югыд',
        description: 'Югыд рабочий стол юкӧнъяс'
      },
      dark: {
        label: 'Пемыд',
        description: 'Этша югыт уджалан ин'
      },
      system: {
        label: 'Система',
        description: 'ОС вид серти'
      }
    },
    appearance: {
      title: 'Вид',
      intro:
        'Тайӧ сӧмын рабочий стол вылын петкӧдлӧмлӧн видъяс. Режим веськӧдлӧ югыдлунӧн; тема веськӧдлӧ акцент рӧмъясӧн да чат поверхность стильӧн.',
      colorMode: 'Рӧм режим',
      colorModeDesc: 'Бӧрйы ӧткодя режим либӧ лэдз OpenAmer водзӧ мунны тэнад система индӧд серти.',
      toolViewTitle: 'Инструмент корис петкӧдлӧм',
      toolViewDesc: 'Продукт сайӧдӧ инструментлӧн необработаннӧй даннӧйяс; Техническӧй петкӧдлӧ тыр пыртӧм/петӧм.',
      uiScaleTitle: 'UI масштаб',
      translucencyTitle: 'Ӧшинь прозрачность',
      translucencyDesc: 'Аддзы тэнад рабочий стол став ӧшин пыр. Сӧмын macOS да Windows.',
      backdropTitle: 'Чат фон',
      backdropDesc: 'Сёрни бӧрсяыс этша статуя серпас.',
      pet: {
        intro:
          'Босьт анимацияа petdex маскот, коді лэбалӧ приложение вылын да вочавидзӧ OpenAmer уджалӧм вылӧ — котралӧ, кор инструментъяс уджалӧны, шудалӧ бурсьӧм вылын, мӧртӧ ошибкаяс вылын.',
        restartHint:
          'Петъяслы колӧ ӧтпырйӧ выльмӧдӧм — уджалысь приложение заводитчис тайӧ функцияысь водзӧ. Пет OpenAmer-ысь да восьт сійӧс выльысь, сэсся лок татчӧ.',
        on: 'Включитӧм',
        off: 'Выключитӧм',
        scaleTitle: 'Ыджда',
        scaleDesc: 'Ыдждасӧ веж лэбалысь маскотлӧн. Став местаын ӧдйӧ уджалӧ.',
        roamTitle: 'Ветлӧдлӧ',
        roamDesc: 'Мед пет ветлӧдлӧ ӧшиньын ас вылын, кор оз уджа.',
        chooseTitle: 'Бӧрйы пет',
        chooseDesc: 'Ӧтиӧс бӧрйӧм пуктӧ сійӧс (колӧ кӧ) да вӧчӧ активнӧйӧн.',
        searchPlaceholder: 'Корсь петъяс…',
        unreachable: 'petdex галереяӧдз шымыртны эз артмы. Интернет-йитӧдсӧ видзӧд да восьт тайӧ листбоксӧ выльысь.',
        installedTag: 'пуктӧма',
        generatedTag: 'Лӧсьӧдӧма',
        deleteBody: 'Тайӧ пырӧн кусӧдӧ пет — сійӧ оз вермы выльысь пуктысьны.',
        deleteConfirm: 'Кусӧдны',
        renameTitle: 'Пет ним веж',
        renamePlaceholder: 'Петлы ним сет',
        renameSave: 'Видзны',
        noneAvailable: 'Ӧні абу петъяс, кодъясӧс позьӧ включитны.',
        title: 'Пӧтка',
        turnOnFailed: 'Питомецсӧ лэптыны эз артмы.',
        turnOffFailed: 'Питомецсӧ кусны эз артмы.',
        noMatch: query => `Питомцы, подходящие под «${query}», не найдены.`,
        countCapped: (cap, total) => `Показано ${cap} из ${total} — введите текст для фильтрации.`,
        count: n => `${n} пемӧс${n === 1 ? '' : 's'}.`,
        uninstall: name => `Удалить ${name}`,
        delete: name => `Удалить ${name}`,
        deleteTitle: name => `Удалить ${name}?`,
        rename: name => `Переименовать ${name}`,
        exportPet: name => `Экспортируйтны ${name}`,
        adoptFailed: slug => `Не удалось принять ${slug}`,
        uninstallFailed: slug => `Не удалось удалить ${slug}`,
        renameFailed: slug => `Не удалось переименовать ${slug}`,
        exportFailed: slug => `Не удалось экспортировать ${slug}`
      },
      embedsTitle: 'Строкаӧн пыртӧдъяс',
      embedsDesc:
        'Паськыд видзӧдлӧмъяс пыртсьӧны мӧд сайтъясысь (YouTube, X, …). «Юав» петкӧдӧ инпас, кытчӧдз быдӧсӧ лэдзан; «Ставдыр» пыртӧ найӧс автоматическӧй; «Кусӧдӧм» кольӧ сӧмын сӧстӧм ыстӧдъяс.',
      embedsAsk: 'Юав',
      embedsAlways: 'Ставдыр',
      embedsOff: 'Кусӧдӧм',
      product: 'Продукт',
      productDesc: 'Мортлы лӧсялана инструмент удж, дженьыд тӧдчӧдъясӧн.',
      technical: 'Техническӧй',
      technicalDesc: 'Пырт обработкатӧм инструмент аргументъяс/результатъяс да векни тӧдчӧдъяс.',
      themeTitle: 'Тема',
      themeDesc: 'Сӧмын десктоп палитраяс. Бӧрйӧм режим пуктсьӧ вылӧ.',
      installTitle: 'Пуктны VS Code-ысь',
      installDesc:
        'Пырт Marketplace расширение id (шуам, dracula-theme.theme-dracula), медым вежны сылӧн рӧм темасӧ десктоп палитраӧ.',
      installButton: 'Пуктны',
      installing: 'Пуктсьӧ…',
      installError: 'Сійӧ темасӧ пуктыны эз вермы.',
      removeTheme: 'Вештыны тема',
      importedBadge: 'Пыртӧм',
      uiScaleDesc: (percent: number) =>
        `Масштабирует текст и элементы управления во всем приложении. Также работают Cmd/Ctrl с +, - и 0. Текущий: ${percent}%.`,
      embedsReset: (count: number) => `Бӧр сет ${count} лэдзӧм ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Сохранено для профиля ${profile} — каждый профиль имеет свою тему.`,
      installPlaceholder: 'йӧзӧдысь.паськӧдӧм',
      installed: name => `Установлено «${name}».`,
      themeDescriptions: {
        cyberpunk: 'Сьӧд вылын неон-туг — матрица терминал',
        ember: 'Шоналӧм пемыд-гӧрд да бронза — кузнялӧн лов',
        midnight: 'Пемыд лӧз-фиолет, кельыд акцентъясӧн',
        mono: 'Чиста сьӧд-еджыд — минимал да тӧдчӧм',
        openamer: 'Стекло нейтральяс, OpenAmer лӧз акцентъясӧн',
        'openamer-2026': 'Нейтральные серые, почти чёрные действия, пилюльный композер — стандарт 2026 года',
        slate: 'Холодный сланцевый синий — тема для разработчиков',
        'openamer-2027': 'Слояса бумагаа холст, обсидиан сьӧд, ӧти лӧз сигнал — 2027 вося стандарт'
      },
      themeSearchPlaceholder: 'Ищите свои темы или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    about: {
      heading: 'OpenAmer Десктоп',
      versionUnavailable: 'Версия абу',
      updates: 'Выльмӧдӧмъяс',
      checkNow: 'Видзӧдӧй ӧні',
      checking: 'Видзӧдӧ…',
      seeWhatsNew: 'Видзӧдӧй, мый выль',
      updateNow: 'Выльмӧдӧй ӧні',
      releaseNotes: 'Выльмӧдӧм йылысь пасъяс',
      onLatest: 'Ті ӧні медвыль версия вылын.',
      installing: 'Выльмӧдӧм ӧні сувтӧдсьӧ.',
      cantUpdate: 'Тайӧ сборка оз вермы асӧс выльмӧдны приложение пытшкысь.',
      cantReach: 'Ми эг вермӧй йитчыны выльмӧдӧм серверкӧд.',
      tapCheck: 'Жмигӧй «Видзӧдӧй ӧні», медым корсьны выльмӧдӧмъяс.',
      justNowSuffix: '· ӧні на',
      automaticUpdates: 'Автоматическӧй выльмӧдӧмъяс',
      automaticUpdatesDesc:
        'OpenAmer автоматическӧй видзӧдӧ выльмӧдӧмъяс вылӧ фон режимын да юӧртӧ тіянлы, кор выльмӧдӧм дась.',
      never: 'некор',
      justNow: 'ӧні на',
      version: value => `Версия ${value}`,
      updateReady: count => `Выль выльмӧдӧм дась (пырӧдӧма ${count} вежсьӧм${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Последняя проверка ${age}`,
      branchCommit: (branch, commit) => `Ветка ${branch} · Коммит ${commit}`,
      minAgo: count => `${count} минут сайын`,
      hoursAgo: count => `${count} час сайын`,
      daysAgo: count => `${count} лун сайын`
    },
    config: {
      none: 'Нинӧм',
      noneParen: '(нинӧм)',
      builtinOnly: 'Сӧмын пыртӧм',
      notSet: 'Абу пуктӧм',
      commaSeparated: 'запятойясӧн торйӧдӧм вежӧртасъяс',
      loading: 'OpenAmer конфигурациясӧ пыртӧ...',
      emptyTitle: 'Конфигурируйтны нинӧм абу',
      emptyDesc: 'Тайӧ юкӧнын абу вежласян пуктӧсъяс.',
      failedLoad: 'Пуктӧсъяс эз пыртчыны',
      autosaveFailed: 'Автоматическӧй видзӧм эз артмы',
      imported: 'Конфигурация пыртӧма',
      invalidJson: 'Конфиг JSON абу лӧсялана',
      keepAwakeTitle: 'Компьютерсӧ видзны садь',
      keepAwakeDesc: 'Тайӧ машинасӧ эз узь, медым кузь либӧ войся уджалӧм водзӧ муніс. Дисплей вермас на пемдыны.'
    },
    credentials: {
      pasteKey: 'Ключ пыртны',
      optional: 'Оз ков',
      enterValueFirst: 'Водзӧ пыртӧй вежӧртас.',
      couldNotSave: 'Креденциалсӧ эз вермы видзны.',
      remove: 'Босьтны',
      getKey: 'Ключ босьтны',
      saving: 'Видзӧм',
      pasteLabelKey: label => `Вставьте ключ ${label}`
    },
    envActions: {
      credentialActions: 'Удостоверениеяслӧн действиеяс',
      manageInKeys: 'Веськӧдны API Keys-ын',
      docs: 'Документация',
      hideValue: 'Значениесӧ дзӧртны',
      revealValue: 'Значениесӧ петкӧдлыны',
      replace: 'Вежны',
      set: 'Пуктны',
      clear: 'Чиститны',
      actionsFor: label => `Действия для ${label}`
    },
    gateway: {
      loading: 'Шлюз настройкаяс восьтсьӧны...',
      unavailableTitle: 'Шлюз настройкаяс оз ло',
      unavailableDesc: 'Десктоп IPC вуджӧд оз петкӧдлы шлюз настройкаяс.',
      title: 'Шлюзкӧт йитчӧм',
      envOverride: 'env вежсьӧм',
      intro:
        'OpenAmer Desktop водзвыв кыпӧдӧ аслыс локальнӧй шлюз. Вӧдитчӧй ылын шлюзӧн, кор тіянлы колӧ, мед тайӧ приложение веськӧдлас уже уджалысь OpenAmer backend-ӧн мукӧд машина вылын либӧ эскӧм прокси сайын. Бӧрйӧй улын профиль, мед сійӧ шедас аслыс ылын хост.',
      appliesTo: 'Лӧсялӧ',
      allProfiles: 'Став профильяс',
      defaultConnection: 'Водзвыв йитчӧм быд профильлы, кодлӧн абу аслыс вежсьӧм.',
      envOverrideTitle: 'Окружение переменнӧйяс веськӧдлӧны тайӧ десктоп сессияӧн.',
      envOverrideDesc:
        'Кыскалӧй OPENAMER_DESKTOP_REMOTE_URL да OPENAMER_DESKTOP_REMOTE_TOKEN, мед вӧдитчыны улын видзӧм настройкаӧн.',
      modeTitle: 'Йитӧд режим',
      localTitle: 'Локальнӧй шлюз',
      localDesc: 'Запуститӧй localhost вылын приватнӧй OpenAmer бэкенд. Тайӧ дефолт да уджалӧ оффлайн.',
      inheritTitle: 'Вӧдитчӧй дефолт шлюзӧн',
      inheritDesc: 'Тайӧ профильлысь override-сӧ босьтӧй да вӧдитчӧй дефолт йитӧдӧн.',
      remoteTitle: 'Ылысса шлюз',
      remoteDesc: 'Йитӧй тайӧ десктоп shell-сӧ ылысса OpenAmer бэкендкӧд.',
      remoteAuthHint:
        'Хостируйтӧм шлюзъяс вӧдитчӧны OAuth-ӧн либӧ логинӧн да парольӧн; ас вылын хостируйтӧм шлюзъяс вермасны вӧдитчыны сессия токенӧн.',
      cloudDesc: 'Пырӧй OpenAmer Cloud-ӧ ӧтчыд да бӧрйӧй акаунт выланыд агентъяс пӧвстысь — URL пуктны оз ков.',
      cloudSignIn: 'Пырӧй OpenAmer Cloud-ӧ',
      cloudSignedIn: 'OpenAmer Cloud-ӧ пырӧма',
      cloudNeedsSignIn: 'Пырӧй OpenAmer Cloud-ӧ, медым аддзыны акаунт выланыд агентъяс.',
      cloudSignedInDesc: 'Ті пырӧма. Бӧрйӧй агент улысь; сессия автоматически выльмӧдчӧ.',
      cloudAgentsTitle: 'Тіян агентъяс',
      cloudOrgPickerTitle: 'Бӧрйӧй организация',
      cloudOrgSelect: 'Бӧрйӧй',
      cloudOrgChange: 'Организация вежны',
      cloudLoadingAgents: 'Тіян агентъяс грузитчӧны…',
      cloudNoAgents: {
        before: 'Тайӧ аккаунт вылын агентъяс эз аддзысь. Вӧчӧй ӧти',
        linkText: 'OpenAmer портал',
        after: ', сэсся выльмӧдӧй.'
      },
      cloudRefresh: 'Выльмӧдӧй',
      cloudConnect: 'Йитӧдӧй',
      cloudConnecting: 'Йитчӧ…',
      cloudDiscoverFailed: 'Тэнад OpenAmer Cloud агентъясӧс эз позьӧ загрузитны',
      cloudConnectFailed: 'Сэтшӧм агенткӧд эз позьӧ йитчыны',
      cloudSignInFailed: 'OpenAmer Cloud-ӧ пырӧм эз удайт',
      cloudSignedOutTitle: 'OpenAmer Cloud-сьыс петӧма',
      cloudSignedOutMessage: 'OpenAmer Cloud сессияӧс бырӧдӧма.',
      cloudConnectedTitle: 'Йитчӧма',
      cloudConnectedPill: 'Йитчӧма',
      cloudAgentProvisioning: 'Лӧсьӧдсьӧ…',
      remoteUrlTitle: 'Ылыся URL',
      remoteUrlDesc: 'Ылыся дашборд бэкендлы подув URL. Путь префиксъяс поддерживайтчӧны, шуам, /openamer.',
      probing: 'Видлалсьӧ, кыдзи тайӧ шлюз аутентификациясӧ вӧчӧ…',
      probeError:
        'Тайӧ шлюзӧдз ӧні эз позьӧ воӧдчыны. URL-сӧ видлӧй — аутентификация метод петас, кор сійӧ вочавидзас.',
      signedIn: 'Пырӧма',
      signIn: 'Пырӧй',
      signOut: 'Петны',
      authTitle: 'Аутентификация',
      authSignedInPassword: 'Тайӧ шлюз вӧдитчӧ нимӧн да парольӧн. Ті пырӧма; сессия ачыс выльмӧдчӧ.',
      authSignedInOauth: 'Тайӧ шлюз вӧдитчӧ OAuth. Ті пырӧма; сессия ачыс выльмӧдчӧ.',
      authNeedsPassword: 'Тайӧ шлюз вӧдитчӧ нимӧн да парольӧн. Тайӧ десктоп приложениесӧ авторизуйтны понда пырны.',
      tokenTitle: 'Сессия токен',
      tokenDesc:
        'REST да WebSocket доступ понда вӧдитчӧм дашборд сессия токен. Сохранённӧй токен кольны — пустӧй кольӧ.',
      savedToken: 'видзӧма',
      pasteSessionToken: 'Вставтны сессия токен',
      testRemote: 'Проверитны удалённӧй',
      saveForRestart: 'Видзны локтан перезапуск понда',
      saveAndReconnect: 'Видзны да бӧр йитчыны',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Петкӧдлы desktop.log файл менеджерын — шлюз оз вермы пансьыны, сэк колана.',
      openLogs: 'Восьтны логъяс',
      incompleteTitle: 'Удалённӧй шлюз тыртӧм',
      incompleteSignIn: 'Пырт удалённӧй URL да пыр, удалённӧй вылӧ вуджӧм водзвыв.',
      incompleteToken: 'Пырт удалённӧй URL да сессия токен, удалённӧй вылӧ вуджӧм водзвыв.',
      incompleteSignInTest: 'Пырт удалённӧй URL да пыр, проверитӧм водзвыв.',
      incompleteTokenTest: 'Пырт удалённӧй URL да сессия токен, проверитӧм водзвыв.',
      enterUrlFirst: 'Медводз пырт ылынса URL.',
      restartingTitle: 'Шлюз йитчӧм выльысь кутсьӧ',
      savedTitle: 'Шлюзлӧн настройкаяс видзӧмаӧсь',
      restartingMessage: 'OpenAmer Desktop выльысь йитчӧ видзӧм настройкаясӧн — шелл восьса кольӧ.',
      savedMessage: 'Мӧд выльысь лэдзӧм кежлӧ видзӧма.',
      reachableTitle: 'Ылынса шлюз доступнӧй',
      signedOutTitle: 'Петӧма',
      signedOutMessage: 'Ылынса шлюзлӧн сеанс вештӧма.',
      failedLoad: 'Шлюзлӧн настройкаясӧ оз вермы лэдзыны',
      signInFailed: 'Пыран оз артмы',
      signOutFailed: 'Петан оз артмы',
      testFailed: 'Ылынса шлюз тест оз артмы',
      applyFailed: 'Шлюзлӧн настройкаясӧ оз вермы пуктыны',
      saveFailed: 'Шлюзлӧн настройкаясӧ оз вермы видзны',
      sshTitle: 'SSH пыр йитчы',
      sshDesc:
        'OpenAmer лэдзӧма ылын SSH пыр да туннельӧн йитӧма тайӧ приложениеӧдз — нинӧ оз ков кутны али восьтыны асьтӧ. Ковӧ уджан ключӧн SSH доступ хостӧ.',
      sshTrustHint: 'Медводдза петкӧдӧм хостлӧн ключ доверяйтӧма да пиньтӧма; сэсся вежсьӧмъяс оз лэдзсьӧ.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, али Host алиас ~/.ssh/config-ысь.',
      sshHostPick: 'Бӧрйы хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Хостлӧн алиас ~/.ssh/config-ысь, либӧ Ассяма, медым гижны сійӧ.',
      sshHostCustom: 'Ассяма (пыртӧм киӧн)…',
      sshUserTitle: 'Вӧдитчысь',
      sshUserDesc: 'Куш = ~/.ssh/config либӧ тэнад ӧнія вӧдитчысь.',
      sshUserPlaceholder: '~/.ssh/config-ысь',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Куш = 22 либӧ ~/.ssh/config-ын порт.',
      sshKeyTitle: 'Идентичность файл',
      sshKeyDesc: 'Приватнӧй ключлӧн туй. Куш = ssh-agent либӧ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-лӧн туй (кӧсйысьӧм серти)',
      sshOpenAmerPathDesc: 'Тыр туй ылыса openamer бинарникӧдз. Куш = автодетект.',
      sshOpenAmerPathPlaceholder: 'автодетект',
      sshTestConnection: 'SSH эскерны',
      sshConnect: 'Йитчыны',
      sshButtonsHint: 'Сохранитӧм воӧдчӧ мӧд воськовтӧмӧн. Йитчыны выльысь йитчӧ ӧні.',
      sshIncompleteHost: 'Пырт SSH хост йитчӧм водзӧ.',
      sshErrUnreachable: 'Сійӧ хостӧ SSH-ӧн оз вермы шедӧдны. Эскер хост, порт да тэнад сеть.',
      sshErrAuth:
        'SSH аутентификация эз артмы. Пырт тэнад ключ ssh-agent-ӧ (ssh-add) либӧ пукт IdentityFile ~/.ssh/config-ӧ — OpenAmer лэдзӧ ssh неинтерактивнӧя.',
      sshErrHostKey:
        'Хостлӧн ключ ВЕЖСИС бӧръя йитчӧмсянь. Эскер, мый тайӧ виччысьӧма, сэсся лэдз ssh-keygen -R <host> да выльысь йитчы.',
      sshErrNotInstalled:
        'OpenAmer абу пуктӧма ылысса хост вылӧ. Пуктӧй сійӧс сэтчӧ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) либӧ индӧй OpenAmer-лысь туйсӧ.',
      sshErrPlatform:
        'Ылысса платформа оз весьшӧрт. OpenAmer Desktop SSH режим весьшӧртӧ Linux, macOS да Windows ылысса хостъяс.',
      sshErrTimeout: 'SSH йитӧдлӧн кад помасьӧма. Хост вермас лоны шедйӧдтӧм либӧ узьысь.',
      sshErrUpdateRequired: 'Водзвылын Desktop SSH-ӧн йитчӧм, ылысса хост вылын OpenAmer-сӧ выльмӧдӧй.',
      sshErrUnknown: 'SSH йитӧд абу артмӧма.',
      profileConnection: profile =>
        `Соединение используется только когда «${profile}» является активным профилем. Выберите «Использовать шлюз по умолчанию», чтобы убрать переопределение.`,
      cloudTitle: 'OpenAmer кымӧр',
      cloudSignInTitle: 'OpenAmer кымӧр',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `Подключено к ${name}.`,
      cloudStatusLabel: status => `Статус: ${status}`,
      signInWith: provider => `Войти через ${provider}`,
      authNeedsOauth: provider =>
        `Этот шлюз использует OAuth. Войдите через ${provider}, чтобы авторизовать это приложение.`,
      existingToken: value => `Существующий токен ${value}`,
      connectedTo: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Доступно: ${host} (${platform}) — OpenAmer найден`
    },
    keys: {
      loading: 'API ключьяс да верификацияяс вӧчсьӧны...',
      failedLoad: 'API ключьяс абу вӧчсьӧмаӧсь',
      empty: 'Тайӧ категорияын на нинӧм абу лӧсьӧдӧма.'
    },
    mcp: {
      loading: 'MCP серверъяс вӧчсьӧны...',
      failedLoad: 'MCP конфигурация абу вӧчсьӧма',
      nameRequiredTitle: 'Ним колӧ',
      nameRequiredMessage: 'Сетӧй тайӧ MCP серверлы конфиг ключ.',
      objectRequired: 'Сервер конфигурация колӧ лоны JSON объект.',
      invalidJson: 'MCP JSON абу веськыд',
      saveFailed: 'Сохранитӧм абу артмӧма',
      removeFailed: 'Бырӧдӧм абу артмӧма',
      gatewayUnavailableTitle: 'Шлюз оз шедйӧдчы',
      gatewayUnavailableMessage: 'MCP-сӧ выльысь вӧчӧм водзвылын шлюзкӧд выльысь йитчӧй.',
      reloadedTitle: 'MCP инструментъяс выльысь вӧчсьӧмаӧсь',
      reloadedMessage: 'Выль инструмент схемаяс выль ходъяслы весьшӧртчӧны.',
      reloadFailed: 'MCP выльысь лэдзны эз вермы',
      savedTitle: 'MCP сервер видзӧма',
      newServer: 'Выль сервер',
      reload: 'MCP выльысь лэдзны',
      reloading: 'Выльысь лэдзӧм...',
      emptyTitle: 'MCP серверъяс абу',
      emptyDesc: 'Содтыны stdio либӧ HTTP сервер, медым петкӧдны MCP инструментъяс.',
      disabled: 'джын',
      editServer: 'Серверсӧ вежны',
      name: 'Ним',
      serverJson: 'Сервер JSON',
      remove: 'Косьтны',
      saveServer: 'Серверсӧ видзны',
      test: 'Йитчӧмсӧ прӧверитны',
      testing: 'Прӧверитӧм...',
      testFailed: 'Йитчӧм эз артмы',
      tabServers: 'Серверъяс',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталог лэдзӧм...',
      catalogLoadFailed: 'MCP каталогсӧ лэдзны эз вермы',
      savedMessage: name => `${name} пырӧ вынӧ MCP выль пӧв загрузитӧм бӧрын.`,
      testOk: count => `Йитӧма — ${count} уджкӧлуй${count === 1 ? '' : 's'} позьӧ вӧдитчыны`,
      enableServer: name => `Включить ${name}`,
      disableServer: name => `Выключить ${name}`,
      serverEnabled: name => `${name} ӧзтӧма — пырӧ вынӧ выль сеансъясын.`,
      serverDisabled: name => `${name} кусӧдӧма — пырӧ вынӧ выль сеансъясын.`,
      toggleFailed: name => `Не удалось переключить ${name}`,
      catalogEmpty: 'Каталогын записьяс ӧтчыны.',
      catalogInstalled: 'Вӧршӧма',
      catalogEnabled: 'Включӧн',
      catalogNeedsInstall: 'Сборка лыдза',
      catalogInstall: 'Вӧршны',
      catalogInstalling: 'Вӧрштысь...',
      catalogInstallStarted: name => `Установка ${name}... применится к новым сессиям по завершении.`,
      catalogInstallFailed: name => `Не удалось установить ${name}`,
      catalogEnvPrompt: name => `${name}-лы колӧны пырӧм вылӧ юӧръяс`,
      catalogEnvRequired: 'Заполни лыдзайӧн параметръяс вӧршнысянь.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ӧзтӧма`,
      statusConnecting: 'Підклучайтысь…',
      statusNeedsAuth: 'Аутентификация лыдза',
      statusError: 'Ошибка',
      statusOff: 'Выкл',
      allServers: 'Кык серверъяс',
      authenticatedTitle: 'Аутентифицирован',
      authenticatedMessage: (server, count) => `${server}: ${count} инструмент`,
      waitingForBrowser: 'Браузер лыдзасьны…',
      authenticate: 'Аутентифицировать',
      unsavedConnect: 'Сохранен ӧтчы — mcp.json сохранитны підклучанысь.',
      enableTool: tool => `Включить ${tool}`,
      disableTool: tool => `Выключить ${tool}`,
      noOutput: 'Выход ӧтчы позь.'
    },
    providers: {
      disconnectInTerminal: 'Йитӧдсӧ торкны (терминалын вештӧм командасӧ лэдзӧ)',
      removedTitle: 'Аккаунт вештӧма',
      noProviderKeys: 'Провайдер API ключъяс абу.',
      searchKeys: 'Провайдеръясӧс корсьны…',
      noKeysMatch: 'Тэнад корсьӧмӧн провайдеръяс абу.',
      localEndpoint: {
        title: 'Локальнӧй / аслыспӧлӧс эндпоинт',
        description:
          'OpenAmer-ӧс веськӧдлы кӧть кутшӧм OpenAI-кӧд лӧсялана эндпоинт вылӧ (Zyphra, vLLM, llama.cpp, Ollama, и с.в.).'
      },
      loading: 'Провайдеръяс грузитчӧны...',
      connectAccount: 'Счет подключыны',
      haveApiKey: 'API ключ вось ӧти?',
      intro: 'Вход подписка — API ключ копировать абу. OpenAmer браузер вход вуэ тялысь, сьылы приложение ын.',
      connected: 'Пырисьны',
      collapse: 'Компактны',
      connectAnother: 'Вежон провайдер подключыны',
      otherProviders: 'Вежонъяс провайдеръяс',
      disconnect: 'Вылӧдны',
      removeConfirm: provider => `Удалить ${provider}?`,
      removeExternalGeneric: provider => `${provider} веськӧдсьӧ аслас CLI пыр — бырӧд сійӧ сэтысь.`,
      removeKeyManaged: provider => `${provider} лӧсьӧдӧма API ключ пыр. Бырӧд сійӧ «API ключъяс» юкӧнысь.`,
      removeTerminalConfirm: (provider, command) =>
        `Отключить ${provider}? Это запустит «${command}» в терминале для очистки учетных данных.`,
      removeTerminalRunning: provider => `Выполнение отключения ${provider} в терминале…`,
      removedMessage: provider => `${provider} бырӧдӧма.`,
      failedRemove: provider => `Не удалось удалить ${provider}`
    },
    sessions: {
      loading: 'Архивӧ пуктӧм сессияяс грузитчӧны…',
      archivedTitle: 'Архивӧ пуктӧм сессияяс',
      archivedIntro:
        'Архивӧ пуктӧм сёрнияс бок панельысь дзебсьӧны, но став юӧръяссӧ кольӧны. Архивӧ пуктыны — бок панельын сёрни вылӧ Ctrl/⌘-click вӧч.',
      emptyArchivedTitle: 'Архивӧ нинӧм пуктӧм абу',
      emptyArchivedDesc: 'Сёрнисӧ архивӧ пукты, медым тані дзебны.',
      unarchive: 'Архивысь босьтны',
      deletePermanently: 'Вештны пыр',
      restored: 'Бӧр выльмӧдӧма',
      autoArchiveTitle: 'Автоархивӧ пуктыны важ сёрниясӧ',
      autoArchiveDesc:
        'Автоматически архивӧ пукты сёрниясӧ, кодъясӧс кымынкӧ кад чӧжӧн эн вӧчлы. Кӧчӧм сёрнияс некор оз архивӧ пуктӧ, да нинӧм оз вешт — архивӧ пуктӧм сёрнияс сӧмын татчӧ вуджӧны.',
      autoArchiveDaysLabel: 'Архивӧ пуктыны бӧрын',
      autoArchiveDaysUnit: 'вӧчӧмтӧм лунъяс',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Безвозвратно удалить «${title}»? Это действие нельзя отменить.`,
      autoArchiveFailed: 'Авто-архив выльыдны не уджалӧм',
      defaultDirTitle: 'Стандарт проект папка',
      defaultDirDesc:
        'Новый сессис эм папкаын уджавны, мед тыд дас папка выльыдныс. Озь висьтавны, позьйык дом папка лыддьыны.',
      defaultDirUpdated: 'Стандарт проект папка выльыд — уджав новый чат (Ctrl/⌘+N) мый он уджавны',
      defaultsTo: label => `По умолчанию ${label}.`,
      change: 'Выльыдны',
      choose: 'Сайыдны',
      clear: 'Чистыны',
      notSet: 'Не висьталӧм',
      failedLoad: 'Архив сессис загрузитны не уджалӧм',
      unarchiveFailed: 'Архив вылӧм не уджалӧм',
      deleteFailed: 'Выльыдны не уджалӧм',
      updateDirFailed: 'Стандарт папка выльыдны не уджалӧм',
      clearDirFailed: 'Стандарт папка чистыны не уджалӧм'
    },
    toolsets: {
      webCapabilityUnset: 'Абу лӧсьӧдӧма',
      webUseForSearch: 'Корсьӧм вылӧ вӧдитчӧй',
      webUseForExtract: 'Петкӧдӧм вылӧ вӧдитчӧй',
      webUsedForSearch: 'Корсьӧм бэкенд',
      webUsedForExtract: 'Петкӧдӧм бэкенд',
      loadingModels: 'Модель каталог загрузитчӧ...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Вӧдитчӧма',
      modelDefault: 'дефолт',
      modelInactiveHint: 'Сылӧн модельсӧ вежны медводз тайӧ бэкендсӧ бӧрйӧй.',
      modelSelectedTitle: 'Модель бӧрйӧма',
      terminalBackend: {
        sectionTitle: 'Выполнитӧм бэкенд',
        loading: 'Выполнитӧм бэкендъяс прӧверитчӧны…',
        failedLoad: 'Терминал бэкендъясӧс загрузитны эз артмы',
        ready: 'Дась',
        needsSetup: 'Лӧсьӧдӧм колӧ',
        unavailable: 'Абу вермӧм',
        inUse: 'Вӧдитчӧма',
        selectedTitle: 'Бэкенд бӧрйӧма',
        needsSetupHint: 'Тайӧ бэкендсӧ ӧні бӧрйыны верманныд — командаяс оз артмыны, кытчӧдз лӧсьӧдӧм оз помал.',
        selectedMessage: backend => `Терминалын тшӧктӧмъяс ӧні лоӧны олӧмӧ пӧртӧма ${backend} пыр. Выль сеансъяс вылӧ.`,
        failedSelect: backend => `${backend} бӧрйыны эз артмы`
      },
      loadingConfig: 'Конфигурация загружаетныс',
      savedTitle: 'Креденциал сохранен',
      savedMessage: key => `${key} выльмӧдӧма.`,
      removedTitle: 'Креденциал выльыд',
      removedMessage: key => `${key} бырӧдӧма.`,
      failedSave: key => `Не удалось сохранить ${key}`,
      failedRemove: key => `Не удалось удалить ${key}`,
      failedReveal: key => `Не удалось открыть ${key}`,
      removeConfirm: key => `Удалить ${key} из .env?`,
      set: 'Висьталӧм',
      notSet: 'Не висьталӧм',
      selectedTitle: 'Провайдер сайын',
      selectedMessage: provider => `${provider} ӧні уджалӧ.`,
      failedSelect: provider => `Не удалось выбрать ${provider}`,
      failedLoad: 'Инструмент настройкас загрузкас уджалӧм',
      noProviderOptions:
        'Эм инструмент набор провайдер опцийыс ӧти — активировать да он ворк твой текущий настройка со.',
      noProviders: 'Провайдерыс эз вӧлӧ эмӧсь эм да.',
      ready: 'Вылӧдчӧм',
      needsSignIn: 'Вход паськод',
      needsSetup: 'Настройка паськод',
      openamerIncluded: 'OpenAmer подпискаын входит — вход OpenAmer Portal ын активировать.',
      openamerAuthNeededTitle: 'Вход OpenAmer Portal ын',
      openamerAuthNeededMessage: provider =>
        `${provider} видзӧма, но сійӧ эз заводит уджавны, кытчӧдз ті он пырӧ OpenAmer порталӧ.`,
      openamerAuthSignIn: 'Вход',
      openamerAuthDoneTitle: 'OpenAmer Portal подключен',
      openamerAuthDoneMessage: 'Твой подписка бэкендыс нын активны.',
      openamerAuthFailed: 'OpenAmer Portal вход завершис уджалӧм',
      noApiKeyRequired: 'API ключ паськод эз.',
      postSetupHint: step =>
        `Этому бэкенду требуется однократная установка (${step}). Запускается на этом компьютере — может занять несколько минут.`,
      postSetupInstalledHint: 'Установлен. Повторно запустить настройка только если что-то сломан.',
      postSetupRun: 'Запустить настройка',
      postSetupRerun: 'Повторно запустить настройка',
      postSetupInstalled: 'Установлен',
      postSetupRunning: 'Установка…',
      postSetupStarting: 'Запуск…',
      postSetupCompleteTitle: 'Настройка завершен',
      postSetupCompleteMessage: step => `${step} сувтӧдӧма.`,
      postSetupErrorTitle: 'Видзӧдчӧм локтис паччамись',
      postSetupErrorMessage: step => `Проверьте лог ${step}.`,
      postSetupFailed: step => `Не удалось запустить настройку ${step}`,
      webSearchActive: backend => `Корсьӧм: ${backend}`,
      webExtractActive: backend => `Извлечь: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ӧні веськӧдлӧ веб ${capability}.`,
      failedSelectCapability: provider => `Эз артмы индыны ${provider}`,
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} лоӧ пыртӧма выль сеансъясӧ.`,
      failedSelectModel: model => `${model} бӧрйыны эз артмы`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    model: {
      loading: 'Модель конфигурация загружает...',
      appliesDesc: 'Применяетсӧ кык сессиям. Вылуйтӧ модель выль композерын горячо-обменысь активный чат.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Применяетсӧ...',
      defaultsLabel: 'Стандарт',
      reasoning: 'Рассуждение',
      reasoningOff: 'Выкл',
      defaultsFailed: 'Не удалось сохранить стандартные настройки модели',
      auxiliaryTitle: 'Помогая модели',
      resetAllToMain: 'Сбросить все к главной',
      auxiliaryDesc:
        'Помогая задачи запускаются на главной модели по умолчанию. Назначьте выделенную модель для любой задачи, чтобы переопределить.',
      setToMain: 'Установить на главную',
      change: 'Изменить',
      autoUseMain: 'авто · использовать главную модель',
      providerDefault: '(провайдерын стандарт)',
      fallbackAdd: 'Добавить запасной',
      fallbackEmpty: 'Нет запасных моделей — используется стандартная модель, если она не терпит неудачу.',
      notInCatalog: 'нет в списке моделей этого провайдера — вызовы могут вернуться к запасной.',
      tasks: {
        vision: {
          label: 'Видение',
          hint: 'Изображение анализ'
        },
        web_extract: {
          label: 'Веб вычӧртыны',
          hint: 'Сторін кыкьявны'
        },
        compression: {
          label: 'Сжатыны',
          hint: 'Контекст сжатыны'
        },
        skills_hub: {
          label: 'Навыкъяс центр',
          hint: 'Навык локны'
        },
        approval: {
          label: 'Согласованне',
          hint: 'Аслыс авто-согласованне'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP инструмент маршрутизация'
        },
        title_generation: {
          label: 'Сьӧд генерация',
          hint: 'Сессий сьӧдъяс'
        },
        curator: {
          label: 'Куратор',
          hint: 'Навык использованне обзор'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — это действующая модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска выставляется его провайдеру.',
      staleAux: (count, names, provider) =>
        `${count} отсӧг удж${count === 1 ? '' : 's'} (${names}) на уджалӧ ${provider} вылын, а тэнад шӧр модель вылын абу.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить референсную модель',
      aggregator: 'Агрегатор'
    },
    customEndpoints: {
      title: 'Пользовательские конечные точки',
      delete: 'Удалить конечную точку',
      emptyTitle: 'Нет пользовательских конечных точек',
      emptyDesc: 'Добавьте ниже совместимую с OpenAI конечную точку.',
      providerId: 'ID провайдера',
      endpointUrl: 'URL конечной точки',
      defaultModel: 'Модель по умолчанию',
      apiKey: 'API-ключ',
      useForNewChats: 'Использовать для новых чатов',
      discover: 'Модель-ъяс пырӧм',
      newEndpoint: 'Йöн эндпойнт'
    },
    computerUse: {
      checking: 'Computer Use-ыс статусын текшерӧм…',
      installHint: 'Этот машинана вӧдны һӧн cua-driver бэкенд вӧдӧм.',
      screenRecording: 'Экран сӧнӧм',
      driverHealth: 'Драйвер сӧнӧм',
      ready: 'Computer Use далӧ. Агентлы приложение сӧнӧм кӧй да клик-ъяс кӧлӧм йӧрӧм.'
    },
    uninstall: {
      dangerZone: 'Опаснӧй зона',
      confirm: 'Унвейнстлӧм дисьтӧм',
      action: 'OpenAmer унвейнстлӧм',
      guiTitle: 'Chat GUI тӧдӧн унвейнстлӧм',
      guiDesc: 'Этот десктопнӧй приложение-ыс бӧрӧм. OpenAmer агент, конфигурация да чат-ъяс пыр сӧлӧт.',
      guiConsequence: 'десктопнӧй Chat GUI (этот приложение да его дание-ыс)',
      liteTitle: 'GUI да агент унвейнстлӧм, дание-ым кӧлӧм',
      liteDesc:
        'Приложение-ыс да OpenAmer агент-ыс бӧрӧм, но конфигурация, чат-ъяс да секрет-ъяс кӧлӧм — кӧнӧй унвейнстӧм кӧ.',
      liteConsequence: 'Chat GUI да OpenAmer агент (конфигурация, чат-ъяс да секрет-ъяс кӧлӧт)',
      fullTitle: 'Пырсӧ унвейнстлӧм',
      fullDesc:
        'Приложение-ыс, агент-ыс да пыр пользователь дание — конфигурация, чат-ъяс, график задача-ъяс, секрет-ъяс, лог-ъяс — бӧрӧм.',
      fullConsequence: 'ПЫРСӦ — Chat GUI, OpenAmer агент да пыр конфигурация, чат, секрет да лог-ъяс'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Автоматик толучи порог',
      reloadTo: 'Толучи кӧ',
      reloadToAria: 'Автоматик толучи кӧлӧм сумма',
      turnOffQuestion: 'Автоматик толучи выключим?',
      turnOff: 'Выключим',
      disable: 'Душны',
      openVerification: 'Восьтны видлалӧм страница',
      dismiss: 'Петырны',
      waiting: 'Виччысям видлалӧм йитӧд…',
      verifyToContinue: 'Видлалӧй водзӧ мунны',
      openPortal: 'Восьтны портал',
      currentPlan: 'Ӧнія план',
      scheduled: 'Индысалӧма',
      downgrade: 'Лэччӧдны',
      backToBilling: 'Биллингӧ бергӧдчыны',
      plans: 'Планъяс',
      noPlans: 'Ӧні абу планъяс, кытчӧ вешны.',
      tryAgain: 'Нӧшта видлалӧй'
    },
    memoryProvider: {
      loadFailed: error => `Память провайдерлӧн настройкаяс эз вермы воссьыны: ${error}`,
      retry: 'Нӧшта видлалӧй',
      loading: 'Память провайдерлӧн настройкаяс воссьӧны...',
      settingsTitle: label => `${label} настройкаяс`,
      pillSet: label => `${label} индысалӧма`,
      pillUnset: label => `${label} индысалӧма абу`,
      fullConfig: 'Тыр конфиг…'
    }
  },
  skills: {
    tabSkills: 'Кужанлунъяс',
    tabToolsets: 'Инструментъяс',
    tabHub: 'Визувны шӧрин',
    all: 'Став',
    searchSkills: 'Корсьны кужанлунъяс...',
    searchToolsets: 'Корсьны инструментъяс...',
    refresh: 'Выльмӧдны кужанлунъяс',
    refreshing: 'Кужанлунъяс выльмӧдсьӧны',
    loading: 'Кужанлунъяс пыртсьӧны...',
    noSkillsTitle: 'Кужанлунъяс абу аддзӧмаӧсь',
    noSkillsDesc: 'Видзӧд пышкынджык корсьӧмӧн либӧ мукӧд категорияӧн.',
    noToolsetsTitle: 'Инструмент чукӧръяс абу аддзӧмаӧсь',
    noToolsetsDesc: 'Видзӧд пышкынджык корсьӧмкӧд.',
    noDescription: 'Описание абу.',
    configured: 'Лӧсьӧдӧма',
    needsKeys: 'Колӧ ключъяс',
    visionModelHint:
      'Видзӧдӧм вӧдитчӧ отсасян модель лӧсьӧдӧмӧн — серпасӧн кужан модель бӧрйӧ сэні, абу провайдер серти тані.',
    visionModelLink: 'Бӧрйы видзӧдӧм модель Лӧсьӧдӧмъяс → Модельяс',
    skillsLoadFailed: 'Кужанлунъяс эз пыртсьыны',
    hub: {
      close: 'Петырны',
      files: 'Файлъяс',
      noReadme: 'Тайӧ кужӧмлӧн абу SKILL.md водзвыв видзӧдлас.',
      trust: {
        builtin: 'Пыртӧм',
        trusted: 'Эскӧдан',
        community: 'Котыр'
      },
      verdictSafe: 'Безопаснӧй',
      verdictCaution: 'Внимание',
      verdictDangerous: 'Опаснӧй',
      policyAllow: 'Пуктны позьӧ',
      policyAsk: 'Пуктӧм водзвыв видзӧдны',
      policyBlock: 'Пуктӧмсӧ политика дугдӧдӧма',
      noFindings: 'Безопасность кузя аддзӧмъяс абу.',
      updateStarted: 'Пуктӧм кужӧмъяссӧ выльмӧдӧм...',
      actionFailed: 'Кужӧмӧн удж эз артмы',
      actionLog: 'Удж журнал',
      loadFailed: 'Кужӧм хаб эз воссьы',
      previewFailed: 'Кужӧм водзвыв видзӧдлас эз артмы',
      scanFailed: 'Безопасность сканируйтӧм эз артмы',
      searchFailed: 'Хаб кузя корсьӧм эз артмы',
      searchPlaceholder: 'Кӧрт хабын лыддзавны',
      search: 'Лыддзавны',
      searching: 'Лыддзавны...',
      connectingHubs: 'Кӧрт хабас кыктывны...',
      connectedHubs: 'Кыктысь хабы:',
      featured: 'Вым лыддза кӧртысь',
      landingHint: 'Хабын лыддзавны, устанавливаемые кӧртысь официальной индексын, GitHub-ын да сообщество-ын.',
      noResults: 'Хабын подходящие кӧртысь не лыддзавны.',
      resultCount: (count, ms) => `${count} результат${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Время ожидания истекло: ${sources}`,
      installed: 'Встановлен',
      install: 'Встановть',
      installing: 'Встановка...',
      uninstall: 'Выдалить',
      uninstalling: 'Выдаление...',
      updateAll: 'Обновить установленным',
      updating: 'Обновление...',
      preview: 'Перидлӧк',
      scan: 'Сканывны',
      scanning: 'Сканывны...',
      findings: count => `${count} поиск${count === 1 ? '' : 's'}`,
      installStarted: name => `Установка ${name}...`,
      uninstallStarted: name => `Удаление ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `Ӧзтӧма ${enabled}/${total} инструмент чукӧр`,
    configureToolset: label => `Лӧсьӧд ${label}`,
    toggleToolset: label => `Ӧзты/кусӧд ${label} инструмент чукӧр`,
    toolsetsRefreshFailed: 'Инструмент наборъяс не обновенис',
    skillEnabled: 'Навык вклӧдчӧг',
    skillDisabled: 'Навык выклӧдчӧг',
    toolsetEnabled: 'Инструмент набор вклӧдчӧг',
    toolsetDisabled: 'Инструмент набор выклӧдчӧг',
    appliesToNewSessions: name => `${name} лоӧ пыртӧма выль сеансъясын.`,
    failedToUpdate: name => `${name} выльмӧдны эз артмы`,
    sortMostUsed: 'Кык ӧти найӧ',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Кык ӧти найӧ',
    sortLeastUsedAsc: '↑ Мин найӧ',
    enableAll: 'Вклӧдны выль',
    disableAll: 'Выклӧдны выль',
    disableUnused: 'Выклӧдны не найӧс',
    bulkUpdated: count => `Выль сеансъяслы выльмӧдӧма ${count} ${count === 1 ? 'item' : 'items'}.`,
    bulkNoChange: 'Менявныс небыд',
    usageCount: count => `Вӧдитчӧма ${count}×`,
    provenance: {
      agent: 'Лыддьӧм',
      bundled: 'Встроенной',
      hub: 'Хаб'
    },
    emptyNoneFound: noun => `Не найден ${noun}`,
    emptyNothingMatches: query => `Ничего не соответствует «${query}».`,
    emptyNoneAvailable: noun => `Нет доступных ${noun}.`,
    changesApplyNewSessions: 'Озменяяс локтас новых сессиямись',
    skillUpdated: 'Навык обновлен',
    edit: 'Редактировать',
    archive: 'Архив',
    skillArchivedTitle: 'Кӧрт архивӧдчӧг',
    skillArchivedMessage: 'Можна восстановть openamer curator restore-ын.',
    tabPlugins: 'Плагинъяс',
    searchPlugins: 'Поиск плагинъяс...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагинъяс не видоны',
    pluginsEmptyDesc: 'Установитны Git репозиторийлы — плагинъяс не вериты, пока сэвъяс не включитны.',
    pluginsNoMatch: 'Поисклы плагинъяс не видоны',
    pluginsLoadFailed: 'Плагинъяс загрузить можнӧк',
    pluginsInstall: 'Установить',
    pluginsInstallOk: name => `Плагин "${name}" установлены`,
    pluginsInstallFailed: 'Установка не сэвӧны',
    pluginsInstallPlaceholder: 'владелец/репо или https://github.com/владелец/репо',
    pluginsRescan: 'Пересканировать',
    pluginsRescanFailed: 'Пересканирование не сэвӧны',
    pluginsStatusDisabled: 'выключены',
    pluginsStatusEnabled: 'включены',
    pluginsSearchFailed: 'GitHub поиск не сэвӧны',
    pluginsDiscoverAction: query => `Поиск GitHub-лы "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозиторийӧн открыты openamer-plugin для "${query}"`,
    pluginsDiscoverEmpty: query =>
      `ГитХаб вылын "${query}" понда нинӧм абу — корсьӧм аддзӧ сӧмын openamer-plugin темаа репозиторийяс, а аутентификациятӧм ГитХаб корсьӧм лимитӧма. Татчӧ дзьӧсь owner/repo пуктӧй.`,
    pluginsStatusInactive: 'неактивны',
    pluginsToggleFailed: 'Плагин статус вальӧсьны можнӧк'
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody:
        'Тайӧ лӧсьӧдӧ выль черновикъяслысь набор, тайӧс заводитчӧм чутӧн босьтӧмӧн. Тайӧ вермас босьтны некымын минут.',
      genericError: 'Генерация эз артмы — нӧшта эскӧд либӧ бӧрйы индӧд.',
      referenceImageTooLarge: 'Индӧд серпасыс тым ыджыд. Вӧдитчы 16 МБ-ысь ичӧт серпасӧн.',
      referenceImageInvalid: 'Тайӧ индӧд серпасӧс эз вермы лыддьыны. Эскӧд PNG, JPG, WebP либӧ GIF.',
      adopt: 'Примитны',
      startOver: 'Выльысь заводитны',
      title: 'Пемӧс вӧчны',
      placeholder: 'Пемӧс йылысь гиж, медым вӧчны…',
      promptHint: 'Гиж описание, сэсся пачкы Enter, медым лӧсьӧдны нёль вид.',
      readyHint: 'Пачкы Enter, медым описаниесьыд лӧсьӧдны нёль вид.',
      generate: 'Вӧчны',
      generating: 'Вӧчсьӧ…',
      retry: 'Выльысь',
      hatch: 'Петкӧдны',
      spawning: 'Петкӧдсьӧ…',
      hatching: 'Тэнад пемӧс петкӧдсьӧ…',
      hatchingSub: 'Ловзьӧдӧ…',
      hatched: 'Петіс!',
      hatchComposing: 'Ӧтувтсьӧ…',
      hatchSaving: 'Зэв матын…',
      namePlaceholder: 'Пемӧслы ним сет',
      staleBackend: 'Выльмӧд OpenAmer, медым вӧчны пемӧсъяс.',
      backgroundHint: 'Тэ верман тайӧс петырны — OpenAmer юӧртас, кор помалӧ.',
      slowProviderHint: 'Тайӧ вермас босьтны некымын минут.',
      remix: 'Выльысь лӧсьӧдны',
      remixConfirmTitle: 'Тайӧ видсӧ выльысь лӧсьӧдны?',
      hatchRow: (_state, done, total) => `Отрисовка кадра ${done} из ${total}…`
    },
    installTheme: {
      title: 'Пуктны тема…',
      pageTitle: 'Пуктны тема',
      placeholder: 'Корсьны VS Code Marketplace-ысь...',
      loading: 'Marketplace-ын корсьӧ...',
      error: 'Marketplace-ӧ эз вермы шедӧдны.',
      empty: 'Абу тусьӧдчӧм темаяс.',
      install: 'Пуктны',
      installing: 'Пуктӧ...',
      installed: 'Пуктӧма',
      installs: count => `${count} пуктӧм`
    },
    settingsFields: 'Настройкаяслӧн пӧльяс',
    mcpServers: 'MCP серверъяс',
    archivedChats: 'Архивитӧм сёрниъяс',
    sections: {
      maintenance: 'Видзӧм',
      sessions: 'Сессияяс',
      system: 'Система',
      usage: 'Вӧдитчӧм'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резервнӧй копияяс, куратор да память юӧръяс',
      sessions: 'Сессияяс корсьны да веськӧдлыны',
      system: 'Статус, логъяс да системаса действиеяс',
      usage: 'Токен, дон да навык активность кад сьӧрті'
    },
    nav: {
      newChat: {
        title: 'Выль сессия',
        detail: 'Пондыны выль сессия'
      },
      settings: {
        title: 'Настройкаяс',
        detail: 'Настройтны OpenAmer десктоп'
      },
      skills: {
        title: 'Возможностьяс',
        detail: 'Навыкъяс, инструментъяс да MCP серверъяс'
      },
      messaging: {
        title: 'Сообщениеяс',
        detail: 'Настройтны Telegram, Slack, Discord да мукӧд'
      },
      artifacts: {
        title: 'Артефактъяс',
        detail: 'Видзӧдны лӧсьӧдӧм выводъяс'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессияяс панель',
        detail: 'Сессияяс корсьны, закрепитны да веськӧдлыны'
      },
      system: {
        title: 'Система панель',
        detail: 'Шлюз статус, логъяс, выльысь пондыны/обновитны'
      },
      usage: {
        title: 'Выпьян панел',
        detail: 'Токен, вал, да навык активность'
      }
    },
    close: 'Управление центр пудзитны',
    paletteTitle: 'Команд палитра',
    back: 'Кык',
    searchPlaceholder: 'Сессийяс, видъяс да действиеяс пондыштны',
    goTo: 'Войтны',
    goToSession: 'Сессия войтны',
    branches: 'Куяяс',
    commands: 'Командаяс',
    startInBranch: branch => `Новый чат в ${branch}`,
    commandCenter: 'Командаяс центp',
    appearance: 'Вонсалань',
    settings: 'Настройкаяс',
    changeTheme: 'Тема сьыктыны',
    changeColorMode: 'Колöр режим сьыктыны…',
    pets: {
      title: 'Питoмцяс',
      placeholder: 'Питoмцяс пoйтыны…',
      loading: 'Петдекс галерея вӧвтыны…',
      error: 'Петдекс галерея кöр пoйдa вӧлi.',
      staleBackend: 'OpenAmer перезапускыны, пытш питoмцяс лoгaны — бэкенд эм вaжaлoм вӧлi.',
      empty: 'Питoмцяс вӧлi вaл пoдхоядяс.',
      turnOff: 'Пуктaны',
      turnOn: 'Кыктыны',
      installed: 'Встановленa',
      generatedTag: 'Генерирован',
      adoptFailed: 'Тот питoмца усыновитчыны вӧлi вaл.',
      toggleFailed: 'Питoмца вольтыны вӧлi вaл.',
      noneAvailable: 'Питoмцяс вӧлi вaл достyпнaяс — кöртыны оныс далысь установкаыны.'
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сеансы',
    refresh: 'Ярнитуй',
    refreshing: 'Ярнитуйтыс...',
    noResults: 'Соответствующий вылӧ тодмас.',
    pinSession: 'Сеанс пинть',
    unpinSession: 'Сеанс пинтьысь лэччӧм',
    exportSession: 'Сеанс экспорт',
    deleteSession: 'Сеанс выйсывны',
    noSessions: 'Сеансы ещӧж ог.',
    gatewayRunning: 'Сообщение гейт работайт',
    gatewayStopped: 'Сообщение гейт стоп',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активные сессии ${count}`,
    restartGateway: 'Гейт перезапустить',
    gatewayRestartFailed: 'Гейт перезапуск не удался.',
    updateOpenAmer: 'OpenAmer ярнитуй',
    actionRunning: 'работайт',
    actionDone: 'готово',
    actionFailed: 'не удался',
    actionStartedWaiting: 'Операция запущенась, статуслы вожсь...',
    loadingStatus: 'Статус загрузкась...',
    recentLogs: 'Отысь логъяс',
    noLogs: 'Логъяс ӧтчӧ загруженны.',
    days: count => `${count}д`,
    statSessions: 'Сессийяс',
    statApiCalls: 'API вызовъяс',
    statTokens: 'Токенъяс в/ысь',
    statCost: 'Вожтавны сумма',
    actualCost: cost => `фактический ${cost}`,
    loadingUsage: 'Использование загрузкась...',
    noUsage: period => `Нет данных об использовании за последние ${period} дн.`,
    retry: 'Возьмысь дас',
    dailyTokens: 'Лунсянь токенъяс',
    input: 'Ввод',
    output: 'Вывод',
    noDailyActivity: 'Лунсянь активность ом.',
    topModels: 'Ворми модели',
    noModelUsage: 'Модели ӧтчӧ использованы.',
    topSkills: 'Ворми навыки',
    noSkillActivity: 'Навыки ӧтчӧ использованы.',
    actions: count => `${count} действий`,
    logFile: 'Лог файл',
    logLevel: 'Уровень',
    logSearchPlaceholder: 'Лог строкас фильтровать...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Doctor куритны',
      doctorDesc: 'Установка, конфиг да провайдерыс здоровье проверять',
      securityAudit: 'Безопасность аудит',
      securityAuditDesc: 'Конфиг да навыкыс рискованные настройкас сканировать',
      backup: 'Резервная копия создать',
      backupDesc: 'Конфиг, воспоминания, навыки да сессиис архивировать',
      debugShare: 'Отладка делиться',
      debugShareDesc: 'Отредактированный отчет + логи загрузить, делиться ссылкас получить (6ч автоудалить)',
      debugShareRunning: 'Отладка отчет загружается...',
      debugShareLinks: 'Делиться ссылкас',
      debugShareFailed: 'Отладка делиться не удался',
      copyLink: 'Ссылка копировать',
      linkCopied: 'Ссылка скопирован',
      curator: 'Навык куратор',
      curatorDesc: 'Фоновый обзор, агентом созданные устаревшие навыкыс архивирующий',
      curatorPaused: 'Приостановлен',
      curatorActive: 'Активный',
      curatorDisabled: 'Отключен',
      curatorLastRun: when => `Последний запуск ${when}`,
      curatorNeverRan: 'Не вӧвны',
      pause: 'Пауза',
      resume: 'Продовжитны',
      runNow: 'Вӧвны нын',
      memoryData: 'Меморис дата',
      memoryDataDesc: 'Встроеннӧй меморис файлъяс вліяны кык сессиын',
      memoryProvider: name => `Активный провайдер: ${name}`,
      builtinMemory: 'встроеннӧй',
      memoryFile: 'Агентс меморис (MEMORY.md)',
      userFile: 'Пользовательс профиль (USER.md)',
      bytes: size => size,
      empty: 'пустой',
      resetMemory: 'Меморис сброситны',
      resetUser: 'Профиль сброситны',
      resetAll: 'Муяс сброситны',
      resetConfirm: target => `Удалить ${target}? Это действие необратимо.`,
      resetDone: files => `Удалено ${files}.`,
      resetFailed: 'Меморис сброс не вӧвны',
      actionStarted: name => `${name} запущено — слежение за журналом...`,
      actionFailed: name => `Не удалось запустить ${name}`,
      running: 'Вӧвны...',
      viewLog: 'Действийс журнал'
    }
  },
  messaging: {
    disabled: 'Отключитӧм',
    unsavedChanges: 'Видзтӧм вежсьӧмъяс',
    saving: 'Видзӧм...',
    saveChanges: 'Видзны вежсьӧмъяс',
    saved: 'Видзӧм',
    replaceValue: 'Вежны ӧнія значение',
    openDocs: 'Восьтыны документъяс',
    restartToApply: 'Тайӧ вежсьӧм вынӧ пырӧ шлюз выльысь лэптӧм бӧрын.',
    restartToReconnect: 'Выль удостоверениеяс вынӧ пырӧны шлюз выльысь лэптӧм бӧрын.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Лӧсьӧдны бот @BotFather-кӧд, сэсся пуктыны сы тэныд сетӧм токен.',
        placeholder: 'Пуктыны Telegram бот токен'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Позьдӧм Telegram пользователь ID',
        help: 'Рекомендуйтӧм. @userinfobot-ысь запятойӧн юкӧм лыд ID. Тайӧтӧг быдӧн вермас гижны тэнад ботлы личнӧ.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Колӧ сӧмын сэтшӧм сетьясын, кытӧн Telegram блокируйтӧм.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Лӧсьӧдны приложение Discord Developer Portal-ын, содтыны бот, сэсся пуктыны сылӧн токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Позьдӧм Discord пользователь ID',
        help: 'Рекомендуйтӧм. Запятойӧн юкӧм Discord пользователь ID.'
      },
      SLACK_APP_TOKEN: {
        help: 'Вӧдитчӧй Socket Mode-лы колӧ приложение токенӧн.',
        placeholder: 'Slack приложение токен пукты',
        label: 'Slack приложение токен'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Лӧсялана Slack вӧдитчысь ID-яс',
        help: 'Рекомендуйтӧ. Slack вӧдитчысь ID-яс, запятӧйӧн торйӧдӧм.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Лӧсялана вӧдитчысь ID-яс',
        help: 'Рекомендуйтӧ. Mattermost вӧдитчысь ID-яс, запятӧйӧн торйӧдӧм.'
      },
      MATRIX_HOMESERVER: {
        label: 'Вӧтанін сервер URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Пырӧдчӧм токен'
      },
      MATRIX_USER_ID: {
        label: 'Бот вӧдитчысь ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Лӧсялана Matrix вӧдитчысь ID-яс',
        help: 'Рекомендуйтӧ. Вӧдитчысь ID-яс, запятӧйӧн торйӧдӧм, @user:server форматӧн.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal йитӧдлӧн URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Уджалӧ signal-cli REST йитӧдлӧн URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефон номер',
        help: 'Номер, регистрированный вӧлӧм signal-cli пуэн.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Відпуктыны стіль',
        help: 'Яра, вермысь, ёна вылӧ.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дозволить вермас Discord-пользовательяс',
        help: 'Только разрабатывны. Тшӧтш вермас, кыдзи ботьсянь DM сёрмыны allowlist-вылӧ.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Дом канал ID',
        help: 'Канал, кутш ботьс проактивнӧй сёрмас (cron вывод, напоминаниеяс).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Дом канал лун',
        help: 'Лун дом канал логъяс да статус выводын.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Дозволить вермас iMessage-пользовательяс',
        help: 'Тшӧтш вермас, пассьыны BlueBubbles allowlist.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Дозволить вермас Mattermost-пользовательяс'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Дом канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Дозволить вермас QQ-пользовательяс'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ дом канал',
        help: 'Стандарт канал ёна группа cron доставкас.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ дом канал лун'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токен',
        help: 'Варны бот токен OAuth & Permissions-ысь твой Slack приложение устаноўка потысь.',
        placeholder: 'Вставны Slack бот токен'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Допущеннысь Signal пользовательяс',
        help: 'Рекомендуетсӧ. Запятаясь вежсьыны Signal идентификаторяс.'
      },
      WHATSAPP_ENABLED: {
        label: 'Включит WhatsApp пу',
        help: 'Автоматическӧй устанавливаетсӧ переключательын одзись. Не письтӧ, ещӧ не ведаеш, кыдзи нужна.'
      },
      WHATSAPP_MODE: {
        label: 'Пу режим'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Допущеннысь WhatsApp пользовательяс',
        help: 'Рекомендуетсӧ. Запятаясь вежсьыны телефон номеръяс или WhatsApp ID-яс.'
      }
    },
    search: 'Сообщениис поиск...',
    loading: 'Мессенджерс платформъяс загрузка...',
    loadFailed: 'Мессенджерс платформъяс не загрузисны',
    states: {
      connected: 'Подключен',
      connecting: 'Підклучанне',
      disabled: 'Локтіс',
      fatal: 'Паськӧд',
      gateway_stopped: 'Пасьта шлюз локтіс',
      not_configured: 'Настройка потребна',
      pending_restart: 'Перезапуск потребна',
      retrying: 'Сэні пытаясь',
      startup_failed: 'Запуск паськӧд'
    },
    unknown: 'Тундара',
    hintPendingRestart: 'Шлюз перезапустите статус строкаын, тадзи эзменение вежсьыны.',
    hintGatewayStopped: 'Шлюз запустите статус строкаын, тадзи підклучанне вежсьыны.',
    credentialsSet: 'Креденциалы вӧвтны',
    needsSetup: 'Настройка потребна',
    gatewayStopped: 'Пасьта шлюз локтіс',
    getCredentials: 'Креденциалы возьмите',
    openSetupGuide: 'Настройка руководство откройте',
    required: 'Потребна',
    recommended: 'Рекомендовано',
    advanced: count => `Дополнительно (${count})`,
    noTokenNeeded:
      'Эта платформа токен не потребна здесь. Настройка руководство выше используйте, потом его ниже включите.',
    enabled: 'Вӧвтны',
    clearField: key => `Очистить ${key}`,
    enableAria: name => `Включить ${name}`,
    disableAria: name => `Выключить ${name}`,
    platformEnabled: name => `${name} включитӧма`,
    platformDisabled: name => `${name} отключитӧма`,
    setupSaved: name => `${name} лӧсьӧдӧм видзӧма`,
    keyCleared: key => `${key} очиститӧма`,
    setupUpdated: name => `${name} лӧсьӧдӧм выльмӧдӧма.`,
    failedUpdate: name => `Ошибка обновления ${name}`,
    failedSave: name => `Ошибка сохранения ${name}`,
    failedClear: key => `Ошибка очистки ${key}`,
    platformIntro: {}
  },
  webhooks: {
    fieldDescription: 'Висьталӧм',
    fieldDescriptionPlaceholder: 'Мый тайӧ вебхук вӧчӧ (тӧд вылӧ босьттӧм)',
    fieldEvents: 'Лоӧмъяс',
    fieldEventsPlaceholder: 'запятойясӧн янсӧдӧм, ставлы кольӧй пустӧй',
    fieldSkills: 'Кужӧмъяс',
    fieldSkillsPlaceholder: 'запятойясӧн янсӧдӧм кужӧмъяслӧн нимъяс (тӧд вылӧ босьттӧм)',
    fieldDeliver: 'Кытчӧ мӧдӧдны',
    fieldDeliverOnly: 'Сӧмын payload мӧдӧдны',
    fieldPrompt: 'Юалӧм',
    fieldPromptPlaceholder: 'Инструкцияяс агентлы, кор тайӧ вебхук лоӧ (тӧд вылӧ босьттӧм)',
    nameRequired: 'Ним колӧ',
    create: 'Лӧсьӧдны',
    creating: 'Лӧсьӧдӧ...',
    created: 'Лӧсьӧдӧма',
    copy: 'Копируйтны',
    deliverOptions: {
      log: 'Журнал',
      email: 'Электрон почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      github_comment: 'GitHub комментарий'
    },
    search: 'Вебхукъяс пондыш...',
    loading: 'Вебхукъяс загружаетсӧ...',
    loadFailed: 'Вебхукъяс загрузитчыны не уджалӧм',
    subscriptions: (count: number) => `Подписки (${count})`,
    hint: 'Подпискаяс измений горячей перезагрузкаӧй получатель запущӧмкодь. Отключеннысь подпискаяс входящӧй событиеяс отвергает.',
    empty: 'Вебхук подпискаяс ещӧ омыл.',
    disabledTitle: 'Вебхук получатель отключен',
    disabledBody:
      'Вебхукъяс — отдельная шлюз платформа. Включит ӧны тут входящӧй HTTP событиеяс приемны; чат каналъяс нужнысь толь ӧти, кодь подписка доставляет Telegram, Discord, Slack, или дерт канал.',
    enable: 'Вебхукъяс включит',
    enabling: 'Включаетсӧ...',
    enabled: (name: string) => `Лӧсьӧдӧма: "${name}"`,
    disabled: (name: string) => `Лӧсьӧдтӧм: "${name}"`,
    enableRow: 'Включит',
    disableRow: 'Отключит',
    delete: 'Удалит',
    deleting: 'Выдаланье...',
    deleted: 'Вебхук выдалана',
    deleteTitle: 'Выдаланит вебхук',
    deleteDescPrefix: 'Тод мочкӧд выдалана',
    deleteDescSuffix: '. Тод он вертасьны.',
    deleteFailed: (name: string) => `Не удалось удалить «${name}»`,
    toggleFailed: (name: string) => `Не удалось обновить «${name}»`,
    newSubscription: 'Вун подписка',
    restarting: 'Шлюз перезагружайтсьы...',
    restartNeeded: 'Вебхукъяс вӧвсьны, ног шлюз уна сьӧкыд перезагрузка вежсьыс, ӧтлаад приемник онлайн олысьны.',
    restartGateway: 'Перезагрузит шлюз',
    restartingGateway: 'Перезагрузка...',
    restartFailed: (detail: string) => `Ошибка перезапуска шлюза${detail}`,
    enabledRestarting: 'Вебхукъяс вӧвсьны; шлюз перезагрузка...',
    all: '(выль)',
    deliverOnly: 'тӧд доставка',
    createdTitle: 'Подписка создана',
    createdSecretHint: 'Копийт сьӧкыд нын — тод ӧтлаас раз показана.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Секрет (показан раз)',
    done: 'Выйтӧм',
    fieldName: 'Лун',
    fieldNamePlaceholder: 'ыджыт github-push',
    createFailed: (detail: string) => `Ошибка создания: ${detail}`
  },
  profiles: {
    renameMenu: 'Нимсӧ вежӧдны…',
    editSoul: 'SOUL.md-сӧ вежӧдны…',
    copySetup: 'Лӧсьӧдӧмсӧ копируйтны',
    copying: 'Копируйтӧ...',
    modelLabel: 'Модель',
    skillsLabel: 'Навыкъяс',
    notSet: 'Абу индӧма',
    soulDesc: 'Тайӧ профиляс пыртӧм системаса юрвыв текст да персона индӧдъяс.',
    soulOptional: 'абу колана',
    soulPlaceholderCloned: 'клонируйтӧма',
    soulPlaceholderEmpty: 'тыртӧм',
    unsavedChanges: 'Видзӧмтӧм вежсьӧмъяс',
    loadingSoul: 'SOUL.md лыддьӧм...',
    emptySoul: 'Тыртӧм SOUL.md — персона гижны кутӧй...',
    saving: 'Видзӧм...',
    saveSoul: 'Видзны SOUL.md',
    deleteTitle: 'Профильсӧ вештыны?',
    deleteDescPrefix: 'Тайӧ вештас',
    deleteDescMid: 'да вештас сылысь',
    deleteDescSuffix: 'каталогсӧ. Тайӧ оз вермы бӧр воссявны.',
    soulSaved: 'SOUL.md видзӧма',
    failedLoad: 'Профильясӧ эз вермы восьтны',
    failedDelete: 'Профильсӧ эз вермы чышкыны',
    failedCopy: 'Лӧсьӧдан командасӧ эз вермы копируйтны',
    failedLoadSoul: 'SOUL.md-сӧ эз вермы восьтны',
    failedSaveSoul: 'SOUL.md-сӧ эз вермы видзны',
    failedCreate: 'Профильсӧ эз вермы вӧчны',
    failedRename: 'Профиль нимсӧ эз вермы вежны',
    close: 'Профили локны',
    nameHint: 'Малӧн буквы, цифры, дефисы да подчеркивания. Восьмась кык букваысь ли цифраысь.',
    title: 'Профили',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профили пон...',
    loading: 'Профили загрузка...',
    newProfile: 'Новый профиль',
    allProfiles: 'Вся профили',
    showAllProfiles: 'Вся профили показь',
    switchToProfile: name => `Переключиться на ${name}`,
    manageProfiles: 'Профили удор...',
    actionsFor: name => `Действия для ${name}`,
    color: 'Вӧв...',
    colorFor: name => `Цвет для ${name}`,
    setColor: color => `Установить цвет ${color}`,
    autoColor: 'Авто',
    noProfiles: 'Профили ещӧж ог.',
    selectPrompt: 'Профиль сьӧктӧм, детали видз.',
    refresh: 'Профили обновлять',
    refreshing: 'Профили обновление',
    default: 'стандарт',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Среда',
    defaultBadge: 'Стандарт',
    rename: 'Ным сьыны',
    soulPlaceholder: mode => `Системный промпт / личность для этого профиля.
Оставьте пустым, чтобы использовать значение по умолчанию для ${mode}.`,
    deleting: 'Выльыс...',
    createDesc: 'Профилис — OpenAmer-ын уникальнӧй средаъяс: отдӧльнӧй конфиг, навыкьяс да SOUL.md.',
    nameLabel: 'Нӧв',
    cloneFrom: 'Копироватьысь',
    cloneFromNone: 'Эч (пустой)',
    cloneFromDesc: 'Копирует конфиг, навыкьяс да SOUL.md выбраннӧй профильысь.',
    cloneFromDefault: 'Копироватьысь стандартнӧй',
    cloneFromDefaultDesc: 'Копировать конфиг, навыкьяс да SOUL.md твой стандартнӧй профильысь.',
    invalidName: hint => `Недопустимое имя. ${hint}`,
    nameRequired: 'Нӧв нужнӧй.',
    creating: 'Создает...',
    createAction: 'Создать профиль',
    renameTitle: 'Переименовать профиль',
    renameDescPrefix: 'Переименованием обновляет профиль директорий да обертка скриптъяс',
    renameDescSuffix: '.',
    newNameLabel: 'Новый нӧв',
    renaming: 'Переименовывает...',
    created: 'Профиль создан',
    renamed: 'Профиль переименован',
    deleted: 'Профиль удален',
    setupCopied: 'Настройка команда скопирован'
  },
  cron: {
    close: 'Cron тупкыны',
    title: 'Планӧма уджъяс',
    search: 'Cron уджъяс корсьны...',
    loading: 'Cron уджъяс лэдзсьӧны...',
    states: {
      enabled: 'Лэдзӧма',
      scheduled: 'Планӧма',
      running: 'Уджалӧ',
      paused: 'Чӧвтӧма',
      disabled: 'Лэдзтӧм',
      error: 'Ошибка',
      completed: 'Помавӧма'
    },
    deliveryLabels: {
      local: 'Тайӧ рабочий стол',
      email: 'Электроннӧй почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Быд лун',
      weekdays: 'Уджлунъяс',
      weekly: 'Быд вежон',
      monthly: 'Быд тӧлысь',
      hourly: 'Быд час',
      'every-15-minutes': 'Быд 15 минут',
      custom: 'Аслыспӧлӧс'
    },
    scheduleHints: {
      daily: 'Быд лун 9:00',
      weekdays: 'Выльлунсянь пекничаӧдз 9:00',
      weekly: 'Быд выльлун 9:00',
      monthly: 'Быд тӧлысьлӧн медводдза лун 9:00',
      hourly: 'Быд час заводитчигӧн',
      'every-15-minutes': 'Быд 15 минут',
      custom: 'Cron синтаксис либӧ сёрни кыв'
    },
    days: {
      '0': 'Вежалун',
      '1': 'Выльлун',
      '2': 'Воторник',
      '3': 'Шӧрлун',
      '4': 'Четверг',
      '5': 'Пекнича',
      '6': 'Суббота',
      '7': 'Вежалун'
    },
    topOfHour: 'Быд час заводитчигӧн',
    newCron: 'Выль cron',
    emptyDescNew:
      'Cron выражение серти промптлӧн расписание тӧрт. OpenAmer сійӧ уджалӧдӧ да результатъяссӧ сетӧ тэнад бӧрйӧм инӧ.',
    emptyDescSearch: 'Видзӧд шырокджык корсьӧм запросӧн.',
    emptyTitleNew: 'Расписаниеа уджъяс на абу',
    emptyTitleSearch: 'Нинӧм абу шедӧма',
    last: 'Бӧръя:',
    next: 'Мӧд:',
    noRuns: 'Запускъяс на абу',
    manage: 'Веськӧдлыны',
    showRuns: 'Петкӧдлы запускъяс',
    hideRuns: 'Дзеб запускъяс',
    runHistory: 'Запускъяс история',
    actionsTitle: 'Cron уджлӧн действиеяс',
    failedSave: 'Крон уджсӧ видзӧм эз артм',
    editTitle: 'Крон уджсӧ вежны',
    createTitle: 'Выль крон удж',
    editDesc: 'График, промпт либӧ ыстӧм ин веж. Вежсьӧмъяс воссясны мӧд удж вылын.',
    createDesc:
      'Промптсӧ автоматически петкӧдлӧм вылӧ графикӧ пукты. Крон синтаксисӧн либӧ «быд 15 минут» кодь естественнӧй фразаӧн вӧдит.',
    nameLabel: 'Ним',
    namePlaceholder: 'Асывся юӧр',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Менам лыддьӧмтӧм Slack нитъяссӧ дженьыд петкӧдлы да медбур 5-сӧ emailӧ ыстӧй...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Ыстӧм ин',
    deliverNeedsHomeChannel: 'Водзӧ пукты горт канал',
    modelLabel: 'Модель',
    modelDefault: 'Водзвыв пуктӧм (глобальнӧй модель)',
    customScheduleLabel: 'Асшӧр график',
    customPlaceholder: '0 9 * * * либӧ уджлунъяс 9 часын',
    customHint: 'Крон выражение, либӧ «быд час» либӧ «уджлунъяс 9 часын» кодь фразаяс.',
    optional: 'Ковтӧм',
    promptRequired: 'Промпт ков.',
    promptScheduleRequired: 'Промпт да график ков.',
    scheduleRequired: 'График колӧ.',
    scriptOnlyEditHint: 'Скрипт сӧмын удж (AI промпттӧм). Удж id:',
    saveChanges: 'Вежсьӧмъяс видзны',
    createAction: 'cron лӧсьӧдны',
    tabs: {
      jobs: 'Уджъяс',
      blueprints: 'Шаблонъяс'
    },
    blueprints: {
      tab: 'Шаблонъяс',
      startFrom: 'Заводитны',
      custom: 'Ас ног',
      subtitle: 'Готовӧй автоматизацияяс',
      dialogDesc: 'Детальясӧс тыртӧй да график лӧсьӧдӧй.',
      scheduleIt: 'График лӧсьӧдны',
      scheduling: 'График лӧсьӧдсьӧ...',
      scheduled: 'Шаблон графикӧ пуктӧма',
      loading: 'Шаблонъяс загрузитчӧны...',
      failedLoad: 'Шаблонъяс загрузитны эз артмы',
      emptyTitle: 'Шаблонъяс абу',
      emptyDesc: 'Тайӧ бэкенд вылын автоматизация шаблонъяс абу.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `день ${value}`,
    everyDayAt: time => `Каждый день в ${time}`,
    weekdaysAt: time => `По будням в ${time}`,
    everyDayOfWeekAt: (day, time) => `Каждый ${day} в ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ежемесячно ${dayOfMonth}-го числа в ${time}`,
    everyHourAt: minute => `Каждый час в :${minute}`,
    actionsFor: title => `Действия для ${title}`,
    resume: 'Продолжить cron',
    pause: 'Приостановить cron',
    resumeTitle: 'Продовжыны',
    pauseTitle: 'Пауза',
    triggerNow: 'Нын запуститны',
    edit: 'Cron редактировтны',
    deleteTitle: 'Cron задачу удалитны?',
    deleteDescPrefix: 'Сы удалит',
    deleteDescSuffix: 'Ӧтипас. Сыктысь лыдзас срабатыватыны.',
    deleting: 'Удаление...',
    resumed: 'Cron продолжена',
    paused: 'Cron пауза',
    triggered: 'Cron запущена',
    deleted: 'Cron удалена',
    created: 'Cron создана',
    updated: 'Cron обновлена',
    failedLoad: 'Cron задачи загрузитны не удaлocь',
    failedUpdate: 'Cron задачу обноветны не удaлocь',
    failedTrigger: 'Cron задачу запуститны не удaлocь',
    failedDelete: 'Cron задачу удалитны не удaлocь',
    runOk: 'ӦК',
    runFailed: 'Артмытӧм'
  },
  artifacts: {
    refreshing: 'Артефактъяс выльмӧдӧм',
    indexing: 'Бӧръя сессия артефактъяс индексӧм',
    tabAll: 'Став',
    tabImages: 'Серпасъяс',
    tabFiles: 'Файлъяс',
    tabLinks: 'Йитӧдъяс',
    noArtifactsTitle: 'Артефактъяс абу шедӧдӧма',
    noArtifactsDesc: 'Лӧсьӧдӧм серпасъяс да файлъяслӧн петкӧдӧмъяс татчӧ петасны, кор сессияяс найӧс лӧсьӧдасны.',
    failedLoad: 'Артефактъяс эз вермыны воссьыны',
    openFailed: 'Восьтӧм эз артмы',
    itemsImage: 'серпасъяс',
    itemsLink: 'йитӧдъяс',
    itemsFile: 'файлъяс',
    itemsGeneric: 'торъяс',
    zero: '0',
    colTitleLink: 'Йитӧд ним',
    colTitleFile: 'Ним',
    colTitleDefault: 'Ним / ним',
    colLocationLink: 'URL',
    colLocationFile: 'Туй',
    search: 'Артефактъяс корсьны...',
    refresh: 'Артефактъяс выльмӧдны',
    colLocationDefault: 'Ин',
    colSession: 'Сессия',
    kindImage: 'Серпас',
    kindFile: 'Файл',
    kindLink: 'Йитӧс',
    chat: 'Чат',
    copyUrl: 'URL копируйтны',
    copyPath: 'Туй копируйтны',
    rangeOf: (start, end, total) => `${start}-${end} из ${total}`,
    goToPage: (itemLabel, page) => `Перейти на страницу ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Выль сессия',
      skills: 'Могъяс',
      messaging: 'Юӧртчӧм',
      artifacts: 'Артефактъяс'
    },
    searchAria: 'Сессияяс корсьны',
    searchPlaceholder: 'Сессияяс корсьны…',
    clearSearch: 'Корсьӧм вештыны',
    results: 'Результатъяс',
    pinned: 'Пиньӧдӧм',
    sessions: 'Сессияяс',
    cronJobs: 'Cron уджъяс',
    groupAriaGrouped: 'Сессияясӧс ӧти списокӧн петкӧдны',
    projects: {
      ideaPlaceholder: 'Мый йылысь тайӧ проект? (IDEA.md-ӧ видзӧма)',
      ideaGenerate: 'Мӧвп лӧсьӧдны',
      ideaGenerating: 'Лӧсьӧдсьӧ…',
      ideaShuffle: 'Шаблонъяс вежны',
      noFolders: 'Папкаяс на эз содтысьны.',
      addFolder: 'Папка содтыны',
      primaryBadge: 'шӧр',
      removeFolder: 'Босьтны',
      create: 'Лӧсьӧдны',
      menu: 'Проектлӧн уджъяс',
      menuRename: 'Ним вежны',
      menuAppearance: 'Вид',
      noColor: 'Рӧм абу',
      menuAddFolder: 'Папка содтыны',
      menuSetActive: 'Активнӧйӧн пуктыны',
      menuDelete: 'Кусӧдны',
      reveal: 'Папкаын петкӧдны',
      copyPath: 'Туй копируйтны',
      removeFromSidebar: 'Бок панельсянь дзебны',
      createFailed: 'Проект лӧсьӧдны эз артмы',
      staleBackend:
        'OpenAmer бэкендсӧ выльмӧдӧй проектъяс лӧсьӧдӧм вылӧ — тіян бэкенд важджык тайӧ десктоп приложениеысь (Настройкаяс → Выльмӧдӧмьяс → Бэкенд).',
      deleteConfirm:
        'Тайӧ вештӧ видзӧм проектсӧ OpenAmer-ысь. Файлъяс, git репозиторийяс да worktree-яс кольччӧны вежтӧмӧн.',
      startWork: 'Выль worktree',
      newWorktreeTitle: 'Выль worktree',
      newWorktreeDesc: 'Тайӧ worktree вылӧ веткалы ним сетӧй.',
      branchPlaceholder: 'шуам, my-feature',
      baseBranchPlaceholder: 'Корсьысь веткаяс…',
      baseBranchNone: 'Веткаяс эз шедӧны',
      startWorkFailed: 'Worktree лӧсьӧдны эз артмӧ',
      convertBranch: 'Веткасӧ вежӧм…',
      convertBranchTitle: 'Веткасӧ вежӧм',
      convertBranchDesc: 'Восьтӧй checked-out веткаяс, либӧ лӧсьӧдӧй worktree свободнӧй ветка вылӧ.',
      convertBranchPlaceholder: 'Корсьысь веткаяс…',
      convertBranchInstead: 'Вӧлін веткасӧ вежӧм',
      branchOpenExisting: 'восьтӧм',
      branchSwitchHome: 'гортӧ вуджӧм',
      branchCreateWorktree: 'выль worktree',
      branchesLoading: 'Веткаяс грузитчӧны…',
      noBranches: 'Веткаяс эз шедӧны',
      removeWorktree: 'Worktree вештӧм',
      sectionLabel: 'Проектыс',
      newButton: 'Новый проект',
      createTitle: 'Новый проект',
      createDesc: 'Рабочая область лун ным да папкас дабавтыны.',
      renameTitle: 'Проект лун озъяны',
      addFolderTitle: 'Папка дабавтыны',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Папкас',
      ideaLabel: 'Идея',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      removeWorktreeFailed: 'Worktree лыдъяны не уджалӧм (закоммитнемас изменения?)',
      removeWorktreeConfirm:
        'Git-ысь лыдъяны (worktree директория лыдъяны; ветка вӧлі), либо lane боковая панель-ысь куйны да worktree диск-ын вӧлӧдны.',
      removeWorktreeDirty:
        'Туд worktree-öс незафиксированные изменения-öс. Принудительно удалить (отменяет изменения), или просто скрыть lane да оставить на диске.',
      forceRemove: 'Принудительно удалить',
      enter: label => `Открыть ${label}`,
      reorder: label => `Изменить порядок ${label}`,
      toggle: label => `Переключить сессии ${label}`,
      back: 'Вся проектъяс'
    },
    row: {
      sessionRunning: 'Сессия уджалӧ',
      needsInput: 'Колӧ тэнад пыртӧм',
      waitingForAnswer: 'Виччысьӧ тэнад вочакыв',
      finishedUnread: 'Помалӧма — лыддьӧмтӧм',
      backgroundRunning: 'Фонса удж уджалӧ',
      renamed: 'Ним вежӧма',
      renameFailed: 'Ним вежны эз артмы',
      renameTitle: 'Сессия ним вежны',
      renameDesc: 'Сетӧ тайӧ чатлы тӧдчым ним. Коль пустӧйӧн — нимсӧ пустӧдӧ.',
      untitledPlaceholder: 'Нимтӧм сессия',
      ageNow: 'ӧні',
      ageDay: 'л',
      ageHour: 'ч',
      ageMin: 'м',
      pin: 'Креп',
      unpin: 'Раскреп',
      copyId: 'ID копировать',
      export: 'Экспорт',
      branchFrom: 'Ветка',
      rename: 'Ным сёрни',
      archive: 'Архив',
      newWindow: 'Новый вӧкно',
      hideTabBar: 'Вкладка панель скрыть',
      openInNewTab: 'Новый вкладкаын открыть',
      openInSplit: 'Разделенным открыть',
      copyIdFailed: 'Сессия ID копировать не смог',
      actionsFor: title => `Действия для ${title}`,
      sessionActions: 'Сессия действия',
      handoffOrigin: platform => `Передано от ${platform}`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Талун водзӧ',
      yesterday: 'Тӧрыт',
      thisWeek: 'Тайӧ вежонас водзӧ',
      lastWeek: 'Колим вежон',
      thisMonth: 'Тайӧ тӧлысьнас водзӧ'
    },
    noMatch: query => `Нет сессий, соответствующих «${query}».`,
    groupAriaUngrouped: 'Сессии рабочим пространствам по группировтны',
    showProjects: 'Проекты показыны',
    showSessions: 'Сеансыс пасьтыны',
    groupTitleGrouped: 'Сеансыс группировка лыдъяны',
    groupTitleUngrouped: 'Рабочая областьын группировка',
    allPinned: 'Вотчыла вӧлі закреплен. Чат лыдзакрептыны, недавниеысь пасьтыны.',
    shiftClickHint: 'Shift-клик чатӧс, закрептыны',
    noWorkspace: 'Рабочая область ӧтчыл',
    noProject: 'Проект ӧтчыл',
    projectEmpty: 'Сеансыс ӧтчыл вӧлі',
    noSessions: 'Сеансыс ӧтчыл вӧлі',
    newSessionIn: label => `Новая сессия в ${label}`,
    showMoreIn: (count, label) => `Показать еще ${count} в ${label}`,
    loading: 'Лодка…',
    loadMore: 'Лодка дас',
    loadCount: step => `Загрузить еще ${step}`
  },
  composer: {
    message: 'Юӧр',
    placeholderStarting: 'OpenAmer заводитчӧ...',
    placeholderReconnecting: 'Выльысь ӧтувтчӧ OpenAmer-кӧд…',
    placeholderFollowUp: 'Ыстыны водзӧ юалӧм',
    startVoice: 'Заводитны гӧлӧс сёрни',
    queueMessage: 'Юӧрсӧ очередьӧ пуктыны',
    steer: 'Веськӧдлыны ӧнія уджӧн',
    stop: 'Дугдыны',
    send: 'Ыстыны',
    speaking: 'Сёрнитӧ',
    transcribing: 'Гижӧ',
    thinking: 'Мӧвпалӧ',
    muted: 'Шӧвтӧма',
    listening: 'Кывзӧ',
    muteMic: 'Микрофон шӧвтны',
    unmuteMic: 'Микрофон восьтыны',
    stopListening: 'Кывзыны дугдыны да ыстыны',
    stopShort: 'Дугдыны',
    endConversation: 'Гӧлӧс сёрни помавны',
    endShort: 'Помавны',
    stopDictation: 'Диктовка дугдыны',
    queueStuckTitle: 'Очередьӧ пуктӧм юӧр абу мӧдӧдчӧма',
    queueStuckBody: 'Очередьӧ пуктӧм ход оз вермы мӧдӧдчыны. Сійӧ на очередьын — кӧсйы сійӧс нӧшта мӧдӧдны.',
    previewUnavailable: 'Видзӧдӧм абу',
    dictating: 'Диктуйтӧм',
    preparingAudio: 'Аудио дасьтӧм',
    speakingResponse: 'Ответ шуӧм',
    readingAloud: 'Гораа лыддьӧм',
    themeSuggestions: 'Рабочей стол темаяслы сӧвмӧдӧм',
    noMatchingThemes: 'Лӧсялана темаяс абу.',
    themeTryPre: 'Кӧсйы',
    themeTryPost: '.',
    attachLabel: 'Йитны',
    files: 'Файлъяс…',
    folder: 'Папка…',
    images: 'Серпасъяс…',
    pasteImage: 'Серпас пыртны',
    promptSnippets: 'Промпт юкӧнъяс…',
    tipPre: 'Сӧвмӧдӧм: гиж',
    tipPost: 'файлъяс вылӧ инлайнӧн индӧдны.',
    hotkeyDescs: {
      'composer.sendNewline': 'ыстны · Shift+Enter — выль строка',
      'composer.sendQueued': 'ыстны мӧд очередьса запрос',
      'keybinds.openPanel': 'став клавиатура шорткатъяс',
      'composer.cancel': 'петыртны поповер · бырӧдны запуск',
      'composer.history': 'бергӧдны поповер / история',
      'composer.mention': 'Ссылаться на файлы, папки, urls, git',
      'composer.slash': 'Палитра слеш-команд',
      'composer.help': 'Эта быстрая помощь (delete чтобы закрыть)'
    },
    attachUrlTitle: 'URL ӧтувтны',
    attachUrlDesc: 'OpenAmer босьтас листбоксӧ да пыртас сійӧ тайӧ запрослы контекстӧн.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Пыртӧй тыр URL, шуам,',
    attach: 'Ӧтувтны',
    attachmentOnly: 'Сӧмын прикреплениеа запрос',
    emptyTurn: 'Пустӧй запрос',
    editingInComposer: 'Редактируйтӧм композерын',
    editingQueuedInComposer: 'Композерын очередьса запрос редактируйтӧм',
    queueEdit: 'Редактируйтны',
    queueSendNext: 'Водзӧ',
    queueSend: 'Ыстны',
    queueDelete: 'Бырӧдны',
    queueResume: 'Водзӧ кутны',
    queueResumeTip: 'Стопӧн дугдытӧма — водзӧ ыстӧй очередьса запросъяс',
    wakingProfile: profile => `Пробуждение ${profile}…`,
    newSessionPlaceholders: [
      'Что мы создаем?',
      'Дайте задание OpenAmer',
      'О чем вы думаете?',
      'Опишите, что вам нужно',
      'Мый кутам вӧчны?',
      'Юалӧй мыйӧнкӧ',
      'Кутӧй могсянь'
    ],
    followUpPlaceholders: [
      'Ыстӧй содтӧд юалӧм',
      'Содтӧй унджык контекст',
      'Точмӧдӧй корӧмсӧ',
      'Мый водзӧ?',
      'Водзӧ нуӧд',
      'Водзӧ мӧдӧд',
      'Вежӧд либӧ водзӧ'
    ],
    transcribingDictation: 'Диктовка транскрибировать',
    voiceDictation: 'Голос диктовка',
    speakReplies: 'Лыддьыны дасветны',
    stopSpeakingReplies: 'Пырысьны дасветны лыддьыныс',
    lookupLoading: 'Локтыны…',
    lookupNoMatches: 'Совпадение вуж.',
    lookupTry: 'Кыскыны',
    lookupOr: 'ё',
    commonCommands: 'Отыс командаяс',
    hotkeys: 'Ыджыд клавиши',
    helpFooter: 'Вертас полной панель · backspace удаляет',
    commandDescs: {
      '/help': 'Полной список командаяс + ыджыд клавиши',
      '/clear': 'Шуны новой сессию',
      '/resume': 'Продолжить прошлую сессию',
      '/details': 'Управлять уровнем детализации транскрипта',
      '/copy': 'Копировать выбор или последнее сообщение ассистента',
      '/quit': 'Выйти из OpenAmer'
    },
    queued: count => `${count} Черёдӧ пуктӧма`,
    queuedPaused: count => `${count} Черёдӧ пуктӧма — дугдылӧма`,
    attachments: count => `${count} ӧтувтӧм${count === 1 ? '' : 's'}`,
    previewLabel: label => `Видзӧдӧм ${label}`,
    couldNotPreview: label => `Оз вермы видзӧдны ${label}`,
    removeAttachment: label => `Ыстӧдны ${label}`,
    url: 'URL…',
    snippetsTitle: 'Промпт-сниппеты',
    snippetsDesc: 'Выберите начальный промпт, чтобы поместить в композитор.',
    dropFiles: 'Файлъяс пырӧтны вложение-ын',
    dropSession: 'Пырӧтны ссылькас чат-ын',
    snippets: {
      codeReview: {
        label: 'Кодлӧн ӧтладанне',
        description: 'Проверкатьны текущая изменение регрессис-ъяс, потереан крайний случаи-ъяс да огдӧрмас тест-ъяс.',
        text: 'Ӧтладанны дзик баг-ъяс, регрессис-ъяс да огдӧрмас тест-ъяс.'
      },
      implementationPlan: {
        label: 'Реализация план',
        description: 'Посьтыны подход код-ын вожнысь ӧні, дабы diff фокус-ын вӧлі.',
        text: 'Сыктывкарны лаконичный реализация план код ӧднысь ӧні.'
      },
      explainThis: {
        label: 'Раскрытьны дзик',
        description: 'Проходны вылӧ выбранный код кутшӧмкӧд вӧркает да ссылька дайны ключевой файлъяс.',
        text: 'Раскрытьны, кутшӧмкӧд дзик вӧркает да указыны ключевой файлъяс.'
      }
    },
    promptLab: {
      title: 'Промпт лаборатория',
      description: 'Корсь, тема серти видзӧд, либӧ видз тэнад промптъяс.',
      searchPlaceholder: 'Корсь промптъяс',
      saved: 'Видзӧм промптъяс',
      savedEmpty: 'Абу на видзӧм промптъяс',
      topicsTitle: 'Темаяс',
      showLess: 'Этшадж петкӧдлы',
      showMore: 'Унджык петкӧдлы',
      filterAll: 'Став',
      filterCore: 'OpenAmer',
      filterOwn: 'Менам',
      empty: 'Промпт оз шед',
      emptyHint: 'Бӧрйы мукӧд тема либӧ весав корсьӧм.',
      newPrompt: 'Выль промпт',
      newPromptTitle: 'Юрним',
      newPromptBody: 'Промпт текст [вежтасъясӧн]',
      savePrompt: 'Видз промпт',
      cancelPrompt: 'Дугдыны',
      bookmark: 'Промптсӧ пасйы',
      unsavePrompt: 'Пасйӧмсӧ весав',
      removePrompt: 'Промптсӧ чышкы',
      suggestedByCore: 'OpenAmer вӧзйӧм',
      createdByYou: 'Тэӧн лӧсьӧдӧм',
      insertHint: 'Промпт вылын пуктӧ сійӧ гижанінӧ',
      topics: {
        analyze: 'Анализируйт',
        ask: 'Спрашивать',
        assist: 'Помогать',
        followUp: 'Уточнять',
        code: 'Код',
        create: 'Создать',
        edit: 'Редактировать',
        learn: 'Изучить',
        optimize: 'Оптимизировать',
        personalize: 'Персонализировать',
        prepare: 'Подготовить',
        troubleshoot: 'Устранить ошибки'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Сравнить анализ с помощью ИИ и ручной анализ для [цель]: сильные стороны, слепые зоны и какой метод побеждает в каждом случае.',
          title: 'Сравнить ИИ и ручной анализ'
        },
        'compare-options': {
          body: 'Перечислить плюсы и минусы [Вариант А] и [Вариант Б] для [проект] по одним и тем же критериям, затем рекомендовать один с обоснованием.',
          title: 'Взвесить варианты А и Б'
        },
        'compare-history': {
          body: 'Сравнить, как [проекты или подходы] работали за [период времени], и извлечь уроки, которые актуальны сейчас.',
          title: 'Сравнить прошлые результаты'
        },
        'summarize-differences': {
          body: 'Обобщить основные различия между [инструмент 1] и [инструмент 2] для [случай использования] в таблице: возможности, стоимость, усилия, риск.',
          title: 'Обобщить различия инструментов'
        },
        'root-cause': {
          body: 'Проанализировать [симптом] и отделить первопричину от побочного эффекта. Для каждой гипотезы назвать проверку, которая её опровергнет.',
          title: 'Отделить причину от симптома'
        },
        'measure-claim': {
          body: 'Моё утверждение: [утверждение]. Определить точное измерение, которое докажет или опровергнет его, затем выполнить его и сообщить число.',
          title: 'Превратить утверждение в измерение'
        },
        'clarify-scope': {
          body: 'Прежде чем внедрять [задача], задать мне пять вопросов, ответы на которые сильнее всего изменят дизайн.',
          title: 'Уточнить перед созданием'
        },
        'challenge-assumptions': {
          body: 'Перечисӡ все предположения этого плана о [area]. Отметь, какие из них проверены, а какие — догадки.',
          title: 'Выяви скрытые предположения'
        },
        'whats-missing': {
          body: 'Чего здесь не хватает, чтобы считать [goal] завершённым? Назови отдельно пробелы в доказательствах, тестах, документации и обработке ошибок.',
          title: 'Чего всё ещё не хватает'
        },
        'decision-record': {
          body: 'Напиши краткий протокол решения по [decision]: контекст, рассмотренные варианты, выбор, последствия и что могло бы его отменить.',
          title: 'Напиши протокол решения'
        },
        'second-opinion': {
          body: 'Выступи скептическим рецензентом [plan or code]. Где, по-твоему, он сломается первым и какая самая дешёвая защита от этого?',
          title: 'Получи второе мнение'
        },
        'plan-my-day': {
          body: 'Отсортируй незавершённые задачи проекта по влиянию и выбери три дела, которые мне стоит сделать сегодня, с причиной для каждого.',
          title: 'Составь план моего дня'
        },
        'summarize-thread': {
          body: 'Суммируй этот разговор: принятые решения, открытые вопросы и что будет дальше. Не более 150 слов.',
          title: 'Суммируй это обсуждение'
        },
        'draft-reply': {
          body: 'Набросай ответ на [message] моим голосом: коротко, по делу, без воды. Назови одно, что мне ещё нужно от них.',
          title: 'Набросай ответ'
        },
        checklist: {
          body: 'Преврати [goal] в упорядоченный чек-лист с шагом проверки для каждого пункта, чтобы ничего нельзя было отметить выполненным без доказательства.',
          title: 'Преврати это в чек-лист'
        },
        'meeting-notes': {
          body: 'Преврати эти заметки в задачи с ответственным и следующим шагом, затем перечисли, что ещё не решено.',
          title: 'Заметки в задачи'
        },
        'resume-work': {
          body: 'Изучи текущее состояние проекта и точно скажи, где мы остановились, что проверено и каков единственный следующий шаг.',
          title: 'Продолжи с того места, где мы остановились'
        },
        'find-open-todos': {
          body: 'Найди в проекте TODO, FIXME и незавершённые участки кода, затем ранжируй их по риску, если оставить без внимания.',
          title: 'Найди незавершённые дела'
        },
        'recap-session': {
          body: 'Перескажи итоги последней сессии по [topic]: что изменилось на диске, что было только заявлено и что ещё требует доказательства.',
          title: 'Перескажи итоги последней сессии'
        },
        'catch-up-changes': {
          body: 'Покажи, что изменилось в этом репозитории с [date or commit], и отдели изменения поведения от рефакторинга и форматирования.',
          title: 'Изменесьӧлӧнӧн пасьӧр'
        },
        'restore-context': {
          body: 'Репозиторийысь та notes-ысь [task] контекстӧ anew создалы: кудӧмӧн пасьӧн, кытӧд тестылыны, кытӧд обыкновенно лорӧ.',
          title: 'Контекстӧ восстановить'
        },
        'code-review': {
          body: 'Нынезlyн изменениясьӧд регрессиясьӧд, упуӧм крайние случаи-ӧд та упуӧм тестыӧд review-лы. Результатыӧд severity-ӧн, файлӧн та строкаӧн репортлы.',
          title: 'Код review'
        },
        'implementation-plan': {
          body: 'Кодӧ пасьӧрлыны алӧр короткой имплементация планӧд: файлы, изменения порядок, риски та кытӧд алӧр шаг верифицируны.',
          title: 'Имплементация план'
        },
        'explain-this': {
          body: 'Объяслы кыдзӧд лорӧ та кытӧд ключевые файлы: entry point, data flow та не-очевидные части.',
          title: 'Кодӧ объяслы'
        },
        'write-tests': {
          body: 'Упуӧм тестыӧд пасьӧр, including один, котӧд фикс алӧр fail-лы. Тестыӧд запусти та результатӧд показлы.',
          title: 'Упуӧм тестыӧд пасьӧр'
        },
        'find-bug': {
          body: 'Зыря кыдзӧд [symptom] лорӧ. Один гипотезаӧд формулируй, measurement-ӧн провлы табеллы, тадӧд алӧр кодӧ измени.',
          title: 'Баг зыря'
        },
        'tighten-diff': {
          body: 'Изменениеӧд минимальный diff-ӧн редуцируй, котӧд проблемаӧд решлы. Листи кытӧд упуӧм та зыря.',
          title: 'Diff-ӧд минимальный кытӧ'
        },
        'scaffold-feature': {
          body: '[feature] scaffold-лы end to end: data model, entry point, тесты та доки. Пасьӧм файлӧд алины.',
          title: 'Feature scaffold-лы'
        },
        'write-readme': {
          body: 'Проектӧ README пасьӧр: кудӧмӧн пасьӧн, кыдзӧд запустины, кыдзӧд верифицируны та известны лимиты.',
          title: 'README пасьӧр'
        },
        'api-endpoint': {
          body: '[resource] endpoint-ӧд добавлы: route, валидация, error cases та тесты кажен случайӧн. Существующий паттерны-ӧд соблюдай.',
          title: 'Endpoint добавлы'
        },
        'ui-component': {
          body: '[component] существующий примитивы-ӧн build-лы: loading, empty, error та full стейты, та keyboard access.',
          title: 'UI компонент build-лы'
        },
        'sample-data': {
          body: '[entity] реалистичный sample data-ӧд генерацируй: 20 строка, котӧд UI-ӧд крайние случаи-ӧд показлы.',
          title: 'Sample data генерацируй'
        },
        'rename-across': {
          body: 'Переименуй [old name] в [new name] везде, где он используется, включая тесты, документацию и конфигурацию. Покажи список до правок.',
          title: 'Переименование по всему коду'
        },
        'extract-function': {
          body: 'Вынеси [block] в именованную функцию с тестом. Сохрани поведение и объясни, почему имя выбрано верно.',
          title: 'Выделить функцию'
        },
        'migrate-api': {
          body: 'Переведи [call site] на [new API]. Перечисли все различия в поведении и покрой каждое тестом.',
          title: 'Переход на новый API'
        },
        'update-deps': {
          body: 'Обнови [dependency] до новейшей совместимой версии, запусти проверки и сообщи, что сломалось, вместе с дифом, который это исправил.',
          title: 'Обновить зависимости'
        },
        'format-pass': {
          body: 'Запусти форматтер на [path] отдельным коммитом, чтобы следующая настоящая правка оставалась читаемой. Докажи, что диф — только форматирование.',
          title: 'Проход только форматированием'
        },
        'tour-codebase': {
          body: 'Проведи меня по чтению этого кода: пять файлов, которые объясняют больше всего, в правильном порядке, по одному предложению на каждый.',
          title: 'Обзор кодовой базы'
        },
        'teach-concept': {
          body: 'Объясни мне [concept], начиная с того, что я уже знаю о [related thing], с одним разобранным примером и одной ловушкой.',
          title: 'Объяснить понятие'
        },
        'trace-dataflow': {
          body: 'Проследи за [value] от входа в систему до места хранения и вывода. Назови каждый переход по файлу и функции.',
          title: 'Проследить поток данных'
        },
        'quiz-me': {
          body: 'Устрой мне викторину по [topic] из пяти вопросов с нарастающей сложностью, а затем объясни те, где я ошибся.',
          title: 'Устроить викторину'
        },
        'reading-list': {
          body: 'Дай короткий список литературы по [topic]: сначала первоисточники, по каждому — что он отвечает и чего не отвечает.',
          title: 'Составить список литературы'
        },
        'profile-hotpath': {
          body: 'Профилируй [path or function] и назови три главные затраты с числами. Ничего не меняй, пока измерение не повторено.',
          title: 'Профилировать горячий путь'
        },
        'reduce-tokens': {
          body: 'Сократи расход токенов на [prompt or request] вдвое, не потеряв части, влияющие на ответ. Покажи, как было и как стало.',
          title: 'Снизить расход токенов'
        },
        'cache-plan': {
          body: 'Спроектируй кэш для [call]: ключ, инвалидация, риск устаревания и тест, доказывающий, что устаревшее чтение невозможно.',
          title: 'Добавить кэш'
        },
        'query-tuning': {
          body: 'Ускорить [query] и показать план до и после. Если план не изменился, сообщить об этом и остановиться.',
          title: 'Оптимизировать запрос'
        },
        'bundle-size': {
          body: 'Объяснить, из-за чего [bundle] вырос на [size], и убрать это без изменения поведения. Доказать разницу в размере.',
          title: 'Уменьшить бандл'
        },
        'set-tone': {
          body: 'С этого момента отвечать в стиле [tone, e.g. blunt and short]. Код и коммиты оставлять на английском.',
          title: 'Задать тон'
        },
        'set-format': {
          body: 'Сначала давать результат, затем не более трёх подтверждающих строк. Без вступления и без итогового резюме.',
          title: 'Задать формат ответа'
        },
        'define-boundaries': {
          body: 'Запомнить эти правила для этого проекта: всегда [do this], никогда [do that]. Применять их, не спрашивая снова.',
          title: 'Определить, что делать и чего не делать'
        },
        'remember-context': {
          body: 'Сохранить это как постоянный контекст: [fact]. Использовать его в будущих сессиях без запроса.',
          title: 'Запомнить этот контекст'
        },
        'explain-my-style': {
          body: 'Прочитать мои последние сообщения и описать мой стиль работы в пяти пунктах, затем сказать, что тебе следует изменить, чтобы соответствовать ему.',
          title: 'Изучить мой стиль'
        },
        'release-checklist': {
          body: 'Написать чек-лист релиза для [version]: что проверено, что выпускается, что объявляется и что является сигналом для отката.',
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
          body: 'Написать план отката для [change]: точные шаги возврата, какие данные нужно сохранить и как доказать, что откат сработал.',
          title: 'План отката'
        },
        'debug-repro': {
          body: 'Курыд [bug] кычкӧй класси да видны, кӧн кӧ. Класси тӧрытӧн кӧн кӧ — тӧдны мӧд.',
          title: 'Курыд класси'
        },
        'read-stacktrace': {
          body: 'Сёргав стек кӧркӧ, кӧрӧнӧй кыд сӧйӧмӧн нумын кад, кӧ кодын кӧр кӧйӧн кӧрӧны.',
          title: 'Сёргав стек кӧркӧ'
        },
        'flaky-test': {
          body: 'Шыкны, мына [test] кӧн тӧрыт кӧ: важенӧн кӧ, кӧмӧн кӧр кӧ, сӧркӧ кӧ? Доказательствӧй сӧргав, сӧт кӧнмӧдны.',
          title: 'Кӧн тӧрыт тест кӧнмӧдны'
        },
        'env-diff': {
          body: 'Сӧркӧну сӧркӧны, кӧ [thing] кӧн кӧ: версия, сӧк, сӧркӧ переменнӧй, кӧнӧнӧй.',
          title: 'Сӧркӧну сӧркӧны'
        },
        'recover-state': {
          body: 'Кӧр кӧн кӧ: [symptom]. Шыкны, мына кӧн устӧм, копия кыдны, сӧт кӧнмӧдны — кӧн сӧрганай шаг кӧнмӧдны.',
          title: 'Кӧн кӧ кӧр кӧрӧдны'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'Сӧстӧм',
      review: 'Видлалӧм',
      close: 'Пӧднавны',
      openChanges: 'Вежсьӧмъяс восьтыны',
      openFile: 'Файл восьтыны',
      stage: 'Пуктыны',
      unstage: 'Индекссьыс бырӧдны',
      stageAll: 'Ставсӧ пуктыны',
      viewAsTree: 'Пу моз видзӧдны',
      viewAsList: 'Список моз видзӧдны',
      revert: 'Бергӧдны',
      revertAll: 'Ставсӧ бергӧдны',
      revertConfirm:
        'Тайӧ файлын вежсьӧмъяссӧ шыбитны да сійӧс коммит состояниеӧ бӧр лӧсьӧдны? Тайӧ оз позь бӧр вӧчны.',
      revertAllConfirm: 'Став вежсьӧмсӧ шыбитны да файлъяссӧ коммит состояниеӧ бӧр лӧсьӧдны? Тайӧ оз позь бӧр вӧчны.',
      staged: 'Пуктылӧма',
      noChanges: 'Вежсьӧмъяс абу',
      notRepo: 'Тайӧ абу git репозиторий',
      noDiff: 'Петкӧдлыны diff абу',
      scopeUncommitted: 'Коммиттӧм',
      scopeBranch: 'Ветка',
      scopeLastTurn: 'Бӧръя бергӧдчӧм',
      commit: 'Коммит',
      commitAndPush: 'Коммит да пуш',
      commitPlaceholder: 'Юӧр (⌘↵ коммит вӧчны)',
      generateCommitMessage: 'Коммит юӧр лӧсьӧдны',
      stopGenerating: 'Лӧсьӧдӧм дугдыны',
      createPr: 'PR вӧчны',
      openPr: 'PR восьтыны',
      ghMissing: 'GitHub CLI (gh) пуктыны да PR восьтӧм вылӧ пырны',
      agentShip: 'OpenAmerлы PR восьтыны корны',
      agentShipPrompt:
        'Ӧнія вежсьӧмъяссӧ видзӧдны, найӧс яс conventional-commit юӧрӧн коммит вӧчны, веткасӧ пуш вӧчны да pull request восьтыны.',
      newBranch: 'Выль ветка',
      worktrees: 'Уджвывъяс',
      title: 'Рабочий дерево',
      noBranch: 'Ветка ог',
      detached: 'Отделан',
      changed: count => `${count} вежсьӧма`,
      ahead: count => `${count} водзын`,
      behind: count => `${count} бӧрын`,
      branchOffFrom: base => `Выль ветка ${base}-ысь`,
      switchTo: branch => `Вуджны ${branch} вылӧ`,
      switchFailed: branch => `${branch} вылӧ вуджны эз артмы`
    },
    agents: 'Агентъяс',
    background: count => `${count} Фон`,
    subagents: count => `${count} Суб-агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Уджъяс ${done}/${total}`,
    running: 'Вӧркает',
    stop: 'Стоп',
    dismiss: 'Отклонить',
    exit: code => `Петӧм ${code}`
  },
  updates: {
    stages: {
      idle: 'Дасьтсьӧм…',
      prepare: 'Дасьтсьӧм…',
      fetch: 'Скачайтчӧм…',
      pull: 'Мала дась…',
      pydeps: 'Помалӧм…',
      update: 'OpenAmer выльмӧдӧм…',
      rebuild: 'Десктоп приложение выльысь лӧсьӧдӧм…',
      restart: 'OpenAmer выльысь заводитӧ…',
      done: 'Выльсӧдӧм помалӧма',
      manual: 'Ас терминалсьысь выльсӧдӧм',
      guiSkew: 'Десктоп приложениесӧ выльсӧдны',
      error: 'Выльсӧдӧм сувтӧдӧма'
    },
    checking: 'Выльсӧдӧмъяс корся…',
    checkFailedTitle: 'Выльсӧдӧмъяс видзӧдны эз вермы',
    tryAgain: 'Выльысь видзӧд',
    notAvailableTitle: 'Выльсӧдӧм абу',
    unsupportedMessage: 'Тайӧ OpenAmer версия оз вермы асьсӧ выльсӧдны приложение пытшкысь.',
    connectionRetry: 'Видзӧд йитӧдтӧ да выльысь видзӧд.',
    latestBody: 'Медвыль версия уджалӧ.',
    latestBodyBackend: 'Бэкенд уджалӧ медвыль версиясӧ.',
    allSetTitle: 'Ставсӧ лӧсьӧдӧма',
    availableTitle: 'Выль выльсӧдӧм эм',
    availableBody: 'OpenAmer-лӧн выль версия лӧсьӧдӧма пуктыны.',
    availableTitleBackend: 'Бэкенд выльсӧдӧм эм',
    availableBodyBackend: 'Йитӧдӧм OpenAmer бэкендлӧн выльджык версия лӧсьӧдӧма пуктыны.',
    availableBodyNoChangelog: 'Выльджык версия лӧсьӧдӧма. Тайӧ пуктан типлы релиз заметкаяс абу.',
    updateNow: 'Ӧні выльсӧдны',
    applyStatus: {
      noReturn: 'Бэкенд эз бӧр лок онлайнӧ. Выльмӧдчӧм вермас лоны эз помалӧм — видзӧд бэкенд-хостсӧ.',
      preparing: 'Обновление бэкенда…',
      pulling: 'Бэкенд обновляется…',
      restarting: 'Бэкенд перезапускается для загрузки обновления…',
      notAvailable: 'Обновление недоступно для этого бэкенда.',
      failed: 'Обновление бэкенда не удалось.'
    },
    appErrors: {
      updateLocked:
        'Выльмӧдчӧм дугдӧма: мукӧд OpenAmer ӧшинь либӧ openamer-ӧн уджалысь терминал кутӧ тайӧ установкасӧ восьса. Петырт сійӧ да бӧр видзӧд.',
      updateFailed: 'Выльмӧдчӧм эз помал. Эн шогсьы — нинӧм эз вош. Ӧні верман бӧр видзӧдны.'
    },
    maybeLater: 'Возможно позднее',
    moreChanges: count => `+ ${count} мукӧд вежсьӧм${count === 1 ? '' : 's'} пыртӧма.`,
    manualTitle: 'Обновление твой терминал-ын',
    manualBody:
      'Тыд OpenAmer-ысь командная строкаын устаноўкаліс, тадзи обновление-ъяс тамöд вӧліс. Вставь тыд терминалын:',
    manualPickedUp: 'OpenAmer новой версія лэччӧк следующий раз тыд запускыс.',
    guiSkewTitle: 'Обновіть настольное приложение',
    guiSkewBody:
      'Бэкенд обновлён, но этот пакет настольного приложения не изменен. Обновите или переустановите настольное приложение OpenAmer (ваш AppImage / .deb / .rpm) для соответствия.',
    copy: 'Копировать',
    copied: 'Скопировано',
    done: 'Готово',
    applyingBody:
      'OpenAmer обновление свое окноын вӧліс да автоматически переоткрывает OpenAmer, кыдзи готово. Пожалуйста, не переоткрывайте OpenAmer сам, пока оно обновляется.',
    applyingBodyBackend:
      'Удаленный бэкенд применяет обновление и перезапустится. OpenAmer автоматически переподключится, когда он вернется.',
    applyingClose: 'Тыд окно закроется, пока обновление работает, потом OpenAmer сам откроется.',
    errorTitle: 'Обновление не завершилось',
    errorBody: 'Не волнуйся — ничего не потеряно. Ты можешь попробовать снова сейчас.',
    notNow: 'Не сейчас'
  },
  install: {
    stageStates: {
      pending: 'Виччысьӧм',
      running: 'Установитчӧ',
      succeeded: 'Помалӧм',
      skipped: 'Пропуститӧм',
      failed: 'Эз артмы'
    },
    oneTimeTitle: 'OpenAmerлы колӧ ӧтчыд установка',
    installCommand: 'Установка команда',
    copyCommand: 'Командасӧ копируйтны',
    viewDocs: 'Видзӧдны установка документъяс',
    installTo: 'Установитчӧ татчӧ:',
    retryAfterRun: 'Ме сійӧ лэдзи -- бӧр видзӧд',
    setupChoiceTitle: 'Лӧсьӧдны OpenAmer Desktop',
    setupChoiceDesc:
      'Йит тайӧ приложениесӧ OpenAmer шлюзкӧд, кодӧс ті нин уджавлӧда, либӧ установит OpenAmer тайӧ компьютер вылӧ локально.',
    connectExistingTitle: 'Йит нин OpenAmerкӧд',
    connectExistingShort: 'Йит нин',
    connectExistingDesc:
      'Вӧдитчӧй удалённӧй бэкендӧн сессия токенкӧд либӧ браузерӧн пырӧмкӧд. Локальнӧй установка оз заводитч.',
    installLocalTitle: 'Установит OpenAmer локально',
    unsupportedDesc: platform =>
      `Автоматическӧй установка медводдза воськовтӧм дырйи ${platform} вылын на эз ло. Восьтӧй Терминал да петкӧдӧй улыс командасӧ, сэсся выльысь восьтӧй тайӧ приложениесӧ. Мукӧд воськовтӧмъяс дырйи тайӧ шагсӧ кутасны кольны.`,
    installLocalDesc: 'Скачай OpenAmer, создай его Python окружение и запусти бэкенд на этом компьютере.',
    localStartUnavailable: 'Локальная установка не могла начаться. Перезапусти OpenAmer Desktop и попробуй снова.',
    remoteSetupTitle: 'Підклучыны кыдз OpenAmer',
    remoteSetupDesc: 'Вводіть твой шлюз URL. OpenAmer Desktop выльыс токен ли браузерын вхід детектировать.',
    remoteUrlTitle: 'Шлюз URL',
    remoteUrlDesc: 'Выльыс OpenAmer шлюз базовый URL, https:// вӧвны удаленнӧй.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюз аутентификация детектировать...',
    probeError: 'Тотш OpenAmer шлюз локны не мог.',
    identityProvider: 'твой идентификатор провайдер',
    authTitle: 'Аутентификация',
    authNeedsOauth: provider => `Войдите через ${provider} перед тестированием этого шлюза.`,
    authSignedIn: 'Браузер вхід завершён.',
    connected: 'Підклучен',
    signIn: 'Вход',
    signInWith: provider => `Войдите через ${provider}`,
    enterUrlFirst: 'Спочатку вводіть шлюз URL.',
    signInIncomplete: 'Вход окно закрытсӧ аутентификация завершӧнся дас.',
    tokenTitle: 'Сессия токен',
    tokenDesc: 'Вставіть сессия токен удаленнӧй шлюз .env файлӧс.',
    pasteSessionToken: 'Вставіть сессия токен',
    incompleteSignInTest: 'Входысь дас тестировать тотш OAuth-гэтирован шлюз.',
    incompleteTokenTest: 'Вводіть сессия токен дас тестировать тотш шлюз.',
    testConnection: 'Тест підклучанне',
    testSucceeded: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Применить да перепідклучыны',
    backToSetup: 'Торъя',
    failedTitle: 'Установка сьӧктчи',
    settingUpTitle: 'OpenAmer Agent настройка',
    finishingTitle: 'Покан лишӧм',
    failedDesc:
      'Установка шаглысь одз сьӧктчи. Windows-ын, мый кык OpenAmer CLI или desktop экземпляр работала, мый он мог бы бытны. Стоп любые работающие OpenAmer экземпляры, да сьӧдны. Проверь детали ниже или desktop лог полный протокол лысь.',
    activeDesc:
      'Мый он раз настройка. OpenAmer установка загружает зависимости да настраивает твой машину. Последующие запуски пропускат этот шаг.',
    progress: (completed, total) => `Выполнено ${completed} из ${total} шагов`,
    currentStage: stage => ` — сейчас: ${stage}`,
    fetchingManifest: 'Установка манифест луктас...',
    error: 'Сьӧктас',
    hideOutput: 'Установка вывод юйсӧм',
    showOutput: 'Установка вывод видлавны',
    lines: count => `${count} строка${count === 1 ? '' : 's'}`,
    noOutput: 'Вывод ещӧ омыл.',
    cancelling: 'Відмена...',
    cancelInstall: 'Установка відменытны',
    transcriptSaved: 'Сылысь протокол сохранен',
    copiedOutput: 'Копировано!',
    copyOutput: 'Вывод копировтны',
    reloadRetry: 'Перезагрузка да сьӧдны'
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini модельяс',
        description: 'Google Gemini модельясӧ веськыд пырӧдчӧм.'
      },
      xai: {
        short: 'Grok модельяс',
        description: 'xAI Grok модельясӧ веськыд пырӧдчӧм.'
      },
      local: {
        short: 'ас сервер вылын',
        description:
          'OpenAmer-ӧс веськӧд локальнӧй либӧ ас сервер вылын OpenAI-кӧсйысьӧм endpoint вылӧ (vLLM, llama.cpp, Ollama, и с.в.).'
      },
      fireworks: {
        short: 'прямӧй модель API',
        description: 'Прямӧй доступ Fireworks AI хостинг вылын модельясӧ.'
      },
      openrouter: {
        short: 'ӧти ключ, уна модель',
        description: 'Хостинг вылын сёяс модель ӧти ключ сайын. Бур стандарт выль установкаяс вылӧ.'
      },
      openai: {
        short: 'GPT-класс модельяс',
        description: 'Прямӧй доступ OpenAI модельясӧ.'
      }
    },
    backToSignIn: 'Пырӧмӧ бергӧдчӧм',
    getKey: 'Ключ босьт',
    replaceCurrent: 'Ӧнія значениесӧ веж',
    pasteApiKey: 'API ключсӧ паста',
    localApiKeyPlaceholder: 'API ключ (абу тшӧкыд — сӧмын тэнад endpoint корӧ кӧ)',
    couldNotSave: 'Тӧдчӧмсӧ оз позь видзны.',
    connecting: 'Йитчӧм',
    update: 'Вежны',
    flowSubtitles: {
      pkce: 'Тэнад браузерсӧ восьтӧ пырӧм вылӧ, сэсся татчӧ водзӧ мунӧ',
      device_code: 'Браузерын восьтӧ проверка лист — OpenAmer асӧн йитчӧ',
      external: 'Терминалын ӧтчыд пыр, сэсся чатӧ бергӧдчӧ'
    },
    signInFailed: 'Пырӧм оз артмы. Нӧшта видзӧд.',
    pickDifferentProvider: 'Бӧрйы мукӧд провайдер',
    authorizeThere: 'Сэні авторизуйт OpenAmer.',
    headerTitle: 'Лӧсьӧдам тэнӧ OpenAmer Agentкӧд уджавны',
    headerDesc: 'Йитӧд модель провайдеркӧд, медым заводитны сёрнитны. Унджык вариантыс колӧ ӧти клик.',
    preparingInstall: 'OpenAmer помалӧ установкасӧ. Медводдза воськовтӧм дырйи тайӧ обычно минутӧ оз тыр.',
    starting: 'OpenAmer заводитчӧ…',
    lookingUpProviders: 'Провайдеръяс корсьӧм...',
    collapse: 'Чӧпкӧдны',
    otherProviders: 'Мӧд провайдеръяс',
    haveApiKey: 'Менам эм API ключ',
    chooseLater: 'Провайдерсӧ бӧрйыла сэсся',
    recommended: 'Рекомендуйтӧм',
    connected: 'Йитӧд лӧсьӧдӧма',
    featuredPitch: 'Ӧти подписка, 300+ водзвывса модель — OpenAmer уджавтӧм вылӧ рекомендуйтӧм ног',
    fireworksPitch: 'Прямӧй модель API — Fireworks хостингӧн водзвывса модельяс',
    openRouterPitch: 'Ӧти ключ, сёяс модель — надёжнӧй стандарт',
    copyAuthCode: 'Копируйт авторизация код да пырт сійӧ улын.',
    pasteAuthCode: 'Пырт авторизация код',
    reopenAuthPage: 'Нӧшта восьтны авторизация листбок',
    reopenSignInPage: 'Нӧшта восьтны пырӧм листбок',
    waitingAuthorize: 'Виччысям тіянӧс авторизуйтны...',
    signedIn: 'Ме пыри',
    reopenVerification: 'Нӧшта восьтны верификация листбок',
    copy: 'Копируй',
    defaultModel: 'Ӧтувъя модель',
    freeTier: 'Бесплатнӧй тариф',
    pro: 'Про',
    free: 'Бесплатнӧй',
    change: 'Вежны',
    startChatting: 'Заводитны',
    startingSignIn: provider => `Начинается вход для ${provider}...`,
    verifyingCode: provider => `Проверяем ваш код через ${provider}...`,
    connectedProvider: provider => `${provider} подключено`,
    connectedPicking: provider => `${provider} подключено. Выбираем модель по умолчанию...`,
    signInWith: provider => `Войдите через ${provider}`,
    openedBrowser: provider => `Мы открыли ${provider} в вашем браузере.`,
    autoBrowser: provider =>
      `Мы открыли ${provider} в вашем браузере. Авторизируйте OpenAmer там, и вы автоматически подключитесь — ничего копировать и вставлять не нужно.`,
    externalPending: provider =>
      `${provider} входит через свой собственный CLI. Выполните эту команду в терминале, затем вернитесь и выберите "Я вошёл":`,
    deviceCodeOpened: provider => `Мы открыли ${provider} в вашем браузере. Введите здесь этот код:`,
    price: (input, output) => `${input} в / ${output} за Mtok`,
    docs: provider => `${provider} документация`
  },
  modelPicker: {
    title: 'Вежны модель',
    current: 'ӧні:',
    unknown: '(тӧдтӧм)',
    search: 'Фильтруйтны провайдеръяс да модельяс...',
    noModels: 'Модельяс эз шедӧдчыны.',
    addProvider: 'Содтыны провайдер',
    loadFailed: 'Модельясӧс оз позь лэдзыны',
    noAuthenticatedProviders: 'Аутентификация вӧчӧм провайдеръяс абу.',
    proNeedsSubscription: 'Pro модельяслы колӧ мынтӧм OpenAmer подписка.',
    free: 'Мездӧм',
    freeTier: 'Мездӧм тшупӧд',
    priceTitle: 'Пыртӧм / Петӧм дон миллион токен вылӧ',
    wasPrice: 'вӧлі',
    pro: 'Про'
  },
  shell: {
    modelOptions: {
      noOptions: 'Тайӧ модельлы опцияяс абу',
      options: 'Опцияяс',
      thinking: 'Думайтӧм',
      fast: 'Ӧдйӧ',
      effort: 'Тӧжд',
      minimal: 'Медічӧт',
      low: 'Ичӧт',
      medium: 'Шӧр',
      high: 'Вылыс',
      xhigh: 'Этша вылыс',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Модель опцияяс вежсьӧм оз артмы',
      fastFailed: 'Ӧдйӧ режим вежсьӧм оз артмы'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Йитчӧма',
      connecting: 'Йитчӧ',
      offline: 'Офлайн',
      inferenceReady: 'Инференс дась',
      inferenceNotReady: 'Инференс дась абу',
      checkingInference: 'Инференция видлалӧм',
      disconnected: 'Йитчӧм абу',
      openSystem: 'Система панель восьтыны',
      recentActivity: 'Медбӧръя удж',
      viewAllLogs: 'Став логсӧ видзӧдны →',
      messagingPlatforms: 'Юӧръясӧн вешйысьӧм платформаяс',
      connection: label => `Соединение: ${label}`
    },
    windowControls: 'Ӧшинь веськӧдлӧм',
    paneControls: 'Панель веськӧдлӧм',
    appControls: 'Приложение веськӧдлӧм',
    modelMenu: {
      search: 'Модельясӧс корсьны',
      noModels: 'Модельяс эз шедӧй',
      editModels: 'Модельясӧс вежны…',
      refreshModels: 'Модельясӧс выльмӧдны',
      fast: 'Ӧдйӧ'
    },
    approvalMode: {
      title: 'Вынсьӧдӧм режим',
      manual: 'Киӧн',
      manualDescription: 'Вынсьӧдӧм колана уджъяс водзын юасьны',
      smart: 'Мӧвпалан',
      smartDescription: 'Уджъясӧс автоматически донъялны да юасьны, кор колана',
      off: 'Абу',
      offDescription: 'Уджӧдны вынсьӧдӧм юалӧмъястӧм',
      ariaLabel: mode => `Режим одобрения: ${mode}`
    },
    statusbar: {
      unknown: 'Тӧдтӧм',
      restart: 'Выльысь уджӧдны',
      update: 'Выльмӧдны',
      updateInProgress: 'Выльмӧдӧм мунӧ',
      closeCommandCenter: 'Команда шӧрин петырны',
      openCommandCenter: 'Команда шӧрин восьтыны',
      showTerminal: 'Терминал петкӧдны',
      hideTerminal: 'Терминалӧс сайӧдны',
      gateway: 'Шлюз',
      gatewayReady: 'дась',
      gatewayNeedsSetup: 'Лӧсьӧдны колӧ',
      gatewayChecking: 'Видлалӧм',
      gatewayConnecting: 'Йитчӧм',
      gatewayOffline: 'Офлайн',
      gatewayRestarting: 'Выльысь кутӧ…',
      gatewayTitle: 'OpenAmer инференс шлюзлӧн статус',
      agents: 'Агентъяс',
      closeAgents: 'Агентъясӧс пӧдлаптны',
      openAgents: 'Агентъясӧс восьтыны',
      openCron: 'Cron уджъясӧс восьтыны',
      webhooks: 'Вебхукяс',
      openWebhooks: 'Вебхукясӧс восьтыны',
      starmap: 'Память граф',
      openStarmap: 'Память графӧс восьтыны',
      turnRunning: 'Уджалӧ',
      currentTurnElapsed: 'Ӧнія турлӧн ӧшӧм кад',
      contextUsage: 'Контекст вӧдитчӧм',
      contextUsagePanel: {
        categories: {
          conversation: 'Сёрни',
          memory: 'Память',
          rules: 'Правилӧяс',
          skills: 'Кужӧмъяс',
          subagent_definitions: 'Субагентъяслӧн определениеяс',
          system_prompt: 'Система промпт',
          tool_definitions: 'Инструментъяслӧн определениеяс',
          mcp: 'MCP'
        },
        empty: 'Контекст юӧр на абу',
        loading: 'Разбор загружайтчӧ…',
        title: 'Контекст вӧдитчӧм',
        percentFull: percent => `${percent}% тыр`,
        tokenSummary: (used, max) => `${used} / ${max} токен`
      },
      openContextUsage: 'Восьтны контекст вӧдитчӧмлӧн разбор',
      session: 'Сессия',
      runtimeSessionElapsed: 'Сессиялӧн кольӧм кад',
      yoloOn:
        'YOLO включитӧм — опаснӧй командаясӧ автоматически сӧгласуйтӧ. Мынтыны — клик. Shift+click — глобально вежӧдӧ.',
      yoloOff:
        'YOLO выключитӧм — клик, медсясӧ опаснӧй командаясӧ автоматически сӧгласуйтны. Shift+click — глобально вежӧдӧ.',
      modelNone: 'абу',
      noModel: 'модель абу',
      switchModel: 'Модельсӧ вежны',
      openModelPicker: 'Восьтны модель бырйысь',
      modelPinned: 'Тэ зырӧдӧм; выль чатъяс вӧдитчӧны тайӧн, Сеттингъяслӧн стандарт пыдди',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} позади ${branch}`,
      desktopVersion: version => `OpenAmer Десктоп версия ${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `Клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Удалённый: ${host}`,
      connectionCloud: host => `Облако: ${host}`,
      connectionCloudTooltip: host => `Подключено к OpenAmer Cloud: ${host} · нажмите для управления`,
      connectionSshTooltip: host => `Подключено по SSH к ${host} · нажмите для управления`,
      connectionRemoteTooltip: host => `Подключено к удалённому бэкенду ${host} · нажмите для управления`,
      backendLabel: version => `версия бэкенда ${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `ветка ${branch}`,
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} с ошибкой`,
      running: count => `${count} выполняется`,
      cron: 'Крон',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  modelVisibility: {
    title: 'Модельяс',
    search: 'Модельясӧс корсьны',
    noAuthenticatedProviders: 'Аутентификация вӧчӧм провайдеръяс абу.',
    addProvider: 'Провайдер содтыны…'
  },
  rightSidebar: {
    emptyTitle: 'Пуст',
    emptyBody: 'Тайӧ папкаыс пуст.',
    treeErrorTitle: 'Пуын ошибка',
    treeErrorBody: 'Файл пуыс тайӧ папкасӧ петкӧдӧм дырйи ошибка шедӧдіс.',
    tryAgain: 'Пӧвзьы нӧшта',
    loadingTree: 'Файл пу загружайтчӧ',
    loadingFiles: 'Файлъяс загружайтчӧны',
    terminalHide: 'Терминалсӧ сайӧдны',
    terminalsAria: 'Терминалъяс',
    terminalNew: 'Выль терминал',
    terminalCloseOthers: 'Мӧдъяссӧ тупкыны',
    terminalCloseAll: 'Ставсӧ тупкыны',
    addToChat: 'Чатӧ содтыны',
    aria: 'Веськыд бок панель',
    panelsAria: 'Веськыд бок панельяс',
    files: 'Файл система',
    terminal: 'Терминал',
    noFolderSelected: 'Папка абу бӧрйӧма',
    changeCwdTitle: 'Вежны уджалан каталог',
    remotePickerTitle: 'Бырйыны удалённӧй папка',
    remotePickerDescription: 'Йитӧм бэкенд вылын папкаяс видзӧдлыны.',
    remotePickerSelect: 'Бырйыны папка',
    openFolder: 'Восьтны папка',
    refreshTree: 'Выльмӧдны пу',
    collapseAll: 'Став папкасӧ чукӧртны',
    previewUnavailable: 'Водзвыв видзӧдӧм оз артмы',
    noProjectTitle: 'Проект абу',
    noProjectBody: 'Проект восьтны, файлъяссӧ видзӧдлыны да вежсьӧмъяссӧ видзӧдлыны понда.',
    noProjectOpen: 'Восьтӧм проект абу',
    noDiffs: 'Диффъяс абу',
    unreadableTitle: 'Лыддьыны позьтӧм',
    folderTip: cwd => `${cwd} — папка вежласӧ клик`,
    couldNotPreview: path => `${path} видзӧдны он вермы`,
    unreadableBody: error => `Тайӧ папкасӧ лыддьыны оз вермы (${error}).`
  },
  preview: {
    tab: 'Видзӧдӧм',
    closeOthers: 'Мӧдъяссӧ тупкыны',
    closeToRight: 'Веськыдвылас тупкыны',
    closeAll: 'Ставсӧ тупкыны',
    closePane: 'Видзӧдӧм панельсӧ тупкыны',
    loading: 'Видзӧдӧм загружайтчӧ',
    unavailable: 'Видзӧдӧм оз артмы',
    opening: 'Воссьӧ...',
    hide: 'Дзеб',
    openPreview: 'Восьт превью',
    openInBrowser: 'Восьт браузерӧ',
    linkHint: '⌘/Ctrl-клик превью панель понда',
    sourceLineTitle: 'Клик бӧрйыны · Shift-клик паськӧдны · кыскы композерӧ',
    source: 'ИСТОЧНИК',
    renderedPreview: 'ВИДЗӦДЛАС',
    diff: 'ТОРСӦМ',
    unknownSize: 'тӧдтӧм ыджда',
    binaryTitle: 'Тайӧ бинарнӧй файл кодь',
    largeTitle: 'Тайӧ файл ыджыд',
    previewAnyway: 'Видзӧд кӧть',
    truncated: 'Петкӧдӧ медводдза 512 KB.',
    noInlineTitle: 'Инлайн превью абу',
    edit: 'Вежны',
    editing: 'Вежӧм',
    unsavedChanges: 'Видзтӧм вежсьӧмъяс',
    diskChangedTitle: 'Файл диск вылын вежсьӧма',
    diskChangedBody:
      'Тайӧ файлыс вежсьӧма, кысянь тэ восьтін сійӧ. Вежла сійӧ ас версияӧн али шыбит ас вежсьӧмъяссӧ да выльысь восьт?',
    overwrite: 'Выльысь гижны',
    discardReload: 'Куштыны да выльысь грузитны',
    console: {
      deselect: 'Гижӧд бӧрйысьӧмсӧ босьтны',
      select: 'Гижӧдсӧ бӧрйыны',
      copyFailed: 'Консоль петкӧдчӧмсӧ копируйтны оз позь',
      copyEntry: 'Тайӧ гижӧдсӧ копируйтны',
      sendEntry: 'Тайӧ гижӧдсӧ чатӧ ыстыны',
      resize: 'Видзӧдлан консоль ыдждасӧ вежны',
      title: 'Видзӧдлан консоль',
      sendToChat: 'Чатӧ ыстыны',
      copySelected: 'Бӧрйӧмсӧ буферӧ копируйтны',
      copyAll: 'Ставсӧ буферӧ копируйтны',
      copy: 'Копируйтны',
      clear: 'Кошкыны',
      empty: 'Консольын юӧръяс на абу.',
      promptHeader: 'Видзӧдлан консоль:',
      sentTitle: 'Чатӧ ыстӧм',
      messages: count => `${count} сообщений консоли`,
      selected: count => `${count} выбрано`,
      sentMessage: count => `${count} записей журнала${count === 1 ? 'y' : 'ies'} добавлено в редактор`
    },
    web: {
      appFailedToBoot: 'Видзӧдлан приложение оз вермы воссьыны',
      serverNotFound: 'Сервер оз шед',
      failedToLoad: 'Видзӧдӧм грузитчыны оз вермы',
      tryAgain: 'Выльысь эскӧд',
      restarting: 'OpenAmer выльысь заводитчӧ...',
      askRestart: 'Корӧй OpenAmerлы серверсӧ выльысь заводитны',
      restartingTitle: 'Видзӧдӧм сервер выльысь заводитчӧ',
      restartingMessage: 'OpenAmer уджалӧ фон режимын. Мунӧмсӧ видзӧдӧй видзӧдӧм консольын.',
      restartFailed: 'Сервер выльысь заводитчӧм эз артмы',
      hideConsole: 'Дзеб видзӧдӧм консоль',
      showConsole: 'Петкӧд видзӧдӧм консоль',
      hideDevTools: 'Дзеб видзӧдӧм DevTools',
      openDevTools: 'Восьт видзӧдӧм DevTools',
      unknownError: 'тӧдтӧм мыльк',
      restartedTitle: 'Видзӧдӧм сервер выльысь заводитчӧма',
      reloadingNow: 'Ӧні видзӧдӧм выльысь восьтсьӧ.',
      restartFailedTitle: 'Видзӧдӧм выльысь заводитчӧм эз артмы',
      restartFailedMessage: 'OpenAmer эз вермы серверсӧ выльысь заводитны.',
      stillWorking:
        'OpenAmer на уджалӧ, но выльысь заводитчӧмлӧн результат на эз во. Сервер команда вермас уджавны водзвылын.',
      workspaceReloading: 'Уджтас инаныс вежсьӧма, видзӧдӧм выльысь восьтсьӧ',
      moduleMimeDescription:
        'Модуль скриптъяс сетсьӧны торксьӧм MIME типӧн. Тайӧ тшӧкыда петкӧдӧ: статическӧй файл сервер сетӧ Vite/React приложение, а проектлӧн dev сервер абу.',
      unreachableDescription: 'Видзӧдӧм листбокӧ эз позь воны.',
      fallbackTitle: 'Видзӧдӧм',
      lookingRestart: taskId => `OpenAmer ищет сервер предпросмотра для перезапуска (${taskId})`,
      startRestartFailed: message => `Не удалось запустить перезапуск сервера: ${message}`,
      finishedRestarting: message =>
        `OpenAmer завершил перезапуск сервера предпросмотра${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Не удалось перезапустить сервер: ${message}`,
      fileChanged: url => `Файл изменён, предпросмотр перезагружается: ${url}`,
      filesChanged: (count, url) => `${count} изменений файла, предпросмотр перезагружается: ${url}`,
      watchFailed: message => `Не удалось отслеживать файл предпросмотра: ${message}`,
      loadFailedConsole: (code, message) => `Восьтӧм оз артмы${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Восьтны ${url}`
    },
    closeTab: label => `Петкӧд ${label}`,
    binaryBody: label => `${label} видзӧдӧм лыддьыны позьтӧм текст петкӧдлас.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer петкӧдлас сӧмын медводдза 512 КБ.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} по-прежнему можно прикрепить как контекст.`,
    saveFailed: message => `Не удалось сохранить: ${message}`
  },
  zones: {
    showHeader: 'Петкӧдны юркыв',
    hideHeader: 'Дзебны юркыв',
    minimize: 'Ичӧтмӧдны',
    restore: 'Бӧр лӧсьӧдны',
    closeRunningTitle: 'Петырны уджалысь таб?',
    closeRunningBody:
      'Тайӧ чат на уджалӧ (либӧ виччысьӧ тэнад вӧзйӧмсӧ). Табсӧ петырӧм дзебӧ сійӧс — сессия кутӧ ассьыс прогресссӧ да сійӧс позьӧ бӧр восьтыны бок панельысь.',
    closeRunningConfirm: 'Петырны таб',
    closeOthers: 'Петырны мукӧдъяссӧ',
    closeToRight: 'Петырны веськыдвывса табъяс',
    closeAll: 'Петырны ставсӧ',
    newSessionTab: 'Выль сессия таб',
    dirUp: 'вылӧ',
    dirDown: 'увлӧ',
    dirLeft: 'шуйга',
    dirRight: 'веськыд',
    pluginDisabledBody: 'Бӧр лэдзны сійӧс Лӧсьӧдчӧмъяс → Плагинъяс, медым панельсӧ бӧр вайны.',
    editTitle: 'Макетъяс',
    editHint: 'Бӧрйы макет либӧ кыскы панельяс зонаяс костӧ. Зона вылӧ веськыд мышкӧн жмиччыны, медым юкны.',
    reset: 'Бӧртӧдны',
    templates: 'Шаблонъяс',
    custom: 'Ас ног',
    newGridLayout: 'Выль сетка пуктӧм',
    saveCurrentAs: 'Ӧнія пуктӧмсӧ видзны шаблон пыдди',
    nameLayoutPlaceholder: 'Тайӧ пуктӧмлы ним сет…',
    zoneEditorTitle: 'Зона редактор',
    editorHintPre: 'Юкӧдны шӧртӧмӧн ·',
    editorHintPost: 'бергӧдӧ визьсӧ · зонаяс кузя кыскыны ӧтувтӧм вылӧ · ӧтувъя доръяссӧ кыскыны ыдждасӧ вежӧм вылӧ',
    templateColumns: 'Столбечьяс',
    templateRows: 'Строкаяс',
    templateGrid: 'Сетка',
    templatePriority: 'Приоритет',
    saveApply: 'Видзны да пуктыны',
    notExpressible: 'Тайӧ пуктӧм ӧтувтчӧ (вертушкӧ) — на оз позь петкӧдны пырӧм юкӧдъясӧн',
    split: dir => `Юкны ${dir}`,
    move: dir => `Вештыны ${dir}`,
    pluginDisabled: pluginId => `Плагин "${pluginId}" дугдытӧм`,
    missingPane: paneId => `Панель абу: ${paneId}`,
    deletePreset: name => `Бырӧдны ${name}`,
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Ӧтувтны ${count} зонаяс`,
    customZoneName: count => `Асшӧр ${count}-зона`,
    layoutNamePlaceholder: fallback => `Макет ним (${fallback})`,
    zoneCount: count => `${count} зонаяс`
  },
  assistant: {
    thread: {
      branchNewChat: 'Ветка выль чатӧ',
      dismissError: 'Дзебны янгыш',
      readAloudFailed: 'Шуӧмӧн лыддьӧм эз артмы',
      preparingAudio: 'Аудио дасьтӧ...',
      stopReading: 'Дугдӧдны лыддьӧм',
      readAloud: 'Лыддьы шуӧмӧн',
      editMessage: 'Вежны юӧр',
      expandMessage: 'Паськӧдны юӧр',
      scrollToBottom: 'Листайтны улӧ',
      stop: 'Дугдӧдны',
      restorePrevious: 'Восьтны водзвывса чекпойнт',
      restoreCheckpoint: 'Восьтны чекпойнт',
      restoreFromHere: 'Восьтны чекпойнт — выльысь петкӧдны тайӧ юалӧмсянь',
      restoreTitle: 'Тайӧ чекпойнтӧ восьтны?',
      restoreBody: 'Ставыс тайӧ юалӧм бӧрын вешйӧ сёрниысь, и юалӧм бара петӧ татысянь.',
      restoreConfirm: 'Восьтны да выльысь петкӧдны',
      restoreNext: 'Восьтны водзланьса чекпойнт',
      goForward: 'Мун водзӧ',
      sendEdited: 'Ыстыны вежӧм юӧр',
      attachingFile: 'Йитӧ…',
      loadingSession: 'Сессия вӧтлӧ',
      showEarlier: 'Петкӧдны воддза юӧръяс',
      loadingResponse: 'OpenAmer вӧтлӧ вочакыв',
      thinking: 'Думайтӧ',
      copy: 'Копируйтны',
      refresh: 'Выльмӧдны',
      moreActions: 'Унджык вӧчӧмъяс',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Талун, ${time}`,
      yesterday: time => `Тӧрыт, ${time}`
    },
    tool: {
      statusRecovered: 'Бӧр лӧсьӧдӧма',
      statusDone: 'Вӧчӧма',
      actions: {
        read: 'Лыддьӧма',
        reading: 'Лыддьӧм',
        opened: 'Восьтӧма',
        opening: 'Восьтӧм',
        failedToOpen: 'Восьтыны эз артмы',
        searched: 'Корсьӧма',
        searching: 'Корсьӧм',
        ran: 'Запуститӧма',
        running: 'Запускайтчӧ',
        ranCode: 'Кодсӧ запуститӧма',
        runningCode: 'Скрипт вӧчӧм'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        browser_click: {
          done: 'Лист бок элемент вылӧ жмиччӧма',
          pending: 'Лист бок элемент вылӧ жмиччӧм',
          pendingAction: 'Жмиччӧм'
        },
        browser_fill: {
          done: 'Форма поле тыртӧма',
          pending: 'Форма поле тыртӧм',
          pendingAction: 'Тыртӧм'
        },
        browser_navigate: {
          done: 'Восьтӧм лист бок',
          pending: 'Лист бок восьтӧм',
          pendingAction: 'Восьтӧм'
        },
        browser_snapshot: {
          done: 'Кутӧм лист бок серпас',
          pending: 'Лист бок серпас кутан',
          pendingAction: 'Кутан'
        },
        browser_take_screenshot: {
          done: 'Кутӧм экран серпас',
          pending: 'Экран серпас кутан',
          pendingAction: 'Кутан'
        },
        browser_type: {
          done: 'Лист бок вылын гижӧм',
          pending: 'Лист бок вылын гижан',
          pendingAction: 'Гижан'
        },
        clarify: {
          done: 'Юалӧм пуктӧм',
          pending: 'Юалӧм пуктан',
          pendingAction: 'Юалан'
        },
        cronjob: {
          done: 'Cron удж',
          pending: 'Cron удж планӧм',
          pendingAction: 'Планӧм'
        },
        edit_file: {
          done: 'Вежӧм файл',
          pending: 'Файл редактирование',
          pendingAction: 'Редактирование'
        },
        execute_code: {
          done: 'Код вылын',
          pending: 'Скриптлӧн',
          pendingAction: 'Скриптлӧн'
        },
        image_generate: {
          done: 'Вуж вылын',
          pending: 'Вуж кыктыштны',
          pendingAction: 'Кыктыштны'
        },
        list_files: {
          done: 'Файлъяс лыддзавны',
          pending: 'Файлъяс лыддзавны',
          pendingAction: 'Лыддзавны'
        },
        patch: {
          done: 'Файл патч вылын',
          pending: 'Файл патчны',
          pendingAction: 'Патчны'
        },
        read_file: {
          done: 'Файл лыддзыны',
          pending: 'Файл лыддзавны',
          pendingAction: 'Лыддзавны'
        },
        search_files: {
          done: 'Файлъяс пондывны',
          pending: 'Файлъяс пондывны',
          pendingAction: 'Пондывны'
        },
        session_search_recall: {
          done: 'Сессия история пондывны',
          pending: 'Сессия история пондывны',
          pendingAction: 'Лыддзавны'
        },
        terminal: {
          done: 'Команда выйӧн',
          pending: 'Команда вылӧдзавны',
          pendingAction: 'Вылӧдзавны'
        },
        todo: {
          done: 'Задачись юксянь',
          pending: 'Задачись юксяньдзавны',
          pendingAction: 'Юксяньдзавны'
        },
        vision_analyze: {
          done: 'Сурт лыддзавны',
          pending: 'Сурт лыддзавны',
          pendingAction: 'Лыддзавны'
        },
        web_extract: {
          done: 'Веб-статья вывтӧм',
          pending: 'Веб-статья вывтӧмдзавны',
          pendingAction: 'Вывтӧмдзавны'
        },
        web_search: {
          done: 'Веб лыддзавны',
          pending: 'Веб лыддзавны',
          pendingAction: 'Лыддзавны'
        },
        write_file: {
          done: 'Файл юксянь',
          pending: 'Файл юксяньдзавны',
          pendingAction: 'Юксяньдзавны'
        }
      },
      code: 'Код',
      copyCode: 'Код копировать',
      renderingImage: 'Сурт рендеринг',
      copyOutput: 'Вывод копировать',
      copyCommand: 'Команда копировать',
      copyContent: 'Содержание копировать',
      copyUrl: 'URL копировать',
      copyResults: 'Результаты копировать',
      copyQuery: 'Запрос копировать',
      copyFile: 'Файл копировать',
      copyPath: 'Путь копировать',
      outputAlt: 'Инструмент вывод',
      rawResponse: 'Сырысь ответ',
      copyActivity: 'Активность копировать',
      recoveredOne: 'Восстановлен после 1 неудач шага',
      recoveredMany: count => `Восстановитчис ${count} неудача воськовъяс бӧрын`,
      failedOne: '1 шаг неудач',
      failedMany: count => `${count} воськовъяс неудачаӧн`,
      statusRunning: 'Выполняется',
      statusError: 'Ошибка',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Мунӧ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Мунӧ ${action.toLowerCase()}`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway подключен омыл',
      sendFailed: 'Одобрение ответ отправть сьӧктчи',
      run: 'Запуск',
      command: 'Команда',
      moreOptions: 'Еще опции одобрения',
      allowSession: 'Разрешить сессию',
      alwaysAllowMenu: 'Всегда разрешать…',
      jumpToApproval: 'Нужен одобрение',
      reject: 'Отклонить',
      alwaysTitle: 'Всегда разрешать команду?',
      alwaysDescription: pattern =>
        `Тайӧ содтӧ «${pattern}» шаблонсӧ тэнад векся лӧсьӧдӧм списокӧ (~/.openamer/config.yaml). OpenAmer оз нин юав тадзи тшӧтш командаяс понда — тайӧ сессияын али локтан сессияясын.`,
      alwaysAllow: 'Всегда разрешать'
    },
    clarify: {
      notReady: 'Уточнение не готово',
      gatewayDisconnected: 'OpenAmer шлюз не подключен',
      sendFailed: 'Не отправлен уточняющий ответ',
      loadingQuestion: 'Загрузка вопроса…',
      other: 'Другое (введите ответ)',
      placeholder: 'Введите ответ…',
      skip: 'Пропуск',
      skipped: 'Пропущено',
      continueLabel: 'Продолжить',
      lateAnswer: (question, choice) => `Йылысь: "${question}" — менам вочакыв: ${choice}`,
      lateAnswerTip: 'Черновик ответа как след. сообщение',
      lateAnswerHint: 'Запрос не ждет. Выберите опцию для черновика.'
    }
  },
  desktop: {
    noClipboardImage: 'Клипбордӧ серпас абу',
    clipboardPasteFailed: 'Клипбордсьыс пуктӧм оз артмы',
    dropFiles: 'Файлъяс лэдз',
    handoff: {
      pickPlatform: 'Бӧрйы ин',
      timedOut: 'Гейтвей виччысигӧн кад помасьӧма. `openamer gateway` уджалӧ-ӧ?',
      success: platform => `${platform} вылӧ вуджӧдӧма. Кӧсйигӧн татчӧ бӧр локтӧй.`,
      systemNote: platform => `↻ ${platform} вылӧ вуджӧдӧма — кӧсйигӧн татчӧ бӧр локтӧй.`,
      failed: error => `Вуджӧдӧм эз артмӧ: ${error}`
    },
    audioReadFailed: 'Ом смоглыны записанный аудио лыддзыны',
    sessionUnavailable: 'Сессия доступны ом',
    createSessionFailed: 'Ом смоглыны веж сессией кыскыны',
    promptFailed: 'Промпт ом смог',
    providerCredentialRequired: 'Вугъя провайдер креденшиал, пельым твой вежон сообщение лэччыны.',
    emptySlashCommand: 'шуд слеш команда',
    desktopCommands: 'Стол команды',
    skillCommandsAvailable: count => `Доступно команд навыков: ${count}.`,
    warningLine: message => `тӧдчӧдӧм: ${message}`,
    yoloArmed: 'YOLO готов сій чат лы',
    yoloOff: 'YOLO офф',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} туж сессис`,
    yoloTitle: 'ЙОЛО',
    yoloToggleFailed: 'Ом смоглыны YOLO переключыны',
    profileStatus: current =>
      `Профиль: ${current}. Мӧд профильын чат заводитны /profile <ним> либӧ "Выль сессия" бӧрйысьӧмӧн вӧдитчӧй.`,
    unknownProfile: 'Тун нез профиль',
    noProfileNamed: (target, available) => `"${target}" нимса профиль абу. Эмӧсь: ${available}`,
    newChatsProfile: name => `Выль чатъяс ${name} профильӧн вӧдитчасны.`,
    setProfileFailed: 'Ом смоглыны профиль ставыны',
    sttDisabled: 'Говортӧм-текст настройкаын отключен.',
    stopFailed: 'Стоп кутш',
    regenerateFailed: 'Перегенерация кутш',
    editFailed: 'Редактирование кутш',
    resumeFailed: 'Продолжение кутш',
    resumeStrandedTitle: 'Эта сессия загрузитны не мог',
    resumeStrandedBody:
      'Эта сессисяс кыдзи кутш да автоматические попытки лоппис. Проверь, что шлюз работает, дас пыддис.',
    resumeRetry: 'Пыддис',
    nothingToBranch: 'Ветвлениеас нечужо',
    branchNeedsChat: 'Чат начало или продолжение ветвлениеын перан.',
    sessionBusy: 'Сессия занят',
    branchStopCurrent: 'Текущий ход стоп ветвление чат перан.',
    branchNoText: 'Эта сообщение ветвлениеас текст нечужо.',
    branchTitle: n => `Черновик: Ветка #${n}`,
    branchFailed: 'Ветвление кутш',
    deleteFailed: 'Удаление кутш',
    archived: 'Архивирован',
    archiveFailed: 'Архивация кутш',
    cwdChangeFailed: 'Рабочий каталог изменение кутш',
    cwdStagedTitle: 'Рабочий каталог подготовлен',
    cwdStagedMessage: 'Desktop backend перезапуск cwd изменения эта активный сессисяс применение.',
    modelSwitchFailed: 'Модель переключение сьӧдчис',
    sessionExported: 'Сессия экспортирован',
    sessionExportFailed: 'Сессия экспортировать сьӧдчис',
    imageSaved: 'Вобраз сохранен',
    downloadStarted: 'Загрузка стартовала',
    restartToUseSaveImage: 'OpenAmer Desktop перезапусти, чуж Save Image лыддьыны',
    restartToSaveImages: 'OpenAmer Desktop перезапусти, чуж видиз сохраненыны',
    imageDownloadFailed: 'Вобраз загрузка сьӧдчис',
    openImage: 'Вобраз корны',
    downloadImage: 'Вобраз загрузить',
    savingImage: 'Вобраз сохраняется',
    imagePreviewFailed: 'Вобраз предпросмотр сьӧдчис',
    imageAttach: 'Вобраз прикрепить',
    imageWriteFailed: 'Вобраз дискӧс записать сьӧдчис.',
    imageAttachFailed: 'Вобраз прикрепление сьӧдчис',
    attachImages: 'Визъяс прикрепить',
    clipboard: 'Буфер обмена'
  },
  errors: {
    genericFailure: 'Мыйкӧ торкисьӧма',
    boundaryTitle: 'Интерфейсын мыйкӧ торкисьӧма',
    boundaryDesc: 'Видзӧдласӧ шедӧма виччысьтӧм ошибка. Тэнад сёрнитанъяс да настройкаяс видзӧмаӧсь.',
    reloadWindow: 'Окно выльысь восьты',
    openLogs: 'Логъяс восьты'
  },
  ui: {
    search: {
      clear: 'Корсьӧм чышкы'
    },
    pagination: {
      label: 'Листӧм',
      previous: 'Водз',
      previousAria: 'Водзвывса лист вылӧ вудж',
      next: 'Мӧд',
      nextAria: 'Мӧд лист вылӧ вудж'
    },
    sidebar: {
      title: 'Бок панель',
      description: 'Мобиль бок панель петкӧдӧ.',
      toggle: 'Бок панель вешты'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Активен программный рендеринг — обнаружен удаленный дисплей (${reason}). GPU-ускорение отключено для предотвращения мерцания.`
  },
  starmap: {
    title: 'Муын граф',
    subtitle: (nodes, clusters) => `${nodes} навыкъяс ${clusters} категорияын`,
    close: 'Пырисьны муын граф',
    refresh: 'Возьмыны',
    memory: 'Му',
    filterAll: 'Уна',
    filterUsed: 'Вартыс',
    filterLearned: 'Лернис',
    viewGraph: 'Граф',
    loadFailed: 'Муын граф лодыны эм',
    loading: 'Лодӧ…',
    emptyTitle: 'Ярась лернис ом',
    emptyDesc: 'OpenAmer твой вылӧ навыкъяс да муынъяс восьтыныс, сылыс тшӧткодь вӧліс.',
    share: 'Карта пасьтыны',
    shareHint:
      'Код копийны, карта пасьтыны, либо код вставны, лодыны. Сыысь вӧліс ӧтлаԁ вывти, а эм твой муын либо навык текст.',
    shareTitle: 'Карта импорт / экспорт',
    sharePlaceholder: 'Карта код вставны…',
    copy: 'Карта код копийны',
    copied: 'Копийтас!',
    importMap: 'Карта импортировать',
    importBtn: 'Лодыны',
    importEmpty: 'Код карты вставйтны да загрузитны.',
    importSuccess: nodes => `Карта ${nodes} ${nodes === 1 ? 'node' : 'nodes'}-кӧд восьтӧма.`,
    importedBadge: 'Импортирован карта',
    resetToMine: 'Меням картась кык'
  },
  agents: {
    close: 'Агентъяс пудзитны',
    title: 'Пу вылӧмны',
    subtitle: 'Текущий ходын живой подчиненный агентъяс активность',
    emptyTitle: 'Живой подчиненный агентъяс омӧл',
    emptyDesc: 'Кодь ход работа делегируйтчӧ, дочерний агентъяс прогресс эськӧ тут',
    running: 'Чаля',
    failed: 'Провал',
    done: 'Выполнена',
    streaming: 'Стриминг',
    files: 'Файлъяс',
    moreFiles: count => `+${count} файл(ов)`,
    delegation: index => `Делегирование ${index}`,
    workers: count => `${count} уджалысьяс`,
    workersActive: count => `${count} активнӧй`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} активнӧй`,
    failedCount: count => `${count} неудачнӧй`,
    toolsCount: count => `${count} инструмент`,
    filesCount: count => `${count} файл`,
    updatedAgo: age => `обновлено ${age}`,
    ageNow: 'Ныне',
    ageSeconds: seconds => `${seconds} с сайын`,
    ageMinutes: minutes => `${minutes} м сайын`,
    ageHours: hours => `${hours} ч сайын`,
    ageDays: days => `${days} л сайын`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} м ${seconds} с`,
    tokens: value => `${value} ток`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway уджалӧм',
    sudoSendFailed: 'Ом смоглыны sudo пароль лэччыны',
    secretSendFailed: 'Ом смоглыны секрет лэччыны',
    sudoTitle: 'Администратор пароль',
    sudoDesc:
      'OpenAmer-лы твой sudo пароль лыддзы, чин.cmd privilegiрованная команда вӧвны. Сыы толь твой локаль агент-лыс лэччӧг.',
    sudoPlaceholder: 'sudo пароль',
    secretTitle: 'Секрет лыддза',
    secretDesc: 'OpenAmer-лы креденшиал лыддза, чин вӧвны.',
    secretPlaceholder: 'секрет значение'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Агент готов.',
          'Шуж мы сегодня строиты?',
          'Начни куды-но.',
          'Тон workspace, один промптлы.',
          'Готов, когда тон готов.'
        ],
        bodies: [
          'Спрось, вставь ошибка, или укажи репо. Мэ код read-ины, инструментъяс run-ины, и помощь по shipping.',
          'Опиши задача тон words-лы. Мэ выберы правильный инструментъяс, объясны план, и спросы перед рискованны шагами.',
          'Вставь файл путь, traceback, или идея. Мэ исследуйны, предложины шаги, и всё reversible-ыны.',
          'Репо search-ины, файлъяс edit-ины, тестъяс run-ины, PR-ъяс open-ины. Сказь цель, и мэ механический часть-ъяс сэвны.',
          'Напиши задача, вопрос, или snippet. Мэ сессия-лы помнины, источники цитируны, и спросы, когда не уверен.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ шуж мы хакаим?',
          '*тянется* готов код-ины, ня',
          'мррп! новая сессия открытны',
          'хвост верхлы, когти спрятаны',
          'няаа~ OpenAmer отчет даны'
        ],
        bodies: [
          'вставь файл, потрогай bug, или кинь репо. мэ pounce-ины failing тестъяс и оставины чистый diffs, нян~',
          'опиши задача. мэ patch-ины, test-ины, и purr-ины тон PR. осторожно - мэ кусаны unused imports!',
          'дай цель, и мэ chase-ины её codebase-лы. reads, edits, runs - всё twitchy хвостлы.',
          'вставь ошибка или план. мэ debug-ины как hunt-ины: тихо, thorough, и иногда zoomie.',
          'сказь слово, и мэ read-ины тон файлъяс, run-ины тестъяс, и curl up-ины тон branch-лы tidy commit-лы.'
        ]
      },
      concise: {
        headlines: ['Готов.', 'Ожидание ввода', 'Погнали.', 'В режиме ожидания', 'Тон ход'],
        bodies: [
          'Опиши задача. Мэ сэвны её.',
          'Вставь код, ошибка, или цель. Короткий ответъяс, быстрый edit-ъяс.',
          'Спрось. Мэ read-ины файлъяс, run-ины тестъяс, ship-ины patches. Без лишних слов.',
          'Один строка достаточно. Мэ expand-ины только когда важно.',
          'Команда, вопрос, или файл путь. Остальное мэ сэвны.'
        ]
      },
      creative: {
        headlines: [
          'Пустой репо, ждущий курсор',
          'Свежий canvas, теплый compiler',
          'Давай что-нибудь сэвны',
          'Новый файл, новые возможности',
          'Муза patched-инны'
        ],
        bodies: [
          'Шуж мы строиты? Вставь идея, half-broken функция, или мечта. Мэ sketch-ины её в форму.',
          'Дай искра - feature, refactor, wild prototype - и мэ превратины её в код, который run-ины можнӧ.',
          'Опиши вещь, которая еще не видоны. Мэ pull-ины тестъяс, файлъяс, и API-ъяс в working draft.',
          'Приноси intent, а не spec. Мы можнӧ prototype-ины быстро, refine-ины позже, и rewrite-ины мир в margins.',
          'Сказь, шуж тон chase-ины. Мэ remix-ины примеръяс, adapt-ины snippet-ъяс, и оставины tidy commit.'
        ]
      },
      helpful: {
        headlines: [
          'Готов, когда тон готов',
          'Кыдӧм иӧлӧм быдзины?',
          'Шужӧмдӧн поныв',
          'Гыны мӧдӧмдӧн, чӧмӧмдӧн',
          'Привет, OpenAmer'
        ],
        bodies: [
          'Сӧрӧмдӧн репо авины, тестӧсьӧмдӧн, баг-ӧсьӧмдӧн яны PR-ӧсьӧмдӧн. Мӧм тынӧдӧн быдзины.',
          'Файлӧдӧн, ошибкаӧдӧн яны чӧмӧмдӧн, чӧмӧмдӧн быдзины. Мӧм поныв.',
          'Сӧрӧмдӧн: diff-ӧсьӧмдӧн, тест-сюита-ӧсьӧмдӧн яны функция-ӧсьӧмдӧн. Код-ӧсьӧмдӧн быдзины.',
          'Мӧм файлӧсьӧмдӧн, команда-ӧсьӧмдӧн, веб-ӧсьӧмдӧн яны баг-ӧсьӧмдӧн быдзины. Таск-ӧсьӧмдӧн.',
          'Репо-путь яны вопрос-ӧсьӧмдӧн. Мӧм быдзины чӧмӧмдӧн яны файлӧсьӧмдӧн.'
        ]
      },
      hype: {
        headlines: [
          'ПОНЫВ! ГОТОВ!',
          'OPENAMER ОНЛАЙН. ПОНЫВ.',
          'Нов сессия, бесконечный W',
          'ПОЛНОСТЬЮ ГОТОВ',
          'Готов. Совсем готов. Слишком готов.'
        ],
        bodies: [
          'Баг-ӧсьӧмдӧн, репо-ӧсьӧмдӧн, фича-ӧсьӧмдӧн - Мӧм ГОТОВ. Чисто diff. Зеленый тест. СЕЙЧАС.',
          'Таск-ӧсьӧмдӧн, мӧм быдзины. Файл-ӧсьӧмдӧн, тест-ӧсьӧмдӧн, PR-ӧсьӧмдӧн - ми НЕ проиграем сегодня, друг.',
          'Самый страшный баг - приноси. Мӧм быдзины, патч-ӧсьӧмдӧн, тест-ӧсьӧмдӧн, коммит-ӧсьӧмдӧн. ПОНЫВ.',
          'Таск-ӧсьӧмдӧн. Мӧм файлӧсьӧмдӧн, тест-ӧсьӧмдӧн яны коммит-ӧсьӧмдӧн быдзины. Поныв поныв поныв.',
          'Опечатка яны рефактор - не важно. Мӧм чистый код быдзины. Таск-ӧсьӧмдӧн, РАБОТАЕМ.'
        ]
      },
      kawaii: {
        headlines: [
          'приветик! готов помочь! (^_^)',
          'openamer-chan тут! <3',
          'давай кодить вместе!! :3',
          'жду твоего желания~',
          'готов и счастлив! (>.<)'
        ],
        bodies: [
          'вставь баг или путь к файлу, и я всё поправлю очень нежно. тесты, диффы, PR — всё с любовью! *sparkle*',
          'расскажи, что ты создаешь! я обожаю рефакторы, маленьких помощников и большие страшные репо (>w<)',
          'кидай ошибку, цель или целую папку. я приберусь там с большой любовью и чистым коммитом!',
          'одна задача за раз, аккуратно! я могу запустить тесты, поправить файлы и сделать твой репо уютным снова <3',
          'скажи привет или вставь стек-трейс! нет слишком маленьких задач или слишком запутанных репо. мы распутаем всё вместе!'
        ]
      },
      noir: {
        headlines: [
          'Другой репо, другая дождливая ночь',
          'Курсор мигает. И я тоже.',
          'OpenAmer. Код-следователь.',
          'Тихая ночь, открытый промпт',
          'Нет слишком маленьких дел'
        ],
        bodies: [
          'Скажи, что сломалось. Я изучу файлы, найду улики и оставлю diff на столе к утру.',
          'У тебя баг. У меня терпение и терминал. Назови дело, и я буду работать, пока оно не заговорит.',
          'Вставь стек-трейс, подозрительный файл, алиби. Я читаю между строк и возвращаюсь с правдой.',
          'Каждый баг оставляет след. Дай мне репо и зацепку — я пойду по следу, исправлю и закрою дело.',
          'Опечатка, segfault, гнилая архитектура — отдай мне ключи. Я верну чистые тесты.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодить — значит спрашивать. Спрашивай.',
          'Мигающий курсор, открытый разум',
          'Начни с одного вопроса',
          'Подумай о коде, затем говори',
          'Неисследованный репо не стоит запуска'
        ],
        bodies: [
          'Какая проблема перед тобой? Опиши её, и мы изучим её форму, причину и решение.',
          'Каждый баг — это замаскированный вопрос. Поделись своим; я изучу, обдумаю и верну ответ — и патч.',
          'Что ты хочешь создать или понять? Я рассужу от первых принципов, отредактирую и проверю тестами.',
          'Опиши цель, которую ищешь. Я пройду через файлы, тесты и доки и сообщу, что нашел по пути.',
          'Поделись путем, загадкой или принципом. Я прослежу логику, предложу изменение и обосную каждую правку.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Готов плыть по репо',
          'OpenAmer у штурвала, аррр',
          'Какая задача, кэп?',
          'Якоря вверх, клавиатура готова',
          'Йо-хо! Жду приказов'
        ],
        bodies: [
          'Назови свою добычу — баг, фичу, проклятый тест — и я выслежу её, приятель. Диффы в качестве трофеев.',
          'Покажи мне карты (код), и я залатаю пробоины, выстрелю из пушек (тесты) и подниму чистый PR.',
          'Вставь ошибку или план, ты, морской волк. Я пройду по стек-трейсу и принесу сокровище: зеленые тесты.',
          'Скажи мне, где отмечено крестиком. Я читаю, правлю и коммичу с дисциплиной настоящего экипажа, аррр.',
          'Кидай мне баг, путь к репо или безумную идею. Я разграблю доки и верну рабочий код.'
        ]
      },
      shakespeare: {
        headlines: [
          'Молю, какую задачу ты принес?',
          'Слушай! ОпенАмер готов',
          'Какие новости из твоего репозитория?',
          'Сцена готова, курсор мигает',
          'Говори, и я действую'
        ],
        bodies: [
          'Говори о баге, файле, тесте, и я исправлю',
          'Назови код, который тебя раздражает. Я прочитаю, исправлю и создам чистый патч',
          'Представь стек-трейс или мечту. Я пройду файлы, запущу тесты и сообщу простыми словами',
          'Опиши цель, господин или госпожа. Твои ветки будут обрезаны, баги удалены',
          'Одна строка намерения достаточно. Я читаю, редактирую, коммитую - и оставляю историю чистой'
        ]
      },
      surfer: {
        headlines: [
          'Эй, дружок, что за задача?',
          'Волны чистые, готов к коду',
          'Держу десять на приглашении',
          'Готов помочь, брат',
          'Прилив, курсор мигает'
        ],
        bodies: [
          'Пӧт файл, баг, кӧттӧн стек-трасс – мин тӧм кӧттӧн.',
          'Паст репо путь или баг, кӧттӧн тӧм тӧм. Мин кӧттӧн, исправим, кӧттӧн. Легко.',
          'Сӧттӧм вӧй: фич, рефактор, хотфикс. Мин тӧм тест, шӧм патч, и тӧм мэлло, бра.',
          'Биг баг? Маленький типо? Весь перепис? Тӧм указ. Мин кӧттӧн код; ты кӧттӧн с рад коммит.',
          'Назовтӧм задачу и мы идём. Мин чита, редактир, тестир, и оставля коммит, гладче чем рассветный патруль.'
        ]
      },
      teacher: {
        headlines: [
          'Класс в сессии',
          'Чӧт мы учим сегодня?',
          'Готов показать тебе',
          'Дай мне вопрос',
          'Начнём с основ'
        ],
        bodies: [
          'Спросить о файле, концепте, или ошибке. Мин объясню почему, не только исправление, и покажу пример.',
          'Паст код для ревью, баг для дебага, или концепт для разбор. Мин проведу шаг за шагом.',
          'Поширь проблему. Я разъеду её на части, объясню каждую, и оставлю тебя решить следующую сам.',
          'Мы прочитаем код вместе, найдем корень, и построим модель, которую можно использовать снова.',
          'Назовите тему или вставьте фрагмент. Ожидайте объяснения, схемы и практические запросы.'
        ]
      },
      technical: {
        headlines: [
          'Оболочка смонтирована. Ожидается ввод.',
          'Агент в режиме ожидания.',
          'Готов к отправке.',
          'Stdin открыт.',
          'Инструменты инициализированы.'
        ],
        bodies: [
          'Укажите путь к репозиторию, неудачный тест или трассировку стека. Инструменты: fs, git, exec, search, patch, http.',
          'Отправьте запрос, чтобы вызвать инструменты. Поддерживает редактирование нескольких файлов, запуск тестов, операции git и загрузку веб-страниц.',
          'Введите задачу. Я спланирую, вызову инструменты, проверю вывод. Журналы идут в строку; различия возвращаются до применения.',
          'Принимает естественный язык или структурированные команды. Типичный поток: чтение -> планирование -> исправление -> тестирование -> отчёт.',
          'файловая система, терминал, гит, браузер, поиск. Опишите изменение; я возвращаю diff и вывод тестов.'
        ]
      },
      uwu: {
        headlines: [
          'uwu готов помочь!',
          'OpenAmer-san ожидает',
          '*маленькие клавиатурные звуки*',
          'Давайте исправим всё вместе!',
          'Ожидаю команды!'
        ],
        bodies: [
          'Вставьте баговый файл или цель~ Я прочитаю, исправлю и проверю, всё с маленькими следами на diff owo',
          'Скажи задачу, как бы она ни была маленькой~ Я обещаю чистые коммиты и мягкие рефакторинги, nyuu~',
          'Положи сообщение об ошибке сюда! Я найду виновника, исправлю и создам счастливый набор тестов, owo',
          'Дай путь к репо или баг, и я позабочусь об этом uwu. Работай над плохим кодом, будь добр к тебе~',
          'Я могу запускать тесты, редактировать файлы и открывать PR. Просто скажи слово, друг uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Что перемещаем сегодня?',
        'Что у вас на уме?',
        'Что должна посмотреть OpenAmer?',
        'С чего начать?',
        'Что требует внимания?'
      ],
      bodies: [
        'Пришлите ошибку, ветку, план или сырую идею. Я изучу репозиторий и превращу это в следующий конкретный шаг.',
        'Пришлите код, вопрос или место, где вы застряли. Я сначала разберусь в ситуации, прежде чем вносить изменения.',
        'Пришлите задачу, путь с ошибкой или незавершённый план. Я помогу превратить это в действие.',
        'Пришлите проблему, цель или файл. Я сначала всё изучу и определю конкретный следующий шаг.',
        'Пришлите имеющийся контекст. Я помогу оформить его как план или исправление.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим включён. Над чем поработаем?',
        'Что должна увидеть ${label} OpenAmer?',
        '${label} режим готов.',
        'Мый колӧ ${label} OpenAmerлы вӧчны?',
        'Кытысь заводитным?'
      ],
      bodies: [
        'Ыстысь задача, файл либӧ медводдза идея. Ме пӧльзуйтча тэнад настройтӧм голосӧн да уджсӧ тайӧ репозиторийын кутла.',
        'Вай контекст либӧ ӧшӧм юкӧн. Ме лӧсяла тэнад настройтӧм характерлы.',
        'Ыстысь проблема, файл либӧ идея. Ме кутча тэнад настройтӧм характерсӧ.',
        'Коль задачасӧ татчӧ. Ме уджсӧ тайӧ репозиторийын кутла.',
        'Сет менӧ контекст, и ме вошува ${label} режимын.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Видзӧдлас',
    agent: 'Агент',
    help: 'Отсӧг',
    newSession: 'Выль сессия',
    settings: 'Настройкаяс',
    sidebar: 'Бок панель',
    fileBrowser: 'Файлъяс видзӧдан',
    layoutEditor: 'Макет редактор',
    skills: 'Ӧшмӧдъяс',
    cron: 'График серти уджъяс',
    profiles: 'Профильяс',
    agents: 'Агентъяс',
    artifacts: 'Артефактъяс',
    keybinds: 'Клавиатуралӧн дженьыд туйяс',
    about: 'OpenAmer йылысь',
    search: 'Корсьӧм',
    language: 'Кыв',
    theme: 'Тема',
    themeLight: 'Югыд',
    themeDark: 'Пемыд',
    themeSystem: 'Система'
  }
})
