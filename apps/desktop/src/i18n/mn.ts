import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// mn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const mn = defineLocale({
  boot: {
    failure: {
      signInIncompleteTitle: 'Нэвтрэлт дуусаагүй',
      signInIncompleteMessage: 'Нэвтрэх цонх баталгаажуулалт дуусахаас өмнө хаагдлаа.',
      signInFailed: 'Нэвтрэлт амжилтгүй',
      signInToRemoteGateway: 'Алсын шлюз руу нэвтрэх',
      identityProvider: 'таны таних үйлчилгээ үзүүлэгч',
      title: 'OpenAmer эхлэхгүй боллоо',
      description:
        'Арын шлюз ажиллаагүй байна. Доорх сэргээх аргаас нэгийг оролдоно. Эдгээр үйлдэл яриа эсвэл тохиргоо таныг устгахгүй.',
      remoteTitle: 'Аль холбооны шлюз руу нэвтэрэх шаардлагатай',
      remoteDescription:
        'Аль холбооны шлюз сессийн хугацаа дуусаж болно. Холбогдохын тулд дахин нэвтэрнэ. Эдгээр үйлдэл яриа эсвэл тохиргоо таныг устгахгүй.',
      retry: 'Дахин оролдох',
      repairInstall: 'Суулгалтыг заслах',
      useLocalGateway: 'Орон шлюз ашиглах',
      gatewaySettings: 'Шлюзийн тохиргоо',
      back: 'Буцах',
      openLogs: 'Бүртгэлүүдийг нээх',
      repairHint: 'Засвар нь суулгалтыг дахин ажиллуулж, шинэ машин дээр хэдэн минут болж болно.',
      signOutAndSignIn: 'Гарах, дахин нэвтэрэх',
      remoteFailureHint: 'Шлюзийн тохиргоонд шлюзийн URL болон нэвтэрэлтийг шалгах эсвэл орон шлюз руу шилжинэ.',
      hideRecentLogs: 'Сүүлийн бүртгэлүүдийг нуух',
      showRecentLogs: 'Сүүлийн бүртгэлүүдийг харуулах',
      signedInTitle: 'Нэвтэрсэн',
      signedInMessage: 'Аль холбооны шлюзтэй дахин холбогдож байна…',
      remoteSignInHint: signInLabel =>
        `Хадгалагдсан холбоос браузер сессийг гаргаж, ${signInLabel}-г нээх. Орон нутгийн гейтийг ашиглан нэгдсэн бэкенд рүү шилжүүлнэ үү.`,
      signInWithProvider: provider => `${provider}-аар нэвтрэх`
    },
    ready: 'OpenAmer Десктэп дарагт байг',
    steps: {
      connectingGateway: 'Лайв десктэп гейтивнэ',
      loadingSettings: 'OpenAmer сэтгэцээний сэтгэцээг хадгалт байг',
      loadingSessions: 'Нуурхан сэтгэцээний сэтгэцээг хадгалт байг',
      startingDesktopConnection: 'Десктэп хандал байг',
      startingOpenAmerDesktop: 'OpenAmer Десктэп байг…'
    },
    errors: {
      backgroundExited: 'OpenAmer дарагт хадгалт процесс туслах.',
      backgroundExitedDuringStartup: 'OpenAmer дарагт хадгалт процесс туслах дарагт',
      backendStopped: 'Бэкенд туслах',
      desktopBootFailed: 'Десктэп туслах зорилготголд хайгдэг',
      gatewayConnectionLost: 'Шлюзтэй холбоо тасарсан',
      gatewaySignInRequired: 'Шлюз руу нэвтэрэх шаардлагатай',
      ipcBridgeUnavailable: 'Desktop IPC холбоос ашиглах боломжгүй байна.'
    },
    desktopBootFailedWithMessage: message => `Десктоп эхлүүлэх амжилтгүй: ${message}`
  },
  notifications: {
    region: 'Мэдэгдлүүд',
    hide: 'Нуух',
    show: 'Харуулах',
    clearAll: 'Бүгдийг арилгах',
    dismiss: 'Мэдэгдлийг хаах',
    details: 'Дэлгэрэнгүй',
    copyDetail: 'Дэлгэрэнгүйг хуулах',
    copyDetailFailed: 'Мэдэгдлийн дэлгэрэнгүйг хуулж чадсангүй',
    backendOutOfDateTitle: 'Бэкэнд хуучирсан',
    backendOutOfDateMessage:
      'Таны OpenAmer бэкэнд энэ десктоп хувилбараас хуучин тул зөв ажиллахгүй байж магадгүй. Илүү тааруулахын тулд шинэчилнэ үү.',
    installMethodUnsupportedTitle: 'Дэмжигдэхгүй суулгах арга',
    updateOpenAmer: 'OpenAmer-ийг шинэчлэх',
    updateReadyTitle: 'Шинэчлэлт бэлэн',
    seeWhatsNew: 'Юу шинэ болсныг харах',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-д ELEVENLABS_API_KEY шаардлагатай.',
      elevenLabsRejectedKey: 'ElevenLabs API түлхүүрийг татгалзлаа (401).',
      gatewayAuthFailed: 'Шлюзийн баталгаажуулалт амжилтгүй — API_SERVER_KEY-ээ шалгана уу.',
      methodNotAllowed:
        'Десктоп бэкэнд тухайн хүсэлтийг татгалзлаа (405 Method Not Allowed). OpenAmer Desktop-ийг дахин эхлүүлээд үзнэ үү.',
      microphonePermission: 'Микрофоны зөвшөөрөл татгалзсан.',
      openaiRejectedApiKey: 'OpenAI API түлхүүрийг татгалзлаа.',
      openaiTtsNeedsKey: 'OpenAI TTS-д VOICE_TOOLS_OPENAI_KEY эсвэл OPENAI_API_KEY шаардлагатай.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API түлхүүрийг татгалзалаа (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Ярианы горим ашиглахын тулд яриаг текст болгохыг тохируулна уу.',
      couldNotStartSession: 'Дуут сессийг эхлүүлж чадсангүй',
      microphoneAccessDenied: 'Микрофон руу хандах эрх татгалзсан.',
      microphoneConstraintsUnsupported: 'Энэ төхөөрөмж микрофоны хязгаарлалтыг дэмжихгүй.',
      microphoneFailed: 'Микрофоны алдаа',
      microphoneInUse: 'Микрофоныг өөр апп ашиглаж байна.',
      microphonePermissionDenied: 'Микрофоны зөвшөөрөл татгалзсан.',
      microphoneStartFailed: 'Микрофоны бичлэг эхлүүлж чадсангүй.',
      microphoneUnsupported: 'Энэ ажиллах орчин микрофоны бичлэг дэмжихгүй.',
      noMicrophone: 'Микрофон олдсонгүй.',
      noSpeechDetected: 'Яриа илрээгүй',
      playbackFailed: 'Дуу тоглуулалт амжилтгүй',
      recordingFailed: 'Дуу бичлэг амжилтгүй',
      transcriptionFailed: 'Дууны транскрипц амжилтгүй',
      transcriptionUnavailable: 'Цөмдөлбөлдөөгэн хурилсан нь хариултгүй болсон.',
      tryRecordingAgain: 'Тэмдэггэнд тэмдэглэх.',
      unavailable: 'Цөмдөлбөлдөөгэн хурилсан байхгүй.'
    },
    native: {
      approvalTitle: 'Гаралтайг хариултгүй.',
      approveAction: 'Гараа хариулт.',
      rejectAction: 'Хаацав.',
      inputTitle: 'Хурилсан гараа хариултгүй.',
      inputBody: 'OpenAmer тэнд тэмдэгт хариултгүй.',
      turnDoneTitle: 'OpenAmer гэрлэж.',
      turnDoneBody: 'Хариултагун болсон.',
      turnErrorTitle: 'Тэрбэрлэх.',
      backgroundDoneTitle: 'Таслалт гэрлэж.',
      backgroundFailedTitle: 'Таслалт гэрлэж эхлэх.',
      creditsTitle: 'Буудалалт'
    },
    more: count => `${count} нэмэлт ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} шинэ өөрчлөлт${count === 1 ? '' : 's'} боломжтой.`
  },
  keybinds: {
    actions: {
      'view.showTerminal': 'Терминалыг сэлгэх',
      'view.newTerminal': 'Шинэ терминал',
      'view.nextTerminal': 'Дараагийн терминал',
      'view.prevTerminal': 'Өмнөх терминал',
      'view.closeTerminal': 'Терминал хаах',
      'view.terminalSelection': 'Терминалын сонголтыг композер руу илгээх',
      'view.closeTab': 'Таб хаах',
      'view.reopenTab': 'Хаагдсан табыг дахин нээх',
      'view.flipPanes': 'Хажуугийн самбарын талыг солих',
      'appearance.toggleMode': 'Гэрэл / харанхуй горим сэлгэх',
      'profile.default': 'Өгөгдмөл профайл руу шилжих',
      'profile.switch.1': '1-р профайл руу шилжих',
      'profile.switch.2': '2-р профайл руу шилжих',
      'profile.switch.3': '3-р профайл руу шилжих',
      'profile.switch.4': '4-р профайл руу шилжих',
      'profile.switch.5': '5-р профайл руу шилжих',
      'profile.switch.6': '6-р профайл руу шилжих',
      'profile.switch.7': '7-р профайл руу шилжих',
      'profile.switch.8': '8-р профайл руу шилжих',
      'profile.switch.9': '9-р профайл руу шилжих',
      'profile.switch.10': '10-р профайл руу шилжих',
      'profile.switch.11': '11-р профайл руу шилжих',
      'profile.switch.12': '12-р профайл руу шилжих',
      'profile.switch.13': '13-р профайл руу шилжих',
      'profile.switch.14': '14-р профайл руу шилжих',
      'profile.switch.15': '15-р профайл руу шилжих',
      'profile.switch.16': '16-р профайл руу шилжих',
      'profile.switch.17': '17-р профайл руу шилжих',
      'profile.switch.18': '18-р профайл руу шилжих',
      'profile.next': 'Дараагийн профайл',
      'profile.prev': 'Өмнөх профайл',
      'profile.toggleAll': 'Бүх профайлын харагдацыг сэлгэх',
      'profile.create': 'Профайл үүсгэх',
      'composer.send': 'Мессеж илгээх',
      'composer.newline': 'Шинэ мөр оруулах',
      'composer.steer': 'Ажиллаж буй ээлжийг чиглүүлэх',
      'composer.queue': 'Мессежийг дараалалд оруулах',
      'composer.sendQueued': 'Дараалалд буй дараагийн ээлжийг илгээх',
      'composer.mention': 'Файл, хавтас, URL-уудыг дурдах',
      'composer.slash': 'Налуу зураасны командын палитр',
      'keybinds.openPanel': 'Гарын товчлолуудыг нээх',
      'nav.commandPalette': 'Командын палитрыг нээх',
      'nav.commandCenter': 'Командын төвийг нээх',
      'nav.settings': 'Тохиргоог нээх',
      'nav.profiles': 'Профайлуудыг нээх',
      'nav.skills': 'Ур чадваруудыг нээх',
      'nav.messaging': 'Мессежийг нээх',
      'nav.artifacts': 'Артефактуудыг нээх',
      'nav.cron': 'Хуваарьт ажлуудыг нээх',
      'nav.agents': 'Агентуудыг нээх',
      'session.new': 'Шинэ сесс',
      'session.newTab': 'Шинэ сессийн таб',
      'session.newWindow': 'Шинэ цонх',
      'session.next': 'Дараагийн сесс',
      'session.prev': 'Өмнөх сесс',
      'session.slot.1': 'Саяхны 1-р сесс рүү шилжих',
      'session.slot.2': 'Саяхны 2-р сесс рүү шилжих',
      'session.slot.3': 'Саяхны 3-р сесс рүү шилжих',
      'session.slot.4': 'Саяхны 4-р сесс рүү шилжих',
      'session.slot.5': 'Саяхны 5-р сесс рүү шилжих',
      'session.slot.6': 'Саяхны 6-р сесс рүү шилжих',
      'session.slot.7': 'Саяхны 7-р сесс рүү шилжих',
      'session.slot.8': 'Саяхны 8-р сесс рүү шилжих',
      'session.slot.9': 'Саяхны 9-р сесс рүү шилжих',
      'session.focusSearch': 'Сессүүдийг хайх',
      'session.togglePin': 'Одоогийн сессийг бэхлэх / бэхлэлтийг арилгах',
      'workspace.newWorktree': 'Шинэ ажлын мод',
      'composer.focus': 'Бичих хэсэгт анхаарлаа хандуулах',
      'composer.modelPicker': 'Загварын сонгогчийг нээх',
      'composer.voice': 'Дуут яриа эхлүүлэх / зогсоох',
      'view.toggleSidebar': 'Сессийн хажуу самбарыг сэлгэх',
      'view.toggleRightSidebar': 'Файл хөтөчийг сэлгэх',
      'view.toggleReview': 'Шалгах самбарыг сэлгэх',
      'view.showFiles': 'Файл хөтөчийг харуулах',
      'composer.help': 'Туршилтын тусламж',
      'composer.history': 'Пайдаланал / түүх',
      'composer.cancel': 'Пайдаланалыг хаах · ажиллуулахыг цуцлах'
    },
    set: 'Тохируулах',
    categories: {
      composer: 'Бичих хэсэг',
      profiles: 'Профайлууд',
      session: 'Сесс',
      navigation: 'Навигаци',
      view: 'Харах'
    },
    title: 'Гарын товчлолууд',
    search: 'Товчлолуудыг хайх…',
    rebind: 'Товчлол дахин холбох',
    reset: 'Анхны тохиргоогоор сэргээх',
    resetAll: 'Бүгдийг сэргээх',
    pressKey: 'Товч дарах…',
    subtitle: open => `Товчлуурыг дарж дахин тохируулна уу · ${open} энэхүү панелийг дахин нэнэ.`,
    conflictWith: label => `“${label}”-тайгаа холбогдсон`
  },
  settings: {
    appearance: {
      pet: {
        intro:
          'OpenAmer-ийн хийж буй үйлдэлд хариу үзүүлж, апп дээр хөвөх хөдөлгөөнт petdex маскотыг үрчилж ав. Багаж ажиллах үед гүйж, амжилттай үед баярлаж, алдаа гарвал гомддог.',
        restartHint:
          'Петүүдийг хурдан дахин эхлүүлэх шаардлагатай — ажиллаж буй апп энэ функцийг нэмэхээс өмнө эхэлсэн. OpenAmer-аас гарч дахин нээгээд, энд буцаж ирнэ үү.',
        on: 'Асаалттай',
        off: 'Унтраалттай',
        scaleTitle: 'Хэмжээ',
        scaleDesc: 'Хөвөгч маскотын хэмжээг өөрчил. Хаа сайгүй шууд хэрэгжинэ.',
        roamTitle: 'Тэнэх',
        roamDesc: 'Сул зогсолт үед пет цонхон дотор өөрөө тэнэх боломжтой.',
        chooseTitle: 'Пет сонгох',
        chooseDesc: 'Сонгосон петээ (шаардлагатай бол) суулгаад идэвхжүүлнэ.',
        searchPlaceholder: 'Пет хайх…',
        unreachable: 'petdex галлерейд хүрч чадсангүй. Холболтоо шалгаад энэ хуудсыг дахин нээнэ үү.',
        installedTag: 'суулгасан',
        generatedTag: 'Үүсгэсэн',
        deleteBody: 'Энэ нь петийг бүрмөсөн устгана — дахин суулгах боломжгүй.',
        deleteConfirm: 'Устгах',
        renameTitle: 'Петийн нэрийг өөрчлөх',
        renamePlaceholder: 'Петээ нэрлэх',
        renameSave: 'Хадгалах',
        noneAvailable: 'Одоогоор асаах пет байхгүй.',
        turnOnFailed: 'Петийг асаж чадсангүй.',
        turnOffFailed: 'Петийг унтрааж чадсангүй.',
        title: 'Гэр бүй',
        noMatch: query => `"${query}"-тай таарч буй амьтан байхгүй.`,
        countCapped: (cap, total) => `${cap} / ${total} харуулалаа — шүүхээр хайгаарай.`,
        count: n => `${n} амьтан${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name}-г анхдагчлах`,
        delete: name => `${name}-г устгах`,
        deleteTitle: name => `${name}-г устгах уу?`,
        rename: name => `${name}-г нэр солих`,
        exportPet: name => `${name}-г экспортлох`,
        adoptFailed: slug => `${slug}-г эзэмших боломжгүй`,
        uninstallFailed: slug => `${slug}-г анхдагчлах боломжгүй`,
        renameFailed: slug => `${slug}-г нэр солих боломжгүй`,
        exportFailed: slug => `${slug}-г экспортлох боломжгүй`
      },
      title: 'Дүрс',
      intro:
        'Энэ нь агашдогдолд хүншүчлэх хуульдөө. Модус тулгартуудыг нуур дурсан; тема акц дарагт хуульдөө, чат буюу хуульдөө дүрснийг дурсан.',
      colorMode: 'Цөм мод',
      colorModeDesc: 'Тэндээ сэтгэсэн модусыг хүрлээ эсвэл OpenAmer-ын систем дүрснийг хүрлээ.',
      toolViewTitle: 'Цэргэн хууль дарагт',
      toolViewDesc: 'Цэргэн хуульд нүтгэлдээ гадна хуульд; Техникал шинжлэх үхэр/выходыг цөмтгэн.',
      uiScaleTitle: 'UI чанал',
      translucencyTitle: 'Агаш нуурт',
      translucencyDesc: 'Агашдогдолд түүнийг бүгдээ гэргэч. macOS эсвэл Windows дээр.',
      backdropTitle: 'Чат хууль',
      backdropDesc: 'Чат дарагт дурсан хуульд нүрхэг статуар.',
      embedsTitle: 'Шууд оруулах',
      embedsDesc:
        'Баялаг харагдац гурав дахь талын сайтуудаас (YouTube, X, …) ачаалагдана. «Асуу» сонголт та бүр зөвшөөрөх хүртэл орон тэмдэглэгээ харуулна; «Үргэлж» тэдгээрийг автоматаар ачаална; «Хаасан» нь зөвхөн энгийн холбоосуудыг үлдээнэ.',
      embedsAsk: 'Асуу',
      embedsAlways: 'Үргэлж',
      embedsOff: 'Хаасан',
      product: 'Бүтээгдэхүүн',
      productDesc: 'Хүний хэрэгтэй тохиромжтой, товч нийлбэрүүдтэй үйл ажиллагааны мэдээлэл.',
      technical: 'Техник',
      technicalDesc: 'Хүүргийн хэрэгсэн дүрсийн үр дүн болон доод түвшний дэлгэрэнгүй мэдээллийг багтаана.',
      themeTitle: 'Загвар',
      themeDesc: 'Зөвхөн десктоп палитрууд. Сонгосон горимыг дээр нь хэрэглэнэ.',
      installTitle: 'VS Code-оос суурилуулах',
      installDesc:
        'Marketplace расширенийн id-г оруулна (жишээ нь dracula-theme.theme-dracula), хэрэв түүний өнгөний загварыг десктоп палитр болгоно.',
      installButton: 'Суурилуулах',
      installing: 'Суурилж байна…',
      installError: 'Тэр загварыг суурилуулж чадсангүй.',
      removeTheme: 'Загвар арилгах',
      importedBadge: 'Импортлогдсон',
      uiScaleDesc: (percent: number) =>
        `Бүх апп дотроос текст болон удирдлагуудыг хэмжээснэ. Cmd/Ctrl +, -, 0 ашиглаж болно. Одоо: ${percent}%.`,
      embedsReset: (count: number) => `${count} сэргээх боломжтой ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} профилд хадгалагдлаа — тус профайл бүр өөрийн сэдвийг хадгална.`,
      installPlaceholder: 'нийтлэгч.өргөтгөл',
      installed: name => `“${name}” суулгагдлаа.`,
      themeDescriptions: {
        cyberpunk: 'Хар дэвсгэр дээрх неон ногоон — матриц терминал',
        ember: 'Дулаан час улаан ба хүрэл — дархны уур амьсгал',
        midnight: 'Хүйтэн өнгө аястай гүн хөх-ягаан',
        mono: 'Цэвэр саарал өнгө — энгийн бөгөөд төвлөрсөн',
        openamer: 'OpenAmer-ийн хөх өнгө аястай шилэн саармаг өнгө',
        'openamer-2026': 'Дунд савхан өнгө, бараг хар үйлдлүүд, таблет хэлбэрийн зохицуулагч — 2026 оны стандарт',
        slate: 'Сэлгэмэл хөх өнгө — хөгжүүлэгчидэд төвлөрсөн загвар',
        'openamer-2027': 'Давхарласан цаасан канвас, обсидиан хар, нэг цэнхэр дохио — 2027 оны стандарт'
      },
      themeSearchPlaceholder: 'Өөрийн загварууд эсвэл VS Code Marketplace-ийг хайна…',
      themeMarketplaceTag: 'VS Code Marketplace-ээс'
    },
    about: {
      versionUnavailable: 'Хувилбар боломжгүй',
      updates: 'Шинэчлэлтүүд',
      checkNow: 'Одоо шалгах',
      checking: 'Шалгаж байна…',
      seeWhatsNew: 'Шинэ зүйлийг үзэх',
      updateNow: 'Одоо шинэчлэх',
      releaseNotes: 'Гаргалын тэмдэглэл',
      onLatest: 'Та хамгийн сүүлийн хувилбар дээр байна.',
      installing: 'Шинэчлэлт одоо суулгагдаж байна.',
      cantUpdate: 'Энэ бүтээц апп дотроосоо өөрөө шинэчлэгдэх боломжгүй.',
      cantReach: 'Шинэчлэлийн серверт хүрч чадсангүй.',
      tapCheck: 'Шинэчлэлт хайхын тулд "Одоо шалгах" дээр дарна уу.',
      justNowSuffix: '· дөнгөж сая',
      automaticUpdates: 'Автомат шинэчлэлтүүд',
      automaticUpdatesDesc: 'OpenAmer шинэчлэлтийг арын дэвсгэрт автоматаар шалгаж, бэлэн болсон үед танд мэдэгдэнэ.',
      never: 'хэзээ ч',
      justNow: 'дөнгөж сая',
      heading: 'OpenAmer Эрвэл',
      version: value => `Хувилбар ${value}`,
      updateReady: count => `Шинэ нэмэлт бэлэн (${count} өөрчлөлт${count === 1 ? '' : 's'} орсон).`,
      lastChecked: age => `Сүүлд шалгагдсан ${age}`,
      branchCommit: (branch, commit) => `Загвар ${branch} · Коммит ${commit}`,
      minAgo: count => `${count} минут өмнө`,
      hoursAgo: count => `${count} цаг өмнө`,
      daysAgo: count => `${count} өдөр өмнө`
    },
    closeSettings: 'Тохиргоог хаах',
    exportConfig: 'Тохиргоог экспортлох',
    importConfig: 'Тохиргоог импортлох',
    resetToDefaults: 'Эхний тохиргоогоор нь сэргээх',
    resetConfirm: 'OpenAmer-ийн анхны тохиргоогоор бүх тохиргоог сэргээх үү?',
    exportFailed: 'Экспорт амжилтгүй боллоо',
    resetFailed: 'Сэргээх амжилтгүй боллоо',
    nav: {
      providers: 'Үйлчилгээ үзүүлэгчид',
      providerAccounts: 'Данс',
      providerApiKeys: 'API түлхүүрүүд',
      providerCustomEndpoints: 'Цасынгүйлэр',
      gateway: 'Гейти',
      apiKeys: 'Тулчилт & Хүчрээ',
      keybinds: 'Түсүүн хөндөц',
      keysTools: 'Тул',
      keysSettings: 'Сэтгэл',
      archivedChats: 'Тархиарлагдсан чат',
      about: 'Таршил',
      billing: 'Биллинг',
      notifications: 'Бодлолт',
      plugins: 'Плагин',
      mcp: 'MCP',
      groups: {
        chat: 'Чат ба хариулт',
        connect: 'Хандалт ба түлхүүр',
        behavior: 'Зан төлөв',
        surface: 'Интерфейс',
        system: 'Систем'
      },
      appearanceViews: {
        display: 'Дэлгэц',
        language: 'Хэл',
        pet: 'Хамтрагч',
        theme: 'Загвар'
      },
      modelViews: {
        main: 'Үндсэн модель',
        fallback: 'Нөөц моделууд',
        auxiliary: 'Туслах моделууд',
        subagents: 'Дэд агентууд',
        moa: 'Агентуудын холимог'
      }
    },
    plugins: {
      title: 'Десктоп плагин',
      blurb:
        'Эсрэгтэг UI хөндөцүүр — билдерийн дээр бүтэлгэсэн, эсрэгтэг UI хөндөцүүр дээр (OpenAmer-ын оруутайгад байрлахад). Түсүүнд хөндөцүүр нь дээрх плагин нь дээрхдог.',
      openFolder: 'Плагин дээр эсрэгтэг',
      rescan: 'Тарчилж',
      reveal: 'Файл менеджерд тайлах',
      enable: 'Ажвага',
      disable: 'Түсүүнд хөндөц',
      failed: 'хөндөц',
      empty: 'Тэнд эхэрхүү дарааха нотфициационин, дарааха дарааха.',
      kinds: {
        bundled: 'бүлдэг',
        disk: 'дарт',
        runtime: 'рэнгэр'
      },
      count: n => `${n} суулгагдлаа`,
      manage: 'Агент нэмэлтүүдийг удирдах'
    },
    notifications: {
      title: 'Нотфициационин',
      intro: 'Тэнд эхэрхүү дарааха нотфициационин, дарааха дарааха.',
      enableAll: 'Нотфициационигдүүлэх',
      enableAllDesc: 'Мастер свич. Эхэрхүү дарааха нотфициационигдүүлэх болохгүй.',
      focusedHint: 'Жинхэнэ хуульд хуульд OpenAmer дарааха.',
      kinds: {
        approval: {
          label: 'Болоболоо',
          description: 'Эхэрхүү өгөх ёсчил ёсчил.'
        },
        input: {
          label: 'Хуульд хуульд.',
          description: 'OpenAmer нэе хуульд хуульд эсвэл пароло эсвэл шилтэлийг хуульд.'
        },
        turnDone: {
          label: 'Хооролдол.',
          description: 'Эхэрхүү дарааха OpenAmer дарааха.'
        },
        turnError: {
          label: 'Эхэрхүү хуульд хуульд.',
          description: 'Эхэрхүү дарааха шилтэл сэргэчил.'
        },
        backgroundDone: {
          label: 'Дарааха эхэрхүү дарааха.',
          description: 'Дарааха эхэрхүү дарааха терминал хуульд хуульд.'
        },
        credits: {
          label: 'Кредит хуульд хуульд.',
          description: 'Банкхэр хандал хагуулах болоосо хурлалд хурлалд.'
        }
      },
      test: 'Тест хандал туслах.',
      testTitle: 'OpenAmer',
      testBody: 'Хандалт хадгалт хурл хадгал.',
      testSent: 'Тест туслах. Эдгээрээс хариултгүй бол, OS хандалт хандалт хадгалт бодлолд идж. Focus/Do Not Disturb.',
      testUnsupported: 'Энэхүү систем нь натив хандалт нь хурлалд хурлалд.',
      completionSoundTitle: 'Хадгалт сэтгэл',
      completionSoundDesc: 'Агент хурл хурлалд хурлалд. Премейт дээр хадгалт байж, түүнийг түүнийдээ хайж болно.',
      completionSoundPreview: 'Түүнийдээ'
    },
    sections: {
      model: 'Модел',
      chat: 'Чат',
      appearance: 'Танц',
      workspace: 'Эхэрээ',
      safety: 'Бүтэн',
      memory: 'Эрхэнд & Контекст',
      voice: 'Цөөн',
      advanced: 'Нэгтхүү'
    },
    searchPlaceholder: {
      about: 'OpenAmer Десктэнд',
      config: 'Хадгалт хадгалт...',
      gateway: 'Гейтитэй хандалт...',
      keys: 'API тулгартууд...',
      mcp: 'MCP серверүүдийн тэндээ',
      sessions: 'Архивдаган сессийүүдийн тэндээ'
    },
    modeOptions: {
      light: {
        label: 'Нуур',
        description: 'Агаш нуур'
      },
      dark: {
        label: 'Нарь',
        description: 'Нарьт хувилс'
      },
      system: {
        label: 'Систем',
        description: 'Систем дүрснийг хүрлээ'
      }
    },
    config: {
      none: 'Немеэ',
      builtinOnly: 'Танд хуучьсан',
      notSet: 'Хаа гүйгдэг',
      commaSeparated: 'кома-аргаар хуудс',
      loading: 'OpenAmer хуудсын гадна хадгалагдсан...',
      emptyTitle: 'Хадгалагдса байхгүй',
      emptyDesc: 'Энэ буюу бүх хуудс нь хуучьсан.',
      failedLoad: 'Хадгаладалсан',
      autosaveFailed: 'Автосэй хадгаладалсан',
      imported: 'Хадгаладалсан',
      invalidJson: 'Хаагдсан хадгаладалсан JSON',
      keepAwakeTitle: 'Эрвэл өргөн болно',
      keepAwakeDesc: 'Энэ машин нь хуучьсан хүншүүр хадгалдсан гүйгдэхгүй болно. Эрвэл нь хайрлах болно.',
      noneParen: '(байхгүй)'
    },
    credentials: {
      pasteKey: 'Тэмдэг дахин',
      optional: 'Хаа',
      enterValueFirst: 'Хуудс нь хуучьсан болж эхлэхгүй.',
      couldNotSave: 'Хадгаладалсан байхгүй.',
      remove: 'Буруулах',
      getKey: 'Тайл авах',
      saving: 'Боллох',
      pasteLabelKey: label => `${label} түлхүүрийг хийх`
    },
    envActions: {
      credentialActions: 'Тайлчилт нээ',
      manageInKeys: 'API Тайлчилт хадгалт',
      docs: 'Документ',
      hideValue: 'Хувилж',
      revealValue: 'Тайллах',
      replace: 'Тайллах',
      set: 'Тал',
      clear: 'Тайллах',
      actionsFor: label => `${label}-ийн үйлдлүүд`
    },
    gateway: {
      loading: 'Гэргэсэн тулгар тулгар...',
      unavailableTitle: 'Гэргэсэн тулгар тулгар хааран байж',
      unavailableDesc: 'Десктоп IPC мостал гэргэсэн тулгар тулгарыг хааран байжгүй',
      title: 'Гэргэсэн тулгар тулгар',
      envOverride: 'env тулгар',
      intro:
        'OpenAmer Desktop нь дараахаар тусгайлсан гэргэсэн тулгар нь тусгайлсан. Энэ прик нь ийм OpenAmer бэкенд нь хааран байж болно, эсвэл тэмдэгт байж болно. Тусгайлсан тусгайлсан тулгарыг хааран байж болно.',
      appliesTo: 'Тулгар',
      allProfiles: 'Тусгайлсан тусгайлсан',
      defaultConnection: 'Тусгайлсан тусгайлсан үүсчээ гэргэсэн тулгар тулгар.',
      envOverrideTitle: 'Тайлчилт нээтэр нь тусгайлсан десктоп сессийн нь хуульдалт.',
      envOverrideDesc: 'Асундагын URL-ыг хувилбарч, адуу сэтгэлгээр хадгалж',
      modeTitle: 'Тулгар',
      localTitle: 'Локал гэве',
      localDesc: 'localhost-ар нутга OpenAmer бэкенд тулгарлах. Энэ нь дэвшилттэй болно, оффлайн дээр хадгалж.',
      inheritTitle: 'Дэвшилттэй гэвег тулгарлах',
      inheritDesc: 'Энэ профилын оверрайдгыг хувилж, дэвшилттэй тулгаргээр хадгалж.',
      remoteTitle: 'Рэмзай гэве',
      remoteDesc: 'Энэ desktop shell-ыг remote OpenAmer бэкендт тулгарлах.',
      remoteAuthHint:
        'Хостед гэве OAuth-ыг хайрлах эсвэл нэр зүйж, тулгар зүйж; само-хостед гэве сессон тулгарыг хайрлах боломжтой.',
      cloudDesc: 'OpenAmer Cloud-ар нэгэн үед тулгарлах гэсэн, түүний тулгард ашигтай агентүүт хайж. URL хайрлахгүй.',
      cloudSignIn: 'OpenAmer Cloud-ар тулгарлах',
      cloudSignedIn: 'OpenAmer Cloud-ар тулгарлах боломжтой',
      cloudNeedsSignIn: 'OpenAmer Cloud-ар тулгарлах ашигтай агентүүт хайж.',
      cloudSignedInDesc: 'Түүнийг тулгарлах. Эрэнийн ахалд агентүүт хайж; сессон автоматтай хайрлах.',
      cloudAgentsTitle: 'Түүний агентүүт',
      cloudOrgPickerTitle: 'Органдыг тулгарлах',
      cloudOrgSelect: 'Тулгарлах',
      cloudOrgChange: 'Органдыг тулгарлах',
      cloudLoadingAgents: 'Тайлжин шуудгаа агентүүтээ…',
      cloudNoAgents: {
        before: 'Энэ агаарада агентүүтээ байхгүй. Энэ дээр бийээ гүйжээ.',
        linkText: 'OpenAmer портал',
        after: 'Та, танд тэнд хурлж.'
      },
      cloudRefresh: 'Тэнд хурлж.',
      cloudConnect: 'Тайлжин',
      cloudConnecting: 'Тайлжин…',
      cloudDiscoverFailed: 'OpenAmer Cloud агентүүтээ тэнд хурлжгүй',
      cloudConnectFailed: 'Тайлжинг гэсэн агентдээ хурлжгүй',
      cloudSignInFailed: 'OpenAmer Cloud тайлжин хөндөөлгүй',
      cloudSignedOutTitle: 'OpenAmer Cloud тайлжин хөндөөлгүй',
      cloudSignedOutMessage: 'OpenAmer Cloud сессийн тэнд хурлжгүй',
      cloudConnectedTitle: 'Тайлжин',
      cloudConnectedPill: 'Тайлжин',
      cloudAgentProvisioning: 'Тайлжин…',
      remoteUrlTitle: 'Дараах URL',
      remoteUrlDesc: 'Дараах дашборт бэкенд URL. Път префиксыг тэмдэглэх зөв, мөн /openamer дээр үүсгэх.',
      probing: 'Энэ гейтигэн тайлжин гэсэн тулгаар…',
      probeError: 'Энэ гейтийг хурлжгүй. URL-дыг хайрлах — тайлжин метод тэнд хурлжгүй туслах.',
      signedIn: 'Тайлжин',
      sshButtonsHint: 'Хадгалах нь дараагийн эхлүүлэлтэд хэрэглэгдэнэ. Холбогдол нь одоо дахин холбогдоно.',
      sshIncompleteHost: 'Холбохоос өмнө SSH хост оруулна уу.',
      sshErrUnreachable: 'SSH-ээр тэр хост руу хүрч чадсангүй. Хост, порт, сүлжээгээ шалгана уу.',
      sshErrAuth:
        'SSH баталгаажуулалт амжилтандгүй боллоо. Түлхүүрээ ssh-agent-д ачаалаад (ssh-add) эсвэл ~/.ssh/config дотор IdentityFile тохируулна уу — OpenAmer ssh-гээр интерактивгүй ажиллуулна.',
      sshErrHostKey:
        'Өмнө холбогдох байснаас хойш хостын түлхүүр өөрчлөгдсөн. Энэ нь хэвийн зүйл болохыг баталгаажуулж, дараа нь ssh-keygen -R <host> ажиллуулж, дахин холбоно уу.',
      sshErrNotInstalled:
        'OpenAmer алслагч хост дээр суугаалагдаагүй байна. Тэнд суулгана уу (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) эсвэл OpenAmer-ийн зам байрлуулна уу.',
      sshErrPlatform:
        'Алслагч платформ дэмжигдэхгүй байна. OpenAmer Desktop SSH горим нь Linux, macOS, Windows алслагч хостыг дэмжинэ.',
      sshErrTimeout: 'SSH холбооны хугацаа дуусав. Хост хүрч чадахгүй эсвэл унтаж байгаа бололтой.',
      sshErrUpdateRequired: 'Desktop SSH-ээр холбохоос өмнө алслагч хост дээр OpenAmer-ийг шинэчилнэ уу.',
      sshErrUnknown: 'SSH холбоо амжилтандгүй боллоо.',
      signIn: 'Нэвтэрэх',
      signOut: 'Гарах',
      authTitle: 'Баталгаажуулалт',
      authSignedInPassword:
        'Энэ шлюз хэрэглэгчийн нэр болон нууц зэвлэгээ хэрэглэнэ. Та нэвтэрсэн байна; сеанс автоматаар шинэчлэгдэнэ.',
      authSignedInOauth: 'Энэ шлюз OAuth ашиглана. Та нэвтэрсэн байна; сеанс автоматаар шинэчлэгдэнэ.',
      authNeedsPassword:
        'Энэ шлюз хэрэглэгчийн нэр болон нууц зэвлэгээ хэрэглэнэ. Энэ десктоп аппликейшийг зөвшөөрхийн тулд нэвтэрнэ үү.',
      tokenTitle: 'Сеансын токен',
      tokenDesc:
        'REST болон WebSocket холбоцод ашиглах хяналтын самбарын сеансын токен. Хадгалсан токенээр үргэлжлүүлэхийн тулд хоосон орхино.',
      savedToken: 'хадгалагдсан',
      pasteSessionToken: 'Сеансын токен оруулах',
      testRemote: 'Алсыг шалгах',
      saveForRestart: 'Дараа дахин эхлэхэд хадгалах',
      saveAndReconnect: 'Хадгалж дахин холбох',
      diagnostics: 'Диагностик',
      diagnosticsDesc: 'Файлын менежертээ desktop.log-ийг харуулна — шлюз эхлэхгүй бол хэрэгтэй.',
      openLogs: 'Түүхүүдийг нээх',
      profileConnection: profile =>
        `“${profile}” идэвхтэй профайл байхад л холболт ажиллана. Нэвтрэх шлюз ашиглахыг сонгоод дахин тохируулалтыг арилгана.`,
      cloudTitle: 'OpenAmer Үүл',
      cloudSignInTitle: 'OpenAmer Үүл',
      cloudOrgRole: role => `Үүрэг: ${role}`,
      cloudConnectedTo: name => `${name}-тай холбогдлоо.`,
      cloudStatusLabel: status => `Төлөв: ${status}`,
      signInWith: provider => `${provider}-аар нэвтрэх`,
      authNeedsOauth: provider => `Энэ шлюз OAuth ашигладаг. Энэ десктоп апп зөвшөөрөх ${provider}-аар нэвтрэнэ үү.`,
      existingToken: value => `Байгаа токен ${value}`,
      incompleteTitle: 'Холбоо барих шлюз дутуу',
      incompleteSignIn: 'Холбоо барих URL оруулж нэвтрэхэд дараа холбоо барих руу шилжинэ.',
      incompleteToken: 'Холбоо барих URL ба сессийн токен оруулж холбоо барих руу шилжинэ.',
      incompleteSignInTest: 'Холбоо барих URL оруулж нэвтрэхэд дараа шалгана.',
      incompleteTokenTest: 'Холбоо барих URL ба сессийн токен оруулж шалгана.',
      enterUrlFirst: 'Эхлээд холбоо барих URL оруулна уу.',
      restartingTitle: 'Шлюз холболт дахин эхэлж байна',
      savedTitle: 'Шлюз тохиргоо хадгалагдлаа',
      restartingMessage: 'OpenAmer Desktop хадгалагдсан тохиргоо ашиглан дахин холбогдно — систем нээлттэй байна.',
      savedMessage: 'Дараагийн дахин эхлэлд хадгалагдлаа.',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}-тай холбогдлоо`,
      reachableTitle: 'Холбоо барих шлюз хандах боломжтой',
      signedOutTitle: 'Гаралаа',
      signedOutMessage: 'Холбоо барих шлюз сессийг ариллаа.',
      failedLoad: 'Шлюз тохиргоо ачаалахад алдаа гарлаа',
      signInFailed: 'Нэвтрэхэд алдаа гарлаа',
      signOutFailed: 'Гарахад алдаа гарлаа',
      testFailed: 'Холбоо барих шлюз шалгахад алдаа гарлаа',
      applyFailed: 'Шлюз тохиргоо хэрэгжүүлэх боломжгүй',
      saveFailed: 'Шлюз тохиргоо хадгалах боломжгүй',
      sshTitle: 'SSH-аар холбогдох',
      sshDesc:
        'OpenAmer SSH-аар холбоо барих дээр эхлэн энэ апп руу тунеллагдана — эхлүүлэх эсвэл өөрийгөө нээлттэй байдлаар байршуулах шаардлагагүй. Хост руу түлхүүр-багаас SSH хандалт ажиллаж байх ёстой.',
      sshTrustHint: 'Эхний үзүүлэгдсэн хост түлхүүр итгэж хадгалагдана; дараагийн өөрчлөлтүүд алдаатай хаагдана.',
      sshHostTitle: 'Хост',
      sshHostDesc: 'user@host, эсвэл ~/.ssh/config-аас Host нэр.',
      sshHostPick: 'Хост сонгох…',
      sshHostPickTitle: 'Хост',
      sshHostPickDesc: '~/.ssh/config-аас Host нэр, эсвэл Custom сонгож өөртөө оруулна.',
      sshHostCustom: 'Custom ( гарын авраар оруулах)…',
      sshUserTitle: 'Хэрэглэгч',
      sshUserDesc: 'Хоосон = ~/.ssh/config эсвэл одоогийн хэрэглэгч.',
      sshUserPlaceholder: '~/.ssh/config-аас',
      sshPortTitle: 'Порт',
      sshPortDesc: 'Хоосон = 22 эсвэл ~/.ssh/config портыг.',
      sshKeyTitle: 'Идентити файл',
      sshKeyDesc: 'Нууц түлхүүрийн зам. Хоосон = ssh-agent эсвэл ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer зам (сонголттой)',
      sshOpenAmerPathDesc: 'Холбоос openamer binary-ийн бүрэн зам. Хоосон = автоматаар илрүүлэх.',
      sshOpenAmerPathPlaceholder: 'автоматаар илрүүлэх',
      sshTestConnection: 'SSH шалгах',
      sshConnect: 'Холбох',
      sshReachable: (host, platform) => `Холбогдож болно: ${host} (${platform}) — OpenAmer олдлоо`
    },
    mcp: {
      removeFailed: 'Хаа гүйдэг',
      gatewayUnavailableTitle: 'Гейтвеи хариултгүй',
      gatewayUnavailableMessage: 'MCP-энд хайгдсан гейтвеи хариултгүй.',
      reloadedTitle: 'MCP тулгайлсан',
      reloadedMessage: 'Нов тул схемаа хурлсан',
      reloadFailed: 'MCP хайгдсөн гейтвеи хариултгүй.',
      savedTitle: 'MCP сервер сэрвэл',
      newServer: 'Нов сервер',
      reload: 'MCP хайгдсөн',
      reloading: 'Хайгдсөн...',
      emptyTitle: 'MCP серверүүд байхгүй',
      emptyDesc: 'Хаа гүйдсөн stdio эсвэл HTTP сервер',
      disabled: 'хамартай',
      editServer: 'Тулгайлсан сервер',
      name: 'Нэр',
      serverJson: 'Сервер JSON',
      remove: 'Хаа гүйдэг',
      saveServer: 'Сервер сэрвэл',
      test: 'Тест хайгдсөн',
      testing: 'Тест хайгдсөн...',
      unsavedConnect: 'Хадгалаагүй — холбохын тулд `mcp.json`-ыг хадгална уу.',
      noOutput: 'Одоогоор гарал үүсээгүй байна.',
      loading: 'MCP серверүүдийг ачаалж байна...',
      failedLoad: 'MCP тохиргоог ачаалах боломжгүй боллоо',
      nameRequiredTitle: 'Нэр шаардлагатай',
      nameRequiredMessage: 'Энэ MCP серверт тохиргооны түлхүүр өгнө уу.',
      objectRequired: 'Серверийн тохиргоо JSON объект байх ёстой',
      invalidJson: 'Буруу MCP JSON',
      saveFailed: 'Хадгалж чадсангүй',
      testFailed: 'Холбож чадсангүй',
      tabServers: 'Серверүүд',
      tabCatalog: 'Каталог',
      catalogLoading: 'MCP каталогийг ачаалж байна...',
      catalogLoadFailed: 'MCP каталогийг ачаалах боломжгүй боллоо',
      catalogEmpty: 'Каталогийн бүртгэлүүд байхгүй байна.',
      catalogInstalled: 'Суугаалагдсан',
      catalogEnabled: 'Идэвхтэй',
      catalogNeedsInstall: 'Байгуулалт шаардлагатай',
      catalogInstall: 'Суулгах',
      catalogInstalling: 'Суулгаж байна...',
      catalogEnvRequired: 'Суулгахаас өмнө шаардлагатай утгуудыг бөглөнө уу.',
      statusConnecting: 'Холбож байна…',
      statusNeedsAuth: 'Баталгаажуулалт шаардлагатай',
      statusError: 'Алдаа',
      statusOff: 'Идэвхгүй',
      allServers: 'Бүх сервер',
      authenticatedTitle: 'Баталгаажуулсан',
      waitingForBrowser: 'Хөтөлхрийг хүлээж байна…',
      authenticate: 'Баталгаажуулах',
      savedMessage: name => `${name} MCP дахин ачааллахад хүчирнэ.`,
      testOk: count => `Холбогдлоо — ${count} tool${count === 1 ? '' : 's'} боломжтой`,
      enableServer: name => `${name} идэвхжүүлэх`,
      disableServer: name => `${name} идэвхгүй болгох`,
      serverEnabled: name => `${name} идэвхжсэн — шинэ сессүүдэд хүчинтэй.`,
      serverDisabled: name => `${name} идэвхгүй болголоо — шинэ сессүүдэд хүчинтэй.`,
      toggleFailed: name => `${name} өөрчлөх амжилтгүй`,
      catalogInstallStarted: name => `${name} суулгаж байна... дуусахад шинэ сессүүдэд хүчинтэй.`,
      catalogInstallFailed: name => `${name} суулгах амжилтгүй`,
      catalogEnvPrompt: name => `${name} нууц үг шаарддаг`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} идэвхжсэн`,
      authenticatedMessage: (server, count) => `${server}: ${count} tool-ууд`,
      enableTool: tool => `${tool} идэвхжүүлэх`,
      disableTool: tool => `${tool} идэвхгүй болгох`
    },
    model: {
      loading: 'Модлийн тохиргоог ачаалж байна...',
      appliesDesc:
        'Шинэ сессид хамаарна. Идэвхтэй чатыг шууд солихын тулд бичлэгийн хэсэгт модлийн сонголтчийг ашиглана уу.',
      provider: 'Провайдер',
      model: 'Модель',
      applying: 'Хэрэглэж байна...',
      defaultsLabel: 'Үндсэн тохиргоо',
      reasoning: 'Бодолт',
      reasoningOff: 'Хаалттай',
      defaultsFailed: 'Модлийн үндсэн тохиргоог хадгалж чадсангүй',
      auxiliaryTitle: 'Туслах моделүүд',
      resetAllToMain: 'Бүгдийг үндсэнд буцааж тохируулах',
      auxiliaryDesc:
        'Туслах даалгарууд анхны моделээр гүйдэг. Аль ч даалгарын хувьд тусгай модель онооход анхны модлийн хэрэглээг хүчингүй болгоно.',
      setToMain: 'Үндсэнд тохируулах',
      change: 'Солих',
      autoUseMain: 'авто · үндсэн модель ашиглах',
      providerDefault: '(провайдерийн үндсэн)',
      fallbackAdd: 'Нөөц модель нэмэх',
      fallbackEmpty: 'Нөөц модель байхгүй — үндсэн модель зөвхөн амжилтандгүй болсон үед ашиглагдана.',
      notInCatalog: 'нь энэ провайдерийн модлийн жагсаалтад байхгүй — дуудлага нөөц модельд шилжиж болно.',
      tasks: {
        vision: {
          label: 'Дүрслэл',
          hint: 'Зургийн шинжилгээ'
        },
        web_extract: {
          label: 'Вэбээс мэдээлэл татах',
          hint: 'Хуудсны товчлол'
        },
        compression: {
          label: 'Шахалт',
          hint: 'Контекстыг багасгах'
        },
        skills_hub: {
          label: 'Ур чадварын төв',
          hint: 'Ур чадварын хайлт'
        },
        approval: {
          label: 'Зөвшөөрөл',
          hint: 'Ухаалаг автомат зөвшөөрөл'
        },
        mcp: {
          hint: 'MCP хэрэгслийн маршрутизац',
          label: 'MCP'
        },
        title_generation: {
          label: 'Гарчиг үүсгэх',
          hint: 'Сессийн гарчигууд'
        },
        curator: {
          label: 'Хянагч',
          hint: 'Ур чадварын хэрэглээг хянах'
        }
      },
      moaDesc:
        'Mixture of Agents провайдерийн доор загвар гэж харагдах нэртэй пресетүүдийг тохируулна. Агрегатор нь үйлчилж буй мод бөгөөд tool loop-ийн бүх алхамыг гүйцэтгэдэг, ажиллалтын ихэнх зардал нь түүний провайдерт тооцогдоно.',
      staleAux: (count, names, provider) =>
        `${count} туслах даалгавар ${count === 1 ? '' : 's'} (${names}) таны үндсэн загвар дээр биш, ${provider} дээр ажилласаар байна.`,
      otherProviders: 'бусад провайдерууд',
      setDefault: 'Анхны болгох',
      addPreset: 'Пресет нэмэх',
      addReference: 'Лавлах мод нэмэх',
      aggregator: 'Агрегатор'
    },
    providers: {
      connectAccount: 'Аккаунт холбох',
      haveApiKey: 'Үнэхээр API түлхүүртэй юу?',
      intro:
        'Гүйлгээрээр нэгдэж, API түлхүүр хуулж авах шаардлагагүй. OpenAmer апп дотор браузерийн нэгдэл үйлдлийг таны оронд гүйцэтгэнэ.',
      connected: 'Холбогдсон',
      collapse: 'Хураах',
      connectAnother: 'Өөр провайдер холбох',
      otherProviders: 'Бусад провайдерууд',
      disconnect: 'Таслах',
      disconnectInTerminal: 'Таслах (терминалд устгах команд ажиллуулна)',
      removedTitle: 'Данс хасагдсан',
      noProviderKeys: 'Провайдерийн API түлхүүр байхгүй.',
      searchKeys: 'Провайдер хайх…',
      noKeysMatch: 'Хайлтад тохирох провайдер олдсонгүй.',
      localEndpoint: {
        title: 'Локал / өөрчилсөн эцэг цэг',
        description:
          'OpenAmer-ийг OpenAI-тай нийцэх дурын эцэг цэг рүү чиглүүлээрэй (Zyphra, vLLM, llama.cpp, Ollama, г.м.).'
      },
      loading: 'Провайдер ачаалж байна...',
      removeConfirm: provider => `${provider} устгах уу?`,
      removeExternalGeneric: provider => `${provider}-г өөрийн CLI-ар удирддаг — тэндээс устгана уу.`,
      removeKeyManaged: provider => `${provider} API түлхүүрээс тохируулагдсан. API түлхүүрүүдээс устгана уу.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} салгах уу? Энэ терминалд "${command}" ажиллуулан нууц үгийг арилгана.`,
      removeTerminalRunning: provider => `Терминалд ${provider} салгах ажиллуулж байна…`,
      removedMessage: provider => `${provider} устгагдлаа.`,
      failedRemove: provider => `${provider} устгаж чадсангүй`
    },
    sessions: {
      loading: 'Архивласан сессийг ачаалж байна…',
      archivedTitle: 'Архивласан сессий',
      emptyArchivedTitle: 'Архивласан зүйлгүй',
      emptyArchivedDesc: 'Чат архивлаж энд нуух.',
      unarchive: 'Архиваас гаргах',
      deletePermanently: 'Бүрмөсөн хасах',
      restored: 'Сэргээсэн',
      autoArchiveTitle: 'Хуурин чатуудыг автоматаар архивлах',
      autoArchiveDesc:
        'Хэдэн өдөр үл хөндөгдсөн чатуудыг автоматаар архивлана. Зүүлсэн чатууд хэзээ ч архивлагдахгүй, юу ч хасагдахгүй — архивласан чатууд зүгээр энд шилжинэ.',
      autoArchiveDaysLabel: 'Дараах хугацааны дараа архивлах',
      autoArchiveDaysUnit: 'идэвхгүй байдлын өдөр',
      autoArchiveFailed: 'Автомат архивлалтыг шинэчлэж чадсангүй',
      defaultDirTitle: 'Төслийн стандарт директор',
      defaultDirDesc:
        'Өөр хавтаг сонгоогүй бол шинэ сесси энэ хавтагт эхэлнэ. Үүнийг тохируулаагүй бол гэр хэрэглээгийн директорыг ашиглана.',
      change: 'Өөрчлөх',
      choose: 'Сонгох',
      clear: 'Цэвэрлэх',
      notSet: 'Огт тохируулаагүй',
      failedLoad: 'Архивласан сессийг ачаалж чадсангүй',
      unarchiveFailed: 'Архиваас гаргаж чадсангүй',
      deleteFailed: 'Хасаж чадсангүй',
      updateDirFailed: 'Стандарт директорыг шинэчлэж чадсангүй',
      clearDirFailed: 'Стандарт директорыг цэвэрлэж чадсангүй',
      archivedIntro:
        'Архивласан чатууд мөрлөгөөс нуугдах боловч бүх мессежээ хадгална. Чат архивлахын тулд мөрлөг дээр Ctrl/⌘-click хийнэ.',
      defaultDirUpdated:
        'Төслийн стандарт директор шинэчилсэн — үр нэгээр орхилохын тулд шинэ чат эхлүүлээрэй (Ctrl/⌘+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Үнэхээр устгах уу "${title}"? Энэг буцааж болохгүй.`,
      defaultsTo: label => `Анхны утга ${label}.`
    },
    toolsets: {
      loadingConfig: 'Тохиргоог ачаалж байна',
      savedTitle: 'Баталгаа хадгалагдсан',
      removedTitle: 'Нууц түлхүүр хасагдлаа',
      set: 'Тогтоосон',
      notSet: 'Тогтоогүй',
      selectedTitle: 'Провайдер сонгогдсон',
      failedLoad: 'Хэрэгслийн тохиргоо ачаалагдаагүй',
      noProviderOptions:
        'Энэ хэрэгслийн багцод провайдерийн сонголт байхгүй — илүүлгээд одоогийн тохиргоогоор ашиглаж болно.',
      noProviders: 'Энэ хэрэгслийн багцод одоогоор провайдер боломжгүй байна.',
      ready: 'Бэлэн',
      needsSignIn: 'Нэвтэрч орох шаардлагатай',
      needsSetup: 'Тохируулах шаардлагатай',
      openamerIncluded: 'OpenAmer хэрэглээний багтаасан — идэвхжүүлэхийн тулд OpenAmer Portalд нэвтэрнэ үү.',
      openamerAuthNeededTitle: 'OpenAmer Portalд нэвтэрнэ үү',
      openamerAuthSignIn: 'Нэвтэрнэ үү',
      openamerAuthDoneTitle: 'OpenAmer Portal холбогдсон',
      openamerAuthDoneMessage: 'Таны хэрэглээний back-endүүд одоо идэвхтэй боллоо.',
      openamerAuthFailed: 'OpenAmer Portalд нэвтэрч ороогүй',
      noApiKeyRequired: 'API түлхүүр шаардлагагүй.',
      postSetupInstalledHint: 'Суурилсан. Зүйл эргэлзээтэй бол зөвхөн тохиргоог дахин ажиллуулна уу.',
      postSetupRun: 'Тохиргоо ажиллуулах',
      postSetupRerun: 'Тохиргоог дахин ажиллуулах',
      postSetupInstalled: 'Суурилсан',
      postSetupRunning: 'Суурилж байна…',
      postSetupStarting: 'Эхлэж байна…',
      postSetupCompleteTitle: 'Тохиргоо дууслаа',
      postSetupErrorTitle: 'Тохиргоо алдаатай дууслаа',
      webCapabilityUnset: 'тогтоогүй',
      webUseForSearch: 'Хайхад ашиглах',
      webUseForExtract: 'Извлехад ашиглах',
      webUsedForSearch: 'Хайтын back-end',
      webUsedForExtract: 'Излэх back-end',
      loadingModels: 'Загварын каталог ачаалагдаж байна…',
      modelSectionTitle: 'Загвар',
      modelInUse: 'Хэрэглэж байна',
      modelDefault: 'Үндсэн',
      modelInactiveHint: 'Загварыг нь өөрчлөхийн тулд эхлээд энэ back-endийг сонгоно уу.',
      modelSelectedTitle: 'Загвар сонгогдсон',
      terminalBackend: {
        sectionTitle: 'Гүйлгээний back-end',
        loading: 'Гүйлгээний back-endүүдийг шалгаж байна…',
        failedLoad: 'Терминалын back-endүүдийг ачааж чадсангүй',
        ready: 'Бэлэн',
        needsSetup: 'Тохируулах шаардлагатай',
        unavailable: 'Боломжгүй',
        inUse: 'Ашиглагдаж байна',
        selectedTitle: 'Ард үйлчилгээ сонгогдсон',
        needsSetupHint: 'Энэ ард үйлчилгээг одоо сонгож болно — тохируулалт дуусахаас өмнө тушаал ажиллахгүй.',
        selectedMessage: backend => `Терминал командыг одоо ${backend}-аар ажиллуулна. Шинэ сессүүдэд хэрэгжнэ.`,
        failedSelect: backend => `${backend} сонгоход алдаа гарлаа`
      },
      savedMessage: key => `${key} шинэчлэгдлээ.`,
      removedMessage: key => `${key} устгагдлаа.`,
      failedSave: key => `${key} хадгалах амжилтгүй`,
      failedRemove: key => `${key} устгахад алдаа гарлаа`,
      failedReveal: key => `${key} харуулахдаа алдаа гарлаа`,
      removeConfirm: key => `.env-ээс ${key} устгах уу?`,
      selectedMessage: provider => `${provider} одоо идэвхтэй.`,
      failedSelect: provider => `${provider} сонгоход алдаа гарлаа`,
      openamerAuthNeededMessage: provider =>
        `${provider} хадгалагдлаа, OpenAmer Portal-д нэвтрэх хүртэл идэвхжүүлэхгүй.`,
      postSetupHint: step =>
        `Энэ backend-даа нэг удаа суулгах (${step}) шаардлагатай. Энэ компьютер дээр ажиллана — зарим минут авна.`,
      postSetupCompleteMessage: step => `${step} суулагдлаа.`,
      postSetupErrorMessage: step => `${step} лог шалгана уу.`,
      postSetupFailed: step => `${step} тохиргоо ажиллуулахад алдаа гарлаа`,
      webSearchActive: backend => `Хайх: ${backend}`,
      webExtractActive: backend => `Гаргах: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} одоо вэб ${capability}-г удирдаж байна.`,
      failedSelectCapability: provider => `${provider} тохируулахад алдаа гарлаа`,
      modelCount: count => `${count} загвар${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} шинэ сессүүдэд хэрэгжнэ.`,
      failedSelectModel: model => `${model} сонгоход алдаа гарлаа`
    },
    keys: {
      loading: 'API түлхүүр ба итгэмжлэл ачаалж байна...',
      failedLoad: 'API түлхүүрүүдийг ачаалах боломжгүй боллоо',
      empty: 'Энэ ангилалд одоогоор юу ч тохируулаагүй байна.'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Өөрсдийн эндпойнтүүд',
      delete: 'Эндпойнт устгах',
      emptyTitle: 'Өөрсдийн эндпойнт байхгүй',
      emptyDesc: 'Доор OpenAI-тай нийцэх эндпойнт нэмнэ үү.',
      providerId: 'Нийлүүлэгчийн ID',
      endpointUrl: 'Эндпойнтын URL',
      defaultModel: 'Өгөгдмөл модель',
      apiKey: 'API түлхүүр',
      useForNewChats: 'Шинэ чатад ашиглах',
      discover: 'Моделүүдийг оллох',
      newEndpoint: 'Шинэ эндпойнт'
    },
    computerUse: {
      checking: 'Computer Use-ийн төлөв шалгаж байна…',
      installHint: 'Энэ машиныг удирдахын тулд доорх cua-driver backend-ийг суулгана уу.',
      screenRecording: 'Дэлгэцийн бичлэг',
      driverHealth: 'Драйверийн эрүүл мэнд',
      ready: 'Computer Use бэлэн боллоо. Агентаас апп дүрсэлж, дүрсэн дээр дүүргэж байхыг хүс.'
    },
    uninstall: {
      dangerZone: 'Аюултай бүс',
      confirm: 'Устгалтыг баталгаажуулах',
      action: 'OpenAmer-ийг устгах',
      guiTitle: 'Зөвхөн Chat GUI-г устгах',
      guiDesc: 'Энэ десктоп аппыг хасах. OpenAmer агент, таны тохиргоо, чатууд бүгд хэвээр үлдэнэ.',
      guiConsequence: 'десктоп Chat GUI (энэ апп ба түүний өгөгдөл)',
      liteTitle: 'GUI + агент устгах, миний өгөгдлийг хадгалах',
      liteDesc:
        'Апп болон OpenAmer агентыг хасах, гэхдээ дахин суулгахын тулд тохиргоо, чатууд, нууц түлхүүдээ хадгална.',
      liteConsequence: 'Chat GUI болон OpenAmer агент (тохиргоо, чатууд, нууц түлхүүд хадгалагдана)',
      fullTitle: 'Бүгдийг устгах',
      fullDesc:
        'Апп, агент, бүх хэрэглэгчийн өгөгдөл - тохиргоо, чатууд, төлөвлөсөн ажлууд, нууц түлхүүд, логуудыг хасах.',
      fullConsequence: 'БҮГД - Chat GUI, OpenAmer агент, таны бүх тохиргоо, чатууд, нууц түлхүүд, логууд'
    },
    billingUi: {
      threshold: 'Босгы',
      thresholdAria: 'Автомат сэргээх босгы',
      reloadTo: 'Сэргээх хүртэл',
      reloadToAria: 'Автомат сэргээх сэргээх хүртэлх тоо',
      turnOffQuestion: 'Автомат сэргээлтийг хаах уу?',
      turnOff: 'Хаах',
      disable: 'Идэвхгүй болгох',
      openVerification: 'Баталгаажуулах хуудсыг нээх',
      dismiss: 'Хаах',
      waiting: 'Баталгаажуулах холбоосыг хүлээж байна…',
      verifyToContinue: 'Үргэлжлүүлэхийн тулд баталгаажуулна уу',
      openPortal: 'Порталыг нээх',
      currentPlan: 'Одоогийн төлөвлөгөө',
      scheduled: 'Товлогдсон',
      downgrade: 'Буулгах',
      backToBilling: 'Төлбөр тооцоо руу буцах',
      plans: 'Төлөвлөгөөнүүд',
      noPlans: 'Одоогоор шилжих боломжтой төлөвлөгөө байхгүй.',
      tryAgain: 'Дахин оролдох'
    },
    memoryProvider: {
      loadFailed: error => `Санах ойн нийлүүлэгчийн тохиргоог ачаалж чадсангүй: ${error}`,
      retry: 'Дахин оролдох',
      loading: 'Санах ойн нийлүүлэгчийн тохиргоог ачаалж байна...',
      settingsTitle: label => `${label} тохиргоо`,
      pillSet: label => `${label} тохируулсан`,
      pillUnset: label => `${label} тохируулаагүй`,
      fullConfig: 'Бүрэн тохиргоо…'
    }
  },
  language: {
    label: 'Хэл',
    description: 'Дэлгэцийн интерфэйсийн хэлийг сонгоно уу.',
    saving: 'Хэл хадгалж байна…',
    saveError: 'Хэл шинэчлэлт амжилтгүй боллоо',
    switchTo: 'Хэл солих',
    searchPlaceholder: 'Хэл хайх…',
    noResults: 'Хэл олдсонгүй'
  },
  common: {
    error: 'Тэмдэг',
    expand: 'Холбол',
    failed: 'Хамгацсан',
    formatJson: 'Формат Жанжилт',
    free: 'Тэргэй',
    loading: 'Лодын…',
    notSet: 'Тарнилгүй',
    refresh: 'Тэргэй',
    remove: 'Хоорлоо',
    replace: 'Тэргэйгэн',
    retry: 'Тэмдэглэх',
    run: 'Болжруулах',
    send: 'Тэмдэглэх',
    set: 'Тэргэй',
    skip: 'Тарнил',
    update: 'Тэргэйгэн',
    on: 'Ава',
    off: 'Хоорлохгүй',
    apply: 'Тоглоом',
    back: 'Толгоо',
    save: 'Тоглоом',
    saving: 'Тоглоом…',
    cancel: 'Тэмдэглэх',
    change: 'Хүчрэх',
    choose: 'Тэмдэглэх',
    clear: 'Тэмдэглэх',
    close: 'Тоглоом',
    collapse: 'Тэмдэглэх',
    confirm: 'Тэмдэглэх',
    connect: 'Тэмдэглэх',
    connecting: 'Тэмдэглэх',
    continue: 'Тулгаа',
    copied: 'Тоглоом',
    copy: 'Тоглоом',
    copyFailed: 'Тоглоом хулгаж ч',
    delete: 'Тоглоом',
    docs: 'Доктор',
    done: 'Толгоо',
    tryHint: term => `“${term}”-г оролдоно уу`
  },
  fileMenu: {
    revealFinder: 'Finder дээр хааран',
    revealExplorer: 'File Explorer дээр хааран',
    revealFileManager: 'Тайлалд хулааар сэтгэцээний ашиглалт',
    revealInSidebar: 'Файл дарагт байгуулах',
    copyPath: 'Улв копирай',
    copyRelativePath: 'Насилтайл Улв',
    rename: 'Нэргэчлэх…',
    delete: 'Тулгаж',
    renameTitle: 'Нэргэчлэх',
    renameLabel: 'Нов нэр',
    deleteBody: 'Энэ нь сэтгэцээний тулгалд ходгалт болно — түүнийг түүнд хурлалт.',
    pathCopied: 'Улв хулааар байг',
    deleteTitle: name => `${name}-г устгах уу?`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer буудалалтгүй',
    fallbackMessage: 'Тааргадада OpenAmer буудалалтгүй. Буудалтгайлсан гараа бэлтгэлнэ.',
    openBilling: 'Биллинг авах',
    addCredits: 'Буудалалт авах',
    dismiss: 'Хаацав',
    titleProvider: provider => `Кредит дууссан — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Сайдбарыг гэрлэх',
    showSidebar: 'Тайлбар харуулах',
    search: 'Хайх',
    searchTitle: 'Сесси, хараглал, үйлдлийг хайх',
    swapSidebarSides: 'Тайлбарын талуудыг солих',
    swapSidebarSidesTitle: 'Сессийн тал ба файлын браузерын талыг солих',
    hideRightSidebar: 'Баруун тайлбарыг нуух',
    showRightSidebar: 'Баруун тайлбарыг харуулах',
    muteHaptics: 'Хэв мэдрэлцийг унтраах',
    unmuteHaptics: 'Хэв мэдрэлцийг нээх',
    openSettings: 'Тохиргоо нээх',
    openStarmap: 'Санах ойн зураглал нээх',
    openKeybinds: 'Гарын товчлолууд',
    layoutEditor: 'Байрлалын редактор',
    layoutEditorTitle: 'Байрлалын редактор — ⌘-дээр дарж байрлалыг сэргээнэ',
    minimize: 'Багасгах',
    maximize: 'Томруулах',
    closeWindow: 'Хаах'
  },
  skills: {
    tabSkills: 'Ур чадварууд',
    tabToolsets: 'Хэрэгсүүд',
    tabHub: 'Hub үзэх',
    all: 'Бүх',
    searchSkills: 'Ур чадварууды хайх...',
    searchToolsets: 'Хэрэгсүүдийг хайх...',
    refresh: 'Ур чадварууды шинэчлэх',
    refreshing: 'Ур чадварууды шинэчилж байна',
    loading: 'Боломжуудыг ачаалж байна...',
    noSkillsTitle: 'Ур чадвар олдсонгүй',
    noSkillsDesc: 'Илүү өргөн хайлт эсвэл өөр ангилал хэрэглээрэй.',
    noToolsetsTitle: 'Хэрэгслийн олонлог олдсонгүй',
    noToolsetsDesc: 'Илүү өргөн хайлтын асуулга хэрэглээрэй.',
    noDescription: 'Тайлбаргүй.',
    configured: 'Тохируулсан',
    needsKeys: 'Түлхүүр хэрэгтэй',
    visionModelHint:
      'Дүрслэл нь туслах загварын тохируулгыг ашиглана — зураг дээр ажиллах загварыг энд тус бүрийн хангамжаар сонгохгүй, тэнд сонгоно.',
    visionModelLink: 'Тохиргоо → Загварууд дахь дүрслэлийн загварыг сонгоно уу',
    skillsLoadFailed: 'Ур чадваруудыг ачаалахтад алдаа гарлаа',
    toolsetsRefreshFailed: 'Хэрэгслийн олонлогуудыг шинэчлэхэд алдаа гарлаа',
    skillEnabled: 'Ур чадвар нээлттэй болсон',
    skillDisabled: 'Ур чадвар хаалттай болсон',
    toolsetEnabled: 'Хэрэгслийн олонлог нээлттэй болсон',
    toolsetDisabled: 'Хэрэгслийн олонлог хаалттай болсон',
    sortMostUsed: 'Хамгийн их ашиглагдсан',
    sortMostUsedDesc: '↓ Хамгийн их ашиглагдсан',
    sortLeastUsedAsc: '↑ Хамгийн цөөн ашиглагдсан',
    enableAll: 'Бүгдийг нээх',
    disableAll: 'Бүгдийг хаах',
    disableUnused: 'Ашиглагдаагүйг хаах',
    bulkNoChange: 'Өөрчлөх зүйлгүй.',
    provenance: {
      agent: 'Сурсан',
      bundled: 'Суурилуулсан',
      hub: 'Төв'
    },
    changesApplyNewSessions: 'Өөрчлөлтүүд шинэ сессид хамаарна.',
    skillUpdated: 'Ур чадварыг шинэчлээд',
    edit: 'Засах',
    archive: 'Архивлах',
    skillArchivedTitle: 'Ур чадварыг архивлав',
    skillArchivedMessage: '`openamer curator restore`-ээр сэргээж болно.',
    hub: {
      searchPlaceholder: 'Ур чадварын төвийг хайх',
      search: 'Хайх',
      searching: 'Хайж байна...',
      connectingHubs: 'Ур чадварын төвүүдэд холбогдож байна...',
      connectedHubs: 'Холбогдсон төвүүд:',
      featured: 'Онцгой ур чадварууд',
      landingHint:
        'Төвийг хайж, албан ёсны индекс, GitHub болон нийгмийн эх сурвалжуудаас суурилуулж болох ур чадваруудыг үзэх.',
      noResults: 'Төв дээр тохирох ур чадварыг олсонгүй.',
      installed: 'Суурилуулсан',
      install: 'Суурилуулах',
      installing: 'Суурилуулж байна...',
      uninstall: 'Устгах',
      uninstalling: 'Устгаж байна...',
      updateAll: 'Суурилуулсан ур чадварыг шинэчлэх',
      updating: 'Шинэчилж байна...',
      preview: 'Харах',
      scan: 'Шалгах',
      scanning: 'Шалгаж байна...',
      close: 'Хаах',
      files: 'Файлүүд',
      noReadme: 'Энэ ур чадварын `SKILL.md` үзэх хувилбар байхгүй.',
      trust: {
        builtin: 'Ур нэгдсэн',
        trusted: 'Итгэмжлэгдсэн',
        community: 'Нийтийн'
      },
      verdictSafe: 'Аюулгүй',
      verdictCaution: 'Анхаарах',
      verdictDangerous: 'Аюултай',
      policyAllow: 'Суурилуулах зөвшөөрөгдөнө',
      policyAsk: 'Суурилуулахын өмнө шалгах',
      policyBlock: 'Бодлогоор суурилуулалт хоригдсон',
      noFindings: 'Аюулгүйлгийн асуудал олдсонгүй.',
      updateStarted: 'Суурилуулсан ур чадваруудыг шинэчилж байна...',
      actionFailed: 'Ур чадварын үйлдэл амжилтгүй боллоо',
      resultCount: (count, ms) => `${count} үр дүн${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Хугацаа дууссан: ${sources}`,
      findings: count => `${count} хайж байна${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} суулгаж байна...`,
      uninstallStarted: name => `${name} устгаж байна...`,
      actionLog: 'Үйлдлийн лог',
      loadFailed: 'Skill hub ачаалахад алдаа гарлаа',
      previewFailed: 'Skill preview ажиллахад алдаа гарлаа',
      scanFailed: 'Эрсдэл сканирлахдаа алдаа гарлаа',
      searchFailed: 'Хаб хайлт амжилтгүй'
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} toolsets идэвхжүүлэгдлээ`,
    configureToolset: label => `${label} тохируулах`,
    toggleToolset: label => `${label} toolset вкл/асалгах`,
    appliesToNewSessions: name => `${name} шинэ сессүүдэд хэрэгжнэ.`,
    failedToUpdate: name => `${name} шинэчлэхэд алдаа гарлаа`,
    sortAlpha: 'А–Я',
    bulkUpdated: count => `Шинэ сессүүдэд ${count} ${count === 1 ? 'item' : 'items'} шинэчлэгдлээ.`,
    usageCount: count => `ашиглагдсан ${count}×`,
    emptyNoneFound: noun => `${noun} олдсонгүй`,
    emptyNothingMatches: query => `“${query}”-тай таарч байгаа юм алга`,
    emptyNoneAvailable: noun => `${noun} одоогоор боломжгүй.`,
    tabPlugins: 'Нэмэлтүүд',
    searchPlugins: 'Нэмэлт хайх...',
    pluginsCount: n => `${n} залгаас`,
    pluginsEmptyTitle: 'Нэмэлт олдсонгүй',
    pluginsEmptyDesc: 'Дээрх Git репозиториос суулгана уу — агент нэмэлтүүд идэвхжүүлэх хүртэл ажиллахгүй.',
    pluginsNoMatch: 'Хайлттай тохирох нэмэлт олдсонгүй',
    pluginsLoadFailed: 'Нэмэлтүүдийг ачаалж чадсангүй',
    pluginsInstall: 'Суулгах',
    pluginsInstallOk: name => `"${name}" нэмэлт суурилаа`,
    pluginsInstallFailed: 'Суулгалт амжилтгүй боллоо',
    pluginsInstallPlaceholder: 'эзэмшигч/репо эсвэл https://github.com/эзэмшигч/репо',
    pluginsRescan: 'Дахин шинэчлэх',
    pluginsRescanFailed: 'Дахин шинэчлэх үйлдэл амжилтгүй боллоо',
    pluginsStatusDisabled: 'идэвхгүй',
    pluginsStatusEnabled: 'идэвхтэй',
    pluginsSearchFailed: 'GitHub хайлт амжилтгүй боллоо',
    pluginsDiscoverAction: query => `"${query}"-ийг GitHub-ээс хайх`,
    pluginsDiscoverResults: (n, query) => `${n} "${query}"-д зориулсан openamer-plugin шошготой репозиторууд`,
    pluginsDiscoverEmpty: query =>
      `"${query}"-ийг GitHub-ээс олдсонгүй — хайлт нь зөвхөн openamer-plugin сэдэвтэй репозиторуудыг олдог бөгөөд нэвтрээгүй GitHub хайлт нь хязгаарлалттай байдаг. Үүний оронд дээрх хэсэгт эзэмшигч/репо-г нарийн зааж суулгана уу.`,
    pluginsStatusInactive: 'идэвхгүй',
    pluginsToggleFailed: 'Нэмэлтийн төлөвийг өөрчилж чадсангүй'
  },
  commandCenter: {
    maintenance: {
      viewLog: 'Үйлдлийн түүх',
      runOps: 'Оношилгоо',
      doctor: 'Оношилгоо ажиллуулах',
      doctorDesc: 'Суулгалт, тохиргоо, үйлчилгээ үзүүлэгчдийг шалгах',
      securityAudit: 'Аюулгүй байдлын шалгалт',
      securityAuditDesc: 'Тохиргоо болон ур чадваруудаас эрсдэлтэй тохируулгыг шалгах',
      backup: 'Нөөц хуулбар үүсгэх',
      backupDesc: 'Тохиргоо, санамж, ур чадвар, сессүүдийг шахаж архивлах',
      debugShare: 'Алдаа оношлох мэдээлэл хуваалцах',
      debugShareDesc:
        'Нууц мэдээллийг арилгасан тайлан, бүртгэлийг байршуулж, хуваалцах холбоос авах (6 цагийн дараа автоматаар устгана)',
      debugShareRunning: 'Оношилгооны тайланг байршуулж байна...',
      debugShareLinks: 'Хуваалцах холбоосууд',
      debugShareFailed: 'Оношилгооны мэдээллийг хуваалцаж чадсангүй',
      copyLink: 'Холбоос хуулах',
      linkCopied: 'Холбоосыг хууллаа',
      curator: 'Ур чадварын зохицуулагч',
      curatorDesc: 'Агентын үүсгэсэн хуучирсан ур чадваруудыг архивлах далд шалгалт',
      curatorPaused: 'Түр зогссон',
      curatorActive: 'Идэвхтэй',
      curatorDisabled: 'Идэвхгүй',
      curatorLastRun: when => `Сүүлд ажилласан ${when}`,
      curatorNeverRan: 'Огт ажиллаагүй',
      pause: 'Түр зогсоох',
      resume: 'Үргэлжлүүлэх',
      runNow: 'Одоо ажиллуулах',
      memoryData: 'Санах ойн өгөгдөл',
      memoryDataDesc: 'Суурилсан санамжийн файлуудыг сесс бүрд оруулна',
      memoryProvider: name => `Идэвхтэй үйлчилгээ үзүүлэгч: ${name}`,
      builtinMemory: 'суурилсан',
      memoryFile: 'Агентын санамж (MEMORY.md)',
      userFile: 'Хэрэглэгчийн танилцуулга (USER.md)',
      bytes: size => size,
      empty: 'хоосон',
      resetMemory: 'Санамжийг анхны төлөвт оруулах',
      resetUser: 'Танилцуулгыг анхны төлөвт оруулах',
      resetAll: 'Хоёуланг нь анхны төлөвт оруулах',
      resetConfirm: target => `${target}-г устгах уу? Энэ үйлдлийг буцаах боломжгүй.`,
      resetDone: files => `${files}-г устгалаа.`,
      resetFailed: 'Санамжийг анхны төлөвт оруулж чадсангүй',
      actionStarted: name => `${name} эхэллээ — бүртгэлийг дагаж байна...`,
      actionFailed: name => `${name} эхэлж чадсангүй`,
      running: 'Ажиллаж байна...'
    },
    close: 'Командын төв хаах',
    paletteTitle: 'Командын палитр',
    back: 'Буцах',
    searchPlaceholder: 'Сесс, үзэлт, үйлдлүүд хайх',
    goTo: 'Очих',
    goToSession: 'Сесс руу очих',
    branches: 'Салбарууд',
    commands: 'Командууд',
    startInBranch: branch => `${branch}-д шинэ ярилцлага`,
    commandCenter: 'Командын төв',
    appearance: 'Газраа',
    settings: 'Тохиргоо',
    changeTheme: 'Тема солих',
    changeColorMode: 'Өнгөний горим солих…',
    pets: {
      title: 'Амьтнууд',
      placeholder: 'Амьтнууд хайх…',
      loading: 'Петдекс галлери ачааллаж байна…',
      error: 'Петдекс галлери руу хүрч чадсангүй.',
      staleBackend: 'OpenAmer-ийг дахин эхлүүлж амьтнуудыг ашиглана уу — бэкенд энэ функционаас өмнө бий болсон.',
      empty: 'Тохирох амьтан байхгүй.',
      turnOff: 'Идэвхгүй болгох',
      turnOn: 'Идэвхжүүлэх',
      installed: 'Суулгагдсан',
      generatedTag: 'Үүсгэгдсэн',
      adoptFailed: 'Тэр амьтныг бариж чадсангүй.',
      toggleFailed: 'Амьтныг өөрчлөх чадсангүй.',
      noneAvailable: 'Боломжит тэжээвэр амьтан алга — суулгахын тулд доороос сонгоно уу.'
    },
    generatePet: {
      title: 'Тэжээвэр амьтан үүсгэх',
      placeholder: 'Үүсгэх амьтныг тодорхойлно уу...',
      promptHint: 'Тодорхойлолт бичээд Enter дарж дөрвөн хувилбар гаргана уу.',
      readyHint: 'Enter дарж тодорхойлтын дагуу дөрвөн хувилбар гаргана уу.',
      generate: 'Үүсгэх',
      generating: 'Үүсгэж байна...',
      retry: 'Дахин оролдох',
      hatch: 'Ургуулах',
      spawning: 'Үүсгэж байна...',
      hatching: 'Тэжээвэр амьтныг ургуулж байна...',
      hatchingSub: 'Амьлуулж байна...',
      hatched: 'Ургууллаа!',
      hatchRow: (_state, done, total) => `${done} / ${total} кадрыг зурж байна...`,
      hatchComposing: 'Угсарч байна...',
      hatchSaving: 'Бага зэрэг үлдлээ...',
      namePlaceholder: 'Амьтныгаа нэрлэх',
      staleBackend: 'Тэжээвэр амьтан үүсгэхийн тулд OpenAmer-ийг шинэчлээрэй.',
      backgroundHint: 'Үүнийг хааж болно — OpenAmer бэлэн болох үед мэдэгдэнэ.',
      slowProviderHint: 'Энэ нь хэдэн минут хэргэж магадгүй',
      remix: 'Өөрчлөх',
      remixConfirmTitle: 'Энэхүү төрхийг өөрчлөх үү?',
      remixConfirmBody: 'Энэ нь тухайн төрхийг суурь болгон шинээр хувилбарууд үүсгэнэ. Хэдэн минут хэргэж магадгүй.',
      genericError: 'Үүсгэхэд алдаа гарлаа — дахин оролдох эсвэл санал болгосноос сонгоно уу.',
      referenceImageTooLarge: 'Лавлах зураг хэтэрхий том байна. 16 МБ-аас бага зураг ашиглана уу.',
      referenceImageInvalid: 'Лавлах зургийг уншиж чадсангүй. PNG, JPG, WebP эсвэл GIF ашиглана уу.',
      adopt: 'Үрүүлж авах',
      startOver: 'Эхнээс нь эхлэх'
    },
    installTheme: {
      title: 'Сэдэв суулгах...',
      pageTitle: 'Сэдэв суулгах',
      placeholder: 'VS Code Marketplace-ээс хайх...',
      loading: 'Marketplace-ээс хайж байна...',
      error: 'Marketplace-тэй холбогдож чадсангүй.',
      empty: 'Тохирох сэдэв олдсонгүй.',
      install: 'Суулгах',
      installing: 'Суулгаж байна...',
      installed: 'Суулгасан',
      installs: count => `${count} удаа суулгасан`
    },
    settingsFields: 'Тохиргооны талбарууд',
    mcpServers: 'MCP серверүүд',
    archivedChats: 'Архивлах чатууд',
    sections: {
      maintenance: 'Засвар үйлчилгээ',
      sessions: 'Сешнүүд',
      system: 'Систем',
      usage: 'Ашиглалт'
    },
    sectionDescriptions: {
      maintenance: 'Диагностик, нөөцлөлт, куратор болон санах ойн өгөгдөл',
      sessions: 'Сессүүдийг хайх, удирдах',
      system: 'Төлөв, лог болон системийн үйлдлүүд',
      usage: 'Токен, зардал болон ур чадварын идэвх'
    },
    nav: {
      newChat: {
        title: 'Шинэ сесс',
        detail: 'Шинэ сесс эхлүүлэх'
      },
      settings: {
        title: 'Тохиргоо',
        detail: 'OpenAmer десктопыг тохируулах'
      },
      skills: {
        title: 'Боломжууд',
        detail: 'Ур чадвар, хэрэгсэл болон MCP серверүүд'
      },
      messaging: {
        title: 'Зурвас',
        detail: 'Telegram, Slack, Discord болон бусдыг тохируулах'
      },
      artifacts: {
        title: 'Үүсгэсэн файлууд',
        detail: 'Үүссэн үр дүнгүүдийг үзэх'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Сессийн хэсэг',
        detail: 'Сессүүдийг хайх, бэхлэх, удирдах'
      },
      system: {
        title: 'Системийн хэсэг',
        detail: 'Гейтвэйн төлөв, лог, дахин ачаалах/шинэчлэх'
      },
      usage: {
        title: 'Ашиглалтын хэсэг',
        detail: 'Токен, зардал болон ур чадварын идэвх'
      }
    },
    providerNavigate: 'Шилжих',
    providerSessions: 'Сешнүүд',
    refresh: 'Сэргээх',
    refreshing: 'Сэргээж байна...',
    noResults: 'Тохирох үр дүн олдсонгүй.',
    pinSession: 'Сешнийг бэхлэх',
    unpinSession: 'Сешний бэхэлгээг цуцлах',
    exportSession: 'Сешнийг экспортлох',
    deleteSession: 'Сешнийг устгах',
    noSessions: 'Одоогоор харилцан яриа алга.',
    gatewayRunning: 'Мессежийн гарц ажиллаж байна',
    gatewayStopped: 'Мессежийн гарц зогссон',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Идэвхтэй харилцан яриа ${count}`,
    restartGateway: 'Гарцыг дахин эхлүүлэх',
    gatewayRestartFailed: 'Гарцыг дахин эхлүүлж чадсангүй.',
    updateOpenAmer: 'OpenAmer-ийг шинэчлэх',
    actionRunning: 'ажиллаж байна',
    actionDone: 'дууссан',
    actionFailed: 'амжилтгүй',
    actionStartedWaiting: 'Үйлдэл эхэлсэн, төлөвийг хүлээж байна...',
    loadingStatus: 'Төлөвийг ачаалж байна...',
    recentLogs: 'Сүүлийн бүртгэлүүд',
    noLogs: 'Бүртгэл хараахан ачаалаагүй.',
    days: count => `${count}ө`,
    statSessions: 'Сеансууд',
    statApiCalls: 'API дуудлагууд',
    statTokens: 'Оролт/гаралтын токенууд',
    statCost: 'Тооцоолсон зардал',
    actualCost: cost => `бодит ${cost}`,
    loadingUsage: 'Хэрэглээг ачаалж байна...',
    noUsage: period => `Сүүлийн ${period} хоногт хэрэглээ алга.`,
    retry: 'Дахин оролдох',
    dailyTokens: 'Өдрийн токенууд',
    input: 'оролт',
    output: 'гаралт',
    noDailyActivity: 'Өдрийн идэвх алга.',
    topModels: 'Тэргүүлэх загварууд',
    noModelUsage: 'Загвар ашиглаагүй байна.',
    topSkills: 'Тэргүүлэх ур чадварууд',
    noSkillActivity: 'Ур чадвар ашиглаагүй байна.',
    actions: count => `${count} үйлдэл`,
    logFile: 'Бүртгэлийн файл',
    logLevel: 'Түвшин',
    logSearchPlaceholder: 'Бүртгэлийн мөрүүдийг шүүх...'
  },
  messaging: {
    search: 'Мессеж хайх...',
    loading: 'Мессежлэх платформыг ачаалж байна...',
    loadFailed: 'Мессежлэх платформыг ачаалах боломжгүй боллоо',
    states: {
      connected: 'Холбогдсон',
      connecting: 'Холбогдож байна',
      disabled: 'Идэвхгүй',
      fatal: 'Алдаа',
      gateway_stopped: 'Мессежлэх шлюз зогссон',
      not_configured: 'Тохируулах шаардлагатай',
      pending_restart: 'Дахин эхлүүлэх шаардлагатай',
      retrying: 'Дахин оролдож байна',
      startup_failed: 'Эхлэлт амжилтгүй боллоо'
    },
    unknown: 'Тодорхойгүй',
    hintPendingRestart: 'Энэ өөрчлөлтийг хэрэглэхийн тулд статус мөрөөс шлюзийг дахин эхлүүлнэ.',
    hintGatewayStopped: 'Холбохын тулд статус мөрөөс шлюзийг эхлүүлнэ.',
    credentialsSet: 'Баримт бичиг тохируулсан',
    needsSetup: 'Тохируулах шаардлагатай',
    gatewayStopped: 'Мессежлэх шлюз зогссон',
    getCredentials: 'Баримт бичиг авах',
    openSetupGuide: 'Тохируулах заавар нээх',
    required: 'Шаардлагатай',
    recommended: 'Зөвлөмж',
    noTokenNeeded:
      'Энэ платформын тохируулалтад токен хэрэглэх шаардлагагүй. Дээрх тохируулах зааврыг дагаад доорхыг идэвхжүүлнэ.',
    enabled: 'Идэвхтэй',
    disabled: 'Идэвхгүй',
    unsavedChanges: 'Хадгалаагүй өөрчлөлт',
    saving: 'Хадгалж байна...',
    saveChanges: 'Өөрчлөлтийг хадгалах',
    saved: 'Хадгалсан',
    replaceValue: 'Одоогийн утгыг солих',
    openDocs: 'Баримт бичиг нээх',
    restartToApply: 'Энэ өөрчлөлт нь шлюзийг дахин эхлүүлсний дараа хүчин төгөлдөр болно.',
    restartToReconnect: 'Шинэ баримт бичиг нь шлюзийг дахин эхлүүлсний дараа хүчин төгөлдөр болно.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Ботны токен',
        help: '@BotFather-аар бот үүсгээд өгсөн токеныг хувилах.',
        placeholder: 'Telegram ботны токен хувилах'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Зөвшөөрсөн Telegram хэрэглэгчийн ID',
        help: 'Зөвлөмж. @userinfobot-оос авсан таслалд хувилсан тоон ID. Үүнийг тохируулахгүй бол хэн нь ч таны боттой шуудангаар чадах болно.'
      },
      TELEGRAM_PROXY: {
        label: 'Прокси URL',
        help: 'Зөвхөн Телеграмыг хаасан сүлжээнд шаардлагатай.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Ботын токен',
        help: 'Дискордын хөгжүүлэгчийн порталд апп үүсгэж, бот нэмээд токеныг нь хуулж тавина уу.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн Дискорд хэрэглэгчдийн ID',
        help: 'Зөвлөж байна. Дискорд хэрэглэгчдийн ID-г таслалаар тусгаарлана уу.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Хариулах горим',
        help: 'Эхнийх, бүгд эсвэл унтраах.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Дискордын бүх хэрэглэгчийг зөвшөөрөх',
        help: 'Зөвхөн хөгжүүлэлтэд. Идэвхжүүлбэл хэн ч зөвшөөрөгдсөн жагсаалтад байхгүйгээр бот руу хувийн зурвас илгээх боломжтой.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Үндсэн сувгийн ID',
        help: 'Ботын санаачлан зурвас илгээх суваг (хуваарьт даалгаврын үр дүн, сануулга).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Үндсэн сувгийн нэр',
        help: 'Бүртгэл болон төлөвийн мэдээлэлд харуулах үндсэн сувгийн нэр.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'АйМессежийн бүх хэрэглэгчийг зөвшөөрөх',
        help: 'Идэвхжүүлбэл БлюБаблсын зөвшөөрөгдсөн жагсаалтыг шалгахгүй.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Маттермостын бүх хэрэглэгчийг зөвшөөрөх'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Үндсэн суваг'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ-ийн бүх хэрэглэгчийг зөвшөөрөх'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ-ийн үндсэн суваг',
        help: 'Хуваарьт даалгаврын үр дүнг илгээх өгөгдмөл суваг эсвэл бүлэг.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ үндсэн сувгийн нэр'
      },
      SLACK_BOT_TOKEN: {
        label: 'Слак ботын токен',
        help: 'Слак аппыг суулгасны дараа OAuth ба зөвшөөрөл хэсгээс ботын токеныг ашиглана уу.',
        placeholder: 'Слак ботын токеныг буулгана уу'
      },
      SLACK_APP_TOKEN: {
        label: 'Слак аппын токен',
        help: 'Сокет горимд шаардлагатай аппын түвшний токеныг ашиглана уу.',
        placeholder: 'Слак аппын токеныг буулгана уу'
      },
      SLACK_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн Слак хэрэглэгчдийн таних дугаар',
        help: 'Зөвлөж байна. Слак хэрэглэгчдийн таних дугаарыг таслалаар тусгаарлана уу.'
      },
      MATTERMOST_URL: {
        label: 'Серверийн URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Ботын токен'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн хэрэглэгчийн ID',
        help: 'Зөвлөмж: Маттермостын хэрэглэгчийн ID-нуудыг таслалаар тусгаарлана.'
      },
      MATRIX_HOMESERVER: {
        label: 'Үндсэн серверийн URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Хандалтын токен'
      },
      MATRIX_USER_ID: {
        label: 'Ботын хэрэглэгчийн ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн Матрикс хэрэглэгчийн ID',
        help: 'Зөвлөмж: @хэрэглэгч:сервер хэлбэрийн хэрэглэгчийн ID-нуудыг таслалаар тусгаарлана.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Сигнал гүүрийн URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'Ажиллаж буй Сигналын командын мөрийн REST гүүрийн URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Утасны дугаар',
        help: 'Таны сигнал-кли холбогчид бүртгэлтэй дугаар.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн Сигнал хэрэглэгчид',
        help: 'Зөвлөж байна. Сигналын таних дугааруудыг таслалаар тусгаарлана.'
      },
      WHATSAPP_ENABLED: {
        label: 'ВотсАпп холбогчийг идэвхжүүлэх',
        help: 'Доорх сэлгүүрээр автоматаар тохируулна. Шаардлагатайг нь мэдэж байгаа үед л өөрчилнө үү.'
      },
      WHATSAPP_MODE: {
        label: 'Холбогчийн горим'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Зөвшөөрөгдсөн ВотсАпп хэрэглэгчид',
        help: 'Зөвлөж байна. Утасны дугаар эсвэл ВотсАппын таних дугааруудыг таслалаар тусгаарлана.'
      }
    },
    advanced: count => `Нарийвчилсан (${count})`,
    clearField: key => `${key}-г цэвэрлэх`,
    enableAria: name => `${name}-г идэвхжүүлэх`,
    disableAria: name => `${name}-г идэвхгүй болгох`,
    platformEnabled: name => `${name} идэвхжлээ`,
    platformDisabled: name => `${name} идэвхгүй боллоо`,
    setupSaved: name => `${name}-н тохиргоог хадгаллаа`,
    keyCleared: key => `${key}-г цэвэрлэлээ`,
    setupUpdated: name => `${name}-н тохиргоог шинэчиллээ.`,
    failedUpdate: name => `${name}-г шинэчилж чадсангүй`,
    failedSave: name => `${name}-г хадгалж чадсангүй`,
    failedClear: key => `${key}-г цэвэрлэж чадсангүй`,
    platformIntro: {}
  },
  profiles: {
    renaming: 'Нэр өөрчилж байна...',
    created: 'Профайл үүслээ',
    renamed: 'Профайлын нэр өөрчилсөн',
    deleted: 'Профайл устгалаа',
    setupCopied: 'Тохируулын командыг хувирлаа',
    soulSaved: 'SOUL.md хадгаллаа',
    failedLoad: 'Профайлууды ачаалах Failed боллоо',
    failedDelete: 'Профайл устгах Failed боллоо',
    failedCopy: 'Тохируулын командыг хувирлах Failed боллоо',
    failedLoadSoul: 'SOUL.md ачаалах Failed боллоо',
    failedSaveSoul: 'SOUL.md хадгалах Failed боллоо',
    failedCreate: 'Профайл үүсгэх Failed боллоо',
    failedRename: 'Профайлын нэр өөрчих Failed боллоо',
    close: 'Профайлүүдийг хаах',
    nameHint: 'Доогуур үсэг, тоо, таслал, доогуур зураас. Уг нь үсэг эсвэл тоо эхлэх ёстой.',
    title: 'Профайлууд',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Профайл хайх...',
    loading: 'Профайл заграх...',
    newProfile: 'Шинэ профайл',
    allProfiles: 'Бүх профайл',
    showAllProfiles: 'Бүх профайл үзүүлэх',
    switchToProfile: name => `Өөрчлөх ${name}`,
    manageProfiles: 'Профайл удирдах…',
    actionsFor: name => `${name}-н үйлдлүүд`,
    color: 'Өнгө…',
    colorFor: name => `${name}-н өнгө`,
    setColor: color => `${color} өнгө тохируулах`,
    autoColor: 'Авто',
    noProfiles: 'Нэг профайл ч байхгүй.',
    selectPrompt: 'Профайл сонгоод дэлгэрэнгүй үзэх.',
    refresh: 'Профайл шинэчлэх',
    refreshing: 'Профайл шинэчилж байна',
    default: 'хэвийн',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'орчин',
    defaultBadge: 'Анхдагч',
    rename: 'Харилцах',
    renameMenu: 'Харилцах…',
    editSoul: 'SOUL.md-ийг засах…',
    copySetup: 'Тохиргоо хуулж байна',
    copying: 'Хуулж байна...',
    modelLabel: 'Модель',
    skillsLabel: 'Ур чадвар',
    notSet: 'Тохируулагдаагүй',
    soulDesc: 'Энэ профайлд нэгдсэн системийн уриа ба персоны зааварчилгаа.',
    soulOptional: 'заавал биш',
    soulPlaceholder: mode => `Энэ профайлд зориулсан системийн уриа / персоны зааварчилгаа.
${mode}-н үндсэн утгыг хадгалах бол хоосон орхино.`,
    soulPlaceholderCloned: 'хуулах',
    soulPlaceholderEmpty: 'хоосон',
    unsavedChanges: 'Хадгалаагүй өөрчлөлтүүд',
    loadingSoul: 'SOUL.md заграх...',
    emptySoul: 'SOUL.md хоосон — персоныг бичихээс эхлэнэ...',
    saving: 'Хадгалж байна...',
    saveSoul: 'SOUL.md хадгалах',
    deleteTitle: 'Профайл устгах?',
    deleteDescPrefix: 'Энэ нь ',
    deleteDescMid: ' болон түүний ',
    deleteDescSuffix: ' хавтас устгах болно. Энэ үйлдлийг буцаах боломжгүй.',
    deleting: 'Устгаж байна...',
    createDesc: 'Профайлүүд нь OpenAmer-ийн тусдаа орчин: тусдаа тохиргоо, ур чадвар, ба SOUL.md.',
    nameLabel: 'Нэр',
    cloneFrom: 'Хуулах',
    cloneFromNone: 'Хоосон (хоосон)',
    cloneFromDesc: 'Сонгосон эх сурвалжийн профайлаас тохиргоо, ур чадвар, ба SOUL.md хуулж байна.',
    cloneFromDefault: 'Үндсэнээс хуулах',
    cloneFromDefaultDesc: 'Таны үндсэн профайлаас тохиргоо, ур чадвар, ба SOUL.md хуулж байна.',
    invalidName: hint => `Буруу нэр. ${hint}`,
    nameRequired: 'Нэр заавал шаардлагатай.',
    creating: 'Үүсгэж байна...',
    createAction: 'Профайл үүсгэх',
    renameTitle: 'Профайл нэрийг өөрчлөх',
    renameDescPrefix: 'Нэрийг өөрчлөх нь профайл хавтас болон дараах wrapper скриптүүдийг шинэчилнэ: ',
    renameDescSuffix: '.',
    newNameLabel: 'Шинэ нэр'
  },
  cron: {
    close: 'Cron-ийг хаах',
    title: 'Төлөвлөгөөт ажлууд',
    search: 'Cron ажлууды хайх...',
    loading: 'Cron ажлууды ачаалж байна...',
    states: {
      enabled: 'идэвхтэй',
      scheduled: 'төлөвлөгөөт',
      running: 'ажиллаж байна',
      paused: 'түр зогссон',
      disabled: 'идэвхгүй',
      error: 'алдаа',
      completed: 'дууссан'
    },
    deliveryLabels: {
      local: 'Энэ десктоп',
      email: 'Имэйл',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'Өдөр бүр',
      weekdays: 'Ажлын өдрүүдэд',
      weekly: 'Долоо хоног бүр',
      monthly: 'Сар бүр',
      hourly: 'Цаг бүр',
      'every-15-minutes': '15 минут тутам',
      custom: 'Тохируулж'
    },
    scheduleHints: {
      daily: 'Өдөр бүр 9:00 AM үед',
      weekdays: 'Даваа–Баасан 9:00 AM үед',
      weekly: 'Дүрэгжийн бүр 9:00 AM үед',
      monthly: 'Сарын эхний өдөр бүр 9:00 AM үед',
      hourly: 'Цаг бүрийн эхэнд',
      'every-15-minutes': '15 минут тутамд',
      custom: 'Cron синтакс эсвэл энгийн хэл'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    days: {
      '0': 'Ням',
      '1': 'Даваа',
      '2': 'Мягмар',
      '3': 'Лхагва',
      '4': 'Пүрэв',
      '5': 'Баасан',
      '6': 'Бямба',
      '7': 'Ням'
    },
    dayFallback: value => `өдөр ${value}`,
    everyDayAt: time => `Өдөр бүр ${time}-д`,
    weekdaysAt: time => `Ажлын өдрүүдэд ${time}-д`,
    everyDayOfWeekAt: (day, time) => `Бүх ${day} ${time}-д`,
    monthlyOnDayAt: (dayOfMonth, time) => `Сар бүрийн ${dayOfMonth}-ны өдөр ${time}-д`,
    topOfHour: 'Цаг бүрийн эхэнд',
    everyHourAt: minute => `Цаг бүрийн :${minute}-д`,
    newCron: 'Шинэ cron',
    emptyDescNew:
      'Cron илэрхийллээр ажиллах prompt тохируулах. OpenAmer үүнийг ажиллуулж, үр дүнг таны сонгосон газарт илгээх болно.',
    emptyDescSearch: 'Хайлт илүү өргөн хүрээтэй байлгаж үзнэ үү.',
    emptyTitleNew: 'Төлөвлөсөн ажил харагдахгүй байна',
    emptyTitleSearch: 'Тохирох үр дүн алга',
    last: 'Сүүлийн:',
    next: 'Дараагийн:',
    noRuns: 'Ажилласан түүх байхгүй',
    manage: 'Удирдах',
    showRuns: 'Ажиллуулалтыг харах',
    hideRuns: 'Ажиллуулалтыг нуух',
    runHistory: 'Ажиллуулсан түүх',
    actionsFor: title => `${title}-ийн үйлдлүүд`,
    actionsTitle: 'Cron ажлын үйлдлүүд',
    resume: 'Cron-ийг үргэлжлүүлэх',
    pause: 'Cron-ийг түр зогсоох',
    resumeTitle: 'Үргэлжлүүлэх',
    pauseTitle: 'Түр зогсоох',
    triggerNow: 'Одоо ажиллуулах',
    edit: 'Cron-ийг засах',
    deleteTitle: 'Cron ажлыг устгах уу?',
    deleteDescPrefix: 'Энэ нь ',
    deleteDescSuffix: 'гэдгийг бүрмөсөн устгана. Энэ нь шууд зогсох болно.',
    deleting: 'Устгаж байна...',
    resumed: 'Cron үргэлжлээ',
    paused: 'Cron түр зогссон',
    triggered: 'Cron ажиллалаа',
    deleted: 'Cron устгагдлаа',
    created: 'Cron үүслээ',
    updated: 'Cron шинэчлэгдлээ',
    failedLoad: 'Cron ажлуудыг ачаалах боломжгүй боллоо',
    failedUpdate: 'Cron ажлыг шинэчлэх боломжгүй боллоо',
    failedTrigger: 'Cron ажлыг ажиллуулах боломжгүй боллоо',
    failedDelete: 'Cron ажлыг устгах боломжгүй боллоо',
    failedSave: 'Cron ажлыг хадгалах боломжгүй боллоо',
    editTitle: 'Cron ажлыг засах',
    createTitle: 'Шинэ cron даалгавар',
    editDesc: 'Хуваарь, заавар эсвэл хүлээн авагчийг шинэчлэх. Өөрчлөлтүүд дараагийн ажиллагаанаас эхлэн хэрэгжинэ.',
    createDesc:
      'Зааврыг автоматаар ажиллуулах хуваарь төлөвлөх. Cron синтакс эсвэл "15 минут тутамд" гэх мэт энгийн хэллэг ашиглана уу.',
    nameLabel: 'Нэр',
    namePlaceholder: 'Өглөөний тойм',
    promptLabel: 'Заавар',
    promptPlaceholder: 'Уншаагүй Slack урсгалуудыг нэгтгэж, шилдэг 5-ыг и-мэйлээр илгээх...',
    frequencyLabel: 'Давтамж',
    deliverLabel: 'Илгээх хаяг',
    deliverNeedsHomeChannel: 'эхлээд үндсэн суваг тохируулна уу',
    modelLabel: 'Загвар',
    modelDefault: 'Үндсэн (ерөнхий загвар)',
    customScheduleLabel: 'Өөрийн хуваарь',
    customPlaceholder: '0 9 * * * эсвэл ажлын өдрүүдэд 09:00 цагт',
    customHint: 'Cron илэрхийлэл, эсвэл "цаг тутамд" эсвэл "ажлын өдрүүдэд 09:00 цагт" гэх мэт хэллэг.',
    optional: 'Сонголттой',
    promptRequired: 'Заавар шаардлагатай.',
    promptScheduleRequired: 'Заавар болон хуваарь шаардлагатай.',
    scheduleRequired: 'Хуваарь шаардлагатай.',
    scriptOnlyEditHint: 'Зөвхөн скрипт даалгавар (AI зааваргүй). Даалгаврын ID:',
    saveChanges: 'Өөрчлөлтийг хадгалах',
    createAction: 'Cron үүсгэх',
    tabs: {
      jobs: 'Ажлууд',
      blueprints: 'Бэлгэвчүүд'
    },
    blueprints: {
      tab: 'Бэлгэвчүүд',
      startFrom: 'Эхлүүлэх',
      custom: 'Захиалгат',
      subtitle: 'Бэлэн автоматжуулалтууд',
      dialogDesc: 'Дэлгэрэнгүйг бөглөж, хуваариа төлөвлөнө үү.',
      scheduleIt: 'Хуваарлах',
      scheduling: 'Хуваарлаж байна...',
      scheduled: 'Бэлгэвчийг хуваарлалаа',
      loading: 'Бэлгэвчүүдийг ачаалж байна...',
      failedLoad: 'Бэлгэвчүүдийг ачаалах үйлдэл амжилтгүй боллоо',
      emptyTitle: 'Боломжит бэлгэвч байхгүй',
      emptyDesc: 'Энэхүү backend дээр автоматжуулалтын бэлгэвч байхгүй байна.'
    },
    runOk: 'Тийм',
    runFailed: 'Амжилтгүй'
  },
  sidebar: {
    projects: {
      menuDelete: 'Устгах',
      reveal: 'Фолдерт үзүүлэх',
      copyPath: 'Замын хуулбарлах',
      removeFromSidebar: 'Задгай самбараас хучих',
      createFailed: 'Төсөл үүсгэж чадсангүй',
      staleBackend:
        'Төслүүд үүсгэхийн тулд OpenAmer суурь системийг шинэчлээрэй — таны суурь систем энэ десктоп аппаас хуучин байна (Тохиргоо → Шинэчлэл → Суурь систем).',
      deleteConfirm: 'Энэ нь хадгалсан төслийг OpenAmer-ээс хасах болно. Файл, git репозитор, ажлын модод хүрэлцэхгүй.',
      startWork: 'Шинэ ажлын мод',
      newWorktreeTitle: 'Шинэ ажлын мод',
      newWorktreeDesc: 'Энэ ажлын модны бранчийн нэрийг оруулна уу.',
      branchPlaceholder: 'жишээ: my-feature',
      baseBranchPlaceholder: 'Бранч хайх…',
      baseBranchNone: 'Бранч олдсонгүй',
      startWorkFailed: 'Ажлын мод үүсгэж чадсангүй',
      convertBranch: 'Бранч хувиргах…',
      convertBranchTitle: 'Бранч хувиргах',
      convertBranchDesc: 'Checkout хийсэн бранчийг нээх эсвэл боломжит бранчийн ажлын мод үүсгэх.',
      convertBranchPlaceholder: 'Бранч хайх…',
      convertBranchInstead: 'Байгаа бранчийг хувиргах',
      branchOpenExisting: 'нээх',
      branchSwitchHome: 'гэрийн руу шилжих',
      branchCreateWorktree: 'шинэ ажлын мод',
      branchesLoading: 'Бранч ачаалж байна…',
      noBranches: 'Бранч олдсонгүй',
      removeWorktree: 'Ажлын модыг хасах',
      removeWorktreeFailed: 'Ажлын модыг хасаж чадсангүй (commit хийгээгүй өөрчлөлт байна уу?)',
      removeWorktreeConfirm:
        'Үүнийг git-ээс хасах (ажлын модны фолдер устана; бранч хэвээр үлдэнэ) эсвэл зөвхөн мөрийг задгай самбараас хучиж ажлын модууд диск дээр үлдээнэ.',
      removeWorktreeDirty:
        'Энэ ажлын модод commit хийгээгүй өөрчлөлт байна. Хүчээр хасах (өөрчлөлтүүдийг устгана) эсвэл зөвхөн мөрийг хучиж диск дээр үлдээнэ.',
      forceRemove: 'Хүчээр хасах',
      back: 'Бүх төсөл',
      sectionLabel: 'Төслүүд',
      newButton: 'Шинэ төсөл',
      createTitle: 'Шинэ төсөл',
      createDesc: 'Workspace нэр өгөөд нэг буюу хэдэн фолдер нэмээрэй.',
      renameTitle: 'Төслийн нэрийг өөрчлэх',
      addFolderTitle: 'Фолдер нэмэх',
      namePlaceholder: 'жишээ нь Skunkworks',
      foldersLabel: 'Фолдерууд',
      ideaLabel: 'Санаа',
      ideaPlaceholder: 'Энэ төсөл юуны тухай вэ? (IDEA.md файлд хадгалагдана)',
      ideaGenerate: 'Санаа гаргах',
      ideaGenerating: 'Үүсгэж байна…',
      ideaShuffle: 'Загваруудыг солих',
      noFolders: 'Фолдер нэмээгүй байна.',
      addFolder: 'Фолдер нэмэх',
      primaryBadge: 'үндсэн',
      removeFolder: 'Хасах',
      create: 'Үүсгэх',
      menu: 'Төслийн үйлдлүүд',
      menuRename: 'Нэр өөрчлэх',
      menuAppearance: 'Харагдац',
      noColor: 'Өнгө байхгүй',
      menuAddFolder: 'Фолдер нэмэх',
      menuSetActive: 'Идэвхтэй болгох',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label}-ийг нээх`,
      reorder: label => `${label}-ийн дарааллыг өөрчлэх`,
      toggle: label => `${label} сэссийг асаах/унтраах`
    },
    loading: 'Ачаалж байна…',
    loadMore: 'Илүү ачаалах',
    row: {
      pin: 'Тогтоох',
      unpin: 'Тогтоосноос хасах',
      copyId: 'ID хуулбарлах',
      export: 'Экспорт',
      branchFrom: 'Бранч',
      rename: 'Нэр өөрчлөх',
      archive: 'Архивлах',
      newWindow: 'Шинэ цонх',
      hideTabBar: 'Табын мөрийг нуулах',
      openInNewTab: 'Шинэ табд нээх',
      openInSplit: 'Хуваах',
      copyIdFailed: 'Session ID-г хуулж чадсангүй',
      sessionActions: 'Session-ийн үйлдлүүд',
      sessionRunning: 'Session ажиллаж байна',
      needsInput: 'Таны оролт шаардлагатай',
      waitingForAnswer: 'Таны хариуг хүлээж байна',
      finishedUnread: 'Дууссан — ундаагүй',
      backgroundRunning: 'Арын дэвсгэр ажил ажиллаж байна',
      renamed: 'Нэр сольсон',
      renameFailed: 'Нэр солиход алдаа гарлаа',
      renameTitle: 'Session-ийн нэрийг солих',
      renameDesc: 'Энэ чаттад сэтгэгдэхүйц нэр өг. Хоосон бол тэмдэглэгээг цээрлэнэ.',
      untitledPlaceholder: 'Нэргүй session',
      ageNow: 'одоо',
      ageDay: 'хон',
      ageHour: 'ц',
      ageMin: 'м',
      actionsFor: title => `${title}-ийн үйлдлүүд`,
      handoffOrigin: platform => `${platform}-ээс шилжсэн`,
      ownedByProfile: profile => `Профайл: ${profile}`,
      untitledChat: id => `${id} чат`
    },
    dateDivider: {
      today: 'Өнөөдрийн өргөлцөх',
      yesterday: 'Өчигдөр',
      thisWeek: 'Энэ долоо хоногийн эхэнд',
      lastWeek: 'Өнгөрсөн долоо хоног',
      thisMonth: 'Энэ сарын эхэнд'
    },
    nav: {
      'new-session': 'Шинэ сешн',
      skills: 'Боломжууд',
      messaging: 'Зурвас илгээх',
      artifacts: 'Артефактууд'
    },
    searchAria: 'Сэссийүүдий хайх',
    searchPlaceholder: 'Сэссийүүдий хайх…',
    clearSearch: 'Хайлтыг цэвэрлэх',
    noMatch: query => `“${query}”-тэй харгалзах сэссий олдсонгүй.`,
    results: 'Үр дүн',
    pinned: 'Бэхтгэсэн',
    sessions: 'Сессүүд',
    cronJobs: 'Cron ажлын',
    groupAriaGrouped: 'Сэссийүүдий нэг жагсаалтад харуулах',
    groupAriaUngrouped: 'Сэссийүүдий workspace-ээр бүлэглэх',
    showProjects: 'Төслүүдий харуулах',
    showSessions: 'Сэссийүүдий харуулах',
    groupTitleGrouped: 'Сэссийн бүлэглэлийг арилгах',
    groupTitleUngrouped: 'Workspace-ээр бүлэглэх',
    allPinned: 'Энд бүгд бэхтгэсэн байна. Чат-ыг сүүлийн хэсэгт харуулахын тулд бэхлээс хасаарай.',
    shiftClickHint: 'Чат бэхтгэхийн тулд Shift-ийг дарж дарна уу',
    noWorkspace: 'Workspace байхгүй',
    noProject: 'Төсөл байхгүй',
    projectEmpty: 'Одоо хараахан сэссий байхгүй',
    noSessions: 'Одоо хараахан сэссий байхгүй',
    newSessionIn: label => `${label}-д шинэ сэссий`,
    showMoreIn: (count, label) => `${count} илүүг ${label}-д харуулах`,
    loadCount: step => `${step} илүү ачаалах`
  },
  composer: {
    message: 'Мессеж',
    placeholderStarting: 'OpenAmer эхэлж байна...',
    placeholderReconnecting: 'OpenAmer-тай дахин холбогдож байна…',
    placeholderFollowUp: 'Дараах мессеж илгээх',
    startVoice: 'Дууны яриа эхлэх',
    queueMessage: 'Мессежийг дараагийн мөрт оруулах',
    steer: 'Одоогийн ажлыг удирдах',
    stop: 'Зогсох',
    send: 'Илгээх',
    speaking: 'Яриж байна',
    transcribing: 'Бичэж байна',
    thinking: 'Бодож байна',
    muted: 'Дуу хаалттай',
    listening: 'Сонсож байна',
    muteMic: 'Микрофон хаах',
    unmuteMic: 'Микрофон нээх',
    wakingProfile: profile => `${profile} сэргэж байна…`,
    newSessionPlaceholders: [
      'Бид юу байгуулж байна вэ?',
      'OpenAmer-д даалгавар өгөх',
      'Юуны тухай бодож байна вэ?',
      'Хэрэгтэй зүйлээ тодорхойлоод өгөөрэй',
      'Юуг нь эхлэх вэ?',
      'Асуутаа асуугаарай',
      'Зорилгоос эхлээрэй'
    ],
    followUpPlaceholders: [
      'Цаашдын зүйл илгээх',
      'Илүү контекст нэм',
      'Хүсэлтийг нарийвчлаа',
      'Дараа нь юу вэ?',
      'Үргэлжлүүл',
      'Улам цааш нь хөгжүүл',
      'Тохируул эсвэл үргэлжлүүл'
    ],
    stopListening: 'Сонсохыг зогсоож илгээ',
    stopShort: 'Зогсоо',
    endConversation: 'Дуут яриаг дуусга',
    endShort: 'Дуусга',
    stopDictation: 'Диктиэйшн зогсоо',
    transcribingDictation: 'Диктиэйшн бичлэгийг бичих',
    voiceDictation: 'Дуу диктиэйшн',
    speakReplies: 'Хариултуудыг дуугаар уншуулах',
    stopSpeakingReplies: 'Хариултуудыг дуугаар уншуулах зогсоо',
    lookupLoading: 'Хайж байна…',
    lookupNoMatches: 'Тохирох зүйл байхгүй.',
    lookupTry: 'Хаал',
    lookupOr: 'эсвэл',
    commonCommands: 'Ердийн командыг',
    hotkeys: 'Хурдан товчлуурууд',
    helpFooter: 'Бүх панелийг нээх · backspace хасах',
    commandDescs: {
      '/help': 'Бүх командыг + хурдан товчлууруудын жагсаалт',
      '/clear': 'Шинэ сессийг эхлүүлэх',
      '/resume': 'Өмнөх сессийг үргэлжлүүлэх',
      '/details': 'Транскриптийн дэлгэрэнгүй түвшинг хянах',
      '/copy': 'Сонгосон эсвэл сүүлийн тусламжийн мессежийг хуулбарлах',
      '/quit': 'OpenAmer-ээс гарах'
    },
    hotkeyDescs: {
      'composer.mention': 'Файлууд, хавтас, URL, git-ийг лавлах',
      'composer.slash': 'Slash командыйн палитр',
      'composer.help': 'Энэ хурдан тусламж (хасахын тулд устга).',
      'composer.sendNewline': 'Илгээх · Shift+Enter шинэ мөр',
      'composer.sendQueued': 'Дараагийн хүлээгдэж буй ходуурыг илгээх',
      'keybinds.openPanel': 'Бүх гарын товчлуурууд',
      'composer.cancel': 'Поповерийг хаах · ажиллуулахыг цуцлах',
      'composer.history': 'Поповер / түүхийг давтах'
    },
    attachUrlTitle: 'URL-ийг хавсаргах',
    attachUrlDesc: 'OpenAmer энэ ходуурын контекст болгон хуудсыг татаж авна.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Бүх URL-ийг оруулна, жишээ нь ',
    attach: 'Хавсаргах',
    queued: count => `${count} Дараалалд`,
    queuedPaused: count => `${count} Дараалалд — түр зогссон`,
    attachmentOnly: 'Зөвхөн хавсаргалтай ходуур',
    emptyTurn: 'Хоосон ходуур',
    attachments: count => `${count} хавсралт${count === 1 ? '' : 's'}`,
    editingInComposer: 'Композиер дээр засварлах',
    editingQueuedInComposer: 'Композиер дээр хүлээгдэж буй ходуурыг засварлах',
    queueEdit: 'Засварлах',
    queueSendNext: 'Дараагийн',
    queueSend: 'Илгээх',
    queueDelete: 'Устгах',
    queueResume: 'Үргэлжлүүлэх',
    queueResumeTip: 'Зогсоосон үед зогссон — хүлээгдэж буй ходуурыг илгээх үргэлжлүүлэх',
    queueStuckTitle: 'Хүлээгдэж буй мессеж илгээгдээгүй',
    queueStuckBody:
      'Хүлээгдэж буй ходуур илгээхэд үргэлж алдаж байна. Тэр нь одоо ч хүлээгдэж буй жагсаалтад байна — дахин илгээж үзээрэй.',
    previewUnavailable: 'Урьдчилан харах боломжгүй',
    previewLabel: label => `Урьдчилан харах ${label}`,
    couldNotPreview: label => `Урьдчилан харах боломжгүй ${label}`,
    removeAttachment: label => `Устгах ${label}`,
    dictating: 'Диктиэйшн',
    preparingAudio: 'Дууны бэлтгэл',
    speakingResponse: 'Хариултыг дуугаар хэлэх',
    readingAloud: 'Дуугаар уншиж байна',
    themeSuggestions: 'Дэлгэцийн загварын санал',
    noMatchingThemes: 'Тохирох загвар байхгүй.',
    themeTryPre: 'Хаал ',
    themeTryPost: '.',
    attachLabel: 'Хавсаргах',
    files: 'Файлууд…',
    folder: 'Хавтас…',
    images: 'Зураг…',
    pasteImage: 'Зураг оруулах',
    url: 'URL…',
    promptSnippets: 'Хүснэгтийн хэсгүүд…',
    tipPre: 'Зөвлөмж: бичнэ үү ',
    tipPost: ' файлуудыг нэгтгэхийн тулд',
    snippetsTitle: 'Промптын хэсгүүд',
    snippetsDesc: 'Эхлэх промптыг сонгоод бичих хэсэгт оруулна уу.',
    dropFiles: 'Хавсаргахын тулд файлуудыг чирж тавина уу.',
    dropSession: 'Энэ чатыг холбохын тулд чирж тавина уу.',
    snippets: {
      codeReview: {
        label: 'Кодын хяналт',
        description: 'Одоогийн өөрчлөлтийг регресс, орхигдсон захын тохиолдол, дутуу тестээр шалгана уу.',
        text: 'Үүнийг алдаа, регресс, дутуу тестүүдэд хянаж үзнэ үү.'
      },
      implementationPlan: {
        label: 'Хэрэгжүүлэх төлөвлөгөө',
        description: 'Кодод хүрэхээс өмнө арга барилаа товчлон тодорхойлж, өөрчлөлтийн хүрээ төвлөрсөн байлгаарай.',
        text: 'Код өөрчлөхөөс өмнө товч хэрэгжүүлэх төлөвлөгөө гаргана уу.'
      },
      explainThis: {
        label: 'Үүнийг тайлбарла',
        description: 'Сонгосон код хэрхэн ажилладагийг тайлбарлаж, гол файлууд руу холбоос өг.',
        text: 'Энэ хэрхэн ажилладагийг тайлбарлаж, гол файлуудыг зааж өгнө үү.'
      }
    },
    promptLab: {
      title: 'Промптын лаборатори',
      description: 'Хайх, сэдвээр үзэх эсвэл өөрийн промптыг хадгалах.',
      searchPlaceholder: 'Промпт олох',
      saved: 'Хадгалсан промптууд',
      savedEmpty: 'Хадгалсан промпт байхгүй',
      topicsTitle: 'Сэдвүүд',
      showLess: 'Бага харуулах',
      showMore: 'Илүү харуулах',
      filterAll: 'Бүгд',
      filterCore: 'OpenAmer',
      filterOwn: 'Миний',
      empty: 'Тохирох промпт байхгүй',
      emptyHint: 'Өөр сэдэв сонгох эсвэл хайлтыг цэвэрлэнэ үү.',
      newPrompt: 'Шинэ промпт',
      newPromptTitle: 'Гарчиг',
      newPromptBody: '[Орлуулагч] бүхий промптын текст',
      savePrompt: 'Промпт хадгалах',
      cancelPrompt: 'Цуцлах',
      bookmark: 'Промптыг тэмдэглэх',
      unsavePrompt: 'Тэмдэглэлийг арилгах',
      removePrompt: 'Промпт устгах',
      suggestedByCore: 'OpenAmer-аас санал болгосон',
      createdByYou: 'Таны бүтээсэн',
      insertHint: 'Промпт дээр дарвал бичих хэсэгт оруулна',
      topics: {
        analyze: 'Шинжлэх',
        ask: 'Асуу',
        assist: 'Туслах',
        followUp: 'Дараалсан ажил',
        code: 'Код',
        create: 'Үүсгэх',
        edit: 'Засах',
        learn: 'Сурах',
        optimize: 'Оновчлох',
        personalize: 'Хувийнчилгах',
        prepare: 'Бэлтгэх',
        troubleshoot: 'Асуудал шийдэх'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] зорилгод AI тусласан шинжилгээ ба гар дүн шинжилгээг харьцуулах: давуу тал, харагдахгүй сул тал, аль арга ямар тохиолдолд илүүтэй.',
          title: 'AI ба гар дүн шинжилгээг харьцуулах'
        },
        'compare-options': {
          body: '[Option A] ба [Option B] сонголтын давуу ба сул талыг [project]-ийн хувьд ижил шалгуураар жагсааж, дараа нь үндэслэлтэй нэгийг зөвлөө.',
          title: 'A ба B сонголтыг жинлэх'
        },
        'compare-history': {
          body: '[projects or approaches] бүрийн [time range] хугацаанд гүйцэтгэлийг харьцуулж, өнөөдөр ч хүчинтэй санаа бодлогыг гаргах.',
          title: 'Өнгөрсөн гүйцэтгэлийг харьцуулах'
        },
        'summarize-differences': {
          body: '[tool 1] ба [tool 2] хоёрын [use case]-д хамаарах гол ялгааг хүснэгтээр: боломж, зардал, хүчин чармай, эрсдэл.',
          title: 'Хэрэгсүүдийн ялгааг нэгтгэх'
        },
        'root-cause': {
          body: '[symptom]-ийг шинжилж, үндсэн шалтгаан ба нэмэлт нөлөөг ялгах. Гипотез бүрд түүнийг худал гэдгийг баталгаажуулах шалгалтыг нэрлэ.',
          title: 'Шалтгаан ба шинжийг ялгах'
        },
        'measure-claim': {
          body: 'Миний баримт: [claim]. Үүнийг батлах эсвэл хуцаах яг хэмжилтийг тодорхойлодог, дараа нь хийж тоог тавь.',
          title: 'Баримтыг хэмжилт болгох'
        },
        'clarify-scope': {
          body: '[task]-ийг хэрэглэхээс өмнө, дизайныг хамгийн их өөрчилсөн таван асуултыг надад асуу.',
          title: 'Бүтээхээс өмнө тодруулах'
        },
        'challenge-assumptions': {
          body: '[area]-ийн хувьд энэ төлөвлөгөө хийж буй бүх таамаглалыг жагсаая. Аль нь батлагдсан, аль нь таамаглол болохыг тэмдэглээрэй.',
          title: 'Нууц таамаглалуудыг илчил'
        },
        'whats-missing': {
          body: '[goal]-ыг дуусагдсан гэж үзэхэд энд юу дутуу байна? Нотолгоо, тест, баримт бичиг, алдааны боловсруулалтын хоосон зайг тус тусад нь нэрлээрэй.',
          title: 'Юу нь хэвээр дутуу байна'
        },
        'decision-record': {
          body: '[decision]-ийн хувьд богино шийдлийн тэмдэглэл бич: нөхцөл, авч үзсэн сонголтууд, сонгосон шийдээ, үр дагавар, юу нь үүнийг буцаах боломжтой.',
          title: 'Шийдлийн тэмдэглэл бич'
        },
        'second-opinion': {
          body: '[plan or code]-ыг шүдгэч шүүгч байж үз. Эхний хаана эвдэх гэж бодож байна, түүний эсрэг хамгийн хямгаарлагч арга юу вэ?',
          title: 'Хоёр дахь үзэмж ав'
        },
        'plan-my-day': {
          body: 'Энэ төслийн нээлттэй ажлыг нөлөөлөөр нь эрэмбэлж, өнөөдөр хийх гурван зүйлийг сонго, тус бүрийнх нь шалтгааныг тайлбарла.',
          title: 'Миний өдрийг төлөвлө'
        },
        'summarize-thread': {
          body: 'Энэ ярианыг нэгтгэ: хийсэн шийдлүүд, нээлттэй асуултууд, дараагийн үйлдэл. 150 үгээс доош байлга.',
          title: 'Энэ мөрийг нэгтгэ'
        },
        'draft-reply': {
          body: '[message]-д миний хоолонгоор хариу бич: товч, баримттай, илүүдэлгүй. Тэднээс надад хэрэгтэй ганц зүйлийг нэрлэ.',
          title: 'Хариуны ноорц бич'
        },
        checklist: {
          body: '[goal]-ыг дараалсан checklist болго, элемент бүрд баталгааны алхам тавь, тэгэхээр нотолгоогүйгээр дуусагдсан гэж тэмдэглэх боломжгүй бай.',
          title: 'Үүнийг checklist болго'
        },
        'meeting-notes': {
          body: 'Энэ тэмдэглэлүүдийг хариуцагч, дараагийн алхамтай ажлын зүйл болго, дараа нь юу нь хэвээр шийдэгдээгүй байгааг жагсаа.',
          title: 'Тэмдэглэлээс ажил руу'
        },
        'resume-work': {
          body: 'Энэ төслийн одоогийн төлөвийг унш, бид яг хаана зогссон, юу батлагдсан, ганц дараагийн алхам юу болохыг надад хэл.',
          title: 'Зогссон газраасаа үргэлжлүүл'
        },
        'find-open-todos': {
          body: 'Энэ төслийн TODO, FIXME, дуусаагүй кодын замд хай, дараа нь орхигдвол эрсдээр нь эрэмбэл.',
          title: 'Нээлттэй төгсгөлүүдийг ол'
        },
        'recap-session': {
          body: '[topic]-ийн сүүлийн ажлын хуралдгийн тойрог: диск дээр юу өөрчлөгдсөн, зөвхөн мэдэгдсэн юу, юу нь хэвээр нотолгоо хэрэгтэйг дахин хэл.',
          title: 'Сүүлийн ажлын хуралдгийн тойрог'
        },
        'catch-up-changes': {
          body: '[date or commit]-ээс хойш энэ repo-д юу өөрчлөгдсөнийг харуул, зан үйлдлийн өөрчлөлт, refactor, форматчлолтыг ялга.',
          title: 'Өөрчлөлтүүдтэй танилцах'
        },
        'restore-context': {
          body: 'Репозитор болон тэмдэглэлээс [task]-ийн миний контекстийг дахин бүрдүүл: юу хийдэг, хэрхэн тестлэдэг, ихэвчлэн хаана эвдэрдэг.',
          title: 'Миний контекстийг сэргээх'
        },
        'code-review': {
          body: 'Одоогийн өөрчлөлтийг регресс, орхигдсон захын тохиолдол, дутуу тестүүдээр шалга. Илэрсэн зүйлийг ноцтойн зэрэглэлээр, файл болон мөрийн хамт мэдээл.',
          title: 'Кодын шалгалт'
        },
        'implementation-plan': {
          body: 'Кодод хүрэхээс өмнө богино хэрэгжүүлэх төлөвлөгөө бич: файлууд, өөрчлөлтийн дараалал, эрсдэл, алхам бүрийг хэрхэн баталгаажуулах.',
          title: 'Хэрэгжүүлэх төлөвлөгөө'
        },
        'explain-this': {
          body: 'Энэ хэрхэн ажилладаг тайлбарлаж, гол файлуудыг зааж өг: орох цэг, өгөгдлийн урсгал, тодорхойгүй хэсэг.',
          title: 'Энэ кодыг тайлбарлах'
        },
        'write-tests': {
          body: 'Энэ өөрчлөлтөд дутуу байгаа тестүүдийг бич, засварын өмнө бүтэлгүй болох нэгийг оруулан. Ажиллуулж, гаралтыг харуул.',
          title: 'Дутуу тестүүдийг бичих'
        },
        'find-bug': {
          body: '[symptom] яагаад болж байгааг ол. Нэг удаад нэг таамаглал гаргаж, хэмжилтээр батал эсвэл няцаа, дараа нь л код өөрчил.',
          title: 'Алдааг ол'
        },
        'tighten-diff': {
          body: 'Энэ өөрчлөлтийг асуудлыг шийдэх хамгийн бага дифф болгон багасга. Юуг орхих, яагаад гэдгийг жагсаа.',
          title: 'Диффыг бага байлга'
        },
        'scaffold-feature': {
          body: '[feature]-ийг эхнээс нь дуустал скелет болго: өгөгдлийн загвар, орох цэг, тест, баримт бичиг. Үүсгэсэн файл бүрийг нэрлэ.',
          title: 'Функцийн скелет үүсгэх'
        },
        'write-readme': {
          body: 'Энэ төслийн README бич: юу хийдэг, хэрхэн ажиллуулах, ажиллаж байгааг хэрхэн баталгаажуулах, мэдэгдэж буй хязгаарууд.',
          title: 'README бичих'
        },
        'api-endpoint': {
          body: '[resource]-д зориулсан endpoint нэм: маршрут, баталгаажуулалт, алдааны тохиолдол, тохиолдол бүрт тест. Одоо байгаа хэв маягийг дага.',
          title: 'Endpoint нэмэх'
        },
        'ui-component': {
          body: '[component]-ийг одоо байгаа примитивүүдээр бүтээ: ачаалж байгаа, хоосон, алдаа, бүрэн гэсэн төлөвүүд, мөн гарын хандалт.',
          title: 'UI компонент бүтээх'
        },
        'sample-data': {
          body: '[entity]-д зориулсан бодит жишээ өгөгдөл үүсгэ: UI-д тэсвэрлэх ёстой захын тохиолдлуудыг илрүүлэх 20 мөр.',
          title: 'Жишээ өгөгдөл үүсгэх'
        },
        'rename-across': {
          body: '[хуучин нэр]-ийг ашигласан бүх газарт, түүний дотор тест, баримт бичиг, тохиргоог [шинэ нэр] болгон нэрлэх. Засварлахын өмнө жагсаалтыг харуулах.',
          title: 'Код суурийн хэмжээнд нэр өөрчлөх'
        },
        'extract-function': {
          body: '[блок]-ийг тесттэй нэрлэгдсэн функц болгон гаргаж авах. Ажиллагааг хэвээр үлдээж, нэрний үндэслэлээ тайлбарлах.',
          title: 'Функц гаргаж авах'
        },
        'migrate-api': {
          body: '[дуудлагын цэг]-ийг [шинэ API] руу шилжүүлэх. Ажиллагааны бүх зөрүүг жагсааж, тус бүрийг тестээр хамрах.',
          title: 'Шинэ API руу шилжүүлэх'
        },
        'update-deps': {
          body: '[хамаарал]-ийг хамгийн сүүлийн нийцтэй хувилбар руу шинэчлэх, шалгалтүүдийг ажиллуулж, алдаа гарсан хэсгийг зассан diff-тэй хамт тайлагнах.',
          title: 'Хамаарлуудыг шинэчлэх'
        },
        'format-pass': {
          body: 'Дараагийн бодит өөрчлөлт уншигдахуйц байхын тулд [зам]-ыг тусдаа commit-оор форматлах. Diff нь зөвхөн форматлалт гэдгийг батлах.',
          title: 'Зөвхөн форматлах'
        },
        'tour-codebase': {
          body: 'Энэхүү код суурийн унших аялал: хамгийн чухал тал бүхий таван файлыг зөв дарааллаар, тус бүрийг нэг өгүүлбэрээр тайлбарлах.',
          title: 'Код суурийн аялал'
        },
        'teach-concept': {
          body: '[холбогдох зүйл]-ийн талаарх миний мэдлэг дээр үндэслэн [ойлголт]-ийг нэг жишээ болон нэг анхаарах зүйлтэйгээр заах.',
          title: 'Ойлголтыг заах'
        },
        'trace-dataflow': {
          body: '[утга]-г системд орж ирснээс эхлээд хадгалагдаж, дүрслэгдэх хүртэлх замыг прослежих. Алхам бүрийг файл болон функцээр нэрлэх.',
          title: 'Өгөгдлийн урсгалыг прослежих'
        },
        'quiz-me': {
          body: '[сэдэв]-ийн талаарх таван асуултаар намайг шалгах, асуултууд улам хэцүү болно, буруу хариулсан дээр нь тайлбарлах.',
          title: 'Намайг шалгах'
        },
        'reading-list': {
          body: '[сэдэв]-ийн талаарх богино унших жагсаалт: эх сурвалжуудыг эхлээд, тус бүр нь юуг хариулж, юуг хариулахгүйг заах.',
          title: 'Унших жагсаалт бэлтгэх'
        },
        'profile-hotpath': {
          body: '[зам эсвэл функц]-ийг профайл хийж, хамгийн их зарцуулалттай гурван хэсгийг тоогоор нэрлэх. Хэмжилт давтагдах хүртлээ юуг ч өөрчлөхгүй.',
          title: 'Халуун замыг профайл хийх'
        },
        'reduce-tokens': {
          body: '[промпт эсвэл хүсэлт]-ийн токен зардлыг хариултыг өөрчлөхгүйгээр тал хугацаагаар бууруулах. Өмнөх болон дараах байдлыг харуулах.',
          title: 'Токен зардлыг бууруулах'
        },
        'cache-plan': {
          body: '[дуудлага]-ын кэшийг төлөвлөх: түлхүүр, хүчингүй болголт, хуучирсан байх эрсдэл болон хуучирсан уншилт болохгүй гэдгийг батлах тест.',
          title: 'Кэш нэмэх'
        },
        'query-tuning': {
          body: '[query]-г хурдлуулах, төлөвлөгөөг нь өмнөх дараа харуул. Төлөвлөгөө өөрчлөгдөхгүй бол тэгээд зогсоо.',
          title: 'Асуултыг тохируулах'
        },
        'bundle-size': {
          body: '[bundle] яагаад [size]-ээр томорсныг тайлбарлаад, зан үйлдэл өөрчлөхгүйгээр хасах. Хэмжээний ялгааг батал.',
          title: 'Бандлыг багасгах'
        },
        'set-tone': {
          body: 'Одооноос [tone, e.g. blunt and short]-ээр хариул. Код, коммитыг англиар хадгал.',
          title: 'Хэл маяг тогтоох'
        },
        'set-format': {
          body: 'Эхлээд хариуг, дараа нь хамгийн ихдээ гурван дэмжих мөр. Танилцуулга байхгүй, төгсгөлд дүгнэлт байхгүй.',
          title: 'Хариултын хэлбэрийг тогтоох'
        },
        'define-boundaries': {
          body: 'Энэ төсөлд эдгээр дүрмийг санах: үргэлж [do this], хэзээ ч [do that] биш. Дараа нь асуухгүйгээр хэрэглэ.',
          title: 'Хийх ба хийхгүйг тодорхойлох'
        },
        'remember-context': {
          body: 'Үүнийг тогтворолцсон контекст болгон хадгал: [fact]. Ирэхдүйлэлдээ асуухгүйгээр ашигла.',
          title: 'Энэ контекстийг санах'
        },
        'explain-my-style': {
          body: 'Миний сүүлийн мессежүүдийг уншиж, ажлын хэв маягийг таван цэгээр тодорхойлодог, дараа нь түүнд тааруулахын тулд юу өөрчлөх ёстойг хэл.',
          title: 'Миний хэв маягийг унших'
        },
        'release-checklist': {
          body: '[version]-ийн гаргахын жагсаалт бич: юу баталгаажсан, юу гаргах, юу зарлах, буцаах үүсгэлж.',
          title: 'Гаргахын жагсаалт'
        },
        'migration-plan': {
          body: '[change]-ийн шилжилтийн төлөвлөгөө бич: алхамын дараалал, хоёр удаа аюулагдтай ажиллах зүйл, шаар бүрийг хэрхэн батлах.',
          title: 'Шилжилтийн төлөвлөгөө'
        },
        'test-plan': {
          body: '[feature]-ийн тестийн төлөвлөгөө бич: чухал тохиолдлууд, тус бүрд нэг тест, эхлээд аль тестийг бичих бол.',
          title: 'Тестийн төлөвлөгөө'
        },
        'risk-register': {
          body: '[plan]-ийн эрсдлүүдийг магадлал, нөлөө, тус бүрийн хамгийн хямгаархан илтгэлээр жагсаа.',
          title: 'Эрсдлийн бүртгэл'
        },
        'rollback-plan': {
          body: '[change]-ийн буцаах төлөвлөгөө бич: буцаах яг алхмууд, ямар өгөгдлийг хадгалах ёстой, буцаалт ажилласныг хэрхэн батлах.',
          title: 'Буцаах төлөвлөгөө'
        },
        'debug-repro': {
          body: '[bug]-ийн хамгийн бага давталтыг байгуулж, амжилтанд хүрэхгүй байгааг харуул. Давталт найдвартай болохоос өмнө засвар хийхгүй.',
          title: 'Давталт байгуулах'
        },
        'read-stacktrace': {
          body: 'Энэ стек трейсийг уншиж, бидний харьяалагдах эхний фреймийг нэрлээд, тэр мөчид код ямар төлөвтэй байсныг хэл.',
          title: 'Стек трейсийг унших'
        },
        'flaky-test': {
          body: '[test] яагаад тогтмолгүй байгааг олъё: цаг хугацаа, нийтлэг төлөв эсвэл орчин нөхцөл юу? Баталгааг танилцуулж, дараа нь шалтгааныг зас.',
          title: 'Тогтмолгүй тестийг тогтворжуулах'
        },
        'env-diff': {
          body: '[thing] ажиллаж байгаа орчин болон амжилтанд хүрэхгүй байгаа орчныг харьцуул: хувилбарууд, зам, орчны хувьсагч, зөвшөөрөл.',
          title: 'Орчнуудыг харьцуулах'
        },
        'recover-state': {
          body: 'Энэ төлөв гэмтсэн: [symptom]. Юу нь бүрэн байгааг тогтоож, нөөцийг нь авч, дараа нь нэг нэг шалгагдах алхам алхмаар зас.',
          title: 'Гэмтсэн төлөвийг сэргээх'
        }
      }
    }
  },
  assistant: {
    thread: {
      loadingResponse: 'OpenAmer хариулгыг ачаалж байна',
      thinking: 'Түгээмжлэх гэж бодож байна',
      copy: 'Хувилах',
      refresh: 'Сэргээх',
      moreActions: 'Илүү үйлдэл',
      branchNewChat: 'Шинэ чатад салгах',
      dismissError: 'Алдааг хаях',
      readAloudFailed: 'Дүгээж бичиж чадсангүй',
      preparingAudio: 'Аудио бэлтгэж байна…',
      stopReading: 'Уншихыг зогсоох',
      readAloud: 'Дүгээж бичих',
      editMessage: 'Мессежийг засварлах',
      expandMessage: 'Мессежийг томруулах',
      scrollToBottom: 'Хүртэл гүйлцэх',
      stop: 'Зогсоох',
      restorePrevious: 'Өмнөх чекпойнтийг сэргээх',
      restoreCheckpoint: 'Чекпойнтийг сэргээх',
      restoreFromHere: 'Чекпойнтийг сэргээх — энэ хүсэлтээс дахин ажиллуулах',
      restoreTitle: 'Энэ чекпойнт руу сэргээх үү?',
      restoreBody: 'Энэ хүсэлтийн дараа бүх зүйл ярианаас хасагдаж, хүсэлт эндээс дахин ажиллана.',
      restoreConfirm: 'Сэргээж дахин ажиллуулах',
      restoreNext: 'Дараагийн чекпойнтийг сэргээх',
      goForward: 'Алдаа руу очих',
      sendEdited: 'Засварласан мессежийг илгээх',
      attachingFile: 'Хавтасжуулж байна…',
      loadingSession: 'Сессийг ачаалж байна',
      showEarlier: 'Өмнөх мессежүүдийг харуулах',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `Өнөөдөр, ${time}`,
      yesterday: time => `Өчигдөр, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer гейтвэй холбогдоогүй байна',
      sendFailed: 'Зөвшөөрлийн хариуг илгээж чадсангүй',
      run: 'Ажиллуулах',
      command: 'Команды',
      moreOptions: 'Илүү зөвшөөрлийн сонголтууд',
      allowSession: 'Энэ сессийг зөвшөөрөх',
      alwaysAllowMenu: 'Үргэлж зөвшөөрөх…',
      jumpToApproval: 'Зөвшөөрол шаардлагатай',
      reject: 'Татгах',
      alwaysTitle: 'Энэ командыг үргэлж зөвшөөрөх үү?',
      alwaysAllow: 'Үргэлж зөвшөөрөх',
      alwaysDescription: pattern =>
        `Энэ нь “${pattern}” загварыг таны байнгын зөвшөөрөгдсөн жагсаалтад (~/.openamer/config.yaml) нэмнэ. OpenAmer ийм төрлийн командуудыг дахин асуухгүй — энэ сесс болон ирээдүйн аль ч сессэд.`
    },
    clarify: {
      notReady: 'Тодруулах хүсэлт бэлтэн болоогүй байна',
      gatewayDisconnected: 'OpenAmer гейтвэй холбогдоогүй байна',
      sendFailed: 'Тодруулалтын хариуг илгээж чадсангүй',
      loadingQuestion: 'Асуултыг ачаалж байна…',
      other: 'Бусад (хариултаа бичнэ үү)',
      placeholder: 'Хариултаа бичнэ үү…',
      skip: 'Алгасах',
      skipped: 'Алгассан',
      continueLabel: 'Үргэлжлүүлэх',
      lateAnswer: (question, choice) => `Re: "${question}" — миний хариулт: ${choice}`,
      lateAnswerTip: 'Энэ хариултыг дагах мессеж болгон ноороглох',
      lateAnswerHint: 'Энэ асуулт хүлээхээ больсон. Дагах мессеж болгон ноороглох сонголтыг сонгоно уу.'
    },
    tool: {
      code: 'Код',
      copyCode: 'Кодыг хуулах',
      renderingImage: 'Зургийг дүрслэж байна',
      copyOutput: 'Гаралтыг хуулах',
      copyCommand: 'Командыг хуулах',
      copyContent: 'Агуулгыг хуулах',
      copyUrl: 'URL хуулах',
      copyResults: 'Үр дүнг хуулах',
      copyQuery: 'Асуулгыг хуулах',
      copyFile: 'Файлыг хуулах',
      copyPath: 'Замыг хуулах',
      outputAlt: 'Хэрэгслийн гаралт',
      rawResponse: 'Түүхий хариу',
      copyActivity: 'Үйл ажиллагааг хуулах',
      recoveredOne: '1 амжилтгүй алхмын дараа сэргэсэн',
      recoveredMany: count => `${count} амжилтгүй алхмын дараа сэргэсэн`,
      failedOne: '1 алхам амжилтгүй',
      failedMany: count => `${count} алхам амжилтгүй боллоо`,
      statusRunning: 'Ажиллаж байна',
      statusError: 'Алдаа',
      statusRecovered: 'Сэргээгдсэн',
      statusDone: 'Дууссан',
      actions: {
        read: 'Уншсан',
        reading: 'Уншиж байна',
        opened: 'Нээсэн',
        opening: 'Нээж байна',
        failedToOpen: 'Нээж чадсангүй',
        searched: 'Хайсан',
        searching: 'Хайж байна',
        ran: 'Ажилласан',
        running: 'Ажиллаж байна',
        ranCode: 'Ажиллуулсан код',
        runningCode: 'Скриптлэл'
      },
      prefixes: {
        browser: 'Хөтөч',
        web: 'Вэб'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ажиллаж байна ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ажиллаж байна ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Хуудасны элементийг дарсан',
          pending: 'Хуудасны элементийг дарж байна',
          pendingAction: 'Дарж байна'
        },
        browser_fill: {
          done: 'Маягтын талбарыг бөглөсөн',
          pending: 'Маягтын талбарыг бөглөж байна',
          pendingAction: 'Бөглөж байна'
        },
        browser_navigate: {
          done: 'Хуудсыг нээсэн',
          pending: 'Хуудсыг нээж байна',
          pendingAction: 'Нээж байна'
        },
        browser_snapshot: {
          done: 'Хуудасны агшин зургийг авсан',
          pending: 'Хуудасны агшин зургийг авч байна',
          pendingAction: 'Агшин зураг авч байна'
        },
        browser_take_screenshot: {
          done: 'Дэлгэцийн зураг авсан',
          pending: 'Дэлгэцийн зураг авч байна',
          pendingAction: 'Авч байна'
        },
        browser_type: {
          done: 'Хуудсан дээр бичсэн',
          pending: 'Хуудсан дээр бичиж байна',
          pendingAction: 'Бичиж байна'
        },
        clarify: {
          done: 'Асуулт асуусан',
          pending: 'Асуулт асууж байна',
          pendingAction: 'Асууж байна'
        },
        cronjob: {
          done: 'Крон ажил',
          pending: 'Крон ажил товлож байна',
          pendingAction: 'Товлож байна'
        },
        edit_file: {
          done: 'Файл засварласан',
          pending: 'Файл засварлаж байна',
          pendingAction: 'Засварлаж байна'
        },
        execute_code: {
          done: 'Код ажиллуулсан',
          pending: 'Скрипт бичиж байна',
          pendingAction: 'Скрипт бичиж байна'
        },
        image_generate: {
          done: 'Зураг үүсгэсэн',
          pending: 'Зураг үүсгэж байна',
          pendingAction: 'Үүсгэж байна'
        },
        list_files: {
          done: 'Файл жагсаасан',
          pending: 'Файл жагсааж байна',
          pendingAction: 'Жагсааж байна'
        },
        patch: {
          done: 'Файлыг зассан',
          pending: 'Файлыг засаж байна',
          pendingAction: 'Засаж байна'
        },
        read_file: {
          done: 'Файлыг уншсан',
          pending: 'Файлыг уншиж байна',
          pendingAction: 'Уншиж байна'
        },
        search_files: {
          done: 'Файлуудыг хайсан',
          pending: 'Файлуудыг хайж байна',
          pendingAction: 'Хайж байна'
        },
        session_search_recall: {
          done: 'Сессийн түүхийг хайсан',
          pending: 'Сессийн түүхийг хайж байна',
          pendingAction: 'Хайж байна'
        },
        terminal: {
          done: 'Команд ажиллуулсан',
          pending: 'Команд ажиллуулж байна',
          pendingAction: 'Ажиллаж байна'
        },
        todo: {
          done: 'Даалгавруудыг шинэчилсэн',
          pending: 'Даалгавруудыг шинэчилж байна',
          pendingAction: 'Шинэчилж байна'
        },
        vision_analyze: {
          done: 'Зургийг шинжилсэн',
          pending: 'Зургийг шинжилж байна',
          pendingAction: 'Шинжилж байна'
        },
        web_extract: {
          done: 'Веб хуудсыг уншсан',
          pending: 'Веб хуудсыг уншиж байна',
          pendingAction: 'Уншиж байна'
        },
        web_search: {
          done: 'Вэбээс хайсан',
          pending: 'Вэбээс хайж байна',
          pendingAction: 'Хайж байна'
        },
        write_file: {
          done: 'Файл зассан',
          pending: 'Файл засаж байна',
          pendingAction: 'Засаж байна'
        }
      }
    }
  },
  updates: {
    done: 'Дууссан',
    applyingBody:
      'OpenAmer шинэчлэгч өөрийн цонхонд үйлчилж, дуусахад OpenAmer-ийг автоматаар дахин нээнэ. Шинэчлэгдэх хугацаанд OpenAmer-ийг өөрөө дахин нээхгүй байгаарай.',
    applyingBodyBackend:
      'Алсын арын дэвсгэр шинэчлэлийг хэрэглэж, дахин эхлэх болно. Бэлэн бол OpenAmer автоматаар холбогдоно.',
    applyingClose: 'Шинэчлэл хийгдэхэд энэ цонхон хаагдах бөгөөд OpenAmer өөрөө дахин нээгдэнэ.',
    errorTitle: 'Шинэчлэл дуусаагүй',
    errorBody: 'Сайн хэрэг байхгүй — юу ч алдаагүй. Одоо дахин оролдоно.',
    notNow: 'Одоо биш',
    applyStatus: {
      preparing: 'Арын дэвсгэр шинэчлэгдэж байна…',
      pulling: 'Арын дэвсгэр шинэчлэгдэж байна…',
      restarting: 'Шинэчлэлийг ачаалахаар арын дэвсгэр дахин эхлэж байна…',
      notAvailable: 'Энэ арын дэвсгэрт шинэчлэл боломжгүй.',
      failed: 'Арын дэвсгэрийн шинэчлэл амжилтгүй боллоо.',
      noReturn:
        'Арын дэвсгэр дахин онлайн болоогүй. Шинэчлэл дуусаагүй байж болзошгүй — арын дэвсгэрийн хостийг шалгана уу.'
    },
    appErrors: {
      updateLocked:
        'Шинэчлэл цуцлагдлаа: өөр OpenAmer цонхон эсвэл openamer ажиллаж буй терминал энэ суулгалтыг нээлттэй барьж байна. Түүнийг хааж дахин оролдоно.',
      updateFailed: 'Шинэчлэл дуусаагүй. Сайн хэрэг байхгүй — юу ч алдаагүй. Одоо дахин оролдоно.'
    },
    stages: {
      idle: 'Бэлдэж байна...',
      prepare: 'Бэлдэж байна...',
      fetch: 'Татаж авч байна...',
      pull: 'Бараг бэлэн боллоо...',
      pydeps: 'Дуусгаж байна...',
      update: 'OpenAmer-ийг шинэчилж байна...',
      rebuild: 'Desktop аппликейшнийг дахин угсарж байна...',
      restart: 'OpenAmer-ийг дахин ачаалж байна...',
      done: 'Шинэчлэл дууслаа',
      manual: 'Терминалаас шинэчлэх',
      guiSkew: 'Desktop аппликейшнийг шинэчлэх',
      error: 'Шинэчлэл түр зогссон'
    },
    checking: 'Шинэчлэл хайж байна...',
    checkFailedTitle: 'Шинэчлэл шалгаж чадсангүй',
    tryAgain: 'Дахин оролдох',
    notAvailableTitle: 'Шинэчлэл байхгүй',
    unsupportedMessage: 'OpenAmer-ийн энэ хувилбар нь апп дотроосоо шинэчлэгдэх боломжгүй.',
    connectionRetry: 'Холболтоо шалгаад дахин оролдоно уу.',
    latestBody: 'Та хамгийн сүүлийн хувилбарыг ашиглаж байна.',
    latestBodyBackend: 'Backend хамгийн сүүлийн хувилбэртэй байна.',
    allSetTitle: 'Бүх зүйл бэлэн боллоо',
    availableTitle: 'Шинэ шинэчлэл бэлэн',
    availableBody: 'OpenAmer-ийн шинэ хувилбар суулгахад бэлэн байна.',
    availableTitleBackend: 'Backend шинэчлэл бэлэн',
    availableBodyBackend: 'Холбогдсон OpenAmer backend-ийн шинэ хувилбар суулгахад бэлэн байна.',
    availableBodyNoChangelog: 'Шинэ хувилбар бэлэн байна. Энэхүү суулгацны төрөлд release notes байхгүй байна.',
    updateNow: 'Одоо шинэчлэх',
    maybeLater: 'Дараа',
    moreChanges: count => `+ ${count} нэмэлт өөрчлөлт${count === 1 ? '' : 's'} багтсан.`,
    manualTitle: 'Терминалаас шинэчлэх',
    manualBody:
      'Та OpenAmer-ийг команд мөрнөөс суулгасан тул шинэчлэлүүд тэндээ явагдана. Үүнийг терминалдаа хуулж тавина уу:',
    manualPickedUp: 'OpenAmer-ийг дараагийн удаа ачааллаа дахин шинэ хувилбарыг авах болно.',
    guiSkewTitle: 'Desktop аппликейшнийг шинэчлэх',
    guiSkewBody:
      'Backend шинэчлэгдсэн боловч энэхүү desktop апп багц өөрчлөгдөөгүй байна. Үүнийг тохируулахын тулд OpenAmer desktop апп-аа (AppImage / .deb / .rpm) шинэчлэх эсвэл дахин суулгана уу.',
    copy: 'Хувилах',
    copied: 'Хууллаа'
  },
  install: {
    stageStates: {
      pending: 'Хүлээгдэж байна',
      running: 'Суулгаж байна',
      succeeded: 'Дууссан',
      skipped: 'Алгасагдсан',
      failed: 'Амжилтгүй'
    },
    oneTimeTitle: 'OpenAmer нэг удаа суулгах шаардлагатай',
    installCommand: 'Суулгах команд',
    copyCommand: 'Командыг хувилах',
    viewDocs: 'Суулгалтын баримтыг үзэх',
    installTo: 'Суулгах байршил',
    retryAfterRun: 'Ажиллуулсан -- дахин оролдох',
    setupChoiceTitle: 'OpenAmer Desktop-ийг тохируулах',
    setupChoiceDesc:
      'Энэ аппликейшийг аль нь ч ажиллаж буй OpenAmer гейтвейтэй холбох эсвэл OpenAmer-ийг энэ компьютерт локал суулгах.',
    connectExistingTitle: 'Одоо байгаа OpenAmer-тэй холбох',
    connectExistingShort: 'Одоо байгааг холбох',
    connectExistingDesc:
      'Сессийн токен эсвэл браузерээр нэвтэрэхэд алсын арын дэвсгэр ашиглана. Локал суулгалт эхлэхгүй.',
    installLocalTitle: 'OpenAmer-ийг локал суулгах',
    installLocalDesc: 'OpenAmer-ийг татаж, Python орч үүсгээд арын дэвсгэрийг энэ компьютерт ажиллуулна.',
    localStartUnavailable: 'Локал суулгалтыг эхлүүлж чадсангүй. OpenAmer Desktop-ийг дахин эхлээд оролдоно.',
    remoteSetupTitle: 'Одоо байгаа OpenAmer-тэй холбох',
    remoteSetupDesc:
      'Гейтвейн URL-ийг оруулна уу. OpenAmer Desktop токен эсвэл браузерээр нэвтэрэх шаардлагатайг автоматаар илэрхийлнэ.',
    remoteUrlTitle: 'Гейтвейн URL',
    remoteUrlDesc: 'Алсын үед https://-ийг оруулсан OpenAmer гейтвейн суурь URL-ийг ашиглана уу.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Гейтвейн баталгаажуулалтыг илэрхийлж байна...',
    unsupportedDesc: platform =>
      `Автомат анхны суулгац ${platform} дээр хараахан боломжгүй байна. Терминалыг нээж доорх командыг ажиллуулж, дараа нь энэ апп-ыг дахин ачаална уу. Дараагийн удаа энэ алхмыг алгасах болно.`,
    probeError: 'OpenAmer gateway-д холбогдож чадсангүй.',
    identityProvider: 'таны ижилсэл нийлүүлэгч',
    authTitle: 'Баталгаажуулалт',
    authNeedsOauth: provider => `Энэхүү gateway-г шалгахын өмнө ${provider}-ээр нэвтэрнэ үү.`,
    authSignedIn: 'Хөтөч дээрх нэвтрэлт амжилттай боллоо.',
    connected: 'Холбогдсон',
    signIn: 'Нэвтрэх',
    signInWith: provider => `${provider}-ээр нэвтрэх`,
    enterUrlFirst: 'Эхлээд gateway URL-ыг оруулна уу.',
    signInIncomplete: 'Баталгаажуулалт дуусахаас өмнө нэвтрэх цонх хаагдлаа.',
    tokenTitle: 'Сессийн токен',
    tokenDesc: 'Алсын gateway .env файлаас session token-ыг хуулж тавина уу.',
    pasteSessionToken: 'Session token хуулж тавих',
    incompleteSignInTest: 'Энэхүү OAuth-гарттай gateway-г шалгахын өмнө нэвтэрнэ үү.',
    incompleteTokenTest: 'Энэхүү gateway-г шалгахын өмнө session token оруулна уу.',
    testConnection: 'Холболтыг турших',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-тай холбогдлоо.`,
    applyRemote: 'Хэрэглээд дахин холбогдох',
    backToSetup: 'Буцах',
    failedTitle: 'Суулгалт амжилтгүй боллоо',
    settingUpTitle: 'OpenAmer агентыг тохируулж байна',
    finishingTitle: 'Дуусгаж байна',
    failedDesc:
      'Суулгалтын алхмуудын нэг нь амжилтгүй боллоо. Windows дээр өөр OpenAmer CLI эсвэл десктоп хувилбар ажиллаж байгаа үед ийм зүйл тохиолдож болно. Ажиллаж байгаа бүх OpenAmer хувилбарыг зогсоогоод дахин оролдоно уу. Бүрэн бичлэгийг доорх дэлгэрэнгүй мэдээлэл эсвэл десктоп логоос шалгана уу.',
    activeDesc:
      'Энэ нь нэг удаагийн тохиргоо юм. OpenAmer суулгагч хамааралтай бүрэлдэхүүнүүдийг татаж, таны компьютерт тохируулж байна. Дараагийн ажиллуулалтад энэ алхмыг алгасах болно.',
    progress: (completed, total) => `${completed} / ${total} алхам дууссан`,
    currentStage: stage => ` -- одоо: ${stage}`,
    fetchingManifest: 'Суулгагчийн манифестийг татаж байна...',
    error: 'Алдаа',
    hideOutput: 'Суулгагчийн гаралтыг нуух',
    showOutput: 'Суулгагчийн гаралтыг харуулах',
    lines: count => `${count} мөр${count === 1 ? '' : 's'}`,
    noOutput: 'Одоохондоо гаралт байхгүй.',
    cancelling: 'Цуцалж байна...',
    cancelInstall: 'Суулгалтыг цуцлах',
    transcriptSaved: 'Бүрэн тэмдэглэл хадгалагдсан:',
    copiedOutput: 'Хуулагдлаа!',
    copyOutput: 'Гаралтыг хуулах',
    reloadRetry: 'Дахин ачаалж дахин оролдох'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Програм хангамжийн зурагт хөдөлгөөн идэвхтэй — холбоос дэлгэц илрүүлэгдлээ (${reason}). GPU хурдахуулалт унтрахгүй байдлаар идэвхгүй болголоо.`
  },
  starmap: {
    title: 'Санах ойн граф',
    subtitle: (nodes, clusters) => `${nodes} чадвар ${clusters} ангилалд`,
    close: 'Санах ойн графыг хаах',
    refresh: 'Шинэчлэх',
    memory: 'Санах ой',
    filterAll: 'Бүгд',
    filterUsed: 'Ашиглагдсан',
    filterLearned: 'Суралсан',
    viewGraph: 'Граф',
    loadFailed: 'Санах ойн графыг ачаалах боломжгүй',
    loading: 'Ачааллаж байна…',
    emptyTitle: 'Хангалттай суралсангүй',
    emptyDesc: 'OpenAmer таны ажлаар чадвар, санах ой бүтээхэд энд гарна.',
    share: 'Газрын зургийг хуваалцах',
    shareHint:
      'Энэ газрын зургийг хуваалцах кодыг хуулж авна уу, эсвэл нэвтрүүлэх кодыг тавина уу. Энэ зөвхөн байрлалыг агуулна, таны санах ой болон чадварын текст агуулаагүй.',
    shareTitle: 'Газрын зургийг импорт/экспорт хийх',
    sharePlaceholder: 'Газрын зургийн кодыг тавина уу…',
    copy: 'Газрын зургийн кодыг хуулах',
    copied: 'Хуулагдлаа!',
    importMap: 'Газрын зургийг импорт хийх',
    importBtn: 'Ачаалах',
    importEmpty: 'Газрын зургийн кодыг тавиж ачаална уу.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'}-тай газрын зургийг ачааллаа.`,
    importedBadge: 'импорт хийгдсэн газрын зурь',
    resetToMine: 'Миний газрын зургаа буцах'
  },
  agents: {
    close: 'Агентуудыг хаах',
    title: 'Төрөлх мод',
    subtitle: 'Одоогийн эрхлэлтийн амьдралтай доод агент үйл ажиллагаа.',
    emptyTitle: 'Амьдралтай доод агент байхгүй',
    emptyDesc: 'Эрхлэлт ажил хуваариулдаг бол, хүүхэд агентүүд энд өдрийг нь дамжуулна.',
    running: 'Ажиллаж байна',
    failed: 'Амжилтгүй',
    done: 'Дууслаа',
    streaming: 'Стриминг',
    files: 'Файлууд',
    moreFiles: count => `+${count} нэмэлт файл`,
    delegation: index => `Хуваариулалт ${index}`,
    workers: count => `${count} ажилтан`,
    workersActive: count => `${count} идэвхтэй`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} идэвхтэй`,
    failedCount: count => `${count} амжилтгүй`,
    toolsCount: count => `${count} хэрэгсэл`,
    filesCount: count => `${count} файл`,
    updatedAgo: age => `шинэчлэгдсэн ${age}`,
    ageNow: 'одоо',
    ageSeconds: seconds => `${seconds}с өмнө`,
    ageMinutes: minutes => `${minutes}м өмнө`,
    ageHours: hours => `${hours}ц өмнө`,
    ageDays: days => `${days}ө өмнө`,
    durationSeconds: seconds => `${seconds}с`,
    durationMinutes: (minutes, seconds) => `${minutes}м ${seconds}с`,
    tokens: value => `${value} ток`
  },
  webhooks: {
    search: 'Вэб дэгээ хайх...',
    loading: 'Вэб дэгээнүүдийг ачаалж байна...',
    loadFailed: 'Вэб дэгээнүүдийг ачаалж чадсангүй',
    subscriptions: (count: number) => `Захиалгууд (${count})`,
    hint: 'Хүлээн авагч ажиллаж байх үед захиалгын өөрчлөлтүүд шууд хэрэгжинэ. Идэвхгүй захиалгууд ирж буй үйл явдлыг хүлээн авахгүй.',
    empty: 'Вэбхүүкийн захиалга хараахан алга.',
    disabledTitle: 'Вэбхүүк хүлээн авагч идэвхгүй',
    disabledBody:
      'Вэбхүүк нь тусдаа гарцын платформ юм. Ирж буй HTTP үйл явдлыг хүлээн авахын тулд энд идэвхжүүлнэ үү. Захиалга Телеграм, Дискорд, Слак эсвэл өөр суваг руу дамжуулах үед л чатын суваг шаардлагатай.',
    enable: 'Вэбхүүкийг идэвхжүүлэх',
    enabling: 'Идэвхжүүлж байна...',
    enabled: (name: string) => `Идэвхжүүлсэн: "${name}"`,
    disabled: (name: string) => `Идэвхгүй болгосон: "${name}"`,
    enableRow: 'Идэвхжүүлэх',
    disableRow: 'Идэвхгүй болгох',
    delete: 'Устгах',
    deleting: 'Устгаж байна...',
    deleted: 'Webhook устгагдлаа',
    deleteTitle: 'Webhook устгах',
    deleteDescPrefix: 'Энэ нь дараах зүйлийг бүрмөсөн устгана: ',
    deleteDescSuffix: '. Үүнийг буцаах боломжгүй.',
    deleteFailed: (name: string) => `"${name}"-ийг устгаж чадсангүй`,
    toggleFailed: (name: string) => `"${name}"-ийг шинэчилж чадсангүй`,
    newSubscription: 'Шинэ бүртгэл',
    restarting: 'Gateway дахин ачаалж байна...',
    restartNeeded: 'Webhook-ийг идэвхжүүлсэн боловч хүлээн авагч ажиллахын тулд gateway-г дахин ачаалах шаардлагатай.',
    restartGateway: 'Gateway-г дахин ачаалах',
    restartingGateway: 'Дахин ачаалж байна...',
    restartFailed: (detail: string) => `Gateway дахин ачаалах үйлдэл амжилтгүй боллоо${detail}`,
    enabledRestarting: 'Webhook идэвхжлээ; gateway дахин ачаалж байна...',
    all: '(бүгд)',
    deliverOnly: 'зөвхөн хүргэх',
    createdTitle: 'Бүртгэл үүслээ',
    createdSecretHint: 'Нууц кодыг одоо хуулж авна уу — энэ нь зөвхөн нэг удаа харагдана.',
    webhookUrl: 'Вебхук URL',
    secretOnce: 'Нууц код (нэг удаа харагдана)',
    done: 'Дууссан',
    fieldName: 'Нэр',
    fieldNamePlaceholder: 'жишээ нь: github-push',
    fieldDescription: 'Тайлбар',
    fieldDescriptionPlaceholder: 'Энэ webhook-н үйлдэл (заавал биш)',
    fieldEvents: 'Үйлдлүүд',
    fieldEventsPlaceholder: 'зайгаар тусгаарлагдсан, бүхийг авахын тулд хоосон орхино',
    fieldSkills: 'Ур чадварууд',
    fieldSkillsPlaceholder: 'зайгаар тусгаарлагдсан ур чадварын нэрүүд (заавал биш)',
    fieldDeliver: 'Хүргэлт',
    fieldDeliverOnly: 'Зөвхөн ачаалал хүргэх',
    fieldPrompt: 'Промпт',
    fieldPromptPlaceholder: 'Энэ webhook ажиллаж байхад агентын зааварчилгаа (заавал биш)',
    nameRequired: 'Нэр шаардлагатай',
    create: 'Үүсгэх',
    creating: 'Үүсгэж байна...',
    created: 'Үүсгэгдлээ',
    createFailed: (detail: string) => `Үүсгэхэд бүтэлгүй: ${detail}`,
    copy: 'Хуулах',
    deliverOptions: {
      log: 'Журнал',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Имэйл',
      github_comment: 'GitHub тайлбар'
    }
  },
  artifacts: {
    search: 'Артефактуудыг хайх...',
    refresh: 'Артефактуудыг шинэчлэх',
    refreshing: 'Артефактуудыг шинэчилж байна',
    indexing: 'Сүүлийн үеийн сешн артефактуудыг индекслэж байна',
    tabAll: 'Бүгд',
    tabImages: 'Зургууд',
    tabFiles: 'Файлууд',
    tabLinks: 'Холбоосууд',
    noArtifactsTitle: 'Артефакт олдсонгүй',
    noArtifactsDesc: 'Сешн үүсгэх явцад гарсан зураг болон файлууд энд харагдана.',
    failedLoad: 'Артефактуудыг ачаалах үйлдэл амжилтгүй боллоо',
    openFailed: 'Нээх үйлдэл амжилтгүй боллоо',
    itemsImage: 'зургууд',
    itemsLink: 'холбоосууд',
    itemsFile: 'файлууд',
    itemsGeneric: 'элементүүд',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end}, нийт ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} хуудас ${page} рүү очих`,
    colTitleLink: 'Холбоосын гарчиг',
    colTitleFile: 'Нэр',
    colTitleDefault: 'Гарчиг / нэр',
    colLocationLink: 'URL',
    colLocationFile: 'Зам',
    colLocationDefault: 'Байршил',
    colSession: 'Сесс',
    kindImage: 'зураг',
    kindFile: 'файл',
    kindLink: 'холбоос',
    chat: 'Чат',
    copyUrl: 'URL хуулах',
    copyPath: 'Замыг хуулах'
  },
  statusStack: {
    agents: 'Агентууд',
    background: count => `${count} Арын дэвсгэр`,
    subagents: count => `${count} Дэд агент${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Даалгавар ${done}/${total}`,
    running: 'Ажиллаж байна',
    stop: 'Зогсоох',
    dismiss: 'Хаах',
    exit: code => `Гарах ${code}`,
    coding: {
      title: 'Ажлын мод',
      noBranch: 'Салбаргүй',
      detached: 'Тусгаарлагдсан',
      clean: 'Цэвэр',
      changed: count => `${count} өөрчлөгдсөн`,
      ahead: count => `${count} түрүүлсэн`,
      behind: count => `${count} хоцорсон`,
      review: 'Хянах',
      close: 'Хаах',
      openChanges: 'Өөрчлөлтүүдийг нээх',
      openFile: 'Файлыг нээх',
      stage: 'Индекслэх',
      unstage: 'Индексээс хасах',
      stageAll: 'Бүгдийг индекслэх',
      viewAsTree: 'Модоор харах',
      viewAsList: 'Жагсаалтаар харах',
      revert: 'Буцаах',
      revertAll: 'Бүгдийг буцаах',
      revertConfirm: 'Энэ файлын өөрчлөлтийг хаяж, коммит хийсэн төлөвт нь сэргээх үү? Үүнийг буцаах боломжгүй.',
      revertAllConfirm: 'Бүх өөрчлөлтийг хаяж, файлуудыг коммит хийсэн төлөвт нь сэргээх үү? Үүнийг буцаах боломжгүй.',
      staged: 'Индекслэсэн',
      noChanges: 'Өөрчлөлт байхгүй',
      notRepo: 'Гит репозитор биш',
      noDiff: 'Харуулах ялгаа байхгүй',
      scopeUncommitted: 'Коммит хийгээгүй',
      scopeBranch: 'Салбар',
      scopeLastTurn: 'Сүүлийн ээлж',
      commit: 'Коммит',
      commitAndPush: 'Коммитлоод түлхэх',
      commitPlaceholder: 'Мессеж (коммитлох ⌘↵)',
      generateCommitMessage: 'Коммитын мессеж үүсгэх',
      stopGenerating: 'Үүсгэхийг зогсоох',
      createPr: 'PR үүсгэх',
      openPr: 'PR нээх',
      ghMissing: 'GitHub CLI (gh)-г суулгаж, нэвтрэх хүсэлт (PR) нээхээр нэвтэрнэ үү',
      agentShip: 'OpenAmer-т PR нээх хүсэлт илгээх',
      agentShipPrompt:
        'Одоогийн өөрчлөлтүүдийг хянаж, тодорхой conventional-commit мессежээр commit хийж, branch-аа push хийж, pull request нээгээрэй.',
      newBranch: 'Шинэ branch',
      branchOffFrom: base => `${base}-аас шинэ branch үүсгэх`,
      switchTo: branch => `${branch} рүү шилжих`,
      switchFailed: branch => `${branch} рүү шилжиж чадсангүй`,
      worktrees: 'Ажлын моднууд'
    }
  },
  onboarding: {
    headerTitle: 'Танд OpenAmer Agent-ийг тохируулъя',
    headerDesc: 'Чат эхлүүлэхийн тулд моделийн нийлүүлэгч холбоно уу. Ихэнх сонголт нэг товшилт шаардана.',
    preparingInstall: 'OpenAmer суулгалтаа дуусгаж байна. Анх ажиллуулахад ихэвчлэн нэг минутаас бага хугацаа авна.',
    starting: 'OpenAmer эхлүүлж байна…',
    lookingUpProviders: 'Нийлүүлэгчдийг хайж байна...',
    collapse: 'Хураах',
    otherProviders: 'Бусад нийлүүлэгч',
    haveApiKey: 'Надад API түлхүүр байна',
    chooseLater: 'Нийлүүлэгчийг дараа сонгоно',
    recommended: 'Санал болгож буй',
    connected: 'Холбогдсон',
    featuredPitch: 'Нэг захиалга, 300+ тэргүүлэх загвар — OpenAmer ажиллуулахыг санал болгож буй арга',
    fireworksPitch: 'Загварт шууд хандах API — Fireworks дээр байрлуулсан тэргүүлэх загварууд',
    openRouterPitch: 'Нэг түлхүүр, олон зуун загвар — найдвартай анхдагч',
    apiKeyOptions: {
      fireworks: {
        short: 'загварт шууд хандах API',
        description: 'Fireworks AI дээр байрлуулсан загварт шууд хандах.'
      },
      openrouter: {
        short: 'нэг түлхүүр, олон загвар',
        description: 'Нэг түлхүүрийн ард олон зуун загвар байрлуулдаг. Шинэ суулгацад сайн анхдагч.'
      },
      openai: {
        short: 'GPT түвшний загварууд',
        description: 'OpenAI загварт шууд хандах.'
      },
      gemini: {
        short: 'Gemini загварууд',
        description: 'Google Gemini загварт шууд хандах.'
      },
      xai: {
        short: 'Grok загварууд',
        description: 'xAI Grok загваруудад шууд хандах.'
      },
      local: {
        short: 'өөрөө байршуулсан',
        description:
          'OpenAmer-ийг локал эсвэл өөрөө байршуулсан, OpenAI-тай нийцэх төгсгөлийн цэг рүү чиглүүлээрэй (vLLM, llama.cpp, Ollama гэх мэт).'
      }
    },
    backToSignIn: 'Нэвтрэх рүү буцах',
    getKey: 'Түлхүүр авах',
    replaceCurrent: 'Одоогийн утгыг солих',
    pasteApiKey: 'API түлхүүр буулгах',
    localApiKeyPlaceholder: 'API түлхүүр (заавал бус — зөвхөн таны төгсгөлийн цэг шаардсан тохиолдолд)',
    couldNotSave: 'Итгэмжлэлийг хадгалж чадсангүй.',
    connecting: 'Холбож байна',
    update: 'Шинэчлэх',
    flowSubtitles: {
      pkce: 'Хөтчөө нээж нэвтэрнэ, дараа нь энд үргэлжилнэ',
      device_code: 'Хөтчөөр баталгаажуулах хуудас нээгдэж — OpenAmer автоматаар холбогдоно',
      external: 'Терминалдаа нэг удаа нэвтрээд, чат руу буцаж ирнэ үү'
    },
    startingSignIn: provider => `${provider}-д нэвтрэх үйлдэл эхэлж байна...`,
    verifyingCode: provider => `Таны кодыг ${provider}-ээр баталгаажуулж байна...`,
    connectedProvider: provider => `${provider} холбогдлоо`,
    connectedPicking: provider => `${provider} холбогдлоо. Өгөгдмөл моделийг сонгож байна...`,
    signInFailed: 'Нэвтрэлт амжилтгүй. Дахин оролдоно уу.',
    pickDifferentProvider: 'Өөр үйлчилгээ үзүүлэгч сонгоно уу',
    signInWith: provider => `${provider}-ээр нэвтрэх`,
    openedBrowser: provider => `${provider}-г таны хөтөч дээр нээлээ.`,
    authorizeThere: 'Тэнд OpenAmer-д зөвшөөрөл өгнө үү.',
    copyAuthCode: 'Зөвшөөрлийн кодыг хуулж, доор нь буулгана уу.',
    pasteAuthCode: 'Зөвшөөрлийн код буулгах',
    reopenAuthPage: 'Зөвшөөрлийн хуудсыг дахин нээх',
    autoBrowser: provider =>
      `Бид таны хөтөч дээр ${provider} нээлээ. Тэнд OpenAmer-д зөвшөөрөл өгвөл автоматаар холбогдоно — хуулах, буулгах шаардлагагүй.`,
    reopenSignInPage: 'Нэвтрэх хуудсыг дахин нээх',
    waitingAuthorize: 'Таны зөвшөөрлийг хүлээж байна...',
    externalPending: provider =>
      `${provider} өөрийн CLI-ээр нэвтэрдэг. Энэ командыг терминал дээр ажиллуулаад, буцаж ирээд «Би нэвтэрсэн»-ийг сонгоно уу:`,
    signedIn: 'Би нэвтэрсэн',
    deviceCodeOpened: provider => `Бид таны хөтөч дээр ${provider} нээлээ. Тэнд энэ кодыг оруулна уу:`,
    reopenVerification: 'Баталгаажуулах хуудсыг дахин нээх',
    copy: 'Хуулах',
    defaultModel: 'Анхдагч загвар',
    freeTier: 'Үнэгүй түвшин',
    pro: 'Про',
    free: 'Үнэгүй',
    price: (input, output) => `сая токен тутамд ${input} оролт / ${output} гаралт`,
    change: 'Өөрчлөх',
    startChatting: 'Эхлэх',
    docs: provider => `${provider} баримт`
  },
  modelPicker: {
    title: 'Загвар солих',
    current: 'одоогийн:',
    unknown: '(тодорхойгүй)',
    search: 'Провайдер, загварыг шүүх...',
    noModels: 'Загвар олдсонгүй.',
    addProvider: 'Провайдер нэмэх',
    loadFailed: 'Загваруудыг ачаалаж чадсангүй',
    noAuthenticatedProviders: 'Баталгаажсан провайдер байхгүй.',
    pro: 'Про',
    proNeedsSubscription: 'Pro загваруудын хувьд төлбөртэй OpenAmer захиалга шаардлагатай.',
    free: 'Үнэгүй',
    freeTier: 'Үнэгүй түвшин',
    priceTitle: 'Милон токен тутмын оруулах / гаргах үнэ',
    wasPrice: 'байсан'
  },
  modelVisibility: {
    title: 'Загварууд',
    search: 'Загвар хайх',
    noAuthenticatedProviders: 'Баталгаажсан провайдер байхгүй.',
    addProvider: 'Провайдер нэмэх…'
  },
  shell: {
    windowControls: 'Цонхны хяналтууд',
    paneControls: 'Панелийн хяналтууд',
    appControls: 'Аппын хяналтууд',
    modelMenu: {
      search: 'Загвар хайх',
      noModels: 'Загвар олдсонгүй',
      editModels: 'Загваруудыг засах…',
      refreshModels: 'Загваруудыг шинэчлэх',
      fast: 'Хурд'
    },
    modelOptions: {
      noOptions: 'Энэ загварт сонголт байхгүй',
      options: 'Сонголтууд',
      thinking: 'Тооцоолж байна',
      fast: 'Хурд',
      effort: 'Чармайлт',
      minimal: 'Хамгийн бага',
      low: 'Бага',
      medium: 'Дунд',
      high: 'Өндөр',
      xhigh: 'Маш өндөр',
      max: 'Хамгийн их',
      ultra: 'Ультра',
      updateFailed: 'Загварын сонголтыг шинэчилж чадсангүй',
      fastFailed: 'Хурд горимыг шинэчилж чадсангүй'
    },
    gatewayMenu: {
      gateway: 'Гарц',
      connected: 'Холбогдсон',
      connecting: 'Холбож байна',
      offline: 'Офлайн',
      inferenceReady: 'Дүгнэлт гаргах бэлэн',
      inferenceNotReady: 'Дүгнэлт гаргах бэлэн биш',
      checkingInference: 'Дүгнэлт гаргахыг шалгаж байна',
      disconnected: 'Холбоос тасарсан',
      openSystem: 'Системийн панелийг нээх',
      connection: label => `Холбоо: ${label}`,
      recentActivity: 'Сүүлийн үйлдэл',
      viewAllLogs: 'Бүх бүртгэлийг үзэх →',
      messagingPlatforms: 'Мессежийн платформууд'
    },
    approvalMode: {
      title: 'Зөвшөөрлийн горим',
      ariaLabel: mode => `Зөвшөөрлийн горим: ${mode}`,
      manual: 'Гараар',
      manualDescription: 'Зөвшөөрөл шаардлагатай үйлдлүүдийг хийхэд өмнө нь асуу',
      smart: 'Ухаалаг',
      smartDescription: 'Үйлдлүүдийг автоматаар үнэлж, шаардлагатай үед асуу',
      off: 'Хаалттай',
      offDescription: 'Зөвшөөрлийн асуулгүйгээр ажиллуулах'
    },
    statusbar: {
      unknown: 'тодорхойгүй',
      restart: 'дахин эхлүүлэх',
      update: 'шинэчлэх',
      updateInProgress: 'Шинэчлэл хийгдэж байна',
      commitsBehind: (count, branch) => `${count} коммит${count === 1 ? '' : 's'} хоцрогдсон ${branch}`,
      desktopVersion: version => `OpenAmer Десктоп v${version}`,
      backendVersion: version => `Сервер v${version}`,
      clientLabel: version => `клиент v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Алслагдсан: ${host}`,
      connectionCloud: host => `Клауд: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud-д ${host} холбогдсон · удирдахын тулд дарна уу`,
      connectionSshTooltip: host => `SSH-ээр ${host}-д холбогдсон · удирдахын тулд дарна уу`,
      connectionRemoteTooltip: host => `Алслагдсан сервер ${host}-д холбогдсон · удирдахын тулд дарна уу`,
      backendLabel: version => `сервер v${version}`,
      commit: sha => `коммит ${sha}`,
      branch: branch => `салбар ${branch}`,
      closeCommandCenter: 'Команд төвийг хаах',
      openCommandCenter: 'Команд төвийг нээх',
      showTerminal: 'Терминалыг харуулах',
      hideTerminal: 'Терминалыг нуух',
      gateway: 'Гарц',
      gatewayReady: 'бэлэн',
      gatewayNeedsSetup: 'тохируулах шаардлагатай',
      gatewayChecking: 'шалгаж байна',
      gatewayConnecting: 'холбогдож байна',
      gatewayOffline: 'офлайн',
      gatewayRestarting: 'дахин эхлүүлж байна…',
      gatewayTitle: 'OpenAmer инференс гарцын төлөв',
      agents: 'Агентууд',
      closeAgents: 'Агентуудыг хаах',
      openAgents: 'Агентуудыг нээх',
      subagents: count => `${count} дэд агент${count === 1 ? '' : 's'}`,
      failed: count => `${count} амжилтгүй`,
      running: count => `${count} ажиллаж байна`,
      cron: 'Крон',
      openCron: 'Кроны ажлуудыг нээх',
      webhooks: 'Вэб дэгээнүүд',
      openWebhooks: 'Вэб дэгээнүүдийг нээх',
      starmap: 'Санах ойн граф',
      openStarmap: 'Санах ойн графыг нээх',
      turnRunning: 'Ажиллаж байна',
      currentTurnElapsed: 'Одоогийн ээлжийн өнгөрсөн хугацаа',
      contextUsage: 'Контекстийн хэрэглээ',
      contextUsagePanel: {
        categories: {
          conversation: 'Яриа',
          mcp: 'MCP',
          memory: 'Санах ой',
          rules: 'Дүрмүүд',
          skills: 'Чадварууд',
          subagent_definitions: 'Дэд агентын тодорхойлолт',
          system_prompt: 'Системийн промпт',
          tool_definitions: 'Хэрэгслийн тодорхойлолт'
        },
        empty: 'Контекстийн өгөгдөл хараахан алга',
        loading: 'Задаргааг ачаалж байна…',
        percentFull: percent => `${percent}% дүүрсэн`,
        title: 'Контекстийн ашиглалт',
        tokenSummary: (used, max) => `${used} / ${max} токен`
      },
      openContextUsage: 'Контекстийн ашиглалтын задаргааг нээх',
      session: 'Сесс',
      runtimeSessionElapsed: 'Сессийн ажилласан хугацаа',
      yoloOn:
        'YOLO асаалттай — аюултай командуудыг автоматаар зөвшөөрнө. Унтраах бол дарна уу. Shift+дарж бүхэлд нь сэлгэнэ.',
      yoloOff:
        'YOLO унтарсан — аюултай командуудыг автоматаар зөвшөөрөхийн тулд товшино уу. Shift+товшилт бүхэлд нь сэлгэнэ.',
      modelNone: 'байхгүй',
      noModel: 'загвар байхгүй',
      switchModel: 'Загвар солих',
      openModelPicker: 'Загвар сонгогч нээх',
      modelPinned: 'Таны бэхэлсэн; шинэ чатууд Тохиргооны өгөгдмөлийн оронд үүнийг ашиглана.',
      modelTitle: (provider, model) => `Загвар · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Баруун хажуугийн самбар',
    panelsAria: 'Баруун хажуугийн панелууд',
    files: 'Файлын систем',
    terminal: 'Терминал',
    noFolderSelected: 'Хавтас сонгоогүй',
    changeCwdTitle: 'Ажлын директор солих',
    remotePickerTitle: 'Алсын хавтас сонгох',
    remotePickerDescription: 'Холбогдсон арын хэсгийн хавтасуудыг үзэх.',
    remotePickerSelect: 'Хавтас сонгох',
    folderTip: cwd => `${cwd} — хавтас солихын тулд дарна уу`,
    openFolder: 'Хавтас нээх',
    refreshTree: 'Модыг сэргээх',
    collapseAll: 'Бүх хавтсыг хураах',
    previewUnavailable: 'Урьдчилан үзэх боломжгүй',
    couldNotPreview: path => `${path}-г урьдчилан үзэх боломжгүй`,
    noProjectTitle: 'Төсөл байхгүй',
    noProjectBody: 'Файлуудыг үзэж, өөрчлөлтийг хянахын тулд төсөл нээнэ үү.',
    noProjectOpen: 'Нээлттэй төсөл байхгүй',
    noDiffs: 'Ялгаа байхгүй',
    unreadableTitle: 'Уншигдахгүй',
    unreadableBody: error => `Энэ хавтасыг уншиж чадсангүй (${error}).`,
    emptyTitle: 'Хоосон',
    emptyBody: 'Энэ хавтас хоосон байна.',
    treeErrorTitle: 'Файлын модны алдаа',
    treeErrorBody: 'Файлын мод энэ хавтасыг үзүүлэхэд алдаа гарлаа.',
    tryAgain: 'Дахин оролдох',
    loadingTree: 'Файлын модыг ачаалж байна',
    loadingFiles: 'Файлуудыг ачаалж байна',
    terminalHide: 'Терминалыг нуух',
    terminalsAria: 'Терминалууд',
    terminalNew: 'Шинэ терминал',
    terminalCloseOthers: 'Бусдыг хаах',
    terminalCloseAll: 'Бүгдийг хаах',
    addToChat: 'Чат руу нэмэх'
  },
  preview: {
    tab: 'Урьдчилан харах',
    closeTab: label => `Хаах ${label}`,
    closeOthers: 'Бусдыг хаах',
    closeToRight: 'Баруун талыг хаах',
    closeAll: 'Бүгдийг хаах',
    closePane: 'Урьдчилан харах хэсгийг хаах',
    loading: 'Урьдчилан үзэлт ачаалж байна',
    unavailable: 'Урьдчилан үзэлт боломжгүй',
    opening: 'Нээж байна...',
    hide: 'Нуух',
    openPreview: 'Урьдчилан үзэлт нээх',
    openInBrowser: 'Хөтчөөр нээх',
    linkHint: '⌘/Ctrl-товшиж урьдчилан үзэх самбарыг нээх',
    sourceLineTitle: 'Сонгохдоо товш · өргөтгөхдөө Шифт-товш · бичих талбар руу чир',
    source: 'ЭХ СУРВАЛ',
    renderedPreview: 'УРЬДЧИЛАН ҮЗЭЛТ',
    diff: 'ЯЛГАА',
    unknownSize: 'хэмжээ тодорхойгүй',
    binaryTitle: 'Энэ нь хоёртын файл мэт харагдаж байна',
    binaryBody: label => `${label}-г урьдчилан үзэхэд уншигдахгүй текст харагдаж болно.`,
    largeTitle: 'Энэ файл том байна',
    largeBody: (label, size) => `${label} нь ${size}. OpenAmer зөвхөн эхний 512 KB-г харуулна.`,
    previewAnyway: 'Урьдчилан үзэх',
    truncated: 'Эхний 512 KB-г харуулж байна.',
    noInlineTitle: 'Дотор урьдчилан харахгүй',
    noInlineBody: mimeType => `${mimeType || 'This file type'}-г контекст болгон хавсаргах боломжтой хэвээр.`,
    edit: 'Засах',
    editing: 'Засаж байна',
    unsavedChanges: 'Хадгалагдаагүй өөрчлөлт',
    saveFailed: message => `Хадгалж чадсангүй: ${message}`,
    diskChangedTitle: 'Файл диск дээр өөрчлөгдсөн',
    diskChangedBody:
      'Энэ файл нээснээс хойш өөрчлөгдсөн. Өөрийн хувилбараар дарж бичих үү, эсвэл засваруудаа хаяж дахин ачаалах уу?',
    overwrite: 'Дарж бичих',
    discardReload: 'Хаяж, дахин ачаалах',
    console: {
      deselect: 'Бичлэгийн сонголтыг цуцлах',
      select: 'Бичлэг сонгох',
      copyFailed: 'Консолын гаралтыг хуулж чадсангүй',
      copyEntry: 'Энэ бичлэгийг хуулах',
      sendEntry: 'Энэ бичлэгийг чат руу илгээх',
      messages: count => `${count} консолын мессеж`,
      resize: 'Урьдчилан харах консолын хэмжээг өөрчлөх',
      title: 'Урьдчилан харах консол',
      selected: count => `${count} сонгогдсон`,
      sendToChat: 'Чат руу илгээх',
      copySelected: 'Сонгогдсоныг санах ойд хуулах',
      copyAll: 'Бүгдийг санах ойд хуулах',
      copy: 'Хуулах',
      clear: 'Цэвэрлэх',
      empty: 'Консолын мессеж одоогоор байхгүй.',
      promptHeader: 'Урьдчилан харах консол:',
      sentTitle: 'Чат руу илгээсэн',
      sentMessage: count => `${count} логийн бичлэг${count === 1 ? 'y' : 'ies'} композер руу нэмэгдлээ`
    },
    web: {
      appFailedToBoot: 'Урьдчилан харах апп ачаалж чадсангүй',
      serverNotFound: 'Сервер олдсонгүй',
      failedToLoad: 'Preview-ийг ачааж чадсангүй',
      tryAgain: 'Дахин оролдох',
      restarting: 'OpenAmer дахин эжлэх гэж байна...',
      askRestart: 'Серверийг дахин эжлүүлэхэд OpenAmer-ийг асуу',
      lookingRestart: taskId => `OpenAmer дахин ачаалах урьдчилан харах сервер хайж байна (${taskId})`,
      restartingTitle: 'Preview серверийг дахин эжлүүлж байна',
      restartingMessage: 'OpenAmer ард үйлчилж байна. Ахиц дээр хянахын тулд preview консолыг ажиглаарай.',
      startRestartFailed: message => `Серверийг дахин ачаалах боломжгүй: ${message}`,
      restartFailed: 'Серверийг дахин эжлүүлэлт амжилтгүй боллоо',
      hideConsole: 'Preview консолыг нуух',
      showConsole: 'Preview консолыг харуулах',
      hideDevTools: 'Preview DevTools-ыг нуух',
      openDevTools: 'Preview DevTools-ыг нээх',
      finishedRestarting: message =>
        `OpenAmer урьдчилан харах серверийг дахин ачаалж дууслаа${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Сервер дахин ачаалагдахгүй байна: ${message}`,
      unknownError: 'Тодорхойгүй алдаа',
      restartedTitle: 'Preview сервер дахин эжлээ',
      reloadingNow: 'Preview-ийг дахин ачаалж байна.',
      restartFailedTitle: 'Preview-ийг дахин эжлүүлэлт амжилтгүй боллоо',
      restartFailedMessage: 'OpenAmer серверийг дахин эжлүүлж чадсангүй.',
      stillWorking:
        'OpenAmer хэвээр ажиллаж байгаа боловч дахин эжлүүлэлтийн үр дүн yetээр ирээгүй. Серверийн команд foreground дээр ажиллаж байгаа бололтой.',
      workspaceReloading: 'Ажлын орчин өөрчлөгдсөн, preview-ийг дахин ачаалж байна',
      fileChanged: url => `Файл өөрчлөгдсөн тул урьдчилан харах хэсгийг дахин ачаалж байна: ${url}`,
      filesChanged: (count, url) => `${count} файлын өөрчлөлт, урьдчилан харахыг дахин ачаалж байна: ${url}`,
      watchFailed: message => `Урьдчилан харах файлыг хянаж чадсангүй: ${message}`,
      moduleMimeDescription:
        'Модуль скриптүүдийг буруу MIME төрлөөр үйлчилж байна. Иймээс статик файлын сервер төслийн dev серверийн оронд Vite/React аппыг үйлчилж байна гэсэн үг.',
      loadFailedConsole: (code, message) => `Ачаалах амжилтгүй${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Preview хуудсанд хүрч чадсангүй.',
      openTarget: url => `Нээх ${url}`,
      fallbackTitle: 'Урьдчилан харах'
    }
  },
  zones: {
    showHeader: 'Толгойг харуулах',
    hideHeader: 'Толгойг нуух',
    minimize: 'Багасгах',
    restore: 'Сэргээх',
    closeRunningTitle: 'Ажиллаж буй табыг хаах уу?',
    closeRunningBody:
      'Энэ чат хэвээр ажиллаж байна (эсвэл таны хариуг хүлээж байна). Табыг хаахад нуугдана — сессийн ахиц хадгалагдаж, талын панелээс дахин нээж болно.',
    closeRunningConfirm: 'Табыг хаах',
    closeOthers: 'Бусад табыг хаах',
    closeToRight: 'Баруун талын табуудыг хаах',
    closeAll: 'Бүгдийг хаах',
    newSessionTab: 'Шинэ сессийн таб',
    split: dir => `Хуваах ${dir}`,
    move: dir => `Шилжүүлэх ${dir}`,
    dirUp: 'дээш',
    dirDown: 'доош',
    dirLeft: 'зүүн',
    dirRight: 'баруун',
    pluginDisabled: pluginId => `Plugin "${pluginId}" идэвхгүй боллоо`,
    pluginDisabledBody: 'Панелийг буцааж авахын тулд Тохиргоо → Плагинууд дотроос дахин идэвхжүүлнэ үү.',
    missingPane: paneId => `дутуу хэсэг: ${paneId}`,
    editTitle: 'Байрлалууд',
    editHint:
      'Байрлал сонгох эсвэл панелүүдийг бүсүүдийн хооронд шилжүүлнэ үү. Бүсийг хуваахын тулд баруун товчийг дарна уу.',
    reset: 'Сэргээх',
    templates: 'Загварүүд',
    custom: 'Захиалгат',
    newGridLayout: 'Шинэ сүлжээтэй байрлал',
    saveCurrentAs: 'Одоогийн байрлалыг загвар болгон хадгалах',
    nameLayoutPlaceholder: 'Энэ байрлалын нэр өгөө…',
    deletePreset: name => `Устгах ${name}`,
    zoneEditorTitle: 'Бүсний засварлагч',
    editorHintPre: 'хуваахын тулд дарна уу · ',
    editorHintPost:
      ' мөрийн байрыг эсрэг болгоно · нэгтгэхийн тулд бүсүүдээр чирнэ · хэмжээг өөрчлөхийн тулд нийцсэн ирмэгүүдийг чирнэ',
    templateColumns: 'Багана',
    templateRows: 'Мөрүүд',
    templateGrid: 'Тор',
    templatePriority: 'Тэргүүлэх чиглэл',
    zoneTag: index => `бүс ${index}`,
    mergeZones: count => `${count} бүсийг нэгтгэх`,
    customZoneName: count => `Захиалгат ${count} бүс`,
    layoutNamePlaceholder: fallback => `Зохион байгуулалтын нэр (${fallback})`,
    saveApply: 'Хадгалах ба хэрэглэх',
    notExpressible:
      'Энэ зохион байгуулалт салхин хүрд мэт холбогдсон — одоогоор үүрлэсэн хуваалтаар илэрхийлэх боломжгүй',
    zoneCount: count => `${count} бүс`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer гарц холбогдоогүй байна',
    sudoSendFailed: 'Судо нууц үгийг илгээж чадсангүй',
    secretSendFailed: 'Нууцыг илгээж чадсангүй',
    sudoTitle: 'Администраторын нууц үг',
    sudoDesc:
      'OpenAmer-д эрх бүхий команд ажиллуулахын тулд таны судо нууц үг хэрэгтэй. Үүнийг зөвхөн таны локал агент руу илгээнэ.',
    sudoPlaceholder: 'Судо нууц үг',
    secretTitle: 'Нууц утга шаардлагатай',
    secretDesc: 'OpenAmer үргэлжлүүлэхэд итгэмжлэл шаардлагатай.',
    secretPlaceholder: 'нууц утга'
  },
  desktop: {
    audioReadFailed: 'Бичигдсэн аудиог уншиж чадсангүй',
    sessionUnavailable: 'Сесс боломжгүй',
    createSessionFailed: 'Шинэ сесс үүсгэж чадсангүй',
    promptFailed: 'Промпт амжилтгүй боллоо',
    providerCredentialRequired: 'Эхний мессежээ илгээхээс өмнө нийлүүлэгчийн итгэмжлэл нэмнэ үү.',
    emptySlashCommand: 'хоосон слэш команд',
    desktopCommands: 'Десктоп командууд',
    skillCommandsAvailable: count => `${count} ур чадварын командууд боломжтой.`,
    warningLine: message => `анхааруулга: ${message}`,
    yoloArmed: 'YOLO энэ чатад илгээгдсэн',
    yoloOff: 'YOLO илгээгдээгүй',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} энэ сессэд`,
    yoloTitle: 'Нэг л амьдрал',
    yoloToggleFailed: 'YOLO-г шилжүүлж чадсангүй',
    profileStatus: current =>
      `Профайл: ${current}. Өөр профайлд чат эхлэхэд /profile <name> эсвэл "Шинэ сесси" сонголчийг ашиглана уу.`,
    unknownProfile: 'Тодорхойгүй профайл',
    noProfileNamed: (target, available) => `"${target}" нэртэй профайл байхгүй. Боломжит: ${available}`,
    newChatsProfile: name => `Шинэ чатууд ${name} профайлыг ашиглана.`,
    setProfileFailed: 'Профайл тохируулалт амжилтгүй боллоо',
    sttDisabled: 'Үгээс текстэд хувиргах функц тохиргоонд илгээгдээгүй байна.',
    stopFailed: 'Зогсоох амжилтгүй боллоо',
    regenerateFailed: 'Дахин үүсгэх амжилтгүй боллоо',
    editFailed: 'Засах амжилтгүй боллоо',
    resumeFailed: 'Үргэлжлүүлэх амжилтгүй боллоо',
    resumeStrandedTitle: 'Энэ сессийг ачаалаж чадсангүй',
    resumeStrandedBody:
      'Энэ сессийн холбоо тасарч, автомат давталт хүнд орж хасагдлаа. Gateway ажиллаж байгаа эсэхийг шалгаад дахин оролдоно уу.',
    resumeRetry: 'Дахин оролдох',
    nothingToBranch: 'Форклох зүйл байхгүй',
    branchNeedsChat: 'Форклохын өмнө чат эхлээд эсвэл үргэлжлүүлэнэ уу.',
    sessionBusy: 'Сессийг ашиглаж байна',
    branchStopCurrent: 'Энэ чатыг форклохын өмнө одоогийн ээлжиллийг зогсооно уу.',
    branchNoText: 'Энэ мессежид форклох текст байхгүй байна.',
    branchTitle: n => `Ноорог: Форк #${n}`,
    branchFailed: 'Форк амжилтгүй боллоо',
    deleteFailed: 'Устгах амжилтгүй боллоо',
    archived: 'Архивласан',
    archiveFailed: 'Архивлах амжилтгүй боллоо',
    cwdChangeFailed: 'Ажлын директорыг өөрчилж чадсангүй',
    cwdStagedTitle: 'Ажлын директорыг өөрчлөхэд бэлэн болсон',
    cwdStagedMessage: 'cwd өөрчлөлтийг энэ идэвхтэй сессид хэрэглэхийн тулд desktop backend-ийг дахин эхлүүлнэ уу.',
    modelSwitchFailed: 'Модел солих амжилтгүй боллоо',
    sessionExported: 'Сессийг экспортлав',
    sessionExportFailed: 'Сессийг экспортлаж чадсангүй',
    imageSaved: 'Зураг хадгалагдлаа',
    downloadStarted: 'Татах эхэллээ',
    restartToUseSaveImage: 'Зураг хадгалахын тулд OpenAmer Desktop-ийг дахин эхлүүлнэ уу.',
    restartToSaveImages: 'Зураг хадгалахын тулд OpenAmer Desktop-ийг дахин эхлүүлнэ уу',
    imageDownloadFailed: 'Зураг татаж чадсангүй',
    openImage: 'Зураг нээх',
    downloadImage: 'Зураг татах',
    savingImage: 'Зураг хадгалж байна',
    imagePreviewFailed: 'Зурагны урьдчилан харах амжилтгүй боллоо',
    imageAttach: 'Зураг хавталах',
    imageWriteFailed: 'Зурагыг дискэд бичж чадсангүй.',
    imageAttachFailed: 'Зураг хавталах амжилтгүй боллоо',
    attachImages: 'Зураг хавталах',
    clipboard: 'Хувиргаар',
    noClipboardImage: 'Хувиргаарт зураг олдсонгүй',
    clipboardPasteFailed: 'Хувиргаар буулгах амжилтгүй боллоо',
    dropFiles: 'Файлуудыг орхино уу',
    handoff: {
      pickPlatform: 'Очих газраа сонгоно уу',
      success: platform => `${platform}-д шилжүүлсэн. Энд хүссэн үедээ үргэлжлүүлж болно.`,
      systemNote: platform => `↻ ${platform}-д шилжүүлсэн — энд хүссэн үедээ үргэлжлүүлж болно.`,
      failed: error => `Шилжүүлэлт амжилтгүй боллоо: ${error}`,
      timedOut: 'Gateway-г хүлээхэд хугацаа дуусав. `openamer gateway` ажиллаж байгаа юу?'
    }
  },
  errors: {
    genericFailure: 'Ямар нэг зүйл буруу боллоо',
    boundaryTitle: 'Интерфейс дээр ямар нэг зүйл эвдэрсэн',
    boundaryDesc: 'Харагдац дээр таамаглалгүй алдаа гарлаа. Таны чатууд болон тохиргоо хамгаалагдсан.',
    reloadWindow: 'Цонхныг дахин ачаалах',
    openLogs: 'Логуудыг нээх'
  },
  ui: {
    search: {
      clear: 'Хайлтыг цэвэрлэх'
    },
    pagination: {
      label: 'хуудаслалт',
      previous: 'Өмнөх',
      previousAria: 'Өмнөх хуудсанд очих',
      next: 'Дараах',
      nextAria: 'Дараах хуудсанд очих'
    },
    sidebar: {
      title: 'Сайдбар',
      description: 'Мобайл сайдбарыг харуулна.',
      toggle: 'Сайдбарыг харуулах/нуух'
    }
  },
  menu: {
    file: 'Файл',
    view: 'Харагдац',
    agent: 'Агент',
    help: 'Тусламж',
    newSession: 'Шинэ сесс',
    settings: 'Тохиргоо',
    sidebar: 'Хажуугийн цэс',
    fileBrowser: 'Файлын хөтөч',
    layoutEditor: 'Бүтэц засварлагч',
    skills: 'Ур чадвар',
    cron: 'Төлөвлөсөн ажлууд',
    profiles: 'Профайлууд',
    agents: 'Агентууд',
    artifacts: 'Артефактууд',
    keybinds: 'Гарны товчлуурууд',
    about: 'OpenAmer-ийн тухай',
    search: 'Хайх',
    language: 'Хэл',
    theme: 'Сэдэв',
    themeLight: 'Гэрэлгээн',
    themeDark: 'Харанхуй',
    themeSystem: 'Систем'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer агент бэлэн боллоо.',
          'Өнөөдөр юу бүтээх вэ?',
          'Хаанаас ч эхэл.',
          'Таны ажлын талбар нэг промптоор нээгдэнэ.',
          'Та бэлэн болсон үед.'
        ],
        bodies: [
          'Асуулт асуу, алдаа хуулж тавь, эсвэл намайг репо руу чиглүүл. Би код уншиж, хэрэгсэл ажиллуулж, гаргахад чинь тусална.',
          'Даалгавраа өөрийн үгээр тайлбарла. Би зөв хэрэгсэл сонгож, төлөвлөгөөгөө тайлбарлаж, эрсдэлтэй алхмын өмнө тодруулна.',
          'Файлын зам, трайсбэк эсвэл бүдэг санаа хуулж тавь. Би шалгаж, дараагийн алхмыг санал болгож, бүгдийг буцаах боломжтой байлгана.',
          'Репоос хайж, файл засаж, тест ажиллуулж, татах хүсэлт нээ. Зорилгоо хэл, би механик хэсгийг нь хариуцна.',
          'Даалгавар, асуулт эсвэл кодын хэсэг бич. Би сессийг санаж, эх сурвалжаа иш татаж, эргэлзвэл асуухаар зогсоно.'
        ]
      },
      catgirl: {
        headlines: [
          'ня~ бид юу хакердаж байна?',
          '*сунгана* кодлоход бэлэн, ня',
          'мррп! шинэ сесс нээгдлээ',
          'Сүүлээ өргөж, хумсаа хураалаа.',
          'няаа~ openamer тайлан'
        ],
        bodies: [
          'файл залгана уу, асуудалд хөхөлхөнө, эсвэл репо өгнө. амжилтагүй тестүүд дээр үсэрч, цэвэр диф үлдээнэ, нян~',
          'ажлаа тодорхойл. засвар хийж, тестлэж, PR чинь дээр мурнана. болгоомжтой — ашиглагдаагүй импортуудыг шүүнэ!',
          'зорилг өгөөд кодын баазын хөрөнгөөр хөөнө. унших, заслах, ажиллах — бүгд сээрэгтэй сүүлтэй.',
          'алдаа эсвэл төлөвлөгөө залгана уу. би хорьж хөөнө гэдэг шиг чинь: дуурахан, бүрэн, хааяа зумбайна.',
          'хэлээд хангалттай. файлуудыг чинь уншиж, тестүүдийг нь ажиллуулж, салгалтаа цэвэр коммиттой хэвээр орно.'
        ]
      },
      concise: {
        headlines: ['Бэлэн.', 'Оролт хүлээж байна', 'Яв.', 'Бэлтгэлд байна', 'Таны ход'],
        bodies: [
          'Ажлыг тодорхойл. Би хийж өгнө.',
          'Код, алдаа эсвэл зорилгоо оруул. Богино хариулт, хурдан засвар.',
          'Асуу. Би файл уншиж, тест ажиллуулж, засвар илгээнэ. Илүүцгүй.',
          'Нэг мөр хангалттай. Зөвхөн чухал үед дэлгэрэнгүй болгоно.',
          'Команд, асуулт эсвэл файлын зам. Үлдсэнийг би хариуцна.'
        ]
      },
      creative: {
        headlines: [
          'Хоосон репозитори, хүлээж буй курсор',
          'Шинэ канвас, дулаан компилятор',
          'Нэг юм бүтээцгээе',
          'Шинэ файл, шинэ боломжууд',
          'Муза холбогдлоо'
        ],
        bodies: [
          'Юу бүтээх вэ? Санаа, хагас эвдэрсэн функц эсвэл мөрөөдлөө буулга. Би түүнийг хэлбэрт оруулна.',
          'Надад оч өг - функц, рефактор, зэрлэг прототип - тэгээд би түүнийг ажиллуулж болох код болгоно.',
          'Одоо байхгүй зүйлээ тодорхойл. Би тест, файл болон программ интерфейсийг ажиллах ноорог болгон нэгтгэнэ.',
          'Зорилгоор ир, төлөвлөгөөгөө биш. Бид хурдан прототип хийж, дараа нь сайжруулж, ертөнцийг шинээр бичиж болно.',
          'Юуг эргэлж байгаагаа хэл. Жишээнүүдийг хольж, кодын хэсгүүдийг тохируулж, цэвэр commit үлдээнэ.'
        ]
      },
      helpful: {
        headlines: [
          'Чи бэлэн бол бид бэлэн',
          'Өнөөдөр яаж туслах бэ?',
          'Эхлээд',
          'Юу хэрэгтэйгээ хэл',
          'Сайн, энд OpenAmer байна'
        ],
        bodies: [
          'Репозитори нээх, тест ажиллуулах, алдаа засах, эсвэл PR бэлтгэхийг надаас хэл. Алхам алхмаар чамтай хамт явъя.',
          'Файл руу заагаад, алдаа үгүйлж, эсвэл юу байгуулж байгаагаа тайлбарла. Цаашдыг бид харьцуулна.',
          'Жишээ: миний diff-ийг шалга, тестийн бүлгийг ажиллуул, эсвэл энэ функцийг тайлбарла. Кодоо хувьд асуугаад зөвхөн.',
          'Бид файлуудыг засч, команд ажиллуулж, интернэтээс хайж, хэцүү алдаануудыг чамтай хамт шийдэж болно. Зөвхөн ажлаа тодорхойл.',
          'Эхлээд репозиторийн зам эсвэл асуултаа хуваалцаа. Тодорхой хариулт өгөөд хөндсөн файлууд руу холбоос тавьна.'
        ]
      },
      hype: {
        headlines: [
          'ЯВЦГАА! ХҮРГЭХЭД БЭЛЭН!',
          'OpenAmer онлайн. Явцгаа!',
          'Шинэ сесс, хязгааргүй ялалт',
          'БҮРЭН ТӨВЛӨРСӨН',
          'Бэлэн. Маш бэлэн. Хэт бэлэн.'
        ],
        bodies: [
          'Тэр алдаа, тэр репо, тэр солиотой функцын санаагаа хуулж тавь - БИ БҮРЭН ТӨВЛӨРСӨН. Цэвэр диффүүд. Ногоон тестүүд. ЯГ ОДОО.',
          'Даалгавраа өгөөд намайг ажиллахыг хар. Файл уншина, тест ажиллуулна, PR-ууд нээгдэнэ - өнөөдөр бид ХОЖИГДОХГҮЙ, анд минь.',
          'Хамгийн хүнд алдаагаа авчир. Би амьдрал минь үүнээс хамаарсан мэт уншиж, засаж, тестэлж, коммит хийнэ. ЯВЦГАА.',
          'Даалгавраа тайлбарла. Би файлуудыг хурдан гүйлгэж, унаж буй тестүүдийг бут ниргэж, СҮРТЭЙ коммит үлдээнэ. Яв яв яв.',
          'Жижиг үсгийн алдаа эсвэл асар том рефактор - хамаагүй. Би өнөөдөр цэвэр код хүргэнэ. Даалгавраа нэрлээд АЖИЛЛАЯ.'
        ]
      },
      kawaii: {
        headlines: [
          'сайн уу! туслахад бэлэн! (^_^)',
          'OpenAmer-чан ирлээ! <3',
          'Хамтдаа код бичье!! :3',
          'Таны хүслийг хүлээж байна~',
          'Бэлэн, баяртай! (>.<)'
        ],
        bodies: [
          'Алдаа эсвэл файлын замыг буулгаарай, би үүнийг маш эелдэгээр засна. Тест, дифф, PR — бүгд илүү анхааралтайгаар! *гялалз*',
          'Юу хийж байгаагаа хэлээрэй! Би рефактор, жижиг туслах функц, том аймшигтай репо бүгдийг адилхан хайрладаг (>w<)',
          'Алдаа, зорилго эсвэл бүхэл хавтсыг буулгаарай. Би үүнийг маш их хайр, цэвэр коммит мессежтэйгээр эмхэтгэнэ!',
          'Нэг удаад нэг ажил, цэвэрхэн хийгдэнэ! Би тест ажиллуулж, файл засаж, репог чинь дахин дулаахан болгож чадна <3',
          'Сайн уу гэж хэлээрэй эсвэл стек трэйс буулгаарай! Хэт жижиг ажил гэж үгүй, хэт орооцолдсон репо гэж үгүй. Бид хамтдаа тайлна!'
        ]
      },
      noir: {
        headlines: [
          'Өөр репо, өөр бороотой шөнө',
          'Курсор анивчина. Би ч бас.',
          'OpenAmer. Кодын мөрдөгч.',
          'Чимээгүй шөнө, нээлттэй промпт',
          'Хэт жижиг тохиолдол байхгүй'
        ],
        bodies: [
          'Юу эвдэрсэнийг хэл. Би файлуудыг уншиж, мөрөөс дотор мөрдөж, өглөөний цагт ширээн дээр дифф үлдээнэ.',
          'Танд баг байна. Надад тэвчээр болон терминал байна. Тохиолдлыг нэрлээд, би үүнийг ярих хүртэл ажиллана.',
          'Стек трейс, сэжигтэй файл, алибийг буулга. Би мөрүүдийн хооронд уншиж, үнэнтэй буцаж ирнэ.',
          'Аль ч баг мөр үлдээнэ. Надад репозитор болон мөрөө өг — би үүнийг дагаж, засж, файлыг хаана.',
          'Нэг үсгийн алдаа, сегфолт, эсвэл бүтнээрээ эвдэрсэн архитектур — түлхүүрийг өг. Би цэвэр тестүүдээр буцаж ирнэ.'
        ]
      },
      philosopher: {
        headlines: [
          'Кодлох нь асуухтай адил. Асуу.',
          'Анилцсан курсор, нээлттэй оюун',
          'Нэг асуултаас эхэл',
          'Кодыг авч үзээд, дараа нь хэл',
          'Шалгаагүй репозиторыг ажиллуулах утгагүй'
        ],
        bodies: [
          'Ямар асуудал чамны өмнө байна? Түүнийг дүрслээд, бид хэлбэр, шалтгаан, шийдээг нь авч үзнэ.',
          'Тус бүр нууцан асуулт. Өөрийнхийгээ хуваалцаа — би уншиж, дүгнэж, хариу бөгөөд засвар оруулж өгье.',
          'Юу байгуулах, эсвэл юуг ойлгохыг хүсэж байна? Би эхний зарчмаас дүгнэж, засвар хийж, тестээр баталгаажуулна.',
          'Хүссэн төгсгөлөө дүрслэ. Би файлууд, тест, баримтуудын дагуу ажиллаж, явцад олдсон зүйлээ мэдэгдэнэ.',
          'Зам, багц эсвэл зарчим хуваалцаа. Би логикийг дагаж, өөрчлөлт санал болгож, засвар бүрийг үндэслэнэ.'
        ]
      },
      pirate: {
        headlines: [
          'Ахой! Репо аялж явахыг бэлэн үү',
          'OpenAmer хуурийнхэн дээр, арр',
          'Ажлын зорилго юу вэ, атагч?',
          'Ганч тулга дээш, гарчиг бэлэн',
          'Йо хо! Командыг хүлээж байна'
        ],
        bodies: [
          'Оллох зорилгоо нэрлэ — а bug, шинж, хутагдсан тест — би үүнийг мөрөөдөж, ах нөхөг олно, нөхөр. Ялгавруудыг олж авах тэдгээр.',
          'Зурагт (кодод) чиглэгдээрэй — би хувьсагчийг засна, пуужин (тест) харьцуулна, цэвэр PR дээр өргөнө.',
          'Алдаа эсвэл төлөвлөгөөг paste хий, хуурамттай нохой. Би стектрейсээр дамжиж, эрдэнэ авч ирнэ: ногоон тест.',
          'Х-ийн тэмдэглэсэн газрыг хэлж өг. Би зохистой багийн сахилга батаар уншиж, засварлаж, коммит хийнэ, аррр.',
          'Над алдаа, репозиторийн зам эсвэл зоригтой санаа шид. Би баримт бичгүүдийг тонон, ажилладаг кодтой буцаж ирнэ.'
        ]
      },
      shakespeare: {
        headlines: [
          'Ямар даалгавар авчирсан бэ?',
          'Анхаар! OpenAmer бэлэн байна.',
          'Репозиториос ямар мэдээ байна?',
          'Тайз бэлэн, курсор анивчиж байна.',
          'Хэлээч, би үйлдэнэ.'
        ],
        bodies: [
          'Алдаагаа, файлаа, ядарсан тестээ хэлээч; би эрдэмтний гараар, шударга диффээр засна.',
          'Танд төвөг удсан кодыг нэрлэ. Би уншиж, засварлаж, маш цэвэр, шударга нөхөөс гаргана.',
          'Стек мөр эсвэл мөрөөдлөө тавь. Би файлуудыг туулж, тестүүд ажиллуулж, хамгийн энгийн шүлгээр тайлагнана.',
          'Зорилгоо хэл, эрхэм хүн. Салбарууд чинь цэгцлэгдэж, алдаанууд чинь орчноос зайлуулагдана.',
          'Зорилгын нэг мөр хангалттай. Би уншиж, засварлаж, коммит хийгээд түүхийг чинь өөгүй үлдээнэ.'
        ]
      },
      surfer: {
        headlines: [
          'Хөөе найз аа, ажил юу вэ?',
          'Долгион цэвэрхэн, кодлоход бэлэн',
          'Промпт дээр тайван сууж байна',
          'Туслахад догдолж байна, ахаа',
          'Түрлэг дэгдлээ, курсор анивчиж байна'
        ],
        bodies: [
          'Файл, алдаа, ширүүн стек трейс хая — би даван туулна. Цэвэр дифф, ногоон тест, уналтгүй.',
          'Репогийн замаа эсвэл таныг зовоож байгаа алдааг наа. Бид сэлж орж, засаад, сэлж гарна. Амархан.',
          'Юу хийхээ хэл: функц, рефактор, хотфикс. Би тест ажиллуулж, патчийг гаргаж, тайван байлгана, ахаа.',
          'Том алдаа юу? Жижиг үсгийн алдаа юу? Бүхэлд нь дахин бичих үү? Зүгээр л зааж өг. Би кодыг хариуцаж, чи гоё коммитуудтай амраарай.',
          'Ажлаа нэрлээд эхэлцгээе. Би уншиж, засварлаж, тестлээд, үүрийн эргүүлээс ч илүү цэвэр коммит үлдээнэ.'
        ]
      },
      teacher: {
        headlines: [
          'Хичээл эхэллээ',
          'Өнөөдөр юу сурах вэ?',
          'Үүнийг алхам алхмаар тайлбарлахад бэлэн',
          'Асуултаа ирүүлээрэй',
          'Үндсэн зүйлээс эхэлье'
        ],
        bodies: [
          'Дурын файл, ойлголт эсвэл алдааны талаар асуугаарай. Зөвхөн засварыг биш, яагаад гэдгийг тайлбарлаж, ажилласан жишээ үзүүлнэ.',
          'Хянуулах код, засах алдаа эсвэл тайлбарлах ойлголтоо буулгаарай. Би алхам алхмаар хөтөлнө.',
          'Асуудлаа хуваалцаарай. Би үүнийг хэсгүүдэд хувааж, тус бүрийг тайлбарлаж, дараагийн асуудлыг өөрөө шийдэх чадвартай болгоно.',
          'Бид кодоо хамт уншиж, үндсэн шалтгааныг олж, дараа дахин ашиглах боломжтой сэтгэхүйн загварыг бүрдүүлнэ.',
          'Сэдвээ нэрлэх эсвэл хэсгээ буулгаарай. Тайлбар, үгээр дүрсэлсэн диаграмм, дасгалын удирдамжийг хүлээнэ үү.'
        ]
      },
      technical: {
        headlines: [
          'Командын бүрхүүл холбогдлоо. Оролтыг хүлээж байна.',
          'Агентын давталт идэвхгүй',
          'Илгээхэд бэлэн',
          'Стандарт оролт нээлттэй',
          'Хэрэгсүүд эхэлжээ'
        ],
        bodies: [
          'Репозиторийн зам, амжилтгүй тест эсвэл стек трейс өгнө. Хэрэгсүүд: fs, git, exec, search, patch, http.',
          'Хэрэгсүүдийг дуудах промпт илгээнэ. Олон файлын засвар, тест ажиллагаа, git үйлдэл, вэб татгал зэрэг дэмжинэ.',
          'Даалгаа оруулна. Би төлөвлөж, хэрэгсүүд дуудаж, гаралтыг шалгана. Лог урсгалж харагдана; diff-ийг хэрэглэхээс өмнө буцаана.',
          'Ердийн хэл эсвэл бүтэцтэй команд хүлээн авна. Ердийн дараалал: унших -> төлөвлөх -> засварлах -> тест -> тайлан.',
          'файл систем, терминал, git, браузер, хайлт. Өөрчлөлтийг танилцуулна; би diff ба тестийн гаралтыг буцаана.'
        ]
      },
      uwu: {
        headlines: [
          'уву туслахад бэлэн!',
          'openamer-san сонсож байна',
          '*жижиг клавиатурын дуу*',
          'Бид зүйлсийг засъя!',
          'Таны командыг хүлээж байна!'
        ],
        bodies: [
          'алдаатай файл эсвэл кодоо буулгаарай~ бид уншиж, засч, тест хийнэ, оо diff дээр жижиг хөл мөртэй оwo',
          'даа, ажлаа хэл, ямар ч жижиг байсан~ би цэвэр коммит, гоёж рефактор хийж өгье, нюу~',
          'дүүрэн алдааны мессеж ирлээ! би буглаа олж, засч, ард нь баяртай тест хамтдаа үүсгэе ово',
          'алдааны нэгэн зам өгөөд би асан авъя уву. муу кодыг хар, чадлынхаа хүрээнд~',
          'би тест ажиллуулж, файл засч, PR нээж чадна. зүгээр л тэр үгийг хэл, найз уву'
        ]
      }
    },
    fallback: {
      headlines: [
        'Бид өнөөдөр юугаар хийж байна вэ?',
        'Юуны тухай бодож байна вэ?',
        'OpenAmer юуг шалгах ёстой вэ?',
        'Эндээс эхлэх вэ?',
        'Анхаарах зүйл юу вэ?'
      ],
      bodies: [
        'Алдаа, салгаа, төлөвлөгөө эсвэл бодолгүй санаа явуул. Би репозиторийг шалгаад дараагийн тодруулсан алхам болгон хувиргана.',
        'Код, асуулт эсвэл гацсан хэсгийг авч ир. Өөрчлөхөөс өмнө бүхнийг ойлгоно.',
        'Ажлаа, ажиллаагүй зам эсвэл дуусалсан төлөвлөгөөг явуул. Үйлдэл болгон хувиргахад туслая.',
        'Асуудал, зорилго эсвэл файлыг авч ир. Эхлээд шалгаад дараагийн алхмыг тодруулна.',
        'Байгаа мэдээллээ явуул. Төлөвлөгөө эсвэл засвар болгон эмхлэхэд туслая.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} горим асаалттай байна. Юу дээр ажиллах вэ?',
        '${label} OpenAmer юуг харах ёстой вэ?',
        '${label} горим бэлэн байна.',
        '${label} OpenAmer юуг шийдэх вэ?',
        'Эндээс эхлэх вэ?'
      ],
      bodies: [
        'Ажлаа, файлаа эсвэл бодолгүй санаагаа явуул. Чиний тохируулсан дуунгаар хэлж, ажлыг энэ репозитортой холбоотой байлгана.',
        'Мэдээлэл эсвэл гацсан хэсгийг авч ир. Чиний тохируулсан зан чанарын дагуу хариулна.',
        'Асуудал, файл эсвэл санаагаа явуул. Чиний тохируулсан зан чанарын дагуу ажиллана.',
        'Ажлаа энд орхи. Ажлыг репозитортой холбоотой байлгана.',
        'Мэдээллээ өг, би ${label} горимоор хариулна.'
      ]
    }
  }
})
