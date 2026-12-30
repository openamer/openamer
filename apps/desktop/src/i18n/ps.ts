import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ps — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ps = defineLocale({
  profiles: {
    soulSaved: 'SOUL.md خوندي شو',
    failedLoad: 'پروفایلونه بارول ناکام شو',
    failedDelete: 'پروفایل حذف کول ناکام شو',
    failedCopy: 'د تنظیم امر کاپي کول ناکام شو',
    failedLoadSoul: 'SOUL.md بارول ناکام شو',
    failedSaveSoul: 'SOUL.md خوندي کول ناکام شو',
    failedCreate: 'پروفایل جوړول ناکام شو',
    failedRename: 'پروفایل نوم بدلول ناکام شو',
    refresh: 'پروفایلونه تازه کړئ',
    refreshing: 'پروفایلونه تازه کیږي',
    default: 'ډیفالټ',
    defaultBadge: 'ډیفالټ',
    rename: 'نوم بدل کړئ',
    renameMenu: 'نوم بدل کړئ…',
    editSoul: 'SOUL.md سم کړئ…',
    copySetup: 'ترتیب کاپي کړئ',
    copying: 'کاپي کیږي...',
    modelLabel: 'ماډل',
    skillsLabel: 'مهارتونه',
    notSet: 'نه دی ټاکل شوی',
    soulDesc: 'سیسټم پرامپټ او د شخصیت لارښوونې چې په دې پروفایل کې شاملې دي.',
    soulOptional: 'اختیاري',
    soulPlaceholderCloned: 'کاپي شوی',
    soulPlaceholderEmpty: 'خالي',
    unsavedChanges: 'ناسپارل شوي بدلونونه',
    loadingSoul: 'SOUL.md بار کیږي...',
    emptySoul: 'خالي SOUL.md — شخصیت لیکل پیل کړئ...',
    saving: 'خوندي کیږي...',
    saveSoul: 'SOUL.md خوندي کړئ',
    deleteTitle: 'پروفایل حذف کړم؟',
    deleteDescPrefix: 'دا به حذف کړي',
    deleteDescMid: 'او به یې لرې کړي',
    deleteDescSuffix: 'فولډر. دا نشي بیرته راګرځیدلی.',
    deleting: 'حذف کیږي...',
    createDesc: 'پروفایلونه خپلواک OpenAmer چاپیریالونه دي: جلا ترتیبات، مهارتونه، او SOUL.md.',
    nameLabel: 'نوم',
    cloneFrom: 'له دې څخه کاپي کړئ',
    cloneFromNone: 'هیڅ (خالي)',
    cloneFromDesc: 'ترتیبات، مهارتونه او SOUL.md د ټاکل شوي سرچینې پروفایل څخه کاپي کوي.',
    cloneFromDefault: 'له ډیفالټ څخه کاپي کړئ',
    cloneFromDefaultDesc: 'ترتیبات، مهارتونه او SOUL.md د خپل ډیفالټ پروفایل څخه کاپي کړئ.',
    nameRequired: 'نوم اړین دی.',
    creating: 'جوړیږي...',
    createAction: 'پروفایل جوړ کړئ',
    renameTitle: 'د پروفایل نوم بدل کړئ',
    renameDescPrefix: 'د نوم بدلون پروفایل فولډر او هر ډول رېپر سکریپټونه تازه کوي په',
    renameDescSuffix: '.',
    newNameLabel: 'نوی نوم',
    renaming: 'نوم بدلېږي...',
    created: 'پروفایل جوړ شو',
    renamed: 'د پروفایل نوم بدل شو',
    deleted: 'پروفایل ړنګ شو',
    setupCopied: 'د تنظیم کولو کمانډ کاپي شو',
    close: 'پروفایلونه بند کړئ',
    nameHint: 'لږ حروف، ارقام، خاړو، او انډر سکور. باید له حرف يا رقم سره پیل شي.',
    title: 'پروفایلونه',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'پروفایلونه لټون کړئ...',
    loading: 'پروفایلونه لوستل...',
    newProfile: 'نوی پروفایل',
    allProfiles: 'ټول پروفایلونه',
    showAllProfiles: 'ټول پروفایلونه ښکاره کړئ',
    switchToProfile: name => `${name} ته بدل کړئ`,
    manageProfiles: 'پروفایلونه مدیریت کړئ…',
    actionsFor: name => `${name} لپاره اقدامات`,
    color: 'رنګ…',
    colorFor: name => `${name} لپاره رنگ`,
    setColor: color => `رنګ ${color} تنظیم کړئ`,
    autoColor: 'خودکار',
    noProfiles: 'هیچ پروفایل شتون نه شته.',
    selectPrompt: 'يو پروفایل انتخاب کړئ تاڅه تفصیلات وګورئ.',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'محيط',
    soulPlaceholder: mode => `دا پروفایل لپاره سيسټم پرامپټ / شخصيت.
خالي وگورئ تا ${mode} پیش فرض ساتل شي.`,
    invalidName: hint => `نامعتبر نوم. ${hint}`
  },
  cron: {
    close: 'کرون تړل',
    title: 'د مهالویش کارونه',
    search: 'د کرون کارونه لټول...',
    loading: 'کرون کارونه بارېږي...',
    states: {
      enabled: 'فعال',
      scheduled: 'مهالویش شوی',
      running: 'چلندوی',
      paused: 'وقفه شوی',
      disabled: 'غیر فعال',
      error: 'خطا',
      completed: 'پای شوی'
    },
    deliveryLabels: {
      local: 'دا ډیسټاپ',
      email: 'ایمیل',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'ورځنۍ',
      weekdays: 'د اونۍ ورځې',
      weekly: 'اونیزه',
      monthly: 'ماهیانه',
      hourly: 'ساعتي',
      'every-15-minutes': 'هر ۱۵ دقیقې',
      custom: 'د سمه'
    },
    scheduleHints: {
      daily: 'هره ورځ د سهار ۹:۰۰',
      weekdays: 'د دوشنبه نه تر جمعې پورې د سهار ۹:۰۰',
      weekly: 'هره دوشنبه د سهار ۹:۰۰',
      monthly: 'د هرې میاشتې لومړۍ ورځ د سهار ۹:۰۰',
      hourly: 'د هرې ساعت د سرې',
      'every-15-minutes': 'هر ۱۵ دقیقې',
      custom: 'کرون سینتکس یا طبیعي ژبه'
    },
    days: {
      '0': 'یکشنبه',
      '1': 'دوشنبه',
      '2': 'سه‌شنبه',
      '3': 'چهارشنبه',
      '4': 'پنجشنبه',
      '5': 'جمعه',
      '6': 'شنبه',
      '7': 'یکشنبه'
    },
    blueprints: {
      emptyDesc: 'د هېڅ بک‌اند لپاره اتومیشن بلیوپرټین شتون نه لري.',
      tab: 'بلو پرینټونه',
      startFrom: 'از ... پیل کړه',
      custom: 'مختص',
      subtitle: 'تیار اتومیشنونه',
      dialogDesc: 'تفصیلونه پورې کړه او یې شیدول کړه.',
      scheduleIt: 'یې شیدول کړه',
      scheduling: 'شیدول کول...',
      scheduled: 'بلو پرینټ شیدول شوی',
      loading: 'بلو پرینټونه لوستل...',
      failedLoad: 'بلو پرینټونه لوستل ناکام',
      emptyTitle: 'هیچ بلو پرینټونه شتون نه لري'
    },
    topOfHour: 'د هر ساعت په پیل کې',
    newCron: 'نوی کرون',
    emptyDescNew:
      'یو پرامپټ د کرون اظهار له مخې د چلولو لپاره مهالوېش کړئ. OpenAmer به یې چل کړي او پایلې به هغه ځای ته ورسوي چې تاسو یې غوره کوئ.',
    emptyDescSearch: 'یوه پراخه لټون پوښتنه وآزمویئ.',
    emptyTitleNew: 'لا تر اوسه مهالوېش شوي کارونه نشته',
    emptyTitleSearch: 'هیڅ مطابقت نشته',
    last: 'وروستی:',
    next: 'راتلونکی:',
    noRuns: 'لا تر اوسه هېڅ چل نشته',
    manage: 'مدیریت',
    showRuns: 'چلونه ښکاره کړه',
    hideRuns: 'چلونه پټ کړه',
    runHistory: 'د چلېدو تاریخچه',
    actionsTitle: 'د کرون کار کړنې',
    resume: 'کرون بیا پیل کړه',
    pause: 'کرون ودروه',
    resumeTitle: 'بیا پیل کړه',
    pauseTitle: 'ودروه',
    triggerNow: 'اوس چل کړه',
    edit: 'کرون سم کړه',
    deleteTitle: 'د کرون کار ړنګ کړو؟',
    deleteDescPrefix: 'دا به لرې کړي',
    deleteDescSuffix: 'په تلپاتې توګه. دا به سمدلاسه له چلېدو ودرېږي.',
    deleting: 'ړنګېږي...',
    resumed: 'کرون بیا پیل شو',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ورځ ${value}`,
    everyDayAt: time => `هر ورځ به ${time}`,
    weekdaysAt: time => `هفتې ورځې به ${time}`,
    everyDayOfWeekAt: (day, time) => `هر ${day} به ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `مھنۍ ورځ ${dayOfMonth} به ${time}`,
    everyHourAt: minute => `هر ساعت به :${minute}`,
    actionsFor: title => `${title} لپاره اقدامات`,
    paused: 'کرون منجمد شوه',
    triggered: 'کرون فعال شوه',
    deleted: 'کرون وټاکل شوه',
    created: 'کرون جوړ شوه',
    updated: 'کرون نوې شوه',
    failedLoad: 'کرون کارونه لوستل ناکام',
    failedUpdate: 'کرون کار نوې کول ناکام',
    failedTrigger: 'کرون کار فعال کول ناکام',
    failedDelete: 'کرون کار وټاکل ناکام',
    failedSave: 'کرون کار ساتل ناکام',
    editTitle: 'کرون کار سمول کړئ',
    createTitle: 'نوی کرون کار',
    editDesc: 'برنامه، پرامپټ، يا رسني هدف نوې کړئ. بدلونونه په بله اجرا کې کارا شي.',
    createDesc: 'يو پرامپټ بروګرام کړئ تا خودکار اجرا شي. کرون نحو يا طبیعی عبارت کاروئ وکړئ وکړئ "هر 15 منټ".',
    nameLabel: 'نوم',
    namePlaceholder: 'سهارني بریفنگ',
    promptLabel: 'پرمپټ',
    promptPlaceholder: 'ما د سلیک تریډونو او ایمیل یې خلاصه کړه او ما ته لوړ ۵ وپوښته...',
    frequencyLabel: 'تکرار',
    deliverLabel: 'ته وړاندې کړه',
    deliverNeedsHomeChannel: 'لومړی یوه کور چینل تنظیم کړئ',
    modelLabel: 'ماډل',
    modelDefault: 'پیش‌فرض (نړیوال ماډل)',
    customScheduleLabel: 'مختص شیدول',
    customPlaceholder: '۰ ۹ * * * یا ورځې ۹ بجه',
    customHint: 'کرون ایکسپرشن، یا جملې وکول „هر ساعت“ یا „ورځې ۹ بجه“.',
    optional: 'اختیاري',
    promptRequired: 'پرمپټ لازمه ده.',
    promptScheduleRequired: 'پرمپټ او شیدول لازمه دي.',
    scheduleRequired: 'شیدول لازمه ده.',
    scriptOnlyEditHint: 'تنها سکرپټ کار (هیچ AI پرمپټ نه). کار ID:',
    saveChanges: 'بدلونونه ساتل',
    createAction: 'کرون جوړ کړه',
    tabs: {
      jobs: 'کارونه',
      blueprints: 'بلو پرینټونه'
    },
    runOk: 'سمه ده',
    runFailed: 'ناکام شو'
  },
  keybinds: {
    actions: {
      'composer.help': 'ژر مرسته',
      'composer.history': 'پاپ اوړر / تاریخ بدله کړئ',
      'composer.cancel': 'پاپ اوړر بندول · کار ملغوه کړئ',
      'keybinds.openPanel': 'د کیبورډ لنډیزونه پرانیزئ',
      'nav.commandPalette': 'د کمانډ پیلټ پرانیزئ',
      'nav.commandCenter': 'د کمانډ مرکز پرانیزئ',
      'nav.settings': 'تنظیمات پرانیزئ',
      'nav.profiles': 'پروفایلونه پرانیزئ',
      'nav.skills': 'مهارتونه پرانیزئ',
      'nav.messaging': 'پیغام رسول پرانیزئ',
      'nav.artifacts': 'آرټیفیکټونه پرانیزئ',
      'nav.cron': 'مهال ویش شوې دندې پرانیزئ',
      'nav.agents': 'ایجنټونه پرانیزئ',
      'session.new': 'نوی سېشن',
      'session.newTab': 'نوی سېشن ټب',
      'session.newWindow': 'نوې کړکۍ',
      'session.next': 'بل سېشن',
      'session.prev': 'پخوانی سېشن',
      'session.slot.1': 'وروستي سېشن 1 ته وګرځئ',
      'session.slot.2': 'وروستي سېشن 2 ته وګرځئ',
      'session.slot.3': 'وروستي سېشن 3 ته وګرځئ',
      'session.slot.4': 'وروستي سېشن 4 ته وګرځئ',
      'session.slot.5': 'وروستي سېشن 5 ته وګرځئ',
      'session.slot.6': 'وروستي سېشن 6 ته وګرځئ',
      'session.slot.7': 'وروستي سېشن 7 ته وګرځئ',
      'session.slot.8': 'وروستي سېشن 8 ته وګرځئ',
      'session.slot.9': 'وروستي سېشن 9 ته وګرځئ',
      'session.focusSearch': 'سېشنونه وپلټئ',
      'session.togglePin': 'اوسنی سېشن پین / پین لرې کړئ',
      'workspace.newWorktree': 'نوی ورکټري',
      'composer.focus': 'کمپوزر ته تمرکز',
      'composer.modelPicker': 'د ماډل ټاکونکی پرانیزئ',
      'composer.voice': 'غږیزه خبرې پیل / ودروئ',
      'view.toggleSidebar': 'د سېشنونو اړخ پټ/ښکاره کړئ',
      'view.toggleRightSidebar': 'د فایلونو براوزر پټ/ښکاره کړئ',
      'view.toggleReview': 'د بیاکتنې پین پټ/ښکاره کړئ',
      'view.showFiles': 'د فایلونو براوزر ښکاره کړئ',
      'view.showTerminal': 'ټرمینل پرله کړئ',
      'view.newTerminal': 'نوی ټرمینل',
      'view.nextTerminal': 'نېټه ټرمینل',
      'view.prevTerminal': 'مخکې ټرمینل',
      'view.closeTerminal': 'ټرمینل بند کړئ',
      'view.terminalSelection': 'ټرمینل انتخاب کمپوزر ته وړاندې کړئ',
      'view.closeTab': 'ټیب بند کړئ',
      'view.reopenTab': 'بند شوی ټیب نوي وکړئ',
      'view.flipPanes': 'سایدبار لټونکي جابجا کړئ',
      'appearance.toggleMode': 'روشن / تیره پرله کړئ',
      'profile.default': 'پیش‌فرض پروفایل ته بدل کړئ',
      'profile.switch.1': 'پروفایل 1 ته بدل کړئ',
      'profile.switch.2': 'پروفایل 2 ته بدل کړئ',
      'profile.switch.3': 'پروفایل 3 ته بدل کړئ',
      'profile.switch.4': 'پروفایل 4 ته بدل کړئ',
      'profile.switch.5': 'پروفایل 5 ته بدل کړئ',
      'profile.switch.6': 'پروفایل 6 ته بدل کړئ',
      'profile.switch.7': 'پروفایل 7 ته بدل کړئ',
      'profile.switch.8': 'پروفایل 8 ته بدل کړئ',
      'profile.switch.9': 'پروفایل 9 ته بدل کړئ',
      'profile.switch.10': 'پروفایل 10 ته بدل کړئ',
      'profile.switch.11': 'پروفایل 11 ته بدل کړئ',
      'profile.switch.12': 'پروفایل 12 ته بدل کړئ',
      'profile.switch.13': 'پروفایل 13 ته بدل کړئ',
      'profile.switch.14': 'پروفایل 14 ته بدل کړئ',
      'profile.switch.15': 'پروفایل 15 ته بدل کړئ',
      'profile.switch.16': 'پروفایل 16 ته بدل کړئ',
      'profile.switch.17': 'پروفایل 17 ته بدل کړئ',
      'profile.switch.18': 'پروفایل 18 ته بدل کړئ',
      'profile.next': 'نېټه پروفایل',
      'profile.prev': 'مخکې پروفایل',
      'profile.toggleAll': 'ټول پروفایلونه وګورئ',
      'profile.create': 'پروفایل جوړ کړئ',
      'composer.send': 'پیغام وړاندې کړئ',
      'composer.newline': 'نوی لیکه داخل کړئ',
      'composer.steer': 'چلند برخۀ کنټرول کړئ',
      'composer.queue': 'پیغام کتار ته اضافه کړئ',
      'composer.sendQueued': 'نېټه کتاری برخه وړاندې کړئ',
      'composer.mention': 'فایلونه، فولډرونه، URLs رجستر کړئ',
      'composer.slash': 'اسلش کمانډ پېلټ'
    },
    set: 'ټاکل',
    categories: {
      composer: 'کمپوزر',
      profiles: 'پروفایلونه',
      session: 'سېشن',
      navigation: 'نیویګیشن',
      view: 'لید'
    },
    title: 'کیبورڈ لټونکي',
    subtitle: open => `کلیک یوه لټون ته وکړئ چې دا نوي ترلاسه کړي · ${open} دا پنل نوي وکړي.`,
    search: 'لټونکي لټون وکړئ…',
    rebind: 'نوي ترلاسه کړئ',
    reset: 'پیش‌فرض ته واپس کړئ',
    resetAll: 'ټول واپس کړئ',
    pressKey: 'يو کلید دب کړئ…',
    conflictWith: label => `هم په “${label}” ته اړونده شوی`
  },
  language: {
    label: 'ژبه',
    description: 'د ډیسکتاپ انټرفیس لپاره ژبه وټاکئ.',
    saving: 'ژبه خوندي کېږي…',
    saveError: 'د ژبې په نویولو کې ناکامۍ',
    switchTo: 'ژله بدله کړئ',
    searchPlaceholder: 'د ژبو لپاره لټون…',
    noResults: 'هیڅ ژبه ونه موندل شوه'
  },
  settings: {
    closeSettings: 'تنظیمات بندول',
    exportConfig: 'تنظیمات وصداو کړئ',
    importConfig: 'تنظیمات وارد کړئ',
    resetToDefaults: 'بنسټیز ته بېرته راستنول',
    resetConfirm: 'ټول تنظیمات د OpenAmer بنسټیزو ته راستن کړئ؟',
    exportFailed: 'وصداو ناکام شو',
    resetFailed: 'راستنول ناکام شو',
    nav: {
      providers: 'عرضه کوونکي',
      providerAccounts: 'حسابونه',
      providerApiKeys: 'د API کلیدي',
      providerCustomEndpoints: 'ځانګړي پایانقطې',
      gateway: 'دروازه',
      apiKeys: 'وسایل او کلیدي',
      keybinds: 'کیبورډ لنډمې',
      keysTools: 'وسایل',
      keysSettings: 'تنظیمات',
      archivedChats: 'آرشیف شوي چټونه',
      about: 'د اپلیکیشن په اړه',
      billing: 'بلنګ',
      notifications: 'خبرتیاوې',
      plugins: 'پلگینونه',
      mcp: 'MCP',
      groups: {
        chat: 'چټ او ځوابونه',
        connect: 'لاسرسی او کیلي',
        behavior: 'چلند',
        surface: 'انټرفیس',
        system: 'سیستم'
      },
      appearanceViews: {
        display: 'ښودنه',
        language: 'ژبه',
        pet: 'ملګری',
        theme: 'تیم'
      },
      modelViews: {
        main: 'اصلي ماډل',
        fallback: 'بدیل ماډلونه',
        auxiliary: 'مرستندویه ماډلونه',
        subagents: 'فرعي ایجنټان',
        moa: 'د ایجنټانو ترکیب'
      }
    },
    plugins: {
      title: 'د ډیسکتاپ پلگینونه',
      blurb:
        'د UI پوسونکي چې په دې اپلیکیشن کې بار شوي — د بیلډ سره شامل، یا په `desktop-plugins` پوښۍ کې کېږدي (په ګرځ کې چې OpenAmer لیکي). غیرفعالول پلگین په فوری ډول له پلېته یوځي او د ریسټارټ له وروسته ډاګه ځي.',
      openFolder: 'د پلگینونو پوښۍ پرانیستل',
      rescan: 'دوباره وڅیښول',
      reveal: 'په فایل مینیجر کې ښودل',
      enable: 'فعالول',
      disable: 'غیرفعالول',
      failed: 'ناکام',
      count: n => `${n} نصب شوی`,
      empty: 'هیڅ ڈیسکټاپ پلگ انهن اوږد نصب نه شوي دی.',
      kinds: {
        bundled: 'بندل شوی',
        disk: 'ډسک کې',
        runtime: 'رانټایم'
      },
      manage: 'د ایجنټ پلگینونه اداره کړئ'
    },
    config: {
      none: 'هیڅ',
      noneParen: '(هیڅ)',
      builtinOnly: 'یوازې داخلی',
      notSet: 'تنظیم نشوی',
      commaSeparated: 'پەڕپەڕې شوی ارزښتونه',
      loading: 'د OpenAmer تنظیمات بارېږي...',
      emptyTitle: 'د تنظیمولو لپاره څه نشته',
      emptyDesc: 'دا برخه کې د تنظیمولو وړتیا نړۍ نشته.',
      failedLoad: 'تنظیمات بارول نشي',
      autosaveFailed: 'خودکار ذخیره نشي',
      imported: 'تنظیمات وارد شول',
      invalidJson: 'ناڅاپل JSON',
      keepAwakeTitle: 'کمپیوټر بیدار پاتې کړئ',
      keepAwakeDesc:
        'دا ماشین د خوب له پاتې کېدو څخه وځپاره کړئ ترڅو اوږد یا شپې وځتونې دوام ورکړي. ښکته شکاڼه اوس هم کمېدلی شي.'
    },
    credentials: {
      pasteKey: 'کلید پیسټ کړئ',
      optional: 'اختیاري',
      enterValueFirst: 'لومړی ارزښت داخل کړئ.',
      couldNotSave: 'سند نه شو ذخیره کول.',
      remove: 'لرې کړئ',
      getKey: 'کلید ترلاسه کړئ',
      saving: 'د ذخیرې کولو په حال کې',
      pasteLabelKey: label => `${label} کلید پیسټ کړئ`
    },
    envActions: {
      credentialActions: 'د سند عملیات',
      manageInKeys: 'په API کلیدونو کې مدیریت وکړئ',
      docs: 'اسناد',
      hideValue: 'ارزښت پټ کړئ',
      revealValue: 'ارزښت ښکاره کړئ',
      replace: 'بدل کړئ',
      set: 'ټاکل کړئ',
      clear: 'پاک کړئ',
      actionsFor: label => `${label} لپاره اقدامات`
    },
    gateway: {
      loading: 'د ډیټا وېښې تنظیمات بارېږي...',
      unavailableTitle: 'د ډیټا وېښې تنظیمات دسترس نه لري',
      unavailableDesc: 'د ډیسکټاپ IPC پل په ډیټا وېښې تنظیماتو کې دسترس نه لري.',
      title: 'د ډیټا وېښې اتصال',
      envOverride: 'د چندمحیطی له مخې بدلون',
      intro:
        'OpenAmer Desktop په ډیفالټ ډول خپله ځایي ګیټوې پیلوي. لیرې ګیټوې هغه وخت وکاروئ چې غواړئ دا اپلیکیشن پر بل ماشین د مخکې روان OpenAmer بیکنډ کنټرول کړي یا د باوري پراکسي شاته وي. لاندې یو پروفایل وټاکئ ترڅو هغه ته خپل لیرې کوربه ورکړئ.',
      appliesTo: 'پلی کېږي',
      allProfiles: 'ټول پروفایلونه',
      defaultConnection: 'د هرې دې پروفایل د percept ډیفالټ اتصال چې د خپلې بدلون نه لري.',
      envOverrideTitle: 'د چندمحیطی متغیرونه دا ډیسکټاپ سیشن کنټرولوي.',
      envOverrideDesc:
        'ترڅو لاندې ذخیره شوی تنظیم وکاروئ، OPENAMER_DESKTOP_REMOTE_URL او OPENAMER_DESKTOP_REMOTE_TOKEN unset کړئ.',
      profileConnection: profile =>
        `کنکشن یوازې کارول کیږي کله چې “${profile}” فعال پروفایل دی. کارول پیشفول ګیټ وګورئ کله چې د یې اووررایډ حذف شي.`,
      modeTitle: 'انځورونې موډ',
      localTitle: 'مقامی ګیتوی',
      localDesc: 'localhost کې شخصي OpenAmer بیک اینډ راپورته کړئ. دا پیش‌فرض دی او آفلاین کار کوي.',
      inheritTitle: 'پیش‌فرض ګیتوی کارول',
      inheritDesc: 'دا پروفایل د نوي کولو حذف کړئ او پیش‌فرض انځورونه کارول.',
      remoteTitle: 'دورګی ګیتوی',
      remoteDesc: 'دا ڈیسک تاپ شل ته دورګی OpenAmer بیک اینډ وصل کړئ.',
      remoteAuthHint: 'هوسټ شوي ګیتویونه OAuth یا کارن نوم/پاسورډ کارول؛ خپل-هوسټ شويونه سیشن توکن کارولای شي.',
      cloudTitle: 'د OpenAmer کلاوډ',
      cloudDesc: 'یو ځل د OpenAmer Cloud ته ننوتل او له خپل حساب څخه د اجنټانو څخه وټاکئ — URL نه شته چې ولګول شي.',
      cloudSignInTitle: 'د OpenAmer کلاوډ',
      cloudSignIn: 'به OpenAmer Cloud کې داخل شئ',
      cloudSignedIn: 'به OpenAmer Cloud کې داخل شوی',
      cloudNeedsSignIn: 'د OpenAmer Cloud ته ننوتل ترڅو د خپل حساب اجنټان ومومئ.',
      cloudSignedInDesc: 'تاسو ننوتلي یاست. لاندې یو اجنټ وټاکئ؛ غونډه به په اوتومات ډول تازه شي.',
      cloudAgentsTitle: 'ستاسو اجنټان',
      cloudOrgPickerTitle: 'تنظیم انتخاب کړئ',
      cloudOrgSelect: 'انتخاب کړئ',
      cloudOrgChange: 'تنظیم بدلول',
      cloudOrgRole: role => `رول: ${role}`,
      cloudLoadingAgents: 'ستاسو اجنټان بار کېږي…',
      cloudNoAgents: {
        before: 'په دې حساب کې هیڅ اجنټ نه موندل شو. یو جوړ کړئ په ',
        linkText: 'OpenAmer پورټال',
        after: ', بال تازه کړئ.'
      },
      cloudRefresh: 'تازه کړئ',
      cloudConnect: 'انځور کړئ',
      cloudConnecting: 'انځورونکی…',
      cloudDiscoverFailed: 'ستاسو OpenAmer Cloud اجنټان نشو بار کولی',
      cloudConnectFailed: 'نومې اجنټ سره نښلول نشو کولی',
      cloudSignInFailed: 'OpenAmer Cloud داخله ناکام شوه',
      cloudSignedOutTitle: 'له OpenAmer Cloud څخه بهر شوی',
      cloudSignedOutMessage: 'OpenAmer Cloud سیشن پاک شوه.',
      cloudConnectedTitle: 'انځور شوی',
      cloudConnectedPill: 'انځور شوی',
      cloudConnectedTo: name => `انځور شوی ${name} ته.`,
      cloudAgentProvisioning: 'تجهیز…',
      cloudStatusLabel: status => `حالت: ${status}`,
      remoteUrlTitle: 'دورګی URL',
      remoteUrlDesc: 'د دورګی داشبورډ بیک اینډ بنيادي URL. پاتھ پیشوندونه سپورت شوي دي، مثل /openamer.',
      probing: 'د چاڼه چې دا ګیتوی څنګه تصدیق کوي…',
      probeError: 'اوس نوې دا ګیت وی نه رسېدلی شوی. URL کتنه وکړئ — د تصدیق میتود به ښکاره شي کله چې دا جواب ورکړي.',
      signedIn: 'وروستل شوی',
      signIn: 'وروستل',
      signOut: 'دروستل',
      signInWith: provider => `د ${provider} سره وروستل`,
      authTitle: 'تصدیق',
      authSignedInPassword: 'دا ګیت کارونکی نوم او رمز کاروي. تاسو وروستل یاست؛ سیشن به خپله وخت سره تازه شي.',
      authSignedInOauth: 'دا ګیت OAuth کاروي. تاسو وروستل یاست؛ سیشن به خپله وخت سره تازه شي.',
      authNeedsPassword: 'دا ګیت کارونکی نوم او رمز کاروي. وروستل وکړئ چې دا ڈیسکټاپ برنامه تخويل شوي.',
      authNeedsOauth: provider => `دا ګیت OAuth کاروي. د ${provider} سره وروستل وکړئ چې دا ڈیسکټاپ برنامه تخويل شوي.`,
      tokenTitle: 'د سیشن توکن',
      tokenDesc: 'د ڈیش بورډ د سیشن توکن چې د REST او WebSocket رسني لپاره کاروي. خالي وگورئ چې ساتل توکن ساتل شي.',
      existingToken: value => `موجود توکن ${value}`,
      savedToken: 'ساتل شوی',
      pasteSessionToken: 'د سیشن توکن پیسټ وکړئ',
      testRemote: 'د ریموټ آزمه وکړئ',
      saveForRestart: 'د بیا اغاز لپاره ساتل وکړئ',
      saveAndReconnect: 'ساتل او بیا وصل وکړئ',
      diagnostics: 'تشخیصونه',
      diagnosticsDesc: 'desktop.log ښکاره وکړئ ستاسو د فایل منیجر کې — کارا امله چې ګیت نه یې پیل کړي.',
      openLogs: 'لاګونه وکړه',
      incompleteTitle: 'د ریموټ ګیت ناکامل',
      incompleteSignIn: 'د ریموټ URL داخل وکړئ او وروستل وکړئ مخکې چې ریموټ ته وچوئ.',
      incompleteToken: 'د ریموټ URL او د سیشن توکن داخل وکړئ مخکې چې ریموټ ته وچوئ.',
      incompleteSignInTest: 'د ریموټ URL داخل وکړئ او وروستل وکړئ مخکې چې آزمه وکړئ.',
      incompleteTokenTest: 'د ریموټ URL او د سیشن توکن داخل وکړئ مخکې چې آزمه وکړئ.',
      enterUrlFirst: 'لومړی د ریموټ URL داخل وکړئ.',
      restartingTitle: 'د ګیت کنکشن بیا پیل کېږي',
      savedTitle: 'د ګیت تنظیمات ساتل شوي',
      restartingMessage: 'OpenAmer Desktop به د ساتل شوي تنظیمات سره بیا وصل شي — شل وده کیږي.',
      savedMessage: 'د بیا اغاز لپاره ساتل شوی.',
      connectedTo: (baseUrl, version) => `وصل شوی ${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ته`,
      reachableTitle: 'د ریموټ ګیت رسیدلی',
      signedOutTitle: 'دروستل شوی',
      signedOutMessage: 'د ریموټ ګیت سیشن پاک شوی.',
      failedLoad: 'د ګیت تنظیمات لوستل ناکام',
      signInFailed: 'وروستل ناکام',
      signOutFailed: 'دروستل ناکام',
      testFailed: 'د ریموټ ګیت آزمه ناکام',
      applyFailed: 'د ګیت تنظیمات لاگو نه شول',
      saveFailed: 'ګیټ وې تنظیمات ساتل نشول',
      sshTitle: 'د SSH له لارې وصل شئ',
      sshDesc:
        'OpenAmer د SSH له لارې په ریموټ کې اجرا شوی او به تونل به دې اپلیکیشن ته ورسېږي — یه هم پیل کول یا خپله مننه کول نشته. د هوسټ ته د کلید-بنډیز SSH رسنی ته اړتیا لري.',
      sshTrustHint: 'لومړی وړاندیز شوی هوسټ کلید معتبر او پین شوی دی؛ وروستۍ بدلونونه بند ته ناکام کېږي.',
      sshHostTitle: 'هوسټ',
      sshHostDesc: 'user@host، یا ~/.ssh/config له لارې د هوسټ د اسلاس نوم.',
      sshHostPick: 'یو هوسټ انتخاب کړئ…',
      sshHostPickTitle: 'هوسټ',
      sshHostPickDesc: 'د ~/.ssh/config له لارې یو هوسټ اسلاس نوم، یا کسټم ته یه تایپ کړئ.',
      sshHostCustom: 'کسټم (د لاس به داخل کړئ)…',
      sshUserTitle: 'کارن',
      sshUserDesc: 'خالي = ~/.ssh/config یا ستاسو اوسنی کارن.',
      sshUserPlaceholder: 'د ~/.ssh/config له لارې',
      sshPortTitle: 'پورټ',
      sshPortDesc: 'خالي = 22 یا د ~/.ssh/config پورټ.',
      sshKeyTitle: 'هویت فایل',
      sshKeyDesc: 'د شخصي کلید پاټه. خالي = ssh-agent یا ~/.ssh/config.',
      sshOpenAmerPathTitle: 'د OpenAmer پاټه (اختیاري)',
      sshOpenAmerPathDesc: 'د ریموټ openamer باینري لپاره پوره پاټه. خالي = خپله پېل.',
      sshOpenAmerPathPlaceholder: 'خپله پېل',
      sshTestConnection: 'SSH آزما',
      sshConnect: 'وصل شئ',
      sshButtonsHint: 'ساتل تر بله پیل کې کاروي. وصل اوس دوباره وصل کوي.',
      sshReachable: (host, platform) => `رسیدلی: ${host} (${platform}) — OpenAmer موندل شوی`,
      sshIncompleteHost: 'مخکې وصل کولو د SSH هوسټ داخل کړئ.',
      sshErrUnreachable: 'د SSH له لارې دا هوسټ رسیدل نشول. هوسټ، پورټ، او ستاسو شبکه چک کړئ.',
      sshErrAuth:
        'د SSH تصدیق ناکام شوی. ستاسو کلید ته ssh-agent (ssh-add) کې بار کړئ یا IdentityFile په ~/.ssh/config کې تنظیم کړئ — OpenAmer ssh غیر-انټرایکتيو چلوي.',
      sshErrHostKey:
        'د هوسټ کلید بدل شوی دی له وروستۍ وصل له مخې. تصدیق کړئ چې دا پېښ شوی دی، بال ssh-keygen -R <host> اجرا کړئ او دوباره وصل شئ.',
      sshErrNotInstalled:
        'OpenAmer په ریموټ هوسټ کې نصب نشوی دی. دا وخته نصب کړئ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) یا د OpenAmer پاټه تنظیم کړئ.',
      sshErrPlatform:
        'غیر-پشتیبانی شوی ریموټ پلاټفارم. OpenAmer Desktop SSH موډ Linux، macOS، او Windows ریموټ هوسټونه حمایت کوي.',
      sshErrTimeout: 'د SSH وصل وخت وده راغلی. هوسټ ممکن رسیدلی نشه یا په خواب کې وي.',
      sshErrUpdateRequired: 'OpenAmer ته ریموټ هوسټ کې نوې کړئ مخکې چې Desktop SSH سره وصل شئ.',
      sshErrUnknown: 'د SSH وصل ناکام شوی.'
    },
    appearance: {
      pet: {
        intro:
          'ځمکنه petdex ماسکاټ وکړئ چې د اپ پر فوق وږړي او د OpenAmer په کار کې عکس وښیې — د کار پر مهال وږږي، د بریالیتوب پر مهال لمانځي او د تېروتنې پر مهال خفه ږدي.',
        restartHint:
          'پېټ ته اړتیا ده چې بیا ځل پیل شي — دا ځانګړتیا مخکې له اضافه کېدو څخه مخکې روانه اپ پیل شوې وه. OpenAmer پرېږدئ او بیا پرانیزئ، څپرته بیا راشئ.',
        on: 'فعال',
        off: 'غیرفعال',
        scaleTitle: 'اندازه',
        scaleDesc: 'د شناور ماسکاټ اندازه بدول. په ټولو ځایونو کې فوراً تطبیق کوي.',
        roamTitle: 'ګرځون',
        roamDesc: 'پرېږده پېټ ته اجازه وکړئ چې د کار پر مهال په کړکۍ کې خپله خپله ګرځي.',
        chooseTitle: 'پېټ وټاکئ',
        chooseDesc: 'د یوې پېټ انتخاب کولو سره نصب کېږي (که اړتیا وي) او فعال کېږي.',
        searchPlaceholder: 'پېټونو لپاره لټون…',
        unreachable: 'د petdex ګیلرۍ ته لاس مو نه رسېد. خپل ا��صال وګورئ او دا پاڼه بیا پرانیزئ.',
        installedTag: 'نصب شوی',
        generatedTag: 'تولید شوی',
        deleteBody: 'دا پېټ به تل ځل کېږي — بیا یې نصب کول نه شي کېدی.',
        deleteConfirm: 'ړنګول',
        renameTitle: 'د پېټ نوم بدول',
        renamePlaceholder: 'خپلې پېټ ته نوم ورکړئ',
        renameSave: 'خوندي کړئ',
        noneAvailable: 'د اوس لپاره هیڅ پېټ شتون نه لري چې فعاله کړئ.',
        turnOnFailed: 'پېټ فعاله نه شوه.',
        turnOffFailed: 'پېټ غیرفعاله نه شوه.',
        title: 'پټ',
        noMatch: query => `هیڅ پټ "${query}" سره سم نه دی.`,
        countCapped: (cap, total) => `${cap} له ${total} څخه ښکاره شوی — تایپ کړئ کله چې تنیږ شي.`,
        count: n => `${n} پټ${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} انانسټال کړئ`,
        delete: name => `${name} حذف کړئ`,
        deleteTitle: name => `${name} حذف شي؟`,
        rename: name => `${name} نوی نوم ورکړئ`,
        exportPet: name => `${name} برآمد کړئ`,
        adoptFailed: slug => `${slug} غونډ نه شول`,
        uninstallFailed: slug => `${slug} انانسټال نه شول`,
        renameFailed: slug => `${slug} نوی نوم ورکول نه شول`,
        exportFailed: slug => `${slug} برآمد نه شول`
      },
      title: 'ظراهیت',
      intro: 'دا یوازې ڈیسکټپ نښه ترجیحات دي. موډ چمک کنټرول کوي; ټیم اکسېنت پیلټ او چاټ سطح اسلوب کنټرول کوي.',
      colorMode: 'رنګ موډ',
      colorModeDesc: 'یوه ثابت موډ انتخاب کړئ یا OpenAmer ته ورکړئ چې ستاسو سیستم تنظیم پیروی کوي.',
      toolViewTitle: 'د تول کال نښه',
      toolViewDesc: 'پراډکت خام تول پیلاډونه پټی کوي; تکنیکي کامل ورسېدلی/ورکړلی ښوي.',
      uiScaleTitle: 'UI مقیاس',
      uiScaleDesc: (percent: number) =>
        `مقیاس متن او کنټرولونه په ټولې اپلیکیشن کې. Cmd/Ctrl سره +، - او 0 هم کار کوي. اوسنی: ${percent}%.`,
      translucencyTitle: 'د پنجره شفافیت',
      translucencyDesc: 'ستاسو ڈیسکټپ په ټول پنجره کښه وگورئ. یوازې macOS او Windows.',
      backdropTitle: 'د چاټ پس منظر',
      backdropDesc: 'د خبرې پیښې پښه کمزور بت تصویر.',
      embedsTitle: 'ان لاین انبېډونه',
      embedsDesc:
        'ملاتړ پیش بینیونه له دریم طرف ويب پايلونو څخه لوستل کیږي (YouTube، X، …). پوښتن یوه جاگه نیولکی ښوي تاڅه تاسو هریک اجازه ورکړئ؛ هميشه به خودکار لوستل کوي؛ 밴ډ ساده لنکونه نگاه کوي.',
      embedsAsk: 'پوښتن',
      embedsAlways: 'هميشه',
      embedsOff: 'بند',
      embedsReset: (count: number) => `${count} ${count === 1 ? 'service' : 'services'} اجازه ورکول شوی`,
      product: 'محصول',
      productDesc: 'مختصر خلاصه سره انسان-دوستانه اوزار فعاليت',
      technical: 'تکنیکي',
      technicalDesc: 'خام اوزار آرگومان/نتیجه او نزم سطحي تفصیل شامل کړئ',
      themeTitle: 'تم',
      themeDesc: 'تنها ڈیسک تاپ پیلټونه. انتخاب شوی موډ اوپر لاگو شوی.',
      themeProfileNote: profile => `${profile} پروفایل لپاره ساتل شوی — هر پروفایل خپله تم نگاه کوي`,
      installTitle: 'VS Code څخه انسټال کړئ',
      installDesc:
        'مارکیټ پلیس اكستنشن ID پیسټ کړئ (مثال: dracula-theme.theme-dracula) کله چې د یې رنگ تم د ډیسک تاپ پیلټه کې تبدیل شي.',
      installPlaceholder: 'ناشر.اکستنشن',
      installButton: 'انسټال کړئ',
      installing: 'انسټال हो رها…',
      installError: 'دا تم انسټال نه شول.',
      installed: name => `“${name}” انسټال شوی.`,
      removeTheme: 'تم حذف کړئ',
      importedBadge: 'درآمد شوی',
      themeDescriptions: {
        cyberpunk: 'تور پس منظر کې نيون شنه — میټریکس ټرمینل',
        ember: 'ګرم قرمزي او برونز — د فورج فضا',
        midnight: 'ژور نیلي-بنفش له سړو ټینونو سره',
        mono: 'پاک خړپړ — ساده او متمرکز',
        openamer: 'شیشه ای بې طرفه رنګونه د OpenAmer نیلو ټینونو سره',
        'openamer-2026': 'خاکي خنثي رنګونه، نږې تیاره عملیات، پیل جوړونکی — د ۲۰۲۶ معیار',
        slate: 'سړه آبي سلاټي — د ډوولګرانو لپاره تمرکزدار موضوع',
        'openamer-2027': 'په طبقو کې کاغذي کینوس، تور اوبسیډین، یو آبي سیګنال — د ۲۰۲۷ معیار'
      },
      themeSearchPlaceholder: 'خپلې موضوعات یا VS Code Marketplace وړاندوې…',
      themeMarketplaceTag: 'له VS Code Marketplace څخه'
    },
    about: {
      heading: 'د OpenAmer ډیسکتاپ',
      versionUnavailable: 'نسخه دسترس نه ده',
      updates: 'اپډیټونه',
      checkNow: 'اوس وګورئ',
      checking: 'کتنه کې ده…',
      seeWhatsNew: 'نوې شیان وګورئ',
      updateNow: 'اوس اپډیټ کړئ',
      releaseNotes: 'د خپرولو یادداشتونه',
      onLatest: 'تاسو تر ټولو نوې نسخې باندې یاست.',
      installing: 'یو اپډیټ اوس نصب کېږي.',
      cantUpdate: 'دا نسخه نه شي کېدی چې د اپ له دننه ځان اپډیټ کړي.',
      cantReach: 'موږ د اپډیټ سرور ته لاس مو نه رسېد.',
      tapCheck: 'د اپډیټونو لپاره په «اوس وګورئ» باندې ټپ وکړئ.',
      justNowSuffix: '· اوس',
      automaticUpdates: 'اتوماتیک اپډیټونه',
      automaticUpdatesDesc:
        'OpenAmer په پس‌کې په اتوماتیک ډول د اپډیټونو لپاره لټون کوي او تاسو ته خبروی چې کله یې یو اپډیټ تیاره وي.',
      never: 'هیڅکله',
      justNow: 'اوس',
      version: value => `ورژن ${value}`,
      updateReady: count => `نوی اپډیټ تیار دی (${count} بدلون${count === 1 ? '' : 's'} شامل).`,
      lastChecked: age => `وروستی بار چک شوی ${age}`,
      branchCommit: (branch, commit) => `برینچ ${branch} · کامټ ${commit}`,
      minAgo: count => `${count} منټ وروسته`,
      hoursAgo: count => `${count} ساعت وروسته`,
      daysAgo: count => `${count} ورځ وروسته`
    },
    mcp: {
      reloadFailed: 'د MCP ریلډ ناګام شو',
      savedTitle: 'د MCP سرور ساخته شو',
      newServer: 'نوی سرور',
      reload: 'MCP بیا بارول',
      reloading: 'بیا بارول...',
      emptyTitle: 'هیڅ MCP سرور نه شته',
      emptyDesc: 'د MCP وسایلو لاسرسي لپاره stdio یا HTTP سرور اضافه کړئ.',
      disabled: 'غیر فعال',
      editServer: 'د سرور سمون',
      name: 'نوم',
      serverJson: 'د سرور JSON',
      remove: 'لرې کول',
      saveServer: 'سرور ساتل',
      test: 'د اړیکې ازمون',
      testing: 'ازمون کول...',
      testFailed: 'د اړیکې ناکامی',
      tabServers: 'سرورونه',
      tabCatalog: 'کاټلاگ',
      catalogLoading: 'د MCP کاټلاگ بارول...',
      catalogLoadFailed: 'د MCP کاټلاگ بارول ناکام شو',
      catalogEmpty: 'د کاټلاگ هیڅ entryونه شته.',
      catalogInstalled: 'نصب شوی',
      catalogEnabled: 'فعال',
      catalogNeedsInstall: 'د جوړولو اړتیا لري',
      catalogInstall: 'نصبول',
      catalogInstalling: 'نصب کول...',
      catalogEnvRequired: 'د نصب پیش از پیښه اړینګه معلومات پرکړئ.',
      statusConnecting: 'اړیکې کول…',
      statusNeedsAuth: 'د تصدیق اړتیا لري',
      statusError: 'تېروتنه',
      statusOff: 'بند',
      allServers: 'ټول سرورونه',
      authenticatedTitle: 'تصدیق شوی',
      waitingForBrowser: 'د براوز انتظار…',
      authenticate: 'تصدیق',
      unsavedConnect: 'ناستازو — د اړیکې لپاره mcp.json ساتل.',
      noOutput: 'تر اوسه هیڅ خروج نه دی.',
      loading: 'MCP سروره بار کوي...',
      failedLoad: 'MCP کنفیګرېشن بار کول ناکام شول',
      nameRequiredTitle: 'نوم ته اړتیا لري',
      nameRequiredMessage: 'دا MCP سرور یه کنفیګ کلید ورکړئ.',
      objectRequired: 'د سرور ترتیب باید یو JSON شی وي',
      invalidJson: 'ناسم MCP JSON',
      saveFailed: 'ساتل ناکام شو',
      removeFailed: 'ړنګول ناکام شو',
      gatewayUnavailableTitle: 'د ګیټ ویې شتون نلري',
      gatewayUnavailableMessage: 'د MCP بیا بارولو دمخه ګیټ ویې بیا وصل کړئ.',
      reloadedTitle: 'MCP وسایل بیا بار شول',
      reloadedMessage: 'نوی وسایل د نوې دورې لپاره تطبیق کېږي.',
      savedMessage: name => `${name} د MCP له بیا پورته کولو وروسته پلي کېږي.`,
      testOk: count => `وصل شو — ${count} وسیله${count === 1 ? '' : 's'} شته`,
      enableServer: name => `د ${name} فعالول`,
      disableServer: name => `د ${name} غیرفعالول`,
      serverEnabled: name => `${name} فعال شو — پر نویو ناستو پلي کېږي.`,
      serverDisabled: name => `${name} غیرفعال شو — پر نویو ناستو پلي کېږي.`,
      toggleFailed: name => `د ${name} بدلول ناکام شو`,
      catalogInstallStarted: name => `د ${name} نصب… کله چې پای ته ورسیږي نو نوې غونډې ته تطبیق کېږي.`,
      catalogInstallFailed: name => `د ${name} نصب ناکام شو`,
      catalogEnvPrompt: name => `${name} د ننوتلو معلوماتو ته اړتیا لري`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} فعال شو`,
      authenticatedMessage: (server, count) => `${server}: ${count} وسیلې`,
      enableTool: tool => `د ${tool} فعالول`,
      disableTool: tool => `د ${tool} غیرفعالول`
    },
    model: {
      loading: 'د ماډل تنظیمات بارول...',
      appliesDesc: 'په نوې غونډو کې applies. د فعال چټ یوځای بدلول لپاره د ماډل picker له لارې composer کې وکاروئ.',
      provider: 'عرضه کوونکی',
      model: 'ماډل',
      applying: 'پلی کېږي...',
      defaultsLabel: 'ډیفالټونه',
      reasoning: 'استدلال',
      reasoningOff: 'بند',
      defaultsFailed: 'د ماډل ډیفالټونو ساتنه ناکام شو',
      auxiliaryTitle: 'مرستندوي ماډلونه',
      resetAllToMain: 'ټول د اصلي ماډل ته بېرته کړئ',
      auxiliaryDesc: 'مرستندوي کارونه په پیله کې د اصلي ماډل په کار ږږي. د بدلون لپاره هر کار ته ځانګړی ماډل ورکړئ.',
      setToMain: 'اصلي ته تنظیم کړئ',
      change: 'بدلول',
      autoUseMain: 'خودکار · د اصلي ماډل کارول',
      providerDefault: '(د پرلاور ډیفالټ)',
      fallbackAdd: 'بدیل اضافه کړئ',
      fallbackEmpty: 'بدیل ماډلونه نشته — ډیفالټ ماډل به وکارول شي مګر د ناکامۍ په صورت کې.',
      notInCatalog: 'د دې پرلاور د ماډلونو په لړ کې نشته — غوښتنې کېدای شي بدیل ته وړځي.',
      tasks: {
        vision: {
          label: 'لید',
          hint: 'د انځور تحلیل'
        },
        web_extract: {
          label: 'د ویب استخراج',
          hint: 'د پاڼې خلاصه'
        },
        compression: {
          label: 'فشردول',
          hint: 'د مرستي پوښتنې فشردول'
        },
        skills_hub: {
          label: 'د مهارتونو مرکز',
          hint: 'د مهارتونو لټون'
        },
        approval: {
          label: 'تصدیق',
          hint: 'هوښیار خودکار تصدیق'
        },
        mcp: {
          hint: 'د MCP وسایلو لارښوونه',
          label: 'MCP'
        },
        title_generation: {
          label: 'د سرلیک جوړول',
          hint: 'د سیشنونو سرلیکونه'
        },
        curator: {
          label: 'نظمونکی',
          hint: 'د مهارتونو کارولو کتنه'
        }
      },
      moaDesc:
        'نومیږي پریسیټونه تنظیم کړئ چې د Mixture of Agents provider لاندې مدلونه ښکاره شي. ګټونکی (aggregator) فعال مدل دی — د وسایلو پېټ هر ګام یې اجراوي او د چلند ډېره برخه لګړتیا د هغه provider ته حساب شي.',
      staleAux: (count, names, provider) =>
        `${count} مرستندویه دنده ${count === 1 ? '' : 's'} (${names}) لا هم پر ${provider} چلیږي، نه ستاسو په اصلي ماډل.`,
      otherProviders: 'نور providerونه',
      setDefault: 'دیفالټ ټاکل کړئ',
      addPreset: 'پریسیټ اضافه کړئ',
      addReference: 'مرجع مدل اضافه کړئ',
      aggregator: 'ګټونکی'
    },
    providers: {
      connectAccount: 'حساب وصل کړئ',
      haveApiKey: 'بدلې API کیلي لرئ؟',
      intro:
        'په اشتراک سره ننګونئ — د کاپي کولو API کیلي نشته. OpenAmer د براوزر ننګول ستاسو لپاره دلته په خپل اپل کې ترسره کوي.',
      connected: 'وصل',
      collapse: 'ټولول',
      connectAnother: 'بل پرلاور وصل کړئ',
      otherProviders: 'نور پرلاورونه',
      disconnect: 'قطع کړئ',
      disconnectInTerminal: 'جلا کول (په ټرمینل کې د لرې کولو قومانده چلوي)',
      removeConfirm: provider => `د ${provider} لرې کول؟`,
      removeExternalGeneric: provider => `${provider} د خپل کمانډ کرښې انٹرفېس له لارې اداره کېږي — هلته یې لرې کړئ.`,
      removeKeyManaged: provider => `${provider} د API کیلي له لارې تنظیم شوی. د API کیلي ګانو له برخې یې لرې کړئ.`,
      removeTerminalConfirm: (provider, command) =>
        `د ${provider} جلا کول؟ دا "${command}" په ټرمینل کې چلوي ترڅو اعتبار پاک کړي.`,
      removeTerminalRunning: provider => `د ${provider} جلا کول په ټرمینل کې روان دي…`,
      removedTitle: 'حساب لرې شو',
      removedMessage: provider => `${provider} لرې شو.`,
      failedRemove: provider => `نومې ${provider} نه شو لرې کولی`,
      noProviderKeys: 'هیڅ د چمتوونکي API کیلي شتون نلري.',
      searchKeys: 'د چمتوونکو لټون…',
      noKeysMatch: 'هیڅ چمتوونکی ستاسو لټون سره سمون نه خوري.',
      localEndpoint: {
        title: 'ځاییز / دودیز پای ټکی',
        description: 'OpenAmer د هر OpenAI-سازګار پای ټکی ته اشاره کړئ (Zyphra, vLLM, llama.cpp, Ollama، او نور).'
      },
      loading: 'چمتوونکي بار کېږي…'
    },
    notifications: {
      title: 'اطلاعات',
      intro:
        'اصلي ڈیسکټاپ معلومات، د اندروني اپلیکیشن تاسټونو څخه جلا. دا دvice-محلي دي — هر کمپیوټر خپله تنظیمات نگاه کوي.',
      enableAll: 'معلومات فعال کړئ',
      enableAllDesc: 'مستر سوچ. دا بند کړئ کله چې ټول معلومات خامن وي.',
      focusedHint: 'تکمیل خبرتیاوې یوازې فایربوي کله چې OpenAmer پس منځه کې وي.',
      kinds: {
        approval: {
          label: 'تایید ته اړتیا لري',
          description: 'يو کمانډ تاسو ته انتظار لري کله چې تاسو دا تایید یاکی رد کړئ.'
        },
        input: {
          label: 'ورده ته اړتیا لري',
          description: 'OpenAmer يو پوښتنه وپوښل یا د پاسورډ یاکی راز ته اړتیا لري.'
        },
        turnDone: {
          label: 'جواب تیار دی',
          description: 'يو برخه تکمیل شوه کله چې OpenAmer پس منځه کې وو.'
        },
        turnError: {
          label: 'برخه ناکام شوه',
          description: 'يو برخه د یوه خرابی سره پای ته رسېد.'
        },
        backgroundDone: {
          label: 'پس منځه کار تکمیل شوه',
          description: 'يو پس منځه ټرمینل کمانډ تکمیل شوه.'
        },
        credits: {
          label: 'کریډیت خبرتیاوې',
          description: 'د کریډیت رسنی منځه ته وریږل شوی یاکی بیا جوړ شوی دی.'
        }
      },
      test: 'آزمایشی خبرتیا وړاندې کړئ',
      testTitle: 'OpenAmer',
      testBody: 'معلومات کار کوي.',
      testSent: 'آزمایش وړاندې شوه. که هیڅ شتون نه وي، ستاسو د OS د معلومات د اجازهونو او Focus/Do Not Disturb چک کړئ.',
      testUnsupported: 'دا سیستم اصلي معلومات سپورت نه کوي.',
      completionSoundTitle: 'تکمیل ساونډ',
      completionSoundDesc:
        'کله چې یوه ایجنټ توره تموم شي کیږي تا ساونډ واچین کیږي. یوه پیش تنظیم انتخاب کړئ او دلته پیش بینی کړئ.',
      completionSoundPreview: 'پیش بینی'
    },
    sections: {
      model: 'ماډل',
      chat: 'چاټ',
      appearance: 'ظراهیت',
      workspace: 'کارپايل',
      safety: 'امنیت',
      memory: 'یاداشت او سیاق',
      voice: 'غږ',
      advanced: 'پرمخ'
    },
    searchPlaceholder: {
      about: 'د OpenAmer Desktop په اړه',
      config: 'تنظیمات لټون...',
      gateway: 'ګیټ وېړ...',
      keys: 'API کلیدونه لټون...',
      mcp: 'MCP سروره لټون...',
      sessions: 'مخزنی سیشنونه لټون...'
    },
    modeOptions: {
      light: {
        label: 'روشن',
        description: 'روشن ڈیسکټپ سطحو'
      },
      dark: {
        label: 'تیره',
        description: 'کم چمک کارپايل'
      },
      system: {
        label: 'سیستم',
        description: 'OS ظراهیت پیروی کړئ'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    keys: {
      loading: 'API کلیدونه او تصدیقونه بار کوي...',
      failedLoad: 'API کلیدونه بار کول ناکام شول',
      empty: 'اوس نو یه هم په دا کټګوري کې تنظیم نشوی دی.'
    },
    sessions: {
      loading: 'محفوظ شوې غونډې بار کېږي…',
      archivedTitle: 'محفوظ شوې غونډې',
      archivedIntro:
        'ارشیف شوی چاټونه له سایبار څخه پنهول شوي دي مګر هغوی ټول پیغامونه ساتل. سایبار کې یوه چاټ Ctrl/⌘-کلیک وکړئ ترڅو هغوی ارشیف وکړئ.',
      emptyArchivedTitle: 'هیڅ ارشیف نه شوی',
      emptyArchivedDesc: 'یوه چاټ ارشیف وکړئ ترڅو دلته پنهول شي.',
      unarchive: 'ارشیف له خوا راوړل',
      deletePermanently: 'دایم حذفول',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'واپسی شوی',
      deleteConfirm: title => `"${title}" دایم حذفول؟ دا ناکارای نه شي.`,
      autoArchiveTitle: 'خودکار ارشیف کول پرانی چاټونو',
      autoArchiveDesc:
        'خودکار چاټونه ارشیف وکړئ چې یه وخت لپاره نه لاس ورسې دي. پین شوی چاټونه کولای نه شي ارشیف شي، او هیڅ حذف نه شوی — ارشیف شوی چاټونه یوازې دلته تهلاړ شي.',
      autoArchiveDaysLabel: 'ارشیف کول وروسته',
      autoArchiveDaysUnit: 'ورځې بی فعالۍ',
      autoArchiveFailed: 'خودکار ارشیف ناکارای تازه کول',
      defaultDirTitle: 'مختیار پروجیکټ ڈائریکټوری',
      defaultDirDesc:
        'نوي سیشنونه دلته فولډر کې پیل کیږي مګر تاسو بل یو غوره کړئ. دا نغوره کړئ ترڅو کورنی ڈائریکټوری کارول شي.',
      defaultDirUpdated: 'مختیار پروجیکټ ڈائریکټوری تازه شوی — نوی چاټ پیل وکړئ (Ctrl/⌘+N) ترڅو دا اثر وړاندې شي',
      defaultsTo: label => `مختیار ${label} ته لري.`,
      change: 'بدلول',
      choose: 'غوره کول',
      clear: 'پاکول',
      notSet: 'نه غوره شوی',
      failedLoad: 'ارشیف شوی سیشنونه ناکارای لوستل',
      unarchiveFailed: 'ارشیف له خوا راوړل ناکام',
      deleteFailed: 'حذف ناکام',
      updateDirFailed: 'مختیار ڈائریکټوری ناکارای تازه کول',
      clearDirFailed: 'مختیار ڈائریکټوری ناکارای پاکول'
    },
    toolsets: {
      loadingConfig: 'کانفیګوریشن لوستل',
      savedTitle: 'کرینډینل محفوظ شوی',
      savedMessage: key => `${key} تازه شوی.`,
      removedTitle: 'کرینډینل حذف شوی',
      removedMessage: key => `${key} حذف شوی.`,
      failedSave: key => `${key} محفوظ کول ناکام`,
      failedRemove: key => `${key} حذف کول ناکام`,
      failedReveal: key => `${key} آشکار کول ناکام`,
      removeConfirm: key => `.env له ${key} حذفول؟`,
      set: 'تنظیم کول',
      notSet: 'نه تنظیم شوی',
      selectedTitle: 'فراہم کونکی غوره شوی',
      selectedMessage: provider => `${provider} اوس فعال دی.`,
      failedSelect: provider => `${provider} غوره کول ناکام`,
      failedLoad: 'ټول کنفیګرېشن لوډول نه شوه',
      noProviderOptions: 'دا ټول سیټ د فراہم کونکی آپشنونه نه لری — دا فعال کړئ او دا ستاسو اوسنی سیټ باندې کار کوي.',
      noProviders: 'اوس د دا ټول سیټ لپاره کوم فراہم کونکیونه شتون نه دي.',
      ready: 'تیار',
      needsSignIn: 'د داخل کیدو اړتیا لري',
      needsSetup: 'د سیټ اپ اړتیا لري',
      openamerIncluded: 'د OpenAmer سبسکرپشن سره شامل دی — د فعالولو لپاره OpenAmer پورټل ته داخل شئ.',
      openamerAuthNeededTitle: 'OpenAmer پورټل ته داخل شئ',
      openamerAuthNeededMessage: provider =>
        `${provider} شتون شوی دی مګر دا فعال نه کیږي کله چې تاسو OpenAmer پورټل ته داخل نه شئ.`,
      openamerAuthSignIn: 'داخل شئ',
      openamerAuthDoneTitle: 'OpenAmer پورټل وصل شوی',
      openamerAuthDoneMessage: 'ستاسو سبسکرپشن بیک اینډ اوس فعال دي.',
      openamerAuthFailed: 'OpenAmer پورټل د داخل کیدو پلي نه شوه',
      noApiKeyRequired: 'API کلید اړین نه دی.',
      postSetupHint: step => `دا بیک اینډ یوه وخت نصب (${step}) اړین لري. دا دې مشین کې چلوي — ممکنه چند منټونه واخلي.`,
      postSetupInstalledHint: 'نصب شوی. یوازې سیټ اپ بیا وکړئ که یوه شی خراب شي.',
      postSetupRun: 'سیټ اپ وکړئ',
      postSetupRerun: 'سیټ اپ بیا وکړئ',
      postSetupInstalled: 'نصب شوی',
      postSetupRunning: 'نصب کوي…',
      postSetupStarting: 'پیل کوي…',
      postSetupCompleteTitle: 'سیټ اپ کامل شوی',
      postSetupCompleteMessage: step => `${step} نصب شوی.`,
      postSetupErrorTitle: 'سیټ اپ خرابۍ سره کامل شوی',
      postSetupErrorMessage: step => `${step} لاگ چک کړئ.`,
      postSetupFailed: step => `${step} سیټ اپ چلول نه شوه`,
      webSearchActive: backend => `لټون: ${backend}`,
      webExtractActive: backend => `استخراج: ${backend}`,
      webCapabilityUnset: 'نه شتون شوی',
      webUseForSearch: 'د لټون لپاره کارول',
      webUseForExtract: 'د استخراج لپاره کارول',
      webUsedForSearch: 'لټون بیک اینډ',
      webUsedForExtract: 'استخراج بیک اینډ',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} اوس ويب ${capability} سنجوي.`,
      failedSelectCapability: provider => `${provider} تنظیم نه شوه`,
      loadingModels: 'ماډل کټالوګ لوډ کوي...',
      modelSectionTitle: 'ماډل',
      modelCount: count => `${count} ماډل${count === 1 ? '' : 's'}`,
      modelInUse: 'کارول کې',
      modelDefault: 'پیش فرض',
      modelInactiveHint: 'د نمونہ بدلون لپاره یوه مخکې بیک اینډ انتخاب کړئ.',
      modelSelectedTitle: 'نمونہ انتخاب شوی',
      modelSelectedMessage: model => `${model} په نویو سیشنونو باندې تطبیق کوي.`,
      failedSelectModel: model => `${model} انتخاب کول ناکام`,
      terminalBackend: {
        sectionTitle: 'اجرا بیک اینډ',
        loading: 'اجرا بیک اینډونه چیک کیږي…',
        failedLoad: 'ټرمینل بیک اینډونه لود نه شول',
        ready: 'تیار',
        needsSetup: 'تنظیم ته اړتیا لري',
        unavailable: 'د لاسرسی لوري',
        inUse: 'کارول کې',
        selectedTitle: 'بیک اینډ انتخاب شوی',
        selectedMessage: backend => `ټرمینل کمانډونه اوس د ${backend} له لارې اجرا کیږي. دا نویو سیشنونو ته پلي کیږي.`,
        failedSelect: backend => `${backend} انتخاب کول ناکام`,
        needsSetupHint: 'تاسو اوس دې بیک اینډ انتخاب کولی شئ — اوامر ناکام شي تايمه چې تنظیم کامل نه شي.'
      }
    },
    customEndpoints: {
      title: 'دودیز پایټکټونه',
      delete: 'پایټکټ ړنګ کړه',
      emptyTitle: 'دودیز پایټکټونه نشته',
      emptyDesc: 'لاندې د اوپن اې آی سره سازګار پایټکټ اضافه کړه.',
      providerId: 'د وړاندې کوونکي پېژند',
      endpointUrl: 'د پایټکټ URL',
      defaultModel: 'ډیفالټ ماډل',
      apiKey: 'د API کیلي',
      useForNewChats: 'د نویو چټونو لپاره وکاروه',
      discover: 'ماډلونه کشف کړئ',
      newEndpoint: 'نوی پای'
    },
    computerUse: {
      checking: 'د کمپیوټر ګټولو وضعیت څېړل کېږي…',
      installHint: 'د دې ماشین په ډرېولو لپاره لاندې cua-driver بک‌اند نصب کړئ.',
      screenRecording: 'د لیدنې ثبتول',
      driverHealth: 'د ډرېور صحت',
      ready: 'کمپیوټر ګټولو تیارې. له اجنټ څخه وغواړئ چې یو اپلیکیشن ونیوي او کلیک وکړي.'
    },
    uninstall: {
      dangerZone: 'خطره منطقه',
      confirm: 'د لیرې کولو تایید',
      action: 'OpenAmer لیرې کړئ',
      guiTitle: 'یوازې د چټ GUI لیرې کړئ',
      guiDesc: 'دا ډیسکټاپ اپلیکیشن لرې کړئ. OpenAmer اجنټ، ستاسو کانفیګ او چټونه ټول پاتې کېږي.',
      guiConsequence: 'د ډیسکټاپ د چټ GUI (دا اپلیکیشن او د هغه ډاتا)',
      liteTitle: 'GUI + اجنټ لیرې کړئ، زما ډاتا وساته',
      liteDesc: 'اپلیکیشن او OpenAmer اجنټ لرې کړئ، خو کانفیګ، چټونه او اسرار وساته ترڅو بیا نصب وکړئ.',
      liteConsequence: 'د چټ GUI او OpenAmer اجنټ (کانفیګ، چټونه او اسرار ساتل کېږي)',
      fullTitle: 'هر څه لیرې کړئ',
      fullDesc: 'اپلیکیشن، اجنټ او ټول د کاروکو ډاتا - کانفیګ، چټونه، وټک شوې ونډې، اسرار، لاګونه لرې کړئ.',
      fullConsequence: 'ټول - د چټ GUI، OpenAmer اجنټ، او ستاسو ټول کانفیګ، چټونه، اسرار او لاګونه'
    },
    billingUi: {
      threshold: 'اټک',
      thresholdAria: 'د پخودکار ډکولو اټک',
      reloadTo: 'بیا ډکول تر',
      reloadToAria: 'د پخودکار ډکولو بیا ډکولو اندازه',
      turnOffQuestion: 'پخودکار ډکول بند کړئ؟',
      turnOff: 'بند کړئ',
      disable: 'غیر فعال کړه',
      openVerification: 'د تایید پاڼه پرانیزه',
      dismiss: 'رد کړه',
      waiting: 'د تایید لینک ته انتظار...',
      verifyToContinue: 'د دوام لپاره تایید کړه',
      openPortal: 'پورټال پرانیزه',
      currentPlan: 'اوسنی پلان',
      scheduled: 'مهالویش شوی',
      downgrade: 'کښته کړه',
      backToBilling: 'بېرته بیلنګ ته',
      plans: 'پلانونه',
      noPlans: 'اوس مهال د بدلولو لپاره هېڅ پلان نشته.',
      tryAgain: 'بیا هڅه وکړه'
    },
    memoryProvider: {
      loadFailed: error => `د حافظې چمتوکوونکي تنظیمات پورته نشول: ${error}`,
      retry: 'بیا هڅه',
      loading: 'د حافظې چمتوکوونکي تنظیمات پورته کیږي...',
      settingsTitle: label => `${label} تنظیمات`,
      pillSet: label => `${label} ټاکل شوی`,
      pillUnset: label => `${label} نه دی ټاکل شوی`,
      fullConfig: 'بشپړ تنظیمات…'
    }
  },
  skills: {
    tabSkills: 'مهارتونه',
    tabToolsets: 'وسایل',
    tabHub: 'د هب لټون',
    all: 'ټول',
    searchSkills: 'مهارتونه ولټوئ...',
    searchToolsets: 'وسایل ولټوئ...',
    refresh: 'مهارتونه نوې کړئ',
    refreshing: 'مهارتونه نوې کېږي',
    loading: 'وړتیاوې بارېږي...',
    noSkillsTitle: 'کوم مهارت نه د پیدا کېدو',
    noSkillsDesc: 'د پراخور لټون یا بل ټولګې هڅه وکړئ.',
    noToolsetsTitle: 'کوم ټولګه نه د پیدا کېدو',
    noToolsetsDesc: 'د پراخور لټون پوښتنه وکړئ.',
    noDescription: 'کوم تشریح نه دی.',
    configured: 'پیکربندی شوی',
    needsKeys: 'کلیدي ته اړتیا',
    visionModelHint:
      'استازې ستاسو اضافي ماډل پیکربندی کاروي — د تصویر ملاتړ کونکی ماډل هلته ټاکل کېږي، دلته هر جوړوونکی نه.',
    visionModelLink: 'د Settings → Models په لپ کې استازي ماډل وټاکئ',
    skillsLoadFailed: 'مهارتونه بارولو کې ناکام شول',
    toolsetsRefreshFailed: 'ټولګې د نوې کولو په لپ کې ناکام شوې',
    skillEnabled: 'مهارت فعال شو',
    skillDisabled: 'مهارت غیرفعال شو',
    toolsetEnabled: 'ټولګه فعاله شوه',
    toolsetDisabled: 'ټولګه غیرفعاله شوه',
    sortMostUsed: 'تر ټولو ډیر کارول شوي',
    sortMostUsedDesc: '↓ تر ټولو ډیر کارول شوي',
    sortLeastUsedAsc: '↑ لږ تر لږه کارول شوي',
    enableAll: 'ټول فعال کړئ',
    disableAll: 'ټول غیرفعال کړئ',
    disableUnused: 'ناکارول شوې غیرفعال کړئ',
    bulkNoChange: 'د بدلون لپاره څه نه شته.',
    provenance: {
      agent: 'زده شوی',
      bundled: 'جوړ شوی',
      hub: 'ہب'
    },
    changesApplyNewSessions: 'بدلونونه په نوېو غونډوو کې پلی کېږي.',
    skillUpdated: 'مهارت نوې شو',
    edit: 'سمون',
    archive: 'ارشیف',
    hub: {
      actionLog: 'د کړنو ثبت',
      loadFailed: 'د مهارتونو مرکز بار نشو',
      previewFailed: 'د مهارت مخکتنه ناکامه شوه',
      scanFailed: 'امنیتي سکن ناکام شو',
      searchFailed: 'د مرکز لټون ناکام شو',
      searchPlaceholder: 'مهارت هب لټون کړئ',
      search: 'لټون',
      searching: 'لټون کې...',
      connectingHubs: 'مهارت هبونو سره وصلول...',
      connectedHubs: 'وصل شوي هبونه:',
      featured: 'مشهور مهارتونه',
      landingHint: 'هب لټون کړئ تا د رسمي انډیکس، GitHub، او کومینتي سرچینو څخه تنصیبی مهارتونه براؤز کړئ.',
      noResults: 'هب کې سم مهارتونه نه موندل شوي.',
      resultCount: (count, ms) => `${count} نتیجہ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `مهلت وټل: ${sources}`,
      installed: 'نصب شوی',
      install: 'نصب کړئ',
      installing: 'نصب کول...',
      uninstall: 'برچي کړئ',
      uninstalling: 'برچي کول...',
      updateAll: 'نصب تازه شوی',
      updating: 'تازه کول...',
      preview: 'پیشین لید',
      scan: 'تفتیش کړئ',
      scanning: 'تفتیش کول...',
      close: 'بند کړئ',
      files: 'فایلونه',
      noReadme: 'دا مهارت SKILL.md پیشین لید نلری.',
      trust: {
        builtin: 'د کورنيز',
        trusted: 'قابل اعتماد',
        community: 'مجتمع'
      },
      verdictSafe: 'مأمون',
      verdictCaution: 'پریښه',
      verdictDangerous: 'خطرناک',
      policyAllow: 'نصب اجازه شوی',
      policyAsk: 'نصب کولو مخ جایزه ونیسئ',
      policyBlock: 'نصب د پالیسي له لارې مسدود شوی',
      findings: count => `${count} پیدا شوی${count === 1 ? '' : 's'}`,
      noFindings: 'هیچ امنیتي پیدا شوی نه شته.',
      installStarted: name => `نصب کول ${name}...`,
      uninstallStarted: name => `برچي کول ${name}...`,
      updateStarted: 'نصب شوي مهارتونه تازه کول...',
      actionFailed: 'مهارت کارونکي ناکام شوی'
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} تولسیټ فعال شوي`,
    configureToolset: label => `${label} کنفیګر کړئ`,
    toggleToolset: label => `${label} تولسیټ تګل کړئ`,
    appliesToNewSessions: name => `${name} په نویو سیشنونو باندې تطبیق کوي.`,
    failedToUpdate: name => `${name} اپډیټ کول ناکام`,
    sortAlpha: 'الف–ی',
    bulkUpdated: count => `${count} ${count === 1 ? 'item' : 'items'} نوي نشستونو لپاره اپډیټ شوی.`,
    usageCount: count => `کارول شوی ${count}×`,
    emptyNoneFound: noun => `${noun} نه موندل شوی`,
    emptyNothingMatches: query => `هیڅه “${query}” سره سم نه لري.`,
    emptyNoneAvailable: noun => `${noun} اوس ته د لاسرسی لوري.`,
    skillArchivedTitle: 'مهارت آرکایو شوی',
    skillArchivedMessage: 'پوسته openamer curator restore لپاره قابل استرجاع.',
    tabPlugins: 'پلگینونه',
    searchPlugins: 'پلگینونه لټون کړئ...',
    pluginsCount: n => `${n} پلگ انونه`,
    pluginsEmptyTitle: 'هیڅ پلگین ونه موندل شو',
    pluginsEmptyDesc: 'د پورته Git ذخیره څخه یو نصب کړئ — ایجنټ پلگینونه تر فعالولو پورې بې حرکته پاتې کیږي.',
    pluginsNoMatch: 'هیڅ پلگین د دې لټون سره سمون نه خوري',
    pluginsLoadFailed: 'پلگینونه نشو بار کول',
    pluginsInstall: 'نصب کړه',
    pluginsInstallOk: name => `پلگین "${name}" نصب شو`,
    pluginsInstallFailed: 'نصب ناکام شو',
    pluginsInstallPlaceholder: 'مالک/ذخیره یا https://github.com/مالک/ذخیره',
    pluginsRescan: 'بیا سکین کړئ',
    pluginsRescanFailed: 'بیا سکین ناکام شو',
    pluginsStatusDisabled: 'غیر فعال',
    pluginsStatusEnabled: 'فعال',
    pluginsSearchFailed: 'د GitHub لټون ناکام شو',
    pluginsDiscoverAction: query => `د GitHub لپاره "${query}" لټون کړئ`,
    pluginsDiscoverResults: (n, query) => `${n} مخزنونه چې openamer-plugin ټاګ لري، د "${query}" لپاره`,
    pluginsDiscoverEmpty: query =>
      `د "${query}" لپاره په GitHub کې هیڅ شی نشته — لټون یوازې هغه ذخیرې پیدا کوي چې د openamer-plugin موضوع لري، او بې پروا GitHub لټون د نرخ محدودیت لري. پرځای یې پورته د دقیق مالک/ذخیره نصب کړئ.`,
    pluginsStatusInactive: 'غیر فعال',
    pluginsToggleFailed: 'د پلگین حالت نه شو بدلول'
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody: 'دا دې نوې پېژندنه‌ونه جوړوي، چې دا یې پیل وي. څوMinutes ممکن ژر اېږدو.',
      genericError: 'جوړول ناکام شول — هڅه وکړئ یا یوه وړاندیز وټاکئ.',
      referenceImageTooLarge: 'مرجع تصویر ډېر لوی دی. دې 16 MB څخه کم یو وکاروئ.',
      referenceImageInvalid: 'دا مرجع تصویر نه شو لوستلی. PNG، JPG، WebP یا GIF وکاروئ.',
      adopt: 'په ځان کړئ',
      startOver: 'له سره پیل وکړئ',
      staleBackend: 'OpenAmer د پالتو څارویو تولید ته تازه کړئ.',
      backgroundHint: 'تاسو دا بندولی شئ — OpenAmer به تاسو ته د بشپړیدو خبر درکړي.',
      slowProviderHint: 'دا ممکن څو دقیقې وخت ونیسي',
      remix: 'بیاځلي جوړول',
      remixConfirmTitle: 'دا بڼه بیاځلي جوړه کړئ؟',
      title: 'پالټه جانور تولید کړئ',
      placeholder: 'پالټه جانور تشریح کړئ تولید لپاره…',
      promptHint: 'يو تشریح تایپ کړئ، بیا Enter دب کړئ څو څارین لیکل.',
      readyHint: 'Enter دب کړئ څو څارین لیکل ستاسو تشریح له مخې.',
      generate: 'تولید کړئ',
      generating: 'تولید کې…',
      retry: 'دوباره هڅه وکړئ',
      hatch: 'وتل',
      spawning: 'تولید شوی…',
      hatching: 'ستاسو جانور وتل کیږي…',
      hatchingSub: 'دا ژوند ورکړل…',
      hatched: 'دا وتل شوه!',
      hatchRow: (_state, done, total) => `فرېم ${done} له ${total} لکه مخکې کول…`,
      hatchComposing: 'دا سره جوړول…',
      hatchSaving: 'د نږدې ته راشه…',
      namePlaceholder: 'ستاسو جانور نوم وکړئ'
    },
    installTheme: {
      title: 'theme نصب کړئ…',
      pageTitle: 'theme نصب کړئ',
      placeholder: 'د VS Code Marketplace پلټنه وکړئ...',
      loading: 'په Marketplace کې پلټنه روانه ده...',
      error: 'Marketplace ته لاسرسی ونه شو.',
      empty: '|matching theme| نشته.',
      install: 'نصب',
      installing: 'نصب کېږي...',
      installed: 'نصب شو',
      installs: count => `${count} تنصیبات`
    },
    settingsFields: 'د تنظیماتو برخې',
    mcpServers: 'MCP سرورونه',
    archivedChats: 'ارشیف شوي چټ',
    sections: {
      maintenance: 'سیلانه',
      sessions: 'جلسې',
      system: 'سیسټم',
      usage: 'استفاده'
    },
    sectionDescriptions: {
      maintenance: 'تشخیص، بیکاپ، curetor او د حافظې ډیتا',
      sessions: 'د جلسو پلټنه او مدیریت',
      system: 'حالت، لګونه او د سیسټم عملیات',
      usage: 'د توکن، لګګې او مهارتونو فعالیت په وخت پیچ کې'
    },
    nav: {
      newChat: {
        title: 'نوې جلسه',
        detail: 'نوې جلسه پیل کړئ'
      },
      settings: {
        title: 'تنظیمات',
        detail: 'OpenAmer ډیسکټاپ تنظیم کړئ'
      },
      skills: {
        title: 'وړتیاوې',
        detail: 'مهارتونه، وسیلې او MCP سرورونه'
      },
      messaging: {
        title: 'پیغامونه',
        detail: 'Telegram، Slack، Discord او نور تنظیم کړئ'
      },
      artifacts: {
        title: 'آثار',
        detail: 'جوړې شوې پایلې وګورئ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'د جلسو پینل',
        detail: 'جلسې پلټئ، پین کړئ او مدیریت یې وکړئ'
      },
      system: {
        title: 'د سیسټم پینل',
        detail: 'Gateway حالت، لګونه، ریاستارت/اپډیټ'
      },
      usage: {
        title: 'د کارونې پینل',
        detail: 'ټوکن، لګښت او د مهارت فعالیت'
      }
    },
    logSearchPlaceholder: 'د لاګ ونډې فلټر کول...',
    maintenance: {
      runOps: 'تشخیصونه',
      doctor: 'د ډاکټر اجرا کول',
      doctorDesc: 'د نصب، تنظیماتو او عرضه کوونکو روغتیا کتنه',
      securityAudit: 'د امنیت ممیزی',
      securityAuditDesc: 'د تنظیماتو او مهارتونو اسکن کول د خطرناکو تنظیماتو لپاره',
      backup: 'شاتڼ جوړول',
      backupDesc: 'د تنظیماتو، حافظې، مهارتونو او سیشنونو زیپ کول',
      debugShare: 'د ډیباګ ونډه',
      debugShareDesc: 'پټې شوی ګزار + لاګونه پورته کول، ونډې لپاره لنکونه ترلاسه کړئ (په 6ساعتونه کې خودکار ړنګیږي)',
      debugShareRunning: 'د ډیباګ ګزار پورته کول...',
      debugShareLinks: 'ونډې لنکونه',
      debugShareFailed: 'د ډیباګ ونډې ناکامې شوه',
      copyLink: 'لنک کاپي کول',
      linkCopied: 'لنک کاپي شو',
      curator: 'د مهارتونو مدیر',
      curatorDesc: 'پس‌کړه کتنه چې زاړه، د اګینټ لخوا جوړ شوي مهارتونه آرشیفوي',
      curatorPaused: 'ودرېدلی',
      curatorActive: 'فعال',
      curatorDisabled: 'غیرفعال',
      curatorNeverRan: 'هیڅکله نه دی اجرا شوی',
      pause: 'ودرول',
      resume: 'دوباره پیل',
      runNow: 'اوس اجرا کول',
      memoryData: 'د حافظې معلومات',
      memoryDataDesc: 'پکي شوي حافظې فایلونه هرې سیشن ته داخلوي',
      builtinMemory: 'پکي شوی',
      memoryFile: 'د اګینټ حافظه (`MEMORY.md`)',
      userFile: 'د کاروونکي پروفایل (`USER.md`)',
      empty: 'خالی',
      resetMemory: 'د حافظې بیا تنظیمول',
      resetUser: 'د پروفایل بیا تنظیمول',
      resetAll: 'دواړه بیا تنظیمول',
      resetFailed: 'د حافظې بیا تنظیمول ناکام شو',
      running: 'اجرا کېږي...',
      viewLog: 'د کارنامې لاګ',
      curatorLastRun: when => `وروستی اجرا ${when}`,
      memoryProvider: name => `فعال فراہم کونکی: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} حذف کړئ؟ دا ناکارول نه شته.`,
      resetDone: files => `${files} حذف شوه.`,
      actionStarted: name => `${name} پیل شوه — لاگ تعقیب...`,
      actionFailed: name => `${name} پیل کول ناکام`
    },
    providerNavigate: 'لارښود',
    providerSessions: 'غونډې',
    refresh: 'تازه کول',
    refreshing: 'تازه کېږي...',
    noResults: 'هیڅ سمون لرونکې پایله ونه موندل شوه.',
    pinSession: 'غونډه پین کړئ',
    unpinSession: 'غونډه له پین څخه لرې کړئ',
    exportSession: 'غونډه صادره کړئ',
    deleteSession: 'غونډه حذف کړئ',
    noSessions: 'تر اوسه هیڅ غونډه نشته.',
    gatewayRunning: 'د پیغامونو دروازه چلېږي',
    gatewayStopped: 'د پیغامونو دروازه ودرېده',
    restartGateway: 'دروازه بیا پیل کړئ',
    gatewayRestartFailed: 'د دروازې بیا پیل ناکام شو.',
    updateOpenAmer: 'OpenAmer تازه کړئ',
    actionRunning: 'چلېږي',
    actionDone: 'بشپړ',
    actionFailed: 'ناکام',
    actionStartedWaiting: 'کړنه پیل شوه، د حالت لپاره انتظار...',
    loadingStatus: 'حالت بارېږي...',
    recentLogs: 'وروستي لاګونه',
    noLogs: 'تر اوسه هیڅ لاګ نه دی بار شوی.',
    statSessions: 'غونډې',
    statApiCalls: 'د API غوښتنې',
    statTokens: 'ټوکن دننه/بهر',
    statCost: 'اټکلی لګښت',
    loadingUsage: 'کارونه بارېږي...',
    retry: 'بیا هڅه',
    dailyTokens: 'ورځني ټوکنونه',
    input: 'ننوتل',
    output: 'وتل',
    noDailyActivity: 'هیڅ ورځنی فعالیت نشته.',
    topModels: 'غوره ماډلونه',
    noModelUsage: 'تر دې دمه د ماډل کارونه نشته.',
    topSkills: 'غوره مهارتونه',
    noSkillActivity: 'تر دې دمه د مهارتونو فعالیت نشته.',
    logFile: 'لاګ فایل',
    logLevel: 'کچه',
    close: 'د قوماندې مرکز بندول',
    paletteTitle: 'دستور پاليټ',
    back: 'واپس',
    searchPlaceholder: 'جلسې، نظرونه، او کارونکی لټون کول',
    goTo: 'ته لاړ شئ',
    goToSession: 'ته جلسه لاړ شئ',
    branches: 'شاخې',
    commands: 'دستورونه',
    startInBranch: branch => `نوي خبره در ${branch}`,
    commandCenter: 'دستور مرکز',
    appearance: 'مخ',
    settings: 'تنظیمات',
    changeTheme: 'موضوع بدل کړئ',
    changeColorMode: 'رنګ موډ بدل کړئ…',
    pets: {
      title: 'پالټه جانورونه',
      placeholder: 'پالټه جانورونه لټون کول…',
      loading: 'پیټډیکس گاليري لوستل…',
      error: 'نه شي پیټډیکس گاليري ته رسېدلی شي.',
      staleBackend: 'OpenAmer دوامبه پیل کړئ پالټه جانورونه کارول لپاره — بیک اینډ دې تایید له مخکې لري.',
      empty: 'هیچ سمونه پالټه جانورونه نشته.',
      turnOff: 'بند کړئ',
      turnOn: 'روشن کړئ',
      installed: 'نصب شوی',
      generatedTag: 'تولید شوی',
      adoptFailed: 'نه شي دغه پالټه جانور غونډی شي.',
      toggleFailed: 'نه شي پالټه جانور بدل شي.',
      noneAvailable: 'هیچ پالټه جانورونه شتون نشته — خپره لاندې ټاکل شئ نو نصب کړئ.'
    },
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · فعال جلسات ${count}`,
    days: count => `${count}د`,
    actualCost: cost => `حقیقی ${cost}`,
    noUsage: period => `په وروستی ${period} ورځو کې کارول نه شته.`,
    actions: count => `${count} اقدامات`
  },
  messaging: {
    search: 'د پیغامو لپاره لټون...',
    loading: 'د پیغامو پلیټفارمونه بارول...',
    loadFailed: 'د پیغامو پلیټفارمونه بارول ناکام شو',
    states: {
      connected: 'وصل',
      connecting: 'په اتصال کې',
      disabled: 'غیرفعال',
      fatal: 'تېروتنه',
      gateway_stopped: 'د پیغام لېږلو ګیټوی بند شو',
      not_configured: 'تنظیم ته اړتیا لري',
      pending_restart: 'بیا رانغولې ته اړتیا لري',
      retrying: 'ځل هڅه وروسته',
      startup_failed: 'پیل ناکام شو'
    },
    unknown: 'نامعلوم',
    hintPendingRestart: 'دې تغییر پلی ته د ګیټوی له وضعیت بار څخه بیا رانغولئ.',
    hintGatewayStopped: 'د اتصال لپاره ګیټوی له وضعیت بار څخه پیل کړئ.',
    credentialsSet: 'معلومات جوړ شوي',
    needsSetup: 'تنظیم ته اړتیا لري',
    gatewayStopped: 'د پیغام لېږلو ګیټوی بند شو',
    getCredentials: 'خپل معلومات واخلئ',
    openSetupGuide: 'د تنظیم لارښود پرانیزئ',
    required: 'اړین',
    recommended: 'سپارل شوی',
    noTokenNeeded: 'دا پلیټفارم ته دلته ټوکن اړتیا نلري. لومړی پورتنی تنظیم لارښود وکاروئ، بیا یې لاندې فعال کړئ.',
    enabled: 'فعال',
    disabled: 'غیرفعال',
    unsavedChanges: 'نه ساتل شوي بدلونونه',
    saving: 'ساتل کېږي...',
    saveChanges: 'بدلونونه وساتئ',
    saved: 'ساتل شوي',
    replaceValue: 'اوسنی ارزښت بدل کړئ',
    openDocs: 'لاسلپاوونه پرانیزئ',
    restartToApply: 'دا تغییر د ګیټوی له بیا رانغولې وروسته پلی کېږي.',
    restartToReconnect: 'نوي معلومات د ګیټوی له بیا رانغولې وروسته پلی کېږي.',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'د بوت ټوکن',
        help: 'له @BotFather سره بوت جوړ کړئ، بیا یې چې ورکوي ټوکن پیژ کړئ.',
        placeholder: 'د Telegram بوت ټوکن پیژ کړئ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'مجاز Telegram کاروونکي IDs',
        help: 'سپارل شوی. له @userinfobot څخه په کاما سره جلا شوي شمېري IDs. پرته له دې، هر څوک کولای شي خپل بوت ته پیغام ولېږي.'
      },
      TELEGRAM_PROXY: {
        label: 'د پراکسي URL',
        help: 'یوازې د هغو شبکو لپاره اړین چې Telegram پکې بند وي.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'د بوت ټوکن',
        help: 'په Discord Developer Portal کې یو غوښتنه جوړ کړئ، بوت یې اضافه کړئ، بیا یې ټوکن پیژ کړئ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'مجاز Discord کاروونکي IDs',
        help: 'سپارل شوی. په کاما سره جلا شوي Discord کاروونکي IDs.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ځواب ډول',
        help: 'لومړی، ټول، یا بند.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'ټولو Discord کاروونکو ته اجازه ورکړه',
        help: 'تنها د پراختیا لپاره. کله چې true وي، هر څوک میټریل بدون د اجازې لیست روبوټ ته DM لېږي.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'د کور کانال ID',
        help: 'هغه کانال چې روبوټ په خپله خوښه پیغامونه لېږي (cron پایله، یادښتونه).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'د کور کانال نوم',
        help: 'د کور کانال ښودل نوم په لاګونو او حالت ښودن کې.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'ټولو iMessage کاروونکو ته اجازه ورکړه',
        help: 'کله چې true وي، د BlueBubbles د اجازې لیست څخه تګ شه.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'ټولو Mattermost کاروونکو ته اجازه ورکړه'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'کور کانال'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'ټولو QQ کاروونکو ته اجازه ورکړه'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'د QQ کور کانال',
        help: 'د کرون رسولو لپاره ډیفالټ چینل یا ګروپ.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'د QQ کور کانال نوم'
      },
      SLACK_BOT_TOKEN: {
        label: 'د Slack روبوټ ټوکن',
        help: 'د Slack اپلیکیشن نصب کولو وروسته له OAuth & Permissions څخه د روبوټ ټوکن وکاروئ.',
        placeholder: 'د Slack روبوټ ټوکن کاپي کړئ'
      },
      SLACK_APP_TOKEN: {
        label: 'د Slack اپلیکیشن ټوکن',
        help: 'هغه د اپلیکیشن کچې ټوکن وکاروئ چې Socket Mode ته اړتیا لري.',
        placeholder: 'د Slack اپلیکیشن ټوکن کاپي کړئ'
      },
      SLACK_ALLOWED_USERS: {
        label: 'اجازه شوي Slack کاروونکي IDs',
        help: 'ښه وړاندیز. د Slack کاروونکو IDs په کاما سره جلا شوي.'
      },
      MATTERMOST_URL: {
        label: 'د سرور URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'د روبوټ ټوکن'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'اجازه شوي کاروونکي IDs',
        help: 'ښه وړاندیز. د Mattermost کاروونکو IDs په کاما سره جلا شوي.'
      },
      MATRIX_HOMESERVER: {
        label: 'د هوم سرور URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'د لاسرسی ټوکن'
      },
      MATRIX_USER_ID: {
        label: 'د روبوټ کاروونکي ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'اجازه شوي Matrix کاروونکي IDs',
        help: 'ښه وړاندیز. د کاروونکو IDs په @user:server بڼه کې په کاما سره جلا شوي.'
      },
      SIGNAL_HTTP_URL: {
        label: 'د Signal پل URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'د یو فعال signal-cli REST پل URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'د تلیفون نمبر',
        help: 'هغه شمېره چې ستاسو د signal-cli پل سره ثبت شوې ده.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'اجازه لرونکي Signal کاروونکي',
        help: 'وړاندیز شوی. Signal پېژندنې د کامې سره جلا کړئ.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp پل فعال کړئ',
        help: 'د لاندې ټوګل له خوا په اتوماتیک ډول ټاکل کېږي. پرېږدئ پرته لدې چې پوه شئ ورته اړتیا لرئ.'
      },
      WHATSAPP_MODE: {
        label: 'د پل حالت'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'اجازه لرونکي WhatsApp کاروونکي',
        help: 'وړاندیز شوی. د تلیفون شمېرې یا WhatsApp IDونه د کامې سره جلا کړئ.'
      }
    },
    advanced: count => `پیشرو (${count})`,
    clearField: key => `${key} پاک کړئ`,
    enableAria: name => `${name} فعال کړئ`,
    disableAria: name => `${name} غیر فعال کړئ`,
    platformEnabled: name => `${name} فعال شوه`,
    platformDisabled: name => `${name} غیر فعال شوه`,
    setupSaved: name => `${name} تنظیمات ساتل شول`,
    keyCleared: key => `${key} پاک شوه`,
    setupUpdated: name => `${name} تنظیمات نوی شول.`,
    failedUpdate: name => `${name} نوی کول ناکام`,
    failedSave: name => `${name} ساتل ناکام`,
    failedClear: key => `${key} پاک کول ناکام`,
    platformIntro: {}
  },
  artifacts: {
    search: 'د آرټیفکټونو لپاره لټون...',
    refresh: 'آرټیفکټونه نوږول',
    refreshing: 'آرټیفکټونه نوږول کېږي',
    indexing: 'د وروستي سیشن آرټیفکټونو اندیکس کول',
    tabAll: 'ټول',
    tabImages: 'انځورونه',
    tabFiles: 'فایلونه',
    tabLinks: 'لینکونه',
    noArtifactsTitle: 'هیڅ آرټیفکټ نه موندل شو',
    noArtifactsDesc: 'تولید شوي انځورونه او د فایلونو پایلې به دلته ښکاره شي کله چې سیشنونه یې جوړ کړي.',
    failedLoad: 'د آرټیفکټونو بارولو ناکامي',
    openFailed: 'د پرانیستلو ناکامي',
    itemsImage: 'انځورونه',
    itemsLink: 'لینکونه',
    itemsFile: 'فایلونه',
    itemsGeneric: 'توګلي',
    zero: '۰',
    colTitleLink: 'د لینک سرلیک',
    colTitleFile: 'نوم',
    colTitleDefault: 'سرلیک / نوم',
    colLocationLink: 'یو آر ال',
    colLocationFile: 'لاره',
    colLocationDefault: 'ځای',
    colSession: 'سیشن',
    kindImage: 'انځور',
    kindFile: 'فایل',
    kindLink: 'لینک',
    chat: 'چټ',
    copyUrl: 'یو آر ال کاپي کړئ',
    copyPath: 'لاره کاپي کړئ',
    rangeOf: (start, end, total) => `${start}-${end} از ${total}`,
    goToPage: (itemLabel, page) => `ته لاړ شئ ${itemLabel} مخ ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'نوی سیشن',
      skills: 'وړتیاوې',
      messaging: 'پیغامول',
      artifacts: 'آرټیفکټونه'
    },
    searchAria: 'سیشنونه لټون',
    searchPlaceholder: 'سیشنونه لټون…',
    clearSearch: 'لټون پاک کړئ',
    results: 'پایلتنې',
    pinned: 'پن شوي',
    sessions: 'نشستونه',
    cronJobs: 'کرون ډالۍ',
    groupAriaGrouped: 'نشستونه د یوې لړې په توګه ښودل',
    groupAriaUngrouped: 'نشستونه د کاري ځای له مخې ډلبول',
    showProjects: 'پروژې ښودل',
    showSessions: 'نشستونه ښودل',
    groupTitleGrouped: 'د نشستونو ډلبون ړنول',
    groupTitleUngrouped: 'د کاري ځای له مخې ډلبول',
    allPinned: 'هر څه دلته خوندي شوی دی. د یوې چټ د ښودلو لپاره یې خوندي کړئ.',
    shiftClickHint: 'د پین کولو لپاره په چټ کې Shift کلیک وکړئ',
    noWorkspace: 'کاري ځای نشته',
    noProject: 'پروژه نشته',
    projectEmpty: 'تر اوسه نشست نشته',
    noSessions: 'تر اوسه نشست نشته',
    projects: {
      sectionLabel: 'پروژې',
      newButton: 'نوې پروژه',
      createTitle: 'نوې پروژه',
      createDesc: 'د کاري ځای نوم ولیکئ او یو یا ډېر پوښې اضافه کړئ.',
      renameTitle: 'د پروژې نوم بدلول',
      addFolderTitle: 'پوښه اضافه کړئ',
      namePlaceholder: 'مثال: Skunkworks',
      foldersLabel: 'پوښې',
      ideaLabel: 'فکر',
      ideaPlaceholder: 'دا پروژه د څه په اړه ده؟ (په IDEA.md کې ساتل کیږي)',
      ideaGenerate: 'فکر جوړ کړئ',
      ideaGenerating: 'جوړول کیږي…',
      ideaShuffle: 'نمونې راتهلګول',
      noFolders: 'تر اوسه پوښه اضافه شوې نشته.',
      addFolder: 'پوښه اضافه کړئ',
      primaryBadge: 'اصلي',
      removeFolder: 'لرې کړئ',
      create: 'جوړ کړئ',
      menu: 'د پروژې عملیات',
      menuRename: 'نوم بدلول',
      menuAppearance: 'ښکلی',
      noColor: 'رنګ نشته',
      menuAddFolder: 'پوښه اضافه کړئ',
      menuSetActive: 'فعال کړئ',
      menuDelete: 'ړنول',
      reveal: 'په پوښه کې ښودل',
      copyPath: 'مسار کاپی کړه',
      removeFromSidebar: 'از سایډ بار پټه کړه',
      createFailed: 'پروجیکټ جوړول ناکام',
      staleBackend:
        'OpenAmer بیک اینډ تازه کړه د پروجیکټونو جوړولو لپاره — ستاسو بیک اینډ د دې ڈیسکټاپ اپلیکیشن څخه کهنه ده (تنظیمات → تازه‌ونکي → بیک اینډ).',
      deleteConfirm: 'دا OpenAmer څخه ساتل شوی پروجیکټ حذف کوي. فایلونه، Git ریپوونه، او ورک‌تريونه بی‌تغییر میننه.',
      startWork: 'نوی ورکټری',
      newWorktreeTitle: 'نوی ورکټری',
      newWorktreeDesc: 'د دې ورکټری لپاره برنج نوم وکړئ.',
      branchPlaceholder: 'مثال: زما-وظيفه',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'برنجونه لټون کول…',
      baseBranchNone: 'هیچ برنجونه نه موندل شول',
      startWorkFailed: 'ورکټری جوړ نه شول',
      convertBranch: 'يو برنج تبدیل کول…',
      convertBranchTitle: 'يو برنج تبدیل کول',
      convertBranchDesc: 'چیک-آوت شوی برنجونه وکول، یا د یوه آزاد برنج لپاره ورکټری جوړ کول.',
      convertBranchPlaceholder: 'برنجونه لټون کول…',
      convertBranchInstead: 'يو موجود برنج تبدیل کول',
      branchOpenExisting: 'وکرئ',
      branchSwitchHome: 'کور ته بدلئ',
      branchCreateWorktree: 'نوی ورکټری',
      branchesLoading: 'برنجونه لوستل…',
      noBranches: 'هیچ برنجونه نه موندل شول',
      removeWorktree: 'ورکټری حذف کول',
      removeWorktreeFailed: 'ورکټری حذف نه شول (کامیت نه شوی بدلون؟)',
      removeWorktreeConfirm:
        'د ګټ څخه حذف کول (ورکټری فولډر حذف کوي؛ برنج مینه کیږي)، یا یوازې لاین ته سایدبار څخه پټ کړئ او ورکټری ته دسک په کیږي.',
      removeWorktreeDirty:
        'دې ورکټری کمیت نه شوی بدلون لري. زور حذف کول (بدلونونه وګرځول)، یا یوازې لاین پټ کړئ او په دسک کیږي.',
      forceRemove: 'زور حذف',
      enter: label => `وکرئ ${label}`,
      reorder: label => `نوي ترتیب ${label}`,
      toggle: label => `${label} سشنونه بدلون/پاکول`,
      back: 'ټولې پروژې'
    },
    noMatch: query => `هیچ سیشنونه „${query}“ سره سم نه دي.`,
    newSessionIn: label => `نوی سشن په ${label} کې`,
    showMoreIn: (count, label) => `${count} نور ښکاره کول په ${label} کې`,
    loading: 'لوستل…',
    loadMore: 'نور لوستل',
    loadCount: step => `${step} نور لوستل`,
    row: {
      pin: 'پین کول',
      unpin: 'پین بریدول',
      copyId: 'ID کاپی کول',
      export: 'برآمد کول',
      branchFrom: 'برنج',
      rename: 'نوي نوم',
      archive: 'ارشیف',
      newWindow: 'نوی وينډو',
      hideTabBar: 'ټیب بار پټول',
      openInNewTab: 'نوي ټیب کې وکړئ',
      openInSplit: 'برخېدو کې وکړئ',
      copyIdFailed: 'نشه کولی جلسه ID کاپي کړي',
      actionsFor: title => `اقدامونه لپاره ${title}`,
      sessionActions: 'جلسه اقدامونه',
      sessionRunning: 'جلسه چالاک',
      needsInput: 'ستاسو ورخوا ته اړتیا لري',
      waitingForAnswer: 'ستاسو جواب لپاره انتظار',
      finishedUnread: 'تکمیل شوی — ناخوانده',
      backgroundRunning: 'پس منظره کار چالاک',
      handoffOrigin: platform => `منتقل شوی له ${platform}`,
      ownedByProfile: profile => `پروفایل: ${profile}`,
      renamed: 'نوم بدل شوی',
      renameFailed: 'نوم بدلون ناکام',
      renameTitle: 'جلسه نوم بدل کړئ',
      renameDesc: 'دا چاټ یادگاری سرلیک ورکړئ. خالي وگورئ ته پاک کړئ.',
      untitledPlaceholder: 'بې سرلیک جلسه',
      untitledChat: id => `چاټ ${id}`,
      ageNow: 'اوس',
      ageDay: 'و',
      ageHour: 'س',
      ageMin: 'د'
    },
    dateDivider: {
      today: 'نن وروستي',
      yesterday: 'پاروڼه',
      thisWeek: 'د اوسني اونۍ وروستي',
      lastWeek: 'مخکې اونۍ',
      thisMonth: 'د اوسني میاشت وروستي'
    }
  },
  assistant: {
    tool: {
      titles: {
        browser_click: {
          pendingAction: 'کلیک کړل',
          done: 'د پاڼې پر توکي کلیک وشو',
          pending: 'د پاڼې پر توکي کلیک کېږي'
        },
        browser_fill: {
          done: 'د فورم ډګر ډک شوی',
          pending: 'د فورم ډګر ډکول',
          pendingAction: 'ډکول'
        },
        browser_navigate: {
          done: 'پاڼه پرانیستل شوه',
          pending: 'د پاڼې پرانیستل',
          pendingAction: 'پرانیستل'
        },
        browser_snapshot: {
          done: 'د پاڼې عکس اخیستل شو',
          pending: 'د پاڼې عکس اخیستل',
          pendingAction: 'اخیستل'
        },
        browser_take_screenshot: {
          done: 'اسکرین شاټ اخیستل شو',
          pending: 'اسکرین شاټ اخیستل',
          pendingAction: 'اخیستل'
        },
        browser_type: {
          done: 'په پاڼې ټایپ کړل',
          pending: 'په پاڼې ټایپ کول',
          pendingAction: 'ټایپ کول'
        },
        clarify: {
          done: 'پوښتنه وکړه',
          pending: 'پوښتنه کول',
          pendingAction: 'پوښتنه کول'
        },
        cronjob: {
          done: 'کرون جوګر',
          pending: 'د کرون جوګر پلان جوړول',
          pendingAction: 'پلان جوړول'
        },
        edit_file: {
          done: 'فایل سم شو',
          pending: 'د فایل سمون',
          pendingAction: 'سمون'
        },
        execute_code: {
          done: 'کوډ اجرا شو',
          pending: 'سکریپټ جوړول',
          pendingAction: 'سکریپټ جوړول'
        },
        image_generate: {
          done: 'انځور جوړ شو',
          pending: 'د انځور جوړول',
          pendingAction: 'جوړول'
        },
        list_files: {
          done: 'فایلونه لستل شول',
          pending: 'د فایلونو لستل',
          pendingAction: 'لستل'
        },
        patch: {
          done: 'فایل اصلاح شو',
          pending: 'د فایل اصلاح',
          pendingAction: 'اصلاح'
        },
        read_file: {
          done: 'فایل ولوستل',
          pending: 'د فایل لوستل',
          pendingAction: 'لوستل'
        },
        search_files: {
          done: 'فایلونه وځپل شول',
          pending: 'د فایلونو په لټه کې',
          pendingAction: 'په لټه کې'
        },
        session_search_recall: {
          done: 'د سیشن تاریخ وځپل شو',
          pending: 'د سیشن تاریخ په لټه کې',
          pendingAction: 'په لټه کې'
        },
        terminal: {
          done: 'فرمان اجرا شو',
          pending: 'فرمان په اجرا کې',
          pendingAction: 'په اجرا کې'
        },
        todo: {
          done: 'د کارو لیستونه اپډیټ شول',
          pending: 'د کارو لیستونه په اپډیټ کولو کې',
          pendingAction: 'په اپډیټ کولو کې'
        },
        vision_analyze: {
          done: 'انځور تحلیل شو',
          pending: 'انځور په تحلیل کې',
          pendingAction: 'په تحلیل کې'
        },
        web_extract: {
          done: 'ویب پاڼه ولوستله شوه',
          pending: 'ویب پاڼه په لوستلو کې',
          pendingAction: 'په لوستلو کې'
        },
        web_search: {
          done: 'ویب وځپل شو',
          pending: 'د ویب په لټه کې',
          pendingAction: 'په لټه کې'
        },
        write_file: {
          done: 'فایل سمون شو',
          pending: 'فایل په سمون کې',
          pendingAction: 'په سمون کې'
        }
      },
      code: 'کوډ',
      copyCode: 'کوډ کاپي کړئ',
      renderingImage: 'انځور چمتو کېږي',
      copyOutput: 'وتۍ کاپي کړئ',
      copyCommand: 'امر کاپي کړئ',
      copyContent: 'منځپانګه کاپي کړئ',
      copyUrl: 'URL کاپي کړئ',
      copyResults: 'پایلې کاپي کړئ',
      copyQuery: 'پوښتنه کاپي کړئ',
      copyFile: 'دوتنه کاپي کړئ',
      copyPath: 'لار کاپي کړئ',
      outputAlt: 'د وسیلې وتۍ',
      rawResponse: 'خام ځواب',
      copyActivity: 'فعالیت کاپي کړئ',
      recoveredOne: 'له ۱ ناکام ګام وروسته بېرته سم شو',
      recoveredMany: count => `له ${count} ناکامو ګامونو وروسته بېرته سم شو`,
      failedOne: '۱ ګام ناکام شو',
      failedMany: count => `${count} ګامونه ناکام شول`,
      statusRunning: 'روان دی',
      statusError: 'تېروتنه',
      statusRecovered: 'بېرته سم شو',
      statusDone: 'بشپړ شو',
      actions: {
        read: 'ولوستل شو',
        reading: 'لوستل کېږي',
        opened: 'پرانیستل شو',
        opening: 'پرانیستل کېږي',
        failedToOpen: 'پرانیستل ناکام شول',
        searched: 'ولټول شو',
        searching: 'لټون روان دی',
        ran: 'وچلول شو',
        running: 'چلېږي',
        ranCode: 'کوډ وچلول شو',
        runningCode: 'سکریپټ لیکنه'
      },
      prefixes: {
        browser: 'لټونګر',
        web: 'وېب'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} چلېږي`,
        runningTool: action => `${action.toLowerCase()} چلېږي`
      }
    },
    thread: {
      loadingSession: 'سیشن بارېږي',
      showEarlier: 'پخواني پیغامونه ښکاره کړئ',
      loadingResponse: 'OpenAmer یو ځواب باروي',
      thinking: 'فکر کوي',
      copy: 'کاپي',
      refresh: 'تازه کړئ',
      moreActions: 'نورې کړنې',
      branchNewChat: 'په نوي چټ کې څانګه',
      dismissError: 'تېروتنه لرې کړئ',
      readAloudFailed: 'په لوړ غږ لوستل ناکام شو',
      preparingAudio: 'غږ چمتو کېږي...',
      stopReading: 'لوستل ودروئ',
      readAloud: 'په لوړ غږ ولوله',
      editMessage: 'پیغام سم کړئ',
      expandMessage: 'پیغام پراخه کړئ',
      scrollToBottom: 'لاندې ته سکرول کړئ',
      stop: 'ودرېږئ',
      restorePrevious: 'پخوانی چیک پواینټ بحال کړئ',
      restoreCheckpoint: 'چیک پواینټ بحال کړئ',
      restoreFromHere: 'چیک پواینټ بحال کړئ — له دې پرامپټ څخه بیا چل کړئ',
      restoreTitle: 'دې چیک پواینټ ته بحال کړو؟',
      restoreBody: 'له دې پرامپټ وروسته هر څه له خبرو اترو لرې کېږي، او پرامپټ بیا له همدې ځایه چلیږي.',
      restoreConfirm: 'بحال کړئ او بیا چل کړئ',
      restoreNext: 'بل چیک پواینټ بحال کړئ',
      goForward: 'مخکې لاړ شئ',
      sendEdited: 'سم شوی پیغام ولېږئ',
      attachingFile: 'نښلول کېږي…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'کله چې شالیدي دنده پای ته ورسېږي، بیا به دوام وکړي'
          : `کله چې ${count} شالیدي دندې پای ته ورسېږي، بیا به دوام وکړي`,
      today: time => `نن، ${time}`,
      yesterday: time => `پرون، ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ګیټ وے نه دی نښلول شوی',
      sendFailed: 'د تصویب ځواب ونه لېږل شو',
      run: 'چل کړئ',
      command: 'فرمان',
      moreOptions: 'د تصویب نور انتخابونه',
      allowSession: 'دې سیشن ته اجازه ورکړئ',
      alwaysAllowMenu: 'همیشه اجازه ورکړئ…',
      jumpToApproval: 'تصویب ته اړتیا ده',
      reject: 'رد کړئ',
      alwaysTitle: 'همیشه دې فرمان ته اجازه ورکړو؟',
      alwaysAllow: 'همیشه اجازه ورکړئ',
      alwaysDescription: pattern =>
        `دا د «${pattern}» بڼه ستاسو د تلپاتې اجازې لېست ته زیاتوي (~/.openamer/config.yaml). OpenAmer به د دې په څېر قوماندو لپاره بیا پوښتنه نه کوي — نه په دې ناسته او نه په راتلونکو ناستو کې.`
    },
    clarify: {
      notReady: 'د وضاحت غوښتنه لا چمتو نه ده',
      gatewayDisconnected: 'د OpenAmer دروازه نه ده نښلول شوې',
      sendFailed: 'د وضاحت ځواب ونه لېږل شو',
      loadingQuestion: 'پوښتنه پورته کېږي…',
      other: 'بل (خپل ځواب ولیکئ)',
      placeholder: 'خپل ځواب ولیکئ…',
      skip: 'پرېږدئ',
      skipped: 'پرېښودل شو',
      continueLabel: 'دوام ورکړئ',
      lateAnswer: (question, choice) => `په اړه: «${question}» — زما ځواب: ${choice}`,
      lateAnswerTip: 'دا ځواب د تعقیبي پیغام په توګه مسوده کړئ',
      lateAnswerHint: 'دا غوښتنه نور په تمه نه ده. یو انتخاب وټاکئ چې د تعقیبي پیغام په توګه یې مسوده کړئ.'
    }
  },
  modelPicker: {
    search: 'د خدمتونو او ماډلونو فلټر کول...',
    noModels: 'هیڅ ماډل ونه موندل شول.',
    addProvider: 'خدمت ورکوونکی زیات کړئ',
    loadFailed: 'ماډلونه بارول ونه شول',
    noAuthenticatedProviders: 'هیڅ تصدیق شوی خدمت ورکوونکی نشته.',
    pro: 'پرو',
    proNeedsSubscription: 'پرو ماډلونو ته پیډ شپږن OpenAmer اړتیا ده.',
    free: 'وړی',
    freeTier: 'وړی کچه',
    priceTitle: 'د یو ملیون ټوکنو د داخلولو / وتلو بیه',
    wasPrice: 'و',
    title: 'ماډل بدل کړئ',
    current: 'اوسنی:',
    unknown: '(نامعلوم)'
  },
  modelVisibility: {
    title: 'ماډلونه',
    search: 'ماډلونه ولټئ',
    noAuthenticatedProviders: 'هیڅ تصدیق شوی خدمت ورکوونکی نشته.',
    addProvider: 'خدمت ورکوونکی زیات کړئ…'
  },
  shell: {
    windowControls: 'د کړکېو کنټرولونه',
    paneControls: 'د پینې کنټرولونه',
    appControls: 'د اپلیکیشن کنټرولونه',
    modelMenu: {
      search: 'ماډلونه ولټئ',
      noModels: 'هیڅ ماډل ونه موندل شو',
      editModels: 'ماډلونه سمونږولئ…',
      refreshModels: 'ماډلونه نوی کړئ',
      fast: 'چټک'
    },
    modelOptions: {
      noOptions: 'دې ماډل لپاره هیڅ خیار نشته',
      options: 'خیارات',
      thinking: 'سوکلي',
      fast: 'چټک',
      effort: 'هڅه',
      minimal: 'کمترین',
      low: 'ټیټ',
      medium: 'منځنی',
      high: 'لوړ',
      xhigh: 'ډېر لوړ',
      max: '.Max',
      ultra: 'ټول تر ټوله',
      updateFailed: 'د ماډل خیارونو ترمیم په ناکامۍ سره پای ته ونه رسېد',
      fastFailed: 'د چټک حالت ترمیم په ناکامۍ سره پای ته ونه رسېد'
    },
    gatewayMenu: {
      gateway: 'دروازه',
      connected: 'متصل',
      connecting: 'په اتصال کې',
      offline: 'نالیکی',
      inferenceReady: 'تخمین چمتو',
      inferenceNotReady: 'تخمین چمتو نه دی',
      checkingInference: 'د تخمین چک کول',
      disconnected: 'جلا شوی',
      openSystem: 'د سیسټم پینل پرانیزئ',
      connection: label => `اتصال: ${label}`,
      recentActivity: 'وروستی فعالیت',
      viewAllLogs: 'ټول لاګونه وګورئ →',
      messagingPlatforms: 'د پیغام رسولو پلاتفورمونه'
    },
    approvalMode: {
      title: 'د تصویب حالت',
      ariaLabel: mode => `د تصویب حالت: ${mode}`,
      manual: 'لاسي',
      manualDescription: 'د تصویب اړتیا لرونکو عملونو مخکې پوښتنه وکړئ',
      smart: 'ځیرک',
      smartDescription: 'خودکار عملونه ارزوي او اړتیا وي پوښتنه کوي',
      off: 'بند',
      offDescription: 'د تصویب پوښتنو پرته اجرا کړئ'
    },
    statusbar: {
      unknown: 'نامعلوم',
      restart: 'بیا پیل کړئ',
      update: 'نوې کړئ',
      updateInProgress: 'نوې کول روان دي',
      commitsBehind: (count, branch) => `${count} کمېټ${count === 1 ? '' : 's'} له ${branch} شاته`,
      desktopVersion: version => `د OpenAmer ډېسکټاپ نسخه ${version}`,
      backendVersion: version => `د شاتنۍ برخې نسخه ${version}`,
      clientLabel: version => `د پېرن نسخه ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `راټول: ${host}`,
      connectionCloud: host => `کلاوډ: ${host}`,
      connectionCloudTooltip: host => `د OpenAmer Cloud سره د ${host} کې تړل شوی · د مدیریت لپاره کلیک وکړئ`,
      connectionSshTooltip: host => `د SSH له لارې د ${host} سره تړل شوی · د مدیریت لپاره کلیک وکړئ`,
      connectionRemoteTooltip: host => `له لیرې شالید سیسټم ${host} سره وصل دی · د مدیریت لپاره کلیک وکړئ`,
      backendLabel: version => `د شالید سیسټم نسخه ${version}`,
      commit: sha => `کمیټ ${sha}`,
      branch: branch => `څانګه ${branch}`,
      closeCommandCenter: 'د قوماندو مرکز وتړئ',
      openCommandCenter: 'د قوماندو مرکز پرانیزئ',
      showTerminal: 'ټرمینل وښایئ',
      hideTerminal: 'ټرمینل پټ کړئ',
      gateway: 'دروازه',
      gatewayReady: 'چمتو',
      gatewayNeedsSetup: 'تنظیم ته اړتیا لري',
      gatewayChecking: 'کتل کېږي',
      gatewayConnecting: 'نښلول کېږي',
      gatewayOffline: 'له کرښې بهر',
      gatewayRestarting: 'بیا پیلېږي…',
      gatewayTitle: 'د OpenAmer د استنباط دروازې حالت',
      agents: 'استازي',
      closeAgents: 'استازي وتړئ',
      openAgents: 'استازي پرانیزئ',
      subagents: count => `${count} فرعي استازی${count === 1 ? '' : 's'}`,
      failed: count => `${count} ناکام شو`,
      running: count => `${count} روان دی`,
      cron: 'کرون',
      openCron: 'د کرون دندې پرانیزئ',
      webhooks: 'وېب‌هوکونه',
      openWebhooks: 'وېب‌هوکونه پرانیزئ',
      starmap: 'د حافظې ګراف',
      openStarmap: 'د حافظې ګراف پرانیزئ',
      turnRunning: 'روان دی',
      currentTurnElapsed: 'د اوسني پړاو تېر شوی وخت',
      contextUsage: 'د سیاق کارونه',
      contextUsagePanel: {
        categories: {
          conversation: 'خبرې اترې',
          mcp: 'MCP',
          memory: 'حافظه',
          rules: 'اصول',
          skills: 'مهارتونه',
          subagent_definitions: 'د فرعي استازو تعریفونه',
          system_prompt: 'د سیسټم لارښوونه',
          tool_definitions: 'د وسیلو تعریفونه'
        },
        empty: 'لا د سیاق معلومات نشته',
        loading: 'د تفصیل په بارولو کې…',
        percentFull: percent => `${percent}٪ ډک`,
        title: 'د سیاق کارونه',
        tokenSummary: (used, max) => `${used} / ${max} ټوکنونه`
      },
      openContextUsage: 'د سیاق د کارونې تفصیل پرانیزئ',
      session: 'ناسته',
      runtimeSessionElapsed: 'د روانې ناستې تېر شوی وخت',
      yoloOn:
        'YOLO فعال دی — خطرناکې قوماندې په اوتومات ډول منل کېږي. د بندولو لپاره کلیک وکړئ. شفټ+کلیک یې په ټول اپ کې فعال یا بندوي.',
      yoloOff:
        'YOLO بند دی — د خطرناکو قوماندو د اوتومات منلو لپاره کلیک وکړئ. شفټ+کلیک یې په ټول اپ کې فعال یا بندوي.',
      modelNone: 'هیڅ',
      noModel: 'ماډل نشته',
      switchModel: 'ماډل بدل کړئ',
      openModelPicker: 'د ماډل ټاکونکی پرانیزئ',
      modelPinned: 'ستاسو له خوا ټینګ شوی؛ نوې خبرې د امستنو د اصلي ماډل پر ځای دا کاروي',
      modelTitle: (provider, model) => `ماډل · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  desktop: {
    imageAttachFailed: 'د تصویر پیوستول نشي',
    attachImages: 'تصویرونه پیوست کړئ',
    clipboard: 'کلپبورډ',
    noClipboardImage: 'په کلپبورډ کې هیڅ تصویر ونه موندل شو',
    clipboardPasteFailed: 'د کلپبورډ څخه پیستل نشي',
    dropFiles: 'فایلونه رامنځته کړئ',
    handoff: {
      pickPlatform: 'مقصد وټاکئ',
      timedOut: 'د gateway انتظار مهال پای ته ورسېد. ایا `openamer gateway` کار دی؟',
      success: platform => `${platform} ته وسپارل شو. هر وخت دلته بیا پیل کړئ.`,
      systemNote: platform => `↻ ${platform} ته وسپارل شو — هر وخت دلته بیا پیل کړئ.`,
      failed: error => `سپارل ناکام شو: ${error}`
    },
    audioReadFailed: 'ثبت شوی غږ نه شو کولای لوستل',
    sessionUnavailable: 'سیشن شتون نه لري',
    createSessionFailed: 'نوی سیشن نه شو کولای جوړ کړی',
    promptFailed: 'پرامپ ناکام شو',
    providerCredentialRequired: 'د خپل لومړي پیغام لپاره، مخکې د provider credial اضافه کړئ.',
    emptySlashCommand: 'خالي slash فرمان',
    desktopCommands: 'د ډیسکټاپ فرمانونه',
    skillCommandsAvailable: count => `د مهارت ${count} قوماندې شته.`,
    warningLine: message => `خبرداری: ${message}`,
    yoloArmed: 'د دې خبرو لپاره YOLO چمتو دی',
    yoloOff: 'YOLO بند دی',
    yoloSystem: active => `د دې ناستې لپاره YOLO ${active ? 'on' : 'off'} دی`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'د YOLO حالت بدل نه شو',
    profileStatus: current =>
      `پروفایل: ${current}. په بل پروفایل کې د خبرو پیلولو لپاره /پروفایل <نوم> یا د «نوې ناستې» ټاکونکی وکاروئ.`,
    unknownProfile: 'ناپېژندل شوې پېژنیال',
    noProfileNamed: (target, available) => `د "${target}" په نوم پېژنیال نشته. شته پېژنیالونه: ${available}`,
    newChatsProfile: name => `نوې خبرې اترې به ${name} پېژنیال وکاروي.`,
    setProfileFailed: 'د پېژنیال ټاکل ناکام شول',
    sttDisabled: 'په امستنو کې د غږ پر متن بدلول بند دي.',
    stopFailed: 'درول ناکام شول',
    regenerateFailed: 'بیا تولید ناکام شو',
    editFailed: 'سمون ناکام شو',
    resumeFailed: 'بیا پیل ناکام شو',
    resumeStrandedTitle: 'دا ناسته پورته نه شوه',
    resumeStrandedBody:
      'له دې ناستې سره اړیکه ناکامه شوه او اتومات بیا هڅې هم پای ته ورسېدې. وګورئ چې دروازه چالانه ده، بیا هڅه وکړئ.',
    resumeRetry: 'بیا هڅه',
    nothingToBranch: 'د څانګې کولو لپاره هېڅ نشته',
    branchNeedsChat: 'د څانګې کولو دمخه چټ پیل یا بیا پیل کړئ.',
    sessionBusy: 'سیشن بوخت دی',
    branchStopCurrent: 'د دې چټ له څانګې کولو دمخه اوسنی پړاو ودروئ.',
    branchNoText: 'دا پیغام د څانګې کولو لپاره متن نلري.',
    branchTitle: n => `مسوده: څانګه #${n}`,
    branchFailed: 'څانګه ناکامه شوه',
    deleteFailed: 'ړنګول ناکام شو',
    archived: 'آرشیف شو',
    archiveFailed: 'آرشیف ناکام شو',
    cwdChangeFailed: 'د کاري ډایرکټري بدلون ناکام شو',
    cwdStagedTitle: 'کاري ډایرکټري سټیج شوه',
    cwdStagedMessage: 'د cwd بدلونونو دې فعال سیشن ته د پلي کولو لپاره د ډیسکټاپ بیکاینډ بیا پیل کړئ.',
    modelSwitchFailed: 'د ماډل بدلون ناکام شو',
    sessionExported: 'سیشن صادر شو',
    sessionExportFailed: 'سیشن صادر نه شو',
    imageSaved: 'انځور خوندي شو',
    downloadStarted: 'ډاونلوډ پیل شو',
    restartToUseSaveImage: 'د انځور خوندي کولو د کارولو لپاره OpenAmer Desktop بیا پیل کړئ.',
    restartToSaveImages: 'د انځورونو خوندي کولو لپاره OpenAmer Desktop بیا پیل کړئ',
    imageDownloadFailed: 'د انځور ډاونلوډ ناکام شو',
    openImage: 'انځور پرانیزئ',
    downloadImage: 'انځور ډاونلوډ کړئ',
    savingImage: 'انځور خوندي کېږي',
    imagePreviewFailed: 'د انځور مخکتنه ناکامه شوه',
    imageAttach: 'انځور ضمیمه کړئ',
    imageWriteFailed: 'انځور په ډیسک کې لیکل ناکام شو.'
  },
  errors: {
    genericFailure: 'یو څه ناسمه شو',
    boundaryTitle: 'په انټرفیس کې یو څه خراب شو',
    boundaryDesc: 'نمایندې په یو نه پېژندل شوي تېروتنه ته ورسېد. ستا چټونه او تنظیمات خوندي دي.',
    reloadWindow: 'پنځه نوې کړه',
    openLogs: 'لګونه پرانیزئ'
  },
  ui: {
    search: {
      clear: 'په لټون کې صف پاک کړه'
    },
    pagination: {
      label: 'پاڼه بندي',
      previous: 'مخکینی',
      previousAria: 'پر مخکینۍ پاڼه لاړ شئ',
      next: 'راتلونکی',
      nextAria: 'پر راتلونکۍ پاڼه لاړ شئ'
    },
    sidebar: {
      title: 'سمت پینلی',
      description: 'موبایل سمت پینلی ښیي.',
      toggle: 'سمت پینلی بدلړه'
    }
  },
  prompts: {
    gatewayDisconnected: 'د OpenAmer gateway اتصال نه دی',
    sudoSendFailed: 'د sudo پاسورډ لېږل نه شو کولای',
    secretSendFailed: 'راز نه شو کولای لېږل',
    sudoTitle: 'د سمه ورونکي پاسورډ',
    sudoDesc:
      'OpenAmer ته ستاسو د sudo پاسورډ ته اړتیا ده چې وړتیا فرمان اجرا کړي. دا یوازې ستاسو محلي نمایندې ته لېږل کېږي.',
    sudoPlaceholder: 'د sudo پاسورډ',
    secretTitle: 'راز اړین دی',
    secretDesc: 'OpenAmer ته د دوام لپاره یو credial اړتیا ده.',
    secretPlaceholder: 'د راز ارزښت'
  },
  webhooks: {
    search: 'ویب هوکونه ولټوئ...',
    loading: 'ویب هوکونه بارېږي...',
    loadFailed: 'ویب هوکونه بار نه شول',
    hint: 'د ګډون بدلونونه سمدلاسه بیا بارېږي کله چې ترلاسه کوونکی فعال وي. نا فعال ګډونونه راتلونکي پېښې ردوي.',
    empty: 'تر دې دمه د ویب هوک ګډونونه نشته.',
    disabledTitle: 'د ویب هوک ترلاسه کوونکی نا فعال دی',
    disabledBody:
      'ویب هوکونه خپله د ګېټوې پلیټفورم دي. د راتلونکو HTTP پېښو منلو لپاره یې دلته فعال کړئ؛ د خبرو کانالونه یوازې هغه وخت اړین دي چې یو ګډون Telegram، Discord، Slack یا بل کانال ته سپارل کوي.',
    enable: 'ویب هوکونه فعال کړئ',
    enabling: 'فعالېږي...',
    enableRow: 'فعال کړئ',
    disableRow: 'نا فعال کړئ',
    delete: 'ړنګ کړئ',
    deleting: 'ړنګېږي...',
    deleted: 'ویب هوک ړنګ شو',
    deleteTitle: 'ویب هوک ړنګ کړئ',
    deleteDescPrefix: 'دا به په تلپاتې ډول لرې کړي',
    deleteDescSuffix: '. دا بېرته نه شي ګرځول کېدای.',
    newSubscription: 'نوی ګډون',
    restarting: 'ګېټوې بیا پیلېږي...',
    restartNeeded: 'ویب هوکونه فعال دي، مګر ګېټوې لا هم بیا پیل ته اړتیا لري ترڅو ترلاسه کوونکی آنلاین شي.',
    restartGateway: 'ګېټوې بیا پیل کړئ',
    restartingGateway: 'بیا پیلېږي...',
    enabledRestarting: 'ویب هوکونه فعال شول؛ ګېټوې بیا پیلېږي...',
    all: '(ټول)',
    deliverOnly: 'یوازې سپارل',
    createdTitle: 'ګډون جوړ شو',
    subscriptions: (count: number) => `اختصاصات (${count})`,
    enabled: (name: string) => `فعال: "${name}"`,
    disabled: (name: string) => `غیر فعال: "${name}"`,
    deleteFailed: (name: string) => `${name} حذف نه شوه`,
    toggleFailed: (name: string) => `${name} تازه نه شوه`,
    restartFailed: (detail: string) => `ګیټ وې پخوا پیل ناکام شو${detail}`,
    createdSecretHint: 'اوس راز کاپی کړئ — یوازې یوه ځله ښکاره کېږي.',
    webhookUrl: 'د وېب‌هوک پته',
    secretOnce: 'راز (یوه ځله ښکاره شوی)',
    done: 'تکمیل شوه',
    fieldName: 'نوم',
    fieldNamePlaceholder: 'مثال: github-push',
    fieldDescription: 'تشریح',
    fieldDescriptionPlaceholder: 'دا webhook څه کوي (اختیاري)',
    fieldEvents: 'وېشنيز',
    fieldEventsPlaceholder: 'کامه جدا شوي، همېشه لپاره خالي وگورئ',
    fieldSkills: 'مهارتونه',
    fieldSkillsPlaceholder: 'کامه جدا شوي مهارت نومونه (اختیاري)',
    fieldDeliver: 'ته ورکړئ',
    fieldDeliverOnly: 'یوازې payload ورکړئ',
    fieldPrompt: 'پرمپټ',
    fieldPromptPlaceholder: 'د اېجنټ لپاره هدایات کله چې دا webhook فعال شي (اختیاري)',
    nameRequired: 'نوم لازمي دی',
    create: 'جوړ کړئ',
    creating: 'جوړولو...',
    created: 'جوړ شوه',
    createFailed: (detail: string) => `جوړول ناکام: ${detail}`,
    copy: 'کاپی کړئ',
    deliverOptions: {
      log: 'لاګ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'برېښنالیک',
      github_comment: 'GitHub تبصره'
    }
  },
  starmap: {
    title: 'د حافظې ګراف',
    close: 'د حافظې ګراف بندول',
    refresh: 'تازه کول',
    memory: 'حافظه',
    filterAll: 'ټول',
    filterUsed: 'کارول شوی',
    filterLearned: 'زده شوی',
    viewGraph: 'ګراف',
    loadFailed: 'د حافظې ګراف بار نشو',
    loading: 'بارېږي…',
    emptyTitle: 'تر اوسه څه نه دي زده شوي',
    emptyDesc: 'لکه څنګه چې OpenAmer ستاسو د کار لپاره مهارتونه او حافظې جوړوي، دلته ښکاري.',
    share: 'نقشه شریکه کړه',
    shareHint:
      'کوډ کاپي کړئ ترڅو دا نقشه شریکه کړئ، یا یو یې پیسټ کړئ ترڅو بار کړئ. دا یوازې ترتیب شاملوي، نه ستاسو حافظه یا د مهارت متن.',
    shareTitle: 'نقشه واردول / صادرول',
    sharePlaceholder: 'د نقشې کوډ پیسټ کړئ…',
    copy: 'د نقشې کوډ کاپي کړئ',
    copied: 'کاپي شو!',
    importMap: 'نقشه وارد کړئ',
    importBtn: 'بارول',
    importEmpty: 'د نقشې کوډ پیسټ کړئ ترڅو یې بار کړئ.',
    importedBadge: 'وارد شوې نقشه',
    resetToMine: 'زما نقشې ته بېرته',
    subtitle: (nodes, clusters) => `${nodes} مهارتونه د ${clusters} کټګورۍ پر مهال`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} سره نقشه لوستل شوی.`
  },
  agents: {
    close: 'اجنټان بند کړئ',
    title: 'د زېږون ونې',
    subtitle: 'د اوسني نوبت لپاره د ژوندیو فرعي اجنټانو فعالیت.',
    emptyTitle: 'ژوندي فرعي اجنټان نشته',
    emptyDesc: 'کله چې یو نوبت کار وسپاري، ماشوم اجنټان خپل پرمختګ دلته جاري کوي.',
    running: 'روان',
    failed: 'ناکام',
    done: 'بشپړ',
    streaming: 'جریان',
    files: 'فایلونه',
    ageNow: 'اوس',
    moreFiles: count => `+${count} نور فایلونه`,
    delegation: index => `تفویض ${index}`,
    workers: count => `${count} کارگران`,
    workersActive: count => `${count} فعال`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} فعال`,
    failedCount: count => `${count} ناکام`,
    toolsCount: count => `${count} اوزار`,
    filesCount: count => `${count} فایلونه`,
    updatedAgo: age => `تازه شوی ${age}`,
    ageSeconds: seconds => `${seconds}ثانیه مخکې`,
    ageMinutes: minutes => `${minutes}دقیقې مخکې`,
    ageHours: hours => `${hours}ساعت مخکې`,
    ageDays: days => `${days}ورځې مخکې`,
    durationSeconds: seconds => `${seconds}ثانیه`,
    durationMinutes: (minutes, seconds) => `${minutes}دقیقې ${seconds}ثانیه`,
    tokens: value => `${value} توکن`
  },
  composer: {
    snippets: {
      explainThis: {
        description: 'تشریح کړئ چې ټاکل شوی کوډ څنګه کار کوي او کلیدي فایلونو ته لینک ورکړئ.',
        text: 'مهرباني وکړئ تشریح کړئ چې دا څنګه کار کوي او کلیدي فایلونه راته وښایاست.',
        label: 'د دې تشریح کړئ'
      },
      codeReview: {
        label: 'کوډ مراجعه',
        description: 'د الجاري بدلون مراجعه کړئ د رگرشنونو، وګورځې حد حالتونو، او ناقص تیسټونو لپاره.',
        text: 'مهرباني وکړئ ددې مراجعه کړئ د بګونو، رگرشنونو، او ناقص تیسټونو لپاره.'
      },
      implementationPlan: {
        label: 'د اجرا پلان',
        description: 'يو رویه مخطط کړئ رو مخ کولو کوده ته ترڅو د ديف فوکس وي.',
        text: 'مهرباني وکړئ يو مختصر اجرا پلان جوړ کړئ مخ کولو د کوډ بدلولو.'
      }
    },
    message: 'پیغام',
    wakingProfile: profile => `بیدار کول ${profile}…`,
    placeholderStarting: 'OpenAmer پیل کول...',
    placeholderReconnecting: 'دوباره وصلول له OpenAmer…',
    placeholderFollowUp: 'پیام ورکړئ',
    newSessionPlaceholders: [
      'موږ څه جوړوو؟',
      'OpenAmer یوه کار ورکړئ',
      'ستاسو ذهن کې څه دی؟',
      'ستاسو اړتیا تشریح کړئ',
      'موږ څه حل کړو؟',
      'هرڅه پوښئ',
      'له یوه مقصد سره پیل کړئ'
    ],
    followUpPlaceholders: [
      'پیام ورکړئ',
      'نور سیاق اضافه کړئ',
      'د غوښتنه پرمخ وکړئ',
      'پاشه چی دی؟',
      'د کار په پام کې ونیسئ',
      'د یې تر لومړی لاړ شئ',
      'سمول یاکی دوام ورکړئ'
    ],
    startVoice: 'غږی خبرې اته وده کړئ',
    queueMessage: 'پیغام په صف کې ونیسئ',
    steer: 'د اوسنی اجرا مهار کړئ',
    stop: 'واسته کړئ',
    send: 'لیږدئ',
    speaking: 'خبرې کوي',
    transcribing: 'لیکول',
    thinking: 'فکر کوي',
    muted: 'خاموش شوی',
    listening: 'اوریدل',
    muteMic: 'مایکرافون خاموش کړئ',
    unmuteMic: 'مایکرافون فعال کړئ',
    stopListening: 'اوریدل واسته کړئ او لیږدئ',
    stopShort: 'واسته کړئ',
    endConversation: 'غږی خبرې اته ختم کړئ',
    endShort: 'ختم کړئ',
    stopDictation: 'دیکټیشن واسته کړئ',
    transcribingDictation: 'د دیکټیشن لیکول',
    voiceDictation: 'غږی دیکټیشن',
    speakReplies: 'جوابونه پرانی وینو',
    stopSpeakingReplies: 'د جوابونو پرانی ویناستل واسته کړئ',
    lookupLoading: 'لټون کوي…',
    lookupNoMatches: 'هیچ سمون نه موندل شول.',
    lookupTry: 'هڅه وکړئ',
    lookupOr: 'یا',
    commonCommands: 'مشترک دستورات',
    hotkeys: 'ټاکل کلیدونه',
    helpFooter: 'وروستی پنل کولای شي · بک اسپیس رد کوي',
    commandDescs: {
      '/help': 'دستوراتو او ټاکل کلیدونو کامل لیست',
      '/clear': 'نوی سیشن وده کړئ',
      '/resume': 'مخکې سیشن دوام ورکړئ',
      '/details': 'د لیکنیز تفصیل سطح کنټرول کړئ',
      '/copy': 'ټاکل یاکی وروستی مرستیال پیغام کاپی کړئ',
      '/quit': 'OpenAmer له لارې شئ'
    },
    hotkeyDescs: {
      'composer.mention': 'مرجع فایلونه، فولډرونه، یوآرایلونه، git',
      'composer.slash': 'اسلش کمانډ پالټ',
      'composer.help': 'دا چټک مرسته (حذف کول)',
      'composer.sendNewline': 'ورکول · Shift+Enter د نوی لارښوونولو لپاره',
      'composer.sendQueued': 'نېټه وړیا برخه وړاندیز',
      'keybinds.openPanel': 'ټول کیبورډ شورتکاټونه',
      'composer.cancel': 'پاپووړ بند کول · چلند کنسلی',
      'composer.history': 'پاپووړ / مخ وړیا چلند'
    },
    attachUrlTitle: 'یو URL وړاندیز',
    attachUrlDesc: 'OpenAmer به پاڼه واکمني او دا به د دې برخې لپاره سیاق وکړي.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'پوړ URL شامل کړئ، م.ن. ',
    attach: 'وړاندیز',
    queued: count => `${count} وړیا شوی`,
    queuedPaused: count => `${count} وړیا شوی — پوز شوی`,
    attachmentOnly: 'تنها ملګرتیا برخه',
    emptyTurn: 'خالي برخه',
    attachments: count => `${count} ملګرتیا${count === 1 ? '' : 's'}`,
    editingInComposer: 'د کمپوزر کې تدوین',
    editingQueuedInComposer: 'د کمپوزر کې وړیا شوی برخه تدوین',
    queueEdit: 'تدوین',
    queueSendNext: 'نېټه',
    queueSend: 'ورکول',
    queueDelete: 'حذف',
    queueResume: 'دوباره پیل کول',
    queueResumeTip: 'د Stop له مخې پوز شوی — وړیا شوی برخې ورکول',
    queueStuckTitle: 'وړیا شوی پیغام نه ورکول شوی',
    queueStuckBody: 'یو وړیا شوی برخه بارها ناکام وړول شوی. هۀشتۀ د وړۍ کې شته — هڅه وکړئ نو وړاندې وکړئ.',
    previewUnavailable: 'پیش‌نمونه شتون نه لري',
    previewLabel: label => `پیش‌نمونه ${label}`,
    couldNotPreview: label => `نه توانه وکړل چې ${label} پیش‌نمونه وکړي`,
    removeAttachment: label => `${label} حذف کړئ`,
    dictating: 'دیکټنگ',
    preparingAudio: 'اودیو تیار کول',
    speakingResponse: 'پاسخ وویل',
    readingAloud: 'بیرته لوستل',
    themeSuggestions: 'ډیسک تاپ تېما پپنځونه',
    noMatchingThemes: 'هیڅ سم تېما نه شته.',
    themeTryPre: 'هڅه وکړئ ',
    themeTryPost: '.',
    attachLabel: 'منسلک کړئ',
    files: 'فایلونه…',
    folder: 'فولډر…',
    images: 'تصاویر…',
    pasteImage: 'تصویر چسپ کړئ',
    url: 'وېب پته…',
    promptSnippets: 'د پرامپټ تودې…',
    tipPre: 'نصیحت: تایپ کړئ ',
    tipPost: ' د فایلونو اندرونۍ حواله لپاره.',
    snippetsTitle: 'د پرامپټ تودې',
    snippetsDesc: 'يو شروع پرامپټ انتخاب کړئ چې په کمپوزر کې ودراپ کړئ.',
    dropFiles: 'فایلونه ودراپ کړئ د منسلکولو لپاره',
    dropSession: 'ودراپ کړئ د دې چاټ لینکولو لپاره',
    promptLab: {
      title: 'پرامپټ لاب',
      description: 'لټون وکړئ، د موضوع له مخې وګورئ، یا خپل پرامپټونه خوندي کړئ.',
      searchPlaceholder: 'پرامپټونه ومومئ',
      saved: 'خوندي شوي پرامپټونه',
      savedEmpty: 'لا تر اوسه کوم خوندي شوي پرامپټونه نشته',
      topicsTitle: 'موضوعات',
      showLess: 'لږ وښایئ',
      showMore: 'نور وښایئ',
      filterAll: 'ټول',
      filterCore: 'OpenAmer',
      filterOwn: 'زما',
      empty: 'هیڅ پرامپټ سمون نه لري',
      emptyHint: 'بل موضوع وټاکئ یا لټون پاک کړئ.',
      newPrompt: 'نوی پرامپټ',
      newPromptTitle: 'سرلیک',
      newPromptBody: 'د پرامپټ متن د [ځای نیونکو] سره',
      savePrompt: 'پرامپټ خوندي کړئ',
      cancelPrompt: 'لغوه',
      bookmark: 'پرامپټ نښه کړئ',
      unsavePrompt: 'نښه لرې کړئ',
      removePrompt: 'پرامپټ حذف کړئ',
      suggestedByCore: 'د OpenAmer لخوا وړاندیز شوی',
      createdByYou: 'ستاسو لخوا جوړ شوی',
      insertHint: 'پر یوه پرامپټ کلیک کول هغه په کمپوزر کې دننه کوي',
      topics: {
        analyze: 'تحلیل',
        ask: 'پرسیده',
        assist: 'حمایت',
        followUp: 'پیام بعد',
        code: 'کد',
        create: 'ایجاد',
        edit: 'ویرایش',
        learn: 'آموزش',
        optimize: 'بهینه‌سازی',
        personalize: ' شخصی‌سازی',
        prepare: 'آماده‌سازی',
        troubleshoot: 'تشخیص و رفع اشکال'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'مقایسه تحلیل هوش مصنوعی با تحلیل دستی برای [مقصد]: قوت‌ها، نواحی کور و کدام روش برای کدام حالت پیروز است.',
          title: 'مقایسه هوش مصنوعی با دستی'
        },
        'compare-options': {
          body: 'لیست مزایا و معایب [گزینه A] و [گزینه B] برای [پروژه] در برابر معیارها مشابه، سپس یکی را با دلیل پیشنهاد کنید.',
          title: 'وزن گزینه‌ها'
        },
        'compare-history': {
          body: 'مقایسه نحوه عملکرد [پروژه‌ها یا رویکردها] در بازه زمانی [بازه زمانی] و استخراج Unterrichts که همچنان اعمال می‌شوند.',
          title: 'مقایسه عملکرد گذشته'
        },
        'summarize-differences': {
          body: 'خلاصه تفاوت‌های کلیدی بین [ابزار 1] و [ابزار 2] برای [استفاده]: قابلیت، هزینه، تلاش، ریسک.',
          title: 'خلاصه تفاوت ابزار'
        },
        'root-cause': {
          body: 'تحلیل [znama] و جدا کردن علت اصلی از اثر ثانویه. برای هر فرضیه نام چک را بگویید که آن را رد می‌کند.',
          title: 'جدا کردن علت ازznama'
        },
        'measure-claim': {
          body: 'دعوای من [دعوا] است. اندازه‌گیری دقیق را تعریف کنید که اثبات یا رد آن را انجام می‌دهد، سپس اجرا کنید و عدد را گزارش دهید.',
          title: 'دعوا را اندازه‌گیری تبدیل کنید'
        },
        'clarify-scope': {
          body: 'مخکې له دې چې [task] پلار کړې، هغه پنځه پوښتنه مې وکړې چې ځوابونه یې تر ټولو ډېر د ډیزاین شکل بدلوي.',
          title: 'مخکې له جوړولو څخه وضاحت وکړئ'
        },
        'challenge-assumptions': {
          body: 'هر هغه فرض چې دا پلان د [area] په اړه کوي لست کړئ. ښه کړه چې کوم یې تایید شوي او کوم یې ګومان دي.',
          title: 'پټې فرضونه ښکاره کړئ'
        },
        'whats-missing': {
          body: 'دلته څه کم دی چې [goal] بشپړ ګڼل شي؟ کمښتونه د سند، ازموینو، مستنداتو او تېروتنې د چلند په ځانګړي توګه ووایاست.',
          title: 'څه هنوز کم دی'
        },
        'decision-record': {
          body: 'د [decision] لپاره یو لنډ د پرېکړې یادګر ولیکئ: شرایط، هغه اختیارات چې پرېکړه شول، انتخاب، پایلې او هغه څه چې یې بیا کړی شي.',
          title: 'د پرېکړې یادګر ولیکئ'
        },
        'second-opinion': {
          body: 'د [plan or code] د نیوونکي په توګه کار وکړئ. به څنګه به شرط کړئ چې لومړی یې چېرې مات شي، او د هغه د خوندولو لپاره کوم ګران ګڼون دی؟',
          title: 'دویمه نظر واخلئ'
        },
        'plan-my-day': {
          body: 'د دې پروژې پاتې کارونه د اغېز په اساس ځای پور کړئ او هغه درې ټولګي ټاکلې چې نن باید وکړم، د هر یو دلیل سره.',
          title: 'زما د ورځې پلان جوړ کړئ'
        },
        'summarize-thread': {
          body: 'دا ګفتوگ خلاصه کړئ: پرېکړې، پاتې پوښتنې او راتلونکی څه به وي. په ۱۵۰ کلمو لاندې وساتئ.',
          title: 'دا تړه خلاصه کړئ'
        },
        'draft-reply': {
          body: 'ځواب د [message] لپاره په زما لهجه کې جوړ کړئ: لنډ، د حقیقت په بنسټ، بې فکره ډالۍ. هغه یو څه ووایاست چې لا یې له دوی څخه اړتیا لرم.',
          title: 'ځواب جوړ کړئ'
        },
        checklist: {
          body: '[goal] په ترتیب کې د چیک لسټ وایو، د هر توګم سره د تایید یو ګام، ترڅو هیڅ څه بې سند بشپړ نه شي نښه کړل.',
          title: 'دا په چیک لسټ وایو'
        },
        'meeting-notes': {
          body: 'دا یادښتونه په عملیاتو توګم وایو، د مسؤل سره او راتلونکي ګام سره، بیا ووایاست څه هنوز نه ده پرېکړه شوې.',
          title: 'یادښتونه په عملیاتو وایو'
        },
        'resume-work': {
          body: 'د دې پروژې اوسنی حالت ولولئ او ما ته په دقیق توګه ووایاست چې چېرې ودرېدل، څه تایید شوی دی، او راتلونکی یو ګام څه دی.',
          title: 'له هغه ځای څخه چې ودرېدل بیا پیل کړئ'
        },
        'find-open-todos': {
          body: 'په دې پروژه کې د TODO، FIXME او نیم بشپړو کوډ لارو لټونکی وکړئ، بیا یې د پاتې کېدو په حالت د خطر په اساس رتبه ورکړئ.',
          title: 'پاتې نیم کړل شوې ووایاست'
        },
        'recap-session': {
          body: 'د [topic] په اړه وروستۍ جلسه خلاصه کړئ: په ډسک کې څه بدل شو، څه یوازې ادعا شو، او څه هنوز اړتیا د سند لري.',
          title: 'د وروستي غونډې لنډیز'
        },
        'catch-up-changes': {
          body: 'د [نېټه یا کمېټ] نه وروسته د ریپو بدلونونه وښایاست او د چلند بدلونونه له بیا جوړونې او فورمېټینګ جلا کړئ.',
          title: 'د بدلونونو سره ځان تازه کړئ'
        },
        'restore-context': {
          body: 'د ریپو او یادښتونو نه د [دنده] لپاره خپل سیاق بیا جوړه کړئ: څه کوي، څنګه ازموینه کیږي، او چیرته اکثره ناکامېږي.',
          title: 'زما سیاق بیرته راګرځئ'
        },
        'code-review': {
          body: 'د اوسني بدلون د ریګریشن، له منځه تلونکو کنجکیو او له منځه تلونکو ازموینو لپاره کتنه وکړئ. د سختۍ له مخې موندنې راپور کړئ، د فایل او کرښې سره.',
          title: 'کوډ کتنه'
        },
        'implementation-plan': {
          body: 'د کوډ د بدلولو دمخه یو لنډ تطبیق پلان ولیکئ: فایلونه، د بدلون ترتیب، خطرونه، او هره مرحله څنګه تصدیق کیږي.',
          title: 'د تطبیق پلان'
        },
        'explain-this': {
          body: 'تشریح کړئ چې دا څنګه کار کوي او ما ته د کلیدي فایلونو لاره وښایاست: د ننوتلو نقطه، د معلوماتو جریان، او غیر واضح برخه.',
          title: 'دا کوډ تشریح کړئ'
        },
        'write-tests': {
          body: 'د دې بدلون لپاره د نشتون درلودونکو ازموینو ولیکئ، چې یو یې د حلولو مخکې ناکام شي. هغوی چل کړئ او پایله وښایاست.',
          title: 'نشتون درلودونکي ازموینې ولیکئ'
        },
        'find-bug': {
          body: 'موندئ چې ولې [نښه] پېښیږي. یو فرضیه یو ځل جوړ کړئ، د اندازه کولو له لارې یې ثابت یا ختم کړئ، او بیا کوډ بدل کړئ.',
          title: 'د تېروتنې پیدا کول'
        },
        'tighten-diff': {
          body: 'دا بدلون تر ټولو کوچني توپیر ته راکم کړئ چې ستونزه حل کړي. هغه څه چې پریږدئ او ولې، لیست کړئ.',
          title: 'تفاوت کوچنی وساتئ'
        },
        'scaffold-feature': {
          body: 'د [ویژگی] له سر تر پای پورې جوړښت جوړ کړئ: د معلوماتو ماډل، د ننوتلو نقطه، ازموینې او اسناد. د هر جوړ شوي فایل نوم ورکړئ.',
          title: 'ویژگی جوړ کړئ'
        },
        'write-readme': {
          body: 'د دې پروژې لپاره README ولیکئ: څه کوي، څنګه یې چلول، څنګه یې د کار کولو تصدیق، او پیژندل شوي محدودیتونه.',
          title: 'README ولیکئ'
        },
        'api-endpoint': {
          body: 'د [سرچینه] لپاره یو پای ټکی اضافه کړئ: لاره، اعتبار، د تېروتنې حالتونه او د هر حالت لپاره یوه ازموینه. موجوده الګو تعقیب کړئ.',
          title: 'پای ټکی اضافه کړئ'
        },
        'ui-component': {
          body: 'د موجوده بنسټونو سره [پراګرام] جوړ کړئ: د بارولو، خالي، تېروتنې او بشپړ حالتونه، او د کیبورډ لاسرسی.',
          title: 'د UI کمپوننټ جوړ کړئ'
        },
        'sample-data': {
          body: 'لپاره [entity] واقعي نمونه ډاټه جوړه کړئ: 20 کرښې چې هغه لړې کیسونه ښکاره کړي چې UI باید پای ته ورسوي.',
          title: 'نمونه ډاټه جوړه کړئ'
        },
        'rename-across': {
          body: '[old name] ته [new name] ته نوم بدلئ په هر ځای چې کارول کیږي، په ګټه کې ازموونو، اسنادو او کانفیګ کې. په سمون مخکې لړه وښیئ.',
          title: 'په ټولو کوډ کې نوم بدلئ'
        },
        'extract-function': {
          body: '[block] د یوې نومدارې فنکشن په شکل کې استخراج کړئ، له یوې ازموونې سره. رفتار یې یوښت پاتې کړئ او ووایاست چې ولې نوم یې سم دی.',
          title: 'یوه فنکشن استخراج کړئ'
        },
        'migrate-api': {
          body: '[call site] ته [new API] ته مهاجرت کړئ. هر ډول رفتار توپیر ولیکئ او هر یو یې په یوه ازموونه کې پوښ کړئ.',
          title: 'ته نوې API مهاجرت وکړئ'
        },
        'update-deps': {
          body: '[dependency] ته تر ټولو نویو سازونکي نسخه ته اوسنیز کړئ، چکونه اجرا کړئ، او ووایاست چې څه شکست شو، له هغه ډیف سره چې یې اصلاح کړ.',
          title: 'وابستګیې اوسنیزې کړئ'
        },
        'format-pass': {
          body: 'فورماتر په [path] کې اجرا کړئ د یوې جلا کمیټ په توګه، ترڅو راتلونکې ریښتیني بدلون لوستلی وړي. ثابته کړئ چې ډیف یوازې فورماتینگ دی.',
          title: 'یوازې فورماتینگ پاس'
        },
        'tour-codebase': {
          body: 'زه ته د دې کوډ کې لوستلو سفر ورکړئ: هغه پنځه فایلونه چې ډېره برخه یې تشریح کوي، په سم ترتیب، هر یو یې په یوه جمله.',
          title: 'د کوډ سفر'
        },
        'teach-concept': {
          body: 'زه ته [concept] زده کړه، له هغه څه څخه پیل کړه چې زه په [related thing] اړه اوس هم پوه یې، له یوې پلي شوې مثال سره او یوې د ګټې سره.',
          title: 'زه ته مفهوم زده کړه'
        },
        'trace-dataflow': {
          body: '[value] تعقیب کړه له هغه ځای څخه چې سیستم ته داخلېږي تر هغه ځای چې ذخیره او ښودل کیږي. هر ګام یې په فایل او فنکشن وټه.',
          title: 'د ډاټا جریان تعقیب کړه'
        },
        'quiz-me': {
          body: 'زه په [topic] کې ازموینه کړه، په پنځو پوښتنو سره چې ګږې کیږي، بیا هغه چې زه ناګام پاتې کوم تشریح کړه.',
          title: 'زه ازموینه کړه'
        },
        'reading-list': {
          body: 'زه ته په [topic] کې یوه لنډه لوستلو لړه ورکړه: لومړی اصلي سرچینې، هر یو یې دا چې څه ځوابوي او څه نه دی.',
          title: 'یوه لوستلو لړه جوړه کړه'
        },
        'profile-hotpath': {
          body: 'پروفایل کړه [path or function] او د درې لوړو لګګو نومونه په شمېر سره ووایه. هیڅ مه بدلوه تر هغه چې اندازه تکرار شي.',
          title: 'د گرمې لارې پروفایل'
        },
        'reduce-tokens': {
          body: 'د [prompt or request] د ټوکن لګګتوب نیمایي کړه، پرته له دې لارې چې هغه برخې له لاسه ورکېږي چې ځواب بدلوي. مخکې او وروسته ښیه.',
          title: 'د توکن ډالۍ کمول'
        },
        'cache-plan': {
          body: 'د [call] لپاره کیش ډیزاین کړئ: کیلي، بې اعتبارول، کهنه والۍ خطر او هغه ازموینه چې ثابتوي کهنه لوستنه نه شي کېدل.',
          title: 'کیش اضافه کړئ'
        },
        'query-tuning': {
          body: '[query] چټک کړئ او پلان یې مخکې او وروسته ښودئ. که پلان نه بدلونکی وي، دې ووایاست او ودرېږئ.',
          title: 'د پوښتنې تنظیم کړئ'
        },
        'bundle-size': {
          body: 'تشریح کړئ چې [bundle] څنګه [size] په لوړوو کړ او یې له کار ډالۍ بدلون پرته حذف کړئ. د اندازې توپیر ثبوت کړئ.',
          title: 'بندل کوچني کړئ'
        },
        'set-tone': {
          body: 'له اوس څخه په [tone, e.g. blunt and short] ځوابونه ورکوئ. کوډ او کمیټونه په انګلیسي ځای پاتې کړئ.',
          title: 'د ډالۍ ټاکل'
        },
        'set-format': {
          body: 'لومړی پایله ورکړئ، بیا تر لږو څو د ملاتړو کرښو پورې. نه مقدمه، نه پای ته خلاصه.',
          title: 'د ځواب بڼه ټاکل'
        },
        'define-boundaries': {
          body: 'دا قوانین دې پروژې لپاره یاد وساتئ: تل [do this]، هیڅکله [do that]. یې بې له پوښتنې پلي کړئ.',
          title: 'د کولو او نه کولو تعریف وکړئ'
        },
        'remember-context': {
          body: 'دا د پایدارې پس منځنیز په توګه وساتئ: [fact]. په راتلونکو جلسو کې یې بې له پوښتنې وکاروئ.',
          title: 'دا پس منځنیز یاد وساتئ'
        },
        'explain-my-style': {
          body: 'زما وروستي پیغامونه ولولئ او زما د کار ډالۍ په پنځو ټکو کې بیان کړئ، بیا ووایاست چې دې سره د ملاتړ لپاره څه باید بدل کړئ.',
          title: 'زما ډالۍ ولولئ'
        },
        'release-checklist': {
          body: 'د [version] لپاره د خپرولو چیک لیست ولیکئ: څه تایید شوی، څه خپرېږي، څه اعلان کېږي او د ډبرګولو محرک.',
          title: 'د خپرولو چیک لیست'
        },
        'migration-plan': {
          body: 'د [change] لپاره د مهاجرت پلان ولیکئ: د ګامونو ترتیب، څه چې په خوندي توګه دوه ځله اجرا کېږي او هره مرحله څنګه تایید کېږي.',
          title: 'د مهاجرت پلان'
        },
        'test-plan': {
          body: 'د [feature] لپاره د ازموینې پلان ولیکئ: مهمې پېښې، هرې ته یو ازموینه، او کوم یې لومړی ولیکئ.',
          title: 'د ازموینې پلان'
        },
        'risk-register': {
          body: 'د [plan] خطرونه په احتمال، اغېز او د هر یو لپاره تر ټولو ارزان پېښې له لړه لیست کړئ.',
          title: 'د خطرونو رجسټر'
        },
        'rollback-plan': {
          body: 'د [بدلون] لپاره د بېرته ګرځولو پلان ولیسئ: دقیقې بېرته ګرځېدو مرحلې، کوم معلومات باید وساتل شي، او څنګه ثابته کړو چې بېرته ګرځول بریالي وو.',
          title: 'د بېرته ګرځولو پلان'
        },
        'debug-repro': {
          body: 'د [باګ] تر ټولو کوچنی تکرار جوړ کړئ او ناکامي یې وښایاست. تر دې چې تکرار باوري نه وي، سمون مه کوئ.',
          title: 'یو تکرار جوړ کړئ'
        },
        'read-stacktrace': {
          body: 'دا سټک ټریس ولولئ، لومړنی چوکاټ چې زموږ دی نوم یې واخلئ، او ووایاست چې په هغه ټکي کې کوډ په کوم حالت کې و.',
          title: 'سټک ټریس ولولئ'
        },
        'flaky-test': {
          body: 'ومومئ چې [ازموینه] ولې بې ثباته ده: ایا دا وخت، شریک حالت یا چاپېریال دی؟ شواهد راپور کړئ، بیا لامل سم کړئ.',
          title: 'بې ثباته ازموینه مهار کړئ'
        },
        'env-diff': {
          body: 'هغه چاپېریال چې [شی] په کې کار کوي له هغه سره پرتله کړئ چې په کې ناکامېږي: نسخې، لارې، د چاپېریال متغیرونه، اجازې.',
          title: 'چاپېریالونه پرتله کړئ'
        },
        'recover-state': {
          body: 'دا حالت خراب دی: [نښه]. معلومه کړئ څه لا روغ دي، بیک اپ یې واخلئ، بیا یې په یو وخت کې یوازې د یوې د تصدیق وړ مرحلې په مرسته ترمیم کړئ.',
          title: 'خراب حالت بېرته رغوئ'
        }
      }
    }
  },
  statusStack: {
    agents: 'ایجینټونه',
    running: 'روان',
    stop: 'ودروئ',
    dismiss: 'بند کړئ',
    coding: {
      title: 'کاري ونې',
      noBranch: 'څانګه نشته',
      detached: 'جلا',
      clean: 'پاک',
      review: 'کتنه',
      close: 'بندول',
      openChanges: 'بدلونونه پرانیستل',
      openFile: 'فایل پرانیستل',
      stage: 'سټیج',
      unstage: 'له سټیج لرې کړئ',
      stageAll: 'ټول سټیج کړئ',
      viewAsTree: 'د ونې په ډول وګورئ',
      viewAsList: 'د لیست په ډول وګورئ',
      revert: 'بیرته راګرځول',
      revertAll: 'ټول بیرته راګرځول',
      revertConfirm: 'د دې فایل بدلونونه لغوه او کمېټ شوي حالت ته یې بحال کړئ؟ دا نه شي بیرته راګرځېدلی.',
      revertAllConfirm: 'ټول بدلونونه لغوه کړئ او فایلونه کمېټ شوي حالت ته بحال کړئ؟ دا نه شي بیرته راګرځېدلی.',
      staged: 'سټیج شوي',
      noChanges: 'هیڅ بدلون نشته',
      notRepo: 'د git زېرمه نه ده',
      noDiff: 'د ښودلو لپاره هیڅ توپیر نشته',
      scopeUncommitted: 'کمېټ نه شوي',
      scopeBranch: 'څانګه',
      scopeLastTurn: 'وروستی وار',
      commit: 'کمېټ',
      commitAndPush: 'کمېټ او پوش',
      commitPlaceholder: 'پیغام (⌘↵ د کمېټ لپاره)',
      generateCommitMessage: 'د کمېټ پیغام جوړ کړئ',
      stopGenerating: 'جوړول ودروئ',
      createPr: 'PR جوړ کړئ',
      openPr: 'PR پرانیستل',
      ghMissing: 'GitHub CLI (gh) نصب کړئ او د PRونو پرانیستلو لپاره ننوځئ',
      agentShip: 'OpenAmer ته ووایاست چې PR پرانیزي',
      agentShipPrompt:
        'اوسني بدلونونه وګورئ، د روښانه دودیز-کمېټ پیغام سره یې کمېټ کړئ، څانګه پوش کړئ، او د کش کولو غوښتنه پرانیزئ.',
      newBranch: 'نوې څانګه',
      worktrees: 'کاري ونې',
      changed: count => `${count} بدل شوی`,
      ahead: count => `${count} مخکې`,
      behind: count => `${count} پښې`,
      branchOffFrom: base => `نوي برینچ له ${base}`,
      switchTo: branch => `سویچ کړئ ته ${branch}`,
      switchFailed: branch => `نه شي سوېچ ته ${branch}`
    },
    background: count => `${count} پس منظر`,
    subagents: count => `${count} ساب ایجنټ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `وظایف ${done}/${total}`,
    exit: code => `خروج ${code}`
  },
  updates: {
    stages: {
      idle: 'چمتو کېږي…',
      prepare: 'چمتو کېږي…',
      fetch: 'ډاونلوډ کېږي…',
      pull: 'نږدې شو…',
      pydeps: 'پای ته رسېږي…',
      update: 'OpenAmer تازه کېږي…',
      rebuild: 'د ډیسکټاپ اپ بیا جوړول…',
      restart: 'OpenAmer بیا پیلېږي…',
      done: 'تازه کول بشپړ شول',
      manual: 'له خپل ټرمینل څخه تازه کړئ',
      guiSkew: 'ډیسکټاپ اپ تازه کړئ',
      error: 'تازه کول ودرېدل'
    },
    checking: 'د تازه معلوماتو پلټنه…',
    checkFailedTitle: 'د تازه معلوماتو پلټنه ونه شوه',
    tryAgain: 'بیا هڅه وکړئ',
    notAvailableTitle: 'تازه کول شتون نه لري',
    unsupportedMessage: 'د OpenAmer دا نسخه له اپ له داخل څخه ځان تازه کولی نه شي.',
    connectionRetry: 'خپل اتصال وګورئ او بیا هڅه وکړئ.',
    latestBody: 'تاسو وروستۍ نسخه چلوئ.',
    latestBodyBackend: 'بیک انډ وروستۍ نسخه چلوي.',
    allSetTitle: 'ټول چمتو یاست',
    availableTitle: 'نوی تازه معلومات شته',
    availableBody: 'د OpenAmer نوې نسخه د نصب لپاره چمتو ده.',
    availableTitleBackend: 'د بیک انډ تازه معلومات شته',
    availableBodyBackend: 'د نښلول شوي OpenAmer بیک انډ نوې نسخه د نصب لپاره چمتو ده.',
    availableBodyNoChangelog: 'نوې نسخه چمتو ده. د دې نصب ډول لپاره د خپرونې یادښتونه شتون نه لري.',
    updateNow: 'اوس تازه کړئ',
    maybeLater: 'شاید وروسته',
    manualTitle: 'له خپل ټرمینل څخه تازه کړئ',
    manualBody: 'تاسو OpenAmer له کمانډ لاین څخه نصب کړی، نو تازه کول هم هلته پرمخ ځي. دا په خپل ټرمینل کې پیسټ کړئ:',
    manualPickedUp: 'OpenAmer به بل ځل چې یې پیل کړئ، نوې نسخه ترلاسه کړي.',
    guiSkewTitle: 'ډیسکټاپ اپ تازه کړئ',
    guiSkewBody:
      'بیک انډ تازه شو، خو د دې ډیسکټاپ اپ بسته بدله نه شوه. د OpenAmer ډیسکټاپ اپ (خپل AppImage / .deb / .rpm) تازه یا بیا نصب کړئ ترڅو سره سمون ولري.',
    copy: 'کاپي',
    copied: 'کاپي شو',
    done: 'بشپړ',
    applyingBody:
      'د OpenAmer تازه کوونکی په خپله کړکۍ کې کنټرول اخلي او کله چې بشپړ شي، OpenAmer په اتوماتيک ډول بیا پرانیزي. مهرباني وکړئ د تازه کولو پر مهال OpenAmer پخپله بیا مه پرانیزئ.',
    applyingBodyBackend:
      'لرې بیک انډ تازه کول پلي کوي او بیا به پیل شي. OpenAmer به په اتوماتيک ډول بیا ونښلي کله چې بېرته راشي.',
    moreChanges: count => `+ ${count} نور بدلون${count === 1 ? '' : 's'} شامل دي.`,
    applyingClose: 'دا وينډو بند کیږي د آپډیت دوام په وخت، نو OpenAmer خپله وخت په خپله کیدای راغلي.',
    errorTitle: 'آپډیت نه شوه پوره',
    errorBody: 'پریشان نه وئ — هیڅ نه راځی. تاسو کولی شئ اوس بیا هڅه وکړئ.',
    notNow: 'اوس نه',
    applyStatus: {
      preparing: 'بیک اینډ آپډیت کېږي…',
      pulling: 'بیک اینډ آپډیت کېږي…',
      restarting: 'بیک اینډ ريستارټ کېږي د آپډیت لوستولو لپاره…',
      notAvailable: 'آپډیت دا بیک اینډ لپاره شتون نه لري.',
      failed: 'بیک اینډ آپډیت ناکام شوه.',
      noReturn: 'شالیزه برخه بیرته آنلاین نشوه. ممکنه ده چې تازه کول بشپړ نه شوي — د شالیزې کوربه وګورئ.'
    },
    appErrors: {
      updateLocked:
        'تازه کول لغوه شول: بل OpenAmer کړکۍ یا ټرمینل چې openamer چلوي د دې نصب خلاص ساتي. یې تړئ او بیا هڅه وکړئ.',
      updateFailed: 'تازه کول بشپړ نه شول. اندېښنه مه کوئ — هیڅ شی له لاسه نه ورغی. اوس کولی شئ بیا هڅه وکړئ.'
    }
  },
  install: {
    authSignedIn: 'د براوزر ننوتل بشپړ شو.',
    connected: 'وصل شو',
    signIn: 'ننوتل',
    enterUrlFirst: 'لومړی د ګیټوې URL ولیکئ.',
    signInIncomplete: 'د ننوتلو کړکۍ د تصدیق له بشپړیدو مخکې وتړل شوه.',
    tokenTitle: 'د سیشن ټوکن',
    tokenDesc: 'د لري ګیټوې د .env فایل څخه د سیشن ټوکن پیسټ کړئ.',
    pasteSessionToken: 'د سیشن ټوکن پیسټ کړئ',
    incompleteSignInTest: 'د دې OAuth-ګیټ شوې ګیټوې د ازموینې دمخه ننوځئ.',
    incompleteTokenTest: 'د دې ګیټوې د ازموینې مخکې د سیشن ټوکن ولیکئ.',
    testConnection: 'اړیکه وازموئ',
    applyRemote: 'پلي کړئ او بیا ونښلوئ',
    backToSetup: 'بېرته',
    failedTitle: 'نصب ناکام شو',
    settingUpTitle: 'OpenAmer Agent چمتو کېږي',
    finishingTitle: 'پای ته رسېږي',
    failedDesc:
      'د نصب یوه مرحله ناکامه شوه. په Windows کې، دا کېدای شي هغه وخت پېښ شي چې بل OpenAmer CLI یا ډیسکټاپ نسخه روانه وي. هر روان OpenAmer نسخه بند کړئ، بیا بیا هڅه وکړئ. د بشپړ ریکارډ لپاره لاندې تفصیلات یا د ډیسکټاپ لاګ وګورئ.',
    activeDesc:
      'دا یو ځل تنظیم دی. د OpenAmer نصب کوونکی انحصارونه ډاونلوډ کوي او ستاسو ماشین تنظیموي. وروسته پیلونه به دا مرحله پرېږدي.',
    fetchingManifest: 'د نصب کوونکي مینفیسټ راوړل کېږي...',
    error: 'تېروتنه',
    hideOutput: 'د نصب کوونکي پایلې پټې کړئ',
    showOutput: 'د نصب کوونکي پایلې ښکاره کړئ',
    noOutput: 'تر اوسه پایله نشته.',
    cancelling: 'لغوه کېږي...',
    cancelInstall: 'نصب لغوه کړئ',
    transcriptSaved: 'بشپړ ریکارډ خوندي شو په',
    copiedOutput: 'کاپي شو!',
    copyOutput: 'پایله کاپي کړئ',
    reloadRetry: 'بیا بار کړئ او بیا هڅه وکړئ',
    stageStates: {
      pending: 'انتظار کې',
      running: 'نصب کېږي',
      succeeded: 'پایان شو',
      skipped: 'پرېښودل',
      failed: 'ناکام'
    },
    oneTimeTitle: 'OpenAmer ته یو ځل نصب اړتیا لري',
    unsupportedDesc: platform =>
      `د اتوماتیک لومړي پیل نصب لا دمخه د ${platform} پر سر شتون نلري. ټرمینل خلاص کړئ او لاندې قومانده چل کړئ، بیا دا اپلیکیشن بیا پیل کړئ. وروسته پیلونه به دا ګام پریږدي.`,
    installCommand: 'د نصب قومانده',
    copyCommand: 'د قوماندې کاپي',
    viewDocs: 'د نصب اسناد وګورئ',
    installTo: 'به نصب شي',
    retryAfterRun: 'ما یې چلولی دی — بیا هڅه وکړئ',
    setupChoiceTitle: 'د OpenAmer ډېسکټاپ چمتو کړئ',
    setupChoiceDesc: 'دا کاریال له هغه OpenAmer دروازې سره ونښلوئ چې لا یې چلوئ، یا OpenAmer په دې کمپیوټر کې نصب کړئ.',
    connectExistingTitle: 'له شته OpenAmer سره نښلول',
    connectExistingShort: 'له شته سره نښلول',
    connectExistingDesc: 'لرې شالید خدمت د ناستې ټوکن یا د براوزر له لارې ننوتلو سره وکاروئ. ځايي نصب به پیل نه شي.',
    installLocalTitle: 'OpenAmer په ځايي ډول نصب کړئ',
    installLocalDesc: 'OpenAmer ښکته کړئ، د پایټن چاپېریال یې جوړ کړئ او شالید خدمت په دې کمپیوټر کې وچلوئ.',
    localStartUnavailable: 'ځايي نصب پیل نه شو. د OpenAmer ډېسکټاپ کاریال بیا پیل کړئ او بیا هڅه وکړئ.',
    remoteSetupTitle: 'له شته OpenAmer سره نښلول',
    remoteSetupDesc:
      'د خپلې دروازې پته ولیکئ. د OpenAmer ډېسکټاپ کاریال به معلومه کړي چې ټوکن ته اړتیا لري که د براوزر له لارې ننوتلو ته.',
    remoteUrlTitle: 'د دروازې پته',
    remoteUrlDesc: 'د OpenAmer دروازې بنسټیزه پته وکاروئ؛ که لرې وي، https:// هم ورسره ولیکئ.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'د دروازې د هویت تایید معلومېږي...',
    probeError: 'له دې OpenAmer دروازې سره اړیکه ټینګه نه شوه.',
    identityProvider: 'ستاسو د هویت چمتو کوونکی',
    authTitle: 'د هویت تایید',
    authNeedsOauth: provider => `د دې دروازې له ازمویلو مخکې د ${provider} له لارې ننوځئ.`,
    signInWith: provider => `د ${provider} له لارې ننوځئ`,
    testSucceeded: (baseUrl, version) => `له ${baseUrl}${version ? ` (${version})` : ''} سره ونښلول شو.`,
    progress: (completed, total) => `${completed} له ${total} ګامونو څخه بشپړ`,
    currentStage: stage => ` -- اوس: ${stage}`,
    lines: count => `${count} کرښه${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'راځئ چې تاسو د OpenAmer Agent سره چمتو کړو',
    headerDesc: 'د خبرو اترو پیلولو لپاره د ماډل چمتو کوونکی ونښلوئ. ډېری انتخابونه په یوه کلیک کې تمامېږي.',
    preparingInstall: 'OpenAmer نصب بشپړوي. دا معمولاً په لومړي پیل کې له یوې دقیقې کم وخت نیسي.',
    starting: 'OpenAmer پیلېږي...',
    lookingUpProviders: 'چمتو کوونکي لټول کېږي...',
    collapse: 'راټولول',
    otherProviders: 'نور چمتو کوونکي',
    haveApiKey: 'زه API کی لرم',
    chooseLater: 'زه به وروسته چمتو کوونکی وټاکم',
    recommended: 'سپارښتل شوی',
    connected: 'وصل شو',
    featuredPitch: 'یو ګډون، له ۳۰۰ څخه ډېر مخکښ ماډلونه — د OpenAmer چلولو وړاندیز شوې لار',
    fireworksPitch: 'د ماډل مستقیم API — د فایرورکس له خوا کوربه شوي مخکښ ماډلونه',
    openRouterPitch: 'یوه کیلي، سلګونه ماډلونه — یو باوري لومړنی انتخاب',
    apiKeyOptions: {
      fireworks: {
        short: 'د ماډل مستقیم API',
        description: 'د فایرورکس AI له خوا کوربه شوو ماډلونو ته مستقیم لاسرسی.'
      },
      openrouter: {
        short: 'یوه کیلي، ګڼ ماډلونه',
        description: 'په یوې کیلي سلګونه ماډلونه وړاندې کوي. د نویو نصبونو لپاره ښه لومړنی انتخاب.'
      },
      openai: {
        short: 'د GPT کچې ماډلونه',
        description: 'د OpenAI ماډلونو ته مستقیم لاسرسی.'
      },
      gemini: {
        short: 'د جېمېني ماډلونه',
        description: 'د ګوګل جېمېني ماډلونو ته مستقیم لاسرسی.'
      },
      xai: {
        short: 'د ګروک ماډلونه',
        description: 'د xAI ګروک ماډلونو ته مستقیم لاسرسی.'
      },
      local: {
        short: 'په خپل سرور کوربه شوی',
        description:
          'OpenAmer ته د یو محلي یا خپل میزبان OpenAI-سازګار پای ټکی (vLLM, llama.cpp, Ollama, وغيره) اشاره کړئ'
      }
    },
    backToSignIn: 'بېرته ننوتلو ته',
    getKey: 'یو کلید ترلاسه کړئ',
    replaceCurrent: 'اوسنی ارزښت بدل کړئ',
    pasteApiKey: 'د API کلید ولګوه',
    localApiKeyPlaceholder: 'API کلید (اختیاري — یوازې که ستاسو پای ټکی اړتیا ولري)',
    couldNotSave: 'اعتبار نه شو خوندي کول.',
    connecting: 'تړل کیږي',
    update: 'تازه کول',
    flowSubtitles: {
      pkce: 'ستاسو براوزر د ننوتلو لپاره پرانیزي، بیا دلته دوام کوي',
      device_code: 'په ستاسو براوزر کې د تصدیق پاڼه پرانیزي — OpenAmer خودکار تړاو کوي',
      external: 'یو ځل په خپل ټرمینل کې ننوتئ، بیا چټ ته راستنئ'
    },
    startingSignIn: provider => `د ${provider} لپاره د ننوتلو پیل...`,
    verifyingCode: provider => `ستاسو کوډ د ${provider} سره تصدیق کیږي...`,
    connectedProvider: provider => `${provider} ونښلول شو`,
    connectedPicking: provider => `${provider} ونښلول شو. تلواله ماډل ټاکل کېږي...`,
    signInFailed: 'ننوتل ناکام شول. بیا هڅه وکړئ.',
    pickDifferentProvider: 'بل چمتو کوونکی وټاکئ',
    signInWith: provider => `د ${provider} سره ننوتل`,
    openedBrowser: provider => `موږ ${provider} ستاسو په براوزر کې پرانستی.`,
    authorizeThere: 'OpenAmer هلته تصدیق کړئ.',
    copyAuthCode: 'د تصدیق کوډ کاپي کړئ او لاندې یې ولګوه.',
    pasteAuthCode: 'د تصدیق کوډ ولګوه',
    reopenAuthPage: 'د تصدیق پاڼه بیا پرانیزئ',
    autoBrowser: provider =>
      `موږ ${provider} ستاسو په براوزر کې پرانستی. هلته OpenAmer تصدیق کړئ او تاسو به خودکار تړاو شئ — هیڅ شی کاپي یا ولګول نشته.`,
    reopenSignInPage: 'د ننوتلو پاڼه بیا پرانیزئ',
    waitingAuthorize: 'ستاسو د تصدیق لپاره انتظار...',
    externalPending: provider =>
      `${provider} د خپلې بولۍ کرښې له لارې ننوځي. دا بولۍ په ترمینل کې وچلوئ، بیا راشئ او «ننوتلی یم» وټاکئ:`,
    signedIn: 'ما ننوتل',
    deviceCodeOpened: provider => `موږ ${provider} ستاسو په براوزر کې پرانستی. هلته دا کوډ داخل کړئ:`,
    reopenVerification: 'د تصدیق پاڼه بیا پرانیزئ',
    copy: 'کاپي کړئ',
    defaultModel: 'پیش فرض ماډل',
    freeTier: 'مفت طبقه',
    pro: 'مسلکي',
    free: 'مفت',
    price: (input, output) => `په هر میلیون ټوکنونو کې ${input} دننه / ${output} بهر`,
    change: 'بدلول',
    startChatting: 'پیل کړئ',
    docs: provider => `${provider} اسناد`
  },
  zones: {
    saveApply: 'خوندي کړئ او پلي کړئ',
    notExpressible: 'دا ترتیب سره نښتی (پن ویل) — لا د ننوتلو ویشونو په توګه نشي بیانېدای',
    showHeader: 'سرلیک وښایئ',
    hideHeader: 'سرلیک پټ کړئ',
    minimize: 'کوچنی کړئ',
    restore: 'بېرته لوی کړئ',
    closeRunningTitle: 'روان ټب وتړئ؟',
    closeRunningBody:
      'دا خبرې اترې لا هم روانې دي (یا ستاسو ځواب ته په تمه دي). د ټب تړل یې پټوي — ناسته خپل پرمختګ ساتي او له اړخپټې بېرته پرانیستل کېدای شي.',
    closeRunningConfirm: 'ټب وتړئ',
    closeOthers: 'نور وتړئ',
    closeToRight: 'ښي لوري ته ټبونه وتړئ',
    closeAll: 'ټول وتړئ',
    newSessionTab: 'د نوې ناستې ټب',
    split: dir => `${dir} ووېشئ`,
    move: dir => `${dir} ولېږدوئ`,
    dirUp: 'پورته',
    dirDown: 'ښکته',
    dirLeft: 'کیڼ',
    dirRight: 'ښي',
    pluginDisabled: pluginId => `پلګین "${pluginId}" نافعال شو`,
    pluginDisabledBody: 'د چوکاټ بېرته راوستلو لپاره یې په امستنې → پلګینونه کې بیا فعال کړئ.',
    missingPane: paneId => `ورک چوکاټ: ${paneId}`,
    editTitle: 'ترتیبونه',
    editHint: 'یو ترتیب وټاکئ، یا چوکاټونه د سیمو ترمنځ راکاږئ. د وېشلو لپاره پر سیمه ښی کلیک وکړئ.',
    reset: 'بیا تنظیم کړئ',
    templates: 'کينډۍ',
    custom: 'دودیز',
    newGridLayout: 'نوی جاليز ترتیب',
    saveCurrentAs: 'اوسنی ترتیب د کينډۍ په توګه خوندي کړئ',
    nameLayoutPlaceholder: 'دې ترتیب ته نوم ورکړئ…',
    deletePreset: name => `${name} ړنګ کړئ`,
    zoneEditorTitle: 'د سیمو سمونګر',
    editorHintPre: 'د وېشلو لپاره کلیک وکړئ · ',
    editorHintPost: ' کرښه اړوي · د یوځای کولو لپاره پر سیمو راکش کړئ · د اندازې بدلولو لپاره ګډې څنډې راکش کړئ',
    templateColumns: 'ستنې',
    templateRows: 'کتارونه',
    templateGrid: 'جال',
    templatePriority: 'لومړیتوب',
    zoneTag: index => `سیمه ${index}`,
    mergeZones: count => `${count} سیمې یوځای کړئ`,
    customZoneName: count => `د ${count} سیمو دودیز جوړښت`,
    layoutNamePlaceholder: fallback => `د جوړښت نوم (${fallback})`,
    zoneCount: count => `${count} سیمې`
  },
  common: {
    apply: 'کارول',
    back: 'بیرته',
    save: 'ساتل',
    saving: 'ساتل شوی…',
    cancel: 'لغوه',
    change: 'بدلول',
    choose: 'غوره کول',
    clear: 'پاکول',
    close: 'بندول',
    collapse: 'مکول',
    confirm: 'تاییدول',
    connect: 'صله کول',
    connecting: 'صله کول…',
    continue: 'ادامه ورکول',
    copied: 'کاپی شوی',
    copy: 'نقل کول',
    copyFailed: 'کاپی ناکام',
    delete: 'ولې کول',
    docs: 'اسناد',
    done: 'شوی',
    error: 'غلطی',
    expand: 'ووسترل',
    failed: 'ناکام',
    formatJson: 'JSON فارمېټ کول',
    free: 'وړیا',
    loading: 'لوستل…',
    notSet: 'تنظیم نه شوی',
    refresh: 'نوېدو',
    remove: 'لارښود',
    replace: 'بدلول',
    retry: 'دوباره هڅه کول',
    run: 'اجرا کول',
    send: 'ورکول',
    set: 'تنظیم کول',
    skip: 'لارښود',
    update: 'نوې کول',
    tryHint: term => `هڅه وکړئ “${term}”`,
    on: 'چالू',
    off: 'بند'
  },
  fileMenu: {
    revealFinder: 'په فایندر کې ښکاره کول',
    revealExplorer: 'په فایل ایکسپلورر کې ښکاره کول',
    revealFileManager: 'پرانی فولډر وکول',
    revealInSidebar: 'په فایل ټری کې ښکاره کول',
    copyPath: 'مسار کاپی کول',
    copyRelativePath: 'نسبی مسار کاپی کول',
    rename: 'نوم بدل…',
    delete: 'ولې کول',
    renameTitle: 'نوم بدل',
    renameLabel: 'نوی نوم',
    deleteTitle: name => `${name} ولې کول؟`,
    deleteBody: 'دا به تراش ته منتقل شي — تاسو کولی شئ دا له وخته بیا استرجاع وکړئ.',
    pathCopied: 'مسار کاپی شوی'
  },
  boot: {
    ready: 'OpenAmer Desktop تیار دی',
    desktopBootFailedWithMessage: message => `Desktop بوټ ناکام: ${message}`,
    steps: {
      connectingGateway: 'ژنده Desktop ګیټ وې وصل شوی',
      loadingSettings: 'OpenAmer تنظیمات لوستل',
      loadingSessions: 'حالی سیشنز لوستل',
      startingDesktopConnection: 'Desktop وړیا پیل شوی',
      startingOpenAmerDesktop: 'OpenAmer Desktop پیل شوی…'
    },
    errors: {
      backgroundExited: 'د OpenAmer شالیزه پروسه پای ته ورسېده.',
      backgroundExitedDuringStartup: 'د OpenAmer شالیزه پروسه د پیل پر مهال پای ته ورسېده.',
      backendStopped: 'بیک اینډ راوړل شوی',
      desktopBootFailed: 'Desktop بوټ ناکام',
      gatewayConnectionLost: 'ګیټ ته وړیا گم شوی',
      gatewaySignInRequired: 'ګیټ ساین-این لازیم دی',
      ipcBridgeUnavailable: 'Desktop IPC بریج شتون نه لري.'
    },
    failure: {
      title: 'OpenAmer نه کولی پیل کړي',
      description: 'پس منظره ګیټ نه راوړل. د خپرو خطوات څخه یو وکړه. دلته هیڅه چېټونه یا تنظیمات نه وې وینوټي.',
      remoteTitle: 'دورګیټ ساین ان لازمه',
      remoteDescription:
        'ستاسو دورګیټ سیشن منقضی شوی. دوبره ساین ان وکړه ته واپسي وصل شئ. دلته هیڅه چېټونه یا تنظیمات نه وې وینوټي.',
      retry: 'دوباره هڅه وکړه',
      repairInstall: 'مرمت انسټال',
      useLocalGateway: 'مقامی ګیټ کارول',
      gatewaySettings: 'ګیټ تنظیمات',
      back: 'واپس',
      openLogs: 'لاګونه وکړه',
      repairHint: 'مرمت انسټالر دوبره چلوي او کولی شي د تازه مشین کې چند منټه واخلي.',
      remoteSignInHint: signInLabel =>
        `ساخته شوی دور براوسر سیشن له خپله كي ودرېږي، نو ${signInLabel} وکړه. مقامی ګیټ کارول ته وده وکړه چې باندل بیک اینډ ته سوئچ وکړئ.`,
      signOutAndSignIn: 'ساین آوټ او ساین ان',
      remoteFailureHint: 'ګیټ URL او ساین ان د ګیټ تنظیمات کې چک وکړه، یا مقامی ګیټ ته سوئچ وکړه.',
      hideRecentLogs: 'نوي لاګونه پټه کړئ',
      showRecentLogs: 'نوي لاګونه ښکاره کړئ',
      signedInTitle: 'وروست شوی',
      signedInMessage: 'د پرانی ګیت وې په نوي سره وصل شوي...',
      signInIncompleteTitle: 'وروست ناکامل',
      signInIncompleteMessage: 'د وروست پنجره مخکې د تصدیق وروسته بند شوه.',
      signInFailed: 'وروست ناکام',
      signInToRemoteGateway: 'ته پرانی ګیت وې وروست وکړئ',
      signInWithProvider: provider => `د ${provider} سره وروست وکړئ`,
      identityProvider: 'ستاسو هویت وړاندیز'
    }
  },
  notifications: {
    region: 'خبرتیاوې',
    hide: 'پټه کړئ',
    show: 'ښکاره کړئ',
    more: count => `${count} نور ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'ټول پاک کړئ',
    dismiss: 'خبرتیا رد کړئ',
    details: 'تفصیلونه',
    copyDetail: 'تفصیل کاپي کړئ',
    copyDetailFailed: 'خبرتیا تفصیل کاپي نه شوه',
    backendOutOfDateTitle: 'بیک اینډ دېټه نه دی',
    backendOutOfDateMessage:
      'ستاسو OpenAmer بیک اینډ دې داسې ډیسکټ بیلډ څخه کهنه ده او ممکنه به درسته کار نه کړي. نوې کړي ته تاسو یې سم یې کړئ.',
    installMethodUnsupportedTitle: 'د نصب نه ملاتړ شوی میتود',
    updateOpenAmer: 'OpenAmer نوې کړئ',
    updateReadyTitle: 'نوې کولو لپاره تیار',
    updateReadyMessage: count => `${count} نوي بدلون ${count === 1 ? '' : 's'} موجود دی.`,
    seeWhatsNew: 'وسه چې نوې شته',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ته ELEVENLABS_API_KEY ته اړتیا لري.',
      elevenLabsRejectedKey: 'ElevenLabs API کلید (401) رد کړ.',
      gatewayAuthFailed: 'ګیت تصدیق ناکام — ستاسو API_SERVER_KEY چک کړئ.',
      methodNotAllowed: 'د ډیسټاپ شالیزه برخه دغه غوښتنه رد کړه (405 میتود نه اجازه). د OpenAmer ډیسټاپ بیا پیل کړئ.',
      microphonePermission: 'مایکرافون اجازه رد شوه.',
      openaiRejectedApiKey: 'OpenAI API کلید رد کړ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API کلید رد کړ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS ته VOICE_TOOLS_OPENAI_KEY یا OPENAI_API_KEY ته اړتیا لري.'
    },
    voice: {
      configureSpeechToText: 'د ژبه-ته-ماتې تنظیم کړئ ته د صدا موډ کار وکړئ.',
      couldNotStartSession: 'صوتی سیشن پیل نه شوه',
      microphoneAccessDenied: 'مایکرافون رسنی رد شوه.',
      microphoneConstraintsUnsupported: 'مایکرافون محدودیتونه داسې وسیله له لارې پشتیبانی نه کېږي.',
      microphoneFailed: 'مایکرافون ناکام',
      microphoneInUse: 'مایکرافون یې د نورې اپلیکیشن له لارې کارول کیږي.',
      microphonePermissionDenied: 'مایکرافون اجازه رد شوه.',
      microphoneStartFailed: 'مایکرافون ریکارډ نه شوه پیل کول.',
      microphoneUnsupported: 'دا رن ٹائم مایکرافون ریکارډ سپورت نه کوي.',
      noMicrophone: 'هیچ مایکرافون نه موندل شوه.',
      noSpeechDetected: 'هیچ خبره نه پېد شوه',
      playbackFailed: 'صوت چلون ناکام شوه',
      recordingFailed: 'صوت ریکارډ ناکام شوه',
      transcriptionFailed: 'صوت لیکل ناکام شوه',
      transcriptionUnavailable: 'صوت لیکل اوسنی د لاسرسه نه ده.',
      tryRecordingAgain: 'دوباره ریکارډ کولو هڅه وکړئ.',
      unavailable: 'صوت نه شته'
    },
    native: {
      approvalTitle: 'تایید ته اړتیا ده',
      approveAction: 'تایید کړئ',
      rejectAction: 'رد کړئ',
      inputTitle: 'ورده ته اړتیا ده',
      inputBody: 'OpenAmer ستاسو جواب لپاره انتظار کوي.',
      turnDoneTitle: 'OpenAmer ترسره شوه',
      turnDoneBody: 'جواب تیار ده.',
      turnErrorTitle: 'باری ناکام شوه',
      backgroundDoneTitle: 'پس منډه کار ترسره شوه',
      backgroundFailedTitle: 'پس منډه کار ناکام شوه',
      creditsTitle: 'کریډیتونه'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `سافټویر رینډرینگ فعال دی — ریموټ دسپلے پېدل شوه (${reason}). GPU تیزیتے غیر فعال شوه کچکچ نه کول.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer کریډیتونه وده شول',
    titleProvider: provider => `کریډیتونه وده شول — ${provider}`,
    fallbackMessage: 'ستاسو حساب کریډیتونه وده شول. دوام لپاره کریډیتونه اضافه کړئ.',
    openBilling: 'بیلنگ وکړئ',
    addCredits: 'کریډیتونه اضافه کړئ',
    dismiss: 'رد کړئ'
  },
  titlebar: {
    hideSidebar: 'سایڈ بار پټ کړئ',
    showSidebar: 'سایډ بار ښکاره کړئ',
    search: 'لټون',
    searchTitle: 'سیشنونه، نظرونه، او کارونې لټون کړئ',
    swapSidebarSides: 'سایډ بار طرفه بدلئ',
    swapSidebarSidesTitle: 'سیشنونه او فایل براؤزر طرفه بدلئ',
    hideRightSidebar: 'لوی سایډ بار پټ کړئ',
    showRightSidebar: 'لوی سایډ بار ښکاره کړئ',
    muteHaptics: 'ہپٹکس موټ کړئ',
    unmuteHaptics: 'ہپٹکس موټ نه کړئ',
    openSettings: 'تنظیمات وکړئ',
    openStarmap: 'یاداشت گراف وکړئ',
    openKeybinds: 'کیبورڈ لټونکي',
    layoutEditor: 'لایه سمول',
    layoutEditorTitle: 'لایه سمول — ⌘-کلیک لایه په نوی کیدو',
    minimize: 'کوچنی کول',
    maximize: 'لویول',
    closeWindow: 'بندول'
  },
  rightSidebar: {
    aria: 'ښی اړخپټی',
    panelsAria: 'د ښي اړخپټي تختې',
    files: 'د دوتنو سیسټم',
    terminal: 'ترمینل',
    noFolderSelected: 'هیڅ پوښۍ نه ده ټاکل شوې',
    changeCwdTitle: 'کاري پوښۍ بدله کړئ',
    remotePickerTitle: 'لرې پوښۍ غوره کړئ',
    remotePickerDescription: 'په نښلول شوي شاتني سیسټم کې پوښۍ وپلټئ.',
    remotePickerSelect: 'پوښۍ وټاکئ',
    folderTip: cwd => `${cwd} — د پوښۍ بدلولو لپاره کلیک وکړئ`,
    openFolder: 'پوښۍ پرانیزئ',
    refreshTree: 'ونې ته تازه بڼه ورکړئ',
    collapseAll: 'ټول پوښۍ راټولې کړئ',
    previewUnavailable: 'مخکتنه نشته',
    couldNotPreview: path => `د ${path} مخکتنه ونه شوه`,
    noProjectTitle: 'پروژه نشته',
    noProjectBody: 'د فایلونو د کتلو او بدلونونو د بیاکتنې لپاره پروژه پرانیزئ.',
    noProjectOpen: 'هیڅ پروژه پرانیستې نه ده',
    noDiffs: 'توپیرونه نشته',
    unreadableTitle: 'د لوستلو وړ نه دی',
    unreadableBody: error => `دا پوښۍ ونه لوستل شوه (${error}).`,
    emptyTitle: 'تش',
    emptyBody: 'دا پوښۍ تشه ده.',
    treeErrorTitle: 'د ونې تېروتنه',
    treeErrorBody: 'د فایل ونې د دې فولډر رینډر کولو کې تېروتنه',
    tryAgain: 'بیا هڅه وکړئ',
    loadingTree: 'د فایل ونې بارول',
    loadingFiles: 'د فایلونو بارول',
    terminalHide: 'د ټرمینل پټول',
    terminalsAria: 'ټرمینلونه',
    terminalNew: 'نوی ټرمینل',
    terminalCloseOthers: 'نورې تړل',
    terminalCloseAll: 'ټولې تړل',
    addToChat: 'د چت سره اضافه کول'
  },
  preview: {
    tab: 'مخکتنه',
    closeTab: label => `بند کړئ ${label}`,
    closeOthers: 'نورې تړل',
    closeToRight: 'راست ته تړل',
    closeAll: 'ټولې تړل',
    closePane: 'د پیش نمایش پنل تړل',
    loading: 'پیش نمایش بارول',
    unavailable: 'پیش نمایش شتون نلري',
    opening: 'د خلاصولو...',
    hide: 'پټول',
    openPreview: 'پیش نمایش خلاصول',
    openInBrowser: 'په براوزر کې خلاصول',
    linkHint: '⌘/Ctrl-کلیک د پیش نمایش پنل لپاره',
    sourceLineTitle: 'کلیک د ټاکلو لپاره · shift-کلیک د پراخولو لپاره · کشول د کمپوزر ته',
    source: 'سرچینه',
    renderedPreview: 'پیش نمایش',
    diff: 'توپیر',
    unknownSize: 'نامعلومه اندازه',
    binaryTitle: 'دا د باینري فایل په څېر ښکاري',
    binaryBody: label => `د ${label} پیش نمایش ښايي نه لوستونکی متن ښکاره کړي.`,
    largeTitle: 'دا فایل لوی دی',
    largeBody: (label, size) => `د ${label} کچه ${size} ده. OpenAmer به یوازې لومړني ۵۱۲ کیلوبایټه وښيي.`,
    previewAnyway: 'ورته هم پیش نمایش',
    truncated: 'لومړی 512 کیلوبایټ ښودل کیږي.',
    noInlineTitle: 'هیڅ inline پیش نمایش نشته',
    noInlineBody: mimeType => `${mimeType || 'This file type'} لا هم د سیاق په توګه نښلول کېدای شي.`,
    edit: 'سمول',
    editing: 'سمول',
    unsavedChanges: 'غیر خوندي بدلونونه',
    saveFailed: message => `نومې توان نشو خوندي کول: ${message}`,
    diskChangedTitle: 'فایل په ډسک کې بدل شوی',
    diskChangedBody:
      'دا فایل له هغه وخته وروسته بدل شوی کله چې تاسو یې خلاص کړ. آیا غواړئ خپل نسخه پرې ولیکئ، یا خپل بدلونونه پریږدئ او بیا بار کړئ؟',
    overwrite: 'ځای بدلول',
    discardReload: 'پریږدئ او بیا بار کړئ',
    console: {
      deselect: 'د داخلې انتخاب لغوه کړئ',
      select: 'د داخلې انتخاب',
      copyFailed: 'نومې توان نشو کنسول خروجی کاپي کول',
      copyEntry: 'دا داخلې کاپي کړئ',
      sendEntry: 'دا داخلې چت ته واستوئ',
      messages: count => `${count} د کنسول پیغامونه`,
      resize: 'د پیش نمایش کنسول اندازه بدلول',
      title: 'پیش نمایش کنسول',
      selected: count => `${count} ټاکل شوي`,
      sendToChat: 'چت ته واستوئ',
      copySelected: 'ټاکل شوی کليپ بورډ ته کاپي کړئ',
      copyAll: 'ټول کليپ بورډ ته کاپي کړئ',
      copy: 'کاپي کړئ',
      clear: 'پاکول',
      empty: 'تر اوسه پورې هیڅ کنسول پیغام نشته.',
      promptHeader: 'پیش نمایش کنسول:',
      sentTitle: 'چت ته لیږل شوی',
      sentMessage: count => `${count} د ثبت ننوتنه${count === 1 ? 'y' : 'ies'} د پیغام لیکلو بکس ته زیاته شوه`
    },
    web: {
      appFailedToBoot: 'پیش نمایش اپلیکیشن د بوټ کولو ناکام شو',
      serverNotFound: 'سرور ونه موندل شو',
      failedToLoad: 'پیش نمایش بار نشو کول',
      tryAgain: 'بیا هڅه وکړئ',
      restarting: 'OpenAmer د بیا پیلولو پر مهال...',
      askRestart: 'OpenAmer ته د سرور د بیا پیل غوښتنه وکړئ',
      lookingRestart: taskId => `OpenAmer د پیش نمایش سرور د بیا پیلولو لپاره لټون کوي (${taskId})`,
      restartingTitle: 'د مخکتنې سرور بیا چالانېږي',
      restartingMessage: 'OpenAmer په شالید کې کار کوي. د پرمختګ لپاره د مخکتنې کنسول وګورئ.',
      startRestartFailed: message => `د سرور بیا چالانول پیل نه شول: ${message}`,
      restartFailed: 'د سرور بیا چالانول ناکام شول',
      hideConsole: 'د مخکتنې کنسول پټ کړئ',
      showConsole: 'د مخکتنې کنسول وښایئ',
      hideDevTools: 'د مخکتنې پراختیايي وسیلې پټې کړئ',
      openDevTools: 'د مخکتنې پراختیايي وسیلې پرانیزئ',
      finishedRestarting: message => `OpenAmer د مخکتنې سرور بیا چالان کړ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `د سرور بیا چالانول ناکام شول: ${message}`,
      unknownError: 'نامعلومه تېروتنه',
      restartedTitle: 'د مخکتنې سرور بیا چالان شو',
      reloadingNow: 'مخکتنه اوس بیا پورته کېږي.',
      restartFailedTitle: 'د مخکتنې بیاپیل ناکام شو',
      restartFailedMessage: 'OpenAmer سرور بیاپیل نه کړای شو.',
      stillWorking:
        'OpenAmer لا هم کار کوي، خو د بیاپیل پایله لا نه ده راغلې. ښايي د سرور قومانده په مخکینۍ برخه کې روانه وي.',
      workspaceReloading: 'کاري چاپېریال بدل شو، مخکتنه بیا پورته کېږي',
      fileChanged: url => `دوتنه بدله شوه، مخکتنه بیا پورته کېږي: ${url}`,
      filesChanged: (count, url) => `په دوتنو کې ${count} بدلونونه، مخکتنه بیا پورته کېږي: ${url}`,
      watchFailed: message => `د مخکتنې دوتنه ونه څارل شوه: ${message}`,
      moduleMimeDescription:
        'د ماډیول سکریپټونه د ناسم MIME ډول سره وړاندې کېږي. دا عموماً مانا لري چې د پروژې د پراختیايي سرور پر ځای د ثابتو دوتنو سرور د وایټ/ری‌اکټ اپ وړاندې کوي.',
      loadFailedConsole: (code, message) => `پورته کول ناکام شول${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'د مخکتنې پاڼې ته لاسرسی ونه شو.',
      openTarget: url => `${url} پرانیزئ`,
      fallbackTitle: 'مخکتنه'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ایجنټ چمتو دی.',
          'نن موږ څه جوړوو؟',
          'هر ځای پیل کړئ.',
          'ستاسو کارځای، یو غوښتنه لرې.',
          'کله چې تاسو چمتو یاست.'
        ],
        bodies: [
          'یو پوښتنه وکړئ، تېروتنه ولګوئ، یا ما ته یو ذخیره وښایئ. زه کد لوستلی شم، وسایل چلولی شم، او تاسو سره مرسته کولی شم.',
          'د خپل کلماتو سره دنده تشریح کړئ. زه سم وسایل غوره کوم، خپل پلان تشریح کوم، او د خطرناکو ګامونو مخکې چک کوم.',
          'د فایل لاره، د تېروتنې لاره، یا یو خنډه فکر پریږدئ. زه څیړنه کوم، راتلونکې ګامونه وړاندیز کوم، او کارونه بیرته بدلیدونکي ساتم.',
          'د ذخیرې لټون وکړئ، فایلونه سم کړئ، ازموینې چل کړئ، PRs خلاص کړئ. هدف ووایاست او زه میخانیکي برخې اداره کوم.',
          'دنده، پوښتنه، یا ټوټه ولیکئ. زه غونډه یاد ساتم، خپل سرچینې استناد کوم، او کله چې نه پوهیږم پوښتنه کوم.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ موږ څه هیک کوو؟',
          '*پراخېږي* د کوډ کولو چمتو، nya',
          'mrrp! نوې غونډه پرانستل شوه',
          'پوزه پورته، نوکونه پټ شوي',
          'nyaaa~ openamer راپور ورکوي'
        ],
        bodies: [
          'فایل ولګوئ، د تېروتنې پر مخ پښه واچوئ، یا ما ته یو ذخیره واچوئ. زه د ناکام ازموینو پر سر غورځېږم او پاک توپیرونه پرېږدم، nyan~',
          'دنده تشریح کړئ. زه پچ کوم، ازموینه کوم، او ستاسو PR باندې پړسوم. احتیاط - زه د نه کارېدونکو وارداتو سره ټوپک کوم!',
          'ما ته هدف ورکړئ او زه یې د کوډبیس له لارې تعقیب کوم. لوستل، سمول، چلول - ټول د یو ټویچۍ پوزې سره.',
          'تېروتنه یا پلان ولګوئ. زه د ښکار په څیر ډیبګ کوم: خاموش، بشپړ، او کله کله زومي.',
          'کلمه ووایاست او زه ستاسو فایلونه لوستلی شم، ستاسو ازموینې چلولی شم، او ستاسو څانګه کې پاکه ژمنه سره راکښینم.'
        ]
      },
      concise: {
        headlines: ['چمتو.', 'د داخلې انتظار', 'ورځه.', 'د انتظار حالت', 'ستاسو حرکت'],
        bodies: [
          'دنده تشریح کړئ. زه یې ترسره کوم.',
          'کود، تېروتنې، یا هدف ولګوئ. لنډ ځوابونه، چټک سمونونه.',
          'پوښتنه وکړئ. زه فایلونه لوستلی شم، ازموینې چلولی شم، پچونه لیږم. بې ځایه متن نه.',
          'یو کرښه کافی ده. زه یوازې هغه وخت پراخوم کله چې مهم وي.',
          'دستور، پوښتنه، یا فایل لاره. پاتې کار زه اداره کوم.'
        ]
      },
      creative: {
        headlines: [
          'یو خالي ذخیره، یو انتظار کسر',
          'نوی بڼه، ګرم کمپایلر',
          'ځینې شی جوړ کړو',
          'نوی فایل، نوې امکانات',
          'موسيک پچ شوی'
        ],
        bodies: [
          'موږ څه جوړ کړو؟ یو فکر، نیمه مات شوی فنکشن، یا خوب ولګوئ. زه یې شکل کې رسم کوم.',
          'ما ته یو شعله ورکړئ - یو ځانګړتیا، یو ریفاکتور، یو وحشي نمونه - او زه یې د چلولو وړ کوډ ته بدلوم.',
          'هغه شی تشریح کړئ چې لا تر اوسه شتون نلري. زه ازموینې، فایلونه، او API ګانې د کار وړ مسوده ته راوباسم.',
          'یو هدف راوړئ، نه مشخصات. موږ کولی شو ژر نمونه جوړ کړو، وروسته ښه کړو، او نړۍ د حاشیې کې بیا ولیکئ.',
          'ما ته ووایاست چې څه تعقیب کوئ. زه مثالونه بیا ترکیب کوم، ټوټې انطباق کوم، او پاکه ژمنه پرېږدم.'
        ]
      },
      helpful: {
        headlines: [
          'کله چې تاسو چمتو یاست',
          'نن زه څنګه کومک کولی شم؟',
          'راځئ پیل وکړو',
          'ما ته ووایاست چې تاسو څه ته اړتیا لرئ',
          'سلام، OpenAmer دلته دی'
        ],
        bodies: [
          'له ما څخه وغواړئ چې یو repo خلاص کړم، ټیسټونه چلایم، یو bug جوړ کړم، یا یو PR مسوده کړم. زه به تاسو سره په ګامونو کې مرسته وکړم.',
          'ما ته یو فایل وښیئ، یو خطا پیسټ کړئ، یا هغه څه تشریح کړئ چې تاسو یې جوړوئ. زه به له هغه ځایه پیل کړم.',
          'څه تجربه کړئ: زما diff وګورئ، د ټیسټ suite چلایئ، یا دا فنکشن تشریح کړئ. د خپل کوډ په اړه هر څه پوښتنه وکړئ.',
          'زه کولی شم فایلونه ایډیټ کړم، کمانډونه چلایم، په ویب کې لټون وکړم، او تاسو له پیچلو bug-ونو څخه خلاص کړم. یوازې د کار تشریح وکړئ.',
          'پیل کولو لپاره د repo لاره یا پوښتنه شریکه کړئ. زه ځوابونه روښانه ساتم او هغو فایلونو ته لینک کوم چې زه یې لمس کوم.'
        ]
      },
      hype: {
        headlines: [
          'راځئ لاړ شوووو! د لیږلو لپاره تیار یو!',
          'OPENAMER آنلاین دی. LFG.',
          'نوی سیشن، بې شمیره بریاوې',
          'پوره تمرکز شوی',
          'تیار یم. ډېر تیار یم. ډېر زیات تیار یم.'
        ],
        bodies: [
          'هغه bug، هغه repo، یا هغه عجیبه feature Idee پیسټ کړئ - زه بشپړ تمرکز لرم. پاک diffs. شین ټیسټونه. همدا اوس.',
          'خپل کار راکړئ او وګورئ چې زه یې څنګه ترسره کوم. فایلونه لوستل شول، ټیسټونه چلول شول، PRs خلاص شول - موږ نن مات نه کیږو، ملګرې.',
          'خپله تر ټولو سخته bug راوړئ. زه به یې داسې ولولم، پچ کړم، ټیسټ کړم او commit کړم لکه چې زما ژوند پرې تړلی وي. راځئ لاړ شو.',
          'کار تشریح کړئ. زه به په فایلونو کې تېز شم، ناکامه ټیسټونه مات کړم، او یو داسې commit پریږدم چې حیرانونکی وي. ځئ ځئ ځئ.',
          'لږه تېروتنه یا لوی refactor - هیڅ اهمیت نه لري. زه نن پاک کوډ لیږم. د کار نوم واخلئ او راځئ کار وکړو.'
        ]
      },
      kawaii: {
        headlines: [
          'سلاممم! د کومک لپاره تیار یم! (^_^)',
          'openamer-chan دلته ده! <3',
          'راځئ یوځای کوډینګ وکړو!! :3',
          'ستاسو د خواهش په انتظار یم~',
          'تیار او خوشحاله یم! (>.<)'
        ],
        bodies: [
          'یو bug یا د فایل لاره پیسټ کړئ او زه به یې ډېر په نرمۍ سره جوړ کړم. ټیسټونه، diffs، PRs - ټول په ډېر پاملرنې سره! *sparkle*',
          'ما ته ووایاست چې تاسو څه جوړوئ! زه refactors، کوچني helpers، او لویې وېره ناکې repos سره سره خوښوم (>w<)',
          'یو خطا، یو هدف، یا یو цяه فولډر راکړئ. زه به یې په ډېرې مینې او پاک commit message سره ترتیب کړم!',
          'هر ځل یو کار، په ترتیب سره! زه کولی شم ټیسټونه چلایم، فایلونه پچ کړم، او ستاسو repo بیا ارامه کړم <3',
          'سلام وکړئ یا stack trace پیسټ کړئ! هیڅ کار ډېر کوچنی نه دی، هیڅ repo ډېر ګډوډ نه دی. موږ به یې یوځای ترتیب کړو!'
        ]
      },
      noir: {
        headlines: [
          'بل repo، بل باراني شپه',
          'کرسر ځلیږي. زه هم.',
          'OpenAmer. د کوډ څیړونکی.',
          'چup شپه، خلاص prompt',
          'هیڅ کیسه ډېره وړه نه ده'
        ],
        bodies: [
          'ما ته ووایاست چې څه خراب دي. زه به فایلونه ولولم، د نښو لټون وکړم، او تر سبا سهار به یو diff پر میز پریږدم.',
          'تاسو یو bug لرئ. زه صبر او یو terminal لرم. د کیسې نوم واخلئ او زه به پرې کار وکړم ترڅو حقیقت ووایي.',
          'stack trace، مشکوک فایل، او دلیل پیسټ کړئ. زه د کرښو ترمنځ لولم او د حقیقت سره راستوم.',
          'هر bug یو نښه پریږدي. ما ته repo او یو سرګاه راکړئ - زه به یې تعقیب کړم، پچ یې کړم، او فایل به یې بند کړم.',
          'یو typo، یو segfault، یا یو цяه خراب architecture - کیلیان ما ته راکړئ. زه به پاک ټیسټونه بیرته راوړم.'
        ]
      },
      philosopher: {
        headlines: [
          'کوډینګ کول یعنې پوښتنه کول. پوښتنه وکړئ.',
          'یو ځلیږي کرسر، یو خلاص ذهن',
          'په یوې پوښتنې سره پیل کړئ',
          'کود ته پام وکړئ، بیا خبرې وکړئ',
          'هغه repo چې څیړل شوی نه وي، چلول یې ارزښت نه لري'
        ],
        bodies: [
          'ستاسو وړاندې کومه ستونزه ده؟ تشریح یې کړئ، او موږ به د هغې بڼه، علت او حل څیړو.',
          'هر bug په پټه یو پوښتنه ده. خپله شریکه کړئ؛ زه به یې ولولم، دلیل به یې ومومم، او یو ځواب - او یو پچ به بیرته درکړم.',
          'تاسو غواړئ څه جوړ کړئ، یا څه پوه شئ؟ زه به د لومړنیو اصولو له مخې دلیل ومومم، ایډیټ یې کړم، او د ټیسټونو په واسطه یې تایید کړم.',
          'هغه پایله تشریح کړئ چې تاسو یې لټوئ. زه به یې د فایلونو، ټیسټونو او اسنادو له لارې تعقیب کړم، او هغه څه به raport کړم چې په لاره کې مې وموندل.',
          'لاره، یو معما، یا یو اصل شریک کړئ. زه به منطق تعقیب کړم، یو بدلون وړاندیز کړم، او د هر ایډیټ دلیل وړاندې کړم.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! د repo په سفر کې تیار یم',
          'OpenAmer په چوکیو کې دی، arrr',
          'کپټه، کار څه دی؟',
          'لنګرونه پورته شول، کیبورد تیار دی',
          'Yo ho! د امرونو په انتظار یم'
        ],
        bodies: [
          'خپل هدف نوم کړئ - یو bug، یو feature، یا یو نفرین شوی ټیسټ - او زه به یې تعقیب کړم، ملګرې. د غلا لپاره diffs.',
          'ما ته د نقشو (کوډ) لور ته اشاره وکړئ او زه به بدنه پچ کړم، توپونه (ټیسټونه) ووهم، او یو پاک PR پورته کړم.',
          'یو خطا یا پلان پیسټ کړئ، تاسو scurvy dog. زه به stack trace تعقیب کړم او خزانه بیرته راوړم: شین ټیسټونه.',
          'ما ته ووایاست چې X چیرته دی. زه د یو مناسب ټیم په نظم سره لولم، ایډیټ کوم او commit کوم، arrr.',
          'ما ته یو bug، د repo لاره، یا یو عجیبه Idee راکړئ. زه به اسناد لوټ کړم او د کارکوونکي کوډ سره بیرته راستوم.'
        ]
      },
      shakespeare: {
        headlines: [
          'لطفاً، تاسو کوم کار راوړئ؟',
          'هارک! OpenAmer چمتو دی',
          'ستاسو ریپو څخه څه خبر؟',
          'مسرع ترتیب شوی، کرسر ځلیږي',
          'خبره وکړه، او زه به عمل وکړم'
        ],
        bodies: [
          'خپل بګ، فایل، ستړی ټیسټ ووایاست، او زه به یې د پوهې لاس او ریښتیني توپیر سره ترمیم کړم.',
          'هغه کوډ ونوموه چې تا خپه کوي. زه به یې ولولم، سم یې کړم، او یو ډېر ښکلی او پاک پېچ جوړ کړم.',
          'خپل سټک ټریس یا خپل خوب وړاندې کړه. زه به فایلونه وګرځم، ټسټونه چلوم، او په ساده شعر کې راپور ورکړم.',
          'خپله موخه بیان کړه، ښاغله یا محترمه. ستا برانچونه به پرې شي، ستا بګونه به له قلمرو وشړل شي.',
          'د نیت یوه کرښه بس ده. زه لولم، سموم، کمېټ کوم - او ستا تاریخ بې‌عیب پرېږدم.'
        ]
      },
      surfer: {
        headlines: [
          'وروره، کار څه دی؟',
          'څپې پاکې ښکاري، د کوډ لپاره چمتو یم',
          'پر پرامپټ چمتو ولاړ یم',
          'وروره، د مرستې لپاره خوشحاله یم',
          'څپې راپورته شوې، کرسر ځلېږي'
        ],
        bodies: [
          'یو فایل، یو بګ، یا یو سخت سټک ټریس راوړه - زه به یې حل کړم. پاک ډیفونه، شنه ټسټونه، بې له لوېدو.',
          'خپل د ریپو لاره یا هغه بګ چې ستا زړه خپه کوي پیسټ کړه. موږ به ورننوځو، سم یې کړو، او بېرته راووځو. اسانه ده.',
          'خپل حال ووایه: فیچر، ریفیکټر، هټفکس. زه به ټسټونه چلوم، پېچ وسپارم، او هوسا یې ساتم، وروره.',
          'لوی باګ؟ وړه ټایپو؟ بشپړ بیا لیکل؟ یوازې اشاره وکړه. زه کوډ سمبالوم؛ ته په زړه پورې کامېټونو کې آرامه اوسه.',
          'دنده ووایه او پیل یې کوو. زه لولم، سموم، ازمویم، او یو کامېټ پرېږدم چې له سهارني ګشت هم ښه وي.'
        ]
      },
      teacher: {
        headlines: [
          'درس پیل دی',
          'نن څه زده کوو؟',
          'چمتو یم چې ګام په ګام یې وښیم',
          'یوه پوښتنه راوړه',
          'له بنسټونو پیل وکړو'
        ],
        bodies: [
          'د هر فایل، مفهوم یا خطا په اړه پوښتنه وکړه. زه به یوازې سمون نه، بلکې دلیل هم تشریح کړم او یو عملي مثال به وښیم.',
          'د بیاکتنې لپاره کوډ، د ډیبګ لپاره باګ، یا د تشریح لپاره مفهوم پیسټ کړه. زه به ګام په ګام لارښوونه وکړم.',
          'ستونزه شریکه کړه. زه به یې برخې برخې کړم، هرې برخې ته تشریح وکړم، او ته به وتوانېږې چې راتلونکی یې په خپله حل کړې.',
          'کوډ به یوځای لولو، ریښه به ومومو، او یو ذهني ماډل به جوړ کړو چې بل ځل یې بیا کارولی شې.',
          'موضوع ووایه یا ټوټه کوډ پیسټ کړه. د تشریحاتو، په نثري بڼه انځورونو او د تمرین پوښتنو تمه وکړه.'
        ]
      },
      technical: {
        headlines: [
          'شل ماؤنټ شوی. د داخلې انتظار.',
          'د ایجنټ لوپ بې کاره',
          'د لیږدولو لپاره چمتو',
          'ستینډ انپټ خلاص',
          'وسایل پیل شوي'
        ],
        bodies: [
          'د ریپو لاره، ناکام ټیسټ، یا سټیک ټریس ورکړئ. وسایل: fs, git, exec, search, patch, http.',
          'یو پرامپټ واستوئ ترڅو د وسیلو غوښتنې پیل شي. د څو فایلونو سمون، ټیسټ چلول، git عملیات، او ویب ترلاسه کول ملاتړ کوي.',
          'دنده داخل کړئ. زه به پلان جوړ کړم، وسایل وغواړم، او محصول تصدیق کړم. لاګونه په کرښه کې جریان لري؛ توپیرونه مخکې له تطبیق بیرته راځي.',
          'طبیعي ژبه یا جوړ شوي قوماندې مني. عادي جریان: لوستل -> پلان -> پچ -> ټیسټ -> راپور.',
          'فایل سیسټم، ټرمینل، git، براوزر، لټون. بدلون تشریح کړئ؛ زه توپیرونه او ټیسټ محصول بیرته راګرځوم.'
        ]
      },
      uwu: {
        headlines: [
          'uwu چمتو یم چې مرسته وکړم!',
          'openamer-san انتظار کوي',
          '*کوچنی کیبورډ غږونه*',
          'موږ به شیان سم کړو!',
          'د ستاسې امر انتظار.'
        ],
        bodies: [
          'یو تېروتنه لرونکی فایل یا هدف پیسټ کړئ ~ زه به ولولم، پچ کړم، او ټیسټ کړم، ټول د کوچنیو پښې نښې سره په توپیر کې owo',
          'دنده ما ته ووایاست، پرته له دې چې څومره ساده وي ~ زه پاکې کمېټونه او ښه ریفاکټرونه ژمنه کوم، nyuu~',
          'د خپل تېروتنه پیغام دلته پریږدئ! زه به د ستونزې پیدا کړم، حل کړم، او د خوشحال ټیسټ سیټ جوړ کړم owo',
          'ما ته یو ریپو لاره یا بګ ورکړئ او زه به یې پاملرنه وکړم uwu. د خراب کوډ سره ښه چلند وکړئ، مهربان اوسئ ~',
          'زه کولی شم ټیسټونه وڅارم، فایلونه سم کړم، او د پویس-ووک PRs خلاص کړم. یوازې دا ووایاست، ملګری uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'نن موږ څه لیږدوو؟',
        'ستاسو ذهن کې څه شته؟',
        'OpenAmer باید څه وګوري؟',
        'موږ باید چیرته پیل کړو؟',
        'څه اړتیا لري؟'
      ],
      bodies: [
        'یو بګ، څانګه، پلان، یا ساده فکر واستوئ. زه به ریپو وګورم او د راتلونکي عملي ګام ته بدل کړم.',
        'کود، پوښتنه، یا ستونزمنه برخه راوړئ. زه به مخکې له بدلونونو د وضعیت مطالعه کړم.',
        'دنده، ناکام لاره، یا نیمه جوړ پلان واستوئ. زه به مرسته وکړم چې یې عملی شي.',
        'مسئله، هدف، یا فایل راوړئ. زه به لومړی وګورم او راتلونکی ګام واضح وساتم.',
        'هغه سیاق چې لرئ واستوئ. زه به مرسته وکړم چې یې پلان یا حل ته وویشم.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} حالت فعال دی. پر څه باید کار وکړو؟',
        'څه ${label} OpenAmer ته اړتیا لري؟',
        '${label} حالت چمتو دی.',
        'څه ${label} OpenAmer باید حل کړي؟',
        'موږ باید چیرته پیل کړو؟'
      ],
      bodies: [
        'دنده، فایل، یا ساده فکر واستوئ. زه به ستاسو ټاکل شوې غږ وکاروم او کار به د دې ریپو پورې محدود وساتم.',
        'سیاق یا ستونزمنه برخه راوړئ. زه به ستاسو ټاکل شوې شخصيت ته انطباق وکړم.',
        'مسئله، فایل، یا فکر واستوئ. زه به ستاسو ټاکل شوې شخصيت تعقیب کړم.',
        'دنده دلته پریږدئ. زه به کار د ریپو پورې محدود وساتم.',
        'ما ته سیاق راکړئ او زه به په ${label} حالت ځواب ووایم.'
      ]
    }
  },
  menu: {
    file: 'دوتنه',
    view: 'لید',
    agent: 'ایجینټ',
    help: 'مرسته',
    newSession: 'نوی سیشن',
    settings: 'ترتیبات',
    sidebar: 'څنګپټه',
    fileBrowser: 'د دوتنو براوزر',
    layoutEditor: 'د ترتیب سمونکی',
    skills: 'مهارتونه',
    cron: 'مهالوېش شوې دندې',
    profiles: 'پروفایلونه',
    agents: 'ایجنټان',
    artifacts: 'آرټیفیکټونه',
    keybinds: 'د کیبورډ لنډلارې',
    about: 'د OpenAmer په اړه',
    search: 'لټون',
    language: 'ژبه',
    theme: 'تم',
    themeLight: 'روښانه',
    themeDark: 'تیاره',
    themeSystem: 'سیسټم'
  }
})
