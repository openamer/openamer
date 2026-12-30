import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// av — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const av = defineLocale({
  common: {
    error: 'Гьалат',
    expand: 'Цӏцӏизабизе',
    failed: 'Кӏуцӏичӏо',
    formatJson: 'JSON формат гьабизе',
    free: 'Бакӏгьичӏого',
    loading: 'Чӏулеб буго…',
    notSet: 'Тӏамагьичӏо',
    refresh: 'Цӏигьабизе',
    remove: 'Бахъизе',
    replace: 'Хисизабизе',
    retry: 'Цӏидасан гьабизе',
    run: 'Гьабизе',
    send: 'Битӏизе',
    set: 'Тӏамизе',
    skip: 'Тезе',
    update: 'Цӏигьабизе',
    on: 'Къачӏун',
    off: 'Къачӏичӏо',
    apply: 'ХӀалтӀизабизе',
    back: 'Нахъе',
    save: 'ЦӀунизе',
    saving: 'ЦӀунула…',
    cancel: 'Къайтаризе',
    change: 'Хисизабизе',
    choose: 'Борхизе',
    clear: 'ЧӀвалабизе',
    close: 'Къулъизе',
    collapse: 'Къокъизе',
    confirm: 'Твердизе',
    connect: 'ГӀуцӀизе',
    connecting: 'ГӀуцӀула',
    continue: 'ТӀадегӀанабизе',
    copied: 'Копия гьабуна',
    copy: 'Копия гьабизе',
    copyFailed: 'Копия гьабизе кӀвеларо',
    delete: 'ДӀачӀвалабизе',
    docs: 'Документал',
    done: 'ЛъугӀун',
    tryHint: term => `Prova “${term}”`
  },
  fileMenu: {
    revealFinder: 'Finder-алда бихьизабизе',
    revealExplorer: 'File Explorer-алда бихьизабизе',
    revealFileManager: 'Жаниб бугеб папка биччазе',
    revealInSidebar: 'Файлазул деревозе бихьизабизе',
    copyPath: 'Нух копия гьабизе',
    copyRelativePath: 'Относительный нух копия гьабизе',
    rename: 'ЦIар хисизе…',
    delete: 'Гьукъизе',
    renameTitle: 'ЦIар хисизе',
    renameLabel: 'ЦIияб цIар',
    deleteBody: 'Гьеб къокъалде буссинабизе буго — гьенисан гьеб восстановить гьабизе бегьула.',
    pathCopied: 'Нух копия гьабуна',
    deleteTitle: name => `Eliminare ${name}?`
  },
  boot: {
    ready: 'OpenAmer Десктоп хIадур буго',
    steps: {
      connectingGateway: 'Живой десктоп шлюзгун цолъизабизе',
      loadingSettings: 'OpenAmer настройкаби цIунизе',
      loadingSessions: 'АскIарал сессияби цIунизе',
      startingDesktopConnection: 'Десктопалъул связь байбихьизе',
      startingOpenAmerDesktop: 'OpenAmer Десктоп байбихьизе…'
    },
    errors: {
      backgroundExited: 'OpenAmer фон процесс къватIибе ина.',
      backgroundExitedDuringStartup: 'OpenAmer фон процесс байбихьида къватIибе ина.',
      backendStopped: 'Бэкенд чIвана',
      desktopBootFailed: 'Десктопалъул загрузка хвела',
      gatewayConnectionLost: 'Гейтвейгун бувргъи хвеана',
      gatewaySignInRequired: 'Гейтвейде авторизация ккола',
      ipcBridgeUnavailable: 'Десктопалъул IPC кьо гьечӀо.'
    },
    failure: {
      title: 'OpenAmer байбихьизе кӀвечӀо',
      description:
        'Фоновый гейтвей богӀизе кӀвечӀо. Ресбахъизариялъул кӀоченал нижесадаса цо къабул гьаре. Гьанир гьич чат яги настройка биххизаруларо.',
      remoteTitle: 'Дистанционный гейтвейде авторизация ккола',
      remoteDescription:
        'Дуе дистанционный гейтвейде сессия лъугӀана. Цадахъ бувргъизе кӀунагӀан авторизация гьабе. Гьанир гьич чат яги настройка биххизаруларо.',
      retry: 'гӀунагӀан гьабе',
      repairInstall: 'Установка лъикӀ гьабизе',
      useLocalGateway: 'Локалияб гейтвей хӀалтӀизабе',
      gatewaySettings: 'Гейтвейалъул настройкаби',
      back: 'Нахъе',
      openLogs: 'Логаби рагӀалде',
      repairHint: 'ЛъикӀ гьабица установщик кӀунагӀан байбихьизабула, цӀияб машинада цо-цо минут ккола.',
      signOutAndSignIn: 'Авторизация тараде ва кӀунагӀан гьабе',
      remoteFailureHint:
        'Гейтвейалъул URL ва авторизация Гейтвей настройкабаздаса хал гьабе, яги локалияб гейтвейде хисизабе.',
      hideRecentLogs: 'Ахирисел логаби рицӀцӀаде',
      showRecentLogs: 'Ахирисел логаби бихьизабе',
      signedInTitle: 'Авторизация гьабуна',
      signedInMessage: 'Дистанционный гейтвейгун кӀунагӀан бувргъи гьабула…',
      signInIncompleteTitle: 'Вход лъугьинчӏо',
      signInIncompleteMessage: 'Аутентификация лъугьиндалде логин гьава ккун.',
      signInFailed: 'Вход гьабизе кӏвечӏо',
      signInToRemoteGateway: 'Рикӏкӏараб шлюзде жубизе',
      identityProvider: 'Дур identity provider',
      remoteSignInHint: signInLabel =>
        `Disconnette la sessione del browser remoto salvata, quindi apre ${signInLabel}. Usa il gateway locale per passare al backend integrato.`,
      signInWithProvider: provider => `Accedi con ${provider}`
    },
    desktopBootFailedWithMessage: message => `Avvio desktop fallito: ${message}`
  },
  notifications: {
    region: 'Хабарал',
    hide: 'Цӏунизе',
    show: 'Бихьизабизе',
    clearAll: 'Киналго цӏцӏизаризе',
    dismiss: 'Хабар кьуризе',
    details: 'Магӏлумат',
    copyDetail: 'Магӏлумат копия гьабизе',
    copyDetailFailed: 'Хабар магӏлумат копия гьабизе кӏвечӏо',
    backendOutOfDateTitle: 'Backend заманалдаса кьадараб',
    backendOutOfDateMessage:
      'Дур OpenAmer backend гьаб desktop build-алдаса къадараб буго ва хӏакъикъатго ишлакъичӏого бегьула. Цоцалде данде ккезабизе обновление гьабе.',
    installMethodUnsupportedTitle: 'Установка гьабизе къабул гьабичӏеб метод',
    updateOpenAmer: 'OpenAmer обновить гьабизе',
    updateReadyTitle: 'Обновление хӏадураб',
    seeWhatsNew: 'Цӏияб жо бихьизе',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-е ELEVENLABS_API_KEY ккола.',
      elevenLabsRejectedKey: 'ElevenLabs-ал API ключ кьабул гьечӀо (401).',
      gatewayAuthFailed: 'Шлюзалъул аутентификация кӀолъичӀо — API_SERVER_KEY хал гьабе.',
      methodNotAllowed:
        'Десктоп бэкендалъул гьаб суал кьабул гьечӀо (405 Method Not Allowed). OpenAmer Desktop кӀигӀат байбихьизабе.',
      microphonePermission: 'Микрофон хӀалтӀизабизе ихтияр кьун гьечӀо.',
      openaiRejectedApiKey: 'OpenAI-ял API ключ кьабул гьечӀо.',
      openaiTtsNeedsKey: 'OpenAI TTS-е VOICE_TOOLS_OPENAI_KEY яги OPENAI_API_KEY лъазабула.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ha rifiutato la chiave API (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Гьаракь-текст гьаби конфигурация гьабе, гьаракьалъул режим хӀалтӀизабизе.',
      couldNotStartSession: 'Гьаракьалъул сессия байбихьизе кӀолъичӀо.',
      microphoneAccessDenied: 'Микрофоналде ихтияр кьун гьечӀо.',
      microphoneConstraintsUnsupported: 'Гьаб устройствалъ микрофоналъул ограничениял жубаларо.',
      microphoneFailed: 'Микрофон кӀолъичӀо.',
      microphoneInUse: 'Микрофон цоги приложенилъул хӀалтӀизабула.',
      microphonePermissionDenied: 'Микрофон хӀалтӀизабизе ихтияр кьун гьечӀо.',
      microphoneStartFailed: 'Микрофоналъул запись байбихьизе кӀолъичӀо.',
      microphoneUnsupported: 'Гьаб рантаймалъ микрофоналъул запись жубаларо.',
      noMicrophone: 'Микрофон батун гьечӀо.',
      noSpeechDetected: 'Гьаракь батун гьечӀо.',
      playbackFailed: 'Гьаракь кьей кӀолъичӀо.',
      recordingFailed: 'Гьаракьалъул запись кӀолъичӀо.',
      transcriptionFailed: 'Гьаракьалъул транскрипция кӀолъичӀо.',
      transcriptionUnavailable: 'Гьаракьалъул транскрипция гьечӀо.',
      tryRecordingAgain: 'Цоги нухалъ рекорд гьабе.',
      unavailable: 'Гьаракь гьечӀо'
    },
    native: {
      approvalTitle: 'Къошари ккола',
      approveAction: 'Къошари гьабе',
      rejectAction: 'Нахъе те',
      inputTitle: 'Инпут ккола',
      inputBody: 'OpenAmer дуца жаваб гьабизе кӀочон гьавуна.',
      turnDoneTitle: 'OpenAmer лъугӀана',
      turnDoneBody: 'Жаваб гӀезалъун буго.',
      turnErrorTitle: 'Жубай лъугӀичӀо',
      backgroundDoneTitle: 'БатӀалъул хӀалтӀи лъугӀана',
      backgroundFailedTitle: 'БатӀалъул хӀалтӀи лъугӀичӀо',
      creditsTitle: 'Кредитал'
    },
    more: count => `ЦIикIкIунги ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} цIияб хиса-баси${count === 1 ? '' : 's'} буго.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредитал лъугӀана',
    fallbackMessage: 'Дуда аккаунталда кредитал лъугӀана. Кредитал жубае, хӀалтӀи тӀубазе.',
    openBilling: 'Биллинг рагьи',
    addCredits: 'Кредитал жубае',
    dismiss: 'ТӀаса те',
    titleProvider: provider => `Crediti esauriti — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Боковой панель биххе',
    showSidebar: 'БокӀалъул панель бихьизабизе',
    search: 'Хъирщи',
    searchTitle: 'Сессиял, рихьизариял ва амалал хъирщизе',
    swapSidebarSides: 'Панелалъул рахъал хисизаризе',
    swapSidebarSidesTitle: 'Сессиял ва файлалъул браузер рахъал хисизаризе',
    hideRightSidebar: 'Кваранаб бокӀалъул панель къазе',
    showRightSidebar: 'Кваранаб бокӀалъул панель бихьизабизе',
    muteHaptics: 'Гьаптикиял сигналал къазе',
    unmuteHaptics: 'Гьаптикиял сигналал лъезе',
    openSettings: 'Настройкаби рагъизе',
    openStarmap: 'Памятьалъул граф рагъизе',
    openKeybinds: 'Клавиатуралъул къокъаби',
    layoutEditor: 'ГӀуцӀиялъул редактор',
    layoutEditorTitle: 'Layout editor — ⌘-click restores the layout',
    minimize: 'ГӀигӀинабизе',
    maximize: 'КӀудиябизе',
    closeWindow: 'Къай'
  },
  keybinds: {
    title: 'Клавиатуралъул къокъаби',
    search: 'Клавиатуралъул къокъаби хъирщизе…',
    rebind: 'Хисизаризе',
    reset: 'Аслияб гӀуцӀиялде багъазабизе',
    resetAll: 'Киналго багъазаризе',
    pressKey: 'Клавиша рекъезе…',
    set: 'Лъе',
    categories: {
      composer: 'Композитор',
      profiles: 'Профилал',
      session: 'Сессия',
      navigation: 'Навигация',
      view: 'Куц'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатурал къутӀарал рагӀе',
      'nav.commandPalette': 'Командабазул палитра рагӀе',
      'nav.commandCenter': 'Командабазул центр рагӀе',
      'nav.settings': 'Настройкаби рагӀе',
      'nav.profiles': 'Профилал рагӀе',
      'nav.skills': 'Гьунарлъаби рагӀе',
      'nav.messaging': 'Хабарби рагӀе',
      'nav.artifacts': 'Артефактал рагӀе',
      'nav.cron': 'Планлъарал хӀалтӀаби рагӀе',
      'nav.agents': 'Агентал рагӀе',
      'session.new': 'ЦӀияб сессия',
      'session.newTab': 'ЦӀияб сессиялъул таб',
      'session.newWindow': 'ЦӀияб гьумер',
      'session.next': 'Хадусеб сессия',
      'session.prev': 'Цебесеб сессия',
      'session.slot.1': 'Ахирисеб сессия 1-е хисизе',
      'session.slot.2': 'Ахирисеб сессия 2-е хисизе',
      'session.slot.3': 'Ахирисеб сессия 3-е хисизе',
      'session.slot.4': 'Ахирисеб сессия 4-е хисизе',
      'session.slot.5': 'Ахирисеб сессия 5-е хисизе',
      'session.slot.6': 'Ахирисеб сессия 6-е хисизе',
      'session.slot.7': 'Ахирисеб сессия 7-е хисизе',
      'session.slot.8': 'Ахирисеб сессия 8-е хисизе',
      'session.slot.9': 'Ахирисеб сессия 9-е хисизе',
      'session.focusSearch': 'Сессиял жагъизе',
      'session.togglePin': 'Гьанжесеб сессия къурулъинабизе / къурулъич',
      'workspace.newWorktree': 'ЦӀияб хӀалтӀиялъул бакӀ',
      'composer.focus': 'Композерде гӀунтӀизе',
      'composer.modelPicker': 'Моделалъул пикер рекъезе',
      'composer.voice': 'Гьаракьалъул къамел байбихьизе / чӀезабизе',
      'view.toggleSidebar': 'Сессиялъул бокӀуялъул панел хисизе',
      'view.toggleRightSidebar': 'Файлалъул браузер хисизе',
      'view.toggleReview': 'Ревью панел хисизе',
      'view.showFiles': 'Файлалъул браузер бихьизабизе',
      'view.showTerminal': 'Терминал хисизабизе',
      'view.newTerminal': 'ЦIияб терминал',
      'view.nextTerminal': 'Хадусеб терминал',
      'view.prevTerminal': 'Цебесеб терминал',
      'view.closeTerminal': 'Терминал ккун',
      'view.terminalSelection': 'Терминалалдаса выделение композиторе битIизе',
      'view.closeTab': 'Таб ккун',
      'view.reopenTab': 'Ккун чIараб таб рагьизе',
      'view.flipPanes': 'БокIараб панелалъул рахъал хисизаризе',
      'appearance.toggleMode': 'Нур / бецI хисизабизе',
      'profile.default': 'Стандартияб профилалде хисизе',
      'profile.switch.1': 'Профилалде 1 хисизе',
      'profile.switch.2': 'Профилалде 2 хисизе',
      'profile.switch.3': 'Профилалде 3 хисизе',
      'profile.switch.4': 'Профилалде 4 хисизе',
      'profile.switch.5': 'Профилалде 5 хисизе',
      'profile.switch.6': 'Профилалде 6 хисизе',
      'profile.switch.7': 'Профилалде 7 хисизе',
      'profile.switch.8': 'Профилалде 8 хисизе',
      'profile.switch.9': 'Профилалде 9 хисизе',
      'profile.switch.10': 'Профилалде 10 хисизабизе',
      'profile.switch.11': 'Профилалде 11 хисизабизе',
      'profile.switch.12': 'Профилалде 12 хисизабизе',
      'profile.switch.13': 'Профилалде 13 хисизабизе',
      'profile.switch.14': 'Профилалде 14 хисизабизе',
      'profile.switch.15': 'Профилалде 15 хисизабизе',
      'profile.switch.16': 'Профилалде 16 хисизабизе',
      'profile.switch.17': 'Профилалде 17 хисизабизе',
      'profile.switch.18': 'Профилалде 18 хисизабизе',
      'profile.next': 'ТӏадегӀан профиль',
      'profile.prev': 'Цебесеб профиль',
      'profile.toggleAll': 'Киналго профильалъул рукӏал хисизабизе',
      'profile.create': 'Профиль гьабизе',
      'composer.send': 'Хабар битӏизе',
      'composer.newline': 'Цӏияб мухъ жубазе',
      'composer.steer': 'Хӏалтӏулеб раундалда нухмалъизе',
      'composer.queue': 'Хабар очередьалде лъезе',
      'composer.sendQueued': 'ТӏадегӀан очередьалда бугеб раунд битӏизе',
      'composer.mention': 'Файлал, папкал, URL-ал рехсаризе',
      'composer.slash': 'Слэш командабазул палитра',
      'composer.help': 'Хъаравул кумек',
      'composer.history': 'Поповер / история цикл',
      'composer.cancel': 'Поповер кквезе · рижун чIей нахъе буссинабизе'
    },
    subtitle: open => `Clicca su una scorciatoia per riassegnarla · ${open} riapre questo pannello.`,
    conflictWith: label => `Assegnato anche a “${label}”`
  },
  language: {
    label: 'МацI',
    description: 'Десктоп интерфейсалъе мацI бищизе.',
    saving: 'МацI хвасар гьабизе…',
    saveError: 'МацI цIигьинаби кьучI лъуларо',
    switchTo: 'МацI хисизабизе',
    searchPlaceholder: 'МацIал жагьизе…',
    noResults: 'МацIал рихьун гьечIо'
  },
  settings: {
    closeSettings: 'Настройкаял кквезе',
    exportConfig: 'Конфиг экспорт гьабизе',
    importConfig: 'Конфиг импорт гьабизе',
    resetToDefaults: 'Стандарталде сброс гьабизе',
    resetConfirm: 'Киналго настройкаял OpenAmer стандарталде сброс гьаризе?',
    exportFailed: 'Экспорт кьучI лъуларо',
    resetFailed: 'Сброс кьучI лъуларо',
    nav: {
      providers: 'Провайдерал',
      providerAccounts: 'Аккаунтал',
      providerApiKeys: 'API кӀиллаби',
      providerCustomEndpoints: 'ГӀадатал эндпоинтал',
      gateway: 'Гейтвей',
      apiKeys: 'Алатал ва кӀулал',
      keybinds: 'Клавиатуралъул къокъаби',
      keysTools: 'Алатал',
      keysSettings: 'Рекъезал',
      archivedChats: 'Архивалда ругел чатал',
      about: 'ХӀакъалъулъ',
      billing: 'Биллинг',
      notifications: 'Хабарби',
      plugins: 'Плагинал',
      mcp: 'MCP',
      groups: {
        chat: 'Чат ва жавабал',
        connect: 'КӀвезелъи ва кӀулал',
        behavior: 'Хасият',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Экран',
        language: 'МацӀ',
        pet: 'Гьудул',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Аслияб модель',
        fallback: 'Резерв моделал',
        auxiliary: 'КӀумек моделал',
        subagents: 'Суб-агентал',
        moa: 'Агентазул хутӀел'
      }
    },
    plugins: {
      title: 'Десктоп плагинал',
      blurb:
        'Гьаб аппликациялде гӀунтӀарал UI тӀадкъаял — билдаца цадахъ кьурал яги desktop-plugins папкаялде режарал (OpenAmer хъваялги цадахъ). ЧӀезе гьабуни, плагин живойго рехизе гьабула ва перезапускалдаса цӀунула.',
      openFolder: 'Плагиназул папка рагӀизе',
      rescan: 'ЦӀидасан балагьизе',
      reveal: 'Файлалъул менеджералда бихьизабизе',
      enable: 'ХӀалтӀизабизе',
      disable: 'ХӀалтӀизаби чӀезе',
      failed: 'КъунагӀан',
      empty: 'УйгӀу. Компьютерда плагин хэгьэбта хьу тебгьызара.',
      kinds: {
        bundled: 'гъэтӀун',
        disk: 'дискда',
        runtime: 'ишгъу'
      },
      count: n => `${n} лъун буго`,
      manage: 'Агенталъул плагиназул нухмалъи'
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Кредиталъе ижаза паузаялда буго яги буссинабиун буго.',
          label: 'Кредит хабар'
        },
        approval: {
          label: 'МазкӀав хьун',
          description: 'Команда сагъаб вас: я хьун, я биса тӀырыб.'
        },
        input: {
          label: 'МагӀарун хьун',
          description: 'OpenAmer сорал хьун я пароль/тим хьун.'
        },
        turnDone: {
          label: 'Жавоб тахьун',
          description: 'Ход OpenAmer фонида хьугъу тахьун.'
        },
        turnError: {
          label: 'Ход мехь',
          description: 'Ход хьунда тахьун.'
        },
        backgroundDone: {
          label: 'Фон тахьун',
          description: 'Фонда терминал команда тахьун.'
        }
      },
      test: 'Тест хабар кьезе',
      testTitle: 'OpenAmer',
      testBody: 'Хабарал хӀалтӀула.',
      testSent: 'Тест кьуна. Щибниги бихьизабичӀони, ОС-алъул хабар кьей ижазаби ва Фокус/Квеш гьабизе хал гьабе.',
      testUnsupported: 'Гьаб системаялда аслиял хабарал хӀалтӀизаризе кӀоларо.',
      completionSoundTitle: 'ТӀубаялъул гьаракь',
      completionSoundDesc: 'Агенталъул хӀалтӀи тӀубалаго гьаракь кьола. Прессет хисизабе ва гьениб цебе бихьизабе.',
      completionSoundPreview: 'Цебе бихьизаби',
      title: 'Хабар',
      intro: 'ӀацӀаб компьютер хабар, программа хабарал епкьыб. ГъэтӀи — умус компьютер рехь сагъабиш ет.',
      enableAll: 'Хабар епкьыб',
      enableAllDesc: 'Хабар къула маршрут. Гъула дур, аркхь хабар цуцӀигъун.',
      focusedHint: 'Къула хабар OpenAmer фонида хьугъу байхь байгъу.'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Куц',
      workspace: 'ХӀалтӀиялъул бакӀ',
      safety: 'ХӀинкъи гьечӀолъи',
      memory: 'РакӀ ва контекст',
      voice: 'Гьаракь',
      advanced: 'ЦӀакъаб'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop хӀакъалъулъ',
      config: 'Настройкаби жагъуризе...',
      gateway: 'Gateway-гун бухьин...',
      keys: 'API ключ-та бара...',
      mcp: 'MCP сервер-та бара...',
      sessions: 'Архивирован сеанс-та бара...'
    },
    appearance: {
      embedsTitle: 'Инлайн-эмбедал',
      embedsDesc:
        'Байбихьиял превью-ял цоги сайтаздаса (YouTube, X, …) грузалде руго. «Суал» режималъ лъазабула бакӀ-босун, гӀуцӀи гьабизе тӀад къачӀун; «ГӀемерго» автоматически грузалде руго; «ЧӀвараб» гӀадатал ссылкаби тала.',
      embedsAsk: 'Суал',
      embedsAlways: 'ГӀемерго',
      embedsOff: 'ЧӀвараб',
      product: 'Продукт',
      productDesc: 'ГӀадамазе рекъараб инструменталъул хӀалтӀи, къокъал резюмебазгун.',
      technical: 'Техникияб',
      technicalDesc: 'Инструменталъул хӀакъикъиял аргументал/результатал ва гъоркьиял деталал жанире рорхизе.',
      themeTitle: 'Тема',
      themeDesc: 'Десктопалъул палитраби гурони. БакӀалъулаб режим тӀад хӀалтӀизабула.',
      installTitle: 'VS Code-даса установка гьабизе',
      installDesc:
        'Marketplace-алъул extension id лъе (мисалалъе dracula-theme.theme-dracula), гьелъул рангазул тема десктопалъул палитралде сверизабизе.',
      installButton: 'Установка гьабизе',
      installing: 'Установка гьабун буго…',
      installError: 'Гьеб тема установка гьабизе лъугьун гьечӀо.',
      removeTheme: 'Тема тӀагӀинабизе',
      importedBadge: 'Импорт гьабун',
      pet: {
        title: 'ХӀайван',
        intro:
          'OpenAmer гьабулеб жоялде жаваб кьолеб, приложениелда тӀад лъедезе анимациялъулаб petdex талисман босизе — инструментал гьарулаго вахъун, бергьенлъиялда шагӀир гьабун, гъалатӀазда хьул кьола.',
        restartHint:
          'ХӀайваназда хъагӀилаб цӀидасан байбихьизе ккола — гьаб функция жубазегӀан байбихьараб приложение хӀалтӀулеб буго. OpenAmer чӀагӀинабе ва цӀидасан байбихье, хадуб мандегӀе.',
        on: 'ХӀалтӀулеб',
        off: 'ХӀалтӀулареб',
        scaleTitle: 'Кьадар',
        scaleDesc: 'Лъедезе талисманалъул кьадар хисизабе. Кибго бакӀалда бакӀалъулго хӀалтӀизабула.',
        roamTitle: 'Хьвадизе',
        roamDesc: 'ХӀайван хӀалтӀулареб мехалда гӀицӀго окналда хьвадизе те.',
        chooseTitle: 'ХӀайван босе',
        chooseDesc: 'Цо босидал, кколани, гьеб лъезабула ва хӀалтӀулеб гьабула.',
        searchPlaceholder: 'ХӀайванал жагъуризе…',
        unreachable:
          'petdex галереялде щвазе кьунгутӀи. Интернеталъул хӀал цӀецӀел гьабе ва гьаб гьумер цӀидасан рагӀе.',
        installedTag: 'Лъезабураб',
        generatedTag: 'Гьабураб',
        deleteBody: 'Гьаб хӀайван гӀумруялъе чӀагӀинабула — гьеб цӀидасан лъезабизе кьоларо.',
        deleteConfirm: 'ЧӀагӀинабе',
        renameTitle: 'ХӀайваналъул цӀар хисизабе',
        renamePlaceholder: 'ХӀайваналъул цӀар лъе',
        renameSave: 'ЦӀуне',
        noneAvailable: 'Гьанже хӀалтӀизаризе хӀайванал гьечӀо.',
        turnOnFailed: 'ХӀайван кутазе кьолуларо.',
        turnOffFailed: 'ХӀайван чӀвазе кьолуларо.',
        noMatch: query => `Nessun animale domestico corrisponde a "${query}".`,
        countCapped: (cap, total) => `Visualizzazione ${cap} di ${total} — digita per filtrare.`,
        count: n => `${n} рукъияб хӀайван${n === 1 ? '' : 's'}.`,
        uninstall: name => `Disinstalla ${name}`,
        delete: name => `Elimina ${name}`,
        deleteTitle: name => `Eliminare ${name}?`,
        rename: name => `Rinomina ${name}`,
        exportPet: name => `${name} экспорт гьабизе`,
        adoptFailed: slug => `Impossibile adottare ${slug}`,
        uninstallFailed: slug => `Impossibile disinstallare ${slug}`,
        renameFailed: slug => `Impossibile rinominare ${slug}`,
        exportFailed: slug => `Impossibile esportare ${slug}`
      },
      title: 'Вид',
      intro:
        'Ана компьютер-бет дэ дисплей настройка-ра. Режим яркост бакъи; тема акцент палитра, чат бет-дин оформление бакъи.',
      colorMode: 'Цвет режим',
      colorModeDesc: 'Къоǀрус режим гъэра, ё `OpenAmer` ситема-дин настройка-бакъигъун.',
      toolViewTitle: 'Инструмент Call-дин дисплей',
      toolViewDesc: 'Продукт raw инструмент payload-та урыхьӀар; Технический бут иттипаза input/output бакъи.',
      uiScaleTitle: 'UI масштаб',
      translucencyTitle: 'Окно прозрачность',
      translucencyDesc: 'Ви рабочьӀи стол окно шухӀ бетӀаза диш̄. macOS ба Windows ана.',
      backdropTitle: 'Чат фон',
      backdropDesc: 'Разговор-дин пастӀида хӀаза-гъэгъу статуя сурат.',
      uiScaleDesc: (percent: number) =>
        `Ridimensiona testo e controlli in tutta l'app. Funzionano anche Cmd/Ctrl con +, - e 0. Attuale: ${percent}%.`,
      embedsReset: (count: number) =>
        `ТӀадруссинабизе ${count} рухӀсат кьун буго ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Salvato per il profilo ${profile} — ogni profilo mantiene il proprio tema.`,
      installPlaceholder: 'къватӀибе биччарав.тӀаде жубараб',
      installed: name => `Installato “${name}”.`,
      themeDescriptions: {
        cyberpunk: 'Неоново зелено на черно — матричен терминал',
        ember: 'Топъл малинов и бронз — усещане за ковачница',
        midnight: 'Дълбоко синьо-виолетово със студени акценти',
        mono: 'Чист сив градиент — минимално и фокусирано',
        openamer: 'Стъклени неутрални тонове със сини акценти OpenAmer',
        'openamer-2026': 'Нейтральные серые, почти чёрные действия, пилюльный композер — стандарт 2026 года',
        slate: 'Холодный сланцевый синий — тема для разработчиков',
        'openamer-2027': 'Къат-къат кагъаталъул канвас, обсидианалъул тӀегь, цо гьуинаб сигнал — 2027 соналъул стандарт'
      },
      themeSearchPlaceholder: 'Ищите свои темы или VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    modeOptions: {
      light: {
        label: 'ЦӀа',
        description: 'ЦӀа рабочьӀи стол-дин бет-ар'
      },
      dark: {
        label: 'ГъатӀа',
        description: 'Блеск-да хӀаза-гъэгъу рабочьӀи тай'
      },
      system: {
        label: 'Система',
        description: 'ОС-дин вид-бакъигъу'
      }
    },
    about: {
      heading: 'OpenAmer Десктоп',
      versionUnavailable: 'Версия гьечӀо',
      updates: 'Хисизариял',
      checkNow: 'Гьанже хал гьабе',
      checking: 'Хал гьабула…',
      seeWhatsNew: 'ЦӀияб жо хьажа',
      updateNow: 'Гьанже хисизабе',
      releaseNotes: 'Релиз хӀужжаби',
      onLatest: 'Дуца бищун цӀияб версия хӀалтӀизабула.',
      installing: 'Гьанже хисизаби лъула.',
      cantUpdate: 'Гьаб сборкаца приложениялда жаниса жибго хисизабизе кьолуларо.',
      cantReach: 'Нихъе хисизабиялъул серверда ращун кӀоларо.',
      tapCheck: 'Хисизариял рихьизе «Гьанже хал гьабе»-да тӀаде кӀак кӀоцӀе.',
      justNowSuffix: '· гьанжего',
      automaticUpdates: 'Автоматикиял хисизариял',
      automaticUpdatesDesc: 'OpenAmer автоматикиял хисизариял фонго хал гьабула ва цо хӀадурлъараб мехалъ лъазе кьола.',
      never: 'гӀемерго',
      justNow: 'гьанжего',
      version: value => `Версия ${value}`,
      updateReady: count => `ЦӀияб цӀигьаби хӀадур буго (${count} хиса-баси${count === 1 ? '' : 's'} гъорлъ буго).`,
      lastChecked: age => `Ultimo controllo ${age}`,
      branchCommit: (branch, commit) => `БутӀа ${branch} · Коммит ${commit}`,
      minAgo: count => `${count} дакикъаялъ цебе`,
      hoursAgo: count => `${count} сагӀаталъ цебе`,
      daysAgo: count => `${count} къоялъ цебе`
    },
    config: {
      none: 'ГьечӀо',
      noneParen: '(гьечӀо)',
      builtinOnly: 'Жаниб бугел гурони',
      notSet: 'ЛъулачӀо',
      commaSeparated: 'запятаяздалъун баххарал къиматал',
      loading: 'OpenAmer конфигурация чӀезабулеб буго...',
      emptyTitle: 'Настройка гьабизе щибниги гьечӀо',
      emptyDesc: 'Гьаб бутӀаялда настройка гьабизе бегьулал параметрал гьечӀо.',
      failedLoad: 'Настройкаби чӀезаризаризе кӀвечӀо',
      autosaveFailed: 'Автосохранение гьабизе кӀвечӀо',
      imported: 'Конфигурация импорт гьабун буго',
      invalidJson: 'Бигьулареб конфигурация JSON',
      keepAwakeTitle: 'Компьютер гӀужжалъулев тоге',
      keepAwakeDesc: 'Гьаб машина гӀужжалъизе темен, кӀудиял яги сордоялъул хӀалтӀаби тӀубазе; дисплей гӀодобе бегьула.'
    },
    credentials: {
      pasteKey: 'Ключ лъезе',
      optional: 'Бегьулареб',
      enterValueFirst: 'Цере къимат лъезе.',
      couldNotSave: 'Креденциал цӀунизе кӀвечӀо.',
      remove: 'Бахъизе',
      getKey: 'Ключ босизе',
      saving: 'ЦIунабула',
      pasteLabelKey: label => `Incolla chiave ${label}`
    },
    envActions: {
      credentialActions: 'Креденциалиялъул гIамалал',
      manageInKeys: 'API Keys-алда хIакимлъи гьабизе',
      docs: 'Документация',
      hideValue: 'Кьимат бахчизе',
      revealValue: 'Кьимат бихьизабизе',
      replace: 'Хисабизе',
      set: 'ГIуцIизе',
      clear: 'ЦIикIкIизе',
      actionsFor: label => `Azioni per ${label}`
    },
    gateway: {
      loading: 'Гейтвейялъул низамал рахъула...',
      unavailableTitle: 'Гейтвейялъул низамал гьечIо',
      unavailableDesc: 'Десктоп IPC кьо гейтвейялъул низамал бихьизаруларо.',
      title: 'Гейтвейгун цолъи',
      envOverride: 'env тIадегIанаби',
      intro:
        'OpenAmer Desktop жиндирго локалияб гейтвей стандарталъ хIалтIизабула. Гьаб апп-алъ цоги машинаялда ялъуни божулал проксиялъул рагIалдаса гIуцIун бугеб OpenAmer backend-алъул хIакимлъи гьабизе бокьилани, ремоталъулаб гейтвей хIалтIизабе. Гьанир профиль бихьизабе, гьелъ жиндирго ремоталъулаб хост букIине гьабизе.',
      appliesTo: 'ХIалтIизабула',
      allProfiles: 'Кинабниги профилал',
      defaultConnection: 'Жиндирго хисаб гьечIого, кинабниги профилалъе стандартияб цолъи.',
      envOverrideTitle: 'МухIиталъул переменнаял гьаб десктоп сессиялъул хIакимлъи гьабула.',
      envOverrideDesc:
        'Гьоркьосараб низам хIалтIизабизе, OPENAMER_DESKTOP_REMOTE_URL ва OPENAMER_DESKTOP_REMOTE_TOKEN гIунтIизаризе.',
      modeTitle: 'Хурхеналъул режим',
      localTitle: 'Локалияб шлюз',
      localDesc:
        'Локалияб хостда тӀад приват OpenAmer бэкенд байбихье. Гьеб ккола стандарталъулаб ва офлайн хӀалтӀула.',
      inheritTitle: 'Стандарталъулаб шлюз хӀалтӀизабе',
      inheritDesc: 'Гьаб профилалъул хисизаби те, стандарталъулаб бухьен хӀалтӀизабе.',
      remoteTitle: 'РикӀкӀадаса шлюз',
      remoteDesc: 'Гьаб десктоп shell рикӀкӀадаса бугеб OpenAmer бэкендгун хурхен гьабе.',
      remoteAuthHint:
        'Хостингалда бугел шлюзал OAuth яги цӀар ва пароль хӀалтӀизарула; жидерго хостингалъул шлюзаз сессиялъул токен хӀалтӀизаризе бегьула.',
      cloudDesc: 'Цо нухалъ OpenAmer Cloud-е жубазе ва аккаунталда бугел агентаздаса бищизе — URL лъезе кколаро.',
      cloudSignIn: 'OpenAmer Cloud-е жубазе',
      cloudSignedIn: 'OpenAmer Cloud-е жубана',
      cloudNeedsSignIn: 'Аккаунталда бугел агентал батизе OpenAmer Cloud-е жубазе.',
      cloudSignedInDesc: 'Дуца жубана. КвегӀа агент бище; сессия автоматикиялъ цӀигьабизе гьабула.',
      cloudAgentsTitle: 'Дур агентал',
      cloudOrgPickerTitle: 'Организация бище',
      cloudOrgSelect: 'Бище',
      cloudOrgChange: 'Организация хисизе',
      cloudLoadingAgents: 'Дур агентал грузарула…',
      cloudNoAgents: {
        before: 'Гьаб аккаунталда агент батаро гьечӀо. Цо гьабе',
        linkText: 'OpenAmer порталда',
        after: ', цӀигьи гьабе.'
      },
      cloudRefresh: 'ЦӀигьи гьабе',
      cloudConnect: 'Бухьизе',
      cloudConnecting: 'Бухьула…',
      cloudDiscoverFailed: 'OpenAmer Cloud агентал рохьизе кьунгутӀи',
      cloudConnectFailed: 'Гьеб агенталда бухьизе кьунгутӀи',
      cloudSignInFailed: 'OpenAmer Cloud-алде жаниве кьей кьунгутӀи',
      cloudSignedOutTitle: 'OpenAmer Cloud-алдаса къватӀиве кьей',
      cloudSignedOutMessage: 'OpenAmer Cloud сессия цӀунтӀи гьабуна.',
      cloudConnectedTitle: 'Бухьун',
      cloudConnectedPill: 'Бухьун',
      cloudAgentProvisioning: 'ХӀадур гьабула…',
      remoteUrlTitle: 'РикӀкӀад URL',
      remoteUrlDesc: 'РикӀкӀад дашбордал бэкендал базал URL. Путал префиксал хӀалтӀизаризе бегьула, масала /openamer.',
      probing: 'Гьаб шлюз авторизация кин гьабулеб хал гьабула…',
      probeError: 'Гьаб шлюзде щвезе кьунгутӀи. URL хал гьабе — жаваб кьунагӀан авторизациялъул метод бихьила.',
      signedIn: 'Жаниве кьун',
      signIn: 'Жаниве кье',
      signOut: 'КъватӀи кке',
      authTitle: 'Аутентификация',
      authSignedInPassword:
        'Гьаб шлюзоца логин ва пароль хӀалтӀизабула. Дуца системаялде жужана; сессия автоматически цӀигьабизе буго.',
      authSignedInOauth:
        'Гьаб шлюзоца OAuth хӀалтӀизабула. Дуца системаялде жужана; сессия автоматически цӀигьабизе буго.',
      authNeedsPassword:
        'Гьаб шлюзоца логин ва пароль хӀалтӀизабула. Гьаб десктоп аппликациялъе ихтияр кьезе, системаялде жужа.',
      tokenTitle: 'Сессиялъул токен',
      tokenDesc:
        'REST ва WebSocket-алъе хӀалтӀизабулеб дашбордалъул сессиялъул токен. ЦӀунун тараб токен тасдикъизе, холо тагьа.',
      savedToken: 'цӀунун тараб',
      pasteSessionToken: 'Сессиялъул токен лъезе',
      testRemote: 'Ремоут тест гьабизе',
      saveForRestart: 'Хадусе цӀидасан байбихьиялъе цӀуне',
      saveAndReconnect: 'ЦӀуне ва цӀидасан жуба',
      diagnostics: 'Диагностика',
      diagnosticsDesc:
        'Дуца хӀалтӀизабулеб файлалъул менеджералда desktop.log бихьизабе — шлюз байбихьичӀого хӀалтӀи кьолареб мехалъ пайдаланаб.',
      openLogs: 'Логаби рагьизе',
      incompleteTitle: 'Ремоут шлюз тӀубараб гьечӀо',
      incompleteSignIn: 'Ремоут-алде вахилалде, ремоут URL лъе ва системаялде жужа.',
      incompleteToken: 'Ремоут-алде вахилалде, ремоут URL ва сессиялъул токен лъе.',
      incompleteSignInTest: 'Тест гьабизелалде, ремоут URL лъе ва системаялде жужа.',
      incompleteTokenTest: 'Тест гьабизелалде, ремоут URL ва сессиялъул токен лъе.',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config-алдаса хост-алиас, яги гьездаго хъваялъе «Гьездаго».',
      sshHostCustom: 'Гьездаго (гьездаго хъвай)…',
      sshUserTitle: 'Пользователь',
      sshUserDesc: 'Тӏокӏаб = ~/.ssh/config яги гьабсагьат бугеб пользователь.',
      sshUserPlaceholder: '~/.ssh/config-алдаса',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Тӏокӏаб = 22 яги ~/.ssh/config-алда бугеб порт.',
      sshKeyTitle: 'Идентификациялъул файл',
      sshKeyDesc: 'Приватнияб ключалъул нух. Тӏокӏаб = ssh-agent яги ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer-алъул нух (тӏалаб гьечӏо)',
      sshOpenAmerPathDesc: 'Дистанциялда бугеб openamer бинариялъул тӏубараб нух. Тӏокӏаб = автодетект.',
      sshOpenAmerPathPlaceholder: 'автодетект',
      sshTestConnection: 'SSH тест',
      sshConnect: 'Рехсей',
      sshButtonsHint: 'Цӏуни гӏулеб гьабизе бачӏунеб рагъуда хӏалтӏила. «Рехсей» гьабсагьат цӏидаса рехсей гьабула.',
      sshIncompleteHost: 'Рехсей гьабизегӏан SSH хост хъвай.',
      sshErrUnreachable: 'Гьеб хост-алде SSH-алдаса щвезе кьвагьизегӏо. Хост, порт ва сеть проверка гьабе.',
      sshErrAuth:
        'SSH аутентификация гьикъизе кьвагьизегӏо. Ключ ssh-agent-алде бала (ssh-add) яги ~/.ssh/config-алда IdentityFile лъе — OpenAmer ssh интерактиваб гуреб хӏалтӏизабула.',
      sshErrHostKey:
        'Хост-ключалъул хӏалалъизе гьабун буго дунго ахирисес рехсей гьабураб мехалдаса. Гьеб тӏалаб букӏин проверка гьабе, цӏидаса ssh-keygen -R <host> хӏалтӏизабе ва цӏидаса рехсей гьабе.',
      enterUrlFirst: 'Тӏоцебе цӏахӏияб URL хъвай.',
      restartingTitle: 'Шлюзлъул бухьен цӏидаса байбихьула.',
      savedTitle: 'Шлюзалъул настройкаби рикӏкӏана.',
      restartingMessage: 'OpenAmer Desktop рикӏкӏарал настройказдалъун цӏидаса бухьина — шелл кӏуцӏун ккола.',
      savedMessage: 'Хадусе цӏидаса байбихьизе рикӏкӏана.',
      reachableTitle: 'Цӏахӏияб шлюз бухьине бегьула.',
      signedOutTitle: 'Къватӏ вахъана.',
      signedOutMessage: 'Цӏахӏияб шлюзалъул сессия чӏванкӏана.',
      failedLoad: 'Шлюзалъул настройкаби рещтӏичӏо.',
      signInFailed: 'Жаниве вахъи кьибилачӏо.',
      signOutFailed: 'Къватӏ вахъи кьибилачӏо.',
      testFailed: 'Цӏахӏияб шлюзалъул тест кьибилачӏо.',
      applyFailed: 'Шлюзалъул настройкаби хӏалтӏизаризе кьибилачӏо.',
      saveFailed: 'Шлюзалъул настройкаби рикӏкӏизе кьибилачӏо.',
      sshTitle: 'SSH-алдалъун бухьине.',
      sshDesc:
        'OpenAmer SSH-алдалъун цӏахӏияб бакӏалда байбихьула ва гьаб аппалде туннелалдалъун бухьула — дуца байбихьизе яги къватӏибе кьезе щибниги гьечӏо. Хост-алде ключалдалъун хӏалтӏулеб SSH-бухьен гьабизе ккола.',
      sshTrustHint: 'Тӏоцебе кьураб хост-ключ тӏаде щвезабула ва пин гьабула; хадусеб хиса-басиялдалъун кьибила.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, яги ~/.ssh/config-алдаса Host-алиас.',
      sshHostPick: 'Хост хисизе…',
      sshErrNotInstalled:
        'OpenAmer рикъараб хостда лъуларо. Гьениб гьеб лъе (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) яги OpenAmer-алъул нух тӀами.',
      sshErrPlatform:
        'Квешалъулареб рикъараб платформа. OpenAmer Desktop SSH режималъ Linux, macOS ва Windows рикъарал хостал кӀола.',
      sshErrTimeout: 'SSH цӀам гӀуцӀиялъул заман бахъана. Хост щвезе бегьуларо яги кьижараб буго.',
      sshErrUpdateRequired: 'Desktop SSH-лдалъун цӀам гӀуцӀизе цебе рикъараб хостда OpenAmer цӀигьабизе.',
      sshErrUnknown: 'SSH цӀам гӀуцӀи квешалъана.',
      profileConnection: profile =>
        `Connessione utilizzata solo quando “${profile}” è il profilo attivo. Scegli 'Usa gateway predefinito' per rimuovere l'override.`,
      cloudTitle: 'OpenAmer НакӀкӀ',
      cloudSignInTitle: 'OpenAmer НакӀкӀ',
      cloudOrgRole: role => `Ruolo: ${role}`,
      cloudConnectedTo: name => `Connesso a ${name}.`,
      cloudStatusLabel: status => `ХӀал: ${status}`,
      signInWith: provider => `Accedi con ${provider}`,
      authNeedsOauth: provider =>
        `Questo gateway utilizza OAuth. Accedi con ${provider} per autorizzare l'app desktop.`,
      existingToken: value => `Token esistente ${value}`,
      connectedTo: (baseUrl, version) => `Connesso a ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Raggiungibile: ${host} (${platform}) — OpenAmer trovato`
    },
    mcp: {
      reloadFailed: 'MCP цIигьун бажаричIо',
      savedTitle: 'MCP сервер хъван буго',
      newServer: 'ЦIияб сервер',
      reload: 'MCP цIигьизе',
      reloading: 'ЦIигьун буго...',
      emptyTitle: 'MCP серверал гьечIо',
      emptyDesc: 'MCP инструментал рихьизаризе stdio яги HTTP сервер жубай.',
      disabled: 'хIалтIуларо',
      editServer: 'Сервер хисизабизе',
      name: 'ЦIар',
      serverJson: 'Сервер JSON',
      remove: 'Боса',
      saveServer: 'Сервер хъвай',
      test: 'Дандекьи тест',
      testing: 'Тест гьабун буго...',
      testFailed: 'Дандекьи бажаричIо',
      tabServers: 'Серверал',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталог гьабулеб буго...',
      catalogLoadFailed: 'MCP каталог гьабизе бажаричIо',
      loading: 'MCP серверал гьарула...',
      failedLoad: 'MCP конфигурация гьаризе квешалъана',
      nameRequiredTitle: 'ЦӀар ккола',
      nameRequiredMessage: 'Гьаб MCP сервералъе конфигурациялъул ключ кьуге.',
      objectRequired: 'Сервералъул конфигурация JSON объект букӀине ккола.',
      invalidJson: 'MCP JSON квеш буго',
      saveFailed: 'ТӀагӀинабизе квешалъана',
      removeFailed: 'Босизе квешалъана',
      gatewayUnavailableTitle: 'Гейтвей гӀоларо',
      gatewayUnavailableMessage: 'MCP цӀидасан гьабизе цебе гейтвей цӀидасан гӀуцӀе.',
      reloadedTitle: 'MCP инструментал цӀигьана',
      reloadedMessage: 'ЦӀиял инструментаздалъул схемаби цӀиял сверабазда рекъола.',
      catalogEmpty: 'Каталогалъул записаби гьечӀо.',
      catalogInstalled: 'Лъураб',
      catalogEnabled: 'КӀваркьун буго',
      catalogNeedsInstall: 'Бухьизабизе ккола',
      catalogInstall: 'Лъе',
      catalogInstalling: 'Лъулеб буго…',
      catalogEnvRequired: 'Лъазе кколаго къиматал лъе, установка гьабизе цебе.',
      statusConnecting: 'РещтӀизабулеб буго…',
      statusNeedsAuth: 'Аутентификация ккола',
      statusError: 'ГъалатӀ',
      statusOff: 'КъечӀчӀун гьечӀо',
      allServers: 'Киналго серверал',
      authenticatedTitle: 'Аутентификация гьабун буго',
      waitingForBrowser: 'Браузер кӀалъулеб буго…',
      authenticate: 'Аутентификация гьабе',
      unsavedConnect: 'Хъурар гьечӀо — mcp.json хъвай рещтӀизабизе.',
      noOutput: 'Бахъи гьечӀо.',
      savedMessage: name => `${name} хӀалтӀизабула MCP цӀидасан борхана хадуб.`,
      testOk: count => `Connesso — ${count} strumento${count === 1 ? '' : 's'} disponibile`,
      enableServer: name => `Abilita ${name}`,
      disableServer: name => `Disabilita ${name}`,
      serverEnabled: name => `${name} хӀалтӀизабуна — цӀиял сессиязда хӀалтӀизабула.`,
      serverDisabled: name => `${name} хӀалтӀизаби тӀезабуна — цӀиял сессиязда хӀалтӀизабула.`,
      toggleFailed: name => `Impossibile commutare ${name}`,
      catalogInstallStarted: name => `Installazione di ${name}... verrà applicato alle nuove sessioni al termine.`,
      catalogInstallFailed: name => `Installazione di ${name} fallita`,
      catalogEnvPrompt: name => `${name}-алъе лъазабиялъул маълуматал хӀажат руго`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} хӀалтӀизабуна`,
      authenticatedMessage: (server, count) => `${server}: ${count} алатал`,
      enableTool: tool => `Abilita ${tool}`,
      disableTool: tool => `Disabilita ${tool}`
    },
    keys: {
      loading: 'API ключал ва креденциалал гьарула...',
      failedLoad: 'API ключал гьаризе квешалъана',
      empty: 'Гьаб категориялда гьанже щиниги настройка гьабичӀо.'
    },
    model: {
      loading: 'Моделалъул конфигурация бухьизабун буго…',
      appliesDesc: 'ЦӀиял сессиязе рекъола. Актив гьабун бугеб чат хисизе композералда моделалъул пикер хӀалтӀизабе.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Лъазабула...',
      defaultsLabel: 'Стандартал',
      reasoning: 'БахӀс',
      reasoningOff: 'ГьечӀо',
      defaultsFailed: 'Моделалъул стандартал хъвазе кӀвечӀо',
      auxiliaryTitle: 'Кумекал моделал',
      resetAllToMain: 'Кинабго аслияб моделалде сверизе',
      auxiliaryDesc:
        'Кумекал хӀалтӀаби стандарталъ аслияб моделалда гьарула. Аслияб моделалъул бакӀалда хӀалтӀизабизе щибниги хӀалтӀиялде батӀияб модель лъе.',
      setToMain: 'Аслияб моделалде лъе',
      change: 'Хисизе',
      autoUseMain: 'авто · аслияб модель хӀалтӀизабизе',
      providerDefault: '(провайдералъул стандарт)',
      fallbackAdd: 'Резервалъул модель жубазе',
      fallbackEmpty: 'Резервалъул моделал гьечӀо — стандартияб модель хӀалтӀизабула, гьеб кӀвечӀони.',
      notInCatalog: 'Гьаб провайдералъул моделазул сияхӀалда гьечӀо — чӀезариял резервалде сверула.',
      tasks: {
        vision: {
          label: 'Рижи',
          hint: 'Сураталъул талкъи'
        },
        web_extract: {
          label: 'Вебалдаса босизе',
          hint: 'Гьумералъул кӀуцалъи'
        },
        compression: {
          label: 'КъатӀи',
          hint: 'Контекст къатӀи'
        },
        skills_hub: {
          label: 'Гьунаразул центр',
          hint: 'Гьунар балагьи'
        },
        approval: {
          label: 'Къобалъи',
          hint: 'Гьакъилаб авто-къобалъи'
        },
        mcp: {
          hint: 'MCP алаталъул маршрутизация',
          label: 'MCP'
        },
        title_generation: {
          label: 'ТӀадалъи гьаби',
          hint: 'Сессиялъул тӀадалъаби'
        },
        curator: {
          label: 'Куратор',
          hint: 'Гьунар хӀалтӀизабиялъул хал-ах'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — это действующая модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска списывается с его провайдера.',
      staleAux: (count, names, provider) =>
        `${count} кумекалъулаб тӀугьдул${count === 1 ? '' : 's'} (${names}) гӀицӀго ${provider} тӀад хӀалтӀула, дур аслияб модель гуреб.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить эталонную модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Аккаунт цолъизе',
      haveApiKey: 'API ключ бугони?',
      intro:
        'Подпискалдалъун жубазе — API ключ копия гьабизе кколаро. OpenAmer браузералда жубай гьабизе кьола, гьаниго приложенилда.',
      connected: 'Цолъун буго',
      collapse: 'КъатӀизе',
      connectAnother: 'Цоги провайдер цолъизе',
      otherProviders: 'Цоги провайдерал',
      disconnect: 'Цолъи бакъизе',
      disconnectInTerminal: 'Къот1изе (терминалалда бахъиялъул команда лъула)',
      removedTitle: 'Аккаунт бахъана',
      noProviderKeys: 'Провайдерзабазул API ключал гьеч1о.',
      searchKeys: 'Провайдерзаби халбихьизе…',
      noKeysMatch: 'Дуда жагьарал провайдерзаби гьеч1о.',
      localEndpoint: {
        title: 'Локалияб / жиндирго эндпоинт',
        description:
          'OpenAmer щибниги OpenAI-ялъе рекъараб эндпоинталде т1асх1амизабе (Zyphra, vLLM, llama.cpp, Ollama, ва ц.).'
      },
      loading: 'Провайдерзаби рещт1ула…',
      removeConfirm: provider => `Rimuovere ${provider}?`,
      removeExternalGeneric: provider => `${provider} жиндирго CLI-ялъ нухмалъи гьабула — гьениса тӀагӀинабе.`,
      removeKeyManaged: provider =>
        `${provider} API-ялъул кӀулалдалъун гӀуцӀула. «API-ялъул кӀулал» гӀахьалалдаса тӀагӀинабе.`,
      removeTerminalConfirm: (provider, command) =>
        `Sconnettere ${provider}? Questo eseguirà "${command}" nel terminale per cancellare le credenziali.`,
      removeTerminalRunning: provider => `Esecuzione disconnessione ${provider} nel terminale…`,
      removedMessage: provider => `${provider} нахъе бахъана.`,
      failedRemove: provider => `Impossibile rimuovere ${provider}`
    },
    sessions: {
      loading: 'Архивалде лъурал сессиял рещт1ула…',
      archivedTitle: 'Архивалде лъурал сессиял',
      emptyArchivedTitle: 'Архивалде щибниги лъуларо',
      emptyArchivedDesc: 'Чат архивалде лъе, гьениб къулазе.',
      unarchive: 'Архивалдаса бахъизе',
      deletePermanently: 'Т1убанго бахъизе',
      restored: 'Буссинабит1ун',
      autoArchiveTitle: 'Автоматически архивалде лъе къалмич1ел чатал',
      autoArchiveDesc:
        'Цо заман г1уц1ич1ел чатал автоматически архивалде лъе. Къайида лъурал чатал архивлъуларо, ва щибниги т1аг1инабуларо — архивалде лъурал чатал гьенире гоча.',
      autoArchiveDaysLabel: 'Архивалде лъизе хадуб',
      autoArchiveDaysUnit: 'активлъи гьеч1ол къоял',
      autoArchiveFailed: 'Автоархив хисизабизе кIоларо',
      defaultDirTitle: 'Проекталъул гIадатияб директория',
      defaultDirDesc:
        'ЦIиял сессиял гьаб папкаялдаса байбихьула, цогидаб бищичIого. Гьеб тезе — васасул директория хIалтIизабизе.',
      change: 'Хисизе',
      choose: 'Бищизе',
      clear: 'ТIаса гIунтIизе',
      notSet: 'ГIуцIичIого',
      failedLoad: 'Архивалъул сессиял бегьизе кIоларо',
      unarchiveFailed: 'Архивалдаса рахъизе кIоларо',
      deleteFailed: 'ГIунтIизе кIоларо',
      updateDirFailed: 'ГIадатияб директория хисизабизе кIоларо',
      clearDirFailed: 'ГIадатияб директория тIаса гIунтIизе кIоларо',
      archivedIntro:
        'Archived chats are hidden from the sidebar yet retain all their messages. Ctrl/⌘-click a chat in the sidebar to archive it.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Eliminare definitivamente "${title}"? L'operazione è irreversibile.`,
      defaultDirUpdated: 'Default project folder refreshed — begin a fresh chat (Ctrl/⌘+N) to apply.',
      defaultsTo: label => `Predefinito su ${label}.`
    },
    toolsets: {
      noProviderOptions:
        'Гьаб арузда провайдер опцияби гьечӀо — гьеб лъезе, ва гьаб гьанжесеб бакӀарунца хӀалтӀизе буго.',
      noProviders: 'Гьаб арузда гьанже провайдерзаби гьечӀо.',
      ready: 'ХӀадур',
      needsSignIn: 'Жаниве вугьине ккола',
      needsSetup: 'БакӀарун гьабизе ккола',
      openamerIncluded: 'OpenAmer абонементалда гъорлъ буго — хӀалтӀизабизе OpenAmer Portal-де вугьине ккола.',
      openamerAuthNeededTitle: 'OpenAmer Portal-де вугьин',
      openamerAuthSignIn: 'Жаниве вугьин',
      openamerAuthDoneTitle: 'OpenAmer Portal хурхараб',
      openamerAuthDoneMessage: 'Абонементалъул бэкендал гьанже хӀалтӀула.',
      openamerAuthFailed: 'OpenAmer Portal-де вугьин лъугӀчӀо',
      noApiKeyRequired: 'API ключ кколаро.',
      postSetupInstalledHint: 'БакӀараб. БакӀарун гьабизе цӀигеж гьабизе, щибниги битӀун гьечӀони.',
      postSetupRun: 'БакӀарун гьабизе',
      postSetupRerun: 'БакӀарун гьабизе цӀигеж',
      postSetupInstalled: 'БакӀараб',
      postSetupRunning: 'БакӀарун буго…',
      postSetupStarting: 'Байбихьун буго…',
      postSetupCompleteTitle: 'БакӀарун гьабизе лъугӀана',
      postSetupErrorTitle: 'БакӀарун гьабизе гъалатӀалгун лъугӀана',
      loadingConfig: 'Конфигурация бегьула',
      savedTitle: 'Креденциал цIунун буго',
      removedTitle: 'Креденциал тIаса гIунтIизабуна',
      set: 'ГIуцIизабизе',
      notSet: 'ГIуцIичIого',
      selectedTitle: 'Провайдер бищинабуна',
      failedLoad: 'АлатIалъул конфигурация бегьизе кIоларо',
      webCapabilityUnset: 'лъун гьечӀо',
      webUseForSearch: 'Жагъуризе хӀалтӀизабизе',
      webUseForExtract: 'Бахъизе хӀалтӀизабизе',
      webUsedForSearch: 'Жагъуриялъул бекенд',
      webUsedForExtract: 'Бахъиялъул бекенд',
      loadingModels: 'Моделазул каталог бучӀула...',
      modelSectionTitle: 'Модель',
      modelInUse: 'ХӀалтӀизабула',
      modelDefault: 'гӀадатияб',
      modelInactiveHint: 'Гьелъул модель хисизе гьаб бекенд цебе тӀасабе.',
      modelSelectedTitle: 'Модель тӀасабун',
      terminalBackend: {
        sectionTitle: 'ТӀубазабиялъул бекенд',
        loading: 'ТӀубазабиялъулал бекендал хьихьула…',
        failedLoad: 'Терминалалъул бекендал бучӀизе кӀвечӀо',
        ready: 'ХӀадур',
        needsSetup: 'ГӀуцӀи гьабизе кколеб',
        unavailable: 'ГьечӀо',
        inUse: 'ХӀалтӀизабула',
        selectedTitle: 'Бекенд тӀасабун',
        needsSetupHint: 'Гьаб бекенд гьанже тӀасабизе бегьула — гӀуцӀи тӀубазегӀан командал хӀалтӀуларо.',
        selectedMessage: backend =>
          `I comandi del terminale ora vengono eseguiti tramite ${backend}. Si applica alle nuove sessioni.`,
        failedSelect: backend => `Impossibile selezionare ${backend}`
      },
      savedMessage: key => `${key} цӀигьабуна.`,
      removedMessage: key => `${key} нахъе бахъана.`,
      failedSave: key => `Salvataggio di ${key} fallito`,
      failedRemove: key => `Rimozione di ${key} fallita`,
      failedReveal: key => `Impossibile mostrare ${key}`,
      removeConfirm: key => `Rimuovere ${key} da .env?`,
      selectedMessage: provider => `${provider} гьанже хӀалтӀулеб буго.`,
      failedSelect: provider => `Impossibile selezionare ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} цӀунун буго, амма OpenAmer Порталалде лъугьинегӀан хӀалтӀизе байбихьиларо.`,
      postSetupHint: step =>
        `Questo backend richiede un'installazione unica (${step}). Viene eseguito su questa macchina — potrebbero volerci alcuni minuti.`,
      postSetupCompleteMessage: step => `${step} лъуна.`,
      postSetupErrorMessage: step => `Controlla il log ${step}.`,
      postSetupFailed: step => `Esecuzione configurazione ${step} fallita`,
      webSearchActive: backend => `Балагьи: ${backend}`,
      webExtractActive: backend => `Estrai: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} гьанже веб ${capability} хӀалтӀизабула.`,
      failedSelectCapability: provider => `Impossibile impostare ${provider}`,
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} цӀиял сессиязда хӀалтӀизабула.`,
      failedSelectModel: model => `Impossibile selezionare ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Жиндирго эндпоинтал',
      delete: 'Эндпоинт гьукъизе',
      emptyTitle: 'Жиндирго эндпоинтал гьечӀо',
      emptyDesc: 'Гъоркье ОпенАИ-ялъе рекъараб эндпоинт жубала.',
      providerId: 'Провайдерлъул ID',
      endpointUrl: 'Эндпоинталъул URL',
      defaultModel: 'Стандартияб модель',
      apiKey: 'API кӀул',
      useForNewChats: 'ЦӀиял чатазда хӀалтӀизабизе',
      discover: 'Олома модели',
      newEndpoint: 'Нова эндпоинта'
    },
    computerUse: {
      checking: 'Проверка статуса Компьютерное использование…',
      installHint: 'Установи бэкенд cua-драйвера ниже, чтобы управлять этой машиной.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Здоровье драйвера',
      ready: 'Компьютерное использование готово. Попроси агента захватить приложение и покликать.'
    },
    uninstall: {
      dangerZone: 'Опасная зона',
      confirm: 'Подтвердить удаление',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только Chat GUI',
      guiDesc: 'Убрать это настольное приложение. Агент OpenAmer, твой конфиг и чаты остаются.',
      guiConsequence: 'настольный Chat GUI (это приложение и его данные)',
      liteTitle: 'Удалить GUI + агента, сохранить мои данные',
      liteDesc: 'Убрать приложение и агента OpenAmer, но сохранить конфиг, чаты и секреты для будущей переустановки.',
      liteConsequence: 'Chat GUI и агент OpenAmer (конфиг, чаты и секреты сохраняются)',
      fullTitle: 'Удалить всё',
      fullDesc:
        'Убрать приложение, агента и все пользовательские данные — конфиг, чаты, запланированные задачи, секреты, логи.',
      fullConsequence: 'ВСЁ — Chat GUI, агент OpenAmer и все твои конфиги, чаты, секреты и логи'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог автопополнения',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма автопополнения «пополнять до»',
      turnOffQuestion: 'Отключить автопополнение?',
      turnOff: 'Отключить',
      disable: 'Исключити',
      openVerification: 'Открыти страницу за верификация',
      dismiss: 'Отклонити',
      waiting: 'Чака се линк за верификация…',
      verifyToContinue: 'Верифицирайте, за да продължите',
      openPortal: 'Открыти портал',
      currentPlan: 'Текущ план',
      scheduled: 'Планирано',
      downgrade: 'Понижаване на плана',
      backToBilling: 'Назад към плащането',
      plans: 'Планове',
      noPlans: 'В момента няма планове, към които може да се премине.',
      tryAgain: 'Опитайте пак'
    },
    memoryProvider: {
      loadFailed: error => `Настройките на доставчика на памет не се заредиха: ${error}`,
      retry: 'Повтори',
      loading: 'Зареждане на настройките на доставчика на памет...',
      settingsTitle: label => `${label} настройки`,
      pillSet: label => `${label} е зададено`,
      pillUnset: label => `${label} не е зададено`,
      fullConfig: 'Пълна конфигурация…'
    }
  },
  skills: {
    tabSkills: 'Гьунарзаби',
    tabToolsets: 'Алатзаби',
    tabHub: 'Хабалда балагьизе',
    all: 'Киналго',
    searchSkills: 'Гьунарзаби жагъизе...',
    searchToolsets: 'Алатзаби жагъизе...',
    refresh: 'Гьунарзаби цӀигьабизе',
    refreshing: 'Гьунарзаби цӀигьарула',
    loading: 'Ихтиярал букӀула...',
    noSkillsTitle: 'Гьунарзаби лъугьинчо',
    noSkillsDesc: 'КӀудияб жагъи яги батӀияб категория хӀалбихье.',
    noToolsetsTitle: 'Алатзабазул гӀуцӀи лъугьинчо',
    noToolsetsDesc: 'КӀудияб жагъиялъул суал хӀалбихье.',
    noDescription: 'Сипат гьечӀо.',
    configured: 'ГӀуцӀараб',
    needsKeys: 'Ключал къваригӀула',
    visionModelHint:
      'Бербахъиялъ хӀалтӀизабула дур кумекалъулаб моделалъул гӀуцӀи — сураталъе шапагӀат гьабизе лъикӀалъулада модел цибго хвела, гьанир провайдералъул гуреб.',
    visionModelLink: 'Бербахъиялъул модель Настройкаби → Моделаби хвее.',
    skillsLoadFailed: 'Гьунарзаби букӀизе кӀвечӀо',
    toolsetsRefreshFailed: 'ГӀирсгӀун цӀикӀкӀинаризе лъугьинчо',
    skillEnabled: 'ХӀунар гӀуцӀараб',
    skillDisabled: 'ХӀунар гӀуцӀичӀеб',
    toolsetEnabled: 'ГӀирсгӀун гӀуцӀараб',
    toolsetDisabled: 'ГӀирсгӀун гӀуцӀичӀеб',
    sortMostUsed: 'Бищун хӀалтӀизабулеб',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Бищун хӀалтӀизабулеб',
    sortLeastUsedAsc: '↑ Бищун дагьаб хӀалтӀизабулеб',
    enableAll: 'Киналго гӀуцӀизе',
    disableAll: 'Киналго гӀуцӀичӀого тезе',
    disableUnused: 'ХӀалтӀизабуларел гӀуцӀичӀого тезе',
    bulkNoChange: 'Хисариялъе щибниги гьечӀо.',
    provenance: {
      agent: 'Лъазабураб',
      bundled: 'Жаниб бугеб',
      hub: 'Центр'
    },
    changesApplyNewSessions: 'Хисариял цӀиял сессиязда тӀад хӀалтӀизарула.',
    skillUpdated: 'ХӀунар цӀикӀкӀинабураб',
    edit: 'Хисабизе',
    archive: 'Архив',
    skillArchivedTitle: 'Гьунар архив гьабун буго',
    skillArchivedMessage: 'openamer curator restore-дал букIине бегьула.',
    hub: {
      searchPlaceholder: 'Гьунаразул хаб жуба',
      search: 'Жуба',
      searching: 'Жубалеб буго...',
      connectingHubs: 'Гьунаразул хабазде хурхине...',
      connectedHubs: 'Хурхина ругел хабал:',
      featured: 'ТIаде кьун ругел гьунарал',
      landingHint:
        'Официалаб индекс, GitHub ва жамигIаталъул источниказдаса чIунтIизаризе бегьулел гьунарал хабалдаса жуба.',
      noResults: 'Хабалда данде кIуцал гьунарал щвачIо.',
      installed: 'ЧIунтIизарун руго',
      install: 'ЧIунтIизабизе',
      installing: 'ЧIунтIизабулеб буго...',
      uninstall: 'ЧIунтIизаби тезе',
      uninstalling: 'ЧIунтIизаби тезелеб буго...',
      updateAll: 'ЧIунтIизарурал цIигьизаризе',
      updating: 'ЦIигьизарулеб буго...',
      preview: 'ЦебетIей',
      scan: 'Скан гьабизе',
      scanning: 'Скан гьабулеб буго...',
      close: 'Кьун',
      files: 'Файлал',
      noReadme: 'Гьаб скиллалда SKILL.md превью гьечIо.',
      trust: {
        builtin: 'Жаниб бугеб',
        trusted: 'Божулеб',
        community: 'ЖамагIат'
      },
      verdictSafe: 'ХIинкъи гьечIеб',
      verdictCaution: 'ХIинкъи',
      verdictDangerous: 'ХIинкъи бугеб',
      policyAllow: 'Установка гьабизе бегьула',
      policyAsk: 'Установкалда цебе хал гьабе',
      policyBlock: 'Политикалъ установка гьабизе кьун',
      noFindings: 'Безопасносталъул хIинкъаби гьечIо.',
      updateStarted: 'Установка гьарурал скиллал обновление гьарула...',
      actionFailed: 'Скиллалъул действие гьабизе кьун',
      actionLog: 'Действиялъул лог',
      loadFailed: 'Скиллазул хаб загрузка гьабизе кьун',
      previewFailed: 'Скиллалъул превью гьабизе кьун',
      scanFailed: 'Безопасносталъул скан гьабизе кьун',
      searchFailed: 'Хабалъул поиск гьабизе кьун',
      resultCount: (count, ms) => `${count} хӀасил${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Timeout: ${sources}`,
      findings: count => `${count} батараб жо${count === 1 ? '' : 's'}`,
      installStarted: name => `Installazione di ${name}...`,
      uninstallStarted: name => `Disinstallazione di ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} алатазул набор хӀалтӀизарун руго`,
    configureToolset: label => `Configura ${label}`,
    toggleToolset: label => `Attiva/disattiva set di strumenti ${label}`,
    appliesToNewSessions: name => `${name} цӀиял сессиязда хӀалтӀизабула.`,
    failedToUpdate: name => `Impossibile aggiornare ${name}`,
    bulkUpdated: count => `ЦӀиял сессиязулъе ${count} ${count === 1 ? 'item' : 'items'} цӀигьабуна.`,
    usageCount: count => `usato ${count}×`,
    emptyNoneFound: noun => `Nessun ${noun} trovato`,
    emptyNothingMatches: query => `Nessuna corrispondenza per “${query}”.`,
    emptyNoneAvailable: noun => `Nessun ${noun} ancora disponibile.`,
    tabPlugins: 'Плагиналъав',
    searchPlugins: 'Плагиналъав гьабизе...',
    pluginsCount: n => `${n} плагинал`,
    pluginsEmptyTitle: 'Плагиналъав расуларелъула',
    pluginsEmptyDesc: 'Гьабизе Git репозиторийиз цо плагин — агент-плагиналъав актив гьабизе гьайиго гьабураб',
    pluginsNoMatch: 'Гьаб поиск-алъул плагин расуларелъуула',
    pluginsLoadFailed: 'Плагиналъав загрузка гьабизе бегьуларелъула',
    pluginsInstall: 'Установить',
    pluginsInstallOk: name => `Плагин "${name}" установка гьабизе гьабураб`,
    pluginsInstallFailed: 'Установка бегьуларелъула',
    pluginsInstallPlaceholder: 'owner/repo яги https://github.com/owner/repo',
    pluginsRescan: 'Рескан',
    pluginsRescanFailed: 'Рескан бегьуларелъула',
    pluginsStatusDisabled: 'дизактивияб',
    pluginsStatusEnabled: 'активияб',
    pluginsSearchFailed: 'GitHub поиск бегьуларелъула',
    pluginsDiscoverAction: query => `GitHub-алда поиск гьабизе "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозиториев с тегом openamer-plugin по запросу "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub-алда "${query}" расуларелъула — поиск гьабураб openamer-plugin топик лъикьураб репозиторийав, ва неавторизованный GitHub поиск лимит гьабураб. Гьабизе owner/repo гьабизе`,
    pluginsStatusInactive: 'инактив',
    pluginsToggleFailed: 'Плагиналъул статус гьабизе бегьуларелъула'
  },
  starmap: {
    title: 'Памяталъул граф',
    close: 'Памяталъул граф къатӀе',
    refresh: 'ЦӀигьизе',
    memory: 'Память',
    filterAll: 'Киналго',
    filterUsed: 'ХӀалтӀизабураб',
    filterLearned: 'Лъазабураб',
    viewGraph: 'Граф',
    loadFailed: 'Памяталъул граф лъезе кьоларо',
    loading: 'Лъезабула…',
    emptyTitle: 'Лъазабурабниги гьечӀо',
    emptyDesc: 'OpenAmer-ас хӀалтӀиялъе гьунар ва память гьабулаго, гьанир бихьула.',
    share: 'Карта бутӀизе',
    shareHint:
      'Гьаб карта бутӀизе код копия гьабе, яги лъезе цо код лъе. Гьелда макет гурони гьечӀо, дур память яги гьунаралъул текст гьечӀо.',
    shareTitle: 'Карта импорт / экспорт',
    sharePlaceholder: 'Картаялъул код лъе…',
    copy: 'Картаялъул код копия гьабе',
    copied: 'Копия гьабуна!',
    importMap: 'Карта импорт гьабе',
    importBtn: 'Лъе',
    importEmpty: 'Картаялъул код лъе, гьеб рагьизе.',
    importedBadge: 'Импорт гьабураб карта',
    resetToMine: 'Нахъе дир картаялде',
    subtitle: (nodes, clusters) => `${nodes} махщел ${clusters} категориялда`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} бугеб карта цӀалана.`
  },
  agents: {
    close: 'Агентал кьура',
    title: 'ГъветӀ гьабизе',
    subtitle: 'Гьаб рагъалда субагентазул бихьулеб активность.',
    emptyTitle: 'Бихьулел субагентал гьечӀо',
    emptyDesc: 'Рагъалъ хӀалтӀи тӀадкъайила, лъимал агентал гьениб прогресс биччала.',
    running: 'ХӀалтӀулев',
    failed: 'Къурулъун',
    done: 'ЛъугӀана',
    streaming: 'Стриминг',
    files: 'Файлал',
    ageNow: 'гьанже',
    moreFiles: count => `+${count} altri file`,
    delegation: index => `Delega ${index}`,
    workers: count => `${count} хӀалтӀухъаби`,
    workersActive: count => `${count} хӀалтӀулел`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} хӀалтӀулел`,
    failedCount: count => `${count} рекъечӀел`,
    toolsCount: count => `${count} алатал`,
    filesCount: count => `${count} файлал`,
    updatedAgo: age => `aggiornato ${age}`,
    ageSeconds: seconds => `${seconds} сек. цебе`,
    ageMinutes: minutes => `${minutes} мин. цебе`,
    ageHours: hours => `${hours} сагӀ. цебе`,
    ageDays: days => `${days} къо цебе`,
    durationSeconds: seconds => `${seconds} сек.`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} сек`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Командаялъул центр кьура',
    paletteTitle: 'Командаялъул палитра',
    back: 'Нахъе',
    searchPlaceholder: 'ЦӀехезе сессиял, ритӀухъелал ва хӀалтӀаби',
    goTo: 'Гьенире',
    goToSession: 'Сессиялде гьенире',
    branches: 'ГІаркьал',
    commands: 'Командаби',
    commandCenter: 'Командабазул марказ',
    appearance: 'ТӀасалъи',
    settings: 'Настройкаби',
    changeTheme: 'Тема хисизе',
    changeColorMode: 'Рангъалъул режим хисизе…',
    pets: {
      title: 'ХӀайванал',
      placeholder: 'ХӀайванал рахъизе…',
      loading: 'petdex галерея грузизабула…',
      error: 'petdex галереялде щвезе кӀоларо.',
      staleBackend: 'OpenAmer цӀидасан байбихьизе, хӀайванал хӀалтӀизаризе — бэкенд гьаб функциялде цеве букӀана.',
      empty: 'Рехсей гьабуларел хӀайванал гьечӀо.',
      turnOff: 'ЧӀвазе',
      turnOn: 'Багъизе',
      installed: 'ГӀунтӀизабун',
      generatedTag: 'Гьабун',
      adoptFailed: 'Гьаб хӀайван асизе кӀоларо.',
      toggleFailed: 'Гьаб хӀайван хисизе кӀоларо.',
      noneAvailable: 'ХӀайванал гьечӀо — гӀодоб цояб гӀунтӀизабизе битӀе.'
    },
    generatePet: {
      title: 'Хӏайван гьабизе',
      placeholder: 'Хӏайван сипат гьабизе…',
      promptHint: 'Сипат хъвазе, цинги Enter тӏаде кьезе — ункъго куц гьабизе.',
      readyHint: 'Enter тӏаде кьезе — дуца хъвараб сипаталдаса ункъго куц гьабизе.',
      generate: 'Гьабизе',
      generating: 'Гьабулеб буго…',
      retry: 'Кӏицӏизе',
      hatch: 'Баккизе',
      spawning: 'Баккилеб буго…',
      hatching: 'Дур хӏайван баккилеб буго…',
      hatchingSub: 'Гьим кьолеб буго…',
      hatched: 'Баккана!',
      hatchComposing: 'Цоцазда рекъон гьабулеб буго…',
      hatchSaving: 'Цӏакъго буго…',
      namePlaceholder: 'Дур хӏайванда цӏар кьезе',
      staleBackend: 'OpenAmer обновизе, хӏайванал гьабизе.',
      backgroundHint: 'Дуца гьаб кьун тезе бегьула — OpenAmer тӏубараб мехалда дуда хабар кьезе буго.',
      slowProviderHint: 'Гьаб цӏиккун минутал кколизе бегьула',
      remix: 'Ремикс',
      remixConfirmTitle: 'Гьаб куц ремикс гьабизе?',
      remixConfirmBody: 'Гьаб байбихьияб точка гьабун, цIиял драфтал гьарула. Гьабизе цIикIкIал минутал ккола.',
      genericError: 'Генерация гIунтIун гьечIо — цIида гьабизе бажарула яги маслигIат боса.',
      referenceImageTooLarge: 'Референс сурат чIогIго кIудияб. 16 МБ-алдаса гъоркь кколеб хIалтIизабе.',
      referenceImageInvalid: 'Гьаб референс сурат цIализе бажаричIо. PNG, JPG, WebP яги GIF хIалтIизабе.',
      adopt: 'Къабул гьабизе',
      startOver: 'ЦIидаса байбихьизе',
      hatchRow: (_state, done, total) => `Schizzo frame ${done} di ${total}…`
    },
    installTheme: {
      title: 'Тема лъезе…',
      pageTitle: 'Тема лъезе',
      placeholder: 'VS Code Marketplace-алда хъиргьизе...',
      loading: 'Marketplace-алда хъиргьула...',
      error: 'Marketplace-алде щвезе бажаричIо.',
      empty: 'Данде кколел темаби гьечIо.',
      install: 'Лъезе',
      installing: 'Лъола...',
      installed: 'Лъуна',
      installs: count => `${count} лъеял`
    },
    settingsFields: 'Настройкабазул майданзаби',
    mcpServers: 'MCP серверал',
    archivedChats: 'Архивалде лъурал чатал',
    sections: {
      maintenance: 'ХIалтIухъ гьаби',
      sessions: 'Сессияби',
      system: 'Система',
      usage: 'ХӀалтӀизаби'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резервон копиял, куратор ва памятьалъул магӀлумат',
      sessions: 'Сессиял басӀун ва тӀубазаризе',
      system: 'Статус, логал ва системаялъул гӀуцӀал',
      usage: 'Токен, къимат ва махщелалъул активность заманалда'
    },
    nav: {
      newChat: {
        title: 'ЦӀияб сессия',
        detail: 'ЦӀияб сессия байбихьизе'
      },
      settings: {
        title: 'Настройкаби',
        detail: 'OpenAmer десктоп настройка гьабизе'
      },
      skills: {
        title: 'Возможности',
        detail: 'Махщелал, инструментал ва MCP-серверал'
      },
      messaging: {
        title: 'Сообщениял',
        detail: 'Telegram, Slack, Discord ва цогидал настройка гьабизе'
      },
      artifacts: {
        title: 'Артефактал',
        detail: 'Гьарурал натижаби балагьизе'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессиязул панель',
        detail: 'Сессиял басӀун, закрепить гьабизе ва тӀубазаризе'
      },
      system: {
        title: 'Системаялъул панель',
        detail: 'Гейталъул статус, логал, цӀидасан байбихьизе/цӀигитӀизе'
      },
      usage: {
        title: 'ХӀалтӀизабиялъул панель',
        detail: 'Токен, багьа ва гьунаралъул активность'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сессиял',
    refresh: 'ЦӀигьабизе',
    refreshing: 'ЦӀигьабизе...',
    noResults: 'Рекъарал результатал гьечӀо.',
    pinSession: 'Сессия пин гьабизе',
    unpinSession: 'Сессия пин тезе',
    exportSession: 'Сессия экспорт гьабизе',
    deleteSession: 'Сессия нахъе босизе',
    noSessions: 'Гьанжего сессиял гьечӀо.',
    gatewayRunning: 'Хабаралъул шлюз хӀалтӀула.',
    gatewayStopped: 'Хабаралъул шлюз чӀвана.',
    restartGateway: 'Шлюз цӀидаса байбихьизе',
    gatewayRestartFailed: 'Шлюз цӀидаса байбихьизе гъалатӀ.',
    updateOpenAmer: 'OpenAmer цӀигьабизе',
    actionRunning: 'хӀалтӀула',
    actionDone: 'лъугьун',
    actionFailed: 'гъалатӀ',
    actionStartedWaiting: 'Амал байбихьана, статус гIезе...',
    loadingStatus: 'Статус кьучI гьабула...',
    recentLogs: 'Ахирисел логаял',
    noLogs: 'Логаял кьучI гьаричIо.',
    statSessions: 'Сессиял',
    statApiCalls: 'API-ялъул чIегIерлъи',
    statTokens: 'Токенал жанир/къватIире',
    statCost: 'Къимат (мухIкан)',
    loadingUsage: 'ХIалтIи кьучI гьабула...',
    retry: 'БатIиго байбихьи',
    dailyTokens: 'Къоялъул токенал',
    input: 'жанир',
    output: 'къватIире',
    noDailyActivity: 'Къоялъул хIалтIи гьечIо.',
    topModels: 'ТIадегIанасел моделал',
    noModelUsage: 'Моделазул хIалтIи гьечIо.',
    topSkills: 'ТIадегIанасел гьунарлъиял',
    noSkillActivity: 'Гьунарлъиялъул хIалтIи гьечIо.',
    logFile: 'Лог файл',
    logLevel: 'Даража',
    logSearchPlaceholder: 'Логалъул строкаби фильтр гьаре...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Доктор биччазе',
      doctorDesc: 'Установка, конфиг ва провайдерал сагьатлъи хал гьабе',
      securityAudit: 'Безопасносталъул аудит',
      securityAuditDesc: 'Конфиг ва скиллзаби хӀинкъиял настройказе балагьизе',
      backup: 'Бэкап гьабизе',
      backupDesc: 'Конфиг, ракӀалде щвей, скиллзаби ва сессияби ZIP гьаре',
      debugShare: 'Дебаг-шаринг',
      debugShareDesc: 'Редакция гьабураб отчет + логал цӀаре, шаринг-линкал щве (6 сагӀаталдаса авто-хвезе)',
      debugShareRunning: 'Отладкалъул отчет цӀун буго...',
      debugShareLinks: 'Шаринг-линкал',
      debugShareFailed: 'Дебаг-шаринг къурараб',
      copyLink: 'Линк копия гьабе',
      linkCopied: 'Линк копия гьабуна',
      curator: 'Скилл куратор',
      curatorDesc: 'Агенталъ гьарурал захӀмат скиллзаби архивалъе кьолеб фон-ревью',
      curatorPaused: 'Паузалда',
      curatorActive: 'Актив',
      curatorDisabled: 'Хвезарун',
      curatorNeverRan: 'БайбихьичӀо',
      pause: 'Бекъизе',
      resume: 'Хадубизе',
      runNow: 'ГьабсагӀат байбихьизе',
      memoryData: 'РакӀалъул баянал',
      memoryDataDesc: 'Жаниб бугел ракӀалъул файлал щибаб сессиялде жанире рещтӀула',
      builtinMemory: 'жаниб бугеб',
      memoryFile: 'Агенталъул ракӀ (MEMORY.md)',
      userFile: 'ГӀахьалчиясул профиль (USER.md)',
      empty: 'квакӀараб',
      resetMemory: 'РакӀ цӀигьабизе',
      resetUser: 'Профиль цӀигьабизе',
      resetAll: 'Киналго цӀигьабизе',
      resetFailed: 'РакӀ цӀигьабизе кӀвекьун',
      running: 'ХӀалтӀун буго...',
      viewLog: 'ГӀаммалъул журнал',
      curatorLastRun: when => `Ultima esecuzione ${when}`,
      memoryProvider: name => `Provider attivo: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Eliminare ${target}? L'operazione è irreversibile.`,
      resetDone: files => `Eliminato ${files}.`,
      actionStarted: name => `${name} байбихьана — журнал цӀалулеб буго...`,
      actionFailed: name => `${name} байбихьизе кӀвечӀо`
    },
    startInBranch: branch => `Nuova conversazione in ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Sessioni attive ${count}`,
    days: count => `${count} къо`,
    actualCost: cost => `effettivo ${cost}`,
    noUsage: period => `Nessun utilizzo negli ultimi ${period} giorni.`,
    actions: count => `${count} хӀаракатал`
  },
  messaging: {
    search: 'Хабарзаби цӀехезе...',
    loading: 'Хабарзабиялъул платформаби рещтӀула...',
    loadFailed: 'Хабарзабиялъул платформаби рещтӀизе кӀвекьун',
    states: {
      connected: 'Хурхараб',
      connecting: 'ЦӀунулеб',
      disabled: 'КъотӀараб',
      fatal: 'ГъалатӀ',
      gateway_stopped: 'Хабарзабиялъул гейтвей чӀванкъотун',
      not_configured: 'ГӀуцӀи ккола',
      pending_restart: 'ЦӀидасан байбихьи ккола',
      retrying: 'ЦӀидасан хӀалбихьулеб',
      startup_failed: 'Байбихьи кӀвечӀо'
    },
    unknown: 'Лъалареб',
    hintPendingRestart: 'Гьаб хиса-баси тӀубазе, статус баралдаса гейтвей цӀидасан байбихье.',
    hintGatewayStopped: 'ЦӀунизе, статус баралдаса гейтвей байбихье.',
    credentialsSet: 'Креденциали гӀуцӀун',
    needsSetup: 'ГӀуцӀи ккола',
    gatewayStopped: 'Хабарзабиялъул гейтвей чӀванкъотун',
    getCredentials: 'Дуца креденциали босе',
    openSetupGuide: 'ГӀуцӀиялъул руководство рагӀе',
    required: 'Кколеб',
    recommended: 'Бокьулеб',
    noTokenNeeded:
      'Гьаб платформаялда гьенир токен кколаро. ТӀаса гӀуцӀиялъул руководство хӀалтӀизабе, хадуб гъоркьаса гьеб хӀалтӀизабе.',
    enabled: 'ХӀалтӀизабулеб',
    disabled: 'Гьабизе бегьулареб',
    unsavedChanges: 'ЦӀунарал гурел хиса-басиял',
    saving: 'ЦӀунезабула...',
    saveChanges: 'Хиса-басиял цӀунизе',
    saved: 'ЦӀунана',
    replaceValue: 'ГьабсагӀат бугеб къимат хисизабизе',
    openDocs: 'Документация гьабизе',
    restartToApply: 'Гьаб хиса-баси gateway жубаралдаса хадуб хӀалтӀизе байбихьила.',
    restartToReconnect: 'ЦӀиял креденцијалал gateway жубаралдаса хадуб хӀалтӀизе байбихьила.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токен',
        help: '@BotFather-ца бот гьабизе, хадуб гьеца кьураб токен лъезе.',
        placeholder: 'Telegram бот токен лъезе'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'РикӀкӀарал Telegram гӀахьалчагӀазул ID',
        help: 'ТӀасабищула. @userinfobot-аса бачӀарал запятаялца батӀарал рикӀкӀарал ID. Гьаб гьечӀого, щиваго чияс дур бот DM гьабизе бегьула.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Telegram блокада гьабураб сеткабазда цохӀого ккола.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Discord Developer Portal-да приложение гьабизе, бот жубазе, хадуб гьелъул токен лъезе.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'РикӀкӀарал Discord гӀахьалчагӀазул ID',
        help: 'ТӀасабищула. Запятаялца батӀарал Discord гӀахьалчагӀазул ID.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Жавабалъул стиль',
        help: 'тӏоцӏго, киналго яги гьабичӏого'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord-алъул киназего рес кьола',
        help: 'Разработкалъул тӏоцӏго. Битӏун бугони, киназего бот-алде DM гьабизе бегьула, allowlist гьечӏого.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Бетӏергьаб канал ID',
        help: 'Бот-алъ инициативаялдаса сообщениял битӏулеб канал (cron output, reminders).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Бетӏергьаб каналул цӏар',
        help: 'Логазул ва статусул output-алда бетӏергьаб каналул цӏар'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage киназего рес кьола',
        help: 'Битӏун бугони, BlueBubbles allowlist тӏаса ккола.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost киназего рес кьола'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Бетӏергьаб канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ киназего рес кьола'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ бетӏергьаб канал',
        help: 'Cron delivery-алъул default канал яги группа.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ бетӏергьаб каналул цӏар'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот token',
        help: 'Slack app инсталляция гьабидаса хадуб OAuth & Permissions-алдаса бот token хӏалтӏизабе.',
        placeholder: 'Slack бот token паста гьабе'
      },
      SLACK_APP_TOKEN: {
        help: 'Socket Mode-е кколеб app-level токен хӀалтӀизабе.',
        placeholder: 'Slack app токен лъе',
        label: 'Token app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Рес кьурал Slack хӀалтӀизаразул ID',
        help: 'Маслагат гьабула. Запятаяздалъун батӀа гьарурал Slack хӀалтӀизаразул ID.'
      },
      MATTERMOST_URL: {
        label: 'Сервералъул URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Боталъул токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Рес кьурал хӀалтӀизаразул ID',
        help: 'Маслагат гьабула. Запятаяздалъун батӀа гьарурал Mattermost хӀалтӀизаразул ID.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver-алъул URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Access токен'
      },
      MATRIX_USER_ID: {
        label: 'Бот-хӀалтӀизарав ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Рес кьурал Matrix хӀалтӀизаразул ID',
        help: 'Маслагат гьабула. @user:server форматалда ругел, запятаяздалъун батӀа гьарурал хӀалтӀизаразул ID.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal bridge-алъул URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ХӀалтӀулеб signal-cli REST bridge-алъул URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефоналъул номер',
        help: 'Дур signal-cli мосталда регистрация гьабураб номер.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Ихтияр кьун ругел Signal пайдаланулзар',
        help: 'ЛъикӀаб. Запятаяздалъун рикьарал Signal идентификаторзар.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp мост хӀалтӀизабизе',
        help: 'Гъоркьияб переключательца автоматически лъула. Дур хӀажатлъи лъалеу гьечӀони, гьеб те.'
      },
      WHATSAPP_MODE: {
        label: 'Мост режим'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Ихтияр кьун ругел WhatsApp пайдаланулзар',
        help: 'ЛъикӀаб. Запятаяздалъун рикьарал телефон номерал яги WhatsApp ID-ял.'
      }
    },
    advanced: count => `Avanzate (${count})`,
    clearField: key => `Svuota ${key}`,
    enableAria: name => `Abilita ${name}`,
    disableAria: name => `Disabilita ${name}`,
    platformEnabled: name => `${name} хӀалтӀизабуна`,
    platformDisabled: name => `${name} хӀалтӀи къотӀизабуна`,
    setupSaved: name => `${name} рекъезаби цӀунана`,
    keyCleared: key => `${key} бацӀцӀад гьабуна`,
    setupUpdated: name => `${name} рекъезаби цӀигьабуна.`,
    failedUpdate: name => `Impossibile aggiornare ${name}`,
    failedSave: name => `Impossibile salvare ${name}`,
    failedClear: key => `Impossibile svuotare ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Вебхукзар жагъизе...',
    loading: 'Вебхукзар загрузка гьарула...',
    loadFailed: 'Вебхукзар загрузка гьабизе квешлъана',
    hint: 'Подпискабазул хиса-баси ресивер хӀалтӀизабун хадуб hot-reload гьабула. ГӀуцӀун гьечӀел подпискабаз бачӀунел событиял къабул гьаруларо.',
    empty: 'Вебхук подпискаби гьанжего гьечӀо.',
    disabledTitle: 'Вебхук ресивер гӀуцӀун гьечӀо',
    disabledBody:
      'Вебхукзар жиндирго gateway-платформа ккола. БачӀунел HTTP событиял къабул гьаризе гьанир гьезе ихтияр кье; чат-каналал хӀажатала гӀицӀго подпискаца Telegram, Discord, Slack яги цоги каналде щвараб мехалъ.',
    enable: 'Вебхукзар хӀалтӀизаризе',
    enabling: 'ХӀалтӀизарула...',
    enableRow: 'ХӀалтӀизабизе',
    disableRow: 'ХӀалтӀизаби тезе',
    delete: 'ТӀагӀинабизе',
    deleting: 'Босуле...',
    deleted: 'Вебхук босана',
    deleteTitle: 'Вебхук босе',
    deleteDescPrefix: 'Гьаб гӀумрудулъ босизе буго',
    deleteDescSuffix: '. Гьаб нахъе буссин гьабизе бегьуларо.',
    newSubscription: 'ЦӀияб подписка',
    restarting: 'Гейтвей цӀиябизе...',
    restartNeeded: 'Вебхукал гӀуцӀун руго, амма ресивер онлайн гьабизе цебе гейтвей нахъего цӀиябизе ккола.',
    restartGateway: 'Гейтвей цӀиябизе',
    restartingGateway: 'ЦӀиябизе...',
    enabledRestarting: 'Вебхукал гӀуцӀун руго; гейтвей цӀиябизе...',
    all: '(киналго)',
    deliverOnly: 'ЦохӀо кьезе',
    createdTitle: 'Подписка гьабуна',
    createdSecretHint: 'Секреталъул копия гьабе гӀунагӀу — гьев цо нух гурони бихьизабуларо.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Секрет (цо нух бихьизабула)',
    done: 'ЛъугӀун',
    fieldName: 'ЦӀар',
    fieldNamePlaceholder: 'масала, github-push',
    fieldDescription: 'Сипат',
    fieldDescriptionPlaceholder: 'Гьаб вебхук гьабун жо (бокьани)',
    fieldEvents: 'ХӀадисал',
    fieldEventsPlaceholder: 'Запятаябиги хъвай, киналгоялъе тӀаса те',
    fieldSkills: 'Гьунар',
    fieldSkillsPlaceholder: 'Запятаябиги хъвай гьунаразул цӀарал (бокьани)',
    fieldDeliver: 'Кьезе',
    fieldDeliverOnly: 'Пайлоад гурони кьезе',
    fieldPrompt: 'СупӀал',
    fieldPromptPlaceholder: 'Агенталъе тӀокӀлъи, гьаб вебхук лӀугьинегӀан (бокьани)',
    nameRequired: 'ЦӀар ккола',
    create: 'ГӀуцӀизе',
    creating: 'ГӀуцӀула...',
    created: 'ГӀуцӀана',
    copy: 'Копия гьабизе',
    deliverOptions: {
      log: 'Лог',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Эл. почта',
      github_comment: 'GitHub комментарий'
    },
    subscriptions: (count: number) => `Abbonamenti (${count})`,
    enabled: (name: string) => `ХӀалтӀизабуна: "${name}"`,
    disabled: (name: string) => `ХӀалтӀи къотӀизабуна: "${name}"`,
    deleteFailed: (name: string) => `Impossibile eliminare "${name}"`,
    toggleFailed: (name: string) => `Impossibile aggiornare "${name}"`,
    restartFailed: (detail: string) => `Riavvio gateway fallito${detail}`,
    createFailed: (detail: string) => `Impossibile creare: ${detail}`
  },
  profiles: {
    close: 'Профилал къазе',
    nameHint:
      'ГьитӀинаб хӀарпал, цифрал, дефисал ва андерскоринал. БацӀцӀад гьитӀинаб хӀарп яги цифраялдаса байбихьизе ккола.',
    title: 'Профилал',
    search: 'Профилал хъирхъизе...',
    loading: 'Профилал рещтӀулел...',
    newProfile: 'ЦӀияб профиль',
    allProfiles: 'ТӀолго профилал',
    showAllProfiles: 'ТӀолго профилал бихьизе',
    manageProfiles: 'Профилал нухмалъизе…',
    color: 'ТӀогь…',
    autoColor: 'Авто',
    noProfiles: 'Гьанже профилал гьечӀо.',
    selectPrompt: 'Профиль хваразе, гьелъул детал бихьизе.',
    refresh: 'Профилал цӀигӀизе',
    refreshing: 'Профилал цӀигӀулел...',
    default: 'гӀаммаб',
    defaultBadge: 'ГӀаммаб',
    rename: 'ЦӀар хисизе',
    renameMenu: 'ЦӀар хисизе…',
    editSoul: 'SOUL.md хисизе…',
    copySetup: 'Настройка копия гьабизе',
    copying: 'Копия гьабула…',
    modelLabel: 'Модель',
    skillsLabel: 'Гьунар',
    notSet: 'Лъуларо',
    soulDesc: 'Гьаб профилалда жанир ругел системаялъул промпт ва персоналъул инструкциял.',
    soulOptional: 'Ихтиярияб',
    soulPlaceholderCloned: 'Клон гьабун',
    soulPlaceholderEmpty: 'Бихьинаб',
    unsavedChanges: 'Хъван гьечӀел хисиял',
    loadingSoul: 'SOUL.md бехьула…',
    emptySoul: 'Бихьинаб SOUL.md — персона хъвазе байбихье…',
    saving: 'ЦӀунула…',
    saveSoul: 'SOUL.md цӀунизе',
    deleteTitle: 'Профиль бикьизе?',
    deleteDescPrefix: 'Гьаб бикьила',
    deleteDescMid: 'ва гьелъул',
    deleteDescSuffix: 'директория тезабила. Гьаб бусгӀине бегьуларо.',
    deleting: 'ТӀагӀинабула...',
    createDesc: 'Профилал руго батӀи-батӀиял OpenAmer средаби: батӀияб конфигурация, махщел ва SOUL.md.',
    nameLabel: 'ЦӀар',
    cloneFrom: 'Къайдаса клонизе',
    cloneFromNone: 'Щибниги (чӀегӀерго)',
    cloneFromDesc: 'Копия гьабула конфигурация, махщел ва SOUL.md хӀараб профилалдаса.',
    cloneFromDefault: 'Стандартияб профилалдаса клонизе',
    cloneFromDefaultDesc: 'Копия гьабула конфигурация, махщел ва SOUL.md дур стандартияб профилалдаса.',
    nameRequired: 'ЦӀар тӀалагьула.',
    creating: 'Гьабула...',
    createAction: 'Профиль гьабизе',
    renameTitle: 'Профилал цӀар хисизе',
    renameDescPrefix: 'ЦӀар хисулаго, профилал директория ва кинабниги кӀуцӀулал скриптал хисизарула жанир',
    renameDescSuffix: '.',
    newNameLabel: 'ЦӀияб цӀар',
    renaming: 'ЦӀар хисула...',
    created: 'Профиль гьабуна',
    renamed: 'Профилал цӀар хисуна',
    deleted: 'Профиль тӀагӀинабуна',
    setupCopied: 'гӀуцӀиялъулаб команда копия гьабуна',
    soulSaved: 'SOUL.md сакъанлъун',
    failedLoad: 'Профилал рагьизе кьучӀ лъугьун гьечӀо',
    failedDelete: 'Профиль тегьизе кьучӀ лъугьун гьечӀо',
    failedCopy: 'КӀуцӀул команда копия гьабизе кьучӀ лъугьун гьечӀо',
    failedLoadSoul: 'SOUL.md рагьизе кьучӀ лъугьун гьечӀо',
    failedSaveSoul: 'SOUL.md сакъанлъизе кьучӀ лъугьун гьечӀо',
    failedCreate: 'Профиль гьабизе кьучӀ лъугьун гьечӀо',
    failedRename: 'Профиль цӀар хисизе кьучӀ лъугьун гьечӀо',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Passa a ${name}`,
    actionsFor: name => `Azioni per ${name}`,
    colorFor: name => `Colore per ${name}`,
    setColor: color => `Imposta colore ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ГӀагарал шартӀал',
    soulPlaceholder: mode => `Il prompt di sistema / persona per questo profilo.
