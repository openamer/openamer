import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// be — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const be = defineLocale({
  common: {
    apply: 'Прымяніць',
    back: 'Назад',
    save: 'Захаваць',
    saving: 'Захаванне…',
    cancel: 'Скасаваць',
    change: 'Змяніць',
    choose: 'Выбраць',
    clear: 'Ачысціць',
    close: 'Закрыць',
    collapse: 'Згарнуць',
    confirm: 'Пацвердзіць',
    connect: 'Падключыць',
    connecting: 'Падключэнне',
    continue: 'Працягнуць',
    copied: 'Скапіравана',
    copy: 'Капіраваць',
    copyFailed: 'Не ўдалося скапіраваць',
    delete: 'Выдаліць',
    docs: 'Дакументацыя',
    done: 'Гатова',
    error: 'Памылка',
    expand: 'Разгарнуць',
    failed: 'Не ўдалося',
    formatJson: 'Фарматаваць JSON',
    free: 'Бясплатна',
    loading: 'Загрузка…',
    notSet: 'Не зададзена',
    refresh: 'Абнавіць',
    remove: 'Выдаліць',
    replace: 'Замяніць',
    retry: 'Паўтарыць',
    run: 'Запусціць',
    send: 'Адаслаць',
    set: 'Задаць',
    skip: 'Прапусціць',
    update: 'Абнавіць',
    tryHint: term => `Спробуйце “${term}”`,
    on: 'Укл.',
    off: 'Выкл.'
  },
  fileMenu: {
    revealFinder: 'Паказаць у Finder',
    revealExplorer: 'Паказаць у File Explorer',
    revealFileManager: 'Адкрыць папку з файлам',
    revealInSidebar: 'Паказаць у дрэве файлаў',
    copyPath: 'Капіяваць шлях',
    copyRelativePath: 'Капіяваць адносны шлях',
    rename: 'Перайменаваць…',
    delete: 'Выдаліць',
    renameTitle: 'Перайменаваць',
    renameLabel: 'Новае імя',
    deleteTitle: name => `Выдаліць ${name}?`,
    deleteBody: 'Будзе перамешчаны ў Сметніцу — адтуль можна аднавіць.',
    pathCopied: 'Шлях скапіяваны'
  },
  boot: {
    ready: 'OpenAmer Desktop гатовы',
    desktopBootFailedWithMessage: message => `Запуск рабочага стола не ўдаўся: ${message}`,
    steps: {
      connectingGateway: 'Падключэнне да шлюза працоўнага стала',
      loadingSettings: 'Загрузка налад OpenAmer',
      loadingSessions: 'Загрузка нядаўніх сеансаў',
      startingDesktopConnection: 'Запуск падключэння да працоўнага стала',
      startingOpenAmerDesktop: 'Запуск OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'Фонавы працэс OpenAmer завяршыўся.',
      backgroundExitedDuringStartup: 'Фонавы працэс OpenAmer завяршыўся падчас запуску.',
      backendStopped: 'Серверная частка спынена',
      desktopBootFailed: 'Збой загрузкі працоўнага стала',
      gatewayConnectionLost: 'Страчана сувязь са шлюзам',
      gatewaySignInRequired: 'Патрабуецца ўваход у шлюз',
      ipcBridgeUnavailable: 'Мост IPC працоўнага стала недаступны.'
    },
    failure: {
      title: 'OpenAmer не змог запусціцца',
      description:
        'Фонавы шлюз не запусціўся. Паспрабуйце адзін з крокаў аднаўлення ніжэй. Нішто тут не выдаляе вашыя чаты ці налады.',
      remoteTitle: 'Патрабуецца ўваход у аддалены шлюз',
      remoteDescription:
        'Ваш сеанс аддаленага шлюза скончыўся. Увайдзіце зноў, каб падключыцца. Нішто тут не выдаляе вашыя чаты ці налады.',
      retry: 'Паўтарыць',
      repairInstall: 'Аднавіць усталяванне',
      useLocalGateway: 'Выкарыстоўваць лакальны шлюз',
      gatewaySettings: 'Налады шлюза',
      back: 'Назад',
      openLogs: 'Адкрыць журналы',
      repairHint: 'Аднаўленне зноў запускае ўсталявальнік і можа заняць некалькі хвілін на новай машыне.',
      remoteSignInHint: signInLabel =>
        `Выходзіць з захаванай сесіі аддаленнага браўзера, потым адкрывае ${signInLabel}. Выкарыстоўвайце лакальны шлюз, каб перайсці да ўбудаванага бэкенду.`,
      signOutAndSignIn: 'Выйсці і ўвайсці',
      remoteFailureHint: 'Праверце URL шлюза і ўваход у Наладах шлюза або пераключыцеся на лакальны шлюз.',
      hideRecentLogs: 'Схаваць нядаўнія журналы',
      showRecentLogs: 'Паказаць нядаўнія журналы',
      signedInTitle: 'Увайшлі',
      signedInMessage: 'Перападключэнне да аддаленага шлюза…',
      signInIncompleteTitle: 'Уваход не завершаны',
      signInIncompleteMessage: 'Акно ўваходу зачынена да завяршэння аўтэнтыфікацыі.',
      signInFailed: 'Памылка ўваходу',
      signInToRemoteGateway: 'Увайсці праз аддалены шлюз',
      signInWithProvider: provider => `Увайдзіце з ${provider}`,
      identityProvider: 'ваш пастаўшчык ідэнтычнасці'
    }
  },
  notifications: {
    region: 'Апавяшчэнні',
    hide: 'Схаваць',
    show: 'Паказаць',
    more: count => `${count} яшчэ ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Ачысціць усё',
    dismiss: 'Закрыць апавяшчэнне',
    details: 'Падрабязнасці',
    copyDetail: 'Капіяваць падрабязнасці',
    copyDetailFailed: 'Не ўдалося скапіяваць падрабязнасці апавяшчэння',
    backendOutOfDateTitle: 'Бэкенд састарэлы',
    backendOutOfDateMessage:
      'Ваш бэкенд OpenAmer састарэлы ў параўнанні з гэтай настольнай зборкай і можа працаваць няправільна. Абнавіце, каб сінхранізаваць іх.',
    installMethodUnsupportedTitle: 'Непадтрымоўваны спосаб усталявання',
    updateOpenAmer: 'Абнавіць OpenAmer',
    updateReadyTitle: 'Абнаўленне гатова',
    updateReadyMessage: count => `Доступны ${count} новыя змены${count === 1 ? '' : 's'}.`,
    seeWhatsNew: 'Паглядзець, што новага',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT патрабуе ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs адхіліў ключ API (401).',
      gatewayAuthFailed: 'Памылка аўтэнтыфікацыі шлюза — праверце API_SERVER_KEY.',
      methodNotAllowed:
        'Бэкенд працоўнага стала адхіліў запыт (405 Method Not Allowed). Паспрабуйце перазапусціць OpenAmer Desktop.',
      microphonePermission: 'Доступ да мікрафона забаронены.',
      openaiRejectedApiKey: 'OpenAI адхіліў ключ API.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI адхіліў API ключ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS патрабуе VOICE_TOOLS_OPENAI_KEY або OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'Наладзьце распазнаванне мовы для гласавога рэжыму.',
      couldNotStartSession: 'Не ўдалося пачаць галасавую сесію',
      microphoneAccessDenied: 'Доступ да мікрафона забаронены.',
      microphoneConstraintsUnsupported: 'Абмежаванні мікрафона не падтрымліваюцца гэтай прыладай.',
      microphoneFailed: 'Памылка мікрафона',
      microphoneInUse: 'Мікрафон ужо выкарыстоўваецца іншай праграмай.',
      microphonePermissionDenied: 'Дазвол на мікрафон адхілены.',
      microphoneStartFailed: 'Не ўдалося пачаць запіс з мікрафона.',
      microphoneUnsupported: 'Гэты рантайм не падтрымлівае запіс з мікрафона.',
      noMicrophone: 'Мікрафон не знойдзены.',
      noSpeechDetected: 'Маўленне не выяўлена',
      playbackFailed: 'Памылка прайгравання голасу',
      recordingFailed: 'Памылка запісу голасу',
      transcriptionFailed: 'Памылка транскрыпцыі голасу',
      transcriptionUnavailable: 'Галасавая транскрыпцыя пакуль недаступная.',
      tryRecordingAgain: 'Паспрабуйце запісаць яшчэ раз.',
      unavailable: 'Голас недаступны'
    },
    native: {
      approvalTitle: 'Патрэбна адабрэнне',
      approveAction: 'Адабрыць',
      rejectAction: 'Адхіліць',
      inputTitle: 'Патрэбны ўвод',
      inputBody: 'OpenAmer чакае вашага адказу.',
      turnDoneTitle: 'OpenAmer завершаны',
      turnDoneBody: 'Адказ гатовы.',
      turnErrorTitle: 'Ход не ўдаўся',
      backgroundDoneTitle: 'Фонавая задача завершана',
      backgroundFailedTitle: 'Фонавая задача не ўдалася',
      creditsTitle: 'Крэдыты'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Актыўнае праграмнае рандзарынг — знойдзены аддалены дысплей (${reason}). GPU паскарэнне адключана для прафілактакі мерцання.`
  },
  billingBlock: {
    titleOpenamer: 'Крэдыты OpenAmer скончыліся',
    titleProvider: provider => `Крэдыты скончыліся — ${provider}`,
    fallbackMessage: 'На вашым рахунку скончыліся крэдыты. Дадайце крэдыты, каб працягнуць.',
    openBilling: 'Адкрыць білінг',
    addCredits: 'Дадаць крэдыты',
    dismiss: 'Закрыць'
  },
  titlebar: {
    hideSidebar: 'Схаваць бакавую панэль',
    showSidebar: 'Паказаць бакавую панэль',
    search: 'Пошук',
    searchTitle: 'Пошук сесій, праглядаў і дзеянняў',
    swapSidebarSides: 'Пераставіць бакі бакавой панэлі',
    swapSidebarSidesTitle: 'Пераставіць сесіі і аглядальнік файлаў',
    hideRightSidebar: 'Схаваць правую бакавую панэль',
    showRightSidebar: 'Паказаць правую бакавую панэль',
    muteHaptics: 'Адключыць тактыльныя эфекты',
    unmuteHaptics: 'Уключыць тактыльныя эфекты',
    openSettings: 'Адкрыць налады',
    openStarmap: 'Адкрыць граф памяці',
    openKeybinds: 'Спалучэнні клавіш',
    layoutEditor: 'Рэдактар кампаноўкі',
    layoutEditorTitle: 'Рэдактар кампаноўкі — націсніце ⌘, каб скінуць кампаноўку',
    minimize: 'Згарнуць',
    maximize: 'Разгарнуць',
    closeWindow: 'Закрыць'
  },
  keybinds: {
    title: 'Спалучэнні клавіш',
    subtitle: open => `Клікніце па скроце для перавязкі · ${open} адкрывае гэту панэль зноў.`,
    search: 'Пошук спалучэнняў…',
    rebind: 'Перапрызначыць',
    reset: 'Скінуць да стандартных',
    resetAll: 'Скінуць усё',
    pressKey: 'Націсніце клавішу…',
    set: 'Усталяваць',
    conflictWith: label => `Таксама звязана з “${label}”`,
    categories: {
      composer: 'Кампазітар',
      profiles: 'Профілі',
      session: 'Сеанс',
      navigation: 'Навігацыя',
      view: 'Выгляд'
    },
    actions: {
      'keybinds.openPanel': 'Адкрыць спалучэнні клавіш',
      'nav.commandPalette': 'Адкрыць палітру каманд',
      'nav.commandCenter': 'Адкрыць цэнтр каманд',
      'nav.settings': 'Адкрыць налады',
      'nav.profiles': 'Адкрыць профілі',
      'nav.skills': 'Адкрыць навыкі',
      'nav.messaging': 'Адкрыць паведамленні',
      'nav.artifacts': 'Адкрыць артэфакты',
      'nav.cron': 'Адкрыць запланаваныя задачы',
      'nav.agents': 'Адкрыць агентаў',
      'session.new': 'Новы сеанс',
      'session.newTab': 'Новая ўкладка сеансу',
      'session.newWindow': 'Новае акно',
      'session.next': 'Наступны сеанс',
      'session.prev': 'Папярэдняя сесія',
      'session.slot.1': 'Перайсці да нядаўняй сесіі 1',
      'session.slot.2': 'Перайсці да нядаўняй сесіі 2',
      'session.slot.3': 'Перайсці да нядаўняй сесіі 3',
      'session.slot.4': 'Перайсці да нядаўняй сесіі 4',
      'session.slot.5': 'Перайсці да нядаўняй сесіі 5',
      'session.slot.6': 'Перайсці да нядаўняй сесіі 6',
      'session.slot.7': 'Перайсці да нядаўняй сесіі 7',
      'session.slot.8': 'Перайсці да нядаўняй сесіі 8',
      'session.slot.9': 'Перайсці да нядаўняй сесіі 9',
      'session.focusSearch': 'Пошук сесій',
      'session.togglePin': 'Замацаваць / адмацаваць бягучую сесію',
      'workspace.newWorktree': 'Новае працоўнае дрэва',
      'composer.focus': 'Фокус на полі ўводу',
      'composer.modelPicker': 'Адкрыць выбар мадэлі',
      'composer.voice': 'Пачаць / спыніць галасавую размову',
      'view.toggleSidebar': 'Пераключыць бакавую панэль сесій',
      'view.toggleRightSidebar': 'Пераключыць аглядальнік файлаў',
      'view.toggleReview': "Пераключыць панэль рэв'ю",
      'view.showFiles': 'Паказаць аглядальнік файлаў',
      'view.showTerminal': 'Пераключыць тэрмінал',
      'view.newTerminal': 'Новы тэрмінал',
      'view.nextTerminal': 'Наступны тэрмінал',
      'view.prevTerminal': 'Папярэдні тэрмінал',
      'view.closeTerminal': 'Закрыць тэрмінал',
      'view.terminalSelection': 'Адправіць выдзеленае з тэрмінала ў кампазітар',
      'view.closeTab': 'Закрыць укладку',
      'view.reopenTab': 'Адкрыць закрытую ўкладку',
      'view.flipPanes': 'Перамяніць бакі бакавой панэлі',
      'appearance.toggleMode': 'Пераключыць светлую / цёмную тэму',
      'profile.default': 'Перайсці на прафіль па змаўчанні',
      'profile.switch.1': 'Перайсці на профіль 1',
      'profile.switch.2': 'Перайсці на профіль 2',
      'profile.switch.3': 'Перайсці на профіль 3',
      'profile.switch.4': 'Перайсці на профіль 4',
      'profile.switch.5': 'Перайсці на профіль 5',
      'profile.switch.6': 'Перайсці на профіль 6',
      'profile.switch.7': 'Перайсці на профіль 7',
      'profile.switch.8': 'Перайсці на профіль 8',
      'profile.switch.9': 'Перайсці на профіль 9',
      'profile.switch.10': 'Пераключыцца на профіль 10',
      'profile.switch.11': 'Пераключыцца на профіль 11',
      'profile.switch.12': 'Пераключыцца на профіль 12',
      'profile.switch.13': 'Пераключыцца на профіль 13',
      'profile.switch.14': 'Пераключыцца на профіль 14',
      'profile.switch.15': 'Пераключыцца на профіль 15',
      'profile.switch.16': 'Пераключыцца на профіль 16',
      'profile.switch.17': 'Пераключыцца на профіль 17',
      'profile.switch.18': 'Пераключыцца на профіль 18',
      'profile.next': 'Наступны профіль',
      'profile.prev': 'Папярэдні профіль',
      'profile.toggleAll': 'Пераключыць прагляд усіх профіляў',
      'profile.create': 'Стварыць профіль',
      'composer.send': 'Адправіць паведамленне',
      'composer.newline': 'Уставіць новы радок',
      'composer.steer': 'Кіраваць бягучым ходам',
      'composer.queue': 'Паставіць паведамленне ў чаргу',
      'composer.sendQueued': 'Адправіць наступны ход з чаргі',
      'composer.mention': 'Спасылацца на файлы, папкі, URL',
      'composer.slash': 'Палітра каманд са слешам',
      'composer.help': 'Хуткая дапамога',
      'composer.history': 'Пераключыць панэль / гісторыю',
      'composer.cancel': 'Закрыць панэль · скасаваць запуск'
    }
  },
  language: {
    label: 'Мова',
    description: 'Выберыце мову інтэрфейсу працоўнага стала.',
    saving: 'Захаванне мовы…',
    saveError: 'Не ўдалося абнавіць мову',
    switchTo: 'Змяніць мову',
    searchPlaceholder: 'Пошук моў…',
    noResults: 'Мовы не знойдзены'
  },
  settings: {
    closeSettings: 'Закрыць налады',
    exportConfig: 'Экспартаваць канфігурацыю',
    importConfig: 'Імпартаваць канфігурацыю',
    resetToDefaults: 'Скінуць да стандартных',
    resetConfirm: 'Скінуць усе налады да стандартных значэнняў OpenAmer?',
    exportFailed: 'Не ўдалося экспартаваць',
    resetFailed: 'Не ўдалося скінуць',
    nav: {
      providers: 'Пастаўшчыкі',
      providerAccounts: 'Уліковыя запісы',
      providerApiKeys: 'Ключы API',
      providerCustomEndpoints: 'Карыстальніцкія канцавыя пункты',
      gateway: 'Шлюз',
      apiKeys: 'Інструменты і ключы',
      keybinds: 'Скароты клавіятуры',
      keysTools: 'Інструменты',
      keysSettings: 'Налады',
      mcp: 'МЦП',
      archivedChats: 'Архіваваныя чаты',
      about: 'Пра праграму',
      billing: 'Аплата',
      notifications: 'Апавяшчэнні',
      plugins: 'Плагіны',
      groups: {
        chat: 'Чат і адказы',
        connect: 'Доступ і ключы',
        behavior: 'Паводзіны',
        surface: 'Інтэрфейс',
        system: 'Сістэма'
      },
      appearanceViews: {
        display: 'Адлюстраванне',
        language: 'Мова',
        pet: 'Кампаньён',
        theme: 'Тэма'
      },
      modelViews: {
        main: 'Асноўная мадэль',
        fallback: 'Рэзервовыя мадэлі',
        auxiliary: 'Дапаможныя мадэлі',
        subagents: 'Субагенты',
        moa: 'Сумесь агентаў'
      }
    },
    plugins: {
      title: 'Плагіны працоўнага стала',
      blurb:
        'Пашырэнні інтэрфейсу, якія загружаюцца ў гэтую праграму — убудаваныя ў зборку або дададзеныя ў папку desktop-plugins (у тым ліку тыя, што запісвае OpenAmer). Адключэнне ў рэжыме рэальнага часу выгружае плагін, і гэта захоўваецца пасля перазапускаў.',
      count: n => `${n} ўсталяваны`,
      openFolder: 'Адкрыць папку плагінаў',
      rescan: 'Перасканаваць',
      reveal: 'Паказаць у файлавым менеджэры',
      enable: 'Уключыць',
      disable: 'Адключыць',
      failed: 'не ўдалося',
      empty: 'Яшчэ няма ўсталяваных плагінаў для працоўнага стала.',
      kinds: {
        bundled: 'убудаваны',
        disk: 'на дыску',
        runtime: 'час выканання'
      },
      manage: 'Кіраванне плагінамі агента'
    },
    notifications: {
      title: 'Апавяшчэнні',
      intro:
        "Сістэмныя апавяшчэнні працоўнага стала, асобныя ад усплываючых паведамленняў у праграме. Яны лакальныя для прылады — кожны камп'ютар захоўвае свае налады.",
      enableAll: 'Уключыць апавяшчэнні',
      enableAllDesc: 'Галоўны пераключальнік. Выключыце яго, каб адключыць усе апавяшчэнні ніжэй.',
      focusedHint: 'Апавяшчэнні аб завяршэнні спрацоўваюць толькі калі OpenAmer у фоне.',
      kinds: {
        approval: {
          label: 'Патрэбна адабрэнне',
          description: 'Каманда чакае, каб вы яе адабрылі або адхілілі.'
        },
        input: {
          label: 'Патрэбны ўвод',
          description: 'OpenAmer задаў пытанне або патрабуе пароль ці сакрэт.'
        },
        turnDone: {
          label: 'Адказ гатовы',
          description: 'Чарга завяршылася, пакуль OpenAmer быў у фоне.'
        },
        turnError: {
          label: 'Чарга не ўдалася',
          description: 'Чарга скончылася з памылкай.'
        },
        backgroundDone: {
          label: 'Фонавая задача завершана',
          description: 'Фонавая каманда тэрмінала завершана.'
        },
        credits: {
          label: 'Апавяшчэнні аб крэдытах',
          description: 'Доступ да крэдытаў прыпынены або адноўлены.'
        }
      },
      test: 'Адправіць тэставае апавяшчэнне',
      testTitle: 'OpenAmer',
      testBody: 'Апавяшчэнні працуюць.',
      testSent: 'Тэст адпраўлены. Калі нічога не з’явілася, праверце дазволы на апавяшчэнні ў АС і Focus/Не турбаваць.',
      testUnsupported: 'Гэтая сістэма не падтрымлівае натыўныя апавяшчэнні.',
      completionSoundTitle: 'Гук завяршэння',
      completionSoundDesc: 'Грае, калі ход агента завяршаецца. Выберыце прэсет і праслухайце яго тут.',
      completionSoundPreview: 'Праслухаць'
    },
    sections: {
      model: 'Мадэль',
      chat: 'Чат',
      appearance: 'Выгляд',
      workspace: 'Працоўная прастора',
      safety: 'Бяспека',
      memory: 'Памяць і кантэкст',
      voice: 'Голас',
      advanced: 'Пашыраныя'
    },
    searchPlaceholder: {
      about: 'Пра OpenAmer Desktop',
      config: 'Пошук налад...',
      gateway: 'Падключэнне да шлюза...',
      keys: 'Пошук ключоў API...',
      mcp: 'Пошук сервераў MCP...',
      sessions: 'Пошук архіўных сеансаў...'
    },
    modeOptions: {
      light: {
        label: 'Светлая',
        description: 'Яркія паверхні працоўнага стала'
      },
      dark: {
        label: 'Цёмная',
        description: 'Працоўная прастора з нізкім бляскам'
      },
      system: {
        label: 'Сістэма',
        description: 'Падладжвацца пад выгляд АС'
      }
    },
    appearance: {
      title: 'Знешні выгляд',
      intro:
        'Гэта налады адлюстравання толькі для працоўнага стала. Рэжым кіруе яркасцю; тэма — палітрай акцэнту і стылем паверхні чата.',
      colorMode: 'Колеравы рэжым',
      colorModeDesc: 'Выберыце фіксаваны рэжым або дазвольце OpenAmer прытрымлівацца налад сістэмы.',
      toolViewTitle: 'Паказ выклікаў інструментаў',
      toolViewDesc: 'Рэжым Product хавае сырыя даныя інструментаў; Technical паказвае поўны ўвод/вывад.',
      uiScaleTitle: 'Маштаб інтэрфейсу',
      uiScaleDesc: (percent: number) =>
        `Маштабуе тэкст і кіраванні ў вусёй праграме. Cmd/Ctrl з +, - і 0 таксама працуе. Бягучая: ${percent}%.`,
      translucencyTitle: 'Празрыстасць акна',
      translucencyDesc: 'Бачыце працоўны стол праз усё акно. Толькі macOS і Windows.',
      backdropTitle: 'Фон чата',
      backdropDesc: 'Ледзь прыкметная выява статуі за размовай.',
      embedsTitle: 'Убудаваныя ўстаўкі',
      embedsDesc:
        'Насычаныя прагляды загружаюцца з сайтаў трэціх бакоў (YouTube, X, …). «Спытаць» паказвае запаўняльнік, пакуль вы не дазволіце кожны; «Заўсёды» загружае іх аўтаматычна; «Выкл.» пакідае звычайныя спасылкі.',
      embedsAsk: 'Спытаць',
      embedsAlways: 'Заўсёды',
      embedsOff: 'Выкл.',
      embedsReset: (count: number) => `Скінуць ${count} дазволена ${count === 1 ? 'service' : 'services'}`,
      product: 'Прадукт',
      productDesc: 'Зразумелая чалавеку актыўнасць інструментаў з кароткімі зводкамі.',
      technical: 'Тэхнічны',
      technicalDesc: 'Уключаць сырыя аргументы/вынікі інструментаў і дэталі нізкага ўзроўню.',
      themeTitle: 'Тэма',
      themeDesc: 'Толькі палітры для працоўнага стала. Выбраны рэжым прымяняецца зверху.',
      themeProfileNote: profile => `Захавана для профіля ${profile} — кожны профіль захоўвае сваю тэму.`,
      installTitle: 'Усталяваць з VS Code',
      installDesc:
        'Устаўце ідэнтыфікатар пашырэння Marketplace (напр. dracula-theme.theme-dracula), каб пераўтварыць яго колерную тэму ў палітру працоўнага стала.',
      installPlaceholder: 'Выдатнік ад-on',
      installButton: 'Усталяваць',
      installing: 'Усталяванне…',
      installError: 'Не ўдалося ўсталяваць гэтую тэму.',
      installed: name => `Усталяваны “${name}”.`,
      removeTheme: 'Выдаліць тэму',
      importedBadge: 'Імпартавана',
      pet: {
        title: 'Гадунец',
        intro:
          'Прыміце анімаванага маскота petdex, які лунае над праграмай і рэагуе на дзеянні OpenAmer — бегае падчас выканання інструментаў, святкуе поспех і крыўдзіцца на памылкі.',
        restartHint:
          'Гадаванцам патрэбен хуткі перазапуск — праграма была запушчана да дадання гэтай функцыі. Закрыйце і зноў адкрыйце OpenAmer, потым вярніцеся сюды.',
        on: 'Укл.',
        off: 'Выкл.',
        scaleTitle: 'Памер',
        scaleDesc: 'Змяніце памер плаваючага маскота. Адразу прымяняецца ўсюды.',
        roamTitle: 'Блуканне',
        roamDesc: 'Дазвольце гадаванцу самастойна блукаць па акне ў час бяздзейнасці.',
        chooseTitle: 'Выберыце гадаванца',
        chooseDesc: 'Пасля выбару ён усталюецца (пры неабходнасці) і стане актыўным.',
        searchPlaceholder: 'Пошук гадаванцаў…',
        unreachable: 'Не ўдалося дасягнуць галерэі petdex. Праверце падключэнне і зноў адкрыйце гэтую старонку.',
        noMatch: query => `Няма дамоўных да “${query}”.`,
        installedTag: 'усталяваны',
        generatedTag: 'Згенеравана',
        countCapped: (cap, total) => `Паказваецца ${cap} з ${total} — набірайце для сужэння.`,
        count: n => `${n} дамоўны${n === 1 ? '' : 's'}.`,
        uninstall: name => `Адаліць ${name}`,
        delete: name => `Выдаліць ${name}`,
        deleteTitle: name => `Выдаліць ${name}?`,
        deleteBody: 'Гэта назаўсёды выдаліць гадаванца — яго нельга будзе ўсталяваць зноў.',
        deleteConfirm: 'Выдаліць',
        rename: name => `Перайменаваць ${name}`,
        renameTitle: 'Перайменаваць гадаванца',
        renamePlaceholder: 'Назавіце гадаванца',
        renameSave: 'Захаваць',
        exportPet: name => `Экспартаваць ${name}`,
        adoptFailed: slug => `Немагчыма усынавіць ${slug}`,
        uninstallFailed: slug => `Немагчыма адаліць ${slug}`,
        renameFailed: slug => `Немагчыма перайменаваць ${slug}`,
        exportFailed: slug => `Немагчыма экспартаваць ${slug}`,
        noneAvailable: 'Зараз няма гадаванцаў, якіх можна ўключыць.',
        turnOnFailed: 'Не ўдалося ўключыць гадаванца.',
        turnOffFailed: 'Не ўдалося выключыць гадаванца.'
      },
      themeDescriptions: {
        cyberpunk: 'Неонава-зялёны на чорным — матрычны тэрмінал',
        ember: 'Цёплы малінавы і бронзавы — атмасфера кузні',
        midnight: 'Глыбокі сіне-фіялетавы з халоднымі акцэнтамі',
        mono: 'Чыстая шэрая шкала — мінімалістычна і засяроджана',
        openamer: 'Шкляныя нейтральныя тоны з сінімі акцэнтамі OpenAmer',
        'openamer-2026': 'Нейтральныя шэрыя, амаль чорныя дзеянні, кампазітар-пілюля — стандарт 2026',
        slate: 'Халодны сланцава-блакітны — тэма, сфокусаваная на распрацоўніку',
        'openamer-2027':
          'Шматпластовае папяровае палатно, абсідыяна-чорны колер, адзін сіні сігнал — стандарт 2027 года'
      },
      themeSearchPlaceholder: 'Пошук вашых тэм або ў VS Code Marketplace…',
      themeMarketplaceTag: 'З VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer Десктоп',
      version: value => `Версія ${value}`,
      versionUnavailable: 'Версія недаступная',
      updates: 'Абнаўленні',
      checkNow: 'Праверыць зараз',
      checking: 'Праверка…',
      seeWhatsNew: 'Што новага',
      updateNow: 'Абнавіць зараз',
      releaseNotes: 'Нататкі да выпуску',
      onLatest: 'У вас апошняя версія.',
      installing: 'Зараз усталёўваецца абнаўленне.',
      cantUpdate: 'Гэтая зборка не можа абнавіцца знутры праграмы.',
      cantReach: 'Не ўдалося звязацца з серверам абнаўленняў.',
      tapCheck: 'Націсніце «Праверыць зараз», каб шукаць абнаўленні.',
      updateReady: count => `Новае абнаўленне гатовае (з ${count} зменамі${count === 1 ? '' : 's'}).`,
      lastChecked: age => `Апошняе праверка ${age}`,
      justNowSuffix: '· толькі што',
      automaticUpdates: 'Аўтаматычныя абнаўленні',
      automaticUpdatesDesc: 'OpenAmer аўтаматычна правярае абнаўленні ў фоне і паведамляе, калі яно гатова.',
      branchCommit: (branch, commit) => `Ветка ${branch} · Каміт ${commit}`,
      never: 'ніколі',
      justNow: 'толькі што',
      minAgo: count => `${count} хв. таму`,
      hoursAgo: count => `${count} гад. таму`,
      daysAgo: count => `${count} дн. таму`
    },
    config: {
      none: 'Няма',
      noneParen: '(няма)',
      builtinOnly: 'Толькі ўбудаваныя',
      notSet: 'Не зададзена',
      commaSeparated: 'значэнні праз коску',
      loading: 'Загрузка канфігурацыі OpenAmer...',
      emptyTitle: 'Няма што наладжваць',
      emptyDesc: 'У гэтым раздзеле няма налад, якія можна змяніць.',
      failedLoad: 'Не ўдалося загрузіць налады',
      autosaveFailed: 'Не ўдалося аўтазахаваць',
      imported: 'Канфігурацыя імпартавана',
      invalidJson: 'Няправільны JSON канфігурацыі',
      keepAwakeTitle: "Не даваць камп'ютару заснуць",
      keepAwakeDesc:
        'Не давайце гэтай машыне засынаць, каб доўгія або начныя запускі працягваліся. Дысплей можа па-ранейшаму цьмянець.'
    },
    credentials: {
      pasteKey: 'Уставіць ключ',
      pasteLabelKey: label => `Устаўце ключ ${label}`,
      optional: 'Неабавязкова',
      enterValueFirst: 'Спачатку ўвядзіце значэнне.',
      couldNotSave: 'Не ўдалося захаваць уліковыя даныя.',
      remove: 'Выдаліць',
      getKey: 'Атрымаць ключ',
      saving: 'Захаванне'
    },
    envActions: {
      actionsFor: label => `Дзеянні для ${label}`,
      credentialActions: 'Дзеянні з уліковымі дадзенымі',
      manageInKeys: 'Кіраваць у API Keys',
      docs: 'Дакументацыя',
      hideValue: 'Схаваць значэнне',
      revealValue: 'Паказаць значэнне',
      replace: 'Замяніць',
      set: 'Усталяваць',
      clear: 'Ачысціць'
    },
    gateway: {
      loading: 'Загрузка налад шлюза...',
      unavailableTitle: 'Налады шлюза недаступныя',
      unavailableDesc: 'Маст IPC працоўнага стала не адкрывае налады шлюза.',
      title: 'Падключэнне да шлюза',
      envOverride: 'перакрыццё env',
      intro:
        'OpenAmer Desktop па змаўчанні запускае ўласны лакальны шлюз. Выкарыстоўвайце аддалены шлюз, калі хочаце, каб гэтая праграма кіравала ўжо запушчаным бэкэндам OpenAmer на іншай машыне або за давераным праксі. Выберыце профіль ніжэй, каб даць яму ўласны аддалены хост.',
      appliesTo: 'Прымяняецца да',
      allProfiles: 'Усе профілі',
      defaultConnection: 'Падключэнне па змаўчанні для кожнага профілю, які не мае ўласнага перакрыцця.',
      profileConnection: profile =>
        `Злучэнне выкарыстоўваецца толькі калі “${profile}” — актыwny профіль. Абярыце «Выкарыстоўваць стандартны шлюз», каб выдаліць яго перавызначэнне.`,
      envOverrideTitle: 'Гэтай сесіяй працоўнага стала кіруюць зменныя асяроддзя.',
      envOverrideDesc:
        'Скідзьце OPENAMER_DESKTOP_REMOTE_URL і OPENAMER_DESKTOP_REMOTE_TOKEN, каб выкарыстоўваць захаваную настройку ніжэй.',
      modeTitle: 'Рэжым злучэння',
      localTitle: 'Лакальны шлюз',
      localDesc: 'Запусціць прыватны бэкэнд OpenAmer на localhost. Гэта стандарт і працуе афлайн.',
      inheritTitle: 'Выкарыстоўваць прадвызначаны шлюз',
      inheritDesc: 'Выдаліць перавызначэнне профілю і выкарыстоўваць прадвызначанае злучэнне.',
      remoteTitle: 'Аддалены шлюз',
      remoteDesc: 'Падключыць гэтую настольную абалонку да аддаленага бэкэнда OpenAmer.',
      remoteAuthHint:
        'Хостынгавыя шлюзы выкарыстоўваюць OAuth або імя карыстальніка і пароль; самастойна размешчаныя могуць выкарыстоўваць токен сеансу.',
      cloudTitle: 'OpenAmer Клaуд',
      cloudDesc: 'Увайдзіце адзін раз у OpenAmer Cloud і выберыце агентаў вашага акаўнта — не трэба ўстаўляць URL.',
      cloudSignInTitle: 'OpenAmer Клaуд',
      cloudSignIn: 'Увайсці ў OpenAmer Cloud',
      cloudSignedIn: 'Вы ўвайшлі ў OpenAmer Cloud',
      cloudNeedsSignIn: 'Увайдзіце ў OpenAmer Cloud, каб убачыць агентаў вашага акаўнта.',
      cloudSignedInDesc: 'Вы ўвайшлі. Выберыце агента ніжэй; сеанс абнаўляецца аўтаматычна.',
      cloudAgentsTitle: 'Вашы агенты',
      cloudOrgPickerTitle: 'Выберыце арганізацыю',
      cloudOrgSelect: 'Выбраць',
      cloudOrgChange: 'Змяніць арганізацыю',
      cloudOrgRole: role => `Роля: ${role}`,
      cloudLoadingAgents: 'Загрузка вашых агентаў…',
      cloudNoAgents: {
        before: 'На гэтым уліковым запісе не знойдзены агенты. Стварыце аднаго ў',
        linkText: 'Партал OpenAmer',
        after: ', затым абнавіце.'
      },
      cloudRefresh: 'Абнавіць',
      cloudConnect: 'Падключыць',
      cloudConnecting: 'Падключэнне…',
      cloudDiscoverFailed: 'Не ўдалося загрузіць вашыя агенты OpenAmer Cloud',
      cloudConnectFailed: 'Не ўдалося падключыцца да гэтага агента',
      cloudSignInFailed: 'Не ўдалося ўвайсці ў OpenAmer Cloud',
      cloudSignedOutTitle: 'Вы выйшлі з OpenAmer Cloud',
      cloudSignedOutMessage: 'Сеанс OpenAmer Cloud ачышчаны.',
      cloudConnectedTitle: 'Падключана',
      cloudConnectedPill: 'Падключана',
      cloudConnectedTo: name => `Падключана да ${name}.`,
      cloudAgentProvisioning: 'Падрыхтоўка…',
      cloudStatusLabel: status => `Статус: ${status}`,
      remoteUrlTitle: 'Аддалены URL',
      remoteUrlDesc:
        'Базовы URL для бэкенда аддаленай панэлі кіравання. Падтрымліваюцца прэфіксы шляху, напрыклад /openamer.',
      probing: 'Праверка аўтэнтыфікацыі гэтага шлюза…',
      probeError:
        "Пакуль не ўдалося звязацца з гэтым шлюзам. Праверце URL — метад аўтэнтыфікацыі з'явіцца, калі ён адкажа.",
      signedIn: 'Вы ўвайшлі',
      signIn: 'Увайсці',
      signOut: 'Выйсці',
      signInWith: provider => `Увайсці з ${provider}`,
      authTitle: 'Аўтэнтыфікацыя',
      authSignedInPassword:
        'Гэты шлюз выкарыстоўвае імя карыстальніка і пароль. Вы ўвайшлі; сеанс абнаўляецца аўтаматычна.',
      authSignedInOauth: 'Гэты шлюз выкарыстоўвае OAuth. Вы ўвайшлі; сеанс абнаўляецца аўтаматычна.',
      authNeedsPassword:
        'Гэты шлюз выкарыстоўвае імя карыстальніка і пароль. Увайдзіце, каб аўтарызаваць гэту праграму для ПК.',
      authNeedsOauth: provider =>
        `Гэта шлюз выкарыстоўвае OAuth. Увайдзіце з ${provider}, каб дазволіць гэтаму настольнай праграме.`,
      tokenTitle: 'Токен сеансу',
      tokenDesc:
        'Токен сеансу панэлі кіравання для доступу праз REST і WebSocket. Пакіньце пустым, каб пакінуць захаваны токен.',
      existingToken: value => `Існуючы токен ${value}`,
      savedToken: 'захавана',
      pasteSessionToken: 'Уставіць токен сеансу',
      testRemote: 'Праверыць аддалена',
      saveForRestart: 'Захаваць для наступнага перазапуску',
      saveAndReconnect: 'Захаваць і перападключыцца',
      diagnostics: 'Дыягностыка',
      diagnosticsDesc: 'Паказаць desktop.log у файлавым мэнэджары — карысна, калі шлюз не запускаецца.',
      openLogs: 'Адкрыць журналы',
      incompleteTitle: 'Налады аддаленага шлюза няпоўныя',
      incompleteSignIn: 'Увядзіце аддалены URL і ўвайдзіце перад пераключэннем на аддалены.',
      incompleteToken: 'Увядзіце аддалены URL і токен сеансу перад пераключэннем на аддалены.',
      incompleteSignInTest: 'Увядзіце аддалены URL і ўвайдзіце перад праверкай.',
      incompleteTokenTest: 'Увядзіце аддалены URL і токен сеансу перад праверкай.',
      enterUrlFirst: 'Спачатку ўвядзіце аддалены URL.',
      restartingTitle: 'Злучэнне шлюза перазапускаецца',
      savedTitle: 'Налады шлюза захаваны',
      restartingMessage:
        'OpenAmer Desktop перазлучыцца з выкарыстаннем захаваных налад — абалонка застанецца адкрытай.',
      savedMessage: 'Захавана для наступнага перазапуску.',
      connectedTo: (baseUrl, version) => `Падключана да ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'Аддалены шлюз даступны',
      signedOutTitle: 'Выхад выкананы',
      signedOutMessage: 'Сеанс аддаленага шлюза ачышчаны.',
      failedLoad: 'Не ўдалося загрузіць налады шлюза',
      signInFailed: 'Не ўдалося ўвайсці',
      signOutFailed: 'Не ўдалося выйсці',
      testFailed: 'Тэст аддаленага шлюза не ўдаўся',
      applyFailed: 'Не ўдалося ўжыць налады шлюза',
      saveFailed: 'Не ўдалося захаваць налады шлюза',
      sshTitle: 'Падключыцца праз SSH',
      sshDesc:
        'OpenAmer запускаецца на аддаленым хасте праз SSH і тунэлюецца ў гэтую праграму — нічога не трэба запускаць ці адкрываць самастойна. Патрабуецца працоўны SSH-доступ па ключы да хоста.',
      sshTrustHint: 'Першы прадстаўлены ключ хоста давяраецца і замацоўваецца; наступныя змены адхіляюцца.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host або псеўданім Host з ~/.ssh/config.',
      sshHostPick: 'Выберыце хост…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: 'Псеўданім хоста з ~/.ssh/config або «Уласны», каб увесці ўручную.',
      sshHostCustom: 'Уласны (увесці ўручную)…',
      sshUserTitle: 'Карыстальнік',
      sshUserDesc: 'Пуста = ~/.ssh/config або ваш бягучы карыстальнік.',
      sshUserPlaceholder: 'з ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Пуста = 22 або порт з ~/.ssh/config.',
      sshKeyTitle: 'Файл ключа',
      sshKeyDesc: 'Шлях да прыватнага ключа. Пуста = ssh-agent або ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Шлях да OpenAmer (неабавязкова)',
      sshOpenAmerPathDesc: 'Поўны шлях да аддаленага бінарніка openamer. Пуста = аўтавызначэнне.',
      sshOpenAmerPathPlaceholder: 'аўтавызначэнне',
      sshTestConnection: 'Праверыць SSH',
      sshConnect: 'Падключыцца',
      sshButtonsHint: 'Захаванне прымяніцца пры наступным запуску. Падключэнне перападключыцца цяпер.',
      sshReachable: (host, platform) => `Доступны: ${host} (${platform}) — OpenAmer знойдзены`,
      sshIncompleteHost: 'Увядзіце хост SSH перад падключэннем.',
      sshErrUnreachable: 'Не ўдалося дасягнуць гэтага хоста праз SSH. Праверце хост, порт і вашу сетку.',
      sshErrAuth:
        'Памылка аўтэнтыфікацыі SSH. Загрузіце ключ у ssh-agent (ssh-add) або задайце IdentityFile у ~/.ssh/config — OpenAmer запускае ssh неінтэрактыўна.',
      sshErrHostKey:
        'Ключ хоста ЗМЯНІЎСЯ з моманту апошняга падключэння. Пераканайцеся, што гэта чакана, затым выканайце ssh-keygen -R <host> і падключыцеся зноў.',
      sshErrNotInstalled:
        'OpenAmer не ўсталяваны на аддаленым хосце. Усталюйце яго там (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) або задайце шлях OpenAmer.',
      sshErrPlatform:
        'Непадтрымліваемая аддаленая платформа. Рэжым SSH OpenAmer Desktop падтрымлівае аддаленыя хасты Linux, macOS і Windows.',
      sshErrTimeout: 'Час чакання SSH-злучэння выйшаў. Хост можа быць недасягальны або ў рэжыме сну.',
      sshErrUpdateRequired: 'Абнавіце OpenAmer на аддаленым хосце перад падключэннем праз Desktop SSH.',
      sshErrUnknown: 'Не ўдалося падключыцца па SSH.'
    },
    keys: {
      loading: 'Загрузка ключоў API і ўліковых даных...',
      failedLoad: 'Не ўдалося загрузіць ключы API',
      empty: 'У гэтай катэгорыі пакуль нічога не наладжана.'
    },
    mcp: {
      loading: 'Загрузка сервераў MCP...',
      failedLoad: 'Не ўдалося загрузіць канфігурацыю MCP',
      nameRequiredTitle: 'Патрабуецца назва',
      nameRequiredMessage: 'Задайце ключ канфігурацыі для гэтага сервера MCP.',
      objectRequired: "Канфігурацыя сервера павінна быць JSON-аб'ектам",
      invalidJson: 'Няправільны JSON MCP',
      saveFailed: 'Не ўдалося захаваць',
      removeFailed: 'Не ўдалося выдаліць',
      gatewayUnavailableTitle: 'Шлюз недаступны',
      gatewayUnavailableMessage: 'Перападключыце шлюз перад перазагрузкай MCP.',
      reloadedTitle: 'Інструменты MCP перазагружаны',
      reloadedMessage: 'Новыя схемы інструментаў прымяняюцца ў новых хадах.',
      reloadFailed: 'Не ўдалося перазагрузіць MCP',
      savedTitle: 'Сервер захаваны',
      savedMessage: name => `${name} прымяняецца пасля перазагрузкі MCP.`,
      newServer: 'Новы сервер',
      reload: 'Перазагрузіць MCP',
      reloading: 'Перазагрузка...',
      emptyTitle: 'Няма сервераў MCP',
      emptyDesc: 'Дадайце stdio- або HTTP-сервер для доступу да інструментаў MCP.',
      disabled: 'адключана',
      editServer: 'Рэдагаваць сервер',
      name: 'Назва',
      serverJson: 'JSON сервера',
      remove: 'Выдаліць',
      saveServer: 'Захаваць сервер',
      test: 'Праверыць злучэнне',
      testing: 'Праверка...',
      testOk: count => `Падключана — даступны інструмент ${count}${count === 1 ? '' : 's'}`,
      testFailed: 'Не ўдалося злучыцца',
      enableServer: name => `Уключыць ${name}`,
      disableServer: name => `Выключыць ${name}`,
      serverEnabled: name => `${name} уключана — дзейнічае для новых сесій.`,
      serverDisabled: name => `${name} выключана — дзейнічае для новых сесій.`,
      toggleFailed: name => `Не ўдалося пераключыць ${name}`,
      tabServers: 'Серверы',
      tabCatalog: 'Каталог',
      catalogLoading: 'Загрузка каталога MCP...',
      catalogLoadFailed: 'Не ўдалося загрузіць каталог MCP',
      catalogEmpty: 'Няма даступных запісаў каталога.',
      catalogInstalled: 'Устаноўлена',
      catalogEnabled: 'Уключана',
      catalogNeedsInstall: 'Патрэбна збудаць',
      catalogInstall: 'Усталяваць',
      catalogInstalling: 'Устаноўка...',
      catalogInstallStarted: name => `Усталёўваецца ${name}... будзе дзейнічаць для новых сесій пасля завяршэння.`,
      catalogInstallFailed: name => `Не ўдалося ўсталяваць ${name}`,
      catalogEnvPrompt: name => `${name} патрабуе ўліковыя запісы`,
      catalogEnvRequired: 'Запоўніце неабходныя значэнні перад устаноўкай.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} уключана`,
      statusConnecting: 'Падключэнне…',
      statusNeedsAuth: 'Патрэбная аўтэнтыфікацыя',
      statusError: 'Памылка',
      statusOff: 'Выкл.',
      allServers: 'Усе серверы',
      authenticatedTitle: 'Аўтэнтыфікаваны',
      authenticatedMessage: (server, count) => `${server}: ${count} інструментаў`,
      waitingForBrowser: 'Чаканне браўзера…',
      authenticate: 'Аўтэнтыфікаваць',
      unsavedConnect: 'Незахавана — захавайте mcp.json, каб падключыцца.',
      enableTool: tool => `Уключыць ${tool}`,
      disableTool: tool => `Выключыць ${tool}`,
      noOutput: 'Пакуль няма вываду.'
    },
    model: {
      loading: 'Загрузка канфігурацыі мадэлі...',
      appliesDesc:
        'Прымяняецца да новых сесій. Выкарыстоўвайце выбар мадэлі ў полі ўводу, каб імкненна змяніць актыўны чат.',
      provider: 'Правайдэр',
      model: 'Мадэль',
      applying: 'Прымяняецца...',
      defaultsLabel: 'Прадвызначэнні',
      reasoning: 'Разважанне',
      reasoningOff: 'Выкл.',
      defaultsFailed: 'Не ўдалося захаваць прадвызначэнні мадэлі',
      auxiliaryTitle: 'Дапаможныя мадэлі',
      resetAllToMain: 'Скінуць усе на асноўную',
      auxiliaryDesc:
        'Дапаможныя задачы па змаўчанні выконваюцца на асноўнай мадэлі. Прызначце асобную мадэль любой задачы, каб перакрыць.',
      setToMain: 'Усталяваць як асноўную',
      change: 'Змяніць',
      autoUseMain: 'аўта · выкарыстоўваць асноўную мадэль',
      providerDefault: '(прадвызначэнне пастаўшчыка)',
      fallbackAdd: 'Дадаць рэзервовую',
      fallbackEmpty: 'Няма рэзервовых мадэляў — выкарыстоўваецца мадэль па змаўчанні, пакуль яна не выйдзе з ладу.',
      notInCatalog: 'не ўваходзіць у спіс мадэляў гэтага пастаўшчыка — выклікі могуць перайсці на рэзервовую.',
      tasks: {
        vision: {
          label: 'Бачанне',
          hint: 'Аналіз выяў'
        },
        web_extract: {
          label: 'Выманне з вэб',
          hint: 'Рэзюмаванне старонкі'
        },
        compression: {
          label: 'Сцісканне',
          hint: 'Ушчыльненне кантэксту'
        },
        skills_hub: {
          label: 'Цэнтр навыкаў',
          hint: 'Пошук навыкаў'
        },
        approval: {
          label: 'Адабрэнне',
          hint: 'Разумнае аўтаадабрэнне'
        },
        mcp: {
          label: 'МЦП',
          hint: 'Маршрутызацыя інструментаў MCP'
        },
        title_generation: {
          label: 'Генерацыя назваў',
          hint: 'Назвы сесій'
        },
        curator: {
          label: 'Куратар',
          hint: 'Агляд выкарыстання навыкаў'
        }
      },
      moaDesc:
        'Наладзьце іменаваныя прэсеты, якія адлюстроўваюцца як мадэлі ў пастаўшчыку Mixture of Agents. Агрэгатар — гэта выканаўчая мадэль: ён выконвае кожны крок цыкла інструментаў, і большасць выдаткаў выканання налічваецца на яго пастаўшчыка.',
      staleAux: (count, names, provider) =>
        `${count} дапаможная задача ${count === 1 ? '' : 's'} (${names}) усё яшчэ выконваецца на ${provider}, а не на вашай асноўнай мадэлі.`,
      otherProviders: 'іншыя пастаўшчыкі',
      setDefault: 'Зрабіць змаўчаннем',
      addPreset: 'Дадаць прэсет',
      addReference: 'Дадаць рэферэнсную мадэль',
      aggregator: 'Агрэгатар'
    },
    providers: {
      connectAccount: 'Падключыць уліковы запіс',
      haveApiKey: 'Ёсць ключ API?',
      intro:
        'Увайдзіце праз падпіску — не трэба капіяваць ключ API. OpenAmer запускае ўваход праз браўзер для вас прама тут, у праграме.',
      connected: 'Падключана',
      collapse: 'Згарнуць',
      connectAnother: 'Падключыць іншага пастаўшчыка',
      otherProviders: 'Іншыя пастаўшчыкі',
      disconnect: 'Адключыць',
      disconnectInTerminal: 'Адключыць (выконвае каманду выдалення ў тэрмінале)',
      removeConfirm: provider => `Выдаліць ${provider}?`,
      removeExternalGeneric: provider => `${provider} кіравацца сваім CLI — выдаліце яго там.`,
      removeKeyManaged: provider => `${provider} канфігураваецца з API-ключа. Выдаліце яго з API-кляўцаў.`,
      removeTerminalConfirm: (provider, command) =>
        `Адключыць ${provider}? Гэта запусціць "${command}" у термінале для ачышчэння ўліковога запісу.`,
      removeTerminalRunning: provider => `Выконваецца адключэнне ${provider} у термінале…`,
      removedTitle: 'Акаўнт выдалены',
      removedMessage: provider => `${provider} выдалена.`,
      failedRemove: provider => `Немагчыма выдаліць ${provider}`,
      noProviderKeys: 'Няма даступных API-ключаў пастаўшчыка.',
      searchKeys: 'Пошук пастаўшчыкоў…',
      noKeysMatch: 'Няма пастаўшчыкоў, якія адпавядаюць пошуку.',
      localEndpoint: {
        title: 'Лакальны / уласны endpoint',
        description:
          'Наладзьце OpenAmer на любы сумяшчальны з OpenAI endpoint (Zyphra, vLLM, llama.cpp, Ollama і інш.).'
      },
      loading: 'Загрузка пастаўшчыкоў...'
    },
    sessions: {
      loading: 'Загрузка архіўных сеансаў…',
      archivedTitle: 'Архіўныя сеансы',
      archivedIntro:
        'Архіўныя размовы схаваныя ў бакавой панэлі, але захоўваюць усе паведамленні. Каб заархіваць размову, націсніце на яе ў бакавой панэлі з Ctrl/⌘.',
      emptyArchivedTitle: 'Нічога не архівавана',
      emptyArchivedDesc: 'Адпраўце чат у архіў, каб схаваць яго тут.',
      unarchive: 'Вярнуць з архіву',
      deletePermanently: 'Выдаліць назаўсёды',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Адноўлена',
      deleteConfirm: title => `Назаўжды выдаліць "${title}"? Гэта нельга скасаваць.`,
      autoArchiveTitle: 'Аўтаархіваваць неактыўныя чаты',
      autoArchiveDesc:
        'Аўтаматычна архіваваць чаты, якія вы даўно не адкрывалі. Замацаваныя чаты ніколі не архівуюцца, і нічога не выдаляецца — архіўныя чаты проста пераносяцца сюды.',
      autoArchiveDaysLabel: 'Архіваваць праз',
      autoArchiveDaysUnit: 'дзён неактыўнасці',
      autoArchiveFailed: 'Не ўдалося абнавіць аўтаархіў',
      defaultDirTitle: 'Каталог праекта па змаўчанні',
      defaultDirDesc:
        'Новыя сеансы пачынаюцца ў гэтай папцы, калі вы не выбераце іншую. Пакіньце не зададзеным, каб выкарыстоўваць хатні каталог.',
      defaultDirUpdated:
        'Каталог праекта па змаўчанні абноўлены — пачніце новую размову (Ctrl/⌘+N), каб змена ўступіла ў сілу',
      defaultsTo: label => `Па змаўчанні ${label}.`,
      change: 'Змяніць',
      choose: 'Выбраць',
      clear: 'Ачысціць',
      notSet: 'Не зададзена',
      failedLoad: 'Не ўдалося загрузіць архіўныя сеансы',
      unarchiveFailed: 'Не ўдалося выняць з архіва',
      deleteFailed: 'Не ўдалося выдаліць',
      updateDirFailed: 'Не ўдалося абнавіць каталог па змаўчанні',
      clearDirFailed: 'Не ўдалося ачысціць каталог па змаўчанні'
    },
    toolsets: {
      loadingConfig: 'Загрузка канфігурацыі',
      savedTitle: 'Уліковыя даныя захаваны',
      savedMessage: key => `${key} абнаўлена.`,
      removedTitle: 'Уліковыя даныя выдалены',
      removedMessage: key => `${key} выдалена.`,
      failedSave: key => `Не ўдалося захаваць ${key}`,
      failedRemove: key => `Не ўдалося выдаліць ${key}`,
      failedReveal: key => `Не ўдалося паказаць ${key}`,
      removeConfirm: key => `Выдаліць ${key} з .env?`,
      set: 'Зададзена',
      notSet: 'Не зададзена',
      selectedTitle: 'Правайдэр выбраны',
      selectedMessage: provider => `${provider} зараз актыўная.`,
      failedSelect: provider => `Не ўдалося выбраць ${provider}`,
      failedLoad: 'Не ўдалося загрузіць канфігурацыю інструмента',
      noProviderOptions:
        'Гэты набор інструментаў не мае параметраў правайдэра — уключыце яго, і ён будзе працаваць з вашымі бягучымі наладамі.',
      noProviders: 'Зараз для гэтага набору інструментаў няма даступных правайдэраў.',
      ready: 'Гатова',
      needsSignIn: 'Патрабуецца ўваход',
      needsSetup: 'Патрабуецца наладка',
      openamerIncluded: 'Уключана ў падпіску OpenAmer — увайдзіце ў OpenAmer Portal, каб актываваць.',
      openamerAuthNeededTitle: 'Увайсці ў OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} захавана, але не актывізуецца, пакуль вы не ўвайшлі ў OpenAmer Portal.`,
      openamerAuthSignIn: 'Увайсці',
      openamerAuthDoneTitle: 'OpenAmer Portal падключаны',
      openamerAuthDoneMessage: 'Бэкенды вашай падпіскі цяпер актыўныя.',
      openamerAuthFailed: 'Уваход у OpenAmer Portal не завершаны',
      noApiKeyRequired: 'Ключ API не патрабуецца.',
      postSetupHint: step =>
        `Гэты бэкенд патрабуе адноразову ўсталёўку (${step}). Працуе на гэтай машыне — можа заняць некалькі хвілін.`,
      postSetupInstalledHint: 'Усталявана. Паўторна запусціце наладку, толькі калі нешта не працуе.',
      postSetupRun: 'Запусціць наладку',
      postSetupRerun: 'Паўторна запусціць наладку',
      postSetupInstalled: 'Усталявана',
      postSetupRunning: 'Усталяванне…',
      postSetupStarting: 'Запуск…',
      postSetupCompleteTitle: 'Наладка завершана',
      postSetupCompleteMessage: step => `${step} ўсталявана.`,
      postSetupErrorTitle: 'Наладка завершана з памылкамі',
      postSetupErrorMessage: step => `Праверце журнал ${step}.`,
      postSetupFailed: step => `Не ўдалося запусціць наладку ${step}`,
      webSearchActive: backend => `Пошук: ${backend}`,
      webExtractActive: backend => `Распакаваць: ${backend}`,
      webCapabilityUnset: 'не зададзена',
      webUseForSearch: 'Выкарыстоўваць для пошуку',
      webUseForExtract: 'Выкарыстоўваць для вымання',
      webUsedForSearch: 'Бэкенд пошуку',
      webUsedForExtract: 'Бэкенд вымання',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} зараз апрацоўвае вэб-${capability}.`,
      failedSelectCapability: provider => `Не ўдалося ўсталяваць ${provider}`,
      loadingModels: 'Загрузка каталога мадэляў...',
      modelSectionTitle: 'Мадэль',
      modelCount: count => `мадэль ${count}${count === 1 ? '' : 's'}`,
      modelInUse: 'Выкарыстоўваецца',
      modelDefault: 'па змаўчанні',
      modelInactiveHint: 'Спачатку выберыце гэты бэкенд, каб змяніць яго мадэль.',
      modelSelectedTitle: 'Мадэль выбрана',
      modelSelectedMessage: model => `${model} датычацца новых сесій.`,
      failedSelectModel: model => `Не ўдалося выбраць ${model}`,
      terminalBackend: {
        sectionTitle: 'Бэкенд выканання',
        loading: 'Праверка бэкендаў выканання…',
        failedLoad: 'Не ўдалося загрузіць бэкенды тэрмінала',
        ready: 'Гатова',
        needsSetup: 'Патрабуе наладкі',
        unavailable: 'Недаступна',
        inUse: 'Выкарыстоўваецца',
        selectedTitle: 'Бэкенд выбраны',
        selectedMessage: backend => `Каманды терміналу зараз выконваюцца праз ${backend}. Датычацца новых сесій.`,
        failedSelect: backend => `Не ўдалося выбраць ${backend}`,
        needsSetupHint: 'Вы можаце выбраць гэты бэкенд зараз — каманды будуць памыляцца, пакуль наладка не завершыцца.'
      }
    },
    customEndpoints: {
      title: 'Уласныя эндпоінты',
      delete: 'Выдаліць эндпоінт',
      emptyTitle: 'Няма ўласных эндпоінтаў',
      emptyDesc: 'Дадайце ніжэй эндпоінт, сумяшчальны з OpenAI.',
      providerId: 'Ідэнтыфікатар правайдэра',
      endpointUrl: 'URL эндпоінта',
      defaultModel: 'Мадэль па змаўчанні',
      apiKey: 'Ключ API',
      useForNewChats: 'Выкарыстоўваць для новых чатаў',
      discover: 'Выявіць мадэлі',
      newEndpoint: 'Новы эндпойнт'
    },
    computerUse: {
      checking: 'Праверка статусу Computer Use…',
      installHint: 'Усталюйце backend cua-driver ніжэй, каб кіраваць гэтай машынай.',
      screenRecording: 'Запіс экрана',
      driverHealth: 'Стан драйвера',
      ready: 'Computer Use гатоў. Пырніце агента захопіць праграму і паклікаць па экране.'
    },
    uninstall: {
      dangerZone: 'Небяспечная зона',
      confirm: 'Пацвярдзіце выдаленне',
      action: 'Выдаліць OpenAmer',
      guiTitle: 'Выдаліць толькі Chat GUI',
      guiDesc: 'Выдаліце гэта настольную праграму. Агент OpenAmer, ваш канфіг і чаты застануцца.',
      guiConsequence: 'настольны Chat GUI (гэтая праграма і яе даныя)',
      liteTitle: 'Выдаліць GUI + агента, захаваць мае даныя',
      liteDesc: 'Выдаліце праграму і агента OpenAmer, але захавайце канфіг, чаты і сакрэты для будучай пераўстановкі.',
      liteConsequence: 'Chat GUI і агента OpenAmer (канфіг, чаты і сакрэты застаюцца)',
      fullTitle: 'Выдаліць усё',
      fullDesc:
        'Выдаліце праграму, агента і ўсе карыстальніцкія даныя — канфіг, чаты, запланаваныя заданні, сакрэты, журналы.',
      fullConsequence: 'УСЁ — Chat GUI, агент OpenAmer і ўвесь ваш канфіг, чаты, сакрэты і журналы'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог аўтапаўнення',
      reloadTo: 'Паўтаваць да',
      reloadToAria: 'Колькасць паўтавання пры аўтапаўненні',
      turnOffQuestion: 'Адключыць аўтапаўненне?',
      turnOff: 'Адключыць',
      disable: 'Адключыць',
      openVerification: 'Адкрыць старонку праверкі',
      dismiss: 'Закрыць',
      waiting: 'Чаканне спасылкі для праверкі…',
      verifyToContinue: 'Пацвердзіце, каб працягнуць',
      openPortal: 'Адкрыць партал',
      currentPlan: 'Бягучы план',
      scheduled: 'Запланавана',
      downgrade: 'Панізіць',
      backToBilling: 'Назад да білінгу',
      plans: 'Планы',
      noPlans: 'Зараз няма планаў, на якія можна перайсці.',
      tryAgain: 'Паспрабаваць зноў'
    },
    memoryProvider: {
      loadFailed: error => `Не ўдалося загрузіць налады правайдэра памяці: ${error}`,
      retry: 'Паўтарыць',
      loading: 'Загрузка налад правайдэра памяці...',
      settingsTitle: label => `Налады ${label}`,
      pillSet: label => `${label} усталяваны`,
      pillUnset: label => `${label} не ўсталяваны`,
      fullConfig: 'Поўная канфігурацыя…'
    }
  },
  skills: {
    tabSkills: 'Навыкі',
    tabToolsets: 'Інструменты',
    tabMcp: 'МЦП',
    tabHub: 'Агляд Hub',
    all: 'Усе',
    searchSkills: 'Пошук навыкаў...',
    searchToolsets: 'Пошук інструментаў...',
    refresh: 'Абнавіць навыкі',
    refreshing: 'Абнаўленне навыкаў',
    loading: 'Загрузка магчымасцей...',
    noSkillsTitle: 'Навыкі не знойдзены',
    noSkillsDesc: 'Паспрабуйце шырэйшы пошук або іншую катэгорыю.',
    noToolsetsTitle: 'Наборы інструментаў не знойдзены',
    noToolsetsDesc: 'Паспрабуйце шырэйшы пошукавы запыт.',
    noDescription: 'Без апісання.',
    configured: 'Наладжана',
    needsKeys: 'Патрэбны ключы',
    visionModelHint:
      'Vision выкарыстоўвае канфігурацыю вашай дапаможнай мадэлі — мадэль, здольная апрацоўваць выявы, выбіраецца там, а не для кожнага пастаўшчыка тут.',
    visionModelLink: 'Выберыце мадэль Vision у Наладах → Мадэлі',
    toolsetsEnabled: (enabled, total) => `наборы інструментаў ${enabled}/${total} уключаны`,
    configureToolset: label => `Наладзіць ${label}`,
    toggleToolset: label => `Переключыць набор інструментаў ${label}`,
    skillsLoadFailed: 'Не ўдалося загрузіць навыкі',
    toolsetsRefreshFailed: 'Не ўдалося абнавіць наборы інструментаў',
    skillEnabled: 'Навык уключаны',
    skillDisabled: 'Навык адключаны',
    toolsetEnabled: 'Набор інструментаў уключаны',
    toolsetDisabled: 'Набор інструментаў адключаны',
    appliesToNewSessions: name => `${name} датычацца новых сесій.`,
    failedToUpdate: name => `Не ўдалося абнавіць ${name}`,
    sortMostUsed: 'Найбольш ужываныя',
    sortAlpha: 'А–Я',
    sortMostUsedDesc: '↓ Найбольш ужываныя',
    sortLeastUsedAsc: '↑ Найменш ужываныя',
    enableAll: 'Уключыць усе',
    disableAll: 'Адключыць усе',
    disableUnused: 'Адключыць невыкарыстоўваныя',
    bulkUpdated: count => `Абнаўлены ${count} ${count === 1 ? 'item' : 'items'} для новых сесій.`,
    bulkNoChange: 'Няма што змяняць.',
    usageCount: count => `выкарыстано ${count}×`,
    provenance: {
      agent: 'Вывучаны',
      bundled: 'Убудаваны',
      hub: 'Хаб'
    },
    emptyNoneFound: noun => `${noun} не знойдзена`,
    emptyNothingMatches: query => `Нічога не супадае з «${query}».`,
    emptyNoneAvailable: noun => `${noun} яшчэ недаступны.`,
    changesApplyNewSessions: 'Змены ўжываюцца да новых сесій.',
    skillUpdated: 'Навык абноўлены',
    edit: 'Рэдагаваць',
    archive: 'Архіваваць',
    skillArchivedTitle: 'Навык заархіваваны',
    skillArchivedMessage: 'Можна аднавіць праз openamer curator restore.',
    hub: {
      searchPlaceholder: 'Пошук у хабе навыкаў',
      search: 'Пошук',
      searching: 'Пошук...',
      connectingHubs: 'Падключэнне да хабаў навыкаў...',
      connectedHubs: 'Падключаныя хабы:',
      featured: 'Рэкамендаваныя навыкі',
      landingHint:
        'Шукайце ў хабе, каб праглядаць навыкі для ўсталявання з афіцыйнага індэкса, GitHub і супольных крыніц.',
      noResults: 'У хабе не знойдзена адпаведных навыкаў.',
      resultCount: (count, ms) => `вынік ${count}${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Час вычакаў: ${sources}`,
      installed: 'Усталявана',
      install: 'Усталяваць',
      installing: 'Усталяванне...',
      uninstall: 'Выдаліць',
      uninstalling: 'Выдаленне...',
      updateAll: 'Абнавіць усталяваныя',
      updating: 'Абнаўленне...',
      preview: 'Прагляд',
      scan: 'Сканаваць',
      scanning: 'Сканаванне...',
      close: 'Закрыць',
      files: 'Файлы',
      noReadme: 'Гэты навык не мае прагляду SKILL.md.',
      trust: {
        builtin: 'убудаваны',
        trusted: 'давераны',
        community: 'супольнасць'
      },
      verdictSafe: 'Бяспечна',
      verdictCaution: 'Асцярожна',
      verdictDangerous: 'Небяспечна',
      policyAllow: 'Усталяванне дазволена',
      policyAsk: 'Прагледзьце перад усталяваннем',
      policyBlock: 'Усталяванне заблакавана палітыкай',
      findings: count => `пошук ${count}${count === 1 ? '' : 's'}`,
      noFindings: 'Праблем бяспекі не знойдзена.',
      installStarted: name => `Усталёўка ${name}...`,
      uninstallStarted: name => `Выдаленне ${name}...`,
      updateStarted: 'Абнаўленне ўсталяваных навыкаў...',
      actionFailed: 'Дзеянне з навыкам не ўдалося',
      actionLog: 'Журнал дзеянняў',
      loadFailed: 'Не ўдалося загрузіць цэнтр навыкаў',
      previewFailed: 'Не ўдалося паказаць прагляд навыка',
      scanFailed: 'Не ўдалося прасканаваць бяспеку',
      searchFailed: 'Пошук у цэнтры не ўдаўся'
    },
    tabPlugins: 'Плагіны',
    searchPlugins: 'Пошук плагінаў...',
    pluginsCount: n => `${n} плагінаў`,
    pluginsEmptyTitle: 'Плагінаў не знайдзена',
    pluginsEmptyDesc:
      'Усталюйце плагін з Git-рэпазіторыя вышэй — плагіны агента застаюцца інертнымі да моменту ўключэння.',
    pluginsNoMatch: 'Ні адзін плагін не адпавядае пошуку',
    pluginsLoadFailed: 'Не ўдалося загрузіць плагіны',
    pluginsInstall: 'Усталяваць',
    pluginsInstallOk: name => `Плагін "${name}" усталяваны`,
    pluginsInstallFailed: 'Усталёўка памылковая',
    pluginsInstallPlaceholder: 'ўладалец/рэпазіторый або https://github.com/ўладалец/рэпазіторый',
    pluginsRescan: 'Перасканаваць',
    pluginsRescanFailed: 'Перасканаванне памылковае',
    pluginsStatusDisabled: 'выключаны',
    pluginsStatusEnabled: 'уключаны',
    pluginsSearchFailed: 'Пошук у GitHub памылковы',
    pluginsDiscoverAction: query => `Шукаць у GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} рэпазітарыяў з пазнакай openamer-plugin для "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Нічога не знайдзена ў GitHub па запыце "${query}" — пошук знаходзіць толькі рэпазіторыі з тэгам openamer-plugin, а пошук у GitHub без аўтарызацыі абмежаваны па колькасці запытаў. Замест гэтага ўвядзіце дакладны шлях ўладалец/рэпазіторый вышэй.`,
    pluginsStatusInactive: 'няактыўны',
    pluginsToggleFailed: 'Не ўдалося змяніць стан плагіна'
  },
  starmap: {
    title: 'Граф памяці',
    subtitle: (nodes, clusters) => `${nodes} навыкаў па ${clusters} катэгорыях`,
    close: 'Закрыць граф памяці',
    refresh: 'Абнавіць',
    memory: 'Памяць',
    filterAll: 'Усе',
    filterUsed: 'Выкарыстаныя',
    filterLearned: 'Засвоеныя',
    viewGraph: 'Граф',
    loadFailed: 'Не ўдалося загрузіць граф памяці',
    loading: 'Загрузка…',
    emptyTitle: 'Пакуль нічога не засвоена',
    emptyDesc: "Калі OpenAmer стварае навыкі і ўспаміны для вашай працы, яны з'яўляюцца тут.",
    share: 'Падзяліцца картай',
    shareHint:
      'Капіруйце код, каб падзяліцца гэтай картай, або ўстаўце код, каб загрузіць. Ён змяшчае толькі размяшчэнне, а не тэкст вашай памяці або навыкаў.',
    shareTitle: 'Імпарт / экспарт карты',
    sharePlaceholder: 'Устаўце код карты…',
    copy: 'Капіраваць код карты',
    copied: 'Скапіравана!',
    importMap: 'Імпартаваць карту',
    importBtn: 'Загрузіць',
    importEmpty: 'Устаўце код карты, каб загрузіць яе.',
    importSuccess: nodes => `Загружена мапа з ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'Імпартаваная карта',
    resetToMine: 'Вярнуцца да маёй карты'
  },
  agents: {
    close: 'Закрыць агентаў',
    title: 'Дрэва спаўнаў',
    subtitle: 'Актыўнасць субагентаў у рэальным часе для бягучага ходу.',
    emptyTitle: 'Няма актыўных субагентаў',
    emptyDesc: 'Калі ход дэлегуе працу, даччыныя агенты паказваюць тут свой прагрэс.',
    running: 'Выконваецца',
    failed: 'Памылка',
    done: 'Гатова',
    streaming: 'Стрымінг',
    files: 'Файлы',
    moreFiles: count => `+${count} яшчэ файлаў`,
    delegation: index => `Дэлегаванне ${index}`,
    workers: count => `${count} работнікаў`,
    workersActive: count => `${count} актыўных`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} актыўных`,
    failedCount: count => `${count} не ўдалося`,
    toolsCount: count => `інструменты ${count}`,
    filesCount: count => `файлы ${count}`,
    updatedAgo: age => `абнаўлена ${age}`,
    ageNow: 'цяпер',
    ageSeconds: seconds => `${seconds}с таму`,
    ageMinutes: minutes => `${minutes}х таму`,
    ageHours: hours => `${hours}г таму`,
    ageDays: days => `${days}д таму`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}х ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Закрыць камандны цэнтр',
    paletteTitle: 'Камандная палітра',
    back: 'Назад',
    searchPlaceholder: 'Пошук сеансаў, прадстаўленняў і дзеянняў',
    goTo: 'Перайсці да',
    goToSession: 'Перайсці да сеанса',
    branches: 'Галіны',
    commands: 'Каманды',
    startInBranch: branch => `Новы размоў у ${branch}`,
    commandCenter: 'Цэнтр каманд',
    appearance: 'Знешні выгляд',
    settings: 'Налады',
    changeTheme: 'Змяніць тэму',
    changeColorMode: 'Змяніць каляровы рэжым…',
    pets: {
      title: 'Хатнія жывёлы',
      placeholder: 'Пошук хатніх жывёл…',
      loading: 'Загрузка галерэі petdex…',
      error: 'Не ўдалося дасягнуць галерэі petdex.',
      staleBackend: 'Перазапусціце OpenAmer, каб выкарыстоўваць хатніх жывёл — бэкенд старэйшы за гэтую функцыю.',
      empty: 'Няма адпаведных хатніх жывёл.',
      turnOff: 'Выключыць',
      turnOn: 'Уключыць',
      installed: 'Усталявана',
      generatedTag: 'Згенеравана',
      adoptFailed: 'Не ўдалося ўзяць гэтую жывёлу.',
      toggleFailed: 'Не ўдалося пераключыць хатнюю жывёлу.',
      noneAvailable: 'Няма даступных хатніх жывёл — выберыце адну ніжэй, каб усталяваць.'
    },
    generatePet: {
      title: 'Згенераваць гадаванца',
      placeholder: 'Апішыце гадаванца, каб згенераваць…',
      promptHint: 'Увядзіце апісанне і націсніце Enter, каб стварыць чатыры варыянты выгляду.',
      readyHint: 'Націсніце Enter, каб стварыць чатыры варыянты выгляду з вашага апісання.',
      generate: 'Згенераваць',
      generating: 'Генерацыя…',
      retry: 'Паўтарыць',
      hatch: 'Вылупіць',
      spawning: 'Стварэнне…',
      hatching: 'Вылупляем вашага гадаванца…',
      hatchingSub: 'Ажыўляем яго…',
      hatched: 'Вылупілася!',
      hatchRow: (_state, done, total) => `Малюю кадр ${done} з ${total}…`,
      hatchComposing: 'Збіраем разам…',
      hatchSaving: 'Амаль гатова…',
      namePlaceholder: 'Назвіце гадаванца',
      staleBackend: 'Абнавіце OpenAmer, каб ствараць гадаванцаў.',
      backgroundHint: 'Вы можаце закрыць гэта — OpenAmer паведаміць, калі ўсё будзе гатова.',
      slowProviderHint: 'Гэта можа заняць некалькі хвілін',
      remix: 'Рэмікс',
      remixConfirmTitle: 'Зрабіць рэмікс гэтага выгляду?',
      remixConfirmBody: 'Стварае новы набор чарнавікоў на аснове гэтага. Можа заняць некалькі хвілін.',
      genericError: 'Памылка генерацыі — паспрабуйце яшчэ раз або выберыце прапанову.',
      referenceImageTooLarge: 'Рэферэнсны відарыс занадта вялікі. Выкарыстайце файл менш за 16 МБ.',
      referenceImageInvalid: 'Не ўдалося прачытаць гэты рэферэнсны відарыс. Паспрабуйце PNG, JPG, WebP або GIF.',
      adopt: 'Прыняць',
      startOver: 'Пачаць спачатку'
    },
    installTheme: {
      title: 'Усталяваць тэму…',
      pageTitle: 'Усталяваць тэму',
      placeholder: 'Шукаць у VS Code Marketplace...',
      loading: 'Ідзе пошук у Marketplace...',
      error: 'Не ўдалося звязацца з Marketplace.',
      empty: 'Адпаведных тэм не знойдзена.',
      install: 'Усталяваць',
      installing: 'Усталяванне...',
      installed: 'Усталявана',
      installs: count => `${count} ўстаноўк`
    },
    settingsFields: 'Палі наладаў',
    mcpServers: 'Серверы MCP',
    archivedChats: 'Архіваваныя чаты',
    sections: {
      maintenance: 'Абслугоўванне',
      sessions: 'Сеансы',
      system: 'Сістэма',
      usage: 'Выкарыстанне'
    },
    sectionDescriptions: {
      maintenance: 'Дыягностыка, рэзервовыя копіі, куратар і даныя памяці',
      sessions: 'Пошук і кіраванне сесіямі',
      system: 'Стан, журналы і сістэмныя дзеянні',
      usage: 'Актыўнасць токенаў, выдаткаў і навыкаў за час'
    },
    nav: {
      newChat: {
        title: 'Новая сесія',
        detail: 'Пачаць новую сесію'
      },
      settings: {
        title: 'Налады',
        detail: 'Наладзіць працоўны стол OpenAmer'
      },
      skills: {
        title: 'Магчымасці',
        detail: 'Навыкі, інструменты і серверы MCP'
      },
      messaging: {
        title: 'Абмен паведамленнямі',
        detail: 'Наладзіць Telegram, Slack, Discord і іншае'
      },
      artifacts: {
        title: 'Артэфакты',
        detail: 'Прагляд згенераваных вынікаў'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панэль сесій',
        detail: 'Пошук, замацаванне і кіраванне сесіямі'
      },
      system: {
        title: 'Панэль сістэмы',
        detail: 'Стан шлюза, журналы, перазапуск/абнаўленне'
      },
      usage: {
        title: 'Панэль выкарыстання',
        detail: 'Токены, выдаткі і актыўнасць навыкаў'
      }
    },
    providerNavigate: 'Навігацыя',
    providerSessions: 'Сеансы',
    refresh: 'Абнавіць',
    refreshing: 'Абнаўленне...',
    noResults: 'Супадаючых вынікаў не знойдзена.',
    pinSession: 'Замацаваць сеанс',
    unpinSession: 'Адмацаваць сеанс',
    exportSession: 'Экспартаваць сеанс',
    deleteSession: 'Выдаліць сеанс',
    noSessions: 'Пакуль няма сеансаў.',
    gatewayRunning: 'Шлюз паведамленняў працуе',
    gatewayStopped: 'Шлюз паведамленняў спынены',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Актыўныя сесіі ${count}`,
    restartGateway: 'Перазапусціць шлюз',
    gatewayRestartFailed: 'Не ўдалося перазапусціць шлюз.',
    updateOpenAmer: 'Абнавіць OpenAmer',
    actionRunning: 'працуе',
    actionDone: 'гатова',
    actionFailed: 'памылка',
    actionStartedWaiting: 'Дзеянне пачата, чакаем статус...',
    loadingStatus: 'Загрузка статусу...',
    recentLogs: 'Апошнія журналы',
    noLogs: 'Журналы яшчэ не загружаны.',
    days: count => `${count}д`,
    statSessions: 'Сеансы',
    statApiCalls: 'Выклікі API',
    statTokens: 'Токены ўваход/выход',
    statCost: 'Ацэнка кошту',
    actualCost: cost => `актуальнае ${cost}`,
    loadingUsage: 'Загрузка выкарыстання...',
    noUsage: period => `Няма выкарыстання за апошнія ${period} дзён.`,
    retry: 'Паўтарыць',
    dailyTokens: 'Дзённыя токены',
    input: 'уваход',
    output: 'выход',
    noDailyActivity: 'Няма дзённай актыўнасці.',
    topModels: 'Топ мадэляў',
    noModelUsage: 'Выкарыстання мадэляў яшчэ няма.',
    topSkills: 'Топ навыкаў',
    noSkillActivity: 'Актыўнасці навыкаў яшчэ няма.',
    actions: count => `${count} дзеянняў`,
    logFile: 'Файл журнала',
    logLevel: 'Узровень',
    logSearchPlaceholder: 'Фільтраваць радкі журнала...',
    maintenance: {
      runOps: 'Дыягностыка',
      doctor: 'Запусціць праверку',
      doctorDesc: 'Праверка здароўя ўсталявання, канфігурацыі і правайдэраў',
      securityAudit: 'Аўдыт бяспекі',
      securityAuditDesc: 'Сканаваць канфігурацыю і навыкі на рызыкоўныя налады',
      backup: 'Стварыць рэзервовую копію',
      backupDesc: 'Запакаваць у ZIP канфігурацыю, памяць, навыкі і сесіі',
      debugShare: 'Падзяліцца адладкай',
      debugShareDesc: 'Запампаваць адрэдагаваную справаздачу + журналы, атрымаць спасылкі (аўтавыдаленне праз 6 г.)',
      debugShareRunning: 'Запампоўка справаздачы адладкі...',
      debugShareLinks: 'Спасылкі для сумеснага доступу',
      debugShareFailed: 'Не ўдалося падзяліцца адладкай',
      copyLink: 'Капіяваць спасылку',
      linkCopied: 'Спасылка скапіявана',
      curator: 'Куратар навыкаў',
      curatorDesc: 'Фонавы агляд, які архівуе састарэлыя навыкі, створаныя агентам',
      curatorPaused: 'Прыпынена',
      curatorActive: 'Актыўна',
      curatorDisabled: 'Адключана',
      curatorLastRun: when => `Апошні запуск ${when}`,
      curatorNeverRan: 'Ніколі не запускалася',
      pause: 'Прыпыніць',
      resume: 'Працягнуць',
      runNow: 'Запусціць зараз',
      memoryData: 'Даныя памяці',
      memoryDataDesc: 'Убудаваныя файлы памяці, якія ўводзяцца ў кожную сесію',
      memoryProvider: name => `Актыўны правайдар: ${name}`,
      builtinMemory: 'убудаваны',
      memoryFile: 'Памяць агента (MEMORY.md)',
      userFile: 'Профіль карыстальніка (USER.md)',
      bytes: size => size,
      empty: 'пуста',
      resetMemory: 'Скінуць памяць',
      resetUser: 'Скінуць профіль',
      resetAll: 'Скінуць абодва',
      resetConfirm: target => `Выдаліць ${target}? Гэта нельга адмяніць.`,
      resetDone: files => `Выдалена ${files}.`,
      resetFailed: 'Не ўдалося скінуць памяць',
      actionStarted: name => `${name} запушчаны — чакаю лаг...`,
      actionFailed: name => `${name} не ўдалося запусціць`,
      running: 'Выконваецца...',
      viewLog: 'Журнал дзеянняў'
    }
  },
  messaging: {
    search: 'Пошук паведамленняў...',
    loading: 'Загрузка платформ абмену паведамленнямі...',
    loadFailed: 'Не ўдалося загрузіць платформы абмену паведамленнямі',
    states: {
      connected: 'Падключана',
      connecting: 'Падключэнне',
      disabled: 'Адключана',
      fatal: 'Памылка',
      gateway_stopped: 'Шлюз паведамленняў спынены',
      not_configured: 'Патрабуе наладкі',
      pending_restart: 'Патрабуе перазапуску',
      retrying: 'Паўторная спроба',
      startup_failed: 'Памылка запуску'
    },
    unknown: 'Невядома',
    hintPendingRestart: 'Перазапусціце шлюз з панэлі стану, каб прымяніць гэтую змену.',
    hintGatewayStopped: 'Запусціце шлюз з панэлі стану, каб падключыцца.',
    credentialsSet: 'Уліковыя даныя зададзены',
    needsSetup: 'Патрабуе наладкі',
    gatewayStopped: 'Шлюз паведамленняў спынены',
    getCredentials: 'Атрымаць уліковыя даныя',
    openSetupGuide: 'Адкрыць кіраўніцтва па наладцы',
    required: 'Абавязкова',
    recommended: 'Рэкамендуецца',
    advanced: count => `Прасунутыя (${count})`,
    noTokenNeeded:
      'Гэтай платформе тут не патрэбны токен. Скарыстайцеся кіраўніцтвам па наладцы вышэй, затым уключыце яе ніжэй.',
    enabled: 'Уключана',
    disabled: 'Адключана',
    unsavedChanges: 'Незахаваныя змены',
    saving: 'Захаванне...',
    saveChanges: 'Захаваць змены',
    saved: 'Захавана',
    replaceValue: 'Замяніць бягучае значэнне',
    openDocs: 'Адкрыць дакументацыю',
    clearField: key => `Ачысціць ${key}`,
    enableAria: name => `Уключыць ${name}`,
    disableAria: name => `Выключыць ${name}`,
    platformEnabled: name => `${name} уключаны`,
    platformDisabled: name => `${name} выключаны`,
    restartToApply: 'Гэтая змена ўступіць у сілу пасля перазапуску шлюза.',
    setupSaved: name => `Наладанні ${name} захаваныя`,
    restartToReconnect: 'Новыя ўліковыя даныя ўступяць у сілу пасля перазапуску шлюза.',
    keyCleared: key => `${key} ачышчаны`,
    setupUpdated: name => `Наладанні ${name} абнаўлены.`,
    failedUpdate: name => `Не ўдалося абнавіць ${name}`,
    failedSave: name => `Не ўдалося захаваць ${name}`,
    failedClear: key => `Не ўдалося ачысціць ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Стварыце бота праз @BotFather, затым устаўце атрыманы токен.',
        placeholder: 'Устаўце токен Telegram-бота'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Дазволеныя ID карыстальнікаў Telegram',
        help: 'Рэкамендуецца. Лікавыя ID праз коску ад @userinfobot. Без гэтага любы можа напісаць вашаму боту.'
      },
      TELEGRAM_PROXY: {
        label: 'URL проксі',
        help: 'Патрэбна толькі ў сетках, дзе Telegram заблакаваны.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токен бота',
        help: 'Стварыце праграму ў Discord Developer Portal, дадайце бота, затым устаўце яго токен.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Дазволеныя ID карыстальнікаў Discord',
        help: 'Рэкамендуецца. ID карыстальнікаў Discord праз коску.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Стыль адказу',
        help: 'першы, усе або выкл.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дазволіць усіх карыстальнікаў Discord',
        help: 'Толькі распрацоўка. Калі true, любы можа пісаць боту ў DM без спісу дазволеных.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID хатняга канала',
        help: 'Канал, куды бот дасылае ініцыятыўныя паведамленні (вывад cron, напаміны).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Назва хатняга канала',
        help: 'Паказная назва хатняга канала ў логах і вывадзе стану.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Дазволіць усіх карыстальнікаў iMessage',
        help: 'Калі true, прапусціць спіс дазволеных BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Дазволіць усіх карыстальнікаў Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Хатні канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Дазволіць усіх карыстальнікаў QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Хатні канал QQ',
        help: 'Канал або група па змаўчанні для дастаўкі cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Назва хатняга канала QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токен бота Slack',
        help: 'Выкарыстоўвайце токен бота з OAuth & Permissions пасля ўсталявання праграмы Slack.',
        placeholder: 'Устаўце токен бота Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Токен праграмы Slack',
        help: 'Выкарыстайце токен узроўню праграмы, патрэбны для Socket Mode.',
        placeholder: 'Устаўце токен праграмы Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Дазволеныя ID карыстальнікаў Slack',
        help: 'Рэкамендуецца. ID карыстальнікаў Slack праз коску.'
      },
      MATTERMOST_URL: {
        label: 'URL сервера',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Токен бота'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Дазволеныя ID карыстальнікаў',
        help: 'Рэкамендуецца. ID карыстальнікаў Mattermost праз коску.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL хатняга сервера',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Токен доступу'
      },
      MATRIX_USER_ID: {
        label: 'ID карыстальніка-бота',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Дазволеныя ID карыстальнікаў Matrix',
        help: 'Рэкамендуецца. ID карыстальнікаў праз коску ў фармаце @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL моста Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL працуючага REST-моста signal-cli.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Нумар тэлефона',
        help: 'Нумар, зарэгістраваны ў вашым мосце signal-cli.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Дазволеныя карыстальнікі Signal',
        help: 'Рэкамендуецца. Ідэнтыфікатары Signal праз коску.'
      },
      WHATSAPP_ENABLED: {
        label: 'Уключыць мост WhatsApp',
        help: 'Задаецца аўтаматычна пераключальнікам ніжэй. Не змяняйце без патрэбы.'
      },
      WHATSAPP_MODE: {
        label: 'Рэжым моста'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Дазволеныя карыстальнікі WhatsApp',
        help: 'Рэкамендуецца. Тэлефонныя нумары або ID WhatsApp праз коску.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'Пошук вэбхукаў...',
    loading: 'Загрузка вэбхукаў...',
    loadFailed: 'Не ўдалося загрузіць вэбхукі',
    subscriptions: (count: number) => `Падпіскі (${count})`,
    hint: 'Змены падпісак перазагружаюцца на хаду, калі прыёмнік працуе. Адключаныя падпіскі адхіляюць уваходныя падзеі.',
    empty: 'Падпісак на вэбхукі пакуль няма.',
    disabledTitle: 'Прыёмнік вэбхукаў адключаны',
    disabledBody:
      'Вэбхукі — асобная платформа шлюза. Уключыце іх тут, каб прымаць уваходныя HTTP-падзеі; чат-каналы патрэбныя толькі калі падпіска дастаўляе ў Telegram, Discord, Slack або іншы канал.',
    enable: 'Уключыць вэбхукі',
    enabling: 'Уключэнне...',
    enabled: (name: string) => `Уключаны: "${name}"`,
    disabled: (name: string) => `Адключана: "${name}"`,
    enableRow: 'Уключыць',
    disableRow: 'Адключыць',
    delete: 'Выдаліць',
    deleting: 'Выдаленне...',
    deleted: 'Вэбхук выдалены',
    deleteTitle: 'Выдаліць вэбхук',
    deleteDescPrefix: 'Гэта назаўсёды выдаліць',
    deleteDescSuffix: '. Гэта нельга адмяніць.',
    deleteFailed: (name: string) => `Не ўдалося выдаліць "${name}"`,
    toggleFailed: (name: string) => `Не ўдалося абнавіць "${name}"`,
    newSubscription: 'Новая падпіска',
    restarting: 'Шлюз перазапускаецца...',
    restartNeeded: 'Вэбхукі ўключаны, але шлюзу ўсё яшчэ патрэбен перазапуск, каб прыёмнік запрацаваў.',
    restartGateway: 'Перазапусціць шлюз',
    restartingGateway: 'Перазапуск...',
    restartFailed: (detail: string) => `Не ўдалося перазапусціць шлюз${detail}`,
    enabledRestarting: 'Вэбхукі ўключаны; шлюз перазапускаецца...',
    all: '(усе)',
    deliverOnly: 'толькі дастаўка',
    createdTitle: 'Падпіска створана',
    createdSecretHint: 'Скапіруйце сакрэт зараз — ён паказваецца толькі адзін раз.',
    webhookUrl: 'URL вэбхука',
    secretOnce: 'Сакрэт (паказваецца адзін раз)',
    done: 'Гатова',
    fieldName: 'Назва',
    fieldNamePlaceholder: 'напр. github-push',
    fieldDescription: 'Апісанне',
    fieldDescriptionPlaceholder: 'Што робіць гэты вэбхук (неабавязкова)',
    fieldEvents: 'Падзеі',
    fieldEventsPlaceholder: 'праз коску, пакіньце пустым для ўсіх',
    fieldSkills: 'Навыкі',
    fieldSkillsPlaceholder: 'назвы навыкаў праз коску (неабавязкова)',
    fieldDeliver: 'Даставіць у',
    fieldDeliverOnly: 'Дастаўляць толькі payload',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Інструкцыі для агента, калі спрацоўвае гэты вэбхук (неабавязкова)',
    nameRequired: 'Патрабуецца назва',
    create: 'Стварыць',
    creating: 'Стварэнне...',
    created: 'Створана',
    createFailed: (detail: string) => `Не ўдалося стварыць: ${detail}`,
    copy: 'Капіяваць',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Пошта',
      github_comment: 'Каментар GitHub'
    }
  },
  profiles: {
    close: 'Закрыць профілі',
    nameHint: 'Малыя літары, лічбы, злучкі і падкрэсліванні. Павінна пачынацца з літары або лічбы.',
    title: 'Профілі',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Пошук профіляў...',
    loading: 'Загрузка профіляў...',
    newProfile: 'Новы профіль',
    allProfiles: 'Усе профілі',
    showAllProfiles: 'Паказаць усе профілі',
    switchToProfile: name => `Пераключыць на ${name}`,
    manageProfiles: 'Кіраванне профілямі…',
    actionsFor: name => `Дзеянні для ${name}`,
    color: 'Колер…',
    colorFor: name => `Колер для ${name}`,
    setColor: color => `Усталяваць колер ${color}`,
    autoColor: 'Аўта',
    noProfiles: 'Пакуль няма профіляў.',
    selectPrompt: 'Выберыце профіль, каб прагледзець яго падрабязнасці.',
    refresh: 'Абнавіць профілі',
    refreshing: 'Абнаўленне профіляў',
    default: 'па змаўчанні',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'асяроддзе',
    defaultBadge: 'Па змаўчанні',
    rename: 'Перайменаваць',
    renameMenu: 'Перайменаваць…',
    editSoul: 'Рэдагаваць SOUL.md…',
    copySetup: 'Скапіяваць налады',
    copying: 'Капіраванне...',
    modelLabel: 'Мадэль',
    skillsLabel: 'Навыкі',
    notSet: 'Не зададзена',
    soulDesc: 'Сістэмны промпт і інструкцыі персоны, убудаваныя ў гэты профіль.',
    soulOptional: 'неабавязкова',
    soulPlaceholder: mode => `Сістэмны запыт / персана для гэтага профілю.
Заставіце пустым, каб захаваць ${mode} па змаўчанні.`,
    soulPlaceholderCloned: 'кланаваны',
    soulPlaceholderEmpty: 'пусты',
    unsavedChanges: 'Нязахаваныя змены',
    loadingSoul: 'Загрузка SOUL.md...',
    emptySoul: 'Пусты SOUL.md — пачніце пісаць персону...',
    saving: 'Захаванне...',
    saveSoul: 'Захаваць SOUL.md',
    deleteTitle: 'Выдаліць профіль?',
    deleteDescPrefix: 'Гэта выдаліць',
    deleteDescMid: 'і выдаліць яго',
    deleteDescSuffix: 'каталог. Гэта нельга адмяніць.',
    deleting: 'Выдаленне...',
    createDesc: 'Профілі — гэта незалежныя асяроддзі OpenAmer: асобныя канфігурацыя, навыкі і SOUL.md.',
    nameLabel: 'Назва',
    cloneFrom: 'Кланіраваць з',
    cloneFromNone: 'Няма (пуста)',
    cloneFromDesc: 'Капіюе канфігурацыю, навыкі і SOUL.md з выбранага зыходнага профілю.',
    cloneFromDefault: 'Кланіраваць з прадвызначанага',
    cloneFromDefaultDesc: 'Капіюе канфігурацыю, навыкі і SOUL.md з вашага прадвызначанага профілю.',
    invalidName: hint => `Няправільная назва. ${hint}`,
    nameRequired: 'Назва абавязковая.',
    creating: 'Стварэнне...',
    createAction: 'Стварыць профіль',
    renameTitle: 'Перайменаваць профіль',
    renameDescPrefix: 'Перайменаванне абнаўляе каталог профілю і ўсе скрыпты-абгорткі ў',
    renameDescSuffix: '.',
    newNameLabel: 'Новая назва',
    renaming: 'Перайменаванне...',
    created: 'Профіль створаны',
    renamed: 'Профіль перайменаваны',
    deleted: 'Профіль выдалены',
    setupCopied: 'Каманда наладкі скапіявана',
    soulSaved: 'SOUL.md захаваны',
    failedLoad: 'Не ўдалося загрузіць профілі',
    failedDelete: 'Не ўдалося выдаліць профіль',
    failedCopy: 'Не ўдалося скапіяваць каманду наладкі',
    failedLoadSoul: 'Не ўдалося загрузіць SOUL.md',
    failedSaveSoul: 'Не ўдалося захаваць SOUL.md',
    failedCreate: 'Не ўдалося стварыць профіль',
    failedRename: 'Не ўдалося перайменаваць профіль'
  },
  cron: {
    close: 'Закрыць cron',
    title: 'Запланаваныя заданні',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Пошук заданняў cron...',
    loading: 'Загрузка заданняў cron...',
    states: {
      enabled: 'уключана',
      scheduled: 'запланавана',
      running: 'выконваецца',
      paused: 'прыпынена',
      disabled: 'адключана',
      error: 'памылка',
      completed: 'завершана'
    },
    deliveryLabels: {
      local: 'Гэты працоўны стол',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Пошта'
    },
    scheduleLabels: {
      daily: 'Штодзённа',
      weekdays: 'Па буднях',
      weekly: 'Штотыдзень',
      monthly: 'Штомесяц',
      hourly: 'Штогадзіну',
      'every-15-minutes': 'Кожныя 15 хвілін',
      custom: 'Уласны'
    },
    scheduleHints: {
      daily: 'Штодзённа ў 9:00',
      weekdays: 'З панядзелка па пятніцу ў 9:00',
      weekly: 'Кожны панядзелак у 9:00',
      monthly: 'Першы дзень кожнага месяца ў 9:00',
      hourly: 'У пачатку кожнай гадзіны',
      'every-15-minutes': 'Кожныя 15 хвілін',
      custom: 'Сінтаксіс Cron або натуральная мова'
    },
    days: {
      '0': 'Нядзеля',
      '1': 'Панядзелак',
      '2': 'Аўторак',
      '3': 'Серада',
      '4': 'Чацвер',
      '5': 'Пятніца',
      '6': 'Субота',
      '7': 'Нядзеля'
    },
    dayFallback: value => `дзень ${value}`,
    everyDayAt: time => `Кожны дзень а ${time}`,
    weekdaysAt: time => `У будні а ${time}`,
    everyDayOfWeekAt: (day, time) => `Кожны ${day} а ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Раз у месяц у дзень ${dayOfMonth} а ${time}`,
    topOfHour: 'На пачатку кожнай гадзіны',
    everyHourAt: minute => `Кожную гадзіну а :${minute}`,
    newCron: 'Новы cron',
    emptyDescNew:
      'Заплануйце запуск запыту па cron-выразе. OpenAmer выканае яго і адправіць вынікі ў выбранае вамі месца.',
    emptyDescSearch: 'Паспрабуйце больш шырокі пошукавы запыт.',
    emptyTitleNew: 'Запланаваных задач пакуль няма',
    emptyTitleSearch: 'Няма супадзенняў',
    last: 'Апошні:',
    next: 'Наступны:',
    noRuns: 'Запускаў пакуль няма',
    manage: 'Кіраваць',
    showRuns: 'Паказаць запускі',
    hideRuns: 'Схаваць запускі',
    runHistory: 'Гісторыя запускаў',
    actionsFor: title => `Дзеянні для ${title}`,
    actionsTitle: 'Дзеянні з cron-задачамі',
    resume: 'Аднавіць cron',
    pause: 'Прыпыніць cron',
    resumeTitle: 'Аднавіць',
    pauseTitle: 'Прыпыніць',
    triggerNow: 'Запусціць зараз',
    edit: 'Рэдагаваць cron',
    deleteTitle: 'Выдаліць заданне cron?',
    deleteDescPrefix: 'Гэта выдаліць',
    deleteDescSuffix: 'назаўсёды. Яно перастане запускацца адразу.',
    deleting: 'Выдаленне...',
    resumed: 'Cron адноўлены',
    paused: 'Cron прыпынены',
    triggered: 'Cron запушчаны',
    deleted: 'Cron выдалены',
    created: 'Cron створаны',
    updated: 'Cron абноўлены',
    failedLoad: 'Не ўдалося загрузіць заданні cron',
    failedUpdate: 'Не ўдалося абнавіць заданне cron',
    failedTrigger: 'Не ўдалося запусціць заданне cron',
    failedDelete: 'Не ўдалося выдаліць заданне cron',
    failedSave: 'Не ўдалося захаваць заданне cron',
    editTitle: 'Рэдагаваць заданне cron',
    createTitle: 'Новае заданне cron',
    editDesc: 'Абнавіце расклад, запыт або мэту дастаўкі. Змены прыменяцца пры наступным запуску.',
    createDesc:
      'Заплануйце аўтаматычны запуск запыту. Выкарыстоўвайце сінтаксіс cron або натуральную фразу, напрыклад «кожныя 15 хвілін».',
    nameLabel: 'Назва',
    namePlaceholder: 'Ранішні брыфінг',
    promptLabel: 'Запыт',
    promptPlaceholder: 'Падсумуйце мае непрачытаныя ланцужкі Slack і дашліце мне 5 найлепшых на пошту...',
    frequencyLabel: 'Частата',
    deliverLabel: 'Даставіць у',
    deliverNeedsHomeChannel: 'спачатку задайце асноўны канал',
    modelLabel: 'Мадэль',
    modelDefault: 'Па змаўчанні (глабальная мадэль)',
    customScheduleLabel: 'Уласны расклад',
    customPlaceholder: '0 9 * * * або па буднях у 9:00',
    customHint: 'Выраз cron або фразы накшталт «кожную гадзіну» ці «па буднях у 9:00».',
    optional: 'Неабавязкова',
    promptRequired: 'Запыт абавязковы.',
    promptScheduleRequired: 'Запыт і расклад абавязковыя.',
    scheduleRequired: 'Расклад абавязковы.',
    scriptOnlyEditHint: 'Заданне толькі скрыпт (без AI-запыту). ID задання:',
    saveChanges: 'Захаваць змены',
    createAction: 'Стварыць cron',
    tabs: {
      jobs: 'Заданні',
      blueprints: 'Шаблоны'
    },
    blueprints: {
      tab: 'Шаблоны',
      startFrom: 'Пачаць з',
      custom: 'Уласны',
      subtitle: 'Гатовыя аўтаматызацыі',
      dialogDesc: 'Запоўніце дэталі і заплануйце.',
      scheduleIt: 'Запланаваць',
      scheduling: 'Планаванне...',
      scheduled: 'Шаблон запланаваны',
      loading: 'Загрузка шаблонаў...',
      failedLoad: 'Не ўдалося загрузіць шаблоны',
      emptyTitle: 'Няма даступных шаблонаў',
      emptyDesc: 'На гэтым бэкендзе няма даступных шаблонаў аўтаматызацыі.'
    },
    runOk: 'ОК',
    runFailed: 'Памылка'
  },
  artifacts: {
    search: 'Пошук артэфактаў...',
    refresh: 'Абнавіць артэфакты',
    refreshing: 'Абнаўленне артэфактаў',
    indexing: 'Індэксацыя нядаўніх артэфактаў сеансу',
    tabAll: 'Усе',
    tabImages: 'Выявы',
    tabFiles: 'Файлы',
    tabLinks: 'Спасылкі',
    noArtifactsTitle: 'Артэфактаў не знойдзена',
    noArtifactsDesc: "Згенераваныя выявы і выніковыя файлы будуць з'яўляцца тут па меры стварэння сеансамі.",
    failedLoad: 'Не ўдалося загрузіць артэфакты',
    openFailed: 'Не ўдалося адкрыць',
    itemsImage: 'выявы',
    itemsLink: 'спасылкі',
    itemsFile: 'файлы',
    itemsGeneric: 'элементы',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} з ${total}`,
    goToPage: (itemLabel, page) => `Перайсці да ${itemLabel} старонкі ${page}`,
    colTitleLink: 'Загаловак спасылкі',
    colTitleFile: 'Назва',
    colTitleDefault: 'Загаловак / назва',
    colLocationLink: 'URL',
    colLocationFile: 'Шлях',
    colLocationDefault: 'Месцазнаходжанне',
    colSession: 'Сеанс',
    kindImage: 'Выява',
    kindFile: 'Файл',
    kindLink: 'Спасылка',
    chat: 'Чат',
    copyUrl: 'Капіяваць URL',
    copyPath: 'Капіяваць шлях'
  },
  sidebar: {
    nav: {
      'new-session': 'Новы сеанс',
      skills: 'Магчымасці',
      messaging: 'Паведамленні',
      artifacts: 'Артэфакты'
    },
    searchAria: 'Пошук сеансаў',
    searchPlaceholder: 'Пошук сеансаў…',
    clearSearch: 'Ачысціць пошук',
    noMatch: query => `Няма сесій, што адпавядаюць “${query}”.`,
    results: 'Вынікі',
    pinned: 'Закрэпленыя',
    sessions: 'Сеансы',
    cronJobs: 'Заданні Cron',
    groupAriaGrouped: 'Паказваць сеансы адным спісам',
    groupAriaUngrouped: 'Групаваць сеансы па працоўнай прасторы',
    showProjects: 'Паказаць праекты',
    showSessions: 'Паказаць сеансы',
    groupTitleGrouped: 'Разгрупаваць сеансы',
    groupTitleUngrouped: 'Групаваць па працоўнай прасторы',
    allPinned: "Усё тут замацавана. Адмацуйце чат, каб ён з'явіўся ў нядаўніх.",
    shiftClickHint: 'Shift+клік па чаце, каб замацаваць',
    noWorkspace: 'Няма працоўнай прасторы',
    noProject: 'Няма праекта',
    projectEmpty: 'Пакуль няма сеансаў',
    noSessions: 'Пакуль няма сеансаў',
    projects: {
      sectionLabel: 'Праекты',
      newButton: 'Новы праект',
      createTitle: 'Новы праект',
      createDesc: 'Назавіце працоўную прастору і дадайце адну або некалькі папак.',
      renameTitle: 'Перайменаваць праект',
      addFolderTitle: 'Дадаць папку',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Папкі',
      ideaLabel: 'Ідэя',
      ideaPlaceholder: 'Пра што гэты праект? (запісваецца ў IDEA.md)',
      ideaGenerate: 'Згенераваць ідэю',
      ideaGenerating: 'Генерацыя…',
      ideaShuffle: 'Перамяшаць шаблоны',
      noFolders: 'Папкі яшчэ не дададзены.',
      addFolder: 'Дадаць папку',
      primaryBadge: 'асноўны',
      removeFolder: 'Прыбраць',
      create: 'Стварыць',
      menu: 'Дзеянні з праектам',
      menuRename: 'Перайменаваць',
      menuAppearance: 'Выгляд',
      noColor: 'Без колеру',
      menuAddFolder: 'Дадаць папку',
      menuSetActive: 'Зрабіць актыўнай',
      menuDelete: 'Выдаліць',
      reveal: 'Паказаць у папцы',
      copyPath: 'Скапіяваць шлях',
      removeFromSidebar: 'Схаваць з бакавой панэлі',
      createFailed: 'Не ўдалося стварыць праект',
      staleBackend:
        'Абнавіце бэкенд OpenAmer, каб ствараць праекты — ваш бэкенд старэйшы за гэтае настольнае прыкладанне (Налады → Абнаўленні → Бэкенд).',
      deleteConfirm: 'Гэта выдаляе захаваны праект з OpenAmer. Файлы, git-рэпазітары і worktree застаюцца некранутымі.',
      startWork: 'Новы worktree',
      newWorktreeTitle: 'Новы worktree',
      newWorktreeDesc: 'Назва галіны для гэтага worktree.',
      branchPlaceholder: 'напр. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Пошук галін…',
      baseBranchNone: 'Галін не знойдзена',
      startWorkFailed: 'Не ўдалося стварыць worktree',
      convertBranch: 'Пераўтварыць галіну…',
      convertBranchTitle: 'Пераўтварыць галіну',
      convertBranchDesc: 'Адкрыйце занятыя галіны або стварыце worktree для свабоднай галіны.',
      convertBranchPlaceholder: 'Пошук галін…',
      convertBranchInstead: 'Пераўтварыць існую галіну',
      branchOpenExisting: 'адкрыць',
      branchSwitchHome: 'перайсці на галоўную',
      branchCreateWorktree: 'новы worktree',
      branchesLoading: 'Загрузка галін…',
      noBranches: 'Галін не знойдзена',
      removeWorktree: 'Выдаліць worktree',
      removeWorktreeFailed: 'Не ўдалося выдаліць worktree (ёсць незакамічаныя змены?)',
      removeWorktreeConfirm:
        'Выдаліць з git (выдаляе каталог worktree; галіна застаецца) або проста схаваць паласу з бакавой панэлі і пакінуць worktree на дыску.',
      removeWorktreeDirty:
        'Гэты worktree мае незакамічаныя змены. Прымусова выдаліць яго (адкіне гэтыя змены) або проста схаваць паласу і пакінуць яго на дыску.',
      forceRemove: 'Прымусова выдаліць',
      enter: label => `Адкрыць ${label}`,
      reorder: label => `Змяніць парадак ${label}`,
      toggle: label => `Пераключыць сесіі ${label}`,
      back: 'Усе праекты'
    },
    newSessionIn: label => `Новая сесія ў ${label}`,
    showMoreIn: (count, label) => `Паказаць яшчэ ${count} у ${label}`,
    loading: 'Загрузка…',
    loadMore: 'Загрузіць яшчэ',
    loadCount: step => `Загрузіць яшчэ ${step}`,
    row: {
      pin: 'Замацаваць',
      unpin: 'Адмацаваць',
      copyId: 'Капіяваць ID',
      export: 'Экспарт',
      branchFrom: 'Галіна',
      rename: 'Перайменаваць',
      archive: 'Архіваваць',
      newWindow: 'Новае акно',
      hideTabBar: 'Схаваць панэль укладок',
      openInNewTab: 'Адкрыць у новай укладцы',
      openInSplit: 'Адкрыць у раздзеленым акне',
      copyIdFailed: 'Не ўдалося скапіяваць ID сеансу',
      actionsFor: title => `Дзеянні для ${title}`,
      sessionActions: 'Дзеянні з сеансам',
      sessionRunning: 'Сесія выконваецца',
      needsInput: 'Патрабуе вашага ўводу',
      waitingForAnswer: 'Чакае вашага адказу',
      finishedUnread: 'Завершана — непрачытана',
      backgroundRunning: 'Фонавая задача выконваецца',
      handoffOrigin: platform => `Перададзена з ${platform}`,
      ownedByProfile: profile => `Профіль: ${profile}`,
      renamed: 'Перайменавана',
      renameFailed: 'Памылка перайменавання',
      renameTitle: 'Перайменаваць сесію',
      renameDesc: 'Дайце гэтаму чату запамінальную назву. Пакіньце пустым, каб ачысціць.',
      untitledPlaceholder: 'Сесія без назвы',
      untitledChat: id => `Чат ${id}`,
      ageNow: 'цяпер',
      ageDay: 'д',
      ageHour: 'г',
      ageMin: 'хв'
    },
    dateDivider: {
      today: 'Раней сёння',
      yesterday: 'Учора',
      thisWeek: 'Раней на гэтым тыдні',
      lastWeek: 'На мінулым тыдні',
      thisMonth: 'Раней у гэтым месяцы'
    }
  },
  composer: {
    message: 'Паведамленне',
    wakingProfile: profile => `Прабуджанне ${profile}…`,
    placeholderStarting: 'Запуск OpenAmer...',
    placeholderReconnecting: 'Перападключэнне да OpenAmer…',
    placeholderFollowUp: 'Адправіць удакладненне',
    newSessionPlaceholders: [
      'Што мы будуем?',
      'Дайце OpenAmer задачу',
      'Што ў галаве?',
      'Апішыце, што трэба',
      'Што трэба рашаць?',
      'Пытайце што хочаце',
      'Пачніце з мэты'
    ],
    followUpPlaceholders: [
      'Адправіце дадатковы запыт',
      'Дадайце больш контэксту',
      'Удасканаліце запыт',
      'Што далей?',
      'Працягвайце',
      'Рухайцеся далей',
      'Каарыгуйце або працягвайце'
    ],
    startVoice: 'Пачаць галасавую размову',
    queueMessage: 'Паставіць паведамленне ў чаргу',
    steer: 'Кіраваць бягучым запускам',
    stop: 'Стоп',
    send: 'Адправіць',
    speaking: 'Гаворыць',
    transcribing: 'Транскрыбуецца',
    thinking: 'Думае',
    muted: 'Без гуку',
    listening: 'Слухае',
    muteMic: 'Выключыць мікрафон',
    unmuteMic: 'Уключыць мікрафон',
    stopListening: 'Спыніць слуханне і адправіць',
    stopShort: 'Стоп',
    endConversation: 'Завяршыць галасавую размову',
    endShort: 'Завяршыць',
    stopDictation: 'Спыніць дыктоўку',
    transcribingDictation: 'Транскрыпцыя дыктоўкі',
    voiceDictation: 'Галасавая дыктоўка',
    speakReplies: 'Чытаць адказы ўголас',
    stopSpeakingReplies: 'Спыніць чытанне адказаў уголас',
    lookupLoading: 'Пошук…',
    lookupNoMatches: 'Супадзенняў няма.',
    lookupTry: 'Спрабуйце',
    lookupOr: 'або',
    commonCommands: 'Агульныя каманды',
    hotkeys: 'Гарачыя клавішы',
    helpFooter: 'адкрывае поўную панэль · Backspace закрывае',
    commandDescs: {
      '/help': 'поўны спіс каманд + гарачых клавіш',
      '/clear': 'пачаць новую сесію',
      '/resume': 'працягнуць папярэднюю сесію',
      '/details': 'кіраваць узроўнем дэталізацыі транскрыпта',
      '/copy': 'капіяваць выдзяленне або апошняе паведамленне асістэнта',
      '/quit': 'выйсці з openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'спасылкі на файлы, папкі, URL, git',
      'composer.slash': 'палітра slash-каманд',
      'composer.help': 'гэтая кароткая даведка (выдаліце, каб схаваць)',
      'composer.sendNewline': 'адправіць · Shift+Enter для новага радка',
      'composer.sendQueued': 'адправіць наступны ход з чаргі',
      'keybinds.openPanel': 'усе спалучэнні клавіш',
      'composer.cancel': 'закрыць усплывальнае акно · скасаваць запуск',
      'composer.history': 'пераключыць усплывальнае акно / гісторыю'
    },
    attachUrlTitle: 'Далучыць URL',
    attachUrlDesc: 'OpenAmer атрымае старонку і ўключыць яе як кантэкст для гэтага ходу.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Уключыце поўны URL, напр.',
    attach: 'Далучыць',
    queued: count => `${count} У чарзе`,
    queuedPaused: count => `${count} У чарзе — павузавана`,
    attachmentOnly: 'Ход толькі з далучэннем',
    emptyTurn: 'Пусты ход',
    attachments: count => `${count} улачэнне${count === 1 ? '' : 's'}`,
    editingInComposer: 'Рэдагаванне ў полі ўводу',
    editingQueuedInComposer: 'Рэдагаванне ходу з чаргі ў полі ўводу',
    queueEdit: 'Рэдагаваць',
    queueSendNext: 'Далей',
    queueSend: 'Адправіць',
    queueDelete: 'Выдаліць',
    queueResume: 'Працягнуць',
    queueResumeTip: 'Прыпынена праз Stop — працягнуць адпраўку ходаў з чаргі',
    queueStuckTitle: 'Паведамленне ў чарзе не адпраўлена',
    queueStuckBody: 'Чарговы запыт увесь час не адпраўляўся. Ён усё яшчэ ў чарзе — паспрабуйце адправіць яго зноў.',
    previewUnavailable: 'Перадпрагляд недаступны',
    previewLabel: label => `Прадваранне ${label}`,
    couldNotPreview: label => `Немагчыма прадаварыць ${label}`,
    removeAttachment: label => `Выдаліць ${label}`,
    dictating: 'Дыктоўка',
    preparingAudio: 'Падрыхтоўка аўдыя',
    speakingResponse: 'Агучванне адказу',
    readingAloud: 'Чытанне ўголас',
    themeSuggestions: 'Прапановы тэм працоўнага стала',
    noMatchingThemes: 'Няма адпаведных тэм.',
    themeTryPre: 'Паспрабуйце',
    themeTryPost: '.',
    attachLabel: 'Далучыць',
    files: 'Файлы…',
    folder: 'Папка…',
    images: 'Выявы…',
    pasteImage: 'Уставіць выяву',
    url: 'Адреса…',
    promptSnippets: 'Фрагменты запытаў…',
    tipPre: 'Падказка: увядзіце',
    tipPost: 'каб спасылацца на файлы ў радку.',
    snippetsTitle: 'Фрагменты запытаў',
    snippetsDesc: 'Выберыце пачатковы запыт, каб уставіць у рэдактар.',
    dropFiles: 'Перацягніце файлы, каб прымацаваць',
    dropSession: 'Перацягніце, каб звязаць гэты чат',
    snippets: {
      codeReview: {
        label: 'Агляд кода',
        description: 'Праверце бягучую змену на рэгрэсіі, страчаныя крайнія выпадкі і адсутныя тэсты.',
        text: 'Калі ласка, праверце гэта на памылкі, рэгрэсіі і адсутныя тэсты.'
      },
      implementationPlan: {
        label: 'План рэалізацыі',
        description: 'Апішыце падыход перад змяненнем кода, каб дыф заставаўся сфакусаваным.',
        text: 'Калі ласка, складзіце кароткі план рэалізацыі перад змяненнем кода.'
      },
      explainThis: {
        label: 'Растлумачце гэта',
        description: 'Раскажыце, як працуе выбраны код, і дашліце спасылкі на ключавыя файлы.',
        text: 'Калі ласка, растлумачце, як гэта працуе, і пакажыце ключавыя файлы.'
      }
    },
    promptLab: {
      title: 'Лабараторыя промптаў',
      description: 'Шукайце, праглядайце па тэмах або захоўвайце свае промпты.',
      searchPlaceholder: 'Знайсці промпты',
      saved: 'Захаваныя промпты',
      savedEmpty: 'Пакуль няма захаваных промптаў',
      topicsTitle: 'Тэмы',
      showLess: 'Паказаць менш',
      showMore: 'Паказаць больш',
      filterAll: 'Усе',
      filterCore: 'OpenAmer',
      filterOwn: 'Мае',
      empty: 'Няма адпаведных промптаў',
      emptyHint: 'Выберыце іншую тэму або ачысціце пошук.',
      newPrompt: 'Новы промпт',
      newPromptTitle: 'Назва',
      newPromptBody: 'Тэкст промпта з [плейсхолдарамі]',
      savePrompt: 'Захаваць промпт',
      cancelPrompt: 'Скасаваць',
      bookmark: 'Дадаць промпт у закладкі',
      unsavePrompt: 'Выдаліць закладку',
      removePrompt: 'Выдаліць промпт',
      suggestedByCore: 'Прапанаваны OpenAmer',
      createdByYou: 'Створаны вамі',
      insertHint: 'на промпце ўстаўляе яго ў поле ўводу',
      topics: {
        analyze: 'Аналізаваць',
        ask: 'Спытацца',
        assist: 'Дапамогчы',
        followUp: 'Удакладненне',
        code: 'Код',
        create: 'Стварыць',
        edit: 'Рэдагаваць',
        learn: 'Вучыцца',
        optimize: 'Аптымізаваць',
        personalize: 'Персаналізаваць',
        prepare: 'Падрыхтаваць',
        troubleshoot: 'Дыягностыка'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Спараўнайце аналіз з падтрымкай ІІ і ручной аналіз для [purpose]: перавагі, сляпыя зоны і які метад лепш для якога выпадку.',
          title: 'Спараўнаць ІІ з ручным аналізам'
        },
        'compare-options': {
          body: 'Пералічыце плюсы і мінусы [Option A] і [Option B] для [project] па аднолькіх крытэрыях, а потым рэкамендуйце адзін з тлумачэннем.',
          title: 'Ацаніць варыянты A і B'
        },
        'compare-history': {
          body: 'Спараўнаць, як [projects or approaches] павялі сябе на працягу [time range], і вылучыць высновы, якія застаюцца актуальнымі.',
          title: 'Спараўнаць мінулыя вынікі'
        },
        'summarize-differences': {
          body: 'Сумаваць ключавыя адлікі паміж [tool 1] і [tool 2] для [use case] у табліцы: магчымасці, кошт, намаганне, рызыка.',
          title: 'Сумаваць адлікі інструментаў'
        },
        'root-cause': {
          body: 'Прааналізуйце [symptom] і аддзяліце каранёную прычыну ад пабочнага эфекту. Для кожнай гіпотэзы пазначце праверку, якая яе аспірае.',
          title: 'Аддзяліць прычыну ад сімптома'
        },
        'measure-claim': {
          body: 'Маё сцверджанне — [claim]. Азначце дакладнае вымярэнне, якое дакажа або аспірае яго, а потым выканайце яго і пакажыце лік.',
          title: 'Ператварыць сцверджанне ў вымярэнне'
        },
        'clarify-scope': {
          body: 'Перад рэалізацыяй [task] спытайце мяне пяць пытанняў, адказы на якія найбольш змяняюць дызайн.',
          title: 'Удакладніць перад распрацоўкай'
        },
        'challenge-assumptions': {
          body: 'Пералічыце ўсе дапушчэнні, якія гэты план робіць пра [area]. Адзначце, якія з іх пацвярджаныя, а якія — здагадкі.',
          title: 'Выявіце схаваныя дапушчэнні'
        },
        'whats-missing': {
          body: 'Чаго тут не хапае, каб лічыць [goal] завершаным? Назвіце прабелы ў доказах, тэстах, дакументацыі і апрацоўцы памылак асобна.',
          title: 'Чаго пакуль не хапае'
        },
        'decision-record': {
          body: 'Напішце кароткі запіс рашэння па [decision]: кантэкст, разгледжаныя варыянты, выбар, наступствы і тое, што яго адменіць.',
          title: 'Напішце запіс рашэння'
        },
        'second-opinion': {
          body: "Выступайце як скептычны рэцэнзент [plan or code]. Дзе, на ваш погляд, ён зламаецца першым, і што з'яўляецца самым танным заслонам?",
          title: 'Атрымайце другое меркаванне'
        },
        'plan-my-day': {
          body: 'Упорядакуйце адкрытую працу ў гэтым праекце па ўплыве і выберыце тры справы, якія мне варта зрабіць сёння, з прычынай для кожнай.',
          title: 'Сплануйце мой дзень'
        },
        'summarize-thread': {
          body: 'Перакажыце гэту размову: прынятыя рашэнні, адкрытыя пытанні і тое, што будзе далей. Не больш за 150 слоў.',
          title: 'Перакажыце гэту галку'
        },
        'draft-reply': {
          body: 'Складзіце чарнавік адказу на [message] маім голасам: каротка, па фактах, без вады. Назвіце адно, што мне ўсё яшчэ трэба ад іх.',
          title: 'Складзіце чарнавік адказу'
        },
        checklist: {
          body: 'Ператварыце [goal] у парарокаваны чэкліст з крокам праверкі для кожнага пункта, каб нічога нельга было адзначыць як завершанае без доказаў.',
          title: 'Ператварыце гэта ў чэкліст'
        },
        'meeting-notes': {
          body: 'Ператварыце гэтыя нататкі ў заданні з адказным і наступным крокам, а потым пералічыце, што пакуль не вырашана.',
          title: 'Нататкі ў дзеянні'
        },
        'resume-work': {
          body: 'Прачытайце бягучы стан гэтага праекта і скажыце дакладна, дзе мы спыніліся, што пацвярджана і які наступны крок.',
          title: 'Працягнуць з таго месца, дзе мы спыніліся'
        },
        'find-open-todos': {
          body: 'Знайдзіце ў гэтым праекце TODO, FIXME і недапрацаваныя шляхі кода, а потым упорядакуйце іх па рызыцы, калі іх пакінуць без увагі.',
          title: 'Знайдзіце незавершаныя месцы'
        },
        'recap-session': {
          body: 'Перакажыце апошнюю сесію па [topic]: што змянілася на дыску, што было толькі заяўлена і што ўсё яшчэ патрабуе доказаў.',
          title: 'Перакажыце апошнюю сесію'
        },
        'catch-up-changes': {
          body: 'Пакажыце, што змянілася ў гэтым рэпазіторыі з [date or commit], і аддзяліце змены ў паводзінах ад рэфакторынгу і фарматавання.',
          title: 'Азнаямцеся са зменамі'
        },
        'restore-context': {
          body: 'Аднавіце маю кантэкст для [task] з рэпазіторыя і нататак: што ён робіць, як тэстуецца і дзе звычайна ламаецца.',
          title: 'Аднавіце маю кантэкст'
        },
        'code-review': {
          body: "Праверце бягучую змену на рэгрэсіі, страчаныя крайнія выпадкі і адсутныя тэсты. Паведаміце пра знаходкі паводле сур'ёзнасці, з файлам і радком.",
          title: 'Агляд кода'
        },
        'implementation-plan': {
          body: 'Напішыце кароткі план рэалізацыі, перш чым чапаць код: файлы, парадак змен, рызыкі і як правяраецца кожны крок.',
          title: 'План рэалізацыі'
        },
        'explain-this': {
          body: 'Растлумачце, як гэта працуе, і пакажыце ключавыя файлы: пункт уваходу, рух даных і неачавідная частка.',
          title: 'Растлумачце гэты код'
        },
        'write-tests': {
          body: 'Напішыце тэсты, якіх не хапае гэтай змене, уключаючы адзін, які падае да выпраўлення. Запусціце іх і пакажыце вывад.',
          title: 'Напішыце адсутныя тэсты'
        },
        'find-bug': {
          body: 'Знайдзіце, чаму адбываецца [symptom]. Фармулюйце па адной гіпотэзе за раз, даказвайце або адкідвайце яе вымярэннем, і толькі тады мяняйце код.',
          title: 'Знайдзіце памылку'
        },
        'tighten-diff': {
          body: 'Звядзіце гэтую змену да мінімальнага дыфу, які вырашае праблему. Пералічыце, што вы б выпусцілі і чаму.',
          title: 'Трымайце дыф малым'
        },
        'scaffold-feature': {
          body: 'Стварыце каркас [feature] ад пачатку да канца: мадэль даных, пункт уваходу, тэсты і дакументацыю. Назавіце кожны створаны файл.',
          title: 'Стварыце каркас функцыі'
        },
        'write-readme': {
          body: 'Напішыце README для гэтага праекта: што ён робіць, як запусціць, як праверыць, што працуе, і вядомыя абмежаванні.',
          title: 'Напішыце README'
        },
        'api-endpoint': {
          body: 'Дадайце endpoint для [resource]: маршрут, валідацыя, выпадкі памылак і тэст на кожны выпадак. Трымайцеся існуючых падыходаў.',
          title: 'Дадайце endpoint'
        },
        'ui-component': {
          body: 'Пабудуйце [component] з існуючых прымітываў: станы загрузкі, пустаты, памылкі і поўнага стану, плюс доступ з клавіятуры.',
          title: 'Пабудуйце кампанент UI'
        },
        'sample-data': {
          body: 'Згенеруйце рэалістычныя прыкладныя даныя для [entity]: 20 радкоў, якія паказваюць крайнія выпадкі, якія павінен перажыць UI.',
          title: 'Згенеруйце прыкладныя даныя'
        },
        'rename-across': {
          body: 'Перайменаваць [old name] у [new name] усюды, дзе ён выкарыстоўваецца, уключаючы тэсты, дакументацыю і канфігурацыю. Паказаць спіс да рэдагавання.',
          title: 'Перайменаванне па ўсім кодзе'
        },
        'extract-function': {
          body: 'Вылучыць [block] у асобную функцыю з тэстам. Захаваць паводзіны без змен і растлумачыць, чаму такая назва.',
          title: 'Вылучэнне функцыі'
        },
        'migrate-api': {
          body: 'Перавесці [call site] на [new API]. Пералічыць усе адрознікі ў паводзінах і пакрыць кожны тэстам.',
          title: 'Пераход на новы API'
        },
        'update-deps': {
          body: 'Абнавіць [dependency] да найноўшай сумяшчальнай версіі, выканаць праверкі і паведаміць, што зламалася, разам з дыфам, які гэта выправіў.',
          title: 'Абнаўленне залежнасцей'
        },
        'format-pass': {
          body: 'Запусціць фарматавальнік на [path] асобным комітам, каб наступнае сапраўднае змена было чытальным. Даказаць, што дыф — толькі фарматаванне.',
          title: 'Толькі фарматаванне'
        },
        'tour-codebase': {
          body: 'Правіце чытання па гэтым кодзе: пяць файлаў, якія тлумачць большасць яго, у правільным парадку, па адным сказе на кожны.',
          title: 'Тур па кодзе'
        },
        'teach-concept': {
          body: 'Навучыць мяне [concept], пачынаючы з таго, што я ўжо ведаю пра [related thing], з адным разбраным прыкладам і адной падводкай.',
          title: 'Навучэнне канцэпцыі'
        },
        'trace-dataflow': {
          body: 'Прасачыць [value] ад моманту ўваходу ў сістэму да моманту захавання і адлюстравання. Назваць кожны пераход па файле і функцыі.',
          title: 'Прасачыванне перацяку дадзеных'
        },
        'quiz-me': {
          body: 'Правіце мяне па [topic] пяццю пытаннямі, якія паступова ўскладаняюцца, а потым растлумачце тыя, на якія я не адказаў.',
          title: 'Правіце мяне'
        },
        'reading-list': {
          body: 'Дайце мне кароткі спіс для чытання па [topic]: спачатку першасныя крыніцы, для кожнай — на што яна адказвае і на што не.',
          title: 'Падбор спіска для чытання'
        },
        'profile-hotpath': {
          body: 'Прафіляваць [path or function] і назваць тры галоўныя выдаткі з лічбамі. Нічога не змяняць, пакуль замер не будзе паўтораны.',
          title: 'Прафіляванне гарачага шляху'
        },
        'reduce-tokens': {
          body: 'Зменшыць выдаткі токенаў на [prompt or request] удвое, не страціўшы часткі, якія змяняюць адказ. Паказаць да і пасля.',
          title: 'Змена выдаткаў токенаў'
        },
        'cache-plan': {
          body: 'Спраектаваць кэш для [call]: ключ, інвалідaцыя, рызыка састарэлых дадзеных і тэст, які даказвае, што прачытанне састарэлых дадзеных немагчыма.',
          title: 'Дадаць кэш'
        },
        'query-tuning': {
          body: 'Зрабіць [query] хутчэйшым і паказаць план да і пасля. Калі план не змяніўся, сказаць пра гэта і спыніцца.',
          title: 'Аптымізаваць запыт'
        },
        'bundle-size': {
          body: 'Тлумачыць, што прычыніла рост [bundle] на [size], і выдаліць гэта без змены паводзінняў. Даказаць розніцу ў памеры.',
          title: 'Паменшыць бандл'
        },
        'set-tone': {
          body: 'З гэтага моманту адказваць у [tone, e.g. blunt and short]. Код і каміты пакідаць на англійскай.',
          title: 'Задаць тон'
        },
        'set-format': {
          body: 'Спачатку даваць вынік, потым не больш за тры дадатковыя радкі. Без уступнай часткі і без канчатковага падсумка.',
          title: 'Задаць фармат адказу'
        },
        'define-boundaries': {
          body: 'Запомніць гэтыя правілы для гэтага праекта: заўсёды [do this], ніколі [do that]. Прымяняць іх без паўторных пытанняў.',
          title: 'Вызначыць, што рабіць і што не рабіць'
        },
        'remember-context': {
          body: 'Захаваць гэта як пастаянны кантэкст: [fact]. Выкарыстоўваць у будучых сесіях без запыту.',
          title: 'Запомніць гэты кантэкст'
        },
        'explain-my-style': {
          body: 'Прачытаць мае апошнія паведамленні і апісаць мой стиль працы ў пяці пунктах, потым сказаць, што табе варта змяніць, каб адпавядаць яму.',
          title: 'Вывучыць мой стыль'
        },
        'release-checklist': {
          body: 'Напісаць чекліст выпуску для [version]: што правярана, што выпускаецца, што абвяшчаецца і ўмову адкату.',
          title: 'Чекліст выпуску'
        },
        'migration-plan': {
          body: 'Напісаць план міграцыі для [change]: парадак крокаў, што можна бяспечна запускаць двойчы і як правяраць кожны этап.',
          title: 'План міграцыі'
        },
        'test-plan': {
          body: 'Напісаць план тэстаў для [feature]: важныя выпадкі, па адным тэсце на кожны, і які ты напісаў бы першым.',
          title: 'План тэстаў'
        },
        'risk-register': {
          body: 'Пералічыць рызыкі [plan] з вераятнасцю, уплывам і самым танным раннім сігналам для кожнага.',
          title: 'Рэестр рызык'
        },
        'rollback-plan': {
          body: 'Напісаць план адкату для [change]: дакладныя крокі назад, якія даныя трэба захаваць і як даказаць, што адкат спрацаваў.',
          title: 'План адкату'
        },
        'debug-repro': {
          body: 'Ствары мінімальную рэпрадукцыю [bug] і пакажы, што яна падае. Не выпраўляй, пакуль рэпрадукцыя не надзейная.',
          title: 'Ствары рэпрадукцыю'
        },
        'read-stacktrace': {
          body: 'Прачытай гэты стэк-трэйс, назві першы кадр, які належыць нам, і скажы, у якім стане быў код у той момант.',
          title: 'Прачытай стэк-трэйс'
        },
        'flaky-test': {
          body: 'Высветлі, чаму [test] няўстойлівы: гэта таймінгі, агульны стан ці асяроддзе? Пакажы доказы, потым выправі прычыну.',
          title: 'Прыручы няўстойлівы тэст'
        },
        'env-diff': {
          body: 'Параўнай асяроддзе, дзе [thing] працуе, з тым, дзе яно падае: версіі, шляхі, зменныя асяроддзя, правы.',
          title: 'Параўнай асяроддзі'
        },
        'recover-state': {
          body: 'Гэты стан зламаны: [symptom]. Вызнач, што яшчэ цэлае, зрабі рэзервовую копію, затым рамантуй па адным правераным кроку за раз.',
          title: 'Аднаві зламаны стан'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агенты',
    background: count => `${count} Фон`,
    subagents: count => `${count} Пад-агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Задачы ${done}/${total}`,
    running: 'Выконваецца',
    stop: 'Спыніць',
    dismiss: 'Закрыць',
    exit: code => `выхад ${code}`,
    coding: {
      title: 'Працоўнае дрэва',
      noBranch: 'Няма галіны',
      detached: 'адлучаны',
      clean: 'Ачысціць',
      changed: count => `${count} зменена`,
      ahead: count => `${count} наперад`,
      behind: count => `${count} ззаду`,
      review: 'Прагляд',
      close: 'Закрыць',
      openChanges: 'Адкрыць змены',
      openFile: 'Адкрыць файл',
      stage: 'Індэксаваць',
      unstage: 'Зняць з індэкса',
      stageAll: 'Індэксаваць усё',
      viewAsTree: 'Паказаць як дрэва',
      viewAsList: 'Паказаць як спіс',
      revert: 'Адмяніць',
      revertAll: 'Адмяніць усё',
      revertConfirm: 'Адхіліць змены ў гэтым файле і вярнуць яго да зафіксаванага стану? Гэта нельга адмяніць.',
      revertAllConfirm: 'Адхіліць усе змены і вярнуць файлы да зафіксаванага стану? Гэта нельга адмяніць.',
      staged: 'Індэксаваныя',
      noChanges: 'Няма змен',
      notRepo: 'Не рэпазіторый git',
      noDiff: 'Няма адрозненняў для паказу',
      scopeUncommitted: 'Незафіксаваныя',
      scopeBranch: 'Галіна',
      scopeLastTurn: 'Апошні ход',
      commit: 'Зафіксаваць',
      commitAndPush: 'Зафіксаваць і адправіць',
      commitPlaceholder: 'Паведамленне (⌘↵ — зафіксаваць)',
      generateCommitMessage: 'Згенераваць паведамленне каміта',
      stopGenerating: 'Спыніць генерацыю',
      createPr: 'Стварыць PR',
      openPr: 'Адкрыць PR',
      ghMissing: 'Усталюйце GitHub CLI (gh) і ўвайдзіце, каб адкрываць PR',
      agentShip: 'Папрасіць OpenAmer адкрыць PR',
      agentShipPrompt:
        'Праверце бягучыя змены, зафіксуйце іх з ясным паведамленнем conventional commit, адпраўце галіну і адкрыйце pull request.',
      newBranch: 'Новая галіна',
      branchOffFrom: base => `Новая ветка з ${base}`,
      switchTo: branch => `Пераключыцца на ${branch}`,
      switchFailed: branch => `Немагчыма пераключыцца на ${branch}`,
      worktrees: 'Рабочыя дрэвы'
    }
  },
  updates: {
    stages: {
      idle: 'Падрыхтоўка…',
      prepare: 'Падрыхтоўка…',
      fetch: 'Спампоўванне…',
      pull: 'Амаль гатова…',
      pydeps: 'Завяршаем…',
      update: 'Абнаўленне OpenAmer…',
      rebuild: 'Перабудова праграмы для працоўнага стала…',
      restart: 'Перазапуск OpenAmer…',
      done: 'Абнаўленне завершана',
      manual: 'Абнавіце з тэрмінала',
      guiSkew: 'Абнавіце настольную праграму',
      error: 'Абнаўленне прыпынена'
    },
    checking: 'Пошук абнаўленняў…',
    checkFailedTitle: 'Не ўдалося праверыць абнаўленні',
    tryAgain: 'Паспрабуйце яшчэ раз',
    notAvailableTitle: 'Абнаўленне недаступнае',
    unsupportedMessage: 'Гэтая версія OpenAmer не можа абнавіцца знутры праграмы.',
    connectionRetry: 'Праверце злучэнне і паспрабуйце яшчэ раз.',
    latestBody: 'Вы выкарыстоўваеце апошнюю версію.',
    latestBodyBackend: 'Бэкенд працуе на апошняй версіі.',
    allSetTitle: 'Усё гатова',
    availableTitle: 'Даступнае новае абнаўленне',
    availableBody: 'Новая версія OpenAmer гатова да ўсталявання.',
    availableTitleBackend: 'Даступнае абнаўленне бэкенда',
    availableBodyBackend: 'Больш новая версія падключанага бэкенда OpenAmer гатова да ўсталявання.',
    availableBodyNoChangelog: 'Больш новая версія гатова. Заўвагі да выпуску недаступныя для гэтага тыпу ўсталявання.',
    updateNow: 'Абнавіць зараз',
    maybeLater: 'Магчыма, пазней',
    moreChanges: count => `+ ${count} дадатковыя змены${count === 1 ? '' : 's'} уключаны.`,
    manualTitle: 'Абнавіць з тэрмінала',
    manualBody:
      'Вы ўсталявалі OpenAmer з каманднага радка, таму абнаўленні таксама запускаюцца там. Устаўце гэта ў тэрмінал:',
    manualPickedUp: 'OpenAmer падхопіць новую версію пры наступным запуску.',
    guiSkewTitle: 'Абнавіць праграму для працоўнага стала',
    guiSkewBody:
      'Бэкенд быў абноўлены, але гэты пакет праграмы для працоўнага стала не змяніўся. Абнавіце або пераўсталюйце праграму OpenAmer для працоўнага стала (ваш AppImage / .deb / .rpm), каб яна адпавядала.',
    copy: 'Капіяваць',
    copied: 'Скапіявана',
    done: 'Гатова',
    applyingBody:
      'Абнаўляльнік OpenAmer працуе ў сваім акне і аўтаматычна зноў адкрывае OpenAmer пасля завяршэння. Не адкрывайце OpenAmer самастойна, пакуль ідзе абнаўленне.',
    applyingBodyBackend:
      'Аддалены бэкенд прымяняе абнаўленне і перазапусціцца. OpenAmer аўтаматычна падключыцца зноў, калі той вернецца.',
    applyingClose: 'Гэтае акно зачыніцца падчас абнаўлення, потым OpenAmer адкрыецца сам.',
    errorTitle: 'Абнаўленне не завяршылася',
    errorBody: 'Не хвалюйцеся — нічога не страчана. Вы можаце паспрабаваць зноў зараз.',
    notNow: 'Не зараз',
    applyStatus: {
      preparing: 'Абнаўленне бэкенда…',
      pulling: 'Бэкенд абнаўляецца…',
      restarting: 'Бэкенд перазапускаецца, каб загрузіць абнаўленне…',
      notAvailable: 'Абнаўленне недаступнае для гэтага бэкенда.',
      failed: 'Абнаўленне бэкенда не ўдалося.',
      noReturn: 'Бэкенд не вярнуўся анлайн. Абнаўленне магло не завяршыцца — праверце хост бэкенда.'
    },
    appErrors: {
      updateLocked:
        'Абнаўленне перапынена: іншае акно OpenAmer або тэрмінал з openamer трымае гэтую ўсталёўку адкрытай. Закрыйце яго і паўтарыце.',
      updateFailed: 'Абнаўленне не завяршылася. Не хвалюйцеся — нічога не страчана. Вы можаце паспрабаваць зноў зараз.'
    }
  },
  install: {
    stageStates: {
      pending: 'Чакае',
      running: 'Усталёўваецца',
      succeeded: 'Гатова',
      skipped: 'Прапушчана',
      failed: 'Памылка'
    },
    oneTimeTitle: 'OpenAmer патрабуе аднаразовай усталёўкі',
    unsupportedDesc: platform =>
      `Аўтаматычная інсталяцыя пры першым запуску недаступная на ${platform} яшчэ. Адкрыйце Тэрмінал і запусціце ніжэйпісанаю каманду, потым запусціце гэтую праграму яшчэ раз. Наступныя запускі прапусцяць гэты крок.`,
    installCommand: 'Каманда ўсталёўкі',
    copyCommand: 'Капіяваць каманду',
    viewDocs: 'Дакументацыя ўсталёўкі',
    installTo: 'Усталюецца ў',
    retryAfterRun: 'Я запусціў — паўтарыць',
    setupChoiceTitle: 'Наладзіць OpenAmer Desktop',
    setupChoiceDesc:
      'Падключыце гэту праграму да шлюза OpenAmer, які вы ўжо запускаеце, або ўсталюйце OpenAmer лакальна на гэтым камп’ютары.',
    connectExistingTitle: 'Падключыцца да існуючага OpenAmer',
    connectExistingShort: 'Падключыць існуючы',
    connectExistingDesc:
      'Выкарыстоўвайце аддалены бэкенд з токенам сеансу або ўваходам праз браўзер. Лакальная ўсталёўка не пачнецца.',
    installLocalTitle: 'Усталяваць OpenAmer лакальна',
    installLocalDesc: "Спампуйце OpenAmer, стварыце для яго асяроддзе Python і запусціце бэкенд на гэтым камп'ютары.",
    localStartUnavailable:
      'Лакальная ўстаноўка не змагла запусціцца. Перазапусціце OpenAmer Desktop і паспрабуйце зноў.',
    remoteSetupTitle: 'Падключыцца да існуючага OpenAmer',
    remoteSetupDesc: 'Увядзіце URL шлюза. OpenAmer Desktop вызначыць, патрэбны токен ці ўваход праз браўзер.',
    remoteUrlTitle: 'URL шлюза',
    remoteUrlDesc: 'Выкарыстайце базавы URL шлюза OpenAmer, уключаючы https://, калі шлюз аддалены.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Вызначэнне аўтэнтыфікацыі шлюза...',
    probeError: 'Не ўдалося дасягнуць гэтага шлюза OpenAmer.',
    identityProvider: 'ваш правайдэр ідэнтычнасці',
    authTitle: 'Аўтэнтыфікацыя',
    authNeedsOauth: provider => `Увайдзіце з ${provider} перад праверкай гэтага шлюзу.`,
    authSignedIn: 'Уваход праз браўзер завершаны.',
    connected: 'Падключана',
    signIn: 'Увайсці',
    signInWith: provider => `Увайдзіце з ${provider}`,
    enterUrlFirst: 'Спачатку ўвядзіце URL шлюза.',
    signInIncomplete: 'Акно ўваходу зачынілася да завяршэння аўтэнтыфікацыі.',
    tokenTitle: 'Токен сеанса',
    tokenDesc: 'Устаўце токен сеанса з файла .env аддаленага шлюза.',
    pasteSessionToken: 'Устаўце токен сеанса',
    incompleteSignInTest: 'Увайдзіце перад тэставаннем гэтага шлюза з доступам праз OAuth.',
    incompleteTokenTest: 'Увядзіце токен сеансу перад праверкай гэтага шлюза.',
    testConnection: 'Праверыць злучэнне',
    testSucceeded: (baseUrl, version) => `Падключана да ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Прымяніць і перападключыцца',
    backToSetup: 'Назад',
    failedTitle: 'Усталяванне не ўдалося',
    settingUpTitle: 'Наладка OpenAmer Agent',
    finishingTitle: 'Завяршэнне',
    failedDesc:
      'Адзін з крокаў усталявання не ўдаўся. У Windows гэта можа здарыцца, калі запушчаны іншы OpenAmer CLI або асобнік праграмы для працоўнага стала. Спыніце ўсе запушчаныя асобнікі OpenAmer, затым паўтарыце спробу. Падрабязнасці глядзіце ніжэй або ў журнале працоўнага стала, каб убачыць поўны запіс.',
    activeDesc:
      'Гэта аднаразовая наладка. Усталёўшчык OpenAmer спампоўвае залежнасці і наладжвае вашу машыну. Наступныя запускі прапусцяць гэты крок.',
    progress: (completed, total) => `${completed} з ${total} крокаў выканана`,
    currentStage: stage => ` -- зараз: ${stage}`,
    fetchingManifest: 'Атрыманне маніфеста ўсталёўшчыка...',
    error: 'Памылка',
    hideOutput: 'Схаваць вывад усталёўшчыка',
    showOutput: 'Паказаць вывад усталёўшчыка',
    lines: count => `${count} радок${count === 1 ? '' : 's'}`,
    noOutput: 'Вываду пакуль няма.',
    cancelling: 'Скасаванне...',
    cancelInstall: 'Скасаваць усталяванне',
    transcriptSaved: 'Поўны запіс захаваны ў',
    copiedOutput: 'Скапіявана!',
    copyOutput: 'Скапіяваць вывад',
    reloadRetry: 'Перазагрузіць і паўтарыць'
  },
  onboarding: {
    headerTitle: 'Давайце наладзім OpenAmer Agent',
    headerDesc: 'Падключыце пастаўшчыка мадэляў, каб пачаць чат. Большасць варыянтаў — адзін клік.',
    preparingInstall: 'OpenAmer завяршае ўстаноўку. Пры першым запуску гэта звычайна займае менш за хвіліну.',
    starting: 'Запуск OpenAmer…',
    lookingUpProviders: 'Пошук пастаўшчыкаў...',
    collapse: 'Згарнуць',
    otherProviders: 'Іншыя пастаўшчыкі',
    haveApiKey: 'У мяне ёсць ключ API',
    chooseLater: 'Я выберу пастаўшчыка пазней',
    recommended: 'Рэкамендуемы',
    connected: 'Падключана',
    featuredPitch: 'Адна падпіска, 300+ перадовых мадэляў — рэкамендуемы спосаб запуску OpenAmer',
    fireworksPitch: 'Прамы API мадэляў — перадовыя мадэлі на Fireworks',
    openRouterPitch: 'Адзін ключ, сотні мадэляў — надзейны стандартны варыянт',
    apiKeyOptions: {
      fireworks: {
        short: 'прамы API мадэляў',
        description: 'Прамы доступ да мадэляў, якія размешчаны на Fireworks AI.'
      },
      openrouter: {
        short: 'адзін ключ, шмат мадэляў',
        description: 'Размешчае сотні мадэляў за адным ключом. Добры стандартны варыянт для новых устаноўак.'
      },
      openai: {
        short: 'Мадэлі класа GPT',
        description: 'Прамы доступ да мадэляў OpenAI.'
      },
      gemini: {
        short: 'Мадэлі Gemini',
        description: 'Прамы доступ да мадэляў Google Gemini.'
      },
      xai: {
        short: 'Мадэлі Grok',
        description: 'Прамы доступ да мадэляў xAI Grok.'
      },
      local: {
        short: 'уласны хост',
        description:
          'Наладзьце OpenAmer на лакальны або ўласны эндпоінт, сумяшчальны з OpenAI (vLLM, llama.cpp, Ollama і інш.).'
      }
    },
    backToSignIn: 'Вярнуцца да ўваходу',
    getKey: 'Атрымаць ключ',
    replaceCurrent: 'Замяніць бягучае значэнне',
    pasteApiKey: 'Уставіць API-ключ',
    localApiKeyPlaceholder: 'API-ключ (неабавязкова — толькі калі ваш эндпоінт яго патрабуе)',
    couldNotSave: 'Не ўдалося захаваць уліковыя дадзеныя.',
    connecting: 'Падключэнне',
    update: 'Абнавіць',
    flowSubtitles: {
      pkce: 'Адкрые браўзер для ўваходу, затым працягне тут',
      device_code: 'Адкрые старонку праверкі ў браўзеры — OpenAmer падключыцца аўтаматычна',
      external: 'Увайдзіце адзін раз у тэрмінале, затым вярніцеся ў чат'
    },
    startingSignIn: provider => `Пачаток уваходу для ${provider}...`,
    verifyingCode: provider => `Праверка вашага кода з ${provider}...`,
    connectedProvider: provider => `${provider} злучаны`,
    connectedPicking: provider => `${provider} злучаны. Выбор мадэлі па змаўчанні...`,
    signInFailed: 'Не ўдалося ўвайсці. Паспрабуйце яшчэ раз.',
    pickDifferentProvider: 'Выберыце іншага пастаўшчыка',
    signInWith: provider => `Увайсці з ${provider}`,
    openedBrowser: provider => `Мы адкрылі ${provider} у вашым браўзары.`,
    authorizeThere: 'Аўтарызуйце OpenAmer там.',
    copyAuthCode: 'Скапіюйце код аўтарызацыі і ўстаўце яго ніжэй.',
    pasteAuthCode: 'Уставіць код аўтарызацыі',
    reopenAuthPage: 'Паўторна адкрыць старонку аўтарызацыі',
    autoBrowser: provider =>
      `Мы адкрылі ${provider} у вашым браўзары. Дазволіце OpenAmer таму і вы будзеце злучаны аўтаматычна — нічога капіраваць або ўстаўляць.`,
    reopenSignInPage: 'Паўторна адкрыць старонку ўваходу',
    waitingAuthorize: 'Чакаем вашай аўтарызацыі...',
    externalPending: provider =>
      `${provider} увайшоў праз свой CLI. Запусціце гэтую каманду ў термінале, потым вярніцеся і выберыце "Я ўвайшоў":`,
    signedIn: 'Я ўвайшоў',
    deviceCodeOpened: provider => `Мы адкрылі ${provider} у вашым браўзары. Увядзіце гэты код таму:`,
    reopenVerification: 'Паўторна адкрыць старонку праверкі',
    copy: 'Капіяваць',
    defaultModel: 'Мадэль па змаўчанні',
    freeTier: 'Бясплатны ўзровень',
    pro: 'Про',
    free: 'Бясплатна',
    price: (input, output) => `${input} у / ${output} вы на Mtok`,
    change: 'Змяніць',
    startChatting: 'Пачаць',
    docs: provider => `${provider} дак`
  },
  modelPicker: {
    title: 'Змяніць мадэль',
    current: 'бягучая:',
    unknown: '(невядома)',
    search: 'Фільтраваць пастаўшчыкоў і мадэлі...',
    noModels: 'Мадэлі не знойдзены.',
    addProvider: 'Дадаць пастаўшчыка',
    loadFailed: 'Не ўдалося загрузіць мадэлі',
    noAuthenticatedProviders: 'Няма аўтэнтыфікаваных правайдэраў.',
    pro: 'Про',
    proNeedsSubscription: 'Мадэлі Pro патрабуюць платнай падпіскі OpenAmer.',
    free: 'Бясплатна',
    freeTier: 'Бясплатны тарыф',
    priceTitle: 'Цана ўводу / вываду за мільён токенаў',
    wasPrice: 'было'
  },
  modelVisibility: {
    title: 'Мадэлі',
    search: 'Пошук мадэляў',
    noAuthenticatedProviders: 'Няма аўтэнтыфікаваных правайдэраў.',
    addProvider: 'Дадаць правайдэра…'
  },
  shell: {
    windowControls: 'Кіраванне акном',
    paneControls: 'Кіраванне панэллю',
    appControls: 'Кіраванне праграмай',
    modelMenu: {
      search: 'Пошук мадэляў',
      noModels: 'Мадэлі не знойдзены',
      editModels: 'Рэдагаваць мадэлі…',
      refreshModels: 'Абнавіць мадэлі',
      fast: 'Хутка'
    },
    modelOptions: {
      noOptions: 'Няма опцый для гэтай мадэлі',
      options: 'Опцыі',
      thinking: 'Разважанне',
      fast: 'Хутка',
      effort: 'Намаганне',
      minimal: 'Мінімальна',
      low: 'Нізка',
      medium: 'Сярэдне',
      high: 'Высока',
      xhigh: 'Надвысока',
      max: 'Максімум',
      ultra: 'Ультра',
      updateFailed: 'Не ўдалося абнавіць опцыю мадэлі',
      fastFailed: 'Не ўдалося абнавіць хуткі рэжым'
    },
    gatewayMenu: {
      gateway: 'Шлюз',
      connected: 'Падключана',
      connecting: 'Падключэнне',
      offline: 'Афлайн',
      inferenceReady: 'Інферэнцыя гатова',
      inferenceNotReady: 'Інферэнцыя не гатова',
      checkingInference: 'Праверка інферэнцыі',
      disconnected: 'Адключана',
      openSystem: 'Адкрыць сістэмную панэль',
      connection: label => `Злучэнне: ${label}`,
      recentActivity: 'Апошняя актыўнасць',
      viewAllLogs: 'Праглядзець усе журналы →',
      messagingPlatforms: 'Платформы паведамленняў'
    },
    approvalMode: {
      title: 'Рэжым зацвярджэння',
      ariaLabel: mode => `Рэжім дазволу: ${mode}`,
      manual: 'Уручную',
      manualDescription: 'Запытваць перад дзеяннямі, што патрабуюць зацвярджэння',
      smart: 'Разумны',
      smartDescription: 'Аўтаматычна ацэньваць дзеянні і запытваць пры неабходнасці',
      off: 'Выключана',
      offDescription: 'Выконваць без запытаў на зацвярджэнне'
    },
    statusbar: {
      unknown: 'невядома',
      restart: 'перазапуск',
      update: 'абнаўленне',
      updateInProgress: 'Ідзе абнаўленне',
      commitsBehind: (count, branch) => `${count} каміт${count === 1 ? '' : 's'} адстае ад ${branch}`,
      desktopVersion: version => `OpenAmer Настольная v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `кліент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Адалекае: ${host}`,
      connectionCloud: host => `Хмара: ${host}`,
      connectionCloudTooltip: host => `Злучаны з OpenAmer Cloud у ${host} · клікніце для кіравання`,
      connectionSshTooltip: host => `Злучаны праз SSH да ${host} · клікніце для кіравання`,
      connectionRemoteTooltip: host => `Злучаны да адалекога бэкенду ${host} · клікніце для кіравання`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `каміт ${sha}`,
      branch: branch => `галіна ${branch}`,
      closeCommandCenter: 'Закрыць цэнтр кіравання',
      openCommandCenter: 'Адкрыць цэнтр кіравання',
      showTerminal: 'Паказаць тэрмінал',
      hideTerminal: 'Схаваць тэрмінал',
      gateway: 'Шлюз',
      gatewayReady: 'гатовы',
      gatewayNeedsSetup: 'патрабуе наладкі',
      gatewayChecking: 'праверка',
      gatewayConnecting: 'падключэнне',
      gatewayOffline: 'афлайн',
      gatewayRestarting: 'перазапуск…',
      gatewayTitle: 'Статус шлюза інферэнцыі OpenAmer',
      agents: 'Агенты',
      closeAgents: 'Закрыць агентаў',
      openAgents: 'Адкрыць агентаў',
      subagents: count => `${count} пад-агент${count === 1 ? '' : 's'}`,
      failed: count => `${count} не ўдалося`,
      running: count => `${count} запушчаны`,
      cron: 'Крон',
      openCron: 'Адкрыць задачы крона',
      webhooks: 'Вэбхукі',
      openWebhooks: 'Адкрыць вэбхукі',
      starmap: 'Граф памяці',
      openStarmap: 'Адкрыць граф памяці',
      turnRunning: 'Працуе',
      currentTurnElapsed: 'Час бягучага ходу',
      contextUsage: 'Выкарыстанне кантэксту',
      contextUsagePanel: {
        categories: {
          conversation: 'Размова',
          mcp: 'МЦП',
          memory: 'Памяць',
          rules: 'Правілы',
          skills: 'Навыкі',
          subagent_definitions: 'Азначэнні субагентаў',
          system_prompt: 'Сістэмны промпт',
          tool_definitions: 'Азначэнні інструментаў'
        },
        empty: 'Пакуль няма даных кантэксту',
        loading: 'Загрузка разбору…',
        percentFull: percent => `${percent}% Поўны`,
        title: 'Выкарыстанне кантэксту',
        tokenSummary: (used, max) => `${used} / ${max} Токенаў`
      },
      openContextUsage: 'Адкрыць разбор выкарыстання кантэксту',
      session: 'Сеанс',
      runtimeSessionElapsed: 'Прайшоў час сеансу',
      yoloOn:
        'YOLO ўключана — аўтаматычного прыймаўлення небезпечных каманд. Кліцніце, каб вымкнуць. Shift+click пераключае галабіна.',
      yoloOff: 'YOLO выключана — click аўтаматычного даўожлення небезпечных каманд. Shift+click пераключае галабіна.',
      modelNone: 'няма',
      noModel: 'няма мадэлі',
      switchModel: 'Пераключыць мадэль',
      openModelPicker: 'Адкрыць выбар мадэлі',
      modelPinned: 'замацавана вамі; новыя чаты выкарыстоўваюць гэта замест прадвызначанага ў Наладах',
      modelTitle: (provider, model) => `Мадэль · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Правая бакавая панэль',
    panelsAria: 'Панэлі правай бакавой панэлі',
    files: 'Файлавая сістэма',
    terminal: 'Тэрмінал',
    noFolderSelected: 'Папка не выбрана',
    changeCwdTitle: 'Змяніць працоўны каталог',
    remotePickerTitle: 'Выбраць аддаленую папку',
    remotePickerDescription: 'Прагляд папак на падключаным бэкендзе.',
    remotePickerSelect: 'Выбраць папку',
    folderTip: cwd => `${cwd} — клікніце для змены тэчкі`,
    openFolder: 'Адкрыць папку',
    refreshTree: 'Абнавіць дрэва',
    collapseAll: 'Згарнуць усе папкі',
    previewUnavailable: 'Прагляд недаступны',
    couldNotPreview: path => `Немагчыма перадпрагляд ${path}`,
    noProjectTitle: 'Няма праекта',
    noProjectBody: 'Адкрыйце праект, каб праглядаць яго файлы і змены.',
    noProjectOpen: 'Праект не адкрыты',
    noDiffs: 'Няма адрозненняў',
    unreadableTitle: 'Нечытальна',
    unreadableBody: error => `Немагчыма прачытаць гэтую тэчку (${error}).`,
    emptyTitle: 'Пуста',
    emptyBody: 'Гэтая папка пустая.',
    treeErrorTitle: 'Памылка дрэва',
    treeErrorBody: 'Памылка адлюстравання гэтай папкі ў дрэве файлаў.',
    tryAgain: 'Паспрабаваць зноў',
    loadingTree: 'Загрузка дрэва файлаў',
    loadingFiles: 'Загрузка файлаў',
    terminalHide: 'Схаваць тэрмінал',
    terminalsAria: 'Тэрміналы',
    terminalNew: 'Новы тэрмінал',
    terminalCloseOthers: 'Закрыць іншыя',
    terminalCloseAll: 'Закрыць усе',
    addToChat: 'Дадаць у чат'
  },
  preview: {
    tab: 'Прагляд',
    closeTab: label => `Закрыць ${label}`,
    closeOthers: 'Закрыць іншыя',
    closeToRight: 'Закрыць справа',
    closeAll: 'Закрыць усе',
    closePane: 'Закрыць панэль прагляду',
    loading: 'Загрузка прагляду',
    unavailable: 'Прагляд недаступны',
    opening: 'Адкрыццё...',
    hide: 'Схаваць',
    openPreview: 'Адкрыць прагляд',
    openInBrowser: 'Адкрыць у браўзеры',
    linkHint: '⌘/Ctrl-клік для панэлі прагляду',
    sourceLineTitle: 'Клік, каб выбраць · Shift-клік, каб пашырыць · перацягнуць у кампазітар',
    source: 'КРЫНІЦА',
    renderedPreview: 'ПРАГЛЯД',
    diff: 'РОЗНІЦА',
    unknownSize: 'невядомы памер',
    binaryTitle: 'Гэта выглядае як бінарны файл',
    binaryBody: label => `Перадпрагляд ${label} можа паказаць нечытальны тэкст.`,
    largeTitle: 'Гэты файл вялікі',
    largeBody: (label, size) => `${label} з'яўляецца ${size}. OpenAmer паказвае толькі першыя 512 KB.`,
    previewAnyway: 'Усё ж прагледзець',
    truncated: 'Паказваюцца першыя 512 КБ.',
    noInlineTitle: 'Няма ўбудаванага прагляду',
    noInlineBody: mimeType => `${mimeType || 'This file type'} яшчэ можа быць дададзены як кантэкст.`,
    edit: 'Рэдагаваць',
    editing: 'Рэдагаванне',
    unsavedChanges: 'Незахаваныя змены',
    saveFailed: message => `Не ўдалося захаваць: ${message}`,
    diskChangedTitle: 'Файл змяніўся на дыску',
    diskChangedBody:
      'Гэты файл змяніўся пасля таго, як вы яго адкрылі. Перазапісаць яго вашай версіяй ці адхіліць праўкі і перазагрузіць?',
    overwrite: 'Перазапісаць',
    discardReload: 'Адкінуць і перазагрузіць',
    console: {
      deselect: 'Зняць выбар запісу',
      select: 'Выбраць запіс',
      copyFailed: 'Не ўдалося скапіяваць вывад кансолі',
      copyEntry: 'Скапіяваць гэты запіс',
      sendEntry: 'Адправіць гэты запіс у чат',
      messages: count => `${count} паведамлення кансоль`,
      resize: 'Змяніць памер кансолі прагляду',
      title: 'Кансоль прагляду',
      selected: count => `${count} абрана`,
      sendToChat: 'Адправіць у чат',
      copySelected: 'Скапіяваць выбранае ў буфер абмену',
      copyAll: 'Скапіяваць усё ў буфер абмену',
      copy: 'Скапіяваць',
      clear: 'Ачысціць',
      empty: 'Паведамленняў кансолі пакуль няма.',
      promptHeader: 'Кансоль прагляду:',
      sentTitle: 'Адпраўлена ў чат',
      sentMessage: count => `${count} запіс логу${count === 1 ? 'y' : 'ies'} дададзены да кампозера`
    },
    web: {
      appFailedToBoot: 'Не ўдалося запусціць праграму прагляду',
      serverNotFound: 'Сервер не знойдзены',
      failedToLoad: 'Не ўдалося загрузіць прагляд',
      tryAgain: 'Паспрабаваць зноў',
      restarting: 'OpenAmer перазапускаецца...',
      askRestart: 'Папрасіце OpenAmer перазапусціць сервер',
      lookingRestart: taskId => `OpenAmer шукае сервер перадварання для перазапуску (${taskId})`,
      restartingTitle: 'Перазапускаецца сервер прагляду',
      restartingMessage: 'OpenAmer працуе ў фоне. Сачыце за прагрэсам у кансолі прагляду.',
      startRestartFailed: message => `Немагчыма запусціць перазапуск сервера: ${message}`,
      restartFailed: 'Не ўдалося перазапусціць сервер',
      hideConsole: 'Схаваць кансоль прагляду',
      showConsole: 'Паказаць кансоль прагляду',
      hideDevTools: 'Схаваць DevTools прагляду',
      openDevTools: 'Адкрыць DevTools прагляду',
      finishedRestarting: message =>
        `OpenAmer завяршыў перазапуск сервера перадварання${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Перазапуск сервера не ўдаўся: ${message}`,
      unknownError: 'невядомая памылка',
      restartedTitle: 'Сервер прагляду перазапушчаны',
      reloadingNow: 'Цяпер перазагружаецца прагляд.',
      restartFailedTitle: 'Не ўдалося перазапусціць прагляд',
      restartFailedMessage: 'OpenAmer не змог перазапусціць сервер.',
      stillWorking:
        'OpenAmer усё яшчэ працуе, але вынік перазапуску яшчэ не паступіў. Каманда сервера можа выконвацца на пярэднім плане.',
      workspaceReloading: 'Працоўная прастора змянілася, перазагружаем прагляд',
      fileChanged: url => `Файл зменены, перазагрузка перадварання: ${url}`,
      filesChanged: (count, url) => `${count} змен файлаў, перазагрузка перадварання: ${url}`,
      watchFailed: message => `Немагчыма назіраць за файлам перадварання: ${message}`,
      moduleMimeDescription:
        'Модульныя скрыпты аддаюцца з няправільным MIME-тыпам. Звычайна гэта значыць, што статычны файлавы сервер абслугоўвае праграму Vite/React замест сервера распрацоўкі праекта.',
      loadFailedConsole: (code, message) => `Загрузка не ўдалася${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Не ўдалося дасягнуць старонкі прагляду.',
      openTarget: url => `Адкрыць ${url}`,
      fallbackTitle: 'Прагляд'
    }
  },
  zones: {
    showHeader: 'Паказаць загаловак',
    hideHeader: 'Схаваць загаловак',
    minimize: 'Згарнуць',
    restore: 'Аднавіць',
    closeRunningTitle: 'Закрыць працуючую ўкладку?',
    closeRunningBody:
      'Гэты чат яшчэ працуе (або чакае вашага ўводу). Закрыццё ўкладкі схавае яго — сеанс захавае прагрэс і яго можна зноў адкрыць з бакавой панэлі.',
    closeRunningConfirm: 'Закрыць укладку',
    closeOthers: 'Закрыць іншыя',
    closeToRight: 'Закрыць справа',
    closeAll: 'Закрыць усе',
    newSessionTab: 'Новая ўкладка сеансу',
    split: dir => `Разбіць ${dir}`,
    move: dir => `Перанесці ${dir}`,
    dirUp: 'уверх',
    dirDown: 'уніз',
    dirLeft: 'улева',
    dirRight: 'управа',
    pluginDisabled: pluginId => `Плагін "${pluginId}" адключаны`,
    pluginDisabledBody: 'Уключыце яго зноў праз Налады → Плагіны, каб вярнуць панэль.',
    missingPane: paneId => `адсутнічае панэль: ${paneId}`,
    editTitle: 'Макеты',
    editHint: 'Выберыце макет або перацягвайце панэлі паміж зонамі. Пстрыкніце правай кнопкай па зоне, каб раздзяліць.',
    reset: 'Скінуць',
    templates: 'Шаблоны',
    custom: 'Уласны',
    newGridLayout: 'Новая сеткавая кампаноўка',
    saveCurrentAs: 'Захаваць бягучую кампаноўку як шаблон',
    nameLayoutPlaceholder: 'Назваць гэтую кампаноўку…',
    deletePreset: name => `Выдаліць ${name}`,
    zoneEditorTitle: 'Рэдактар зон',
    editorHintPre: 'націсніце, каб падзяліць ·',
    editorHintPost:
      "перагортвае лінію · перацягніце праз зоны, каб аб'яднаць · перацягніце агульныя краі, каб змяніць памер",
    templateColumns: 'Слупкі',
    templateRows: 'Радкі',
    templateGrid: 'Сетка',
    templatePriority: 'Прыярытэт',
    zoneTag: index => `зона ${index}`,
    mergeZones: count => `Аб'яднаць ${count} зон`,
    customZoneName: count => `Звычайная ${count}-зона`,
    layoutNamePlaceholder: fallback => `Назва макета (${fallback})`,
    saveApply: 'Захаваць і прымяніць',
    notExpressible: 'гэтая кампаноўка зчэпліваецца (вяртушка) — пакуль не выражаецца праз укладзеныя падзелы',
    zoneCount: count => `${count} зон`
  },
  assistant: {
    thread: {
      loadingSession: 'Загрузка сеанса',
      showEarlier: 'Паказаць папярэднія паведамленні',
      loadingResponse: 'OpenAmer загружае адказ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Думае…',
      today: time => `Сёння, ${time}`,
      yesterday: time => `Учора, ${time}`,
      copy: 'Капіяваць',
      refresh: 'Абнавіць',
      moreActions: 'Больш дзеянняў',
      branchNewChat: 'Адгалінаваць у новы чат',
      dismissError: 'Закрыць памылку',
      readAloudFailed: 'Не ўдалося прачытаць уголас',
      preparingAudio: 'Падрыхтоўка аўдыя...',
      stopReading: 'Спыніць чытанне',
      readAloud: 'Чытаць уголас',
      editMessage: 'Рэдагаваць паведамленне',
      expandMessage: 'Разгарнуць паведамленне',
      scrollToBottom: 'Прагартаць уніз',
      stop: 'Спыніць',
      restorePrevious: 'Аднавіць папярэдні кантрольны пункт',
      restoreCheckpoint: 'Аднавіць кантрольны пункт',
      restoreFromHere: 'Аднавіць кантрольны пункт — перазапусціць з гэтага запыту',
      restoreTitle: 'Аднавіць да гэтага кантрольнага пункта?',
      restoreBody: 'Усё пасля гэтага запыту будзе выдалена з размовы, і запыт зноў запусціцца адсюль.',
      restoreConfirm: 'Аднавіць і перазапусціць',
      restoreNext: 'Аднавіць наступны кантрольны пункт',
      goForward: 'Перайсці наперад',
      sendEdited: 'Адправіць адрэдагаванае паведамленне',
      attachingFile: 'Далучэнне…'
    },
    approval: {
      gatewayDisconnected: 'Шлюз OpenAmer не падключаны',
      sendFailed: 'Не ўдалося адправіць адказ на ўхваленне',
      run: 'Запусціць',
      command: 'Каманда',
      moreOptions: 'Больш параметраў ухвалення',
      allowSession: 'Дазволіць на гэты сеанс',
      alwaysAllowMenu: 'Заўсёды дазваляць…',
      jumpToApproval: 'Патрабуецца ўхваленне',
      reject: 'Адхіліць',
      alwaysTitle: 'Заўсёды дазваляць гэту каманду?',
      alwaysDescription: pattern =>
        `Гэта дадае шаблон "${pattern}" у ваш сталы спіс дазволаў (~/.openamer/config.yaml). OpenAmer больш не будзепытаць пра каманды як гэтая — у гэтай сесіі або любой будучай.`,
      alwaysAllow: 'Заўсёды дазваляць'
    },
    clarify: {
      notReady: 'Запыт на ўдакладненне яшчэ не гатовы',
      gatewayDisconnected: 'Шлюз OpenAmer не падключаны',
      sendFailed: 'Не ўдалося адправіць адказ на ўдакладненне',
      loadingQuestion: 'Загрузка пытання…',
      other: 'Іншае (увядзіце свой адказ)',
      placeholder: 'Увядзіце свой адказ…',
      skip: 'Прапусціць',
      skipped: 'Прапушчана',
      continueLabel: 'Працягнуць',
      lateAnswer: (question, choice) => `Re: "${question}" — мая адказ: ${choice}`,
      lateAnswerTip: 'Стварыць чарнавік гэтага адказу як наступнае паведамленне',
      lateAnswerHint: 'Гэты запыт больш не чакае. Выберыце варыянт, каб стварыць чарнавік як наступнае паведамленне.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Капіяваць код',
      renderingImage: 'Рэндэрынг выявы',
      copyOutput: 'Капіяваць вывад',
      copyCommand: 'Капіяваць каманду',
      copyContent: 'Капіяваць змесціва',
      copyUrl: 'Капіяваць URL',
      copyResults: 'Капіяваць вынікі',
      copyQuery: 'Капіяваць запыт',
      copyFile: 'Капіяваць файл',
      copyPath: 'Капіяваць шлях',
      outputAlt: 'Вывад інструмента',
      rawResponse: 'Сыры адказ',
      copyActivity: 'Капіяваць актыўнасць',
      recoveredOne: 'Адноўлена пасля 1 няўдалага кроку',
      recoveredMany: count => `Адстаяно пасля ${count} неўдалых крокau`,
      failedOne: '1 крок не ўдаўся',
      failedMany: count => `${count} крокau не ўдалося`,
      statusRunning: 'Выконваецца',
      statusError: 'Памылка',
      statusRecovered: 'Адноўлена',
      statusDone: 'Выканана',
      actions: {
        read: 'Прачытана',
        reading: 'Чытанне',
        opened: 'Адкрыта',
        opening: 'Адкрыццё',
        failedToOpen: 'Не ўдалося адкрыць',
        searched: 'Пошук выкананы',
        searching: 'Ідзе пошук',
        ran: 'Запушчана',
        running: 'Працуе',
        ranCode: 'Код выкананы',
        runningCode: 'Скрыптаванне'
      },
      prefixes: {
        browser: 'Браўзер',
        web: 'Вэб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Выконваецца ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Выконваецца ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Націснуты элемент старонкі',
          pending: 'Націск на элемент старонкі',
          pendingAction: 'Націск'
        },
        browser_fill: {
          done: 'Поле формы запоўнена',
          pending: 'Запаўненне поля формы',
          pendingAction: 'Запаўненне'
        },
        browser_navigate: {
          done: 'Адкрытая старонка',
          pending: 'Адкрыццё старонкі',
          pendingAction: 'Адкрыццё'
        },
        browser_snapshot: {
          done: 'Зроблены здымак старонкі',
          pending: 'Стварэнне здымка старонкі',
          pendingAction: 'Стварэнне здымка'
        },
        browser_take_screenshot: {
          done: 'Зроблены здымак экрана',
          pending: 'Стварэнне здымка экрана',
          pendingAction: 'Стварэнне здымка'
        },
        browser_type: {
          done: 'Уведзена на старонцы',
          pending: 'Увод на старонцы',
          pendingAction: 'Увод'
        },
        clarify: {
          done: 'Зададзена пытанне',
          pending: 'Заданне пытання',
          pendingAction: 'Заданне'
        },
        cronjob: {
          done: 'Заданне cron',
          pending: 'Планаванне задання cron',
          pendingAction: 'Планаванне'
        },
        edit_file: {
          done: 'Адрэдагаваны файл',
          pending: 'Рэдагаванне файла',
          pendingAction: 'Рэдагаванне'
        },
        execute_code: {
          done: 'Выкананы код',
          pending: 'Скрыптаванне',
          pendingAction: 'Скрыптаванне'
        },
        image_generate: {
          done: 'Згенеравана выява',
          pending: 'Генерацыя выявы',
          pendingAction: 'Генерацыя'
        },
        list_files: {
          done: 'Пералічаныя файлы',
          pending: 'Пералічэнне файлаў',
          pendingAction: 'Пералічэнне'
        },
        patch: {
          done: 'Прапатчаны файл',
          pending: 'Патчанне файла',
          pendingAction: 'Патчанне'
        },
        read_file: {
          done: 'Прачытаны файл',
          pending: 'Чытанне файла',
          pendingAction: 'Чытанне'
        },
        search_files: {
          done: 'Прашуканыя файлы',
          pending: 'Пошук файлаў',
          pendingAction: 'Пошук'
        },
        session_search_recall: {
          done: 'Прашукана гісторыя сеансаў',
          pending: 'Пошук у гісторыі сеансаў',
          pendingAction: 'Пошук'
        },
        terminal: {
          done: 'Каманда выканана',
          pending: 'Выконваецца каманда',
          pendingAction: 'Выконваецца'
        },
        todo: {
          done: 'Спіс задач абноўлены',
          pending: 'Абнаўленне спісу задач',
          pendingAction: 'Абнаўленне'
        },
        vision_analyze: {
          done: 'Выява прааналізавана',
          pending: 'Аналіз выявы',
          pendingAction: 'Аналіз'
        },
        web_extract: {
          done: 'Вэб-старонка прачытана',
          pending: 'Чытанне вэб-старонкі',
          pendingAction: 'Чытанне'
        },
        web_search: {
          done: 'Вэб прашуканы',
          pending: 'Пошук у сеціве',
          pendingAction: 'Пошук'
        },
        write_file: {
          done: 'Файл зменены',
          pending: 'Рэдагаванне файла',
          pendingAction: 'Рэдагаванне'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Шлюз OpenAmer не падключаны',
    sudoSendFailed: 'Не ўдалося адправіць пароль sudo',
    secretSendFailed: 'Не ўдалося адправіць сакрэт',
    sudoTitle: 'Пароль адміністратара',
    sudoDesc:
      'OpenAmer патрабуе ваш пароль sudo, каб выканаць прывілеяваную каманду. Ён адпраўляецца толькі вашаму лакальнаму агенту.',
    sudoPlaceholder: 'пароль sudo',
    secretTitle: 'Патрабуецца сакрэт',
    secretDesc: 'OpenAmer патрабуе ўліковыя даныя, каб працягнуць.',
    secretPlaceholder: 'значэнне сакрэту'
  },
  desktop: {
    audioReadFailed: 'Не ўдалося прачытаць запісанае аўдыя',
    sessionUnavailable: 'Сесія недаступная',
    createSessionFailed: 'Не ўдалося стварыць новую сесію',
    promptFailed: 'Памылка запыту',
    providerCredentialRequired: 'Дадайце ўліковыя даныя пастаўшчыка перад адпраўкай першага паведамлення.',
    emptySlashCommand: 'пустая каманда з косай рыскай',
    desktopCommands: 'Каманды працоўнага стала',
    skillCommandsAvailable: count => `${count} каманд скілла даступных.`,
    warningLine: message => `попераджанне: ${message}`,
    yoloArmed: 'YOLO актыўны для гэтага чату',
    yoloOff: 'YOLO выключаны',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} для гэтай сесіі`,
    yoloTitle: 'Адзін раз жывеш',
    yoloToggleFailed: 'Не ўдалося пераключыць YOLO',
    profileStatus: current =>
      `Прафіль: ${current}. Выкарыстоўвайце /profile <name> або выбар "Новая сесія" для запуску чату ў іншым прафілі.`,
    unknownProfile: 'Невядомы профіль',
    noProfileNamed: (target, available) => `Няма прафіля з назвай "${target}". Даступныя: ${available}`,
    newChatsProfile: name => `Новыя чаты будуць выкарыстоўваць прафіль ${name}.`,
    setProfileFailed: 'Не ўдалося задаць профіль',
    sttDisabled: 'Пераўтварэнне мовы ў тэкст адключана ў наладах.',
    stopFailed: 'Не ўдалося спыніць',
    regenerateFailed: 'Не ўдалося перагенераваць',
    editFailed: 'Не ўдалося змяніць',
    resumeFailed: 'Не ўдалося аднавіць',
    resumeStrandedTitle: 'Не ўдалося загрузіць гэтую сесію',
    resumeStrandedBody:
      'Падключэнне да гэтай сесіі не ўдалося, аўтаматычныя спробы спыніліся. Праверце, ці працуе шлюз, затым паўтарыце спробу.',
    resumeRetry: 'Паўтарыць',
    nothingToBranch: 'Няма чаго галінаваць',
    branchNeedsChat: 'Пачніце або аднавіце чат перад галінаваннем.',
    sessionBusy: 'Сесія занятая',
    branchStopCurrent: 'Спыніце бягучы тур перад галінаваннем гэтага чату.',
    branchNoText: 'У гэтым паведамленні няма тэксту для галінавання.',
    branchTitle: n => `Чарнавік: Ветка #${n}`,
    branchFailed: 'Не ўдалося стварыць галіну',
    deleteFailed: 'Не ўдалося выдаліць',
    archived: 'Архівавана',
    archiveFailed: 'Не ўдалося архіваваць',
    cwdChangeFailed: 'Не ўдалося змяніць працоўную папку',
    cwdStagedTitle: 'Працоўная папка падрыхтавана',
    cwdStagedMessage: 'Перазапусціце бэкенд працоўнага стала, каб прымяніць змены cwd у гэтым актыўным сеансе.',
    modelSwitchFailed: 'Не ўдалося пераключыць мадэль',
    sessionExported: 'Сеанс экспартаваны',
    sessionExportFailed: 'Не ўдалося экспартаваць сеанс',
    imageSaved: 'Выява захавана',
    downloadStarted: 'Спампоўванне пачалося',
    restartToUseSaveImage: 'Перазапусціце OpenAmer Desktop, каб выкарыстоўваць «Захаваць выяву».',
    restartToSaveImages: 'Перазапусціце OpenAmer Desktop, каб захоўваць выявы',
    imageDownloadFailed: 'Не ўдалося спампаваць выяву',
    openImage: 'Адкрыць выяву',
    downloadImage: 'Спампаваць выяву',
    savingImage: 'Захаванне выявы',
    imagePreviewFailed: 'Не ўдалося паказаць папярэдні прагляд выявы',
    imageAttach: 'Прымацаваць выяву',
    imageWriteFailed: 'Не ўдалося запісаць выяву на дыск.',
    imageAttachFailed: 'Не ўдалося прымацаваць выяву',
    attachImages: 'Прымацаваць выявы',
    clipboard: 'Буфер абмену',
    noClipboardImage: 'У буферы абмену не знойдзена выява',
    clipboardPasteFailed: 'Не ўдалося ўставіць з буфера абмену',
    dropFiles: 'Перацягніце файлы',
    handoff: {
      pickPlatform: 'Выберыце прызначэнне',
      success: platform => `Перададзена ${platform}. Працягнуць тут у любы час.`,
      systemNote: platform => `↻ Перададзена ${platform} — працягнуць тут у любы час.`,
      failed: error => `Памылка перадачы: ${error}`,
      timedOut: 'Скончыўся час чакання шлюза. Ці працуе `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'Нешта пайшло не так',
    boundaryTitle: 'У інтэрфейсе нешта зламалася',
    boundaryDesc: 'У праглядзе ўзнікла нечаканая памылка. Вашыя чаты і налады ў бяспецы.',
    reloadWindow: 'Перазагрузіць акно',
    openLogs: 'Адкрыць журналы'
  },
  ui: {
    search: {
      clear: 'Ачысціць пошук'
    },
    pagination: {
      label: 'пагінацыя',
      previous: 'Папяр.',
      previousAria: 'Перайсці на папярэднюю старонку',
      next: 'Далей',
      nextAria: 'Перайсці на наступную старонку'
    },
    sidebar: {
      title: 'Бакавая панэль',
      description: 'Паказвае мабільную бакавую панэль.',
      toggle: 'Пераключыць бакавую панэль'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent гатовы.',
          'Што мы будуем сёння?',
          'Пачніце з любога месца.',
          'Ваш працоўны прастор за адным запытам.',
          'Гатовы, калі вы гатовы.'
        ],
        bodies: [
          'Задайце пытанне, ўстаўце памылку або пакажыце мне рэпазіторый. Я ўмею чытаць код, запускаць інструменты і дапамагаць з рэлізам.',
          'Апішыце задачу сваімі словамі. Я выберу патрэбныя інструменты, растлумачу свой план і спытаюся перад рызікаванымі крокамі.',
          'Скіньце шлях да файла, traceback або прыблідную ідэю. Я разбяруся, прапаную наступныя крокі і забяспечу магчымасць адкату.',
          'Шукайце па рэпазіторыі, рэдагуйце файлы, запускайце тэсты, стварайце PR. Скажыце мне мэту, і я возьму на сябе тэхнічную частку.',
          'Увядзіце задачу, пытанне або фрагмент кода. Я памятаю сесію, спасылаюся на крыніцы і спыняюся, каб спытаць, калі не ўпэўнены.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ над чым будзем хакаць?',
          '*растягваецца* гатовы кадзіць, ня',
          'мррп! адкрыта новая сесія',
          'хвост уверх, кігці схаваны',
          'няааа~ OpenAmer на сувязі'
        ],
        bodies: [
          'устаўце файл, пацарапайце баг або кіньце мне рэпазіторый. я накінуся на памылковыя тэсты і пакіну чыстыя diff-ы, нян~',
          'апішыце задачу. я запатчу, пратэстую і памурчу над вашым PR. асцярожна — я кусаю невыкарыстоўваныя імпорты!',
          'дайце мне мэту, і я пагонюся за ёй па ўсім код-бейзе. чытанне, рэдагаванне, запуск — і ўсё гэта з трыскам хвоста.',
          'устаўце памылку або план. я дэбаглю як палюю: ціха, рэхава, з часовымі прыступамі гіперактыўнасці.',
          'толькі слова — і я прачытаю вашы файлы, запущу тэсты і звернуся калачком у вашай галіцы з аකාරатным комітам.'
        ]
      },
      concise: {
        headlines: ['Гатовы.', 'Очакванне ўводу', 'Пойдзім.', 'У рэжыме чакання', 'Ваш ход'],
        bodies: [
          'Апішыце задачу. Я яе выканаю.',
          'Устаўце код, памылкі або мэту. Кароткія адказы, хуткія праўкі.',
          'Пытайце. Я прачытаю файлы, запущу тэсты, выпущу патчы. Без лішніх слоў.',
          'Адной лініі дастаткова. Я расшыру адказ толькі калі гэта важна.',
          'Каманда, пытанне або шлях да файла. Астатняе я зраблю сам.'
        ]
      },
      creative: {
        headlines: [
          'Пусты рэпазіторый, курсор у чаканні',
          'Свежае палотна, цёплы кампілятар',
          'Давайце што-нібудзь створым',
          'Новы файл, новыя магчымасці',
          'Муза падключана'
        ],
        bodies: [
          'Што мы пабудуем? Устаўце ідэю, напалову зламаную функцыю або мару. Я надаў ей форму.',
          'Дайце мне іскру — функцыю, рефакторынг, шалёны прататып — і я ператворю гэта ў код, які можна запусціць.',
          'Апішыце рэч, якой яшчэ не існуе. Я збяру тэсты, файлы і API ў працоўны чарнавік.',
          'Прыносьце намере, а не тэхзаданне. Мы можам хутка стварыць прататып, пазней удасканаліць і перапісаць свет на палях.',
          'Раскажыце, за чым вы пагоніце. Я перароблю прыклады, адаптую фрагменты і пакіну пасля сябе аකාරатны коміт.'
        ]
      },
      helpful: {
        headlines: [
          'Гатовы, калі вы гатовы',
          'Чым я магу дапамагчы сёння?',
          'Давайце пачнем',
          'Раскажыце, што вам патрэбна',
          'Прывітанне, гэта OpenAmer'
        ],
        bodies: [
          'Папрасіце мяне адкрыць рэпазіторый, запусціць тэсты, выправіць памылку або стварыць PR. Я правяду вас праз усе крокі.',
          'Пакажыце мне файл, ўстаўце памылку або апішыце, што вы ствараеце. Далей я ўсё зраблю сам.',
          'Спрабуйце: праверыць мой diff, запусціць набор тэстаў або патлумачыць гэтую функцыю. Пытайцеся пра штоўзгодна з вашым кодам.',
          'Я магу рэдагаваць файлы, запускаць каманды, шукаць у інтэрнэце і дапамагаць зіць складаныя памылкі. Проста апішыце задачу.',
          'Падзяліцеся шляхам да рэпазіторыя або задайце пытанне, каб пачаць. Мае адказы будуць лаканічнымі з спасылкамі на файлы, якія я змяняю.'
        ]
      },
      hype: {
        headlines: [
          'ПОЕХАААА! ГОТОВЫ ВЫПУСТІЦЬ!',
          'OPENAMER Ў СЕТЫ. ПОЕХАЛІ.',
          'Новая сесія, бясконцыя перамогі',
          'МАКСІМАЛЬНА СКАНЦЭНТРАВАНЫ',
          'Гатовы. Вельмі гатовы. Занадта гатовы.'
        ],
        bodies: [
          'Устаўце гэтую памылку, гэты рэпазіторый, гэтую шалёную ідэю функцыі — Я ПРЫГНАВІЛСЯ. Чыстыя diff-ы. Зялёныя тэсты. ПРЫМОЦІК зараз.',
          'Кідайце задачу і глядзіце, як я працую. Файлы прачытаны, тэсты запушчаны, PR адкрыты — мы СЁННЯ не праграем, сябро.',
          'Прыносіце самую жуткую памылку, якая ў вас ёсць. Я прачытаю, выправлю, праверю і зафіксую, як ад гэтага залежыць маё жыццё. ПОЕХАЛІ.',
          'Апішыце задачу. Я пралячу праз файлы, разбію тэсты, што падаюць, і пакіну commit, які ПРОСТ БОМБА. Хутчэй, хутчэй, хутчэй.',
          'Дробная памылка ці вялікі рефакторынг — не мае значэння. Сёння я выпускаю чысты код. Назіўце задачу і давайце ПРАЦАВАЦЬ.'
        ]
      },
      kawaii: {
        headlines: [
          'прывіііік! гатовы дапамагчы! (^_^)',
          'openamer-chan тут! <3',
          'давайце кадзіць разам!! :3',
          'чакаю вашага жадання~',
          'гатовы і шчаслівы! (>.<)'
        ],
        bodies: [
          'устаў памылку або шлях да файла, і я выправлю ўсё вельмі пясцейска. тэсты, diff-ы, PR-ы — усё з асаблівай клопатуй! *іскра*',
          'раскажы мне, што ты ствараеш! я люблю рефакторынг, маленькіх памочнікаў і вялікія страшныя рэпазіторыі (>w<)',
          'кідай памылку, мэту або цэлую папку. я ўсё прыберу з вялікай любоўю і чыстым паведамленнем да commit-у!',
          'па адной задачы за раз, акуратна! я магу запускаць тэсты, выпраўляць файлы і зноў зрабіць твой рэпазіторый утульным <3',
          'скажы прывіт або ўстаў stack trace! няма занадта маленькіх задач ці занадта заплутаных рэпазіторыяў. мы разабрацца ў гэтым разам!'
        ]
      },
      noir: {
        headlines: [
          'Яшчэ адзін рэпазіторый, яшчэ адна даждзівая ноч',
          'Курсор мігае. І я таксама.',
          'OpenAmer. Расследаўнік кода.',
          'Ціхая ноч, адкрыты прампт',
          'Няма занадта маленькіх спраў'
        ],
        bodies: [
          'Раскажыце, што зламалася. Я прачытаю файлы, збяру ўсе сляды і пакіну diff на стале да раніцы.',
          'У вас памылка. У мяне — цярпенне і тэрмінал. Назіўце справу, і я буду працаваць, пакуль яна не «загаворыць».',
          'Устаўце stack trace, падазроны файл, алібі. Я чытаю паміж радкамі і вяртаюся з праўдай.',
          'Кожная памылка пакідае след. Дайце мне рэпазіторый і зачыўку — я праслідзю яе, выправлю і закрою справу.',
          'Адрукоўка, segfault, цэлая гнілая архітэктура — аддайце мне ключы. Я верну чыстыя тэсты.'
        ]
      },
      philosopher: {
        headlines: [
          'Кадзіць — значыць пытацца. Пытайцеся.',
          'Мігаючы курсор, адкрыты розум',
          'Пачніце з аднаго пытання',
          'Падумайце пра код, а потым гаварыце',
          'Рэпазіторый, які не быў прааналізаваны, не варты запуску'
        ],
        bodies: [
          'Якая праблема стаіць перад вамі? Апішыце яе, і мы вывучым яе форму, прычыну і рашэнне.',
          'Кожная памылка — гэта замаскіраванае пытанне. Падзяліцеся сваім; я прачытаю, паразважаю і верну адказ — і патч.',
          'Што вы жадаеце пабудаваць або зразумець? Я паразважаю з базавых прынцыпаў, зрэдагую і праверу тэстамі.',
          'Апішыце вынік, якога вы шукаеце. Я прайду праз файлы, тэсты і дакументацыю і справаздамся пра тое, што знайшоў па дарозе.',
          'Падзяліцеся шляхам, загадкай або прынцыпам. Я праслідзю логіку, прапаную змену і абгрунтую кожную правку.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Гатовы плыць па рэпазіторыі',
          'OpenAmer за штурвалом, аррр',
          'Якая задача, капітан?',
          'Якары ўверх, клавіятура гатова',
          'Йо-хо! Чакаю загадаў'
        ],
        bodies: [
          'Назіўце вашу здабычу — памылку, функцыю, пракляты тэст — і я выследжу яе, братэ. Diff-ы ў качестве палону.',
          'Пакажыце мне карты (код), і я залатаю корпус, выстралю з гармат (тэсты) і падніму чысты PR.',
          'Устаў памылку або план, ты, салёны пёс. Я пранавігую па stack trace і прынесу скарб: зялёныя тэсты.',
          'Скажыце мне, дзе стаіць X. Я чытаю, рэдагую і фіксую з дысцыплінай сапраўднагаэкіпажу, аррр.',
          'Кідайце мне памылку, шлях да рэпазіторыя або шалёную ідэю. Я аграблю дакументацыю і верну працоўны код.'
        ]
      },
      shakespeare: {
        headlines: [
          'Мальгуць, якую задачу ты прынёс?',
          'Чуй! OpenAmer гатовы',
          'Што новага ў тваім рэпазіторыі?',
          'Сцэна гатовая, курсор міргае',
          'Скажы — і я дзейнічаю'
        ],
        bodies: [
          'Скажы пра сваю памылку, файл, стомлены тэст — і я выпраўлю ўсё рукой знаўцы і сумленным дыфам.',
          'Назві код, што цябе турбуе. Я прачытаю, перагледжу і зраблю чысты і акуратны патч.',
          'Пакажы свой стэк-трэйс ці сваю мару. Я абыду файлы, запушчу тэсты і адкажу самай простай мовай.',
          'Апішы сваю мэту, паважаны спадар або спадарыня. Твае галіны падрэжуць, а памылкі выганяць з уладанняў.',
          'Дастаткова аднаго радка намеру. Я чытаю, рэдагую, камічу — і пакідаю тваю гісторыю беззаганнай.'
        ]
      },
      surfer: {
        headlines: [
          'Гэй, чувак, якая задача?',
          'Хвалі гладкія — гатовы кадаваць',
          'Сяджу на хвалі ля промпта',
          'Рады дапамагчы, брат',
          'Прыліў, курсор міргае'
        ],
        bodies: [
          'Кінь файл, баг ці жудасны стэк трэйс — я пракачуся. Чыстыя дыфы, зялёныя тэсты, без падзенняў.',
          'Устаў шлях да рэпа ці баг, што цябе душыць. Падгрэбём, выправім, адгрэбём. Проста.',
          'Скажы настрой: фіча, рэфактар, хотфікс. Праганю тэсты, выпушчу патч і застануся спакойным, брат.',
          'Вялікі баг? Дробная апячатка? Цалкам перапісаць? Проста пакажы. Код на мне; ты адпачывай з крутымі камітамі.',
          'Назві задачу — і рушылі. Я чытаю, праўлю, тэстую і пакідаю каміт гладчэйшы за світанак.'
        ]
      },
      teacher: {
        headlines: [
          'Урок пачаўся',
          'Што вывучым сёння?',
          'Гатовы правесці вас праз гэта',
          'Давайце пытанне',
          'Пачнём з асноў'
        ],
        bodies: [
          'Пытайцеся пра любы файл, паняцце або памылку. Я растлумачу прычыну, а не толькі выпраўленне, і пакажу прыклад з рашэннем.',
          'Уставіце код для праверкі, памылку для адладкі або паняцце для разбору. Я павяду вас крок за крокам.',
          'Апішыце праблему. Я раздзялю яе на часткі, растлумачу кожную, і вы зможаце самастойна вырашыць наступную.',
          'Разам прачытаем код, знойдзем першапрычыну і пабудуем разумовую мадэль, якой зможаце скарыстацца наступным разам.',
          'Назвіце тэму або ўставіце фрагмент. Чакайце тлумачэнні, схемы словамі і заданні для практыкі.'
        ]
      },
      technical: {
        headlines: [
          'Абалонка падключана. Чакаю ўводу.',
          'Цыкл агента неактыўны',
          'Гатовы да адпраўкі',
          'Стандартны ўвод адкрыты',
          'Інструменты ініцыялізаваны'
        ],
        bodies: [
          'Укажы шлях да рэпазіторыя, памылковы тэст або трасіроўку стэка. Інструменты: fs, git, exec, search, patch, http.',
          'Адпраўце запыт, каб актываваць выклікі інструментаў. Падтрымліваецца рэдагаванне некалькіх файлаў, запуск тэстаў, аперацыі git і загрузка з вэб.',
          'Увядзі задачу. Я спланаваў, выклічу інструменты, праверу вынік. Журналы стрымаюцца ўнутры; дыфы вяртаюцца перад ужываннем.',
          'Прынясе натуральную мову або структураваныя каманды. Тыповы працэс: чытанне -> план -> патч -> тэст -> справаздача.',
          'filesystem, terminal, git, browser, search. Апішы змену; я верну дыфы і вынік тэсту.'
        ]
      },
      uwu: {
        headlines: [
          'uwu гатовы дапамагчы!',
          'openamer-san чакае',
          '*маленькія гукі клавіятуры*',
          'давайце выпраўляем усё разам!',
          'чаканне вашай каманды!'
        ],
        bodies: [
          'паступай багавы файл або задачу~ я прачытаю, патчу і тэстую, усё з маленькімі слідкамі на дыфе owo',
          'Скажы мне задачу, нават калі яна зусім маленькая~ абяцаю чыстыя каміты і далікатныя рэфакторы, нюу~',
          'Кінь сюды паведамленне пра памылку! Я знайду вінаватага, выпраўлю і спляту за сабой шчаслівы набор тэстаў ово',
          'Дай мне шлях да рэпа ці баг, і я разбяруся, уву. Рычу на дрэнны код, але добры да цябе~',
          'Я магу запускаць тэсты, рэдагаваць файлы і адкрываць прыгожыя пул-рэквэсты. Проста скажы слова, сябар уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Што мы сёння зрушым?',
        'Што ў цябе ў думках?',
        'На што павінен зірнуць OpenAmer?',
        'З чаго пачнём?',
        'Што патрабуе ўвагі?'
      ],
      bodies: [
        'Прышлі баг, галіну, план або чарнавую ідэю. Я правяру рэпазіторый і ператвару гэта ў наступны канкрэтны крок.',
        'Прынясі код, пытанне або месца, дзе захрасла. Я спачатку ацаню сітуацыю, перш чым нешта змяняць.',
        'Прышлі задачу, шлях, які падае, або паўгатовы план. Я дапамагу ператварыць гэта ў дзеянне.',
        'Прынясіце праблему, мэту або файл. Спачатку агледжу і пакіну наступны крок канкрэтным.',
        'Дашліце наяўны кантэкст. Дапамагу звесці яго ў план або выпраўленне.'
      ]
    },
    personaMode: {
      headlines: [
        'Рэжым ${label} уключаны. Над чым працаваць?',
        'Што ${label} OpenAmer трэба ўбачыць?',
        'Рэжым ${label} гатовы.',
        'Што ${label} OpenAmer мае вырашыць?',
        'Дзе пачнём?'
      ],
      bodies: [
        'Дашліце задачу, файл або чарнавую ідэю. Выкарыстаю ваш настроены голас і буду трымаць працу ў межах гэтага рэпазіторыя.',
        'Прынясіце кантэкст або праблемнае месца. Падладжуся пад ваш настроены характар.',
        'Дашліце праблему, файл або ідэю. Буду прытрымлівацца настроенага вамі характару.',
        'Пакіньце задачу тут. Буду трымаць працу ў межах рэпазіторыя.',
        'Дайце кантэкст, і я адкажу ў рэжыме ${label}.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Прагляд',
    agent: 'Агент',
    help: 'Даведка',
    newSession: 'Новая сесія',
    settings: 'Налады',
    sidebar: 'Бакавая панэль',
    fileBrowser: 'Браўзер файлаў',
    layoutEditor: 'Рэдактар кампаноўкі',
    skills: 'Навыкі',
    cron: 'Запланаваныя заданні',
    profiles: 'Прафілі',
    agents: 'Агенты',
    artifacts: 'Артэфакты',
    keybinds: 'Спалучэнні клавіш',
    about: 'Пра OpenAmer',
    search: 'Пошук',
    language: 'Мова',
    theme: 'Тэма',
    themeLight: 'Светлая',
    themeDark: 'Цёмная',
    themeSystem: 'Сістэма'
  }
})
