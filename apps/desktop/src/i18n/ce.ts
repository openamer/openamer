import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ce — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ce = defineLocale({
  common: {
    apply: 'Леладе',
    back: 'Юха',
    save: 'Ӏалашде',
    saving: 'Ӏалашдо…',
    cancel: 'Йухадаккха',
    change: 'Хийца',
    choose: 'Харжа',
    clear: 'ЦӀанде',
    close: 'ДӀачӀагӀде',
    collapse: 'Чуоза',
    confirm: 'ЧӀагӀде',
    connect: 'ЗӀе хӀотта',
    connecting: 'ЗӀе хӀоттуш',
    continue: 'ДӀахьа',
    copied: 'Копийина',
    copy: 'Копи',
    copyFailed: 'Копи ца хилла',
    delete: 'ДӀаяккха',
    docs: 'Документаш',
    done: 'Кхочушдина',
    error: 'ГӀалат',
    expand: 'ДӀаелла',
    failed: 'Ца кхиина',
    formatJson: 'JSON формат де',
    free: 'Маьрша',
    loading: 'Чудеш…',
    notSet: 'ХӀоттийна дац',
    refresh: 'Карладаккха',
    remove: 'ДӀадаккха',
    replace: 'Хийца',
    retry: 'Юха хьажа',
    run: 'ДӀататта',
    send: 'ДӀахьажай',
    set: 'ХӀотто',
    skip: 'ТӀехвела',
    update: 'Керладаккха',
    tryHint: term => `Prueba “${term}”`,
    on: 'Йолуш',
    off: 'Йоцуш'
  },
  fileMenu: {
    revealFinder: 'Finder чохь гайта',
    revealExplorer: 'File Explorer чохь гайта',
    revealFileManager: 'Чулоцуш йолу папка схьаяккха',
    revealInSidebar: 'Файлийн дитта чохь гайта',
    copyPath: 'Некъ копийе',
    copyRelativePath: 'Относительни некъ копийе',
    rename: 'ЦӀе хийца…',
    delete: 'ДӀаяккха',
    renameTitle: 'ЦӀе хийца',
    renameLabel: 'Керла цӀе',
    deleteTitle: name => `Eliminar ${name}?`,
    deleteBody: 'Иза Корзина чу дӀахьо — цигара меттахӀотто йиш ю.',
    pathCopied: 'Некъ копийина'
  },
  boot: {
    ready: 'OpenAmer Desktop кийча ду',
    desktopBootFailedWithMessage: message => `Error de arranque de escritorio: ${message}`,
    steps: {
      connectingGateway: 'Живой десктоп-гатевей тӀекхета',
      loadingSettings: 'OpenAmer параметраш чулоцу',
      loadingSessions: 'ТӀаьхьара сессиш чулоцу',
      startingDesktopConnection: 'Десктопан зӀе доладо',
      startingOpenAmerDesktop: 'OpenAmer Desktop доладо…'
    },
    errors: {
      backgroundExited: 'OpenAmer фонови процесс дӀаяьлла.',
      backgroundExitedDuringStartup: 'OpenAmer фонови процесс стартапехь дӀаяьлла.',
      backendStopped: 'Бэкенд сацийна',
      desktopBootFailed: 'Десктопан буут аьтту цахилла',
      gatewayConnectionLost: 'Гейтвей тӀе зӀе йайна',
      gatewaySignInRequired: 'Гейтвей чубахар тӀедиллина',
      ipcBridgeUnavailable: 'Desktop IPC тӀай тӀекхочуш яц.'
    },
    failure: {
      title: 'OpenAmer йолаяла ца йелира',
      description:
        'Фонера гейтвей ца хьалаевлла. Лахара меттахӀотторан цхьа гӀулч леладе. Кхузахь хӀума а дӀацӀанна дац хьан дийцарий я параметрий.',
      remoteTitle: 'Дистанцера гейтвей чубахар тӀедиллина',
      remoteDescription:
        'Хьан дистанцера гейтвей сесси чекхъяьлла. ЮхазӀе хоттадала юха чубала. Кхузахь хӀума а дӀацӀанна дац хьан дийцарий я параметрий.',
      retry: 'Юха гӀорто',
      repairInstall: 'Установка меттахӀотто',
      useLocalGateway: 'Локалера гейтвей леладе',
      gatewaySettings: 'Гейтвей параметраш',
      back: 'Юха',
      openLogs: 'Логаш дӀаелла',
      repairHint: 'МеттахӀотторо установщик юха лелайо, цхьацца минот яла мега керла машина тӀаьхь.',
      remoteSignInHint: signInLabel =>
        `Cierra la sesión del navegador remoto guardado y abre ${signInLabel}. Usa la puerta de enlace local para cambiar al backend incluido.`,
      signOutAndSignIn: 'Аравалар а, чубалар а',
      remoteFailureHint: 'Гейтвейн URL а, чубалар а Гейтвей параметрашкахь хьажа, я локалера гейтвей тӀе дехьагӀо.',
      hideRecentLogs: 'ТӀаьххьара логаш дӀахьулде',
      showRecentLogs: 'ТӀаьххьара логаш гайта',
      signedInTitle: 'Чубаьлла',
      signedInMessage: 'Дистанцера гейтвей тӀе юхазӀе хоттуш…',
      signInIncompleteTitle: 'Чувалар чекх ца даьлла',
      signInIncompleteMessage: 'Чуваран кор бакъо таллар чекхбалале дӀаяьлла.',
      signInFailed: 'Чувалар аьтто ца хилла',
      signInToRemoteGateway: 'Генара гейтвее чувалар',
      signInWithProvider: provider => `Iniciar sesión con ${provider}`,
      identityProvider: 'шун идентификацин провайдер'
    }
  },
  notifications: {
    region: 'Хаамаш',
    hide: 'Къайладаккха',
    show: 'Гайта',
    more: count => `Кхин ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Дерриге дӀацӀанде',
    dismiss: 'Хаам дӀаяккха',
    details: 'Деталаш',
    copyDetail: 'Деталаш копия яккха',
    copyDetailFailed: 'Хааман деталаш копия ян ца тардели',
    backendOutOfDateTitle: 'Бэкенд шира ду',
    backendOutOfDateMessage:
      'Шун OpenAmer бэкенд хӀокху десктопан сборкал шира ду, тӀаккха нийса болх бан тарлур бац. Уьш нийсадаха карладаккха.',
    installMethodUnsupportedTitle: 'Установка ян метод ловш яц',
    updateOpenAmer: 'OpenAmer карладаккха',
    updateReadyTitle: 'Карладаккхар кийча ду',
    updateReadyMessage: count => `${count} керла хийцам${count === 1 ? '' : 's'} тӀекхочу.`,
    seeWhatsNew: 'ХӀун керла ду хьажа',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-на ELEVENLABS_API_KEY оьшу.',
      elevenLabsRejectedKey: 'ElevenLabs API ключ тӀе ца ийцина (401).',
      gatewayAuthFailed: 'Gateway аутентификаци ца хилира — API_SERVER_KEY хьажа.',
      methodNotAllowed: 'Десктопан бэкенда и дехар тӀе ца ийцина (405 Method Not Allowed). OpenAmer Desktop юха айаде.',
      microphonePermission: 'Микрофонан бакъо ца елира.',
      openaiRejectedApiKey: 'OpenAI API ключ тӀе ца ийцина.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI rechazó la clave API (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS оьшу VOICE_TOOLS_OPENAI_KEY я OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Къамел текст тӀе хьастрой, voice режим леладе.',
      couldNotStartSession: 'Къамелан сесси юлуш ца хилира.',
      microphoneAccessDenied: 'Микрофонан тӀекхачар ца елира.',
      microphoneConstraintsUnsupported: 'ХӀокху гӀирса микрофонан ограничениш ца лов.',
      microphoneFailed: 'Микрофонан гӀалат.',
      microphoneInUse: 'Микрофон кхин приложенис лелош ю.',
      microphonePermissionDenied: 'Микрофонан бакъо ца елира.',
      microphoneStartFailed: 'Микрофонан йаздар юлуш ца хилира.',
      microphoneUnsupported: 'ХӀокху runtime микрофонан йаздар ца лов.',
      noMicrophone: 'Микрофон ца карийра.',
      noSpeechDetected: 'Къамел ца карийра.',
      playbackFailed: 'Къамелан аз йухадалар ца хилира.',
      recordingFailed: 'Къамелан йаздар ца хилира.',
      transcriptionFailed: 'Къамелан транскрипци ца хилира.',
      transcriptionUnavailable: 'Аз транскрипци хӀинца ца ло.',
      tryRecordingAgain: 'Юха а язъе гӀорта.',
      unavailable: 'Аз ца ло'
    },
    native: {
      approvalTitle: 'ТӀеэцар оьшу',
      approveAction: 'ТӀеэца',
      rejectAction: 'ТӀе ца эца',
      inputTitle: 'Чудалар оьшу',
      inputBody: 'OpenAmer хьан жопан тӀе хьоьжуш ю.',
      turnDoneTitle: 'OpenAmer чекхйаьлла',
      turnDoneBody: 'Жоп киччу ду.',
      turnErrorTitle: 'Ход ца хили',
      backgroundDoneTitle: 'Фонера тӀедиллинарг чекхйаьлла',
      backgroundFailedTitle: 'Фонера тӀедиллинарг ца хили',
      creditsTitle: 'Кредиташ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Renderizado por software activo: se detectó pantalla remota (${reason}). La aceleración por GPU está desactivada para evitar parpadeos.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредиташ дӀадаьлла',
    titleProvider: provider => `Sin créditos — ${provider}`,
    fallbackMessage: 'Хьан аккаунтехь кредиташ дӀадаьлла. ДӀахьежа кредиташ тӀетоха.',
    openBilling: 'Биллинг схьаоела',
    addCredits: 'Кредиташ тӀетоха',
    dismiss: 'ДӀаяккха'
  },
  titlebar: {
    hideSidebar: 'АгӀонан панель къайлайаккха',
    showSidebar: 'Боковой панель гайта',
    search: 'Лаха',
    searchTitle: 'Сессияш, тӀегӀеш а, Ӏуллакхаш а лаха',
    swapSidebarSides: 'Панелин аггӀонаш хийца',
    swapSidebarSidesTitle: 'Сессиянийн а, файлийн браузеран а аггӀонаш хийца',
    hideRightSidebar: 'Аьтту боковой панель къайла яккха',
    showRightSidebar: 'Аьтту боковой панель гайта',
    muteHaptics: 'Хаптикан сигнал дӀаяккха',
    unmuteHaptics: 'Хаптикан сигнал юхатоха',
    openSettings: 'Параметраш дӀаелла',
    openStarmap: 'Памятан график дӀаелла',
    openKeybinds: 'Клавиатурин комбинацеш',
    layoutEditor: 'Макет редактор',
    layoutEditorTitle: 'Макет редактор — ⌘-тӀетаӀаро макет юхататта',
    minimize: 'Минимизировать',
    maximize: 'Максимизировать',
    closeWindow: 'Закрыть'
  },
  keybinds: {
    title: 'Клавиатурин комбинацеш',
    subtitle: open => `Haz clic en un acceso directo para reasignarlo · ${open} vuelve a abrir este panel.`,
    search: 'Комбинацеш лаха…',
    rebind: 'Юха дӀахӀотто',
    reset: 'Стандартан юхататта',
    resetAll: 'Дерриге юхататта',
    pressKey: 'Клавиша тӀетаӀа…',
    set: 'ХӀотто',
    conflictWith: label => `También asignado a “${label}”`,
    categories: {
      composer: 'Яздархо',
      profiles: 'Профилаш',
      session: 'Сесси',
      navigation: 'Навигаци',
      view: 'Гайтар'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатуран доца новкъаш дӀаелла',
      'nav.commandPalette': 'Командин палитра дӀаелла',
      'nav.commandCenter': 'Командин центр дӀаелла',
      'nav.settings': 'Нисдарш дӀаелла',
      'nav.profiles': 'Профилаш дӀаелла',
      'nav.skills': 'Хьуьнарш дӀаелла',
      'nav.messaging': 'Хаамийн дӀаелла',
      'nav.artifacts': 'Артефакташ дӀаелла',
      'nav.cron': 'ХӀоттийна белхаш дӀаелла',
      'nav.agents': 'Агенташ дӀаелла',
      'session.new': 'Керла сесси',
      'session.newTab': 'Керла сессин вкладка',
      'session.newWindow': 'Керла кор',
      'session.next': 'РогӀера сесси',
      'session.prev': 'Хьалхара сесси',
      'session.slot.1': 'ТӀаьхьара сесси 1 тӀе дехьавала',
      'session.slot.2': 'ТӀаьхьара сесси 2 тӀе дехьавала',
      'session.slot.3': 'ТӀаьхьара сесси 3 тӀе дехьавала',
      'session.slot.4': 'ТӀаьхьара сесси 4 тӀе дехьавала',
      'session.slot.5': 'ТӀаьхьара сесси 5 тӀе дехьавала',
      'session.slot.6': 'ТӀаьхьара сесси 6 тӀе дехьавала',
      'session.slot.7': 'ТӀаьхьара сесси 7 тӀе дехьавала',
      'session.slot.8': 'ТӀаьхьара сесси 8 тӀе дехьавала',
      'session.slot.9': 'ТӀаьхьара сесси 9 тӀе дехьавала',
      'session.focusSearch': 'Сессийн лахар',
      'session.togglePin': 'Карара сесси пин ян / пин дӀаяккха',
      'workspace.newWorktree': 'Керла worktree',
      'composer.focus': 'Композер тӀе хьажор',
      'composer.modelPicker': 'Модель харжаран хьажорг дӀаелла',
      'composer.voice': 'Аьзнан къамел дӀаболабе / сацабе',
      'view.toggleSidebar': 'Сессийн панель дӀа/схьаяккха',
      'view.toggleRightSidebar': 'Файлийн браузер дӀа/схьаяккха',
      'view.toggleReview': 'Ревью панель дӀа/схьаяккха',
      'view.showFiles': 'Файлийн браузер гайта',
      'view.showTerminal': 'Терминал гайта/къайладаккха',
      'view.newTerminal': 'Керла терминал',
      'view.nextTerminal': 'РогӀера терминал',
      'view.prevTerminal': 'Хьалхара терминал',
      'view.closeTerminal': 'Терминал дӀачӀагӀа',
      'view.terminalSelection': 'Терминалан къаьстинарг композере дӀадаха',
      'view.closeTab': 'Таб дӀачӀагӀа',
      'view.reopenTab': 'ДӀачӀагӀна таб юхасхьа',
      'view.flipPanes': 'АгӀонан панель хийца',
      'appearance.toggleMode': 'Сийна/бодара тема хийца',
      'profile.default': 'Ӏадкъаме профиле тӀедехьа',
      'profile.switch.1': 'Профиль 1 тӀедехьа',
      'profile.switch.2': 'Профиль 2 тӀедехьа',
      'profile.switch.3': 'Профиль 3 тӀедехьа',
      'profile.switch.4': 'Профиль 4 тӀедехьа',
      'profile.switch.5': 'Профиль 5 тӀедехьа',
      'profile.switch.6': 'Профиль 6 тӀедехьа',
      'profile.switch.7': 'Профиль 7 тӀедехьа',
      'profile.switch.8': 'Профиль 8 тӀедехьа',
      'profile.switch.9': 'Профиль 9 тӀедехьа',
      'profile.switch.10': 'Профиль 10 тӀе вала',
      'profile.switch.11': 'Профиль 11 тӀе вала',
      'profile.switch.12': 'Профиль 12 тӀе вала',
      'profile.switch.13': 'Профиль 13 тӀе вала',
      'profile.switch.14': 'Профиль 14 тӀе вала',
      'profile.switch.15': 'Профиль 15 тӀе вала',
      'profile.switch.16': 'Профиль 16 тӀе вала',
      'profile.switch.17': 'Профиль 17 тӀе вала',
      'profile.switch.18': 'Профиль 18 тӀе вала',
      'profile.next': 'РогӀера профиль',
      'profile.prev': 'Хьалхара профиль',
      'profile.toggleAll': 'Дерриг профилийн гайтам хийца',
      'profile.create': 'Профиль кхолла',
      'composer.send': 'Хаам дӀадахьа',
      'composer.newline': 'Керла могӀа юкъатоха',
      'composer.steer': 'ДӀахьош долу рог куьйгалла дан',
      'composer.queue': 'Хаам очередь тӀе тоха',
      'composer.sendQueued': 'Очередь тӀера рогӀера рог дӀадахьа',
      'composer.mention': 'Файлаш, папкаш, URL-аш тӀе хьажа',
      'composer.slash': 'Слэш-командийн палитра',
      'composer.help': 'Сиха гӀо',
      'composer.history': 'Поповер / историн цикл',
      'composer.cancel': 'Поповер дӀакъовла · болам дӀабоккха'
    }
  },
  language: {
    label: 'Мотт',
    description: 'Десктопан интерфейсан мотт харжа.',
    saving: 'Мотт Ӏалашъеш…',
    saveError: 'Мотт карладаккхар ца кхийтира',
    switchTo: 'Мотт хийца',
    searchPlaceholder: 'Меттанаш лоха…',
    noResults: 'Меттанаш ца карийна'
  },
  settings: {
    closeSettings: 'Параметраш дӀакъовла',
    exportConfig: 'Конфиг экспортъян',
    importConfig: 'Конфиг импортъян',
    resetToDefaults: 'Стандартан хьоле йухайаккха',
    resetConfirm: 'Дерриге параметраш OpenAmer стандартан хьоле йухайаккха?',
    exportFailed: 'Экспорт ца кхийтира',
    resetFailed: 'Йухайаккхар ца кхийтира',
    nav: {
      providers: 'Провайдераш',
      providerAccounts: 'Аккаунташ',
      providerApiKeys: 'API ключаш',
      providerCustomEndpoints: 'Хьажарра эндпоинтш',
      gateway: 'Дарг',
      apiKeys: 'Инструментш нохчuo Ключш',
      keybinds: 'Клавиатурна Хьажараш',
      keysTools: 'Инструментш',
      keysSettings: 'Настройкаш',
      mcp: 'MCP',
      archivedChats: 'Архивна Чатш',
      about: 'Хьажара',
      billing: 'Биллинг',
      notifications: 'Уведомлениш',
      plugins: 'Плагинш',
      groups: {
        chat: 'Чат а, жоьпаш а',
        connect: 'ТӀекхачар а, дӀалораш а',
        behavior: 'Лелар',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Гайтар',
        language: 'Мотт',
        pet: 'Накъост',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Коьрта модель',
        fallback: 'Резервни моделаш',
        auxiliary: 'ГӀоьнан моделаш',
        subagents: 'Суб-агенташ',
        moa: 'Агенташ хийцар'
      }
    },
    plugins: {
      title: 'Десктоп Плагинш',
      blurb:
        'UI расширений, загруженных в это приложение — встроенных в сборку или помещенных в папку desktop-plugins (включая те, что пишет OpenAmer). Отключение выгружает плагин на лету и сохраняется после перезагрузок.',
      count: n => `${n} дӀахӀоттийна`,
      openFolder: 'Плагинш папка хьолла',
      rescan: 'Даймолла хьажара',
      reveal: 'Файл менеджерна кхолла',
      enable: 'Хьолла',
      disable: 'Хьажарра',
      failed: 'Цуьнга хьилла',
      empty: 'Десктопан плагинаш хӀинца а ца хӀоттийна.',
      kinds: {
        bundled: 'пакетца цхьаьна',
        disk: 'диск тӀехь',
        runtime: 'рантайм'
      },
      manage: 'Агент плагинъ къобал'
    },
    notifications: {
      title: 'Хаамбарш',
      intro:
        'Шен десктопан хаамбарш, программан чохь йолу тосташна тӀера къаьсташ. Уьш гӀирсан меттигера ю — хӀора компьютер шен нисдараш Ӏалашдо.',
      enableAll: 'Хаамбарш дӀаяхьа',
      enableAllDesc: 'Коьрта переключатель. ХӀара дӀаяхьча, лахара массо хаамбар сацийна хир ду.',
      focusedHint: 'Кхочушхиларан хаамбарш OpenAmer фонера болчу хенахь бен ца ховшу.',
      kinds: {
        approval: {
          label: 'ТӀеэцар оьшу',
          description: 'Цхьа команда тӀеэца я дӀатоха хьоьга сатуьйсу.'
        },
        input: {
          label: 'Чудалар оьшу',
          description: 'OpenAmer хаттар дина, я пароль йа къайлаха хаам оьшу.'
        },
        turnDone: {
          label: 'Жоп кийча ду',
          description: 'Цхьа ход чекхбаьлла OpenAmer фонера болчу хенахь.'
        },
        turnError: {
          label: 'Ход ца хилла',
          description: 'Цхьа ход гӀалатца чекхбаьлла.'
        },
        backgroundDone: {
          label: 'Фонера болх чекхбаьлла.',
          description: 'Фонтера терминалан команда чекхйаьлла.'
        },
        credits: {
          label: 'Кредитан хаамбарш',
          description: 'Кредитан тӀекхачар сацийна я меттахӀоттийна.'
        }
      },
      test: 'Тестан хаам бахийта',
      testTitle: 'OpenAmer',
      testBody: 'Хаамаш болх беш бу.',
      testSent:
        'Тест бахийтина. ХӀумма а ца гушахь, хьайн операционнин системин хаамийн бакъонаш а, Focus/Do Not Disturb а хьажа.',
      testUnsupported: 'ХӀокху системехь меттигера хаамаш ловш яц.',
      completionSoundTitle: 'Чаккхенан аз',
      completionSoundDesc: 'Агентан болх чекхбаьлча ло. Хьалха хӀоттийна аз хаьржина, кхузахь хьажа.',
      completionSoundPreview: 'Хьалха хьажар'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Кеп',
      workspace: 'Болхен меттиг',
      safety: 'Кхерамзалла',
      memory: 'Иэс а, контекст а',
      voice: 'Аз',
      advanced: 'Лакхара'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop программах лаьцна',
      config: 'Параметраш лоху...',
      gateway: 'Gateway зӀе...',
      keys: 'API ключаш леха...',
      mcp: 'MCP-сервераш леха...',
      sessions: 'Архивйина сессеш леха...'
    },
    modeOptions: {
      light: {
        label: 'Сирла',
        description: 'Сирла десктопан тӀехулара дакъош'
      },
      dark: {
        label: 'Бода',
        description: 'КӀеда серлонан болхен меттиг'
      },
      system: {
        label: 'Система',
        description: 'ОС-ан тӀехьажамца'
      }
    },
    appearance: {
      title: 'ТӀехьажам',
      intro:
        'Уьш десктопан бен ца хуьлу гайтаран лаамаш. Режимо сирлалла хийцабо; темано акцентан палитра а, чатан тӀехулара стиль а хийцабо.',
      colorMode: 'Беса режим',
      colorModeDesc: 'Билггал хӀоттийна режим хаьржина е OpenAmer шен системан нисдаран тӀехьадахин аьтту бе.',
      toolViewTitle: 'ГӀирсийн кхайкхам гайтар',
      toolViewDesc: 'Продукто гӀирсийн бухара хаамаш къайладо; Техникин гайтабо йерриг чохьадалар/арадалар.',
      uiScaleTitle: 'Интерфейсан барам',
      uiScaleDesc: (percent: number) =>
        `Escala el texto y los controles de toda la aplicación. Cmd/Ctrl con +, - y 0 también funciona. Actual: ${percent}%.`,
      translucencyTitle: 'Кор чухула гар',
      translucencyDesc: 'Шен десктоп ган кор чухула. macOS а, Windows а бен.',
      backdropTitle: 'Чатан фон',
      backdropDesc: 'Къамелан тӀехьашкара кӀеда статуян сурт.',
      embedsTitle: 'Инлайн встраивание',
      embedsDesc:
        'Богаташ превью сайташкахьара (YouTube, X, …) загружа. Хьажар заполнитель показув, хьалла хьо дозволиш; Хьалла автоматически загружа; Выкл. простые ссылки дац.',
      embedsAsk: 'Хьажар',
      embedsAlways: 'Хьалла',
      embedsOff: 'Выкл.',
      embedsReset: (count: number) => `ЮхаӀатто ${count} пурба делла ${count === 1 ? 'service' : 'services'}`,
      product: 'Продукт',
      productDesc: 'Адам-хьоьзу инструменташ активность къамелла суммарашна.',
      technical: 'Техническ',
      technicalDesc: 'Хьоьшу инструменташ аргументы/результаты хӀокху детали.',
      themeTitle: 'Тема',
      themeDesc: 'Десктоп палитраш хьо. Выбран режим хьоьшу наху.',
      themeProfileNote: profile => `Guardado para el perfil ${profile}: cada perfil mantiene su propio tema.`,
      installTitle: 'VS Code-кахьара установить',
      installDesc:
        'Marketplace расширение ID (напр. dracula-theme.theme-dracula) вставь, цуьнан цвет тема десктоп палитра хьоьшу.',
      installPlaceholder: 'арахокху.тӀетохар',
      installButton: 'Установить',
      installing: 'Установка…',
      installError: 'Тема устанавлира хьалхара.',
      installed: name => `Instalado “${name}”.`,
      removeTheme: 'Тема удалить',
      importedBadge: 'Импортировано',
      pet: {
        title: 'Томча',
        intro:
          'Анимацин petdex маскот тӀеэца, иза аппкал тӀехула лелаш, OpenAmer деш долчунна жоп луш — гӀирсаш кхочуш деш хьаьрчилгаш йоьдуш, кхиамца даздеш, гӀалаташкахь дегӀадаьлла.',
        restartHint:
          'Петаршна сиха йухайолор оьшу — болх беш йолу апп хӀокху функцил хьалха йолайелла. OpenAmer дӀа а йазйина, йуха а йоьллина, тӀаккха кхуза йуха а вогӀу.',
        on: 'Йолуш',
        off: 'Йоцуш',
        scaleTitle: 'Барам',
        scaleDesc: 'Лелаш йолу маскотан барам хийца. Массо меттехь сиха лелайо.',
        roamTitle: 'Лела',
        roamDesc: 'Пета корахь ша лела аьтто бе, болх боцуш.',
        chooseTitle: 'Пет харжа',
        chooseDesc: 'Цхьаъ харжор иза (оьшуьйтахь) хӀоттайо, жигара а йо.',
        searchPlaceholder: 'Петарш лохьа…',
        unreachable: 'Petdex галерее кхаьчна ца хила. ЗӀе хьажа, хӀокху агӀо йуха а йоьлла.',
        noMatch: query => `No hay mascotas que coincidan con "${query}".`,
        installedTag: 'хӀоттийна',
        generatedTag: 'кхоьллина',
        countCapped: (cap, total) => `Mostrando ${cap} de ${total}: escribe para filtrar.`,
        count: n => `${n} цӀийнан хьайба${n === 1 ? '' : 's'}.`,
        uninstall: name => `Desinstalar ${name}`,
        delete: name => `Eliminar ${name}`,
        deleteTitle: name => `Eliminar ${name}?`,
        deleteBody: 'ХӀара пет массо а хьолехь дӀадаккхара — йуха хӀотто ца йиш.',
        deleteConfirm: 'ДӀадаккха',
        rename: name => `Renombrar ${name}`,
        renameTitle: 'Петан цӀе хийца',
        renamePlaceholder: 'Петан цӀе хӀотто',
        renameSave: 'Ӏалашде',
        exportPet: name => `${name} арадаккха`,
        adoptFailed: slug => `No se pudo adoptar ${slug}`,
        uninstallFailed: slug => `No se pudo desinstalar ${slug}`,
        renameFailed: slug => `No se pudo renombrar ${slug}`,
        exportFailed: slug => `No se pudo exportar ${slug}`,
        noneAvailable: 'ХӀинца тӀе йола петарш яц.',
        turnOnFailed: 'Пет д1аяхьа ца хилира.',
        turnOffFailed: 'Пет д1аяьккхина ца хилира.'
      },
      themeDescriptions: {
        cyberpunk: 'Ҡазара неон кӀаза — матрица терминал',
        ember: 'Илхан кӀазам кӀаза — кузница',
        midnight: 'Шуьха кӀазам-бӀазам, сӀеса хӀазам',
        mono: 'СӀегъа сагъа кӀазам — минимум',
        openamer: 'Стекло кӀазам, OpenAmer кӀазам',
        'openamer-2026': 'Нейтральные серые, почти чёрные кнопки, пилл-композер — стандарт 2026',
        slate: 'Холодный сланцевый синий — тема для сосредоточенной разработки',
        'openamer-2027': 'Канвас layered paper, obsidian dark, синьо сигнал — стандарт 2027'
      },
      themeSearchPlaceholder: 'Поищите свои темы или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Десктоп',
      version: value => `Верси ${value}`,
      versionUnavailable: 'Версин т1екхочуьйла йац',
      updates: 'Карладаккхарш',
      checkNow: 'Х1инца хьажа',
      checking: 'Хьажу…',
      seeWhatsNew: 'Керланиг хьажа',
      updateNow: 'Х1инца карладаккха',
      releaseNotes: 'Арахецаран хаамаш',
      onLatest: 'Хьо т1аьххьарчу версехь ву.',
      installing: 'Х1инца карладаккхар х1оттуш ду.',
      cantUpdate: 'Х1окху сборкас приложенин чохь ша карладаккха ца ло.',
      cantReach: 'Тхуна карладаккхаран сервер т1е кхача ца хилира.',
      tapCheck: 'Карладаккхарш лаха «Х1инца хьажа» т1е т1ета1а.',
      updateReady: count =>
        `Hay una nueva actualización disponible (incluye ${count} cambio${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Última comprobación ${age}`,
      justNowSuffix: '· х1инца',
      automaticUpdates: 'Автоматически карладаккхарш',
      automaticUpdatesDesc: 'OpenAmer фонера автоматически карладаккхарш таллу, царех цхьаъ кийча хилча хьуна хаийта.',
      branchCommit: (branch, commit) => `Rama ${branch} · Commit ${commit}`,
      never: 'цкъа а',
      justNow: 'х1инца',
      minAgo: count => `${count} минот хьалха`,
      hoursAgo: count => `${count} сахьт хьалха`,
      daysAgo: count => `${count} де хьалха`
    },
    config: {
      none: 'Дац',
      noneParen: '(дац)',
      builtinOnly: 'Чуйоьллина бен',
      notSet: 'ХӀоттийна дац',
      commaSeparated: 'Запятойца къастош маьӀнаш',
      loading: 'OpenAmer конфигураци чуйоьду...',
      emptyTitle: 'ХӀотто хӀума дац',
      emptyDesc: 'ХӀокху декъехь нисдалуш параметраш яц.',
      failedLoad: 'Параметраш чулоацар ца хилира',
      autosaveFailed: 'Автосейв ца хилира',
      imported: 'Конфиг чуяьккхина',
      invalidJson: 'JSON конфиг нийса яц',
      keepAwakeTitle: 'Компьютер Ӏуьйра латтае',
      keepAwakeDesc:
        'ХӀокху машина дукха ханна наб ма ца яла, буьйсанна болу болх тӀедоьдуш латтае. Экран къегалуш а мегар ду.'
    },
    credentials: {
      pasteKey: 'Ключ хьакхотта',
      pasteLabelKey: label => `Pegar clave ${label}`,
      optional: 'Лаамехь',
      enterValueFirst: 'Хьалха маьӀна язде.',
      couldNotSave: 'Креденшел Ӏалашъян ца хилира.',
      remove: 'ДӀаяккха',
      getKey: 'Ключ схьаэца',
      saving: 'Ӏалашъяр'
    },
    envActions: {
      actionsFor: label => `Acciones para ${label}`,
      credentialActions: 'Бакъонийн гӀуллакхаш',
      manageInKeys: 'API Keys чохь урхалла де',
      docs: 'Документаш',
      hideValue: 'МаьӀна къайладаккха',
      revealValue: 'МаьӀна гайта',
      replace: 'Хийца',
      set: 'ХӀотто',
      clear: 'ЦӀандан'
    },
    gateway: {
      loading: 'Гейтвейн низам чуйохуш...',
      unavailableTitle: 'Гейтвейн низам ца карадо',
      unavailableDesc: 'Десктопан IPC тӀай гейтвейн низам гайташ дац.',
      title: 'Гейтвейца зӀе',
      envOverride: 'env хийцар',
      intro:
        'OpenAmer Desktop шен меттигера гейтвей Ӏаддаьттачу хьолехь дӀайолало. ХӀокху программо кхечу машина тӀехь я тешаме прокси тӀехь хӀинца а болх беш йолу OpenAmer backend урхалла дан дезаш болх, дистанцера гейтвей леладе. Лахара профиль харжа, цуьнга шен дистанцера хост луш.',
      appliesTo: 'Хьажийна',
      allProfiles: 'Дерриге профилаш',
      defaultConnection: 'Шен хийцар доцу муьлхха профилан Ӏаддаьттачу хьолера зӀе.',
      profileConnection: profile =>
        `Conexión utilizada solo cuando “${profile}” es el perfil activo. Elige Usar puerta de enlace predeterminada para eliminar la anulación.`,
      envOverrideTitle: 'Кхачонан переменныйш хӀокху десктопан сессин урхалла деш ду.',
      envOverrideDesc:
        'ДӀаяздина низам лахарчуьра лело, OPENAMER_DESKTOP_REMOTE_URL а OPENAMER_DESKTOP_REMOTE_TOKEN а дӀадаха.',
      modeTitle: 'Ло хьажараш',
      localTitle: 'Хоамашх шлюз',
      localDesc: 'OpenAmer бэкенд localhost-ан частный запуска. Хьо стандарташ, офлайн даца.',
      inheritTitle: 'Стандарт шлюз бецхана',
      inheritDesc: 'Хьо профил хьажараш дахка хьажараш дац.',
      remoteTitle: 'Цхьамашх шлюз',
      remoteDesc: 'Хьо десктоп шелл цхьамашх OpenAmer бэкенд-ана хьажара.',
      remoteAuthHint: 'Хост шлюзаш OAuth цо юзернейм да пароль бецхина; селф-хост хьай сесси токен бецхина.',
      cloudTitle: 'OpenAmer Марха',
      cloudDesc: 'OpenAmer Cloud-ан цхьаенна хьоцна хьайла хьо акаунт-ан агентнаш — URL даккха хьалха.',
      cloudSignInTitle: 'OpenAmer Марха',
      cloudSignIn: 'OpenAmer Cloud-ан цхьаенна',
      cloudSignedIn: 'OpenAmer Cloud-ан цхьаен',
      cloudNeedsSignIn: 'OpenAmer Cloud-ан цхьаенна хьо акаунт-ан агентнаш даккха.',
      cloudSignedInDesc: 'Хьо цхьаен. Хьайла агент дохка; сесси автоматик обновляйца.',
      cloudAgentsTitle: 'Хьайла агентнаш',
      cloudOrgPickerTitle: 'Организаци хьайла',
      cloudOrgSelect: 'Хьайла',
      cloudOrgChange: 'Организаци дахка',
      cloudOrgRole: role => `Rol: ${role}`,
      cloudLoadingAgents: 'Хьайла агентнаш даккха…',
      cloudNoAgents: {
        before: 'ХӀокху аккаунтехь агенташ ца карийна. Цхьаъ кхолла',
        linkText: 'OpenAmer портал',
        after: ', тӀаккха карладаккха.'
      },
      cloudRefresh: 'Карладаккха',
      cloudConnect: 'ТӀехӀотта',
      cloudConnecting: 'ТӀехӀоттуш…',
      cloudDiscoverFailed: 'Хьан OpenAmer Cloud агенташ чудаха ца делира',
      cloudConnectFailed: 'Цу агентан тӀехӀотта ца делира',
      cloudSignInFailed: 'OpenAmer Cloud чугӀо ца делира',
      cloudSignedOutTitle: 'OpenAmer Cloud чуьра араваьлла',
      cloudSignedOutMessage: 'OpenAmer Cloud сесси цӀанйина.',
      cloudConnectedTitle: 'ТӀехӀоттина',
      cloudConnectedPill: 'ТӀехӀоттина',
      cloudConnectedTo: name => `Conectado a ${name}.`,
      cloudAgentProvisioning: 'Кечдеш…',
      cloudStatusLabel: status => `Хьал: ${status}`,
      remoteUrlTitle: 'Генара URL',
      remoteUrlDesc: 'Генара дашбордан бэкендан коьрта URL. Новкъан префиксаш лело мега, масала /openamer.',
      probing: 'ХӀокху гейтан авторизаци муха лелош ду хааш…',
      probeError: 'ХӀинца а хӀокху гейте кхача ца ло. URL хьажа — авторизацин метод гучуйолу, иза жоп делча.',
      signedIn: 'ЧугӀаьлла',
      signIn: 'ЧугӀо',
      signOut: 'Араваккха',
      signInWith: provider => `Iniciar sesión con ${provider}`,
      authTitle: 'Аутентификаци',
      authSignedInPassword: 'ХӀокху шлюзо лелайо цӀе а пароль а. Хьо чуваьлла; сесси ша карлайолу.',
      authSignedInOauth: 'ХӀокху шлюзо лелайо OAuth. Хьо чуваьлла; сесси ша карлайолу.',
      authNeedsPassword: 'ХӀокху шлюзо лелайо цӀе а пароль а. ХӀокху десктопан апп бакъо яла чувалан.',
      authNeedsOauth: provider =>
        `Esta puerta de enlace utiliza OAuth. Inicia sesión con ${provider} para autorizar esta aplicación de escritorio.`,
      tokenTitle: 'Сессин токен',
      tokenDesc:
        'REST а WebSocket а тӀекхачаре пайдалануш долу дашбордан сессин токен. Ӏалашйина токен латтаян, цӀена етта.',
      existingToken: value => `Token existente ${value}`,
      savedToken: 'Ӏалашйина',
      pasteSessionToken: 'Сессин токен чуязде',
      testRemote: 'Дистанце тест',
      saveForRestart: 'РогӀера дӀайолаярна Ӏалашъе',
      saveAndReconnect: 'Ӏалашъе а, юхатӀекхаа а',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Файлан менеджерехь desktop.log гайта — шлюз дӀайолаяла ца тарча пайде хуьлу.',
      openLogs: 'Логаш дӀаелла',
      incompleteTitle: 'Дистанце шлюз кхочушза',
      incompleteSignIn: 'Дистанце тӀе валале хьалха дистанце URL чуязде а, чувалан а.',
      incompleteToken: 'Дистанце тӀе валале хьалха дистанце URL а, сессин токен а чуязде.',
      incompleteSignInTest: 'Тест ялале хьалха дистанце URL чуязде а, чувалан а.',
      incompleteTokenTest: 'Тест ялале хьалха дистанце URL а, сессин токен а чуязде.',
      enterUrlFirst: 'Удаленный URL хьажара аьтта.',
      restartingTitle: 'Gateway лойн дара запуска',
      savedTitle: 'Gateway настройкаш сахьахь',
      restartingMessage: 'OpenAmer Desktop сахьахь настройкашца лойн переподключа — shell хьажа оцу.',
      savedMessage: 'Дара перезапускара сахьахь.',
      connectedTo: (baseUrl, version) => `Conectado a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Remote gateway лойн хьажа',
      signedOutTitle: 'Системара цхьахь',
      signedOutMessage: 'Remote gateway сесси яьтта.',
      failedLoad: 'Gateway настройкаш загрузина аьлла',
      signInFailed: 'Вход аьлла',
      signOutFailed: 'Выход аьлла',
      testFailed: 'Remote gateway тест аьлла',
      applyFailed: 'Gateway настройкаш применина аьлла',
      saveFailed: 'Gateway настройкаш сахьахь аьлла',
      sshTitle: 'SSH-ца лойн',
      sshDesc:
        'OpenAmer remote-ра SSH-ца запуска да туннелира а апп-ра — яза дайца хьажа яздар. Требую key-based SSH доступ host-ра.',
      sshTrustHint: 'Хьажара представлени host key доверя да закреплена; дара изменаш fail closed.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, цуна Host alias ~/.ssh/config-ра.',
      sshHostPick: 'Host яьлча…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Хост-алиас ~/.ssh/config-дан, а я Custom хьажара тӀаьхка.',
      sshHostCustom: 'Custom (ламаш хьажара)…',
      sshUserTitle: 'ХӀокху',
      sshUserDesc: 'ХӀалха = ~/.ssh/config цхьахьа хӀокху.',
      sshUserPlaceholder: '~/.ssh/config-дан',
      sshPortTitle: 'Порт',
      sshPortDesc: 'ХӀалха = 22 цхьахьа ~/.ssh/config порт.',
      sshKeyTitle: 'Идентификатор файл',
      sshKeyDesc: 'Приватный ключ путь. ХӀалха = ssh-agent цхьахьа ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer путь (опционально)',
      sshOpenAmerPathDesc: 'Даьлча openamer бинарный файл путь. ХӀалха = auto-detect.',
      sshOpenAmerPathPlaceholder: 'Авто-определение',
      sshTestConnection: 'SSH тест',
      sshConnect: 'Ло',
      sshButtonsHint: 'Сахьа хӀокху нахара запуск. Ло хӀокху цуьнга.',
      sshReachable: (host, platform) => `Accesible: ${host} (${platform}) — OpenAmer encontrado`,
      sshIncompleteHost: 'SSH хост хьажара ло де.',
      sshErrUnreachable: 'SSH-дан хост доацу хӀалха. Хост, порт цхьахьа хӀокху нетт проверка хьо.',
      sshErrAuth:
        'SSH аутентификация хӀалха. ХӀокху ключ ssh-agent-га (ssh-add) загрузка хьо цхьахьа IdentityFile ~/.ssh/config-га тӀаьхка — OpenAmer ssh интерактивнацарарац запускара.',
      sshErrHostKey:
        'Хост ключ ИЗМЕНЕН хӀокху хӀан ло де. ХӀокху ожидаема хӀаьлча, хӀокху ssh-keygen -R <host> запускара цхьахьа ло хьо.',
      sshErrNotInstalled:
        'OpenAmer.remote хостташ йоlla. Цуьнан тӀаьхка (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) хӀокху OpenAmer путь.',
      sshErrPlatform: 'Платформа тӀаьхка. OpenAmer Desktop SSH Linux, macOS, Windows remote хошташ декъаш.',
      sshErrTimeout: 'SSH тӀаьхка вацалла. Хост хьалха йоlla цхьаьлла.',
      sshErrUpdateRequired: 'OpenAmer remote хостташ яьтташ Desktop SSH тӀаьхка хӀокху.',
      sshErrUnknown: 'SSH тӀаьхка дац.'
    },
    keys: {
      loading: 'API клавш да креденциалш загрузка...',
      failedLoad: 'API клавш загрузка дац.',
      empty: 'Категори хӀокху тӀаьхка йоlla.'
    },
    mcp: {
      loading: 'MCP серверш загрузка...',
      failedLoad: 'MCP конфиг загрузка дац.',
      nameRequiredTitle: 'Ном тӀаьхка.',
      nameRequiredMessage: 'MCP сервер конфиг клав тӀа.',
      objectRequired: 'Сервер конфиг JSON объект булла.',
      invalidJson: 'MCP JSON тӀаьхка.',
      saveFailed: 'Сахла дац.',
      removeFailed: 'Бархла дац.',
      gatewayUnavailableTitle: 'Шлюз хьалха йоlla.',
      gatewayUnavailableMessage: 'Шлюз тӀаьхка MCP перезагрузка хӀокху.',
      reloadedTitle: 'MCP инструментш яьтта.',
      reloadedMessage: 'Ца.tool схемш янган тӀаьхка.',
      reloadFailed: 'MCP перезагрузка провалилась',
      savedTitle: 'MCP сервер сахьта',
      savedMessage: name => `${name} MCP юха дӀайолийча чӀагӀло.`,
      newServer: 'ЦӀана сервер',
      reload: 'MCP перезагрузить',
      reloading: 'Перезагрузка...',
      emptyTitle: 'MCP серверш кайта',
      emptyDesc: 'Stdio хӀоккха HTTP сервер дайта MCP инструментш бекъайта.',
      disabled: 'Бекъайта',
      editServer: 'Сервер я-хьажа',
      name: 'ЦӀе',
      serverJson: 'Сервер JSON',
      remove: 'Дахъара',
      saveServer: 'Сервер сахьта',
      test: 'Соединение йоlla',
      testing: 'Йоllaра...',
      testOk: count => `ЗӀе йина — ${count} гӀирс${count === 1 ? '' : 's'} лело йиш ю`,
      testFailed: 'Соединение провалилась',
      enableServer: name => `Habilitar ${name}`,
      disableServer: name => `Deshabilitar ${name}`,
      serverEnabled: name => `${name} дӀалаьцна — керлачу сессешна лерина.`,
      serverDisabled: name => `${name} дӀадаьккхина — керлачу сессешна лерина.`,
      toggleFailed: name => `Error al alternar ${name}`,
      tabServers: 'Серверш',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталог загружа...',
      catalogLoadFailed: 'MCP каталог загрузина ловзара',
      catalogEmpty: 'Каталоган детерш вӀацара.',
      catalogInstalled: 'Буьйна',
      catalogEnabled: 'Активно',
      catalogNeedsInstall: 'Серта хьажа',
      catalogInstall: 'Буьйна',
      catalogInstalling: 'Буьйна хьо...',
      catalogInstallStarted: name => `Instalando ${name}... se aplicará a las nuevas sesiones al finalizar.`,
      catalogInstallFailed: name => `Error al instalar ${name}`,
      catalogEnvPrompt: name => `${name}-на чуваларан хаамаш оьшу`,
      catalogEnvRequired: 'Цхьана детерш нисца буьйна пеш.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} латийна`,
      statusConnecting: 'Лаьцна хьо…',
      statusNeedsAuth: 'Авторизация хьажа',
      statusError: 'ХӀалха',
      statusOff: 'Цуьнга',
      allServers: 'Хьай серверш',
      authenticatedTitle: 'Авторизован',
      authenticatedMessage: (server, count) => `${server}: ${count} гӀирсаш`,
      waitingForBrowser: 'Браузер хьоцу хьажа…',
      authenticate: 'Авторизовацца',
      unsavedConnect: 'ХӀалха — mcp.json хӀокху лаьцна пеш.',
      enableTool: tool => `Habilitar ${tool}`,
      disableTool: tool => `Deshabilitar ${tool}`,
      noOutput: 'ХӀалха хӀокху вӀацара.'
    },
    model: {
      loading: 'Модела конфигураци загружа хьо...',
      appliesDesc: 'Ново сессиям применица. Композераш модель бирар хӀокху актив чат сменна.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Применение...',
      defaultsLabel: 'По умолчанию',
      reasoning: 'Обоснование',
      reasoningOff: 'Выкл',
      defaultsFailed: 'Не удалось сохранить настройки модели по умолчанию',
      auxiliaryTitle: 'Вспомогательные модели',
      resetAllToMain: 'Сбросить все на основную',
      auxiliaryDesc:
        'Вспомогательные задачи выполняются на основной модели по умолчанию. Назначьте выделенную модель для любой задачи, чтобы переопределить.',
      setToMain: 'Установить как основную',
      change: 'Изменить',
      autoUseMain: 'авто · использовать основную модель',
      providerDefault: '(по умолчанию провайдера)',
      fallbackAdd: 'Добавить резервную',
      fallbackEmpty: 'Нет резервных моделей — используется модель по умолчанию, если она не терпит неудачу.',
      notInCatalog: 'нет в списке моделей этого провайдера — вызовы могут переключиться на резервную.',
      tasks: {
        vision: {
          label: 'Зрение',
          hint: 'Анализ изображений'
        },
        web_extract: {
          label: 'Веб-извлечение',
          hint: 'Суммаризация страницы'
        },
        compression: {
          label: 'Компресси',
          hint: 'Контекстна компресси'
        },
        skills_hub: {
          label: 'Навыкаш хаб',
          hint: 'Навык хӀараш'
        },
        approval: {
          label: 'ДаӀат',
          hint: 'Умна авто-даӀат'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP инструмент маршр'
        },
        title_generation: {
          label: 'Сарлавх генераци',
          hint: 'Сессина сарлавхаш'
        },
        curator: {
          label: 'Куратор',
          hint: 'Навык-баӀдар деӀнаш'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — это действующая модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска списывается на его провайдера.',
      staleAux: (count, names, provider) =>
        `${count} гӀоьнна тӀедиллар${count === 1 ? '' : 's'} (${names}) кхин а ${provider} тӀехь болх бо, хьан коьрта модель тӀехь яц.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить эталонную модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Аккаунт лакка',
      haveApiKey: 'API ключ хӀокху йоlla?',
      intro:
        'Подписках лаьцна хьажара — API ключ копийраш цахьабу. OpenAmer браузерна хьажараш даккха хьо, цуьнга аппках.',
      connected: 'Лакка хьажара',
      collapse: 'Сокурра',
      connectAnother: 'Даймоккх провайдер лакка',
      otherProviders: 'Даймоккх провайдераш',
      disconnect: 'Лакка хӀаллара',
      disconnectInTerminal: 'Хьалхара (терминалда дахил команда ишта)',
      removeConfirm: provider => `¿Eliminar ${provider}?`,
      removeExternalGeneric: provider => `${provider} цуьнан CLI гӀоьнца урхалла до — цигахь дӀадаккха.`,
      removeKeyManaged: provider => `${provider} API догӀанца нисдина ду. Иза API догӀанийн юкъара дӀадаккха.`,
      removeTerminalConfirm: (provider, command) =>
        `¿Desconectar ${provider}? Esto ejecuta "${command}" en la terminal para borrar la credencial.`,
      removeTerminalRunning: provider => `Ejecutando desconexión de ${provider} en la terminal…`,
      removedTitle: 'Аккаунт хьалхара',
      removedMessage: provider => `${provider} дӀадаьккхина.`,
      failedRemove: provider => `No se pudo eliminar ${provider}`,
      noProviderKeys: 'Провайдер API ключш йоцу',
      searchKeys: 'Провайдерш хьажара…',
      noKeysMatch: 'Провайдерш хьажарашца лела йоцу.',
      localEndpoint: {
        title: 'Локал / хьоьга endpoint',
        description: 'OpenAmer-а хьо OpenAI-компатибел endpoint-га даккха (Zyphra, vLLM, llama.cpp, Ollama, цхьа).'
      },
      loading: 'Провайдерш загружа хилара...'
    },
    sessions: {
      loading: 'Архив сессиш загружа хилара…',
      archivedTitle: 'Архив сесси',
      archivedIntro:
        'Los chats archivados se ocultan de la barra lateral pero conservan todos sus mensajes. Haz Ctrl/⌘-clic en un chat de la barra lateral para archivarlo.',
      emptyArchivedTitle: 'Архив йоцу',
      emptyArchivedDesc: 'Чат архив хийлара хьо куьйцу.',
      unarchive: 'Архиваца хьалхара',
      deletePermanently: 'Дора хьалхара',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'БергӀона',
      deleteConfirm: title => `¿Eliminar permanentemente "${title}"? Esta acción no se puede deshacer.`,
      autoArchiveTitle: 'Авто-архив старый чатш',
      autoArchiveDesc:
        'Автоматикача архив чатш хьо цуьнга дац лела. Закреп хийла чатш архиваца йоцу, хьайла дац хьалхара йоцу — архив чатш гӀоьга хьажара.',
      autoArchiveDaysLabel: 'Архив хьалхара',
      autoArchiveDaysUnit: 'деш неактивност',
      autoArchiveFailed: 'Авто-архив яздар хьажоьлла хилла',
      defaultDirTitle: 'Стандартна проекат директори',
      defaultDirDesc:
        'ЦӀера сессиеш хьо папка декъаш, хьайла дийца буьйна хьажа хьо. Цуьнга хилла хьо хӀокху директори декъаш.',
      defaultDirUpdated:
        'Directorio de proyecto predeterminado actualizado: inicia un nuevo chat (Ctrl/⌘+N) para que surta efecto',
      defaultsTo: label => `Predeterminado a ${label}.`,
      change: 'Яздар',
      choose: 'Дийца',
      clear: 'Цехьа хилла',
      notSet: 'Хилла',
      failedLoad: 'Архив сессиеш загрузи хьажоьлла хилла',
      unarchiveFailed: 'Разархивирование хьажоьлла хилла',
      deleteFailed: 'Дала хьажоьлла хилла',
      updateDirFailed: 'Стандартна директори яздар хьажоьлла хилла',
      clearDirFailed: 'Стандартна директори цехьа хилла хьажоьлла хилла'
    },
    toolsets: {
      loadingConfig: 'Конфигурация загрузи',
      savedTitle: 'Кредициал хьажа',
      savedMessage: key => `${key} карладаьккхина.`,
      removedTitle: 'Кредициал дац',
      removedMessage: key => `${key} дӀадаьккхина.`,
      failedSave: key => `Error al guardar ${key}`,
      failedRemove: key => `Error al eliminar ${key}`,
      failedReveal: key => `Error al mostrar ${key}`,
      removeConfirm: key => `¿Eliminar ${key} de .env?`,
      set: 'Хилла',
      notSet: 'Хилла',
      selectedTitle: 'Провайдер дийца',
      selectedMessage: provider => `${provider} хӀинца чӀагӀдина ду.`,
      failedSelect: provider => `Error al seleccionar ${provider}`,
      failedLoad: 'Инструмент конфигурация загрузи хьажоьлла хилла',
      noProviderOptions: 'Цхьа инструменташ провайдернаш опциинаш йоцу — хьалха хьо а хьо цхьа хьайла тӀаьхчараш хьо.',
      noProviders: 'Цхьа инструменташ хьайла провайдернаш йоцу х1унда.',
      ready: 'Белла',
      needsSignIn: 'Хьоамаш лакха хьажа',
      needsSetup: 'Настройка хьажа',
      openamerIncluded: 'OpenAmer подписка хьайла х1ира — OpenAmer Portal хьайла хьоамаш лакха хьо а хьо активировать.',
      openamerAuthNeededTitle: 'OpenAmer Portal хьайла хьоамаш лакха',
      openamerAuthNeededMessage: provider =>
        `${provider} Ӏалашдина ду, амма OpenAmer портале чоьхьадаллалц чӀагӀдалац.`,
      openamerAuthSignIn: 'Хьоамаш лакха',
      openamerAuthDoneTitle: 'OpenAmer Portal хьоамаш лакха',
      openamerAuthDoneMessage: 'Хьан подписка бэкенднаш х1унда активнаш вурдуш.',
      openamerAuthFailed: 'OpenAmer Portal хьоамаш лакха дуьхка буьйцу',
      noApiKeyRequired: 'API ключ хьажа йоцу.',
      postSetupHint: step =>
        `Este backend requiere una instalación única (${step}). Se ejecuta en esta máquina; puede tardar unos minutos.`,
      postSetupInstalledHint: 'Инсталляция хьоамаш дуьхка. Настройка х1азза хьоамаш г1о х1унда ярамаш буьйцу.',
      postSetupRun: 'Настройка х1азза хьоамаш',
      postSetupRerun: 'Настройка х1азза хьоамаш цхьана',
      postSetupInstalled: 'Инсталляция дуьхка',
      postSetupRunning: 'Инсталляция хьоамаш…',
      postSetupStarting: 'Старт хьоамаш…',
      postSetupCompleteTitle: 'Настройка дуьхка',
      postSetupCompleteMessage: step => `${step} хӀоттийна.`,
      postSetupErrorTitle: 'Настройка дуьхка хьошибкаш хьайла',
      postSetupErrorMessage: step => `Consulta el registro de ${step}.`,
      postSetupFailed: step => `${step} хӀотторан болх дӀаболийта ца хиира`,
      webSearchActive: backend => `Лаха: ${backend}`,
      webExtractActive: backend => `Схьадаккха: ${backend}`,
      webCapabilityUnset: 'ца хьалха',
      webUseForSearch: 'Хиллара лела',
      webUseForExtract: 'ГӀоннара лела',
      webUsedForSearch: 'Хилла бэкэнд',
      webUsedForExtract: 'ГӀонна бэкэнд',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} хӀинца веб ${capability} леладо.`,
      failedSelectCapability: provider => `${provider} хӀотто ца хиира`,
      loadingModels: 'Моделлаш каталог загружа...',
      modelSectionTitle: 'Модел',
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelInUse: 'Лела во',
      modelDefault: 'Стандарт',
      modelInactiveHint: 'Хьо бэкэнд хьоцна цехьа, цуьнга модел дац.',
      modelSelectedTitle: 'Модел цехьа во',
      modelSelectedMessage: model => `${model} керла сессешка лелош хир ду.`,
      failedSelectModel: model => `${model} харжа ца делира`,
      terminalBackend: {
        sectionTitle: 'Довза бэкэнд',
        loading: 'Довза бэкэндаш проверка...',
        failedLoad: 'Терминал бэкэндаш загружа ловзу оцу',
        ready: 'Белла',
        needsSetup: 'Настройка лаьцна',
        unavailable: 'Доступ оцу',
        inUse: 'Лела во',
        selectedTitle: 'Бэкэнд цехьа во',
        selectedMessage: backend =>
          `Терминалан омранаш хӀинца ${backend} гӀоьнца кхочушдо. Керла сессешка лелош хир ду.`,
        failedSelect: backend => `${backend} харжа ца делира`,
        needsSetupHint: 'Хьоцна хьо бэкэнд цехьа лела — команндаш настройка дуьхка оцу.'
      }
    },
    customEndpoints: {
      title: 'Шен эндпоинташ',
      delete: 'Эндпоинт дӀаяккха',
      emptyTitle: 'Шен эндпоинташ яц',
      emptyDesc: 'Лахахь OpenAI-ца цхьаьнагӀуьшту эндпоинт дӀатоха.',
      providerId: 'Провайдеран ID',
      endpointUrl: 'Эндпоинтан URL',
      defaultModel: 'Стандартан модель',
      apiKey: 'API дӀало',
      useForNewChats: 'Керла чаташна леладе',
      discover: 'Моделлаш тап',
      newEndpoint: 'Эндпойнт'
    },
    computerUse: {
      checking: 'Computer Use статус хьэкъе…',
      installHint: 'Энде машинэ хьэкъешъун cua-driver бэкенд Ӏухьэт.',
      screenRecording: 'Экран щотолъ',
      driverHealth: 'Драйвер сагъэ',
      ready: 'Computer Use тайхьэ. Агентэм программэ ӀечӀэну къесилле еплъе, тӀегъэм Ӏухьэш.'
    },
    uninstall: {
      dangerZone: 'Хьэкъешъу зона',
      confirm: 'ГӀэтӀэныгъэ хьэкъе',
      action: 'OpenAmer гӀэтӀэ',
      guiTitle: 'Chat GUI гъэккӀэ гӀэтӀэ',
      guiDesc: 'Энде десктоп программэ гӀэтӀэ. OpenAmer агент, конфигураци, чат — билъо хӀара.',
      guiConsequence: 'десктоп Chat GUI (программэм, даними кӀар)',
      liteTitle: 'GUI + агент гӀэтӀэ, даним хӀара',
      liteDesc: 'Программэм, OpenAmer агент гӀэтӀэ, ен конфигураци, чат, секрет кӀаза хьэсгъэ хӀара.',
      liteConsequence: 'Chat GUI, OpenAmer агент (конфигураци, чат, секрет хӀара)',
      fullTitle: 'Бар-бӀа гӀэтӀэ',
      fullDesc: 'Программэ, агент, билъо пользователь дани — конфигураци, чат, хьэтӀэмэлэжъэ жоб, секрет, лог.',
      fullConsequence: 'БАР-БӀА — Chat GUI, OpenAmer агент, билъо конфигураци, чат, секрет, лог'
    },
    billingUi: {
      threshold: 'Чек',
      thresholdAria: 'Авто-толукъ чек',
      reloadTo: 'Толукъ',
      reloadToAria: 'Авто-толукъ еплъе микъэ',
      turnOffQuestion: 'Авто-толукъ дӀатӀэ?',
      turnOff: 'ДӀатӀэ',
      disable: 'Ӏаза',
      openVerification: 'Верификацин страницан кӀа',
      dismiss: 'Хач',
      waiting: 'Верификацин хатӀр кӀехьы…',
      verifyToContinue: 'Далъи кӀехьы верификаци',
      openPortal: 'Портал кӀа',
      currentPlan: 'Ӏаьына кӀар',
      scheduled: 'Ӏаьына кӀехьы',
      downgrade: 'ТӀаза хьажьа',
      backToBilling: 'ТӀуьмалла',
      plans: 'План',
      noPlans: 'Ӏе хьӀаза плану вӀаза вӀехьы йукъ.',
      tryAgain: 'Йеса кӀехь'
    },
    memoryProvider: {
      loadFailed: error => `Память провайдеран параметраш чуяха ца хилира: ${error}`,
      retry: 'Йеса кӀехь',
      loading: 'Мемори провайдера настройкаш кӀажьа...',
      settingsTitle: label => `${label} нисдарш`,
      pillSet: label => `${label} хӀоттийна`,
      pillUnset: label => `${label} хӀоттийна яц`,
      fullConfig: 'Пурна настройка…'
    }
  },
  skills: {
    tabSkills: 'Декъашхо',
    tabToolsets: 'Цхьамаш',
    tabMcp: 'MCP',
    tabHub: 'Хаб хьажара',
    all: 'Цхьа',
    searchSkills: 'Декъашхо хьажара...',
    searchToolsets: 'Цхьамаш хьажара...',
    refresh: 'Декъашхо яздар',
    refreshing: 'Декъашхо яздар...',
    loading: 'Возможностийла хьаста...',
    noSkillsTitle: 'Декъашхо цуьна хьажара',
    noSkillsDesc: 'Хьажара дац хьалха хьоца кхин, цхьа категори хьоца.',
    noToolsetsTitle: 'Цхьамаш цуьна хьажара',
    noToolsetsDesc: 'Хьажара дац хьалха хьоца кхин.',
    noDescription: 'Описание цуьна.',
    configured: 'Настроена',
    needsKeys: 'Ключаш кхин',
    visionModelHint:
      'Визион хьо дохка модель конфигурацие цуьна — суратуш хьоцу модель там дац, цхьа провайдер хьоца кхин.',
    visionModelLink: 'Визион модель Настройки → Модели хьажара',
    toolsetsEnabled: (enabled, total) => `ГӀирсийн ${enabled}/${total} тоба латийна`,
    configureToolset: label => `${label} нисде`,
    toggleToolset: label => `${label} гӀирсийн тоба латаде/дӀадайа`,
    skillsLoadFailed: 'Декъашхо хьаста цуьна хьолла',
    toolsetsRefreshFailed: 'Инструментаний наборш яхӀахьаран',
    skillEnabled: 'Навык хӀалха',
    skillDisabled: 'Навык хӀалхара',
    toolsetEnabled: 'Инструментаний набор хӀалха',
    toolsetDisabled: 'Инструментаний набор хӀалхара',
    appliesToNewSessions: name => `${name} керла сессешка лелош хир ду.`,
    failedToUpdate: name => `${name} карладаккха ца делира`,
    sortMostUsed: 'Хамма хӀуна',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Хамма хӀуна',
    sortLeastUsedAsc: '↑ Кхин хӀуна',
    enableAll: 'ХӀалха хьайла',
    disableAll: 'ХӀалхара хьайла',
    disableUnused: 'ХӀалхара хӀунараш',
    bulkUpdated: count => `Керла сессешна ${count} ${count === 1 ? 'item' : 'items'} карладаьккхина.`,
    bulkNoChange: 'Цуьнга хӀокху бу',
    usageCount: count => `${count}× лелийна`,
    provenance: {
      agent: 'Долучу',
      bundled: 'Довхка',
      hub: 'Центр'
    },
    emptyNoneFound: noun => `${noun} цакарийна`,
    emptyNothingMatches: query => `«${query}» нийса догӀург цакарийна.`,
    emptyNoneAvailable: noun => `ХӀинца ${noun} тӀекхочуш дац.`,
    changesApplyNewSessions: 'ХӀокхуш нохчийн сессийнашках кхоллара.',
    skillUpdated: 'Навык яхӀахьа',
    edit: 'ЯхӀахьа',
    archive: 'Архив',
    skillArchivedTitle: 'Навык архив аьтто',
    skillArchivedMessage: 'openamer curator restore хьажана дакка аьлла хьо',
    hub: {
      searchPlaceholder: 'Навыкхь хаб деца кхулла',
      search: 'Кхулла',
      searching: 'Кхуллара...',
      connectingHubs: 'Навыкхь хабаш кайта агӀонара...',
      connectedHubs: 'Кайта агӀонна хабаш:',
      featured: 'Барзала навыкхар',
      landingHint:
        'Хаб деца кхулла, оффицальн индекс, GitHub, да халкхинан источникаш кайта аьтта навыкхар дайта кхулла.',
      noResults: 'Хаб дехка лела навыкхар дӀаьрстуш вурдуш.',
      resultCount: (count, ms) => `${count} жамӀ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Хан чекхъяьлла: ${sources}`,
      installed: 'Кайта аьтто',
      install: 'Кайта агӀона',
      installing: 'Кайта агӀонара...',
      uninstall: 'Буьтта агӀона',
      uninstalling: 'Буьтта агӀонара...',
      updateAll: 'Кайта аьтташ яьлла агӀона',
      updating: 'Яьлла агӀонара...',
      preview: 'Нац кхулла',
      scan: 'Сканера',
      scanning: 'Сканерара...',
      close: 'ЯгӀа',
      files: 'Файлаш',
      noReadme: 'ХӀана скилл SKILL.md превью йоцу.',
      trust: {
        builtin: 'дохкхара',
        trusted: 'сахьара',
        community: 'цахьаро'
      },
      verdictSafe: 'Хьайла',
      verdictCaution: 'Царайла',
      verdictDangerous: 'Хазара',
      policyAllow: 'Инсталляция долу',
      policyAsk: 'ХӀалха инсталляцахӀарах',
      policyBlock: 'Инсталляция политика хьажа йиса',
      findings: count => `${count} карор${count === 1 ? '' : 's'}`,
      noFindings: 'Безопасность цуьнгараш йоцу.',
      installStarted: name => `${name} дӀахӀоттош...`,
      uninstallStarted: name => `${name} дӀадоккхуш...`,
      updateStarted: 'Инсталл доьшу скиллаш яххара...',
      actionFailed: 'Скилл дейнан хьажа йиса',
      actionLog: 'Дейнан журнал',
      loadFailed: 'Скилл хаб загрузица хьажа йиса',
      previewFailed: 'Скилл превью загрузица хьажа йиса',
      scanFailed: 'Безопасность сканирование хьажа йиса',
      searchFailed: 'Хаб поиск хьажа йиса'
    },
    tabPlugins: 'Плагины',
    searchPlugins: 'Плагинъ къобал...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагинъ къобал хьо',
    pluginsEmptyDesc: 'Установите один из Git репозитория выше — агент плагинъ къобал хьо до къобал къобал',
    pluginsNoMatch: 'Плагинъ къобал хьо до къобал къобал',
    pluginsLoadFailed: 'Плагинъ къобал хьо до къобал къобал',
    pluginsInstall: 'ХӀотто',
    pluginsInstallOk: name => `Плагин "${name}" установлел`,
    pluginsInstallFailed: 'Установлел хьо',
    pluginsInstallPlaceholder: 'керттерхо/репозитори я https://github.com/owner/repo',
    pluginsRescan: 'Пересканировать',
    pluginsRescanFailed: 'Пересканирование хьо',
    pluginsStatusDisabled: 'Отключен',
    pluginsStatusEnabled: 'Включен',
    pluginsSearchFailed: 'GitHub поиск хьо',
    pluginsDiscoverAction: query => `Поиск GitHub для "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin тег йина репозиториш "${query}" тӀе`,
    pluginsDiscoverEmpty: query =>
      `Ничего на GitHub для "${query}" — поиск только находит репозитории с темой openamer-plugin, а неавторизованный поиск GitHub ограничен. Установите точный owner/repo выше вместо этого.`,
    pluginsStatusInactive: 'Неактивен',
    pluginsToggleFailed: 'Не удалось изменить состояние плагина'
  },
  starmap: {
    title: 'ХӀалханаш График',
    subtitle: (nodes, clusters) => `${nodes} хаарш ${clusters} категорехь`,
    close: 'ХӀалханаш График Дайта',
    refresh: 'Янгаш',
    memory: 'ХӀалханаш',
    filterAll: 'Хьай',
    filterUsed: 'Бухург',
    filterLearned: 'Долучу',
    viewGraph: 'График',
    loadFailed: 'ХӀалханаш График Йоlla Бекъайна',
    loading: 'Йоllaра…',
    emptyTitle: 'ХӀунца Долучуш Вайна',
    emptyDesc: 'OpenAmer хьо куьнгаш хӀалханаш цхьаболира хьанна хьайла, цуьнга хӀокху яццера.',
    share: 'Карта Хьалха',
    shareHint: 'Код Коппира хьалха карта, цо я пастара йоllaра. Цуьнга лампаш дохка, хӀалханаш я куьнгаш текст бета.',
    shareTitle: 'Карта Импорт / Экспорт',
    sharePlaceholder: 'Карта Код Пастара…',
    copy: 'Карта Код Коппира',
    copied: 'Коппира!',
    importMap: 'Карта Импорт',
    importBtn: 'Йоllaра',
    importEmpty: 'Карта код накирза хьалха.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} йолу карта чуйиллина.`,
    importedBadge: 'импортировал карта',
    resetToMine: 'Мин карта хьоьга'
  },
  agents: {
    close: 'Агентш каа',
    title: 'Нахча дотта',
    subtitle: 'ХӀокху саб-агентш активност тераш хӀара.',
    emptyTitle: 'Цуьнга саб-агентш',
    emptyDesc: 'Тераш хӀара делов деlege кхин, дота агентш нахча прогресс йоьлла хӀара.',
    running: 'Ду',
    failed: 'Буьйна',
    done: 'Хьалха',
    streaming: 'Стриминг',
    files: 'Файлш',
    moreFiles: count => `+${count} кхин файлаш`,
    delegation: index => `ТӀедиллар ${index}`,
    workers: count => `${count} болхло`,
    workersActive: count => `${count} болх беш`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} болх беш`,
    failedCount: count => `${count} кхочуш ца хилла`,
    toolsCount: count => `${count} гӀирс`,
    filesCount: count => `${count} файл`,
    updatedAgo: age => `карладаьккхина ${age}`,
    ageNow: 'ХӀара',
    ageSeconds: seconds => `${seconds} секунд хьалха`,
    ageMinutes: minutes => `${minutes} минот хьалха`,
    ageHours: hours => `${hours} сахьт хьалха`,
    ageDays: days => `${days} де хьалха`,
    durationSeconds: seconds => `${seconds} сек`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} сек`,
    tokens: value => `${value} токен`
  },
  commandCenter: {
    close: 'Команд центри каа',
    paletteTitle: 'Команд палитра',
    back: 'Хьоьга',
    searchPlaceholder: 'Сессиш, бекх, делов цуьнга',
    goTo: 'Йоьлла',
    goToSession: 'Сесси йоьлла',
    branches: 'Веллаш',
    commands: 'Командар',
    startInBranch: branch => `Керла къамел ${branch} чохь`,
    commandCenter: 'Командан Центр',
    appearance: 'Хьажара',
    settings: 'Настройкаш',
    changeTheme: 'Тема даьхка',
    changeColorMode: 'Цветан режим даьхка…',
    pets: {
      title: 'Товарчаш',
      placeholder: 'Товарчаш цуьнга…',
      loading: 'Петдекс галерея загружа лаьцна…',
      error: 'Петдекс галере а хьалха дац.',
      staleBackend: 'OpenAmer перезапуск хьо товарчаш а хьалха — бэкенд цуьнга хьайла функционал де.',
      empty: 'Сохта товарчаш йоъ.',
      turnOff: 'Офф хьо',
      turnOn: 'Он хьо',
      installed: 'Установка лаьцна',
      generatedTag: 'Генерирован лаьцна',
      adoptFailed: 'Цуьнга товарч адаптация дац.',
      toggleFailed: 'Товарч переключа дац.',
      noneAvailable: 'Товарчаш йоъ — дохкара хьайла инсталляция хьо.'
    },
    generatePet: {
      title: 'ГӀала хьалха даккха',
      placeholder: 'Хьалха чӀаьргаш, генерира хьо…',
      promptHint: 'ЧӀаьргаш даккха, хьоцна Enter дац, дөттӀич чоь гараш прототип хьалха.',
      readyHint: 'Enter дац, хьона чӀаьргашца дөттӀич чоь гараш прототип хьалха.',
      generate: 'Генерира',
      generating: 'Генерираш…',
      retry: 'ЦӀе дайта',
      hatch: 'Кхана',
      spawning: 'Кханаш…',
      hatching: 'Хьо хьалха кханаш…',
      hatchingSub: 'Цуьнга дуьхка хьалха…',
      hatched: 'Кхана йоьлла!',
      hatchRow: (_state, done, total) => `${done} кадран эскиз схьадиллар (массо ${total})…`,
      hatchComposing: 'Цуьнга хӀокху юьргаш…',
      hatchSaving: 'Хьажара хьо…',
      namePlaceholder: 'Хьо хьалха нан даккха',
      staleBackend: 'OpenAmer юьргаш, хьалха генерира хьо.',
      backgroundHint: 'Хьо цу кхин хьалха — OpenAmer хьана хӀокху беккха хьалха даккхара.',
      slowProviderHint: 'Цу декъаш хьо минтуш хӀокху',
      remix: 'РемИкс',
      remixConfirmTitle: 'Цу гараш ремикс хьалха?',
      remixConfirmBody:
        'Бу хьалха а хӀокху нагараш цӀераш хӀокхуна, цуьнан а хӀокху бастам. Хьоа хӀара хьалха минутан тар бийса.',
      genericError: 'Генераци хӀалхара — хӀайла хӀокху я хӀокху сагӀайта хьажа.',
      referenceImageTooLarge: 'Референс сурт хьалха дац. 16 MB-ан дохка хьажа.',
      referenceImageInvalid: 'ХӀокху референс сурт лолучу хӀалхара. PNG, JPG, WebP, я GIF хьажа.',
      adopt: 'Цехьа хьажа',
      startOver: 'ЦӀе хӀокху баста'
    },
    installTheme: {
      title: 'Тема даккха…',
      pageTitle: 'Тема даккха',
      placeholder: 'VS Code Marketplace-ан хӀалха...',
      loading: 'Marketplace-ан хӀалха...',
      error: 'Marketplace-ан хӀокху хӀалхара.',
      empty: 'Хьайла темаш цуьнгара.',
      install: 'Даккха',
      installing: 'Даккха...',
      installed: 'Даккха хӀалха',
      installs: count => `${count} дӀахӀоттор`
    },
    settingsFields: 'Настройкаш полаш',
    mcpServers: 'MCP сервераш',
    archivedChats: 'Архивлан чаташ',
    sections: {
      maintenance: 'ХӀалхара',
      sessions: 'Сесси я',
      system: 'ТӀеханаш',
      usage: 'Бекъал'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, сайташхинаш, назран, хӀалхинаш датта',
      sessions: 'Лаьцна да сессинаш бош боьлчу',
      system: 'Статус, логи, да системаш каам',
      usage: 'Токен, цена, да навыкнаш активитеты хӀалхара'
    },
    nav: {
      newChat: {
        title: 'ЦӀира сесси',
        detail: 'ЦӀира сесси дааьлча'
      },
      settings: {
        title: 'Бош боьлчуш',
        detail: 'OpenAmer десктоп бош боьлчу'
      },
      skills: {
        title: 'Хьайлаш',
        detail: 'Навыкнаш, инструментнаш, да MCP сервернаш'
      },
      messaging: {
        title: 'Хабарнаш',
        detail: 'Telegram, Slack, Discord, да цхьаiena бош боьлчу'
      },
      artifacts: {
        title: 'Артефактнаш',
        detail: 'Генераци хийлашкахар лаьцна'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессинаш панель',
        detail: 'Лаьцна, закрепка, да сессинаш бош боьлчу'
      },
      system: {
        title: 'ТӀеханаш панель',
        detail: 'Шлюз статус, логи, да яза/язакх'
      },
      usage: {
        title: 'Барташ панел',
        detail: 'Токен, цана, навык активност'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сесси',
    refresh: 'Янгаш',
    refreshing: 'Янгаш...',
    noResults: 'Цуьнгаш лелараш йоьцу.',
    pinSession: 'Сесси хьажакх',
    unpinSession: 'Сесси хьажакх кхин',
    exportSession: 'Сесси экспорт',
    deleteSession: 'Сесси дахка',
    noSessions: 'Сесси хӀалха йоьцу.',
    gatewayRunning: 'Хаамаш гейтвей даккха',
    gatewayStopped: 'Хаамаш гейтвей хьажа',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Жигара сессеш ${count}`,
    restartGateway: 'Гейтвей цхьабола',
    gatewayRestartFailed: 'Гейтвей цхьабола хьажа.',
    updateOpenAmer: 'OpenAmer яьтта',
    actionRunning: 'даккха',
    actionDone: 'хилла',
    actionFailed: 'хьажа',
    actionStartedWaiting: 'Хьажа боьлла, статус хьажара...',
    loadingStatus: 'Статус дахка...',
    recentLogs: 'ХӀалха логш',
    noLogs: 'ХӀалха логш дахкараца.',
    days: count => `${count} де`,
    statSessions: 'Сессиш',
    statApiCalls: 'API вызоваш',
    statTokens: 'Токенш йола/кхета',
    statCost: 'Прогнозан хьажа',
    actualCost: cost => `бакъ долу ${cost}`,
    loadingUsage: 'Йоцу дахка...',
    noUsage: period => `ТӀаьххьарчу ${period} дийнахь лелор дац.`,
    retry: 'ХӀалха бина',
    dailyTokens: 'Къиран токенш',
    input: 'йола',
    output: 'кхета',
    noDailyActivity: 'Къиран хьажа йоцуш юкъа.',
    topModels: 'Лаьцна моделиш',
    noModelUsage: 'Модели йоцу юкъа хӀалха.',
    topSkills: 'Лаьцна навыкш',
    noSkillActivity: 'Навык йоцу юкъа хӀалха.',
    actions: count => `${count} амал`,
    logFile: 'Лог файл',
    logLevel: 'Лама',
    logSearchPlaceholder: 'Лог сатер фильтр...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Доктор запуск',
      doctorDesc: 'Установка, конфиг, провайдерш бакъайламаш',
      securityAudit: 'Безопасность аудит',
      securityAuditDesc: 'Конфиг, навыкш сканир бакъайламаш риск настройкаш',
      backup: 'Резервная копия хьалхара',
      backupDesc: 'Конфиг, хьалхаш, навыкш, сессиш архив',
      debugShare: 'Отладка обмен',
      debugShareDesc: 'Редакци отчет + логш загрузка, ссылкаш получение (авто-удал 6с)',
      debugShareRunning: 'Отладка отчет загрузка...',
      debugShareLinks: 'Ссылкаш обмен',
      debugShareFailed: 'Отладка обмен неудач',
      copyLink: 'Ссылка копир',
      linkCopied: 'Ссылка копирна',
      curator: 'Навык куратор',
      curatorDesc: 'Фон бакъайламаш архив устарел агент-создал навыкш',
      curatorPaused: 'Дуьхка',
      curatorActive: 'Актив',
      curatorDisabled: 'Цуьнга',
      curatorLastRun: when => `ТӀаьххьара дӀадолор ${when}`,
      curatorNeverRan: 'ХӀара хьажара',
      pause: 'Дуьхка',
      resume: 'Хьалхара',
      runNow: 'Цхьана хьалхара',
      memoryData: 'ХӀост деш',
      memoryDataDesc: 'Дайраш хӀост файл а сессинашкахь инъекци хийла',
      memoryProvider: name => `Болх беш болу провайдер: ${name}`,
      builtinMemory: 'Дайраш',
      memoryFile: 'Агентан хӀост (MEMORY.md)',
      userFile: 'Хьост профиль (USER.md)',
      bytes: size => size,
      empty: 'ХӀалхара',
      resetMemory: 'ХӀост дахӀара',
      resetUser: 'Профиль дахӀара',
      resetAll: 'Хьоьга дахӀара',
      resetConfirm: target => `${target} дӀадаккхий? Иза юхаметтахӀотто йиш яц.`,
      resetDone: files => `${files} дӀадаьккхина.`,
      resetFailed: 'ХӀост дахӀара хьажара',
      actionStarted: name => `${name} дӀадолийна — журнале хьожуш...`,
      actionFailed: name => `${name} дӀадоло ца делира`,
      running: 'Хьалхара...',
      viewLog: 'Хьажара лог'
    }
  },
  messaging: {
    search: 'Мессенджерна хӀазара...',
    loading: 'Мессенджер платформаш загрузица...',
    loadFailed: 'Мессенджер платформаш загрузица хьажара',
    states: {
      connected: 'Лаьцна',
      connecting: 'Лоамаш',
      disabled: 'ДӀацараш',
      fatal: 'Хьалхара',
      gateway_stopped: 'Хабарлаш шлюз дац',
      not_configured: 'Настройка кхин',
      pending_restart: 'Янзараш кхин',
      retrying: 'ДӀаяраш',
      startup_failed: 'Боьрту оцу'
    },
    unknown: 'Цуьнга',
    hintPendingRestart: 'Шлюз янзараш статус барнахь, хьо детина хӀалхара.',
    hintGatewayStopped: 'Шлюз боьрту статус барнахь, хьо лоамаш.',
    credentialsSet: 'Ключ настройка оцу',
    needsSetup: 'Настройка кхин',
    gatewayStopped: 'Хабарлаш шлюз дац',
    getCredentials: 'Хьо ключ гӀетта',
    openSetupGuide: 'Настройка гайд кхолла',
    required: 'Лаза',
    recommended: 'Хьайла',
    advanced: count => `Шуьйра (${count})`,
    noTokenNeeded: 'Хьо платформа токен кхин лела хьайна. ЦӀерах настройка гайд бехка, цхьахьа хӀалхара.',
    enabled: 'ХӀалхара',
    disabled: 'Цхьаболуш',
    unsavedChanges: 'ХӀалхара детинаш',
    saving: 'ХӀалхара...',
    saveChanges: 'Детинаш хьажаш',
    saved: 'Хьажаш',
    replaceValue: 'Цуьнга бохамаш нисмаш',
    openDocs: 'Документаци кхолера',
    clearField: key => `${key} цӀанде`,
    enableAria: name => `${name} латаде`,
    disableAria: name => `${name} дӀадайе`,
    platformEnabled: name => `${name} латийна`,
    platformDisabled: name => `${name} дӀадайина`,
    restartToApply: 'ХӀара детина хьажаш шлюз перезагрузкахь.',
    setupSaved: name => `${name} нисдарш Ӏалашдина`,
    restartToReconnect: 'Цаьнга креденциал хьажаш шлюз перезагрузкахь.',
    keyCleared: key => `${key} цӀандина`,
    setupUpdated: name => `${name} нисдарш карладаьхна.`,
    failedUpdate: name => `${name} карладаха ца делира`,
    failedSave: name => `${name} Ӏалашдан ца делира`,
    failedClear: key => `${key} цӀандан ца делира`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Бот дац @BotFather, хьоцна токен цуьнга дара.',
        placeholder: 'Telegram бот токен дара'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram пользователь ID-ш дозволу',
        help: 'Рекомендуйцу. Запятая-хьажар нахча ID-ш @userinfobot-ла. Цуьнгаца, хьайла хьоцна DM дара бота хьоцна.'
      },
      TELEGRAM_PROXY: {
        label: 'Проксин URL',
        help: 'ТӀехана кхоллара, гӀайн Telegram блокиров хьо.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Приложение дац Discord Developer Portal-че, бот къаьлла, хьоцна токен дара.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord пользователь ID-ш дозволу',
        help: 'Рекомендуйцу. Запятая-хьажар Discord пользователь ID-ш.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Хаам бут',
        help: 'хьажа, хьо, цхьа хьажа.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord хьо стаг бухар',
        help: 'Берг ялла. Дай хьажа, хьо на бот-га DM йоцу allowlist-ца.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Дайра канал ID',
        help: 'Канал, куьнга бот проактивна хаамаш йоцу (cron output, напоминания).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Дайра канал нан',
        help: 'Дайра канал нан логш да статус output-че.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage хьо стаг бухар',
        help: 'Дай хьажа, BlueBubbles allowlist йоцу.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost хьо стаг бухар'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Сар канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Барх QQ хьошураш даккха'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ сар канал',
        help: 'Лаззат канал цхьа группа cron доставка хьо.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ сар канал нан'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токен',
        help: 'Бот токен хьажа OAuth & Permissions-ра вала Slack апп доу хьалха.',
        placeholder: 'Slack бот токен нисшта'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack апп токен',
        help: 'Апп-ниво токен хьажа, Socket Mode-л хьажа.',
        placeholder: 'Slack апп токен нисшта'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Даккха Slack хьошу ID-ш',
        help: 'Рекомендуйту. Запятая-ра тӀаьхха Slack хьошу ID-ш.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Даккха хьошу ID-ш',
        help: 'Рекомендуйту. Запятая-ра тӀаьхха Mattermost хьошу ID-ш.'
      },
      MATRIX_HOMESERVER: {
        label: 'Сарсервер URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен доступа'
      },
      MATRIX_USER_ID: {
        label: 'Бот пользоватеран ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дозволенаш Matrix пользоватеран ID-аш',
        help: 'Рекомендуется. Запятаяра аьттагь user ID-аш @user:server форматта.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Сигнал тӀайн URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'signal-cli REST bridge-ан URL, хьажор гӀо.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефонан номера',
        help: 'Хьо signal-cli bridge-лахьа регистрирован номера.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Дозволенаш Signal пользоватеран',
        help: 'Рекомендуется. Запятаяра аьттагь Signal идентификатораш.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge-а хьажар',
        help: 'Дохара автоматом тоглара хьажара. Цуьнга хӀокху хӀажара, хьайла хӀокху кхеза хӀажара.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge режим'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Дозволенаш WhatsApp пользоватеран',
        help: 'Рекомендуется. Запятаяра аьттагь телефонан номераш цуьнга WhatsApp ID-аш.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhook-аш даккхар...',
    loading: 'Webhook-аш загруза хьо...',
    loadFailed: 'Webhook-аш загруза хӀалха',
    subscriptions: (count: number) => `ДӀаяздарш (${count})`,
    hint: 'Беркатташ хот-релоад дуьхка хьажараш цуьнгара. Даьхка беркатташ режект кхинча вхиннаш.',
    empty: 'Вебхук беркатташ йоцу.',
    disabledTitle: 'Вебхук ресивер даьхка',
    disabledBody:
      'Вебхукнаш оьхта гейтвей платформа. Ина хьо аьтто HTTP ивентнаш прием; чат каналнаш кхинче лакка беркатташ Telegram, Discord, Slack, цхьаама канал делавх.',
    enable: 'Вебхукнаш аьтто',
    enabling: 'Аьттамаш...',
    enabled: (name: string) => `Латайина: "${name}"`,
    disabled: (name: string) => `ДӀадайина: "${name}"`,
    enableRow: 'Аьтто',
    disableRow: 'Даьхка',
    delete: 'Хьажара',
    deleting: 'Хьажарамаш...',
    deleted: 'Вебхук хьажара',
    deleteTitle: 'Вебхук хьажара',
    deleteDescPrefix: 'Хьо даймолла хьажара',
    deleteDescSuffix: '. Хьо йоцу бекхна.',
    deleteFailed: (name: string) => `"${name}" дӀадаккха аьтто ца хилира`,
    toggleFailed: (name: string) => `"${name}" керладаккха аьтто ца хилира`,
    newSubscription: 'Ца беркатташ',
    restarting: 'Гейтвей рестарт...',
    restartNeeded: 'Вебхукнаш аьтта, лез гейтвей хьалха рестарт кхинча ресивер онлайн йоlla.',
    restartGateway: 'Гейтвей рестарт',
    restartingGateway: 'Рестарт...',
    restartFailed: (detail: string) => `Шлюз юха дӀаболабан аьтто ца хилира${detail}`,
    enabledRestarting: 'Вебхукнаш аьтта; гейтвей рестарт...',
    all: '(безан)',
    deliverOnly: 'гӀайту оцу',
    createdTitle: 'Абонемент даъаьхка',
    createdSecretHint: 'ЦӀе хӀокху хӀара — цуьнан яц хӀара.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'ЦӀе (яц хӀара)',
    done: 'Дала',
    fieldName: 'Нана',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Туш',
    fieldDescriptionPlaceholder: 'Хьан вебхук дӀаца (дора)',
    fieldEvents: 'Шоьбшал',
    fieldEventsPlaceholder: 'коммаш кайта, бош кайта безана',
    fieldSkills: 'Лояш',
    fieldSkillsPlaceholder: 'коммаш кайта лояш нанаш (дора)',
    fieldDeliver: 'ГӀайту хьажа',
    fieldDeliverOnly: 'ГӀайту паллод оцу',
    fieldPrompt: 'Кхетама',
    fieldPromptPlaceholder: 'Инструкцияш агентна хьан вебхук хӀокху (дора)',
    nameRequired: 'Нана кхин',
    create: 'Дайта',
    creating: 'Дайта...',
    created: 'Даьтта',
    createFailed: (detail: string) => `Кхолла аьтто ца хилира: ${detail}`,
    copy: 'Копи',
    deliverOptions: {
      log: 'Лог',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Имейл',
      github_comment: 'GitHub комментарий'
    }
  },
  profiles: {
    close: 'Профили яьхка',
    nameHint: 'Желал букваш, цифраш, дефисаш, хӀундаш. Дайта буквахъо цӀе цифрахъо.',
    title: 'Профили',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профили лаза...',
    loading: 'Профили дагӀона...',
    newProfile: 'Це профиль',
    allProfiles: 'Хьай профили',
    showAllProfiles: 'Хьай профили бекъана',
    switchToProfile: name => `${name} тӀе гӀо`,
    manageProfiles: 'Профили дезгахатта…',
    actionsFor: name => `${name}-на лерина гӀуллакхаш`,
    color: 'Ранг…',
    colorFor: name => `${name}-на лерина бос`,
    setColor: color => `${color} бос хӀоттабе`,
    autoColor: 'Автомат',
    noProfiles: 'Профиллара яц цуьнга.',
    selectPrompt: 'Профил хьажа хьалха а деталлаш кхин.',
    refresh: 'Профиллаш янобуьйту',
    refreshing: 'Профиллаш янобуьйтуш',
    default: 'стандарт',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'мухк',
    defaultBadge: 'Стандарт',
    rename: 'Нохчунна',
    renameMenu: 'Нохчунна…',
    editSoul: 'SOUL.md даццу…',
    copySetup: 'Настройка кхин',
    copying: 'Кхин...',
    modelLabel: 'Модель',
    skillsLabel: 'Навыккаш',
    notSet: 'Цуьнга даккха',
    soulDesc: 'Системан промпт на хьо хьажалаш профил декъа хьалха.',
    soulOptional: 'Хьоа хьалха',
    soulPlaceholder: mode => `ХӀокху профилан системин тӀедахкар / амал.
${mode}-н стандартан ма-хиллара дита лууш хиларехь, хӀума ма язде.`,
    soulPlaceholderCloned: 'Борг долу',
    soulPlaceholderEmpty: 'ХӀалх',
    unsavedChanges: 'Ӏалаш ца йина хийцамаш',
    loadingSoul: 'SOUL.md чуйолуш ю...',
    emptySoul: 'SOUL.md яьсса ю — амал язъян доладе...',
    saving: 'Ӏалашдеш...',
    saveSoul: 'SOUL.md Ӏалашде',
    deleteTitle: 'Профиль дӀаяккха?',
    deleteDescPrefix: 'ХӀокху дӀадоккхур ду ',
    deleteDescMid: ' а, дӀаяккха цуьнан ',
    deleteDescSuffix: ' директори. ХӀара юха дерзор дац.',
    deleting: 'ДӀайоккхуш...',
    createDesc: 'Профилаш — вовшех доьзна доцу OpenAmer хьелаш: башха нисдарш, говзаллаш а, SOUL.md а.',
    nameLabel: 'ЦӀе',
    cloneFrom: 'ТӀера копи ян',
    cloneFromNone: 'Цхьа а дац (яьсса)',
    cloneFromDesc: 'Хаьржина хьостан профилера нисдарш, говзаллаш а, SOUL.md а копи йо.',
    cloneFromDefault: 'Коьртачу профилера копи ян',
    cloneFromDefaultDesc: 'Хьан коьртачу профилера нисдарш, говзаллаш а, SOUL.md а копи ян.',
    invalidName: hint => `ЦӀе нийса яц. ${hint}`,
    nameRequired: 'ЦӀе хӀотто еза.',
    creating: 'Кхоллаш...',
    createAction: 'Профиль кхолла',
    renameTitle: 'Профилан цӀе хийца',
    renameDescPrefix: 'ЦӀе хийцарца профилан каталог а, оболочкин скрипташ а карлайоху хӀокху чу: ',
    renameDescSuffix: '.',
    newNameLabel: 'Керла цӀе',
    renaming: 'ЦӀе хийцаш...',
    created: 'Профиль кхоьллина',
    renamed: 'Профилан цӀе хийцина',
    deleted: 'Профиль дӀаяьккхина',
    setupCopied: 'ДӀахӀотторан омра копи йина',
    soulSaved: 'СОУЛ.мд Ӏалашйина',
    failedLoad: 'Профилаш чуйаха ца хилира',
    failedDelete: 'Профиль дӀаяккха ца хилира',
    failedCopy: 'ДӀахӀотторан омра копи дан ца хилира',
    failedLoadSoul: 'SOUL.md чуйаккха ца хилира',
    failedSaveSoul: 'SOUL.md Ӏалашдан ца хилира',
    failedCreate: 'Профиль кхолла ца хилира',
    failedRename: 'Профилан цӀе хийца ца хилира'
  },
  cron: {
    close: 'Крон дӀакъовла',
    title: 'Хан билгалйина болхаш',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Кронан болхаш лаха...',
    loading: 'Кронан болхаш чуйогӀуш ду...',
    states: {
      enabled: 'Латийна',
      scheduled: 'План йина',
      running: 'Болх беш',
      paused: 'Социйна',
      disabled: 'ДӀаяйина',
      error: 'ГӀалат',
      completed: 'Кхочушдина'
    },
    deliveryLabels: {
      local: 'ХӀара болх баран стоьл',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электронан пошта'
    },
    scheduleLabels: {
      daily: 'Ежедневно',
      weekdays: 'Будни',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      hourly: 'Ежечасно',
      'every-15-minutes': 'Каждые 15 минут',
      custom: 'Шен'
    },
    scheduleHints: {
      daily: 'Каждый день в 9:00',
      weekdays: 'Понедельник по пятницу в 9:00',
      weekly: 'Каждый понедельник в 9:00',
      monthly: 'Первый день каждого месяца в 9:00',
      hourly: 'В начале каждого часа',
      'every-15-minutes': 'Каждые 15 минут',
      custom: 'Cron синтаксис или естественный язык'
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
    weekdaysAt: time => `Керлахьаш ${time}`,
    everyDayOfWeekAt: (day, time) => `ХӀора ${day} ${time} йумо`,
    monthlyOnDayAt: (dayOfMonth, time) => `Булхьаш ${dayOfMonth} числа ${time} йумо`,
    topOfHour: 'ХӀора саатин тӀехь',
    everyHourAt: minute => `ХӀора саатин :${minute} йумо`,
    newCron: 'Кхин cron',
    emptyDescNew:
      'Cron-ин экспрессин тӀехь промпт хьалха-хьалха бехкдар. OpenAmer цуна и бехкдийр ву, нәтигеш иза хьоьга яздина яздийр ву.',
    emptyDescSearch: 'Кхин сангал search query деха.',
    emptyTitleNew: 'Къастайдина гӀуллакхаш дац',
    emptyTitleSearch: 'ГӀуллакхаш а некъаш а дац',
    last: 'Хьалха:',
    next: 'ТӀаьххьа:',
    noRuns: 'Бехкдар дац',
    manage: 'Уьйрду',
    showRuns: 'Бехкдарр гойту',
    hideRuns: 'Бехкдарр дӀаяха',
    runHistory: 'Бехкдаран истори',
    actionsFor: title => `ДӀахьо ${title}на`,
    actionsTitle: 'Cron-ин гӀуллакхаш',
    resume: 'Cron-бехкдарр догӀда',
    pause: 'Cron-бехкдарр дӀаяха',
    resumeTitle: 'ДогӀда',
    pauseTitle: 'Саца',
    triggerNow: 'ХӀинца бехкда',
    edit: 'Cron-кӀелаяха',
    deleteTitle: 'Cron-гӀуллакх яха?',
    deleteDescPrefix: 'Иза дӀаяха',
    deleteDescSuffix: 'навсегда. Иза хӀинцар дуьйха дӀаяха',
    deleting: 'Яха...',
    resumed: 'Cron-бехкдарр догӀда',
    paused: 'Cron-бехкдарр дӀаяха',
    triggered: 'Cron-бехкдарр боьрду',
    deleted: 'Cron-яха',
    created: 'Cron-кхоьллина',
    updated: 'Cron-кӀелаяха',
    failedLoad: 'Cron-гӀуллакхаш ахьар бехкбила',
    failedUpdate: 'Cron-гӀуллакх кӀелаяха бехкбила',
    failedTrigger: 'Cron-бехкдарр бехкбила',
    failedDelete: 'Cron-гӀуллакх яха бехкбила',
    failedSave: 'Cron-гӀуллакх саха бехкбила',
    editTitle: 'Cron-гӀуллакх кӀелаяха',
    createTitle: 'Кхин cron-гӀуллакх',
    editDesc:
      'Къастайдина гӀуллакх, промпт я яздина яздийна хӀумнаш кӀелаяха. КӀелаяхаш тӀаьххьара бехкдаран тӀехь яьлху',
    createDesc:
      'Промпт автоматически бехкдаран тӀехь яздиха. Cron-ин синтаксис я "хӀора 15 минотках" сангал фраза деза',
    nameLabel: 'ЦӀе',
    namePlaceholder: 'Уьйрдуш',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Сайна яздина Slack-ин хӀумнаш а, почташ а кӀелаяха, тӀаьххьа 5-а яздиха...',
    frequencyLabel: 'Частота',
    deliverLabel: 'Доставить в',
    deliverNeedsHomeChannel: 'Сначала установите домашний канал',
    modelLabel: 'Модель',
    modelDefault: 'По умолчанию (глобальная модель)',
    customScheduleLabel: 'Пользовательский график',
    customPlaceholder: '0 9 * * * или багӀа хьо 9 хьо',
    customHint: 'Выражение Cron, или фразы вроде "каждый час" или "будни в 9\u202Fч"',
    optional: 'Необязательно',
    promptRequired: 'Запрос обязателен.',
    promptScheduleRequired: 'Запрос и график обязательны.',
    scheduleRequired: 'График обязателен.',
    scriptOnlyEditHint: 'Только скрипт (без AI-запроса). ID задания:',
    saveChanges: 'Сохранить изменения',
    createAction: 'Создать cron',
    tabs: {
      jobs: 'Задания',
      blueprints: 'Планы'
    },
    blueprints: {
      tab: 'Планы',
      startFrom: 'Начать с',
      custom: 'Пользовательский',
      subtitle: 'Кхоьллина автоматизаци',
      dialogDesc: 'Деталаш яздиха, тӀехь-тӀехь яздиха',
      scheduleIt: 'Яздиха',
      scheduling: 'Яздеш...',
      scheduled: 'Blueprint яздина',
      loading: 'Blueprint-аш ахьяр...',
      failedLoad: 'Blueprint-аш ахьяр бехкбила',
      emptyTitle: 'Blueprint-аш дац',
      emptyDesc: 'ХӀокху backend-ехь автоматизацин blueprint-аш дац'
    },
    runOk: 'Гӏал',
    runFailed: 'Кхелхина'
  },
  artifacts: {
    search: 'Artifact-аш ахьяр...',
    refresh: 'Artifact-аш refresh де',
    refreshing: 'Artifact-аш refresh ден',
    indexing: 'Сессин artifact-аш индексадеш',
    tabAll: 'Масса',
    tabImages: 'Суьрташ',
    tabFiles: 'Файлаш',
    tabLinks: 'Линкаш',
    noArtifactsTitle: 'Артефакташ а небинар',
    noArtifactsDesc: 'Генерлеш йоьлчу суреш а, файлаш а куьйчу сессинчо а хьуммага а йийрчу хенахь куьйчу хилё',
    failedLoad: 'Артефакташ аггьаръязъян хьаьжъа',
    openFailed: 'Аггьаръязъян бевза',
    itemsImage: 'суьрташ',
    itemsLink: 'линкаш',
    itemsFile: 'файлаш',
    itemsGeneric: 'элементаш',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} ${total} чуьра`,
    goToPage: (itemLabel, page) => `Дьуьйрха ${itemLabel} страница ${page}`,
    colTitleLink: 'Линкан йовзаш',
    colTitleFile: 'Цхьа',
    colTitleDefault: 'Йовзаш / цхьа',
    colLocationLink: 'URL',
    colLocationFile: 'Нец',
    colLocationDefault: 'Мотт',
    colSession: 'Сеанс',
    kindImage: 'сурт',
    kindFile: 'файл',
    kindLink: 'линк',
    chat: 'Чат',
    copyUrl: 'URL копийрха',
    copyPath: 'Нец копийрха'
  },
  sidebar: {
    nav: {
      'new-session': 'Кхин сесси',
      skills: 'Къорахь йолуш йолуш',
      messaging: 'Хабарш',
      artifacts: 'Артефакташ'
    },
    searchAria: 'Сессиш дика',
    searchPlaceholder: 'Сессиш дика…',
    clearSearch: 'Дика хьалха',
    noMatch: query => `Сессиш ${query} аггьаръязъяц`,
    results: 'Жамаш',
    pinned: 'Къастайе',
    sessions: 'Сессийш',
    cronJobs: 'Крон-залаш',
    groupAriaGrouped: 'Сессиш цхьа листкар хилё',
    groupAriaUngrouped: 'Сессиш воркспейсашца къастайе',
    showProjects: 'Проекташ аггьаръязъя',
    showSessions: 'Сессиш аггьаръязъя',
    groupTitleGrouped: 'Сессиш къастайец',
    groupTitleUngrouped: 'Воркспейсашца къастайе',
    allPinned: 'Хьумма а къастайе. Чаташ къастайец, безаш хилё',
    shiftClickHint: 'Shift-клик чаташ къастайе',
    noWorkspace: 'Воркспейс дац',
    noProject: 'Проект дац',
    projectEmpty: 'Сессиш дац',
    noSessions: 'Сессиш дац',
    projects: {
      sectionLabel: 'Проекты',
      newButton: 'Новый проект',
      createTitle: 'Новый проект',
      createDesc: 'Рабочее пространство назовите и папки добавьте',
      renameTitle: 'Переименовать проект',
      addFolderTitle: 'Добавить папку',
      namePlaceholder: 'например, Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'О чем этот проект? (сохраняется в IDEA.md)',
      ideaGenerate: 'Создать идею',
      ideaGenerating: 'Создание…',
      ideaShuffle: 'Перемешать шаблоны',
      noFolders: 'Папки пока не добавлены.',
      addFolder: 'Добавить папку',
      primaryBadge: 'основной',
      removeFolder: 'Удалить',
      create: 'Создать',
      menu: 'Действия проекта',
      menuRename: 'Переименовать',
      menuAppearance: 'Долаш',
      noColor: 'Ранг йоъ',
      menuAddFolder: 'Папка къайта',
      menuSetActive: 'Активна кхета',
      menuDelete: 'Дайта',
      reveal: 'Папкахьара аьтта',
      copyPath: 'Хьол коьппира',
      removeFromSidebar: 'Бокови менюнаца куьйта',
      createFailed: 'Проект дац лела',
      staleBackend:
        'OpenAmer бэкенд яккха кхета проект дац — хьан бэкенд цуьнан десктоп апп (Настройка → Яккхачу → Бэкенд).',
      deleteConfirm: 'Хьо OpenAmer-наца саккха проект дайта. Файлаш, git репозиторий, а worktree ахка махка дац лела.',
      startWork: 'ЦӀана worktree',
      newWorktreeTitle: 'ЦӀана worktree',
      newWorktreeDesc: 'Хьо worktree-га ветка нан коьта.',
      branchPlaceholder: 'напр. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Веткаш хьажа…',
      baseBranchNone: 'Веткаш хьайла',
      startWorkFailed: 'Worktree дац лела',
      convertBranch: 'Ветка конверт кхета…',
      convertBranchTitle: 'Ветка конверт кхета',
      convertBranchDesc: 'Къаста хьалхинаш, цхьа worktree хьалха даккха тӀаьхкараш бранчаш.',
      convertBranchPlaceholder: 'Бранчаш хьажа…',
      convertBranchInstead: 'Муьлк бранч даьхкхин',
      branchOpenExisting: 'Къаста',
      branchSwitchHome: 'Дайтта хьо',
      branchCreateWorktree: 'Цхьа worktree',
      branchesLoading: 'Бранчаш долуш…',
      noBranches: 'Бранчаш цуьнга йоьду',
      removeWorktree: 'Worktree дацара',
      removeWorktreeFailed: 'Worktree дацара дойла (даккхайн детинаш?)',
      removeWorktreeConfirm:
        'Гитнаш каа дацара (worktree директория дацара; бранч хьалха), цхьааха лайн сайдбарнаш каа дахъаара а worktree дискан хьалха.',
      removeWorktreeDirty:
        'Хьай worktree даккхайн детинаш хьалха. Нийса дацара (детинаш дацара), цхьааха лайн дахъаара а дискан хьалха.',
      forceRemove: 'Нийса дацара',
      enter: label => `Аггьаръязъя ${label}`,
      reorder: label => `Порядок хийца ${label}`,
      toggle: label => `Сессиш ${label} хийца`,
      back: 'Хьайла проекатш'
    },
    newSessionIn: label => `Кхин сесси ${label} воркспейсе`,
    showMoreIn: (count, label) => `Кхин ${count} аггьаръязъя ${label} воркспейсе`,
    loading: 'Долуш…',
    loadMore: 'Хьалха долуш',
    loadCount: step => `Кхин ${step} аггьаръязъя`,
    row: {
      pin: 'Нохъ',
      unpin: 'Нохъ дацара',
      copyId: 'ID копира',
      export: 'Экспорт',
      branchFrom: 'Бранч',
      rename: 'Цхьа хийца',
      archive: 'Архив',
      newWindow: 'Кхин виндэ',
      hideTabBar: 'Таб-бар дика',
      openInNewTab: 'Кхин табе аггьаръязъя',
      openInSplit: 'Сплите аггьаръязъя',
      copyIdFailed: 'Сессин ID копийрха бевза',
      actionsFor: title => `Дейлаш ${title} воркспейсе`,
      sessionActions: 'Сессин дейлаш',
      sessionRunning: 'Сесси лаьтта',
      needsInput: 'Хьан дешнаш беза',
      waitingForAnswer: 'Хьан жоьм беза',
      finishedUnread: 'Чекхдаьлла — доьшаза',
      backgroundRunning: 'Фонера декхар кхочушдеш ду',
      handoffOrigin: platform => `${platform} тӀера дӀаделла`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      renamed: 'ЦӀе хийцина',
      renameFailed: 'ЦӀе хийца ца кхийтира',
      renameTitle: 'Сессин цӀе хийца',
      renameDesc: 'ХӀокху чатана дагахь лаьтта цӀе яла. ДӀаяккха яьсса йита.',
      untitledPlaceholder: 'ЦӀе йоцу сесси',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'хӀинца',
      ageDay: 'д',
      ageHour: 'с',
      ageMin: 'м'
    },
    dateDivider: {
      today: 'Цхьана хьалхара',
      yesterday: 'Хьажара',
      thisWeek: 'Цхьана кхинан',
      lastWeek: 'Хьажара кхина',
      thisMonth: 'Цхьана буттан'
    }
  },
  composer: {
    message: 'Хабар',
    wakingProfile: profile => `Самавалаш ${profile}…`,
    placeholderStarting: 'OpenAmer дахка...',
    placeholderReconnecting: 'OpenAmerна хьажоьрш дахка…',
    placeholderFollowUp: 'Хьажара хабар цуьнга',
    newSessionPlaceholders: [
      'ХӀун доьгӀара ду вай?',
      'OpenAmer-на тӀедиллар де',
      'ХӀун дагахь ду хьуна?',
      'ХӀун оьшу хьуна — дийца',
      'ХӀун тӀе болх бан беза вай?',
      'ХӀумма а хатта',
      'Ӏалашца доладе'
    ],
    followUpPlaceholders: [
      'ТӀаьхьара хаттар дӀаяла',
      'Кхин контекст тӀетоха',
      'Дехар нийсде',
      'ТӀаьхьа хӀун ду?',
      'Кхин а дӀадахьа',
      'Кхин а хьалхадаккха',
      'Нисде йа дӀахьа'
    ],
    startVoice: 'Долучча хьаза дахка',
    queueMessage: 'Хабар хьоьрга',
    steer: 'Хьалхара даккха хьоьрга',
    stop: 'Хьажа',
    send: 'Цуьнга',
    speaking: 'Хьаза хьо',
    transcribing: 'Дозуьнга',
    thinking: 'Фикир хьо',
    muted: 'Дуьхка',
    listening: 'Дуьхка хьажара',
    muteMic: 'Микрофон дуьхка хьажара',
    unmuteMic: 'Микрофон дуьхка хьажара даккха',
    stopListening: 'Дуьхка хьажара даккха хӀунна цуьнгара',
    stopShort: 'Даккха',
    endConversation: 'Дуьхка хьоьрта даккха',
    endShort: 'Даккха',
    stopDictation: 'Диктовка даккха',
    transcribingDictation: 'Диктовка тезара',
    voiceDictation: 'Дуьхка диктовка',
    speakReplies: 'Жаьппара дуьхка хьоьрта',
    stopSpeakingReplies: 'Жаьппара дуьхка хьоьрта даккха',
    lookupLoading: 'Лаьцна…',
    lookupNoMatches: 'Цуьнга хьайла.',
    lookupTry: 'ХӀоьрта',
    lookupOr: 'ё',
    commonCommands: 'ХӀалха командаш',
    hotkeys: 'ГӀоьрта клавишаш',
    helpFooter: 'нашоллу панель хьоьрта · backspace даккха',
    commandDescs: {
      '/help': 'командийн а, клавишийн комбинацийн а йуьззина исписка',
      '/clear': 'Керла сесси йолае',
      '/resume': 'Хьалхара сесси юха дӀахьа',
      '/details': 'Транскриптан деталан тӀегӀа нисде',
      '/copy': 'Хаьржина йа тӀаьххьара гӀоьнчин хаам копе яккха',
      '/quit': 'OpenAmer чуьра аравала'
    },
    hotkeyDescs: {
      'composer.mention': 'Файлаш, папкаш, URL-аш, git хьахаде',
      'composer.slash': 'Слэш-командийн палитра',
      'composer.help': 'ХӀара чехка гӀо (дӀаяккха, дӀачӀагӀа)',
      'composer.sendNewline': 'дӀаяхьа · Шифт+Энтер — керла могӀа',
      'composer.sendQueued': 'дӀаяхьа очередера рогӀера ход',
      'keybinds.openPanel': 'массо клавиатурин комбинацеш',
      'composer.cancel': 'поповер дӀачӀагӀа · болам дӀадаккха',
      'composer.history': 'поповер / истори хийца'
    },
    attachUrlTitle: 'URL тӀетоха',
    attachUrlDesc: 'OpenAmer агӀо схьаэцар ду, иза хӀокху ходан контексте юкъатуьйсур ду.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Йерриг URL юкъатоха, масала: ',
    attach: 'ТӀетоха',
    queued: count => `${count} Очередехь`,
    queuedPaused: count => `${count} Очередехь — сацийна`,
    attachmentOnly: 'Тергаларан гӀуллакх',
    emptyTurn: 'Тергаларан ахьа',
    attachments: count => `${count} тергаларан${count === 1 ? '' : 's'}`,
    editingInComposer: 'Композиторехь нисдар',
    editingQueuedInComposer: 'Композиторехь кезигехь латтош йолу гӀуллакх нисдар',
    queueEdit: 'Нисде',
    queueSendNext: 'ТӀаьхьа',
    queueSend: 'ДӀадахьийта',
    queueDelete: 'ДӀайе',
    queueResume: 'Юхаметтахьа',
    queueResumeTip: 'Тохаран бахьанаца тохийна — кезигехь латтош йолу гӀуллакхаш дӀаяхь',
    queueStuckTitle: 'Кезигехь латтош йолу хаам дӀаяхьийна яц',
    queueStuckBody: 'Хьажа оцуш нахча хилла аьтто. Цу оцуш воьллу — хьажа цуна аьтта хилла.',
    previewUnavailable: 'Предпросмотр доступна цу',
    previewLabel: label => `Предпросмотр ${label}`,
    couldNotPreview: label => `Предпросмотр ${label} хилла аьтто`,
    removeAttachment: label => `Дахка ${label}`,
    dictating: 'Диктовка',
    preparingAudio: 'Аудио дац',
    speakingResponse: 'ХӀара хӀоккха',
    readingAloud: 'Вайхка хӀоккха',
    themeSuggestions: 'Рабочий стол темаш наццанаш',
    noMatchingThemes: 'Темаш цуна лела.',
    themeTryPre: 'Хьажа ',
    themeTryPost: '.',
    attachLabel: 'ТӀетоха',
    files: 'Файлаш…',
    folder: 'Папка…',
    images: 'Сурташ…',
    pasteImage: 'Сурт тӀехӀотто',
    url: 'URL…',
    promptSnippets: 'Промптан фрагменташ…',
    tipPre: 'Хьехам: язде ',
    tipPost: ' файлашка инлайн хьажорг ян.',
    snippetsTitle: 'Промптан фрагменташ',
    snippetsDesc: 'Композер чу чутоха хьалхара промпт харжа.',
    dropFiles: 'Файлаш тӀатта базира',
    dropSession: 'Эс чатӀи бахьашъяс тӀатта базира',
    snippets: {
      codeReview: {
        label: 'Код шӀагъэ',
        description: 'Билъигъа Ӏажәабийи дахьарш, гӀыцӀа кейсхӀа вӣ байбагъэ тестхӀаш гъэтту аудитхӀа.',
        text: 'ЗӀа, шуъа хъострӣ, дахьарш вӣ байбагъэ тестхӀаш гъэтту шӀагъэ.'
      },
      implementationPlan: {
        label: 'Билъигъа гӀулашъян план',
        description: 'Кодкъэ багъэри гӀулашъян узу дӀотту, дифф сагӀаз тӀухӀегъэ.',
        text: 'ЗӀа, код хуьлушъян гӀерлӣ гӀулашъян план дӀотту.'
      },
      explainThis: {
        label: 'Шуъа тоджъигъэ',
        description: 'Сайран код кӀа хӀуьлугъу еплъагъэ, тӀокъуи файлашъяс бахьашъяс тоджъигъэ.',
        text: 'ЗӀа, шуъа кӀа хӀуьлугъу тоджъигъэ, тӀокъуи файлашъяс еплъагъэ.'
      }
    },
    promptLab: {
      title: 'Лаборатория промптов',
      description: 'ГӀури, темам кӀехьэ, йе хьоьанхьа промпт ван.',
      searchPlaceholder: 'Промпт хьэбжьа',
      saved: 'Хьоьанхьа промпт',
      savedEmpty: 'Хьоьанхьа промпт маза ду',
      topicsTitle: 'Темам',
      showLess: 'МагӀа хьэ',
      showMore: 'МагӀа икхьэ',
      filterAll: 'Бар',
      filterCore: 'OpenAmer',
      filterOwn: 'Мен',
      empty: 'Промпт маза кӀазнахь',
      emptyHint: 'КӀостан темам ери, йе гӀури цӀегӀар.',
      newPrompt: 'Йе промпт',
      newPromptTitle: 'Сарлакь',
      newPromptBody: 'Промпт текст [хьэлхьэнуш] вӀа',
      savePrompt: 'Промпт хьоьан',
      cancelPrompt: 'Дуйза',
      bookmark: 'Промпт закладкэ хьэ',
      unsavePrompt: 'Закладкэ ай',
      removePrompt: 'Промпт дӀаза',
      suggestedByCore: 'OpenAmer хьэлхьэну',
      createdByYou: 'Тхьэна хьэнак',
      insertHint: 'промпт тхьэна хьэнак композитор тӀехуьа йе',
      topics: {
        analyze: 'Анализ',
        ask: 'Схьа',
        assist: 'Къосто',
        followUp: 'Даволж',
        code: 'Код',
        create: 'Быр',
        edit: 'Тато',
        learn: 'ДӀот',
        optimize: 'ГӀоцӀа',
        personalize: 'Хуьдала',
        prepare: 'Хьэж',
        troubleshoot: 'Диагностика'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Сравни анализ с поддержкой ИИ и ручной анализ для [purpose]: сильные стороны, слепые зоны и какой метод лучше в каком случае.',
          title: 'Сравни ИИ и ручной анализ'
        },
        'compare-options': {
          body: 'Составь список плюсов и минусов [Option A] и [Option B] для [project] по одним и тем же критериям, затем порекомендуй один с обоснованием.',
          title: 'Сопоставь варианты A и B'
        },
        'compare-history': {
          body: 'Сравни, как [projects or approaches] показали себя за [time range], и извлеки уроки, которые всё ещё применимы.',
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
          title: 'Уточни перед созданием'
        },
        'challenge-assumptions': {
          body: 'Перечисли все допущения, которые этот план делает о [area]. Отметь, какие из них проверены, а какие — догадки.',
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
          body: 'Действуй как скептический рецензент [plan or code]. Где, по-твоему, он сломается первым и какая самая дешёвая защита от этого?',
          title: 'Получи второе мнение'
        },
        'plan-my-day': {
          body: 'Отсортируй незавершённые задачи в этом проекте по влиянию и выбери три дела, которые мне стоит сделать сегодня, с причиной для каждого.',
          title: 'Составь план моего дня'
        },
        'summarize-thread': {
          body: 'Сделай краткое резюме этого разговора: принятые решения, открытые вопросы и что будет дальше. Не более 150 слов.',
          title: 'Сделай резюме этой ветки'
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
          body: 'Изучи текущее состояние этого проекта и точно скажи, где мы остановились, что проверено и какой следующий шаг.',
          title: 'Продолжи с того места, где мы остановились'
        },
        'find-open-todos': {
          body: 'Найди в этом проекте TODO, FIXME и незавершённые участки кода, затем ранжируй их по риску, если оставить без внимания.',
          title: 'Найди незакрытые концы'
        },
        'recap-session': {
          body: 'Подведи итог последней сессии по [topic]: что изменилось на диске, что было только заявлено и что ещё требует доказательств.',
          title: 'Подведи итог последней сессии'
        },
        'catch-up-changes': {
          body: 'Покажи, что изменилось в этом репозитории с [date or commit], и отдели изменения поведения от рефакторинга и форматирования.',
          title: 'Измененаш лаьтта'
        },
        'restore-context': {
          body: 'Репозиторийна тӀехь а, ноташ тӀехь а [task]на контекст хӀотта: хӀун дийцуш ву, муха тестдеш ву, а тӀаккха хьалха хӀун хьекъаш ву.',
          title: 'Контекст досха'
        },
        'code-review': {
          body: 'ХӀинца юкха йолу измененаш регрессионш, захабоьллуш йолу край-кейсаш а, йийлабоьллуш йолу тесташ а йиш хьоьжу. Результатш северитийн тӀехь, файлахь а, строкахь а гӀайтха.',
          title: 'Кода ревью'
        },
        'implementation-plan': {
          body: 'Кода тӀехь иш доьлха хӀумма хӀотта: файлаш, измененаш йолу порядок, рискиш а, хӀора гӀалат хӀитийна муха проверяш ву.',
          title: 'Имплементацин план'
        },
        'explain-this': {
          body: 'ХӀун дийцуш ву хӀоьхна а, кхиабоьллуш йолу файлаш а гӀайтха: entry point, датан поток а, аьлча а хӀумма а цхьаьнна а хилла йолу часть а.',
          title: 'Код хӀотта'
        },
        'write-tests': {
          body: 'Иза йийлабоьллуш йолу тесташ язде, цхьа тест а язде, стэгаш хилла йолу фиксан тӀехь хьалха хьекъаш йолу. Царан тӀехь тесташ йойла, результатш гӀайтха.',
          title: 'Йийлабоьллуш йолу тесташ язде'
        },
        'find-bug': {
          body: 'ХӀун долу [symptom] хӀун долу хӀуманах йоллу хьоьжу. Цхьа гипотеза хӀотта, иза захабоьллуш йолу measurement-ан тӀехь проверя, тӀаккха коде измененаш йойла.',
          title: 'Баг хӀотта'
        },
        'tighten-diff': {
          body: 'Иза измененаш дикка йийла, хӀийлабоьллуш йолу проблема реш а йийла. ХӀун йийлабоьллуш йолу хӀумаш а, хӀун долу хӀуманах йоллу хьоьжу.',
          title: 'Дифф дикка йийла'
        },
        'scaffold-feature': {
          body: '[feature] end to end хӀотта: датан модель, entry point, тесташ а, документаци а. ХӀора файлна цӀе язде.',
          title: 'Фича хӀотта'
        },
        'write-readme': {
          body: 'Проектана README язде: хӀун дийцуш ву, муха иза йойла, муха иза проверяш ву, а тӀаккха хӀун долу лимиташ а.',
          title: 'README язде'
        },
        'api-endpoint': {
          body: '[resource]-на endpoint а тӀехяха: route, валидаци, ошибкин кейсаш а, хӀора кейсана тест а. Йоллу паттернш тӀехяха.',
          title: 'Endpoint тӀехяха'
        },
        'ui-component': {
          body: 'Йоллу примитиваш тӀехь [component] хӀотта: loading, empty, error а, full а статаш, клавиатуран доступ а.',
          title: 'UI компонент хӀотта'
        },
        'sample-data': {
          body: '[entity]-на реалистична sample data хӀотта: 20 строха, UI-на захабоьллуш йолу край-кейсаш гӀайтха.',
          title: 'Sample data хӀотта'
        },
        'rename-across': {
          body: 'Ашъ [старое имя] на [новое имя] везде, где оно используется, включая тесты, документацию и конфигурацию. Покажи список до редактирования.',
          title: 'Ашъ по всему коду'
        },
        'extract-function': {
          body: 'Выдели [блок] в отдельную именованную функцию с тестом. Сохрани поведение без изменений и объясни, почему имя выбрано верно.',
          title: 'Выдели функцию'
        },
        'migrate-api': {
          body: 'Переведи [место вызова] на [новый API]. Перечисли все различия в поведении и покрой каждое тестом.',
          title: 'Переведи на новый API'
        },
        'update-deps': {
          body: 'Обнови [зависимость] до самой новой совместимой версии, запусти проверки и сообщи, что сломалось, вместе с диффом, который это исправил.',
          title: 'Обнови зависимости'
        },
        'format-pass': {
          body: 'Запусти форматтер на [путь] отдельным коммитом, чтобы следующее настоящее изменение было читаемым. Докажи, что дифф содержит только форматирование.',
          title: 'Только форматирование'
        },
        'tour-codebase': {
          body: 'Проведи меня по этому коду: пять файлов, которые объясняют больше всего, в правильном порядке, по одному предложению на каждый.',
          title: 'Обзор кода'
        },
        'teach-concept': {
          body: 'Научи меня [понятие], начиная с того, что я уже знаю о [связанная тема], с одним разобранным примером и одной ловушкой.',
          title: 'Объясни мне понятие'
        },
        'trace-dataflow': {
          body: 'Проследи [значение] от входа в систему до места, где оно хранится и отображается. Назови каждый переход по файлу и функции.',
          title: 'Проследи поток данных'
        },
        'quiz-me': {
          body: 'Устрой мне викторину по [тема] из пяти вопросов с нарастающей сложностью, а потом объясни те, где я ошибся.',
          title: 'Викторина'
        },
        'reading-list': {
          body: 'Дай мне короткий список литературы по [тема]: сначала первоисточники, по каждому — что он отвечает и чего не отвечает.',
          title: 'Составь список литературы'
        },
        'profile-hotpath': {
          body: 'Профилируй [путь или функция] и назови три главных затраты с цифрами. Ничего не меняй, пока измерение не повторено.',
          title: 'Профилируй горячий путь'
        },
        'reduce-tokens': {
          body: 'Сократи расход токенов на [запрос] вдвое, не потеряв части, от которых зависит ответ. Покажи, как было и как стало.',
          title: 'Сократи расход токенов'
        },
        'cache-plan': {
          body: 'Спроектируй кэш для [вызов]: ключ, инвалидация, риск устаревания и тест, доказывающий, что устаревшее чтение невозможно.',
          title: 'Добавить кэш'
        },
        'query-tuning': {
          body: '[query]-иза хьӀезал татту та де, план дар а йа ара хьӀежь. Ер план Ӏатту билъял, дар а йе и хьӀежь.',
          title: 'Запрос тӀегуш татту'
        },
        'bundle-size': {
          body: 'Къобал «[bundle]» билъял «[size]» зизара хуьса йиш Ӏатту хьӀежь, хьӀезал Ӏатту хьӀегӀа йе. Размер бахьӀа бахара дар а йе.',
          title: 'Къобал цӀегӀатту'
        },
        'set-tone': {
          body: 'Ӏанчала кӀезал «[tone, e.g. blunt and short]» йезал жъе. Код а коммит инглизийш.',
          title: 'Тон Ӏатту'
        },
        'set-format': {
          body: 'Дар а жъуьгъу зизара, а йизара кӀезал ертту сапал цхьапл. Вступление да, а хъунзара цхьапл да.',
          title: 'Дар а формат Ӏатту'
        },
        'define-boundaries': {
          body: 'Дар проектир ду шъапла хьӀегӀа йе: даим [do this], хьӀезал [do that]. ХьӀегӀа йе, а хьӀезал арихьаре.',
          title: 'Йезал а йезал Ӏатту'
        },
        'remember-context': {
          body: 'Дар а хӀезал контекст йезал хьӀегӀа йе: [fact]. КӀезал сессийш хьӀегӀа йе, а хьӀезал арихьаре.',
          title: 'Дар а контекст хьӀегӀа йе'
        },
        'explain-my-style': {
          body: 'СӀезал хьӀезал хьӀегъуй а манзал хьӀегъуй урӀал пять пункт ала хьӀежь, а йизара дар аз хьӀежь кӀезал Ӏатту хьӀезал Ӏатту.',
          title: 'СӀезал стиль хьӀегъуй'
        },
        'release-checklist': {
          body: 'Релизир чеклист [version] йезал кӀезал хьӀежь: мӀахъу хьӀегъуй, мӀахъу къобал, мӀахъу объявлени, а откат триггер.',
          title: 'Релизир чеклист'
        },
        'migration-plan': {
          body: 'Миграцир план [change] йезал кӀезал хьӀежь: шагӀар багъа, мӀахъу икӀаза хьӀегъуй хьӀезал, а ер этап хьӀегъуй хьӀежь.',
          title: 'Миграцир план'
        },
        'test-plan': {
          body: 'Тест план [feature] йезал кӀезал хьӀежь: мӀахъу кейсӀар, ер тест ер кейс, а кӀезал тест ахьызкӀе хьӀежь.',
          title: 'Тест план'
        },
        'risk-register': {
          body: '[plan] рискӀар сийли, йизара татту а йизара арзар, а ер риск йизара хьӀезал арзар сигнал.',
          title: 'РискӀар регистр'
        },
        'rollback-plan': {
          body: 'Откат план [change] йезал кӀезал хьӀежь: нахьа шагӀар, мӀахъу дата хьӀегъуй хьӀезал, а откат хьӀегъуй хьӀежь.',
          title: 'Откат план'
        },
        'debug-repro': {
          body: 'Создай наименьшее воспроизведение [bug] и покажи, что оно падает. Никаких исправлений, пока воспроизведение не станет надёжным.',
          title: 'Создать воспроизведение'
        },
        'read-stacktrace': {
          body: 'Прочитай этот стек-трейс, назови первый кадр, который принадлежит нам, и скажи, в каком состоянии был код в этот момент.',
          title: 'Прочитать стек-трейс'
        },
        'flaky-test': {
          body: 'Выясни, почему [test] нестабилен: это тайминг, общее состояние или окружение? Приведи доказательства, затем исправь причину.',
          title: 'Укротить нестабильный тест'
        },
        'env-diff': {
          body: 'Сравни окружение, где [thing] работает, с тем, где он падает: версии, пути, переменные окружения, права доступа.',
          title: 'Сравнить окружения'
        },
        'recover-state': {
          body: 'Это состояние сломано: [symptom]. Определи, что ещё цело, сделай резервную копию, затем восстанавливай по одному проверяемому шагу.',
          title: 'Восстановить сломанное состояние'
        }
      }
    }
  },
  statusStack: {
    agents: 'АгентхӀа',
    background: count => `${count} Фон`,
    subagents: count => `${count} Подагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Задачи ${done}/${total}`,
    running: 'Запущен',
    stop: 'Стоп',
    dismiss: 'Отменить',
    exit: code => `Выход ${code}`,
    coding: {
      title: 'Рабочее дерево',
      noBranch: 'Нет ветки',
      detached: 'Отсоединён',
      clean: 'Чистый',
      changed: count => `${count} изменён`,
      ahead: count => `${count} хьалха`,
      behind: count => `${count} тӀаьхьа`,
      review: 'Дикахат',
      close: 'Доккха',
      openChanges: 'Йовшарш уьйха',
      openFile: 'Файль уьйха',
      stage: 'Хьалха',
      unstage: 'Хьалха кхета',
      stageAll: 'Масса stage',
      viewAsTree: 'Дерен санна хао',
      viewAsList: 'Спискан санна хао',
      revert: 'Вергал',
      revertAll: 'Масса вергал',
      revertConfirm: 'ХӀоза файль йовшарш дохка де иза коммитиран состоян вергал доккха? ХӀоза хӀумма а вергал дац.',
      revertAllConfirm: 'Масса йовшарш дохка де файль коммитиран состоян вергал доккха? ХӀоза хӀумма а вергал дац.',
      staged: 'Хьалхала',
      noChanges: 'Йовшарш дац',
      notRepo: 'Git репозиторий дац',
      noDiff: 'Diff хаоялла дац',
      scopeUncommitted: 'Коммитира fats',
      scopeBranch: 'Бранч',
      scopeLastTurn: 'Хьанмаьхна',
      commit: 'Коммит',
      commitAndPush: 'Коммит & Пуш',
      commitPlaceholder: 'Хабар (⌘↵ коммит беха)',
      generateCommitMessage: 'Коммит хабар кхолла',
      stopGenerating: 'Доккха',
      createPr: 'PR кхолла',
      openPr: 'PR уьйха',
      ghMissing: 'GitHub CLI (gh) установка де а, PR-ш уьйхаранна зайтийха',
      agentShip: 'OpenAmer-а PR уьйха йийха',
      agentShipPrompt:
        'Тахана йовшарш дикахат де, цхьа conventional-commit хабаранца коммит бе, бранч push де, а pull request уьйха.',
      newBranch: 'Кхочу бранч',
      branchOffFrom: base => `${base} нахана кхочу бранч`,
      switchTo: branch => `${branch} нахка доккха`,
      switchFailed: branch => `${branch} нахка доккха йийша дац`,
      worktrees: 'Белхан дитташ'
    }
  },
  updates: {
    stages: {
      idle: 'Беркалла... ',
      prepare: 'Беркалла... ',
      fetch: 'Скачияна... ',
      pull: 'Къасташ... ',
      pydeps: 'Йовшарш беха... ',
      update: 'OpenAmer обновха... ',
      rebuild: 'Десктоп апп кхолла... ',
      restart: 'OpenAmer рестарт... ',
      done: 'Обновха заха',
      manual: 'Терминалана тӀехь обновха',
      guiSkew: 'Десктоп апп обновха',
      error: 'Обновха доккха'
    },
    checking: 'Обновхар хаоялла... ',
    checkFailedTitle: 'Обновхар хаоялла дац',
    tryAgain: 'Кхин хао',
    notAvailableTitle: 'Обновхар дац',
    unsupportedMessage: 'OpenAmer-ан хӀоза верси апп-ан аттахь обновха йийша дац.',
    connectionRetry: 'Связь хаоялла, кхин хао.',
    latestBody: 'Хьо latest версинна ву.',
    latestBodyBackend: 'Бэкенд latest версинна ву.',
    allSetTitle: 'Масса заха',
    availableTitle: 'Кхочу обновхар',
    availableBody: 'OpenAmer-ан кхочу верси установка беха.',
    availableTitleBackend: 'Бэкенд обновхар',
    availableBodyBackend: 'Связан OpenAmer бэкендан кхочу верси установка беха.',
    availableBodyNoChangelog: 'Кхочу верси заха. ХӀоза установкан типанна release notes дац.',
    updateNow: 'Обновить сейчас',
    maybeLater: 'Позже',
    moreChanges: count => `+ ${count} дополнительных изменений${count === 1 ? '' : 's'} включено.`,
    manualTitle: 'Обновление через терминал',
    manualBody:
      'Вы установили OpenAmer через командную строку, поэтому обновления тоже выполняются там. Вставьте это в терминал:',
    manualPickedUp: 'OpenAmer загрузит новую версию при следующем запуске.',
    guiSkewTitle: 'Обновите настольное приложение',
    guiSkewBody:
      'Серверная часть обновлена, но пакет этого настольного приложения не изменился. Обновите или переустановите настольное приложение OpenAmer (ваш AppImage / .deb / .rpm), чтобы привести его в соответствие.',
    copy: 'Копия яккха',
    copied: 'Копия яккхина',
    done: 'Кхочушдина',
    applyingBody:
      'OpenAmer карладаккхархо шен кор тӀехь болх дӀабоьду, чекхдаьлча OpenAmer ша юха а дӀаеллалур ду. Карладаккхар дӀахьушшехь хьо ша OpenAmer юха а дӀа ма дӀаелла.',
    applyingBodyBackend:
      'Генерашкара бэкенд карладаккхар дӀахьош ду, тӀаккха юха а дӀататтара ду. OpenAmer ша юха а тӀетатталур ду, бэкенд юха а болх бан доладелча.',
    applyingClose: 'ХӀара кор карладаккхар дӀахьуш дӀакъевлир ду, тӀаккха OpenAmer ша юха а дӀаеллалур ду.',
    errorTitle: 'Карладаккхар чекх ца даьлла',
    errorBody: 'Сагат ца ло — хӀумма а дайна дац. ХӀинца юха а хьажа мегар ду.',
    notNow: 'ХӀинца дац',
    applyStatus: {
      preparing: 'Бэкенд карладаккхар…',
      pulling: 'Бэкенд карладоккхуш ду…',
      restarting: 'Бэкенд карладаккхар тӀеэца юха а дӀататташ…',
      notAvailable: 'ХӀокху бэкендан карладаккхар ца тӀекхо.',
      failed: 'Бэкендан карладаккхар ца хилира.',
      noReturn: 'Бэкенд юха а болх беш ца хилира. Карладаккхар чекх ца далар хила мега — бэкендан хост тӀе хьажа.'
    },
    appErrors: {
      updateLocked:
        'Карладаккхар сацийна: кхин OpenAmer кор йа openamer болх беш терминал хӀокху установка дӀа ца кхоо. Иза дӀакъовла а, юха хьажа.',
      updateFailed: 'Карладаккхар чекх ца делира. Са ца ма гатде — хӀумма а ца дайра. ХӀинца юха хьажа мега.'
    }
  },
  install: {
    stageStates: {
      pending: 'Кхочуш ца деш',
      running: 'ДӀахӀоттуш',
      succeeded: 'Кхочуш дина',
      skipped: 'ТӀехьадитина',
      failed: 'Ца кхиира'
    },
    oneTimeTitle: 'OpenAmer цкъа дӀахӀотто деза',
    unsupportedDesc: platform =>
      `Хьалхара дӀаяхаре автоматически дӀахӀоттор ${platform} тӀехь хӀинца а ца хуьлу. Терминал дӀаел а, лахара команда кхочушъе, цул тӀаьхьа хӀокху приложени юха дӀаел. ТӀаьхьара дӀаяхача хӀара гӀуллакх тӀехьадита.`,
    installCommand: 'Команда дӀадерзар',
    copyCommand: 'Команда дӀаязъяр',
    viewDocs: 'ДӀаяхьалъяран документаци хьажа',
    installTo: 'ДӀаяхьалъе',
    retryAfterRun: 'Со цуьнан хьалха дӀаяздаь — хьалхарчу юкъахь кхоьлла',
    setupChoiceTitle: 'OpenAmer Desktop шен йолуш кхолла',
    setupChoiceDesc:
      'ХӀара приложение хьалхадаьккха OpenAmer шлюзца юкъаметтиг кхолла, я OpenAmer хӀокху компьютера тӀе локальни хьалха дӀаязде.',
    connectExistingTitle: 'Хьалхадаьккха OpenAmer-ца юкъаметтиг кхолла',
    connectExistingShort: 'Хьалхадаьккхачаца юкъаметтиг кхолла',
    connectExistingDesc:
      'Сесси токен я браузерца аутентификаци ларйина, жима бэкенд лелабе. Локальни дӀаяздар ца дӀало.',
    installLocalTitle: 'OpenAmer локальни дӀаязде',
    installLocalDesc:
      'OpenAmer хӀоттаде, цуьнан Python чохь дар дӀаэцна хьалхадаьккха, бэкенд хӀокху компьютера тӀе лелабе.',
    localStartUnavailable: 'Локалан установка долалуш ца хилира. OpenAmer Десктоп йуха а доладе, тӀаккха йуха а хьажа.',
    remoteSetupTitle: 'Хьалха долчу OpenAmer тӀе хӀотта',
    remoteSetupDesc: 'Шен гейтвейн URL язъе. OpenAmer Десктопс талла, токен йа браузер чухула чугӀор хьашт дуй.',
    remoteUrlTitle: 'Гейтвейн URL',
    remoteUrlDesc: 'OpenAmer гейтвейн базовый URL леладе, дистанцехь болуш https:// тӀетухуш.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Гейтвейн аутентификаци таллаш...',
    probeError: 'И OpenAmer гейтвей тӀекхача ца делира.',
    identityProvider: 'хьан идентификацин провайдер',
    authTitle: 'Аутентификаци',
    authNeedsOauth: provider => `ХӀокху гейтвей таллале, ${provider} чухула чугӀо.`,
    authSignedIn: 'Браузер чухула чугӀор чекхйаьлла.',
    connected: 'Созахана',
    signIn: 'Лаха',
    signInWith: provider => `Лаха ${provider} витахь`,
    enterUrlFirst: 'Хьалха gateway URL яздита',
    signInIncomplete: 'Лахана йолу виндo authentication захана хьалха захана',
    tokenTitle: 'Сессии токен',
    tokenDesc: 'Remote gateway .env файлехь йолу сессии токен ахка',
    pasteSessionToken: 'Сессии токен ахка',
    incompleteSignInTest: 'ХӀоза OAuth-gated gateway тест дита хьалха лаха',
    incompleteTokenTest: 'ХӀоза gateway тест дита хьалха сессии токен яздита',
    testConnection: 'Созахана тест ди',
    testSucceeded: (baseUrl, version) => `Созахана ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Применить а, созахана а',
    backToSetup: 'ТӀаьхьа',
    failedTitle: 'Инсталлация захана',
    settingUpTitle: 'OpenAmer Agent установка',
    finishingTitle: 'ТӀаьхьадола',
    failedDesc:
      'Инсталлацийн цхьигӀа хьекъ захана. Windows-хь, хӀоза OpenAmer CLI я desktop instance кхин цхьигӀа лаьтташ хилла нахана хьалха захана. OpenAmer-ан амаса захана йолу instances захадита, тӀаьхьа хьаьжъя. Хьалха йолу детали я desktop log хьаьжъя',
    activeDesc:
      'ХӀоза цхьа жога йолу установка. OpenAmer installer-а dependencies downloads дийтуш ю а, хьан машина конфигурира дийтуш ю. ТӀаьхьа лахачар хӀоза хьекъ захадита',
    progress: (completed, total) => `${completed} из ${total} шагов завершено`,
    currentStage: stage => ` -- хӀинца: ${stage}`,
    fetchingManifest: 'Installer manifest хьоьжуш...',
    error: 'ГӀалат',
    hideOutput: 'Installer output захадита',
    showOutput: 'Installer output гӀайдина',
    lines: count => `${count} могӀа${count === 1 ? '' : 's'}`,
    noOutput: 'Output хӀинца яц',
    cancelling: 'Захадита...',
    cancelInstall: 'Инсталлация захадита',
    transcriptSaved: 'Full transcript сахрана',
    copiedOutput: 'Копирана!',
    copyOutput: 'Output копира',
    reloadRetry: 'Перезагрузить а, хьаьжъя а'
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent установка дита',
    headerDesc: 'Чат дита хьалха model provider созаха',
    preparingInstall: 'OpenAmer инсталлация захадита. ХӀоза цхьа минот захана',
    starting: 'OpenAmer баьлла...',
    lookingUpProviders: 'Providers хьоьжуш...',
    collapse: 'Захадита',
    otherProviders: 'Кхин providers',
    haveApiKey: 'Сан API key ю',
    chooseLater: 'Provider тӀаьхьа заха',
    recommended: 'Рекомендована',
    connected: 'Созахана',
    featuredPitch: 'Цхьа подписка, 300+ frontier models — OpenAmer лахана рекомендована йолу нера',
    fireworksPitch: 'Прямой модель API — Fireworks-hosted frontier модели',
    openRouterPitch: 'Цхьа key, шеран модели — стандартна выбор',
    apiKeyOptions: {
      fireworks: {
        short: 'прямой модель API',
        description: 'Fireworks AI-а hosted йолу моделина direct access'
      },
      openrouter: {
        short: 'цхьа key, дукха модели',
        description: 'Цхьа key-ах шеран модели. Къоьлла инсталлацийн стандартна выбор'
      },
      openai: {
        short: 'GPT-class модели',
        description: 'OpenAI моделина direct access'
      },
      gemini: {
        short: 'Gemini модели',
        description: 'Google Gemini моделина direct access'
      },
      xai: {
        short: 'Grok модели',
        description: 'xAI Grok моделина direct access'
      },
      local: {
        short: 'сам-хост',
        description: 'OpenAmer-а local я self-hosted OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, etc) созаха'
      }
    },
    backToSignIn: 'Лахана тӀаьхьа',
    getKey: 'Key хьекъя',
    replaceCurrent: 'ХӀинца йолу стоимость хийца',
    pasteApiKey: 'API key ахка',
    localApiKeyPlaceholder: 'API ключ (лаамехь — эндпоинтна иза оьшуш делахь бен)',
    couldNotSave: 'Креденшел дӀаяздан ца деара.',
    connecting: 'ЗӀе лацар',
    update: 'Карладаккха',
    flowSubtitles: {
      pkce: 'Чувалархьама хьан браузер схьадоьлла, тӀаккха кхузахь дӀахьо.',
      device_code: 'Хьан браузерехь талламан агӀо схьадоьлла — OpenAmer автоматически тӀекхета',
      external: 'Хьан терминалехь цкъа чувала, тӀаккха дийцаре юхавола'
    },
    startingSignIn: provider => `ДӀаяхьа долуш хьажа ${provider}...`,
    verifyingCode: provider => `Хьан код ${provider}ца тӀечӀагӀдо...`,
    connectedProvider: provider => `${provider} дӀайолла`,
    connectedPicking: provider => `${provider} дӀайолла. Йозанан модель ларъеш...`,
    signInFailed: 'ДӀаяхьа хьажа йоцу. Хьажар хьажа.',
    pickDifferentProvider: 'Кхин йолу провайдер харжа',
    signInWith: provider => `${provider}ца дӀаяхьа`,
    openedBrowser: provider => `Тхуна хьан браузера чу ${provider} дӀаелла.`,
    authorizeThere: 'Цуьна OpenAmer тӀечӀагӀде.',
    copyAuthCode: 'Авторизацин код копи ян, тӀаккха кхузахь дӀа язде.',
    pasteAuthCode: 'Авторизацин код дӀа язде',
    reopenAuthPage: 'Авторизацин агӀо кхин азхьа',
    autoBrowser: provider =>
      `Тхо браузерехь ${provider} хилира. Цуьйре OpenAmer авторизаци йе, цхьаьга а копир йеша йиш я паста йеша йиш дац — хьо автоматически соединир хир ву`,
    reopenSignInPage: 'Вуошар йешар-страница кхузе хилира',
    waitingAuthorize: 'Авторизаци йеша йиш ю...',
    externalPending: provider =>
      `${provider} шен CLI через вуошар йешар йе. ХӀокху команда терминалехь е, тӀаьхьена кхузая «Со вуошар йешар йира» хаьжъа:`,
    signedIn: 'Со вуошар йешар йира',
    deviceCodeOpened: provider => `Тхо браузерехь ${provider} хилира. Цуьйре хӀокху код е:`,
    reopenVerification: 'Верификаци-страница кхузе хилира',
    copy: 'Копир',
    defaultModel: 'Стандарт модель',
    freeTier: 'Бесплатный уровень',
    pro: 'Про',
    free: 'Бесплатно',
    price: (input, output) => `${input} чу / ${output} ара Мток тӀе`,
    change: 'Хийца',
    startChatting: 'ДӀадоладе',
    docs: provider => `${provider} документаш`
  },
  modelPicker: {
    title: 'Модель хийца',
    current: 'карара:',
    unknown: '(хууш доцу)',
    search: 'Провайдераш а, моделаш а лакха...',
    noModels: 'Моделаш ца карийна.',
    addProvider: 'Провайдер тӀетоха',
    loadFailed: 'Моделаш чудовла ца тарделира.',
    noAuthenticatedProviders: 'Аутентификаци йина провайдераш бац.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделашна OpenAmer тӀеэцна абонемент оьшу.',
    free: 'Маьрша',
    freeTier: 'Маьрша тӀегӀа',
    priceTitle: 'Миллион токенна чухоаран / арадаларан мах',
    wasPrice: 'хилла'
  },
  modelVisibility: {
    title: 'Моделаш',
    search: 'Моделаш лоха',
    noAuthenticatedProviders: 'Аутентификаци йина провайдераш яц.',
    addProvider: 'Провайдер тӀетоха…'
  },
  shell: {
    windowControls: 'Кора куьйгалла',
    paneControls: 'Панелан куьйгалла',
    appControls: 'Апп урхалла',
    modelMenu: {
      search: 'Моделаш лахар',
      noModels: 'Моделаш ца карийна',
      editModels: 'Моделаш хийцар…',
      refreshModels: 'Моделаш карлаяхкар',
      fast: 'Сиха'
    },
    modelOptions: {
      noOptions: 'ХӀокху моделан опцеш яц',
      options: 'Опцеш',
      thinking: 'Ойлаяр',
      fast: 'Сиха',
      effort: 'Къахьегам',
      minimal: 'Минимальни',
      low: 'Лоха',
      medium: 'Юкъара',
      high: 'Лекха',
      xhigh: 'ТӀех лекха',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Моделан опци карладаккхар ца хилира',
      fastFailed: 'Сиха режим карладаккхар ца хилира'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'ТӀекхетта',
      connecting: 'ТӀекхеташ',
      offline: 'Офлайн',
      inferenceReady: 'Инференс кийча',
      inferenceNotReady: 'Инференс кийча дац',
      checkingInference: 'Инференс таллар',
      disconnected: 'ДӀакъастина',
      openSystem: 'Системан панель дӀаелла',
      connection: label => `ЗӀе: ${label}`,
      recentActivity: 'ТӀаьхьара активность',
      viewAllLogs: 'Дерриге логаш хьажа →',
      messagingPlatforms: 'Хаамаш дӀасахьадо платформаш'
    },
    approvalMode: {
      title: 'Бакъдаран режим',
      ariaLabel: mode => `Бакъдаран режим: ${mode}`,
      manual: 'Куьйга',
      manualDescription: 'Дикало хьалха Approval беха',
      smart: 'Хьекъале',
      smartDescription: 'Автоматически дикало хьоьжуш, беха йиш йаш',
      off: 'Выккхи',
      offDescription: 'Approval беха йийш дикало де'
    },
    statusbar: {
      unknown: 'хьалха хьалха',
      restart: 'рестарт',
      update: 'обновление',
      updateInProgress: 'Обновление лаьтта',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} тӀаьхьа ${branch}`,
      desktopVersion: version => `OpenAmer дашбор v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Хьалха: ${host}`,
      connectionCloud: host => `Болх: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-агара ${host} вуллуш — уьйаха управлениена`,
      connectionSshTooltip: host => `SSH-агара ${host} вуллуш — уьйаха управлениена`,
      connectionRemoteTooltip: host => `Remote backend ${host} вуллуш — уьйаха управлениена`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `къеп ${branch}`,
      closeCommandCenter: 'Command Center доккха',
      openCommandCenter: 'Command Center уьйаха',
      showTerminal: 'Терминал гойта',
      hideTerminal: 'Терминал доккха',
      gateway: 'Гейтвей',
      gatewayReady: 'сойтуш',
      gatewayNeedsSetup: 'настройка еза',
      gatewayChecking: 'хьоьжуш',
      gatewayConnecting: 'белхаш',
      gatewayOffline: 'оффлайн',
      gatewayRestarting: 'рестарт лаьтта…',
      gatewayTitle: 'OpenAmer inference gateway статус',
      agents: 'Агенташ',
      closeAgents: 'Агенташ доккха',
      openAgents: 'Агенташ уьйаха',
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} гӀелла`,
      running: count => `${count} болх беш`,
      cron: 'Крон',
      openCron: 'Cron jobs уьйаха',
      webhooks: 'Вебхукаш',
      openWebhooks: 'Webhooks уьйаха',
      starmap: 'Дагалецаран граф',
      openStarmap: 'Memory graph уьйаха',
      turnRunning: 'Латта',
      currentTurnElapsed: 'Хьалха йолчу ходуш йолчу хилла',
      contextUsage: 'Контекста химбала',
      contextUsagePanel: {
        categories: {
          conversation: 'Къамел',
          mcp: 'MCP',
          memory: 'Дагалецам',
          rules: 'Правила',
          skills: 'Хьуьнарш',
          subagent_definitions: 'Subagent дефиниции',
          system_prompt: 'Системин тӀедиллар',
          tool_definitions: 'Tool дефиниции'
        },
        empty: 'Контекста данные дац',
        loading: 'Декъадалар чуйозуш…',
        percentFull: percent => `${percent}% Юьззина`,
        title: 'Контекста химбала',
        tokenSummary: (used, max) => `${used} / ${max} Токенаш`
      },
      openContextUsage: 'Контекста химбала breakdown уьйаха',
      session: 'Сесси',
      runtimeSessionElapsed: 'Runtime session хилла',
      yoloOn: 'YOLO включено — опасные команды авто-approve беха. Выккхаранна уьйаха. Shift+click глобально',
      yoloOff: 'YOLO выккхи — опасные команды авто-approve бехаранна уьйаха. Shift+click глобально',
      modelNone: 'йоцу',
      noModel: 'модель йоцу',
      switchModel: 'Модель хийца',
      openModelPicker: 'Модель picker уьйаха',
      modelPinned: 'хьуна закрепен; кхин чаташ Settings default-агара иза химбала',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Правый sidebar',
    panelsAria: 'Правый sidebar панелаш',
    files: 'Файловая система',
    terminal: 'Терминал',
    noFolderSelected: 'Папка йоцу',
    changeCwdTitle: 'Рабочая директория хийца',
    remotePickerTitle: 'Геннара папка харжар',
    remotePickerDescription: 'Зӏаьндина бэкендехь папкаш хьажа.',
    remotePickerSelect: 'Каталог харжа',
    folderTip: cwd => `${cwd} — папка хийца тӀетаӀа`,
    openFolder: 'Каталог дӀаелла',
    refreshTree: 'ДиттӀ карладаккха',
    collapseAll: 'Массо каталогаш дӀачӀагӀда',
    previewUnavailable: 'Хьалхара хьажар тӀекхочуш дац',
    couldNotPreview: path => `${path} превью янъаш дац`,
    noProjectTitle: 'Проект яц',
    noProjectBody: 'Проект дӀаелла: цуьнан файлашка хьажа а, хийцамашка хьажа а',
    noProjectOpen: 'Проект дӀаелла яц',
    noDiffs: 'Башхаллаш яц',
    unreadableTitle: 'Деша ца ло',
    unreadableBody: error => `ХӀара папка йеша ца хилира (${error}).`,
    emptyTitle: 'Йоьсса',
    emptyBody: 'ХӀара папка йоьсса ю.',
    treeErrorTitle: 'Диттан гӀалат',
    treeErrorBody: 'Файлийн дитто хӀара папка гайтарехь гӀалат хилира.',
    tryAgain: 'Юха гӀоьрта',
    loadingTree: 'Файлийн дитт чуйоьду',
    loadingFiles: 'Файлаш чуйоьду',
    terminalHide: 'Терминал къайлайаккха',
    terminalsAria: 'Терминалаш',
    terminalNew: 'Керла терминал',
    terminalCloseOthers: 'Кхин дерг дӀачӀагӀа',
    terminalCloseAll: 'Дерриг дӀачӀагӀде',
    addToChat: 'Чатна тӀетоха'
  },
  preview: {
    tab: 'Хьалха хьажар',
    closeTab: label => `ДӀачӀагӀде ${label}`,
    closeOthers: 'Кхиндерш дӀачӀагӀде',
    closeToRight: 'Аьтту агӀора дӀачӀагӀде',
    closeAll: 'Дерриг дӀачӀагӀде',
    closePane: 'Хьалха хьажаран панель дӀачӀагӀде',
    loading: 'Хьалха хьажар чуйоккхуш...',
    unavailable: 'Хьалха хьажар тӀекхочуш яц',
    opening: 'ДӀадоьллуш...',
    hide: 'Къовла',
    openPreview: 'Хьалха хьажа',
    openInBrowser: 'Браузерехь хьае',
    linkHint: '⌘/Ctrl тӀетаӀе — хьалха хьажаран панель',
    sourceLineTitle: 'ТӀетаӀе — харжа · Shift-тӀетаӀе — шорде · композере схьаоза',
    source: 'ХЬОСТ',
    renderedPreview: 'ХЬАЛХА ХЬАЖАР',
    diff: 'БАШХАЛЛА',
    unknownSize: 'Барам ца хаьа',
    binaryTitle: 'ХӀара бинаран файл санна хета',
    binaryBody: label => `${label} хьалха хьажар деш деша ца ло текст гайта тарло.`,
    largeTitle: 'ХӀара файл доккха ду',
    largeBody: (label, size) => `${label} — ${size}. OpenAmer хьалхара 512 КБ бен гойтур бац.`,
    previewAnyway: 'Аьтту боца а хьалха хьажа',
    truncated: 'Гойту хьалхара 512 КБ.',
    noInlineTitle: 'Нет встроенного превью',
    noInlineBody: mimeType => `${mimeType || 'This file type'} контекст санна тӀеттӀа тоха мегар ду.`,
    edit: 'Править',
    editing: 'Редактирование',
    unsavedChanges: 'Несохранённые изменения',
    saveFailed: message => `Ӏалашдан ца хилира: ${message}`,
    diskChangedTitle: 'Файл изменён на диске',
    diskChangedBody: 'Файл изменён с момента открытия. Перезаписать, или отменить изменения и перезагрузить?',
    overwrite: 'Перезаписать',
    discardReload: 'Отменить и перезагрузить',
    console: {
      deselect: 'Снять выделение',
      select: 'Выбрать',
      copyFailed: 'Не удалось скопировать вывод консоли',
      copyEntry: 'Копировать эту запись',
      sendEntry: 'Отправить эту запись в чат',
      messages: count => `${count} консолан хаамаш`,
      resize: 'Изменить размер консоли превью',
      title: 'Консоль превью',
      selected: count => `${count} къаьстина`,
      sendToChat: 'Отправить в чат',
      copySelected: 'Копировать выбранное в буфер',
      copyAll: 'Копировать всё в буфер',
      copy: 'Копировать',
      clear: 'Очистить',
      empty: 'Консолан хаамаш хӀинца а бац.',
      promptHeader: 'Консолан хьалха хьажар:',
      sentTitle: 'Чатна дахийтина',
      sentMessage: count => `${count} логан дӀаяздар ${count === 1 ? 'y' : 'ies'} композерна тӀетоьхна`
    },
    web: {
      appFailedToBoot: 'Хьалха хьажаран приложени йолаел ца хилира',
      serverNotFound: 'Сервер ца карийна',
      failedToLoad: 'Хьалха хьажар чуяккха ца хилира',
      tryAgain: 'Кхин а хьажа',
      restarting: 'OpenAmer юха а болалуш бу...',
      askRestart: 'OpenAmer тӀедеха, сервер юха а болабе',
      lookingRestart: taskId => `OpenAmer юха а боло хьалха хьажаран сервер лохуш бу (${taskId})`,
      restartingTitle: 'Хьалха хьажаран сервер юха а болалуш бу',
      restartingMessage: 'OpenAmer фонера болх беш бу. Прогресс хьажа хьалха хьажаран консол чохь.',
      startRestartFailed: message => `Сервер юха а болабар ца хилира: ${message}`,
      restartFailed: 'Сервер юха а болабар ца хилира',
      hideConsole: 'Хьалха хьажаран консол дӀахьулде',
      showConsole: 'Хьалха хьажаран консол гайта',
      hideDevTools: 'Хьалха хьажаран ДевТулс дӀахьулде',
      openDevTools: 'ДӀаелла хьалха хьажаран гӀирсаш',
      finishedRestarting: message =>
        `OpenAmer чекхдаьккхира хьалха хьажаран сервер юхатасар${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Сервер юхатасар ца хилира: ${message}`,
      unknownError: 'ца девза гӀалат',
      restartedTitle: 'Хьалха хьажаран сервер юхатасар',
      reloadingNow: 'ХӀинца хьалха хьажар юхайоккхуш ду.',
      restartFailedTitle: 'Хьалха хьажар юхатасар ца хилира',
      restartFailedMessage: 'OpenAmer сервер юхатасар ца хилира.',
      stillWorking:
        'OpenAmer хӀинца а болх беш ду, амма юхатасаран жам ца кхаьчна. Серверан команда хьалхара планехь лелаш хила мега.',
      workspaceReloading: 'Болхбаран меттиг хийцаелла, хьалха хьажар юхайоккху',
      fileChanged: url => `Файл хийцаелла, хьалха хьажар юхайоккху: ${url}`,
      filesChanged: (count, url) => `${count} файлийн хийцамаш, хьалха хьажар юхайоккху: ${url}`,
      watchFailed: message => `Хьалха хьажа файл ларбан йиш яцар: ${message}`,
      moduleMimeDescription:
        'Модуль сценарийн гӀирсаш цхьаьнакхетар я къахьегам хиларан тип чӀогӀа йоцу йолу гӀирсашца дӀаяхьийна ду. Цо гуш хилар, статик файл сервер Vite/React приложени дӀахӀотто, проекта дев-серверместа.',
      loadFailedConsole: (code, message) => `ДӀаяларан гӀалат${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Хьалха хьажаран агӀонага кхача йиш яцар.',
      openTarget: url => `ДӀахьажа ${url}`,
      fallbackTitle: 'Хьалха хьажа'
    }
  },
  zones: {
    showHeader: 'Куьйгалхочун хьажо',
    hideHeader: 'Куьйгалхочун хьажа къайладаккха',
    minimize: 'КӀезигдаккха',
    restore: 'Юхадаккха',
    closeRunningTitle: 'ДӀахьоьжу вкладка йоьккхуш дуй?',
    closeRunningBody:
      'ХӀокху чат дӀахьоьжу я хьан жоп лоьху. Вкладка йоьккхуш, иза къайладоккху — сессин болх дӀахӀотта, цунна кӀирахьан панела чуьра юха кхачар йиш ю.',
    closeRunningConfirm: 'Таб дохкало',
    closeOthers: 'Кхин шора дохкало',
    closeToRight: 'Ьаьхъа дохкало',
    closeAll: 'Масса дохкало',
    newSessionTab: 'Нохь сессин таб',
    split: dir => `Къаста ${dir}`,
    move: dir => `Схьиккха ${dir}`,
    dirUp: 'яьхъа',
    dirDown: 'хаттар',
    dirLeft: 'кӀаьгIа',
    dirRight: 'ьуьхъа',
    pluginDisabled: pluginId => `Плагин "${pluginId}" выста`,
    pluginDisabledBody: 'Сеттингаш → Плагинахь цуьна кхуза хьалха',
    missingPane: paneId => `йоьхна панель: ${paneId}`,
    editTitle: 'Лайауташ',
    editHint: 'Лайаут хаста, я панелаш зонаш нахти. Зонан нахти-клик деш къаста',
    reset: 'Юхадан',
    templates: 'Шаблонаш',
    custom: 'Шен',
    newGridLayout: 'Нохь грид лайаут',
    saveCurrentAs: 'Тахана йолу гIодала шаблон хиласа',
    nameLayoutPlaceholder: 'ХӀокху лайаута цӀе...',
    deletePreset: name => `Иза бехка ${name}`,
    zoneEditorTitle: 'Зонан редактор',
    editorHintPre: 'клик деш къаста · ',
    editorHintPost: 'линия тIаьхьелало · зонаш нахти йоьхкало уьш йуьйхало · обьекташ нахти йоьхкало стокалало',
    templateColumns: 'Колоннаш',
    templateRows: 'Рядаш',
    templateGrid: 'Грид',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Уьйха ${count} зонаш`,
    customZoneName: count => `Специфика ${count}-зона`,
    layoutNamePlaceholder: fallback => `Лайаута цӀе (${fallback})`,
    saveApply: 'Сайт & примени',
    notExpressible: 'хӀокху гIодала interlocking (pinwheel) йу — кхин а къасташ хила йиш яц',
    zoneCount: count => `${count} зонаш`
  },
  assistant: {
    thread: {
      loadingSession: 'Сесси loading',
      showEarlier: 'Хьалха йолу хаамашка show',
      loadingResponse: 'OpenAmer жоьхка loading',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Шоьшалла',
      today: time => `Тахана, ${time}`,
      yesterday: time => `Къоьлха, ${time}`,
      copy: 'Копия',
      refresh: 'Рефреш',
      moreActions: 'Кхин действи',
      branchNewChat: 'Нохь чате branch',
      dismissError: 'Ошибка дохкало',
      readAloudFailed: 'Возвонна оьхку не хьажоьлла',
      preparingAudio: 'Аудио preparing...',
      stopReading: 'Дохкало read',
      readAloud: 'Возвонна оьхку',
      editMessage: 'Хаама edit',
      expandMessage: 'Хаама expand',
      scrollToBottom: 'Скролл bottom',
      stop: 'Саца',
      restorePrevious: 'Хьалха йолу checkpoint restore',
      restoreCheckpoint: 'Checkpoint restore',
      restoreFromHere: 'Checkpoint restore — хӀокху prompt-а тIаьхьела',
      restoreTitle: 'ХӀокху checkpoint-а restore?',
      restoreBody: 'ХӀокху prompt-а тIаьхьела йолу масса хаамашка бехкало, а prompt-а тIаьхьела',
      restoreConfirm: 'Восстанови & цӀанан запуск',
      restoreNext: 'Next checkpoint restore',
      goForward: 'Forward',
      sendEdited: 'Edit-йеза хаама send',
      attachingFile: 'ХӀатӀа…'
    },
    approval: {
      gatewayDisconnected: 'ХабгӀе OpenAmer тӀе хӀатӀан',
      sendFailed: 'ӀаӀшил шатӀа дарбӀэнын жапке',
      run: 'ИскӀе',
      command: 'Команда',
      moreOptions: 'ДарбӀэнын зилӀа вариант',
      allowSession: 'ӀечӀа сессия тӀе дарбӀэ',
      alwaysAllowMenu: 'Теку хӀатӀ дарбӀэ…',
      jumpToApproval: 'ДарбӀэ кӀэрӀщ',
      reject: 'Йиса',
      alwaysTitle: 'Теку хӀатӀ дарбӀэ команда?',
      alwaysDescription: pattern =>
        `Шиъи «${pattern}» шун цхьаьна а цоьгара а цоьгара а аьлчу луьйрашках (allowlist) (~/.openamer/config.yaml) догӀу. OpenAmer цуьйра командаш сангах а цхьаьна а аьллуш хир дац — хӀанза я цуьнан хьалха.`,
      alwaysAllow: 'Даим бакъде'
    },
    clarify: {
      notReady: 'Кхетам бан дехар кечъелла дац',
      gatewayDisconnected: 'OpenAmer шлюз тоьхна яц',
      sendFailed: 'Кхетам бан жоп дӀаяхийтина ца хилира',
      loadingQuestion: 'Хаттар чуйоккхуш…',
      other: 'Кхин (хьайн жоп язде)',
      placeholder: 'Хьайн жоп язде…',
      skip: 'ТӀехвела',
      skipped: 'ТӀехвелла',
      continueLabel: 'Кхин дӀа',
      lateAnswer: (question, choice) => `Лаьцна: "${question}" — сан жоп: ${choice}`,
      lateAnswerTip: 'ХӀара жоп тӀаьхьара хаам санна кечде',
      lateAnswerHint: 'ХӀара дехар кхин ца сатуьйсу. Иза тӀаьхьара хаам санна кечйан опци харжа.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Код копиян',
      renderingImage: 'Суьрт гайтар',
      copyOutput: 'Арадалар копиян',
      copyCommand: 'Команда копиян',
      copyContent: 'Чулацам копиян',
      copyUrl: 'URL копиян',
      copyResults: 'ЖамӀаш копиян',
      copyQuery: 'Дехар копиян',
      copyFile: 'Файл копиян',
      copyPath: 'Некъ копиян',
      outputAlt: 'ГӀирсан арадалар',
      rawResponse: 'Ӏуьйра жоп',
      copyActivity: 'Болам копиян',
      recoveredOne: '1 гӀалат дина кӀалхам тӀаьхьа меттахӀоттира',
      recoveredMany: count => `${count} гӀалат дина кӀалхамаш тӀаьхьа меттахӀоттира`,
      failedOne: '1 кӀалхам гӀалат дина',
      failedMany: count => `${count} кӀалхамаш гӀалат дина`,
      statusRunning: 'Болхбеш',
      statusError: 'ГӀалат',
      statusRecovered: 'МеттахӀоттира',
      statusDone: 'Кхочушдина',
      actions: {
        read: 'Доьшна',
        reading: 'Дешуш',
        opened: 'Схьадиллина',
        opening: 'Схьадоьллуш',
        failedToOpen: 'Схьадилла ца хилира',
        searched: 'Лаьхкина',
        searching: 'Лоьхуш',
        ran: 'Кхочушдира',
        running: 'Кхочушдеш',
        ranCode: 'Код кхочушдира',
        runningCode: 'Скрипт кхочушъяр'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Кхочушдеш ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Кхочушдеш ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Кликнутый элемент страницы',
          pending: 'Кликание элемента страницы',
          pendingAction: 'Кликание'
        },
        browser_fill: {
          done: 'Заполненное поле формы',
          pending: 'Заполнение поля формы',
          pendingAction: 'Заполнение'
        },
        browser_navigate: {
          done: 'Открыта страница',
          pending: 'Открытие страницы',
          pendingAction: 'Открытие'
        },
        browser_snapshot: {
          done: 'Снимок страницы захвачен',
          pending: 'Захват снимка страницы',
          pendingAction: 'Захват'
        },
        browser_take_screenshot: {
          done: 'Скриншот захвачен',
          pending: 'Захват скриншота',
          pendingAction: 'Захват'
        },
        browser_type: {
          done: 'Текст введён на странице',
          pending: 'Ввод текста на странице',
          pendingAction: 'Ввод'
        },
        clarify: {
          done: 'Спросил вопрос',
          pending: 'Суьйла хьо',
          pendingAction: 'Суьйла'
        },
        cronjob: {
          done: 'Крон-джоб',
          pending: 'Крон-джоб къобал',
          pendingAction: 'Къобал'
        },
        edit_file: {
          done: 'Бил къайла',
          pending: 'Бил къайла',
          pendingAction: 'Къайла'
        },
        execute_code: {
          done: 'Код къайла',
          pending: 'Скрипт',
          pendingAction: 'Скрипт'
        },
        image_generate: {
          done: 'Картин къайла',
          pending: 'Картин къайла',
          pendingAction: 'Къайла'
        },
        list_files: {
          done: 'Бил къобал',
          pending: 'Бил къобал',
          pendingAction: 'Къобал'
        },
        patch: {
          done: 'Бил патч къайла',
          pending: 'Бил патч къайла',
          pendingAction: 'Патч къайла'
        },
        read_file: {
          done: 'Файл деша',
          pending: 'Файл деш',
          pendingAction: 'Деш'
        },
        search_files: {
          done: 'Файлаш лоьхна',
          pending: 'Файлаш лоьхуш',
          pendingAction: 'Лоьхуш'
        },
        session_search_recall: {
          done: 'Сессин истори лоьхна',
          pending: 'Сессин истори лоьхуш',
          pendingAction: 'Лоьхуш'
        },
        terminal: {
          done: 'Команда кхочушйина',
          pending: 'Команда кхочушйеш',
          pendingAction: 'Кхочушйеш'
        },
        todo: {
          done: 'Дагахьдерш карладаьхна',
          pending: 'Дагахьдерш карладохуш',
          pendingAction: 'Карладохуш'
        },
        vision_analyze: {
          done: 'Сурт таллам бина',
          pending: 'Сурт таллам беш',
          pendingAction: 'Таллам беш'
        },
        web_extract: {
          done: 'Веб-агӀо дешна',
          pending: 'Веб-агӀо деш',
          pendingAction: 'Деш'
        },
        web_search: {
          done: 'Веб-гӀирс лехна',
          pending: 'Веб-гӀирс лоьху',
          pendingAction: 'Лоьху'
        },
        write_file: {
          done: 'Файл хийцина',
          pending: 'Файл хийцош',
          pendingAction: 'Хийцош'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюз тӀехӀоттина дац',
    sudoSendFailed: 'судо пароль дахьийта ца хилира',
    secretSendFailed: 'Къайла дахьийта ца хилира',
    sudoTitle: 'Администраторан пароль',
    sudoDesc:
      'OpenAmer-на хьан судо пароль оьшу привилеги йолу команда кхочушъян. Иза хьан меттигера агенте бен ца дӀахьо.',
    sudoPlaceholder: 'судо пароль',
    secretTitle: 'Къайла хӀума оьшу',
    secretDesc: 'OpenAmer-на кхин дӀа болх бан хьашт оьшу.',
    secretPlaceholder: 'Къайла маьӀна'
  },
  desktop: {
    audioReadFailed: 'ДӀаяздина аудио деша ца тарделира.',
    sessionUnavailable: 'Сесси тӀекхочуш яц.',
    createSessionFailed: 'Керла сесси кхолла ца тарделира.',
    promptFailed: 'Дехар чекх ца делира.',
    providerCredentialRequired: 'Хьан хьалхара хаам дӀабахале провайдеран хьашт тӀетоха.',
    emptySlashCommand: 'Йоьсса слэш-команда',
    desktopCommands: 'Десктопан командаш',
    skillCommandsAvailable: count => `${count} говзаллин командаш тӀекхочуш ю.`,
    warningLine: message => `гӀорг: ${message}`,
    yoloArmed: 'YOLO хӀокху чатехь хьаьттина',
    yoloOff: 'YOLO дӀаяьккхина',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} хӀокху сессехь`,
    yoloTitle: 'Цкъа бен ца веха',
    yoloToggleFailed: 'YOLO хийца ца таро',
    profileStatus: current =>
      `Профиль: ${current}. Кхечу профилехь чат схьабилла /profile <name> йа «Керла сесси» харжаран гӀирс леладе.`,
    unknownProfile: 'Девзаш доцу профиль',
    noProfileNamed: (target, available) => `«${target}» цӀе йолу профиль яц. ТӀекхочуш: ${available}`,
    newChatsProfile: name => `Керла чаташ ${name} профиль леладора.`,
    setProfileFailed: 'Профиль хӀотто ца даьлла',
    sttDisabled: 'Къамел йозане даккхар настройкашкахь дӀаяьккхина ду.',
    stopFailed: 'Совцор ца хилира',
    regenerateFailed: 'Юха кхоллар ца хилира',
    editFailed: 'Хийцар ца хилира',
    resumeFailed: 'Карладаккхар ца хилира',
    resumeStrandedTitle: 'ХӀара сесси чуяккха ца таро',
    resumeStrandedBody:
      'ХӀокху сессица зӀе ца хилира, автоматикан юхагӀоьртарш а сацийра. Гейтвей болх беш дуй хьажа, тӀаккха юха гӀоьрта.',
    resumeRetry: 'Юха гӀоьрта',
    nothingToBranch: 'ГӀад бан хӀума дац',
    branchNeedsChat: 'ГӀад бан хьалха чат дӀаболийта е карладаккха.',
    sessionBusy: 'Сесси гӀулаккхехь ю',
    branchStopCurrent: 'ХӀокху чатан гӀад бан хьалха хӀинцалерг сацаде.',
    branchNoText: 'ХӀокху хааман тӀера гӀа хотто текст яц.',
    branchTitle: n => `Кечйина: ГӀа #${n}`,
    branchFailed: 'ГӀа хоттор ца хилира',
    deleteFailed: 'ДӀаяккхар ца хилира',
    archived: 'Архиве дӀаяккхина',
    archiveFailed: 'Архиве дӀаяккхар ца хилира',
    cwdChangeFailed: 'Белхан каталог хийцар ца хилира',
    cwdStagedTitle: 'Белхан каталог кечйина',
    cwdStagedMessage: 'ХӀокху жигара сессин cwd хийцамаш тӀеэца десктопан бекенд юха а тасде.',
    modelSwitchFailed: 'Модель хийцар ца хилира',
    sessionExported: 'Сесси экспорт йина',
    sessionExportFailed: 'Сесси экспорт ян ца хилира',
    imageSaved: 'Сурат сатийна',
    downloadStarted: 'Загрузка воьду',
    restartToUseSaveImage: 'Save Image ницкъ дала, OpenAmer Desktop хӀаьжъя',
    restartToSaveImages: 'Сураташ сатийна, OpenAmer Desktop хӀаьжъя',
    imageDownloadFailed: 'Сурат загрузка воьдуш хьалха хьоьжу',
    openImage: 'Сурат уьйха',
    downloadImage: 'Сурат загрузка я',
    savingImage: 'Сурат сатийна',
    imagePreviewFailed: 'Сурат превью воьдуш хьалха хьоьжу',
    imageAttach: 'Сурат догӀа',
    imageWriteFailed: 'Сурат дисканна сатийна воьдуш хьалха хьоьжу',
    imageAttachFailed: 'Сурат догӀа воьдуш хьалха хьоьжу',
    attachImages: 'Сураташ догӀа',
    clipboard: 'Клипборд',
    noClipboardImage: 'Клипбордах сурат ахьа',
    clipboardPasteFailed: 'Клипбордах паст воьдуш хьалха хьоьжу',
    dropFiles: 'Файлаш догӀа',
    handoff: {
      pickPlatform: 'Наггахь догӀа',
      success: platform => `Передано ${platform}-на. Кхуге хьаьжъя хӀара хьалха.`,
      systemNote: platform => `↻ Передано ${platform}-на — кхуге хьаьжъя хӀара хьалха.`,
      failed: error => `Передача воьдуш хьалха хьоьжу: ${error}`,
      timedOut: 'Гейтвей воьдуш хьалха хьоьжу. `openamer gateway` лаьтташ ву?'
    }
  },
  errors: {
    genericFailure: 'ХӀумма хьалха хьоьжу',
    boundaryTitle: 'Интерфейсахь хӀумма воьдуш хьалха хьоьжу',
    boundaryDesc: 'Вид хьалха хьоьжу. Шуна чатш а, настойкаш а сатийна ву',
    reloadWindow: 'Викно перезагрузка я',
    openLogs: 'Логш уьйха'
  },
  ui: {
    search: {
      clear: 'Лахар цӀанде'
    },
    pagination: {
      label: 'АгӀонашна декъар',
      previous: 'Хьалхара',
      previousAria: 'Хьалхара агӀоне дехьа вала',
      next: 'ТӀаьхьара',
      nextAria: 'ТӀаьхьара агӀоне дехьа вала'
    },
    sidebar: {
      title: 'АгӀонан панель',
      description: 'Мобильни агӀонан панель гойту.',
      toggle: 'АгӀонан панель хьаелла'
    }
  },
  menu: {
    file: 'Файл',
    view: 'Къобал',
    agent: 'Агент',
    help: 'Сар',
    newSession: 'Нохчий сессия',
    settings: 'Настройкъ',
    sidebar: 'Боковой панель',
    fileBrowser: 'Файл браузер',
    layoutEditor: 'Макет редактор',
    skills: 'Хьуьнарш',
    cron: 'Планировкъ къобал',
    profiles: 'Профилаш',
    agents: 'Агенташ',
    artifacts: 'Артефакташ',
    keybinds: 'Клавиатурный шорткат',
    about: 'О OpenAmer',
    search: 'Лаха',
    language: 'Язык',
    theme: 'Тема',
    themeLight: 'Светлый',
    themeDark: 'Тёмный',
    themeSystem: 'Система'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent соьга ву.',
          'ХӀун доьйту вай тахана?',
          'ДӀадоькху хӀумма.',
          'Шун рабочая область, цхьа prompt-а воьду',
          'Со соьга ву.'
        ],
        bodies: [
          'ХӀума дизи, ошибка паст я репо догӀа. Со код дизирса, инструменташ ницкъ яра, шиппинг воьду',
          'Таск дизи шун вогӀуш. Со инструменташ хьоьжу, план дизирса, рискованна хьалха дизирса',
          'Файла path, traceback я идея догӀа. Со хьоьжу, хӀумма дизирса, хӀумма воьдуш хьалха хьоьжу',
          'Репо дизи, файлаш редактир я, тесты ницкъ я, PR-ш уьйха. Цель дизи, со механичеста хӀумма дизирса',
          'Таск, вопрос я snippet паст. Со сессия дизирса, источниш дизирса, хӀумма дизирса'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ хӀун хакаем вай?',
          '*stretches* коду воьду, nya',
          'mrrp! кхин сессия уьйха',
          'хвост вверх, когти убраны',
          'nyaaa~ openamer воьду'
        ],
        bodies: [
          'файл паст, баг догӀа я репо догӀа. со failing тестынна воьду, clean diffs дизирса, nyan~',
          'таск дизи. со патч я, тест я, PR-с воьду. careful - со unused imports-аш догӀа!',
          'цель дизи, со codebase-ах хьоьжу. reads, edits, runs - tail-а хьалха',
          'ошибка я план паст. со debug я: quietly, thoroughly, zoomie-ш хьалха',
          'дизи, со файлаш дизирса, тесты ницкъ я, branch-ах tidy commit-аш дизирса'
        ]
      },
      concise: {
        headlines: ['Соьга ву.', 'Ввод воьдуш хьоьжу', 'ДӀа', 'Кечам бола.', 'Шун ход'],
        bodies: [
          'Таск дизи. Со дизирса',
          'Код, ошибка я цель паст. Къаьллачу жоьбаш, кхачачу редактир',
          'Дизи. Со файлаш дизирса, тесты ницкъ я, патчаш шиппинг я. No filler',
          'Цхьа строка а беза. Со expand ярса хӀумма безачу хета',
          'Команда, вопрос я файл path. Со кхин хӀумма дизирса'
        ]
      },
      creative: {
        headlines: [
          'Пуста репо, курсор воьдуш хьоьжу',
          'Керла канвас, йовха компилятор',
          'Вай цхьа хӀума кхолла.',
          'Керла файл, керла таронаш.',
          'Муза тӀекхетана ю'
        ],
        bodies: [
          'ХӀун кхолла вай? Идея, ах-бохийна функция я гӀан — тӀеязъе. Аз цунна куц хӀотту.',
          'Суна цхьа искра ела — функци, рефакторинг я маьрша прототип — ас иза лело мегар долу кодан тӀеерзор ду.',
          'ХӀинца а йоцуш йолу хӀума дӀайазде. Ас тесташ, файлаш а API а цхьаьнатоьхна болхбан йиш йолу драфт кхуллу.',
          'Спецификаци йоцуш, лаам дӀаде. Вай сиха прототип кхолла, тӀаьхьа тоде, ткъа маргинашкахь дуьне керлаязде.',
          'Ала суна, хӀунна тӀаьхьа хьоьхуш ву. Ас масалш керладаха, фрагменташ нисде, тӀаккха цӀена коммит йитар.'
        ]
      },
      helpful: {
        headlines: [
          'Хьо кеч воллаш, со кеч ву',
          'Тахана со хӀунца гӀо дан йиш ю?',
          'ДӀадолла вай',
          'Ала, хьуна хӀун оьшу',
          'Салам, OpenAmer ву'
        ],
        bodies: [
          'Суна ала: репозитори дӀаде, тесташ леладе, баг нисде, я PR кечде. Ас хьоьца хӀора болх дӀавоьдур ву.',
          'Кӏанто файла, вставь ошибку или опиши, что ты делаешь. Дальше я сам.',
          'Попробуй: проверить мой diff, запустить тесты или объяснить эту функцию. Спрашивай о своём коде что угодно.',
          'Я могу редактировать файлы, выполнять команды, искать в интернете и проводить тебя через сложные баги. Просто опиши задачу.',
          'Скинь путь к репозиторию или вопрос, чтобы начать. Я отвечаю ясно и ссылаюсь на файлы, которые меняю.'
        ]
      },
      hype: {
        headlines: [
          'ПОЕХАЛИ! ГОТОВО К ВЫПУСКУ!',
          'OPENAMER ОНЛАЙН. ПОЕХАЛИ.',
          'Новая сессия, бесконечные W',
          'ПОЛНОСТЬЮ В ТЕМЕ',
          'Готов. Очень готов. Слишком готов.'
        ],
        bodies: [
          'Вставь тот баг, тот репозиторий, ту безумную идею фичи — Я ПОЛНОСТЬЮ ВКЛЮЧЁН. Чистые diff. Зелёные тесты. ПРЯМО СЕЙЧАС.',
          'Кинь задачу и смотри, как я работаю. Файлы прочитаны, тесты запущены, PR открыты — сегодня мы НЕ проигрываем, друг.',
          'Принеси самый страшный баг, который у тебя есть. Я прочитаю, исправлю, протестирую, закоммичу так, будто от этого зависит моя жизнь. ПОЕХАЛИ.',
          'Задачам базар е. Файлшун хьӀарттум, хаза тестшун хьӀоккӀэ, SLAPS коммит шухьан. ХьӀатту хьӀатту.',
          'ВӀаза цӀерангӀатӀи я шӀапӀаза рефактор — ягӀама хьӀе. Со кӀанӀаза код шухьан. Задачам базар е, вӀаза шӀапкӀэ.'
        ]
      },
      kawaii: {
        headlines: [
          'хей! кӀазагӀэ кӀомӀтӀэ! (^_^)',
          'openamer-chan дӀа хьӀатту! <3',
          'код кӀинӀар дӀоттум!! :3',
          'СӀовна тӀебӀам кӀегӀэ~',
          'готово, шат кӀегӀэ! (>.<)'
        ],
        bodies: [
          'баг я файл шӀартӀам хутагъэ, цуьнагӀэ хьӀоккӀэ. тест, дифф, PR — бӀаза хьӀоккӀэ! *блеск*',
          'хӀун хьӀоккӀэм базар е! рефактор, вӀаза помощник, шӀапӀаза шӀатӀа репозиторий — бӀаза шат хьӀе (>w<)',
          'ошибка, мазӀа, папка — хӀун хутагъэ. цуьнагӀэ хьӀоккӀэ, бӀаза шат кӀанӀаза коммит цӀерангӀатӀи!',
          'Задача бӀаза — кӀанӀаза! тестшун чӀогӀэ, файлшун хьӀоккӀэ, репозиторийм ӀазакӀэ хӀаза кӀегӀэ <3',
          'хей базар е я стек-трейс хутагъэ! вӀаза задача бӀаза хуй, шӀапӀаза репозиторий бӀаза хуй. хӀам хьӀоккӀэм!'
        ]
      },
      noir: {
        headlines: [
          'Тагъо репо, тагъо кошарый кӏаза',
          'Курсор цӀеза. МхьӀе-да цӀез.',
          'OpenAmer. Код дӀахьэм.',
          'Шуьа кӏаза, ахьыз промпт',
          'Иде хьэгӏэм ирехь'
        ],
        bodies: [
          'ХьэтӀэм хьэтӀэм, хьэтӀэм. Файлхэм ызжалӀэ, пыщхьэм хьэщхьэ, а тазгъэм дифф гъэт.',
          'Ун хьэтӀэм ун. МхьӀе-да хьэщхьэм ун, терминал ун. Хьэгӏэм ыцӀэгъу иртӀэ — мхьӀе-да хьэтӀэм хьэщхьэ, хьэтӀэм ыгъэлӀэ.',
          'Стек-трейс, подозреваем файла, алиби — хьэтӀэм. МхьӀе-да хьэщхьэм хьэщхьэ, изахӀэм хьэщхьэ, изахӀэм хьэщхьэ.',
          'ХьэтӀэм хьэтӀэм цӀэза хьэщхьэ. Репо а лид хьэтӀэм — мхьӀе-да хьэщхьэ, патч хьэтӀэм, файла хьэчӀэ.',
          'Опечатка, сегфолт, дахьа архитектура — ключхэм хьэтӀэм. МхьӀе-да тестхэм цӀеза хьэщхьэ.'
        ]
      },
      philosopher: {
        headlines: [
          'Код хьэтӀэм — хьэщхьэм хьэтӀэм. ХьэтӀэм.',
          'ЦӀез курсор, ахьыз акъ',
          'Аз сана, дуьз аз балайе',
          'Код дар шух, балайе',
          'Шух дагъа кхазагъу репо аз мазза хьэлэ'
        ],
        bodies: [
          "Мун аз дар билъхьэ? Декъаlэ, ик'азагъуэ формас, шъэныс, дэдгъуэлэгъуэгъуэ дар шух.",
          'Гэкхэбжьыкӏэм балайе хьэлэ. Тхьаш, дзэ; сана, шъэны, балайе — дэдгъуэлэгъуэгъуэ дэ къуэдгъуэлэ.',
          'Мун аз тхыгъуэгъуэ, эсэ дзэхьэ? Сана, шъэны, дэдгъуэлэгъуэгъуэ дэ къуэдгъуэлэ.',
          'Декъаlэ, мун аз кхьэлъхьэ. Файл, тест, документацэ дар зэрых, дзэрихьэ.',
          'Дзэрихьэ, мун аз кхьэлъхьэ. Сана, шъэны, дэдгъуэлэгъуэгъуэ дэ къуэдгъуэлэ.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репо келар дэ хьэлэ',
          'OpenAmer штурвал дэ, аррр',
          'Мун аз хьэлэ, капитан?',
          'Якорь дэ дзэхьэ, клавиатур дэ хьэлэ',
          'Йо-хо! Булъяр хьэт'
        ],
        bodies: [
          'Аз хьээр, аз функци, аз хьэу тест — ныгъэст, диффхьээр',
          'Чарт (код) кӀани — тӀетагъэст, пушка (тест) дзэгу, таза PR кӀани',
          'Хьат, план, хьат дӀажэгъэ, хьат хӀаза. Стек трейс кӀани — шогъэ тест хьэт',
          'Хьэу, X кӀани, хьэт. Бигъэ, татхьэ, коммит — кӀегъэлф дукхьэм',
          'Аз хьээр, репо путь, аз саъа хьэу — докъ хьэт, код кӀани'
        ]
      },
      shakespeare: {
        headlines: [
          'Хьэу, аз хьэт?',
          'Слушай! OpenAmer таэр хьэт',
          'Аз репода аз хьэ?',
          'Сцена таэр, курсор цӀегъэ',
          'Дуй, зэ хьэлла'
        ],
        bodies: [
          'Аз хьээр, аз файл, аз хьэу тест дуй — зэ хьэлла, зэрыш татхьэ',
          'Назови код, который тебя терзает. Я прочитаю, исправлю и подам самый чистый патч.',
          'Покажи свой стек-трейс или свою мечту. Я пройду по файлам, запущу тесты и отчитаюсь самым простым языком.',
          'Опиши свою цель, добрый сэр или мадам. Твои ветки будут подстрижены, твои баги изгнаны из царства.',
          'Достаточно одной строки намерения. Я читаю, правлю, коммичу — и оставляю твою историю незапятнанной.'
        ]
      },
      surfer: {
        headlines: [
          'Йо, чувак, в чём задача?',
          'Волны чистые, готов к коду',
          'Висю на десятке у промпта',
          'Готов помочь, бро',
          'Прилив вверх, курсор мигает'
        ],
        bodies: [
          'Кинь файл, баг, злой стек-трейс — я выдержу. Чистые диффы, зелёные тесты, без падений.',
          'Вставь путь к репозиторию или баг, который тебя гнетёт. Мы заплывём, починим, выплывем. Легко.',
          'Скажи мне вайб: фича, рефакторинг, хотфикс. Я запущу тесты, отправлю патч и останусь спокойным, братан.',
          'Большой баг? Маленькая опечатка? Полный рерайт? Просто укажи. Я занимаюсь кодом, а ты отдыхай с крутыми коммитами.',
          'Назови задачу — и поехали. Я читаю, правлю, тестирую и оставляю коммит глаже утреннего патруля.'
        ]
      },
      teacher: {
        headlines: [
          'Урок начинается',
          'Что будем учить сегодня?',
          'Готов провести тебя через это',
          'Задай мне вопрос',
          'Начнём с основ'
        ],
        bodies: [
          'Спроси о любом файле, понятии или ошибке. Я объясню почему, а не только как исправить, и покажу пример.',
          'Вставь код для проверки, баг для отладки или понятие для разбора. Я проведу тебя шаг за шагом.',
          'Опиши проблему. Я разобью её на части, объясню каждую, и ты сможешь решить следующую сам.',
          'Мы вместе прочитаем код, найдём первопричину и построим модель в голове, которую сможешь использовать в следующий раз.',
          'Назови тему или вставь фрагмент. Будут объяснения, схемы словами и вопросы для практики.'
        ]
      },
      technical: {
        headlines: [
          'Шелл ӏӏатӏама. Кӏоран кӏегъу.',
          'Агент цикл кӏегъу',
          'Гизар кӏегъу',
          'Stdin аҧсан',
          'ГӏоӀашӏаш кӏегъу'
        ],
        bodies: [
          'Репозиторийн некъыр, урӑн тест е стек-трейс билъхьэ. ГӏоӀашӏаш: fs, git, exec, search, patch, http.',
          'ГӏоӀашӏаш цӏажӏажӏа къигъэдзэнун пайда кӏегъу промпт ыцӏе. Кӏа файлын зэм, тест, git операци, веб аибашьта.',
          'Задание ыцӏе. Мун цуькӏ, гӏоӀашӏаш цӏажӏажӏа, нахьан хьэ. Лог алар кӏинхӏа; diff ыцӏе хьэкӏэ.',
          'Тасагъэл е структурӏашӏа команда ыцӏе. Типик: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Бзэсгъэл ыцӏе; diff а тест нахьан хьэкӏэ.'
        ]
      },
      uwu: {
        headlines: [
          'uwu гъэтхьэнун кӏегъу!',
          'openamer-san хьэл шъэс',
          '*чӏагӏэ кнопкӏэнийн звук*',
          'Хьэ, шуьэну гъэтгъэ!',
          'Ду команда къыда тӀэкъу!'
        ],
        bodies: [
          'БаггӀи файл пастала, йи йишв, патч, тест — дифф кӀехь маштахь лаппа тӀегӀу owo',
          'Задача мала, хьэтӀэ маштахь — эй цуьнагъуэну коммит ва, кӀод цӀегъэну рефакторинг ва, нюу~',
          'Ду хату тарил йикъисти хьу! Эй баг тафу, гъэтгъэ, тест нагъэст тетчу owo',
          'БаггӀи репо путь мала, дуэ — эй гъэтгъэну хьэну уьху uwu. Хьуьтту кӀод хьэгъэ, дуэ кӀод къыдгъэ~',
          'Эй тест вуй, файл хуьтту, PR-ш вуй. Только да шъэры, уьху uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Буйна хьэтӀэ шӀагъу вуй?',
        'Ду шӏхьэм кӀан?',
        'OpenAmer кӀан хьэлъхьэ?',
        'ХьэтӀэ дӀагъэ?',
        'Кӏэтӏэмэ дыкъигъуэл?'
      ],
      bodies: [
        'Хьакъуэ, бранч, план, ерш сан мехьӀэмэ язъи. Репо еплъаю, кӏэтӏэмэ азӀащӏэмэ хьэщ.',
        'Код, вопрос, ерш сан урӀэмэ егъэлъыт. УсӀуны хьэщ даиридэ, дызгъэлъытха.',
        'Къэралыгъэ, дызэрыкъуэмэ, ерш сан планы язъи. Дыкъийгъэ дызгъэлъытха.',
        'МэтӀан, макӏ, файл егъэлъыт. Кӏэтӏэ еплъаю, кӏэтӏэмэ азӀащӏэмэ хьэщ.',
        'Сан билъэмэ егъэлъыт. Дыкъийгъэ план ем дызгъэлъытха азӀащӏэмэ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим дызэрыкъуэмэ. Кӏэтӏэмэ епкъуэс?',
        'ХӀун ган деза ${label} OpenAmer-на?',
        '${label} режим хъун.',
        'ХӀун тӀелаца деза ${label} OpenAmer-на?',
        'Хьэ щыдэ епкъуэс?'
      ],
      bodies: [
        'Къэралыгъэ, файл, ерш сан мехьӀэмэ язъи. Сан хьэлъэмэ пайда егъэсэбжьы, репо еплъэмэ егъэлъыт.',
        'Контекст я сацийна дакъа схьадала. Со хьан хӀоттийначу амале нислур ву.',
        'Проблема, файл я идея дӀадахьийта. Со хьан хӀоттийначу амале тӀехьагӀур ву.',
        'ТӀедиллар хӀокху тӀе дӀататта. Со болх репозиторехь чӀагӀдина латтор ду.',
        'Суна контекст схьадала, со ${label} режимехь жоп лур ву.'
      ]
    }
  }
})
