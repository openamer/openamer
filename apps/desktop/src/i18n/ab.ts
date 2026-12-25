import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ab — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ab = defineLocale({
  common: {
    error: 'Агха',
    expand: 'Аарҭбаара',
    failed: 'Иалымшаӡ',
    formatJson: 'JSON аформат',
    free: 'Ахьыԥшым',
    loading: 'Аҭарҭәаауеит…',
    notSet: 'Иақәырӷьам',
    refresh: 'Аҿыбҭыц',
    remove: 'Аныхра',
    replace: 'Аԥсахра',
    retry: 'Аҽаҭара',
    run: 'Аҽаҵәара',
    send: 'Аиҭагара',
    set: 'Ақәырӷьара',
    skip: 'Ахыхра',
    update: 'Аҿыбҭыц',
    on: 'Аҭын',
    off: 'Аҵәым',
    apply: 'Ахархәара',
    back: 'Ашьҭахь',
    save: 'Ахьчара',
    saving: 'Ихьчоуп…',
    cancel: 'Аԥыхра',
    change: 'Аԥсахра',
    choose: 'Алхра',
    clear: 'Арыцқьара',
    close: 'Аркра',
    collapse: 'Аҽаркылара',
    confirm: 'Ашьаҭаркра',
    connect: 'Аимадара',
    connecting: 'Иимадоуп',
    continue: 'Аҵаҵәара',
    copied: 'Икопиауп',
    copy: 'Акопиара',
    copyFailed: 'Акопиара аҟәымчра',
    delete: 'Аныхра',
    docs: 'Адокументқәа',
    done: 'Иҵоуп',
    tryHint: term => `«${term}» ԥышәала`
  },
  fileMenu: {
    revealFinder: 'Finder аҟны аарԥшра',
    revealExplorer: 'File Explorer аҟны аарԥшра',
    revealFileManager: 'Аҵанакуа фолдер аартт',
    revealInSidebar: 'Афайлтә ҵла аартт',
    copyPath: 'Амҿы копиа',
    copyRelativePath: 'Амҿы аҩыза копиа',
    rename: 'Ахьӡ ҧсахт…',
    delete: 'Ианыхт',
    renameTitle: 'Ахьӡ ҧсахт',
    renameLabel: 'Ахьӡ ҿыц',
    deleteBody: 'Аҭаҟаҟа ииасит — иара аҭаҟаҟа иҿыхра уҟаҵап.',
    pathCopied: 'Амҿы копиа ҟаҵан',
    deleteTitle: name => `${name} аныхтәума?`
  },
  boot: {
    ready: 'OpenAmer Desktop ихадароуп',
    steps: {
      connectingGateway: 'Аԥсыз десктоп gateway аимаҭра',
      loadingSettings: 'OpenAmer ашьақәыргыларақәа рҭагалара',
      loadingSessions: 'Аҵыхәтәантәи сессиақәа рҭагалара',
      startingDesktopConnection: 'Десктоп аимаҭра аҿаҧхьара',
      startingOpenAmerDesktop: 'OpenAmer Desktop аҿаҧхьара…'
    },
    errors: {
      backgroundExited: 'OpenAmer аҵаҟатәи процесс иҭыҵит.',
      backgroundExitedDuringStartup: 'OpenAmer аҵаҟатәи процесс аҿаҧхьара аан иҭыҵит.',
      backendStopped: 'Backend аанкылан',
      desktopBootFailed: 'Десктоп аҿаҧхьара аҽыуит',
      gatewayConnectionLost: 'Ашлюз ахь аимадара ҵәыҭхеит',
      gatewaySignInRequired: 'Ашлюз ахь аҭалара аҭахуп',
      ipcBridgeUnavailable: 'Desktop IPC аимадара ыҟам.'
    },
    failure: {
      title: 'OpenAmer аҿакра алымҵит',
      description:
        'Фонтәи ашлюз аҿакра алымҵит. Аҵаҟа иҟоу аиҭашьақәыргылара аҿиарақәа рҿы иҭааԥши. Арахьтәи шәчатрақәа ма шәиҿкаарақәа ианырҭәгом.',
      remoteTitle: 'Дистанционтәи ашлюз ахь аҭалара аҭахуп',
      remoteDescription:
        'Шәдистанционтәи ашлюз асессиа аҵыхәан. Еиҭаҩажьуа аҭалара ҟәыш, аимадара еиҭаҟаҵразы. Арахьтәи шәчатрақәа ма шәиҿкаарақәа ианырҭәгом.',
      retry: 'Еиҭаҩажь',
      repairInstall: 'Аҭаргылара аиҭашьақәыргыла',
      useLocalGateway: 'Локалтәи ашлюз ахархәа',
      gatewaySettings: 'Ашлюз аиҿкаара',
      back: 'Аҭаҩа',
      openLogs: 'Алогқәа аарԥш',
      repairHint: 'Аиҭашьақәыргылара аинсталлятор еиҭаиҩуеит, ацқьа компьютер аҿы аминутқәак рыҭра ауеит.',
      signOutAndSignIn: 'Аҭалара аԥыхра & аҭалара',
      remoteFailureHint: 'Ашлюз URL аҩаӡараи аҭалараи Ашлюз аиҿкаараҿ аԥшаа, ма локалтәи ашлюз ахь аиага.',
      hideRecentLogs: 'Аҽыҵгаз алогқәа рԥыхра',
      showRecentLogs: 'Аҽыҵгаз алогқәа раарԥшра',
      signedInTitle: 'Аҭалара ҟаҵан',
      signedInMessage: 'Дистанционтәи ашлюз ахь аимадара еиҭаҟаҵоуп…',
      signInIncompleteTitle: 'Аҭалара шьақәырӷәӷәам',
      signInIncompleteMessage: 'Аҭалараз аԥенџьыр иаркцәеит аҭалара ашьақәырӷәӷәара аҵаҟаҵахаанӡа.',
      signInFailed: 'Аҭалара аҟәыҭхеит',
      signInToRemoteGateway: 'Аҩадаратә аҭаларҭа аҭалара',
      identityProvider: 'уидентификациа аԥҟара',
      remoteSignInHint: signInLabel =>
        `Иҵәаху харатәи абраузер асессиа алҵны, ${signInLabel} аатуеит. Иҭаку асервер ахь аиасразы иҭыԥтәи агеитвеи шәхы иашәархәала.`,
      signInWithProvider: provider => `${provider} ала шәҭал`
    },
    desktopBootFailedWithMessage: message => `Аишәаҿы аԥшьгара залымшеит: ${message}`
  },
  notifications: {
    region: 'Аҳәамҭақәа',
    hide: 'Иҵәахтәуп',
    show: 'Иаарттәуп',
    clearAll: 'Зегьы ирыцқьатәуп',
    dismiss: 'Аҳәамҭа ианыркыла',
    details: 'Адаҟьақәа',
    copyDetail: 'Адаҟьа акопиатәуп',
    copyDetailFailed: 'Аҳәамҭа адаҟьа акопиа ҟаҵам',
    backendOutOfDateTitle: 'Абекенд аамҭа иаҵанакуеит',
    backendOutOfDateMessage:
      'УOpenAmer абекенд ари desktop-аԥҭыра аасҭа ижәыҵуеит, иашамкәа аус ауауеит. Еиқәыршәаразы ирҿыцтәуп.',
    installMethodUnsupportedTitle: 'Аиҭырҭараз аметод аԥҟара амам',
    updateOpenAmer: 'OpenAmer ирҿыцтәуп',
    updateReadyTitle: 'Аирҿыцра дазхиоуп',
    seeWhatsNew: 'Иаархәа иҿыц',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ELEVENLABS_API_KEY иаҭахуп.',
      elevenLabsRejectedKey: 'ElevenLabs API ацаҟьа иаҭгаит (401).',
      gatewayAuthFailed: 'Gateway аутентификациа аԥызахеит — API_SERVER_KEY шәгәалшә.',
      methodNotAllowed: 'Desktop backend аҳәара иаҭгаит (405 Method Not Allowed). OpenAmer Desktop аҿыц шәалага.',
      microphonePermission: 'Микрофон аразрешение аҭгауп.',
      openaiRejectedApiKey: 'OpenAI API ацаҟьа иаҭгаит.',
      openaiTtsNeedsKey: 'OpenAI TTS VOICE_TOOLS_OPENAI_KEY ма OPENAI_API_KEY иаҭахуп.',
      openaiRejectedApiKeyWithStatus: status => `ОпенАИ API ацаԥха мап ацәкит (${status} ацаԥха ииашам).`
    },
    voice: {
      configureSpeechToText: 'Абжьы режим ахархәара азы speech-to-text шьаҿ.',
      couldNotStartSession: 'Абжьы сессиа алагара ҟаҵамызт.',
      microphoneAccessDenied: 'Микрофон ахархәара аҭгауп.',
      microphoneConstraintsUnsupported: 'Ари ахархәара микрофон аконстреинтқәа иадгылаӡам.',
      microphoneFailed: 'Микрофон аԥызахеит.',
      microphoneInUse: 'Микрофон еиҭа даҽа апп ахархәара иаҿуп.',
      microphonePermissionDenied: 'Микрофон аразрешение аҭгауп.',
      microphoneStartFailed: 'Микрофон аҭыҩра алагара ҟаҵамызт.',
      microphoneUnsupported: 'Ари runtime микрофон аҭыҩра иадгылаӡам.',
      noMicrophone: 'Микрофон ыԥшаамызт.',
      noSpeechDetected: 'Абжьы ыԥшаамызт.',
      playbackFailed: 'Абжьы аԥыргара аԥызахеит.',
      recordingFailed: 'Абжьы аҭыҩра аԥызахеит.',
      transcriptionFailed: 'Абжьы атранскрипциа аԥызахеит.',
      transcriptionUnavailable: 'Абжьы атекст аҭара ыҟам.',
      tryRecordingAgain: 'Аҭаҩра даҽаџьара аҽаҩ.',
      unavailable: 'Абжьы ыҟам'
    },
    native: {
      approvalTitle: 'Ашьақәырӷәӷәара аҭахуп',
      approveAction: 'Ашьақәырӷәӷәа',
      rejectAction: 'Аҟәымҵ',
      inputTitle: 'Аҭагалара аҭахуп',
      inputBody: 'OpenAmer шәҭак аԥшны иҟоуп.',
      turnDoneTitle: 'OpenAmer ихьчхеит',
      turnDoneBody: 'Аҭак ихиазароуп.',
      turnErrorTitle: 'Ашьҭра ауит',
      backgroundDoneTitle: 'Аҩадаратә ус ихьчхеит',
      backgroundFailedTitle: 'Аҩадаратә ус ауит',
      creditsTitle: 'Акредитқәа'
    },
    more: count => `Егьырҭ ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ԥсахраҿыц${count === 1 ? '' : 's'} аархәар ҟалоит.`
  },
  titlebar: {
    showSidebar: 'Асайдбар аарԥшра',
    search: 'Аҧшаара',
    searchTitle: 'Асессиақәа, аԥшрақәа, акциақәа рҿы аҧшаара',
    swapSidebarSides: 'Асайдбар аганқәа рԥырҵра',
    swapSidebarSidesTitle: 'Асессиақәеи афайлтә браузери рганқәа рԥырҵра',
    hideRightSidebar: 'Иҭаа асайдбар аҽырԥшра',
    showRightSidebar: 'Иҭаа асайдбар аарԥшра',
    muteHaptics: 'Ахаптикқәа рҳәа ҭра',
    unmuteHaptics: 'Ахаптикқәа рҳәа аартра',
    openSettings: 'Аԥшьгарақәа аартра',
    openStarmap: 'Мемориа график аартра',
    openKeybinds: 'Клавиатура ашорткатқәа',
    layoutEditor: 'Амакет аредактор',
    hideSidebar: 'Агантә панель аԥшәа',
    layoutEditorTitle: 'Аҭыԥ аредактор — ⌘-ақәлара аҭыԥ аԥсахит',
    minimize: 'Ахәыҷракра',
    maximize: 'Аихырҳәара',
    closeWindow: 'Ааркыра'
  },
  keybinds: {
    title: 'Клавиатура ашорткатқәа',
    search: 'Ашорткатқәа аҧшаара…',
    rebind: 'Аԥсахра',
    reset: 'Астандарт аҟынтә аԥҵаҟьра',
    resetAll: 'Зегьы аԥҵаҟьра',
    pressKey: 'Аклавиша ақәыԥшра…',
    set: 'Иаҭаҵ',
    categories: {
      composer: 'Акомпозер',
      profiles: 'Апрофильқәа',
      session: 'Асессиа',
      navigation: 'Анавигациа',
      view: 'Ахәаҧшра'
    },
    actions: {
      'keybinds.openPanel': 'Иаарт клавиатуратә шорткатқәа',
      'nav.commandPalette': 'Иаарт командатә палитра',
      'nav.commandCenter': 'Иаарт командатә центр',
      'nav.settings': 'Иаарт апараметрқәа',
      'nav.profiles': 'Иаарт апрофильқәа',
      'nav.skills': 'Иаарт аҵарақәа',
      'nav.messaging': 'Иаарт адырраҭара',
      'nav.artifacts': 'Иаарт артефактқәа',
      'nav.cron': 'Иаарт аплантә усқәа',
      'nav.agents': 'Иаарт агентқәа',
      'session.new': 'Асессиа ҿыц',
      'session.newTab': 'Асессиа ҿыц атаб',
      'session.newWindow': 'Аԥенџыр ҿыц',
      'session.next': 'Анаҩс асессиа',
      'session.prev': 'Аԥхьатәи асессиа',
      'session.slot.1': 'Ииас аҵыхәтәантәи асессиа 1',
      'session.slot.2': 'Ииас аҵыхәтәантәи асессиа 2',
      'session.slot.3': 'Ииас аҵыхәтәантәи асессиа 3',
      'session.slot.4': 'Ииас аҵыхәтәантәи асессиа 4',
      'session.slot.5': 'Ииас аҵыхәтәантәи асессиа 5',
      'session.slot.6': 'Ииас аҵыхәтәантәи асессиа 6',
      'session.slot.7': 'Ииас аҵыхәтәантәи асессиа 7',
      'session.slot.8': 'Ииас аҵыхәтәантәи асессиа 8',
      'session.slot.9': 'Ииас аҵыхәтәантәи асессиа 9',
      'session.focusSearch': 'Асессиақәа рыԥшаара',
      'session.togglePin': 'Аҭагылазаашьатәи асессиа аҵәаӷьра / аныхра',
      'workspace.newWorktree': 'Аҿы аусуратә ҵла',
      'composer.focus': 'Композер ахь ахаҵра',
      'composer.modelPicker': 'Амодель алхра аартра',
      'composer.voice': 'Абжьы ахцәажәара алагара / аанкылара',
      'view.toggleSidebar': 'Асессиақәа рхырхага аартра/аныхра',
      'view.toggleRightSidebar': 'Афаилқәа рхырҳәага аартра/аныхра',
      'view.toggleReview': 'Ахьӡынҵа аҭӡамц аартра/аныхра',
      'view.showFiles': 'Афаилқәа рхырҳәага аартра',
      'view.showTerminal': 'Атерминал аҿыхра/аркра',
      'view.newTerminal': 'Атерминал ҿыц',
      'view.nextTerminal': 'Анаҩстәи атерминал',
      'view.prevTerminal': 'Аԥхьатәи атерминал',
      'view.closeTerminal': 'Атерминал аркра',
      'view.terminalSelection': 'Атерминал аселекциа акомпозитор ахь анаҭра',
      'view.closeTab': 'Атаб аркра',
      'view.reopenTab': 'Иаркыз атаб аҿыхра',
      'view.flipPanes': 'Асайдбар аганқәа рыԥсахра',
      'appearance.toggleMode': 'Алашара / алашьцара аԥсахра',
      'profile.default': 'Астандарттә профиль ахь аиасра',
      'profile.switch.1': 'Апрофиль 1 ахь аиасра',
      'profile.switch.2': 'Апрофиль 2 ахь аиасра',
      'profile.switch.3': 'Апрофиль 3 ахь аиасра',
      'profile.switch.4': 'Апрофиль 4 ахь аиасра',
      'profile.switch.5': 'Апрофиль 5 ахь аиасра',
      'profile.switch.6': 'Апрофиль 6 ахь аиасра',
      'profile.switch.7': 'Апрофиль 7 ахь аиасра',
      'profile.switch.8': 'Апрофиль 8 ахь аиасра',
      'profile.switch.9': 'Апрофиль 9 ахь аиасра',
      'profile.switch.10': 'Профиль 10 ахь аиасра',
      'profile.switch.11': 'Профиль 11 ахь аиасра',
      'profile.switch.12': 'Профиль 12 ахь аиасра',
      'profile.switch.13': 'Профиль 13 ахь аиасра',
      'profile.switch.14': 'Профиль 14 ахь аиасра',
      'profile.switch.15': 'Профиль 15 ахь аиасра',
      'profile.switch.16': 'Профиль 16 ахь аиасра',
      'profile.switch.17': 'Профиль 17 ахь аиасра',
      'profile.switch.18': 'Профиль 18 ахь аиасра',
      'profile.next': 'Ашьҭахьтәи апрофиль',
      'profile.prev': 'Аԥхьатәи апрофиль',
      'profile.toggleAll': 'Апрофильқәа зегьы рԥшра аиасра',
      'profile.create': 'Апрофиль аԥҵара',
      'composer.send': 'Ацҳаражә адәықәҵара',
      'composer.newline': 'Ацәаҳәа ҿыц аҭагалара',
      'composer.steer': 'Аиҭаҵуа атур аиасра',
      'composer.queue': 'Ацҳаражә очередь аҭагалара',
      'composer.sendQueued': 'Ашьҭахьтәи очередьтә тур адәықәҵара',
      'composer.mention': 'Афайлқәа, акаталогқәа, URLқәа рхьӡра',
      'composer.slash': 'Slash-командақәа рпалитра',
      'composer.help': 'Лассы ацхыраара',
      'composer.history': 'Поповер / аҭоурых аиҭарҭара',
      'composer.cancel': 'Поповер арк · ашьаҟаҵара аԥыхра'
    },
    subtitle: open => `Арыдкылара аԥсахразы ацармакьа шәықәыӷәӷәа · ${open} абри апанель еиҭа иаартуеит.`,
    conflictWith: label => `«${label}» аҟынгьы ирыдҳәалоуп`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer акредитқәа ыҟам',
    fallbackMessage: 'Шәаккаунт акредитқәа ыҟам. Иацҵа акредитқәа, аҵаҩра ацхраа.',
    openBilling: 'Абиллинг ааркәа',
    addCredits: 'Акредитқәа ацҵа',
    dismiss: 'Иаԥых',
    titleProvider: provider => `Акредитқәа нҵәараны иҟалеит — ${provider}`
  },
  language: {
    label: 'Абызшәа',
    description: 'Адесктоп интерфейс азы абызшәа алх.',
    saving: 'Абызшәа ахьчара…',
    saveError: 'Абызшәа арҿыцра ауам',
    switchTo: 'Абызшәа аиҭарҭара',
    searchPlaceholder: 'Абызшәақәа рыԥшаара…',
    noResults: 'Абызшәақәа ԥшаам'
  },
  settings: {
    closeSettings: 'Ақәыргыларақәа арк',
    exportConfig: 'Конфигурациа аҭыҵра',
    importConfig: 'Конфигурациа аҭаҩра',
    resetToDefaults: 'Астандарттәқәа рҟынтә аԥҵахьын',
    resetConfirm: 'Ақәыргыларақәа зегьы OpenAmer астандарттәқәа рҟынтә аԥҵахьын?',
    exportFailed: 'Аҭыҵра ауам',
    resetFailed: 'Аԥҵахьын ауам',
    nav: {
      providers: 'Апровайдерқәа',
      providerAccounts: 'Аккаунтқәа',
      providerApiKeys: 'API ацаҟьақәа',
      providerCustomEndpoints: 'Ихатә ендпоинтқәа',
      gateway: 'Агетуей',
      apiKeys: 'Амаругақәеи ацаҟьақәеи',
      keybinds: 'Аклавиатуратә шорткатқәа',
      keysTools: 'Амаругақәа',
      keysSettings: 'Аиқәыршәарақәа',
      archivedChats: 'Архивтәи аиҭагақәа',
      about: 'Иазкны',
      billing: 'Аԥарҭа',
      notifications: 'Аҭакрақәа',
      plugins: 'Аплагинқәа',
      mcp: 'МЦП',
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
      title: 'Адесктоп аплагинқәа',
      blurb:
        'Ари аԥшьгаӡара аҟны иҭаргылоу UI аҿиаарақәа — build аҿы иалоу, мамзар desktop-plugins атәыҩ аҟны иҭаргоу (OpenAmer иҩуақәа рнаҩсгьы). Аплагин аԥыхаара иаку аҟынтә иунагӡоит, насгьы аҿыцратә аҿаршьҭра аан иҟалоит.',
      openFolder: 'Аплагинқәа ртәыҩ аарты',
      rescan: 'Аԥшаара ҿыц',
      reveal: 'Афайл менеджер аҟны аарԥш',
      enable: 'Аиҽхәа',
      disable: 'Аиҽхәым',
      failed: 'Иӡбеит',
      empty: 'Адесктоп плагинқәа макьана ашьақәыргылаӡам.',
      kinds: {
        bundled: 'иалоу',
        disk: 'адиск аҿы',
        runtime: 'арантаим'
      },
      count: n => `${n} ықәыргылоуп`,
      manage: 'Агентә <|constrain|>шәырақәа оуп'
    },
    notifications: {
      title: 'Анотификациақәа',
      intro:
        'Адесктоптә нотификациақәа, априложениаҿы иалоу тостқәа иаҭәашьаны. Урҭ аустройство аҿы иҟоуп — компьютер зегьы иара иаԥҵарақәа иаԥызазааит.',
      enableAll: 'Анотификациақәа аҽаҿар',
      enableAllDesc: 'Ахадаратә переключатель. Ари аҿыхрала аҵаҟатәи анотификациақәа зегьы иауадаҩырц.',
      focusedHint: 'Ахыркәшара иазку аԥсҳарақәа OpenAmer афон аҿы иҟоу рзы мацара иақәырԥшлоит.',
      kinds: {
        approval: {
          label: 'Ашьаҭаркьара аҭахуп',
          description: 'Акоманда ашьаҭаркьара ма аԥырра уаԥшлоит.'
        },
        input: {
          label: 'Аҭагалара аҭахуп',
          description: 'OpenAmer аҳәара ҟаҵан, апароль ма асекрет аҭахуп.'
        },
        turnDone: {
          label: 'Аҭак ихиауп',
          description: 'Атур ахыркәшахеит OpenAmer афон аҿы иҟаны.'
        },
        turnError: {
          label: 'Атур аҵахеит',
          description: 'Атур агхала ихыркәшахеит.'
        },
        backgroundDone: {
          label: 'Афонтә азадача ахыркәшахеит',
          description: 'Афонтә терминалтә команда ахыркәшахеит.'
        },
        credits: {
          label: 'Акредиттә ԥсҳарақәа',
          description: 'Акредит ахь аҭалара иаанкылоуп ма иаиҭашьақәыргылеит.'
        }
      },
      test: 'Атест аҳабарҭга идәықәҵара',
      testTitle: 'OpenAmer',
      testBody: 'Аҳабарҭгақәа аус рулоуп.',
      testSent: 'Атест идәықәҵеит. Иаҟәымзар, шәOS аҳабарҭгақәа рзы аправақәа шәыпш, нас Focus/Do Not Disturb.',
      testUnsupported: 'Ари асистема аҭыԥантәи аҳабарҭгақәа рзы ацхраара иҟаӡам.',
      completionSoundTitle: 'Ахьылаҵара абз',
      completionSoundDesc: 'Аагент иҭаҵара ашьҭахь иҳәалоит. Апресет алхәа, нас абра иахәаԥш.',
      completionSoundPreview: 'Ахәаԥшра'
    },
    sections: {
      model: 'Амодель',
      chat: 'Ачат',
      appearance: 'Аԥшра',
      workspace: 'Аусура аҭыԥ',
      safety: 'Ашәарҭадара',
      memory: 'Аиҵәыга & Аконтекст',
      voice: 'Абз',
      advanced: 'Иҭаҵу'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop иазкны',
      config: 'Апшра апараметрқәа...',
      gateway: 'Gateway аимадара...',
      keys: 'API аключқәа рыҧшаа...',
      mcp: 'MCP асерверқәа рыҧшаа...',
      sessions: 'Архивтә сессиақәа рыҧшаа...'
    },
    modeOptions: {
      light: {
        label: 'Илаш',
        description: 'Илаш астол аҭыԥқәа'
      },
      dark: {
        label: 'Илакә',
        description: 'Илакә аусура аҭыԥ'
      },
      system: {
        label: 'Асистема',
        description: 'ОС аԥшра иаҵаҭ'
      }
    },
    appearance: {
      title: 'Аԥшра',
      intro: 'Ари астолтә аԥшра ахархәарақәоуп. Арежим алашӡара аԥшра; атема аакцент апалитраи ачат аҭыԥ астили аԥшра.',
      colorMode: 'Аԥштә режим',
      colorModeDesc: 'Ишьаҭа режим алх, мамзар OpenAmer шәара система аԥшра иаҵаҭ.',
      toolViewTitle: 'Амаҭәар аҭыҧ аԥшра',
      toolViewDesc: 'Апродукт амаҭәар аҭыҧқәа иԥшраӡом; Атехника зегьы аҭалара/аҭыҭра аԥшра.',
      uiScaleTitle: 'UI амасштаб',
      translucencyTitle: 'Аԥенџьыр аҭаԥҭа',
      translucencyDesc: 'Шәара астол зегь аԥенџьыр ала шәыԥш. macOSи Windowsи рзы.',
      backdropTitle: 'Ачат аҭаҧш',
      backdropDesc: 'Аицҵаашьа аҭаҧшҟа иҿыцу статуя асахьа.',
      embedsTitle: 'Инадыркылоу аҭаркқәа',
      embedsDesc:
        'Ибеиоу аԥшрақәа хԥатәи асаитқәа рҟынтә иаагоуп (YouTube, X, …). Аазҵаара иаанагоит аҭыԥ маҭәа, уара зегьы рзы аҳәара анаҭаанӡа; Аангылара иаагалоит урт автоматикала; Аҿыхуп иаанхоит иаарту ассигнарақәа.',
      embedsAsk: 'Аазҵаара',
      embedsAlways: 'Аангылара',
      embedsOff: 'Аҿыхуп',
      product: 'Апродукт',
      productDesc: 'Ауаҩы иаразнак иилкаауа амаруга аус, икьаҿу ахсаалақәа рыла.',
      technical: 'Атехникатә',
      technicalDesc: 'Иалага иаԥхьатәу амаруга ааргументқәа/аԥҵамҭақәа, насгьы аҩадаратә детальқәа.',
      themeTitle: 'Атема',
      themeDesc: 'Адесктоптә палитрақәа мацара. Иалкаау арежим аҿы иаҭоуп.',
      installTitle: 'VS Code аҟынтә аҭагалара',
      installDesc:
        'Marketplace арасширение аидентификатор аҭарҭәа (e.g. dracula-theme.theme-dracula), уи аԥштәыз атема адесктоптә палитрахь иахьӡырхәарц.',
      installButton: 'Аҭагалара',
      installing: 'Аҭагалоуп…',
      installError: 'Уи атема аҭагалар алшым.',
      removeTheme: 'Атема аныхра',
      importedBadge: 'Иаагауп',
      pet: {
        title: 'Аҵыс',
        intro:
          'Иаауит анимациатә petdex-маскот, OpenAmer аҿы иҟалоит, аус аҟаҵара ашәҟәыӷра, амшә аҟны ахьӡырҳәаа, аҟаҵаракә аҟны ахьыҭыҵ.',
        restartHint:
          'Аԥстәықәа рзы иаҩыза аԥхьаҟаҵара хәҭаҩуп — аусура аҟны иҟоу априложение ари афункциа ахьаҭаӡаз аԥхьа иаԥҵан. OpenAmer ианыхтәуп, ԥахьы иаартәуп, усҟан абра иаауит.',
        on: 'Аҿы',
        off: 'Иаҟәуп',
        scaleTitle: 'Ашәага',
        scaleDesc: 'Иҟалоу амаскот ашәага аԥсахит. Зегьы аҿы иаразнак иаҵанакуеит.',
        roamTitle: 'Аҭыҵра',
        roamDesc: 'Иаанижьуа аԥстәы аԥенџьыр аҿы иаҵашәааит.',
        chooseTitle: 'Аԥстәы алхра',
        chooseDesc: 'Иалху аԥстәы иҭаргылоит (иаҭахзар) нас иактивтәуп.',
        searchPlaceholder: 'Аԥстәықәа рыҭҵаара…',
        unreachable: 'petdex-галереиа ахь аҭасра алымҵит. Аимаҭара шәҿаԥши, нас ари адаҟьа ԥахьы иаартәуп.',
        installedTag: 'Иҭаргылоуп',
        generatedTag: 'Иаԥҵоуп',
        deleteBody: 'Ари аԥстәы наӡаҵаҟа ианыхуеит — ԥахьы иҭаргылтәӡом.',
        deleteConfirm: 'Аныхра',
        renameTitle: 'Аԥстәы ахьӡ аԥсахра',
        renamePlaceholder: 'Аԥстәы ахьӡ',
        renameSave: 'Аҵанакра',
        noneAvailable: 'Иахьатәи аамҭазы аҿырԥшра азы аԥстәықәа ыҟам.',
        turnOnFailed: 'Аԥстәы иаҿыхра ахьымым.',
        turnOffFailed: 'Аԥстәы иаҵра ахьымым.',
        noMatch: query => `«${query}» иашьашәалоу аҩнатә ԥстәқәа ыҟаӡам.`,
        countCapped: (cap, total) => `Иаарԥшуп ${cap} ${total} рахьтә — алкааразы иҭажәгал.`,
        count: n => `${n} ҩнатә ԥстә${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ашьақәыргылара аԥыхра`,
        delete: name => `${name} анырхра`,
        deleteTitle: name => `Ианыхтәума ${name}?`,
        rename: name => `${name} ахьӡ ԥсахра`,
        exportPet: name => `${name} аекспорт азу`,
        adoptFailed: slug => `${slug} адкылара залымшӡеит`,
        uninstallFailed: slug => `${slug} ашьақәыргылара аԥыхра залымшӡеит`,
        renameFailed: slug => `${slug} ахьӡ аԥсахра залымшӡеит`,
        exportFailed: slug => `${slug} аекспорт азура залымшӡеит`
      },
      installPlaceholder: 'издатель.расширение',
      uiScaleDesc: (percent: number) =>
        `Апрограмма зегьы аҟны атекстқәеи ахылаԥшра аелементқәеи ршәагаа ԥсахуеит. Команда/Контрол +, - насгьы 0 рыцгьы аус ауеит. Уажәтәи: ${percent}%.`,
      embedsReset: (count: number) => `Иҷазтәыз ${count} ${count === 1 ? 'service' : 'services'} рырҿыцра`,
      themeProfileNote: profile => `${profile} апрофиль азы еиқәырхоуп — апрофильцыԥхьа ахатә тема амоуп.`,
      installed: name => `«${name}» шьақәыргылоуп.`,
      themeDescriptions: {
        cyberpunk: 'Неон ацәаҿыц — матрица терминал',
        ember: 'Ацәаҿыц ацәаҿыц — кузница',
        midnight: 'Ацәаҿыц ацәаҿыц',
        mono: 'Ацәаҿыц ацәаҿыц — минимал',
        openamer: 'Стекло ацәаҿыц OpenAmer ацәаҿыц',
        'openamer-2026': 'Ацәаҿыц ацәаҿыц — 2026 стандарт',
        slate: 'Холодный сланцевый синий — целеустремлённая тема для разработчиков'
      },
      themeSearchPlaceholder: 'Поиск ваших тем или в VS Code Marketplace…',
      themeMarketplaceTag: 'Из VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Аверсиа иҟаӡам.',
      updates: 'Аҿыцрақәа',
      checkNow: 'Иахьа ишәыхьча',
      checking: 'Ишәыхьчоит…',
      seeWhatsNew: 'Аҿыц змаз шәахәа.',
      updateNow: 'Иахьа ишәҿыц.',
      releaseNotes: 'Аҭыҵратәи азгәаҭақәа',
      onLatest: 'Шәыҟоуп аҿыцратә версиа.',
      installing: 'Иахьатәи аҿыцра аҭаркылоит.',
      cantUpdate: 'Ари аҭыҵра иаҿыцра априложениа аҩныҵҟа ахьымым.',
      cantReach: 'Аҿыцра асервер ҳахыҵӡам.',
      tapCheck: 'Аҿыцрақәа рыԥшаара азы "Иахьа ишәыхьча" шәыҵәы.',
      justNowSuffix: '· аҵыхәтәан',
      automaticUpdates: 'Автоматикатә аҿыцрақәа',
      automaticUpdatesDesc:
        'OpenAmer аҿыцрақәа автоматикатә ала аҿныхәҭаҟны ишәыхьчоит, нас аҿыцра зхьаҵаразы шәызгәаҭоит.',
      never: 'аҽазыҟаҵам',
      justNow: 'аҵыхәтәан',
      heading: 'OpenAmer Астол',
      version: value => `Аверсиа ${value}`,
      updateReady: count => `Арҿыцра заҵәык азхиоуп (${count} ԥсахра${count === 1 ? '' : 's'} ацуп).`,
      lastChecked: age => `Аҵыхәтәа игәҭоуп ${age}`,
      branchCommit: (branch, commit) => `Амахә ${branch} · Акоммит ${commit}`,
      minAgo: count => `${count} минуҭ раԥхьатәи`,
      hoursAgo: count => `${count} сааҭ раԥхьатәи`,
      daysAgo: count => `${count} мшы раԥхьала`
    },
    config: {
      none: 'Иҟам',
      noneParen: '(иҟам)',
      builtinOnly: 'Иаҵанакуа мацара',
      notSet: 'Ишьҭуам',
      commaSeparated: 'ацәаҟәарала иагоу аҵакқәа',
      loading: 'OpenAmer аконфигурациа аҭагалоуп...',
      emptyTitle: 'Иааркьатә иҟам',
      emptyDesc: 'Ари ахәҭа иаҵанакуа ишьҭаху ашьҭарақәа иҟам.',
      failedLoad: 'Ашьҭарақәа рҭагалара алымҳаӡам',
      autosaveFailed: 'Аутохьчара алымҳаӡам',
      imported: 'Аконфигурациа аимпорт ҟалоуп',
      invalidJson: 'Иашам аконфигурациа JSON',
      keepAwakeTitle: 'Акомпиутер ацәаҩара аанкыла',
      keepAwakeDesc:
        'Ари амашьына ацәаҩара аанкыла, иааӡа еиҵаҩыз мамзаар аҵхәы иаԥхьаӡа аусурақәа рҵаҵәарц азы. Адисплей иааӡа алакәаауа иҟалоит.'
    },
    credentials: {
      pasteKey: 'Ацаҭа иҭаҩӡа',
      optional: 'Иаҭахӡам',
      couldNotSave: 'Аҽаԥҟара ахьчара алымҳаӡам.',
      remove: 'Иаԥыхтәуп',
      getKey: 'Ацаҭа иаԥшаа',
      saving: 'Ахьчара',
      enterValueFirst: 'Ԥхьаҟа аҵак иҭаҭ.',
      pasteLabelKey: label => `Иҭаҵа ${label} ацаԥха`
    },
    envActions: {
      credentialActions: 'Акреденциақәа рҟазарақәа',
      manageInKeys: 'API Keys рнапхгара',
      docs: 'Адокументқәа',
      hideValue: 'Аҵакы аҽыркьаара',
      revealValue: 'Аҵакы аарԥшра',
      replace: 'Аиҭагара',
      set: 'Ашьақәыргылара',
      clear: 'Аҵәаӡара',
      actionsFor: label => `${label} азы аусхкқәа`
    },
    gateway: {
      loading: 'Gateway ашьақәыргыларақәа рҭагалара...',
      unavailableTitle: 'Gateway ашьақәыргыларақәа иҟаӡам',
      unavailableDesc: 'Десктоптә IPC bridge Gateway ашьақәыргыларақәа иаарԥшӡам.',
      title: 'Gateway аимаҭара',
      envOverride: 'env аиҭагара',
      intro:
        'OpenAmer Desktop ихатәы локальтә gateway аԥхьаӡатәла иалагоит. Адистантә gateway хархәа, ари app иаҭаху аҟәшала иҟоу OpenAmer backend анапхгара азы, егьырҭ амашьынаҿы ма ибзианы иаҵәаӡоу proxy иҭаҵаны. Алаҵәа апрофиль алх, уи ихатәы дистантә host аҭара.',
      appliesTo: 'Иаҵанакуеит',
      allProfiles: 'Апрофильқәа зегьы',
      defaultConnection: 'Апрофиль зегьы рзы аԥхьаӡатә аимаҭара, ихатәы аиҭагара змам.',
      envOverrideTitle: 'Аԥсҭазааратә ҵакырацәақәа ари десктоптә сеанс анапхгара аагоит.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL и OPENAMER_DESKTOP_REMOTE_TOKEN аҵәаӡтәуп, аҵаҟа ахьчара ҟаҵоу ашьақәыргылара хархәара аҭазарц.',
      modeTitle: 'Аимаҵра арежим',
      localTitle: 'Аҭыҧтәи ашлюз',
      localDesc: 'localhost аҿы OpenAmer иаҭәаану априваттә бекенд иаҿаҵа. Уи астандарт апҭыс ауп, офлайн аусуеит.',
      inheritTitle: 'Астандарт ашлюз хархәа',
      inheritDesc: 'Ари апрефиль иаҭәаану аиҭаҵра ықәга, астандарт аимаҵра хархәа.',
      remoteTitle: 'Араҕьтәи ашлюз',
      remoteDesc: 'Ари десктоптәи ашьел OpenAmer иараҕьтәи абекенд иаимаҵар.',
      remoteAuthHint:
        'Ахостингтәи ашлюзқәа OAuth ма ахархәаҩ ихьӡи апарольи хархәоит; селф-хостингтәи ашлюзқәа асессиатә токен хархәауеит.',
      cloudDesc:
        'OpenAmer Cloud иаҿы актәи аҭалара ҟаҵа, шәакаунт аҿы иҟоу агентқәа рҟынтәи алх — URL аҭагалара хәҭаӡам.',
      cloudSignIn: 'OpenAmer Cloud иаҿы аҭалара',
      cloudSignedIn: 'OpenAmer Cloud иаҿы аҭалара ҟаҵоуп',
      cloudNeedsSignIn: 'Шәакаунт аҿы иҟоу агентқәа рыԥшааразы OpenAmer Cloud иаҿы аҭалара.',
      cloudSignedInDesc: 'Шәара шәҭалоуп. Аҵаҟа агент алх; асессиа автоматиалагьы еиҭашьақәыргылоит.',
      cloudAgentsTitle: 'Шәагентқәа',
      cloudOrgPickerTitle: 'Аорганизациа алх',
      cloudOrgSelect: 'Иалх',
      cloudOrgChange: 'Аорганизациа аиҭаҵра',
      cloudLoadingAgents: 'Шәагентқәа рҭагалара…',
      cloudNoAgents: {
        before: 'Ари аккаунт аҿы агентқәа ыҟам. Иаԥҵатеи',
        linkText: 'OpenAmer апортал',
        after: 'аҿы, нас ирҿыц.'
      },
      cloudRefresh: 'Ирҿыц',
      cloudConnect: 'Иаҭаҵ',
      cloudConnecting: 'Иаҭаҵуеит…',
      cloudDiscoverFailed: 'OpenAmer Cloud агентқәа рҭагалара алымҵит',
      cloudConnectFailed: 'Ана агент иаҭаҵра алымҵит',
      cloudSignInFailed: 'OpenAmer Cloud аҭалара алымҵит',
      cloudSignedOutTitle: 'OpenAmer Cloud аҟынтә иҭыҵит',
      cloudSignedOutMessage: 'OpenAmer Cloud асессиа ақәыршәит.',
      cloudConnectedTitle: 'Иаҭаҵуп',
      cloudConnectedPill: 'Иаҭаҵуп',
      cloudAgentProvisioning: 'Аԥҵара ицоит…',
      remoteUrlTitle: 'Иҭаҵуа URL',
      remoteUrlDesc: 'Иҭаҵуа дашборд аҿыхага ашьаҭа URL. Амҩақәа рпрефиксқәа рхаҭахьеит, Аҿырԥш: /openamer.',
      probing: 'Ари гатеуеи аҭалара аԥшаауеит…',
      probeError: 'Ари гатеуеи ахь аҭара алымҵит. URL иҿыц — аҭалара аметод иаабоит, гатеуеи аҭак анаҭалеи.',
      signedIn: 'Иҭалат',
      signIn: 'Иҭал',
      restartingTitle: 'Геитуэи аимадара аҿыцхоит',
      savedTitle: 'Геитуэи апараметрқәа ихьчоуп',
      restartingMessage: 'OpenAmer Desktop аимадара аҿыцхоит ихьчоу апараметрқәа рыла — ашәл иаартуп.',
      savedMessage: 'Ихьчоуп аҿыцра азы.',
      reachableTitle: 'Адаҟьатә геитуэи ахьыҟазартәуп',
      signedOutTitle: 'Ианыхуп',
      signedOutMessage: 'Адаҟьатә геитуэи асессиа аныххеит.',
      failedLoad: 'Агеитуэи апараметрқәа рыҭагалара алымшеит',
      signInFailed: 'Аҭалара алымшеит',
      signOutFailed: 'Аныхра алымшеит',
      testFailed: 'Адаҟьатә геитуэи аԥышә алымшеит',
      applyFailed: 'Агеитуэи апараметрқәа рхархәара алымшеит',
      saveFailed: 'Агеитуэи апараметрқәа рыхьчара алымшеит',
      sshTitle: 'Аимадара SSH ала',
      sshDesc:
        'OpenAmer адаҟьа SSH ала иаҭаҭыԥуп, нас ари априложение ахь атуннель аҭаҭыԥуп — иаҿупҭатә амам, иаԥшаатә амам. Иаҭахуп ахост ахь ацала SSH аҭалара аусура.',
      sshTrustHint: 'Раԥхьа ахьарбоу ахост аца ишәыԥшуп, нас иаркуп; инаҽшьҭахь аԥсахрақәа аҭахра алымшозар.',
      sshHostTitle: 'Ахост',
      sshHostDesc: 'user@host, мамзаар ~/.ssh/config аҟнытә Host алиас.',
      sshHostPick: 'Иалышәх ахост…',
      signOut: 'Аԥс кӏ',
      authTitle: 'Аԥс афак',
      authSignedInPassword: 'Аԥсшәа акъан амамза иқәабы. Кӏанӏа дызгалаза; сессиа анапхьакӏа ыԥтәа.',
      authSignedInOauth: 'Аԥсшәа OAuth иқәабы. Кӏанӏа дызгалаза; сессиа анапхьакӏа ыԥтәа.',
      authNeedsPassword: 'This gateway uses a username and password. Sign in to authorize this desktop app.',
      tokenTitle: 'Сессиа токен',
      tokenDesc: 'REST ана WebSocket анапхьашәа аиҳьабы ахъап сессиа токен. Ҭыԥ токен кӏа зыҭ иткӏа.',
      savedToken: 'Ҭыԥ',
      pasteSessionToken: 'Сессиа токен хэбгъ',
      testRemote: 'Ҭыԥ апшъхьа',
      saveForRestart: 'Ҭыԥ, анапхьа кӏигӏа',
      saveAndReconnect: 'Ҭыԥ анапхьа кӏа',
      diagnostics: 'Диагностика',
      diagnosticsDesc: '`desktop.log` апкъаф ыҟоуп афайым ахъапшәа ажәы — аԥсшәа аԥсуа мыхьаӷ дыдеи.',
      openLogs: 'Журнал ащә',
      incompleteTitle: 'Ҭыԥ аԥсшәа дук',
      sshErrNotInstalled:
        'OpenAmer араҟатәи ахост аҟны иҭырҵаӡам. Иахь иҭырҵа (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ма OpenAmer амҩа ишьҭы.',
      sshErrPlatform:
        'Араҟатәи аплатформа иаԥшӡам. OpenAmer Desktop SSH режим Linux, macOS, Windows араҟатәи ахостқәа ирыдгылоит.',
      sshErrTimeout: 'SSH аимадара аамҭа ахәит. Ахост инаӡамзартәуп ма иҭыҵуазартәуп.',
      sshErrUpdateRequired: 'Desktop SSH ала иаҿагылара разы араҟатәи ахост аҟны OpenAmer ирҿыц.',
      sshErrUnknown: 'SSH аимадара алымшәит.',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config-ыц Host alias, епс Custom-ыц ныҳәа ҭыԥ.',
      sshHostCustom: 'Custom (хьыԥсӘа)…',
      sshUserTitle: 'Кӏазак',
      sshUserDesc: 'Пус = ~/.ssh/config епс уи зыргьык.',
      sshUserPlaceholder: '~/.ssh/config-ыц',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Пус = 22 епс ~/.ssh/config порт.',
      sshKeyTitle: 'АIdentity файл',
      sshKeyDesc: 'Чыгжьа ключ path. Пус = ssh-agent епс ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer path (Ахьыым)',
      sshOpenAmerPathDesc: 'Аҩык remote openamer binary-иу full path. Пус = аибашьра.',
      sshOpenAmerPathPlaceholder: 'аибашьра',
      sshTestConnection: 'Тест SSH',
      sshConnect: 'Бжыхьара',
      sshButtonsHint: 'АSave применится уи кӏазам. Бжыхьара — уи аҩы.',
      sshErrUnreachable: 'Ауаҩ а хост SSH-ик еибашьрауаит. Хост, порт епс уи сеть хаҵара.',
      sshErrAuth:
        'SSH аутентификация прокъогъуаит. Уи ключ ssh-agent-ыз ssh-add аусзу епс ~/.ssh/config-ыз IdentityFile ыкъуа — OpenAmer ssh аинтерактивнӕй ргьыл.',
      sshErrHostKey:
        'Хост ключ уи зыбжьара ажы ажәлазгъауеитchanged. Ауаҩ ыҟоуп иажәа, икӏа ssh-keygen -R <host> ашәыр епс зыбжьар.',
      enterUrlFirst: 'Иҭагала раԥхьа адаҟьатә URL.',
      incompleteSignIn: 'Ҭыԥ URL ахьа ажәы анапхьа кӏигӏа аԥс афак.',
      incompleteToken: 'Ҭыԥ URL ана сессиа токен ахьа ажәы анапхьа кӏигӏа аԥс афак.',
      incompleteSignInTest: 'Ҭыԥ URL ахьа ажәы анапхьа кӏигӏа аԥс афак.',
      incompleteTokenTest: 'Ҭыԥ URL ана сессиа токен ахьа ажәы анапхьа кӏигӏа аԥс афак.',
      sshIncompleteHost: 'Бжыхьарына SSH хост аусзу.',
      cloudTitle: 'OpenAmer Аҧсшьа',
      cloudSignInTitle: 'OpenAmer Аҧсшьа',
      profileConnection: profile =>
        `Аимадара ахархәара аиуеит «${profile}» апрофиль активу анузаҵәык. Уи ахатә ргыларақәа раныхразы иалх «Иаалыркаауашәа ишьҭоуп ашлюз ахархәара».`,
      cloudOrgRole: role => `Роль: ${role}`,
      cloudConnectedTo: name => `Подключено к ${name}.`,
      cloudStatusLabel: status => `Статус: ${status}`,
      signInWith: provider => `Войти через ${provider}`,
      authNeedsOauth: provider =>
        `Этот шлюз использует OAuth. Войдите через ${provider}, чтобы авторизовать приложение.`,
      existingToken: value => `Существующий токен ${value}`,
      connectedTo: (baseUrl, version) => `Подключено к ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `Доступно: ${host} (${platform}) — OpenAmer найден`
    },
    keys: {
      loading: 'API ацаҟьақәеи аԥышәқәеи рыҭагалара...',
      failedLoad: 'API ацаҟьақәа рыҭагалара алымшәит',
      empty: 'Ари акатегориа аҟны иаԥҵаӡам.'
    },
    mcp: {
      loading: 'MCP асерверқәа рыҭагалара...',
      failedLoad: 'MCP аконфигурациа аҭагалара алымшәит',
      nameRequiredTitle: 'Ахьӡ аҵаҵоуп',
      nameRequiredMessage: 'Ари MCP асервер азы аконфигурациа ацаҟьа иаҭ.',
      objectRequired: 'Асервер аконфигурациа JSON объект акәзар аҵаҵоуп',
      invalidJson: 'MCP JSON иашам',
      saveFailed: 'Аиқәыршәара алымшәит',
      removeFailed: 'Аԥыхра алымшәит',
      gatewayUnavailableTitle: 'Gateway аҟәом',
      gatewayUnavailableMessage: 'MCP даҽаԥшьа иҭагалара разы Gateway даҽаԥшьа иаҿаҵа.',
      reloadedTitle: 'MCP амаҭәарқәа даҽаԥшьа рыҭагалеит',
      reloadedMessage: 'Аҿыц амаҭәар схемақәа аҿыц аԥшьарақәа рзы иаҵанакуеит.',
      reloadFailed: 'MCP аҿыцхар ауам',
      savedTitle: 'MCP сервер ахьчоуп',
      newServer: 'Аҿыц сервер',
      reload: 'MCP аҿыцхар',
      reloading: 'Аҿыцхуеит...',
      emptyTitle: 'MCP серверқәа ыҟам',
      emptyDesc: 'MCP амырашәақәа рԥшаара азы stdio ма HTTP сервер ацҵа.',
      disabled: 'ауадаҩуп',
      editServer: 'Сервер аԥсахгара',
      name: 'Ахьӡ',
      serverJson: 'Сервер JSON',
      remove: 'Аныхра',
      saveServer: 'Сервер ахьчара',
      test: 'Аимадара атесткра',
      testing: 'Атесткра...',
      testFailed: 'Аимадара ауам',
      tabServers: 'Серверқәа',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталог аҭагалара...',
      catalogLoadFailed: 'MCP каталог аҭагалара ауам',
      catalogEmpty: 'Каталог аҭыԥқәа ыҟам.',
      catalogInstalled: 'Иҭаргылауп',
      catalogEnabled: 'Иаҿуп',
      catalogNeedsInstall: 'Иаԥҵара иаҭахуп',
      catalogInstall: 'Иҭаргыла',
      catalogInstalling: 'Иҭаргылоуп...',
      catalogEnvRequired: 'Иҭаргылара аԥхьа иаҭаху аҵакқәа шәнапол.',
      statusConnecting: 'Аимадара ҟалоуп…',
      statusNeedsAuth: 'Аутентификациа иаҭахуп',
      statusError: 'Агха',
      statusOff: 'Иаԥыхуп',
      allServers: 'Асерверқәа зегьы',
      authenticatedTitle: 'Иаутентификациуп',
      waitingForBrowser: 'Абраузер иаԥшылсуп…',
      authenticate: 'Аутентификациа',
      unsavedConnect: 'Ишәҭым — аимадара азы mcp.json шәыҭышәыршәа.',
      noOutput: 'Аҭыҵра ыҟам.',
      savedMessage: name => `${name} применится после перезагрузки MCP.`,
      testOk: count => `Подключено — доступен инструмент ${count}${count === 1 ? '' : 's'}`,
      enableServer: name => `Включить ${name}`,
      disableServer: name => `Выключить ${name}`,
      serverEnabled: name => `${name} включен — применится к новым сессиям.`,
      serverDisabled: name => `${name} выключен — применится к новым сессиям.`,
      toggleFailed: name => `Ошибка переключения ${name}`,
      catalogInstallStarted: name => `Установка ${name}... применится к новым сессиям по завершении.`,
      catalogInstallFailed: name => `Ошибка установки ${name}`,
      catalogEnvPrompt: name => `${name} требует учетных данных`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} включен`,
      authenticatedMessage: (server, count) => `${server}: ${count} инструментов`,
      enableTool: tool => `Включить ${tool}`,
      disableTool: tool => `Выключить ${tool}`
    },
    model: {
      loading: 'Амодель аконфигурациа аҭалоуп...',
      appliesDesc: 'Асеанс ҿыцқәа рзы иаҿуп. Иаҿу ачат иаԥсахра азы акомпозер аҿы амодель алхра шәхәыҵла.',
      provider: 'Апроваидер',
      model: 'Амодель',
      applying: 'Анагӡоит...',
      defaultsLabel: 'Астандартқәа',
      reasoning: 'Ахәыцра',
      reasoningOff: 'Аҿых',
      defaultsFailed: 'Амодель астандартқәа рҭыԥхра алымҵит',
      auxiliaryTitle: 'Ацхыраагӡа моделқәа',
      resetAllToMain: 'Зегьы ахада модель ахь еиҭашьақәыртә',
      auxiliaryDesc: 'Ацхыраагӡа аусқәа еиҳаны ахада модель аҿы рнагӡоит. Аус азы еиҭаҭу модель аҭарц аҭахуп.',
      setToMain: 'Ахада модель ахь иаҭ',
      change: 'Аиҭаҭра',
      autoUseMain: 'авто · ахада модель ахархәа',
      providerDefault: '(апровайдер астандарт)',
      fallbackAdd: 'Афолбэк ацҵа',
      fallbackEmpty: 'Афолбэк моделқәа ыҟам — астандарт модель ахархәоит, иалымҵзар.',
      notInCatalog: 'Ари апровайдер амодельқәа рсиа иаҵам — аиаситәра арезерв ахь ииасит.',
      tasks: {
        vision: {
          label: 'Аԥшра',
          hint: 'Асахьа аанализ'
        },
        web_extract: {
          label: 'Веб аҭыҵра',
          hint: 'Адаҟьа аҵаҩра'
        },
        title_generation: {
          label: 'Азагьыра аҳәаҩра',
          hint: 'Сессие азагьыра'
        },
        curator: {
          label: 'Куратор',
          hint: 'Навык аҵра аԥсраа'
        },
        compression: {
          label: 'Аҳацәа',
          hint: 'Контекст аҳацәа'
        },
        skills_hub: {
          label: 'Абзыара ахыҧхьа',
          hint: 'Абзыара аҧшәа'
        },
        approval: {
          label: 'Аҳаҧсыра',
          hint: 'Акылны автоматик аҳаҧсыра'
        },
        mcp: {
          hint: 'MCP алабара маршрутизация',
          label: 'МЦП'
        }
      },
      moaDesc:
        'Настройте именованные пресеты, которые отображаются как модели в провайдере Mixture of Agents. Агрегатор — это действующая модель: он выполняет каждый шаг цикла инструментов, и большая часть стоимости запуска выставляется его провайдеру.',
      staleAux: (count, names, provider) =>
        `${count} аҧхыҵратә ус${count === 1 ? '' : 's'} (${names}) аҳа ${provider} аҿы аусуеит, иухатә модель иҟам.`,
      otherProviders: 'другие провайдеры',
      setDefault: 'Сделать по умолчанию',
      addPreset: 'Добавить пресет',
      addReference: 'Добавить референсную модель',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Акаунт аҳәыҟара',
      haveApiKey: 'API аҟнышәы уиҳаҧ?',
      intro: 'Абонемент иҳәыҟара — API аҟнышәы аҧҳаҧык уиҳаҧ. OpenAmer браузер иҳәыҟара узараа, уара аҧсшәы.',
      connected: 'Аҳәыҟаҩ',
      collapse: 'Аҧҳаҧыра',
      connectAnother: 'Аҧха аҧровайдер аҳәыҟара',
      otherProviders: 'Аҧха аҧровайдерҳа',
      disconnect: 'Аҳәыҟара аҧҳаҧыра',
      disconnectInTerminal: 'Аҳәыҟара аҧҳаҧыра (терминал иҳаҧы аҧҳаҧыра узараа)',
      removedTitle: 'Акаунт аҧҳаҧык',
      noProviderKeys: 'Аҧровайдер API аҟнышәы уиҳаҧ.',
      searchKeys: 'Аҧровайдерҳа аҧшәыра…',
      noKeysMatch: 'Аҧровайдерҳа уиҳаҧ, уара шәыҟара уиҳаҧ.',
      localEndpoint: {
        title: 'Топуа / аҧсуа endpoint',
        description: 'OpenAmer-и аҧсуа OpenAI-совместимый endpoint-и аҳәыҟара (Zyphra, vLLM, llama.cpp, Ollama, аҧха).'
      },
      loading: 'Аҧровайдерҳа аҧхәыҟара...',
      removeConfirm: provider => `Удалить ${provider}?`,
      removeExternalGeneric: provider => `${provider} управляется через собственный CLI — удалите его там.`,
      removeKeyManaged: provider => `${provider} настроен через API-ключ. Удалите его в разделе API-ключей.`,
      removeTerminalConfirm: (provider, command) =>
        `Отключить ${provider}? Будет выполнена команда "${command}" в терминале для очистки данных.`,
      removeTerminalRunning: provider => `Выполнение отключения ${provider} в терминале…`,
      removedMessage: provider => `${provider} был удален.`,
      failedRemove: provider => `Не удалось удалить ${provider}`
    },
    sessions: {
      loading: 'Архивированные сессии загружаются…',
      archivedTitle: 'Архивированные сессии',
      emptyArchivedTitle: 'Ничего не архивировано',
      emptyArchivedDesc: 'Архивируйте чат, чтобы скрыть его здесь.',
      unarchive: 'Разархивировать',
      deletePermanently: 'Удалить навсегда',
      restored: 'Восстановлено',
      autoArchiveTitle: 'Авто-архивация старых чатов',
      autoArchiveDesc:
        'Автоматически архивировать чаты, которые вы не открывали давно. Закрепленные чаты никогда не архивируются, и ничего не удаляется — архивированные чаты просто перемещаются сюда.',
      autoArchiveDaysLabel: 'Архивировать после',
      autoArchiveDaysUnit: 'дней неактивности',
      autoArchiveFailed: 'Не удалось обновить авто-архивацию',
      defaultDirTitle: 'Папка проекта по умолчанию',
      defaultDirDesc:
        'Новые сессии начинаются в этой папке, если вы не выберете другую. Оставьте не заданной, чтобы использовать домашнюю директорию.',
      change: 'Изменить',
      choose: 'Выбрать',
      clear: 'Очистить',
      notSet: 'Не задано',
      failedLoad: 'Архивированные сессии уиуаз аҳәыҩра',
      unarchiveFailed: 'Разархивирование уиуаз аҳәыҩра',
      deleteFailed: 'Удаление уиуаз аҳаҩра',
      updateDirFailed: 'Каталог по умолчанию уиуаз аҳәыҩра',
      clearDirFailed: 'Каталог по умолчанию уиуаз аҳәыҩра',
      archivedIntro:
        'Архив ацәажәарақәа аслайдбар аҟынтә иҽԥшуп, аха рҭаҩқәа зегьы ааныжьуп. Аслайдбар аҟны ацәажәара Ctrl/⌘-ақәлара архивра азы.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Безвозвратно удалить "${title}"? Это действие нельзя отменить.`,
      defaultDirUpdated: 'Иаҵанакуа апроект акаталог арҿыцхеит — аус ахь аҵара азы ацәажәара ҿыц (Ctrl/⌘+N) алагала',
      defaultsTo: label => `По умолчанию ${label}.`
    },
    toolsets: {
      openamerAuthDoneTitle: 'OpenAmer Portal аҳәыҧхьаҟы',
      openamerAuthDoneMessage: 'Уара хәаҧшара бэкенд-хәацәа иҳапҩны.',
      openamerAuthFailed: 'OpenAmer Portal аҳәаҧҩра аҧҩра',
      noApiKeyRequired: 'API ключ ариҭоуп.',
      postSetupInstalledHint: 'Аҳәыҧхьаҟы. Аҧҩра ахцәа иҳаҧш ари аҧҩра аҧха.',
      postSetupRun: 'Аҧҩра ахцәа',
      postSetupRerun: 'Аҧҩра ахцәа аҧҩра',
      postSetupInstalled: 'Аҳәыҧхьаҟы',
      postSetupRunning: 'Аҳәыҧхьаҟы…',
      postSetupStarting: 'Аҧҩра…',
      postSetupCompleteTitle: 'Ахцәа аҧҩра',
      postSetupErrorTitle: 'Ахцәа аҧҩра аҧҳаҧҳаҧра',
      webCapabilityUnset: 'аҳәыҧхьаҟы ари',
      webUseForSearch: 'Аҧҳаҧҳара аҧҳаҧҳа',
      webUseForExtract: 'Аҧҳаҧҳара аҧҳаҧҳа',
      webUsedForSearch: 'Аҧҳаҧҳара бэкенд',
      webUsedForExtract: 'Аҧҳаҧҳара бэкенд',
      loadingModels: 'Модель каталог загрузка...',
      modelSectionTitle: 'Модель',
      modelInUse: 'Аҧҳаҧҳара',
      loadingConfig: 'Конфигурация аҳәыҩра',
      savedTitle: 'Акәыла аҳәыҩра',
      removedTitle: 'Акәыла аҳаҩра',
      set: 'Аҳәыҩра',
      notSet: 'Уиуаз аҳәыҩра',
      selectedTitle: 'Провайдер аҳәыҩра',
      failedLoad: 'Инструмент конфигурация уиуаз аҳәыҩра',
      noProviderOptions: 'Аҧшра ахыҧра провайдер опции уиуаз — аҳәыҩра, аҳәыҩра с вашей текущей настройкой.',
      noProviders: 'Аҧшра ахыҧра доступных провайдеров уиуаз.',
      ready: 'Аҳәыҩра',
      needsSignIn: 'Вход аҳәыҩра',
      needsSetup: 'Настройка аҳәыҩра',
      openamerIncluded: 'OpenAmer подписка аҳәыҩра — OpenAmer Portal аҳәыҩра активация.',
      openamerAuthNeededTitle: 'OpenAmer Portal аҳәыҩра',
      openamerAuthSignIn: 'Аҳәыҩра',
      modelDefault: 'анынҭэк',
      modelInactiveHint: 'Уара а-backend иуаӡҩа иҳапҵра, и-модел аҧшҩра.',
      modelSelectedTitle: 'Модел иуаӡҩра',
      terminalBackend: {
        sectionTitle: 'Иҳаҧсраа backend',
        loading: 'Иҳаҧсраа backend-ҳа аҧсҩыра…',
        failedLoad: 'Терминал backend-ҳа аҧҳаҧҵра аҧсмыс',
        ready: 'Аҧсҩы',
        needsSetup: 'Аиҿкаара аҭахуп',
        unavailable: 'Иауам',
        inUse: 'Ихархәоуп',
        selectedTitle: 'Бэкенд иалкаауп',
        selectedMessage: backend =>
          `Атерминал адҵақәа уажәшьҭа ${backend} ала аус руеит. Иҿыцу асеансқәа рахь иаҵаарԥшхоит.`,
        failedSelect: backend => `${backend} алхра залымшахеит`,
        needsSetupHint: 'Абри абэкенд иахьатәи иалкаара улшоит — аиҿкаара ахьыршәа акомандақәа аҭахымхоит.'
      },
      savedMessage: key => `${key} обновлен.`,
      removedMessage: key => `${key} удален.`,
      failedSave: key => `Ошибка сохранения ${key}`,
      failedRemove: key => `Ошибка удаления ${key}`,
      failedReveal: key => `Ошибка открытия ${key}`,
      removeConfirm: key => `Удалить ${key} из .env?`,
      selectedMessage: provider => `${provider} теперь активен.`,
      failedSelect: provider => `Ошибка выбора ${provider}`,
      openamerAuthNeededMessage: provider => `${provider} еиҭаҳуп, аха OpenAmer апортал аҿы унеиаанӡа активла иҟалом.`,
      postSetupHint: step =>
        `Ари асервертә хәҭа заа иҟаҵатәу ашьақәыргылара аҭахуп (${step}). Ари акомпиутер аҟны аус ауеит — минуҭқәак аҭаххар алшоит.`,
      postSetupCompleteMessage: step => `${step} шьақәыргылоуп.`,
      postSetupErrorMessage: step => `Игәарҭ ${step} ажурнал.`,
      postSetupFailed: step => `${step} ашьақәыргылара аус арура залымшахеит`,
      webSearchActive: backend => `Аԥшаара: ${backend}`,
      webExtractActive: backend => `Аҭыгара: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} уажәшьҭа авеб ${capability} аус адырулоит.`,
      failedSelectCapability: provider => `${provider} ашьақәыргылара залымшахеит`,
      modelCount: count => `${count} амодель${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} асессиа ҿыциақәа рахь ахархәара аиуеит.`,
      failedSelectModel: model => `${model} алхра залымшахеит`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Свои конечные точки',
      delete: 'Удалить конечную точку',
      emptyTitle: 'Нет своих конечных точек',
      emptyDesc: 'Добавьте ниже конечную точку, совместимую с OpenAI.',
      providerId: 'ID провайдера',
      endpointUrl: 'URL конечной точки',
      defaultModel: 'Модель по умолчанию',
      apiKey: 'Ключ API',
      useForNewChats: 'Использовать для новых чатов',
      discover: 'Найти модели',
      newEndpoint: 'Аԥс анапх'
    },
    computerUse: {
      checking: 'Проверка статуса использования компьютера…',
      installHint: 'Установите серверную часть cua-driver ниже, чтобы управлять этой машиной.',
      screenRecording: 'Запись экрана',
      driverHealth: 'Состояние драйвера',
      ready: 'Использование компьютера готово. Попросите агента захватить приложение и пощёлкать по нему.'
    },
    uninstall: {
      dangerZone: 'Опасная зона',
      confirm: 'Подтвердите удаление',
      action: 'Удалить OpenAmer',
      guiTitle: 'Удалить только Chat GUI',
      guiDesc: 'Удалить это настольное приложение. Агент OpenAmer, ваши настройки и чаты сохранятся.',
      guiConsequence: 'настольный Chat GUI (это приложение и его данные)',
      liteTitle: 'Удалить GUI + агента, сохранить мои данные',
      liteDesc:
        'Удалить приложение и агента OpenAmer, но сохранить настройки, чаты и секреты для будущей переустановки.',
      liteConsequence: 'Chat GUI и агент OpenAmer (настройки, чаты и секреты сохраняются)',
      fullTitle: 'Удалить всё',
      fullDesc:
        'Удалить приложение, агента и все пользовательские данные — настройки, чаты, запланированные задачи, секреты, журналы.',
      fullConsequence: 'ВСЁ — Chat GUI, агент OpenAmer и все ваши настройки, чаты, секреты и журналы'
    },
    billingUi: {
      threshold: 'Порог',
      thresholdAria: 'Порог автопополнения',
      reloadTo: 'Пополнять до',
      reloadToAria: 'Сумма автопополнения (до какой пополнять)',
      turnOffQuestion: 'Отключить автопополнение?',
      turnOff: 'Отключить',
      disable: 'Отключить',
      openVerification: 'Верификациан ацәаҿыц',
      dismiss: 'Ацәаҿыц',
      waiting: 'Верификациан ассылҿыц...',
      verifyToContinue: 'Ацәаҿыц ацәаҿыц',
      openPortal: 'Портал ацәаҿыц',
      currentPlan: 'Ацәаҿыц аплан',
      scheduled: 'Ацәаҿыц',
      downgrade: 'Аплан ацәаҿыц',
      backToBilling: 'Биллинг ацәаҿыц',
      plans: 'Апланцәа',
      noPlans: 'Апланцәа ацәаҿыц',
      tryAgain: 'Ацәаҿыц'
    },
    memoryProvider: {
      loadFailed: error => `Памяриан ацәаҿыц ацәаҿыц: ${error}`,
      retry: 'Ацәаҿыц',
      loading: 'Памяриан ацәаҿыц ацәаҿыц...',
      settingsTitle: label => `${label} ацәаҿыц`,
      pillSet: label => `${label} ацәаҿыц`,
      pillUnset: label => `${label} ацәаҿыц`,
      fullConfig: 'Ацәаҿыц аконфигураци'
    }
  },
  desktop: {
    noClipboardImage: 'Клипборд дызэ изображение шъхьэ шIэ',
    clipboardPasteFailed: 'Клипборд дызэ къэхъ',
    dropFiles: 'Файлхэр дызэмыкI',
    handoff: {
      pickPlatform: 'Дызэкъалэ хэлэ',
      timedOut: 'ШIофIэм ира шъхьэ гъэт. `openamer gateway` псэуит?',
      success: platform => `${platform} иҳа аҧҳаҧыҧх°а. Аҧсра ахҧы иҳа аҧҳаҧыҧх°ара.`,
      systemNote: platform => `↻ ${platform} иҳа аҧҳаҧыҧх°а — аҧсра ахҧы иҳа аҧҳаҧыҧх°ара.`,
      failed: error => `Аҧҳаҧыҧх°а аҧҳаҧыҧх°а: ${error}`
    },
    audioReadFailed: 'Аудио иуаҟны иҳап уаҟны',
    sessionUnavailable: 'Сессия иуаҟны иҳап',
    createSessionFailed: 'Аҧсуа сессия иуаҟны иҳап',
    promptFailed: 'Промпт иуаҟны иҳап',
    providerCredentialRequired: 'Провайдер акреденциал уаҟны уи аҧсуа мессаге иуаҟны иҳап.',
    imageAttach: 'Аԥсра ашара',
    imageWriteFailed: 'Аԥсра дискы аҧхаҧш арита.',
    imageAttachFailed: 'Аԥсра ашара арита',
    attachImages: 'Аԥсра ашара',
    clipboard: 'Акылпакеи',
    branchNoText: 'Уара аԥсра на аԥсы аԥсра аԥсра.',
    branchFailed: 'Аԥсра аԥсраит.',
    deleteFailed: 'Аԥсра аԥсраит.',
    archived: 'Архивит.',
    archiveFailed: 'Архив аԥсраит.',
    cwdChangeFailed: 'Аԥсра аԥсра аԥсра аԥсраит.',
    cwdStagedTitle: 'Аԥсра аԥсра аԥсраит.',
    cwdStagedMessage: 'Аԥсра аԥсра аԥсра аԥсра cwd аԥсра аԥсра аԥсра.',
    modelSwitchFailed: 'Аԥсра аԥсра аԥсраит.',
    sessionExported: 'Аԥсра аԥсраит.',
    sessionExportFailed: 'Аԥсра аԥсра аԥсраит.',
    imageSaved: 'Аԥсра аԥсраит.',
    downloadStarted: 'Аԥсра аԥсраит.',
    restartToUseSaveImage: 'Аԥсра OpenAmer Desktop аԥсра Save Image.',
    restartToSaveImages: 'Аԥсра OpenAmer Desktop аԥсра аԥсра.',
    imageDownloadFailed: 'Аԥсра аԥсра аԥсраит.',
    openImage: 'Аԥсра аԥсра.',
    downloadImage: 'Аԥсра аԥсра.',
    savingImage: 'Аԥсра аԥсраа.',
    imagePreviewFailed: 'Аԥсра аԥсра аԥсраит.',
    emptySlashCommand: 'Иҭацәу slash-команда',
    desktopCommands: 'Адесктоп акомандақуа',
    skillCommandsAvailable: count => `${count} аҟазара адҵақәа ухы иаурхәар улшоит.`,
    warningLine: message => `Агәҽанҵара: ${message}`,
    yoloArmed: 'YOLO ари ачат азы ианыркылоуп',
    yoloOff: 'YOLO иаԥыхуп',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ари асеанс азы`,
    yoloTitle: 'Бзиа аԥшра',
    yoloToggleFailed: 'YOLO аҭакра ауам',
    profileStatus: current =>
      `Апрофил: ${current}. Аҧыҧх°а /profile <name> иҳа "Аҧшара сеанс" аԥшраҩра, ачата аҧшҧы апрофил иҳа.`,
    unknownProfile: 'Идыруам профиль',
    noProfileNamed: (target, available) => `Апрофил "${target}" арыз. Аҧшҧа: ${available}`,
    newChatsProfile: name => `Аҧшара ачата апрофил ${name} аҧыҧх°ат.`,
    setProfileFailed: 'Профиль аҭара ауам',
    sttDisabled: 'Ажьаҳәара-текст аԥыхуп аԥшьгарақуа рҿы.',
    stopFailed: 'Аанкылара ауам',
    regenerateFailed: 'Аҿыц аԥшара ауам',
    editFailed: 'Аредакциа азуам',
    resumeFailed: 'Ацҵара ауам',
    resumeStrandedTitle: 'Ари асессиа аҭагалара ауам',
    resumeStrandedBody:
      'Ари асессиа аимадара ауам, автоматикатә аԥышәқуа аанкылан. Гейтвей аусура иҵоу шьаҭа шәрыԥша, нас даҽаз аԥышә шәҭ.',
    resumeRetry: 'Даҽаз аԥышә',
    nothingToBranch: 'Аҿак аҭара ыҟам',
    branchNeedsChat: 'Аҿак аҭара аԥхьа ачат ааԥштәуп ма ацҵатәуп.',
    sessionBusy: 'Асессиа аусуралоуп',
    branchStopCurrent: 'Ари ачат аҿак аҭара аԥхьа аҵаҩра аанкыла.',
    branchTitle: n => `Аҧсуа: Афилиал #${n}`
  },
  errors: {
    genericFailure: 'ЦIыхьэ шъхьэ',
    boundaryTitle: 'Интерфейс дызэ цIыхьэ шъхьэ',
    boundaryDesc: 'Анӏа дызэ ишъхьэкIэ хэпкъыру. Чатхэр ва настройкэхэр шъхьэ гъэплъы.',
    reloadWindow: 'Окно дызэ зеиУеит',
    openLogs: 'Журналхэр дызэмыкI'
  },
  ui: {
    search: {
      clear: 'Изгъэрыхьэ дызэ щIэ'
    },
    pagination: {
      label: 'Страницахэр',
      previous: 'Къэдгъу',
      previousAria: 'Къэдгъу страница дызэкIэ',
      next: 'Дызэгъу',
      nextAria: 'Дызэгъу страница дызэкIэ'
    },
    sidebar: {
      title: 'Аплъэпкъ',
      description: 'Мобильнӏ аплъэпкъыр кIаза.',
      toggle: 'Аплъэпкъыр хэмыкI'
    }
  },
  skills: {
    refreshing: 'Аԥсны аҳәаҧшра',
    loading: 'Аҳәаҧшра аҧхаҭра...',
    noSkillsTitle: 'Аԥсны аҧш дзара',
    noSkillsDesc: 'Ҳара зыбжьы ахыҧра жеи аԥсы ахыҧра.',
    noToolsetsTitle: 'Аҧшҭа аҧш дзара',
    noToolsetsDesc: 'Ҳара зыбжьы ахыҧра.',
    noDescription: 'Аҧсҭа дзара.',
    configured: 'Аҧхәаҧшра',
    needsKeys: 'Аҟны аҧшҭра',
    visionModelHint: 'Видение аҧхаҭҵа уара аҧхәаҧшра — аҧсҭа аҧш аҧхаҭҵа уиҳаҭ, уиҳаҭ дзара.',
    visionModelLink: 'Видение аҧш ахыҧра Аҧхәаҧшра → Аҧшҭа',
    skillsLoadFailed: 'Аԥсны аҧхаҭҵа дзара',
    toolsetsRefreshFailed: 'Аҧшҭа аҧхәаҧшра дзара',
    skillEnabled: 'Аԥсны аҧхаҭҵа',
    skillDisabled: 'Аԥсны аҧхаҭҵа дзара',
    toolsetEnabled: 'Аҧшҭа аҧхаҭҵа',
    toolsetDisabled: 'Аҧшҭа аҧхаҭҵа дзара',
    sortMostUsed: 'Аҧхаҭҵа аҧш',
    sortAlpha: 'А–Ԥ',
    sortMostUsedDesc: '↓ Аҧхаҭҵа аҧш',
    sortLeastUsedAsc: '↑ Амшын аиԥшра',
    enableAll: 'Хҧы аҳаҧшара',
    disableAll: 'Хҧы аҳаҧшраҩра',
    disableUnused: 'Аиԥшра аҳаҧшраҩра',
    bulkNoChange: 'Аҳәыҩсы аԥсуа.',
    provenance: {
      agent: 'Аԥсҩа',
      bundled: 'Аҳаҧҳара',
      hub: 'Хаб'
    },
    changesApplyNewSessions: 'Аҳаҧҳаҩра аҧхаҭ ахәыҩс сессиеҭа.',
    skillUpdated: 'Умцҩа аҳаҧҳаҩра',
    edit: 'Аҳаҧҳара',
    archive: 'Архив',
    skillArchivedTitle: 'Умцҩа архиваҭ',
    skillArchivedMessage: 'Аҳаҧшра аҧҳаҧс openamer curator restore.',
    hub: {
      searchPlaceholder: 'Умцҩа хаб аҳаҭҩра',
      search: 'Аҳаҭҩра',
      searching: 'Аҳаҭҩра...',
      connectingHubs: 'Умцҩа хабҭа аҧҳаҧс...',
      connectedHubs: 'Аҧҳаҧс хабҭа:',
      featured: 'Аҳаҧҳаҩра умцҩаҭа',
      landingHint: 'Хаб-ы ашәара установочный skills-ы (официальный индекс, GitHub, community)',
      noResults: 'Хаб-ы установочный skills-ы ашәыҧхьаҧхьык.',
      installed: 'Аҳаҧшра',
      install: 'Аҳаҧшра',
      installing: 'Аҳаҧшраа...',
      uninstall: 'Аҧшра',
      uninstalling: 'Аҧшраа...',
      updateAll: 'Аҳаҧшра-ы ахәыҧшра',
      updating: 'Ахәыҧшраа...',
      preview: 'Аҧсхара',
      scan: 'Асканира',
      scanning: 'Асканираа...',
      close: 'Аҧхәа',
      files: 'Афайл-ы',
      noReadme: 'Уи skill SKILL.md аҧсхара аҧхьаҧхьык.',
      trust: {
        builtin: 'Атәыҧхьа',
        trusted: 'Аҳаҧсҧа',
        community: 'Аҳара'
      },
      verdictSafe: 'Аҧсҧа',
      verdictCaution: 'Ахәаҧшра',
      verdictDangerous: 'Ахаҧсыра',
      policyAllow: 'Инсталлара аԥшра',
      policyAsk: 'Аҳаҧсыра инсталлара иҳаҧсыра',
      policyBlock: 'Инсталлара аԥшра политика',
      noFindings: 'Аҳаҧсыра аҳаҧсыра аԥшра',
      updateStarted: 'Аҳаҧсыра инсталлара скиллара...',
      actionFailed: 'Скилл акция аҳаҧсыра',
      actionLog: 'Акция лог',
      loadFailed: 'Скилл хаб аҳаҧсыра загрузить',
      previewFailed: 'Скилл превью аҳаҧсыра',
      scanFailed: 'Аҳаҧсыра скан аҳаҧсыра',
      searchFailed: 'Хаб аҳаҧсыра аҳаҧсыра',
      resultCount: (count, ms) => `${count} алҵшәа${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Аԥкраамҭа нҵәеит: ${sources}`,
      findings: count => `${count} аԥшаамҭа${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ашьақәыргылара...`,
      uninstallStarted: name => `${name} аныхра...`
    },
    tabSkills: 'Аҟазарақәа',
    tabToolsets: 'Амаҵурақәа',
    tabMcp: 'MCP',
    tabHub: 'Hub ахь ахәаԥшра',
    all: 'Зегьы',
    searchSkills: 'Аҟазарақәа аԥшаара...',
    searchToolsets: 'Амаҵурақәа аԥшаара...',
    refresh: 'Аҟазарақәа арҿыцра',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} амаругақәа реизгақәа аҿакуп`,
    configureToolset: label => `${label} аиҭакра`,
    toggleToolset: label => `${label} амыругақәа реизга аҿакра/аҿыхра`,
    appliesToNewSessions: name => `${name} асессиа ҿыциақәа рахь ахархәара аиуеит.`,
    failedToUpdate: name => `${name} арҿыцра залымшеит`,
    bulkUpdated: count => `Асеансиақәа ҽыцқәа рзы ${count} ${count === 1 ? 'item' : 'items'} арҿыцуп.`,
    usageCount: count => `Иархәоуп ${count}×`,
    emptyNoneFound: noun => `${noun} ԥшаам`,
    emptyNothingMatches: query => `«${query}» иақәшәо акгьы ыҟаӡам.`,
    emptyNoneAvailable: noun => `${noun} макьана иҟам.`,
    tabPlugins: 'Шәырақәа',
    searchPlugins: 'Ашәырақәа ышәра...',
    pluginsCount: n => `${n} шәырақәа`,
    pluginsEmptyTitle: 'Шәырақәа ымшәы',
    pluginsEmptyDesc: 'Анахь Git-архиве ышәра оуп — агентә шәырақәа ымшәы ышәра ышәра ышәра ышәра',
    pluginsNoMatch: 'Ашәыра ышәра ышәра',
    pluginsLoadFailed: 'Ашәырақәа ышәра ышәра',
    pluginsInstall: 'Ашәыра',
    pluginsInstallOk: name => `Плагин "${name}" установлен`,
    pluginsInstallFailed: 'Установка не удалась',
    pluginsInstallPlaceholder: 'владелец/репозиторий или https://github.com/owner/repo',
    pluginsRescan: 'Пересканировать',
    pluginsRescanFailed: 'Пересканирование не удалось',
    pluginsStatusDisabled: 'отключено',
    pluginsStatusEnabled: 'включено',
    pluginsSearchFailed: 'Поиск GitHub не удался',
    pluginsDiscoverAction: query => `Искать в GitHub "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} репозитории помеченные openamer-plugin для "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Ничего не найдено на GitHub для "${query}" — поиск находит только репозитории с темой openamer-plugin, а неавторизованный поиск GitHub ограничен по скорости. Установите точный owner/repo выше вместо этого.`,
    pluginsStatusInactive: 'неактивен',
    pluginsToggleFailed: 'Аплагин астатус аҧсахра алымшам'
  },
  starmap: {
    loadFailed: 'Амшын ахыҧхьара аҧсра уиҳауеи',
    loading: 'Аҧсра…',
    emptyTitle: 'Ахыҧхьара ари уиҳауеи',
    emptyDesc: 'OpenAmer уара унҩы лҩыжьы да амшын аҧсра, уара унды хьаҧы.',
    share: 'Ахыҧхьара аҳаҧҩра',
    shareHint:
      'Код аҳаҧҩра унды ахыҧхьара аҳаҧҩра, ё аҧсра аҳаҧҩра. Уара ахыҧхьара аҧсра, уиҳауеи унҩы амшын ё лҩыжьы.',
    shareTitle: 'Аҧсра / аҳаҧҩра ахыҧхьара',
    sharePlaceholder: 'Ахыҧхьара код аҧсра…',
    copy: 'Ахыҧхьара код аҳаҧҩра',
    copied: 'Аҳаҧҩра!',
    importMap: 'Ахыҧхьара аҧсра',
    importBtn: 'Аҧсра',
    importEmpty: 'Ахыҧхьара код аҧсра унды иҧсра.',
    importedBadge: 'аҧсра ахыҧхьара',
    resetToMine: 'Сара ахыҧхьара ахыҧҩра',
    title: 'Аҳаҧсыра граф',
    close: 'Аҳаҧсыра аҳаҧсыра граф',
    refresh: 'Аҳаҧсыра',
    memory: 'Аҳаҧсыра',
    filterAll: 'Аҳаҧсыра',
    filterUsed: 'Аҳаҧсыра',
    filterLearned: 'Аҳаҧсыра',
    viewGraph: 'Граф',
    subtitle: (nodes, clusters) => `${nodes} аҟазара ${clusters} акатегориа рыҟны`,
    importSuccess: nodes => `Карта ҭагалоуп: ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`
  },
  agents: {
    close: 'Агентҳа аҧҳаҧҩра',
    title: 'Аҧсра аҧха',
    subtitle: 'Аҧсра субагентҳа акҩысра аҧсра аҧха.',
    emptyTitle: 'Аҧсра субагентҳа ари',
    emptyDesc: 'Аҧха алаҧҩра аҧсра, алаҧҩра агентҳа унҩы акҩысра хьаҧы.',
    running: 'Аҳәаҧшара',
    failed: 'Аҵаара',
    done: 'Аҳәаҵра',
    streaming: 'Аҳаҧшара',
    files: 'Афайлҭа',
    ageNow: 'Аҩны',
    moreFiles: count => `Иҵегьы +${count} фаил`,
    delegation: index => `Аус рыдҵара ${index}`,
    workers: count => `${count} усзуҩы`,
    workersActive: count => `${count} аус руеит`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} аус руеит`,
    failedCount: count => `${count} рыманшәаламаӡеит`,
    toolsCount: count => `${count} мыруга`,
    filesCount: count => `${count} файлҭа`,
    updatedAgo: age => `аҳаҧшара ${age}`,
    ageSeconds: seconds => `${seconds} сҩыҧхьа`,
    ageMinutes: minutes => `${minutes} мҩыҧхьа`,
    ageHours: hours => `${hours} сҩаҧхьа`,
    ageDays: days => `${days} дҩыҧхьа`,
    durationSeconds: seconds => `${seconds} с`,
    durationMinutes: (minutes, seconds) => `${minutes} м ${seconds} с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Командный центр ахәыҵра',
    paletteTitle: 'Акомандный палитра',
    back: 'Аҳаҧсы',
    searchPlaceholder: 'Аҳәаҧшра сессиҭа, видҭа, акцияҭа',
    goTo: 'Аҳәаҧс',
    goToSession: 'Сессиа аҳәаҧс',
    branches: 'Бранчҭа',
    commands: 'Командҭа',
    commandCenter: 'Командный Центр',
    appearance: 'Аҳара',
    settings: 'Настройкаҭа',
    changeTheme: 'Тема аҳәаҧсра',
    changeColorMode: 'Цвет режим аҳәаҧсра…',
    pets: {
      title: 'Аҳамаҭа',
      placeholder: 'Аԥсны ахәыҩра…',
      loading: 'Апетдекс галерея аҳәаҧшара…',
      error: 'Апетдекс галерея аҳәаҧш ари аҧшәы.',
      staleBackend: 'OpenAmer аҳаҧхьаҧш, ахәыҩра аҧҳаҧс — бэкенд ахәаҧҳара иҳаҧҳаҧс.',
      empty: 'Аҳәыҩра аҧҳаҧс.',
      turnOff: 'Аҧҳаҧш',
      turnOn: 'Аҧҳаҧҳаҧш',
      installed: 'Аҳәаҧҳаҧш',
      generatedTag: 'Аҳаҧҳаҧш',
      adoptFailed: 'Уи ахәы аҧҳаҧс ари аҧшәы.',
      toggleFailed: 'Ахәы аҧҳаҧш ари аҧшәы.',
      noneAvailable: 'Ахәыҩра аҧҳаҧс — аҧҳаҧш аҧҳаҧс аҳәаҧҳаҧш.'
    },
    generatePet: {
      title: 'Ахәы аҳаҧҳаҧш',
      placeholder: 'Ахәы аҧҳаҧш, аҳаҧҳаҧш аҧҳаҧс…',
      promptHint: 'Аҧҳаҧш аҧҳаҧс, аҧҳаҧш Enter аҧҳаҧш, аҧҳаҧш аҧҳаҧш.',
      readyHint: 'Enter аҧҳаҧш, уи аҧҳаҧш аҧҳаҧш аҧҳаҧш.',
      generate: 'Аҳаҧҳаҧш',
      generating: 'Аҳаҧҳаҧшара…',
      retry: 'Аҧҳаҧш',
      hatch: 'Аҧҳаҧш',
      spawning: 'Аҳәаҩра…',
      hatching: 'Аҧсра аԥсыҳа…',
      hatchingSub: 'Аҳәаҩра иҳаҧхьа…',
      hatched: 'Аҧсра!',
      hatchComposing: 'Аҳәаҩра иҳаҧш…',
      hatchSaving: 'Уҩаҟы иҳаҧхьа…',
      namePlaceholder: 'Аԥсыҳа аҳәыҩра',
      staleBackend: 'OpenAmer аҳәаҩра аԥсыҳа аҳәаҩра.',
      backgroundHint: 'Уара уиҳаҧш — OpenAmer уҳәаҩра уиҳаҧхьа.',
      slowProviderHint: 'Аҧхьа аҧхьаҩыҟаҩы минут иҳаҧхьа.',
      remix: 'Аҳәаҩра',
      remixConfirmTitle: 'Аҳәаҩра аҧсра аҧхьа?',
      remixConfirmBody: 'Аҧхьа аҳәаҩра аҧхьаҩыҟаҩы аҧсра аҧхьа аҧхьаҩыҟаҩы. Аҧхьа аҧхьаҩыҟаҩы минут иҳаҧхьа.',
      genericError: 'Аҳәаҩра аҧхьаҩыҟаҩы — уара уиҳаҧш иҳаҧхьа иҳаҧхьа аҧхьаҩыҟаҩы.',
      referenceImageTooLarge: 'Аҧсра аҧхьа аҧхьаҩыҟаҩы. Аҧхьа 16 MB иҳаҧхьа уиҳаҧш.',
      referenceImageInvalid: 'Аҧсра аҧхьа аҧхьаҩыҟаҩы аҧхьа. PNG, JPG, WebP, GIF уиҳаҧш.',
      adopt: 'Аҳәаҩра',
      startOver: 'Аҧхьаҩыҟаҩы аҧхьа',
      hatchRow: (_state, done, total) => `Аҧхаҭра фрейм ${done} иҳа ${total}…`
    },
    installTheme: {
      placeholder: 'VS Code Marketplace-ы ишәыҧ...',
      loading: 'Marketplace-ы ишәыҧ...',
      error: 'Marketplace-ы ахәыҧт.',
      empty: 'Аҳәаҧшара тема арыт.',
      install: 'Аҳаҧшара',
      installing: 'Аҳаҧшара...',
      installed: 'Аҳаҧшәа',
      title: 'Аҳәаҩра аҧсра…',
      pageTitle: 'Аҳәаҩра аҧсра',
      installs: count => `${count} аҧхакҭа`
    },
    settingsFields: 'Анастройка ахәаҧшара',
    mcpServers: 'MCP серверҭа',
    archivedChats: 'Архив ачатыҭа',
    sections: {
      maintenance: 'Ахәаҧшара',
      sessions: 'Сессиҭа',
      system: 'Система',
      usage: 'Аҧшәаҧшара'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, резервные копии, куратор, да память данныҭа',
      sessions: 'Сессиҭа ишәыҧ да уҧхаҧшара',
      system: 'Статус, логи, да система аҧшәаҧшара',
      usage: 'Токен, ахыҧ, да скилл активность акыҧс'
    },
    nav: {
      newChat: {
        title: 'Аҧру сессия',
        detail: 'Аҧру сессия аҧхәаҧшара'
      },
      settings: {
        title: 'Аԥсра',
        detail: 'OpenAmer аԥсра аҳаҧшра'
      },
      skills: {
        title: 'Аҳәыҧшра',
        detail: 'Аҳәыҧшра, аҧхаҭра, MCP асерверҭа'
      },
      messaging: {
        title: 'Аҧсуаара',
        detail: 'Telegram, Slack, Discord аҧшара аҧхҭра, итҭаа'
      },
      artifacts: {
        title: 'Артефактҭа',
        detail: 'Аҧшәаҵра аҧҳацәаҭра'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессиҭа панел',
        detail: 'Аҧҳаҭра, аҧҳәаҭра, сессиҭа аԥсра'
      },
      system: {
        title: 'Аҳәаҧшра панел',
        detail: 'Шлюз статус, логҭа, аҧҳаҧшра/аҧҳаҧхҭра'
      },
      usage: {
        title: 'Аҧҳаҧшра панел',
        detail: 'Токен, аҧшәаҵра, аҳәыҧшра аҧҳаҧшра'
      }
    },
    providerNavigate: 'Аҧҳаҭра',
    providerSessions: 'Сессиҭа',
    refresh: 'Аҧҳаҧшра',
    refreshing: 'Аҧҳаҧшра...',
    noResults: 'Уиҳаҭра аҧҳацәаҭра аҧҳәыҟҭа.',
    pinSession: 'Сессиа аҧҳәаҭра',
    unpinSession: 'Асессие иҳапынра',
    exportSession: 'Асессие экспортра',
    deleteSession: 'Асессие аҳаҵра',
    noSessions: 'Асессиехэу ари дзара.',
    gatewayRunning: 'Амасседжира гейтвей иархын',
    gatewayStopped: 'Амасседжира гейтвей иҳаҵын',
    restartGateway: 'Гейтвей иҳапынра',
    gatewayRestartFailed: 'Гейтвей иҳапынра аҵны дзара.',
    updateOpenAmer: 'OpenAmer иҳапынра',
    actionRunning: 'иархын',
    actionDone: 'аҵара',
    actionFailed: 'аҵны дзара',
    actionStartedWaiting: 'Аҳәа иҳапын, статус иуаҩы...',
    loadingStatus: 'Статус иуаҩы...',
    recentLogs: 'Аҳ°аҧша логҳэ',
    noLogs: 'Логҳэу ари дзара иуаҩы.',
    statSessions: 'Асессиехэ',
    statApiCalls: 'API аҳәаҳэ',
    statTokens: 'Токенҳэ аҧха/аҳа',
    statCost: 'Апредметный ахыҧ',
    maintenance: {
      debugShare: 'Аԥсны аҳәаҩра',
      debugShareDesc: 'Аҳаҧы аҧхаҧш + аҧхаҧш, аҳәаҩра сҭара (6 сҭа иҳаҧы)',
      debugShareRunning: 'Аҳаҧы аԥсны аҧхаҧш...',
      debugShareLinks: 'Аҳәаҩра сҭара',
      debugShareFailed: 'Аԥсны аҳәаҩра аҧҳаҧы',
      copyLink: 'Сҭара аҧҳаҧы',
      linkCopied: 'Сҭара аҧҳаҧыҟьа',
      curator: 'Аҧшҭа аҧхаҧш',
      curatorDesc: 'Аҧхаҧш аҧшҭа аҧҳаҧы аҧшҭа аҧхаҧш',
      curatorPaused: 'Аҧҳаҧыҟьа',
      curatorActive: 'Аҧшҭаҟьа',
      curatorDisabled: 'Аҧҳаҧыҟьа',
      curatorNeverRan: 'Аҧҳаҧы аҧҳаҧы',
      pause: 'Аҧҳаҧы',
      resume: 'Аҧшҭаҟьа',
      runNow: 'Аҧҳаҧы аҧҳаҧы',
      memoryData: 'Аҧхаҧш аҧхаҧш',
      memoryDataDesc: 'Аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш',
      builtinMemory: 'Аҧхаҧш',
      memoryFile: 'Аҧшҭа аҧхаҧш (MEMORY.md)',
      runOps: 'Диагностика',
      doctor: 'Доктор зараҳәаара',
      doctorDesc: 'Аҧсра, конфиг, аҧшәаҧшра аҧҳаҧсра',
      securityAudit: 'Аҧсҧа аудт',
      securityAuditDesc: 'Конфиг да навыкҳа арискован настройкаҳа сканирование',
      backup: 'Бэкап акҵаҳәаара',
      backupDesc: 'Конфиг, аҧсҧааҧшра, навыкҳа да сессиҳа зип',
      userFile: 'Аузааҩны профиль (USER.md)',
      empty: 'Аҧшара',
      resetMemory: 'Ахәаҧшра ахәыҩра',
      resetUser: 'Профиль ахәыҩра',
      resetAll: 'Хьҧа ахәыҩра',
      resetFailed: 'Ахәаҧшра ахәыҩра аҧхьаҵра',
      running: 'Аҧсраит...',
      viewLog: 'Аҧсра лог',
      curatorLastRun: when => `Аҧшара аҧхакҭа ${when}`,
      memoryProvider: name => `Аҧрҭа аҧхаҭра: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Аҧхьа ${target}? Ари аҧхьара мҳу.`,
      resetDone: files => `Аҧхьаҭ ${files}.`,
      actionStarted: name => `${name} аҧхакҭ — лог аҧхьаҭ...`,
      actionFailed: name => `${name} аҧхакҭ мҳу`
    },
    loadingUsage: 'Иҳаҧшара зараҳәаара...',
    retry: 'Аҳаҧшара',
    dailyTokens: 'Аҳәаҧсы токенҳа',
    input: 'Аҳаҧшра',
    output: 'Аҳаҧшраҭ',
    noDailyActivity: 'Аҳәаҧсы аҳаҧшара аҧсҧа.',
    topModels: 'Аҧҳаҧсы моделиҳа',
    noModelUsage: 'Модель иҳаҧшара акҵа аҧсҧа.',
    topSkills: 'Аҧҳаҧсы навыкҳа',
    noSkillActivity: 'Навык иҳаҧшара акҵа аҧсҧа.',
    logFile: 'Лог файл',
    logLevel: 'Аҧсра',
    logSearchPlaceholder: 'Лог аԥсуаҳа фьылара...',
    startInBranch: branch => `Аҧсра аҧхьа ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Аҧрҭа сессияҭа ${count}`,
    days: count => `${count} д`,
    actualCost: cost => `аҧшра ${cost}`,
    noUsage: period => `Аҧхакҭа мҳу ${period} дҩыла.`,
    actions: count => `${count} аҧхакҭа`
  },
  messaging: {
    unknown: 'Ауаҩны',
    hintPendingRestart: 'Ашәаҩра шлюз астатус бар-ы иҳаҵра, аҧсхара аҧхьара.',
    hintGatewayStopped: 'Аҧҳаҩра шлюз астатус бар-ы иҳаҵра, аҧҳаҧсра.',
    credentialsSet: 'Акредитациа аҧхьаҵра',
    needsSetup: 'Анастройка аҧшәы',
    gatewayStopped: 'Амассаж шлюз аҧсҳаҩра',
    getCredentials: 'Акредитациа аҳәаҩра',
    openSetupGuide: 'Анастройка гид аҧҳаҩра',
    required: 'Аҧсҳаҵра',
    recommended: 'Арекомендациа',
    noTokenNeeded: 'Ауаҩны платформа токен аҧсҳаҵра ари. Аҧсҳаҵра гид аҧҳаҩра, аҧсҳаҵра аҧҳаҧсра.',
    enabled: 'Аҧҳаҧсра',
    disabled: 'Аҧсҳаҧсра',
    unsavedChanges: 'Аҧсхара аҧхьаҵра аҧсҳаҵра',
    saving: 'Аҧхьаҵра...',
    saveChanges: 'Аҧхьаҵра аҧхьаҵра',
    saved: 'Аҧхьаҵра',
    replaceValue: 'Аҧсхара аҧхьаҵра аҧҳаҧсра',
    openDocs: 'Адокумент аҧҳаҩра',
    restartToApply: 'Ауаҩны аҧхьаҵра аҧҳаҧсра шлюз аҧҳаҩра иҳаҵра.',
    search: 'Мессенджер аҧҳаҧшра...',
    loading: 'Мессенджер платформаҳа аҧҳаҧшраит...',
    loadFailed: 'Мессенджер платформаҳа аҧҳаҧшра аҧхьаҵра',
    states: {
      connected: 'Аҧҳаҧшраит',
      connecting: 'Аҧҳаҧшраит...',
      disabled: 'Аҧҳаҧшра аҧш',
      fatal: 'Аҧхьаҵра',
      gateway_stopped: 'Мессенджер шлюз аҧсра аҧхьаҵра',
      not_configured: 'Аҧҳаҧшра иҳаҧшра',
      pending_restart: 'Перезапуск иҳаҧшра',
      retrying: 'Иҳаҧшраит...',
      startup_failed: 'Аҧҳаҧшра аҧсра аҧхьаҵра'
    },
    fieldCopy: {
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Аҧсуа iMessage ахраҧш аҳаҧсра',
        help: 'Иҳаҧсы, BlueBubbles ахраҧш иҳаҧсра.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Аҧсуа Mattermost ахраҧш аҳаҧсра'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Аҧхьара канал'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Аҧсуа QQ ахраҧш аҳаҧсра'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ аҧхьара канал',
        help: 'Аҧсра канал иҳаҧс агрупп cron аҧсра иҳа.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ аҧхьара канал аҧсра'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack бот токен',
        help: 'Аҧсра бот токен OAuth & Permissions-иҳа уара Slack апп иҳаҧсра.',
        placeholder: 'Slack бот токен аҧсра'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack апп токен',
        help: 'Аҧсра апп-уровень токен Socket Mode-иҳа иҳаҧсра.',
        placeholder: 'Slack апп токен аҧсра'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Аҧсра Slack ахраҧш IDs',
        help: 'Аҧсра. Запятая-разделенный Slack ахраҧш IDs.'
      },
      MATTERMOST_URL: {
        label: 'Сервер URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Бот токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Аҧсра ахраҧш IDs',
        help: 'Иԥашьауп. Mattermost ахархәаҩцәа рID, азапԥхьала еибаркыуп.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'Бот токен',
        help: '@BotFather ила бот акҭа, иҳаы токен аҧсҭа.',
        placeholder: 'Telegram бот токен аҧсҭа'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Telegram аҳаҧсуҭа ID-ҭа',
        help: 'Рекомендуется. @userinfobot-иҳаы зарла ID-ҭа. Ари аҧҳаҭыԥсырра, хьаҭы бот DM аҧсҭа.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Аҧсны хьаҭы сетьҭа, иҳа Telegram аҧҳаҭыԥсырра.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Бот токен',
        help: 'Discord Developer Portal-ы приложение акҭа, бот аҧҳаҭа, токен аҧсҭа.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord аҳаҧсуҭа ID-ҭа',
        help: 'Рекомендуется. Запятаҭа аҧҳаҭыԥсырра Discord ID-ҭа.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Аҧсҭа стиль',
        help: 'Ыҳа, хьаҭы, или аҧҳаҭыԥсырра.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Хьаҭы Discord аҳаҧсуҭа аҧҳаҭа',
        help: 'Аҧсны разработка. Истинный иҳа, хьаҭы бот DM аҧсҭа allowlist-ыҭы.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Аҧсра канал ID',
        help: 'Канал, иҳа бот проактивные сообщения аҧсҭа (cron вывод, напоминания).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Аҧсра канал имя',
        help: 'Аҧсҭа имя аҧсра канал логҭа и статус аҧсҭа.'
      },
      MATRIX_ALLOWED_USERS: {
        help: 'Рекомендуа. @user:server форматта, аԥсуаара идентификаторҳәа, аԥшәыҟа рҩыԥа.',
        label: 'Иауроуп Matrix ахархәаҩцәа рID'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal моста URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Аработа signal-cli REST моста URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Ателефон номера',
        help: 'Ара номера, аԥсуаара signal-cli моста рҳәаҟа.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Аразрешен Signal аԥсуааҳәа',
        help: 'Рекомендуа. Signal идентификаторҳәа, аԥшәыҟа рҩыԥа.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp моста аҳаҭа',
        help: 'Аунара ахәыҟа ахәаҧра аԥшәаҟа. Аҳаҧшара, ахәаҧш аԥсҳа ари аԥшәа.'
      },
      WHATSAPP_MODE: {
        label: 'Мост аҧсра'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Аразрешен WhatsApp аԥсуааҳәа',
        help: 'Рекомендуа. Ателефон номераҳәа иҳа WhatsApp идентификаторҳәа, аԥшәыҟа рҩыԥа.'
      },
      MATRIX_HOMESERVER: {
        label: 'Аҩнысервер URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Ақәшара токен'
      },
      MATRIX_USER_ID: {
        label: 'Бот ахархәаҩ иID',
        placeholder: '@openamer:example.org'
      }
    },
    restartToReconnect: 'Аҩны креденциалҭа гәыла шлюз аҧхаҭа иҳаҧсырра.',
    advanced: count => `Аҧсрааҧш (${count})`,
    clearField: key => `Аҧхьа ${key}`,
    enableAria: name => `Аҧхакҭ ${name}`,
    disableAria: name => `Аҧхакҭ мҳу ${name}`,
    platformEnabled: name => `${name} аҧхакҭ`,
    platformDisabled: name => `${name} аҧхакҭ мҳу`,
    setupSaved: name => `${name} аҧхакҭ аҧхьаҭ`,
    keyCleared: key => `${key} аҧхьаҭ`,
    setupUpdated: name => `${name} аҧхакҭ аҳаҧшара.`,
    failedUpdate: name => `Аҳаҧшара мҳу ${name}`,
    failedSave: name => `Аҧхьаҭ мҳу ${name}`,
    failedClear: key => `Аҧхьа мҳу ${key}`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Ауеиҳа вебхук...',
    loading: 'Аҳәыҧшара вебхук...',
    loadFailed: 'Вебхук аҳәыҧшара аҧсҵара',
    hint: 'Абонемент аҧсҵаҩҵа хот-релоад иҳаҧш аҧхаҧш иҳаҧш. Аҧсхара абонемент ахәыҧшара аҧхьара.',
    empty: 'Вебхук абонемент арыҧхьаҧш.',
    disabledTitle: 'Вебхук аҧхьара аҧсхара',
    disabledBody:
      'Вебхук ары шәы шлюз платформа. Аҧсхара аҧш аҧхьара HTTP иҳаҧш; чат канал ахәа иҳаҧш абонемент иҳаҧш Telegram, Discord, Slack, аиҳа канал.',
    enable: 'Аҧсхара вебхук',
    enabling: 'Аҧсхара...',
    enableRow: 'Аҧсхара',
    disableRow: 'Аҧсхара',
    delete: 'Аҧсхара',
    deleting: 'Аҧсхара...',
    deleted: 'Вебхук аҧсхара',
    deleteTitle: 'Аҧсхара вебхук',
    deleteDescPrefix: 'Ары ахәаҧш аҧсхара',
    deleteDescSuffix: '. Ары аҧсхара аҧсҵара.',
    newSubscription: 'Аҧсхара абонемент',
    restarting: 'Шлюз аҧсхара...',
    restartNeeded: 'Вебхук аҧсхара, аиҳа шлюз аҧсхара аҧсхара аҧхьара аҧсхара.',
    restartGateway: 'Шлюз ашәыҳара',
    restartingGateway: 'Ашәыҳара...',
    enabledRestarting: 'Веб-хуки иҳаҧшара; шлюз ашәыҳара...',
    all: '(аҳаҧсы)',
    deliverOnly: 'Аҧхаҭра иҳаҧш',
    createdTitle: 'Аҳаҧсра аҧхаҭра',
    createdSecretHint: 'Аҧхь аҧхаҭ иҳаҧш, — аҧсҳа иҳаҧш иҳаҧш.',
    webhookUrl: 'Веб-хук URL',
    secretOnce: 'Аҧхь (иҳаҧш иҳаҧш)',
    done: 'Аҧхаҭра',
    fieldName: 'Анҳәы',
    fieldNamePlaceholder: 'наҩ. github-push',
    fieldDescription: 'Аҧсҳаҭра',
    fieldDescriptionPlaceholder: 'Уара уи веб-хук иҳаҧш (аҧсҳаҭра)',
    fieldEvents: 'Аҳаҧсраҭҳа',
    fieldEventsPlaceholder: 'Аҧхьаҭҳа иҳаҧш, аҳаҧсы иҳаҧш иҳаҧш',
    fieldSkills: 'Аҧсҳаҭраҭҳа',
    fieldSkillsPlaceholder: 'Аҧхьаҭҳа иҳаҧш аҧсҳаҭраҭҳа анҳәы (аҧсҳаҭра)',
    fieldDeliver: 'Аҧхаҭра иҳаҧш',
    fieldDeliverOnly: 'Аҧхаҭра payload иҳаҧш',
    fieldPrompt: 'Аԥсуа',
    fieldPromptPlaceholder: 'Агент аԥсуаара аԥшәаҟа, ахәаҧра вебхук аҳаҭара (аԥшәа иҳаҧш)',
    nameRequired: 'Аҳаҧы аԥшәа',
    create: 'Аҳаҭа',
    creating: 'Аҳаҭара...',
    created: 'Аҳаҭа',
    copy: 'Акопиа',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электронная почта',
      github_comment: 'Комментарий GitHub'
    },
    subscriptions: (count: number) => `Аҧхакҭа (${count})`,
    enabled: (name: string) => `Аҳәаҵара: "${name}"`,
    disabled: (name: string) => `Аҳәаҵара аҧха: "${name}"`,
    deleteFailed: (name: string) => `Аҧха аԥсырҭа "${name}"`,
    toggleFailed: (name: string) => `Аҧха ахҵаҭа "${name}"`,
    restartFailed: (detail: string) => `Шлюз ахҵаҭа аҧха ${detail}`,
    createFailed: (detail: string) => `Аҧха аҳаҵра: ${detail}`
  },
  profiles: {
    showAllProfiles: 'Аԥсуа апрофилҳа ашара',
    manageProfiles: 'Апрофилҳа аупаҩра…',
    color: 'Ацвет…',
    autoColor: 'Автомат',
    noProfiles: 'Апрофилҳа арыз аит.',
    selectPrompt: 'Апрофил аиԥшра иҳаҭа ашәаҩра.',
    refresh: 'Апрофилҳа ахәаҵра',
    refreshing: 'Апрофилҳа ахәаҵраара',
    default: 'аҳаҧшра',
    env: 'аҧсра',
    defaultBadge: 'Аҳаҧшра',
    rename: 'Аҭыԥра',
    renameMenu: 'Аҭыԥра…',
    editSoul: 'SOUL.md аҭыԥра…',
    copySetup: 'Анастройка акопира',
    copying: 'Акопирара...',
    modelLabel: 'Амодель',
    skillsLabel: 'Анавыкҳа',
    notSet: 'Аитҵара',
    soulDesc: 'Асистема промпт да аперсона инструкцияҳа апрофил иаз ахәыҭра.',
    nameRequired: 'Аҳәа аҩны иҳаҧшь.',
    creating: 'Аҧхаҭра...',
    createAction: 'Профиль аҧхаҭра',
    renameTitle: 'Профиль аҳәа аҧхаҭра',
    renameDescPrefix: 'Аҳәа аҧхаҭра апрофиль директория да аиҳаҧны wrapper скриптҭа иҳаҧшь',
    renameDescSuffix: '.',
    newNameLabel: 'Аҳәа иҳаҧшь',
    renaming: 'Аҳәа аҧхаҭра...',
    created: 'Профиль аҧхаҭра иҳаҧшь',
    renamed: 'Профиль аҳәа аҧхаҭра иҳаҧшь',
    deleted: 'Профиль аҳаҭра иҳаҧшь',
    setupCopied: 'Аҧхаҭра команда аҟаҭра иҳаҧшь',
    soulSaved: 'SOUL.md аҟаҭра иҳаҧшь',
    failedLoad: 'Профильҭа аҧҳаҭра аҧсҳа',
    failedDelete: 'Профиль аҳаҭра аҧсҳа',
    failedCopy: 'Setup команда аҟаҭра аҧсҳа',
    failedLoadSoul: 'SOUL.md аҧҳаҭра аҧсҳа',
    failedSaveSoul: 'SOUL.md аҟаҭра аҧсҳа',
    failedCreate: 'Профиль аҧхаҭра аҧсҳа',
    failedRename: 'Профиль аҳәа аҧхаҭра аҧсҳа',
    soulOptional: 'аԥшра',
    soulPlaceholderCloned: 'аклонла',
    soulPlaceholderEmpty: 'аҵаара',
    unsavedChanges: 'Аҳаҧыԥшра аҧхаҭра',
    loadingSoul: 'SOUL.md аҧҳаҭра...',
    emptySoul: 'Аҵаара SOUL.md — аҧсҳаҭра аԥсҳаара...',
    saving: 'Аҧхаҭра...',
    saveSoul: 'SOUL.md аҧхаҭра',
    deleteTitle: 'Профиль аҳаҭра?',
    deleteDescPrefix: 'Ахҩы аҳаҭра',
    deleteDescMid: 'аҳаҭра аҧҳаҧҳа',
    deleteDescSuffix: 'директория. Ахҩы аҧҳаҭыԥхьаҭыԥр.',
    deleting: 'Аҳаҭра...',
    createDesc: 'Профильҭа OpenAmer аҧҳаҧшра аҧҳаҧшра: аҧҳаҧшра конфиг, скиллҭа, аҧҳа SOUL.md.',
    nameLabel: 'Аҧсра',
    cloneFrom: 'Аклонла аҧҳа',
    cloneFromNone: 'Арыҳа (аҵаара)',
    cloneFromDesc: 'Акопирла конфиг, скиллҭа, аҧҳа SOUL.md аҧҳа аԥсҳаҭра профиль.',
    cloneFromDefault: 'Аклонла аҧҳа аԥсҳаҭра',
    cloneFromDefaultDesc: 'Акопирла конфиг, скиллҭа, аҧҳа SOUL.md аҧҳа уара аԥсҳаҭра профиль.',
    close: 'Ахьып профилхэр',
    nameHint: 'Апщыцэ хартэу, цифрхэр, дефисхэр аи андерскорхэр. КIаза а апщыцэм егъызна еиу цифрм зыхэбгъыры.',
    title: 'Профилхэр',
    search: 'Профилхэр цIыхьап...',
    loading: 'Профилхэр зэхьапы...',
    newProfile: 'Профиль кIа',
    allProfiles: 'Пара профилхэр',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Аҧхаҭ ${name}`,
    actionsFor: name => `Аҳаҧра ${name} аҧсу`,
    colorFor: name => `Аҧхъы ${name} аҧсу`,
    setColor: color => `Аҧхъы ${color} аҳаҵра`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Асистема аҧшҧа / аперсона аҧсу аҧрны апрофиль.
Аҧхы аҧхаҭара иҳаҵра ${mode} ахҵыла.`,
    invalidName: hint => `Аҧха аԥсшәа. ${hint}`
  },
  cron: {
    scheduleLabels: {
      hourly: 'Саат иҳа',
      'every-15-minutes': 'Аҧшра 15 минут',
      custom: 'Аԥсуа',
      daily: 'Ҭхьӡаҧс',
      weekdays: 'Апшызгәы',
      weekly: 'Ҭхьӡапшыз',
      monthly: 'Мзы'
    },
    scheduleHints: {
      daily: 'Аҧшра аҳәа 9:00 АМ',
      weekdays: 'Оршара аҧшра Аҳәаҳәы 9:00 АМ',
      weekly: 'Аҧшра Оршара 9:00 АМ',
      monthly: 'Аҧшра аҳама орш аҳәа 9:00 АМ',
      hourly: 'Аҧшра саат иҳап',
      'every-15-minutes': 'Аҧшра 15 минут',
      custom: 'Крон синтаксис иҳа аԥсуа лыҭва'
    },
    days: {
      '0': 'Аҳәа',
      '1': 'Оршара',
      '2': 'Аҳәаҩы',
      '3': 'Аҳәаҳа',
      '4': 'Аҳәапҳ',
      '5': 'Аҳәаҳәы',
      '6': 'Аҳәафҳ',
      '7': 'Аҳәа'
    },
    topOfHour: 'Аҧшра саат иҳап',
    newCron: 'Аҧсуа крон',
    emptyDescNew: 'Апромт крон выражение рхҩы ахцәаҩша. OpenAmer иҳаҵара да иҳаҵаҩра ахәыҳа, уи узара.',
    emptyDescSearch: 'Аҳаҧшра ахәыҳа аҧсҳаа.',
    emptyTitleNew: 'Аҳ°ыҧсра ахцәаҩша арыз',
    emptyTitleSearch: 'Аҳ°ыҧсра ахәыҳа',
    last: 'Аҧхаба:',
    next: 'Аҧхаба:',
    noRuns: 'Аҳ°ыҧсра ахцәаҩша арыз',
    manage: 'Аупаҩра',
    showRuns: 'Ахцәаҩша аҳ°аҧсра',
    hideRuns: 'Ахцәаҩша аҳ°аҧсра',
    runHistory: 'Ахцәаҩша аҳ°аҧсра',
    actionsTitle: 'Крон ахцәаҩша аҳ°аҧсра',
    resume: 'Крон аҳ°аҧсра',
    pause: 'Крон аҳ°аҧсра',
    resumeTitle: 'Аҳ°аҧсра',
    pauseTitle: 'Аҳ°аҧсра',
    triggerNow: 'Аҧхаба ахцәаҩша',
    edit: 'Крон аҳ°аҧсра',
    deleteTitle: 'Крон ахцәаҩша аҳ°аҧсра?',
    deleteDescPrefix: 'Уара аҳ°аҧсра',
    deleteDescSuffix: 'Аиҳаҧшара. Уи ахыҧшара иҳаҧшара.',
    deleting: 'Аҳаҧшара...',
    resumed: 'Крон ахыҧшара',
    paused: 'Крон аҳаҧшара',
    triggered: 'Крон ахыҧшара',
    deleted: 'Крон аҳаҧшара',
    created: 'Крон аҳаҧшара',
    updated: 'Крон ахыҧшара',
    failedLoad: 'Крон аҳаҧшара ахыҧшара',
    failedUpdate: 'Крон аҳаҧшара ахыҧшара',
    failedTrigger: 'Крон аҳаҧшара ахыҧшара',
    failedDelete: 'Крон аҳаҧшара ахыҧшара',
    failedSave: 'Крон аҳаҧшара ахыҧшара',
    editTitle: 'Крон аҳаҧшара ахыҧшара',
    createTitle: 'Аҳаҧшара крон',
    editDesc: 'Ахыҧшара аҳаҧшара, аҳаҧшара, или аҳаҧшара ахыҧшара. Аҳаҧшара ахыҧшара аҳаҧшара.',
    createDesc:
      "Аҳаҧшара ахыҧшара аҳаҧшара ахыҧшара. Аҳаҧшара крон ахыҧшара или аҳаҧшара ахыҧшара иҳаҧшара 'аҳаҧшара 15 минут'.",
    nameLabel: 'Арга',
    namePlaceholder: 'Аҳаҧшара аҳаҧшара',
    promptLabel: 'Аҳаҧшара',
    promptPlaceholder: 'Slack аҟны иаԥхьым атемақәа рхҳәаа, насгьы 5 ртоп аеимеил сҭа...',
    frequencyLabel: 'Аҧыҭара',
    deliverLabel: 'Иашьҭатәуп',
    deliverNeedsHomeChannel: 'Аԥхьа атәарҭа-канал иқәыргылап',
    modelLabel: 'Амодель',
    modelDefault: 'Иаҭаху (глобалтә модель)',
    customScheduleLabel: 'Ахатәы график',
    customPlaceholder: '0 9 * * * мамзаргьы асааҭ 9 рзы амшқәа рзы',
    customHint: 'Cron-авыражение, мамзаргьы «сааҭк ала» ма «асааҭ 9 рзы амшқәа рзы» аҳәоуқәа.',
    optional: 'Иаҭахӡам',
    promptRequired: 'Аprompt аҭахуп.',
    promptScheduleRequired: 'Аpromptи аграфики аҭахуп.',
    scheduleRequired: 'Аграфик аҭахуп.',
    scriptOnlyEditHint: 'Скрипт-ла иаҭаху аус (AI prompt ыҟам). Аус id:',
    saveChanges: 'Аиҭакрақәа иахьчап',
    createAction: 'Cron иԥҵап',
    tabs: {
      jobs: 'Аусқәа',
      blueprints: 'Ачертежқәа'
    },
    blueprints: {
      tab: 'Ачертежқәа',
      startFrom: 'Аҟынтә иалагап',
      custom: 'Аԥсуа',
      subtitle: 'Агара аавтоматизацие',
      dialogDesc: 'Аԥшра ахыҧшара да аҳаҧсра.',
      scheduleIt: 'Аҳаҧсра',
      scheduling: 'Аҳаҧсра...',
      scheduled: 'Аплан аҳаҧсра',
      loading: 'Аплан аҧшра...',
      failedLoad: 'Аплан аҧшра аҧхара',
      emptyTitle: 'Аплан аркьы',
      emptyDesc: 'Аавтоматизацие аплан аркьы аҳаҧсра аҧны бэкенд.'
    },
    close: 'Ахьып крон',
    title: 'Иухыбжь задачхэр',
    search: 'Крон задачхэр цIыхьап...',
    loading: 'Крон задачхэр зэхьапы...',
    states: {
      enabled: 'Иуажэбжь',
      scheduled: 'Иухыбжь',
      running: 'Иуазгып',
      paused: 'Аԥсуа',
      disabled: 'Аԥыԥш',
      error: 'Ахъа',
      completed: 'Акәып'
    },
    deliveryLabels: {
      local: 'Ауаҩы маҭ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Электрон почта'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `Аҩны ${value}`,
    everyDayAt: time => `Аҧсҩны аҧсу ${time}`,
    weekdaysAt: time => `Аҩны ахҵаҭа ${time}`,
    everyDayOfWeekAt: (day, time) => `Аҧс ${day} аҧсу ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Аҧс ахҩны аҧсу ${dayOfMonth} аҧсу ${time}`,
    everyHourAt: minute => `Аҧс аҩра аҧсу :${minute}`,
    actionsFor: title => `Аҳаҧра ${title} аҧсу`
  },
  artifacts: {
    search: 'Аартефакт аҳаҧшра...',
    refresh: 'Аартефакт аҧхаҧсра',
    refreshing: 'Аартефакт аҧхаҧсра...',
    indexing: 'Асессие аартефакт аҳаҧшра',
    tabAll: 'Аҳа',
    tabImages: 'Аҧхы',
    tabFiles: 'Афайл',
    tabLinks: 'Ассылка',
    noArtifactsTitle: 'Аартефакт аркьы аҳаҧшра',
    noArtifactsDesc: 'Аҧхы да афайл аҧхысра аҳаҧсра аҧны асессие аҧхысра.',
    failedLoad: 'Артефактҳәа иуаҩны даууп',
    openFailed: 'Аҳаҧҩны даууп',
    itemsImage: 'Афигҳәа',
    itemsLink: 'Аҧҳацәа',
    itemsFile: 'Афайлҳәа',
    itemsGeneric: 'Ашәыҳәа',
    zero: '0',
    colTitleLink: 'Аҧҳацәа анҳәы',
    colTitleFile: 'Анҳәы',
    colTitleDefault: 'Анҳәы / анҳәы',
    colLocationLink: 'URL',
    colLocationFile: 'Аҧшәа',
    colLocationDefault: 'Аҧшәа',
    colSession: 'Сессия',
    kindImage: 'Афиг',
    kindFile: 'Афайл',
    kindLink: 'Аҧҳацәа',
    chat: 'Ачатара',
    copyUrl: 'URL акәыҟара',
    copyPath: 'Аҧшәа акәыҟара',
    rangeOf: (start, end, total) => `${start}-${end} аҧсу ${total}`,
    goToPage: (itemLabel, page) => `Аҳаҭ ${itemLabel} аҧаҟа ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'Аҧсра ахыҧхьа',
      skills: 'Аҳәыла',
      messaging: 'Аҧхаҧш',
      artifacts: 'Аҧшра'
    },
    searchAria: 'Ахыҧхьа аҧҳаҧш',
    searchPlaceholder: 'Ахыҧхьа аҧҳаҧш…',
    clearSearch: 'Аҧҳаҧш аҧхьаҧш',
    results: 'Аҧҳаҧшра',
    pinned: 'Аҧҳаҧш',
    sessions: 'Ахыҧхьа',
    cronJobs: 'Cron аҧшра',
    groupAriaGrouped: 'Ахыҧхьа аҧҳаҧш аиҳа аҧҳаҧш',
    groupAriaUngrouped: 'Ахыҧхьа аҧҳаҧш аҧшра иҳа',
    showProjects: 'Аҧшра аҧҳаҧш',
    showSessions: 'Ахыҧхьа аҧҳаҧш',
    groupTitleGrouped: 'Ахыҧхьа аҧхьаҧш аҧҳаҧш',
    groupTitleUngrouped: 'Аҧҳаҧш аҧшра иҳа',
    allPinned: 'Аҧсра аҧҳаҧш аҧҳаҧш. Аҧҳаҧш аҧхьаҧш аҧҳаҧш аҧҳаҧш аҧҳаҧш.',
    shiftClickHint: 'Shift-click аҧҳаҧш аҧҳаҧш аҧҳаҧш',
    noWorkspace: 'Аҧшра аҧҳаҧш',
    noProject: 'Проект арыз',
    projectEmpty: 'Сессия арыз ахшәа',
    noSessions: 'Сессия арыз ахшәа',
    projects: {
      sectionLabel: 'Проектҳа',
      newButton: 'Аԥшра проект',
      createTitle: 'Аԥшра проект',
      createDesc: 'Аԥшра аԥсраа аҳаҭа ҳаҭа фолдерҳа аҧха.',
      renameTitle: 'Проект аԥсраа аҳәыҟра',
      addFolderTitle: 'Фолдер аҧха',
      namePlaceholder: 'напр. Skunkworks',
      foldersLabel: 'Фолдерҳа',
      ideaLabel: 'Идея',
      ideaPlaceholder: 'Уара аԥсра ахҭа проект? (IDEA.md-ы аҳаҭҭын)',
      ideaGenerate: 'Идея аҭаҟра',
      ideaGenerating: 'Аҭаҟра…',
      ideaShuffle: 'Шаблонҳа аҳаҭҭаҟра',
      noFolders: 'Фолдерҳа аҧха ахшәа арыз.',
      addFolder: 'Фолдер аҧха',
      primaryBadge: 'аҧшҩа',
      removeFolder: 'Аҳаҭра',
      menuDelete: 'Аҳаҭра',
      reveal: 'Апапшра афысра',
      copyPath: 'Ахҭысра аҧш',
      removeFromSidebar: 'Аҳаҭра асайдбар',
      createFailed: 'Апроект аҳаҭра ари',
      staleBackend:
        'OpenAmer backend аҳаҭра апроектра аҳаҭра — уара backend уара desktop app иҳаҭныҭа (Settings → Updates → Backend).',
      deleteConfirm: 'Уара аҳаҭра апроект OpenAmer иҳаҭра. Файлра, git репора, worktreeра аҳаҭра ари.',
      startWork: 'Аҳыҭныҭа worktree',
      newWorktreeTitle: 'Аҳыҭныҭа worktree',
      newWorktreeDesc: 'Аҳаҭра абрач worktree иаз.',
      branchPlaceholder: 'напр. my-feature',
      baseBranchPlaceholder: 'Аҳаҭра абрачра…',
      baseBranchNone: 'Абрачра ари аҳаҭра',
      startWorkFailed: 'Worktree аҳаҭра ари',
      convertBranch: 'Аҳаҭра абрач аҳаҭра…',
      convertBranchTitle: 'Аҳаҭра абрач аҳаҭра',
      convertBranchDesc: 'Апапшра аҳаҭра абрачра, же worktree аҳаҭра аҳыҭныҭа абрач иҳаҭра.',
      convertBranchPlaceholder: 'Аҳаҭра абрачра…',
      convertBranchInstead: 'Аҳаҭра абрач аҳаҭра аҳыҭныҭа',
      branchOpenExisting: 'Апапшра',
      branchSwitchHome: 'аҳаҧсыра ахыҧхьа',
      branchCreateWorktree: 'аҧшҩы ахыҧхьа',
      branchesLoading: 'ахыҧхьаҭа зараҭа…',
      noBranches: 'ахыҧхьаҭа ари зг°ауеит',
      removeWorktree: 'ахыҧхьа аҧшҩы аҳаҧсра',
      removeWorktreeFailed: 'ахыҧхьа аҧшҩы аҳаҧсра ари зг°ауеит (аҳаҧсра аҧшҩа?)',
      removeWorktreeConfirm:
        'git-ы аҳаҧсра (ахыҧхьа аҧшҩы аҳаҧсра; ахыҧхьа зараҭа), аиҳа ахыҧхьа аҧшҩы аҳаҧсра аҧсра аҧшҩа аҧсра.',
      removeWorktreeDirty:
        'ахыҧхьа аҧшҩы аҳаҧсра аҧшҩа ари. аҳаҧсра аҧшҩа (аҧшҩа аҳаҧсра), аиҳа ахыҧхьа аҧшҩы аҳаҧсра аҧсра аҧшҩа аҧсра.',
      forceRemove: 'аҳаҧсра аҧшҩа',
      back: 'ахҭа апроектҭа',
      create: 'Аҭыр',
      menu: 'Проект дызга',
      menuRename: 'Аҧс',
      menuAppearance: 'Кәҵан',
      noColor: 'Цвет абыз',
      menuAddFolder: 'Папка ҭыст',
      menuSetActive: 'Актив гэдоу',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Аҳаҭара ${label}`,
      reorder: label => `Аҧхъыҭара ${label}`,
      toggle: label => `Аҧхъыҭара ${label} асессия`
    },
    loading: 'зараҭа…',
    loadMore: 'аҧшҩа зараҭа',
    row: {
      pin: 'аҧсра',
      unpin: 'аҧсра ари',
      copyId: 'ID аҳаҧсра',
      export: 'аҳаҧсра',
      branchFrom: 'ахыҧхьа',
      rename: 'аҳаҧсра аҧшҩа',
      archive: 'архив',
      newWindow: 'аҧшҩы аҳаҧхьа',
      hideTabBar: 'Ҭаб бар иҳәыҧхьара',
      openInNewTab: 'Аҧхаҭа ҭаб иҳаҭара',
      openInSplit: 'Аҧхаҭара аҧсра',
      copyIdFailed: 'Сессия ID акопыра аҵра',
      sessionActions: 'Сессия аҧхаҭҳа',
      sessionRunning: 'Сессия аҧш',
      needsInput: 'Уара уҳәаҧхьаҭ аҵра',
      waitingForAnswer: 'Уара ухаҭа иҳаҭыҧхьа',
      finishedUnread: 'Аҧхаҭа — аҟамыҧхьа',
      backgroundRunning: 'Афон аҧхаҭ аҧш',
      renamed: 'Аҳаҭыҧхьа',
      renameFailed: 'Аҳаҭыҧхьа аҵра',
      renameTitle: 'Сессия аҳаҭыҧхьара',
      renameDesc: 'Ачатара ахыҧхьаҭа аҳаҭ аҧсра. Аҟамыҧхьа иҳаҭара аҧсра.',
      untitledPlaceholder: 'Аҳаҭ аҟамыҧхьа сессия',
      ageNow: 'аҩны',
      ageDay: 'д',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `Аҳаҧра ${title} аҧсу`,
      handoffOrigin: platform => `Аҧхыҭара иҳаҭ ${platform}`,
      ownedByProfile: profile => `Профиль: ${profile}`,
      untitledChat: id => `Ачат ${id}`
    },
    dateDivider: {
      today: 'Аҩны аҧхьаҭа',
      yesterday: 'Аҧхьара',
      thisWeek: 'Аҧсра ахшҭа аҧхьара',
      lastWeek: 'Аҧсра ахшҭа',
      thisMonth: 'Аҧсра ахьы аҧхьара'
    },
    noMatch: query => `Аҧхы асессия аҧхыҭ "${query}".`,
    newSessionIn: label => `Аҧҳа асессия ${label} аҧсу`,
    showMoreIn: (count, label) => `Аҧсҭара ${count} аҧҳа ${label} аҧсу`,
    loadCount: step => `Аҧхъыҭара ${step} аҧҳа`
  },
  composer: {
    message: 'Аҧсуа',
    placeholderStarting: 'Аҧсҭаа OpenAmer...',
    placeholderReconnecting: 'Анҳаҧсыра OpenAmer…',
    placeholderFollowUp: 'Аҧсҭаа аҧхьара',
    startVoice: 'Аҧсҭаа аҧсуа аҧсҭаа',
    queueMessage: 'Аҧсҭаа аҧхьара аҧсуа',
    steer: 'Аҧсра аҧсҭаа аҧсҭаа аҧхьара',
    stop: 'Аҧсҭаа',
    send: 'Аҧсҭаа',
    speaking: 'Аҧсуаара',
    transcribing: 'Аҧсуа аҧсҭаа аҧхьара',
    thinking: 'Аҧсҭаа аҧхьара',
    muted: 'Аҧсуа аҧсҭаа аҧхьара',
    listening: 'Аҧсҭаа аҧхьара',
    muteMic: 'Аҧсуа аҧсҭаа аҧхьара микрофон',
    unmuteMic: 'Аҧсуа аҧсҭаа аҧхьара аҧсҭаа микрофон',
    stopListening: 'Ҳаҧыҵра аҧыҵра аҧсҳа',
    stopShort: 'Ҳаҧыҵра',
    endConversation: 'Аҧсра аҧсҳа аҧсра',
    endShort: 'Аҧсра',
    stopDictation: 'Ҳаҧыҵра аҧсҳа',
    transcribingDictation: 'Аҧсҳа аҧсҳа',
    voiceDictation: 'Аҧсра аҧсҳа',
    speakReplies: 'Аҧсра аҧсҳа аҧсҳа',
    stopSpeakingReplies: 'Ҳаҧыҵра аҧсра аҧсҳа аҧсҳа',
    lookupLoading: 'Аҧсра аҧсҳа…',
    lookupNoMatches: 'Аҧсра аҧсҳа.',
    lookupTry: 'Аҧсра',
    lookupOr: 'аҧха',
    commonCommands: 'Аҧсра аҧсҳа',
    hotkeys: 'Аҧсра аҧсҳа',
    helpFooter: 'аҧсра аҧсҳа · аҧсра аҧсҳа',
    commandDescs: {
      '/help': 'аҧсра аҧсҳа + аҧсра аҧсҳа',
      '/clear': 'аҧсра аҧсҳа аҧсра',
      '/resume': 'аҧсра аҧсҳа аҧсра',
      '/details': 'аҧсра аҧсҳа аҧсра аҧсҳа',
      '/copy': 'авыҳаԥшра аԥсуа иҳаҧша иҳаҧша ассистент-и ахыҧшара',
      '/quit': 'OpenAmer-ит аҳаҧшара'
    },
    hotkeyDescs: {
      'composer.mention': 'файлҭа, папкаҭа, URLҭа, git-и аҧхаҧшара',
      'composer.slash': 'слэш-и командаҭа палитра',
      'composer.help': 'ара быстрая помощь (аҳаҧшара иҳаҧшара)',
      'composer.sendNewline': 'аҧхаҧшара · Shift+Enter аҧшәы аҧхаҧшара',
      'composer.sendQueued': 'аҧхаҧшара ахыҧшара иҳаҧшара очередь-и',
      'keybinds.openPanel': 'аҧсуа клавиатура-и ярҭаҭа',
      'composer.cancel': 'поповер-и аҳаҧшара · запуск-и аҳаҧшара',
      'composer.history': 'поповер / история-и цикл'
    },
    attachUrlTitle: 'URL-и аҧхаҧшара',
    attachUrlDesc: 'OpenAmer аҧшәы аҧхаҧшәит аҧхаҧшәит ахыҧшара иҳаҧшара контекст-и аҧхаҧшара.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'полный URL-и аҧхаҧшара, нариц:',
    attach: 'аҧхаҧшара',
    attachmentOnly: 'вложение-и акыла ход',
    emptyTurn: 'пустой ход',
    editingInComposer: 'композитор-и аҧхаҧшара',
    editingQueuedInComposer: 'очередь-и ход-и композитор-и аҧхаҧшара',
    queueEdit: 'аҧхаҧшара',
    queueSendNext: 'Аҧсуа',
    queueSend: 'Аҳаҭра',
    queueDelete: 'Аҭаҩра',
    queueResume: 'Аҧсра',
    queueResumeTip: 'Аҧсра иҭаҩра — аҳаҭра аҧсуа аҧсра',
    queueStuckTitle: 'Аҧсуа аҳаҭра аҧсра',
    queueStuckBody: 'Аҧсуа аҧсра аҳаҭра аҧсра. Иара аҧсуа аҧсра — аҳаҭра иҭаҩра.',
    previewUnavailable: 'Аҧсра аҧсра',
    dictating: 'Аҧсра',
    preparingAudio: 'Аҧсра аҧсра',
    speakingResponse: 'Аҧсра аҧсра',
    readingAloud: 'Аҧсра аҧсра',
    themeSuggestions: 'Аҧсра аҧсра',
    noMatchingThemes: 'Аҧсра аҧсра.',
    themeTryPre: 'Аҧсра',
    themeTryPost: '.',
    attachLabel: 'Аҧсра',
    files: 'Аҧсра…',
    folder: 'Аҧсра…',
    images: 'Аҧсра…',
    wakingProfile: profile => `Аҧхыҭара ${profile}…`,
    newSessionPlaceholders: [
      'Уҭа уҳаҵра?',
      'OpenAmer-ы ахыҧхьара',
      'Уара ушҭы?',
      'Уара уиҳаҵара',
      'Уара уиҳаҵара?',
      'Уиҳаҵара уиҳаҵара',
      'Аҳаҵара аҳаҵара'
    ],
    followUpPlaceholders: [
      'Аҳаҵара аҳаҵара',
      'Аҳаҵара аҳаҵара',
      'Аҳаҵара аҳаҵара',
      'Уара аҳаҵара?',
      'Аҳаҵара аҳаҵара',
      'Аҳаҵара аҳаҵара',
      'Аҳаҵара аҳаҵара'
    ],
    queued: count => `${count} Аҳаҵара`,
    queuedPaused: count => `${count} Аҳаҵара — аҳаҵара`,
    attachments: count => `${count} аҳаҵара${count === 1 ? '' : 's'}`,
    previewLabel: label => `Аҳаҵара ${label}`,
    couldNotPreview: label => `Аҳаҵара ${label} аҳаҵара`,
    removeAttachment: label => `Аҳаҵара ${label}`,
    pasteImage: 'Асахьа аидкылара',
    url: 'URL…',
    promptSnippets: 'Аҳәарақәа рҿиаҩқәа...',
    tipPre: 'Аҳәамҭа: ҩба',
    tipPost: 'фаилқәа аҩныҵҟа рыԥхьаӡара.',
    snippetsTitle: 'Аҳәарақәа рҿиаҩқәа',
    snippetsDesc: 'Иалышәх ахаҭалатәи аҳәара акомпозер аҭагаларазы.',
    dropFiles: 'Фаилқәа аидкыларазы рышьҭа',
    dropSession: 'Ари ачат аидкыларазы шьҭа',
    snippets: {
      codeReview: {
        label: 'Акод аԥхьаӡара',
        description: 'Аԥхьаӡа ари аԥсахра арегрессияқәа, ианышьҭаз аҭагылазаашьақәа, иҭамыз атестқәа рзы.',
        text: 'Ари шәаԥхьаӡа абагқәа, арегрессияқәа, иҭамыз атестқәа рзы.'
      },
      implementationPlan: {
        label: 'Аԥҟаратә план',
        description: 'Аԥхьаӡара аҳәа акод анаԥырхага аԥхьа, адифф афокус ианыҟалаз.',
        text: 'Шәаԥҟа аҿиаҩ аԥҟаратә план акод аԥсахра аԥхьа.'
      },
      explainThis: {
        label: 'Ари аҳәа',
        description: 'Иалху акод иарбоу аԥҟара шәаҳәа, нас ахаҭалатәи фаилқәа рзы аинк шәҭ.',
        text: 'Шәаҳәа ари иарбоу аԥҟара, нас ахаҭалатәи фаилқәа шәзыԥхьаӡа.'
      }
    },
    promptLab: {
      title: 'Лаборатория промптов',
      description: 'Аԥсуа, иԥхьаӆ по темам, илхь ишъхьуэ ӏыцӏафэ промптхэр.',
      searchPlaceholder: 'Промптхэр аԥсы',
      saved: 'Ӕшъхьуэ промптхэр',
      savedEmpty: 'Аҵакә Ӕшъхьуэ промптхэр мари щара',
      topicsTitle: 'Темахэр',
      showLess: 'Иуитэ цӕа',
      showMore: 'Иуитэ зикӕ',
      filterAll: 'Апхуа',
      filterCore: 'OpenAmer',
      filterOwn: 'Си',
      empty: 'Промптхэр мари зимызгәеи',
      emptyHint: 'Аԥсы икӕ тема илхь аԥсуа ӄәыгъуеит.',
      newPrompt: 'Промпт ижь',
      newPromptTitle: 'Таза',
      newPromptBody: 'Промпт текст [хэыгъэхэр] аԥшъа',
      savePrompt: 'Промпт Ӕшъхь',
      cancelPrompt: 'Аԥшъа',
      bookmark: 'Промпт хэыгъэ ӄыгъэ',
      unsavePrompt: 'Хэыгъэ ыргъэ',
      removePrompt: 'Промпт ыргъэ',
      suggestedByCore: 'OpenAmer аԥсуа',
      createdByYou: 'Шъо ажьы',
      insertHint: 'промпт аԥсыр композитор икӕ иуитэ',
      topics: {
        analyze: 'Анализ ӄыгъэ',
        ask: 'Джәаара',
        assist: 'Джәаартәи',
        followUp: 'Ацәажәара',
        code: 'Код',
        create: 'Аҟыртә',
        edit: 'Аҳәыцәара',
        learn: 'Аҵара',
        optimize: 'Аоптимизация',
        personalize: 'Аперсонализация',
        prepare: 'Амыҳәыцәара',
        troubleshoot: 'Аҵара'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'АИ-аҵара аиааира аиааира аиааира [амшәара] аиааира: аиҭахуа, аҵара, аиааира аиааира аиааира.',
          title: 'АИ аиааира аиааира'
        },
        'compare-options': {
          body: '[Аопция А] аиааира [Аопция Б] аиааира [апроект] аиааира, аиааира аиааира, аиааира аиааира.',
          title: 'Аопция А аиааира Б аиааира'
        },
        'compare-history': {
          body: '[Апроектқәа] аиааира [аамҭа] аиааира аиааира аиааира.',
          title: 'Аиааира аиааира'
        },
        'summarize-differences': {
          body: '[Аинструмент 1] аиааира [Аинструмент 2] аиааира [аиааира] аиааира: аиааира, аҵара, аиааира, ариск.',
          title: 'Аинструментқәа аиааира'
        },
        'root-cause': {
          body: '[Асимптом] аиааира аиааира аиааира. Аиааира аиааира аиааира.',
          title: 'Аиааира асимптом аиааира'
        },
        'measure-claim': {
          body: 'Сара аиааира [аиааира]. Аиааира аиааира аиааира, аиааира аиааира.',
          title: 'Аиааира аиааира аиааира'
        },
        'clarify-scope': {
          body: '[Азада] аиааира, сара аиааира аиааира аиааира.',
          title: 'Аиааира аиааира'
        },
        'challenge-assumptions': {
          body: 'Список всех предположений плана о [area]. Отметьте подтверждённые и догадки.',
          title: 'Аԥсуа ахьыԥс хазаара'
        },
        'whats-missing': {
          body: 'ШъхьэкIо дыдзэрысфыкIа [goal] зыфэгъэтэу щыкIынцIа? Ахьыԥс зыбжьара зыщыгъуа, тестхэр, документациа, аусэбжьы хэмэ зыбжьар зыхэо.',
          title: 'ШъхьэкIо дыдзэрысфыкIа зыщыгъуа?'
        },
        'decision-record': {
          body: '[decision] зыфэгъэтэу къыдокIа: жысакъ, зыбжьар зыхэмыхэр, къыдокI, қэзаара, зыфэщIа зыдэбгъэ зыпкъыдокI.',
          title: 'КъыдокI зыфэщIа зыхэо'
        },
        'second-opinion': {
          body: '[plan or code] зыфэщIа скептик зыпкъыдокIуа. Ауеит зыхэбгъэ зыпкъыдокI, зыбжьар зыдэбгъэ зыпкъыдокI?',
          title: 'Зыбжьар зыпкъыдокI'
        },
        'plan-my-day': {
          body: 'Апроект ашъхьэ дыдзэрысфыкIа зыбжьар зыхэмыхэр зэрыфэдэу зыпкъыдокIуа, еиу аибашьра зыфэщIа зыщызгъэтэу зыпкъыдокI, зыфэщIа зыщызгъуа.',
          title: 'МыкIэ зыфэщIа зыплан'
        },
        'summarize-thread': {
          body: 'Абесхаба зыфэщIа зыщызгъэтэу: къыдокIхэр зыфэгъэтэу, зыбжьар зыхэмыхэр, зыфэщIа зыщызгъуа. 150 зыпэщIэм ашъхьэ дыдзэрысфыкIа.',
          title: 'Атред зыфэщIа зыщызгъэтэу'
        },
        'draft-reply': {
          body: '[message] зыфэщIа жыуап зыдокIа, мыкIэ зыхэмэу: ашъхьэ, зыфэдэу, зыбжьар зыщыгъуа. Ахьыԥс зыфэщIа зыщызгъуа аибашьра зыфэщIа зыпкъыдокI.',
          title: 'Ответ черновик'
        },
        checklist: {
          body: 'Преобразуй [goal] в чеклист с проверкой каждого пункта, чтобы ничего не отмечалось без доказательств.',
          title: 'Преобразуй это в чеклист'
        },
        'meeting-notes': {
          body: 'Преобразуй заметки в действия с ответственным и следующим шагом, затем перечисли нерешённые пункты.',
          title: 'Заметки в действия'
        },
        'resume-work': {
          body: 'Прочитай текущее состояние проекта и сообщи, где остановились, что проверено и следующий шаг.',
          title: 'Продолжи с места остановки'
        },
        'find-open-todos': {
          body: 'Найди TODO, FIXME и незавершённые пути кода, затем ранжируй по риску при оставлении.',
          title: 'Найди открытые вопросы'
        },
        'recap-session': {
          body: 'Подведи итоги последней сессии по [topic]: что изменилось, что заявлено и что требует доказательств.',
          title: 'Итоги последней сессии'
        },
        'catch-up-changes': {
          body: 'Покажи изменения в репозитории с [date or commit] и раздели поведенческие изменения от рефакторинга и форматирования.',
          title: 'Иизхыцәажәра заартәи'
        },
        'restore-context': {
          body: 'Иарааҵа [task] аиааира азы репозитоиан аҧыла аҩыцәартәи: иарбан иуааиҵоит, иарбан иахьыцәажәоит, иарбан иахьыцәажәоит.',
          title: 'Иарааҵа сара аконтекст'
        },
        'code-review': {
          body: 'Иахьыцәажәа иахьыцәажәоит регрессион азы, аҧыла аҩыцәартәи азы, иахьыцәажәоит азы. Иахьыцәажәа иахьыцәажәоит афайл иахьыцәажәоит азы.',
          title: 'Код ревью'
        },
        'implementation-plan': {
          body: 'Иахьыцәажәа иахьыцәажәоит аплан: афайлқәа, иахьыцәажәоит азы, арискқәа, иахьыцәажәоит азы.',
          title: 'Иахьыцәажәоит аплан'
        },
        'explain-this': {
          body: 'Иахьыцәажәа иахьыцәажәоит иахьыцәажәоит: аиааира, аданны аиааира, иахьыцәажәоит азы.',
          title: 'Иахьыцәажәоит акод'
        },
        'write-tests': {
          body: 'Иахьыцәажәа иахьыцәажәоит атестқәа, иахьыцәажәоит азы. Иахьыцәажәа иахьыцәажәоит азы.',
          title: 'Иахьыцәажәоит атестқәа'
        },
        'find-bug': {
          body: 'Иахьыцәажәа иахьыцәажәоит [symptom] азы. Иахьыцәажәоит агипотеза, иахьыцәажәоит азы, иахьыцәажәоит акод.',
          title: 'Иахьыцәажәоит абаг'
        },
        'tighten-diff': {
          body: 'Иахьыцәажәоит адифф азы. Иахьыцәажәоит иахьыцәажәоит азы.',
          title: 'Иахьыцәажәоит адифф азы'
        },
        'scaffold-feature': {
          body: 'Иахьыцәажәоит [feature] азы: аданны амодель, аиааира, атестқәа, адокументаци. Иахьыцәажәоит афайлқәа.',
          title: 'Иахьыцәажәоит афича'
        },
        'write-readme': {
          body: 'Иахьыцәажәоит README азы: иарбан иуааиҵоит, иарбан иахьыцәажәоит, иарбан иахьыцәажәоит, иахьыцәажәоит азы.',
          title: 'Иахьыцәажәоит README'
        },
        'api-endpoint': {
          body: 'Иахьыцәажәоит аэндпоинт [resource] азы: амаршрут, авалидаци, аошибкақәа, атестқәа. Иахьыцәажәоит апаттернқәа.',
          title: 'Иахьыцәажәоит аэндпоинт'
        },
        'ui-component': {
          body: 'Иахьыцәажәоит [component] азы: астатқәа, аклавиатура азы.',
          title: 'Иахьыцәажәоит UI компонент'
        },
        'sample-data': {
          body: 'Иахьыцәажәоит аданны аданны [entity] азы: 20 ариг азы.',
          title: 'Иахьыцәажәоит аданны аданны'
        },
        'rename-across': {
          body: 'Rename [old name] to [new name] everywhere it is used, including tests, docs and config. Show the list before editing.',
          title: 'Rename across the codebase'
        },
        'extract-function': {
          body: 'Extract [block] into a named function with a test. Keep behaviour identical and say why the name is right.',
          title: 'Extract a function'
        },
        'migrate-api': {
          body: 'Migrate [call site] to [new API]. List every behaviour difference and cover each one with a test.',
          title: 'Migrate to the new API'
        },
        'update-deps': {
          body: 'Update [dependency] to the newest compatible version, run the checks, and report what broke with the diff that fixed it.',
          title: 'Update dependencies'
        },
        'format-pass': {
          body: 'Run the formatter on [path] as a separate commit so the next real change is readable. Prove the diff is formatting only.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Give me a reading tour of this codebase: the five files that explain most of it, in the right order, with one sentence each.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] starting from what I already know about [related thing], with one worked example and one trap.',
          title: 'Teach me the concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] from where it enters the system to where it is stored and rendered. Name each hop by file and function.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Quiz me on [topic] with five questions that get harder, then explain the ones I miss.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Give me a short reading list on [topic]: primary sources first, for each one what it answers and what it does not.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] and name the top three costs with numbers. Change nothing until the measurement is repeated.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Cut the token cost of [prompt or request] by half without losing the parts that change the answer. Show the before and after.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Design the cache for [call]: key, invalidation, staleness risk and the test that proves a stale read cannot happen.',
          title: 'Кэш-ды қосу'
        },
        'query-tuning': {
          body: ' [query]-ды тезирәк етіп, жоспарды алдын-ала и кейін көрсет. Жоспар өзгермәсә, айтыңыз и тоқтатыңыз.',
          title: 'Сұрауды баптау'
        },
        'bundle-size': {
          body: ' [bundle]-ды [size] өсірген нәрсені түсіндіріп, мінез-құлықты өзгертпей өшір. Өлшем айырмашылығын дәлелде.',
          title: 'Бандлды кішірейтіңіз'
        },
        'set-tone': {
          body: 'Бұдан бастап [tone, мысалы, тікелей и қысқа] тілінде жауап бер. Код и коммиттерді ағылшынша сақта.',
          title: 'Тоны орнатыңыз'
        },
        'set-format': {
          body: 'Алдымен нәтиже, содан кейін максимум үш қолдау жолы. Алдын-ала кіріспе, соңында қорытынды жоқ.',
          title: 'Жауап форматын орнатыңыз'
        },
        'define-boundaries': {
          body: 'Бұл ережелерді осы жоба үшін есте сақтаңыз: әрқашан [do this], ешқашан [do that] жасамаңыз. Қайта сұрамаңыз.',
          title: 'Do и do not анықтаңыз'
        },
        'remember-context': {
          body: 'Бұлты тұрақты контекст ретінде сақтаңыз: [fact]. Болашақ сессияларда сұрамаусыз пайдаланыңыз.',
          title: 'Бұл контекстті есте сақтаңыз'
        },
        'explain-my-style': {
          body: 'Менің соңғы хабарламамды оқып, жұмыс стилімді бес пунктте сипаттап, содан кейін оған сәйкес өзгерту керек нәрсені айтыңыз.',
          title: 'Менің стилімді оқыңыз'
        },
        'release-checklist': {
          body: ' [version] үшін релиз чеклистін жазыңыз: не тексерілген, не жеткізілген, не жарияланған, и қайтару триггері.',
          title: 'Релиз чеклисті'
        },
        'migration-plan': {
          body: ' [change] үшін миграция жоспарын жазыңыз: қадамдар тәртібі, қайсысы екі рет қауіпсіз орындалады, и әр кезеңді қалай тексеру керек.',
          title: 'Миграция жоспары'
        },
        'test-plan': {
          body: ' [feature] үшін тест жоспарын жазыңыз: ең маңызды жағдайлар, әрқайсысына бір тест, и қайсысын бірінші жазар едіңіз.',
          title: 'Тест жоспары'
        },
        'risk-register': {
          body: ' [plan] тәуекелдерін ықтималдық, әсер и ең арзан ерте сигналмен тізімдеңіз.',
          title: 'Тәуекел тіркеуі'
        },
        'rollback-plan': {
          body: ' [change] үшін қайтару жоспарын жазыңыз: нақты қадамдар, қандай деректер сақталуы керек, и қайтару қалай жұмыс істегенін дәлелде.',
          title: 'Қайтару жоспары'
        },
        'debug-repro': {
          body: 'Build the smallest reproduction of [bug] and show it failing. No fix before the repro is reliable.',
          title: 'Build a reproduction'
        },
        'read-stacktrace': {
          body: 'Read this stack trace, name the first frame that belongs to us, and say what state the code was in at that point.',
          title: 'Read the stack trace'
        },
        'flaky-test': {
          body: 'Find out why [test] is flaky: is it timing, shared state or the environment? Report the evidence, then fix the cause.',
          title: 'Tame a flaky test'
        },
        'env-diff': {
          body: 'Compare the environment where [thing] works with the one where it fails: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'Recover a broken state'
        }
      }
    }
  },
  statusStack: {
    stop: 'Аҳаҭа',
    dismiss: 'Аҳаҭа',
    coding: {
      title: 'Аԥсшәа иҳаҭ',
      noBranch: 'Аҳаҭа аҧха',
      detached: 'Аҧхара',
      clean: 'Аҧхара',
      review: 'Аҧсҵара',
      close: 'Аҳаҭа',
      openChanges: 'Аҧсҵара аҧсҵа',
      openFile: 'Аҧсҵара файл',
      stage: 'Аҧсҵара',
      unstage: 'Аҧсҵара аҧха',
      stageAll: 'Аҧсҵара аҧсҵа',
      viewAsTree: 'Аҧсҵара иҳаҭ',
      viewAsList: 'Аҧсҵара аҧсҵа',
      revert: 'Аҧсҵара',
      revertAll: 'Аҧсҵара аҧсҵа',
      revertConfirm: 'Аҧсҵара аҧсҵа файл иҳаҭ аҧсҵара аҧсҵа? Аҧсҵара аҧха.',
      revertAllConfirm: 'Аҧсҵара аҧсҵа аҧсҵа аҧсҵара аҧсҵа? Аҧсҵара аҧха.',
      staged: 'Аҧсҵара',
      noChanges: 'Аҳәыҧшара',
      notRepo: 'Git репозиторий еиҭ',
      noDiff: 'Аҳәыҧшара ашара иҳаҧшара',
      scopeUncommitted: 'Аҳәаҧшара',
      scopeBranch: 'Аҳаҧра',
      scopeLastTurn: 'Аҳаҧшара аҧха',
      commit: 'Аҳәаҧшара',
      commitAndPush: 'Аҳәаҧшара & Push',
      generateCommitMessage: 'Аҳәаҧшара аҧсуа аҳаҧшара',
      stopGenerating: 'Аҳаҧшара аҳаҧшара',
      createPr: 'PR аҳаҧшара',
      openPr: 'PR аҳаҧшара',
      ghMissing: 'GitHub CLI (gh) аҳаҧшара аҧсуа PR аҳаҧшара',
      agentShip: 'OpenAmer аҧсуа PR аҳаҧшара',
      agentShipPrompt: 'Аҧсуа аҳәыҧшара, аҳәаҧшара аҧсуа, аҳаҧра аҳаҧшара, PR аҳаҧшара.',
      newBranch: 'Аҳаҧра аҧха',
      worktrees: 'Аҳаҧра аҧсуа',
      changed: count => `${count} Аҳаҵара`,
      ahead: count => `${count} Аҳаҵара`,
      behind: count => `${count} Аҳаҵара`,
      commitPlaceholder: 'Ашәҟәы (⌘↵ акоммит аҟаҵара)',
      branchOffFrom: base => `Аҳаҵара ${base}`,
      switchTo: branch => `Аҳаҵара ${branch}`,
      switchFailed: branch => `Аҳаҵара ${branch} аҳаҵара`
    },
    agents: 'Агентқәа',
    background: count => `${count} Аҳаҵара`,
    subagents: count => `${count} Аҳаҵара${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Аҳаҵара ${done}/${total}`,
    running: 'Аиҭаҵуеит',
    exit: code => `Аҳаҵара ${code}`
  },
  updates: {
    stages: {
      idle: 'Аҳаҧшара…',
      prepare: 'Аҳаҧшара…',
      fetch: 'Аҳаҧсра…',
      pull: 'Аҧхаҧсыра…',
      pydeps: 'Аҳаҵара…',
      update: 'OpenAmer аҳаҧшра…',
      rebuild: 'Астол аҧхаҧшра аҧхаҧсра…',
      restart: 'OpenAmer аҧхаҧшра…',
      done: 'Аҧхаҧшра аҳаҵара',
      manual: 'Аҧхаҧшра уара терминал иҳа',
      guiSkew: 'Астол аҧхаҧшра аҧхаҧсра',
      error: 'Аҧхаҧшра аҧхыҵара'
    },
    checking: 'Аҧхаҧшра аҧхьара…',
    checkFailedTitle: 'Аҧхаҧшра аҧхьара аҧҳаҧс',
    tryAgain: 'Аҧхаҧсра зы',
    notAvailableTitle: 'Аҧхаҧшра аҧҳаҧс',
    unsupportedMessage: 'OpenAmer аҧха аҧшра аҧҳаҧс аҧхаҧшра аҧхьаҧра аҧхьаҧра.',
    connectionRetry: 'Уара аҧхьаҧра аҧхьаҧра, зы аҧхаҧсра.',
    latestBody: 'Уара аҧха аҧшра аҧхьаҧра аҧхьаҧра.',
    latestBodyBackend: 'Бэкенд аҧха аҧшра аҧхьаҧра аҧхьаҧра.',
    allSetTitle: 'Уара аҧха аҧшра аҧхьаҧра.',
    availableTitle: 'Аҧха аҧхаҧшра аҧхьаҧра.',
    applyStatus: {
      preparing: 'Бэкенд аҳаҧшара…',
      pulling: 'Бэкенд аҳаҧшара…',
      restarting: 'Бэкенд аҧхаҧш аҳаҧшара иҳапҵара…',
      notAvailable: 'Аҳаҧшара ари аҧшҵа ари бэкенд иҳапҵа.',
      failed: 'Бэкенд аҳаҧшара аҧсҵа раҭ.',
      noReturn: 'Бэкенд онлайн аҧсҵа аҧхаҧш. Аҳаҧшара аҧсҵа ари аҧхҵара — бэкенд хост иҳаҧшҵа.'
    },
    appErrors: {
      updateLocked:
        'Аҳаҧшара аҧсҵа: аиҳа OpenAmer аҳна аҧсуа терминал openamer аҧсра иҳапҵа инсталляция аҧхҵара. Аҧсҵа аҧха аҧсҵа.',
      updateFailed: 'Аҳаҧшара аҧсҵа ари аҧхҵара. Амшҵа ари — ари аҧсҵа аҧхҵара. Уара аиҳа аҧсҵа аҧха.'
    },
    availableBody: 'OpenAmer-и аҧша иҳаҧсыра ахыҧхьара.',
    availableTitleBackend: 'Backend-и аҧша иҳаҧсыра.',
    availableBodyBackend: 'Аҧсуа OpenAmer backend-и аҧша иҳаҧсыра ахыҧхьара.',
    availableBodyNoChangelog: 'Аҧша иҳаҧсыра. Аҧсуа иҳаҧсыра иҳаҧсыра иҳаҧсыра.',
    updateNow: 'Аҧсуа аиҳа.',
    maybeLater: 'Аҧсра иҳаҧсыра.',
    manualTitle: 'Терминал-иҭы аҧсуа.',
    manualBody: 'Уи OpenAmer уи командной строке иҳаҧсыра, аҧсуа иҳаҧсыра иҳаҧсыра. Уи терминал-иҭы иҳаҧсыра:',
    manualPickedUp: 'OpenAmer аҧша иҳаҧсыра иҳаҧсыра уи аҧсуа иҳаҧсыра.',
    guiSkewTitle: 'Desktop app-и аҧсуа.',
    guiSkewBody:
      'Backend аҧсуа иҳаҧсыра, аҧсра desktop app пакет иҳаҧсыра иҳаҧсыра. OpenAmer desktop app (уи AppImage / .deb / .rpm) аҧсуа иҳаҧсыра иҳаҧсыра.',
    copy: 'Аҳаҧсыра.',
    copied: 'Аҳаҧсыра иҳаҧсыра.',
    done: 'Иҳаҧсыра.',
    applyingBody:
      'OpenAmer updater-и уи аҧсра иҳаҧсыра иҳаҧсыра иҳаҧсыра OpenAmer иҳаҧсыра иҳаҧсыра. Уи OpenAmer иҳаҧсыра иҳаҧсыра иҳаҧсыра аҧсуа иҳаҧсыра.',
    applyingBodyBackend: 'Remote backend аҧсуа иҳаҧсыра иҳаҧсыра иҳаҧсыра. OpenAmer иҳаҧсыра иҳаҧсыра иҳаҧсыра.',
    applyingClose: 'Уи аҧсра иҳаҧсыра аҧсуа иҳаҧсыра, иҳаҧсыра OpenAmer иҳаҧсыра иҳаҧсыра.',
    errorTitle: 'Аҧсуа иҳаҧсыра иҳаҧсыра.',
    errorBody: 'Аҧсра иҳаҧсыра — иҳаҧсыра иҳаҧсыра. Уи аҧсра иҳаҧсыра иҳаҧсыра.',
    notNow: 'Аиҳа иҳаҧсыра.',
    moreChanges: count => `+ ${count} аҳаҵара${count === 1 ? '' : 's'} аҳаҵара.`
  },
  install: {
    stageStates: {
      pending: 'Аҧсҵа аҧхҵара',
      running: 'Инсталляция',
      succeeded: 'Аҧхҵара',
      skipped: 'Аҧсҵа аҧхҵара',
      failed: 'Аҧсҵа раҭ'
    },
    oneTimeTitle: 'OpenAmer аҧсҵа аҧха инсталляция',
    installCommand: 'Инсталляция команда',
    copyCommand: 'Аҧхҵара команда',
    viewDocs: 'Инсталляция документ аҧшҵа',
    installTo: 'Инсталляция аҧсҵа',
    retryAfterRun: 'Уара аҧсҵа — аҧсҵа аҧха',
    setupChoiceTitle: 'OpenAmer Desktop аҧсҵа',
    setupChoiceDesc: 'Апп-и OpenAmer гейтвей-и ахҭа иҳаҵра, аиҳа OpenAmer локально а컴пьютер-и ахҭа иҳаҵра.',
    connectExistingTitle: 'Иҳаҵра кыифыс OpenAmer-ы',
    connectExistingShort: 'Иҳаҵра кыифыс',
    connectExistingDesc:
      'Удаленныи бэкенд-и сессия токен-ит аиҳа браузер-и аҳәыҵра иҳаҵра. Локальный инсталляция иҳаҵра збара.',
    installLocalTitle: 'OpenAmer локально иҳаҵра',
    installLocalDesc: 'OpenAmer-и аҳаҭа, Python окружение-и аҳаҭа, абы бэкенд-и а컴пьютер-и ахҭа иҳаҵра.',
    localStartUnavailable: 'Локальный инсталляция иҳаҵра збара. OpenAmer Desktop-и аҳәыҵра аҳаҭа аиҳа иҳаҵра.',
    remoteSetupTitle: 'Иҳаҵра кыифыс OpenAmer-ы',
    remoteSetupDesc: 'Гейтвей URL-и аҳәыҵра. OpenAmer Desktop-и аԥшра токен аиҳа браузер-и аҳәыҵра иҳаҵра.',
    remoteUrlTitle: 'Гейтвей URL',
    remoteUrlDesc: 'OpenAmer гейтвей-и база URL-и аҳәыҵра, https://-ит удаленныи иҳаҵра.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Гейтвей аутентификация-и аԥшра...',
    probeError: 'OpenAmer гейтвей-и аԥшра збара.',
    identityProvider: 'уара идентификатор провайдер',
    authTitle: 'Аутентификация',
    authSignedIn: 'Браузер-и аҳәыҵра аҳаҭа.',
    connected: 'Иҳаҵрыҭ',
    signIn: 'Аҳәыҵра',
    enterUrlFirst: 'Гейтвей URL-и аҳәыҵра аҳаҭа.',
    cancelInstall: 'Инсталляция иҳаҧшара',
    transcriptSaved: 'Аҧсны транскрипт ахҭысра',
    copiedOutput: 'Аҳаҧсырра!',
    copyOutput: 'Аҳаҧсырра авыход',
    reloadRetry: 'Аперезагрузка да аповтор',
    signInIncomplete: 'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра.',
    tokenTitle: 'Аԥсуаа ахәыҩра',
    tokenDesc: 'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра .env аԥсра.',
    pasteSessionToken: 'Аԥсуаа ахәыҩра аԥсра',
    incompleteSignInTest: 'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра OAuth-гейтвей.',
    incompleteTokenTest: 'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра гейтвей.',
    testConnection: 'Аԥсуаа ахәыҩра',
    applyRemote: 'Аԥсуаа ахәыҩра аԥсра',
    backToSetup: 'Аԥсуаа',
    failedTitle: 'Аԥсуаа ахәыҩра',
    settingUpTitle: 'Аԥсуаа ахәыҩра OpenAmer Agent',
    finishingTitle: 'Аԥсуаа ахәыҩра',
    failedDesc:
      'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра. Windows аԥсра аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра OpenAmer CLI аԥсра desktop instance аԥсра аԥсра. Аԥсра аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра, аԥсра аԥсра. Аԥсра аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра аԥсра аԥсра.',
    activeDesc:
      'Аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра. OpenAmer installer аԥсра аԥсуаа ахәыҩра аԥсра ахәыҩра аԥсра аԥсра. Аԥсра аԥсуаа ахәыҩра аԥсра аԥсра.',
    fetchingManifest: 'Аԥсуаа ахәыҩра аԥсра...',
    error: 'Аԥсуаа',
    hideOutput: 'Аԥсуаа ахәыҩра аԥсра',
    showOutput: 'Аԥсуаа ахәыҩра аԥсра',
    noOutput: 'Аԥсуаа ахәыҩра аԥсра.',
    cancelling: 'Аԥсуаа ахәыҩра...',
    unsupportedDesc: platform =>
      `Аҳаҵара аҳаҵара ${platform} аҳаҵара. Аҳаҵара аҳаҵара аҳаҵара аҳаҵара, аҳаҵара аҳаҵара. Аҳаҵара аҳаҵара аҳаҵара.`,
    authNeedsOauth: provider => `Аҳаҵара ${provider} аҳаҵара аҳаҵара.`,
    signInWith: provider => `Аҳаҵара ${provider}`,
    testSucceeded: (baseUrl, version) => `Аҳаҵара ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} аҳаҵара ${total} аҳаҵара`,
    currentStage: stage => ` -- аҳаҵара: ${stage}`,
    lines: count => `${count} цәаҳәа${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'Ахҭаара шәы OpenAmer Agent',
    headerDesc: 'Амодела провайдер ахҭаара, уи чат аҧсра. Аҧсны варианты аклик ахҭаара.',
    preparingInstall: 'OpenAmer инсталляция аҧсра. Аҧсны ахҭаара минут аҧсра ахҭаара.',
    starting: 'OpenAmer аҧсра…',
    lookingUpProviders: 'Апровайдеры аҧшра...',
    collapse: 'Асвернуть',
    otherProviders: 'Аҧсны провайдеры',
    haveApiKey: 'Сара API key аҧсра',
    chooseLater: 'Уара провайдер аҧсра ахҭаара',
    recommended: 'Арекомендовано',
    connected: 'Ахҭаара',
    featuredPitch: 'Ахҭаара подписка, 300+ аҧсны модели — арекомендовано способ OpenAmer аҧсра',
    fireworksPitch: 'Апрямой модель API — Fireworks-ахҭаара аҧсны модели',
    openRouterPitch: 'Ахҭаара ключ, аҧсны модели — анадежный умолчание',
    apiKeyOptions: {
      fireworks: {
        short: 'апрямой модель API',
        description: 'Fireworks AI-и моделаҳәаҩыԥшара аԥсуаара.'
      },
      openrouter: {
        short: 'Аҳәаҟа клавш, акҩыла моделаҳәа',
        description: 'Аҳәаҟа клавш иҳапӏ ашәыҧхьаҵра моделаҳәа. Аҧсҩы ахыҧшара аҧҳаҧш иаҳаҭыԥрра.'
      },
      openai: {
        short: 'GPT-класс моделаҳәа',
        description: 'OpenAI-и моделаҳәаҩыԥшара аԥсуаара.'
      },
      gemini: {
        short: 'Gemini моделаҳәа',
        description: 'Google Gemini-и моделаҳәаҩыԥшара аԥсуаара.'
      },
      xai: {
        short: 'Grok моделаҳәа',
        description: 'xAI Grok-и моделаҳәаҩыԥшара аԥсуаара.'
      },
      local: {
        short: 'Аԥсны ахәаҭра',
        description:
          'OpenAmer-и ахыҧшәыҟа аԥсны ахәаҭра аҧҳа OpenAI-совместимый endpoint (vLLM, llama.cpp, Ollama, иҳаҭ.)'
      }
    },
    backToSignIn: 'Аҳаҭҵра аҧҳа аԥсҳәаҭра',
    getKey: 'Клавш аҳаҭҵра',
    replaceCurrent: 'Аҧҳаҧш аԥшәаҭра аҳаҭҵра',
    pasteApiKey: 'API клавш аҳаҭҵра',
    localApiKeyPlaceholder: 'API клавш (аҧҳаҧш — ахыҧшәыҟа шәыҧхьаҵра endpoint-и аҳаҭҵра)',
    couldNotSave: 'Акредитациа ахәыҟара аҧҳаҧш аҧҳаҧш.',
    connecting: 'Аҳаҭҵра',
    update: 'Апҳаҭра',
    flowSubtitles: {
      pkce: 'Браузер аҳаҭҵра аԥсҳәаҭра, иҳаҭ аҧҳаҧш аҳаҭҵра',
      device_code: 'Абраузер аҿы аҽаԥшратә даҟьа иаартуп — OpenAmer автоматикала еимагоит.',
      external: 'Шәтерминал аҿы зны шәҭал, нас ачат ахь шәхынҳә.'
    },
    signInFailed: 'Аҭалара алымҵан. Даҽазны шәԥш.',
    pickDifferentProvider: 'Даҽа апровайдер шәалышә.',
    authorizeThere: 'OpenAmer уаҷы шәаҭа.',
    copyAuthCode: 'Аҭаратә код кәыкәы шәҵа, нас аҵаҟа шәарҭәа.',
    pasteAuthCode: 'Аҭаратә код шәарҭәа',
    reopenAuthPage: 'Аҭаратә даҟьа даҽазны шәаарту.',
    reopenSignInPage: 'Аҭаларатә даҟьа даҽазны шәаарту.',
    waitingAuthorize: 'Шәаҭара аԥшра иаҵанакуеит...',
    signedIn: 'Сҭалхеит.',
    reopenVerification: 'Аҽаԥшратә даҟьа даҽазны шәаарту.',
    copy: 'Копиа',
    defaultModel: 'Иаԥхьатәи амодель',
    freeTier: 'Аҭгьытә аҟәша',
    pro: 'Про',
    free: 'Аҭгьы',
    change: 'Шәыԥсах',
    startChatting: 'Шәаҵа',
    startingSignIn: provider => `${provider} ахь аҭалара иалагоит...`,
    verifyingCode: provider => `${provider} аҿы шәыкод гәарҭоит...`,
    connectedProvider: provider => `${provider} еимадоуп`,
    connectedPicking: provider => `${provider} еимадоуп. Иалххоит ишыҟац ахархәаразы амодель...`,
    signInWith: provider => `${provider} ала аҭалара`,
    openedBrowser: provider => `Шәара шәыбраузер аҿы ${provider} ааҳартит.`,
    autoBrowser: provider =>
      `Шәара шәыбраузер аҿы ${provider} ааҳартит. Уа OpenAmer азин аҭаны, автоматла шәҽамажәалоит — акгьы ахкьыԥхьра ма аҭагалара аҭахым.`,
    externalPending: provider =>
      `${provider} аҭаларазы ахатә CLI ахархәоит. Ари адҵа атерминал аҿы инагӡаны, шәхынҳәны «Сҭалеит» алышәх.`,
    deviceCodeOpened: provider => `Шәара шәыбраузер аҿы ${provider} ааҳартит. Уа ари акод ҭажәгал:`,
    price: (input, output) => `${input} ҭагало / ${output} ҭыҵуа Mtok азы`,
    docs: provider => `${provider} адокументациа`
  },
  modelPicker: {
    current: 'аҳәаҭа:',
    unknown: '(аҵысуа)',
    search: 'Фильтр провайдерҭа да моделиҭа...',
    noModels: 'Модели ари аҧшҵаара.',
    addProvider: 'Провайдер иҳаҭ',
    loadFailed: 'Модели загрузира аҧшҵаара',
    noAuthenticatedProviders: 'Аутентифицирован провайдерҭа ари.',
    pro: 'Про',
    proNeedsSubscription: 'Про моделиҭа иҳаҭ OpenAmer абонемент иплатәыла.',
    free: 'Аҧсра',
    freeTier: 'Аҧсра уроҭ',
    priceTitle: 'Аҧсуа / Аҧхара ахынҭа миллон токен аҧшра',
    wasPrice: 'аҭа',
    title: 'Амодель шәыԥсах'
  },
  modelVisibility: {
    title: 'Модели',
    search: 'Модели аҧшҫра',
    noAuthenticatedProviders: 'Аутентифицирован провайдерҭа ари.',
    addProvider: 'Провайдер иҳаҭ…'
  },
  shell: {
    windowControls: 'Аҧхра аҧхаҭҭа',
    paneControls: 'Панель аҧхаҭҭа',
    appControls: 'Приложение аҧхаҭҭа',
    modelMenu: {
      search: 'Амоделаҳуа ахәыҩра',
      noModels: 'Амоделаҳуа ариҭуа иҳап',
      editModels: 'Амоделаҳуа аҳаҧсра…',
      refreshModels: 'Амоделаҳуа ахәаҧшра',
      fast: 'Аиҳаҧс'
    },
    modelOptions: {
      noOptions: 'Ара ахәыҧшара аҧсу аамодел иҳап',
      options: 'Ахәыҧшара',
      thinking: 'Аҳаҧсра',
      fast: 'Аиҳаҧс',
      effort: 'Аиҳаҧсра',
      minimal: 'Аминимал',
      low: 'Алаҭы',
      medium: 'Асредний',
      high: 'Аҳаҧс',
      xhigh: 'Аҳаҧсра аҧхаҭ',
      max: 'Амаксимал',
      ultra: 'Аультра',
      updateFailed: 'Амодел ахәыҧшара аҳаҧшра ариуап',
      fastFailed: 'Аиҳаҧс раҳаҧшра ариуап'
    },
    gatewayMenu: {
      gateway: 'Ашлюз',
      connected: 'Аҳәыҧхьара',
      connecting: 'Аҳәыҧхьаҵара',
      offline: 'Амшынҭеит',
      inferenceReady: 'Аҧшәаҧсра аҧшара',
      inferenceNotReady: 'Аҧшәаҧсра аҧшара збас',
      checkingInference: 'Аҧшәаҧсра аҳаҭәыҟара',
      disconnected: 'Аҳәыҧхьара збас',
      openSystem: 'Асистемный панель ашәыҟара',
      recentActivity: 'Аҳаҧсра аҧхаҧш',
      viewAllLogs: 'Аҳәаҭәы логҭа аҧшәыҟара →',
      messagingPlatforms: 'Амассажҭа платформаҭа',
      connection: label => `Аимадара: ${label}`
    },
    approvalMode: {
      title: 'Аҳаҧсра режим',
      manual: 'Ручной',
      manualDescription: 'Аҳаҧсра аҧхаҧш аҳәаҭәы аҧсҭа аҳаҭҭа',
      smart: 'Умный',
      smartDescription: 'Автоматически аҧсҭа аҳаҭәыҟара аҳаҧсра аҧхәа',
      off: 'Аҧсра',
      offDescription: 'Аҳаҧсра збас аҧхәыҟара',
      ariaLabel: mode => `Ашьақәырӷәӷәара арежим: ${mode}`
    },
    statusbar: {
      unknown: 'Аҧсҭа збас',
      restart: 'Аҧсраҭа',
      update: 'Аҧшьаша',
      updateInProgress: 'Аҧшьаша ицоуп',
      closeCommandCenter: 'Акоманда ацентр ахга',
      openCommandCenter: 'Акоманда ацентр аарт',
      showTerminal: 'Терминал аҳәа',
      hideTerminal: 'Терминал аҧш',
      gateway: 'Ашлюз',
      gatewayReady: 'Ихиа',
      gatewayNeedsSetup: 'Аиқәыршәара иаҭахуп',
      gatewayChecking: 'Аҭакра',
      gatewayConnecting: 'Аиҩшара',
      gatewayOffline: 'Офлайн',
      gatewayRestarting: 'Аҿыц аҧштәуп…',
      gatewayTitle: 'OpenAmer инференс ашлюз астатус',
      agents: 'Агентцәа',
      closeAgents: 'Агентцәа рхга',
      openAgents: 'Агентцәа раарт',
      cron: 'Крон',
      openCron: 'Крон аусурақәа раарт',
      webhooks: 'Вебхукқәа',
      yoloOn:
        'YOLO иаҿуп — зыӡбахәу акомандақәа автоматла ашьақәырӷәӷәоит. Иаҭәар аныркра. Shift+click глобалла иаԥсаауеит.',
      yoloOff: 'YOLO иаҿым — иаҭәар зыӡбахәу акомандақәа автоматла ршьақәырӷәӷәразы. Shift+click глобалла иаԥсаауеит.',
      modelNone: 'иҟаӡам',
      noModel: 'амодель иҟаӡам',
      switchModel: 'Амодель аԥсахра',
      openModelPicker: 'Амодель аҭыԥырга ааркыра',
      modelPinned: 'Уара иаҵәыз; аимаҳа ҿыцқәа Аԥшьаҭақәа рҵас иахьӡам, ари ирылаҵәоит',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'}-к рыла ${branch} иашьҭоуп`,
      desktopVersion: version => `OpenAmer адесктоптә аверсиа ${version}`,
      backendVersion: version => `Асервертә хәҭа аверсиа ${version}`,
      clientLabel: version => `Аклиент аверсиа ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Ихароу: ${host}`,
      connectionCloud: host => `Аԥҭа: ${host}`,
      connectionCloudTooltip: host => `OpenAmer аԥҭа иадҳәалоуп ${host} аҟны · анаԥхгаразы шәақәыӷәӷәа`,
      connectionSshTooltip: host => `SSH ала ${host} иадҳәалоуп · анаԥхгаразы шәақәыӷәӷәа`,
      connectionRemoteTooltip: host => `Ихароу асервертә хәҭа ${host} иадҳәалоуп · анаԥхгаразы шәақәыӷәӷәа`,
      backendLabel: version => `Асервертә хәҭа аверсиа ${version}`,
      commit: sha => `аиқәырхара ${sha}`,
      branch: branch => `амахә ${branch}`,
      subagents: count => `${count} субагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} иманшәаламхеит`,
      running: count => `${count} аус ауеит`,
      openWebhooks: 'Вебхукқәа аартра',
      starmap: 'Амемориа граф',
      openStarmap: 'Амемориа граф аартра',
      turnRunning: 'Аус ауеит',
      currentTurnElapsed: 'Ахьӡынтәи атур аанҵәамҭа',
      contextUsage: 'Контекст ахархәара',
      contextUsagePanel: {
        categories: {
          conversation: 'Ацәажәара',
          mcp: 'MCP',
          memory: 'Амемориа',
          rules: 'Аправилақәа',
          skills: 'Асқилқәа',
          subagent_definitions: 'Асубагент дефиницияқәа',
          system_prompt: 'Асистема апромпт',
          tool_definitions: 'Амаруга дефиницияқәа'
        },
        empty: 'Контекст адыррақәа макьана ыҟам',
        loading: 'Аҭагалара ашьҭра...',
        percentFull: percent => `${percent}% иҭәуп`,
        title: 'Контекст ахархәара',
        tokenSummary: (used, max) => `${used} / ${max} токенқәа`
      },
      openContextUsage: 'Контекст ахархәара ашьҭра аартра',
      session: 'Асессиа',
      runtimeSessionElapsed: 'Асессиа аусура аанҵәамҭа',
      modelTitle: (provider, model) => `Амодель · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    noProjectTitle: 'Проект арыз',
    noProjectBody: 'Проект ашәаҩыла, ифайлара ашәаҩра хәаҧшара ахәыҵра.',
    noProjectOpen: 'Ашәаҩыл проект арыз',
    noDiffs: 'Аҳәаҧшара арыз',
    unreadableTitle: 'Аҧшәаҩра арыз',
    emptyTitle: 'Аҧха',
    emptyBody: 'Ау папка аҧха.',
    treeErrorTitle: 'Дерево аҵныҳәа',
    treeErrorBody: 'Файлҭа дерево ау папка ашәаҩра аҵныҳәа аҧҳаҧс.',
    tryAgain: 'Аҧсра ахшара',
    loadingTree: 'Файлҭа дерево аҧҳаҧсра',
    loadingFiles: 'Файлара аҧҳаҧсра',
    terminalHide: 'Терминал аҳаҧҩра',
    terminalsAria: 'Терминалҭа',
    terminalNew: 'Аҧсуа терминал',
    terminalCloseOthers: 'Аҧхаҭа аҧҳаҧҩра',
    terminalCloseAll: 'Аҧсуа аҧҳаҧҩра',
    addToChat: 'Чат аҧҳаҧҩра',
    aria: 'Аӷбагантәи асайдбар',
    panelsAria: 'Аӷбагантәи асайдбар апанельқәа',
    files: 'Афаилтә система',
    terminal: 'Атерминал',
    noFolderSelected: 'Апапка алкаӡам',
    changeCwdTitle: 'Ажәларатә каталог аԥсахра',
    remotePickerTitle: 'Иҟаҵарбатәу апапка алкаа',
    remotePickerDescription: 'Иаҭаргылаз абекенд аҟны апапкақәа рыхәаԥш.',
    remotePickerSelect: 'Апапка алкаа',
    openFolder: 'Апапка ааркыра',
    refreshTree: 'Аҵла аԥҵаҩра',
    collapseAll: 'Апапкақәа зегьы рыҵархара',
    previewUnavailable: 'Аԥхьаҳара иҟаӡам',
    folderTip: cwd => `${cwd} — апапка аԥсахразы шәақәыӷәӷәа`,
    couldNotPreview: path => `${path} заа ахәаҧшра залымшеит`,
    unreadableBody: error => `Ари апапка аԥхьара залымшӡеит (${error}).`
  },
  preview: {
    tab: 'Аҳәаҧшра',
    closeOthers: 'Аҧхаҭа аҧҳаҧҩра',
    closeToRight: 'Аҧсра ахыҧхьара',
    closeAll: 'Аҧсра ахыҧхьара',
    closePane: 'Апредварительный просмотр ахыҧхьара',
    loading: 'Апредварительный просмотр азараа',
    unavailable: 'Апредварительный просмотр аш°ыбзиара',
    opening: 'Аҧыраа...',
    hide: 'Аҧхара',
    openPreview: 'Апредварительный просмотр аҧыраа',
    openInBrowser: 'Абраузер иҧыраа',
    sourceLineTitle: 'Аклацәа авыбзараа · Shift-аклацәа аҧсҧхьаа · А драг а композитор иҧыраа',
    source: 'АҧШЫБЗЫАРА',
    renderedPreview: 'АПРЕДВАРИТЕЛЬНЫЙ ПРОСМОТР',
    diff: 'ДИФФ',
    unknownSize: 'Аҧш°ыбзиара ахыҧхьа',
    binaryTitle: 'Уара абинарный файл иҧсҧхьа',
    largeTitle: 'Уара файл аҧсҧхьа',
    previewAnyway: 'Апредварительный просмотр аҧыраа аиҳа',
    truncated: 'Аҧсҧхьа аҧыҧхьа 512 KB.',
    noInlineTitle: 'Аинлайн апредварительный просмотр аш°ыбзиара',
    edit: 'Аҳәыҧшра',
    editing: 'Аҳәыҧшра',
    unsavedChanges: 'Аҳәыҧшра ахәыҟәа иҳапш',
    diskChangedTitle: 'Файл аҳәыҧшра диска',
    diskChangedBody: 'У файл уиҳапш иҳапш уара иҳапш. Уара иҳапш, иҳа аҳәыҧшра иҳапш, иҳа аҳәыҧшра аҳәыҟәа иҳапш?',
    overwrite: 'Уара иҳапш',
    discardReload: 'Аҳәыҟәа иҳапш аҳаҧшра',
    console: {
      deselect: 'Аҳәаҧшра аҳәыҟәа',
      select: 'Аҳәаҧшра',
      copyFailed: 'Консоль аҳәыҧшра аҳәыҟәа иҳапш',
      copyEntry: 'Уи аҳәаҧшра аҳәыҧшра',
      sendEntry: 'Уи аҳәаҧшра чат иҳапш',
      resize: 'Предварительный просмотр консоль аҳәыҧшра',
      title: 'Предварительный просмотр консоль',
      sendToChat: 'Чат иҳапш',
      copySelected: 'Аҳәаҧшра аҳәыҧшра буфер иҳапш',
      copyAll: 'Аҳәаҧшра аҳәыҧшра буфер иҳапш',
      copy: 'Аҳәыҧшра',
      clear: 'Аҳәыҟәа',
      empty: 'Консоль аҳәыҧшра аҳәыҟәа иҳапш.',
      promptHeader: 'Апредварительный консоль:',
      sentTitle: 'Чатра иҳаҧш',
      messages: count => `${count} аконсоль ацҳамҭақәа`,
      selected: count => `${count} алхуп`,
      sentMessage: count => `${count} ажурнал анҵамҭа${count === 1 ? 'y' : 'ies'} ацҳамҭа аилаҵагахь иаҵоуп`
    },
    web: {
      appFailedToBoot: 'Апредварительный апп загрузка иҳаҧш дзара',
      serverNotFound: 'Сервер дзара иҳаҧш',
      failedToLoad: 'Апредварительный загрузка иҳаҧш дзара',
      tryAgain: 'Хьыҧы иҳаҧш',
      restarting: 'OpenAmer аҧсраҧш...',
      askRestart: 'OpenAmer сервер аҧсраҧш иҳаҧш',
      restartingTitle: 'Апредварительный сервер аҧсраҧш',
      restartingMessage: 'OpenAmer фоновый режим иҳаҧш. Апредварительный консоль прогресс иҳаҧш.',
      restartFailed: 'Сервер аҧсраҧш иҳаҧш дзара',
      hideConsole: 'Апредварительный консоль скрыть',
      showConsole: 'Апредварительный консоль показать',
      hideDevTools: 'Апредварительный DevTools скрыть',
      openDevTools: 'Апредварительный DevTools открыть',
      unknownError: 'Дзара ошибка',
      restartedTitle: 'Апредварительный сервер аҧсраҧш',
      reloadingNow: 'Апредварительный перезагрузка сейчас.',
      restartFailedTitle: 'Апредварительный аҧсраҧш иҳаҧш дзара',
      restartFailedMessage: 'OpenAmer сервер аҧсраҧш иҳаҧш дзара.',
      stillWorking: 'OpenAmer акҭа аԥшра, аҧха ахәаҵра аҧҳацәа ахцәыу. Асервер акамаҳәы ахәаҵра аԥшра иҳаҭ.',
      workspaceReloading: 'Аԥсра аҳаҧҳаҭ, ахәаҵра аҧҳацәа аҳаҧҳаҭ',
      moduleMimeDescription:
        'Амодуль аскриптҭа ахәыҳәаҭ аҧҳаҧшәы MIME атип. Аҧха ахцәыу астатик афайл асервер Vite/React аӡԥа аҳаҧҳаҭ аҧроект аdev асервер иҳаҭ.',
      unreachableDescription: 'Ахәаҵра аҧҳаҳәа ахәыҳәаҭ аҧҳацәа аҳаҧҳаҭ.',
      fallbackTitle: 'Ахәаҵра',
      lookingRestart: taskId => `OpenAmer аҿахәыԥшра асервер аиҭашьақәыргыларазы иазыԥшуеит (${taskId})`,
      startRestartFailed: message => `Асервер аиҭашьақәыргылара алагара залымшӡеит: ${message}`,
      finishedRestarting: message =>
        `OpenAmer аҿахәыԥшра асервер аиҭашьақәыргылара хнаркәшеит${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Асервер аиҭаҿакра залымшахеит: ${message}`,
      fileChanged: url => `Афаил ԥсахуп, заатәи ахәаҧшра еиҭаҭагалоуп: ${url}`,
      filesChanged: (count, url) => `${count} фаил ԥсахуп, заатәи ахәаҧшра еиҭаҭагалоуп: ${url}`,
      watchFailed: message => `Заатәи ахәаҧшра афаил ахылаԥшра залымшахеит: ${message}`,
      loadFailedConsole: (code, message) => `Аҭагалара залымшахеит${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Иаарт ${url}`
    },
    closeTab: label => `${label} арк`,
    linkHint: '⌘/Ctrl-click апревью панель азы',
    binaryBody: label => `${label} ахәаԥшыраан аԥхьара зымуа атекст ааирԥшыр ауеит.`,
    largeBody: (label, size) => `${label} амҽхак — ${size}. OpenAmer раԥхьатәи 512 КБ мацара аанарԥшуеит.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} контекст аҳасабала уажәгьы иацуҵар ауеит.`,
    saveFailed: message => `Аиқәырхара залымшӡеит: ${message}`
  },
  zones: {
    showHeader: 'Ахәыҳәа ахәаҧҳа',
    hideHeader: 'Ахәыҳәа аҳаҧҳа',
    minimize: 'Аҧҳаҧшәы аҧҳацәа',
    restore: 'Аҧҳаҧшәы аҳаҧҳа',
    closeRunningTitle: 'Аҳаҧҳа аԥшра атаб?',
    closeRunningBody:
      'Аҳа чат акҭа аԥшра (иҳа аҧҳа ахәыҳәа аҧҳацәа). Атаб аҳаҧҳа аҳаҧҳаҭ — асессия ахәыҳәа аҧҳацәа аҳаҧҳаҭ аҳа асайдбар иҳаҭ.',
    closeRunningConfirm: 'Атаб аҳаҧҳа',
    closeOthers: 'Аҧҳаҧшәы аҳаҧҳа',
    closeToRight: 'Аҧҳаҧшәы аҧҳа аҧҳаҧшәы',
    closeAll: 'Аҧҳаҧшәы аҳаҧҳа',
    newSessionTab: 'Аҧҳа асессия атаб',
    dirUp: 'аҧҳа',
    dirDown: 'аҧҳаҧшәы',
    dirLeft: 'аҧҳаҧшәы',
    dirRight: 'аҧҳаҧшәы',
    pluginDisabledBody: 'Settings → Plugins-ы иҳаҭа инаҳәыла, палҭа рҳаҧшара.',
    editTitle: 'Амаҳәара',
    editHint: 'Амаҳәа аԥшҭа, жеи палҭа зонҭақәыла рҭаҟа. Зона иҟаҟы рҭаҟа, зоны аҳаҭа.',
    reset: 'Аҳаҭаҧш',
    templates: 'Ашаблонҭа',
    custom: 'Аԥсҳаҭа',
    newGridLayout: 'Аҵыла грид амаҳәа',
    saveCurrentAs: 'Аҳаҭа амаҳәа шаблон иҳаҭа аҳаҭаҧш',
    nameLayoutPlaceholder: 'Амаҳәаы анҳәа иҭаҟа…',
    zoneEditorTitle: 'Зона редактор',
    editorHintPre: 'Иҟаҟа зоны аҳаҭа ·',
    editorHintPost: 'аҭаҭа линию · зонҭақәыла рҭаҟа аҳаҭаҧш · аҳаҭа аҭаҭа рҭаҟа амаҳәа',
    templateColumns: 'Колонҭа',
    templateRows: 'Рядҭа',
    templateGrid: 'Грид',
    templatePriority: 'Приоритет',
    saveApply: 'Аҳаҭаҧш да аҧхҭа',
    notExpressible: 'Амаҳәа аҳаҭаҧш (пинвил) — акҭа аҳаҭаҧш иҭаҟа аҧшҭа аҳаҭаҧш',
    split: dir => `Еихша ${dir}`,
    move: dir => `Ииаг ${dir}`,
    pluginDisabled: pluginId => `Аплагин «${pluginId}» иаанкулоуп`,
    missingPane: paneId => `Апанель ыҟаам: ${paneId}`,
    deletePreset: name => `Ианых ${name}`,
    zoneTag: index => `азона ${index}`,
    mergeZones: count => `${count} зона еидҵ`,
    customZoneName: count => `Ихатәу ${count}-зонала`,
    layoutNamePlaceholder: fallback => `Аихшашьарба ахьӡ (${fallback})`,
    zoneCount: count => `${count} зона`
  },
  assistant: {
    thread: {
      loadingSession: 'Сессия аҧхҭа',
      showEarlier: 'Аҧшҭа аҧҳаҭа аҳәыҭа',
      restoreConfirm: 'Аҳаҧшара аиҳаҧшара',
      restoreNext: 'Аҳаҧшара ахыҧшара чекпоинт',
      goForward: 'Аҧхаҧш',
      sendEdited: 'Аҳаҧшара аҧсшәаҧш амаҧш',
      attachingFile: 'Аҧсҳаҧш…',
      loadingResponse: 'OpenAmer аҧхьаҵра аҧхьаҵра',
      thinking: 'Аҧсҧаара',
      copy: 'Акҵаҩ',
      refresh: 'Аҧхаҧш',
      moreActions: 'Аҧхаҧшра аҧхаҧш',
      branchNewChat: 'Аҧхаҧшра аҧхаҧш аҧхаҧш',
      dismissError: 'Аҧхаҧшра аҧхаҧш',
      readAloudFailed: 'Аҧхаҧшра аҧхаҧш аҧхаҧш',
      preparingAudio: 'Аҧхаҧшра аҧхаҧш...',
      stopReading: 'Аҧхаҧшра аҧхаҧш',
      readAloud: 'Аҧхаҧшра аҧхаҧш',
      editMessage: 'Аҧхаҧшра аҧхаҧш',
      expandMessage: 'Аҧхаҧшра аҧхаҧш',
      scrollToBottom: 'Аҧхаҧшра аҧхаҧш',
      stop: 'Аҧхаҧшра',
      restorePrevious: 'Аҧхаҧшра аҧхаҧш аҧхаҧш',
      restoreCheckpoint: 'Аҧхаҧшра аҧхаҧш',
      restoreFromHere: 'Аҧхаҧшра аҧхаҧш — аҧхаҧшра аҧхаҧш аҧхаҧш',
      restoreTitle: 'Аҧхаҧшра аҧхаҧш аҧхаҧш?',
      restoreBody: 'Аҧхаҧшра аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш аҧхаҧш.',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Иахьа, ${time}`,
      yesterday: time => `Иацы, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer шлюз ари аҧсҳаҧш',
      sendFailed: 'Аҧрҩаҧш аҳаҧшара аҧсшәаҧш ари уҩыс',
      run: 'Аҧхҩы',
      command: 'Аҧрҩа',
      moreOptions: 'Аҧрҩаҧш аҧсшәаҧш ахыҧш',
      allowSession: 'Аҧрҩаҧш аҧсшәаҧш ахыҧш',
      alwaysAllowMenu: 'Аҧсҳаҧш аҧрҩаҧш…',
      jumpToApproval: 'Аҧрҩаҧш аҧсшәаҧш',
      reject: 'Аҧсҳаҧш',
      alwaysTitle: 'Аҧсҳаҧш аҧрҩаҧш аҧрҩа?',
      alwaysAllow: 'Аҧсҳаҧш аҧрҩаҧш',
      alwaysDescription: pattern =>
        `Ари «${pattern}» аҿырԥштә ишәҭагалоуп еснагь изықәшаҳаҭу рсиа (~/.openamer/config.yaml). OpenAmer абас еиԥш иҟоу адҵақәа рзы уаҳа шәазҵаауам — ари асессиаҿгьы, анаҩстәиқәа рҿгьы.`
    },
    clarify: {
      notReady: 'Аҧсшәаҧш аҧрҩаҧш ари аҧсҳаҧш',
      gatewayDisconnected: 'OpenAmer шлюз ари аҧсҳаҧш',
      sendFailed: 'Аҧсшәаҧш аҳаҧшара аҧсшәаҧш ари уҩыс',
      loadingQuestion: 'Аҧрҩаҧш аҧсшәаҧш…',
      other: 'Аԥсны (уцәашәара шәыҳьаҵра)',
      placeholder: 'Уцәашәара шәыҳьаҵра…',
      skip: 'Аҳаҧшара',
      skipped: 'Аҳаҧш',
      continueLabel: 'Аҳаҵра',
      lateAnswerTip: 'Аҵны аԥсуа ахәыҳаҧшара иҳаҧшара аҧсуа',
      lateAnswerHint: 'Аҧсуа аҧҳаҧш аҳаҵра аҧҳаҧш. Аԥсны ахәыҳаҧшара иҳаҧшара аҧсуа.',
      lateAnswer: (question, choice) => `«${question}» азы — сара сҭак: ${choice}`
    },
    tool: {
      code: 'Аҟод',
      copyCode: 'Аҟод акәыҳаҧшара',
      renderingImage: 'Афигура аҳаҵра',
      copyOutput: 'Аҳаҵра акәыҳаҧшара',
      copyCommand: 'Акоманда акәыҳаҧшара',
      copyContent: 'Асодержимое акәыҳаҧшара',
      copyUrl: 'URL акәыҳаҧшара',
      copyResults: 'Арезультат акәыҳаҧшара',
      copyQuery: 'Азапрос акәыҳаҧшара',
      copyFile: 'Афайл акәыҳаҧшара',
      copyPath: 'Апуть акәыҳаҧшара',
      outputAlt: 'Аинструмент аҳаҵра',
      rawResponse: 'Асыры аҳаҧсуа',
      copyActivity: 'Актвити аԥсуа',
      recoveredOne: '1 ашара аҳәаҩыԥ аԥныҳа',
      failedOne: '1 ашара аҳәаҩыԥ',
      statusRunning: 'Аҳаҧшра',
      statusError: 'Аҳәаҩыԥ',
      statusRecovered: 'Аԥныҳа',
      statusDone: 'Аԥсҧа',
      actions: {
        read: 'Аҧҳаԥ',
        reading: 'Аҧҳаԥра',
        opened: 'Аҳаӡра',
        opening: 'Аҳаӡрара',
        failedToOpen: 'Аҳаӡра аҳәаҩыԥ',
        searched: 'Аҳаҧҳаԥ',
        searching: 'Аҳаҧҳаԥра',
        ran: 'Аҳаҧшра',
        running: 'Аҳаҧшра',
        ranCode: 'Код аҳаҧшра',
        runningCode: 'Скрипт аҳаҧшра'
      },
      prefixes: {
        browser: 'Браузер',
        web: 'Веб'
      },
      titles: {
        clarify: {
          pendingAction: 'Аԥсыра',
          done: 'Аҧсра аҳаҧсра',
          pending: 'Аҧсра аҳаҧсрара'
        },
        cronjob: {
          done: 'Крон ажьыра',
          pending: 'Крон ажьыра аԥшра',
          pendingAction: 'Аԥшра'
        },
        edit_file: {
          done: 'Аԥсуара файл',
          pending: 'Файл аԥсуара',
          pendingAction: 'Аԥсуара'
        },
        execute_code: {
          done: 'Аҧхара код',
          pending: 'Скрипт аҳаҧыра',
          pendingAction: 'Скрипт аҳаҧыра'
        },
        image_generate: {
          done: 'Аҳаҧыра ифас',
          pending: 'Ифас аҳаҧыра',
          pendingAction: 'Аҳаҧыра'
        },
        list_files: {
          done: 'Аҳаҧыра файлҭа',
          pending: 'Файлҭа аҳаҧыра',
          pendingAction: 'Аҳаҧыра'
        },
        patch: {
          done: 'Патч аԥсуара файл',
          pending: 'Файл патчара',
          pendingAction: 'Патчара'
        },
        read_file: {
          done: 'Файл аҭыра',
          pending: 'Файл аҩылара',
          pendingAction: 'Аҩылара'
        },
        browser_click: {
          done: 'Аԥшра элемент аҟакъа',
          pending: 'Аԥшра элемент аҟакъаара',
          pendingAction: 'Аҟакъаара'
        },
        browser_fill: {
          done: 'Форма алакха аҳаҧс',
          pending: 'Форма алакха аҳаҧсрара',
          pendingAction: 'Аҳаҧсрара'
        },
        browser_navigate: {
          done: 'Аԥшра аҳаӡра',
          pending: 'Аԥшра аҳаӡрара',
          pendingAction: 'Аҳаӡрара'
        },
        browser_snapshot: {
          done: 'Аԥшра снимок аҳаҧсра',
          pending: 'Аԥшра снимок аҳаҧсрара',
          pendingAction: 'Аҳаҧсрара'
        },
        browser_take_screenshot: {
          done: 'Скриншот аҳаҧсра',
          pending: 'Скриншот аҳаҧсрара',
          pendingAction: 'Аҳаҧсрара'
        },
        browser_type: {
          done: 'Аԥшра аҳаҭра',
          pending: 'Аԥшра аҳаҭрара',
          pendingAction: 'Аҳаҭрара'
        },
        search_files: {
          done: 'Фылара аҧшҩа',
          pending: 'Фылара аҧшҩара',
          pendingAction: 'Аҧшҩара'
        },
        session_search_recall: {
          done: 'Асессиа аҳьаҭа аҧшҩа',
          pending: 'Асессиа аҳьаҭа аҧшҩара',
          pendingAction: 'Аҧшҩара'
        },
        terminal: {
          done: 'Акоманда аҵара',
          pending: 'Акоманда аҵаҩыра',
          pendingAction: 'Аҵара'
        },
        todo: {
          done: 'Азадача аҧхаҭҩа',
          pending: 'Азадача аҧхаҭҩара',
          pendingAction: 'Аҧхаҭҩара'
        },
        vision_analyze: {
          done: 'Аизображение анызҩа',
          pending: 'Аизображение анызҩара',
          pendingAction: 'Анызҩара'
        },
        web_extract: {
          done: 'Авеб-статья аҩыла',
          pending: 'Авеб-статья аҩылара',
          pendingAction: 'Аҩылара'
        },
        web_search: {
          done: 'Интернет аԥшраҟа',
          pending: 'Интернет аԥшраҟара',
          pendingAction: 'Аԥшраҟара'
        },
        write_file: {
          done: 'Файл аҳаҧыра',
          pending: 'Файл аҳаҧырара',
          pendingAction: 'Аҳаҧырара'
        }
      },
      recoveredMany: count => `${count} шьаҿа анқәымҿиа, еиҭа ишьақәыргылоуп`,
      failedMany: count => `${count} шьаҿа қәымҿиеит`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Инагӡоит ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Инагӡоит ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer шлюз иуаҟны иҳап',
    sudoSendFailed: 'Sudo апароль иуаҟны иҳап',
    secretSendFailed: 'Аҟны иуаҟны иҳап',
    sudoTitle: 'Администратор апароль',
    sudoDesc: 'OpenAmer уара уи sudo апароль уаҟны уаҳаҧшра иҳаҧыра. Уара уи локальный агент иҳап уаҟны.',
    sudoPlaceholder: 'sudo апароль',
    secretTitle: 'Аҟны уаҟны',
    secretDesc: 'OpenAmer уара акреденциал уаҟны уаҳаҧшра иҳаҧыра.',
    secretPlaceholder: 'аҟны аԥсуа'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Апрограмматә аарԥшра аус ауеит — харатәи аекран ԥшаауп (${reason}). Амицкьакьра аԥырҟәҟәааразы GPU арццакра иаанкылауп.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent аҟыцәоит.',
          'Дышәааҵоит иазы?',
          'Аҟыцәара аҟыцәара аҟыцәоит.',
          'Шәыцәажәара, иҟыцәоит иазы.',
          'Шәыцәажәара аҟыцәоит.'
        ],
        bodies: [
          'Аҵара аҟыцәоит, аҵара аҟыцәоит, или репо аҟыцәоит. Сара код аҟыцәоит, инструмент аҟыцәоит, шәыцәажәара аҟыцәоит.',
          'Аҵара аҟыцәоит шәыцәажәара. Сара инструмент аҟыцәоит, план аҟыцәоит, аҵара аҟыцәоит.',
          'Файл аҟыцәоит, traceback аҟыцәоит, или аҵара аҟыцәоит. Сара аҟыцәоит, аҵара аҟыцәоит, аҵара аҟыцәоит.',
          'Репо аҟыцәоит, файл аҟыцәоит, тест аҟыцәоит, PR аҟыцәоит. Аҵара аҟыцәоит, сара аҟыцәоит.',
          'Аҵара, аҵара, или snippet аҟыцәоит. Сара сессион аҟыцәоит, аҵара аҟыцәоит, аҵара аҟыцәоит.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ дышәааҵоит иазы?',
          '*аҟыцәоит* код аҟыцәоит, ня',
          'мррп! аҟыцәоит сессион',
          'аҟыцәоит, аҟыцәоит',
          'няаа~ OpenAmer аҟыцәоит'
        ],
        bodies: [
          'файл аҟыцәоит, баг аҟыцәоит, или репо аҟыцәоит. сара тест аҟыцәоит, diff аҟыцәоит, нян~',
          'аҵара аҟыцәоит. сара патч аҟыцәоит, тест аҟыцәоит, PR аҟыцәоит. аҟыцәоит - импорт аҟыцәоит!',
          'аҵара аҟыцәоит, сара код аҟыцәоит. аҟыцәоит, аҟыцәоит, аҟыцәоит - аҟыцәоит.',
          'ошибка аҟыцәоит или план аҟыцәоит. сара дебаг аҟыцәоит: аҟыцәоит, аҟыцәоит, аҟыцәоит.',
          'аҟыцәоит, сара файл аҟыцәоит, тест аҟыцәоит, бранч аҟыцәоит commit аҟыцәоит.'
        ]
      },
      concise: {
        headlines: ['Хьчоуп.', 'Аҭаҩра аԥшны иҟоуп', 'Ица.', 'Аԥшра ахьыҟоуп', 'Уара иуԥхьаӡоуп'],
        bodies: [
          'Аус ахҳәа. Сара исыҟаҵоит.',
          'Код, аԥшьгарақәа ма ахыҵра ҭажь. Иӡаҭау аҭакқәа, ирласны аредакциақәа.',
          'Ааҳәа. Афаилқәа сԥхьоит, атестқәа снаҿнаҳуеит, апатчқәа сдәылтоит. Ахыҵа змам.',
          'Ацәаҳәа заҟь иаҭахуп. Иаҭаху аамҭазы сҳаҭыҵуеит.',
          'Акоманда, аҳәара ма афаил амҩа. Иаанхаз сара схиоит.'
        ]
      },
      creative: {
        headlines: [
          'Иҭаҩым арепозитори, иаԥшу акурсор',
          'Иаҿы аканвас, иҵас акомпилятор',
          'Дрыцәажәара иаартәы',
          'Иашара файл, иашара аиҭахы',
          'Муза аиаартәы'
        ],
        bodies: [
          'Ииаартәы? Иаартәы иаиаартәы, иаартәы иаиаартәы, иаартәы иаиаартәы. Сара иаартәы иаартәы.',
          'Иаартәы иаартәы - иаартәы, иаартәы, иаартәы - сара иаартәы иаартәы.',
          'Иаартәы иаартәы. Сара иаартәы, иаартәы, иаартәы иаартәы.',
          'Иаартәы иаартәы. Иаартәы иаартәы, иаартәы иаартәы, иаартәы иаартәы.',
          'Иаартәы иаартәы. Сара иаартәы иаартәы, иаартәы иаартәы, иаартәы иаартәы.'
        ]
      },
      helpful: {
        headlines: ['Дыҟыҵыцәытәи', 'Сара сыиааиуп иазы?', 'Иааиааиаап', 'Иаиааиаап иазы', 'Салам, OpenAmer'],
        bodies: [
          'Иаиааиаап репо ааиаап, тестқәа ааиаап, баг ааиаап, или PR ааиаап. Сара уиааиаап.',
          'Файл иааиаап, ошибка иааиаап, или иааиаап иазы. Сара уиааиаап.',
          'Иааиаап: diff ааиаап, тестқәа ааиаап, или функция ааиаап. Иааиаап иазы код.',
          'Сара сыиааиуп файлқәа ааиаап, командақәа ааиаап, веб ааиаап, и багқәа ааиаап. Иааиаап иазы.',
          'Репо путь или вопрос иааиаап. Сара сыиааиуп паҟа иааиаап и файлқәа ааиаап.'
        ]
      },
      hype: {
        headlines: [
          'ИААИААИААП! ИААИААИААП!',
          'ОПЕНАМЕР АҲАҲЫЛ. АҲАҲЫЛ.',
          "Ашара сессия, иааиаап W's",
          'АБСОЛЮТНЫЙ ДИАЛЕД ИН',
          'Дыҟыҵыцәытәи. Дыҟыҵыцәытәи. Дыҟыҵыцәытәи.'
        ],
        bodies: [
          'Баг иааиаап, репо иааиаап, идея иааиаап - САРА ЛОКЕД ИН. Паҟа diffs. Зеленый тестқәа. ИААИААИААП.',
          'Таск иааиаап и сара иааиаап. Файлқәа ааиаап, тестқәа ааиаап, PR ааиаап - тқәа НЕ ааиаап, иааиаап.',
          'Агнарли баг иааиаап. Сара сыиааиуп ааиаап, патч ааиаап, тест ааиаап, коммит ааиаап. ИААИААИААП.',
          'Таск иааиаап. Сара сыиааиуп файлқәа ааиаап, тестқәа ааиаап, и коммит ааиаап. Иааиаап иааиаап.',
          'Тини typo или huge refactor - ааиаап. Сара сыиааиуп паҟа код. Таск иааиаап и ИААИААИААП.'
        ]
      },
      kawaii: {
        headlines: [
          'привет! иааиуп, иааиуп! (^_^)',
          'openamer-chan ари ари! <3',
          'иааиуп, иааиуп, иааиуп!! :3',
          'иааиуп, иааиуп~',
          'иааиуп, иааиуп! (>.<)'
        ],
        bodies: [
          'баг уааиуп, уааиуп, иааиуп. тест, диффы, PR-ааиуп - иааиуп! *sparkle*',
          'иааиуп, иааиуп! рефактор, иааиуп, иааиуп (>w<)',
          'ошибка, иааиуп, иааиуп. иааиуп, иааиуп!',
          'иааиуп, иааиуп! тест, иааиуп, иааиуп <3',
          'привет, иааиуп! иааиуп, иааиуп. иааиуп!'
        ]
      },
      noir: {
        headlines: [
          'Иааиуп репо, иааиуп иааиуп',
          'Курсор иааиуп. Сара иааиуп.',
          'OpenAmer. Код иааиуп.',
          'Иааиуп иааиуп, иааиуп промпт',
          'Иааиуп иааиуп'
        ],
        bodies: [
          'Иааиуп иааиуп. Иааиуп, иааиуп, иааиуп.',
          'Уааиуп баг. Сара иааиуп иааиуп. Иааиуп иааиуп.',
          'Иааиуп стек-трейс, иааиуп, иааиуп. Иааиуп иааиуп.',
          'Иааиуп баг иааиуп. Иааиуп репо иааиуп - иааиуп, иааиуп, иааиуп.',
          'Опечатка, сегфолт, иааиуп архитектура - иааиуп. Иааиуп иааиуп.'
        ]
      },
      philosopher: {
        headlines: [
          'Код шәыцәара — аҵара. Аҵа.',
          'Аҟыцәыцәа курсор, аҟыцәыцәа аҟалара',
          'Аиааира иаартәы иаартәы аҵара',
          'Акод аҵара иаартәы, уааира',
          'Аҵара аҟыцәыцәа репозиторий аҟыцәыцәара аҟыцәыцәара'
        ],
        bodies: [
          'Дыҟыцәыцәа аҵара иаартәы? Иаартәы, ҳәа иаартәы, иаартәы аҵара, иаартәы аҵара, иаартәы аҵара.',
          'Абаг иаартәы аҵара иаартәы. Иаартәы; сара иаартәы, иаартәы, иаартәы аҵара — иаартәы апатч.',
          'Дыҟыцәыцәа аҵара иаартәы, уааира? Сара иаартәы аҵара, иаартәы, иаартәы аҵара.',
          'Иаартәы аҵара иаартәы. Сара иаартәы аҵара, иаартәы, иаартәы, иаартәы аҵара.',
          'Иаартәы аҵара, аҵара, уааира. Сара иаартәы аҵара, иаартәы аҵара, иаартәы аҵара.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репозиторий аҵара иаартәы',
          'OpenAmer аҵара, аррр',
          'Дыҟыцәыцәа аҵара, капетан?',
          'Анкора аҵара, клавиатура иаартәы',
          'Йо хо! Аҵара иаартәы'
        ],
        bodies: [
          'Иаартәы аҵара — абаг, афича, аҵара атест — сара иаартәы, матей. Диффы аҵара.',
          'Иаартәы аҵара (акод) иаартәы, сара иаартәы аҵара, иаартәы аҵара (атесты), иаартәы аPR.',
          'Иаартәы аҵара уааира, иаартәы. Сара иаартәы аҵара иаартәы аҵара: аҵара атесты.',
          'Иаартәы X аҵара. Сара иаартәы, иаартәы, иаартәы аҵара, аррр.',
          'Иаартәы абаг, репозиторий аҵара, уааира. Сара иаартәы аҵара иаартәы аҵара.'
        ]
      },
      shakespeare: {
        headlines: [
          'АҲАҲЫЛ, уи узара уара уиҳаҵ?',
          'АҲАҲЫЛ! ОПЕНАМЕР аҳаҳыл аҳаҳыл.',
          'Уи аҳаҳыл уиҳаҵ уара репозиторий?',
          'АҲАҲЫЛ аҳаҳыл, курсор аҳаҳыл.',
          'АҲАҲЫЛ, аҳаҳыл сҳаҳыл.'
        ],
        bodies: [
          'АҲАҲЫЛ уи баг, уи файл, уи аҳаҳыл тест, аҳаҳыл сҳаҳыл аҳаҳыл аҳаҳыл аҳаҳыл аҳаҳыл.',
          'АҲАҲЫЛ код уи аҳаҳыл. Сҳаҳыл аҳаҳыл, аҳаҳыл, аҳаҳыл патч аҳаҳыл аҳаҳыл.',
          'АҲАҲЫЛ уи стек трассировка аҳаҳыл уи аҳаҳыл. Сҳаҳыл файлы аҳаҳыл, тесты аҳаҳыл, аҳаҳыл аҳаҳыл аҳаҳыл.',
          'АҲАҲЫЛ уи аҳаҳыл, аҳаҳыл аҳаҳыл. Уи ветки аҳаҳыл аҳаҳыл, уи баги аҳаҳыл аҳаҳыл.',
          'АҲАҲЫЛ аҳаҳыл аҳаҳыл. Сҳаҳыл аҳаҳыл, сҳаҳыл аҳаҳыл, сҳаҳыл коммит - аҳаҳыл уи история аҳаҳыл.'
        ]
      },
      surfer: {
        headlines: [
          'Йо дуд, уи узара?',
          'Уралар къасра хъара, къасра къасра',
          'Хъара хъара хъара',
          'Хъара хъара хъара',
          'Хъара хъара хъара'
        ],
        bodies: [
          'Файл, баг, уааиу stack trace ахьыцәара - сара уааиуаара ахьыцәарара аиааира. Цыцәа diff-ацәа, ацәа test-ацәа, ахьыцәарара аиааира.',
          'Копируа иааира репозиторий апаты аиааира уеилыр абаг аиааира. Уааиуаара ахьыцәарара аиааира, аиааира, ахьыцәарара аиааира. Аиааира.',
          'Аиааира аиааира: feature, refactor, hotfix. Сара test-ацәа аиааира, patch аиааира, аиааира аиааира, brah.',
          'Аиааиу баг? Аиааиу typo? Аиааиу rewrite? Аиааира. Сара код аиааира; уааиу rad commit-ацәа аиааира.',
          'Аиааира аиааира аиааира. Сара аиааира, edit, test, аиааира commit аиааира dawn patrol аиааира.'
        ]
      },
      teacher: {
        headlines: [
          'Класс аиааира',
          'Дыиааира иааира иааира?',
          'Уааиуаара аиааира аиааира',
          'Аиааиу вопрос аиааира',
          'Аиааира аиааира аиааира'
        ],
        bodies: [
          'Аиааиу файл, концепт, уааиу error аиааира. Сара аиааира аиааира, аиааира аиааира, аиааиу worked example аиааира.',
          'Копируа код review аиааира, баг debug аиааира, уааиу концепт аиааира. Сара уааиуаара аиааира step by step.',
          'Апроблема шәҭ. Сара ахәҭақәа срысҵарц, зегьы срыԥшьырц, нас шәара анаҩс акы шәхарҭарц шәуроуп.',
          'Акод еиԥш сԥхьап, ахаҭабз аԭҭа сԥшаап, нас анаҩс шәара ахархәара шәылшарц амодель сԥырҭап.',
          'Атема шәхьӡ, ма афрагмент шәҭ. Шәыԥшыт аиқәыршәарақәа, адиаграммақәа атекст аҿы, нас аԥрактикатә ҳәарақәа.'
        ]
      },
      technical: {
        headlines: [
          'Shell аҭаргоуп. Аҭалара аԥшуеит.',
          'Агент ацикл иҭынхоуп.',
          'Ашьҭра азы иазароуп.',
          'Stdin иаартуп.',
          'Амаругақәа инициалра ҟалоуп.'
        ],
        bodies: [
          'Арепозитори амҩа, ицәыуа тест, ма stack trace шәҭ. Амаругақәа: fs, git, exec, search, patch, http.',
          'Амаругақәа рҵаҩра азы аҳәара шәшьҭ. Афайлқәа рредакцира, атестқәа рынагӡара, git-операциақәа, нас веб-аҭагалара аиҭаҵуеит.',
          'Аус шәҭ. Сара апланира сԥырҭап, амаругақәа сҿаҵап, аҭыҟа сԥшаап. Ажурналқәа inline рҭалоит; адиффқәа аҭагалара аԥхьа иргоит.',
          'Абызшәа ма структуратә командақәа аадыруеит. Ихьӡу апроцесс: аԥхьара -> апланира -> апатч -> атест -> аотчет.',
          'Файла систем, терминал, гит, браузер, поиск. Хъара хъара хъара; хъара хъара хъара'
        ]
      },
      uwu: {
        headlines: [
          'Уву хъара хъара',
          'OpenAmer-san хъара хъара',
          '*хъара хъара хъара*',
          'Хъара хъара хъара',
          'Хъара хъара хъара'
        ],
        bodies: [
          'Хъара хъара хъара хъара хъара хъара',
          'Хъара хъара хъара хъара хъара хъара',
          'Уара иҳаҧшра хьаҭ! Сара иазҵара, аҧхаҭа, аҧсуа иҳаҧшра ахыҧхьаҭыԥа оуо',
          'Аҧхаҭ ирепозиторий аҧшра иҳаҧшра, уабо баг уиҳаҧшра, сара иҳаҧшра уаҧхҭа ууу. Аҧсуа код аҧҳаҧы иҳаҧшра, уара иҳаҧшра иҳаҧшра~',
          'Сара тестҭа аҧхҭа, файлҭа аҧҳаҧыра, PRҭа аҧҳаҧыра. Иҳаҧшра иҳаҧшра, аԥшра ууу'
        ]
      }
    },
    fallback: {
      headlines: [
        'Уҳы аҧсҳаҭы аҧҳаҧы?',
        'Иҟауа иахьы?',
        'OpenAmer-ааира аҵара ааира?',
        'Абзиа иааира?',
        'Ари аиааира аҵара?'
      ],
      bodies: [
        'Баг, бранч, план или аиааира аҵара аиааира. Сара репо ааира аиааира аиааира.',
        'Код, вопрос или аиааира аҵара аиааира. Сара аиааира аиааира аиааира.',
        'Таск, аиааира аҵара или аиааира аҵара аиааира. Сара аиааира аиааира аиааира.',
        'Проблема, цель или файл аиааира. Сара аиааира аиааира аиааира.',
        'Контекст аиааира. Сара аиааира аиааира аиааира.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} режим иахьы. Иахьы иааира?',
        '${label} OpenAmer-ааира аҵара ааира?',
        '${label} режим иахьы.',
        'Иахь иаҭаху ${label} OpenAmer?',
        'Иаҳалаҵа?'
      ],
      bodies: [
        'Аус, афайл ма аидеа аашәҭар. Сара уара иаԥҵау абз ахархәар, насгьы аус ари репозитори аҿы иақәсҭар.',
        'Аконтекст ма иаҭҵәауа ахәҭа аашәҭар. Сара уара иаԥҵау ахаҭа иаԥшӡар.',
        'Апроблема, афайл ма аидеа аашәҭар. Сара уара иаԥҵау ахаҭа ашьҭахь сцар.',
        'Аус ара иашәыр. Аус ари репозитори аҿы иақәсҭар.',
        'Аконтекст шәсҭар, сара ${label} режим ала сҭагалар.'
      ]
    }
  },
  menu: {
    file: 'Афайл',
    view: 'Ахәаҧшра',
    agent: 'Агент',
    help: 'Ацхыраара',
    newSession: 'Асессиа ҿыц',
    settings: 'Апараметрқәа',
    sidebar: 'Агантә панель',
    fileBrowser: 'Афайлтә браузер',
    layoutEditor: 'Амакет аредактор',
    skills: 'Аҩныҳуа',
    cron: 'Аграфик ала аусқәа',
    profiles: 'Апрофильҭа',
    agents: 'Агенты',
    artifacts: 'Артефакты',
    keybinds: 'Аклавиатуратә аҿаҧхьарақәа',
    about: 'OpenAmer иазкны',
    search: 'Поиск',
    language: 'Абызшәа',
    theme: 'Атема',
    themeLight: 'Ашәара',
    themeDark: 'Алаҵа',
    themeSystem: 'Система'
  }
})
