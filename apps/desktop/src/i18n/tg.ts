import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// tg — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const tg = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'Транскрипсияи овоз ҳанӯз даст нест.',
      tryRecordingAgain: 'Кӯшиши такрор кунед.',
      unavailable: 'Овоз даст нест',
      configureSpeechToText: 'Барои истифодаи ҳолати овозӣ табдили гуфтор ба матнро танзим кунед.',
      couldNotStartSession: 'Оғози ҷаласаи овозӣ муяссар нашуд',
      microphoneAccessDenied: 'Дастрасӣ ба микрофон рад шуд.',
      microphoneConstraintsUnsupported: 'Ин дастгоҳ маҳдудиятҳои микрофонро дастгирӣ намекунад.',
      microphoneFailed: 'Микрофон кор накард',
      microphoneInUse: 'Микрофонро аллакай барномаи дигар истифода мебарад.',
      microphonePermissionDenied: 'Иҷозати истифодаи микрофон рад шуд.',
      microphoneStartFailed: 'Оғози сабт аз микрофон муяссар нашуд.',
      microphoneUnsupported: 'Ин муҳити иҷро сабт аз микрофонро дастгирӣ намекунад.',
      noMicrophone: 'Микрофон ёфт нашуд.',
      noSpeechDetected: 'Гуфтор ошкор нашуд',
      playbackFailed: 'Пахши овоз ноком шуд',
      recordingFailed: 'Сабти овоз ноком шуд',
      transcriptionFailed: 'Табдили гуфтор ба матн ноком шуд'
    },
    native: {
      approvalTitle: 'Тасдиқ лозим аст',
      approveAction: 'Тасдиқ кардан',
      rejectAction: 'Рад кардан',
      inputTitle: 'Воруд лозим аст',
      inputBody: 'OpenAmer интизори ҷавоби шумост.',
      turnDoneTitle: 'OpenAmer анҷом ёфт',
      turnDoneBody: 'Ҷавоб тайёр аст.',
      turnErrorTitle: 'Навишти кор ноком шуд',
      backgroundDoneTitle: 'Вазифаи фонӣ анҷом ёфт',
      backgroundFailedTitle: 'Вазифаи фонӣ ноком шуд',
      creditsTitle: 'Кредитҳо'
    },
    region: 'Огоҳиномаҳо',
    hide: 'Пинҳон кардан',
    show: 'Нишон додан',
    more: count => `Боз ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'Ҳамаро пок кардан',
    dismiss: 'Пӯшидани огоҳинома',
    details: 'Тафсилот',
    copyDetail: 'Нусхабардории тафсилот',
    copyDetailFailed: 'Тафсилоти огоҳинома нусхабардорӣ нашуд',
    backendOutOfDateTitle: 'Қисми серверӣ кӯҳна шудааст',
    backendOutOfDateMessage:
      'Қисми серверии OpenAmer аз ин сохти барномаи мизи корӣ кӯҳнатар аст ва метавонад нодуруст кор кунад. Барои мувофиқ кардани онҳо навсозӣ кунед.',
    installMethodUnsupportedTitle: 'Усули насб дастгирӣ намешавад',
    updateOpenAmer: 'Навсозии OpenAmer',
    updateReadyTitle: 'Навсозӣ омода аст',
    updateReadyMessage: count => `${count} тағйироти нав${count === 1 ? '' : 's'} дастрас аст.`,
    seeWhatsNew: 'Навигариҳоро бинед',
    errors: {
      elevenLabsNeedsKey: 'Барои табдили нутқ ба матн дар Илевенлабс ELEVENLABS_API_KEY лозим аст.',
      elevenLabsRejectedKey: 'Илевенлабс калиди API-ро рад кард (401).',
      gatewayAuthFailed: 'Санҷиши аслияти дарвоза ноком шуд — калиди API-и серверро санҷед.',
      methodNotAllowed:
        'Хидмати пасзаминаи барномаи мизи корӣ ин дархостро рад кард (405: усул иҷозат дода нашудааст). OpenAmer-ро аз нав оғоз кунед.',
      microphonePermission: 'Иҷозати истифодаи микрофон рад шуд.',
      openaiRejectedApiKey: 'ОпенЭйАй калиди API-ро рад кард.',
      openaiRejectedApiKeyWithStatus: status => `ОпенЭйАй калиди API-ро рад кард (${status} калиди API нодуруст аст).`,
      openaiTtsNeedsKey:
        'Барои табдили матн ба гуфтор дар ОпенЭйАй калиди ОпенЭйАй барои абзорҳои овозӣ ё калиди API-и ОпенЭйАй лозим аст.'
    }
  },
  billingBlock: {
    titleOpenamer: 'Кредитҳои OpenAmer тамом шуданд',
    fallbackMessage: 'Кредити ҳисоби шумо тамом шудааст. Барои идома додан кредит илова кунед.',
    openBilling: 'Кушидани ҳисоб',
    addCredits: 'Кредит илова кардан',
    dismiss: 'Пӯшидан',
    titleProvider: provider => `Эътибор тамом шуд — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Панели бокӯ пинҳон кардан',
    showSidebar: 'Намоиш панели бокӣ',
    search: 'Ҷустуҷӯ',
    searchTitle: 'Ҷустуҷӯи маърузаҳо, намоишҳо ва амалҳо',
    swapSidebarSides: 'Ҷайгирии тарафи панели бокӣ',
    swapSidebarSidesTitle: 'Ҷайгурии тарафи маърузаҳо ва браузери файлҳо',
    hideRightSidebar: 'Панели бокӣи ростро пинҳон кун',
    showRightSidebar: 'Панели бокӣи ростро нишон деҳ',
    muteHaptics: 'Ҳисси тактилӣро хомӯш кун',
    unmuteHaptics: 'Ҳисси тактилӣро фаъол кун',
    openSettings: 'Кушодни танзимотҳо',
    openStarmap: 'Кушодни графи хотира',
    openKeybinds: 'Миёбӣҳои клавиатура',
    layoutEditor: 'Таҳриргари машқул',
    layoutEditorTitle: 'Таҳриргари машқул — ⌘-click машқулро аз нав мегузорад',
    minimize: 'Хурд кардан',
    maximize: 'Калон кардан',
    closeWindow: 'Пӯшидан'
  },
  keybinds: {
    set: 'Танҳо кардан',
    categories: {
      composer: 'Тарҷибгар',
      profiles: 'Профилҳо',
      session: 'Сессия',
      navigation: 'Роҳнавигатсия',
      view: 'Намоиш'
    },
    actions: {
      'keybinds.openPanel': 'Кушодани тугмаҳои миёнагии устуворӣ',
      'nav.commandPalette': 'Кушодани палитраи фармон',
      'nav.commandCenter': 'Кушодани маркази фармон',
      'nav.settings': 'Кушодани танзимот',
      'nav.profiles': 'Кушодани профилҳо',
      'nav.skills': 'Кушодани малакаҳо',
      'nav.messaging': 'Кушодани паёмгузориҳо',
      'nav.artifacts': 'Кушодани ороишҳо',
      'nav.cron': 'Кушодани вазифаҳои банақшагирӣшуда',
      'nav.agents': 'Кушодани агентҳо',
      'session.new': 'Сессияи нав',
      'session.newTab': 'Вобастаи сессияи нав',
      'session.newWindow': 'Пойгонаи нав',
      'session.next': 'Сессияи баъдӣ',
      'session.prev': 'Ҷанин сессия',
      'session.slot.1': 'Гузариш ба сессияи ҷадид 1',
      'session.slot.2': 'Гузариш ба сессияи ҷадид 2',
      'session.slot.3': 'Гузариш ба сессияи ҷадид 3',
      'session.slot.4': 'Гузариш ба сессияи ҷадид 4',
      'session.slot.5': 'Гузариш ба сессияи ҷадид 5',
      'session.slot.6': 'Гузариш ба сессияи ҷадид 6',
      'session.slot.7': 'Гузариш ба сессияи ҷадид 7',
      'session.slot.8': 'Гузариш ба сессияи ҷадид 8',
      'session.slot.9': 'Гузариш ба сессияи ҷадид 9',
      'session.focusSearch': 'Ҷустуҷӯи сессияҳо',
      'session.togglePin': 'Дӯстгирии / бекор кардани дӯстгирии сессияи ҷорӣ',
      'workspace.newWorktree': 'Дарахти кории нав',
      'composer.focus': 'Тандости кабинет',
      'composer.modelPicker': 'Интихоби модел',
      'composer.voice': 'Сар кардан / тавақтеф кардани мулоқоти овозӣ',
      'view.toggleSidebar': 'Намояндани / пихон кардани панели сессияҳо',
      'view.toggleRightSidebar': 'Намояндани / пихон кардани браузери файлҳо',
      'view.toggleReview': 'Намояндани / пихон кардани панели боздиҳ',
      'view.showFiles': 'Нишон додан браузери файлҳо',
      'view.showTerminal': 'Намоиш ё пинҳон кардани терминал',
      'view.newTerminal': 'Терминали нав',
      'view.nextTerminal': 'Терминали навбатӣ',
      'view.prevTerminal': 'Терминали қаблӣ',
      'view.closeTerminal': 'Пӯшидани терминал',
      'view.terminalSelection': 'Фиристодани матни интихобшудаи терминал ба муҳаррир',
      'view.closeTab': 'Пӯшидани ҷадвал',
      'view.reopenTab': 'Боз кушодани ҷадвали пӯшидашуда',
      'view.flipPanes': 'Иваз кардани тарафи навори паҳлуӣ',
      'appearance.toggleMode': 'Гузариш байни ҳолати равшан ва торик',
      'profile.default': 'Гузариш ба профили пешфарз',
      'profile.switch.1': 'Гузариш ба профили 1',
      'profile.switch.2': 'Гузариш ба профили 2',
      'profile.switch.3': 'Гузариш ба профили 3',
      'profile.switch.4': 'Гузариш ба профили 4',
      'profile.switch.5': 'Гузариш ба профили 5',
      'profile.switch.6': 'Гузариш ба профили 6',
      'profile.switch.7': 'Гузариш ба профили 7',
      'profile.switch.8': 'Гузариш ба профили 8',
      'profile.switch.9': 'Гузариш ба профили 9',
      'profile.switch.10': 'Гузариш ба профили 10',
      'profile.switch.11': 'Гузариш ба профили 11',
      'profile.switch.12': 'Гузариш ба профили 12',
      'profile.switch.13': 'Гузариш ба профили 13',
      'profile.switch.14': 'Гузаштан ба профили 14',
      'profile.switch.15': 'Гузаштан ба профили 15',
      'profile.switch.16': 'Гузаштан ба профили 16',
      'profile.switch.17': 'Гузаштан ба профили 17',
      'profile.switch.18': 'Гузаштан ба профили 18',
      'profile.next': 'Профили навбатӣ',
      'profile.prev': 'Профили қаблӣ',
      'profile.toggleAll': 'Фаъол ё ғайрифаъол кардани намоиши ҳамаи профилҳо',
      'profile.create': 'Сохтани профил',
      'composer.send': 'Фиристодани паём',
      'composer.newline': 'Илова кардани сатри нав',
      'composer.steer': 'Ҳидоят кардани навбати ҷорӣ',
      'composer.queue': 'Паёмро ба навбат гузоред',
      'composer.sendQueued': 'Навбати навбатиро фиристед',
      'composer.mention': 'Ба файлҳо, ҷузвдонҳо ва URLs истинод диҳед',
      'composer.slash': 'Палитраи фармонҳои слэш',
      'composer.help': 'Ёрии фаврӣ',
      'composer.history': 'Гузариш байни равзанаи поп-ап ва таърих',
      'composer.cancel': 'Равзанаи поп-апро пӯшед · иҷроро бекор кунед'
    },
    title: 'Миёбӣҳои клавиатура',
    search: 'Ҷустуҷӯи миёбӣҳо…',
    rebind: 'Таъйин аз нав',
    reset: 'Баръ аз ҳолат афтодан',
    resetAll: 'Ҳамаиро аз нав кардан',
    pressKey: 'Клавишро бишӯед…',
    subtitle: open => `Барои тағйир додани миёнбур онро пахш кунед · ${open} ин лавҳаро боз мекушояд.`,
    conflictWith: label => `Ҳамчунин ба «${label}» таъин шудааст`
  },
  settings: {
    plugins: {
      empty: 'Ҳеҷ як андоз дар машруъа насозӣ нест.',
      kinds: {
        bundled: 'ҳамроҳ',
        disk: 'дар диск',
        runtime: 'вақти иҷро'
      },
      title: 'Васлкунакҳои мизи корӣ',
      blurb:
        'Васеъкуниҳои интерфейс, ки ба ин барнома бор шудаанд — ҳамроҳи барнома оварда шудаанд ё ба ҷузвдони васлкунакҳои мизи корӣ гузошта шудаанд (аз ҷумла онҳое, ки OpenAmer менависад). Ғайрифаъолкунӣ васлкунакро фавран аз хотира хориҷ мекунад ва пас аз бозоғозӣ низ боқӣ мемонад.',
      count: n => `${n} насб шудааст`,
      openFolder: 'Кушодани ҷузвдони васлкунакҳо',
      rescan: 'Бозсканкунӣ',
      reveal: 'Намоиш дар мудири файлҳо',
      enable: 'Фаъол кардан',
      disable: 'Ғайрифаъол кардан',
      failed: 'ноком шуд',
      manage: 'Идоракунии плагинҳои агент'
    },
    notifications: {
      title: 'Огоҳиҳо',
      intro:
        'Огоҳиҳои миқдории дастгирии компютер, аз хабари дохили барнома ҷудо. Инҳо маҳалдӣ мебошанд — ҳар компютер танзими худро дорад.',
      enableAll: 'Огоҳиҳоро фаъол кун',
      enableAllDesc: 'Ҳолати асосӣ. Инро хомӯш кунед, то ҳамаи огоҳиҳои зериро сӯ шувед.',
      focusedHint: 'Огоҳиҳои анҷоми кор танҳо вақте пайдо мешаванд, ки OpenAmer дар паси ҳолат аст.',
      kinds: {
        approval: {
          label: 'Тасдиқ лозим аст',
          description: 'Фармон мунтазири тасдиқ ё радкунии шумост.'
        },
        input: {
          label: 'Вуруд лозим аст',
          description: 'OpenAmer савол кард ё ба парол ё сир ниёб кард.'
        },
        turnDone: {
          label: 'Ҷавоб тайё аст',
          description: 'Навбат вақте ба итмом расид, ки OpenAmer дар паси ҳолат буд.'
        },
        turnError: {
          label: 'Навбат ноком шуд',
          description: 'Навбат бо хато ба итмом расид.'
        },
        backgroundDone: {
          label: 'Вазифаи фонӣ ба итмом расід',
          description: 'Фармони терминал дар паси ҳолат иҷро шуд.'
        },
        credits: {
          label: 'Огоҳиҳои кредит',
          description: 'Дастрасӣ ба қарз боздошта ё барқарор мешавад.'
        }
      },
      test: 'Фиристодани огоҳиномаи санҷишӣ',
      testTitle: 'OpenAmer',
      testBody: 'Огоҳиҳо кор мекунанд.',
      testSent:
        'Санҷиш фиристода шуд. Агар чизе намоён нашавад, иҷозатҳои огоҳии низоми амалкунанда ва ҳолати «Тамаркуз» ё «Монеъ нашавед»-ро санҷед.',
      testUnsupported: 'Ин низом огоҳиҳои дохилиро дастгирӣ намекунад.',
      completionSoundTitle: 'Садои анҷом',
      completionSoundDesc: 'Ҳангоми анҷоми навбати агент садо медиҳад. Оҳанги омодаро интихоб карда, ин ҷо гӯш кунед.',
      completionSoundPreview: 'Пешшунавӣ'
    },
    appearance: {
      embedsTitle: 'Дастгириии байни хатлар',
      embedsDesc:
        'Пеш намудҳои пурра аз сайтҳои беромӣ (YouTube, X, …) бор мешаванд. Дар ҳолати «Пурсиш» то ҳар якеро иҷозат надиҳед, ҷойи он нишона ишода мешавад; «Ҳамиша» онҳоро худкор бор мекунад; «Хомӯш» танҳо истинодҳоро нишон медиҳад.',
      embedsAsk: 'Пурсиш',
      embedsAlways: 'Ҳамиша',
      embedsOff: 'Хомӯш',
      product: 'Маҳсулот',
      productDesc: 'Фаъолияти осонбодиштаи аброр бо чароҷаҳои муҳтасар.',
      technical: 'Техникӣ',
      technicalDesc: 'Аргументҳо ва натиҷаҳои хоми аброр, инчунин тафсилоти пастсатҳро дар бар гиред.',
      themeTitle: 'Ранг',
      themeDesc: 'Тангафаҳҳои танҳои компютер. Ҳолати интихобшуда болои он татбиқ дода мешавад.',
      installTitle: 'Насб аз VS Code',
      installDesc:
        'ID-и афзунчаи Marketplace-ро часӣш кун (масалан dracula-theme.theme-dracula) то рангчашмаи онро ба тангафаҳи компютер табдил деҳ.',
      installButton: 'Насб',
      installing: 'Насб карда истода…',
      installError: 'Он рангро насб кардан нашуд.',
      removeTheme: 'Рангро хазф кун',
      importedBadge: 'Импорт шуд',
      pet: {
        title: 'Сӣғол',
        intro:
          'Маскоти ҳавоӣ-ҳаракатдори petdexро қабул кунед, ки болои барнома шиш мешавад ва ба амалиёти OpenAmer ҳавоия медиҳад — ҳангоми иҷрои абзор давидан, дар муваффақият шодан ва дар хато норӯҳ кардан.',
        restartHint:
          'Ҳайвонотҳо ба сарӯҳои нав ниёз доранд — барномаи ҷорӣ пеш аз илова шудани ин имконият оғоз шудааст. OpenAmer-ро пӯшӯд ва дубора кушода, ба ин саҳифа баръакс ҳараред.',
        on: 'Бол',
        off: 'Хом',
        scaleTitle: 'Андоза',
        scaleDesc: 'Андозаи маскоти шишорӣро тағйир диҳед. Ин тағйир фавран ба ҳама ҷойҳо таъсир меравад.',
        roamTitle: 'Саргарӣ',
        roamDesc: 'Ба ҳайвонот имкон диҳед ҳангоми бефаъолиятӣ дар равзана ба таври худ гаршавад.',
        chooseTitle: 'Ҳайвонот интихоб кунед',
        chooseDesc: 'Интихоби якто онро насб мекунад (агар зарур бошад) ва фаъол мӯҳамм аст.',
        searchPlaceholder: 'Ҳайвонотҳоро ҷуёш кунед…',
        unreachable:
          'Галереяи petdex-ро дастгир кардан мумкин нест. Пайвасти худро тафтиш кунед ва ин саҳифаро дубора кушод.',
        installedTag: 'Насбшуда',
        generatedTag: 'Сохташуда',
        deleteBody: 'Ин ҳайвонотро ба ҳамеша нест мекунад — дубора онро насб кардан мумкин нест.',
        deleteConfirm: 'Нест кардан',
        renameTitle: 'Ҳайвонотро ном бурӣ кардан',
        renamePlaceholder: 'Ҳайвоноти худро ном диҳед',
        renameSave: 'Саҳед',
        noneAvailable: 'Ҳозир ягон ҳайвонотро оғоз кардан мумкин нест.',
        noMatch: query => `Ҳеҷ як ҳайвони хонагӣ бо "${query}" мувофиқат намекунад.`,
        countCapped: (cap, total) => `Нишон додани ${cap} аз ${total} — барои маҳдуд кардан чоп кунед.`,
        count: n => `${n} ҳайвон${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ненасб кардани ${name}`,
        delete: name => `Нест кардани ${name}`,
        deleteTitle: name => `Нест кардани ${name}?`,
        rename: name => `Номдиҳии ${name}`,
        exportPet: name => `Содир кардани ${name}`,
        adoptFailed: slug => `Натавонист ${slug}-ро қабул кунад`,
        uninstallFailed: slug => `Натавонист ${slug}-ро ненасб кунад`,
        renameFailed: slug => `Натавонист ${slug}-ро номдиҳӣ кунад`,
        exportFailed: slug => `Натавонист ${slug}-ро содир кунад`,
        turnOnFailed: 'Натавонист ҳайвони хонагиро фаъол кунад.',
        turnOffFailed: 'Натавонист ҳайвони хонагиро хомӯш кунад.'
      },
      title: 'Намуди зоҳирӣ',
      intro:
        'Инҳо танҳо танзимоти намоиши мизи корӣ мебошанд. Реҷим дурахшониро назорат мекунад; мавзуъ палитраи аксент ва услуби сатҳи чатро назорат мекунад.',
      colorMode: 'Реҷаи ранг',
      colorModeDesc: 'Реҷаи собит choose кунед ё ба OpenAmer иҷоза диҳед, ки танзимоти системаи шуморо пайгирӣ кунад.',
      toolViewTitle: 'Намоиши даъвати абзор',
      toolViewDesc: 'Маҳсулот борҳои хоми абзорро пинҳон мекунад; Техникӣ воридот/вориҷоти пурраро нишон медиҳад.',
      uiScaleTitle: 'Миқёси UI',
      uiScaleDesc: (percent: number) =>
        `Матн ва назоратчиёнро дар тамоми замият миқёс мекунад. Cmd/Ctrl бо +, - ва 0 низ кор мекунад. Ҳоло: ${percent}%.`,
      translucencyTitle: 'Шаффофияти тиреза',
      translucencyDesc: 'Мизи кории худро аз тавассути тамоми тиреза бинед. Танҳо барои macOS ва Windows.',
      backdropTitle: 'Заминаи чат',
      backdropDesc: 'Тасвири норанги ҳайкал дар паси сӯҳбат.',
      embedsReset: (count: number) => `Барқароркунии ${count} иҷозат аст ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Барои профили ${profile} захира шуд — ҳар як профил мавзуи худро нигоҳ медорад.`,
      installPlaceholder: 'ношир.васеъшавӣ',
      installed: name => `“${name}” насб шуд.`,
      themeDescriptions: {
        cyberpunk: 'Сабзи неонӣ дар заминаи сиёҳ — терминали матритса',
        ember: 'Қирмизи гарм ва биринҷӣ — ҳисси оҳангарӣ',
        midnight: 'Кабуди бунафши амиқ бо аксентҳои сард',
        mono: 'Хокистарии тоза — содда ва мутамарказ',
        openamer: 'Нейтралҳои шишагӣ бо аксентҳои кабуди OpenAmer',
        'openamer-2026': 'Хокистарии бетараф, амалҳои қариб сиёҳ, композери ҳаббӣ — стандарти 2026',
        slate: 'Кабуди шиферии сард — мавзӯи мутамаркази барномасоз',
        'openamer-2027': 'Кабаси қоғази қабатӣ, торикии обсидиан, як сигнали кабуд — стандарти 2027'
      },
      themeSearchPlaceholder: 'Мавзӯъҳои худ ё VS Code Marketplace-ро ҷустуҷӯ кунед…',
      themeMarketplaceTag: 'Аз VS Code Marketplace'
    },
    config: {
      none: 'Ҳеҷ',
      noneParen: '(ҳеҷ)',
      builtinOnly: 'Танҳо дахути',
      notSet: 'Танҳо банамуша',
      commaSeparated: 'Маълумотҳоро бо ҳалқа аз ҳам диҳод',
      loading: 'Конфигурацияи `OpenAmer` бор карда мешавад...',
      emptyTitle: 'Ҳеҷ чизӣ ба танъозгарӣ нест',
      emptyDesc: 'Ин бахш танъозгариҳои қобил иваз надошт.',
      failedLoad: 'Танъозҳо бор карда нашуданд',
      autosaveFailed: 'Ҳуқуқи худкорӣ нигоҳдорӣ нашуд',
      imported: 'Конфигурация ворид карда шуд',
      invalidJson: 'JSON-и конфигурация нодуруст аст',
      keepAwakeTitle: 'Компютерро бедор ҳол нигоҳ доред',
      keepAwakeDesc:
        'Компютерро аз хӯлӣ баромадан боздоред, то корҳои дароз ва шабонагӣ давом ёбанд. Нури экран метавонад кам шавад.'
    },
    credentials: {
      pasteKey: 'Ключро гузоштан',
      optional: 'Ихтиёрӣ',
      enterValueFirst: 'Аввал маълумот ворид кунед.',
      couldNotSave: 'Маълумоти асосии ҳуқуқӣ нигоҳдорӣ нашуд.',
      remove: 'Ҳазф кардан',
      getKey: 'Ключ гирифтан',
      saving: 'Сохтшаванда',
      pasteLabelKey: label => `Чоспидани калиди ${label}`
    },
    envActions: {
      credentialActions: 'Амалиёти идоракунонӣ',
      manageInKeys: 'Идоракунон дар API Keys',
      docs: 'Ҳуҷҷатҳо',
      hideValue: 'Пинҳон кардани арз',
      revealValue: 'Нишон додани арз',
      replace: 'Иваз кардан',
      set: 'Таъин кардан',
      clear: 'Тоза кардан',
      actionsFor: label => `Амалҳо барои ${label}`
    },
    gateway: {
      loading: 'Бордиқшани танзимоти шлюз...',
      unavailableTitle: 'Танзимоти шлюз даст нест',
      unavailableDesc: 'Кӯпӯрӣ IPC-и барномаи компютерӣ танзимоти шлюз-ро пеш раҳ намекунад.',
      title: 'Пайвасти шлюз',
      envOverride: 'Таҳоитиҳи муҳит',
      intro:
        'OpenAmer Desktop аз ҳаққ тоғики шлюзи маҳалӣ худро оғоз мекунад. Шлюзи дурро истифода баред, агар мехоҳед ин барнома OpenAmer-и корӣ дар як мошин ё дар паси проксии таъминшударо идора кунад. Профили зериро интихоб кунед, то шлюзи дури мустақила ба он дода шавад.',
      appliesTo: 'Татбиқ мешавад ба',
      allProfiles: 'Ҳамаи профилҳо',
      defaultConnection: 'Пайвасти пешфарз барои ҳамаи профилҳое, ки таҳоитиҳи мустақила надоранд.',
      envOverrideTitle: 'Таҳоитиҳҳои муҳит ин ҷойи корӣ ин барномаи компютерӣ-ро идора мекунанд.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL ва OPENAMER_DESKTOP_REMOTE_TOKEN-ро бекор созед, то танзими ҳифзшудаи зериро истифода баред.',
      signOut: 'Хуҷоз аз ҳисоб',
      authTitle: 'Идентификация',
      authSignedInPassword:
        'Ин шлюз аз номи корбар ва парол истифода мебарад. Шумо ворид шудаи��; машғуллат ба таври автоматӣ нав карда мешавад.',
      authSignedInOauth:
        'Ин шлюз аз OAuth истифода мебарад. Шумо ворид шудаид; машғуллат ба таври автоматӣ нав карда мешавад.',
      authNeedsPassword:
        'Ин шлюз аз номи корбар ва парол истифода мебарад. Барои додан иҷоза ба ин барномаи десктопӣ воред шавед.',
      tokenTitle: 'Нишонаи машғуллат',
      tokenDesc:
        'Нишонаи машғуллати панели идорасозӣ, ки барои дастёбии REST ва WebSocket истифода мешавад. Холӣ бир харо ёи дастгирӣ нашавед, то нишонаи сагташударо истифода баред.',
      savedToken: 'сагташуда',
      pasteSessionToken: 'Нишонаи машғуллатро часб кун',
      testRemote: 'Санҷиши шлюзи дур',
      saveForRestart: 'Барои оғози навбатӣ нигоҳ доштан',
      saveAndReconnect: 'Нигоҳ доштан ва дубора пайваст шудан',
      diagnostics: 'Диагностика',
      diagnosticsDesc:
        '`desktop.log`-ро дар муҳарриши файлҳоятон нишон деҳ — ин ҳангоми муасиса нашудани шлюз муфид аст.',
      openLogs: 'Кушодани логоҳҳо',
      incompleteTitle: 'Шлюзи дур нопурра аст',
      incompleteSignIn: 'Пеш аз гузариш ба шлюзи дур, URL-и дурро воред ва хуҷоз шавед.',
      incompleteToken: 'Пеш аз гузариш ба шлюзи дур, URL-и дур ва нишонаи машғуллатро воред.',
      incompleteSignInTest: 'Пеш аз санҷиш, URL-и дурро воред ва хуҷоз шавед.',
      incompleteTokenTest: 'Пеш аз санҷиш, URL-и дур ва нишонаи машғуллатро воред.',
      cloudNoAgents: {
        before: 'Дар ин ҳисоб ягон агент ёфт нашууд. Яке дар',
        linkText: 'портали OpenAmer созед',
        after: ', сипас навсозӣ кунед.'
      },
      cloudRefresh: 'Навсозӣ',
      cloudConnect: 'Пайваст кардан',
      cloudConnecting: 'Пайваст мешавад…',
      cloudDiscoverFailed: 'Агенгҳои OpenAmer Cloud-и шуморо бор кардан мумкин нашуд',
      cloudConnectFailed: 'Пайваст ба ин агент мумкин нашуд',
      cloudSignInFailed: 'Воридшавӣ ба OpenAmer Cloud нокомуд шуд',
      cloudSignedOutTitle: 'Аз OpenAmer Cloud хуbardод шудед',
      cloudSignedOutMessage: 'Ҷойи корӣ дар OpenAmer Cloud тоза шуд.',
      cloudConnectedTitle: 'Пайваст шуд',
      cloudConnectedPill: 'Пайваст шуд',
      cloudAgentProvisioning: 'Таъмин кардан…',
      remoteUrlTitle: 'URL-и масофавӣ',
      remoteUrlDesc:
        'URL-и асосӣ барои back-end-и дастгоҳи масофавӣ. Префиксҳои роҳ ҳам дастгирӣ мешаванд, масалан /openamer.',
      probing: 'Санҷиши он ки ин дарвоза чӣ гуна муаллифӣ мекунад…',
      probeError:
        'То ҳозир ин дарвоза дастгирӣ нашуд. URL-ро санҷиш кунед — усули муаллифӣ пас аз ҷавоб додан он мешавад.',
      signedIn: 'Ворид шуд',
      signIn: 'Воридшавӣ',
      sshErrNotInstalled:
        'OpenAmer дар хости дур нас гузошта нашудааст. Онро дар он ҷойгир кун (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) ё роҳи OpenAmer-ро муайян кунед.',
      sshErrPlatform:
        'Платформаи дур дастгирӣ намешавад. Режими SSH-и OpenAmer Desktop дар хости дур Linux, macOS ва Windows-ро дастгирӣ мекунад.',
      sshErrTimeout: 'Пайвасти SSH аз вақт гузашт. Ҳост метавонад дастгирӣ нашавад ё хоб бошад.',
      sshErrUpdateRequired: 'Пеш аз пайвастшавӣ бо Desktop SSH, OpenAmer-ро дар хости дур аз нав бахуд гиред.',
      sshErrUnknown: 'Пайвастшавӣ ба SSH ноком буд.',
      enterUrlFirst: 'Аввал URL-и дур сервер воред.',
      restartingTitle: 'Пайвасти шлюз аз нав тасдиқ мешавад',
      savedTitle: 'Танзимоти шлюз саҳл шуд',
      restartingMessage:
        'OpenAmer Desktop бо танзимоти саҳлшуда дубора пайваст мешавад — панели тавсиянӣ кушода мемонанд.',
      savedMessage: 'Барои тасдиқи навбатӣ саҳл шуд.',
      reachableTitle: 'Шлюзи дур дастрас аст',
      signedOutTitle: 'Аз ҳисоб баромад',
      signedOutMessage: 'Сеанси шлюзи дур тоза карда шуд.',
      failedLoad: 'Боркунии танзимоти шлюз нокомуд',
      signInFailed: 'Вориди ҳисоб нокомуд',
      signOutFailed: 'Баромадан аз ҳисоб нокомуд',
      testFailed: 'Санҷиши шлюзи дур нокомуд',
      applyFailed: 'Татбиқи танзимоти шлюз мумкин нашуд',
      saveFailed: 'Саҳл кардани танзимоти шлюз мумкин нашуд',
      sshTitle: 'Пайвастшавӣ тавассути SSH',
      sshDesc:
        'OpenAmer дар сервери дур тавассути SSH оғоз мешавад ва ба ин замина интиқол дода мешавад — оғоз кардан ё аз худ сар кардан лозим нест. Дастрасии кормандаи SSH ба сервер зарур аст.',
      sshTrustHint: 'Калиди аввалии сервер бовардо ва мустақим шудааст; тағйироти дастӣ баъдӣ қабул карда намешаванд.',
      sshHostTitle: 'Сервер',
      sshHostDesc: 'user@host, ё иқтибоси Сервер аз ~/.ssh/config.',
      sshHostPick: 'Сервер интихоб кунед…',
      sshHostPickTitle: 'Мизбон',
      sshHostPickDesc: 'Тақдисоти мизбон аз ~/.ssh/config ё «Махсус» барои ворид кардани он.',
      sshHostCustom: 'Махсус (дастӣ ворид кунед)…',
      sshUserTitle: 'Корбар',
      sshUserDesc: 'Холӣ = ~/.ssh/config ё корбари ҷорӣ шумо.',
      sshUserPlaceholder: 'аз ~/.ssh/config',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Холӣ = 22 ё порти ~/.ssh/config.',
      sshKeyTitle: 'Файли идентификат',
      sshKeyDesc: 'Масири калиди хушифӣ. Холӣ = ssh-agent ё ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Масири OpenAmer (ихтиёрӣ)',
      sshOpenAmerPathDesc: 'Масири пурраи ба рост дастӣ буни openamer. Холӣ = авто-шинохт.',
      sshOpenAmerPathPlaceholder: 'авто-шинохт',
      sshTestConnection: 'Санҷиши SSH',
      sshConnect: 'Пайваст',
      sshButtonsHint: 'Сақташ дар оғози нав амал мешавад. Пайвастӣ ҳоло аз нав пайваст мешавад.',
      sshIncompleteHost: 'Пеш аз пайвастӣ мизбони SSH-ро ворид кунед.',
      sshErrUnreachable: 'Пайвастӣ ба он мизбон бо SSH мумкин нашуд. Мизбон, порт ва шабакаи худро санҷиш кунед.',
      sshErrAuth:
        'Аутентификатсияи SSH ноком шуд. Калиди худро ба ssh-agent бор кунед (ssh-add) ё IdentityFile-ро дар ~/.ssh/config танъим кунед — OpenAmer ssh-ро бе ҳамкорӣ иҷро мекунад.',
      sshErrHostKey:
        'Калиди мизбон аз замине ки шу ба шуда тағйир ёфтааст. Инро тасдиқ кунед, сипас ssh-keygen -R <host>-ро иҷро кунед ва дубора пайваст шавед.',
      profileConnection: profile =>
        `Пайвастшавӣ танҳо вақте истифода мешавад, ки “${profile}” профили фаъол аст. Барои бекор кардани он, «Истифодаи шлюзи стандартӣ»-ро интихоб кунед.`,
      modeTitle: 'Реҷаи пайвастшавӣ',
      localTitle: 'Шлюзи маҳаллӣ',
      localDesc: 'Шурӯи OpenAmer backend-и хусусӣ дар localhost. Ин танзимоти стандартӣ аст ва офлайн кор мекунад.',
      inheritTitle: 'Истифодаи шлюзи стандартӣ',
      inheritDesc: 'Бекор кардани танзимоти ин профил ва истифодаи пайвасти стандартӣ.',
      remoteTitle: 'Шлюзи дур',
      remoteDesc: 'Пайваст кардани ин пустуи мизи корӣ ба OpenAmer backend-и дур.',
      remoteAuthHint:
        'Шлюзҳои мизондшуда OAuth ё ном ва паролро истифода мекунанд; шлюзҳои худсоз метавонанд токени сессияро истифода баранд.',
      cloudTitle: 'OpenAmer Абр',
      cloudDesc:
        'Як бор ба OpenAmer Cloud ворид шавед ва аз агентҳои ҳисоби худ интихоб кунед — ягон URL барои чоспидан лозим нест.',
      cloudSignInTitle: 'OpenAmer Абр',
      cloudSignIn: 'Ворид шудан ба OpenAmer Cloud',
      cloudSignedIn: 'Ба OpenAmer Cloud ворид шудаед',
      cloudNeedsSignIn: 'Ба OpenAmer Cloud ворид шавед, то агентҳои ҳисоби худро пайдо кунед.',
      cloudSignedInDesc: 'Шумо ворид шудаед. Агентро дар поён интихоб кунед; сессия худкор навсозӣ мешавад.',
      cloudAgentsTitle: 'Агентҳои шумо',
      cloudOrgPickerTitle: 'Ташкилотро интихоб кунед',
      cloudOrgSelect: 'Интихоб',
      cloudOrgChange: 'Иваз кардани ташкилот',
      cloudOrgRole: role => `Нақш: ${role}`,
      cloudLoadingAgents: 'Агентҳои шумо бор мешаванд…',
      cloudConnectedTo: name => `Ба ${name} пайваст шуд.`,
      cloudStatusLabel: status => `Ҳолат: ${status}`,
      signInWith: provider => `Бо ${provider} ворид шавед`,
      authNeedsOauth: provider =>
        `Ин шлюз OAuth-ро истифода мебарад. Барои иҷозат додани ин барномаи мизи корӣ бо ${provider} ворид шавед.`,
      existingToken: value => `Токени мавҷуда ${value}`,
      connectedTo: (baseUrl, version) => `Ба ${baseUrl}${version ? ` · OpenAmer ${version}` : ''} пайваст шуд`,
      sshReachable: (host, platform) => `Дастрас: ${host} (${platform}) — OpenAmer ёфт шуд`
    },
    keys: {
      loading: 'Клитҳои API ва иттилоотномаҳо дар баргирӣ...',
      failedLoad: 'Клитҳои API аз бор кардани сӯхфт буданд',
      empty: 'Дар ин категория ҳанӯз чӣзи танзим нашудааст.'
    },
    mcp: {
      loading: 'Серверҳои MCP дар баргирӣ...',
      failedLoad: 'Танзими MCP аз бор кардани сӯхфт буд',
      nameRequiredTitle: 'Ном талаб аст',
      nameRequiredMessage: 'Ба ин сервери MCP калиди танзим диҳед.',
      objectRequired: 'Танзими сервер бояд объекти JSON бошад',
      invalidJson: 'JSON-и MCP нодуруст аст',
      saveFailed: 'Сабти ноком буд',
      removeFailed: 'Нест кардан ноком буд',
      gatewayUnavailableTitle: 'Шлюзи дастгирӣ нест',
      gatewayUnavailableMessage: 'Пеш аз аз нав бор кардани MCP, дубора ба шлюз пайваст шавед.',
      reloadedTitle: 'Воситаҳои MCP аз нав бор карда шуданд',
      reloadedMessage: 'Танзимҳои нави воситаҳо ба давраҳои нав татбиқ мешаванд.',
      reloadFailed: 'Бозории MCP нӯхуд',
      savedTitle: 'Сервери MCP сахт шуд',
      newServer: 'Сервери нав',
      reload: 'Бозории MCP',
      reloading: 'Бозории давомат дорад...',
      emptyTitle: 'Ҳеҷ як сервери MCP нест',
      emptyDesc: 'Барои пешкарӯсти абзорҳои MCP як сервери stdio ё HTTP илова кунед.',
      disabled: 'Ғайри фаъол',
      editServer: 'Таҳрири сервер',
      name: 'Ном',
      serverJson: 'JSON-и сервер',
      remove: 'Нест кардан',
      saveServer: 'Сохти сервер',
      test: 'Санҷиши пайвастӣ',
      testing: 'Санҷиш...',
      testFailed: 'Пайвастӣ нӯхуд',
      tabServers: 'Серверҳо',
      tabCatalog: 'Каталог',
      catalogLoading: 'Баргирии каталоги MCP...',
      catalogLoadFailed: 'Баргирии каталоги MCP нӯхуд',
      savedMessage: name => `${name} баъд аз аз нав бор кардани MCP татбиқ мешавад.`,
      testOk: count => `Пайваст — ${count} асбоб${count === 1 ? '' : 's'} дастрас аст`,
      enableServer: name => `Фаъол кардани ${name}`,
      disableServer: name => `Ғайрифаъол кардани ${name}`,
      serverEnabled: name => `${name} фаъол шуд — ба сессияҳои нав татбиқ мешавад.`,
      serverDisabled: name => `${name} ғайрифаъол — ба сессияҳои нав татбиқ мешавад.`,
      toggleFailed: name => `Иваз кардани ${name} ноком шуд`,
      catalogEmpty: 'Дар каталог ҳеҷ чиз мавҷуд нест.',
      catalogInstalled: 'Насб шудааст',
      catalogEnabled: 'Фаъол',
      catalogNeedsInstall: 'Сохтан лозим аст',
      catalogInstall: 'Насб',
      catalogInstalling: 'Насб карда истодааст...',
      catalogInstallStarted: name => `Насби ${name}... пас аз анҷом ба сессияҳои нав таъсир мекунад.`,
      catalogInstallFailed: name => `Насби ${name} ноком шуд`,
      catalogEnvPrompt: name => `${name} маълумоти воридшавӣ талаб мекунад`,
      catalogEnvRequired: 'Пеш аз насб, қиматҳои зарурӣро пур кунед.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} фаъол аст`,
      statusConnecting: 'Пайваст шуда истодааст…',
      statusNeedsAuth: 'Тасдиқи ҳувият лозим аст',
      statusError: 'Хатогӣ',
      statusOff: 'Хомӯш',
      allServers: 'Ҳамаи серверҳо',
      authenticatedTitle: 'Тасдиқ шудааст',
      authenticatedMessage: (server, count) => `${server}: ${count} абзорҳо`,
      waitingForBrowser: 'Интизори браузер…',
      authenticate: 'Тасдиқ кунед',
      unsavedConnect: 'Захора нашуд — барои пайваст шудан mcp.json-ро захира кунед.',
      enableTool: tool => `Фаъол кардани ${tool}`,
      disableTool: tool => `Хомӯш кардани ${tool}`,
      noOutput: 'Ҳанӯз натиҷае нест.'
    },
    model: {
      model: 'Модел',
      applying: 'Татбил мешавад...',
      defaultsLabel: 'Пешфартҳо',
      reasoning: 'Мантиқ',
      reasoningOff: 'Ғайрифаъол',
      defaultsFailed: 'Пешфартҳои моделро нигоҳ кардан нашуд',
      auxiliaryTitle: 'Моделҳои ёрмандӣ',
      resetAllToMain: 'Ҳамаро ба асосӣ баръакс кун',
      auxiliaryDesc:
        'Вазифаҳои ёрмандӣ аз рӯи модели асосӣ иҷро мешаванд. Ба ҳар як вазифа модели аз ҷудошуда таъйин намоед, то ба ҳадл баръакс шавад.',
      setToMain: 'Ба асосӣ таъйин кардан',
      change: 'Тағйир додан',
      autoUseMain: 'худкор · модели асосӣ истифода шавад',
      providerDefault: '(пешфарти таъминкунанда)',
      fallbackAdd: 'Модели ҳаволӣ илова кардан',
      fallbackEmpty: 'Модели ҳаволӣ нест — пеш аз ин ки модели пешфарт аз ин руст, ки набошад, истифода мешавад.',
      notInCatalog: 'Дар рӯйхати моделу таъминкунанда нест — шақолҳо метавонанд ба модели заҳира ҳавол шаванд.',
      tasks: {
        vision: {
          label: 'Рӯй',
          hint: 'Таҳлили тасвир'
        },
        web_extract: {
          label: 'Маълумоти веб',
          hint: 'Чамъоварии саҳифа'
        },
        compression: {
          label: 'Фишур',
          hint: 'Фишурдани контекст'
        },
        skills_hub: {
          label: 'Маркази малаҳиятҳо',
          hint: 'Ҷоисти малаҳият'
        },
        approval: {
          label: 'Тасдиқ',
          hint: 'Тасдиқи худкор боқиши зур'
        },
        mcp: {
          hint: 'Раҳбарии абзори MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Сохтори унвон',
          hint: 'Унвонҳои сессия'
        },
        curator: {
          label: 'Муҳарриф',
          hint: 'Баррӯи истифодаи малаҳият'
        }
      },
      loading: 'Боргузории танзимоти модел...',
      appliesDesc:
        'Ба сессияҳои нав таъсир мекунад. Барои иваз кардани чати фаъол, аз интихоби модел дар композитор истифода баред.',
      provider: 'Таъминкунанда',
      moaDesc:
        'Пресетҳои номдорро танзим кунед, ки ҳамчун моделҳо дар зери провайдери Mixture of Agents пайдо мешаванд. Агрегатор модели амалкунанда аст — он ҳар қадами ҳалқаи абзорро иҷро мекунад ва аксари хароҷоти иҷро ба провайдери он ҳисоб карда мешавад.',
      staleAux: (count, names, provider) =>
        `${count} вазифаи ёрирасон${count === 1 ? '' : 's'} (${names}) ҳанӯз дар ${provider} иҷро мешавад, на дар модели асосии шумо.`,
      otherProviders: 'провайдерҳои дигар',
      setDefault: 'Таъини пешфарз',
      addPreset: 'Илова кардани пресет',
      addReference: 'Илова кардани модели маълумотӣ',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Пайдост кардани ҳисоб',
      haveApiKey: 'API-ключи доред?',
      intro:
        'Бо обуна ворид шавед — API-ключи лозим нест. OpenAmer барои шумо браузериро барои воридшавӣ истифода мебарад, ҳамин ҷо дар барнома.',
      connected: 'Пайдост шуд',
      collapse: 'Пӯшидани',
      connectAnother: 'Пайдост кардани провайдери дигар',
      otherProviders: 'Провайдерҳои дигар',
      disconnect: 'Ҷудокардан',
      disconnectInTerminal: 'Қатъ кардани пайваст (фармони тозакуниро дар терминал иҷро мекунад)',
      removeConfirm: provider => `Нест кардани ${provider}?`,
      removeExternalGeneric: provider => `${provider} бо CLI-и худ идора мешавад — онро аз ҳамон ҷо нест кунед.`,
      removeKeyManaged: provider => `${provider} тавассути калиди API танзим мешавад. Онро аз Калидҳои API нест кунед.`,
      removeTerminalConfirm: (provider, command) =>
        `Пайвасти ${provider}-ро қатъ кунед? Ин фармони "${command}"-ро дар терминал барои тоза кардани маълумоти ҳувият иҷро мекунад.`,
      removeTerminalRunning: provider => `Иҷрои қатъи пайвасти ${provider} дар терминал…`,
      removedTitle: 'Ҳисоб нест карда шуд',
      removedMessage: provider => `${provider} нест карда шуд.`,
      failedRemove: provider => `Нест кардани ${provider} мумкин нашуд`,
      noProviderKeys: 'Калидҳои API-и провайдер мавҷуд нест.',
      searchKeys: 'Ҷустуҷӯи провайдерҳо…',
      noKeysMatch: 'Ҳеҷ як провайдер ба ҷустуҷӯи шумо мувофиқат намекунад.',
      localEndpoint: {
        title: 'Нуқтаи пайвасти маҳаллӣ / махсус',
        description:
          'OpenAmer-ро ба ҳар як нуқтаи пайвасти бо OpenAI мувофиқ (Zyphra, vLLM, llama.cpp, Ollama ва ғ.) пайваст кунед.'
      },
      loading: 'Боргузории провайдерҳо...'
    },
    sessions: {
      autoArchiveFailed: 'Авто-архивни навзар кардан нашуд',
      defaultDirTitle: 'Тоталишии лоишаи пешфарзд',
      defaultDirDesc:
        'Ҷайҳои нав дар ин папка оғоз меёнд, агар ҷои дигаре интихоб накунед. Онро боз нагузед, то аз хонаи худ истифода баред.',
      defaultDirUpdated: 'Тоталишии лоишаи пешфарзд навзар шуд — барои амал кардан чатипи навиро (Ctrl/⌘+N) оғоз кунед',
      change: 'Тағйир додан',
      choose: 'Интихоб кардан',
      clear: 'Соф кардан',
      notSet: 'Таъйн нашуда',
      failedLoad: 'Ҷайҳои архившударо бор кардан нашуд',
      unarchiveFailed: 'Аз архив баровардан нашуд',
      deleteFailed: 'Нест кардан нашуд',
      updateDirFailed: 'Тоталишии умумии лоишаро навзар кардан нашуд',
      clearDirFailed: 'Тоталишии умумии лоишаро соф кардан нашуд',
      loading: 'Боргузории сессияҳои архивӣ…',
      archivedTitle: 'Сессияҳои архивӣ',
      archivedIntro:
        'Чатҳои архивӣ аз панели паҳлӯ пинҳон шудаанд, вале ҳамаи паёмҳояшонро нигоҳ медоранд. Барои архив кардани чат, дар панели паҳлӯ Ctrl/⌘-клики кунед.',
      emptyArchivedTitle: 'Ҳеҷ чиз дар архив нест',
      emptyArchivedDesc: 'Барои пинҳон кардани чат, онро ба архив фиристед.',
      unarchive: 'Баргардонидан аз архив',
      deletePermanently: 'Ба таври доимӣ ҳазф кардан',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Барқарор шуд',
      deleteConfirm: title => `"${title}"-ро ба таври доимӣ ҳазф кунем? Ин амалро бекор кардан мумкин нест.`,
      autoArchiveTitle: 'Архивкунии автоматии чатҳои беистифода',
      autoArchiveDesc:
        'Ба таври худкор чатҳоеро, ки муддате ба онҳо даст нарасонидаед, бойгонӣ кунед. Чатҳои сарчаспшуда ҳеҷ гоҳ бойгонӣ намешаванд ва ҳеҷ чиз ҳазф намешавад — чатҳои бойгонишуда танҳо ба ин ҷо гузаронида мешаванд.',
      autoArchiveDaysLabel: 'Архив пас аз',
      autoArchiveDaysUnit: 'рӯзҳои бефаъолӣ',
      defaultsTo: label => `Қимати пешфарз ${label} аст.`
    },
    toolsets: {
      loadingConfig: 'Танзим бор карда мешавад',
      savedTitle: 'Маълумоти дастрасӣ нигоҳ шуд',
      removedTitle: 'Маълумоти дастрасӣ нест шуд',
      set: 'Таъйн кардан',
      notSet: 'Таъйн нашуда',
      selectedTitle: 'Таъминдиккунанда интихоб шуд',
      failedLoad: 'Бор кардани танзими абзор ноком буд',
      webCapabilityUnset: 'Таътил нашуда',
      webUseForSearch: 'Барои ҷоиёбӣ истифода баред',
      webUseForExtract: 'Барои бароварда истифода баред',
      webUsedForSearch: 'Манбаъи ҷоиёбӣ',
      webUsedForExtract: 'Манбаъи бароварда',
      loadingModels: 'Каталоги моделҳо бор карда мешавад...',
      modelSectionTitle: 'Модел',
      modelInUse: 'Истифода мешавад',
      modelDefault: 'Бозорифта',
      modelInactiveHint: 'Барои тағйири модели он, аввал ин аз ҳисобро интихоб кунед.',
      modelSelectedTitle: 'Модел интихоб шуд',
      terminalBackend: {
        sectionTitle: 'Аз ҳисоби иҷро',
        loading: 'Аз ҳисобҳои иҷро санҷиш дар ҳол мегузарад…',
        failedLoad: 'Аз ҳисобҳои терминал баровардан мумкин нашуд',
        ready: 'Тайёр',
        needsSetup: 'Ниёзи ба танзим дорад',
        unavailable: 'Дастнопаст',
        inUse: 'Истифода мешавад',
        selectedTitle: 'Аз ҳисоб интихоб шуд',
        needsSetupHint:
          'Ҳоло ин аз ҳисобро интихоб карда метавонед — то дамгирии пурра шавад, фармонҳо ноком мешаванд.',
        selectedMessage: backend =>
          `Фармонҳои терминал акнун тавассути ${backend} иҷро мешаванд. Ба сессияҳои нав таъсир мекунад.`,
        failedSelect: backend => `Интихоби ${backend} ноком шуд`
      },
      noProviderOptions:
        'Ин якбораи абзур ягон варианти провайдер надорад — онро фаъол кунед, он бо созатҳои ҷорӣ шумо кор мекунад.',
      noProviders: 'Ҳозир барои ин якбораи абзур ҳеҷ провайдер мавжуд нест.',
      ready: 'Тайёр',
      needsSignIn: 'Воридшавӣ талаб аст',
      needsSetup: 'Танзим талаб аст',
      openamerIncluded:
        'Дар муқовиси илтишоми OpenAmer ҳамгиро шудааст — барои фаъолсозӣ ба OpenAmer Portal ворид шавед.',
      openamerAuthNeededTitle: 'Ба OpenAmer Portal ворид шавед',
      openamerAuthSignIn: 'Ворид шудан',
      openamerAuthDoneTitle: 'OpenAmer Portal пайваст шудааст',
      openamerAuthDoneMessage: 'Бэкендҳои илтишоми шумо ҳоло фаъол ҳастанд.',
      openamerAuthFailed: 'Воридшавӣ ба OpenAmer Portal пурра нашуд',
      noApiKeyRequired: 'Калиди API лозим нест.',
      postSetupInstalledHint: 'Насоб шудааст. Танзимро танҳо агар ягон чизи хато шуда ба даст оҳед, аз нав иҷро кунед.',
      postSetupRun: 'Иҷрои танзим',
      postSetupRerun: 'Аз нав иҷрои танзим',
      postSetupInstalled: 'Насоб шудааст',
      postSetupRunning: 'Насоб карда истодааст…',
      postSetupStarting: 'Оғоз карда истодааст…',
      postSetupCompleteTitle: 'Танзим ба иттиом расид',
      postSetupErrorTitle: 'Танзим бо хатҳо ба иттиом расид',
      savedMessage: key => `${key} навсозӣ шуд.`,
      removedMessage: key => `${key} хориҷ карда шуд.`,
      failedSave: key => `Захира кардани ${key} ноком шуд`,
      failedRemove: key => `Нест кардани ${key} ноком шуд`,
      failedReveal: key => `Намоиш додани ${key} ноком шуд`,
      removeConfirm: key => `Нест кардани ${key} аз .env?`,
      selectedMessage: provider => `${provider} ҳоло фаъол аст.`,
      failedSelect: provider => `Интихоби ${provider} ноком шуд`,
      openamerAuthNeededMessage: provider =>
        `${provider} захира шуд, аммо то ба OpenAmer Portal ворид нашавед, фаъол намешавад.`,
      postSetupHint: step =>
        `Ин бакенд насби яккаро талаб мекунад (${step}). Дар ин дастгоҳ иҷро мешавад — метавонад чанд дақиқа вақт гирад.`,
      postSetupCompleteMessage: step => `${step} насб шуд.`,
      postSetupErrorMessage: step => `Логи ${step}-ро санҷед.`,
      postSetupFailed: step => `Иҷрои танзимоти ${step} ноком шуд`,
      webSearchActive: backend => `Ҷустуҷӯ: ${backend}`,
      webExtractActive: backend => `Истихроҷ: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ҳоло веб ${capability}-ро идора мекунад.`,
      failedSelectCapability: provider => `Танзими ${provider} ноком шуд`,
      modelCount: count => `${count} модел${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ба сессияҳои нав татбиқ мешавад.`,
      failedSelectModel: model => `Интихоби ${model} ноком шуд`
    },
    closeSettings: 'Пӯшидани танзимот',
    exportConfig: 'Содир кардани танзимот',
    importConfig: 'Ворид кардани танзимот',
    resetToDefaults: 'Барқарор кардани танзимоти пешфарз',
    resetConfirm: 'Ҳамаи танзимот ба пешфарзҳои OpenAmer барқарор карда шаванд?',
    exportFailed: 'Содиркунӣ ноком шуд',
    resetFailed: 'Барқароркунӣ ноком шуд',
    nav: {
      providers: 'Таъминкунандагон',
      providerAccounts: 'Ҳисобҳо',
      providerApiKeys: 'Калидҳои API',
      providerCustomEndpoints: 'Нуқтаҳои пайвасти фармоишӣ',
      gateway: 'Дарвоза',
      apiKeys: 'Абзорҳо ва калидҳо',
      keybinds: 'Миёнабурҳои клавиатура',
      keysTools: 'Абзорҳо',
      keysSettings: 'Танзимот',
      mcp: 'MCP',
      archivedChats: 'Суҳбатҳои бойгонишуда',
      about: 'Дар бораи барнома',
      billing: 'Ҳисоббаробаркунӣ',
      notifications: 'Огоҳиҳо',
      plugins: 'Васлкунакҳо',
      groups: {
        chat: 'Чат ва ҷавобҳо',
        connect: 'Дастрасӣ ва калидҳо',
        behavior: 'Рафтор',
        surface: 'Интерфейс',
        system: 'Система'
      },
      appearanceViews: {
        display: 'Намоиш',
        language: 'Забон',
        pet: 'Ҳамроҳ',
        theme: 'Мавзӯъ'
      },
      modelViews: {
        main: 'Модели асосӣ',
        fallback: 'Моделҳои эҳтиётӣ',
        auxiliary: 'Моделҳои ёрирасон',
        subagents: 'Зерагентҳо',
        moa: 'Омезиши агентҳо'
      }
    },
    sections: {
      model: 'Модел',
      chat: 'Суҳбат',
      appearance: 'Намуди зоҳирӣ',
      workspace: 'Фазои корӣ',
      safety: 'Бехатарӣ',
      memory: 'Хотира ва замина',
      voice: 'Овоз',
      advanced: 'Пешрафта'
    },
    searchPlaceholder: {
      about: 'Дар бораи OpenAmer барои мизи корӣ',
      config: 'Ҷустуҷӯи танзимот...',
      gateway: 'Пайвастшавӣ ба дарвоза...',
      keys: 'Ҷустуҷӯи калидҳои API...',
      mcp: 'Ҷустуҷӯи серверҳои MCP...',
      sessions: 'Ҷустуҷӯи ҷаласаҳои бойгонишуда...'
    },
    modeOptions: {
      light: {
        label: 'Равшан',
        description: 'Сатҳҳои равшани мизи корӣ'
      },
      dark: {
        label: 'Торик',
        description: 'Муҳити кории камдурахш'
      },
      system: {
        label: 'Система',
        description: 'Пайи намуди ОС'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer барои мизи корӣ',
      version: value => `Версия ${value}`,
      versionUnavailable: 'Версия даступно нест',
      updates: 'Навсозиҳо',
      checkNow: 'Ҳоло санҷед',
      checking: 'Санҷиш...',
      seeWhatsNew: 'Бубинед чӣ навӣ',
      updateNow: 'Ҳоло навсозӣ кунед',
      releaseNotes: 'Эзоҳҳои нашр',
      onLatest: 'Шумо версияи охиринро истифода мебаред.',
      installing: 'Ҳоло навсозӣ насб шуда истодааст.',
      cantUpdate: 'Ин версия наметавонад худро аз дохили замият навсозӣ кунад.',
      cantReach: 'Мо натавонистем ба сервери навсозӣ пайваст шавем.',
      tapCheck: 'Барои ҷустуҷӯи навсозиҳо "Ҳоло санҷед"-ро пахш кунед.',
      updateReady: count => `Навсозии нав омода аст (${count} тағйирот${count === 1 ? '' : 's'} дохил аст).`,
      lastChecked: age => `Бори охир санҷида шуд ${age}`,
      justNowSuffix: ' · ҳоло-ҳоло',
      automaticUpdates: 'Навсозиҳои автоматикӣ',
      automaticUpdatesDesc:
        'OpenAmer ба таври автоматикӣ дар замина навсозиҳоро месанҷад ва вақте ки яке омода шавад, ба шумо хабар медиҳад.',
      branchCommit: (branch, commit) => `Шаха ${branch} · Коммит ${commit}`,
      never: 'ҳеҷ гоҳ',
      justNow: 'ҳоло-ҳоло',
      minAgo: count => `${count} дақиқа пеш`,
      hoursAgo: count => `${count} соат пеш`,
      daysAgo: count => `${count} рӯз пеш`
    },
    customEndpoints: {
      title: 'Эндпоинтҳои фармоишӣ',
      delete: 'Нест кардани эндпоинт',
      emptyTitle: 'Эндпоинтҳои фармоишӣ нест',
      emptyDesc: 'Дар поён эндпоинти мутобиқи OpenAI илова кунед.',
      providerId: 'ID-и таъминкунанда',
      endpointUrl: 'URL-и эндпоинт',
      defaultModel: 'Модели пешфарз',
      apiKey: 'Калиди API',
      useForNewChats: 'Барои чатҳои нав истифода шавад',
      discover: 'Ошкориш моделҳо',
      newEndpoint: 'Эндпоинти навбатӣ'
    },
    computerUse: {
      checking: 'Санҷиши ҳолати Computer Use…',
      installHint: 'Барои идораи ин мошин, бэкенди cua-driver-ро дар зер насб кунед.',
      screenRecording: 'Сабти экран',
      driverHealth: 'Ҳолати драйвер',
      ready: 'Computer Use тайёр аст. Аз агент пурсӣ кунед, то як барномаро сабт кунад ва дар атрофи он клик кунад.'
    },
    uninstall: {
      dangerZone: 'Минтақаи хатар',
      confirm: 'Тасдиқи насб хориш',
      action: 'Насб хориши OpenAmer',
      guiTitle: 'Насб хориши танҳо Chat GUI',
      guiDesc: 'Ин барномаи десктопӣро нест кун. Агенти OpenAmer, конфигуратсия ва чатҳои шумо ҳамъон мемоянд.',
      guiConsequence: 'Chat GUI-и десктопӣ (ин барнома ва маълумоти он)',
      liteTitle: 'Насб хориши GUI + агент, маълумоти ман нигоҳ дошта шавад',
      liteDesc:
        'Барнома ва агенти OpenAmer-ро нест кун, аммо конфигуратсия, чатҳо ва маҳфиятҳоро барои насби оянда нигоҳ дор.',
      liteConsequence: 'Chat GUI ва агенти OpenAmer (конфигуратсия, чатҳо ва маҳфиятҳо нигоҳ дошта мешаванд)',
      fullTitle: 'Насб хориши ҳама чиз',
      fullDesc:
        'Барнома, агент ва ҳамаи маълумоти корбар - конфигуратсия, чатҳо, вазифаҳои банақшагирӣшуда, маҳфиятҳо ва логҳоро нест кун.',
      fullConsequence: 'ҲАМА ЧИЗ - Chat GUI, агенти OpenAmer ва ҳамаи конфигуратсия, чатҳо, маҳфиятҳо ва логҳои шумо'
    },
    billingUi: {
      threshold: 'Остона',
      thresholdAria: 'Остонаи пур кардани худкор',
      reloadTo: 'Аз нав пур кардан то',
      reloadToAria: 'Миқдори аз нав пур кардани худкор',
      turnOffQuestion: 'Пур кардани худкор хомӯш карда шавад?',
      turnOff: 'Хомӯш кардан',
      disable: 'Ғайрифаъол кардан',
      openVerification: 'Кушодани саҳифаи тасдиқ',
      dismiss: 'Пӯшидан',
      waiting: 'Интизори пайванди тасдиқ…',
      verifyToContinue: 'Барои идома тасдиқ кунед',
      openPortal: 'Кушодани портал',
      currentPlan: 'Нақшаи ҷорӣ',
      scheduled: 'Ба нақша гирифташуда',
      downgrade: 'Паст кардани нақша',
      backToBilling: 'Бозгашт ба пардохтҳо',
      plans: 'Нақшаҳо',
      noPlans: 'Ҳоло ягон нақша барои иваз кардан дастрас нест.',
      tryAgain: 'Аз нав кӯшиш кунед'
    },
    memoryProvider: {
      loadFailed: error => `Танзимоти таъминкунандаи хотира бор нашуд: ${error}`,
      retry: 'Аз нав кӯшиш',
      loading: 'Танзимоти таъминкунандаи хотира бор шуда истодааст...',
      settingsTitle: label => `Танзимоти ${label}`,
      pillSet: label => `${label} танзим шудааст`,
      pillUnset: label => `${label} танзим нашудааст`,
      fullConfig: 'Конфигуратсияи пурра…'
    }
  },
  skills: {
    tabSkills: 'Малафатҳо',
    tabToolsets: 'Асобобҳо',
    tabHub: 'Менӯ зиёният',
    all: 'Ҳама',
    searchSkills: 'Ҷоиши малафатҳо...',
    searchToolsets: 'Ҷоиши абзорҳо...',
    refresh: 'Тоза кардани малафатҳо',
    refreshing: 'Малафатҳо тоза карда мешаванд',
    loading: 'Имкониятҳо бор карда мешаванд...',
    noSkillsTitle: 'Ягон малафат ёфт нашуд',
    noSkillsDesc: 'Ҷоиши васеътар ё категорияи дигарро азмаиш кунед.',
    noToolsetsTitle: 'Ягон маҷмӯа абзор ёфт нашуд',
    noToolsetsDesc: 'Дархости ҷоишро васеътар кунед.',
    noDescription: 'Тавсиф нест.',
    configured: 'Танҳошуда',
    needsKeys: 'Калидҳо лозим',
    visionModelHint:
      'Тасдир аз танҳои модели ёрдамӣ истифода мебарад — модели тасдирӣ дар ҳамон ҷоин интихоб мешавад, на аз ҳар як таъмоновоз дар ин ҷо.',
    visionModelLink: 'Дар Танҳо → Моделҳо модели тасдирӣ интихоб кунед',
    skillsLoadFailed: 'Бор кардани малафатҳо ноком буд',
    toolsetsRefreshFailed: 'Навшавии маҷмӯаҳои абзарҳо ноком буд',
    skillEnabled: 'Машқ фаъол шуд',
    skillDisabled: 'Машқ ғайрифаъол шуд',
    toolsetEnabled: 'Маҷмӯаи абзарҳо фаъол шуд',
    toolsetDisabled: 'Маҷмӯаи абзарҳо ғайрифаъол шуд',
    sortMostUsed: 'Бозтар истифодашаванд',
    sortAlpha: 'А–З',
    sortMostUsedDesc: '↓ Бозтар истифодашаванд',
    sortLeastUsedAsc: '↑ камтар истифодашаванд',
    enableAll: 'Ҳамаи онҳоро фаъол кун',
    disableAll: 'Ҳамаи онҳоро ғайрифаъол кун',
    disableUnused: 'Истифоданашудаҳоро ғайрифаъол кун',
    bulkNoChange: 'Тағйирот нестанд.',
    provenance: {
      agent: 'Омӯхта',
      bundled: 'Дар дастман',
      hub: 'Марказ'
    },
    changesApplyNewSessions: 'Тағйирот ба сессияҳои нав татбиқ мешаванд.',
    skillUpdated: 'Машқ нав шуд',
    edit: 'Таҳрир',
    archive: 'Бойгон',
    skillArchivedTitle: 'Малала тасдиқшуда',
    skillArchivedMessage: 'Боздиҳто бо тавассути openamer curator restore.',
    hub: {
      searchPlaceholder: 'Ҷоини малалаҳоро ҷустӯ кун',
      search: 'Ҷустӯ',
      searching: 'Ҷустӯ дар ҳол истодааст...',
      connectingHubs: 'Пай кардани пай то ҷои малалаҳо...',
      connectedHubs: 'Ҷоиҳои пайшуда:',
      featured: 'Малалаҳои машҳур',
      landingHint:
        'Ҷойи малалаҳоро ҷустӯ кунед то малалаҳои насбшавандаро аз нишонаи расмӣ, GitHub ва манбаъҳои ҷомеагиро назар андозед.',
      noResults: 'Дар ҷойи малалаҳо ягон мувофиқ ёфт нашуд.',
      installed: 'Насбшуда',
      install: 'Насб',
      installing: 'Дар ҳоли насб...',
      uninstall: 'Буд бардостан',
      uninstalling: 'Дар ҳоли буд бардостан...',
      updateAll: 'Насбшударо нав кардан',
      updating: 'Дар ҳоли нав кардан...',
      preview: 'Пешнамоиш',
      scan: 'Скан',
      scanning: 'Дар ҳоли скан...',
      close: 'Пӯшид',
      files: 'Файлҳо',
      noReadme: 'Ин малафея пешдамои SKILL.md надорад.',
      trust: {
        builtin: 'дастопош',
        trusted: 'эътимоднокарда',
        community: 'ҷамоа'
      },
      verdictSafe: 'Бозигаар',
      verdictCaution: 'Огоҳӣ',
      verdictDangerous: 'Хавфнок',
      policyAllow: 'Насб иҷозат дода шудааст',
      policyAsk: 'Пеш аз насб бодиқиш кунед',
      policyBlock: 'Насб бо сиёсат манъ карда шудааст',
      noFindings: 'Ягон хатори амният ёфт нашуд.',
      updateStarted: 'Малафеяҳои насбшуда нав карда мешаванд...',
      actionFailed: 'Амалиёти малафея ноком шуд',
      actionLog: 'Садои амалиёт',
      loadFailed: 'Маркази малафеяҳо бор нашуда',
      previewFailed: 'Пешдамои малафея ноком шуд',
      scanFailed: 'Скан амният ноком шуд',
      searchFailed: 'Ҷустуҷӯ дар марказ ноком шуд',
      resultCount: (count, ms) => `${count} натиҷа${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Вақт ба охир расид: ${sources}`,
      findings: count => `${count} ёфта${count === 1 ? '' : 's'}`,
      installStarted: name => `Насб кардани ${name}...`,
      uninstallStarted: name => `${name} аз насб бароварда мешавад...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} маҷмӯи абзор фаъол аст`,
    configureToolset: label => `Танзими ${label}`,
    toggleToolset: label => `Фаъол/ғайрифаъол кардани маҷмӯи абзори ${label}`,
    appliesToNewSessions: name => `${name} ба сессияҳои нав татбиқ мешавад.`,
    failedToUpdate: name => `Навсозии ${name} муяссар нашуд`,
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} барои сессияҳои нав навсозӣ шуд.`,
    usageCount: count => `истифодашуда ${count}×`,
    emptyNoneFound: noun => `${noun} ёфт нашуд`,
    emptyNothingMatches: query => `Чизе ба «${query}» мувофиқ нест.`,
    emptyNoneAvailable: noun => `Ҳанӯз ${noun} даступно нест.`,
    tabPlugins: 'Плагинҳо',
    searchPlugins: 'Ҷустуҷӯи плагинҳо...',
    pluginsCount: n => `${n} плагинҳо`,
    pluginsEmptyTitle: 'Ягон плагин ёфт нашуд',
    pluginsEmptyDesc: 'Аз анбори Гит дар боло якеро насб кунед — плагинҳои агент то фаъол шудан беҳаракат мемонанд.',
    pluginsNoMatch: 'Ягон плагин ба ин ҷустуҷӯ мувофиқ нест',
    pluginsLoadFailed: 'Плагинҳоро бор карда натавонист',
    pluginsInstall: 'Насб',
    pluginsInstallOk: name => `Плагини "${name}" насб шуд`,
    pluginsInstallFailed: 'Насб нашуд',
    pluginsInstallPlaceholder: 'соҳиб/репозиторий ё https://github.com/owner/repo',
    pluginsRescan: 'Аз нав скан',
    pluginsRescanFailed: 'Аз нав скан карда нашуд',
    pluginsStatusDisabled: 'ғайрифаъол',
    pluginsStatusEnabled: 'фаъол',
    pluginsSearchFailed: 'Ҷустуҷӯ дар ГитХаб нашуд',
    pluginsDiscoverAction: query => `Дар ГитХаб "${query}"-ро ҷустуҷӯ кунед`,
    pluginsDiscoverResults: (n, query) => `Репозиторияҳои ${n} бо теги openamer-plugin барои "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Дар GitHub чизе барои "${query}" ёфт нашуд — ҷустуҷӯ танҳо репозиторияҳоеро меёбад, ки мавзӯи openamer-plugin доранд, ва ҷустуҷӯи GitHub бе аутентификатсия маҳдуди суръат аст. Ба ҷои он дар боло owner/repo-и дақиқро насб кунед.`,
    pluginsStatusInactive: 'ғайрифаъол',
    pluginsToggleFailed: 'Ҳолати плагинро тағйир додан муяссар нашуд'
  },
  starmap: {
    title: 'Графики хотирот',
    close: 'Пӯшидани графики хотирот',
    refresh: 'Тоза кардан',
    memory: 'Хотирот',
    filterAll: 'Ҳама',
    filterUsed: 'Истифодашуда',
    filterLearned: 'Омӯхташуда',
    viewGraph: 'График',
    loadFailed: 'Графики хотиротро бор кардан нашуд',
    loading: 'Бор кардан…',
    emptyTitle: 'Ҳанӯз омӯхта нашудааст',
    emptyDesc: 'Аз онӯнки OpenAmer барои кори шумо малака ва хотиротҳо мӯҳтадид, онҳо дар ин ҷо мешаванд.',
    share: 'Музҳи харита',
    shareHint:
      'Коди онро нусха кӯҳед, то ин харитаро мубодила кунед ё якеро час кӯҳед, то бор кунед. Он танҳо сохториро дар бар мегирад, на матни хотирот ё малакаи шуморо.',
    shareTitle: 'Ворид/содироти харита',
    sharePlaceholder: 'Коди харитаро час кӯҳед…',
    copy: 'Нусха кардани коди харита',
    copied: 'Нусха шуд!',
    importMap: 'Вориди харита',
    importBtn: 'Бор кардан',
    importEmpty: 'Коди харитаро часбонед, то онро бор кунед.',
    importedBadge: 'Харитаи воридшуда',
    resetToMine: 'Бозгашт ба харитаи ман',
    subtitle: (nodes, clusters) => `${nodes} маҳорат дар ${clusters} категория`,
    importSuccess: nodes => `Харита бо ${nodes} ${nodes === 1 ? 'node' : 'nodes'} бор карда шуд.`
  },
  agents: {
    close: 'Пӯшидани агенҳо',
    title: 'Даргирии дарахт',
    subtitle: 'Фаъолияти зиндаи зояногиён дар ин навба.',
    emptyTitle: 'Зояногиёни зинда нестанд',
    emptyDesc: 'Вақте кор ба зояногиён супорида мешавад, зояногиёни фарзан пешрафти худро дар ин ҷо мегироранд.',
    running: 'Ишқол мекунад',
    failed: 'Нокомуд шуд',
    done: 'Анҷом ёфт',
    streaming: 'Мегузарад',
    files: 'Файлҳо',
    ageNow: 'ҳозир',
    moreFiles: count => `+${count} файли дигар`,
    delegation: index => `Делегатсия ${index}`,
    workers: count => `${count} коргар`,
    workersActive: count => `${count} фаъол`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} фаъол`,
    failedCount: count => `${count} нокомшуда`,
    toolsCount: count => `${count} абзор`,
    filesCount: count => `${count} файл`,
    updatedAgo: age => `нав карда шуд ${age}`,
    ageSeconds: seconds => `${seconds} сония пеш`,
    ageMinutes: minutes => `${minutes} дақиқа пеш`,
    ageHours: hours => `${hours} соат пеш`,
    ageDays: days => `${days} рӯз пеш`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes} дақ ${seconds}с`,
    tokens: value => `${value} ток`
  },
  commandCenter: {
    close: 'Пӯшидани маркази фармон',
    paletteTitle: 'Палитраи фармон',
    back: 'Бозгашт',
    searchPlaceholder: 'Ҷустуҷӯи сессияҳо, намудҳо ва амалҳо',
    goTo: 'Рафтан ба',
    goToSession: 'Рафтан ба сессия',
    branches: 'Шохтаҳо',
    commands: 'Фармонҳо',
    commandCenter: 'Маркази фармонҳо',
    appearance: 'Намуд',
    settings: 'Танзимот',
    changeTheme: 'Иваз кардани мавзӯъ',
    changeColorMode: 'Иваз кардани ҳолати ранг…',
    pets: {
      title: 'Ҳайвонҳои хонагӣ',
      placeholder: 'Ҷустҷӯи ҳайвонҳои хонагӣ…',
      loading: 'Бор кардани галереяи `petdex`…',
      error: 'Галереяи `petdex` дастёс нашуд.',
      staleBackend:
        'Барои истифодаи ҳайвонҳои хонагӣ OpenAmer-ро аз нав оғоз кунед — бақлидаи футур ин хусусиятро надорад.',
      empty: 'Ҳайвони хонагии мувофиқ нест.',
      turnOff: 'Хомӯш кардан',
      turnOn: 'Роҳ кардан',
      installed: 'Насб шудааст',
      generatedTag: 'Сохта шудааст',
      adoptFailed: 'Сабти кардани он ҳайвони хонагӣ мумкин нашуд.',
      toggleFailed: 'Хомӯш ё равон кардани ҳайвони хонагӣ мумкин нашуд.',
      noneAvailable: 'Ҳайвони хонагии дастёс нест — якеи зеринро интихоб кунед.'
    },
    generatePet: {
      title: 'Ҳайвон тайёд кардан',
      placeholder: 'Тайёд кардани ҳайвон тавсиф кунед…',
      promptHint: 'Тавсиф нависед, сипас баъди он Enter-ро барои тайёри чор намоиш зур кардан.',
      readyHint: 'Барои тайёри чор намоиш аз тавсифи худ Enter-ро пахш кунед.',
      generate: 'Тайёд кардан',
      generating: 'Тайёд карда истодааст…',
      retry: 'Аз нав кӯшиш',
      hatch: 'Боз кардан',
      spawning: 'Пайдо карда истодааст…',
      hatching: 'Ҳайвонати шумо боз карда истодааст…',
      hatchingSub: 'Онро ба ҳаёт оварда истодааст…',
      hatched: 'Он боз шуд!',
      hatchComposing: 'Ҷамъ карда истодааст…',
      hatchSaving: 'Балки наздикӣ…',
      namePlaceholder: 'Ҳайвонати худ номгузоред',
      staleBackend: 'OpenAmer-ро навсозӣ кунед, то ки ҳайвонҳо тайёд карда шаванд.',
      backgroundHint: 'Шумо инро пӯшида метавонавед — OpenAmer ба шумо хабар медиҳад, вақте кор ба анҷом мешавад.',
      slowProviderHint: 'Ин метавонад якчанд дақиқа вақт байд гирад',
      remix: 'Тағйир додан',
      remixConfirmTitle: 'Ин намоишро тағйир додан мехоҳид?',
      remixConfirmBody:
        'Бо як нуқтаи истифода барои тайғара як ҷойи нав месозад. Ин метавонад якчанд дақиқа вақт б гирад.',
      genericError: 'Тайғара нашуд — аз нав боз кӯшиш ёрмеш ё пешниҳодро интихоб кунед.',
      referenceImageTooLarge: 'Тасвири муқовамма хеле калон аст. Яке тоҳи 16 MB истифода баред.',
      referenceImageInvalid: 'Тасвири муқовамма хонда нашуд. PNG, JPG, WebP ё GIF-ро истифода баред.',
      adopt: 'Қабул кардан',
      startOver: 'Аз нав',
      hatchRow: (_state, done, total) => `Расми кашидани фрейми ${done} аз ${total}…`
    },
    installTheme: {
      title: 'Услубро насб кардан…',
      pageTitle: 'Услубро насб кардан',
      placeholder: 'Дар Бозори VS Code ҷустӣ мекунед...',
      loading: 'Дар Бозор ҷустӣ карда истодааст...',
      error: 'Бозор дастрас шуд.',
      empty: 'Услубҳои мувофиқ нестанд.',
      install: 'Насб кардан',
      installing: 'Насб карда истодааст...',
      installed: 'Насб шуд',
      installs: count => `${count} насб`
    },
    settingsFields: 'Майдонҳои танзим',
    mcpServers: 'Серверҳои MCP',
    archivedChats: 'Сӯҳбатҳои нигоҳдоштӣшуда',
    sections: {
      maintenance: 'Нигоҳдорӣ',
      sessions: 'Дастsessionҳо',
      system: 'Система',
      usage: 'Истифода'
    },
    sectionDescriptions: {
      maintenance: 'Диагностика, нусхагиҳои эҳтиёт, куратор ва маълумоти хотира',
      sessions: 'Ҷустуҷу ва идораи машғулотҳо',
      system: 'Статус, журналҳо ва амалиёти система',
      usage: 'Фаъолияти токен, арзонӣ ва малақа дар давоми вақт'
    },
    nav: {
      newChat: {
        title: 'Машғулоти нав',
        detail: 'Оғози машғулоли нав'
      },
      settings: {
        title: 'Танзимот',
        detail: 'Танзими OpenAmer дар компютер'
      },
      skills: {
        title: 'Имкониятҳо',
        detail: 'Малақаҳо, абзорҳо ва серверҳои MCP'
      },
      messaging: {
        title: 'Паёмӯзӣ',
        detail: 'Танзими Telegram, Slack, Discord ва дигарон'
      },
      artifacts: {
        title: 'Артефактҳо',
        detail: 'Матодуби натиҷаҳои тавлидшуда'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Панели машғулотҳо',
        detail: 'Ҷустуҷу, неъкарӣ ва идораи машғулотҳо'
      },
      system: {
        title: 'Панели система',
        detail: 'Статуси шлюз, журналҳо, аз нав кардан/барқарорсозӣ'
      },
      usage: {
        title: 'Панели истифода',
        detail: 'Токен, арзон ва фаъолияти малаҳа'
      }
    },
    providerNavigate: 'Саросар',
    providerSessions: 'Ҷонлашҳо',
    refresh: 'Тоза кардан',
    refreshing: 'Тоза карда истодааст...',
    noResults: 'Натиҷаи мувофиқ ёфт нашуд.',
    pinSession: 'Дӯст кардани ҷонлашӣ',
    unpinSession: 'Дӯст кардани ҷонлашӣ хазф',
    exportSession: 'Содирот кардани ҷонлашӣ',
    deleteSession: 'Нест кардани ҷонлашӣ',
    noSessions: 'Ҷонлашҳо нестанд.',
    gatewayRunning: 'Шлюзи паём кор мекунад',
    gatewayStopped: 'Шлюзи паём тавақтӣ шудааст',
    restartGateway: 'Шлюзиро аз нав сар кун',
    gatewayRestartFailed: 'Аз нав сар кардани шлюз нобуд.',
    updateOpenAmer: 'OpenAmer-ро нав кун',
    actionRunning: 'кор мекунад',
    actionDone: 'тайёр',
    actionFailed: 'нобуд',
    actionStartedWaiting: 'Амалиёт оғоз шуд, вазъат интизор мешавад...',
    loadingStatus: 'Вазъат бор карда мешавад...',
    recentLogs: 'Логҳои охирин',
    noLogs: 'Ҳанӯз лог бор карда нашудааст.',
    statSessions: 'Сессияҳо',
    statApiCalls: 'Дархости API',
    statTokens: 'Токенҳои вурууд/хуруд',
    statCost: 'Ҳароҷати тахминӣ',
    loadingUsage: 'Бориши истифода бор карда мешавад...',
    retry: 'Аз нав кӯшиш',
    dailyTokens: 'Токенҳои рӯзна',
    input: 'вурууд',
    output: 'хуруд',
    noDailyActivity: 'Фаъолияти рӯзна нест.',
    topModels: 'Моделҳои машҳур',
    noModelUsage: 'Ҳанӯз истифодаи модел нест.',
    topSkills: 'Малакаҳои машҳур',
    noSkillActivity: 'Ҳанӯз фаъолияти малака нест.',
    logFile: 'Файли лог',
    logLevel: 'Дараҷа',
    logSearchPlaceholder: 'Фильтри сатрҳои логи...',
    maintenance: {
      runOps: 'Диагностика',
      doctor: 'Иҷрои диагностика',
      doctorDesc: 'Саломтии насб, конфигурация ва таъминозундагон',
      securityAudit: 'Аудити амният',
      securityAuditDesc: 'Ҷоиҳӣ конфигурация ва малакаҳо барои танзимоти хатарнок',
      backup: 'Эҷоди нусхаи пойгоҳӣ',
      backupDesc: 'Фистури конфигурация, хотирот, малакаҳо ва ҷалашҳо ба ZIP',
      debugShare: 'Мубодилаи ислоҳӣ',
      debugShareDesc:
        'Борди гирии ҳисоботи пӯшӯд ва логҳо, пайвастҳои мубодилагирӣ гиред (баъди 6 соат худкор нест мешаванд)',
      debugShareRunning: 'Борди гирии ҳисоботи ислоҳӣ...',
      debugShareLinks: 'Пайвастҳои мубодила',
      debugShareFailed: 'Мубодила нуқса хушт',
      copyLink: 'Нусхагирии пайваст',
      linkCopied: 'Пайваст нусха гирифт',
      curator: 'Муҳakkimi малакаҳо',
      curatorDesc: 'Тафтиши фоне, ки малакаҳои кӯҳнаи сохтаи агентро архив мекунад',
      curatorPaused: 'Тавақтафӣ',
      curatorActive: 'Фаъол',
      curatorDisabled: 'Ғайрифаъол',
      curatorNeverRan: 'Ҳеҷ гошт',
      pause: 'Истӯпораӣ',
      resume: 'Давом додан',
      runNow: 'Ҳозир иҷро кун',
      memoryData: 'Маълумоти хотира',
      memoryDataDesc: 'Файлҳои дарахоми хотира ба ҳар як сессия ворид карда шудаанд',
      builtinMemory: 'дарахомӣ',
      memoryFile: 'Хотираи агент (MEMORY.md)',
      userFile: 'Профили корбар (USER.md)',
      empty: 'холӣ',
      resetMemory: 'Аз нав кардани хотира',
      resetUser: 'Аз нав кардани профил',
      resetAll: 'Аз нав кардани ҳарду',
      resetFailed: 'Аз нав кардани хотира нисъат шуд',
      running: 'Иҷро мешавад...',
      viewLog: 'Сабти амал',
      curatorLastRun: when => `Охирин бор ${when}`,
      memoryProvider: name => `Провайдери фаъол: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target}-ро нест кунед? Ин амалро бебозгашт кардан мумкин аст.`,
      resetDone: files => `${files} нест карда шуд.`,
      actionStarted: name => `${name} оғоз шуд — лог пайгирӣ мешавад...`,
      actionFailed: name => `${name} оғоз нашуд`
    },
    startInBranch: branch => `Гуфтугӯи нав дар ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Сессияҳои фаъол ${count}`,
    days: count => `${count} рӯз`,
    actualCost: cost => `воқеи ${cost}`,
    noUsage: period => `Дар ${period} рӯзи охир истифода нашудааст.`,
    actions: count => `${count} амал`
  },
  messaging: {
    search: 'Ҷоиёб кардани пайвозҳо...',
    loading: 'Платформаҳои пайвозӣ бор карда мешаванд...',
    loadFailed: 'Платформаҳои пайвозӣ бор нашуданд',
    states: {
      connected: 'Пайваст',
      connecting: 'Алоқа ўрнатилмоқда',
      disabled: 'Ёғрилган',
      fatal: 'Хатол',
      gateway_stopped: 'Хабар шлюзи тўхтади',
      not_configured: 'Танзимлаш талаб қилинади',
      pending_restart: 'Қайта ишга тушириш керак',
      retrying: 'Қайта уринилмоқда',
      startup_failed: 'Ишга тушириш муваффақиятли бўлмади'
    },
    unknown: 'Номаълум',
    hintPendingRestart: 'Ушбу ўзгаришни қўллаш учун шлюзни ҳолат панелидан қайта ишга туширинг.',
    hintGatewayStopped: 'Алоқани ўрнатиш учун шлюзни ҳолат панелидан ишга туширинг.',
    credentialsSet: 'Маълумотлар ўрнатилди',
    needsSetup: 'Танзимлаш талаб қилинади',
    gatewayStopped: 'Хабар шлюзи тўхтади',
    getCredentials: 'Маълумотларингизни олинг',
    openSetupGuide: 'Танзимлаш ҳужажини очинг',
    required: 'Тақдиман',
    recommended: 'Тавсия қилинади',
    noTokenNeeded:
      'Бу платформада токен керак эмас. Юқоридаги танзимлаш ҳужажидан фойдаланинг, сўнгра уни пастда ёқинг.',
    enabled: 'Ёқилган',
    disabled: 'Ғайлаш',
    unsavedChanges: 'Таҳрироти нигоҳнашуда',
    saving: 'Нигоҳ дошта истода...',
    saveChanges: 'Таҳриротро нигоҳ доштан',
    saved: 'Нигоҳ шуд',
    replaceValue: 'Арзиши ҷорӣро иваз кунед',
    openDocs: 'Ҳуҷҷатҳоро кушод',
    restartToApply: 'Ин таҳрир пас аз аз нав ба кор даромадани шлюз амал мекунад.',
    restartToReconnect: 'Эътимодномаҳои нав пас аз аз нав ба кор даромадани шлюз амал мекунанд.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Токени бот',
        help: 'Бо @BotFather бот соз, сипасан токени додашударо часб кун.',
        placeholder: 'Токени боти Telegram-ро часб кунед'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ID-и корбарони иҷозатдодашудаи Telegram',
        help: 'Тавсия мешавад. ID-ҳои адами бо нуқтаи ҳарфӣ аз @userinfobot. Без ин, ҳар кӣ метавонад ба боти шумо DM фириостад.'
      },
      TELEGRAM_PROXY: {
        label: 'URL-и прокси',
        help: 'Танҷои шабакаи Telegram баста шудааст.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Токени бот',
        help: 'Дар Portal-и таҳиротчирони Discord барнома соз, бот илова кун, сипасан токени онро часб кун.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ID-и корбарони иҷозатдодашудаи Discord',
        help: 'Тавсия мешавад. ID-ҳои корбарони Discord бо нуқтаи ҳарфӣ.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Услуби чавоб',
        help: 'аввал, ҳама ё хомӯш'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Ҳамаи корбаронои Discord-ро иҷозат додан',
        help: 'Танҳо дар ҳамкорӣ. Агар дуст, ҳар кӣ метавонад ботро дар бораи хуборасӣ (DM) бинад, бе рӯйхати иҷозат.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID-и канали хона',
        help: 'Канал, ки бот паёмҳои худкор (натиҷаи cron, ёдгорӣҳо) мефиристад.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Номи канали хона',
        help: 'Номи намоишии канали хона дар логҳо ва натиҷаи ҳолат.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Ҳамаи корбаронои iMessage-ро иҷозат додан',
        help: 'Агар дуст, рӯйхати иҷозати BlueBubbles саркашӣ карда мешавад.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Ҳамаи корбаронои Mattermost-ро иҷозат додан'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Канали хона'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Ҳамаи корбаронои QQ-ро иҷозат додан'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Канали хонаи QQ',
        help: 'Канали ё гурӯҳи пешфарш барои фиристонидани cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Номи канали хонаи QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Токени боти Slack',
        help: 'Токени ботро аз OAuth & Permissions баъди насб кардани барномаи Slack-и худ истифода баред.',
        placeholder: 'Токени боти Slack-ро часб кун'
      },
      SLACK_APP_TOKEN: {
        label: 'Токени барномаи Slack',
        help: 'Барои мустақилии Socket Mode, туфроки ба сатҳи барнома истифода баред.',
        placeholder: 'Туфроки барномаи Slack-ро гузоред'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID-ҳои корбарони иҷозат дар Slack',
        help: 'Тавсия мешавад. ID-ҳои корбарони Slack-ро бо ҳамина аз ҳам ҷудо кунед.'
      },
      MATTERMOST_URL: {
        label: 'URL-и сервер',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Туфроки бот'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID-ҳои корбарони иҷозат дар амал',
        help: 'Тавсия мешавад. ID-ҳои корбарони Mattermost-ро бо ҳамина аз ҳам ҷудо кунед.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL-и сервери хона',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Туфроки дастрасӣ'
      },
      MATRIX_USER_ID: {
        label: 'ID-и корбари бот',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID-ҳои корбарони иҷозат дар Matrix',
        help: 'Тавсия мешавад. ID-ҳои корбаронро бо шакли @user:server ва бо ҳамина аз ҳам ҷудо кунед.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL-и мости Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL-и як мости REST-и дастёпдаи signal-cli, ки дар ҳаракат аст.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Рақами телефон',
        help: 'Рақами барои кӯприки signal-cli'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Корбарлани Signal-и иҷозат',
        help: 'Тавсия. Нишондодаҳои Signal-и аз ҳам ҷудогона.'
      },
      WHATSAPP_ENABLED: {
        label: 'Фаъол кардани кӯприки WhatsApp',
        help: 'Бо тугмаи зерун автоматӣ муайян карда мешавад. То ҳере агар намедонед, дастгир накунед.'
      },
      WHATSAPP_MODE: {
        label: 'Ҳолати кӯприк'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Корбарлани WhatsApp-и иҷозат',
        help: 'Тавсия. Рақамҳои телефон ё нишондодаҳои WhatsApp-и аз ҳам ҷудогона.'
      }
    },
    advanced: count => `Пурра (${count})`,
    clearField: key => `Тоза кардани ${key}`,
    enableAria: name => `Фаъол кардани ${name}`,
    disableAria: name => `Хомӯш кардани ${name}`,
    platformEnabled: name => `${name} фаъол аст`,
    platformDisabled: name => `${name} ғайрифаъол аст`,
    setupSaved: name => `Танзими ${name} нигоҳ дошта шуд`,
    keyCleared: key => `${key} тоза карда шуд`,
    setupUpdated: name => `Танзими ${name} навсозӣ шуд.`,
    failedUpdate: name => `Навсозии ${name} ноком шуд`,
    failedSave: name => `Захира кардани ${name} ноком шуд`,
    failedClear: key => `Тоза кардани ${key} ноком шуд`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Ҷустӣ кардани вебхукҳо...',
    loading: 'Вебхукҳо боруд карда истодаанд...',
    loadFailed: 'Вебхукҳо боруд наскуданд',
    hint: 'Тағйироти абонӣ пас аз кор ба шудани қабулкунанда бефарқ дар вақти воридшавӣ нав карда мешаванд. Абонӣ-и ғайрифаъол воридшавӳҳоро рад мекунад.',
    empty: 'Ҳанӯз ягон абонӣи вебхук нест.',
    disabledTitle: 'Қабулкунандаи вебхук ғайрифаъол аст',
    disabledBody:
      'Вебхукҳо платформаи кӯприки худро доранд. Барои қабули воридшавӳҳои HTTP онҳоро дар ин ҷо фаъол кунед; каналҳои чат танҳо вақте лозиманд, ки абонӣ ба Telegram, Discord, Slack ё канали дигар таштил шавад.',
    enable: 'Фаъол кардани вебхукҳо',
    enabling: 'Фаъол карда истодааст...',
    enableRow: 'Фаъол кардан',
    disableRow: 'Ғайрифаъол кардан',
    delete: 'Нест кардан',
    deleting: 'Дарбошкорда...',
    deleted: 'Вебхук нест шуд',
    deleteTitle: 'Нест кардани вебхук',
    deleteDescPrefix: 'Ин бо устури доимӣ мекушояд',
    deleteDescSuffix: '. Инро бозгашт кардан мумкин нест.',
    newSubscription: 'Обунакии нав',
    restarting: 'Дарвоза ду нав мешавад...',
    restartNeeded: 'Вебхукҳо фаъол ҳастанд, аммо то пеш аз он ки қабулкунанда онлайн шавад, дарвоза бояд ду нав шавад.',
    restartGateway: 'Дарвозаро ду нав кун',
    restartingGateway: 'Дар нав кардани...',
    enabledRestarting: 'Вебхукҳо фаъол шуданд; дарвоза ду нав мешавад...',
    all: '(ҳама)',
    deliverOnly: 'Танҳо ташдил додан',
    createdTitle: 'Обунакии сохта шуд',
    createdSecretHint: 'Роҳи хазир нусха кеш — ин танҳо як бор нишон дода мешавад.',
    webhookUrl: 'URL-и вебхук',
    secretOnce: 'Роҳи хазир (як бор нишон дода мешавад)',
    done: 'Анҷом',
    fieldName: 'Ном',
    fieldNamePlaceholder: 'масалан `github-push`',
    fieldDescription: 'Тавсиф',
    fieldDescriptionPlaceholder: 'Ин вебхук чӣ мекунад (ихтиёрӣ)',
    fieldEvents: 'Рӯйдодҳо',
    fieldEventsPlaceholder: 'бо ҳамла ҷудо кардашуда, барои ҳама холӣ бигузоред',
    fieldSkills: 'Малаҳаҳо',
    fieldSkillsPlaceholder: 'номи малаҳаҳо бо ҳамла (ихтиёрӣ)',
    fieldDeliver: 'Равонида ба',
    fieldDeliverOnly: 'Танҳо маълумоти мундариба',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Дастурҳо барои агент ҳангум ин вебхук сӯ мешавад (ихтиёрӣ)',
    nameRequired: 'Ном лозим аст',
    create: 'Сохтан',
    creating: 'Сохта истода...',
    created: 'Сохта шуд',
    copy: 'Нусхагирӣ',
    deliverOptions: {
      log: 'Вориш',
      email: 'Почта',
      github_comment: 'Шарҳи GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `Поднависиҳо (${count})`,
    enabled: (name: string) => `Фаъол: "${name}"`,
    disabled: (name: string) => `Ғайрифаъол: "${name}"`,
    deleteFailed: (name: string) => `Ҳазфи "${name}" ноком шуд`,
    toggleFailed: (name: string) => `Навсозии "${name}" ноком шуд`,
    restartFailed: (detail: string) => `Бозоригадории шлюз ноком шуд${detail}`,
    createFailed: (detail: string) => `Эҷод кардани ${detail} ноком шуд`
  },
  profiles: {
    close: 'Пӯшидани профилҳо',
    nameHint: 'Ҳарфҳои хурд, рақамҳо, хиёнаҳо ва зери хаттҳо. Бояд бо ҳарф ё рақам оғоз шавад.',
    title: 'Профилҳо',
    search: 'Ҷустӣ профилҳо...',
    loading: 'Бор кардани профилҳо...',
    newProfile: 'Профили нав',
    allProfiles: 'Ҳамаи профилҳо',
    showAllProfiles: 'Нишон додани ҳамаи профилҳо',
    manageProfiles: 'Идораи профилҳо…',
    color: 'Ранг…',
    autoColor: 'Автоматӣ',
    noProfiles: 'Ҳуқуқ профил нест.',
    selectPrompt: 'Профил интихоб кунед, то тафсилоти он дида шавад.',
    refresh: 'Нав кардани профилҳо',
    refreshing: 'Профилҳо нав карда мешаванд',
    default: 'стандартӣ',
    env: 'муҳит',
    defaultBadge: 'Стандартӣ',
    rename: 'Тағйир додани ном',
    renameMenu: 'Тағдир...',
    editSoul: 'Таҳрири SOUL.md...',
    copySetup: 'Нусхаи танзим',
    copying: 'Нусха мешавад...',
    modelLabel: 'Модел',
    skillsLabel: 'Малақаҳо',
    notSet: 'Танҳо нашуда',
    soulDesc: 'Системаи prompt ва дастурҳои шахсӣ, ки дар ин профил ҷойгир шудаанд.',
    soulOptional: 'ихтиёрӣ',
    soulPlaceholderCloned: 'клоншуда',
    soulPlaceholderEmpty: 'холӣ',
    unsavedChanges: 'Тағйиротҳои сахтнашуда',
    loadingSoul: 'Бор кардани SOUL.md...',
    emptySoul: 'SOUL.md холӣ аст — навиштани шахсиётро оғоз кунед...',
    saving: 'Сохт мешавад...',
    saveSoul: 'Сохти SOUL.md',
    deleteTitle: 'Профил ҳазф шавад?',
    deleteDescPrefix: 'Ин',
    deleteDescMid: 'ва каталоги',
    deleteDescSuffix: '-и онро аз байр мегирад. Ин барнақша барқарор нест.',
    deleting: 'Нестард...',
    createDesc: 'Профилҳо муҳосили OpenAmer-и мустақил мебошанд: созиш, малақалаҳо ва SOUL.md-и алоҳида.',
    nameLabel: 'Ном',
    cloneFrom: 'Клонидан',
    cloneFromNone: 'Ҳеҷ (холос)',
    cloneFromDesc: 'Созиш, малақалаҳо ва SOUL.md-ро аз профили манбаъи интихобшуда нусха мегирад.',
    cloneFromDefault: 'Клонидан профили пешфарз',
    cloneFromDefaultDesc: 'Созиш, малақалаҳо ва SOUL.md-ро аз профили пешфарзи худ нусха гиред.',
    nameRequired: 'Ном талаб аст.',
    creating: 'Сохтодан...',
    createAction: 'Профил созав',
    renameTitle: 'Тағйири номи профил',
    renameDescPrefix: 'Тағйири ном каталоги профил ва скриптҳои муҳовирро дар',
    renameDescSuffix: '.',
    newNameLabel: 'Номи нав',
    renaming: 'Тағйири ном...',
    created: 'Профил сохта шуд',
    renamed: 'Номи профил тағйир ёфт',
    deleted: 'Профил нест карда шуд',
    setupCopied: 'Фармони таҳиёт копи шуд',
    soulSaved: 'SOUL.md сахт шуд',
    failedLoad: 'Профилҳоро бор карда нашуд',
    failedDelete: 'Профилро нест кардан нашуд',
    failedCopy: 'Фармонди танзимро кӯштан нашуд',
    failedLoadSoul: 'SOUL.md-ро бор карда нашуд',
    failedSaveSoul: 'SOUL.md-ро сахт карда нашуд',
    failedCreate: 'Профил эҷод карда нашуд',
    failedRename: 'Профилро номгузории карда нашуд',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Гузариш ба ${name}`,
    actionsFor: name => `Амалҳо барои ${name}`,
    colorFor: name => `Ранг барои ${name}`,
    setColor: color => `Ранги ${color}-ро таъин кунед`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `Промпти система / персона барои ин профил.
Барои нигоҳ доштани стандартҳои ${mode} холӣ гузоред.`,
    invalidName: hint => `Номи нодуруст. ${hint}`
  },
  cron: {
    close: 'Пӯшидани cron',
    title: 'Вазифаҳои таъйиншуда',
    search: 'Ҷустҷӯи вазифаҳои cron...',
    loading: 'Вазифаҳои cron бор карда мешаванд...',
    states: {
      enabled: 'фаъол',
      scheduled: 'таъйиншуда',
      running: 'иш мекунад',
      paused: 'мувақтаф',
      disabled: 'ғайрифаъол',
      error: 'хато',
      completed: 'мукаммал шуд'
    },
    deliveryLabels: {
      local: 'Ин машъур',
      email: 'Почта',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Ҳар рӯз',
      weekdays: 'Рӯзҳои корӣ',
      weekly: 'Ҳафтавӣ',
      monthly: 'Моҳавӣ',
      hourly: 'Ҳар соат',
      'every-15-minutes': 'Ҳар 15 дақиқа',
      custom: 'Тантарб'
    },
    scheduleHints: {
      daily: 'Ҳар рӯз дар соати 9:00 AM',
      weekdays: 'Аз душанбе то панҷшанбе дар соати 9:00 AM',
      weekly: 'Ҳар душанбе дар соати 9:00 AM',
      monthly: 'Аввал ҳар моҳ дар соати 9:00 AM',
      hourly: 'Дар дараи ҳар соат',
      'every-15-minutes': 'Ҳар 15 дақиқа',
      custom: 'Синтаксиси Cron ё забони табиӣ'
    },
    days: {
      '0': 'Якшанбе',
      '1': 'Душанбе',
      '2': 'Душанбе',
      '3': 'Чоршанбе',
      '4': 'Панҷшанбе',
      '5': 'Ҷумъа',
      '6': 'Шанбе',
      '7': 'Якшанбе'
    },
    topOfHour: 'Дар аъболи ҳар соат',
    newCron: 'Крони нав',
    emptyDescNew:
      'Бароиноми худро мувофиқи ибораи cron барои иҷро расм кунед. OpenAmer онро иҷро мекунад ва натиҷаҳоро ба мақсади интихобшудаи шумо мефиристад.',
    emptyDescSearch: 'Дархости васеътарро озмоиш кунед.',
    emptyTitleNew: 'Ҳуқуқи банавшатшуда ҳанӯз нестанд',
    emptyTitleSearch: 'Ҳеҷ мутобиқе нест',
    last: 'Охирин:',
    next: 'Дар оянда:',
    noRuns: 'Иҷроҳо ҳанӯз нестанд',
    manage: 'Идора',
    showRuns: 'Нишон додани иҷроҳо',
    hideRuns: 'Пинҳон кардани иҷроҳо',
    runHistory: 'Таърихи иҷроҳо',
    actionsTitle: 'Амалиётҳои вазифаи cron',
    resume: 'Крони давом дод',
    pause: 'Крони қатъ кард',
    resumeTitle: 'Давом дод',
    pauseTitle: 'Қатъ кард',
    triggerNow: 'Ҳозир ишғол кард',
    edit: 'Крони таҳрир кард',
    deleteTitle: 'Вазифаи кронӣ бардошта шавад?',
    deleteDescPrefix: 'Инро нест мекунад',
    deleteDescSuffix: 'доимӣ. Он фавран ишғол карданиро қатъ мекунад.',
    deleting: 'Нест карда истодааст...',
    resumed: 'Крони давом ёфт',
    paused: 'Крони қатъ шуд',
    triggered: 'Крони ишғол шуд',
    deleted: 'Крони нест шуд',
    created: 'Крони сохта шуд',
    updated: 'Крони нав карда шуд',
    failedLoad: 'Вазифаҳои кронӣ бор карда нашуд',
    failedUpdate: 'Вазифаи кронӣ нав карда нашуд',
    failedTrigger: 'Вазифаи кронӣ ишғол карда нашуд',
    failedDelete: 'Вазифаи кронӣ нест карда нашуд',
    failedSave: 'Крон вазифаро нигоҳ кардан нашуд',
    editTitle: 'Крон вазифаро таҳрир кардан',
    createTitle: 'Крон вазифаи нав',
    editDesc: 'Ҷадвал, пурсиш ё ҳадафи расонияро бароред. Тағйирот дар иераи навбатӣ татбиқ мешаванд.',
    createDesc:
      'Пурсишро барои истифодаи автоматӣ ба нақша гиред. Аз нақшаи крон ё ибораи монанд «ҳар 15 дақиқа» истифода баред.',
    nameLabel: 'Ном',
    namePlaceholder: 'Сомонаи субҳ',
    promptLabel: 'Пурсиш',
    promptPlaceholder: 'Манбаъҳои нохондаи Slack-и худро ҷамъ карда, 5 ани аз болои онҳоро ба ман почта кун...',
    frequencyLabel: 'Дустӣ',
    deliverLabel: 'Расонад ба',
    deliverNeedsHomeChannel: 'аввал канали хонаро муайян кунед',
    modelLabel: 'Модел',
    modelDefault: 'Пигоз (модели умумӣ)',
    customScheduleLabel: 'Ҷадвали фардод',
    customPlaceholder: '`0 9 * * *` ё рӯзҳои корӣ соати 9',
    customHint: 'Ибораи крон ё ибораҳо монанд «ҳар соат» ё «рӯзҳои корӣ соати 9».',
    optional: 'Интихобӣ',
    promptRequired: 'Пурсиш лозим аст.',
    promptScheduleRequired: 'Пурсиш ва ҷадвал лозим аст.',
    scheduleRequired: 'Вақти муайян кардан лозим аст.',
    scriptOnlyEditHint: 'Танҳо скрипти вазифа (AI-и пурсиш нест). ID-и вазифа:',
    saveChanges: 'Сахраи тағйиротҳо',
    createAction: 'Сохти cron',
    tabs: {
      jobs: 'Вазифаҳо',
      blueprints: 'Нархабӣҳо'
    },
    blueprints: {
      tab: 'Нархабӣҳо',
      startFrom: 'Оғози аз',
      custom: 'Хос',
      subtitle: 'Автоматизатсияҳои тайёр',
      dialogDesc: 'Маълумотҳоро пур карда ва вақти муайян кунед.',
      scheduleIt: 'Вақти муайян кунед',
      scheduling: 'Вақти муайян карда истодааст...',
      scheduled: 'Нархабӣ таъйин шуд',
      loading: 'Нархабӣҳо бор мешаванд...',
      failedLoad: 'Нархабӣҳоро бор кардан нашуд',
      emptyTitle: 'Нархабӣ даст нест',
      emptyDesc: 'Дар ин сервер ҳеҷ нархабии автоматизатсия даст нест.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `рӯзи ${value}`,
    everyDayAt: time => `Ҳар рӯз дар соати ${time}`,
    weekdaysAt: time => `Рӯзҳои корӣ дар соати ${time}`,
    everyDayOfWeekAt: (day, time) => `Ҳар ${day} дар соати ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Ҳар моҳ дар рӯзи ${dayOfMonth} дар соати ${time}`,
    everyHourAt: minute => `Ҳар соат дар :${minute}`,
    actionsFor: title => `Амалҳо барои ${title}`,
    runOk: 'Хуб',
    runFailed: 'Ноком шуд'
  },
  artifacts: {
    refreshing: 'Навсозӣи маводҳо',
    indexing: 'Индексатии маводҳои ҷаштиякии сессия',
    tabAll: 'Ҳама',
    tabImages: 'Тасвирҳо',
    tabFiles: 'Файлҳо',
    tabLinks: 'Пайвандҳо',
    noArtifactsTitle: 'Мавод ёфт нашуда',
    noArtifactsDesc: 'Тасвирҳо ва натиҷаи файлҳои таҳриршуда бо иҷоди сессияҳо дар ин ҷо намоён мешаванд.',
    failedLoad: 'Бор кардани маводҳо ноком шуд',
    openFailed: 'Кушодан ноком шуд',
    itemsImage: 'тасвирҳо',
    itemsLink: 'пайвандҳо',
    itemsFile: 'файлҳо',
    itemsGeneric: 'элементҳо',
    zero: '0',
    colTitleLink: 'Номи пайванд',
    colTitleFile: 'Ном',
    colTitleDefault: 'Сарлавҳа / ном',
    colLocationLink: 'URL',
    colLocationFile: 'Роҳ',
    search: 'Ҷумъаҳоро ҷуё кун...',
    refresh: 'Ҷумъаҳоро аз нав таздид кун',
    colLocationDefault: 'Ҷойгоҳ',
    colSession: 'Давр',
    kindImage: 'Тасвир',
    kindFile: 'Файл',
    kindLink: 'Истинод',
    chat: 'Сӯҳбат',
    copyUrl: 'URL-и нусх кардан',
    copyPath: 'Роҳи нусх кардан',
    rangeOf: (start, end, total) => `${start}-${end} аз ${total}`,
    goToPage: (itemLabel, page) => `Ба саҳифаи ${itemLabel} ${page} гузаред`
  },
  sidebar: {
    nav: {
      'new-session': 'Даври нав',
      skills: 'Имкониятҳо',
      messaging: 'Паёмӣ',
      artifacts: 'Маҳсулотҳо'
    },
    searchAria: 'Даврҳоро ҷуст кардан',
    searchPlaceholder: 'Даврҳоро ҷуст кардан…',
    clearSearch: 'Ҷустро тоза кардан',
    results: 'Натиҷаҳо',
    pinned: 'Мустақимшуда',
    sessions: 'Даврҳо',
    cronJobs: 'Вазифаҳои кронӣ',
    groupAriaGrouped: 'Даврҳоро ҳамчун як рӯйхат нишон деҳ',
    projects: {
      ideaPlaceholder: 'Ин лоиҳа дар бораи чи аст? (ба `IDEA.md` савт мешавад)',
      ideaGenerate: 'Идея тавадид',
      ideaGenerating: 'Таводид карда истодааст…',
      ideaShuffle: 'Ҷойи шаблонҳоро иваз кардан',
      noFolders: 'Ҳуҷраҳо ҳанӯз илова нашудаанд.',
      addFolder: 'Ҳуҷра илова кардан',
      primaryBadge: 'асосӣ',
      removeFolder: 'Ҳазф кардан',
      create: 'Сохтан',
      menu: 'Амалиёти лоиҳа',
      menuRename: 'Номгузории аз нав',
      menuAppearance: 'Намуд',
      noColor: 'Ранги нест',
      menuAddFolder: 'Ҳуҷра илова кардан',
      menuSetActive: 'Фаъол кардан',
      menuDelete: 'Нест кардан',
      reveal: 'Дар ҳуҷра нишон додан',
      copyPath: 'Нусхаи масир гирифтан',
      removeFromSidebar: 'Аз панели бокӣ пинҳон кардан',
      createFailed: 'Лоиҳа сохтан мумкин нашуд',
      sectionLabel: 'Лоиҳаҳо',
      newButton: 'Лоиҳаи нав',
      createTitle: 'Лоиҳаи нав',
      createDesc: 'Фазои корӣ номгузорӣ кунед ва як ё якчӣр ҳампӯшт илова намоед.',
      renameTitle: 'Тағйири номи лоиҳа',
      addFolderTitle: 'Иловаи ҳампӯшт',
      namePlaceholder: 'масалан Skunkworks',
      foldersLabel: 'Ҳампӯштҳо',
      ideaLabel: 'Идея',
      removeWorktreeFailed: 'Дарахтори корӣ ҳазф нашуд (тағйироти сахтнашуда?)',
      removeWorktreeConfirm:
        'Онро аз git ҳазф кун (каталоги дарахтори корӣ нест карда мешавад; шоҳаб бакӣ мемонанд), ё танҳо лайнро аз панели бокӣ пинҳон кун ва дарахтори корӣро дар диск ҷойгир кун.',
      removeWorktreeDirty:
        'Ин дарахтори корӣ тағйироти сахтнашуда дорад. Онро бо зӯр ҳазф кун (тағйироти нобартар карда мешаванд), ё танҳо лайнро пинҳон кун ва дар диск нигоҳ дор.',
      forceRemove: 'Бо зӯр ҳазф кардан',
      back: 'Ҳамаи лоиҳаҳо',
      staleBackend:
        'Бэкенди OpenAmer-ро навзояд, то ки лоиҳаҳо соз шавед — бэкенди шумо аз ин барномаи десктопӣ кӯҳнатар аст (Танзимот → Навсозӣҳо → Бэкенд).',
      deleteConfirm:
        'Ин лоиҳаи нигоҳдошташударо аз OpenAmer мегустард. Файлҳо, репозиторияҳои git ва дарахторҳои кори дасткорӣ намешаванд.',
      startWork: 'Дарахтори кори нав',
      newWorktreeTitle: 'Дарахтори кори нав',
      newWorktreeDesc: 'Ба ин дарахтори корӣ номи шоҳбараро муайян кунед.',
      branchPlaceholder: 'чун: my-feature',
      baseBranchPlaceholder: 'Ҷои шоҳбараҳо ҷуёшӣ кунед…',
      baseBranchNone: 'Ҳеҷ шоҳбара ёфт нашуд',
      startWorkFailed: 'Дарахтори кори нав сохта нашуд',
      convertBranch: 'Шоҳбараро табдил деҳ…',
      convertBranchTitle: 'Шоҳбараро табдил деҳ',
      convertBranchDesc: 'Шоҳбараҳои гирифташударо кушод ё барои шоҳбараи истифоданашуда дарахтори кори соз созед.',
      convertBranchPlaceholder: 'Ҷои шоҳбараҳо ҷуёшӣ кунед…',
      convertBranchInstead: 'Шоҳбараи мавҷудро табдил деҳ',
      branchOpenExisting: 'кушод',
      branchSwitchHome: 'иваз ба асосӣ',
      branchCreateWorktree: 'дарахтори кори нав',
      branchesLoading: 'Шоҳбараҳо бор мешаванд…',
      noBranches: 'Ҳеҷ шоҳбара ёфт нашуд',
      removeWorktree: 'Дарахтори кориро нест кун',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `Кушодани ${label}`,
      reorder: label => `Тартиби ${label}-ро иваз кунед`,
      toggle: label => `Сессияҳои ${label}-ро иваз кунед`
    },
    groupAriaUngrouped: 'Гурӯҳбанд кардани сеансҳо аз рӯи фазои корӣ',
    showProjects: 'Намоиштани лоиҳаҳо',
    showSessions: 'Намоиштани сеансҳо',
    groupTitleGrouped: 'Ҷудо кардани сеансҳо',
    groupTitleUngrouped: 'Гурӯҳбанд аз рӯи фазои корӣ',
    allPinned: 'Ҳама чиз дар ин ҷо сӯфист аст. Барои намоиш дар охиринҳо, чатро аз сӯфист каронед.',
    shiftClickHint: 'Барои сӯфист кардани чат, Shift-ро яклаи чат пахш кунед',
    noWorkspace: 'Фазои корӣ нест',
    noProject: 'Лоиҳа нест',
    projectEmpty: 'Ҳанӯз сеанс нест',
    noSessions: 'Ҳанӯз сеанс нест',
    loading: 'Борудан…',
    loadMore: 'Бор бештар',
    row: {
      pin: 'Дупилат кардан',
      unpin: 'Аз дупилат баръакст',
      copyId: 'Нусхаи ID',
      export: 'Содирот',
      branchFrom: 'Шоҳаб',
      rename: 'Тағйири ном',
      archive: 'Оҳост',
      newWindow: 'Панели нав',
      hideTabBar: 'Пинҳон кардани хонӣ',
      openInNewTab: 'Кушодан дар хонӣ нав',
      openInSplit: 'Кушодан дар тақсим',
      copyIdFailed: 'Нусхаи ID-и сессия гирифта нашуд',
      sessionActions: 'Амалиётҳои сессия',
      sessionRunning: 'Сеанс идома дорад',
      needsInput: 'Ба шумо ниёзи дорад',
      waitingForAnswer: 'Ба ҷавоби шумо интизор аст',
      finishedUnread: 'Анҷом ёфт — хонданашуда',
      backgroundRunning: 'Вазифаи фон идома дорад',
      renamed: 'Тағйир дода шуд',
      renameFailed: 'Тағйир додани ном ноком шуд',
      renameTitle: 'Тағйири номи сеанс',
      renameDesc: 'Ба ин чат номи хотиршаванбе деҳед. Холӣ гузоштан барои тоза кардан.',
      untitledPlaceholder: 'Сеанси беном',
      ageNow: 'Ҳозир',
      ageDay: 'р',
      ageHour: 'с',
      ageMin: 'м',
      actionsFor: title => `Амалҳо барои ${title}`,
      handoffOrigin: platform => `Супоришуда аз ${platform}`,
      ownedByProfile: profile => `Профил: ${profile}`,
      untitledChat: id => `Чат ${id}`
    },
    dateDivider: {
      today: 'Дар вайрони имрӯз',
      yesterday: 'Дирӯз',
      thisWeek: 'Дар вайрони ҳафта',
      lastWeek: 'Ҳафтаи гузашта',
      thisMonth: 'Дар вайрони моҳ'
    },
    noMatch: query => `Ҳеҷ сессияе бо "${query}" мувофиқат накард.`,
    newSessionIn: label => `Сессияи нав дар ${label}`,
    showMoreIn: (count, label) => `Боз ҳам ${count} дар ${label} нишон диҳед`,
    loadCount: step => `Боз ${step} бор кунед`
  },
  composer: {
    message: 'Паём',
    placeholderStarting: 'Оғози OpenAmer...',
    placeholderReconnecting: 'Аз нав пайвастшавӣ ба OpenAmer…',
    placeholderFollowUp: 'Пайгирии давомӣ',
    startVoice: 'Гуфтугӯи овозӣро оғоз кун',
    queueMessage: 'Пайомакро ба навбат гузошт',
    steer: 'Раҳнавии иҷрои ҷорӣ',
    stop: 'Қатъ кун',
    send: 'Фирист',
    speaking: 'Гуфта истодааст',
    transcribing: 'Матн гирифта истодааст',
    thinking: 'Фикр мекунад',
    muted: 'Микрофон хомӯш',
    listening: 'Шунида истодааст',
    muteMic: 'Микрофонро хомӯш кун',
    unmuteMic: 'Микрофонро барқарор кун',
    stopListening: 'Гӯшиданро қатъ кун ва фирист',
    stopShort: 'Қатъ кун',
    endConversation: 'Гуфтугӯи овозӣро қатъ кун',
    endShort: 'Анҷом дар',
    stopDictation: 'Диктовкаро қатъ кун',
    transcribingDictation: 'Навиштани диктовка',
    voiceDictation: 'Диктовкаи овоз',
    speakReplies: 'Хондани ҷавобҳо баланд',
    stopSpeakingReplies: 'Қатъ кардани хондани ҷавобҳо баланд',
    lookupLoading: 'Дар ҷоистӣ будан…',
    lookupNoMatches: 'Ҳеҷ мувофиқат нест.',
    lookupTry: 'Кӯшод',
    lookupOr: 'ё',
    commonCommands: 'Фармонҳои маъмул',
    hotkeys: 'Тоҳик-калидҳо',
    helpFooter: 'панели пурраро кушояд · backspace баста мекушояд',
    commandDescs: {
      '/help': 'рӯйхати пурраи фармонҳо + тоҳик-калидҳо',
      '/clear': 'навистини сессияи нав',
      '/resume': 'давом додан ба сессияи қаблӣ',
      '/details': 'идоҳаи дараҷаи тафсили транскрипт',
      '/copy': 'нусхагирии интихоб ё паёми охири ёрдамчи',
      '/quit': 'бар аз openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'файлҳо, папкаҳо, url-ҳо, git-ро ишрифт кардан',
      'composer.slash': 'палитраи фармонҳои slash',
      'composer.help': 'ёрии зуд ин (delete барои пӯшидан)',
      'composer.sendNewline': 'фириш · Shift+Enter барои саҳијаи нав',
      'composer.sendQueued': 'фириши давраи навбатӣ дар навбат',
      'keybinds.openPanel': 'ҳамаи миёбурҳои клавиатура',
      'composer.cancel': 'пӯшидани попавер · қатъ кардани иҷро',
      'composer.history': 'айланиши попавер / таърих'
    },
    attachUrlTitle: 'Пайваст кардани URL',
    attachUrlDesc: 'OpenAmer саҳифаро мегирад ва онро ҳамчун контекст ба ин давра илова мекунад.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'URL-и пурраро дохил кунед, масалан',
    attach: 'Пайваст',
    attachmentOnly: 'Давраи танҳо бо пейваст',
    emptyTurn: 'Давраи холӣ',
    editingInComposer: 'Таҳрир дар майдони навиштан',
    editingQueuedInComposer: 'Таҳрири давраи навбатӣ дар майдони навиштан',
    queueEdit: 'Таҳрир',
    queueSendNext: 'Даровар',
    queueSend: 'Фириш',
    queueDelete: 'Нест кардан',
    queueResume: 'Давом додан',
    queueResumeTip: 'Бо дустӣ қатъ шудааст — фириши давраҳои навбатӣро аз нав давом диҳед',
    queueStuckTitle: 'Паём дар навбат настарда шуд',
    queueStuckBody:
      'Ҳар як навбати дар навбат ҳар вақт барои фиристан муваффакқият надошт. Он ҳанӯз дар навбат аст — дубора кӯшиши фиристани он.',
    previewUnavailable: 'Пешгӯӣ дастпеш нест',
    dictating: 'Диктовӣ кардан',
    preparingAudio: 'Тайёр кардани садо',
    speakingResponse: 'Ҷавоб додан',
    readingAloud: 'Хондани баланд',
    themeSuggestions: 'Таклифҳои мавзӯи дастӣ',
    noMatchingThemes: 'Мавзӯъи мувофиқ нест.',
    themeTryPre: 'Кӯшиш',
    themeTryPost: '.',
    attachLabel: 'Ҳамвар кардан',
    files: 'Файлҳо…',
    folder: 'Ҷумҳа…',
    images: 'Тасвирҳо…',
    pasteImage: 'Чорбӯ кардани тасвир',
    promptSnippets: 'Қисмҳои фармон…',
    tipPre: 'Маслиҳат: нависед',
    tipPost: 'барои истинод кардани файлҳо дар хати матн.',
    snippetsTitle: 'Намудҳои оғози кор',
    snippetsDesc: 'Намудди ибтидойиро интихоб кунед ва ба муаллифи ворид созед.',
    dropFiles: 'Файлҳоро барои замист кардан парто конед',
    dropSession: 'Парто кунед, то ин чат пайваст шавад',
    snippets: {
      codeReview: {
        label: 'Бозди коди',
        description: 'Тағйири ҷорӣро барои хатолҳо, ҳолатҳои назарнагизда ва тестҳои наме existent барои тафтиш.',
        text: 'Лутфан инро аз рӯи хатолҳо, регрессияҳо ва тестҳои наме existent боз диҳед.'
      },
      implementationPlan: {
        label: 'Нақшаи татбиқ',
        description: 'Пеш аз дастгирии код равиши корро муайян кунед, то тағйирот марказӣ биманд.',
        text: 'Лутфан пеш аз тағйири код як нақшаи мухтасри татбиқ тайёр кунед.'
      },
      explainThis: {
        label: 'Инро шарҳ деҳ',
        description: 'Раванди кори коди интихобшударо шарҳ деҳ ва ба файлҳои асосӣ истинод кунед.',
        text: 'Лутфан раванди инро шарҳ деҳ ва макони файлҳои асосиро нишон деҳ.'
      }
    },
    wakingProfile: profile => `Бедори кардани ${profile}…`,
    newSessionPlaceholders: [
      'Мо чӣ месозем?',
      'Ба OpenAmer супориш диҳед',
      'Дар фикри шумо чӣст?',
      'Тавсиф кунед, ки чӣ лозим аст',
      'Ба чӣ бояд машғул шавем?',
      'Ҳар чизеро бипурсед',
      'Бо ҳадаф оғоз кунед'
    ],
    followUpPlaceholders: [
      'Паёми пайваста фиристед',
      'Контексти бештар илова кунед',
      'Дархостро такмил диҳед',
      'Баъд чӣ?',
      'Идома диҳед',
      'Бештар пеш баред',
      'Танзим ё идома диҳед'
    ],
    queued: count => `${count} Дар навбат`,
    queuedPaused: count => `${count} Дар навбат — боздошта`,
    attachments: count => `${count} замима${count === 1 ? '' : 's'}`,
    previewLabel: label => `Пешнамоиш ${label}`,
    couldNotPreview: label => `Натавонист ${label}-ро пешнамоиш кунад`,
    removeAttachment: label => `${label}-ро нест кунед`,
    url: 'URL…',
    promptLab: {
      title: 'Лаборатория промптҳо',
      description: 'Ҷуё, мувофиқи мавзӯъ ҷуё ё промптҳои худро захира кунед.',
      searchPlaceholder: 'Промптҳоро ёбед',
      saved: 'Промптҳои захирашуда',
      savedEmpty: 'Ҳанӯз промпти захирашуда нест',
      topicsTitle: 'Мавзӯъҳо',
      showLess: 'Камтар нишон деҳ',
      showMore: 'Бештар нишон деҳ',
      filterAll: 'Ҳама',
      filterCore: 'OpenAmer',
      filterOwn: 'Ман',
      empty: 'Ягон промпт мувофиқат надошт',
      emptyHint: 'Мавзӯъи дигар интихоб кунед ё ҷуёро тоза кунед.',
      newPrompt: 'Промпти нав',
      newPromptTitle: 'Сарлавҳа',
      newPromptBody: 'Матни промпт бо [ҷойи ишон]',
      savePrompt: 'Промптро захира кунед',
      cancelPrompt: 'Бекор кардан',
      bookmark: 'Промптро нишонгузорӣ кунед',
      unsavePrompt: 'Нишонгузориро бардоред',
      removePrompt: 'Промптро нест кунед',
      suggestedByCore: 'Аз ҷониби OpenAmer пешниёд шудааст',
      createdByYou: 'Аз ҷониби шумо сохта шудааст',
      insertHint: 'Дар промпт клик кардан онро ба муаллифи матн дохил мекунад',
      topics: {
        analyze: 'Таҳлил кардан',
        ask: 'Пурсид',
        assist: 'Ёмгирӣ',
        followUp: 'Пайгирӣ',
        code: 'Код',
        create: 'Сохтан',
        edit: 'Таҳрир',
        learn: 'Омӯзиш',
        optimize: 'Оптимизатсия',
        personalize: 'Тангасо',
        prepare: 'Тайё кардан',
        troubleshoot: 'Хатоларро ислоҳ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Муқоисаи таҳлили ёрӣ бо AI бо таҳлили дастӣ барои [purpose]: қувваҳо, нуқтаҳои кӯр ва кадом усул дар кадом ҳолат бартар аст.',
          title: 'Муқоисаи AI бо таҳлили дастӣ'
        },
        'compare-options': {
          body: 'Рӯйхати ҳудуд ва камбудҳои [Option A] ва [Option B] барои [project] бо меъмории як хел, сипас якеро бо сабаб тавсия деҳ.',
          title: 'Санҷиши вариантҳои A ва B'
        },
        'compare-history': {
          body: 'Муқоисаи он ки [projects or approaches] дар [time range] чӣ гуна натиҷа доданд ва баровардиҳои ҳозир низ татбиқшавандро гирифтан.',
          title: 'Муқоисаи натиҷаҳои гузашта'
        },
        'summarize-differences': {
          body: 'Ҷамъоварии фарқҳои асосии [tool 1] ва [tool 2] барои [use case] дар ҷадвал: имконият, нарх, кӯшиш, хатар.',
          title: 'Ҷамъоварии фарқҳои абзарҳо'
        },
        'root-cause': {
          body: 'Таҳлили [symptom] ва ҷудо кардани сабаби асосӣ аз оқибати пайваста. Барои ҳар гипотеза санҷишеро, ки онро нодуруст мекунонад, ном бур.',
          title: 'Ҷудо кардани сабаб аз нишон'
        },
        'measure-claim': {
          body: 'Даъвои ман [claim] аст. Ченшӯрии дақиқро, ки онро исбот ё нодуруст мекунонад, муайян кун, сипас онро иҷро кун ва рақамро гузориш деҳ.',
          title: 'Тадбири ченшӯрӣ аз даъво'
        },
        'clarify-scope': {
          body: 'Пеш аз иҷрои [task], аз ман панҷ саволро бипур, ки ҷавобҳояшон тарҳро бештар тағйир медиҳанд.',
          title: 'Пурсиш пеш аз сохтан'
        },
        'challenge-assumptions': {
          body: 'Ҳамаи фарзияҳои ин нақша дар бораи [area]-ро рӯйхат кунед. Нишон диҳед, ки кадоме тасдиқ шудаанд ва кадоме тахминҳоянд.',
          title: 'Ошкор кардани фарзияҳои пинҳон'
        },
        'whats-missing': {
          body: "Барои он ки [goal]-ро 'иҷрошуда' ҳисоб кунем, чӣ намерас аст? Нақсҳои далелҳо, тестҳо, ҳуҷҷатҳо ва коркарди хатогиҳоро алоҳида номбар кунед.",
          title: 'Чӣ ҳоло ҳам намерас аст'
        },
        'decision-record': {
          body: 'Барои [decision] як сабти кӯтоҳи қарор нависед: замина, вариантҳои баррасшуда, интихоб, оқибатҳо ва чӣ метавонад онро бебояд.',
          title: 'Навиштани сабти қарор'
        },
        'second-opinion': {
          body: 'Ҳамчун баррасои шубҳакори [plan or code] баромад кунед. Ба фикри шумо, аввал дар куҷо хатогӣ рӯй медиҳад ва арзонтарин роҳи пешгирӣ аз он чист?',
          title: 'Гирифтани фикри дуюм'
        },
        'plan-my-day': {
          body: 'Корҳои нобаробати ин лоиҳаро аз рӯи таъсир sorting кунед ва се чизеро, ки имрӯз бояд иҷро кунам, бо сабабашон интихоб кунед.',
          title: 'Нақшаи рӯзи маро'
        },
        'summarize-thread': {
          body: 'Ин сӯҳбатро хулоса кунед: қарорҳои гирифташуда, саволҳои боз ва қадамҳои навбати. Онро аз 150 калима зиёд накунед.',
          title: 'Хулосаи ин занҷири паёмҳо'
        },
        'draft-reply': {
          body: 'Ҷавобе ба [message] бо оҳанги ман омода кунед: кӯтоҳ, воқеӣ, бе гапҳои зиёдатӣ. Як чизеро, ки ҳоло ҳам аз онҳо мехоҳам, зикр кунед.',
          title: 'Омода кардани ҷавоб'
        },
        checklist: {
          body: "[goal]-ро ба рӯйхати тартибдодашудаи корҳо (checklist) табдил диҳед, ки барои ҳар як банд қадами тасдиқ дошта бошад, то ҳеҷ чиз бе далел 'иҷрошуда' нагардад.",
          title: 'Табдил додан ба рӯйхати корҳо'
        },
        'meeting-notes': {
          body: 'Ин қайдҳоро ба вазифаҳои амалӣ бо иҷрокунанда ва қадами навбатӣ табдил диҳед, сипас он чизеро, ки ҳоло ҳам номаълум аст, рӯйхат кунед.',
          title: 'Қайдҳо ба вазифаҳо'
        },
        'resume-work': {
          body: 'Ҳолати ҷории ин лоиҳаро ворид шуда, дақиқ гӯед, ки мо дар куҷо истодем, чӣ тасдиқ шудааст ва қадами ягонаи навбатӣ чист.',
          title: 'Идома аз ҷойи истодан'
        },
        'find-open-todos': {
          body: 'Ин лоиҳаро аз рӯи TODO, FIXME ва қисмҳои нотамом кунед, сипас онҳоро аз рӯи хатар, агар бетағйир монанд, баҳодиҳӣ кунед.',
          title: 'Ёфтани қисмҳои нотамом'
        },
        'recap-session': {
          body: 'Ҷаласаи охиринро дар бораи [topic] хулоса кунед: чӣ дар диск тағйир ёфт, чӣ танҳо даъво шуд ва чӣ ҳоло ҳам ниёз ба исбот дорад.',
          title: 'Хулосаи ҷаласаи охирин'
        },
        'catch-up-changes': {
          body: 'Нишон диҳед, ки аз [date or commit] инҷониб дар ин репозиторий чӣ тағйир ёфт ва тағйироти рафторро аз рефакторинг ва форматкуниро ҷудо кунед.',
          title: 'Аз рӯи тағиротҳо огоҳ шавед'
        },
        'restore-context': {
          body: 'Заминаи контексти худро барои [task] аз анбори код ва ёдҳостҳо боз соз диҳед: он чӣ мекунад, чӣ гуна санҷиш мешавад ва куҷо одаман мешикаст.',
          title: 'Контексти худро барқарор кунед'
        },
        'code-review': {
          body: 'Тағироти ҷорӣро аз рӯи регрессияҳо, ҳолатҳои кӯҳида гузошташуда ва тестҳои набуда баррасӣ кунед. Натиҷаҳоро аз рӯи дараҷаи шаддият бо номи файл ва сатр гузориш диҳед.',
          title: 'Баррасии код'
        },
        'implementation-plan': {
          body: 'Пеш аз дастгирии код нақшаи кӯтоҳи татбиқ навиш: файлҳо, тартиби тағиротҳо, хатарҳо ва чӣ гуна ҳар қадам санҷиш мешавад.',
          title: 'Нақшаи татбиқ'
        },
        'explain-this': {
          body: 'Тавсиф диҳед ин чӣ гуна кор мекунад ва маро ба файлҳои калидӣ равшан кунед: нуқтаи вуруд, ҷараёни додаҳо ва қисми ғайри равшан.',
          title: 'Ин кодро шарҳ диҳед'
        },
        'write-tests': {
          body: 'Тестҳои набудаи ин тағиротро навиш, аз ҷумла якто ки пеш аз ислоҳ ноком мешавад. Онҳоро иҷро кунед ва натиҷаро нишон диҳед.',
          title: 'Тестҳои набударо навиш'
        },
        'find-bug': {
          body: 'Фишурда, чаро [symptom] рух медиҳад. Ҳар даффа як гипотеза соз кунед, онро бо ченкунии исбот ё инкор кунед ва танҳо баъд он кодро тағйир диҳед.',
          title: 'Бугро пайдо кунед'
        },
        'tighten-diff': {
          body: 'Ин тағиротро ба калфтари тафовути куҳита, ки муаммаро ҳал мекунад, кам кунед. Рӯйхасти он чизаҳеро, ки боз мегузоред, бо сабаб пешниҳод диҳед.',
          title: 'Тафовутиро хурд нигоҳ диҳед'
        },
        'scaffold-feature': {
          body: '[feature]-ро аз сар то охир бонус соз кунед: модели додаҳо, нуқтаи вуруд, тестҳо ва ҳуҷҷатҳо. Ҳар як файли худро номбарӣ кунед.',
          title: 'Бонус кардани як хусусият'
        },
        'write-readme': {
          body: 'Барои ин лоиҳа README навиш: он чӣ мекунад, чӣ гуна иҷро мешавад, чӣ гуна дурустии он санҷиш мешавад ва маҳдудиятҳои маълум.',
          title: 'README-ро навиш'
        },
        'api-endpoint': {
          body: 'Барои [resource] як нуқтаи ниёӣ илова кунед: масир, санҷиши вуруд, ҳолатҳои хато ва як тест барои ҳар ҳолат. Мантиқҳои мавҷудро пайгир кунед.',
          title: 'Нуқтаи ниёӣ илова кунед'
        },
        'ui-component': {
          body: '[component]-ро бо элементҳои мавҷуд соз кунед: ҳолатҳои бор шуда, холӣ, хато ва пур, инчунин дастрасӣ бо клавиатура.',
          title: 'Соз кардани як компоненти интерфейси'
        },
        'sample-data': {
          body: 'Барои [entity] додаҳои намоишӣ воқеӣ соз кунед: 20 сатр, ки ҳолатҳои кӯҳидаи интерфейс бояд тоб кунад.',
          title: 'Соз кардани додаҳои намоишӣ'
        },
        'rename-across': {
          body: '«[old name]»-ро ба «[new name]» дар ҳама ҷой, аз ҷумла тестҳо, ҳуҷҷатҳо ва конфигурация, таҳрир диҳед. Пеш аз таҳрир рӯйхатро нишон диҳед.',
          title: 'Таҳрири ном дар тамоми код'
        },
        'extract-function': {
          body: '[block]-ро ба як функсияи номдошт бо тест таҳрир диҳед. Рафтори онро як хил нигоҳ доред ва фаҳмонида диҳед чаро ин ном дуруст аст.',
          title: 'Таҳрири функсия'
        },
        'migrate-api': {
          body: '[call site]-ро ба [new API] кӯш диҳед. Ҳар як фарқи рафторро дар рӯйхат оваред ва ҳар якешро бо тест пӯш диҳед.',
          title: 'Кӯшиш ба API-и нав'
        },
        'update-deps': {
          body: '[dependency]-ро ба навтарин версияи мувофиқ нав диҳед, санҷишҳоро иҷро кунед ва дар бораи он чи шикаст бо фарқи ислоҳшаванда гузориш диҳед.',
          title: 'Нав кардани вобастагиҳо'
        },
        'format-pass': {
          body: 'Форматкунандаро дар [path] ҳамчун коммити алоҳида иҷро кунед, то тағйири воқеии навбатӣ хондашаванда шавад. Исбот кунед, ки фарқ танҳо форматирование аст.',
          title: 'Танҳо аз лиҳои форматирование'
        },
        'tour-codebase': {
          body: 'Ба ман як сайри хондании ин кодбейс диҳед: панҷ файле, ки бештар ҳамаро шарҳ мекунанд, бо тартиби дуруст, ҳар яке бо як ҷумла.',
          title: 'Сайри кодбейс'
        },
        'teach-concept': {
          body: 'Ба ман [concept]-ро аз он чи медонам дар бораи [related thing] омӯхед, бо як мисоли коршуда ва як дастгир.',
          title: 'Омӯзиши мафҳум'
        },
        'trace-dataflow': {
          body: '[value]-ро аз он ҷое, ки ба система ворид мешавад, то он ҷое, ки нигоҳ дошта ва намоиш дода мешавад, пайгирӣ кунед. Ҳар қадами онро бо файл ва функсия ном бронд.',
          title: 'Пайгирии ҷараёни дода'
        },
        'quiz-me': {
          body: 'Аз ман дар бораи [topic] пурсиш кунед бо панҷ савол, ки вазнинтар мешаванд, сипас онҳоро, ки ҷавоб надодам, шарҳ диҳед.',
          title: 'Аз ман пурсиш кунед'
        },
        'reading-list': {
          body: 'Ба ман рӯйхати кӯтоҳи хондан дар бораи [topic] диҳед: аввал манбаъҳои асосӣ, барои ҳар яке он чиро ҷавоб медиҳад ва он чиро ҷавоб намедиҳад.',
          title: 'Тартиб додани рӯйхати хондан'
        },
        'profile-hotpath': {
          body: '[path or function]-ро профил соз диҳед ва се ҳарорати асосиро бо рақамҳо ном бронд. То санҷиш такрор нашавад ҳеҷ чизро тағйир надиҳед.',
          title: 'Профилсозии роҳи гарм'
        },
        'reduce-tokens': {
          body: 'Ҳарорати токенҳои [prompt or request]-ро ним кардан бе он, ки қисмҳое, ки ҷавобро тағйир медиҳанд, гум шуванд. Ҳолат пеш ва баъдро нишон диҳед.',
          title: 'Коҳиши ҳарорати токен'
        },
        'cache-plan': {
          body: 'Кешро барои [call] таҳриб диҳед: калид, бекор кардан, хатарри кӯҳнӣ ва тест, ки исбот мекунад хондани кӯҳнӣ имконпазир нест.',
          title: 'Кэш илова кун'
        },
        'query-tuning': {
          body: '[query]-ро тезтар куну ва пеш ва баъд анаро нишон деҳ. Агар анаро нагузар, ҳамин гӯ ва ист.',
          title: 'Пурсишро соз'
        },
        'bundle-size': {
          body: 'Тайин кун, ки [bundle] чаро [size] ҳафта калон шуд ва онро бе тағйири рафз ҳазф кун. Ҳафтаи фарқро исбот кун.',
          title: 'Бандлро хурд кун'
        },
        'set-tone': {
          body: 'Аз ҳоло дар [tone, e.g. blunt and short] ҷавоб деҳ. Код ва комитҳоро дар забони англисӣ нигоҳ дор.',
          title: 'Тонро муайян кун'
        },
        'set-format': {
          body: 'Аввал натиҷаро деҳ, баъд ҳамаи якчанд сатри дастгирӣ. Муқаддима нест, дар охир ҷамъ нест.',
          title: 'Формати ҷавобро муайян кун'
        },
        'define-boundaries': {
          body: 'Ин қоидаҳоро барои ин лоиҳа дар хотир нигоҳ дор: ҳама вақт [do this], ҳеҷ ҳамин [do that]. Онҳоро бе такроф иҷро кун.',
          title: '«Бояд» ва «набояд»-ро муайян кун'
        },
        'remember-context': {
          body: 'Инро ҳамчун контексти доимӣ нигоҳ дор: [fact]. Онро дар сессионҳои оянда бе пурсиш истифода бар.',
          title: 'Ин контекстро дар хотир нигоҳ дор'
        },
        'explain-my-style': {
          body: 'Паёриҳои манро хоне ва услуби кории манро дар панҷ нуқта тасвир кун, баъд ба ман биё, ки барои мувофиқи он чӣ бояд тағйир диҳам.',
          title: 'Услуби манро хоне'
        },
        'release-checklist': {
          body: 'Рӯйхати санҷиш барои [version] навиш: чӣ тасдиқ шудааст, чӣ бароварда мешавад, чӣ эълон мешавад ва триггери баръгашт.',
          title: 'Рӯйхати санҷиш'
        },
        'migration-plan': {
          body: 'Нақшаи кӯҷиш барои [change] навиш: тартиби қадамҳо, чӣ ду бор бе хатар иҷро мешавад ва ҳар давра чӣ гуна тасдиқ карда мешавад.',
          title: 'Нақшаи кӯҷиш'
        },
        'test-plan': {
          body: 'Нақшаи тест барои [feature] навиш: ҳолатҳои муҳим, барои ҳар яке як тест, ва кадомро аввал менавиштӣ.',
          title: 'Нақшаи тест'
        },
        'risk-register': {
          body: 'Хатарҳои [plan]-ро бо эҳтимолият, таъсир ва арзонтарин сигнали аввалӣ барои ҳар яке рӯйхат кун.',
          title: 'Реестри хатарҳо'
        },
        'rollback-plan': {
          body: 'Нақшаи баръгашт барои [change] навиш: қадамҳои аниқ ба ҳам, кадом маълумот бояд ҳифз шавад ва чӣ гуна исбот карда мешавад, ки баръгашт кор кард.',
          title: 'Нақшаи баръгашт'
        },
        'debug-repro': {
          body: 'Таърихи аз ҳадди аз [bug] созед ва онро нодуруст нишон диҳед. То ҳақиқат таърих устувор нашавад, ислоҳ накунед.',
          title: 'Сохтори таърих'
        },
        'read-stacktrace': {
          body: 'Ин стек-трейсро хонед, аввалги фрейми моро ном бронд ва дар он нуқта код дар кадом ҳолат буд.',
          title: 'Хондани стек-трейс'
        },
        'flaky-test': {
          body: 'Фаҳмоед чаро [test] ноустувор аст: вақт, ҳолти муштарӣ ё муҳит? Далелҳоро гузориш кунед, сипас сабабро ислоҳ кунед.',
          title: 'Озод кардани тести ноустувор'
        },
        'env-diff': {
          body: 'Муҳите кор кардани [thing]-ро бо муҳити нодуруст будан муқоиса кунед: версияҳо, роҳҳо, тағйирёбҳои муҳит, ҳуқуқҳо.',
          title: 'Муқоисаи муҳитҳо'
        },
        'recover-state': {
          body: 'Ин ҳолат вайрон аст: [symptom]. Муайян кунед чӣ ҳоло солим аст, онро нусхагирӣ кунед, сипас як қадами тасдиқшавандаро як-як ислоҳ кунед.',
          title: 'Барқарор кардани ҳолати вайрон'
        }
      }
    }
  },
  statusStack: {
    agents: 'Агентҳо',
    running: 'Иш мекунад',
    stop: 'Қатъ кардан',
    dismiss: 'Пӯшидани',
    coding: {
      title: 'Дастаи корӣ',
      noBranch: 'Шоҳбаи нест',
      detached: 'Ҷудошуда',
      clean: 'Тоза кардан',
      review: 'Бозмориш',
      close: 'Пӯшид',
      openChanges: 'Кӯшидани тағйирот',
      openFile: 'Кӯшидани файл',
      stage: 'Ба индексашуд',
      unstage: 'Аз индексашуд баровардан',
      stageAll: 'Ҳамаро ба индексашуд',
      viewAsTree: 'Ҳамчун дарахт дидан',
      viewAsList: 'Ҳамчун рӯйхат дидан',
      revert: 'Бозгардостан',
      revertAll: 'Ҳамаро бозгардостан',
      revertConfirm:
        'Ҳамаи тағйирот ин файлро тарки карда, онро ба ҳолати ҷомъашуда барқарор карсем? Ин амалро бозгашт кардан наметавонад.',
      revertAllConfirm:
        'Ҳамаи тағйиротро тарки карда, файлҳоро ба ҳолати ҷомъашуда барқарор карсем? Ин амалро бозгашт кардан наметавонад.',
      staged: 'Ба индексашуд',
      noChanges: 'Тағйирот нест',
      notRepo: 'Ин як git ан нест',
      noDiff: 'Дифф барои нишон додан нест',
      scopeUncommitted: 'Нашуданӯ',
      scopeBranch: 'Шоҳоб',
      scopeLastTurn: 'Охирин навбат',
      commit: 'Татбид',
      commitAndPush: 'Татбид ва интишон',
      commitPlaceholder: 'Паём (⌘↵ барои татбид)',
      generateCommitMessage: 'Тавадиди паёми татбид',
      stopGenerating: 'Қатъи тавадид',
      createPr: 'Сохтори PR',
      openPr: 'Кушодан PR',
      ghMissing: 'Насбкусти GitHub CLI (gh) ва воридшавӣ барои кушодани PR',
      agentShip: 'Аз OpenAmer хоҳид, ки PR кушорад',
      agentShipPrompt:
        'Таҳлили тағйиротҳои ҷорӣ, татбиди онҳо бо паёми равшанеи конвенсионалии татбид, интишони шоҳ ва кушодани пул-декхост.',
      newBranch: 'Шоҳи нав',
      worktrees: 'Дараҳҳои корӣ',
      changed: count => `${count} тағйир ёфт`,
      ahead: count => `${count} пеш`,
      behind: count => `${count} қафо`,
      branchOffFrom: base => `Шахаи нав аз ${base}`,
      switchTo: branch => `Гузариш ба ${branch}`,
      switchFailed: branch => `Натавонист ба ${branch} гузарад`
    },
    background: count => `${count} Замина`,
    subagents: count => `${count} Зероагент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Супоришҳо ${done}/${total}`,
    exit: code => `баромад аз ${code}`
  },
  updates: {
    stages: {
      idle: 'Тайё намудан…',
      prepare: 'Тайё намудан…',
      fetch: 'Боргирифт…',
      pull: 'Балки наздикӣ…',
      pydeps: 'Анҷом додан…',
      update: 'Навсозии OpenAmer…',
      rebuild: 'Аз нав сохтони барномаи десктопӣ…',
      restart: 'OpenAmer дубора мешавад…',
      done: 'Аздарув пурра шуд',
      manual: 'Аз терминал нав диҳед',
      guiSkew: 'Аз барномаи десктоп нав диҳед',
      error: 'Аздарув қатъ шудааст'
    },
    checking: 'Аздарувҳо ҷуё мешаванд…',
    checkFailedTitle: 'Аздарувҳоро санҷида нашуд',
    tryAgain: 'Аз нав таҳрир кунед',
    notAvailableTitle: 'Аздарув даст доступ нест',
    unsupportedMessage: 'Ин навишаи OpenAmer наметавонад дар дохили барнома худро нав диҳад.',
    connectionRetry: 'Пайвасти худро санҷида, аз нав таҳрир кунед.',
    latestBody: 'Шумо муосиртарин нусхаро истифода мебаред.',
    latestBodyBackend: 'Сервер муосиртарин нусхаро истифода мекунад.',
    allSetTitle: 'Ҳама чиз тайё аст',
    availableTitle: 'Аздаруви нав даст доступ аст',
    availableBody: 'Нусхаи нав OpenAmer тайё ба насб кардан аст.',
    availableTitleBackend: 'Аздаруви сервер даст доступ аст',
    availableBodyBackend: 'Нусхаи навтар сервери пайвастаи OpenAmer тайё ба насб кардан аст.',
    availableBodyNoChangelog: 'Нусхаи навтар тайё аст. Ёзҳои озод будан барои ин намуди насб даст доступ нестанд.',
    updateNow: 'Ҳозир нав диҳед',
    maybeLater: 'Шояд инер',
    manualTitle: 'Аз терминали худро наврез кун',
    manualBody:
      'Шумо OpenAmer-ро аз сатри фармон насб кардед, аз ҳамин ҷо низ наврезҳо иҷро мешаванд. Инро дар терминали худ часб кун:',
    manualPickedUp: 'OpenAmer дар дигарбораи ки бароварда мешавад, ин навзоро мегирад.',
    guiSkewTitle: 'Наврез кардани барномаи компютерӣ',
    guiSkewBody:
      'Таҳмоил наврез шуд, аммо ин бастаи барномаи компютерӣ тағйир наёфт. Барои мувофиқ будан, барномаи компютерӣи OpenAmer-ро (AppImage / .deb / .rpm-и худ) наврез ё аз нав насб кунед.',
    copy: 'Нусха кардан',
    copied: 'Нусха шуд',
    done: 'Анҷом шуд',
    applyingBody:
      'Барномаи навзди OpenAmer дар равзанаи алоҳида вазодиятро ба даст мегирад ва ҳама чизро ба низ меорад. Пас аз анҷом ёфтан, OpenAmer-ро ба тавр автоматӣ аз нав мекушояд. Лутфан ҳама бар OpenAmer-ро дар ҳама вақти наврез кардан аз нав накушоед.',
    applyingBodyBackend:
      'Таҳмоили дурӣ наврезро иҷро мекунад ва аз нав оғоз мешавад. OpenAmer пас аз баргардани он ба тавр автоматӣ пайваст мешавад.',
    applyingClose: 'Ҳама равзана дар вақти иҷро шудани наврез пӯшида мешавад, баъд OpenAmer аз худ аз нав мекушояд.',
    errorTitle: 'Наврез иҷро нашуд',
    errorBody: 'Ҳама чиз ду нест — ҳеҷ чиз гум нашуд. Шумо ҳоло метавонед аз нав кӯшиш кунед.',
    notNow: 'Ҳозир на',
    applyStatus: {
      preparing: 'Наврез кардани таҳмоил…',
      pulling: 'Таҳмоил наврез мешавад…',
      restarting: 'Таҳмоил барои бор кардани навз аз нав оғоз мешавад…',
      notAvailable: 'Барои ин таҳмоил наврез даст нест.',
      failed: 'Наврез кардани таҳмоил ноком шуд.',
      noReturn: 'Сервер қатъом бар наомад. Навзодиш шояд аз даст рафта бошад — хости серверро тафтиш кун.'
    },
    appErrors: {
      updateLocked:
        'Навзодиш бекор шуд: як равзанаи дигари OpenAmer ё терминали `openamer` ин таттиқро кушода нигоҳ доштааст. Онро пӯшид ва аз нав кӯшиш кун.',
      updateFailed: 'Навзодиш аз даст на рафт. Нигоҳ набард — ҳеҷ чиз гум нашуд. Акнун аз нав кӯшиш мумкин аст.'
    },
    moreChanges: count => `+ ${count} тағйироти иловагӣ дар ${count === 1 ? '' : 's'} дохил шудааст.`
  },
  install: {
    stageStates: {
      pending: 'Дар интизор',
      running: 'Дар ҳамаи таттиқ',
      succeeded: 'Анҷом шуд',
      skipped: 'Гузашта шуд',
      failed: 'Нокомуд'
    },
    oneTimeTitle: 'Барои OpenAmer як мартак таттиқ лозим аст',
    installCommand: 'Фармони таттиқ',
    copyCommand: 'Фармони нусхагирӣ',
    viewDocs: 'Ҳуҷҷати таттиқро дидан',
    installTo: 'Дар куҷо таттиқ мешавад',
    retryAfterRun: 'Ман онро иҷро крӯм — аз нав кӯшиш',
    setupChoiceTitle: 'Танзими OpenAmer Desktop',
    setupChoiceDesc:
      'Ин барномаро ба шлюзи OpenAmer-и мавҷуд пайваст кун ё OpenAmer-ро дар ин компютер маҳалӣ таттиқ кун.',
    connectExistingTitle: 'Пайваст ба OpenAmer-и мавҷуд',
    connectExistingShort: 'Пайвасти мавҷуд',
    connectExistingDesc:
      'Аз бэкенди дурда бо токени сессия ё воридшавӣ дар браузер истифода баред. Таттиқи маҳалӣ оғоз намешавад.',
    installLocalTitle: 'OpenAmer-ро маҳалӣ таттиқ кун',
    incompleteTokenTest: 'Пеш аз санҷиши ин интернет, аломаи сессияро воред.',
    testConnection: 'Санҷиши пайвастӣ',
    applyRemote: 'Татбиқ ва пайвастии дубора',
    backToSetup: 'Бозгашт',
    failedTitle: 'Насосӣ ноком шуд',
    settingUpTitle: 'Танзими OpenAmer Agent',
    finishingTitle: 'Анҷом додан',
    failedDesc:
      'Яке аз қадамҳои насосӣ ноком шуд. Дар Windows ин метавонад рӯй диҳад, агар OpenAmer CLI ё дастшуворӣ дигар кор кунад. Ҳамаи OpenAmer-и кор кардаро қатъ кунед ва дубора кӯшиш кунед. Барои матни пурра ба зери муфаққалӣ ё логии дастшуворӣ нигоҳ кунед.',
    activeDesc:
      'Ин як тарҷиби якмартагист. Насоси OpenAmer вобастагиҳоро бор мекунад ва дастгоҳи шуморо танзим мекунад. Оғозҳои оянда ин қадаро намегузаранд.',
    fetchingManifest: 'Бор кардани рӯйхати насосӣ...',
    error: 'Хато',
    hideOutput: 'Пинҳон кардани натиҷаи насосӣ',
    showOutput: 'Нишон додани натиҷаи насосӣ',
    noOutput: 'Ҳануз натиҷа нест.',
    cancelling: 'Бекор карда...',
    cancelInstall: 'Бекор кардани насосӣ',
    transcriptSaved: 'Матни пурра дар ин ҷой сахт шуд',
    copiedOutput: 'Нусхагиро шуд!',
    copyOutput: 'Нусхагирии натиҷа',
    reloadRetry: 'Аз нав бор ва дубора кӯшиш',
    installLocalDesc:
      'OpenAmer-ро дастгир кунед, муҳити Python-и онро созед ва сервери манбаъро дар ин компютер кор баред.',
    localStartUnavailable: 'Намудан маҳаллӣ оғоз нашуд. OpenAmer Desktop-ро аз нав оғоз карда, дубора кӯшиш кунед.',
    remoteSetupTitle: 'Пайваст шудан ба OpenAmer-и мавҷуда',
    remoteSetupDesc:
      'URL-и шлюз-и худро ворид кунед. OpenAmer Desktop муайян мекунад, ки токен ё воридшавӣ бо браузер лозим аст ё не.',
    remoteUrlTitle: 'URL-и шлюз',
    remoteUrlDesc:
      'URL-и асосии шлюзи OpenAmer-ро истифода баред. Дар ҳолати дур будан, https://-ро ҳам дар бар гиред.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Аутентификатсияи шлюз мушаххас карда мешавад...',
    probeError: 'Ба шлюзи OpenAmer-и мазкур дастгирӣ нашуд.',
    identityProvider: 'таъминконандаи идентитети шумо',
    authTitle: 'Аутентификатсия',
    authSignedIn: 'Воридшавӣ бо браузер анҷом шуд.',
    connected: 'Пайваст шуд',
    signIn: 'Ворид шавед',
    enterUrlFirst: 'Аввал URL-и шлюзро ворид кунед.',
    signInIncomplete: 'Панели воридшавӣ пеш аз анҷом ёфтани аутентификатсия пӯшида шуд.',
    tokenTitle: 'Токени сессия',
    tokenDesc: 'Токени сессияро аз файли `.env`-и шлюзи дур часб кунед.',
    pasteSessionToken: 'Токени сессияро часб кунед',
    incompleteSignInTest: 'Пеш аз санҷиши шлюзи маҳдуд бо OAuth ворид шавед.',
    unsupportedDesc: platform =>
      `Насби автоматии аввалин дар ${platform} ҳоло даступно нест. Терминалро кушоед ва фармони зеринро иҷро кунед, сипас барномаро аз нав баронед. Дар баромадҳои минбаъда ин қадам саргузаронд мешавад.`,
    authNeedsOauth: provider => `Пеш аз санҷиши ин шлюз бо ${provider} ворид шавед.`,
    signInWith: provider => `Бо ${provider} ворид шавед`,
    testSucceeded: (baseUrl, version) => `Пайваст шуд ба ${baseUrl}${version ? ` (${version})` : ''}.`,
    progress: (completed, total) => `${completed} аз ${total} қадам иҷро шудааст`,
    currentStage: stage => ` -- ҳоло: ${stage}`,
    lines: count => `${count} сатр${count === 1 ? '' : 's'}`
  },
  modelPicker: {
    loadFailed: 'Моделҳоро бор кардан нашуд',
    noAuthenticatedProviders: 'Провайдерҳои ба аутентификатӣшуда нестанд.',
    pro: 'Про',
    proNeedsSubscription: 'Моделҳои Про ба обунаи пулатии OpenAmer ниёанд.',
    free: 'Бозод',
    freeTier: 'Дараҷаи бозод',
    priceTitle: 'Қимати ворид / баромад барои як миллион токен',
    wasPrice: 'буд',
    title: 'Моделро иваз кунед',
    current: 'ҷорӣ:',
    unknown: '(номаълум)',
    search: 'Провайдерҳо ва моделҳоро филтр кунед...',
    noModels: 'Модели надодаст.',
    addProvider: 'Провайдер илова кунед'
  },
  modelVisibility: {
    title: 'Моделҳо',
    search: 'Ҷои моделҳо',
    noAuthenticatedProviders: 'Провайдерҳои ба аутентификатӣшуда нестанд.',
    addProvider: 'Иловаи провайдер…'
  },
  shell: {
    windowControls: 'Идораи равзана',
    paneControls: 'Идораи панел',
    appControls: 'Идораи барнома',
    modelMenu: {
      search: 'Ҷои моделҳо',
      noModels: 'Модел ёфт нашуд',
      editModels: 'Таҳрири моделҳо…',
      refreshModels: 'Нав кардани моделҳо',
      fast: 'Тез'
    },
    gatewayMenu: {
      checkingInference: 'Санҷиши инференс',
      disconnected: 'Қатъшуда',
      openSystem: 'Кушодани панели система',
      recentActivity: 'Фаъолияти охир',
      viewAllLogs: 'Ҳамаи журналҳоро дидан →',
      messagingPlatforms: 'Платформаҳои паём',
      gateway: 'Шлюз',
      connected: 'Пайваст',
      connecting: 'Пайваст шуда истодааст',
      offline: 'Офлайн',
      inferenceReady: 'Инференс омода аст',
      inferenceNotReady: 'Инференс омода нест',
      connection: label => `Пайваст: ${label}`
    },
    approvalMode: {
      title: 'Ҳолати тасдиқ',
      manual: 'Дастӣ',
      manualDescription: 'Пеш аз амалҳое, ки тасдиқ талаб мекунанд, пурсиш',
      smart: 'Зеҳнӣ',
      smartDescription: 'Автоматӣ арзёбӣ кардани амалҳо ва пурсиш ҳар он ҷо',
      off: 'Хомӯш',
      offDescription: 'Иҷро бе пешнишодҳои тасдиқ',
      ariaLabel: mode => `Режими иҷозат: ${mode}`
    },
    statusbar: {
      unknown: 'Номаълум',
      restart: 'Аз нав оғоз',
      update: 'Навсозӣ',
      updateInProgress: 'Навсозӣ дар ҷараён аст',
      closeCommandCenter: 'Пӯшидани Маркази фармон',
      openCommandCenter: 'Кушодани Маркази фармон',
      showTerminal: 'Нишон додани терминал',
      contextUsage: 'Истифодаи контекст',
      contextUsagePanel: {
        categories: {
          conversation: 'Мулоқот',
          memory: 'Хотира',
          rules: 'Қоидаҳо',
          skills: 'Малақияҳо',
          subagent_definitions: 'Таърифи зердефакҳо',
          system_prompt: 'Системный промпт',
          tool_definitions: 'Таърифи абзорҳо',
          mcp: 'MCP'
        },
        empty: 'Ҳанӯз маълумоти контекст нест',
        loading: 'Баргирии таҳлилӣ…',
        title: 'Истифодаи контекст',
        percentFull: percent => `${percent}% пур`,
        tokenSummary: (used, max) => `${used} / ${max} токенҳо`
      },
      openContextUsage: 'Кушоди таҳлили истифодаи контекст',
      session: 'Давра',
      runtimeSessionElapsed: 'Вақти сарфашуда дар давраи иҷро',
      yoloOn:
        'YOLO фаъол — фармони хатарнок ба тавқар автоматӣ тасдиқ мешавад. Барои хомӯш кардан клик кунед. Shift+click онро дар ҳама ҷоҳр мегузарад.',
      yoloOff:
        'YOLO хомӯш — барои тасдиқи автоматии фармони хатарнок клик кунед. Shift+click онро дар ҳама ҷоҳр мегузарад.',
      modelNone: 'ҳеҷ',
      noModel: 'модел нест',
      switchModel: 'Ҷоиши модел',
      openModelPicker: 'Кушодани интихоби модел',
      modelPinned: 'Аз шумо сӯпид карда шуда; чатҳои нав аз ин истифода мебаранд, на аз танзимоти пешфарз',
      hideTerminal: 'Пинҳон кардани терминал',
      gateway: 'Шлюз',
      gatewayReady: 'тайёр',
      gatewayNeedsSetup: 'насӯзидагиро талаб мекунад',
      gatewayChecking: 'тафтиш мешавад',
      gatewayConnecting: 'пайваст мешавад',
      gatewayOffline: 'байри шабака',
      gatewayRestarting: 'дубора оғоз мешавад…',
      gatewayTitle: 'Вазъияти шлюзи inference-и OpenAmer',
      agents: 'Агенгҳо',
      closeAgents: 'Пӯшидани агентҳо',
      openAgents: 'Кушодани агентҳо',
      cron: 'Крон',
      openCron: 'Кушодани вазифаҳои крон',
      webhooks: 'Вебхукҳо',
      openWebhooks: 'Кушодани вебхукҳо',
      starmap: 'Графи хотира',
      openStarmap: 'Кушодани графи хотира',
      turnRunning: 'Дар ҳаракат',
      currentTurnElapsed: 'Вақти саргузашти давраи ҷорӣ',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} қафо аз ${branch}`,
      desktopVersion: version => `OpenAmer Мизи корӣ v${version}`,
      backendVersion: version => `Бэкенд v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Дурдаст: ${host}`,
      connectionCloud: host => `Облако: ${host}`,
      connectionCloudTooltip: host => `Пайваст шуд ба OpenAmer Cloud дар ${host} · барои идоракунии онро клик кунед`,
      connectionSshTooltip: host => `Тавассути SSH ба ${host} пайваст шудааст · барои идора клик кунед`,
      connectionRemoteTooltip: host => `Ба бэкенди дурдасти ${host} пайваст шудааст · барои идора клик кунед`,
      backendLabel: version => `бэкенд v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `шоха ${branch}`,
      subagents: count => `${count} зерагент${count === 1 ? '' : 's'}`,
      failed: count => `${count} ноком шуд`,
      running: count => `${count} дар ҳоли иҷро`,
      modelTitle: (provider, model) => `Модел · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      noOptions: 'Ягон имкони барои ин модел нест',
      options: 'Имконотҳо',
      thinking: 'Фикр мекунад',
      fast: 'Бисёр зуд',
      effort: 'Кӯшиш',
      minimal: 'Ҳадди ақал',
      low: 'Низок',
      medium: 'Омӯз',
      high: 'Бисёр',
      xhigh: 'Бисёр зиёд',
      max: 'Максимум',
      ultra: 'Ултра',
      updateFailed: 'Навсозии имкони модели қатъ шуд',
      fastFailed: 'Навсозии режими зуд қатъ шуд'
    }
  },
  rightSidebar: {
    aria: 'Бурдаи рост',
    panelsAria: 'Панелҳои бурдаи рост',
    files: 'Файли низом',
    terminal: 'Терминал',
    noFolderSelected: 'Ҳеҷ папка интихоб нашудааст',
    changeCwdTitle: 'Тағйири директорияи корӣ',
    remotePickerTitle: 'Папкаи дуршавро интихоб кунед',
    remotePickerDescription: 'Папкаҳоро дар сервери пайвастшуда буғ кунед.',
    remotePickerSelect: 'Папкаро интихоб кунед',
    openFolder: 'Папкаро кушодан',
    refreshTree: 'Нав кардани дарахтор',
    collapseAll: 'Пӯшидани ҳамаи папкаҳо',
    previewUnavailable: 'Пешнидин мумкин нест',
    noProjectTitle: 'Лоиҳа нест',
    noProjectBody: 'Лоиҳаро кушодан, то файлҳояшро буғ кунед ва тағйиротро назар диҳед.',
    noProjectOpen: 'Ҳеҷ лоиҳа кушода нашудааст',
    noDiffs: 'Ҳеҷ тафовут нест',
    unreadableTitle: 'Хонда нашава',
    folderTip: cwd => `${cwd} — барои тағйири ҷузвдон клик кунед`,
    couldNotPreview: path => `Пешнамоиши ${path} имкон надошт`,
    unreadableBody: error => `Ин ҷузвдонро хондан имкон нашуд (${error}).`,
    emptyTitle: 'Холӣ',
    emptyBody: 'Ин ҷузвдон холӣ аст.',
    treeErrorTitle: 'Хатои дарахт',
    treeErrorBody: 'Дарахти файлҳо ҳангоми намоиши ин ҷузвдон хато дод.',
    tryAgain: 'Боз кӯшиш кунед',
    loadingTree: 'Дарахти файлҳо бор мешавад',
    loadingFiles: 'Файлҳо бор мешаванд',
    terminalHide: 'Терминалро пинҳон кунед',
    terminalsAria: 'Терминалҳо',
    terminalNew: 'Терминали нав',
    terminalCloseOthers: 'Дигаронро пӯшед',
    terminalCloseAll: 'Ҳамаро пӯшидан',
    addToChat: 'Ба чат илова кардан'
  },
  preview: {
    opening: 'Кушодан...',
    hide: 'Пинҳон кардан',
    openPreview: 'Кушоди пешдимош',
    openInBrowser: 'Кушодан дар браузер',
    linkHint: '⌘/Ctrl-ро клик барои панели пешдимош',
    sourceLineTitle: 'Барои интихоб клик кунед · барои васеъ кардан shift-ро клик кунед · ба композер кашолед',
    source: 'МАНБАЪ',
    renderedPreview: 'ПЕШДИМОШ',
    diff: 'ФАРҚ',
    unknownSize: 'Ҳаҷми номаълуф',
    binaryTitle: 'Ин файли дубайнӣ ба назар мерасад',
    largeTitle: 'Ин файл калон аст',
    previewAnyway: 'Аз ҳақи пешдимош нишон диҳед',
    truncated: 'Нишон додани 512 КБи аввал.',
    noInlineTitle: 'Пешдимоши дастӣ нест',
    edit: 'Таҳрир',
    editing: 'Дар ҳоли таҳрир',
    unsavedChanges: 'Тағйироти саҳтнашуда',
    diskChangedTitle: 'Файл дар диск тағйир ёфт',
    diskChangedBody:
      'Ин файл аз вақте кушодани шумо тағйир ёфтааст. Онро бо варианти худ ҷои хушкор кардан ё тағйироти худро бекор карда, аз нав бор кунед?',
    overwrite: 'Боз аз нав соз',
    discardReload: 'Ташкод кун ва аз нав бор кун',
    console: {
      deselect: 'Ҳазфи интихобро бекор кун',
      select: 'Ҳазфи интихобро интихоб кун',
      copyFailed: 'Натиҷаи консолро нусха гирифтан мумкин нашуд',
      copyEntry: 'Ин хаториро нусха гириф',
      sendEntry: 'Ин хаторро ба чат фиристор',
      resize: 'Андозаи консоли пешдиёро тағйир деҳ',
      title: 'Консоли пешдиё',
      sendToChat: 'Ба чат фиристор',
      copySelected: 'Ҳазфи интихобшударо ба буфер нусха кун',
      copyAll: 'Ҳамаро ба буфер нусха кун',
      copy: 'Нусха гириф',
      clear: 'Тоза кун',
      empty: 'Ҳанӯз хабари консол нест.',
      promptHeader: 'Консоли пешдиё:',
      sentTitle: 'Ба чат фиришта шуд',
      messages: count => `${count} паёмҳои консол`,
      selected: count => `${count} интихоб шуд`,
      sentMessage: count => `${count} сабти журнал${count === 1 ? 'y' : 'ies'} ба композер илова шуд`
    },
    web: {
      appFailedToBoot: 'Барномаи пешдиё наметавонад оғоз ёбад',
      serverNotFound: 'Сервер ёфт нашуд',
      failedToLoad: 'Бор кардани пешдиё мумкин нашуд',
      tryAgain: 'Аз нав кӯшиш',
      restarting: 'OpenAmer аз нав мегузарад...',
      askRestart: 'Аз OpenAmer сурх кардани серверро дархост кӯнед',
      restartingTitle: 'Пешмости сервер аз нав мегузарад',
      restartingMessage: 'OpenAmer дар паси кор мекунад. Пешрафти консоли пешмостро назар кӯнед.',
      restartFailed: 'Аз нав гузаштани сервер ноком буд',
      hideConsole: 'Пинӯшондани консоли пешмост',
      showConsole: 'Нишон додани консоли пешмост',
      hideDevTools: 'Пинӯшондани DevTools-и пешмост',
      openDevTools: 'Кушодани DevTools-и пешмост',
      unknownError: 'Хатои номаълум',
      restartedTitle: 'Сервери пешмост аз нав гузашт',
      reloadingNow: 'Пешмост ҳозир аз бор бароварда мешавад.',
      restartFailedTitle: 'Аз нав гузаштани пешмост ноком буд',
      restartFailedMessage: 'OpenAmer наметавонад серверро аз нав гузорад.',
      stillWorking:
        'OpenAmer ҳанӯз кор мекунад, аммо натиҷаи аз нав гузаришан то ҳол наёбарад. Фармони сервер мумкин аст дар пеш ҷойгир истода бошад.',
      workspaceReloading: 'Фазои корӣ тағйир ёфт, пешмост аз бор бароварда мешавад',
      moduleMimeDescription:
        'Скриптҳои модул бо навъи MIME-и нодуруст пеш дода мешаванд. Ин одактан маъно дорад, ки сервери файлҳои статикӣ ба ҷои сервери таҳлилгии лоиҳа, барномаи Vite/React-ро пеш мекунад.',
      unreachableDescription: 'Саҳифаи пешмост дастрас нест.',
      fallbackTitle: 'Пешмост',
      lookingRestart: taskId =>
        `OpenAmer барои аз нав оғоз кардани сервери пешнамоиш ҷустуҷӯ карда истодааст (${taskId})`,
      startRestartFailed: message => `Натавонист аз нав оғоз кардани серверро оғоз кунад: ${message}`,
      finishedRestarting: message =>
        `OpenAmer аз нав оғоз кардани сервери пешнамоишро ба итмом расонд${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Аз нав оғоз кардани сервер ноком шуд: ${message}`,
      fileChanged: url => `Файл тағйир ёфт, боргузории аз нав пешнамоиш: ${url}`,
      filesChanged: (count, url) => `${count} тағйироти файл, пешнамоиш аз нав бор мешавад: ${url}`,
      watchFailed: message => `Натавонист файли пешнамоишро назорат кунад: ${message}`,
      loadFailedConsole: (code, message) => `Боргузории ноком${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Кушодани ${url}`
    },
    tab: 'Пешнамоиш',
    closeTab: label => `Пӯшидани ${label}`,
    closeOthers: 'Дигаронро пӯшидан',
    closeToRight: 'Ба самти рост пӯшидан',
    closeAll: 'Ҳамаро пӯшидан',
    closePane: 'Пӯшидани панели пешнамоиш',
    loading: 'Боргузории пешнамоиш',
    unavailable: 'Пешнамоиш даступно нест',
    binaryBody: label => `Пешнамоиши ${label} метавонад матни нохонданиро нишон диҳад.`,
    largeBody: (label, size) => `${label} ${size} аст. OpenAmer танҳо 512 КБ аввалро нишон медиҳад.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ҳанӯз ҳам ҳамчун контекст замима карда мешавад.`,
    saveFailed: message => `Натавонистам захира кунам: ${message}`
  },
  assistant: {
    thread: {
      branchNewChat: 'Ишорак дар чати нав',
      dismissError: 'Хатогиро пӯшида танҳор',
      readAloudFailed: 'Баланд хондан муваффак нашуд',
      preparingAudio: 'Тайёр кардани садо...',
      stopReading: 'Хонданро қатъ кард',
      readAloud: 'Баланд хондан',
      editMessage: 'Паёмро таҳрир кард',
      expandMessage: 'Паёмро васеъ кард',
      scrollToBottom: 'Тои пои бой расон',
      stop: 'Қатъ',
      restorePrevious: 'Нуқтаи бозоришии қабулшавдаро барқард кун',
      restoreCheckpoint: 'Нуқтаи бозориширо барқард кун',
      restoreFromHere: 'Нуқтаи бозориширо барқард кун — аз ин дастур аз нав иҷро кун',
      restoreTitle: 'То ин нуқтаи бозориш барқард шавад?',
      restoreBody: 'Ҳама чиз аз ин дастур баъд дар муҳокима нест карда мешавад ва дастур аз ин ҷо аз нав иҷро мешавад.',
      restoreConfirm: 'Барқард ва аз нав иҷро кун',
      restoreNext: 'Нуқтаи бозоришии навбатро барқард кун',
      goForward: 'Ба пеш раво',
      sendEdited: 'Паёми таҳриршударо фирист',
      attachingFile: 'Пайваст кардани садо...',
      loadingSession: 'Сессия дар бор карда мешавад',
      showEarlier: 'Пайгоҳиёни қаблӣро нишон деҳ',
      loadingResponse: 'OpenAmer як ҷавобро дар бор мекунад',
      thinking: 'Фикр мекунад',
      copy: 'Нусха',
      refresh: 'Нав кардан',
      moreActions: 'Амалҳои бештар',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Имрӯз, ${time}`,
      yesterday: time => `Дирӯз, ${time}`
    },
    clarify: {
      lateAnswerTip: 'Ҷавобро ҳамчун паём одаконда тайёр соз',
      lateAnswerHint:
        'Ин пурсист диқат намекунад. Барои тайёр кардани он ҳамчун паём одаконда як варианти интихоб кунед.',
      notReady: 'Дархости равшансозӣ ҳанӯз омода нест',
      gatewayDisconnected: 'Шлюзи OpenAmer пайваст нашудааст',
      sendFailed: 'Ҷавоби тавзеҳро фиристодан муяссар нашуд',
      loadingQuestion: 'Боргирии савол…',
      other: 'Дигар (ҷавоби худро нависед)',
      placeholder: 'Ҷавоби худро нависед…',
      skip: 'Гузаштан',
      skipped: 'Гузашт',
      continueLabel: 'Идома',
      lateAnswer: (question, choice) => `Ҷавоб: "${question}" — ҷавоби ман: ${choice}`
    },
    tool: {
      code: 'Код',
      copyCode: 'Нусхаи код',
      renderingImage: 'Тасвир бароварда мешавад',
      copyOutput: 'Нусхаи натиҷа',
      copyCommand: 'Нусхаи фармон',
      copyContent: 'Нусхаи мундариҷа',
      copyUrl: 'Нусхаи URL',
      copyResults: 'Нусхаи натиҷаҳо',
      copyQuery: 'Нусхаи пурсиш',
      copyFile: 'Нусхаи файл',
      copyPath: 'Нусхаи роҳ',
      outputAlt: 'Натиҷаи абзар',
      rawResponse: 'Ҷавоби хом',
      copyActivity: 'Нусхаи фаъолият',
      recoveredOne: 'Пас аз як қадами нокомбуд, барқарор шуд',
      failedOne: 'Як қадам нокомбуд',
      statusRunning: 'Иш мекунад',
      statusError: 'Хато',
      recoveredMany: count => `Пас аз ${count} қадами ноком барқарор шуд`,
      failedMany: count => `${count} қадам ноком шуд`,
      statusRecovered: 'Барқарор шуд',
      statusDone: 'Иҷро шуд',
      actions: {
        read: 'Хонда шуд',
        reading: 'Дар ҳоли хондан',
        opened: 'Кушода шуд',
        opening: 'Дар ҳоли кушодан',
        failedToOpen: 'Кушода нашуд',
        searched: 'Ҷустуҷӯ шуд',
        searching: 'Ҷустуҷӯ',
        ran: 'Иҷро шуд',
        running: 'Иҷро мешавад',
        ranCode: 'Код иҷро шуд',
        runningCode: 'Скриптнависӣ'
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
        runningPrefixedTool: (prefix, action) => `Иҷро мешавад ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Иҷро ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Унсури саҳифа клик шуд',
          pending: 'Клик ба унсури саҳифа',
          pendingAction: 'Клик'
        },
        browser_fill: {
          done: 'Майдони форм пур карда шуд',
          pending: 'Пур кардани майдони форм',
          pendingAction: 'Пуркунӣ'
        },
        browser_navigate: {
          done: 'Саҳифа кушода шуд',
          pending: 'Кушодани саҳифа',
          pendingAction: 'Кушодан'
        },
        browser_snapshot: {
          done: 'Акси саҳифа гирифта шуд',
          pending: 'Гирифтани акси саҳифа',
          pendingAction: 'захват'
        },
        browser_take_screenshot: {
          done: 'скриншот захвасташуда',
          pending: 'захвати скриншот',
          pendingAction: 'захват'
        },
        browser_type: {
          done: 'табиҳ дар саҳифа',
          pending: 'табиҳ дар саҳифа',
          pendingAction: 'табиҳ'
        },
        clarify: {
          done: 'савол задан',
          pending: 'савол задан',
          pendingAction: 'задани'
        },
        cronjob: {
          done: 'крон',
          pending: 'плани корони крон',
          pendingAction: 'плани'
        },
        edit_file: {
          done: 'файли таҳриршуда',
          pending: 'таҳрири файл',
          pendingAction: 'таҳрир'
        },
        execute_code: {
          done: 'код иҷро шуд',
          pending: 'скрипт',
          pendingAction: 'скрипт'
        },
        image_generate: {
          done: 'тасвир эҷодшуда',
          pending: 'соз кардани тасвир',
          pendingAction: 'соз'
        },
        list_files: {
          done: 'файли рӯйхат',
          pending: 'роҳҳои файл',
          pendingAction: 'роҳ'
        },
        patch: {
          done: 'файли патч',
          pending: 'патч кардани файл',
          pendingAction: 'патч'
        },
        read_file: {
          done: 'файли хонда',
          pending: 'хонидани файл',
          pendingAction: 'хонид'
        },
        search_files: {
          done: 'файли ҷустуҷӯ',
          pending: 'ҷустуҷӯи файл',
          pendingAction: 'ҷустуҷӯ'
        },
        session_search_recall: {
          done: 'тафсилоти сеанс ҷустуҷӯ',
          pending: 'ҷустуҷӯи таърих сеанс',
          pendingAction: 'ҷустуҷӯ'
        },
        terminal: {
          done: 'команда иҷро шуд',
          pending: 'команда иҷро шуда',
          pendingAction: 'ҷаласа'
        },
        todo: {
          done: 'тасвири навсозӣ',
          pending: 'навсозии тасвири',
          pendingAction: 'навсозӣ'
        },
        vision_analyze: {
          done: 'тасвир таҳлил шуд',
          pending: 'таҳлили тасвир',
          pendingAction: 'таҳлил'
        },
        web_extract: {
          done: 'вабсайти хонда',
          pending: 'хонидани вебсайт',
          pendingAction: 'хонид'
        },
        web_search: {
          done: 'ҷустуҷӯи веб',
          pending: 'ҷустуҷӯи веб',
          pendingAction: 'ҷустуҷӯ'
        },
        write_file: {
          done: 'файли таҳриршуда',
          pending: 'таҳрири файл',
          pendingAction: 'таҳрир'
        }
      }
    },
    approval: {
      gatewayDisconnected: 'Шлюзи OpenAmer пайваст нашудааст',
      sendFailed: 'Натавонист ҷавоби тасдиқро фиристад',
      run: 'Иҷро',
      command: 'Фармон',
      moreOptions: 'Бештари options-и тасдиқ',
      allowSession: 'Иҷозат додан ба ин сессия',
      alwaysAllowMenu: 'Ҳамеша иҷозат додан…',
      jumpToApproval: 'Тасдиқ лозим аст',
      reject: 'Рад кардан',
      alwaysTitle: 'Ҳамеша ба ин фармон иҷозат диҳем?',
      alwaysDescription: pattern =>
        `Ин намунаи “${pattern}”-ро ба рӯйхати доимии иҷозати шумо (~/.openamer/config.yaml) илова мекунад. OpenAmer дигар барои чунин фармонҳо — дар ин сессия ё дар сессияҳои оянда — пурс намекунад.`,
      alwaysAllow: 'Ҳамеша иҷозат додан'
    }
  },
  zones: {
    custom: 'Фардӣ',
    newGridLayout: 'Тарҳи нави шабарона',
    saveCurrentAs: 'Тарҳи ҷорӣро ҳамчун қолаб нигоҳ дор',
    nameLayoutPlaceholder: 'Ба ин тарҳ ном диҳед…',
    zoneEditorTitle: 'Таҳриргари минтақа',
    editorHintPre: 'Барои тақсим кардан клик кунед·',
    editorHintPost:
      'хатро баръакс мекунад · барои як кардан ба болои минтақаҳо кашёд · барои тағйир додани андоза хоҳирони муштарак кашёд',
    templateColumns: 'Сутунҳо',
    templateRows: 'Қаторҳо',
    templateGrid: 'Шабарона',
    templatePriority: 'Афзалият',
    saveApply: 'Нигоҳ дор ва татбиқ деҳ',
    notExpressible:
      'ин тарҳ бо ҳам қуфс мешавад (чархӯ) — ҳанӯз ҳамчун тақсимҳои дастгиршаванда ифода карда наметавонад',
    showHeader: 'Нишон додани сарлавҳа',
    hideHeader: 'Пинҳан кардани сарлавҳа',
    minimize: 'Хурд кардан',
    restore: 'Барқарор кардан',
    closeRunningTitle: 'Пӯшидани варақаи фаъол?',
    closeRunningBody:
      'Ин чат ҳанӯз кор мекунад (ё интизори воридоти шумо аст). Пӯшидани варақа онро пинҳан мекунад — сессия пешрафти худро нигоҳ медорад ва метавонад аз панели паҳлӯӣ аз нав кушода шавад.',
    closeRunningConfirm: 'Пӯшидани варақа',
    closeOthers: 'Дигаронро пӯшидан',
    closeToRight: 'Ба самти рост пӯшидан',
    closeAll: 'Ҳамаро пӯшидан',
    newSessionTab: 'Варақаи сессияи нав',
    split: dir => `Тақсим кардани ${dir}`,
    move: dir => `Кӯчонидани ${dir}`,
    dirUp: 'боло',
    dirDown: 'поён',
    dirLeft: 'чап',
    dirRight: 'рост',
    pluginDisabled: pluginId => `Плагини "${pluginId}" аз кор баромад`,
    pluginDisabledBody: 'Барои баргардонидани панел онро дар Танзимот → Плагинҳо аз нав фаъол кунед.',
    missingPane: paneId => `панели гумшуда: ${paneId}`,
    editTitle: 'Нақшаҳо',
    editHint:
      'Нақшаеро интихоб кунед ё панелҳоро байни минтақаҳо кашед. Барои тақсим кардан, ба минтақа бо тугмаи рост клик кунед.',
    reset: 'Аз нав танзим',
    templates: 'Шаблонҳо',
    deletePreset: name => `Нест кардани ${name}`,
    zoneTag: index => `минтақаи ${index}`,
    mergeZones: count => `Омехта кардани минтақаҳои ${count}`,
    customZoneName: count => `Минтақаи махсуси ${count}`,
    layoutNamePlaceholder: fallback => `Номи нақша (${fallback})`,
    zoneCount: count => `${count} минтақа`
  },
  desktop: {
    cwdChangeFailed: 'Иваз кардани раваи корӣ ноком шуд',
    cwdStagedTitle: 'Раваи корӣ омода шуд',
    cwdStagedMessage: 'Барои татбиқи тағйирҳои раваи корӣ дар ин сессияи фаъол, бойгоҳи Desktop-ро аз нав оғоз кунед.',
    modelSwitchFailed: 'Иваз кардани модел ноком шуд',
    sessionExported: 'Сессия экспорт шуд',
    sessionExportFailed: 'Сессияро экспорт кардан нашуд',
    imageSaved: 'Тасвир саҳед шуд',
    downloadStarted: 'Боргирии тасвир оғоз шуд',
    restartToUseSaveImage: 'Барои истифодаи «Тасвирро саҳед кун» OpenAmer Desktop-ро аз нав оғоз кунед.',
    restartToSaveImages: 'Барои саҳед кардани тасвирҳо OpenAmer Desktop-ро аз нав оғоз кунед',
    imageDownloadFailed: 'Боргирии тасвир ноком шуд',
    openImage: 'Кушодани тасвир',
    downloadImage: 'Боргирии тасвир',
    savingImage: 'Тасвир дар ҳоли саҳед кардан',
    imagePreviewFailed: 'Пешнамоиши тасвир ноком шуд',
    imageAttach: 'Пайвасти тасвир',
    imageWriteFailed: 'Навиштани тасвир дар диск ноком шуд.',
    imageAttachFailed: 'Пайвасти тасвир ноком шуд',
    attachImages: 'Пайвасти тасвирҳо',
    clipboard: 'Буфер',
    noClipboardImage: 'Дар буфери обтасор ягон тасвир ёфт нашуд',
    clipboardPasteFailed: 'Вставкаи буфери обтасор ноком шуд',
    dropFiles: 'Файлҳоро роқиш',
    handoff: {
      pickPlatform: 'Ҳадафи худро интихоб кунед',
      timedOut: 'Дар интизори gateway вақт там шуд. Оё `openamer gateway` кор мекунад?',
      success: platform => `Ба ${platform} супорида шуд. Ҳар вақт дар ин ҷо идома диҳед.`,
      systemNote: platform => `↻ Ба ${platform} супорида шуд — ҳар вақт дар ин ҷо идома диҳед.`,
      failed: error => `Супоридан ноком шуд: ${error}`
    },
    audioReadFailed: 'Садои сабтшударо хондан муяссар нашуд',
    sessionUnavailable: 'Сессия дастнорас аст',
    createSessionFailed: 'Сессияи навро сохтан муяссар нашуд',
    promptFailed: 'Дархост ноком шуд',
    providerCredentialRequired: 'Пеш аз фиристодани аввалин паём маълумоти дастрасии провайдерро илова кунед.',
    emptySlashCommand: 'фармони слэши холӣ',
    desktopCommands: 'Фармонҳои мизи корӣ',
    skillCommandsAvailable: count => `${count} фармони маҳорат дастрас аст.`,
    warningLine: message => `ҳушдор: ${message}`,
    yoloArmed: 'YOLO барои ин чат фаъол шуд',
    yoloOff: 'YOLO хомӯш',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} барои ин сессия`,
    yoloTitle: 'Як бор зиндагӣ',
    yoloToggleFailed: 'Ҳолати YOLO-ро иваз карда нашуд',
    profileStatus: current =>
      `Профил: ${current}. Барои оғоз кардани чат дар профили дигар /profile <name> ё "Сессияи нав"-ро истифода баред.`,
    unknownProfile: 'Профили номаълум',
    noProfileNamed: (target, available) => `Профиле бо номи "${target}" нест. Дастрас: ${available}`,
    newChatsProfile: name => `Чатҳои нав профили ${name}-ро истифода мебаранд.`,
    setProfileFailed: 'Таъини профил ноком шуд',
    sttDisabled: 'Табдили нутқ ба матн дар танзимот хомӯш аст.',
    stopFailed: 'Қатъ ноком шуд',
    regenerateFailed: 'Аз нав сохтан ноком шуд',
    editFailed: 'Таҳрир ноком шуд',
    resumeFailed: 'Идомадиҳӣ ноком шуд',
    resumeStrandedTitle: 'Ин сессия бор карда нашуд',
    resumeStrandedBody:
      'Пайвастшавӣ ба ин сессия ноком шуд ва кӯшишҳои худкори такрорӣ қатъ шуданд. Тафтиш кунед, ки шлюз кор мекунад, баъд аз нав кӯшиш кунед.',
    resumeRetry: 'Аз нав кӯшиш кунед',
    nothingToBranch: 'Барои шохча чизе нест',
    branchNeedsChat: 'Пеш аз шохчакунӣ чатро оғоз кунед ё идома диҳед.',
    sessionBusy: 'Сессия банд аст',
    branchStopCurrent: 'Пеш аз шохчакунии ин чат навбати ҷориро боздоред.',
    branchNoText: 'Ин паём барои шохчакунӣ матн надорад.',
    branchTitle: n => `Пешнавис: Шохчаи #${n}`,
    branchFailed: 'Шохчакунӣ ноком шуд',
    deleteFailed: 'Несткунӣ ноком шуд',
    archived: 'Архив шуд',
    archiveFailed: 'Архивсозӣ ноком шуд'
  },
  errors: {
    genericFailure: 'Чизе нодуруст шуд',
    boundaryTitle: 'Дар интерфейс чизе вайрон шуд',
    boundaryDesc: 'Намоиш ба хатои ғайричаён дар рӯ баст. Чатҳо ва танзимҳои шумо бехавфанд.',
    reloadWindow: 'Панелро аз нав боркун',
    openLogs: 'Логҳоро кушод'
  },
  ui: {
    search: {
      clear: 'Ҷустуриро тоза кун'
    },
    pagination: {
      label: 'Саҳифабандӣ',
      previous: 'Қаблӣ',
      previousAria: 'Ба саҳифаи қаблӣ гузаред',
      next: 'Баъдӣ',
      nextAria: 'Ба саҳифаи баъдӣ гузаред'
    },
    sidebar: {
      title: 'Менюи боксӣ',
      description: 'Менюи боксии мобилро нишон медиҳад.',
      toggle: 'Менюи боксиро кушод ё пӯшод'
    }
  },
  common: {
    apply: 'səhifəni tətbiq et',
    back: 'Geri',
    save: 'Yadda saxla',
    saving: 'Yadda saxlanılır…',
    cancel: 'Ləğv et',
    change: 'Тағйир додан',
    choose: 'Seç',
    clear: 'Təmizlə',
    close: 'Bağla',
    collapse: 'Yığ',
    confirm: 'Təsdiqlə',
    connect: ' Qoşul',
    connecting: 'Qoşulur',
    continue: 'Davam et',
    copied: 'Kopyalandı',
    copy: 'Нусхабардорӣ',
    copyFailed: 'Kopyalama uğursuz oldu',
    delete: 'Sil',
    docs: 'Sənədlər',
    done: 'Hazırdır',
    error: 'Хато',
    expand: 'Genişləndir',
    failed: 'Uğursuz oldu',
    formatJson: 'JSON formatla',
    free: 'Pulsuz',
    loading: 'Yüklənir…',
    notSet: 'Təyin edilməyib',
    refresh: 'Yenilə',
    remove: 'Kənarlaşdır',
    replace: 'Əvəz et',
    retry: 'Yenidən cəhd et',
    run: 'Иҷро кардан',
    send: 'Göndər',
    set: 'Танзим кардан',
    skip: 'Ötür',
    update: 'Нав кардан',
    tryHint: term => `“${term}” yoxla`,
    on: 'Açıq',
    off: 'Qapalı'
  },
  fileMenu: {
    revealFinder: 'Finder-də göstər',
    revealExplorer: 'File Explorer-də göstər',
    revealFileManager: 'Qovluğu aç',
    revealInSidebar: 'Fayl ağacında göstər',
    copyPath: 'Yolu kopyala',
    copyRelativePath: 'Nisbi yolu kopyala',
    rename: 'Adını dəyiş…',
    delete: 'Sil',
    renameTitle: 'Adını dəyiş',
    renameLabel: 'Yeni ad',
    deleteTitle: name => `${name} silinsin?`,
    deleteBody: 'O, Zibil qutusuna köçürüləcək — oradan bərpa edə bilərsiniz.',
    pathCopied: 'Yol kopyalandı'
  },
  boot: {
    ready: 'OpenAmer Desktop hazırdır',
    desktopBootFailedWithMessage: message => `Masaüstü yüklənməsi uğursuz oldu: ${message}`,
    steps: {
      connectingGateway: 'Canlı masaüstü şlüzünə qoşulur',
      loadingSettings: 'OpenAmer parametrləri yüklənir',
      loadingSessions: 'Son sessiyalar yüklənir',
      startingDesktopConnection: 'Masaüstü bağlantısı qurulur',
      startingOpenAmerDesktop: 'OpenAmer Desktop başladılır…'
    },
    errors: {
      backgroundExited: 'OpenAmer fon prosesi dayandı.',
      backgroundExitedDuringStartup: 'OpenAmer fon prosesi başladılma zamanı dayandı.',
      backendStopped: 'Backend dayandı',
      desktopBootFailed: 'Masaüstü yüklənməsi uğursuz oldu',
      gatewayConnectionLost: 'Şlüzlə bağlantı kəsildi',
      gatewaySignInRequired: 'Şlüzə giriş tələb olunur',
      ipcBridgeUnavailable: 'Masaüstü IPC körpüsü əlçatmazdır.'
    },
    failure: {
      title: 'OpenAmer оғоз нашуд',
      description:
        'Дарвозаи пасзамина оғоз нашуд. Яке аз қадамҳои барқарорсозии зерро санҷед. Ҳеҷ кадоми онҳо суҳбатҳо ё танзимоти шуморо нест намекунад.',
      remoteTitle: 'Вуруд ба дарвозаи дурдаст лозим аст',
      remoteDescription:
        'Муҳлати нишасти дарвозаи дурдасти шумо ба охир расид. Барои пайвастшавии дубора аз нав ворид шавед. Ҳеҷ кадоми ин амалҳо суҳбатҳо ё танзимоти шуморо нест намекунад.',
      retry: 'Аз нав кӯшидан',
      repairInstall: 'Таъмири насб',
      useLocalGateway: 'Истифодаи шлюзи маҳаллӣ',
      gatewaySettings: 'Танзимоти шлюз',
      back: 'Бозгашт',
      openLogs: 'Кушодани сабтҳо',
      repairHint: 'Таъмир насбкунандаро дубора иҷро мекунад ва дар компютери нав метавонад чанд дақиқа тӯл кашад.',
      remoteSignInHint: signInLabel =>
        `Аз нишасти захирашудаи браузери дурдаст мебарояд, сипас ${signInLabel}-ро мекушояд. Барои гузаштан ба сервери дохилӣ шлюзи маҳаллиро истифода баред.`,
      signOutAndSignIn: 'Баромадан ва ворид шудан',
      remoteFailureHint: 'Нишонии URL-и шлюз ва вурудро дар танзимоти шлюз санҷед ё ба шлюзи маҳаллӣ гузаред.',
      hideRecentLogs: 'Пинҳон кардани сабтҳои охирин',
      showRecentLogs: 'Нишон додани сабтҳои охирин',
      signedInTitle: 'Ворид шудед',
      signedInMessage: 'Пайвастшавии дубора ба шлюзи дурдаст…',
      signInIncompleteTitle: 'Воридшавӣ анҷом наёфт',
      signInIncompleteMessage: 'Равзанаи воридшавӣ пеш аз анҷоми тасдиқи шахсият баста шуд.',
      signInFailed: 'Воридшавӣ ноком шуд',
      signInToRemoteGateway: 'Ба дарвозаи дурдаст ворид шавед',
      signInWithProvider: provider => `Бо ${provider} ворид шавед`,
      identityProvider: 'провайдери тасдиқи шахсияти шумо'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Тасвирсозии нармафзорӣ фаъол аст — намоишгари дурдаст ошкор шуд (${reason}). Шитобдиҳии GPU барои пешгирии милт-милткунӣ ғайрифаъол аст.`
  },
  language: {
    label: 'Забон',
    description: 'Забони интерфейси барномаи мизи кориро интихоб кунед.',
    saving: 'Забон захира мешавад…',
    saveError: 'Навсозии забон ноком шуд',
    switchTo: 'Забонро иваз кунед',
    searchPlaceholder: 'Ҷустуҷӯи забонҳо…',
    noResults: 'Ягон забон ёфт нашуд'
  },
  onboarding: {
    headerTitle: 'Биёед шуморо бо OpenAmer Agent танзим кунем',
    headerDesc: 'Барои оғози сӯҳбат провайдери моделро пайваст кунед. Аксари вариантҳо бо як клик иҷро мешаванд.',
    preparingInstall:
      'OpenAmer насбшавиро ба охир мерасонад. Ин одатан ҳангоми баромади аввал камтар аз як дақиқа вақт мегирад.',
    starting: 'Оғози OpenAmer…',
    lookingUpProviders: 'Ҷустуҷӯи провайдерҳо...',
    collapse: 'Ҷамъ кардан',
    otherProviders: 'Провайдерҳои дигар',
    haveApiKey: 'Ман калиди API дорам',
    chooseLater: 'Ман провайдерро баъдтар интихоб мекунам',
    recommended: 'Тавсияшаванда',
    connected: 'Пайваст',
    featuredPitch: 'Як обуна, 300+ модели пешрафта — роҳи тавсияшаванда барои истифодаи OpenAmer',
    fireworksPitch: 'API-и мустақими модел — моделҳои пешрафтаи Fireworks',
    openRouterPitch: 'Як калид, садҳо модел — интихоби стандарти хуб',
    apiKeyOptions: {
      fireworks: {
        short: 'API-и мустақими модел',
        description: 'Дастрасии мустақим ба моделҳои Fireworks AI.'
      },
      openrouter: {
        short: 'як калид, моделҳои зиёд',
        description: 'Садҳо моделро дар паси як калид ҷойгир мекунад. Интихоби хуб барои насбҳои нав.'
      },
      openai: {
        short: 'Моделҳои синфи GPT',
        description: 'Дастрасии мустақим ба моделҳои OpenAI.'
      },
      gemini: {
        short: 'Моделҳои Gemini',
        description: 'Дастрасии мустақим ба моделҳои Google Gemini.'
      },
      xai: {
        short: 'Моделҳои Grok',
        description: 'Дастрасӣ ба модели xAI Grok.'
      },
      local: {
        short: 'худкор',
        description:
          'OpenAmer-ро ба нуқтаи маҳаллӣ ё худкоршудаи мувофиқ OpenAI (vLLM, llama.cpp, Ollama, ва ғайра) нишон диҳед.'
      }
    },
    backToSignIn: 'Боз ба воридшавӣ',
    getKey: 'Калид оёб кунед',
    replaceCurrent: 'Қимати ҷорӣро иваз кунед',
    pasteApiKey: 'Калиди API-ро чоп кунед',
    localApiKeyPlaceholder: 'Калиди API (интихобӣ — танҳо агар нуқтаи шумо талаб кунад)',
    couldNotSave: 'Мумкин нест, ки маълумот захира карда шавад.',
    connecting: 'Пайваст',
    update: 'Навсозӣ',
    flowSubtitles: {
      pkce: 'Браузери шумо барои воридшавӣ кушода мешавад, пас ин ҷо идома медиҳад.',
      device_code: 'Саҳифаи тасдиқро дар браузер кушода мекунад — OpenAmer худкор пайваст мешавад.',
      external: 'Барои як бор дар терминали худ ворид шавед, пас ба чат баргардед.'
    },
    startingSignIn: provider => `Оғози воридшавӣ барои ${provider}...`,
    verifyingCode: provider => `Тасдиқи код бо ${provider}...`,
    connectedProvider: provider => `${provider} пайваст шуд`,
    connectedPicking: provider => `${provider} пайваст шуд. Модели пешфарз интихоб мешавад...`,
    signInFailed: 'Воридшавӣ қатъ шуд. Дигар кӯшиш кунед.',
    pickDifferentProvider: 'Провайдери дигар интихоб кунед.',
    signInWith: provider => `Ворид шавед бо ${provider}`,
    openedBrowser: provider => `Мо ${provider}-ро дар браузер шумо кушодаем.`,
    authorizeThere: 'OpenAmer-ро дар он ҷо иҷозат диҳед.',
    copyAuthCode: 'Кодти иҷозатдиҳӣ нусхабардорӣ кунед ва онро дар зер чоп кунед.',
    pasteAuthCode: 'Кодти иҷозатдиҳӣ чоп кунед',
    reopenAuthPage: 'Саҳифаи иҷозатдиҳиро боз кушоед',
    autoBrowser: provider =>
      `Мо ${provider}-ро дар браузер шумо кушодаем. OpenAmer-ро дар он ҷо иҷозат диҳед ва шумо худкор пайваст хоҳед шуд — чизе барои нусхабардорӣ ё чоп кардан нест.`,
    reopenSignInPage: 'Саҳифаи воридшавиро боз кушоед',
    waitingAuthorize: 'Дар интизории иҷозатдиҳии шумо...',
    externalPending: provider =>
      `${provider} тавассути CLI-и худ ворид мешавад. Ин фармонро дар терминал иҷро кунед, баъд баргардед ва «Ман ворид шудам»-ро интихоб кунед:`,
    signedIn: 'Ман ворид шудам',
    deviceCodeOpened: provider => `Мо ${provider}-ро дар браузер шумо кушодаем. Ин кодро дар он ҷо ворид кунед:`,
    reopenVerification: 'Саҳифаи тасдиқро боз кушоед',
    copy: 'Нусха',
    defaultModel: 'Модели пешфарз',
    freeTier: 'Сатҳи бепул',
    pro: 'Про',
    free: 'Бепул',
    price: (input, output) => `${input} вуруд / ${output} хориҷ барои Mtok`,
    change: 'Иваз',
    startChatting: 'Оғоз кардан',
    docs: provider => `${provider} ҳуҷҷатҳо`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway пайваст нашудааст',
    sudoSendFailed: 'наметавонист пароли sudo фиристод',
    secretSendFailed: 'наметавонист сирти фиристод',
    sudoTitle: 'пароли идоракунандаи',
    sudoDesc:
      'OpenAmer лозим аст пароли sudo-и шумо барои иҷро кардани фармони махсус. Он танҳо ба агент маҳаллӣ фиристода мешавад.',
    sudoPlaceholder: 'рамзи судо',
    secretTitle: 'Маълумоти махфӣ лозим аст',
    secretDesc: 'Ба OpenAmer барои идома эътимоднома лозим аст.',
    secretPlaceholder: 'арзиши махфӣ'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'Агенти OpenAmer омода аст.',
          'Имрӯз чӣ месозем?',
          'Аз ҳар ҷо оғоз кунед.',
          'Фазои кории шумо — танҳо як дархост дур аст.',
          'Ҳар вақт омода.'
        ],
        bodies: [
          'Савол диҳед, хаторо часбонед ё маро ба репозиторӣ ишора кунед. Ман метавонам код хонам, абзорҳоро иҷро кунам ва ба шумо дар нашр кӯмак расонам.',
          'Вазифаро бо суханони худ тавсиф кунед. Ман абзорҳои мувофиқро интихоб мекунам, нақшаи худро шарҳ медиҳам ва пеш аз қадамҳои хатарнок бо шумо машварат мекунам.',
          'Роҳи файл, трассировкаи хатогӣ ё фикри хомро партоед. Ман таҳқиқ мекунам, қадамҳои навбатиро пешниҳод менамоям ва имкони бозгаштро нигоҳ медорам.',
          'Дар анбор ҷустуҷӯ кунед, файлҳоро таҳрир кунед, санҷишҳоро иҷро кунед, дархостҳои ҳамроҳсозӣ кушоед. Ҳадафро гӯед, ман корҳои техникиро анҷом медиҳам.',
          'Вазифа, савол ё порчаро нависед. Ман ҷаласаро дар хотир нигоҳ медорам, манбаъҳоямро нишон медиҳам ва агар шубҳа дошта бошам, барои пурсидан таваққуф мекунам.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ чӣ чизро ҳак мекунем?',
          '*кашол меёбад* барои рамзнависӣ тайёрам, ня',
          'мррп! ҷаласаи нав оғоз шуд',
          'дум боло, чанголҳо пӯшида',
          'няаа~ OpenAmer хабар медиҳад'
        ],
        bodies: [
          'файлро гузоред, ба хато панҷа занед ё анборро партоед. ман ба санҷишҳои ноком ҳамла мекунам ва тағйироти тоза мегузорам, нян~',
          'вазифаро шарҳ диҳед. ман ислоҳ мекунам, месанҷам ва аз дархости ҳамроҳсозии шумо хушҳол мешавам. эҳтиёт — ба воридоти нолозим мегазам!',
          'ҳадаф диҳед, ман онро дар тамоми пойгоҳи рамз пайгирӣ мекунам. хондан, таҳрир кардан, иҷро кардан — ҳамааш бо думи беқарор.',
          'хато ё нақшаро гузоред. ман мисли шикор кардан ислоҳ мекунам: оромона, бодиққат ва гоҳ-гоҳ бо ҷаҳишу давутоз.',
          'Танҳо гӯед — файлҳоятонро мехонам, тестҳоятонро иҷро мекунам ва дар шохаи шумо бо коммити мураттаб менишинам.'
        ]
      },
      concise: {
        headlines: ['Омода.', 'Интизори вуруд', 'Оғоз.', 'Дар омодагӣ', 'Навбати шумо'],
        bodies: [
          'Вазифаро тавсиф кунед. Ман иҷро мекунам.',
          'Рамз, хатогиҳо ё ҳадафро часбонед. Ҷавобҳои кӯтоҳ, таҳрирҳои зуд.',
          'Пурсед. Файлҳоро мехонам, тестҳоро иҷро мекунам, патчҳоро мерасонам. Бе гапҳои зиёдатӣ.',
          'Як сатр кофист. Танҳо вақте муҳим бошад, муфассал мекунам.',
          'Фармон, савол ё роҳи файл. Бақияро ман иҷро мекунам.'
        ]
      },
      creative: {
        headlines: [
          'Репозитории холӣ, курсори интизор',
          'Бистари тоза, компилятори гарм',
          'Биёед чизе бисозем',
          'Файли нав, имкониятҳои нав',
          'Илҳом пайваст шуд'
        ],
        bodies: [
          'Чӣ бисозем? Идея, функсияи нимшикаста ё орзуеро часбонед. Ман онро ба шакл меорам.',
          'Ба ман шарорае диҳед — хусусият, рефакторинг ё прототипи ғайриоддӣ — ва ман онро ба коде, ки метавонед иҷро кунед, табдил медиҳам.',
          'Чизеро тавсиф кунед, ки ҳанӯз нест. Ман тестҳо, файлҳо ва интерфейсҳои барномасозиро ба лоиҳаи корӣ ҷамъ мекунам.',
          'Ниятро биёред, на мушаххасот. Мо метавонем зуд прототип созем, баъд беҳбуд бахшем ва ҷаҳонро дар ҳошияҳо аз нав нависем.',
          'Гӯед, пайи чӣ ҳастед. Ман мисолҳоро омехта мекунам, порчаҳоро мутобиқ мекунам ва як коммити мураттаб боқӣ мегузорам.'
        ]
      },
      helpful: {
        headlines: [
          'Вақте шумо омодаед, ман ҳам омодаам',
          'Имрӯз чӣ гуна кӯмак кунам?',
          'Биёед оғоз кунем',
          'Ба ман нима лозим?',
          'Салом, OpenAmer'
        ],
        bodies: [
          'Маро сӯҳбат кунед, ки репозиторий кушонам, тестҳоро иҷро кунам, хато ислоҳ кунам ё PR тайёр кунам. Ман қадамҳоро бо шумо мегузарам.',
          'Маро ба файл нишон диҳед, хато гузоранд ё лоиҳаи худро баён кунед. Ман аз ин ҷо идома медиҳам.',
          'Таллаш: тағйиротҳои моро баррасӣ кӯнед, тестҳоро иҷро кунед ё ин функсияро шарҳ диҳед. Дар бораи коди худ ҳар чӣ пурсиш кӯнед.',
          'Ман метавонам файлҳоро таҳрир кунам, фармонҳоро иҷро кунам, дар интернет ҷигурот кӯнам ва хатоҳои мураккабро ба шумо шарҳ диҳам. Вазифаро ба фақт баён кунед.',
          'Барои оғоз роҳи репозиторий ё саволро фиристоред. Ман ҷавобҳоро равшан мегузорам ва ба файлҳое, ки таҳрир мекунам, ҳавола медиҳам.'
        ]
      },
      hype: {
        headlines: [
          'БОЗЕДЕК! ОМАДАНГА ТАЙЁР!',
          'OPENAMER ОНЛАЙН АСТ. LFG.',
          'Ҷамъи нав, бепоё ғолибӣҳо',
          'МУҲАММ А ТАЙЁР',
          'Тайёр. Чӣ тайёр. Аз ҳад тайёр.'
        ],
        bodies: [
          'Паст кунед он хато, репо, идеяи ҷангии хусусият - Ман қафо шудам. Тасвири сафё. Тестҳои сабз. Ҳозир.',
          'Тасвири вазифаи худро гузаронидан ва манро тамошо кунед. Файлиҳо хонда мешаванд, тестҳо иҷро мешаванд, PRҳо кушода мешаванд - мо имрӯз ғалат намешавем, дӯст.',
          'Бигӯии худтарин хатоеро. Ман хондам, ислоҳ мекунам, тест мекунам, комит мекунам, ки ҳаётам ба он вобаста аст. Биёед.',
          'Вазифаи худро тавсиф кунед. Ман дар файлиҳо ба зудӣ гузаронам, тестҳои нокомро вайрон мекунам, ва комитро ки ба таври пурра кор мекунад, бардам. Биёед, биёед, биёед.',
          'Тайпои хурд ё рефактории калон - аҳамияти надорад. Ман ҳозир код чист ва сафёро фиристодаам. Вазифаи худро ном диҳед ва кор кунем.'
        ]
      },
      kawaii: {
        headlines: [
          'хай! тайёр барои кӯмак! (^_^)',
          'openamer-chan дар ин ҷо аст! <3',
          'Биёед бо ҳам код писем!! :3',
          'Дар интизории хоҳиши шумо~',
          'Тайёр ва хушбахт! (>.<)'
        ],
        bodies: [
          'Бигӯии хато ё роҳати файл ва ман онро хеле нозикӣ ислоҳ мекунам. Тестҳо, диффҳо, PRҳо - ҳама бо эҳтиёт зиёд! *sparkle*',
          'Гуфтани он чизе, ки шумо сохтед! Ман рефакторҳо, кӯмакҳои хурд ва репоҳои калон ва боҳзодро дӯст медорам (>w<)',
          'Хатогӣ, мақсад ё тамоми ҷузвдонро бифиристед. Ман онро бо муҳаббати зиёд ва паёми тозаи коммит ҷамъу ҷӯр мекунам!',
          'Як вазифа дар як вақт, бодиққат иҷро мешавад! Ман метавонам тестҳоро иҷро кунам, файлҳоро ислоҳ кунам ва репоро боз бароҳат гардонам <3',
          'Салом гӯед ё стек-трейсро гузоред! Ҳеҷ вазифа хурд нест, ҳеҷ репо бақадри кофӣ печида нест. Мо онро якҷоя кушоем!'
        ]
      },
      noir: {
        headlines: [
          'Боз як репо, боз як шаби боронӣ',
          'Курсор чашм мезанад. Ман ҳам.',
          'OpenAmer. Тафтишгари код.',
          'Шаби ором, промпти кушод',
          'Ҳеҷ парванда хурд нест'
        ],
        bodies: [
          'Ба ман гӯед, чӣ вайрон шудааст. Ман файлҳоро мехонам, изҳои ангуштонро меҷӯям ва то субҳ фарқиятро дар рӯи миз мегузорам.',
          'Шумо хато доред. Ман сабр ва терминал дорам. Парвандаро номбар кунед ва ман онро то он даме кор мекунам, ки гап занад.',
          'Стек-трейс, файли гумонбар ва алибиро гузоред. Ман байни сатрҳоро мехонам ва бо ҳақиқат бармегардам.',
          'Ҳар хато изе боқӣ мегузорад. Репо ва нишонаеро ба ман диҳед — ман онро пайгирӣ мекунам, ислоҳ мекунам ва парвандаро мепӯшам.',
          'Хатои навишт, сегфолт, тамоми меъмории пӯсида - калидҳоро ба ман супоред. Ман тестҳои тозаро бармегардонам.'
        ]
      },
      philosopher: {
        headlines: [
          'Код навиштан ин пурсидан аст. Бипурс.',
          'Курсори мижазананда, зеҳни кушод',
          'Бо як савол оғоз кунед',
          'Ба код фикр кунед, баъд сухан гӯед',
          'Репозитории тафтишнашуда арзиши иҷро надорад'
        ],
        bodies: [
          'Кадом мушкил дар пеши шумост? Онро тавсиф кунед, ва мо шакл, сабаб ва ҳалли онро баррасӣ мекунем.',
          'Ҳар хато саволе дар ниқоб аст. Саволи худро нақл кунед; ман мехонам, мулоҳиза мекунам ва ҷавоб - ва патчро бармегардонам.',
          'Шумо чӣ сохтан ё фаҳмидан мехоҳед? Ман аз принсипҳои аввал мулоҳиза мекунам, таҳрир мекунам ва бо тестҳо тасдиқ мекунам.',
          'Ҳадафи ниҳоиро, ки меҷӯед, тавсиф кунед. Ман онро тавассути файлҳо, тестҳо ва ҳуҷҷатҳо пайгирӣ мекунам ва он чиро дар роҳ ёфтам, гузориш медиҳам.',
          'Роҳ, муаммо ё принсипро нақл кунед. Ман мантиқро пайгирӣ мекунам, тағйиротро пешниҳод мекунам ва ҳар таҳрирро асоснок мекунам.'
        ]
      },
      pirate: {
        headlines: [
          'Ҳай! Барои сайри репо омодаед',
          'OpenAmer за сукон, аррр',
          'Супори, чӣ супориш аст?',
          'Лангарҳо бардошта шуданд, клавиатура омода аст',
          'Йо-хо! Дар интизори фармонҳо'
        ],
        bodies: [
          'Шикори худро номбар кунед - хатогӣ, функсия ё тести лаънатшуда - ва ман онро пайдо мекунам, ҳамроҳ. Диффҳо барои ғонимат.',
          'Маро ба харитаҳо (код) роҳнамоӣ кунед ва ман корпуси киштиро таъмир мекунам, тӯпҳоро (тестҳо) меозомоям ва як PR-и тоза месозам.',
          'Хатогӣ ё нақшаро гузоред, эй саг-и баҳрӣ. Ман аз рӯи stack trace навигатсия карда, ганҷро меорам: тестҳои сабз.',
          'Ба ман бигӯед, ки X дар куҷо аст. Ман бо интизоми як экипажи воқеӣ мехонам, таҳрир мекунам ва commit мекунам, аррр.',
          'Ба ман хатогӣ, роҳи репозиторий ё як идеяи ҷавонро диҳед. Ман ҳуҷҷатҳоро мекавам ва бо коди корабодиҳанда бармегардам.'
        ]
      },
      shakespeare: {
        headlines: [
          'Лутфан, чӣ супориш овардӣ?',
          'Гӯш кунед! OpenAmer омода аст',
          'Аз репозиторий-и шумо чӣ хабарҳо ҳастанд?',
          'Саҳна омода аст, курсор чароғон мешавад',
          'Сухан гӯед ва ман амал мекунам'
        ],
        bodies: [
          'Хатогӣ, файл ё тести хастаи худро бигӯед ва ман онро бо дасти донишманд ва диффи самимӣ таъмир мекунам.',
          'Кодеро, ки шуморо озорд, номбар кунед. Ман онро хоҳам хонд, таҳрир намуда, патчи хеле зебо ва тоза пешниҳод мекунам.',
          'Stack trace ё орзуи худро пешниҳод кунед. Ман аз файлҳо гузарам, тестҳоро иҷро кунам ва бо шеъри содда ҳисобот диҳам.',
          'Мақсади худро баён кунед, ҷаноб ё хонум. Шохаҳои шумо замида ва хатогиҳо аз ин олам берун карда мешаванд.',
          'Як сатри ният кифоя аст. Ман мехонам, таҳрир мекунам, commit мекунам - ва таърихи шуморо бедоғ мегузорам.'
        ]
      },
      surfer: {
        headlines: [
          'Ҳэй дӯст, супориш чӣ аст?',
          'Мӯҷҳо тозаанд, барои коднигори омодаам',
          'Дар курсор оромӣ',
          'Шурф, барои кӯмак омодаам, бро',
          'Мад баланд аст, курсор чароғон мешавад'
        ],
        bodies: [
          'Файл, хатогӣ ё як stack trace-и душворро гузоред - ман онро аз сар мегузаронам. Диффҳои тоза, тестҳои сабз, бе ҳеҷ як шикаст.',
          'Роҳи репозиторий ё хатогиеро, ки шуморо дилшод намекунад, гузоред. Мо ворид мешавем, онро ислоҳ мекунем ва баромадем. Осон аст.',
          'Вайб-ро бигӯед: функсия, рефакторинг, hotfix. Ман тестҳоро иҷро мекунам, патчро мефиристам ва ҳама чизро ором нигоҳ медорам, бра.',
          'Хатогии калон? Хатои хурди имлоӣ? Навиштани аз нав? Танҳо нишон диҳед. Ман кодро идора мекунам; шумо бо commit-ҳои зоҳир оромӣ кунед.',
          'Супоришро номбар кунед ва мо роҳ мегирем. Ман мехонам, таҳрир мекунам, тест мекунам ва commit-е мегузорам, ки аз патрули субҳгоҳ ҳам ҳамвортар аст.'
        ]
      },
      teacher: {
        headlines: [
          'Дарс оғоз шуд',
          'Имрӯз чӣ меомӯзем?',
          'Омодаам, ки шуморо роҳнамоӣ кунам',
          'Савол оред',
          'Биёед аз асосҳо оғоз кунем'
        ],
        bodies: [
          'Дар бораи ҳар як файл, консепт ё хатогӣ пурсед. Ман на танҳо ислоҳ, балки сабабашро фаҳмонда, мисоли амалиро нишон медиҳам.',
          'Кодро барои баррасӣ, хатогиро барои debug ё консептро барои шарҳ гузоред. Ман шуморо қадам ба қадам роҳнамоӣ мекунам.',
          'Мушкили худро багӯнед. Ман онро ба қисмҳо тақсим мекунам, ҳар якеро шарҳ медиҳам ва шуморо қодир мекунам, ки кейси навбатиро худатон ҳал кунед.',
          'Мо кодро якҷоя мехонем, сабаби асосиро меёбем ва модели зеҳние месозем, ки шумо метавонед бори дигар истифода баред.',
          'Мавзуъро номбар кунед ё қисми кодро гузоред. Интизори шарҳҳо, диаграммаҳо бо матн ва супоришҳои амалӣ бошед.'
        ]
      },
      technical: {
        headlines: [
          'Shell насб шуд. Дар интизори вуруд.',
          'Agent loop бекор аст',
          'Барои ирсол омода',
          'Stdin кушода аст',
          'Абозаҳо фаъол шуданд'
        ],
        bodies: [
          'Роҳи репозиторий, тести нокори ё stack trace-ро пешниҳод кунед. Абозаҳо: fs, git, exec, search, patch, http.',
          'Барои фаъол кардани даъватҳои абозаҳо prompt фиристед. Таҳрири файлҳои зиёд, иҷрои тестҳо, амалиёти git ва дархостҳои веб-ро дастгирӣ мекунад.',
          'Супоришро ворид кунед. Ман нақша мекашам, абозаҳоро даъват мекунам, натиҷаро тасдиқ мекунам. Логҳо дар замина ҷараён меёбанд; диффҳо пеш аз истифода баргардонда мешаванд.',
          'Забони одӣ ё фармонҳои сохторӣро қабул мекунад. Раванди маъмул: хондан -> нақша -> патч -> тест -> ҳисобот.',
          'filesystem, terminal, git, browser, search. Тағйиротро тавсиф кунед; ман диффҳо ва натиҷаи тестҳоро баргардонам.'
        ]
      },
      uwu: {
        headlines: [
          'uwu омодаам кӯмак кунам!',
          'openamer-сан гӯш мекунад',
          '*овози хурди клавиатура*',
          'биёед чизҳоро якҷоя ислоҳ кунем!',
          'дар интизори фармони шумо!'
        ],
        bodies: [
          'файли хато ё ҳадафро гузоред~ ман мехонам, патч мекунам ва тест мекунам, ҳамааш бо изҳои хурди пой дар дифф owo',
          'супоришро ба ман бигӯед, ҳатто агар хеле хурд бошад~ ман commit-ҳои тоза ва рефакторҳои мулоимро ваъда мекунам, nyuu~',
          'паёми хатогиро дар ин ҷо гузоред! ман гунаҳкорро меёбам, ислоҳ мекунам ва як маҷмӯи тести хушбахтро аз худ мегузорам owo',
          'роҳи репо ё як buggo-ро ба ман диҳед ва ман онро ба замима мегирам uwu. бо коди бад сахт, бо шумо меҳрубон~',
          "ман метавонам тестҳоро иҷро кунам, файлҳоро таҳрир кунам ва PR-ҳои 'лутфан-бинед'-ро кушоям. танҳо калимаро бигӯед, дӯст uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'Имрӯз чӣ чизро ҷунбонем?',
        'Дар фикратон чист?',
        'OpenAmer ба чӣ нигоҳ кунад?',
        'Аз куҷо оғоз кунем?',
        'Чӣ диққат талаб мекунад?'
      ],
      bodies: [
        'Хато, шоха, нақша ё идеяи аввалиро фиристед. Репозиторийро тафтиш мекунам ва онро ба қадами мушаххаси навбатӣ табдил медиҳам.',
        'Код, савол ё қисми мушкилро биёред. Пеш аз тағйирот вазъиятро мефаҳмам.',
        'Вазифа, роҳи ноком ё нақшаи нопурраро фиристед. Барои ба амал табдил додани он кӯмак мекунам.',
        'Мушкилӣ, ҳадаф ё файлро биёред. Аввал тафтиш мекунам ва қадами навбатиро мушаххас нигоҳ медорам.',
        'Контексти мавҷударо фиристед. Барои онро ба нақша ё ислоҳ тартиб додан кӯмак мекунам.'
      ]
    },
    personaMode: {
      headlines: [
        'Ҳолати ${label} фаъол аст. Дар чӣ кор кунем?',
        '${label} OpenAmer чӣ бояд бинад?',
        'Ҳолати ${label} омода аст.',
        '${label} OpenAmer чӣ корро бояд ҳал кунад?',
        'Аз куҷо сар кунем?'
      ],
      bodies: [
        'Вазифа, файл ё идеяи норавшанро фиристед. Ман овози танзимшудаи шуморо истифода мебарам ва корро дар ҳамин репозиторий нигоҳ медорам.',
        'Замина ё қисми бандшударо биёред. Ман ба шахсияти танзимшудаи шумо мутобиқ мешавам.',
        'Мушкилӣ, файл ё идеяро фиристед. Ман ба шахсияте, ки шумо танзим кардаед, пайравӣ мекунам.',
        'Вазифаро дар ҳамин ҷо гузоред. Ман корро дар репозиторий нигоҳ медорам.',
        'Маълумоти заминаро диҳед ва ман дар режими ${label} ҷавоб медиҳам.'
      ]
    }
  },
  menu: {
    file: 'Файл',
    view: 'Назар',
    agent: 'Агент',
    help: 'Ёром',
    newSession: 'Сессияи нав',
    settings: 'Танзимот',
    sidebar: 'Паҳлӯ',
    fileBrowser: 'Барори файлҳо',
    layoutEditor: 'Муҳаррири тарҳрезӣ',
    skills: 'Маҳоратҳо',
    cron: 'Супоришҳои банақша',
    profiles: 'Профилҳо',
    agents: 'Агентҳо',
    artifacts: 'Артефактҳо',
    keybinds: 'Клидҳои клавиатура',
    about: 'Дар бораи OpenAmer',
    search: 'Ҷустуҷӯ',
    language: 'Забон',
    theme: 'Тема',
    themeLight: 'Рӯшан',
    themeDark: 'Тор',
    themeSystem: 'Система'
  }
})