Lascia vuoto per mantenere il predefinito di ${mode}.`,
    invalidName: hint => `Nome non valido. ${hint}`
  },
  cron: {
    close: 'cron къазе',
    title: 'ГӀуцӀарал хӀалтӀаби',
    search: 'cron хӀалтӀаби жубазе...',
    loading: 'cron хӀалтӀаби рагьула...',
    states: {
      enabled: 'хӀалтӀула',
      scheduled: 'гӀуцӀараб',
      running: 'хӀалтӀулеб буго',
      paused: 'чӀчӀадалъун',
      disabled: 'хӀалтӀуларо',
      error: 'гъалатӀ',
      completed: 'тӀубараб'
    },
    deliveryLabels: {
      local: 'Гьаб десктоп',
      email: 'Эл. почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Къо-къоялъ',
      weekdays: 'Анкьгоял къоял',
      weekly: 'Анкь-анкьалъ',
      monthly: 'Моцӏ-моцӏалъ',
      hourly: 'Сагӏат-сагӏаталъ',
      'every-15-minutes': '15 минут-минуталъ',
      custom: 'ГӀадаталъулаб'
    },
    scheduleHints: {
      daily: 'Къо-къоялъ 9:00-ялда',
      weekdays: 'Итнидаса Рузманалде 9:00-ялда',
      weekly: 'Кинабго Итни 9:00-ялда',
      monthly: 'Кинабго моцӏалъул тӀоцӀебилеб къо 9:00-ялда',
      hourly: 'Кинабго сагӏаталъул байбихьулалда',
      'every-15-minutes': '15 минут-минуталъ',
      custom: 'Cron синтаксис яги гӀадатияб мацӏ'
    },
    days: {
      '0': 'Гьатӏан',
      '1': 'Итни',
      '2': 'Талат',
      '3': 'Арбат',
      '4': 'Хамиз',
      '5': 'Рузман',
      '6': 'Щамат',
      '7': 'ГьатӀан'
    },
    topOfHour: 'СагӀат байбихьулаго',
    newCron: 'ЦӀияб cron',
    emptyDescNew:
      'Cron-выражениеялда рекъон промпт хӀалтӀизабизе график гьабе. OpenAmer гьеб хӀалтӀизабизе буго ва хӀасилал дур рищухъ бакӀалде щвезе руго.',
    emptyDescSearch: 'ЦӀикӀкӀараб балагьи хӀалтӀизабе.',
    emptyTitleNew: 'Гьанже график гьарурал хӀалтӀи гьечӀо',
    emptyTitleSearch: 'Данде ккезари гьечӀо',
    last: 'Ахирисеб:',
    next: 'ТӀокӀалъул:',
    noRuns: 'Гьанже ишлъизаби гьечӀо',
    manage: 'Идара гьабизе',
    showRuns: 'Ишлъизаби рихьизаризе',
    hideRuns: 'Ишлъизаби къазе',
    runHistory: 'Ишлъизабиялъул тарих',
    actionsTitle: 'Cron хӀалтӀиялъул гьаби',
    resume: 'cron тӀадегӀан гьабизе',
    pause: 'cron пауза гьабизе',
    resumeTitle: 'ТӀадегӀан гьабизе',
    pauseTitle: 'Пауза гьабизе',
    triggerNow: 'Гьанже байбихьизе',
    edit: 'cron хисизабизе',
    deleteTitle: 'cron жужаралъул хӀалтӀи бицун тезе?',
    deleteDescPrefix: 'Гьаб бицун тезе',
    deleteDescSuffix: 'кӀудияб. Гьаб гьанжего чӀун тезе.',
    deleting: 'Бицун тезе...',
    resumed: 'cron тӀадегӀан гьабуна',
    paused: 'cron пауза гьабуна',
    triggered: 'cron байбихьана',
    deleted: 'cron бицун тезана',
    created: 'cron гьабуна',
    updated: 'cron хисизабуна',
    failedLoad: 'cron жужаралъул хӀалтӀаби рагьизе кьучӀ лъуна',
    failedUpdate: 'cron жужаралъул хӀалтӀи хисизабизе кьучӀ лъуна',
    failedTrigger: 'cron жужаралъул хӀалтӀи байбихьизе кьучӀ лъуна',
    failedDelete: 'cron жужаралъул хӀалтӀи бицун тезе кьучӀ лъуна',
    failedSave: 'Крон-хӀалтӀи цӀунизе хьун гьабичӀо',
    editTitle: 'Крон-хӀалтӀи хисизе',
    createTitle: 'ЦӀияб крон-хӀалтӀи',
    editDesc: 'График, промпт яги кьезе бакӀ хисизе. Хисизариял хадусе хӀалтӀиялде кӀола.',
    createDesc:
      'Промпт автоматикго хӀалтӀизе график гьабизе. Крон синтаксис яги «15 минут кьибил» гӀадин табигӀаталъул фраза хӀалтӀизабе.',
    nameLabel: 'ЦӀар',
    namePlaceholder: 'Ракьалъул брифинг',
    promptLabel: 'Промпт',
    promptPlaceholder: 'Дир цӀалун гьечӀел Slack-тредал къокъ гьаре ва дие тӀо-5 email гьабе...',
    frequencyLabel: 'Такрарлъи',
    deliverLabel: 'Кьезе бакӀ',
    deliverNeedsHomeChannel: 'Цебе хӀужаралъул канал гьабизе',
    modelLabel: 'Модель',
    modelDefault: 'Стандартаб (глобалияб модель)',
    customScheduleLabel: 'Жинца гьабураб график',
    customPlaceholder: '0 9 * * * яги хӀалтӀиялъулал къоял ракьалъ 9:00-ялда',
    customHint: 'Крон-выражение, яги «сагӀат кьибил» яги «хӀалтӀиялъулал къоял ракьалъ 9:00-ялда» гӀадин фраза.',
    optional: 'ТӀасабищараб',
    promptRequired: 'Промпт лъезе ккола.',
    promptScheduleRequired: 'Промпт ва график лъезе ккола.',
    scheduleRequired: 'График лъезе ккола.',
    scriptOnlyEditHint: 'Скрипт-хӀалтӀи (AI промпт гьечӀо). ХӀалтӀидул id:',
    saveChanges: 'Хислъаби цӀунизе',
    createAction: 'Крон гӀуцӀизе',
    tabs: {
      jobs: 'ХӀалтӀаби',
      blueprints: 'Блюпринтал'
    },
    blueprints: {
      tab: 'Блюпринтал',
      startFrom: 'Байбихьизе',
      custom: 'Хирияб',
      subtitle: 'ХӀазурал автоматизациял',
      dialogDesc: 'Детал бацӀцӀад гьабе ва график лъе.',
      scheduleIt: 'График лъе',
      scheduling: 'График лъулеб буго...',
      scheduled: 'Блюпринт график лъун буго',
      loading: 'Блюпринтал чӀезарулел руго...',
      failedLoad: 'Блюпринтал чӀезаризе хвейичӀо',
      emptyTitle: 'Блюпринтал гьечӀо',
      emptyDesc: 'Гьаб бэкендалда автоматизациялъул блюпринтал гьечӀо.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `giorno ${value}`,
    everyDayAt: time => `Ogni giorno alle ${time}`,
    weekdaysAt: time => `Giorni feriali alle ${time}`,
    everyDayOfWeekAt: (day, time) => `Ogni ${day} alle ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Mensile il giorno ${dayOfMonth} alle ${time}`,
    everyHourAt: minute => `Ogni ora alle :${minute}`,
    actionsFor: title => `Azioni per ${title}`,
    runOk: 'ХІай',
    runFailed: 'Хвезаби'
  },
  artifacts: {
    search: 'Артефактал жаге...',
    refresh: 'Артефактал цӀигьазе',
    refreshing: 'Артефактал цӀигьабизе',
    indexing: 'ЦӀиял сессиялъул артефактал индексалъизе',
    tabAll: 'Киналго',
    tabImages: 'Суратал',
    tabFiles: 'Файлал',
    tabLinks: 'Линкал',
    noArtifactsTitle: 'Артефактал ратичӀо',
    noArtifactsDesc: 'Гьарурал суратал ва файлалъул натижаби сессиял гьабулаго гьанир рихьила.',
    failedLoad: 'Артефактал рекъезаризе хӀалтӀичӀо',
    openFailed: 'Рагьизе хӀалтӀичӀо',
    itemsImage: 'суратал',
    itemsLink: 'линкал',
    itemsFile: 'файлал',
    itemsGeneric: 'Элементал',
    zero: '0',
    colTitleLink: 'Линкалъул цӀар',
    colTitleFile: 'ЦӀар',
    colTitleDefault: 'ЦӀар / цӀар',
    colLocationLink: 'Адрес',
    colLocationFile: 'Нух',
    colLocationDefault: 'Бакӏ',
    colSession: 'Сессия',
    kindImage: 'Сурат',
    kindFile: 'Файл',
    kindLink: 'Линк',
    chat: 'Чат',
    copyUrl: 'URL копия гьабе',
    copyPath: 'Путь копия гьабе',
    rangeOf: (start, end, total) => `${start}-${end} (киданиги ${total})`,
    goToPage: (itemLabel, page) => `Andate a la paġna ${itemLabel} ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Цӏияб сессия',
      skills: 'Къуватал',
      messaging: 'Хабар кьей',
      artifacts: 'Артефактал'
    },
    searchAria: 'Сессиял жагӏун',
    searchPlaceholder: 'Сессиял жагӏун…',
    clearSearch: 'Жагӏун чӏезаби',
    results: 'Нетижаби',
    pinned: 'Пин гьарурал',
    sessions: 'Сессиял',
    cronJobs: 'Cron ишал',
    groupAriaGrouped: 'Сессиял цо сияхӏлъун бихьизабе',
    groupAriaUngrouped: 'Сессиял хӏалтӏулаго бакӏалда рекъон группаялде лъе',
    showProjects: 'Проектал бихьизабе',
    showSessions: 'Сессиял бихьизабе',
    groupTitleGrouped: 'Сессиял группаялдаса рахъе',
    groupTitleUngrouped: 'Хӏалтӏулаго бакӏалда рекъон группаялде лъе',
    allPinned: 'Гьениб кинабго пин гьабун буго. Чат рецентзабазда бихьизабизе пин гьечӏого гьабе.',
    shiftClickHint: 'Чат пин гьабизе Shift-гун кквезе',
    noWorkspace: 'Хӏалтӏулаго бакӏ гьечӏо',
    noProject: 'Проект гьечӏо',
    projectEmpty: 'Сессиял гьечӏо',
    noSessions: 'Сессиял гьечӏо',
    projects: {
      sectionLabel: 'Проектал',
      newButton: 'Цӏияб проект',
      createTitle: 'Цӏияб проект',
      createDesc: 'Хӏалтӏулаго бакӏалда цӏар лъе ва цо ялъуни цоцалъазе папкаби жуба.',
      renameTitle: 'Проектал цӏар хисизе',
      addFolderTitle: 'Папка жубазе',
      namePlaceholder: 'Мисал: Skunkworks',
      foldersLabel: 'Папкаби',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Гьаб проект щиялъул хIакъалъулъ бугеб? (IDEA.md файлалде цIунараб)',
      ideaGenerate: 'Идея гьабизе',
      ideaGenerating: 'Гьабулеб буго…',
      ideaShuffle: 'Шаблонал батI-батI гьаризе',
      noFolders: 'Папкаби лъуларел руго',
      addFolder: 'Папка лъезе',
      primaryBadge: 'аслияб',
      removeFolder: 'Бахъизе',
      create: 'Гьабизе',
      menu: 'Проекталъул амалал',
      menuRename: 'ЦIар хисизабизе',
      menuAppearance: 'Бербалагьи',
      noColor: 'БецI гьечIо',
      menuAddFolder: 'Папка лъезе',
      menuSetActive: 'Актив гьабизе',
      menuDelete: 'Хвезабизе',
      reveal: 'Папкалда бихьизабизе',
      copyPath: 'Нух копия гьабизе',
      removeFromSidebar: 'Панелалдаса хьул гьабизе',
      createFailed: 'Проект гьабизе кIвечIо',
      staleBackend:
        'Проектал гьаризе OpenAmer бекенд цӀигьабизе — гьаб десктоп-аппалдаса дур бекенд хераб буго (Настройкаби → ЦӀигьаби → Бекенд).',
      deleteConfirm:
        'Гьаб OpenAmer-алдаса цӀунун букӀараб проект босизе. Файлал, git-репозиториял ва worktree-ял хӀалтӀизаричӀого чӀола.',
      startWork: 'ЦӀияб worktree',
      newWorktreeTitle: 'ЦӀияб worktree',
      newWorktreeDesc: 'Гьаб worktree-ялъе тӀогьалъул цӀар кьезе.',
      branchPlaceholder: 'мисалалъе: my-feature',
      baseBranchPlaceholder: 'ТӀогьал хьихьизе…',
      baseBranchNone: 'ТӀогьал батун гьечӀо',
      startWorkFailed: 'Worktree гьабизе кӀвечӀо',
      convertBranch: 'ТӀогь хисизе…',
      convertBranchTitle: 'ТӀогь хисизе',
      convertBranchDesc: 'Рагьизарурал тӀогьал рагьизе, яги хӀуррияб тӀогьалъе worktree гьабизе.',
      convertBranchPlaceholder: 'ТӀогьал хьихьизе…',
      convertBranchInstead: 'БукӀараб тӀогь хисизе',
      branchOpenExisting: 'рагьизе',
      branchSwitchHome: 'Рогьалде хисизе',
      branchCreateWorktree: 'цӀияб worktree',
      branchesLoading: 'ТӀогьал тӀамула…',
      noBranches: 'ТӀогьал батун гьечӀо',
      removeWorktree: 'Worktree босизе',
      removeWorktreeFailed: 'Worktree бакъвизе кьоларо (commit гьабичӀел хисаби?)',
      removeWorktreeConfirm:
        'Git-алдаса бакъвизе (worktree директория бакъюла; ветка тола), яги боковой панелалдаса лейн гъуралъизабизе ва worktree дискалда тоге.',
      removeWorktreeDirty:
        'Гьаб worktree-ялда commit гьабичӀел хисаби руго. Къуваталъ бакъвизе (гьезда хисаби тезе), яги лейн гъуралъизабизе ва дискалда тоге.',
      forceRemove: 'Къуваталъ бакъвизе',
      back: 'Киналго проектал',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Apri ${label}`,
      reorder: label => `Riordina ${label}`,
      toggle: label => `Attiva/disattiva sessioni ${label}`
    },
    loading: 'БечӀчӀун буго…',
    loadMore: 'ЦӀикӀкӀине бечӀчӀизе',
    row: {
      pin: 'Къадалъизе',
      unpin: 'Къадалъи тезе',
      copyId: 'ID копия гьабизе',
      export: 'Экспорт гьабизе',
      branchFrom: 'Ветка',
      rename: 'ЦӀар хисизе',
      archive: 'Архив',
      newWindow: 'ЦӀияб гӀаркьен',
      hideTabBar: 'Табазул панел гъуралъизабизе',
      openInNewTab: 'ЦӀияб табалда рагьизе',
      openInSplit: 'Бакьун рагьизе',
      copyIdFailed: 'Session ID копия гьабизе кьоларо',
      sessionActions: 'Сессиялъул гӀамал',
      sessionRunning: 'Сессия хӏалтӏулеб',
      needsInput: 'Дудаса гьаби ккола',
      waitingForAnswer: 'Дудаса жаваб хӏажалъулеб буго',
      finishedUnread: 'Лъугӏана — цӏаларел гурел',
      backgroundRunning: 'Фондалъулаб хӏалтӏи хӏалтӏулеб',
      renamed: 'Цӏар хисизабун',
      renameFailed: 'Цӏар хисизабизе кӏвечӏо',
      renameTitle: 'Сессиялъул цӏар хисизабизе',
      renameDesc: 'Гьаб чаталда рекӏел кколеб цӏар кье. Чӏегӏерго тезе — нахъе босизе.',
      untitledPlaceholder: 'Цӏар гьечӏеб сессия',
      ageNow: 'гьанже',
      ageDay: 'къ',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `Azzjonijiet għal ${title}`,
      handoffOrigin: platform => `Iġbed minn ${platform}`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Жакъа цебе',
      yesterday: 'Соналъ',
      thisWeek: 'Гьаб анкьалда цебе',
      lastWeek: 'Цебесеб анкь',
      thisMonth: 'Гьаб моцӏалда цебе'
    },
    noMatch: query => `Nessuna sessione corrisponde a “${query}”.`,
    newSessionIn: label => `Sessjoni ġdida f'${label}`,
    showMoreIn: (count, label) => `Urri ${count} aktar f'${label}`,
    loadCount: step => `Iċċarga ${step} aktar`
  },
  composer: {
    message: 'Хӏабар',
    placeholderStarting: 'OpenAmer байбихьулеб...',
    placeholderReconnecting: 'OpenAmer-де цӏидаса хурхине…',
    placeholderFollowUp: 'Хадуб хабар битӏизе',
    startVoice: 'Гьаракьалъул къамел байбихьизе',
    queueMessage: 'Хабар очередь-де лъезе',
    steer: 'Гьаб хӏалтӏиялъе нух лъезе',
    stop: 'Чӏезе',
    send: 'Битӏизе',
    speaking: 'Гьаракь кьолеб',
    transcribing: 'Транскрипция гьабизе',
    thinking: 'Пикру гьабизе',
    muted: 'Гьаракь чӏараб',
    listening: 'Гьаризе',
    muteMic: 'Микрофон чӏезе',
    unmuteMic: 'Микрофон байбихьизе',
    stopListening: 'Гьаризе чӏезе ва битӏизе',
    stopShort: 'Чӏезе',
    endConversation: 'Гьаракьалъул къамел тӏубазе',
    endShort: 'Тӏубазе',
    stopDictation: 'Диктовка чӏезе',
    transcribingDictation: 'Диктовка транскрипция гьабизе',
    voiceDictation: 'Гьаракьалъул диктовка',
    speakReplies: 'Жавабал гьаракьалъ цІализе',
    stopSpeakingReplies: 'Жавабал гьаракьалъ цІализе чІезе',
    lookupLoading: 'Бахъаризе…',
    lookupNoMatches: 'Результат гьечІо.',
    lookupTry: 'ХІалбихье',
    lookupOr: 'яги',
    commonCommands: 'ГІаммал командаби',
    hotkeys: 'Клавишабазул комбинацияби',
    helpFooter: 'ТІубараб панель рагьула · backspace лъутула',
    commandDescs: {
      '/help': 'Командабазул + клавишабазул тІубараб сияхІ',
      '/clear': 'ЦІияб сессия байбихьизе',
      '/resume': 'Цебесеб сессия гІуцІизе',
      '/details': 'Транскрипталъул деталиялъул даража контролизе',
      '/copy': 'Бахъараб яги ахирисеб ассистенталъул хабар копия гьабизе',
      '/quit': 'openamer-алдаса къватІиве вакъ'
    },
    hotkeyDescs: {
      'composer.mention': 'Файлал, папкаби, URL-ал, git референс гьаризе',
      'composer.slash': 'Слэш-командабазул палитра',
      'composer.help': 'Гьаб хІатІикъаб кумек (delete лъутузе)',
      'composer.sendNewline': 'кьезе · Shift+Enter — цӀияб рогь',
      'composer.sendQueued': 'очередьалда бугеб хадусеб раунд кьезе',
      'keybinds.openPanel': 'кинабго клавиатуралъул къокъаби',
      'composer.cancel': 'поповер бекьизе · запуск чӀезе',
      'composer.history': 'поповер / история циклалда'
    },
    attachUrlTitle: 'URL тӀадеги бачине',
    attachUrlDesc: 'OpenAmer гьумер босизе буго ва гьаб раундалъе контекст гӀадин тӀадеги бачине буго.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'БитӀараб URL тӀадеги баче, мисалалъ:',
    attach: 'ТӀадеги баче',
    attachmentOnly: 'тӀадеги бачун бугеб раунд',
    emptyTurn: 'тӀокӀаб раунд',
    editingInComposer: 'композералда хисизаби',
    editingQueuedInComposer: 'композералда очередьалда бугеб раунд хисизаби',
    queueEdit: 'Хисизаби',
    queueSendNext: 'Хадусеб',
    queueSend: 'Кьезе',
    queueDelete: 'ТӀагъуризе',
    queueResume: 'ТӀаса байбихьизе',
    queueResumeTip: 'Stop-алъ чӀвана — очередьалда бугел раундал кьезе тӀаса байбихье',
    queueStuckTitle: 'Рекъараб хабар битӏичӏо',
    queueStuckBody: 'Рекъараб раунд битӏизе кӏвекӏун букӏана. Гьеб къадаралда буго — цӏидаса битӏизе кӏвекье.',
    previewUnavailable: 'Цебе бакӏалъи гьечӏо',
    dictating: 'Диктовка гьабула',
    preparingAudio: 'Аудио хӏадур гьабула',
    speakingResponse: 'Жаваб бицуна',
    readingAloud: 'Гьаркьилъ цӏалила',
    themeSuggestions: 'Десктоп темабазул масликьатал',
    noMatchingThemes: 'Рехсей гьечӏел темаби.',
    themeTryPre: 'Кӏвекье',
    themeTryPost: '.',
    attachLabel: 'Цӏуне',
    files: 'Файлал…',
    folder: 'Папка…',
    images: 'Суратал…',
    pasteImage: 'Сурат лъе',
    promptSnippets: 'Промпт-бутӏраби…',
    tipPre: 'Масликьат: хъвай',
    tipPost: 'файлал инлайн рехсейизе.',
    snippetsTitle: 'Промпталъул бутӀал',
    snippetsDesc: 'Композерга рехизе стартер промпт бусен.',
    dropFiles: 'Файлал цадахъизе рехизе',
    dropSession: 'Гьаб чат линк гьабизе рехизе',
    snippets: {
      codeReview: {
        label: 'Код ревью',
        description: 'Гьаб хиса-басиялъе регрессиял, рехун ккарал краял случаял ва гьечӀел тестал хал гьабе.',
        text: 'Гьаб балагьа: багал, регрессиял ва гьечӀел тестал.'
      },
      implementationPlan: {
        label: 'ТӀубазе план',
        description: 'Кодалде гъусен цебе тӀубазе нух бихьизабе, дифф мухӀканго чӀчӀа.',
        text: 'Код хисизе цебе мухӀкан тӀубазе план гьабе.'
      },
      explainThis: {
        label: 'Гьаб бихьизабе',
        description: 'Бусен ккараб код къалай хӀалтӀулеб бугеб бихьизабе ва кӀвар бугел файлазде линк гьабе.',
        text: 'Гьаб къалай хӀалтӀулеб бугеб бихьизабе ва кӀвар бугел файлазде тӀад бихьизабе.'
      }
    },
    wakingProfile: profile => `Qed iqajjem ${profile}…`,
    newSessionPlaceholders: [
      "X'qed nibnu?",
      'Agħti taska lil OpenAmer',
      "X'qed għandek f'moħħok?",
      "Deskrivi x'għandek bżonn",
      "X'għandna nittakkljaw?",
      'Istieqsi kull ħaġa',
      "Ibda b'għan"
    ],
    followUpPlaceholders: [
      'Ibgħat imsieg follow-up',
      'Żid aktar kuntest',
      'Rifina r-rikwest',
      "X'hemm wara?",
      'Kompli miegħu',
      'Imbutah aktar',
      'Aġġusta jew ikompli'
    ],
    queued: count => `${count} Чередалде лъун буго`,
    queuedPaused: count => `${count} Чередалда — чӀезабун`,
    attachments: count => `${count} цолъизабураб файл${count === 1 ? '' : 's'}`,
    previewLabel: label => `Цебеккун бихьи ${label}`,
    couldNotPreview: label => `Ma setax juri preview ta' ${label}`,
    removeAttachment: label => `Neħħi ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Промпт лаборатория',
      description: 'ЦIебель, хьан темал, йикьа сад промпт хьу.',
      searchPlaceholder: 'Промпт цIебель',
      saved: 'Сохташ промпт',
      savedEmpty: 'Сохташ промпт хъегъу',
      topicsTitle: 'Темала',
      showLess: 'ЦIокъиза хьан',
      showMore: 'Зибагъ хьан',
      filterAll: 'Бархь',
      filterCore: 'OpenAmer',
      filterOwn: 'Сад',
      empty: 'Промпт хьа мос',
      emptyHint: 'ЦIкьа тема хьан йикьа цIебел тIегъу.',
      newPrompt: 'Зорав промпт',
      newPromptTitle: 'Сертификат',
      newPromptBody: 'Промпт текст [шаблон]',
      savePrompt: 'Промпт сохта',
      cancelPrompt: 'Йикьа',
      bookmark: 'Промпт закладка',
      unsavePrompt: 'Закладка щегъ',
      removePrompt: 'Промпт щегъ',
      suggestedByCore: 'OpenAmer хьа хьу',
      createdByYou: 'Сар дахьда хьу',
      insertHint: 'промпт тIегъу хьан, редактор тIегъу',
      topics: {
        analyze: 'Анализ',
        ask: 'Спросить',
        assist: 'Помочь',
        followUp: 'Уточнение',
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
          body: 'Сравни анализ с помощью ИИ и ручной анализ для [purpose]: сильные стороны, слепые зоны и какой метод лучше в каком случае.',
          title: 'Сравнить ИИ с ручным анализом'
        },
        'compare-options': {
          body: 'Перечисли плюсы и минусы [Option A] и [Option B] для [project] по одним и тем же критериям, затем порекомендуй один с обоснованием.',
          title: 'Взвесить варианты A и B'
        },
        'compare-history': {
          body: 'Сравни, как [projects or approaches] показали себя за [time range], и извлеки уроки, которые применимы до сих пор.',
          title: 'Сравнить прошлые результаты'
        },
        'summarize-differences': {
          body: 'Сведи ключевые различия между [tool 1] и [tool 2] для [use case] в таблицу: возможности, стоимость, усилия, риск.',
          title: 'Свести различия инструментов'
        },
        'root-cause': {
          body: 'Проанализируй [symptom] и отдели корневую причину от побочного эффекта. Для каждой гипотезы назови проверку, которая бы её опровергла.',
          title: 'Отделить причину от симптома'
        },
        'measure-claim': {
          body: 'Моё утверждение: [claim]. Определи точное измерение, которое докажет или опровергнет его, затем проведи его и сообщи число.',
          title: 'Превратить утверждение в измерение'
        },
        'clarify-scope': {
          body: 'Прежде чем выполнять [task], задай мне пять вопросов, ответы на которые сильнее всего изменят решение.',
          title: 'Уточнить перед разработкой'
        },
        'challenge-assumptions': {
          body: 'Lista tote le presuposiciones que iste plan face circa [area]. Marka qua le es verificat e qua le es solmente presuposiciones.',
          title: 'Monstra le presuposiciones ocult'
        },
        'whats-missing': {
          body: 'Que manca hic pro nominar [goal] complet? Nombra separatemente le lacunas in evidencia, tests, documentation e tractamento de errores.',
          title: 'Que manca ancora'
        },
        'decision-record': {
          body: 'Scribe un breve registro de decision pro [decision]: contexto, opciones considerate, election, consequentias, e que lo reverteria.',
          title: 'Scribe un registro de decision'
        },
        'second-opinion': {
          body: 'Actua como revisor sceptic de [plan or code]. Ubi tu apostares que il falla prime, e que es le guarda plus economic contra illo?',
          title: 'Obtine un secunda opinion'
        },
        'plan-my-day': {
          body: 'Ordina le labor aperte in iste projecto per impacto e selige tres cosas que io debo face hodie, con le ration de cata uno.',
          title: 'Planifica mi die'
        },
        'summarize-thread': {
          body: 'Resume iste conversation: decisiones facite, questiones aperte, e que occurre postea. Tene illo sub 150 parolas.',
          title: 'Resume iste filo'
        },
        'draft-reply': {
          body: 'Redacta un responsa a [message] in mi voce: breve, factual, sin filler. Nombra le un cosa que io ancora debe de illes.',
          title: 'Redacta un responsa'
        },
        checklist: {
          body: 'Converte [goal] in un lista de verification ordinat con un passo de verification per cata item, pro que nihil pote esser marcate complet sin evidencia.',
          title: 'Converte iste in un lista de verification'
        },
        'meeting-notes': {
          body: 'Converte iste notas in actiones con proprietario e proximo passo, deinde lista que es ancora indecis.',
          title: 'Notas in actiones'
        },
        'resume-work': {
          body: 'Lege le stato actual de iste projecto e di me exactamente ubi nos stoppava, que es verificat, e le unico proximo passo.',
          title: 'Retorna ubi nos stoppava'
        },
        'find-open-todos': {
          body: 'Cerca in iste projecto TODO, FIXME e Caminos de codice semi-complet, deinde ordina illos per risco si lasciate sol.',
          title: 'Trova le fines aperte'
        },
        'recap-session': {
          body: 'Resume le ultime session super [topic]: que changiate in disco, que era solmente assertate, e que ancora necessita prova.',
          title: 'Resume le ultime session'
        },
        'catch-up-changes': {
          body: 'Monstra me que changiate in iste repo depost [date or commit] e separa le cambios de comportamento de le refactors e le formatation.',
          title: 'Догнать изменения'
        },
        'restore-context': {
          body: 'Восстановить мой контекст по [task] из репозитория и заметок: что он делает, как его тестируют и где он обычно ломается.',
          title: 'Восстановить мой контекст'
        },
        'code-review': {
          body: 'Проверить текущее изменение на регрессии, упущенные крайние случаи и недостающие тесты. Доложить находки по серьёзности, с указанием файла и строки.',
          title: 'Проверка кода'
        },
        'implementation-plan': {
          body: 'Написать краткий план внедрения прежде чем трогать код: файлы, порядок изменений, риски и как проверяется каждый шаг.',
          title: 'План внедрения'
        },
        'explain-this': {
          body: 'Объяснить, как это работает, и указать на ключевые файлы: точка входа, поток данных и неочевидная часть.',
          title: 'Объяснить этот код'
        },
        'write-tests': {
          body: 'Написать недостающие тесты для этого изменения, включая один, что падает до исправления. Запустить их и показать вывод.',
          title: 'Написать недостающие тесты'
        },
        'find-bug': {
          body: 'Найти, почему случается [symptom]. Формулировать по одной гипотезе, доказывать или отвергать её измерением и только потом менять код.',
          title: 'Найти ошибку'
        },
        'tighten-diff': {
          body: 'Свести это изменение к наименьшей разнице, что решает задачу. Перечислить, что оставил бы вне и почему.',
          title: 'Держать разницу малой'
        },
        'scaffold-feature': {
          body: 'Собрать каркас [feature] от начала до конца: модель данных, точка входа, тесты и документация. Назвать каждый созданный файл.',
          title: 'Собрать каркас функции'
        },
        'write-readme': {
          body: 'Написать README для этого проекта: что он делает, как его запустить, как проверить, что он работает, и какие у него известные пределы.',
          title: 'Написать README'
        },
        'api-endpoint': {
          body: 'Добавить эндпоинт для [resource]: маршрут, проверка, случаи ошибок и тест на каждый случай. Следовать прежним образцам.',
          title: 'Добавить эндпоинт'
        },
        'ui-component': {
          body: 'Собрать [component] из имеющихся примитивов: состояния загрузки, пустоты, ошибки и полноты, плюс доступ с клавиатуры.',
          title: 'Собрать компонент интерфейса'
        },
        'sample-data': {
          body: 'Сгенерировать правдоподобные образцы данных для [entity]: 20 строк, что вскрывают крайние случаи, которым должен выстоять интерфейс.',
          title: 'Сгенерировать образцы данных'
        },
        'rename-across': {
          body: 'Переименуй [old name] в [new name] везде, где он используется, включая тесты, документацию и конфигурацию. Покажи список до внесения правок.',
          title: 'Переименование по всему коду'
        },
        'extract-function': {
          body: 'Вынеси [block] в именованную функцию вместе с тестом. Сохрани поведение и объясни, почему выбрано именно это имя.',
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
          body: 'Запусти форматтер на [path] отдельным коммитом, чтобы следующее настоящее изменение оставалось читаемым. Докажи, что дифф затрагивает только форматирование.',
          title: 'Проход только по форматированию'
        },
        'tour-codebase': {
          body: 'Проведи меня по этому коду: пять файлов, которые объясняют больше всего, в правильном порядке, по одному предложению на каждый.',
          title: 'Обзор кодовой базы'
        },
        'teach-concept': {
          body: 'Объясни мне [concept], начиная с того, что я уже знаю о [related thing], с одним разобранным примером и одной ловушкой.',
          title: 'Объяснить понятие'
        },
        'trace-dataflow': {
          body: 'Проследи за [value] от момента входа в систему до места хранения и вывода. Назови каждый переход по файлу и функции.',
          title: 'Проследить поток данных'
        },
        'quiz-me': {
          body: 'Устрой мне викторину по [topic] из пяти вопросов с нарастающей сложностью, а затем объясни те, где я ошибся.',
          title: 'Викторина'
        },
        'reading-list': {
          body: 'Дай короткий список литературы по [topic]: сначала первоисточники, по каждому — что он отвечает и чего не отвечает.',
          title: 'Подобрать список литературы'
        },
        'profile-hotpath': {
          body: 'Профилируй [path or function] и назови три главные затраты с числами. Ничего не меняй, пока измерение не будет повторено.',
          title: 'Профилировать горячий путь'
        },
        'reduce-tokens': {
          body: 'Сократи расход токенов на [prompt or request] вдвое, не потеряв части, влияющие на ответ. Покажи результат до и после.',
          title: 'Снизить расход токенов'
        },
        'cache-plan': {
          body: 'Спроектируй кэш для [call]: ключ, инвалидация, риск устаревания и тест, доказывающий, что устаревшее чтение невозможно.',
          title: 'Добавить кэш'
        },
        'query-tuning': {
          body: 'Ускорить [query] и показать план до и после. Если план не изменился, сказать об этом и остановиться.',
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
          body: 'Прочитать мои последние сообщения, описать мой стиль работы в пяти пунктах, затем сказать, что тебе следует изменить, чтобы ему соответствовать.',
          title: 'Изучить мой стиль'
        },
        'release-checklist': {
          body: 'Написать чек-лист релиза для [version]: что проверено, что выпускается, что объявляется и что запускает откат.',
          title: 'Чек-лист релиза'
        },
        'migration-plan': {
          body: 'Написать план миграции для [change]: порядок шагов, что безопасно выполнять дважды и как проверить каждый этап.',
          title: 'План миграции'
        },
        'test-plan': {
          body: 'Написать план тестирования для [feature]: важные случаи, по одному тесту на каждый, и какой ты бы написал первым.',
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
          body: 'Билди ми най-малкото воспроизводимо [bug] и покажи, че той провалява. Не правий фикс преди репродукцията е надеждена.',
          title: 'Билди воспроизводимо'
        },
        'read-stacktrace': {
          body: 'Прочитай този стек-трейс, наиминай първия фрейм, който принадлежи на нас, и кажи какво състояние кодът беше в този момент.',
          title: 'Прочитай стек-трейс'
        },
        'flaky-test': {
          body: 'Увери се, защо [test] е нестабилен: е ли време, споделената състояние или средата? Изведи доказателства, след което поправ причината.',
          title: 'Таймирани тест'
        },
        'env-diff': {
          body: 'Сравни средата, където [thing] работи, с тази, където провалява: версии, пътища, променливи на средата, разрешения.',
          title: 'Сравни среди'
        },
        'recover-state': {
          body: 'Това състояние е поръчено: [symptom]. Определи, което още е цял, запази го, след това поправ с една верифицираема стъпка по един.',
          title: 'Възползване от поръчена състояние'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агентал',
    running: 'ХӀалтӀулеб',
    stop: 'ЧӀчӀезе',
    dismiss: 'КъватӀи гьабизе',
    coding: {
      title: 'ХӀалтӀулеб гъветӀ',
      noBranch: 'Бранч гьечӀо',
      detached: 'БатӀун',
      clean: 'ЦӀунаб',
      review: 'ХалбитӀи',
      close: 'Кьун',
      openChanges: 'Хиса-басиял рагьиз',
      openFile: 'Файл рагьиз',
      stage: 'Къабул гьабиз',
      unstage: 'Къабул гьабун тезе',
      stageAll: 'Кинабниги къабул гьабиз',
      viewAsTree: 'ГьетӀун хьалда балъаз',
      viewAsList: 'СияхӀ хьалда балъаз',
      revert: 'Юха гьабиз',
      revertAll: 'Кинабниги юха гьабиз',
      revertConfirm:
        'Гьаб файлалде гьарурал хиса-басиял чӀван, гьеб къабул гьабураб хьалде юха гьабиз? Гьеб юха гьабиз кколаро.',
      revertAllConfirm: 'Кинабниги хиса-баси чӀван, файлал къабул гьабураб хьалде юха ризине? Гьеб юха гьабиз кколаро.',
      staged: 'Къабул гьабураб',
      noChanges: 'Хиса-баси гьечӀо',
      notRepo: 'Гьаб git-репозиторий гуро',
      noDiff: 'БатӀалъи гьечӀо',
      scopeUncommitted: 'Къабул гьабичӀеб',
      scopeBranch: 'ГӀаркьал',
      scopeLastTurn: 'ТӀамулабил хӀалтӀи',
      commit: 'Коммит',
      commitAndPush: 'Коммит ва пуш',
      generateCommitMessage: 'Коммиталъул хабар гьабизе',
      stopGenerating: 'Генерация чӀезе',
      createPr: 'PR гьабизе',
      openPr: 'PR рагӀизе',
      ghMissing: 'GitHub CLI (gh) лъезе ва PR-ал рагӀизе аккаунталде жубазе',
      agentShip: 'OpenAmer-е PR рагӀизе абила',
      agentShipPrompt:
        'ГьабсагӀат бугел хисиял цӀалӀизе, гьел битӀараб conventional-commit хабаралдалъун коммит гьабизе, ветка пуш гьабизе ва pull request рагӀизе.',
      newBranch: 'ЦӀияб ветка',
      worktrees: 'ХӀалтӀиял гъветӀал',
      changed: count => `${count} хисана`,
      ahead: count => `${count} цебе`,
      behind: count => `${count} нахъе`,
      commitPlaceholder: 'Messaġġ (⌘↵ biex tikkommetta)',
      branchOffFrom: base => `Branch ġdid minn ${base}`,
      switchTo: branch => `Biddel għal ${branch}`,
      switchFailed: branch => `Ma setax ibiddel għal ${branch}`
    },
    background: count => `${count} Хадусеб хӀалтӀи`,
    subagents: count => `${count} Гъоркьагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ТӀадкъаял ${done}/${total}`,
    exit: code => `Рахъин ${code}`
  },
  updates: {
    stages: {
      idle: 'ХӀадурлъула…',
      prepare: 'ХӀадурлъула…',
      fetch: 'Рехизе гьабула…',
      pull: 'АскӀоб ккола…',
      pydeps: 'ТӀубазабула…',
      update: 'OpenAmer цӀигьабизе…',
      rebuild: 'Десктоп-приложение цӀиябго гьабизе…',
      restart: 'OpenAmer цӀидасан байбихьула…',
      done: 'ЦӀиялъи тӀубана',
      manual: 'Терминалдаса цӀиялъизе',
      guiSkew: 'Десктоп аппликация цӀиялъизе',
      error: 'ЦӀиялъи чӀезана'
    },
    checking: 'ЦӀиял версиял жагъурула…',
    checkFailedTitle: 'ЦӀиял версиял хал гьабизе кӀоларо',
    tryAgain: 'ЦӀидасан хӀалтӀизабе',
    notAvailableTitle: 'ЦӀияб версия гьечӀо',
    unsupportedMessage: 'OpenAmer-лъул гьаб версия аппликациялда жанисан цӀиялъизе кӀоларо.',
    connectionRetry: 'Гъунки хал гьабе ва цӀидасан хӀалтӀизабе.',
    latestBody: 'Дуца бищун цӀияб версия хӀалтӀизабула.',
    latestBodyBackend: 'Бэкендалда бищун цӀияб версия хӀалтӀизабула.',
    allSetTitle: 'Киналго гӀуцӀун буго',
    availableTitle: 'ЦӀияб версия буго',
    availableBody: 'OpenAmer-лъул цӀияб версия лъезе гӀуцӀун буго.',
    availableTitleBackend: 'Бэкендалъул цӀияб версия буго',
    availableBodyBackend: 'Гъунки бугеб OpenAmer бэкендалъул цӀияб версия лъезе гӀуцӀун буго.',
    availableBodyNoChangelog: 'ЦӀияб версия гӀуцӀун буго. Гьаб лъеялъул типалъе релиз-заметкаби гьечӀо.',
    updateNow: 'Гьанже цӀиялъизе',
    maybeLater: 'Нагагь хадуб',
    manualTitle: 'Терминалалдаса хисизабизе',
    manualBody:
      'Дуца OpenAmer командаялъул рагьалдаса лъуна, гьединлъидал хисизариял гьенибго рукӀина. Гьаб терминалде тӀадеги гьабе:',
    manualPickedUp: 'OpenAmer цӀияб версиялде бачӀина дуца хадусеб гӀуцӀилаго.',
    guiSkewTitle: 'Десктоп апп хисизабизе',
    guiSkewBody:
      'Бекенд хисизабуна, амма гьаб десктоп аппалъул пакет хисичӀо. Гьебго бащалъи гьабизе OpenAmer десктоп апп (AppImage / .deb / .rpm) хисизабизе яги цӀидасан лъезе.',
    copy: 'Копия',
    copied: 'Копия гьабуна',
    done: 'ЛъугӀана',
    applyingBody:
      'OpenAmer хисизабулеб программа жиндирго гьумералда тӀад бачӀина ва лъугӀидал OpenAmer автоматикго цӀидасан рагӀьила. Хисизаби гьабизе гьабулеб мехалъ дуца жинца OpenAmer цӀидасан рагӀизе кколаро.',
    applyingBodyBackend:
      'РикӀкӀад бугеб бекенд хисизаби гьабизе буго ва цӀидасан гӀуцӀила. Гьеб бачӀидал OpenAmer автоматикго цӀидасан тухула.',
    applyingClose: 'Гьаб гьумер кӀула хисизаби гьабизе бугеб мехалъ, хадуб OpenAmer жинцаго цӀидасан рагӀьила.',
    errorTitle: 'Хисизаби лъугӀичӀо',
    errorBody: 'Квешалъуларо — щибниги тӀагӀанаро. Гьанже цӀидасан хӀалбихьизе бегьула.',
    notNow: 'Гьанже гуро',
    applyStatus: {
      preparing: 'Бекенд хисизабула…',
      pulling: 'Бекенд хисизабулеб буго…',
      restarting: 'Бекенд цӀидасан гӀуцӀула хисизаби тӀадеги гьабизе…',
      notAvailable: 'Гьаб бекендалъе хисизаби гьечӀо.',
      failed: 'Бекендалъул хисизаби хӀалтӀичӀо.',
      noReturn: 'Бэкенд юха онлайнлъун вачӀинчо. ЦӀигьабизе лъугӀинчӀи кӀола — бэкендал хост хьалхей.'
    },
    appErrors: {
      updateLocked:
        'ЦӀигьабизе чӀунтӀана: цоги OpenAmer чӀугьун ялъуни openamer тӀубалеб терминал гьаб инсталл ккун буго. Гьеб кьунги, юха хӀалбихье.',
      updateFailed: 'ЦӀигьабизе лъугӀинчо. Кьижара гьечӀо — щибниги тӀагӀинчо. Гьанже юха хӀалбихьизе бегьула.'
    },
    moreChanges: count => `+ Цоги ${count} хиса-баси${count === 1 ? '' : 's'} гъорлъе ккана.`
  },
  install: {
    installLocalDesc: 'OpenAmer скачай гьабизе, гьелъул Python-муҳит гьабизе, ва гьаб компьютералда бэкенд байбихьизе.',
    localStartUnavailable: 'Локалияб инсталляция байбихьизе кӀвечӀо. OpenAmer Desktop цӀидаса байбихье ва кӀалъай.',
    remoteSetupTitle: 'Бугеб OpenAmer-алде хурхизе',
    remoteSetupDesc:
      'Дур гейтвей URL загьир гьабе. OpenAmer Desktop лъазе буго токен яги браузералдаса сигнин хӀажал бугебали.',
    remoteUrlTitle: 'Гейтвей URL',
    remoteUrlDesc: 'OpenAmer гейтвейлъул базалаб URL хӀалтӀизабе; рикӀкӀад бугони https:// кквезе.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Гейтвейлъул аутентификация лъазаби...',
    probeError: 'Гьеб OpenAmer гейтвейде щвезе кӀвечӀо.',
    identityProvider: 'дур идентификациялъул провайдер',
    authTitle: 'Аутентификация',
    authSignedIn: 'Браузералдаса сигнин лъугӀана.',
    connected: 'Хурхинабун',
    signIn: 'Сигнин гьабе',
    enterUrlFirst: 'Цере гейтвей URL загьир гьабе.',
    signInIncomplete: 'Аутентификация лъугӀичӀого сигниналъул окно ккун тана.',
    tokenTitle: 'Сессиялъул токен',
    tokenDesc: 'РикӀкӀад бугеб гейтвейлъул .env файлалдаса сессиялъул токен лъе.',
    pasteSessionToken: 'Сессиялъул токен лъе',
    incompleteSignInTest: 'Гьаб OAuth-алъулаб гейтвей тестиялде цебе сигнин гьабе.',
    stageStates: {
      pending: 'КӀигӀалда',
      running: 'Инсталл гьабулеб буго',
      succeeded: 'ЛъугӀана',
      skipped: 'Тун тана',
      failed: 'Къвариана'
    },
    oneTimeTitle: 'OpenAmerал цо нухалъ инсталл гьабизе ккола',
    installCommand: 'Инсталл гьабизе команда',
    copyCommand: 'Команда копия гьабе',
    viewDocs: 'Инсталл документация бихье',
    installTo: 'Инсталл гьабила',
    retryAfterRun: 'Дун гьеб тӀубана -- юха хӀалбихье',
    setupChoiceTitle: 'OpenAmer Desktop гӀуцӀе',
    setupChoiceDesc:
      'Гьаб апп жинцаго тӀубалеб OpenAmer шлюзгун цуге, ялъуни OpenAmer гьаб компьютералда локалалъе инсталл гьабе.',
    connectExistingTitle: 'Бугеб OpenAmerгун цо гьабе',
    connectExistingShort: 'Бугебгун цо гьабе',
    connectExistingDesc:
      'Сессиялъул токеналъ ялъуни браузералдаса гьабигун рикӀкӀад бугеб бэкенд хӀалтӀизабе. Локалалъе инсталл байбихьиларо.',
    installLocalTitle: 'OpenAmer локалалъе инсталл гьабе',
    incompleteTokenTest: 'Гьаб гейтвей тестизелда цебе сессиялъул токен хъвай.',
    testConnection: 'БетӀербахъи тестизе',
    applyRemote: 'ХӀалтӀизабизе ва цӀидасан бетӀербахъизе',
    backToSetup: 'Нахъе',
    failedTitle: 'Установка бергьун гьечӀо',
    settingUpTitle: 'OpenAmer Agent настройка гьабулеб буго',
    finishingTitle: 'ТӀубалеб буго',
    failedDesc:
      'Установкалъул шагаздаса цояб бергьун гьечӀо. Windows-алда гьаб лъугьине бегьула, OpenAmer CLI яги desktop-экземпляр цогидаб хӀалтӀулеб батида. ХӀалтӀулел OpenAmer экземплярал чӀчӀезаре, хадуб цӀидасан гьабизе. ГӀодор деталял яги desktop-лъул лог балагьизе, тӀубараб транскрипт балагьизе.',
    activeDesc:
      'Гьаб — цо нухалъ гьабизе кколеб установка. OpenAmer установщик зависимостял рахъулеб буго ва компьютералда настройка гьабулеб буго. Хадусел гӀуцӀиязда гьаб шаг тун тала.',
    fetchingManifest: 'Установщикалъул манифест рахъулеб буго...',
    error: 'ГъалатӀ',
    hideOutput: 'Установщикалъул натижа къазе',
    showOutput: 'Установщикалъул натижа бихьизабизе',
    noOutput: 'Натижа гьанжего гьечӀо.',
    cancelling: 'Бекъулеб буго...',
    cancelInstall: 'Установка бекъизе',
    transcriptSaved: 'ТӀубараб транскрипт гьанире хъван буго:',
    copiedOutput: 'Копия гьабун буго!',
    copyOutput: 'Натижа копи гьабизе',
    reloadRetry: 'ЦӀидасан грузизе ва цӀидасан гьабизе',
    unsupportedDesc: platform =>
      `L-installazzjoni awtomatika tal-ewwel launch mhix disponibbli għad-daqqa f'${platform}. Iftaħ it-Terminal u ħaddem il-kmand ta' taħt, imbagħad relaunch din l-app. Launch successivi se jbeżżgħu dan il-passaġġ.`,
    authNeedsOauth: provider => `Idħol b'${provider} qabel ma tittestja dan il-gateway.`,
    signInWith: provider => `Idħol b'${provider}`,
    testSucceeded: (baseUrl, version) => `Kkonnessjoni ma' ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} ${total} шагаздаса тӀубана`,
    currentStage: stage => ` -- issa: ${stage}`,
    lines: count => `${count} мухъ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent настройка гьабизе байбихье',
    headerDesc: 'Моделалъул провайдер цIунизе, чат байбихьизе. ГIемерисел вариантал цо клик гьабун лъола.',
    preparingInstall: 'OpenAmer установка лъугьуна. Гьаб тIоцебесеб гьабида гIемериселъ минуталдаса къанагI лъола.',
    starting: 'OpenAmer байбихьула…',
    lookingUpProviders: 'Провайдерал жагъулел...',
    collapse: 'ГIезе гьабизе',
    otherProviders: 'Цоги провайдерал',
    haveApiKey: 'Дида API клуч буго',
    chooseLater: 'Провайдер хадуб бищила',
    recommended: 'ТIаса лъулеб',
    connected: 'ЦIун буго',
    featuredPitch: 'Цо подписка, 300+ тIадегIанаб модель — OpenAmer тIубазабизе тIаса лъулеб къагӀида',
    fireworksPitch: 'ТIадего моделалъул API — Fireworks-алда гьарурал тIадегIанаб моделал',
    openRouterPitch: 'Цо клуч, гIасрал моделал — бергьулеб стандарт',
    apiKeyOptions: {
      fireworks: {
        short: 'тIадего моделалъул API',
        description: 'Fireworks AI-ялъ гьарурал моделалде тIадего бачIи.'
      },
      openrouter: {
        short: 'цо клуч, гIемер моделал',
        description: 'Цо клучалда гъоркь гIасрал моделал кIола. ЦIиял установказе лъикIаб стандарт.'
      },
      openai: {
        short: 'GPT-классалъул моделал',
        description: 'OpenAI моделалде тIадего бачIи.'
      },
      gemini: {
        short: 'Gemini моделал',
        description: 'Google Gemini моделазде битӀун рекъей.'
      },
      xai: {
        short: 'Grok моделал',
        description: 'xAI Grok моделазде битӀун рекъей.'
      },
      local: {
        short: 'жинго серверда',
        description:
          'OpenAmer локал яги жинго серверда бугеб OpenAI-ялда рекъараб endpoint-алде кьезе (vLLM, llama.cpp, Ollama ва ц.).'
      }
    },
    backToSignIn: 'Ворччизе нахъе',
    getKey: 'Ключ босизе',
    replaceCurrent: 'Гьанжесеб къимат хисизабизе',
    pasteApiKey: 'API ключ лъезе',
    localApiKeyPlaceholder: 'API ключ (тӀасияб гуреб — дур endpoint-алда кколани)',
    couldNotSave: 'Креденциал цӀунизе кьоларо.',
    connecting: 'Къошарулеб буго',
    update: 'Хисизабизе',
    flowSubtitles: {
      pkce: 'Дур браузер ворччизе рагьула, хадуб гьанире нахъвуссула',
      device_code: 'Дур браузерда верификациялъул гьумер рагьула — OpenAmer жинго къошала',
      external: 'Дур терминалда цо нух ворччи, хадуб чат-алде нахъе'
    },
    signInFailed: 'Ворччи кьоларо. Циги хьвагӀ.',
    pickDifferentProvider: 'БатӀияб провайдер бищун',
    authorizeThere: 'OpenAmer гьенире авторизация гьабизе.',
    copyAuthCode: 'Авторизациялъул код копия гьабе ва гъоркье лъе.',
    pasteAuthCode: 'Авторизациялъул код лъе',
    reopenAuthPage: 'Авторизациялъул гьумер цӀидасан рагье',
    reopenSignInPage: 'Входалъул гьумер цӀидасан рагье',
    waitingAuthorize: 'Дуца авторизация гьабизе гӀоло чӀун буго...',
    signedIn: 'Дица вход гьабуна',
    reopenVerification: 'Верификациялъул гьумер цӀидасан рагье',
    copy: 'Копия гьабе',
    defaultModel: 'Аслияб модель',
    freeTier: 'Бесплатияб тариф',
    pro: 'Про',
    free: 'Бесплатияб',
    change: 'Хисизе',
    startChatting: 'Байбихье',
    startingSignIn: provider => `Qed jibda d-dħul għal ${provider}...`,
    verifyingCode: provider => `Qed nivverifika l-kodiċi tiegħek ma' ${provider}...`,
    connectedProvider: provider => `${provider} цолъана`,
    connectedPicking: provider => `${provider} цолъана. Аслияб модель тӀасабищулеб буго...`,
    signInWith: provider => `Idħol b'${provider}`,
    openedBrowser: provider => `Ftaħna ${provider} fil-browser tiegħek.`,
    autoBrowser: provider =>
      `Ftaħna ${provider} fil-browser tiegħek. Awtorizza OpenAmer hemm u tkun konness automatikament — m'hemm xejn li tkopja jew itempel.`,
    externalPending: provider =>
      `${provider} жиндирго CLI гӀоло системаялде лъугьуна. Терминалалда гьаб амру тӀубазабе, хадуб тӀадрусса ва «Дун системаялде лъугьана» тӀасабище:`,
    deviceCodeOpened: provider => `Ftaħna ${provider} fil-browser tiegħek. Daħħal dan il-kodiċi hemm:`,
    price: (input, output) => `Миллион токеназе ${input} жанибе / ${output} къватӀибе`,
    docs: provider => `${provider} документ`
  },
  modelPicker: {
    title: 'Модель хисизе',
    current: 'гӀахьал:',
    unknown: '(лъачӀо)',
    search: 'Провайдерзаби ва модельзаби фильтр гьабе...',
    noModels: 'Модельзаби щванаро.',
    addProvider: 'Провайдер жубазе',
    loadFailed: 'Моделал кьезе кIоларо',
    noAuthenticatedProviders: 'Аутентификация гьабурал провайдерал гьечIо.',
    proNeedsSubscription: 'Pro моделаз ккола къимат кьураб OpenAmer подписка.',
    free: 'Къимат гьечIеб',
    freeTier: 'Къимат гьечIеб тIегь',
    priceTitle: 'Жанибе / къватIибе къимат миллион токеналъе',
    wasPrice: 'гIуна',
    pro: 'Профессионал'
  },
  modelVisibility: {
    title: 'Моделал',
    search: 'Моделал жагьизе',
    noAuthenticatedProviders: 'Аутентификация гьабурал провайдерал гьечIо.',
    addProvider: 'Провайдер тIадегIун…'
  },
  shell: {
    windowControls: 'Пенер контролал',
    paneControls: 'Панель контролал',
    appControls: 'Апп контролал',
    modelMenu: {
      search: 'Моделал жагьизе',
      noModels: 'Моделал ратиларо',
      editModels: 'Моделал хисизаре…',
      refreshModels: 'Моделал цIигьинаризе',
      fast: 'ХIел'
    },
    modelOptions: {
      noOptions: 'Гьаб моделалъе опциял гьечIо',
      options: 'Опциял',
      thinking: 'Пикрулъи',
      fast: 'ХъагӀагӀат',
      effort: 'Кьурдул',
      minimal: 'Бищун дагь',
      low: 'Дагь',
      medium: 'Бакьулъ',
      high: 'Борхатаб',
      xhigh: 'Бищун борхатаб',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Моделалъул опция хисизаби гӀунтӀичIо',
      fastFailed: 'ХъагӀагӀат режималъул хисизаби гӀунтӀичIо'
    },
    gatewayMenu: {
      gateway: 'Гейтвей',
      connected: 'Хурхараб',
      connecting: 'Хурхизабулеб',
      offline: 'Офлайн',
      inferenceReady: 'Инференс хӀадураб',
      inferenceNotReady: 'Инференс хӀадураб гьечIо',
      checkingInference: 'Инференс хал гьабула',
      disconnected: 'КъватӀи ккун',
      openSystem: 'Системаялъул панель рагьизе',
      recentActivity: 'Ахирисеб хӀалтӀи',
      viewAllLogs: 'Киналниги логаби бихьизе →',
      messagingPlatforms: 'Хабар биччазе платформаби',
      connection: label => `Kkonnessjoni: ${label}`
    },
    approvalMode: {
      title: 'Къобулалъул режим',
      manual: 'Квералъ',
      manualDescription: 'Къобул гьабизе кколел ишазда цебе суал гьабе',
      smart: 'ГӀакълулаб',
      smartDescription: 'Ишал автоматически хӀисабалда хӀисаб гьабе ва ккани суал гьабе',
      off: 'Хвезаби',
      offDescription: 'Къобулалъул суалал гьечӀого хӀалтӀизе',
      ariaLabel: mode => `Mod ta' approvazzjoni: ${mode}`
    },
    statusbar: {
      unknown: 'ЛъачӀого',
      restart: 'Рестарт',
      update: 'ЦӀигьабизе',
      updateInProgress: 'ЦӀигьабизе хӀалтӀи гьабула',
      closeCommandCenter: 'Командаялъул центр къан',
      openCommandCenter: 'Командаялъул центр рагьизе',
      showTerminal: 'Терминал бихьизе',
      hideTerminal: 'Терминал бахчизе',
      gateway: 'Гьат',
      gatewayReady: 'ХӀадур',
      gatewayNeedsSetup: 'ГӀуцӀи ккола',
      gatewayChecking: 'ХӀалбихьулеб',
      gatewayConnecting: 'Рехсулеб буго',
      gatewayOffline: 'Офлайн',
      gatewayRestarting: 'ЦӀидасан байбихьулеб…',
      gatewayTitle: 'OpenAmer инференс гьаталъул статус',
      agents: 'Агентал',
      closeAgents: 'Агентал кьезе',
      openAgents: 'Агентал рагьизе',
      cron: 'Крон',
      openCron: 'Крон кӀулиял рагьизе',
      webhooks: 'Вебхукал',
      openWebhooks: 'Вебхукал рагьизе',
      starmap: 'Память граф',
      openStarmap: 'Память граф рагьизе',
      turnRunning: 'ХӀалтӀулеб буго',
      currentTurnElapsed: 'Гьаб раундалъул заман',
      openModelPicker: 'Модель босизе',
      modelPinned: 'Дуца шпинде гьабун; цӀиял чатал гьаб хӀалтӀизабула Настройкаялъул стандарталдаса',
      contextUsage: 'Контексталъул хIалтIи',
      contextUsagePanel: {
        categories: {
          conversation: 'Диалог',
          memory: 'РакI',
          rules: 'КъагIидаби',
          skills: 'Гьунарзаби',
          subagent_definitions: 'Суб-агентзабазул баянал',
          system_prompt: 'Системаялъул промпт',
          tool_definitions: 'Алатзабазул баянал',
          mcp: 'MCP'
        },
        empty: 'Контексталъул даннаял нахъе гьечIо',
        loading: 'Разбивка бакъвазабула…',
        title: 'Контексталъул хIалтIи',
        percentFull: percent => `${percent}% цӀун буго`,
        tokenSummary: (used, max) => `${used} / ${max} токен`
      },
      openContextUsage: 'Контексталъул хIалтIиялъул разбивка рагьизе',
      session: 'Сессия',
      runtimeSessionElapsed: 'Сессиялъул хIалтIиялъул заман тIубана',
      modelNone: 'гьечIо',
      noModel: 'модель гьечIо',
      switchModel: 'Модель хисизабизе',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} ${branch}-даса нахъе`,
      desktopVersion: version => `OpenAmer столалъул версия ${version}`,
      backendVersion: version => `Серверияб бутӀаялъул версия ${version}`,
      clientLabel: version => `Клиенталъул версия ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Рикъараб: ${host}`,
      connectionCloud: host => `НакӀ: ${host}`,
      connectionCloudTooltip: host => `Kkonnessjoni ma' OpenAmer Cloud f'${host} · ikklikkja biex imaniġġi`,
      connectionSshTooltip: host => `Kkonnessjoni permezz ta' SSH ma' ${host} · ikklikkja biex imaniġġi`,
      connectionRemoteTooltip: host => `Kkonnessjoni ma' backend remote ${host} · ikklikkja biex imaniġġi`,
      backendLabel: version => `бэкендалъул версия ${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `махъ ${branch}`,
      subagents: count => `${count} гъоркьисеб агент${count === 1 ? '' : 's'}`,
      failed: count => `${count} битӀун ине кӀвечӀо`,
      running: count => `${count} хӀалтӀулеб буго`,
      yoloOn: 'YOLO on — auto-approving dangerous commands. Click to disable. Shift+click toggles it globally.',
      yoloOff: 'YOLO off — clicking auto-approves dangerous commands. Shift+click toggles it globally.',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Кваранаб бокӀонисеб панель',
    panelsAria: 'Кваранаб бокӀонисел панелал',
    files: 'Файлазул система',
    terminal: 'Терминал',
    noFolderSelected: 'Папка босун гьечӀо',
    changeCwdTitle: 'ХӀалтӀизабулеб директория хисизабизе',
    remotePickerTitle: 'Рижун папка босизе',
    remotePickerDescription: 'ЦӀунун тараб бэкендалда папкал цӀализе.',
    remotePickerSelect: 'Папка босизе',
    openFolder: 'Папка бахъизе',
    refreshTree: 'Дерево цӀигьабизе',
    collapseAll: 'Киналго папкал цӀикӀкӀинаризе',
    previewUnavailable: 'Превью гьечӀо',
    noProjectTitle: 'Проект гьечӀо',
    noProjectBody: 'Проект бахъизе, гьелъул файлал цӀализе ва хиса-басиял хал гьабизе.',
    noProjectOpen: 'Бахъун тараб проект гьечӀо',
    noDiffs: 'Диффал гьечӀо',
    unreadableTitle: 'ЦӀализе бегьулареб',
    emptyTitle: 'ТӀокӀ',
    emptyBody: 'Гьаб папка тӀокӀ буго.',
    treeErrorTitle: 'ГъветӀалъул гъалатӀ',
    treeErrorBody: 'Файлазул гъветӀалъ гьаб папка бихьизабулаго гъалатӀ ккун буго.',
    tryAgain: 'Цинги хӀалбихье',
    loadingTree: 'Файлазул гъветӀ рекъезабула',
    loadingFiles: 'Файлал рекъезарула',
    terminalHide: 'Терминал къуле',
    terminalsAria: 'Терминалал',
    terminalNew: 'ЦӀияб терминал',
    terminalCloseOthers: 'Цогидал ккве',
    terminalCloseAll: 'Киналго ккве',
    addToChat: 'Чаталде жубай',
    folderTip: cwd => `${cwd} — папка хисизе чӀвай`,
    couldNotPreview: path => `Ma setax juri preview ta' ${path}`,
    unreadableBody: error => `Ma setax jaqra din il-folder (${error}).`
  },
  preview: {
    tab: 'Цебе бихьи',
    closeOthers: 'Цогидал ккве',
    closeToRight: 'Кваранаб рахъалде ккве',
    closeAll: 'Киналго ккве',
    closePane: 'Цебе бихьи панель ккве',
    loading: 'Цебе бихьи рекъезабула',
    unavailable: 'Цебе бихьи гьечӀо',
    overwrite: 'Тӏадехъвазе',
    discardReload: 'Тебтӏизе ва цӏигӏун буссинабизе',
    console: {
      deselect: 'Запись тӏаса босизе',
      select: 'Запись босизе',
      copyFailed: 'Консолалъул хӏасил копия гьабизе кӏоларо',
      copyEntry: 'Гьаб запись копия гьабе',
      sendEntry: 'Гьаб запись чатазе битӏе',
      resize: 'Preview консолалъул размер хисизабизе',
      title: 'Preview консоль',
      sendToChat: 'Чатазе битӏе',
      copySelected: 'Босараздаса буфералде копия гьабе',
      copyAll: 'Киналго буфералде копия гьабе',
      copy: 'Копия гьабе',
      clear: 'Цӏунезабизе',
      empty: 'Консолалъул хабар гьечӏо.',
      promptHeader: 'Preview консоль:',
      sentTitle: 'Чатазе битӏана',
      messages: count => `Консолалъул ${count} хъабар`,
      selected: count => `${count} рищана`,
      sentMessage: count =>
        `Журналалъул ${count} хъвай${count === 1 ? 'y' : 'ies'} хъвай хӀадур гьабулеб бакӀалде жубана`
    },
    web: {
      appFailedToBoot: 'Preview app байбихьизе кӏоларо',
      serverNotFound: 'Сервер батуларо',
      failedToLoad: 'Preview буссинабизе кӏоларо',
      tryAgain: 'Хьинд ккалако',
      restarting: 'OpenAmer цуналъян...',
      askRestart: 'OpenAmer-цам сервер цуналъяку гетах',
      restartingTitle: 'Хьал сервери цуналъян',
      restartingMessage: 'OpenAmer ард чIегIум чIара. Хьал консол-цаз хаб къигъаз.',
      restartFailed: 'Сервер цуналъяр рехьу тасана',
      hideConsole: 'Хьал консол бакъ',
      showConsole: 'Хьал консол къигъаз',
      hideDevTools: 'Хьал DevTools бакъ',
      openDevTools: 'Хьал DevTools увер',
      unknownError: 'ЦIузагъуьный хатун',
      restartedTitle: 'Сервер цуналъян',
      reloadingNow: 'Хьал акъуьыбжьара.',
      restartFailedTitle: 'Хьал цуналъяр рехьу тасана',
      restartFailedMessage: 'OpenAmer-цам сервер цуналъяр рехьу тасана.',
      stillWorking:
        'OpenAmer урху чIегIум чIара, алахь азкIар цуналъяр хатун акъуьна. Сервер-и команда ард чIегIум чIарба.',
      workspaceReloading: 'МетIанис цIетах, хьал акъуьыбжьара',
      moduleMimeDescription:
        'Модуль скрипт-а MIME-и типани вун мехь мар. Гьа ирехьу «Vite/React» мунагъу веб-сахьят чагъи ард акъеб, проект-и сервер мад ебна.',
      unreachableDescription: 'Хьал-и страница ептхала къочхарун бела.',
      fallbackTitle: 'Хьал',
      lookingRestart: taskId =>
        `OpenAmer цӀидасан хӀалтӀизабизе цебеккун бихьизабиялъул сервер балагьулеб буго (${taskId})`,
      startRestartFailed: message => `Сервер цӀидасан хӀалтӀизабизе байбихьизе кӀвечӀо: ${message}`,
      finishedRestarting: message =>
        `OpenAmer цебеккун бихьизабиялъул сервер цӀидасан хӀалтӀизабун лъугӀана${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Сервер цӀидасан хӀалтӀизабизе кӀвечӀо: ${message}`,
      fileChanged: url => `Файл хиса-ккун буго, цебеккун бихьизаби цӀидасан загружать гьабулеб буго: ${url}`,
      filesChanged: (count, url) =>
        `Файлазул ${count} хиса-баси, цебеккун бихьизаби цӀидасан загружать гьабулеб буго: ${url}`,
      watchFailed: message => `Цебеккун бихьизабиялъул файлалда хадуб хал кквезе кӀвечӀо: ${message}`,
      loadFailedConsole: (code, message) => `Загрузка гьабизе кӀвечӀо${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Рагье ${url}`
    },
    opening: 'Рагьулеб...',
    hide: 'Хьулизе',
    openPreview: 'Цебеккун бихьи рагьизе',
    openInBrowser: 'Браузералда рагьизе',
    sourceLineTitle: 'Тӏикӏизе боралде · shift-тӏикӏизе тӏадегӏизабизе · композер-де кьвагьизе',
    source: 'ИЦЦАГӏЕЛ',
    renderedPreview: 'ЦЕБЕККУН БИХЬИ',
    diff: 'БАТӏАЛЪИ',
    unknownSize: 'Кьадар лъачӏого',
    binaryTitle: 'Гьаб бинар файл гӏадин бихьула',
    largeTitle: 'Гьаб файл кӏудияб буго',
    previewAnyway: 'Цебеккун бихьизе',
    truncated: 'Тӏоцӏго 512 KB бихьулеб буго.',
    noInlineTitle: 'Инлайн цебеккун бихьи гьечӏо',
    edit: 'Хисизабизе',
    editing: 'Хисизабулеб',
    unsavedChanges: 'Хъванчӏого хисаби',
    diskChangedTitle: 'Файл дискда хисун буго',
    diskChangedBody:
      'Гьаб файл дуца рагьидаса нахъе хисун буго. Гьаб дур версиялда тӏадехъвазе, яги дур хисаби кьуризе ва цӏигьабизе?',
    closeTab: label => `Agħlaq ${label}`,
    linkHint: "⌘/Ctrl-click għal pane ta' preview",
    binaryBody: label => `Il-preview ta' ${label} jista' juri test li ma jifhimx.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer-алъ тӀоцебесеб 512 КБ гурони бихьизабиларо.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} контекстлъун жубазе бегьула.`,
    saveFailed: message => `ЦӀунизе кӀвечӀо: ${message}`
  },
  zones: {
    showHeader: 'БетӀер бихьизабизе',
    hideHeader: 'БетӀер къулъ гьабизе',
    minimize: 'Гижиде гьабизе',
    restore: 'Буцаризе',
    closeRunningTitle: 'ХӀалтӀулеб таб хвезе?',
    closeRunningBody:
      'Гьаб чат хӀалтӀула (яги дуца хъвазе гӀундула). Таб хвезегӀан гьеб къулъ гьабула — сессиялъул прогресс цӀунула ва боковой панелалдаса цӀидасан бахъизе бегьула.',
    closeRunningConfirm: 'Таб хвезе',
    closeOthers: 'Цогидал хвезе',
    closeToRight: 'Кваралде хвезе',
    closeAll: 'Киналго хвезе',
    newSessionTab: 'ЦӀияб сессиялъул таб',
    dirUp: 'ТӀаде',
    dirDown: 'Гъоркье',
    dirLeft: 'Квералде',
    dirRight: 'Кваралде',
    pluginDisabledBody: 'Панель бачӀинабизе гьеб Настройкаби → Плагиналдаса цӀидасан лъезе.',
    editTitle: 'Макетал',
    editHint: 'Макет босе, яги панелал зонабазда гьоркьор цуне. Зона бикьизе кваралде кнопка лъезе.',
    reset: 'Ресет гьабизе',
    templates: 'Шаблонал',
    custom: 'БатӀи',
    newGridLayout: 'ЦӀияб сетка',
    saveCurrentAs: 'Гьаб рагӀу шаблонлъун цӀунизе',
    nameLayoutPlaceholder: 'Гьаб рагӀуда цӀар кьезе…',
    zoneEditorTitle: 'Зоналъул редактор',
    editorHintPre: 'Бикьизе гӀунтӀизе ·',
    editorHintPost:
      'линия борхизабила · зоназдасан кьучӀизабила цолъизабизе · гӀуцӀарал рахъаздасан кьучӀизабила кьадар хисабизе',
    templateColumns: 'Колонкаби',
    templateRows: 'Рядал',
    templateGrid: 'Сетка',
    templatePriority: 'Приоритет',
    saveApply: 'ЦӀунизе ва тӀоритӀизе',
    notExpressible: 'Гьаб рагӀу цолъула (вертушка) — гьанжего жаниб бикьиялдалъун гьабизе кӀвечӀо',
    split: dir => `Бикье ${dir}`,
    move: dir => `Гочине ${dir}`,
    pluginDisabled: pluginId => `«${pluginId}» плагин хун буго`,
    missingPane: paneId => `панель гьечӀо: ${paneId}`,
    deletePreset: name => `Реххизе ${name}`,
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Цолъизаризе ${count} зона`,
    customZoneName: count => `Жиндирго ${count}-зона`,
    layoutNamePlaceholder: fallback => `Лъеялъул цӀар (${fallback})`,
    zoneCount: count => `${count} зона`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессия гьабула',
      showEarlier: 'Цере рукӀарал хабарби рихьизаризе',
      loadingResponse: 'OpenAmer жаваб гьабула',
      thinking: 'Пикрула',
      copy: 'Копия',
      refresh: 'ЦӀигьабизе',
      moreActions: 'Цоги гьаби',
      branchNewChat: 'ЦIияб чатда тармакъ',
      dismissError: 'Гьалалъи тIасабитIизе',
      readAloudFailed: 'Къалъулаго цIализе кIвечIо',
      preparingAudio: 'Аудио хIадур гьабизе...',
      stopReading: 'ЦIализе чIунтIизе',
      readAloud: 'Къалъулаго цIализе',
      editMessage: 'Хабар хисизабизе',
      expandMessage: 'Хабар рагьизе',
      scrollToBottom: 'Гъоркье рещтIизе',
      stop: 'ЧIунтIизе',
      restorePrevious: 'Цебесе чекпоинт буссинабизе',
      restoreCheckpoint: 'Чекпоинт буссинабизе',
      restoreFromHere: 'Чекпоинт буссинабизе — гьаб промпталдаса цIидасан байбихьизе',
      restoreTitle: 'Гьаб чекпоинталде буссинабизе?',
      restoreBody:
        'Гьаб промпталдаса хадуб бугеб кинабго диалогалдаса рахъун тезе, ва промпт гьаниса цIидасан хIалтIизабизе.',
      restoreConfirm: 'Буссинабизе ва цIидасан байбихьизе',
      restoreNext: 'Хадусе чекпоинт буссинабизе',
      goForward: 'Цере тIезе',
      sendEdited: 'Хисизабураб хабар битIизе',
      attachingFile: 'ТIадал тIамуле…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Жакъа, ${time}`,
      yesterday: time => `ТиегӀан, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюз гIунтIизабичIого вуго',
      sendFailed: 'Къабул гьабиялъул жаваб битIизе кIвечIо',
      run: 'ТIубазе',
      command: 'Команда',
      moreOptions: 'Къабул гьабиялъул цогидал опциял',
      allowSession: 'Гьаб сессиялда ижаза кьезе',
      alwaysAllowMenu: 'Кидаго ижаза кьезе…',
      jumpToApproval: 'Къабул гьаби хIажат буго',
      reject: 'ТIаса бищизе',
      alwaysTitle: 'Кидаго гьаб командаялда ижаза кьезе?',
      alwaysAllow: 'Кидаго ижаза кьезе',
      alwaysDescription: pattern =>
        `Гьелъ «${pattern}» шаблон нужеца даималъ изну кьуралъул сияхӀалде тӀаде жубала (~/.опенамер/конфиг.ямл). OpenAmer гьадинал командазухъ нухалдаса нахъе изну гьариларо — гьаб сессиялдаги хадусел сессияздаги.`
    },
    clarify: {
      notReady: 'БатIизабиялъул суал гIуцIун гьечIо',
      gatewayDisconnected: 'OpenAmer шлюз гIунтIизабичIого вуго',
      sendFailed: 'БатIизабиялъул жаваб битIизе кIвечIо',
      loadingQuestion: 'Суал гьабула…',
      other: 'Цогидаб (жаваб хъвай)',
      placeholder: 'Жаваб хъвай…',
      skip: 'ТIасакквезе',
      skipped: 'ТIасакквеун',
      continueLabel: 'ТIадегIанги',
      lateAnswerTip: 'Гьаб жаваб хадусеб хабар гӀадин хъвай',
      lateAnswerHint: 'Гьаб суал тӀадежо вахъун гьечӀо. Гьеб хадусеб хабар гӀадин хъваялъе опция бихьизабе.',
      lateAnswer: (question, choice) => `«${question}» абуралда — дир жаваб: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Код копия гьабе',
      renderingImage: 'Сурат бихьизаби',
      copyOutput: 'Бахчу копия гьабе',
      copyCommand: 'Амру копия гьабе',
      copyContent: 'Контент копия гьабе',
      copyUrl: 'URL копия гьабе',
      copyResults: 'Бахчуял копия гьабе',
      copyQuery: 'Суал копия гьабе',
      copyFile: 'Файл копия гьабе',
      copyPath: 'Нух копия гьабе',
      outputAlt: 'Алаталъул бахчу',
      rawResponse: 'БетӀергьаб жаваб',
      copyActivity: 'Иш копия гьабе',
      recoveredOne: '1 бахъараб къадам хадуб лъугьана',
      failedOne: '1 къадам бахъун гьечӀо',
      statusRunning: 'Бахъулеб буго',
      statusError: 'ГъалатӀ',
      statusRecovered: 'Бегьизабуна',
      statusDone: 'Лъугӏана',
      actions: {
        read: 'Цӏалана',
        reading: 'Цӏалула',
        opened: 'Рагӏана',
        opening: 'Рагӏула',
        failedToOpen: 'Рагӏизе кӏвечӏо',
        searched: 'Жагьдана',
        searching: 'Жагьдула',
        ran: 'Хӏалтӏана',
        running: 'Хӏалтӏула',
        ranCode: 'Код хӏалтӏана',
        runningCode: 'Скрипт гьаби'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        browser_click: {
          done: 'Гьумерул элементалда клик гьабуна',
          pending: 'Гьумерул элементалда клик гьабула',
          pendingAction: 'Клик гьабула'
        },
        browser_fill: {
          done: 'Формалъул батӏалъи тӏуна',
          pending: 'Формалъул батӏалъи тӏула',
          pendingAction: 'БецӀи'
        },
        browser_navigate: {
          done: 'Кутараб гьумер',
          pending: 'Гьумер кутазе',
          pendingAction: 'Кутазе'
        },
        browser_snapshot: {
          done: 'Босараб гьумерин сурат',
          pending: 'Гьумерин сурат босизе',
          pendingAction: 'Босизе'
        },
        browser_take_screenshot: {
          done: 'Босараб экраналъул сурат',
          pending: 'Экраналъул сурат босизе',
          pendingAction: 'Босизе'
        },
        browser_type: {
          done: 'Гьумералда хъвараб',
          pending: 'Гьумералда хъвазе',
          pendingAction: 'Хъвазе'
        },
        clarify: {
          done: 'Суал гьабураб',
          pending: 'Суал гьабизе',
          pendingAction: 'Суал гьабизе'
        },
        cronjob: {
          done: 'Cron хӀалтӀи',
          pending: 'Cron хӀалтӀи план гьабизе',
          pendingAction: 'План гьабизе'
        },
        edit_file: {
          done: 'Хисизабураб файл',
          pending: 'Файл хисизаби',
          pendingAction: 'Хисизаби'
        },
        execute_code: {
          done: 'Код бажаризаби',
          pending: 'Скрипт гьабизе',
          pendingAction: 'Скрипт гьабизе'
        },
        image_generate: {
          done: 'Сурат гьабизаби',
          pending: 'Сурат гьабулеб',
          pendingAction: 'Гьабулеб'
        },
        list_files: {
          done: 'Файлал рихьизарун',
          pending: 'Файлал рихьизари',
          pendingAction: 'Рихьизари'
        },
        patch: {
          done: 'Файл патчизаби',
          pending: 'Файл патчизабулеб',
          pendingAction: 'Патчизаби'
        },
        read_file: {
          done: 'Файл цӏализаби',
          pending: 'Файл цӏалулеб',
          pendingAction: 'Цӏали'
        },
        search_files: {
          done: 'Файлал риххизарун',
          pending: 'Файлал риххизари',
          pendingAction: 'Риххизари'
        },
        session_search_recall: {
          done: 'Сессиялъул история хъирщизабуна',
          pending: 'Сессиялъул история хъирщизабула',
          pendingAction: 'Хъирщизабула'
        },
        terminal: {
          done: 'Команда лъуна',
          pending: 'Команда лъула',
          pendingAction: 'Лъула'
        },
        todo: {
          done: 'Тодо цIигъинабуна',
          pending: 'Тодо цIигъинабула',
          pendingAction: 'ЦIигъинабула'
        },
        vision_analyze: {
          done: 'Сурат анализ гьабуна',
          pending: 'Сурат анализ гьабула',
          pendingAction: 'Анализ гьабула'
        },
        web_extract: {
          done: 'Вебгьумер цIалIана',
          pending: 'Вебгьумер цIалIула',
          pendingAction: 'ЦIалIула'
        },
        web_search: {
          done: 'Веб хъирщизабуна',
          pending: 'Веб хъирщизабула',
          pendingAction: 'Хъирщизабула'
        },
        write_file: {
          done: 'Файл хисизабуна',
          pending: 'Файл хисизабула',
          pendingAction: 'Хисизаби'
        }
      },
      recoveredMany: count => `ГъалатӀ ккарал ${count} къадамалдаса хадуб хӀалтӀи тӀадбуссана`,
      failedMany: count => `${count} къадамалда гъалатӀ ккана`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ХӀалтӀизабулеб буго ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ХӀалтӀизабулеб буго ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway хурхун гьечӀо',
    sudoSendFailed: 'sudo пароль кьезе лъугьинчӀо',
    secretSendFailed: 'Секрет кьезе лъугьинчӀо',
    sudoTitle: 'Администраторасул пароль',
    sudoDesc: 'OpenAmer-е ккола дуца privileged команда тӀубазе sudo пароль. Гьеб кьола дудаго локалиял агенталда.',
    sudoPlaceholder: 'sudo пароль',
    secretTitle: 'Секрет ккола',
    secretDesc: 'OpenAmer-е ккола креденциал, цӀамгъуда гьабизе.',
    secretPlaceholder: 'Секреталъул кьимат'
  },
  desktop: {
    audioReadFailed: 'Рекорд гьабураб аудио цӀализе лъугьинчӀо',
    sessionUnavailable: 'Сессия гьечӀо',
    createSessionFailed: 'ЦӀияб сессия гьабизе лъугьинчӀо',
    promptFailed: 'Промпт хвезана',
    providerCredentialRequired: 'ТӀоцерего сообщение битӀизегӀан провайдералъул креденциал жуба.',
    emptySlashCommand: 'гьоркьоб гьечӀого slash-команда',
    desktopCommands: 'Десктопалъул командаби',
    yoloArmed: 'YOLO гьаб чатазе хӀадур гьабуна',
    yoloOff: 'YOLO гьечӀо',
    cwdChangeFailed: 'ХӀалтӀулеб директория хисизаби гьабичӀо',
    cwdStagedTitle: 'ХӀалтӀулеб директория хӀадур гьабуна',
    cwdStagedMessage: 'cwd хисизариял гьаб актив сессиялде тӀамизе desktop backend цӀигьабизе.',
    modelSwitchFailed: 'Модель хисизаби гьабичӀо',
    sessionExported: 'Сессия экспорт гьабуна',
    sessionExportFailed: 'Сессия экспорт гьабизе кӀвечӀо',
    imageSaved: 'Сурат цӀуна',
    downloadStarted: 'Рехсей байбихьана',
    restartToUseSaveImage: 'Сурат цӀунизе OpenAmer Desktop цӀигьабизе',
    restartToSaveImages: 'Суратал цӀунизе OpenAmer Desktop цӀигьабизе',
    imageDownloadFailed: 'Сурат рехсей гьабичӀо',
    openImage: 'Сурат рагӀизе',
    downloadImage: 'Сурат рехсей',
    savingImage: 'Сурат цӀуни',
    imagePreviewFailed: 'Сураталъул превью гьабичӀо',
    imageAttach: 'Сурат тӀадин кьвазаби',
    imageWriteFailed: 'Сурат дискалде хъвазе гьабичӀо.',
    imageAttachFailed: 'Сурат тӀадин кьвазаби гьабичӀо',
    attachImages: 'Суратал тӀадин кьвазаризе',
    clipboard: 'Клипборд',
    yoloToggleFailed: 'YOLO хисизабизе кӏвекьичӏо',
    unknownProfile: 'Лъалеб гьечӏо профиль',
    setProfileFailed: 'Профиль лъезе кӏвекьичӏо',
    sttDisabled: 'Гьаракь-текст настройкабазда гьабун гьечӏо.',
    stopFailed: 'Чӏугъизе кӏвекьичӏо',
    regenerateFailed: 'Цӏидаса гьабизе кӏвекьичӏо',
    editFailed: 'Хисизе кӏвекьичӏо',
    resumeFailed: 'Тӏадеса байбихьизе кӏвекьичӏо',
    resumeStrandedTitle: 'Гьаб сессия тӏаде босизе кӏвекьичӏо',
    resumeStrandedBody:
      'Гьаб сессиялде бухьен кӏвекьичӏо ва автоматик тӏасандаса гьаби лъугӏана. Gateway хӏалтӏулебищ хал гьабе, тӏасандаса кӏвекьи.',
    resumeRetry: 'Тӏасандаса',
    nothingToBranch: 'Ветка гьабизе ниги гьечӏо',
    branchNeedsChat: 'Ветка гьабизелалде чат байбихье яги тӏадеса байбихье.',
    sessionBusy: 'Сессия хӏалтӏулеб буго',
    branchStopCurrent: 'Гьаб чат ветка гьабизелалде гьаб хӏалтӏи чӏугъе.',
    branchNoText: 'Гьаб хабардаса ветка гьабизе текст гьечӏо.',
    branchFailed: 'Ветка гьабизе кӏвекьичӏо',
    deleteFailed: 'Басразе кӏвекьичӏо',
    archived: 'Архив гьабун буго',
    archiveFailed: 'Архив гьабизе кӏвекьичӏо',
    noClipboardImage: 'Клипбордалда сурат батичӏо',
    clipboardPasteFailed: 'Клипбордалдаса лъезе кьучӏ лъугьинчӏо',
    dropFiles: 'Файлал рехизе',
    handoff: {
      pickPlatform: 'Бакӏ кӏоцӏизе',
      timedOut: 'Гейтвейалдаса кьижаралъухъ заман тӏагӀун. `openamer gateway` хӏалтӏула?',
      success: platform => `Кьуна: ${platform}. Гьаниб кигӀанго заманалда хадубккун ине бегьула.`,
      systemNote: platform => `↻ Кьуна: ${platform} — гьаниб кигӀанго заманалда хадубккун ине бегьула.`,
      failed: error => `Кьезе лъугьинчӀо: ${error}`
    },
    skillCommandsAvailable: count => `Махщалида хурхарал ${count} амру хӀадур руго.`,
    warningLine: message => `ЦӀодорлъи: ${message}`,
    yoloSystem: active => `Гьаб сессиялъе YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Профиль: ${current}. Цогидаб профилалда гара-чӀвари байбихьизе /профиль <цӀар> яги «ЦӀияб сеанс» хӀалтӀизабе.`,
    noProfileNamed: (target, available) => `«${target}» цӀаралъул профиль гьечӀо. РукӀарал: ${available}`,
    newChatsProfile: name => `ЦӀиял гара-чӀварияз ${name} профиль хӀалтӀизабила.`,
    branchTitle: n => `Эскиз: БутӀа №${n}`
  },
  errors: {
    genericFailure: 'Щибниги тӏагӀун',
    boundaryTitle: 'Интерфейсалда щибниги бихун',
    boundaryDesc: 'Бакӏалда гьич гьечӏел гъалатӏ ккун. Дуца гьарурал чатал ва настройкаби цӏуна руго.',
    reloadWindow: 'Гьаваз цӏидаса рагӏизе',
    openLogs: 'Логаби рагӏизе'
  },
  ui: {
    search: {
      clear: 'Жубазе чӏаго гьабизе'
    },
    pagination: {
      label: 'Гьумерал',
      previous: 'Цебе',
      previousAria: 'Цебесеб гьумерде уне',
      next: 'Хадубе',
      nextAria: 'Хадусеб гьумерде уне'
    },
    sidebar: {
      title: 'Боковой панель',
      description: 'Мобилиялъул боковой панель бихьизабула.',
      toggle: 'Боковой панель хисизабизе'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Rendering software attivo — display remoto rilevato (${reason}). L'accelerazione GPU è disabilitata per prevenire sfarfallii.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent гьабураб.',
          'Цогияб гьанже щиб гьабизе?',
          'Цо гьанже бахъизе.',
          'Дуда гьабураб workspace, цо промпт-алъул',
          'Дуда гьабураб гьанже'
        ],
        bodies: [
          'Суалал гьабизе, ошибка пасте гьабизе, яги репозиторий гьабизе. Дица код гьабизе, инструментъав гьабизе, ва гьабизе гьабураб',
          'Таск-алъул гьабизе дуда гьабураб words-алда. Дица инструментъав гьабизе, план гьабизе, ва гьабизе гьабураб',
          'Файл-алъул путь, traceback, яги идея пасте гьабизе. Дица гьабизе, гьабизе гьабураб, ва гьабизе гьабураб',
          'Репозиторий поиск гьабизе, файлъав edit гьабизе, тестъав run гьабизе, PR-ав open гьабизе. Цебе гьабизе ва дица гьабизе',
          'Таск, суал, яги snippet гьабизе. Дица сессия гьабизе, источникъав гьабизе, ва гьабизе гьабураб'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ щиб гьабизе?',
          '*stretches* код гьабизе, ня',
          'mrrp! цогияб сессия open гьабураб',
          'хвост вверх, когти в ножнах',
          'няаа~ openamer reporting'
        ],
        bodies: [
          'файл пасте гьабизе, баг гьабизе, яги репозиторий гьабизе. дица тестъав гьабизе ва clean diffs гьабизе, нян~',
          'таск-алъул гьабизе. дица patch, test, ва PR гьабизе. гьабизе - unused imports!',
          'цебе гьабизе ва дица codebase-алда гьабизе. reads, edits, runs - tail-алда',
          'ошибка яги план пасте гьабизе. дица debug гьабизе: quietly, thoroughly, zoomie-алда',
          'цебе гьабизе ва дица файлъав read гьабизе, тестъав run гьабизе, ва branch-алда tidy commit гьабизе'
        ]
      },
      concise: {
        headlines: ['Гьабураб.', 'Инпут гьабизе гьабураб', 'Бахъизе.', 'Готов', 'Дуда гьабураб ход'],
        bodies: [
          'Таск-алъул гьабизе. Дица гьабизе.',
          'Код, ошибка, яги цель пасте гьабизе. Short answers, fast edits.',
          'Суал гьабизе. Дица файлъав read гьабизе, тестъав run гьабизе, patch ship гьабизе. No filler.',
          'Цо line гьабизе гьабураб. Дица expand гьабизе гьабураб',
          'Команда, суал, яги файл путь. Дица гьабизе'
        ]
      },
      creative: {
        headlines: [
          'Blank repo, waiting cursor',
          'Свежий холст, тёплый компилятор',
          'Цо гьабизе',
          'Новый файл, новые возможности',
          'Муза пропатчена'
        ],
        bodies: [
          'Щиб гьабизе? Идея, half-broken function, яги dream пасте гьабизе. Дица гьабизе',
          'Spark гьабизе - feature, refactor, wild prototype - ва дица гьабизе код',
          'Гьабизе гьабураб thing. Дица тестъав, файлъав, API-ав working draft-алда гьабизе',
          'Intent гьабизе, spec егабизе. Prototype fast гьабизе, refine later, ва world rewrite гьабизе',
          'Цебе гьабизе щиб гьабизе. Дица examples remix гьабизе, snippets adapt гьабизе, ва tidy commit гьабизе'
        ]
      },
      helpful: {
        headlines: [
          'Дуда гьабураб гьанже',
          'Кинаб гьудул гьанже гьудул гьабизе кко?',
          'Багьайила',
          'Абурул гьудул гьудул гьудул',
          'Салам, OpenAmer вуго'
        ],
        bodies: [
          'Абурул репо гьудул гьабизе, тестыл гьудул гьабизе, баг гьудул гьабизе яки PR гьудул гьабизе. Ди гьудул гьудул гьудул гьаго.',
          'Файлалъе гьудул гьабила, ошибка паста гьабила яки гьудул гьудул гьудул абурул. Ди гьудул гьудул гьудул гьаго.',
          'Гьудул гьабила: дифф ревью гьабила, тест-сьюта гьудул гьабила яки функция гьудул гьабила. Кодалъул гьудул абурул.',
          'Ди файлъул гьудул гьабизе, командал гьудул гьабизе, вебалда гьудул гьабизе ва багал гьудул гьабизе кко. Таск абурул.',
          'Репо-путь яки суалал абурул. Ди гьудул гьудул гьаго ва файлалъе гьудул гьаго.'
        ]
      },
      hype: {
        headlines: [
          'БАГЬАЙИЛА! ГЬУДУЛ ГЬАБИЗЕ ККО!',
          'OPENAMER ОНЛАЙН. LFG.',
          "Новый сеанс, бесконечные W's",
          'абсолютно настроено',
          'Готов. Такой готов. Слишком готов.'
        ],
        bodies: [
          'Вставь эту ошибку, репо, дикий фича-идею - Я зафиксирован. Чистые диффы. Зеленые тесты. СЕЙЧАС.',
          'Отпусти задачу и смотри, как я готовлю. Файлы прочитаны, тесты запущены, PR открыты - мы НЕ теряем сегодня, друг.',
          'Принеси самую жёсткую ошибку, что у тебя есть. Я прочитаю, исправлю, протестирую, закоммитаю, как будто моя жизнь от этого зависит. ДАВАЙТЕ.',
          'Опиши задачу. Я быстро пройду файлы, уничтожу неудачные тесты и оставлю коммит, который бьёт. Вперёд.',
          'Мелкая опечатка или огромный рефактор - не важно. Я сегодня выпускаю чистый код. Назови задачу и давай РАБОТАТЬ.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! готов помочь! (^_^)',
          'openamer-chan здесь! <3',
          'давай кодить вместе!! :3',
          'гьудуна варчIиялъул гьудул~',
          'гьудуна ва гьудуна! (>.<)'
        ],
        bodies: [
          'буг гьудуна яги файл гьудуна, дир гьудуна гьудуна. тест, диффы, PR-ац - гьудуна гьудуна! *sparkle*',
          'бихьиза варчIиялъул гьудул! дир гьудуна рефактор, гьудуна гьудуна ва гьудуна гьудуна (>w<)',
          'бихьиза гьудуна, гьудуна яги гьудуна гьудуна. дир гьудуна гьудуна ва гьудуна гьудуна!',
          'цо гьудуна, гьудуна гьудуна! дир гьудуна тест, файл, ва гьудуна гьудуна <3',
          'бихьиза яги гьудуна гьудуна! гьудуна гьудуна, гьудуна гьудуна. гьудуна гьудуна!'
        ]
      },
      noir: {
        headlines: [
          'Цо гьудуна, цо гьудуна',
          'Курсор гьудуна. Дир гьудуна.',
          'OpenAmer. Код гьудуна.',
          'Гьудуна гьудуна, гьудуна гьудуна',
          'Гьудуна гьудуна'
        ],
        bodies: [
          'АйтӀа мичӀи гӀадамалъияб буго. Дица файлул гӀадамалъияб гӀахъал гьабила, следул гӀадамалъияб гӀахъал гьабила, ва бакъалъул гӀадамалъияб гӀахъал гьабила.',
          'Нухъул гӀадамалъияб буго. Дица сабирула ва терминал буго. ГӀадамалъияб гӀахъал гьабила, дица гьеб гӀадамалъияб гӀахъал гьабила.',
          'Стак-трейс, гӀадамалъияб файл, алиби паста гьабила. Дица гьеб гӀадамалъияб гӀахъал гьабила ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Репо ва гӀадамалъияб гӀахъал гьабила - дица гьеб гӀадамалъияб гӀахъал гьабила, патч гьабила, ва файл гӀадамалъияб гӀахъал гьабила.',
          'Опечатка, сегфолт, гӀадамалъияб архитектура - ключи дица гьабила. Дица гӀадамалъияб тестул гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      philosopher: {
        headlines: [
          'Код гьабизе - гӀадамалъияб гӀахъал гьабизе буго. АйтӀа.',
          'Мигьалъул курсор, гӀадамалъияб гӀахъал гьабила',
          'Цо гӀадамалъияб суалалъул гӀадамалъияб гӀахъал гьабила',
          'Код гӀадамалъияб гӀахъал гьабила, гӀоде айтӀа',
          'ГӀадамалъияб репо гӀадамалъияб гӀахъал гьабила'
        ],
        bodies: [
          'МичӀи гӀадамалъияб гӀахъал гьабила? Гьеб гӀадамалъияб гӀахъал гьабила, дица гьеб гӀадамалъияб гӀахъал гьабила, гьеб гӀадамалъияб гӀахъал гьабила, ва гьеб гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Гьеб гӀадамалъияб гӀахъал гьабила; дица гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила - ва патч гьабила.',
          'МичӀи гӀадамалъияб гӀахъал гьабила, яги гӀадамалъияб гӀахъал гьабила? Дица гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва тестул гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Дица гьеб гӀадамалъияб гӀахъал гьабила, тестул гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, яги гӀадамалъияб гӀахъал гьабила. Дица гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репо гӀадамалъияб гӀахъал гьабизе гӀадамалъияб буго',
          'OpenAmer гӀадамалъияб гӀахъал гьабила, аррр',
          'МичӀи гӀадамалъияб гӀахъал гьабила, капитан?',
          'Якоря гӀадамалъияб гӀахъал гьабила, клавиатура гӀадамалъияб буго',
          'Йо хо! ГӀадамалъияб гӀахъал гьабила'
        ],
        bodies: [
          'ГӀадамалъияб гӀахъал гьабила - гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, яги гӀадамалъияб гӀахъал гьабила - дица гьеб гӀадамалъияб гӀахъал гьабила. Диффул гӀадамалъияб гӀахъал гьабила.',
          'Дица гӀадамалъияб гӀахъал гьабила (код) ва дица гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила (тест), гӀадамалъияб PR гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила яги гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила ва гӀадамалъияб гӀахъал гьабила: гӀадамалъияб тестул гӀадамалъияб гӀахъал гьабила.',
          'АйтӀа мичӀи гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила, аррр.',
          'Дица гӀадамалъияб гӀахъал гьабила, репо гӀадамалъияб гӀахъал гьабила, яги гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила ва гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      shakespeare: {
        headlines: [
          'ГӀадамалъияб гӀахъал гьабила, мичӀи гӀадамалъияб гӀахъал гьабила?',
          'Хьал! OpenAmer гӀадамалъияб гӀахъал гьабила',
          'МичӀи гӀадамалъияб гӀахъал гьабила гьеб репо-лъул?',
          'ГӀадамалъияб гӀахъал гьабила, курсор мигьалъул буго',
          'АйтӀа, дица гӀадамалъияб гӀахъал гьабила'
        ],
        bodies: [
          'АйтӀа гӀадамалъияб гӀахъал гьабила, гӀадамалъияб файл, гӀадамалъияб тест, ва дица гьеб гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила яги гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, тестул гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, дица гӀадамалъияб гӀахъал гьабила, дица гӀадамалъияб гӀахъал гьабила - ва гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      surfer: {
        headlines: [
          'Йо дюд, мичӀи гӀадамалъияб гӀахъал гьабила?',
          'ГӀадамалъияб гӀахъал гьабила, код гьабизе гӀадамалъияб буго',
          'ГӀадамалъияб гӀахъал гьабила',
          'ГӀадамалъияб гӀахъал гьабила, бро',
          'ГӀадамалъияб гӀахъал гьабила, курсор мигьалъул буго'
        ],
        bodies: [
          'Файл, гӀадамалъияб гӀахъал гьабила, гӀадамалъияб стак-трейс - дица гьеб гӀадамалъияб гӀахъал гьабила. ГӀадамалъияб дифф, гӀадамалъияб тест, гӀадамалъияб гӀахъал гьабила.',
          'Репо гӀадамалъияб гӀахъал гьабила яги гӀадамалъияб гӀахъал гьабила. Дица гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила.',
          'АйтӀа гӀадамалъияб гӀахъал гьабила: фича, рефактор, хотфикс. Дица тестул гӀадамалъияб гӀахъал гьабила, патч гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила? ГӀадамалъияб опечатка? ГӀадамалъияб гӀахъал гьабила? ГӀадамалъияб гӀахъал гьабила. Дица код гӀадамалъияб гӀахъал гьабила; нухъ гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила ва гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, тестул гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      teacher: {
        headlines: [
          'Урок гӀадамалъияб гӀахъал гьабила',
          'МичӀи гӀадамалъияб гӀахъал гьабила гьанни?',
          'ГӀадамалъияб гӀахъал гьабизе гӀадамалъияб буго',
          'ГӀадамалъияб суал гӀадамалъияб гӀахъал гьабила',
          'ГӀадамалъияб гӀахъал гьабила гӀадамалъияб гӀахъал гьабила'
        ],
        bodies: [
          'МичӀи файл, концепт, яги гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'Код паста гьабила, гӀадамалъияб гӀахъал гьабила, яги концепт гӀадамалъияб гӀахъал гьабила. Дица гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила. Дица гьеб гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'Дица код гӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.',
          'ГӀадамалъияб гӀахъал гьабила яги гӀадамалъияб гӀахъал гьабила. ГӀадамалъияб гӀахъал гьабила, гӀадамалъияб гӀахъал гьабила, ва гӀадамалъияб гӀахъал гьабила.'
        ]
      },
      technical: {
        headlines: [
          'Шелл гӀадамалъияб гӀахъал гьабила. ГӀадамалъияб гӀахъал гьабила.',
          'Агент loop гӀадамалъияб буго',
          'ГӀадамалъияб гӀахъал гьабизе гӀадамалъияб буго',
          'Stdin гӀадамалъияб гӀахъал гьабила',
          'Инструменты гӀадамалъияб гӀахъал гьабила'
        ],
        bodies: [
          'Репо къалъан, баг къалъан, къалъан къалъан. Tools: fs, git, exec, search, patch, http.',
          'Къалъан къалъан къалъан. Къалъан къалъан къалъан, къалъан къалъан къалъан, къалъан къалъан къалъан.',
          'Къалъан къалъан. Я къалъан къалъан къалъан, къалъан къалъан къалъан. Logs къалъан къалъан; diffs къалъан къалъан.',
          'Қуялъ гьудул чӏал 또는 структурированная командаби. Гьудул гьудул: цӏал -> план -> патч -> тест -> отчет.',
          'файловая система, терминал, git, браузер, поиск. Описать изменения; яс гьудул diff-би ва тест-результати возвращаю.'
        ]
      },
      uwu: {
        headlines: [
          'uwu кумегилъ гьудул!',
          'openamer-сан гьудул гьудул',
          '*гьудул клавиатуралъул гьудул*',
          'гьудул-гьудул гьудул гьудул!',
          'командалъул гьудул!'
        ],
        bodies: [
          'гьудул файл или цель паста гьудул~ яс гьудул, патч ва тест гьудул, diff-алда гьудул лагьалда owo',
          'задача гьудул, гьудул гьудул гьудул~ яс гьудул commit-би ва гьудул refactor-би гьудул, nyuu~',
          'ошибкалъул сообщение гьудул! яс гьудул гьудул, гьудул, ва гьудул тест-suite гьудул owo',
          'repo path или buggo гьудул ва яс гьудул uwu. гьудул код-алда гьудул, гьудул-алда гьудул~',
          'яс тест-би гьудул, файл-би гьудул, ва PR-би гьудул. гьудул чӏал гьудул, гьудул uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Цо цIигIа гIинигIилеб яб?',
        'Цо цIигIа гIинигIилеб яб?',
        'Цо цIигIа OpenAmer гIинигIилеб яб?',
        'Цо цIигIа гIинигIилеб яб?',
        'Цо цIигIа гIинигIилеб яб?'
      ],
      bodies: [
        'ГIинигIилеб гIинигIилеб яб. ГIинигIилеб гIинигIилеб яб.',
        'ГIинигIилеб гIинигIилеб яб. ГIинигIилеб гIинигIилеб яб.',
        'ГIинигIилеб гIинигIилеб яб. ГIинигIилеб гIинигIилеб яб.',
        'ГIинигIилеб гIинигIилеб яб. ГIинигIилеб гIинигIилеб яб.',
        'ГIинигIилеб гIинигIилеб яб. ГIинигIилеб гIинигIилеб яб.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим яб. Цо цIигIа гIинигIилеб яб?',
        'Цо цIигIа ${label} OpenAmer гIинигIилеб яб?',
        '${label} режим хӀадур буго.',
        'Щиб бажаризе кколеб ${label} OpenAmer?',
        'Кинайса байбихьила?'
      ],
      bodies: [
        'Задание, файл яги гьитӀинаб пикру рещтӀе. Дица дур настройка гьабураб гьаракь хӀалтӀизабила ва хӀалтӀи гьаб репозиториялда гӀуцӀун букӀина.',
        'Контекст яги къварилъараб бутӀа бачӀе. Дица дур настройка гьабураб характерде тӀадрухъинабила.',
        'Проблема, файл яги пикру рещтӀе. Дица дур настройка гьабураб персоналносталда рекъон хӀалтӀила.',
        'Задание гьанире те. ХӀалтӀи репозиториялда гӀуцӀун букӀина.',
        'Контекст кье, дица ${label} режималда жаваб кьила.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Блъай',
    agent: 'Агент',
    help: 'Кумек',
    newSession: 'ЦӀияб сессия',
    settings: 'Настройкаби',
    sidebar: 'ГӀаркьалаб панель',
    fileBrowser: 'Файлалъул браузер',
    layoutEditor: 'Макеталъул редактор',
    skills: 'Гьунарзаби',
    cron: 'ХӀадурун кьурал хӀалтӀаби',
    profiles: 'Профилал',
    agents: 'Агентал',
    artifacts: 'Артефактал',
    keybinds: 'Клавиатуралъул къокъаби',
    about: 'OpenAmer хӀакъалъулӀ',
    search: 'Бахъсун',
    language: 'МацӀ',
    theme: 'Тема',
    themeLight: 'ГӀияб',
    themeDark: 'БецӀаб',
    themeSystem: 'Система'
  }
})
