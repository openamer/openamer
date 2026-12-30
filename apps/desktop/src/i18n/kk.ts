import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kk = defineLocale({
  fileMenu: {
    revealFileManager: 'Үлгіші бар папканы ашу',
    revealInSidebar: 'Файл тізбесінде көрсету',
    copyPath: 'Жолды көшіру',
    copyRelativePath: 'Салыстырмалы жолды көшіру',
    rename: 'Қайта атау…',
    delete: 'Жою',
    renameTitle: 'Қайта атау',
    renameLabel: 'Жаңа атау',
    deleteBody: 'Ол Қалдықтарға жіберіледі — оны сол жерден қалпына келтіруге болады.',
    pathCopied: 'Жол көшірілді',
    revealFinder: 'Finder ішінде көрсету',
    revealExplorer: 'File Explorer ішінде көрсету',
    deleteTitle: name => `«${name}» өшіру?`
  },
  boot: {
    ready: 'OpenAmer Desktop дайын',
    steps: {
      connectingGateway: 'Тікелей desktop шлюзіне қосылуда',
      loadingSettings: 'OpenAmer параметрлері жүктелмекде',
      loadingSessions: 'Соңғы сеанстар жүктелмекде',
      startingDesktopConnection: 'Desktop байланысы басталуда',
      startingOpenAmerDesktop: 'OpenAmer Desktop басталуда…'
    },
    errors: {
      backgroundExited: 'OpenAmer фоны процесі аяқталды.',
      backgroundExitedDuringStartup: 'OpenAmer фоны процесі іске қосылу кезінде аяқталды.',
      backendStopped: 'Backend тоқтатылды',
      desktopBootFailed: 'Desktop жүктелмеді',
      gatewayConnectionLost: 'Шлюзбен байланыс жоғалды',
      gatewaySignInRequired: 'Шлюзге кіру қажет',
      ipcBridgeUnavailable: 'Жұмыс үстелі IPC көпірі қолжетімсіз.'
    },
    failure: {
      title: 'OpenAmer іске қосылмады',
      description:
        'Фондық шлюз іске қосылмады. Төмендегі қалпына келтіру қадамдарының біремін қолданыңыз. Мұнда сіздің чаттарыңыз немесе параметрлеріңіз жойылмайды.',
      remoteTitle: 'Қашықтық шлюзге кіру қажет',
      remoteDescription:
        'Қашықтық шлюз сессияңыздың мерзімі аяқталды. Қайта байланысу үшін қайта кіріңіз. Мұнда сіздің чаттарыңыз немесе параметрлеріңіз жойылмайды.',
      retry: 'Қайта көру',
      repairInstall: 'Орнатуды жөндеу',
      useLocalGateway: 'Жергілікті шлюзді пайдалану',
      gatewaySettings: 'Шлюз параметрлері',
      back: 'Артқа',
      openLogs: 'Журналдарды ашу',
      repairHint: 'Жөндеу орнатқышты қайта іске қосады және жаңадан орнатылған құрылғыда бірнеше минут алуы мүмкін.',
      signOutAndSignIn: 'Шығу және кіру',
      remoteFailureHint: 'Шлюз параметрлерінде шлюз URL-ін және кіруді тексеріңіз немесе жергілікті шлюзге ауысыңыз.',
      hideRecentLogs: 'Соңғы журналдарды жасыру',
      showRecentLogs: 'Соңғы журналдарды көрсету',
      signedInTitle: 'Кірілді',
      signedInMessage: 'Қашықтық шлюзге қайта байланысуда…',
      signInIncompleteTitle: 'Кіру аяқталмады',
      signInIncompleteMessage: 'Авторизация аяқталмастан бұрын кіру терезесі жабылды.',
      signInFailed: 'Кіру сәтсіз',
      signInToRemoteGateway: 'Қашықтық шлюзіге кіріңіз',
      identityProvider: 'сіздің аутентификация провайдеріңіз',
      remoteSignInHint: signInLabel =>
        `Сақталған қашықтағы браузер сеансынан шығу, содан кейін ${signInLabel} ашылады. Құмпия шлюзді пайдаланып, қосылған серверге ауысыңыз.`,
      signInWithProvider: provider => `«${provider}» арқылы кіру`
    },
    desktopBootFailedWithMessage: message => `Жұмыс үстелді жүктеу сәтсіз: ${message}`
  },
  common: {
    apply: 'Қолдану',
    back: 'Артқа',
    save: 'Сақтау',
    saving: 'Сақталуда…',
    cancel: 'Болдырмау',
    change: 'Өзгерту',
    choose: 'Таңдау',
    clear: 'Тазалау',
    close: 'Жабу',
    collapse: 'Жию',
    confirm: 'Растау',
    connect: 'Қосу',
    connecting: 'Қосылуда',
    continue: 'Жалғастыру',
    copied: 'Көшірілді',
    copy: 'Көшіру',
    copyFailed: 'Көшіру сәтсіз болды',
    delete: 'Жою',
    docs: 'Құжаттар',
    done: 'Дайын',
    error: 'Қате',
    expand: 'Кеңейту',
    failed: 'Сәтсіз',
    formatJson: 'JSON пішімдеу',
    free: 'Тегін',
    loading: 'Жүктелуде…',
    notSet: 'Орнатылмаған',
    refresh: 'Жаңарту',
    remove: 'Өшіру',
    replace: 'Ауыстыру',
    retry: 'Қайта талап ету',
    run: 'Орындау',
    send: 'Жіберу',
    set: 'Орнату',
    skip: 'Өткізіп жіберу',
    update: 'Жаңарту',
    on: 'Қосулы',
    off: 'Өшірулі',
    tryHint: term => `«${term}» қолданып көріңіз`
  },
  notifications: {
    region: 'Хабарламалар',
    hide: 'Жасыру',
    show: 'Көрсету',
    clearAll: 'Бәрін тазарту',
    dismiss: 'Хабарламаны жою',
    details: 'Мәліметтер',
    copyDetail: 'Мәліметті көшірү',
    copyDetailFailed: 'Хабарлама мәліметтерін көшіру мүмкін болмады',
    backendOutOfDateTitle: 'Артқы жүйе ескірді',
    backendOutOfDateMessage:
      'Сіздің OpenAmer артқы жүйеңіз осы настольдық нұсқадан ескі және дұрыс жұмыс істемеуі мүмкін. Оларды сәйкестендіру үшін жаңартыңыз.',
    installMethodUnsupportedTitle: 'Қолдаусыз орнату әдісі',
    updateOpenAmer: 'OpenAmer жаңарту',
    updateReadyTitle: 'Жаңарту дайын',
    seeWhatsNew: 'Жаңалықтарды көру',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT үшін ELEVENLABS_API_KEY қажет.',
      elevenLabsRejectedKey: 'ElevenLabs API кілтін қабылдамады (401).',
      gatewayAuthFailed: 'Шлюз аутентификациясы сәтсіз болды — `API_SERVER_KEY` параметрін тексеріңіз.',
      methodNotAllowed:
        'Desktop сервері бұл сұранысты қабылдамады (405 Method Not Allowed). OpenAmer Desktop қолданбасын қайта қосыңыз.',
      microphonePermission: 'Микрофонға рұқсат берілмеді.',
      openaiRejectedApiKey: 'OpenAI API кілтін қабылдамады.',
      openaiTtsNeedsKey: 'OpenAI TTS үшін `VOICE_TOOLS_OPENAI_KEY` немесе `OPENAI_API_KEY` қажет.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API кілтін қабылдамады (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Дауыс режимін пайдалану үшін сөйлеуді мәтінге айналдыруды баптаңыз.',
      couldNotStartSession: 'Дауыс сессиясын бастау мүмкін болмады',
      microphoneAccessDenied: 'Микрофонға қолжетімділік берілмеді.',
      microphoneConstraintsUnsupported: 'Бұл құрылғы микрофон шектеулерін қолдамайды.',
      microphoneFailed: 'Микрофон қатесі',
      microphoneInUse: 'Микрофон басқа қолданбамен қолданылуда.',
      microphonePermissionDenied: 'Микрофонға рұқсат берілмеді.',
      microphoneStartFailed: 'Микрофон жазуын бастау мүмкін болмады.',
      microphoneUnsupported: 'Бұл runtime микрофон жазуын қолдамайды.',
      noMicrophone: 'Микрофон табылмады.',
      noSpeechDetected: 'Дауыс анықталмады',
      playbackFailed: 'Дауысты ойнату сәтсіз болды',
      recordingFailed: 'Дауыс жазуы сәтсіз болды',
      transcriptionFailed: 'Дауыс мәтінге айналдырылуы сәтсіз болды',
      transcriptionUnavailable: 'Дауыс транскрипциясы әлі қолжетімсіз.',
      tryRecordingAgain: 'Қайта жазуға тырысыңыз.',
      unavailable: 'Дауыс қолжетімсіз'
    },
    native: {
      approvalTitle: 'Бекіту қажет',
      approveAction: 'Бекіту',
      rejectAction: 'Қабылдамау',
      inputTitle: 'Енгізу қажет',
      inputBody: 'OpenAmer жауабыңызды күтіп отыр.',
      turnDoneTitle: 'OpenAmer аяқталды',
      turnDoneBody: 'Жауап дайын.',
      turnErrorTitle: 'Айналма сәтсіз болды',
      backgroundDoneTitle: 'Фондық тапсырма аяқталды',
      backgroundFailedTitle: 'Фондық тапсырма сәтсіз болды',
      creditsTitle: 'Кредиттер'
    },
    more: count => `Тағы ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} жаңа өзгеріс${count === 1 ? '' : 's'} қолжетімді.`
  },
  titlebar: {
    showSidebar: 'Жағын көрсету',
    search: 'Іздеу',
    searchTitle: 'Сессияларды, көріністерді және әрекеттерді іздеу',
    swapSidebarSides: 'Жағтардың орнын ауыстыру',
    swapSidebarSidesTitle: 'Сессиялар мен файл шолғышы жақтарын ауыстыру',
    hideRightSidebar: 'Оң жағын жасыру',
    showRightSidebar: 'Оң жағын көрсету',
    muteHaptics: 'Тактильді кері байланысты өшіру',
    unmuteHaptics: 'Тактильді кері байланысты қосу',
    openSettings: 'Параметрлерді ашу',
    openStarmap: 'Жад графигін ашу',
    openKeybinds: 'Пернелер',
    layoutEditor: 'Жетістіру редакторы',
    layoutEditorTitle: 'Жетістіру редакторы — ⌘-click жетістіруді қалпына келтіреді',
    hideSidebar: 'Бүйір панельді жасыру',
    minimize: 'Кішірейту',
    maximize: 'Үлкейту',
    closeWindow: 'Жабу'
  },
  keybinds: {
    title: 'Пернелер',
    search: 'Пернелерді іздеу…',
    rebind: 'Қайта беру',
    reset: 'Әдепкіге қайтару',
    resetAll: 'Барлығын қалпына келтіру',
    pressKey: 'Пернені басыңыз…',
    set: 'жинақ',
    categories: {
      composer: 'Композитор',
      profiles: 'Профильдер',
      session: 'Сеанс',
      navigation: 'Навигация',
      view: 'Көрініс'
    },
    actions: {
      'keybinds.openPanel': 'Пернетақталық басқарулықтарды ашу',
      'nav.commandPalette': 'Пәнде команда панелін ашу',
      'nav.commandCenter': 'Пәнде орталықты ашу',
      'nav.settings': 'Пәнде баптауларды ашу',
      'nav.profiles': 'Профильдерді ашу',
      'nav.skills': 'Дағдыларды ашу',
      'nav.messaging': 'Хабарламаларды ашу',
      'nav.artifacts': 'Артефакттарды ашу',
      'nav.cron': 'Жоспарланған тапсырмаларды ашу',
      'nav.agents': 'Агенттерді ашу',
      'session.new': 'Жаңа сеанс',
      'session.newTab': 'Жаңа сеанс вкладкасы',
      'session.newWindow': 'Жаңа терезе',
      'session.next': 'Келесі сеанс',
      'view.showTerminal': 'Терминалды ауыстырып қосу',
      'view.newTerminal': 'Жаңа терминал',
      'view.nextTerminal': 'Келесі терминал',
      'view.prevTerminal': 'Алдыңғы терминал',
      'view.closeTerminal': 'Терминалды жабу',
      'view.terminalSelection': 'Терминал таңдауын редакторға жіберу',
      'view.closeTab': 'Қойынды жабу',
      'view.reopenTab': 'Жабылған қойынды қайта ашу',
      'view.flipPanes': 'Бүйірлік панельдің жағын ауыстыру',
      'appearance.toggleMode': 'Ашық / күңгірт режимді ауыстыру',
      'profile.default': 'Әдепкі профильге ауысу',
      'profile.switch.1': '1-профильге ауысу',
      'profile.switch.2': '2-профильге ауысу',
      'profile.switch.3': '3-профильге ауысу',
      'profile.switch.4': '4-профильге ауысу',
      'profile.switch.5': '5-профильге ауысу',
      'profile.switch.6': '6-профильге ауысу',
      'profile.switch.7': '7-профильге ауысу',
      'profile.switch.8': '8-профильге ауысу',
      'profile.switch.9': '9-профильге ауысу',
      'session.prev': 'Алдыңғы сеанс',
      'session.slot.1': '1-сеансқа өту',
      'session.slot.2': '2-сеансқа өту',
      'session.slot.3': '3-сеансқа өту',
      'session.slot.4': '4-сеансқа өту',
      'session.slot.5': '5-сеансқа өту',
      'session.slot.6': '6-сеансқа өту',
      'session.slot.7': '7-сеансқа өту',
      'session.slot.8': '8-сеансқа өту',
      'session.slot.9': '9-сеансқа өту',
      'session.focusSearch': 'Сеанстарды іздеу',
      'session.togglePin': 'Ағымдағы сеансты бекіту / бекітуден алу',
      'workspace.newWorktree': 'Жаңа жұмыс ағашы',
      'composer.focus': 'Жазу өрісіне бағыттау',
      'composer.modelPicker': 'Модель таңдаушыны ашу',
      'composer.voice': 'Дауыстық диалогты бастау / тоқтату',
      'view.toggleSidebar': 'Сеансттар бүйірігін көрсету / жасыру',
      'view.toggleRightSidebar': 'Файл шолғышын көрсету / жасыру',
      'view.toggleReview': 'Қарау панелін көрсету / жасыру',
      'view.showFiles': 'Файл шолғышын көрсету',
      'profile.switch.10': '10-профильге ауысу',
      'profile.switch.11': '11-профильге ауысу',
      'profile.switch.12': '12-профильге ауысу',
      'profile.switch.13': '13-профильге ауысу',
      'profile.switch.14': '14-профильге ауысу',
      'profile.switch.15': '15-профильге ауысу',
      'profile.switch.16': '16-профильге ауысу',
      'profile.switch.17': '17-профильге ауысу',
      'profile.switch.18': '18-профильге ауысу',
      'profile.next': 'Келесі профильге ауысу',
      'profile.prev': 'Алдыңғы профильге ауысу',
      'profile.toggleAll': 'Барлық профильдер көрінісін ауыстыру',
      'profile.create': 'Профиль жасау',
      'composer.send': 'Хабарлама жіберу',
      'composer.newline': 'Жаңа жол қосу',
      'composer.steer': 'Жүріп жатқан кезеңді бағыттау',
      'composer.queue': 'Хабарламаны кезекке қою',
      'composer.sendQueued': 'Келесі кезектелген кезеңді жіберу',
      'composer.mention': 'Файлдар, папкалар, URL сілтемелер',
      'composer.slash': '/ командалары панелі',
      'composer.help': 'Жылдам көмек',
      'composer.history': 'Поповерді / тарихты айналдыру',
      'composer.cancel': 'Поповерді жабу · орындауды тоқтату'
    },
    subtitle: open => `Қысқаша жолды басып, оны қайта тағайындаңыз · ${open} осы панельді қайта ашады.`,
    conflictWith: label => `«${label}»-ге де тағайындалды`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредиттері бітті',
    fallbackMessage: 'Есепшізіңізде кредиттер бітті. Жалғастыру үшін кредит қосыңыз.',
    openBilling: 'Төлемді ашу',
    addCredits: 'Кредит қосу',
    dismiss: 'Жою',
    titleProvider: provider => `Кредиттер жетпейді — ${provider}`
  },
  language: {
    label: 'Тіл',
    description: 'Десктоп интерфейсі үшін тілді таңдаңыз.',
    saving: 'Тіл сақталуда…',
    saveError: 'Тілді жаңарту сәтсіз болды',
    switchTo: 'Тілді ауыстыру',
    searchPlaceholder: 'Тілдерді іздеу…',
    noResults: 'Тілдер табылмады'
  },
  settings: {
    closeSettings: 'Параметрлерді жабу',
    exportConfig: 'Конфигурацияны экспорттау',
    importConfig: 'Конфигурацияны импорттау',
    resetToDefaults: 'Әдепкі параметрлерге қайтару',
    resetConfirm: 'Барлық параметрлер OpenAmer әдепкі параметрлеріне қайтарылсын ба?',
    exportFailed: 'Экспорт сәтсіз болды',
    resetFailed: 'Қайтару сәтсіз болды',
    nav: {
      providers: 'Провайдерлер',
      providerAccounts: 'Есептер',
      providerApiKeys: 'API кілттері',
      providerCustomEndpoints: 'Арнайы соңық нүктелер',
      gateway: 'Қақта',
      apiKeys: 'Құралдар мен кілттер',
      keybinds: 'Пернетақта жылдам пернелері',
      keysTools: 'Құралдар',
      keysSettings: 'Параметрлер',
      archivedChats: 'Мұрағатталған чаттар',
      about: 'Қолданба туралы',
      billing: 'Төлемдер',
      notifications: 'Хабарландырулар',
      plugins: 'Плагиндер',
      mcp: 'MCP',
      groups: {
        chat: 'Чат және жауаптар',
        connect: 'Рұқсат және кілттер',
        behavior: 'Мінез-құлық',
        surface: 'Интерфейс',
        system: 'Жүйе'
      },
      appearanceViews: {
        display: 'Көрсетілім',
        language: 'Тіл',
        pet: 'Серіктес',
        theme: 'Тақырып'
      },
      modelViews: {
        main: 'Негізгі модель',
        fallback: 'Қосалқы модельдер',
        auxiliary: 'Көмекші модельдер',
        subagents: 'Ішкі агенттер',
        moa: 'Агенттер қоспасы'
      }
    },
    plugins: {
      title: 'Компьютерлік плагиндер',
      blurb:
        'Осы қолданбаға жүктелген UI кеңейтулері — жинаққа кіріктізілген немесе desktop-plugins папкасына салынған (OpenAmer жазғандарды қоса). Өшіру плагинді бірден жүктеуден алып тастайды және қайта іске қосулардан кейін де сақталады.',
      openFolder: 'Плагиндер папкасын ашу',
      rescan: 'Қайта сканерлеу',
      reveal: 'Файл менеджерінде көрсету',
      enable: 'Қосу',
      disable: 'Өшіру',
      failed: 'Сәтсіз',
      empty: 'Desktop қосымшалары әлі орнатылмаған.',
      kinds: {
        bundled: 'қосарша қамтылған',
        disk: 'дискте сақталған',
        runtime: 'жүмыс уақыты'
      },
      count: n => `${n} орнатылды`,
      manage: 'Агент плагиндерін басқару'
    },
    notifications: {
      title: 'Хабарландырулар',
      intro:
        'Қолданбадағы хабарландырулардан бөлек, жүйелік desktop хабарландырулары. Олар құрылғыға жергілікті — әр компьютер өз баптамаларын сақтайды.',
      enableAll: 'Хабарландыруларды қосу',
      enableAllDesc: 'Басқару қосқышы. Оны өшірсеңіз, төмендегі барлық хабарландырулар дымыстайды.',
      focusedHint: 'Аяқтау хабарландырулары OpenAmer фондық режимде болғанда ғана жіберіледі.',
      kinds: {
        approval: {
          label: 'Мақұлдау қажет',
          description: 'Бір команда сіздің оны мақұлдауыңызды немесе қабылдамауыңызды күтіп отыр.'
        },
        input: {
          label: 'Енгізу қажет',
          description: 'OpenAmer сұрақ қойды немесе пароль не құпия мәтін сұрады.'
        },
        turnDone: {
          label: 'Жауап дайын',
          description: 'OpenAmer фондық режимде болған кезде бір кезең аяқталды.'
        },
        turnError: {
          label: 'Кезең сәтсіз аяқталды',
          description: 'Кезең қатемен аяқталды.'
        },
        backgroundDone: {
          label: 'Фондық тапсырма аяқталды',
          description: 'Фондық режимде іске қосылған терминал командасы аяқталды.'
        },
        credits: {
          label: 'Кредит туралы хабарландырулар',
          description: 'Кредитке қолжетімділік тоқтатылды немесе қалпына келтірілді.'
        }
      },
      test: 'Сынақ хабарламасын жіберу',
      testTitle: 'OpenAmer',
      testBody: 'Хабарламалар жұмыс істейді.',
      testSent:
        'Сынақ жіберілді. Ештеңе пайда болмаса, жүйеңіздің хабарлама рұқсаттарын және Focus/Үзідің режимін тексеріңіз.',
      testUnsupported: 'Бұл жүйе түпнұсқа хабарламаларды қолдамайды.',
      completionSoundTitle: 'Аяқтау дыбысы',
      completionSoundDesc: 'Агент кезеңі аяқталғанда ойналады. Дайын дыбыс таңдап, осында тыңдаңыз.',
      completionSoundPreview: 'Тыңдау'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Сыртқы көрініс',
      workspace: 'Жұмыс кеңістігі',
      safety: 'Қауіпсіздік',
      memory: 'Жад және контекст',
      voice: 'Дауыс',
      advanced: 'Қосымша'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop туралы',
      config: 'Параметрлерді іздеу...',
      gateway: 'Шлюз байланысуы...',
      keys: 'API кілттерін іздеу...',
      mcp: 'MCP серверлерін іздеу...',
      sessions: 'Мұрағатталған сессияларды іздеу...'
    },
    appearance: {
      embedsTitle: 'Тікелей ендктер',
      embedsDesc:
        'Байытық қараулар үшіншіл сайттардан жүктеледі (YouTube, X, …). Әрбірін рұқсат бергенше «Сұрау» бос орын көрсетеді; «Әрқашан» оларды автоматты жүктейді; «Өшірулі» жай сілтемелерді қалдырады.',
      embedsAsk: 'Сұрау',
      embedsAlways: 'Әрқашан',
      embedsOff: 'Өшірулі',
      product: 'Өнім',
      productDesc: 'Адамға түсінікті құрал әрекеттері қысқа мазмұнмен.',
      technical: 'Техникалық',
      technicalDesc: 'Құралдың бастапқы аргументтері/нәтижелері және төменгі деңгейдегі мәліметтерді қосу.',
      themeTitle: 'Тақырып',
      themeDesc: 'Тек жұмыс үстелі палитралары. Таңдалған режим оның үстіне қолданылады.',
      installTitle: 'VS Code-тан орнату',
      installDesc:
        'Marketplace кеңейтуінің id-сін (мыс. dracula-theme.theme-dracula) жабықтап, оның түс тақырыбын жұмыс үстелі палитрасына айналдырыңыз.',
      installButton: 'Орнату',
      installing: 'Орнатылуда…',
      installError: 'Тақырыпты орната алмады.',
      removeTheme: 'Тақырыпты жою',
      importedBadge: 'Импортталды',
      pet: {
        title: 'Үй жануары',
        intro:
          'Қолданба үстінде қалқып жүретін анимациялық petdex маскотын енгізіңіз, ол OpenAmer әрекетіне қарай өзгереді — құралдар орындалу кезінде жүгіреді, сәттілікте тойлайды, қателерде көңілсізденеді.',
        restartHint:
          'Үй жануарларына жылдам қайта қосылу қажет — қолданылып жатқан қолданба бұл мүмкіндік қосылғаннан бұрын басталған. OpenAmer-ді жабып, қайта ашыңыз, содан кейін осында қайтарыңыз.',
        on: 'Қосулы',
        off: 'Өшірулі',
        scaleTitle: 'Өлшемі',
        scaleDesc: 'Қалқып жүретін маскотты өлшемін өзгертіңіз. Бұл барлық жерде бірден қолданылады.',
        roamTitle: 'Еркін жүру',
        roamDesc: 'Үй жануары бос кезде терезені өзі бойлап жүреді.',
        chooseTitle: 'Үй жануарын таңдаңыз',
        chooseDesc: 'Таңдалған үй жануары қажет болса орнатылады және белсендіріледі.',
        searchPlaceholder: 'Үй жануарларын іздеу…',
        unreachable: 'petdex галереясына қолжетімді жоқ. Байланысты тексеріп, бұл бетті қайта ашыңыз.',
        installedTag: 'орнатылды',
        generatedTag: 'Жасалды',
        deleteBody: 'Бұл үй жануарын біржолды жояды — оны қайта орнату мүмкін емес.',
        deleteConfirm: 'Жою',
        renameTitle: 'Үй жануарын қайта атау',
        renamePlaceholder: 'Үй жануарыңызға ат беріңіз',
        renameSave: 'Сақтау',
        noneAvailable: 'Осы қаста қосуға болатын үй жануарлары жоқ.',
        noMatch: query => `«${query}»-ге сәйкес үй жануарлары жоқ.`,
        countCapped: (cap, total) => `${cap} / ${total} көрсетілуде — шектеу үшін жазыңыз.`,
        count: n => `${n} үй жануары${n === 1 ? '' : 's'}.`,
        uninstall: name => `«${name}» орнатуды алып тастаңыз`,
        delete: name => `«${name}» өшіру`,
        deleteTitle: name => `«${name}» өшіру?`,
        rename: name => `«${name}» атауын өзгерту`,
        exportPet: name => `${name} экспорттау`,
        adoptFailed: slug => `«${slug}» қабылданбады`,
        uninstallFailed: slug => `«${slug}» орнатуды алып тастау мүмкін емес`,
        renameFailed: slug => `«${slug}» атауын өзгерту мүмкін емес`,
        exportFailed: slug => `«${slug}» экспорттау мүмкін емес`,
        turnOnFailed: 'Петті қосу мүмкін болмады.',
        turnOffFailed: 'Петті өшіру мүмкін болмады.'
      },
      title: 'Сыртқы түр',
      intro:
        'Бұлар тек жұмыс үстеліне арналған көрсету параметрлері. Режим жарқықтықты басқарады; тақырып екпін түсі палитрасын және чат бетінің стильін басқарады.',
      colorMode: 'Түс режимі',
      colorModeDesc: 'Бекітілген режимді таңдаңыз немесе OpenAmer жүйе параметріңізді ұстануына рұқсат етіңіз.',
      toolViewTitle: 'Құрал шақыруын көрсету',
      toolViewDesc: 'Product шикі құрал жүктемелерін жасырса, Technical толық кіріс/шығысты көрсетеді.',
      uiScaleTitle: 'UI масштабы',
      uiScaleDesc: (percent: number) =>
        `Текст пен басқару элементтерін бүкіл қолданба бойынша масштабтайды. Cmd/Ctrl +, - және 0 да жұмыс істейді. Қазіргі: ${percent}%.`,
      translucencyTitle: 'Терезе мөлдірлігі',
      translucencyDesc: 'Бүкіл терезе арқылы жұмыс үстеліңізді көріңіз. Тек macOS және Windows.',
      backdropTitle: 'Чат фоны',
      backdropDesc: 'Әңгіме артындағы бозарған мүсін бейнесі.',
      embedsReset: (count: number) => `${count} рұқсатын қалпына келтіру ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `«${profile}» профиліне сақталды — әр профиль өз тақырыбын сақтайды.`,
      installPlaceholder: 'баспагер.кеңейтім',
      installed: name => `«${name}» орнатылды.`,
      themeDescriptions: {
        cyberpunk: 'Қара түстегі неон жасыл — матрица терминалы',
        ember: 'Жылы қызыл мен қола — ұстахана атмосферасы',
        midnight: 'Қою көк-күлгін, салқын акценттермен',
        mono: 'Таза сұр реңк — минималды және назарлы',
        openamer: 'Шыны нейтралдар OpenAmer көк акценттерімен',
        'openamer-2026':
          'Бейтарас сұр түстер, қараға жақын әрекет түймелері, пил түріндегі жазу жолағы — 2026 жылғы стандарт',
        slate: 'Салқын көк-сұр — бағдарламашыға арналған тақырып',
        'openamer-2027': 'Қабатталған қағаз кенеп, обсидиан қараңғылығы, бір көк сигнал — 2027 жылғы стандарт'
      },
      themeSearchPlaceholder: 'Тақырыптарыңызды немесе VS Code Marketplace-ті іздеңіз…',
      themeMarketplaceTag: 'VS Code Marketplace-тен'
    },
    config: {
      none: 'Жоқ',
      noneParen: '(жоқ)',
      builtinOnly: 'Тек кіріктірілген',
      notSet: 'Орнатылмаған',
      commaSeparated: 'Үтінмен бөлінген мәндер',
      loading: 'OpenAmer конфигурациясы жүктелуде...',
      emptyTitle: 'Конфигурациялауға негіз жоқ',
      emptyDesc: 'Бұл бөлімде реттелетін параметрлер жоқ.',
      failedLoad: 'Параметрлерді жүктеу кезінде қате шықты',
      autosaveFailed: 'Автоматты сақтау кезінде қате шықты',
      imported: 'Конфигурация импортталды',
      invalidJson: 'Жарамсыз конфигурация JSON',
      keepAwakeTitle: 'Компьютерді ұйықтамау',
      keepAwakeDesc:
        'Ұзақ немесе түнде болатын жұмыстар үзілмеуі үшін осы компьютерді ұйықтамауға тырыңыз. Экран әлі де күңгірттенуі мүмкін.'
    },
    credentials: {
      pasteKey: 'Кілтті қою',
      optional: 'Қосымша',
      enterValueFirst: 'Алдымен мән енгізіңіз.',
      couldNotSave: 'Дәйінсілді сақтау мүмкін болмады.',
      remove: 'Жою',
      getKey: 'Кілт алу',
      saving: 'Сақтау',
      pasteLabelKey: label => `«${label}» кілтін кірістіру`
    },
    envActions: {
      credentialActions: 'Тіркелу деректері бойынша әрекеттер',
      manageInKeys: 'API кілттерінде басқару',
      docs: 'Құжаттар',
      hideValue: 'Мәнді жасыру',
      revealValue: 'Мәнді көрсету',
      replace: 'Ауыстыру',
      set: 'Орнату',
      clear: 'Тазарту',
      actionsFor: label => `«${label}» үшін әрекеттер`
    },
    gateway: {
      loading: 'Шлюз параметрлері жүктелуде...',
      unavailableTitle: 'Шлюз параметрлері қолжетімсіз',
      unavailableDesc: 'Desktop IPC көпірі шлюз параметрлерін ұсынбайды.',
      title: 'Шлюзге қосылу',
      envOverride: 'env артылымдығы',
      intro:
        'OpenAmer Desktop әдепкі бойынша өз жергілікті шлюзін іске қосады. Осы қолданбаның басқа машинада немесе сенімді прокси артында жұмыс істейтін OpenAmer серверін басқару қажет болса, қашық шлюзді пайдаланыңыз. Оған арнайы қашық хост беру үшін төмендегі профильді таңдаңыз.',
      appliesTo: 'Қолданылады',
      allProfiles: 'Барлық профильдер',
      defaultConnection: 'Өз артылымдығы жоқ әрбір профиль үшін әдепкі қосылу.',
      envOverrideTitle: 'Осы Desktop сессиясын қоршайтын ортаның айнымалылары басқаруда.',
      envOverrideDesc:
        'Төмендегі сақталған параметрді пайдалану үшін OPENAMER_DESKTOP_REMOTE_URL және OPENAMER_DESKTOP_REMOTE_TOKEN айнымалыларын алып тастаңыз.',
      modeTitle: 'Байланыс режимі',
      localTitle: 'Жергілікті шлюз',
      localDesc: 'localhost ішінде жеке OpenAmer серверін бастаңыз. Бұл әдепкі және офлайн жұмыс істейді.',
      inheritTitle: 'Әдепкі шлюзді пайдаланыңыз',
      inheritDesc: 'Осы профильдің ерекшелігін алып тастап, әдепкі байланысты пайдаланыңыз.',
      remoteTitle: 'Бөлек шлюз',
      remoteDesc: 'Осы десктоп қабығын бөлек OpenAmer серверіне қосыңыз.',
      remoteAuthHint:
        'Жарнамаланған шлюздер OAuth немесе пайдаланушы атауы мен парольді пайдаланады; өз серверіңізде орнатылған шлюздер сессиялық токенді пайдалануы мүмкін.',
      cloudDesc: 'OpenAmer Cloud-ке бір рет кіріп, аккаунтыңыздағы агенттерден таңдаңыз — URL қоюға тура келмейді.',
      cloudSignIn: 'OpenAmer Cloud-ке кіріңіз',
      cloudSignedIn: 'OpenAmer Cloud-ке кірдіңіз',
      cloudNeedsSignIn: 'Аккаунтыңыздағы агенттерді табу үшін OpenAmer Cloud-ке кіріңіз.',
      cloudSignedInDesc: 'Сіз кірдіңіз. Төмендегі агентті таңдаңыз; сессия автоматты жаңартылады.',
      cloudAgentsTitle: 'Агенттеріңіз',
      cloudOrgPickerTitle: 'Ұйым таңдаңыз',
      cloudOrgSelect: 'Таңдау',
      cloudOrgChange: 'Ұйімді өзгерту',
      cloudLoadingAgents: 'Агенттеріңіз жүктелуде…',
      cloudNoAgents: {
        before: 'Бұл аккаунтта агенттер табылмады. Оны',
        linkText: 'OpenAmer порталында',
        after: ', содан кейін жаңартыңыз.'
      },
      cloudRefresh: 'Жаңарту',
      cloudConnect: 'Қосылу',
      cloudConnecting: 'Қосылуда…',
      cloudDiscoverFailed: 'OpenAmer Cloud агенттеріңізді жүктеу мүмкін болмады',
      cloudConnectFailed: 'Осы агентке қосылу мүмкін болмады',
      cloudSignInFailed: 'OpenAmer Cloud жүйесіне кіру сәтсіз аяқталды',
      cloudSignedOutTitle: 'OpenAmer Cloud жүйесінен шықтыңыз',
      cloudSignedOutMessage: 'OpenAmer Cloud сессиясы тазартылды.',
      cloudConnectedTitle: 'Қосылды',
      cloudConnectedPill: 'Қосылды',
      cloudAgentProvisioning: 'Қамтамасыздандырылуда…',
      remoteUrlTitle: 'Қашықтанғы URL',
      remoteUrlDesc: 'Қашықтанғы дашбордтың негізгі URL-і. Жол префикстері қолдаулы, мысалы /openamer.',
      probing: 'Бұл шлюздің қалай аутентификацияланатыны тексерілуде…',
      probeError:
        'Бұл шлюзге әзірге жете алмадыңыз. URL-ді тексеріңіз — ол жауап бергеннен кейін аутентификация әдісі көрінеді.',
      signedIn: 'Кірдіңіз',
      signIn: 'Кіру',
      signOut: 'Шығу',
      authTitle: 'Аутентификация',
      authSignedInPassword:
        'Бұл шлюз пайдаланушы аты мен парольді пайдаланады. Сіз кірдіңіз; сеанс автоматты жаңартылады.',
      authSignedInOauth: 'Бұл шлюз OAuth пайдаланады. Сіз кірдіңіз; сеанс автоматты жаңартылады.',
      authNeedsPassword:
        'Бұл шлюз пайдаланушы аты мен парольді пайдаланады. Осы десктоп қолданбасына рұқсат беру үшін кіріңіз.',
      tokenTitle: 'Сеанс токені',
      tokenDesc:
        'REST және WebSocket қолжетімділігі үшін пайдаланылатын панель сеанс токені. Сақталған токенді сақтау үшін бос қалдырыңыз.',
      savedToken: 'сақталған',
      pasteSessionToken: 'Сеанс токенін қойыңыз',
      testRemote: 'Қашықтанды сынақ',
      saveForRestart: 'Келесі қайта іске қосуға сақтау',
      saveAndReconnect: 'Сақтап, қайта қосылу',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Файл менеджерінде `desktop.log` файлын көрсетіңіз — шлюз басталмаған кезде пайдалы болады.',
      openLogs: 'Журналдарды ашу',
      incompleteTitle: 'Қашықтанған шлюз толық емес',
      incompleteSignIn: 'Қашықтанған режимге өтуден бұрын қашықтанған URL енгізіп, кіріңіз.',
      incompleteToken: 'Қашықтанған режимге өтуден бұрын қашықтанған URL мен сеанс токенін енгізіңіз.',
      incompleteSignInTest: 'Сынақтан бұрын қашықтанған URL енгізіп, кіріңіз.',
      incompleteTokenTest: 'Сынақтан бұрын қашықтанған URL мен сеанс токенін енгізіңіз.',
      enterUrlFirst: 'Алдымен қашықтанғы URL енгізіңіз.',
      restartingTitle: 'Шлюз қосылысы қайта басталуда',
      savedTitle: 'Шлюз параметрлері сақталды',
      restartingMessage: 'OpenAmer Desktop сақталған параметрлерді пайдаланып қайта қосылады — қабық ашық қалады.',
      savedMessage: 'Келесі қайта іске қосуға сақталды.',
      reachableTitle: 'Қашықтанғы шлюз қолжетімді',
      signedOutTitle: 'Жүйеден шықты',
      signedOutMessage: 'Қашықтанғы шлюз сессиясы тазартылды.',
      failedLoad: 'Шлюз параметрлерін жүктеу мүмкін болмады',
      signInFailed: 'Кіру сәтсіз болды',
      signOutFailed: 'Шығу сәтсіз болды',
      testFailed: 'Қашықтанғы шлюз сынағы сәтсіз болды',
      applyFailed: 'Шлюз параметрлерін қолдану мүмкін болмады',
      saveFailed: 'Шлюз параметрлерін сақтау мүмкін болмады',
      sshTitle: 'SSH арқылы қосылу',
      sshDesc:
        'OpenAmer қашықтан SSH арқылы іске қосылып, осы қолданбаға туннель арқылы жеткізіледі — ештеңе бастауға немесе өзіңізді ашуға керек жоқ. Хостқа кілт негізіндегі SSH қолжетімділігі қажет.',
      sshTrustHint: 'Бірінші ұсынылған хост кілті сенімді және бекітілген; кейінгі өзгерістер қабылданбайды.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host немесе ~/.ssh/config ішіндегі хост алиасы.',
      sshHostPick: 'Хост таңдаңыз…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config ішіндегі хост псевдонимі немесе енгізу үшін «Арнайы»',
      sshHostCustom: 'Арнайы (қолмен енгізу)…',
      sshUserTitle: 'Пайдаланушы',
      sshUserDesc: 'Бос = ~/.ssh/config немесе ағымдағы пайдаланушы.',
      sshUserPlaceholder: '~/.ssh/config ішінен',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Бос = 22 немесе ~/.ssh/config порты.',
      sshKeyTitle: 'Идентификация файлы',
      sshKeyDesc: 'Жеке кілт жолы. Бос = ssh-agent немесе ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer жолы (міндетті емес)',
      sshOpenAmerPathDesc: 'Remote openamer бинарлық файлының толық жолы. Бос = автоматты анықтау.',
      sshOpenAmerPathPlaceholder: 'автоматты анықтау',
      sshTestConnection: 'SSH сынау',
      sshConnect: 'Қосылу',
      sshButtonsHint: 'Сақтау келесі іске қосуда қолданылады. Қосылу қазір қайта қосылады.',
      sshIncompleteHost: 'Қосылу алдында SSH хостын енгізіңіз.',
      sshErrUnreachable: 'SSH арқылы осы хостқа қол жеткізу мүмкін болмады. Хостты, портты және желіні тексеріңіз.',
      sshErrAuth:
        'SSH аутентификациясы сәтсіз болды. Кілтіңізді ssh-agent ішіне жүктеңіз (ssh-add) немесе ~/.ssh/config ішінде IdentityFile параметрін орнатыңыз — OpenAmer ssh қолмен емес, автоматты режимде іске қосады.',
      sshErrHostKey:
        'Соңғы қосылудан бері хост кілті ӨЗГЕРДІ. Бұл күтілгенін тексеріңіз, содан кейін ssh-keygen -R <host> командасын орындап, қайта қосылыңыз.',
      sshErrNotInstalled:
        'OpenAmer шолғыш құрылғыда орнытылмаған. Оны сол жерде орнатыңыз (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) немесе OpenAmer жолын орнатыңыз.',
      sshErrPlatform:
        'Қолдаусыз шолғыш платформа. OpenAmer Desktop SSH режимі Linux, macOS және Windows шолғыш құрылғыларын қолдайды.',
      sshErrTimeout: 'SSH байланысының уақыты азады. Құрылғы жетімсіз немесе ұйықтаулы болуы мүмкін.',
      sshErrUpdateRequired: 'Desktop SSH арқылы қосылудан бұрын шолғыш құрылғыда OpenAmer бағдарламасын жаңартыңыз.',
      sshErrUnknown: 'SSH байланысы сәтсіз болды.',
      profileConnection: profile =>
        `«${profile}» белсенді профиль болғанда ғана қолданылады. Қалпына келтіру үшін "Қолдану" таңдаңыз.`,
      cloudTitle: 'OpenAmer Бұлт',
      cloudSignInTitle: 'OpenAmer Бұлт',
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `«${name}»-ге қосылды.`,
      cloudStatusLabel: status => `Күй: ${status}`,
      signInWith: provider => `«${provider}» арқылы кіру`,
      authNeedsOauth: provider =>
        `Бұл шлюз OAuth пайдаланады. Бұл жұмыс үстел қосымшасын рұқсат ету үшін «${provider}» арқылы кіріңіз.`,
      existingToken: value => `Бар болып тұрған токен ${value}`,
      connectedTo: (baseUrl, version) => `«${baseUrl}${version ? ` · OpenAmer ${version}` : ''}»-ге қосылды`,
      sshReachable: (host, platform) => `Қол жетімді: ${host} (${platform}) — OpenAmer табылды`
    },
    keys: {
      loading: 'API кілттері мен еліпхали анықтамалары жүктелуде...',
      failedLoad: 'API кілттерін жүктеу сәтсіз болды',
      empty: 'Бұл санатта әлі ештеңе бапталмаған.'
    },
    mcp: {
      loading: 'MCP серверлері жүктелуде...',
      failedLoad: 'MCP конфигурациясын жүктеу сәтсіз болды',
      nameRequiredTitle: 'Атауы міндетті',
      nameRequiredMessage: 'Осы MCP серверіне конфигурация кілтін беріңіз.',
      objectRequired: 'Сервер конфигурациясы JSON объектісі болуы керек',
      invalidJson: 'Жарамсыз MCP JSON',
      saveFailed: 'Сақтау сәтсіз болды',
      removeFailed: 'Жою сәтсіз болды',
      gatewayUnavailableTitle: 'Шлюз қолжетімсіз',
      gatewayUnavailableMessage: 'MCP қайта жүктелгеннен кейін шлюзды қайта қосыңыз.',
      reloadedTitle: 'MCP құралдары қайта жүктелді',
      reloadedMessage: 'Жаңа құрал схемалары жаңа диалогтарға қолданылады.',
      reloadFailed: 'MCP қайта жүктелмеді',
      savedTitle: 'MCP сервері сақталды',
      newServer: 'Жаңа сервер',
      reload: 'MCP қайта жүктеу',
      reloading: 'Қайта жүктелуде...',
      emptyTitle: 'MCP серверлері жоқ',
      emptyDesc: 'MCP құралдарын қолжетімді ету үшін stdio немесе HTTP сервер қосыңыз.',
      disabled: 'өшірулі',
      editServer: 'Серверді өңдеу',
      name: 'Атауы',
      serverJson: 'Сервер JSON',
      remove: 'Жою',
      saveServer: 'Серверді сақтау',
      test: 'Байланысты тексеру',
      testing: 'Тексерілуде...',
      testFailed: 'Байланыс сәтсіз',
      tabServers: 'Серверлер',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогы жүктелуде...',
      catalogLoadFailed: 'MCP каталогын жүктеу сәтсіз аяқталды',
      catalogEmpty: 'Каталог жазбалары жоқ.',
      catalogInstalled: 'Орнатылған',
      catalogEnabled: 'Қосулы',
      catalogNeedsInstall: 'Құру қажет',
      catalogInstall: 'Орнату',
      catalogInstalling: 'Орнатылуда...',
      catalogEnvRequired: 'Орнату алдында міндетті мәндерді толтырыңыз.',
      statusConnecting: 'Қосылуда…',
      statusNeedsAuth: 'Аутентификация қажет',
      statusError: 'Қате',
      statusOff: 'Жабық',
      allServers: 'Барлық серверлер',
      authenticatedTitle: 'Аутентификацияланған',
      waitingForBrowser: 'Браузер күтілуде…',
      authenticate: 'Аутентификация',
      unsavedConnect: 'Сақталмаған — қосылу үшін mcp.json сақтаңыз.',
      noOutput: 'Нәтиже әлі жоқ.',
      savedMessage: name => `${name} MCP қайта жүктелгеннен кейін қолданылады.`,
      testOk: count => `Қосылды — ${count} құрал${count === 1 ? '' : 's'} қолжетімді`,
      enableServer: name => `«${name}» іске қосу`,
      disableServer: name => `«${name}» сөндіру`,
      serverEnabled: name => `${name} қосылды — жаңа сеанстарға қолданылады.`,
      serverDisabled: name => `${name} өшірілді — жаңа сеанстарға қолданылады.`,
      toggleFailed: name => `«${name}» ауыстыру сәтсіз`,
      catalogInstallStarted: name => `«${name}» орнату... аяқталғаннан кейін жаңа сеанстарға қолданылады.`,
      catalogInstallFailed: name => `«${name}» орнату сәтсіз`,
      catalogEnvPrompt: name => `${name} үшін тіркелгі деректері қажет`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} қосулы`,
      authenticatedMessage: (server, count) => `${server}: ${count} құрал`,
      enableTool: tool => `«${tool}» іске қосу`,
      disableTool: tool => `«${tool}» сөндіру`
    },
    model: {
      loading: 'Модель конфигурациясы жүктелуде...',
      appliesDesc:
        'Жаңа сессияларға қолданылады. Белсенді чатты ауыстыру үшін хабар жазу жолындағы модель таңдағышын пайдаланыңыз.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Қолданылуда...',
      defaultsLabel: 'Әдепкі параметрлер',
      reasoning: 'Ойлау',
      reasoningOff: 'Өшірулген',
      defaultsFailed: 'Модель әдепкі параметрлерін сақтау сәтсіз болды',
      auxiliaryTitle: 'Көмекші модельдер',
      resetAllToMain: 'Барлығын негізгіге қайта орнату',
      auxiliaryDesc:
        'Көмекші тапсырмалар әдепкі бойынша негізгі модельде орындалады. Кез келген тапсырмаға арнайы модель тағайындау арқылы баптауды өзгертуге болады.',
      setToMain: 'Негізгіге орнату',
      change: 'Өзгерту',
      autoUseMain: 'автоматты · негізгі модельді пайдалану',
      providerDefault: '(провайдер әдепкісі)',
      fallbackAdd: 'Резервтік модель қосу',
      fallbackEmpty: 'Резервтік модельдер жоқ — әдепкі модель сәтсіз болмағанша пайдаланылады.',
      notInCatalog: 'осы провайдердің модель тізіміне кірмейді — шақырулар резервтік модельге ауысуы мүмкін.',
      tasks: {
        vision: {
          label: 'Көру',
          hint: 'Суретті талдау'
        },
        web_extract: {
          label: 'Веб-деректерді алу',
          hint: 'Бетті қысқарту'
        },
        compression: {
          label: 'Сығымдау',
          hint: 'Контекстті қысқарту'
        },
        skills_hub: {
          label: 'Дағдылықтар орталығы',
          hint: 'Дағдылықтарды іздеу'
        },
        approval: {
          label: 'Мақұлдау',
          hint: 'Ақылды автоматты мақұлдау'
        },
        mcp: {
          hint: 'MCP құралдарын бағыттау',
          label: 'MCP'
        },
        title_generation: {
          label: 'Тақырып жасау',
          hint: 'Сессия тақырыптары'
        },
        curator: {
          label: 'Куратор',
          hint: 'Дағдылықты пайдалануды шолу'
        }
      },
      moaDesc:
        'Mixture of Agents провайдері астында модельдер ретінде көрінетін ат берілген пресеттерді баптаңыз. Агрегатор — әрекет ететін модель: ол құрал циклінің әрбір қадамын орындайды, ал жүгіру құнының басым бөлігі оның провайдеріне есептелген.',
      staleAux: (count, names, provider) =>
        `${count} қосымша тапсырма${count === 1 ? '' : 's'} (${names}) әлі де негізгі моделіңізде емес, ${provider} жүйесінде орындалады.`,
      otherProviders: 'басқа провайдерлер',
      setDefault: 'Әдепкі етіп орнату',
      addPreset: 'Пресет қосу',
      addReference: 'Анықтамалық модель қосу',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Есепті қосамыз',
      haveApiKey: 'Оның орнына API кілт бар ма?',
      intro:
        'Жазылыммен кіріңіз — көшірілетін API кілті жоқ. OpenAmer браузердегі кіру процедурасын қолданба ішінде орындайды.',
      connected: 'Қосылды',
      collapse: 'Жию',
      connectAnother: 'Тағы қызмет көрсетушіні қосу',
      otherProviders: 'Басқа қызмет көрсетушілер',
      disconnect: 'Ажырату',
      disconnectInTerminal: 'Бөлу (терминалда жою командасын іске қосады)',
      removedTitle: 'Аккаунт жойылды',
      noProviderKeys: 'Провайдерлердің API кілттері қолжетімсіз.',
      searchKeys: 'Провайдерлерді іздеу…',
      noKeysMatch: 'Провайдерлер сіздің іздеуіңізге сәйкес келмеді.',
      localEndpoint: {
        title: 'Жергілікті / өз endpoint',
        description:
          'OpenAmer-ды кез келген OpenAI-мен үйлесімді endpoint-ке бағыттаңыз (Zyphra, vLLM, llama.cpp, Ollama, т.б.).'
      },
      loading: 'Провайдерлер жүктелгенде...',
      removeConfirm: provider => `«${provider}» өшіру?`,
      removeExternalGeneric: provider =>
        `${provider} өзінің CLI интерфейсі арқылы басқарылады — оны сол жерден жойыңыз.`,
      removeKeyManaged: provider => `${provider} API кілті арқылы бапталған. Оны API кілттері бөлімінен жойыңыз.`,
      removeTerminalConfirm: (provider, command) =>
        `«${provider}» ажырату? Бұл терминалда "${command}" іске қосылады, құпия сөзді тазарту үшін.`,
      removeTerminalRunning: provider => `«${provider}» ажырату терминалда орындалып жатыр…`,
      removedMessage: provider => `${provider} жойылды.`,
      failedRemove: provider => `«${provider}» өшіру мүмкін емес`
    },
    sessions: {
      loading: 'Мұрағатталған сессиялар жүктелгенде…',
      archivedTitle: 'Мұрағатталған сессиялар',
      archivedIntro:
        'Мұрағатталған чаттар бүйірдегі тақтадан жасырын, бірақ барлық хабарламалары сақталады. Чатты мұрағаттау үшін бүйірдегі чатты Ctrl/⌘-click арқылы басыңыз.',
      emptyArchivedTitle: 'Мұрағатталғандар жоқ',
      emptyArchivedDesc: 'Чатты осында жасыру үшін мұрағаттаңыз.',
      unarchive: 'Мұрағаттан шығару',
      deletePermanently: 'Мәңгілікке жою',
      restored: 'Қалпына келтірілді',
      autoArchiveTitle: 'Ескі чаттарды автоматты мұрағаттау',
      autoArchiveDesc:
        'Ұзақ уақыт бойы пайдаланбаған чаттарды автоматты мұрағаттаңыз. Бекітілген чаттар ешқашан мұрағатталмайды және ештеңе жойылмайды — мұрағатталған чаттар тек осынша ауысады.',
      autoArchiveDaysLabel: 'Мұрағаттау кейін',
      autoArchiveDaysUnit: 'белсенсіздік күндері',
      autoArchiveFailed: 'Автоматты архивтеуді жаңарту мүмкін болмады',
      defaultDirTitle: 'Әдепкі жоба каталогы',
      defaultDirDesc:
        'Жаңа сеанстар басқа каталог таңдалмағанша осы қалтадан басталады. Үй каталогын пайдалану үшін оны орнынан қалдырыңыз.',
      defaultDirUpdated: 'Әдепкі жоба каталогы жаңартылды — өзгеріс қолданылуы үшін жаңа чатты бастаңыз (Ctrl/⌘+N)',
      change: 'Өзгерту',
      choose: 'Таңдау',
      clear: 'Тазарту',
      notSet: 'Орнатылмаған',
      failedLoad: 'Архивтелген сеанстарды жүктеу мүмкін болмады',
      unarchiveFailed: 'Архивтен шығару сәтсіз болды',
      deleteFailed: 'Жою сәтсіз болды',
      updateDirFailed: 'Әдепкі каталогты жаңарту мүмкін болмады',
      clearDirFailed: 'Әдепкі каталогты тазарту мүмкін болмады',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `«${title}»-ді мәңгілік өшіру? Бұл әрекет қайтымсыз.`,
      defaultsTo: label => `Қалыпты ${label}.`
    },
    toolsets: {
      loadingConfig: 'Баптамалар жүктелуде',
      savedTitle: 'Деректер сақталды',
      removedTitle: 'Деректер жойылды',
      set: 'Орнату',
      notSet: 'Орнатылмаған',
      selectedTitle: 'Провайдер таңдалды',
      failedLoad: 'Құрал баптамаларын жүктеу мүмкін болмады',
      noProviderOptions:
        'Бұл құралдар жиынында провайдер параметрлері жоқ — оны қосыңыз, ол қазіргі ортаңызбен жұмыс істейді.',
      noProviders: 'Қазір бұл құралдар жиыны үшін провайдерлер қолжетімсіз.',
      ready: 'Дайын',
      needsSignIn: 'Кіру қажет',
      needsSetup: 'Баптау қажет',
      openamerIncluded: 'OpenAmer жазылымымен қамтылған — белсендіру үшін OpenAmer порталына кіріңіз.',
      openamerAuthNeededTitle: 'OpenAmer порталына кіріңіз',
      openamerAuthSignIn: 'Кіру',
      openamerAuthDoneTitle: 'OpenAmer порталы қосылды',
      openamerAuthDoneMessage: 'Сіздің жазылым серверлеріңіз енді белсенді.',
      openamerAuthFailed: 'OpenAmer порталына кіру аяқталмады',
      noApiKeyRequired: 'API кілті қажет емес.',
      postSetupInstalledHint: 'Орнатылды. Бірдеңі бұзылған жағдайда ғана баптауды қайта орындаңыз.',
      postSetupRun: 'Баптауды орындау',
      postSetupRerun: 'Баптауды қайта орындау',
      postSetupInstalled: 'Орнатылды',
      postSetupRunning: 'Орнатылуда…',
      postSetupStarting: 'Басталуда…',
      postSetupCompleteTitle: 'Баптау аяқталды',
      postSetupErrorTitle: 'Баптау қателермен аяқталды',
      webCapabilityUnset: 'Орнатылмаған',
      webUseForSearch: 'Іздеу үшін пайдаланыңыз',
      webUseForExtract: 'Алып шығару үшін пайдаланыңыз',
      webUsedForSearch: 'Іздеу сервері',
      webUsedForExtract: 'Алып шығару сервері',
      loadingModels: 'Модель каталогы жүктелүде...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Қолданылуда',
      modelDefault: 'Әдепкі',
      modelInactiveHint: 'Моделін өзгерту үшін алдымен осы серверді таңдаңыз.',
      modelSelectedTitle: 'Модель таңдалды',
      terminalBackend: {
        sectionTitle: 'Орындау сервері',
        loading: 'Орындау серверлері тексерілуде…',
        failedLoad: 'Терминал серверлерін жүктеу мүмкін болмады',
        ready: 'Дайын',
        needsSetup: 'Баптау қажет',
        unavailable: 'Қолжетімсіз',
        inUse: 'Қолданылуда',
        selectedTitle: 'Сервер таңдалды',
        needsSetupHint: 'Осы серверді қазір таңдауға болады — баптау аяқталғанға дейін командалар орындалмайды.',
        selectedMessage: backend =>
          `Терминал пәрмендері енді ${backend} арқылы орындалады. Жаңа сеанстарға қолданылады.`,
        failedSelect: backend => `${backend} таңдау мүмкін болмады`
      },
      savedMessage: key => `${key} жаңартылды.`,
      removedMessage: key => `${key} жойылды.`,
      failedSave: key => `«${key}» сақтау сәтсіз`,
      failedRemove: key => `«${key}» өшіру сәтсіз`,
      failedReveal: key => `«${key}» ашу сәтсіз`,
      removeConfirm: key => `«${key}»-ді .env-дан өшіру?`,
      selectedMessage: provider => `${provider} енді белсенді.`,
      failedSelect: provider => `«${provider}» таңдау сәтсіз`,
      openamerAuthNeededMessage: provider =>
        `${provider} сақталды, бірақ OpenAmer порталына кірмейінше белсендірілмейді.`,
      postSetupHint: step =>
        `Бұл сервер бір рет орнатуды қажет етеді (${step}). Бұл машинада орындалады — бірнеше минутты қажет етуі мүмкін.`,
      postSetupCompleteMessage: step => `${step} орнатылды.`,
      postSetupErrorMessage: step => `«${step}» журналын тексеріңіз.`,
      postSetupFailed: step => `«${step}» орнатуын іске қосу сәтсіз`,
      webSearchActive: backend => `Іздеу: ${backend}`,
      webExtractActive: backend => `Шығару: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) =>
        `Енді ${provider} вебтегі ${capability} әрекетін орындайды.`,
      failedSelectCapability: provider => `${provider} орнатылмады`,
      modelCount: count => `${count} моделі${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} жаңа сеанстарға қолданылады.`,
      failedSelectModel: model => `${model} таңдалмады`
    },
    modeOptions: {
      light: {
        label: 'Жарық',
        description: 'Жарқын жұмыс үстелі беттері'
      },
      dark: {
        label: 'Қараңғы',
        description: 'Жарқырауы аз жұмыс кеңістігі'
      },
      system: {
        label: 'Жүйе',
        description: 'ОЖ сыртқы түрін ұстану'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Жұмыс үстелі',
      version: value => `Нұсқа ${value}`,
      versionUnavailable: 'Нұсқа қолжетімсіз',
      updates: 'Жаңартулар',
      checkNow: 'Қазір тексеру',
      checking: 'Тексерілуде…',
      seeWhatsNew: 'Жаңалықтарды көру',
      updateNow: 'Қазір жаңарту',
      releaseNotes: 'Шығарылым жазбалары',
      onLatest: 'Сізде ең соңғы нұсқа бар.',
      installing: 'Жаңарту қазір орнатылуда.',
      cantUpdate: 'Бұл нұсқа өзін қолданба ішінен жаңарта алмайды.',
      cantReach: 'Жаңарту серверіне қол жеткізе алмадық.',
      tapCheck: 'Жаңартуларды іздеу үшін «Қазір тексеру» түймесін басыңыз.',
      updateReady: count => `Жаңа жаңарту дайын (${count} өзгеріс${count === 1 ? '' : 's'} қамтылған).`,
      lastChecked: age => `Соңғы тексеру ${age}`,
      justNowSuffix: '· жаңа ғана',
      automaticUpdates: 'Автоматты жаңартулар',
      automaticUpdatesDesc:
        'OpenAmer жаңартуларды автоматты түрде фондық режимде тексереді және біреуі дайын болғанда сізге хабарлайды.',
      branchCommit: (branch, commit) => `Бірлік ${branch} · Тапсырыс ${commit}`,
      never: 'ешқашан',
      justNow: 'жаңа ғана',
      minAgo: count => `${count} мин бұрын`,
      hoursAgo: count => `${count} сағат бұрын`,
      daysAgo: count => `${count} күн бұрын`
    },
    customEndpoints: {
      title: 'Реттелген шеткі нүктелер',
      delete: 'Шеткі нүктені жою',
      emptyTitle: 'Реттелген шеткі нүктелер жоқ',
      emptyDesc: 'Төменде OpenAI үйлесімді шеткі нүкте қосыңыз.',
      providerId: 'Провайдер ID',
      endpointUrl: 'Шеткі нүкте URL',
      defaultModel: 'Әдепкі модель',
      apiKey: 'API кілті',
      useForNewChats: 'Жаңа чаттар үшін қолдану',
      discover: 'Модельдерді шолу',
      newEndpoint: 'Жаңа эндпоинт'
    },
    computerUse: {
      checking: 'Компьютерді пайдалану күйі тексерілуде…',
      installHint: 'Осы машинаны басқару үшін төменде cua-driver бэкендін орнатыңыз.',
      screenRecording: 'Экранды жазу',
      driverHealth: 'Драйвер күйі',
      ready: 'Компьютерді пайдалану дайын. Агенттен қолданбаның скриншотын алып, түрлі жерлерді басуын сұраңыз.'
    },
    uninstall: {
      dangerZone: 'Қауіпті аймақ',
      confirm: 'Жоюды растау',
      action: 'OpenAmer-ді жою',
      guiTitle: 'Тек Chat GUI-ді жою',
      guiDesc: 'Осы жұмыс үстелі қолданбасын жойыңыз. OpenAmer агенті, конфигурацияңыз және чаттарыңыз сақталады.',
      guiConsequence: 'жұмыс үстеліндегі Chat GUI (осы қолданба және оның деректері)',
      liteTitle: 'GUI + агентті жою, деректерімді сақтау',
      liteDesc:
        'Қолданба мен OpenAmer агентін жойыңыз, бірақ болашақта қайта орнату үшін конфигурацияны, чаттарды және құпияларды сақтаңыз.',
      liteConsequence: 'Chat GUI және OpenAmer агенті (конфигурация, чаттар және құпиялар сақталады)',
      fullTitle: 'Барлығын жою',
      fullDesc:
        'Қолданбаны, агентті және барлық пайдаланушы деректерін жойыңыз - конфигурация, чаттар, жоспарланған тапсырмалар, құпиялар, журналдар.',
      fullConsequence:
        'БАРЛЫҒЫ - Chat GUI, OpenAmer агенті және барлық конфигурацияңыз, чаттарыңыз, құпияларыңыз және журналдарыңыз'
    },
    billingUi: {
      threshold: 'Шекті мән',
      thresholdAria: 'Автоматты толықтыру шегі',
      reloadTo: 'Қайта толықтыру деңгейі',
      reloadToAria: 'Автоматты толықтырудың мақсатты мөлшері',
      turnOffQuestion: 'Автоматты толықтыруды өшіру керек пе?',
      turnOff: 'Өшіру',
      disable: 'Өшіру',
      openVerification: 'Верификация бетін ашу',
      dismiss: 'Жабу',
      waiting: 'Верификация сілтемесін күту…',
      verifyToContinue: 'Жалғастыру үшін верификациялаңыз',
      openPortal: 'Порталды ашу',
      currentPlan: 'Ағымдағы жоспар',
      scheduled: 'Жоспарланған',
      downgrade: 'Төмендету',
      backToBilling: 'Төлемдерге оралу',
      plans: 'Жоспарлар',
      noPlans: 'Қазір ауысуға қолжетімді жоспарлар жоқ.',
      tryAgain: 'Қайталап көріңіз'
    },
    memoryProvider: {
      loadFailed: error => `Жады провайдерінің параметрлері жүктелмеді: ${error}`,
      retry: 'Қайталау',
      loading: 'Жады провайдерінің параметрлері жүктелуде...',
      settingsTitle: label => `${label} параметрлері`,
      pillSet: label => `${label} орнатылған`,
      pillUnset: label => `${label} орнатылмаған`,
      fullConfig: 'Толық конфигурация…'
    }
  },
  skills: {
    tabSkills: 'Дағлыстар',
    tabToolsets: 'Құралдар',
    tabHub: 'Hub-ты шолу',
    all: 'Барлығы',
    searchSkills: 'Дағлыстарды іздеу...',
    searchToolsets: 'Құралдарды іздеу...',
    refresh: 'Дағлыстарды жаңарту',
    refreshing: 'Дағлыстар жаңартылуда',
    loading: 'Мүмкіндіктер жүктелүде...',
    noSkillsTitle: 'Дағлыстар табылмады',
    noSkillsDesc: 'Кеңірек іздеңіз немесе басқа категорияны таңдаңыз.',
    noToolsetsTitle: 'Құралдар топтары табылмады',
    noToolsetsDesc: 'Кеңірек іздеу сұрағын қолданыңыз.',
    noDescription: 'Сипаттама жоқ.',
    configured: 'Бапталған',
    needsKeys: 'Кілттер қажет',
    visionModelHint:
      'Көру мүмкіндігі қосымша модел конфигурацияңызды пайдаланады — суретті қолдайтын модел сол жерде таңдалады, әр жетушіге бөлек емес.',
    visionModelLink: 'Модельді Баптаулар → Модельдер бөлімінде таңдаңыз',
    skillsLoadFailed: 'Дағлыстарды жүктеу кезінде қате шықты',
    toolsetsRefreshFailed: 'Құралдар топтамасы жаңартылмады',
    skillEnabled: 'Дағылық қосылды',
    skillDisabled: 'Дағылық өшірілді',
    toolsetEnabled: 'Құралдар топтамасы қосылды',
    toolsetDisabled: 'Құралдар топтамасы өшірілді',
    sortMostUsed: 'Ең көп қолданылған',
    sortMostUsedDesc: '↓ Ең көп қолданылған',
    sortLeastUsedAsc: '↑ Ең аз қолданылған',
    enableAll: 'Барлығын қосу',
    disableAll: 'Барлығын өшіру',
    disableUnused: 'Қолданылмағандарды өшіру',
    bulkNoChange: 'Өзгертуге арқасы жоқ.',
    provenance: {
      agent: 'Үйренілген',
      bundled: 'Кіріктірілген',
      hub: 'Орталық'
    },
    changesApplyNewSessions: 'Өзгертулер жаңа сеанстарға қолданылады.',
    skillUpdated: 'Дағылық жаңартылды',
    edit: 'Өңдеу',
    archive: 'Архивтеу',
    skillArchivedTitle: 'Дағым мұраға сақталды',
    skillArchivedMessage: 'openamer curator restore арқылы қалпына келтіріледі.',
    hub: {
      searchPlaceholder: 'Дағымдер қоймасын іздеңіз',
      search: 'Іздеу',
      searching: 'Іздеуде...',
      connectingHubs: 'Дағымдер қоймаларына қосылуда...',
      connectedHubs: 'Қосылған қоймалар:',
      featured: 'Ерекше дағымдер',
      landingHint:
        'Ресми индекс, GitHub және қоғамдық дереккөздерден орнатылатын дағымдерді көру үшін қойманы іздеңіз.',
      noResults: 'Қоймада сәйкес дағымдер табылмады.',
      installed: 'Орнатылды',
      install: 'Орнату',
      installing: 'Орнатылуда...',
      uninstall: 'Жою',
      uninstalling: 'Жоюда...',
      updateAll: 'Орнатылғанды жаңарту',
      updating: 'Жаңартылуда...',
      preview: 'Қарау',
      scan: 'Тексеру',
      scanning: 'Тексеруде...',
      close: 'Жабу',
      files: 'Файлдар',
      noReadme: 'Бұл дағдырымның SKILL.md алдын көрінісі жоқ.',
      trust: {
        builtin: 'Кіріктірілген',
        trusted: 'Сенімді',
        community: 'Қауымдастық'
      },
      verdictSafe: 'Қауіпсіз',
      verdictCaution: 'Сақ болыңыз',
      verdictDangerous: 'Қауіпті',
      policyAllow: 'Орнатуға рұқсат етілген',
      policyAsk: 'Орнату алдында тексеріңіз',
      policyBlock: 'Саясат бойынша орнатуға тыйым салынды',
      noFindings: 'Қауіпсіздік мәселелері жоқ.',
      updateStarted: 'Орнатылған дағдырымдар жаңартылуда...',
      actionFailed: 'Дағдырым әрекеті орындалмады',
      actionLog: 'Әрекет журналы',
      loadFailed: 'Дағдырым орталығын жүктеу сәтсіз болды',
      previewFailed: 'Дағдырымның алдын көрінісі жүктелмеді',
      scanFailed: 'Қауіпсіздік сканерлеуі сәтсіз болды',
      searchFailed: 'Орталықтан іздеу сәтсіз болды',
      resultCount: (count, ms) => `${count} нәтиже${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Күту уақыты аяқталды: ${sources}`,
      findings: count => `${count} тұжырым${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} орнатылуда...`,
      uninstallStarted: name => `${name} жойылуда...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} құралдар жиыны қосулы`,
    configureToolset: label => `${label} баптау`,
    toggleToolset: label => `${label} құралдар жиынын қосу не өшіру`,
    appliesToNewSessions: name => `${name} жаңа сеанстарға қолданылады.`,
    failedToUpdate: name => `${name} жаңарту мүмкін болмады`,
    sortAlpha: 'А–Я',
    bulkUpdated: count => `Жаңа сеанстар үшін ${count} ${count === 1 ? 'item' : 'items'} жаңартылды.`,
    usageCount: count => `${count} рет қолданылды`,
    emptyNoneFound: noun => `${noun} табылмады`,
    emptyNothingMatches: query => `«${query}» сұрауына ештеңе сәйкес келмейді.`,
    emptyNoneAvailable: noun => `Әзірге ${noun} жоқ.`,
    tabPlugins: 'Плагиндер',
    searchPlugins: 'Плагиндерді іздеу...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагиндер табылмады',
    pluginsEmptyDesc:
      'Жоғарыдағы Git репозиторийінен біреуін орнатыңыз — агент плагиндері қосылғанға дейін белсенді болмайды.',
    pluginsNoMatch: 'Іздеу бойынша ешқандай плагин сәйкес келмеді',
    pluginsLoadFailed: 'Плагиндерді жүктеу мүмкін болмады',
    pluginsInstall: 'Орнату',
    pluginsInstallOk: name => `\`${name}\` плагині орнатылды`,
    pluginsInstallFailed: 'Орнату сәтсіз аяқталды',
    pluginsInstallPlaceholder: 'иесі/репо немесе https://github.com/иесі/репо',
    pluginsRescan: 'Қайта сканерлеу',
    pluginsRescanFailed: 'Қайта сканерлеу сәтсіз аяқталды',
    pluginsStatusDisabled: 'өшірілген',
    pluginsStatusEnabled: 'қосылған',
    pluginsSearchFailed: 'GitHub іздеуі сәтсіз аяқталды',
    pluginsDiscoverAction: query => `GitHub-тан \`${query}\` іздеу`,
    pluginsDiscoverResults: (n, query) => `${n} "${query}" үшін openamer-plugin тегімен белгіленген репозиторийлер`,
    pluginsDiscoverEmpty: query =>
      `GitHub-та \`${query}\` бойынша ештеңе жоқ — іздеу тек openamer-plugin тақырыбы бар репозиторийлерді табады, ал авторизацияланбаған GitHub іздеуі шектелген. Оның орнына жоғарыға нақты иесі/репо жазыңыз.`,
    pluginsStatusInactive: 'белсенсіз',
    pluginsToggleFailed: 'Плагин күйін өзгерту мүмкін болмады'
  },
  starmap: {
    title: 'Естелік графигі',
    close: 'Естелік графигін жабу',
    refresh: 'Жаңарту',
    memory: 'Естелік',
    filterAll: 'Барлығы',
    filterUsed: 'Пайдаланылған',
    filterLearned: 'Үйренілген',
    viewGraph: 'График',
    loadFailed: 'Естелік графигін жүктеу мүмкін болмады',
    loading: 'Жүктелуде…',
    emptyTitle: 'Әзірге үйренілген нәрсе жоқ',
    emptyDesc: 'OpenAmer сіздің жұмысыңыз үшін дағдылар мен естеліктер құрастырған сайын, олар осында пайда болады.',
    share: 'Картаны бөлісу',
    shareHint:
      'Осы картаны бөлісу үшін кодты көшіріңіз немесе жүктеу үшін кодты қойыңыз. Ол тек жазылуын қамтиды, естелік немесе дағды мәтініңізді емес.',
    shareTitle: 'Картаны импорттау / экспорттау',
    sharePlaceholder: 'Карта кодын қойыңыз…',
    copy: 'Карта кодын көшіру',
    copied: 'Көшірілді!',
    importMap: 'Картаны импорттау',
    importBtn: 'Жүктеу',
    importEmpty: 'Карта кодын енгізу арқылы жүктеңіз.',
    importedBadge: 'Импортталған карта',
    resetToMine: 'Менің картамқа оралу',
    subtitle: (nodes, clusters) => `${nodes} дағды, ${clusters} санат бойынша`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} бар карта жүктелді.`
  },
  agents: {
    close: 'Агенттерді жабу',
    title: 'Ағашты іске қосу',
    subtitle: 'Ағымдағы кезеңдегі белсенді қосымша агенттердің әрекеті.',
    emptyTitle: 'Белсенді қосымша агенттер жоқ',
    emptyDesc: 'Кезең жұмысты тапсырғанда, бала агенттер өздерінің прогрессін осында көрсетеді.',
    running: 'Жүріп тұр',
    failed: 'Сәтсіз аяқталды',
    done: 'Аяқталды',
    streaming: 'Тасымалдалуда',
    files: 'Файлдар',
    ageNow: 'қазір',
    moreFiles: count => `Тағы +${count} файл`,
    delegation: index => `Тапсыру ${index}`,
    workers: count => `${count} орындаушы`,
    workersActive: count => `${count} белсенді`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} белсенді`,
    failedCount: count => `${count} сәтсіз`,
    toolsCount: count => `${count} құрал`,
    filesCount: count => `${count} файл`,
    updatedAgo: age => `${age} жаңартылды`,
    ageSeconds: seconds => `${seconds} сек бұрын`,
    ageMinutes: minutes => `${minutes} мин бұрын`,
    ageHours: hours => `${hours} сағ бұрын`,
    ageDays: days => `${days} күн бұрын`,
    durationSeconds: seconds => `${seconds} сек`,
    durationMinutes: (minutes, seconds) => `${minutes} мин ${seconds} сек`,
    tokens: value => `${value} токен`
  },
  commandCenter: {
    close: 'Команда орталығын жабу',
    paletteTitle: 'Команда панелі',
    back: 'Артқа',
    searchPlaceholder: 'Сессияларды, көріністерді және әрекеттерді іздеңіз',
    goTo: 'Өту',
    goToSession: 'Сессияға өту',
    branches: 'Тармақтар',
    commands: 'Командалар',
    commandCenter: 'Команда орталығы',
    appearance: 'Көрініс',
    settings: 'Параметрлер',
    changeTheme: 'Тақырыпты өзгерту',
    changeColorMode: 'Түс режимін өзгерту…',
    pets: {
      title: 'Үй жануарлары',
      placeholder: 'Үй жануарларын іздеу…',
      loading: 'Petdex галереясы жүктелуде…',
      error: 'Petdex галереясына қолжетімсіз болды.',
      staleBackend:
        'Үй жануарларын пайдалану үшін OpenAmer бағдарламасын қайта қосыңыз — серверлік жағы осы мүмкіндіктен бұрын жасалған.',
      empty: 'Сәйкес келетін үй жануарлары жоқ.',
      turnOff: 'Өшіру',
      turnOn: 'Қосу',
      installed: 'Орнатылды',
      generatedTag: 'Жасалды',
      adoptFailed: 'Бұл үй жануарын иемдену мүмкін болмады.',
      toggleFailed: 'Үй жануарын қосу немесе өшіру мүмкін болмады.',
      noneAvailable: 'Үй жануарлары жоқ — орнату үшін төменнен біреуін таңдаңыз.'
    },
    generatePet: {
      title: 'Үй жануарын жасаңыз',
      placeholder: 'Жасалатын үй жануарын сипаттаңыз…',
      promptHint: 'Сипаттама жазып, төрт нұсқа жасау үшін Enter пернесін басыңыз.',
      readyHint: 'Сипаттамаңыз бойынша төрт нұсқа жасау үшін Enter пернесін басыңыз.',
      generate: 'Жасау',
      generating: 'Жасалуда…',
      retry: 'Қайта көрейік',
      hatch: 'Жаңғырту',
      spawning: 'Пайда бола бастады…',
      hatching: 'Үй жануарыңыз жаңғыртылуда…',
      hatchingSub: 'Оған өмір берілуде…',
      hatched: 'Ол жаңғырды!',
      hatchComposing: 'Бөлшектер жинақталуда…',
      hatchSaving: 'Дайын болуға жақын…',
      namePlaceholder: 'Үй жануарыңызға ат қойыңыз',
      staleBackend: 'Үй жануарларын жасау үшін OpenAmer жаңартыңыз.',
      backgroundHint: 'Бұл терезені жаба аласыз — аяқталғанда OpenAmer хабарлайды.',
      slowProviderHint: 'Бұл бірнеше минут алуы мүмкін',
      remix: 'Қайта өңдеу',
      remixConfirmTitle: 'Осы көріністі қайта өңдейсіз бе?',
      remixConfirmBody:
        'Бұл осыны негіз ретінде пайдаланып жаңа нұсқалар жинағын жасайды. Бұл бірнеше минут алуы мүмкін.',
      genericError: 'Жасау сәтсіз болды — қайта көріңіз немесе ұсыныс таңдаңыз.',
      referenceImageTooLarge: 'Сурет өлшемі тым үлкен. 16 МБ-тан кіші суретті пайдаланыңыз.',
      referenceImageInvalid: 'Анықтама суреті оқылмады. PNG, JPG, WebP немесе GIF қолданыңыз.',
      adopt: 'Қабылдау',
      startOver: 'Басынан бастау',
      hatchRow: (_state, done, total) => `Скетчтеу: ${done} / ${total} фрейм...`
    },
    installTheme: {
      title: 'Тақырыпты орнату…',
      pageTitle: 'Тақырыпты орнату',
      placeholder: 'VS Code Marketplace-те іздеу...',
      loading: 'Marketplace-те іздеу жүріп жатыр...',
      error: 'Marketplace-ке қолжетімді болмады.',
      empty: 'Сәйкес тақырыптар жоқ.',
      install: 'Орнату',
      installing: 'Орнатылуда...',
      installed: 'Орнатылды',
      installs: count => `${count} орнату`
    },
    settingsFields: 'Параметр өрістері',
    mcpServers: 'MCP серверлері',
    archivedChats: 'Мұрағатталған чаттар',
    sections: {
      maintenance: 'Техникалық қызмет көрсету',
      sessions: 'Сеанстар',
      system: 'Жүйе',
      usage: 'Қолданыс'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, сақтық көшірмелер, куратор және жад деректері',
      sessions: 'Сеанстарды іздеу және басқару',
      system: 'Күй, журналдар және жүйе әрекеттері',
      usage: 'Токен, шығын және дағдылар белсенділігі'
    },
    nav: {
      newChat: {
        title: 'Жаңа сеанс',
        detail: 'Жаңа сеанс бастау'
      },
      settings: {
        title: 'Параметрлер',
        detail: 'OpenAmer десктопын баптау'
      },
      skills: {
        title: 'Мүмкіндіктер',
        detail: 'Дағдылар, құралдар және MCP серверлері'
      },
      messaging: {
        title: 'Хабарлама',
        detail: 'Telegram, Slack, Discord және басқаларды баптау'
      },
      artifacts: {
        title: 'Артефакттар',
        detail: 'Жасалған шығармаларды шолу'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сеанстар панелі',
        detail: 'Сеанстарды іздеу, бекіту және басқару'
      },
      system: {
        title: 'Жүйе панелі',
        detail: 'Шлюз күйі, журналдар, қайта іске қосу/жаңарту'
      },
      usage: {
        title: 'Пайдалану панелі',
        detail: 'Токен, шығын және дағдырыс белсенділігі'
      }
    },
    providerNavigate: 'Навигациялау',
    providerSessions: 'Сеанстар',
    refresh: 'Жаңарту',
    refreshing: 'Жаңартылуда...',
    noResults: 'Сәйкес нәтижелер табылмады.',
    pinSession: 'Сеансты бекіту',
    unpinSession: 'Сеансты бекітуден алу',
    exportSession: 'Сеансты экспорттау',
    deleteSession: 'Сеансты жою',
    noSessions: 'Сеанстар әлі жоқ.',
    gatewayRunning: 'Хабарламалау шлюзі жұмыс істеуде',
    gatewayStopped: 'Хабарламалау шлюзі тоқтатылды',
    restartGateway: 'Шлюзді қайта бастау',
    gatewayRestartFailed: 'Шлюзді қайта бастау сәтсіз болды.',
    updateOpenAmer: 'OpenAmer жаңарту',
    actionRunning: 'жұмыс істеуде',
    actionDone: 'аяқталды',
    actionFailed: 'сәтсіз болды',
    actionStartedWaiting: 'Әрекет басталды, күй күтілуде...',
    loadingStatus: 'Күй жүктелуде...',
    recentLogs: 'Соңғы журналдар',
    noLogs: 'Журналдар әлі жүктелмеген.',
    statSessions: 'Сеанстар',
    statApiCalls: 'API шақырулары',
    statTokens: 'Кіретін/шығатын токендер',
    statCost: 'Болжалды шығын',
    loadingUsage: 'Пайдалану жүктелуде...',
    retry: 'Қайталау',
    dailyTokens: 'Күнделікті токендер',
    input: 'кіру',
    output: 'шығу',
    noDailyActivity: 'Күнделікті белсенділік жоқ.',
    topModels: 'Үздік модельдер',
    noModelUsage: 'Модельді қолдану әлі жоқ.',
    topSkills: 'Үздік дағдылар',
    noSkillActivity: 'Дағдылар бойынша белсенділік әлі жоқ.',
    logFile: 'Журнал файлы',
    logLevel: 'Деңгей',
    logSearchPlaceholder: 'Жүзгілеу жолдарын сүзу...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Дәрігерді іске қосу',
      doctorDesc: 'Орнатуды, конфигурацияны және провайдерлерді тексеру',
      securityAudit: 'Қауіпсіздік аудиті',
      securityAuditDesc: 'Конфигурация мен дағдылымдарды қауіпті параметрлерге қарай тексеру',
      backup: 'Сақтық көшірме жасау',
      backupDesc: 'Конфигурацияны, естеліктерді, дағдылымдар мен сеанстарды ZIP форматына сақтау',
      debugShare: 'Жүйе ақауын бөлісу',
      debugShareDesc:
        'Деректері алынған есеп пен журналдарды жүктеп, бөлісуге сілтемелер алу (6 сағаттан кейін өздігінен жойылады)',
      debugShareRunning: 'Жүйе ақауы бойынша есеп жүктелуде...',
      debugShareLinks: 'Бөлісу сілтемелері',
      debugShareFailed: 'Жүйе ақауын бөлісу кезде сәтсіз болды',
      copyLink: 'Сілтемені көшіру',
      linkCopied: 'Сілтеме көшірілді',
      curator: 'Дағдылым күзетшісі',
      curatorDesc: 'Ескірген, агент жасаған дағдылымдарды мұраға сақтайтын фондық шолу',
      curatorPaused: 'Күзетілген',
      curatorActive: 'Белсенді',
      curatorDisabled: 'Өшірілген',
      curatorNeverRan: 'Ешқашан орындалмаған',
      pause: 'Күту',
      resume: 'Жалғастыру',
      runNow: 'Қазір орындау',
      memoryData: 'Жад деректері',
      memoryDataDesc: 'Әр сессияға енгізілетін кіріктірілген жад файлдары',
      builtinMemory: 'кіріктірілген',
      memoryFile: 'Агент жады (MEMORY.md)',
      userFile: 'Пайдаланушы профилі (USER.md)',
      empty: 'бос',
      resetMemory: 'Жадты қалпына келтіру',
      resetUser: 'Профильді қалпына келтіру',
      resetAll: 'Екеуін де қалпына келтіру',
      resetFailed: 'Жадты қалпына келтіру кезінде қате орын алды',
      running: 'Орындалуда...',
      viewLog: 'Әрекет журналы',
      curatorLastRun: when => `Соңғы іске қосу ${when}`,
      memoryProvider: name => `Белсенді провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} жойылсын ба? Бұл әрекетті қайтару мүмкін емес.`,
      resetDone: files => `${files} жойылды.`,
      actionStarted: name => `${name} іске қосылды — журнал бақылануда...`,
      actionFailed: name => `${name} іске қосылмады`
    },
    startInBranch: branch => `${branch} ішіндегі жаңа әңгіме`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Белсенді сеанстар ${count}`,
    days: count => `${count} күн`,
    actualCost: cost => `нақты ${cost}`,
    noUsage: period => `Соңғы ${period} күнде қолданылмаған.`,
    actions: count => `${count} әрекет`
  },
  messaging: {
    search: 'Жазу платформаларын іздеу...',
    loading: 'Жазу платформалары жүктелүде...',
    loadFailed: 'Жазу платформаларын жүктеу кезінде қате орын алды',
    states: {
      connected: 'Қосылды',
      connecting: 'Қосылуда',
      disabled: 'Өшірулі',
      fatal: 'Қате',
      gateway_stopped: 'Хабарлама шлюзі тоқтатылды',
      not_configured: 'Баптау қажет',
      pending_restart: 'Қайта іске қосу қажет',
      retrying: 'Қайта көрінуде',
      startup_failed: 'Іске қосу сәтсіз'
    },
    unknown: 'Белгісіз',
    hintPendingRestart: 'Бұл өзгерісті қолдану үшін шлюзді күй жолағынан қайта іске қосыңыз.',
    hintGatewayStopped: 'Қосылу үшін шлюзді күй жолағынан бастаңыз.',
    credentialsSet: 'Аутентификация деректері орнатылды',
    needsSetup: 'Баптау қажет',
    gatewayStopped: 'Хабарлама шлюзі тоқтатылды',
    getCredentials: 'Аутентификация деректерін алыңыз',
    openSetupGuide: 'Баптау нұсқаулығын ашыңыз',
    required: 'Міндетті',
    recommended: 'Ұсынылады',
    noTokenNeeded:
      'Бұл платформада мұнда токен қажет емес. Жоғарыдағы баптау нұсқаулығын пайдаланып, оны төменде қосыңыз.',
    enabled: 'Қосулы',
    disabled: 'Өшірулі',
    unsavedChanges: 'Сақталмаған өзгерістер',
    saving: 'Сақталуда...',
    saveChanges: 'Өзгерістерді сақтау',
    saved: 'Сақталды',
    replaceValue: 'Ағымдағы мәнді алмастыру',
    openDocs: 'Құжаттарды ашу',
    restartToApply: 'Бұл өзгеріс шлюзды қайта іске қосқаннан кейін қолданысқа енеді.',
    restartToReconnect: 'Жаңа деректер шлюзды қайта іске қосқаннан кейін қолданысқа енеді.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токені',
        help: '@BotFather арқылы бот жасап, ол берген токенді қойыңыз.',
        placeholder: 'Telegram бот токенін қойыңыз'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Рұқсат етілген Telegram пайдаланушы ID-лері',
        help: 'Ұсынылады. @userinfobot қайтаратын үтқрыс арқылы бөлінген сандық ID-лер. Болмаса, кез келген адам ботқа хабарлама жіберіп қояды.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Тек Telegram блоғталған желілерде қажет.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токені',
        help: 'Discord Developer Portal қызметінде қолданба жасап, бот қосып, оның токенін қойыңыз.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Рұқсат етілген Discord пайдаланушы ID-лері',
        help: 'Ұсынылады. Үтқрыс арқылы бөлінген Discord пайдаланушы ID-лері.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Жауап мәнері',
        help: 'бірінші, бәрі немесе өшірулі.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Барлық Discord пайдаланушыларына рұқсат ету',
        help: 'Тек даму. Мән ашық болса, кез келген адам ботқа тікелей хабарлама жіберуі мүмкін.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Басты арна ID-сі',
        help: 'Бот белсенді хабарламаларды жіретін арна (cron нәтижелері, ескертулер).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Басты арнаның атауы',
        help: 'Басты арнаның журналдар мен күйдегі көрінісіндегі көрнекті атауы.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Барлық iMessage пайдаланушыларына рұқсат ету',
        help: 'Мән ашық болса, BlueBubbles рұқсат тізімі өткізіледі.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Барлық Mattermost пайдаланушыларына рұқсат ету'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Басты арна'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Барлық QQ пайдаланушыларына рұқсат ету'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ басты арнасы',
        help: 'Cron жеткізүлеріне арналған әдепкі арна немесе топ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ басты арнасының атауы'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токені',
        help: 'Slack қолданбасын орнатқаннан кейін OAuth & Permissions бөлімінен бот токенін алыңыз.',
        placeholder: 'Slack бот токенін қойыңыз'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack қолданба токені',
        help: 'Socket Mode үшін қолданылатын қолданба деңгейіндегі токен',
        placeholder: 'Slack қолданба токенін қойыңыз'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Рұқсат етілген Slack пайдаланушы ID-лері',
        help: 'Ұсынылады. Нүктемен бөлінген Slack пайдаланушы ID-лері.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL-і',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токені'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Рұқсат етілген пайдаланушы ID-лері',
        help: 'Ұсынылады. Нүктемен бөлінген Mattermost пайдаланушы ID-лері.'
      },
      MATRIX_HOMESERVER: {
        label: 'Басты сервер URL-і',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Кіру токені'
      },
      MATRIX_USER_ID: {
        label: 'Бот пайдаланушысының ID-сі',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Рұқсат етілген Matrix пайдаланушы ID-лері',
        help: 'Ұсынылады. @user:server пішіміндегі нүктемен бөлінген пайдаланушы ID-лері.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal көпір URL-і',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Жұмыс істейтін signal-cli REST көпрінің URL-і.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефон нөмірі',
        help: 'signal-cli көпшілік көзімен тіркелген нөмір.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Рұқсат етілген Signal қолданушылары',
        help: 'Ұсынылады. Signal идентификаторлары үртымен бөлінген.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp көпшілік көпірін қосу',
        help: 'Төмендегі ауыстырғыш арқылы автоматты орнатылады. Білмесеңіз өзгертпеңіз.'
      },
      WHATSAPP_MODE: {
        label: 'Көпір режимі'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Рұқсат етілген WhatsApp қолданушылары',
        help: 'Ұсынылады. Телефон нөмірлері немесе WhatsApp ID-лері үртымен бөлінген.'
      }
    },
    advanced: count => `Кеңейтілген (${count})`,
    clearField: key => `${key} тазалау`,
    enableAria: name => `${name} қосу`,
    disableAria: name => `${name} өшіру`,
    platformEnabled: name => `${name} қосылды`,
    platformDisabled: name => `${name} өшірілді`,
    setupSaved: name => `${name} баптаулары сақталды`,
    keyCleared: key => `${key} тазаланды`,
    setupUpdated: name => `${name} баптаулары жаңартылды.`,
    failedUpdate: name => `${name} жаңартылмады`,
    failedSave: name => `${name} сақталмады`,
    failedClear: key => `${key} тазартылмады`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhook-тармақтарын іздеу...',
    loading: 'Webhook-тармақтары жүктелуде...',
    loadFailed: 'Webhook-тармақтарын жүктеу күзгінде',
    hint: 'Қабылдаушы іске қосылғаннан кейін жазылу өзгерістері бірден қолданылады. Өшірілген жазылулар кіретін оқиғаларды қабылдамайды.',
    empty: 'Webhook жазылулары әлі жоқ.',
    disabledTitle: 'Webhook қабылдаушысы өшірілген',
    disabledBody:
      'Webhook-тармақтары — бөлек шлюз платформасы. Кіретін HTTP оқиғаларын қабылдау үшін оларды осында қосыңыз; чат арналары тек жазылу Telegram, Discord, Slack немесе басқа арнаға жеткізгенде қажет.',
    enable: 'Webhook-тармақтарын қосу',
    enabling: 'Қосылуда...',
    enableRow: 'Қосу',
    disableRow: 'Өшіру',
    delete: 'Жою',
    deleting: 'Жоюда...',
    deleted: 'Webhook жойылды',
    deleteTitle: 'Webhook-ты жою',
    deleteDescPrefix: 'Бұл мәңгілікке',
    deleteDescSuffix: '. Бұл әрекетті кері қайтару мүмкін емес.',
    newSubscription: 'Жаңа жазылу',
    restarting: 'Шлюз қайта іске қосылуда...',
    restartNeeded: 'Webhook-тар қосулы, бірақ қабылдаушы желіге шығу үшін шлюзді қайта іске қосу керек.',
    restartGateway: 'Шлюзді қайта іске қосу',
    restartingGateway: 'Қайта іске қосылуда...',
    enabledRestarting: 'Webhook-тар қосылды; шлюз қайта іске қосылуда...',
    all: '(барлығы)',
    deliverOnly: 'тек жеткізу',
    createdTitle: 'Жазылу жасалды',
    createdSecretHint: 'Құпиялықты қазір көшіріңіз — ол тек бір рет көрсетіледі.',
    secretOnce: 'Құпиялық (бір рет көрсетіледі)',
    done: 'Дайын',
    fieldName: 'Атауы',
    fieldNamePlaceholder: 'мысалы: github-push',
    deliverOptions: {
      github_comment: 'GitHub пікірі',
      log: 'Журнал',
      email: 'Электрондық пошта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    fieldDescription: 'Сипаттама',
    fieldDescriptionPlaceholder: 'Бұл webhook не істейді (қосымша)',
    fieldEvents: 'Оқиғалар',
    fieldEventsPlaceholder: 'Қос тыныс белгісімен бөлінген, бәрі үшін бос қалдырыңыз',
    fieldSkills: 'Дәйгерліктер',
    fieldSkillsPlaceholder: 'Қос тыныс белгісімен бөлінген дәйгерлік атаулары (қосымша)',
    fieldDeliver: 'Жіберу орны',
    fieldDeliverOnly: 'Тек жүкті жіберу',
    fieldPrompt: 'Сұрау',
    fieldPromptPlaceholder: 'Бұл webhook іске қосылғанда агентке берілетін нұсқаулықтар (қосымша)',
    nameRequired: 'Атауы міндетті',
    create: 'Жасау',
    creating: 'Жасалуда...',
    created: 'Жасалды',
    copy: 'Көшірмелеу',
    subscriptions: (count: number) => `Жазылымдар (${count})`,
    enabled: (name: string) => `Қосылды: "${name}"`,
    disabled: (name: string) => `Өшірілді: "${name}"`,
    deleteFailed: (name: string) => `"${name}" жойылмады`,
    toggleFailed: (name: string) => `"${name}" жаңартылмады`,
    restartFailed: (detail: string) => `Шлюзді қайта іске қосу сәтсіз аяқталды${detail}`,
    webhookUrl: 'Вебхук URL мекенжайы',
    createFailed: (detail: string) => `Жасау сәтсіз аяқталды: ${detail}`
  },
  profiles: {
    close: 'Профильдерді жабу',
    nameHint: 'Кіші әріптер, сандар, дефис және астың сызу белгілері. Әріп немесе санмен басталуы керек.',
    title: 'Профильдер',
    search: 'Профильдерді іздеу...',
    loading: 'Профильдер жүктелүде...',
    newProfile: 'Жаңа профиль',
    allProfiles: 'Барлық профильдер',
    showAllProfiles: 'Барлық профильдерді көрсету',
    manageProfiles: 'Профильдерді басқару…',
    color: 'Түс…',
    autoColor: 'Автоматты',
    noProfiles: 'Профильдер әлі жоқ.',
    selectPrompt: 'Мәліметтерін көру үшін профильді таңдаңыз.',
    refresh: 'Профильдерді жаңарту',
    refreshing: 'Профильдер жаңартылуда',
    default: 'әдепкі',
    env: 'орта',
    defaultBadge: 'Әдепкі',
    rename: 'Қайта атау',
    renameMenu: 'Атауын өзгерту…',
    editSoul: 'SOUL.md өңдеу…',
    copySetup: 'Орнатуды көшірмелеу',
    copying: 'Көшірмелеуде...',
    modelLabel: 'Модель',
    skillsLabel: 'Дағдылықтар',
    notSet: 'Орнатылмаған',
    soulDesc: 'Бұл профильге енгізілген жүйе сұранысы және персона нұсқаулары.',
    soulOptional: 'қосымша',
    soulPlaceholderCloned: 'көшірмеленген',
    soulPlaceholderEmpty: 'бос',
    unsavedChanges: 'Сақталмаған өзгерістер',
    loadingSoul: 'SOUL.md жүктелуде...',
    emptySoul: 'SOUL.md бос — персона жазуды бастаңыз...',
    saving: 'Сақталуда...',
    saveSoul: 'SOUL.md сақтау',
    deleteTitle: 'Профильді жою?',
    deleteDescPrefix: 'Бұл',
    deleteDescMid: 'және оның',
    deleteDescSuffix: 'каталогын жою арқылы бұл әрекет қайтарылмайды.',
    deleting: 'Жою жүріп жатыр...',
    createDesc: 'Профильдер — тәуелсіз OpenAmer орталары: жеке баптама, дағдылық және SOUL.md.',
    nameLabel: 'Атауы',
    cloneFrom: 'Көшірме көзі',
    cloneFromNone: 'Ештеңе (бос)',
    cloneFromDesc: 'Тандалған бастапқы профильден баптама, дағдылық және SOUL.md файлдарын көшіреді.',
    cloneFromDefault: 'Әдепкі профильден көшірме',
    cloneFromDefaultDesc: 'Әдепкі профиліңізден баптама, дағдылық және SOUL.md файлдарын көшіреді.',
    nameRequired: 'Атауы міндетті.',
    creating: 'Жасау жүріп жатыр...',
    createAction: 'Профиль жасау',
    renameTitle: 'Профильдің атауын өзгерту',
    renameDescPrefix: 'Атауын өзгерту профиль каталогын және қорғау скрипттерін жаңартады',
    renameDescSuffix: '.',
    newNameLabel: 'Жаңа атауы',
    renaming: 'Атауы өзгертілуде...',
    created: 'Профиль жасалды',
    renamed: 'Профильдің атауы өзгертілді',
    deleted: 'Профиль жойылды',
    setupCopied: 'Орнату командасы көшірілді',
    soulSaved: 'SOUL.md сақталды',
    failedLoad: 'Профильдерді жүктеу сәтсіз болды',
    failedDelete: 'Профильді жою сәтсіз болды',
    failedCopy: 'Баптау командасын көшіру сәтсіз болды',
    failedLoadSoul: 'SOUL.md жүктеу сәтсіз болды',
    failedSaveSoul: 'SOUL.md сақтау сәтсіз болды',
    failedCreate: 'Профиль жасау сәтсіз болды',
    failedRename: 'Профильді атауын өзгерту сәтсіз болды',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} режиміне ауысу`,
    actionsFor: name => `${name} әрекеттері`,
    colorFor: name => `${name} түсі`,
    setColor: color => `${color} түсін орнату`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Осы профильдің жүйелік нұсқауы / тұлғасы.
${mode} әдепкі мәнін сақтау үшін бос қалдырыңыз.`,
    invalidName: hint => `Атау жарамсыз. ${hint}`
  },
  cron: {
    close: 'Cron-ды жабу',
    title: 'Жоспарланған тапсырмалар',
    search: 'Cron тапсырмаларын іздеу...',
    loading: 'Cron тапсырмалары жүктелуде...',
    states: {
      enabled: 'қосулы',
      scheduled: 'жоспарланған',
      running: 'жұмылда',
      paused: 'тоқтатылды',
      disabled: 'өшірулі',
      error: 'қате',
      completed: 'аяқталды'
    },
    deliveryLabels: {
      local: 'Бұл жұмыс үстелі',
      email: 'Электрондық пошта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Күнде',
      weekdays: 'Жұмыс күндері',
      weekly: 'Апта сайын',
      monthly: 'Ай сайын',
      hourly: 'Сағат сайын',
      'every-15-minutes': 'Әр 15 минут',
      custom: 'Өзгертілген'
    },
    scheduleHints: {
      daily: 'Күн сайын сағат 9:00-де',
      weekdays: 'Дүйсенбіден жұмбыға дейін сағат 9:00-де',
      weekly: 'Әр дүйсенбі сағат 9:00-де',
      monthly: 'Әр айдың бірінші күні сағат 9:00-де',
      hourly: 'Әр сағаттың басында',
      'every-15-minutes': 'Әр 15 минут',
      custom: 'Cron синтаксисі немесе табиғи тіл'
    },
    days: {
      '0': 'Жексенбі',
      '1': 'Дүйсенбі',
      '2': 'Сейсенбі',
      '3': 'Сәрсенбі',
      '4': 'Бейсенбі',
      '5': 'Жұма',
      '6': 'Сенбі',
      '7': 'Жексенбі'
    },
    topOfHour: 'Әр сағаттың басында',
    newCron: 'Жаңа cron',
    emptyDescNew:
      'Cron өрнегі бойынша іске қосылатын prompt жоспарлаңыз. OpenAmer оны іске қосып, таңдаған мақсатыңызға нәтижелерді жеткізеді.',
    emptyDescSearch: 'Кеңірек іздеу сұрауын қолданыңыз.',
    emptyTitleNew: 'Кестеулі жұмыстар әлі жоқ',
    emptyTitleSearch: 'Сәйкес келмейді',
    last: 'Соңғы:',
    next: 'Келесі:',
    noRuns: 'Орындаулар әлі жоқ',
    manage: 'Басқару',
    showRuns: 'Орындауларды көрсету',
    hideRuns: 'Орындауларды жасыру',
    runHistory: 'Орындау тарихы',
    actionsTitle: 'Cron жұмыс әрекеттері',
    failedSave: 'Cron тапсырмасын сақтау сәтсіз болды',
    editTitle: 'Cron тапсырмасын өңдеу',
    createTitle: 'Жаңа cron тапсырмасы',
    editDesc: 'Кестені, сұрауды немесе жіберу нұсқасын жаңартыңыз. Өзгерістер келесі орындалуда қолданылады.',
    createDesc:
      'Сұрауды автоматты орындау үшін кестені жоспарлаңыз. Cron синтаксисін немесе «әр 15 минутта» сияқты табиғи сөйлемді қолданыңыз.',
    nameLabel: 'Атауы',
    namePlaceholder: 'Таңғы шолу',
    promptLabel: 'Сұрау',
    promptPlaceholder: 'Оқылмаған Slack тарихтарымды қорытындылап, ең жақсы 5-ін маған электронмен жіберіңіз...',
    frequencyLabel: 'Жиілігі',
    deliverLabel: 'Жіберу орны',
    deliverNeedsHomeChannel: 'алдымен негізгі арнаны орнатыңыз',
    modelLabel: 'Модель',
    modelDefault: 'Әдепкі (жаһандық модель)',
    customScheduleLabel: 'Арнайы кесте',
    customPlaceholder: '0 9 * * * немесе аппаны күндері сағат 9-да',
    customHint: 'Cron өрнегі немесе «әр сағатта» не «дүйсенбі-жұма күндері сағат 9-да» сияқты сөйлемдер.',
    optional: 'Міндетті емес',
    promptRequired: 'Сұрау міндетті.',
    promptScheduleRequired: 'Сұрау мен кесте міндетті.',
    resume: 'Кронды жалғастыру',
    pause: 'Кронды тоқтату',
    resumeTitle: 'Жалғастыру',
    pauseTitle: 'Тоқтату',
    triggerNow: 'Қазір іске қосу',
    edit: 'Кронды өңдеу',
    deleteTitle: 'Крон тапсырмасын жою керек пе?',
    deleteDescPrefix: 'Бұл',
    deleteDescSuffix: 'біржола жоюға әкеледі. Ол дереу іске қосылуды тоқтатады.',
    deleting: 'Жоюда...',
    resumed: 'Крон жалғастырылды',
    paused: 'Крон тоқтатылды',
    triggered: 'Крон іске қосылды',
    deleted: 'Крон жойылды',
    created: 'Крон жасалды',
    updated: 'Крон жаңартылды',
    failedLoad: 'Крон тапсырмаларын жүктеу күшті болды',
    failedUpdate: 'Крон тапсырмасын жаңарту күшті болды',
    failedTrigger: 'Крон тапсырмасын іске қосу күшті болды',
    failedDelete: 'Крон тапсырмасын жою күшті болды',
    scheduleRequired: 'Кестеме міндетті.',
    scriptOnlyEditHint: 'Тек скрипт тапсырмасы (AI сұрауы жоқ). Тапсырма ID:',
    saveChanges: 'Өзгерістерді сақтау',
    createAction: 'Cron жасау',
    tabs: {
      jobs: 'Тапсырмалар',
      blueprints: 'Сценарийлер'
    },
    blueprints: {
      tab: 'Сценарийлер',
      startFrom: 'Бастау нүктесі',
      custom: 'Арнайы',
      subtitle: 'Дайын автоматтандырулар',
      dialogDesc: 'Мәліметтерді толтырып, кестемелеңіз.',
      scheduleIt: 'Кестемелеу',
      scheduling: 'Кестемелеу...',
      scheduled: 'Сценарий кестемеленді',
      loading: 'Сценарийлер жүктелуде...',
      failedLoad: 'Сценарийлерді жүктеу сәтсіз болды',
      emptyTitle: 'Сценарийлер жоқ',
      emptyDesc: 'Бұл серверде автоматтандыру сценарийлері жоқ.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `${value}-күн`,
    everyDayAt: time => `Күн сайын сағат ${time}`,
    weekdaysAt: time => `Жұмыс күндері сағат ${time}`,
    everyDayOfWeekAt: (day, time) => `Әр ${day} сағат ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ай сайын ${dayOfMonth}-күні сағат ${time}`,
    everyHourAt: minute => `Әр сағаттың ${minute} минутында`,
    actionsFor: title => `${title} әрекеттері`,
    runOk: 'Жарайды',
    runFailed: 'Сәтсіз'
  },
  artifacts: {
    search: 'Артефакттарды іздеу...',
    refresh: 'Артефакттарды жаңарту',
    refreshing: 'Артефакттар жаңартылуда',
    indexing: 'Соңғы сессия артефакттары индекстелуде',
    tabAll: 'Барлығы',
    tabImages: 'Суреттер',
    tabFiles: 'Файлдар',
    tabLinks: 'Сілтемелер',
    noArtifactsTitle: 'Артефакттар табылмады',
    noArtifactsDesc: 'Сессиялар жасағанда генерацияланған суреттер мен файл нәтижелері осында пайда болады.',
    failedLoad: 'Артефакттарды жүктеу кезінде қате болды',
    openFailed: 'Ашу кезінде қате болды',
    itemsImage: 'суреттер',
    itemsLink: 'сілтемелер',
    itemsFile: 'файлдар',
    itemsGeneric: 'элементтер',
    zero: '0',
    colTitleLink: 'Сілтеме тақырыбы',
    colTitleFile: 'Атауы',
    colTitleDefault: 'Тақырыбы / атауы',
    colLocationLink: 'URL',
    colLocationFile: 'Жол',
    colLocationDefault: 'Орналасуы',
    colSession: 'Сессия',
    kindImage: 'Сурет',
    kindFile: 'Файл',
    kindLink: 'Сілтеме',
    chat: 'Чат',
    copyUrl: 'URL көшіру',
    copyPath: 'Жолды көшіру',
    rangeOf: (start, end, total) => `${start}-${end} (барлығы ${total})`,
    goToPage: (itemLabel, page) => `${itemLabel}: ${page} бетіне өту`
  },
  sidebar: {
    nav: {
      'new-session': 'Жаңа сессия',
      skills: 'Мүмкіндіктер',
      messaging: 'Хабарламалар',
      artifacts: 'Артефакттар'
    },
    searchAria: 'Сессияларды іздеу',
    searchPlaceholder: 'Сессияларды іздеу…',
    clearSearch: 'Іздеуді тазарту',
    results: 'Нәтижелер',
    pinned: 'Бекітілгендер',
    sessions: 'Сессиялар',
    cronJobs: 'Cron жұмыстары',
    groupAriaGrouped: 'Сессияларды бір тізім ретінде көрсету',
    groupAriaUngrouped: 'Сессияларды жұмыс кеңістігі бойынша топтау',
    showProjects: 'Жобаларды көрсету',
    showSessions: 'Сессияларды көрсету',
    groupTitleGrouped: 'Сессияларды топтан шығару',
    groupTitleUngrouped: 'Жұмыс кеңістігі бойынша топтау',
    allPinned: 'Мұндағы барлығы бекітілген. Чатты соңғыларда көрсету үшін бекітінен алыңыз.',
    shiftClickHint: 'Чатты бекіту үшін Shift пернесін басып ұстап, басыңыз.',
    noWorkspace: 'Жұмыс кеңістігі жоқ',
    noProject: 'Жоба жоқ',
    projectEmpty: 'Сессиялар әлі жоқ',
    noSessions: 'Сессиялар әлі жоқ',
    projects: {
      sectionLabel: 'Жобалар',
      newButton: 'Жаңа жоба',
      createTitle: 'Жаңа жоба',
      createDesc: 'Жұмыс кеңістігіне ат қойып, бір немесе бірнеше қалта қосыңыз.',
      renameTitle: 'Жобаны қайта атау',
      addFolderTitle: 'Қалта қосу',
      namePlaceholder: 'Мысалы, Skunkworks',
      foldersLabel: 'Қалталар',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Бұл жоба туралы не? (IDEA.md файлына сақталды)',
      ideaGenerate: 'Идея жасау',
      ideaGenerating: 'Жасалуда…',
      ideaShuffle: 'Үлгілерді араластыру',
      noFolders: 'Ешқандай бума қосылмаған.',
      addFolder: 'Бума қосу',
      primaryBadge: 'негізгі',
      removeFolder: 'Алып тастау',
      create: 'Жасау',
      menu: 'Жоба әрекеттері',
      menuRename: 'Атауын өзгерту',
      menuAppearance: 'Көрініс',
      noColor: 'Түс жоқ',
      menuAddFolder: 'Бума қосу',
      menuSetActive: 'Белсенді ету',
      menuDelete: 'Жою',
      reveal: 'Бумада көрсету',
      copyPath: 'Жолды көшіру',
      removeFromSidebar: 'Бүйірден жасыру',
      createFailed: 'Жобаны жасау мүмкін болмады',
      staleBackend:
        'Жобалар жасау үшін OpenAmer артқы бөлімін жаңартыңыз — бұл десктоп қолданбасындағы нұсқа ескі (Параметрлер → Жаңартулар → Артқы бөлім).',
      deleteConfirm:
        'Бұл OpenAmer-де сақталған жобаны жояды. Файлдар, git репозиторийлері және жұмыс ағаштары өзгертілмейді.',
      startWork: 'Жаңа жұмыс ағашы',
      newWorktreeTitle: 'Жаңа жұмыс ағашы',
      newWorktreeDesc: 'Осы жұмыс ағашының бұлшығына атау беріңіз.',
      branchPlaceholder: 'мысалы: my-feature',
      baseBranchPlaceholder: 'Бұлшықтарды іздеу…',
      baseBranchNone: 'Бұлшықтар табылмады',
      startWorkFailed: 'Жұмыс ағашын жасау мүмкін болмады',
      convertBranch: 'Бұлшықты түрлендіру…',
      convertBranchTitle: 'Бұлшықты түрлендіру',
      convertBranchDesc: 'Тексерілген бұлшықтарды ашыңыз немесе бос бұлшық үшін жұмыс ағашын жасаңыз.',
      convertBranchPlaceholder: 'Бұлшықтарды іздеу…',
      convertBranchInstead: 'Бар бұлшықты түрлендіру',
      branchOpenExisting: 'ашу',
      branchSwitchHome: 'үйге ауысу',
      branchCreateWorktree: 'жаңа жұмыс ағашы',
      branchesLoading: 'Бұлшықтар жүктелгенде…',
      noBranches: 'Бұлшықтар табылмады',
      removeWorktree: 'Жұмыс ағашын жою',
      removeWorktreeFailed: 'Жұмыс көшірмесін жою мүмкін болмады (жіберілмеген өзгерістер бар ма?)',
      removeWorktreeConfirm:
        'Оны git-тен жойыңыз (жұмыс көшірмесінің каталогы жойылады; филиал сақталады) немесе жолды бүйір панелінен жасырып, жұмыс көшірмесін дискте қалдырыңыз.',
      removeWorktreeDirty:
        'Бұл жұмыс көшірмесінде жіберілмеген өзгерістер бар. Оны күштеп жойыңыз (өзгерістер тасталады) немесе жолды жасырып, дискте сақтаңыз.',
      forceRemove: 'Күштеп жою',
      back: 'Барлық жобалар',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ашу`,
      reorder: label => `${label} ретін өзгерту`,
      toggle: label => `${label} сеанстарын көрсету/жасыру`
    },
    row: {
      sessionRunning: 'Сессия жүріп тұр',
      needsInput: 'Енгізуіңіз қажет',
      waitingForAnswer: 'Жауабыңыз күтілуде',
      finishedUnread: 'Аяқталды — оқылмаған',
      backgroundRunning: 'Фондық тапсырма жүріп тұр',
      renamed: 'Атауы өзгертілді',
      renameFailed: 'Атауын өзгерту сәтсіз болды',
      renameTitle: 'Сессияның атауын өзгерту',
      renameDesc: 'Осы чатқа есте қалатын тақырып берің. Тазарту үшін бос қалдырыңыз.',
      untitledPlaceholder: 'Атауы жоқ сессия',
      ageNow: 'қазір',
      ageDay: 'к.',
      ageHour: 'сағ.',
      ageMin: 'м.',
      pin: 'Бекітіп қою',
      unpin: 'Бекітуді алып тастау',
      copyId: 'ID көшірмеу',
      export: 'Экспорттау',
      branchFrom: 'Филиал',
      rename: 'Қайта атау',
      archive: 'Мұрағатқа салу',
      newWindow: 'Жаңа терезе',
      hideTabBar: 'Таңбалар жолағын жасыру',
      openInNewTab: 'Жаңа таңбада ашу',
      openInSplit: 'Бөліп ашу',
      copyIdFailed: 'Сеанс ID-ін көшіру мүмкін болмады',
      sessionActions: 'Сеанс әрекеттері',
      actionsFor: title => `${title} үшін әрекеттер`,
      handoffOrigin: platform => `${platform} тарапынан берілді`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Бүгін ертере',
      yesterday: 'Кеше',
      thisWeek: 'Осы аптаның басында',
      lastWeek: 'Өткен апта',
      thisMonth: 'Осы айдың басында'
    },
    loading: 'Жүктелүде…',
    loadMore: 'Қосымша жүктеу',
    noMatch: query => `«${query}» сұрауына сай сеанстар жоқ.`,
    newSessionIn: label => `${label} ішінде жаңа сеанс`,
    showMoreIn: (count, label) => `Тағы ${count} көрсету ${label}`,
    loadCount: step => `Тағы ${step} жүктеу`
  },
  composer: {
    message: 'Хабарлама',
    placeholderStarting: 'OpenAmer басталуда...',
    placeholderReconnecting: 'OpenAmer-ге қайта қосылуда…',
    placeholderFollowUp: 'Қосымша жіберу',
    startVoice: 'Дауыс әңгімесін бастау',
    queueMessage: 'Хатты кезекке қою',
    steer: 'Ағымды жүрісті бағыттау',
    stop: 'Тоқтату',
    send: 'Жіберу',
    speaking: 'Сөйлеп жатыр',
    transcribing: 'Жазуда',
    thinking: 'Ойланып жатыр',
    muted: 'Дыбысы өшірулі',
    listening: 'Тыңдап жатыр',
    muteMic: 'Микрофонды өшіру',
    unmuteMic: 'Микрофонды қосу',
    stopListening: 'Тыңдауды тоқтатып жіберу',
    stopShort: 'Тоқтату',
    endConversation: 'Дауыс әңгімесін аяқтау',
    endShort: 'Аяқтау',
    stopDictation: 'Диктовканы тоқтату',
    hotkeyDescs: {
      'composer.sendNewline': 'Жіберу · Shift+Enter жаңа жол үшін',
      'composer.sendQueued': 'Кезектегі келесі айналманы жіберу',
      'keybinds.openPanel': 'Барлық пернетақта таңбаламалары',
      'composer.cancel': 'Мәзірді жабу · орындауды тоқтату',
      'composer.history': 'Мәзір / тарих арасында ауыстыру',
      'composer.mention': 'файлдар, бумақтар, url, git анықтамалары',
      'composer.slash': '/ командалар панелі',
      'composer.help': 'осы қысқа көмек (жою арқылы жабылады)'
    },
    attachUrlTitle: 'URL қосыңыз',
    attachUrlDesc: 'OpenAmer бетті алып, оны осы айналманың контекстіне қосады.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Толық URLды енгізіңіз, мысалы',
    attach: 'Қосу',
    attachmentOnly: 'Тек тіркесіммен айналма',
    emptyTurn: 'Бос айналма',
    editingInComposer: 'Жазу аймағында өңдеу',
    editingQueuedInComposer: 'Кезектегі айналманы жазу аймағында өңдеу',
    queueEdit: 'Өңдеу',
    queueSendNext: 'Келесі',
    queueSend: 'Жіберу',
    queueDelete: 'Жою',
    queueResume: 'Жалғастыру',
    queueResumeTip: 'Тоқтату арқылы кідірілді — кезектегі айналмаларды жіберуді жалғастырыңыз',
    queueStuckTitle: 'Кезектегі хабар жіберілмеді',
    queueStuckBody: 'Кезектегі жауап жіберілуде бірнеше рет сәтсіз болды. Ол әлі кезекте тұр — қайта жіберіп көріңіз.',
    previewUnavailable: 'Қарау қолжетімсіз',
    dictating: 'Диктовка жасалуда',
    preparingAudio: 'Дыбыс дайындалуда',
    speakingResponse: 'Жауап айтылуда',
    readingAloud: 'Дауыстап оқу',
    themeSuggestions: 'Жұмыс үстелі тақырыбының ұсыныстары',
    noMatchingThemes: 'Сәйкес тақырыптар жоқ.',
    themeTryPre: 'Көріңіз:',
    themeTryPost: '.',
    attachLabel: 'Файл қосу',
    files: 'Файлдар…',
    folder: 'Мұқтаба…',
    images: 'Суреттер…',
    pasteImage: 'Суретті қою',
    promptSnippets: 'Сұрау үзінділері…',
    tipPre: 'Кеңес:',
    tipPost: 'файлдарды мәтін ішінде сілтемелеу үшін теріңіз.',
    transcribingDictation: 'Дикцияны жазу',
    voiceDictation: 'Дауыстық дикция',
    speakReplies: 'Жауаптарды дауыстап оқу',
    stopSpeakingReplies: 'Жауаптарды дауыстап оқуды тоқтату',
    lookupLoading: 'Іздеу…',
    lookupNoMatches: 'Сәйкес келмейді.',
    lookupTry: 'Сынап көріңіз',
    lookupOr: 'немесе',
    commonCommands: 'Жиі қолданылатын командалар',
    hotkeys: 'Пернелер',
    helpFooter: 'толық панельді ашады · backspace жабады',
    commandDescs: {
      '/help': 'командалар мен пернелердің толық тізімі',
      '/clear': 'жаңа сеанс бастау',
      '/resume': 'бұрынғы сеансты жалғастыру',
      '/details': 'жазба деталиінің деңгейін бақылау',
      '/copy': 'таңдауды немесе соңғы көмекші хабарламаны көшірү',
      '/quit': 'openamer-ден шығу'
    },
    snippetsTitle: 'Сұрау үлгілері',
    snippetsDesc: 'Композиторға салу үшін бастапқы сұрауды таңдаңыз.',
    dropFiles: 'Тіркеу үшін файлдарды сүйреп әкеліңіз',
    dropSession: 'Осы чатты байланыстыру үшін сүйреңіз',
    snippets: {
      codeReview: {
        label: 'Кодты шолу',
        description:
          'Ағымдағы өзгерісі регрессиялар, жіберіліп қалған шеткі жағдайлар және жоқ сынақтар бойынша тексеріңіз.',
        text: 'Оны қателіктер, регрессиялар және жоқ сынақтар бойынша шолыңыз.'
      },
      implementationPlan: {
        label: 'Іске асыру жоспары',
        description: 'Кодты өзгертпес бұрын, өзгерістердің нақты болуына жол сөлетін тәсілді жасаңыз.',
        text: 'Кодты өзгертпес бұрын қысқа іске асыру жоспарын жасаңыз.'
      },
      explainThis: {
        label: 'Оны түсіндіріңіз',
        description: 'Таңдалған кодтың жұмыс тәртібін түсіндіріп, негізгі файлдарға сілтемелер беріңіз.',
        text: 'Оның жұмыс тәртібін түсіндіріп, негізгі файлдарды көрсетіңіз.'
      }
    },
    wakingProfile: profile => `${profile} оятылуда…`,
    newSessionPlaceholders: [
      'Не жасаймыз?',
      'OpenAmer-ге тапсырма беріңіз',
      'Не ойлап отырсыз?',
      'Не қажет екенін сипаттаңыз',
      'Қандай іске кірісеміз?',
      'Кез келген сұрақ қойыңыз',
      'Мақсаттан бастаңыз'
    ],
    followUpPlaceholders: [
      'Қосымша сұраныс жіберу',
      'Көбірек контекст қосу',
      'Сұранысты нақтылау',
      'Келесі қадам не?',
      'Жалғастырыңыз',
      'Әрі қарай дамыту',
      'Реттеу немесе жалғастыру'
    ],
    queued: count => `${count} Кезекте`,
    queuedPaused: count => `${count} Кезекте — кідіртілген`,
    attachments: count => `${count} тіркеме${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} алдын ала қарау`,
    couldNotPreview: label => `${label} алдын ала қарау мүмкін болмады`,
    removeAttachment: label => `${label} жою`,
    url: 'URL…',
    promptLab: {
      title: 'Промпт зертханасы',
      description: 'Іздеңіз, тақырып бойынша шолыңыз немесе өз промпттарыңызды сақтаңыз.',
      searchPlaceholder: 'Промпт табу',
      saved: 'Сақталған промпттар',
      savedEmpty: 'Әзірге сақталған промпттар жоқ',
      topicsTitle: 'Тақырыптар',
      showLess: 'Азырақ көрсету',
      showMore: 'Көбірек көрсету',
      filterAll: 'Барлығы',
      filterCore: 'OpenAmer',
      filterOwn: 'Менің',
      empty: 'Сәйкес промпт жоқ',
      emptyHint: 'Басқа тақырыпты таңдаңыз немесе іздеуді тазалаңыз.',
      newPrompt: 'Жаңа промпт',
      newPromptTitle: 'Атауы',
      newPromptBody: '[орынтолтырғыштар] бар промпт мәтіні',
      savePrompt: 'Промптты сақтау',
      cancelPrompt: 'Болдырмау',
      bookmark: 'Промптты бетбелгілеу',
      unsavePrompt: 'Бетбелгіні жою',
      removePrompt: 'Промптты жою',
      suggestedByCore: 'OpenAmer ұсынған',
      createdByYou: 'Сіз жасаған',
      insertHint: 'Промптты басу оны құрастыру өрісіне кірістіреді',
      topics: {
        analyze: 'Талдау',
        ask: 'Сұрау',
        assist: 'Көмектесу',
        followUp: 'Қайта сұрау',
        code: 'Кодтау',
        create: 'Жасау',
        edit: 'Өңдеу',
        learn: 'Үйрену',
        optimize: 'Оңтайландыру',
        personalize: 'Жекелендіру',
        prepare: 'Дайындау',
        troubleshoot: 'Ақауларды іздеу'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[мақсат] бойынша AI көмекші талдау мен қолмен талдауды салыстыру: күшті жақтары, көрмейтін нүктелер және қайсысы қай жағдайда тиімді.',
          title: 'AI мен қолмен талдауды салыстыру'
        },
        'compare-options': {
          body: '[жоба] үшін [A нұсқасы] мен [B нұсқасының артықшылықтары мен кемшіліктерін бірдей критерийлер бойынша тізімдеп, содан кейін себебімен бірін ұсыныңыз.',
          title: 'A және B нұсқаларын салыстыру'
        },
        'compare-history': {
          body: '[жобалар немесе тәсілдер] [уақыт аралығында] қалай өнімділік көрсеткенін салыстырып, әлі қолданылатын тұйындамаларды алыңыз.',
          title: 'Өткен көрсеткіштерді салыстыру'
        },
        'summarize-differences': {
          body: '[қолдану жағдайы] үшін [1 құрал] мен [2 құрал] арасындағы негізгі айырмашылықтарды кестеде жинақтаңыз: мүмкіндік, құны, күш, тәуекел.',
          title: 'Құралдар айырмашылықтарын жинақтау'
        },
        'root-cause': {
          body: '[белгіні] талдап, түпкі себепті жана нәтижеден бөліңіз. Әр гипотеза үшін оны жалға шығаратын тексеруді атаңыз.',
          title: 'Себепті белгіден бөлу'
        },
        'measure-claim': {
          body: 'Менің тұжырымым: [тұжырым]. Оны дәлелдейтін немесе жалғайтын нақты өлшемді анықтап, содан кейін өлшемді жүргізіп, санды хабарлаңыз.',
          title: 'Тұжырымды өлшемге айналдыру'
        },
        'clarify-scope': {
          body: '[тапсырманы] іске асырмас бұрын, жауаптары дизайнды ең көп өзгертетін бес сұрақ қойыңыз.',
          title: 'Жасамас бұрын нақтылау'
        },
        'challenge-assumptions': {
          body: 'Осы жоспар [area] туралы жасаған әрбір болжамды тізімде. Қайсысы расталғанын, қайсысы тек болжам екенін белгіле.',
          title: 'Жасырын болжамдарды аш'
        },
        'whats-missing': {
          body: '[goal] аяқталды деп атау үшін осында не жетіспейді? Дәлелдеу, тест, құжаттама және қате өңдеу бойынша кемшіліктерді бөлек ата.',
          title: 'Не әлі жетіспейді'
        },
        'decision-record': {
          body: '[decision] бойынша қысқа шешім хатын жазы: мәнсаб, қарастырылған нұсқалар, таңдау, салдары және оны қайтаратын фактор.',
          title: 'Шешім хатын жазы'
        },
        'second-opinion': {
          body: '[plan or code] бойынша күдікті шолғыш ретінде әрекет ет. Оның қай жерде бірінші сынға түсетініне қойың келдің, және оған қарсы ең арзан қорғау не?',
          title: 'Екінші пікір алы'
        },
        'plan-my-day': {
          body: 'Осы жобадағы ашық жұмыстарды әсері бойынша сұрыпта, бүгін менің істеуі керек үш нәрсені таңда, әрқайсысының себебін көрсет.',
          title: 'Күнімді жоспарла'
        },
        'summarize-thread': {
          body: 'Осы әңгімені қысқаша шолып шығар: қабылданған шешімдер, ашық сұрақтар және келесі не болады. 150 сөзден аспа.',
          title: 'Осы талқыбаны қысқаша шолып шығар'
        },
        'draft-reply': {
          body: '[message] жауабын менің дауысыммен жаса: қысқа, нақты, бос сөзсіз. Олардан әлі менің қажет нәрсемні ата.',
          title: 'Жауап жаса'
        },
        checklist: {
          body: '[goal] реттелген тізімге айналдыр, әр тармаққа тексеру қадамы қос, ешнәрсе дәлелсіз орындалды деп белгіленбейтіндей ет.',
          title: 'Оны тізімге айналдыр'
        },
        'meeting-notes': {
          body: 'Осы жазбаларды жауапкері мен келесі қадамы бар әрекет тапсырмаларына айналдыр, содан кейін әлі шешілмеген нәрселерді тізімде.',
          title: 'Жазбаларды әрекетке айналдыр'
        },
        'resume-work': {
          body: 'Осы жобаның ағымдағы күйін оқып, қайда тоқтағанымызды, не расталғанын және келесі жалғыз қадамды нақты айт.',
          title: 'Тоқтаған жерден жалғастыр'
        },
        'find-open-todos': {
          body: 'Осы жобада TODO, FIXME және жартылай аяқталған код жолдарын ізде, содан кейін оларды елеусіз қалдырылса тәуекелі бойынша рейтингте.',
          title: 'Ашық қалдырылған жұмыстарды тап'
        },
        'recap-session': {
          body: '[topic] бойынша соңғы сессияны қысқаша шолып шығар: дискте не өзгерді, не тек айтылды, әлі дәлелденуі керек не.',
          title: 'Соңғы сессияны қысқаша шолып шығар'
        },
        'catch-up-changes': {
          body: 'Осы репозиторийде [date or commit] бойынша не өзгергенін көрсет, мінез-құлқ өзгерістерін рефакторинг пен пішімдеуден бөлек.',
          title: 'Өзгерістерді қайта қарау'
        },
        'restore-context': {
          body: '[task] бойынша контекстімді репозиторий мен ескертпелерден қайта құру: не істейді, қалай тексеріледі және қайда әдетте бұзылады.',
          title: 'Контекстімді қалпына келтіру'
        },
        'code-review': {
          body: 'Ағымдағы өзгерісті регрессиялар, жіберіп қойған шеткі жағдайлар және жетіспейтін тесттер үшін қарау. Табылғандарды ауырлығы бойынша, файл мен жолын көрсете отырып хабарла.',
          title: 'Кодты шолу'
        },
        'implementation-plan': {
          body: 'Кодқа қол ұрмас бұрын қысқа жоспар жазу: файлдар, өзгерістердің реті, тәуекелдер және әр қадамның қалай тексерілетіні.',
          title: 'Жүзеге асыру жоспары'
        },
        'explain-this': {
          body: 'Бұл қалай жұмыс істейтінін түсіндіріп, маңызды файлдарға сілтеме көрсету: кіру нүктесі, деректер ағыны және бірден түсінікті емес бөлік.',
          title: 'Бұл кодты түсіндіру'
        },
        'write-tests': {
          body: 'Бұл өзгеріске жетіспейтін тесттерді жазу, оның ішінде түзетуден бұрын сәтсіз болатын тест. Оларды іске қосып, нәтижені көрсету.',
          title: 'Жетіспейтін тесттерді жазу'
        },
        'find-bug': {
          body: '[symptom] неге пайда болатынын табу. Бір мессендеме бойынша жасау, оны өлшеумен дәлелдеу немесе жою, содан кейін ғана кодты өзгерту.',
          title: 'Қатені табу'
        },
        'tighten-diff': {
          body: 'Бұл өзгерісті мәселені шешетін ең аз айырмашылыққа дейін азайту. Неден бас тарту керектігін және неге оны тастайтының тізімін жазу.',
          title: 'Айырмашылықты аз ұстау'
        },
        'scaffold-feature': {
          body: '[feature] функциясын толық құру: деректер моделі, кіру нүктесі, тесттер және құжаттама. Әрбір жасалған файлдың атын атау.',
          title: 'Функцияны құру'
        },
        'write-readme': {
          body: 'Осы жобаға README жазу: не істейді, қалай іске қосылады, жұмысын қалай тексеруге болады және қандай шектеулер бар.',
          title: 'README жазу'
        },
        'api-endpoint': {
          body: '[resource] үшін endpoint қосу: маршрут, валидация, қате жағдайлары және әр жағдайға тест. Бар үлгілерді қолдану.',
          title: 'Endpoint қосу'
        },
        'ui-component': {
          body: '[component] құрастыру бар компоненттерді пайдаланып: жүктелу, бос, қате және толық күйлер, сондай-ақ пернетақта арқылы басқару.',
          title: 'UI компонентін құрастыру'
        },
        'sample-data': {
          body: '[entity] үшін шынайы үлгілік деректер жасау: интерфейстің берілуі керек шеткі жағдайларды көрсететін 20 жол.',
          title: 'Үлгілік деректер жасау'
        },
        'rename-across': {
          body: '[Ескі атауын] [жаңа атауға] барлық қолданылған жерде — тесттер, құжаттама және конфигті қоса — қайта атаңыз. Өңдеуден бұрын тізімді көрсетіңіз.',
          title: 'Код базасы бойынша қайта атау'
        },
        'extract-function': {
          body: '[Блокты] тестімен бірге атаулы функцияға шығарыңыз. Мінез-құлықты өзгеріссіз сақтап, атаудың неге дұрыс екенін айтыңыз.',
          title: 'Функцияны шығару'
        },
        'migrate-api': {
          body: '[Шақыру орнын] [жаңа API-ге] көшіріңіз. Барлық мінез-құлық айырмашылықтарын тізіп, әрқайсысын тестімен жабыңыз.',
          title: 'Жаңа API-ге көшу'
        },
        'update-deps': {
          body: '[Тәуелділікті] ең жаңа үйлесімді нұсқаға жаңартыңыз, тексерулерді іске қосыңыз және не бұзылғанын оны түзеткен diff-пен бірге хабарлаңыз.',
          title: 'Тәуелділіктерді жаңарту'
        },
        'format-pass': {
          body: '[Жолда] форматтаушыны бөлек коммит ретінде іске қосыңыз, сонда келесі нақты өзгеріс оқылымды болады. Diff тек форматтау екенін дәлелдеңіз.',
          title: 'Тек форматтау өтуі'
        },
        'tour-codebase': {
          body: 'Осы код базасы бойынша оқу турын жасаңыз: оның көбін түсіндіретін бес файл, дұрыс тәртіппен, әрқайсысына бір сөйлем.',
          title: 'Код базасы бойынша тур'
        },
        'teach-concept': {
          body: '[Концепцияны] мен [байланысты нәрсе] туралы білетінімнен бастап үйретіңіз, бір талданған мысалмен және бір тұзақпен.',
          title: 'Концепцияны үйрету'
        },
        'trace-dataflow': {
          body: '[Мәнді] жүйеге кіретін жерінен сақталып, көрсетілетін жеріне дейін бақылаңыз. Әр кезеңді файл мен функциямен атаңыз.',
          title: 'Деректер ағынын бақылау'
        },
        'quiz-me': {
          body: '[Тақырып] бойынша бес қиындайтын сұрақпен тексеріңіз, содан кейін қателескендерімді түсіндіріңіз.',
          title: 'Мені тексеру'
        },
        'reading-list': {
          body: '[Тақырып] бойынша қысқа оқу тізімін беріңіз: алдымен бастапқы дереккөздер, әрқайсысы үшін неге жауап беретіні және неге бермейтіні.',
          title: 'Оқу тізімін құрастыру'
        },
        'profile-hotpath': {
          body: '[Жолды немесе функцияны] профильдеп, ең үлкен үш шығынды сандармен атаңыз. Өлшеу қайталанғанша ештеңе өзгертпеңіз.',
          title: 'Ыстық жолды профильдеу'
        },
        'reduce-tokens': {
          body: '[Сұраныстың] токен құнын жауапты өзгертетін бөліктерін жоғалтпай екі есе азайтыңыз. Алдын және кейінін көрсетіңіз.',
          title: 'Токен құнын азайту'
        },
        'cache-plan': {
          body: '[Шақыру] үшін кэшті жобалаңыз: кілт, жарамсыздандыру, ескіру қаупі және ескірген оқудың болуы мүмкін еместігін дәлелдейтін тест.',
          title: 'Кэш қосу'
        },
        'query-tuning': {
          body: '[query] жылдамдығын арттырып, жоспарды бастапқы және соңғы күйінде көрсет. Егер жоспар өзгермесе, оны айтып, тоқта.',
          title: 'Сұрауды оңтайландыру'
        },
        'bundle-size': {
          body: '[bundle] несі [size] өсірілгенін түсіндір және мінез-құлықты өзгертпей қасып таста. Өлшем айырмашылығын дәлелде.',
          title: 'Бандлді кішірейту'
        },
        'set-tone': {
          body: 'Ендіден бастап [tone, e.g. blunt and short] мәнеріспен жауап бер. Код пен коммиттер ағылшында болсын.',
          title: 'Мәнерді орнату'
        },
        'set-format': {
          body: 'Алдымен нәтижені бер, содан кейін ең көбі үш қолдау жолы. Кіріспе, соңында қорытынды жоқ.',
          title: 'Жауап форматын орнату'
        },
        'define-boundaries': {
          body: 'Осы жоба үшін мына ережелерді есте сақта: әрқашан [do this], ешқашан [do that]. Қайта сұрамай қолдан.',
          title: 'Істейтін мен істемейтінді анықтау'
        },
        'remember-context': {
          body: 'Оны тұрақты контекст ретінде сақта: [fact]. Келесі сессияларда сұрамай қолдан.',
          title: 'Осы контексті есте сақтау'
        },
        'explain-my-style': {
          body: 'Соңғы хабарламаларымды оқып, жұмыс стилімді бес тармақпен сипатта, содан кейін оған сәйкес не өзгертуің керек екенін айт.',
          title: 'Менің стилімді оқу'
        },
        'release-checklist': {
          body: '[version] үшін шығару тексеру тізімин жазу: не тексерілді, не шығады, не хабарланады және кері қайтару себебі.',
          title: 'Шығару тексеру тізімі'
        },
        'migration-plan': {
          body: '[change] үшін миграция жоспарын жазу: қадамдардың реті, не екі рет қауіпсіз орындалады және әр кезеңді қалай тексересің.',
          title: 'Миграция жоспары'
        },
        'test-plan': {
          body: '[feature] үшін сынақ жоспарын жазу: маңызды жағдайлар, әрқайсысына бір сынақ және қайсысын бірінші жазар едің.',
          title: 'Сынақ жоспары'
        },
        'risk-register': {
          body: '[plan] тәуекелдерін ықтималдылығы, әсері және әрқайсысының ең арзан ерте белгісімен тізімде.',
          title: 'Тәуекелдер тізімі'
        },
        'rollback-plan': {
          body: '[change] үшін кері қайтару жоспарын жазу: нақты қадамдар, қандай деректер сақталуы керек және кері қайтарудың жұмыс істегенін қалай дәлелдейсің.',
          title: 'Кері қайтару жоспары'
        },
        'debug-repro': {
          body: '[bug] үшін ең аз көлемді қайталау құрастырыңыз және оның сәтсіз болуын көрсетіңіз. Қайталау сенімді болмайынша түзету жоқ.',
          title: 'Қайталау құрастыру'
        },
        'read-stacktrace': {
          body: 'Осын стек трейсін оқыңыз, бізге тиесілі бірінші кадрды атаңыз және сол сәтте кодтың күйі не болғанын айтыңыз.',
          title: 'Стек трейсін оқу'
        },
        'flaky-test': {
          body: '[test] неге тұрақсыз: уақыт таймингі ме, ортақ күй ме, әлде орта ғана ма? Дәлелді баяндап, содан кейін себебін түзетіңіз.',
          title: 'Тұрақсыз тестті реттеу'
        },
        'env-diff': {
          body: '[thing] жұмыс істейтін ортаны оның сәтсіз болатын ортамен салыстырыңыз: нұсқалар, жолдар, орта айнымалылары, рұқсаттар.',
          title: 'Орталарды салыстыру'
        },
        'recover-state': {
          body: 'Бұл күй бұзылған: [symptom]. Әлі дұрыс сақталған нәрсені анықтаңыз, сақтық көшіріңіз, содан кейін бір тексерілетін қадаммен түзетіңіз.',
          title: 'Бұзылған күйді қалпына келтіру'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенттер',
    running: 'Жұмыс істеуде',
    stop: 'Тоқтату',
    dismiss: 'Жабу',
    coding: {
      title: 'Жұмыс ағашы',
      noBranch: 'Филиал жоқ',
      detached: 'Бөлінген',
      clean: 'Таза',
      review: 'Қарау шығару',
      close: 'Жабу',
      openChanges: 'Өзгерістерді ашу',
      openFile: 'Файлды ашу',
      stage: 'Индекске қосу',
      unstage: 'Индекстен алып тастау',
      stageAll: 'Бүкілін индекске қосу',
      viewAsTree: 'Ағаш түрінде көрсету',
      viewAsList: 'Тізім ретінде көрсету',
      revert: 'Қайтару',
      revertAll: 'Бүкілін қайтару',
      revertConfirm:
        'Осы файлдағы өзгерістерді жойып, оны commit жасалған күйіне қайтарасыз ба? Мұлды кейін қайтару мүмкін емес.',
      revertAllConfirm:
        'Барлық өзгерістерді жойып, файлдарды commit жасалған күйіне қайтарасыз ба? Мұлды кейін қайтару мүмкін емес.',
      staged: 'Индекске қосылған',
      noChanges: 'Өзгерістер жоқ',
      notRepo: 'Git репозиторийі емес',
      noDiff: 'Көрсетілетін айырмашылық жоқ',
      scopeUncommitted: 'Жасалмаған',
      scopeBranch: 'Ветка',
      scopeLastTurn: 'Соңғы айналма',
      commit: 'Тіркеу',
      commitAndPush: 'Тіркеу және жіберу',
      commitPlaceholder: 'Хабарлама (⌘↵ арқылы тіркеу)',
      generateCommitMessage: 'Тіркеу хабарламасын жасау',
      stopGenerating: 'Жасауды тоқтату',
      createPr: 'PR жасау',
      openPr: 'PR ашу',
      ghMissing: 'PR ашу үшін GitHub CLI (gh) орнатыңыз және кіріңіз',
      agentShip: 'OpenAmer-ден PR ашуға сұрау',
      agentShipPrompt:
        'Ағымдағы өзгерістерді шолып, оларды анық conventional-commit хабарламасымен тіркеңіз, филиалды жіберіп, pull request ашыңыз.',
      newBranch: 'Жаңа филиал',
      worktrees: 'Жұмыс көшірмелері',
      changed: count => `${count} өзгертілді`,
      ahead: count => `${count} алда`,
      behind: count => `${count} артта`,
      branchOffFrom: base => `${base} бастап жаңа бұтақ`,
      switchTo: branch => `${branch} ауысу`,
      switchFailed: branch => `${branch} ауысу мүмкін болмады`
    },
    background: count => `${count} Фон`,
    subagents: count => `${count} Қосалқы агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Тапсырмалар ${done}/${total}`,
    exit: code => `${code} шығу`
  },
  updates: {
    stages: {
      idle: 'Дайындалуда…',
      prepare: 'Дайындалуда…',
      fetch: 'Жүктелуде…',
      pull: 'Бір сәтке дейін…',
      pydeps: 'Аяқталуда…',
      update: 'OpenAmer жаңартылуда…',
      rebuild: 'Desktop app қайта құрылуда…',
      restart: 'OpenAmer қайта іске қосылуда…',
      done: 'Жаңарту аяқталды',
      manual: 'Терминалдан жаңарту',
      guiSkew: 'Жұмыс үстелі қолданбасын жаңарту',
      error: 'Жаңарту тоқтатылды'
    },
    maybeLater: 'Кейін',
    manualTitle: 'Терминалдан жаңартыңыз',
    manualBody:
      'OpenAmer пәттері командалық жол арқылы орнатылғандықтан, жаңартулар да сол жерде орындалады. Мұны терминалға қойыңыз:',
    manualPickedUp: 'OpenAmer келесі рет іске қосылғанда жаңа нұсқаны алады.',
    guiSkewTitle: 'Desktop қолданбасын жаңартыңыз',
    guiSkewBody:
      'Артқы бөлім жаңартылды, бірақ desktop қолданба пакеті өзгертілмеді. OpenAmer desktop қолданбасын (AppImage / .deb / .rpm) сәйкестендіру үшін жаңартыңыз немесе қайта орнатыңыз.',
    copy: 'Көшіру',
    copied: 'Көшірілді',
    done: 'Дайын',
    applyingBody:
      'OpenAmer жаңартушысы өз терезесінде жұмыс істейді және аяқталғанда OpenAmer қолданбасын өзі қайта ашады. Жаңарту кезінде OpenAmer қолданбасын өзіңіз ашпаңыз.',
    applyingBodyBackend:
      'Қашықтанғы артқы бөлім жаңартуды қолданып, қайта қосылады. OpenAmer қайта іске қосылғанда автоматты түрде қосылады.',
    applyingClose: 'Жаңарту жүріп жатқанда бұл терезе жабылады, содан кейін OpenAmer өзі қайта ашылады.',
    errorTitle: 'Жаңарту аяқталмады',
    errorBody: 'Алаңдамаңыз — ештеңе жоғалмады. Қазір қайта көріп көктейсіз.',
    notNow: 'Қазір емес',
    applyStatus: {
      preparing: 'Артқы бөлім жаңартылуда…',
      pulling: 'Артқы бөлім жаңартылуда…',
      restarting: 'Жаңартуды жүктеу үшін артқы бөлім қайта қосылуда…',
      notAvailable: 'Осы артқы бөлім үшін жаңарту қолжетімсіз.',
      failed: 'Артқы бөлімді жаңарту сәтсіз аяқталды.',
      noReturn: 'Backend қайта желіге қосылмады. Жаңарту аяқталмаған болуы мүмкін — backend хостын тексеріңіз.'
    },
    checking: 'Жаңартулар ізделуде…',
    checkFailedTitle: 'Жаңартуларды тексеру мүмкін болмады',
    tryAgain: 'Қайта әрекеттену',
    notAvailableTitle: 'Жаңарту қолжетімсіз',
    unsupportedMessage: 'OpenAmer-дің бұл нұсқасы қолданба ішінен өзін жаңарта алмайды.',
    connectionRetry: 'Байланысыңызды тексеріп, қайта әрекеттеніңіз.',
    latestBody: 'Сіз ең соңғы нұсқаны пайдаланудасыз.',
    latestBodyBackend: 'Backend ең соңғы нұсқада жұмыс істеп жатыр.',
    allSetTitle: 'Барлығы дайын',
    availableTitle: 'Жаңа жаңарту қолжетімді',
    availableBody: 'OpenAmer-дің жаңа нұсқасы орнатуға дайын.',
    availableTitleBackend: 'Backend жаңартуы қолжетімді',
    availableBodyBackend: 'Қосылған OpenAmer backend-інің жаңа нұсқасы орнатуға дайын.',
    availableBodyNoChangelog: 'Жаңа нұсқа дайын. Бұл орнату түрі үшін шығу жазбалары қолжетімсіз.',
    updateNow: 'Қазір жаңарту',
    moreChanges: count => `+ ${count} қосымша өзгеріс${count === 1 ? '' : 's'} қамтылды.`,
    appErrors: {
      updateLocked:
        'Жаңарту тоқтатылды: openamer іске қосып тұрған басқа OpenAmer терезесі немесе терминал бұл орнатуды ашық ұстап тұр. Оны жауып, қайталап көріңіз.',
      updateFailed: 'Жаңарту аяқталмады. Уайымдамаңыз — ештеңе жоғалмады. Қазір қайталап көре аласыз.'
    }
  },
  install: {
    incompleteTokenTest: 'Сынау алдында сессия токенін енгізіңіз.',
    testConnection: 'Байланысты сынау',
    applyRemote: 'Қолданып, қайта байласу',
    backToSetup: 'Артқа',
    failedTitle: 'Орнату сәтсіз болды',
    settingUpTitle: 'OpenAmer агенті орнатылуда',
    finishingTitle: 'Аяқталуда',
    failedDesc:
      'Орнату қадамдарының бірі сәтсіз болды. Windows жүйесінде бұл басқа OpenAmer CLI немесе жұмыс үстелі қолданбасының жұмыс істеуіне байланысты болуы мүмкін. Жұмыс істейтін OpenAmer қолданбаларын тоқтатып, қайта көріңіз. Толық мәтінді төмендегі мәліметтерден немесе жұмыс үстелі журналынан қараңыз.',
    activeDesc:
      'Бұл бір реттік орнату. OpenAmer орнатушысы тәуелділіктерді жүктеп, компьютерді баптауда. Келесі іске қосулар бұл қадамды өткізіп жібереді.',
    fetchingManifest: 'Орнатушы файлының манифесті алынуда...',
    error: 'Қате',
    hideOutput: 'Орнатушы нәтижесін жасыру',
    showOutput: 'Орнатушы нәтижесін көрсету',
    noOutput: 'Нәтиже әлі жоқ.',
    cancelling: 'Болдырылмауда...',
    cancelInstall: 'Орнатудан бас тарту',
    transcriptSaved: 'Толық мәтін сақталды:',
    copiedOutput: 'Көшірді!',
    copyOutput: 'Нәтижені көшіру',
    reloadRetry: 'Қайта жүктеп, қайта көріңіз',
    stageStates: {
      pending: 'Күтілуде',
      running: 'Орнатылуда',
      succeeded: 'Дайын',
      skipped: 'Өткізіп жіберілді',
      failed: 'Сәтсіз'
    },
    oneTimeTitle: 'OpenAmer бір реттік орнатуды қажет етеді',
    unsupportedDesc: platform =>
      `Автоматты алғашқы орнату ${platform} жүйесінде әлі қолжетімді емес. Терминалды ашып, төмендегі команданы орындаңыз, содан кейін қолданбаны қайта қосыңыз. Келесі ретте бұл қадам өткізіледі.`,
    installCommand: 'Орнату командасы',
    copyCommand: 'Команданы көшіру',
    viewDocs: 'Орнату құжаттарын көру',
    installTo: 'Орнатылатын жер',
    retryAfterRun: 'Мен оны іске қостым — қайталау',
    setupChoiceTitle: 'OpenAmer Desktop-ті баптау',
    setupChoiceDesc:
      'Бұл қолданбаны сіз бұрыннан іске қосып отырған OpenAmer шлюзіне қосыңыз немесе OpenAmer-ді осы компьютерге жергілікті орнатыңыз.',
    connectExistingTitle: 'Бар OpenAmer-ге қосылу',
    connectExistingShort: 'Барды жалғау',
    connectExistingDesc:
      'Алыстан backend-ті сессия токенімен немесе браузер арқылы кіру арқылы пайдаланыңыз. Жергілікті орнату іске қосылмайды.',
    installLocalTitle: 'OpenAmer-ді жергілікті орнату',
    installLocalDesc:
      'OpenAmer-ді жүктеп алыңыз, оның Python ортасын жасаңыз және backend-ті осы компьютерде іске қосыңыз.',
    localStartUnavailable:
      'Жергілікті орнату іске қосыла алмады. OpenAmer Desktop-ті қайта іске қосып, қайталап көріңіз.',
    remoteSetupTitle: 'Бар OpenAmer-ге қосылу',
    remoteSetupDesc:
      'Gateway URL-ін енгізіңіз. OpenAmer Desktop токен қажет пе немесе браузер арқылы кіру қажет пе екенін анықтайды.',
    remoteUrlTitle: 'Шлюз URL-і',
    remoteUrlDesc: 'OpenAmer шлюзінің негізгі URL-ін пайдаланыңыз, алыстан болса https:// қоса.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюз аутентификациясы анықталуда...',
    probeError: 'Ол OpenAmer шлюзіне қол жеткізу мүмкін болмады.',
    identityProvider: 'сіздің идентификациялық провайдеріңіз',
    authTitle: 'Аутентификация',
    authNeedsOauth: provider => `Осы шлюзді тексермес бұрын ${provider} арқылы кіріңіз.`,
    authSignedIn: 'Браузер арқылы кіру аяқталды.',
    connected: 'Қосылды',
    signIn: 'Кіру',
    signInWith: provider => `${provider} арқылы кіру`,
    enterUrlFirst: 'Алдымен gateway URL-ін енгізіңіз.',
    signInIncomplete: 'Кіру терезесі аутентификация аяқталмай жабылды.',
    tokenTitle: 'Сессия токені',
    tokenDesc: 'Алыстан шлюздің .env файлынан сессия токенін қойыңыз.',
    pasteSessionToken: 'Сессия токенін қойыңыз',
    incompleteSignInTest: 'OAuth-пен қорғалған шлюзді сынау алдында жүйеге кіріңіз.',
    testSucceeded: (baseUrl, version) => `${baseUrl} қосылды${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} / ${total} қадам орындалды`,
    currentStage: stage => ` -- қазір: ${stage}`,
    lines: count => `${count} жол${count === 1 ? '' : 's'}`
  },
  onboarding: {
    copyAuthCode: 'Авторизация кодын көшіріп, төменге қойыңыз.',
    pasteAuthCode: 'Авторизация кодын қойыңыз',
    reopenAuthPage: 'Авторизация бетін қайта ашыңыз',
    reopenSignInPage: 'Кіру бетін қайта ашыңыз',
    waitingAuthorize: 'Авторизациялауыңызды күтіп отырмыз...',
    signedIn: 'Кіруді аяқтадым',
    reopenVerification: 'Тексеру бетін қайта ашыңыз',
    copy: 'Көшіру',
    defaultModel: 'Әдепкі модель',
    freeTier: 'Тегін деңгей',
    pro: 'Про',
    free: 'Тегін',
    change: 'Өзгерту',
    startChatting: 'Бастау',
    headerTitle: 'OpenAmer Agent-пен баптауды бастайық',
    headerDesc: 'Сөйлесуді бастау үшін модель провайдерін қосыңыз. Көптеген нұсқалар бір басумен қосылады.',
    preparingInstall: 'OpenAmer орнатуды аяқтап жатыр. Бұл әдетте алғашқы іске қосуда бір минуттан аз уақыт алады.',
    starting: 'OpenAmer іске қосылуда…',
    lookingUpProviders: 'Провайдерлер ізделуде...',
    collapse: 'Жиыру',
    otherProviders: 'Басқа провайдерлер',
    haveApiKey: 'API кілтім бар',
    chooseLater: 'Провайдерді кейінірек таңдаймын',
    recommended: 'Ұсынылады',
    connected: 'Қосылды',
    featuredPitch: 'Бір жазылым, 300+ жетекші модель — OpenAmer-ді іске қосудың ұсынылатын жолы',
    fireworksPitch: 'Тікелей модель API-і — Fireworks хостингіндегі жетекші модельдер',
    openRouterPitch: 'Бір кілт, жүздеген модельдер — сенімді әдепкі',
    apiKeyOptions: {
      fireworks: {
        short: 'тікелей модель API-і',
        description: 'Fireworks AI хостингіндегі модельдерге тікелей қолжетімділік.'
      },
      openrouter: {
        short: 'бір кілт, көптеген модельдер',
        description: 'Бір кілт арқылы жүздеген модельдерді қамтиды. Жаңа орнатулар үшін жақсы әдепкі.'
      },
      openai: {
        short: 'GPT-класс модельдері',
        description: 'OpenAI модельдеріне тікелей қолжетімділік.'
      },
      gemini: {
        short: 'Gemini модельдері',
        description: 'Google Gemini модельдеріне тікелей қолжетімділік.'
      },
      xai: {
        short: 'Grok модельдері',
        description: 'xAI Grok модельдеріне тікелей қолжетімділік.'
      },
      local: {
        short: 'өз серверінде',
        description:
          'OpenAmer-ді жергілікті немесе өз серверіндегі OpenAI үйлесімді эндпоинтке (vLLM, llama.cpp, Ollama, т.б.) бағыттаңыз.'
      }
    },
    backToSignIn: 'Кіруге оралу',
    getKey: 'Кілт алу',
    replaceCurrent: 'Ағымдағы мәнді ауыстыру',
    pasteApiKey: 'API кілтін қою',
    localApiKeyPlaceholder: 'API кілті (міндетті емес — тек эндпоинт талап етсе)',
    couldNotSave: 'Тіркелгіні сақтау мүмкін болмады.',
    connecting: 'Қосылуда',
    update: 'Жаңарту',
    flowSubtitles: {
      pkce: 'Кіру үшін браузеріңізді ашып, осы жерде жалғастырады',
      device_code: 'Браузерде растау бетін ашады — OpenAmer автоматты қосылады',
      external: 'Терминалда бір рет кіріп, чатқа оралыңыз'
    },
    startingSignIn: provider => `${provider} үшін кіру процесі басталды...`,
    verifyingCode: provider => `${provider} арқылы кодты тексеру...`,
    connectedProvider: provider => `${provider} қосылды`,
    connectedPicking: provider => `${provider} қосылды. Әдепкі модель таңдалуда...`,
    signInFailed: 'Кіру сәтсіз. Қайталап көріңіз.',
    pickDifferentProvider: 'Басқа провайдерді таңдаңыз',
    signInWith: provider => `${provider} арқылы кіру`,
    openedBrowser: provider => `Браузерде ${provider} ашылды.`,
    authorizeThere: 'OpenAmer-ді онда авторизациялаңыз.',
    autoBrowser: provider =>
      `Браузерде ${provider} ашылды. Сол жерде OpenAmer-ге рұқсат беріңіз, сонда автоматты түрде қосыласыз — ештеңе көшіру немесе қоюдың қажеті жоқ.`,
    externalPending: provider =>
      `${provider} жүйесіне өзінің CLI құралы арқылы кіруге болады. Терминалда мына пәрменді орындап, содан кейін осында оралып, «Жүйеге кірдім» тармағын таңдаңыз:`,
    deviceCodeOpened: provider => `Браузерде ${provider} ашылды. Сол жерге мына кодты енгізіңіз:`,
    price: (input, output) => `Миллион токенге: ${input} кіріс / ${output} шығыс`,
    docs: provider => `${provider} құжаттамасы`
  },
  modelPicker: {
    title: 'Модельді ауыстыру',
    current: 'қазіргі:',
    unknown: '(белгісіз)',
    search: 'Провайдерлер мен модельдерді сүзгілеңіз...',
    noModels: 'Модельдер табылмады.',
    addProvider: 'Провайдер қосу',
    loadFailed: 'Модельдерді жүктеу мүмкін болмады',
    noAuthenticatedProviders: 'Аутентификацияланған провайдерлер жоқ.',
    proNeedsSubscription: 'Pro модельдеріне төлемді OpenAmer жазылымы қажет.',
    free: 'Тегін',
    freeTier: 'Тегін деңгей',
    priceTitle: '1 миллион токенге кіру / шығу бағасы',
    wasPrice: 'болды',
    pro: 'Про'
  },
  modelVisibility: {
    title: 'Модельдер',
    search: 'Модельдерді іздеу',
    noAuthenticatedProviders: 'Аутентификацияланған провайдерлер жоқ.',
    addProvider: 'Провайдер қосу…'
  },
  shell: {
    windowControls: 'Терезе баптамалары',
    paneControls: 'Панель баптамалары',
    appControls: 'Қолданба баптамалары',
    modelMenu: {
      search: 'Модельдерді іздеу',
      noModels: 'Модельдер табылмады',
      editModels: 'Модельдерді өңдеу…',
      refreshModels: 'Модельдерді жаңарту',
      fast: 'Жылдам'
    },
    modelOptions: {
      noOptions: 'Осы модель үшін параметрлер жоқ',
      options: 'Параметрлер',
      thinking: 'Ойлану',
      fast: 'Жылдам',
      effort: 'Күш',
      minimal: 'Минимал',
      low: 'Төмен',
      medium: 'Орташа',
      high: 'Жоғары',
      xhigh: 'Өте жоғары',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Модель параметрлерін жаңарту сәтсіз болды',
      fastFailed: 'Жылдам режимді жаңарту сәтсіз болды'
    },
    gatewayMenu: {
      gateway: 'Гейтвей',
      connected: 'Қосылды',
      connecting: 'Қосылуда',
      offline: 'Офлайн',
      inferenceReady: 'Инференция дайын',
      inferenceNotReady: 'Инференция дайын емес',
      checkingInference: 'Инференцияны тексеру',
      disconnected: 'Байланыс үзілді',
      openSystem: 'Жүйе панелін ашу',
      recentActivity: 'Соңғы белсенділік',
      viewAllLogs: 'Барлық журналдарды көру →',
      messagingPlatforms: 'Хабарлама платформалары',
      connection: label => `Қосылым: ${label}`
    },
    approvalMode: {
      title: 'Мақұлдау режимі',
      manual: 'Қолмен',
      manualDescription: 'Мақұлдау қажет әрекеттерден бұрын сұраңыз',
      smart: 'Ақылды',
      smartDescription: 'Әрекеттерді автоматты бағалап, қажет болғанда сұраңыз',
      off: 'Өшірулі',
      offDescription: 'Мақұлдау сұрауларынсыз орындау',
      ariaLabel: mode => `Мақулдау режимі: ${mode}`
    },
    statusbar: {
      unknown: 'Белгісіз',
      restart: 'Қайта іске қосу',
      update: 'Жаңарту',
      updateInProgress: 'Жаңарту жүріп жатыр',
      closeCommandCenter: 'Басқару орталығын жабу',
      openCommandCenter: 'Басқару орталығын ашу',
      showTerminal: 'Терминалды көрсету',
      hideTerminal: 'Терминалды жасыру',
      gateway: 'Шлюз',
      gatewayReady: 'Дайын',
      gatewayNeedsSetup: 'Баптау қажет',
      gatewayChecking: 'Тексерілуде',
      gatewayConnecting: 'Қосылуда',
      gatewayOffline: 'Офлайн',
      gatewayRestarting: 'Қайта қосылуда…',
      gatewayTitle: 'OpenAmer инференция шлюзінің күйі',
      agents: 'Агенттер',
      closeAgents: 'Агенттерді жабу',
      openAgents: 'Агенттерді ашу',
      openCron: 'Cron тапсырмаларын ашу',
      webhooks: 'Вебхуктер',
      openWebhooks: 'Вебхуктерді ашу',
      starmap: 'Жадтық графі',
      openStarmap: 'Жадтық графигін ашу',
      turnRunning: 'Жұмыс істеуде',
      currentTurnElapsed: 'Ағымдағы кезеңнің өткен уақыты',
      openModelPicker: 'Модель таңдашын ашыңыз',
      modelPinned: 'Сіз бекіткен; жаңа чаттар Параметрдегі әдепкі мәннің орнына осыны пайдаланады',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} артта: ${branch}`,
      desktopVersion: version => `OpenAmer жұмыс үстелі қолданбасы, ${version} нұсқасы`,
      backendVersion: version => `Серверлік бөлік нұсқасы ${version}`,
      clientLabel: version => `Клиент нұсқасы ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Қашықтан: ${host}`,
      connectionCloud: host => `Бұлт: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-қа қосылды ${host} · басқару үшін басыңыз`,
      connectionSshTooltip: host => `SSH арқылы ${host} қосылды · басқару үшін басыңыз`,
      connectionRemoteTooltip: host => `Қашықтағы backend ${host} қосылды · басқару үшін басыңыз`,
      backendLabel: version => `Серверлік бөлік нұсқасы ${version}`,
      commit: sha => `Коммит ${sha}`,
      branch: branch => `Тармақ ${branch}`,
      subagents: count => `${count} қосалқы агент${count === 1 ? '' : 's'}`,
      failed: count => `${count} сәтсіз аяқталды`,
      running: count => `${count} орындалуда`,
      cron: 'Жоспарлағыш',
      contextUsage: 'Контекст қолданысы',
      contextUsagePanel: {
        categories: {
          conversation: 'Әңгімелесу',
          mcp: 'MCP',
          memory: 'Жады',
          rules: 'Ережелер',
          skills: 'Дағдылар',
          subagent_definitions: 'Субагент анықтамалары',
          system_prompt: 'Жүйелік нұсқау',
          tool_definitions: 'Құрал анықтамалары'
        },
        empty: 'Әзірге контекст деректері жоқ',
        loading: 'Бөлшектеме жүктелуде…',
        percentFull: percent => `${percent}% толы`,
        title: 'Контекст қолданысы',
        tokenSummary: (used, max) => `${used} / ${max} токен`
      },
      openContextUsage: 'Контекст қолданысының бөлшектемесін ашу',
      session: 'Сеанс',
      runtimeSessionElapsed: 'Іске қосу сеансының уақыты',
      yoloOn:
        'YOLO қосулы — қауіпті командаларды автоматты мақұлдау. Өшіру үшін басыңыз. Shift+click оны жаһандық ауыстырады.',
      yoloOff:
        'YOLO өшірулі — қауіпті командаларды автоматты мақұлдау үшін басыңыз. Shift+click оны жаһандық ауыстырады.',
      modelNone: 'жоқ',
      noModel: 'Модель жоқ',
      switchModel: 'Модельді ауыстыру',
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Оң жақ бүйірі',
    panelsAria: 'Оң жақ бүйірі панельдері',
    files: 'Файл жүйесі',
    terminal: 'Терминал',
    noFolderSelected: 'Қалта таңдалмаған',
    changeCwdTitle: 'Жұмыс каталогын өзгерту',
    remotePickerTitle: 'Қашықтан қалта таңдаңыз',
    remotePickerDescription: 'Қосылған сервердегі қалталарды шолғың.',
    remotePickerSelect: 'Қалта таңдаңыз',
    openFolder: 'Қалтаны ашыңыз',
    refreshTree: 'Ағашты жаңартыңыз',
    collapseAll: 'Барлық қалталарды жинаңыз',
    previewUnavailable: 'Қарау қолжетімсіз',
    noProjectTitle: 'Жоба жоқ',
    noProjectBody: 'Файлдарын шолғып, өзгерістерді тексеру үшін жоба ашыңыз.',
    noProjectOpen: 'Жоба ашылмаған',
    noDiffs: 'Айырмашылықтар жоқ',
    unreadableTitle: 'Оқылмайды',
    folderTip: cwd => `${cwd} — қалтаны өзгерту үшін басыңыз`,
    couldNotPreview: path => `${path} алдын ала қарау мүмкін болмады`,
    unreadableBody: error => `Бұл папканы оқу мүмкін болмады (${error}).`,
    emptyTitle: 'Бос',
    emptyBody: 'Бұл қалта бос.',
    treeErrorTitle: 'Ағаш қатесі',
    treeErrorBody: 'Файл ағашы бұл қалтаны көрсету кезінде қатеге тап болды.',
    tryAgain: 'Қайта көру',
    loadingTree: 'Файл ағашы жүктелуде',
    loadingFiles: 'Файлдар жүктелуде',
    terminalHide: 'Терминалды жасыру',
    terminalsAria: 'Терминалдар',
    terminalNew: 'Жаңа терминал',
    terminalCloseOthers: 'Басқаларын жабу',
    terminalCloseAll: 'Барлығын жабу',
    addToChat: 'Чатқа қосу'
  },
  preview: {
    opening: 'Ашылуда...',
    hide: 'Жасыру',
    openPreview: 'Алдын ала қарауды ашу',
    openInBrowser: 'Браузерде ашу',
    linkHint: 'Алдын ала қарау панелі үшін ⌘/Ctrl-click',
    sourceLineTitle: 'Таңдау үшін басыңыз · shift-click арқылы кеңейтіңіз · жазу аймағына сүйреңіз',
    source: 'ДЕРИС',
    renderedPreview: 'АЛДЫН АЛА ҚАРАУ',
    diff: 'АЙЫРМАШЫЛЫҚ',
    unknownSize: 'Белгілі емес көлем',
    binaryTitle: 'Бұл екілік файл сияқты',
    largeTitle: 'Бұл файл үлкен',
    previewAnyway: 'Қалай да алдын ала қарау',
    truncated: 'Бірінші 512 KB көрсетілуде.',
    noInlineTitle: 'Ендірілген алдын ала қарау жоқ',
    edit: 'Өзгерту',
    editing: 'Өзгертілуде',
    unsavedChanges: 'Сақталмаған өзгерістер',
    diskChangedTitle: 'Дисктегі файл өзгерді',
    diskChangedBody:
      'Бұл файл ашылғаннан кейін өзгерді. Оны өз нұсқаңызмен қайта жазып, әлде өзгерістеріңізді тастап, қайта жүктейсіз бе?',
    tab: 'Алдын ала қарау',
    closeTab: label => `${label} жабу`,
    closeOthers: 'Басқаларын жабу',
    closeToRight: 'Оң жағын жабу',
    closeAll: 'Барлығын жабу',
    closePane: 'Алдын ала қарау панелін жабу',
    loading: 'Алдын ала қарау жүктелуде',
    unavailable: 'Алдын ала қарау қолжетімсіз',
    binaryBody: label => `${label} алдын ала қарау кезінде оқылмаған мәтіндер көрінуі мүмкін.`,
    largeBody: (label, size) => `${label} өлшемі — ${size}. OpenAmer тек алғашқы 512 КБ көрсетеді.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} файлын контекст ретінде тіркеуге болады.`,
    saveFailed: message => `Сақтау мүмкін болмады: ${message}`,
    overwrite: 'Үстінен жазу',
    discardReload: 'Жою және қайта жүктеу',
    console: {
      deselect: 'Жазбаны таңдаудан алу',
      select: 'Жазбаны таңдау',
      copyFailed: 'Консоль шығысын көшіру мүмкін болмады',
      copyEntry: 'Бұл жазбаны көшіру',
      sendEntry: 'Бұл жазбаны чатқа жіберу',
      messages: count => `${count} консоль хабарламасы`,
      resize: 'Алдын ала қарау консөлін өлшемін өзгерту',
      title: 'Алдын ала қарау консөлі',
      selected: count => `${count} таңдалды`,
      sendToChat: 'Чатқа жіберу',
      copySelected: 'Таңдағанды алмасу тақтасына көшіру',
      copyAll: 'Барлығын алмасу тақтасына көшіру',
      copy: 'Көшіру',
      clear: 'Тазалау',
      empty: 'Әзірге консоль хабарламалары жоқ.',
      promptHeader: 'Алдын ала қарау консөлі:',
      sentTitle: 'Чатқа жіберілді',
      sentMessage: count => `${count} журнал жазбасы${count === 1 ? 'y' : 'ies'} хабарлама өрісіне қосылды`
    },
    web: {
      appFailedToBoot: 'Алдын ала қарау қолданбасы іске қосыла алмады',
      serverNotFound: 'Сервер табылмады',
      failedToLoad: 'Алдын ала қарауды жүктеу сәтсіз аяқталды',
      tryAgain: 'Қайта әрекеттену',
      restarting: 'OpenAmer қайта іске қосылуда...',
      askRestart: 'OpenAmer-ден серверді қайта іске қосуын сұрау',
      lookingRestart: taskId => `OpenAmer қайта қосылатын алдын ала қарау серверін іздеп жатыр (${taskId})`,
      restartingTitle: 'Алдын ала қарау серверін қайта іске қосу',
      restartingMessage:
        'OpenAmer фондық режимде жұмыс істеп жатыр. Барысын көру үшін алдын ала қарау консольін бақылаңыз.',
      startRestartFailed: message => `Серверді қайта қосу мүмкін болмады: ${message}`,
      restartFailed: 'Серверді қайта іске қосу сәтсіз аяқталды',
      hideConsole: 'Алдын ала қарау консольін жасыру',
      showConsole: 'Алдын ала қарау консольін көрсету',
      hideDevTools: 'Алдын ала қарау DevTools-ын жасыру',
      openDevTools: 'Алдын ала қарау DevTools-ын ашу',
      finishedRestarting: message =>
        `OpenAmer алдын ала қарау серверін қайта қосуды аяқтады${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Серверді қайта қосу сәтсіз аяқталды: ${message}`,
      unknownError: 'белгісіз қате',
      restartedTitle: 'Алдын ала қарау сервері қайта іске қосылды',
      reloadingNow: 'Алдын ала қарау қазір қайта жүктелуде.',
      restartFailedTitle: 'Алдын ала қарауды қайта іске қосу сәтсіз аяқталды',
      restartFailedMessage: 'OpenAmer серверді қайта іске қоса алмады.',
      stillWorking:
        'OpenAmer әлі де жұмыс істеп жатыр, бірақ қайта іске қосу нәтижесі әлі келген жоқ. Сервер командасы алдыңғы жоспарда (foreground) жұмыс істеп жатқан болуы мүмкін.',
      workspaceReloading: 'Жұмыс кеңістігі өзгерді, алдын ала қарау қайта жүктелуде',
      fileChanged: url => `Файл өзгертілді, алдын ала қарау қайта жүктелуде: ${url}`,
      filesChanged: (count, url) => `${count} файлы өзгерді, алдын ала қарау қайта жүктелуде: ${url}`,
      watchFailed: message => `Алдын ала қарау файлын бақылау мүмкін болмады: ${message}`,
      moduleMimeDescription:
        'Модульдік скрипттер қате MIME түрімен берілді. Бұл әдетте статикалық файл сервері жоба dev серверінің орнына Vite/React қолданбасын беріп жатқанын білдіреді.',
      loadFailedConsole: (code, message) => `Жүктеу сәтсіз аяқталды${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Алдын ала қарау бетіне қол жеткізу мүмкін болмады.',
      openTarget: url => `${url} ашу`,
      fallbackTitle: 'Алдын ала қарау'
    }
  },
  zones: {
    showHeader: 'Тақырыпты көрсету',
    hideHeader: 'Тақырыпты жасыру',
    minimize: 'Төмендеу',
    restore: 'Қалпына келтіру',
    closeRunningTitle: 'Жұмыс істейін вкладка жабылсын ба?',
    closeRunningBody:
      'Бұл чат әлі жұмыс істеп жатыр (немесе енгізуіңізді күтуде). Вкладканы жабу оны жасырады — сеанс өз жетістігін сақтап, бүйір панельден қайта ашылады.',
    closeRunningConfirm: 'Вкладканы жабу',
    closeOthers: 'Басқаларын жабу',
    closeToRight: 'Оң жақтағыларын жабу',
    closeAll: 'Барлығын жабу',
    newSessionTab: 'Жаңа сеанс вкладкасы',
    dirUp: 'жоғары',
    dirDown: 'төмен',
    dirLeft: 'сол',
    dirRight: 'оң',
    pluginDisabledBody: 'Панельді қайта әкелу үшін Параметрлер → Плагиндер бөлімінде оны қайта қосыңыз.',
    editTitle: 'Орналасулар',
    editHint: 'Орналысуды таңдаңыз немесе панельдерді аймақтар арасына сүйреңіз. Аймақты бөлу үшін оң басыңыз.',
    reset: 'Қалпына келтіру',
    templates: 'Үлгілер',
    split: dir => `${dir} бөлу`,
    move: dir => `${dir} жылжыту`,
    pluginDisabled: pluginId => `${pluginId}" плагині өшірілді`,
    missingPane: paneId => `панель табылмады: ${paneId}`,
    custom: 'Арнаулы',
    newGridLayout: 'Жаңа тор орналасуы',
    saveCurrentAs: 'Ағымдағы орналасуды үлгі ретінде сақтау',
    nameLayoutPlaceholder: 'Осы орналасуды атау…',
    deletePreset: name => `${name} жою`,
    zoneEditorTitle: 'Аймақ редакторы',
    editorHintPre: 'бөлу үшін басыңыз ·',
    editorHintPost:
      'сызықты аудастырады · аймақтарды біріктіру үшін оларды сүйреңіз · өлшемін өзгерту үшін ортақ жиектерді сүйреңіз',
    templateColumns: 'Бағандар',
    templateRows: 'Жолдар',
    templateGrid: 'Тор',
    templatePriority: 'Басымдық',
    zoneTag: index => `${index} аймағы`,
    mergeZones: count => `${count} аймақты біріктіру`,
    customZoneName: count => `Теңшелетін ${count} аймақты`,
    layoutNamePlaceholder: fallback => `Жайма атауы (${fallback})`,
    saveApply: 'Сақтау және қолдану',
    notExpressible: 'бұл орналасу қабаттасады (желтегер) — әзірге тие салынған бөлінулер ретінде білдіру мүмкін емес',
    zoneCount: count => `${count} аймақ`
  },
  assistant: {
    tool: {
      statusRecovered: 'Қалпына келтірілді',
      statusDone: 'Орындалды',
      actions: {
        read: 'Оқылды',
        reading: 'Оқылуда',
        opened: 'Ашылды',
        opening: 'Ашылуда',
        failedToOpen: 'Ашу кезінде қате',
        searched: 'Ізделді',
        searching: 'Ізделуде',
        ran: 'Орындалды',
        running: 'Жүріп тұр',
        ranCode: 'Код орындалды',
        runningCode: 'Скрипт жазу'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        browser_click: {
          done: 'Бет элементін басты',
          pending: 'Бет элементін басуда',
          pendingAction: 'Басылуда'
        },
        browser_fill: {
          done: 'Форма өрісі толтырылды',
          pending: 'Форма өрісін толтыруда',
          pendingAction: 'Толтыруда'
        },
        session_search_recall: {
          done: 'Сессия тарихы ізделді',
          pending: 'Сессия тарихы ізделуде',
          pendingAction: 'Іздеу'
        },
        terminal: {
          done: 'Команда орындалды',
          pending: 'Команда орындалуда',
          pendingAction: 'Орындалуда'
        },
        todo: {
          done: 'Тапсырмалар жаңартылды',
          pending: 'Тапсырмалар жаңартылуда',
          pendingAction: 'Жаңартуда'
        },
        vision_analyze: {
          done: 'Сурет талданды',
          pending: 'Сурет талдануда',
          pendingAction: 'Талдауда'
        },
        web_extract: {
          done: 'Веб-бет оқылды',
          pending: 'Веб-бет оқылуда',
          pendingAction: 'Оқу'
        },
        web_search: {
          done: 'Веб ізделді',
          pending: 'Веб ізделуде',
          pendingAction: 'Іздеу'
        },
        write_file: {
          done: 'Файл өңделді',
          pending: 'Файл өңделуда',
          pendingAction: 'Өңдеу'
        },
        browser_navigate: {
          done: 'Бет ашылды',
          pending: 'Бетті ашуда',
          pendingAction: 'Ашуда'
        },
        browser_snapshot: {
          done: 'Бет суреті түсірілді',
          pending: 'Бет суретін түсіруде',
          pendingAction: 'Түсіруде'
        },
        browser_take_screenshot: {
          done: 'Скриншот түсірілді',
          pending: 'Скриншот түсіруде',
          pendingAction: 'Түсіруде'
        },
        browser_type: {
          done: 'Бетте терілді',
          pending: 'Бетте теруде',
          pendingAction: 'Теруде'
        },
        clarify: {
          done: 'Сұрақ қойылды',
          pending: 'Сұрақ қоюда',
          pendingAction: 'Сұрауда'
        },
        cronjob: {
          done: 'Cron тапсырмасы',
          pending: 'Cron тапсырмасын жоспарлау',
          pendingAction: 'Жоспарлау'
        },
        edit_file: {
          done: 'Файл өңделді',
          pending: 'Файл өңделуде',
          pendingAction: 'Өңдеу'
        },
        execute_code: {
          done: 'Код орындалды',
          pending: 'Скрипт жазу',
          pendingAction: 'Скрипт жазу'
        },
        image_generate: {
          done: 'Сурет жасалды',
          pending: 'Сурет жасалуда',
          pendingAction: 'Жасау'
        },
        list_files: {
          done: 'Файлдар тізімделді',
          pending: 'Файлдар тізімделуде',
          pendingAction: 'Тізімдеу'
        },
        patch: {
          done: 'Файл түзетілді',
          pending: 'Файл түзетілуде',
          pendingAction: 'Түзету'
        },
        read_file: {
          done: 'Файл оқылды',
          pending: 'Файл оқылуда',
          pendingAction: 'Оқу'
        },
        search_files: {
          done: 'Файлдар ізделді',
          pending: 'Файлдарды іздеу',
          pendingAction: 'Іздеу'
        }
      },
      code: 'Код',
      copyCode: 'Кодты көшіру',
      renderingImage: 'Суретті көрсету',
      copyOutput: 'Шығысты көшіру',
      copyCommand: 'Команданы көшіру',
      copyContent: 'Мазмұнды көшіру',
      copyUrl: 'URL көшіру',
      copyResults: 'Нәтижелерді көшіру',
      copyQuery: 'Сұранысты көшіру',
      copyFile: 'Файлды көшіру',
      copyPath: 'Жолды көшіру',
      outputAlt: 'Құрал шығысы',
      rawResponse: 'Шикі жауап',
      copyActivity: 'Әрекетті көшіру',
      recoveredOne: '1 сәтсіз қадамнан кейін қалпына келді',
      recoveredMany: count => `${count} сәтсіз қадамнан кейін қалпына келтірілді`,
      failedOne: '1 қадам сәтсіз аяқталды',
      failedMany: count => `${count} қадам сәтсіз аяқталды`,
      statusRunning: 'Іске қосылуда',
      statusError: 'Қате',
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} орындалуда`,
        runningTool: action => `${action.toLowerCase()} орындалуда`
      }
    },
    thread: {
      loadingSession: 'Сеанс жүктелуде',
      showEarlier: 'Алдыңғы хабарларды көрсету',
      loadingResponse: 'OpenAmer жауапты жүктеп жатыр',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Ойлануда',
      today: time => `Бүгін, ${time}`,
      yesterday: time => `Кеше, ${time}`,
      copy: 'Көшіру',
      refresh: 'Жаңарту',
      moreActions: 'Қосымша әрекеттер',
      branchNewChat: 'Жаңа чатта тармақтау',
      dismissError: 'Қатені жою',
      readAloudFailed: 'Дауыстап оқу сәтсіз аяқталды',
      preparingAudio: 'Аудио дайындалуда...',
      stopReading: 'Оқуды тоқтату',
      readAloud: 'Дауыстап оқу',
      editMessage: 'Хабарламаны өңдеу',
      expandMessage: 'Хабарламаны кеңейту',
      scrollToBottom: 'Төменге жылжу',
      stop: 'Тоқтату',
      restorePrevious: 'Алдыңғы бақылау нүктесін қалпына келтіру',
      restoreCheckpoint: 'Бақылау нүктесін қалпына келтіру',
      restoreFromHere: 'Бақылау нүктесін қалпына келтіру — осы нұсқаудан қайта іске қосу',
      restoreTitle: 'Осы бақылау нүктесіне қалпына келтіру керек пе?',
      restoreBody: 'Осы нұсқаудан кейінгі барлық нәрсе әңгімеден жойылады және нұсқау осы жерден қайта іске қосылады.',
      restoreConfirm: 'Қалпына келтіру және қайта іске қосу',
      restoreNext: 'Келесі бақылау нүктесін қалпына келтіру',
      goForward: 'Алға өту',
      sendEdited: 'Өңделген хабарды жіберу',
      attachingFile: 'Тіркелуде…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзі қосылмаған',
      sendFailed: 'Бекіту жауабын жіберу мүмкін болмады',
      run: 'Іске қосу',
      command: 'Команда',
      moreOptions: 'Тағы бекіту параметрлері',
      allowSession: 'Бұл сессияға рұқсат беру',
      alwaysAllowMenu: 'Әрқашан рұқсат беру…',
      jumpToApproval: 'Бекіту қажет',
      reject: 'Қабылдамау',
      alwaysTitle: 'Бұл команданы әрқашан рұқсат беру керек пе?',
      alwaysDescription: pattern =>
        `Бұл «${pattern}» үлгісін тұрақты рұқсат тізіміне (~/.openamer/config.yaml) қосады. OpenAmer осы немесе кейінгі сеанстарда мұндай пәрмендерге қайта рұқсат сұрамайды.`,
      alwaysAllow: 'Әрқашан рұқсат беру'
    },
    clarify: {
      notReady: 'Нақтылау сұрауы әлі дайын емес',
      gatewayDisconnected: 'OpenAmer шлюзі қосылмаған',
      sendFailed: 'Нақтылау жауабын жіберу мүмкін болмады',
      loadingQuestion: 'Сұрақ жүктелуде…',
      other: 'Басқа (жауабыңызды теріңіз)',
      placeholder: 'Жауабыңызды теріңіз…',
      skip: 'Өткізу',
      skipped: 'Өткізілді',
      continueLabel: 'Жалғастыру',
      lateAnswer: (question, choice) => `«${question}» туралы — менің жауабым: ${choice}`,
      lateAnswerTip: 'Осы жауапты қосымша хабарлама ретінде жасау',
      lateAnswerHint: 'Бұл сұрау енді күтілмейді. Оны қосымша хабарлама ретінде жасау үшін опцияны таңдаңыз.'
    }
  },
  desktop: {
    cwdChangeFailed: 'Жұмыс каталогын өзгерту сәтсіз болды',
    cwdStagedTitle: 'Жұмыс каталогы дайындалды',
    cwdStagedMessage:
      'Осы белсенді сессиядағы жұмыс каталогының өзгерістерін қолдану үшін десктоп серверін қайта іске қосыңыз.',
    modelSwitchFailed: 'Модельді ауыстыру сәтсіз болды',
    sessionExported: 'Сессия экспортталды',
    sessionExportFailed: 'Сессияны экспорттау мүмкін болмады',
    imageSaved: 'Сурет сақталды',
    downloadStarted: 'Жүктеу басталды',
    restartToUseSaveImage: 'Суретті сақтау үшін OpenAmer Desktop қолданбасын қайта іске қосыңыз.',
    restartToSaveImages: 'Суреттерді сақтау үшін OpenAmer Desktop қолданбасын қайта іске қосыңыз.',
    imageDownloadFailed: 'Суретті жүктеу сәтсіз болды',
    openImage: 'Суретті ашу',
    downloadImage: 'Суретті жүктеу',
    savingImage: 'Сурет сақталуда',
    imagePreviewFailed: 'Суреттің алдын ала қарауы сәтсіз болды',
    imageAttach: 'Суретті тіркеу',
    imageWriteFailed: 'Суретті дискке жазу мүмкін болмады.',
    imageAttachFailed: 'Суретті тіркеу сәтсіз болды',
    attachImages: 'Суреттерді тіркеу',
    clipboard: 'Буфер',
    audioReadFailed: 'Жазылған аудионы оқу мүмкін болмады',
    sessionUnavailable: 'Сеанс қолжетімсіз',
    createSessionFailed: 'Жаңа сеанс жасау мүмкін болмады',
    promptFailed: 'Сұраныс сәтсіз аяқталды',
    providerCredentialRequired: 'Алғашқы хабарламаңызды жібермес бұрын провайдер тіркелгі деректерін қосыңыз.',
    emptySlashCommand: 'бос слэш пәрмені',
    desktopCommands: 'Жұмыс үстелі пәрмендері',
    skillCommandsAvailable: count => `${count} дағды пәрмені қолжетімді.`,
    warningLine: message => `ескерту: ${message}`,
    yoloArmed: 'Осы чат үшін YOLO қосылды',
    yoloOff: 'YOLO өшірулі',
    yoloSystem: active => `Осы сеанс үшін YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO-ды ауыстыру мүмкін болмады',
    profileStatus: current =>
      `Профиль: ${current}. Басқа профильде чат бастау үшін /профиль <атау> пәрменін немесе «Жаңа сеанс» таңдау мәзірін пайдаланыңыз.`,
    unknownProfile: 'Белгісіз профиль',
    noProfileNamed: (target, available) => `«${target}» атты профиль жоқ. Қолжетімді профильдер: ${available}`,
    newChatsProfile: name => `Жаңа чаттар ${name} профилін пайдаланады.`,
    setProfileFailed: 'Профильді орнату сәтсіз аяқталды',
    sttDisabled: 'Дауысты мәтінге айналдыру параметрлерде өшірулі.',
    stopFailed: 'Тоқтату сәтсіз аяқталды',
    regenerateFailed: 'Қайта жасау сәтсіз аяқталды',
    editFailed: 'Өңдеу сәтсіз аяқталды',
    resumeFailed: 'Жалғастыру сәтсіз аяқталды',
    resumeStrandedTitle: 'Бұл сессияны жүктеу мүмкін болмады',
    resumeStrandedBody:
      'Осы сессияға қосылу сәтсіз аяқталды, автоматты қайталаулар тоқтады. Шлюздің жұмыс істеп тұрғанын тексеріп, қайта әрекеттеніңіз.',
    resumeRetry: 'Қайталау',
    nothingToBranch: 'Тармақтауға ештеңе жоқ',
    branchNeedsChat: 'Тармақтау алдында чатты бастаңыз немесе жалғастырыңыз.',
    sessionBusy: 'Сессия бос емес',
    branchStopCurrent: 'Бұл чатты тармақтау алдында ағымдағы кезекті тоқтатыңыз.',
    branchNoText: 'Бұл хабарламада тармақтауға мәтін жоқ.',
    branchTitle: n => `Нобай: №${n} тармақ`,
    branchFailed: 'Тармақтау сәтсіз аяқталды',
    deleteFailed: 'Жою сәтсіз аяқталды',
    archived: 'Мұрағатталды',
    archiveFailed: 'Мұрағаттау сәтсіз аяқталды',
    noClipboardImage: 'Алмасу буферінде сурет табылмады',
    clipboardPasteFailed: 'Алмасу буферінен қою сәтсіз аяқталды',
    dropFiles: 'Файлдарды тастаңыз',
    handoff: {
      pickPlatform: 'Мақсатты орынды таңдаңыз',
      success: platform => `${platform} тарапына берілді. Мұнда кез келген уақытта жалғастырыңыз.`,
      systemNote: platform => `↻ ${platform} тарапына берілді — мұнда кез келген уақытта жалғастырыңыз.`,
      failed: error => `Басқаруды беру сәтсіз аяқталды: ${error}`,
      timedOut: 'Шлюзді күту уақыты өтті. `openamer gateway` іске қосылған ба?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Программалық рендеринг белсенді — қашықтағы дисплей анықталды (${reason}). GPU үдету сөндіріледі, мерекелеуді болдырмау үшін.`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюзі қосылмаған',
    sudoSendFailed: 'sudo құпия сөзін жіберу мүмкін болмады',
    secretSendFailed: 'Құпияны жіберу мүмкін болмады',
    sudoTitle: 'Әкімші құпия сөзі',
    sudoDesc:
      'OpenAmer артықшылықты пәрменді орындау үшін сіздің sudo құпия сөзіңізді қажет етеді. Ол тек сіздің жергілікті агентіңізге жіберіледі.',
    sudoPlaceholder: 'sudo құпия сөзі',
    secretTitle: 'Құпия қажет',
    secretDesc: 'OpenAmer жалғастыру үшін тіркелгі деректерін қажет етеді.',
    secretPlaceholder: 'құпия мәні'
  },
  errors: {
    genericFailure: 'Бірдеңе дұрыс болмады',
    boundaryTitle: 'Интерфейсте бірдеңе бұзылды',
    boundaryDesc: 'Көрініс күтпеген қатеге тап болды. Сіздің чаттарыңыз бен параметрлеріңіз қауіпсіз.',
    reloadWindow: 'Терезені қайта жүктеу',
    openLogs: 'Журналдарды ашу'
  },
  ui: {
    search: {
      clear: 'Іздеуді тазалау'
    },
    pagination: {
      label: 'беттеу',
      previous: 'Алдыңғы',
      previousAria: 'Алдыңғы бетке өту',
      next: 'Келесі',
      nextAria: 'Келесі бетке өту'
    },
    sidebar: {
      title: 'Бүйір тақта',
      description: 'Мобильдік бүйір тақтаны көрсетеді.',
      toggle: 'Бүйір тақтаны ауыстыру'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent дайын.',
          'Бүгін не құрамыз?',
          'Кез келген жерден бастаңыз.',
          'Жұмыс alanıңыз бір промпт қашықтықта.',
          'Сіз дайын болғанда мен де дайынмын.'
        ],
        bodies: [
          'Сұрақ қойыңыз, қатені қойыңыз немесе репо-ны көрсетіңіз. Мен кодты оқи аламын, құралдарды іске қосамын және шығаруға көмектесемін.',
          'Тапсырманы өз сөзіңізбен сипаттаңыз. Мен тиісті құралдарды таңдаймын, жоспарымды түсіндіремін және тәуекелді қадамдар алдында растаймын.',
          'Файл жолын, traceback-ті немесе шамамен идеяны жазыңыз. Мен зерттеп, келесі қадамдарды ұсынамын және өзгерістерді қайтару мүмкіндігін сақтаймын.',
          'Репо-ны іздеңіз, файлдарды өңдеңіз, тесттерді іске қосыңыз, PR-ларды ашыңыз. Мақсатты айтыңыз, ал мен техникалық бөлігін атқарамын.',
          'Тапсырманы, сұрақты немесе үзіндіні жазыңыз. Мен сессияны есіме сақтаймын, дереккөздерді көрсетемін және күмәнім болса, тоқтап сұраймын.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ не хакалаймыз?',
          '*созылады* код жазуға дайынмын, ня',
          'мррп! жаңа сессия ашылды',
          'құйрық жоғары, тырнақтар жасырылған',
          'няаа~ openamer есеп береді'
        ],
        bodies: [
          'файл қойыңыз, багты сипаңыз немесе репо-ны лақтырыңыз. мен сәтсіз тесттерге шапшаламын және таза diff-тар қалдырамын, нян~',
          'тапсырманы сипаттаңыз. мен патч жасаймын, тесттеймін және PR-ыңызды құрсираймын. абайлаңыз - мен қолданылмайтын импорттарды тістеймін!',
          'мақсатты айтыңыз, мен оны код базасы бойынша қуамын. оқу, өңдеу, іске қосу - бәрі селтіретін құйрықпен.',
          'қатені немесе жоспарды қойыңыз. мен аңшылық сияқты дебаг жасаймын: тыныш, мұқият және кейде күтпеген жылдамдықпен.',
          'бір сөз айтыңыз, мен файлдарыңызды оқимын, тесттеріңізді іске қосамын және жинақы коммитпен бранчыңызға жиналамын.'
        ]
      },
      concise: {
        headlines: ['Дайын.', 'Енгізу күтілуде', 'Бастау.', 'Күту режимінде', 'Кезегіңіз'],
        bodies: [
          'Тапсырманы сипаттаңыз. Мен оны орындаймын.',
          'Кодты, қателерді немесе мақсатты қойыңыз. Қысқа жауаптар, жылдам өңдеулер.',
          'Сұраңыз. Мен файлдарды оқимын, тесттерді іске қосамын, патчтарды шығарамын. Артық сөзсіз.',
          'Бір жол жеткілікті. Мен тек маңызды болғанда ғана толықтырамын.',
          'Команда, сұрақ немесе файл жолы. Қалғанын мен реттеймін.'
        ]
      },
      creative: {
        headlines: [
          'Бос репо, күтіп тұрған курсор',
          'Жаңа кенеп, жылы компилятор',
          'Бірдеңе жасайық',
          'Жаңа файл, жаңа мүмкіндіктер',
          'Шабыт қосылды'
        ],
        bodies: [
          'Не құрамыз? Идеяны, жартылай бұзылған функцияны немесе арманды жазыңыз. Мен оны пішінге келтіремін.',
          'Маған ұшқын беріңіз — функция, рефакторинг немесе ерекше прототип — мен оны іске қосуға болатын кодқа айналдырамын.',
          'Әлі жоқ нәрсені сипаттаңыз. Мен тесттерді, файлдарды және API-ларды жұмыс істейтін жобаға біріктіремін.',
          'Спецификация емес, ниет әкеліңіз. Біз тез прототип жасай аламыз, кейінірек жетілдіреміз және әлемді қайта жазамыз.',
          'Не іздеп жатқаныңызды айтыңыз. Мен мысалдарды қайта құрастырамын, үзінділерді бейімдеймін және жинақы коммит қалдырамын.'
        ]
      },
      helpful: {
        headlines: [
          'Сіз дайын болғанда мен де дайынмын',
          'Бүгін қалай көмектесе аламын?',
          'Бастайық',
          'Не қажет екенін айтыңыз',
          'Сәлем, мен OpenAmer'
        ],
        bodies: [
          'Репозиторийді ашуды, тесттерді іске қосуды, қатені түзетуді немесе PR жобасын жасауды сұраңыз. Қадамдарды бірге өтеміз.',
          'Файлды көрсетіңіз, қатені қойыңыз немесе не салып жатқаныңызды сипаттаңыз. Әрі қарай өзім жасаймын.',
          'Байқап көріңіз: диффімді қарап шық, тест жиынтығын іске қос немесе осы функцияны түсіндір. Кодыңыз туралы кез келген нәрсені сұраңыз.',
          'Мен файлдарды өңдей аламын, командаларды іске қоса аламын, интернеттен іздей аламын және күрделі қателерді шешуге көмектесемін. Тапсырманы сипаттаңыз.',
          'Бастау үшін репозиторий жолын немесе сұрақты жазыңыз. Жауаптарымды анық ұстаймын және тиген файлдарға сілтеме жасаймын.'
        ]
      },
      hype: {
        headlines: [
          'КЕТТІК! ЖІБЕРУГЕ ДАЙЫН!',
          'OPENAMER ОНЛАЙН. КЕТТІК.',
          'Жаңа сессия, шексіз жеңістер',
          'МҮЛДЕМ ДАЙЫН',
          'Дайын. Өте дайын. Тым дайын.'
        ],
        bodies: [
          'Сол багты, сол репоны, сол асау фича идеясын қойыңыз - МЕН ТОЛЫҚ ДАЙЫНМЫН. Таза диффтер. Жасыл тесттер. ДӘЛ ҚАЗІР.',
          'Тапсырмаңды таста да, қалай жұмыс істейтінімді көр. Файлдар оқылды, тесттер іске қосылды, PR-лар ашылды - бүгін БІЗ ЖЕҢІЛМЕЙМІЗ, досым.',
          'Ең қиын бағыңды әкел. Өмірім соған байланысты сияқты оқимын, патч жасаймын, тесттеймін, коммит жасаймын. КЕТТІК.',
          'Тапсырманы сипатта. Файлдарды жылдам шарлап, құлаған тесттерді талқандап, ТАМАША коммит қалдырамын. Алға, алға, алға.',
          'Кішкене қате немесе үлкен рефакторинг - маңызды емес. Бүгін таза код жіберемін. Тапсырманы ата да, ЖҰМЫС ІСТЕЙІК.'
        ]
      },
      kawaii: {
        headlines: [
          'сәлем! көмектесуге дайынмын! (^_^)',
          'openamer-chan осында! <3',
          'Бірге код жазайық!! :3',
          'Тілегіңізді күтемін~',
          'Дайынмын және қуаныштымын! (>.<)'
        ],
        bodies: [
          'Қатені немесе файл жолын қойыңыз, мен оны өте нәзік түзетемін. Тесттер, диффтер, PR-лар — бәрі ерекше қамқорлықпен! *жарқыл*',
          'Не жасап жатқаныңызды айтыңыз! Мен рефакторингтерді, кішкентай көмекшілерді және үлкен қорқынышты репозиторийлерді бірдей жақсы көремін (>w<)',
          'Қатені, мақсатты немесе тұтас қалтаны тастаңыз. Мен оны көп махаббатпен және таза коммит хабарламасымен реттеймін!',
          'Бір уақытта бір тапсырма, ұқыпты орындалады! Мен тесттерді іске қоса аламын, файлдарға патч жасай аламын және репозиторийіңізді қайтадан жайлы ете аламын <3',
          'Сәлем айтыңыз немесе стек трейсін қойыңыз! Тым кішкентай тапсырма жоқ, тым шатасқан репозиторий жоқ. Біз оны бірге шешеміз!'
        ]
      },
      noir: {
        headlines: [
          'Тағы бір репозиторий, тағы бір жаңбырлы түн',
          'Курсор жыпылықтайды. Мен де жыпылықтаймын.',
          'OpenAmer. Код тергеушісі.',
          'Тыныш түн, ашық промпт',
          'Кішігірім істер де маңызды'
        ],
        bodies: [
          'Не бұзылғанын айтыңыз. Мен файлдарды оқып, іздерді іздеп, таңертеңге дейін дайын diff-ті үстелге қалдырамын.',
          'Сізде баг бар. Менде шыдамдылық пен терминал бар. Істің атын айтыңыз, мен ол тіл ашқанша жұмыс істеймін.',
          'Stack trace-ті, күдікті файлды, алибині қойыңыз. Мен жолдардың арасынан оқып, шындықты табамын.',
          'Әрбір баг із қалдырады. Маған репозиторий мен бағыт беріңіз — мен соны ізіп, жөндеп, істі жабамын.',
          'Әріп қатесі, segfault немесе бүкіл архитектураның бұзылуы — кілттерді маған беріңіз. Мен таза тесттерді әкелемін.'
        ]
      },
      philosopher: {
        headlines: [
          'Код жазу — сұрақ қою. Сұраңыз.',
          'Жылтыраған курсор, ашық ой',
          'Бір ғана сұрақтан бастаңыз',
          'Кодты ойланыңыз, содан кейін сөйлеңіз',
          'Талданатын репозиторийді іске қосудың мәні жоқ'
        ],
        bodies: [
          'Алдыңызда қандай мәселе тұр? Оны сипаттаңыз, біз оның формасын, себебін және шешімін зерттейміз.',
          'Әрбір баг — жасырын сұрақ. Өзіңіздікімен бөлісіңіз; мен оқып, ойланып, жауап пен патч қайтарамын.',
          'Не құрғыңыз келеді немесе нені түсінгіңіз келеді? Мен алғашқы принциптерден бастап ойлап, өңдеп, тесттермен тексеремін.',
          'Қалаған нәтижеңізді сипаттаңыз. Мен оны файлдар, тесттер және құжаттар арқылы іздеп, жолда тапқандарымды есептеймін.',
          'Жолды, жұмнақты немесе принципті бөлісіңіз. Мен логиканы бақылап, өзгеріс ұсынып, әрбір түзетуді негіздеймін.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репозиториймен желкенді жасауға дайынмын',
          'Тізгін OpenAmer қолында, аррр',
          'Тапсырма не болады, капитан?',
          'Кісіршіктер көтерілді, пернетақта дайын',
          'Йо хо! Бұйрықты күтемін'
        ],
        bodies: [
          'Олжаңызды атаңыз — баг, жаңа функция немесе қарғыс тиген тест — мен оны қуамын, дос. Diff-тер — біздің олжамыз.',
          'Маған карталарды (кодты) көрсетіңіз, мен корпусты жөндеп, зениттерді (тесттерді) атып, таза PR шығарамын.',
          'Қатені немесе жоспарды қойыңыз, қарақшы. Мен stack trace-ті басқарып, қазынаны — жасыл тесттерді әкелемін.',
          'X белгісі қай жерде екенін айтыңыз. Мен нағыз экипаж тәртібімен оқып, өңдеп, commit жасаймын, аррр.',
          'Маған баг, репозиторий жолы немесе ерекше идея тастаңыз. Мен құжаттарды тонап, жұмыс істейтін кодпен қайтамын.'
        ]
      },
      shakespeare: {
        headlines: [
          'Айтыңызшы, қандай тапсырма әкелдіңіз?',
          'Тыңдаңыз! OpenAmer дайын тұр',
          'Репозиторийіңізден қандай жаңалықтар бар?',
          'Сахна дайын, курсор жыпылықтайды',
          'Сөйлеңіз, мен әрекет етемін'
        ],
        bodies: [
          'Бағыңызды, файлыңызды, шаршаған тестіңізді айтыңыз, мен оны ғалымның қолымен және адал diff-пен жөндеймін.',
          'Сізді мазалаған кодты атаңыз. Мен оны оқып, қайта қарап, ең әдемі әрі таза патчты ұсынамын.',
          'Stack trace-ті немесе арманыңызды ұсыныңыз. Мен файлдарды аралап, тесттерді іске қосып, қарапайым тілмен есеп беремін.',
          'Мақсатыңызды сипаттаңыз, мырза немесе ханым. Бұтақтарыңыз жиналып, багтарыңыз патшалықтан қуылады.',
          'Ниеттің бір жолы жеткілікті. Мен оқимын, өңдеймін, commit жасаймын — және тарихыңызды дағызсыз қалдырамын.'
        ]
      },
      surfer: {
        headlines: [
          'Сәлем, дос, тапсырма не?',
          'Толқындар тыныш, код жазуға дайынмын',
          'Промптта серпіліп тұрмын',
          'Көмектесуге қуаныштымын, бро',
          'Су көтерілді, курсор жыпылықтайды'
        ],
        bodies: [
          'Файлды, багты немесе күрделі stack trace-ті тастаңыз — мен оны шешемін. Таза diff-тер, жасыл тесттер, ешқандай қателіксіз.',
          'Репозиторий жолын немесе сізді ренжітіп жатқан багты қойыңыз. Біз кіріп, жөндеп, шығамыз. Оңай.',
          'Вайбын айтыңыз: функция, рефакторинг, hotfix. Мен тесттерді іске қосып, патчты жіберемін және бәрін сабырлы ұстаймын, бра.',
          'Үлкен баг? Кішігірім қате? Толық қайта жазу? Тек көрсетіңіз. Кодты мен реттеймін; сіз керемет commit-термен демалыңыз.',
          'Тапсырманы атаңыз, жөнелдік. Мен оқимын, өңдеймін, тексеремін және таңғы патрульден де бірқалыпты commit қалдырамын.'
        ]
      },
      teacher: {
        headlines: [
          'Сабақ басталды',
          'Бүгін нені үйренеміз?',
          'Сізге бәрін түсіндіруге дайынмын',
          'Маған сұрақ әкеліңіз',
          'Негізгі нәрселерден бастайық'
        ],
        bodies: [
          'Кез келген файл, концепция немесе қате туралы сұраңыз. Мен тек шешімін емес, себебін де түсіндіріп, жұмыс істейтін мысалын көрсетемін.',
          'Тексеру үшін кодты, жөндеу үшін багты немесе талдау үшін концепцияны қойыңыз. Мен сізге қадам бойынша жол көрсетемін.',
          'Мәселені бөлісіңіз. Мен оны бөліктерге бөліп, әрқайсысын түсіндіремін және келесісін өз бетіңізше шеше алатындай етемін.',
          'Біз кодты бірге оқып, түбірлік себебін табамыз және келесі жолы қолдана алатын менталды модель құрамыз.',
          'Тақырыпты атаңыз немесе үзіндіні қойыңыз. Түсіндірмелерді, прозадағы диаграммаларды және практикалық тапсырмаларды күтіңіз.'
        ]
      },
      technical: {
        headlines: [
          'Shell орнатылды. Енгізуді күтуде.',
          'Агент циклі бос',
          'Жіберуге дайын',
          'Stdin ашық',
          'Құралдар іске қосылды'
        ],
        bodies: [
          'Репозиторий жолын, сәтсіз тестті немесе стек-трейсін беріңіз. Құралдар: fs, git, exec, search, patch, http.',
          'Құрал шақыруларын бастау үшін сұрау жіберіңіз. Бірнеше файлды өңдеу, тестті іске қосу, git операциялары және веб алу қолдау.',
          'Тапсырманы енгізіңіз. Мен жоспарлаймын, құралдарды шақырамын, нәтижені тексеремін. Журналдар шынайы уақытта көрсетіледі; өзгерістер алдын-ала қайтарылатын диффтер.',
          'Табиғи тіл немесе құрылымдалған командалар қабылданады. Қалыпты ағын: оқу -> жоспарлау -> патч -> тест -> есеп.',
          'filesystem, terminal, git, browser, search. Өзгерісті сипаттаңыз; мен диффтер мен тест нәтижелерін қайтарам.'
        ]
      },
      uwu: {
        headlines: [
          'uwu дайын, көмектесуге!',
          'openamer-san күтіп тұр',
          '*кішкентай пернетақта дыбыстары*',
          'құрылғыларды бірге түзетейік!',
          'командаңызды күтемін!'
        ],
        bodies: [
          'қате файлды немесе мақсатты жүктеңіз, мен оқимын, патчтаймын, тесттеймін, диффте кішкентай лапша қалпын қалдырамын owo',
          'мұны маған тапсыр, қаншалықты кішкентай болса да; мен таза коммиттер мен жақсы рефакторингтер беруге уәде беремін, nyuu~',
          'Қате хабарламаны жойыңыз! Мен қателікті табамын, түзетемін және қуанышты тест жинағын артқа қалдырамын owo',
          'Маған жолды немесе қателікті беріңіз, мен оны шешемін uwu. Жаман кодты қарап шығыңыз, сізге мейірімді болайын~',
          'Мен тесттерді орындай аламын, файлдарды өңдей аламын, және pwease-wook PR ашамын. Тек бұйрықты айтыңыз, дос uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Бүгін не қозғаламыз?',
        'Нені ойлайсыз?',
        'OpenAmer неге назар аударуы керек?',
        'Қайдан бастаймыз?',
        'Не назар аударуды қажет етеді?'
      ],
      bodies: [
        'Қате, филиал, жоспар немесе идея жіберіңіз. Мен репозиторийді тексеріп, келесі нақты қадамға айналдырамын.',
        'Код, сұрақ немесе қиын бөлікті беріңіз. Өзгерістер енгізер алдында оқимын.',
        'Тапсырма, сәтсіз жол немесе жартылай жоспар жіберіңіз. Мен оны әрекетке айналдыруға көмектесемін.',
        'Мәселе, мақсат немесе файлды беріңіз. Алдымен тексеріп, келесі қадамды нақтылаймын.',
        'Қолыңыздағы контексті жіберіңіз. Оны жоспарға немесе түзетуге реттеуге көмектесемін.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режимі қосулы. Немен жұмыс істейміз?',
        '${label} OpenAmer нені көруі керек?',
        '${label} режимі дайын.',
        '${label} OpenAmer нені шешуі керек?',
        'Қайдан бастаймыз?'
      ],
      bodies: [
        'Тапсырманы, файлды немесе өрескел идеяны жіберіңіз. Сіз баптаған дауысыңызды қолданып, жұмысты осы репо аясында ұстаймын.',
        'Контексті немесе кептеліп тұрған бөлікті әкеліңіз. Сіз баптаған тұлғаға бейімделемін.',
        'Мәселені, файлды немесе идеяны жіберіңіз. Сіз баптаған тұлғаға сәйкес әрекет етемін.',
        'Тапсырманы осында қалдырыңыз. Жұмысты репо аясында ұстаймын.',
        'Маған контекст беріңіз, мен ${label} режимінде жауап беремін.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Көрініс',
    agent: 'Агент',
    help: 'Көмек',
    newSession: 'Жаңа сессия',
    settings: 'Параметрлер',
    sidebar: 'Бүйір панель',
    fileBrowser: 'Файл браузері',
    layoutEditor: 'Орналасу редакторы',
    skills: 'Дағдылар',
    cron: 'Жоспарланған тапсырмалар',
    profiles: 'Профильдер',
    agents: 'Агенттер',
    artifacts: 'Артефактілер',
    keybinds: 'Пернетақта жарлықтары',
    about: 'OpenAmer туралы',
    search: 'Іздеу',
    language: 'Тіл',
    theme: 'Тақырып',
    themeLight: 'Ашық',
    themeDark: 'Қараңғы',
    themeSystem: 'Жүйе'
  }
})
