import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ky — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ky = defineLocale({
  common: {
    apply: 'Колдонуу',
    back: 'Артка',
    save: 'Сактоо',
    saving: 'Сакталып жатат…',
    cancel: 'Жокко чыгаруу',
    change: 'Өзгөртүү',
    choose: 'Тандоо',
    clear: 'Тазалоо',
    close: 'Жабуу',
    collapse: 'Жыйноо',
    confirm: 'Ырастоо',
    connect: 'Туташуу',
    connecting: 'Туташып жатат',
    continue: 'Улантуу',
    copied: 'Көчүрүлдү',
    copy: 'Көчүрүү',
    copyFailed: 'Көчүрүү ишке ашкан жок',
    delete: 'Өчүрүү',
    docs: 'Документтер',
    done: 'Бүттү',
    error: 'Ката',
    expand: 'Кеңейтүү',
    failed: 'Ийгиликсиз',
    formatJson: 'JSON форматтоо',
    free: 'Акысыз',
    loading: 'Жүктөлүүдө…',
    notSet: 'Коюлган эмес',
    refresh: 'Жаңыртуу',
    remove: 'Алып салуу',
    replace: 'Алмаштыруу',
    retry: 'Кайталоо',
    run: 'Иштетүү',
    send: 'Жөнөтүү',
    set: 'Коюу',
    skip: 'Өткөрүп жиберүү',
    update: 'Жаңыртуу',
    on: 'Күйгүзүлгөн',
    off: 'Өчүрүлгөн',
    tryHint: term => `“${term}” деп байкап көрүңүз`
  },
  fileMenu: {
    revealFinder: "Finder'де көрсөтүү",
    revealExplorer: "File Explorer'де көрсөтүү",
    revealFileManager: 'Камтыган папканы ачуу',
    revealInSidebar: 'Файл дарагинде көрсөтүү',
    copyPath: 'Жолду көчүрүү',
    copyRelativePath: 'Салыштырмалуу жолду көчүрүү',
    rename: 'Атын өзгөртүү…',
    delete: 'Өчүрүү',
    renameTitle: 'Атын өзгөртүү',
    renameLabel: 'Жаңы ат',
    deleteBody: 'Ал Таштандыга жылдырылат — аны ошол жерден калыбына келтирүүгө болот.',
    pathCopied: 'Жол көчүрүлдү',
    deleteTitle: name => `${name} өчүрүлсүнбү?`
  },
  boot: {
    ready: 'OpenAmer Desktop даяр',
    steps: {
      connectingGateway: 'Жандуу иш такта шлюзине туташууда',
      loadingSettings: 'OpenAmer жөндөөлөрү жүктөлүүдө',
      loadingSessions: 'Акыркы сессиялар жүктөлүүдө',
      startingDesktopConnection: 'Иш такта байланышы башталууда',
      startingOpenAmerDesktop: 'OpenAmer Desktop башталууда…'
    },
    errors: {
      backgroundExited: 'OpenAmer фондук процесси токтоду.',
      backgroundExitedDuringStartup: 'OpenAmer фондук процесси баштоо учурунда токтоду.',
      backendStopped: 'Бэкенд токтоду',
      desktopBootFailed: 'Иш такта жүктөлбөдү',
      gatewayConnectionLost: 'Шлюзга байланыш үзүлдү',
      gatewaySignInRequired: 'Шлюзга кирүү талап кылынат',
      ipcBridgeUnavailable: 'Иштактадагы IPC көпүрөсү жеткиликсиз.'
    },
    failure: {
      title: 'OpenAmer баштала алган жок',
      description:
        'Фондук шлюз ишке кирген жок. Төмөнкү калыбына келтирүү кадамдарынын бирин сынап көрүңүз. Бул жерде эч нерсе чаттарыңызды же жөндөөлөрүңүздү жок кылбайт.',
      remoteTitle: 'Алыскы шлюзга кирүү талап кылынат',
      remoteDescription:
        'Алыскы шлюздагы сессияңыздын мөөнөтү бүттү. Кайра туташуу үчүн кайра кириңиз. Бул жерде эч нерсе чаттарыңызды же жөндөөлөрүңүздү жок кылбайт.',
      retry: 'Кайра аракет кылуу',
      repairInstall: 'Орнотууну оңдоо',
      useLocalGateway: 'Жергиликтүү шлюзду колдонуу',
      gatewaySettings: 'Шлюз жөндөөлөрү',
      back: 'Артка',
      openLogs: 'Журналдарды ачуу',
      repairHint: 'Оңдоо орнотуучуну кайра иштетет жана жаңы машинада бир нече мүнөткө созулушу мүмкүн.',
      signOutAndSignIn: 'Чыгуу & кирүү',
      remoteFailureHint: 'Шлюз жөндөөлөрүндө шлюз URL жана кирүүнү текшериңиз, же жергиликтүү шлюзга өтүңүз.',
      hideRecentLogs: 'Акыркы журналдарды жашыруу',
      showRecentLogs: 'Акыркы журналдарды көрсөтүү',
      signedInTitle: 'Кирдиңиз',
      signedInMessage: 'Алыскы шлюзга кайра туташууда…',
      signInIncompleteTitle: 'Кирүү толук эмес',
      signInIncompleteMessage: 'Аутентификация аяктаардан мурун кирүү терезеси жабылды.',
      signInFailed: 'Кирүү ишке ашкан жок',
      signInToRemoteGateway: 'Алыскы шлюзга кирүү',
      identityProvider: 'сиздин идентификация провайдериңиз',
      remoteSignInHint: signInLabel =>
        `Сакталган алыскы браузер сессиясынан чыгып, андан кийин ${signInLabel} ачылат. Пакеттелген бэкэндге өтүү үчүн жергиликтүү шлюзду колдонуңуз.`,
      signInWithProvider: provider => `${provider} менен кирүү`
    },
    desktopBootFailedWithMessage: message => `Рабочий столду жүктөө катасы: ${message}`
  },
  notifications: {
    region: 'Эскертүүлөр',
    hide: 'Жашыруу',
    show: 'Көрсөтүү',
    clearAll: 'Баарын тазалоо',
    dismiss: 'Эскертүүнү жабуу',
    details: 'Чоо-жайы',
    copyDetail: 'Чоо-жайды көчүрүү',
    copyDetailFailed: 'Эскертүүнүн чоо-жайын көчүрүү мүмкүн болбоду',
    backendOutOfDateTitle: 'Бэкенд эскирген',
    backendOutOfDateMessage:
      'Сиздин OpenAmer бэкендиңиз бул десктоп версиясынан эски жана туура иштебеши мүмкүн. Аларды шайкештештирүү үчүн жаңыртыңыз.',
    installMethodUnsupportedTitle: 'Колдоого алынбаган орнотуу ыкмасы',
    updateOpenAmer: 'OpenAmer жаңыртуу',
    updateReadyTitle: 'Жаңыртуу даяр',
    seeWhatsNew: 'Жаңылыктарды көрүү',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT үчүн ELEVENLABS_API_KEY керек.',
      elevenLabsRejectedKey: 'ElevenLabs API ачкычын четке какты (401).',
      gatewayAuthFailed: 'Шлюз аутентификациясы ишке ашкан жок — API_SERVER_KEY параметрин текшериңиз.',
      methodNotAllowed:
        'Десктоптук backend бул сурамды четке какты (405 Method Not Allowed). OpenAmer Desktop колдонмосун кайра иштетүүгө аракет кылыңыз.',
      microphonePermission: 'Микрофонго уруксат четке кагылды.',
      openaiRejectedApiKey: 'OpenAI API ачкычын четке какты.',
      openaiTtsNeedsKey: 'OpenAI TTS үчүн VOICE_TOOLS_OPENAI_KEY же OPENAI_API_KEY керек.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API ачкычын четке какты (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Үн режимин колдонуу үчүн сүйлөөнү текстке айландырууну жөндөңүз.',
      couldNotStartSession: 'Үн сессиясын баштоо мүмкүн болбоду.',
      microphoneAccessDenied: 'Микрофонго кирүү четке кагылды.',
      microphoneConstraintsUnsupported: 'Бул түзмөк микрофон чектөөлөрүн колдобойт.',
      microphoneFailed: 'Микрофон иштебей калды.',
      microphoneInUse: 'Микрофонду башка колдонмо колдонуп жатат.',
      microphonePermissionDenied: 'Микрофонго уруксат четке кагылды.',
      microphoneStartFailed: 'Микрофон жаздырууну баштоо мүмкүн болбоду.',
      microphoneUnsupported: 'Бул иштөө чөйрөсү микрофон жаздырууну колдобойт.',
      noMicrophone: 'Микрофон табылган жок.',
      noSpeechDetected: 'Сүйлөө аныкталган жок.',
      playbackFailed: 'Үн ойнотуу ишке ашкан жок.',
      recordingFailed: 'Үн жазуу ишке ашкан жок.',
      transcriptionFailed: 'Үндү транскрипциялоо ишке ашкан жок.',
      transcriptionUnavailable: 'Үн транскрипциясы азырынча жеткиликсиз.',
      tryRecordingAgain: 'Кайра жазып көрүңүз.',
      unavailable: 'Үн жеткиликсиз'
    },
    native: {
      approvalTitle: 'Уруксат керек',
      approveAction: 'Бекитүү',
      rejectAction: 'Баш тартуу',
      inputTitle: 'Киргизүү керек',
      inputBody: 'OpenAmer сиздин жообуңузду күтүп жатат.',
      turnDoneTitle: 'OpenAmer бүттү',
      turnDoneBody: 'Жооп даяр.',
      turnErrorTitle: 'Аракет ишке ашпады',
      backgroundDoneTitle: 'Фондук тапшырма бүттү',
      backgroundFailedTitle: 'Фондук тапшырма ишке ашпады',
      creditsTitle: 'Кредиттер'
    },
    more: count => `${count} дагы ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} жаңы өзгөртүү${count === 1 ? '' : 's'} жеткиликтүү.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer кредиттери бүттү',
    fallbackMessage: 'Аккаунтуңузда кредиттер бүттү. Улантуу үчүн кредит кошуңуз.',
    openBilling: 'Эсеп-кысапты ачуу',
    addCredits: 'Кредит кошуу',
    dismiss: 'Жабуу',
    titleProvider: provider => `Кредиттер түгөндү — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Каптал панелди жашыруу',
    showSidebar: 'Каптал панелди көрсөтүү',
    search: 'Издөө',
    searchTitle: 'Сессияларды, көрүнүштөрдү жана аракеттерди издөө',
    swapSidebarSides: 'Каптал панелдин жактарын алмаштыруу',
    swapSidebarSidesTitle: 'Сессиялар менен файл браузеринин тараптарын алмаштыруу',
    hideRightSidebar: 'Оң каптал панелди жашыруу',
    showRightSidebar: 'Оң каптал панелди көрсөтүү',
    muteHaptics: 'Гаптиканы өчүрүү',
    unmuteHaptics: 'Гаптиканы күйгүзүү',
    openSettings: 'Жөндөөлөрдү ачуу',
    openStarmap: 'Эс тутум графигин ачуу',
    openKeybinds: 'Пернетақта ыкчам ачкычтары',
    layoutEditor: 'Жайгаштыруу редактору',
    layoutEditorTitle: 'Жайгаштыруу редактору â€” âŒ˜ менен басуу жайгаштырууну баштапкы абалга келтирет',
    minimize: 'Кичирейтүү',
    maximize: 'Чоңойтуу',
    closeWindow: 'Жабуу'
  },
  keybinds: {
    title: 'Пернетақта ыкчам ачкычтары',
    search: 'Ыкчам ачкычтарды издөө…',
    rebind: 'Кайра дайындоо',
    reset: 'Демейкиге кайтаруу',
    resetAll: 'Баарын баштапкы абалга келтирүү',
    pressKey: 'Ачкычты басыңыз…',
    set: 'Орнотуу',
    categories: {
      composer: 'Жазуу талаасы',
      profiles: 'Профилдер',
      session: 'Сессия',
      navigation: 'Багыттоо',
      view: 'Көрүнүш'
    },
    actions: {
      'keybinds.openPanel': 'Клавиатура ыкчам ачкычтарын ачуу',
      'nav.commandPalette': 'Буйруктар палитрасын ачуу',
      'nav.commandCenter': 'Буйруктар борборун ачуу',
      'nav.settings': 'Жөндөөлөрдү ачуу',
      'nav.profiles': 'Профилдерди ачуу',
      'nav.skills': 'Көндүмдөрдү ачуу',
      'nav.messaging': 'Билдирүүлөрдү ачуу',
      'nav.artifacts': 'Артефактыларды ачуу',
      'nav.cron': 'Пландаштырылган иштерди ачуу',
      'nav.agents': 'Агенттерди ачуу',
      'session.new': 'Жаңы сессия',
      'session.newTab': 'Жаңы сессия өтмөгү',
      'session.newWindow': 'Жаңы терезе',
      'session.next': 'Кийинки сессия',
      'session.prev': 'Мурунку сессия',
      'session.slot.1': 'Акыркы 1-сессияга өтүү',
      'session.slot.2': 'Акыркы 2-сессияга өтүү',
      'session.slot.3': 'Акыркы 3-сессияга өтүү',
      'session.slot.4': 'Акыркы 4-сессияга өтүү',
      'session.slot.5': 'Акыркы 5-сессияга өтүү',
      'session.slot.6': 'Акыркы 6-сессияга өтүү',
      'session.slot.7': 'Акыркы 7-сессияга өтүү',
      'session.slot.8': 'Акыркы 8-сессияга өтүү',
      'session.slot.9': 'Акыркы 9-сессияга өтүү',
      'session.focusSearch': 'Сессияларды издөө',
      'session.togglePin': 'Учурдагы сессияны бекитүү / бекитүүнү алуу',
      'workspace.newWorktree': 'Жаңы иш дарагы',
      'composer.focus': 'Композерге фокус',
      'composer.modelPicker': 'Модель тандагычты ачуу',
      'composer.voice': 'Үн аркылуу сүйлөшүүнү баштоо / токтотуу',
      'view.toggleSidebar': 'Сессиялардын каптал панелин көрсөтүү/жашыруу',
      'view.toggleRightSidebar': 'Файл браузерин көрсөтүү/жашыруу',
      'view.toggleReview': 'Текшерүү панелин көрсөтүү/жашыруу',
      'view.showFiles': 'Файл браузерин көрсөтүү',
      'view.showTerminal': 'Терминалды көрсөтүү/жашыруу',
      'view.newTerminal': 'Жаңы терминал',
      'view.nextTerminal': 'Кийинки терминал',
      'view.prevTerminal': 'Мурунку терминал',
      'view.closeTerminal': 'Терминалды жабуу',
      'view.terminalSelection': 'Терминалдагы тандоону композерге жөнөтүү',
      'view.closeTab': 'Өтмөктү жабуу',
      'view.reopenTab': 'Жабылган өтмөктү кайра ачуу',
      'view.flipPanes': 'Каптал тилкесинин жактарын алмаштыруу',
      'appearance.toggleMode': 'Жарык / караңгы режимди алмаштыруу',
      'profile.default': 'Демейки профилге өтүү',
      'profile.switch.1': '1-профилге өтүү',
      'profile.switch.2': '2-профилге өтүү',
      'profile.switch.3': '3-профилге өтүү',
      'profile.switch.4': '4-профилге өтүү',
      'profile.switch.5': '5-профилге өтүү',
      'profile.switch.6': '6-профилге өтүү',
      'profile.switch.7': '7-профилге өтүү',
      'profile.switch.8': '8-профилге өтүү',
      'profile.switch.9': '9-профилге өтүү',
      'profile.switch.10': '10-профилге өтүү',
      'profile.switch.11': '11-профилге өтүү',
      'profile.switch.12': '12-профилге өтүү',
      'profile.switch.13': '13-профилге өтүү',
      'profile.switch.14': '14-профилге өтүү',
      'profile.switch.15': '15-профилге өтүү',
      'profile.switch.16': '16-профилге өтүү',
      'profile.switch.17': '17-профилге өтүү',
      'profile.switch.18': '18-профилге өтүү',
      'profile.next': 'Кийинки профиль',
      'profile.prev': 'Мурунку профиль',
      'profile.toggleAll': 'Бардык профилдердин көрүнүшүн алмаштыруу',
      'profile.create': 'Профиль түзүү',
      'composer.send': 'Билдирүү жөнөтүү',
      'composer.newline': 'Жаңы сап кошуу',
      'composer.steer': 'Иштеп жаткан айланууну багыттоо',
      'composer.queue': 'Билдирүүнү кезекке коюу',
      'composer.sendQueued': 'Кезектеги кийинки айланууну жөнөтүү',
      'composer.mention': 'Файл, папка, URL шилтемелери',
      'composer.slash': 'Кыйгач командалар палитрасы',
      'composer.help': 'Ыкчам жардам',
      'composer.history': 'Поповер / тарыхты айландыруу',
      'composer.cancel': 'Поповерди жабуу · аткарууну токтотуу'
    },
    subtitle: open => `Кайра байланыштыруу үчүн кыска жолду басыңыз · ${open} бул панельди кайра ачат.`,
    conflictWith: label => `Ошондой эле “${label}” менен байланышкан`
  },
  language: {
    label: 'Тил',
    description: 'Десктоп интерфейси үчүн тилди тандаңыз.',
    saving: 'Тил сакталууда…',
    saveError: 'Тилди жаңыртуу ишке ашкан жок',
    switchTo: 'Тилди алмаштыруу',
    searchPlaceholder: 'Тилдерди издөө…',
    noResults: 'Тилдер табылган жок'
  },
  settings: {
    closeSettings: 'Жөндөөлөрдү жабуу',
    exportConfig: 'Конфигурацияны экспорттоо',
    importConfig: 'Конфигурацияны импорттоо',
    resetToDefaults: 'Демейкилерге кайтаруу',
    resetConfirm: 'Бардык жөндөөлөрдү OpenAmer демейкилерине кайтарасызбы?',
    exportFailed: 'Экспорттоо ишке ашпады',
    resetFailed: 'Кайтаруу ишке ашпады',
    nav: {
      providers: 'Провайдерлер',
      providerAccounts: 'Аккаунттар',
      providerApiKeys: 'API ачкычтары',
      providerCustomEndpoints: 'Ыңгайлаштырылган туташуу чекиттери',
      gateway: 'Шлюз',
      apiKeys: 'Куралдар жана ачкычтар',
      keybinds: 'Ыкчам ачкычтар',
      keysTools: 'Куралдар',
      keysSettings: 'Жөндөөлөр',
      archivedChats: 'Архивделген чаттар',
      about: 'Жөнүндө',
      billing: 'Төлөмдөр',
      notifications: 'Эскертүүлөр',
      plugins: 'Плагиндер',
      mcp: 'MCP',
      groups: {
        chat: 'Чат жана жооптор',
        connect: 'Кирүү жана ачкычтар',
        behavior: 'Жүрүм-турум',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Көрсөтүү',
        language: 'Тил',
        pet: 'Коштокчу',
        theme: 'Тема'
      },
      modelViews: {
        main: 'Негизги модель',
        fallback: 'Резервдик моделдер',
        auxiliary: 'Кошумча моделдер',
        subagents: 'Суб агенттер',
        moa: 'Агенттердин аралашмасы'
      }
    },
    notifications: {
      kinds: {
        credits: {
          description: 'Кредитке жетүү токтотулду же калыбына келтирилди.',
          label: 'Кредит эскертүүлөрү'
        },
        approval: {
          label: 'Ырастоо керек',
          description: 'Буйрукту ырастооңузду же четке кагууңузду күтүп турат.'
        },
        input: {
          label: 'Киргизүү керек',
          description: 'OpenAmer суроо берди же сырсөз же купуя маалымат керек.'
        },
        turnDone: {
          label: 'Жооп даяр',
          description: 'OpenAmer фондо турганда кезек аяктады.'
        },
        turnError: {
          label: 'Кезек ишке ашпады',
          description: 'Кезек ката менен аяктады.'
        },
        backgroundDone: {
          label: 'Фондук тапшырма аяктады',
          description: 'Фонго өткөрүлгөн терминал буйругу аяктады.'
        }
      },
      test: 'Сыноо эскертүүсүн жөнөтүү',
      testTitle: 'OpenAmer',
      testBody: 'Эскертүүлөр иштеп жатат.',
      testSent:
        'Сыноо жөнөтүлдү. Эч нерсе көрүнбөсө, операциялык системанын эскертүү уруксаттарын жана Фокус/Тынчсыздандырбаңыз режимин текшериңиз.',
      testUnsupported: 'Бул система системалык эскертүүлөрдү колдобойт.',
      completionSoundTitle: 'Аяктоо үнү',
      completionSoundDesc: 'Агенттин кезеги бүткөндө ойнойт. Дайын параметрди тандап, бул жерде алдын ала угуңуз.',
      completionSoundPreview: 'Алдын ала көрүү',
      title: 'Эскертүүлөр',
      intro:
        'Жергиликтүү десктоп эскертүүлөрү, колдонмодогу тосттордон өзүнчө. Алар түзмөктө жергиликтүү — ар бир компьютер өз жөндөөлөрүн сактайт.',
      enableAll: 'Эскертүүлөрдү күйгүзүү',
      enableAllDesc: 'Башкы которгуч. Төмөнкү бардык эскертүүлөрдү өчүрүү үчүн муну өчүрүңүз.',
      focusedHint: 'Аяктоо эскертүүлөрү OpenAmer фондо иштегенде гана иштейт.'
    },
    sections: {
      model: 'Модель',
      chat: 'Чат',
      appearance: 'Көрүнүш',
      workspace: 'Иш мейкиндиги',
      safety: 'Коопсуздук',
      memory: 'Эс жана контекст',
      voice: 'Үн',
      advanced: 'Кеңири'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop тууралуу',
      config: 'Жөндөөлөрдү издөө...',
      gateway: 'Шлюзга туташуу...',
      keys: 'API ачкычтарын издөө...',
      mcp: 'MCP серверлерин издөө...',
      sessions: 'Архивделген сессияларды издөө...'
    },
    modeOptions: {
      light: {
        label: 'Жарык',
        description: 'Жарык жумуш үстөлүнүн беттери'
      },
      dark: {
        label: 'Караңгы',
        description: 'Жаркырашы аз иш аянты'
      },
      system: {
        label: 'Система',
        description: 'ОС көрүнүшүнө ээрчүү'
      }
    },
    appearance: {
      title: 'Көрүнүш',
      intro:
        'Булар жумуш үстөлүнө гана тиешелүү көрсөтүү жөндөөлөрү. Режим жарыктыкты башкарат; тема акцент палитрасын жана чат бетинин стилин көзөмөлдөйт.',
      colorMode: 'Түс режими',
      colorModeDesc: 'Туруктуу режимди тандаңыз же OpenAmer системаңыздын жөндөөсүнө ээрчисин.',
      toolViewTitle: 'Курал чакыруусун көрсөтүү',
      toolViewDesc: 'Өнүм чийки курал дайындарын жашырат; Техникалык толук киргизүү/чыгарууну көрсөтөт.',
      uiScaleTitle: 'Интерфейс масштабы',
      translucencyTitle: 'Терезенин жарым тунуктугу',
      translucencyDesc: 'Бүт терезе аркылуу жумуш үстөлүңүздү көрүңүз. macOS жана Windows үчүн гана.',
      backdropTitle: 'Чаттын арткы фоны',
      backdropDesc: 'Сүйлөшүүнүн артындагы бүдөмүк статуя сүрөтү.',
      pet: {
        intro:
          'Колдонмонун үстүндө калкыган жана OpenAmer эмне кылып жатканына жооп берген анимацияланган petdex маскотун кабыл алыңыз — куралдар аткарылып жатканда чуркайт, ийгиликте майрамдайт, каталарда көңүлү чөгөт.',
        restartHint:
          'Жаныбарларга тез кайра баштоо керек — иштеп жаткан колдонмо бул функция кошулганга чейин башталган. OpenAmerден чыгып, кайра ачыңыз, анан бул жерге кайтыңыз.',
        on: 'Күйүк',
        off: 'Өчүк',
        scaleTitle: 'Өлчөм',
        scaleDesc: 'Калкыма маскоттун өлчөмүн өзгөртүңүз. Бардык жерде дароо колдонулат.',
        roamTitle: 'Кыдыруу',
        roamDesc: 'Жаныбар бош турганда терезенин ичинде өз алдынча кыдырсын.',
        chooseTitle: 'Жаныбарды тандаңыз',
        chooseDesc: 'Бирөөнү тандасаңыз, ал (эгер керек болсо) орнотулуп, активдүү болот.',
        searchPlaceholder: 'Жаныбарларды издөө…',
        unreachable: 'petdex галереясына жетүү мүмкүн болбоду. Байланышыңызды текшерип, бул баракты кайра ачыңыз.',
        installedTag: 'орнотулган',
        generatedTag: 'Жасалган',
        deleteBody: 'Бул жаныбарды биротоло жок кылат — аны кайра орнотуу мүмкүн эмес.',
        deleteConfirm: 'Өчүрүү',
        renameTitle: 'Жаныбардын атын өзгөртүү',
        renamePlaceholder: 'Жаныбарыңызга ат бериңиз',
        renameSave: 'Сактоо',
        noneAvailable: 'Азыр күйгүзүү үчүн жаныбар жок.',
        turnOnFailed: 'Питомецти күйгүзүү мүмкүн болбоду.',
        turnOffFailed: 'Питомецти өчүрүү мүмкүн болбоду.',
        title: 'Үй жаныбары',
        noMatch: query => `"${query}" боюнча үй жаныбарлары табылган жок.`,
        countCapped: (cap, total) => `Көрсөтүү ${cap} ${total} дан — тартуу үчүн жазыңыз.`,
        count: n => `${n} жаныбар${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} орнотууну алып салуу`,
        delete: name => `${name} өчүрүү`,
        deleteTitle: name => `${name} өчүрүлсүнбү?`,
        rename: name => `${name} кайра аттоо`,
        exportPet: name => `${name} экспорттоо`,
        adoptFailed: slug => `${slug} кабыл алуу мүмкүн болгон жок`,
        uninstallFailed: slug => `${slug} орнотууну алып салуу мүмкүн болгон жок`,
        renameFailed: slug => `${slug} кайра атоо мүмкүн болгон жок`,
        exportFailed: slug => `${slug} экспорттоо мүмкүн болгон жок`
      },
      embedsTitle: 'Инлайн кыстырмалар',
      embedsDesc:
        'Бай алдын ала көрүүлөр үчүнчү тараптын сайттарынан жүктөлөт (YouTube, X, …). «Сура» ар бирине уруксат бергенче орун толтургучту көрсөтөт; «Дайыма» аларды автоматтык жүктөйт; «Өчүк» жөнөкөй шилтемелерди калтырат.',
      embedsAsk: 'Сура',
      embedsAlways: 'Дайыма',
      embedsOff: 'Өчүк',
      product: 'Өнүм',
      productDesc: 'Кыскача корутундулар менен адамга ыңгайлуу курал аракеттери.',
      technical: 'Техникалык',
      technicalDesc: 'Куралдын чийки аргументтерин/жыйынтыктарын жана төмөнкү деңгээлдеги деталдарды кошуңуз.',
      themeTitle: 'Тема',
      themeDesc: 'Жумуш үстөлүнүн палитралары гана. Тандалган режим үстүнөн колдонулат.',
      installTitle: "VS Code'дон орнотуу",
      installDesc:
        "Marketplace кеңейтүүсүнүн ID'син (мис. dracula-theme.theme-dracula) чаптап, анын түс темасын жумуш үстөлүнүн палитрасына айландырыңыз.",
      installButton: 'Орнотуу',
      installing: 'Орнотулуп жатат…',
      installError: 'Ал теманы орнотуу мүмкүн болбоду.',
      removeTheme: 'Теманы алып салуу',
      importedBadge: 'Импорттолду',
      installPlaceholder: 'жарыялоочу.кеңейтүү',
      uiScaleDesc: (percent: number) =>
        `Текстти жана башкаруу элементтерин бүткүл колдонмо боюнча масштабтайт. Cmd/Ctrl менен +, - жана 0 да иштейт. Учурдагы: ${percent}%.`,
      embedsReset: (count: number) => `Каяра ${count} рұқсат ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} профили үчүн сакталды — ар бир профиль өзүнүн темасын сактайт.`,
      installed: name => `“${name}” орнотулду.`,
      themeDescriptions: {
        cyberpunk: 'Кара үстүндө неон жашыл — матрицалык терминал',
        ember: 'Жылуу коюу кызыл жана коло — устакана атмосферасы',
        midnight: 'Коюу көк-кызгылт көк, салкын акценттер менен',
        mono: 'Таза боз түстөр — минималдуу жана көңүл топтоочу',
        openamer: 'Айнек сымал нейтралдар, OpenAmer көк акценттери менен',
        'openamer-2026': 'Бейтүш түстөр, кара жакындагы аракеттер, таблеткалуу композитор — 2026 стандарты',
        slate: 'Салкын көк-сүр — ишчиге багытталган тема',
        'openamer-2027': 'Катмарлуу кагаз кенеп, обсидиан караңгы, бир көк сигнал — 2027 стандарты'
      },
      themeSearchPlaceholder: "Темаларыңызды же VS Code Marketplace'те издөө…",
      themeMarketplaceTag: "VS Code Marketplace'тен"
    },
    about: {
      heading: 'OpenAmer иш тактасы',
      versionUnavailable: 'Нуска жеткиликсиз',
      updates: 'Жаңыртуулар',
      checkNow: 'Азыр текшер',
      checking: 'Текшерилүүдө…',
      seeWhatsNew: 'Жаңылыктарды көрүңүз',
      updateNow: 'Азыр жаңырт',
      releaseNotes: 'Чыгарылыш эскертүүлөрү',
      onLatest: 'Сиз эң акыркы нускадасыз.',
      installing: 'Азыр жаңыртуу орнотулууда.',
      cantUpdate: 'Бул курулма колдонмонун ичинен өзүн жаңырта албайт.',
      cantReach: 'Жаңыртуу серверине жете албадык.',
      tapCheck: 'Жаңыртууларды издөө үчүн «Азыр текшер» баскычын басыңыз.',
      justNowSuffix: '· азыр эле',
      automaticUpdates: 'Автоматтык жаңыртуулар',
      automaticUpdatesDesc:
        'OpenAmer жаңыртууларды фондо автоматтык түрдө текшерип, жаңыртуу даяр болгондо сизге билдирет.',
      never: 'эч качан',
      justNow: 'азыр эле',
      version: value => `Версия ${value}`,
      updateReady: count => `Жаңы жаңыртуу даяр (${count} өзгөртүү${count === 1 ? '' : 's'} киргизилген).`,
      lastChecked: age => `Акыркы жолу текшерилген ${age}`,
      branchCommit: (branch, commit) => `Бранч ${branch} · Коммит ${commit}`,
      minAgo: count => `${count} мүнөт мурун`,
      hoursAgo: count => `${count} саат мурун`,
      daysAgo: count => `${count} күн мурун`
    },
    config: {
      none: 'Жок',
      noneParen: '(жок)',
      builtinOnly: 'Курулган гана',
      notSet: 'Белгиленбеген',
      commaSeparated: 'үтүр менен бөлүнгөн маанилер',
      loading: 'OpenAmer конфигурациясы жүктөлүүдө...',
      emptyTitle: 'Жөндөө үчүн эч нерсе жок',
      emptyDesc: 'Бул бөлүмдө жөндөлүүчү орнотуулар жок.',
      failedLoad: 'Жөндөөлөр жүктөлбөдү',
      autosaveFailed: 'Автосактоо ишке ашпады',
      imported: 'Конфигурация импорттолду',
      invalidJson: 'Жараксыз конфиг JSON',
      keepAwakeTitle: 'Компьютерди ойготуп кармоо',
      keepAwakeDesc: 'Бул машина уктабасын, узак же түн бою иштөө улансын. Дисплей караңгыланышы мүмкүн.'
    },
    credentials: {
      pasteKey: 'Ачкычты чаптоо',
      optional: 'Милдеттүү эмес',
      enterValueFirst: 'Алгач маани киргизиңиз.',
      couldNotSave: 'Креденциалды сактоо мүмкүн болбоду.',
      remove: 'Өчүрүү',
      getKey: 'Ачкыч алуу',
      saving: 'Сакталууда',
      pasteLabelKey: label => `${label} ачкычын чаптаңыз`
    },
    envActions: {
      credentialActions: 'Креденциалдык аракеттер',
      manageInKeys: 'API ачкычтарында башкаруу',
      docs: 'Документация',
      hideValue: 'Маанисин жашыруу',
      revealValue: 'Маанисин көрсөтүү',
      replace: 'Алмаштыруу',
      set: 'Орнотуу',
      clear: 'Тазалоо',
      actionsFor: label => `${label} үчүн аракеттер`
    },
    gateway: {
      loading: 'Шлюз жөндөөлөрү жүктөлүүдө...',
      unavailableTitle: 'Шлюз жөндөөлөрү жеткиликсиз',
      unavailableDesc: 'Десктоптук IPC көпүрөсү шлюз жөндөөлөрүн көрсөтпөйт.',
      title: 'Шлюзга туташуу',
      envOverride: 'env алмаштыруусу',
      intro:
        'OpenAmer Desktop демейде өзүнүн жергиликтүү шлюзун иштетет. Бул колдонмо башка машинадагы же ишенимдүү проксинин артындагы иштеп жаткан OpenAmer backendди башкаруусун кааласаңыз, алыскы шлюзду колдонуңуз. Ага өзүнүн алыскы хосту болушу үчүн төмөнкү профилди тандаңыз.',
      appliesTo: 'Колдонулат',
      allProfiles: 'Бардык профилдер',
      defaultConnection: 'Өзүнүн алмаштыруусу жок ар бир профиль үчүн демейки туташуу.',
      envOverrideTitle: 'Бул десктоп сессиясын айлана-чөйрө өзгөрмөлөрү башкарып жатат.',
      envOverrideDesc:
        'Төмөнкү сакталган жөндөөнү колдонуу үчүн OPENAMER_DESKTOP_REMOTE_URL жана OPENAMER_DESKTOP_REMOTE_TOKEN өзгөрмөлөрүн өчүрүңүз.',
      cloudNoAgents: {
        before: 'Бул аккаунтта агент табылган жок. Түзүү үчүн',
        linkText: 'OpenAmer порталы',
        after: ', анан жаңыртыңыз.'
      },
      cloudRefresh: 'Жаңыртуу',
      cloudConnect: 'Туташтыруу',
      cloudConnecting: 'Туташтырылып жатат…',
      cloudDiscoverFailed: 'OpenAmer Cloud агенттериңизди жүктөө мүмкүн болбоду',
      cloudConnectFailed: 'Ал агентке туташтыруу мүмкүн болбоду',
      cloudSignInFailed: "OpenAmer Cloud'го кирүү ишке ашкан жок",
      cloudSignedOutTitle: "OpenAmer Cloud'дон чыктыңыз",
      cloudSignedOutMessage: 'OpenAmer Cloud сессиясы тазаланды.',
      cloudConnectedTitle: 'Туташты',
      cloudConnectedPill: 'Туташты',
      cloudAgentProvisioning: 'Дайындалып жатат…',
      remoteUrlTitle: 'Алыскы URL',
      remoteUrlDesc:
        'Алыскы башкаруу панелинин backend бөлүгү үчүн негизги URL. Жол префикстери колдоого алынат, мисалы /openamer.',
      probing: 'Бул шлюз кантип аутентификация кыларын текшерүүдө…',
      probeError:
        'Бул шлюзга азырынча жетүү мүмкүн болбоду. URLди текшериңиз — ал жооп бергенде аутентификация ыкмасы көрүнөт.',
      signedIn: 'Кирдиңиз',
      signIn: 'Кирүү',
      signOut: 'Чыгуу',
      authTitle: 'Аутентификация',
      authSignedInPassword:
        'Бул шлюз колдонуучу аты жана сырсөздү колдонот. Сиз киргенсиз; сессия автоматтык түрдө жаңыртылат.',
      authSignedInOauth: 'Бул шлюз OAuth колдонот. Сиз киргенсиз; сессия автоматтык түрдө жаңыртылат.',
      authNeedsPassword:
        'Бул шлюз колдонуучу аты жана сырсөздү колдонот. Бул десктоп колдонмосуна уруксат берүү үчүн кириңиз.',
      tokenTitle: 'Сессиялык токен',
      tokenDesc:
        'REST жана WebSocket аркылуу кирүү үчүн колдонулган панелдин сессиялык токени. Сакталган токенди сактоо үчүн бош калтырыңыз.',
      savedToken: 'сакталды',
      pasteSessionToken: 'Сессиялык токенди чаптаңыз',
      testRemote: 'Алыскы шлюзду текшерүү',
      saveForRestart: 'Кийинки кайра иштетүү үчүн сактоо',
      saveAndReconnect: 'Сактап, кайра туташтыруу',
      diagnostics: 'Диагностика',
      diagnosticsDesc: 'Файл менеджериңизде desktop.log файлын көрсөтүңүз — шлюз иштеп баштай албаганда пайдалуу.',
      openLogs: 'Логдорду ачуу',
      incompleteTitle: 'Алыскы шлюз толук эмес',
      incompleteSignIn: 'Алыскы шлюзга өтүүнүн алдында алыскы URL киргизип, кириңиз.',
      incompleteToken: 'Алыскы шлюзга өтүүнүн алдында алыскы URL жана сессиялык токенди киргизиңиз.',
      incompleteSignInTest: 'Текшерүүнүн алдында алыскы URL киргизип, кириңиз.',
      incompleteTokenTest: 'Текшерүүнүн алдында алыскы URL жана сессиялык токенди киргизиңиз.',
      enterUrlFirst: 'Алгач алыскы URL киргизиңиз.',
      restartingTitle: 'Шлюз байланышы кайра башталууда',
      savedTitle: 'Шлюз жөндөөлөрү сакталды',
      restartingMessage: 'OpenAmer Desktop сакталган жөндөөлөр менен кайра туташат — терминал ачык бойдон калат.',
      savedMessage: 'Кийинки кайра баштоо үчүн сакталды.',
      reachableTitle: 'Алыскы шлюз жеткиликтүү',
      signedOutTitle: 'Чыктыңыз',
      signedOutMessage: 'Алыскы шлюз сессиясы тазаланды.',
      failedLoad: 'Шлюз жөндөөлөрү жүктөлбөдү',
      signInFailed: 'Кирүү ишке ашпады',
      signOutFailed: 'Чыгуу ишке ашпады',
      testFailed: 'Алыскы шлюзду текшерүү ишке ашпады',
      applyFailed: 'Шлюз жөндөөлөрүн колдонуу мүмкүн болбоду',
      saveFailed: 'Шлюз жөндөөлөрүн сактоо мүмкүн болбоду',
      sshTitle: 'SSH аркылуу туташуу',
      sshDesc:
        'OpenAmer алыскы хостдо SSH аркылуу ишке киргизилип, бул колдонмого туннелденет — өзүңүз эч нерсе баштабайсыз же ачыкка чыгарбайсыз. Хостко иштеген ачкыч негизиндеги SSH кирүү талап кылынат.',
      sshTrustHint:
        'Биринчи көрсөтүлгөн хост ачкычы ишенилет жана бекитилет; кийинки өзгөрүүлөрдө байланыш токтотулат.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host же ~/.ssh/config файлындагы Host алиасы.',
      sshHostPick: 'Хост тандаңыз…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config ичиндеги Host алиасы же кол менен киргизүү үчүн «Ыңгайлаштырылган».',
      sshHostCustom: 'Ыңгайлаштырылган (кол менен киргизүү)…',
      sshUserTitle: 'Колдонуучу',
      sshUserDesc: 'Бош = ~/.ssh/config же учурдагы колдонуучуңуз.',
      sshUserPlaceholder: '~/.ssh/config ичинен',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Бош = 22 же ~/.ssh/config порту.',
      sshKeyTitle: 'Identity файлы',
      sshKeyDesc: 'Жеке ачкычтын жолу. Бош = ssh-agent же ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer жолу (милдеттүү эмес)',
      sshOpenAmerPathDesc: 'Алыскы openamer бинардыгынын толук жолу. Бош = автоаныктоо.',
      sshOpenAmerPathPlaceholder: 'автоаныктоо',
      sshTestConnection: 'SSHди текшерүү',
      sshConnect: 'Туташуу',
      sshButtonsHint: 'Сактоо кийинки ачылышта колдонулат. «Туташуу» азыр кайра туташат.',
      sshIncompleteHost: 'Туташуудан мурун SSH хостун киргизиңиз.',
      sshErrUnreachable: 'Ошол хостко SSH аркылуу жетүү мүмкүн эмес. Хостту, портту жана тармагыңызды текшериңиз.',
      sshErrAuth:
        'SSH аутентификациясы ишке ашкан жок. Ачкычыңызды ssh-agent ичине жүктөңүз (ssh-add) же ~/.ssh/config ичинде IdentityFile орнотуңуз — OpenAmer sshды интерактивдүү эмес иштетет.',
      sshErrHostKey:
        'Хосттун ачкычы акыркы туташуудан бери ӨЗГӨРГӨН. Бул күтүлгөндүгүн текшериңиз, анан ssh-keygen -R <host> буйругун иштетип, кайра туташыңыз.',
      sshErrNotInstalled:
        'OpenAmer алыскы хостто орнотулган эмес. Аны ошол жерге орнотуңуз (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) же OpenAmer жолун коюңуз.',
      sshErrPlatform:
        'Колдоого алынбаган алыскы платформа. OpenAmer Desktop SSH режими Linux, macOS жана Windows алыскы хостторун колдойт.',
      sshErrTimeout: 'SSH туташуу убактысы бүттү. Хост жеткиликсиз же уктап жаткан болушу мүмкүн.',
      sshErrUpdateRequired: 'Desktop SSH менен туташуудан мурун алыскы хосттогу OpenAmer программасын жаңыртыңыз.',
      sshErrUnknown: 'SSH туташуусу ишке ашкан жок.',
      modeTitle: 'Туташуу режими',
      localTitle: 'Жергиликтүү шлюз',
      localDesc: "localhost'то жеке OpenAmer бэкендин иштетүү. Бул демейки жана оффлайн иштейт.",
      inheritTitle: 'Демейки шлюзду колдонуу',
      inheritDesc: 'Бул профилдин өзгөртүүсүн алып салып, демейки туташууну колдонуңуз.',
      remoteTitle: 'Алыскы шлюз',
      remoteDesc: 'Бул десктоп кабыгын алыскы OpenAmer бэкендине туташтыруу.',
      remoteAuthHint:
        'Хостингдеги шлюздар OAuth же колдонуучу аты менен сырсөздү колдонот; өз алдынча хостингдегилер сессия токенин колдонушу мүмкүн.',
      cloudDesc:
        "OpenAmer Cloud'га бир жолу кирип, аккаунтуңуздагы агенттерден тандаңыз — URL жабыштыруунун кереги жок.",
      cloudSignIn: "OpenAmer Cloud'га кирүү",
      cloudSignedIn: "OpenAmer Cloud'га киргенсиз",
      cloudNeedsSignIn: "Аккаунтуңуздагы агенттерди көрүү үчүн OpenAmer Cloud'га кириңиз.",
      cloudSignedInDesc: 'Сиз киргенсиз. Төмөнкү агентти тандаңыз; сессия автоматтык түрдө жаңыланат.',
      cloudAgentsTitle: 'Агенттериңиз',
      cloudOrgPickerTitle: 'Уюмду тандаңыз',
      cloudOrgSelect: 'Тандоо',
      cloudOrgChange: 'Уюмду өзгөртүү',
      cloudLoadingAgents: 'Агенттериңиз жүктөлүүдө…',
      cloudTitle: 'OpenAmer булуту',
      cloudSignInTitle: 'OpenAmer булуту',
      profileConnection: profile =>
        `Бул байланыш “${profile}” активдүү профиль болгондо гана колдонулат. Аны алып салуу үчүн 'Default шлюзду колдонуу'ну тандаңыз.`,
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `${name} менен байланышты`,
      cloudStatusLabel: status => `Статус: ${status}`,
      signInWith: provider => `${provider} менен кирүү`,
      authNeedsOauth: provider =>
        `Бул шлюз OAuth колдонот. Бул стол колдонмосуна уруксат берүү үчүн ${provider} менен кириңиз.`,
      existingToken: value => `Учурдагы токен ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} менен байланышты${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Жеткиликтүү: ${host} (${platform}) — OpenAmer табылды`
    },
    keys: {
      loading: 'API ачкычтары жана ынандыруу маалыматтары жүктөлүүдө...',
      failedLoad: 'API ачкычтары жүктөлбөдү',
      empty: 'Бул категорияда азырынча эч нерсе жөндөлгөн эмес.'
    },
    mcp: {
      loading: 'MCP серверлери жүктөлүүдө...',
      failedLoad: 'MCP конфигурациясы жүктөлбөдү',
      nameRequiredTitle: 'Аталышы керек',
      nameRequiredMessage: 'Бул MCP серверине конфиг ачкычын бериңиз.',
      objectRequired: 'Сервердин конфигурациясы JSON объект болушу керек',
      invalidJson: 'MCP JSON жараксыз',
      saveFailed: 'Сактоо ишке ашкан жок',
      removeFailed: 'Өчүрүү ишке ашкан жок',
      gatewayUnavailableTitle: 'Шлюз жеткиликсиз',
      gatewayUnavailableMessage: 'MCP кайра жүктөөдөн мурун шлюзга кайра туташыңыз.',
      reloadedTitle: 'MCP куралдары кайра жүктөлдү',
      reloadedMessage: 'Жаңы курал схемалары жаңы кезектерге колдонулат.',
      reloadFailed: 'MCP кайра жүктөө ишке ашпады',
      savedTitle: 'MCP сервери сакталды',
      newServer: 'Жаңы сервер',
      reload: 'MCP кайра жүктөө',
      reloading: 'Кайра жүктөлүүдө...',
      emptyTitle: 'MCP серверлери жок',
      emptyDesc: 'MCP куралдарын ачуу үчүн stdio же HTTP серверин кошуңуз.',
      disabled: 'өчүк',
      editServer: 'Серверди түзөтүү',
      name: 'Аталышы',
      serverJson: 'Сервер JSON',
      remove: 'Өчүрүү',
      saveServer: 'Серверди сактоо',
      test: 'Байланышты текшерүү',
      testing: 'Текшерилүүдө...',
      testFailed: 'Байланыш ишке ашпады',
      tabServers: 'Серверлер',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогу жүктөлүүдө...',
      catalogLoadFailed: 'MCP каталогун жүктөө ишке ашпады',
      catalogEmpty: 'Каталогдо жазуулар жок.',
      catalogInstalled: 'Орнотулган',
      catalogEnabled: 'Күйгүзүлгөн',
      catalogNeedsInstall: 'Куруу керек',
      catalogInstall: 'Орнотуу',
      catalogInstalling: 'Орнотулууда...',
      catalogEnvRequired: 'Орнотуудан мурун талап кылынган маанилерди толтуруңуз.',
      statusConnecting: 'Туташууда…',
      statusNeedsAuth: 'Аутентификация керек',
      statusError: 'Ката',
      statusOff: 'Өчүк',
      allServers: 'Бардык серверлер',
      authenticatedTitle: 'Аутентификацияланган',
      waitingForBrowser: 'Браузерди күтүүдө…',
      authenticate: 'Аутентификациялоо',
      unsavedConnect: 'Сакталбады — туташуу үчүн mcp.json сактаңыз.',
      noOutput: 'Азырынча чыгыш жок.',
      savedMessage: name => `${name} MCP кайта жүктөөден кийин күчү бар.`,
      testOk: count => `Уланды — ${count} tool${count === 1 ? '' : 's'} жеткиликтүү`,
      enableServer: name => `${name} күйгүзүү`,
      disableServer: name => `${name} өчүрүү`,
      serverEnabled: name => `${name} ишке ашырылды — жаңы сессияларга ылайык келет.`,
      serverDisabled: name => `${name} өчүрүлдү — жаңы сессияларга ылайык келет.`,
      toggleFailed: name => `${name} которуу катасы`,
      catalogInstallStarted: name => `${name} орнотулууда... бүткөндөн кийин жаңы сессияларга колдонулат.`,
      catalogInstallFailed: name => `${name} орнотуу катасы`,
      catalogEnvPrompt: name => `${name}га аккредитив керек`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ишке ашырылды`,
      authenticatedMessage: (server, count) => `${server}: ${count} аспаптар`,
      enableTool: tool => `${tool} күйгүзүү`,
      disableTool: tool => `${tool} өчүрүү`
    },
    model: {
      loading: 'Модель конфигурациясы жүктөлүүдө...',
      appliesDesc:
        'Жаңы сессияларга колдонулат. Активдүү чатты ыкчам алмаштыруу үчүн жазуу аймагындагы модель тандагычты колдонуңуз.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Колдонулуп жатат...',
      defaultsLabel: 'Демейкилер',
      reasoning: 'Ой жүгүртүү',
      reasoningOff: 'Өчүк',
      defaultsFailed: 'Моделдин демейкилерин сактоо ишке ашкан жок',
      auxiliaryTitle: 'Көмөкчү моделдер',
      resetAllToMain: 'Баарын негизгиге кайтаруу',
      auxiliaryDesc:
        'Көмөкчү тапшырмалар демейки боюнча негизги моделде иштейт. Каалаган тапшырмага атайын модель дайындап, демейкини алмаштырыңыз.',
      setToMain: 'Негизгиге коюу',
      change: 'Өзгөртүү',
      autoUseMain: 'авто · негизги моделди колдонуу',
      providerDefault: '(провайдердин демейкиси)',
      fallbackAdd: 'Резерв кошуу',
      fallbackEmpty: 'Резервдик моделдер жок — демейки модель иштебей калмайынча колдонулат.',
      notInCatalog: 'бул провайдердин моделдер тизмесинде жок — чакыруулар резервге өтүшү мүмкүн.',
      tasks: {
        vision: {
          label: 'Көрүү',
          hint: 'Сүрөттү талдоо'
        },
        web_extract: {
          label: 'Вебден алуу',
          hint: 'Баракчаны кыскача жыйынтыктоо'
        },
        compression: {
          label: 'Кысуу',
          hint: 'Контекстти тыгыздоо'
        },
        skills_hub: {
          label: 'Көндүмдөр борбору',
          hint: 'Көндүм издөө'
        },
        approval: {
          label: 'Уруксат',
          hint: 'Акылдуу автоуруксат'
        },
        mcp: {
          hint: 'MCP куралдарын багыттоо',
          label: 'MCP'
        },
        title_generation: {
          label: 'Аталыш түзүү',
          hint: 'Сессия аталыштары'
        },
        curator: {
          label: 'Куратор',
          hint: 'Көндүм колдонулушун карап чыгуу'
        }
      },
      moaDesc:
        'Агенттер аралашмаасы провайдеринин астында моделдер катары пайда боло турган, аты бар пресеттерди жөнгө салыңыз. Агрегатор — иштеп жүргөн модел: ал курал циклин ар бир кадамын аткарат жана иштин көпчүлүк наркы анын провайдерине эсептелет.',
      staleAux: (count, names, provider) =>
        `${count} коюшчак тапшырмасы${count === 1 ? '' : 's'} (${names}) дагы ${provider} үстүндө иштейт, сиздин негизги моделиңизде эмес.`,
      otherProviders: 'башка провайдерлер',
      setDefault: 'Демейки кылуу',
      addPreset: 'Пресет кошуу',
      addReference: 'Аныктама модел кошуу',
      aggregator: 'Агрегатор'
    },
    providers: {
      disconnectInTerminal: 'Ажыратуу (терминалда өчүрүү командасын иштетет)',
      removedTitle: 'Аккаунт өчүрүлдү',
      noProviderKeys: 'Провайдерлердин API ачкычтары жок.',
      searchKeys: 'Провайдерлерди издөө…',
      noKeysMatch: 'Издөөңүзгө дал келген провайдерлер жок.',
      localEndpoint: {
        title: 'Жергиликтүү / ыңгайлаштырылган endpoint',
        description:
          'OpenAmer үчүн OpenAI менен шайкеш келген каалаган endpointти көрсөтүңүз (Zyphra, vLLM, llama.cpp, Ollama ж.б.).'
      },
      loading: 'Провайдерлер жүктөлүүдө...',
      connectAccount: 'Аккаунтту туташтыруу',
      haveApiKey: 'Ордуна API ачкычыңыз барбы?',
      intro:
        'Жазылуу менен кирүү — көчүрүү үчүн API ачкычы жок. OpenAmer браузердеги кирүүнү сиз үчүн ушул колдонмодо эле иштетет.',
      connected: 'Туташтырылды',
      collapse: 'Жыйноо',
      connectAnother: 'Башка провайдерди туташтыруу',
      otherProviders: 'Башка провайдерлер',
      disconnect: 'Ажыратуу',
      removeConfirm: provider => `${provider} алып салуу керекпи?`,
      removeExternalGeneric: provider => `${provider} өз CLI-сы менен башкарылат — аны тамда өчүрүңүз.`,
      removeKeyManaged: provider => `${provider} API кілтинен конфигурацияланган. Аны API кілтилерден өчүрүңүз.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} байланышын үзүү керекпи? Бул жерде идентификациялоо маалыматтарын тазалоо үчүн терминалда "${command}" иштетилет.`,
      removeTerminalRunning: provider => `Терминалда ${provider} байланышын үзүү иштеп жатат…`,
      removedMessage: provider => `${provider} өчүрүлдү.`,
      failedRemove: provider => `${provider} алып салуу мүмкүн болгон жок`
    },
    sessions: {
      loading: 'Архивделген сессиялар жүктөлүүдө…',
      archivedTitle: 'Архивделген сессиялар',
      emptyArchivedTitle: 'Эч нерсе архивделген жок',
      emptyArchivedDesc: 'Чатты бул жерде жашыруу үчүн архивдеңиз.',
      unarchive: 'Архивден чыгаруу',
      deletePermanently: 'Түбөлүк өчүрүү',
      restored: 'Кайтарылды',
      autoArchiveTitle: 'Эскирген чаттарды автоматтык архивдөө',
      autoArchiveDesc:
        'Бир аз убакыттан бери кол тийгизбеген чаттарды автоматтык түрдө архивдеңиз. Бекитилген чаттар эч качан архивделбейт, эч нерсе өчүрүлбөйт — архивделген чаттар ушул жерге жылдырылат.',
      autoArchiveDaysLabel: 'Архивдөө мөөнөтү',
      autoArchiveDaysUnit: 'кыймылсыздык күнү',
      autoArchiveFailed: 'Автоархивди жаңыртуу мүмкүн болбоду',
      defaultDirTitle: 'Демейки долбоор каталогу',
      defaultDirDesc:
        'Жаңы сессиялар башка папканы тандабасаңыз, ушул папкада башталат. Үй каталогуңузду колдонуу үчүн аны орнотулбаган калтырыңыз.',
      change: 'Өзгөртүү',
      choose: 'Тандоо',
      clear: 'Тазалоо',
      notSet: 'Орнотулган эмес',
      failedLoad: 'Архивделген сессияларды жүктөө мүмкүн болбоду',
      unarchiveFailed: 'Архивден чыгаруу ишке ашкан жок',
      deleteFailed: 'Жоюу ишке ашкан жок',
      updateDirFailed: 'Демейки каталогду жаңыртуу мүмкүн болбоду',
      clearDirFailed: 'Демейки каталогду тазалоо мүмкүн болбоду',
      archivedIntro:
        'Архивделген чаттар каптал тилкеден жашырылат, бирок бардык билдирүүлөрү сакталат. Архивдөө үчүн каптал тилкедеги чатты Ctrl/âŒ˜ менен басыңыз.',
      defaultDirUpdated: 'Демейки долбоор каталогу жаңыртылды â€” күчүнө кириши үчүн жаңы чат баштаңыз (Ctrl/âŒ˜+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" биротоло өчүрүлсүнбү? Бул аракетти кайтаруу мүмкүн эмес.`,
      defaultsTo: label => `Адатта ${label} болот.`
    },
    toolsets: {
      loadingConfig: 'Конфигурация жүктөлүүдө',
      savedTitle: 'Ырастоо маалыматы сакталды',
      removedTitle: 'Ырастоо маалыматы өчүрүлдү',
      set: 'Орнотулган',
      notSet: 'Орнотулган эмес',
      selectedTitle: 'Провайдер тандалды',
      failedLoad: 'Курал конфигурациясын жүктөө ишке ашкан жок',
      noProviderOptions:
        'Бул куралдар топтомунун провайдер параметрлери жок — күйгүзсөңүз, учурдагы жөндөөңүз менен иштейт.',
      noProviders: 'Азыр бул куралдар топтому үчүн провайдерлер жеткиликтүү эмес.',
      ready: 'Дайын',
      needsSignIn: 'Кирүү керек',
      needsSetup: 'Жөндөө керек',
      openamerIncluded: 'OpenAmer жазылуусу менен келет — активдештирүү үчүн OpenAmer Portalга кириңиз.',
      openamerAuthNeededTitle: 'OpenAmer Portalга кириңиз',
      openamerAuthSignIn: 'Кирүү',
      openamerAuthDoneTitle: 'OpenAmer Portal туташты',
      openamerAuthDoneMessage: 'Жазылууңуздун бэкенддери азыр активдүү.',
      openamerAuthFailed: 'OpenAmer Portalга кирүү аяктаган жок',
      noApiKeyRequired: 'API ачкычы талап кылынбайт.',
      postSetupInstalledHint: 'Орнотулду. Бир нерсе бузулса гана жөндөөнү кайра иштетиңиз.',
      postSetupRun: 'Жөндөөнү иштетүү',
      postSetupRerun: 'Жөндөөнү кайра иштетүү',
      postSetupInstalled: 'Орнотулду',
      postSetupRunning: 'Орнотулуп жатат…',
      postSetupStarting: 'Башталып жатат…',
      postSetupCompleteTitle: 'Жөндөө аяктады',
      postSetupErrorTitle: 'Жөндөө каталар менен аяктады',
      webCapabilityUnset: 'коюлган эмес',
      webUseForSearch: 'Издөө үчүн колдонуу',
      webUseForExtract: 'Алуу үчүн колдонуу',
      webUsedForSearch: 'Издөө бэкенди',
      webUsedForExtract: 'Алуу бэкенди',
      loadingModels: 'Моделдер каталогу жүктөлүүдө...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Колдонулууда',
      modelDefault: 'демейки',
      modelInactiveHint: 'Моделин өзгөртүү үчүн адегенде ушул бэкенди тандаңыз.',
      modelSelectedTitle: 'Модель тандалды',
      terminalBackend: {
        sectionTitle: 'Аткаруу бэкенди',
        loading: 'Аткаруу бэкенддери текшерилүүдө…',
        failedLoad: 'Терминал бэкенддерин жүктөө мүмкүн болбоду',
        ready: 'Даяр',
        needsSetup: 'Жөндөө талап кылынат',
        unavailable: 'Жеткиликсиз',
        inUse: 'Колдонулууда',
        selectedTitle: 'Бэкенд тандалды',
        needsSetupHint: 'Бул бэкенди азыр тандасаңыз болот — жөндөө аяктамайынча буйруктар иштебейт.',
        selectedMessage: backend => `Терминал буйруктары азыр ${backend} аркылуу иштейт. Жаңы сессияларга колдонулат.`,
        failedSelect: backend => `${backend} тандоо ийгиликсиз`
      },
      savedMessage: key => `${key} жаңартылды.`,
      removedMessage: key => `${key} өчүрүлдү.`,
      failedSave: key => `${key} сактоо катасы`,
      failedRemove: key => `${key} алып салуу катасы`,
      failedReveal: key => `${key} көрсөтүү катасы`,
      removeConfirm: key => `${key} .env файлынан алып салынышы керекпи?`,
      selectedMessage: provider => `${provider} азыр активдүү.`,
      failedSelect: provider => `${provider} тандоо катасы`,
      openamerAuthNeededMessage: provider =>
        `${provider} сакталды, бирок OpenAmer Portal-га киргенге чейин активдешпейт.`,
      postSetupHint: step =>
        `Бул бэкэнд бир жолу орнотууну талап кылат (${step}). Бул машинада иштейт — бир нече мүнөт убакытты алышы мүмкүн.`,
      postSetupCompleteMessage: step => `${step} орнатылды.`,
      postSetupErrorMessage: step => `${step} логун текшериңиз.`,
      postSetupFailed: step => `${step} орнотууну иштетүү катасы`,
      webSearchActive: backend => `Издөө: ${backend}`,
      webExtractActive: backend => `Экстракция: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} азыр веб ${capability} иштетп жатат.`,
      failedSelectCapability: provider => `${provider} орнотуу ийгиликсиз`,
      modelCount: count => `${count} модель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} жаңы сессияларга колдонулат.`,
      failedSelectModel: model => `${model} тандоо ийгиликсиз`
    },
    plugins: {
      title: 'Десктоп плагиндери',
      blurb:
        'Бул колдонмого жүктөлгөн UI кеңейтүүлөр — курама менен берилет же desktop-plugins папкасына салынат (OpenAmer жазгандарды кошкондо). Өчүргөндө плагин дароо жүктөн чыгат жана кайра иштетүүдөн кийин да сакталат.',
      openFolder: 'Плагиндер папкасын ачуу',
      rescan: 'Кайра сканерлөө',
      reveal: 'Файл менеджеринде көрсөтүү',
      enable: 'Иштетүү',
      disable: 'Өчүрүү',
      failed: 'ишке ашпады',
      empty: 'Десктоп плагиндери азырынча орнотулган эмес.',
      kinds: {
        bundled: 'топтомго киргизилген',
        disk: 'дискте',
        runtime: 'аткаруу убактысы'
      },
      count: n => `${n} орнатулду`,
      manage: 'Агент плагиндерин башкаруу'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Ыңгайлаштырылган эндпоинттер',
      delete: 'Эндпоинтти жок кылуу',
      emptyTitle: 'Ыңгайлаштырылган эндпоинттер жок',
      emptyDesc: 'Төмөндө OpenAI менен шайкеш эндпоинт кошуңуз.',
      providerId: 'Провайдер ID',
      endpointUrl: 'Эндпоинт URL',
      defaultModel: 'Демейки модель',
      apiKey: 'API ачкычы',
      useForNewChats: 'Жаңы чаттар үчүн колдонуу',
      discover: 'Моделдерди табуу',
      newEndpoint: 'Жаңы endpoint'
    },
    computerUse: {
      checking: 'Computer Use абалы текширилүүдө…',
      installHint: "Бул машинаны башкаруу үчүн төмөндөгү cua-driver backend'ин орнатыңыз.",
      screenRecording: 'Экранды жазуу',
      driverHealth: 'Драйвердин абалы',
      ready: 'Computer Use даяр. Агенттен колдонмону экранга таптап, чүйкөгүн сураңыз.'
    },
    uninstall: {
      dangerZone: 'Коркунучтуу аймак',
      confirm: 'Жоюшту ырастаңыз',
      action: "OpenAmer'ди жоюу",
      guiTitle: "Жалгыз Chat GUI'ни жоюу",
      guiDesc: 'Бул desktop колдонмону алып таштаңыз. OpenAmer агенти, конфигурацияңыз жана чаттарыңыз сакталат.',
      guiConsequence: 'desktop Chat GUI (бул колдонмо жана анын маалыматтары)',
      liteTitle: 'GUI + агентти жоюу, маалыматтарым сакталат',
      liteDesc:
        'Колдонмону жана OpenAmer агентти алып таштаңыз, бирок кайта орнотуу үчүн конфигурация, чаттар жана сыр ачкычтар сакталат.',
      liteConsequence: 'Chat GUI жана OpenAmer агент (конфигурация, чаттар жана сыр ачкычтар сакталат)',
      fullTitle: 'Баарын жоюу',
      fullDesc:
        'Колдонмону, агентти жана бардык колдонуучу маалыматтарды - конфигурация, чаттар, жөктелгөн тапшырмалар, сыр ачкычтар, логдор алып таштаңыз.',
      fullConsequence:
        'БААРЫ - Chat GUI, OpenAmer агент жана бардык конфигурацияңыз, чаттарыңыз, сыр ачкычтарыңыз жана логдоруңуз'
    },
    billingUi: {
      threshold: 'Чектелме',
      thresholdAria: 'Автоматкы толтуруу чектелмеси',
      reloadTo: 'Кайта толтуруу баялышы',
      reloadToAria: 'Автоматкы толтуруунун кайта толтуруу суммасы',
      turnOffQuestion: 'Автоматкы толтуруу өчүрүлсүнбү?',
      turnOff: 'Өчүрүү',
      disable: 'Өчүрүү',
      openVerification: 'Ырастоо барагын ачуу',
      dismiss: 'Жабуу',
      waiting: 'Ырастоо шилтемесин күтүүдө…',
      verifyToContinue: 'Улантуу үчүн ырастаңыз',
      openPortal: 'Порталды ачуу',
      currentPlan: 'Учурдагы план',
      scheduled: 'Пландалган',
      downgrade: 'Төмөндөтүү',
      backToBilling: 'Төлөмдөргө кайтуу',
      plans: 'Пландар',
      noPlans: 'Азыр алмаштыруу үчүн пландар жеткиликтүү эмес.',
      tryAgain: 'Кайра аракет кылуу'
    },
    memoryProvider: {
      loadFailed: error => `Эстутум провайдеринин жөндөөлөрү жүктөлө алган жок: ${error}`,
      retry: 'Кайра аракет кылуу',
      loading: 'Эстутум провайдеринин жөндөөлөрү жүктөлүүдө...',
      settingsTitle: label => `${label} жөндөөлөрү`,
      pillSet: label => `${label} орнотулган`,
      pillUnset: label => `${label} орнотулган эмес`,
      fullConfig: 'Толук конфигурация…'
    }
  },
  skills: {
    skillArchivedTitle: 'Көндүм архивделди',
    skillArchivedMessage: 'openamer curator restore аркылуу калыбына келтирүүгө болот.',
    hub: {
      searchPlaceholder: 'Көндүм хабынан издөө',
      search: 'Издөө',
      searching: 'Изделүүдө...',
      connectingHubs: 'Көндүм хабдарына туташууда...',
      connectedHubs: 'Туташкан хабдар:',
      featured: 'Сунушталган көндүмдөр',
      landingHint:
        'Расмий индекстен, GitHub жана коомчулук булактарынан орнотулуучу көндүмдөрдү көрүү үчүн хабдан издөө.',
      noResults: 'Хабдан дал келген көндүмдөр табылган жок.',
      installed: 'Орнотулган',
      install: 'Орнотуу',
      installing: 'Орнотулууда...',
      uninstall: 'Алып салуу',
      uninstalling: 'Алып салынууда...',
      updateAll: 'Орнотулгандарды жаңыртуу',
      updating: 'Жаңыртылууда...',
      preview: 'Алдын ала көрүү',
      scan: 'Скандоо',
      scanning: 'Скандалууда...',
      close: 'Жабуу',
      files: 'Файлдар',
      noReadme: 'Бул көндүмдүн SKILL.md алдын ала көрүнүшү жок.',
      trust: {
        builtin: 'курулган',
        trusted: 'ишенимдүү',
        community: 'коомчулук'
      },
      verdictSafe: 'Коопсуз',
      verdictCaution: 'Этияттык',
      verdictDangerous: 'Кооптуу',
      policyAllow: 'Орнотууга уруксат',
      policyAsk: 'Орнотуудан мурун карап чыгыңыз',
      policyBlock: 'Орнотуу саясат менен блоктолгон',
      noFindings: 'Коопсуздук маселелери табылган жок.',
      updateStarted: 'Орнотулган көндүмдөр жаңыртылууда...',
      actionFailed: 'Көндүм аракети ишке ашкан жок',
      actionLog: 'Аракеттер журналы',
      loadFailed: 'Көндүм борбору жүктөлбөдү',
      previewFailed: 'Көндүмдүн алдын ала көрүнүшү ишке ашкан жок',
      scanFailed: 'Коопсуздук текшерүүсү ишке ашкан жок',
      searchFailed: 'Борбордон издөө ишке ашкан жок',
      resultCount: (count, ms) => `${count} натыйжа${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Убакыт өткөн: ${sources}`,
      findings: count => `${count} издеп жатат${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} орнатылууда...`,
      uninstallStarted: name => `${name} өчүрүлүүдө...`
    },
    tabSkills: 'Көндүмдөр',
    tabToolsets: 'Куралдар',
    tabHub: "Hub'ды кароо",
    all: 'Баары',
    searchSkills: 'Көндүмдөрдү издөө...',
    searchToolsets: 'Куралдарды издөө...',
    refresh: 'Көндүмдөрдү жаңыртуу',
    refreshing: 'Көндүмдөр жаңыртылууда',
    loading: 'Мүмкүнчүлүктөр жүктөлүүдө...',
    noSkillsTitle: 'Көндүмдөр табылган жок',
    noSkillsDesc: 'Кененирээк издөөнү же башка категорияны колдонуп көрүңүз.',
    noToolsetsTitle: 'Куралдар топтомдору табылган жок',
    noToolsetsDesc: 'Кененирээк издөөнү колдонуп көрүңүз.',
    noDescription: 'Сүрөттөмө жок.',
    configured: 'Конфигурацияланган',
    needsKeys: 'Ачкычтар керек',
    visionModelHint:
      'Көрүү жардамчы модель конфигурацияңызды колдонот — сүрөткө жөндөмдүү модель ошол жерден тандалат, бул жерде провайдер боюнча эмес.',
    visionModelLink: 'Көрүү моделин Жөндөөлөр → Моделдерден тандаңыз',
    skillsLoadFailed: 'Көндүмдөр жүктөлбөй калды',
    toolsetsRefreshFailed: 'Курал топтомдору жаңыртылбады',
    skillEnabled: 'Көндүм күйгүзүлдү',
    skillDisabled: 'Көндүм өчүрүлдү',
    toolsetEnabled: 'Курал топтому күйгүзүлдү',
    toolsetDisabled: 'Курал топтому өчүрүлдү',
    sortMostUsed: 'Эң көп колдонулган',
    sortMostUsedDesc: '↓ Эң көп колдонулган',
    sortLeastUsedAsc: '↑ Эң аз колдонулган',
    enableAll: 'Баарын күйгүзүү',
    disableAll: 'Баарын өчүрүү',
    disableUnused: 'Колдонулбагандарды өчүрүү',
    bulkNoChange: 'Өзгөртүү жок.',
    provenance: {
      agent: 'Үйрөнүлгөн',
      bundled: 'Ички',
      hub: 'Борбор'
    },
    changesApplyNewSessions: 'Өзгөртүүлөр жаңы сессияларга колдонулат.',
    skillUpdated: 'Көндүм жаңыртылды',
    edit: 'Оңдоо',
    archive: 'Архивдөө',
    sortAlpha: 'А–Я',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} аспаптар кошулду`,
    configureToolset: label => `${label} настройдаш`,
    toggleToolset: label => `${label} аспаптарды алмаштыруу`,
    appliesToNewSessions: name => `${name} жаңы сессияларга колдонулат.`,
    failedToUpdate: name => `${name} жаңыртуу ийгиликсиз`,
    bulkUpdated: count => `Жаңы сессиялар үчүн ${count} ${count === 1 ? 'item' : 'items'} жаңыртылды.`,
    usageCount: count => `колдонулду ${count}×`,
    emptyNoneFound: noun => `${noun} табылган жок`,
    emptyNothingMatches: query => `“${query}” гана келишкен жок.`,
    emptyNoneAvailable: noun => `${noun} дагы жеткиликтүү эмес.`,
    tabPlugins: 'Плагиндер',
    searchPlugins: 'Плагиндерди издөө...',
    pluginsCount: n => `${n} плагин`,
    pluginsEmptyTitle: 'Плагиндер табылган жок',
    pluginsEmptyDesc:
      'Жогорудагы Git репозиторийинен бирөөнү орнотуңуз — агент плагиндери иштетилгенге чейин иштебейт.',
    pluginsNoMatch: 'Бул издөөгө эч бир плагин дал келбейт',
    pluginsLoadFailed: 'Плагиндер жүктөлбөдү',
    pluginsInstall: 'Орнотуу',
    pluginsInstallOk: name => `Плагин "${name}" орнотулду`,
    pluginsInstallFailed: 'Орнотуу ишке ашпады',
    pluginsInstallPlaceholder: 'owner/repo же https://github.com/owner/repo',
    pluginsRescan: 'Кайра текшерүү',
    pluginsRescanFailed: 'Кайра текшерүү ишке ашпады',
    pluginsStatusDisabled: 'өчүрүлгөн',
    pluginsStatusEnabled: 'күйгүзүлгөн',
    pluginsSearchFailed: 'GitHub издөө ишке ашпады',
    pluginsDiscoverAction: query => `GitHub'дан "${query}" издөө`,
    pluginsDiscoverResults: (n, query) => `${n} репозиторий "${query}" үчүн openamer-plugin теги менен белгиленген`,
    pluginsDiscoverEmpty: query =>
      `ГитХабтан "${query}" үчүн эч нерсе табылган жок — издөө openamer-plugin темасын алып жүргөн репозиторийлерди гана табат, ал эми аутентификацияланбаган ГитХаб издөөсү жыштык боюнча чектелген. Анын ордуна жогоруда так owner/repo'ну орнотуңуз.`,
    pluginsStatusInactive: 'активдүү эмес',
    pluginsToggleFailed: 'Плагиндин абалын өзгөртүү мүмкүн эмес'
  },
  starmap: {
    title: 'Эстутум графы',
    close: 'Эстутум графын жабуу',
    refresh: 'Жаңыртуу',
    memory: 'Эстутум',
    filterAll: 'Баары',
    filterUsed: 'Колдонулган',
    filterLearned: 'Үйрөнүлгөн',
    viewGraph: 'Граф',
    loadFailed: 'Эстутум графын жүктөө мүмкүн болбоду',
    loading: 'Жүктөлүүдө…',
    emptyTitle: 'Азырынча үйрөнүлгөн эч нерсе жок',
    emptyDesc: 'OpenAmer ишиңиз үчүн көндүмдөрдү жана эстутумдарды түзгөн сайын, алар бул жерде көрүнөт.',
    share: 'Картаны бөлүшүү',
    shareHint:
      'Бул картаны бөлүшүү үчүн кодду көчүрүңүз же жүктөө үчүн кодду чаптаңыз. Ал жайгашууну гана камтыйт, эстутумуңузду же көндүмүңүздүн текстін камтыбайт.',
    shareTitle: 'Картаны импорттоо / экспорттоо',
    sharePlaceholder: 'Карта кодун чаптаңыз…',
    copy: 'Карта кодун көчүрүү',
    copied: 'Көчүрүлдү!',
    importMap: 'Картаны импорттоо',
    importBtn: 'Жүктөө',
    importEmpty: 'Карта кодун кыстырып жүктөңүз.',
    importedBadge: 'Импорттолгон карта',
    resetToMine: 'Менин картамга кайтуу',
    subtitle: (nodes, clusters) => `${nodes} даярдыктар ${clusters} категориялар боюнча`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} менен карта жүктөлдү.`
  },
  agents: {
    close: 'Агенттерди жабуу',
    title: 'Дарак жаратуу',
    subtitle: 'Учурдагы кезек үчүн субагенттердин реалдуу убакыттагы аракети.',
    emptyTitle: 'Реалдуу убакыттагы субагенттер жок',
    emptyDesc: 'Кезек жумушту тапшырса, бала агенттер прогрессин ушул жерге агызат.',
    running: 'Иштеп жатат',
    failed: 'Ийгиликсиз',
    done: 'Бүттү',
    streaming: 'Агып жатат',
    files: 'Файлдар',
    ageNow: 'азыр',
    moreFiles: count => `+${count} дагы файлдар`,
    delegation: index => `Үкүмдөрдү берүү ${index}`,
    workers: count => `${count} ишчилер`,
    workersActive: count => `${count} активдүү`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} иштеп жатат`,
    failedCount: count => `${count} ишке ашпады`,
    toolsCount: count => `${count} аспаптар`,
    filesCount: count => `${count} файлдар`,
    updatedAgo: age => `жаңартылды ${age}`,
    ageSeconds: seconds => `${seconds}с мурда`,
    ageMinutes: minutes => `${minutes}м мурда`,
    ageHours: hours => `${hours}с мурда`,
    ageDays: days => `${days}к мурда`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} токен`
  },
  commandCenter: {
    close: 'Командалык борборду жабуу',
    paletteTitle: 'Командалар палитрасы',
    back: 'Артка',
    searchPlaceholder: 'Сессияларды, көрүнүштөрдү жана аракеттерди издөө',
    goTo: 'Өтүү',
    goToSession: 'Сессияга өтүү',
    branches: 'Тармактар',
    commands: 'Командалар',
    commandCenter: 'Команда борбору',
    appearance: 'Көрүнүш',
    settings: 'Жөндөөлөр',
    changeTheme: 'Теманы өзгөртүү',
    changeColorMode: 'Түс режимин өзгөртүү…',
    pets: {
      title: 'Жаныбарлар',
      placeholder: 'Жаныбарларды издөө…',
      loading: 'petdex галереясы жүктөлүүдө…',
      error: 'petdex галереясына жетүү мүмкүн болбоду.',
      staleBackend:
        'Жаныбарларды колдонуу үчүн OpenAmerди кайра иштетиңиз — арткы кызмат бул функциядан мурун пайда болгон.',
      empty: 'Дал келген жаныбарлар жок.',
      turnOff: 'Өчүрүү',
      turnOn: 'Күйгүзүү',
      installed: 'Орнотулган',
      generatedTag: 'Түзүлгөн',
      adoptFailed: 'Ошол жаныбарды багып алуу мүмкүн болбоду.',
      toggleFailed: 'Жаныбарды күйгүзүү/өчүрүү мүмкүн болбоду.',
      noneAvailable: 'Жеткиликтүү жаныбарлар жок — орнотуу үчүн төмөнөн бирөөнү тандаңыз.'
    },
    generatePet: {
      title: 'Жаныбар жаратуу',
      placeholder: 'Жаратуу үчүн жаныбарды сүрөттөңүз…',
      promptHint: 'Сүрөттөмө жазыңыз, анан төрт көрүнүштү долбоорлоо үчүн Enter басыңыз.',
      readyHint: 'Сүрөттөмөңүздөн төрт көрүнүштү долбоорлоо үчүн Enter басыңыз.',
      generate: 'Жаратуу',
      generating: 'Жаратылууда…',
      retry: 'Кайталоо',
      hatch: 'Жарып чыгаруу',
      spawning: 'Пайда болууда…',
      hatching: 'Жаныбарыңыз жарып чыгууда…',
      hatchingSub: 'Аны жандандырууда…',
      hatched: 'Жарып чыкты!',
      hatchComposing: 'Кураштырылууда…',
      hatchSaving: 'Аз калды…',
      namePlaceholder: 'Жаныбарыңызга ат бериңиз',
      staleBackend: 'Жаныбарларды жаратуу үчүн OpenAmer жаңыртыңыз.',
      backgroundHint: 'Муну жапсаңыз болот — бүткөндө OpenAmer сизге билдирет.',
      slowProviderHint: 'Бул бир нече мүнөткө созулушу мүмкүн',
      remix: 'Ремикс',
      remixConfirmTitle: 'Бул көрүнүштү ремикс кыласызбы?',
      remixConfirmBody:
        'Бул ушуну баштапкы чекит кылып, жаңы черновиктер топтомун жаратат. Бир нече мүнөткө созулушу мүмкүн.',
      genericError: 'Жаратуу ишке ашкан жок — кайра аракет кылыңыз же сунушту тандаңыз.',
      referenceImageTooLarge: 'Үлгү сүрөт өтө чоң. 16 МБдан кичине сүрөт колдонуңуз.',
      referenceImageInvalid: 'Ал үлгү сүрөттү окуу мүмкүн болбоду. PNG, JPG, WebP же GIF форматын сынап көрүңүз.',
      adopt: 'Кабыл алуу',
      startOver: 'Кайра баштоо',
      hatchRow: (_state, done, total) => `Фрейм ${done} дөн ${total} сыздыруу…`
    },
    installTheme: {
      title: 'Тема орнотуу…',
      pageTitle: 'Тема орнотуу',
      placeholder: "VS Code Marketplace'тен издөө...",
      loading: 'Marketplace издөөдө...',
      error: "Marketplace'ке туташуу мүмкүн болбоду.",
      empty: 'Дал келген темалар жок.',
      install: 'Орнотуу',
      installing: 'Орнотулуп жатат...',
      installed: 'Орнотулду',
      installs: count => `${count} орнотуулар`
    },
    settingsFields: 'Жөндөө талаалары',
    mcpServers: 'MCP серверлери',
    archivedChats: 'Архивделген чаттар',
    sections: {
      maintenance: 'Тейлөө',
      sessions: 'Сессиялар',
      system: 'Система',
      usage: 'Колдонуу'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, камдык көчүрмөлөр, куратор жана эстутум маалыматтары',
      sessions: 'Сессияларды издөө жана башкаруу',
      system: 'Абал, журналдар жана система аракеттери',
      usage: 'Токен, чыгым жана көндүм активдүүлүгү убакыт боюнча'
    },
    nav: {
      newChat: {
        title: 'Жаңы сессия',
        detail: 'Жаңы сессияны баштоо'
      },
      settings: {
        title: 'Жөндөөлөр',
        detail: 'OpenAmer десктопун жөндөө'
      },
      skills: {
        title: 'Мүмкүнчүлүктөр',
        detail: 'Көндүмдөр, куралдар жана MCP серверлери'
      },
      messaging: {
        title: 'Билдирүүлөр',
        detail: 'Telegram, Slack, Discord жана башкаларды жөндөө'
      },
      artifacts: {
        title: 'Артефакттар',
        detail: 'Жаралган натыйжаларды кароо'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессиялар панели',
        detail: 'Сессияларды издөө, кадоо жана башкаруу'
      },
      system: {
        title: 'Система панели',
        detail: 'Шлюз абалы, журналдар, кайра баштоо/жаңыртуу'
      },
      usage: {
        title: 'Колдонуу панели',
        detail: 'Токен, чыгым жана көндүм активдүүлүгү'
      }
    },
    providerNavigate: 'Навигация',
    providerSessions: 'Сессиялар',
    refresh: 'Жаңыртуу',
    refreshing: 'Жаңыртылууда...',
    noResults: 'Ылайыктуу натыйжалар табылган жок.',
    pinSession: 'Сессияны кадоо',
    unpinSession: 'Сессияны кадоодон чыгаруу',
    exportSession: 'Сессияны экспорттоо',
    deleteSession: 'Сессияны өчүрүү',
    noSessions: 'Азырынча сессиялар жок.',
    gatewayRunning: 'Билдирүү шлюзу иштеп жатат',
    gatewayStopped: 'Билдирүү шлюзу токтоду',
    restartGateway: 'Шлюзду кайра баштоо',
    gatewayRestartFailed: 'Шлюзду кайра баштоо ишке ашпады.',
    updateOpenAmer: 'OpenAmerди жаңыртуу',
    actionRunning: 'иштеп жатат',
    actionDone: 'бүттү',
    actionFailed: 'ишке ашпады',
    actionStartedWaiting: 'Аракет башталды, статус күтүлүүдө...',
    loadingStatus: 'Статус жүктөлүүдө...',
    recentLogs: 'Акыркы логдор',
    noLogs: 'Азырынча логдор жүктөлө элек.',
    statSessions: 'Сессиялар',
    statApiCalls: 'API чакыруулары',
    statTokens: 'Токендер кирүү/чыгуу',
    statCost: 'Болжолд. баа',
    loadingUsage: 'Колдонуу жүктөлүүдө...',
    retry: 'Кайталоо',
    dailyTokens: 'Күндүк токендер',
    input: 'кирүү',
    output: 'чыгуу',
    noDailyActivity: 'Күндүк активдүүлүк жок.',
    topModels: 'Мыкты моделдер',
    noModelUsage: 'Азырынча моделдер колдонулган жок.',
    topSkills: 'Мыкты көндүмдөр',
    noSkillActivity: 'Азырынча көндүм активдүүлүгү жок.',
    logFile: 'Лог файлы',
    logLevel: 'Деңгээл',
    logSearchPlaceholder: 'Журнал саптарын чыпкалоо...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Докторду иштетүү',
      doctorDesc: 'Орнотуу, конфиг жана провайдерлердин абалын текшерүү',
      securityAudit: 'Коопсуздук аудити',
      securityAuditDesc: 'Конфиг жана көндүмдөрдү тобокелдүү жөндөөлөргө текшерүү',
      backup: 'Камдык көчүрмө түзүү',
      backupDesc: 'Конфиг, эскерүүлөр, көндүмдөр жана сессияларды Zip архивге салуу',
      debugShare: 'Мүчүлүштүктү жөндөө бөлүшүүсү',
      debugShareDesc:
        'Маалыматы жашырылган отчет жана журналдарды жүктөп, бөлүшүү шилтемелерин алыңыз (6 сааттан кийин автоматтык өчүрүлөт)',
      debugShareRunning: 'Мүчүлүштүктү жөндөө отчету жүктөлүүдө...',
      debugShareLinks: 'Бөлүшүү шилтемелери',
      debugShareFailed: 'Мүчүлүштүктү жөндөө бөлүшүүсү ишке ашкан жок',
      copyLink: 'Шилтемени көчүрүү',
      linkCopied: 'Шилтеме көчүрүлдү',
      curator: 'Көндүмдөр куратору',
      curatorDesc: 'Агент жараткан эскирген көндүмдөрдү архивдеген фондук текшерүү',
      curatorPaused: 'Токтотулган',
      curatorActive: 'Активдүү',
      curatorDisabled: 'Өчүрүлгөн',
      curatorNeverRan: 'Эч качан иштеген эмес',
      pause: 'Тыныгуу',
      resume: 'Улантуу',
      runNow: 'Азыр иштетүү',
      memoryData: 'Эстутум маалыматтары',
      memoryDataDesc: 'Ар бир сессияга киргизилүүчү курулган эстутум файлдары',
      builtinMemory: 'курулган',
      memoryFile: 'Агенттин эстутуму (MEMORY.md)',
      userFile: 'Колдонуучунун профили (USER.md)',
      empty: 'бош',
      resetMemory: 'Эстутумду баштапкы абалга келтирүү',
      resetUser: 'Профилди баштапкы абалга келтирүү',
      resetAll: 'Экөөнү тең баштапкы абалга келтирүү',
      resetFailed: 'Эстутумду баштапкы абалга келтирүү ишке ашкан жок',
      running: 'Иштеп жатат...',
      viewLog: 'Аракеттер журналы',
      curatorLastRun: when => `Акыркы иштетүү ${when}`,
      memoryProvider: name => `Иштеп жаткан провайдер: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} өчүрүүбү? Бул кайтарылбайт.`,
      resetDone: files => `${files} өчүрүлдү.`,
      actionStarted: name => `${name} баштады — лог кузатылууда...`,
      actionFailed: name => `${name} баштап албады`
    },
    startInBranch: branch => `Жаңы сүйлөшүү ${branch} да`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Иштеп жаткан сессиялар ${count}`,
    days: count => `${count}к`,
    actualCost: cost => `нақты ${cost}`,
    noUsage: period => `Акыркы ${period} күнде колдонуу жок.`,
    actions: count => `${count} арракеттер`
  },
  messaging: {
    search: 'Билдирүү платформаларын издөө...',
    loading: 'Билдирүү платформалары жүктөлүүдө...',
    loadFailed: 'Билдирүү платформаларын жүктөө ишке ашкан жок',
    states: {
      connected: 'Туташкан',
      connecting: 'Туташууда',
      disabled: 'Өчүк',
      fatal: 'Ката',
      gateway_stopped: 'Билдирүү шлюзу токтоду',
      not_configured: 'Жөндөө керек',
      pending_restart: 'Кайра баштоо керек',
      retrying: 'Кайра аракет кылынууда',
      startup_failed: 'Баштоо ишке ашкан жок'
    },
    unknown: 'Белгисиз',
    hintPendingRestart: 'Бул өзгөртүүнү колдонуу үчүн шлюзду статус тилкесинен кайра баштаңыз.',
    hintGatewayStopped: 'Туташуу үчүн шлюзду статус тилкесинен баштаңыз.',
    credentialsSet: 'Кирүү маалыматтары орнотулду',
    needsSetup: 'Жөндөө керек',
    gatewayStopped: 'Билдирүү шлюзу токтоду',
    getCredentials: 'Кирүү маалыматтарыңызды алыңыз',
    openSetupGuide: 'Жөндөө нускамасын ачуу',
    required: 'Талап кылынат',
    recommended: 'Сунушталат',
    noTokenNeeded:
      'Бул платформада бул жерде токен керек эмес. Жогорку жөндөө нускамасын колдонуп, анан аны төмөндө иштетиңиз.',
    enabled: 'Иштетилген',
    disabled: 'Өчүрүлгөн',
    unsavedChanges: 'Сакталбаган өзгөртүүлөр',
    saving: 'Сакталып жатат...',
    saveChanges: 'Өзгөртүүлөрдү сактоо',
    saved: 'Сакталды',
    replaceValue: 'Учурдагы маанини алмаштыруу',
    openDocs: 'Документтерди ачуу',
    restartToApply: 'Бул өзгөртүү шлюз кайра иштетилгенден кийин күчүнө кирет.',
    restartToReconnect: 'Жаңы эсептик маалыматтар шлюз кайра иштетилгенден кийин күчүнө кирет.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токени',
        help: '@BotFather менен бот түзүп, анын берген токенин кой.',
        placeholder: 'Telegram бот токенин кой'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: "Уруксат берилген Telegram колдонуучу ID'лери",
        help: "Сунушталат. @userinfobot берген үтүр менен бөлүнгөн сандык ID'лер. Бул жок болсо, каалаган адам ботуңузга жеке билдирүү жөнөтө алат."
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Telegram бөгөттөлгөн тармактарда гана керек.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токени',
        help: "Discord Developer Portal'до колдонмо түзүп, бот кошуп, анан анын токенин кой."
      },
      DISCORD_ALLOWED_USERS: {
        label: "Уруксат берилген Discord колдонуучу ID'лери",
        help: "Сунушталат. Үтүр менен бөлүнгөн Discord колдонуучу ID'лери."
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Жооп стили',
        help: 'биринчи, баары же өчүк.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Бардык Discord колдонуучуларына уруксат берүү',
        help: 'Өнүктүрүү үчүн гана. true болгондо, ар ким ботко уруксат тизмесиз жеке билдирүү жаза алат.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Негизги каналдын ID',
        help: 'Бот демилгелүү билдирүүлөрдү жөнөтө турган канал (cron чыгарылышы, эскертүүлөр).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Негизги каналдын аты',
        help: 'Негизги каналдын журналдарда жана статус чыгарылышында көрсөтүлүүчү аты.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Бардык iMessage колдонуучуларына уруксат берүү',
        help: 'true болгондо, BlueBubbles уруксат тизмесин аттап өт.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Бардык Mattermost колдонуучуларына уруксат берүү'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Негизги канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Бардык QQ колдонуучуларына уруксат берүү'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ негизги каналы',
        help: 'cron жеткирүү үчүн демейки канал же топ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ негизги каналынын аты'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токени',
        help: 'Slack колдонмосуңузду орноткондон кийин OAuth & Permissions бөлүмүндөгү бот токенин колдонуңуз.',
        placeholder: 'Slack бот токенин чаптаңыз'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack колдонмо токени',
        help: 'Socket Mode үчүн талап кылынган колдонмо деңгээлиндеги токенди колдонуңуз.',
        placeholder: 'Slack колдонмо токенин чаптаңыз'
      },
      SIGNAL_ACCOUNT: {
        help: 'signal-cli көпүрөңүздө катталган номер.',
        label: 'Телефон номери'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Уруксат берилген Signal колдонуучулары',
        help: 'Сунушталат. Үтүр менен бөлүнгөн Signal идентификаторлору.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp көпүрөсүн иштетүү',
        help: 'Төмөнкү которгуч аркылуу автоматтык түрдө коюлат. Керек экенин билбесеңиз, өзгөртпөңүз.'
      },
      WHATSAPP_MODE: {
        label: 'Көпүрө режими'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Уруксат берилген WhatsApp колдонуучулары',
        help: 'Сунушталат. Үтүр менен бөлүнгөн телефон номерлери же WhatsApp IDлери.'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Уруксат берилген Slack колдонуучу IDлери',
        help: 'Сунушталат. Үтүр менен бөлүнгөн Slack колдонуучу IDлери.'
      },
      MATTERMOST_URL: {
        label: 'Сервердин URL дареги',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токени'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Уруксат берилген колдонуучу IDлери',
        help: 'Сунушталат. Үтүр менен бөлүнгөн Mattermost колдонуучу IDлери.'
      },
      MATRIX_HOMESERVER: {
        label: 'Homeserver URL дареги',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Кирүү токени'
      },
      MATRIX_USER_ID: {
        label: 'Бот колдонуучу IDси',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Уруксат берилген Matrix колдонуучу IDлери',
        help: 'Сунушталат. @user:server форматындагы үтүр менен бөлүнгөн колдонуучу IDлери.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal көпүрөсүнүн URL дареги',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Иштеп жаткан signal-cli REST көпүрөсүнүн URL дареги.'
      }
    },
    advanced: count => `Илгери (${count})`,
    clearField: key => `${key} тазалоо`,
    enableAria: name => `${name} ишке ашыруу`,
    disableAria: name => `${name} жабуу`,
    platformEnabled: name => `${name} ишке ашты`,
    platformDisabled: name => `${name} жапты`,
    setupSaved: name => `${name} настройка сакталды`,
    keyCleared: key => `${key} тазаланды`,
    setupUpdated: name => `${name} настройка жаңартылды.`,
    failedUpdate: name => `${name} жаңартуу ишке ашпады`,
    failedSave: name => `${name} сактоо ишке ашпады`,
    failedClear: key => `${key} тазалоо ишке ашпады`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Вебхуктарды издөө...',
    loading: 'Вебхуктар жүктөлүүдө...',
    loadFailed: 'Вебхуктар жүктөлбөй калды',
    hint: 'Кабыл алуучу иштеп турганда жазылуу өзгөрүүлөрү автоматтык кайра жүктөлөт. Өчүрүлгөн жазылуулар келген окуяларды четке кагат.',
    empty: 'Азырынча вебхук жазылуулары жок.',
    disabledTitle: 'Вебхук кабыл алуучу өчүрүлгөн',
    disabledBody:
      'Вебхуктар өзүнчө шлюз платформасы. Кирүүчү HTTP окуяларын кабыл алуу үчүн аларды ушул жерден иштетиңиз; чат каналдары жазылуу Telegram, Discord, Slack же башка каналга жеткиргенде гана керек.',
    enable: 'Вебхуктарды иштетүү',
    enabling: 'Иштетилүүдө...',
    enableRow: 'Иштетүү',
    disableRow: 'Өчүрүү',
    delete: 'Жок кылуу',
    deleting: 'Өчүрүлүүдө...',
    deleted: 'Вебхук өчүрүлдү',
    deleteTitle: 'Вебхукту өчүрүү',
    deleteDescPrefix: 'Бул түбөлүккө жок кылат',
    deleteDescSuffix: '. Муну артка кайтаруу мүмкүн эмес.',
    newSubscription: 'Жаңы жазылуу',
    restarting: 'Шлюз кайра жүктөлүүдө...',
    restartNeeded: 'Вебхуктар иштетилди, бирок кабыл алуучу ишке кириши үчүн шлюзди дагы эле кайра жүктөө керек.',
    restartGateway: 'Шлюзди кайра жүктөө',
    restartingGateway: 'Кайра жүктөлүүдө...',
    enabledRestarting: 'Вебхуктар иштетилди; шлюз кайра жүктөлүүдө...',
    all: '(баары)',
    deliverOnly: 'жеткирүү гана',
    createdTitle: 'Жазылуу түзүлдү',
    createdSecretHint: 'Сырды азыр көчүрүңүз — ал бир жолу гана көрсөтүлөт.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Сыр (бир жолу көрсөтүлөт)',
    done: 'Бүттү',
    fieldName: 'Аталышы',
    fieldNamePlaceholder: 'мис. github-push',
    fieldDescription: 'Сүрөттөмө',
    fieldDescriptionPlaceholder: 'Бул вебхок эмне кылат (милдеттүү эмес)',
    fieldEvents: 'Окуялар',
    fieldEventsPlaceholder: 'үтүр менен бөлүнгөн, баары үчүн бош калтырыңыз',
    fieldSkills: 'Көндүмдөр',
    fieldSkillsPlaceholder: 'үтүр менен бөлүнгөн көндүм аттары (милдеттүү эмес)',
    fieldDeliver: 'Жеткирүү',
    fieldDeliverOnly: 'Тек жүктү жеткирүү',
    fieldPrompt: 'Сурам',
    fieldPromptPlaceholder: 'Вебхок иштегенде агентке берилүүчү нускамалар (милдеттүү эмес)',
    nameRequired: 'Аталышы талап кылынат',
    create: 'Түзүү',
    creating: 'Түзүлүүдө...',
    created: 'Түзүлдү',
    copy: 'Көчүрүү',
    deliverOptions: {
      log: 'Журнал',
      email: 'Эл. почта',
      github_comment: 'GitHub комментарий',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Обундар (${count})`,
    enabled: (name: string) => `Кошулган: "${name}"`,
    disabled: (name: string) => `Өчүрүлгөн: "${name}"`,
    deleteFailed: (name: string) => `"${name}" өчүрүүгө болбоду`,
    toggleFailed: (name: string) => `"${name}" жаңыртууга болбоду`,
    restartFailed: (detail: string) => `Шлюз кайта иштетүү ийгиликсиз болду${detail}`,
    createFailed: (detail: string) => `Жасоо ийгиликсиз: ${detail}`
  },
  profiles: {
    renameMenu: 'Атын өзгөртүү…',
    editSoul: 'SOUL.md түзөтүү…',
    copySetup: 'Орнотууну көчүрүү',
    copying: 'Көчүрүлүүдө...',
    modelLabel: 'Модель',
    skillsLabel: 'Көндүмдөр',
    notSet: 'Коюлган эмес',
    soulDesc: 'Бул профилге киргизилген системалык промпт жана персона нускамалары.',
    soulOptional: 'милдеттүү эмес',
    soulPlaceholderCloned: 'көчүрүлгөн',
    soulPlaceholderEmpty: 'бош',
    unsavedChanges: 'Сакталбаган өзгөртүүлөр',
    loadingSoul: 'SOUL.md жүктөлүүдө...',
    emptySoul: 'Бош SOUL.md — персонаны жазууну баштаңыз...',
    saving: 'Сакталууда...',
    saveSoul: 'SOUL.md сактоо',
    deleteTitle: 'Профилди жок кыласызбы?',
    deleteDescPrefix: 'Бул жок кылат',
    deleteDescMid: 'жана анын',
    deleteDescSuffix: 'директориясын өчүрөт. Муну артка кайтаруу мүмкүн эмес.',
    deleting: 'Өчүрүлүүдө...',
    createDesc: 'Профилдер — көз карандысыз OpenAmer чөйрөлөрү: өзүнчө конфиг, көндүмдөр жана SOUL.md.',
    nameLabel: 'Аталышы',
    cloneFrom: 'Клондоо булагы',
    cloneFromNone: 'Жок (бош)',
    cloneFromDesc: 'Тандалган булак профилинен конфиг, көндүмдөр жана SOUL.md көчүрүлөт.',
    cloneFromDefault: 'Демейкиден клондоо',
    cloneFromDefaultDesc: 'Демейки профилиңизден конфиг, көндүмдөр жана SOUL.md көчүрүлөт.',
    nameRequired: 'Аталышы милдеттүү.',
    creating: 'Түзүлүүдө...',
    createAction: 'Профиль түзүү',
    renameTitle: 'Профилдин атын өзгөртүү',
    renameDescPrefix: 'Атын өзгөртүү профилдин директориясын жана андагы каптоочу скрипттерди жаңыртат',
    renameDescSuffix: '.',
    newNameLabel: 'Жаңы аталыш',
    renaming: 'Аты өзгөртүлүүдө...',
    created: 'Профиль түзүлдү',
    renamed: 'Профилдин аты өзгөртүлдү',
    deleted: 'Профиль өчүрүлдү',
    setupCopied: 'Орнотуу буйругу көчүрүлдү',
    soulSaved: 'SOUL.md сакталды',
    failedLoad: 'Профилдерди жүктөө ишке ашкан жок',
    failedDelete: 'Профилди жок кылуу ишке ашкан жок',
    failedCopy: 'Орнотуу буйругун көчүрүү ишке ашкан жок',
    failedLoadSoul: 'SOUL.md жүктөө ишке ашкан жок',
    failedSaveSoul: 'SOUL.md сактоо ишке ашкан жок',
    failedCreate: 'Профил түзүү ишке ашкан жок',
    failedRename: 'Профилдин атын өзгөртүү ишке ашкан жок',
    close: 'Профилдерди жабуу',
    nameHint: 'Кичи тамгалар, сандар, дефис жана астыңкы сызыктар. Тамга же сан менен башталышы керек.',
    title: 'Профилдер',
    search: 'Профилдерди издөө...',
    loading: 'Профилдер жүктөлүүдө...',
    newProfile: 'Жаңы профиль',
    allProfiles: 'Бардык профилдер',
    showAllProfiles: 'Бардык профилдерди көрсөтүү',
    manageProfiles: 'Профилдерди башкаруу…',
    color: 'Түс…',
    autoColor: 'Авто',
    noProfiles: 'Азырынча профилдер жок.',
    selectPrompt: 'Чоо-жайын көрүү үчүн профилди тандаңыз.',
    refresh: 'Профилдерди жаңыртуу',
    refreshing: 'Профилдер жаңыртылууда',
    default: 'демейки',
    defaultBadge: 'Демейки',
    rename: 'Атын өзгөртүү',
    env: 'чейре',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}га өтүү`,
    actionsFor: name => `${name} үчүн аркылуулар`,
    colorFor: name => `${name} үчүн түс`,
    setColor: color => `Түс бериңиз ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Бул профиль үчүн система суроосу / персонажа.
Бош калтырыңыз, ${mode} стандарттуу сактоо үчүн.`,
    invalidName: hint => `Жарамсыз аты. ${hint}`
  },
  cron: {
    close: 'Cron жабуу',
    title: 'Пландаштырылган тапшырмалар',
    search: 'Cron тапшырмаларын издөө...',
    loading: 'Cron тапшырмалары жүктөлүүдө...',
    states: {
      enabled: 'күйгүзүлгөн',
      scheduled: 'пландаштырылган',
      running: 'иштеп жатат',
      paused: 'токтотулган',
      disabled: 'өчүрүлгөн',
      error: 'ката',
      completed: 'аякталды'
    },
    deliveryLabels: {
      local: 'Бул жумушчу стол',
      email: 'Электрондук почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    days: {
      '0': 'Жекшемби',
      '1': 'Дүйшөмбү',
      '2': 'Шейшемби',
      '3': 'Шаршемби',
      '4': 'Бейшемби',
      '5': 'Жума',
      '6': 'Ишемби',
      '7': 'Жекшемби'
    },
    topOfHour: 'Ар бир сааттын башында',
    newCron: 'Жаңы cron',
    emptyDescNew:
      'Cron туюнтмасы боюнча иштөө үчүн промпт пландаңыз. OpenAmer аны иштетип, натыйжаларды сиз тандаган дарекке жеткирет.',
    emptyDescSearch: 'Кененирээк издөө суроосун сынап көрүңүз.',
    emptyTitleNew: 'Азырынча пландалган иштер жок',
    emptyTitleSearch: 'Дал келүүлөр жок',
    last: 'Акыркы:',
    next: 'Кийинки:',
    noRuns: 'Азырынча аткаруулар жок',
    manage: 'Башкаруу',
    showRuns: 'Аткарууларды көрсөтүү',
    hideRuns: 'Аткарууларды жашыруу',
    runHistory: 'Аткаруу тарыхы',
    actionsTitle: 'Cron ишинин аракеттери',
    resume: 'Cron ишин улантуу',
    pause: 'Cron ишин токтотуу',
    resumeTitle: 'Улантуу',
    pauseTitle: 'Токтотуу',
    triggerNow: 'Азыр иштетүү',
    edit: 'Cron ишин түзөтүү',
    deleteTitle: 'Cron тапшырмасын жок кылуу?',
    deleteDescPrefix: 'Бул жок кылат',
    deleteDescSuffix: 'түбөлүккө. Ал дароо иштешин токтотот.',
    deleting: 'Жок кылынууда...',
    resumed: 'Cron улантылды',
    paused: 'Cron токтотулду',
    triggered: 'Cron иштетилди',
    deleted: 'Cron жок кылынды',
    created: 'Cron түзүлдү',
    updated: 'Cron жаңыртылды',
    failedLoad: 'Cron тапшырмаларын жүктөө ишке ашпады',
    failedUpdate: 'Cron тапшырмасын жаңыртуу ишке ашпады',
    failedTrigger: 'Cron тапшырмасын иштетүү ишке ашпады',
    failedDelete: 'Cron тапшырмасын жок кылуу ишке ашпады',
    scheduleRequired: 'График талап кылынат.',
    scriptOnlyEditHint: 'Скрипт гана жумуш (AI суроосу жок). Жумуш ID:',
    saveChanges: 'Өзгөртүүлөрдү сактоо',
    createAction: 'Cron түзүү',
    tabs: {
      jobs: 'Жумуштар',
      blueprints: 'Үлгүлөр'
    },
    blueprints: {
      tab: 'Үлгүлөр',
      startFrom: 'Кайдан баштоо',
      custom: 'Ыңгайлаштырылган',
      subtitle: 'Дайын автоматташтыруулар',
      dialogDesc: 'Чоо-жайын толтуруп, графигин коюңуз.',
      scheduleIt: 'Графикке коюу',
      scheduling: 'Графикке коюлууда...',
      scheduled: 'Үлгү графикке коюлду',
      loading: 'Үлгүлөр жүктөлүүдө...',
      failedLoad: 'Үлгүлөрдү жүктөө ишке ашкан жок',
      emptyTitle: 'Үлгүлөр жок',
      emptyDesc: "Бул backend'де автоматташтыруу үлгүлөрү жок."
    },
    failedSave: 'Cron тапшырмасын сактоо ишке ашкан жок',
    editTitle: 'Cron тапшырмасын түзөтүү',
    createTitle: 'Жаңы cron тапшырмасы',
    editDesc: 'Графикти, нускаманы же жеткирүү дарегин жаңыртыңыз. Өзгөртүүлөр кийинки иштетүүдө колдонулат.',
    createDesc:
      'Нускаманы автоматтык иштетүү үчүн график түзүңүз. Cron синтаксисин же «ар 15 мүнөт сайын» сыяктуу табигый сүйлөмдү колдонуңуз.',
    nameLabel: 'Аталышы',
    namePlaceholder: 'Эртең мененки кыскача маалымат',
    promptLabel: 'Нускама',
    promptPlaceholder:
      'Окулбаган Slack жиптеримди кыскача баяндап, эң мыкты 5ин мага электрондук почта аркылуу жөнөт...',
    frequencyLabel: 'Жыштык',
    deliverLabel: 'Жеткирүү дареги',
    deliverNeedsHomeChannel: 'алгач негизги каналды орнотуңуз',
    modelLabel: 'Модель',
    modelDefault: 'Демейки (глобалдык модель)',
    customScheduleLabel: 'Ыңгайлаштырылган график',
    customPlaceholder: '0 9 * * * же жумуш күндерү саат 9да',
    customHint: 'Cron туюнтмасы же «ар саат сайын» же «жумуш күндерү саат 9да» сыяктуу сүйлөмдөр.',
    optional: 'Милдеттүү эмес',
    promptRequired: 'Нускама милдеттүү.',
    promptScheduleRequired: 'Нускама жана график милдеттүү.',
    scheduleLabels: {
      daily: 'Күн сайын',
      weekdays: 'Жумуш күндөрү',
      weekly: 'Жума сайын',
      monthly: 'Ай сайын',
      hourly: 'Саат сайын',
      'every-15-minutes': 'Ар 15 мүнөттө',
      custom: 'Ыңгайлаштырылган'
    },
    scheduleHints: {
      daily: 'Күн сайын таңкы 9:00дө',
      weekdays: 'Дүйшөмбүдөн жумага чейин таңкы 9:00дө',
      weekly: 'Ар дүйшөмбүдө таңкы 9:00дө',
      monthly: 'Ар айдын биринчи күнү таңкы 9:00дө',
      hourly: 'Ар сааттын башында',
      'every-15-minutes': 'Ар 15 мүнөттө',
      custom: 'Cron синтаксиси же табигый тил'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `күн ${value}`,
    everyDayAt: time => `Ар күн саат ${time}да`,
    weekdaysAt: time => `Иш күнү саат ${time}да`,
    everyDayOfWeekAt: (day, time) => `Ар ${day} саат ${time}да`,
    monthlyOnDayAt: (dayOfMonth, time) => `Айына бир, ${dayOfMonth}-күнү саат ${time}да`,
    everyHourAt: minute => `Ар саат :${minute}да`,
    actionsFor: title => `${title} үчүн аркылуулар`,
    runOk: 'ОК',
    runFailed: 'Ийгиликсиз'
  },
  artifacts: {
    search: 'Артефактілерди издөө...',
    refresh: 'Артефактілерди жаңыртуу',
    colLocationDefault: 'Жайгашуу',
    colSession: 'Сессия',
    kindImage: 'сүрөт',
    kindFile: 'файл',
    kindLink: 'шилтеме',
    chat: 'Чат',
    copyUrl: 'URL көчүрүү',
    copyPath: 'Жолду көчүрүү',
    refreshing: 'Артефакттар жаңыртылууда',
    indexing: 'Акыркы сессиянын артефакттары индекстелүүдө',
    tabAll: 'Баары',
    tabImages: 'Сүрөттөр',
    tabFiles: 'Файлдар',
    tabLinks: 'Шилтемелер',
    noArtifactsTitle: 'Артефакттар табылган жок',
    noArtifactsDesc: 'Генерацияланган сүрөттөр жана файл натыйжалары сессиялар түзүлгөн сайын бул жерде көрүнөт.',
    failedLoad: 'Артефакттар жүктөлбөй калды',
    openFailed: 'Ачуу ишке ашкан жок',
    itemsImage: 'сүрөттөр',
    itemsLink: 'шилтемелер',
    itemsFile: 'файлдар',
    itemsGeneric: 'элементтер',
    zero: '0',
    colTitleLink: 'Шилтеме аталышы',
    colTitleFile: 'Аталышы',
    colTitleDefault: 'Аталышы / аты',
    colLocationLink: 'URL',
    colLocationFile: 'Жол',
    rangeOf: (start, end, total) => `${start}-${end} ${total} ичинде`,
    goToPage: (itemLabel, page) => `${itemLabel} бетке өтүү ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Жаңы сессия',
      skills: 'Мүмкүнчүлүктөр',
      messaging: 'Билдирүүлөр',
      artifacts: 'Артефактылар'
    },
    searchAria: 'Сессияларды издөө',
    searchPlaceholder: 'Сессияларды издөө…',
    clearSearch: 'Издөөнү тазалоо',
    results: 'Жыйынтыктар',
    pinned: 'Бекитилген',
    sessions: 'Сессиялар',
    cronJobs: 'Cron тапшырмалары',
    groupAriaGrouped: 'Сессияларды бир тизме катары көрсөтүү',
    groupAriaUngrouped: 'Сессияларды жумуш мейкиндиги боюнча топтоо',
    showProjects: 'Долбоорлорду көрсөтүү',
    showSessions: 'Сессияларды көрсөтүү',
    groupTitleGrouped: 'Сессияларды топтон чыгаруу',
    groupTitleUngrouped: 'Жумуш мейкиндиги боюнча топтоо',
    allPinned: 'Бул жердегинин баары бекитилген. Чатты акыркыларда көрсөтүү үчүн бекитүүнү жокко чыгарыңыз.',
    shiftClickHint: 'Чатты бекитүү үчүн Shift+чыкылдатыңыз',
    noWorkspace: 'Жумуш мейкиндиги жок',
    noProject: 'Долбоор жок',
    projectEmpty: 'Азырынча сессиялар жок',
    noSessions: 'Азырынча сессиялар жок',
    projects: {
      sectionLabel: 'Долбоорлор',
      newButton: 'Жаңы долбоор',
      createTitle: 'Жаңы долбоор',
      createDesc: 'Жумуш мейкиндигине ат берип, бир же бир нече папка кошуңуз.',
      renameTitle: 'Долбоордун атын өзгөртүү',
      addFolderTitle: 'Папка кошуу',
      namePlaceholder: 'Мисалы: Skunkworks',
      foldersLabel: 'Папкалар',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Бул долбоор эмне жөнүндө? (IDEA.md файлына сакталат)',
      ideaGenerate: 'Идея жаратуу',
      ideaGenerating: 'Жаратылууда…',
      ideaShuffle: 'Калыптарды аралаштыруу',
      noFolders: 'Азырынча папкалар кошулган жок.',
      addFolder: 'Папка кошуу',
      primaryBadge: 'негизги',
      removeFolder: 'Алып салуу',
      create: 'Түзүү',
      menu: 'Долбоор аракеттери',
      menuRename: 'Атын өзгөртүү',
      menuAppearance: 'Көрүнүш',
      noColor: 'Түс жок',
      menuAddFolder: 'Папка кошуу',
      menuSetActive: 'Активдүү кылуу',
      menuDelete: 'Өчүрүү',
      reveal: 'Папкада көрсөтүү',
      copyPath: 'Жолду көчүрүү',
      removeFromSidebar: 'Каптал тилкеден жашыруу',
      createFailed: 'Долбоор түзүлбөдү',
      staleBackend:
        'Долбоорлорду түзүү үчүн OpenAmer бэкендин жаңыртыңыз — сиздин бэкенд бул десктоп колдонмодон эски (Жөндөөлөр → Жаңыртуулар → Бэкенд).',
      deleteConfirm:
        "Бул сакталган долбоорду OpenAmer'ден өчүрөт. Файлдар, git репозиторийлери жана иш дарактары тийилбейт.",
      startWork: 'Жаңы иш дарагы',
      newWorktreeTitle: 'Жаңы иш дарагы',
      newWorktreeDesc: 'Бул иш дарагы үчүн бутактын атын жазыңыз.',
      branchPlaceholder: 'мис. my-feature',
      baseBranchPlaceholder: 'Бутактарды издөө…',
      baseBranchNone: 'Бутактар табылган жок',
      startWorkFailed: 'Иш дарагын түзүү мүмкүн болбоду',
      convertBranch: 'Бутакты айландыруу…',
      convertBranchTitle: 'Бутакты айландыруу',
      convertBranchDesc: 'Checkout кылынган бутактарды ачыңыз же бош бутак үчүн иш дарагын түзүңүз.',
      convertBranchPlaceholder: 'Бутактарды издөө…',
      convertBranchInstead: 'Бар болгон бутакты айландыруу',
      branchOpenExisting: 'ачуу',
      branchSwitchHome: 'башкы бетке өтүү',
      branchCreateWorktree: 'жаңы иш дарагы',
      branchesLoading: 'Бутактар жүктөлүүдө…',
      noBranches: 'Бутактар табылган жок',
      removeWorktree: 'Иш дарагын өчүрүү',
      removeWorktreeFailed: 'Жумушчу даракты өчүрүү мүмкүн болбоду (коммиттелбеген өзгөртүүлөр барбы?)',
      removeWorktreeConfirm:
        "Аны git'тен алып сал (worktree каталогун өчүрөт; бутак калат), же жөн гана тилкени каптал панелден жашырып, worktree'ни дискте калтыр.",
      removeWorktreeDirty:
        "Бул worktree'де коммиттелбеген өзгөртүүлөр бар. Мажбурлап өчүр (ал өзгөртүүлөр жоголот), же жөн гана тилкени жашырып, аны дискте калтыр.",
      forceRemove: 'Мажбурлап өчүрүү',
      back: 'Бардык долбоорлор',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} ачуу`,
      reorder: label => `${label} тартиптеңиз`,
      toggle: label => `${label} сессияларын алмаштыруу`
    },
    loading: 'Жүктөлүүдө…',
    loadMore: 'Көбүрөөк жүктөө',
    row: {
      pin: 'Кадоо',
      unpin: 'Кадоону алуу',
      copyId: 'ID көчүрүү',
      export: 'Экспорттоо',
      branchFrom: 'Бутак',
      rename: 'Атын өзгөртүү',
      archive: 'Архивдөө',
      newWindow: 'Жаңы терезе',
      hideTabBar: 'Өтмөк тилкесин жашыруу',
      openInNewTab: 'Жаңы өтмөктө ачуу',
      openInSplit: 'Бөлүнгөн көрүнүштө ачуу',
      copyIdFailed: "Сессия ID'син көчүрүү мүмкүн болбоду",
      sessionActions: 'Сессия аракеттери',
      sessionRunning: 'Сессия иштеп жатат',
      needsInput: 'Сиздин киргизүүңүз керек',
      waitingForAnswer: 'Жообуңузду күтүүдө',
      finishedUnread: 'Бүттү — окулбаган',
      backgroundRunning: 'Фондук тапшырма иштеп жатат',
      renamed: 'Аты өзгөртүлдү',
      renameFailed: 'Атын өзгөртүү ишке ашпады',
      renameTitle: 'Сессиянын атын өзгөртүү',
      renameDesc: 'Бул чатка эсте каларлык аталыш бериңиз. Тазалоо үчүн бош калтырыңыз.',
      untitledPlaceholder: 'Аталышы жок сессия',
      ageNow: 'азыр',
      ageDay: 'к',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `${title} үчүн арракеттер`,
      handoffOrigin: platform => `${platform} дан берildi`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Бүгүн эрте',
      yesterday: 'Кечээ',
      thisWeek: 'Бул аптанын башында',
      lastWeek: 'Өткөн аптада',
      thisMonth: 'Бул айдын башында'
    },
    noMatch: query => `“${query}”га сәйкес сессия жок.`,
    newSessionIn: label => `Жаңы сессия ${label} да`,
    showMoreIn: (count, label) => `${count} дагы көрсөт ${label} да`,
    loadCount: step => `${step} дагы жүктө`
  },
  composer: {
    message: 'Билдирүү',
    placeholderStarting: 'OpenAmer башталып жатат...',
    placeholderReconnecting: 'OpenAmer менен кайра туташып жатабыз…',
    placeholderFollowUp: 'Кошумча билдирүү жөнөтүү',
    startVoice: 'Үн сүйлөшүүсүн баштоо',
    queueMessage: 'Билдирүүнү кезекке коюу',
    steer: 'Учурдагы иштөөнү багыттоо',
    stop: 'Токтотуу',
    send: 'Жөнөтүү',
    speaking: 'Сүйлөп жатат',
    transcribing: 'Текстке айландырып жатат',
    thinking: 'Ойлонуп жатат',
    muted: 'Үн өчүрүлгөн',
    listening: 'Угуп жатат',
    muteMic: 'Микрофонду өчүрүү',
    unmuteMic: 'Микрофонду күйгүзүү',
    stopListening: 'Угууну токтотуп, жөнөтүү',
    stopShort: 'Токтотуу',
    endConversation: 'Үн сүйлөшүүсүн бүтүрүү',
    endShort: 'Бүтүрүү',
    stopDictation: 'Диктантты токтотуу',
    transcribingDictation: 'Үн жазуусун текстке айландыруу',
    voiceDictation: 'Үн менен текст жазуу',
    speakReplies: 'Жоопторду үн чыгарып окуу',
    stopSpeakingReplies: 'Жоопторду үн чыгарып окууну токтотуу',
    lookupLoading: 'Изделүүдө…',
    lookupNoMatches: 'Дал келүүлөр жок.',
    lookupTry: 'Сынап көрүңүз',
    lookupOr: 'же',
    commonCommands: 'Көп колдонулган командалар',
    hotkeys: 'Ыкчам баскычтар',
    helpFooter: 'толук панелди ачат · backspace жабат',
    commandDescs: {
      '/help': 'командалардын жана ыкчам баскычтардын толук тизмеси',
      '/clear': 'жаңы сессияны баштоо',
      '/resume': 'мурунку сессияны улантуу',
      '/details': 'транскрипттин деталдык деңгээлин башкаруу',
      '/copy': 'тандоону же акыркы ассистент билдирүүсүн көчүрүү',
      '/quit': "openamer'ден чыгуу"
    },
    hotkeyDescs: {
      'composer.mention': "файлдарга, папкаларга, urls жана git'ке шилтеме",
      'composer.slash': 'slash командалар палитрасы',
      'composer.help': 'бул ыкчам жардам (жабуу үчүн delete)',
      'composer.sendNewline': 'жөнөтүү · жаңы сап үчүн Shift+Enter',
      'composer.sendQueued': 'кийинки кезектеги айламды жөнөтүү',
      'keybinds.openPanel': 'бардык клавиатуралык ыкчам ачкычтар',
      'composer.cancel': 'калкыма терезени жабуу · аткарууну токтотуу',
      'composer.history': 'калкыма терезе / тарых боюнча айлануу'
    },
    attachUrlTitle: 'URL тиркөө',
    attachUrlDesc: 'OpenAmer баракчаны жүктөп алып, аны ушул айлам үчүн контекст катары кошот.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Толук URL киргизиңиз, мис.',
    attach: 'Тиркөө',
    attachmentOnly: 'тиркеме гана бар айлам',
    emptyTurn: 'бош айлам',
    editingInComposer: 'Жазуу талаасында оңдоо',
    editingQueuedInComposer: 'Кезектеги айламды жазуу талаасында оңдоо',
    queueEdit: 'Оңдоо',
    queueSendNext: 'Кийинки',
    queueSend: 'Жөнөтүү',
    queueDelete: 'Өчүрүү',
    queueResume: 'Улантуу',
    queueResumeTip: 'Токтотуу аркылуу токтотулду — кезектеги айламдарды жөнөтүүнү улантыңыз',
    snippetsTitle: 'Промпт үзүндүлөрү',
    snippetsDesc: 'Композерго салуу үчүн баштоочу промптту тандаңыз.',
    dropFiles: 'Тиркөө үчүн файлдарды таштаңыз',
    dropSession: 'Бул чатты байлоо үчүн таштаңыз',
    snippets: {
      codeReview: {
        label: 'Кодду карап чыгуу',
        description: 'Регрессиялар, түшүп калган четки учурлар жана жок тесттер үчүн учурдагы өзгөртүүнү текшериңиз.',
        text: 'Муну каталар, регрессиялар жана жетишпеген тесттер боюнча карап чыгыңыз.'
      },
      implementationPlan: {
        label: 'Ишке ашыруу планы',
        description: 'Кодго тийүүдөн мурун ыкманы белгилеңиз, diff фокуста калсын.',
        text: 'Кодду өзгөртүүдөн мурун кыска ишке ашыруу планын түзүңүз.'
      },
      explainThis: {
        label: 'Муну түшүндүрүп бериңиз',
        description: 'Тандалган код кантип иштээрин түшүндүрүп, негизги файлдарга шилтеме бериңиз.',
        text: 'Бул кантип иштээрин түшүндүрүп, негизги файлдарды көрсөтүңүз.'
      }
    },
    queueStuckTitle: 'Кезектеги билдирүү жөнөтүлгөн жок',
    queueStuckBody: 'Кезектеги жооп жөнөтүлө албай жатат. Ал дагы эле кезекте — кайра жөнөтүп көрүңүз.',
    previewUnavailable: 'Алдын ала көрүү жеткиликсиз',
    dictating: 'Үн менен жазылууда',
    preparingAudio: 'Аудио даярдалып жатат',
    speakingResponse: 'Жооп айтылууда',
    readingAloud: 'Үн менен окуу',
    themeSuggestions: 'Жумуш үстөлү темаларынын сунуштары',
    noMatchingThemes: 'Дал келген темалар жок.',
    themeTryPre: 'Аракет кылыңыз',
    themeTryPost: '.',
    attachLabel: 'Тиркөө',
    files: 'Файлдар…',
    folder: 'Папка…',
    images: 'Сүрөттөр…',
    pasteImage: 'Сүрөттү чапта',
    promptSnippets: 'Промпт үзүндүлөрү…',
    tipPre: 'Кеңеш: жазыңыз',
    tipPost: 'файлдарга текст ичинде шилтеме жасоо үчүн.',
    url: 'URL…',
    wakingProfile: profile => `Ыктыруу ${profile}…`,
    newSessionPlaceholders: [
      'Эмне куруп жатыбыз?',
      'OpenAmer тапшырма бер',
      'Ойлоңузда эмне бар?',
      'Сизге керектин сунуш кылыңыз',
      'Эмне иштеп чыгышыбыз?',
      'Эмне де сураңыз',
      'Макасат менен баштаңыз'
    ],
    followUpPlaceholders: [
      'Жолдоо жөнөтө',
      'Дагы контекст кош',
      'Суранышты тактаңыз',
      'Кийинки эмне?',
      'Улантырыңыз',
      'Алга сураңыз',
      'Өзгөрт же улантыр'
    ],
    queued: count => `${count} Навбатта`,
    queuedPaused: count => `${count} Навбатта — токтотулду`,
    attachments: count => `${count} кошумча${count === 1 ? '' : 's'}`,
    previewLabel: label => `Алдын ала көрүү ${label}`,
    couldNotPreview: label => `${label} алдын ала көрүү мүмкүн эмес`,
    removeAttachment: label => `${label} өчүр`,
    promptLab: {
      title: 'Промпт лабораториясы',
      description: 'Издеңиз, тема боюнча караңыз же өз промптторуңузду сактаңыз.',
      searchPlaceholder: 'Промптторду табуу',
      saved: 'Сакталган промпттор',
      savedEmpty: 'Азырынча сакталган промпт жок',
      topicsTitle: 'Темалар',
      showLess: 'Азыраак көрсөт',
      showMore: 'Көбүрөөк көрсөт',
      filterAll: 'Баары',
      filterCore: 'OpenAmer',
      filterOwn: 'Меники',
      empty: 'Туура келген промпт жок',
      emptyHint: 'Башка тема тандаңыз же издөөнү тазалаңыз.',
      newPrompt: 'Жаңы промпт',
      newPromptTitle: 'Аталыш',
      newPromptBody: 'Промпт тексти [орун толтургучтар] менен',
      savePrompt: 'Промптту сакта',
      cancelPrompt: 'Жокко чыгаруу',
      bookmark: 'Промптту белгилөө',
      unsavePrompt: 'Белгини алып салуу',
      removePrompt: 'Промптту өчүрүү',
      suggestedByCore: 'OpenAmer сунуштаган',
      createdByYou: 'Сиз түзгөн',
      insertHint: 'Промптко басуу аны жазуу талаасына киргизет.',
      topics: {
        analyze: 'Талдоо',
        ask: 'Суроо берүү',
        assist: 'Жардам берүү',
        followUp: 'Толуктоо',
        code: 'Коддоо',
        create: 'Түзүү',
        edit: 'Түзөтүү',
        learn: 'Үйрөнүү',
        optimize: 'Оптималдаштыруу',
        personalize: 'Жекелештирүү',
        prepare: 'Даярдоо',
        troubleshoot: 'Мэселелерди чечүү'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[максат] үчүн AI жардамы менен жүргүзүлгөн талдоону кол менен талдоо менен салыштыруу: күчтүү жактары, көрүүгөн бөгөттөр жана кайсы ыкма кайсы учурда жеңет.',
          title: 'AI менен кол менен талдоону салыштыруу'
        },
        'compare-options': {
          body: '[проект] үчүн [Option A] жана [Option B] артыкчылыктары менен кемчиликтерин бирдей критерийлер боюнча тизмектеп, андан соң себеби менен бирин сунуштоо.',
          title: 'А жана Б варианттарын салыштыруу'
        },
        'compare-history': {
          body: '[проекттер же ыкмалар] [убакыт аралыгында] кантип натыйжа бергенин салыштырып, дагы да колдонулууч сабактарды алып чыгуу.',
          title: 'Өткөн натыйжаларды салыштыруу'
        },
        'summarize-differences': {
          body: '[колдонуу учрагы] үчүн [tool 1] жана [tool 2] ортосундагы негизги айырмачылыктарды таблицада кортуу: мүмкүнчүлүк, нарк, араккет, тобокелдик.',
          title: 'Куралдардын айырмачылыктарын кортуу'
        },
        'root-cause': {
          body: '[симптомду] талдап, негизги себепти кошумча таасидден бөлүү. Ар бир гипотеза үчүн аны жалгандай кыла турган текшерүүнү ата.',
          title: 'Себепти симптомдон бөлүү'
        },
        'measure-claim': {
          body: 'Менин тезисим: [claim]. Аны далилдөөчү же жалгаштырууч так ченөөнү аныктап, андан кийин аны жүргүзүп, санын билдириңиз.',
          title: 'Тезистү ченөөгө айлантуу'
        },
        'clarify-scope': {
          body: '[тапшырманы] ишке ашыруунун алдында, жооптору дизайнды эң көп өзгөртө турган беш суроону мага бериңиз.',
          title: 'Ишке ашыруунун алдында тактоо'
        },
        'challenge-assumptions': {
          body: 'Бул план [area] жөнүндө кандай чаламдерге ээ экенин тизгилеңиз. Кайсылары текшерилген, кайсылары божомол экенин белгилеңиз.',
          title: 'Жашыруун чаламдерди ачыңыз'
        },
        'whats-missing': {
          body: '[goal] деп эсептөү үчүн бул жерде эмне жок? Доказателдер, тесттер, документтер жана каталарды иштеп чыгуу боюнча кемчиликтерди өз-өзүнчө атаңыз.',
          title: 'Эмне дагы жок'
        },
        'decision-record': {
          body: '[decision] үчүн кыска чечим протоколу жазыңыз: контекст, каралган варианттар, тандоо, кесепеттер жана эмне аны кайтара алат.',
          title: 'Чечим протоколу жазыңыз'
        },
        'second-opinion': {
          body: '[plan or code] үчүн ишкөрлүүчү рецензент болуңуз. Ал биринчи кепте кайда бузулуу мүмкүн жана ага каршы эң арзан коргоо эмне?',
          title: 'Экинчи пикир алыңыз'
        },
        'plan-my-day': {
          body: 'Бул проекттеги ачык иштерди таасири боюнча иреттеп, бүгүн мен кылышым керек болгон үчтүнү тандап, ар бирине себебин көрсөтүңүз.',
          title: 'Менин күнүмдү пландаштырыңыз'
        },
        'summarize-thread': {
          body: 'Бул сүйлөшүүнүн кыскача мааниси: кабылданган чечимдер, ачык суроолор жана кийинки кадам. 150 сөздөн ашпасын.',
          title: 'Бул тариптин кыскача мааниси'
        },
        'draft-reply': {
          body: '[message] жоопту менин үнүмдө жазыңыз: кыска, факттуу, толук сөзсүз. Алардан дагы бир нерсени алышым керек экенин атаңыз.',
          title: 'Жооп жазыңыз'
        },
        checklist: {
          body: '[goal] тартиптеги текшерүү кадамы бар тизгиге айлантырыңыз, ошондо далилсиз эч нерсе бүттү деп белгиленбейт.',
          title: 'Бул тизгеке айлантырыңыз'
        },
        'meeting-notes': {
          body: 'Бул эскертмелерди жоопту жана кийинки кадамы бар иш тапшырмаларга айлантырып, дагы чечилбеген нерселерди тизгилеңиз.',
          title: 'Эскертмелерден иш тапшырмаларга'
        },
        'resume-work': {
          body: 'Бул проекттин учурдагы абалын окуп, кайда токтогонбузду, эмне текшерилген жана бир гана кийинки кадамды так айтыңыз.',
          title: 'Токтогон жерден улантыңыз'
        },
        'find-open-todos': {
          body: 'Бул проектте TODO, FIXME жана жарым бүткөн код жолдорун издеп, калдырылса коркунучтуулугу боюнча иреттеңиз.',
          title: 'Аягы жетпеген иштерди табыңыз'
        },
        'recap-session': {
          body: '[topic] боюнча акыркы сессиянын кыскача мааниси: дискте эмне өзгөргөн, эмне гана айтылган жана эмнеге дагы далил керек.',
          title: 'Акыркы сессиянын кыскача мааниси'
        },
        'catch-up-changes': {
          body: 'Бул репозиторийде [date or commit] бери кандай өзгөрүүлөр болгонун көрсөтүп, жүгүртүү өзгөрүүлөрүн рефакторинг жана форматтоодон бөлүңүз.',
          title: 'Өзгөрүүлөр менен таанышуу'
        },
        'restore-context': {
          body: 'Репозиторий жана жазуулар боюнча [task] үчүн контекстимди кайра куруу: эмне кылат, кантип тесттелет жана кайда көбүнчө бузулат.',
          title: 'Контекстимди калыбына келтирүү'
        },
        'code-review': {
          body: 'Учурдагы өзгөрүүнү регрессияларга, түшүп калган чектик учурларга жана жетишпеген тесттерге текшерүү. Табылгандарды олуттуулугу боюнча, файл жана сап менен билдирүү.',
          title: 'Кодду текшерүү'
        },
        'implementation-plan': {
          body: 'Кодго тийүүдөн мурун кыска ишке ашыруу планын жаз: файлдар, өзгөрүүлөрдүн тартиби, тобокелдиктер жана ар бир кадам кантип текшерилет.',
          title: 'Ишке ашыруу планы'
        },
        'explain-this': {
          body: 'Бул кантип иштешин түшүндүр жана негизги файлдарды көрсөт: кирүү чекити, маалымат агымы жана көзгө байкалбаган бөлүгү.',
          title: 'Бул кодду түшүндүр'
        },
        'write-tests': {
          body: 'Бул өзгөрүүгө жетишпеген тесттерди жаз, анын ичинде оңдоодон мурун иштебей турган тестти. Аларды иштетип, жыйынтыгын көрсөт.',
          title: 'Жетишпеген тесттерди жаз'
        },
        'find-bug': {
          body: '[symptom] эмне үчүн болорун тап. Бир убакта бир божомол түзүп, аны өлчөө менен далилде же жок кыл, ошондон кийин гана кодду өзгөрт.',
          title: 'Катаны тап'
        },
        'tighten-diff': {
          body: 'Бул өзгөрүүнү маселени чечүүчү эң кичине диффке чейин кыскарт. Эмнени жана эмне үчүн киргизбей каларыңды тизмеле.',
          title: 'Диффти кичине карма'
        },
        'scaffold-feature': {
          body: '[feature] толук каркасын түз: маалымат модели, кирүү чекити, тесттер жана документтер. Түзгөн ар бир файлдын атын жаз.',
          title: 'Функциянын каркасын түзүү'
        },
        'write-readme': {
          body: 'Бул долбоор үчүн README жаз: эмне кылат, кантип иштетүү керек, иштешин кантип текшерүү жана белгилүү чектөөлөр.',
          title: 'README жаз'
        },
        'api-endpoint': {
          body: '[resource] үчүн эндпоинт кош: маршрут, валидация, ката учурлары жана ар бир учурга тест. Учурдагы үлгүлөргө ээрчи.',
          title: 'Эндпоинт кош'
        },
        'ui-component': {
          body: '[component] учурдагы примитивдер менен куру: жүктөлүү, бош, ката жана толук абалдар, ошондой эле клавиатура аркылуу жетүү.',
          title: 'Интерфейс компонентин куру'
        },
        'sample-data': {
          body: '[entity] үчүн реалдуу үлгү маалымат түз: интерфейс туруштук бериши керек чектик учурларды ачып берген 20 сап.',
          title: 'Үлгү маалымат түзүү'
        },
        'rename-across': {
          body: '[old name]ди [new name] деп өткөрмөлөп, аны колдонулган бардык жерде, сыноолор, документтер жана конфигурация кошулган, өзгөртүүдөн мурун тизмекти көрсөт.',
          title: 'Код базасы боюнча өткөрмөлөш'
        },
        'extract-function': {
          body: '[block]ды аты бар функцияга чыгаруу, сыноо менен. Жүгүмдү өзгөртпөй, аттын туура экенин түшүндүр.',
          title: 'Функция чыгаруу'
        },
        'migrate-api': {
          body: '[call site]ди [new API]ге көчүрүү. Жүгүмдөгү ар башка айырмачылыктарды тизмелеп, ар бирин сыноо менен камты.',
          title: 'Жаңы APIге көчүрүү'
        },
        'update-deps': {
          body: '[dependency]ди эң жаңы шайкештуү версияга жаңыртуу, текшерүүлөрдү иштетип, эмне бузулганын аны оңдогон diff менен билдирүү.',
          title: 'Көз карандылыктарды жаңыртуу'
        },
        'format-pass': {
          body: '[path] боюнча форматтоочуну айкын коммит катарында иштетиүү, ошондо кийинки чыныгы өзгөртүү оңой окулуу үчүн. Diffтин форматтоо гана экенин далилде.',
          title: 'Форматтоо гана'
        },
        'tour-codebase': {
          body: 'Бул код базасын мага окуу экскурсиясы менен тааныштыр: аны көпчөлүк түшүндүргөн беш файл, туура тартипте, ар бирине бир сөйлөм.',
          title: 'Код базасын көрүү'
        },
        'teach-concept': {
          body: '[related thing] жөнүндө менин билген нерсесинен баштап [concept] үгүн мага үйрет, бир иштелген мисал жана бир тузак менен.',
          title: 'Түшүнүк үгүн үйретүү'
        },
        'trace-dataflow': {
          body: '[value]ни системге кирген жерден сакталып, көрсөтүлгөн жерге чейин кадамоо. Ар бир кадамды файл жана функция менен ата.',
          title: 'Маалымат агымын кадамоо'
        },
        'quiz-me': {
          body: '[topic] боюнча мага беш суроо бер, алар кыйындашып барганда, анан мен билбегендерди түшүндүр.',
          title: 'Мага суроо берүү'
        },
        'reading-list': {
          body: '[topic] боюнча мага кыска окуу тизмесин бер: биринчи баштап негизги булактар, ар бири үчүн эмнеге жооп берет жана эмнеге жооп бербейт.',
          title: 'Окуу тизмесин тандоо'
        },
        'profile-hotpath': {
          body: '[path or function]ди профилдеп, эң чоң үч чыгымды сандар менен ата. Өлчөө кайталанганга чейин эч нерсени өзгөртпө.',
          title: 'Ысык жолду профилдөө'
        },
        'reduce-tokens': {
          body: '[prompt or request]нин токен чыгымын жоопту өзгөрткөн бөлүктөрдү жоготпостон, жарымга кыскартуу. Мурунку жана кийинки абалды көрсөт.',
          title: 'Токен чыгымын азайтуу'
        },
        'cache-plan': {
          body: '[call] үчүн кэшти долбоо: ачкыч, жараксыздандыруу, эскирип калуу коркунучу жана эски окуу мүмкүн эмес экенин далилдейт сыноо.',
          title: 'Кэш кош'
        },
        'query-tuning': {
          body: '[Суроону] тездет жана планды мурун жана кийин көрсөт. Эгер план өзгөрбөсө, ошондой деп айт да токто.',
          title: 'Суроону жөндө'
        },
        'bundle-size': {
          body: '[Пакеттин] [өлчөмгө] чоңоюшунун себебин түшүндүр жана жүрүм-турумун өзгөртпөй аны алып сал. Өлчөм айырмасын далилде.',
          title: 'Пакетти кичирейт'
        },
        'set-tone': {
          body: 'Мындан ары [үн менен, мисалы, кескин жана кыска] жооп бер. Код жана коммиттер англис тилинде калсын.',
          title: 'Үндү орнот'
        },
        'set-format': {
          body: 'Жоопту натыйжа менен башта, анан эң көп үч колдоочу сап. Кирүү сөз жок, аягында корутунду жок.',
          title: 'Жооп форматын орнот'
        },
        'define-boundaries': {
          body: 'Бул долбоор үчүн бул эрежелерди эсте: дайыма [муну кыл], эч качан [муну кылба]. Кайра сурабай колдон.',
          title: 'Эмнени кылуу жана кылбоону аныкта'
        },
        'remember-context': {
          body: 'Муну туруктуу контекст катары сакта: [факт]. Келечектеги сессияларда сурабай колдон.',
          title: 'Бул контекстти эсте'
        },
        'explain-my-style': {
          body: 'Акыркы билдирүүлөрүмдү оку жана иштөө стилимди беш пункт менен сүрөттө, анан ага ылайыкташуу үчүн эмнени өзгөртүшүң керектигин айт.',
          title: 'Стилимди оку'
        },
        'release-checklist': {
          body: '[Версия] үчүн чыгаруу текшерүү тизмесин жаз: эмне текшерилет, эмне чыгат, эмне жарыяланат жана артка кайтаруу триггери.',
          title: 'Чыгаруу текшерүү тизмеси'
        },
        'migration-plan': {
          body: '[Өзгөртүү] үчүн көчүрүү планын жаз: кадамдардын тартиби, эмне эки жолу коопсуз иштейт жана ар бир этапты кантип текшерүү керек.',
          title: 'Көчүрүү планы'
        },
        'test-plan': {
          body: '[Функция] үчүн тест планын жаз: маанилүү учурлар, ар бирине бир тест жана кайсынысын биринчи жазар эдин.',
          title: 'Тест планы'
        },
        'risk-register': {
          body: '[Пландын] тобокелдиктерин ыктымалдуулугу, таасири жана ар бири үчүн эң арзан эрте белгиси менен тизмеле.',
          title: 'Тобокелдиктер реестри'
        },
        'rollback-plan': {
          body: '[Өзгөртүү] үчүн артка кайтаруу планын жаз: так кайтуу кадамдары, кандай маалымат сакталышы керек жана артка кайтаруу иштегенин кантип далилдөө керек.',
          title: 'Артка кайтаруу планы'
        },
        'debug-repro': {
          body: '[bug] үчүн эң кичине репродукцияны түз жана анын иштебей жатканын көрсөт. Репро ишенимдүү болмокчу, оңдоо жок.',
          title: 'Репродукцияны түз'
        },
        'read-stacktrace': {
          body: 'Бул стек-трейсти оку, бизге таандык биринчи кадрды ата жана ошол учурда код кандай абалда болгонун айт.',
          title: 'Стек-трейсти оку'
        },
        'flaky-test': {
          body: '[test] эмне үчүн туруксуз экенин аныкта: убакытпы, жалпы абалбы же чөйрөбү? Далилдерди билдир, анан себебин оңдо.',
          title: 'Туруксуз тестти багындыр'
        },
        'env-diff': {
          body: '[thing] иштеген чөйрөнү иштебей жаткан чөйрө менен салыштыр: версиялар, жолдор, чөйрө өзгөрмөлөрү, уруксаттар.',
          title: 'Чөйрөлөрдү салыштыр'
        },
        'recover-state': {
          body: 'Бул абал бузулган: [symptom]. Эмне бүтүн калганын аныкта, камдыкка көчүр, анан текшерилүүчү бир кадам менен оңдо.',
          title: 'Бузулган абалды калыбына келтир'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенттер',
    running: 'Иштеп жатат',
    stop: 'Токтотуу',
    dismiss: 'Жабуу',
    coding: {
      title: 'Ишчи дарак',
      noBranch: 'Тармак жок',
      detached: 'Ажыратылган',
      clean: 'Тазалоо',
      review: 'Карап чыгуу',
      close: 'Жабуу',
      openChanges: 'Өзгөртүүлөрдү ачуу',
      openFile: 'Файлды ачуу',
      stage: 'Индекске кошуу',
      unstage: 'Индекстен алуу',
      stageAll: 'Баарын индекске кошуу',
      viewAsTree: 'Дарак түрүндө көрүү',
      viewAsList: 'Тизме түрүндө көрүү',
      revert: 'Кайтаруу',
      revertAll: 'Баарын кайтаруу',
      revertConfirm:
        'Бул файлдагы өзгөртүүлөрдү жокко чыгарып, commit кылынган абалга кайтарасызбы? Муну артка кайтаруу мүмкүн эмес.',
      revertAllConfirm:
        'Бардык өзгөртүүлөрдү жокко чыгарып, файлдарды commit кылынган абалга кайтарасызбы? Муну артка кайтаруу мүмкүн эмес.',
      staged: 'Индекске кошулган',
      noChanges: 'Өзгөртүүлөр жок',
      notRepo: 'Git репозиторийи эмес',
      noDiff: 'Көрсөтүү үчүн айырма жок',
      scopeUncommitted: 'Commit кылынбаган',
      scopeBranch: 'Тармак',
      scopeLastTurn: 'Акыркы кезек',
      commit: 'Коммит',
      commitAndPush: 'Коммит жана Push',
      generateCommitMessage: 'Коммит билдирүүсүн түзүү',
      stopGenerating: 'Түзүүнү токтотуу',
      createPr: 'PR түзүү',
      openPr: 'PR ачуу',
      ghMissing: 'PR ачуу үчүн GitHub CLI (gh) орнотуп, кириңиз',
      agentShip: 'OpenAmerден PR ачууну сураңыз',
      agentShipPrompt:
        'Учурдагы өзгөртүүлөрдү карап чыгып, аларды так conventional-commit билдирүүсү менен коммиттеп, бутакты push кылып, pull request ачыңыз.',
      newBranch: 'Жаңы бутак',
      worktrees: 'Жумушчу дарактар',
      commitPlaceholder: 'Билдирүү (âŒ˜â†µ менен тастыктоо)',
      changed: count => `${count} өзгөрдү`,
      ahead: count => `${count} алдында`,
      behind: count => `${count} артында`,
      branchOffFrom: base => `Жаңы тармак ${base} дан`,
      switchTo: branch => `${branch} га өт`,
      switchFailed: branch => `${branch}ге өтө алмадым`
    },
    background: count => `${count} Фон`,
    subagents: count => `${count} Суб-агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Тапшырмалар ${done}/${total}`,
    exit: code => `чыгуу ${code}`
  },
  updates: {
    stages: {
      idle: 'Даярдалып жатат…',
      prepare: 'Даярдалып жатат…',
      fetch: 'Жүктөлүп жатат…',
      pull: 'Аз калды…',
      pydeps: 'Аяктап жатат…',
      update: 'OpenAmer жаңыртылып жатат…',
      rebuild: 'Десктоп колдонмосу кайра курулуп жатат…',
      restart: 'OpenAmer кайра ишке түшүп жатат…',
      done: 'Жаңыртуу аяктады',
      manual: 'Терминалдан жаңыртыңыз',
      guiSkew: 'Десктоп колдонмосун жаңыртыңыз',
      error: 'Жаңыртуу токтотулду'
    },
    checking: 'Жаңыртуулар изделүүдө…',
    checkFailedTitle: 'Жаңыртууларды текшерүү мүмкүн болбоду',
    tryAgain: 'Кайра аракет кылыңыз',
    notAvailableTitle: 'Жаңыртуу жеткиликсиз',
    unsupportedMessage: 'OpenAmerдин бул версиясы колдонмонун ичинен өзүн жаңырта албайт.',
    connectionRetry: 'Байланышыңызды текшерип, кайра аракет кылыңыз.',
    latestBody: 'Сиз эң акыркы версияны колдонуп жатасыз.',
    latestBodyBackend: 'Backend эң акыркы версияда иштеп жатат.',
    allSetTitle: 'Баары даяр',
    availableTitle: 'Жаңы жаңыртуу бар',
    availableBody: 'OpenAmerдин жаңы версиясы орнотууга даяр.',
    availableTitleBackend: 'Backend жаңыртуусу жеткиликтүү',
    availableBodyBackend: "Туташкан OpenAmer backend'инин жаңыраак версиясы орнотууга даяр.",
    availableBodyNoChangelog: 'Жаңыраак версия даяр. Бул орнотуу түрү үчүн чыгарылыш эскертүүлөрү жеткиликсиз.',
    updateNow: 'Азыр жаңыртыңыз',
    maybeLater: 'Кийинчерээк',
    manualTitle: 'Терминалыңыздан жаңыртыңыз',
    manualBody:
      'Сиз OpenAmerди буйрук сабынан орнотконсуз, ошондуктан жаңыртуулар да ошол жерден иштейт. Муну терминалыңызга чаптаңыз:',
    manualPickedUp: 'OpenAmer кийинки жолу ачканда жаңы версияны алат.',
    guiSkewTitle: 'Десктоп колдонмосун жаңыртыңыз',
    guiSkewBody:
      'Бэкенд жаңыртылды, бирок бул десктоп колдонмо пакети өзгөргөн жок. Дал келтирүү үчүн OpenAmer десктоп колдонмосун (AppImage / .deb / .rpm) жаңыртыңыз же кайра орнотуңуз.',
    copy: 'Көчүрүү',
    copied: 'Көчүрүлдү',
    done: 'Бүттү',
    applyingBody:
      'OpenAmer жаңырткычы өзүнүн терезесинде иштейт жана бүткөндө OpenAmerди автоматтык түрдө кайра ачат. Жаңыртуу учурунда OpenAmerди өзүңүз кайра ачпаңыз.',
    applyingBodyBackend:
      'Алыскы бэкенд жаңыртууну орнотуп жатат жана кайра иштетилет. OpenAmer кайра иштегенде автоматтык түрдө туташат.',
    applyingClose: 'Бул терезе жаңыртуу жүрүп жатканда жабылат, андан кийин OpenAmer өзү кайра ачылат.',
    errorTitle: 'Жаңыртуу бүткөн жок',
    errorBody: 'Кам жок — эч нерсе жоголгон жок. Азыр кайра аракет кыла аласыз.',
    notNow: 'Азыр эмес',
    applyStatus: {
      preparing: 'Бэкенд жаңыртылып жатат…',
      pulling: 'Бэкенд жаңыртылууда…',
      restarting: 'Бэкенд жаңыртууну жүктөө үчүн кайра иштетилүүдө…',
      notAvailable: 'Бул бэкенд үчүн жаңыртуу жеткиликсиз.',
      failed: 'Бэкенд жаңыртуусу ишке ашкан жок.',
      noReturn: 'Бэкенд кайра онлайн болгон жок. Жаңыртуу аяктабаган болушу мүмкүн — бэкенд хостун текшериңиз.'
    },
    appErrors: {
      updateLocked:
        'Жаңыртуу токтотулду: башка OpenAmer терезеси же openamer иштеп жаткан терминал бул орнотууну кармап турат. Аны жаап, кайталаңыз.',
      updateFailed: 'Жаңыртуу аяктаган жок. Кабатыр болбоңуз — эч нерсе жоголгон жок. Азыр кайталап көрсөңүз болот.'
    },
    moreChanges: count => `+ ${count} дагы өзгертүү${count === 1 ? '' : 's'} кошулду.`
  },
  install: {
    installLocalDesc: 'OpenAmerди жүктөп, Python чөйрөсүн түзүп, backendди ушул компьютерде иштетиңиз.',
    localStartUnavailable: 'Жергиликтүү орнотуу башталбады. OpenAmer Desktop ишин кайра баштап, дагы аракет кылыңыз.',
    remoteSetupTitle: 'Бар OpenAmerге туташуу',
    remoteSetupDesc:
      'Шлюздун URL дарегин киргизиңиз. OpenAmer Desktop токен же браузер аркылуу кирүү керекпи экенин аныктайт.',
    remoteUrlTitle: 'Шлюздун URL дареги',
    remoteUrlDesc: 'OpenAmer шлюзунун негизги URL дарегин колдонуңуз; алыскы болсо https:// кошуңуз.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Шлюздун аутентификациясы аныкталууда...',
    probeError: 'Ошол OpenAmer шлюзуна жетүү мүмкүн болбоду.',
    identityProvider: 'сиздин идентификация провайдериңиз',
    authTitle: 'Аутентификация',
    authSignedIn: 'Браузер аркылуу кирүү аяктады.',
    connected: 'Туташты',
    signIn: 'Кирүү',
    enterUrlFirst: 'Алгач шлюздун URL дарегин киргизиңиз.',
    signInIncomplete: 'Аутентификация аяктай электе кирүү терезеси жабылды.',
    tokenTitle: 'Сессия токени',
    tokenDesc: 'Алыскы шлюздун .env файлындагы сессия токенин чаптаңыз.',
    pasteSessionToken: 'Сессия токенин чаптаңыз',
    incompleteSignInTest: 'Бул OAuth менен корголгон шлюзду сыноодон мурун кириңиз.',
    stageStates: {
      pending: 'Күтүүдө',
      running: 'Орнотулуп жатат',
      succeeded: 'Бүттү',
      skipped: 'Өткөрүп жиберилди',
      failed: 'Ийгиликсиз'
    },
    oneTimeTitle: 'OpenAmer бир жолку орнотууну талап кылат',
    installCommand: 'Орнотуу буйругу',
    copyCommand: 'Буйрукту көчүрүү',
    viewDocs: 'Орнотуу документтерин көрүү',
    installTo: 'Мына жерге орнотулат',
    retryAfterRun: 'Мен аны иштеттим -- кайталаңыз',
    setupChoiceTitle: "OpenAmer Desktop'ти жөндөө",
    setupChoiceDesc:
      "Бул колдонмону сиз иштетип жаткан OpenAmer шлюзуна туташтырыңыз же OpenAmer'ди бул компьютерге локалдуу орнотуңуз.",
    connectExistingTitle: "Бар болгон OpenAmer'ге туташуу",
    connectExistingShort: 'Бар болгонун туташтыруу',
    connectExistingDesc:
      'Сессиялык токен же браузер аркылуу кирүү менен алыскы бэкендди колдонуңуз. Локалдык орнотуу башталбайт.',
    installLocalTitle: "OpenAmer'ди локалдуу орнотуу",
    incompleteTokenTest: 'Бул шлюзди текшерүүдөн мурун сессиялык токенди киргизиңиз.',
    testConnection: 'Байланышты текшерүү',
    applyRemote: 'Колдонуу жана кайра туташуу',
    backToSetup: 'Артка',
    failedTitle: 'Орнотуу ишке ашкан жок',
    settingUpTitle: 'OpenAmer Agent жөндөлүүдө',
    finishingTitle: 'Аяктап жатат',
    failedDesc:
      "Орнотуу кадамдарынын бири ишке ашкан жок. Windows'то бул башка OpenAmer CLI же десктоп көчүрмөсү иштеп жатса болушу мүмкүн. Иштеп жаткан OpenAmer көчүрмөлөрүнүн баарын токтотуңуз, анан кайра аракет кылыңыз. Толук транскрипт үчүн төмөнкү деталдарды же десктоп журналын текшериңиз.",
    activeDesc:
      'Бул бир жолку жөндөө. OpenAmer орнотуучусу көз карандылыктарды жүктөп, компьютериңизди жөндөп жатат. Кийинки иштетүүлөр бул кадамды өткөрүп кетишет.',
    fetchingManifest: 'Орнотуучунун манифести алынууда...',
    error: 'Ката',
    hideOutput: 'Орнотуучунун чыгышын жашыруу',
    showOutput: 'Орнотуучунун чыгышын көрсөтүү',
    noOutput: 'Азырынча чыгыш жок.',
    cancelling: 'Жокко чыгарылууда...',
    cancelInstall: 'Орнотууну жокко чыгаруу',
    transcriptSaved: 'Толук транскрипт бул жерге сакталды:',
    copiedOutput: 'Көчүрүлдү!',
    copyOutput: 'Чыгышты көчүрүү',
    reloadRetry: 'Кайра жүктөө жана кайра аракет кылуу',
    unsupportedDesc: platform =>
      `Автоматташтырылган биринчи ишетүү орнотуусу ${platform}де дагы жок. Терминалды ачып, төмөнкү буйрукту иштетиңиз, кийин бул колдонмону кайра иштетиңиз. Кийинки ишетүүлөр бул кадаманды өткөзөбөйт.`,
    authNeedsOauth: provider => `Бул шлюзду сыноо алдында ${provider} менен кириңиз.`,
    signInWith: provider => `${provider} менен кириңиз`,
    testSucceeded: (baseUrl, version) => `Кошулуу ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} / ${total} кадам аяктады`,
    currentStage: stage => ` -- азыр: ${stage}`,
    lines: count => `${count} сап${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer Agent менен жөндөөнү баштайлы',
    headerDesc: 'Сүйлөшүүнү баштоо үчүн модель провайдерин туташтырыңыз. Көпчүлүк опциялар бир басууда.',
    preparingInstall: 'OpenAmer орнотууну бүтүрүүдө. Биринчи жолу иштеткенде бул адатта бир мүнөттөн аз убакыт алат.',
    starting: 'OpenAmer башталууда…',
    lookingUpProviders: 'Провайдерлер изделүүдө...',
    collapse: 'Жыйноо',
    otherProviders: 'Башка провайдерлер',
    haveApiKey: 'Менде API ачкычы бар',
    chooseLater: 'Провайдерди кийин тандайм',
    recommended: 'Сунушталган',
    connected: 'Туташтырылды',
    featuredPitch: 'Бир жазылуу, 300+ алдыңкы модел — OpenAmer иштетүүнүн сунушталган жолу',
    fireworksPitch: 'Түз модель API — Fireworks хосттогон алдыңкы моделдер',
    openRouterPitch: 'Бир ачкыч, жүздөгөн модел — жакшы демейки тандоо',
    apiKeyOptions: {
      fireworks: {
        short: 'Түз модель API',
        description: 'Fireworks AI хосттогон моделдерге түз кирүү.'
      },
      openrouter: {
        short: 'бир ачкыч, көп модел',
        description: 'Бир ачкычтын артында жүздөгөн моделди хосттойт. Жаңы орнотуулар үчүн жакшы демейки.'
      },
      openai: {
        short: 'GPT класстагы моделдер',
        description: 'OpenAI моделдерине түз кирүү.'
      },
      gemini: {
        short: 'Gemini моделдери',
        description: 'Google Gemini моделдерине түз кирүү.'
      },
      xai: {
        short: 'Grok моделдери',
        description: 'xAI Grok моделдерине түз кирүү.'
      },
      local: {
        short: 'өзүңүз хосттогон',
        description:
          "OpenAmerди жергиликтүү же өзүңүз хосттогон OpenAI менен шайкеш endpoint'ке багыттаңыз (vLLM, llama.cpp, Ollama ж.б.)."
      }
    },
    backToSignIn: 'Кирүүгө кайтуу',
    getKey: 'Ачкыч алуу',
    replaceCurrent: 'Учурдагы маанини алмаштыруу',
    pasteApiKey: 'API ачкычын чаптоо',
    localApiKeyPlaceholder: "API ачкычы (милдеттүү эмес — endpoint'иңиз талап кылса гана)",
    couldNotSave: 'Креденциалды сактай албадык.',
    connecting: 'Туташууда',
    update: 'Жаңыртуу',
    flowSubtitles: {
      pkce: 'Кирүү үчүн браузериңизди ачат, анан ушул жерден улантат',
      device_code: 'Браузериңизде текшерүү баракчасын ачат — OpenAmer автоматтык түрдө туташат',
      external: 'Терминалыңызда бир жолу кириңиз, анан чатка кайтыңыз'
    },
    signInFailed: 'Кирүү ишке ашкан жок. Кайра аракет кылыңыз.',
    pickDifferentProvider: 'Башка провайдерди тандаңыз',
    authorizeThere: 'OpenAmerди ошол жерде авторизациялаңыз.',
    copyAuthCode: 'Авторизация кодун көчүрүп, төмөнкү талаага жабыштырыңыз.',
    pasteAuthCode: 'Авторизация кодун жабыштыруу',
    reopenAuthPage: 'Авторизация баракчасын кайра ачуу',
    reopenSignInPage: 'Кирүү баракчасын кайра ачуу',
    waitingAuthorize: 'Авторизацияңызды күтүп жатабыз...',
    signedIn: 'Кирдим',
    reopenVerification: 'Текшерүү баракчасын кайра ачуу',
    copy: 'Көчүрүү',
    defaultModel: 'Демейки модель',
    freeTier: 'Акысыз тариф',
    free: 'Акысыз',
    change: 'Өзгөртүү',
    startChatting: 'Баштоо',
    pro: 'Про',
    startingSignIn: provider => `${provider} үчүн кирүү башталыды...`,
    verifyingCode: provider => `Кодуңуз ${provider} менен текшерилүүдө...`,
    connectedProvider: provider => `${provider} байланышты`,
    connectedPicking: provider => `${provider} байланышты. Демейткүү модель тандалып жатат...`,
    signInWith: provider => `${provider} менен кириңиз`,
    openedBrowser: provider => `${provider} браузериңизде ачылды.`,
    autoBrowser: provider =>
      `${provider} браузериңизде ачылды. Ош жерде OpenAmerге укус бериңиз — автоматтык түз менен байланышасыз, эч нерсени көчүрүү же чаптоо керек эмес.`,
    externalPending: provider =>
      `${provider} өз CLI аркылуу кириңиз. Бул буйрукту терминалда иштетиңиз, кийин кайтып, «Мен кирип алдым» деп тандаңыз:`,
    deviceCodeOpened: provider => `${provider} браузериңизде ачылды. Бул кодду ош жерде киргизиңиз:`,
    price: (input, output) => `Mtok боюнча ${input} кирди / ${output} чыкты`,
    docs: provider => `${provider} документтери`
  },
  modelPicker: {
    loadFailed: 'Моделдер жүктөлбөдү',
    noAuthenticatedProviders: 'Аутентификацияланган провайдерлер жок.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделдери үчүн акы төлөнүүчү OpenAmer жазылуусу керек.',
    free: 'Акысыз',
    freeTier: 'Акысыз деңгээл',
    priceTitle: 'Кирүү / Чыгуу баасы миллион токен үчүн',
    wasPrice: 'болгон',
    title: 'Моделди алмаштыруу',
    current: 'учурдагы:',
    unknown: '(белгисиз)',
    search: 'Провайдерлерди жана моделдерди чыпкалоо...',
    noModels: 'Моделдер табылган жок.',
    addProvider: 'Провайдер кошуу'
  },
  modelVisibility: {
    title: 'Моделдер',
    search: 'Моделдерди издөө',
    noAuthenticatedProviders: 'Аутентификацияланган провайдерлер жок.',
    addProvider: 'Провайдер кошуу…'
  },
  shell: {
    windowControls: 'Терезе башкаруулары',
    paneControls: 'Панель башкаруулары',
    appControls: 'Колдонмо башкаруулары',
    modelMenu: {
      search: 'Моделдерди издөө',
      noModels: 'Моделдер табылган жок',
      editModels: 'Моделдерди түзөтүү…',
      refreshModels: 'Моделдерди жаңыртуу',
      fast: 'Тез'
    },
    modelOptions: {
      noOptions: 'Бул модель үчүн опциялар жок',
      options: 'Опциялар',
      thinking: 'Ойлонуу',
      fast: 'Тез',
      effort: 'Аракет',
      minimal: 'Минималдуу',
      low: 'Төмөн',
      medium: 'Орточо',
      high: 'Жогору',
      xhigh: 'Өтө жогору',
      max: 'Максимум',
      ultra: 'Ультра',
      updateFailed: 'Модель опциясын жаңыртуу ишке ашпады',
      fastFailed: 'Тез режимди жаңыртуу ишке ашпады'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Туташтырылды',
      connecting: 'Туташтырылууда',
      offline: 'Оффлайн',
      inferenceReady: 'Инференс даяр',
      inferenceNotReady: 'Инференс даяр эмес',
      checkingInference: 'Инференс текшерилүүдө',
      disconnected: 'Ажыратылган',
      openSystem: 'Система панелин ачуу',
      recentActivity: 'Акыркы аракеттер',
      viewAllLogs: 'Бардык журналдарды көрүү →',
      messagingPlatforms: 'Билдирүү платформалары',
      connection: label => `Байланыш: ${label}`
    },
    approvalMode: {
      title: 'Бекитүү режими',
      manual: 'Кол менен',
      manualDescription: 'Бекитүүнү талап кылган аракеттердин алдында сура',
      smart: 'Акылдуу',
      smartDescription: 'Аракеттерди автоматтык баалап, керек болгондо сура',
      off: 'Өчүк',
      offDescription: 'Бекитүү суроолорусуз иштетүү',
      ariaLabel: mode => `Укус беруу режими: ${mode}`
    },
    statusbar: {
      unknown: 'белгисиз',
      restart: 'кайра баштоо',
      update: 'жаңыртуу',
      updateInProgress: 'Жаңыртуу жүрүп жатат',
      closeCommandCenter: 'Командалык борборду жабуу',
      openCommandCenter: 'Командалык борборду ачуу',
      showTerminal: 'Терминалды көрсөтүү',
      hideTerminal: 'Терминалды жашыруу',
      gateway: 'Шлюз',
      gatewayReady: 'даяр',
      gatewayNeedsSetup: 'жөндөө керек',
      gatewayChecking: 'текшерүүдө',
      gatewayConnecting: 'туташууда',
      gatewayOffline: 'оффлайн',
      gatewayRestarting: 'кайра башталууда…',
      gatewayTitle: 'OpenAmer инференс шлюзунун абалы',
      agents: 'Агенттер',
      closeAgents: 'Агенттерди жабуу',
      openAgents: 'Агенттерди ачуу',
      cron: 'Крон',
      openCron: 'Крон тапшырмаларын ачуу',
      webhooks: 'Вебхуктар',
      openWebhooks: 'Вебхуктарды ачуу',
      starmap: 'Эстутум графы',
      openStarmap: 'Эстутум графын ачуу',
      turnRunning: 'Иштеп жатат',
      currentTurnElapsed: 'Учурдагы кезектин өткөн убактысы',
      openModelPicker: 'Модель тандагычты ачуу',
      modelPinned: 'сиз тарабынан бекитилген; жаңы чаттар Орнотуулардагы демейкинин ордуна ушуну колдонот',
      contextUsage: 'Контекст колдонулушу',
      contextUsagePanel: {
        categories: {
          conversation: 'Сүйлөшүү',
          system_prompt: 'Системалык промпт',
          tool_definitions: 'Курал аныктамалары',
          memory: 'Эстутум',
          rules: 'Эрежелер',
          skills: 'Көндүмдөр',
          subagent_definitions: 'Субагент аныктамалары',
          mcp: 'MCP'
        },
        empty: 'Контекст маалыматтары азырынча жок',
        loading: 'Бөлүштүрүү жүктөлүүдө…',
        title: 'Контекстти колдонуу',
        percentFull: percent => `${percent}% Толук`,
        tokenSummary: (used, max) => `${used} / ${max} Токен`
      },
      openContextUsage: 'Контекст колдонуу бөлүштүрүүсүн ач',
      session: 'Сессия',
      runtimeSessionElapsed: 'Иштөө сессиясынын өткөн убактысы',
      yoloOn:
        'YOLO күйгүзүлгөн — коркунучтуу буйруктар автоматтык бекитилет. Өчүрүү үчүн басыңыз. Shift+click аны глобалдык түрдө күйгүзүп-өчүрөт.',
      yoloOff:
        'YOLO өчүк — коркунучтуу буйруктарды автоматтык бекитүү үчүн басыңыз. Shift+click аны глобалдык түрдө күйгүзүп-өчүрөт.',
      modelNone: 'жок',
      noModel: 'модель жок',
      switchModel: 'Моделди алмаштыруу',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} ${branch} артта калды`,
      desktopVersion: version => `OpenAmer Десктоп v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Алыс: ${host}`,
      connectionCloud: host => `Булут: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud'га ${host} да байланышты · башкаруу үчүн басыңыз`,
      connectionSshTooltip: host => `SSH аркылуу ${host} менен байланышты · башкаруу үчүн басыңыз`,
      connectionRemoteTooltip: host => `Алыс бэкенд ${host} менен байланышты · башкаруу үчүн басыңыз`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `бутак ${branch}`,
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} ишке кирмеди`,
      running: count => `${count} иштеп жатат`,
      modelTitle: (provider, model) => `Модель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Оң каптал панели',
    panelsAria: 'Оң каптал панелдери',
    files: 'Файл системасы',
    terminal: 'Терминал',
    noFolderSelected: 'Папка тандалган жок',
    changeCwdTitle: 'Иштөө каталогун өзгөртүү',
    remotePickerTitle: 'Алыскы папканы тандоо',
    remotePickerDescription: "Туташкан backend'деги папкаларды карап чыгуу.",
    remotePickerSelect: 'Папканы тандоо',
    openFolder: 'Папканы ачуу',
    refreshTree: 'Даракты жаңыртуу',
    collapseAll: 'Бардык папкаларды жыйноо',
    previewUnavailable: 'Алдын ала көрүү жеткиликсиз',
    noProjectTitle: 'Долбоор жок',
    noProjectBody: 'Файлдарын серептөө жана өзгөрүүлөрдү карап чыгуу үчүн долбоорду ачыңыз.',
    noProjectOpen: 'Ачылган долбоор жок',
    noDiffs: 'Айырмалар жок',
    unreadableTitle: 'Окулбайт',
    emptyTitle: 'Бош',
    emptyBody: 'Бул папка бош.',
    treeErrorTitle: 'Дарак катасы',
    treeErrorBody: 'Файл дарагы бул папканы көрсөтүүдө катага учурады.',
    tryAgain: 'Кайра аракет кылуу',
    loadingTree: 'Файл дарагы жүктөлүүдө',
    loadingFiles: 'Файлдар жүктөлүүдө',
    terminalHide: 'Терминалды жашыруу',
    terminalsAria: 'Терминалдар',
    terminalNew: 'Жаңы терминал',
    terminalCloseOthers: 'Башкаларды жабуу',
    terminalCloseAll: 'Баарын жабуу',
    addToChat: 'Чатка кошуу',
    folderTip: cwd => `${cwd} — папканы өзгөртүү үчүн басыңыз`,
    couldNotPreview: path => `${path}-ды алдын ала көрүү мүмкүн эмес`,
    unreadableBody: error => `Бул папканы окуп болбойт (${error}).`
  },
  preview: {
    tab: 'Алдын ала көрүү',
    closeOthers: 'Башкаларды жабуу',
    closeToRight: 'Оң жактагыларды жабуу',
    closeAll: 'Баарын жабуу',
    closePane: 'Алдын ала көрүү панелин жабуу',
    loading: 'Алдын ала көрүү жүктөлүүдө',
    unavailable: 'Алдын ала көрүү жеткиликсиз',
    opening: 'Ачылып жатат...',
    hide: 'Жашыруу',
    openPreview: 'Алдын ала көрүүнү ачуу',
    openInBrowser: 'Браузерде ачуу',
    sourceLineTitle: 'Тандоо үчүн басыңыз · узартуу үчүн shift-click · композерге сүйрөңүз',
    source: 'БУЛАК',
    renderedPreview: 'АЛДЫН АЛА КӨРҮҮ',
    diff: 'АЙЫРМА',
    unknownSize: 'өлчөмү белгисиз',
    binaryTitle: 'Бул бинардык файлга окшош',
    largeTitle: 'Бул файл чоң',
    previewAnyway: 'Баары бир алдын ала көрүү',
    truncated: 'Алгачкы 512 KB көрсөтүлүүдө.',
    noInlineTitle: 'Ички алдын ала көрүү жок',
    edit: 'Түзөтүү',
    editing: 'Түзөтүлүүдө',
    unsavedChanges: 'Сакталбаган өзгөртүүлөр',
    diskChangedTitle: 'Файл дискте өзгөрдү',
    diskChangedBody:
      'Бул файл ачкандан бери өзгөрдү. Аны өз версияңыз менен үстүнөн жазасызбы же түзөтүүлөрүңүздү таштап, кайра жүктөйсүзбү?',
    overwrite: 'Үстүнөн жазуу',
    discardReload: 'Ыргытып, кайра жүктөө',
    console: {
      deselect: 'Жазууну тандоодон чыгаруу',
      select: 'Жазууну тандоо',
      copyFailed: 'Консолдун чыгышын көчүрүү мүмкүн болбоду',
      copyEntry: 'Бул жазууну көчүрүү',
      sendEntry: 'Бул жазууну чатка жөнөтүү',
      resize: 'Алдын ала көрүү консолунун өлчөмүн өзгөртүү',
      title: 'Алдын ала көрүү консолу',
      sendToChat: 'Чатка жөнөтүү',
      copySelected: 'Тандалганды алмашуу буферине көчүрүү',
      copyAll: 'Баарын алмашуу буферине көчүрүү',
      copy: 'Көчүрүү',
      clear: 'Тазалоо',
      empty: 'Консолдо азырынча билдирүүлөр жок.',
      promptHeader: 'Алдын ала көрүү консолу:',
      sentTitle: 'Чатка жөнөтүлдү',
      messages: count => `${count} консольдук мессеждер`,
      selected: count => `${count} тандалды`,
      sentMessage: count => `${count} лог кир${count === 1 ? 'y' : 'ies'} композерге кошулду`
    },
    web: {
      appFailedToBoot: 'Алдын ала көрүү колдонмосу ишке кирбеди',
      serverNotFound: 'Сервер табылган жок',
      failedToLoad: 'Алдын ала көрүү жүктөлбөдү',
      tryAgain: 'Кайра аракет кылыңыз',
      restarting: 'OpenAmer кайра башталып жатат...',
      askRestart: 'OpenAmerден серверди кайра баштоону сураңыз',
      restartingTitle: 'Алдын ала көрүү сервери кайра башталууда',
      restartingMessage: 'OpenAmer фондо иштеп жатат. Прогрессти алдын ала көрүү консолунан көзөмөлдөңүз.',
      restartFailed: 'Серверди кайра баштоо ишке ашкан жок',
      hideConsole: 'Алдын ала көрүү консолун жашыруу',
      showConsole: 'Алдын ала көрүү консолун көрсөтүү',
      hideDevTools: 'Алдын ала көрүү DevTools жашыруу',
      openDevTools: 'Алдын ала көрүү DevTools ачуу',
      unknownError: 'Белгисиз ката',
      restartedTitle: 'Алдын ала көрүү сервери кайра башталды',
      reloadingNow: 'Алдын ала көрүү азыр кайра жүктөлүүдө.',
      restartFailedTitle: 'Алдын ала көрүүнү кайра баштоо ишке ашкан жок',
      restartFailedMessage: 'OpenAmer серверди кайра баштай алган жок.',
      stillWorking:
        'OpenAmer дагы деле иштеп жатат, бирок кайра баштоо жыйынтыгы азырынча келген жок. Сервер буйругу алдыңкы планда иштеп жаткан болушу мүмкүн.',
      workspaceReloading: 'Иш мейкиндиги өзгөрдү, алдын ала көрүү кайра жүктөлүүдө',
      moduleMimeDescription:
        'Модуль скрипттери туура эмес MIME түрү менен берилүүдө. Бул көбүнчө долбоордун иштеп чыгуу серверинин ордуна статикалык файл сервери Vite/React колдонмосун берип жатканын билдирет.',
      unreachableDescription: 'Алдын ала көрүү бетине жетүү мүмкүн болгон жок.',
      fallbackTitle: 'Алдын ала көрүү',
      lookingRestart: taskId => `OpenAmer кайта иштетүү үчүн алдын ала көрүү серверини издейт (${taskId})`,
      startRestartFailed: message => `Серверди кайта иштетүү баштап болбоо: ${message}`,
      finishedRestarting: message =>
        `OpenAmer алдын ала көрүү серверин кайта иштетүүнү аяктады${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Серверди кайта иштетүү ийгиликсиз аяктады: ${message}`,
      fileChanged: url => `Файл өзгөрдү, алдын ала көрүү кайта жүктөлүп жатат: ${url}`,
      filesChanged: (count, url) => `${count} файлдын өзгөрүштери, алдын ала көрүү кайта жүктөлүп жатат: ${url}`,
      watchFailed: message => `Алдын ала көрүү файлын кызылдап жүргүзбөлбө: ${message}`,
      loadFailedConsole: (code, message) => `Жүктөө ийгиликсиз аяктады${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url}-ды ачуу`
    },
    linkHint: 'Алдын ала көрүү панели үчүн âŒ˜/Ctrl менен басыңыз',
    closeTab: label => `${label}-ды жабуу`,
    binaryBody: label => `${label}-ны алдын ала көрсөтүү окуп болбойт текст көрсөтө алат.`,
    largeBody: (label, size) => `${label} — ${size}. OpenAmer тек 512 KB-дын биринчи бөлүгүн көрсөтөт.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} дагы контекст катары кошулойт.`,
    saveFailed: message => `Саптап болбоо: ${message}`
  },
  zones: {
    showHeader: 'Баш жагын көрсөтүү',
    hideHeader: 'Баш жагын жашыруу',
    minimize: 'Кичирейтүү',
    restore: 'Калыбына келтирүү',
    closeRunningTitle: 'Иштеп жаткан өтмөктү жабасызбы?',
    closeRunningBody:
      'Бул чат дагы эле иштеп жатат (же сиздин киргизүүңүздү күтүүдө). Өтмөктү жабуу аны жашырат — сессия прогрессин сактап калат жана каптал панелинен кайра ачыла алат.',
    closeRunningConfirm: 'Өтмөктү жабуу',
    closeOthers: 'Башкаларды жабуу',
    closeToRight: 'Оң жактагыларды жабуу',
    closeAll: 'Баарын жабуу',
    newSessionTab: 'Жаңы сессия өтмөгү',
    dirUp: 'өйдө',
    dirDown: 'ылдый',
    dirLeft: 'солго',
    dirRight: 'оңго',
    pluginDisabledBody: 'Панелди кайра көрсөтүү үчүн аны Жөндөөлөр → Плагиндерден кайра иштетиңиз.',
    editTitle: 'Жайгашуулар',
    editHint:
      'Жайгашууну тандаңыз же панелдерди аймактардын ортосунда сүйрөңүз. Аймакты бөлүү үчүн ага оң баскыч менен басыңыз.',
    reset: 'Кайра коюу',
    templates: 'Калыптар',
    custom: 'Ыңгайлаштырылган',
    newGridLayout: 'Жаңы тор жайгашуусу',
    saveCurrentAs: 'Азыркы жайгашууну шаблон катары сактоо',
    nameLayoutPlaceholder: 'Бул жайгашууга ат коюңуз…',
    zoneEditorTitle: 'Зона редактору',
    editorHintPre: 'бөлүү үчүн басыңыз ·',
    editorHintPost:
      'сызыкты оодарат · бириктирүү үчүн аймактар аркылуу сүйрөңүз · өлчөмүн өзгөртүү үчүн жалпы четтерден сүйрөңүз',
    templateColumns: 'Мамычалар',
    templateRows: 'Саптар',
    templateGrid: 'Тор',
    templatePriority: 'Артыкчылык',
    saveApply: 'Сактап колдонуу',
    notExpressible: 'бул жайгашуу өз ара илинишет (пинвил) — азырынча уялган бөлүнүүлөр катары көрсөтүлө албайт',
    split: dir => `${dir}-ды бөлүү`,
    move: dir => `${dir}-ды көчүрүү`,
    pluginDisabled: pluginId => `Плагин "${pluginId}" өчүрүлдү`,
    missingPane: paneId => `панел жок: ${paneId}`,
    deletePreset: name => `${name}-ды өчүрүү`,
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `${count} зоналарын бирге кылуу`,
    customZoneName: count => `Кызыл ${count}-зона`,
    layoutNamePlaceholder: fallback => `Жерлештирүү аты (${fallback})`,
    zoneCount: count => `${count} зоналар`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессия жүктөлүүдө',
      showEarlier: 'Мурунку билдирүүлөрдү көрсөтүү',
      loadingResponse: 'OpenAmer жооп жүктөп жатат',
      thinking: 'Ойлонууда',
      copy: 'Көчүрүү',
      refresh: 'Жаңыртуу',
      moreActions: 'Көбүрөөк аракеттер',
      branchNewChat: 'Жаңы чатта бутактоо',
      dismissError: 'Катаны жабуу',
      readAloudFailed: 'Үн менен окуу ишке ашпады',
      preparingAudio: 'Аудио даярдалууда...',
      stopReading: 'Окууну токтотуу',
      readAloud: 'Үн менен окуу',
      editMessage: 'Билдирүүнү түзөтүү',
      expandMessage: 'Билдирүүнү кеңейтүү',
      scrollToBottom: 'Төмөнгө жылдыруу',
      stop: 'Токтотуу',
      restorePrevious: 'Мурунку чекитти калыбына келтирүү',
      restoreCheckpoint: 'Чекитти калыбына келтирүү',
      restoreFromHere: 'Чекитти калыбына келтирүү — ушул буйруктан кайра иштетүү',
      restoreTitle: 'Ушул чекитке калыбына келтирилсинби?',
      restoreBody: 'Бул буйруктан кийинкинин баары сүйлөшүүдөн алынат жана буйрук ушул жерден кайра иштетилет.',
      restoreConfirm: 'Калыбына келтирүү жана кайра иштетүү',
      restoreNext: 'Кийинки чекитти калыбына келтирүү',
      goForward: 'Алга жыл',
      sendEdited: 'Түзөтүлгөн билдирүүнү жөнөтүү',
      attachingFile: 'Тиркелүүдө...',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Бүгүн, ${time}`,
      yesterday: time => `Кече, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюзу туташкан эмес',
      sendFailed: 'Жактыруу жообун жөнөтүү мүмкүн болбоду',
      run: 'Иштетүү',
      command: 'Буйрук',
      moreOptions: 'Кошумча жактыруу параметрлери',
      allowSession: 'Бул сессияга уруксат берүү',
      alwaysAllowMenu: 'Дайыма уруксат берүү…',
      jumpToApproval: 'Жактыруу керек',
      reject: 'Баш тартуу',
      alwaysTitle: 'Бул буйрукка дайыма уруксат берилсинби?',
      alwaysAllow: 'Дайыма уруксат берүү',
      alwaysDescription: pattern =>
        `Бул “${pattern}” үлгүсүн сиздин уруксат берилген тизмеңизге кошот (~/.openamer/config.yaml). OpenAmer мындай буйруктар үчүн дагы сурабайт — бул сессияда же келечеки сессияларда.`
    },
    clarify: {
      notReady: 'Тактоо сурамы азырынча даяр эмес',
      gatewayDisconnected: 'OpenAmer шлюзу туташкан эмес',
      sendFailed: 'Тактоо жообун жөнөтүү мүмкүн болбоду',
      loadingQuestion: 'Суроо жүктөлүүдө…',
      other: 'Башка (жообуңузду жазыңыз)',
      placeholder: 'Жообуңузду жазыңыз…',
      skip: 'Өткөрүп жиберүү',
      skipped: 'Өткөрүп жиберилди',
      continueLabel: 'Улантуу',
      lateAnswerTip: 'Бул жоопту кошумча билдирүү катары долбоорло',
      lateAnswerHint: 'Бул суроо эми күтпөйт. Аны кошумча билдирүү катары долбоорлоо үчүн опция тандаңыз.',
      lateAnswer: (question, choice) => `Жав: "${question}" — менин жообум: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Кодду көчүрүү',
      renderingImage: 'Сүрөт көрсөтүлүүдө',
      copyOutput: 'Натыйжаны көчүрүү',
      copyCommand: 'Буйрукту көчүрүү',
      copyContent: 'Мазмунду көчүрүү',
      copyUrl: 'URL көчүрүү',
      copyResults: 'Жыйынтыктарды көчүрүү',
      copyQuery: 'Сурамды көчүрүү',
      copyFile: 'Файлды көчүрүү',
      copyPath: 'Жолду көчүрүү',
      outputAlt: 'Куралдын натыйжасы',
      rawResponse: 'Чийки жооп',
      copyActivity: 'Аракетти көчүрүү',
      recoveredOne: '1 ийгиликсиз кадамдан кийин калыбына келди',
      failedOne: '1 кадам ийгиликсиз болду',
      statusRunning: 'Иштеп жатат',
      statusError: 'Ката',
      statusRecovered: 'Калыбына келтирилди',
      statusDone: 'Бүттү',
      actions: {
        read: 'Окулду',
        reading: 'Окулуп жатат',
        opened: 'Ачылды',
        opening: 'Ачылып жатат',
        failedToOpen: 'Ачылбады',
        searched: 'Изделди',
        searching: 'Изделип жатат',
        ran: 'Иштетилди',
        running: 'Иштеп жатат',
        ranCode: 'Код иштетилди',
        runningCode: 'Скрипт аткарылууда'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        browser_click: {
          done: 'Барак элементи басылды',
          pending: 'Барак элементи басылып жатат',
          pendingAction: 'Басылып жатат'
        },
        browser_fill: {
          done: 'Форма талаасы толтурулду',
          pending: 'Форма талаасы толтурулуп жатат',
          pendingAction: 'Толтуруу'
        },
        browser_navigate: {
          done: 'Баракча ачылды',
          pending: 'Баракча ачылууда',
          pendingAction: 'Ачылууда'
        },
        browser_snapshot: {
          done: 'Баракчанын сүрөтү алынды',
          pending: 'Баракчанын сүрөтү алынууда',
          pendingAction: 'Алынууда'
        },
        browser_take_screenshot: {
          done: 'Скриншот алынды',
          pending: 'Скриншот алынууда',
          pendingAction: 'Алынууда'
        },
        browser_type: {
          done: 'Баракчага жазылды',
          pending: 'Баракчага жазылууда',
          pendingAction: 'Жазылууда'
        },
        clarify: {
          done: 'Суроо берилди',
          pending: 'Суроо берилүүдө',
          pendingAction: 'Сурап жатат'
        },
        cronjob: {
          done: 'Cron иши',
          pending: 'Cron иши пландалууда',
          pendingAction: 'Пландалууда'
        },
        edit_file: {
          done: 'Файл өзгөртүлдү',
          pending: 'Файлды түзөтүү',
          pendingAction: 'Түзөтүү'
        },
        execute_code: {
          done: 'Код иштетилди',
          pending: 'Скрипт жазуу',
          pendingAction: 'Скрипт жазуу'
        },
        image_generate: {
          done: 'Сүрөт жаратылды',
          pending: 'Сүрөт жаратылууда',
          pendingAction: 'Жаратылууда'
        },
        list_files: {
          done: 'Файлдар тизмеленди',
          pending: 'Файлдарды тизмелөө',
          pendingAction: 'Тизмелөө'
        },
        patch: {
          done: 'Файл жамалды',
          pending: 'Файлды жамоо',
          pendingAction: 'Жамоо'
        },
        read_file: {
          done: 'Файл окулду',
          pending: 'Файл окулууда',
          pendingAction: 'Окуу'
        },
        search_files: {
          done: 'Файлдар изделди',
          pending: 'Файлдарды издөө',
          pendingAction: 'Издөө'
        },
        session_search_recall: {
          done: 'Сессия тарыхы изделди',
          pending: 'Сессия тарыхы изделүүдө',
          pendingAction: 'Изделүүдө'
        },
        terminal: {
          done: 'Буйрук аткарылды',
          pending: 'Буйрук аткарылууда',
          pendingAction: 'Аткарылууда'
        },
        todo: {
          done: 'Тапшырмалар жаңыртылды',
          pending: 'Тапшырмалар жаңыртылууда',
          pendingAction: 'Жаңыртылууда'
        },
        vision_analyze: {
          done: 'Сүрөт талданды',
          pending: 'Сүрөт талданууда',
          pendingAction: 'Талданууда'
        },
        web_extract: {
          done: 'Веб барак окулду',
          pending: 'Веб барак окулууда',
          pendingAction: 'Окулууда'
        },
        web_search: {
          done: 'Веб изделди',
          pending: 'Веб изделүүдө',
          pendingAction: 'Изделүүдө'
        },
        write_file: {
          done: 'Файл өзгөртүлдү',
          pending: 'Файл өзгөртүлүүдө',
          pendingAction: 'Түзөтүү'
        }
      },
      recoveredMany: count => `${count} ийгиликсиз кадамдан кийин калып келди`,
      failedMany: count => `${count} кадам ийгиликсиз аяктады`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Жүргүзүлүп жатат ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Жүргүзүлүп жатат ${action.toLowerCase()}`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO абалын өзгөртүү мүмкүн болбоду',
    unknownProfile: 'Белгисиз профиль',
    setProfileFailed: 'Профилди орнотуу мүмкүн болбоду',
    sttDisabled: 'Сүйлөөнү текстке айландыруу жөндөөлөрдө өчүрүлгөн.',
    stopFailed: 'Токтотуу ишке ашкан жок',
    regenerateFailed: 'Кайра жаратуу ишке ашкан жок',
    editFailed: 'Оңдоо ишке ашкан жок',
    resumeFailed: 'Улантуу ишке ашкан жок',
    resumeStrandedTitle: 'Бул сессияны жүктөө мүмкүн болбоду',
    resumeStrandedBody:
      'Бул сессияга туташуу ишке ашкан жок жана автоматтык кайталоолор токтоду. Шлюз иштеп жатканын текшерип, кайра аракет кылыңыз.',
    resumeRetry: 'Кайра аракет кылуу',
    nothingToBranch: 'Тармактоо үчүн эч нерсе жок',
    branchNeedsChat: 'Тармактоодон мурун чатты баштаңыз же улантыңыз.',
    sessionBusy: 'Сессия бош эмес',
    branchStopCurrent: 'Бул чатты тармактоодон мурун учурдагы кезекти токтотуңуз.',
    branchNoText: 'Бул билдирүүдө тармактоо үчүн текст жок.',
    branchFailed: 'Тармактоо ишке ашкан жок',
    deleteFailed: 'Жоюу ишке ашкан жок',
    archived: 'Архивделген',
    archiveFailed: 'Архивдөө ишке ашкан жок',
    cwdChangeFailed: 'Жумушчу каталогду өзгөртүү ишке ашкан жок',
    cwdStagedTitle: 'Жумушчу каталог кезекке коюлду',
    cwdStagedMessage: 'Бул активдүү сессияга cwd өзгөртүүлөрүн колдонуу үчүн десктоп бэкендин кайра иштетиңиз.',
    modelSwitchFailed: 'Моделди алмаштыруу ишке ашкан жок',
    sessionExported: 'Сессия экспорттолду',
    sessionExportFailed: 'Сессияны экспорттоо мүмкүн болбоду',
    imageSaved: 'Сүрөт сакталды',
    downloadStarted: 'Жүктөө башталды',
    restartToUseSaveImage: 'Сүрөттү сактоо үчүн OpenAmer Desktop колдонмосун кайра иштетиңиз.',
    restartToSaveImages: 'Сүрөттөрдү сактоо үчүн OpenAmer Desktop колдонмосун кайра иштетиңиз.',
    imageDownloadFailed: 'Сүрөттү жүктөө ишке ашкан жок',
    openImage: 'Сүрөттү ачуу',
    downloadImage: 'Сүрөттү жүктөө',
    savingImage: 'Сүрөт сакталууда',
    imagePreviewFailed: 'Сүрөттү алдын ала көрүү ишке ашкан жок',
    imageAttach: 'Сүрөттү тиркөө',
    imageWriteFailed: 'Сүрөттү дискке жазуу ишке ашкан жок.',
    imageAttachFailed: 'Сүрөттү тиркөө ишке ашкан жок',
    attachImages: 'Сүрөттөрдү тиркөө',
    clipboard: 'Алмашуу буфери',
    noClipboardImage: 'Алмашуу буферинен сүрөт табылган жок',
    clipboardPasteFailed: 'Алмашуу буферинен чаптоо ишке ашкан жок',
    dropFiles: 'Файлдарды таштаңыз',
    handoff: {
      pickPlatform: 'Кайда сактоону тандаңыз',
      timedOut: 'Шлюзду күтүү убактысы бүттү. `openamer gateway` иштеп жатабы?',
      success: platform => `${platform}га берildi. Каалаган убакта осы жерден давам эте аласыз.`,
      systemNote: platform => `↻ ${platform}га берildi — каалаган убакта осы жерден давам эте аласыз.`,
      failed: error => `Үчүрүү ийгиликсиз: ${error}`
    },
    audioReadFailed: 'Жазылган аудиону окуу мүмкүн болбоду',
    sessionUnavailable: 'Сессия жеткиликсиз',
    createSessionFailed: 'Жаңы сессия түзүү мүмкүн болбоду',
    promptFailed: 'Суроо ишке ашпады',
    providerCredentialRequired: 'Биринчи билдирүүңүздү жөнөтүүдөн мурун провайдердин ырастоо маалыматын кошуңуз.',
    emptySlashCommand: 'бош slash командасы',
    desktopCommands: 'Иштакта буйруктары',
    yoloArmed: 'YOLO бул чат үчүн куралданган',
    yoloOff: 'YOLO өчүк',
    skillCommandsAvailable: count => `${count} навык буйруктары жеткиликтүү.`,
    warningLine: message => `эскертуу: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} бул сессия үчүн`,
    yoloTitle: 'Жашоо бир жолу',
    profileStatus: current =>
      `Профиль: ${current}. Башка профильде чатты баштоо үчүн /profile <name> же "Жаңы сессия" тандоочуну колдонуңуз.`,
    noProfileNamed: (target, available) => `"${target}" деген профиль жок. Жеткиликтүү: ${available}`,
    newChatsProfile: name => `Жаңы чаттар ${name} профилин колдонот.`,
    branchTitle: n => `Черновик: Талаа #${n}`
  },
  errors: {
    genericFailure: 'Бир нерсе туура эмес болду',
    boundaryTitle: 'Интерфейсте бир нерсе бузулду',
    boundaryDesc: 'Көрүнүштө күтүлбөгөн ката кетти. Чаттарыңыз жана жөндөөлөрүңүз коопсуз.',
    reloadWindow: 'Терезени кайра жүктөө',
    openLogs: 'Журналдарды ачуу'
  },
  ui: {
    search: {
      clear: 'Издөөнү тазалоо'
    },
    pagination: {
      label: 'Барактоо',
      previous: 'Мурунку',
      previousAria: 'Мурунку баракка өтүү',
      next: 'Кийинки',
      nextAria: 'Кийинки баракка өтүү'
    },
    sidebar: {
      title: 'Каптал панели',
      description: 'Мобилдик каптал панелин көрсөтөт.',
      toggle: 'Каптал панелин ачуу/жабуу'
    }
  },
  prompts: {
    secretSendFailed: 'Жашыруун маалыматты жөнөтүү мүмкүн болбоду',
    sudoTitle: 'Администратордун сырсөзү',
    sudoDesc:
      'OpenAmer артыкчылыктуу команданы иштетүү үчүн сиздин sudo сырсөзүңүз керек. Ал жалгыз жергиликтүү агентиңизге жөнөтүлөт.',
    sudoPlaceholder: 'sudo сырсөзү',
    secretTitle: 'Жашыруун маалымат талап кылынат',
    secretDesc: 'OpenAmer улантуу үчүн ырастоочу маалыматты талап кылат.',
    secretPlaceholder: 'жашыруун маалыматтын мааниси',
    gatewayDisconnected: 'OpenAmer шлюзу туташкан эмес',
    sudoSendFailed: 'sudo сырсөзүн жөнөтүү мүмкүн болбоду'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Программалык рендеринг активдүү — алыскы дисплей аныкталды (${reason}). Титирөөлөрдү алдын алуу үчүн GPU акселерациясы өчүрүлгөн.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer агент даяр.',
          'Бүгүн эмне курабыз?',
          'Каалаган жерден баштаңыз.',
          'Иш мейкиндигиңиз бир промпт алыстыкта.',
          'Сиз даяр болгондо, мен даярмын.'
        ],
        bodies: [
          'Суроо бериңиз, катаны чаптаңыз же мага репозиторийди көрсөтүңүз. Мен кодду окуй алам, куралдарды иштете алам жана долбоорду жарыялоого жардам берем.',
          'Тапшырманы өз сөзүңүз менен сүрөттөңүз. Мен туура куралдарды тандайм, планымды түшүндүрөм жана тобокелдүү кадамдардын алдында байланышам.',
          'Файлдын жолун, катанын изин же болжолдуу идеяны жазыңыз. Мен изилдейм, кийинки кадамдарды сунуштайм жана баарын артка кайтарууга мүмкүн кылып кармайм.',
          'Репозиторийден издөө, файлдарды өзгөртүү, тесттерди иштетүү, PR ачуу. Максатты айтыңыз, механикалык бөлүктөрүн мен аткарам.',
          'Тапшырма, суроо же код үзүндүсүн жазыңыз. Мен сессияны эстейм, булактарымды көрсөтөм жана ишенбей калсам сурап токтойм.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ бүгүн эмнени коддойбуз?',
          '*чоюлуп* коддоого даярмын, ня',
          'мррр! жаңы сессия ачылды',
          'Куйругум өйдө, тырмактарым жашырылды',
          'няяя~ OpenAmer кабарлайт'
        ],
        bodies: [
          'Файл чаптаңыз, катага тырмак салыңыз же мага репозиторийди ыргытыңыз. Мен ишке ашпаган тесттерге секирип, таза айырмаларды калтырам, нян~',
          "Тапшырманы сүрөттөп бер. PR'ыңды жамайм, текшерем жана үстүнөн күрүлдөйм. Этият бол – колдонулбаган импортторду тиштейм!",
          'Мага максат бер, мен аны код базасын аралап кубалайм. Окуу, түзөтүү, иштетүү – баары тызылдаган куйрук менен.',
          'Ката же планды жабыштыр. Мен дебагды аңчылыктай кылам: тынч, кылдат, кээде кокустан чуркап кетем.',
          'Сөзүңдү айт, мен файлдарыңды окуйм, тесттериңди иштетем жана таза коммит менен тармагыңа оролуп берем.'
        ]
      },
      concise: {
        headlines: ['Дайын.', 'Киргизүү күтүлүүдө.', 'Башта.', 'Күтүп турам.', 'Кезек сенде.'],
        bodies: [
          'Тапшырманы сүрөттөп бер. Мен аткарам.',
          'Код, ката же максат жабыштыр. Кыска жооп, тез түзөтүү.',
          'Сура. Файлдарды окуйм, тесттерди иштетем, патчтарды жеткирем. Ашыкча сөз жок.',
          'Бир сап жетиштүү. Керек болгондо гана кеңейтем.',
          'Буйрук, суроо же файл жолу. Калганын мен башкарым.'
        ]
      },
      creative: {
        headlines: [
          'Бош репозиторий, күтүп турган курсор',
          'Жаңы холст, жылуу компилятор',
          'Бир нерсе жасайлы',
          'Жаңы файл, жаңы мүмкүнчүлүктөр',
          'Муза ортомокчу болуп кирди'
        ],
        bodies: [
          'Эмне жасайбыз? Идеяңызды, жарым бузулган функцияны же кыязды жазып бериңиз. Аны көркүү ишке айлантарым.',
          'Мага шың бериң — жаңы мүмкүнчүлүк, рефакторинг же күткүнсүз прототип — аны ишке жүгөнүлөгөн кодго айлантарым.',
          "Азыр жок нерсени сүйлөп бериң. Тесттерди, файлдарды жана API'ларды жыйнап, иштеп жаткан версияга айлантарым.",
          'Максат менен кел, спецификация менен эмес. Прототипти тез жасап, кийин жакшыртабыз, чыгараларда дүйнөнү кайра жазабыз.',
          'Эмне издеп жүргөнүңдү айт. Мисалдарды аралаштырып, код үзгүндөрүн ыңгайлаштырып, артынан таза коммит калдырамын.'
        ]
      },
      helpful: {
        headlines: [
          'Сиз даяр болгондо, даярмын',
          'Бүгүн кантип жардам берейин?',
          'Баштайлы',
          'Эмне керек экенин айтыңыз',
          'Салам, мен OpenAmer'
        ],
        bodies: [
          'Репозиторий ачуу, тесттерди иштетүү, катаны оңдоо же PR даярдоону сураңыз. Кадамдарды чогуу карап чыгам.',
          'Файлды көрсөтүңүз, катаны чаптаңыз же эмне түзүп жатканыңызды айтыңыз. Андан ары мен улантам.',
          'Аракет кылып көрүңүз: менин өзгөртүүлөрүмдү карап чыгыңыз, тест топтомун иштетиңиз же бул функцияны түшүндүрүңүз. Кодуңуз тууралуу каалаган нерсени сураңыз.',
          'Мен файлдарды оңдой алам, буйруктарды иштетем, интернеттен издейм жана татаал каталарды кадам-кадам түшүндүрөм. Тапшырманы жөн гана сүрөттөңүз.',
          'Баштоо үчүн репозиторийдин жолун же суроо жөнөтүңүз. Жоопторду так кармап, тийген файлдарыма шилтеме берем.'
        ]
      },
      hype: {
        headlines: [
          'КЕТТИК! ЧЫГАРУУГА ДАЯР!',
          'OPENAMER ОНЛАЙН. КЕТТИК.',
          'Жаңы сессия, чексиз жеңиштер',
          'ТОЛУГУ МЕНЕН ДАЯРМЫН',
          'Даярмын. Абдан даярмын. Өтө даярмын.'
        ],
        bodies: [
          'Ошол багды, ошол репозиторийди, ошол батыл функция идеясын чапта — МЕН ТОЛУК КҮЙДӨМҮН. Таза диффтер. Жашыл тесттер. ДАЛ АЗЫР.',
          "Тапшырмаңды ташта да, мен кантип иштегенимди көр. Файлдар окулду, тесттер жүрдү, PR'лер ачылды — бүгүн ЖЕҢИЛБЕЙБИЗ, досум.",
          'Эң татаал багыңды алып кел. Өмүрүмө байланыштуудай окуп, оңдоп, текшерип, коммит кылам. КЕТТИК!',
          'Тапшырманы сүрөттө. Файлдарды тез аралап, кулап жаткан тесттерди талкалап, эң мыкты коммит калтырам. Кеттик, кеттик, кеттик.',
          'Кичине ката же чоң рефакторинг — баары бир. Бүгүн таза код жеткирем. Тапшырманы ата да, ИШТЕЙЛИ.'
        ]
      },
      kawaii: {
        headlines: [
          'салам! жардам берүүгө даярмын! (^_^)',
          'openamer-chan келди! <3',
          'чогуу код жазалы!! :3',
          'каалооңду күтөм~',
          'даяр жана бакымдуу! (>.<)'
        ],
        bodies: [
          'Мөрүздү же файл жолун чаптап бериңиз, мен аны жумшакча оңдойм. Тесттер, айырмалар, PRлер — баарына экинчи абайыл! *жаркыра*',
          'Эмне жасап жатканыңызды айтыңыз! Мен рефакторингдерди, кичине жардамчыларды жана чоң коркутушту репозиторийлерди жакшы көрөм (>w<)',
          'Ката, максат же бүт папканы таштаңыз. Мен аны чоң сүйүү менен жыйынтып, таза коммит билдүрүшү менен жазып берем!',
          'Бир ушул гана, иштелген! Тесттерди жүргүзүп, файлдарды оңдоп, репозиторийиңизди кайрадан ыңгайлуу кылам <3',
          'Саламдашыңыз же стек издөөсүн чаптап бериңиз! Эч кандай тапшырма кичине эмес, эч кандай репозиторий өтө таптакыр эмес. Чогуу чечүп жабышыбыз!'
        ]
      },
      noir: {
        headlines: [
          'Дагы бир репозиторий, дагы бир жаңгурдуу кеч',
          'Курсор жанап жатат. Мен да жанап жатат.',
          'OpenAmer. Код изерттүүчүсү.',
          'Тих кеч, ачык промпт',
          'Эч кандай иш кичине эмес'
        ],
        bodies: [
          'Бузулганды айтыңыз. Файлдарды окуп, кулдун изин издейм жана эртеңге чейин столго айырма коюм.',
          'Сизде ката бар. Менде сабыр жана терминал бар. Кейсти атаңыз, мен аны сүйлөгөнгө чейин иштейм.',
          'Стек-трейсти, шектүү файлды жана алибини чаптаңыз. Мен сап арасын окуп, чындык менен кайтам.',
          'Ар бир ката из калтырат. Мага репо жана белги бериңиз — мен ээрчип, жамап, файлды жабам.',
          'Тамга катасы, сегфолт, бүтүндөй чириген архитектура — мага ачкычтарды бериңиз. Мен таза тесттерди алып келем.'
        ]
      },
      philosopher: {
        headlines: [
          'Код жазуу — изилдөө. Сураңыз.',
          'Жыпылыктаган курсор, ачык акыл',
          'Бир суроодон баштаңыз',
          'Кодду карап, анан сүйлөңүз',
          'Текшерилбеген репо иштетүүгө татыктуу эмес'
        ],
        bodies: [
          'Алдыңызда кандай маселе турат? Аны сүрөттөп бериңиз, биз анын формасын, себебин жана чечимин карап чыгабыз.',
          'Ар бир ката — жамынган суроо. Өзүңүздүкүн бөлүшүңүз; мен окуп, ойлонуп, жооп жана патч менен кайтам.',
          'Эмне курууну же эмнени түшүнүүнү каалайсыз? Мен баштапкы принциптерден ойлонуп, оңдоп, тесттер менен текшерем.',
          'Сиз издеген аягыңызды сүрөттөп бериңиз. Мен аны файлдар, тесттер жана документтер аркылуу издебиз, жана жолдогу табылганды билдирем.',
          'Түзүлүш, ката же принцип бөлүшүңүз. Мен логиканы изилдейм, өзгөртүүнү сунуштайм жана ар бир түзөтүүнү мейліндемек.'
        ]
      },
      pirate: {
        headlines: [
          'Саламат! Репо менен сапарга даярсыз',
          'OpenAmer жетекчилик кылып, арр',
          'Тапсырма эмне, капитан?',
          'Анкорлор бош, клавиатура даяр',
          'Йо хо! Келечек буйруктарды күтүп жатам'
        ],
        bodies: [
          'Тармакты атаңыз - ката, мүмкүнчүлүк же жаман тест - жана мен аны издейм, досум. Түзөтүүлөрдү жыйнап берем.',
          'Менди графиктерге (код) багыттаңыз жана мен корпусу жөнөтөм, каннондарды (тесттер) аттам, таза PR түзөм.',
          'Татталган ката же пландаштыруу жибер, сиз кедей кобыл. Мен стек-трейс аркылуу навигациялайм жана камалган тесттерди кайтарып келем.',
          'X кайда белгиленгенин айт. Мен окуйм, түзөтөм жана жогорку экипаждын дисциплиндерин колдонуп камиттейм, арр.',
          'Ката, репо жолу же дарыя идея жибер. Мен документтерди жыйнап, иштеп жаткан код менен кайтабын.'
        ]
      },
      shakespeare: {
        headlines: [
          'Кандай тапшырма алып келдиңиз?',
          'Ук! OpenAmer даяр',
          'Репозиторийиңизден кандай жаңылык?',
          'Сахна даяр, курсор жыпылыктайт',
          'Айтыңыз, мен аткарам'
        ],
        bodies: [
          'Бузугуңузду, файлыңызды, чарчаган тестиңизди айтыңыз — мен аны окумуштуунун колу жана чыныгы дифф менен оңдоймун.',
          'Сизди кыйнаган кодду атаңыз. Мен окуймун, кайра карап чыгам жана эң таза, татынакай патчты даярдайм.',
          'Стектрейсиңизди же кыялыңызды көрсөтүңүз. Мен файлдарды аралап, тесттерди иштетип, эң жөнөкөй тилде баяндайм.',
          'Максатыңызды сүрөттөп бериңиз, мырза же ханым. Бутактарыңыз кыркылып, каталарыңыз жок кылынат.',
          'Ниеттин бир сабы жетиштүү. Мен окуйм, түзөтөм, коммит кылам — жана тарыхыңызды таза калтырам.'
        ]
      },
      surfer: {
        headlines: [
          'Эй досум, тапшырма эмне?',
          'Толкундар таза көрүнүп турат, код жазууга даярмын.',
          'Промптто даяр турам',
          'Жардам берүүгө кубанычтамын, досум',
          'Толкун көтөрүлдү, курсор жыпылыктайт'
        ],
        bodies: [
          'Файл, баг же татаал стек-трейс таштаңыз - мен чечип берем. Таза диффтар, жашыл тесттер, кулап калуу жок.',
          'Репоңуздун жолун же кыйнаган багды чаптаңыз. Эшип кирип, оңдоп, эшип чыгабыз. Жеңил.',
          'Кайсы иш экенин айтыңыз: функция, рефакторинг, ыкчам оңдоо. Тесттерди жүргүзүп, патчты чыгарып, тынч сактайм, досум.',
          'Чоң баг? Кичине ката? Толук кайра жазуу? Жөн гана көрсөтүңүз. Кодду мен чечем; сиз кереметтүү коммиттер менен эс алыңыз.',
          'Тапшырманы атаңыз, баштайбыз. Мен окуп, түзөтүп, текшерип, таңкы патрулдан да жылмакай коммит калтырам.'
        ]
      },
      teacher: {
        headlines: [
          'Сабак башталды',
          'Бүгүн эмне үйрөнөбүз?',
          'Кадам-кадам менен түшүндүрүүгө даярмын',
          'Мага суроо алып келиңиз',
          'Негизден баштайлы'
        ],
        bodies: [
          'Каалаган файл, түшүнүк же ката тууралуу сураңыз. Мен жөн гана оңдоону эмес, себебин түшүндүрүп, иштеген мисал көрсөтөм.',
          'Текшерүү үчүн кодду, оңдоо үчүн катаны же түшүндүрүү үчүн түшүнүктү жабыштырыңыз. Мен сизди кадам сайын багыттайм.',
          'Маселени бөлүшүңүз. Мен аны бөлүктөргө бөлүп, ар бирин түшүндүрөм жана кийинкисин өзүңүз чече ала тургандай кылам.',
          'Биз кодду чогуу окуп, негизги себебин таап, кийинки жолу колдоно ала турган ой моделибизди түзөбүз.',
          'Теманы атаңыз же үзүндүнү жабыштырыңыз. Түшүндүрмөлөрдү, текст түрүндөгү диаграммаларды жана көнүгүү суроолорун күтүңүз.'
        ]
      },
      technical: {
        headlines: [
          'Шелл туташтырылды. Киргизүүнү күтүүдө.',
          'Агент цикли бош турат',
          'Жөнөтүүгө даяр',
          'Stdin ачык',
          'Куралдар инициализацияланды'
        ],
        bodies: [
          'Репозиторийдин жолун, ишке ашпаган тестти же стек изин бериңиз. Куралдар: fs, git, exec, search, patch, http.',
          'Курал чакырууларын иштетүү үчүн суроо жөнөтүңүз. Көп файлды түзөтүүнү, тесттерди иштетүүнү, гит операцияларын жана вебтен маалымат алууну колдойт.',
          'Тапшырманы киргизиңиз. Мен пландайм, куралдарды чакырам, натыйжаны текшерем. Журналдар түз агым менен көрсөтүлөт; өзгөртүүлөр колдонуудан мурун кайтарылат.',
          'Табигый тилдеги же структураланган буйруктарды кабыл алат. Адаттагы агым: окуу -> пландоо -> оңдоо -> тесттөө -> эсеп берүү.',
          'Файл системасы, терминал, гит, браузер, издөө. Өзгөртүүнү сүрөттөңүз; мен өзгөртүүлөрдү жана тесттин натыйжасын кайтарам.'
        ]
      },
      uwu: {
        headlines: [
          'Уву жардам берүүгө даяр!',
          'OpenAmer-сан угуп жатат',
          '*кичинекей клавиатура үндөрү*',
          'Келгиле, баарын чогуу оңдойлу!',
          'Буйругуңузду күтүп жатам!'
        ],
        bodies: [
          'Бузук файлды же максатты чаптаңыз~ мен окуйм, оңдойм жана текшерем, диффте кичинекей таман изи менен ово',
          'Мага тапшырманы айт, канчалык кичине болбосун~ мен таза коммиттерди жана жумшак рефакторингдерди убада кылам, нюу~',
          'Ката билдирүүңүздү бул жерге таштаңыз! Мен күнөөлүүнү табам, оңдойм жана артымда бактылуу тест топтомун калтырам ово',
          'Мага репо жолун же ката бер, мен аны оңдойм уву. Жаман кодго ачууланам, сага жакшы~',
          'Мен тесттерди иштетем, файлдарды түзөтөм жана карап кой деген PR ачам. Жөн гана айт, досум уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Бүгүн эмнени жылдырабыз?',
        'Эмне ойлойсуң?',
        'OpenAmer эмнени карашы керек?',
        'Кайдан баштайбыз?',
        'Эмнеге көңүл буруу керек?'
      ],
      bodies: [
        'Ката, тармак, план же чийки идея жөнөт. Мен репону текшерип, аны кийинки так кадамга айландырам.',
        'Кодду, суроону же кыйын болгон бөлүгүн алып кел. Өзгөртүүлөрдөн мурун кырдаалды түшүнөм.',
        'Тапшырманы, иштебей жаткан жолду же толук эмес планды жөнөт. Аны аракетке айландырууга жардам берем.',
        'Маселени, максатты же файлды алып кел. Мен адегенде текшерип, кийинки кадамды так кылам.',
        'Колуңдагы контекстти жөнөт. Аны планга же оңдоого айландырууга жардам берем.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режими күйүк. Эмне боюнча иштейбиз?',
        '${label} OpenAmer эмнени көрүшү керек?',
        '${label} режими даяр.',
        '${label} OpenAmer эмнени чечүүсү керек?',
        'Кайдан баштайбыз?'
      ],
      bodies: [
        'Тапшырманы, файлды же болжолдуу идеяны жөнөтүңүз. Жөндөлгөн үнүңүздү колдонуп, ишти ушул репого негиздеп аткарам.',
        'Контекстти же кыйналган жерин алып келиңиз. Сиз жөндөгөн мүнөзгө ылайыкташам.',
        'Маселени, файлды же идеяны жөнөтүңүз. Сиз жөндөгөн мүнөзгө ээрчийм.',
        'Тапшырманы ушул жерге таштаңыз. Ишти репого негиздеп аткарам.',
        'Контекстти бериңиз, мен ${label} режиминде жооп берем.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Көрүү',
    agent: 'Агент',
    help: 'Жардам',
    newSession: 'Жаңы сессия',
    settings: 'Жөндөөлөр',
    sidebar: 'Каптал панели',
    fileBrowser: 'Файл серептегичи',
    layoutEditor: 'Түзүлүш редактору',
    skills: 'Көндүмдөр',
    cron: 'Пландаштырылган иштер',
    profiles: 'Профилдер',
    agents: 'Агенттер',
    artifacts: 'Артефакттар',
    keybinds: 'Пернетақта ыкчам ачкычтары',
    about: 'OpenAmer тууралуу',
    search: 'Издөө',
    language: 'Тил',
    theme: 'Тема',
    themeLight: 'Жарык',
    themeDark: 'Караңгы',
    themeSystem: 'Система'
  }
})
