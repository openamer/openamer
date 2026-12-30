import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mk — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mk = defineLocale({
  common: {
    error: 'Грешка',
    expand: 'Прошири',
    failed: 'Неуспешно',
    formatJson: 'Форматирај JSON',
    free: 'Бесплатно',
    loading: 'Се вчитува…',
    notSet: 'Не е поставено',
    refresh: 'Освежи',
    remove: 'Отстрани',
    replace: 'Замени',
    retry: 'Обиди се повторно',
    run: 'Изврши',
    send: 'Испрати',
    set: 'Постави',
    skip: 'Прескокни',
    update: 'Ажурирај',
    on: 'Вклучено',
    off: 'Исклучено',
    apply: 'Примени',
    back: 'Назад',
    save: 'Зачувај',
    saving: 'Зачувување…',
    cancel: 'Откажи',
    change: 'Промени',
    choose: 'Избери',
    clear: 'Исчисти',
    close: 'Затвори',
    collapse: 'Собері',
    confirm: 'Потврди',
    connect: 'Поврзи',
    connecting: 'Поврзување',
    continue: 'Продолжи',
    copied: 'Копирано',
    copy: 'Копирај',
    copyFailed: 'Копирањето не е успешно',
    delete: 'Избриши',
    docs: 'Документи',
    done: 'Готово',
    tryHint: term => `Пробај „${term}“`
  },
  fileMenu: {
    revealFinder: 'Прикажи во Finder',
    revealExplorer: 'Прикажи во File Explorer',
    revealFileManager: 'Отвори ја папката што ја содржи',
    revealInSidebar: 'Прикажи во дрвото на датотеки',
    copyPath: 'Копирај патека',
    copyRelativePath: 'Копирај релативна патека',
    rename: 'Преименувај…',
    delete: 'Избриши',
    renameTitle: 'Преименувај',
    renameLabel: 'Ново име',
    deleteTitle: name => `Да се избрише ${name}?`,
    deleteBody: 'Ќе биде преместено во корпата — можеш да го вратиш оттаму.',
    pathCopied: 'Патеката е копирана'
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs го одбил клучот за API (401).',
      gatewayAuthFailed: 'Автентикацијата на gateway не успеа — провери го вашиот API_SERVER_KEY.',
      methodNotAllowed:
        'Desktop backend-от го одбил барањето (405 Методата не е дозволена). Обиди се да го рестартираш OpenAmer Desktop.',
      microphonePermission: 'Дозволата за микрофон беше одбиена.',
      openaiRejectedApiKey: 'OpenAI го одбил клучот за API.',
      openaiTtsNeedsKey: 'OpenAI TTS му треба VOICE_TOOLS_OPENAI_KEY или OPENAI_API_KEY.',
      elevenLabsNeedsKey: 'ElevenLabs STT бара ELEVENLABS_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI го одби API клучот (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Конфигурирај превод од говор во текст за да користиш режим на глас.',
      couldNotStartSession: 'Не можеше да се започне сесија со глас',
      microphoneAccessDenied: 'Пристапот до микрофон е одбиен.',
      microphoneConstraintsUnsupported: 'Овај уред не ги поддржува ограничувањата за микрофон.',
      microphoneFailed: 'Микрофонот не успеа',
      microphoneInUse: 'Микрофонот веќе го користи друга апликација.',
      microphonePermissionDenied: 'Дозволата за микрофон беше одбиена.',
      microphoneStartFailed: 'Не можеше да се започне снимањето од микрофон.',
      microphoneUnsupported: 'Овај runtime не поддржува снимање од микрофон.',
      noMicrophone: 'Не беше пронајден микрофон.',
      noSpeechDetected: 'Не беше детектиран говор',
      playbackFailed: 'Репродукцијата на глас не успеа',
      recordingFailed: 'Снимањето на глас не успеа',
      transcriptionFailed: 'Транскрипцијата на глас не успеа',
      transcriptionUnavailable: 'Гласовидната транскрипција сè уште не е достапна.',
      tryRecordingAgain: 'Обидете се да снимите повторно.',
      unavailable: 'Гласот не е достапен'
    },
    native: {
      approvalTitle: 'Потребно е одобрување',
      approveAction: 'Одобри',
      rejectAction: 'Одбиј',
      inputTitle: 'Потребен е внес',
      inputBody: 'OpenAmer чека вашиот одговор.',
      turnDoneTitle: 'OpenAmer заврши',
      turnDoneBody: 'Одговорот е подготвен.',
      turnErrorTitle: 'Разговорот не успеа',
      backgroundDoneTitle: 'Задачата во заднина заврши',
      backgroundFailedTitle: 'Задачата во заднина не успеа',
      creditsTitle: 'Кредити'
    },
    region: 'Известувања',
    hide: 'Скрий',
    show: 'Прикажи',
    more: count => `уште ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Исчисти ги сите',
    dismiss: 'Затвори известување',
    details: 'Детали',
    copyDetail: 'Копирај детал',
    copyDetailFailed: 'Не можеше да се копира детаљот од известувањето',
    backendOutOfDateTitle: 'Бекендот е застарен',
    backendOutOfDateMessage:
      'Твојот OpenAmer бекенд е постар од оваа десктоп верзија и може да не работи правилно. Ажурирај за да ги усогласиш.',
    installMethodUnsupportedTitle: 'Неподдржан метод на инсталација',
    updateOpenAmer: 'Ажурирај OpenAmer',
    updateReadyTitle: 'Ажурирањето е подготвено',
    updateReadyMessage: count => `${count} нови измени ${count === 1 ? '' : 's'} се достапни.`,
    seeWhatsNew: 'Види што е ново'
  },
  billingBlock: {
    titleOpenamer: 'Нема повеќе кредити во OpenAmer',
    fallbackMessage: 'Вашата сметка нема кредити. Додадете кредити за да продолжите.',
    openBilling: 'Отвори плаќање',
    addCredits: 'Додај кредити',
    dismiss: 'Одземи',
    titleProvider: provider => `Нема кредити — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Скриј ја страничната лента',
    showSidebar: 'Прикажи странична лента',
    search: 'Пребарај',
    searchTitle: 'Пребарај сесии, погледи и дејства',
    swapSidebarSides: 'Замени ги страните на страничната лента',
    swapSidebarSidesTitle: 'Замени ги страните на сесиите и прелистувачот на датотеки',
    hideRightSidebar: 'Скрий ја десната странична лента',
    showRightSidebar: 'Прикажи ја десната странична лента',
    muteHaptics: 'Исклучи хаптика',
    unmuteHaptics: 'Вклучи хаптика',
    openSettings: 'Отвори поставки',
    openStarmap: 'Отвори го графот на меморија',
    openKeybinds: 'Кратенки на тастатура',
    layoutEditor: 'Уредувач на распоред',
    layoutEditorTitle: 'Уредувач на распоред — ⌘-клик го ресетира распоредот',
    minimize: 'Минимизирај',
    maximize: 'Максимизирај',
    closeWindow: 'Затвори'
  },
  keybinds: {
    set: 'Постави',
    categories: {
      composer: 'Композер',
      profiles: 'Профили',
      session: 'Сесија',
      navigation: 'Навигација',
      view: 'Приказ'
    },
    actions: {
      'keybinds.openPanel': 'Отвори краткињати на тастатурата',
      'nav.commandPalette': 'Отвори палетата со команди',
      'nav.commandCenter': 'Отвори командниот центар',
      'nav.settings': 'Отвори поставките',
      'nav.profiles': 'Отвори профилите',
      'nav.skills': 'Отвори вештините',
      'nav.messaging': 'Отвори пораките',
      'nav.artifacts': 'Отвори артефактите',
      'nav.cron': 'Отвори закажаните задачи',
      'nav.agents': 'Отвори агентите',
      'session.new': 'Нова сесија',
      'session.newTab': 'Нова сесија во таб',
      'session.newWindow': 'Нов прозорец',
      'session.next': 'Следна сесија',
      'session.prev': 'Претходна сесија',
      'session.slot.1': 'Префрли на неодавна сесија 1',
      'session.slot.2': 'Префрли на неодавна сесија 2',
      'session.slot.3': 'Префрли на неодавна сесија 3',
      'session.slot.4': 'Префрли на неодавна сесија 4',
      'session.slot.5': 'Префрли на неодавна сесија 5',
      'session.slot.6': 'Префрли на неодавна сесија 6',
      'session.slot.7': 'Префрли на неодавна сесија 7',
      'session.slot.8': 'Префрли на неодавна сесија 8',
      'session.slot.9': 'Префрли на неодавна сесија 9',
      'session.focusSearch': 'Пребарај сесии',
      'session.togglePin': 'Закачи/откачи ја тековната сесија',
      'workspace.newWorktree': 'Нова работна копија',
      'composer.focus': 'Фокусирај се на полето за пишување',
      'composer.modelPicker': 'Отвори изборник на модели',
      'composer.voice': 'Почни/запри говорен разговор',
      'view.toggleSidebar': 'Прикажи/скриј страничната лента со сесии',
      'view.toggleRightSidebar': 'Прикажи/скриј прегледувачот на датотеки',
      'view.toggleReview': 'Прикажи/скриј панелот за преглед',
      'view.showFiles': 'Прикажи го прегледувачот на датотеки',
      'view.showTerminal': 'Вклучи/исклучи терминал',
      'view.newTerminal': 'Нов терминал',
      'view.nextTerminal': 'Следен терминал',
      'view.prevTerminal': 'Претходен терминал',
      'view.closeTerminal': 'Затвори терминал',
      'view.terminalSelection': 'Испрати го изборот од терминалот во композиторот',
      'view.closeTab': 'Затвори јазичка',
      'view.reopenTab': 'Повторно отвори затворена јазичка',
      'view.flipPanes': 'Замени ги страните на страничната лента',
      'appearance.toggleMode': 'Смени меѓу светла и темна тема',
      'profile.default': 'Смени на стандардниот профил',
      'profile.switch.1': 'Смени на профил 1',
      'profile.switch.2': 'Смени на профил 2',
      'profile.switch.3': 'Смени на профил 3',
      'profile.switch.4': 'Смени на профил 4',
      'profile.switch.5': 'Смени на профил 5',
      'profile.switch.6': 'Смени на профил 6',
      'profile.switch.7': 'Смени на профил 7',
      'profile.switch.8': 'Смени на профил 8',
      'profile.switch.9': 'Смени на профил 9',
      'profile.switch.10': 'Префрли на профил 10',
      'profile.switch.11': 'Префрли на профил 11',
      'profile.switch.12': 'Префрли на профил 12',
      'profile.switch.13': 'Префрли на профил 13',
      'profile.switch.14': 'Префрли на профил 14',
      'profile.switch.15': 'Префрли на профил 15',
      'profile.switch.16': 'Префрли на профил 16',
      'profile.switch.17': 'Префрли на профил 17',
      'profile.switch.18': 'Префрли на профил 18',
      'profile.next': 'Следен профил',
      'profile.prev': 'Претходен профил',
      'profile.toggleAll': 'Вклучи/исклучи приказ на сите профили',
      'profile.create': 'Создај профил',
      'composer.send': 'Испрати порака',
      'composer.newline': 'Вклучи нов ред',
      'composer.steer': 'Насочи го тековниот текст',
      'composer.queue': 'Стави порака на чекање',
      'composer.sendQueued': 'Испрати го следниот текст од чекањето',
      'composer.mention': 'Наведи датотеки, папки, URL-ови',
      'composer.slash': 'Палета со команди со /',
      'composer.help': 'Брза помош',
      'composer.history': 'Циклување на поповер / историја',
      'composer.cancel': 'Затвори поповер · откажи извршување'
    },
    title: 'Кратенки на тастатура',
    subtitle: open => `Кликни кратенка за да ја смениш · ${open} повторно го отвора овој панел.`,
    search: 'Пребарај кратенки…',
    rebind: 'Смени врска',
    reset: 'Врати на стандардно',
    resetAll: 'Врати сè',
    pressKey: 'Притисни копче…',
    conflictWith: label => `Исто така врзано за „${label}“`
  },
  language: {
    label: 'Јазик',
    description: 'Изберете го јазикот за работната површина.',
    saving: 'Зачувување на јазикот…',
    saveError: 'Ажурирањето на јазикот не успеа',
    switchTo: 'Смени јазик',
    searchPlaceholder: 'Пребарај јазици…',
    noResults: 'Не се пронајдени јазици'
  },
  settings: {
    closeSettings: 'Затвори ги поставките',
    exportConfig: 'Извези ја конфигурацијата',
    importConfig: 'Увези ја конфигурацијата',
    resetToDefaults: 'Ресетирај на стандардните поставки',
    resetConfirm: 'Да ли сите поставки да се ресетираат на стандардните на OpenAmer?',
    exportFailed: 'Извозот не успеа',
    resetFailed: 'Ресетирањето не успеа',
    nav: {
      providers: 'Провајдери',
      providerAccounts: 'Сметки',
      providerApiKeys: 'API клучеви',
      providerCustomEndpoints: 'Прилагодени крајни точки',
      gateway: 'Порта',
      apiKeys: 'Алати и клучеви',
      keybinds: 'Кратки тастатурни патеки',
      keysTools: 'Алати',
      keysSettings: 'Поставки',
      archivedChats: 'Архивирани разговори',
      about: 'За',
      billing: 'Фактурирање',
      notifications: 'Известувања',
      plugins: 'Додатоци',
      mcp: 'MCP',
      groups: {
        chat: 'Разговор и одговори',
        connect: 'Пристап и клучеви',
        behavior: 'Однесување',
        surface: 'Интерфејс',
        system: 'Систем'
      },
      appearanceViews: {
        display: 'Приказ',
        language: 'Јазик',
        pet: 'Придружник',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Главен модел',
        fallback: 'Резервни модели',
        auxiliary: 'Помошни модели',
        subagents: 'Под-агенти',
        moa: 'Мешавина од агенти'
      }
    },
    plugins: {
      empty: 'Сè уште нема инсталирани десктоп-плагини.',
      kinds: {
        bundled: 'вграден',
        disk: 'на диск',
        runtime: 'извршување'
      },
      title: 'Додатоци за десктоп',
      blurb:
        'UI продолженија вградени во оваа апликација — вклучени со верзијата или додадени во папката `desktop-plugins` (вклучително и оние што ги запишува OpenAmer). Исклучувањето веднаш го отстранува додатокот и останува важечко по рестартирањето.',
      openFolder: 'Отвори папката со додатоци',
      rescan: 'Повторно скенирање',
      reveal: 'Прикажи во менаџерот на датотеки',
      enable: 'Овозможи',
      disable: 'Исклучи',
      failed: 'Неуспешно',
      count: n => `${n} инсталирани`,
      manage: 'Управувај со додатоци за агентот'
    },
    notifications: {
      title: 'Известувања',
      intro:
        'Содствени десктоп-известувања, одделни од известувањата во апликацијата. Тие се локални за уредоток — секој компјутер ги чува своите поставки.',
      enableAll: 'Овозможи известувања',
      enableAllDesc: 'Главен префрлик. Исклучете го ова за да ги заглушите сите известувања подолу.',
      focusedHint: 'Известувањата за завршување се активираат само додека OpenAmer е во заднина.',
      kinds: {
        approval: {
          label: 'Потребно е одобрување',
          description: 'Една команда чека да ја одобрите или одбиете.'
        },
        input: {
          label: 'Потребен е внес',
          description: 'OpenAmer постави прашање или бара лозинка или тајна.'
        },
        turnDone: {
          label: 'Одговорот е подготвен',
          description: 'Еден чекор заврши додека OpenAmer беше во заднина.'
        },
        turnError: {
          label: 'Чекорот е неуспешен',
          description: 'Еден чекор заврши со грешка.'
        },
        backgroundDone: {
          label: 'Задачата во заднина заврши',
          description: 'Терминална команда во заднина заврши.'
        },
        credits: {
          label: 'Известувања за кредити',
          description: 'Пристапот до кредитот е паузиран или возобновен.'
        }
      },
      test: 'Испрати тест известување',
      testTitle: 'OpenAmer',
      testBody: 'Известувањата работат.',
      testSent:
        'Тестот е испратен. Ако ништо не се појави, проверете ги дозволите за известувања на вашиот ОС и Фокус/Не ја возмутувај.',
      testUnsupported: 'Овој систем не поддржува вградени известувања.',
      completionSoundTitle: 'Звук при завршување',
      completionSoundDesc: 'Се пушта кога агентот завршува со ред. Изберете поставка и испробете ја тука.',
      completionSoundPreview: 'Приказ'
    },
    sections: {
      model: 'Модел',
      chat: 'Разговор',
      appearance: 'Изглед',
      workspace: 'Работен простор',
      safety: 'Безбедност',
      memory: 'Меморија и контекст',
      voice: 'Глас',
      advanced: 'Напредно'
    },
    searchPlaceholder: {
      about: 'За OpenAmer Desktop',
      config: 'Пребарајте поставки...',
      gateway: 'Врска со gateway...',
      keys: 'Пребарај API клучеви...',
      mcp: 'Пребарај MCP сервери...',
      sessions: 'Пребарај архивирани сесии...'
    },
    modeOptions: {
      light: {
        label: 'Светол',
        description: 'Светли површини на работната површина'
      },
      dark: {
        label: 'Темен',
        description: 'Работен простор со намалено осветлување'
      },
      system: {
        label: 'Системски',
        description: 'Следи ја прилагодата на ОС'
      }
    },
    appearance: {
      title: 'Изглед',
      intro:
        'Ова се поставки за приказот само на работната површина. Режимот ја контролира осветленоста, а темата ја контролира палетата на акцентни бои и изгледот на површината за разговор.',
      colorMode: 'Режим на боја',
      colorModeDesc: 'Изберете фиксиран режим или дозволете на OpenAmer да ја следи системската поставка.',
      toolViewTitle: 'Приказ на повикувањата на алатите',
      toolViewDesc:
        '„Краток“ ги скрива суровите податоци од алатите, а „Технички“ го прикажува целосниот влез и излез.',
      uiScaleTitle: 'Размер на интерфејсот',
      translucencyTitle: 'Прозрачност на прозорецот',
      translucencyDesc: 'Видете ја вашата работна површина низ целиот прозорец. Само за macOS и Windows.',
      backdropTitle: 'Заднина на разговорот',
      backdropDesc: 'Бледото слика на статујата зад разговорот.',
      embedsTitle: 'Вградени вклучувања',
      embedsDesc:
        'Богати прегледи се вчитаат од трети страници (YouTube, X, …). „Прашај“ покажува резервно место сè дозволите секој од нив; „Секогаш“ ги вчитува автоматски; „Исклучено“ задржува обични врски.',
      embedsAsk: 'Прашај',
      embedsAlways: 'Секогаш',
      embedsOff: 'Исклучено',
      product: 'Производ',
      productDesc: 'Лесно разбирлива активност на алатките со кратки резимеа.',
      technical: 'Технички',
      technicalDesc: 'Вклучи ги необработените аргументи и резултати на алатките и деталите на нижко ниво.',
      themeTitle: 'Тема',
      themeDesc: 'Само палитри за десктоп. Избраниот режим се применува поверх нив.',
      installTitle: 'Инсталирај од VS Code',
      installDesc:
        'Залепете ID на проширување од Marketplace (на пр. dracula-theme.theme-dracula) за да ја претворите неговата тема на боја во десктоп палитра.',
      installButton: 'Инсталирај',
      installing: 'Инсталирање…',
      installError: 'Темата не можеше да се инсталира.',
      removeTheme: 'Отстрани тема',
      importedBadge: 'Увезено',
      pet: {
        title: 'Домашно миле',
        intro:
          'Усвои анимиран маскот од petdex што ќе се леви над апликацијата и ќе реагира на активностите во OpenAmer — ќе трчи додека се извршуваат алатките, ќе слави при успех и ќе се докачува при грешки.',
        restartHint:
          'На миленичињата им треба брзо рестартирање — апликацијата што работи е стартувана пред да се додаде оваа функција. Затворете ја и повторно отворете ја OpenAmer, потоа вратете се тука.',
        on: 'Вкл.',
        off: 'Искл.',
        scaleTitle: 'Големина',
        scaleDesc: 'Промени ја големината на левиот маскот. Се применува веднаш на сите места.',
        roamTitle: 'Лутање',
        roamDesc: 'Дозволи му на маскотот слободно да се движи низ прозорецот додека е празен.',
        chooseTitle: 'Избери маскот',
        chooseDesc: 'Избирањето го инсталира (ако е потребно) и го прави активен.',
        searchPlaceholder: 'Пребарај маскоти…',
        unreachable:
          'Не можеше да се достигне галеријата на petdex. Провери ја врската и отвори ја повторно оваа страница.',
        installedTag: 'инсталирано',
        generatedTag: 'Генерирано',
        deleteBody: 'Ова трајно го брише маскотот — не може повторно да се инсталира.',
        deleteConfirm: 'Избриши',
        renameTitle: 'Преименувај го маскотот',
        renamePlaceholder: 'Дај му име на маскотот',
        renameSave: 'Зачувај',
        noneAvailable: 'Во моментов нема достапни маскоти за вклучување.',
        turnOnFailed: 'Не можеше да се вклучи миленикот.',
        turnOffFailed: 'Не можеше да се исклучи миленикот.',
        noMatch: query => `Ниту едно милениче не одговара на „${query}“.`,
        countCapped: (cap, total) => `Прикажани ${cap} од ${total} — пиши за да стесниш.`,
        count: n => `${n} милениче${n === 1 ? '' : 's'}.`,
        uninstall: name => `Деинсталирај ${name}`,
        delete: name => `Избриши ${name}`,
        deleteTitle: name => `Да се избрише ${name}?`,
        rename: name => `Преименувај ${name}`,
        exportPet: name => `Извези ${name}`,
        adoptFailed: slug => `Не можеше да се посвои ${slug}`,
        uninstallFailed: slug => `Не можеше да се деинсталира ${slug}`,
        renameFailed: slug => `Не можеше да се преименува ${slug}`,
        exportFailed: slug => `Не можеше да се извезе ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Скалира текст и контроли во целата апликација. Cmd/Ctrl со +, - и 0 исто така работи. Тековно: ${percent}%.`,
      embedsReset: (count: number) => `Ресетирај ${count} дозволени ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Зачувано за профилот ${profile} — секој профил ја чува својата тема.`,
      installPlaceholder: 'издавач.екстензија',
      installed: name => `Инсталирано „${name}“.`,
      themeDescriptions: {
        cyberpunk: 'Неонско зелено на црна боја — матричен терминал',
        ember: 'Топла кармина и бронза — ковачки виби',
        midnight: 'Длабоко сино-виолетово со студени акценти',
        mono: 'Чиста сива скала — минимално и фокусирано',
        openamer: 'Стаклени неутрални тонови со сини акценти на OpenAmer',
        'openamer-2026': 'Неутрални сиви, близу-црни акции, таблет-композер — стандардот за 2026',
        slate: 'Хладна сиво-сина — тема насочена кон развој',
        'openamer-2027': 'Листерирана хартиjna канва, обсидиан темно, еден син сигнал — стандардот за 2027'
      },
      themeSearchPlaceholder: 'Пребарајте ги своите теми или во VS Code Marketplace…',
      themeMarketplaceTag: 'Од VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Верзијата не е достапна',
      updates: 'Ажурирања',
      checkNow: 'Провери сега',
      checking: 'Проверка…',
      seeWhatsNew: 'Вијте што е ново',
      updateNow: 'Ажурирај сега',
      releaseNotes: 'Белешки за изданието',
      onLatest: 'Најдете ја најновата верзија.',
      installing: 'Во моментов се инсталира ажурирање.',
      cantUpdate: 'Оваа верзија не може да се ажурира од самата апликација.',
      cantReach: 'Не можевме да пристапиме до серверот за ажурирања.',
      tapCheck: 'Допрете „Провери сега“ за да проверите дали има ажурирања.',
      justNowSuffix: '· токму сега',
      automaticUpdates: 'Автоматски ажурирања',
      automaticUpdatesDesc: 'OpenAmer автоматски проверува ажурирања во заднина и вести кога ќе биде готово.',
      never: 'никогаш',
      justNow: 'токму сега',
      heading: 'OpenAmer Десктоп',
      version: value => `Верзија ${value}`,
      updateReady: count => `Достапно е ново ажурирање (вклучени ${count} change${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Последна проверка ${age}`,
      branchCommit: (branch, commit) => `Гранка ${branch} · Комит ${commit}`,
      minAgo: count => `пред ${count} мин`,
      hoursAgo: count => `пред ${count} часа`,
      daysAgo: count => `пред ${count} дена`
    },
    config: {
      none: 'Ниту едно',
      noneParen: '(Ништо)',
      builtinOnly: 'Само вградени',
      notSet: 'Не е поставено',
      commaSeparated: 'Вредности одделени со запирки',
      loading: 'Се вчитува конфигурацијата на OpenAmer...',
      emptyTitle: 'Нема ништо за конфигурирање',
      emptyDesc: 'Овој дел нема прилагодливи поставки.',
      failedLoad: 'Поставките не можеа да се вчитат',
      autosaveFailed: 'Авто-зачувувањето не успеа',
      imported: 'Конфигурацијата е увезена',
      invalidJson: 'Неважечки JSON на конфигурацијата',
      keepAwakeTitle: 'Нека компјутерот не спие',
      keepAwakeDesc:
        'Спрете ја оваа машина да заспива за долги или ноќни извршувања да продолжат. Екранот сè уште може да се затемни.'
    },
    credentials: {
      pasteKey: 'Залепите клуч',
      optional: 'Незадолжително',
      enterValueFirst: 'Најпрво внесете вредност.',
      couldNotSave: 'Не можеше да се зачува податокот за автентикација.',
      remove: 'Отстрани',
      getKey: 'Добијте клуч',
      saving: 'Зачувување',
      pasteLabelKey: label => `Вметни ${label} клуч`
    },
    envActions: {
      credentialActions: 'Дейности со податоци за автентичност',
      manageInKeys: 'Управувај во API клучеви',
      docs: 'Документи',
      hideValue: 'Скрий ја вредноста',
      revealValue: 'Откриј ја вредноста',
      replace: 'Замени',
      set: 'Постави',
      clear: 'Исчисти',
      actionsFor: label => `Дејства за ${label}`
    },
    gateway: {
      loading: 'Се вчитуваат поставките на порталот...',
      unavailableTitle: 'Поставките на порталот се недостапни',
      unavailableDesc: 'IPC мостот на десктопот не ги овозможува поставките на порталот.',
      title: 'Врска со порталот',
      envOverride: 'Промена преку env',
      intro:
        'OpenAmer Desktop стандардно го стартува својот локален портал. Користете оддалечен портал кога сакате оваа апликација да го контролира веќе активен OpenAmer backend на друга машина или зад доверлив прокси. Изберете профил подолу за да му зададете сопствен оддалечен домаќин.',
      appliesTo: 'Се применува на',
      allProfiles: 'Сите профили',
      defaultConnection: 'Стандардна врска за секој профил што нема сопствена промена.',
      envOverrideTitle: 'Променливите на околината ја контролираат оваа десктоп сесија.',
      envOverrideDesc:
        'Почистете ги OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN за да ја користите зачуваната поставка подолу.',
      modeTitle: 'Начин на врска',
      localTitle: 'Локален gateway',
      localDesc: 'Започнете приватен OpenAmer бекенд на localhost. Ова е стандардното и работи офлајн.',
      inheritTitle: 'Користи стандарден gateway',
      inheritDesc: 'Отстранете го привременото поставување на профилот и користете стандардна врска.',
      remoteTitle: 'Далчински gateway',
      remoteDesc: 'Поврзете ја оваа десктоп апликација со далечен OpenAmer бекенд.',
      remoteAuthHint:
        'Хостованите gateway-и користат OAuth или корисничко име и лозинка; сопствените може да користат токен за сесија.',
      cloudDesc: 'Најавете се еднаш во OpenAmer Cloud и изберете од агентите на вашата сметка — без URL за лепење.',
      cloudSignIn: 'Најава во OpenAmer Cloud',
      cloudSignedIn: 'Најавени сте во OpenAmer Cloud',
      cloudNeedsSignIn: 'Најавете се во OpenAmer Cloud за да ги откриете агентите на вашата сметка.',
      cloudSignedInDesc: 'Сте најавени. Изберете агент подолу; сесијата автоматски се освежува.',
      cloudAgentsTitle: 'Вашите агенти',
      cloudOrgPickerTitle: 'Изберете организација',
      cloudOrgSelect: 'Избери',
      cloudOrgChange: 'Промени организација',
      cloudLoadingAgents: 'Се вчитуваат вашите агенти…',
      signOut: 'Излези',
      authTitle: 'Автентикација',
      authSignedInPassword:
        'Овој гејтвеј користи корисничко име и лозинка. Најавени сте; сесијата се освежува автоматски.',
      authSignedInOauth: 'Овој гејтвеј користи OAuth. Најавени сте; сесијата се освежува автоматски.',
      authNeedsPassword:
        'Овој гејтвеј користи корисничко име и лозинка. Најавете се за да ја овластите оваа десктоп апликација.',
      tokenTitle: 'Токен на сесија',
      tokenDesc:
        'Токенот на сесијата на контролната табла, кој се користи за пристап преку REST и WebSocket. Оставете празно за да го задржите зачуваниот токен.',
      savedToken: 'зачувано',
      pasteSessionToken: 'Вметнете токен на сесија',
      testRemote: 'Тестирај оддалечено',
      saveForRestart: 'Зачувај за следно рестартирање',
      saveAndReconnect: 'Зачувај и поврзи се повторно',
      diagnostics: 'Дијагностика',
      diagnosticsDesc:
        'Прикажете го desktop.log во вашиот менаџер на датотеки — корисно кога гејтвејот нема да се стартува.',
      openLogs: 'Отвори дневници',
      incompleteTitle: 'Оддалечениот гејтвеј е некомплетен',
      incompleteSignIn: 'Внесете оддалечен URL и најавете се пред да преминете на оддалечен режим.',
      incompleteToken: 'Внесете оддалечен URL и токен на сесија пред да преминете на оддалечен режим.',
      incompleteSignInTest: 'Внесете оддалечен URL и најавете се пред тестирањето.',
      incompleteTokenTest: 'Внесете оддалечен URL и токен на сесија пред тестирањето.',
      cloudNoAgents: {
        before: 'Не се пронајдени агенти на оваа сметка. Создајте еден во',
        linkText: 'OpenAmer порталот',
        after: ', потоа освежете.'
      },
      cloudRefresh: 'Освежи',
      cloudConnect: 'Повржи се',
      cloudConnecting: 'Поврзување…',
      cloudDiscoverFailed: 'Не можеа да се вчитат вашите агенти на OpenAmer Cloud',
      cloudConnectFailed: 'Не може да се поврзе со тој агент',
      cloudSignInFailed: 'Најавата во OpenAmer Cloud не успеа',
      cloudSignedOutTitle: 'Одјавени сте од OpenAmer Cloud',
      cloudSignedOutMessage: 'Сесијата на OpenAmer Cloud е исчистена.',
      cloudConnectedTitle: 'Поврзано',
      cloudConnectedPill: 'Поврзано',
      cloudAgentProvisioning: 'Во подготовка…',
      remoteUrlTitle: 'Далечинска URL-адреса',
      remoteUrlDesc:
        'Основна URL-адреса за backend-от на оддалечената контролна табла. Се поддржаат префикси на патеки, на пример /openamer.',
      probing: 'Проверка на методот на автентификација на gateway-от…',
      probeError:
        'Сè уште не може да се достигне овој gateway. Проверете ја URL-адресата — методот на автентификација ќе се прикаже откако ќе одговори.',
      signedIn: 'Најавени сте',
      signIn: 'Најава',
      enterUrlFirst: 'Најпрво внесете URL на оддалечената машина.',
      restartingTitle: 'Врската со оддалечениот gateway се рестартира',
      savedTitle: 'Поставките на gateway-от се зачувани',
      restartingMessage: 'OpenAmer Desktop ќе се поврзе повторно со зачуваните поставки — shell-от останува отворен.',
      savedMessage: 'Зачувано за следното рестартирање.',
      reachableTitle: 'Оддалечениот gateway е достапен',
      signedOutTitle: 'Изајаден',
      signedOutMessage: 'Сесијата со оддалечениот gateway е исчистена.',
      failedLoad: 'Поставките на gateway-от не можеа да се вчитаат',
      signInFailed: 'Најавата не е успешна',
      signOutFailed: 'Одјавата не е успешна',
      testFailed: 'Тестирањето на оддалечениот gateway не е успешно',
      applyFailed: 'Поставките на gateway-от не можеа да се применат',
      saveFailed: 'Поставките на gateway-от не можеа да се зачуваат',
      sshTitle: 'Поврзи преку SSH',
      sshDesc:
        'OpenAmer се стартува на оддалечената машина преку SSH и се тунелира до оваа апликација — не треба ништо да се стартува или да се изложувате. Потребен е исправен SSH пристап со клуч на хостот.',
      sshTrustHint:
        'Клучот на хостот првпат презентиран се смета за доверлив и се фиксира; подоцнежните промени се одбиваат.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, или alias на хост од ~/.ssh/config.',
      sshHostPick: 'Изберете хост…',
      sshHostPickTitle: 'Домајн',
      sshHostPickDesc: 'Алиас на домајн од ~/.ssh/config или Прилагодено за рачно внесување.',
      sshHostCustom: 'Прилагодено (рачно внесување)…',
      sshUserTitle: 'Корисник',
      sshUserDesc: 'Празно = ~/.ssh/config или вашиот тековен корисник.',
      sshUserPlaceholder: 'од ~/.ssh/config',
      sshPortTitle: 'Порта',
      sshPortDesc: 'Празно = 22 или портата од ~/.ssh/config.',
      sshKeyTitle: 'Датотека со идентитет',
      sshKeyDesc: 'Патека до приватниот клуч. Празно = ssh-agent или ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Патека до OpenAmer (опционално)',
      sshOpenAmerPathDesc: 'Целосна патека до отдалечената openamer програма. Празно = автоматско откривање.',
      sshOpenAmerPathPlaceholder: 'автоматско откривање',
      sshTestConnection: 'Тестирај SSH',
      sshConnect: 'Поврзи се',
      sshButtonsHint: 'Зачувувањето ќе важи при следното вклучување. Поврзувањето ќе се изврши сега.',
      sshIncompleteHost: 'Внесете SSH домајн пред да се поврзете.',
      sshErrUnreachable:
        'Не можевме да го достигнеме тој домајн преку SSH. Проверете го домајнот, портата и вашата мрежа.',
      sshErrAuth:
        'SSH автентификацијата не успеа. Вчитајте го вашиот клуч во ssh-agent (ssh-add) или поставете IdentityFile во ~/.ssh/config — OpenAmer работи ssh без интеракција.',
      sshErrHostKey:
        'Клучот на домајниот е ПРОМЕНЕТ откако последниот пат се поврзавте. Потврдете дека ова е очекувано, потоа извршете ssh-keygen -R <host> и повржете се повторно.',
      sshErrNotInstalled:
        'OpenAmer не е инсталиран на оддалечениот хост. Инсталирајте го таму (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) или поставете ја патеката на OpenAmer.',
      sshErrPlatform:
        'Неподдржана оддалечена платформа. OpenAmer Desktop SSH режимот поддржува Linux, macOS и Windows оддалечени хостови.',
      sshErrTimeout: 'Истече времето за SSH врската. Хостот може да е недостапен или во состојба на спиење.',
      sshErrUpdateRequired: 'Ажурирајте го OpenAmer на оддалечениот хост пред да се поврзете преку Desktop SSH.',
      sshErrUnknown: 'Неуспешно поврзување преку SSH.',
      profileConnection: profile =>
        `Врска што се користи само кога „${profile}“ е активен профил. Избери Користи стандарден гејтвеј за да го отстраниш неговото надјачување.`,
      cloudTitle: 'OpenAmer Облак',
      cloudSignInTitle: 'OpenAmer Облак',
      cloudOrgRole: role => `Улога: ${role}`,
      cloudConnectedTo: name => `Поврзано со ${name}.`,
      cloudStatusLabel: status => `Статус: ${status}`,
      signInWith: provider => `Најави се со ${provider}`,
      authNeedsOauth: provider =>
        `Овој гејтвеј користи OAuth. Најави се со ${provider} за да ја овластиш оваа десктоп апликација.`,
      existingToken: value => `Постоечки токен ${value}`,
      connectedTo: (baseUrl, version) => `Поврзано со ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Достапно: ${host} (${platform}) — OpenAmer е пронајден`
    },
    keys: {
      loading: 'Заредување на API клучеви и податоци за автентикација...',
      failedLoad: 'API клучевите не можаа да се заредат',
      empty: 'Во оваа категорија не е конфигурирано ништо.'
    },
    mcp: {
      loading: 'Заредување на MCP сервери...',
      failedLoad: 'Конфигурацијата на MCP не можеше да се зареди',
      nameRequiredTitle: 'Името е задолжително',
      nameRequiredMessage: 'Доделете конфигурациски клуч на овој MCP сервер.',
      objectRequired: 'Конфигурацијата на серверот мора да биде JSON објект',
      invalidJson: 'Неважечки MCP JSON',
      saveFailed: 'Зачувувањето не беше успешно',
      removeFailed: 'Отстранувањето не беше успешно',
      gatewayUnavailableTitle: 'Gateway-от е недостапен',
      gatewayUnavailableMessage: 'Поврзете се повторно со gateway-от пред да го презаредите MCP-то.',
      reloadedTitle: 'MCP алатките се презаредени',
      reloadedMessage: 'Новите шеми на алатките ќе се применуваат на новите чекори.',
      reloadFailed: 'Освежувањето на MCP не е успешно',
      savedTitle: 'MCP серверот е зачуван',
      newServer: 'Нов сервер',
      reload: 'Освежи MCP',
      reloading: 'Освежување...',
      emptyTitle: 'Нема MCP сервери',
      emptyDesc: 'Додајте stdio или HTTP сервер за да ги изложите MCP алатките.',
      disabled: 'исклучено',
      editServer: 'Уреди сервер',
      name: 'Име',
      serverJson: 'JSON на серверот',
      remove: 'Отстрани',
      saveServer: 'Зачувај сервер',
      test: 'Тестирај врска',
      testing: 'Тестирање...',
      testFailed: 'Врската не е успешна',
      tabServers: 'Сервери',
      tabCatalog: 'Каталог',
      catalogLoading: 'Вчитување на каталогот на MCP...',
      catalogLoadFailed: 'Каталогот на MCP не можеше да се вчита',
      catalogEmpty: 'Нема достапни записи во каталогот.',
      catalogInstalled: 'Инсталирано',
      catalogEnabled: 'Овозможено',
      catalogNeedsInstall: 'Потребна е изградба',
      catalogInstall: 'Инсталирај',
      catalogInstalling: 'Инсталирање...',
      catalogEnvRequired: 'Пополнете ги задолжителните вредности пред инсталирањето.',
      statusConnecting: 'Поврзување…',
      statusNeedsAuth: 'Потребна е автентикација',
      statusError: 'Грешка',
      statusOff: 'Исклучено',
      allServers: 'Сите сервери',
      authenticatedTitle: 'Автентицирано',
      waitingForBrowser: 'Се чека прелистачот…',
      authenticate: 'Автентицирај',
      unsavedConnect: 'Незачувано — зачувајте го mcp.json за да се поврзете.',
      noOutput: 'Сè уште нема излез.',
      savedMessage: name => `${name} се применува по повторно вчитување на MCP.`,
      testOk: count => `Поврзано — достапни ${count} tool${count === 1 ? '' : 's'}`,
      enableServer: name => `Вклучи ${name}`,
      disableServer: name => `Исклучи ${name}`,
      serverEnabled: name => `${name} е вклучен — се применува на нови сесии.`,
      serverDisabled: name => `${name} е исклучен — се применува на нови сесии.`,
      toggleFailed: name => `Не успеа менувањето на ${name}`,
      catalogInstallStarted: name => `Се инсталира ${name}... се применува на нови сесии кога ќе заврши.`,
      catalogInstallFailed: name => `Не успеа инсталацијата на ${name}`,
      catalogEnvPrompt: name => `${name} бара акредитиви`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} вклучено`,
      authenticatedMessage: (server, count) => `${server}: ${count} алатки`,
      enableTool: tool => `Вклучи ${tool}`,
      disableTool: tool => `Исклучи ${tool}`
    },
    model: {
      model: 'Модел',
      applying: 'Се применува...',
      defaultsLabel: 'Стандардни поставки',
      reasoning: 'Расудување',
      reasoningOff: 'Исклучено',
      defaultsFailed: 'Не успеа да се зачуваат стандардните поставки на моделот',
      auxiliaryTitle: 'Помощни модели',
      resetAllToMain: 'Постави ги сите на главниот модел',
      auxiliaryDesc:
        'Помощните задачи стандардно се извршуваат со главниот модел. Доделете им посебен модел на задача за да ја надминете оваа поставка.',
      setToMain: 'Постави на главниот',
      change: 'Промени',
      autoUseMain: 'авто · користи главен модел',
      providerDefault: '(стандардно за провајдерот)',
      fallbackAdd: 'Додај резервен модел',
      fallbackEmpty: 'Нема резервни модели — се користи стандардниот модел освен ако не успее.',
      notInCatalog: 'не е во листата на модели на овој провајдер — повиците може да бидат насочени кон резервен модел.',
      tasks: {
        vision: {
          label: 'Визија',
          hint: 'Анализа на слики'
        },
        web_extract: {
          label: 'Извлекување од веб',
          hint: 'Сумирање на страници'
        },
        compression: {
          label: 'Компресија',
          hint: 'Компресија на контекст'
        },
        skills_hub: {
          label: 'Центар за вештини',
          hint: 'Пребарај вештини'
        },
        approval: {
          label: 'Одобрение',
          hint: 'Паметно автоматско одобрување'
        },
        mcp: {
          hint: 'Насочување на MCP алатки',
          label: 'MCP'
        },
        title_generation: {
          label: 'Генерирање наслов',
          hint: 'Наслови на сесии'
        },
        curator: {
          label: 'Куратор',
          hint: 'Преглед на употребата на вештините'
        }
      },
      loading: 'Се вчитува конфигурацијата на моделот...',
      appliesDesc:
        'Се применува на нови сесии. Користете го избирачот на модели во редакторот за брзо да го замените моделот на активниот разговор.',
      provider: 'Провајдер',
      moaDesc:
        'Конфигурирајте именувани пресети кои се појавуваат како модели под провајдерот Mixture of Agents. Агрегаторот е активниот модел - тој го извршува секој чекор од јазот на алатките и повеќето од трошокот на извршувањето се наплатува на неговиот провајдер.',
      staleAux: (count, names, provider) =>
        `${count} помошна задача${count === 1 ? '' : 's'} (${names}) сѐ уште се извршува на ${provider}, а не на вашиот главен модел.`,
      otherProviders: 'други провајдери',
      setDefault: 'Постави како стандардно',
      addPreset: 'Додај пресет',
      addReference: 'Додај референтен модел',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Поврзи сметка',
      haveApiKey: 'Имате API клуч наместо тоа?',
      intro:
        'Најавите се со преплата — без API клуч за копирање. OpenAmer ја врши најавата во прелистувачот за вас, директно во апликацијата.',
      connected: 'Поврзано',
      collapse: 'Собере',
      connectAnother: 'Поврзи друг провајдер',
      otherProviders: 'Други провајдери',
      disconnect: 'Исклучи',
      disconnectInTerminal: 'Откажи (ја извршува командата за отстранување во терминалот)',
      removedTitle: 'Сметката е отстранета',
      noProviderKeys: 'Не се достапни API клучеви од провајдери.',
      searchKeys: 'Пребарај провајдери…',
      noKeysMatch: 'Нема провајдери што одговараат на вашето пребарување.',
      localEndpoint: {
        title: 'Локална / прилагодена крајна точка',
        description:
          'Насочите OpenAmer кон било која крајна точка компатибилна со OpenAI (Zyphra, vLLM, llama.cpp, Ollama, итн.).'
      },
      loading: 'Се вчитуваат провајдери...',
      removeConfirm: provider => `Да се отстрани ${provider}?`,
      removeExternalGeneric: provider => `${provider} се управува со сопствен CLI — отстрани го таму.`,
      removeKeyManaged: provider => `${provider} е конфигуриран од API клуч. Отстрани го во API клучеви.`,
      removeTerminalConfirm: (provider, command) =>
        `Да се одвоиш од ${provider}? Ова извршува „${command}“ во терминалот за да го избрише акредитивот.`,
      removeTerminalRunning: provider => `Се одвојуваш од ${provider} во терминалот…`,
      removedMessage: provider => `${provider} е отстранет.`,
      failedRemove: provider => `Не можеше да се отстрани ${provider}`
    },
    sessions: {
      autoArchiveFailed: 'Не можеше да се ажурира автоматското архивирање',
      defaultDirTitle: 'Стандардна папка на проектот',
      defaultDirDesc:
        'Новите сесии започнуваат во оваа папка освен ако изберете друга. Оставете ја празна за да се користи вашата основна папка.',
      change: 'Промени',
      choose: 'Избери',
      clear: 'Исчисти',
      notSet: 'Не е поставено',
      failedLoad: 'Не можеше да се вчитаат архивираните сесии',
      unarchiveFailed: 'Враќањето од архивата не успеа',
      deleteFailed: 'Бришењето не успеа',
      updateDirFailed: 'Не можеше да се ажурира стандардната папка',
      clearDirFailed: 'Не можеше да се исчисти стандардната папка',
      loading: 'Се вчитуваат архивирани сесии…',
      archivedTitle: 'Архивирани сесии',
      emptyArchivedTitle: 'Ништо не е архивирано',
      emptyArchivedDesc: 'Архивирај разговор за да го скриете овде.',
      unarchive: 'Одархивирај',
      deletePermanently: 'Избриши трајно',
      restored: 'Вратено',
      autoArchiveTitle: 'Автоматско архивирање на неактивни разговори',
      autoArchiveDesc:
        'Автоматски архивирајте разговори што подолго време не сте ги допирале. Закачените разговори никогаш не се архивираат и ништо не се брише — архивираните разговори само се преместуваат овде.',
      autoArchiveDaysLabel: 'Архивирај по',
      autoArchiveDaysUnit: 'дена неактивност',
      archivedIntro:
        'Архивираните разговори се скриени од страничната лента, но ги чуваат сите пораки. Ctrl/⌘-клик на разговор во страничната лента го архивира.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Трајно да се избрише „${title}“? Ова не може да се врати.`,
      defaultDirUpdated:
        'Стандардната папка на проектот е ажурирана — започни нов разговор (Ctrl/⌘+N) за да стапи на сила',
      defaultsTo: label => `Стандардно: ${label}.`
    },
    toolsets: {
      loadingConfig: 'Вчитување на конфигурацијата',
      savedTitle: 'Доказот за пристапност е зачуван',
      removedTitle: 'Доказот за пристапност е отстранет',
      set: 'Постави',
      notSet: 'Не е поставено',
      selectedTitle: 'Избран е провајдер',
      failedLoad: 'Конфигурацијата на алатот не можеше да се вчита',
      noProviderOptions:
        'Овој сет алатки нема опции за провајдери — овозможете го и ќе работи со вашата моментална конфигурација.',
      noProviders: 'Во моментов нема достапни провајдери за овој сет алатки.',
      ready: 'Подготово',
      needsSignIn: 'Потребна е најава',
      needsSetup: 'Потребно е поставување',
      openamerIncluded: 'Вклучено со претплата на OpenAmer — најавете се во OpenAmer Portal за да го активирате.',
      openamerAuthNeededTitle: 'Најавете се во OpenAmer Portal',
      openamerAuthSignIn: 'Најава',
      openamerAuthDoneTitle: 'OpenAmer Portal е поврзан',
      openamerAuthDoneMessage: 'Вашите backends за претплата сега се активни.',
      openamerAuthFailed: 'Најавата во OpenAmer Portal не се заврши',
      noApiKeyRequired: 'Не е потребен API клуч.',
      postSetupInstalledHint: 'Инсталирано. Повторно извршете го поставувањето само ако нешто не работи.',
      postSetupRun: 'Изврши поставување',
      postSetupRerun: 'Повторно изврши поставување',
      postSetupInstalled: 'Инсталирано',
      postSetupRunning: 'Инсталирање…',
      postSetupStarting: 'Почеток…',
      postSetupCompleteTitle: 'Поставувањето е завршено',
      postSetupErrorTitle: 'Поставувањето заврши со грешки',
      webCapabilityUnset: 'не е поставено',
      webUseForSearch: 'Користи за пребарување',
      webUseForExtract: 'Користи за извлекување',
      webUsedForSearch: 'Backend за пребарување',
      webUsedForExtract: 'Backend за извлекување',
      loadingModels: 'Се вчитува каталог на модели...',
      modelSectionTitle: 'Модел',
      modelInUse: 'Се користи',
      modelDefault: 'стандарден',
      modelInactiveHint: 'Најпрво изберете го овој backend за да го промените неговиот модел.',
      modelSelectedTitle: 'Моделот е избран',
      terminalBackend: {
        sectionTitle: 'Backend за извршување',
        loading: 'Се проверуваат backend-и за извршување…',
        failedLoad: 'Не може да се вчитаат терминалните backend-и',
        ready: 'Подготвено',
        needsSetup: 'Треба поставување',
        unavailable: 'Недостапен',
        inUse: 'Се користи',
        selectedTitle: 'Backend-от е избран',
        needsSetupHint:
          'Можете да го изберете овој backend сега — командите ќе не успеат сè додека не заврши поставувањето.',
        selectedMessage: backend =>
          `Терминалните команди сега се извршуваат преку ${backend}. Се применува на нови сесии.`,
        failedSelect: backend => `Не успеа изборот на ${backend}`
      },
      savedMessage: key => `${key} е ажуриран.`,
      removedMessage: key => `${key} е отстранет.`,
      failedSave: key => `Не успеа зачувувањето на ${key}`,
      failedRemove: key => `Не успеа отстранувањето на ${key}`,
      failedReveal: key => `Не успеа прикажувањето на ${key}`,
      removeConfirm: key => `Да се отстрани ${key} од .env?`,
      selectedMessage: provider => `${provider} е сега активен.`,
      failedSelect: provider => `Не успеа изборот на ${provider}`,
      openamerAuthNeededMessage: provider =>
        `${provider} е зачуван, но нема да се активира додека не се најавиш на OpenAmer Portal.`,
      postSetupHint: step =>
        `Овој бекенд бара еднократна инсталација (${step}). Се извршува на оваа машина — може да трае неколку минути.`,
      postSetupCompleteMessage: step => `${step} е инсталиран.`,
      postSetupErrorMessage: step => `Провери го логот на ${step}.`,
      postSetupFailed: step => `Не успеа извршувањето на поставувањето на ${step}`,
      webSearchActive: backend => `Пребарување: ${backend}`,
      webExtractActive: backend => `Извлекување: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} сега управува со веб ${capability}.`,
      failedSelectCapability: provider => `Не успеа поставувањето на ${provider}`,
      modelCount: count => `${count} модел${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} се применува на нови сесии.`,
      failedSelectModel: model => `Не успеа изборот на ${model}`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Прилагодени крајни точки',
      delete: 'Избриши крајна точка',
      emptyTitle: 'Нема прилагодени крајни точки',
      emptyDesc: 'Додај крајна точка компатибилна со OpenAI подолу.',
      providerId: 'Идентификатор на провајдер',
      endpointUrl: 'URL на крајна точка',
      defaultModel: 'Стандарден модел',
      apiKey: 'API клуч',
      useForNewChats: 'Користи за нови разговори',
      discover: 'Откриј модели',
      newEndpoint: 'Нова крајна точка'
    },
    computerUse: {
      checking: 'Проверка на статусот на Computer Use…',
      installHint: 'Инсталирај го backend-от cua-driver подолу за да управуваш со оваа машина.',
      screenRecording: 'Снимање на екранот',
      driverHealth: 'Здравје на драјверот',
      ready: 'Computer Use е подготвен. Побарај од агентот да сними апликација и кликне наокол.'
    },
    uninstall: {
      dangerZone: 'Опасна зона',
      confirm: 'Потврди деинсталација',
      action: 'Деинсталирај OpenAmer',
      guiTitle: 'Деинсталирај само Chat GUI',
      guiDesc: 'Отстрани ја оваа десктоп апликација. Агентот OpenAmer, вашата конфигурација и разговорите остануваат.',
      guiConsequence: 'десктоп Chat GUI (оваа апликација и нејзините податоци)',
      liteTitle: 'Деинсталирај GUI + агент, задржи ги моите податоци',
      liteDesc:
        'Отстрани ја апликацијата и агентот OpenAmer, но задржи ги конфигурацијата, разговорите и тајните за идна реинсталација.',
      liteConsequence: 'Chat GUI и агентот OpenAmer (конфигурацијата, разговорите и тајните се задржани)',
      fullTitle: 'Деинсталирај сè',
      fullDesc:
        'Отстрани ја апликацијата, агентот и сите кориснички податоци - конфигурација, разговори, закажани задачи, тајни, логови.',
      fullConsequence: 'СÈ - Chat GUI, агентот OpenAmer и сите ваши конфигурации, разговори, тајни и логови'
    },
    billingUi: {
      threshold: 'Праг',
      thresholdAria: 'Праг за автоматско пополнување',
      reloadTo: 'Пополни до',
      reloadToAria: 'Износ за пополнување при автоматско пополнување',
      turnOffQuestion: 'Да се исклучи автоматското пополнување?',
      turnOff: 'Исклучи',
      disable: 'Исклучи',
      openVerification: 'Отвори ја страницата за потврда',
      dismiss: 'Отстрани',
      waiting: 'Се чека врската за потврда…',
      verifyToContinue: 'Потврди за да продолжиш',
      openPortal: 'Отвори портал',
      currentPlan: 'Тековен план',
      scheduled: 'Закажано',
      downgrade: 'Намали',
      backToBilling: 'Назад кон наплата',
      plans: 'Планови',
      noPlans: 'Во моментов нема планови на кои може да се префрлиш.',
      tryAgain: 'Обиди се повторно'
    },
    memoryProvider: {
      loadFailed: error => `Не успеа вчитувањето на поставките за давателот на меморија: ${error}`,
      retry: 'Обиди се повторно',
      loading: 'Вчитување на поставките на провајдерот за меморија...',
      settingsTitle: label => `Поставки за ${label}`,
      pillSet: label => `${label} е поставено`,
      pillUnset: label => `${label} не е поставено`,
      fullConfig: 'Целосна конфигурација…'
    }
  },
  skills: {
    tabSkills: 'Вештини',
    tabToolsets: 'Алати',
    tabHub: 'Прегледај центар',
    all: 'Сите',
    searchSkills: 'Пребарај вештини...',
    searchToolsets: 'Пребарај алати...',
    refresh: 'Освежи вештини',
    refreshing: 'Освежување на вештините',
    loading: 'Вчитување на можностите...',
    noSkillsTitle: 'Не се најдени вештини',
    noSkillsDesc: 'Обидете се со пошироко пребарување или друга категорија.',
    noToolsetsTitle: 'Не се најдени множества алати',
    noToolsetsDesc: 'Обидете се со пошироко пребарување.',
    noDescription: 'Нема опис.',
    configured: 'Конфигурирано',
    needsKeys: 'Потребни се клучеви',
    visionModelHint:
      'Визијата ја користи вашата конфигурација на помошен модел — моделот што поддржува слики се избира таму, не по одделен провајдер тука.',
    visionModelLink: 'Изберете модел за визија во Напоставки → Модели',
    skillsLoadFailed: 'Вештините не се вчитаа',
    toolsetsRefreshFailed: 'Освежувањето на збирките алатки не успеа',
    skillEnabled: 'Вештината е овозможена',
    skillDisabled: 'Вештината е оневозможена',
    toolsetEnabled: 'Збирката алатки е овозможена',
    toolsetDisabled: 'Збирката алатки е оневозможена',
    sortMostUsed: 'Најчесто користени',
    sortMostUsedDesc: '↓ Најчесто користени',
    sortLeastUsedAsc: '↑ Најретко користени',
    enableAll: 'Овозможи ги сите',
    disableAll: 'Оневозможи ги сите',
    disableUnused: 'Оневозможи ги некористените',
    bulkNoChange: 'Нема што да се промени.',
    provenance: {
      agent: 'Научени',
      bundled: 'Вградени',
      hub: 'Центар'
    },
    changesApplyNewSessions: 'Промените ќе се применат на нови сесии.',
    skillUpdated: 'Вештината е ажурирана',
    edit: 'Уреди',
    archive: 'Архивирај',
    skillArchivedTitle: 'Вештината е архивирана',
    skillArchivedMessage: 'Може да се восстанови преку openamer curator restore.',
    hub: {
      searchPlaceholder: 'Пребарај во центарот за вештини',
      search: 'Пребарај',
      searching: 'Пребарување...',
      connectingHubs: 'Поврзување со центрите за вештини...',
      connectedHubs: 'Поврзани центри:',
      featured: 'Избрани вештини',
      landingHint:
        'Пребарај во центарот за да ги разгледаш вештините што можат да се инсталираат од официјалниот индекс, GitHub и заедниците.',
      noResults: 'Не се пронајдени соодветни вештини во центарот.',
      installed: 'Инсталирано',
      install: 'Инсталирај',
      installing: 'Инсталирање...',
      uninstall: 'Отстрани',
      uninstalling: 'Отстранување...',
      updateAll: 'Ажурирај инсталирано',
      updating: 'Ажурирање...',
      preview: 'Преглед',
      scan: 'Сканирај',
      scanning: 'Сканирање...',
      close: 'Затвори',
      files: 'Датотеки',
      noReadme: 'Оваа вештина нема преглед на SKILL.md.',
      trust: {
        builtin: 'вградено',
        trusted: 'доверливо',
        community: 'заедница'
      },
      verdictSafe: 'Безопадно',
      verdictCaution: 'Внимание',
      verdictDangerous: 'Опасно',
      policyAllow: 'Инсталирањето е дозволено',
      policyAsk: 'Прегледај пред инсталирање',
      policyBlock: 'Инсталирањето е блокирано од политиката',
      noFindings: 'Нема пронајдени безбедносни проблеми.',
      updateStarted: 'Ажурирање на инсталираните вешти...',
      actionFailed: 'Дејството на вештината не успеа',
      actionLog: 'Дневник на дејствията',
      loadFailed: 'Центарот за вешти не се вчита',
      previewFailed: 'Прегледот на вештината не успеа',
      scanFailed: 'Скенирањето на безбедноста не успеа',
      searchFailed: 'Пребарувањето во центарот не успеа',
      resultCount: (count, ms) => `${count} резултат${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Истече времето: ${sources}`,
      findings: count => `${count} наод${count === 1 ? '' : 's'}`,
      installStarted: name => `Се инсталира ${name}...`,
      uninstallStarted: name => `Се деинсталира ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} групи алатки вклучени`,
    configureToolset: label => `Конфигурирај ${label}`,
    toggleToolset: label => `Вклучи/исклучи ${label} група алатки`,
    appliesToNewSessions: name => `${name} се применува на нови сесии.`,
    failedToUpdate: name => `Не можеше да се ажурира ${name}`,
    sortAlpha: 'А–Ш',
    bulkUpdated: count => `Ажурирани ${count} ${count === 1 ? 'item' : 'items'} за нови сесии.`,
    usageCount: count => `користено ${count}×`,
    emptyNoneFound: noun => `Не се пронајдени ${noun}`,
    emptyNothingMatches: query => `Ништо не одговара на „${query}“.`,
    emptyNoneAvailable: noun => `Сè уште нема достапни ${noun}.`,
    tabPlugins: 'Додатоци',
    searchPlugins: 'Пребарај додатоци...',
    pluginsCount: n => `${n} приклучоци`,
    pluginsEmptyTitle: 'Не се пронајдени додатоци',
    pluginsEmptyDesc:
      'Инсталирајте еден од Git репозиториум погоре — додатоците за агентот остануваат неактивни додека не се овозможат.',
    pluginsNoMatch: 'Ниту еден додаток не одговара на ова пребарување',
    pluginsLoadFailed: 'Не можеа да се вчитаат додатоците',
    pluginsInstall: 'Инсталирај',
    pluginsInstallOk: name => `Додатокот "${name}" е инсталиран`,
    pluginsInstallFailed: 'Инсталацијата не успеа',
    pluginsInstallPlaceholder: 'сопственик/репо или https://github.com/сопственик/репо',
    pluginsRescan: 'Повторно скенирај',
    pluginsRescanFailed: 'Повторното скенирање не успеа',
    pluginsStatusDisabled: 'оневозможено',
    pluginsStatusEnabled: 'овозможено',
    pluginsSearchFailed: 'Пребарувањето на GitHub не успеа',
    pluginsDiscoverAction: query => `Пребарај на GitHub за "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозитории означени со openamer-plugin за "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ништо на GitHub за "${query}" — пребарувањето ги наоѓа само репозиториумите со темата openamer-plugin, а неавторизираното пребарување на GitHub е ограничено. Наместо тоа, инсталирајте точен сопственик/репо погоре.`,
    pluginsStatusInactive: 'неактивно',
    pluginsToggleFailed: 'Не може да се промени состојбата на додатокот'
  },
  starmap: {
    title: 'График на паметијата',
    close: 'Затвори го графот на паметијата',
    refresh: 'Освежи',
    memory: 'Паметење',
    filterAll: 'Сè',
    filterUsed: 'Користено',
    filterLearned: 'Научено',
    viewGraph: 'График',
    loadFailed: 'Не можеше да се вчита графот на паметијата',
    loading: 'Вчитување…',
    emptyTitle: 'Сè уште не е научено ништо',
    emptyDesc: 'Додека OpenAmer гради вештини и паметења за вашата работа, тие се појавуваат тука.',
    share: 'Сподели мапа',
    shareHint:
      'Копирајте го кодот за да ја споделите оваа мапа или налепете код за да ја вчитате. Тоа го вклучува само распоредот, а не и вашиот текст на паметење или вештина.',
    shareTitle: 'Увези / извези мапа',
    sharePlaceholder: 'Налепи код на мапа…',
    copy: 'Копирај код на мапа',
    copied: 'Копирано!',
    importMap: 'Увези мапа',
    importBtn: 'Вчитај',
    importEmpty: 'Поставете код на мапа за да ја вчитате.',
    importedBadge: 'увезена мапа',
    resetToMine: 'Назад на мојата мапа',
    subtitle: (nodes, clusters) => `${nodes} вештини во ${clusters} категории`,
    importSuccess: nodes => `Вчитана е мапа со ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Затвори агенти',
    title: 'Создај дрво',
    subtitle: 'Жив активност на потпомогнувачите за тековниот тек.',
    emptyTitle: 'Нема живи потпомогнувачи',
    emptyDesc: 'Кога еден тек им предава работа, детските агенти го прикажуваат напредокот овде.',
    running: 'Во извршување',
    failed: 'Неуспешно',
    done: 'Готово',
    streaming: 'Стриминг',
    files: 'Датотеки',
    ageNow: 'сега',
    moreFiles: count => `+${count} повеќе датотеки`,
    delegation: index => `Делегирање ${index}`,
    workers: count => `${count} работници`,
    workersActive: count => `${count} активни`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} активни`,
    failedCount: count => `${count} неуспешни`,
    toolsCount: count => `${count} алатки`,
    filesCount: count => `${count} датотеки`,
    updatedAgo: age => `ажурирано ${age}`,
    ageSeconds: seconds => `пред ${seconds}с`,
    ageMinutes: minutes => `пред ${minutes}м`,
    ageHours: hours => `пред ${hours}ч`,
    ageDays: days => `пред ${days}д`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Затвори командни центар',
    paletteTitle: 'Палитра на команди',
    back: 'Назад',
    searchPlaceholder: 'Пребарај сесии, прикази и дејствия',
    goTo: 'Оди на',
    goToSession: 'Оди на сесија',
    branches: 'Гранки',
    commands: 'Команди',
    commandCenter: 'Центар за команди',
    appearance: 'Изглед',
    settings: 'Поставки',
    changeTheme: 'Промени тема',
    changeColorMode: 'Промени режим на боја…',
    pets: {
      title: 'Домашни миленици',
      placeholder: 'Пребарај миленици…',
      loading: 'Се вчитува галеријата на petdex…',
      error: 'Не можеше да се постигне галеријата на petdex.',
      staleBackend: 'Рестартирајте OpenAmer за да користите миленици — бекендот е пред оваа функционалност.',
      empty: 'Нема соодветни миленици.',
      turnOff: 'Исклучи',
      turnOn: 'Вклучи',
      installed: 'Инсталирано',
      generatedTag: 'Генерирано',
      adoptFailed: 'Не можеше да се усвои тој миленик.',
      toggleFailed: 'Не можеше да се превклучи миленикот.',
      noneAvailable: 'Нема достапни миленици — изберете еден подолу за инсталација.'
    },
    generatePet: {
      title: 'Создај милениче',
      placeholder: 'Опиши милениче за создавање…',
      promptHint: 'Впиши описание, па притисни Enter за да се предложат четири изгледи.',
      readyHint: 'Притисни Enter за да се предложат четири изгледи според твоето опис.',
      generate: 'Создај',
      generating: 'Создавање…',
      retry: 'Обиди се повторно',
      hatch: 'Излупи',
      spawning: 'Појавување…',
      hatching: 'Излупкување на вашето милениче…',
      hatchingSub: 'Давање на живот…',
      hatched: 'Излупи се!',
      hatchComposing: 'Составување…',
      hatchSaving: 'Речи скоро…',
      namePlaceholder: 'Име на вашето милениче',
      staleBackend: 'Ажурирајте OpenAmer за да создавате миленичиња.',
      backgroundHint: 'Можете да го затворите ова — OpenAmer ќе ве извести кога ќе биде готово.',
      slowProviderHint: 'Ова може да трае неколку минути',
      remix: 'Ремиксирај',
      remixConfirmTitle: 'Да го ремиксираш овој изглед?',
      remixConfirmBody:
        'Ова создава нов комплет нацрти, користејќи го овај како почетна точка. Може да трае неколку минути.',
      genericError: 'Генерирањето не успеа — пробавте повторно или изберете предлог.',
      referenceImageTooLarge: 'Референтната слика е премногу голема. Користете една под 16 MB.',
      referenceImageInvalid: 'Не можевме да ја прочитаме таа референтна слика. Пробавте PNG, JPG, WebP или GIF.',
      adopt: 'Примени',
      startOver: 'Почни одново',
      hatchRow: (_state, done, total) => `Скицирање кадар ${done} од ${total}…`
    },
    installTheme: {
      title: 'Инсталирај тема…',
      pageTitle: 'Инсталирај тема',
      placeholder: 'Пребарај во VS Code Marketplace...',
      loading: 'Пребарување во Marketplace...',
      error: 'Не можевме да пристапиме до Marketplace.',
      empty: 'Нема соодветни теми.',
      install: 'Инсталирај',
      installing: 'Инсталирање...',
      installed: 'Инсталирано',
      installs: count => `${count} инсталации`
    },
    settingsFields: 'Полиња за поставки',
    mcpServers: 'MCP сервери',
    archivedChats: 'Архивирани разговори',
    sections: {
      maintenance: 'Одржување',
      sessions: 'Сесии',
      system: 'Систем',
      usage: 'Употреба'
    },
    sectionDescriptions: {
      maintenance: 'Дијагностика, резервни копии, куратор и податоци за меморија',
      sessions: 'Пребарајте и управувајте со сесии',
      system: 'Статус, дневници и системски дејствия',
      usage: 'Токени, трошоци и активност на вештините со тек на време'
    },
    nav: {
      newChat: {
        title: 'Нова сесија',
        detail: 'Започнете нова сесија'
      },
      settings: {
        title: 'Поставки',
        detail: 'Конфигурирајте ја OpenAmer desktop'
      },
      skills: {
        title: 'Можности',
        detail: 'Вештини, алатки и MCP сервери'
      },
      messaging: {
        title: 'Пораки',
        detail: 'Поставете Telegram, Slack, Discord и друго'
      },
      artifacts: {
        title: 'Артефакти',
        detail: 'Прегледајте генерирани резултати'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панел со сесии',
        detail: 'Пребарајте, закачете и управувајте со сесии'
      },
      system: {
        title: 'Системски панел',
        detail: 'Статус на портата, дневници, рестартирање/ажурирање'
      },
      usage: {
        title: 'Панел за користење',
        detail: 'Активност на токени, трошоци и вештини'
      }
    },
    providerNavigate: 'Навигација',
    providerSessions: 'Сесии',
    refresh: 'Освежи',
    refreshing: 'Освежување...',
    noResults: 'Нема пронајдени соодветни резултати.',
    pinSession: 'Заклучи ја сесијата',
    unpinSession: 'Отклучи ја сесијата',
    exportSession: 'Истери ја сесијата',
    deleteSession: 'Избриши ја сесијата',
    noSessions: 'Сè уште нема сесии.',
    gatewayRunning: 'Ѓатајката за пораки работи',
    gatewayStopped: 'Ѓатајката за пораки е запрена',
    restartGateway: 'Рестартирај ја јатајката',
    gatewayRestartFailed: 'Рестартирањето на јатајката не беше успешно.',
    updateOpenAmer: 'Ажурирај OpenAmer',
    actionRunning: 'работи',
    actionDone: 'завршено',
    actionFailed: 'неуспешно',
    actionStartedWaiting: 'Делката започна, се чека статус...',
    loadingStatus: 'Вчитување на статус...',
    recentLogs: 'Неодавни дневници',
    noLogs: 'Сè уште не се вчитани дневници.',
    statSessions: 'Сесии',
    statApiCalls: 'API повици',
    statTokens: 'Токени влезе/излезе',
    statCost: 'Проценет трошок',
    loadingUsage: 'Вчитување на употребата...',
    retry: 'Обиди се повторно',
    dailyTokens: 'Дневни токени',
    input: 'влез',
    output: 'излез',
    noDailyActivity: 'Нема дневна активност.',
    topModels: 'Водечки модели',
    noModelUsage: 'Сè уште нема употреба на модели.',
    topSkills: 'Водечки вештини',
    noSkillActivity: 'Сè уште нема активност на вештини.',
    logFile: 'Датотека на дневник',
    logLevel: 'Ниво',
    maintenance: {
      curatorNeverRan: 'Никогаш не е извршено',
      pause: 'Пауза',
      resume: 'Продолжи',
      runNow: 'Изврши сега',
      memoryData: 'Мемориски податоци',
      memoryDataDesc: 'Вградените мемориски датотеки се внедруваат во секоја сесија',
      builtinMemory: 'вграден',
      memoryFile: 'Меморија на агентот (MEMORY.md)',
      userFile: 'Профил на корисникот (USER.md)',
      empty: 'празно',
      resetMemory: 'Ресетирај ја меморијата',
      resetUser: 'Ресетирај го профилот',
      resetAll: 'Ресетирај ги двете',
      resetFailed: 'Ресетирањето на меморијата не успеа',
      running: 'Се извршува...',
      viewLog: 'Лог на активности',
      runOps: 'Дијагностика',
      doctor: 'Изврши проверка',
      doctorDesc: 'Провери ги инсталацијата, конфигурацијата и провајдерите',
      securityAudit: 'Ревизија на безбедноста',
      securityAuditDesc: 'Сканирај ги конфигурацијата и вештините за ризични поставки',
      backup: 'Создај резервна копија',
      backupDesc: 'Создај ZIP од конфигурацијата, мемориите, вештините и сесиите',
      debugShare: 'Сподели за дебаговање',
      debugShareDesc:
        'Постави дебаг-извештај со прикриени податоци + логови и добиј линкови за споделување (автоматски се брише за 6 часа)',
      debugShareRunning: 'Поставување на дебаг-извештај...',
      debugShareLinks: 'Линкови за споделување',
      debugShareFailed: 'Споделињето за дебаговање не беше успешно',
      copyLink: 'Копирај линк',
      linkCopied: 'Линкот е копиран',
      curator: 'Куратор на вештини',
      curatorDesc: 'Преглед во заднина што архивира застарени вештини создадени од агенс',
      curatorPaused: 'Паузирано',
      curatorActive: 'Активно',
      curatorDisabled: 'Оневозможено',
      curatorLastRun: when => `Последно извршување ${when}`,
      memoryProvider: name => `Активен провајдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Да се избрише ${target}? Ова не може да се врати.`,
      resetDone: files => `Избришани ${files}.`,
      actionStarted: name => `${name} започна — го следам логот...`,
      actionFailed: name => `${name} не можеше да започне`
    },
    logSearchPlaceholder: 'Филтрирај редови од логото...',
    startInBranch: branch => `Нов разговор во ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Активни сесии ${count}`,
    days: count => `${count}д`,
    actualCost: cost => `реално ${cost}`,
    noUsage: period => `Нема користење во последните ${period} дена.`,
    actions: count => `${count} дејства`
  },
  messaging: {
    search: 'Пребарај во пораките...',
    loading: 'Се вчитуваат платформите за пораки...',
    loadFailed: 'Платформите за пораки не се вчитаа',
    states: {
      connected: 'Поврзан',
      connecting: 'Се поврзува',
      disabled: 'Исклучено',
      fatal: 'Грешка',
      gateway_stopped: 'Портата за пораки е запирена',
      not_configured: 'Потребно е нагодување',
      pending_restart: 'Потребно е рестартирање',
      retrying: 'Се обидува повторно',
      startup_failed: 'Неуспешно стартирање'
    },
    unknown: 'Непознато',
    hintPendingRestart: 'Рестартирајте ја портата за пораки од лентата со состојба за да ја примените оваа промена.',
    hintGatewayStopped: 'Стартирајте ја портата за пораки од лентата со состојба за да се поврзете.',
    credentialsSet: 'Акредитивите се поставени',
    needsSetup: 'Потребно е нагодување',
    gatewayStopped: 'Портата за пораки е запирена',
    getCredentials: 'Добијте ги вашите акредитиви',
    openSetupGuide: 'Отворете го водичот за нагодување',
    required: 'Потребно',
    recommended: 'Препорачано',
    noTokenNeeded:
      'Оваа платформа не потребува токен тука. Користете го водичот за нагодување погоре, потоа овозможете го подолу.',
    enabled: 'Овозможено',
    disabled: 'Оневозможено',
    unsavedChanges: 'Незачувани промени',
    saving: 'Зачувување...',
    saveChanges: 'Зачувај промени',
    saved: 'Зачувано',
    replaceValue: 'Замени ја текущата вредност',
    openDocs: 'Отвори ја документацијата',
    restartToApply: 'Оваа промена ќе стапи во сила по рестартирање на gateway.',
    restartToReconnect: 'Новите податоци за автентификација ќе стапат во сила по рестартирање на gateway.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен на ботот',
        help: 'Создајте бот со @BotFather, потоа внесете го токенот што ќе ви го даде.',
        placeholder: 'Внеси го токенот на Telegram ботот'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Дозволени кориснички ID-ња за Telegram',
        help: 'Препорачано. Бројчани ID-ња одделени со запирки од @userinfobot. Без ова, секој може да му испрати порака на вашиот бот.'
      },
      TELEGRAM_PROXY: {
        label: 'URL на прокси',
        help: 'Потребно само на мрежи каде што Telegram е блокиран.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен на ботот',
        help: 'Создајте апликација во Discord Developer Portal, додајте бот, потоа внесете го неговиот токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Дозволени кориснички ID-ња за Discord',
        help: 'Препорачано. Discord кориснички ID-ња одделени со запирки.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Начин на одговор',
        help: 'прво, сите или исклучено.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на Discord',
        help: 'Само за развој. Кога е точно, секој може да му пише на ботот без дозволена листа.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID на почетниот канал',
        help: 'Канал каде што ботот испраќа проактивни пораки (излез од cron, потсетници).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Име на почетниот канал',
        help: 'Име за приказ на почетниот канал во записите и излезот на статусот.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на iMessage',
        help: 'Прескокни ја дозволената листа на BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Почетен канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Дозволи ги сите корисници на QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Почетен QQ канал',
        help: 'Стандарден канал или група за испраќање преку cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Име на почетниот QQ канал'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен на Slack ботот',
        help: 'Користете го токенот на ботот од OAuth & Permissions по инсталирањето на вашата Slack апликација.',
        placeholder: 'Налепете го токенот на Slack ботот'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен на Slack апликацијата',
        help: 'Користете го токенот на ниво на апликација потребен за Socket Mode.',
        placeholder: 'Поставете Slack токен на апликација'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Дозволени Slack кориснички ID-иви',
        help: 'Препорачано. Slack кориснички ID-иви одделени со запирки.'
      },
      MATTERMOST_URL: {
        label: 'URL на серверот',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен на ботот'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Дозволени кориснички ID-иви',
        help: 'Препорачано. Mattermost кориснички ID-иви одделени со запирки.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL на домашниот сервер',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен за пристап'
      },
      MATRIX_USER_ID: {
        label: 'Кориснички ID на ботот',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дозволени Matrix кориснички ID-иви',
        help: 'Препорачано. Кориснички ID-иви во формат @корисник:сервер, одделени со запирки.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL на Signal мостот',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL на работечки signal-cli REST мост.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Телефонски број',
        help: 'Бројот регистриран со вашиот signal-cli мост.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Дозволени корисници на Signal',
        help: 'Препорачано. Signal идентификатори одделени со запирки.'
      },
      WHATSAPP_ENABLED: {
        label: 'Овозможи го WhatsApp мостот',
        help: 'Се поставува автоматски со префлусот подолу. Не менувајте го освен ако не знаете дека ви треба.'
      },
      WHATSAPP_MODE: {
        label: 'Начин на мост'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Дозволени корисници на WhatsApp',
        help: 'Препорачано. Телефонски броеви или WhatsApp ID одделени со запирки.'
      }
    },
    advanced: count => `Напредно (${count})`,
    clearField: key => `Исчисти ${key}`,
    enableAria: name => `Вклучи ${name}`,
    disableAria: name => `Исклучи ${name}`,
    platformEnabled: name => `${name} вклучен`,
    platformDisabled: name => `${name} исклучен`,
    setupSaved: name => `Поставувањето на ${name} е зачувано`,
    keyCleared: key => `${key} е исчистен`,
    setupUpdated: name => `Поставувањето на ${name} е ажурирано.`,
    failedUpdate: name => `Не успеа ажурирањето на ${name}`,
    failedSave: name => `Не успеа зачувувањето на ${name}`,
    failedClear: key => `Не успеа чистењето на ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Пребарај вебхуки...',
    loading: 'Се вчитуваат вебхуки...',
    loadFailed: 'Вебхуките не се вчитаа',
    hint: 'Промените во претплатите се применуваат веднаш откако ресиверот ќе се покрене. Оневозможените претплати ги одбиваат дојдните настани.',
    empty: 'Сè уште нема претплати за вебхуки.',
    disabledTitle: 'Ресиверот за вебхуки е оневозможен',
    disabledBody:
      'Вебхуките се сопствена платформа за мостови. Овозможете ги тука за да прифаќате влегувачки HTTP настани; каналите за разговор се потребни само кога претплатата испорачува во Telegram, Discord, Slack или друг канал.',
    enable: 'Овозможи вебхуки',
    enabling: 'Се овозможува...',
    enableRow: 'Овозможи',
    disableRow: 'Оневозможи',
    delete: 'Избриши',
    deleting: 'Се брише...',
    deleted: 'Webhook-от е избришан',
    deleteTitle: 'Избриши webhook',
    deleteDescPrefix: 'Ова ќе го отстрани трајно',
    deleteDescSuffix: '. Ова не може да се поништи.',
    newSubscription: 'Нова претплата',
    restarting: 'Gateway-от се рестартира...',
    restartNeeded:
      'Webhooks се овозможени, но gateway-от сè уште треба да се рестартира пред receiver-от да може да се вклучи.',
    restartGateway: 'Рестартирај gateway',
    restartingGateway: 'Се рестартира...',
    enabledRestarting: 'Webhooks се овозможени; gateway-от се рестартира...',
    all: '(сите)',
    deliverOnly: 'доставувај само',
    createdTitle: 'Претплатата е создадена',
    createdSecretHint: 'Копирај го secret-от сега — се прикажува само еднаш.',
    webhookUrl: 'URL на webhook-от',
    secretOnce: 'Secret (се прикажува еднаш)',
    done: 'Готово',
    fieldName: 'Име',
    fieldNamePlaceholder: 'на пр. github-push',
    fieldDescription: 'Опис',
    fieldDescriptionPlaceholder: 'Што прави овој webhook (опционално)',
    fieldEvents: 'Настани',
    fieldEventsPlaceholder: 'одделени со запирка, оставете празно за сите',
    fieldSkills: 'Вештини',
    fieldSkillsPlaceholder: 'одделени со запирка, имиња на вештини (опционално)',
    fieldDeliver: 'Испрати до',
    fieldDeliverOnly: 'Испрати само payload',
    fieldPrompt: 'Упатство',
    fieldPromptPlaceholder: 'Инструкции за агентот кога ќе се активира овој webhook (опционално)',
    nameRequired: 'Име е задолжително',
    create: 'Создај',
    creating: 'Создавање...',
    created: 'Создадено',
    copy: 'Копирај',
    deliverOptions: {
      log: 'Дневник',
      email: 'Е-пошта',
      github_comment: 'Коментар на GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Претплати (${count})`,
    enabled: (name: string) => `Вклучено: „${name}“`,
    disabled: (name: string) => `Исклучено: „${name}“`,
    deleteFailed: (name: string) => `Не успеа бришењето на „${name}“`,
    toggleFailed: (name: string) => `Не успеа ажурирањето на „${name}“`,
    restartFailed: (detail: string) => `Не успеа рестартирањето на гејтвејот${detail}`,
    createFailed: (detail: string) => `Не успеа креирањето: ${detail}`
  },
  profiles: {
    renameMenu: 'Преименувај…',
    editSoul: 'Уреди SOUL.md…',
    copySetup: 'Копирај поставувањето',
    copying: 'Копирање...',
    modelLabel: 'Модел',
    skillsLabel: 'Вештини',
    notSet: 'Не е поставено',
    soulDesc: 'Системскиот текст и инструкциите за личноста вградени во овој профил.',
    soulOptional: 'изборно',
    soulPlaceholderCloned: 'клониран',
    soulPlaceholderEmpty: 'празно',
    unsavedChanges: 'Незачувани промени',
    loadingSoul: 'Вчитување на SOUL.md...',
    emptySoul: 'Празен SOUL.md — започнете да го пишувате личното...',
    saving: 'Зачувување...',
    saveSoul: 'Зачувај SOUL.md',
    deleteTitle: 'Да се избрише профилот?',
    deleteDescPrefix: 'Ова ќе го избрише',
    deleteDescMid: 'и ќе го отстрани неговиот',
    deleteDescSuffix: 'директориум. Ова не може да се поништи.',
    close: 'Затвори профили',
    nameHint: 'Мали букви, цифри, црти и долни линии. Мора да започне со буква или цифра.',
    title: 'Профили',
    search: 'Пребарај профили...',
    loading: 'Се вчитуваат профилите...',
    newProfile: 'Нов профил',
    allProfiles: 'Сите профили',
    showAllProfiles: 'Прикажи ги сите профили',
    manageProfiles: 'Управувај со профилите…',
    color: 'Боја…',
    autoColor: 'Автоматски',
    noProfiles: 'Сè уште нема профили.',
    selectPrompt: 'Изберете профил за да ги видите деталите.',
    refresh: 'Освежи профили',
    refreshing: 'Освежување на профилите',
    default: 'стандарден',
    env: 'околина',
    defaultBadge: 'Стандарден',
    rename: 'Преименувај',
    deleting: 'Бришење...',
    createDesc: 'Профилите се независни средини на OpenAmer: одделни конфигурација, вештини и SOUL.md.',
    nameLabel: 'Име',
    cloneFrom: 'Клонирај од',
    cloneFromNone: 'Нема (празно)',
    cloneFromDesc: 'Копира конфигурација, вештини и SOUL.md од избраниот изворен профил.',
    cloneFromDefault: 'Клонирај од стандардниот',
    cloneFromDefaultDesc: 'Копирај конфигурација, вештини и SOUL.md од стандардниот профил.',
    nameRequired: 'Името е задолжително.',
    creating: 'Создавање...',
    createAction: 'Создај профил',
    renameTitle: 'Преименувај профил',
    renameDescPrefix: 'Преименувањето го ажурира директориумот на профилот и сите скрипти за омочување во',
    renameDescSuffix: '.',
    newNameLabel: 'Ново име',
    renaming: 'Преименување...',
    created: 'Профилот е создаден',
    renamed: 'Профилот е преименуван',
    deleted: 'Профилот е избришан',
    setupCopied: 'Копирана е командата за поставување',
    soulSaved: 'SOUL.md е зачуван',
    failedLoad: 'Не успеа да се вчитат профилите',
    failedDelete: 'Не успеа да се избрише профилот',
    failedCopy: 'Не успеа да се копира командата за поставување',
    failedLoadSoul: 'Не успеа да се вчита SOUL.md',
    failedSaveSoul: 'Не успеа да се зачува SOUL.md',
    failedCreate: 'Не успеа да се создаде профилот',
    failedRename: 'Не успеа да се преименува профилот',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Премини на ${name}`,
    actionsFor: name => `Дејства за ${name}`,
    colorFor: name => `Боја за ${name}`,
    setColor: color => `Постави боја ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Системската инструкција / персона за овој профил.
Остави празно за да се задржи стандардното за ${mode}.`,
    invalidName: hint => `Невалидно име. ${hint}`
  },
  cron: {
    deliveryLabels: {
      email: 'Имејл',
      local: 'Овој десктоп',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Дневно',
      weekdays: 'Работни денови',
      weekly: 'Неделно',
      monthly: 'Месечно',
      hourly: 'На час',
      'every-15-minutes': 'На секои 15 минути',
      custom: 'Прилагодено'
    },
    scheduleHints: {
      daily: 'Секој ден во 9:00 AM',
      weekdays: 'Од понеделник до петок во 9:00 AM',
      weekly: 'Секој понеделник во 9:00 AM',
      monthly: 'Првиот ден од секој месец во 9:00 AM',
      hourly: 'На почетокот на секој час',
      'every-15-minutes': 'На секои 15 минути',
      custom: 'Cron синтакса или природен јазик'
    },
    days: {
      '0': 'Недела',
      '1': 'Понеделник',
      '2': 'Вторник',
      '3': 'Среда',
      '4': 'Четврток',
      '5': 'Петок',
      '6': 'Сабота',
      '7': 'Недела'
    },
    close: 'Затвори cron',
    title: 'Закажани задачи',
    search: 'Пребарај cron задачи...',
    loading: 'Се вчитуваат cron задачите...',
    states: {
      enabled: 'овозможен',
      scheduled: 'закажан',
      running: 'работи',
      paused: 'паузиран',
      disabled: 'оневозможен',
      error: 'грешка',
      completed: 'завршен'
    },
    topOfHour: 'На почетокот од секој час',
    newCron: 'Нов cron',
    emptyDescNew:
      'Закажете промпт да се изврши според cron изразот. OpenAmer ќе го изврши и ќе ги достави резултатите до дестинацијата што ќе ја изберете.',
    emptyDescSearch: 'Обидете се со пошироко пребарување.',
    emptyTitleNew: 'Нема закажани задачи',
    emptyTitleSearch: 'Нема совпаѓања',
    last: 'Последно:',
    next: 'Следно:',
    noRuns: 'Нема извршувања',
    manage: 'Управувај',
    showRuns: 'Прикажи извршувања',
    hideRuns: 'Скриј извршувања',
    runHistory: 'Историја на извршувања',
    actionsTitle: 'Делови на cron задачата',
    resume: 'Продолжи cron',
    pause: 'Паузирај cron',
    resumeTitle: 'Продолжи',
    pauseTitle: 'Паузирај',
    triggerNow: 'Активирај сега',
    edit: 'Уреди cron',
    deleteTitle: 'Да се избрише cron задачата?',
    deleteDescPrefix: 'Ова ќе го отстрани',
    deleteDescSuffix: 'трајно. Ќе престане да се активира веднаш.',
    deleting: 'Бришење...',
    resumed: 'Cron продолжен',
    paused: 'Cron паузиран',
    triggered: 'Cron активиран',
    deleted: 'Cron избришан',
    created: 'Cron создаден',
    updated: 'Cron ажуриран',
    failedLoad: 'Неуспешно вчитување на cron задачите',
    failedUpdate: 'Неуспешно ажурирање на cron задачата',
    failedTrigger: 'Неуспешно активирање на cron задачата',
    failedDelete: 'Неуспешно бришење на cron задачата',
    failedSave: 'Не успеа да се зачуе cron задачата',
    editTitle: 'Уреди ја cron задачата',
    createTitle: 'Нова cron задача',
    editDesc:
      'Ажурирајте го распоредот, текстот или одредиштето за доставување. Промените ќе се применат при следното извршување.',
    createDesc: 'Закажете текст да се извршува автоматски. Користете cron синтакса или фраза како „на 15 минути“.',
    nameLabel: 'Име',
    namePlaceholder: 'Утрински извештај',
    promptLabel: 'Текст',
    promptPlaceholder: 'Сумнирај ги моите непрочитани Slack нити и испрати ми порака со најважните 5...',
    frequencyLabel: 'Фреквенција',
    deliverLabel: 'Испрати до',
    deliverNeedsHomeChannel: 'прво поставете хоме канал',
    modelLabel: 'Модел',
    modelDefault: 'Стандардно (глобален модел)',
    customScheduleLabel: 'Прилагоден распоред',
    customPlaceholder: '0 9 * * * или работни денови во 9',
    customHint: 'Cron израз или фрази како „на секој час“ или „работни денови во 9“.',
    optional: 'Изборно',
    promptRequired: 'Текстот е задолжителен.',
    promptScheduleRequired: 'Текстот и распоредот се задолжителни.',
    scheduleRequired: 'Распоредот е задолжителен.',
    scriptOnlyEditHint: 'Задача само со скрипта (без AI промпт). ID на задачата:',
    saveChanges: 'Зачувај ги промените',
    createAction: 'Создај cron',
    tabs: {
      jobs: 'Задачи',
      blueprints: 'Шаблони'
    },
    blueprints: {
      tab: 'Шаблони',
      startFrom: 'Почни од',
      custom: 'Прилагодено',
      subtitle: 'Подготвени автоматизации',
      dialogDesc: 'Пополнете ги деталите и закажете го.',
      scheduleIt: 'Закажи го',
      scheduling: 'Закажување...',
      scheduled: 'Шаблонот е закажан',
      loading: 'Вчитување шаблони...',
      failedLoad: 'Неуспешно вчитување на шаблоните',
      emptyTitle: 'Нема достапни шаблони',
      emptyDesc: 'На овој backend нема достапни шаблони за автоматизација.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ден ${value}`,
    everyDayAt: time => `Секој ден во ${time}`,
    weekdaysAt: time => `Работни денови во ${time}`,
    everyDayOfWeekAt: (day, time) => `Секој ${day} во ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Месечно на ${dayOfMonth}. во ${time}`,
    everyHourAt: minute => `Секој час во :${minute}`,
    actionsFor: title => `Дејства за ${title}`,
    runOk: 'Во ред',
    runFailed: 'Неуспешно'
  },
  artifacts: {
    search: 'Пребарај артефакти...',
    refresh: 'Освежи артефакти',
    refreshing: 'Освежување на артефактите',
    indexing: 'Индексирање на артефактите од неодамнешните сесии',
    tabAll: 'Сите',
    tabImages: 'Слики',
    tabFiles: 'Датотеки',
    tabLinks: 'Линкови',
    noArtifactsTitle: 'Не се пронајдени артефакти',
    noArtifactsDesc: 'Генерираните слики и излезите од датотеки ќе се појавуваат тука додека сесиите ги создаваат.',
    failedLoad: 'Неуспешно вчитување на артефактите',
    openFailed: 'Неуспешно отворање',
    itemsImage: 'слики',
    itemsLink: 'линкови',
    itemsFile: 'датотеки',
    itemsGeneric: 'елементи',
    zero: '0',
    colTitleLink: 'Наслов на линкот',
    colTitleFile: 'Име',
    colTitleDefault: 'Наслов / име',
    colLocationLink: 'URL',
    colLocationFile: 'Патека',
    colLocationDefault: 'Локација',
    colSession: 'Сесија',
    kindImage: 'слика',
    kindFile: 'датотека',
    kindLink: 'линк',
    chat: 'Чат',
    copyUrl: 'Копирај URL',
    copyPath: 'Копирај патека',
    rangeOf: (start, end, total) => `${start}-${end} од ${total}`,
    goToPage: (itemLabel, page) => `Премини на ${itemLabel} страница ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Нова сесија',
      skills: 'Можности',
      messaging: 'Пораки',
      artifacts: 'Артефакти'
    },
    searchAria: 'Пребарај сесии',
    searchPlaceholder: 'Пребарај сесии…',
    clearSearch: 'Исчисти пребарањето',
    results: 'Резултати',
    pinned: 'Прикачени',
    sessions: 'Сесии',
    cronJobs: 'Cron задачи',
    groupAriaGrouped: 'Прикажи сесии како една листа',
    groupAriaUngrouped: 'Групирај сесии по работен простор',
    showProjects: 'Прикажи проекти',
    showSessions: 'Прикажи сесии',
    groupTitleGrouped: 'Откажи групирање на сесиите',
    groupTitleUngrouped: 'Групирај по работен простор',
    allPinned: 'Сè овде е закачено. Откачите разговор за да се прикаже во неодавните.',
    shiftClickHint: 'Shift-кликнете разговор за да го закачите',
    noWorkspace: 'Нема работен простор',
    noProject: 'Нема проект',
    projectEmpty: 'Сè уште нема сесии',
    noSessions: 'Сè уште нема сесии',
    projects: {
      sectionLabel: 'Проекти',
      newButton: 'Нов проект',
      createTitle: 'Нов проект',
      createDesc: 'Именувајте работен простор и додадете една или повеќе папки.',
      renameTitle: 'Преименувај проект',
      addFolderTitle: 'Додади папка',
      namePlaceholder: 'на пр. Skunkworks',
      foldersLabel: 'Папки',
      ideaLabel: 'Идеја',
      ideaPlaceholder: 'Што е за овој проект? (зачувано во IDEA.md)',
      ideaGenerate: 'Генерирај идеја',
      ideaGenerating: 'Генерирање…',
      ideaShuffle: 'Измешај шаблони',
      noFolders: 'Сèушто не се додадени папки.',
      addFolder: 'Додај папка',
      primaryBadge: 'примарна',
      removeFolder: 'Отстрани',
      create: 'Создај',
      menu: 'Акции за проектот',
      menuRename: 'Преименувај',
      menuAppearance: 'Изглед',
      noColor: 'Без боја',
      menuAddFolder: 'Додај папка',
      menuSetActive: 'Постави како активна',
      menuDelete: 'Избриши',
      reveal: 'Прикажи во папката',
      copyPath: 'Копирај патека',
      removeFromSidebar: 'Скриј од страничната лента',
      createFailed: 'Не можеше да се создаде проектот',
      staleBackend:
        'Ажурирајте го бекендот на OpenAmer за да создадете проекти — вашиот бекенд е постар од оваа десктоп апликација (Поставки → Ажурирања → Бекенд).',
      deleteConfirm:
        'Ова го отстранува зачуваниот проект од OpenAmer. Датотеките, git репозиторијата и работните дрвја остануваат недопрени.',
      startWork: 'Ново работно дрво',
      newWorktreeTitle: 'Ново работно дрво',
      newWorktreeDesc: 'Дадете име на гранката за ова работно дрво.',
      branchPlaceholder: 'на пр. my-feature',
      baseBranchPlaceholder: 'Пребарајте гранки…',
      baseBranchNone: 'Не се најдени гранки',
      startWorkFailed: 'Не можеше да се создаде работно дрво',
      convertBranch: 'Конвертирајте гранка…',
      convertBranchTitle: 'Конвертирај гранка',
      convertBranchDesc: 'Отворете проверени гранки или создадете работно дрво за слободна гранка.',
      convertBranchPlaceholder: 'Пребарајте гранки…',
      convertBranchInstead: 'Конвертирајте постоечка гранка',
      branchOpenExisting: 'отвори',
      branchSwitchHome: 'смени ја почетната страница',
      branchCreateWorktree: 'ново работно дрво',
      branchesLoading: 'Се вчитуваат гранки…',
      noBranches: 'Не се најдени гранки',
      removeWorktree: 'Отстрани работно дрво',
      removeWorktreeFailed: 'Не можеше да се отстрани worktree (незапишани промени?)',
      removeWorktreeConfirm:
        'Извадете го од git (се брише директоријата на worktree, а гранката останува), или само скријте го lane од sidebar и оставете го worktree на дискот.',
      removeWorktreeDirty:
        'Овој worktree има незапишани промени. Присилно отстранете го (ги отфрла промените), или само скријте го lane и оставете го на дискот.',
      forceRemove: 'Присилно отстрани',
      back: 'Сите проекти',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Отвори ${label}`,
      reorder: label => `Преуреди ${label}`,
      toggle: label => `Вклучи/исклучи сесии ${label}`
    },
    loading: 'Се вчитува…',
    loadMore: 'Вчитај уште',
    row: {
      pin: 'Закачи',
      unpin: 'Откачи',
      copyId: 'Копирај ID',
      export: 'Извези',
      branchFrom: 'Гранка',
      rename: 'Преименувај',
      archive: 'Архивирај',
      newWindow: 'Нов прозорец',
      hideTabBar: 'Скриј ја лентата со таби',
      openInNewTab: 'Отвори во нова таб',
      openInSplit: 'Отвори во поделба',
      copyIdFailed: 'Не можеше да се копира ID на сесијата',
      sessionActions: 'Действия за сесијата',
      sessionRunning: 'Сесијата е активна',
      needsInput: 'Се потребува вашиот внесок',
      waitingForAnswer: 'Се чека вашиот одговор',
      finishedUnread: 'Завршена — непрочитано',
      backgroundRunning: 'Задачата во позадина е активна',
      renamed: 'Преименувано',
      renameFailed: 'Преименувањето не успеа',
      renameTitle: 'Преименувај ја сесијата',
      renameDesc: 'Дајте му запаметен наслов на овој разговор. Оставете празно за да го избришете.',
      untitledPlaceholder: 'Сесија без наслов',
      ageNow: 'сега',
      ageDay: 'д',
      ageHour: 'ч',
      ageMin: 'м',
      actionsFor: title => `Дејства за ${title}`,
      handoffOrigin: platform => `Предадено од ${platform}`,
      ownedByProfile: profile => `Профил: ${profile}`,
      untitledChat: id => `Разговор ${id}`
    },
    dateDivider: {
      today: 'Порано денес',
      yesterday: 'Вчера',
      thisWeek: 'Порано оваа недела',
      lastWeek: 'Минатата недела',
      thisMonth: 'Порано овој месец'
    },
    noMatch: query => `Ниту една сесија не одговара на „${query}“.`,
    newSessionIn: label => `Нова сесија во ${label}`,
    showMoreIn: (count, label) => `Прикажи уште ${count} во ${label}`,
    loadCount: step => `Вчитај уште ${step}`
  },
  composer: {
    message: 'Порака',
    placeholderStarting: 'Почеток на OpenAmer...',
    placeholderReconnecting: 'Повторно поврзување со OpenAmer…',
    placeholderFollowUp: 'Испрати продолжение',
    startVoice: 'Започни разговор со глас',
    queueMessage: 'Стави порака на чекање',
    steer: 'Насочи го тековното извршување',
    stop: 'Стоп',
    send: 'Испрати',
    speaking: 'Зборува',
    transcribing: 'Транскрибира',
    thinking: 'Размислува',
    muted: 'Изгасет микрофон',
    listening: 'Слуша',
    muteMic: 'Изгаси го микрофонот',
    unmuteMic: 'Вклучи го микрофонот',
    stopListening: 'Престани да слушаш и испрати',
    stopShort: 'Стоп',
    endConversation: 'Заврши разговор со глас',
    endShort: 'Заврши',
    stopDictation: 'Престани со диктат',
    transcribingDictation: 'Транскрипција на диктовка',
    voiceDictation: 'Гласовна диктовка',
    speakReplies: 'Читај ги одговорите наглас',
    stopSpeakingReplies: 'Запри со читањето на одговорите наглас',
    lookupLoading: 'Се бара…',
    lookupNoMatches: 'Нема совпаѓања.',
    lookupTry: 'Обиди се',
    lookupOr: 'или',
    commonCommands: 'Чести команди',
    hotkeys: 'Топли копчи',
    helpFooter: 'ја отвора целата лента · backspace ја отстранува',
    commandDescs: {
      '/help': 'целосен список на команди + топли копчи',
      '/clear': 'започни нова сесија',
      '/resume': 'продолжи со претходна сесија',
      '/details': 'контролирај го нивото на детали во транскриптот',
      '/copy': 'копирај го избраното или последниот одговор на асистентот',
      '/quit': 'излези од OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'датотеки, папки, URL-ови и git за референца',
      'composer.slash': 'палитра со slash-команди',
      'composer.help': 'оваја брза помош (избриши за да ја затвориш)',
      'composer.sendNewline': 'испрати · Shift+Enter за нов ред',
      'composer.sendQueued': 'испрати го следниот чекаден ред',
      'keybinds.openPanel': 'сите краткики на тастатурата',
      'composer.cancel': 'затвори поповер · откажи го извршувањето',
      'composer.history': 'циклично поминување низ поповерот / историјата'
    },
    attachUrlTitle: 'Прикачи URL',
    attachUrlDesc: 'OpenAmer ќе ја отвори страницата и ќе ја вклучи како контекст за овој ред.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Вклучи го целосниот URL, на пр.',
    attach: 'Прикачи',
    attachmentOnly: 'Ред со само прилог',
    emptyTurn: 'Празен ред',
    editingInComposer: 'Уредување во полето за пишување',
    editingQueuedInComposer: 'Уредување на чеканиот ред во полето за пишување',
    queueEdit: 'Уреди',
    queueSendNext: 'Следно',
    queueSend: 'Испрати',
    queueDelete: 'Избриши',
    queueResume: 'Продолжи',
    queueResumeTip: 'Паузирано со Стоп — продолжи со испраќање на чеканите редови',
    queueStuckTitle: 'Пораката во ред не беше испратена',
    queueStuckBody:
      'Пораката во ред продолжи да не се испраќа. Сè уште е во редот — обидете се да ја испратите повторно.',
    previewUnavailable: 'Прегледот не е достапен',
    dictating: 'Диктирање',
    preparingAudio: 'Подготвање на звук',
    speakingResponse: 'Зборување на одговорот',
    readingAloud: 'Читање наглас',
    themeSuggestions: 'Предлози за теми на работната површина',
    noMatchingThemes: 'Нема соодветни теми.',
    themeTryPre: 'Обидете се',
    themeTryPost: '.',
    attachLabel: 'Прикачи',
    files: 'Датотеки…',
    folder: 'Папка…',
    images: 'Слики…',
    pasteImage: 'Влепи слика',
    promptSnippets: 'Фрагменти од барањето…',
    tipPre: 'Совет: внесете',
    tipPost: 'за да наведете датотеки во текстот.',
    snippetsTitle: 'Фрагменти од промптови',
    snippetsDesc: 'Изберете почетен промпт за да го внесете во композиторот.',
    dropFiles: 'Спуштете датотеци за да ги прикачите',
    dropSession: 'Спуштете овде за да го поврзете овој разговор',
    snippets: {
      codeReview: {
        label: 'Преглед на код',
        description: 'Проверете ја тековната промена за регресии, пропуштени гранични случаи и недостатни тестови.',
        text: 'Ве молим, прегледајте го ова за грешки, регресии и недостатни тестови.'
      },
      implementationPlan: {
        label: 'План за имплементација',
        description: 'Опишете го пристапот пред да го менувате кодот за промената да остане фокусирана.',
        text: 'Ве молим, изгответе краток план за имплементација пред да го менувате кодот.'
      },
      explainThis: {
        label: 'Објасни го ова',
        description: 'Објаснете како работи избраниот код и повржете ги со кључните датотеки.',
        text: 'Ве молим, објаснете како ова работи и укажете ми на кључните датотеки.'
      }
    },
    wakingProfile: profile => `Го будам ${profile}…`,
    newSessionPlaceholders: [
      'Што градиме?',
      'Дај му задача на OpenAmer',
      'Што ти е на ум?',
      'Опиши што ти треба',
      'Што да преземеме?',
      'Прашај што било',
      'Започни со цел'
    ],
    followUpPlaceholders: [
      'Испрати продолжение',
      'Додај повеќе контекст',
      'Прецизирај го барањето',
      'Што следува?',
      'Продолжи така',
      'Терај понатаму',
      'Прилагоди или продолжи'
    ],
    queued: count => `${count} во ред`,
    queuedPaused: count => `${count} во ред — паузирано`,
    attachments: count => `${count} прилог${count === 1 ? '' : 's'}`,
    previewLabel: label => `Преглед ${label}`,
    couldNotPreview: label => `Не можеше да се прегледа ${label}`,
    removeAttachment: label => `Отстрани ${label}`,
    url: 'URL…',
    promptLab: {
      title: 'Лабораторија за поттик',
      description: 'Барај, разгледај по теми, или зачувај свои поттик.',
      searchPlaceholder: 'Најди поттик',
      saved: 'Зачувани поттик',
      savedEmpty: 'Поттик не е зачуван сѐ уште',
      topicsTitle: 'Теми',
      showLess: 'Покажи помалку',
      showMore: 'Покажи повеќе',
      filterAll: 'Сите',
      filterCore: 'OpenAmer',
      filterOwn: 'Мои',
      empty: 'Нема совпаѓања со поттик',
      emptyHint: 'Избери друга тема или исчисти пребарувањето.',
      newPrompt: 'Нов поттик',
      newPromptTitle: 'Наслов',
      newPromptBody: 'Текст на поттик со [поставени места]',
      savePrompt: 'Зачувај поттик',
      cancelPrompt: 'Откажи',
      bookmark: 'Обележи поттик',
      unsavePrompt: 'Отстрани обележувач',
      removePrompt: 'Избриши поттик',
      suggestedByCore: 'Предложено од OpenAmer',
      createdByYou: 'Создаден од тебе',
      insertHint: 'на поттик го вметнува во композиторот',
      topics: {
        analyze: 'Анализирај',
        ask: 'Прашај',
        assist: 'Помогни',
        followUp: 'Следење',
        code: 'Код',
        create: 'Создај',
        edit: 'Уреди',
        learn: 'Научи',
        optimize: 'Оптимизирај',
        personalize: 'Персонализирај',
        prepare: 'Подготви',
        troubleshoot: 'Дијагностицирај'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Спореди анализа со поддршка од AI со рачна анализа за [purpose]: предности, слепи точки и која метода победува во кој случај.',
          title: 'Спореди AI со рачна анализа'
        },
        'compare-options': {
          body: 'Наведи предности и недостатоци на [Option A] и [Option B] за [project] според истите критериуми, па препорачај еден со причината.',
          title: 'Процени опциите A и B'
        },
        'compare-history': {
          body: 'Спореди како [projects or approaches] се покажаа во [time range] и извлечи заклучоците што сè уште важат.',
          title: 'Спореди минати резултати'
        },
        'summarize-differences': {
          body: 'Сумирај ги клучните разлики меѓу [tool 1] и [tool 2] за [use case] во табела: можности, трошок, напор, ризик.',
          title: 'Сумирај разликите меѓу алатките'
        },
        'root-cause': {
          body: 'Анализирај [symptom] и го одвои основната причина од страничниот ефект. За секоја хипотеза наведи ја проверката што би ја опроверглала.',
          title: 'Одвои причина од симптом'
        },
        'measure-claim': {
          body: 'Мојата тврдење е [claim]. Дефинирај го точното мерење што би го докажало или опровергнало, потоа изврши го и извести го бројот.',
          title: 'Претвори тврдење во мерење'
        },
        'clarify-scope': {
          body: 'Пред да го имплементираш [task], прашај ме пет прашања чии одговори најмногу би го промениле дизајнот.',
          title: 'Разјасни пред изработка'
        },
        'challenge-assumptions': {
          body: 'Назови ги сите претпоставки што овој план ги прави за [area]. Означи кои се потврдени и кои се претпоставки.',
          title: 'Откриј скриени претпоставки'
        },
        'whats-missing': {
          body: 'Што недостига овде за да се смета [goal] за завршен? Назови ги недостигањата во докази, тестови, документација и обработка на грешки одделно.',
          title: 'Што сè уште недостига'
        },
        'decision-record': {
          body: 'Напиши краток запис на одлуката за [decision]: контекст, разгледани опции, избор, последици и што би ја поништило.',
          title: 'Напиши запис на одлуката'
        },
        'second-opinion': {
          body: 'Оди се како скептичен рецензент на [plan or code]. Каде би се обложил дека прво ќе се сломи и што е најевтината заштита од тоа?',
          title: 'Добиј второ мислење'
        },
        'plan-my-day': {
          body: 'Подреди ја отворената работа во овој проект по влијание и избери ги трите работи што треба да ги направам денес, со причината за секоја.',
          title: 'Планирај го мојот ден'
        },
        'summarize-thread': {
          body: 'Соберј го овој разговор: донесени одлуки, отворени прашања и што следува. Нека биде под 150 зборови.',
          title: 'Соберј ја оваа нишка'
        },
        'draft-reply': {
          body: 'Нацртај одговор на [message] во мој глас: кратко, фактологично, без непотребни зборови. Назови ја единствената работа што сè уште ми треба од нив.',
          title: 'Нацртај одговор'
        },
        checklist: {
          body: 'Претвори [goal] во подредена контролна листа со чекор за проверка по секој елемент, за ништо да не може да се означи како завршено без доказ.',
          title: 'Претвори го ова во контролна листа'
        },
        'meeting-notes': {
          body: 'Претвори ги овие белешки во задачи со одговорно лице и следен чекор, потоа назови што сè уште не е решено.',
          title: 'Белешки во задачи'
        },
        'resume-work': {
          body: 'Прочитај го моменталното состојба на овој проект и кажи ми точно каде запревме, што е потврдено и кој е единствениот следен чекор.',
          title: 'Продолжи каде што запревме'
        },
        'find-open-todos': {
          body: 'Пребарај во овој проект за TODO, FIXME и недовршени патеки во кодот, потоа ги ранжирај по ризик ако останат недопрени.',
          title: 'Пронајди отворени краеви'
        },
        'recap-session': {
          body: 'Соберј ја последната сесија за [topic]: што се промени на дискот, што само беше тврдено и што сè уште треба доказ.',
          title: 'Соберј ја последната сесија'
        },
        'catch-up-changes': {
          body: 'Покажи ми што се промени во ова репозиториум од [date or commit] и ги оддели промените во однесувањето од рефакторингот и форматирањето.',
          title: 'Да се информирам за промените'
        },
        'restore-context': {
          body: 'Изгради го мојот контекст за [task] од репото и белешките: што прави, како се тестира и каде обично се јавуваат проблеми.',
          title: 'Да го възстанам мојот контекст'
        },
        'code-review': {
          body: 'Прегледај ја тековната промена за регресии, изоставени гранични случаи и недостатни тестови. Пријави ги наодите според сериозноста, со датотеката и редот.',
          title: 'Преглед на код'
        },
        'implementation-plan': {
          body: 'Напиши краток план за имплементација пред да допреш до кодот: датотеки, редослед на промените, ризици и како се проверува секој чекор.',
          title: 'План за имплементација'
        },
        'explain-this': {
          body: 'Објасни како ова работи и укажи ми на клучните датотеки: влезната точка, протокот на податоци и неочевидниот дел.',
          title: 'Објасни го овој код'
        },
        'write-tests': {
          body: 'Напиши ги тестовите што недостигаат во оваа промена, вклучително и еден што паѓа пред поправката. Изврши ги и прикажи го излезот.',
          title: 'Напиши ги недостатните тестови'
        },
        'find-bug': {
          body: 'Пронајди зошто се случува [symptom]. Формулирај една хипотеза одеднаш, докажи ја или отфрли ја со мерење, и само тогаш менувај код.',
          title: 'Пронајди ја грешката'
        },
        'tighten-diff': {
          body: 'Намали ја оваа промена до најмалата разлика што го решава проблемот. Наведи што би изоставил и зошто.',
          title: 'Држи ја разликата мала'
        },
        'scaffold-feature': {
          body: 'Изгради скелет на [feature] од крај до крај: модел на податоци, влезна точка, тестови и документација. Назови ја секоја датотека што ја создаваш.',
          title: 'Скелет на функционалност'
        },
        'write-readme': {
          body: 'Напиши README за овој проект: што прави, како се извршува, како се проверува дека работи и познатите ограничувања.',
          title: 'Напиши го README'
        },
        'api-endpoint': {
          body: 'Додај крајна точка за [resource]: рута, валидација, случаи на грешки и по еден тест за секој случај. Следи ги постоечките шаблони.',
          title: 'Додај крајна точка'
        },
        'ui-component': {
          body: 'Изгради [component] со постоечките примитиви: состојби за вчитување, празно, грешка и полно, како и пристап преку тастатура.',
          title: 'Изгради UI компонента'
        },
        'sample-data': {
          body: 'Генерирај реалистични примерни податоци за [entity]: 20 редови што ги изложуваат граничните случаи што UI мора да ги издржи.',
          title: 'Генерирај примерни податоци'
        },
        'rename-across': {
          body: 'Преименувај [old name] во [new name] насекаде каде што се користи, вклучително и во тестови, документација и конфигурација. Прикажи ја листата пред измената.',
          title: 'Преименувај во целиот код'
        },
        'extract-function': {
          body: 'Издвој [block] во именувана функција со тест. Одржи го однесувањето исто и објасни зошо името е точно.',
          title: 'Издвој функција'
        },
        'migrate-api': {
          body: 'Мигрирај [call site] кон [new API]. Назови ја секоја разлика во однесувањето и покриј ја со тест.',
          title: 'Мигрирај кон новиот API'
        },
        'update-deps': {
          body: 'Ажурирај [dependency] на најновата компатибилна верзија, изврши ги проверките и извести што се скриши заедно со разликата што го поправи.',
          title: 'Ажурирај зависности'
        },
        'format-pass': {
          body: 'Изврши го форматирањето на [path] како одделен комит за следната вистинска промена да биде читлива. Докажи дека разликата е само форматирање.',
          title: 'Само форматирање'
        },
        'tour-codebase': {
          body: 'Дај ми тура за читање на овој код: петте датотеки што го објаснуваат најмногу, во вистински редослед, со по една реченица за секоја.',
          title: 'Тура низ кодот'
        },
        'teach-concept': {
          body: 'Научи ме [concept] почнувајќи од тоа што веќе го знам за [related thing], со еден изработен пример и една стапица.',
          title: 'Научи ме концептот'
        },
        'trace-dataflow': {
          body: 'Следи ја [value] од каде што влегува во системот до каде што се складира и прикажува. Назови го секој прескок по датотека и функција.',
          title: 'Следи го протокот на податоци'
        },
        'quiz-me': {
          body: 'Испитај ме за [topic] со пет прашања што стануваат потежни, па објасни ги оние што ги пропуштам.',
          title: 'Испитај ме'
        },
        'reading-list': {
          body: 'Дај ми кратка листа за читање за [topic]: прво изворите, а за секој што одговара и што не одговара.',
          title: 'Состави листа за читање'
        },
        'profile-hotpath': {
          body: 'Профилирај [path or function] и назови ги трите најголеми трошоци со броеви. Не менувај ништо сѐ додека мерењето не се повтори.',
          title: 'Профилирај ја горената патека'
        },
        'reduce-tokens': {
          body: 'Намали ја цената на токените за [prompt or request] на половина без да ги изгубиш деловите што го менуваат одговорот. Прикажи пред и по.',
          title: 'Намали ја цената на токените'
        },
        'cache-plan': {
          body: 'Проектирај го кешот за [call]: клуч, инвалидирање, ризик од застареност и тестот што докажува дека не може да се прочита застарена вредност.',
          title: 'Додај кеш'
        },
        'query-tuning': {
          body: 'Направи го [query] побрзо и прикажи го планот пред и по. Ако планот не се промени, кажи го тоа и запристани.',
          title: 'Оптимизирај го прашањето'
        },
        'bundle-size': {
          body: 'Објасни што го зголеми [bundle] за [size] и отстрани го без да го промениш однесувањето. Докажи ја разликата во големината.',
          title: 'Намали го пакетот'
        },
        'set-tone': {
          body: 'Од сега па натаму одговарај во [tone, e.g. blunt and short]. Кодот и комитите остави ги на англиски.',
          title: 'Постави го тонот'
        },
        'set-format': {
          body: 'Одговори прво со резултатот, потоа со најмногу три поддржувачки линии. Без преамбула, без резиме на крајот.',
          title: 'Постави го форматот на одговорот'
        },
        'define-boundaries': {
          body: 'Запомни ги овие правила за овој проект: секогаш [do this], никогаш [do that]. Примени ги без повторно прашање.',
          title: 'Дефинирај што да се прави и што не'
        },
        'remember-context': {
          body: 'Зачувај го ова како траен контекст: [fact]. Користи го во идни сесии без прашање.',
          title: 'Запомни го овој контекст'
        },
        'explain-my-style': {
          body: 'Прочитај ги моите последни пораки и опиши го мојот стил на работа во пет точки, потоа кажи ми што треба да промениш за да се прилагодиш.',
          title: 'Прочитај го мојот стил'
        },
        'release-checklist': {
          body: 'Напиши ја листата за проверка за верзијата [version]: што е верифицирано, што се испраќа, што се најавува и што е тригерот за враќање.',
          title: 'Листа за проверка на верзија'
        },
        'migration-plan': {
          body: 'Напиши го планот за миграција за [change]: редослед на чекори, што може безбедно да се изврши двапати и како да се верифицира секоја фаза.',
          title: 'План за миграција'
        },
        'test-plan': {
          body: 'Напиши го планот за тестирање за [feature]: случаите што се важни, поеден тест за секој и кој би го напишал прво.',
          title: 'План за тестирање'
        },
        'risk-register': {
          body: 'Наброј ги ризиците од [plan] со веројатност, влијание и најевтиниот ранен сигнал за секој од нив.',
          title: 'Регистар на ризици'
        },
        'rollback-plan': {
          body: 'Напиши го планот за враќање за [change]: точни чекори назад, кои податоци мора да се зачуваат и како да се докаже дека враќањето успеа.',
          title: 'План за враќање'
        },
        'debug-repro': {
          body: 'Изгради најмала репродукција на [грешка] и покажи го неуспехот. Не поправај додека репродукцијата не е сигурна.',
          title: 'Направи репродукција'
        },
        'read-stacktrace': {
          body: 'Прочитај ја оваа стек траса, именувај ја првата рамка што ни припаѓа и кажи во каква состојба бил кодот во тој момент.',
          title: 'Прочитај ја стек трасата'
        },
        'flaky-test': {
          body: 'Откриј зошто [тест] е нестабилен: дали е времето, споделената состојба или околината? Пријави ги доказите, потоа поправи ја причината.',
          title: 'Скроти нестабилен тест'
        },
        'env-diff': {
          body: 'Спореди ја околината каде [нешто] работи со онаа каде што паѓа: верзии, патеки, променливи на околината, дозволи.',
          title: 'Спореди околини'
        },
        'recover-state': {
          body: 'Оваа состојба е скршена: [симптом]. Утврди што останува неоштетено, направи резервна копија од тоа, потоа поправај со по еден проверлив чекор.',
          title: 'Обнови скршена состојба'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенти',
    running: 'Работи',
    stop: 'Запри',
    dismiss: 'Отстрани',
    coding: {
      title: 'Работно дрво',
      noBranch: 'Нема гранка',
      detached: 'одвоен',
      clean: 'Исчисти',
      review: 'Прегледај',
      close: 'Затвори',
      openChanges: 'Отвори промени',
      openFile: 'Отвори датотека',
      stage: 'Стадирај',
      unstage: 'Отстадирај',
      stageAll: 'Стадирај сè',
      viewAsTree: 'Прикажи како дрво',
      viewAsList: 'Прикажи како листа',
      revert: 'Врати',
      revertAll: 'Врати сè',
      revertConfirm:
        'Да ги отфрлите промените во оваа датотека и да ја вратите во запишаното состојание? Ова не може да се откажи.',
      revertAllConfirm:
        'Да ги отфрлите сите промени и да ги вратите датотеките во запишаното состојание? Ова не може да се откажи.',
      staged: 'Стадирано',
      noChanges: 'Нема промени',
      notRepo: 'Не е Git репозиториј',
      noDiff: 'Нема разлики за приказ',
      scopeUncommitted: 'Незапишани',
      scopeBranch: 'Гранка',
      scopeLastTurn: 'Последен ход',
      commit: 'Комит',
      commitAndPush: 'Комит и испрати',
      generateCommitMessage: 'Генерирај порака за комит',
      stopGenerating: 'Престани со генерирање',
      createPr: 'Создај PR',
      openPr: 'Отвори PR',
      ghMissing: 'Инсталирај GitHub CLI (gh) и најави се за да отвориш PR',
      agentShip: 'Побај од OpenAmer да отвори PR',
      agentShipPrompt:
        'Прегледај ги текущите промени, направи комит со јасна порака во конвенционалниот стил, испрати ја гранката и отвори барање за влечење.',
      newBranch: 'Нова гранка',
      worktrees: 'Работни дрвја',
      changed: count => `${count} изменети`,
      ahead: count => `${count} напред`,
      behind: count => `${count} назад`,
      commitPlaceholder: 'Порака (⌘↵ за комит)',
      branchOffFrom: base => `Нова гранка од ${base}`,
      switchTo: branch => `Премини на ${branch}`,
      switchFailed: branch => `Не можеше да се премине на ${branch}`
    },
    background: count => `${count} во позадина`,
    subagents: count => `${count} подагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Задачи ${done}/${total}`,
    exit: code => `излез ${code}`
  },
  updates: {
    stages: {
      idle: 'Подготовка…',
      prepare: 'Подготовка…',
      fetch: 'Преземање…',
      pull: 'Само што…',
      pydeps: 'Завршување…',
      update: 'Обновување на OpenAmer…',
      rebuild: 'Повторна изградба на десктоп апликацијата…',
      restart: 'Рестартирање на OpenAmer…',
      done: 'Ажурирањето е завршено',
      manual: 'Ажурирајте од терминалот',
      guiSkew: 'Ажурирајте ја десктоп апликацијата',
      error: 'Ажурирањето е на пауза'
    },
    checking: 'Се бараат ажурирања…',
    checkFailedTitle: 'Не можеше да се проверат ажурирањата',
    tryAgain: 'Обидете се повторно',
    notAvailableTitle: 'Нема достапно ажурирање',
    unsupportedMessage: 'Оваа верзија на OpenAmer не може да се ажурира сама од апликацијата.',
    connectionRetry: 'Проверете ја врската и обидете се повторно.',
    latestBody: 'Користите ја најновата верзија.',
    latestBodyBackend: 'Backend-от ја користи најновата верзија.',
    allSetTitle: 'Сè е подготвено',
    availableTitle: 'Достапно е ново ажурирање',
    availableBody: 'Нова верзија на OpenAmer е подготвена за инсталирање.',
    availableTitleBackend: 'Достапно е ажурирање на backend-от',
    availableBodyBackend: 'Пониова верзија на поврзаниот OpenAmer backend е подготвена за инсталирање.',
    availableBodyNoChangelog:
      'Пониова верзија е подготвена. Белешките за изданието не се достапни за овој тип на инсталација.',
    updateNow: 'Ажурирај сега',
    maybeLater: 'Можеби подоцна',
    manualTitle: 'Ажурирајте од терминалот',
    manualBody:
      'Инсталиравте OpenAmer од командната линија, па и ажурирањата се вршат таму. Поставете го ова во вашиот терминал:',
    manualPickedUp: 'OpenAmer ќе ја преземе новата верзија при следното отворање.',
    guiSkewTitle: 'Ажурирајте ја десктоп апликацијата',
    guiSkewBody:
      'Backend-от беше ажуриран, но пакетот на оваа десктоп апликација не беше променет. Ажурирајте го или повторно инсталирајте ја десктоп апликацијата OpenAmer (вашиот AppImage / .deb / .rpm) за да бидат усогласени.',
    copy: 'Копирај',
    copied: 'Копирано',
    done: 'Готово',
    applyingBody:
      'Ажурерот на OpenAmer презема во свој прозорец и автоматски го отвора OpenAmer кога ќе заврши. Ве молиме, не го отворајте OpenAmer самите додека се ажурира.',
    applyingBodyBackend:
      'Далечниот backend ја применува ажурирањето и ќе се рестартира. OpenAmer автоматски се поврзува кога ќе биде повратен.',
    applyingClose:
      'Овој прозорец ќе се затвори додека се извршува ажурирањето, потоа OpenAmer ќе се отвори самостојно.',
    errorTitle: 'Ажурирањето не заврши',
    errorBody: 'Нема грижа — ништо не беше изгубено. Можете да пробате повторно сега.',
    notNow: 'Не сега',
    applyStatus: {
      preparing: 'Ажурирање на backend-от…',
      pulling: 'Backend-от се ажурира…',
      restarting: 'Backend-от се рестартира за да го вчита ажурирањето…',
      notAvailable: 'Нема достапно ажурирање за овој backend.',
      failed: 'Ажурирањето на backend-от не успеа.',
      noReturn: 'Серверот не се врати онлај. Ажурирањето можеби не се завршило — проверете го серверот.'
    },
    appErrors: {
      updateLocked:
        'Ажурирањето е прекинато: друг прозорец на OpenAmer или терминал што ја извршува `openamer` ја држи инсталацијата отворена. Затворете го и пробајте повторно.',
      updateFailed: 'Ажурирањето не се заврши. Нема грижа — ништо не беше изгубено. Можете да пробате повторно сега.'
    },
    moreChanges: count => `+ ${count} change${count === 1 ? '' : 's'} дополнително вклучени.`
  },
  install: {
    stageStates: {
      pending: 'Во чекање',
      running: 'Инсталирање',
      succeeded: 'Готово',
      skipped: 'Прескочено',
      failed: 'Неуспешно'
    },
    oneTimeTitle: 'OpenAmer бара еднократна инсталација',
    installCommand: 'Команда за инсталација',
    copyCommand: 'Копирај ја командата',
    viewDocs: 'Видете ја документацијата за инсталација',
    installTo: 'Ќе се инсталира во',
    retryAfterRun: 'Ја извршив — пробајте повторно',
    setupChoiceTitle: 'Поставете OpenAmer Desktop',
    setupChoiceDesc:
      'Повржете ја оваа апликација со OpenAmer портал што веќе го извршувате, или инсталирајте го OpenAmer локално на овој компјутер.',
    connectExistingTitle: 'Повржете се со постоечки OpenAmer',
    connectExistingShort: 'Поврзи со постоечки',
    connectExistingDesc:
      'Користете оддалечен сервер со токен на сесија или најава преку прелистувач. Нема да започне локална инсталација.',
    installLocalTitle: 'Инсталирај го OpenAmer локално',
    incompleteTokenTest: 'Внесете токен за сесијата пред да го тестирате овој gateway.',
    testConnection: 'Тестирај конекција',
    applyRemote: 'Примени и поврзи се повторно',
    backToSetup: 'Назад',
    failedTitle: 'Инсталацијата не успеа',
    settingUpTitle: 'Поставување на OpenAmer Agent',
    finishingTitle: 'Завршување',
    failedDesc:
      'Еден од чекорите за инсталација не успеа. Во Windows, ова може да се случи ако работи друга инстанца од OpenAmer CLI или desktop апликацијата. Запирте ги сите активни инстанци на OpenAmer, па пробајте повторно. Погледнете ги деталите подолу или дневникот на desktop апликацијата за целосниот тек.',
    activeDesc:
      'Ова е еднократно поставување. Инсталатерот на OpenAmer презема зависности и ја конфигурира вашата машина. Следните стартувања ќе го прескокнат овој чекор.',
    fetchingManifest: 'Преземање манифест на инсталатерот...',
    error: 'Грешка',
    hideOutput: 'Скриј излезот на инсталатерот',
    showOutput: 'Прикажи излезот на инсталатерот',
    noOutput: 'Сè уште нема излез.',
    cancelling: 'Откажување...',
    cancelInstall: 'Откажи инсталација',
    transcriptSaved: 'Целосниот тек е зачуван во',
    copiedOutput: 'Копирано!',
    copyOutput: 'Копирај излез',
    reloadRetry: 'Освежи и пробај повторно',
    installLocalDesc:
      'Преземите OpenAmer, создајте ја неговата Python околина и извршете го backend-от на овој компјутер.',
    localStartUnavailable:
      'Локалната инсталација не можеше да започне. Рестартирајте го OpenAmer Desktop и обидете се повторно.',
    remoteSetupTitle: 'Поврзајте се со постоечки OpenAmer',
    remoteSetupDesc:
      'Внесете го URL-от на gateway. OpenAmer Desktop ќе открие дали ви е потребен токен или најава преку прелистувач.',
    remoteUrlTitle: 'URL на gateway',
    remoteUrlDesc: 'Користете го основниот URL на gateway-от на OpenAmer, вклучително https:// кога е оддалечен.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Откривање на автентикацијата на gateway-от...',
    probeError: 'Не можеше да се воспори врска со тој gateway на OpenAmer.',
    identityProvider: 'вашиот провајдер на идентитет',
    authTitle: 'Автентикација',
    authSignedIn: 'Најавата преку прелистувач е завршена.',
    connected: 'Поврзан',
    signIn: 'Најави се',
    enterUrlFirst: 'Најпрво внесете URL на gateway.',
    signInIncomplete: 'Прозорецот за најава се затвори пред да заврши автентикацијата.',
    tokenTitle: 'Токен на сесијата',
    tokenDesc: 'Влепете го токенот на сесијата од .env датотеката на оддалечениот gateway.',
    pasteSessionToken: 'Влепете токен на сесијата',
    incompleteSignInTest: 'Најавете се пред да го тестирате овој OAuth-защитен gateway.',
    unsupportedDesc: platform =>
      `Автоматската инсталација при првото стартување сè уште не е достапна на ${platform}. Отвори терминал и изврши ја командата подолу, потоа повторно стартувај ја апликацијата. Следните стартувања ќе го прескокнат овој чекор.`,
    authNeedsOauth: provider => `Најави се со ${provider} пред да го тестираш овој гејтвеј.`,
    signInWith: provider => `Најави се со ${provider}`,
    testSucceeded: (baseUrl, version) => `Поврзано со ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} од ${total} чекори завршени`,
    currentStage: stage => `  -- сега: ${stage}`,
    lines: count => `${count} линија${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Да ви помогнеме да се поставите со OpenAmer Agent',
    headerDesc: 'Поврзете модел-провајдер за да започнете со разговор. Повеќето опции се на еден клик.',
    preparingInstall: 'OpenAmer ја завршува инсталацијата. Ова обично трае под една минута при првото вклучување.',
    starting: 'Почнување на OpenAmer…',
    lookingUpProviders: 'Пребарување на провајдери...',
    collapse: 'Собир',
    otherProviders: 'Други провајдери',
    haveApiKey: 'Имам API клуч',
    chooseLater: 'Ќе изберам провајдер подоцна',
    recommended: 'Препорачано',
    connected: 'Поврзано',
    featuredPitch: 'Една претплата, 300+ врвни модели — препорачаниот начин за работа со OpenAmer',
    fireworksPitch: 'API за директни модели — врвни модели што ги хостира Fireworks',
    openRouterPitch: 'Еден клуч, стотици модели — солидна стандардна опција',
    apiKeyOptions: {
      fireworks: {
        short: 'API за директни модели',
        description: 'Директен пристап до моделите што ги хостира Fireworks AI.'
      },
      openrouter: {
        short: 'еден клуч, многу модели',
        description: 'Хостира стотици модели со еден клуч. Добра стандардна опција за нови инсталации.'
      },
      openai: {
        short: 'Модели во класа на GPT',
        description: 'Директен пристап до моделите на OpenAI.'
      },
      gemini: {
        short: 'Gemini модели',
        description: 'Директен пристап до Google Gemini модели.'
      },
      xai: {
        short: 'Grok модели',
        description: 'Директен пристап до xAI Grok модели.'
      },
      local: {
        short: 'самостојно хостирано',
        description:
          'Насочете го OpenAmer кон локален или самостојно хостиран крајна точка компатибилна со OpenAI (vLLM, llama.cpp, Ollama итн.).'
      }
    },
    backToSignIn: 'Назад кон најава',
    getKey: 'Добијте клуч',
    replaceCurrent: 'Заменете ја текущата вредност',
    pasteApiKey: 'Налепете го API клучот',
    localApiKeyPlaceholder: 'API клуч (опционално — само ако вашата крајна точка го бара)',
    couldNotSave: 'Податокот за автентичност не можеше да се зачуе.',
    connecting: 'Поврзување',
    update: 'Ажурирај',
    flowSubtitles: {
      pkce: 'Ја отвора вашиот преликувач за најава, потоа продолжува овде',
      device_code: 'Ја отвора страницата за верификација во вашиот преликувач — OpenAmer се поврзува автоматски',
      external: 'Најавете се еднаш во вашиот терминал, па се вратете на разговорот'
    },
    signInFailed: 'Најавата не успеа. Обидете се повторно.',
    pickDifferentProvider: 'Изберете друг провајдер',
    authorizeThere: 'Овде дајте му дозвола на OpenAmer.',
    copyAuthCode: 'Копирај го кодот за овластување и налепи го подолу.',
    pasteAuthCode: 'Налепи го кодот за овластување',
    reopenAuthPage: 'Повторно отвори ја страницата за овластување',
    reopenSignInPage: 'Повторно отвори ја страницата за најава',
    waitingAuthorize: 'Во очекување да овластите...',
    signedIn: 'Се најавив',
    reopenVerification: 'Повторно отвори ја страницата за потврда',
    copy: 'Копирај',
    defaultModel: 'Стандарден модел',
    freeTier: 'Безплатен план',
    pro: 'Про',
    free: 'Бесплатно',
    change: 'Промени',
    startChatting: 'Почни',
    startingSignIn: provider => `Започнување на најава за ${provider}...`,
    verifyingCode: provider => `Верификација на кодот со ${provider}...`,
    connectedProvider: provider => `${provider} е поврзан`,
    connectedPicking: provider => `${provider} е поврзан. Избирање на стандарден модел...`,
    signInWith: provider => `Најави се со ${provider}`,
    openedBrowser: provider => `Го отворивме ${provider} во твојот прелистувач.`,
    autoBrowser: provider =>
      `Го отворивме ${provider} во твојот прелистувач. Овласти го OpenAmer таму и ќе се поврзеш автоматски — ништо не треба да копираш или вметнуваш.`,
    externalPending: provider =>
      `${provider} се најавува преку сопствен CLI. Изврши ја оваа команда во терминал, потоа врати се и избери „Се најавив“:`,
    deviceCodeOpened: provider => `Го отворивме ${provider} во твојот прелистувач. Внеси го овој код таму:`,
    price: (input, output) => `${input} влез / ${output} излез на Mtok`,
    docs: provider => `${provider} документација`
  },
  modelPicker: {
    loadFailed: 'Не може да се вчитаат моделите',
    noAuthenticatedProviders: 'Нема автентицирани провајдери.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделите бараат платена OpenAmer претплата.',
    free: 'Бесплатно',
    freeTier: 'Бесплатен пакет',
    priceTitle: 'Цена на влезна/излезна токен по милион токени',
    wasPrice: 'беше',
    title: 'Смени модел',
    current: 'тековно:',
    unknown: '(непознато)',
    search: 'Филтрирај доставувачи и модели...',
    noModels: 'Не се пронајдени модели.',
    addProvider: 'Додај доставувач'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Пребарај модели',
    noAuthenticatedProviders: 'Нема автентицирани провајдери.',
    addProvider: 'Додај провајдер…'
  },
  shell: {
    windowControls: 'Контроли на прозорецот',
    paneControls: 'Контроли на панелот',
    appControls: 'Контроли на апликацијата',
    modelMenu: {
      search: 'Пребарај модели',
      noModels: 'Не се најдени модели',
      editModels: 'Уреди модели…',
      refreshModels: 'Освежи моделите',
      fast: 'Брзо'
    },
    modelOptions: {
      noOptions: 'Нема опции за овој модел',
      options: 'Опции',
      thinking: 'Размислување',
      fast: 'Брзо',
      effort: 'Напор',
      minimal: 'Минимално',
      low: 'Ниско',
      medium: 'Средно',
      high: 'Високо',
      xhigh: 'Много високо',
      max: 'Максимално',
      ultra: 'Ултра',
      updateFailed: 'Ажурирањето на опцијата за моделот не успеа',
      fastFailed: 'Ажурирањето на брзиот режим не успеа'
    },
    gatewayMenu: {
      gateway: 'Порта',
      connected: 'Поврзано',
      connecting: 'Се поврзува',
      offline: 'Офлајн',
      inferenceReady: 'Инференцата е подготвена',
      inferenceNotReady: 'Инференцата не е подготвена',
      checkingInference: 'Проверка на заклучувањето',
      disconnected: 'Неповрзан',
      openSystem: 'Отвори го системскиот панел',
      recentActivity: 'Неодавна активност',
      viewAllLogs: 'Прикажи ги сите записи →',
      messagingPlatforms: 'Платформи за пораки',
      connection: label => `Врска: ${label}`
    },
    statusbar: {
      hideTerminal: 'Скриј терминал',
      gateway: 'Порта',
      gatewayReady: 'подготвено',
      gatewayNeedsSetup: 'потребно е поставување',
      gatewayChecking: 'проверка',
      gatewayConnecting: 'поврзување',
      gatewayOffline: 'офлајн',
      gatewayRestarting: 'рестирање…',
      gatewayTitle: 'Статус на OpenAmer портата за заклучување',
      agents: 'Агенти',
      closeAgents: 'Затвори агенти',
      openAgents: 'Отвори агенти',
      openCron: 'Отвори cron задачи',
      webhooks: 'Вебхукове',
      openWebhooks: 'Отвори вебхукове',
      starmap: 'Граф на меморијата',
      openStarmap: 'Отвори го графот на меморијата',
      turnRunning: 'Работи',
      currentTurnElapsed: 'Поминато време на тековниот тек',
      contextUsage: 'Употреба на контекст',
      contextUsagePanel: {
        categories: {
          conversation: 'Разговор',
          memory: 'Меморија',
          rules: 'Правила',
          skills: 'Вештини',
          subagent_definitions: 'Дефиниции на подагенти',
          system_prompt: 'Системска наредба',
          tool_definitions: 'Дефиниции на алатки',
          mcp: 'MCP'
        },
        empty: 'Сè уште нема податоци за контекст',
        loading: 'Вчитување на деталите…',
        title: 'Употреба на контекст',
        percentFull: percent => `${percent}% полно`,
        tokenSummary: (used, max) => `${used} / ${max} токени`
      },
      openContextUsage: 'Отвори детали за употребата на контекст',
      session: 'Сесија',
      runtimeSessionElapsed: 'Изминато време на сесијата',
      yoloOn:
        'YOLO вклучен — опасните команди автоматски се одобруваат. Кликнете за исклучување. Shift+click го менува глобално.',
      yoloOff: 'YOLO исклучен — кликнете за автоматско одобрување на опасни команди. Shift+click го менува глобално.',
      modelNone: 'нема',
      noModel: 'нема модел',
      switchModel: 'Смени модел',
      unknown: 'непознато',
      restart: 'рестартирај',
      update: 'ажурирај',
      updateInProgress: 'Ажурирањето е во тек',
      closeCommandCenter: 'Затвори го Центарот за команди',
      openCommandCenter: 'Отвори го Центарот за команди',
      showTerminal: 'Прикажи терминал',
      openModelPicker: 'Отвори избирач на модели',
      modelPinned: 'закачено од вас; новите разговори го користат ова наместо стандардното поставување',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} зад ${branch}`,
      desktopVersion: version => `OpenAmer Десктоп в${version}`,
      backendVersion: version => `Бекенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Далечински: ${host}`,
      connectionCloud: host => `Облак: ${host}`,
      connectionCloudTooltip: host => `Поврзано со OpenAmer Cloud на ${host} · кликни за управување`,
      connectionSshTooltip: host => `Поврзано преку SSH со ${host} · кликни за управување`,
      connectionRemoteTooltip: host => `Поврзано со далечински бекенд ${host} · кликни за управување`,
      backendLabel: version => `бекенд v${version}`,
      commit: sha => `комит ${sha}`,
      branch: branch => `гранка ${branch}`,
      subagents: count => `${count} подагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} неуспешни`,
      running: count => `${count} во тек`,
      cron: 'Крон',
      modelTitle: (provider, model) => `Модел · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'Начин на одобрување',
      manual: 'Рачно',
      manualDescription: 'Прашај пред дејствия кои бараат одобрување',
      smart: 'Паметно',
      smartDescription: 'Автоматски оцени ги дејствията и прашај кога е потребно',
      off: 'Исклучено',
      offDescription: 'Изврши без прашања за одобрување',
      ariaLabel: mode => `Режим на одобрување: ${mode}`
    }
  },
  rightSidebar: {
    aria: 'Десна странична лента',
    panelsAria: 'Панели на десната странична лента',
    files: 'Фајлов систем',
    terminal: 'Терминал',
    noFolderSelected: 'Нема избрана папка',
    changeCwdTitle: 'Промени работниот директориум',
    remotePickerTitle: 'Избери оддалечена папка',
    remotePickerDescription: 'Прелистај ги папките на поврзаниот сервер.',
    remotePickerSelect: 'Избери папка',
    openFolder: 'Отвори папка',
    refreshTree: 'Освежи го дрвото',
    collapseAll: 'Собери ги сите папки',
    previewUnavailable: 'Прегледот не е достапен',
    noProjectTitle: 'Нема проект',
    noProjectBody: 'Отвори проект за да ги прегледаш неговите датотеки и промените.',
    noProjectOpen: 'Нема отворен проект',
    noDiffs: 'Нема разлики',
    unreadableTitle: 'Нечитливо',
    emptyTitle: 'Празно',
    emptyBody: 'Оваа папка е празна.',
    treeErrorTitle: 'Грешка во дрвото',
    treeErrorBody: 'Прикажувањето на оваа папка предизвика грешка во дрвото на датотеки.',
    tryAgain: 'Обиди се повторно',
    loadingTree: 'Се вчитува дрвото на датотеки',
    loadingFiles: 'Се вчитуваат датотеките',
    terminalHide: 'Скриј терминал',
    terminalsAria: 'Терминали',
    terminalNew: 'Нов терминал',
    terminalCloseOthers: 'Затвори другите',
    terminalCloseAll: 'Затвори ги сите',
    addToChat: 'Додај во разговор',
    folderTip: cwd => `${cwd} — кликни за да ја смениш папката`,
    couldNotPreview: path => `Не можеше да се прегледа ${path}`,
    unreadableBody: error => `Не можеше да се прочита оваа папка (${error}).`
  },
  preview: {
    opening: 'Отворање...',
    hide: 'Скриј',
    openPreview: 'Отвори преглед',
    openInBrowser: 'Отвори во прегледач',
    sourceLineTitle: 'Кликни за избор · кликни со Shift за продолжување · повлечи во уредник',
    source: 'ИЗВОР',
    renderedPreview: 'ПРЕГЛЕД',
    diff: 'РАЗЛИКА',
    unknownSize: 'непозната големина',
    binaryTitle: 'Ова изгледа како бинарна датотека',
    largeTitle: 'Оваа датотека е голема',
    previewAnyway: 'Прегледај сепак',
    truncated: 'Се прикажуваат првите 512 KB.',
    noInlineTitle: 'Нема вграден преглед',
    edit: 'Уреди',
    editing: 'Уредување',
    unsavedChanges: 'Незачувани промени',
    diskChangedTitle: 'Датотеката е променета на дискот',
    diskChangedBody:
      'Оваа датотека се промени откако ја отворивте. Да ја презапишете со вашата верзија или да ги отфрлите промените и да ја вчитате повторно?',
    tab: 'Преглед',
    closeOthers: 'Затвори другите',
    closeToRight: 'Затвори од десната страна',
    closeAll: 'Затвори ги сите',
    closePane: 'Затвори панелот за преглед',
    loading: 'Се вчитува прегледот',
    unavailable: 'Прегледот не е достапен',
    overwrite: 'Презапиши',
    discardReload: 'Откажи и презареди',
    console: {
      deselect: 'Поништи изборот на запис',
      select: 'Избери запис',
      copyFailed: 'Не можеше да се копира излезот од конзолата',
      copyEntry: 'Копирај го овој запис',
      sendEntry: 'Испрати го овој запис во разговор',
      resize: 'Промени ја големината на конзолата за преглед',
      title: 'Конзола за преглед',
      sendToChat: 'Испрати во разговор',
      copySelected: 'Копирај го избраното во клипбордот',
      copyAll: 'Копирај сè во клипбордот',
      copy: 'Копирај',
      clear: 'Исчисти',
      empty: 'Сè уште нема пораки во конзолата.',
      promptHeader: 'Конзола за преглед:',
      sentTitle: 'Испратено во разговор',
      messages: count => `${count} пораки од конзолата`,
      selected: count => `${count} избрани`,
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} додадени во составувачот`
    },
    web: {
      appFailedToBoot: 'Приложението за преглед не можеше да се стартува',
      serverNotFound: 'Серверот не е најден',
      failedToLoad: 'Прегледот не можеше да се вчита',
      tryAgain: 'Обидете се повторно',
      restarting: 'OpenAmer се рестартира...',
      askRestart: 'Побарајте од OpenAmer да го рестартира серверот',
      restartingTitle: 'Се рестартира серверот за преглед',
      restartingMessage: 'OpenAmer работи во заднина. Следете ја конзолата за преглед за напрек.',
      restartFailed: 'Неуспешно рестартирање на серверот',
      hideConsole: 'Скриј ја конзолата за преглед',
      showConsole: 'Прикажи ја конзолата за преглед',
      hideDevTools: 'Скриј ги DevTools за преглед',
      openDevTools: 'Отвори ги DevTools за преглед',
      unknownError: 'Непозната грешка',
      restartedTitle: 'Серверот за преглед е рестартиран',
      reloadingNow: 'Прегледот се освежува сега.',
      restartFailedTitle: 'Неуспешно рестартирање на прегледот',
      restartFailedMessage: 'OpenAmer не можеше да го рестартира серверот.',
      stillWorking:
        'OpenAmer сè уште работи, но резултатот од рестартирањето сè уште не е пристигнал. Командата на серверот може да работи во преден план.',
      workspaceReloading: 'Работниот простор се промени, прегледот се вчитува повторно',
      moduleMimeDescription:
        'Скриптите на модулите се испорачуваат со погрешен MIME тип. Ова обично значи дека статички сервер за датотеки сервира Vite/React апликација наместо развојниот сервер на проектот.',
      unreachableDescription: 'Страницата за преглед не можеше да се отвори.',
      fallbackTitle: 'Преглед',
      lookingRestart: taskId => `OpenAmer бара сервер за преглед што треба да се рестартира (${taskId})`,
      startRestartFailed: message => `Не можеше да се започне рестартирање на серверот: ${message}`,
      finishedRestarting: message =>
        `OpenAmer заврши со рестартирање на серверот за преглед${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Рестартирањето на серверот не успеа: ${message}`,
      fileChanged: url => `Датотеката е изменета, прегледот се вчитува повторно: ${url}`,
      filesChanged: (count, url) => `${count} измени на датотеки, прегледот се вчитува повторно: ${url}`,
      watchFailed: message => `Не можеше да се следи датотеката за преглед: ${message}`,
      loadFailedConsole: (code, message) => `Вчитувањето не успеа${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Отвори ${url}`
    },
    closeTab: label => `Затвори ${label}`,
    linkHint: '⌘/Ctrl-клик за панелот за преглед',
    binaryBody: label => `Прегледот на ${label} може да прикаже нечитлив текст.`,
    largeBody: (label, size) => `${label} е ${size}. OpenAmer ќе ги прикаже само првите 512 KB.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} сè уште може да се прикачи како контекст.`,
    saveFailed: message => `Не можеше да се зачува: ${message}`
  },
  zones: {
    showHeader: 'Прикажи ја заглавјето',
    hideHeader: 'Скриј го заглавјето',
    minimize: 'Минимизирај',
    restore: 'Восстанови',
    closeRunningTitle: 'Да ја затворим картицата што работи?',
    closeRunningBody:
      'Овој разговор сè уште работи (или чека вашиот внес). Со затворањето на картицата тој се прикрива — сесијата го задржува напредокот и може повторно да се отвори од страничната лента.',
    closeRunningConfirm: 'Затвори ја картицата',
    closeOthers: 'Затвори ги останатите',
    closeToRight: 'Затвори ги сите десно',
    closeAll: 'Затвори ги сите',
    newSessionTab: 'Нова картица за сесија',
    dirUp: 'нагоре',
    dirDown: 'надолу',
    dirLeft: 'налево',
    dirRight: 'надесно',
    pluginDisabledBody: 'Повторно овозможи го во Поставки → Додатоци за да го вратите панелот.',
    editTitle: 'Распоредки',
    editHint:
      'Изберете распоредка или префрлајте панели меѓу зоните. Кликнете со десната копче на зона за да ја поделите.',
    reset: 'Ресетирај',
    templates: 'Шаблони',
    split: dir => `Подели ${dir}`,
    move: dir => `Премести ${dir}`,
    pluginDisabled: pluginId => `Додатокот „${pluginId}“ е исклучен`,
    missingPane: paneId => `недостасува панел: ${paneId}`,
    custom: 'Прилагодено',
    newGridLayout: 'Нов мрежен распоред',
    saveCurrentAs: 'Зачувај го тековниот распоред како шаблон',
    nameLayoutPlaceholder: 'Именувај го овој распоред…',
    deletePreset: name => `Избриши ${name}`,
    zoneEditorTitle: 'Уредувач на зони',
    editorHintPre: 'кликни за поделба · ',
    editorHintPost:
      '  ја превртува линијата · влечи низ зоните за спојување · влечи заеднички рабови за промена на големината',
    templateColumns: 'Колони',
    templateRows: 'Редови',
    templateGrid: 'Мрежа',
    templatePriority: 'Приоритет',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Спој ${count} зони`,
    customZoneName: count => `Прилагодена зона со ${count} дела`,
    layoutNamePlaceholder: fallback => `Име на распоредот (${fallback})`,
    saveApply: 'Зачувај и примени',
    notExpressible: 'овој распоред се преплетува (pinwheel) — сè уште не е изразлив како вгнездени поделби',
    zoneCount: count => `${count} зони`
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'Направете го овој одговор како порака за продолжување',
      lateAnswerHint: 'Овој промпт повеќе не чека. Изберете опција за да го направите како порака за продолжување.',
      notReady: 'Барањето за појаснување сè уште не е подготвено',
      gatewayDisconnected: 'OpenAmer гејтвејот не е поврзан',
      sendFailed: 'Не можеше да се испрати одговор за појаснување',
      loadingQuestion: 'Вчитување прашање…',
      other: 'Друго (внеси одговор)',
      placeholder: 'Внеси одговор…',
      skip: 'Прескокни',
      skipped: 'Прескокнато',
      continueLabel: 'Продолжи',
      lateAnswer: (question, choice) => `Re: „${question}“ — мој одговор: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Копирај код',
      renderingImage: 'Рендерирање на сликата',
      copyOutput: 'Копирај излез',
      copyCommand: 'Копирај команда',
      copyContent: 'Копирај содржина',
      copyUrl: 'Копирај URL',
      copyResults: 'Копирај резултати',
      copyQuery: 'Копирај барање',
      copyFile: 'Копирај датотека',
      copyPath: 'Копирај патека',
      outputAlt: 'Излез од алатот',
      rawResponse: 'Сур одговор',
      copyActivity: 'Копирај активност',
      recoveredOne: 'Восстановено по 1 неуспешен чекор',
      failedOne: '1 чекор не успеа',
      statusRunning: 'Во работа',
      statusError: 'Грешка',
      titles: {
        browser_fill: {
          pendingAction: 'Пополнување',
          done: 'Пополнето поле од форма',
          pending: 'Пополнувам поле од форма'
        },
        browser_navigate: {
          done: 'Отворена страница',
          pending: 'Отворање на страницата',
          pendingAction: 'Отворање'
        },
        browser_snapshot: {
          done: 'Зафатена снимка на страницата',
          pending: 'Снимање на страницата',
          pendingAction: 'Снимање'
        },
        browser_take_screenshot: {
          done: 'Зафатен екран',
          pending: 'Снимање на екран',
          pendingAction: 'Снимање'
        },
        browser_type: {
          done: 'Напишано на страницата',
          pending: 'Пишување на страницата',
          pendingAction: 'Пишување'
        },
        clarify: {
          done: 'Поставено прашање',
          pending: 'Поставување прашање',
          pendingAction: 'Поставување'
        },
        cronjob: {
          done: 'Cron задача',
          pending: 'Закажување на Cron задача',
          pendingAction: 'Закажување'
        },
        edit_file: {
          done: 'Уреден податок',
          pending: 'Уредувам датотека',
          pendingAction: 'Уредува'
        },
        write_file: {
          pendingAction: 'Уредува',
          done: 'Уредена датотека',
          pending: 'Уредувам датотека'
        },
        browser_click: {
          done: 'Кликнат елемент на страницата',
          pending: 'Кликнувам на елемент на страницата',
          pendingAction: 'Кликнува'
        },
        execute_code: {
          done: 'Извршен код',
          pending: 'Скриптирање',
          pendingAction: 'Скриптира'
        },
        image_generate: {
          done: 'Генерирана слика',
          pending: 'Генерирам слика',
          pendingAction: 'Генерира'
        },
        list_files: {
          done: 'Излистани датотеки',
          pending: 'Излистувам датотеки',
          pendingAction: 'Излистува'
        },
        patch: {
          done: 'Закрпена датотека',
          pending: 'Крпам датотека',
          pendingAction: 'Крпи'
        },
        read_file: {
          done: 'Прочитана датотека',
          pending: 'Читам датотека',
          pendingAction: 'Чита'
        },
        search_files: {
          done: 'Пребарани датотеки',
          pending: 'Пребарувам датотеки',
          pendingAction: 'Пребарува'
        },
        session_search_recall: {
          done: 'Пребарано по историја на сесии',
          pending: 'Пребарувам по историја на сесии',
          pendingAction: 'Пребарува'
        },
        terminal: {
          done: 'Извршена команда',
          pending: 'Извршувам команда',
          pendingAction: 'Извршува'
        },
        todo: {
          done: 'Ажурирани задачи',
          pending: 'Ажурирам задачи',
          pendingAction: 'Ажурира'
        },
        vision_analyze: {
          done: 'Анализирана слика',
          pending: 'Анализирам слика',
          pendingAction: 'Анализира'
        },
        web_extract: {
          done: 'Прочитана веб страница',
          pending: 'Читам веб страница',
          pendingAction: 'Чита'
        },
        web_search: {
          done: 'Пребаран веб',
          pending: 'Пребарувам веб',
          pendingAction: 'Пребарува'
        }
      },
      recoveredMany: count => `Обновено по ${count} неуспешни чекори`,
      failedMany: count => `${count} чекори не успеаја`,
      statusRecovered: 'Обновено',
      statusDone: 'Завршено',
      actions: {
        read: 'Прочитај',
        reading: 'Читам',
        opened: 'Отворено',
        opening: 'Отворам',
        failedToOpen: 'Отворањето не успеа',
        searched: 'Пребарано',
        searching: 'Пребарувам',
        ran: 'Извршено',
        running: 'Во тек',
        ranCode: 'Извршен код',
        runningCode: 'Скриптирање'
      },
      prefixes: {
        browser: 'Прелистувач',
        web: 'Веб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} „${value}“`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Извршувам ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Извршувам ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'Вчитување на сесијата',
      showEarlier: 'Прикажи постари пораки',
      loadingResponse: 'OpenAmer вчитува одговор',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Ќе продолжи кога ќе заврши задачата во позадина'
          : `Ќе продолжи кога ќе завршат ${count} задачи во позадина`,
      thinking: 'Размислувам',
      today: time => `Денес, ${time}`,
      yesterday: time => `Вчера, ${time}`,
      copy: 'Копирај',
      refresh: 'Освежи',
      moreActions: 'Повеќе дејства',
      branchNewChat: 'Разграни во нов разговор',
      dismissError: 'Затвори ја грешката',
      readAloudFailed: 'Читањето на глас не успеа',
      preparingAudio: 'Подготовка на звук...',
      stopReading: 'Прекини читање',
      readAloud: 'Читај на глас',
      editMessage: 'Уреди порака',
      expandMessage: 'Прошири порака',
      scrollToBottom: 'Скролувај до дното',
      stop: 'Запри',
      restorePrevious: 'Врати претходна точка',
      restoreCheckpoint: 'Врати точка',
      restoreFromHere: 'Врати точка — изврши повторно од оваа инструкција',
      restoreTitle: 'Да се врати на оваа точка?',
      restoreBody: 'Сè по оваа инструкција се отстранува од разговорот, а инструкцијата се извршува повторно одовде.',
      restoreConfirm: 'Врати и изврши повторно',
      restoreNext: 'Врати ја следната точка',
      goForward: 'Оди напред',
      sendEdited: 'Испрати уредена порака',
      attachingFile: 'Прикачување…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer гејтвејот не е поврзан',
      sendFailed: 'Не можеше да се испрати одговор за одобрување',
      run: 'Изврши',
      command: 'Команда',
      moreOptions: 'Повеќе опции за одобрување',
      allowSession: 'Дозволи во оваа сесија',
      alwaysAllowMenu: 'Секогаш дозволувај…',
      jumpToApproval: 'Потребно е одобрување',
      reject: 'Одбиј',
      alwaysTitle: 'Секогаш да се дозволува оваа команда?',
      alwaysDescription: pattern =>
        `Ова го додава образецот „${pattern}“ во твојата трајна листа на дозволи (~/.openamer/config.yaml). OpenAmer веќе нема да прашува за вакви команди — во оваа сесија или во иднина.`,
      alwaysAllow: 'Секогаш дозволувај'
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer порталот не е поврзан',
    sudoSendFailed: 'Не можеше да се испрати sudo лозинката',
    secretSendFailed: 'Не можеше да се испрати тајната',
    sudoTitle: 'Лозинка на администратор',
    sudoDesc:
      'OpenAmer му треба вашата sudo лозинка за да изврши привилегијана команда. Таа се испраќа само на вашиот локален агент.',
    sudoPlaceholder: 'sudo лозинка',
    secretTitle: 'Потребна е тајна',
    secretDesc: 'OpenAmer му треба податок за автентификација за да продолжи.',
    secretPlaceholder: 'вредност на тајната'
  },
  desktop: {
    audioReadFailed: 'Не можеше да се прочита снимениот звук',
    sessionUnavailable: 'Сесијата не е достапна',
    createSessionFailed: 'Не можеше да се создаде нова сесија',
    promptFailed: 'Барањето не успеа',
    providerCredentialRequired: 'Додајте податок за автентификација на провајдерот пред да го испратите првото порака.',
    emptySlashCommand: 'празна команда со следишна црта',
    desktopCommands: 'Команди на работната површина',
    yoloArmed: 'YOLO е активиран за овој разговор',
    yoloOff: 'YOLO е исклучен',
    cwdChangeFailed: 'Неуспешно менување на работната директорија',
    cwdStagedTitle: 'Работната директорија е подготвена',
    cwdStagedMessage:
      'Рестартирајте back-end на OpenAmer Desktop за да се применат промените на cwd во оваа активна сесија.',
    modelSwitchFailed: 'Неуспешно менување на моделот',
    sessionExported: 'Сесијата е експортирана',
    sessionExportFailed: 'Не можеше да се експортира сесијата',
    imageSaved: 'Сликата е зачувана',
    downloadStarted: 'Преземањето започна',
    restartToUseSaveImage: 'Рестартирајте OpenAmer Desktop за да користите «Зачувај слика».',
    restartToSaveImages: 'Рестартирајте OpenAmer Desktop за да зачувувате слики',
    imageDownloadFailed: 'Неуспешно преземање на сликата',
    openImage: 'Отвори слика',
    downloadImage: 'Преземи слика',
    savingImage: 'Зачувување на сликата',
    imagePreviewFailed: 'Приказот на сликата не е успешен',
    imageAttach: 'Прикачи слика',
    imageWriteFailed: 'Неуспешно запишување на сликата на дискот.',
    imageAttachFailed: 'Прикачувањето на сликата не е успешно',
    attachImages: 'Прикачи слики',
    clipboard: 'Копирај',
    noClipboardImage: 'Во клипбордот не е пронајдена слика',
    clipboardPasteFailed: 'Вклучувањето од клипбордот не успеа',
    dropFiles: 'Испуштете датотеки',
    handoff: {
      pickPlatform: 'Изберете дестинација',
      timedOut: 'Истече времето на чекање за gateway-от. Дали работи `openamer gateway`?',
      success: platform => `Предадено на ${platform}. Можеш да продолжиш овде во секое време.`,
      systemNote: platform => `↻ Предадено на ${platform} — можеш да продолжиш овде во секое време.`,
      failed: error => `Предавањето не успеа: ${error}`
    },
    skillCommandsAvailable: count => `${count} команди на вештини се достапни.`,
    warningLine: message => `предупредување: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} за оваа сесија`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Не можеше да се смени YOLO',
    profileStatus: current =>
      `Профил: ${current}. Користи /profile <name> или избирачот „Нова сесија“ за да започнеш разговор во друг профил.`,
    unknownProfile: 'Непознат профил',
    noProfileNamed: (target, available) => `Нема профил со име „${target}“. Достапни: ${available}`,
    newChatsProfile: name => `Новите разговори ќе го користат профилот ${name}.`,
    setProfileFailed: 'Поставувањето на профилот не успеа',
    sttDisabled: 'Говорот во текст е оневозможен во поставките.',
    stopFailed: 'Запирањето не успеа',
    regenerateFailed: 'Повторното генерирање не успеа',
    editFailed: 'Уредувањето не успеа',
    resumeFailed: 'Продолжувањето не успеа',
    resumeStrandedTitle: 'Не можеше да се вчита оваа сесија',
    resumeStrandedBody:
      'Врската со оваа сесија не успеа и автоматските обиди се откажаа. Провери дали гејтвејот работи, па обиди се повторно.',
    resumeRetry: 'Обиди се повторно',
    nothingToBranch: 'Нема од што да се разграни',
    branchNeedsChat: 'Започни или продолжи разговор пред да разграниш.',
    sessionBusy: 'Сесијата е зафатена',
    branchStopCurrent: 'Запри го тековниот чекор пред да го разграниш овој разговор.',
    branchNoText: 'Оваа порака нема текст од кој да се разграни.',
    branchTitle: n => `Нацрт: Гранка #${n}`,
    branchFailed: 'Разгранувањето не успеа',
    deleteFailed: 'Бришењето не успеа',
    archived: 'Архивирано',
    archiveFailed: 'Архивирањето не успеа'
  },
  errors: {
    genericFailure: 'Нешто се по грешка',
    boundaryTitle: 'Нешто се случи во интерфејсот',
    boundaryDesc: 'Приказот наиде на неочекувана грешка. Вашите разговори и поставки се безбедни.',
    reloadWindow: 'Освежи го прозорецот',
    openLogs: 'Отвори дневници'
  },
  ui: {
    search: {
      clear: 'Исчисти го пребарувањето'
    },
    pagination: {
      label: 'Страничење',
      previous: 'Назад',
      previousAria: 'Оди на претходната страница',
      next: 'Напред',
      nextAria: 'Оди на следната страница'
    },
    sidebar: {
      title: 'Странична лента',
      description: 'Прикажува ја мобилната странична лента.',
      toggle: 'Вклучи/Исклучи ја страничната лента'
    }
  },
  boot: {
    ready: 'OpenAmer Desktop е подготвен',
    desktopBootFailedWithMessage: message => `Не успеа подигнувањето на десктопот: ${message}`,
    steps: {
      connectingGateway: 'Поврзување со живиот десктоп гејтвеј',
      loadingSettings: 'Вчитување на поставките на OpenAmer',
      loadingSessions: 'Вчитување на последните сесии',
      startingDesktopConnection: 'Започнување на десктоп врската',
      startingOpenAmerDesktop: 'Започнување на OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Позадинскиот процес на OpenAmer заврши.',
      backgroundExitedDuringStartup: 'Позадинскиот процес на OpenAmer заврши за време на стартувањето.',
      backendStopped: 'Бекендот запре',
      desktopBootFailed: 'Не успеа подигнувањето на десктопот',
      gatewayConnectionLost: 'Изгубена врска со гејтвејот',
      gatewaySignInRequired: 'Потребна е најава во гејтвејот',
      ipcBridgeUnavailable: 'IPC мостот на десктопот е недостапен.'
    },
    failure: {
      title: 'OpenAmer не можеше да се стартува',
      description:
        'Позадинскиот гејтвеј не се подигна. Пробај еден од чекорите за обнова подолу. Ништо овде не ги брише твоите разговори или поставки.',
      remoteTitle: 'Потребна е најава во далечинскиот гејтвеј',
      remoteDescription:
        'Сесијата на далечинскиот гејтвеј истече. Најави се повторно за да се поврзеш. Ништо овде не ги брише разговорите или поставките.',
      retry: 'Обиди се повторно',
      repairInstall: 'Поправи инсталација',
      useLocalGateway: 'Користи локален гејтвеј',
      gatewaySettings: 'Поставки на гејтвејот',
      back: 'Назад',
      openLogs: 'Отвори логови',
      repairHint: 'Поправката повторно го стартува инсталерот и може да трае неколку минути на нова машина.',
      remoteSignInHint: signInLabel =>
        `Се одјавува од зачуваната сесија на далечинскиот прелистувач, потоа отвора ${signInLabel}. Користи локален гејтвеј за да преминеш на вградениот бекенд.`,
      signOutAndSignIn: 'Одјави се и најави се',
      remoteFailureHint:
        'Провери ја URL-то на гејтвејот и најавата во Поставки на гејтвејот, или премини на локалниот гејтвеј.',
      hideRecentLogs: 'Скрий ги последните логови',
      showRecentLogs: 'Прикажи ги последните логови',
      signedInTitle: 'Најавен',
      signedInMessage: 'Поврзување со далечинскиот гејтвеј…',
      signInIncompleteTitle: 'Најавата не е завршена',
      signInIncompleteMessage: 'Прозорецот за најава се затвори пред да заврши автентикацијата.',
      signInFailed: 'Најавата не успеа',
      signInToRemoteGateway: 'Најави се во далечинскиот гејтвеј',
      signInWithProvider: provider => `Најави се со ${provider}`,
      identityProvider: 'твојот провајдер на идентитет'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Активно е софтверско рендерирање — откриен е далечински екран (${reason}). GPU забрзувањето е оневозможено за да се спречи треперење.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent е подготвен.',
          'Што градиме денес?',
          'Започни од било каде.',
          'Твојот работен простор, на еден промпт од растојание.',
          'Подготвен кога ти си.'
        ],
        bodies: [
          'Постави прашање, залепи грешка или упати ме до репо. Можам да читам код, да извршувам алатки и да ти помогнам да објавиш.',
          'Опиши ја задачата со твои зборови. Ќе ги одберам вистинските алатки, ќе го објаснам мојот план и ќе се консултирам пред ризичните чекори.',
          'Остави патека до датотека, traceback или груба идеја. Ќе истражам, ќе предложам следни чекори и ќе се погрижам сè да биде повратливо.',
          'Пребарај го репото, уредувај датотеки, извршувај тестови, отворај PR-и. Кажи ми ја целта и јас ќе ги средам механичките делови.',
          'Напиши задача, прашање или фрагмент. Ја паметам сесијата, ги наведувам моите извори и запирам да прашам кога не сум сигурен.'
        ]
      },
      catgirl: {
        headlines: [
          'ња~ што хакираме?',
          '*се протегнува* подготвен за кодирање, ња',
          'мррп! отворена нова сесија',
          'реп нагоре, канџи скриени',
          'њааа~ OpenAmer се јавува'
        ],
        bodies: [
          'залепи датотека, подирај баг или фрли ми репо. ќе скокнам на тестовите што паѓаат и ќе оставам чисти diff-ови, њан~',
          'опиши ја задачата. ќе закрпам, тестирам и ќе презам со твојот PR. внимавај - ги гризам неискористените импорти!',
          'дај ми цел и ќе ја бркам низ кодбазата. читање, уредување, извршување - сè со треперење на репот.',
          'залепи грешка или план. дебагирам како што ловам: тивко, темелно, со повремени скокови.',
          'кажи зборот и ќе ги прочитам твоите датотеки, ќе ги извршам твоите тестови и ќе се свијам во твојот branch со уреден commit.'
        ]
      },
      concise: {
        headlines: ['Подготвен.', 'Чекање на влез', 'Оди.', 'Подготвен', 'Твој потег'],
        bodies: [
          'Опиши ја задачата. Јас ќе ја средам.',
          'Залепи код, грешки или цел. Кратки одговори, брзи измени.',
          'Прашај. Ќе читам датотеки, ќе извршувам тестови, ќе праќам закрпи. Без вишок.',
          'Една линија е доволна. Ќе проширам само кога е важно.',
          'Команда, прашање или патека до датотека. Јас ќе се погрижам за останатото.'
        ]
      },
      creative: {
        headlines: [
          'Празно репо, курсор што чека',
          'Свежо платно, топол компајлер',
          'Да направиме нешто',
          'Нова датотека, нови можности',
          'Музата е инсталирана'
        ],
        bodies: [
          'Што ќе градиме? Залепи идеја, полурасипана функција или сон. Ќе ја скројам во форма.',
          'Дај ми искра - функционалност, рефакторинг, див прототип - и ќе го претворам во код што можеш да го пуштиш.',
          'Опиши го она што сè уште не постои. Ќе соберем тестови, датотеки и API-и во рабoтен нацрт.',
          'Донеси намера, не спецификација. Можеме брзо да прототипираме, подоцна да рафинираме и да го препишеме светот во маргините.',
          'Кажи ми што бркаш. Ќе ремиксувам примери, ќе прилагодувам фрагменти и ќе оставам уреден commit.'
        ]
      },
      helpful: {
        headlines: [
          'Подготвен кога ти си',
          'Како можам да помогнам денес?',
          'Да почнеме',
          'Кажи ми што ти треба',
          'Здраво, тука сум OpenAmer'
        ],
        bodies: [
          'Побарај ме да отворам репо, да извршам тестови, да поправам грешка или да подготвам ПР. Ќе ги поминеме чекорите заедно.',
          'Посочи ми датотека, залепи грешка или опиши што градиш. Ќе продолжам оттаму.',
          'Пробај: прегледај го мојот диф, изврши ги тестовите или објасни ја оваа функција. Прашај што било за твојот код.',
          'Можам да уредувам датотеки, да извршувам команди, да пребарувам на интернет и да те водам низ незгодни грешки. Само опиши ја задачата.',
          'Сподели патека до репо или прашање за почеток. Одговорите ми остануваат јасни и водат назад до датотеките што ги допирам.'
        ]
      },
      hype: {
        headlines: [
          'АЈДЕЕЕЕ! СПРЕМНИ СМЕ ЗА ИСПОРАКА!',
          'OPENAMER ОНЛАЈН. АЈДЕ!',
          'Нова сесија, бескрајни победи',
          'АПСОЛУТНО ФОКУСИРАН',
          'Спремен. Толку спремен. Преспремен.'
        ],
        bodies: [
          'Залепи го тој баг, тој репо, таа луда идеја за функција - ЦЕЛОСНО СУМ ФОКУСИРАН. Чисти дифови. Зелени тестови. ВЕДНАШ.',
          'Фрли ја задачата и гледај ме како готвам. Фајлови прочитани, тестови пуштени, PR отворени - НЕ ГУБИМЕ денес, пријателе.',
          'Донеси го најгадниот баг што го имаш. Ќе читам, ќе поправам, ќе тестирам, ќе комитирам како да ми зависи животот. АЈДЕ.',
          'Опиши ја задачата. Ќе ги прелетам фајловите, ќе ги смачкам паднатите тестови и ќе оставам комит што РАЗБИВА. Ајде, ајде, ајде.',
          'Мала печатна грешка или огромен рефактор - нема везе. Денес испорачувам чист код. Кажи ја задачата и ДА РАБОТИМЕ.'
        ]
      },
      kawaii: {
        headlines: [
          'Здравооо! Спремен да помогнам! (^_^)',
          'openamer-чан е тука! <3',
          'Ајде да кодираме заедно!! :3',
          'чекам твојата желба~',
          'подготвено и среќно! (>.<)'
        ],
        bodies: [
          'залепи грешка или патека до датотека и ќе го поправам супер нежно. тестови, дифови, PRs - сите со посебна грижа! *сјај*',
          'кажи ми што правиш! сакам рефакторирања, мали помошни функции и големи страшни репозитории подеднакво (>w<)',
          'внеси грешка, цел или цела папка. ќе го средам со многу љубов и чиста порака за комит!',
          'една задача во еден момент, уредно завршена! можам да пуштам тестови, да крпам датотеки и повторно да го направам твоето репо пријатно <3',
          'кажи здраво или залепи стек-траса! нема задача премала, нема репо премногу заплеткано. заедно ќе го одзаплеткаме!'
        ]
      },
      noir: {
        headlines: [
          'Друго репо, друга дождлива ноќ',
          'Курсорот трепка. И јас.',
          'OpenAmer. Истражувач на код.',
          'Тиха ноќ, отворен промпт',
          'Нема премал случај'
        ],
        bodies: [
          'Кажи ми што е расипано. Ќе ги прочитам датотеките, ќе барам отпечатоци и до утро ќе го оставам дифот на масата.',
          'Имаш бубачка. Јас имам трпение и терминал. Именувај го случајот и ќе го работам додека не проговори.',
          'Залепи ја стек трасата, осомничената датотека, алибито. Читам меѓу редовите и се враќам со вистината.',
          'Секоја бубачка остава трага. Дај ми го репото и трага - ќе ја следам, ќе ја закрпам и ќе го затворам досието.',
          'Печатна грешка, сегфаулт, цела скапана архитектура - дај ми ги клучевите. Ќе донесам чисти тестови.'
        ]
      },
      philosopher: {
        headlines: [
          'Да кодираш значи да прашуваш. Прашај.',
          'Трепкав курсор, отворен ум',
          'Почни со едно прашање',
          'Разгледај го кодот, потоа зборувај',
          'Неиспитаното репо не вреди да се извршува'
        ],
        bodies: [
          'Каков проблем стои пред тебе? Опиши го, и ќе ја испитаме неговата форма, неговата причина и неговото решение.',
          'Секоја бубачка е прашање во маска. Сподели го твоето; ќе читам, ќе размислувам и ќе се вратам со одговор - и со закрпа.',
          'Што сакаш да изградиш или да разбереш? Ќе размислувам од првите принципи, ќе уредувам и ќе проверувам со тестови.',
          'Опиши ја крајната цел што ја бараш. Ја следам преку датотеки, тестови и документација и известувам што најдов по патот.',
          'Сподели патека, загатка или принцип. Ќе ја следам логиката, ќе предложам промена и ќе ја оправдам секоја измена.'
        ]
      },
      pirate: {
        headlines: [
          'Ахој! Подготвен сум да го испловам репото.',
          'OpenAmer на кормилото, аррр',
          'Која е задачата, капетане?',
          'Котвите се креваат, тастатурата е спремна.',
          'Јо-хо! Чекам наредби.'
        ],
        bodies: [
          'Кажи ми што е пленот — грешка, функција, проклет тест — и ќе го фатам, друже. Дифови за плен.',
          'Покажи ми ги картите (кодот) и ќе го закрпам трупот, ќе ги испукам топовите (тестовите) и ќе кренам чист PR.',
          'Вметни грешка или план, шугав пес. Ќе ја следам стек-трасата и ќе донесам богатство: зелени тестови.',
          'Кажи ми каде Икс го означува местото. Читам, уредувам и комитувам со дисциплината на вистинска екипа, аррр.',
          'Фрли ми бубачка, патека до репо или дива идеја. Ќе ги пребарам документите и ќе се вратам со код што работи.'
        ]
      },
      shakespeare: {
        headlines: [
          'Кажи, каква задача ми носиш?',
          'Слушни! OpenAmer е готов',
          'Какви вести од твоето репо?',
          'Сцената е поставена, курсорот трепка',
          'Кажи, и јас ќе дејствувам'
        ],
        bodies: [
          'Кажи ја бубачката, датотеката, уморниот тест, и ќе го поправам со учена рака и чесен диф.',
          'Именувај го кодот што те мачи. Ќе прочитам, ќе доработам и ќе дадам чиста и чесна закрпа.',
          'Покажи ја стек-трагата или сонот. Ќе ги поминам датотеките, ќе пуштам тестови и ќе известам со наједноставен стих.',
          'Опиши ја целта, драг господине или госпоѓо. Гранките ќе се скратат, бубачките ќе бидат исфрлени од царството.',
          'Една линија на намера е доволна. Читам, уредувам, комитирам - и ја оставам твојата историја неизвалкана.'
        ]
      },
      surfer: {
        headlines: [
          'Еј другар, која е задачата?',
          'Брановите се чисти, спремни за код',
          'Фатив бран кај промптот',
          'Со мерак помагам, брат',
          'Плимата дојде, курсорот трепка'
        ],
        bodies: [
          'Фрли датотека, бубачка, сурова стек-траса — ќе го надминам. Чисти дифови, зелени тестови, без падови.',
          'Залепи ја патеката до репото или грешката што те мачи. Ќе весламе внатре, ќе поправиме, ќе весламе надвор. Лесно.',
          'Кажи ми што треба: функција, рефакторирање, итен фикс. Ќе пуштам тестови, ќе ја доставам закрпата и ќе останам смирен, брат.',
          'Голема грешка? Мала печатна грешка? Целосно препишување? Само посочи. Јас се справувам со кодот; ти уживај во супер комитите.',
          'Кажи ја задачата и почнуваме. Читам, уредувам, тестирам и оставам комит помазен од утринска патрола.'
        ]
      },
      teacher: {
        headlines: [
          'Часот започнува',
          'Што ќе учиме денес?',
          'Спремен да те водам низ тоа',
          'Донеси ми прашање',
          'Да почнеме со основите'
        ],
        bodies: [
          'Прашај за која било датотека, концепт или грешка. Ќе го објаснам зошто, не само решението, и ќе покажам разработен пример.',
          'Вметни код за преглед, грешка за отстранување или концепт за разјаснување. Ќе те водам чекор по чекор.',
          'Сподели го проблемот. Ќе го поделам на делови, ќе го објаснам секој и ќе те оставам способен сам да го решиш следниот.',
          'Заедно ќе го читаме кодот, ќе го најдеме коренот на проблемот и ќе изградиме мисловен модел што ќе можеш да го користиш повторно следниот пат.',
          'Именувај ја темата или вметни го исечокот. Очекувај објаснувања, дијаграми во проза и задачи за вежбање.'
        ]
      },
      technical: {
        headlines: [
          'Шел прикачен. Се чека внес.',
          'Агентска јамка неактивна',
          'Подготвено за испраќање',
          'Стандарден влез отворен',
          'Алатките се иницијализирани'
        ],
        bodies: [
          'Обезбедете патека до репото, неуспешен тест или стек траси. Инструменти: fs, git, exec, search, patch, http.',
          'Испратете повик за активирање на позиви на алатки. Поддржува многу датотеки, извршување на тестови, git операции и веб барања.',
          'Внесете задача. Ја планирам, повикувам алатки, проверувам излез. Логи се стримираат во линија; дифовите се враќаат пред применување.',
          'Прифаќа природен јазик или структурирани команди. Типичен проток: читај -> планирај -> поправи -> тестирај -> пријави.',
          'filesystem, terminal, git, browser, search. Описете промената; јас враќам дифови и излезот од тестовите.'
        ]
      },
      uwu: {
        headlines: [
          'uwu спремен за помош!',
          'openamer-san чека',
          '*малки тастатурни звуци*',
          'сега поправиме заедно!',
          'чакам вашата команда!'
        ],
        bodies: [
          'поставете бубачка датотека или goaw~ ќе ја прочитам, поправам и тестирам, со мали следи на дифовите owo',
          'кажи ми задачата, без разлика колку мала~ се обврзувам на чисти комити и пријатни рефактори, nyuu~',
          'Фрли ја пораката за грешка тука! Ќе го најдам виновникот, ќе го поправам и ќе оставам среќни тестови зад себе оуо',
          'Дај ми патека до репо или бубачка и ќе се погрижам уву. Грр на лошиот код, љубезен кон тебе~',
          'Можам да пуштам тестови, да уредувам датотеки и да отворам PR за преглед. Само кажи го зборот, пријателе уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Што менуваме денес?',
        'Што ти е на ум?',
        'Што треба да разгледа OpenAmer?',
        'Од каде да почнеме?',
        'Што бара внимание?'
      ],
      bodies: [
        'Испрати бубачка, гранка, план или груба идеја. Ќе го прегледам складиштето и ќе го претворам во следниот конкретен чекор.',
        'Донеси код, прашање или загладен дел. Ќе ја прочитам ситуацијата пред да менувам.',
        'Испрати задача, неуспешна патека или недовршен план. Ќе помогнам да го претвориме во акција.',
        'Донеси проблем, цел или датотека. Прво ќе прегледам, а следниот чекор ќе биде конкретен.',
        'Испрати го контекстот што го имаш. Ќе помогнам да го средиме во план или поправка.'
      ]
    },
    personaMode: {
      headlines: [
        'Режимот ${label} е вклучен. На што да работиме?',
        'Што треба да види ${label} OpenAmer?',
        'Режимот ${label} е подготвен.',
        'Со што треба да се зафати ${label} OpenAmer?',
        'Од каде да почнеме?'
      ],
      bodies: [
        'Испрати задача, датотека или груба идеја. Ќе го користам конфигурираниот глас и ќе ја задржам работата втемелена во ова репо.',
        'Донеси го контекстот или делот каде што заглави. Ќе се прилагодам на твојата конфигурирана личност.',
        'Испрати проблем, датотека или идеја. Ќе ја следам личноста што си ја конфигурирал.',
        'Остави ја задачата тука. Ќе ја задржам работата втемелена во репото.',
        'Дај ми го контекстот и ќе одговорам во ${label} режим.'
      ]
    }
  },
  menu: {
    file: 'Датотека',
    view: 'Приказ',
    agent: 'Агент',
    help: 'Помош',
    newSession: 'Нова сесија',
    settings: 'Поставки',
    sidebar: 'Странична лента',
    fileBrowser: 'Прелистувач на датотеки',
    layoutEditor: 'Уредувач на распоред',
    skills: 'Вештини',
    cron: 'Закажани задачи',
    profiles: 'Профили',
    agents: 'Агенти',
    artifacts: 'Артефакти',
    keybinds: 'Кратенки на тастатура',
    about: 'За OpenAmer',
    search: 'Пребарување',
    language: 'Јазик',
    theme: 'Тема',
    themeLight: 'Светла',
    themeDark: 'Темна',
    themeSystem: 'Систем'
  }
})
