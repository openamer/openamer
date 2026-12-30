import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ks — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ks = defineLocale({
  common: {
    error: 'غلطی',
    expand: 'پھہلاو',
    failed: 'ناکام',
    formatJson: 'JSON فارمیٹ کریو',
    free: 'خالی',
    loading: 'لوڈ گژھان…',
    notSet: 'سیٹ نہٕ',
    refresh: 'تازہ کریو',
    remove: 'ہٹاو',
    replace: 'بدل کریو',
    retry: 'بیہ کوشش',
    run: 'چلایو',
    send: 'ہیژھاو',
    set: 'سیٹ کریو',
    skip: 'چھوڑیو',
    update: 'اپڈیٹ کریو',
    on: 'آن',
    off: 'آف',
    apply: 'لاگو کریو',
    back: 'واپس',
    save: 'محفوظ کریو',
    saving: 'محفوظ کران…',
    cancel: 'منسوخ کریو',
    change: 'تبدیل کریو',
    choose: 'چُنِو',
    clear: 'صاف کریو',
    close: 'بند کریو',
    collapse: 'سمٹیو',
    confirm: 'تصدیق کریو',
    connect: 'جوڑیو',
    connecting: 'جوڑان',
    continue: 'جاری رکھیو',
    copied: 'کاپی گو',
    copy: 'کاپی کریو',
    copyFailed: 'کاپی ناکام',
    delete: 'مٹاو',
    docs: 'دستاویزات',
    done: 'مکمل',
    tryHint: term => `“${term}” प्रयोग करें`
  },
  fileMenu: {
    revealFinder: 'Finder منز ظاہر کریو',
    revealExplorer: 'File Explorer منز ظاہر کریو',
    revealFileManager: 'شامل فولڈر کھولیو',
    revealInSidebar: 'فائل ٹری مَنٛز ظاہر کریو',
    copyPath: 'رستہ کاپی کریو',
    copyRelativePath: 'نسبتی رستہ کاپی کریو',
    rename: 'ناو بدلیو…',
    delete: 'مِٹاوِو',
    renameTitle: 'ناو بدلیو',
    renameLabel: 'نو ناو',
    deleteBody: 'یہ چھُ ٹراشس مَنٛز ہَلاونہٕ یوان — تۄہہ تِتھ پیٹھ واپس آنِتھ ہیکِو.',
    pathCopied: 'رستہ کاپی گوم',
    deleteTitle: name => `${name} हटाएँ?`
  },
  boot: {
    ready: 'OpenAmer ڈیسک ٹاپ چھُ تیار',
    steps: {
      connectingGateway: 'لائیو ڈیسک ٹاپ گیٹ وے سٟتؠ جوڑان',
      loadingSettings: 'OpenAmer سیٹنگز لوڈ کران',
      loadingSessions: 'حالیہ سیشنز لوڈ کران',
      startingDesktopConnection: 'ڈیسک ٹاپ کنکشن شروع کران',
      startingOpenAmerDesktop: 'OpenAmer ڈیسک ٹاپ شروع کران…'
    },
    errors: {
      backgroundExited: 'OpenAmer بیک گراؤنڈ پروسیس چھُ نِکھتھ.',
      backgroundExitedDuringStartup: 'شروع کرن دوران OpenAmer بیک گراؤنڈ پروسیس نِکھتھ.',
      backendStopped: 'بیک اینڈ بند گوم',
      desktopBootFailed: 'ڈیسک ٹاپ بوٹ ناکام گوم',
      gatewayConnectionLost: 'گیٹ ویے سے رابطہ گم ہو گیا',
      gatewaySignInRequired: 'گیٹ ویے سے لاگ ان کی ضرورت ہے',
      ipcBridgeUnavailable: 'ڈیسک ٹاپ IPC پل غیر دستیاب ہے'
    },
    failure: {
      signInIncompleteTitle: 'سائن اِن نامکمل',
      signInIncompleteMessage: 'لاگ اِن ونڈو بند گٔی تصدیق مکمل گژھنہ برونٹھ',
      signInFailed: 'سائن اِن ناکام',
      signInToRemoteGateway: 'ریموٹ گیٹ وے منز سائن اِن کٔرِو',
      identityProvider: 'تُہند شناخت فراہم کرن وول',
      title: 'OpenAmer شروع نہیں کر سکا',
      description:
        'پس‌تہ گیٹوے نہیں چلی آئی۔ ہنٹنے کا کوئی بھی مرحلہ آزمائیں۔ یہاں کچھ بھی آپ کی چیٹس یا سیٹنگز نہیں ڈیلیٹ کرتا۔',
      remoteTitle: 'ریموٹ گیٹ ویے سے لاگ ان کی ضرورت ہے',
      remoteDescription:
        'آپ کا ریموٹ گیٹ ویے سیشن ختم ہو گیا۔ دوبارہ رابطہ کرنے کے لیے دوبارہ لاگ ان کریں۔ یہاں کچھ بھی آپ کے چیٹس یا سیٹنگز کو حذف نہیں کرتا۔',
      retry: 'دوبارہ کوشش',
      repairInstall: 'درستگی انسٹال',
      useLocalGateway: 'مقامی گیٹ ویے کا استعمال کریں',
      gatewaySettings: 'گیٹ ویے سیٹنگز',
      back: 'پیچھے',
      openLogs: 'لاگز کھولیں',
      repairHint: 'درستگی انسٹالر کو دوبارہ چلا سکتی ہے اور ایک نئے مشین پر کچھ منٹ لے سکتی ہے۔',
      remoteSignInHint: signInLabel =>
        `सहेजे गए रिमोट ब्राउज़र सत्र से साइन आउट करता है, फिर ${signInLabel} खोलता है। बंडल किए गए बैकएंड पर स्विच करने के लिए स्थानीय गेटवे का उपयोग करें।`,
      signOutAndSignIn: 'لاگ آؤٹ اور لاگ ان',
      remoteFailureHint: 'گیٹ ویے URL کا جائزہ لیں اور گیٹ ویے سیٹنگز میں لاگ ان کریں، یا مقامی گیٹ ویے سے سوئچ کریں۔',
      hideRecentLogs: 'تازہ لاگز چھپائیں',
      showRecentLogs: 'تازہ لاگز دکھائیں',
      signedInTitle: 'لاگ ان کیا گیا',
      signedInMessage: 'ریموٹ گیٹ ویے سے دوبارہ رابطہ قائم کرنا…',
      signInWithProvider: provider => `${provider} के साथ साइन इन करें`
    },
    desktopBootFailedWithMessage: message => `डेस्कटॉप बूट विफल: ${message}`
  },
  notifications: {
    region: 'اطلاعات',
    hide: 'ژھپاو',
    show: 'ہاو',
    clearAll: 'سٲری صاف کٔرِو',
    dismiss: 'اطلاعات ہٹاو',
    details: 'تفصیلات',
    copyDetail: 'تفصیل کاپی کٔرِو',
    copyDetailFailed: 'اطلاعات تفصیل کاپی کرنہٕ نہ آیہ',
    backendOutOfDateTitle: 'بیک اینڈ کالہٕ گژھمُت',
    backendOutOfDateMessage:
      'تُہند OpenAmer بیک اینڈ چھُ یَتھ ڈیسک ٹاپ بلڈ پٲٹھہٕ پرانہٕ تہٕ ممکن چھُ صحیح کٲم نہ کٔرِو۔ میلانَس خٲطرٕ اپ ڈیٹ کٔرِو۔',
    installMethodUnsupportedTitle: 'انسٹال طریقہ نہ تعاون یافتہ',
    updateOpenAmer: 'OpenAmer اپ ڈیٹ کٔرِو',
    updateReadyTitle: 'اپ ڈیٹ تیار',
    seeWhatsNew: 'نٔو کیا چھُ ونہِو',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT چھُ ELEVENLABS_API_KEY درکار۔',
      elevenLabsRejectedKey: 'ElevenLabs API key رد کوٚر (401).',
      gatewayAuthFailed: 'گیٹ وے تصدیق ناکام — پنٕن API_SERVER_KEY ژھانڈیو.',
      methodNotAllowed:
        'ڈیسک ٹاپ بیک اینڈن یہ درخواست رد کوٚر (405: طریقہ اجازت نہٕ). OpenAmer Desktop دوبارہ شروع کرنٕچ کوشش کریو.',
      microphonePermission: 'مائیکروفون اجازت رد کرنہٕ آو.',
      openaiRejectedApiKey: 'OpenAI API key رد کوٚر.',
      openaiTtsNeedsKey: 'OpenAI TTS چھُ VOICE_TOOLS_OPENAI_KEY یا OPENAI_API_KEY درکار.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ने API कुंजी को अस्वीकार कर दिया (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: 'آواز موڈ استعمال کرنہٕ خٲطرٕ speech-to-text ترتیب دیو.',
      couldNotStartSession: 'وائس سیشن شروع کرنہٕ نہٕ آو.',
      microphoneAccessDenied: 'مائیکروفون رسائی رد کرنہٕ آو.',
      microphoneConstraintsUnsupported: 'یہ ڈیوائس چھِ مائیکروفون پابندیاں نہٕ سپورٹ کران.',
      microphoneFailed: 'مائیکروفون ناکام.',
      microphoneInUse: 'مائیکروفون چھُ ہیوٚنٹھ اَکھ بیٚہ ایپ استعمال کران.',
      microphonePermissionDenied: 'مائیکروفون اجازت رد کرنہٕ آو.',
      microphoneStartFailed: 'مائیکروفون ریکارڈنگ شروع کرنہٕ نہٕ آو.',
      microphoneUnsupported: 'یہ رن ٹائم چھُ مائیکروفون ریکارڈنگ نہٕ سپورٹ کران.',
      noMicrophone: 'کانہہ مائیکروفون نہٕ لبنہٕ.',
      noSpeechDetected: 'کانہہ گفتار نہٕ لبنہٕ.',
      playbackFailed: 'وائس پلے بیک ناکام.',
      recordingFailed: 'وائس ریکارڈنگ ناکام.',
      transcriptionFailed: 'وائس ٹرانسکرپشن ناکام.',
      transcriptionUnavailable: 'آواز ہُنٛد متن ہنوز دٔستیاب چھُنہٕ.',
      tryRecordingAgain: 'بیٚیہ ریکارڈ کرنٕچ کوشش کٔرِو.',
      unavailable: 'آواز دٔستیاب چھُنہٕ'
    },
    native: {
      approvalTitle: 'منظوری درکار',
      approveAction: 'منظور کٔرِو',
      rejectAction: 'مسترد کٔرِو',
      inputTitle: 'اِنپُٹ درکار',
      inputBody: 'OpenAmer چھُ تُہنٛدس جوابس منتظر.',
      turnDoneTitle: 'OpenAmer مکمل گۆم',
      turnDoneBody: 'جواب تیار چھُ.',
      turnErrorTitle: 'ٹرن ناکام گۆم',
      backgroundDoneTitle: 'پس منظر کام مکمل گۆم',
      backgroundFailedTitle: 'پس منظر کام ناکام گۆم',
      creditsTitle: 'کریڈٹس'
    },
    more: count => `${count} بیٚیہِ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} نوٚو تبدیلی${count === 1 ? '' : 's'} دستیاب چھِ۔`
  },
  titlebar: {
    showSidebar: 'سائیڈ بار ہاوُن',
    search: 'ژھانٛڈُن',
    searchTitle: 'سیشن، ویو تہٕ ایکشن ژھانٛڈِو',
    swapSidebarSides: 'سائیڈ بار کِنہٕ بدلٲوِو',
    swapSidebarSidesTitle: 'سیشن تہٕ فائل براوزر کِنہٕ بدلٲوِو',
    hideRightSidebar: 'دٔچھنِ سائیڈ بار ژھپاوُن',
    showRightSidebar: 'دٔچھنِ سائیڈ بار ہاوُن',
    muteHaptics: 'ہاپٹکس خاموش کٔرِو',
    unmuteHaptics: 'ہاپٹکس چالو کٔرِو',
    openSettings: 'سیٹنگز کھولِو',
    openStarmap: 'میموری گراف کھولِو',
    openKeybinds: 'کی بورڈ شارٹ کٹس',
    layoutEditor: 'لے آؤٹ ایڈیٹر',
    hideSidebar: 'سائیڈبار لُکاوِو',
    layoutEditorTitle: 'لیاٹ ایڈیٹر — ⌘-click لیاپٹ ریسیٹ کرتا ہے',
    minimize: 'منیمائز',
    maximize: 'میکسیمائز',
    closeWindow: 'بند'
  },
  keybinds: {
    title: 'کی بورڈ شارٹ کٹس',
    search: 'شارٹ کٹس ژھانٛڈِو…',
    rebind: 'دوبارٕ بائنڈ کٔرِو',
    reset: 'ڈیفالٹس پٮ۪ٹھ ری سیٹ کٔرِو',
    resetAll: 'سٲری ری سیٹ کٔرِو',
    pressKey: 'کانٛہہ کی دباوِو…',
    set: 'مقرر کریو',
    categories: {
      composer: 'کمپوزر',
      profiles: 'پروفائلز',
      session: 'سیشن',
      navigation: 'نیویگیشن',
      view: 'نظر'
    },
    actions: {
      'keybinds.openPanel': 'کی بورڈ شارٹ کٹس کھولیو',
      'nav.commandPalette': 'کمانڈ پیلیٹ کھولیو',
      'nav.commandCenter': 'کمانڈ سینٹر کھولیو',
      'nav.settings': 'ترتیبات کھولیو',
      'nav.profiles': 'پروفائلز کھولیو',
      'nav.skills': 'ہنر کھولیو',
      'nav.messaging': 'پیغام رسانی کھولیو',
      'nav.artifacts': 'آرٹیفیکٹس کھولیو',
      'nav.cron': 'شیڈول شدہ جابز کھولیو',
      'nav.agents': 'ایجنٹس کھولیو',
      'session.new': 'نو سیشن',
      'session.newTab': 'نو سیشن ٹیب',
      'session.newWindow': 'نو ونڈو',
      'session.next': 'اگلا سیشن',
      'session.prev': 'پؠٹھٕ سیشن',
      'session.slot.1': 'تازٕ سیشن 1 کُن بدلاوُ',
      'session.slot.2': 'تازٕ سیشن 2 کُن بدلاوُ',
      'session.slot.3': 'تازٕ سیشن 3 کُن بدلاوُ',
      'session.slot.4': 'تازٕ سیشن 4 کُن بدلاوُ',
      'session.slot.5': 'تازٕ سیشن 5 کُن بدلاوُ',
      'session.slot.6': 'تازٕ سیشن 6 کُن بدلاوُ',
      'session.slot.7': 'تازٕ سیشن 7 کُن بدلاوُ',
      'session.slot.8': 'تازٕ سیشن 8 کُن بدلاوُ',
      'session.slot.9': 'تازٕ سیشن 9 کُن بدلاوُ',
      'session.focusSearch': 'سیشن ژھارِو',
      'session.togglePin': 'موجودٕ سیشن پن / پن ہٹاوِو',
      'workspace.newWorktree': 'نٕو ورک ٹری',
      'composer.focus': 'کمپوزر فوکس کٔرِو',
      'composer.modelPicker': 'ماڈل چُنن وول کھولِو',
      'composer.voice': 'وائس گفتگو شۆروٗ / بند کٔرِو',
      'view.toggleSidebar': 'سیشن سائیڈبار ٹوگل کٔرِو',
      'view.toggleRightSidebar': 'فائل براؤزر ٹوگل کٔرِو',
      'view.toggleReview': 'ریویو پین ٹوگل کٔرِو',
      'view.showFiles': 'فائل براؤزر وُچھاوِو',
      'profile.switch.10': 'پروفائل 10 منتقل کریو',
      'profile.switch.11': 'پروفائل 11 منتقل کریو',
      'profile.switch.12': 'پروفائل 12 منتقل کریو',
      'profile.switch.13': 'پروفائل 13 منتقل کریو',
      'profile.switch.14': 'پروفائل 14 منتقل کریو',
      'profile.switch.15': 'پروفائل 15 منتقل کریو',
      'profile.switch.16': 'پروفائل 16 منتقل کریو',
      'profile.switch.17': 'پروفائل 17 منتقل کریو',
      'profile.switch.18': 'پروفائل 18 منتقل کریو',
      'profile.next': 'اگل پروفائل',
      'profile.prev': 'پچھل پروفائل',
      'profile.toggleAll': 'سٲری پروفائل ویو ٹوگل کریو',
      'profile.create': 'پروفائل بنٲویو',
      'composer.send': 'پیغام ہٲلیو',
      'composer.newline': 'نوٚی لائن دٲخل کریو',
      'composer.steer': 'چلن وول ٹرن ہدایت کریو',
      'composer.queue': 'پیغام قطار کریو',
      'composer.sendQueued': 'اگل قطار ٹرن ہٲلیو',
      'composer.mention': 'فائل، فولڈر، URL حوالہ کریو',
      'composer.slash': 'سلیش کمانڈ پیلیٹ',
      'view.showTerminal': 'ٹرمینل کو ٹوگل کریں',
      'view.newTerminal': 'نیا ٹرمینل',
      'view.nextTerminal': 'اگلا ٹرمینل',
      'view.prevTerminal': 'پچھلا ٹرمینل',
      'view.closeTerminal': 'ٹرمینل بند کریں',
      'view.terminalSelection': 'ٹرمینل انتخاب کو کمپوزر بھیجیں',
      'view.closeTab': 'ٹب بند کریں',
      'view.reopenTab': 'بند شدہ ٹب دوبارہ کھولیں',
      'view.flipPanes': 'سائڈ بار کی طرفین بدلیں',
      'appearance.toggleMode': 'لائٹ / ڈارک ٹوگل کریں',
      'profile.default': 'ڈیفٹ پروفائل پر سوئچ کریں',
      'profile.switch.1': 'پروفائل 1 پر سوئچ کریں',
      'profile.switch.2': 'پروفائل 2 پر سوئچ کریں',
      'profile.switch.3': 'پروفائل 3 پر سوئچ کریں',
      'profile.switch.4': 'پروفائل 4 پر سوئچ کریں',
      'profile.switch.5': 'پروفائل 5 پر سوئچ کریں',
      'profile.switch.6': 'پروفائل 6 پر سوئچ کریں',
      'profile.switch.7': 'پروفائل 7 پر سوئچ کریں',
      'profile.switch.8': 'پروفائل 8 پر سوئچ کریں',
      'profile.switch.9': 'پروفائل 9 تبدیل کریں',
      'composer.help': 'تیز مدد',
      'composer.history': 'پاپ اوور اور تاریخ',
      'composer.cancel': 'پاپ اوور بند کریں · رن منسوخ کریں'
    },
    subtitle: open => `रीबाइंड करने के लिए शॉर्टकट पर क्लिक करें · ${open} इस पैनल को फिर से खोलता है।`,
    conflictWith: label => `“${label}” से भी जुड़ा है`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer کریڈٹس ختم',
    fallbackMessage: 'تُہنٛدس اکاؤنٹس مَنٛز کریڈٹس چھِ ختم. جاری رکھنہٕ خٲطرٕ کریڈٹس زٕوِو.',
    openBilling: 'بلنگ کھولِو',
    addCredits: 'کریڈٹس زٕوِو',
    dismiss: 'بند کٔرِو',
    titleProvider: provider => `क्रेडिट समाप्त — ${provider}`
  },
  settings: {
    notifications: {
      kinds: {
        credits: {
          description: 'کریڈٹ رسائی روکھ یا بحال چھے۔',
          label: 'کریڈٹ ایلرٹز'
        },
        approval: {
          label: 'approval کی ضرورت ہے',
          description: 'ایک کمانڈ آپ کے انتظار میں ہے تاکہ اس کی منظوری یا انکاری کریں۔'
        },
        input: {
          label: 'ان پٹ کی ضرورت ہے',
          description: 'OpenAmer نے ایک سوال پوچھا ہے یا پاس ورڈ یا راز کی ضرورت ہے۔'
        },
        turnDone: {
          label: 'جواب تیار ہے',
          description: 'ایک چکر ختم ہو گیا جب OpenAmer پس منظر میں تھا۔'
        },
        turnError: {
          label: 'چکر ناکام ہو گیا',
          description: 'ایک چکر ایک غلطی کے ساتھ ختم ہو گیا۔'
        },
        backgroundDone: {
          label: 'پس منظر کا کام ختم ہو گیا۔',
          description: 'ایک پس منظر میں ڈالے گئے ٹرمینل کمانڈ مکمل ہو گئی۔'
        }
      },
      test: 'ٹیسٹ اطلاع ہاوٚیو',
      testTitle: 'OpenAmer',
      testBody: 'اطلاعات چھِ کام کران۔',
      testSent:
        'ٹیسٹ ہاوٚنہٕ آو۔ اگر کینٛہہ ظاہر نہٕ گژھن، تہٕ پنٛنہ OS اطلاع اجازتن تہٕ Focus/Do Not Disturb چیک کٔرِو۔',
      testUnsupported: 'یہ سسٹم چھُ نیٹیو اطلاعن سپورٹ نہٕ کران۔',
      completionSoundTitle: 'تکمیل آواز',
      completionSoundDesc: 'یلہٕ ایجنٹ ٹرن ختم گژھِ تیلہٕ واجان۔ اَکھ پریسیٹ ژارِو تہٕ اتھ پیش نظارہ کٔرِو۔',
      completionSoundPreview: 'پیش نظارہ',
      title: 'اطلاعات',
      intro:
        'کومپیوٹری اپنی اطلاعات، ایپ اندر ٹوسٹ سے الگ ہوتی ہیں۔ یہ دیوائس لکال ہیں — ہر کمپیوٹر اپنی الگ تنظیمات رکھتا ہے۔',
      enableAll: 'اطلاعات فعال کریں',
      enableAllDesc: 'ماسٹر سوئچ۔ اس کو بند کریں تاکہ نیچے دی گئی ہر اطلاعات خاموش ہو جائے۔',
      focusedHint: 'مکمل کرنے کی ایلرٹ صرف تب چلتے ہیں جب OpenAmer پس منظر میں ہو۔'
    },
    sections: {
      model: 'ماڈل',
      chat: 'چیٹ',
      appearance: 'ظاہری شکل',
      workspace: 'کام جاے',
      safety: 'حفاظت',
      memory: 'یادداشت تہٕ سیاق',
      voice: 'آواز',
      advanced: 'پیشرفہ'
    },
    searchPlaceholder: {
      about: 'OpenAmer ڈیسک ٹاپ بارے',
      config: 'ترتیبات ژھارِو...',
      gateway: 'گیٹ وے رابطہ...',
      keys: 'ای پی آئی کیز تلاش کریں...',
      mcp: 'MCP سرورز تلاش کریں...',
      sessions: 'آرکائیوڈ سیشنز تلاش کریں...'
    },
    gateway: {
      sshHostPickTitle: 'ہوسٹ',
      sshHostPickDesc: '~/.ssh/config منٛز ہوسٹ عرف، یا ٹائپ کرنہٕ خٲطرٕ حسبِ ضرورت۔',
      sshHostCustom: 'حسبِ ضرورت (دستی درج کٔرِو)…',
      sshUserTitle: 'صارف',
      sshUserDesc: 'خٲلی = ~/.ssh/config یا تُہنٛد موجودہ صارف۔',
      sshUserPlaceholder: '~/.ssh/config پٲٹھؠ',
      sshPortTitle: 'پورٹ',
      sshPortDesc: 'خٲلی = 22 یا ~/.ssh/config پورٹ۔',
      sshKeyTitle: 'شناخت فائل',
      sshKeyDesc: 'پرائیویٹ کٲلؠ ہنٛز راہ۔ خٲلی = ssh-agent یا ~/.ssh/config۔',
      sshOpenAmerPathTitle: 'OpenAmer راہ (اختیاری)',
      sshOpenAmerPathDesc: 'ریموٹ openamer بائنری ہنٛد مکمل راہ۔ خٲلی = خودکار شناخت۔',
      sshOpenAmerPathPlaceholder: 'خودکار شناخت',
      sshTestConnection: 'SSH جانچ کٔرِو',
      sshConnect: 'رٲبطہٕ کٔرِو',
      sshButtonsHint: 'محفوظ کرنہٕ سٟتؠ اگلی لانچس منٛز لاگو گژھہٕ۔ رٲبطہٕ کٔرِو ہٲلۍ دوبارٕ جوڑان چھُ۔',
      sshIncompleteHost: 'رٲبطہٕ کرنہٕ برونٹھ SSH ہوسٹ درج کٔرِو۔',
      sshErrUnreachable: 'SSH ذٔریعہٕ اَتھ ہوسٹس سٟتؠ رٲبطہٕ نہٕ گٔیہِ۔ ہوسٹ، پورٹ تہٕ تُہنٛد نیٹ ورک جانچ کٔرِو۔',
      sshErrAuth:
        'SSH تصدیق ناکام گٔیہِ۔ تُہنٛد کٲلؠ ssh-agent منٛز لوڈ کٔرِو (ssh-add) یا ~/.ssh/config منٛز IdentityFile سیٹ کٔرِو — OpenAmer ssh غیر تعاملی طور پٲٹھؠ چلاوان چھُ۔',
      sshErrHostKey:
        'ہوسٹ کٲلؠ چھِ تُہنٛد آخری رٲبطہٕ پٲٹھؠ تبدیل گژھمٕژ۔ تصدیق کٔرِو زِ یہِ چھُ متوقع، پتہٕ ssh-keygen -R <host> چلاوِو تہٕ دوبارٕ رٲبطہٕ کٔرِو۔',
      loading: 'گیٹ وی پی کی سیٹنگز لوڈ ہو رہی ہیں...',
      unavailableTitle: 'گیٹ وی پی کی سیٹنگز دستیاب نہیں ہیں',
      unavailableDesc: 'ڈیسک ٹاپ آئی پی سی بریج گیٹ وی پی کی سیٹنگز کو ظاہر نہیں کرتی۔',
      title: 'گیٹ وی پی کنکشن',
      envOverride: 'ماحولیاتی متغیر override',
      intro:
        '`OpenAmer` ڈیسک ٹاپ خود کار اپنی اپنی مقامی گیٹ وی پی شروع کرتی ہے۔ جب آپ چاہیں کہ یہ ایپ دوسری مشین پر یا ایک قابل اعتماد پروکسی کے پیچھے پہلے سے چل رہے `OpenAmer` بیک اینڈ کو کنٹرول کرے، تو ایک ریموٹ گیٹ وی پی استعمال کریں۔ اس کے لیے اپنا خود کا ریموٹ ہوسٹ فراہم کرنے کے لیے نیچے ایک پروفائل کا انتخاب کریں۔',
      appliesTo: 'لاگو ہوتا ہے',
      allProfiles: 'تمام پروفائلز',
      defaultConnection: 'ہر اس پروفائل کے لیے خود کار کنکشن جس کا اپنی کوئی override نہ ہو۔',
      profileConnection: profile =>
        `कनेक्शन का उपयोग केवल तब किया जाता है जब “${profile}” सक्रिय प्रोफाइल हो। इसके ओवरराइड को हटाने के लिए 'डिफ़ॉल्ट गेटवे का उपयोग करें' चुनें।`,
      envOverrideTitle: 'ماحولیاتی متغیرات اس ڈیسک ٹاپ سیشن کو کنٹرول کر رہے ہیں۔',
      envOverrideDesc:
        'نیچے سیٹ شدہ سیٹنگ استعمال کرنے کے لیے `OPENAMER_DESKTOP_REMOTE_URL` اور `OPENAMER_DESKTOP_REMOTE_TOKEN` کو ہٹا دیں۔',
      modeTitle: 'کنکشن موڈ',
      localTitle: 'مقامی گیٹ وی پی',
      localDesc: 'localhost پر ایک خصوصی OpenAmer بیک اینڈ شروع کریں۔ یہ پیش فرض ہے اور آف لائن کام کرتا ہے۔',
      inheritTitle: 'پیش فرض گیٹ وے کا استعمال کریں',
      inheritDesc: 'اس پروفائل کی اوررائڈ ہٹائیں اور پیش فرض کنیکشن کا استعمال کریں۔',
      remoteTitle: 'ریموٹ گیٹ وے',
      remoteDesc: 'اس ڈیسک ٹاپ شیل کو ایک ریموٹ OpenAmer بیک اینڈ سے جوڑیں۔',
      remoteAuthHint:
        'میزبانی کردہ گیٹ ویز OAuth یا صارف نام اور پاس ورڈ استعمال کرتے ہیں؛ خود میزبانی کردہ گیٹ ویز سیشن ٹوکن استعمال کر سکتے ہیں۔',
      cloudTitle: 'OpenAmer کلاؤڈ',
      cloudDesc:
        'ایک بار OpenAmer کلاؤڈ میں سائن ان کریں اور اپنے اکاؤنٹ میں دستیاب ایجینٹوں میں سے انتخاب کریں — کوئی URL پیسٹ کرنے کی ضرورت نہیں۔',
      cloudSignInTitle: 'OpenAmer کلاؤڈ',
      cloudSignIn: 'OpenAmer کلاؤڈ میں سائن ان کریں',
      cloudSignedIn: 'OpenAmer کلاؤڈ میں سائن ان کیا گیا ہے',
      cloudNeedsSignIn: 'اپنے اکاؤنٹ میں ایجینٹوں کو دریافت کرنے کے لیے OpenAmer کلاؤڈ میں سائن ان کریں۔',
      cloudSignedInDesc: 'آپ سائن ان ہیں۔ نیچے کے ایجینٹ میں سے ایک کا انتخاب کریں؛ سیشن خود بخود تازہ کیا جاتا ہے۔',
      cloudAgentsTitle: 'آپ کے ایجینٹ',
      cloudOrgPickerTitle: 'ایک تنظیم کا انتخاب کریں',
      cloudOrgSelect: 'سیکٹ کریں',
      cloudOrgChange: 'تنظیم بدلیں',
      cloudOrgRole: role => `भूमिका: ${role}`,
      cloudLoadingAgents: 'آپ کے ایجینٹ لوڈ ہو رہے ہیں…',
      cloudNoAgents: {
        before: 'اس اکاؤنٹ میں کوئی ایجینٹ نہیں ملا۔ اس میں ایک بنائیں',
        linkText: 'OpenAmer پورٹل',
        after: '، پھر تازہ کریں.'
      },
      cloudRefresh: 'تازہ کریں',
      cloudConnect: 'کنیکٹ کریں',
      cloudConnecting: 'کنیکٹ ہو رہا ہے…',
      cloudDiscoverFailed: 'آپ کے OpenAmer Cloud ایجنٹس لوڈ نہیں کیے جا سکے',
      cloudConnectFailed: 'اس ایجنٹ سے کنیکٹ نہیں کیا جا سکا',
      cloudSignInFailed: 'OpenAmer Cloud سائن ان ناکام ہو گیا',
      cloudSignedOutTitle: 'OpenAmer Cloud سے سائن آؤٹ کیا گیا',
      cloudSignedOutMessage: 'OpenAmer Cloud سیشن صاف کیا گیا۔',
      cloudConnectedTitle: 'کنیکٹڈ',
      cloudConnectedPill: 'کنیکٹڈ',
      cloudConnectedTo: name => `${name} से जुड़ा।`,
      cloudAgentProvisioning: 'پرویژنگ ہو رہا ہے…',
      cloudStatusLabel: status => `حالت: ${status}`,
      remoteUrlTitle: 'ریموٹ یو آر ایل',
      remoteUrlDesc: 'ریموٹ ڈیش بورڈ بیک اینڈ کے لیے بیس یو آر ایل۔ پیتھ پریفکسز سپورٹڈ ہیں، مثال کے طور پر /openamer.',
      probing: 'اس گیٹ وی کی تصدیق کس طرح ہوتی ہے، چیک کیا جا رہا ہے…',
      probeError: 'اس گیٹ وی تک ابھی پہنچ نہیں سکا۔ ایڈریس چیک کریں — جب وہ جواب دے گا تو تصدیق کا طریقہ ظاہر ہو گا۔',
      signedIn: 'سائن ان ہو گیا',
      signIn: 'سائن ان کریں',
      signOut: 'سائن آؤٹ کریں',
      signInWith: provider => `${provider} के साथ साइन इन करें`,
      authTitle: 'Crab تصدیق',
      authSignedInPassword:
        'گیٹوے یوزر نیم اور پاس ورڈ استعمال کرتا ہے۔ آپ سائن ان ہیں؛ سیشن خود بخود تازہ کیا جاتا ہے۔',
      authSignedInOauth: 'گیٹوے آؤتھینٹیکیشن (OAuth) استعمال کرتا ہے۔ آپ سائن ان ہیں؛ سیشن خود بخود تازہ کیا جاتا ہے۔',
      authNeedsPassword: 'گیٹوے یوزر نیم اور پاس ورڈ استعمال کرتا ہے۔ سائن ان ہوں تاکہ اس ڈیسکاپ ایپ کو اجازت دی جائے۔',
      authNeedsOauth: provider =>
        `यह गेटवे OAuth का उपयोग करता है। इस डेस्कटॉप ऐप को अधिकृत करने के लिए ${provider} के साथ साइन इन करें।`,
      tokenTitle: 'سیشن ٹوکن',
      tokenDesc:
        'ڈیش بورڈ سیشن ٹوکن جو REST اور WebSocket رسائی کے لیے استعمال ہوتا ہے۔ خالی چھوڑ دیں تاکہ محفوظ ٹوکن برقرار رکھے جائیں۔',
      existingToken: value => `मौजूदा टोकन ${value}`,
      savedToken: 'محفوظ',
      pasteSessionToken: 'سیشن ٹوکن چپکاں',
      testRemote: 'ریموٹ ٹیسٹ کریں',
      saveForRestart: 'اگلے دوبارہ اپنیٹ کے لیے محفوظ کریں',
      saveAndReconnect: 'محفوظ کریں اور دوبارہ جڑیں',
      diagnostics: 'ڈیاگنوسٹکس',
      diagnosticsDesc: 'desktop.log کو اپنے فائل مینیجر میں کھولیں — جب گیٹوے شروع نہ ہو تو مفید ہوتا ہے۔',
      openLogs: 'لاگز کھولیں',
      incompleteTitle: 'ریموٹ گیٹوے نامکمل',
      incompleteSignIn: 'ریموٹ URL درج کریں اور ریموٹ سے بدلنے سے پہلے سائن ان ہوں۔',
      incompleteToken: 'ریموٹ URL درج کریں اور سیشن ٹوکن درج کریں اور ریموٹ سے بدلنے سے پہلے۔',
      incompleteSignInTest: 'ریموٹ URL درج کریں اور ٹیسٹ کرنے سے پہلے سائن ان ہوں۔',
      incompleteTokenTest: 'ریموٹ URL درج کریں اور سیشن ٹوکن درج کریں اور ٹیسٹ کرنے سے پہلے۔',
      enterUrlFirst: 'پہلے ریموٹ URL درج کریں۔',
      restartingTitle: 'گیٹوے کنکشن دوبارہ شروع ہو رہا ہے',
      savedTitle: 'گیٹ وی پی ترتیبات محفوظ',
      restartingMessage: 'OpenAmer Desktop محفوظ ترتیبات کا استعمال کر کے دوبارہ منڈلی کرے گا — شیل کھلا رہے گا',
      savedMessage: 'اگلے دوبارہ شروع کرنے کے لیے محفوظ',
      connectedTo: (baseUrl, version) => `${baseUrl} से जुड़ा${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'ریموٹ گیٹ وی پی قابل رسائی',
      signedOutTitle: 'سائن آؤٹ کیا گیا',
      signedOutMessage: 'ریموٹ گیٹ وی پی سیشن صاف کیا گیا',
      failedLoad: 'گیٹ وی پی ترتیبات لوڈ کرنے میں ناکام',
      signInFailed: 'سائن ان ناکام',
      signOutFailed: 'سائن آؤٹ ناکام',
      testFailed: 'ریموٹ گیٹ وی پی ٹیست ناکام',
      applyFailed: 'گیٹ وی پی ترتیبات اعمال نہیں کیے جا سکے',
      saveFailed: 'گیٹ وی پی ترتیبات محفوظ نہیں کیے جا سکے',
      sshTitle: 'SSH کے ذریعے کنیکٹ کریں',
      sshDesc:
        'OpenAmer کو ریموٹ پر SSH کے ذریعے اور اس ایپلیکیشن کے لیے ٹنل کیا جاتا ہے — کچھ شروع کرنے کی ضرورت نہیں یا اپنے آپ کو اکسپوز کرنے کی ضرورت نہیں۔ اس کے لیے میزبان پر کی-بیس SSH رسائی کا کام کرنا ضروری ہے۔',
      sshTrustHint:
        'پہلے پیش کردہ میزبان کیچی پیشہ کی گئی اور پن کی گئی ہے؛ بعد میں تبدیلیاں بند کرنے میں ناکام ہوتی ہیں۔',
      sshHostTitle: 'میزبان',
      sshHostDesc: 'user@host, یا ~/.ssh/config سے ایک میزبان کا نام',
      sshHostPick: 'ایک میزبان کا انتخاب کریں…',
      sshReachable: (host, platform) => `पहुंच योग्य: ${host} (${platform}) — OpenAmer मिला`,
      sshErrNotInstalled:
        'OpenAmer ریموٹ میزبان پر انسٹال نہیں ہے۔ اسے وہاں انسٹال کریں (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) یا OpenAmer کا پتہ درج کریں۔',
      sshErrPlatform:
        'ریموٹ پلیٹ فارم کی حمایت نہیں کی جاتی۔ OpenAmer Desktop SSH mode Linux, macOS, اور Windows ریموٹ میزبانوں کی حمایت کرتا ہے۔',
      sshErrTimeout: 'SSH کنکشن ٹائم آؤٹ ہوگیا۔ میزبان پہنچ نہیں سکتا یا سو رہا ہے۔',
      sshErrUpdateRequired: 'ریٹرن ہوسٹ پر OpenAmer کاپڈیٹ کریں ڈیسک ٹاپ SSH سے کنکشن سے پہلے',
      sshErrUnknown: 'SSH کنکشن ناکام ہوگیا'
    },
    mcp: {
      reloadFailed: 'MCP ری لوڈ ناکام',
      savedTitle: 'MCP سرور محفوظ گو',
      newServer: 'نو سرور',
      reload: 'MCP ری لوڈ کریو',
      reloading: 'ری لوڈ گژھان...',
      emptyTitle: 'کانہہ MCP سرور نہ',
      emptyDesc: 'MCP ٹولز ظاہر کرنہٰ خٲطرٕ stdio یا HTTP سرور شامل کریو.',
      disabled: 'غیر فعال',
      editServer: 'سرور ایڈٹ کریو',
      name: 'ناو',
      serverJson: 'سرور JSON',
      remove: 'ہٹاو',
      saveServer: 'سرور محفوظ کریو',
      test: 'کنکشن ٹیسٹ کریو',
      testing: 'ٹیسٹ گژھان...',
      testFailed: 'کنکشن ناکام',
      tabServers: 'سرور',
      tabCatalog: 'کیٹلاگ',
      catalogLoading: 'MCP کیٹلاگ لوڈ گژھان...',
      catalogLoadFailed: 'MCP کیٹلاگ لوڈ ناکام',
      catalogEmpty: 'کانٹیلاگ اندراجات چھنہٕ دستیاب.',
      catalogInstalled: 'انسٹال کرنہٕ آمُت',
      catalogEnabled: 'فعال',
      catalogNeedsInstall: 'بلڈ ضرورت',
      catalogInstall: 'انسٹال کٔرِو',
      catalogInstalling: 'انسٹال کران...',
      catalogEnvRequired: 'انسٹال کرنہٕ برونٛہہ ضروری قدر بھرِو.',
      statusConnecting: 'جوڑ کران…',
      statusNeedsAuth: 'تصدیق ضروری',
      statusError: 'خرابی',
      statusOff: 'بند',
      allServers: 'سٲری سرور',
      authenticatedTitle: 'تصدیق شدہ',
      waitingForBrowser: 'براؤزرُک انتظار…',
      authenticate: 'تصدیق کٔرِو',
      unsavedConnect: 'غیر محفوظ — جوڑنہٕ خٲطرٕ mcp.json محفوظ کٔرِو.',
      noOutput: 'تہِ کوٚنہ آؤٹ پُٹ.',
      loading: 'MCP سروز لوڈ ہو رہے ہیں...',
      failedLoad: 'MCP کانفیگریشن لوڈ نہیں ہو سکی',
      nameRequiredTitle: 'نام درکار ہے',
      nameRequiredMessage: 'اس MCP سرور کو ایک کانفیگ کی دیں',
      objectRequired: 'سرور کانفیگریشن ایک JSON آبجیٹ ہونا چاہیے',
      invalidJson: 'نادرست MCP JSON',
      saveFailed: 'سیو ناکام ہوگیا',
      removeFailed: 'ہٹانے میں ناکامی',
      gatewayUnavailableTitle: 'گیٹ وی نیول',
      gatewayUnavailableMessage: 'MCP دوبارہ لود کرنے سے پہلے گیٹ وی دوبارہ کنکٹ کریں',
      reloadedTitle: 'MCP ٹولز دوبارہ لود ہوئے',
      reloadedMessage: 'نئے ٹول اسکیمیا نئے چکروں پر اعمال ہوتے ہیں',
      savedMessage: name => `${name} گژھِ MCP دوبار لوڈ کرنہٕ پتہٕ لاگو۔`,
      testOk: count => `जुड़ा हुआ — ${count} टूल${count === 1 ? '' : 's'} उपलब्ध`,
      enableServer: name => `${name} सक्षम करें`,
      disableServer: name => `${name} अक्षम करें`,
      serverEnabled: name => `${name} چالو — نوٚین سیشنن پٮ۪ٹھ لاگو گژھِ۔`,
      serverDisabled: name => `${name} بند — نوٚین سیشنن پٮ۪ٹھ لاگو گژھِ۔`,
      toggleFailed: name => `${name} टॉगल करने में विफल`,
      catalogInstallStarted: name => `${name} इंस्टॉल किया जा रहा है... पूरा होने पर नए सत्रों पर लागू होगा।`,
      catalogInstallFailed: name => `${name} इंस्टॉल करने में विफल`,
      catalogEnvPrompt: name => `${name} خٲطرٕ چھِ تصدیقی معلومات ضروٗری`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} چھُ فعال`,
      authenticatedMessage: (server, count) => `${server}: ${count} اوزار`,
      enableTool: tool => `${tool} सक्षम करें`,
      disableTool: tool => `${tool} अक्षम करें`
    },
    model: {
      loading: 'ماڈل کنفیگریشن لوڈ کران...',
      appliesDesc: 'نٔو سیشنن پؠٹھ لاگو چھُ۔ فعال چیٹ ہاٹ سوئپ کرنہٕ خٲطرٕ کمپوزرَس منٛز ماڈل ژارن وول اِستعمال کٔرِو.',
      provider: 'فراہم کرن وول',
      model: 'ماڈل',
      applying: 'لاگو کران...',
      defaultsLabel: 'ڈیفالٹس',
      reasoning: 'استدلال',
      reasoningOff: 'بند',
      defaultsFailed: 'ماڈل ڈیفالٹس محفوظ کرنے میں ناکام',
      auxiliaryTitle: 'معاون ماڈلز',
      resetAllToMain: 'سٲری مرکزی ماڈلَس پؠٹھ ری سیٹ کریو',
      auxiliaryDesc:
        'مددگار ٹاسک ڈیفالٹ طور مرکزی ماڈلَس پؠٹھ چھِ چلان۔ اوور رائڈ کرنہٕ خٲطرٕ کِسہِ تہِ ٹاسکَس اَکھ مخصوص ماڈل دِیو۔',
      setToMain: 'مرکزی ماڈلَس پؠٹھ سیٹ کریو',
      change: 'تبدیل کریو',
      autoUseMain: 'خودکار · مرکزی ماڈل استعمال کریو',
      providerDefault: '(فراہم کنندہ ڈیفالٹ)',
      fallbackAdd: 'فال بیک شامل کریو',
      fallbackEmpty: 'کانہہ فال بیک ماڈلز نہٕ — ڈیفالٹ ماڈل استعمال چھُ گژھان تام زِ سو ناکام گژھِتھ۔',
      notInCatalog: 'یہِ فراہم کنندہ ہٕنٛز ماڈل لسٹس مَنٛز نہٕ چھُ — کالز ہیکن بیک اپَس پؠٹھ فال بیک گژھِتھ۔',
      tasks: {
        vision: {
          label: 'ویژن',
          hint: 'تصویر تجزیہ'
        },
        web_extract: {
          label: 'ویب ایکسٹریکٹ',
          hint: 'صفحہ خلاصہ'
        },
        compression: {
          label: 'کمپریشن',
          hint: 'کانٹیکسٹ کمپیکشن'
        },
        skills_hub: {
          label: 'مہارت مرکز',
          hint: 'مہارت کی تلاش'
        },
        approval: {
          label: 'تصدیق',
          hint: 'سادہ خودکار تصدیق'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP اوزار رuting'
        },
        title_generation: {
          label: 'عنوان تولید',
          hint: 'سیشن کے عنوانات'
        },
        curator: {
          label: 'کیوریٹر',
          hint: 'مہارت کے استعمال کا جائزہ'
        }
      },
      moaDesc:
        'نام دیے گئے پری سیٹ ترتیب دیں جو Mixture of Agents فراہم کنندہ کے تحت ماڈلز کے طور پر ظاہر ہوتے ہیں۔ ایگریگیٹر فعال ماڈل ہے — یہ ٹول لوپ کا ہر قدم چلاتا ہے اور چلنے کی زیادہ تر لاگت اس کے فراہم کنندہ کو بیل کی جاتی ہے۔',
      staleAux: (count, names, provider) =>
        `${count} معاون ٹاسک${count === 1 ? '' : 's'} (${names}) ہال تام ${provider} پؠٹھ چلان، توہند مرکزی ماڈل پؠٹھ نہ.`,
      otherProviders: 'دیگر فراہم کنندہ',
      setDefault: 'ڈیفالٹ مقرر کریں',
      addPreset: 'پری سیٹ شامل کریں',
      addReference: 'حوالہ ماڈل شامل کریں',
      aggregator: 'ایگریگیٹر'
    },
    sessions: {
      autoArchiveFailed: 'آٹو آرکائیو اپڈیٹ ناکام',
      defaultDirTitle: 'ڈیفالٹ پروجیکٹ ڈائریکٹری',
      defaultDirDesc:
        'نوٚ سیشن چھِ یتھ فولڈرَس منٛز شۆروع گژھان؛ کٲنٛہہ بیٚہ ژھارنہٕ ورٲے۔ گھر ڈائریکٹری استعمال کرنہٕ خٲطرٕ چھُ یہِ نہٕ سیٹ کٔرمٕتہِ ژہِ۔',
      change: 'بدلٲوِو',
      choose: 'ژھارِو',
      clear: 'صاف کٔرِو',
      notSet: 'سیٹ نہٕ کٔرمٕتہِ',
      failedLoad: 'آرکائیو سیشنز لوڈ ناکام',
      unarchiveFailed: 'ان آرکائیو ناکام',
      deleteFailed: 'ڈیلیٹ ناکام',
      updateDirFailed: 'ڈیفالٹ ڈائریکٹری اپڈیٹ ناکام',
      clearDirFailed: 'ڈیفالٹ ڈائریکٹری صاف ناکام',
      loading: 'آرکائیوڈ سیشنز لوڈ کیے جا رہے ہیں...',
      archivedTitle: 'آرکائیو شدہ سیشنز',
      archivedIntro:
        'آرکائیو شدہ گفتگویں سائڈ بار سے پوشیدہ ہوتی ہیں لکن ان کے تمام پیغامات برقرار رہتے ہیں۔ سائڈ بار میں کسی گفتگو پر Ctrl/⌘-کلک کر کے اسے آرکائیو کریں۔',
      emptyArchivedTitle: 'کچھ بھی آرکائیو نہیں کیا گیا۔',
      emptyArchivedDesc: 'اسے یہاں پوشیدہ کرنے کے لیے ایک گفتگو آرکائیو کریں۔',
      unarchive: 'آرکائیو سے نکالیں',
      deletePermanently: 'مستقل طور پر حذف کریں',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'بہال کیا گیا',
      deleteConfirm: title => `“${title}” को स्थायी रूप से हटाएँ? इसे वापस नहीं लिया जा सकता।`,
      autoArchiveTitle: 'خودکار طور پر پرانی گفتگویں آرکائیو کریں',
      autoArchiveDesc:
        'خودکار طور پر ایسی گفتگویں آرکائیو کریں جنہیں آپ کچھ دیر سے چھوتے نہیں ہیں۔ پن شدہ گفتگویں کبھی بھی آرکائیو نہیں ہوتیں اور کچھ بھی حذف نہیں ہوتا، صرف آرکائیو شدہ گفتگویں یہاں منتقل ہوتی ہیں۔',
      autoArchiveDaysLabel: 'آرکائیو کریں بعد میں',
      autoArchiveDaysUnit: 'غیر فعالیت کے دن',
      defaultDirUpdated: 'ڈیٹاٹ پروجیکٹ ڈائریکٹری اپ ڈیٹڈ ہے — اس کے اثر کے لیے ایک نئی گفتگو شروع کریں (Ctrl/⌘+N)۔',
      defaultsTo: label => `डिफ़ॉल्ट रूप से ${label} है।`
    },
    toolsets: {
      loadingConfig: 'کنفیگریشن لوڈ گژھان',
      savedTitle: 'کریڈینشل محفوظ گژھہٕ',
      removedTitle: 'کریڈینشل ہٹاوٕ گژھہٕ',
      set: 'سیٹ کٔرِو',
      notSet: 'سیٹ نہٕ کٔرمٕتہِ',
      selectedTitle: 'پرووائڈر ژارنہٕ آو',
      failedLoad: 'ٹول کنفیگریشن لوڈ ناکام',
      webCapabilityUnset: 'سیٹ نہٕ آمُت',
      webUseForSearch: 'ژھانڈن خٲطرٕ استعمال کریو',
      webUseForExtract: 'نکالن خٲطرٕ استعمال کریو',
      webUsedForSearch: 'ژھانڈن بیک اینڈ',
      webUsedForExtract: 'نکالن بیک اینڈ',
      loadingModels: 'ماڈل کیٹلاگ لوڈ کران...',
      modelSectionTitle: 'ماڈل',
      modelInUse: 'زیرِ استعمال',
      modelDefault: 'ڈیفالٹ',
      modelInactiveHint: 'ماڈل بدلنہٕ خٲطرٕ پہلے یہِ بیک اینڈ ژاریو۔',
      modelSelectedTitle: 'ماڈل منتخب',
      terminalBackend: {
        sectionTitle: 'اجرا بیک اینڈ',
        loading: 'اجرا بیک اینڈ چیک کران…',
        failedLoad: 'ٹرمینل بیک اینڈ لوڈ کرنہٕ نہٕ آے',
        ready: 'تیار',
        needsSetup: 'سیٹ اپ ضرورت',
        unavailable: 'دستیاب نہٕ',
        inUse: 'زیرِ استعمال',
        selectedTitle: 'بیک اینڈ منتخب',
        needsSetupHint: 'تۄہہ ہیکو یہِ بیک اینڈ وۄنۍ ژارِتھ — سیٹ اپ مکمل گژھن تام کمانڈز ناکام گژھن۔',
        selectedMessage: backend => `टर्मिनल कमांड अब ${backend} के माध्यम से चलते हैं। नए सत्रों पर लागू होता है।`,
        failedSelect: backend => `${backend} चुनने में विफल`
      },
      savedMessage: key => `${key} آو تازٕ کرنہٕ۔`,
      removedMessage: key => `${key} آو ہٹاونہٕ۔`,
      failedSave: key => `${key} सहेजने में विफल`,
      failedRemove: key => `${key} हटाने में विफल`,
      failedReveal: key => `${key} प्रकट करने में विफल`,
      removeConfirm: key => `.env से ${key} हटाएँ?`,
      selectedMessage: provider => `${provider} چھُ وۄنۍ فعال۔`,
      failedSelect: provider => `${provider} चुनने में विफल`,
      noProviderOptions:
        'اس ٹول سیٹ میں پرووایڈر کے آپشنز نہیں ہیں — اسے فعال کریں اور یہ آپ کی موجودہ سیٹ اپ کے ساتھ کام کرے گا۔',
      noProviders: 'اس ٹول سیٹ کے لیے اس وقت کوئی پرووایڈر دستیاب نہیں ہے۔',
      ready: 'تیار',
      needsSignIn: 'سائن ان کی ضرورت ہے',
      needsSetup: 'سیٹ اپ کی ضرورت ہے',
      openamerIncluded: 'OpenAmer کے سبسکرپشن میں شامل ہے — فعال کرنے کے لیے OpenAmer پورٹل میں سائن ان کیجیے',
      openamerAuthNeededTitle: 'OpenAmer پورٹل میں سائن ان کیجیے',
      openamerAuthNeededMessage: provider =>
        `${provider} چھُ محفوظ، مگر OpenAmer پورٹلس منز سائن اِن کرنہٕ برونٛہہ گژھِ نہٕ فعال۔`,
      openamerAuthSignIn: 'سائن ان کیجیے',
      openamerAuthDoneTitle: 'OpenAmer پورٹل منسلک ہے',
      openamerAuthDoneMessage: 'آپ کے سبسکرپشن کی بیک اینڈز اب فعال ہیں.',
      openamerAuthFailed: 'OpenAmer پورٹل میں سائن ان مکمل نہیں ہوا',
      noApiKeyRequired: 'کوئی ای پی آئی کی درکار نہیں.',
      postSetupHint: step =>
        `इस बैकएंड को एक बार इंस्टॉल करने की आवश्यकता है (${step})। यह इस मशीन पर चलता है — इसमें कुछ मिनट लग सकते हैं।`,
      postSetupInstalledHint: 'انسٹال کیا گیا ہے۔ صرف اس صورت میں دوبارہ سیٹ اپ چلائیں جب کچھ ٹوٹ گیا ہو۔',
      postSetupRun: 'سیٹ اپ چلائیں',
      postSetupRerun: 'دوبارہ سیٹ اپ چلائیں',
      postSetupInstalled: 'انسٹال کیا گیا ہے',
      postSetupRunning: 'انسٹال کیا جا رہا ہے…',
      postSetupStarting: 'شروع کیا جا رہا ہے…',
      postSetupCompleteTitle: 'سیٹ اپ مکمل ہو گیا',
      postSetupCompleteMessage: step => `${step} آو انسٹال کرنہٕ۔`,
      postSetupErrorTitle: 'سیٹ اپ خرابیوں کے ساتھ مکمل ہوا',
      postSetupErrorMessage: step => `${step} लॉग की जांच करें।`,
      postSetupFailed: step => `${step} सेटअप चलाने में विफल`,
      webSearchActive: backend => `ژھانٛڈ: ${backend}`,
      webExtractActive: backend => `کَڈِو: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} چھُ وۄنۍ ویب ${capability} سنٛبھالان۔`,
      failedSelectCapability: provider => `${provider} سیٹ کرُن گو ناکام`,
      modelCount: count => `${count} ماڈل${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} گژھِ نَوؠن سیشَنن پؠٹھ لاگو۔`,
      failedSelectModel: model => `${model} ژارُن گو ناکام`
    },
    appearance: {
      pet: {
        noneAvailable: 'فی حالِ فعل کوئی پیٹ دستیاب نہیں جو روشن کی جا سکے۔',
        turnOnFailed: 'پیٹ روشن نہیں کر سکے۔',
        turnOffFailed: 'پیٹ بند نہیں کر سکے۔',
        title: 'پیٹ',
        intro:
          'ایک انیمیٹڈ پیٹ ڈیکس ماسکوٹ اپنائیں جو ایپ کے اوپر شناور ہوتا ہے اور OpenAmer کے کام کے حوالے سے ری ایکٹ کرتا ہے — اوزار چلانے کے دوران دوڑتا ہے، کامیابی پر جشن مناتا ہے، اور خرابیوں پر خفگی کا اظہار کرتا ہے۔',
        restartHint:
          'پیٹس کو ایک جلدی دوبارہ شروع کی ضرورت ہے — چلانے والی ایپ نے اس فیچر کے ایڈ کرنے سے پہلے شروع کیا تھا۔ OpenAmer بند کریں اور دوبارہ کھولیں، پھر یہاں واپس آ جائیں۔',
        on: 'ون',
        off: 'آف',
        scaleTitle: 'سائز',
        scaleDesc: 'معلق ماسکوٹ کا سائز تبدیل کریں۔ یہ ہر جگہ فوری اپلائی ہوتا ہے۔',
        roamTitle: 'روام',
        roamDesc: 'پیٹ کو خالی رہنے پر اپنے آپ کی کھڑکی میں بھٹکنے دیں۔',
        chooseTitle: 'ایک پیٹ کا انتخاب کریں',
        chooseDesc: 'ایک کا انتخاب کرنے سے اس کی انسٹالیشن ہوتی ہے (اگر ضروری ہو) اور اس کو فعال کرتا ہے۔',
        searchPlaceholder: 'پیٹ تلاش کریں…',
        unreachable: 'پیٹ ڈیکس گیلیری تک نہیں پہنچ سکے۔ اپنا کنکشن چیک کریں اور اس صفحہ کو دوبارہ کھولیں۔',
        noMatch: query => `कोई भी पेट "${query}" से मेल नहीं खाता।`,
        installedTag: 'انسٹال شدہ',
        generatedTag: 'پیدا کیا گیا',
        countCapped: (cap, total) => `${cap}/${total} देखा जा रहा है — कम करने के लिए टाइप करें।`,
        count: n => `${n} پالتو جاناور${n === 1 ? '' : 's'}۔`,
        uninstall: name => `${name} अनइंस्टॉल करें`,
        delete: name => `${name} हटाएँ`,
        deleteTitle: name => `${name} हटाएँ?`,
        deleteBody: 'یہ پیٹ کو permanent طور پر حذف کرتا ہے، اس کو دوبارہ انسٹال نہیں کیا جا سکتا۔',
        deleteConfirm: 'حذف کریں',
        rename: name => `${name} का नाम बदलें`,
        renameTitle: 'پیٹ کا نام بدلیں',
        renamePlaceholder: 'اپنے پیٹ کا نام دیں',
        renameSave: 'محفظ کریں',
        exportPet: name => `${name} بَرٲمَد کٔرِو`,
        adoptFailed: slug => `${slug} को अपना नहीं सका`,
        uninstallFailed: slug => `${slug} को अनइंस्टॉल नहीं किया जा सका`,
        renameFailed: slug => `${slug} का नाम नहीं बदला जा सका`,
        exportFailed: slug => `${slug} को एक्सपोर्ट नहीं किया जा सका`
      },
      title: 'ظاہری',
      intro:
        'یہ ڈیسک ٹاپ کے لیے صرف ڈسپلی ترجیحات ہیں۔ مود روشنی کو کنٹرول کرتا ہے؛ تھیم ایکشن پیٹیٹ اور چیٹ سطح کی سٹائل کو کنٹرول کرتا ہے۔',
      colorMode: 'کالر مود',
      colorModeDesc: 'ایک مotions مود کا انتخاب کریں یا OpenAmer کو آپ کے سسٹم سیٹنگ کے پر عمل کرنے دیں۔',
      toolViewTitle: 'ٹول کال ڈسپلی',
      toolViewDesc: 'پروڈکٹ خام ٹول پیلوڈز چھپاتا ہے؛ تکنیکی مکمل ان پٹ/آؤٹ پٹ دکھاتا ہے۔',
      uiScaleTitle: 'UI پیمانہ',
      uiScaleDesc: (percent: number) =>
        `पूरे ऐप में टेक्स्ट और कंट्रोल को स्केल करता है। Cmd/Ctrl के साथ +, - और 0 भी काम करते हैं। वर्तमान: ${percent}%.`,
      translucencyTitle: 'ونڈو شفافیت',
      translucencyDesc: 'پورے ونڈے کے ذریعے اپنے ڈیسک ٹاپ کو دیکھیں۔ صرف macOS اور Windows کے لیے۔',
      backdropTitle: 'چیٹ پس منظر',
      backdropDesc: 'گفتگو کے پس میں ایک ہلکی مجسمہ کی تصویر۔',
      embedsTitle: 'این لائن ایمیڈ',
      embedsDesc:
        'مکس پریویوز تھرڈ پارٹی سائٹس (یوٹیوب، X، وغیرہ) سے لوڈ ہوتے ہیں۔ پوچھ ایک پلیسہ ہولڈر دکھاتا ہے جب تک آپ ہر ایک کی اجازت نہ دیں؛ ہمیشہ انہیں خود بخود لوڈ کرتا ہے؛ بند سادہ توریں رکھتا ہے۔',
      embedsAsk: 'پوچھ',
      embedsAlways: 'ہمیشہ',
      embedsOff: 'بند',
      embedsReset: (count: number) => `ریسِٹ ${count} اجازت دِتمُت ${count === 1 ? 'service' : 'services'}`,
      product: 'پروڈکٹ',
      productDesc: 'انسان دوست اوزار کی سرگرمی کا مختصر خلاصہ۔',
      technical: 'تکنیکی',
      technicalDesc: 'خام اوزار کے آرگمنٹس اور نتائج اور کم سطحی تفصیلات شامل کریں۔',
      themeTitle: 'تھیم',
      themeDesc: 'صرف ڈیسک ٹاپ پیٹلیٹس۔ انتخاب شدہ حالت اوپر اپلائی کی جاتی ہے۔',
      themeProfileNote: profile => `${profile} प्रोफाइल के लिए सहेजा गया — प्रत्येक प्रोफाइल का अपना थीम होता है।`,
      installTitle: 'VS Code سے انسٹال کریں',
      installDesc:
        'مارکیٹ پلیس ایکسٹینشن آئی ڈی (مثلاً dracula-theme.theme-dracula) پیسٹ کریں تاکہ اس کا رنگی تھیم ڈیسک ٹاپ پیٹلی میں تبدیل ہو جائے۔',
      installPlaceholder: 'ناشر.توسیع',
      installButton: 'انسٹال کریں',
      installing: 'انسٹال کیا جا رہا ہے…',
      installError: 'وہ تھیم انسٹال نہیں کیا جا سکا۔',
      installed: name => `“${name}” इंस्टॉल किया गया।`,
      removeTheme: 'تھیم ہٹائیں',
      importedBadge: 'درآمد شدہ',
      themeDescriptions: {
        cyberpunk: 'کالے پر نیون سبز — میٹرکس ٹرمینل',
        ember: 'گرم سرخ اور برونز — فارج کا جاذبہ',
        midnight: 'گہرا نیلا بنفشی، ٹھنڈے رنگوں کے ساتھ',
        mono: 'صاف گرے اسکیل — کم اور توجہ مرکز',
        openamer: 'شیشے جیسے خنثی رنگ، OpenAmer نیلے ساتھ',
        'openamer-2026': 'نیوٹرل سرمی، قریب‌سیاہ ایکشنز، گولی دار کمپوزر — 2026 کا معیار',
        slate: 'ٹھنڈا سلیٹ بلو — توجہ مرکز ڈویلپر تھیم',
        'openamer-2027': 'تہہ دار کاغذی کینوس، اوبسیڈین تریکھ، اَکھ نیوٗل سگنل — 2027 معیار'
      },
      themeSearchPlaceholder: 'اپنی تھیمیں یا VS Code مارکیٹ پلیس تلاش کریں…',
      themeMarketplaceTag: 'VS Code مارکیٹ پلیس سے'
    },
    about: {
      heading: 'OpenAmer ڈیسکٹاپ',
      versionUnavailable: 'نسخہ دستیاب نہیں',
      updates: 'اپ ڈیٹس',
      checkNow: 'اب چیک کریں',
      checking: 'چیک کر رہے ہیں…',
      seeWhatsNew: 'نیا کیا ہے دیکھیں',
      updateNow: 'اب اپ ڈیٹ کریں',
      releaseNotes: 'ریلیز کے نوٹس',
      onLatest: 'آپ تازہ ترین نسخہ پر ہیں۔',
      installing: 'ایک اپ ڈیٹ اس وقت انسٹال ہو رہی ہے۔',
      cantUpdate: 'یہ بلڈ ایپ کے اندر سے اپنے آپ کو اپ ڈیٹ نہیں کر سکتا۔',
      cantReach: 'ہم اپ ڈیٹ سرور تک رسائی حاصل نہیں کر سکے۔',
      tapCheck: 'اپ ڈیٹس دیکھنے کے لیے "اب چیک کریں" پر ٹیپ کریں۔',
      justNowSuffix: '· ابھی',
      automaticUpdates: 'خودکار اپ ڈیٹس',
      automaticUpdatesDesc:
        'OpenAmer پس منظر میں خودکار طور پر اپ ڈیٹس چیک کرتا ہے اور جب ایک دستیاب ہو تو آپ کو مطلع کرتا ہے۔',
      never: 'کبھی نہیں',
      justNow: 'ابھی',
      version: value => `نُسخہٕ ${value}`,
      updateReady: count => `एक नया अपडेट तैयार है (${count} परिवर्तन${count === 1 ? '' : 's'} शामिल हैं)।`,
      lastChecked: age => `अंतिम बार ${age} को जांचा गया`,
      branchCommit: (branch, commit) => `ब्रांच ${branch} · कमिट ${commit}`,
      minAgo: count => `${count} مِنَٹ برونٛہہ`,
      hoursAgo: count => `${count} گھنٹہٕ برونٛہہ`,
      daysAgo: count => `${count} دۄہ برونٛہہ`
    },
    config: {
      none: 'کوئی نہیں',
      noneParen: '(کوئی نہیں)',
      builtinOnly: 'صرف بلٹ اِن',
      notSet: 'سیٹ نہیں',
      commaSeparated: 'کوما سے الگ کردہ قدریں',
      loading: 'OpenAmer کی ترتیب لوڈ ہو رہی ہے…',
      emptyTitle: 'ترتیب دینے کے لیے کچھ نہیں',
      emptyDesc: 'اس سیکشن میں کوئی قابلِ ترتیب سیٹنگز نہیں ہیں۔',
      failedLoad: 'سیٹنگز لوڈ نہیں ہو سکیں',
      autosaveFailed: 'خودکار محفوظ نہیں ہو سکا',
      imported: 'ترتیب درآمد ہو گئی',
      invalidJson: 'ترتیب کا JSON نامعتبر ہے',
      keepAwakeTitle: 'کمپیوٹر جاگیر رکھیں',
      keepAwakeDesc:
        'اس مشین کو اس قدر نہیں سویا دینا تاکہ لمبی یا رات بھر چلنے والی کامیاں جاری رہیں۔ ڈسپلے پھر بھی مدھم ہو سکتا ہے۔'
    },
    credentials: {
      pasteKey: 'کلید پیسٹ کریں',
      optional: 'اختیاری',
      enterValueFirst: 'پہلے قدر درج کریں۔',
      couldNotSave: 'سند محفوظ نہیں کر سکے۔',
      remove: 'ہٹائیں',
      pasteLabelKey: label => `${label} कुंजी पेस्ट करें`,
      getKey: 'کی حاصل کریں',
      saving: 'محفظ کیا جا رہا ہے'
    },
    closeSettings: 'سیٹنگز بند کریں',
    exportConfig: 'کنفیگ ایکسپورٹ کریں',
    importConfig: 'کنفیگ ایمپورٹ کریں',
    resetToDefaults: 'ڈیفٹ پر ری سیٹ کریں',
    resetConfirm: 'تمام سیٹنگز کو OpenAmer ڈیفٹ پر ری سیٹ کریں؟',
    exportFailed: 'ایکسپورٹ ناکام ہو گیا',
    resetFailed: 'ری سیٹ ناکام ہو گیا',
    nav: {
      providers: 'پروڈائیڈرز',
      providerAccounts: 'اکاؤنٹس',
      providerApiKeys: 'API کنجی',
      providerCustomEndpoints: 'کسٹم اینڈ پوائنٹس',
      gateway: 'گیٹ وی',
      apiKeys: 'ٹولز اور کنجی',
      keybinds: 'کی بورڈ شارٹکٹس',
      keysTools: 'ٹولز',
      keysSettings: 'سیٹنگز',
      mcp: 'MCP',
      archivedChats: 'آرچیوڈ چیٹس',
      about: 'بارے میں',
      billing: 'بلنگ',
      notifications: 'نوٹیفکیشنز',
      plugins: 'پلگ انز',
      groups: {
        chat: 'چیٹ تہٕ جوابات',
        connect: 'رسائی تہٕ کی',
        behavior: 'رویہ',
        surface: 'انٹرفیس',
        system: 'سسٹم'
      },
      appearanceViews: {
        display: 'ڈسپلے',
        language: 'زبان',
        pet: 'ساتھی',
        theme: 'تھیم'
      },
      modelViews: {
        main: 'بنیادی ماڈل',
        fallback: 'بیک اپ ماڈلز',
        auxiliary: 'معاون ماڈلز',
        subagents: 'ذیلی ایجنٹس',
        moa: 'ایجنٹس کا مرکب'
      }
    },
    plugins: {
      title: 'ڈیسک ٹاپ پلگ انز',
      blurb:
        'یوز انٹرفیس (UI) ایکسٹینشنز جو اس ایپ میں لوڈ ہوتے ہیں — بکلڈ بٹھ کی گئی ہیں، یا ڈیسک ٹاپ پلگ انز فولڈر میں ڈال گئی ہیں (جس میں OpenAmer کے ذریعے لکھی گئیں بھی شامل ہیں)۔ انہیں غیر فعال کرنے سے پلگ ان فوری طور پر بھار ہوتا ہے اور دوبارہ شروع ہونے پر بقائی رہتا ہے۔',
      count: n => `${n} انسٹال کرنہٕ آمت`,
      openFolder: 'پلگ انز فولڈر کھولیں',
      rescan: 'دوبارہ اسکین کریں',
      reveal: 'فائل مینیجر میں ظاہر کریں',
      enable: 'فعال کریں',
      disable: 'غیر فعال کریں',
      failed: 'ناکام',
      empty: 'کومپیوٹر پلگ انز نیتی نصب نہ شتھے۔',
      kinds: {
        bundled: 'بانڈل شتھ',
        disk: 'ڈسک پر',
        runtime: 'रनटाइम'
      },
      manage: 'ایجنٹ پلگ انس منیج کریو'
    },
    modeOptions: {
      light: {
        label: 'روشنی',
        description: 'روشن ڈیسک ٹاپ سطحیں'
      },
      dark: {
        label: 'تاریک',
        description: 'کم گلیئر ورکسپیس'
      },
      system: {
        label: 'سسٹم',
        description: 'OS کے ظاہری پر عمل کریں'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    envActions: {
      actionsFor: label => `${label} के लिए क्रियाएं`,
      credentialActions: 'کریڈینشل کارروائیاں',
      manageInKeys: 'API کیز میں مینیج کریں',
      docs: 'دستاویزات',
      hideValue: 'قیمت چپا کریں',
      revealValue: 'قیمت ظاہر کریں',
      replace: 'بدل کریں',
      set: 'سیٹ کریں',
      clear: 'صاف کریں'
    },
    keys: {
      loading: 'API کیز اور سرٹیفکیٹس لوڈ ہو رہے ہیں...',
      failedLoad: 'API کیز لوڈ نہیں ہو سکیں',
      empty: 'اس زمرے میں ابھی کچھ بھی کانفیگریٹ نہیں کیا گیا'
    },
    providers: {
      connectAccount: 'ایک اکاؤنٹ جوڑیں',
      haveApiKey: 'کیا آپ کے پاس ایک ای پی آئی کی ہے؟',
      intro:
        'subscription کے ساتھ سائن ان کریں — کاپی کرنے کے لیے کوئی ای پی آئی کی نہیں ہے۔ OpenAmer آپ کے لیے براؤزر میں سائن ان کرتا ہے، یہاں ایپ میں ہی۔',
      connected: 'کنیکٹڈ',
      collapse: 'سکڑیں',
      connectAnother: 'ایک اور فراہم کنندہ جوڑیں',
      otherProviders: 'دیگر فراہم کنندگان',
      disconnect: 'کنیکشن توڑیں',
      disconnectInTerminal: 'کنیکشن توڑیں (ٹرمینل میں حذف کا حکم چلتا ہے)',
      removeConfirm: provider => `${provider} हटाएँ?`,
      removeExternalGeneric: provider => `${provider} چھُ پننِ CLI ذٔریعہٕ چلاونہٕ یوان — تَتھ منزٕ ہٹاوَو۔`,
      removeKeyManaged: provider => `${provider} چھُ API کُنٛزِ ذٔریعہٕ ترتیب دِنہٕ آمُت۔ API کُنٛزٕ منزٕ ہٹاوَو۔`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} डिस्कनेक्ट करें? यह क्रेडेंशियल साफ़ करने के लिए टर्मिनल में "${command}" चलाता है।`,
      removeTerminalRunning: provider => `टर्मिनल में ${provider} डिस्कनेक्ट चला रहा है…`,
      removedTitle: 'اکاؤنٹ حذف کر دیا گیا',
      removedMessage: provider => `${provider} آو ہٹاونہٕ۔`,
      failedRemove: provider => `${provider} को नहीं हटाया जा सका`,
      noProviderKeys: 'کوئی فراہم کنندہ ای پی آئی کی دستیاب نہیں ہے۔',
      searchKeys: 'پرووایڈرز تلاش کریں...',
      noKeysMatch: 'آپ کی تلاش سے کوئی پرووایڈر مطابقت نہیں رکھتا۔',
      localEndpoint: {
        title: 'مقامی / مخصوص اینڈ پوائنٹ',
        description:
          'OpenAmer کو کسی بھی OpenAI-سازگار اینڈ پوائنٹ (Zyphra, vLLM, llama.cpp, Ollama, وغیرہ) پر اشارہ کریں۔'
      },
      loading: 'پرووایڈرز لوڈ کیے جا رہے ہیں...'
    },
    customEndpoints: {
      title: 'حسب ضرورت اینڈ پوائنٹس',
      delete: 'اینڈ پوائنٹ حذف کریں',
      emptyTitle: 'کوئی حسب ضرورت اینڈ پوائنٹس نہیں',
      emptyDesc: 'نیچے OpenAI مطابق اینڈ پوائنٹ شامل کریں۔',
      providerId: 'پرووائیڈر ID',
      endpointUrl: 'اینڈ پوائنٹ URL',
      defaultModel: 'ڈیفالٹ ماڈل',
      apiKey: 'API کی',
      useForNewChats: 'نئۍ چیٹن خٲطرٕ استعمال کرو',
      discover: 'ماڈیلہ ڈسکور کریو',
      newEndpoint: 'نیو اینڈ پوائنٹ'
    },
    computerUse: {
      checking: 'کمپیوٹر یوز کی حالت چیک کر رہے ہیں…',
      installHint: 'اس مشین کو کنٹرول کرنے کے لیے نیچے cua-driver بیک اینڈ انسٹال کریو۔',
      screenRecording: 'اسکرین ریکارڈنگ',
      driverHealth: 'ڈرائیور کی صحت',
      ready: 'کمپیوٹر یوز تیار ہے۔ ایجنٹ سے کہیں کہ کسی ایپ کا اسکرین شاٹ لے اور کلک کرے۔'
    },
    uninstall: {
      dangerZone: 'خطرے کا زون',
      confirm: 'اَن انسٹال کی تصدیق کریو',
      action: 'OpenAmer اَن انسٹال کریو',
      guiTitle: 'صرف Chat GUI اَن انسٹال کریو',
      guiDesc: 'یہ ڈیسک ٹاپ ایپ ہٹایو۔ OpenAmer ایجنٹ، آپ کی کنفیگ اور چیٹس سب رہیں گے۔',
      guiConsequence: 'ڈیسک ٹاپ Chat GUI (یہ ایپ اور اس کا ڈیٹا)',
      liteTitle: 'GUI + ایجنٹ اَن انسٹال کریو، میرا ڈیٹا رکھیو',
      liteDesc: 'ایپ اور OpenAmer ایجنٹ ہٹایو، لیکن کنفیگ، چیٹس اور سیکریٹس بعد میں دوبارہ انسٹال کرنے کے لیے رکھیو۔',
      liteConsequence: 'Chat GUI اور OpenAmer ایجنٹ (کنفیگ، چیٹس اور سیکریٹس رکھے جاتے ہیں)',
      fullTitle: 'سب کچھ اَن انسٹال کریو',
      fullDesc: 'ایپ، ایجنٹ اور تمام یوزر ڈیٹا ہٹایو - کنفیگ، چیٹس، شیڈول شدہ جابز، سیکریٹس، لاگز۔',
      fullConsequence: 'سب کچھ - Chat GUI، OpenAmer ایجنٹ، اور آپ کی تمام کنفیگ، چیٹس، سیکریٹس اور لاگز'
    },
    billingUi: {
      threshold: 'حد',
      thresholdAria: 'آٹو ری فِل کی حد',
      reloadTo: 'دوبارہ لوڈ کریں',
      reloadToAria: 'آٹو ری فِل کی دوبارہ لوڈ کرنے کی مقدار',
      turnOffQuestion: 'آٹو ری فِل بند کریں؟',
      turnOff: 'بند کریو',
      disable: 'غیرفعال کرن',
      openVerification: 'تصدیقی صفحہ کھولن',
      dismiss: 'بند کرن',
      waiting: 'تصدیقی لنک کا انتظار…',
      verifyToContinue: 'جاری رکھنے کے لیے تصدیق کرن',
      openPortal: 'پورٹل کھولن',
      currentPlan: 'موجودہ پلان',
      scheduled: 'مقرر کیا گیا',
      downgrade: 'درجہ کم کرن',
      backToBilling: 'بلنگ پر واپس',
      plans: 'پلان',
      noPlans: 'اس وقت تبدیل کرنے کے لیے کوئی پلان دستیاب نہیں۔',
      tryAgain: 'دوبارہ کوشش کرن'
    },
    memoryProvider: {
      loadFailed: error => `میموری پرووائیڈر کی ترتیبات لوڈ کرن میں ناکام: ${error}`,
      retry: 'دوبارہ کوشش',
      loading: 'میموری فراہم کنندہ سیٹنگز لوڈ ہو رہی ہیں...',
      settingsTitle: label => `${label} ترتیبات`,
      pillSet: label => `${label} سیٹ`,
      pillUnset: label => `${label} سیٹ نہٕ`,
      fullConfig: 'مکمل ترتیب…'
    }
  },
  skills: {
    hub: {
      close: 'بند کٔرِو',
      files: 'فائلہٕ',
      noReadme: 'یہِ ہُنَرَس چھُنہٕ SKILL.md پیش نظارٕ',
      trust: {
        builtin: 'بلٹ اِن',
        trusted: 'قابلِ اعتماد',
        community: 'کمیونٹی'
      },
      verdictSafe: 'محفوظ',
      verdictCaution: 'احتیاط',
      verdictDangerous: 'خطرناک',
      policyAllow: 'انسٹال کرنٕ جایز',
      policyAsk: 'انسٹال کرنہٕ برونٛہہ نظرِ ثانی کریو',
      policyBlock: 'پالیسی سٟتؠ انسٹال بلاک',
      noFindings: 'کوئی حفاظتی نتیجہٕ نہٕ.',
      updateStarted: 'انسٹال کرنہٕ آمٕتہٕ ہنر اپ ڈیٹ کران...',
      actionFailed: 'ہُنَر ایکشن ناکام',
      actionLog: 'ایکشن لاگ',
      loadFailed: 'ہُنَر ہَب لوڈ نہٕ گو',
      previewFailed: 'ہُنَر پیش نظارٕ ناکام',
      scanFailed: 'سیکیورٹی اسکین ناکام',
      searchFailed: 'ہَب ژھانٛڈُن ناکام',
      scan: 'سکین کریں',
      scanning: 'سکین ہو رہا ہے...',
      searchPlaceholder: 'سکِل ہب تلاش کریں',
      search: 'تلاش',
      searching: 'تلاش ہو رہا ہے...',
      connectingHubs: 'سکِل ہبز سے رابطہ قائم کیا جا رہا ہے...',
      connectedHubs: 'رابطہ شدہ ہبز:',
      featured: 'نمایاں سکِلز',
      landingHint: 'سرکاری انڈیکس، GitHub، اور کمیونٹی ذرائع سے انسٹال کرنے کے قابل سکِلز دیکھنے کے لیے ہب تلاش کریں۔',
      noResults: 'ہب میں کوئی مطابقت دار سکِل نہیں ملی۔',
      installed: 'انسٹال شدہ',
      install: 'انسٹال کریں',
      installing: 'انسٹال ہو رہا ہے...',
      uninstall: 'ہٹائیں',
      uninstalling: 'ہٹایا جا رہا ہے...',
      updateAll: 'انسٹال شدہ تازہ کریں',
      updating: 'تازہ کیا جا رہا ہے...',
      preview: 'پیش نظارہ',
      resultCount: (count, ms) => `${count} نتیجہٕ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `समय समाप्त: ${sources}`,
      findings: count => `${count} دریافت${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} इंस्टॉल हो रहा है...`,
      uninstallStarted: name => `${name} अनइंस्टॉल हो रहा है...`
    },
    visionModelLink: 'سیٹِنگز → ماڈلز میں ویژن ماڈل منتخب کریں',
    skillsLoadFailed: 'سکِلز لوڈ نہیں ہوئے',
    toolsetsRefreshFailed: 'ٹول سیٹس تازہ نہیں ہوئے',
    skillEnabled: 'سکِل فعال ہے',
    skillDisabled: 'سکِل غیر فعال ہے',
    toolsetEnabled: 'ٹول سیٹ فعال ہے',
    toolsetDisabled: 'ٹول سیٹ غیر فعال ہے',
    sortMostUsed: 'سب زیادہ استعمال شدہ',
    sortMostUsedDesc: '↓ سب زیادہ استعمال شدہ',
    sortLeastUsedAsc: '↑ سب کم استعمال شدہ',
    enableAll: 'سب فعال کریں',
    disableAll: 'سب غیر فعال کریں',
    disableUnused: 'غیر استعمال شدہ سب غیر فعال کریں',
    bulkNoChange: 'تبدیلی کرنے کے لئے کچھ نہیں۔',
    provenance: {
      agent: 'سیکھے ہوئے',
      bundled: 'بیلٹ ان',
      hub: 'ہب'
    },
    changesApplyNewSessions: 'تبدیلیاں نئی سیشنز پر لاگو ہوتی ہیں۔',
    skillUpdated: 'سکِل تازہ ہوگیا',
    edit: 'ترمیم',
    archive: 'آرکائیو',
    skillArchivedTitle: 'سکِل آرکائیو شدہ',
    skillArchivedMessage: '`openamer curator restore` کے ذریعے بحال کیا جا سکتا ہے۔',
    tabSkills: 'مہارتیں',
    tabToolsets: 'اوزار',
    tabMcp: 'MCP',
    tabHub: 'براؤز ہب',
    all: 'تمام',
    searchSkills: 'مہارتیں تلاش کریں...',
    searchToolsets: 'ٹولز تلاش کریں...',
    refresh: 'مہارتیں تازہ کریں',
    refreshing: 'مہارتیں تازہ کر رہے ہیں',
    loading: 'صلحیتیں لوڈ ہو رہی ہیں...',
    noSkillsTitle: 'کوئی مہارت نہیں ملی',
    noSkillsDesc: 'وسیع تلاش یا مختلف زمرہ آزمائیں۔',
    noToolsetsTitle: 'کوئی ٹول سیٹ نہیں ملا',
    noToolsetsDesc: 'وسیع تلاش کا سوال آزمائیں۔',
    noDescription: 'کوئی بیان نہیں',
    configured: 'کنفیگرڈ',
    needsKeys: 'چابیاں درکار ہیں',
    visionModelHint:
      'ویژن آپ کی مددگار ماڈل کنفیگریشن کا استعمال کرتا ہے — تصویر قابل ماڈل وہاں چنے جاتے ہیں، یہاں فراہم کنندہ کے لیے نہیں۔',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ٹول سیٹ چھِ چالو`,
    configureToolset: label => `${label} कॉन्फ़िगर करें`,
    toggleToolset: label => `${label} टूलसेट टॉगल करें`,
    appliesToNewSessions: name => `${name} چھُ نوِین سیشنن لاگو گژھان۔`,
    failedToUpdate: name => `${name} अपडेट करने में विफल`,
    sortAlpha: 'اَلف–یے',
    bulkUpdated: count => `نَوَن سیشنن خٲطرٕ ${count} ${count === 1 ? 'item' : 'items'} اَپڈیٹ کرنہٕ آو۔`,
    usageCount: count => `${count}× उपयोग किया गया`,
    emptyNoneFound: noun => `कोई ${noun} नहीं मिला`,
    emptyNothingMatches: query => `“${query}” से कुछ भी मेल नहीं खाता।`,
    emptyNoneAvailable: noun => `अभी तक कोई ${noun} उपलब्ध नहीं है।`,
    tabPlugins: 'پلگ انس',
    searchPlugins: 'پلگ انس تلاش کریو...',
    pluginsCount: n => `${n} پلگ اِن`,
    pluginsEmptyTitle: 'کینہہ پلگ ان نہ مِل',
    pluginsEmptyDesc: 'اُپرہٕ گِٹ ریپوزٹری ہندِتھ اکھ انسٹال کریو — ایجنٹ پلگ انس رَوان پونہٕ تال تکِہ بَند',
    pluginsNoMatch: 'کینہہ پلگ ان اَمِت تلاش سٟتؠ میل نہ کٔر',
    pluginsLoadFailed: 'پلگ انس لوڈ کَرنہٕ منز ناکامی',
    pluginsInstall: 'اِنسٹال کٔرِو',
    pluginsInstallOk: name => `پلگ ان "${name}" انسٹال گٔیٚ`,
    pluginsInstallFailed: 'انسٹالیشن ناکام',
    pluginsInstallPlaceholder: 'مالک/ریپو یا https://github.com/owner/repo',
    pluginsRescan: 'دوبارہ اسکین',
    pluginsRescanFailed: 'دوبارہ اسکین ناکام',
    pluginsStatusDisabled: 'بَند',
    pluginsStatusEnabled: 'چالو',
    pluginsSearchFailed: 'گِٹ ہب تلاش ناکام',
    pluginsDiscoverAction: query => `گِٹ ہب پؠٹھ "${query}" تلاش کریو`,
    pluginsDiscoverResults: (n, query) => `${n} ریپوزِٹریز "${query}" خٲطرٕ openamer-plugin ٹیگ کٔرمٕتؠ`,
    pluginsDiscoverEmpty: query =>
      `گِٹ ہب پؠٹھ "${query}" کینہہ نہ مِل — یہ تلاش مِلان صرف سُہ ریپوزٹری یَتھ openamer-plugin ٹاپک چھُ، تہٕ بغیر تصدیق ہُنٛد گِٹ ہب تلاش چھُ محدود۔ اُپرہٕ درست مالک/ریپو انسٹال کریو۔`,
    pluginsStatusInactive: 'غیر فعال',
    pluginsToggleFailed: 'پلگ ان حالت تبدیل کَرنہٕ منز ناکامی'
  },
  commandCenter: {
    generatePet: {
      remixConfirmBody:
        'یہ چھُ اَتھس نقطہ آغازس طورس پؠٹھ اَکھ نٔو ڈرافٹ سیٹ تیار کران۔ امکس منٹھن وِچھ ہیکن کٔنہ منٹھ لگتھ۔',
      genericError: 'جنریشن ناکام — دوبارہ کٔرِو یا اَکھ تجویز ژٔرِو۔',
      referenceImageTooLarge: 'حوالہ تصویر چھے زِیادہ لۆکٹ۔ 16 MB کھۆٹ اَکھ استعمال کٔرِو۔',
      referenceImageInvalid: 'سہ حوالہ تصویر نہ ہیکو پَرن۔ PNG، JPG، WebP یا GIF آزمٲوِو۔',
      adopt: 'اپنٲوِو',
      startOver: 'نٔوِیہ شروع کٔرِو',
      title: 'ایک پیٹ جنریٹ کرنا',
      placeholder: 'پیٹ کی تفصیل دیں تاکہ جنریٹ کیا جائے…',
      promptHint: 'ایک تفصیل ٹائپ کریں، اور پھر Enter دبائیں تاکہ چار شکلیں تیار کی جائیں.',
      readyHint: 'آپ کی تفصیل سے چار لکھ بنانے کے لیے Enter دبائیں',
      generate: 'جنریٹ کریں',
      generating: 'جنریٹ کیا جا رہا ہے…',
      retry: 'دوبارہ کوشش کریں',
      hatch: 'پیدا کریں',
      spawning: 'پیدا کیا جا رہا ہے…',
      hatching: 'آپ کے پیٹ کو پیدا کیا جا رہا ہے…',
      hatchingSub: 'اسے زندہ کیا جا رہا ہے…',
      hatched: 'پیدا ہو گیا!',
      hatchRow: (_state, done, total) => `स्केचिंग फ्रेम ${done} of ${total}…`,
      hatchComposing: 'اسے ملایا جا رہا ہے…',
      hatchSaving: 'تقریباً تیار…',
      namePlaceholder: 'اپنے پیٹ کو نام دیں',
      staleBackend: 'پیٹ تیار کرنے کے لیے OpenAmer اپ ڈیٹ کریں',
      backgroundHint: 'آپ اسے بند کر سکتے ہیں — OpenAmer جب یہ مکمل ہو گا آپ کو اطلاع دے دے گا',
      slowProviderHint: 'اس میں کچھ منٹ لگ سکتے ہیں',
      remix: 'ری مکس کریں',
      remixConfirmTitle: 'اس لکھ کو ری مکس کریں؟'
    },
    installTheme: {
      title: 'تھیم نصب کٔرِو…',
      pageTitle: 'تھیم نصب کٔرِو',
      placeholder: 'VS Code مارکیٹ پلیسس منٛز ژھانڈِو...',
      loading: 'مارکیٹ پلیس ژھانڈان...',
      error: 'مارکیٹ پلیسس تام نہ ہیکو واتن۔',
      empty: 'کانٛہہ مطابق تھیم نہ مِلے۔',
      install: 'نصب کٔرِو',
      installing: 'نصب کران...',
      installed: 'نصب گۆم',
      installs: count => `${count} انسٹال`
    },
    settingsFields: 'سیٹنگز خانے',
    mcpServers: 'MCP سرورز',
    archivedChats: 'آرکائیو گژھٕمٕتہ چیٹس',
    sections: {
      maintenance: 'دیکھ بھال',
      sessions: 'سیشن',
      system: 'نظام',
      usage: 'استعمال'
    },
    maintenance: {
      curatorNeverRan: 'ہاوُن نہٕ آمُت',
      pause: 'وقفہ',
      resume: 'جٲری کریو',
      runNow: 'وۄنہٕ ہاوِیو',
      memoryData: 'یادداشت ڈیٹا',
      memoryDataDesc: 'ہر سیشن منز داخل کرنہٕ آمٕژ اندرونی میموری فائلہٕ',
      builtinMemory: 'اندرونی',
      memoryFile: 'ایجنٹ یادداشت (MEMORY.md)',
      userFile: 'صارف پروفائل (USER.md)',
      empty: 'خالی',
      resetMemory: 'یادداشت ری سیٹ کریو',
      resetUser: 'پروفائل ری سیٹ کریو',
      resetAll: 'دۄنوے ری سیٹ کریو',
      resetFailed: 'یادداشت ری سیٹ ناکام',
      running: 'ہاوان...',
      viewLog: 'ایکشن لاگ',
      runOps: 'تشخیص',
      doctor: 'ڈاکٹر چلێ',
      doctorDesc: 'انسٹال، ترتیب و پرووائیڈرز کی صحت جانچێ',
      securityAudit: 'سیکیورٹی آڈٹ',
      securityAuditDesc: 'ترتیب و مہارتہکان میں خطرناک ترتیبات اسکین کرێ',
      backup: 'بیک اپ بنێ',
      backupDesc: 'ترتیب، یادداشتہکان، مہارتہکان و نشستہکان زپ کرێ',
      debugShare: 'ڈیبگ شییر',
      debugShareDesc:
        'حساس معلومات ہٹائی رپورٹ + لاگز اپلوڈ کرێ، شییر کے قابل لنکس حاصل کرێ (6h میں خودکار حذف ہوتا ہے)',
      debugShareRunning: 'ڈیبگ رپورٹ اپلوڈ ہو رہی ہے...',
      debugShareLinks: 'شییر لنکس',
      debugShareFailed: 'ڈیبگ شییر ناکام',
      copyLink: 'لنک کاپی کرێ',
      linkCopied: 'لنک کاپی ہو گیا',
      curator: 'مہارتہکانی کیوریٹر',
      curatorDesc: 'پس منظر جائزہ جو پرانی، ایجنٹ نے بنائی مہارتہکان آرکائیو کرے',
      curatorPaused: 'ہل گیا',
      curatorActive: 'سرگرم',
      curatorDisabled: 'غیر فعال',
      curatorLastRun: when => `पिछली बार चलाया गया ${when}`,
      memoryProvider: name => `सक्रिय प्रदाता: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} हटाएं? इसे वापस नहीं लिया जा सकता।`,
      resetDone: files => `${files} हटा दिया गया।`,
      actionStarted: name => `${name} گوو شروع — لاگُک ٲخری حصہٕ چھُ ہاونہٕ یِوان...`,
      actionFailed: name => `${name} ہیوک نہٕ شروع گژھِتھ`
    },
    close: 'کمانڈ سنٹر بند کریں',
    paletteTitle: 'کمانڈ پیلٹ',
    back: 'واپس',
    searchPlaceholder: 'سیشنز، ویوز اور ایکشنز تلاش کریں',
    actionDone: 'تەمە',
    actionFailed: 'ناکام',
    actionStartedWaiting: 'عمل شروع ہو گیا، حال کے لیے منتظر...',
    loadingStatus: 'حال باری لوڈ ہو رہی ہے...',
    recentLogs: 'حالیہ لاگز',
    noLogs: 'ابھی تک کوئی لاگ لوڈ نہیں ہوا۔',
    statSessions: 'نشستہکان',
    statApiCalls: 'API کالہک',
    statTokens: 'داخل/باہر ٹوکِن',
    statCost: 'تخمینی قیمت',
    loadingUsage: 'استعمال لوڈ ہو رہا ہے...',
    retry: 'دوبارہ کوشش',
    dailyTokens: 'روزانہ ٹوکِن',
    input: 'داخلہ',
    output: 'خروج',
    noDailyActivity: 'کوئی روزانہ سرگرمی نہیں۔',
    topModels: 'برتر مۆڈل',
    noModelUsage: 'ابھی تک کسی مۆڈل کا استعمال نہیں ہوا۔',
    topSkills: 'برتر مہارتےکان',
    noSkillActivity: 'ابھی تک کسی مہارت کی سرگرمی نہیں ہوئی۔',
    logFile: 'لاگ فایل',
    logLevel: 'سطحو',
    logSearchPlaceholder: 'لاگ لائنہکان فلٹر کرێ...',
    goTo: 'جایں',
    goToSession: 'سیشن پہ جائیں',
    branches: 'شاخیں',
    commands: 'حکمیات',
    startInBranch: branch => `${branch} में नई बातचीत`,
    commandCenter: 'حکم مرکز',
    appearance: 'دکھ',
    settings: 'تھمپن',
    changeTheme: 'تھیم تبدیل کرنا',
    changeColorMode: 'کالر ماڈ بدلنا…',
    pets: {
      title: 'پیٹس',
      placeholder: 'پیٹس ڈھونڈنا…',
      loading: 'پیٹڈیکس گیلری لوڈ ہو رہی ہے…',
      error: 'پیٹڈیکس گیلری تک پہنچ نہیں سکے.',
      staleBackend: 'OpenAmer دوبارہ چلائیں تاکہ پیٹس استعمال کر سکیں — بیک اینڈ اس فیچر سے پہلے تھا.',
      empty: 'کوئی مطابقت پیٹس نہیں.',
      turnOff: 'بند کرنا',
      turnOn: 'چالو کرنا',
      installed: 'نصاب',
      generatedTag: 'جنریٹ کیا گیا',
      adoptFailed: 'اس پیٹ کو اپناتا نہیں سکے.',
      toggleFailed: 'پیٹ کو ٹوگل نہیں کر سکے.',
      noneAvailable: 'کوئی پیٹ دستیاب نہیں — نصب کرنے کے لیے نیچے کوئی انتخاب کریں.'
    },
    sectionDescriptions: {
      maintenance: 'ڈیاگسٹکس، بیک اپس، کیوریٹر اور میمیری کا ڈیٹا',
      sessions: 'سیچن اور سیشنز کا انتخاب',
      system: 'حالت، لاگز اور سسٹم کے عمل',
      usage: 'ٹوکن، لاگت اور مہارت کی سرگرمی وقت کے ساتھ'
    },
    nav: {
      newChat: {
        title: 'نیا سیشن',
        detail: 'ایک نئا سیشن شروع کریں'
      },
      settings: {
        title: 'سیٹنگز',
        detail: 'OpenAmer ڈیسک ٹاپ کو کنفیگر کریں'
      },
      skills: {
        title: 'صلىحیتیں',
        detail: 'مہارتیں، اوزار اور MCP سرورز'
      },
      messaging: {
        title: 'پیغام رسانی',
        detail: 'ٹیلیگرام، اسلاک، ڈسکارڈ اور دیگر کو سیٹ کریں'
      },
      artifacts: {
        title: 'آرٹیفیکٹس',
        detail: 'پیدا کردہ آؤٹ پٹ کو براؤز کریں'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'سیشنز پینل',
        detail: 'سیچن، پن اور سیشنز کا انتخاب'
      },
      system: {
        title: 'سسٹم پینل',
        detail: 'گیٹ وی کی حالت، لاگز، دوبارہ اپ ڈیٹ/شروع'
      },
      usage: {
        title: 'استعمال پینل',
        detail: 'ٹوکن، لاگت اور مہارت کی سرگرمی'
      }
    },
    providerNavigate: 'ناٹیگیٹ',
    providerSessions: 'سیشنز',
    refresh: 'تازہ کرنا',
    refreshing: 'تازہ کرنا...',
    noResults: 'کوئی مطابق نتائج نہیں ملیں',
    pinSession: 'سیشن پن کرنا',
    unpinSession: 'سیشن ان پن کرنا',
    exportSession: 'سیشن ایکسپورٹ کرنا',
    deleteSession: 'سیشن حذف کرنا',
    noSessions: 'ابھی کوئی سیشن نہیں',
    gatewayRunning: 'پیغام رansen گیٹ وی چل رہا ہے',
    gatewayStopped: 'پیغام رansen گیٹ وی بند کیا گیا',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · सक्रिय सत्र ${count}`,
    restartGateway: 'گیٹ وی دوبارہ شروع کرنا',
    gatewayRestartFailed: 'گیٹ وی دوبارہ شروع کرنے میں ناکامی',
    updateOpenAmer: 'OpenAmer اپ ڈیٹ کرنا',
    actionRunning: 'چل رہا ہے',
    days: count => `${count} دۄہ`,
    actualCost: cost => `वास्तविक ${cost}`,
    noUsage: period => `पिछले ${period} दिनों में कोई उपयोग नहीं।`,
    actions: count => `${count} کاروایہٕ`
  },
  messaging: {
    search: 'میسجنگ ژھارن...',
    loading: 'میسجنگ پلیٹ فارم لوڈ گژھان...',
    loadFailed: 'میسجنگ پلیٹ فارم لوڈ کرن منز ناکامی',
    states: {
      connected: 'منسلک',
      connecting: 'جڑ رہا ہے',
      disabled: 'غیر فعال',
      fatal: 'غلطی',
      gateway_stopped: 'میسیج گیٹ وی بند',
      not_configured: 'سیٹ اپ کی ضرورت',
      pending_restart: 'دوبارہ شروع کرنے کی ضرورت',
      retrying: 'دوبارہ کوشش',
      startup_failed: 'شروع کرنے میں ناکامی'
    },
    disabled: 'غیر فعال',
    unsavedChanges: 'غیر محفوظ تبدیلیاں',
    saving: 'محفوظ گژھان...',
    saveChanges: 'تبدیلیاں محفوظ کریو',
    saved: 'محفوظ',
    replaceValue: 'موجودہ قدر بدلیو',
    openDocs: 'دستاویزات کھولیو',
    restartToApply: 'یہ تبدیلی گیٹ وے ری اسٹارٹ پتہ اثر کرتی۔',
    restartToReconnect: 'نوے اسناد گیٹ وے ری اسٹارٹ پتہ اثر کرنہ۔',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'بوٹ ٹوکن',
        help: '@BotFather سٟتؠ بوٹ بنٲوِو، تہٕ تمو دیُک ٹوکن پیسٹ کریو۔',
        placeholder: 'Telegram بوٹ ٹوکن پیسٹ کریو'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'اجازت یافتہ Telegram صارف آئی ڈیز',
        help: 'سفارش۔ @userinfobot نش کامہ سیت الگ نمبری آئی ڈیز۔ امس بغیر، کانہہ تہہ تہند بوٹس ڈی ایم کرہ ہیکہ۔'
      },
      TELEGRAM_PROXY: {
        label: 'پروکسی URL',
        help: 'صرف تمن نیٹ ورکسن ضرورت، یمن مَنٛز Telegram بلاک چھُ۔'
      },
      DISCORD_BOT_TOKEN: {
        label: 'بوٹ ٹوکن',
        help: 'Discord Developer Portal منز اپلیکیشن بنٲوِو، بوٹ شامل کریو، پتہ تمو ٹوکن پیسٹ کریو۔'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'اجازت یافتہ Discord صارف آئی ڈیز',
        help: 'سفارش۔ کامہ سیت الگ کرنہ آمت Discord صارف آئی ڈیز۔'
      },
      SIGNAL_ACCOUNT: {
        help: 'تُہنٛدس signal-cli برجس سٟتؠ رجسٹرڈ کَرنہٕ آمُت نمبر۔',
        label: 'فون نمبر'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'اجازت یافتہ Signal صارفین',
        help: 'سفارش کَرنہٕ آمُت۔ کاما سٟتؠ الگ کَرنہٕ آمُت Signal شناختہٕ۔'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp برج چالو کٔرِو',
        help: 'ہیٹھُک ٹوگل چھُ یہ خودکار سیٹ کَران۔ اگر تُہہ نہٕ زانِو زِ ضرورت چھِ، تٕہ یہِ مَتہٕ بدلِو۔'
      },
      WHATSAPP_MODE: {
        label: 'برج موڈ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'اجازت یافتہ WhatsApp صارفین',
        help: 'سفارش کَرنہٕ آمُت۔ کاما سٟتؠ الگ فون نمبر یا WhatsApp IDs۔'
      },
      SLACK_BOT_TOKEN: {
        placeholder: 'Slack بٹ ٹوکن پیسٹ کریں',
        label: 'سلاک روبوٹ ٹوکن',
        help: 'اپنی سلاک ایپ انسٹال کرنے کے بعد روبوٹ ٹوکن کے لیے آ این ٹی اور اجازتیں استعمال کریں'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ایپ ٹوکن',
        help: 'Socket Mode کې لازم ایپ-لیول ٹوکن استعمال کریں.',
        placeholder: 'Slack ایپ ٹوکن پیسٹ کریں'
      },
      SLACK_ALLOWED_USERS: {
        label: 'مجاز Slack یوزر آئی ڈیز',
        help: 'څوسلې شوی. کوما بې فورلې مجاز Slack یوزر آئی ڈیز.'
      },
      MATTERMOST_URL: {
        label: 'سرور URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'بٹ ٹوکن'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'مجاز یوزر آئی ڈیز',
        help: 'څوسلې شوی. کوما بې فورلې مجاز Mattermost یوزر آئی ڈیز.'
      },
      MATRIX_HOMESERVER: {
        label: 'ہوم سرور URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'رسائی ٹوکن'
      },
      MATRIX_USER_ID: {
        label: 'بٹ یوزر آئی ڈی',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'مجاز Matrix یوزر آئی ڈیز',
        help: 'څوسلې شوی. کوما بې فورلې @user:server فارمیٹ وچ یوزر آئی ڈیز.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal پل URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'چل ره‌ی signal-cli REST پل کا URL.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'جواب کا انداز',
        help: 'پہلا، تمام، یا بند'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'تمام ڈسکارڈ صارفین کی اجازت دیں',
        help: 'تکویل صرف۔ جب درست ہو تو کوئی بھی براہِ راست روبوٹ کو پیغام بھیج سکتا ہے۔'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'گھر چینل کی شناختی کد',
        help: 'وہ چینل جہاں روبوٹ براہِ راست پیغام بھیجتا ہے (کرون آؤٹ پٹ، یاد دہانیاں)۔'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'گھر چینل کا نام',
        help: 'لاگ اور سٹیٹس آؤٹ پٹ میں گھر چینل کا نام دکھایا جاتا ہے'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'تمام پیغام بھیجنے والے صارفین کو اجازت دیں',
        help: 'درست ہونے پر نیلے ببلز کی اجازت لسٹ چھوڑ دیں'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'تمام میٹر ماسٹ صارفین کو اجازت دیں'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'گھر چینل'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'تمام کیو کیو صارفین کو اجازت دیں'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'کیو کیو گھر چینل',
        help: 'کرون تحویل کے لیے پہلے سے متعین چینل یا گروپ'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'کیو کیو گھر چینل کا نام'
      }
    },
    unknown: 'ناجات',
    hintPendingRestart: 'اس تبدیلی کو لاگو کرنے کے لیے سٹیٹس بار سے گیٹ وی دوبارہ شروع کریں',
    hintGatewayStopped: 'کونیکٹ کرنے کے لیے سٹیٹس بار سے گیٹ وی شروع کریں',
    credentialsSet: 'کریڈینشیلز سیٹ',
    needsSetup: 'سیٹ اپ کی ضرورت',
    gatewayStopped: 'میسیج گیٹ وی بند',
    getCredentials: 'اپنی کریڈینشیلز حاصل کریں',
    openSetupGuide: 'سیٹ اپ گائیڈ کھولیں',
    required: 'درکار',
    recommended: 'توصیہ شدہ',
    advanced: count => `उन्नत (${count})`,
    noTokenNeeded:
      'اس پلیٹ فارم کو یہاں ٹوکن کی ضرورت نہیں ہے۔ اوپر دیے گئے سیٹ اپ گائیڈ کا استعمال کریں، پھر اسے نیچے فعال کریں۔',
    enabled: 'چالو',
    clearField: key => `${key} साफ़ करें`,
    enableAria: name => `${name} सक्षम करें`,
    disableAria: name => `${name} अक्षम करें`,
    platformEnabled: name => `${name} چالو چھُ`,
    platformDisabled: name => `${name} بند چھُ`,
    setupSaved: name => `${name} ہٕنز ترتیب محفوظ کرنہٕ آیہِ`,
    keyCleared: key => `${key} صاف کرنہٕ آو`,
    setupUpdated: name => `${name} ہٕنز ترتیب بدلٲونہٕ آیہِ۔`,
    failedUpdate: name => `${name} अपडेट करने में विफल`,
    failedSave: name => `${name} सहेजने में विफल`,
    failedClear: key => `${key} साफ़ करने में विफल`,
    platformIntro: {}
  },
  webhooks: {
    search: 'webhooks ژھانڈِو...',
    loading: 'webhooks لوڈ گژھان...',
    loadFailed: 'webhooks لوڈ کَرنہٕ منٛز ناکام',
    hint: 'سبسکرپشن تبدیلیاں چھِ ریسیور چلنہٕ پتہٕ ہاٹ ری لوڈ گژھان۔ بند سبسکرپشن چھِ آمت ایونٹس مسترد کَران۔',
    empty: 'وۄنہِ تام کانٛہہ webhook سبسکرپشن نہٕ چھُ۔',
    disabledTitle: 'webhook ریسیور بند چھُ',
    disabledBody:
      'webhooks چھِ پننہٕ الگ گیٹ وے پلیٹ فارم۔ آمت HTTP ایونٹس قبول کَرنہٕ خٲطرٕ یمن یتہِ چالو کٔرِو؛ چیٹ چینل چھِ صرف وۄتہِ ضرورت جبیکہ کوئی سبسکرپشن Telegram, Discord, Slack یا کُنہٕ بیٚیہ چینل تام پہنچاوِ۔',
    enable: 'webhooks چالو کٔرِو',
    enabling: 'چالو کَران...',
    enableRow: 'چالو کٔرِو',
    disableRow: 'بند کٔرِو',
    delete: 'ڈِلیٖٹ کٔرِو',
    deliverOptions: {
      github_comment: 'GitHub تبصرہ',
      log: 'لاگ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ای میل'
    },
    deleting: 'حذف کرے وچ...',
    deleted: 'ویب ہک حذف ژړی',
    deleteTitle: 'ویب ہک حذف کریں',
    deleteDescPrefix: 'ھەمیشہ لازما دە ژورە',
    deleteDescSuffix: '. دا واپس نه گړلا سگه‌ی.',
    newSubscription: 'نئی سبسکریپشن',
    restarting: 'گیٹ وے ری استارت ہو...',
    restartNeeded: 'ویب ہکس فعال ژړی، خو رسیور آن لائن آئې کې لازوم گیٹ وے بیا ری استارت ژړے.',
    restartGateway: 'گیٹ وے ری استارت کریں',
    restartingGateway: 'ری استارت ہو...',
    enabledRestarting: 'ویب ہکس فعال؛ گیٹ وے ری استارت ہو...',
    all: '(سٹےر)',
    deliverOnly: 'تنہا پہنچے',
    createdTitle: 'سبسکریپشن جوړی شوې',
    createdSecretHint: 'راز ہنئی کاپی کریں — یہ صرف اک بار ښکلے.',
    webhookUrl: 'ویب ہک URL',
    secretOnce: 'راز (اک بار ښکلے)',
    done: 'ٺام',
    subscriptions: (count: number) => `सदस्यताएँ (${count})`,
    enabled: (name: string) => `فعال: "${name}"`,
    disabled: (name: string) => `غٲر فعال: "${name}"`,
    deleteFailed: (name: string) => `"${name}" हटाने में विफल`,
    toggleFailed: (name: string) => `"${name}" अपडेट करने में विफल`,
    restartFailed: (detail: string) => `गेटवे रीस्टार्ट विफल${detail}`,
    fieldName: 'نام',
    fieldNamePlaceholder: 'مثلاً گیٹ ہب پش',
    fieldDescription: 'تفصیل',
    fieldDescriptionPlaceholder: 'یہ ویب ہک کیا کرتا ہے (اختیاری)',
    fieldEvents: 'وقائع',
    fieldEventsPlaceholder: 'کوما سے الگ، تمام کے لیے خالی رکھیں',
    fieldSkills: 'مہارتیں',
    fieldSkillsPlaceholder: 'کوما سے الگ مہارت کے نام (اختیاری)',
    fieldDeliver: 'پہنچائیں',
    fieldDeliverOnly: 'صرف پیل آڈ بھیجیں',
    fieldPrompt: 'پروپٹ',
    fieldPromptPlaceholder: 'جب یہ ویب ہک فائر ہوتا ہے تو ایجنٹ کے لیے ہدایات (اختیاری)',
    nameRequired: 'نام درکار ہے',
    create: 'بنائیں',
    creating: 'بنایا جا رہا ہے...',
    created: 'بنایا گیا',
    createFailed: (detail: string) => `बनाने में विफल: ${detail}`,
    copy: 'کاپی کریں'
  },
  profiles: {
    close: 'پروفائلز بند کریو',
    nameHint: 'چھوٹہ حروف، ہندسے، ہائفن تہٕ انڈر اسکور۔ لازمی چھُ زِ حرف یا ہندسہ سٟتؠ شروع گژھُن۔',
    title: 'پروفائلز',
    search: 'پروفائلز ژھانڈیو...',
    loading: 'پروفائلز لوڈ گژھان...',
    newProfile: 'نؤ پروفائل',
    allProfiles: 'سٲری پروفائلز',
    showAllProfiles: 'سٲری پروفائلز دکھاویو',
    manageProfiles: 'پروفائلز منیج کریو…',
    color: 'رنگ…',
    autoColor: 'خودکار',
    noProfiles: 'وۄنہٕ تام پروفائلز نہٕ۔',
    selectPrompt: 'تفصیلات وُچھنہٕ خٲطرٕ اَکھ پروفائل ژٲریو۔',
    refresh: 'پروفائلز ریفریش کریو',
    refreshing: 'پروفائلز ریفریش گژھان',
    default: 'ڈیفالٹ',
    defaultBadge: 'ڈیفالٹ',
    rename: 'ناو بدلیو',
    deleting: 'ڈیلیٹ کرن...',
    createDesc: 'پروفائلز چھِ الگ OpenAmer ماحول: جدا کنفگ، مہارت، تہٕ SOUL.md.',
    nameLabel: 'ناو',
    cloneFrom: 'کسہٕ پٹہ کلون',
    cloneFromNone: 'کانہہ نہ (خالی)',
    cloneFromDesc: 'منتخب ماخذ پروفائل پٹہ کنفگ، مہارت، تہٕ SOUL.md کاپی کران.',
    cloneFromDefault: 'ڈیفالٹ پٹہ کلون',
    cloneFromDefaultDesc: 'پننہٕ ڈیفالٹ پروفائل پٹہ کنفگ، مہارت، تہٕ SOUL.md کاپی کریو.',
    nameRequired: 'ناو لازمی چھُ.',
    creating: 'بناوان...',
    createAction: 'پروفائل بنٲوِو',
    renameTitle: 'پروفائل ناو بدلیو',
    renameDescPrefix: 'ناو بدل کرن چھُ پروفائل ڈائریکٹری تہٕ کانہہ رَیپر سکرپٹس اپڈیٹ کران منٛز',
    renameDescSuffix: '۔',
    newNameLabel: 'نۆو ناو',
    renaming: 'ناو بدل کرن...',
    created: 'پروفائل بنوو',
    renamed: 'پروفائل ناو بدل گژھ',
    deleted: 'پروفائل ڈیلیٹ گژھ',
    setupCopied: 'سیٹ اپ کمانڈ کاپی گژھ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} पर स्विच करें`,
    actionsFor: name => `${name} के लिए क्रियाएं`,
    colorFor: name => `${name} के लिए रंग`,
    setColor: color => `रंग सेट करें ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ماحول',
    renameMenu: 'نام بدلیں...',
    editSoul: 'SOUL.md ترمیم کریں...',
    copySetup: 'سیٹ اپ کاپی کریں',
    copying: 'کاپی کیا جا رہا ہے...',
    modelLabel: 'ماڈل',
    skillsLabel: 'مہارتیں',
    notSet: 'سیٹ نہیں',
    soulDesc: 'اس پروفائل میں سسٹم پروپٹ اور پرسونا ہدایات تیار کی گئی ہیں',
    soulOptional: 'اختیاری',
    soulPlaceholder: mode => `इस प्रोफाइल के लिए सिस्टम प्रॉम्प्ट / व्यक्तित्व।
${mode} डिफॉल्ट रखने के लिए खाली छोड़ दें।`,
    soulPlaceholderCloned: 'کاپی کیا گیا',
    soulPlaceholderEmpty: 'خالی',
    unsavedChanges: 'غیر محفوظ تبدیلیاں',
    loadingSoul: 'لوڈ کیا جا رہا ہے SOUL.md...',
    emptySoul: 'خالی SOUL.md — پرسونا لکھنا شروع کریں...',
    saving: 'محفوظ کیا جا رہا ہے...',
    saveSoul: 'SOUL.md محفوظ کریں',
    deleteTitle: 'پروفائل حذف کریں؟',
    deleteDescPrefix: 'یہ حذف کرے گا',
    deleteDescMid: 'اور اس کی',
    deleteDescSuffix: 'ڈائیریکٹری. یہ واپس نہیں کیا جا سکتا.',
    invalidName: hint => `अमान्य नाम। ${hint}`,
    soulSaved: 'SOUL.md محفوظ کیا گیا',
    failedLoad: 'پروفائلز لوڈ کرنے میں ناکامی',
    failedDelete: 'پروفائل حذف کرنے میں ناکامی',
    failedCopy: 'سیٹ اپ کمانڈ کاپی کرنے میں ناکامی',
    failedLoadSoul: 'SOUL.md لوڈ کرنے میں ناکامی',
    failedSaveSoul: 'SOUL.md محفوظ کرنے میں ناکامی',
    failedCreate: 'پروفائل تیار کرنے میں ناکامی',
    failedRename: 'پروفائل کا نام بدلنے میں ناکامی'
  },
  cron: {
    days: {
      '0': 'اتوار',
      '1': 'پیر',
      '2': 'بۆموار',
      '3': 'بودوار',
      '4': 'برٛٮ۪سوار',
      '5': 'جُمہ',
      '6': 'بٹوار',
      '7': 'آتھوار'
    },
    topOfHour: 'ہر گھنٹہٕ کِس شروعس منٛز',
    newCron: 'نٔو کرون',
    emptyDescNew:
      'کرون ایکسپریشن پٮ۪ٹھ پرامپٹ ہلاونُک شیڈول کٔرِو۔ OpenAmer سُہ چلاوِ تہٕ نٔتیٖجہٕ تۄہہِ کِس چونہٕ آسنہٕ جایہِ واتناوِ۔',
    emptyDescSearch: 'وِسیٖر ژھانٛڈن ہُنٛد کوشِش کٔرِو',
    emptyTitleNew: 'ابہٕ تام کانہہ شیڈولڈ کام نہٕ',
    emptyTitleSearch: 'کانہہ میچ نہٕ',
    last: 'آخری:',
    next: 'پٔکہِ:',
    noRuns: 'ابہٕ تام کانہہ رَن نہٕ',
    manage: 'منیج کٔرِو',
    showRuns: 'رَن وُچھاوِو',
    hideRuns: 'رَن لُکاوِو',
    runHistory: 'رَن تَواریٖخ',
    actionsTitle: 'کرون جاب ایکشنہٕ',
    failedSave: 'کرون جاب محفوظ کرنہٕ منز ناکامی',
    editTitle: 'کرون جاب تبدیل کٔرِو',
    createTitle: 'نٔو کرون جاب',
    editDesc: 'شیڈول، پرامپٹ یا ڈیلیوری ٹارگٹ اپڈیٹ کٔرِو۔ تبدیلیاں اگلہٕ رنَس پؠٹھ لاگو گژھن۔',
    createDesc:
      'پرامپٹ خودکار طور چلنہٕ خٲطرٕ شیڈول کٔرِو۔ کرون سنٹیکس یا قدرتی فقرہٕ استعمال کٔرِو، یِتھ پٲٹھی "ہر 15 منٹ"۔',
    nameLabel: 'ناو',
    namePlaceholder: 'صُبحٕچ بریفنگ',
    promptLabel: 'پرامپٹ',
    promptPlaceholder: 'مہٕنٛز نہ پڑھنہٕ آمتہٕ Slack تھریڈز خُلاصہ کٔرِو تہٕ ٹاپ 5 مہٕنٛز ای میل پؠٹھ ہٲوِو۔',
    frequencyLabel: 'تعدد',
    deliverLabel: 'ڈیلیور یہان',
    deliverNeedsHomeChannel: 'اول ہوم چینل سیٹ کٔرِو',
    modelLabel: 'ماڈل',
    modelDefault: 'ڈیفالٹ (گلوبل ماڈل)',
    customScheduleLabel: 'کسٹم شیڈول',
    customPlaceholder: '0 9 * * * یا ہفتہٕ دۄہ صبح 9 بجے',
    customHint: 'کرون اظہار، یا فقرےٕ یِتھ پٲٹھی "ہر گنٛٹہٕ" یا "ہفتہٕ دۄہ صبح 9 بجے"۔',
    optional: 'اختیاری',
    promptRequired: 'پرامپٹ ضروٗری چھُ۔',
    promptScheduleRequired: 'پرامپٹ تہٕ شیڈول ضروٗری چھِ۔',
    close: 'کرون بند کریں',
    title: 'شیڈولڈ جابز',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'کرون جابز تلاش کریں...',
    loading: 'کرون جابز لوڈ ہو رہی ہیں...',
    states: {
      enabled: 'عالی',
      scheduled: 'شیڈول شدہ',
      running: 'چل رہا ہے',
      paused: 'روکا ہوا',
      disabled: 'غیر فعال',
      error: 'غلطی',
      completed: 'مکمل'
    },
    deliveryLabels: {
      local: 'یہ ڈیسک ٹاپ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ای میل'
    },
    scheduleLabels: {
      daily: 'روزانہ',
      weekdays: 'ہفتے کے دن',
      weekly: 'ہفتے وار',
      monthly: 'مہینہ وار',
      hourly: 'گھنٹے وار',
      'every-15-minutes': 'ہر پندرہ منٹ',
      custom: 'کسٹم'
    },
    scheduleHints: {
      daily: 'ہر روز صبح 9:00 بجے',
      weekdays: 'پیر سے جمعہ صبح 9:00 بجے',
      weekly: 'ہر پیر صبح 9:00 بجے',
      monthly: 'ہر مہینے کے پہلے دن صبح 9:00 بجے',
      hourly: 'ہر گھنٹے کے اوپر',
      'every-15-minutes': 'ہر پندرہ منٹ',
      custom: 'کرون سینٹکس یا فہردری زبان'
    },
    dayFallback: value => `दिन ${value}`,
    everyDayAt: time => `हर दिन ${time} बजे`,
    weekdaysAt: time => `कार्यदिवसों में ${time} बजे`,
    everyDayOfWeekAt: (day, time) => `हर ${day} को ${time} बजे`,
    monthlyOnDayAt: (dayOfMonth, time) => `मासिक दिन ${dayOfMonth} को ${time} बजे`,
    everyHourAt: minute => `हर घंटे :${minute} पर`,
    actionsFor: title => `${title} के लिए क्रियाएं`,
    resume: 'کرون جاری رکھیں',
    pause: 'کرون وقف کریں',
    resumeTitle: 'دوبارہ شروع کریں',
    pauseTitle: 'وقف کریں',
    triggerNow: 'اب فوراً چلائیں',
    edit: 'کرون ترمیم کریں',
    deleteTitle: 'کرون جاب حذف کریں؟',
    deleteDescPrefix: 'یہ ہٹائے گا',
    deleteDescSuffix: 'permanent طور پر۔ یہ فوراً بند کر دے گا۔',
    deleting: 'حذف...',
    resumed: 'کرون دوبارہ شروع',
    paused: 'کرون وقفہ',
    triggered: 'کرون مہیا کیا گیا',
    deleted: 'کرون حذف ہوا',
    created: 'کرون بنایا گیا',
    updated: 'کرون اپ ڈیٹ ہوا',
    failedLoad: 'کرون جابز لوڈ کرنے میں ناکامی',
    failedUpdate: 'کرون جاب اپ ڈیٹ کرنے میں ناکامی',
    failedTrigger: 'کرون جاب مہیا کرنے میں ناکامی',
    failedDelete: 'کرون جاب حذف کرنے میں ناکامی',
    scheduleRequired: 'شیڈول درکار ہے',
    scriptOnlyEditHint: 'اسکرپٹ صرف جاب (کوئی آئی پی پرامپٹ نہیں) جاب آئی ڈی:',
    saveChanges: 'تبدیلیاں محفوظ کرو',
    createAction: 'کرون بنائیں',
    tabs: {
      jobs: 'جابز',
      blueprints: 'بلوپرنٹس'
    },
    blueprints: {
      tab: 'بلوپرنٹس',
      startFrom: 'شروع کریں',
      custom: 'کسٹم',
      subtitle: 'تیار شدہ آٹومیشنز',
      dialogDesc: 'تفصیلات پُر کریں اور اسے شیڈول کریں',
      scheduleIt: 'اسے شیڈول کریں',
      scheduling: 'شیڈول کرنا جاری ہے...',
      scheduled: 'بیپ لین شیڈول کیا گیا',
      loading: 'بیپ لینز لوڈ ہو رہے ہیں...',
      failedLoad: 'بیپ لینز لوڈ کرنے میں ناکامی',
      emptyTitle: 'کوئی بیپ لین دستیاب نہیں',
      emptyDesc: 'اس بیک اینڈ پر کوئی آٹومیشن بیپ لین دستیاب نہیں'
    },
    runOk: 'ٹھیک ہے',
    runFailed: 'ناکام'
  },
  artifacts: {
    refreshing: 'آرٹیفیکٹس تازہ کرن',
    indexing: 'حالیہ سیشن آرٹیفیکٹس انڈیکس کرن',
    tabAll: 'سٲری',
    tabImages: 'تصاویر',
    tabFiles: 'فائلہ',
    tabLinks: 'لنک',
    noArtifactsTitle: 'کانہہ آرٹیفیکٹ نہ لبنہ',
    noArtifactsDesc: 'جٔنریٹ کرنہٕ آمٕژ تصاویر تہ فائل آؤٹ پٹ سیشن تیار کرنہٕ سٟتؠ یتی نظرن',
    failedLoad: 'آرٹیفیکٹس لوڈ کرن ناکام',
    openFailed: 'کھولن ناکام',
    itemsImage: 'تصاویر',
    itemsLink: 'لنک',
    itemsFile: 'فائلہ',
    itemsGeneric: 'آئٹمز',
    zero: '۰',
    colTitleLink: 'لنک عنوان',
    colTitleFile: 'ناو',
    colTitleDefault: 'عنوان / ناو',
    colLocationLink: 'URL',
    colLocationFile: 'راستہ',
    search: 'آرٹیفیکٹس تلاش کریں...',
    refresh: 'آرٹیفیکٹس تازہ کریں',
    rangeOf: (start, end, total) => `${start}-${end} منز ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} पेज ${page} पर जाएं`,
    colLocationDefault: 'مقام',
    colSession: 'سیشن',
    kindImage: 'تصویر',
    kindFile: 'فائل',
    kindLink: 'پل',
    chat: 'چیٹ',
    copyUrl: 'یو آر ایل کاپی کریں',
    copyPath: 'پتھ کاپی کریں'
  },
  ui: {
    sidebar: {
      description: 'मोबाइल साइडबार दिखावै',
      toggle: 'साइडबार बदलो',
      title: 'سائڈ بار'
    },
    search: {
      clear: 'تلاش صاف کریں'
    },
    pagination: {
      label: 'صفحہ بندی',
      previous: 'پچھلا',
      previousAria: 'پچھلے صفحے پر جائیں',
      next: 'اگلا',
      nextAria: 'اگلے صفحے پر جائیں'
    }
  },
  starmap: {
    title: 'میموری گراف',
    close: 'میموری گراف بند کریں',
    refresh: 'تازہ کریں',
    memory: 'میموری',
    filterAll: 'سب',
    filterUsed: 'استعمال شدہ',
    filterLearned: 'سیکھا ہوا',
    viewGraph: 'گراف',
    loadFailed: 'میموری گراف لوڈ نہیں ہو سکا',
    loading: 'لوڈ ہو رہا ہے…',
    emptyTitle: 'ابھی کچھ نہیں سیکھا',
    emptyDesc: 'جیسے OpenAmer آپ کے کام کے لیے مہارتیں اور میموری بناتا ہے، وہ یہاں نظر آتی ہیں۔',
    share: 'نقشہ شیئر کریں',
    shareHint:
      'اس نقشے کو شیئر کرنے کے لیے کوڈ کاپی کریں، یا لوڈ کرنے کے لیے چسپاں کریں۔ اس میں صرف ترتیب شامل ہے، آپ کی میموری یا مہارت کا متن نہیں۔',
    shareTitle: 'نقشہ امپورٹ / ایکسپورٹ کریں',
    sharePlaceholder: 'نقشے کا کوڈ چسپاں کریں…',
    copy: 'نقشے کا کوڈ کاپی کریں',
    copied: 'کاپی ہو گیا!',
    importMap: 'نقشہ امپورٹ کریں',
    importBtn: 'لوڈ کریں',
    importEmpty: 'لوڈ کرنے کے لیے نقشے کا کوڈ چسپاں کریں۔',
    importedBadge: 'امپورٹ شدہ نقشہ',
    resetToMine: 'میرے نقشے پر واپس',
    subtitle: (nodes, clusters) => `${nodes} مہارتھ ${clusters} قسمن منز`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} سۭتۍ نقشہٕ آو لوڈ کرنہٕ۔`
  },
  agents: {
    close: 'ایجنٹس بند کریں',
    title: 'ذیلی ایجنٹ ٹری',
    subtitle: 'موجودہ ٹرن کے لیے لائیو ذیلی ایجنٹ سرگرمی۔',
    emptyTitle: 'کوئی لائیو ذیلی ایجنٹ نہیں',
    emptyDesc: 'جب کوئی ٹرن کام کسی اور پر تفویض کرتا ہے تو بچے ایجنٹ اپنی پیش رفت یہاں دکھاتے ہیں۔',
    running: 'چل رہا ہے',
    failed: 'ناکام',
    done: 'مکمل',
    streaming: 'اسٹریمنگ',
    files: 'فائلیں',
    ageNow: 'اب',
    moreFiles: count => `+${count} और फाइलें`,
    delegation: index => `प्रतिनिधित्व ${index}`,
    workers: count => `${count} کأم کرن والۍ`,
    workersActive: count => `${count} سرگرم`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} سرگرم`,
    failedCount: count => `${count} ناکام`,
    toolsCount: count => `${count} آلہٕ`,
    filesCount: count => `${count} فایلہٕ`,
    updatedAgo: age => `अपडेट किया गया ${age}`,
    ageSeconds: seconds => `${seconds} سیکنڈ برٛونٛہہ`,
    ageMinutes: minutes => `${minutes} مِنَٹ برٛونٛہہ`,
    ageHours: hours => `${hours} گھنٹہٕ برٛونٛہہ`,
    ageDays: days => `${days} دۄہ برٛونٛہہ`,
    durationSeconds: seconds => `${seconds} سیکنڈ`,
    durationMinutes: (minutes, seconds) => `${minutes} مِنَٹ ${seconds} سیکنڈ`,
    tokens: value => `${value} ٹوکن`
  },
  sidebar: {
    dateDivider: {
      lastWeek: 'پچھلے ہفتے',
      thisMonth: 'ہے مہینے وچ پہلے',
      today: 'آج سے پہلے',
      yesterday: 'کل',
      thisWeek: 'اس ہفتے سے پہلے'
    },
    nav: {
      'new-session': 'نیا سیشن',
      skills: 'کیاپیبلیٹیز',
      messaging: 'پیغام رسانی',
      artifacts: 'آرٹیفیکٹس'
    },
    searchAria: 'سیشن تلاش',
    searchPlaceholder: 'سیشن تلاش کرنا…',
    clearSearch: 'تلاش صاف کرنا',
    noMatch: query => `कोई सत्र “${query}” से मेल नहीं खाता।`,
    results: 'نتائج',
    pinned: 'پن کیا گیا',
    sessions: 'سیشنز',
    cronJobs: 'کران جابز',
    groupAriaGrouped: 'ایک فہرست میں سیشنز دکھائیں',
    groupAriaUngrouped: 'ورکسپیس کے مطابق سیشنز گروپ کرنا',
    showProjects: 'پروجیکٹس دکھائیں',
    showSessions: 'سیشنز دکھائیں',
    groupTitleGrouped: 'سیشنز کو ان گروپ کرنا',
    groupTitleUngrouped: 'ورکسپیس کے مطابق گروپ کرنا',
    allPinned: 'یہاں ہر چیز پن کی گئی ہے۔ ایک چیٹ کو ان پن کریں تاکہ اسے ریسینٹس میں دکھائیں۔',
    shiftClickHint: 'ایک چیٹ کو پن کرنے کے لیے شفٹ کلک کریں',
    noWorkspace: 'کوئی ورکسپیس نہیں',
    noProject: 'کوئی پروجیکٹ نہیں',
    projectEmpty: 'کوئی سیشن نہیں',
    noSessions: 'کوئی سیشن نہیں',
    projects: {
      sectionLabel: 'پروجیکٹس',
      newButton: 'نیا پروجیکٹ',
      createTitle: 'نیا پروجیکٹ',
      createDesc: 'ایک ورکسپیس کا نام دیں اور ایک یا زیادہ فولڈریں شامل کریں',
      renameTitle: 'پروجیکٹ کا نام بدلیں',
      addFolderTitle: 'فولڈر شامل کریں',
      namePlaceholder: 'مثلاً اسکنک ورکس',
      foldersLabel: 'فولڈریں',
      ideaLabel: 'آئیڈیا',
      ideaPlaceholder: 'یہ پروجیکٹ کس بارے میں ہے؟ (IDEA.md میں سیورڈ)',
      ideaGenerate: 'آئیڈیا پیدا کریں',
      ideaGenerating: 'پیدا کر رہا ہے…',
      ideaShuffle: 'ٹیمپلیٹس شیف کریں',
      noFolders: 'کوئی فولڈر نہیں شامل کیے گئے',
      addFolder: 'فولڈر شامل کریں',
      primaryBadge: 'پرائمری',
      removeFolder: 'ہٹائیں',
      create: 'بنائیں',
      menu: 'پروجیکٹ کارروائیاں',
      menuRename: 'نام بدلنا',
      menuAppearance: 'ظاہریت',
      noColor: 'بے رنگ',
      menuAddFolder: 'فولڈر ایڈ کرنا',
      menuSetActive: 'ایکٹو کرنا',
      menuDelete: 'حذف کرنا',
      reveal: 'فولڈر میں ظاہر کرنا',
      copyPath: 'پتھ کاپی کرنا',
      removeFromSidebar: 'سائڈ بار سے چھپا دینا',
      createFailed: 'پروجیکٹ بنایا نہیں جا سکتا',
      staleBackend:
        'اپنے OpenAmer بیک اینڈ کو اپ ڈیٹ کریں تاکہ پروجیکٹ بنائے جائیں — آپ کا بیک اینڈ اس ڈیسک ٹاپ ایپ سے پرانا ہے (سیٹنگز → اپ ڈیٹس → بیک اینڈ)۔',
      deleteConfirm:
        'یہ سیو کردہ پروجیکٹ کو OpenAmer سے ہٹاتا ہے۔ فائلیں، گیٹ ریپوزیٹوریاں اور ورک ٹریز مس نہیں ہوتیں۔',
      startWork: 'نیا ورک ٹری',
      newWorktreeTitle: 'نیا ورک ٹری',
      newWorktreeDesc: 'اس ورک ٹری کے لیے برانچ کا نام دیں۔',
      branchPlaceholder: 'مثلاً my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'برانچیں تلاش کریں…',
      baseBranchNone: 'کوئی برانچ نہیں ملی',
      startWorkFailed: 'ورک ٹری بنایا نہیں جا سکتا',
      convertBranch: 'برانچ تبدیل کریں…',
      convertBranchTitle: 'برانچ تبدیل کریں',
      convertBranchDesc: 'کیک آؤٹ برانچ کھولیں، یا ایک مفت برانچ کے لیے ورک ٹری بنائیں۔',
      convertBranchPlaceholder: 'برانچ تلاش کریں…',
      convertBranchInstead: 'ایک موجودہ برانچ کو تبدیل کریں',
      branchOpenExisting: 'کھولیں',
      branchSwitchHome: 'ہوم سوئچ کریں',
      branchCreateWorktree: 'نیا ورک ٹری',
      branchesLoading: 'برانچ لوڈ ہو رہی ہیں…',
      noBranches: 'کوئی برانچ نہیں ملی',
      removeWorktree: 'ورک ٹری ہٹائیں',
      removeWorktreeFailed: 'ورک ٹری ہٹ نہیں سکتے (غیر مکمل تبدیلیاں؟)',
      removeWorktreeConfirm:
        'اسے گٹ سے ہٹائیں (ورک ٹری ڈائیرکٹری ہٹاتا ہے؛ برانچ رہتی ہے)، یا صرف سائڈ بار میں لین کو پھٹائیں اور ورک ڈسک پر رکھیں۔',
      removeWorktreeDirty:
        'اس ورک ٹری میں غیر مکمل تبدیلیاں ہیں۔ اسے زبردست ہٹائیں (ان تبدیلیاں ڈالتا ہے)، یا صرف لین کو پھٹائیں اور ڈسک پر رکھیں۔',
      forceRemove: 'زبردست ہٹائیں',
      enter: label => `खोलें ${label}`,
      reorder: label => `${label} पुनर्व्यवस्थित करें`,
      toggle: label => `${label} सत्र टॉगल करें`,
      back: 'تمام پروجیکٹس'
    },
    newSessionIn: label => `${label} में नया सत्र`,
    showMoreIn: (count, label) => `${count} لٹھ بہتر ${label} وچ دِکھاو`,
    loading: 'لوڈ ہو رہا ہے…',
    loadMore: 'زیادہ لوڈ کریں',
    loadCount: step => `${step} और लोड करें`,
    row: {
      pin: 'پن کریں',
      unpin: 'پن ہٹائیں',
      copyId: 'آئی ڈی کاپی کریں',
      export: 'ایکسپورٹ',
      branchFrom: 'برانچ',
      rename: 'نام بدل کریں',
      archive: 'آرکائیو',
      newWindow: 'نئی ونڈو',
      hideTabBar: 'ٹیب بار چپا دیں',
      openInNewTab: 'نئی ٹیب میں کھولیں',
      openInSplit: 'سپلٹ میں کھولیں',
      copyIdFailed: 'سیشن آئی ڈی کاپی نہیں ہو سکی',
      actionsFor: title => `${title} خٲطرٕ عمل`,
      sessionActions: 'سیشن کارروائیاں',
      sessionRunning: 'سیشن جاری ہے',
      needsInput: 'آپ کی درکار ہے',
      waitingForAnswer: 'آپ کے جواب کا انتظار',
      finishedUnread: 'پورا کیا گیا - ناپڑھی',
      backgroundRunning: 'پس منظر میں کام جاری ہے',
      handoffOrigin: platform => `${platform} پٮ۪ٹھٕ سپرد کرنہٕ آو`,
      ownedByProfile: profile => `پروفایل: ${profile}`,
      renamed: 'نام بدل دیا گیا',
      renameFailed: 'نام بدل کرنے میں ناکامی',
      renameTitle: 'سیشن کا نام بدل کریں',
      renameDesc: 'اس بات چیت کو ایک یادگار عنوان دیں۔ صاف کرنے کے لیے خالی چھوڑیں۔',
      untitledPlaceholder: 'بے عنوان سیشن',
      untitledChat: id => `گفتگو ${id}`,
      ageNow: 'ابھی',
      ageDay: 'دین',
      ageHour: 'گھنٹہ',
      ageMin: 'منٹ'
    }
  },
  composer: {
    message: 'پیغام',
    placeholderStarting: 'OpenAmer شروع کر رہا...',
    placeholderReconnecting: 'OpenAmer سے دوبارہ جوڑ رہا…',
    placeholderFollowUp: 'فالو اَپ بھیجنہ',
    startVoice: 'آوازی گفتگو شروع کرنا',
    queueMessage: 'پیغام قطاری دې',
    steer: 'موجودہ کَمن کو رہنمائی کرنا',
    stop: 'بند کرنا',
    send: 'بھیجنہ',
    speaking: 'بول رہا',
    transcribing: 'لکھ رہا',
    thinking: 'سوچ رہا',
    muted: 'آواز بند',
    listening: 'سن رہا',
    muteMic: 'مائیکروفون بند کرنا',
    unmuteMic: 'مائیکروفون کھولنا',
    stopListening: 'سنا بند کرکە بھیجنہ',
    stopShort: 'بند کرنا',
    endConversation: 'آوازی گفتگو ختم کرنا',
    endShort: 'ختم کرنا',
    stopDictation: 'لکھنا بند کرنا',
    transcribingDictation: 'لفظی لکھتہ',
    voiceDictation: 'آوازی لکھت',
    speakReplies: 'جواباں اونچا پڑھنا',
    stopSpeakingReplies: 'جواباں اونچا پڑھنا بند کرنا',
    lookupLoading: 'ڈھونڈ رہا…',
    lookupNoMatches: 'کانہ جوڑ نہی',
    lookupTry: 'کوشش کریو',
    lookupOr: 'یا',
    commonCommands: 'عام کمانڈز',
    hotkeys: 'ہاٹ کیز',
    helpFooter: 'مکمل پینل کھولتا ہے · backspace بند کرتا ہے',
    commandDescs: {
      '/help': 'کمانڈز + ہاٹ کیز دی پوری فہرست',
      '/clear': 'نئی سیشن شروع کرنا',
      '/resume': 'پہلی سیشن دوبارہ شروع کرنا',
      '/details': 'ٹرانسکرپٹ دا تفصیلی درجہ کنٹرول کرنا',
      '/copy': 'منتخب متن یا ہٹکی دستیاب پیغام کاپی کرنا',
      '/quit': 'OpenAmer سے نکلنا'
    },
    promptSnippets: 'پرامپٹ سناپس…',
    tipPre: 'ٹِپ: ٹائپ کریں',
    tipPost: 'فائلز کو انلائن حوالے کرنے کے لیے۔',
    snippetsTitle: 'پرامپٹ سناپس',
    snippetsDesc: 'کمپوزر میں ڈالنے کے لیے ابتدائی پرامپٹ منتخب کریں۔',
    dropFiles: 'منسل کرنے کے لیے فائلز ڈراپ کریں',
    dropSession: 'اس چیٹ کو لنک کرنے کے لیے ڈراپ کریں',
    snippets: {
      codeReview: {
        label: 'کوڈ ریویو',
        description: 'موجودہ تبدیلی کو ریگریشن، چھوٹے کیس اور کم ٹیسٹس کے لیے جانچیں۔',
        text: 'بر Bugs، ریگریشن اور کم ٹیسٹس کی جانچ کریں۔'
      },
      implementationPlan: {
        label: 'عمل آرانے کا منصوبہ',
        description: 'کوڈ تبدیل کرنے سے پہلے راستہ طے کریں تاکہ فرق متمرکز رہے۔',
        text: 'کوڈ تبدیل کرنے سے پہلے مختصر عمل آرانے کا منصوبہ بنائیں۔'
      },
      explainThis: {
        label: 'یہ سمجھائیں',
        description: 'منتخب کردہ کوڈ کیسے کام کرتا ہے، اس کی وضاحت کریں اور اہم فائلز سے لنک کریں۔',
        text: 'یہ کیسے کام کرتا ہے، اس کی وضاحت کریں اور مجھے اہم فائلز کی طرف اشارہ کریں۔'
      }
    },
    wakingProfile: profile => `${profile} بیدار کران…`,
    newSessionPlaceholders: [
      'اسۍ کیاہ بناوان چھِ؟',
      'OpenAmer اَکھ کٲم دِیِو',
      'تُہنٛدِس دِلَس منٛز کیاہ چھُ؟',
      'پنُن ضٔروٗرت وَنِو',
      'اسۍ کُس کٲم کَرو؟',
      'کانٛہہ تہِ پُچھِو',
      'اَکھ مَقصد تھاوِتھ شُروٗع کٔرِو'
    ],
    followUpPlaceholders: [
      'اَگلاہ پیغام سوزِو',
      'مَزید تفصیٖل دِیِو',
      'پنٕنۍ درخواست بہتر بَنٲوِو',
      'وَنۍ کیاہ کَرو؟',
      'یِہِ جٲری تھاوِو',
      'مزید اَگہِ پَکناو',
      'بدلاو یا جاری تھاو'
    ],
    hotkeyDescs: {
      'composer.mention': 'حوالہ فائلیں، فولڈرز، یو آر ایلز، گٹ',
      'composer.slash': 'سلاش کمانڈ پیٹ',
      'composer.help': 'یہ تیار مدد (dismiss کرنے کے لیے delete کریں)',
      'composer.sendNewline': 'بھیجیں · Shift+Enter نئی لائن کے لیے',
      'composer.sendQueued': 'اگلی قے شدہ ٹرن بھیجیں',
      'keybinds.openPanel': 'تمام کی بورڈ شارٹ کٹس',
      'composer.cancel': 'پاپ اوور بند کریں · رن منسوخ کریں',
      'composer.history': 'پاپ اوور / تاریخ چکر'
    },
    attachUrlTitle: 'ایک یو آر ال منڈھیں',
    attachUrlDesc: 'OpenAmer صفحہ حاصل کرے گا اور اسے اس ٹرن کے تناظر میں شامل کرے گا',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'مکمل یو آر ال شامل کریں، مثلاً',
    attach: 'منڈھیں',
    queued: count => `${count} قطارس مَنٛز`,
    queuedPaused: count => `${count} قطارس مَنٛز — رُکاوِتھ`,
    attachmentOnly: 'پیوستگی صرف',
    emptyTurn: 'خالی پیغام',
    attachments: count => `${count} جوٚڑِتھ فائل${count === 1 ? '' : 's'}`,
    editingInComposer: 'کمپوزر میں ترمیم',
    editingQueuedInComposer: 'کمپوزر میں فہرستی ترمیم',
    queueEdit: 'ترمیم',
    queueSendNext: 'اگلا',
    queueSend: 'بھیجیں',
    queueDelete: 'حذف',
    queueResume: 'دوبارہ شروع',
    queueResumeTip: 'Stop کی وجہ سے معطل — فہرستی پیغامات بھیجنا جاری رکھیں',
    queueStuckTitle: 'فہرستی پیغام بھیجا نہیں گیا',
    queueStuckBody: 'ایک فہرستی پیغام مسلسل ناکام ہوا ہے۔ یہ فہرست میں موجود ہے — دوبارہ بھیج کے دیکھیں۔',
    previewUnavailable: 'پیش نظر غیر دستیاب',
    previewLabel: label => `پیش نَظَر ${label}`,
    couldNotPreview: label => `${label} ہُند پیش نَظَر ہیوٚک نہٕ ہاوِتھ`,
    removeAttachment: label => `${label} ہَٹاو`,
    dictating: 'بیان',
    preparingAudio: 'آڈیو تیار',
    speakingResponse: 'بولنے کا جواب',
    readingAloud: 'پڑھ کر بولنا',
    themeSuggestions: 'ڈیسک ٹاپ تھیم کے تجاویز',
    noMatchingThemes: 'کوئی مطابقت تھیم نہیں',
    themeTryPre: 'کوشش',
    themeTryPost: '۔',
    attachLabel: 'بڑکھن',
    files: 'فائلیں...',
    folder: 'فولڈر...',
    images: 'تصاویں...',
    pasteImage: 'پیسٹ تصویہ',
    url: 'URL…',
    promptLab: {
      title: 'پرامپٹ لیب',
      description: 'ژرِ، موضوع بہ موضوع ھورٹ کر، یا اپنے پرامپٹس محفوظ کر۔',
      searchPlaceholder: 'پرامپٹس ژرِ',
      saved: 'محفوظ پرامپٹس',
      savedEmpty: 'اُنہے کوئی پرامپٹ محفوظ نہیں',
      topicsTitle: 'موضوعات',
      showLess: 'کم دکھاو',
      showMore: 'زیاتہ دکھاو',
      filterAll: 'سٹی',
      filterCore: 'OpenAmer',
      filterOwn: 'میرے',
      empty: 'کوئی پرامپٹ نہیں ملدا',
      emptyHint: 'کوئی ہر موضوع چنیو یا ژر صاف کرو۔',
      newPrompt: 'نیا پرامپٹ',
      newPromptTitle: 'عنوان',
      newPromptBody: '[placeholders] سمیت پرامپٹ متن',
      savePrompt: 'پرامپٹ محفوظ کرو',
      cancelPrompt: 'منسوخ کرو',
      bookmark: 'پرامپٹ بُک مارک کرو',
      unsavePrompt: 'بُک مارک ہٹاو',
      removePrompt: 'پرامپٹ ڈیلیٹ کرو',
      suggestedByCore: 'OpenAmer کی طرف سے تجویز کردہ',
      createdByYou: 'آپ کی طرف سے بنایا گیا',
      insertHint: 'پرامپٹ پر کلک کرنے سے یہ ایڈیٹر میں درج ہوتا ہے',
      topics: {
        analyze: 'تجزیہ کرو',
        ask: 'پوچھیو',
        assist: 'مدد کریو',
        followUp: 'پیتھے',
        code: 'کوڈ',
        create: 'خام کریو',
        edit: 'ایڈٹ کریو',
        learn: 'سیکھیو',
        optimize: 'بہتر بنیو',
        personalize: 'ذاتی بنیو',
        prepare: 'تیار کریو',
        troubleshoot: 'خرابیاں حل کریو'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] کے لیے AI مددد والا تجزیہ دستی تجزیے کے ساتھ موازنہ کریو: طاقتیں، اندھے پن، اور کون سا طریقہ کس صورت میں بہتر رہتا ہے۔',
          title: 'AI کا دستی تجزیے کے ساتھ موازنہ'
        },
        'compare-options': {
          body: '[Option A] اور [Option B] کے فائدے اور نقصانات [project] کے لیے ایک ہی معیار کے مطابق درج کریو، پھر وجہ کے ساتھ ایک کی سفارش کریو۔',
          title: 'A اور B کے اختیارات کا موازنہ کریو'
        },
        'compare-history': {
          body: '[projects or approaches] کی کارکردگی [time range] میں کیسی رہی، موازنہ کریو اور وہ سبق نکالیو جو اب بھی لاگو ہوتے ہیں۔',
          title: 'پچھلی کارکردگی کا موازنہ'
        },
        'summarize-differences': {
          body: '[use case] کے لیے [tool 1] اور [tool 2] کے اہم فرق ایک جدول میں خلاصہ کریو: صلاحیت، لاگت، محنت، خطرہ۔',
          title: 'اوزار کے فرق کا خلاصہ'
        },
        'root-cause': {
          body: '[symptom] کا تجزیہ کریو اور بنیادی وجہ کو ضمنی اثر سے الگ کریو۔ ہر مفروضے کے لیے وہ جانچ بتائیں جو اسے باطل ثابت کرے گی۔',
          title: 'وجہ کو علامت سے الگ کریو'
        },
        'measure-claim': {
          body: 'میرا دعویٰ [claim] ہے۔ وہ درست پیمائش متعین کریو جو اسے ثابت یا باطل کرے، پھر اسے چلا کر عدد بتائیں۔',
          title: 'دعوے کو پیمائش میں بدلیو'
        },
        'clarify-scope': {
          body: '[task] نافذ کرنے سے پہلے مجھ سے وہ پانچ سوال پوچھیو جن کے جوابات ڈیزائن کو سب سے زیادہ بدلیں گے۔',
          title: 'تیار کرنے سے پہلے صاف کریو'
        },
        'challenge-assumptions': {
          body: 'هٔر پلان دربٕٔ [area] کٕ چھ فرضیات کرتا ہے فهرست کریو۔ نشان کریو کیہ کون سے تصدیق شدہ نے اور کون سے اندازے نے۔',
          title: 'پوشیدہ فرضیات ظاہر کریو'
        },
        'whats-missing': {
          body: '[goal] کو مکمل کٕن کے لٕیہ اسہٗن کیا کم ہے؟ شواہد، ٹیسٹس، دستاویزات اور ایرر ہینڈلنگ کی کمیاں الگ الگ بتاؤ۔',
          title: 'ابھی کیا کم ہے'
        },
        'decision-record': {
          body: '[decision] کٕ لٕیہ ہکٛ فیصلہ ریکارڈ لیکھیو: سیاق، غور شدہ اختیارات، انتخاب، نتائج، اور کیا اسے واپس کر سکتا ہے۔',
          title: 'فیصلہ ریکارڈ لیکھیو'
        },
        'second-opinion': {
          body: '[plan or code] کا شکّیہ ریویو ر کرو۔ کتھاں توہین توہین ٹوٹیو گی؟ اور اس کے خلاف سب سے سستا کیا تحفظ ہے؟',
          title: 'دوسرا رائے حاصل کریو'
        },
        'plan-my-day': {
          body: 'هٕر پروجیکٕ کا کھل کام اثر کے مطابق ترتیب دیو، اور آج کروہن کے لٕیہ تین چیزاں چنیو، ہر اک کا وجہ بتاؤ۔',
          title: 'میرا دن منصوبہ بندیو'
        },
        'summarize-thread': {
          body: 'هٕر گفتگو کا خلاصہ کریو: کیے گئے فیصلے، کھلے سوالات، اور آگے کیا ہوگا۔ 150 لفظاں سے کم رکھیو۔',
          title: 'هٕر دھاگے کا خلاصہ کریو'
        },
        'draft-reply': {
          body: '[message] کا جواب میرے انداز میں لیکھیو: مختصر، حقیقت پسندانہ، بے فائدہ بات نہیں۔ ان سے ابھی جو اک چیز درکار ہے وہ بتاؤ۔',
          title: 'جواب لیکھیو'
        },
        checklist: {
          body: '[goal] کو ترتیب وار چیک لسٹ میں بدلیو، ہر شے کے لٕیہ تصدیقی قدم، تاکہ شواہد کے بغیر کسی کو مکمل نہ کہا جاسکے۔',
          title: 'هٕنہ کو چیک لسٹ میں بدلیو'
        },
        'meeting-notes': {
          body: 'هٕے نوٹس کو ذمہ دار اور اگلا قدم کے ساتھ کارروائیاں میں بدلیو، پھر بتاؤ کیا ابھی بے فیصلہ ہے۔',
          title: 'نوٹس سے کارروائیاں'
        },
        'resume-work': {
          body: 'هٕر پروجیکٕ کی موجودہ حالت پڑھیو اور مجھے بالکل بتاؤ کتھاں رکیو، کیا تصدیق شدہ ہے، اور اگلا قدم کیا ہے۔',
          title: 'جتھاں رکیو وہاں سے شروع کریو'
        },
        'find-open-todos': {
          body: 'هٕر پروجیکٕ میں TODO، FIXME اور ادھورا کوڈ ڈھونڈیو، پھر انہیں چھوڑنے کی صورت میں خطرے کے مطابق درجہ بند کریو۔',
          title: 'کھلے سرے ڈھونڈیو'
        },
        'recap-session': {
          body: '[topic] پر گزشتہ سیشن کا خلاصہ کریو: ڈسک پر کیا بدلا، کیا صرف دعویٰ کیا گیا، اور کسے ابھی ثبوت درکار ہے۔',
          title: 'گزشتہ سیشن کا خلاصہ'
        },
        'catch-up-changes': {
          body: 'مجھے دکھاؤ کہ [date or commit] کے بعد اس ریپازٹری میں کیا بدلا، اور رویے کی تبدیلیاں ری فیکٹر اور فارمیٹنگ سے الگ کریو۔',
          title: 'تبدیلیان پر پیچھے نہ رہو'
        },
        'restore-context': {
          body: 'ریپو اور نوٹس سے [task] کے لیے میرا سیاق و سباق دوبارہ تعمیر کریں: یہ کیا کرتا ہے، کیسے ٹیسٹ کیا جاتا ہے، اور کہاں عام طور پر ناکام ہوتا ہے۔',
          title: 'میرا سیاق و سباق بحال کریں'
        },
        'code-review': {
          body: 'موجودہ تبدیلی کا جائزہ لیں ریگریشنز، گم شدہ کنارے کے کیسز اور گم شدہ ٹیسٹوں کے لیے۔ شدت کے ساتھ نتائج رپورٹ کریں، فائل اور لائن کے ساتھ۔',
          title: 'کوڈ جائزہ'
        },
        'implementation-plan': {
          body: 'کوڈ کو چھونے سے پہلے مختصر نفاذی منصوبہ لکھیں: فائلیں، تبدیلیوں کا ترتیب، خطرات، اور ہر قدم کی تصدیق کیسے کی جاتی ہے۔',
          title: 'نفاذی منصوبہ'
        },
        'explain-this': {
          body: 'یہ کیسے کام کرتا ہے وضاحت کریں اور مجھے کلیدی فائلوں کی طرف اشارہ کریں: انٹری پوائنٹ، ڈیٹا فلو، اور غیر واضح حصہ۔',
          title: 'اس کوڈ کی وضاحت کریں'
        },
        'write-tests': {
          body: 'اس تبدیلی کے لیے گم شدہ ٹیسٹ لکھیں، ایک ایسا بھی شامل کریں جو درستگی سے پہلے ناکام ہو۔ انہیں چلائیں اور آؤٹ پٹ دکھائیں۔',
          title: 'گم شدہ ٹیسٹ لکھیں'
        },
        'find-bug': {
          body: 'پتہ لگائیں کہ [symptom] کیوں ہوتا ہے۔ ایک وقت میں ایک مفروضہ بنائیں، اسے پیمائش کے ساتھ ثابت یا ختم کریں، اور پھر ہی کوڈ تبدیل کریں۔',
          title: 'بگ تلاش کریں'
        },
        'tighten-diff': {
          body: 'اس تبدیلی کو سب سے چھوٹے فرق تک کم کریں جو مسئلہ حل کرتا ہے۔ جو آپ چھوڑیں گے اور کیوں، اس کی فہرست بنائیں۔',
          title: 'فرق چھوٹا رکھیں'
        },
        'scaffold-feature': {
          body: 'پہلے سے آخر تک [feature] کا اسکافولڈ بنائیں: ڈیٹا ماڈل، انٹری پوائنٹ، ٹیسٹ اور دستاویزات۔ آپ جو ہر فائل بنائیں گے اس کا نام لکھیں۔',
          title: 'ایک فیچر اسکافولڈ کریں'
        },
        'write-readme': {
          body: 'اس پروجیکٹ کے لیے README لکھیں: یہ کیا کرتا ہے، اسے کیسے چلائیں، کیسے تصدیق کریں کہ یہ کام کرتا ہے، اور معلوم حدود۔',
          title: 'README لکھیں'
        },
        'api-endpoint': {
          body: 'ایک [resource] کے لیے اینڈپوائنٹ شامل کریں: راستہ، توثیق، غلطی کے کیسز اور ہر کیس کے لیے ٹیسٹ۔ موجودہ نمونوں کی پیروی کریں۔',
          title: 'ایک اینڈپوائنٹ شامل کریں'
        },
        'ui-component': {
          body: 'موجودہ بنیادی اجزاء کے ساتھ [component] بنائیں: لوڈنگ، خالی، غلطی اور مکمل کے لیے حالتیں، اور کی بورڈ رسائی۔',
          title: 'ایک UI کمپونینٹ بنائیں'
        },
        'sample-data': {
          body: 'ایک [entity] کے لیے حقیقی نمونہ ڈیٹا تیار کریں: 20 قطاریں جو UI کو برداشت کرنے والے کنارے کے کیسز کو ظاہر کریں۔',
          title: 'نمونہ ڈیٹا تیار کریں'
        },
        'rename-across': {
          body: '[old name] کو [new name] میں ہر جگہ نام بدلیں، جس میں ٹیسٹس، دستاویزات اور کنفیگ شامل ہیں۔ تبدیلی سے پہلے فہرست دکھائیں۔',
          title: 'پورے کوڈ بیس میں نام بدلیں'
        },
        'extract-function': {
          body: '[block] کو ایک مقررہ نام والی فنکشن میں نکالیں اور اس کا ٹیسٹ لکھیں۔ رویہ یکساں رکھیں اور بتائیں کہ نام کیوں درست ہے۔',
          title: 'ایک فنکشن نکالیں'
        },
        'migrate-api': {
          body: '[call site] کو [new API] پر منتقل کریں۔ رویے کا ہر فرق درج کریں اور ہر ایک کا ٹیسٹ لکھ کر احاطہ کریں۔',
          title: 'نئی API پر منتقلی'
        },
        'update-deps': {
          body: '[dependency] کو تازہ ترین مطابقت پسند کرنے والے ورژن پر اپ ڈیٹ کریں، چیکس چلائیں، اور بتائیں کہ کیا ٹوٹا اور اسے درست کرنے والا ڈِف دکھائیں۔',
          title: 'واجبات اپ ڈیٹ کریں'
        },
        'format-pass': {
          body: '[path] پر فارمیٹر چلائیں اور الگ کمِٹ میں رکھیں تاکہ اگلا اصل تبدیلی پڑھنے کے قابل ہو۔ ثابت کریں کہ ڈِف صرف فارمیٹنگ کا ہے۔',
          title: 'صرف فارمیٹنگ کا پاس'
        },
        'tour-codebase': {
          body: 'مجھے اس کوڈ بیس کا مطالعہی دور دیں: وہ پانچ فائلیں جو اس کا زیادہ تر حصہ سمجھاتی ہیں، درست ترتیب میں، ہر ایک کے ساتھ ایک جملہ۔',
          title: 'کوڈ بیس کا دور'
        },
        'teach-concept': {
          body: 'مجھے [concept] سکھائیں، [related thing] کے بارے میں میری موجودہ معلومات سے شروع کرتے ہوئے، ایک حل شدہ مثال اور ایک جال کے ساتھ۔',
          title: 'مجھے تصور سکھائیں'
        },
        'trace-dataflow': {
          body: '[value] کا اس جگہ سے جو یہ سسٹم میں داخل ہوتا ہے اس جگہ تک پیچھا کر جائیں جہاں یہ محفوظ اور دکھایا جاتا ہے۔ ہر مرحلے کو فائل اور فنکشن کے نام سے بتائیں۔',
          title: 'ڈیٹا کے بہاؤ کا پیچھا کر جائیں'
        },
        'quiz-me': {
          body: '[topic] پر مجھے پانچ سوالوں سے امتحان لیں جو کہ کم از کم مشکل ہوتے جائیں، پھر جو میں چھوڑوں انہیں سمجھائیں۔',
          title: 'مجھے امتحان لیں'
        },
        'reading-list': {
          body: '[topic] پر مختصر مطالعہ کی فہرست دیں: پہلے بنیادی ذرائع، ہر ایک کے لیے بتائیں کہ وہ کیا جواب دیتا ہے اور کیا نہیں۔',
          title: 'مطالعہ کی فہرست تیار کریں'
        },
        'profile-hotpath': {
          body: '[path or function] کا پروفائل بنائیں اور سب سے اوپر کے تین اخراجات اعداد کے ساتھ بتائیں۔ جب تک پیمائش دہرائی نہ جائے، کچھ بھی تبدیل نہ کریں۔',
          title: 'گرم راستے کا پروفائل بنائیں'
        },
        'reduce-tokens': {
          body: '[prompt or request] کے ٹوکن خرچ کو آدھا کریں، بغیر اُن حصوں کے جو جواب بدلتے ہیں۔ پہلے اور بعد کا فرق دکھائیں۔',
          title: 'ٹوکن خرچ کم کریں'
        },
        'cache-plan': {
          body: '[call] کے لیے کیش کا ڈیزائن کریں: کلید، باطل کرنے کا طریقہ، پرانے ڈیٹا کا خطرہ، اور وہ ٹیسٹ جو ثابت کرتا ہے کہ کوئی پرانا ریڈ نہیں ہو سکتا۔',
          title: 'کیش اضافہ کریوٺ'
        },
        'query-tuning': {
          body: '[query] کو تیز کریوٺ اور منصوبہ پہلے اور بعد میں ںکھانے دیجے۔ اگر منصوبہ نہ بدلے، تو ایسا کہیوٺ اور رُک جائیوٺ۔',
          title: 'پوچھ کو ٹیون کریوٺ'
        },
        'bundle-size': {
          body: 'وضاحت کریوٺ کہ [bundle] کو [size] تک کیوں بڑا کیا گیا اور بغیر رویاو بدلے اسے ہٹائیوٺ۔ سائز کا فرق ثابت کریوٺ۔',
          title: 'بنڈل کو چھوٹا کریوٺ'
        },
        'set-tone': {
          body: 'اُس سے آگے [tone, e.g. blunt and short] میں جواب دیجے۔ کوڈ اور کمِٹس انگریزی میں رکھیوٺ۔',
          title: 'لہجہ مقرر کریوٺ'
        },
        'set-format': {
          body: 'پہلے نتیجہ بتائیوٺ، پھر زیادہ سے زیادہ تین مددگار سطریں۔ نہ کوئی تعارف، نہ آخر میں خلاصہ۔',
          title: 'جواب کی صورتِ حال مقرر کریوٺ'
        },
        'define-boundaries': {
          body: 'اِن اصول کو اِس منصوبے کے لیے یاد رکھیوٺ: ہمیشہ [do this]، کبھی [do that] نہیں۔ انہیں دوبارہ پوچھے بغیر لاگو کریوٺ۔',
          title: 'کرنے اور نہ کرنے کی تعریف کریوٺ'
        },
        'remember-context': {
          body: 'اِسے پائیداری سیاق کے طور پر محفوظ کریوٺ: [fact]۔ اِسے آئندہ نشستوں میں پوچھے بغیر استعمال کریوٺ۔',
          title: 'اِس سیاق کو یاد رکھیوٺ'
        },
        'explain-my-style': {
          body: 'میرے اخیری پیغامات پڑھیوٺ اور پانچ نکات میں میرا کام کا انداز بیان کریوٺ، پھر بتائیوٺ کہ اِس کے مطابق آپ کو کیا بدلنا چاہیے۔',
          title: 'میرا انداز پڑھیوٺ'
        },
        'release-checklist': {
          body: '[version] کے لیے ریلیز چیک لسٹ لکھیوٺ: کیا تصدیق شدہ ہے، کیا روانہ ہوگا، کیا اعلان ہوگا، اور رول بیک کا محرک۔',
          title: 'ریلیز چیک لسٹ'
        },
        'migration-plan': {
          body: '[change] کے لیے منتقلی منصوبہ لکھیوٺ: قدموں کی ترتیب، کون سا محفوظ طور پر دو بار چلتا ہے، اور ہر مرحلے کی تصدیق کیسے کریں۔',
          title: 'منتقلی منصوبہ'
        },
        'test-plan': {
          body: '[feature] کے لیے ٹیسٹ منصوبہ لکھیوٺ: اہم صورتیں، ہر ایک کے لیے ایک ٹیسٹ، اور آپ پہلے کون سا لکھتے۔',
          title: 'ٹیسٹ منصوبہ'
        },
        'risk-register': {
          body: '[plan] کے خطرات فہرست میں درج کریوٺ، ہر ایک کے ساتھ امکان، اثر اور سب سے سستا ابتدائی اشارہ۔',
          title: 'خطرات کا رجسٹر'
        },
        'rollback-plan': {
          body: '[change] کے لیے رول بیک منصوبہ لکھیوٺ: واپسی کے درست قدم، کون سا ڈیٹا محفوظ رکھنا ہے، اور رول بیک کامیاب ہونے کی تصدیق کیسے کریں۔',
          title: 'رول بیک منصوبہ'
        },
        'debug-repro': {
          body: '[bug] کی سب توں چھوٹی نقل بنائیں اے دکھیئے کہہ فیل ہو رہی اے۔ نقل پائیدار ہونے تلک کوئی تلافی نہیں۔',
          title: 'نقل بنائیں'
        },
        'read-stacktrace': {
          body: 'یہ اسٹیک ٹریس پڑھیں، اوہنی فریم دا نام لےیں جو اسیں نال تعلق رکھے، اے بتائیں کہہ اوہنی نقطے پر کوڈ کیسی حالت وچ ایے۔',
          title: 'اسٹیک ٹریس پڑھیں'
        },
        'flaky-test': {
          body: '[test] کیوں بے قاعدہ اے: ویلا اے، مشترکہ حالت اے یا ماحول؟ ثبوت رپورٹ کریں، فیر وجہ کی تلافی کریں۔',
          title: 'بے قاعدہ ٹیسٹ کو بے قابو کریں'
        },
        'env-diff': {
          body: 'اُن ماحول جو [thing] وچ کم کردی اے، اُنہیں نال جو ایہ فیل ہو رہیا اے موازنہ کریں: ورژن، راستے، ماحول متغیرات، اجازتے۔',
          title: 'ماحولین دا موازنہ کریں'
        },
        'recover-state': {
          body: 'یہ حالت ٹوٹی ہے: [symptom]۔ معلوم کریں کہہ کیا اب بھی سالم اے، اُنہیں بیک اپ کریں، فیر اک اک تصدیقی قدم نال مرمت کریں۔',
          title: 'ٹوٹی حالت دی بحالی کریں'
        }
      }
    }
  },
  statusStack: {
    agents: 'ایجنٹس',
    running: 'چل رہا ہے',
    stop: 'روکیں',
    dismiss: 'ختم کریں',
    coding: {
      title: 'ورکنگ ٹری',
      noBranch: 'کوئی برانچ نہیں',
      detached: 'ڈیٹچڈ',
      clean: 'صاف',
      review: 'ریویو',
      close: 'بند کریں',
      openChanges: 'تبدیلیاں کھولیں',
      openFile: 'فائل کھولیں',
      stage: 'اسٹیج کریں',
      unstage: 'اَن اسٹیج کریں',
      stageAll: 'سب اسٹیج کریں',
      viewAsTree: 'درخت کے طور پر دیکھیں',
      viewAsList: 'فہرست کے طور پر دیکھیں',
      revert: 'واپس کریں',
      revertAll: 'سب واپس کریں',
      revertConfirm: 'اس فائل کی تمام تبدیلیاں ضائع کر کے اسے کمیٹ شدہ حالت میں بحال کریں؟ یہ کنام ممکن نہیں۔',
      revertAllConfirm: 'تمام تبدیلیاں ضائع کر کے فائلز کو کمیٹ شدہ حالت میں بحال کریں؟ یہ کنام ممکن نہیں۔',
      staged: 'اسٹیج شدہ',
      noChanges: 'کوئی تبدیلی نہیں',
      notRepo: 'یہ گٹ ریپازیٹری نہیں ہے',
      noDiff: 'کانہ ڈِفر نہٕ لے بٹە',
      scopeUncommitted: 'کمیٹ نہٕ کرہٕ',
      scopeBranch: 'برانچ',
      scopeLastTurn: 'آخری وَل',
      commit: 'کمیٹ کریو',
      commitAndPush: 'کمیٹ کریو تے پُش کریو',
      generateCommitMessage: 'کمیٹ پیغام بناپے',
      stopGenerating: 'بناپے بند کریو',
      createPr: 'PR بناپے',
      openPr: 'PR کھولیو',
      ghMissing: 'GitHub CLI (gh) انسٹال کریو تے PR کھولنٕ بہٕ سائن اِن کریو',
      agentShip: 'OpenAmer گے PR کھولنا اسکیو',
      agentShipPrompt:
        'موجودہ تبدیلیات ڈیکھیو، واضح conventional-commit پیغام کے ساتھ کمیٹ کریو، برانچ پُش کریو تے پُل ریکویسٹ کھولیو۔',
      newBranch: 'نواں برانچ',
      worktrees: 'وورک ٹریز',
      commitPlaceholder: 'پیغام (⌘↵ کمیٹ کرنٕ بہٕ)',
      changed: count => `${count} بدلاونہٕ آمت`,
      ahead: count => `${count} برونٛہہ`,
      behind: count => `${count} پٔتھ`,
      branchOffFrom: base => `${base} پیٹھٕ نٔو شاخ`,
      switchTo: branch => `${branch} کُن بدلاو`,
      switchFailed: branch => `${branch} کُن بدلاو کٔرِتھ ہیٚکو نہٕ`
    },
    background: count => `${count} پَس مَنٛظَر`,
    subagents: count => `${count} ذیلی ایجنٹ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `کٲم ${done}/${total}`,
    exit: code => `نیرُن ${code}`
  },
  updates: {
    stages: {
      idle: 'تیاری ہوری…',
      prepare: 'تیاری ہوری…',
      fetch: 'ڈاؤن لوڈ ہوری…',
      pull: 'تقریباً تیار…',
      pydeps: 'آخری تکمیل…',
      update: 'OpenAmer اپڈیٹ ہوری…',
      rebuild: 'ڈیسک ٹاپ دوبارہ بناییو…',
      restart: 'OpenAmer دوبارہ چلیو…',
      done: 'اپڈیٹ مکمل',
      manual: 'ٹرمینل توٗ اپڈیٹ کریو',
      guiSkew: 'ڈیسک ٹاپ اپڈیٹ کریو',
      error: 'اپڈیٹ روکیو'
    },
    checking: 'اپڈیٹ ڈھوندی…',
    checkFailedTitle: 'اپڈیٹ بررسی نہٕ کری شکی',
    tryAgain: 'بازوکر کوشش کریو',
    notAvailableTitle: 'اپڈیٹ دستیاب نہٕ',
    unsupportedMessage: 'OpenAmer کا اوہن نسخہ ایپ کے اندر خودکار اپڈیٹ نہٕ کری شکی۔',
    connectionRetry: 'اپنے کنیکشن بارے بچے کری تے بازوکر کوشش کریو۔',
    latestBody: 'آپ سب تو نواں نسخہ چلا رہے ہیں۔',
    latestBodyBackend: 'بیک اینڈ سب تو نواں نسخہ چلا رہا ہے۔',
    allSetTitle: 'آپ سب ٹھیک ہیں',
    availableTitle: 'نواں اپڈیٹ دستیاب',
    availableBody: 'OpenAmer کا نواں نسخہ انسٹال کرنٕ بہٕ تیار ہے۔',
    availableTitleBackend: 'بیک اینڈ اپڈیٹ دستیاب',
    availableBodyBackend: 'جڑے ہوئے OpenAmer بیک اینڈ کا ایک نیا ورژن انسٹال کرنے کے لیے تیار ہے۔',
    availableBodyNoChangelog: 'ایک نیا ورژن تیار ہے۔ اس انسٹال ٹائپ کے لیے ریلیس نوٹس دستیاب نہیں ہیں۔',
    updateNow: 'ابھی اپ ڈیٹ کریں',
    maybeLater: 'شاید بعد میں',
    moreChanges: count => `+ ${count} بیٚیہِ بدلاو${count === 1 ? '' : 's'} شٲمِل۔`,
    manualTitle: 'اپنے ٹرمینل سے اپ ڈیٹ کریں',
    manualBody:
      'آپ نے کمانڈ لائن پر OpenAmer انسٹال کیا تھا، اس لیے اپ ڈیٹس وہیں بھی چلتی ہیں۔ اسے آپ کے ٹرمینل میں پیسٹ کریں:',
    manualPickedUp: 'OpenAmer اسے اگلی بار جب آپ اسے لانچ کریں گے تو نیا ورژن پکڑ لے گا۔',
    guiSkewTitle: 'ڈسک ٹاپ ایپ کو اپ ڈیٹ کریں',
    guiSkewBody:
      'بیک اینڈ اپ ڈیٹ کیا گیا تھا، لیکن یہ ڈسک ٹاپ ایپ پیکیج تبدیل نہیں کیا گیا۔ مطابقت کے لیے OpenAmer ڈسک ٹاپ ایپ کو اپ ڈیٹ کریں یا دوبارہ انسٹال کریں (آپ کی AppImage / .deb / .rpm)۔',
    copy: 'کاپی کریں',
    copied: 'کاپی کیا گیا',
    done: 'مکمل',
    applyingBody:
      'OpenAmer اپ ڈیٹر اپنی خود کی ونڈو میں حاصل کرتا ہے اور جب وہ ہو جاتا ہے تو خود بخود OpenAmer دوبارہ کھلتا ہے۔ براہِ کرم اپ ڈیٹ کرنے کے دوران خود OpenAmer دوبارہ نہ کھولیں۔',
    applyingBodyBackend:
      'ریموٹ بیک اینڈ اپ ڈیٹ لاگو کر رہا ہے اور دوبارہ شروع کرے گا۔ جب وہ واپس آئے گا تو OpenAmer خود بخود دوبارہ کنیکٹ ہو جائے گا۔',
    applyingClose: 'یہ ونڈو اپ ڈیٹ چلتے رہنے بند ہو جائے گی، پھر OpenAmer خود بخود دوبارہ کھلے گا۔',
    errorTitle: 'اپ ڈیٹ ختم نہیں ہوئی',
    errorBody: 'کوئی خطر نہیں، کچھ نہیں گھٹا۔ آپ دوبارہ کوشش کر سکتے ہیں۔',
    notNow: 'ابھی نہیں',
    applyStatus: {
      preparing: 'بیک اینڈ اپ ڈیٹ کیا جا رہا ہے…',
      pulling: 'بیک اینڈ اپ ڈیٹ ہو رہا ہے…',
      restarting: 'بیک اینڈ دوبارہ شروع کیا جا رہا ہے اپ ڈیٹ لوڈ کرنے کے لیے…',
      notAvailable: 'اس بیک اینڈ کے لیے اپ ڈیٹ دستیاب نہیں ہے۔',
      failed: 'بیک اینڈ اپ ڈیٹ ناکام ہو گئی۔',
      noReturn: 'بیک اینڈ واپس آن لائن نہیں ہوا۔ اپ ڈیٹ مکمل نہیں ہو سکی — بیک اینڈ ہوسٹ چیک کریں۔'
    },
    appErrors: {
      updateLocked:
        'اپ ڈیٹ منسوخ: دوسری OpenAmer ونڈو یا ترمیم کارکن openamer اس انسٹالیشن کو کھے ہوئے ہے۔ اسے بند کریں اور دوبارہ کوشش کریں۔',
      updateFailed: 'اپ ڈیٹ مکمل نہیں ہوئی۔ کوئی خطر نہیں، کچھ نہیں گھٹا۔ آپ دوبارہ کوشش کر سکتے ہیں۔'
    }
  },
  assistant: {
    tool: {
      failedOne: '1 قدح ناکام',
      statusRunning: 'جاری',
      statusError: 'خرابی',
      statusRecovered: 'بحال',
      statusDone: 'مکمل',
      actions: {
        read: 'پڑھا',
        reading: 'پڑھ رہا ہے',
        opened: 'کھولا',
        opening: 'کھول رہا ہے',
        failedToOpen: 'کھولنے میں ناکام',
        searched: 'تلاش کیا',
        searching: 'تلاش کر رہا ہے',
        ran: 'چلایا',
        running: 'جاری',
        ranCode: 'کوڈ چلایا',
        runningCode: 'اسکرپٹنگ'
      },
      prefixes: {
        browser: 'براؤزر',
        web: 'ویب'
      },
      titles: {
        browser_click: {
          done: 'صفحے کا عنصر کلک کیا',
          pending: 'صفحے کا عنصر کلک کر رہا ہے',
          pendingAction: 'کلک کر رہا ہے'
        },
        browser_fill: {
          done: 'فارم فیلڈ بھری',
          pending: 'فارم فیلڈ بھر رہا ہے',
          pendingAction: 'بھر رہا ہے'
        },
        browser_navigate: {
          done: 'صفحہ کھولا',
          pending: 'صفحہ کھول رہا ہے',
          pendingAction: 'کھول رہا ہے'
        },
        browser_snapshot: {
          done: 'صفحے کا اسنیپ شاٹ لیا',
          pending: 'صفحے کا اسنیپ شاٹ لے رہا ہے',
          pendingAction: 'لے رہا ہے'
        },
        browser_take_screenshot: {
          done: 'اسکرین شاٹ لیا',
          pending: 'اسکرین شاٹ لے رہا ہے',
          pendingAction: 'لے رہا ہے'
        },
        browser_type: {
          done: 'صفحے پر ٹائپ کیا',
          pending: 'صفحے پر ٹائپ کر رہا ہے',
          pendingAction: 'ٹائپ کر رہا ہے'
        },
        clarify: {
          done: 'سوال پوچھا',
          pending: 'سوال پوچھ رہا ہے',
          pendingAction: 'پوچھ رہا ہے'
        },
        cronjob: {
          done: 'کران جاب',
          pending: 'کران وظیفہ شیڈول کرنے',
          pendingAction: 'شیڈول کرنے'
        },
        edit_file: {
          done: 'فائل ترمیم کی گئی',
          pending: 'فائل ترمیم کرنے',
          pendingAction: 'ترمیم کرنے'
        },
        execute_code: {
          done: 'کوڈ چلایا گیا',
          pending: 'سکرپٹنگ',
          pendingAction: 'سکرپٹنگ'
        },
        image_generate: {
          done: 'تصویر پیدا کی گئی',
          pending: 'تصویر پیدا کرنے',
          pendingAction: 'پیدا کرنے'
        },
        list_files: {
          done: 'فائلیں درج کی گئیں',
          pending: 'فائلیں درج کرنے',
          pendingAction: 'درج کرنے'
        },
        patch: {
          done: 'فائل پیچ کی گئی',
          pending: 'فائل پیچ کرنے',
          pendingAction: 'پیچ کرنے'
        },
        read_file: {
          done: 'فائل پڑھی گئی',
          pending: 'فائل پڑھنا',
          pendingAction: 'پڑھنا'
        },
        search_files: {
          done: 'تلاش کردہ فائلیں',
          pending: 'فائلیں تلاش کرنا',
          pendingAction: 'تلاش کرنا'
        },
        session_search_recall: {
          done: 'سیشن تاریخ تلاش کردہ',
          pending: 'سیشن تاریخ تلاش کرنا',
          pendingAction: 'تلاش کرنا'
        },
        terminal: {
          done: 'کمانڈ چلائی',
          pending: 'کمانڈ چل رہی ہے',
          pendingAction: 'چل رہا ہے'
        },
        todo: {
          done: 'تازہ کردہ ٹاسک',
          pending: 'ٹاسک تازہ کرنا',
          pendingAction: 'تازہ کرنا'
        },
        vision_analyze: {
          done: 'تصویر تجزیہ کردہ',
          pending: 'تصویر تجزیہ کرنا',
          pendingAction: 'تجزیہ کرنا'
        },
        web_extract: {
          done: 'ویب پیج پڑھنا',
          pending: 'ویب پیج پڑھ رہا ہے',
          pendingAction: 'پڑھ رہا ہے'
        },
        web_search: {
          done: 'ویب تلاش کیا گیا',
          pending: 'ویب تلاش کیا جا رہا ہے',
          pendingAction: 'تلاش کیا جا رہا ہے'
        },
        write_file: {
          done: 'فائل ترمیم کی گئی',
          pending: 'فائل ترمیم کیا جا رہا ہے',
          pendingAction: 'ترمیم جاری ہے'
        }
      },
      code: 'کوڈ',
      copyCode: 'کوڈ کاپی کریں',
      renderingImage: 'تصویر رینڈر',
      copyOutput: 'آؤٹ پٹ کاپی کریں',
      copyCommand: 'کمانڈ کاپی کریں',
      copyContent: 'محتویات کاپی کریں',
      copyUrl: 'یو آر ایل کاپی کریں',
      copyResults: 'نتائج کاپی کریں',
      copyQuery: 'پوچھ کاپی کریں',
      copyFile: 'فائل کاپی کریں',
      copyPath: 'پتھ کاپی کریں',
      outputAlt: 'ٹول آؤٹ پٹ',
      rawResponse: 'خام جواب',
      copyActivity: 'کاپی کرنے کی سرگرمی',
      recoveredOne: 'ایک ناکام قدم کے بعد دوبارہ حاصل کیا گیا',
      recoveredMany: count => `${count} विफल चरणों के बाद रिकवर हुआ`,
      failedMany: count => `${count} قدم گٔے ناکام`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `चल रहा है ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `चल रहा है ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'سیشن لوڈ ہو رہا ہے',
      showEarlier: 'پہلے پیغامات دکھائیں',
      loadingResponse: 'OpenAmer جواب لوڈ کریک',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'سوچن',
      today: time => `आज, ${time}`,
      yesterday: time => `कल, ${time}`,
      copy: 'کاپی',
      refresh: 'دوبارہ لوڈ کریک',
      moreActions: 'زیادہ اعمال',
      branchNewChat: 'نئی چیٹ میں شاخ',
      dismissError: 'خطا ڈسمن کریک',
      readAloudFailed: 'آواز پڑھنے میں ناکامی',
      preparingAudio: 'آڈیو تیار کریک...',
      stopReading: 'پڑھنا بند کریک',
      readAloud: 'آواز پڑھ کریک',
      editMessage: 'پیغام ترمیم کریک',
      expandMessage: 'پیغام بڑھائیں',
      scrollToBottom: 'نیچے اسکرول کریک',
      stop: 'روکیں',
      restorePrevious: 'پچھلا چیک پوائنٹ بحالت لاریں',
      restoreCheckpoint: 'چیک پوائنٹ بحالت لاریں',
      restoreFromHere: 'چیک پوائنٹ بحالت لاریں — اس پروپٹ سے دوبارہ چلائیں',
      restoreTitle: 'اس چیک پوائنٹ تک بحالت لاریں؟',
      restoreBody: 'اس پروپٹ کے بعد تمام چیزیں گفتگو سے ہٹائی جاتی ہیں، اور پروپٹ اس سے دوبارہ چلتا ہے۔',
      restoreConfirm: 'بازیابی اور دوبارہ چلائیں',
      restoreNext: 'اگلے پوائنٹ کو بازیابی کریں',
      goForward: 'آگے بڑھیں',
      sendEdited: 'تبدیل شدہ پیغام بھیجیں',
      attachingFile: 'پیوست کریں…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer گیٹ وی کانیکشن نہیں',
      sendFailed: 'تسلیمی جواب نہیں بھیجا جا سکا',
      run: 'چلائیں',
      command: 'کمانڈ',
      moreOptions: 'تسلیمی کے بیشتر انتخابات',
      allowSession: 'اس سیشن کی اجازت دیں',
      alwaysAllowMenu: 'ہمیشہ اجازت دیں…',
      jumpToApproval: 'تسلیمی کی ضرورت ہے',
      reject: 'ریجیکٹ',
      alwaysTitle: 'کیا ہمیشہ اس کمانڈ کی اجازت دیں؟',
      alwaysDescription: pattern =>
        `यह आपकी स्थायी अनुमति सूची (~/.openamer/config.yaml) में “${pattern}” पैटर्न जोड़ता है। OpenAmer इस सत्र या भविष्य के किसी भी सत्र में इस तरह के कमांड के लिए दोबारा नहीं पूछेगा।`,
      alwaysAllow: 'ہمیشہ اجازت'
    },
    clarify: {
      notReady: 'وضاحت کا درخواست تیار نہیں ہے',
      gatewayDisconnected: 'OpenAmer گیٹ وی کانیکشن نہیں',
      sendFailed: 'وضاحت جواب نہیں بھیجا جا سکا',
      loadingQuestion: 'سوال لوڈ ہو رہا ہے…',
      other: 'دیگر (اپن جواب ٹائپ کریں)',
      placeholder: 'اپن جواب ٹائپ کریں…',
      skip: 'چھوڑ دیں',
      skipped: 'چھوڑ دیا گیا',
      continueLabel: 'جاری رکھیں',
      lateAnswer: (question, choice) => `Re: "${question}" — मेरा उत्तर: ${choice}`,
      lateAnswerTip: 'اس جواب کو ایک پیغام کے طور پر تیار کریں',
      lateAnswerHint:
        'یہ پوچھ اب انتظار نہیں کرے گا۔ اس کے لیے ایک آپشن کا انتخاب کریں تاکہ اسے ایک پیغام کے طور پر تیار کیا جائے۔'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `सॉफ्टवेयर रेंडरिंग सक्रिय है — रिमोट डिस्प्ले का पता चला (${reason})। झिलमिलाहट रोकने के लिए GPU त्वरण अक्षम है।`
  },
  language: {
    label: 'زبان',
    description: 'ڈیسک ٹاپ انٹرفیس کے لیے زبان کا انتخاب کریں.',
    saving: 'زبان کو سیو کیا جا رہا ہے…',
    saveError: 'زبان کا اپ ڈیٹ ناکام ہو گیا',
    switchTo: 'زبان تبدیل کریں',
    searchPlaceholder: 'زبانوں کی تلاش…',
    noResults: 'کوئی زبان نہیں ملی'
  },
  install: {
    stageStates: {
      pending: 'زیر جاری',
      running: 'انسٹال کیا جا رہا ہے',
      succeeded: 'مکمل',
      skipped: 'چھوڑ دیا گیا',
      failed: 'ناکام'
    },
    oneTimeTitle: 'OpenAmer کو ایک باری انسٹال کی ضرورت ہے',
    unsupportedDesc: platform =>
      `${platform} پیٹھ چھُ نہٕ ؤنکین گۄڈنِکہِ بار چلاونہٕ وِزِ پٲنٕی اِنسٹال کرُن دستیاب۔ ٹرمِنل کھولو تہٕ بۆنہٕ کمانڈ چلاو، پتہٕ چلاو یہِ ایپ دوبارٕ۔ اَمہِ پتہٕ چلاونہٕ وِزِ ییہِ یہِ مرحلہٕ تراونہٕ۔`,
    installCommand: 'انسٹال کا حکم',
    copyCommand: 'کاپی کا حکم',
    viewDocs: 'انسٹال کے دستاویزات دیکھیں',
    installTo: 'انسٹال ہوگا',
    retryAfterRun: 'چلایا گیا -- دوبارہ کوشش کریں',
    setupChoiceTitle: 'OpenAmer Desktop کا سیٹ اپ کریں',
    setupChoiceDesc:
      'اس ایپ کو ایک OpenAmer گیٹ وی پر کنیکٹ کریں جو آپ پہلے چلا رہے ہیں، یا اس کمپیوٹر پر OpenAmer لوکلی انسٹال کریں۔',
    connectExistingTitle: 'موجودہ OpenAmer سے کنیکٹ کریں',
    connectExistingShort: 'م موجودہ کو کنیکٹ کریں',
    connectExistingDesc:
      'ایک ریموٹ بیک اینڈ کا استعمال کریں جس میں سیشن ٹوکن یا براؤزر سائن ان ہو، لوکل انسٹال شروع نہیں ہوگا۔',
    installLocalTitle: 'OpenAmer لوکلی انسٹال کریں',
    installLocalDesc: 'OpenAmer ڈاؤنلوڈ کریں، اس کا Python ماحول بنائیں اور اس کمپیوٹر پر بیک اینڈ چلائیں۔',
    localStartUnavailable: 'لوکل انسٹال شروع نہیں ہو سکی۔ OpenAmer Desktop دوبارہ چلائیں اور دوبارہ کوشش کریں۔',
    remoteSetupTitle: 'موجودہ OpenAmer سے کنیکٹ کریں',
    remoteSetupDesc:
      'اپنی گیٹ وی پی آئی درج کریں۔ OpenAmer Desktop یہ پتہ لگائے گا کہ کیا اس کو ٹوکن یا براؤزر سائن ان کی ضرورت ہے۔',
    remoteUrlTitle: 'گیٹ وی پی آئی',
    remoteUrlDesc: 'OpenAmer گیٹ وی پی کی بنیادی URL کا استعمال کریں، جب ریموٹ ہو تو https:// شامل رکھیں۔',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'گیٹ وی پی ایتھینکیشن کا پتہ لگایا جا رہا ہے...',
    probeError: 'اس OpenAmer گیٹ وی پی تک پہنچ نہیں سکے۔',
    identityProvider: 'آپ کی شناخت کا فراہم کننده',
    authTitle: 'ایتھینکیشن',
    authNeedsOauth: provider => `یہِ گیٹ وے آزماونہٕ برونٛہہ ${provider} سۭتۍ سائن اِن کٔریو۔`,
    authSignedIn: 'براؤزر سائن ان مکمل ہو گیا۔',
    connected: 'کنیکٹڈ',
    signIn: 'لاگ ان کریں',
    signInWith: provider => `${provider} سۭتۍ سائن اِن کٔریو`,
    enterUrlFirst: 'پہلے ایک گیٹ وی URL درج کریں۔',
    signInIncomplete: 'سائن ان کی کھڑی تصدیق ہونے سے پہلے بند ہو گئی۔',
    tokenTitle: 'سیشن ٹوکن',
    tokenDesc: 'ریموٹ گیٹ وی کی `.env` فائل سے سیشن ٹوکن پیسٹ کریں۔',
    pasteSessionToken: 'سیشن ٹوکن پیسٹ کریں',
    incompleteSignInTest: 'اس `OAuth` والے گیٹ وی کو ٹیسٹ کرنے سے پہلہ سائن ان کریں۔',
    incompleteTokenTest: 'اس گیٹ وی کو ٹیسٹ کرنے سے پہلے ایک سیشن ٹوکن درج کریں۔',
    testConnection: 'کنکشن ٹیسٹ کریں',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} سۭتۍ رٲبطہٕ آو قائم کرنہٕ۔`,
    applyRemote: 'اپلائی کریں اور دوبارہ کنکٹ کریں',
    backToSetup: 'پیچھے',
    failedTitle: 'انسٹالیشن ناکام ہو گئی',
    settingUpTitle: '`OpenAmer` ایجینٹ سیٹ اپ کیا جا رہا ہے',
    finishingTitle: 'ختم کیا جا رہا ہے',
    failedDesc:
      'انسٹال کے مراحل میں سے ایک ناکام ہو گئی۔ ونڈوز پر، یہ اس وقت ہو سکتا ہے جب کوئی اور `OpenAmer CLI` یا ڈیسک ٹاپ نمونہ چل رہا ہو۔ چل رہے `OpenAmer` نمونوں کو روکیں، پھر دوبارہ کوشش کریں۔ نیچے دیے گئے تفصیلات یا `desktop log` میں مکمل ٹرانسکرپٹ کے لیے دیکھیں۔',
    activeDesc:
      'یہ ایک باری کا سیٹ اپ ہے۔ `OpenAmer` انسٹالر وابستگیاں ڈاؤنلوڈ کر رہا ہے اور آپ کی مشین کو کنفیگر کر رہا ہے۔ بعد کے لانچ اس مرحلے کو چک کریں گے۔',
    progress: (completed, total) => `${completed} منز ${total} قدم مکمل`,
    currentStage: stage => ` -- وۄنۍ: ${stage}`,
    fetchingManifest: 'انسٹالر مینیفیسٹ فیچ کیا جا رہا ہے...',
    error: 'ایر',
    hideOutput: 'انسٹالر آؤٹ پٹ چھپائیں',
    showOutput: 'انسٹالر آؤٹ پٹ دکھائیں',
    lines: count => `${count} سَطر${count === 1 ? '' : 's'}`,
    noOutput: 'کوئی خروجی نہیں',
    cancelling: 'منسوخ کیا جا رہا ہے...',
    cancelInstall: 'انسٹالیشن منسوخ کریں',
    transcriptSaved: 'مکمل ٹرانسکرپٹ سیو کیا گیا ہے',
    copiedOutput: 'کاپی کیا گیا!',
    copyOutput: 'خروجی کاپی کریں',
    reloadRetry: 'دوبارہ لوڈ کریں اور کوشش کریں'
  },
  onboarding: {
    headerTitle: 'OpenAmer ایجنٹ کے ساتھ آپ کو تیار کریں',
    headerDesc: 'ایک مدل فراہم کنندہ جوڑیں تاکہ چیٹ شروع ہو۔ زیادہ تر آپشنز ایک کلک لیتے ہیں۔',
    preparingInstall: 'OpenAmer انسٹالیشن ختم کر رہا ہے۔ پہلی بار چلانے میں یہ عام طور پر ایک منٹ سے کم وقت لیتا ہے۔',
    starting: 'OpenAmer شروع کیا جا رہا ہے…',
    lookingUpProviders: 'فراہم کنندگان تلاش کیے جا رہے ہیں…',
    collapse: 'لپٹا دیں',
    otherProviders: 'دیگر فراہم کنندگان',
    haveApiKey: 'میرے پاس ایک ای پی آئی کی ہے',
    chooseLater: 'میں بعد میں فراہم کنندہ کا انتخاب کروں گا',
    recommended: 'سفارش کیا گیا',
    connected: 'جڑا ہوا',
    featuredPitch: 'ایک سبسکرپشن، 300+ فرنٹیر مڈلز — OpenAmer چلانے کا سفارشی طریقہ',
    fireworksPitch: 'بریک میٹل ای پی آئی — فائر ورکس میں میزبانی کرنے والے فرنٹیر مڈلز',
    openRouterPitch: 'ایک کی، سوں ماڈلز — ایک اچھا ڈی فولٹ',
    apiKeyOptions: {
      fireworks: {
        short: 'ڈایریکٹ ماڈل ای پی آئی',
        description: 'فائر ورکس ای آئی ماڈلز تک ڈایریکٹ رسائی'
      },
      openrouter: {
        short: 'ایک کی، بہت سے ماڈلز',
        description: 'ایک کی پس منظر میں سوں ماڈلز، نئی انسٹالیشنز کے لیے اچھا ڈی فولٹ'
      },
      openai: {
        short: 'جی پی ٹی کلاس ماڈلز',
        description: 'اوپن ای آئی ماڈلز تک ڈایریکٹ رسائی'
      },
      gemini: {
        short: 'جیمنی ماڈلز',
        description: 'گوگل جیمنی ماڈلز تک ڈایریکٹ رسائی'
      },
      xai: {
        short: 'گروک ماڈلز',
        description: 'ایکس آئی گروک ماڈلز تک ڈایریکٹ رسائی'
      },
      local: {
        short: 'خود میزبانی',
        description:
          'OpenAmer کو مقامی یا خود میزبانی شدہ OpenAI سازگر endpoint (vLLM, llama.cpp, Ollama, etc) پر اشارہ کریں'
      }
    },
    backToSignIn: 'واپس لاگ ان کریں',
    getKey: 'ایک کی حاصل کریں',
    replaceCurrent: 'موجودہ قیمت بدلیں',
    pasteApiKey: 'ای پی آئی کی چسبائیں',
    localApiKeyPlaceholder: 'ای پی آئی کی (اختیاری — صرف اگر آپ کا ایڈ پوائنٹ اس کی ضرورت کرے)',
    couldNotSave: 'کریڈینشل نہیں بچا سکے',
    connecting: 'کنیکٹ ہو رہا ہے',
    update: 'اپ ڈیٹ',
    flowSubtitles: {
      pkce: 'آپ کے براؤزر میں سائن ان کرنے کا راستہ کھلتا ہے، پھر یہاں جاری رکھتا ہے',
      device_code: 'آپ کے براؤزر میں تصدیقی صفحہ کھلتا ہے — OpenAmer خود بخود جڑتا ہے',
      external: 'ٹرمینل میں ایک بار سائن ان کریں، پھر چیٹ کرنے واپس آ جائیں'
    },
    startingSignIn: provider => `${provider} خٲطرٕ سائن اِن شروع کران...`,
    verifyingCode: provider => `${provider} سۭتۍ تُہُنٛد کوڈ تصدیٖق کران...`,
    connectedProvider: provider => `${provider} سۭتۍ رٲبطہٕ قائم`,
    connectedPicking: provider => `${provider} سۭتۍ رٲبطہٕ قائم۔ طے شُدٕ ماڈل ژاران...`,
    signInFailed: 'سائن ان ناکام ہوگیا۔ دوبارہ کوشش کریں۔',
    pickDifferentProvider: 'ایک مختلف فراہم کننده کا انتخاب کریں',
    signInWith: provider => `${provider} سۭتۍ سائن اِن کٔریو`,
    openedBrowser: provider => `اَسۍ کھول ${provider} تُہنٛدِس براؤزرس مَنٛز۔`,
    authorizeThere: 'وہاں OpenAmer کو اجازت دیں۔',
    copyAuthCode: 'توسیع کوڈ کاپی کریں اور نیچے چپکائیں۔',
    pasteAuthCode: 'توسیع کوڈ چپکائیں',
    reopenAuthPage: 'توسیع کا صفحہ دوبارہ کھولیں',
    autoBrowser: provider =>
      `اَسہٕ کھول ${provider} تُہندِس براؤزرس منز۔ تَتھ منز دِیو OpenAmer اِجازَت تہٕ تُہۍ جُڑِو پانے — کینہہ نقل یا پیسٹ کرُن چھُ نہٕ۔`,
    reopenSignInPage: 'سائن ان کا صفحہ دوبارہ کھولیں',
    waitingAuthorize: 'آپ کی اجازت کا انتظار کیا ج رہا ہے...',
    externalPending: provider =>
      `${provider} چھُ پَننِس CLI ذٔریعہ سائن اِن کران۔ ٹرمینلس منز چَلٲیو یہِ کمانڈ، پتہٕ یِیو واپس تہٕ ژٲرِیو «مےٚ چھُ سائن اِن کوٚرمُت»:`,
    signedIn: 'میں سائن ان کر چکا ہوں',
    deviceCodeOpened: provider => `اَسہٕ کھول ${provider} تُہندِس براؤزرس منز۔ تَتھ منز کَرِیو یہِ کوڈ دٲخِل:`,
    reopenVerification: 'تصدیقی صفحہ دوبارہ کھولیں',
    copy: 'کاپی',
    defaultModel: 'ڈی فیلٹ ماڈل',
    freeTier: 'مفت سطح',
    pro: 'پرو',
    free: 'مفت',
    price: (input, output) => `فی مِلین ٹوکن ${input} اِن پُٹ / ${output} آؤٹ پُٹ`,
    change: 'تبدیل کریں',
    startChatting: 'شروع',
    docs: provider => `${provider} دستاویز`
  },
  modelPicker: {
    title: 'ماڈل تبدیل کرو',
    current: 'موجودہ:',
    unknown: '(ناپت)',
    search: 'پرووائیڈر اور ماڈلز کو فلٹر کرو...',
    noModels: 'کوئی ماڈل نہیں ملا۔',
    addProvider: 'پرووائیڈر ایڈ کرو',
    loadFailed: 'ماڈلز لوڈ نہیں کیے جا سکے',
    noAuthenticatedProviders: 'کوئی تصدیق شدہ پرووائیڈر نہیں۔',
    pro: 'پرو',
    proNeedsSubscription: 'پرو ماڈلز کو ایک ایڈ شدہ OpenAmer سبسکرپشن کی ضرورت ہے۔',
    free: 'مفت',
    freeTier: 'مفت سطح',
    priceTitle: 'ایمپٹ / آؤٹپٹ قیمت فی ملین ٹوکن',
    wasPrice: 'تھا'
  },
  modelVisibility: {
    title: 'ماڈلز',
    search: 'ماڈلز تلاش کرو',
    noAuthenticatedProviders: 'کوئی تصدیق شدہ پرووائیڈر نہیں۔',
    addProvider: 'پرووائیڈر ایڈ کرو...'
  },
  shell: {
    windowControls: 'ونڈ کنٹرولز',
    paneControls: 'پین کنٹرولز',
    appControls: 'ایپ کنٹرولز',
    modelMenu: {
      search: 'ماڈلز تلاش کریں',
      noModels: 'کوئی ماڈل نہیں ملے',
      editModels: 'ماڈلز ترمیم کریں…',
      refreshModels: 'ماڈلز تازہ کریں',
      fast: 'تیز'
    },
    modelOptions: {
      noOptions: 'اس ماڈل کے لیے کوئی آپشنز نہیں',
      options: 'آپشنز',
      thinking: 'فکر',
      fast: 'تیز',
      effort: 'کوشش',
      minimal: 'مینیمل',
      low: 'کم',
      medium: 'درمیانہ',
      high: 'زیادہ',
      xhigh: 'ایکسٹرا زیادہ',
      max: 'زیادہ سے زیادہ',
      ultra: 'ولٹرا',
      updateFailed: 'ماڈل آپشن اپ ڈیٹ ناکام ہوگیا',
      fastFailed: 'تیز ہے ڈیٹا اپ ڈیٹ ناکام ہوگیا'
    },
    gatewayMenu: {
      gateway: 'گیٹ وی',
      connected: 'جڑا ہوا',
      connecting: 'کنیکٹ ہو رہا ہے',
      offline: 'آف لائن',
      inferenceReady: 'انفیئرنس تیار',
      inferenceNotReady: 'انفیئرنس تیار نہیں',
      checkingInference: 'انفیئرنس چیک کر رہا ہے',
      disconnected: 'غیر جڑا',
      openSystem: 'سیسٹم پینل کھولیں',
      connection: label => `رٲبطہٕ: ${label}`,
      recentActivity: 'حالیہ سرگرمی',
      viewAllLogs: 'تمام لگس دیکھیں →',
      messagingPlatforms: 'میسجنگ پلیٹ فارمز'
    },
    approvalMode: {
      title: 'اپرووال مود',
      ariaLabel: mode => `منظوٗری ہُند موڈ: ${mode}`,
      manual: 'مینوئل',
      manualDescription: 'اپرووال درکار ہونے والے ایکشنز سے پہلے پوچھیں',
      smart: 'سمارٹ',
      smartDescription: 'خود بخود ایکشنز کا جائزہ لیں اور ضرورت پر پوچھیں',
      off: 'آف',
      offDescription: 'اپرووال پروموٹس کے بغیر چلائیں'
    },
    statusbar: {
      unknown: 'ناشناختہ',
      restart: 'ری اسٹارٹ',
      update: 'اپ ڈیٹ',
      updateInProgress: 'اپ ڈیٹ جاری ہے',
      commitsBehind: (count, branch) => `${count} کامٹ${count === 1 ? '' : 's'} پتہٕ ${branch}`,
      desktopVersion: version => `OpenAmer ڈیسک ٹاپ نُسخہٕ ${version}`,
      backendVersion: version => `بیک اَینڈ نُسخہٕ ${version}`,
      clientLabel: version => `کلاینٹ نُسخہٕ ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `دورٕک: ${host}`,
      connectionCloud: host => `کلاوٕڈ: ${host}`,
      connectionCloudTooltip: host => `${host} پیٹھ OpenAmer کلاوٕڈس سٕتۍ جوڑٕتھ · انتظام کرنہٕ خٲطرٕ کلِک کٔریو`,
      connectionSshTooltip: host => `SSH ذریعہٕ ${host} سٕتۍ جوڑٕتھ · انتظام کرنہٕ خٲطرٕ کلِک کٔریو`,
      connectionRemoteTooltip: host => `دورٕک بیک اینڈ ${host} سٕتۍ جوڑٕتھ · انتظام کرنہٕ خٲطرٕ کلِک کٔریو`,
      backendLabel: version => `بیک اینڈ ؤرژَن ${version}`,
      commit: sha => `کَمِٹ ${sha}`,
      branch: branch => `شاخ ${branch}`,
      closeCommandCenter: 'کمانڈ سینٹر بند کریں',
      openCommandCenter: 'کمانڈ سینٹر کھولیں',
      showTerminal: 'ٹرمینل دکھائیں',
      hideTerminal: 'ٹرمینل چھپائیں',
      gateway: 'گیٹ وی',
      gatewayReady: 'تیار',
      gatewayNeedsSetup: 'سیٹ اپ کی ضرورت ہے',
      gatewayChecking: 'چیک کیا جا رہا ہے',
      gatewayConnecting: 'کنیکٹ ہو رہا ہے',
      gatewayOffline: 'آف لائن',
      gatewayRestarting: 'ری اسٹارٹ ہو رہا ہے…',
      gatewayTitle: 'OpenAmer انفیئرنس گیٹ وی کی حالت',
      agents: 'ایجنٹس',
      closeAgents: 'ایجنٹس بند کریں',
      openAgents: 'ایجنٹس کھولیں',
      subagents: count => `${count} ذیلی ایجَنٹ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ناکام`,
      running: count => `${count} چلان`,
      cron: 'کرون',
      openCron: 'کرون جابز کھولیں',
      webhooks: 'ویب ہکس',
      openWebhooks: 'ویب ہکس کھولیں',
      starmap: 'میٹیری گراف',
      openStarmap: 'میٹیری گراف کھولیں',
      turnRunning: 'چل رہا ہے',
      currentTurnElapsed: 'موجودہ ٹرن گزر چکا ہے',
      contextUsage: 'کانٹیکس استعمال',
      contextUsagePanel: {
        categories: {
          conversation: 'گفتگو',
          mcp: 'MCP',
          memory: 'میٹیری',
          rules: 'قاعدے',
          skills: 'مهارتیں',
          subagent_definitions: 'ذیلی ایجنٹ تعریفیں',
          system_prompt: 'سیسٹم پراپٹ',
          tool_definitions: 'ٹول تعریفیں'
        },
        empty: 'کانٹیکس ڈیٹا نہیں',
        loading: 'لوڈ کیا جا رہا ہے…',
        percentFull: percent => `${percent}% بٔرِتھ`,
        title: 'کانٹیکس استعمال',
        tokenSummary: (used, max) => `${used} / ${max} ٹوکن`
      },
      openContextUsage: 'کانٹیکس استعمال کا تجزیہ کھولیں',
      session: 'سیشن',
      runtimeSessionElapsed: 'runtime سیشن گزر چکا ہے',
      yoloOn:
        'یولو فعال ہے — خطرناک حکماں کا خودکار منظوری۔ کلک کریں تاکہ بند کریں۔ Shift+click سے اس کا عالمی تبدیل کریں۔',
      yoloOff:
        'یولو غیر فعال ہے — خطرناک حکماں کا خودکار منظوری کے لیے کلک کریں۔ Shift+click سے اس کا عالمی تبدیل کریں۔',
      modelNone: 'کوئی نہیں',
      noModel: 'کوئی ماڈل نہیں',
      switchModel: 'ماڈل تبدیل کریں',
      openModelPicker: 'ماڈل پکر کھولیں',
      modelPinned: 'آپ نے پن کیا ہے؛ نئے چیٹ اس کو سیٹنگز کے بدلے میں استعمال کرتے ہیں',
      modelTitle: (provider, model) => `ماڈل · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'دایاں سائڈ بار',
    panelsAria: 'دایاں سائڈ بار پینلز',
    files: 'فائل سسٹم',
    terminal: 'ٹرمینل',
    noFolderSelected: 'کوئی فولڈر نہیں منٹ کیا گیا',
    changeCwdTitle: 'کام کا ڈائریکٹری تبدیل کریں',
    remotePickerTitle: 'ریموٹ فولڈر کا انتخاب کریں',
    remotePickerDescription: 'کنیکٹڈ بیک اینڈ پر فولڈرز براؤز کریں۔',
    remotePickerSelect: 'فولڈر کا انتخاب کریں',
    folderTip: cwd => `${cwd} — فولڈر بدلاونہٕ خٲطرٕ کٔرِو کلک`,
    openFolder: 'فولڈر کھولیں',
    refreshTree: 'ٹری تازہ کریں',
    collapseAll: 'تمام فولڈر ہائیڈ کریں',
    previewUnavailable: 'پریویو دستیاب نہیں',
    couldNotPreview: path => `${path} ہُند پیش نظارٕ ہیوک نہٕ ہٲوِتھ`,
    noProjectTitle: 'کوئی پروجیکٹ نہیں',
    noProjectBody: 'ایک پروجیکٹ کھولیں تاکہ آپ اس کی فائلیں براؤز کر سکیں اور تبدیلیاں دیکھ سکیں۔',
    noProjectOpen: 'کوئی پروجیکٹ کھولا نہیں ہے',
    noDiffs: 'کوئی فرق نہیں',
    unreadableTitle: 'پڑھا نہ جا سکتا',
    unreadableBody: error => `یہِ فولڈر ہیوک نہٕ پٔرِتھ (${error})۔`,
    emptyTitle: 'خالی',
    emptyBody: 'یہ فولڈر خالی ہے۔',
    treeErrorTitle: 'درخت میں غلطی',
    treeErrorBody: 'فائل درخت کو اس فولڈر کو رینڈرنگ کرنے میں غلطی ہوئی۔',
    tryAgain: 'دوبارہ کوشش کریں',
    loadingTree: 'فائل درخت لوڈ ہو رہا ہے',
    loadingFiles: 'فائلیں لوڈ ہو رہی ہیں',
    terminalHide: 'ٹرمینل چھپائیں',
    terminalsAria: 'ٹرمینلز',
    terminalNew: 'نیا ٹرمینل',
    terminalCloseOthers: 'دوسرے بند کریں',
    terminalCloseAll: 'سب بند کریں',
    addToChat: 'چیٹ میں شامل کریں'
  },
  preview: {
    tab: 'پیش منظر',
    closeTab: label => `${label} کٔرِو بند`,
    closeOthers: 'دوسرے بند کریں',
    closeToRight: 'بند کریں سیدھا سیاہ',
    closeAll: 'تمام بند کریں',
    closePane: 'پریویو پین بند کریں',
    loading: 'پریویو لوڈ ہو رہا ہے',
    unavailable: 'پریویو دستیاب نہیں',
    opening: 'کھول رہا ہے...',
    hide: 'پوشیدہ کریں',
    openPreview: 'پریویو کھولیں',
    openInBrowser: 'براؤزر میں کھولیں',
    linkHint: '⌘/Ctrl-click پریویو پین کے لیے',
    sourceLineTitle: 'کلک کریں کے انتخاب کے لیے · shift-click کے وسعت کے لیے · کمپوزر کے لیے ڈریگ کریں',
    source: 'آرچ',
    renderedPreview: 'پریویو',
    diff: 'تفاوت',
    unknownSize: 'ناجات سائز',
    binaryTitle: 'یہ ایک بائٹری فائل لگتا ہے',
    binaryBody: label => `${label} ہُند پیش نظارٕ ہیکہِ اَپٹھ متن ہٲوِتھ۔`,
    largeTitle: 'یہ فائل بڑی ہے',
    largeBody: (label, size) => `${label} چھُ ${size}۔ OpenAmer ہاوِ صرف گۄڈنِکۍ 512 کلو بایٹ۔`,
    previewAnyway: 'پریویو کریں بھی',
    truncated: 'پہلے 512 KB دکھا رہا ہے',
    noInlineTitle: 'کوئی ان لائن پریویو نہیں',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ہیکِ اَز تہِ سیاق و سباق طور جوڑِتھ۔`,
    edit: 'سنوار',
    editing: 'سنوارا',
    unsavedChanges: 'غیر محفوظ تبدیلیاں',
    saveFailed: message => `सहेज नहीं सका: ${message}`,
    diskChangedTitle: 'فائل ڈسک پر بدل گئی ہے',
    diskChangedBody:
      'یہ فائل آپ نے کھولا تھا اس کے بعد بدل گئی ہے۔ اپنی نسخے سے اس پر لکھ دیں یا اپنے سنوار حذف کر کے دوبارہ لوڈ کریں؟',
    overwrite: 'اپر لکھ دیں',
    discardReload: 'حذف کریں اور دوبارہ لوڈ کریں',
    console: {
      deselect: 'آئٹم کا انتخاب ختم کریں',
      select: 'آئٹم کا انتخاب کریں',
      copyFailed: 'کانسول آؤٹ پٹ کاپ نہیں کی جا سکی',
      copyEntry: 'اس آئٹم کو کاپ کریں',
      sendEntry: 'اس آئٹم کو چیٹ بھیجیں',
      messages: count => `${count} کَنسول پیغام`,
      resize: 'پیویو کانسول کا سizersize کریں',
      title: 'پیویو کانسول',
      selected: count => `${count} ژارنہٕ آمُت`,
      sendToChat: 'چیٹ بھیجیں',
      copySelected: 'کلپ بورڈ پر کاپ کریں',
      copyAll: 'تمام کو کلپ بورڈ پر کاپ کریں',
      copy: 'کاپ کریں',
      clear: 'صاف کریں',
      empty: 'ابھی کوئی کانسول پیغام نہیں ہے۔',
      promptHeader: 'پریویو کانسول:',
      sentTitle: 'چیٹ میں بھیجا گیا',
      sentMessage: count => `${count} لاگ اندراج${count === 1 ? 'y' : 'ies'} آو کمپوزرس منز رلاونہٕ`
    },
    web: {
      appFailedToBoot: 'پریویو ایپلیکیشن شروع کرنے میں ناکام ہوگئی',
      serverNotFound: 'سرور نہ ملا',
      failedToLoad: 'پریویو لود کرنے میں ناکام ہوگئی',
      tryAgain: 'دوبارہ کوشش کریں',
      restarting: 'OpenAmer دوبارہ شروع ہو رہا ہے...',
      askRestart: 'OpenAmer کو سرور دوبارہ شروع کرنے کو کہیں',
      lookingRestart: taskId => `OpenAmer रीस्टार्ट करने के लिए प्रीव्यू सर्वर खोज रहा है (${taskId})`,
      restartingTitle: 'پریویو سرور دوبارہ شروع کیا جا رہا ہے',
      restartingMessage: 'OpenAmer پس منظر میں کام کر رہا ہے۔ پیش رفت کے لیے پریویو کانسول دیکھیں۔',
      startRestartFailed: message => `सर्वर रीस्टार्ट शुरू नहीं हो सका: ${message}`,
      restartFailed: 'سرور دوبارہ شروع کرنے میں ناکامی ہوئی',
      hideConsole: 'پریویو کانسول چھپائیں',
      showConsole: 'پریویو کانسول دکھائیں',
      hideDevTools: 'پریویو ڈیو ٹولز چھپائیں',
      openDevTools: 'پریویو ڈیو ٹولز کھولیں',
      finishedRestarting: message => `OpenAmer ने प्रीव्यू सर्वर रीस्टार्ट कर लिया है${message ? `: ${message}` : ''}`,
      failedRestarting: message => `सर्वर रीस्टार्ट विफल रहा: ${message}`,
      unknownError: 'ناکانہ غلطی',
      restartedTitle: 'پریویو سرور دوبارہ شروع کیا گیا',
      reloadingNow: 'پریویو اب دوبارہ لود کیا جا رہا ہے۔',
      restartFailedTitle: 'پریویو دوبارہ شروع کرنے میں ناکامی ہوئی',
      restartFailedMessage: 'OpenAmer سرور دوبارہ شروع کرنے میں ناکام ہوگیا۔',
      stillWorking:
        'OpenAmer تھمھلی کام کر رہا ہے، لیکن دوبارہ شروع کرنے کا نتیجہ ابھی تک نہیں آیا ہے۔ سرور کا حکم شاید سامنے چل رہا ہے۔',
      workspaceReloading: 'ورک اسپیس بدل گیا ہے، پریویو دوبارہ لوڈ کیا جا رہا ہے۔',
      fileChanged: url => `फ़ाइल बदल गई, प्रीव्यू रीलोड हो रहा है: ${url}`,
      filesChanged: (count, url) => `فایلَس منز ${count} تبدیلی، پیش منظر چھُ دوبار لوڈ گژھان: ${url}`,
      watchFailed: message => `प्रीव्यू फ़ाइल को वॉच नहीं किया जा सका: ${message}`,
      moduleMimeDescription:
        'ماڈیول اسکرپٹ غلط MIME ٹائپ سے سرو کیے جے رہے ہیں۔ یہ عام طور پر یہ مطلب ہے کہ ایک سٹیٹک فائل سرور وائٹ/ری ایکٹ ایپلیکیشن کو پروجیکٹ ڈیو سرور کی بجای سرو کر رہا ہے۔',
      loadFailedConsole: (code, message) => `लोड विफल${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'پریویو صفحہ تک پہنچ نہیں سکے۔',
      openTarget: url => `खोलें ${url}`,
      fallbackTitle: 'پریویو'
    }
  },
  zones: {
    showHeader: 'ہیڈر دکھائیں',
    hideHeader: 'ہیڈر چھپائیں',
    minimize: 'کم کریں',
    restore: 'بہالیں',
    closeRunningTitle: 'چل رہا ٹب بند کریں؟',
    closeRunningBody:
      'یہ چیٹ ابھی بھی کام کر رہی ہے (یا آپ کے ان پٹ کا انتظار کر رہی ہے)۔ ٹب بند کرنے سے اس چھپ جاتی ہے۔ سیشن اپنی ترقی برکھ رکھتا ہے اور سائڈ بار سے دوبارہ کھلایا جا سکتا ہے۔',
    closeRunningConfirm: 'ٹب بند کریں',
    closeOthers: 'دیگر بند کریں',
    closeToRight: 'دائیں طرف بند کریں',
    closeAll: 'تمام بند کریں',
    newSessionTab: 'نیا سیشن ٹب',
    split: dir => `विभाजित करें ${dir}`,
    move: dir => `हटाएं ${dir}`,
    dirUp: 'اوپر',
    dirDown: 'نیچے',
    dirLeft: 'بائیں',
    dirRight: 'دائیں',
    pluginDisabled: pluginId => `प्लगइन "${pluginId}" अक्षम है`,
    pluginDisabledBody: 'سیٹنگز → پلگ انز میں اسے دوبارہ فعال کریں تاکہ پین واپس آ جائے۔',
    missingPane: paneId => `पैन गायब है: ${paneId}`,
    editTitle: 'لیاؤٹس',
    editHint: 'کسی لیاؤٹ کا انتخاب کریں، یا زونز کے درمیان پین کھینچیں۔ رائٹ کلک کریں تاکہ زون تقسیم ہو جائے۔',
    reset: 'ری سیٹ',
    templates: 'ٹمپلیٹس',
    custom: 'کسٹم',
    newGridLayout: 'نیا گریڈ لیاؤٹ',
    saveCurrentAs: 'موجودہ ترتیب کو ٹمپلیٹ کے طور پر سیو کریں',
    nameLayoutPlaceholder: 'اس لیاؤٹ کا نام دیں…',
    deletePreset: name => `मिटाएं ${name}`,
    zoneEditorTitle: 'زون ایڈیٹر',
    editorHintPre: 'کلک کریں تاکہ تقسیم ہو ·',
    editorHintPost: 'لائن کو پھلیپ کرتا ہے · زونز کے درمیان کھینچیں تاکہ مل جائیں · مشترک ایج کو بڑھانے کے لیے کھینچیں',
    templateColumns: 'کالمن',
    templateRows: 'ریوز',
    templateGrid: 'گریڈ',
    templatePriority: 'اولیت',
    zoneTag: index => `علاقہٕ ${index}`,
    mergeZones: count => `${count} ज़ोन मर्ज करें`,
    customZoneName: count => `कस्टम ${count}-ज़ोन`,
    layoutNamePlaceholder: fallback => `लेआउट का नाम (${fallback})`,
    saveApply: 'سیو & اپلائی',
    notExpressible: 'یہ ترتیب ایک دوسرے میں قفل لگاتی ہے (پن وہیل) — ابھی نیسٹڈ سپٹس کے طور پر بیان نہیں کیا جا سکتا',
    zoneCount: count => `${count} زون`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer گیٹ وی منسلک نہیں ہے',
    sudoSendFailed: 'سوڈو پاس ورڈ بھیجا نہیں جا سکتا',
    secretSendFailed: 'سیکریٹ بھیجا نہیں جا سکتا',
    sudoTitle: 'ایڈمنسٹریٹر پاس ورڈ',
    sudoDesc:
      'OpenAmer کو ایک مخصوص کمانڈ چلانے کے لیے آپ کا سوڈو پاس ورڈ درکار ہے۔ یہ صرف آپ کے لوکل ایجنٹ کو بھیجا جاتا ہے۔',
    sudoPlaceholder: 'سوڈو پاس ورڈ',
    secretTitle: 'سیکریٹ درکار ہے',
    secretDesc: 'OpenAmer کو جاری رکھنے کے لیے ایک کریڈینشل درکار ہے۔',
    secretPlaceholder: 'سیکریٹ ویلیو'
  },
  desktop: {
    audioReadFailed: 'ریکارڈ شدہ آڈیو پڑھا نہیں جا سکتا',
    sessionUnavailable: 'سیشن دستیاب نہیں ہے',
    createSessionFailed: 'نئے سیشن بنایا نہیں جا سکتا',
    promptFailed: 'پروپٹ ناکام ہوا',
    providerCredentialRequired: 'اپنی پہلی پیغام بھیجنے سے پہلے ایک پروڈیڈر کریڈینشل شامل کریں۔',
    emptySlashCommand: 'خالی سلیش کمانڈ',
    desktopCommands: 'ڈیسک ٹاپ کمانڈز',
    skillCommandsAvailable: count => `${count} ہُنر حُکم دستیاب چھِ۔`,
    warningLine: message => `चेतावनी: ${message}`,
    yoloArmed: 'YOLO اس چیٹ کے لیے تیار ہے',
    yoloOff: 'YOLO بند',
    yoloSystem: active => `یَتھ سیشنَس خٲطرٕ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'یولو',
    yoloToggleFailed: 'YOLO کو ٹگل نہیں کیا جا سکا',
    profileStatus: current =>
      `प्रोफ़ाइल: ${current}। किसी अन्य प्रोफ़ाइल में चैट शुरू करने के लिए /profile <name> या "नया सत्र" पिकर का उपयोग करें।`,
    unknownProfile: 'ناپتی پروفائل',
    noProfileNamed: (target, available) => `"${target}" नाम की कोई प्रोफ़ाइल नहीं है। उपलब्ध: ${available}`,
    newChatsProfile: name => `नई चैट प्रोफ़ाइल ${name} का उपयोग करेंगी।`,
    setProfileFailed: 'پروفائل سیٹ کرنے میں ناکامی',
    sttDisabled: 'سیٹنگز میں سپیچ ٹو ٹیکسٹ غیر فعال کیا گیا ہے۔',
    stopFailed: 'روکنے میں ناکامی',
    regenerateFailed: 'دوبارہ پیدا کرنے میں ناکامی',
    editFailed: 'ترمیم کرنے میں ناکامی',
    resumeFailed: 'جاری رکھنے میں ناکامی',
    resumeStrandedTitle: 'اس سیشن کو لوڈ نہیں کیا جا سکا',
    resumeStrandedBody:
      'اس سیشن سے رابطہ ناکام ہو گیا اور خود کار دوبارہ کوششیں ترک کر دیں۔ یقین کریں کہ گیٹ ویے چل رہا ہے، پھر دوبارہ کوشش کریں۔',
    resumeRetry: 'دوبارہ کوشش',
    nothingToBranch: 'کوئی شاخ نہیں',
    branchNeedsChat: 'شاخ بنانے سے پہلے ایک چیٹ شروع کریں یا جاری رکھیں۔',
    sessionBusy: 'سیشن مشغول ہے',
    branchStopCurrent: 'اس چیٹ کو شاخ بنانے سے پہلے جاری ٹرن روکیں۔',
    branchNoText: 'اس پیغام میں شاخ بنانے کے لیے کوئی متن نہیں ہے۔',
    branchTitle: n => `ड्राफ्ट: ब्रांच #${n}`,
    branchFailed: 'برانچ ناکام',
    deleteFailed: 'حذف ناکام',
    archived: 'آرکائیوڈ',
    archiveFailed: 'آرکائیو ناکام',
    cwdChangeFailed: 'کام کی ڈائریکٹری تبدیلی ناکام',
    cwdStagedTitle: 'کام کی ڈائریکٹری سٹیج کی گئی',
    cwdStagedMessage: 'ڈیسک ٹاپ بیک اینڈ دوبارہ شروع کریں تاکہ اس فعال سیشن میں cwd تبدیلیاں لاگو ہوں۔',
    modelSwitchFailed: 'ماڈل سوئچ ناکام',
    sessionExported: 'سیشن ایکسپورٹ کیا گیا',
    sessionExportFailed: 'سیشن ایکسپورٹ نہیں کیا جا سکا',
    imageSaved: 'تصویر سیو کی گئی',
    downloadStarted: 'ڈاؤن لوڈ شروع ہوئی',
    restartToUseSaveImage: 'OpenAmer Desktop دوبارہ شروع کریں تاکہ تصویر سیو کر سکیں۔',
    restartToSaveImages: 'OpenAmer Desktop دوبارہ شروع کریں تاکہ تصویریں سیو کر سکیں۔',
    imageDownloadFailed: 'تصویر ڈاؤن لوڈ ناکام',
    openImage: 'تصویر کھولیں',
    downloadImage: 'تصویر ڈاؤن لوڈ کریں',
    savingImage: 'تصویر سیو کرنا',
    imagePreviewFailed: 'تصویر پریویو ناکام',
    imageAttach: 'تصویر ایٹیچ',
    imageWriteFailed: 'ڈسک پر تصویر لکھنے میں ناکامی ہوئی۔',
    imageAttachFailed: 'تصویر پیوست کرنے میں ناکامی ہوئی۔',
    attachImages: 'تصویریں پیوست کریں',
    clipboard: 'کلیپ بورڈ',
    noClipboardImage: 'کلیپ بورڈ میں کوئی تصویر نہیں ملی۔',
    clipboardPasteFailed: 'کلیپ بورڈ چسبانے میں ناکامی ہوئی۔',
    dropFiles: 'فائلیں درج کریں',
    handoff: {
      pickPlatform: 'ایک جگہ کا انتخاب کریں',
      success: platform => `${platform} को सौंप दिया गया। कभी भी यहाँ से फिर शुरू करें।`,
      systemNote: platform => `↻ ${platform} को सौंप दिया गया — कभी भी यहाँ से फिर शुरू करें।`,
      failed: error => `हैंडऑफ विफल रहा: ${error}`,
      timedOut: 'گیٹ وی کے انتظار میں وقت ختم ہو گیا۔ کیا `openamer gateway` چل رہا ہے؟'
    }
  },
  errors: {
    genericFailure: 'کچھ غلط ہو گیا',
    boundaryTitle: 'انٹرفیس میں کچھ خراب ہو گیا',
    boundaryDesc: 'ویو ایک ناunexpected ایورر سے روبہ رو ہوئی۔ آپ کی گفتگوں اور سیٹنگز محفوظ ہیں۔',
    reloadWindow: 'ونڈو دوبارہ لوڈ کریں',
    openLogs: 'لاگ کھولیں'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ایجنٹ چھُ تیار۔',
          'اَز کِیا بناوانہٕ چھُ',
          'کینہہ تہِ پؠٹھ شروعات کریو۔',
          'تُہُنٛد ورک اسپیس، صرف اکھ پرومپٹ دور۔',
          'تَیار ییٚلہِ تُہِ تیار گژھِو۔'
        ],
        bodies: [
          'کینہہ سوال پُچھیو، اکھ ایرر پیسٹ کریو، یا مےٚ کینہہ ریپو بَتایِو۔ مےٚ ہیکہِ کوڈ پڑھُن، ٹولز چلاون، تہٕ تُہنٛز مدد کَرُن۔',
          'کام کَرِو پَننؠ زَبانہِ منز بیان۔ مےٚ کَرِو درست ٹولز کُن، پَنُن پلان بَتایِو، تہٕ خطرناک کَدمن پؠٹھ تُہنٛدِت مشورہ کَرِو۔',
          'فائل پاتھ، ٹریس بیک، یا کینہہ خُلاَسہ پیسٹ کریو۔ مےٚ کَرِو تحقیق، اَگامی کَدمن ہُنٛد مشورہ، تہٕ چیزن کُہ واپس بدلنہٕ یِوان بَناؤ۔',
          'ریپو تلاش کریو، فائلن ایڈٹ کریو، ٹیسٹ چلایِو، PRs کھولیو۔ مےٚ بَتایِو مقصد تہٕ مےٚ کَرِو میکینیکل کام۔',
          'کام، سوال، یا کوڈ سنیپٹ ٹائپ کریو۔ مےٚ چھُ سیشن یاد، مےٚ دِوانا حوالہ، تہٕ ییٚلہِ مےٚ نہ پتا گژھِو مےٚ پُچھان۔'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ اَز کِیا ہیکِنگ کران چھُ',
          '*stretches* کوڈ کَرنہٕ خٚطرہ تیار, nya',
          'mrrp! ناو سیشن کھُل',
          'دُم اُپرہٕ, ناخن بَند',
          'nyaaa~ openamer رپورٹ کران چھُ'
        ],
        bodies: [
          'فائل پیسٹ کریو, بگ تلاش کریو, یا مےٚ ریپو دِیو۔ مےٚ کَرِو ناکام ٹیسٹن پؠٹھ حملہ تہٕ صاف ڈیفز چھوڑیٚن, nyan~',
          'کام بیان کریو۔ مےٚ کَرِو پیچ، ٹیسٹ، تہٕ تُہنٛز PR پؠٹھ خوش گژھُن۔ خیال رکھیو - مےٚ چھُ غیر استعمال شدہ امپورٹس پؠٹھ حملہ کَرُن!',
          'مےٚ دِیو اکھ مقصد تہٕ مےٚ کَرِو کوڈ بیس منز تَمام تلاش۔ پڑھُن, ایڈٹ کرُن, چلاون - سارِو دُم ہِلاوان۔',
          'ایرر یا پلان پیسٹ کریو۔ مےٚ کَرِو ڈیبگ یِتھ مےٚ شکار کران چھُ: خاموشی سٟتؠ، مکمل طور پؠٹھ، تہٕ کدی کدی تیزی سٟتؠ۔',
          'صرف بَتایِو تہٕ مےٚ کَرِو تُہنٛز فائلن پڑھُن, ٹیسٹ چلاون, تہٕ تُہنٛز برانچ منز اکھ صاف کمٹ کَرُن۔'
        ]
      },
      concise: {
        headlines: ['تیار۔', 'ان پٹ ہُنٛد انتظار', 'چلو۔', 'تیار', 'تُہنٛد باری'],
        bodies: [
          'کام بیان کریو۔ مےٚ کَرِو۔',
          'کوڈ, ایررز، یا مقصد پیسٹ کریو۔ مختصر جواب, تیز ایڈٹس۔',
          'پُچھیو۔ مےٚ کَرِو فائلن پڑھُن, ٹیسٹ چلاون, پیچ بھیجُن۔ بغیر فالتو کَتھن۔',
          'اکھ لائن چھُ کافی۔ مےٚ کَرِو تفصیل صرف ییٚلہِ ضرورت آسِ۔',
          'کمانڈ, سوال, یا فائل پاتھ۔ مےٚ کَرِو باقی کام۔'
        ]
      },
      creative: {
        headlines: [
          'اکھ خالی ریپو, اکھ انتظار کَران کرسر',
          'تازہ کینوس, گرم کمپایلر',
          'چلو کینہہ بناؤ',
          'ناو فائل, ناو امکانات',
          'میوز چھُ پیچڈ ان'
        ],
        bodies: [
          'اَسہِ کِیا بناؤ? اکھ آئیڈیا, اکھ ادھ-ٹوٹہ فنکشن, یا اکھ خواب پیسٹ کریو۔ مےٚ کَرِو اَتھ شکل دِیو۔',
          'مےٚ دِیو اکھ چنگاری - اکھ فیچر, ریفیکٹر, یا اکھ وائل پروٹوٹائپ - تہٕ مےٚ کَرِو اَتھ کوڈ منز تبدیل یَتھ تُہِ چلاو۔',
          'تہِ چیز بیان کریو یُس ابھی موجود نہ آسِ۔ مےٚ کَرِو ٹیسٹ, فائلن, تہٕ APIs اکھ ورکنگ ڈرافٹ منز جمع کرُن۔',
          'مقصد لایِو, نہ کِہ سپیک۔ اَسہِ ہیکہِ تیزی سٟتؠ پروٹوٹائپ بناؤ, پچھہِ اصلاح کریو, تہٕ دنیا دوبارہ لکھیو۔',
          'مےٚ بَتایِو تُہِ کِیا تلاش کران چھِو۔ مےٚ کَرِو مثالن ریمکس, سنیپٹس ایڈپٹ, تہٕ اکھ صاف کمٹ چھوڑیٚن۔'
        ]
      },
      helpful: {
        headlines: [
          'تیار ییٚلہِ تُہِ تیار گژھِو',
          'از بہ کیتھ کینہہ مدد کرہِ؟',
          'پدہ کرو شروعات',
          'میہ ونِو توہہ کیاہ چھُ ضرورت',
          'سلام، OpenAmer چھُ یتہ'
        ],
        bodies: [
          'میہ ونِو repo کھولن، tests چلاون، bug ٹھیک کرن یا PR تیار کرن۔ بہ کرہِ توہہ سارو قدمن منز رہنمائی۔',
          'میہ کینہہ فائل ونِو، error پیسٹ کرِو یا ونِو توہی کیاہ بناوان چھِو۔ بہ کرہِ باقہ کام۔',
          'کوشش کرِو: میہ ونِو diff ریویو کرن، test suite چلاون، یا یہ function سمجھاون۔ پننہ کوڈس متعلق کینہہ تہِ پرش کرِو۔',
          'بہ ہیکہِ فائلن ایڈٹ کرن، commands چلاون، ویب سرچ کرن تہِ مشکل bugن منز رہنمائی کرن۔ بس کام ہند تفصیل ونِو۔',
          'شروعات کرنہ خٲطرہ repo path یا پرش شیئر کرِو۔ بہ رکھہِ جواب صاف تہِ فائلن ہند لنکس۔'
        ]
      },
      hype: {
        headlines: [
          'چلو شروٗع کَرِو! بھیجَنہ تیاہ!',
          'OpenAmer آن لائن۔ چلو شروٗع کَرِو۔',
          'نَو سیشن، بے ہِساب جیت',
          'پُوری تَرہ تیاہ',
          'تیاہ۔ بَہُت تیاہ۔ حد زِیاد تیاہ۔'
        ],
        bodies: [
          'تھاہ بَگ، تھاہ ریپو، یا کانہہ جَنونہ خَیال پیسٹ کَرِو - مے چھُس پُوری تَرہ تیاہ۔ صاف ڈیفس۔ گرین ٹیسٹس۔ اَنیہِ وقت۔',
          'پَنُن کام دِیو تہ مے کَرنہِ دِیو۔ فائلن ہُنٛد مطالعہ، ٹیسٹ رَن، PRs کھولنہِ - اَز پَکِہ اَسہِ نِہِ ہارَن، دوست۔',
          'سَبہِ کھوتہٕ مشکل بَگ اَنیو۔ مے کَرنہِ پَٹچ، ٹیسٹ تہ کُمٹ مَنہِ مَنہِ مؠہِ زندگی دِپَند کَرِو۔ چلو شروٗع کَرِو۔',
          'کام ہُنٛد ذکر کَرِو۔ مے کَرنہِ فائلن مَنٛز تیزی سٟتؠ سفر، فیل گژھمت ٹیسٹ ختم تہ اَک کُمٹ یُس ہَوِ بَہُت زبردست۔ چلو چلو چلو۔',
          'اَک چھوٹی غلطی یا بَڈ ریفیکٹر - کانہہ فرق نِہِ۔ مے چھُس اَز صاف کوڈ بھیجَن۔ کام ہُنٛد نام دِیو تہ چلو کام کَرِو۔'
        ]
      },
      kawaii: {
        headlines: [
          'ہائے! مدد کَرنہِ تیاہ! (^_^)',
          'openamer-chan چھُ یتہِ! <3',
          'چلو اَک سٟتؠ کوڈ کَرِو!! :3',
          'تُہُنٛد خواہش انتظار مَنٛز چھُ~',
          'تیاہ تہ خوش! (>.<)'
        ],
        bodies: [
          'بَگ یا فائل پاتھ پیسٹ کَرِو تہ مے کَرنہِ اَتہِ بَہُت نرمی سٟتؠ ٹھیک۔ ٹیسٹ، ڈیفس، PRs - سَبہِ پُوری خیال سٟتؠ! *sparkle*',
          'مے ونِیو تُہہ کیا بناوان چھِو! مے چھُ ریفیکٹرز، چھوٹی مددگار چیزن تہ بَڈَن ریپوز تک سَبہِ پسند (>w<)',
          'اَک ایرر، اَک مقصد یا پُوری فولڈر دِیو۔ مے کَرنہِ اَتہِ بَہُت محبت تہ صاف کُمٹ میسج سٟتؠ ٹھیک!',
          'اَک وقتس مَنٛز اَک کام، صفائی سٟتؠ! مے ہیکہِ ٹیسٹ رَن کَرن، فائلن پَٹچ کَرن تہ تُہُنٛد ریپو دوبارہ آرام دہ بنٲوُن <3',
          'ہائے ونِیو یا اسٹیک ٹریس پیسٹ کَرِو! کانہہ کام چھُ نہِ چھوٹی، کانہہ ریپو چھُ نہِ بَہُت الجھاو۔ اَسہِ کَرنہِ اَتہِ اَک سٟتؠ سلجھاو!'
        ]
      },
      noir: {
        headlines: [
          'اَک بؠ ریپو، اَک بؠ بارش وارِ رات',
          'کرسر چھُ بلنک گژھان۔ مے بؠ۔',
          'OpenAmer. کوڈ تفتیش کار۔',
          'خاموش رات، کھُلِہ پرومپٹ',
          'کانہہ کیس چھُ نہِ چھوٹی'
        ],
        bodies: [
          'مے ونِیو کیا ٹوٹمت چھُ۔ مے کَرنہِ فائلن ہُنٛد مطالعہ، نشانات تلاش تہ سُبح تالِہ میز پؠٹھ اَک ڈیف چھِہ۔',
          'تُہہ چھِو بَگ سٟتؠ۔ مے چھُ صبر تہ اَک ٹرمینل۔ کیس ہُنٛد نام دِیو تہ مے کَرنہِ اَتہِ تالِہ کام یَتہِ تک یہِ بولِہ۔',
          'اسٹیک ٹریس، مشکوک فائل، یا عذر پیسٹ کَرِو۔ مے چھُ سطرن مَنٛز پَرن تہ سچ سٟتؠ واپس یِوان۔',
          'ہر بَگ چھُ اَک نشان چھوڈن۔ مے دِیو ریپو تہ اَک سراغ - مے کَرنہِ اَتہِ پیچھ، پَٹچ تہ فائل بند۔',
          'اَک ٹائپو، اَک سیگفالٹ، یا پُوری خراب آرکیٹیکچر - مے دِیو چابِہ۔ مے کَرنہِ صاف ٹیسٹ واپس اَنیو۔'
        ]
      },
      philosopher: {
        headlines: [
          'کوڈ کَرن چھُ پُچھن۔ پُچھِیو۔',
          'اَک بلنک گژھان کرسر، اَک کھُلِہ ذہن',
          'اَک اکیلے سوال سٟتؠ شروٗع کَرِو',
          'کوڈ ہُنٛد غور کَرِو، تَمِہ پَتہ بولِیو',
          'یُس ریپو تفتیش نہِ گژھِ، تَمِہ رَن کَرنہِ ہُنٛد کانہہ فائدہ نہِ'
        ],
        bodies: [
          'کیا مسئلہ چھُ تُہُنٛد سامنے؟ اَتہِ بیان کَرِو، تہ اَسہِ کَرنہِ اَتہِ ہُنٛد شکل، سبب تہ حل تفتیش۔',
          'ہر بَگ چھُ اَک چھُپاوٹ مَنٛز سوال۔ پَنُن سوال ونِیو؛ مے کَرنہِ مطالعہ، دلیل تہ اَک جواب - تہ اَک پَٹچ واپس دِیو۔',
          'تُہہ کیا بنٲوُن چھِو، یا کیا سمجھن چھِو؟ مے کَرنہِ بنیادی اصولن سٟتؠ دلیل، ایڈٹ تہ ٹیسٹ سٟتؠ تصدیق۔',
          'تُہُنٛد مقصد بیان کَرِو۔ مے کَرنہِ فائلن، ٹیسٹ تہ ڈاکس مَنٛز اَتہِ تلاش تہ رپورت کَرنہِ زہِ مے کَرِو۔',
          'اَک پاتھ، اَک پہیلی یا اَک اصول ونِیو۔ مے کَرنہِ لاجک ٹریس، تبدیلی تجویز تہ ہر ایڈٹ ہُنٛد جواز دِیو۔'
        ]
      },
      pirate: {
        headlines: [
          'اہوی! ریپو مَنٛز سفر کَرنہِ تیاہ',
          'OpenAmer چھُ کمانڈ مَنٛز، اررر',
          'کیا چھُ کام، کیپٹن؟',
          'اینکر اوپر، کیبورد تیاہ',
          'یو ہو! حکم انتظار مَنٛز'
        ],
        bodies: [
          'پَنُن شکار ونِیو - اَک بَگ، اَک فیچر، یا اَک منحوس ٹیسٹ - تہ مے کَرنہِ اَتہِ پیچھ، دوست۔ ڈیفس لٹہِ لُٹنہِ خٲطرہ۔',
          'مے نقشہ (کوڈ) ونِیو تہ مے کَرنہِ ہل پَٹچ، توپ چلٲو (ٹیسٹ)، تہ اَک صاف PR بلند کَرِو۔',
          'اَک ایرر یا منصوبہ پیسٹ کَرِو۔ مے کَرنہِ اسٹیک ٹریس مَنٛز نیویگیشن تہ خزانہ واپس اَنیو: گرین ٹیسٹ۔',
          'مے ونِیو کُتہِ چھُ نشان۔ مے کَرنہِ مطالعہ، ایڈٹ تہ اَک صحیح عملے ہُنٛد نظم سٟتؠ کُمٹ، اررر۔',
          'مے دِیو اَک بَگ، ریپو پاتھ، یا اَک جنونی خَیال۔ مے کَرنہِ ڈاکس لُٹنہِ تہ کام کَرن والہ کوڈ واپس اَنیو۔'
        ]
      },
      shakespeare: {
        headlines: [
          'مہرबानी کَرِتہ، کیا کام اَنیو تُہہ؟',
          'سنِیو! OpenAmer چھُ تیاہ',
          'تُہُنٛد ریپوزِٹوری مَنٛز کیا خبر چھُ؟',
          'اسٹیج چھُ تیاہ، کرسر چھُ بلنک گژھان',
          'بولِیو، تہ مے کَرنہِ عمل'
        ],
        bodies: [
          'پَنُن بَگ، پَنُن فائل، پَنُن تھکاوٹ وارِ ٹیسٹ ونِیو، تہ مے کَرنہِ اَتہِ اَک عالم ہُنٛد ہتھ تہ ایماندار ڈیف سٟتؠ ٹھیک۔',
          'تَمِہ کوڈ ہُنٛد نام دِیو یُس تُہہ پریشان کَران چھُ۔ مے کَرنہِ مطالعہ، نظرِ ثانی تہ اَک بَہُت خوبصورت تہ صاف پَٹچ تیار۔',
          'پَنُن اسٹیک ٹریس یا پَنُن خواب پیش کَرِو۔ مے کَرنہِ فائلن سفر، ٹیسٹ رَن تہ سادہ الفاظ مَنٛز رپورت۔',
          'پَنُن مقصد بیان کَرِو، جناب۔ تُہُنٛد برانچز گژھنہِ تراش تہ تُہُنٛد بَگز گژھنہِ ریاست مَنٛز تہِ کھہ۔',
          'اَک ارادے ہُنٛد سطر چھُ کافی۔ مے کَرنہِ مطالعہ، ایڈٹ، کُمٹ - تہ تُہُنٛد ہسٹری صاف چھِہ۔'
        ]
      },
      surfer: {
        headlines: [
          'یا دوست، کام کیا ایہ؟',
          'اوجے صافہ، کوڈ کرنے کو تیار',
          'پرامپٹ تے دس آنگلیاں لٹکی رہیں',
          'مدد کرنے کے لیے بہت خوش، بھائی',
          'ویند اچھی ہے، کرسر چمک رہا ہے'
        ],
        bodies: [
          'کوئی فائل، کوئی بگ یا مشکل اسٹیک ٹریس — اسے میں سنبھال لیتا ہوں۔ صاف ڈِفر، سبز ٹیسٹ، کوئی وائپ آؤٹ نہیں۔',
          'اپنے ریپو کا پتہ یا اُس بگ کو پیسٹ کر جو تجھے ستا رہا ہے۔ ہم اندر آ کر اسے ٹھیک کریں گے، باہر نکل آئیں گے۔ آسان ہے۔',
          'مجھے بتا کیا کرنا ہے: نئی خصوصیت، ری فیکچر یا ہاٹ فکس۔ میں ٹیسٹ چلا کر پیچ بھیجتا ہوں اور سب ٹھنڈا رکھتا ہوں، بھائی۔',
          'بڑا بگ؟ چھوٹی ٹائپو؟ پورا ری رائٹ؟ بس اشارہ کر۔ کوڈ میں سنبھالتا ہوں؛ تم آرام رہو، کمیٹس چمکدار ہوں گی۔',
          'کام کا نام بتا، ہم روانہ ہو جاتے ہیں۔ میں پڑھتا ہوں، تبدیلی کرتا ہوں، ٹیسٹ کرتا ہوں اور ایسا کمیٹ چھوڑتا ہوں جو سویرے کی گشت سے بھی زیادہ چمکدار ہے۔'
        ]
      },
      teacher: {
        headlines: [
          'کلاس کا وقت شروع ہو چکا ہے',
          'آج ہم کیا سیکھیں؟',
          'اسے آپ کو سمجھانے کے لیے تیار ہوں',
          'مجھے کوئی سوال لے آؤ',
          'بنیادی باتوں سے شروع کرتے ہیں'
        ],
        bodies: [
          'کسی فائل، تصور یا غلطی کے بارے میں پُچھو۔ میں وجہ بتاؤں گا، صرف حل نہیں، اور عملی مثال دکھاؤں گا۔',
          'کوڈ پیسٹ کرو جائزہ کے لیے، بگ ڈیبگ کرنے کے لیے، یا تصور کھولنے کے لیے۔ میں قدم بہ قدم رہنمائی کروں گا۔',
          'مسئلہ شیئر کرو۔ میں اسے حصوں میں تقسیم کروں گا، ہر ایک کو سمجھاؤں گا، اور تمہیں اگلے حصے کو خود حل کرنے کے قابل بناؤں گا۔',
          'ہم کوڈ ساتھ پڑھیں گے، جڑ کی وجہ تلاش کریں گے، اور ذہنی ماڈل بنائیں گے جو تم دوبارہ استعمال کر سکو۔',
          'موضوع لکھو یا ٹکڑا پیسٹ کرو۔ تشریحات، خاکے اور عملی سوالات کی توقع رکھو۔'
        ]
      },
      technical: {
        headlines: [
          'شیل ماؤنٹ ہو چکی ہے۔ ان پٹ کا انتظار ہے۔',
          'ایجنٹ لوپ خالی ہے۔',
          'بھیجنے کے لیے تیار۔',
          'Stdin کھلا ہے۔',
          'ٹولز شروعات ہو چکے ہیں۔'
        ],
        bodies: [
          'ریپو کا راستہ، ناکام ٹیسٹ، یا سٹیک ٹریس فراہم کرو۔ ٹولز: fs, git, exec, search, patch, http۔',
          'ٹول کالز کو ٹرِگر کرنے کے لیے پرامپٹ بھیجیں۔ متعدد فائل ایڈٹس، ٹیسٹ رن، گٹ آپریشنز، اور ویب فچز کی حمایت کرتا ہے۔',
          'کام دٲخلو۔ میہ کرہ منصوبہ بندی، ٹولز کٲل، تہٕ رزلٹ تصدیق۔ لاگز گژھن براہِ راست؛ تبدیلیہِ گژھن لاگو کرنہ پہلے واپس۔',
          'قدرتی زبان یا ترتیب دیتہٕ کمانڈز قبول کران۔ عام طریقہ: پڑھن -> منصوبہ بندی -> پیچ -> ٹیسٹ -> رپورٹ۔',
          'فائل سسٹم، ٹرمینل، git، براؤزر، سرچ۔ تبدیلی بیان کریو؛ میہ دِیہ تبدیلیہِ تہٕ ٹیسٹ رزلٹ۔'
        ]
      },
      uwu: {
        headlines: [
          'uwu مدد خٲطرہ تیار!',
          'OpenAmer-san بوزان چھُ',
          '*کی بورڈک چھوٹی آوازیں*',
          'آؤ مل کر چیزیں ٹھیک کروو!',
          'تہاندہ کمانڈ انتظار!'
        ],
        bodies: [
          'کٲنسی غلط فائل یا مقصد پیسٹ کریو~ میہ پڑھہ، پیچ کرہ، تہٕ ٹیسٹ کرہ، تبدیلیہِ پیٹھ چھوٹے نشانن سٟتؠ owo',
          'میہ دِییو کام، چاہے کتھنہٕ چھوٹی ہوو~ میہ وعدہ کران چھُ صاف کمٹس تہٕ نرم ریفیکٹرز، nyuu~',
          'پانہٕ غلطی میسج یتہِ دٲخلو! میہ لَبہ غلطی، ٹھیک کرہ، تہٕ خوشحال ٹیسٹ سیٹ چھوڑہ owo',
          'میہ دِییو ریپو پاتھ یا کٲنسی بگ تہٕ میہ کرہ اسس خٲطرہ uwu۔ خراب کوڈس پیٹھ سخت، تہٕ تہاندہ سٟتؠ نرم~',
          'بہٕ چھس ٹیسٹ چلاونٕ، فائلہٕ ایڈیٹ کرنٕ، تہٕ جائزہٕ خٲطرٕ PR کھولنٕ ہیکان۔ صرف لفظ ووٚن، دوست۔'
        ]
      }
    },
    fallback: {
      headlines: [
        'اَز کیاہ ژھِے؟',
        'تُہِس ذہنَس منٛز کیاہ چھُ؟',
        'OpenAmer کیاہ وُچھِے؟',
        'کۄتُہ شُروٗع کَرِے؟',
        'کیاہ چھُ توجہٕ دِنٕچ ضروٗرت؟'
      ],
      bodies: [
        'بگ، برانچ، منصوبہٕ یا کانٛہہ خام خیال پٮ۪ٹھاو۔ بہٕ وُچھِکھ رِپو تہٕ اَتھ اگلہٕ ٹھوس قدمَس منٛز بدلِکھ۔',
        'کوڈ، سوال یا پھٔٹِتھ حِصہٕ آنیو۔ تبدیلی کرنہٕ برونٛہہ بہٕ حالات وُچھِکھ۔',
        'ٹاسک، فیل گژھن وول رستہٕ یا ادھوٚک منصوبہٕ ہاوِ۔ بہٕ اَتھ عملَس منٛز بدلنَس منٛز مدد کَرِکھ۔',
        'مسئلہٕ، مقصد یا فائل آنیو۔ بہٕ گژھِکھ گۄڈٕ وُچھِتھ تہٕ اگلہٕ قدم ٹھوس تھوِکھ۔',
        'تُہِس وُنہِ زِ چھُ، سو سیاق و سباق ہاوِ۔ بہٕ اَتھ منصوبہٕ یا اصلاحَس منٛز ترتیب دِنَس منٛز مدد کَرِکھ۔'
      ]
    },
    personaMode: {
      headlines: [
        '${label} موڈ چھُ آن۔ کیاہ کٲم کَرِے؟',
        '${label} OpenAmer چھُ کِتھ وُچھُن ضروری؟',
        '${label} موڈ تیار چھُ.',
        '${label} OpenAmer چھُ کِتھ ہاتھ لگاون؟',
        'اسہٕ چھُ کُتہٕ شروع کرُن؟'
      ],
      bodies: [
        'ٹاسک، فائل یا ابتدائی خیال ہاوِ۔ میں تُہنٛز کنفیگر کرنہٕ آمژ آواز استعمال کرِ ہٕ تہٕ کٲم اینِ ریپو منٛز مبنی رکھِ ہٕ۔',
        'سیاق یا رُکہٕ آمژ حصہٕ أنیو۔ میں تُہنٛز کنفیگر کرنہٕ آمژ شخصیت مطابق ڈھلِ ہٕ۔',
        'مسئلہ، فائل یا خیال ہاوِ۔ میں تُہنٛز کنفیگر کرنہٕ آمژ شخصیت ہٕنٛز پیروی کرِ ہٕ۔',
        'ٹاسک یتہِ رکھیو۔ میں کٲم ریپو منٛز مبنی رکھِ ہٕ۔',
        'مےٚ سیاق دیو تہٕ میں ${label} موڈ منٛز جواب دِ ہٕ۔'
      ]
    }
  },
  menu: {
    file: 'فائل',
    view: 'نظر',
    agent: 'ایجینٹ',
    help: 'مدد',
    newSession: 'نوٚ سیشن',
    settings: 'ترتیبات',
    sidebar: 'سائیڈ بار',
    fileBrowser: 'فائل براؤزر',
    layoutEditor: 'ترتیب ایڈیٹر',
    skills: 'مہارت',
    cron: 'شیڈول شدہ کام',
    profiles: 'پروفائل',
    agents: 'ایجنٹس',
    artifacts: 'آرٹیفیکٹس',
    keybinds: 'کی بورڈ شارٹ کٹس',
    about: 'OpenAmer کے بارے میں',
    search: 'ژھانڈ',
    language: 'زبان',
    theme: 'تھیم',
    themeLight: 'روشن',
    themeDark: 'تاریک',
    themeSystem: 'سسٹم'
  }
})
