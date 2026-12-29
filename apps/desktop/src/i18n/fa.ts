import { defineLocale } from './define-locale'
import { FIELD_DESCRIPTIONS, FIELD_LABELS } from './field-copy/fa'

// fa — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const fa = defineLocale({
  common: {
    apply: 'اعمال',
    back: 'بازگشت',
    save: 'ذخیره',
    saving: 'در حال ذخیره…',
    cancel: 'لغو',
    change: 'تغییر',
    choose: 'انتخاب',
    clear: 'پاک کردن',
    close: 'بستن',
    collapse: 'جمع کردن',
    confirm: 'تأیید',
    connect: 'اتصال',
    connecting: 'در حال اتصال',
    continue: 'ادامه',
    copied: 'کپی شد',
    copy: 'کپی',
    copyFailed: 'کپی ناموفق بود',
    delete: 'حذف',
    docs: 'مستندات',
    done: 'انجام شد',
    error: 'خطا',
    expand: 'باز کردن',
    failed: 'ناموفق',
    formatJson: 'قالب‌بندی JSON',
    free: 'رایگان',
    loading: 'در حال بارگذاری…',
    notSet: 'تنظیم نشده',
    refresh: 'بازآوری',
    remove: 'حذف',
    replace: 'جایگزینی',
    retry: 'تلاش دوباره',
    run: 'اجرا',
    send: 'ارسال',
    set: 'تنظیم',
    skip: 'رد کردن',
    update: 'به‌روزرسانی',
    tryHint: term => `«${term}» را امتحان کنید`,
    on: 'روشن',
    off: 'خاموش'
  },
  fileMenu: {
    revealFinder: 'نمایش در Finder',
    revealExplorer: 'نمایش در File Explorer',
    revealFileManager: 'باز کردن پوشه دربرگیرنده',
    revealInSidebar: 'نمایش در درخت فایل',
    copyPath: 'کپی مسیر',
    copyRelativePath: 'کپی مسیر نسبی',
    rename: 'تغییر نام…',
    delete: 'حذف',
    renameTitle: 'تغییر نام',
    renameLabel: 'نام جدید',
    deleteTitle: name => `${name} حذف شود؟`,
    deleteBody: 'به سطل زباله منتقل می‌شود — می‌توانید از آنجا بازیابی کنید.',
    pathCopied: 'مسیر کپی شد'
  },
  boot: {
    ready: 'OpenAmer Desktop آماده است',
    desktopBootFailedWithMessage: message => `راه‌اندازی دسکتاپ ناموفق بود: ${message}`,
    steps: {
      connectingGateway: 'اتصال به گیت‌وی دسکتاپ',
      loadingSettings: 'بارگذاری تنظیمات OpenAmer',
      loadingSessions: 'بارگذاری نشست‌های اخیر',
      startingDesktopConnection: 'شروع اتصال دسکتاپ',
      startingOpenAmerDesktop: 'راه‌اندازی OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'فرآیند پس‌زمینه OpenAmer خاتمه یافت.',
      backgroundExitedDuringStartup: 'فرآیند پس‌زمینه OpenAmer هنگام راه‌اندازی خاتمه یافت.',
      backendStopped: 'بک‌اند متوقف شد',
      desktopBootFailed: 'راه‌اندازی دسکتاپ ناموفق بود',
      gatewayConnectionLost: 'اتصال به گیت‌وی قطع شد',
      gatewaySignInRequired: 'ورود به گیت‌وی لازم است',
      ipcBridgeUnavailable: 'پل IPC دسکتاپ در دسترس نیست.'
    },
    failure: {
      title: 'OpenAmer راه‌اندازی نشد',
      description:
        'گیت‌وی پس‌زمینه بالا نیامد. یکی از مراحل بازیابی زیر را امتحان کنید. هیچ‌چیز اینجا چت‌ها یا تنظیمات شما را حذف نمی‌کند.',
      remoteTitle: 'ورود به گیت‌وی راه‌دور لازم است',
      remoteDescription:
        'نشست گیت‌وی راه‌دور شما منقضی شده است. برای اتصال مجدد دوباره وارد شوید. هیچ‌چیز اینجا چت‌ها یا تنظیمات شما را حذف نمی‌کند.',
      retry: 'تلاش دوباره',
      repairInstall: 'ترمیم نصب',
      useLocalGateway: 'استفاده از گیت‌وی محلی',
      gatewaySettings: 'تنظیمات گیت‌وی',
      back: 'بازگشت',
      openLogs: 'باز کردن گزارش‌ها',
      repairHint: 'ترمیم نصب‌کننده را دوباره اجرا می‌کند و در یک ماشین تازه ممکن است چند دقیقه طول بکشد.',
      remoteSignInHint: signInLabel =>
        `از نشست ذخیره‌شده مرورگر راه‌دور خارج می‌شود، سپس ${signInLabel} را باز می‌کند. برای بازگشت به بک‌اند داخلی از «استفاده از گیت‌وی محلی» استفاده کنید.`,
      signOutAndSignIn: 'خروج و ورود',
      remoteFailureHint: 'URL و ورود را در تنظیمات گیت‌وی بررسی کنید یا به گیت‌وی محلی سوئیچ کنید.',
      hideRecentLogs: 'پنهان کردن گزارش‌های اخیر',
      showRecentLogs: 'نمایش گزارش‌های اخیر',
      signedInTitle: 'وارد شدید',
      signedInMessage: 'اتصال مجدد به گیت‌وی راه‌دور…',
      signInIncompleteTitle: 'ورود ناقص',
      signInIncompleteMessage: 'پنجره ورود پیش از پایان احراز هویت بسته شد.',
      signInFailed: 'ورود ناموفق بود',
      signInToRemoteGateway: 'ورود به گیت‌وی راه‌دور',
      signInWithProvider: provider => `ورود با ${provider}`,
      identityProvider: 'ارائه‌دهنده هویت شما'
    }
  },
  notifications: {
    region: 'اعلان‌ها',
    hide: 'پنهان',
    show: 'نمایش',
    more: count => `${count} بیشتر ${count === 1 ? 'اعلان' : 'اعلان‌ها'}`,
    clearAll: 'پاک کردن همه',
    dismiss: 'رد کردن اعلان',
    details: 'جزئیات',
    copyDetail: 'کپی جزئیات',
    copyDetailFailed: 'کپی جزئیات اعلان ممکن نشد',
    backendOutOfDateTitle: 'بک‌اند قدیمی است',
    backendOutOfDateMessage:
      'بک‌اند OpenAmer شما قدیمی‌تر از این بیلد دسکتاپ است و ممکن است درست کار نکند. برای هم‌راستایی به‌روزرسانی کنید.',
    installMethodUnsupportedTitle: 'روش نصب پشتیبانی‌نشده',
    updateOpenAmer: 'به‌روزرسانی OpenAmer',
    updateReadyTitle: 'به‌روزرسانی آماده است',
    updateReadyMessage: count => `${count} تغییر جدید ${count === 1 ? 'تغییر' : 'تغییرها'} موجود است.`,
    seeWhatsNew: 'دیدن تازه‌ها',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT به ELEVENLABS_API_KEY نیاز دارد.',
      elevenLabsRejectedKey: 'ElevenLabs کلید API را رد کرد (401).',
      gatewayAuthFailed: 'احراز هویت گیت‌وی ناموفق بود — API_SERVER_KEY خود را بررسی کنید.',
      methodNotAllowed:
        'بک‌اند دسکتاپ آن درخواست را رد کرد (405 Method Not Allowed). راه‌اندازی مجدد OpenAmer Desktop را امتحان کنید.',
      microphonePermission: 'اجازه میکروفون رد شد.',
      openaiRejectedApiKey: 'OpenAI کلید API را رد کرد.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI کلید API را رد کرد (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS به VOICE_TOOLS_OPENAI_KEY یا OPENAI_API_KEY نیاز دارد.'
    },
    voice: {
      configureSpeechToText: 'برای استفاده از حالت صوتی، گفتار به متن را پیکربندی کنید.',
      couldNotStartSession: 'نشست صوتی شروع نشد',
      microphoneAccessDenied: 'دسترسی به میکروفون رد شد.',
      microphoneConstraintsUnsupported: 'محدودیت‌های میکروفون در این دستگاه پشتیبانی نمی‌شود.',
      microphoneFailed: 'میکروفون ناموفق بود',
      microphoneInUse: 'میکروفون در حال استفاده توسط برنامه دیگری است.',
      microphonePermissionDenied: 'اجازه میکروفون رد شد.',
      microphoneStartFailed: 'ضبط میکروفون شروع نشد.',
      microphoneUnsupported: 'این محیط از ضبط میکروفون پشتیبانی نمی‌کند.',
      noMicrophone: 'میکروفونی پیدا نشد.',
      noSpeechDetected: 'گفتاری تشخیص داده نشد',
      playbackFailed: 'پخش صدا ناموفق بود',
      recordingFailed: 'ضبط صدا ناموفق بود',
      transcriptionFailed: 'رونویسی صدا ناموفق بود',
      transcriptionUnavailable: 'رونویسی صدا هنوز در دسترس نیست.',
      tryRecordingAgain: 'ضبط را دوباره امتحان کنید.',
      unavailable: 'صدا در دسترس نیست'
    },
    native: {
      approvalTitle: 'نیاز به تأیید',
      approveAction: 'تأیید',
      rejectAction: 'رد',
      inputTitle: 'ورودی لازم است',
      inputBody: 'OpenAmer در انتظار پاسخ شماست.',
      turnDoneTitle: 'OpenAmer تمام شد',
      turnDoneBody: 'پاسخ آماده است.',
      turnErrorTitle: 'نوبت ناموفق بود',
      backgroundDoneTitle: 'کار پس‌زمینه تمام شد',
      backgroundFailedTitle: 'کار پس‌زمینه ناموفق بود',
      creditsTitle: 'اعتبارها'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `رندر نرم‌افزاری فعال است — نمایشگر راه دور شناسایی شد (${reason}). شتاب GPU برای جلوگیری از سوسو زدن غیرفعال است.`
  },
  billingBlock: {
    titleOpenamer: 'اعتبار OpenAmer تمام شد',
    titleProvider: provider => `اعتبار تمام شد — ${provider}`,
    fallbackMessage: 'اعتبار حساب شما تمام شده است. برای ادامه اعتبار اضافه کنید.',
    openBilling: 'باز کردن صورتحساب',
    addCredits: 'افزودن اعتبار',
    dismiss: 'رد کردن'
  },
  titlebar: {
    hideSidebar: 'پنهان کردن نوار کناری',
    showSidebar: 'نمایش نوار کناری',
    search: 'جست‌وجو',
    searchTitle: 'جست‌وجوی نشست‌ها، نماها و کنش‌ها',
    swapSidebarSides: 'جابه‌جایی سمت نوار کناری',
    swapSidebarSidesTitle: 'جابه‌جایی سمت نشست‌ها و مرورگر فایل',
    hideRightSidebar: 'پنهان کردن نوار کناری راست',
    showRightSidebar: 'نمایش نوار کناری راست',
    muteHaptics: 'بی‌صدا کردن لرزش',
    unmuteHaptics: 'روشن کردن لرزش',
    openSettings: 'باز کردن تنظیمات',
    openStarmap: 'باز کردن نگاشت حافظه',
    openKeybinds: 'کلیدهای میان‌بر',
    layoutEditor: 'ویرایشگر چیدمان',
    layoutEditorTitle: 'ویرایشگر چیدمان — Cmd/Ctrl+کلیک چیدمان را بازنشانی می‌کند',
    minimize: 'کوچک‌کردن',
    maximize: 'بزرگ‌کردن',
    closeWindow: 'بستن'
  },
  keybinds: {
    title: 'میانبرهای صفحه‌کلید',
    subtitle: open => `برای تغییر میانبر روی آن کلیک کنید · ${open} این پنل را دوباره باز می‌کند.`,
    search: 'جستجوی میانبرها…',
    rebind: 'تغییر میانبر',
    reset: 'بازنشانی به پیش‌فرض',
    resetAll: 'بازنشانی همه',
    pressKey: 'کلیدی را فشار دهید…',
    set: 'تنظیم شد',
    conflictWith: label => `همچنین به “${label}” اختصاص یافته است`,
    categories: {
      composer: 'ورودی پیام',
      profiles: 'پروفایل‌ها',
      session: 'نشست',
      navigation: 'ناوبری',
      view: 'نمایش'
    },
    actions: {
      'keybinds.openPanel': 'باز کردن میانبرهای صفحه‌کلید',
      'nav.commandPalette': 'باز کردن پالت فرمان',
      'nav.commandCenter': 'باز کردن مرکز فرمان',
      'nav.settings': 'باز کردن تنظیمات',
      'nav.profiles': 'باز کردن پروفایل‌ها',
      'nav.skills': 'باز کردن مهارت‌ها',
      'nav.messaging': 'باز کردن پیام‌رسانی',
      'nav.artifacts': 'باز کردن مصنوعات',
      'nav.cron': 'باز کردن کارهای زمان‌بندی‌شده',
      'nav.agents': 'باز کردن عامل‌ها',
      'session.new': 'نشست جدید',
      'session.newTab': 'زبانه نشست جدید',
      'session.newWindow': 'پنجره جدید',
      'session.next': 'نشست بعدی',
      'session.prev': 'نشست قبلی',
      'session.slot.1': 'رفتن به نشست اخیر ۱',
      'session.slot.2': 'رفتن به نشست اخیر ۲',
      'session.slot.3': 'رفتن به نشست اخیر ۳',
      'session.slot.4': 'رفتن به نشست اخیر ۴',
      'session.slot.5': 'رفتن به نشست اخیر ۵',
      'session.slot.6': 'رفتن به نشست اخیر ۶',
      'session.slot.7': 'رفتن به نشست اخیر ۷',
      'session.slot.8': 'رفتن به نشست اخیر ۸',
      'session.slot.9': 'رفتن به نشست اخیر ۹',
      'session.focusSearch': 'جستجوی نشست‌ها',
      'session.togglePin': 'سنجاق / برداشتن سنجاق نشست فعلی',
      'workspace.newWorktree': 'درخت کاری جدید',
      'composer.focus': 'تمرکز روی کادر نوشتن',
      'composer.modelPicker': 'باز کردن انتخاب‌گر مدل',
      'composer.voice': 'شروع / توقف گفتگوی صوتی',
      'view.toggleSidebar': 'نمایش/پنهان‌کردن نوار کناری نشست‌ها',
      'view.toggleRightSidebar': 'نمایش/پنهان‌کردن مرورگر فایل',
      'view.toggleReview': 'نمایش/پنهان‌کردن پنل بررسی',
      'view.showFiles': 'نمایش مرورگر فایل',
      'view.showTerminal': 'تغییر وضعیت ترمینال',
      'view.newTerminal': 'ترمینال جدید',
      'view.nextTerminal': 'ترمینال بعدی',
      'view.prevTerminal': 'ترمینال قبلی',
      'view.closeTerminal': 'بستن ترمینال',
      'view.terminalSelection': 'ارسال انتخاب ترمینال به کامپوزر',
      'view.closeTab': 'بستن تب',
      'view.reopenTab': 'بازگشایی تب بسته‌شده',
      'view.flipPanes': 'جابه‌جایی سمت نوار کناری',
      'appearance.toggleMode': 'تغییر حالت روشن / تاریک',
      'profile.default': 'رفتن به پروفایل پیش‌فرض',
      'profile.switch.1': 'رفتن به پروفایل ۱',
      'profile.switch.2': 'رفتن به پروفایل ۲',
      'profile.switch.3': 'رفتن به پروفایل ۳',
      'profile.switch.4': 'رفتن به پروفایل ۴',
      'profile.switch.5': 'رفتن به پروفایل ۵',
      'profile.switch.6': 'رفتن به پروفایل ۶',
      'profile.switch.7': 'رفتن به پروفایل ۷',
      'profile.switch.8': 'رفتن به پروفایل ۸',
      'profile.switch.9': 'رفتن به پروفایل ۹',
      'profile.switch.10': 'رفتن به پروفایل ۱۰',
      'profile.switch.11': 'رفتن به پروفایل ۱۱',
      'profile.switch.12': 'رفتن به پروفایل ۱۲',
      'profile.switch.13': 'رفتن به پروفایل ۱۳',
      'profile.switch.14': 'رفتن به پروفایل 14',
      'profile.switch.15': 'رفتن به پروفایل 15',
      'profile.switch.16': 'رفتن به پروفایل 16',
      'profile.switch.17': 'رفتن به پروفایل 17',
      'profile.switch.18': 'رفتن به پروفایل 18',
      'profile.next': 'پروفایل بعدی',
      'profile.prev': 'پروفایل قبلی',
      'profile.toggleAll': 'تغییر نمایش همه پروفایل‌ها',
      'profile.create': 'ایجاد پروفایل',
      'composer.send': 'ارسال پیام',
      'composer.newline': 'درج خط جدید',
      'composer.steer': 'هدایت نوبت در حال اجرا',
      'composer.queue': 'صف‌کردن پیام',
      'composer.sendQueued': 'ارسال نوبت صف‌شده بعدی',
      'composer.mention': 'ارجاع به فایل‌ها، پوشه‌ها، URLs',
      'composer.slash': 'پالت دستورات اسلش',
      'composer.help': 'راهنمای سریع',
      'composer.history': 'چرخش پاپ‌اور / تاریخچه',
      'composer.cancel': 'بستن پاپ‌اور · لغو اجرا'
    }
  },
  language: {
    label: 'زبان',
    description: 'زبان رابط دسکتاپ را انتخاب کنید.',
    saving: 'در حال ذخیره زبان…',
    saveError: 'به‌روزرسانی زبان ناموفق بود',
    switchTo: 'تغییر زبان',
    searchPlaceholder: 'جست‌وجوی زبان‌ها…',
    noResults: 'زبانی پیدا نشد'
  },
  settings: {
    closeSettings: 'بستن تنظیمات',
    exportConfig: 'برون‌بری پیکربندی',
    importConfig: 'درون‌بری پیکربندی',
    resetToDefaults: 'بازنشانی به پیش‌فرض‌ها',
    resetConfirm: 'همه تنظیمات به پیش‌فرض‌های OpenAmer بازنشانی شود؟',
    exportFailed: 'برون‌بری ناموفق بود',
    resetFailed: 'بازنشانی ناموفق بود',
    nav: {
      providers: 'ارائه‌دهندگان',
      providerAccounts: 'حساب‌ها',
      providerApiKeys: 'کلیدهای API',
      providerCustomEndpoints: 'نقاط پایانی سفارشی',
      gateway: 'درگاه',
      apiKeys: 'ابزارها و کلیدها',
      keybinds: 'کلیدهای میان‌بر',
      keysTools: 'ابزارها',
      keysSettings: 'تنظیمات',
      mcp: 'MCP',
      archivedChats: 'گفتگوهای بایگانی‌شده',
      about: 'درباره',
      billing: 'صورتحساب',
      notifications: 'اعلان‌ها',
      plugins: 'افزونه‌ها',
      groups: {
        chat: 'گفتگو و پاسخ‌ها',
        connect: 'دسترسی و کلیدها',
        behavior: 'رفتار',
        surface: 'رابط کاربری',
        system: 'سیستم'
      },
      appearanceViews: {
        display: 'نمایش',
        language: 'زبان',
        pet: 'همراه',
        theme: 'پوسته'
      },
      modelViews: {
        main: 'مدل اصلی',
        fallback: 'مدل‌های جایگزین',
        auxiliary: 'مدل‌های کمکی',
        subagents: 'زیرعامل‌ها',
        moa: 'ترکیب عامل‌ها'
      }
    },
    plugins: {
      title: 'افزونه‌های دسکتاپ',
      blurb:
        'افزونه‌های رابط کاربری که در این برنامه بارگذاری می‌شوند — همراه با بیلد ارائه می‌شوند یا در پوشه desktop-plugins قرار می‌گیرند (از جمله افزونه‌هایی که OpenAmer می‌نویسد). غیرفعال‌کردن، افزونه را به‌صورت زنده از حافظه خارج می‌کند و پس از راه‌اندازی مجدد هم باقی می‌ماند.',
      count: n => `${n} نصب‌شده`,
      openFolder: 'باز کردن پوشه افزونه‌ها',
      rescan: 'اسکن مجدد',
      reveal: 'نمایش در مدیر فایل',
      enable: 'فعال‌سازی',
      disable: 'غیرفعال‌سازی',
      failed: 'ناموفق',
      empty: 'هنوز هیچ افزونهٔ دسکتاپی نصب نشده است.',
      kinds: {
        bundled: 'همراه',
        disk: 'روی دیسک',
        runtime: 'زمان اجرا'
      },
      manage: 'مدیریت پلاگین‌های ایجنت'
    },
    notifications: {
      title: 'اعلان‌ها',
      intro:
        'اعلان‌های بومی دسکتاپ، جدا از نان‌تست‌های داخل برنامه. این‌ها مربوط به همان دستگاه‌اند — هر رایانه تنظیمات خودش را نگه می‌دارد.',
      enableAll: 'فعال‌سازی اعلان‌ها',
      enableAllDesc: 'کلید اصلی. برای خاموش کردن همهٔ اعلان‌های زیر، این را غیرفعال کنید.',
      focusedHint: 'هشدارهای تکمیل فقط وقتی فعال می‌شوند که OpenAmer در پس‌زمینه باشد.',
      kinds: {
        approval: {
          label: 'نیاز به تأیید',
          description: 'یک فرمان منتظر است تا آن را تأیید یا رد کنید.'
        },
        input: {
          label: 'نیاز به ورودی',
          description: 'OpenAmer سؤالی پرسیده یا به رمز عبور یا کلید محرمانه نیاز دارد.'
        },
        turnDone: {
          label: 'پاسخ آماده است',
          description: 'یک نوبت در زمانی که OpenAmer در پس‌زمینه بود، به پایان رسید.'
        },
        turnError: {
          label: 'نوبت ناموفق بود',
          description: 'یک نوبت با خطا پایان یافت.'
        },
        backgroundDone: {
          label: 'وظیفهٔ پس‌زمینه تمام شد',
          description: 'یک فرمان ترمینال که در پس‌زمینه اجرا شده بود کامل شد.'
        },
        credits: {
          label: 'هشدارهای اعتبار',
          description: 'دسترسی اعتبار متوقف یا بازیابی شده است.'
        }
      },
      test: 'ارسال اعلان آزمایشی',
      testTitle: 'OpenAmer',
      testBody: 'اعلان‌ها کار می‌کنند.',
      testSent: 'آزمایش ارسال شد. اگر چیزی نمایش داده نشد، مجوزهای اعلان سیستم‌عامل و تمرکز/مزاحم نشوید را بررسی کنید.',
      testUnsupported: 'این سیستم از اعلان‌های بومی پشتیبانی نمی‌کند.',
      completionSoundTitle: 'صدای تکمیل',
      completionSoundDesc: 'هنگام پایان نوبت عامل پخش می‌شود. یک پیش‌تنظیم انتخاب کنید و همین‌جا پیش‌نمایش بگیرید.',
      completionSoundPreview: 'پیش‌نمایش'
    },
    sections: {
      model: 'مدل',
      chat: 'گفتگو',
      appearance: 'ظاهر',
      workspace: 'فضای کاری',
      safety: 'ایمنی',
      memory: 'حافظه و زمینه',
      voice: 'صدا',
      advanced: 'پیشرفته'
    },
    searchPlaceholder: {
      about: 'درباره OpenAmer Desktop',
      config: 'جستجوی تنظیمات...',
      gateway: 'اتصال درگاه...',
      keys: 'جستجوی کلیدهای API...',
      mcp: 'جستجوی سرورهای MCP...',
      sessions: 'جستجوی نشست‌های بایگانی‌شده...'
    },
    modeOptions: {
      light: {
        label: 'روشن',
        description: 'سطوح روشن'
      },
      dark: {
        label: 'تیره',
        description: 'فضای کم‌خیرگی'
      },
      system: {
        label: 'سیستم',
        description: 'پیروی از ظاهر سیستم‌عامل'
      }
    },
    appearance: {
      title: 'ظاهر',
      intro:
        'اینها ترجیحات نمایشی فقط دسکتاپ هستند. حالت روشنایی را کنترل می‌کند؛ تم پالت تأکید و سبک سطح گفتگو را کنترل می‌کند.',
      colorMode: 'حالت رنگ',
      colorModeDesc: 'یک حالت ثابت انتخاب کنید یا اجازه دهید OpenAmer از تنظیمات سیستم پیروی کند.',
      toolViewTitle: 'نمایش فراخوانی ابزارها',
      toolViewDesc: '«محصول» داده خام ابزارها را پنهان می‌کند؛ «فنی» ورودی/خروجی کامل را نشان می‌دهد.',
      uiScaleTitle: 'مقیاس رابط',
      uiScaleDesc: (percent: number) =>
        `متن و کنترل‌ها را در کل برنامه مقیاس می‌کند. Cmd/Ctrl با +، - و 0 نیز کار می‌کند. فعلی: ${percent}%.`,
      translucencyTitle: 'شفافیت پنجره',
      translucencyDesc: 'دسکتاپ خود را از پشت کل پنجره ببینید. فقط macOS و Windows.',
      backdropTitle: 'پس‌زمینه گفتگو',
      backdropDesc: 'تصویر کم‌رنگ مجسمه پشت مکالمه.',
      embedsTitle: 'محتوای تعبیه‌شده',
      embedsDesc:
        'پیش‌نمایش‌های غنی از سایت‌های شخص ثالث بارگذاری می‌شوند (YouTube، X، …). «بپرس» تا وقتی هرکدام را تأیید کنید جای‌نگهدار نشان می‌دهد؛ «همیشه» خودکار بارگذاری می‌کند؛ «خاموش» فقط پیوند ساده نگه می‌دارد.',
      embedsAsk: 'بپرس',
      embedsAlways: 'همیشه',
      embedsOff: 'خاموش',
      embedsReset: (count: number) => `بازنشانی ${count} مجاز ${count === 1 ? 'سرویس' : 'سرویس‌ها'}`,
      product: 'محصول',
      productDesc: 'فعالیت ابزار دوستانه با خلاصه‌های موجز.',
      technical: 'فنی',
      technicalDesc: 'شامل آرگومان‌ها/نتایج خام و جزئیات سطح پایین.',
      themeTitle: 'تم',
      themeDesc: 'فقط پالت‌های دسکتاپ. حالت انتخاب‌شده روی آن اعمال می‌شود.',
      themeProfileNote: profile => `ذخیره‌شده برای نمایه ${profile} — هر نمایه تم خودش را دارد.`,
      installTitle: 'نصب از VS Code',
      installDesc:
        'شناسه افزونه مارکت‌پلیس را بچسبانید (مثلاً dracula-theme.theme-dracula) تا تم رنگی آن به پالت دسکتاپ تبدیل شود.',
      installPlaceholder: 'ناشر.افزونه',
      installButton: 'نصب',
      installing: 'در حال نصب…',
      installError: 'آن تم نصب نشد.',
      installed: name => `«${name}» نصب شد.`,
      removeTheme: 'حذف تم',
      importedBadge: 'درون‌بری‌شده',
      pet: {
        title: 'حیوان خانگی',
        intro:
          'یک ماسکوت متحرک پت‌دکس را بپذیرید که روی برنامه شناور است و به کاری که OpenAmer انجام می‌دهد واکنش نشان می‌دهد — هنگام اجرای ابزارها می‌دود، در موفقیت جشن می‌گیرد و در خطاها قهر می‌کند.',
        restartHint:
          'حیوان‌های خانگی به یک راه‌اندازی مجدد سریع نیاز دارند — برنامه در حال اجرا پیش از افزودن این قابلیت شروع شده است. OpenAmer را ببندید و دوباره باز کنید، سپس به اینجا برگردید.',
        on: 'روشن',
        off: 'خاموش',
        scaleTitle: 'اندازه',
        scaleDesc: 'اندازه ماسکوت شناور را تغییر دهید. فوراً همه‌جا اعمال می‌شود.',
        roamTitle: 'پرسه‌زنی',
        roamDesc: 'بگذارید حیوان خانگی هنگام بی‌کاری خودش در پنجره بگردد.',
        chooseTitle: 'انتخاب یک پت',
        chooseDesc: 'انتخاب هر کدام، آن را (در صورت نیاز) نصب و فعال می‌کند.',
        searchPlaceholder: 'جستجوی پت‌ها…',
        unreachable: 'گالری petdex در دسترس نیست. اتصال خود را بررسی کنید و این صفحه را دوباره باز کنید.',
        noMatch: query => `هیچ پتی با "${query}" مطابقت ندارد.`,
        installedTag: 'نصب‌شده',
        generatedTag: 'تولیدشده',
        countCapped: (cap, total) => `نمایش ${cap} از ${total} — برای محدود کردن تایپ کنید.`,
        count: n => `${n} حیوان خانگی ${n === 1 ? 'حیوان خانگی' : 'حیوانات خانگی'}.`,
        uninstall: name => `حذف نصب ${name}`,
        delete: name => `حذف ${name}`,
        deleteTitle: name => `حذف ${name}؟`,
        deleteBody: 'این کار پت را برای همیشه حذف می‌کند — دیگر قابل نصب مجدد نیست.',
        deleteConfirm: 'حذف',
        rename: name => `تغییر نام ${name}`,
        renameTitle: 'تغییر نام حیوان خانگی',
        renamePlaceholder: 'نام حیوان خانگی‌تان را بنویسید',
        renameSave: 'ذخیره',
        exportPet: name => `خروجی ${name}`,
        adoptFailed: slug => `امکان پذیرش ${slug} نبود`,
        uninstallFailed: slug => `امکان حذف ${slug} نبود`,
        renameFailed: slug => `امکان تغییر نام ${slug} نبود`,
        exportFailed: slug => `امکان خروجی گرفتن از ${slug} نبود`,
        noneAvailable: 'در حال حاضر هیچ حیوان خانگی‌ای برای روشن کردن نیست.',
        turnOnFailed: 'امکان روشن کردن حیوان خانگی نبود.',
        turnOffFailed: 'خاموش کردن پت ممکن نشد.'
      },
      themeDescriptions: {
        cyberpunk: 'سبز نئونی روی مشکی — ترمینال ماتریکس',
        ember: 'زرشکی گرم و برنزی — حس آهنگری',
        midnight: 'آبی-بنفش تیره با تأکیدهای سرد',
        mono: 'خاکستری تمیز — مینیمال و متمرکز',
        openamer: 'خنثی‌های شیشه‌ای با تأکیدهای آبی OpenAmer',
        'openamer-2026': 'خاکستری‌های خنثی، اکشن‌های تقریباً مشکی، کامپوزر قرصی — استاندارد ۲۰۲۶',
        slate: 'آبی سنگی سرد — تم متمرکز توسعه‌دهنده',
        'openamer-2027': 'بوم کاغذی لایه‌لایه، تیرهٔ ابسیدین، یک سیگنال آبی — استاندارد ۲۰۲۷'
      },
      themeSearchPlaceholder: 'تم‌های خود یا VS Code Marketplace را جستجو کنید…',
      themeMarketplaceTag: 'از VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer دسکتاپ',
      version: value => `نسخه ${value}`,
      versionUnavailable: 'نسخه در دسترس نیست',
      updates: 'به‌روزرسانی‌ها',
      checkNow: 'اکنون بررسی کن',
      checking: 'در حال بررسی…',
      seeWhatsNew: 'دیدن تازه‌ها',
      updateNow: 'اکنون به‌روزرسانی کن',
      releaseNotes: 'یادداشت‌های انتشار',
      onLatest: 'شما روی جدیدترین نسخه هستید.',
      installing: 'یک به‌روزرسانی در حال نصب است.',
      cantUpdate: 'این بیلد نمی‌تواند از داخل برنامه خودش را به‌روزرسانی کند.',
      cantReach: 'به سرور به‌روزرسانی دسترسی نداشتیم.',
      tapCheck: 'برای جست‌وجوی به‌روزرسانی‌ها «اکنون بررسی کن» را لمس کنید.',
      updateReady: count =>
        `یک به‌روزرسانی جدید آماده است (${count} ${count === 1 ? 'تغییر' : 'تغییرها'} گنجانده شده).`,
      lastChecked: age => `آخرین بررسی ${age}`,
      justNowSuffix: ' · همین حالا',
      automaticUpdates: 'به‌روزرسانی خودکار',
      automaticUpdatesDesc:
        'OpenAmer به‌روزرسانی‌ها را خودکار در پس‌زمینه بررسی می‌کند و وقتی یکی آماده است خبر می‌دهد.',
      branchCommit: (branch, commit) => `شاخه ${branch} · کامیت ${commit}`,
      never: 'هرگز',
      justNow: 'همین حالا',
      minAgo: count => `${count} دقیقه پیش`,
      hoursAgo: count => `${count} ساعت پیش`,
      daysAgo: count => `${count} روز پیش`
    },
    config: {
      none: 'هیچ‌کدام',
      noneParen: '(هیچ‌کدام)',
      builtinOnly: 'فقط داخلی',
      notSet: 'تنظیم نشده',
      commaSeparated: 'مقادیر جداشده با کاما',
      loading: 'در حال بارگذاری پیکربندی OpenAmer...',
      emptyTitle: 'چیزی برای پیکربندی نیست',
      emptyDesc: 'این بخش هیچ تنظیم قابل تغییری ندارد.',
      failedLoad: 'بارگذاری تنظیمات ناموفق بود',
      autosaveFailed: 'ذخیره خودکار ناموفق بود',
      imported: 'پیکربندی وارد شد',
      invalidJson: 'JSON پیکربندی نامعتبر است',
      keepAwakeTitle: 'بیدار نگه داشتن رایانه',
      keepAwakeDesc:
        'جلوگیری از خواب این دستگاه تا اجراهای طولانی یا شبانه ادامه یابند. نمایشگر همچنان می‌تواند کم‌نور شود.'
    },
    credentials: {
      pasteKey: 'چسباندن کلید',
      pasteLabelKey: label => `چسباندن کلید ${label}`,
      optional: 'اختیاری',
      enterValueFirst: 'ابتدا مقداری وارد کنید.',
      couldNotSave: 'ذخیره اطلاعات اعتبار ناموفق بود.',
      remove: 'حذف',
      getKey: 'دریافت کلید',
      saving: 'در حال ذخیره'
    },
    envActions: {
      actionsFor: label => `اقدامات برای ${label}`,
      credentialActions: 'اقدامات اعتبارنامه',
      manageInKeys: 'مدیریت در کلیدهای API',
      docs: 'مستندات',
      hideValue: 'پنهان کردن مقدار',
      revealValue: 'نمایش مقدار',
      replace: 'جایگزینی',
      set: 'تنظیم',
      clear: 'پاک کردن'
    },
    gateway: {
      loading: 'در حال بارگذاری تنظیمات درگاه...',
      unavailableTitle: 'تنظیمات درگاه در دسترس نیست',
      unavailableDesc: 'پل IPC دسکتاپ تنظیمات درگاه را در دسترس قرار نمی‌دهد.',
      title: 'اتصال درگاه',
      envOverride: 'بازنویسی متغیر محیطی',
      intro:
        'OpenAmer Desktop به‌طور پیش‌فرض درگاه محلی خودش را راه‌اندازی می‌کند. وقتی می‌خواهید این برنامه یک بک‌اند OpenAmer در حال اجرا روی ماشین دیگر یا پشت یک پروکسی مورد اعتماد را کنترل کند، از یک درگاه راه دور استفاده کنید. یک پروفایل را در پایین انتخاب کنید تا میزبان راه دور مخصوص خودش را داشته باشد.',
      appliesTo: 'اعمال برای',
      allProfiles: 'همه پروفایل‌ها',
      defaultConnection: 'اتصال پیش‌فرض برای هر پروفایلی که بازنویسی اختصاصی ندارد.',
      profileConnection: profile =>
        `اتصال فقط زمانی استفاده می‌شود که “${profile}” پروفایل فعال باشد. برای حذف بازنویسی آن، «استفاده از درگاه پیش‌فرض» را انتخاب کنید.`,
      envOverrideTitle: 'این نشست دسکتاپ توسط متغیرهای محیطی کنترل می‌شود.',
      envOverrideDesc:
        'برای استفاده از تنظیم ذخیره‌شده در پایین، OPENAMER_DESKTOP_REMOTE_URL و OPENAMER_DESKTOP_REMOTE_TOKEN را لغو تنظیم کنید.',
      modeTitle: 'حالت اتصال',
      localTitle: 'درگاه محلی',
      localDesc: 'یک بک‌اند خصوصی OpenAmer روی localhost راه‌اندازی کنید. این حالت پیش‌فرض است و آفلاین کار می‌کند.',
      inheritTitle: 'استفاده از درگاه پیش‌فرض',
      inheritDesc: 'جایگزینی این نمایه را حذف کنید و از اتصال پیش‌فرض استفاده کنید.',
      remoteTitle: 'دروازه راه دور',
      remoteDesc: 'این پوسته دسکتاپ را به بک‌اند OpenAmer راه دور وصل کنید.',
      remoteAuthHint:
        'دروازه‌های میزبانی‌شده از OAuth یا نام کاربری و رمز عبور استفاده می‌کنند؛ دروازه‌های خودمیزبان ممکن است از توکن نشست استفاده کنند.',
      cloudTitle: 'ابر OpenAmer',
      cloudDesc: 'یک بار به ابر OpenAmer وارد شوید و از ایجنت‌های حساب خود انتخاب کنید — نیازی به چسباندن URL نیست.',
      cloudSignInTitle: 'ابر OpenAmer',
      cloudSignIn: 'به ابر OpenAmer وارد شوید',
      cloudSignedIn: 'به OpenAmer Cloud وارد شدید',
      cloudNeedsSignIn: 'برای مشاهده عامل‌های حساب خود به OpenAmer Cloud وارد شوید.',
      cloudSignedInDesc: 'شما وارد شده‌اید. یک عامل را از پایین انتخاب کنید؛ نشست به‌طور خودکار تازه می‌شود.',
      cloudAgentsTitle: 'عامل‌های شما',
      cloudOrgPickerTitle: 'یک سازمان انتخاب کنید',
      cloudOrgSelect: 'انتخاب',
      cloudOrgChange: 'تغییر سازمان',
      cloudOrgRole: role => `نقش: ${role}`,
      cloudLoadingAgents: 'در حال بارگذاری عامل‌های شما…',
      cloudNoAgents: {
        before: 'هیچ عاملی در این حساب یافت نشد. یکی در ',
        linkText: 'پورتال OpenAmer',
        after: ' بسازید، سپس تازه‌سازی کنید.'
      },
      cloudRefresh: 'تازه‌سازی',
      cloudConnect: 'اتصال',
      cloudConnecting: 'در حال اتصال…',
      cloudDiscoverFailed: 'بارگذاری عامل‌های OpenAmer Cloud شما ممکن نشد',
      cloudConnectFailed: 'اتصال به آن عامل ممکن نشد',
      cloudSignInFailed: 'ورود به OpenAmer Cloud ناموفق بود',
      cloudSignedOutTitle: 'از OpenAmer Cloud خارج شدید',
      cloudSignedOutMessage: 'نشست OpenAmer Cloud پاک شد.',
      cloudConnectedTitle: 'متصل',
      cloudConnectedPill: 'متصل',
      cloudConnectedTo: name => `متصل به ${name}.`,
      cloudAgentProvisioning: 'در حال آماده‌سازی…',
      cloudStatusLabel: status => `وضعیت: ${status}`,
      remoteUrlTitle: 'URL راه دور',
      remoteUrlDesc: 'URL پایه برای بک‌اند داشبورد راه دور. پیشوندهای مسیر پشتیبانی می‌شوند، برای نمونه /openamer.',
      probing: 'در حال بررسی روش احراز هویت این درگاه…',
      probeError:
        'هنوز نمی‌توان به این درگاه دسترسی یافت. URL را بررسی کنید — روش احراز هویت پس از پاسخ نمایش داده می‌شود.',
      signedIn: 'وارد شده‌اید',
      signIn: 'ورود',
      signOut: 'خروج',
      signInWith: provider => `ورود با ${provider}`,
      authTitle: 'احراز هویت',
      authSignedInPassword:
        'این درگاه از نام کاربری و گذرواژه استفاده می‌کند. وارد شده‌اید؛ نشست به‌طور خودکار تازه می‌شود.',
      authSignedInOauth: 'این درگاه از OAuth استفاده می‌کند. وارد شده‌اید؛ نشست به‌طور خودکار تازه می‌شود.',
      authNeedsPassword:
        'این درگاه از نام کاربری و گذرواژه استفاده می‌کند. برای مجاز کردن این برنامه دسکتاپ وارد شوید.',
      authNeedsOauth: provider =>
        `این درگاه از OAuth استفاده می‌کند. برای مجاز کردن این برنامه دسکتاپ با ${provider} وارد شوید.`,
      tokenTitle: 'توکن نشست',
      tokenDesc:
        'توکن نشست داشبورد که برای دسترسی REST و WebSocket استفاده می‌شود. برای نگه داشتن توکن ذخیره‌شده خالی بگذارید.',
      existingToken: value => `توکن موجود ${value}`,
      savedToken: 'ذخیره شد',
      pasteSessionToken: 'توکن نشست را بچسبانید',
      testRemote: 'آزمایش راه دور',
      saveForRestart: 'ذخیره برای راه‌اندازی مجدد بعدی',
      saveAndReconnect: 'ذخیره و اتصال مجدد',
      diagnostics: 'عیب‌یابی',
      diagnosticsDesc: 'نمایش desktop.log در مدیر فایل — هنگام شکست شروع دروازه مفید است.',
      openLogs: 'باز کردن گزارش‌ها',
      incompleteTitle: 'دروازه راه دور ناقص است',
      incompleteSignIn: 'قبل از تغییر به راه دور، یک URL راه دور وارد کنید و وارد شوید.',
      incompleteToken: 'قبل از تغییر به راه دور، URL راه دور و توکن نشست را وارد کنید.',
      incompleteSignInTest: 'قبل از آزمایش، URL راه دور را وارد کنید و وارد شوید.',
      incompleteTokenTest: 'قبل از آزمایش، URL راه دور و توکن نشست را وارد کنید.',
      enterUrlFirst: 'ابتدا URL راه دور را وارد کنید.',
      restartingTitle: 'اتصال دروازه در حال راه‌اندازی مجدد است',
      savedTitle: 'تنظیمات دروازه ذخیره شد',
      restartingMessage: 'OpenAmer Desktop با تنظیمات ذخیره‌شده دوباره متصل می‌شود — پوسته باز می‌ماند.',
      savedMessage: 'برای راه‌اندازی مجدد بعدی ذخیره شد.',
      connectedTo: (baseUrl, version) => `متصل به ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'دروازه دور در دسترس است',
      signedOutTitle: 'خارج شدهاید',
      signedOutMessage: 'نشست دروازه دور پاک شد.',
      failedLoad: 'بارگذاری تنظیمات دروازه ناموفق بود',
      signInFailed: 'ورود ناموفق بود',
      signOutFailed: 'خروج ناموفق بود',
      testFailed: 'آزمایش دروازه دور ناموفق بود',
      applyFailed: 'اعمال تنظیمات دروازه ممکن نشد',
      saveFailed: 'ذخیره تنظیمات دروازه ممکن نشد',
      sshTitle: 'اتصال از طریق SSH',
      sshDesc:
        'OpenAmer روی ماشین دور از طریق SSH اجرا و به این برنامه تونل میشود — نیازی نیست چیزی را خودتان راهاندازی یا افشا کنید. نیازمند دسترسی فعال SSH مبتنی بر کلید به میزبان است.',
      sshTrustHint: 'اولین کلید میزبان ارائهشده مورد اعتماد و سنجاق میشود؛ تغییرات بعدی بهصورت بسته رد میشوند.',
      sshHostTitle: 'میزبان',
      sshHostDesc: 'user@host، یا یک نام مستعار Host از ~/.ssh/config.',
      sshHostPick: 'یک میزبان انتخاب کنید…',
      sshHostPickTitle: 'میزبان',
      sshHostPickDesc: 'یک نام مستعار Host از ~/.ssh/config، یا Custom برای تایپ آن.',
      sshHostCustom: 'سفارشی (ورود دستی)…',
      sshUserTitle: 'کاربر',
      sshUserDesc: 'خالی = ~/.ssh/config یا کاربر فعلی شما.',
      sshUserPlaceholder: 'از ~/.ssh/config',
      sshPortTitle: 'پورت',
      sshPortDesc: 'خالی = 22 یا پورت ~/.ssh/config.',
      sshKeyTitle: 'فایل هویت',
      sshKeyDesc: 'مسیر کلید خصوصی. خالی = ssh-agent یا ~/.ssh/config.',
      sshOpenAmerPathTitle: 'مسیر OpenAmer (اختیاری)',
      sshOpenAmerPathDesc: 'مسیر کامل باینری openamer روی میزبان راه دور. خالی = تشخیص خودکار.',
      sshOpenAmerPathPlaceholder: 'تشخیص خودکار',
      sshTestConnection: 'تست SSH',
      sshConnect: 'اتصال',
      sshButtonsHint: 'ذخیره در اجرای بعدی اعمال می‌شود. اتصال همین حالا دوباره وصل می‌شود.',
      sshReachable: (host, platform) => `قابل دسترسی: ${host} (${platform}) — OpenAmer یافت شد`,
      sshIncompleteHost: 'پیش از اتصال، میزبان SSH را وارد کنید.',
      sshErrUnreachable: 'دسترسی به آن میزبان از طریق SSH ممکن نشد. میزبان، پورت و شبکه خود را بررسی کنید.',
      sshErrAuth:
        'احراز هویت SSH ناموفق بود. کلید خود را در ssh-agent بارگذاری کنید (ssh-add) یا IdentityFile را در ~/.ssh/config تنظیم کنید — OpenAmer دستور ssh را غیرتعاملی اجرا می‌کند.',
      sshErrHostKey:
        'کلید میزبان از آخرین اتصال شما تغییر کرده است. مطمئن شوید این تغییر انتظاری است، سپس ssh-keygen -R <host> را اجرا کنید و دوباره وصل شوید.',
      sshErrNotInstalled:
        'OpenAmer روی میزبان راه دور نصب نیست. آن را آنجا نصب کنید (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) یا مسیر OpenAmer را تنظیم کنید.',
      sshErrPlatform:
        'پلتفرم میزبان راه دور پشتیبانی نمی‌شود. حالت SSH در OpenAmer Desktop از میزبان‌های راه دور Linux، macOS و Windows پشتیبانی می‌کند.',
      sshErrTimeout: 'مهلت اتصال SSH تمام شد. ممکن است میزبان در دسترس نباشد یا خوابیده باشد.',
      sshErrUpdateRequired: 'پیش از اتصال با SSH دسکتاپ، OpenAmer را روی میزبان راه دور به‌روزرسانی کنید.',
      sshErrUnknown: 'اتصال SSH ناموفق بود.'
    },
    keys: {
      loading: 'در حال بارگذاری کلیدهای API و اعتبارنامه‌ها...',
      failedLoad: 'بارگذاری کلیدهای API ناموفق بود',
      empty: 'هنوز چیزی در این دسته پیکربندی نشده است.'
    },
    mcp: {
      loading: 'در حال بارگذاری سرورهای MCP...',
      failedLoad: 'بارگذاری پیکربندی MCP ناموفق بود',
      nameRequiredTitle: 'نام الزامی است',
      nameRequiredMessage: 'برای این سرور MCP یک کلید پیکربندی بدهید.',
      objectRequired: 'پیکربندی سرور باید یک شیء JSON باشد',
      invalidJson: 'MCP JSON نامعتبر است',
      saveFailed: 'ذخیره ناموفق بود',
      removeFailed: 'حذف ناموفق بود',
      gatewayUnavailableTitle: 'دروازه در دسترس نیست',
      gatewayUnavailableMessage: 'پیش از بارگذاری مجدد MCP، دروازه را دوباره وصل کنید.',
      reloadedTitle: 'ابزارهای MCP دوباره بارگذاری شدند',
      reloadedMessage: 'طرح‌واره‌های ابزار جدید برای نوبت‌های تازه اعمال می‌شوند.',
      reloadFailed: 'بارگذاری مجدد MCP ناموفق بود',
      savedTitle: 'سرور MCP ذخیره شد',
      savedMessage: name => `${name} پس از بارگذاری مجدد MCP اعمال می‌شود.`,
      newServer: 'سرور جدید',
      reload: 'بارگذاری مجدد MCP',
      reloading: 'در حال بارگذاری...',
      emptyTitle: 'هیچ سرور MCP وجود ندارد',
      emptyDesc: 'برای نمایش ابزارهای MCP یک سرور stdio یا HTTP اضافه کنید.',
      disabled: 'غیرفعال',
      editServer: 'ویرایش سرور',
      name: 'نام',
      serverJson: 'سرور JSON',
      remove: 'حذف',
      saveServer: 'ذخیره سرور',
      test: 'آزمایش اتصال',
      testing: 'در حال آزمایش...',
      testOk: count => `متصل — ${count} ${count === 1 ? 'ابزار' : 'ابزارها'} در دسترس است`,
      testFailed: 'اتصال ناموفق بود',
      enableServer: name => `فعال‌سازی ${name}`,
      disableServer: name => `غیرفعال‌سازی ${name}`,
      serverEnabled: name => `${name} فعال شد — برای نشست‌های جدید اعمال می‌شود.`,
      serverDisabled: name => `${name} غیرفعال شد — برای نشست‌های جدید اعمال می‌شود.`,
      toggleFailed: name => `تغییر وضعیت ${name} ناموفق بود`,
      tabServers: 'سرورها',
      tabCatalog: 'کاتالوگ',
      catalogLoading: 'در حال بارگیری کاتالوگ MCP...',
      catalogLoadFailed: 'بارگیری کاتالوگ MCP ناموفق بود',
      catalogEmpty: 'هیچ ورودی کاتالوگی موجود نیست.',
      catalogInstalled: 'نصب‌شده',
      catalogEnabled: 'فعال',
      catalogNeedsInstall: 'نیاز به ساخت',
      catalogInstall: 'نصب',
      catalogInstalling: 'در حال نصب...',
      catalogInstallStarted: name => `در حال نصب ${name}... پس از اتمام روی نشست‌های جدید اعمال می‌شود.`,
      catalogInstallFailed: name => `نصب ${name} ناموفق بود`,
      catalogEnvPrompt: name => `${name} به اعتبارنامه نیاز دارد`,
      catalogEnvRequired: 'پیش از نصب، مقادیر لازم را پر کنید.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} فعال شد`,
      statusConnecting: 'در حال اتصال…',
      statusNeedsAuth: 'نیاز به احراز هویت',
      statusError: 'خطا',
      statusOff: 'خاموش',
      allServers: 'همه سرورها',
      authenticatedTitle: 'احراز هویت شده',
      authenticatedMessage: (server, count) => `${server}: ${count} ابزار`,
      waitingForBrowser: 'در انتظار مرورگر…',
      authenticate: 'احراز هویت',
      unsavedConnect: 'ذخیره‌نشده — برای اتصال mcp.json را ذخیره کنید.',
      enableTool: tool => `فعال‌سازی ${tool}`,
      disableTool: tool => `غیرفعال‌سازی ${tool}`,
      noOutput: 'هنوز خروجی‌ای نیست.'
    },
    model: {
      loading: 'در حال بارگذاری پیکربندی مدل...',
      appliesDesc:
        'روی نشست‌های جدید اعمال می‌شود. برای تغییر سریع مدل گفتگوی فعال، از انتخاب‌گر مدل در کادر نوشتن استفاده کنید.',
      provider: 'ارائه‌دهنده',
      model: 'مدل',
      applying: 'در حال اعمال...',
      defaultsLabel: 'پیش‌فرض‌ها',
      reasoning: 'استدلال',
      reasoningOff: 'خاموش',
      defaultsFailed: 'ذخیره پیش‌فرض‌های مدل ناموفق بود',
      auxiliaryTitle: 'مدل‌های کمکی',
      resetAllToMain: 'بازنشانی همه به مدل اصلی',
      auxiliaryDesc:
        'وظایف کمکی به‌طور پیش‌فرض با مدل اصلی اجرا می‌شوند. برای بازنویسی، به هر وظیفه یک مدل اختصاصی بدهید.',
      setToMain: 'تنظیم روی مدل اصلی',
      change: 'تغییر',
      autoUseMain: 'خودکار · استفاده از مدل اصلی',
      providerDefault: '(پیش‌فرض ارائه‌دهنده)',
      fallbackAdd: 'افزودن جایگزین',
      fallbackEmpty: 'مدل جایگزینی وجود ندارد — مدل پیش‌فرض استفاده می‌شود مگر اینکه از کار بیفتد.',
      notInCatalog: 'در فهرست مدل‌های این ارائه‌دهنده نیست — فراخوانی‌ها ممکن است به نسخه پشتیبان منتقل شوند.',
      tasks: {
        vision: {
          label: 'بینایی',
          hint: 'تحلیل تصویر'
        },
        web_extract: {
          label: 'استخراج وب',
          hint: 'خلاصه‌سازی صفحه'
        },
        compression: {
          label: 'فشرده‌سازی',
          hint: 'فشرده‌سازی زمینه'
        },
        skills_hub: {
          label: 'مرکز مهارت‌ها',
          hint: 'جستجوی مهارت'
        },
        approval: {
          label: 'تأیید',
          hint: 'تأیید خودکار هوشمند'
        },
        mcp: {
          label: 'MCP',
          hint: 'مسیریابی ابزار MCP'
        },
        title_generation: {
          label: 'تولید عنوان',
          hint: 'عنوان‌های نشست'
        },
        curator: {
          label: 'کیوریتور',
          hint: 'بازبینی استفاده از مهارت'
        }
      },
      moaDesc:
        'پیش‌تنظیم‌های نام‌دار را پیکربندی کنید که به‌عنوان مدل‌ها زیر ارائه‌دهندهٔ Mixture of Agents ظاهر می‌شوند. تجمیع‌کننده مدل کنش‌گر است - هر مرحله از حلقهٔ ابزار را اجرا می‌کند و بیشتر هزینهٔ اجرا به ارائه‌دهندهٔ آن صورت‌حساب می‌شود.',
      staleAux: (count, names, provider) =>
        `${count} ${count === 1 ? 'وظیفه' : 'وظایف'} (${names}) هنوز روی ${provider} اجرا می‌شود، نه مدل اصلی شما.`,
      otherProviders: 'ارائه‌دهندگان دیگر',
      setDefault: 'تنظیم پیش‌فرض',
      addPreset: 'افزودن پیش‌تنظیم',
      addReference: 'افزودن مدل مرجع',
      aggregator: 'تجمیع‌کننده'
    },
    providers: {
      connectAccount: 'اتصال یک حساب',
      haveApiKey: 'به‌جای آن کلید API دارید؟',
      intro:
        'با اشتراک وارد شوید — نیازی به کپی کلید API نیست. OpenAmer ورود از طریق مرورگر را همین‌جا در برنامه برای شما انجام می‌دهد.',
      connected: 'متصل',
      collapse: 'جمع کردن',
      connectAnother: 'اتصال ارائه‌دهنده دیگر',
      otherProviders: 'ارائه‌دهندگان دیگر',
      disconnect: 'قطع اتصال',
      disconnectInTerminal: 'قطع اتصال (دستور حذف را در ترمینال اجرا می‌کند)',
      removeConfirm: provider => `${provider} حذف شود؟`,
      removeExternalGeneric: provider => `${provider} با CLI مخصوص خودش مدیریت می‌شود — آن را همان‌جا حذف کنید.`,
      removeKeyManaged: provider => `${provider} از طریق کلید API پیکربندی می‌شود. آن را از کلیدهای API حذف کنید.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} قطع شود؟ این دستور "${command}" را در ترمینال اجرا می‌کند تا اعتبارنامه پاک شود.`,
      removeTerminalRunning: provider => `در حال اجرای قطع اتصال ${provider} در ترمینال…`,
      removedTitle: 'حساب حذف شد',
      removedMessage: provider => `${provider} حذف شد.`,
      failedRemove: provider => `حذف ${provider} ممکن نشد`,
      noProviderKeys: 'هیچ کلید API ارائه‌دهنده‌ای موجود نیست.',
      searchKeys: 'جستجوی ارائه‌دهندگان…',
      noKeysMatch: 'هیچ ارائه‌دهنده‌ای با جستجوی شما مطابقت ندارد.',
      localEndpoint: {
        title: 'نقطه پایانی محلی / سفارشی',
        description:
          'OpenAmer را به هر نقطه پایانی سازگار با OpenAI متصل کنید (Zyphra، vLLM، llama.cpp، Ollama و غیره).'
      },
      loading: 'بارگیری ارائه‌دهندگان...'
    },
    sessions: {
      loading: 'بارگیری نشست‌های بایگانی‌شده…',
      archivedTitle: 'نشست‌های بایگانی‌شده',
      archivedIntro:
        'گفتگوهای بایگانی‌شده از نوار کناری پنهان می‌شوند اما همه پیام‌هایشان حفظ می‌شود. برای بایگانی یک گفتگو در نوار کناری، Ctrl/⌘ را نگه دارید و کلیک کنید.',
      emptyArchivedTitle: 'چیزی بایگانی نشده است',
      emptyArchivedDesc: 'برای پنهان کردن یک گفتگو در اینجا، آن را بایگانی کنید.',
      unarchive: 'خروج از بایگانی',
      deletePermanently: 'حذف دائمی',
      messages: count => `${count} ${count === 1 ? 'پیام' : 'پیام‌ها'}`,
      restored: 'بازگردانده شد',
      deleteConfirm: title => `«${title}» برای همیشه حذف شود؟ این کار قابل بازگشت نیست.`,
      autoArchiveTitle: 'بایگانی خودکار گفتگوهای قدیمی',
      autoArchiveDesc:
        'گفتگوهایی را که مدتی به آن‌ها دست نزده‌اید به‌طور خودکار بایگانی کنید. گفتگوهای سنجاق‌شده هرگز بایگانی نمی‌شوند و چیزی حذف نمی‌شود — گفتگوهای بایگانی‌شده فقط به اینجا منتقل می‌شوند.',
      autoArchiveDaysLabel: 'بایگانی پس از',
      autoArchiveDaysUnit: 'روز عدم فعالیت',
      autoArchiveFailed: 'به‌روزرسانی بایگانی خودکار ممکن نشد',
      defaultDirTitle: 'پوشه پیش‌فرض پروژه',
      defaultDirDesc:
        'نشست‌های جدید در این پوشه آغاز می‌شوند مگر اینکه پوشه دیگری انتخاب کنید. برای استفاده از پوشه خانگی، تنظیم‌نشده بماند.',
      defaultDirUpdated: 'پوشه پیش‌فرض پروژه به‌روزرسانی شد — برای اعمال، گفتگوی جدیدی (Ctrl/⌘+N) شروع کنید',
      defaultsTo: label => `به‌طور پیش‌فرض ${label}.`,
      change: 'تغییر',
      choose: 'انتخاب',
      clear: 'پاک کردن',
      notSet: 'تنظیم‌نشده',
      failedLoad: 'بارگذاری نشست‌های بایگانی‌شده ممکن نشد',
      unarchiveFailed: 'خروج از بایگانی ناموفق بود',
      deleteFailed: 'حذف ناموفق بود',
      updateDirFailed: 'به‌روزرسانی پوشه پیش‌فرض ممکن نشد',
      clearDirFailed: 'پاک کردن پوشه پیش‌فرض ممکن نشد'
    },
    toolsets: {
      loadingConfig: 'در حال بارگذاری پیکربندی',
      savedTitle: 'اعتبارنامه ذخیره شد',
      savedMessage: key => `${key} به‌روزرسانی شد.`,
      removedTitle: 'اعتبارنامه حذف شد',
      removedMessage: key => `${key} حذف شد.`,
      failedSave: key => `ذخیره ${key} ناموفق بود`,
      failedRemove: key => `حذف ${key} ناموفق بود`,
      failedReveal: key => `آشکارسازی ${key} ناموفق بود`,
      removeConfirm: key => `حذف ${key} از .env؟`,
      set: 'تنظیم شده',
      notSet: 'تنظیم نشده',
      selectedTitle: 'ارائه‌دهنده انتخاب شد',
      selectedMessage: provider => `${provider} اکنون فعال است.`,
      failedSelect: provider => `انتخاب ${provider} ناموفق بود`,
      failedLoad: 'بارگذاری پیکربندی ابزار ناموفق بود',
      noProviderOptions:
        'این مجموعه ابزار گزینه‌های ارائه‌دهنده ندارد — آن را فعال کنید تا با تنظیمات فعلی شما کار کند.',
      noProviders: 'در حال حاضر هیچ ارائه‌دهنده‌ای برای این مجموعه ابزار در دسترس نیست.',
      ready: 'آماده',
      needsSignIn: 'نیازمند ورود',
      needsSetup: 'نیازمند راه‌اندازی',
      openamerIncluded: 'با اشتراک OpenAmer ارائه می‌شود — برای فعال‌سازی به OpenAmer Portal وارد شوید.',
      openamerAuthNeededTitle: 'ورود به OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} ذخیره شده است اما تا زمانی که به OpenAmer Portal وارد نشوید فعال نمی‌شود.`,
      openamerAuthSignIn: 'ورود',
      openamerAuthDoneTitle: 'OpenAmer Portal متصل شد',
      openamerAuthDoneMessage: 'بک‌اندهای اشتراک شما اکنون فعال هستند.',
      openamerAuthFailed: 'ورود به OpenAmer Portal کامل نشد',
      noApiKeyRequired: 'نیازی به کلید API نیست.',
      postSetupHint: step =>
        `این بک‌اند به نصب یک‌باره نیاز دارد (${step}). روی همین ماشین اجرا می‌شود — ممکن است چند دقیقه طول بکشد.`,
      postSetupInstalledHint: 'نصب شد. فقط اگر چیزی خراب است دوباره راه‌اندازی کنید.',
      postSetupRun: 'اجرای راه‌اندازی',
      postSetupRerun: 'اجرای دوباره راه‌اندازی',
      postSetupInstalled: 'نصب‌شده',
      postSetupRunning: 'در حال نصب…',
      postSetupStarting: 'در حال شروع…',
      postSetupCompleteTitle: 'راه‌اندازی کامل شد',
      postSetupCompleteMessage: step => `${step} نصب شد.`,
      postSetupErrorTitle: 'راه‌اندازی با خطا تمام شد',
      postSetupErrorMessage: step => `لاگ ${step} را بررسی کنید.`,
      postSetupFailed: step => `اجرای راه‌اندازی ${step} ناموفق بود`,
      webSearchActive: backend => `جستجو: ${backend}`,
      webExtractActive: backend => `استخراج: ${backend}`,
      webCapabilityUnset: 'تنظیم‌نشده',
      webUseForSearch: 'استفاده برای جستجو',
      webUseForExtract: 'استفاده برای استخراج',
      webUsedForSearch: 'بک‌اند جستجو',
      webUsedForExtract: 'بک‌اند استخراج',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} اکنون وب ${capability} را مدیریت می‌کند.`,
      failedSelectCapability: provider => `تنظیم ${provider} ناموفق بود`,
      loadingModels: 'در حال بارگذاری کاتالوگ مدل...',
      modelSectionTitle: 'مدل',
      modelCount: count => `${count} مدل ${count === 1 ? 'مدل' : 'مدل‌ها'}`,
      modelInUse: 'در حال استفاده',
      modelDefault: 'پیش‌فرض',
      modelInactiveHint: 'برای تغییر مدل آن، ابتدا این بک‌اند را انتخاب کنید.',
      modelSelectedTitle: 'مدل انتخاب شد',
      modelSelectedMessage: model => `${model} روی نشست‌های جدید اعمال می‌شود.`,
      failedSelectModel: model => `انتخاب ${model} ناموفق بود`,
      terminalBackend: {
        sectionTitle: 'بک‌اند اجرا',
        loading: 'در حال بررسی بک‌اندهای اجرا…',
        failedLoad: 'بارگذاری بک‌اندهای ترمینال ممکن نشد',
        ready: 'آماده',
        needsSetup: 'نیازمند راه‌اندازی',
        unavailable: 'در دسترس نیست',
        inUse: 'در حال استفاده',
        selectedTitle: 'بک‌اند انتخاب شد',
        selectedMessage: backend =>
          `دستورهای ترمینال اکنون از طریق ${backend} اجرا می‌شوند. روی نشست‌های جدید اعمال می‌شود.`,
        failedSelect: backend => `انتخاب ${backend} ناموفق بود`,
        needsSetupHint: 'اکنون می‌توانید این بک‌اند را انتخاب کنید — تا تکمیل راه‌اندازی، دستورها ناموفق خواهند بود.'
      }
    },
    customEndpoints: {
      title: 'نقاط پایانی سفارشی',
      delete: 'حذف نقطه پایانی',
      emptyTitle: 'نقطه پایانی سفارشی وجود ندارد',
      emptyDesc: 'یک نقطه پایانی سازگار با OpenAI در زیر اضافه کنید.',
      providerId: 'شناسه ارائه‌دهنده',
      endpointUrl: 'URL نقطه پایانی',
      defaultModel: 'مدل پیش‌فرض',
      apiKey: 'کلید API',
      useForNewChats: 'استفاده در گفتگوهای جدید',
      discover: 'کشف مدل‌ها',
      newEndpoint: 'نقطه پایانی جدید'
    },
    computerUse: {
      checking: 'در حال بررسی وضعیت استفاده از رایانه…',
      installHint: 'برای کنترل این دستگاه، بک‌اند cua-driver را در پایین نصب کنید.',
      screenRecording: 'ضبط صفحه',
      driverHealth: 'سلامت درایور',
      ready: 'استفاده از رایانه آماده است. از عامل بخواهید از یک برنامه تصویر بگیرد و در آن کلیک کند.'
    },
    uninstall: {
      dangerZone: 'منطقه خطر',
      confirm: 'تأیید حذف نصب',
      action: 'حذف نصب OpenAmer',
      guiTitle: 'حذف نصب فقط رابط گرافیکی چت',
      guiDesc: 'این برنامه دسکتاپ را حذف کنید. عامل OpenAmer، پیکربندی و گفتگوهای شما همه باقی می‌مانند.',
      guiConsequence: 'رابط گرافیکی چت دسکتاپ (این برنامه و داده‌هایش)',
      liteTitle: 'حذف نصب رابط گرافیکی + عامل، حفظ داده‌های من',
      liteDesc:
        'برنامه و عامل OpenAmer را حذف کنید، اما پیکربندی، گفتگوها و اسرار را برای نصب مجدد در آینده نگه دارید.',
      liteConsequence: 'رابط گرافیکی چت و عامل OpenAmer (پیکربندی، گفتگوها و اسرار نگه داشته می‌شوند)',
      fullTitle: 'حذف نصب همه‌چیز',
      fullDesc:
        'برنامه، عامل و همهٔ داده‌های کاربر را حذف کنید - پیکربندی، گفتگوها، کارهای زمان‌بندی‌شده، اسرار، گزارش‌ها.',
      fullConsequence: 'همه‌چیز - رابط گرافیکی چت، عامل OpenAmer و همهٔ پیکربندی، گفتگوها، اسرار و گزارش‌های شما'
    },
    billingUi: {
      threshold: 'آستانه',
      thresholdAria: 'آستانه شارژ خودکار',
      reloadTo: 'شارژ مجدد تا',
      reloadToAria: 'مقدار شارژ مجدد خودکار',
      turnOffQuestion: 'شارژ خودکار خاموش شود؟',
      turnOff: 'خاموش کردن',
      disable: 'غیرفعال کردن',
      openVerification: 'باز کردن صفحه تأیید',
      dismiss: 'بستن',
      waiting: 'در انتظار پیوند تأیید…',
      verifyToContinue: 'برای ادامه تأیید کنید',
      openPortal: 'باز کردن پورتال',
      currentPlan: 'طرح فعلی',
      scheduled: 'زمان‌بندی‌شده',
      downgrade: 'کاهش طرح',
      backToBilling: 'بازگشت به صورت‌حساب',
      plans: 'طرح‌ها',
      noPlans: 'اکنون هیچ طرحی برای تغییر موجود نیست.',
      tryAgain: 'دوباره تلاش کنید'
    },
    memoryProvider: {
      loadFailed: error => `بارگذاری تنظیمات ارائه‌دهنده حافظه ناموفق بود: ${error}`,
      retry: 'تلاش مجدد',
      loading: 'در حال بارگذاری تنظیمات ارائه‌دهنده حافظه...',
      settingsTitle: label => `تنظیمات ${label}`,
      pillSet: label => `${label} تنظیم شده`,
      pillUnset: label => `${label} تنظیم نشده`,
      fullConfig: 'پیکربندی کامل…'
    }
  },
  skills: {
    tabSkills: 'مهارت‌ها',
    tabToolsets: 'ابزارها',
    tabMcp: 'MCP',
    tabHub: 'مرور هاب',
    all: 'همه',
    searchSkills: 'جستجوی مهارت‌ها...',
    searchToolsets: 'جستجوی ابزارها...',
    refresh: 'به‌روزرسانی مهارت‌ها',
    refreshing: 'در حال به‌روزرسانی مهارت‌ها',
    loading: 'در حال بارگذاری قابلیت‌ها...',
    noSkillsTitle: 'مهارتی یافت نشد',
    noSkillsDesc: 'جستجوی گسترده‌تر یا دسته‌بندی متفاوتی را امتحان کنید.',
    noToolsetsTitle: 'مجموعه‌ابزاری یافت نشد',
    noToolsetsDesc: 'عبارت جستجوی گسترده‌تری را امتحان کنید.',
    noDescription: 'بدون توضیحات.',
    configured: 'پیکربندی‌شده',
    needsKeys: 'نیازمند کلید',
    visionModelHint:
      'بینایی از پیکربندی مدل کمکی شما استفاده می‌کند — مدل دارای قابلیت تصویر همان‌جا انتخاب می‌شود، نه برای هر ارائه‌دهنده در اینجا.',
    visionModelLink: 'در تنظیمات → مدل‌ها، مدل بینایی را انتخاب کنید',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} مجموعه‌ابزار فعال`,
    configureToolset: label => `پیکربندی ${label}`,
    toggleToolset: label => `تغییر وضعیت مجموعه‌ابزار ${label}`,
    skillsLoadFailed: 'بارگذاری مهارت‌ها ناموفق بود',
    toolsetsRefreshFailed: 'تازه‌سازی مجموعه‌های ابزار ناموفق بود',
    skillEnabled: 'مهارت فعال شد',
    skillDisabled: 'مهارت غیرفعال شد',
    toolsetEnabled: 'مجموعه ابزار فعال شد',
    toolsetDisabled: 'مجموعه ابزار غیرفعال شد',
    appliesToNewSessions: name => `${name} برای جلسات جدید اعمال می‌شود.`,
    failedToUpdate: name => `به‌روزرسانی ${name} ناموفق بود`,
    sortMostUsed: 'بیشترین استفاده',
    sortAlpha: 'الف–ی',
    sortMostUsedDesc: '↓ بیشترین استفاده',
    sortLeastUsedAsc: '↑ کمترین استفاده',
    enableAll: 'فعال کردن همه',
    disableAll: 'غیرفعال کردن همه',
    disableUnused: 'غیرفعال کردن استفاده‌نشده‌ها',
    bulkUpdated: count => `${count} ${count === 1 ? 'مورد' : 'موردها'} برای جلسات جدید به‌روزرسانی شد.`,
    bulkNoChange: 'چیزی برای تغییر نیست.',
    usageCount: count => `استفاده‌شده ${count}×`,
    provenance: {
      agent: 'آموخته‌شده',
      bundled: 'داخلی',
      hub: 'مرکز'
    },
    emptyNoneFound: noun => `هیچ ${noun} پیدا نشد`,
    emptyNothingMatches: query => `هیچ چیزی با «${query}» مطابقت ندارد.`,
    emptyNoneAvailable: noun => `هنوز ${noun} در دسترس نیست.`,
    changesApplyNewSessions: 'تغییرات برای جلسات جدید اعمال می‌شود.',
    skillUpdated: 'مهارت به‌روزرسانی شد',
    edit: 'ویرایش',
    archive: 'بایگانی',
    skillArchivedTitle: 'مهارت بایگانی شد',
    skillArchivedMessage: 'قابل بازیابی از طریق openamer curator restore.',
    hub: {
      searchPlaceholder: 'جستجو در مرکز مهارت‌ها',
      search: 'جستجو',
      searching: 'در حال جستجو...',
      connectingHubs: 'در حال اتصال به مراکز مهارت‌ها...',
      connectedHubs: 'مراکز متصل:',
      featured: 'مهارت‌های ویژه',
      landingHint: 'هاب را جستجو کنید تا مهارت‌های قابل نصب را از فهرست رسمی، GitHub و منابع انجمن مرور کنید.',
      noResults: 'هیچ مهارت مطابقی در هاب پیدا نشد.',
      resultCount: (count, ms) => `${count} ${count === 1 ? 'نتیجه' : 'نتیجه‌ها'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `زمان به پایان رسید: ${sources}`,
      installed: 'نصب‌شده',
      install: 'نصب',
      installing: 'در حال نصب...',
      uninstall: 'حذف',
      uninstalling: 'در حال حذف...',
      updateAll: 'به‌روزرسانی نصب‌شده‌ها',
      updating: 'در حال به‌روزرسانی...',
      preview: 'پیش‌نمایش',
      scan: 'اسکن',
      scanning: 'در حال اسکن...',
      close: 'بستن',
      files: 'فایل‌ها',
      noReadme: 'این مهارت پیش‌نمایش SKILL.md ندارد.',
      trust: {
        builtin: 'داخلی',
        trusted: 'مورد اعتماد',
        community: 'انجمن'
      },
      verdictSafe: 'ایمن',
      verdictCaution: 'احتیاط',
      verdictDangerous: 'خطرناک',
      policyAllow: 'نصب مجاز است',
      policyAsk: 'قبل از نصب بررسی کنید',
      policyBlock: 'نصب توسط خط‌مشی مسدود شد',
      findings: count => `${count} ${count === 1 ? 'یافته' : 'یافته‌ها'}`,
      noFindings: 'هیچ یافته امنیتی وجود ندارد.',
      installStarted: name => `در حال نصب ${name}...`,
      uninstallStarted: name => `در حال حذف ${name}...`,
      updateStarted: 'در حال به‌روزرسانی مهارت‌های نصب‌شده...',
      actionFailed: 'عملیات مهارت ناموفق بود',
      actionLog: 'گزارش عملیات',
      loadFailed: 'بارگذاری مرکز مهارت ناموفق بود',
      previewFailed: 'پیش‌نمایش مهارت ناموفق بود',
      scanFailed: 'اسکن امنیتی ناموفق بود',
      searchFailed: 'جستجوی مرکز ناموفق بود'
    },
    tabPlugins: 'پلاگین‌ها',
    searchPlugins: 'جستجوی پلاگین‌ها...',
    pluginsCount: n => `${n} افزونه`,
    pluginsEmptyTitle: 'هیچ پلاگینی یافت نشد',
    pluginsEmptyDesc: 'یکی را از مخزن Git بالا نصب کنید — پلاگین‌های ایجنت تا زمانی که فعال نشوند، غیرفعال می‌مانند.',
    pluginsNoMatch: 'هیچ پلاگینی با این جستجو مطابقت ندارد',
    pluginsLoadFailed: 'بارگذاری پلاگین‌ها امکان‌پذیر نبود',
    pluginsInstall: 'نصب',
    pluginsInstallOk: name => `پلاگین "${name}" نصب شد`,
    pluginsInstallFailed: 'نصب ناموفق بود',
    pluginsInstallPlaceholder: 'owner/repo یا https://github.com/owner/repo',
    pluginsRescan: 'اسکن مجدد',
    pluginsRescanFailed: 'اسکن مجدد ناموفق بود',
    pluginsStatusDisabled: 'غیرفعال',
    pluginsStatusEnabled: 'فعال',
    pluginsSearchFailed: 'جستجوی GitHub ناموفق بود',
    pluginsDiscoverAction: query => `جستجوی "${query}" در GitHub`,
    pluginsDiscoverResults: (n, query) => `${n} مخزن با برچسب openamer-plugin برای "${query}"`,
    pluginsDiscoverEmpty: query =>
      `چیزی در GitHub برای "${query}" یافت نشد — جستجو فقط مخازنی را می‌یابد که دارای موضوع openamer-plugin باشند و جستجوی بدون احراز هویت در GitHub محدود است. در عوض، یک owner/repo دقیق را در بالا نصب کنید.`,
    pluginsStatusInactive: 'غیرفعال',
    pluginsToggleFailed: 'تغییر وضعیت پلاگین امکان‌پذیر نبود'
  },
  starmap: {
    title: 'نمودار حافظه',
    subtitle: (nodes, clusters) => `${nodes} مهارت در ${clusters} دسته`,
    close: 'بستن نمودار حافظه',
    refresh: 'بازتازه‌سازی',
    memory: 'حافظه',
    filterAll: 'همه',
    filterUsed: 'استفاده‌شده',
    filterLearned: 'آموخته‌شده',
    viewGraph: 'نمودار',
    loadFailed: 'نمودار حافظه بارگذاری نشد',
    loading: 'در حال بارگذاری…',
    emptyTitle: 'هنوز چیزی آموخته نشده',
    emptyDesc: 'وقتی OpenAmer مهارت‌ها و حافظه‌های کار شما را می‌سازد، اینجا نمایش داده می‌شوند.',
    share: 'اشتراک‌گذاری نقشه',
    shareHint:
      'کد را برای اشتراک‌گذاری این نقشه کپی کنید، یا برای بارگذاری یک کد بچسبانید. فقط چیدمان را شامل می‌شود، نه متن حافظه یا مهارت شما.',
    shareTitle: 'درون‌ریزی / برون‌ریزی نقشه',
    sharePlaceholder: 'یک کد نقشه بچسبانید…',
    copy: 'کپی کد نقشه',
    copied: 'کپی شد!',
    importMap: 'درون‌ریزی نقشه',
    importBtn: 'بارگذاری',
    importEmpty: 'برای بارگذاری، یک کد نقشه بچسبانید.',
    importSuccess: nodes => `نقشه‌ای با ${nodes} ${nodes === 1 ? 'گره' : 'گره‌ها'} بارگذاری شد.`,
    importedBadge: 'نقشه درون‌ریزی‌شده',
    resetToMine: 'بازگشت به نقشه من'
  },
  agents: {
    close: 'بستن ایجنت‌ها',
    title: 'درخت ایجاد',
    subtitle: 'فعالیت زنده زیر-ایجنت‌ها برای نوبت فعلی.',
    emptyTitle: 'هیچ زیر-ایجنت زنده‌ای نیست',
    emptyDesc: 'وقتی یک نوبت کار را تفویض می‌کند، ایجنت‌های فرزند پیشرفت خود را اینجا استریم می‌کنند.',
    running: 'در حال اجرا',
    failed: 'ناموفق',
    done: 'انجام شد',
    streaming: 'پخش جریانی',
    files: 'فایل‌ها',
    moreFiles: count => `+${count} فایل بیشتر`,
    delegation: index => `واگذاری ${index}`,
    workers: count => `${count} کارکن`,
    workersActive: count => `${count} فعال`,
    agentsCount: count => `${count} ${count === 1 ? 'عامل' : 'عامل‌ها'}`,
    activeCount: count => `${count} فعال`,
    failedCount: count => `${count} ناموفق`,
    toolsCount: count => `${count} ابزار`,
    filesCount: count => `${count} فایل`,
    updatedAgo: age => `به‌روزرسانی شده ${age}`,
    ageNow: 'اکنون',
    ageSeconds: seconds => `${seconds} ثانیه پیش`,
    ageMinutes: minutes => `${minutes} دقیقه پیش`,
    ageHours: hours => `${hours} ساعت پیش`,
    ageDays: days => `${days} روز پیش`,
    durationSeconds: seconds => `${seconds} ثانیه`,
    durationMinutes: (minutes, seconds) => `${minutes} دقیقه ${seconds} ثانیه`,
    tokens: value => `${value} توکن`
  },
  commandCenter: {
    close: 'بستن مرکز فرمان',
    paletteTitle: 'پالت دستور',
    back: 'بازگشت',
    searchPlaceholder: 'جست‌وجوی نشست‌ها، نماها و اقدام‌ها',
    goTo: 'رفتن به',
    goToSession: 'رفتن به نشست',
    branches: 'شاخه‌ها',
    commands: 'دستورها',
    startInBranch: branch => `گفت‌وگوی جدید در ${branch}`,
    commandCenter: 'مرکز فرمان',
    appearance: 'ظاهر',
    settings: 'تنظیمات',
    changeTheme: 'تغییر پوسته',
    changeColorMode: 'تغییر حالت رنگ…',
    pets: {
      title: 'حیوانات خانگی',
      placeholder: 'جست‌وجوی حیوانات خانگی…',
      loading: 'در حال بارگذاری گالری پتدکس…',
      error: 'گالری پتدکس در دسترس نیست.',
      staleBackend: 'برای استفاده از pets، OpenAmer را دوباره راه‌اندازی کنید — بک‌اند پیش از این ویژگی است.',
      empty: 'هیچ pet مطابقی نیست.',
      turnOff: 'خاموش',
      turnOn: 'روشن',
      installed: 'نصب‌شده',
      generatedTag: 'ساخته‌شده',
      adoptFailed: 'امکان پذیرش آن pet نبود.',
      toggleFailed: 'امکان تغییر وضعیت pet نبود.',
      noneAvailable: 'هیچ petی موجود نیست — یکی را از پایین برای نصب انتخاب کنید.'
    },
    generatePet: {
      title: 'ساخت pet',
      placeholder: 'برای ساخت یک pet را توصیف کنید…',
      promptHint: 'یک توصیف بنویسید، سپس Enter را بزنید تا چهار طرح ساخته شود.',
      readyHint: 'Enter را بزنید تا از توصیف شما چهار طرح ساخته شود.',
      generate: 'ساخت',
      generating: 'در حال ساخت…',
      retry: 'تلاش دوباره',
      hatch: 'از تخم درآوردن',
      spawning: 'در حال ایجاد…',
      hatching: 'در حال بیرون آوردن pet شما از تخم…',
      hatchingSub: 'در حال جان بخشیدن به آن…',
      hatched: 'از تخم بیرون آمد!',
      hatchRow: (_state, done, total) => `در حال طراحی فریم ${done} از ${total}…`,
      hatchComposing: 'در حال کنار هم گذاشتن…',
      hatchSaving: 'تقریباً آماده است…',
      namePlaceholder: 'نام حیوان خانگی خود را بگذارید',
      staleBackend: 'برای تولید حیوان خانگی، OpenAmer را به‌روزرسانی کنید.',
      backgroundHint: 'می‌توانید این را ببندید — OpenAmer پس از پایان به شما اطلاع می‌دهد.',
      slowProviderHint: 'این ممکن است چند دقیقه طول بکشد',
      remix: 'بازترکیب',
      remixConfirmTitle: 'این ظاهر را بازترکیب کنیم؟',
      remixConfirmBody:
        'این کار مجموعه‌ای تازه از پیش‌نویس‌ها را با استفاده از این یکی به‌عنوان نقطه شروع تولید می‌کند. ممکن است چند دقیقه طول بکشد.',
      genericError: 'تولید ناموفق بود — دوباره تلاش کنید یا یک پیشنهاد انتخاب کنید.',
      referenceImageTooLarge: 'تصویر مرجع بیش از حد بزرگ است. از تصویری کمتر از ۱۶ مگابایت استفاده کنید.',
      referenceImageInvalid: 'خواندن آن تصویر مرجع ممکن نشد. PNG، JPG، WebP یا GIF را امتحان کنید.',
      adopt: 'بپذیر',
      startOver: 'شروع دوباره'
    },
    installTheme: {
      title: 'نصب پوسته…',
      pageTitle: 'نصب پوسته',
      placeholder: 'جستجو در VS Code Marketplace...',
      loading: 'در حال جستجو در Marketplace...',
      error: 'دسترسی به بازار برقرار نشد.',
      empty: 'تم مطابقی یافت نشد.',
      install: 'نصب',
      installing: 'در حال نصب...',
      installed: 'نصب‌شده',
      installs: count => `${count} نصب`
    },
    settingsFields: 'فیلدهای تنظیمات',
    mcpServers: 'سرورهای MCP',
    archivedChats: 'گفتگوهای بایگانی‌شده',
    sections: {
      maintenance: 'نگهداری',
      sessions: 'نشست‌ها',
      system: 'سامانه',
      usage: 'مصرف'
    },
    sectionDescriptions: {
      maintenance: 'داده‌های تشخیص، پشتیبان‌گیری، کیوریتور و حافظه',
      sessions: 'جست‌وجو و مدیریت نشست‌ها',
      system: 'وضعیت، گزارش‌ها و اقدامات سیستم',
      usage: 'توکن، هزینه و فعالیت مهارت در طول زمان'
    },
    nav: {
      newChat: {
        title: 'نشست جدید',
        detail: 'شروع یک نشست تازه'
      },
      settings: {
        title: 'تنظیمات',
        detail: 'پیکربندی دسکتاپ OpenAmer'
      },
      skills: {
        title: 'قابلیت‌ها',
        detail: 'مهارت‌ها، ابزارها و سرورهای MCP'
      },
      messaging: {
        title: 'پیام‌رسانی',
        detail: 'راه‌اندازی Telegram، Slack، Discord و موارد دیگر'
      },
      artifacts: {
        title: 'آرتیفکت‌ها',
        detail: 'مرور خروجی‌های تولیدشده'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'پنل جلسات',
        detail: 'جستجو، سنجاق کردن و مدیریت جلسات'
      },
      system: {
        title: 'پنل سیستم',
        detail: 'وضعیت گیت‌وی، گزارش‌ها، راه‌اندازی مجدد/به‌روزرسانی'
      },
      usage: {
        title: 'پنل مصرف',
        detail: 'توکن، هزینه و فعالیت مهارت‌ها'
      }
    },
    providerNavigate: 'پیمایش',
    providerSessions: 'جلسات',
    refresh: 'تازه‌سازی',
    refreshing: 'در حال تازه‌سازی...',
    noResults: 'هیچ نتیجهٔ مطابقی یافت نشد.',
    pinSession: 'سنجاق کردن جلسه',
    unpinSession: 'برداشتن سنجاق جلسه',
    exportSession: 'برونبری نشست',
    deleteSession: 'حذف نشست',
    noSessions: 'هنوز نشستی وجود ندارد.',
    gatewayRunning: 'دروازه پیام‌رسانی در حال اجراست',
    gatewayStopped: 'دروازه پیام‌رسانی متوقف شد',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · نشست‌های فعال ${count}`,
    restartGateway: 'راه‌اندازی مجدد دروازه',
    gatewayRestartFailed: 'راه‌اندازی مجدد دروازه ناموفق بود.',
    updateOpenAmer: 'به‌روزرسانی OpenAmer',
    actionRunning: 'در حال اجرا',
    actionDone: 'انجام شد',
    actionFailed: 'ناموفق',
    actionStartedWaiting: 'عملیات آغاز شد، در انتظار وضعیت...',
    loadingStatus: 'در حال بارگذاری وضعیت...',
    recentLogs: 'لاگ‌های اخیر',
    noLogs: 'هنوز لاگی بارگذاری نشده.',
    days: count => `${count}روز`,
    statSessions: 'نشست‌ها',
    statApiCalls: 'فراخوانی‌های API',
    statTokens: 'توکن‌های ورودی/خروجی',
    statCost: 'هزینه تخمینی',
    actualCost: cost => `واقعی ${cost}`,
    loadingUsage: 'در حال بارگذاری مصرف...',
    noUsage: period => `مصرفی در ${period} روز اخیر نبوده است.`,
    retry: 'تلاش مجدد',
    dailyTokens: 'توکن‌های روزانه',
    input: 'ورودی',
    output: 'خروجی',
    noDailyActivity: 'فعالیت روزانه‌ای وجود ندارد.',
    topModels: 'مدل‌های برتر',
    noModelUsage: 'هنوز مصرفی برای مدل‌ها ثبت نشده است.',
    topSkills: 'مهارت‌های برتر',
    noSkillActivity: 'هنوز فعالیتی از مهارت‌ها ثبت نشده است.',
    actions: count => `${count} کنش`,
    logFile: 'فایل لاگ',
    logLevel: 'سطح',
    logSearchPlaceholder: 'فیلتر خطوط لاگ...',
    maintenance: {
      runOps: 'تشخیص‌ها',
      doctor: 'اجرای عیب‌یاب',
      doctorDesc: 'بررسی سلامت نصب، پیکربندی و ارائه‌دهندگان',
      securityAudit: 'ممیزی امنیتی',
      securityAuditDesc: 'بررسی پیکربندی و مهارت‌ها برای تنظیمات پرخطر',
      backup: 'ایجاد پشتیبان',
      backupDesc: 'فشرده‌سازی پیکربندی، حافظه‌ها، مهارت‌ها و نشست‌ها',
      debugShare: 'اشتراک اشکال‌زدایی',
      debugShareDesc: 'بارگذاری گزارش پاک‌سازی‌شده + لاگ‌ها، دریافت پیوندهای اشتراکی (حذف خودکار در ۶ ساعت)',
      debugShareRunning: 'در حال بارگذاری گزارش اشکال‌زدایی...',
      debugShareLinks: 'پیوندهای اشتراک',
      debugShareFailed: 'اشتراک اشکال‌زدایی ناموفق بود',
      copyLink: 'کپی پیوند',
      linkCopied: 'پیوند کپی شد',
      curator: 'مدیر مهارت‌ها',
      curatorDesc: 'بازبینی پس‌زمینه که مهارت‌های قدیمی ساخته‌شده توسط عامل را بایگانی می‌کند',
      curatorPaused: 'متوقف',
      curatorActive: 'فعال',
      curatorDisabled: 'غیرفعال',
      curatorLastRun: when => `آخرین اجرا ${when}`,
      curatorNeverRan: 'هرگز اجرا نشده',
      pause: 'توقف',
      resume: 'ادامه',
      runNow: 'اجرای فوری',
      memoryData: 'داده‌های حافظه',
      memoryDataDesc: 'فایل‌های حافظه داخلی که در هر جلسه تزریق می‌شوند',
      memoryProvider: name => `ارائه‌دهنده فعال: ${name}`,
      builtinMemory: 'داخلی',
      memoryFile: 'حافظه عامل (MEMORY.md)',
      userFile: 'نمایه کاربر (USER.md)',
      bytes: size => size,
      empty: 'خالی',
      resetMemory: 'بازنشانی حافظه',
      resetUser: 'بازنشانی نمایه',
      resetAll: 'بازنشانی هر دو',
      resetConfirm: target => `${target} حذف شود؟ این کار قابل بازگشت نیست.`,
      resetDone: files => `${files} حذف شد.`,
      resetFailed: 'بازنشانی حافظه ناموفق بود',
      actionStarted: name => `${name} شروع شد — در حال دنبال کردن لاگ...`,
      actionFailed: name => `${name} شروع نشد`,
      running: 'در حال اجرا...',
      viewLog: 'لاگ عملیات'
    }
  },
  messaging: {
    search: 'جستجوی پیام‌ها...',
    loading: 'در حال بارگذاری پلتفرم‌های پیام‌رسان...',
    loadFailed: 'بارگذاری پلتفرم‌های پیام‌رسان ناموفق بود',
    states: {
      connected: 'متصل',
      connecting: 'در حال اتصال',
      disabled: 'غیرفعال',
      fatal: 'خطا',
      gateway_stopped: 'درگاه پیام‌رسان متوقف شد',
      not_configured: 'نیاز به تنظیمات',
      pending_restart: 'نیاز به راه‌اندازی مجدد',
      retrying: 'در حال تلاش مجدد',
      startup_failed: 'شروع ناموفق بود'
    },
    unknown: 'نامشخص',
    hintPendingRestart: 'برای اعمال این تغییر، درگاه را از نوار وضعیت مجدداً راه‌اندازی کنید.',
    hintGatewayStopped: 'برای اتصال، درگاه را از نوار وضعیت شروع کنید.',
    credentialsSet: 'اعتبارنامه‌ها تنظیم شدند',
    needsSetup: 'نیاز به تنظیمات',
    gatewayStopped: 'درگاه پیام‌رسان متوقف شد',
    getCredentials: 'دریافت اعتبارنامه‌ها',
    openSetupGuide: 'باز کردن راهنمای تنظیمات',
    required: 'الزامی',
    recommended: 'توصیه‌شده',
    advanced: count => `پیشرفته (${count})`,
    noTokenNeeded:
      'این پلتفرم در اینجا به توکن نیاز ندارد. از راهنمای راه‌اندازی بالا استفاده کنید، سپس آن را در پایین فعال کنید.',
    enabled: 'فعال',
    disabled: 'غیرفعال',
    unsavedChanges: 'تغییرات ذخیره‌نشده',
    saving: 'در حال ذخیره...',
    saveChanges: 'ذخیره تغییرات',
    saved: 'ذخیره شد',
    replaceValue: 'جایگزینی مقدار فعلی',
    openDocs: 'باز کردن مستندات',
    clearField: key => `پاک کردن ${key}`,
    enableAria: name => `فعال کردن ${name}`,
    disableAria: name => `غیرفعال کردن ${name}`,
    platformEnabled: name => `${name} فعال شد`,
    platformDisabled: name => `${name} غیرفعال شد`,
    restartToApply: 'این تغییر پس از راه‌اندازی مجدد درگاه اعمال می‌شود.',
    setupSaved: name => `راه‌اندازی ${name} ذخیره شد`,
    restartToReconnect: 'اعتبارنامه‌های جدید پس از راه‌اندازی مجدد درگاه اعمال می‌شوند.',
    keyCleared: key => `${key} پاک شد`,
    setupUpdated: name => `راه‌اندازی ${name} به‌روزرسانی شد.`,
    failedUpdate: name => `به‌روزرسانی ${name} ناموفق بود`,
    failedSave: name => `ذخیره ${name} ناموفق بود`,
    failedClear: key => `پاک کردن ${key} ناموفق بود`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'توکن ربات',
        help: 'یک ربات با @BotFather بسازید، سپس توکن دریافتی را جای‌گذاری کنید.',
        placeholder: 'جای‌گذاری توکن ربات تلگرام'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'شناسه‌های کاربران مجاز تلگرام',
        help: 'توصیه‌شده. شناسه‌های عددی جداشده با کاما از @userinfobot. بدون این، هر کسی می‌تواند به ربات شما پیام خصوصی بدهد.'
      },
      TELEGRAM_PROXY: {
        label: 'URL پروکسی',
        help: 'فقط در شبکه‌هایی لازم است که تلگرام مسدود شده.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'توکن ربات',
        help: 'در پورتال توسعه‌دهنده Discord یک برنامه بسازید، یک ربات اضافه کنید، سپس توکن آن را جای‌گذاری کنید.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'شناسه‌های کاربران مجاز Discord',
        help: 'توصیه‌شده. شناسه‌های کاربری Discord جداشده با کاما.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'سبک پاسخ',
        help: 'اول، همه یا خاموش.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'اجازه به همه کاربران Discord',
        help: 'فقط برای توسعه. وقتی فعال باشد، هر کسی می‌تواند بدون فهرست مجاز به ربات پیام خصوصی بدهد.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'شناسه کانال اصلی',
        help: 'کانالی که ربات پیام‌های خودکار (خروجی cron، یادآورها) را در آن می‌فرستد.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'نام کانال اصلی',
        help: 'نام نمایشی کانال اصلی در گزارش‌ها و خروجی وضعیت.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'اجازه به همه کاربران iMessage',
        help: 'وقتی فعال باشد، فهرست مجاز BlueBubbles نادیده گرفته می‌شود.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'اجازه به همه کاربران Mattermost'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'کانال اصلی'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'اجازه به همه کاربران QQ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'کانال اصلی QQ',
        help: 'کانال یا گروه پیش‌فرض برای ارسال cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'نام کانال اصلی QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'توکن ربات Slack',
        help: 'پس از نصب اپ Slack، از توکن ربات در OAuth & Permissions استفاده کنید.',
        placeholder: 'توکن ربات Slack را جای‌گذاری کنید'
      },
      SLACK_APP_TOKEN: {
        label: 'توکن اپ Slack',
        help: 'از توکن سطح اپ لازم برای Socket Mode استفاده کنید.',
        placeholder: 'توکن اپ Slack را جای‌گذاری کنید'
      },
      SLACK_ALLOWED_USERS: {
        label: 'شناسه‌های کاربری مجاز Slack',
        help: 'توصیه می‌شود. شناسه‌های کاربری Slack با کاما جدا شوند.'
      },
      MATTERMOST_URL: {
        label: 'URL سرور',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'توکن ربات'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'شناسه‌های کاربری مجاز',
        help: 'توصیه می‌شود. شناسه‌های کاربری Mattermost با کاما جدا شوند.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL هوم‌سرور',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'توکن دسترسی'
      },
      MATRIX_USER_ID: {
        label: 'شناسه کاربر ربات',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'شناسه‌های کاربر Matrix مجاز',
        help: 'توصیه می‌شود. شناسه‌های کاربر با قالب @user:server و جدا‌شده با کاما.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL پل Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL یک پل REST signal-cli در حال اجرا.'
      },
      SIGNAL_ACCOUNT: {
        label: 'شماره تلفن',
        help: 'شماره‌ای که در پل signal-cli شما ثبت شده است.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'کاربران مجاز Signal',
        help: 'توصیه می‌شود. شناسه‌های Signal جدا‌شده با کاما.'
      },
      WHATSAPP_ENABLED: {
        label: 'فعال‌سازی پل WhatsApp',
        help: 'به‌صورت خودکار توسط کلید زیر تنظیم می‌شود. مگر اینکه بدانید به آن نیاز دارید، تغییرش ندهید.'
      },
      WHATSAPP_MODE: {
        label: 'حالت پل'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'کاربران مجاز WhatsApp',
        help: 'توصیه می‌شود. شماره‌های تلفن یا شناسه‌های WhatsApp جدا‌شده با کاما.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'جستجوی وب‌هوک‌ها...',
    loading: 'در حال بارگذاری وب‌هوک‌ها...',
    loadFailed: 'بارگذاری وب‌هوک‌ها ناموفق بود',
    subscriptions: (count: number) => `اشتراک‌ها (${count})`,
    hint: 'پس از اجرای گیرنده، تغییرات اشتراک به‌صورت خودکار بارگذاری می‌شوند. اشتراک‌های غیرفعال رویدادهای ورودی را رد می‌کنند.',
    empty: 'هنوز هیچ اشتراک وبهوکی وجود ندارد.',
    disabledTitle: 'گیرنده وبهوک غیرفعال است',
    disabledBody:
      'وبهوک‌ها پلتفرم درگاه مستقل خود را دارند. برای پذیرش رویدادهای HTTP ورودی آن‌ها را اینجا فعال کنید؛ کانال‌های گفتگو فقط زمانی لازم هستند که یک اشتراک به تلگرام، دیسکورد، اسلک یا کانال دیگری ارسال کند.',
    enable: 'فعال‌سازی وبهوک‌ها',
    enabling: 'در حال فعال‌سازی...',
    enabled: (name: string) => `فعال: "${name}"`,
    disabled: (name: string) => `غیرفعال: "${name}"`,
    enableRow: 'فعال‌سازی',
    disableRow: 'غیرفعال‌سازی',
    delete: 'حذف',
    deleting: 'در حال حذف...',
    deleted: 'وبهوک حذف شد',
    deleteTitle: 'حذف وبهوک',
    deleteDescPrefix: 'این مورد برای همیشه حذف می‌شود ',
    deleteDescSuffix: '. این عمل قابل بازگشت نیست.',
    deleteFailed: (name: string) => `حذف "${name}" ناموفق بود`,
    toggleFailed: (name: string) => `به‌روزرسانی "${name}" ناموفق بود`,
    newSubscription: 'اشتراک جدید',
    restarting: 'درگاه در حال راه‌اندازی مجدد...',
    restartNeeded: 'وب‌هوک‌ها فعال هستند، اما برای آنلاین‌شدن گیرنده، گیت‌وی هنوز باید راه‌اندازی مجدد شود.',
    restartGateway: 'راه‌اندازی مجدد گیت‌وی',
    restartingGateway: 'در حال راه‌اندازی مجدد...',
    restartFailed: (detail: string) => `راه‌اندازی مجدد گیت‌وی ناموفق بود${detail}`,
    enabledRestarting: 'وب‌هوک‌ها فعال شدند؛ گیت‌وی در حال راه‌اندازی مجدد است...',
    all: '(همه)',
    deliverOnly: 'فقط تحویل',
    createdTitle: 'اشتراک ایجاد شد',
    createdSecretHint: 'همین حالا رمز را کپی کنید — فقط یک بار نمایش داده می‌شود.',
    webhookUrl: 'URL وبهوک',
    secretOnce: 'رمز (یک‌بار نمایش)',
    done: 'انجام شد',
    fieldName: 'نام',
    fieldNamePlaceholder: 'مثلاً github-push',
    fieldDescription: 'توضیحات',
    fieldDescriptionPlaceholder: 'این وب‌هوک چه کاری انجام می‌دهد (اختیاری)',
    fieldEvents: 'رویدادها',
    fieldEventsPlaceholder: 'با کاما جدا کنید، برای همه خالی بگذارید',
    fieldSkills: 'مهارت‌ها',
    fieldSkillsPlaceholder: 'نام مهارت‌ها با کاما جدا شوند (اختیاری)',
    fieldDeliver: 'تحویل به',
    fieldDeliverOnly: 'فقط محتوای داده را تحویل بده',
    fieldPrompt: 'پرامپت',
    fieldPromptPlaceholder: 'دستورالعمل عامل هنگام فعال شدن این وب‌هوک (اختیاری)',
    nameRequired: 'نام الزامی است',
    create: 'ایجاد',
    creating: 'در حال ایجاد...',
    created: 'ایجاد شد',
    createFailed: (detail: string) => `ایجاد ناموفق بود: ${detail}`,
    copy: 'کپی',
    deliverOptions: {
      log: 'گزارش',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ایمیل',
      github_comment: 'نظر گیت‌هاب'
    }
  },
  profiles: {
    close: 'بستن پروفایل‌ها',
    nameHint: 'حروف کوچک، ارقام، خط تیره و زیرخط. باید با حرف یا رقم شروع شود.',
    title: 'پروفایل‌ها',
    count: count => `${count} ${count === 1 ? 'نمایه' : 'نمایه‌ها'}`,
    search: 'جستجوی پروفایل‌ها...',
    loading: 'در حال بارگذاری پروفایل‌ها...',
    newProfile: 'پروفایل جدید',
    allProfiles: 'همه پروفایل‌ها',
    showAllProfiles: 'نمایش همه پروفایل‌ها',
    switchToProfile: name => `تغییر به ${name}`,
    manageProfiles: 'مدیریت پروفایل‌ها…',
    actionsFor: name => `عملیات برای ${name}`,
    color: 'رنگ…',
    colorFor: name => `رنگ برای ${name}`,
    setColor: color => `تنظیم رنگ ${color}`,
    autoColor: 'خودکار',
    noProfiles: 'هنوز پروفایلی وجود ندارد.',
    selectPrompt: 'یک پروفایل را برای مشاهده جزئیات آن انتخاب کنید.',
    refresh: 'بازخوانی پروفایل‌ها',
    refreshing: 'در حال بازخوانی پروفایل‌ها',
    default: 'پیش‌فرض',
    skills: count => `${count} ${count === 1 ? 'مهارت' : 'مهارت‌ها'}`,
    env: 'محیط',
    defaultBadge: 'پیش‌فرض',
    rename: 'تغییر نام',
    renameMenu: 'تغییر نام…',
    editSoul: 'ویرایش SOUL.md…',
    copySetup: 'کپی راه‌اندازی',
    copying: 'در حال کپی...',
    modelLabel: 'مدل',
    skillsLabel: 'مهارت‌ها',
    notSet: 'تنظیم نشده',
    soulDesc: 'دستور سیستمی و دستورالعمل‌های شخصیت تعبیه‌شده در این پروفایل.',
    soulOptional: 'اختیاری',
    soulPlaceholder: mode => `دستور سیستمی / شخصیت برای این پروفایل.
برای حفظ پیش‌فرض ${mode} خالی بگذارید.`,
    soulPlaceholderCloned: 'کلون‌شده',
    soulPlaceholderEmpty: 'خالی',
    unsavedChanges: 'تغییرات ذخیره‌نشده',
    loadingSoul: 'در حال بارگذاری SOUL.md...',
    emptySoul: 'SOUL.md خالی — شروع به نوشتن شخصیت کنید...',
    saving: 'در حال ذخیره...',
    saveSoul: 'ذخیره SOUL.md',
    deleteTitle: 'حذف پروفایل؟',
    deleteDescPrefix: 'این حذف می‌کند ',
    deleteDescMid: ' و پاک می‌کند پوشه ',
    deleteDescSuffix: ' را. این قابل بازگشت نیست.',
    deleting: 'در حال حذف...',
    createDesc: 'پروفایل‌ها محیط‌های مستقل OpenAmer هستند: پیکربندی، مهارت‌ها و SOUL.md جداگانه.',
    nameLabel: 'نام',
    cloneFrom: 'کلون از',
    cloneFromNone: 'هیچ (خالی)',
    cloneFromDesc: 'پیکربندی، مهارت‌ها و SOUL.md را از پروفایل منبع انتخاب‌شده کپی می‌کند.',
    cloneFromDefault: 'کلون از پیش‌فرض',
    cloneFromDefaultDesc: 'پیکربندی، مهارت‌ها و SOUL.md را از پروفایل پیش‌فرض شما کپی می‌کند.',
    invalidName: hint => `نام نامعتبر است. ${hint}`,
    nameRequired: 'نام الزامی است.',
    creating: 'در حال ایجاد...',
    createAction: 'ایجاد پروفایل',
    renameTitle: 'تغییر نام پروفایل',
    renameDescPrefix: 'تغییر نام، پوشه پروفایل و هر اسکریپت‌های پوششی را در ',
    renameDescSuffix: '.',
    newNameLabel: 'نام جدید',
    renaming: 'در حال تغییر نام...',
    created: 'پروفایل ایجاد شد',
    renamed: 'نام پروفایل تغییر کرد',
    deleted: 'پروفایل حذف شد',
    setupCopied: 'دستور راه‌اندازی کپی شد',
    soulSaved: 'SOUL.md ذخیره شد',
    failedLoad: 'بارگذاری پروفایل‌ها ناموفق بود',
    failedDelete: 'حذف پروفایل ناموفق بود',
    failedCopy: 'کپی فرمان راه‌اندازی ناموفق بود',
    failedLoadSoul: 'بارگذاری SOUL.md ناموفق بود',
    failedSaveSoul: 'ذخیره SOUL.md ناموفق بود',
    failedCreate: 'ایجاد پروفایل ناموفق بود',
    failedRename: 'تغییر نام پروفایل ناموفق بود'
  },
  cron: {
    close: 'بستن کرون',
    title: 'کارهای زمان‌بندی‌شده',
    count: count => `${count} ${count === 1 ? 'کار' : 'کارها'}`,
    search: 'جستجوی کارهای کرون...',
    loading: 'در حال بارگذاری کارهای کرون...',
    states: {
      enabled: 'فعال',
      scheduled: 'زمان‌بندی‌شده',
      running: 'در حال اجرا',
      paused: 'مکث‌شده',
      disabled: 'غیرفعال',
      error: 'خطا',
      completed: 'تکمیل‌شده'
    },
    deliveryLabels: {
      local: 'این دسکتاپ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ایمیل'
    },
    scheduleLabels: {
      daily: 'روزانه',
      weekdays: 'روزهای کاری',
      weekly: 'هفتگی',
      monthly: 'ماهانه',
      hourly: 'ساعتی',
      'every-15-minutes': 'هر ۱۵ دقیقه',
      custom: 'سفارشی'
    },
    scheduleHints: {
      daily: 'هر روز ساعت ۹:۰۰ صبح',
      weekdays: 'دوشنبه تا جمعه ساعت ۹:۰۰ صبح',
      weekly: 'هر دوشنبه ساعت ۹:۰۰ صبح',
      monthly: 'اولین روز هر ماه ساعت ۹:۰۰ صبح',
      hourly: 'در ابتدای هر ساعت',
      'every-15-minutes': 'هر ۱۵ دقیقه',
      custom: 'نگارش Cron یا زبان طبیعی'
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
    dayFallback: value => `روز ${value}`,
    everyDayAt: time => `هر روز ساعت ${time}`,
    weekdaysAt: time => `روزهای هفته ساعت ${time}`,
    everyDayOfWeekAt: (day, time) => `هر ${day} در ساعت ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ماهانه در روز ${dayOfMonth} ساعت ${time}`,
    topOfHour: 'در ابتدای هر ساعت',
    everyHourAt: minute => `هر ساعت در :${minute}`,
    newCron: 'کران جدید',
    emptyDescNew:
      'یک پرامپت را برای اجرا با عبارت کران زمان‌بندی کنید. OpenAmer آن را اجرا می‌کند و نتایج را به مقصدی که انتخاب می‌کنید می‌رساند.',
    emptyDescSearch: 'جستجوی گسترده‌تری امتحان کنید.',
    emptyTitleNew: 'هنوز کار زمان‌بندی‌شده‌ای نیست',
    emptyTitleSearch: 'موردی یافت نشد',
    last: 'آخرین:',
    next: 'بعدی:',
    noRuns: 'هنوز اجرایی انجام نشده',
    manage: 'مدیریت',
    showRuns: 'نمایش اجراها',
    hideRuns: 'پنهان کردن اجراها',
    runHistory: 'تاریخچه اجرا',
    actionsFor: title => `اقدامات برای ${title}`,
    actionsTitle: 'اقدامات کار کرون',
    resume: 'از سرگیری کرون',
    pause: 'توقف کرون',
    resumeTitle: 'از سرگیری',
    pauseTitle: 'توقف',
    triggerNow: 'اجرای فوری',
    edit: 'ویرایش کرون',
    deleteTitle: 'حذف کار کرون؟',
    deleteDescPrefix: 'این مورد باعث حذف ',
    deleteDescSuffix: ' برای همیشه می‌شود. اجرای آن بلافاصله متوقف می‌شود.',
    deleting: 'در حال حذف...',
    resumed: 'کرون از سر گرفته شد',
    paused: 'کرون متوقف شد',
    triggered: 'کرون اجرا شد',
    deleted: 'کرون حذف شد',
    created: 'کرون ایجاد شد',
    updated: 'کرون به‌روزرسانی شد',
    failedLoad: 'بارگذاری کارهای کرون ناموفق بود',
    failedUpdate: 'به‌روزرسانی کار کرون ناموفق بود',
    failedTrigger: 'اجرای کار کرون ناموفق بود',
    failedDelete: 'حذف کار کران ناموفق بود',
    failedSave: 'ذخیره کار کران ناموفق بود',
    editTitle: 'ویرایش وظیفه cron',
    createTitle: 'وظیفه cron جدید',
    editDesc: 'زمان‌بندی، دستور یا مقصد تحویل را به‌روزرسانی کنید. تغییرات در اجرای بعدی اعمال می‌شود.',
    createDesc:
      'دستوری را برای اجرای خودکار زمان‌بندی کنید. از نحو cron یا عبارتی طبیعی مثل «هر ۱۵ دقیقه» استفاده کنید.',
    nameLabel: 'نام',
    namePlaceholder: 'خلاصه صبحگاهی',
    promptLabel: 'دستور',
    promptPlaceholder: 'رشته‌های خوانده‌نشده Slack را خلاصه کن و ۵ مورد برتر را برایم ایمیل کن...',
    frequencyLabel: 'تکرار',
    deliverLabel: 'تحویل به',
    deliverNeedsHomeChannel: 'ابتدا یک کانال اصلی تعیین کنید',
    modelLabel: 'مدل',
    modelDefault: 'پیش‌فرض (مدل سراسری)',
    customScheduleLabel: 'زمان‌بندی سفارشی',
    customPlaceholder: '0 9 * * * یا روزهای کاری ساعت ۹ صبح',
    customHint: 'عبارت cron، یا عباراتی مثل «هر ساعت» یا «روزهای کاری ساعت ۹ صبح».',
    optional: 'اختیاری',
    promptRequired: 'دستور الزامی است.',
    promptScheduleRequired: 'دستور و زمان‌بندی الزامی هستند.',
    scheduleRequired: 'زمان‌بندی الزامی است.',
    scriptOnlyEditHint: 'کار فقط اسکریپتی (بدون پرامپت هوش مصنوعی). شناسه کار:',
    saveChanges: 'ذخیره تغییرات',
    createAction: 'ایجاد cron',
    tabs: {
      jobs: 'کارها',
      blueprints: 'الگوها'
    },
    blueprints: {
      tab: 'الگوها',
      startFrom: 'شروع از',
      custom: 'سفارشی',
      subtitle: 'اتوماسیون‌های آماده',
      dialogDesc: 'جزئیات را کامل کنید و زمان‌بندی کنید.',
      scheduleIt: 'زمان‌بندی کنید',
      scheduling: 'در حال زمان‌بندی...',
      scheduled: 'الگو زمان‌بندی شد',
      loading: 'در حال بارگذاری الگوها...',
      failedLoad: 'بارگذاری الگوها ناموفق بود',
      emptyTitle: 'الگویی در دسترس نیست',
      emptyDesc: 'هیچ الگوی اتوماسیونی روی این بک‌اند در دسترس نیست.'
    },
    runOk: 'تأیید',
    runFailed: 'ناموفق'
  },
  artifacts: {
    search: 'جستجوی آرتیفکت‌ها...',
    refresh: 'به‌روزرسانی آرتیفکت‌ها',
    refreshing: 'در حال به‌روزرسانی آرتیفکت‌ها...',
    indexing: 'در حال نمایه‌سازی آثار اخیر جلسه',
    tabAll: 'همه',
    tabImages: 'تصاویر',
    tabFiles: 'فایل‌ها',
    tabLinks: 'پیوندها',
    noArtifactsTitle: 'هیچ اثری یافت نشد',
    noArtifactsDesc: 'تصاویر تولیدشده و خروجی‌های فایل هنگام تولید توسط جلسه‌ها اینجا نمایش داده می‌شوند.',
    failedLoad: 'بارگذاری آثار ناموفق بود',
    openFailed: 'باز کردن ناموفق بود',
    itemsImage: 'تصاویر',
    itemsLink: 'پیوندها',
    itemsFile: 'فایل‌ها',
    itemsGeneric: 'موارد',
    zero: '۰',
    rangeOf: (start, end, total) => `${start}-${end} از ${total}`,
    goToPage: (itemLabel, page) => `رفتن به ${itemLabel} صفحه ${page}`,
    colTitleLink: 'عنوان پیوند',
    colTitleFile: 'نام',
    colTitleDefault: 'عنوان / نام',
    colLocationLink: 'URL',
    colLocationFile: 'مسیر',
    colLocationDefault: 'مکان',
    colSession: 'جلسه',
    kindImage: 'تصویر',
    kindFile: 'فایل',
    kindLink: 'پیوند',
    chat: 'گفتگو',
    copyUrl: 'کپی URL',
    copyPath: 'کپی مسیر'
  },
  sidebar: {
    nav: {
      'new-session': 'جلسه جدید',
      skills: 'قابلیت‌ها',
      messaging: 'پیام‌رسانی',
      artifacts: 'ساخته‌ها'
    },
    searchAria: 'جستجوی جلسه‌ها',
    searchPlaceholder: 'جستجوی جلسه‌ها…',
    clearSearch: 'پاک کردن جستجو',
    noMatch: query => `هیچ نشست با «${query}» مطابقت ندارد.`,
    results: 'نتایج',
    pinned: 'سنجاق‌شده‌ها',
    sessions: 'نشست‌ها',
    cronJobs: 'کرون‌جاب‌ها',
    groupAriaGrouped: 'نمایش نشست‌ها به صورت یک لیست واحد',
    groupAriaUngrouped: 'گروه‌بندی نشست‌ها بر اساس فضای کاری',
    showProjects: 'نمایش پروژه‌ها',
    showSessions: 'نمایش نشست‌ها',
    groupTitleGrouped: 'لغو گروه‌بندی نشست‌ها',
    groupTitleUngrouped: 'گروه‌بندی بر اساس فضای کاری',
    allPinned: 'همه موارد اینجا سنجاق شده‌اند. برای نمایش در اخیرها، یک چت را از حالت سنجاق خارج کنید.',
    shiftClickHint: 'برای سنجاق کردن، Shift و کلیک را روی چت بزنید',
    noWorkspace: 'بدون فضای کاری',
    noProject: 'بدون پروژه',
    projectEmpty: 'هنوز نشستی وجود ندارد',
    noSessions: 'هنوز نشستی وجود ندارد',
    projects: {
      sectionLabel: 'پروژه‌ها',
      newButton: 'پروژه جدید',
      createTitle: 'پروژه جدید',
      createDesc: 'یک نام برای فضای کاری انتخاب کرده و یک یا چند پوشه اضافه کنید.',
      renameTitle: 'تغییر نام پروژه',
      addFolderTitle: 'افزودن پوشه',
      namePlaceholder: 'مثلاً Skunkworks',
      foldersLabel: 'پوشه‌ها',
      ideaLabel: 'ایده',
      ideaPlaceholder: 'این پروژه درباره چیست؟ (در IDEA.md ذخیره می‌شود)',
      ideaGenerate: 'تولید ایده',
      ideaGenerating: 'در حال تولید…',
      ideaShuffle: 'تصادفی‌سازی قالب‌ها',
      noFolders: 'هنوز پوشه‌ای اضافه نشده.',
      addFolder: 'افزودن پوشه',
      primaryBadge: 'اصلی',
      removeFolder: 'حذف',
      create: 'ایجاد',
      menu: 'عملیات پروژه',
      menuRename: 'تغییر نام',
      menuAppearance: 'ظاهر',
      noColor: 'بدون رنگ',
      menuAddFolder: 'افزودن پوشه',
      menuSetActive: 'فعال کردن',
      menuDelete: 'حذف',
      reveal: 'نمایش در پوشه',
      copyPath: 'کپی مسیر',
      removeFromSidebar: 'پنهان کردن از نوار کناری',
      createFailed: 'ایجاد پروژه ممکن نشد',
      staleBackend:
        'برای ایجاد پروژه، بک‌اند OpenAmer را به‌روزرسانی کنید — بک‌اند شما از این اپ دسکتاپ قدیمی‌تر است (تنظیمات → به‌روزرسانی‌ها → بک‌اند).',
      deleteConfirm:
        'این کار پروژهٔ ذخیره‌شده را از OpenAmer حذف می‌کند. فایل‌ها، مخازن git و worktreeها دست‌نخورده می‌مانند.',
      startWork: 'worktree جدید',
      newWorktreeTitle: 'worktree جدید',
      newWorktreeDesc: 'نام شاخهٔ این ورک‌تری را وارد کنید.',
      branchPlaceholder: 'مثلاً my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'جستجوی شاخه‌ها…',
      baseBranchNone: 'شاخه‌ای یافت نشد',
      startWorkFailed: 'ایجاد ورک‌تری ناموفق بود',
      convertBranch: 'تبدیل یک شاخه…',
      convertBranchTitle: 'تبدیل یک شاخه',
      convertBranchDesc: 'شاخه‌های فعال را باز کنید، یا برای شاخهٔ آزاد یک ورک‌تری بسازید.',
      convertBranchPlaceholder: 'جستجوی شاخه‌ها…',
      convertBranchInstead: 'تبدیل یک شاخهٔ موجود',
      branchOpenExisting: 'باز کردن',
      branchSwitchHome: 'رفتن به خانه',
      branchCreateWorktree: 'ورک‌تری جدید',
      branchesLoading: 'بارگذاری شاخه‌ها…',
      noBranches: 'شاخه‌ای یافت نشد',
      removeWorktree: 'حذف ورک‌تری',
      removeWorktreeFailed: 'حذف ورک‌تری ممکن نشد (تغییرات ثبت‌نشده؟)',
      removeWorktreeConfirm:
        'آن را از گیت حذف کنید (پوشهٔ ورک‌تری حذف می‌شود؛ شاخه باقی می‌ماند)، یا فقط مسیر را از نوار کناری پنهان کنید و ورک‌تری را روی دیسک نگه دارید.',
      removeWorktreeDirty:
        'این ورک‌تری تغییرات ثبت‌نشده دارد. به‌اجبار حذفش کنید (آن تغییرات دور ریخته می‌شوند)، یا فقط مسیر را پنهان کنید و روی دیسک نگه دارید.',
      forceRemove: 'حذف اجباری',
      enter: label => `باز کردن ${label}`,
      reorder: label => `تغییر ترتیب ${label}`,
      toggle: label => `تغییر وضعیت ${label} جلسات`,
      back: 'همهٔ پروژه‌ها'
    },
    newSessionIn: label => `نشست جدید در ${label}`,
    showMoreIn: (count, label) => `نمایش ${count} مورد دیگر در ${label}`,
    loading: 'در حال بارگذاری…',
    loadMore: 'بارگذاری بیشتر',
    loadCount: step => `بارگذاری ${step} مورد بیشتر`,
    row: {
      pin: 'سنجاق',
      unpin: 'برداشتن سنجاق',
      copyId: 'کپی شناسه',
      export: 'خروجی',
      branchFrom: 'انشعاب',
      rename: 'تغییر نام',
      archive: 'بایگانی',
      newWindow: 'پنجرهٔ جدید',
      hideTabBar: 'پنهان کردن نوار زبانه‌ها',
      openInNewTab: 'باز کردن در زبانهٔ جدید',
      openInSplit: 'باز کردن در نمای تقسیم‌شده',
      copyIdFailed: 'کپی شناسهٔ نشست ممکن نشد',
      actionsFor: title => `کنش‌ها برای ${title}`,
      sessionActions: 'کنش‌های نشست',
      sessionRunning: 'نشست در حال اجراست',
      needsInput: 'به ورودی شما نیاز دارد',
      waitingForAnswer: 'در انتظار پاسخ شما',
      finishedUnread: 'پایان‌یافته — خوانده‌نشده',
      backgroundRunning: 'کار پس‌زمینه در حال اجراست',
      handoffOrigin: platform => `واگذارشده از ${platform}`,
      ownedByProfile: profile => `نمایه: ${profile}`,
      renamed: 'تغییر نام داده شد',
      renameFailed: 'تغییر نام ناموفق بود',
      renameTitle: 'تغییر نام نشست',
      renameDesc: 'یک عنوان به‌یادماندنی برای این گفتگو بگذارید. برای پاک کردن خالی بگذارید.',
      untitledPlaceholder: 'نشست بدون عنوان',
      untitledChat: id => `گفتگو ${id}`,
      ageNow: 'اکنون',
      ageDay: 'روز',
      ageHour: 'ساعت',
      ageMin: 'م'
    },
    dateDivider: {
      today: 'امروز زودتر',
      yesterday: 'دیروز',
      thisWeek: 'اوایل این هفته',
      lastWeek: 'هفته گذشته',
      thisMonth: 'اوایل این ماه'
    }
  },
  composer: {
    message: 'پیام',
    wakingProfile: profile => `در حال بیدار شدن ${profile}…`,
    placeholderStarting: 'در حال شروع OpenAmer...',
    placeholderReconnecting: 'اتصال مجدد به OpenAmer…',
    placeholderFollowUp: 'ارسال پیگیری',
    newSessionPlaceholders: [
      'چه چیزی می‌سازیم؟',
      'به OpenAmer وظیفه بدهید',
      'چه در ذهن دارید؟',
      'نیاز خود را شرح دهید',
      'به چه چیزی بپردازیم؟',
      'هر چیزی بپرسید',
      'با یک هدف شروع کنید'
    ],
    followUpPlaceholders: [
      'پیگیری بفرستید',
      'زمینه بیشتری اضافه کنید',
      'درخواست را دقیق‌تر کنید',
      'قدم بعدی؟',
      'ادامه دهید',
      'بیشتر پیش ببرید',
      'تنظیم یا ادامه'
    ],
    startVoice: 'شروع گفتگوی صوتی',
    queueMessage: 'پیام در صف',
    steer: 'هدایت اجرای فعلی',
    stop: 'توقف',
    send: 'ارسال',
    speaking: 'در حال صحبت',
    transcribing: 'در حال رونویسی',
    thinking: 'در حال فکر کردن',
    muted: 'بی‌صدا',
    listening: 'در حال گوش دادن',
    muteMic: 'بی‌صدا کردن میکروفون',
    unmuteMic: 'فعال کردن میکروفون',
    stopListening: 'توقف گوش دادن و ارسال',
    stopShort: 'توقف',
    endConversation: 'پایان گفتگوی صوتی',
    endShort: 'پایان',
    stopDictation: 'توقف دیکته',
    transcribingDictation: 'در حال رونویسی دیکته',
    voiceDictation: 'دیکته صوتی',
    speakReplies: 'خواندن پاسخ‌ها با صدای بلند',
    stopSpeakingReplies: 'توقف خواندن پاسخ‌ها با صدای بلند',
    lookupLoading: 'در حال جستجو…',
    lookupNoMatches: 'موردی یافت نشد.',
    lookupTry: 'امتحان کنید',
    lookupOr: 'یا',
    commonCommands: 'دستورهای رایج',
    hotkeys: 'کلیدهای میانبر',
    helpFooter: 'پنل کامل را باز می‌کند · بک‌اسپیس می‌بندد',
    commandDescs: {
      '/help': 'فهرست کامل دستورها + کلیدهای میانبر',
      '/clear': 'شروع یک نشست جدید',
      '/resume': 'ادامه یک نشست قبلی',
      '/details': 'کنترل سطح جزئیات رونوشت',
      '/copy': 'کپی انتخاب یا آخرین پیام دستیار',
      '/quit': 'خروج از OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'ارجاع به فایل‌ها، پوشه‌ها، URLها، Git',
      'composer.slash': 'پالت دستورهای اسلش',
      'composer.help': 'این راهنمای سریع (حذف برای بستن)',
      'composer.sendNewline': 'ارسال · شیفت+اینتر برای خط جدید',
      'composer.sendQueued': 'ارسال نوبت بعدی در صف',
      'keybinds.openPanel': 'همه میانبرهای صفحه‌کلید',
      'composer.cancel': 'بستن پاپ‌اور · لغو اجرا',
      'composer.history': 'چرخش بازشو / تاریخچه'
    },
    attachUrlTitle: 'پیوست URL',
    attachUrlDesc: 'OpenAmer صفحه را دریافت می‌کند و آن را به‌عنوان زمینه برای این نوبت لحاظ می‌کند.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'شامل URL کامل، مثلاً ',
    attach: 'پیوست',
    queued: count => `${count} در صف`,
    queuedPaused: count => `${count} در صف — متوقف`,
    attachmentOnly: 'نوبت فقط با پیوست',
    emptyTurn: 'نوبت خالی',
    attachments: count => `${count} ${count === 1 ? 'پیوست' : 'پیوست‌ها'}`,
    editingInComposer: 'ویرایش در کادر نوشتن',
    editingQueuedInComposer: 'ویرایش نوبت در صف در کادر نوشتن',
    queueEdit: 'ویرایش',
    queueSendNext: 'بعدی',
    queueSend: 'ارسال',
    queueDelete: 'حذف',
    queueResume: 'ادامه',
    queueResumeTip: 'با «توقف» متوقف شد — ارسال نوبت‌های در صف را ادامه دهید',
    queueStuckTitle: 'پیام در صف ارسال نشد',
    queueStuckBody: 'ارسال یک نوبت در صف مدام شکست می‌خورد. هنوز در صف است — دوباره برای ارسال تلاش کنید.',
    previewUnavailable: 'پیش‌نمایش در دسترس نیست',
    previewLabel: label => `پیش‌نمایش ${label}`,
    couldNotPreview: label => `امکان پیش‌نمایش ${label} نبود`,
    removeAttachment: label => `حذف ${label}`,
    dictating: 'در حال دیکته',
    preparingAudio: 'آماده‌سازی صدا',
    speakingResponse: 'در حال گفتن پاسخ',
    readingAloud: 'خواندن با صدای بلند',
    themeSuggestions: 'پیشنهادهای تم میزکار',
    noMatchingThemes: 'تمی مطابق پیدا نشد.',
    themeTryPre: 'امتحان کنید ',
    themeTryPost: '.',
    attachLabel: 'پیوست',
    files: 'فایل‌ها…',
    folder: 'پوشه…',
    images: 'تصاویر…',
    pasteImage: 'چسباندن تصویر',
    url: 'نشانی…',
    promptSnippets: 'قطعه‌های پرامپت…',
    tipPre: 'نکته: تایپ کنید ',
    tipPost: ' برای ارجاع درون‌خطی به فایل‌ها.',
    snippetsTitle: 'قطعه‌های پرامپت',
    snippetsDesc: 'یک پرامپت شروع انتخاب کنید تا در کادر نوشتن قرار گیرد.',
    dropFiles: 'فایل‌ها را برای پیوست رها کنید.',
    dropSession: 'برای پیوند این گفتگو رها کنید',
    snippets: {
      codeReview: {
        label: 'بازبینی کد',
        description: 'تغییر فعلی را برای رگرسیون‌ها، موارد لبه جامانده و تست‌های گمشده بررسی کنید.',
        text: 'لطفاً این را برای باگ‌ها، رگرسیون‌ها و تست‌های گمشده بررسی کنید.'
      },
      implementationPlan: {
        label: 'برنامه پیاده‌سازی',
        description: 'قبل از تغییر کد، رویکرد خود را ترسیم کنید تا تغییرات متمرکز بماند.',
        text: 'لطفاً پیش از تغییر کد، یک برنامه پیاده‌سازی مختصر تهیه کنید.'
      },
      explainThis: {
        label: 'توضیح دهید',
        description: 'نحوه عملکرد کد انتخاب شده را شرح داده و به فایل‌های کلیدی لینک دهید.',
        text: 'لطفاً توضیح دهید این چگونه کار می‌کند و مرا به فایل‌های کلیدی راهنمایی کنید.'
      }
    },
    promptLab: {
      title: 'آزمایشگاه پرامپت',
      description: 'جستجو کنید، بر اساس موضوع مرور کنید، یا پرامپت‌های خودتان را ذخیره کنید.',
      searchPlaceholder: 'یافتن پرامپت‌ها',
      saved: 'پرامپت‌های ذخیره‌شده',
      savedEmpty: 'هنوز پرامپت ذخیره‌شده‌ای ندارید',
      topicsTitle: 'موضوعات',
      showLess: 'نمایش کمتر',
      showMore: 'نمایش بیشتر',
      filterAll: 'همه',
      filterCore: 'OpenAmer',
      filterOwn: 'مال من',
      empty: 'هیچ پرامپتی مطابقت ندارد',
      emptyHint: 'موضوع دیگری انتخاب کنید یا جستجو را پاک کنید.',
      newPrompt: 'پرامپت جدید',
      newPromptTitle: 'عنوان',
      newPromptBody: 'متن پرامپت با [جای‌نگهدارها]',
      savePrompt: 'ذخیره پرامپت',
      cancelPrompt: 'لغو',
      bookmark: 'نشانک پرامپت',
      unsavePrompt: 'حذف نشانک',
      removePrompt: 'حذف پرامپت',
      suggestedByCore: 'پیشنهادشده توسط OpenAmer',
      createdByYou: 'ساخته‌شده توسط شما',
      insertHint: 'روی یک پرامپت آن را در کادر نوشتن درج می‌کند',
      topics: {
        analyze: 'تحلیل',
        ask: 'پرسش',
        assist: 'کمک',
        followUp: 'پیگیری',
        code: 'کد',
        create: 'ایجاد',
        edit: 'ویرایش',
        learn: 'یادگیری',
        optimize: 'بهینه‌سازی',
        personalize: 'شخصی‌سازی',
        prepare: 'آماده‌سازی',
        troubleshoot: 'عیب‌یابی'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'مقایسه تحلیل مبتنی بر هوش مصنوعی با تحلیل دستی برای [هدف]: نقاط قوت، نقاط کور و اینکه کدام روش در کدام مورد برنده است.',
          title: 'مقایسه هوش مصنوعی با تحلیل دستی'
        },
        'compare-options': {
          body: 'فهرست مزایا و معایب [گزینه A] و [گزینه B] برای [پروژه] بر اساس همان معیارها، سپس یکی را با دلیل پیشنهاد دهید.',
          title: 'مقایسه گزینه‌های A و B'
        },
        'compare-history': {
          body: 'مقایسه عملکرد [پروژه‌ها یا رویکردها] در طول [محدوده زمانی] و استخراج درسی که هنوز معتبر است.',
          title: 'مقایسه عملکرد گذشته'
        },
        'summarize-differences': {
          body: 'خلاصه‌سازی تفاوت‌های کلیدی بین [ابزار 1] و [ابزار 2] برای [موارد استفاده] در جدول: قابلیت، هزینه، تلاش، ریسک.',
          title: 'خلاصه تفاوت‌های ابزار'
        },
        'root-cause': {
          body: 'تحلیل [علائم] و جدا کردن علت اصلی از اثر جانبی. برای هر فرض، چک را نام ببرید که آن را رد می‌کند.',
          title: 'جدا کردن علت از علامت'
        },
        'measure-claim': {
          body: 'ادعای من [ادعا] است. اندازه‌گیری دقیق را تعریف کنید که آن را ثابت یا رد کند، سپس آن را اجرا کنید و عدد را گزارش دهید.',
          title: 'ادعا را به اندازه‌گیری تبدیل کنید'
        },
        'clarify-scope': {
          body: 'قبل از اجرای [کار]، پنج سؤال را بپرسید که پاسخ‌هایشان بیشترین تأثیر را بر طراحی دارند.',
          title: 'قبل از ساخت، روشن کنید'
        },
        'challenge-assumptions': {
          body: 'هر فرضی که این طرح درباره [منطقه] دارد را فهرست کنید. مشخص کنید کدام تأیید شده و کدام حدس است.',
          title: 'افشا کردن فرضیات مخفی'
        },
        'whats-missing': {
          body: 'چه چیزی در اینجا برای اعلام تکمیل [هدف] کم است؟ شکاف‌های شواهد، تست‌ها، مستندات و مدیریت خطا را جداگانه نام ببرید.',
          title: 'چه چیزی هنوز کم است'
        },
        'decision-record': {
          body: 'یک رکورد تصمیم کوتاه برای [تصمیم] بنویسید: زمینه، گزینه‌های مورد بررسی، انتخاب، پیامدها و چه چیزی آن را برعکس می‌کند.',
          title: 'نوشتن رکورد تصمیم'
        },
        'second-opinion': {
          body: 'به عنوان یک بازبین شکاک از [طرح یا کد] عمل کنید. اولین نقطه شکست را پیش‌بینی کنید و کمترین محافظ را در برابر آن پیشنهاد دهید.',
          title: 'دریافت نظر دوم'
        },
        'plan-my-day': {
          body: 'کارهای باز در این پروژه را بر اساس تأثیر مرتب کنید و سه کاری را که باید امروز انجام دهم انتخاب کنید، با دلیل هر کدام.',
          title: 'برنامه‌ریزی روز من'
        },
        'summarize-thread': {
          body: 'این گفتگو را خلاصه کنید: تصمیمات گرفته‌شده، سوالات باز و چه اتفاقی بعدی می‌افتد. در کمتر از 150 کلمه.',
          title: 'خلاصه این رشته'
        },
        'draft-reply': {
          body: 'پاسخ کوتاه، واقعی، بدون پر کردن را برای [پیام] در صدای من پیش‌نویس کنید. یک چیز که هنوز از آن‌ها نیاز دارم را نام ببرید.',
          title: 'پیش‌نویس پاسخ'
        },
        checklist: {
          body: '[هدف] را به یک چک‌لیست مرتب با گام تأیید برای هر مورد تبدیل کنید، تا هیچ چیز بدون شواهد علامت‌گذاری نشود.',
          title: 'این را به چک‌لیست تبدیل کنید'
        },
        'meeting-notes': {
          body: 'این یادداشت‌ها را به موارد عملی با مالک و گام بعدی تبدیل کنید، سپس مواردی که هنوز تصمیم‌گیری نشده‌اند را فهرست کنید.',
          title: 'یادداشت‌ها به اقدامات'
        },
        'resume-work': {
          body: 'وضعیت فعلی این پروژه را بخوانید و دقیقاً بگویید کجا متوقف شدیم، چه چیزی تأیید شده و گام بعدی چیست.',
          title: 'ادامه از جایی که متوقف شدیم'
        },
        'find-open-todos': {
          body: 'در این پروژه به دنبال TODO، FIXME و مسیرهای نیمه‌تمام بگردید، سپس آن‌ها را بر اساس ریسک در صورت بی‌توجهی رتبه‌بندی کنید.',
          title: 'یافتن انتهای باز'
        },
        'recap-session': {
          body: 'آخرین جلسه در مورد [موضوع] را خلاصه کنید: چه چیزی در دیسک تغییر کرد، چه چیزی فقط ادعا شد و چه چیزی هنوز نیاز به اثبات دارد.',
          title: 'خلاصه آخرین جلسه'
        },
        'catch-up-changes': {
          body: 'به من نشان دهید چه چیزی در این مخزن از [تاریخ یا commit] تغییر کرده و تغییرات رفتار را از بازسازی و قالب‌بندی جدا کنید.',
          title: 'به‌روزرسانی تغییرات'
        },
        'restore-context': {
          body: 'سازماندهی مجدد زمینه‌ام برای [کار] از مخزن و یادداشت‌ها: چه کاری انجام می‌دهد، چگونه تست می‌شود و کجا معمولاً شکست می‌خورد.',
          title: 'بازیابی زمینه‌ام'
        },
        'code-review': {
          body: 'تغییر فعلی را برای رگرسیون، موارد حاشیه‌ای حذف‌شده و تست‌های گمشده بررسی کنید. یافته‌ها را بر اساس شدت، همراه با فایل و خط گزارش دهید.',
          title: 'بازبینی کد'
        },
        'implementation-plan': {
          body: 'یک برنامه پیاده‌سازی کوتاه قبل از لمس کد بنویسید: فایل‌ها، ترتیب تغییرات، ریسک‌ها و چگونگی تأیید هر گام.',
          title: 'برنامه پیاده‌سازی'
        },
        'explain-this': {
          body: 'شرح دهید چگونه این کار می‌کند و من را به فایل‌های کلیدی هدایت کنید: نقطه ورودی، جریان داده و بخش غیر واضح.',
          title: 'این کد را توضیح دهید'
        },
        'write-tests': {
          body: 'تست‌های مورد نیاز این تغییر را بنویسید، از جمله یک تست که قبل از رفع اشکال شکست می‌خورد. آن‌ها را اجرا کنید و خروجی را نشان دهید.',
          title: 'نوشتن تست‌های ناقص'
        },
        'find-bug': {
          body: 'پیدا کردن علت رخ دادن [symptom]. هر بار یک فرضیه بسازید، آن را با اندازه‌گیری ثابت یا رد کنید و تنها پس از آن کد را تغییر دهید.',
          title: 'پیدا کردن باگ'
        },
        'tighten-diff': {
          body: 'کاهش این تغییر به کوچک‌ترین diffی که مشکل را حل می‌کند. مواردی که حذف می‌کنید و دلیل آن را لیست کنید.',
          title: 'کوچک نگه داشتن diff'
        },
        'scaffold-feature': {
          body: 'ساخت اسکلت (Scaffold) ویژگی [feature] از ابتدا تا انتها: مدل داده، نقطه ورود، تست‌ها و مستندات. نام هر فایلی که می‌سازید را ذکر کنید.',
          title: 'ساخت اسکلت یک ویژگی'
        },
        'write-readme': {
          body: 'نوشتن یک README برای این پروژه: کاربرد آن، نحوه اجرا، نحوه تایید عملکرد و محدودیت‌های شناخته شده.',
          title: 'نوشتن README'
        },
        'api-endpoint': {
          body: 'افزودن یک endpoint برای [resource]: مسیر، اعتبارسنجی، موارد خطا و یک تست برای هر مورد. از الگوهای موجود پیروی کنید.',
          title: 'افزودن یک endpoint'
        },
        'ui-component': {
          body: 'ساخت [component] با استفاده از primitives موجود: حالت‌های در حال بارگذاری، خالی، خطا و پر، به همراه دسترسی از طریق کیبورد.',
          title: 'ساخت یک کامپوننت UI'
        },
        'sample-data': {
          body: 'تولید داده‌های نمونه واقع‌گرایانه برای [entity]: ۲۰ ردیف که موارد خاص (edge cases) مورد نیاز برای بقای UI را پوشش دهد.',
          title: 'تولید داده‌های نمونه'
        },
        'rename-across': {
          body: 'تغییر نام [old name] به [new name] در تمام نقاط استفاده، شامل تست‌ها، مستندات و تنظیمات. لیست را قبل از ویرایش نمایش دهید.',
          title: 'تغییر نام در کل کدبیس'
        },
        'extract-function': {
          body: 'استخراج [block] به یک تابع نام‌گذاری شده به همراه یک تست. رفتار را یکسان نگه دارید و دلیل مناسب بودن نام را بگویید.',
          title: 'استخراج یک تابع'
        },
        'migrate-api': {
          body: 'مهاجرت [call site] به [new API]. تمام تفاوت‌های رفتاری را لیست کرده و برای هر کدام یک تست بنویسید.',
          title: 'مهاجرت به API جدید'
        },
        'update-deps': {
          body: 'به‌روزرسانی [dependency] به جدیدترین نسخه سازگار، اجرای بررسی‌ها و گزارش موارد خراب شده به همراه diff اصلاح‌کننده.',
          title: 'به‌روزرسانی وابستگی‌ها'
        },
        'format-pass': {
          body: 'اجرای formatter روی [path] به عنوان یک commit مجزا تا تغییر واقعی بعدی خوانا باشد. ثابت کنید diff فقط مربوط به فرمت‌بندی است.',
          title: 'اجرای صرفاً فرمت‌بندی'
        },
        'tour-codebase': {
          body: 'یک تور مطالعه از این کدبیس به من بدهید: پنج فایلی که بیشترین توضیح را می‌دهند، به ترتیب درست و هر کدام در یک جمله.',
          title: 'تور کدبیس'
        },
        'teach-concept': {
          body: 'مفهوم [concept] را با شروع از آنچه درباره [related thing] می‌دانم، به همراه یک مثال عملی و یک تله (trap) به من بیاموزید.',
          title: 'آموزش مفهوم'
        },
        'trace-dataflow': {
          body: 'ردیابی [value] از جایی که وارد سیستم می‌شود تا جایی که ذخیره و رندر می‌شود. هر گام را با نام فایل و تابع مشخص کنید.',
          title: 'ردیابی جریان داده'
        },
        'quiz-me': {
          body: 'از من درباره [topic] با پنج سوال که به تدریج سخت‌تر می‌شوند آزمون بگیرید و سپس مواردی که اشتباه کردم را توضیح دهید.',
          title: 'آزمون گرفتن'
        },
        'reading-list': {
          body: 'یک لیست مطالعه کوتاه درباره [topic] به من بدهید: ابتدا منابع اصلی، و برای هر کدام اینکه چه پاسخی می‌دهد و چه چیزی را پوشش نمی‌دهد.',
          title: 'گردآوری لیست مطالعه'
        },
        'profile-hotpath': {
          body: 'پروفایل کردن [path or function] و نام بردن سه مورد پرهزینه اول با اعداد. تا زمان تکرار اندازه‌گیری، چیزی را تغییر ندهید.',
          title: 'پروفایل کردن مسیر داغ (hot path)'
        },
        'reduce-tokens': {
          body: 'کاهش هزینه توکن‌های [prompt or request] به نصف، بدون حذف بخش‌هایی که پاسخ را تغییر می‌دهند. حالت قبل و بعد را نشان دهید.',
          title: 'کاهش هزینه توکن'
        },
        'cache-plan': {
          body: 'طراحی کش برای [call]: کلید، ابطال (invalidation)، ریسک قدیمی شدن و تستی که ثابت کند خواندن داده قدیمی رخ نمی‌دهد.',
          title: 'افزودن کش'
        },
        'query-tuning': {
          body: 'سریع‌تر کردن [query] و نمایش plan قبل و بعد. اگر plan تغییر نکرد، اعلام کنید و متوقف شوید.',
          title: 'بهینه‌سازی کوئری'
        },
        'bundle-size': {
          body: 'توضیح اینکه چه چیزی باعث رشد [bundle] به اندازه [size] شده است و حذف آن بدون تغییر در رفتار. تفاوت اندازه را ثابت کنید.',
          title: 'کوچک کردن bundle'
        },
        'set-tone': {
          body: 'از این به بعد با [tone, e.g. blunt and short] پاسخ دهید. کدها و کامیت‌ها را به انگلیسی نگه دارید.',
          title: 'تنظیم لحن'
        },
        'set-format': {
          body: 'ابتدا با نتیجه پاسخ دهید و سپس حداکثر سه خط پشتیبان. بدون مقدمه و بدون خلاصه در انتها.',
          title: 'تنظیم فرمت پاسخ'
        },
        'define-boundaries': {
          body: 'این قوانین را برای این پروژه به خاطر بسپارید: همیشه [do this]، هرگز [do that]. آن‌ها را بدون پرسش مجدد اعمال کنید.',
          title: 'تعریف بایدها و نبایدها'
        },
        'remember-context': {
          body: 'این را به عنوان کانتکست دائمی ذخیره کنید: [fact]. در جلسات آینده بدون پرسش از آن استفاده کنید.',
          title: 'به خاطر سپردن این کانتکست'
        },
        'explain-my-style': {
          body: 'پیام‌های اخیر من را بخوانید و سبک کاری من را در پنج مورد توصیف کنید، سپس بگویید برای سازگاری با آن چه چیزی را باید تغییر دهید.',
          title: 'تحلیل سبک من'
        },
        'release-checklist': {
          body: 'نوشتن چک‌لیست انتشار برای [version]: چه چیزی تایید شده، چه چیزی منتشر می‌شود، چه چیزی اعلام می‌گردد و محرک بازگشت (rollback).',
          title: 'چک‌لیست انتشار'
        },
        'migration-plan': {
          body: 'نوشتن برنامه مهاجرت برای [change]: ترتیب مراحل، مواردی که اجرای دوبارۀ آن‌ها ایمن است و نحوه تایید هر مرحله.',
          title: 'برنامه مهاجرت'
        },
        'test-plan': {
          body: 'نوشتن برنامه تست برای [feature]: مواردی که اهمیت دارند، برای هر کدام یک تست، و اینکه کدام یک را اول می‌نویسید.',
          title: 'طرح آزمون'
        },
        'risk-register': {
          body: 'ریسک‌های [برنامه] را با احتمال، اثر و ارزان‌ترین نشانهٔ زودهنگام برای هرکدام فهرست کن.',
          title: 'سیاههٔ ریسک'
        },
        'rollback-plan': {
          body: 'طرح بازگشت برای [تغییر] را بنویس: گام‌های دقیق بازگشت، داده‌هایی که باید حفظ شوند، و اینکه چگونه ثابت کنیم بازگشت کار کرده است.',
          title: 'طرح بازگشت'
        },
        'debug-repro': {
          body: 'کوچک‌ترین بازتولید [باگ] را بساز و نشان بده که شکست می‌خورد. پیش از قابل اتکا شدن بازتولید، هیچ اصلاحی نکن.',
          title: 'ساخت بازتولید'
        },
        'read-stacktrace': {
          body: 'این ردیابی پشته را بخوان، نخستین فریمی را که مال ماست نام ببر، و بگو کد در آن نقطه در چه وضعیتی بود.',
          title: 'خواندن ردیابی پشته'
        },
        'flaky-test': {
          body: 'علت ناپایداری [آزمون] را پیدا کن: زمان‌بندی است، وضعیت مشترک است یا محیط؟ شواهد را گزارش کن، سپس علت را برطرف کن.',
          title: 'رام کردن آزمون ناپایدار'
        },
        'env-diff': {
          body: 'محیطی را که [thing] در آن کار می‌کند با محیطی که در آن شکست می‌خورد مقایسه کنید: نسخه‌ها، مسیرها، متغیرهای محیطی، مجوزها.',
          title: 'مقایسه محیط‌ها'
        },
        'recover-state': {
          body: 'این وضعیت خراب است: [symptom]. مشخص کنید چه چیزی هنوز سالم است، از آن نسخه پشتیبان بگیرید، سپس با یک گام قابل‌راستی‌آزمایی در هر بار تعمیر کنید.',
          title: 'بازیابی یک وضعیت خراب'
        }
      }
    }
  },
  statusStack: {
    agents: 'عامل‌ها',
    background: count => `${count} پس‌زمینه`,
    subagents: count => `${count} ${count === 1 ? 'زیرعامل' : 'زیرعامل‌ها'}`,
    todos: (done, total) => `وظایف ${done}/${total}`,
    running: 'در حال اجرا',
    stop: 'توقف',
    dismiss: 'رد کردن',
    exit: code => `خروج ${code}`,
    coding: {
      title: 'درخت کاری',
      noBranch: 'بدون شاخه',
      detached: 'جدا شده',
      clean: 'پاک',
      changed: count => `${count} تغییر یافته`,
      ahead: count => `${count} جلوتر`,
      behind: count => `${count} عقب‌تر`,
      review: 'بررسی',
      close: 'بستن',
      openChanges: 'باز کردن تغییرات',
      openFile: 'باز کردن فایل',
      stage: 'استیج',
      unstage: 'خروج از استیج',
      stageAll: 'استیج همه',
      viewAsTree: 'نمایش درختی',
      viewAsList: 'نمایش فهرستی',
      revert: 'بازگردانی',
      revertAll: 'بازگردانی همه',
      revertConfirm: 'تغییرات این فایل دور انداخته و به وضعیت کامیت‌شده بازگردانده شود؟ این کار قابل بازگشت نیست.',
      revertAllConfirm:
        'همه تغییرات دور انداخته و فایل‌ها به وضعیت کامیت‌شده بازگردانده شوند؟ این کار قابل بازگشت نیست.',
      staged: 'استیج‌شده',
      noChanges: 'بدون تغییر',
      notRepo: 'مخزن گیت نیست',
      noDiff: 'تفاوتی برای نمایش نیست',
      scopeUncommitted: 'کامیت‌نشده',
      scopeBranch: 'شاخه',
      scopeLastTurn: 'آخرین نوبت',
      commit: 'کامیت',
      commitAndPush: 'کامیت و پوش',
      commitPlaceholder: 'پیام (⌘↵ برای کامیت)',
      generateCommitMessage: 'تولید پیام کامیت',
      stopGenerating: 'توقف تولید',
      createPr: 'ایجاد PR',
      openPr: 'باز کردن PR',
      ghMissing: 'GitHub CLI (gh) را نصب کنید و برای باز کردن PRها وارد شوید',
      agentShip: 'از OpenAmer بخواه PR را باز کند',
      agentShipPrompt:
        'تغییرات فعلی را بررسی کن، آن‌ها را با پیام کامیت واضح و استاندارد کامیت کن، شاخه را پوش کن و یک PR باز کن.',
      newBranch: 'شاخه جدید',
      branchOffFrom: base => `شاخه جدید از ${base}`,
      switchTo: branch => `رفتن به ${branch}`,
      switchFailed: branch => `نتوانست به ${branch} تغییر کند`,
      worktrees: 'درخت‌های کاری'
    }
  },
  updates: {
    stages: {
      idle: 'در حال آماده‌سازی…',
      prepare: 'در حال آماده‌سازی…',
      fetch: 'در حال دانلود…',
      pull: 'تقریباً آماده…',
      pydeps: 'در حال اتمام…',
      update: 'در حال به‌روزرسانی OpenAmer…',
      rebuild: 'در حال بازسازی برنامه دسکتاپ…',
      restart: 'در حال راه‌اندازی مجدد OpenAmer…',
      done: 'به‌روزرسانی کامل شد',
      manual: 'به‌روزرسانی از ترمینال شما',
      guiSkew: 'برنامه دسکتاپ را به‌روزرسانی کنید',
      error: 'به‌روزرسانی متوقف شد'
    },
    checking: 'در حال جستجوی به‌روزرسانی…',
    checkFailedTitle: 'بررسی به‌روزرسانی ممکن نشد',
    tryAgain: 'دوباره تلاش کنید',
    notAvailableTitle: 'به‌روزرسانی موجود نیست',
    unsupportedMessage: 'این نسخه از OpenAmer نمی‌تواند از داخل برنامه خود را به‌روزرسانی کند.',
    connectionRetry: 'اتصال خود را بررسی و دوباره تلاش کنید.',
    latestBody: 'شما آخرین نسخه را اجرا می‌کنید.',
    latestBodyBackend: 'بک‌اند آخرین نسخه را اجرا می‌کند.',
    allSetTitle: 'همه‌چیز آماده است',
    availableTitle: 'به‌روزرسانی جدید موجود است',
    availableBody: 'نسخه جدیدی از OpenAmer آماده نصب است.',
    availableTitleBackend: 'به‌روزرسانی بک‌اند موجود است',
    availableBodyBackend: 'نسخه جدیدتری از بک‌اند متصل OpenAmer آماده نصب است.',
    availableBodyNoChangelog: 'نسخه جدیدتری آماده است. یادداشت‌های انتشار برای این نوع نصب در دسترس نیست.',
    updateNow: 'اکنون به‌روزرسانی کنید',
    maybeLater: 'شاید بعداً',
    moreChanges: count => `+ ${count} تغییر دیگر ${count === 1 ? 'تغییر' : 'تغییرها'} شامل شده است.`,
    manualTitle: 'به‌روزرسانی از ترمینال',
    manualBody:
      'شما OpenAmer را از خط فرمان نصب کرده‌اید، بنابراین به‌روزرسانی‌ها هم همان‌جا اجرا می‌شوند. این را در ترمینال خود جای‌گذاری کنید:',
    manualPickedUp: 'OpenAmer بار بعدی که اجرایش کنید نسخه جدید را دریافت می‌کند.',
    guiSkewTitle: 'اپلیکیشن دسکتاپ را به‌روزرسانی کنید',
    guiSkewBody:
      'بک‌اند به‌روزرسانی شد، اما بسته این اپلیکیشن دسکتاپ تغییر نکرده است. برای هماهنگی، اپلیکیشن دسکتاپ OpenAmer (AppImage / .deb / .rpm خود) را به‌روزرسانی یا دوباره نصب کنید.',
    copy: 'کپی',
    copied: 'کپی شد',
    done: 'انجام شد',
    applyingBody:
      'به‌روزرسان OpenAmer در پنجره خودش کار را در دست می‌گیرد و پس از پایان، OpenAmer را به‌صورت خودکار دوباره باز می‌کند. لطفاً در حین به‌روزرسانی خودتان OpenAmer را دوباره باز نکنید.',
    applyingBodyBackend:
      'بک‌اند راه دور در حال اعمال به‌روزرسانی است و راه‌اندازی مجدد می‌شود. OpenAmer وقتی برگشت به‌صورت خودکار دوباره متصل می‌شود.',
    applyingClose: 'این پنجره هنگام اجرای به‌روزرسانی بسته می‌شود، سپس OpenAmer خودبه‌خود باز می‌شود.',
    errorTitle: 'به‌روزرسانی کامل نشد',
    errorBody: 'نگران نباشید — چیزی از دست نرفته است. اکنون می‌توانید دوباره تلاش کنید.',
    notNow: 'اکنون نه',
    applyStatus: {
      preparing: 'در حال به‌روزرسانی بک‌اند…',
      pulling: 'بک‌اند در حال به‌روزرسانی…',
      restarting: 'بک‌اند برای بارگذاری به‌روزرسانی در حال راه‌اندازی مجدد است…',
      notAvailable: 'به‌روزرسانی برای این بک‌اند در دسترس نیست.',
      failed: 'به‌روزرسانی بک‌اند ناموفق بود.',
      noReturn: 'بک‌اند دوباره آنلاین نشد. ممکن است به‌روزرسانی کامل نشده باشد — میزبان بک‌اند را بررسی کنید.'
    },
    appErrors: {
      updateLocked:
        'به‌روزرسانی لغو شد: پنجرهٔ دیگری از OpenAmer یا ترمینالی که openamer را اجرا می‌کند این نصب را باز نگه داشته است. آن را ببندید و دوباره تلاش کنید.',
      updateFailed: 'به‌روزرسانی کامل نشد. نگران نباشید — چیزی از دست نرفت. اکنون می‌توانید دوباره تلاش کنید.'
    }
  },
  install: {
    stageStates: {
      pending: 'در انتظار',
      running: 'در حال نصب',
      succeeded: 'انجام شد',
      skipped: 'رد شد',
      failed: 'ناموفق'
    },
    oneTimeTitle: 'OpenAmer به نصبی یک‌باره نیاز دارد',
    unsupportedDesc: platform =>
      `نصب خودکار در اولین اجرا هنوز روی ${platform} در دسترس نیست. ترمینال را باز کنید و فرمان زیر را اجرا کنید، سپس این برنامه را دوباره اجرا کنید. اجراهای بعدی از این مرحله عبور می‌کنند.`,
    installCommand: 'فرمان نصب',
    copyCommand: 'کپی فرمان',
    viewDocs: 'مشاهدهٔ مستندات نصب',
    installTo: 'در این مسیر نصب می‌شود',
    retryAfterRun: 'اجرا کردم -- دوباره تلاش کنید',
    setupChoiceTitle: 'راه‌اندازی OpenAmer Desktop',
    setupChoiceDesc:
      'این برنامه را به دروازهٔ OpenAmer که از قبل اجرا می‌کنید متصل کنید، یا OpenAmer را به‌صورت محلی روی این رایانه نصب کنید.',
    connectExistingTitle: 'اتصال به OpenAmer موجود',
    connectExistingShort: 'اتصال به موجود',
    connectExistingDesc: 'از یک بک‌اند راه دور با توکن نشست یا ورود مرورگر استفاده کنید. هیچ نصب محلی شروع نمی‌شود.',
    installLocalTitle: 'نصب OpenAmer به‌صورت محلی',
    installLocalDesc: 'OpenAmer را دانلود کنید، محیط پایتون آن را بسازید و بک‌اند را روی این رایانه اجرا کنید.',
    localStartUnavailable: 'نصب محلی شروع نشد. OpenAmer Desktop را دوباره راه‌اندازی کنید و دوباره تلاش کنید.',
    remoteSetupTitle: 'اتصال به OpenAmer موجود',
    remoteSetupDesc: 'نشانی دروازه را وارد کنید. OpenAmer Desktop تشخیص می‌دهد که به توکن نیاز دارد یا ورود مرورگر.',
    remoteUrlTitle: 'نشانی دروازه',
    remoteUrlDesc: 'از نشانی پایه دروازه OpenAmer استفاده کنید، در حالت راه دور شامل https://.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'در حال تشخیص احراز هویت دروازه...',
    probeError: 'دسترسی به آن دروازه OpenAmer ممکن نشد.',
    identityProvider: 'ارائه‌دهنده هویت شما',
    authTitle: 'احراز هویت',
    authNeedsOauth: provider => `قبل از آزمایش این دروازه، با ${provider} وارد شوید.`,
    authSignedIn: 'ورود با مرورگر کامل شد.',
    connected: 'متصل',
    signIn: 'ورود',
    signInWith: provider => `ورود با ${provider}`,
    enterUrlFirst: 'ابتدا نشانی دروازه را وارد کنید.',
    signInIncomplete: 'پنجره ورود پیش از تکمیل احراز هویت بسته شد.',
    tokenTitle: 'توکن نشست',
    tokenDesc: 'توکن نشست را از فایل .env دروازه راه دور بچسبانید.',
    pasteSessionToken: 'توکن نشست را بچسبانید',
    incompleteSignInTest: 'پیش از آزمایش این دروازه دارای احراز هویت OAuth، وارد شوید.',
    incompleteTokenTest: 'پیش از آزمایش این دروازه، توکن نشست را وارد کنید.',
    testConnection: 'آزمایش اتصال',
    testSucceeded: (baseUrl, version) => `به ${baseUrl}${version ? ` (${version})` : ''} متصل شد.`,
    applyRemote: 'اعمال و اتصال دوباره',
    backToSetup: 'بازگشت',
    failedTitle: 'نصب ناموفق بود',
    settingUpTitle: 'در حال راه‌اندازی OpenAmer Agent',
    finishingTitle: 'در حال اتمام',
    failedDesc:
      'یکی از مراحل نصب ناموفق بود. در ویندوز، این ممکن است زمانی رخ دهد که نمونه دیگری از OpenAmer CLI یا نسخه دسکتاپ در حال اجرا باشد. هر نمونه در حال اجرای OpenAmer را متوقف کنید و سپس دوباره تلاش کنید. جزئیات زیر یا گزارش دسکتاپ را برای متن کامل بررسی کنید.',
    activeDesc:
      'این راه‌اندازی یک‌باره است. نصب‌کننده OpenAmer در حال دانلود وابستگی‌ها و پیکربندی دستگاه شماست. اجراهای بعدی از این مرحله عبور می‌کنند.',
    progress: (completed, total) => `${completed} از ${total} مرحله کامل شد`,
    currentStage: stage => ` -- اکنون: ${stage}`,
    fetchingManifest: 'در حال دریافت مانیفست نصب‌کننده...',
    error: 'خطا',
    hideOutput: 'پنهان کردن خروجی نصب‌کننده',
    showOutput: 'نمایش خروجی نصب‌کننده',
    lines: count => `${count} خط ${count === 1 ? 'خط' : 'خط‌ها'}`,
    noOutput: 'هنوز خروجی‌ای نیست.',
    cancelling: 'در حال لغو...',
    cancelInstall: 'لغو نصب',
    transcriptSaved: 'متن کامل در این مسیر ذخیره شد:',
    copiedOutput: 'کپی شد!',
    copyOutput: 'کپی خروجی',
    reloadRetry: 'بارگذاری مجدد و تلاش دوباره'
  },
  onboarding: {
    headerTitle: 'بیایید OpenAmer Agent را برای شما راه‌اندازی کنیم',
    headerDesc: 'برای شروع گفتگو یک ارائه‌دهندهٔ مدل را متصل کنید. بیشتر گزینه‌ها با یک کلیک انجام می‌شوند.',
    preparingInstall: 'OpenAmer در حال اتمام نصب است. این کار معمولاً در اولین اجرا کمتر از یک دقیقه طول می‌کشد.',
    starting: 'در حال شروع OpenAmer…',
    lookingUpProviders: 'در حال یافتن ارائه‌دهندگان...',
    collapse: 'جمع کردن',
    otherProviders: 'سایر ارائه‌دهندگان',
    haveApiKey: 'کلید API دارم',
    chooseLater: 'بعداً یک ارائه‌دهنده انتخاب می‌کنم',
    recommended: 'پیشنهادی',
    connected: 'متصل',
    featuredPitch: 'یک اشتراک، ۳۰۰+ مدل پیشرو — روش پیشنهادی برای اجرای OpenAmer',
    fireworksPitch: 'API مستقیم مدل — مدل‌های پیشرو میزبانی‌شده در Fireworks',
    openRouterPitch: 'یک کلید، صدها مدل — پیش‌فرضی مطمئن',
    apiKeyOptions: {
      fireworks: {
        short: 'API مستقیم مدل',
        description: 'دسترسی مستقیم به مدل‌های میزبانی‌شده توسط Fireworks AI.'
      },
      openrouter: {
        short: 'یک کلید، مدل‌های بسیار',
        description: 'صدها مدل را پشت یک کلید واحد میزبانی می‌کند. پیش‌فرض مناسب برای نصب‌های جدید.'
      },
      openai: {
        short: 'مدل‌های رده GPT',
        description: 'دسترسی مستقیم به مدل‌های OpenAI.'
      },
      gemini: {
        short: 'مدل‌های Gemini',
        description: 'دسترسی مستقیم به مدل‌های Google Gemini.'
      },
      xai: {
        short: 'مدل‌های Grok',
        description: 'دسترسی مستقیم به مدل‌های xAI Grok.'
      },
      local: {
        short: 'خودمیزبان',
        description:
          'OpenAmer را به یک نقطه پایانی محلی یا خودمیزبان سازگار با OpenAI (vLLM، llama.cpp، Ollama و غیره) متصل کنید.'
      }
    },
    backToSignIn: 'بازگشت به ورود',
    getKey: 'دریافت کلید',
    replaceCurrent: 'جایگزینی مقدار فعلی',
    pasteApiKey: 'چسباندن کلید API',
    localApiKeyPlaceholder: 'کلید API (اختیاری — فقط اگر نقطه پایانی شما به آن نیاز دارد)',
    couldNotSave: 'اعتبارنامه ذخیره نشد.',
    connecting: 'در حال اتصال',
    update: 'به‌روزرسانی',
    flowSubtitles: {
      pkce: 'مرورگر را برای ورود باز می‌کند، سپس اینجا ادامه می‌دهد',
      device_code: 'صفحه‌ای برای تأیید در مرورگر باز می‌کند — OpenAmer خودکار متصل می‌شود',
      external: 'یک‌بار در ترمینال وارد شوید، سپس به چت برگردید'
    },
    startingSignIn: provider => `شروع ورود برای ${provider}...`,
    verifyingCode: provider => `در حال تأیید کد شما با ${provider}...`,
    connectedProvider: provider => `${provider} متصل شد`,
    connectedPicking: provider => `${provider} متصل شد. انتخاب مدل پیش‌فرض...`,
    signInFailed: 'ورود ناموفق بود. دوباره تلاش کنید.',
    pickDifferentProvider: 'ارائه‌دهنده دیگری انتخاب کنید',
    signInWith: provider => `ورود با ${provider}`,
    openedBrowser: provider => `${provider} را در مرورگر شما باز کردیم.`,
    authorizeThere: 'OpenAmer را همان‌جا مجاز کنید.',
    copyAuthCode: 'کد مجوز را کپی کنید و در پایین بچسبانید.',
    pasteAuthCode: 'چسباندن کد مجوز',
    reopenAuthPage: 'بازگشایی صفحه مجوز',
    autoBrowser: provider =>
      `${provider} را در مرورگر شما باز کردیم. OpenAmer را همان‌جا مجاز کنید تا خودکار متصل شوید — نیازی به کپی یا چسباندن نیست.`,
    reopenSignInPage: 'بازگشایی صفحه ورود',
    waitingAuthorize: 'در انتظار مجوز شما...',
    externalPending: provider =>
      `${provider} از طریق CLI خودش وارد میشود. این دستور را در ترمینال اجرا کنید، سپس برگردید و «وارد شدم» را انتخاب کنید:`,
    signedIn: 'وارد شدم',
    deviceCodeOpened: provider => `${provider} را در مرورگر شما باز کردیم. این کد را آنجا وارد کنید:`,
    reopenVerification: 'بازگشایی صفحه تأیید',
    copy: 'کپی',
    defaultModel: 'مدل پیش‌فرض',
    freeTier: 'سطح رایگان',
    pro: 'حرفه‌ای',
    free: 'رایگان',
    price: (input, output) => `${input} ورودی / ${output} خروجی به‌ازای هر Mtok`,
    change: 'تغییر',
    startChatting: 'شروع',
    docs: provider => `${provider} سند`
  },
  modelPicker: {
    title: 'تغییر مدل',
    current: 'فعلی:',
    unknown: '(نامشخص)',
    search: 'فیلتر ارائه‌دهندگان و مدل‌ها...',
    noModels: 'مدلی یافت نشد.',
    addProvider: 'افزودن ارائه‌دهنده',
    loadFailed: 'بارگذاری مدل‌ها ممکن نشد',
    noAuthenticatedProviders: 'ارائه‌دهنده احرازشده‌ای وجود ندارد.',
    pro: 'حرفه‌ای',
    proNeedsSubscription: 'مدل‌های حرفه‌ای به اشتراک پولی OpenAmer نیاز دارند.',
    free: 'رایگان',
    freeTier: 'سطح رایگان',
    priceTitle: 'قیمت ورودی / خروجی به‌ازای هر میلیون توکن',
    wasPrice: 'بود'
  },
  modelVisibility: {
    title: 'مدل‌ها',
    search: 'جستجوی مدلها',
    noAuthenticatedProviders: 'هیچ ارائهدهنده احراز هویتشدهای وجود ندارد.',
    addProvider: 'افزودن ارائهدهنده…'
  },
  shell: {
    windowControls: 'کنترلهای پنجره',
    paneControls: 'کنترلهای پنل',
    appControls: 'کنترلهای برنامه',
    modelMenu: {
      search: 'جستجوی مدلها',
      noModels: 'مدلی یافت نشد',
      editModels: 'ویرایش مدلها…',
      refreshModels: 'بهروزرسانی مدلها',
      fast: 'سریع'
    },
    modelOptions: {
      noOptions: 'هیچ گزینهای برای این مدل نیست',
      options: 'گزینهها',
      thinking: 'تفکر',
      fast: 'سریع',
      effort: 'میزان تلاش',
      minimal: 'حداقل',
      low: 'کم',
      medium: 'متوسط',
      high: 'زیاد',
      xhigh: 'خیلی زیاد',
      max: 'حداکثر',
      ultra: 'اولترا',
      updateFailed: 'به‌روزرسانی گزینه مدل ناموفق بود',
      fastFailed: 'به‌روزرسانی حالت سریع ناموفق بود'
    },
    gatewayMenu: {
      gateway: 'درگاه',
      connected: 'متصل',
      connecting: 'در حال اتصال',
      offline: 'برون‌خط',
      inferenceReady: 'استنتاج آماده است',
      inferenceNotReady: 'استنتاج آماده نیست',
      checkingInference: 'در حال بررسی استنتاج',
      disconnected: 'قطع شده',
      openSystem: 'باز کردن پنل سیستم',
      connection: label => `اتصال: ${label}`,
      recentActivity: 'فعالیت اخیر',
      viewAllLogs: 'مشاهده همه گزارش‌ها →',
      messagingPlatforms: 'پلتفرم‌های پیام‌رسان'
    },
    approvalMode: {
      title: 'حالت تأیید',
      ariaLabel: mode => `حالت تأیید: ${mode}`,
      manual: 'دستی',
      manualDescription: 'پیش از اقدام‌های نیازمند تأیید بپرس',
      smart: 'هوشمند',
      smartDescription: 'اقدام‌ها را خودکار ارزیابی کن و در صورت نیاز بپرس',
      off: 'خاموش',
      offDescription: 'بدون درخواست تأیید اجرا کن'
    },
    statusbar: {
      unknown: 'نامعلوم',
      restart: 'راه‌اندازی مجدد',
      update: 'به‌روزرسانی',
      updateInProgress: 'در حال به‌روزرسانی',
      commitsBehind: (count, branch) => `${count} ${count === 1 ? 'کامیت' : 'کامیت‌ها'} عقب‌تر از ${branch}`,
      desktopVersion: version => `OpenAmer Desktop v${version}`,
      backendVersion: version => `بک‌اند v${version}`,
      clientLabel: version => `کلاینت v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `از راه دور: ${host}`,
      connectionCloud: host => `ابر: ${host}`,
      connectionCloudTooltip: host => `متصل به ابر OpenAmer در ${host} · برای مدیریت کلیک کنید`,
      connectionSshTooltip: host => `متصل از طریق SSH به ${host} · برای مدیریت کلیک کنید`,
      connectionRemoteTooltip: host => `متصل به بک‌اند راه دور ${host} · برای مدیریت کلیک کنید`,
      backendLabel: version => `بک‌اند v${version}`,
      commit: sha => `کامیت ${sha}`,
      branch: branch => `شاخه ${branch}`,
      closeCommandCenter: 'بستن مرکز فرمان',
      openCommandCenter: 'باز کردن مرکز فرمان',
      showTerminal: 'نمایش ترمینال',
      hideTerminal: 'پنهان کردن ترمینال',
      gateway: 'درگاه',
      gatewayReady: 'آماده',
      gatewayNeedsSetup: 'نیاز به راه‌اندازی',
      gatewayChecking: 'در حال بررسی',
      gatewayConnecting: 'در حال اتصال',
      gatewayOffline: 'برون‌خط',
      gatewayRestarting: 'در حال راه‌اندازی مجدد…',
      gatewayTitle: 'وضعیت دروازه استنتاج OpenAmer',
      agents: 'عامل‌ها',
      closeAgents: 'بستن عامل‌ها',
      openAgents: 'باز کردن عامل‌ها',
      subagents: count => `${count} ${count === 1 ? 'زیرعامل' : 'زیرعامل‌ها'}`,
      failed: count => `${count} ناموفق`,
      running: count => `${count} در حال اجرا`,
      cron: 'کرون',
      openCron: 'باز کردن کارهای کرون',
      webhooks: 'وبهوک‌ها',
      openWebhooks: 'باز کردن وبهوک‌ها',
      starmap: 'نمودار حافظه',
      openStarmap: 'باز کردن نمودار حافظه',
      turnRunning: 'در حال اجرا',
      currentTurnElapsed: 'گذشت زمان نوبت فعلی',
      contextUsage: 'مصرف زمینه',
      contextUsagePanel: {
        categories: {
          conversation: 'گفتگو',
          mcp: 'MCP',
          memory: 'حافظه',
          rules: 'قوانین',
          skills: 'مهارت‌ها',
          subagent_definitions: 'تعاریف زیرعامل',
          system_prompt: 'پرامپت سیستم',
          tool_definitions: 'تعاریف ابزار'
        },
        empty: 'هنوز داده زمینه‌ای وجود ندارد',
        loading: 'در حال بارگذاری تفکیک…',
        percentFull: percent => `${percent}% پر`,
        title: 'مصرف زمینه',
        tokenSummary: (used, max) => `${used} / ${max} توکن`
      },
      openContextUsage: 'باز کردن جزئیات مصرف زمینه',
      session: 'نشست',
      runtimeSessionElapsed: 'زمان سپری‌شده نشست اجرا',
      yoloOn:
        'YOLO روشن — تأیید خودکار دستورهای خطرناک. برای خاموش کردن کلیک کنید. Shift+کلیک وضعیت آن را به‌صورت سراسری تغییر می‌دهد.',
      yoloOff:
        'YOLO خاموش — برای تأیید خودکار دستورهای خطرناک کلیک کنید. Shift+کلیک وضعیت آن را به‌صورت سراسری تغییر می‌دهد.',
      modelNone: 'هیچ',
      noModel: 'بدون مدل',
      switchModel: 'تغییر مدل',
      openModelPicker: 'باز کردن انتخاب‌گر مدل',
      modelPinned: 'توسط شما سنجاق شده؛ گفتگوهای جدید از این به‌جای پیش‌فرض تنظیمات استفاده می‌کنند',
      modelTitle: (provider, model) => `مدل · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'نوار کناری راست',
    panelsAria: 'پنل‌های نوار کناری راست',
    files: 'سیستم فایل',
    terminal: 'ترمینال',
    noFolderSelected: 'هیچ پوشه‌ای انتخاب نشده',
    changeCwdTitle: 'تغییر پوشه کاری',
    remotePickerTitle: 'انتخاب پوشه راه دور',
    remotePickerDescription: 'مرور پوشه‌ها در بک‌اند متصل.',
    remotePickerSelect: 'انتخاب پوشه',
    folderTip: cwd => `${cwd} — کلیک برای تغییر پوشه`,
    openFolder: 'باز کردن پوشه',
    refreshTree: 'به‌روزرسانی درخت',
    collapseAll: 'جمع کردن همه پوشه‌ها',
    previewUnavailable: 'پیش‌نمایش در دسترس نیست',
    couldNotPreview: path => `امکان پیش‌نمایش ${path} وجود ندارد`,
    noProjectTitle: 'پروژه‌ای نیست',
    noProjectBody: 'برای مرور فایل‌ها و بررسی تغییرات، پروژه‌ای باز کنید.',
    noProjectOpen: 'هیچ پروژه‌ای باز نیست',
    noDiffs: 'تفاوتی نیست',
    unreadableTitle: 'غیرقابل خواندن',
    unreadableBody: error => `امکان خواندن این پوشه (${error}) وجود ندارد.`,
    emptyTitle: 'خالی',
    emptyBody: 'این پوشه خالی است.',
    treeErrorTitle: 'خطای درخت',
    treeErrorBody: 'درخت فایل‌ها هنگام نمایش این پوشه با خطا مواجه شد.',
    tryAgain: 'دوباره تلاش کنید',
    loadingTree: 'در حال بارگذاری درخت فایل‌ها',
    loadingFiles: 'در حال بارگذاری فایل‌ها',
    terminalHide: 'پنهان کردن ترمینال',
    terminalsAria: 'پایانه‌ها',
    terminalNew: 'ترمینال جدید',
    terminalCloseOthers: 'بستن بقیه',
    terminalCloseAll: 'بستن همه',
    addToChat: 'افزودن به گفتگو'
  },
  preview: {
    tab: 'پیش‌نمایش',
    closeTab: label => `بستن ${label}`,
    closeOthers: 'بستن بقیه',
    closeToRight: 'بستن موارد سمت راست',
    closeAll: 'بستن همه',
    closePane: 'بستن پنل پیش‌نمایش',
    loading: 'بارگذاری پیش‌نمایش',
    unavailable: 'پیش‌نمایش در دسترس نیست',
    opening: 'در حال باز کردن...',
    hide: 'پنهان',
    openPreview: 'باز کردن پیش‌نمایش',
    openInBrowser: 'باز کردن در مرورگر',
    linkHint: 'برای پنل پیش‌نمایش ⌘/Ctrl-کلیک کنید',
    sourceLineTitle: 'کلیک برای انتخاب · Shift-کلیک برای گسترش · کشیدن به کادر نوشتن',
    source: 'منبع',
    renderedPreview: 'پیش‌نمایش',
    diff: 'تفاوت',
    unknownSize: 'اندازه نامشخص',
    binaryTitle: 'این فایل باینری به نظر می‌رسد',
    binaryBody: label => `پیش‌نمایش ${label} ممکن است متن ناخوانا نشان دهد.`,
    largeTitle: 'این فایل بزرگ است',
    largeBody: (label, size) => `${label} برابر ${size} است. OpenAmer فقط 512 KB اول را نشان می‌دهد.`,
    previewAnyway: 'به‌هرحال پیش‌نمایش',
    truncated: 'نمایش 512 KB اول.',
    noInlineTitle: 'پیش‌نمایش درون‌خطی نیست',
    noInlineBody: mimeType => `${mimeType || 'This file type'} همچنان می‌تواند به‌عنوان زمینه پیوست شود.`,
    edit: 'ویرایش',
    editing: 'در حال ویرایش',
    unsavedChanges: 'تغییرات ذخیره‌نشده',
    saveFailed: message => `ذخیره نشد: ${message}`,
    diskChangedTitle: 'فایل روی دیسک تغییر کرده است',
    diskChangedBody:
      'این فایل از زمان باز شدن تغییر کرده است. آن را با نسخه خود بازنویسی کنید، یا ویرایش‌هایتان را دور بریزید و دوباره بارگذاری کنید؟',
    overwrite: 'بازنویسی',
    discardReload: 'دور ریختن و بارگذاری',
    console: {
      deselect: 'لغو انتخاب ورودی',
      select: 'انتخاب ورودی',
      copyFailed: 'کپی خروجی کنسول ممکن نشد',
      copyEntry: 'کپی این ورودی',
      sendEntry: 'ارسال این ورودی به چت',
      messages: count => `${count} پیام‌های کنسول`,
      resize: 'تغییر اندازه کنسول پیش‌نمایش',
      title: 'کنسول پیش‌نمایش',
      selected: count => `${count} انتخاب‌شده`,
      sendToChat: 'ارسال به چت',
      copySelected: 'کپی موارد انتخاب‌شده به کلیپ‌بورد',
      copyAll: 'کپی همه به کلیپ‌بورد',
      copy: 'کپی',
      clear: 'پاک کردن',
      empty: 'هنوز پیام کنسولی وجود ندارد.',
      promptHeader: 'کنسول پیش‌نمایش:',
      sentTitle: 'به چت ارسال شد',
      sentMessage: count => `${count} ورودی گزارش ${count === 1 ? 'y' : 'ies'} به ناحیه ورودی اضافه شد`
    },
    web: {
      appFailedToBoot: 'برنامه پیش‌نمایش راه‌اندازی نشد',
      serverNotFound: 'سرور پیدا نشد',
      failedToLoad: 'پیش‌نمایش بارگذاری نشد',
      tryAgain: 'دوباره تلاش کنید',
      restarting: 'OpenAmer در حال راه‌اندازی مجدد است...',
      askRestart: 'از OpenAmer بخواه سرور را دوباره راه‌اندازی کند',
      lookingRestart: taskId => `OpenAmer در حال یافتن سرور پیش‌نمایش برای راه‌اندازی مجدد است (${taskId})`,
      restartingTitle: 'راه‌اندازی مجدد سرور پیش‌نمایش',
      restartingMessage: 'OpenAmer در پس‌زمینه کار می‌کند. برای پیشرفت، کنسول پیش‌نمایش را ببین.',
      startRestartFailed: message => `امکان شروع راه‌اندازی مجدد سرور نبود: ${message}`,
      restartFailed: 'راه‌اندازی مجدد سرور ناموفق بود',
      hideConsole: 'پنهان کردن کنسول پیش‌نمایش',
      showConsole: 'نمایش کنسول پیش‌نمایش',
      hideDevTools: 'پنهان کردن ابزارهای توسعه‌دهنده پیش‌نمایش',
      openDevTools: 'باز کردن ابزارهای توسعه‌دهنده پیش‌نمایش',
      finishedRestarting: message =>
        `OpenAmer راه‌اندازی مجدد سرور پیش‌نمایش را به پایان رساند${message ? `: ${message}` : ''}`,
      failedRestarting: message => `راه‌اندازی مجدد سرور ناموفق بود: ${message}`,
      unknownError: 'خطای ناشناخته',
      restartedTitle: 'سرور پیش‌نمایش دوباره راه‌اندازی شد',
      reloadingNow: 'اکنون پیش‌نمایش دوباره بارگذاری می‌شود.',
      restartFailedTitle: 'راه‌اندازی مجدد پیش‌نمایش ناموفق بود',
      restartFailedMessage: 'OpenAmer نتوانست سرور را دوباره راه‌اندازی کند.',
      stillWorking:
        'OpenAmer هنوز در حال کار است، اما هنوز نتیجه راه‌اندازی مجدد نرسیده. ممکن است دستور سرور در پیش‌زمینه در حال اجرا باشد.',
      workspaceReloading: 'فضای کاری تغییر کرد؛ پیش‌نمایش دوباره بارگذاری می‌شود',
      fileChanged: url => `فایل تغییر کرد؛ پیش‌نمایش دوباره بارگذاری می‌شود: ${url}`,
      filesChanged: (count, url) => `${count} تغییرات فایل، بارگذاری مجدد پیش‌نمایش: ${url}`,
      watchFailed: message => `پایش فایل پیش‌نمایش ممکن نشد: ${message}`,
      moduleMimeDescription:
        'اسکریپت‌های ماژول با نوع MIME اشتباه ارائه می‌شوند. این معمولاً یعنی یک سرور فایل ایستا در حال ارائهٔ یک اپ Vite/React به‌جای سرور توسعهٔ پروژه است.',
      loadFailedConsole: (code, message) => `بارگذاری ناموفق${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'دسترسی به صفحهٔ پیش‌نمایش ممکن نشد.',
      openTarget: url => `باز کردن ${url}`,
      fallbackTitle: 'پیش‌نمایش'
    }
  },
  zones: {
    showHeader: 'نمایش سرصفحه',
    hideHeader: 'پنهان کردن سرصفحه',
    minimize: 'کمینه کردن',
    restore: 'بازگردانی',
    closeRunningTitle: 'تب در حال اجرا بسته شود؟',
    closeRunningBody:
      'این گفتگو هنوز در حال کار است (یا منتظر ورودی شماست). بستن تب آن را پنهان می‌کند — نشست پیشرفت خود را حفظ می‌کند و می‌توان آن را از نوار کناری دوباره باز کرد.',
    closeRunningConfirm: 'بستن تب',
    closeOthers: 'بستن سایر تب‌ها',
    closeToRight: 'بستن تب‌های سمت راست',
    closeAll: 'بستن همه',
    newSessionTab: 'تب نشست جدید',
    split: dir => `تقسیم ${dir}`,
    move: dir => `جابه‌جایی ${dir}`,
    dirUp: 'بالا',
    dirDown: 'پایین',
    dirLeft: 'چپ',
    dirRight: 'راست',
    pluginDisabled: pluginId => `افزونه «${pluginId}» غیرفعال شد`,
    pluginDisabledBody: 'برای بازگرداندن پنل، آن را در تنظیمات → افزونه‌ها دوباره فعال کنید.',
    missingPane: paneId => `پنل یافت نشد: ${paneId}`,
    editTitle: 'چیدمان‌ها',
    editHint: 'یک چیدمان انتخاب کنید یا پنل‌ها را بین ناحیه‌ها بکشید. برای تقسیم، روی یک ناحیه کلیک راست کنید.',
    reset: 'بازنشانی',
    templates: 'قالب‌ها',
    custom: 'سفارشی',
    newGridLayout: 'چیدمان شبکه‌ای جدید',
    saveCurrentAs: 'ذخیره چیدمان فعلی به‌عنوان قالب',
    nameLayoutPlaceholder: 'نام این چیدمان…',
    deletePreset: name => `حذف ${name}`,
    zoneEditorTitle: 'ویرایشگر ناحیه',
    editorHintPre: 'برای تقسیم کلیک کنید · ',
    editorHintPost: ' خط را برمی‌گرداند · برای ادغام بین ناحیه‌ها بکشید · برای تغییر اندازه لبه‌های مشترک را بکشید',
    templateColumns: 'ستون‌ها',
    templateRows: 'ردیف‌ها',
    templateGrid: 'شبکه',
    templatePriority: 'اولویت',
    zoneTag: index => `ناحیه ${index}`,
    mergeZones: count => `ادغام ${count} ناحیه`,
    customZoneName: count => `ناحیه سفارشی ${count}`,
    layoutNamePlaceholder: fallback => `نام چیدمان (${fallback})`,
    saveApply: 'ذخیره و اعمال',
    notExpressible: 'این چیدمان در هم قفل می‌شود (پین‌ویل) — هنوز به‌صورت تقسیم‌های تودرتو قابل بیان نیست',
    zoneCount: count => `${count} ناحیه`
  },
  assistant: {
    thread: {
      loadingSession: 'در حال بارگذاری نشست',
      showEarlier: 'نمایش پیام‌های پیشین',
      loadingResponse: 'OpenAmer در حال بارگذاری پاسخ است',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'وقتی وظیفه پس‌زمینه تمام شود، ادامه می‌یابد'
          : `وقتی ${count} وظیفه پس‌زمینه تمام شوند، ادامه می‌یابد`,
      thinking: 'در حال فکر کردن',
      today: time => `امروز، ${time}`,
      yesterday: time => `دیروز، ${time}`,
      copy: 'کپی',
      refresh: 'تازه‌سازی',
      moreActions: 'اقدامات بیشتر',
      branchNewChat: 'ایجاد شاخه در گفتگوی جدید',
      dismissError: 'بستن خطا',
      readAloudFailed: 'خواندن با صدای بلند ناموفق بود',
      preparingAudio: 'آماده‌سازی صدا...',
      stopReading: 'توقف خواندن',
      readAloud: 'خواندن با صدای بلند',
      editMessage: 'ویرایش پیام',
      expandMessage: 'گسترش پیام',
      scrollToBottom: 'پیمایش به پایین',
      stop: 'توقف',
      restorePrevious: 'بازگردانی نقطه بررسی قبلی',
      restoreCheckpoint: 'بازگردانی نقطه بررسی',
      restoreFromHere: 'بازگردانی نقطه بررسی — اجرای دوباره از این درخواست',
      restoreTitle: 'به این نقطه بررسی بازگردانی شود؟',
      restoreBody: 'همه‌چیز پس از این درخواست از گفتگو حذف می‌شود و درخواست دوباره از اینجا اجرا می‌شود.',
      restoreConfirm: 'بازگردانی و اجرای دوباره',
      restoreNext: 'بازیابی چک‌پوینت بعدی',
      goForward: 'رفتن به جلو',
      sendEdited: 'ارسال پیام ویرایش‌شده',
      attachingFile: 'در حال پیوست…'
    },
    approval: {
      gatewayDisconnected: 'دروازه OpenAmer متصل نیست',
      sendFailed: 'ارسال پاسخ تأیید ممکن نشد',
      run: 'اجرا',
      command: 'دستور',
      moreOptions: 'گزینه‌های بیشتر تأیید',
      allowSession: 'اجازه برای این نشست',
      alwaysAllowMenu: 'همیشه اجازه بده…',
      jumpToApproval: 'نیاز به تأیید',
      reject: 'رد',
      alwaysTitle: 'همیشه به این دستور اجازه بده؟',
      alwaysDescription: pattern =>
        `این الگوی “${pattern}” را به فهرست مجاز دائمی شما (~/.openamer/config.yaml) اضافه می‌کند. OpenAmer دیگر برای دستورهایی مانند این نمی‌پرسد — در این نشست یا هر نشست آینده.`,
      alwaysAllow: 'همیشه اجازه بده'
    },
    clarify: {
      notReady: 'درخواست شفاف‌سازی هنوز آماده نیست',
      gatewayDisconnected: 'دروازه OpenAmer متصل نیست',
      sendFailed: 'ارسال پاسخ شفاف‌سازی ممکن نشد',
      loadingQuestion: 'در حال بارگذاری پرسش…',
      other: 'دیگر (پاسخ خود را بنویسید)',
      placeholder: 'پاسخ خود را بنویسید…',
      skip: 'رد کردن',
      skipped: 'رد شد',
      continueLabel: 'ادامه',
      lateAnswer: (question, choice) => `موضوع: "${question}" — پاسخ من: ${choice}`,
      lateAnswerTip: 'این پاسخ را به‌عنوان پیام پیگیری پیش‌نویس کن',
      lateAnswerHint: 'این درخواست دیگر در انتظار نیست. برای پیش‌نویس آن به‌عنوان پیام پیگیری، یک گزینه انتخاب کن.'
    },
    tool: {
      code: 'کد',
      copyCode: 'کپی کد',
      renderingImage: 'در حال رندر تصویر',
      copyOutput: 'کپی خروجی',
      copyCommand: 'کپی دستور',
      copyContent: 'کپی محتوا',
      copyUrl: 'کپی URL',
      copyResults: 'کپی نتایج',
      copyQuery: 'کپی کوئری',
      copyFile: 'کپی فایل',
      copyPath: 'کپی مسیر',
      outputAlt: 'خروجی ابزار',
      rawResponse: 'پاسخ خام',
      copyActivity: 'کپی فعالیت',
      recoveredOne: 'پس از ۱ مرحله ناموفق بازیابی شد',
      recoveredMany: count => `پس از ${count} مرحله ناموفق بازیابی شد`,
      failedOne: '۱ مرحله ناموفق شد',
      failedMany: count => `${count} مرحله ناموفق شد`,
      statusRunning: 'در حال اجرا',
      statusError: 'خطا',
      statusRecovered: 'بازیابی شد',
      statusDone: 'انجام شد',
      actions: {
        read: 'خوانده شد',
        reading: 'در حال خواندن',
        opened: 'باز شد',
        opening: 'در حال باز کردن',
        failedToOpen: 'باز نشد',
        searched: 'جستجو شد',
        searching: 'در حال جستجو',
        ran: 'اجرا شد',
        running: 'در حال اجرا',
        ranCode: 'کد اجرا شد',
        runningCode: 'اسکریپت‌نویسی'
      },
      prefixes: {
        browser: 'مرورگر',
        web: 'وب'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `در حال اجرای ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `در حال اجرای ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'روی عنصر صفحه کلیک شد',
          pending: 'در حال کلیک روی عنصر صفحه',
          pendingAction: 'در حال کلیک'
        },
        browser_fill: {
          done: 'فیلد فرم پر شد',
          pending: 'در حال پر کردن فیلد فرم',
          pendingAction: 'در حال پر کردن'
        },
        browser_navigate: {
          done: 'صفحه باز شد',
          pending: 'باز کردن صفحه',
          pendingAction: 'باز کردن'
        },
        browser_snapshot: {
          done: 'عکس فوری صفحه ثبت شد',
          pending: 'در حال گرفتن عکس فوری صفحه',
          pendingAction: 'در حال گرفتن'
        },
        browser_take_screenshot: {
          done: 'اسکرین‌شات گرفته شد',
          pending: 'در حال گرفتن اسکرین‌شات',
          pendingAction: 'در حال گرفتن'
        },
        browser_type: {
          done: 'در صفحه تایپ شد',
          pending: 'در حال تایپ در صفحه',
          pendingAction: 'در حال تایپ'
        },
        clarify: {
          done: 'سؤالی پرسیده شد',
          pending: 'در حال پرسیدن سؤال',
          pendingAction: 'در حال پرسیدن'
        },
        cronjob: {
          done: 'کار کرون',
          pending: 'در حال زمان‌بندی کار کرون',
          pendingAction: 'در حال زمان‌بندی'
        },
        edit_file: {
          done: 'فایل ویرایش شد',
          pending: 'در حال ویرایش فایل',
          pendingAction: 'در حال ویرایش'
        },
        execute_code: {
          done: 'کد اجرا شد',
          pending: 'در حال اجرای اسکریپت',
          pendingAction: 'در حال اجرای اسکریپت'
        },
        image_generate: {
          done: 'تصویر تولید شد',
          pending: 'در حال تولید تصویر',
          pendingAction: 'در حال تولید'
        },
        list_files: {
          done: 'فایل‌ها فهرست شد',
          pending: 'در حال فهرست‌کردن فایل‌ها',
          pendingAction: 'در حال فهرست‌کردن'
        },
        patch: {
          done: 'فایل وصله شد',
          pending: 'در حال وصله‌کردن فایل',
          pendingAction: 'در حال وصله‌کردن'
        },
        read_file: {
          done: 'فایل خوانده شد',
          pending: 'در حال خواندن فایل',
          pendingAction: 'در حال خواندن'
        },
        search_files: {
          done: 'فایل‌ها جستجو شد',
          pending: 'در حال جستجوی فایل‌ها',
          pendingAction: 'در حال جستجو'
        },
        session_search_recall: {
          done: 'تاریخچه نشست جستجو شد',
          pending: 'در حال جستجوی تاریخچه نشست',
          pendingAction: 'در حال جستجو'
        },
        terminal: {
          done: 'فرمان اجرا شد',
          pending: 'در حال اجرای فرمان',
          pendingAction: 'در حال اجرا'
        },
        todo: {
          done: 'کارها به‌روزرسانی شد',
          pending: 'در حال به‌روزرسانی کارها',
          pendingAction: 'در حال به‌روزرسانی'
        },
        vision_analyze: {
          done: 'تصویر تحلیل شد',
          pending: 'در حال تحلیل تصویر',
          pendingAction: 'در حال تحلیل'
        },
        web_extract: {
          done: 'خواندن صفحه وب',
          pending: 'در حال خواندن صفحه وب',
          pendingAction: 'در حال خواندن'
        },
        web_search: {
          done: 'جست‌وجو در وب انجام شد',
          pending: 'در حال جست‌وجو در وب',
          pendingAction: 'در حال جست‌وجو'
        },
        write_file: {
          done: 'فایل ویرایش شد',
          pending: 'در حال ویرایش فایل',
          pendingAction: 'در حال ویرایش'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'دروازه OpenAmer متصل نیست',
    sudoSendFailed: 'ارسال رمز عبور sudo ناموفق بود',
    secretSendFailed: 'ارسال مقدار محرمانه ناموفق بود',
    sudoTitle: 'رمز عبور مدیر',
    sudoDesc:
      'OpenAmer برای اجرای یک فرمان ممتاز به رمز عبور sudo شما نیاز دارد. این رمز فقط به عامل محلی شما ارسال می‌شود.',
    sudoPlaceholder: 'رمز عبور sudo',
    secretTitle: 'مقدار محرمانه لازم است',
    secretDesc: 'OpenAmer برای ادامه به یک اعتبارنامه نیاز دارد.',
    secretPlaceholder: 'مقدار محرمانه'
  },
  desktop: {
    audioReadFailed: 'خواندن صدای ضبط‌شده ناموفق بود',
    sessionUnavailable: 'نشست در دسترس نیست',
    createSessionFailed: 'ایجاد نشست جدید ناموفق بود',
    promptFailed: 'درخواست ناموفق بود',
    providerCredentialRequired: 'پیش از ارسال اولین پیام، یک اعتبارنامه ارائه‌دهنده اضافه کنید.',
    emptySlashCommand: 'فرمان اسلش خالی',
    desktopCommands: 'فرمان‌های دسکتاپ',
    skillCommandsAvailable: count => `${count} دستور مهارت در دسترس است.`,
    warningLine: message => `هشدار: ${message}`,
    yoloArmed: 'YOLO برای این گفتگو فعال شد',
    yoloOff: 'YOLO خاموش',
    yoloSystem: active => `YOLO ${active ? 'روشن' : 'خاموش'} برای این جلسه`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'تغییر وضعیت YOLO ممکن نشد',
    profileStatus: current =>
      `پروفایل: ${current}. برای شروع گفتگو در پروفایل دیگر از /profile <name> یا انتخابگر «نشست جدید» استفاده کنید.`,
    unknownProfile: 'پروفایل ناشناس',
    noProfileNamed: (target, available) => `پروفایلی با نام «${target}» وجود ندارد. موجود: ${available}`,
    newChatsProfile: name => `گفتگوهای جدید از پروفایل ${name} استفاده خواهند کرد.`,
    setProfileFailed: 'تنظیم پروفایل ناموفق بود',
    sttDisabled: 'گفتار به متن در تنظیمات غیرفعال است.',
    stopFailed: 'توقف ناموفق بود',
    regenerateFailed: 'تولید مجدد ناموفق بود',
    editFailed: 'ویرایش ناموفق بود',
    resumeFailed: 'ازسرگیری ناموفق بود',
    resumeStrandedTitle: 'بارگذاری این نشست ممکن نشد',
    resumeStrandedBody:
      'اتصال به این نشست ناموفق بود و تلاش‌های خودکار متوقف شد. مطمئن شوید دروازه در حال اجراست، سپس دوباره تلاش کنید.',
    resumeRetry: 'تلاش دوباره',
    nothingToBranch: 'چیزی برای انشعاب نیست',
    branchNeedsChat: 'پیش از انشعاب، گفتگو را شروع یا ازسرگیری کنید.',
    sessionBusy: 'نشست مشغول است',
    branchStopCurrent: 'پیش از انشعاب این گفتگو، نوبت فعلی را متوقف کنید.',
    branchNoText: 'این پیام متنی برای انشعاب ندارد.',
    branchTitle: n => `پیش‌نویس: شاخه #${n}`,
    branchFailed: 'ایجاد شاخه ناموفق بود',
    deleteFailed: 'حذف ناموفق بود',
    archived: 'بایگانی شد',
    archiveFailed: 'بایگانی ناموفق بود',
    cwdChangeFailed: 'تغییر پوشه کاری ناموفق بود',
    cwdStagedTitle: 'پوشه کاری آماده شد',
    cwdStagedMessage: 'برای اعمال تغییرات cwd در این نشست فعال، بک‌اند دسکتاپ را دوباره راه‌اندازی کنید.',
    modelSwitchFailed: 'تغییر مدل ناموفق بود',
    sessionExported: 'نشست صادر شد',
    sessionExportFailed: 'صادرکردن نشست ممکن نشد',
    imageSaved: 'تصویر ذخیره شد',
    downloadStarted: 'دانلود آغاز شد',
    restartToUseSaveImage: 'برای استفاده از ذخیره تصویر، OpenAmer Desktop را دوباره راه‌اندازی کنید.',
    restartToSaveImages: 'برای ذخیره تصاویر، OpenAmer Desktop را دوباره راه‌اندازی کنید',
    imageDownloadFailed: 'دانلود تصویر ناموفق بود',
    openImage: 'باز کردن تصویر',
    downloadImage: 'دانلود تصویر',
    savingImage: 'در حال ذخیره تصویر',
    imagePreviewFailed: 'پیش‌نمایش تصویر ناموفق بود',
    imageAttach: 'پیوست تصویر',
    imageWriteFailed: 'نوشتن تصویر روی دیسک ناموفق بود.',
    imageAttachFailed: 'پیوست تصویر ناموفق بود',
    attachImages: 'پیوست تصاویر',
    clipboard: 'کلیپ‌بورد',
    noClipboardImage: 'تصویری در کلیپ‌بورد پیدا نشد',
    clipboardPasteFailed: 'چسباندن از کلیپ‌بورد ناموفق بود',
    dropFiles: 'فایل‌ها را رها کنید',
    handoff: {
      pickPlatform: 'مقصدی انتخاب کنید',
      success: platform => `به ${platform} واگذار شد. هر زمان اینجا ادامه دهید.`,
      systemNote: platform => `↻ به ${platform} واگذار شد — هر زمان اینجا ادامه دهید.`,
      failed: error => `واگذاری ناموفق بود: ${error}`,
      timedOut: 'مهلت انتظار برای درگاه تمام شد. آیا `openamer gateway` در حال اجراست؟'
    }
  },
  errors: {
    genericFailure: 'مشکلی پیش آمد',
    boundaryTitle: 'مشکلی در رابط کاربری پیش آمد',
    boundaryDesc: 'نما با خطای غیرمنتظره‌ای مواجه شد. گفتگوها و تنظیمات شما امن هستند.',
    reloadWindow: 'بارگذاری مجدد پنجره',
    openLogs: 'باز کردن لاگ‌ها'
  },
  ui: {
    search: {
      clear: 'پاک کردن جستجو'
    },
    pagination: {
      label: 'صفحه‌بندی',
      previous: 'قبلی',
      previousAria: 'رفتن به صفحه قبلی',
      next: 'بعدی',
      nextAria: 'رفتن به صفحه بعدی'
    },
    sidebar: {
      title: 'نوار کناری',
      description: 'نوار کناری موبایل را نمایش می‌دهد.',
      toggle: 'تغییر وضعیت نوار کناری'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent آماده است.',
          'امروز چه چیزی می‌سازیم؟',
          'از هر جایی شروع کنید.',
          'فضای کاری شما، تنها به اندازه یک پرامپت فاصله دارد.',
          'هر زمان که آماده باشید، من هستم.'
        ],
        bodies: [
          'سوالی بپرسید، یک خطا را جای‌گذاری کنید یا مرا به یک مخزن ارجاع دهید. من می‌توانم کدها را بخوانم، ابزارها را اجرا کنم و در عرضه محصول به شما کمک کنم.',
          'وظیفه را با کلمات خودتان توصیف کنید. من ابزارهای مناسب را انتخاب می‌کنم، برنامه‌ام را توضیح می‌دهم و قبل از مراحل ریسکی، تایید می‌گیرم.',
          'مسیر یک فایل، یک traceback یا یک ایده کلی را قرار دهید. من بررسی می‌کنم، مراحل بعدی را پیشنهاد می‌دهم و قابلیت بازگشت‌پذیری را حفظ می‌کنم.',
          'در مخزن جستجو کنید، فایل‌ها را ویرایش کنید، تست‌ها را اجرا کنید و PRها را باز کنید. هدف را به من بگویید و من بخش‌های مکانیکی را مدیریت می‌کنم.',
          'یک وظیفه، سوال یا قطعه کد را تایپ کنید. من جلسه را به خاطر می‌سپارم، به منابعم استناد می‌کنم و هرگاه مطمئن نباشم، توقف کرده و می‌پرسم.'
        ]
      },
      catgirl: {
        headlines: [
          'نیا~ امروز روی چه چیزی هک می‌کنیم؟',
          '*کشش* آماده کدنویسی هستم، نیا',
          'مرررپ! جلسه جدید باز شد',
          'دم بالا، پنجه‌ها جمع شده',
          'نیااا~ OpenAmer گزارش می‌دهد'
        ],
        bodies: [
          'یک فایل را جای‌گذاری کن، با یک باگ ور برو یا یک مخزن به من بده. من روی تست‌های شکست‌خورده می‌پرم و diffهای تمیزی به جا می‌گذارم، نیان~',
          'وظیفه را توصیف کن. من وصله می‌زنم، تست می‌کنم و روی PR تو خرخر می‌کنم. مراقب باش - من importهای استفاده نشده را گاز می‌گیرم!',
          'یک هدف به من بده و من آن را در کل کدبیس دنبال می‌کنم. خواندن، ویرایش، اجرا - همه با یک دم لرزان.',
          'یک خطا یا یک برنامه را جای‌گذاری کن. من مثل شکار دیباگ می‌کنم: آرام، دقیق و گاهی با سرعت‌های ناگهانی.',
          'کافیه بگی و من فایل‌هات رو می‌خونم، تست‌هات رو اجرا می‌کنم و با یک کامیت مرتب در برنچت لول می‌خورم.'
        ]
      },
      concise: {
        headlines: ['آماده.', 'در انتظار ورودی', 'شروع.', 'در حالت آماده‌باش', 'نوبت شماست'],
        bodies: [
          'وظیفه را توصیف کنید. من انجامش می‌دهم.',
          'کد، خطاها یا یک هدف را جای‌گذاری کنید. پاسخ‌های کوتاه، ویرایش‌های سریع.',
          'بپرسید. من فایل‌ها را می‌خوانم، تست‌ها را اجرا می‌کنم و وصله‌ها را می‌فرستم. بدون حاشیه.',
          'یک خط کافی است. من فقط زمانی بسط می‌دهم که لازم باشد.',
          'دستور، سوال یا مسیر فایل. بقیه با من.'
        ]
      },
      creative: {
        headlines: [
          'یک مخزن خالی، یک مکان‌نمای منتظر',
          'بوم سفید، کامپایلر گرم',
          'بیایید چیزی بسازیم',
          'فایل جدید، امکانات جدید',
          'الهام‌بخش وصل شده است'
        ],
        bodies: [
          'چه چیزی بسازیم؟ یک ایده، یک تابع نیمه‌خراب یا یک رویا را جای‌گذاری کنید. من آن را به شکل می‌آورم.',
          'یک جرقه به من بدهید - یک ویژگی، یک بازنویسی، یک پروتوتایپ جسورانه - و من آن را به کدی تبدیل می‌کنم که بتوانید اجرا کنید.',
          'چیزی را توصیف کنید که هنوز وجود ندارد. من تست‌ها، فایل‌ها و APIها را در یک پیش‌نویس کاربردی جمع می‌کنم.',
          'یک قصد بیاورید، نه یک مشخصات فنی. می‌توانیم سریع پروتوتایپ کنیم، بعداً اصلاح کنیم و دنیا را در حاشیه کدها بازنویسی کنیم.',
          'بگویید دنبال چه هستید. من مثال‌ها را ریمیکس می‌کنم، قطعه کدها را تطبیق می‌دهم و یک کامیت مرتب به جا می‌گذارم.'
        ]
      },
      helpful: {
        headlines: [
          'هر زمان که آماده باشید',
          'امروز چطور می‌توانم کمک کنم؟',
          'شروع کنیم',
          'بگویید چه لازم دارید',
          'سلام، OpenAmer اینجاست'
        ],
        bodies: [
          'بگو مخزنی را باز کنم، آزمون‌ها را اجرا کنم، باگی را رفع کنم یا پیش‌نویس PR بسازم. قدم‌به‌قدم با تو پیش می‌روم.',
          'یک فایل را نشانم بده، خطایی را بچسبان یا بگو چه می‌سازی. از همین‌جا ادامه می‌دهم.',
          'امتحان کن: تغییراتم را بررسی کن، مجموعه آزمون را اجرا کن یا این تابع را توضیح بده. هر چیزی درباره کدت بپرس.',
          'می‌توانم فایل‌ها را ویرایش کنم، دستورها را اجرا کنم، در وب جست‌وجو کنم و در باگ‌های سخت راهنمایی‌ات کنم. فقط کار را توضیح بده.',
          'برای شروع مسیر یک مخزن یا یک پرسش را بفرست. پاسخ‌ها را روشن نگه می‌دارم و به فایل‌هایی که تغییر داده‌ام پیوند می‌دهم.'
        ]
      },
      hype: {
        headlines: [
          'بزن بریم! آماده انتشار!',
          'OPENAMER آنلاین است. بریم!',
          'نشست جدید، پیروزی‌های بی‌پایان',
          'کاملاً آماده و متمرکز',
          'آماده. خیلی آماده. بیش از حد آماده.'
        ],
        bodies: [
          'آن باگ، آن مخزن، آن ایده قابلیت دیوانه‌وار را بچسبان — من کاملاً متمرکز و آماده‌ام. تغییرات تمیز. آزمون‌های سبز. همین حالا.',
          'کارت را رها کن و ببین چطور می‌ترکانم. فایل‌ها خوانده می‌شوند، تست‌ها اجرا می‌شوند، PRها باز می‌شوند — امروز نمی‌بازیم، رفیق.',
          'بدترین باگت را بیاور. می‌خوانم، وصله می‌کنم، تست می‌کنم، کامیت می‌کنم انگار جانم به آن بسته است. بزن بریم!',
          'وظیفه را توصیف کن. از فایل‌ها تند می‌گذرم، تست‌های شکست‌خورده را خرد می‌کنم، و کامیتی می‌گذارم که حال می‌دهد. برو برو برو.',
          'یک غلط تایپی کوچک یا ریفکتور بزرگ — فرقی ندارد. امروز کد تمیز تحویل می‌دهم. کار را بگو و بیا کار کنیم.'
        ]
      },
      kawaii: {
        headlines: [
          'سلام! آماده‌ام کمک کنم! (^_^)',
          'OpenAmer-چان اینجاست! <3',
          'بیا با هم کد بزنیم!! :3',
          'منتظر آرزویت هستم~',
          'آماده و خوشحال! (>.<)'
        ],
        bodies: [
          'یک باگ یا مسیر فایل را پیست کن و خیلی مهربانانه درستش می‌کنم. تست‌ها، دیف‌ها، PRها — همه با کلی توجه! *درخشش*',
          'بگو چه می‌سازی! من ریفکتورها، کمک‌کننده‌های کوچک، و مخزن‌های بزرگ و ترسناک را یکسان دوست دارم (>w<)',
          'یک خطا، یک هدف، یا یک پوشه کامل بینداز. با کلی عشق مرتبش می‌کنم و پیام کامیت تمیز می‌گذارم!',
          'هر بار یک کار، تمیز و مرتب! می‌تونم تست‌ها رو اجرا کنم، فایل‌ها رو پچ کنم، و دوباره ریپوت رو دنج و راحت کنم <3',
          'سلام کن یا یک استک‌تریس بچسبون! هیچ کاری کوچیک نیست، هیچ ریپویی آن‌قدر درهم و پیچیده نیست. با هم بازش می‌کنیم!'
        ]
      },
      noir: {
        headlines: [
          'یک ریپوی دیگر، یک شب بارانی دیگر',
          'مکان‌نما چشمک می‌زند. من هم همین‌طور.',
          'OpenAmer. بازرس کد.',
          'شب آرام، پرامپت باز',
          'هیچ پرونده‌ای آن‌قدر کوچک نیست'
        ],
        bodies: [
          'بگو چی خراب شده. فایل‌ها رو می‌خونم، دنبال رد انگشت می‌گردم، و صبح یک دیف روی میز می‌ذارم.',
          'تو یک باگ داری. من صبر و یک ترمینال دارم. اسم پرونده رو بگو؛ آن‌قدر روش کار می‌کنم تا حرف بزنه.',
          'استک‌تریس، فایل مشکوک، و آلیبی رو بچسبون. بین خطوط رو می‌خونم و با حقیقت برمی‌گردم.',
          'هر باگی یک رد پا جا می‌ذاره. ریپو و یک سرنخ بده — دنبالش می‌کنم، پچش می‌کنم، و پرونده رو می‌بندم.',
          'یک غلط تایپی، یک سگفالت، یک معماری کامل پوسیده — کلیدها رو بده. تست‌های تمیز برمی‌گردونم.'
        ]
      },
      philosopher: {
        headlines: [
          'کدنویسی پرسیدن است. بپرس.',
          'نشانگری که چشمک می‌زند، ذهنی باز',
          'با یک پرسش آغاز کن',
          'کد را بسنج، سپس سخن بگو',
          'مخزن بررسی‌نشده ارزش اجرا ندارد'
        ],
        bodies: [
          'چه مشکلی پیش رویت نشسته؟ توصیفش کن، تا شکل و علت و راه‌حلش را بررسی کنیم.',
          'هر باگ پرسشی در لباس مبدل است. پرسش خود را بگو؛ می‌خوانم، استدلال می‌کنم و پاسخی — و یک وصله — برمی‌گردانم.',
          'چه می‌خواهی بسازی، یا بفهمی؟ از اصول نخستین استدلال می‌کنم، ویرایش می‌کنم و با آزمون‌ها می‌سنجم.',
          'پایانی را که می‌جویی توصیف کن. آن را از میان فایل‌ها، آزمون‌ها و مستندات دنبال می‌کنم و آنچه را در مسیر یافتم گزارش می‌دهم.',
          'مسیری، معما یا اصلی را بازگو. منطق را ردیابی می‌کنم، تغییری پیشنهاد می‌دهم و هر ویرایش را توجیه می‌کنم.'
        ]
      },
      pirate: {
        headlines: [
          'درود! آمادهٔ دریانوردی در مخزن',
          'OpenAmer در سکان، آرر',
          'وظیفه چیه، ناخدا؟',
          'لنگرها بالا، صفحه‌کلید آماده',
          'یوهو! منتظر دستور'
        ],
        bodies: [
          'صیدت را بگو — باگ، قابلیت، یا تست نفرین‌شده — تعقیبش می‌کنم، رفیق. دیف‌ها برای غنیمت.',
          'نقشه‌ها (کد) را نشانم بده، بدنه را وصله می‌کنم، توپ‌ها (تست‌ها) را شلیک می‌کنم، یک درخواست ادغام تمیز برمی‌افرازم.',
          'یک خطا یا یک نقشه را بچسبان، ای سگ دریایی. رد پشته را طی می‌کنم و گنج می‌آورم: تست‌های سبز.',
          'بگو کجا ایکس نقطه را علامت می‌زند. با نظم یک خدمه درست می‌خوانم، ویرایش می‌کنم و کامیت می‌کنم، آرر.',
          'یک باگ، مسیر یک ریپو، یا یک ایده وحشی به من بینداز. مستندات را غارت می‌کنم و با کد کارکننده برمی‌گردم.'
        ]
      },
      shakespeare: {
        headlines: [
          'بفرمایید، چه وظیفه‌ای می‌آورید؟',
          'هان! OpenAmer آماده است',
          'چه خبری از مخزن تو؟',
          'صحنه آماده است، نشانگر چشمک می‌زند',
          'بگو، و من عمل خواهم کرد'
        ],
        bodies: [
          'باگ، فایل یا تست خسته‌کننده‌ات را بگو، و من آن را با دستی دانشمند و دیفی صادقانه اصلاح خواهم کرد.',
          'کدی که تو را آزار می‌دهد بنام. من خواهم خواند، بازبینی خواهم کرد و وصله‌ای بسیار زیبا و پاکیزه خواهم ساخت.',
          'ردپای پشته (stack trace) یا رویایت را ارائه کن. من فایل‌ها را می‌پایم، تست‌ها را اجرا می‌کنم و در ساده‌ترین قالب گزارش می‌دهم.',
          'هدف خود را شرح دهید، جناب یا سرکار خانم. شاخه‌های شما هرس خواهد شد و باگ‌ها از قلمرو رانده می‌شوند.',
          'یک خط قصد کافی است. من می‌خوانم، ویرایش می‌کنم، کامیت می‌کنم - و تاریخچه‌ات را بی‌لکه باقی می‌گذارم.'
        ]
      },
      surfer: {
        headlines: [
          'یو رفیق، تسک چیه؟',
          'موج‌ها عالیه، آماده کد زدن',
          'روی پرامپت منتظرم',
          'مشتاقم کمک کنم، داداش',
          'جزر و مد اومده، کرسر داره چشمک می‌زنه'
        ],
        bodies: [
          'یه فایل، یه باگ یا یه استک تریس خفن بنداز - من ردیفش می‌کنم. دیف‌های تمیز، تست‌های سبز، بدون سقوط.',
          'مسیر ریپو یا باگی که رو اعصابته رو پیست کن. می‌ریم توش، درستش می‌کنیم و می‌ایم بیرون. راحت.',
          'وایب رو بهم بگو: فیچر، ریفکتور، هات‌فیکس. تست‌ها رو می‌زنم، پچ رو می‌فرستم و همه چیز رو ریلکس نگه می‌دارم، داداش.',
          'باگ بزرگه؟ غلط املایی کوچیکه؟ بازنویسی کامله؟ فقط اشاره کن. من کد رو ردیف می‌کنم؛ تو با کامیت‌های خفن حال کن.',
          'تسک رو بگو و بزنیم بریم. می‌خوانم، ویرایش می‌کنم، تست می‌کنم و کامیتی نرم‌تر از نسیم صبح می‌گذارم.'
        ]
      },
      teacher: {
        headlines: [
          'کلاس شروع شد',
          'امروز چه چیزی یاد بگیریم؟',
          'آماده‌ام تا تو را راهنمایی کنم',
          'سوالی داشته باش بیار',
          'بیا با مبانی شروع کنیم'
        ],
        bodies: [
          'درباره هر فایل، مفهوم یا خطایی بپرس. من دلیلش را توضیح می‌دهم، نه فقط راه حل را، و یک مثال عملی نشان می‌دهم.',
          'کد را برای بازبینی، باگ را برای دیباگ یا مفهومی را برای کالبدشکافی پیست کن. من گام به گام تو را راهنمایی می‌کنم.',
          'مشکل را به اشتراک بگذار. من آن را به بخش‌های کوچک تقسیم می‌کنم، هر کدام را توضیح می‌دهم و تو را قادر می‌کنم بعدی را تنها حل کنی.',
          'با هم کد را می‌خوانیم، علت ریشه‌ای را پیدا می‌کنیم و مدلی ذهنی می‌سازیم که دفعه بعد بتوانی از آن استفاده کنی.',
          'موضوع را بنام یا تکه کد را پیست کن. منتظر توضیحات، نمودارهای متنی و تمرین‌ها باش.'
        ]
      },
      technical: {
        headlines: [
          'شل متصل شد. در انتظار ورودی.',
          'حلقه ایجنت در حالت بیکاری',
          'آماده اعزام',
          'ورودی استاندارد باز است',
          'ابزارها مقداردهی شدند'
        ],
        bodies: [
          'مسیر ریپو، تست شکست‌خورده یا استک تریس را ارائه دهید. ابزارها: fs, git, exec, search, patch, http.',
          'یک پرامپت بفرستید تا فراخوانی ابزارها آغاز شود. پشتیبانی از ویرایش چند فایلی، اجرای تست، عملیات git و دریافت وب.',
          'تسک را وارد کنید. من برنامه‌ریزی می‌کنم، ابزارها را فراخوانی می‌کنم و خروجی را تایید می‌کنم. لاگ‌ها به صورت آنلاین جاری می‌شوند؛ دیف‌ها پیش از اعمال بازگردانده می‌شوند.',
          'پذیرای زبان طبیعی یا دستورات ساختاریافته. جریان معمول: خواندن -> برنامه‌ریزی -> پچ -> تست -> گزارش.',
          'سیستم فایل، ترمینال، git، مرورگر، جستجو. تغییر را شرح دهید؛ من دیف‌ها و خروجی تست را برمی‌گردانم.'
        ]
      },
      uwu: {
        headlines: [
          'اووو آماده‌ام کمک کنم!',
          'OpenAmer-san داره گوش می‌ده',
          '*صدای کیبورد کوچولو*',
          'بیا چیزها رو با هم درست کنیم!',
          'منتظر دستور شما هستم!'
        ],
        bodies: [
          'یه فایل باگی یا یه هدف پیست کن~ من می‌خوانم، پچ می‌کنم و تست می‌کنم، همه‌اش با جای پاهای کوچولو روی دیف owo',
          'تسک رو بهم بگو، هر چقدر هم کوچولو باشه~ قول می‌دم کامیت‌های تمیز و ریفکتورهای ملایم بدم، نیوو~',
          'پیغام خطات رو اینجا بنداز! من مقصر رو پیدا می‌کنم، درستش می‌کنم و یه مجموعه تست خوشحال از خودم به جا می‌گذارم owo',
          'مسیر ریپو یا یه باگ کوچولو بهم بده و من مراقبش هستم uwu. با کد بد سخت‌گیر، با تو مهربون~',
          "من می‌تونم تست‌ها رو اجرا کنم، فایل‌ها رو ویرایش کنم و PRهای 'لطفاً نگاه کنید' باز کنم. فقط کلمه رو بگو، دوست من uwu"
        ]
      }
    },
    fallback: {
      headlines: [
        'امروز روی چه چیزی کار می‌کنیم؟',
        'چی تو ذهنته؟',
        'OpenAmer باید به چی نگاه کنه؟',
        'از کجا شروع کنیم؟',
        'چی نیاز به توجه داره؟'
      ],
      bodies: [
        'یک باگ، برنچ، برنامه یا ایده‌ای خام بفرست. من ریپو را بررسی می‌کنم و آن را به گام عملی بعدی تبدیل می‌کنم.',
        'کد، سوال یا بخشی که گیر کردی را بیاور. من قبل از اعمال تغییرات، شرایط را می‌سنجم.',
        'تسک، مسیر شکست‌خورده یا برنامه‌ای نیمه‌کاره بفرست. من کمک می‌کنم آن را به عمل تبدیل کنی.',
        'مشکل، هدف یا فایل را بیاور. من ابتدا بررسی می‌کنم و گام بعدی را ملموس نگه می‌دارم.',
        'زمینه (context) موجود را بفرست. من کمک می‌کنم آن را به یک برنامه یا یک اصلاح تبدیل کنی.'
      ]
    },
    personaMode: {
      headlines: [
        'حالت ${label} روشن است. روی چه چیزی کار کنیم؟',
        '${label} OpenAmer باید چه چیزی را ببیند؟',
        'حالت ${label} آماده است.',
        '${label} OpenAmer باید به چه چیزی بپردازد؟',
        'از کجا باید شروع کنیم؟'
      ],
      bodies: [
        'تسک، فایل یا ایده‌ای خام بفرست. من از صدای پیکربندی شده تو استفاده می‌کنم و کار را بر اساس این ریپو پیش می‌برم.',
        'زمینه یا بخش گیرکرده را بیاورید. با شخصیت تنظیم‌شدهٔ شما هماهنگ می‌شوم.',
        'مشکل، فایل یا ایده را بفرستید. از شخصیتی که تنظیم کرده‌اید پیروی می‌کنم.',
        'کار را اینجا بگذارید. کار را در همین مخزن نگه می‌دارم.',
        'زمینه را بدهید تا در حالت ${label} پاسخ بدهم.'
      ]
    }
  },
  menu: {
    file: 'فایل',
    view: 'نمایش',
    agent: 'عامل',
    help: 'راهنما',
    newSession: 'نشست جدید',
    settings: 'تنظیمات',
    sidebar: 'نوار کناری',
    fileBrowser: 'مرورگر فایل',
    layoutEditor: 'ویرایشگر چیدمان',
    skills: 'مهارت‌ها',
    cron: 'کارهای زمان‌بندی‌شده',
    profiles: 'پروفایل‌ها',
    agents: 'عامل‌ها',
    artifacts: 'آرتیفکت‌ها',
    keybinds: 'میانبرهای صفحه‌کلید',
    about: 'درباره OpenAmer',
    search: 'جستجو',
    language: 'زبان',
    theme: 'پوسته',
    themeLight: 'روشن',
    themeDark: 'تیره',
    themeSystem: 'سیستم'
  }
})
