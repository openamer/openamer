import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ur — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ur = defineLocale({
  common: {
    error: 'خرابی',
    expand: 'پھیلائیں',
    failed: 'ناکام',
    formatJson: 'JSON فارمیٹ کریں',
    free: 'مفت',
    loading: 'لوڈ ہو رہا ہے…',
    notSet: 'سیٹ نہیں',
    refresh: 'تازہ کریں',
    remove: 'ہٹائیں',
    replace: 'تبدیل کریں',
    retry: 'دوبارہ کوشش کریں',
    run: 'چلائیں',
    send: 'بھیجیں',
    set: 'سیٹ کریں',
    skip: 'چھوڑ دیں',
    update: 'اپ ڈیٹ کریں',
    on: 'آن',
    off: 'آف',
    apply: 'لگائیں',
    back: 'پیچھے',
    save: 'محفوظ کریں',
    saving: 'محفوظ کیا جا رہا ہے…',
    cancel: 'منسوخ کریں',
    change: 'تبدیل کریں',
    choose: 'منتخب کریں',
    clear: 'صاف کریں',
    close: 'بند کریں',
    collapse: 'چھوٹا کریں',
    confirm: 'تصدیق کریں',
    connect: 'کنیکٹ کریں',
    connecting: 'کنیکٹ ہو رہا ہے',
    continue: 'جاری رکھیں',
    copied: 'نقل شدہ',
    copy: 'کاپی کریں',
    copyFailed: 'نقل ناکام',
    delete: 'حذف کریں',
    docs: 'دستاویزات',
    done: 'مکمل',
    tryHint: term => `کوشش کریں “${term}”`
  },
  fileMenu: {
    revealFinder: 'Finder میں دکھائیں',
    revealExplorer: 'File Explorer میں دکھائیں',
    revealFileManager: 'فولڈر کھولیں',
    revealInSidebar: 'فائل ٹری میں دکھائیں',
    copyPath: 'مسیر نقل کریں',
    copyRelativePath: 'نسبتی راستہ نقل کریں',
    rename: 'نام تبدیل کریں…',
    delete: 'حذف کریں',
    renameTitle: 'نام تبدیل کریں',
    renameLabel: 'نیا نام',
    deleteTitle: name => `کیا آپ ${name} حذف کرنا چاہتے ہیں؟`,
    deleteBody: 'یہ ٹریش میں منتقل ہو جائے گا — آپ اسے وہاں سے بحال کر سکتے ہیں۔',
    pathCopied: 'مسیر نقل شدہ'
  },
  notifications: {
    errors: {
      elevenLabsRejectedKey: 'ElevenLabs نے API کلید کو مسترد کر دیا (401)۔',
      gatewayAuthFailed: 'Gateway کی تصدیق ناکام ہوئی — اپنی API_SERVER_KEY چیک کریں۔',
      methodNotAllowed:
        'ڈیسک ٹاپ بیک اینڈ نے یہ درخواست مسترد کر دی (405 Method Not Allowed)۔ OpenAmer Desktop کو دوبارہ شروع کرکے دوبارہ کوشش کریں۔',
      microphonePermission: 'مائیکروفون کی اجازت نہ دی گئی۔',
      openaiRejectedApiKey: 'OpenAI نے API کلید کو مسترد کر دیا۔',
      openaiTtsNeedsKey: 'OpenAI TTS کے لیے VOICE_TOOLS_OPENAI_KEY یا OPENAI_API_KEY درکار ہے۔',
      elevenLabsNeedsKey: 'ElevenLabs STT کو ELEVENLABS_API_KEY کی ضرورت ہے۔',
      openaiRejectedApiKeyWithStatus: status => `OpenAI نے API کلید (${status} invalid_api_key) مسترد کر دی۔`
    },
    voice: {
      configureSpeechToText: 'وائس موڈ استعمال کرنے کے لیے اسپیچ-ٹو-ٹیکسٹ ترتیب دیں۔',
      couldNotStartSession: 'وائس سیشن شروع نہیں ہو سکا',
      microphoneAccessDenied: 'مائیکروفون تک رسائیDenied ہو گئی۔',
      microphoneConstraintsUnsupported: 'اس ڈیوائس پر مائیکروفون کی پابندیاں معاون نہیں ہیں۔',
      microphoneFailed: 'مائیکروفون ناکام',
      microphoneInUse: 'مائیکروفون پہلے ہی کسی اور ایپ کے استعمال میں ہے۔',
      microphonePermissionDenied: 'مائیکروفون کی اجازت نہ دی گئی۔',
      microphoneStartFailed: 'مائیکروفون ریکارڈنگ شروع نہیں ہو سکی۔',
      microphoneUnsupported: 'یہ رن ٹائم مائیکروفون ریکارڈنگ کے لیے معاون نہیں ہے۔',
      noMicrophone: 'کوئی مائیکروفون نہیں ملا۔',
      noSpeechDetected: 'کوئی گفتگو کا پتہ نہیں چلا',
      playbackFailed: 'وائس پلے بیک ناکام',
      recordingFailed: 'وائس ریکارڈنگ ناکام',
      transcriptionFailed: 'وائس ٹرانسکرپشن ناکام',
      transcriptionUnavailable: 'وائس ٹرانسکرپشن ابھی دستیاب نہیں ہے۔',
      tryRecordingAgain: 'دوبارہ ریکارڈنگ کی کوشش کریں۔',
      unavailable: 'وائس دستیاب نہیں'
    },
    native: {
      approvalTitle: 'منظوری درکار ہے',
      approveAction: 'منظور کریں',
      rejectAction: 'مسترد کریں',
      inputTitle: 'ان پٹ درکار ہے',
      inputBody: 'OpenAmer آپ کے جواب کا انتظار کر رہا ہے۔',
      turnDoneTitle: 'OpenAmer مکمل ہو گیا',
      turnDoneBody: 'جواب تیار ہے۔',
      turnErrorTitle: 'ٹرن ناکام',
      backgroundDoneTitle: 'پس منظری کام مکمل',
      backgroundFailedTitle: 'پس منظری کام ناکام',
      creditsTitle: 'کریڈٹس'
    },
    region: 'اطلاعات',
    hide: 'چھپائیں',
    show: 'دکھائیں',
    more: count => `${count} مزید ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'سب صاف کریں',
    dismiss: 'نوٹیفکیشن رد کریں',
    details: 'تفصیلات',
    copyDetail: 'تفصیل کاپی کریں',
    copyDetailFailed: 'نوٹیفکیشن کی تفصیل کاپی نہیں ہو سکی',
    backendOutOfDateTitle: 'بیک اینڈ پرانا ہے',
    backendOutOfDateMessage:
      'آپ کا OpenAmer بیک اینڈ اس ڈیسک ٹاپ بنڈل سے پرانا ہے اور صحیح کام نہیں کر سکتا۔ انہیں ہم آہنگ کرنے کے لیے اپ ڈیٹ کریں۔',
    installMethodUnsupportedTitle: 'غیر معاون تنصیب کا طریقہ',
    updateOpenAmer: 'OpenAmer اپ ڈیٹ کریں',
    updateReadyTitle: 'اپ ڈیٹ تیار ہے',
    updateReadyMessage: count => `${count} نئی تبدیلی${count === 1 ? '' : 's'} دستیاب ہے۔`,
    seeWhatsNew: 'نیا کیا ہے دیکھیں'
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer کریڈٹس ختم ہو گئے',
    fallbackMessage: 'آپ کے اکاؤنٹ کے کریڈٹس ختم ہو گئے ہیں۔ جاری رکھنے کے لیے کریڈٹس شامل کریں۔',
    openBilling: 'بلنگ کھولیں',
    addCredits: 'کریڈٹس شامل کریں',
    dismiss: 'بند کریں',
    titleProvider: provider => `کریڈٹ ختم — ${provider}`
  },
  titlebar: {
    hideSidebar: 'سائیڈ بار چھپائیں',
    showSidebar: 'سائڈبار دکھائیں',
    search: 'تلاش',
    searchTitle: 'سیشنز، ویوز، اور ایکشنز تلاش کریں',
    swapSidebarSides: 'سائڈبار کے اطراف بدلیں',
    swapSidebarSidesTitle: 'سیشنز اور فائل براؤزر کے اطراف بدلیں',
    hideRightSidebar: 'دائیں سائڈبار چھپائیں',
    showRightSidebar: 'دائیں سائڈبار دکھائیں',
    muteHaptics: 'ہاپٹکس بند کریں',
    unmuteHaptics: 'ہاپٹکس چالو کریں',
    openSettings: 'سیٹنگز کھولیں',
    openStarmap: 'میموری گراف کھولیں',
    openKeybinds: 'کی بورڈ شارٹ کٹس',
    layoutEditor: 'لے آؤٹ ایڈیٹر',
    layoutEditorTitle: 'لے آؤٹ ایڈیٹر — ⌘-کلک لے آؤٹ ری سیٹ کرتا ہے',
    minimize: 'کم کریں',
    maximize: 'بڑھا کر دکھائیں',
    closeWindow: 'بند کریں'
  },
  keybinds: {
    actions: {
      'session.prev': 'پچھلا سیشن',
      'session.slot.1': 'حالیہ سیشن 1 پر منتقل ہوں',
      'session.slot.2': 'حالیہ سیشن 2 پر منتقل ہوں',
      'session.slot.3': 'حالیہ سیشن 3 پر منتقل ہوں',
      'session.slot.4': 'حالیہ سیشن 4 پر منتقل ہوں',
      'session.slot.5': 'حالیہ سیشن 5 پر منتقل ہوں',
      'session.slot.6': 'حالیہ سیشن 6 پر منتقل ہوں',
      'session.slot.7': 'حالیہ سیشن 7 پر منتقل ہوں',
      'session.slot.8': 'حالیہ سیشن 8 پر منتقل ہوں',
      'session.slot.9': 'حالیہ سیشن 9 پر منتقل ہوں',
      'session.focusSearch': 'سیشن تلاش کریں',
      'session.togglePin': 'موجودہ سیشن کو پن یا اَن پن کریں',
      'workspace.newWorktree': 'نیا ورک ٹری',
      'composer.focus': 'موسوم پر توجہ دیں',
      'composer.modelPicker': 'ماڈل منتخب کرنے والا پینل کھولیں',
      'composer.voice': 'آوازی گفتگو شروع یا بند کریں',
      'view.toggleSidebar': 'سیشن سائیڈ بار دکھائیں یا چھپائیں',
      'view.toggleRightSidebar': 'فائل براؤزر دکھائیں یا چھپائیں',
      'view.toggleReview': 'جائزہ پینل دکھائیں یا چھپائیں',
      'view.showFiles': 'فائل براؤزر دکھائیں',
      'keybinds.openPanel': 'کی بورڈ شارٹ کٹس کھولیں',
      'nav.commandPalette': 'کمانڈ پیلٹ کھولیں',
      'nav.commandCenter': 'کمانڈ سینٹر کھولیں',
      'nav.settings': 'ترتیبات کھولیں',
      'nav.profiles': 'پروفائلز کھولیں',
      'nav.skills': 'مہارتیں کھولیں',
      'nav.messaging': 'پیغام رسانی کھولیں',
      'nav.artifacts': 'آرٹی فیکٹس کھولیں',
      'nav.cron': 'شیڈول شدہ کام کھولیں',
      'nav.agents': 'ایجنٹس کھولیں',
      'session.new': 'نیا سیشن',
      'session.newTab': 'نیا سیشن ٹیب',
      'session.newWindow': 'نیا ونڈو',
      'session.next': 'اگلا سیشن',
      'view.showTerminal': 'ٹرمینل ٹوگل کریں',
      'view.newTerminal': 'نیا ٹرمینل',
      'view.nextTerminal': 'اگلا ٹرمینل',
      'view.prevTerminal': 'پچھلا ٹرمینل',
      'view.closeTerminal': 'ٹرمینل بند کریں',
      'view.terminalSelection': 'ٹرمینل کا انتخاب ایڈیٹر میں بھیجیں',
      'view.closeTab': 'ٹیب بند کریں',
      'view.reopenTab': 'بند شدہ ٹیب دوبارہ کھولیں',
      'view.flipPanes': 'سائیڈ بار کی طرفیں تبدیل کریں',
      'appearance.toggleMode': 'لائٹ / ڈارک تبدیل کریں',
      'profile.default': 'ڈیفالٹ پروفائل پر سوئچ کریں',
      'profile.switch.1': 'پروفائل 1 پر سوئچ کریں',
      'profile.switch.2': 'پروفائل 2 پر سوئچ کریں',
      'profile.switch.3': 'پروفائل 3 پر سوئچ کریں',
      'profile.switch.4': 'پروفائل 4 پر سوئچ کریں',
      'profile.switch.5': 'پروفائل 5 پر سوئچ کریں',
      'profile.switch.6': 'پروفائل 6 پر سوئچ کریں',
      'profile.switch.7': 'پروفائل 7 پر سوئچ کریں',
      'profile.switch.8': 'پروفائل 8 پر سوئچ کریں',
      'profile.switch.9': 'پروفائل 9 پر سوئچ کریں',
      'composer.help': 'فوری مدد',
      'composer.history': 'پاپ اوور / ہسٹری بدلیں',
      'composer.cancel': 'پاپ اوور بند کریں · رن منسوخ کریں',
      'profile.switch.10': 'پروفائل 10 پر سوئچ کریں',
      'profile.switch.11': 'پروفائل 11 پر سوئچ کریں',
      'profile.switch.12': 'پروفائل 12 پر سوئچ کریں',
      'profile.switch.13': 'پروفائل 13 پر سوئچ کریں',
      'profile.switch.14': 'پروفائل 14 پر سوئچ کریں',
      'profile.switch.15': 'پروفائل 15 پر سوئچ کریں',
      'profile.switch.16': 'پروفائل 16 پر سوئچ کریں',
      'profile.switch.17': 'پروفائل 17 پر سوئچ کریں',
      'profile.switch.18': 'پروفائل 18 پر سوئچ کریں',
      'profile.next': 'اگلا پروفائل',
      'profile.prev': 'پچھلا پروفائل',
      'profile.toggleAll': 'تمام پروفائلز کا منظر ٹوگل کریں',
      'profile.create': 'پروفائل بنائیں',
      'composer.send': 'پیغام بھیجیں',
      'composer.newline': 'نئی لائن شامل کریں',
      'composer.steer': 'چلنے والے ٹرن کی رہنمائی کریں',
      'composer.queue': 'پیغام کی قطار',
      'composer.sendQueued': 'اگلا قطار شدہ ٹرن بھیجیں',
      'composer.mention': 'فائلیں، فولڈرز، URLs کا حوالہ',
      'composer.slash': 'سلیش کمانڈ پیلیٹ'
    },
    set: 'سیٹ کریں',
    categories: {
      composer: 'کمپوزر',
      profiles: 'پروفائلز',
      session: 'سیشن',
      navigation: 'نیویگیشن',
      view: 'ویو'
    },
    title: 'کی بورڈ شارٹ کٹس',
    subtitle: open => `ایک شارٹ کٹ پر کلک کریں اسے دوبارہ بائنڈ کرنے کے لیے · ${open} اس پینل کو دوبارہ کھولتا ہے۔`,
    search: 'شارٹ کٹس تلاش کریں…',
    rebind: 'دوبارہ بائنڈ کریں',
    reset: 'ڈیفالٹ پر ری سیٹ کریں',
    resetAll: 'سب ری سیٹ کریں',
    pressKey: 'کسی کلید کو دبائیں…',
    conflictWith: label => `یہ بھی بائنڈ ہے “${label}”`
  },
  settings: {
    plugins: {
      empty: 'ابھی کوئی ڈیسک ٹاپ پلگ ان انسٹال نہیں ہوا۔',
      kinds: {
        bundled: 'بنڈل شدہ',
        disk: 'ڈسک پر',
        runtime: 'رن ٹائم'
      },
      title: 'ڈیسک ٹاپ پلگ انز',
      blurb:
        'اس ایپ میں لوڈ کی گئی UI ایکسٹینشنز — جو بلڈ کے ساتھ شامل ہیں، یا desktop-plugins فولڈر میں رکھی گئی ہیں (بشمول وہ جو OpenAmer لکھتا ہے)۔ غیر فعال کرنے سے پلگ ان لائیو ان لوڈ ہو جاتا ہے اور ری اسٹارٹ کے بعد بھی برقرار رہتا ہے۔',
      count: n => `${n} نصب شدہ`,
      openFolder: 'پلگ ان فولڈر کھولیں',
      rescan: 'دوبارہ اسکین کریں',
      reveal: 'فائل مینیجر میں ظاہر کریں',
      enable: 'فعال کریں',
      disable: 'غیر فعال کریں',
      failed: 'ناکام',
      manage: 'ایجنٹ پلگ انز کا انتظام کریں'
    },
    notifications: {
      title: 'اطلاعات',
      intro:
        'نیٹو ڈیسک ٹاپ نوٹیفیکیشنز، ایپ کے اندر ٹواسٹس سے الگ۔ یہ ڈیوائس کے مقامی ہیں—ہر کمپیوٹر اپنی ترتیبات رکھتا ہے۔',
      enableAll: 'اطلاعات فعال کریں',
      enableAllDesc: 'مرکزی سوئچ۔ اسے بند کر کے نیچے دی گئی تمام اطلاعات خاموش کریں۔',
      focusedHint: 'تکمیل کی اطلاعات صرف اس وقت آتی ہیں جب OpenAmer پس منظر میں ہو۔',
      kinds: {
        approval: {
          label: 'منظوری درکار ہے',
          description: 'ایک کمانڈ آپ کی منظوری یا مسترد کرنے کا انتظار کر رہا ہے۔'
        },
        input: {
          label: 'اندراج درکار ہے',
          description: 'OpenAmer نے سوال پوچھا ہے یا اسے پاس ورڈ یا خفیہ کلید درکار ہے۔'
        },
        turnDone: {
          label: 'جواب تیار ہے',
          description: 'ایک ٹرن ختم ہوا جب OpenAmer پس منظر میں تھا۔'
        },
        turnError: {
          label: 'ٹرن ناکام ہوا',
          description: 'ایک ٹرن خرابی کے ساتھ ختم ہوا۔'
        },
        backgroundDone: {
          label: 'پس منظر کا کام مکمل ہوا',
          description: 'پس منظر میں چلایا گیا ٹرمنل کمانڈ مکمل ہو گیا۔'
        },
        credits: {
          label: 'کریڈٹ اطلاعات',
          description: 'کریڈٹ رسائی رکھی گئی ہے یا بحال کر دی گئی ہے۔'
        }
      },
      test: 'ٹیسٹ اطلاع بھیجیں',
      testTitle: 'OpenAmer',
      testBody: 'اطلاعات کام کر رہی ہیں۔',
      testSent:
        'ٹیسٹ بھیج دیا گیا۔ اگر کچھ نظر نہ آئے تو آپریٹنگ سسٹم کی اطلاع کی اجازت اور فوکس/پریشان نہ کریں چیک کریں۔',
      testUnsupported: 'یہ سسٹم مقامی اطلاعیات کو سپورٹ نہیں کرتا۔',
      completionSoundTitle: 'مکملیت کی آواز',
      completionSoundDesc: 'ایجنٹ کا کام مکمل ہونے پر بجائے گا۔ پری سیٹ منتخب کریں اور یہاں سنیں۔',
      completionSoundPreview: 'پیش نظارہ'
    },
    sections: {
      model: 'ماڈل',
      chat: 'چیٹ',
      appearance: 'ظاہری شکل',
      workspace: 'کام کا ایریا',
      safety: 'حفاظت',
      memory: 'یادداشت اور سیاق',
      voice: 'آواز',
      advanced: 'اعلیٰ درجے کی ترتیبات'
    },
    searchPlaceholder: {
      about: 'OpenAmer ڈیسک ٹاپ کے بارے میں',
      config: 'سیٹنگز تلاش کریں...',
      gateway: 'گیٹ‌وے کنکشن...',
      keys: 'API کیز تلاش کریں...',
      mcp: 'MCP سرورز تلاش کریں...',
      sessions: 'آرکائیو شدہ سیشنز تلاش کریں...'
    },
    closeSettings: 'سیٹنگز بند کریں',
    exportConfig: 'کنفیگ ایکسپورٹ کریں',
    importConfig: 'کنفیگ امپورٹ کریں',
    resetToDefaults: 'ڈیفالٹس پر ری سیٹ کریں',
    resetConfirm: 'تمام سیٹنگز کو OpenAmer ڈیفالٹس پر ری سیٹ کریں؟',
    exportFailed: 'ایکسپورٹ ناکام',
    resetFailed: 'ری سیٹ ناکام',
    nav: {
      providers: 'پروائیڈرز',
      providerAccounts: 'اکاؤنٹس',
      providerApiKeys: 'API کیز',
      providerCustomEndpoints: 'کسٹم اینڈ پوائنٹس',
      gateway: 'گیٹ وے',
      apiKeys: 'ٹولز اور کیز',
      keybinds: 'کی بورڈ شارٹ کٹس',
      keysTools: 'ٹولز',
      keysSettings: 'ترتیبات',
      mcp: 'MCP',
      archivedChats: 'آرکائیو شدہ چیٹس',
      about: 'بارے میں',
      billing: 'بلنگ',
      notifications: 'اطلاعات',
      plugins: 'پلگ انز',
      groups: {
        chat: 'چیٹ اور جوابات',
        connect: 'رسائی اور کلیدیں',
        behavior: 'طرزِ عمل',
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
        main: 'مرکزی ماڈل',
        fallback: 'متبادل ماڈلز',
        auxiliary: 'معاون ماڈلز',
        subagents: 'ذیلی ایجنٹس',
        moa: 'ایجنٹس کا امتزاج'
      }
    },
    appearance: {
      embedsTitle: 'ان لائن ایمبیڈز',
      embedsDesc:
        'خوبصورت پیش نظارے تیسرے فریقوں کی سائٹس (YouTube, X, …) سے لوڈ ہوتے ہیں۔ پوچھنے پر ہر ایک کی اجازت تک پلیس ہولڈر دکھایا جاتا ہے؛ ہمیشہ انہیں خودکار طور پر لوڈ کرتا ہے؛ بند رکھنے پر سادہ لنکس رہتے ہیں۔',
      embedsAsk: 'پوچھیں',
      embedsAlways: 'ہمیشہ',
      embedsOff: 'بند',
      product: 'پروڈکٹ',
      productDesc: 'صاف اور آسان زبان میں ٹول کی سرگرمیوں کے مختصر خلاصے۔',
      technical: 'ٹیکنیکل',
      technicalDesc: 'خام ٹول آرگومنٹس/نتائج اور کم سطحی تفصیلات شامل کریں۔',
      themeTitle: 'تھیم',
      themeDesc: 'صرف ڈیسک ٹاپ پیلیٹس۔ منتخب موڈ ان کے اوپر لاگو کیا جاتا ہے۔',
      installTitle: 'VS Code سے انسٹال کریں',
      installDesc:
        'مارکیٹ پلیس ایکسٹینشن آئی ڈی پیسٹ کریں (مثلاً dracula-theme.theme-dracula) تاکہ اس کا کلر تھیم ڈیسک ٹاپ پیلیٹ میں تبدیل کیا جا سکے۔',
      installButton: 'انسٹال کریں',
      installing: 'انسٹال ہو رہا ہے…',
      installError: 'یہ تھیم انسٹال نہیں ہو سکی۔',
      removeTheme: 'تھیم ہٹائیں',
      importedBadge: 'درآمد شدہ',
      pet: {
        title: 'پیٹ',
        intro:
          'ایک متحرک پیٹ ڈیکس ماسکاٹ اپنائیپ کے اوپر تیرے اور اپنائیپ کی کام کا ردِعمل دے — ٹولز چلتے ہوں تو دوڑے، کامیابی پر خوشی منائے اور خرابی پر ناراض ہو۔',
        restartHint:
          'پیٹ کو تیزی سے دوبارہ چلانے کی ضرورت ہے — چلتی ایپ اس سے پہلے شروع کی گئی تھی۔ OpenAmer بند کرکے دوبارہ کھولیں، پھر یہاں واپس آئیں۔',
        on: 'آن',
        off: 'آف',
        scaleTitle: 'سائز',
        scaleDesc: 'تیرے متحرک ماسکاٹ کا سائز تبدیل کریں۔ تبدیلی فوراً ہر جگہ لاگو ہو جاتی ہے۔',
        roamTitle: 'آزادانہ چلنا',
        roamDesc: 'فارغ رہنے کے دوران پیٹ کو خود کو ونڈو میں تھوڑا بھٹکنے دیں۔',
        chooseTitle: 'پیٹ منتخب کریں',
        chooseDesc: 'منتخب کرنے سے پیٹ ضروری ہو تو نصب ہوجاتا ہے اور فعال ہوجاتا ہے۔',
        searchPlaceholder: 'پیٹ تلاش کریں…',
        unreachable: 'پیٹ ڈیکس گیلری تک رسائی نہیں ہو سکی۔ اپنا کنکشن دیکھیں اور یہ صفحہ دوبارہ کھولیں۔',
        installedTag: 'نصب ہوا',
        generatedTag: 'پیدا کیا گیا',
        deleteBody: 'اس سے پیٹ ہمیشہ کے لیے حذف ہو جائے گا — اسے دوبارہ نصب نہیں کیا جا سکتا۔',
        deleteConfirm: 'حذف کریں',
        renameTitle: 'پیٹ کا نام بدلیں',
        renamePlaceholder: 'اپنے پیٹ کا نام رکھیں',
        renameSave: 'محفوظ کریں',
        noneAvailable: 'ابھی آن کرنے کے لیے کوئی پیٹ دستیاب نہیں۔',
        turnOnFailed: 'پیٹ آن نہیں کر سکے۔',
        turnOffFailed: 'پیٹ آف نہیں کر سکے۔',
        noMatch: query => `کوئی پالتو جانور "${query}" سے مطابقت نہیں رکھتا۔`,
        countCapped: (cap, total) => `${cap} از ${total} دکھایا جا رہا ہے — محدود کرنے کے لیے ٹائپ کریں۔`,
        count: n => `${n} پالتو جانور ${n === 1 ? '' : 's'}۔`,
        uninstall: name => `ان انسٹال کریں ${name}`,
        delete: name => `حذف کریں ${name}`,
        deleteTitle: name => `کیا ${name} کو حذف کریں؟`,
        rename: name => `نام تبدیل کریں ${name}`,
        exportPet: name => `برآمد کریں ${name}`,
        adoptFailed: slug => `${slug} کو اپنانے میں ناکامی`,
        uninstallFailed: slug => `${slug} کو ان انسٹال کرنے میں ناکامی`,
        renameFailed: slug => `${slug} کا نام تبدیل کرنے میں ناکامی`,
        exportFailed: slug => `${slug} کو ایکسپورٹ کرنے میں ناکامی`
      },
      title: 'ظاہری شکل',
      intro:
        'یہ صرف ڈیسک ٹاپ ڈسپلے ترجیحات ہیں۔ موڈ چمک کو کنٹرول کرتا ہے؛ تھیم ایکسینٹ پیلیٹ اور چیٹ کی سطح کی اسٹائلنگ کو کنٹرول کرتا ہے۔',
      colorMode: 'کلر موڈ',
      colorModeDesc: 'ایک مقررہ موڈ منتخب کریں یا OpenAmer کو اپنی سسٹم سیٹنگ پر عمل کرنے دیں۔',
      toolViewTitle: 'ٹول کال ڈسپلے',
      toolViewDesc: 'پروڈکٹ خام ٹول پے لوڈز کو چھپاتا ہے؛ ٹیکنیکل مکمل ان پٹ/آؤٹ پٹ دکھاتا ہے۔',
      uiScaleTitle: 'UI اسکیل',
      uiScaleDesc: (percent: number) =>
        `پوری ایپ میں متن اور کنٹرولز کو اسکیل کرتا ہے۔ Cmd/Ctrl کے ساتھ +, - اور 0 بھی کام کرتے ہیں۔ موجودہ: ${percent}%۔`,
      translucencyTitle: 'ونڈو شفافیت',
      translucencyDesc: 'پوری ونڈو کے ذریعے اپنا ڈیسک ٹاپ دیکھیں۔ صرف macOS اور Windows کے لیے۔',
      backdropTitle: 'چیٹ بیک ڈراپ',
      backdropDesc: 'گفتگو کے پیچھے مجسمے کی ہلکی تصویر۔',
      embedsReset: (count: number) => `${count} ری سیٹ کریں، اجازت شدہ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `پروفائل ${profile} کے لیے محفوظ کیا گیا — ہر پروفائل اپنی تھیم رکھتا ہے۔`,
      installPlaceholder: 'ناشر.ایکسٹینشن',
      installed: name => `“${name}” انسٹال کر دیا گیا۔`,
      themeDescriptions: {
        cyberpunk: 'سیاہ پر نیون سبز — میٹرکس ٹرمینل',
        ember: 'گرم گہرا سرخ اور کانسی — فورج کا ماحول',
        midnight: 'گہرا نیلا-بنفشی، ٹھنڈے رنگوں کے ساتھ',
        mono: 'صاف گرے اسکیل — سادہ اور مرکوز',
        openamer: 'شیشے جیسے نیوٹرل رنگ، OpenAmer کے نیلے رنگوں کے ساتھ',
        'openamer-2026': 'غیر جانبدار گرے، تقریباً سیاہ ایکشنز، پِل کمپوزر — 2026 کا معیار',
        slate: 'ٹھنڈا سلیٹ نیلا — فوکسڈ ڈویلپر تھیم',
        'openamer-2027': 'تہوں والا کاغذی کینوس، اوبسیڈین گہرا، ایک نیلا اشارہ — 2027 کا معیار'
      },
      themeSearchPlaceholder: 'اپنے تھیمز یا وی ایس کوڈ مارکیٹ پلیس میں تلاش کریں…',
      themeMarketplaceTag: 'وی ایس کوڈ مارکیٹ پلیس سے'
    },
    config: {
      none: 'کوئی نہیں',
      noneParen: '(کوئی نہیں)',
      builtinOnly: 'صرف بلٹ ان',
      notSet: 'سیٹ نہیں',
      commaSeparated: 'کوما سے الگ کردہ قدریں',
      loading: 'OpenAmer کا کنفیگریشن لوڈ ہو رہا ہے...',
      emptyTitle: 'کنفیگر کرنے کے لیے کچھ نہیں',
      emptyDesc: 'اس سیکشن میں قابلِ ترتیب سیٹنگز نہیں ہیں۔',
      failedLoad: 'سیٹنگز لوڈ نہیں ہو سکیں',
      autosaveFailed: 'آٹوسیو ناکام',
      imported: 'کنفیگریشن امپورٹ ہو گیا',
      invalidJson: 'غلط کنفیگریشن JSON',
      keepAwakeTitle: 'کمپیوٹر جاگتا رکھیں',
      keepAwakeDesc:
        'اس مشین کو لمبی یا رات بھر چلنے والے کام جاری رکھنے کے لیے نیند سے روکیں۔ ڈسپلے پھر بھی مدھم ہو سکتا ہے۔'
    },
    credentials: {
      pasteKey: 'کلید چسپاں کریں',
      optional: 'اختیاری',
      enterValueFirst: 'پہلے قدر درج کریں۔',
      couldNotSave: 'کریڈینشل محفوظ نہیں ہو سکا۔',
      remove: 'ہٹائیں',
      getKey: 'کلید حاصل کریں',
      saving: 'محفوظ کیا جا رہا ہے',
      pasteLabelKey: label => `${label} کی (key) پیسٹ کریں`
    },
    about: {
      heading: 'OpenAmer ڈیسک ٹاپ',
      versionUnavailable: 'ورژن دستیاب نہیں',
      updates: 'اپ ڈیٹس',
      checkNow: 'ابھی چیک کریں',
      checking: 'چیک کیا جا رہا ہے…',
      seeWhatsNew: 'نیا کیا ہے دیکھیں',
      updateNow: 'ابھی اپ ڈیٹ کریں',
      releaseNotes: 'ریلیز نوٹس',
      onLatest: 'آپ تازہ ترین ورژن پر ہیں۔',
      installing: 'ایک اپ ڈیٹ ابھی انسٹال ہو رہا ہے۔',
      cantUpdate: 'یہ بلڈ ایپ کے اندر سے خود کو اپ ڈیٹ نہیں کر سکتا۔',
      cantReach: 'ہم اپ ڈیٹ سرور تک رسائی حاصل نہیں کر سکے۔',
      tapCheck: 'اپ ڈیٹس تلاش کرنے کے لیے "ابھی چیک کریں" پر ٹیپ کریں۔',
      justNowSuffix: '· ابھی',
      automaticUpdates: 'خودکار اپ ڈیٹس',
      automaticUpdatesDesc:
        'OpenAmer پس منظر میں خودکار طور پر اپ ڈیٹس چیک کرتا ہے اور تیار ہونے پر آپ کو اطلاع دیتا ہے۔',
      never: 'کبھی نہیں',
      justNow: 'ابھی ہی',
      version: value => `ورژن ${value}`,
      updateReady: count => `ایک نیا اپ ڈیٹ تیار ہے (${count} تبدیلی${count === 1 ? '' : 's'} شامل)۔`,
      lastChecked: age => `آخری بار ${age} کو چیک کیا گیا`,
      branchCommit: (branch, commit) => `برانچ ${branch} · ک밋 ${commit}`,
      minAgo: count => `${count} منٹ پہلے`,
      hoursAgo: count => `${count} گھنٹے پہلے`,
      daysAgo: count => `${count} دن پہلے`
    },
    gateway: {
      modeTitle: 'کنکشن موڈ',
      localTitle: 'مقامی گیٹ وے',
      localDesc: 'localhost پر ایک نجی OpenAmer بیک اینڈ شروع کریں۔ یہ طے شدہ طریقہ ہے اور آف لائن کام کرتا ہے۔',
      inheritTitle: 'طے شدہ گیٹ وے استعمال کریں',
      inheritDesc: 'اس پروفائل کا اوور رائیڈ ہٹا کر طے شدہ کنکشن استعمال کریں۔',
      remoteTitle: 'ریموٹ گیٹ وے',
      remoteDesc: 'اس ڈیسک ٹاپ شیل کو ریموٹ OpenAmer بیک اینڈ سے منسلک کریں۔',
      remoteAuthHint:
        'ہوسٹڈ گیٹ ویز OAuth یا صارف نام اور پاس ورڈ استعمال کرتی ہیں؛ سیلف ہوسٹڈ گیٹ ویز سیشن ٹوکن استعمال کر سکتی ہیں۔',
      cloudDesc:
        'OpenAmer Cloud میں ایک بار سائن ان کریں اور اپنے اکاؤنٹ کے ایجنٹس میں سے منتخب کریں — کوئی URL پیسٹ کرنے کی ضرورت نہیں۔',
      cloudSignIn: 'OpenAmer Cloud میں سائن ان کریں',
      cloudSignedIn: 'OpenAmer Cloud میں سائن ان ہے',
      cloudNeedsSignIn: 'اپنے اکاؤنٹ کے ایجنٹس تلاش کرنے کے لیے OpenAmer Cloud میں سائن ان کریں۔',
      cloudSignedInDesc: 'آپ سائن ان ہیں۔ نیچے سے ایک ایجنٹ منتخب کریں؛ سیشن خودکار طریقے سے تازہ ہوتا رہے گا۔',
      cloudAgentsTitle: 'آپ کے ایجنٹس',
      cloudOrgPickerTitle: 'ایک ادارہ منتخب کریں',
      cloudOrgSelect: 'منتخب کریں',
      cloudOrgChange: 'ادارہ تبدیل کریں',
      cloudLoadingAgents: 'آپ کے ایجنٹس لوڈ ہو رہے ہیں…',
      loading: 'گیٹ وے سیٹنگز لوڈ ہو رہی ہیں...',
      unavailableTitle: 'گیٹ وے سیٹنگز دستیاب نہیں',
      unavailableDesc: 'ڈیسک ٹاپ IPC پل گیٹ وے سیٹنگز فراہم نہیں کرتا۔',
      title: 'گیٹ وے کنکشن',
      envOverride: 'ماحول کا اوور رائیڈ',
      intro:
        'OpenAmer Desktop ڈیفالٹ طور پر اپنا مقامی گیٹ وے شروع کرتا ہے۔ جب آپ چاہیں کہ یہ ایپ کسی دوسری مشین پر یا قابل اعتماد پراکسی کے پیچھے چل رہے OpenAmer بیک اینڈ کو کنٹرول کرے، تو ریموٹ گیٹ وے استعمال کریں۔ اسے اپنا ریموٹ ہوسٹ دینے کے لیے نیچے پروفائل منتخب کریں۔',
      appliesTo: 'اس پر لاگو ہوتا ہے',
      allProfiles: 'تمام پروفائلز',
      defaultConnection: 'ان تمام پروفائلز کے لیے ڈیفالٹ کنکشن جن کی اپنی کوئی اوور رائیڈ نہ ہو۔',
      envOverrideTitle: 'ماحولی متغیرات اس ڈیسک ٹاپ سیشن کو کنٹرول کر رہے ہیں۔',
      envOverrideDesc:
        'نیچے محفوظ سیٹنگ استعمال کرنے کے لیے OPENAMER_DESKTOP_REMOTE_URL اور OPENAMER_DESKTOP_REMOTE_TOKEN کو unset کریں۔',
      cloudNoAgents: {
        before: 'اس اکاؤنٹ پر کوئی ایجنٹ نہیں ملا۔ ایک بنائیں',
        linkText: 'OpenAmer پورٹل',
        after: '، پھر تازہ کریں۔'
      },
      cloudRefresh: 'تازہ کریں',
      cloudConnect: 'جڑیں',
      cloudConnecting: 'جڑ رہا ہے…',
      cloudDiscoverFailed: 'آپ کے OpenAmer Cloud ایجنٹس لوڈ نہیں ہو سکے',
      cloudConnectFailed: 'اس ایجنٹ سے رابطہ نہیں ہو سکا',
      cloudSignInFailed: 'OpenAmer Cloud میں سائن ان ناکام',
      cloudSignedOutTitle: 'OpenAmer Cloud سے سائن آؤٹ ہو گیا',
      cloudSignedOutMessage: 'OpenAmer Cloud سیشن صاف کر دیا گیا۔',
      cloudConnectedTitle: 'جڑ گیا',
      cloudConnectedPill: 'جڑ گیا',
      cloudAgentProvisioning: 'فراہم کیا جا رہا ہے…',
      remoteUrlTitle: 'ریموٹ URL',
      remoteUrlDesc: 'ریموٹ ڈیش بورڈ بیک اینڈ کے لیے بیس URL۔ پاتھ پریفکس کی مدد سے ہوتی ہے، مثلاً /openamer۔',
      probing: 'یہ گیٹ وے کس طریقے سے تصدیق کرتا ہے، چیک کیا جا رہا ہے…',
      probeError: 'اس گیٹ وے تک ابھی رسائی نہیں ہو سکی۔ URL چیک کریں — جواب آنے کے بعد تصدیق کا طریقہ دکھائی دے گا۔',
      signedIn: 'سائن ان ہو گیا',
      signIn: 'سائن ان کریں',
      enterUrlFirst: 'پہلے ریموٹ URL درج کریں۔',
      restartingTitle: 'گیٹ وے کا کنکشن دوبارہ شروع ہو رہا ہے',
      savedTitle: 'گیٹ وے کی ترتیبات محفوظ ہو گئیں',
      restartingMessage: 'OpenAmer Desktop محفوظ ترتیبات کے ذریعے دوبارہ جڑے گا — شیل کھلا رہے گا۔',
      savedMessage: 'اگلی ریسٹارٹ کے لیے محفوظ ہے۔',
      reachableTitle: 'ریموٹ گیٹ وے تک رسائی ممکن ہے',
      signedOutTitle: 'سائن آؤٹ ہو گیا',
      signedOutMessage: 'ریموٹ گیٹ وے کا سیشن صاف کر دیا گیا۔',
      failedLoad: 'گیٹ وے کی ترتیبات لوڈ نہیں ہو سکیں',
      signInFailed: 'سائن اِن ناکام',
      signOutFailed: 'سائن آؤٹ ناکام',
      testFailed: 'ریموٹ گیٹ وے کا ٹیسٹ ناکام',
      applyFailed: 'گیٹ وے کی ترتیبات لاگو نہیں ہو سکیں',
      saveFailed: 'گیٹ وے کی ترتیبات محفوظ نہیں ہو سکیں',
      sshTitle: 'SSH کے ذریعے جڑیں',
      sshDesc:
        'OpenAmer ریموٹ میں SSH کے ذریعے چلتا ہے اور اس ایپ کے لیے ٹونل کیا جاتا ہے — شروع کرنے یا خود کو expose کرنے کی ضرورت نہیں۔ ہوسٹ تک کلید پر مبنی SSH رسائی درکار ہے۔',
      sshTrustHint: 'پہلی بار دیا گیا ہوسٹ کلید قابلِ اعتماد اور pin شدہ ہے؛ بعد کی تبدیلیاں قبول نہیں کی جاتیں۔',
      sshHostTitle: 'ہوسٹ',
      sshHostDesc: 'user@host، یا ~/.ssh/config کا Host ایلیاس۔',
      sshHostPick: 'ہوسٹ منتخب کریں…',
      signOut: 'سائن آؤٹ',
      authTitle: 'تصدیق',
      authSignedInPassword:
        'یہ گیٹوے کے لیے صارف نام اور پاس ورڈ استعمال ہوتا ہے۔ آپ سائن اِن ہیں؛ سیشن خودکار طور پر تازہ ہوتا ہے۔',
      authSignedInOauth: 'یہ گیٹوے OAuth استعمال کرتا ہے۔ آپ سائن اِن ہیں؛ سیشن خودکار طور پر تازہ ہوتا ہے۔',
      authNeedsPassword:
        'یہ گیٹوے کے لیے صارف نام اور پاس ورڈ استعمال ہوتا ہے۔ اس ڈیسک ٹاپ کو مجاز بنانے کے لیے سائن اِن کریں۔',
      tokenTitle: 'سیشن ٹوکن',
      tokenDesc: 'REST اور WebSocket رسائی کے لیے ڈیش بورڈ کا سیشن ٹوکن۔ محفوظ ٹوکن برقرار رکھنے کے لیے خالی چھوڑیں۔',
      savedToken: 'محفوظ',
      pasteSessionToken: 'سیشن ٹوکن چسپاں کریں',
      testRemote: 'ریموٹ آزمائیں',
      saveForRestart: 'اگلی ری سٹارٹ کے لیے محفوظ کریں',
      saveAndReconnect: 'محفوظ کریں اور دوبارہ جڑیں',
      diagnostics: 'تشخیصات',
      diagnosticsDesc: 'اپنے فائل مینیجر میں `desktop.log` دکھائیں — یہ گیٹوے کے شروع نہ ہونے پر کارآمد ہوتا ہے۔',
      openLogs: 'لاگز کھولیں',
      incompleteTitle: 'ریموٹ گیٹوے ناقص ہے',
      incompleteSignIn: 'ریموٹ پر منتقل ہونے سے پہلے ریموٹ URL درج کریں اور سائن اِن کریں۔',
      incompleteToken: 'ریموٹ پر منتقل ہونے سے پہلے ریموٹ URL اور سیشن ٹوکن درج کریں۔',
      incompleteSignInTest: 'آزمائش سے پہلے ریموٹ URL درج کریں اور سائن اِن کریں۔',
      incompleteTokenTest: 'آزمائش سے پہلے ریموٹ URL اور سیشن ٹوکن درج کریں۔',
      sshHostPickTitle: 'ہوسٹ',
      sshHostPickDesc: '~/.ssh/config کا ہوسٹ ایلیاس، یا خود لکھنے کے لیے Custom',
      sshHostCustom: 'Custom (خود لکھیں)…',
      sshUserTitle: 'صارف',
      sshUserDesc: 'خالی = ~/.ssh/config یا آپ کا موجودہ صارف',
      sshUserPlaceholder: '~/.ssh/config سے',
      sshPortTitle: 'پورٹ',
      sshPortDesc: 'خالی = 22 یا ~/.ssh/config کا پورٹ',
      sshKeyTitle: 'شناختی فائل',
      sshKeyDesc: 'نجی کلید کا راستہ۔ خالی = ssh-agent یا ~/.ssh/config',
      sshOpenAmerPathTitle: 'OpenAmer کا راستہ (اختیاری)',
      sshOpenAmerPathDesc: 'ریموٹ openamer بائنری کا مکمل راستہ۔ خالی = خودکار طریقے سے تشخیص',
      sshOpenAmerPathPlaceholder: 'خودکار طریقے سے تشخیص',
      sshTestConnection: 'SSH آزمائیں',
      sshConnect: 'جڑیں',
      sshButtonsHint: 'محفوظ کرنے سے تبدیلی اگلی بار ایپلائی ہوگی۔ جڑنے سے ابھی دوبارہ کنکشن ہوگا۔',
      sshIncompleteHost: 'جڑنے سے پہلے SSH ہوسٹ درج کریں۔',
      sshErrUnreachable: 'SSH کے ذریعے اس ہوسٹ تک رسائی نہیں ہو سکی۔ ہوسٹ، پورٹ اور اپنا نیٹ ورک دیکھیں۔',
      sshErrAuth:
        'SSH تصدیق ناکام ہوئی۔ اپنی کلید ssh-agent میں لوڈ کریں (ssh-add) یا ~/.ssh/config میں IdentityFile مقرر کریں — OpenAmer ssh کو نان۔ انٹرایکٹیو طریقے سے چلاتا ہے۔',
      sshErrHostKey:
        'گزشتہ آخری بار جڑنے کے بعد سے ہوسٹ کلید تبدیل ہوئی ہے۔ تصدیق کریں کہ یہ متوقع ہے، پھر ssh-keygen -R <host> چلائیں اور دوبارہ جڑیں۔',
      sshErrNotInstalled:
        'OpenAmer ریموٹ ہوسٹ پر انسٹال نہیں ہے۔ اسے وہاں انسٹال کریں (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) یا OpenAmer کا راستہ مقرر کریں۔',
      sshErrPlatform:
        'ریموٹ پلیٹ فارم غیر معاون ہے۔ OpenAmer ڈیسک ٹاپ SSH موڈ Linux، macOS اور Windows ریموٹ ہوسٹس کے لیے دستیاب ہے۔',
      sshErrTimeout: 'SSH کنکشن کا وقت ختم ہو گیا۔ ہوسٹ تک رسائی ممکن نہ ہو یا وہ سو رہا ہو۔',
      sshErrUpdateRequired: 'ڈیسک ٹاپ SSH سے کنکشن کرنے سے پہلے ریموٹ ہوسٹ پر OpenAmer اپ ڈیٹ کریں۔',
      sshErrUnknown: 'SSH کنکشن ناکام۔',
      profileConnection: profile =>
        `کنکشن صرف تب استعمال ہوتا ہے جب “${profile}” فعال پروفائل ہو۔ اوور رائیڈ ختم کرنے کے لیے 'Use default gateway' منتخب کریں۔`,
      cloudTitle: 'OpenAmer کلاؤڈ',
      cloudSignInTitle: 'OpenAmer کلاؤڈ',
      cloudOrgRole: role => `رول: ${role}`,
      cloudConnectedTo: name => `${name} سے منسلک ہے۔`,
      cloudStatusLabel: status => `حالت: ${status}`,
      signInWith: provider => `${provider} کے ساتھ سائن ان کریں`,
      authNeedsOauth: provider =>
        `یہ گیٹ وے OAuth استعمال کرتا ہے۔ اس ڈیسک ٹاپ ایپ کو مجاز بنانے کے لیے ${provider} کے ساتھ سائن ان کریں۔`,
      existingToken: value => `موجودہ ٹوکن ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} سے منسلک ہے${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `قابل رسائی: ${host} (${platform}) — OpenAmer مل گیا`
    },
    envActions: {
      credentialActions: 'اسنادی اقدامات',
      manageInKeys: 'API Keys میں منظم کریں',
      docs: 'دستاویزات',
      hideValue: 'قدر چھپائیں',
      revealValue: 'قدر ظاہر کریں',
      replace: 'تبدیل کریں',
      set: 'مقرر کریں',
      clear: 'صاف کریں',
      actionsFor: label => `${label} کے لیے اقدامات`
    },
    mcp: {
      reloadFailed: 'MCP دوبارہ لوڈ نہیں ہو سکا',
      savedTitle: 'MCP سرور محفوظ ہو گیا',
      newServer: 'نیا سرور',
      reload: 'MCP دوبارہ لوڈ کریں',
      reloading: 'دوبارہ لوڈ ہو رہا ہے...',
      emptyTitle: 'کوئی MCP سرور نہیں',
      emptyDesc: 'MCP ٹولز ظاہر کرنے کے لیے stdio یا HTTP سرور شامل کریں۔',
      disabled: 'غیر فعال',
      editServer: 'سرور میں ترمیم کریں',
      name: 'نام',
      serverJson: 'سرور JSON',
      remove: 'ہٹائیں',
      saveServer: 'سرور محفوظ کریں',
      test: 'کنکشن آزمائیں',
      testing: 'آزمائی جا رہی ہے...',
      testFailed: 'کنکشن ناکام',
      tabServers: 'سرورز',
      tabCatalog: 'کیٹلاگ',
      catalogLoading: 'MCP کیٹلاگ لوڈ ہو رہا ہے...',
      catalogLoadFailed: 'MCP کیٹلاگ لوڈ نہیں ہو سکا',
      loading: 'MCP سرورز لوڈ ہو رہے ہیں...',
      failedLoad: 'MCP کنفیگ لوڈ نہیں ہو سکی',
      nameRequiredTitle: 'نام درکار ہے',
      nameRequiredMessage: 'اس MCP سرور کو کنفیگ کلید دیں۔',
      objectRequired: 'سرور کنفیگ JSON آبجیکٹ ہونی چاہیے',
      invalidJson: 'غیر درست MCP JSON',
      saveFailed: 'محفوظ کرنا ناکام',
      removeFailed: 'ہٹانا ناکام',
      gatewayUnavailableTitle: 'گیٹ وے دستیاب نہیں',
      gatewayUnavailableMessage: 'MCP دوبارہ لوڈ کرنے سے پہلے گیٹ وے سے دوبارہ کنکٹ کریں۔',
      reloadedTitle: 'MCP ٹولز دوبارہ لوڈ ہو گئے',
      reloadedMessage: 'نئے ٹول اسکیماز نئے ٹرنز پر لاگو ہوتی ہیں۔',
      catalogEmpty: 'کوئی کیٹلاگ اندراجات دستیاب نہیں۔',
      catalogInstalled: 'نصب ہو چکا ہے',
      catalogEnabled: 'فعال ہے',
      catalogNeedsInstall: 'تعمیر درکار ہے',
      catalogInstall: 'نصب کریں',
      catalogInstalling: 'نصب ہو رہا ہے...',
      catalogEnvRequired: 'نصب سے پہلے مطلوبہ قدریں بھریں۔',
      statusConnecting: 'جڑ رہا ہے…',
      statusNeedsAuth: 'تصدیق درکار ہے',
      statusError: 'خرابی',
      statusOff: 'بند',
      allServers: 'تمام سرورز',
      authenticatedTitle: 'تصدیق شدہ',
      waitingForBrowser: 'براؤزر کا انتظار ہے…',
      authenticate: 'تصدیق کریں',
      unsavedConnect: 'غیر محفوظ — رابطے کے لیے mcp.json محفوظ کریں۔',
      noOutput: 'ابھی کوئی نتیجہ نہیں۔',
      savedMessage: name => `${name} MCP دوبارہ لوڈ ہونے کے بعد لاگو ہوتا ہے۔`,
      testOk: count => `منسلک — ${count} ٹول${count === 1 ? '' : 's'} دستیاب`,
      enableServer: name => `${name} فعال کریں`,
      disableServer: name => `${name} غیر فعال کریں`,
      serverEnabled: name => `${name} فعال — نئے سیشنز پر لاگو ہوتا ہے۔`,
      serverDisabled: name => `${name} غیر فعال — نئے سیشنز پر لاگو ہوتا ہے۔`,
      toggleFailed: name => `${name} کو ٹوگل کرنے میں ناکامی`,
      catalogInstallStarted: name => `${name} انسٹال ہو رہا ہے... مکمل ہونے پر نئے سیشنز پر لاگو ہوگا۔`,
      catalogInstallFailed: name => `${name} انسٹال کرنے میں ناکامی`,
      catalogEnvPrompt: name => `${name} کے لیے اسناد درکار ہیں`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} فعال`,
      authenticatedMessage: (server, count) => `${server}: ${count} ٹولز`,
      enableTool: tool => `${tool} فعال کریں`,
      disableTool: tool => `${tool} غیر فعال کریں`
    },
    keys: {
      loading: 'API کلیدیں اور اسناد لوڈ ہو رہی ہیں...',
      failedLoad: 'API کلیدیں لوڈ نہیں ہو سکیں',
      empty: 'اس قسم میں ابھی کچھ ترتیب نہیں کیا گیا۔'
    },
    model: {
      loading: 'ماڈل کی ترتیب لوڈ ہو رہی ہے...',
      appliesDesc: 'نئے سیشنز پر لاگو ہوتا ہے۔ فعال چیٹ تیزی سے تبدیل کرنے کے لیے کمپوزر میں ماڈل پکر استعمال کریں۔',
      provider: 'فراہم کنندہ',
      model: 'ماڈل',
      applying: 'لاگو ہو رہا ہے...',
      defaultsLabel: 'ڈیفالٹس',
      reasoning: 'استدلال',
      reasoningOff: 'بند',
      defaultsFailed: 'ماڈل ڈیفالٹس محفوظ نہیں ہو سکے',
      auxiliaryTitle: 'معاون ماڈلز',
      resetAllToMain: 'سب کو بنیادی پر ری سیٹ کریں',
      auxiliaryDesc:
        'مددگار کاموں کے لیے بنیادی ماڈل استعمال ہوتا ہے۔ کسی بھی کام کے لیے الگ ماڈل مقرر کر کے اسے بدل سکتے ہیں۔',
      setToMain: 'بنیادی پر سیٹ کریں',
      change: 'تبدیل کریں',
      autoUseMain: 'خودکار · بنیادی ماڈل استعمال کریں',
      providerDefault: '(فراہم کنندہ کا ڈیفالٹ)',
      fallbackAdd: 'فالبیک شامل کریں',
      fallbackEmpty: 'کوئی فالبیک ماڈل نہیں — ناکامی کی صورت میں ڈیفالٹ ماڈل استعمال ہوگا۔',
      notInCatalog: 'اس فراہم کنندہ کی ماڈل فہرست میں نہیں ہے — درخواستیں بیک اپ ماڈل پر جا سکتی ہیں۔',
      tasks: {
        vision: {
          label: 'ویژن',
          hint: 'تصویر کا تجزیہ'
        },
        web_extract: {
          label: 'ویب سے نکالیں',
          hint: 'صفحے کا خلاصہ'
        },
        compression: {
          label: 'کمپریشن',
          hint: 'کنٹیکسٹ کمپیکشن'
        },
        skills_hub: {
          label: 'مہارتیں کا مرکز',
          hint: 'مہارت تلاش'
        },
        approval: {
          label: 'منظوری',
          hint: 'ذہانت آٹو منظوری'
        },
        mcp: {
          hint: 'MCP ٹول راؤٹنگ',
          label: 'MCP'
        },
        title_generation: {
          label: 'ٹائٹل تیاری',
          hint: 'سیشن ٹائٹلز'
        },
        curator: {
          label: 'کیوریٹر',
          hint: 'مہارتوں کے استعمال کا جائزہ'
        }
      },
      moaDesc:
        'نامزد پریسیٹس ترتیب دیں جو مکسچر آف ایجنٹس پرووائیڈر کے تحت ماڈلز کے طور پر ظاہر ہوں۔ ایگریگیٹر فعال ماڈل ہے — یہ ٹول لوپ کا ہر مرحلہ چلاتا ہے اور رن کی زیادہ تر لاگت اس کے پرووائیڈر کو بل کی جاتی ہے۔',
      staleAux: (count, names, provider) =>
        `${count} معاون کام${count === 1 ? '' : 's'} (${names}) اب بھی ${provider} پر چلتا ہے، آپ کے مرکزی ماڈل پر نہیں۔`,
      otherProviders: 'دیگر پرووائیڈرز',
      setDefault: 'ڈیفالٹ مقرر کریں',
      addPreset: 'پریسیٹ شامل کریں',
      addReference: 'ریفنس ماڈل شامل کریں',
      aggregator: 'ایگریگیٹر'
    },
    providers: {
      connectAccount: 'اکاؤنٹ جوڑیں',
      haveApiKey: 'کیا آپ کے پاس API کی ہے؟',
      intro:
        'سائن اِن کریں — کاپی کرنے کے لیے کوئی API کی نہیں۔ OpenAmer ایپ کے اندر آپ کے لیے براؤزر سائن ان چلا دیتا ہے۔',
      connected: 'جڑ گیا',
      collapse: 'گھٹائیں',
      connectAnother: 'ایک اور فراہم کنندہ جوڑیں',
      otherProviders: 'دوسرے فراہم کنندے',
      disconnect: 'لنک منقطع کریں',
      disconnectInTerminal: 'disconnect کریں (ٹرمینل میں حذف کا کمانڈ چلاتا ہے)',
      removedTitle: 'اکاؤنٹ حذف کر دیا گیا',
      noProviderKeys: 'کسی فراہم کنندہ کی کوئی API کیز دستیاب نہیں۔',
      searchKeys: 'فراہم کنندگان تلاش کریں…',
      noKeysMatch: 'آپ کی تلاش سے کوئی فراہم کنندہ مطابقت نہیں رکھتا۔',
      localEndpoint: {
        title: 'مقامی / اپنیٹ پوائنٹ',
        description: 'OpenAmer کو کسی بھی OpenAI-مطابق اینڈ پوائنٹ سے جوڑیں (Zyphra, vLLM, llama.cpp, Ollama, وغیرہ)۔'
      },
      loading: 'فراہم کنندگان لوڈ ہو رہے ہیں...',
      removeConfirm: provider => `${provider} کو ختم کریں؟`,
      removeExternalGeneric: provider => `${provider} اپنی CLI کے ذریعے منظم ہوتا ہے — اسے وہیں سے ہٹائیں۔`,
      removeKeyManaged: provider => `${provider} کو API کلید سے ترتیب دیا جاتا ہے۔ اسے API کلیدیں سے ہٹائیں۔`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} کو منقطع کریں؟ یہ کریڈنشل ختم کرنے کے لیے ٹرمینل میں "${command}" چلائے گا۔`,
      removeTerminalRunning: provider => `ٹرمینل میں ${provider} منقطع کرنے کا عمل جاری ہے…`,
      removedMessage: provider => `${provider} ہٹا دیا گیا۔`,
      failedRemove: provider => `${provider} کو ختم نہیں کیا جا سکا`
    },
    sessions: {
      loading: 'آرکائیو شدہ نشستیں لوڈ ہو رہی ہیں…',
      archivedTitle: 'آرکائیو شدہ نشستیں',
      emptyArchivedTitle: 'کچھ بھی آرکائیو نہیں',
      emptyArchivedDesc: 'چیٹ کو یہاں چھپانے کے لیے آرکائیو کریں۔',
      unarchive: 'آرکائیو سے ہٹائیں',
      deletePermanently: 'ہمیشہ کے لیے حذف کریں',
      restored: 'بحال ہو گیا',
      autoArchiveTitle: 'پرانی چیٹس خودکار طور پر آرکائیو کریں',
      autoArchiveDesc:
        'ان چیٹس کو خودکار طور پر آرکائیو کریں جنہیں آپ نے کئی دنوں سے نہیں چھوا۔ پن شدہ چیٹس کبھی آرکائیو نہیں ہوتیں اور کچھ بھی حذف نہیں ہوتا — آرکائیو شدہ چیٹس صرف یہاں منتقل ہو جاتی ہیں۔',
      autoArchiveDaysLabel: 'آرکائیو کریں اس کے بعد',
      autoArchiveDaysUnit: 'دن غیر فعال رہنے کے بعد',
      autoArchiveFailed: 'خودکار آرکائیو اپ ڈیٹ نہیں ہو سکا',
      defaultDirTitle: 'ڈیفالٹ پروجیکٹ ڈائریکٹری',
      defaultDirDesc:
        'اگر آپ دوسرا فولڈر منتخب نہ کریں تو نئے سیشن اسی فولڈر سے شروع ہوں گے۔ ہوم ڈائریکٹری استعمال کرنے کے لیے اسے خالی رہنے دیں۔',
      change: 'تبدیل کریں',
      choose: 'منتخب کریں',
      clear: 'صاف کریں',
      notSet: 'غیر مقرر',
      failedLoad: 'آرکائیو شدہ سیشن لوڈ نہیں ہو سکے',
      unarchiveFailed: 'آرکائیو ہٹانا ناکام',
      deleteFailed: 'حذف کرنا ناکام',
      updateDirFailed: 'ڈیفالٹ ڈائریکٹری اپ ڈیٹ نہیں ہو سکی',
      clearDirFailed: 'ڈیفالٹ ڈائریکٹری صاف نہیں ہو سکی',
      archivedIntro:
        'آرکائیو شدہ چیٹس سائیڈ بار سے چھپی ہوتی ہیں لیکن ان کے تمام پیغامات محفوظ رہتے ہیں۔ کسی چیٹ کو آرکائیو کرنے کے لیے سائیڈ بار میں Ctrl/⌘-کلک کریں۔',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" کو مستقل طور پر حذف کریں؟ اسے واپس نہیں لایا جا سکتا۔`,
      defaultDirUpdated:
        'ڈیفالٹ پروجیکٹ ڈائریکٹری اپ ڈیٹ ہو گئی ہے — اسے لاگو کرنے کے لیے نئی چیٹ (Ctrl/⌘+N) شروع کریں',
      defaultsTo: label => `ڈیفالٹ طور پر ${label} ہے۔`
    },
    toolsets: {
      loadingConfig: 'کنفیگریشن لوڈ ہو رہی ہے',
      savedTitle: 'کلائنٹ سند محفوظ ہو گئی',
      removedTitle: 'کلائنٹ سند حذف کر دی گئی',
      set: 'مقرر کریں',
      notSet: 'غیر مقرر',
      selectedTitle: 'فراہم کنندہ منتخب ہو گیا',
      failedLoad: 'ٹول کنفیگریشن لوڈ نہیں ہو سکی',
      noProviderOptions:
        'اس ٹول سیٹ میں کوئی پرووائیڈر کے اختیارات نہیں ہیں — اسے فعال کریں اور یہ آپ کی موجودہ ترتیب کے ساتھ کام کرے گا۔',
      noProviders: 'اس ٹول سیٹ کے لیے اس وقت کوئی پرووائیڈر دستیاب نہیں ہیں۔',
      ready: 'تیار',
      needsSignIn: 'سائن اِن درکار',
      needsSetup: 'سیٹ اپ درکار',
      openamerIncluded: 'OpenAmer سبسکرپشن کے ساتھ شامل — فعال کرنے کے لیے OpenAmer پورٹل میں سائن اِن کریں۔',
      openamerAuthNeededTitle: 'OpenAmer پورٹل میں سائن اِن کریں',
      openamerAuthSignIn: 'سائن اِن کریں',
      openamerAuthDoneTitle: 'OpenAmer پورٹل منسلک ہے',
      openamerAuthDoneMessage: 'آپ کے سبسکرپشن بیک اینڈز اب فعال ہیں۔',
      openamerAuthFailed: 'OpenAmer پورٹل میں سائن اِن مکمل نہیں ہوا',
      noApiKeyRequired: 'کسی API کلید کی ضرورت نہیں۔',
      postSetupInstalledHint: 'نصب ہو گیا۔ دوبارہ سیٹ اپ صرف اس صورت میں چلائیں جب کچھ خراب ہو۔',
      postSetupRun: 'سیٹ اپ چلائیں',
      postSetupRerun: 'سیٹ اپ دوبارہ چلائیں',
      postSetupInstalled: 'نصب ہو گیا',
      postSetupRunning: 'نصب ہو رہا ہے…',
      postSetupStarting: 'شروع ہو رہا ہے…',
      postSetupCompleteTitle: 'سیٹ اپ مکمل',
      postSetupErrorTitle: 'سیٹ اپ خرابیوں کے ساتھ مکمل ہوا',
      webCapabilityUnset: 'سیٹ نہیں ہوا',
      webUseForSearch: 'تلاش کے لیے استعمال کریں',
      webUseForExtract: 'نکالنے کے لیے استعمال کریں',
      webUsedForSearch: 'تلاش کا بیک اینڈ',
      webUsedForExtract: 'نکالنے کا بیک اینڈ',
      loadingModels: 'ماڈل کیٹلاگ لوڈ ہو رہی ہے...',
      modelSectionTitle: 'ماڈل',
      modelInUse: 'استعمال میں',
      modelDefault: 'ڈیفالٹ',
      modelInactiveHint: 'اس کا ماڈل تبدیل کرنے سے پہلے یہ بیک اینڈ منتخب کریں۔',
      modelSelectedTitle: 'ماڈل منتخب ہو گیا',
      terminalBackend: {
        sectionTitle: 'ایگزیکیوشن بیک اینڈ',
        loading: 'ایگزیکیوشن بیک اینڈز چیک ہو رہے ہیں…',
        failedLoad: 'ٹرمینل بیک اینڈز لوڈ نہیں ہو سکے',
        ready: 'تیار',
        needsSetup: 'سیٹ اپ درکار',
        unavailable: 'دستیاب نہیں',
        inUse: 'استعمال میں',
        selectedTitle: 'بیک اینڈ منتخب ہو گیا',
        needsSetupHint: 'آپ اب یہ بیک اینڈ منتخب کر سکتے ہیں — سیٹ اپ مکمل ہونے تک کمانڈز ناکام رہیں گی۔',
        selectedMessage: backend => `ٹرمینل کمانڈز اب ${backend} کے ذریعے چلیں گی۔ نئے سیشنز پر لاگو ہوگا۔`,
        failedSelect: backend => `${backend} منتخب کرنے میں ناکامی`
      },
      savedMessage: key => `${key} اپ ڈیٹ ہو گیا۔`,
      removedMessage: key => `${key} ہٹا دیا گیا۔`,
      failedSave: key => `${key} محفوظ کرنے میں ناکامی`,
      failedRemove: key => `${key} ختم کرنے میں ناکامی`,
      failedReveal: key => `${key} ظاہر کرنے میں ناکامی`,
      removeConfirm: key => `.env سے ${key} کو ختم کریں؟`,
      selectedMessage: provider => `${provider} اب فعال ہے۔`,
      failedSelect: provider => `${provider} منتخب کرنے میں ناکامی`,
      openamerAuthNeededMessage: provider =>
        `${provider} محفوظ ہے لیکن OpenAmer Portal میں سائن اِن کرنے تک فعال نہیں ہوگا۔`,
      postSetupHint: step =>
        `اس بیک اینڈ کو ایک بار انسٹالیشن (${step}) کی ضرورت ہے۔ یہ اس مشین پر چلتا ہے — جس میں چند منٹ لگ سکتے ہیں۔`,
      postSetupCompleteMessage: step => `${step} انسٹال ہو گیا۔`,
      postSetupErrorMessage: step => `${step} لاگ چیک کریں۔`,
      postSetupFailed: step => `${step} سیٹ اپ چلانے میں ناکامی`,
      webSearchActive: backend => `تلاش: ${backend}`,
      webExtractActive: backend => `نکالیں: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} اب ویب ${capability} سنبھالتا ہے۔`,
      failedSelectCapability: provider => `${provider} سیٹ کرنے میں ناکامی`,
      modelCount: count => `${count} ماڈل${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} نئی سیشنز پر لاگو ہوتا ہے۔`,
      failedSelectModel: model => `${model} منتخب کرنے میں ناکامی`
    },
    modeOptions: {
      light: {
        label: 'لائٹ',
        description: 'روشن ڈیسک ٹاپ سطحیں'
      },
      dark: {
        label: 'ڈارک',
        description: 'کم چمک والا ورک اسپیس'
      },
      system: {
        label: 'سسٹم',
        description: 'OS کی ظاہری شکل پر عمل کریں'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'کسٹم اینڈ پوائنٹس',
      delete: 'اینڈ پوائنٹ حذف کریں',
      emptyTitle: 'کوئی کسٹم اینڈ پوائنٹ نہیں',
      emptyDesc: 'نیچے OpenAI کے ساتھ ہم آہنگ اینڈ پوائنٹ شامل کریں۔',
      providerId: 'فراہم کنندہ ID',
      endpointUrl: 'اینڈ پوائنٹ URL',
      defaultModel: 'ڈیفالٹ ماڈل',
      apiKey: 'API کلید',
      useForNewChats: 'نئی چیٹس کے لیے استعمال کریں',
      discover: 'ماڈلز دریافت کریں',
      newEndpoint: 'نیا اینڈ پوائنٹ'
    },
    computerUse: {
      checking: 'کمپیوٹر استعمال کی حیثیت چیک ہو رہی ہے…',
      installHint: 'اس مشین کو چلانے کے لیے نیچے cua-driver بیک اینڈ انسٹال کریں۔',
      screenRecording: 'اسکرین ریکارڈنگ',
      driverHealth: 'ڈرائیور کی صحت',
      ready: 'کمپیوٹر استعمال تیار ہے۔ ایجنٹ سے کہیں کہ کوئی ایپ کیپچر کرے اور اس میں کلک کرے۔'
    },
    uninstall: {
      dangerZone: 'خطرے کا علاقہ',
      confirm: 'ان انسٹال کی تصدیق کریں',
      action: 'OpenAmer ان انسٹال کریں',
      guiTitle: 'صرف چیٹ GUI ان انسٹال کریں',
      guiDesc: 'یہ ڈیسک ٹاپ ایپ ہٹائیں۔ OpenAmer ایجنٹ، آپ کی کنفیگ، اور چیٹس سب برقرار رہیں گے۔',
      guiConsequence: 'ڈیسک ٹاپ چیٹ GUI (یہ ایپ اور اس کا ڈیٹا)',
      liteTitle: 'GUI + ایجنٹ ان انسٹال کریں، میرا ڈیٹا رکھیں',
      liteDesc: 'ایپ اور OpenAmer ایجنٹ ہٹائیں، لیکن مستقبل میں دوبارہ انسٹال کے لیے کنفیگ، چیٹس، اور سیکرٹس رکھیں۔',
      liteConsequence: 'چیٹ GUI اور OpenAmer ایجنٹ (کنفیگ، چیٹس، اور سیکرٹس محفوظ رہیں گے)',
      fullTitle: 'سب کچھ ان انسٹال کریں',
      fullDesc: 'ایپ، ایجنٹ، اور تمام صارف ڈیٹا ہٹائیں - کنفیگ، چیٹس، شیڈول شدہ جابز، سیکرٹس، لاگز۔',
      fullConsequence: 'سب کچھ - چیٹ GUI، OpenAmer ایجنٹ، اور آپ کی تمام کنفیگ، چیٹس، سیکرٹس، اور لاگز'
    },
    billingUi: {
      threshold: 'حد',
      thresholdAria: 'خودکار ری فل کی حد',
      reloadTo: 'دوبارہ بھرنے کی حد',
      reloadToAria: 'خودکار ری فل کی دوبارہ بھرائی رقم',
      turnOffQuestion: 'خودکار ری فل بند کریں؟',
      turnOff: 'بند کریں',
      disable: 'غیر فعال کریں',
      openVerification: 'تصدیقی صفحہ کھولیں',
      dismiss: 'بند کریں',
      waiting: 'تصدیقی لنک کا انتظار…',
      verifyToContinue: 'جاری رکھنے کے لیے تصدیق کریں',
      openPortal: 'پورٹل کھولیں',
      currentPlan: 'موجودہ پلان',
      scheduled: 'شیڈول شدہ',
      downgrade: 'ڈاؤن گریڈ',
      backToBilling: 'بلنگ پر واپس',
      plans: 'پلانز',
      noPlans: 'اس وقت تبدیل کرنے کے لیے کوئی پلان دستیاب نہیں ہے۔',
      tryAgain: 'دوبارہ کوشش کریں'
    },
    memoryProvider: {
      loadFailed: error => `میموری فراہم کنندہ کی ترتیبات لوڈ کرنے میں ناکام: ${error}`,
      retry: 'دوبارہ کوشش کریں',
      loading: 'میموری فراہم کنندہ کی ترتیبات لوڈ ہو رہی ہیں...',
      settingsTitle: label => `${label} ترتیبات`,
      pillSet: label => `${label} سیٹ ہے`,
      pillUnset: label => `${label} سیٹ نہیں ہے`,
      fullConfig: 'مکمل کنفیگ…'
    }
  },
  language: {
    label: 'زبان',
    description: 'ڈیسک ٹاپ انٹرفیس کے لیے زبان منتخب کریں۔',
    saving: 'زبان محفوظ ہو رہی ہے…',
    saveError: 'زبان اپ ڈیٹ ناکام',
    switchTo: 'زبان تبدیل کریں',
    searchPlaceholder: 'زبانیں تلاش کریں…',
    noResults: 'کوئی زبان نہیں ملی'
  },
  skills: {
    tabSkills: 'مہارتیں',
    tabToolsets: 'ٹولز',
    tabHub: 'ہب براؤز کریں',
    all: 'سب',
    searchSkills: 'مہارتیں تلاش کریں...',
    searchToolsets: 'ٹولز تلاش کریں...',
    refresh: 'مہارتیں تازہ کریں',
    refreshing: 'مہارتیں تازہ ہو رہی ہیں',
    loading: 'صلاحیتیں لوڈ ہو رہی ہیں...',
    noSkillsTitle: 'کوئی مہارت نہیں ملی',
    noSkillsDesc: 'زیادہ وسیع تلاش یا مختلف زمرہ آزمائیں۔',
    noToolsetsTitle: 'کوئی ٹول سیٹ نہیں ملا',
    noToolsetsDesc: 'زیادہ وسیع تلاش کا استعلام آزمائیں۔',
    noDescription: 'کوئی تفصیل نہیں۔',
    configured: 'ترتیب دیا گیا',
    needsKeys: 'کلیدیں درکار ہیں',
    visionModelHint:
      'ویژن آپ کی مددی ماڈل کنفیگریشن استعمال کرتا ہے — تصویر کے قابل ماڈل یہاں نہیں، بلکہ وہاں منتخب کیا جاتا ہے۔',
    visionModelLink: 'سیٹنگز → ماڈلز میں ویژن ماڈل منتخب کریں',
    skillsLoadFailed: 'مہارتیں لوڈ نہیں ہو سکیں',
    toolsetsRefreshFailed: 'ٹول سیٹس کو تازہ کرنے میں ناکام',
    skillEnabled: 'سکل فعال',
    skillDisabled: 'سکل غیر فعال',
    toolsetEnabled: 'ٹول سیٹ فعال',
    toolsetDisabled: 'ٹول سیٹ غیر فعال',
    sortMostUsed: 'سب سے زیادہ استعمال',
    sortMostUsedDesc: '↓ سب سے زیادہ استعمال',
    sortLeastUsedAsc: '↑ سب سے کم استعمال',
    enableAll: 'سب فعال کریں',
    disableAll: 'سب غیر فعال کریں',
    disableUnused: 'غیر استعمال شدہ کو غیر فعال کریں',
    bulkNoChange: 'کوئی تبدیلی نہیں۔',
    provenance: {
      agent: 'سیکھا ہوا',
      bundled: 'بلٹ اِن',
      hub: 'ہب'
    },
    changesApplyNewSessions: 'تبدیلیاں نئی سیشنز پر لاگو ہوتی ہیں۔',
    skillUpdated: 'سکل اپ ڈیٹ ہوا',
    edit: 'ترمیم',
    archive: 'آرکائیو',
    skillArchivedTitle: 'مہارت آرکائیو ہوگئی',
    skillArchivedMessage: '`openamer curator restore` کے ذریعے بحال کی جا سکتی ہے۔',
    hub: {
      searchPlaceholder: 'مہارت کا مرکز تلاش کریں',
      search: 'تلاش کریں',
      searching: 'تلاش ہو رہا ہے...',
      connectingHubs: 'مہارت کے مراکز سے رابطہ کیا جا رہا ہے...',
      connectedHubs: 'متصل مراکز:',
      featured: 'نمایاں مہارتیں',
      landingHint: 'مرکز میں تلاش کر کے قابل تنصیب مہارتیں سرکاری اشاریے، GitHub اور کمیونٹی ذرائع سے دیکھیں۔',
      noResults: 'مرکز میں کوئی مماثل مہارت نہیں ملی۔',
      installed: 'نصب شدہ',
      install: 'نصب کریں',
      installing: 'نصب ہو رہا ہے...',
      uninstall: 'ہٹائیں',
      uninstalling: 'ہٹایا جا رہا ہے...',
      updateAll: 'نصب شدہ اپ ڈیٹ کریں',
      updating: 'اپ ڈیٹ ہو رہا ہے...',
      preview: 'پیش نظارہ',
      scan: 'اسکین کریں',
      scanning: 'اسکین ہو رہا ہے...',
      close: 'بند کریں',
      files: 'فائلیں',
      noReadme: 'اس مہارت کا SKILL.md پیش نظارہ موجود نہیں۔',
      trust: {
        builtin: 'بلٹ اِن',
        trusted: 'قابل اعتماد',
        community: 'کمیونٹی'
      },
      verdictSafe: 'محفوظ',
      verdictCaution: 'احتیاط',
      verdictDangerous: 'خطرناک',
      policyAllow: 'تنصیب کی اجازت ہے',
      policyAsk: 'تنصیب سے پہلے جائزہ لیں',
      policyBlock: 'پالیسی کی وجہ سے تنصیب بند ہے',
      noFindings: 'کوئی سیکیورٹی نہیں ملی۔',
      updateStarted: 'نصب شدہ مہارتیں اپ ڈیٹ ہو رہی ہیں...',
      actionFailed: 'مہارت کا عمل ناکام رہا',
      actionLog: 'عمل کا لاگ',
      loadFailed: 'مہارتی مرکز لوڈ نہیں ہو سکا',
      previewFailed: 'مہارت کا پیش نظارہ ناکام رہا',
      scanFailed: 'سیکیورٹی اسکین ناکام رہی',
      searchFailed: 'مہارتی مرکز میں تلاش ناکام رہی',
      resultCount: (count, ms) => `${count} نتیجہ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `وقت ختم ہو گیا: ${sources}`,
      findings: count => `${count} دریافت${count === 1 ? '' : 's'}`,
      installStarted: name => `انسٹال ہو رہا ہے ${name}...`,
      uninstallStarted: name => `ان انسٹال ہو رہا ہے ${name}...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ٹول سیٹس فعال`,
    configureToolset: label => `${label} کنفیگر کریں`,
    toggleToolset: label => `${label} ٹول سیٹ ٹوگل کریں`,
    appliesToNewSessions: name => `${name} نئے سیشنز پر لاگو ہوتا ہے۔`,
    failedToUpdate: name => `${name} اپ ڈیٹ کرنے میں ناکامی`,
    sortAlpha: 'ا–ی',
    bulkUpdated: count => `اپ ڈیٹ شدہ ${count} ${count === 1 ? 'item' : 'items'} نئے سیشنز کے لیے۔`,
    usageCount: count => `استعمال شدہ ${count}×`,
    emptyNoneFound: noun => `کوئی ${noun} نہیں ملا`,
    emptyNothingMatches: query => `“${query}” سے کچھ بھی مطابقت نہیں رکھتا۔`,
    emptyNoneAvailable: noun => `ابھی تک کوئی ${noun} دستیاب نہیں ہے۔`,
    tabPlugins: 'پلگ انز',
    searchPlugins: 'پلگ انز تلاش کریں...',
    pluginsCount: n => `${n} پلگ انز`,
    pluginsEmptyTitle: 'کوئی پلگ ان نہیں ملا',
    pluginsEmptyDesc: 'اوپر دیے گئے Git ریپوزٹری سے ایک انسٹال کریں — ایجنٹ پلگ انز فعال ہونے تک غیر فعال رہتے ہیں۔',
    pluginsNoMatch: 'اس تلاش سے مطابقت رکھنے والا کوئی پلگ ان نہیں ملا',
    pluginsLoadFailed: 'پلگ انز لوڈ نہیں کیے جا سکے',
    pluginsInstall: 'انسٹال کریں',
    pluginsInstallOk: name => `پلگ ان "${name}" انسٹال ہو گیا`,
    pluginsInstallFailed: 'انسٹالیشن ناکام',
    pluginsInstallPlaceholder: 'owner/repo یا https://github.com/owner/repo',
    pluginsRescan: 'دوبارہ اسکین کریں',
    pluginsRescanFailed: 'دوبارہ اسکین ناکام',
    pluginsStatusDisabled: 'غیر فعال',
    pluginsStatusEnabled: 'فعال',
    pluginsSearchFailed: 'GitHub تلاش ناکام',
    pluginsDiscoverAction: query => `GitHub پر "${query}" تلاش کریں`,
    pluginsDiscoverResults: (n, query) => `${n} ریپوزٹریز ٹیگ شدہ openamer-plugin برائے "${query}"`,
    pluginsDiscoverEmpty: query =>
      `GitHub پر "${query}" کے لیے کچھ نہیں ملا — تلاش صرف ان ریپوزٹریز کو ڈھونڈتی ہے جن میں openamer-plugin ٹاپک ہو، اور غیر تصدیق شدہ GitHub تلاش کی حد مقرر ہے۔ اس کے بجائے اوپر درست owner/repo انسٹال کریں۔`,
    pluginsStatusInactive: 'غیر فعال',
    pluginsToggleFailed: 'پلگ ان کی حالت تبدیل نہیں کی جا سکی'
  },
  starmap: {
    title: 'میموری گراف',
    close: 'میموری گراف بند کریں',
    refresh: 'تازہ کریں',
    memory: 'میموری',
    filterAll: 'تمام',
    filterUsed: 'استعمال شدہ',
    filterLearned: 'سیکھا گیا',
    viewGraph: 'گراف',
    loadFailed: 'میموری گراف لوڈ نہیں ہو سکا',
    loading: 'لوڈ ہو رہا ہے…',
    emptyTitle: 'ابھی کچھ نہیں سیکھا گیا',
    emptyDesc: 'جیسے ہی OpenAmer آپ کے کام کے لیے مہارتیں اور یادداشتیں بناتا ہے، وہ یہاں نظر آئیں گی۔',
    share: 'نقشہ شیئر کریں',
    shareHint:
      'یہ نقشہ شیئر کرنے کے لیے کوڈ کاپی کریں، یا لوڈ کرنے کے لیے پیسٹ کریں۔ اس میں صرف ترتیب شامل ہے، آپ کی یادداشت یا مہارت کا متن نہیں۔',
    shareTitle: 'نقشہ درآمد / برآمد کریں',
    sharePlaceholder: 'نقشے کا کوڈ پیسٹ کریں…',
    copy: 'نقشے کا کوڈ کاپی کریں',
    copied: 'کاپی ہو گیا!',
    importMap: 'نقشہ درآمد کریں',
    importBtn: 'لوڈ کریں',
    importEmpty: 'میپ کوڈ پیسٹ کر کے لوڈ کریں۔',
    importedBadge: 'امپورٹ شدہ میپ',
    resetToMine: 'واپس میری میپ',
    subtitle: (nodes, clusters) => `${nodes} مہارتیں ${clusters} زمروں میں`,
    importSuccess: nodes => `ایک نقشہ لوڈ ہو گیا ${nodes} ${nodes === 1 ? 'node' : 'nodes'} کے ساتھ۔`
  },
  agents: {
    close: 'ایجنٹس بند کریں',
    title: 'درخت بنائیں',
    subtitle: 'موجودہ ٹرن کے لیے لائیو سب ایجنٹ سرگرمی۔',
    emptyTitle: 'کوئی لائیو سب ایجنٹ نہیں',
    emptyDesc: 'جب کوئی ٹرن کام تفویض کرتا ہے تو بچے ایجنٹس اپنی پیش رفت یہاں اسٹریم کرتے ہیں۔',
    running: 'چل رہا ہے',
    failed: 'ناکام',
    done: 'مکمل',
    streaming: 'اسٹریم ہو رہا ہے',
    files: 'فائلیں',
    ageNow: 'اب',
    moreFiles: count => `+${count} مزید فائلیں`,
    delegation: index => `ڈیلیگیشن ${index}`,
    workers: count => `${count} کارکن`,
    workersActive: count => `${count} فعال`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} فعال`,
    failedCount: count => `${count} ناکام`,
    toolsCount: count => `${count} اوزار`,
    filesCount: count => `${count} فائلیں`,
    updatedAgo: age => `اپ ڈیٹ کیا گیا ${age}`,
    ageSeconds: seconds => `${seconds} سیکنڈ پہلے`,
    ageMinutes: minutes => `${minutes} منٹ پہلے`,
    ageHours: hours => `${hours} گھنٹے پہلے`,
    ageDays: days => `${days} دن پہلے`,
    durationSeconds: seconds => `${seconds} س`,
    durationMinutes: (minutes, seconds) => `${minutes} منٹ ${seconds} س`,
    tokens: value => `${value} ٹوک`
  },
  commandCenter: {
    close: 'کمانڈ سینٹر بند کریں',
    paletteTitle: 'کمانڈ پیلٹ',
    back: 'واپس',
    searchPlaceholder: 'سیشنز، ویوز اور ایکشنز تلاش کریں',
    goTo: 'جائیں',
    goToSession: 'سیشن پر جائیں',
    branches: 'برانچز',
    commands: 'کمانڈز',
    commandCenter: 'کمانڈ سینٹر',
    appearance: 'ظاہری شکل',
    settings: 'ترتیبات',
    changeTheme: 'تھیم تبدیل کریں',
    changeColorMode: 'رنگ موڈ تبدیل کریں…',
    pets: {
      title: 'پیٹس',
      placeholder: 'پیٹس تلاش کریں…',
      loading: 'پیٹ ڈیکس گیلری لوڈ ہو رہی ہے…',
      error: 'پیٹ ڈیکس گیلری تک رسائی نہیں ہو سکی۔',
      staleBackend: 'پیٹس استعمال کرنے کے لیے OpenAmer دوبارہ شروع کریں — بیک اینڈ اس سے پہلے کا ہے۔',
      empty: 'کوئی مماثل پیٹ نہیں۔',
      turnOff: 'بند کریں',
      turnOn: 'آن کریں',
      installed: 'نصب شدہ',
      generatedTag: 'تیار شدہ',
      adoptFailed: 'اُس پیٹ کو adopt نہیں کیا جا سکا۔',
      toggleFailed: 'پیٹ کی حالت تبدیل نہیں کی جا سکی۔',
      noneAvailable: 'کوئی پیٹ دستیاب نہیں — نصب کرنے کے لیے نیچے سے ایک منتخب کریں۔'
    },
    generatePet: {
      title: 'ایک پیٹ تیار کریں',
      placeholder: 'پیٹ کی وضاحت کریں…',
      promptHint: 'وضاحت لکھیں، پھر چار ڈیز ڈرافٹ کرنے کے لیے Enter دبائیں۔',
      readyHint: 'اپنی وضاحت سے چار ڈیز ڈرافٹ کرنے کے لیے Enter دبائیں۔',
      generate: 'تیار کریں',
      generating: 'تیار کیا جا رہا ہے…',
      retry: 'دوبارہ کوشش کریں',
      hatch: 'پیٹ نکالیں',
      spawning: 'پیدا کیا جا رہا ہے…',
      hatching: 'آپ کا پیٹ نکال رہا ہے…',
      hatchingSub: 'اسے زندہ کیا جا رہا ہے…',
      hatched: 'یہ نکل آیا!',
      hatchComposing: 'اسے جوڑا جا رہا ہے…',
      hatchSaving: 'تقریباً تیار ہے…',
      namePlaceholder: 'اپنے پیٹ کا نام رکھیں',
      staleBackend: 'پیٹ بنانے کے لیے OpenAmer اپ ڈیٹ کریں۔',
      backgroundHint: 'آپ یہ بند کر سکتے ہیں — کام مکمل ہونے پر OpenAmer آپ کو اطلاع دے گا۔',
      slowProviderHint: 'اس میں کئی منٹ لگ سکتے ہیں',
      remix: 'ریمیکس کریں',
      remixConfirmTitle: 'کیا اس ڈیز کو ریمیکس کریں؟',
      remixConfirmBody: 'یہ اسے ابتدائی نقطہ بنا کر ڈرافٹس کا نیا سیٹ تیار کرتا ہے۔ اس میں کئی منٹ لگ سکتے ہیں۔',
      genericError: 'تیاری ناکام — دوبارہ کوشش کریں یا کوئی تجویز منتخب کریں۔',
      referenceImageTooLarge: 'حوالہ تصویر بہت بڑی ہے۔ 16 MB سے کم سایز استعمال کریں۔',
      referenceImageInvalid: 'حوالہ تصویر نہیں پڑھی جا سکی۔ PNG، JPG، WebP یا GIF آزمائیں۔',
      adopt: 'قبول کریں',
      startOver: 'دوبارہ شروع کریں',
      hatchRow: (_state, done, total) => `فریم ${done} کی اسکیچنگ ${total} میں سے…`
    },
    sections: {
      system: 'سسٹم',
      usage: 'استعمال',
      maintenance: 'دیکھ بھال',
      sessions: 'سیشنز'
    },
    sectionDescriptions: {
      maintenance: 'تشخیص، بیک اپ، کیوریٹر اور میموری ڈیٹا',
      sessions: 'سیشنز تلاش اور منظم کریں',
      system: 'اسٹیٹس، لاگز اور سسٹم ایکشنز',
      usage: 'وقت کے ساتھ ٹوکن، لاگت اور مہارت کی سرگرمی'
    },
    nav: {
      newChat: {
        title: 'نئی سیشن',
        detail: 'تازہ سیشن شروع کریں'
      },
      settings: {
        title: 'سیٹنگز',
        detail: 'OpenAmer ڈیسک ٹاپ کنفیگر کریں'
      },
      skills: {
        title: 'صلاحیتیں',
        detail: 'مہارتیں، ٹولز اور MCP سرورز'
      },
      messaging: {
        title: 'پیغام رسانی',
        detail: 'Telegram، Slack، Discord اور مزید سیٹ اپ کریں'
      },
      artifacts: {
        title: 'آرٹی فیکٹس',
        detail: 'تیار کردہ نتائج دیکھیں'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'سیشنز پینل',
        detail: 'سیشنز تلاش، پن اور منظم کریں'
      },
      system: {
        title: 'سسٹم پینل',
        detail: 'گیٹ وے اسٹیٹس، لاگز، دوبارہ شروع/اپ ڈیٹ'
      },
      usage: {
        title: 'استعمال پینل',
        detail: 'ٹوکن، لاگت اور مہارت کی سرگرمی'
      }
    },
    installTheme: {
      title: 'تھیم انسٹال کریں…',
      pageTitle: 'تھیم انسٹال کریں',
      placeholder: 'VS Code Marketplace میں تلاش کریں...',
      loading: 'Marketplace میں تلاش جا رہی ہے...',
      error: 'Marketplace تک رسائی نہیں ہو سکی۔',
      empty: 'کوئی مماثل تھیم نہیں۔',
      install: 'انسٹال کریں',
      installing: 'انسٹال ہو رہا ہے...',
      installed: 'انسٹال ہو چکی ہے',
      installs: count => `${count} انسٹالز`
    },
    settingsFields: 'ترتیبات کے خانے',
    mcpServers: 'MCP سرورز',
    archivedChats: 'آرکائیو شدہ چیٹس',
    providerNavigate: 'نیویگیٹ کریں',
    providerSessions: 'نشستیں',
    refresh: 'تازہ کریں',
    refreshing: 'تازہ ہو رہا ہے...',
    noResults: 'کوئی مماثل نتیجہ نہیں ملا۔',
    pinSession: 'نشست پن کریں',
    unpinSession: 'نشست اَن پن کریں',
    exportSession: 'نشست برآمد کریں',
    deleteSession: 'نشست حذف کریں',
    noSessions: 'ابھی کوئی نشست نہیں۔',
    gatewayRunning: 'پیغام رسانی گیٹ وے چل رہا ہے',
    gatewayStopped: 'پیغام رسانی گیٹ وے بند ہے',
    restartGateway: 'گیٹ وے دوبارہ شروع کریں',
    gatewayRestartFailed: 'گیٹ وے کو دوبارہ شروع کرنا ناکام رہا۔',
    updateOpenAmer: 'OpenAmer اپ ڈیٹ کریں',
    actionRunning: 'چل رہا ہے',
    actionDone: 'ہو گیا',
    actionFailed: 'ناکام',
    actionStartedWaiting: 'عمل شروع ہو گیا، حالت کا انتظار ہے...',
    loadingStatus: 'حالت لوڈ ہو رہی ہے...',
    recentLogs: 'حالیہ لاگز',
    noLogs: 'ابھی کوئی لاگ لوڈ نہیں ہوئے۔',
    statSessions: 'سیشنز',
    statApiCalls: 'API کالیں',
    statTokens: 'ان پٹ/آؤٹ ٹوکنز',
    statCost: 'اندازاً لاگت',
    loadingUsage: 'استعمال لوڈ ہو رہا ہے...',
    retry: 'دوبارہ کوشش کریں',
    dailyTokens: 'روزانہ ٹوکنز',
    input: 'ان پٹ',
    output: 'آؤٹ پٹ',
    noDailyActivity: 'کوئی روزانہ سرگرمی نہیں۔',
    topModels: 'سب سے زیادہ استعمال کیے جانے والے ماڈلز',
    noModelUsage: 'ابھی کسی ماڈل کا استعمال نہیں ہوا۔',
    topSkills: 'سب سے زیادہ استعمال کیے جانے والے سکلز',
    noSkillActivity: 'ابھی کسی سکل کی سرگرمی نہیں ہوئی۔',
    logFile: 'لاگ فائل',
    logLevel: 'سطح',
    logSearchPlaceholder: 'لاگ لائنز فلٹر کریں...',
    maintenance: {
      runOps: 'ڈائیگنosticس',
      doctor: 'ڈاکٹر چلائیں',
      doctorDesc: 'انسٹال، کنفیگ اور پروائیڈرز کا ہیلتھ چیک کریں',
      securityAudit: 'سیکیورٹی آڈٹ',
      securityAuditDesc: 'خطرناک سیٹنگز کے لیے کنفیگ اور مہارتیں اسکین کریں',
      backup: 'بیک اپ بنائیں',
      backupDesc: 'کنفیگ، یادداشتیں، مہارتیں اور سیشنز کو زپ کریں',
      debugShare: 'ڈیبگ شیئر',
      debugShareDesc: 'پوشیدہ کردہ رپورٹ + لاگز اپ لوڈ کریں، شیئر کرنے کے لینک حاصل کریں (6 گھنٹے میں خودکار حذف)',
      debugShareRunning: 'ڈیبگ رپورٹ اپ لوڈ ہو رہی ہے...',
      debugShareLinks: 'شیئر کرنے کے لینک',
      debugShareFailed: 'ڈیبگ شیئر ناکام',
      copyLink: 'لینک کاپی کریں',
      linkCopied: 'لینک کاپی ہو گیا',
      curator: 'مہارتیں کی نگرانی',
      curatorDesc: 'پس منظری جائزہ جو پرانی ایجنسی بنائی مہارتیں محفوظ کرتا ہے',
      curatorPaused: 'روکا گیا',
      curatorActive: 'فعال',
      curatorDisabled: 'غیر فعال',
      curatorNeverRan: 'کبھی نہیں چلا',
      pause: 'روکیں',
      resume: 'جاری رکھیں',
      runNow: 'ابھی چلائیں',
      memoryData: 'میموری ڈیٹا',
      memoryDataDesc: 'ہر سیشن میں بلٹ اِن میموری فائلیں شامل کی جاتی ہیں',
      builtinMemory: 'بلٹ اِن',
      memoryFile: 'ایجنٹ میموری (`MEMORY.md`)',
      userFile: 'یوزر پروفائل (`USER.md`)',
      empty: 'خالی',
      resetMemory: 'میموری ری سیٹ کریں',
      resetUser: 'پروفائل ری سیٹ کریں',
      resetAll: 'دونوں ری سیٹ کریں',
      resetFailed: 'میموری ری سیٹ ناکام',
      running: 'چل رہا ہے...',
      viewLog: 'ایکشن لاگ',
      curatorLastRun: when => `آخری بار چلایا گیا ${when}`,
      memoryProvider: name => `فعال فراہم کنندہ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `کیا ${target} کو حذف کر دیں؟ اسے واپس نہیں لایا جا سکتا۔`,
      resetDone: files => `حذف کر دیا گیا ${files}۔`,
      actionStarted: name => `${name} شروع ہو گیا — لاگ دیکھی جا رہی ہے...`,
      actionFailed: name => `${name} شروع نہیں ہو سکا`
    },
    startInBranch: branch => ` ${branch} میں نئی گفتگو`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · فعال سیشنز ${count}`,
    days: count => `${count} دن`,
    actualCost: cost => `اصل ${cost}`,
    noUsage: period => `پچھلے ${period} دنوں میں کوئی استعمال نہیں ہوا۔`,
    actions: count => `${count} اعمال`
  },
  messaging: {
    search: 'میسیجنگ تلاش کریں...',
    loading: 'میسیجنگ پلیٹ فارم لوڈ ہو رہے ہیں...',
    loadFailed: 'میسیجنگ پلیٹ فارم لوڈ نہیں ہو سکے',
    states: {
      connected: 'منسلک',
      connecting: 'جڑ رہا ہے',
      disabled: 'غیر فعال',
      fatal: 'خرابی',
      gateway_stopped: 'پیغام رسالی گیٹ وے بند ہے',
      not_configured: 'ترتیب دیے جانے کی ضرورت ہے',
      pending_restart: 'دوبارہ شروع کرنے کی ضرورت ہے',
      retrying: 'دوبارہ کوشش ہو رہی ہے',
      startup_failed: 'شروع کرنا ناکام'
    },
    unknown: 'نامعلوم',
    hintPendingRestart: 'یہ تبدیلی لاگو کرنے کے لیے گیٹ وے کو اسٹیٹس بار سے دوبارہ شروع کریں۔',
    hintGatewayStopped: 'جڑنے کے لیے گیٹ وے کو اسٹیٹس بار سے شروع کریں۔',
    credentialsSet: 'اسناد ترتیب دی گئی ہیں',
    needsSetup: 'ترتیب دیے جانے کی ضرورت ہے',
    gatewayStopped: 'پیغام رسالی گیٹ وے بند ہے',
    getCredentials: 'اپنی اسناد حاصل کریں',
    openSetupGuide: 'ترتیب کی رہنمائی کھولیں',
    required: 'ضروری',
    recommended: 'تجویز کردہ',
    noTokenNeeded:
      'اس پلیٹ فارم کو یہاں ٹوکن کی ضرورت نہیں۔ اوپر دی گئی ترتیب کی رہنمائی پر عمل کریں، پھر نیچے اسے فعال کریں۔',
    enabled: 'فعال',
    disabled: 'غیر فعال',
    unsavedChanges: 'غیر محفوظ تبدیلیاں',
    saving: 'محفوظ کیا جا رہا ہے...',
    saveChanges: 'تبدیلیاں محفوظ کریں',
    saved: 'محفوظ ہو گیا',
    replaceValue: 'موجودہ قدر کے بجائے رکھیں',
    openDocs: 'دستاویزیں کھولیں',
    restartToApply: 'یہ تبدیلی گیٹ وے کی دوبارہ شروعات کے بعد نافذ ہوگی۔',
    restartToReconnect: 'نئی سندیں گیٹ وے کی دوبارہ شروعات کے بعد نافذ ہوں گی۔',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'بوٹ ٹوکن',
        help: '@BotFather کے ساتھ ایک بوٹ بنائیں، پھر اس کا دیا گیا ٹوکن چسپاں کریں۔',
        placeholder: 'ٹیلیگرام بوٹ ٹوکن چسپاں کریں'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'اجازت شدہ ٹیلیگرام صارف آئی ڈیز',
        help: 'تجویز کردہ۔ @userinfobot سے حاصل کردہ عددی آئی ڈیز، کوما سے الگ۔ اس کے بغیر کوئی بھی آپ کے بوٹ کو براہِ راست پیغام بھیج سکتا ہے۔'
      },
      TELEGRAM_PROXY: {
        label: 'پراکسی URL',
        help: 'صرف ایسے نیٹ ورکس میں ضروری ہے جہاں ٹیلیگرام بلاک ہے۔'
      },
      DISCORD_BOT_TOKEN: {
        label: 'بوٹ ٹوکن',
        help: 'Discord ڈویلپر پورٹل میں ایپلیکیشن بنائیں، بوٹ شامل کریں، پھر اس کا ٹوکن چسپاں کریں۔'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'اجازت شدہ Discord صارف آئی ڈیز',
        help: 'تجویز کردہ۔ کوما سے الگ Discord صارف آئی ڈیز۔'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'جواب کا انداز',
        help: 'پہلے، سب، یا بند'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'تمام Discord صارفین کو اجازت دیں',
        help: 'صرف ترقیاتی۔ جب سچ ہو، کوئی بھی شخص اجازت فہرست کے بغیر بوٹ کو DM کر سکتا ہے۔'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ہوم چینل ID',
        help: 'وہ چینل جہاں بوٹ خود بخود پیغامات بھیجتا ہے (کرون آؤٹ پُٹ، یاددہانیاں)۔'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ہوم چینل کا نام',
        help: 'لاگز اور اسٹیٹس آؤٹ پُٹ میں ہوم چینل کا دکھایا جانے والا نام۔'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'تمام iMessage صارفین کو اجازت دیں',
        help: 'جب سچ ہو، BlueBubbles کی اجازت فہرست نظرانداز کریں۔'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'تمام Mattermost صارفین کو اجازت دیں'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ہوم چینل'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'تمام QQ صارفین کو اجازت دیں'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ہوم چینل',
        help: 'کرون ترسیل کے لیے ڈیفالٹ چینل یا گروپ۔'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ہوم چینل کا نام'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack بوٹ ٹوکن',
        help: 'اپنی Slack ایپ انسٹال کرنے کے بعد OAuth & Permissions سے بوٹ ٹوکن استعمال کریں۔',
        placeholder: 'Slack بوٹ ٹوکن چسپاں کریں'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ایپ ٹوکن',
        help: 'Socket Mode کے لیے ایپ کا لیول ٹوکن استعمال کریں۔',
        placeholder: 'Slack ایپ ٹوکن پیسٹ کریں'
      },
      SLACK_ALLOWED_USERS: {
        label: 'اجازت یافتہ Slack صارف IDs',
        help: 'تجویز کردہ۔ کوما سے الگ کیے گئے Slack صارف IDs۔'
      },
      MATTERMOST_URL: {
        label: 'سرور URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'بوٹ ٹوکن'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'اجازت یافتہ صارف IDs',
        help: 'تجویز کردہ۔ کوما سے الگ کیے گئے Mattermost صارف IDs۔'
      },
      MATRIX_HOMESERVER: {
        label: 'ہوم سرور URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ایکسیس ٹوکن'
      },
      MATRIX_USER_ID: {
        label: 'بوٹ صارف ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'اجازت یافتہ Matrix صارف IDs',
        help: 'تجویز کردہ۔ @user:server فارمیٹ میں کوما سے الگ کیے گئے صارف IDs۔'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal برج URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'چلتے ہوئے signal-cli REST برج کا URL۔'
      },
      SIGNAL_ACCOUNT: {
        label: 'فون نمبر',
        help: 'آپ کے signal-cli برج کے ساتھ رجسٹرڈ نمبر۔'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'اجازت یافتہ Signal صارفین',
        help: 'تجویز کردہ۔ کوما سے الگ کردہ Signal شناختی کارندے۔'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp برج فعال کریں',
        help: 'نیچے والے ٹوگل سے خودکار طور پر مقرر ہوتا ہے۔ جب تک آپ کو ضرورت معلوم نہ ہو، اسے ویسے ہی چھوڑ دیں۔'
      },
      WHATSAPP_MODE: {
        label: 'برج موڈ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'اجازت یافتہ WhatsApp صارفین',
        help: 'تجویز کردہ۔ کوما سے الگ فون نمبر یا WhatsApp IDs۔'
      }
    },
    advanced: count => `ایڈوانس (${count})`,
    clearField: key => `صاف کریں ${key}`,
    enableAria: name => `فعال کریں ${name}`,
    disableAria: name => `غیر فعال کریں ${name}`,
    platformEnabled: name => `${name} فعال ہو گیا`,
    platformDisabled: name => `${name} غیر فعال ہو گیا`,
    setupSaved: name => `${name} سیٹ اپ محفوظ ہو گیا`,
    keyCleared: key => `${key} صاف ہو گیا`,
    setupUpdated: name => `${name} سیٹ اپ اپ ڈیٹ ہو گیا۔`,
    failedUpdate: name => `${name} کو اپ ڈیٹ کرنے میں ناکامی`,
    failedSave: name => `${name} کو محفوظ کرنے میں ناکامی`,
    failedClear: key => `${key} کو صاف کرنے میں ناکامی`,
    platformIntro: {}
  },
  webhooks: {
    deleting: 'حذف کر رہے ہیں...',
    deleted: 'Webhook حذف ہو گیا',
    deleteTitle: 'Webhook حذف کریں',
    deleteDescPrefix: 'اس سے ہمیشہ کے لیے حذف ہو جائے گا',
    deleteDescSuffix: '. یہ واپس نہیں لیا جا سکتا۔',
    newSubscription: 'نیا سبسکرپشن',
    restarting: 'گیٹ وے دوبارہ شروع ہو رہا ہے...',
    restartNeeded: 'Webhooks فعال ہیں، لیکن receiver آن لائن ہونے سے پہلے gateway کو دوبارہ شروع کرنے کی ضرورت ہے۔',
    restartGateway: 'Gateway دوبارہ شروع کریں',
    restartingGateway: 'دوبارہ شروع ہو رہا ہے...',
    enabledRestarting: 'Webhooks فعال ہو گئے؛ gateway دوبارہ شروع ہو رہا ہے...',
    all: '(تمام)',
    deliverOnly: 'صرف پہنچائیں',
    createdTitle: 'سبسکرپشن بن گیا',
    createdSecretHint: 'ابھی secret کاپی کریں — یہ صرف ایک بار دکھایا جاتا ہے۔',
    secretOnce: 'Secret (صرف ایک بار دکھایا جاتا ہے)',
    done: 'ہو گیا',
    fieldName: 'نام',
    fieldNamePlaceholder: 'مثلاً github-push',
    search: 'ویب ہوکس تلاش کریں...',
    loading: 'ویب ہوکس لوڈ ہو رہے ہیں...',
    loadFailed: 'ویب ہوکس لوڈ نہیں ہو سکے',
    hint: 'رسائی چلتے ہی سبسکرپشن تبدیلیاں فوری طور پر دوبارہ لوڈ ہوتی ہیں۔ غیر فعال سبسکرپشنز آئنگ ایونٹس کو مسترد کرتی ہیں۔',
    empty: 'ابھی کوئی ویب ہوکس سبسکرپشن نہیں۔',
    disabledTitle: 'ویب ہوکس ریسیور فعال نہیں ہے',
    disabledBody:
      'ویب ہوکس اپنے الگ گیٹ وے پلیٹ فارم ہیں۔ آئنگ HTTP ایونٹس قبول کرنے کے لیے انہیں یہاں فعال کریں؛ چیٹ چینلز صرف اس وقت درکار ہوتی ہیں جب سبسکرپشن Telegram، Discord، Slack یا کسی دوسرے چینل کو ترسیل کرتی ہو۔',
    enable: 'ویب ہوکس فعال کریں',
    enabling: 'فعال کیا جا رہا ہے...',
    enableRow: 'فعال کریں',
    disableRow: 'غیر فعال کریں',
    delete: 'حذف کریں',
    fieldDescription: 'وضاحت',
    fieldDescriptionPlaceholder: 'یہ ویب ہُک کیا کرتا ہے (اختیاری)',
    fieldEvents: 'واقعات',
    fieldEventsPlaceholder: 'کوما سے الگ، سب کے لیے خالی چھوڑیں',
    fieldSkills: 'سکلز',
    fieldSkillsPlaceholder: 'کوما سے الگ سکل نام (اختیاری)',
    fieldDeliver: 'یہاں بھیجیں',
    fieldDeliverOnly: 'صرف پے لوڈ بھیجیں',
    fieldPrompt: 'ہدایت',
    fieldPromptPlaceholder: 'ویب ہُک فعال ہونے پر ایجنٹ کے لیے ہدایات (اختیاری)',
    nameRequired: 'نام درکار ہے',
    create: 'بنائیں',
    creating: 'بن رہا ہے...',
    created: 'بنایا گیا',
    copy: 'نقل کریں',
    deliverOptions: {
      log: 'لاگ',
      email: 'ای میل',
      github_comment: 'GitHub تبصرہ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    subscriptions: (count: number) => `سبسکرپشنز (${count})`,
    enabled: (name: string) => `فعال: "${name}"`,
    disabled: (name: string) => `غیر فعال: "${name}"`,
    deleteFailed: (name: string) => `"${name}" کو حذف کرنے میں ناکامی`,
    toggleFailed: (name: string) => `"${name}" کو اپ ڈیٹ کرنے میں ناکامی`,
    restartFailed: (detail: string) => `گیٹ وے ری اسٹارٹ ناکام ${detail}`,
    webhookUrl: 'ویب ہک URL',
    createFailed: (detail: string) => `تخلیق کرنے میں ناکامی: ${detail}`
  },
  profiles: {
    close: 'پروفائل بند کریں',
    nameHint: 'چھوٹے حروف، ہندسے، ہائیفن اور انڈر سکور۔ حرف یا ہندسے سے شروع ہونا چاہیے۔',
    title: 'پروفائل',
    search: 'پروفائل تلاش کریں...',
    loading: 'پروفائل لوڈ ہو رہے ہیں...',
    newProfile: 'نئی پروفائل',
    allProfiles: 'تمام پروفائل',
    showAllProfiles: 'تمام پروفائل دکھائیں',
    manageProfiles: 'پروفائل منظم کریں…',
    color: 'رنگ…',
    autoColor: 'خودکار',
    noProfiles: 'ابھی کوئی پروفائل نہیں۔',
    selectPrompt: 'تفصیلات دیکھنے کے لیے پروفائل منتخب کریں۔',
    refresh: 'پروفائل تازہ کریں',
    refreshing: 'پروفائل تازہ ہو رہے ہیں',
    defaultBadge: 'ڈیفالٹ',
    rename: 'نام بدلیں',
    deleting: 'حذف کر رہے ہیں...',
    createDesc: 'پروفائلز آزاد OpenAmer ماحول ہیں: الگ کنفیگ، مہارتیں اور SOUL.md۔',
    nameLabel: 'نام',
    cloneFrom: 'اس سے کلون کریں',
    cloneFromNone: 'کوئی نہیں (خالی)',
    cloneFromDesc: 'منتخب سورس پروفائل سے کنفیگ، مہارتیں اور SOUL.md کاپی کرتا ہے۔',
    cloneFromDefault: 'ڈیفالٹ سے کلون کریں',
    cloneFromDefaultDesc: 'آپ کے ڈیفالٹ پروفائل سے کنفیگ، مہارتیں اور SOUL.md کاپی کرتا ہے۔',
    nameRequired: 'نام درکار ہے۔',
    creating: 'تیار کر رہے ہیں...',
    createAction: 'پروفائل بنائیں',
    renameTitle: 'پروفائل کا نام بدلیں',
    renameDescPrefix: 'نام بدلنے سے پروفائل ڈائریکٹری اور اس میں موجود کسی بھی ریپر اسکرپٹ کو اپ ڈیٹ کیا جاتا ہے',
    renameDescSuffix: '۔',
    newNameLabel: 'نیا نام',
    renaming: 'نام بدل رہے ہیں...',
    created: 'پروفائل بن گیا',
    renamed: 'پروفائل کا نام بدل دیا گیا',
    deleted: 'پروفائل حذف ہو گیا',
    setupCopied: 'سیٹ اپ کمانڈ کاپی ہو گئی',
    soulSaved: 'SOUL.md محفوظ ہو گیا',
    failedLoad: 'پروفائلز لوڈ نہیں ہو سکے',
    failedDelete: 'پروفائل حذف نہیں ہو سکی',
    failedCopy: 'سیٹ اپ کمانڈ کاپی نہیں ہو سکی',
    failedLoadSoul: 'SOUL.md لوڈ نہیں ہو سکا',
    failedSaveSoul: 'SOUL.md محفوظ نہیں ہو سکا',
    failedCreate: 'پروفائل بنائی نہیں جا سکی',
    failedRename: 'پروفائل کا نام تبدیل نہیں ہو سکا',
    renameMenu: 'رنامہ تبدیل کریں…',
    editSoul: '`SOUL.md` میں ترمیم کریں…',
    copySetup: 'سیٹ اپ کاپی کریں',
    copying: 'کاپی ہو رہا ہے...',
    modelLabel: 'ماڈل',
    skillsLabel: 'مہارتیں',
    notSet: 'سیٹ نہیں',
    soulDesc: 'اس پروفائل میں شامل سسٹم پرامپٹ اور پرسونا ہدایات۔',
    soulOptional: 'اختیاری',
    soulPlaceholderCloned: 'کلون شدہ',
    soulPlaceholderEmpty: 'خالی',
    unsavedChanges: 'غیر محفوظ تبدیلیاں',
    loadingSoul: '`SOUL.md` لوڈ ہو رہا ہے...',
    emptySoul: '`SOUL.md` خالی ہے — پرسونا لکھنا شروع کریں...',
    saving: 'محفوظ ہو رہا ہے...',
    saveSoul: '`SOUL.md` محفوظ کریں',
    deleteTitle: 'پروفائل حذف کریں؟',
    deleteDescPrefix: 'یہ حذف کرے گا',
    deleteDescMid: 'اور اس کا',
    deleteDescSuffix: 'فولڈر ہٹا دےگا۔ یہ واپس نہیں کیا جا سکتا۔',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} پر سوئچ کریں`,
    actionsFor: name => `${name} کے لیے اقدامات`,
    colorFor: name => `${name} کے لیے رنگ`,
    setColor: color => `رنگ سیٹ کریں ${color}`,
    default: 'ڈیفالٹ',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ماحول',
    soulPlaceholder: mode => `اس پروفائل کے لیے سسٹم پرامپٹ / پرسونا۔
${mode} ڈیفالٹ رکھنے کے لیے خالی چھوڑ دیں۔`,
    invalidName: hint => `نام غلط ہے۔ ${hint}`
  },
  cron: {
    close: 'کرون بند کریں',
    title: 'شیڈول شدہ_jobs',
    search: 'کرون جابز تلاش کریں...',
    loading: 'کرون جابز لوڈ ہو رہے ہیں...',
    states: {
      enabled: 'فعال',
      scheduled: 'شیڈول شدہ',
      running: 'چل رہا ہے',
      paused: 'وقفہ',
      disabled: 'غیر فعال',
      error: 'خرابی',
      completed: 'مکمل'
    },
    deliveryLabels: {
      local: 'یہ ڈیسک ٹاپ',
      email: 'ای میل',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'روزانہ',
      weekdays: 'ہفتہ وار',
      weekly: 'ہفتہ وار',
      monthly: 'ماہانہ',
      hourly: 'گھنٹے میں',
      'every-15-minutes': 'ہر 15 منٹ',
      custom: 'حسبِ ضرورت'
    },
    scheduleHints: {
      daily: 'روزانہ شام 9:00 بجے',
      weekdays: 'پیر سے جمعہ تک شام 9:00 بجے',
      weekly: 'ہر پیر شام 9:00 بجے',
      monthly: 'ہر مہینے کے پہلے دن شام 9:00 بجے',
      hourly: 'ہر گھنٹے کے آغاز میں',
      'every-15-minutes': 'ہر 15 منٹ',
      custom: 'کرون نحو یا قدرتی زبان'
    },
    days: {
      '0': 'اتوار',
      '1': 'پیر',
      '2': 'منگل',
      '3': 'بدھ',
      '4': 'جمعرات',
      '5': 'جمعہ',
      '6': 'ہفتہ',
      '7': 'اتوار'
    },
    topOfHour: 'ہر گھنٹے کے آغاز پر',
    newCron: 'نیا کرون',
    emptyDescNew:
      'کرون ایکسپریشن پر پرامپٹ چلانے کا شیڈول بنائیں۔ OpenAmer اسے چلا کر نتائج آپ کے منتخب کردہ مقصد پر بھیجے گا۔',
    emptyDescSearch: 'زیادہ کشادہ تلاشی کی کوشش کریں۔',
    emptyTitleNew: 'ابھی کوئی شیڈول شدہ نوکری نہیں',
    emptyTitleSearch: 'کوئی مماثلہ نہیں',
    last: 'آخری:',
    next: 'اگلا:',
    noRuns: 'ابھی کوئی رن نہیں',
    manage: 'انتظام',
    showRuns: 'رنز دکھائیں',
    hideRuns: 'رنز چھپائیں',
    runHistory: 'رن کی تاریخچہ',
    actionsTitle: 'کرون نوکری کے اقدامات',
    resume: 'کرون جاری رکھیں',
    pause: 'کرون روکیں',
    resumeTitle: 'جاری رکھیں',
    pauseTitle: 'روکیں',
    triggerNow: 'ابھی چلایں',
    edit: 'کرون میں ترمیم کریں',
    deleteTitle: 'کرون کام حذف کریں؟',
    deleteDescPrefix: 'اس سے یہ ہٹا دیا جائے گا',
    deleteDescSuffix: 'مستقل طور پر۔ یہ فوری طور پر چلنا بند کر دے گا۔',
    deleting: 'حذف کیا جا رہا ہے...',
    resumed: 'کرون جاری ہو گیا',
    paused: 'کرون روک دیا گیا',
    triggered: 'کرون چلایا گیا',
    deleted: 'کرون حذف ہو گیا',
    created: 'کرون بنائیا گیا',
    updated: 'کرون اپ ڈیٹ ہو گیا',
    failedLoad: 'کرون کام لوڈ نہیں ہو سکے',
    failedUpdate: 'کرون کام اپ ڈیٹ نہیں ہو سکا',
    failedTrigger: 'کرون کام چلایا نہیں جا سکا',
    failedDelete: 'کرون کام حذف نہیں ہو سکا',
    failedSave: 'کرون جاب محفوظ نہیں ہو سکی',
    editTitle: 'کرون جاب میں ترمیم کریں',
    createTitle: 'نیا کرون جاب',
    editDesc: 'شیڈول، پرامپٹ یا ڈیلیوری ٹارگٹ اپ ڈیٹ کریں۔ تبدیلیاں اگلی بار لاگو ہوں گی۔',
    createDesc:
      'پرامپٹ کو خودکار طور پر چلانے کے لیے شیڈول کریں۔ کرون نحو یا "ہر 15 منٹ" جیسا قدرتی جملہ استعمال کریں۔',
    nameLabel: 'نام',
    namePlaceholder: 'صبح کی بریفنگ',
    promptLabel: 'پرامپٹ',
    promptPlaceholder: 'میرے غیر پڑھے ہوئے Slack دھاگوں کا خلاصہ بنائیں اور مجھے اوپر کے 5 ای میل کریں...',
    frequencyLabel: 'فریکنسی',
    deliverLabel: 'پہنچائیں',
    deliverNeedsHomeChannel: 'پہلے ہوم چینل مقرر کریں',
    modelLabel: 'ماڈل',
    modelDefault: 'ڈیفالٹ (گلوبل ماڈل)',
    customScheduleLabel: 'کسٹم شیڈول',
    customPlaceholder: '`0 9 * * *` یا ہفتے کے دن صبح 9 بجے',
    customHint: 'کرون ایکسپریشن، یا "ہر گھنٹے" یا "ہفتے کے دن صبح 9 بجے" جیسے جملے۔',
    optional: 'اختیاری',
    promptRequired: 'پرامپٹ درکار ہے۔',
    promptScheduleRequired: 'پرامپٹ اور شیڈول درکار ہیں۔',
    scheduleRequired: 'شیڈول لازمی ہے۔',
    scriptOnlyEditHint: 'صرف اسکرپٹ کا کام (کوئی AI پرامپٹ نہیں)۔ جوب آئی ڈی:',
    saveChanges: 'تبدیلیاں محفوظ کریں',
    createAction: 'کرون بنائیں',
    tabs: {
      jobs: 'کام',
      blueprints: 'بلیوپرنٹس'
    },
    blueprints: {
      tab: 'بلیوپرنٹس',
      startFrom: 'شروع کریں',
      custom: 'حسبِ ضرورت',
      subtitle: 'تیار آٹومیشنز',
      dialogDesc: 'تفصیلات بھریں اور شیڈول کریں۔',
      scheduleIt: 'شیڈول کریں',
      scheduling: 'شیڈول ہو رہا ہے...',
      scheduled: 'بلیوپرنٹ شیڈول ہو گیا',
      loading: 'بلیوپرنٹس لوڈ ہو رہے ہیں...',
      failedLoad: 'بلیوپرنٹس لوڈ نہیں ہو سکے',
      emptyTitle: 'کوئی بلیوپرنٹ دستیاب نہیں',
      emptyDesc: 'اس بیک اینڈ پر کوئی آٹومیشن بلیوپرنٹ دستیاب نہیں۔'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `دن ${value}`,
    everyDayAt: time => `ہر روز ${time} پر`,
    weekdaysAt: time => `ہفتے کے دن ${time}`,
    everyDayOfWeekAt: (day, time) => `ہر ${day} پر ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `ماہانہ دن ${dayOfMonth} پر ${time}`,
    everyHourAt: minute => `ہر گھنٹے پر :${minute}`,
    actionsFor: title => `عملیات برائے ${title}`,
    runOk: 'ٹھیک ہے',
    runFailed: 'ناکام'
  },
  artifacts: {
    search: 'آرٹی فیکٹس تلاش کریں...',
    refresh: 'آرٹی فیکٹس تازہ کریں',
    refreshing: 'آرٹی فیکٹس تازہ کیا جا رہے ہیں',
    indexing: 'حالیہ سیشن آرٹی فیکٹس کا اشاریہ بنایا جا رہا ہے',
    tabAll: 'سب کچھ',
    tabImages: 'تصاویر',
    tabFiles: 'فائلیں',
    tabLinks: 'لنکس',
    noArtifactsTitle: 'کوئی آرٹی فیکٹ نہیں ملا',
    noArtifactsDesc: 'سیشن کے ذریعے بنائی گئی تصاویر اور فائل آؤٹ پٹ یہاں نظر آئیں گے۔',
    failedLoad: 'آرٹی فیکٹس لوڈ نہیں ہو سکے',
    openFailed: 'کھولنا ناکام رہا',
    itemsImage: 'تصاویر',
    itemsLink: 'لنکس',
    itemsFile: 'فائلیں',
    itemsGeneric: 'اشیاء',
    zero: '۰',
    colTitleLink: 'لنک کا عنوان',
    colTitleFile: 'نام',
    colTitleDefault: 'عنوان / نام',
    colLocationLink: 'یو آر ایل',
    colLocationFile: 'پاتھ',
    colLocationDefault: 'مقام',
    colSession: 'سیشن',
    kindImage: 'تصویر',
    kindFile: 'فائل',
    kindLink: 'لنک',
    chat: 'چیٹ',
    copyUrl: 'URL کاپی کریں',
    copyPath: 'پاتھ کاپی کریں',
    rangeOf: (start, end, total) => `${start}-${end} میں سے ${total}`,
    goToPage: (itemLabel, page) => `جائیں ${itemLabel} صفحہ ${page}`
  },
  sidebar: {
    nav: {
      'new-session': 'نیا سیشن',
      skills: 'صلاحیتیں',
      messaging: 'پیغام رسانی',
      artifacts: 'آرٹی فیکٹس'
    },
    searchAria: 'سیشن تلاش کریں',
    searchPlaceholder: 'سیشن تلاش کریں…',
    clearSearch: 'تلاش صاف کریں',
    results: 'نتائج',
    pinned: 'پن شدہ',
    sessions: 'سیشنز',
    cronJobs: 'کرون جابز',
    groupAriaGrouped: 'سیشنز کو ایک فہرست کے طور پر دکھائیں',
    groupAriaUngrouped: 'سیشنز کو ورک اسپیس کے مطابق گروپ کریں',
    showProjects: 'پروجیکٹس دکھائیں',
    showSessions: 'سیشنز دکھائیں',
    groupTitleGrouped: 'سیشنز کا گروپ ہٹائیں',
    groupTitleUngrouped: 'ورک اسپیس کے مطابق گروپ کریں',
    allPinned: 'یہاں سب کچھ پن ہے۔ کوئی چیٹ حالیہ میں دکھانے کے لیے اس کا پن ہٹائیں۔',
    shiftClickHint: 'پن کرنے کے لیے چیٹ پر Shift-کلک کریں',
    noWorkspace: 'کوئی ورک اسپیس نہیں',
    noProject: 'کوئی پروجیکٹ نہیں',
    projectEmpty: 'ابھی کوئی سیشن نہیں',
    noSessions: 'ابھی کوئی سیشن نہیں',
    projects: {
      sectionLabel: 'پروجیکٹس',
      newButton: 'نیا پروجیکٹ',
      createTitle: 'نیا پروجیکٹ',
      createDesc: 'ورک اسپیس کا نام دیں اور ایک یا زیادہ فولڈر شامل کریں۔',
      renameTitle: 'پروجیکٹ کا نام تبدیل کریں',
      addFolderTitle: 'فولڈر شامل کریں',
      namePlaceholder: 'مثلاً Skunkworks',
      foldersLabel: 'فولڈرز',
      ideaLabel: 'آئیڈیا',
      ideaPlaceholder: 'یہ پروجیکٹ کس بارے میں ہے؟ (IDEA.md میں محفوظ ہوا)',
      ideaGenerate: 'خیال پیدا کریں',
      ideaGenerating: 'تیار کیا جا رہا ہے…',
      ideaShuffle: 'ٹیمپلیٹس شuffle کریں',
      noFolders: 'ابھی کوئی فولڈر شامل نہیں کیا گیا۔',
      addFolder: 'فولڈر شامل کریں',
      primaryBadge: 'بنیادی',
      removeFolder: 'ہٹائیں',
      create: 'بنائیں',
      menu: 'پروجیکٹ کے اقدامات',
      menuRename: 'نام بدلیں',
      menuAppearance: 'ظاہری شکل',
      noColor: 'کوئی رنگ نہیں',
      menuAddFolder: 'فولڈر شامل کریں',
      menuSetActive: 'فعال کریں',
      menuDelete: 'حذف کریں',
      reveal: 'فولڈر میں دکھائیں',
      copyPath: 'راستہ کاپی کریں',
      removeFromSidebar: 'سائیڈ بار سے چھپائیں',
      createFailed: 'پروجیکٹ نہیں بنا سکا',
      removeWorktreeFailed: 'ورک ٹری حذف نہیں کی جا سکی (غیر کمٹ� شدہ تبدیلیاں؟)',
      removeWorktreeConfirm:
        'اسے گیٹ سے ہٹائیں (ورک ٹری ڈائریکٹری حذف ہوگی؛ برانچ باقی رہے گی)، یا صرف لین کو سائیڈ بار سے چھپا کر ورک ٹری ڈسک پر رہنے دیں۔',
      removeWorktreeDirty:
        'اس ورک ٹری میں غیر کمٹٹ شدہ تبدیلیاں ہیں۔ زور سے حذف کریں (وہ تبدیلیاں ضائع ہو جائیں گی)، یا صرف لین چھپا کر ورک ٹری ڈسک پر رکھیں۔',
      forceRemove: 'زور سے حذف کریں',
      back: 'تمام منصوبے',
      staleBackend:
        'OpenAmer بیک اینڈ کو اپ ڈیٹ کریں تاکہ پروجیکٹس بنائے جا سکیں — آپ کا بیک اینڈ اس ڈیسک ٹاپ ایپ سے پرانا ہے (Settings → Updates → Backend).',
      deleteConfirm:
        'یہ محفوظ شدہ پروجیکٹ کو OpenAmer سے ہٹا دیتا ہے۔ فائلیں، git ریپوز، اور ورک ٹریز بغیر اثر کے رہیں گے۔',
      startWork: 'نیا ورک ٹری',
      newWorktreeTitle: 'نیا ورک ٹری',
      newWorktreeDesc: 'اس ورک ٹری کے لیے برانچ کا نام رکھیں۔',
      branchPlaceholder: 'مثلاً my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'برانچز تلاش کریں…',
      baseBranchNone: 'کوئی برانچ نہیں ملی',
      startWorkFailed: 'ورک ٹری نہیں بنایا جا سکا',
      convertBranch: 'برانچ تبدیل کریں…',
      convertBranchTitle: 'برانچ تبدیل کریں',
      convertBranchDesc: 'چیک آؤٹ شدہ برانچز کھولیں، یا فری برانچ کے لیے ورک ٹری بنائیں۔',
      convertBranchPlaceholder: 'برانچز تلاش کریں…',
      convertBranchInstead: 'موجودہ برانچ تبدیل کریں',
      branchOpenExisting: 'کھولیں',
      branchSwitchHome: 'ہوم پر سوئچ کریں',
      branchCreateWorktree: 'نیا ورک ٹری',
      branchesLoading: 'برانچز لوڈ ہو رہے ہیں…',
      noBranches: 'کوئی برانچ نہیں ملی',
      removeWorktree: 'ورک ٹری ہٹائیں',
      enter: label => `کھولیں ${label}`,
      reorder: label => `دوبارہ ترتیب دیں ${label}`,
      toggle: label => `ٹگل کریں ${label} سیشنز`
    },
    row: {
      sessionRunning: 'سیشن جاری ہے',
      needsInput: 'آپ کا جواب درکار ہے',
      waitingForAnswer: 'آپ کے جواب کا انتظار ہے',
      finishedUnread: 'مکمل — غیر پڑھا ہوا',
      backgroundRunning: 'پس منظری کام جاری ہے',
      renamed: 'نام تبدیل ہو گیا',
      renameFailed: 'نام تبدیل نہیں ہو سکا',
      renameTitle: 'سیشن کا نام تبدیل کریں',
      renameDesc: 'اس چیٹ کو قابلِ یاد عنوان دیں۔ خالی چھوڑ کر صاف کریں۔',
      untitledPlaceholder: 'بے نام سیشن',
      ageNow: 'اب',
      ageDay: 'د',
      ageHour: 'گھ',
      ageMin: 'منٹ',
      pin: 'پن کریں',
      unpin: 'اَن پن کریں',
      copyId: 'ID کاپی کریں',
      export: 'برآمد کریں',
      branchFrom: 'برانچ',
      rename: 'نام بدلیں',
      archive: 'آرکائیو کریں',
      newWindow: 'نئی ونڈو',
      hideTabBar: 'ٹیب بار چھپائیں',
      openInNewTab: 'نئے ٹیب میں کھولیں',
      openInSplit: 'اسپلٹ میں کھولیں',
      copyIdFailed: 'سیشن ID کاپی نہیں ہو سکی',
      sessionActions: 'سیشن ایکشنز',
      actionsFor: title => `عملیات برائے ${title}`,
      handoffOrigin: platform => `منجانب ${platform}`,
      ownedByProfile: profile => `پروفائل: ${profile}`,
      untitledChat: id => `چیٹ ${id}`
    },
    dateDivider: {
      today: 'آج کے اوقات',
      yesterday: 'کل',
      thisWeek: 'اس ہفتے کے اوقات',
      lastWeek: 'پچھلا ہفتہ',
      thisMonth: 'اس مہینے کے اوقات'
    },
    loading: 'لوڈ ہو رہا ہے…',
    loadMore: 'مزید لوڈ کریں',
    noMatch: query => `کوئی سیشن “${query}” سے مطابقت نہیں رکھتے۔`,
    newSessionIn: label => `نیا سیشن ${label} میں`,
    showMoreIn: (count, label) => `دکھائیں ${count} مزید ${label} میں`,
    loadCount: step => `لوڈ کریں ${step} مزید`
  },
  composer: {
    message: 'پیغام',
    placeholderStarting: 'OpenAmer شروع ہو رہا ہے...',
    placeholderReconnecting: 'OpenAmer سے دوبارہ جڑ رہا ہے…',
    placeholderFollowUp: 'فالو اپ بھیجیں',
    startVoice: 'آوازی گفتگو شروع کریں',
    queueMessage: 'پیغام قطار میں لگائیں',
    steer: 'موجودہ عمل کو رہنمائی دیں',
    stop: 'رکو',
    send: 'بھیجیں',
    speaking: 'بول رہا ہے',
    transcribing: 'لکھتا جا رہا ہے',
    thinking: 'سوچ رہا ہے',
    muted: 'خاموش',
    listening: 'سن رہا ہے',
    muteMic: 'مائیکروفون خاموش کریں',
    unmuteMic: 'مائیکروفون فعال کریں',
    stopListening: 'سننا بند کریں اور بھیجیں',
    stopShort: 'رکو',
    endConversation: 'آوازی گفتگو ختم کریں',
    endShort: 'ختم',
    stopDictation: 'لکھائی بند کریں',
    hotkeyDescs: {
      'composer.sendNewline': 'ارسال کریں · نئی لائن کے لیے Shift+Enter',
      'composer.sendQueued': 'اگلا قطاری راؤنڈ بھیجیں',
      'keybinds.openPanel': 'تمام کیبورڈ شارٹ کٹ',
      'composer.cancel': 'پاپ اوور بند کریں · رن منسوخ کریں',
      'composer.history': 'پاپ اوور / ہسٹری بدلیں',
      'composer.mention': 'فائلیں، فولڈرز، یو آر ایل اور گِت سے ریفرنس دیں',
      'composer.slash': 'سلیش کمانڈ پیلٹ',
      'composer.help': 'یہ فوری مدد (ختم کرنے کے لیے حذف کریں)'
    },
    attachUrlTitle: 'URL منسلک کریں',
    attachUrlDesc: 'OpenAmer صفحہ حاصل کر کے اسے اس راؤنڈ کے لیے بطور سیاق و حوالہ شامل کرے گا۔',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'مکمل URL شامل کریں، مثلاً',
    attach: 'منسلک کریں',
    attachmentOnly: 'صرف اٹیچمنٹ والا راؤنڈ',
    emptyTurn: 'خالی راؤنڈ',
    editingInComposer: 'کمپوزر میں ترمیم',
    editingQueuedInComposer: 'کمپوزر میں قطاری راؤنڈ کی ترمیم',
    queueEdit: 'ترمیم',
    queueSendNext: 'اگلا',
    queueSend: 'ارسال',
    queueDelete: 'حذف کریں',
    queueResume: 'جاری رکھیں',
    queueResumeTip: 'Stop کے ذریعے روکا گیا — قطاری راؤنڈز بھیجنا جاری رکھیں',
    transcribingDictation: 'ڈکٹیشن کی تحریر',
    voiceDictation: 'آواز سے ڈکٹیشن',
    speakReplies: 'جواب بلند لکھائیں',
    stopSpeakingReplies: 'جواب بلند پڑھنا بند کریں',
    lookupLoading: 'تلاش جاری ہے…',
    lookupNoMatches: 'کوئی مماثلہ نہیں۔',
    lookupTry: 'کوشش کریں',
    lookupOr: 'یا',
    commonCommands: 'عام کمانڈز',
    hotkeys: 'ہاٹ کیز',
    helpFooter: 'مکمل پینل کھولتا ہے · بیک اسپیس سے بند ہوتا ہے',
    commandDescs: {
      '/help': 'کمانڈز اور ہاٹ کیز کی مکمل فہرست',
      '/clear': 'نیا سیشن شروع کریں',
      '/resume': 'پچھلا سیشن جاری رکھیں',
      '/details': 'ٹرانسکرپٹ کی تفصیل کا درجہ کنٹرول کریں',
      '/copy': 'منتخب متن یا اسسٹنٹ کا آخری پیغام کاپی کریں',
      '/quit': 'OpenAmer سے خارج ہوں'
    },
    queueStuckTitle: 'کیو شد پیغام بھیجا نہیں جا سکا',
    queueStuckBody: 'کیو شدٹرن بھیجنے میں مسلسل ناکام رہا۔ یہ اب بھی قطار میں ہے — دوبارہ بھیجنے کی کوشش کریں۔',
    previewUnavailable: 'پیش نظارہ دستیاب نہیں',
    dictating: 'ڈکٹیشن',
    preparingAudio: 'آڈیو تیار کیا جا رہا ہے',
    speakingResponse: 'جواب بولا جا رہا ہے',
    readingAloud: 'بلند آواز سے پڑھا جا رہا ہے',
    themeSuggestions: 'ڈیسک ٹاپ تھیم کی تجاویز',
    noMatchingThemes: 'کوئی مماثل تھیم نہیں۔',
    themeTryPre: 'کوشش کریں',
    themeTryPost: '۔',
    attachLabel: 'منسلک کریں',
    files: 'فائلیں…',
    folder: 'فولڈر…',
    images: 'تصاویر…',
    pasteImage: 'تصویر چسپاں کریں',
    url: 'یو آر ایل…',
    promptSnippets: 'پرامپٹ اسنیپٹس…',
    tipPre: 'ٹپ: ٹائپ کریں',
    tipPost: 'فائلوں کو سیدھا حوالہ دینے کے لیے۔',
    wakingProfile: profile => `${profile} کو جاگایا جا رہا ہے…`,
    newSessionPlaceholders: [
      'ہم کیا بنا رہے ہیں؟',
      'OpenAmer کو ایک ٹاسک دیں',
      'آپ کے ذہن میں کیا ہے؟',
      'جو آپ کو چاہیے وہ بیان کریں',
      'ہمیں کیا حل کرنا چاہیے؟',
      'کسی بھی چیز کے بارے میں پوچھیں',
      'ایک مقصد کے ساتھ شروع کریں'
    ],
    followUpPlaceholders: [
      'ایک فالو اپ بھیجیں',
      'مزید سیاق و سباق شامل کریں',
      'درخواست کو بہتر بنائیں',
      'اگلا کیا؟',
      'اسے جاری رکھیں',
      'اسے مزید آگے بڑھائیں',
      'تبدیل کریں یا جاری رکھیں'
    ],
    queued: count => `${count} قطار میں`,
    queuedPaused: count => `${count} قطار میں — معطل`,
    attachments: count => `${count} منسلکہ${count === 1 ? '' : 's'}`,
    previewLabel: label => `پیش نظارہ ${label}`,
    couldNotPreview: label => `${label} کا پیش نظارہ نہیں کیا جا سکا`,
    removeAttachment: label => `${label} ہٹائیں`,
    snippetsTitle: 'پروپٹ ٹکڑے',
    snippetsDesc: 'کومپوزر میں ڈالنے کے لیے ایک سٹارٹر پروپٹ منتخب کریں۔',
    dropFiles: 'فائلیں اٹیچ کرنے کے لیے ڈراپ کریں',
    dropSession: 'اس چیٹ کو لنک کرنے کے لیے ڈراپ کریں',
    snippets: {
      codeReview: {
        label: 'کوڈ ریویو',
        description: 'موجودہ تبدیلی کا جائزہ لیں تاکہ ریگریشنز، چھوٹے کیسز، اور گمشدہ ٹیسٹوں کا پتہ چل سکے۔',
        text: 'براہ کرم اس کا جائزہ لیں تاکہ بگز، ریگریشنز، اور گمشدہ ٹیسٹوں کا پتہ چل سکے۔'
      },
      implementationPlan: {
        label: 'نفاذ کا منصوبہ',
        description: 'کوڈ کو چھونے سے پہلے ایک طریقہ کار کا خاکہ بنائیں تاکہ تبدیلیوں پر توجہ رہے۔',
        text: 'براہ کرم کوڈ تبدیل کرنے سے پہلے ایک مختصر نفاذ کا منصوبہ بنائیں۔'
      },
      explainThis: {
        label: 'اس کی وضاحت کریں',
        description: 'منتخب کردہ کوڈ کیسے کام کرتا ہے اس کی وضاحت کریں اور اہم فائلوں کے لنکس دیں۔',
        text: 'براہ کرم وضاحت کریں کہ یہ کیسے کام کرتا ہے اور مجھے اہم فائلوں کی نشاندہی کریں۔'
      }
    },
    promptLab: {
      title: 'پرامپٹ لیب',
      description:
        'کمپوزر کے لیے شروع کرنے کا پرامپٹ منتخب کریں: اسے تلاش کریں، موضوع کے لحاظ سے دیکھیں، یا اپنا محفوظ کریں۔',
      searchPlaceholder: 'پرامپٹس تلاش کریں',
      saved: 'محفوظ پرامپٹس',
      savedEmpty: 'ابھی تک کوئی محفوظ پرامپٹ نہیں',
      topicsTitle: 'موضوعات',
      showLess: 'کم دکھائیں',
      showMore: 'مزید دکھائیں',
      filterAll: 'سب',
      filterCore: 'OpenAmer',
      filterOwn: 'میرے',
      empty: 'کوئی پرامپٹ نہیں ملا',
      emptyHint: 'دوسرا موضوع منتخب کریں یا تلاش صاف کریں۔',
      newPrompt: 'نیا پرامپٹ',
      newPromptTitle: 'عنوان',
      newPromptBody: '[پلیس ہولڈرز] کے ساتھ پرامپٹ متن',
      savePrompt: 'پرامپٹ محفوظ کریں',
      cancelPrompt: 'منسوخ کریں',
      bookmark: 'پرامپٹ بک مارک کریں',
      unsavePrompt: 'بک مارک ہٹائیں',
      removePrompt: 'پرامپٹ حذف کریں',
      suggestedByCore: 'OpenAmer کی تجویز کردہ',
      createdByYou: 'آپ نے بنایا',
      insertHint: 'کسی پرامپٹ پر یہ اسے کمپوزر میں داخل کرتا ہے',
      topics: {
        analyze: 'تجزیہ کریں',
        ask: 'پوچھیں',
        assist: 'مدد کریں',
        followUp: 'پیگیری',
        code: 'کوڈ',
        create: 'تخلیق کریں',
        edit: 'ترمیم کریں',
        learn: 'سیکھیں',
        optimize: 'بہتر بنائیں',
        personalize: 'ذاتی بنائیں',
        prepare: 'تیار کریں',
        troubleshoot: 'خرابی کا حل کریں'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI کی مدد سے کیا گیا تجزیہ اور دستی تجزیے کا [purpose] کے لیے موازنہ کریں: طاقتیں، کمزوریاں، اور یہ کہ کون سا طریقہ کس صورتحال میں بہتر ہے۔',
          title: 'AI اور دستی تجزیے کا موازنہ'
        },
        'compare-options': {
          body: '[Option A] اور [Option B] کے pros اور cons کو [project] کے لیے ایک ہی معیار کے مطابق فہرست کریں، پھر وجہ کے ساتھ ایک کی سفارش کریں۔',
          title: 'اختیارات A اور B کا وزن'
        },
        'compare-history': {
          body: '[projects or approaches] نے [time range] میں کیسی کارکردگی دکھائی، اور اب بھی لاگو ہونے والے سبق نکالیں۔',
          title: 'past کی کارکردگی کا موازنہ'
        },
        'summarize-differences': {
          body: '[tool 1] اور [tool 2] کے اہم فرق کو [use case] کے لیے ایک جدول میں خلاصہ کریں: صلاحیت، لاگت، محنت، خطرہ۔',
          title: 'ٹولز کے فرق کا خلاصہ'
        },
        'root-cause': {
          body: '[symptom] کا تجزیہ کریں اور بنیادی وجہ کو ضمنی اثر سے الگ کریں۔ ہر فرضیے کے لیے وہ جانچ بتائیں جو اسے باطل ثابت کرے۔',
          title: 'وجہ کو علامت سے الگ کریں'
        },
        'measure-claim': {
          body: 'میرا دعویٰ [claim] ہے۔ وہ درست پیمائش متعین کریں جو اسے ثابت یا باطل کرے، پھر اسے چلائیں اور عدد بتائیں۔',
          title: 'دعوے کو پیمائش میں بدلیں'
        },
        'clarify-scope': {
          body: '[task] کو لاگو کرنے سے پہلے مجھ سے وہ پانچ سوال پوچھو جن کے جوابات ڈیزائن کو سب سے زیادہ بدل دیں گے۔',
          title: 'تعمیر سے پہلے وضاحت کرو'
        },
        'challenge-assumptions': {
          body: '[area] کے بارے میں اس منصوبے کی ہر فرضیہ درج کرو۔ نشان زد کرو کہ کون سی تصدیق شدہ ہیں اور کون سی اندازے ہیں۔',
          title: 'چھپی ہوئی فرضیات ظاہر کرو'
        },
        'whats-missing': {
          body: '[goal] کو مکمل کہنے کے لیے یہاں کیا کم ہے؟ ثبوت، ٹیسٹ، دستاویزات اور ایرر ہینڈلنگ کے خلا الگ الگ بتاؤ۔',
          title: 'اب بھی کیا کم ہے'
        },
        'decision-record': {
          body: '[decision] کے لیے مختصر فیصلہ ریکارڈ لکھو: پس منظر، غور کیے گئے اختیارات، انتخاب، نتائج، اور کیا اسے الٹا سکتا ہے۔',
          title: 'فیصلہ ریکارڈ لکھو'
        },
        'second-opinion': {
          body: '[plan or code] کا شکی نقاد بنو۔ تمہاری شرط کہاں ہے کہ یہ پہلے ٹوٹے گا، اور اس کے خلاف سب سے سستا احتیاطی قدم کیا ہے؟',
          title: 'دوسری رائے حاصل کرو'
        },
        'plan-my-day': {
          body: 'اس منصوبے کے کھلے کاموں کو اثر کے لحاظ سے ترتیب دیرو اور آج میں نے تین کام چنو جو کرنے ہیں، ہر ایک کی وجہ کے ساتھ۔',
          title: 'میرا دن منصوبہ بناؤ'
        },
        'summarize-thread': {
          body: 'اس گفتگو کا خلاصہ کرو: کیے گئے فیصلے، کھلے سوالات، اور آگے کیا ہوگا۔ 150 لفظوں سے کم رکھو۔',
          title: 'اس دھاگے کا خلاصہ کرو'
        },
        'draft-reply': {
          body: '[message] کا جواب میری آواز میں لکھو: مختصر، حقیقت پسندانہ، بغیر بھرائے ہوئے الفاظ۔ وہ ایک چیز نامو جس کی مجھے اب بھی ان سے ضرورت ہے۔',
          title: 'جواب کا مسودہ لکھو'
        },
        checklist: {
          body: '[goal] کو ترتیب والی چیک لسٹ میں بدلو، ہر آئٹم کے ساتھ تصدیقی قدم، تاکہ بغیر ثبوت کے کسی چیز کو مکمل نہ کہا جا سکے۔',
          title: 'اسے چیک لسٹ میں بدلو'
        },
        'meeting-notes': {
          body: 'ان نوٹس کو ذمہ دار اور اگلا قدم کے ساتھ کاموں میں بدلو، پھر بتاؤ کیا اب بھی غیر طے شدہ ہے۔',
          title: 'نوٹس سے کام'
        },
        'resume-work': {
          body: 'اس منصوبے کی موجودہ حالت پڑھو اور مجھے واضح بتاؤ کہ ہم کہاں رکے، کیا تصدیق شدہ ہے، اور اگلا قدم کیا ہے۔',
          title: 'جہاں رکے تھے وہاں سے جاری کرو'
        },
        'find-open-todos': {
          body: 'اس منصوبے میں TODO، FIXME اور ادھورا کوڈ تلاش کرو، پھر انہیں چھوڑنے کی صورت میں خطرے کے لحاظ سے درجہ بندی کرو۔',
          title: 'کھلے سرے تلاش کرو'
        },
        'recap-session': {
          body: '[topic] پر پچھلے سیشن کا خلاصہ کرو: ڈسک پر کیا تبدیل ہوا، کیا صرف دعویٰ کیا گیا، اور کس چیز کو اب بھی ثبوت درکار ہے۔',
          title: 'آخری سیشن کا خلاصہ'
        },
        'catch-up-changes': {
          body: 'مجھے دکھائیں کہ اس ریپو میں [تاریخ یا کمٹ] کے بعد کیا تبدیل ہوا ہے اور برتاؤ کے تبدیلیوں کو ریفیکٹرز اور فارمیٹنگ سے الگ کریں۔',
          title: 'تبدیلیوں سے آگاہ ہوں'
        },
        'restore-context': {
          body: 'ریپو اور نوٹس سے [ٹاسک] کے لیے میرا سیاق و سباق دوبارہ بنائیں: یہ کیا کرتا ہے، کیسے ٹیسٹ کیا جاتا ہے، اور کہاں عام طور پر ناکام ہوتا ہے۔',
          title: 'میرا سیاق و سباق بحال کریں'
        },
        'code-review': {
          body: 'موجودہ تبدیلی کا جائزہ لیں برگریشنز، چھوٹے کیسز اور گمشدہ ٹیسٹ کے لیے۔ نتائج کو شدت کے ساتھ رپورٹ کریں، فائل اور لائن کے ساتھ۔',
          title: 'کوڈ ریویو'
        },
        'implementation-plan': {
          body: 'کوڈ کو چھونے سے پہلے مختصر نفاذ کا منصوبہ لکھیں: فائلیں، تبدیلیوں کا ترتیب، خطرات، اور ہر قدم کی تصدیق کیسے ہوگی۔',
          title: 'نفاذ کا منصوبہ'
        },
        'explain-this': {
          body: 'یہ کیسے کام کرتا ہے وضاحت کریں اور مجھے کلیدی فائلوں کی طرف اشارہ کریں: انٹری پوائنٹ، ڈیٹا فلو، اور غیر واضح حصہ۔',
          title: 'اس کوڈ کی وضاحت کریں'
        },
        'write-tests': {
          body: 'وہ ٹیسٹ لکھیں جو اس تبدیلی میں غائب ہیں، ایک ایسا بھی شامل کریں جو درستگی سے پہلے ناکام ہو۔ انہیں چلائیں اور آؤٹ پٹ دکھائیں۔',
          title: 'غائب ٹیسٹ لکھیں'
        },
        'find-bug': {
          body: 'پتا لگائیں کہ [سیمپٹوم] کیوں ہوتا ہے۔ ایک وقت میں ایک مفروضہ بنائیں، پیمائش سے ثابت یا ختم کریں، اور پھر کوڈ بدلیں۔',
          title: 'بگ تلاش کریں'
        },
        'tighten-diff': {
          body: 'اس تبدیلی کو سب سے چھوٹے فرق تک کم کریں جو مسئلہ حل کرے۔ بتائیں کہ آپ کیا چھوڑیں گے اور کیوں۔',
          title: 'فرق چھوٹا رکھیں'
        },
        'scaffold-feature': {
          body: 'پہلے سے آخر تک [فیچر] کا اسکافولڈ بنائیں: ڈیٹا ماڈل، انٹری پوائنٹ، ٹیسٹ اور دستاویزات۔ ہر بنائی گئی فائل کا نام لکھیں۔',
          title: 'فیچر اسکافولڈ کریں'
        },
        'write-readme': {
          body: 'اس پروجیکٹ کے لیے README لکھیں: یہ کیا کرتا ہے، کیسے چلایا جائے، کیسے تصدیق ہو کہ کام کر رہا ہے، اور معلوم حدود۔',
          title: 'README لکھیں'
        },
        'api-endpoint': {
          body: '[ریسورس] کے لیے ایک اینڈپوائنٹ شامل کریں: روٹ، توثیق، غلطی کے کیسز اور ہر کیس کے لیے ٹیسٹ۔ موجودہ پیٹرن پر عمل کریں۔',
          title: 'اینڈپوائنٹ شامل کریں'
        },
        'ui-component': {
          body: '[کمپوننٹ] کو موجودہ بنیادیات کے ساتھ بنائیں: لوڈنگ، خالی، غلطی اور مکمل کے لیے سٹیٹس، اور کی بورڈ رسائی۔',
          title: 'UI کمپوننٹ بنائیں'
        },
        'sample-data': {
          body: '[entity] کے لیے حقیقت پسندانہ نمونہ ڈیٹا بنائیں: 20 قطاریں جو UI کے لیے اہم کنارے کیسیز ظاہر کریں۔',
          title: 'نمونہ ڈیٹا بنائیں'
        },
        'rename-across': {
          body: '[old name] کو [new name] میں ہر جگہ بدلیں، بشمول ٹیسٹس، دستاویزات اور کنفیگ۔ ترمیم سے پہلے فہرست دکھائیں۔',
          title: 'پورے کوڈ بیس میں نام بدلیں'
        },
        'extract-function': {
          body: '[block] کو ایک مخصوص نام والی فنکشن میں نکالیں اور اس کا ٹیسٹ لکھیں۔ رویہ بالکل وہی رکھیں اور بتائیں کہ نام صحیح کیوں ہے۔',
          title: 'ایک فنکشن نکالیں'
        },
        'migrate-api': {
          body: '[call site] کو [new API] پر منتقل کریں۔ ہر رویہ فرق کی فہرست بنائیں اور ہر ایک کو ٹیسٹ کے ذریعے پورا کریں۔',
          title: 'نئے API پر منتقل ہوں'
        },
        'update-deps': {
          body: '[dependency] کو تازہ ترین مطابقت پذیر ورژن پر اپ ڈیٹ کریں، چیکس چلائیں، اور بتائیں کہ کیا ٹوٹا اور اسے درست کرنے والا ڈف دکھائیں۔',
          title: 'ڈیپنڈنسیز اپ ڈیٹ کریں'
        },
        'format-pass': {
          body: '[path] پر فارمیٹر چلائیں اور اسے الگ کمیٹ میں رکھیں تاکہ اگلا اصل تغییر پڑھنے کے لائق ہو۔ ثابت کریں کہ ڈف صرف فارمیٹنگ کا ہے۔',
          title: 'صرف فارمیٹنگ کا پاس'
        },
        'tour-codebase': {
          body: 'مجھے اس کوڈ بیس کا مطالعہ کا دورہ دیں: وہ پانچ فائلیں جو اس کا زیادہ تر حصہ سمجھاتی ہیں، درست ترتیب میں، ہر ایک کے لیے ایک جملہ۔',
          title: 'کوڈ بیس کا دورہ کریں'
        },
        'teach-concept': {
          body: 'مجھے [concept] سکھائیں، [related thing] کے بارے میں میری موجودہ معلومات سے شروع کرتے ہوئے، ایک حل شدہ مثال اور ایک کھٹکے کے ساتھ۔',
          title: 'مجھے تصور سکھائیں'
        },
        'trace-dataflow': {
          body: '[value] کا سلسلہ ٹریس کریں، جہاں سے یہ سسٹم میں داخل ہوتا ہے سے لے کر جہاں محفوظ اور دکھایا جاتا ہے۔ ہر مرحلے کو فائل اور فنکشن کے نام سے بتائیں۔',
          title: 'ڈیٹا کا بہاو ٹریس کریں'
        },
        'quiz-me': {
          body: '[topic] پر مجھے پانچ سوالوں سے امتحان لیں جو بڑھتے جائیں، پھر جو میں چھوڑوں انہیں سمجھائیں۔',
          title: 'مجھے امتحان لیں'
        },
        'reading-list': {
          body: '[topic] پر میرے لیے مختصر مطالعہ کی فہرست دیں: پہلے بنیادی ذرائع، ہر ایک کے لیے بتائیں کہ وہ کیا جواب دیتا ہے اور کیا نہیں۔',
          title: 'مطالعہ کی فہرست مرتب کریں'
        },
        'profile-hotpath': {
          body: '[path or function] کا پروفائل بنائیں اور اعداد کے ساتھ سب سے بڑے تین اخراجات بتائیں۔ پیمائش دوبارہ ہونے تک کچھ بھی تبدیل نہ کریں۔',
          title: 'گرم راستے کا پروفائل بنائیں'
        },
        'reduce-tokens': {
          body: '[prompt or request] کا ٹوکن لاگت آدھا کریں، بغیر ان حصوں کے جو جواب بدلتے ہیں۔ پہلے اور بعد کا فرق دکھائیں۔',
          title: 'ٹوکن کی لاگت کم کریں'
        },
        'cache-plan': {
          body: '[call] کے لیے کیش ڈیزائن کریں: کلید، انویلیڈیشن، پرانی ڈیٹا کا خطرہ اور وہ ٹیسٹ جو ثابت کرتا ہے کہ پرانی ڈیٹا کی قراءت نہیں ہو سکتی۔',
          title: 'کیش شامل کریں'
        },
        'query-tuning': {
          body: '[query] کو تیز کریں اور پلان پہلے اور بعد میں دکھائیں۔ اگر پلان نہیں بدلتا تو یہ بتائیں اور رک جائیں۔',
          title: 'کوئری ٹیون کریں'
        },
        'bundle-size': {
          body: '[bundle] کو [size] تک بڑھانے کی وجہ بتائیں اور رویہ نہ بدلے اسے ہٹا دیں۔ حجم کے فرق کو ثابت کریں۔',
          title: 'بندل کا حجم کم کریں'
        },
        'set-tone': {
          body: 'اب سے [tone, e.g. blunt and short] میں جواب دیں۔ کوڈ اور کمِٹس انگریزی میں رکھیں۔',
          title: 'لہجہ مقرر کریں'
        },
        'set-format': {
          body: 'پہلے نتیجہ بتائیں، پھر زیادہ سے زیادہ تین معاون سطریں۔ نہ کوئی تعارفی بات، نہ آخر میں خلاصہ۔',
          title: 'جواب کا انداز مقرر کریں'
        },
        'define-boundaries': {
          body: 'اس منصوبے کے لیے یہ اصول یاد رکھیں: ہمیشہ [do this]، کبھی [do that] نہیں۔ انہیں دوبارہ پوچھے بغیر لاگو کریں۔',
          title: 'کرنے اور نہ کرنے کی حدود مقرر کریں'
        },
        'remember-context': {
          body: 'اسے پائیدار سیاق طور پر محفوظ کریں: [fact]۔ آئندہ نشستوں میں پوچھے بغیر استعمال کریں۔',
          title: 'یہ سیاق یاد رکھیں'
        },
        'explain-my-style': {
          body: 'میرے حالیہ پیغامات پڑھیں اور پانچ نکات میں میرا کام کا انداز بیان کریں، پھر بتائیں کہ اسے ڈھانے کے لیے آپ کو کیا بدلنا چاہیے۔',
          title: 'میرا انداز پڑھیں'
        },
        'release-checklist': {
          body: '[version] کے لیے ریلیز چیک لسٹ لکھیں: کیا تصدیق شدہ ہے، کیا شپ ہو رہا ہے، کیا اعلان ہو رہا ہے، اور رول بیک کا محرک۔',
          title: 'ریلیز چیک لسٹ'
        },
        'migration-plan': {
          body: '[change] کے لیے مائیگریشن پلان لکھیں: مراحل کی ترتیب، کون سا کام محفوظ طور پر دو بار چل سکتا ہے، اور ہر مرحلے کی تصدیق کیسے کریں۔',
          title: 'مائیگریشن پلان'
        },
        'test-plan': {
          body: '[feature] کے لیے ٹیسٹ پلان لکھیں: اہم کیسز، ہر ایک کے لیے ایک ٹیسٹ، اور آپ پہلے کون سا لکھتے۔',
          title: 'ٹیسٹ پلان'
        },
        'risk-register': {
          body: '[plan] کے خطرات امکان، اثر اور ہر ایک کا سب سے سستا ابتدائی اشارہ کے ساتھ درج کریں۔',
          title: 'خطرات کا رجسٹر'
        },
        'rollback-plan': {
          body: '[change] کے لیے رول بیک پلان لکھیں: واپسی کے درست قدم، کون سا ڈیٹا محفوظ رکھنا ہے، اور یہ ثابت کرنا کہ رول بیک کامیاب رہا۔',
          title: 'رول بیک پلان'
        },
        'debug-repro': {
          body: '[bug] کی سب سے چھوٹی نقل بنائیں اور اسے ناکام ہوتا دکھائیں۔ جب تک نقل قابلِ اعتماد نہ ہو، کوئی fix نہیں۔',
          title: 'نقل بنائیں'
        },
        'read-stacktrace': {
          body: 'یہ اسٹیک ٹریس پڑھیں، پہلا فریم بتائیں جو ہمارا اپنا ہے، اور بتائیں کہ اس نقطے پر کوڈ کی کیا حالت تھی۔',
          title: 'اسٹیک ٹریس پڑھیں'
        },
        'flaky-test': {
          body: 'معلوم کریں کہ [test] flaky کیوں ہے: ٹائمنگ، مشترکہ حالت یا ماحول؟ ثبوت رپورٹ کریں، پھر وجہ کا علاج کریں۔',
          title: 'Flaky ٹیسٹ کو قابو میں لیں'
        },
        'env-diff': {
          body: 'اس ماحول کا موازنہ کریں جہاں [thing] کام کرتا ہے اور اس کا جہاں ناکام ہوتا ہے: ورژن، پاتھ، ماحولی متغیرات، اجازتیں۔',
          title: 'ماحولوں کا موازنہ کریں'
        },
        'recover-state': {
          body: 'یہ حالت خراب ہے: [symptom]۔ طے کریں کہ کون سا حصہ اب بھی سالم ہے، اس کا بیک اپ لیں، پھر ایک قابلِ تصدیق قدم کے بعد ایک کر کے مرمت کریں۔',
          title: 'خراب حالت کی بحالی'
        }
      }
    }
  },
  statusStack: {
    coding: {
      scopeLastTurn: 'آخری بار',
      commit: 'کمیٹ کریں',
      commitAndPush: 'کمیٹ اور پش کریں',
      generateCommitMessage: 'کمیٹ پیغام بنائیں',
      stopGenerating: 'بنانا بند کریں',
      createPr: 'PR بنائیں',
      openPr: 'PR کھولیں',
      ghMissing: 'GitHub CLI (gh) انسٹال کریں اور PR کھولنے کے لیے سائن ان کریں',
      agentShip: 'OpenAmer سے PR کھولنے کو کہیں',
      agentShipPrompt:
        'موجودہ تبدیلیوں کا جائزہ لیں، واضح conventional-commit پیغام کے ساتھ انہیں کمیٹ کریں، برانچ پش کریں اور پل ریکویسٹ کھولیں۔',
      newBranch: 'نئی برانچ',
      worktrees: 'ورک ٹریز',
      title: 'ورکنگ ٹری',
      noBranch: 'کوئی برانچ نہیں',
      detached: 'الگ (detached)',
      clean: 'صاف',
      changed: count => `${count} تبدیل شدہ`,
      ahead: count => `${count} آگے`,
      behind: count => `${count} پیچھے`,
      review: 'جائزہ',
      close: 'بند کریں',
      openChanges: 'تبدیلیاں کھولیں',
      openFile: 'فائل کھولیں',
      stage: 'اسٹیج کریں',
      unstage: 'اسٹیج سے ہٹائیں',
      stageAll: 'سب اسٹیج کریں',
      viewAsTree: 'ٹری کے طور پر دیکھیں',
      viewAsList: 'لسٹ کے طور پر دیکھیں',
      revert: 'واپس لیں',
      revertAll: 'سب واپس لیں',
      revertConfirm: 'اس فائل کی تبدیلیاں ختم کر کے اسے کمٹ شدہ حالت میں بحال کریں؟ اسے واپس نہیں لایا جا سکتا۔',
      revertAllConfirm: 'ہر تبدیلی کو ختم کریں اور فائلوں کو کمٹ شدہ حالت میں بحال کریں؟ اسے واپس نہیں لایا جا سکتا۔',
      staged: 'اسٹیج شدہ',
      noChanges: 'کوئی تبدیلی نہیں',
      notRepo: 'گٹ (git) ریپوزٹری نہیں ہے',
      noDiff: 'دکھانے کے لیے کوئی فرق (diff) نہیں',
      scopeUncommitted: 'غیر کمٹ شدہ',
      scopeBranch: 'برانچ',
      commitPlaceholder: 'پیغام (کمٹ کرنے کے لیے ⌘↵)',
      branchOffFrom: base => `${base} سے نئی برانچ`,
      switchTo: branch => `${branch} پر سوئچ کریں`,
      switchFailed: branch => `${branch} پر سوئچ نہیں کیا جا سکا`
    },
    agents: 'ایجنٹس',
    background: count => `${count} پس منظر`,
    subagents: count => `${count} ذیلی ایجنٹ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ٹاسکس ${done}/${total}`,
    running: 'چل رہا ہے',
    stop: 'روکیں',
    dismiss: 'ختم کریں',
    exit: code => `باہر نکلیں ${code}`
  },
  updates: {
    stages: {
      idle: 'تیار ہو رہے ہیں…',
      prepare: 'تیار ہو رہے ہیں…',
      fetch: 'ڈاؤن لوڈ ہو رہا ہے…',
      pull: 'تقریباً مکمل…',
      pydeps: 'اختتام کر رہے ہیں…',
      update: 'OpenAmer اپ ڈیٹ ہو رہا ہے…',
      rebuild: 'ڈیسک ٹاپ ایپ دوبارہ بنایی جا رہی ہے…',
      restart: 'OpenAmer کو دوبارہ شروع کیا جا رہا ہے…',
      done: 'اپ ڈیٹ مکمل',
      manual: 'اپ ڈیٹ ٹرمینل سے کریں',
      guiSkew: 'ڈیسک ٹاپ ایپ اپ ڈیٹ کریں',
      error: 'اپ ڈیٹ روک دیا گیا ہے'
    },
    checking: 'اپ ڈیٹس تلاش کی جا رہی ہیں…',
    checkFailedTitle: 'اپ ڈیٹس چیک نہیں کی جا سکیں',
    tryAgain: 'دوبارہ کوشش کریں',
    notAvailableTitle: 'اپ ڈیٹ دستیاب نہیں',
    unsupportedMessage: 'اس OpenAmer ورژن کو ایپ کے اندر سے اپ ڈیٹ نہیں کیا جا سکتا۔',
    connectionRetry: 'اپنا کنکشن چیک کرکے دوبارہ کوشش کریں۔',
    latestBody: 'آپ سب سے تازہ ورژن استعمال کر رہے ہیں۔',
    latestBodyBackend: 'بیک اینڈ سب سے تازہ ورژن پر چل رہا ہے۔',
    allSetTitle: 'آپ تیار ہیں',
    availableTitle: 'نیا اپ ڈیٹ دستیاب ہے',
    availableBody: 'OpenAmer کا نیا ورژن انسٹال کرنے کے لیے تیار ہے۔',
    availableTitleBackend: 'بیک اینڈ اپ ڈیٹ دستیاب ہے',
    availableBodyBackend: 'متصل OpenAmer بیک اینڈ کا نیا ورژن انسٹال کرنے کے لیے تیار ہے۔',
    availableBodyNoChangelog: 'نیا ورژن تیار ہے۔ اس انسٹال قسم کے لیے ریلیز نوٹس دستیاب نہیں۔',
    updateNow: 'ابھی اپ ڈیٹ کریں',
    applyStatus: {
      noReturn: 'بیک اینڈ دوبارہ آن لائن نہیں ہوا۔ اپ ڈیٹ شاید مکمل نہ ہو — بیک اینڈ ہوسٹ چیک کریں۔',
      preparing: 'بیک اینڈ اپ ڈیٹ ہو رہا ہے…',
      pulling: 'بیک اینڈ اپ ڈیٹ ہو رہا ہے…',
      restarting: 'اپ ڈیٹ لوڈ کرنے کے لیے بیک اینڈ ری اسٹارٹ ہو رہا ہے…',
      notAvailable: 'اس بیک اینڈ کے لیے اپ ڈیٹ دستیاب نہیں ہے۔',
      failed: 'بیک اینڈ اپ ڈیٹ ناکام ہو گیا۔'
    },
    appErrors: {
      updateLocked:
        'اپ ڈیٹ منسوخ: کوئی دوسرا OpenAmer ونڈو یا openamer چلا رہا ٹرمینل اس انسٹال کو کھلا رکھا ہے۔ اسے بند کرکے دوبارہ کوشش کریں۔',
      updateFailed: 'اپ ڈیٹ مکمل نہیں ہوا۔ کوئی فکر نہیں — کچھ بھی ضائع نہیں ہوا۔ اب دوبارہ کوشش کر سکتے ہیں۔'
    },
    maybeLater: 'شاید بعد میں',
    moreChanges: count => `+ ${count} مزید تبدیلیاں${count === 1 ? '' : 's'} شامل ہیں۔`,
    manualTitle: 'اپنے ٹرمینل سے اپ ڈیٹ کریں',
    manualBody:
      'آپ نے کمانڈ لائن سے OpenAmer انسٹال کیا ہے، اس لیے اپ ڈیٹس بھی وہیں چلیں گی۔ اسے اپنے ٹرمینل میں پیسٹ کریں:',
    manualPickedUp: 'اگلی بار لانچ کرنے پر OpenAmer نیا ورژن لے لے گا۔',
    guiSkewTitle: 'ڈیسک ٹاپ ایپ اپ ڈیٹ کریں',
    guiSkewBody:
      'بیک اینڈ اپ ڈیٹ ہو گیا ہے، لیکن یہ ڈیسک ٹاپ ایپ پیکیج تبدیل نہیں ہوا۔ مطابقت کے لیے OpenAmer ڈیسک ٹاپ ایپ (آپ کا AppImage / .deb / .rpm) اپ ڈیٹ یا دوبارہ انسٹال کریں۔',
    copy: 'کاپی',
    copied: 'کاپی ہو گیا',
    done: 'مکمل',
    applyingBody:
      'OpenAmer اپڈیٹر اپنی ونڈو میں کام کرتا ہے اور مکمل ہونے پر OpenAmer کو خود بخود دوبارہ کھول دیتا ہے۔ براہ کرم اپ ڈیٹ کے دوران OpenAmer کو خود سے دوبارہ نہ کھولیں۔',
    applyingBodyBackend:
      'ریموٹ بیک اینڈ اپ ڈیٹ لاگو کر رہا ہے اور ری اسٹارٹ ہوگا۔ واپسی پر OpenAmer خود بخود دوبارہ منسلک ہو جائے گا۔',
    applyingClose: 'اپ ڈیٹ چلنے کے دوران یہ ونڈو بند ہو جائے گی، پھر OpenAmer خود بخود دوبارہ کھل جائے گا۔',
    errorTitle: 'اپ ڈیٹ مکمل نہیں ہوئی',
    errorBody: 'کوئی فکر نہیں — کچھ بھی ضائع نہیں ہوا۔ آپ اب دوبارہ کوشش کر سکتے ہیں۔',
    notNow: 'ابھی نہیں'
  },
  install: {
    stageStates: {
      pending: 'زیرِ التوا',
      running: 'انسٹال ہو رہا ہے',
      succeeded: 'مکمل',
      skipped: 'چھوڑ دیا گیا',
      failed: 'ناکام'
    },
    oneTimeTitle: 'OpenAmer کو ایک بار انسٹال کرنا ضروری ہے',
    installCommand: 'انسٹال کمانڈ',
    copyCommand: 'کمانڈ کاپی کریں',
    viewDocs: 'انسٹال دستاویزات دیکھیں',
    installTo: 'یہاں انسٹال ہوگا',
    retryAfterRun: 'میں نے اسے چلا دیا ہے -- دوبارہ کوشش کریں',
    setupChoiceTitle: 'OpenAmer ڈیسک ٹاپ سیٹ ایپ کریں',
    setupChoiceDesc:
      'اس ایپ کو اپنے موجودہ OpenAmer گیٹ وے سے منسلک کریں، یا اس کمپیوٹر پر OpenAmer مقامی طور پر انسٹال کریں۔',
    connectExistingTitle: 'موجودہ OpenAmer سے منسلک ہوں',
    connectExistingShort: 'موجودہ سے منسلک کریں',
    connectExistingDesc:
      'سیشن ٹوکن یا براؤزر سائن اِن کے ساتھ ریموٹ بیک اینڈ استعمال کریں۔ کوئی مقامی انسٹال شروع نہیں ہوگا۔',
    installLocalTitle: 'OpenAmer مقامی طور پر انسٹال کریں',
    incompleteTokenTest: 'اس گیٹ وے کو آزمالنے سے پہلے سیشن ٹوکن درج کریں۔',
    testConnection: 'کنکشن آزمائیں',
    applyRemote: 'لاگو کریں اور دوبارہ جوڑیں',
    backToSetup: 'واپس',
    failedTitle: 'نصب ناکام',
    settingUpTitle: 'OpenAmer Agent سیٹ اپ ہو رہا ہے',
    finishingTitle: 'آخری مراحل مکمل کیے جا رہے ہیں',
    failedDesc:
      'انسٹالیشن کے مراحل میں سے ایک ناکام ہو گیا۔ ونڈوز پر ایسا اس وقت ہو سکتا ہے جب OpenAmer CLI یا ڈیسک ٹاپ کی کوئی اور انسٹینس چل رہی ہو۔ چلتی ہوئی OpenAmer انسٹینسز بند کریں، پھر دوبارہ کوشش کریں۔ مکمل ریکارڈ کے لیے نیچے دی گئی تفصیلات یا ڈیسک ٹاپ لاگ چیک کریں۔',
    activeDesc:
      'یہ ایک بار کا سیٹ اپ ہے۔ OpenAmer installer ڈپنڈنسیز downloading اور آپ کی مشین کو ترتیب دے رہا ہے۔ آئندہ launches اس مرحلے کو چھوڑ دیں گے۔',
    fetchingManifest: 'Installer manifest حاصل کیا جا رہا ہے...',
    error: 'خرابی',
    hideOutput: 'Installer output چھپائیں',
    showOutput: 'Installer output دکھائیں',
    noOutput: 'ابھی کوئی output نہیں۔',
    cancelling: 'منسوخ کیا جا رہا ہے...',
    cancelInstall: 'نصب منسوخ کریں',
    transcriptSaved: 'مکمل ریکارڈ محفوظ ہوا',
    copiedOutput: 'کاپی ہو گیا!',
    copyOutput: 'Output کاپی کریں',
    reloadRetry: 'دوبارہ لوڈ کریں اور کوشش کریں',
    installLocalDesc: 'OpenAmer ڈاؤن لوڈ کریں، اس کا Python ماحول بنائیں اور اس کمپیوٹر پر backend چلائیں۔',
    localStartUnavailable: 'مقامی انسٹال شروع نہیں ہو سکا۔ OpenAmer Desktop دوبارہ شروع کریں اور کوشش کریں۔',
    remoteSetupTitle: 'موجودہ OpenAmer سے منسلک ہوں',
    remoteSetupDesc:
      'اپنا gateway URL درج کریں۔ OpenAmer Desktop خود بخود معلوم کرے گا کہ اسے token یا براؤزر سائن اِن کی ضرورت ہے یا نہیں۔',
    remoteUrlDesc: 'OpenAmer gateway کا base URL استعمال کریں، بشمول https:// جب یہ ریموٹ ہو۔',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway authentication کا پتہ لگایا جا رہا ہے...',
    probeError: 'اس OpenAmer gateway تک رسائی نہیں ہو سکی۔',
    identityProvider: 'آپ کا identity provider',
    authSignedIn: 'براؤزر سائن اِن مکمل ہو گیا۔',
    connected: 'منسلک ہو گیا',
    signIn: 'سائن اِن کریں',
    enterUrlFirst: 'پہلے gateway URL درج کریں۔',
    signInIncomplete: 'Authentication مکمل ہونے سے پہلے سائن اِن کھڑکی بند ہو گئی۔',
    tokenDesc: 'ریموٹ gateway کے .env فائل سے session token چسپاں کریں۔',
    pasteSessionToken: 'Session token چسپاں کریں',
    incompleteSignInTest: 'اس OAuth-gated gateway کا ٹیسٹ کرنے سے پہلے سائن اِن کریں۔',
    unsupportedDesc: platform =>
      `خودکار پہلی بار انسٹالیشن ${platform} پر ابھی دستیاب نہیں ہے۔ ٹرمینل کھولیں اور نیچے دی گئی کمانڈ چلائیں، پھر اس ایپ کو دوبارہ لانچ کریں۔ بعد کے لانچز میں یہ مرحلہ چھوڑ دیا جائے گا۔`,
    remoteUrlTitle: 'گیٹ وے URL',
    authTitle: 'تصدیق',
    authNeedsOauth: provider => `اس گیٹ وے کی جانچ کرنے سے پہلے ${provider} کے ساتھ سائن ان کریں۔`,
    signInWith: provider => ` ${provider} کے ساتھ سائن ان کریں`,
    tokenTitle: 'سیشن ٹوکن',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} سے منسلک ہے۔`,
    progress: (completed, total) => `${completed}/${total} مراحل مکمل`,
    currentStage: stage => ` -- اب: ${stage}`,
    lines: count => `${count} سطریں${count === 1 ? '' : 's'}`
  },
  onboarding: {
    apiKeyOptions: {
      gemini: {
        short: 'Gemini ماڈلز',
        description: 'Google Gemini ماڈلز تک براہ راست رسائی۔'
      },
      xai: {
        short: 'Grok ماڈلز',
        description: 'xAI Grok ماڈلز تک براہ راست رسائی۔'
      },
      local: {
        short: 'سیلف ہوسٹڈ',
        description:
          'OpenAmer کو مقامی یا سیلف ہوسٹڈ OpenAI-م compatible اینڈ پوائنٹ کی طرف نشانہ کریں (vLLM، llama.cpp، Ollama، وغیرہ)۔'
      },
      fireworks: {
        short: 'ڈائریکٹ ماڈل API',
        description: 'Fireworks AI کے ہوسٹ شدہ ماڈلز تک براہ راست رسائی۔'
      },
      openrouter: {
        short: 'ایک کی، کئی ماڈلز',
        description: 'ایک ہی کی کے پیچھے سینکڑوں ماڈلز ہوسٹ کرتا ہے۔ نئی انسٹالیشنز کے لیے بہترین ڈیفالٹ۔'
      },
      openai: {
        short: 'GPT کلاس ماڈلز',
        description: 'OpenAI ماڈلز تک براہ راست رسائی۔'
      }
    },
    backToSignIn: 'سائن اِن پر واپس',
    getKey: 'کلید حاصل کریں',
    replaceCurrent: 'موجودہ قدر تبدیل کریں',
    pasteApiKey: 'API کلید پیسٹ کریں',
    localApiKeyPlaceholder: 'API کلید (اختیاری — صرف اگر آپ کے اینڈ پوائنٹ کو اس کی ضرورت ہو)',
    couldNotSave: 'اسناد محفوظ نہیں کر سکے۔',
    connecting: 'جڑ رہا ہے',
    update: 'اپ ڈیٹ کریں',
    flowSubtitles: {
      pkce: 'سائن اِن کے لیے آپ کا براؤزر کھولتا ہے، پھر یہاں جاری رہتا ہے',
      device_code: 'آپ کے براؤزر میں تصدیقی صفحہ کھولتا ہے — OpenAmer خودکار طور پر جڑ جاتا ہے',
      external: 'ایک بار اپنے ٹرمینل میں سائن اِن کریں، پھر چیٹ کرنے واپس آئیں'
    },
    signInFailed: 'سائن اِن ناکام۔ دوبارہ کوشش کریں۔',
    pickDifferentProvider: 'دوسرا فراہم کنندہ منتخب کریں',
    authorizeThere: 'وہاں OpenAmer کو اجازت دیں۔',
    copyAuthCode: 'اجازت کا کوڈ کاپی کریں اور نیچے پیسٹ کریں۔',
    pasteAuthCode: 'اجازت کا کوڈ پیسٹ کریں',
    reopenAuthPage: 'اجازت والا صفحہ دوبارہ کھولیں',
    reopenSignInPage: 'سائن اِن صفحہ دوبارہ کھولیں',
    waitingAuthorize: 'آپ کے اجازت دینے کا انتظار ہے...',
    signedIn: 'میں نے سائن اِن کر لیا ہے',
    reopenVerification: 'تصدیقی صفحہ دوبارہ کھولیں',
    copy: 'کاپی کریں',
    defaultModel: 'بنیادی ماڈل',
    freeTier: 'مفت درجہ',
    pro: 'پرو',
    free: 'مفت',
    change: 'تبدیل کریں',
    startChatting: 'شروع کریں',
    headerTitle: 'آئیے آپ کو OpenAmer Agent کے لیے سیٹ اپ کریں',
    headerDesc: 'چیٹنگ شروع کرنے کے لیے ماڈل فراہم کنندہ کو منسلک کریں۔ زیادہ تر آپشنز ایک کلک پر دستیاب ہیں۔',
    preparingInstall:
      'OpenAmer انسٹالیشن مکمل کر رہا ہے۔ پہلی بار چلانے پر اس میں عام طور پر ایک منٹ سے کم وقت لگتا ہے۔',
    starting: 'OpenAmer شروع ہو رہا ہے…',
    lookingUpProviders: 'پرووائیڈرز تلاش کیے جا رہے ہیں...',
    collapse: 'سمیٹ کریں',
    otherProviders: 'دیگر پرووائیڈرز',
    haveApiKey: 'میرے پاس API کی موجود ہے',
    chooseLater: 'میں بعد میں پرووائیڈر منتخب کروں گا',
    recommended: 'سفارش کردہ',
    connected: 'منسلک',
    featuredPitch: 'ایک سبسکرپشن، 300+ جدید ماڈلز — OpenAmer چلانے کا سفارش کردہ طریقہ',
    fireworksPitch: 'ڈائریکٹ ماڈل API — Fireworks کے ہوسٹ شدہ جدید ماڈلز',
    openRouterPitch: 'ایک کی، سینکڑوں ماڈلز — ایک بہترین ڈیفالٹ',
    startingSignIn: provider => `${provider} کے لیے سائن ان شروع ہو رہا ہے...`,
    verifyingCode: provider => `${provider} کے ساتھ آپ کے کوڈ کی تصدیق کی جا رہی ہے...`,
    connectedProvider: provider => `${provider} منسلک ہے`,
    connectedPicking: provider => `${provider} منسلک ہے۔ ڈیفالٹ ماڈل منتخب کیا جا رہا ہے...`,
    signInWith: provider => `${provider} کے ساتھ سائن ان کریں`,
    openedBrowser: provider => `ہم نے آپ کے براؤزر میں ${provider} کھول دیا ہے۔`,
    autoBrowser: provider =>
      `ہم نے آپ کے براؤزر میں ${provider} کھول دیا ہے۔ وہاں OpenAmer کو اجازت دیں اور آپ خود بخود منسلک ہو جائیں گے — کچھ بھی کاپی یا پیسٹ کرنے کی ضرورت نہیں ہے۔`,
    externalPending: provider =>
      `${provider} اپنے CLI کے ذریعے سائن اِن کرتا ہے۔ یہ کمانڈ ٹرمینل میں چلائیں، پھر واپس آ کر "میں سائن اِن کر چکا ہوں" منتخب کریں:`,
    deviceCodeOpened: provider => `ہم نے آپ کے براؤزر میں ${provider} کھول دیا ہے۔ وہاں یہ کوڈ درج کریں:`,
    price: (input, output) => `${input} ان پٹ / ${output} آؤٹ پٹ فی ملین ٹوکن`,
    docs: provider => `${provider} دستاویزات`
  },
  modelPicker: {
    title: 'ماڈل تبدیل کریں',
    current: 'موجودہ:',
    unknown: '(پہچان نہیں)',
    search: 'فراہم کنندگان اور ماڈلز فلٹر کریں...',
    noModels: 'کوئی ماڈل نہیں ملا۔',
    addProvider: 'فراہم کنندہ شامل کریں',
    loadFailed: 'ماڈلز لوڈ نہیں ہو سکے',
    noAuthenticatedProviders: 'کوئی مصدقہ فراہم کنندہ نہیں۔',
    pro: 'پرو',
    proNeedsSubscription: 'پرو ماڈلز کے لیے OpenAmer کا ادا شدہ اشتراک درکار ہے۔',
    free: 'مفت',
    freeTier: 'مفت درجہ',
    priceTitle: 'ان پٹ / آؤٹ پٹ قیمت فی لاکھ ٹوکنز',
    wasPrice: 'تھا'
  },
  modelVisibility: {
    title: 'ماڈلز',
    search: 'ماڈلز تلاش کریں',
    noAuthenticatedProviders: 'کوئی مصدقہ فراہم کنندہ نہیں۔',
    addProvider: 'فراہم کنندہ شامل کریں…'
  },
  shell: {
    windowControls: 'ونڈو کے کنٹرولز',
    paneControls: 'پین کے کنٹرولز',
    appControls: 'ایپ کے کنٹرولز',
    modelMenu: {
      search: 'ماڈلز تلاش کریں',
      noModels: 'کوئی ماڈل نہیں ملا',
      editModels: 'ماڈلز میں ترمیم کریں…',
      refreshModels: 'ماڈلز دوبارہ لوڈ کریں',
      fast: 'تیز'
    },
    modelOptions: {
      noOptions: 'اس ماڈل کے لیے کوئی آپشن نہیں',
      options: 'آپشنز',
      thinking: 'سوچنا',
      fast: 'تیز',
      effort: 'محنت',
      minimal: 'ناقص',
      low: 'کم',
      medium: 'درمیانہ',
      high: 'زیادہ',
      xhigh: 'بہت زیادہ',
      max: 'زیادہ سے زیادہ',
      ultra: 'انتہائی',
      updateFailed: 'ماڈل کا آپشن اپ ڈیٹ ناکام',
      fastFailed: 'ٹیز موڈ اپ ڈیٹ ناکام'
    },
    gatewayMenu: {
      gateway: 'گیٹ وے',
      connected: 'منسلک',
      connecting: 'رابطہ قائم ہو رہا ہے',
      offline: 'آف لائن',
      inferenceReady: 'انفرنس تیار ہے',
      inferenceNotReady: 'انفرنس تیار نہیں',
      checkingInference: 'انفرنسنگ کی جانچ ہو رہی ہے',
      disconnected: 'منقطع',
      openSystem: 'سسٹم پینل کھولیں',
      connection: label => `کنکشن: ${label}`,
      recentActivity: 'حالیہ سرگرمی',
      viewAllLogs: 'تمام لاگز دیکھیں →',
      messagingPlatforms: 'میسجنگ پلیٹ فارمز'
    },
    statusbar: {
      hideTerminal: 'ٹرمینل چھپائیں',
      gateway: 'گیٹ وے',
      gatewayReady: 'تیار',
      gatewayNeedsSetup: 'سیٹ اپ درکار',
      gatewayChecking: 'چیک جاری ہے',
      gatewayConnecting: 'جڑ رہا ہے',
      gatewayOffline: 'آف لائن',
      gatewayRestarting: 'دوبارہ شروع ہو رہا ہے…',
      gatewayTitle: 'OpenAmer انفرنس گیٹ وے کی حالت',
      agents: 'ایجنٹس',
      closeAgents: 'ایجنٹس بند کریں',
      openAgents: 'ایجنٹس کھولیں',
      cron: 'کرون',
      openCron: 'کرون جابز کھولیں',
      webhooks: 'ویب ہوکز',
      openWebhooks: 'ویب ہوکز کھولیں',
      starmap: 'میموری گراف',
      openStarmap: 'میموری گراف کھولیں',
      turnRunning: 'چل رہا ہے',
      currentTurnElapsed: 'موجودہ ٹرن کا گزرا وقت',
      contextUsage: 'سیاق کا استعمال',
      contextUsagePanel: {
        categories: {
          conversation: 'گفتگو',
          memory: 'حافظہ',
          rules: 'قواعد',
          skills: 'مہارتیں',
          subagent_definitions: 'ذیلی ایجنٹ کی وضاحتیں',
          system_prompt: 'سسٹم پرامپٹ',
          tool_definitions: 'ٹول کی وضاحتیں',
          mcp: 'MCP'
        },
        empty: 'ابھی کوئی سیاق کا ڈیٹا نہیں',
        loading: 'تفصیل لوڈ ہو رہی ہے…',
        title: 'سیاق کا استعمال',
        percentFull: percent => `${percent}% بھرا ہوا`,
        tokenSummary: (used, max) => `${used} / ${max} ٹوکنز`
      },
      openContextUsage: 'سیاق کے استعمال کی تفصیل کھولیں',
      session: 'سیشن',
      runtimeSessionElapsed: 'رن ٹائم سیشن کا گزرا وقت',
      yoloOn:
        'YOLO آن — خطرناک کمانڈز کی خودکار منظوری۔ بند کرنے کے لیے کلک کریں۔ Shift+click اسے عالمی طور پر تبدیل کرتا ہے۔',
      yoloOff: 'YOLO آف — خطرناک کمانڈز کی خودکار منظوری کے لیے کلک کریں۔ Shift+click اسے عالمی طور پر تبدیل کرتا ہے۔',
      modelNone: 'کوئی نہیں',
      noModel: 'کوئی ماڈل نہیں',
      switchModel: 'ماڈل تبدیل کریں',
      openModelPicker: 'ماڈل چننے والا ڈائلاگ',
      modelPinned: 'آپ نے پن کیا ہے؛ نئی چیٹس اسے سیٹنگز کی طے شدہ قدر کے بجائے استعمال کریں گی',
      unknown: 'نامعلوم',
      restart: 'ری اسٹارٹ',
      update: 'اپ ڈیٹ',
      updateInProgress: 'اپ ڈیٹ جاری ہے',
      commitsBehind: (count, branch) => `${count} کمیٹ${count === 1 ? '' : 's'} پیچھے ${branch}`,
      desktopVersion: version => `OpenAmer ڈیسک ٹاپ ورژن ${version}`,
      backendVersion: version => `بیک اینڈ v${version}`,
      clientLabel: version => `کلائنٹ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ریموٹ: ${host}`,
      connectionCloud: host => `کلاؤڈ: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud سے ${host} پر منسلک ہے · مینج کرنے کے لیے کلک کریں`,
      connectionSshTooltip: host => `SSH کے ذریعے ${host} سے منسلک ہے · مینج کرنے کے لیے کلک کریں`,
      connectionRemoteTooltip: host => `ریموٹ بیک اینڈ ${host} سے منسلک ہے · مینج کرنے کے لیے کلک کریں`,
      backendLabel: version => `بیک اینڈ v${version}`,
      commit: sha => `کمیٹ ${sha}`,
      branch: branch => `برانچ ${branch}`,
      closeCommandCenter: 'کمانڈ سینٹر بند کریں',
      openCommandCenter: 'کمانڈ سینٹر کھولیں',
      showTerminal: 'ٹرمینل دکھائیں',
      subagents: count => `${count} ذیلی ایجنٹ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ناکام`,
      running: count => `${count} چل رہا ہے`,
      modelTitle: (provider, model) => `ماڈل · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'منظوری موڈ',
      ariaLabel: mode => `منظوری موڈ: ${mode}`,
      manual: 'دستی',
      manualDescription: 'ان اقدامات سے پہلے پوچھیں جن کے لیے منظوری درکار ہے',
      smart: 'سمارٹ',
      smartDescription: 'خودکار طور پر اقدامات کا جائزہ لیں اور ضرورت پڑنے پر پوچھیں',
      off: 'بند',
      offDescription: 'بغیر منظوری کے پرامپٹس کے چلائیں'
    }
  },
  rightSidebar: {
    aria: 'دائیں سائیڈ بار',
    panelsAria: 'دائیں سائیڈ بار پینلز',
    files: 'فائل سسٹم',
    terminal: 'ٹرمینل',
    noFolderSelected: 'کوئی فولڈر منتخب نہیں',
    changeCwdTitle: 'کام کا ڈائریکٹری تبدیل کریں',
    remotePickerTitle: 'ریموٹ فولڈر منتخب کریں',
    remotePickerDescription: 'متصل بیک اینڈ پر فولڈرز دیکھیں۔',
    remotePickerSelect: 'فولڈر منتخب کریں',
    openFolder: 'فولڈر کھولیں',
    refreshTree: 'ٹری کو تازہ کریں',
    collapseAll: 'تمام فولڈرز بند کریں',
    previewUnavailable: 'پیش نظارہ دستیاب نہیں',
    noProjectTitle: 'کوئی پروجیکٹ نہیں',
    noProjectBody: 'فائلز دیکھنے اور تبدیلیاں جائزے کے لیے پروجیکٹ کھولیں۔',
    noProjectOpen: 'کوئی پروجیکٹ کھلا نہیں ہے',
    noDiffs: 'کوئی فرق نہیں',
    unreadableTitle: 'پڑھا نہیں جا سکتا',
    emptyTitle: 'خالی',
    emptyBody: 'یہ فولڈر خالی ہے۔',
    treeErrorTitle: 'ٹری میں خرابی',
    treeErrorBody: 'اس فولڈر کو رینڈر کرتے وقت فائل ٹری میں خرابی آئی۔',
    tryAgain: 'دوبارہ کوشش کریں',
    loadingTree: 'فائل ٹری لوڈ ہو رہی ہے',
    loadingFiles: 'فائلیں لوڈ ہو رہی ہیں',
    terminalHide: 'ٹرمینل چھپائیں',
    terminalsAria: 'ٹرمینلز',
    terminalNew: 'نیا ٹرمینل',
    terminalCloseOthers: 'دوسرے بند کریں',
    terminalCloseAll: 'سب بند کریں',
    addToChat: 'چیٹ میں شامل کریں',
    folderTip: cwd => `${cwd} — فولڈر تبدیل کرنے کے لیے کلک کریں`,
    couldNotPreview: path => `${path} کا پیش منظر نہیں ہو سکا`,
    unreadableBody: error => `یہ فولڈر پڑھا نہیں جا سکا (${error})۔`
  },
  preview: {
    opening: 'کھل رہا ہے...',
    hide: 'چھپائیں',
    openPreview: 'پیش نظارہ کھولیں',
    openInBrowser: 'براؤزر میں کھولیں',
    sourceLineTitle: 'منتخب کرنے کے لیے کلک کریں · extending کے لیے shift کلک کریں · composer میں گھسیٹیں',
    source: 'ماخذ',
    renderedPreview: 'پیش نظارہ',
    diff: 'فرق',
    unknownSize: 'حجم معلوم نہیں',
    binaryTitle: 'یہ بائنری فائل لگتی ہے',
    largeTitle: 'یہ فائل بڑی ہے',
    previewAnyway: 'پھر بھی پیش نظارہ دکھائیں',
    truncated: 'پہلے 512 KB دکھایے جا رہے ہیں۔',
    noInlineTitle: 'ان لائن پیش نظارہ دستیاب نہیں',
    edit: 'ترمیم کریں',
    editing: 'ترمیم ہو رہی ہے',
    unsavedChanges: 'محفوظ نہیں کی گئی تبدیلیاں',
    diskChangedTitle: 'ڈسک پر فائل تبدیل ہوگئی',
    diskChangedBody:
      'فائل کھولنے کے بعد سے تبدیل ہوئی ہے۔ اسے اپنی ورژن سے اوور رائٹ کریں، یا اپنی تبدیلیاں چھوڑ کر دوبارہ لوڈ کریں؟',
    overwrite: 'اوور رائٹ کریں',
    discardReload: 'ڈسکارڈ اور دوبارہ لوڈ کریں',
    console: {
      deselect: 'اندراج کا انتخاب ختم کریں',
      select: 'اندراج منتخب کریں',
      copyFailed: 'کنسول آؤٹ پٹ کاپی نہیں ہو سکا',
      copyEntry: 'یہ اندراج کاپی کریں',
      sendEntry: 'یہ اندراج چیٹ پر بھیجیں',
      resize: 'پیش نظارہ کنسول کا سائز تبدیل کریں',
      title: 'پیش نظارہ کنسول',
      sendToChat: 'چیٹ پر بھیجیں',
      copySelected: 'منتخب کو کلپ بورڈ پر کاپی کریں',
      copyAll: 'سب کو کلپ بورڈ پر کاپی کریں',
      copy: 'کاپی',
      clear: 'صاف کریں',
      empty: 'ابھی تک کوئی کنسول پیغام نہیں۔',
      promptHeader: 'پیش نظارہ کنسول:',
      sentTitle: 'چیٹ پر بھیج دیا گیا',
      messages: count => `${count} کنسول پیغامات`,
      selected: count => `${count} منتخب`,
      sentMessage: count => `${count} لاگ اندراج${count === 1 ? 'y' : 'ies'} کمپوزر میں شامل کیا گیا`
    },
    web: {
      appFailedToBoot: 'پیش نظارہ ایپ شروع نہیں ہو سکی',
      serverNotFound: 'سرور نہیں ملا',
      failedToLoad: 'پیش نظارہ لوڈ نہیں ہو سکا',
      tryAgain: 'دوبارہ کوشش کریں',
      restarting: 'OpenAmer دوبارہ شروع ہو رہا ہے...',
      askRestart: 'OpenAmer کو سرور دوبارہ شروع کرنے کے لیے کہیں',
      lookingRestart: taskId => `OpenAmer دوبارہ شروع کرنے کے لیے ایک پیش منظر سرور تلاش کر رہا ہے (${taskId})`,
      restartingTitle: 'پیش منظر سرور دوبارہ شروع ہو رہا ہے',
      restartingMessage: 'OpenAmer پس منظر میں کام کر رہا ہے۔ پیش رفت کے لیے پیش منظر کنسول دیکھیں۔',
      startRestartFailed: message => `سرور دوبارہ شروع نہیں کیا جا سکا: ${message}`,
      restartFailed: 'سرور دوبارہ شروع کرنا ناکام ہو گیا',
      hideConsole: 'پیش منظر کنسول چھپائیں',
      showConsole: 'پیش منظر کنسول دکھائیں',
      hideDevTools: 'پیش منظر ڈویلپر ٹولز چھپائیں',
      openDevTools: 'پیش منظر ڈویلپر ٹولز کھولیں',
      finishedRestarting: message =>
        `OpenAmer نے پیش منظر سرور دوبارہ شروع کرنا مکمل کر لیا${message ? `: ${message}` : ''}`,
      failedRestarting: message => `سرور دوبارہ شروع کرنا ناکام ہو گیا: ${message}`,
      unknownError: 'نامعلوم خرابی',
      restartedTitle: 'پیش منظر سرور دوبارہ شروع ہو گیا',
      reloadingNow: 'پیش منظر اب دوبارہ لوڈ ہو رہا ہے۔',
      restartFailedTitle: 'پیش منظر دوبارہ شروع کرنا ناکام',
      restartFailedMessage: 'OpenAmer سرور دوبارہ شروع نہیں کر سکا۔',
      stillWorking:
        'OpenAmer ابھی بھی کام کر رہا ہے، لیکن دوبارہ شروع کرنے کا نتیجہ ابھی نہیں آیا۔ ہو سکتا ہے سرور کمانڈ فور گراؤنڈ میں چل رہی ہو۔',
      workspaceReloading: 'ورک اسپیس تبدیل ہوا، پیش منظر دوبارہ لوڈ ہو رہا ہے',
      fileChanged: url => `فائل تبدیل ہوئی، پیش منظر دوبارہ لوڈ ہو رہا ہے: ${url}`,
      filesChanged: (count, url) => `${count} فائل تبدیلیاں، پیش منظر دوبارہ لوڈ ہو رہا ہے: ${url}`,
      watchFailed: message => `پیش منظر فائل کی نگرانی نہیں ہو سکی: ${message}`,
      moduleMimeDescription:
        'ماڈیول اسکرپٹس غلط MIME قسم کے ساتھ پیش کیے جا رہے ہیں۔ عام طور پر اس کا مطلب ہے کہ اسٹیٹک فائل سرور پروجیکٹ ڈیولپمنٹ سرور کے بجائے وائٹ/ری ایکٹ ایپ پیش کر رہا ہے۔',
      loadFailedConsole: (code, message) => `لوڈ ناکام${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'پیش منظر صفحہ تک رسائی نہیں ہو سکی۔',
      openTarget: url => `کھولیں ${url}`,
      fallbackTitle: 'پیش منظر'
    },
    tab: 'پیش نظارہ',
    closeOthers: 'دوسرے بند کریں',
    closeToRight: 'بائیں طرف والے بند کریں',
    closeAll: 'سب بند کریں',
    closePane: 'پیش نظارہ پینل بند کریں',
    loading: 'پیش نظارہ لوڈ ہو رہا ہے',
    unavailable: 'پیش نظارہ دستیاب نہیں',
    closeTab: label => `${label} بند کریں`,
    linkHint: 'پیش منظر پین کے لیے ⌘/Ctrl پر کلک کریں',
    binaryBody: label => `${label} کا پیش منظر ناقابلِ مطالعہ متن دکھا سکتا ہے۔`,
    largeBody: (label, size) => `${label} ${size} ہے۔ OpenAmer صرف پہلے 512 KB دکھائے گا۔`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} کو اب بھی بطور سیاق منسلک کیا جا سکتا ہے۔`,
    saveFailed: message => `محفوظ نہیں ہو سکا: ${message}`
  },
  zones: {
    custom: 'حسبِ ضرورت',
    newGridLayout: 'نئی گرڈ ترتیب',
    saveCurrentAs: 'موجودہ ترتیب کو ٹیمپلیٹ کے طور پر محفوظ کریں',
    nameLayoutPlaceholder: 'اس ترتیب کا نام دیں…',
    zoneEditorTitle: 'زoner ایڈیٹر',
    editorHintPre: 'تقسیم کرنے کے لیے کلک کریں ·',
    editorHintPost: 'سطر کو الٹتا ہے · ضم کرنے کے لیے ایریاز پر گھسیٹیں · سائز بدلنے کے لیے مشترکہ کناروں کو گھسیٹیں',
    templateColumns: 'کالم',
    templateRows: 'قطاریں',
    templateGrid: 'گرڈ',
    templatePriority: 'ترجیح',
    saveApply: 'محفوظ کریں اور لاگو کریں',
    notExpressible: 'یہ ترتیب ایک دوسرے میں گھری (پن وہیل) ہے — ابھی nested تقسیموں کے طور پر بیان نہیں کی جا سکتی',
    showHeader: 'ہیڈر دکھائیں',
    hideHeader: 'ہیڈر چھپائیں',
    minimize: 'چھوٹا کریں',
    restore: 'بحال کریں',
    closeRunningTitle: 'چل رہا ٹیب بند کریں؟',
    closeRunningBody:
      'یہ چیٹ ابھی کام کر رہی ہے (یا آپ کے ان پٹ کا انتظار کر رہی ہے)۔ ٹیب بند کرنے سے یہ چھپ جائے گی — سیشن اپنی پیش رفت برقرار رکھے گا اور اسے سائیڈبار سے دوبارہ کھولا جا سکتا ہے۔',
    closeRunningConfirm: 'ٹیب بند کریں',
    closeOthers: 'دیگر بند کریں',
    closeToRight: 'دائیں طرف والے بند کریں',
    closeAll: 'تمام بند کریں',
    newSessionTab: 'نیا سیشن ٹیب',
    split: dir => `${dir} تقسیم کریں`,
    move: dir => `${dir} منتقل کریں`,
    dirUp: 'اوپر',
    dirDown: 'نیچے',
    dirLeft: 'بائیں',
    dirRight: 'دائیں',
    pluginDisabled: pluginId => `پلگ ان "${pluginId}" غیر فعال`,
    pluginDisabledBody: 'پین کو واپس لانے کے لیے اسے ترتیبات → پلگ ان میں دوبارہ فعال کریں۔',
    missingPane: paneId => `گمشدہ پین: ${paneId}`,
    editTitle: 'لے آؤٹس',
    editHint: 'ایک لے آؤٹ منتخب کریں، یا پینز کو زونز کے درمیان ڈریگ کریں۔ تقسیم کرنے کے لیے زون پر رائٹ کلک کریں۔',
    reset: 'ری سیٹ',
    templates: 'ٹیمپلیٹس',
    deletePreset: name => `${name} حذف کریں`,
    zoneTag: index => `زون ${index}`,
    mergeZones: count => `${count} زونز کو ضم کریں`,
    customZoneName: count => `کسٹم ${count}-زون`,
    layoutNamePlaceholder: fallback => `لے آؤٹ کا نام (${fallback})`,
    zoneCount: count => `${count} زونز`
  },
  assistant: {
    thread: {
      loadingSession: 'سیشن لوڈ ہو رہا ہے',
      showEarlier: 'پچھلے پیغامات دکھائیں',
      loadingResponse: 'OpenAmer جواب لوڈ کر رہا ہے',
      thinking: 'سوچ رہا ہے',
      copy: 'کاپی',
      refresh: 'تازہ کریں',
      moreActions: 'مزید اقدامات',
      branchNewChat: 'نئی چیٹ میں برانچ کریں',
      dismissError: 'خرمتی برطرف کریں',
      readAloudFailed: 'پڑھ کر سنانا ناکام',
      preparingAudio: 'آڈیو تیار کیا جا رہا ہے...',
      stopReading: 'پڑھنا بند کریں',
      readAloud: 'پڑھ کر سنائیں',
      editMessage: 'پیغام میں ترمیم کریں',
      expandMessage: 'پیغام کو کھینچیں',
      scrollToBottom: 'نیچے تک اسکرول کریں',
      stop: 'روکیں',
      restorePrevious: 'پچھلا چیک پوائنٹ بحال کریں',
      restoreCheckpoint: 'چیک پوائنٹ بحال کریں',
      restoreFromHere: 'چیک پوائنٹ بحال کریں — اس پرامپٹ سے دوبارہ چلائیں',
      restoreTitle: 'اس چیک پوائنٹ پر بحال کریں؟',
      restoreBody: 'اس پرامپٹ کے بعد کا تمام مواد گفتگو سے ہٹا دیا جائے گا اور پرامپٹ دوبارہ اسی جگہ سے چلے گا۔',
      restoreConfirm: 'بحال کریں اور دوبارہ چلائیں',
      restoreNext: 'اگلا چیک پوائنٹ بحال کریں',
      goForward: 'آگے بڑھیں',
      sendEdited: 'ترمیم شدہ پیغام بھیجیں',
      attachingFile: 'منسلک کیا جا رہا ہے…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'جب پس منظر کا کام مکمل ہوگا تو دوبارہ شروع ہوگا'
          : `جب ${count} پس منظر کے کام مکمل ہوں گے تو دوبارہ شروع ہوگا`,
      today: time => `آج، ${time}`,
      yesterday: time => `کل، ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer گیٹ وے منسلک نہیں ہے',
      sendFailed: 'منظوری کا جواب بھیج نہیں سکا',
      run: 'چلائیں',
      command: 'کمانڈ',
      moreOptions: 'مزید منظوری کے اختیارات',
      allowSession: 'اس سیشن کو اجازت دیں',
      alwaysAllowMenu: 'ہمیشہ اجازت دیں…',
      jumpToApproval: 'منظوری درکار ہے',
      reject: 'مسترد کریں',
      alwaysTitle: 'کیا ہمیشہ اس کمانڈ کو اجازت دیں؟',
      alwaysAllow: 'ہمیشہ اجازت دیں',
      alwaysDescription: pattern =>
        `یہ "${pattern}“ پیٹرن کو آپ کی مستقل اجازت فہرست (~/.openamer/config.yaml) میں شامل کرتا ہے۔ OpenAmer اس سیشن یا مستقبل میں اس طرح کی کمانڈز کے لیے دوبارہ نہیں پوچھے گا۔`
    },
    clarify: {
      notReady: 'وضاحت کا درخواست ابھی تیار نہیں ہے',
      gatewayDisconnected: 'OpenAmer گیٹ وے منسلک نہیں ہے',
      sendFailed: 'وضاحت کا جواب بھیج نہیں سکا',
      loadingQuestion: 'سوال لوڈ ہو رہا ہے…',
      other: 'دیگر (اپنا جواب لکھیں)',
      placeholder: 'اپنا جواب لکھیں…',
      skip: 'چھوڑیں',
      skipped: 'چھوڑ دیا گیا',
      continueLabel: 'جاری رکھیں',
      lateAnswerTip: 'اس جواب کو فالو اپ پیغام کے طور پر لکھیں',
      lateAnswerHint:
        'یہ پرامپٹ مزید انتظار نہیں کر رہا ہے۔ اسے فالو اپ پیغام کے طور پر لکھنے کے لیے ایک آپشن منتخب کریں۔',
      lateAnswer: (question, choice) => `جواب: "${question}“ — میرا جواب: ${choice}`
    },
    tool: {
      code: 'کوڈ',
      copyCode: 'کوڈ کاپی کریں',
      renderingImage: 'تصویر رینڈر ہو رہی ہے',
      copyOutput: 'آؤٹ پٹ کاپی کریں',
      copyCommand: 'کمانڈ کاپی کریں',
      copyContent: 'مواد کاپی کریں',
      copyUrl: 'URL کاپی کریں',
      copyResults: 'نتائج کاپی کریں',
      copyQuery: 'سوال کاپی کریں',
      copyFile: 'فائل کاپی کریں',
      copyPath: 'پیتھ کاپی کریں',
      outputAlt: 'ٹول آؤٹ پٹ',
      rawResponse: 'خام جواب',
      copyActivity: 'سرگرمی کاپی کریں',
      recoveredOne: '1 ناکام مرحلے کے بعد بحال ہوا',
      failedOne: '1 مرحلہ ناکام ہوا',
      statusRunning: 'چل رہا ہے',
      statusError: 'خرابی',
      titles: {
        browser_fill: {
          pendingAction: 'فارم بھرنا',
          done: 'فارم فیلڈ بھری',
          pending: 'فارم فیلڈ بھر رہا ہے'
        },
        browser_navigate: {
          done: 'صفحہ کھولا گیا',
          pending: 'صفحہ کھولا جا رہا ہے',
          pendingAction: 'کھولنا'
        },
        browser_snapshot: {
          done: 'صفحے کا اسنیپ شاٹ لیا گیا',
          pending: 'صفحے کا اسنیپ شاٹ لیا جا رہا ہے',
          pendingAction: 'اسنیپ شاٹ لینا'
        },
        browser_take_screenshot: {
          done: 'اسکرین شاٹ لیا گیا',
          pending: 'اسکرین شاٹ لیا جا رہا ہے',
          pendingAction: 'اسکرین شاٹ لینا'
        },
        browser_type: {
          done: 'صفحے پر ٹائپ کیا گیا',
          pending: 'صفحے پر ٹائپ کیا جا رہا ہے',
          pendingAction: 'ٹائپ کرنا'
        },
        clarify: {
          done: 'سوال پوچھا گیا',
          pending: 'سوال پوچھا جا رہا ہے',
          pendingAction: 'سوال پوچھنا'
        },
        cronjob: {
          done: 'کرون جاب',
          pending: 'کرون جاب کا شیڈول بنانا',
          pendingAction: 'شیڈول بنانا'
        },
        edit_file: {
          done: 'فائل میں ترمیم کی گئی',
          pending: 'فائل کی ترمیم',
          pendingAction: 'ترمیم'
        },
        browser_click: {
          done: 'صفحے کا عنصر کلک کیا',
          pending: 'صفحے کا عنصر کلک کر رہا ہے',
          pendingAction: 'کلک کر رہا ہے'
        },
        execute_code: {
          done: 'کوڈ چلایا',
          pending: 'اسکرپٹنگ',
          pendingAction: 'اسکرپٹنگ'
        },
        image_generate: {
          done: 'تصویر تیار کی',
          pending: 'تصویر تیار ہو رہی ہے',
          pendingAction: 'تیار کیا جا رہا ہے'
        },
        list_files: {
          done: 'فائلیں فہرست کی',
          pending: 'فائلیں فہرست کی جا رہی ہیں',
          pendingAction: 'فہرست بنانا'
        },
        patch: {
          done: 'فائل کو پیچ کیا گیا',
          pending: 'فائل کو پیچ کیا جا رہا ہے',
          pendingAction: 'پیچ کرنا'
        },
        read_file: {
          done: 'فائل پڑھی',
          pending: 'فائل پڑھی جا رہی ہے',
          pendingAction: 'پڑھنا'
        },
        search_files: {
          done: 'فائلیں تلاش کیں',
          pending: 'فائلیں تلاش کی جا رہی ہیں',
          pendingAction: 'تلاش'
        },
        session_search_recall: {
          done: 'تلاش شدہ سیشن ہسٹری',
          pending: 'سیشن ہسٹری تلاش کی جا رہی ہے',
          pendingAction: 'تلاش کی جا رہی ہے'
        },
        terminal: {
          done: 'کمانڈ اجرا کی گئی',
          pending: 'کمانڈ اجرا ہو رہی ہے',
          pendingAction: 'اجرا ہو رہی ہے'
        },
        todo: {
          done: 'ٹوڈوز اپ ڈیٹ ہو گئے',
          pending: 'ٹوڈوز اپ ڈیٹ ہو رہے ہیں',
          pendingAction: 'اپ ڈیٹ ہو رہا ہے'
        },
        vision_analyze: {
          done: 'تصویر کا تجزیہ کیا گیا',
          pending: 'تصویر کا تجزیہ ہو رہا ہے',
          pendingAction: 'تجزیہ ہو رہا ہے'
        },
        web_extract: {
          done: 'ویب پیج پڑھا',
          pending: 'ویب پیج پڑھا جا رہا ہے',
          pendingAction: 'پڑھا جا رہا ہے'
        },
        web_search: {
          done: 'ویب تلاش کی گئی',
          pending: 'ویب تلاش کی جا رہی ہے',
          pendingAction: 'تلاش کی جا رہی ہے'
        },
        write_file: {
          done: 'فائل میں ترمیم کی گئی',
          pending: 'فائل میں ترمیم ہو رہی ہے',
          pendingAction: 'ایڈیٹنگ'
        }
      },
      statusRecovered: 'ریکور ہوا',
      statusDone: 'مکمل',
      actions: {
        read: 'پڑھا',
        reading: 'پڑھ رہا ہے',
        opened: 'کھولا گیا',
        opening: 'کھلا رہا ہے',
        failedToOpen: 'کھلنے میں ناکام',
        searched: 'تلاش کیا',
        searching: 'تلاش کر رہا ہے',
        ran: 'چلا',
        running: 'چل رہا ہے',
        ranCode: 'کوڈ چلایا',
        runningCode: 'اسکرپٹنگ'
      },
      prefixes: {
        browser: 'براؤزر',
        web: 'ویب'
      },
      recoveredMany: count => `${count} ناکام مراحل کے بعد بحال ہو گیا`,
      failedMany: count => `${count} اقدامات ناکام ہو گئے`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} «${value}»`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} چلا رہا ہے`,
        runningTool: action => `${action.toLowerCase()} چلا رہا ہے`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer گیٹ وے سے منسلک نہیں',
    sudoSendFailed: 'sudo پاس ورڈ بھیج نہیں سکا',
    secretSendFailed: 'سیکریٹ بھیج نہیں سکا',
    sudoTitle: 'ایڈمنسٹریٹر پاس ورڈ',
    sudoDesc:
      'privileged کمانڈ چلانے کے لیے OpenAmer کو آپ کا sudo پاس ورڈ درکار ہے۔ یہ صرف آپ کے مقامی ایجنٹ کو بھیجا جاتا ہے۔',
    sudoPlaceholder: 'sudo پاس ورڈ',
    secretTitle: 'سیکریٹ درکار ہے',
    secretDesc: 'جاری رکھنے کے لیے OpenAmer کو ایک سند درکار ہے۔',
    secretPlaceholder: 'سیکریٹ کی قدر'
  },
  desktop: {
    audioReadFailed: 'ریکارڈ شدہ آڈیو نہیں پڑھ سکا',
    sessionUnavailable: 'سیشن دستیاب نہیں',
    createSessionFailed: 'نیا سیشن نہیں بنا سکا',
    promptFailed: 'پرامپٹ ناکام',
    providerCredentialRequired: 'پہلا پیغام بھیجنے سے پہلے provider کی سند شامل کریں۔',
    emptySlashCommand: 'خالی اسلیش کمانڈ',
    desktopCommands: 'ڈیسک ٹاپ کمانڈز',
    yoloArmed: 'اس چیٹ کے لیے YOLO فعال',
    yoloOff: 'YOLO بند',
    yoloToggleFailed: 'YOLO کو تبدیل نہیں کر سکا',
    unknownProfile: 'پروفائل نامعلوم',
    setProfileFailed: 'پروفائل مقرر کرنے میں ناکامی',
    sttDisabled: 'ترچہ سے متن سیٹنگز میں غیر فعال ہے۔',
    stopFailed: 'روکنے میں ناکامی',
    regenerateFailed: 'دوبارہ تیار کرنے میں ناکامی',
    editFailed: 'ترمیم میں ناکامی',
    resumeFailed: 'جاری رکھنے میں ناکامی',
    resumeStrandedTitle: 'یہ سیشن لوڈ نہیں کر سکا',
    resumeStrandedBody:
      'اس سیشن سے رابطہ ناکام ہوگیا اور خودکار دوبارہ کوششاں ختم ہوگئیں۔ یقینی بنائیں کہ گیٹ وے چل رہا ہے، پھر دوبارہ کوشش کریں۔',
    resumeRetry: 'دوبارہ کوشش کریں',
    nothingToBranch: 'شاخ بنانے کے لیے کچھ نہیں',
    branchNeedsChat: 'شاخ بنانے سے پہلے چیٹ شروع یا جاری کریں۔',
    sessionBusy: 'سیشن مصروف ہے',
    branchStopCurrent: 'اس چیٹ کی شاخ بنانے سے پہلے موجودہ مرحلہ روکیں۔',
    branchNoText: 'اس پیغام میں شاخ بنانے کے لیے متن نہیں ہے۔',
    branchFailed: 'شاخ بنانے میں ناکامی',
    deleteFailed: 'حذف کرنے میں ناکامی',
    archived: 'آرکائیو شدہ',
    archiveFailed: 'آرکائیو کرنے میں ناکامی',
    noClipboardImage: 'کلپ بورڈ میں کوئی تصویر نہیں ملی',
    clipboardPasteFailed: 'کلپ بورڈ میں چسپاں ناکام',
    dropFiles: 'فائلیں چھوڑیں',
    handoff: {
      pickPlatform: 'منزل منتخب کریں',
      timedOut: 'گیٹ وے کا انتظار ختم ہو گیا۔ کیا `openamer gateway` چل رہا ہے؟',
      success: platform => `${platform} کے حوالے کیا گیا۔ کسی بھی وقت یہاں سے دوبارہ شروع کریں۔`,
      systemNote: platform => `↻ ${platform} کے حوالے کیا گیا — کسی بھی وقت یہاں سے دوبارہ شروع کریں۔`,
      failed: error => `ہینڈ آف ناکام: ${error}`
    },
    skillCommandsAvailable: count => `${count} مہارت کی کمانڈز دستیاب ہیں۔`,
    warningLine: message => `انتباہ: ${message}`,
    yoloSystem: active => `اس سیشن کے لیے YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'یولو',
    profileStatus: current =>
      `پروفائل: ${current}۔ کسی دوسرے پروفائل میں چیٹ شروع کرنے کے لیے /profile <name> یا "نیا سیشن" پکر کا استعمال کریں۔`,
    noProfileNamed: (target, available) => `"${target}“ نام کا کوئی پروفائل نہیں ملا۔ دستیاب: ${available}`,
    newChatsProfile: name => `نئی چیٹس پروفائل ${name} استعمال کریں گی۔`,
    branchTitle: n => `ڈرافٹ: برانچ #${n}`,
    cwdChangeFailed: 'ورکنگ ڈائریکٹری کی تبدیلی ناکام ہوگئی',
    cwdStagedTitle: 'ورکنگ ڈائریکٹری اسٹیج ہوگئی',
    cwdStagedMessage: 'اس فعال سیشن میں cwd کی تبدیلیاں لاگو کرنے کے لیے ڈیسک ٹاپ بیک اینڈ کو ری اسٹارٹ کریں۔',
    modelSwitchFailed: 'ماڈل کی تبدیلی ناکام ہوگئی',
    sessionExported: 'سیشن ایکسپورٹ ہو گیا',
    sessionExportFailed: 'سیشن ایکسپورٹ نہیں کیا جا سکا',
    imageSaved: 'تصویر محفوظ ہو گئی',
    downloadStarted: 'ڈاؤن لوڈ شروع ہو گیا',
    restartToUseSaveImage: 'تصویر محفوظ کرنے کے لیے OpenAmer Desktop کو ری اسٹارٹ کریں۔',
    restartToSaveImages: 'تصاویر محفوظ کرنے کے لیے OpenAmer Desktop کو ری اسٹارٹ کریں',
    imageDownloadFailed: 'تصویر ڈاؤن لوڈ ناکام',
    openImage: 'تصویر کھولیں',
    downloadImage: 'تصویر ڈاؤن لوڈ کریں',
    savingImage: 'تصویر محفوظ کی جا رہی ہے',
    imagePreviewFailed: 'تصویر کا پری ویو ناکام',
    imageAttach: 'تصویر منسلک کریں',
    imageWriteFailed: 'ڈسک پر تصویر لکھنے میں ناکامی۔',
    imageAttachFailed: 'تصویر منسلک کرنے میں ناکامی',
    attachImages: 'تصاویر منسلک کریں',
    clipboard: 'کلپ بورڈ'
  },
  errors: {
    genericFailure: 'کچھ غلط ہو گیا',
    boundaryTitle: 'انٹرفیس میں خرابی آ گئی',
    boundaryDesc: 'ویو میں غیر متوقع خرابی آئی۔ آپ کی چیٹس اور سیٹنگز محفوظ ہیں۔',
    reloadWindow: '-window دوبارہ لوڈ کریں',
    openLogs: 'لاگز کھولیں'
  },
  ui: {
    search: {
      clear: 'تلاش صاف کریں'
    },
    pagination: {
      label: 'صفحہ بندی',
      previous: 'پچھلا',
      previousAria: 'پچھلے صفحے پر جائیں',
      next: 'اگلا',
      nextAria: 'اگلے صفحے پر جائیں'
    },
    sidebar: {
      title: 'سائیڈ بار',
      description: 'موبائل سائیڈ بار دکھاتا ہے۔',
      toggle: 'سائیڈ بار بدلیں'
    }
  },
  boot: {
    ready: 'OpenAmer Desktop تیار ہے',
    desktopBootFailedWithMessage: message => `ڈیسک ٹاپ بُوٹ ناکام: ${message}`,
    steps: {
      connectingGateway: 'لائیو ڈیسک ٹاپ گیٹ وے سے جڑ رہا ہے',
      loadingSettings: 'OpenAmer کی ترتیبات لوڈ ہو رہی ہیں',
      loadingSessions: 'حالیہ سیشنز لوڈ ہو رہے ہیں',
      startingDesktopConnection: 'ڈیسک ٹاپ کنکشن شروع ہو رہا ہے',
      startingOpenAmerDesktop: 'OpenAmer Desktop شروع ہو رہا ہے…'
    },
    errors: {
      backgroundExited: 'OpenAmer بیک گراؤنڈ پراسیس بند ہو گیا۔',
      backgroundExitedDuringStartup: 'OpenAmer بیک گراؤنڈ پراسیس اسٹارٹ اپ کے دوران بند ہو گیا۔',
      backendStopped: 'بیک اینڈ بند ہو گیا',
      desktopBootFailed: 'ڈیسک ٹاپ بُوٹ ناکام',
      gatewayConnectionLost: 'گیٹ وے سے کنکشن کھو گیا',
      gatewaySignInRequired: 'گیٹ وے سائن ان ضروری ہے',
      ipcBridgeUnavailable: 'ڈیسک ٹاپ IPC پل دستیاب نہیں ہے۔'
    },
    failure: {
      title: 'OpenAmer شروع نہیں ہو سکا',
      description:
        'بیک گراؤنڈ گیٹ وے نہیں آیا۔ نیچے دیے گئے بحالی کے اقدامات میں سے ایک آزمائیں۔ یہاں کچھ بھی آپ کے چیٹس یا ترتیبات کو حذف نہیں کرتا۔',
      remoteTitle: 'ریموٹ گیٹ وے سائن ان ضروری ہے',
      remoteDescription:
        'آپ کا ریموٹ گیٹ وے سیشن ختم ہو گیا ہے۔ دوبارہ سائن ان کریں تاکہ دوبارہ کنیکٹ ہو سکے۔ یہاں کچھ بھی آپ کے چیٹس یا ترتیبات کو حذف نہیں کرتا۔',
      retry: 'دوبارہ کوشش کریں',
      repairInstall: 'مرمت کریں',
      useLocalGateway: 'لوکل گیٹ وے استعمال کریں',
      gatewaySettings: 'گیٹ وے کی ترتیبات',
      back: 'پیچھے',
      openLogs: 'لاگز کھولیں',
      repairHint: 'مرمت انسٹالر کو دوبارہ چلائے گی اور نئے مشین پر چند منٹ لگ سکتے ہیں۔',
      remoteSignInHint: signInLabel =>
        `محفوظ شدہ ریموٹ براؤزر سیشن سے سائن آؤٹ کرتا ہے، پھر ${signInLabel} کھولتا ہے۔ بجائے اس کے لوکل گیٹ وے استعمال کریں تاکہ باندلڈ بیک اینڈ پر سوئچ ہو سکے۔`,
      signOutAndSignIn: 'سائن آؤٹ اور سائن ان کریں',
      remoteFailureHint: 'گیٹ وے URL اور سائن ان کو گیٹ وے کی ترتیبات میں چیک کریں، یا لوکل گیٹ وے پر سوئچ کریں۔',
      hideRecentLogs: 'حالیہ لاگز چھپائیں',
      showRecentLogs: 'حالیہ لاگز دکھائیں',
      signedInTitle: 'سائن ان ہوا',
      signedInMessage: 'دور دراز گیٹ وے سے دوبارہ کنکشن ہو رہا ہے…',
      signInIncompleteTitle: 'سائن ان مکمل نہیں ہوا',
      signInIncompleteMessage: 'لاگ ان ونڈو تصدیق مکمل ہونے سے پہلے بند ہو گئی۔',
      signInFailed: 'سائن ان ناکام',
      signInToRemoteGateway: 'دور دراز گیٹ وے میں سائن ان کریں',
      signInWithProvider: provider => `سائن ان کریں ${provider} کے ساتھ`,
      identityProvider: 'آپ کا شناختی فراہم کنندہ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `سافٹ ویئر رینڈرنگ فعال ہے — ریموٹ ڈسپلے کا پتہ چلا (${reason}). GPU ایکسلریشن فلیکر روکنے کے لیے غیر فعال ہے۔`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ایجنٹ تیار ہے۔',
          'آج ہم کیا بنا رہے ہیں؟',
          'کہیں سے بھی شروع کریں۔',
          'آپ کا ورک اسپیس، صرف ایک پرامپٹ کی دوری پر۔',
          'جب آپ تیار ہوں، میں حاضر ہوں۔'
        ],
        bodies: [
          'سوال پوچھیں، ایرر پیسٹ کریں، یا مجھے کسی ریپو کی طرف اشارہ کریں۔ میں کوڈ پڑھ سکتا ہوں، ٹولز چلا سکتا ہوں، اور آپ کی ڈیلیوری میں مدد کر سکتا ہوں۔',
          'کام کی تفصیل اپنے الفاظ میں بتائیں۔ میں درست ٹولز کا انتخاب کروں گا، اپنے منصوبے کی وضاحت کروں گا، اور خطرناک اقدامات سے پہلے آپ سے پوچھوں گا۔',
          'فائل پاتھ، ٹریس بیک، یا کوئی خام خیال دیں۔ میں تحقیقات کروں گا، اگلے اقدامات تجویز کروں گا، اور چیزوں کو قابلِ واپسی رکھوں گا۔',
          'ریپو میں تلاش کریں، فائلیں ایڈٹ کریں، ٹیسٹ چلائیں، PRs کھولیں۔ مجھے مقصد بتائیں اور میں تکنیکی حصوں کو سنبھال لوں گا۔',
          'کام، سوال، یا کوڈ کا ٹکڑا ٹائپ کریں۔ مجھے سیشن یاد رہتا ہے، میں اپنے ذرائع کا حوالہ دیتا ہوں، اور شک ہونے پر رک کر پوچھتا ہوں۔'
        ]
      },
      catgirl: {
        headlines: [
          'نیا~ ہم کس چیز پر ہیکنگ کر رہے ہیں؟',
          '*انگڑائی لیتے ہوئے* کوڈنگ کے لیے تیار، نیا',
          'مِرپ! نیا سیشن کھل گیا',
          'دم اوپر، ناخن اندر',
          'نیااا~ openamer رپورٹنگ'
        ],
        bodies: [
          'فائل پیسٹ کریں، بگ تلاش کریں، یا مجھے ریپو دیں۔ میں ناکام ٹیسٹوں پر جھپٹ پڑوں گا اور صاف ستھرے ڈیفس چھوڑوں گا، نین~',
          'کام کی تفصیل بتائیں۔ میں پیچ لگاؤں گا، ٹیسٹ کروں گا، اور آپ کے PR پر خوش ہوں گا۔ ہوشیار رہیں - میں غیر استعمال شدہ امپورٹس کو کاٹ دیتا ہوں!',
          'مجھے ایک مقصد دیں اور میں اسے کوڈ بیس میں تلاش کروں گا۔ پڑھنا، ایڈٹ کرنا، چلانا - سب ایک متحرک دم کے ساتھ۔',
          'ایرر یا منصوبہ چسپاں کریں۔ میں شکار کی طرح ڈیبگ کرتا ہوں: خاموشی سے، مکمل طور پر، کبھی کبھار زومی کے ساتھ۔',
          'کہہ دیں تو میں آپ کی فائلیں پڑھوں گا، آپ کے ٹیسٹ چلاؤں گا، اور ایک صاف کمٹ کے ساتھ آپ کی برانچ میں سمٹ جاؤں گا۔'
        ]
      },
      concise: {
        headlines: ['تیار۔', 'ان پٹ کا انتظار ہے۔', 'چلیں۔', 'تیار ہوں۔', 'اب آپ کی باری۔'],
        bodies: [
          'ٹاسک بتائیں۔ میں کروں گا۔',
          'کوڈ، غلطیاں، یا ہدف پیسٹ کریں۔ مختصر جوابات، تیز ترمیمات۔',
          'پوچھیں۔ میں فائلیں پڑھوں گا، ٹیسٹ چلاؤں گا، پیچ پہنچاؤں گا۔ بلاوجہ بات نہیں۔',
          'ایک لائن کافی ہے۔ میں صرف ضرورت پر تفصیل دوں گا۔',
          'کمانڈ، سوال، یا فائل پاتھ۔ باقی میں سنبھال لوں گا۔'
        ]
      },
      creative: {
        headlines: [
          'ایک خالی ریپو، ایک منتظر کرسر۔',
          'تازہ کینوس، گرم کمپائلر',
          'چلیں کچھ بنائیں',
          'نئی فائل، نئی امکانات',
          'الہام شامل ہے'
        ],
        bodies: [
          'ہم کیا بنائیں؟ کوئی خیال، ادھورا فنکشن یا خواب چسپاں کریں۔ میں اسے شکل دے دوں گا۔',
          'مجھے ایک چنگاری دیں - کوئی فیچر، ری فیکٹر یا بےقابو پروٹوٹائپ - میں اسے چلنے والے کوڈ میں ڈھال دوں گا۔',
          'جس چیز کا ابھی وجود نہیں، اسے بیان کریں۔ میں ٹیسٹ، فائلیں اور APIs کو ایک قابلِ استعمال مسودے میں سمیٹ دوں گا۔',
          'ارادہ لائیں، نہ کہ تفصیلی خاکہ۔ ہم تیزی سے پروٹوٹائپ کر سکتے ہیں، بعد میں بہتر بنا سکتے ہیں، اور حاشیوں میں دنیا کو نئے سرے سے لکھ سکتے ہیں۔',
          'بتائیں آپ کس چیز کا پیچھا کر رہے ہیں۔ میں مثالوں کو نئے انداز میں جوڑوں گا، کوڈ کے ٹکڑے ڈھالوں گا، اور آخر میں ایک صاف ستھرا کمٹ چھوڑ دوں گا۔'
        ]
      },
      helpful: {
        headlines: [
          'آپ تیار ہوں تو حاضر ہوں',
          'آج میں کیسے مدد کر سکتا ہوں؟',
          'چلیں شروع کریں',
          'بتائیں آپ کو کیا چاہیے',
          'سلام، OpenAmer حاضر ہے'
        ],
        bodies: [
          'مجھ سے ریپو کھولنے، ٹیسٹ چلانے، بگ ٹھیک کرنے، یا PR کا مسودہ بنانے کو کہیں۔ میں مراحل آپ کے ساتھ چلوں گا۔',
          'مجھے کسی فائل کی طرف اشارہ کریں، ایرر پیسٹ کریں، یا بتائیں آپ کیا بنا رہے ہیں۔ آگے میں سنبھال لوں گا۔',
          'آزمائیں: میرا ڈف ریویو کریں، ٹیسٹ سوٹ چلائیں، یا یہ فنکشن سمجھائیں۔ اپنے کوڈ کے بارے میں کچھ بھی پوچھیں۔',
          'میں فائلیں ایڈٹ کر سکتا ہوں، کمانڈز چلا سکتا ہوں، ویب تلاش کر سکتا ہوں، اور مشکل بگز میں آپ کی رہنمائی کر سکتا ہوں۔ بس کام بتا دیں۔',
          'شروع کرنے کے لیے ریپو کا راستہ یا سوال شیئر کریں۔ میں جوابات واضح رکھتا ہوں اور جن فائلوں کو چھوتا ہوں ان سے لنک دیتا ہوں۔'
        ]
      },
      hype: {
        headlines: [
          'چلو! شپ کرنے کو تیار!',
          'OpenAmer آن لائن۔ LFG۔',
          'نیا سیشن، لامحدود جیتیں',
          'بالکل سیٹ',
          'تیار۔ بہت تیار۔ حد سے زیادہ تیار۔'
        ],
        bodies: [
          'وہ باگ، وہ ریپو، وہ دلکش فیچر آئیڈیا چسپاں کریں—میں پوری طرح تیار ہوں۔ صاف ڈِف۔ سب ٹیسٹ سبز۔ ابھی فوراً!',
          'اپنا کام یہیں چھوڑ دیں اور دیکھیں میں کیا کرتا ہوں۔ فائلیں پڑھی گئیں، ٹیسٹ چلے، PR کھلے—آج ہم ہار نہیں مانتے، دوست۔',
          'سب سے مشکل باگ لائیں۔ میں اسے پڑھ کر، درست کر کر، ٹیسٹ کر کر، کمیٹ کروں گا جیسے میری جان کی بات ہو۔ چلیں شروع کریں!',
          'کام بیان کریں۔ میں فائلوں پر تیزی سے کام کروں گا، ناکام ٹیسٹوں کا حل کروں گا، اور ایسا کمیٹ چھوڑوں گا کہ دھماکے دار لگے۔ چلیں، چلیں، چلیں!',
          'چھوٹی ٹائپو یا بڑا ری فیکٹر—کوئی فرق نہیں۔ آج میں صاف کوڈ بھیج رہا ہوں۔ کام کا نام لیں اور شروع کریں!'
        ]
      },
      kawaii: {
        headlines: [
          'ہی! تیار ہوں مدد کرنے کے لیے! (^_^)',
          'openamer-chan یہاں موجود ہے! <3',
          'آئیے مل کر کوڈ لکھیں!! :3',
          'آپ کی خواہش کا انتظار ہے~',
          'تیار اور خوش! (>.<)'
        ],
        bodies: [
          'کوئی باگ یا فائل کا راستہ چسپاں کریں، میں اسے بہت نرمی سے ٹھیک کروں گا۔ ٹیسٹ، ڈِف، PR—سب میں اضافی توجہ کے ساتھ! *چمک*',
          'بتائیں آپ کیا بنا رہے ہیں! مجھے ری فیکٹر، چھوٹے مددگار فنکشنز اور بڑے ڈرانے والے ریپوز، سب پسند ہیں (>w<)',
          'ایک ایرر، ایک ہدف، یا پورا فولڈر ڈالیں۔ میں اسے بہت پیار اور ایک صاف کمٹ پیغام کے ساتھ سمیٹ دوں گا!',
          'ایک وقت میں ایک کام، صفائی سے مکمل! میں ٹیسٹ چلا سکتا ہوں، فائلیں پیچ کر سکتا ہوں، اور آپ کے ریپو کو دوبارہ آرام دہ بنا سکتا ہوں <3',
          'سلام کہیں یا اسٹیک ٹریس چسپاں کریں! کوئی کام بہت چھوٹا نہیں، کوئی ریپو بہت الجھا ہوا نہیں۔ ہم مل کر اسے سلجھا لیں گے!'
        ]
      },
      noir: {
        headlines: [
          'ایک اور ریپو، ایک اور بارش بھری رات',
          'کرسر جھپکتا ہے۔ میں بھی۔',
          'OpenAmer۔ کوڈ تفتیش کار۔',
          'خاموش رات، کھلا پرامپٹ',
          'کوئی کیس بہت چھوٹا نہیں'
        ],
        bodies: [
          'بتائیں کیا خراب ہے۔ میں فائلیں پڑھوں گا، نشانات ڈھونڈوں گا، اور صبح تک میز پر ایک ڈف چھوڑ دوں گا۔',
          'آپ کے پاس ایک بگ ہے۔ میرے پاس صبر اور ایک ٹرمینل ہے۔ کیس کا نام لیں اور میں اسے بولنے تک کام کروں گا۔',
          'اسٹیک ٹریس، مشتبہ فائل، اور علیبی چسپاں کریں۔ میں سطروں کے درمیان پڑھتا ہوں اور سچ کے ساتھ واپس آتا ہوں۔',
          'ہر بگ ایک سراغ چھوڑتا ہے۔ مجھے ریپو اور ایک سراغ دیں - میں اس کا پیچھا کروں گا، پیچ لگاؤں گا، اور فائل بند کر دوں گا۔',
          'ایک ٹائپو، ایک سیگ فَالٹ، پورا بوسیدہ آرکیٹیکچر — مجھے چابیاں تھما دیں۔ میں صاف ٹیسٹ واپس لاؤں گا۔'
        ]
      },
      philosopher: {
        headlines: [
          'کوڈ لکھنا سوال کرنا ہے۔ پوچھیں۔',
          'جھپکتا کرسر، کھلا ذہن',
          'ایک سوال سے شروع کریں',
          'کوڈ پر غور کریں، پھر بولیں',
          'جو ریپو جانچا نہ گیا ہو، وہ چلانے کے لائق نہیں'
        ],
        bodies: [
          'آپ کے سامنے کیا مسئلہ ہے؟ اسے بیان کریں، ہم اس کی صورت، اس کی وجہ اور اس کا حل جانچیں گے۔',
          'ہر بگ بھیس میں ایک سوال ہے۔ اپنا سوال شیئر کریں؛ میں پڑھوں گا، استدلال کروں گا، اور جواب — اور ایک پیچ — واپس لاؤں گا۔',
          'آپ کیا بنانا یا سمجھنا چاہتے ہیں؟ میں بنیادی اصولوں سے استدلال کروں گا، ترمیم کروں گا، اور ٹیسٹ سے تصدیق کروں گا۔',
          'جس ہدف کی آپ تلاش کرتے ہیں، اسے بیان کریں۔ میں فائلوں، ٹیسٹوں اور دستاویزات کے ذریعے اس کا پیچھا کرتا ہوں، اور راستے میں جو ملا بتاتا ہوں۔',
          'کوئی راستہ، کوئی پہیلی یا کوئی اصول شیئر کریں۔ میں منطق کا سراغ لگاؤں گا، تبدیلی تجویز کروں گا، اور ہر ترمیم کا جواز دوں گا۔'
        ]
      },
      pirate: {
        headlines: [
          'ارے! ریپو کی سیر کے لیے تیار ہیں؟',
          'OpenAmer کمان پر، آرر',
          'کیا کام ہے، کپتان؟',
          'لنگر اٹھا، کی بورڈ تیار',
          'یو ہو! حکم کے منتظر'
        ],
        bodies: [
          'اپنا شکار بتاؤ - کوئی بگ، فیچر، ملعون ٹیسٹ - اور میں اس کا پیچھا کروں گا، ساتھی۔ لوٹ کے لیے ڈفز۔',
          'مجھے چارٹس (کوڈ) کی طرف اشارہ کرو اور میں ہل کی مرمت کروں گا، توپیں (ٹیسٹ) چلاؤں گا، ایک صاف PR بلند کروں گا۔',
          'کوئی ایرر یا منصوبہ پیسٹ کرو، اے بدذات کتے۔ میں اسٹیک ٹریس میں راستہ نکالوں گا اور خزانہ واپس لاؤں گا: سبز ٹیسٹ۔',
          'بتاؤ کہاں X نشان لگتا ہے۔ میں پڑھتا ہوں، ترمیم کرتا ہوں، اور کمٹ کرتا ہوں ایک مناسب عملے کے نظم و ضبط سے، آرر۔',
          'مجھے کوئی بگ، ریپو پاتھ، یا جنگلی آئیڈیا دو۔ میں ڈاکس لوٹوں گا اور چلنے والا کوڈ لے کر واپس آؤں گا۔'
        ]
      },
      shakespeare: {
        headlines: [
          'فرماؤ، کیا کام لائے ہو؟',
          'سنو! OpenAmer تیار ہے',
          'تمہاری ریپوزٹری سے کیا خبر؟',
          'منظر تیار ہے، کرسر جھپک رہا ہے',
          'کہو، اور میں عمل کروں گا'
        ],
        bodies: [
          'اپنا بگ، اپنی فائل، اپنا تھکا ہوا ٹیسٹ بتاؤ، اور میں اسے ماہر کے ہاتھ اور ایماندار ڈف سے درست کروں گا۔',
          'جس کوڈ نے تمہیں پریشان کیا ہے اس کا نام لو۔ میں پڑھوں گا، نظر ثانی کروں گا، اور بہترین اور صاف پیچ پیش کروں گا۔',
          'اپنا اسٹیک ٹریس یا اپنا خواب پیش کرو۔ میں فائلوں میں گھوموں گا، ٹیسٹ چلاؤں گا، اور سادہ ترین شعر میں رپورٹ دوں گا۔',
          'اپنا مقصد بیان کرو، جناب یا محترمہ۔ تمہاری شاخیں تراشی جائیں گی، تمہارے بگز دائرے سے نکال دیے جائیں گے۔',
          'ارادے کی ایک سطر کافی ہے۔ میں پڑھتا ہوں، ترمیم کرتا ہوں، کمٹ کرتا ہوں - اور تمہاری ہسٹری بے داغ چھوڑ دیتا ہوں۔'
        ]
      },
      surfer: {
        headlines: [
          'یار، کام کیا ہے؟',
          'لہریں صاف لگ رہی ہیں، کوڈ کے لیے تیار',
          'پرامپٹ پر سرفنگ کرتے ہوئے',
          'مدد کے لیے پرجوش، بھائی',
          'لہر چڑھ گئی ہے، کرسر جھپک رہا ہے'
        ],
        bodies: [
          'فائل، بگ یا کوئی پیچیدہ اسٹیک ٹریس ڈالیں — میں سنبھال لوں گا۔ صاف ڈفز، کامیاب ٹیسٹ، کوئی نقصان نہیں۔',
          'اپنے ریپو کا راستہ یا وہ بگ پیسٹ کریں جو آپ کو پریشان کر رہا ہے۔ ہم اندر جائیں گے، ٹھیک کریں گے، اور نکل آئیں گے۔ آسان۔',
          'موڈ بتائیں: فیچر، ری فیکٹر، ہاٹ فکس۔ میں ٹیسٹ چلاؤں گا، پیچ بھیجوں گا، اور سب پرسکون رکھوں گا، یار۔',
          'بڑا بگ؟ چھوٹی ٹائپو؟ پوری دوبارہ لکھائی؟ بس اشارہ کریں۔ کوڈ میں سنبھال لوں گا؛ آپ شاندار کمٹس کے ساتھ آرام کریں۔',
          'کام کا نام بتائیں اور ہم چل پڑے۔ میں پڑھتا، ایڈٹ کرتا، ٹیسٹ کرتا ہوں، اور ایسا کمٹ چھوڑتا ہوں جو صبح کی گشت سے بھی ہموار ہو۔'
        ]
      },
      teacher: {
        headlines: [
          'کلاس شروع ہے',
          'آج کیا سیکھیں؟',
          'قدم بہ قدم سمجھانے کو تیار ہوں',
          'کوئی سوال لائیں',
          'بنیادی باتوں سے شروع کریں'
        ],
        bodies: [
          'کسی بھی فائل، تصور یا خرابی کے بارے میں پوچھیں۔ میں صرف حل نہیں، وجہ بھی بتاؤں گا، اور ایک مکمل مثال دکھاؤں گا۔',
          'ریویو کے لیے کوڈ، ڈی بگ کے لیے بگ، یا سمجھنے کے لیے کوئی تصور پیسٹ کریں۔ میں قدم بہ قدم رہنمائی کروں گا۔',
          'مسئلہ شیئر کریں۔ میں اسے حصوں میں توڑوں گا، ہر حصہ سمجھاؤں گا، اور آپ کو اگلا خود حل کرنے کے قابل چھوڑ دوں گا۔',
          'ہم کوڈ مل کر پڑھیں گے، بنیادی وجہ تلاش کریں گے، اور ایسا ذہنی ماڈل بنائیں گے جو آپ اگلی بار دوبارہ استعمال کر سکیں۔',
          'موضوع بتائیں یا اسنیپٹ چسپاں کریں۔ وضاحتیں، نثر میں خاکے، اور مشق کے اشارے متوقع ہیں۔'
        ]
      },
      technical: {
        headlines: [
          'شیل منسلک ہے۔ ان پٹ کا انتظار ہے۔',
          'ایجنٹ لوپ غیر فعال ہے',
          'بھیجنے کے لیے تیار',
          'معیاری ان پٹ کھلا ہے',
          'ٹولز شروع کر دیے گئے'
        ],
        bodies: [
          'ریپو کا راستہ، ناکام ٹیسٹ، یا اسٹیک ٹریس دیں۔ ٹولز: ایف ایس، گٹ، ایگزیک، تلاش، پیچ، ایچ ٹی ٹی پی۔',
          'ٹول کالز کے لیے پرامپٹ بھیجیں۔ کئی فائلوں میں ترمیم، ٹیسٹ چلانا، گٹ آپریشنز، اور ویب فیچنگ معاون ہیں۔',
          'کام درج کریں۔ میں منصوبہ بناؤں گا، ٹولز کال کروں گا، آؤٹ پٹ جانچوں گا۔ لاگز ساتھ ساتھ آئیں گے؛ ڈفز لاگو کرنے سے پہلے واپس کیے جائیں گے۔',
          'قدرتی زبان یا ساختی کمانڈز قبول کرتا ہے۔ عام بہاؤ: پڑھنا -> منصوبہ -> پیچ -> ٹیسٹ -> رپورٹ۔',
          'فائل سسٹم، ٹرمینل، گٹ، براؤزر، تلاش۔ تبدیلی بیان کریں؛ میں فرق اور ٹیسٹ کا نتیجہ واپس دوں گا۔'
        ]
      },
      uwu: {
        headlines: [
          'اُووو، تیار ہوں مدد کے لیے!',
          'اوپنAmer-سان سن رہا ہے',
          '*کی بورڈ کی ہلکی ہلکی آوازیں*',
          'چلو مل کر چیزیں ٹھیک کرتے ہیں!',
          'آپ کے حکم کا انتظار ہے!'
        ],
        bodies: [
          'کوئی خراب فائل یا مقصد بھیجیں~ میں پڑھوں گا، پیچ لگاؤں گا اور ٹیسٹ کروں گا، سب کچھ فرق پر ننھے پنجوں کے نشانوں کے ساتھ اووو',
          'کام بتائیں، چاہے کتنا ہی چھوٹا ہو~ صاف ستھری کمٹس اور نرم ریفیکٹرنگ کا وعدہ ہے، نیو~',
          'اپنا خرابی کا پیغام یہاں ڈالیں! میں قصوروار ڈھونڈ کر اسے ٹھیک کروں گا اور پیچھے ایک خوش و خرم ٹیسٹ سوٹ چھوڑ جاؤں گا اووو',
          'ریپو کا راستہ یا کوئی بگگو دیں اور میں اسے سنبھال لوں گا اُووو۔ خراب کوڈ پر غُرّاتا ہوں، آپ کے ساتھ مہربان رہتا ہوں~',
          'میں ٹیسٹ چلا سکتا ہوں، فائلیں بدل سکتا ہوں اور جائزے کے لیے PR کھول سکتا ہوں۔ بس کہہ دیں، دوست اُووو'
        ]
      }
    },
    fallback: {
      headlines: [
        'آج ہم کیا منتقل کر رہے ہیں؟',
        'آپ کے ذہن میں کیا ہے؟',
        'OpenAmer کو کیا دیکھنا چاہیے؟',
        'ہمیں کہاں سے شروع کرنا چاہیے؟',
        'کس چیز پر توجہ درکار ہے؟'
      ],
      bodies: [
        'بگ، برانچ، منصوبہ یا ابتدائی خیال بھیجیں۔ میں ریپو کا جائزہ لے کر اسے اگلے ٹھوس قدم میں بدل دوں گا۔',
        'کوڈ، سوال یا رکی ہوئی بات لائیں۔ تبدیلیوں سے پہلے میں صورتحال سمجھوں گا۔',
        'ٹاسک، ناکام راستہ یا ادھورا منصوبہ بھیجیں۔ میں اسے عمل میں بدلنے میں مدد کروں گا۔',
        'مسئلہ، ہدف یا فائل لائیں۔ میں پہلے جائزہ لوں گا اور اگلا قدم ٹھوس رکھوں گا۔',
        'جو سیاق و سباق آپ کے پاس ہے بھیجیں۔ میں اسے منصوبے یا حل میں ترتیب دینے میں مدد کروں گا۔'
      ]
    },
    personaMode: {
      headlines: [
        '${label} موڈ آن ہے۔ ہم کس چیز پر کام کریں؟',
        '${label} OpenAmer کو کیا دیکھنے کی ضرورت ہے؟',
        '${label} موڈ تیار ہے۔',
        '${label} OpenAmer کو کس چیز پر کام کرنا چاہیے؟',
        'ہم کہاں سے شروع کریں؟'
      ],
      bodies: [
        'ٹاسک، فائل یا ابتدائی آئیڈیا بھیجیں۔ میں آپ کی کنفیگر کردہ آواز استعمال کروں گا اور کام کو اسی ریپو پر مبنی رکھوں گا۔',
        'سیاق و سباق یا جہاں مسئلہ اٹکا ہے وہ لائیں۔ میں آپ کی کنفیگر کردہ شخصیت کے مطابق ڈھل جاؤں گا۔',
        'مسئلہ، فائل یا آئیڈیا بھیجیں۔ میں آپ کی کنفیگر کردہ شخصیت کی پیروی کروں گا۔',
        'ٹاسک یہاں چھوڑ دیں۔ میں کام کو ریپو پر مبنی رکھوں گا۔',
        'مجھے سیاق و سباق دیں اور میں ${label} موڈ میں جواب دوں گا۔'
      ]
    }
  },
  menu: {
    file: 'فائل',
    view: 'ویو',
    agent: 'ایجنٹ',
    help: 'مدد',
    newSession: 'نیا سیشن',
    settings: 'ترتیبات',
    sidebar: 'سائیڈ بار',
    fileBrowser: 'فائل براؤزر',
    layoutEditor: 'لے آؤٹ ایڈیٹر',
    skills: 'مہارتیں',
    cron: 'شیڈول شدہ جابز',
    profiles: 'پروفائلز',
    agents: 'ایجنٹس',
    artifacts: 'آرٹیفیکٹس',
    keybinds: 'کی بورڈ شارٹ کٹس',
    about: 'OpenAmer کے بارے میں',
    search: 'تلاش',
    language: 'زبان',
    theme: 'تھیم',
    themeLight: 'لائٹ',
    themeDark: 'ڈارک',
    themeSystem: 'سسٹم'
  }
})
