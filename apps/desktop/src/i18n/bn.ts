import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// bn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const bn = defineLocale({
  fileMenu: {
    revealFileManager: 'ধারণকারী ফোল্ডার খুলুন',
    revealInSidebar: 'ফাইলট্রিতে দেখান',
    copyPath: 'পাথ কপি করুন',
    copyRelativePath: 'আপেক্ষিক পাথ কপি করুন',
    rename: 'নাম বদলান…',
    delete: 'মুছুন',
    renameTitle: 'নাম বদলান',
    renameLabel: 'নতুন নাম',
    deleteBody: 'এটি ট্র্যাশে সরানো হবে — সেখান থেকে পুনরুদ্ধার করতে পারবেন।',
    pathCopied: 'পাথ কপি হয়েছে',
    revealFinder: 'Finder-এ দেখান',
    revealExplorer: 'File Explorer-এ দেখান',
    deleteTitle: name => `${name} মুছে ফেলুন?`
  },
  boot: {
    ready: 'OpenAmer Desktop প্রস্তুত',
    steps: {
      connectingGateway: 'লাইভ ডেস্কটপ গেটওয়েতে সংযোগ করা হচ্ছে',
      loadingSettings: 'OpenAmer সেটিংস লোড হচ্ছে',
      loadingSessions: 'সাম্প্রতিক সেশন লোড হচ্ছে',
      startingDesktopConnection: 'ডেস্কটপ সংযোগ শুরু করা হচ্ছে',
      startingOpenAmerDesktop: 'OpenAmer Desktop শুরু করা হচ্ছে…'
    },
    errors: {
      backgroundExited: 'OpenAmer ব্যাকগ্রাউন্ড প্রসেস বন্ধ হয়েছে।',
      backgroundExitedDuringStartup: 'স্টার্টআপের সময় OpenAmer ব্যাকগ্রাউন্ড প্রসেস বন্ধ হয়েছে।',
      backendStopped: 'ব্যাকএন্ড বন্ধ হয়েছে',
      desktopBootFailed: 'ডেস্কটপ বুট ব্যর্থ হয়েছে',
      gatewayConnectionLost: 'গেটওয়ের সাথে সংযোগ বিচ্ছিন্ন হয়েছে',
      gatewaySignInRequired: 'গেটওয়েতে সাইন-ইন প্রয়োজন',
      ipcBridgeUnavailable: 'ডেস্কটপ IPC ব্রিজ উপলব্ধ নেই।'
    },
    failure: {
      title: 'OpenAmer শুরু হতে পারেনি',
      description:
        'ব্যাকগ্রাউন্ড গেটওয়ে চালু হয়নি। নিচের পুনরুদ্ধার ধাপগুলোর একটি চেষ্টা করুন। এখানে কিছুই আপনার চ্যাট বা সেটিংস মুছে ফেলে না।',
      remoteTitle: 'রিমোট গেটওয়েতে সাইন-ইন প্রয়োজন',
      remoteDescription:
        'আপনার রিমোট গেটওয়ে সেশন মেয়াদোত্তীর্ণ হয়েছে। পুনরায় সংযুক্ত হতে আবার সাইন ইন করুন। এখানে কিছুই আপনার চ্যাট বা সেটিংস মুছে ফেলে না।',
      retry: 'আবার চেষ্টা করুন',
      repairInstall: 'ইনস্টল মেরামত করুন',
      useLocalGateway: 'স্থানীয় গেটওয়ে ব্যবহার করুন',
      gatewaySettings: 'গেটওয়ে সেটিংস',
      back: 'পিছনে',
      openLogs: 'লগ খুলুন',
      repairHint: 'মেরামত ইনস্টলারটি আবার চালায় এবং নতুন মেশিনে কয়েক মিনিট লাগতে পারে।',
      signOutAndSignIn: 'সাইন আউট ও সাইন ইন',
      remoteFailureHint: 'গেটওয়ে সেটিংসে গেটওয়ে URL ও সাইন-ইন পরীক্ষা করুন, অথবা স্থানীয় গেটওয়েতে সুইচ করুন।',
      hideRecentLogs: 'সাম্প্রতিক লগ লুকান',
      showRecentLogs: 'সাম্প্রতিক লগ দেখান',
      signedInTitle: 'সাইন ইন করা হয়েছে',
      signedInMessage: 'রিমোট গেটওয়েতে পুনরায় সংযোগ করা হচ্ছে…',
      signInIncompleteTitle: 'সাইন-ইন অসম্পূর্ণ',
      signInIncompleteMessage: 'প্রমাণীকরণ শেষ হওয়ার আগে লগইন উইন্ডো বন্ধ হয়েছে।',
      signInFailed: 'সাইন-ইন ব্যর্থ হয়েছে',
      signInToRemoteGateway: 'রিমোট গেটওয়েতে সাইন ইন করুন',
      identityProvider: 'আপনার আইডেন্টিটি প্রোভাইডার',
      remoteSignInHint: signInLabel =>
        `সংরক্ষিত রিমোট ব্রাউজার সেশন থেকে সাইন আউট করে ${signInLabel} খোলে। বান্ডেল করা ব্যাকএন্ডে স্যুইচ করতে লোকাল গেটওয়ে ব্যবহার করুন।`,
      signInWithProvider: provider => `${provider} দিয়ে সাইন ইন করুন`
    },
    desktopBootFailedWithMessage: message => `ডেস্কটপ বুট ব্যর্থ হয়েছে: ${message}`
  },
  common: {
    error: 'ত্রুটি',
    expand: 'প্রসারিত করুন',
    failed: 'ব্যর্থ',
    formatJson: 'JSON ফরম্যাট করুন',
    free: 'ফ্রি',
    loading: 'লোড হচ্ছে…',
    notSet: 'সেট করা হয়নি',
    refresh: 'রিফ্রেশ',
    remove: 'সরান',
    replace: 'প্রতিস্থাপন করুন',
    retry: 'আবার চেষ্টা করুন',
    run: 'চালান',
    send: 'পাঠান',
    set: 'সেট করুন',
    skip: 'এড়িয়ে যান',
    update: 'আপডেট',
    on: 'চালু',
    off: 'বন্ধ',
    apply: 'প্রয়োগ',
    back: 'পিছনে',
    save: 'সংরক্ষণ',
    saving: 'সংরক্ষণ করা হচ্ছে…',
    cancel: 'বাতিল',
    change: 'পরিবর্তন',
    choose: 'নির্বাচন করুন',
    clear: 'পরিষ্কার',
    close: 'বন্ধ',
    collapse: 'সংকুচিত',
    confirm: 'নিশ্চিত করুন',
    connect: 'সংযোগ করুন',
    connecting: 'সংযোগ করা হচ্ছে',
    continue: 'চালিয়ে যান',
    copied: 'অনুলিপি হয়েছে',
    copy: 'অনুলিপি',
    copyFailed: 'অনুলিপি ব্যর্থ',
    delete: 'মুছুন',
    docs: 'ডক্স',
    done: 'সম্পন্ন',
    tryHint: term => `“${term}” চেষ্টা করুন`
  },
  notifications: {
    region: 'বিজ্ঞপ্তি',
    hide: 'লুকান',
    show: 'দেখান',
    clearAll: 'সব মুছুন',
    dismiss: 'বিজ্ঞপ্তি সরান',
    details: 'বিস্তারিত',
    copyDetail: 'বিস্তারিত কপি করুন',
    copyDetailFailed: 'বিজ্ঞপ্তির বিস্তারিত কপি করা যায়নি',
    backendOutOfDateTitle: 'ব্যাকএন্ড পুরনো',
    backendOutOfDateMessage:
      'আপনার OpenAmer ব্যাকএন্ড এই ডেস্কটপ বিল্ডের চেয়ে পুরনো এবং সঠিকভাবে কাজ নাও করতে পারে। মিলিয়ে নিতে আপডেট করুন।',
    installMethodUnsupportedTitle: 'অসমর্থিত ইনস্টল পদ্ধতি',
    updateOpenAmer: 'OpenAmer আপডেট করুন',
    updateReadyTitle: 'আপডেট প্রস্তুত',
    seeWhatsNew: 'নতুন কী আছে দেখুন',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-এর জন্য ELEVENLABS_API_KEY প্রয়োজন।',
      elevenLabsRejectedKey: 'ElevenLabs API key প্রত্যাখ্যান করেছে (401)।',
      gatewayAuthFailed: 'গেটওয়ে প্রমাণীকরণ ব্যর্থ — আপনার API_SERVER_KEY পরীক্ষা করুন।',
      methodNotAllowed:
        'ডেস্কটপ ব্যাকএন্ড সেই অনুরোধ প্রত্যাখ্যান করেছে (405 Method Not Allowed)। OpenAmer Desktop পুনরায় চালু করার চেষ্টা করুন।',
      microphonePermission: 'মাইক্রোফোন অনুমতি প্রত্যাখ্যাত হয়েছে।',
      openaiRejectedApiKey: 'OpenAI API key প্রত্যাখ্যান করেছে।',
      openaiTtsNeedsKey: 'OpenAI TTS-এর জন্য VOICE_TOOLS_OPENAI_KEY অথবা OPENAI_API_KEY প্রয়োজন।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API কীটি প্রত্যাখ্যান করেছে (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: 'ভয়েস মোড ব্যবহার করতে স্পিচ-টু-টেক্সট কনফিগার করুন।',
      couldNotStartSession: 'ভয়েস সেশন শুরু করা যায়নি',
      microphoneAccessDenied: 'মাইক্রোফোন অ্যাক্সেস প্রত্যাখ্যাত।',
      microphoneConstraintsUnsupported: 'এই ডিভাইসে মাইক্রোফোন সীমাবদ্ধতা সমর্থিত নয়।',
      microphoneFailed: 'মাইক্রোফোন ব্যর্থ হয়েছে',
      microphoneInUse: 'মাইক্রোফোন ইতিমধ্যে অন্য অ্যাপে ব্যবহৃত হচ্ছে।',
      microphonePermissionDenied: 'মাইক্রোফোনের অনুমতি প্রত্যাখ্যাত হয়েছে।',
      microphoneStartFailed: 'মাইক্রোফোন রেকর্ডিং শুরু করা যায়নি।',
      microphoneUnsupported: 'এই রানটাইম মাইক্রোফোন রেকর্ডিং সমর্থন করে না।',
      noMicrophone: 'কোনো মাইক্রোফোন পাওয়া যায়নি।',
      noSpeechDetected: 'কোনো কথা শনাক্ত হয়নি',
      playbackFailed: 'ভয়েস প্লেব্যাক ব্যর্থ হয়েছে',
      recordingFailed: 'ভয়েস রেকর্ডিং ব্যর্থ হয়েছে',
      transcriptionFailed: 'ভয়েস ট্রান্সক্রিপশন ব্যর্থ হয়েছে',
      transcriptionUnavailable: 'ভয়েস ট্রান্সক্রিপশন এখনও উপলব্ধ নয়।',
      tryRecordingAgain: 'আবার রেকর্ড করার চেষ্টা করুন।',
      unavailable: 'ভয়েস অনুপলব্ধ'
    },
    native: {
      approvalTitle: 'অনুমোদন প্রয়োজন',
      approveAction: 'অনুমোদন করুন',
      rejectAction: 'প্রত্যাখ্যান করুন',
      inputTitle: 'ইনপুট প্রয়োজন',
      inputBody: 'OpenAmer আপনার প্রতিক্রিয়ার জন্য অপেক্ষা করছে।',
      turnDoneTitle: 'OpenAmer শেষ হয়েছে',
      turnDoneBody: 'প্রতিক্রিয়া প্রস্তুত।',
      turnErrorTitle: 'টার্ন ব্যর্থ হয়েছে',
      backgroundDoneTitle: 'ব্যাকগ্রাউন্ড টাস্ক শেষ হয়েছে',
      backgroundFailedTitle: 'ব্যাকগ্রাউন্ড টাস্ক ব্যর্থ হয়েছে',
      creditsTitle: 'ক্রেডিট'
    },
    more: count => `আরও ${count}টি ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count}টি নতুন পরিবর্তন${count === 1 ? '' : 's'} উপলব্ধ।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ক্রেডিট শেষ',
    fallbackMessage: 'আপনার অ্যাকাউন্টের ক্রেডিট শেষ। চালিয়ে যেতে ক্রেডিট যোগ করুন।',
    openBilling: 'বিলিং খুলুন',
    addCredits: 'ক্রেডিট যোগ করুন',
    dismiss: 'খারিজ করুন',
    titleProvider: provider => `ক্রেডিট শেষ — ${provider}`
  },
  titlebar: {
    hideSidebar: 'সাইডবার লুকান',
    showSidebar: 'সাইডবার দেখান',
    search: 'খুঁজুন',
    searchTitle: 'সেশন, ভিউ ও অ্যাকশন খুঁজুন',
    swapSidebarSides: 'সাইডবারের পাশ বদলান',
    swapSidebarSidesTitle: 'সেশন ও ফাইল ব্রাউজারের পাশ বদলান',
    hideRightSidebar: 'ডান সাইডবার লুকান',
    showRightSidebar: 'ডান সাইডবার দেখান',
    muteHaptics: 'হ্যাপটিক্স নীরব করুন',
    unmuteHaptics: 'হ্যাপটিক্স চালু করুন',
    openSettings: 'সেটিংস খুলুন',
    openStarmap: 'মেমরি গ্রাফ খুলুন',
    openKeybinds: 'কীবোর্ড শর্টকাট',
    layoutEditor: 'লেআউট এডিটর',
    layoutEditorTitle: 'লেআউট এডিটর — ⌘-click করলে লেআউট রিসেট হয়',
    minimize: 'মিনিমাইজ',
    maximize: 'ম্যাক্সিমাইজ',
    closeWindow: 'বন্ধ করুন'
  },
  keybinds: {
    title: 'কীবোর্ড শর্টকাট',
    search: 'শর্টকাট খুঁজুন…',
    rebind: 'রিবাইন্ড করুন',
    reset: 'ডিফল্টে রিসেট করুন',
    resetAll: 'সব রিসেট করুন',
    pressKey: 'একটি কী চাপুন…',
    set: 'সেট',
    categories: {
      composer: 'কম্পোজার',
      profiles: 'প্রোফাইল',
      session: 'সেশন',
      navigation: 'নেভিগেশন',
      view: 'ভিউ'
    },
    actions: {
      'keybinds.openPanel': 'কীবোর্ড শর্টকাট খুলুন',
      'nav.commandPalette': 'কমান্ড প্যালেট খুলুন',
      'nav.commandCenter': 'কমান্ড সেন্টার খুলুন',
      'nav.settings': 'সেটিংস খুলুন',
      'nav.profiles': 'প্রোফাইল খুলুন',
      'nav.skills': 'স্কিল খুলুন',
      'nav.messaging': 'মেসেজিং খুলুন',
      'nav.artifacts': 'আর্টিফ্যাক্ট খুলুন',
      'nav.cron': 'নির্ধারিত কাজ খুলুন',
      'nav.agents': 'এজেন্ট খুলুন',
      'session.new': 'নতুন সেশন',
      'session.newTab': 'নতুন সেশন ট্যাব',
      'session.newWindow': 'নতুন উইন্ডো',
      'session.next': 'পরবর্তী সেশন',
      'session.prev': 'পূর্ববর্তী সেশন',
      'session.slot.1': 'সাম্প্রতিক সেশন ১-এ যান',
      'session.slot.2': 'সাম্প্রতিক সেশন ২-এ যান',
      'session.slot.3': 'সাম্প্রতিক সেশন ৩-এ যান',
      'session.slot.4': 'সাম্প্রতিক সেশন ৪-এ যান',
      'session.slot.5': 'সাম্প্রতিক সেশন ৫-এ যান',
      'session.slot.6': 'সাম্প্রতিক সেশন ৬-এ যান',
      'session.slot.7': 'সাম্প্রতিক সেশন ৭-এ যান',
      'session.slot.8': 'সাম্প্রতিক সেশন ৮-এ যান',
      'session.slot.9': 'সাম্প্রতিক সেশন ৯-এ যান',
      'session.focusSearch': 'সেশন খুঁজুন',
      'session.togglePin': 'বর্তমান সেশন পিন / আনপিন করুন',
      'workspace.newWorktree': 'নতুন ওয়ার্কট্রি',
      'composer.focus': 'কম্পোজারে ফোকাস করুন',
      'composer.modelPicker': 'মডেল পিকার খুলুন',
      'composer.voice': 'ভয়েস কথোপকথন শুরু / বন্ধ করুন',
      'view.toggleSidebar': 'সেশন সাইডবার টগল করুন',
      'view.toggleRightSidebar': 'ফাইল ব্রাউজার টগল করুন',
      'view.toggleReview': 'রিভিউ প্যানেল টগল করুন',
      'view.showFiles': 'ফাইল ব্রাউজার দেখান',
      'view.showTerminal': 'টার্মিনাল টগল করুন',
      'view.newTerminal': 'নতুন টার্মিনাল',
      'view.nextTerminal': 'পরবর্তী টার্মিনাল',
      'view.prevTerminal': 'পূর্ববর্তী টার্মিনাল',
      'view.closeTerminal': 'টার্মিনাল বন্ধ করুন',
      'view.terminalSelection': 'টার্মিনাল নির্বাচন কম্পোজারে পাঠান',
      'view.closeTab': 'ট্যাব বন্ধ করুন',
      'view.reopenTab': 'বন্ধ ট্যাব পুনরায় খুলুন',
      'view.flipPanes': 'সাইডবারের দিক বদলান',
      'appearance.toggleMode': 'লাইট / ডার্ক টগল করুন',
      'profile.default': 'ডিফল্ট প্রোফাইলে যান',
      'profile.switch.1': 'প্রোফাইল ১-এ যান',
      'profile.switch.2': 'প্রোফাইল ২-এ যান',
      'profile.switch.3': 'প্রোফাইল ৩-এ যান',
      'profile.switch.4': 'প্রোফাইল ৪-এ যান',
      'profile.switch.5': 'প্রোফাইল ৫-এ যান',
      'profile.switch.6': 'প্রোফাইল ৬-এ যান',
      'profile.switch.7': 'প্রোফাইল ৭-এ যান',
      'profile.switch.8': 'প্রোফাইল ৮-এ যান',
      'profile.switch.9': 'প্রোফাইল ৯-এ যান',
      'profile.switch.10': 'প্রোফাইল 10-এ যান',
      'profile.switch.11': 'প্রোফাইল 11-এ যান',
      'profile.switch.12': 'প্রোফাইল 12-এ যান',
      'profile.switch.13': 'প্রোফাইল 13-এ যান',
      'profile.switch.14': 'প্রোফাইল 14-এ যান',
      'profile.switch.15': 'প্রোফাইল 15-এ যান',
      'profile.switch.16': 'প্রোফাইল 16-এ যান',
      'profile.switch.17': 'প্রোফাইল 17-এ যান',
      'profile.switch.18': 'প্রোফাইল 18-এ যান',
      'profile.next': 'পরবর্তী প্রোফাইল',
      'profile.prev': 'পূর্ববর্তী প্রোফাইল',
      'profile.toggleAll': 'সব প্রোফাইল দৃশ্য টগল করুন',
      'profile.create': 'প্রোফাইল তৈরি করুন',
      'composer.send': 'বার্তা পাঠান',
      'composer.newline': 'নতুন লাইন ঢোকান',
      'composer.steer': 'চলমান টার্ন নিয়ন্ত্রণ করুন',
      'composer.queue': 'বার্তা কিউ করুন',
      'composer.sendQueued': 'পরবর্তী সারিবদ্ধ টার্ন পাঠান',
      'composer.mention': 'ফাইল, ফোল্ডার, URL রেফারেন্স করুন',
      'composer.slash': 'স্ল্যাশ কমান্ড প্যালেট',
      'composer.help': 'দ্রুত সহায়তা',
      'composer.history': 'পপওভার / ইতিহাস ঘোরান',
      'composer.cancel': 'পপওভার বন্ধ করুন · রান বাতিল করুন'
    },
    subtitle: open => `রিবাইন্ড করতে একটি শর্টকাটে ক্লিক করুন · ${open} এই প্যানেলটি পুনরায় খোলে।`,
    conflictWith: label => `“${label}”-এর সাথেও যুক্ত`
  },
  language: {
    label: 'ভাষা',
    description: 'ডেস্কটপ ইন্টারফেসের ভাষা নির্বাচন করুন।',
    saving: 'ভাষা সংরক্ষণ হচ্ছে…',
    saveError: 'ভাষা আপডেট ব্যর্থ হয়েছে',
    switchTo: 'ভাষা পরিবর্তন করুন',
    searchPlaceholder: 'ভাষা খুঁজুন…',
    noResults: 'কোনো ভাষা পাওয়া যায়নি'
  },
  settings: {
    closeSettings: 'সেটিংস বন্ধ করুন',
    exportConfig: 'কনফিগ এক্সপোর্ট করুন',
    importConfig: 'কনফিগ ইমপোর্ট করুন',
    resetToDefaults: 'ডিফল্টে রিসেট করুন',
    resetConfirm: 'সব সেটিংস OpenAmer ডিফল্টে রিসেট করবেন?',
    exportFailed: 'এক্সপোর্ট ব্যর্থ হয়েছে',
    resetFailed: 'রিসেট ব্যর্থ হয়েছে',
    nav: {
      providers: 'প্রোভাইডার',
      providerAccounts: 'অ্যাকাউন্ট',
      providerApiKeys: 'API কী',
      providerCustomEndpoints: 'কাস্টম এন্ডপয়েন্ট',
      gateway: 'গেটওয়ে',
      apiKeys: 'টুল ও কী',
      keybinds: 'কীবোর্ড শর্টকাট',
      keysTools: 'টুল',
      keysSettings: 'সেটিংস',
      archivedChats: 'আর্কাইভ করা চ্যাট',
      about: 'সম্পর্কে',
      billing: 'বিলিং',
      notifications: 'নোটিফিকেশন',
      plugins: 'প্লাগইন',
      mcp: 'MCP',
      groups: {
        chat: 'চ্যাট ও উত্তর',
        connect: 'অ্যাক্সেস ও কী',
        behavior: 'আচরণ',
        surface: 'ইন্টারফেস',
        system: 'সিস্টেম'
      },
      appearanceViews: {
        display: 'প্রদর্শন',
        language: 'ভাষা',
        pet: 'সহচর',
        theme: 'থিম'
      },
      modelViews: {
        main: 'প্রধান মডেল',
        fallback: 'ফলব্যাক মডেল',
        auxiliary: 'সহায়ক মডেল',
        subagents: 'উপ-এজেন্ট',
        moa: 'এজেন্টের মিশ্রণ'
      }
    },
    plugins: {
      title: 'ডেস্কটপ প্লাগইন',
      blurb:
        'এই অ্যাপে লোড করা UI এক্সটেনশন — বিল্ডের সাথে বান্ডল করা, অথবা desktop-plugins ফোল্ডারে রাখা (OpenAmer যে প্লাগইন লেখে সেগুলোসহ)। নিষ্ক্রিয় করলে প্লাগইন লাইভ আনলোড হয় এবং রিস্টার্টেও থাকে।',
      openFolder: 'প্লাগইন ফোল্ডার খুলুন',
      rescan: 'আবার স্ক্যান করুন',
      reveal: 'ফাইল ম্যানেজারে দেখান',
      enable: 'সক্রিয় করুন',
      disable: 'নিষ্ক্রিয় করুন',
      failed: 'ব্যর্থ হয়েছে',
      empty: 'এখনো কোনো ডেস্কটপ প্লাগইন ইনস্টল করা হয়নি।',
      kinds: {
        bundled: 'বান্ডলড',
        disk: 'ডিস্কে',
        runtime: 'রানটাইম'
      },
      count: n => `${n} ইনস্টল করা হয়েছে`,
      manage: 'এজেন্ট প্লাগইন পরিচালনা করুন'
    },
    notifications: {
      title: 'বিজ্ঞপ্তি',
      intro:
        'নেটিভ ডেস্কটপ বিজ্ঞপ্তি, অ্যাপ-ভেতরের টোস্ট থেকে আলাদা। এগুলি ডিভাইস-লোকাল — প্রতিটি কম্পিউটার নিজস্ব সেটিংস রাখে।',
      enableAll: 'বিজ্ঞপ্তি চালু করুন',
      enableAllDesc: 'মাস্টার সুইচ। নিচের প্রতিটি বিজ্ঞপ্তি নীরব করতে এটি বন্ধ করুন।',
      focusedHint: 'সম্পন্নতার সতর্কতা কেবল তখনই আসবে যখন OpenAmer ব্যাকগ্রাউন্ডে থাকে।',
      kinds: {
        approval: {
          label: 'অনুমোদন প্রয়োজন',
          description: 'একটি কমান্ড আপনার অনুমোদন বা প্রত্যাখ্যানের অপেক্ষায় আছে।'
        },
        input: {
          label: 'ইনপুট প্রয়োজন',
          description: 'OpenAmer একটি প্রশ্ন করেছে বা পাসওয়ার্ড বা গোপন তথ্য প্রয়োজন।'
        },
        turnDone: {
          label: 'প্রতিক্রিয়া প্রস্তুত',
          description: 'OpenAmer ব্যাকগ্রাউন্ডে থাকার সময় একটি টার্ন শেষ হয়েছে।'
        },
        turnError: {
          label: 'টার্ন ব্যর্থ হয়েছে',
          description: 'একটি টার্ন ত্রুটিসহ শেষ হয়েছে।'
        },
        backgroundDone: {
          label: 'ব্যাকগ্রাউন্ড কাজ শেষ হয়েছে',
          description: 'ব্যাকগ্রাউন্ডে চালানো টার্মিনাল কমান্ড সম্পন্ন হয়েছে।'
        },
        credits: {
          label: 'ক্রেডিট সতর্কতা',
          description: 'ক্রেডিট অ্যাক্সেস বিরত বা পুনরুদ্ধার করা হয়েছে।'
        }
      },
      test: 'পরীক্ষা বিজ্ঞপ্তি পাঠান',
      testTitle: 'OpenAmer',
      testBody: 'বিজ্ঞপ্তি কাজ করছে।',
      testSent:
        'পরীক্ষা পাঠানো হয়েছে। কিছু না দেখালে, আপনার OS বিজ্ঞপ্তির অনুমতি এবং Focus/Do Not Disturb পরীক্ষা করুন।',
      testUnsupported: 'এই সিস্টেম নেটিভ বিজ্ঞপ্তি সমর্থন করে না।',
      completionSoundTitle: 'সমাপ্তি শব্দ',
      completionSoundDesc: 'এজেন্ট টার্ন শেষ হলে বাজে। একটি প্রিসেট বেছে এখানে প্রিভিউ করুন।',
      completionSoundPreview: 'প্রিভিউ'
    },
    sections: {
      model: 'মডেল',
      chat: 'চ্যাট',
      appearance: 'অ্যাপিয়ারেন্স',
      workspace: 'ওয়ার্কস্পেস',
      safety: 'নিরাপত্তা',
      memory: 'মেমরি ও কনটেক্সট',
      voice: 'ভয়েস',
      advanced: 'উন্নত'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop সম্পর্কে',
      config: 'সেটিংস খুঁজুন...',
      gateway: 'গেটওয়ে সংযোগ...',
      keys: 'API কী খুঁজুন...',
      mcp: 'MCP সার্ভার খুঁজুন...',
      sessions: 'আর্কাইভ করা সেশন খুঁজুন...'
    },
    modeOptions: {
      light: {
        label: 'হালকা',
        description: 'উজ্জ্বল ডেস্কটপ সারফেস'
      },
      dark: {
        label: 'গাঢ়',
        description: 'কম ঝলকের কর্মক্ষেত্র'
      },
      system: {
        label: 'সিস্টেম',
        description: 'OS-এর চেহারা অনুসরণ করুন'
      }
    },
    appearance: {
      title: 'চেহারা',
      intro:
        'এগুলো শুধুমাত্র ডেস্কটপের ডিসপ্লে পছন্দ। মোড উজ্জ্বলতা নিয়ন্ত্রণ করে; থিম অ্যাকসেন্ট প্যালেট ও চ্যাট সারফেসের স্টাইল নিয়ন্ত্রণ করে।',
      colorMode: 'রঙের মোড',
      colorModeDesc: 'একটি নির্দিষ্ট মোড বেছে নিন বা OpenAmer-কে আপনার সিস্টেম সেটিং অনুসরণ করতে দিন।',
      toolViewTitle: 'টুল কল প্রদর্শন',
      toolViewDesc: 'Product কাঁচা টুল পেলোড লুকায়; Technical সম্পূর্ণ ইনপুট/আউটপুট দেখায়।',
      uiScaleTitle: 'UI স্কেল',
      translucencyTitle: 'উইন্ডো ট্রান্সলুসেন্সি',
      translucencyDesc: 'পুরো উইন্ডো দিয়ে আপনার ডেস্কটপ দেখুন। শুধুমাত্র macOS ও Windows-এ।',
      backdropTitle: 'চ্যাট ব্যাকড্রপ',
      backdropDesc: 'কথোপকথনের পেছনের মৃদু মূর্তির ছবি।',
      embedsTitle: 'ইনলাইন এমবেড',
      embedsDesc:
        'সমৃদ্ধ প্রিভিউ তৃতীয় পক্ষের সাইট (YouTube, X, …) থেকে লোড হয়। জিজ্ঞাসা প্রতিটির অনুমতি দেওয়ার আগে একটি প্লেসহোল্ডার দেখায়; সর্বদা সেগুলো স্বয়ংক্রিয়ভাবে লোড করে; বন্ধ সাধারণ লিঙ্ক রাখে।',
      embedsAsk: 'জিজ্ঞাসা',
      embedsAlways: 'সর্বদা',
      embedsOff: 'বন্ধ',
      product: 'পণ্য',
      productDesc: 'সংক্ষিপ্ত সারাংশসহ ব্যবহারবান্ধব টুল কার্যকলাপ।',
      technical: 'প্রযুক্তিগত',
      technicalDesc: 'কাঁচা টুল আর্গুমেন্ট/ফলাফল এবং নিম্ন-স্তরের বিবরণ অন্তর্ভুক্ত করুন।',
      themeTitle: 'থিম',
      themeDesc: 'শুধু ডেস্কটপ প্যালেট। নির্বাচিত মোড এর উপরে প্রয়োগ করা হয়।',
      installTitle: 'VS Code থেকে ইনস্টল করুন',
      installDesc:
        'একটি মার্কেটপ্লেস এক্সটেনশন আইডি পেস্ট করুন (যেমন dracula-theme.theme-dracula) এর কালার থিমকে ডেস্কটপ প্যালেটে রূপান্তর করতে।',
      installButton: 'ইনস্টল',
      installing: 'ইনস্টল হচ্ছে…',
      installError: 'সেই থিমটি ইনস্টল করা যায়নি।',
      removeTheme: 'থিম সরান',
      importedBadge: 'আমদানি করা হয়েছে',
      pet: {
        title: 'পেট',
        intro:
          'একটি অ্যানিমেটেড petdex মাসকট গ্রহণ করুন যা অ্যাপের উপরে ভাসে এবং OpenAmer কী করছে তাতে প্রতিক্রিয়া জানায় — টুল চলার সময় দৌড়ায়, সফল হলে উদযাপন করে, ত্রুটিতে বিষণ্ন হয়।',
        restartHint:
          'পেটগুলোর একটি দ্রুত রিস্টার্ট দরকার — চলমান অ্যাপটি এই ফিচার যোগ হওয়ার আগে চালু হয়েছিল। OpenAmer বন্ধ করে আবার খুলুন, তারপর এখানে ফিরে আসুন।',
        on: 'চালু',
        off: 'বন্ধ',
        scaleTitle: 'আকার',
        scaleDesc: 'ভাসমান মাসকটের আকার পরিবর্তন করুন। সব জায়গায় সাথে সাথে প্রযোজ্য।',
        roamTitle: 'ঘুরে বেড়ান',
        roamDesc: 'নিষ্ক্রিয় থাকা অবস্থায় পেটকে নিজে নিজে উইন্ডোতে ঘুরে বেড়াতে দিন।',
        chooseTitle: 'একটি পেট বেছে নিন',
        chooseDesc: 'একটি বেছে নিলে সেটি (প্রয়োজনে) ইনস্টল হয় এবং সক্রিয় হয়।',
        searchPlaceholder: 'পেট খুঁজুন…',
        unreachable: 'petdex গ্যালারিতে পৌঁছানো যায়নি। আপনার সংযোগ পরীক্ষা করুন এবং এই পৃষ্ঠাটি আবার খুলুন।',
        installedTag: 'ইনস্টল করা হয়েছে',
        generatedTag: 'জেনারেট করা হয়েছে',
        deleteBody: 'এটি পেটটিকে স্থায়ীভাবে মুছে ফেলবে — এটি আর ইনস্টল করা যাবে না।',
        deleteConfirm: 'মুছুন',
        renameTitle: 'পেটের নাম বদলান',
        renamePlaceholder: 'আপনার পেটের নাম দিন',
        renameSave: 'সংরক্ষণ',
        noneAvailable: 'এখন চালু করার জন্য কোনো পেট নেই।',
        turnOnFailed: 'পেটটি চালু করা যায়নি।',
        turnOffFailed: 'পেটটি বন্ধ করা যায়নি।',
        noMatch: query => `"${query}"-এর সাথে কোনো পেট মেলেনি।`,
        countCapped: (cap, total) => `${cap} এর মধ্যে ${total} দেখানো হচ্ছে — ফিল্টার করতে টাইপ করুন।`,
        count: n => `${n} পেট${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} আনইনস্টল করুন`,
        delete: name => `${name} মুছে ফেলুন`,
        deleteTitle: name => `${name} মুছে ফেলুন?`,
        rename: name => `${name} রিনেম করুন`,
        exportPet: name => `${name} এক্সপোর্ট করুন`,
        adoptFailed: slug => `${slug} গ্রহণ করা সম্ভব হয়নি`,
        uninstallFailed: slug => `${slug} আনইনস্টল করা সম্ভব হয়নি`,
        renameFailed: slug => `${slug} রিনেম করা সম্ভব হয়নি`,
        exportFailed: slug => `${slug} এক্সপোর্ট করা সম্ভব হয়নি`
      },
      uiScaleDesc: (percent: number) =>
        `পুরো অ্যাপের টেক্সট এবং কন্ট্রোল স্কেল করে। Cmd/Ctrl এর সাথে +, - এবং 0-ও কাজ করে। বর্তমান: ${percent}%।`,
      embedsReset: (count: number) => `${count} রিসেট করার অনুমতি ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} প্রোফাইলের জন্য সংরক্ষিত — প্রতিটি প্রোফাইল নিজস্ব থিম রাখে।`,
      installPlaceholder: 'প্রকাশক.এক্সটেনশন',
      installed: name => `“${name}” ইনস্টল করা হয়েছে।`,
      themeDescriptions: {
        cyberpunk: 'কালোর ওপর নিয়ন সবুজ — ম্যাট্রিক্স টার্মিনাল',
        ember: 'উষ্ণ ক্রিমসন ও ব্রোঞ্জ — ফোর্জের আবহ',
        midnight: 'শীতল অ্যাকসেন্টসহ গাঢ় নীল-বেগুনি',
        mono: 'পরিচ্ছন্ন গ্রেস্কেল — মিনিমাল ও মনোযোগী',
        openamer: 'OpenAmer নীল অ্যাকসেন্টসহ গ্লাস নিউট্রাল',
        'openamer-2026': 'নিরপেক্ষ ধূসর, প্রায়-কালো অ্যাকশন, পিল কম্পোজার — ২০২৬-এর মান',
        slate: 'কুল স্লেট ব্লু — ফোকাসড ডেভেলপার থিম',
        'openamer-2027': 'স্তরযুক্ত কাগজের ক্যানভাস, অবসিডিয়ান-গাঢ়, একটি নীল সংকেত — ২০২৭-এর মানদণ্ড'
      },
      themeSearchPlaceholder: 'আপনার থিম বা VS Code Marketplace খুঁজুন…',
      themeMarketplaceTag: 'VS Code Marketplace থেকে'
    },
    about: {
      heading: 'OpenAmer ডেস্কটপ',
      versionUnavailable: 'সংস্করণ পাওয়া যাচ্ছে না',
      updates: 'আপডেট',
      checkNow: 'এখনই যাচাই করুন',
      checking: 'যাচাই করা হচ্ছে…',
      seeWhatsNew: 'নতুন কী আছে দেখুন',
      updateNow: 'এখনই আপডেট করুন',
      releaseNotes: 'রিলিজ নোট',
      onLatest: 'আপনি সর্বশেষ সংস্করণে আছেন।',
      installing: 'একটি আপডেট এখন ইনস্টল হচ্ছে।',
      cantUpdate: 'এই বিল্ড অ্যাপের ভেতর থেকে নিজে আপডেট হতে পারে না।',
      cantReach: 'আপডেট সার্ভারে পৌঁছানো যায়নি।',
      tapCheck: 'আপডেট খুঁজতে "এখনই যাচাই করুন" চাপুন।',
      justNowSuffix: '· এইমাত্র',
      automaticUpdates: 'স্বয়ংক্রিয় আপডেট',
      automaticUpdatesDesc: 'OpenAmer ব্যাকগ্রাউন্ডে স্বয়ংক্রিয়ভাবে আপডেট খোঁজে এবং প্রস্তুত হলে জানায়।',
      never: 'কখনও না',
      justNow: 'এইমাত্র',
      version: value => `ভার্সন ${value}`,
      updateReady: count => `একটি নতুন আপডেট প্রস্তুত (${count} পরিবর্তন${count === 1 ? '' : 's'} অন্তর্ভুক্ত)।`,
      lastChecked: age => `সর্বশেষ যাচাই করা হয়েছে ${age}`,
      branchCommit: (branch, commit) => `ব্রাঞ্চ ${branch} · কমিট ${commit}`,
      minAgo: count => `${count} মিনিট আগে`,
      hoursAgo: count => `${count} ঘণ্টা আগে`,
      daysAgo: count => `${count} দিন আগে`
    },
    config: {
      none: 'কিছু নেই',
      noneParen: '(কিছু নেই)',
      builtinOnly: 'শুধুমাত্র অন্তর্নির্মিত',
      notSet: 'সেট করা হয়নি',
      commaSeparated: 'কমা-বিভক্ত মান',
      loading: 'OpenAmer কনফিগারেশন লোড হচ্ছে...',
      emptyTitle: 'কনফিগার করার কিছু নেই',
      emptyDesc: 'এই বিভাগে কোনো সমন্বয়যোগ্য সেটিং নেই।',
      failedLoad: 'সেটিংস লোড করতে ব্যর্থ হয়েছে',
      autosaveFailed: 'স্বয়ংসংরক্ষণ ব্যর্থ হয়েছে',
      imported: 'কনফিগ আমদানি করা হয়েছে',
      invalidJson: 'অবৈধ কনফিগ JSON',
      keepAwakeTitle: 'কম্পিউটার জাগিয়ে রাখুন',
      keepAwakeDesc: 'দীর্ঘ বা রাতভর রান চলতে রাখতে এই মেশিনকে ঘুমাতে দেবেন না। ডিসপ্লে তবুও ম্লান হতে পারে।'
    },
    credentials: {
      pasteKey: 'কী পেস্ট করুন',
      optional: 'ঐচ্ছিক',
      enterValueFirst: 'আগে একটি মান লিখুন।',
      couldNotSave: 'ক্রেডেনশিয়াল সংরক্ষণ করা যায়নি।',
      remove: 'সরান',
      getKey: 'একটি কী নিন',
      saving: 'সংরক্ষণ করা হচ্ছে',
      pasteLabelKey: label => `${label} কী পেস্ট করুন`
    },
    envActions: {
      credentialActions: 'ক্রেডেনশিয়াল ক্রিয়া',
      manageInKeys: 'API Keys-এ পরিচালনা করুন',
      docs: 'ডকস',
      hideValue: 'মান লুকান',
      revealValue: 'মান দেখান',
      replace: 'প্রতিস্থাপন',
      set: 'সেট করুন',
      clear: 'মুছুন',
      actionsFor: label => `${label}-এর জন্য অ্যাকশন`
    },
    gateway: {
      loading: 'গেটওয়ে সেটিংস লোড হচ্ছে...',
      unavailableTitle: 'গেটওয়ে সেটিংস উপলব্ধ নয়',
      unavailableDesc: 'ডেস্কটপ IPC ব্রিজ গেটওয়ে সেটিংস প্রকাশ করে না।',
      title: 'গেটওয়ে সংযোগ',
      envOverride: 'env ওভাররাইড',
      intro:
        'OpenAmer Desktop ডিফল্টভাবে নিজস্ব স্থানীয় গেটওয়ে চালু করে। আপনি যখন এই অ্যাপ দিয়ে অন্য মেশিনে বা একটি বিশ্বস্ত প্রক্সির পিছনে ইতিমধ্যে চলমান OpenAmer ব্যাকএন্ড নিয়ন্ত্রণ করতে চান, তখন একটি রিমোট গেটওয়ে ব্যবহার করুন। এটিকে নিজস্ব রিমোট হোস্ট দিতে নিচে একটি প্রোফাইল বেছে নিন।',
      appliesTo: 'প্রযোজ্য',
      allProfiles: 'সব প্রোফাইল',
      defaultConnection: 'যে প্রতিটি প্রোফাইলের নিজস্ব ওভাররাইড নেই তার জন্য ডিফল্ট সংযোগ।',
      envOverrideTitle: 'পরিবেশ ভেরিয়েবল এই ডেস্কটপ সেশন নিয়ন্ত্রণ করছে।',
      envOverrideDesc:
        'নিচের সংরক্ষিত সেটিং ব্যবহার করতে OPENAMER_DESKTOP_REMOTE_URL এবং OPENAMER_DESKTOP_REMOTE_TOKEN আনসেট করুন।',
      modeTitle: 'সংযোগ মোড',
      localTitle: 'স্থানীয় গেটওয়ে',
      localDesc: 'localhost-এ একটি ব্যক্তিগত OpenAmer ব্যাকএন্ড চালু করুন। এটি ডিফল্ট এবং অফলাইনে কাজ করে।',
      inheritTitle: 'ডিফল্ট গেটওয়ে ব্যবহার করুন',
      inheritDesc: 'এই প্রোফাইলের ওভাররাইড সরিয়ে ডিফল্ট সংযোগ ব্যবহার করুন।',
      remoteTitle: 'রিমোট গেটওয়ে',
      remoteDesc: 'এই ডেস্কটপ শেলটি একটি রিমোট OpenAmer ব্যাকএন্ডের সাথে সংযুক্ত করুন।',
      remoteAuthHint:
        'হোস্টেড গেটওয়েগুলো OAuth বা ব্যবহারকারীর নাম ও পাসওয়ার্ড ব্যবহার করে; সেলফ-হোস্টেডগুলো সেশন টোকেন ব্যবহার করতে পারে।',
      cloudDesc:
        'OpenAmer Cloud-এ একবার সাইন ইন করুন এবং আপনার অ্যাকাউন্টের এজেন্টগুলো থেকে বেছে নিন — পেস্ট করার কোনো URL নেই।',
      cloudSignIn: 'OpenAmer Cloud-এ সাইন ইন করুন',
      cloudSignedIn: 'OpenAmer Cloud-এ সাইন ইন করা হয়েছে',
      cloudNeedsSignIn: 'আপনার অ্যাকাউন্টের এজেন্টগুলো খুঁজে পেতে OpenAmer Cloud-এ সাইন ইন করুন।',
      cloudSignedInDesc: 'আপনি সাইন ইন করেছেন। নিচ থেকে একটি এজেন্ট বেছে নিন; সেশন স্বয়ংক্রিয়ভাবে রিফ্রেশ হবে।',
      cloudAgentsTitle: 'আপনার এজেন্টগুলো',
      cloudOrgPickerTitle: 'একটি সংস্থা বেছে নিন',
      cloudOrgSelect: 'নির্বাচন করুন',
      cloudOrgChange: 'সংস্থা পরিবর্তন করুন',
      cloudLoadingAgents: 'আপনার এজেন্টগুলো লোড হচ্ছে…',
      cloudNoAgents: {
        before: 'এই অ্যাকাউন্টে কোনো এজেন্ট পাওয়া যায়নি। একটি তৈরি করুন',
        linkText: 'OpenAmer পোর্টাল',
        after: ', তারপর রিফ্রেশ করুন।'
      },
      cloudRefresh: 'রিফ্রেশ',
      cloudConnect: 'সংযুক্ত করুন',
      cloudConnecting: 'সংযুক্ত হচ্ছে…',
      cloudDiscoverFailed: 'আপনার OpenAmer Cloud এজেন্টগুলি লোড করা যায়নি',
      cloudConnectFailed: 'ওই এজেন্টের সাথে সংযুক্ত করা যায়নি',
      cloudSignInFailed: 'OpenAmer Cloud সাইন-ইন ব্যর্থ হয়েছে',
      cloudSignedOutTitle: 'OpenAmer Cloud থেকে সাইন আউট করা হয়েছে',
      cloudSignedOutMessage: 'OpenAmer Cloud সেশন মুছে ফেলা হয়েছে।',
      cloudConnectedTitle: 'সংযুক্ত',
      cloudConnectedPill: 'সংযুক্ত',
      cloudAgentProvisioning: 'প্রোভিশনিং…',
      remoteUrlTitle: 'রিমোট URL',
      remoteUrlDesc: 'রিমোট ড্যাশবোর্ড ব্যাকএন্ডের বেস URL। পাথ প্রিফিক্স সমর্থিত, উদাহরণস্বরূপ /openamer।',
      probing: 'এই গেটওয়ে কীভাবে অথেনটিকেট করে তা পরীক্ষা করা হচ্ছে…',
      probeError: 'এখনও এই গেটওয়েতে পৌঁছানো যায়নি। URL পরীক্ষা করুন — এটি সাড়া দিলে অথেনটিকেশন পদ্ধতি দেখাবে।',
      signedIn: 'সাইন ইন করা হয়েছে',
      signIn: 'সাইন ইন',
      signOut: 'সাইন আউট',
      authTitle: 'প্রমাণীকরণ',
      authSignedInPassword:
        'এই গেটওয়ে ব্যবহারকারীর নাম ও পাসওয়ার্ড ব্যবহার করে। আপনি সাইন ইন করা আছেন; সেশন স্বয়ংক্রিয়ভাবে রিফ্রেশ হয়।',
      authSignedInOauth: 'এই গেটওয়ে OAuth ব্যবহার করে। আপনি সাইন ইন করা আছেন; সেশন স্বয়ংক্রিয়ভাবে রিফ্রেশ হয়।',
      authNeedsPassword:
        'এই গেটওয়ে ব্যবহারকারীর নাম ও পাসওয়ার্ড ব্যবহার করে। এই ডেস্কটপ অ্যাপ অনুমোদন করতে সাইন ইন করুন।',
      tokenTitle: 'সেশন টোকেন',
      tokenDesc: 'REST এবং WebSocket অ্যাক্সেসের জন্য ব্যবহৃত ড্যাশবোর্ড সেশন টোকেন। সংরক্ষিত টোকেন রাখতে ফাঁকা রাখুন।',
      savedToken: 'সংরক্ষিত',
      pasteSessionToken: 'সেশন টোকেন পেস্ট করুন',
      testRemote: 'রিমোট পরীক্ষা করুন',
      saveForRestart: 'পরবর্তী রিস্টার্টের জন্য সংরক্ষণ করুন',
      saveAndReconnect: 'সংরক্ষণ করুন এবং পুনঃসংযোগ করুন',
      diagnostics: 'ডায়াগনস্টিকস',
      diagnosticsDesc: 'আপনার ফাইল ম্যানেজারে desktop.log দেখান — গেটওয়ে শুরু হতে ব্যর্থ হলে কাজে লাগে।',
      openLogs: 'লগ খুলুন',
      incompleteTitle: 'রিমোট গেটওয়ে অসম্পূর্ণ',
      incompleteSignIn: 'রিমোটে সুইচ করার আগে একটি রিমোট URL লিখুন এবং সাইন ইন করুন।',
      incompleteToken: 'রিমোটে সুইচ করার আগে একটি রিমোট URL এবং সেশন টোকেন লিখুন।',
      incompleteSignInTest: 'পরীক্ষা করার আগে একটি রিমোট URL লিখুন এবং সাইন ইন করুন।',
      incompleteTokenTest: 'পরীক্ষা করার আগে একটি রিমোট URL এবং সেশন টোকেন লিখুন।',
      enterUrlFirst: 'প্রথমে একটি রিমোট URL দিন।',
      restartingTitle: 'গেটওয়ে সংযোগ পুনরায় শুরু হচ্ছে',
      savedTitle: 'গেটওয়ে সেটিংস সংরক্ষিত',
      restartingMessage: 'OpenAmer Desktop সংরক্ষিত সেটিংস ব্যবহার করে পুনরায় সংযোগ করবে — শেল খোলা থাকবে।',
      savedMessage: 'পরবর্তী রিস্টার্টের জন্য সংরক্ষিত।',
      reachableTitle: 'রিমোট গেটওয়ে পৌঁছানো সম্ভব',
      signedOutTitle: 'সাইন আউট হয়েছে',
      signedOutMessage: 'রিমোট গেটওয়ে সেশন মুছে ফেলা হয়েছে।',
      failedLoad: 'গেটওয়ে সেটিংস লোড করতে ব্যর্থ হয়েছে',
      signInFailed: 'সাইন-ইন ব্যর্থ হয়েছে',
      signOutFailed: 'সাইন-আউট ব্যর্থ হয়েছে',
      testFailed: 'রিমোট গেটওয়ে পরীক্ষা ব্যর্থ হয়েছে',
      applyFailed: 'গেটওয়ে সেটিংস প্রয়োগ করা যায়নি',
      saveFailed: 'গেটওয়ে সেটিংস সংরক্ষণ করা যায়নি',
      sshTitle: 'SSH-এর মাধ্যমে সংযোগ করুন',
      sshDesc:
        'OpenAmer রিমোটে SSH-এর মাধ্যমে চালু হয় এবং এই অ্যাপে টানেল করা হয় — নিজে কিছু শুরু বা এক্সপোজ করতে হয় না। হোস্টে কার্যকর কী-ভিত্তিক SSH অ্যাক্সেস প্রয়োজন।',
      sshTrustHint: 'প্রথম উপস্থাপিত হোস্ট কী বিশ্বাস ও পিন করা হয়; পরবর্তী পরিবর্তনগুলো নিরাপদে প্রত্যাখ্যাত হয়।',
      sshHostTitle: 'হোস্ট',
      sshHostDesc: 'user@host, অথবা ~/.ssh/config থেকে একটি হোস্ট অ্যালিয়াস।',
      sshHostPick: 'একটি হোস্ট নির্বাচন করুন…',
      sshHostPickTitle: 'হোস্ট',
      sshHostPickDesc: '~/.ssh/config থেকে হোস্ট আলিয়াস, অথবা নিজে লিখতে কাস্টম।',
      sshHostCustom: 'কাস্টম (ম্যানুয়ালি লিখুন)…',
      sshUserTitle: 'ব্যবহারকারী',
      sshUserDesc: 'খালি = ~/.ssh/config অথবা আপনার বর্তমান ব্যবহারকারী।',
      sshUserPlaceholder: '~/.ssh/config থেকে',
      sshPortTitle: 'পোর্ট',
      sshPortDesc: 'খালি = 22 অথবা ~/.ssh/config পোর্ট।',
      sshKeyTitle: 'আইডেন্টিটি ফাইল',
      sshKeyDesc: 'প্রাইভেট কী পাথ। খালি = ssh-agent অথবা ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer পাথ (ঐচ্ছিক)',
      sshOpenAmerPathDesc: 'রিমোট openamer বাইনারির সম্পূর্ণ পাথ। খালি = স্বয়ংক্রিয় সনাক্তকরণ।',
      sshOpenAmerPathPlaceholder: 'স্বয়ংক্রিয় সনাক্তকরণ',
      sshTestConnection: 'SSH পরীক্ষা করুন',
      sshConnect: 'সংযোগ করুন',
      sshButtonsHint: 'সংরক্ষণ পরবর্তী লঞ্চে প্রয়োগ হবে। সংযোগ এখনই পুনরায় সংযুক্ত করবে।',
      sshIncompleteHost: 'সংযোগ করার আগে একটি SSH হোস্ট লিখুন।',
      sshErrUnreachable: 'SSH-এর মাধ্যমে ওই হোস্টে পৌঁছানো যায়নি। হোস্ট, পোর্ট এবং আপনার নেটওয়ার্ক পরীক্ষা করুন।',
      sshErrAuth:
        'SSH প্রমাণীকরণ ব্যর্থ হয়েছে। আপনার কী ssh-agent-এ লোড করুন (ssh-add) অথবা ~/.ssh/config-এ IdentityFile সেট করুন — OpenAmer ssh নন-ইন্টারঅ্যাক্টিভভাবে চালায়।',
      sshErrHostKey:
        'শেষ সংযোগের পর থেকে হোস্ট কী পরিবর্তিত হয়েছে। এটি প্রত্যাশিত কিনা যাচাই করুন, তারপর ssh-keygen -R <host> চালান এবং আবার সংযোগ করুন।',
      sshErrNotInstalled:
        'রিমোট হোস্টে OpenAmer ইনস্টল করা নেই। সেখানে এটি ইনস্টল করুন (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) অথবা OpenAmer পাথ সেট করুন।',
      sshErrPlatform:
        'অসমর্থিত রিমোট প্ল্যাটফর্ম। OpenAmer Desktop SSH মোড Linux, macOS এবং Windows রিমোট হোস্ট সমর্থন করে।',
      sshErrTimeout: 'SSH সংযোগের সময় শেষ হয়ে গেছে। হোস্টটি হয়তো পৌঁছানো যাচ্ছে না বা স্লিপ মোডে আছে।',
      sshErrUpdateRequired: 'Desktop SSH দিয়ে সংযোগ করার আগে রিমোট হোস্টে OpenAmer আপডেট করুন।',
      sshErrUnknown: 'SSH সংযোগ ব্যর্থ হয়েছে।',
      profileConnection: profile =>
        `কানেকশনটি শুধুমাত্র যখন “${profile}” সক্রিয় প্রোফাইল থাকে তখন ব্যবহৃত হয়। এর ওভাররাইড সরাতে 'Use default gateway' বেছে নিন।`,
      cloudTitle: 'OpenAmer ক্লাউড',
      cloudSignInTitle: 'OpenAmer ক্লাউড',
      cloudOrgRole: role => `ভূমিকা: ${role}`,
      cloudConnectedTo: name => `${name}-এর সাথে সংযুক্ত।`,
      cloudStatusLabel: status => `স্ট্যাটাস: ${status}`,
      signInWith: provider => `${provider} দিয়ে সাইন ইন করুন`,
      authNeedsOauth: provider =>
        `এই গেটওয়ে OAuth ব্যবহার করে। এই ডেস্কটপ অ্যাপটি অথোরাইজ করতে ${provider} দিয়ে সাইন ইন করুন।`,
      existingToken: value => `বিদ্যমান টোকেন ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}-এর সাথে সংযুক্ত${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `পৌঁছানো সম্ভব: ${host} (${platform}) — OpenAmer পাওয়া গেছে`
    },
    keys: {
      loading: 'API কী এবং ক্রেডেনশিয়াল লোড হচ্ছে...',
      failedLoad: 'API কী লোড করতে ব্যর্থ হয়েছে',
      empty: 'এই বিভাগে এখনও কিছু কনফিগার করা হয়নি।'
    },
    mcp: {
      loading: 'MCP সার্ভার লোড হচ্ছে...',
      failedLoad: 'MCP কনফিগ লোড করতে ব্যর্থ হয়েছে',
      nameRequiredTitle: 'নাম আবশ্যক',
      nameRequiredMessage: 'এই MCP সার্ভারকে একটি কনফিগ কী দিন।',
      objectRequired: 'সার্ভার কনফিগ অবশ্যই একটি JSON অবজেক্ট হতে হবে',
      invalidJson: 'অবৈধ MCP JSON',
      saveFailed: 'সংরক্ষণ ব্যর্থ হয়েছে',
      removeFailed: 'অপসারণ ব্যর্থ হয়েছে',
      gatewayUnavailableTitle: 'গেটওয়ে অনুপলব্ধ',
      gatewayUnavailableMessage: 'MCP পুনরায় লোড করার আগে গেটওয়ে পুনরায় সংযোগ করুন।',
      reloadedTitle: 'MCP টুল পুনরায় লোড হয়েছে',
      reloadedMessage: 'নতুন টুল স্কিমা নতুন টার্নে প্রযোজ্য হবে।',
      reloadFailed: 'MCP রিলোড ব্যর্থ হয়েছে',
      savedTitle: 'MCP সার্ভার সংরক্ষিত',
      newServer: 'নতুন সার্ভার',
      reload: 'MCP পুনরায় লোড করুন',
      reloading: 'পুনরায় লোড হচ্ছে...',
      emptyTitle: 'কোনো MCP সার্ভার নেই',
      emptyDesc: 'MCP টুল প্রকাশ করতে একটি stdio বা HTTP সার্ভার যোগ করুন।',
      disabled: 'নিষ্ক্রিয়',
      editServer: 'সার্ভার সম্পাদনা করুন',
      name: 'নাম',
      serverJson: 'সার্ভার JSON',
      remove: 'সরান',
      saveServer: 'সার্ভার সংরক্ষণ করুন',
      test: 'সংযোগ পরীক্ষা করুন',
      testing: 'পরীক্ষা করা হচ্ছে...',
      testFailed: 'সংযোগ ব্যর্থ হয়েছে',
      tabServers: 'সার্ভারসমূহ',
      tabCatalog: 'ক্যাটালগ',
      catalogLoading: 'MCP ক্যাটালগ লোড হচ্ছে...',
      catalogLoadFailed: 'MCP ক্যাটালগ লোড করা ব্যর্থ হয়েছে',
      catalogEmpty: 'কোনো ক্যাটালগ এন্ট্রি উপলব্ধ নেই।',
      catalogInstalled: 'ইনস্টল করা হয়েছে',
      catalogEnabled: 'সক্রিয়',
      catalogNeedsInstall: 'বিল্ড প্রয়োজন',
      catalogInstall: 'ইনস্টল',
      catalogInstalling: 'ইনস্টল হচ্ছে...',
      catalogEnvRequired: 'ইনস্টল করার আগে প্রয়োজনীয় মান পূরণ করুন।',
      statusConnecting: 'সংযুক্ত হচ্ছে…',
      statusNeedsAuth: 'প্রমাণীকরণ প্রয়োজন',
      statusError: 'ত্রুটি',
      statusOff: 'বন্ধ',
      allServers: 'সব সার্ভার',
      authenticatedTitle: 'প্রমাণীকৃত',
      waitingForBrowser: 'ব্রাউজারের জন্য অপেক্ষা করছে…',
      authenticate: 'প্রমাণীকরণ করুন',
      unsavedConnect: 'অসংরক্ষিত — সংযোগ করতে mcp.json সংরক্ষণ করুন।',
      noOutput: 'এখনও কোনো আউটপুট নেই।',
      savedMessage: name => `MCP রিলোডের পর ${name} প্রযোজ্য।`,
      testOk: count => `সংযুক্ত — ${count} টুল${count === 1 ? '' : 's'} উপলব্ধ`,
      enableServer: name => `${name} সক্ষম করুন`,
      disableServer: name => `${name} নিষ্ক্রিয় করুন`,
      serverEnabled: name => `${name} সক্ষম — নতুন সেশনগুলোর জন্য প্রযোজ্য।`,
      serverDisabled: name => `${name} নিষ্ক্রিয় — নতুন সেশনগুলোর জন্য প্রযোজ্য।`,
      toggleFailed: name => `${name} টগল করতে ব্যর্থ হয়েছে`,
      catalogInstallStarted: name => `${name} ইনস্টল করা হচ্ছে... সম্পন্ন হলে নতুন সেশনের ক্ষেত্রে প্রযোজ্য হবে।`,
      catalogInstallFailed: name => `${name} ইনস্টল করতে ব্যর্থ হয়েছে`,
      catalogEnvPrompt: name => `${name}-এর জন্য শংসাপত্র প্রয়োজন`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} সক্ষম`,
      authenticatedMessage: (server, count) => `${server}: ${count} টুল`,
      enableTool: tool => `${tool} সক্ষম করুন`,
      disableTool: tool => `${tool} নিষ্ক্রিয় করুন`
    },
    model: {
      loading: 'মডেল কনফিগারেশন লোড হচ্ছে...',
      appliesDesc: 'নতুন সেশনে প্রযোজ্য। সক্রিয় চ্যাট হট-সোয়াপ করতে কম্পোজারের মডেল পিকার ব্যবহার করুন।',
      provider: 'প্রদানকারী',
      model: 'মডেল',
      applying: 'প্রয়োগ করা হচ্ছে...',
      defaultsLabel: 'ডিফল্ট',
      reasoning: 'রিজনিং',
      reasoningOff: 'বন্ধ',
      defaultsFailed: 'মডেল ডিফল্ট সংরক্ষণ করা যায়নি',
      auxiliaryTitle: 'সহায়ক মডেল',
      resetAllToMain: 'সবগুলোকে মূল মডেলে রিসেট করুন',
      auxiliaryDesc:
        'সহায়ক কাজগুলো ডিফল্টভাবে মূল মডেলে চলে। ওভাররাইড করতে যেকোনো কাজে একটি নির্দিষ্ট মডেল বরাদ্দ করুন।',
      setToMain: 'মূল মডেলে সেট করুন',
      change: 'পরিবর্তন',
      autoUseMain: 'স্বয়ংক্রিয় · মূল মডেল ব্যবহার করুন',
      providerDefault: '(প্রোভাইডার ডিফল্ট)',
      fallbackAdd: 'ফলব্যাক যোগ করুন',
      fallbackEmpty: 'কোনো ফলব্যাক মডেল নেই — ব্যর্থ না হলে ডিফল্ট মডেল ব্যবহার করা হয়।',
      notInCatalog: 'এই প্রোভাইডারের মডেল তালিকায় নেই — কলগুলো ব্যাকআপে ফলব্যাক হতে পারে।',
      tasks: {
        vision: {
          label: 'ভিশন',
          hint: 'ইমেজ বিশ্লেষণ'
        },
        web_extract: {
          label: 'ওয়েব এক্সট্র্যাক্ট',
          hint: 'পৃষ্ঠা সারসংক্ষেপণ'
        },
        compression: {
          label: 'সংকোচন',
          hint: 'প্রসঙ্গ সংকোচন'
        },
        skills_hub: {
          label: 'দক্ষতা হাব',
          hint: 'দক্ষতা অনুসন্ধান'
        },
        approval: {
          label: 'অনুমোদন',
          hint: 'স্মার্ট স্বয়ংক্রিয় অনুমোদন'
        },
        mcp: {
          hint: 'MCP টুল রাউটিং',
          label: 'MCP'
        },
        title_generation: {
          label: 'শিরোনাম তৈরি',
          hint: 'সেশন শিরোনাম'
        },
        curator: {
          label: 'কিউরেটর',
          hint: 'দক্ষতা-ব্যবহার পর্যালোচনা'
        }
      },
      moaDesc:
        'Mixture of Agents প্রোভাইডারের অধীনে মডেল হিসেবে দেখানোর জন্য নাম দেওয়া প্রিসেট কনফিগার করুন। অ্যাগ্রিগেটরটিই অ্যাক্টিং মডেল — এটি টুল লুপের প্রতিটি ধাপ চালায়, আর রানের বেশিরভাগ খরচ তার প্রোভাইডারের বিলে আসে।',
      staleAux: (count, names, provider) =>
        `${count} সহায়ক টাস্ক${count === 1 ? '' : 's'} (${names}) এখনও ${provider}-এ চলে, আপনার মূল মডেলে নয়।`,
      otherProviders: 'অন্যান্য প্রোভাইডার',
      setDefault: 'ডিফল্ট সেট করুন',
      addPreset: 'প্রিসেট যোগ করুন',
      addReference: 'রেফারেন্স মডেল যোগ করুন',
      aggregator: 'অ্যাগ্রিগেটর'
    },
    providers: {
      connectAccount: 'একটি অ্যাকাউন্ট সংযুক্ত করুন',
      haveApiKey: 'বরং API key আছে?',
      intro:
        'সাবস্ক্রিপশন দিয়ে সাইন ইন করুন — কপি করার জন্য কোনো API key নেই। OpenAmer আপনার জন্য ব্রাউজার সাইন-ইন এখানেই অ্যাপে চালায়।',
      connected: 'সংযুক্ত',
      collapse: 'সংকুচিত করুন',
      connectAnother: 'আরেকটি প্রোভাইডার সংযুক্ত করুন',
      otherProviders: 'অন্যান্য প্রোভাইডার',
      disconnect: 'সংযোগ বিচ্ছিন্ন করুন',
      disconnectInTerminal: 'সংযোগ বিচ্ছিন্ন করুন (টার্মিনালে অপসারণ কমান্ড চালায়)',
      removedTitle: 'অ্যাকাউন্ট সরানো হয়েছে',
      noProviderKeys: 'কোনো প্রোভাইডার API কী উপলব্ধ নেই।',
      searchKeys: 'প্রোভাইডার খুঁজুন…',
      noKeysMatch: 'আপনার অনুসন্ধানের সাথে কোনো প্রোভাইডার মেলেনি।',
      localEndpoint: {
        title: 'স্থানীয় / কাস্টম এন্ডপয়েন্ট',
        description:
          'OpenAmer-কে যেকোনো OpenAI-সামঞ্জস্যপূর্ণ এন্ডপয়েন্টে নির্দেশ করুন (Zyphra, vLLM, llama.cpp, Ollama, ইত্যাদি)।'
      },
      loading: 'প্রোভাইডার লোড হচ্ছে...',
      removeConfirm: provider => `${provider} সরিয়ে ফেলুন?`,
      removeExternalGeneric: provider => `${provider} তার নিজস্ব CLI-তে পরিচালিত — সেখানে সরান।`,
      removeKeyManaged: provider => `${provider} একটি API কী থেকে কনফিগার করা হয়েছে। API Keys-এ থেকে সরান।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ডিসকানেক্ট করুন? এটি ক্রেডেনশিয়াল মুছতে টার্মিনালে "${command}" রান করবে।`,
      removeTerminalRunning: provider => `টার্মিনালে ${provider} ডিসকানেক্ট রান করা হচ্ছে…`,
      removedMessage: provider => `${provider} সরানো হয়েছে।`,
      failedRemove: provider => `${provider} সরানো সম্ভব হয়নি`
    },
    sessions: {
      loading: 'আর্কাইভ করা সেশন লোড হচ্ছে…',
      archivedTitle: 'আর্কাইভ করা সেশন',
      emptyArchivedTitle: 'কিছু আর্কাইভ করা নেই',
      emptyArchivedDesc: 'এখানে লুকাতে একটি চ্যাট আর্কাইভ করুন।',
      unarchive: 'আর্কাইভ থেকে সরান',
      deletePermanently: 'স্থায়ীভাবে মুছুন',
      restored: 'পুনরুদ্ধার করা হয়েছে',
      autoArchiveTitle: 'অসক্রিয় চ্যাট স্বয়ংক্রিয়-আর্কাইভ করুন',
      autoArchiveDesc:
        'কিছু সময় ধরে যেসব চ্যাটে আপনি হাত দেননি সেগুলো স্বয়ংক্রিয়ভাবে আর্কাইভ করুন। পিন করা চ্যাট কখনো আর্কাইভ হয় না, এবং কিছুই মুছে যায় না — আর্কাইভ করা চ্যাট শুধু এখানে চলে আসে।',
      autoArchiveDaysLabel: 'এই সময় পরে আর্কাইভ করুন',
      autoArchiveDaysUnit: 'দিন নিষ্ক্রিয়তা',
      autoArchiveFailed: 'অটো-আর্কাইভ আপডেট করা যায়নি',
      defaultDirTitle: 'ডিফল্ট প্রজেক্ট ডিরেক্টরি',
      defaultDirDesc:
        'নতুন সেশন এই ফোল্ডারে শুরু হয়, যদি না আপনি অন্য একটি বেছে নেন। হোম ডিরেক্টরি ব্যবহার করতে এটি অনির্ধারিত রাখুন।',
      change: 'পরিবর্তন',
      choose: 'বেছে নিন',
      clear: 'সাফ করুন',
      notSet: 'সেট করা হয়নি',
      failedLoad: 'আর্কাইভ করা সেশন লোড করা যায়নি',
      unarchiveFailed: 'আনআর্কাইভ ব্যর্থ হয়েছে',
      deleteFailed: 'মুছে ফেলা ব্যর্থ হয়েছে',
      updateDirFailed: 'ডিফল্ট ডিরেক্টরি আপডেট করা যায়নি',
      clearDirFailed: 'ডিফল্ট ডিরেক্টরি সাফ করা যায়নি',
      archivedIntro:
        'আর্কাইভ করা চ্যাটগুলো সাইডবার থেকে লুকানো থাকে কিন্তু তাদের সব বার্তা সংরক্ষিত থাকে। সাইডবারে একটি চ্যাট Ctrl/⌘-click করলে সেটি আর্কাইভ হয়ে যায়।',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" স্থায়ীভাবে মুছে ফেলুন? এটি আর ফিরিয়ে আনা যাবে না।`,
      defaultDirUpdated: 'ডিফল্ট প্রজেক্ট ডিরেক্টরি আপডেট হয়েছে — কার্যকর হতে একটি নতুন চ্যাট শুরু করুন (Ctrl/⌘+N)',
      defaultsTo: label => `ডিফল্ট হিসেবে ${label}।`
    },
    toolsets: {
      loadingConfig: 'কনফিগারেশন লোড হচ্ছে',
      savedTitle: 'ক্রেডেনশিয়াল সংরক্ষিত হয়েছে',
      removedTitle: 'ক্রেডেনশিয়াল সরানো হয়েছে',
      set: 'সেট',
      notSet: 'সেট করা হয়নি',
      selectedTitle: 'প্রোভাইডার নির্বাচিত',
      failedLoad: 'টুল কনফিগারেশন লোড করতে ব্যর্থ হয়েছে',
      noProviderOptions: 'এই টুলসেটে কোনো প্রোভাইডার অপশন নেই — এটি সক্রিয় করুন এবং আপনার বর্তমান সেটআপেই কাজ করবে।',
      noProviders: 'এই টুলসেটের জন্য এখন কোনো প্রোভাইডার উপলব্ধ নেই।',
      ready: 'প্রস্তুত',
      needsSignIn: 'সাইন-ইন প্রয়োজন',
      needsSetup: 'সেটআপ প্রয়োজন',
      openamerIncluded: 'একটি OpenAmer সাবস্ক্রিপশনে অন্তর্ভুক্ত — সক্রিয় করতে OpenAmer Portal-এ সাইন ইন করুন।',
      openamerAuthNeededTitle: 'OpenAmer Portal-এ সাইন ইন করুন',
      openamerAuthSignIn: 'সাইন ইন',
      openamerAuthDoneTitle: 'OpenAmer Portal সংযুক্ত',
      openamerAuthDoneMessage: 'আপনার সাবস্ক্রিপশন ব্যাকএন্ড এখন সক্রিয়।',
      openamerAuthFailed: 'OpenAmer Portal সাইন-ইন সম্পূর্ণ হয়নি',
      noApiKeyRequired: 'API কী প্রয়োজন নেই।',
      postSetupInstalledHint: 'ইনস্টল করা হয়েছে। কিছু নষ্ট হলেই কেবল সেটআপ আবার চালান।',
      postSetupRun: 'সেটআপ চালান',
      postSetupRerun: 'সেটআপ আবার চালান',
      postSetupInstalled: 'ইনস্টল করা হয়েছে',
      postSetupRunning: 'ইনস্টল করা হচ্ছে…',
      postSetupStarting: 'শুরু হচ্ছে…',
      postSetupCompleteTitle: 'সেটআপ সম্পূর্ণ',
      postSetupErrorTitle: 'সেটআপ ত্রুটি নিয়ে শেষ হয়েছে',
      webCapabilityUnset: 'সেট করা হয়নি',
      webUseForSearch: 'অনুসন্ধানের জন্য ব্যবহার করুন',
      webUseForExtract: 'এক্সট্র্যাক্টের জন্য ব্যবহার করুন',
      webUsedForSearch: 'সার্চ ব্যাকএন্ড',
      webUsedForExtract: 'এক্সট্র্যাক্ট ব্যাকএন্ড',
      loadingModels: 'মডেল ক্যাটালগ লোড হচ্ছে...',
      modelSectionTitle: 'মডেল',
      modelInUse: 'ব্যবহৃত হচ্ছে',
      modelDefault: 'ডিফল্ট',
      modelInactiveHint: 'এর মডেল পরিবর্তন করতে প্রথমে এই ব্যাকএন্ড নির্বাচন করুন।',
      modelSelectedTitle: 'মডেল নির্বাচিত',
      terminalBackend: {
        sectionTitle: 'এক্সিকিউশন ব্যাকএন্ড',
        loading: 'এক্সিকিউশন ব্যাকএন্ড যাচাই করা হচ্ছে…',
        failedLoad: 'টার্মিনাল ব্যাকএন্ড লোড করা যায়নি',
        ready: 'প্রস্তুত',
        needsSetup: 'সেটআপ প্রয়োজন',
        unavailable: 'অনুপলব্ধ',
        inUse: 'ব্যবহৃত হচ্ছে',
        selectedTitle: 'ব্যাকএন্ড নির্বাচিত',
        needsSetupHint:
          'আপনি এখন এই ব্যাকএন্ড নির্বাচন করতে পারেন — সেটআপ সম্পূর্ণ না হওয়া পর্যন্ত কমান্ড ব্যর্থ হবে।',
        selectedMessage: backend => `টার্মিনাল কমান্ডগুলো এখন ${backend} এর মাধ্যমে চলে। নতুন সেশনগুলোর জন্য প্রযোজ্য।`,
        failedSelect: backend => `${backend} নির্বাচন করতে ব্যর্থ`
      },
      savedMessage: key => `${key} আপডেট করা হয়েছে।`,
      removedMessage: key => `${key} সরানো হয়েছে।`,
      failedSave: key => `${key} সংরক্ষণ করতে ব্যর্থ হয়েছে`,
      failedRemove: key => `${key} সরাতে ব্যর্থ হয়েছে`,
      failedReveal: key => `${key} প্রকাশ করতে ব্যর্থ হয়েছে`,
      removeConfirm: key => `.env থেকে ${key} সরিয়ে ফেলুন?`,
      selectedMessage: provider => `${provider} এখন সক্রিয়।`,
      failedSelect: provider => `${provider} নির্বাচন করতে ব্যর্থ হয়েছে`,
      openamerAuthNeededMessage: provider =>
        `${provider} সংরক্ষিত হলেও, OpenAmer Portal-এ সাইন ইন না করলে সক্রিয় হবে না।`,
      postSetupHint: step =>
        `এই ব্যাকএন্ডের জন্য একবার ইনস্টল করা প্রয়োজন (${step})। এটি এই মেশিনে চলে — কয়েক মিনিট সময় নিতে পারে।`,
      postSetupCompleteMessage: step => `${step} ইনস্টল হয়েছে।`,
      postSetupErrorMessage: step => `${step} লগ চেক করুন।`,
      postSetupFailed: step => `${step} সেটআপ রান করতে ব্যর্থ হয়েছে`,
      webSearchActive: backend => `অনুসন্ধান: ${backend}`,
      webExtractActive: backend => `এক্সট্রাক্ট: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} এখন ওয়েব ${capability} হ্যান্ডেল করে।`,
      failedSelectCapability: provider => `${provider} সেট করতে ব্যর্থ`,
      modelCount: count => `${count} মডেল${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} নতুন সেশনগুলোর জন্য প্রযোজ্য।`,
      failedSelectModel: model => `${model} নির্বাচন করতে ব্যর্থ`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'কাস্টম এন্ডপয়েন্ট',
      delete: 'এন্ডপয়েন্ট মুছুন',
      emptyTitle: 'কোনো কাস্টম এন্ডপয়েন্ট নেই',
      emptyDesc: 'নিচে একটি OpenAI-সামঞ্জস্যপূর্ণ এন্ডপয়েন্ট যোগ করুন।',
      providerId: 'প্রোভাইডার ID',
      endpointUrl: 'এন্ডপয়েন্ট URL',
      defaultModel: 'ডিফল্ট মডেল',
      apiKey: 'API কী',
      useForNewChats: 'নতুন চ্যাটে ব্যবহার করুন',
      discover: 'মডেল খুঁজে দেখুন',
      newEndpoint: 'নতুন এন্ডপয়েন্ট'
    },
    computerUse: {
      checking: 'Computer Use স্ট্যাটাস পরীক্ষা করা হচ্ছে…',
      installHint: 'এই মেশিন চালাতে নিচে cua-driver ব্যাকএন্ড ইনস্টল করুন।',
      screenRecording: 'স্ক্রিন রেকর্ডিং',
      driverHealth: 'ড্রাইভার স্থিতি',
      ready: 'Computer Use প্রস্তুত। এজেন্টকে একটি অ্যাপ ক্যাপচার করতে এবং ক্লিক করতে বলুন।'
    },
    uninstall: {
      dangerZone: 'বিপজ্জনক এলাকা',
      confirm: 'আনইনস্টল নিশ্চিত করুন',
      action: 'OpenAmer আনইনস্টল করুন',
      guiTitle: 'শুধু Chat GUI আনইনস্টল করুন',
      guiDesc: 'এই ডেস্কটপ অ্যাপ সরান। OpenAmer এজেন্ট, আপনার কনফিগ এবং চ্যাট সব থেকেই থাকবে।',
      guiConsequence: 'ডেস্কটপ Chat GUI (এই অ্যাপ এবং এর ডেটা)',
      liteTitle: 'GUI + এজেন্ট আনইনস্টল করুন, আমার ডেটা রাখুন',
      liteDesc: 'অ্যাপ এবং OpenAmer এজেন্ট সরান, তবে ভবিষ্যতে পুনরায় ইনস্টলের জন্য কনফিগ, চ্যাট এবং সিক্রেট রাখুন।',
      liteConsequence: 'Chat GUI এবং OpenAmer এজেন্ট (কনফিগ, চ্যাট এবং সিক্রেট রাখা হয়)',
      fullTitle: 'সবকিছু আনইনস্টল করুন',
      fullDesc: 'অ্যাপ, এজেন্ট এবং সব ব্যবহারকারী ডেটা সরান - কনফিগ, চ্যাট, নির্ধারিত কাজ, সিক্রেট, লগ।',
      fullConsequence: 'সবকিছু - Chat GUI, OpenAmer এজেন্ট, এবং আপনার সব কনফিগ, চ্যাট, সিক্রেট এবং লগ'
    },
    billingUi: {
      threshold: 'সীমা',
      thresholdAria: 'স্বয়ংক্রিয় রিফিল সীমা',
      reloadTo: 'রিলোডের পরিমাণ',
      reloadToAria: 'স্বয়ংক্রিয় রিফিলের রিলোড পরিমাণ',
      turnOffQuestion: 'স্বয়ংক্রিয় রিফিল বন্ধ করবেন?',
      turnOff: 'বন্ধ করুন',
      disable: 'নিষ্ক্রিয় করুন',
      openVerification: 'যাচাইকরণ পৃষ্ঠা খুলুন',
      dismiss: 'খারিজ করুন',
      waiting: 'যাচাইকরণ লিংকের জন্য অপেক্ষা করা হচ্ছে…',
      verifyToContinue: 'চালিয়ে যেতে যাচাই করুন',
      openPortal: 'পোর্টাল খুলুন',
      currentPlan: 'বর্তমান প্ল্যান',
      scheduled: 'নির্ধারিত',
      downgrade: 'ডাউনগ্রেড',
      backToBilling: 'বিলিংয়ে ফিরুন',
      plans: 'প্ল্যান',
      noPlans: 'এই মুহূর্তে পরিবর্তনের জন্য কোনো প্ল্যান উপলব্ধ নেই।',
      tryAgain: 'আবার চেষ্টা করুন'
    },
    memoryProvider: {
      loadFailed: error => `মেমরি প্রোভাইডার সেটিংস লোড করা যায়নি: ${error}`,
      retry: 'আবার চেষ্টা করুন',
      loading: 'মেমরি প্রোভাইডার সেটিংস লোড হচ্ছে...',
      settingsTitle: label => `${label} সেটিংস`,
      pillSet: label => `${label} সেট করা আছে`,
      pillUnset: label => `${label} সেট করা নেই`,
      fullConfig: 'সম্পূর্ণ কনফিগ…'
    }
  },
  skills: {
    tabSkills: 'দক্ষতা',
    tabToolsets: 'সরঞ্জাম',
    tabHub: 'হাব ব্রাউজ করুন',
    all: 'সব',
    searchSkills: 'দক্ষতা খুঁজুন...',
    searchToolsets: 'সরঞ্জাম খুঁজুন...',
    refresh: 'দক্ষতা রিফ্রেশ করুন',
    refreshing: 'দক্ষতা রিফ্রেশ হচ্ছে',
    loading: 'সামর্থ্য লোড হচ্ছে...',
    noSkillsTitle: 'কোনো দক্ষতা পাওয়া যায়নি',
    noSkillsDesc: 'আরও বিস্তৃত অনুসন্ধান বা ভিন্ন বিভাগ চেষ্টা করুন।',
    noToolsetsTitle: 'কোনো টুলসেট পাওয়া যায়নি',
    noToolsetsDesc: 'আরও বিস্তৃত অনুসন্ধান কোয়েরি চেষ্টা করুন।',
    noDescription: 'কোনো বিবরণ নেই।',
    configured: 'কনফিগার করা হয়েছে',
    needsKeys: 'কী প্রয়োজন',
    visionModelHint:
      'ভিশন আপনার সহায়ক মডেল কনফিগারেশন ব্যবহার করে — ছবি-সক্ষম মডেল সেখানেই বেছে নেওয়া হয়, এখানে প্রতি-প্রোভাইডারে নয়।',
    visionModelLink: 'সেটিংস → মডেল-এ ভিশন মডেল বেছে নিন',
    skillsLoadFailed: 'দক্ষতা লোড করতে ব্যর্থ হয়েছে',
    toolsetsRefreshFailed: 'টুলসেট রিফ্রেশ ব্যর্থ',
    skillEnabled: 'স্কিল সক্রিয়',
    skillDisabled: 'স্কিল নিষ্ক্রিয়',
    toolsetEnabled: 'টুলসেট সক্রিয়',
    toolsetDisabled: 'টুলসেট নিষ্ক্রিয়',
    sortMostUsed: 'সর্বাধিক ব্যবহৃত',
    sortMostUsedDesc: '↓ সর্বাধিক ব্যবহৃত',
    sortLeastUsedAsc: '↑ সর্বনিম্ন ব্যবহৃত',
    enableAll: 'সব সক্রিয় করুন',
    disableAll: 'সব নিষ্ক্রিয় করুন',
    disableUnused: 'অব্যবহৃত নিষ্ক্রিয় করুন',
    bulkNoChange: 'পরিবর্তনের কিছু নেই।',
    provenance: {
      agent: 'শেখা হয়েছে',
      bundled: 'অন্তর্নির্মিত',
      hub: 'হাব'
    },
    changesApplyNewSessions: 'পরিবর্তনগুলি নতুন সেশনে প্রযোজ্য হবে।',
    skillUpdated: 'স্কিল আপডেট হয়েছে',
    edit: 'সম্পাদনা',
    archive: 'আর্কাইভ',
    skillArchivedTitle: 'স্কিল আর্কাইভ করা হয়েছে',
    skillArchivedMessage: 'openamer curator restore দিয়ে পুনরুদ্ধারযোগ্য।',
    hub: {
      searchPlaceholder: 'স্কিল হাব অনুসন্ধান করুন',
      search: 'অনুসন্ধান',
      searching: 'অনুসন্ধান করা হচ্ছে...',
      connectingHubs: 'স্কিল হাবে সংযোগ করা হচ্ছে...',
      connectedHubs: 'সংযুক্ত হাব:',
      featured: 'নির্বাচিত স্কিল',
      landingHint: 'অফিসিয়াল ইনডেক্স, GitHub এবং কমিউনিটি উৎস থেকে ইনস্টলযোগ্য স্কিল ব্রাউজ করতে হাব অনুসন্ধান করুন।',
      noResults: 'হাবে কোনো মিলে যাওয়া স্কিল পাওয়া যায়নি।',
      installed: 'ইনস্টল করা হয়েছে',
      install: 'ইনস্টল করুন',
      installing: 'ইনস্টল করা হচ্ছে...',
      uninstall: 'আনইনস্টল করুন',
      uninstalling: 'আনইনস্টল করা হচ্ছে...',
      updateAll: 'ইনস্টল করা আপডেট করুন',
      updating: 'আপডেট করা হচ্ছে...',
      preview: 'প্রিভিউ',
      scan: 'স্ক্যান',
      scanning: 'স্ক্যান করা হচ্ছে...',
      close: 'বন্ধ করুন',
      files: 'ফাইল',
      noReadme: 'এই স্কিলে কোনো SKILL.md প্রিভিউ নেই।',
      trust: {
        builtin: 'বিল্ট-ইন',
        trusted: 'বিশ্বস্ত',
        community: 'কমিউনিটি'
      },
      verdictSafe: 'নিরাপদ',
      verdictCaution: 'সতর্কতা',
      verdictDangerous: 'বিপজ্জনক',
      policyAllow: 'ইনস্টল অনুমোদিত',
      policyAsk: 'ইনস্টল করার আগে পর্যালোচনা করুন',
      policyBlock: 'নীতির কারণে ইনস্টল ব্লক করা হয়েছে',
      noFindings: 'কোনো নিরাপত্তা ত্রুটি নেই।',
      updateStarted: 'ইনস্টল করা স্কিল আপডেট করা হচ্ছে...',
      actionFailed: 'স্কিল অ্যাকশন ব্যর্থ হয়েছে',
      actionLog: 'অ্যাকশন লগ',
      loadFailed: 'স্কিল হাব লোড করতে ব্যর্থ হয়েছে',
      previewFailed: 'স্কিল প্রিভিউ ব্যর্থ হয়েছে',
      scanFailed: 'নিরাপত্তা স্ক্যান ব্যর্থ হয়েছে',
      searchFailed: 'হাব অনুসন্ধান ব্যর্থ হয়েছে',
      resultCount: (count, ms) => `${count} ফলাফল${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `টাইম আউট: ${sources}`,
      findings: count => `${count} খুঁজছে${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ইনস্টল হচ্ছে...`,
      uninstallStarted: name => `${name} আনইনস্টল হচ্ছে...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} টুলসেট সক্রিয়`,
    configureToolset: label => `${label} কনফিগার করুন`,
    toggleToolset: label => `${label} টুলসেট টগল করুন`,
    appliesToNewSessions: name => `${name} নতুন সেশনগুলোর জন্য প্রযোজ্য।`,
    failedToUpdate: name => `${name} আপডেট করতে ব্যর্থ`,
    sortAlpha: 'এ–য',
    bulkUpdated: count => `নতুন সেশনগুলোর জন্য ${count} ${count === 1 ? 'item' : 'items'} আপডেট হয়েছে।`,
    usageCount: count => `ব্যবহৃত ${count}×`,
    emptyNoneFound: noun => `কোন ${noun} পাওয়া যায়নি`,
    emptyNothingMatches: query => `“${query}”-এর সাথে কিছুই মিলে নাই।`,
    emptyNoneAvailable: noun => `এখনো কোন ${noun} উপলব্ধ নেই।`,
    tabPlugins: 'প্লাগইন',
    searchPlugins: 'প্লাগইন অনুসন্ধান করুন...',
    pluginsCount: n => `${n} প্লাগইন`,
    pluginsEmptyTitle: 'কোনো প্লাগইন পাওয়া যায়নি',
    pluginsEmptyDesc:
      'উপরের গিট রিপোজিটরি থেকে একটি ইনস্টল করুন — এজেন্ট প্লাগইন সক্রিয় না হওয়া পর্যন্ত নিষ্ক্রিয় থাকে।',
    pluginsNoMatch: 'এই অনুসন্ধানের সাথে কোনো প্লাগইন মেলে না',
    pluginsLoadFailed: 'প্লাগইন লোড করা যায়নি',
    pluginsInstall: 'ইনস্টল করুন',
    pluginsInstallOk: name => `প্লাগইন "${name}" ইনস্টল করা হয়েছে`,
    pluginsInstallFailed: 'ইনস্টল ব্যর্থ হয়েছে',
    pluginsInstallPlaceholder: 'owner/repo অথবা https://github.com/owner/repo',
    pluginsRescan: 'পুনরায় স্ক্যান করুন',
    pluginsRescanFailed: 'পুনরায় স্ক্যান ব্যর্থ হয়েছে',
    pluginsStatusDisabled: 'নিষ্ক্রিয়',
    pluginsStatusEnabled: 'সক্রিয়',
    pluginsSearchFailed: 'GitHub অনুসন্ধান ব্যর্থ হয়েছে',
    pluginsDiscoverAction: query => `GitHub-এ "${query}" অনুসন্ধান করুন`,
    pluginsDiscoverResults: (n, query) => `${n}টি রেপোজিটরি openamer-plugin ট্যাগযুক্ত "${query}"-এর জন্য`,
    pluginsDiscoverEmpty: query =>
      `GitHub-এ "${query}" এর জন্য কিছুই নেই — অনুসন্ধান শুধুমাত্র openamer-plugin টপিক বহনকারী রিপোজিটরি খুঁজে পায়, এবং অপ্রমাণিত GitHub অনুসন্ধান রেট সীমাবদ্ধ। এর পরিবর্তে উপরে একটি সঠিক owner/repo ইনস্টল করুন।`,
    pluginsStatusInactive: 'অক্রিয়',
    pluginsToggleFailed: 'প্লাগইনের অবস্থা পরিবর্তন করা যায়নি'
  },
  starmap: {
    title: 'মেমরি গ্রাফ',
    close: 'মেমরি গ্রাফ বন্ধ করুন',
    refresh: 'রিফ্রেশ',
    memory: 'মেমরি',
    filterAll: 'সব',
    filterUsed: 'ব্যবহৃত',
    filterLearned: 'শেখা',
    viewGraph: 'গ্রাফ',
    loadFailed: 'মেমরি গ্রাফ লোড করা যায়নি',
    loading: 'লোড হচ্ছে…',
    emptyTitle: 'এখনও কিছু শেখা হয়নি',
    emptyDesc: 'OpenAmer যখন আপনার কাজের জন্য দক্ষতা ও মেমরি তৈরি করে, সেগুলো এখানে দেখা যায়।',
    share: 'ম্যাপ শেয়ার করুন',
    shareHint:
      'এই ম্যাপ শেয়ার করতে কোড কপি করুন, বা লোড করতে একটি পেস্ট করুন। এতে শুধু লেআউট থাকে, আপনার মেমরি বা দক্ষতার লেখা নয়।',
    shareTitle: 'ম্যাপ ইমপোর্ট / এক্সপোর্ট',
    sharePlaceholder: 'একটি ম্যাপ কোড পেস্ট করুন…',
    copy: 'ম্যাপ কোড কপি করুন',
    copied: 'কপি হয়েছে!',
    importMap: 'একটি ম্যাপ ইমপোর্ট করুন',
    importBtn: 'লোড',
    importEmpty: 'একটি ম্যাপ কোড পেস্ট করে লোড করুন।',
    importedBadge: 'ইমপোর্ট করা ম্যাপ',
    resetToMine: 'আমার ম্যাপে ফিরে যান',
    subtitle: (nodes, clusters) => `${nodes} দক্ষতা ${clusters} ক্যাটাগরিতে`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} সহ একটি ম্যাপ লোড হয়েছে।`
  },
  agents: {
    close: 'এজেন্ট বন্ধ করুন',
    title: 'স্পন ট্রি',
    subtitle: 'বর্তমান টার্নের লাইভ সাবএজেন্ট কার্যকলাপ।',
    emptyTitle: 'কোনো লাইভ সাবএজেন্ট নেই',
    emptyDesc: 'টার্ন কাজ ডেলিগেট করলে চাইল্ড এজেন্টরা এখানে অগ্রগতি স্ট্রিম করে।',
    running: 'চলছে',
    failed: 'ব্যর্থ',
    done: 'সম্পন্ন',
    streaming: 'স্ট্রিমিং',
    files: 'ফাইল',
    ageNow: 'এখন',
    moreFiles: count => `+${count} আরও ফাইল`,
    delegation: index => `ডেলিগেশন ${index}`,
    workers: count => `${count} ওয়ার্কার`,
    workersActive: count => `${count} সক্রিয়`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} সক্রিয়`,
    failedCount: count => `${count} ব্যর্থ`,
    toolsCount: count => `${count} টুল`,
    filesCount: count => `${count} ফাইল`,
    updatedAgo: age => `আপডেট করা হয়েছে ${age}`,
    ageSeconds: seconds => `${seconds}সেক আগে`,
    ageMinutes: minutes => `${minutes}মিন আগে`,
    ageHours: hours => `${hours}ঘন্টা আগে`,
    ageDays: days => `${days}দিন আগে`,
    durationSeconds: seconds => `${seconds}সেক`,
    durationMinutes: (minutes, seconds) => `${minutes}মিন ${seconds}সেক`,
    tokens: value => `${value} টোক`
  },
  commandCenter: {
    close: 'কমান্ড সেন্টার বন্ধ করুন',
    paletteTitle: 'কমান্ড প্যালেট',
    back: 'ফিরে যান',
    searchPlaceholder: 'সেশন, ভিউ এবং অ্যাকশন খুঁজুন',
    goTo: 'যান',
    goToSession: 'সেশনে যান',
    branches: 'শাখা',
    commands: 'কমান্ড',
    commandCenter: 'কমান্ড সেন্টার',
    appearance: 'চেহারা',
    settings: 'সেটিংস',
    changeTheme: 'থিম পরিবর্তন করুন',
    changeColorMode: 'রঙ মোড পরিবর্তন করুন…',
    pets: {
      title: 'পেট',
      placeholder: 'পেট খুঁজুন…',
      loading: 'petdex গ্যালারি লোড হচ্ছে…',
      error: 'petdex গ্যালারিতে পৌঁছানো যায়নি।',
      staleBackend: 'পেট ব্যবহার করতে OpenAmer পুনরায় চালু করুন — ব্যাকএন্ডটি এই ফিচারের চেয়ে পুরোনো।',
      empty: 'মিলছে এমন পেট নেই।',
      turnOff: 'বন্ধ করুন',
      turnOn: 'চালু করুন',
      installed: 'ইনস্টল করা হয়েছে',
      generatedTag: 'তৈরি করা হয়েছে',
      adoptFailed: 'সেই পেটটি অ্যাডপ্ট করা যায়নি।',
      toggleFailed: 'পেটটি টগল করা যায়নি।',
      noneAvailable: 'কোনো পেট নেই — ইনস্টল করতে নিচের একটি বেছে নিন।'
    },
    generatePet: {
      title: 'একটি পেট তৈরি করুন',
      placeholder: 'তৈরি করার জন্য একটি পেটের বর্ণনা দিন…',
      promptHint: 'একটি বর্ণনা লিখুন, তারপর চারটি লুকের খসড়া করতে Enter চাপুন।',
      readyHint: 'আপনার বর্ণনা থেকে চারটি লুকের খসড়া করতে Enter চাপুন।',
      generate: 'তৈরি করুন',
      generating: 'তৈরি হচ্ছে…',
      retry: 'আবার চেষ্টা করুন',
      hatch: 'হ্যাচ',
      spawning: 'স্পন হচ্ছে…',
      hatching: 'আপনার পেট হ্যাচ হচ্ছে…',
      hatchingSub: 'এটিকে জীবন্ত করে তোলা হচ্ছে…',
      hatched: 'এটি হ্যাচ হয়েছে!',
      hatchComposing: 'এটি জোড়া লাগানো হচ্ছে…',
      hatchSaving: 'প্রায় শেষ…',
      namePlaceholder: 'আপনার পেটের নাম দিন',
      staleBackend: 'পেট তৈরি করতে OpenAmer আপডেট করুন।',
      backgroundHint: 'আপনি এটি বন্ধ করতে পারেন — কাজ শেষ হলে OpenAmer আপনাকে জানাবে।',
      slowProviderHint: 'এটি কয়েক মিনিট সময় নিতে পারে',
      remix: 'রিমিক্স',
      remixConfirmTitle: 'এই লুকটি রিমিক্স করবেন?',
      remixConfirmBody:
        'এটি এটিকে শুরুর বিন্দু হিসেবে ব্যবহার করে নতুন ড্রাফটের একটি সেট তৈরি করে। এতে কয়েক মিনিট সময় লাগতে পারে।',
      genericError: 'জেনারেশন ব্যর্থ হয়েছে — আবার চেষ্টা করুন বা একটি সাজেশন বেছে নিন।',
      referenceImageTooLarge: 'রেফারেন্স ছবিটি খুব বড়। 16 MB-এর কম আকারের একটি ব্যবহার করুন।',
      referenceImageInvalid: 'ওই রেফারেন্স ছবিটি পড়া যায়নি। PNG, JPG, WebP, বা GIF চেষ্টা করুন।',
      adopt: 'গ্রহণ করুন',
      startOver: 'নতুন করে শুরু করুন',
      hatchRow: (_state, done, total) => `ফ্রেম ${done} আঁকা হচ্ছে ${total}-এর মধ্যে…`
    },
    installTheme: {
      title: 'থিম ইনস্টল করুন…',
      pageTitle: 'থিম ইনস্টল করুন',
      placeholder: 'VS Code Marketplace-এ খুঁজুন...',
      loading: 'Marketplace-এ খোঁজা হচ্ছে...',
      error: 'Marketplace-এ পৌঁছানো যায়নি।',
      empty: 'মিলে যাওয়া থিম নেই।',
      install: 'ইনস্টল করুন',
      installing: 'ইনস্টল করা হচ্ছে...',
      installed: 'ইনস্টল হয়েছে',
      installs: count => `${count} ইনস্টল`
    },
    settingsFields: 'সেটিংস ফিল্ড',
    mcpServers: 'MCP সার্ভার',
    archivedChats: 'আর্কাইভ করা চ্যাট',
    sections: {
      maintenance: 'রক্ষণাবেক্ষণ',
      sessions: 'সেশন',
      system: 'সিস্টেম',
      usage: 'ব্যবহার'
    },
    sectionDescriptions: {
      maintenance: 'ডায়াগনস্টিকস, ব্যাকআপ, কিউরেটর, এবং মেমরি ডেটা',
      sessions: 'সেশন খুঁজুন ও পরিচালনা করুন',
      system: 'স্ট্যাটাস, লগ, এবং সিস্টেম অ্যাকশন',
      usage: 'সময়ের সাথে টোকেন, খরচ, এবং দক্ষতা কার্যকলাপ'
    },
    nav: {
      newChat: {
        title: 'নতুন সেশন',
        detail: 'নতুন সেশন শুরু করুন'
      },
      settings: {
        title: 'সেটিংস',
        detail: 'OpenAmer ডেস্কটপ কনফিগার করুন'
      },
      skills: {
        title: 'সক্ষমতা',
        detail: 'দক্ষতা, টুল, এবং MCP সার্ভার'
      },
      messaging: {
        title: 'মেসেজিং',
        detail: 'Telegram, Slack, Discord, এবং আরও সেট আপ করুন'
      },
      artifacts: {
        title: 'আর্টিফ্যাক্ট',
        detail: 'জেনারেট করা আউটপুট ব্রাউজ করুন'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'সেশন প্যানেল',
        detail: 'সেশন খুঁজুন, পিন করুন, এবং পরিচালনা করুন'
      },
      system: {
        title: 'সিস্টেম প্যানেল',
        detail: 'গেটওয়ে স্ট্যাটাস, লগ, রিস্টার্ট/আপডেট'
      },
      usage: {
        title: 'ব্যবহার প্যানেল',
        detail: 'টোকেন, খরচ ও স্কিল কার্যকলাপ'
      }
    },
    providerNavigate: 'নেভিগেট',
    providerSessions: 'সেশন',
    refresh: 'রিফ্রেশ',
    refreshing: 'রিফ্রেশ হচ্ছে...',
    noResults: 'কোনো মিল ফলাফল পাওয়া যায়নি।',
    pinSession: 'সেশন পিন করুন',
    unpinSession: 'সেশন আনপিন করুন',
    exportSession: 'সেশন এক্সপোর্ট করুন',
    deleteSession: 'সেশন মুছুন',
    noSessions: 'এখনও কোনো সেশন নেই।',
    gatewayRunning: 'মেসেজিং গেটওয়ে চলছে',
    gatewayStopped: 'মেসেজিং গেটওয়ে বন্ধ',
    restartGateway: 'গেটওয়ে পুনরায় চালু করুন',
    gatewayRestartFailed: 'গেটওয়ে পুনরায় চালু করা ব্যর্থ হয়েছে।',
    updateOpenAmer: 'OpenAmer আপডেট করুন',
    actionRunning: 'চলছে',
    actionDone: 'সম্পন্ন',
    actionFailed: 'ব্যর্থ',
    actionStartedWaiting: 'কাজ শুরু হয়েছে, স্ট্যাটাসের জন্য অপেক্ষা করছে...',
    loadingStatus: 'স্ট্যাটাস লোড হচ্ছে...',
    recentLogs: 'সাম্প্রতিক লগ',
    noLogs: 'এখনো কোনো লগ লোড হয়নি।',
    statSessions: 'সেশন',
    statApiCalls: 'API কল',
    statTokens: 'টোকেন ইন/আউট',
    statCost: 'আনুমানিক খরচ',
    loadingUsage: 'ব্যবহার লোড হচ্ছে...',
    retry: 'আবার চেষ্টা করুন',
    dailyTokens: 'দৈনিক টোকেন',
    input: 'ইনপুট',
    output: 'আউটপুট',
    noDailyActivity: 'কোনো দৈনিক কার্যকলাপ নেই।',
    topModels: 'শীর্ষ মডেল',
    noModelUsage: 'এখনো কোনো মডেল ব্যবহার হয়নি।',
    topSkills: 'শীর্ষ দক্ষতা',
    noSkillActivity: 'এখনো কোনো দক্ষতা কার্যকলাপ নেই।',
    logFile: 'লগ ফাইল',
    logLevel: 'স্তর',
    logSearchPlaceholder: 'লগ লাইন ফিল্টার করুন...',
    maintenance: {
      runOps: 'ডায়াগনস্টিকস',
      doctor: 'ডক্টর চালান',
      doctorDesc: 'ইনস্টল, কনফিগ ও প্রোভাইডার স্বাস্থ্য-পরীক্ষা করুন',
      securityAudit: 'নিরাপত্তা অডিট',
      securityAuditDesc: 'ঝুঁকিপূর্ণ সেটিংসের জন্য কনফিগ ও স্কিল স্ক্যান করুন',
      backup: 'ব্যাকআপ তৈরি করুন',
      backupDesc: 'কনফিগ, মেমরি, স্কিল ও সেশন জিপ করুন',
      debugShare: 'ডিবাগ শেয়ার',
      debugShareDesc: 'রিড্যাক্টেড রিপোর্ট + লগ আপলোড করুন, শেয়ারযোগ্য লিঙ্ক পান (৬ ঘণ্টায় স্বয়ংক্রিয় ডিলিট)',
      debugShareRunning: 'ডিবাগ রিপোর্ট আপলোড হচ্ছে...',
      debugShareLinks: 'শেয়ার লিঙ্ক',
      debugShareFailed: 'ডিবাগ শেয়ার ব্যর্থ হয়েছে',
      copyLink: 'লিঙ্ক কপি করুন',
      linkCopied: 'লিঙ্ক কপি হয়েছে',
      curator: 'স্কিল কিউরেটর',
      curatorDesc: 'পুরোনো এজেন্ট-তৈরি স্কিল আর্কাইভ করে এমন ব্যাকগ্রাউন্ড পর্যালোচনা',
      curatorPaused: 'বিরত',
      curatorActive: 'সক্রিয়',
      curatorDisabled: 'নিষ্ক্রিয়',
      curatorNeverRan: 'কখনও চালানো হয়নি',
      pause: 'বিরতি',
      resume: 'চালিয়ে যান',
      runNow: 'এখন চালান',
      memoryData: 'মেমরি ডেটা',
      memoryDataDesc: 'প্রতিটি সেশনে অন্তর্ভুক্ত বিল্ট-ইন মেমরি ফাইল',
      builtinMemory: 'বিল্ট-ইন',
      memoryFile: 'এজেন্ট মেমরি (MEMORY.md)',
      userFile: 'ব্যবহারকারী প্রোফাইল (USER.md)',
      empty: 'খালি',
      resetMemory: 'মেমরি রিসেট',
      resetUser: 'প্রোফাইল রিসেট',
      resetAll: 'উভয়ই রিসেট',
      resetFailed: 'মেমরি রিসেট ব্যর্থ হয়েছে',
      running: 'চলছে...',
      viewLog: 'অ্যাকশন লগ',
      curatorLastRun: when => `শেষ রান ${when}`,
      memoryProvider: name => `সক্রিয় প্রদানকারী: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} মুছবেন? এটি পূর্বাবস্থায় ফেরানো যাবে না।`,
      resetDone: files => `${files} মুছে ফেলা হয়েছে।`,
      actionStarted: name => `${name} শুরু হয়েছে — লগ ফলো করা হচ্ছে...`,
      actionFailed: name => `${name} শুরু করতে ব্যর্থ`
    },
    startInBranch: branch => `নতুন কথোপকথন ${branch}-এ`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · সক্রিয় সেশন ${count}`,
    days: count => `${count}দিন`,
    actualCost: cost => `বাস্তব ${cost}`,
    noUsage: period => `গত ${period} দিনে কোনো ব্যবহার নেই।`,
    actions: count => `${count} অ্যাকশন`
  },
  messaging: {
    search: 'মেসেজিং খুঁজুন...',
    loading: 'মেসেজিং প্ল্যাটফর্ম লোড হচ্ছে...',
    loadFailed: 'মেসেজিং প্ল্যাটফর্ম লোড করতে ব্যর্থ হয়েছে',
    states: {
      connected: 'সংযুক্ত',
      connecting: 'সংযোগ করা হচ্ছে',
      disabled: 'নিষ্ক্রিয়',
      fatal: 'ত্রুটি',
      gateway_stopped: 'মেসেজিং গেটওয়ে বন্ধ',
      not_configured: 'সেটআপ প্রয়োজন',
      pending_restart: 'পুনরায় চালু প্রয়োজন',
      retrying: 'পুনরায় চেষ্টা করা হচ্ছে',
      startup_failed: 'শুরু করা ব্যর্থ হয়েছে'
    },
    unknown: 'অজানা',
    hintPendingRestart: 'এই পরিবর্তন প্রয়োগ করতে স্ট্যাটাস বার থেকে গেটওয়ে পুনরায় চালু করুন।',
    hintGatewayStopped: 'সংযোগ করতে স্ট্যাটাস বার থেকে গেটওয়ে শুরু করুন।',
    credentialsSet: 'শংসাপত্র সেট করা হয়েছে',
    needsSetup: 'সেটআপ প্রয়োজন',
    gatewayStopped: 'মেসেজিং গেটওয়ে বন্ধ',
    getCredentials: 'আপনার শংসাপত্র পান',
    openSetupGuide: 'সেটআপ গাইড খুলুন',
    required: 'প্রয়োজনীয়',
    recommended: 'সুপারিশকৃত',
    noTokenNeeded:
      'এই প্ল্যাটফর্মে এখানে টোকেনের প্রয়োজন নেই। উপরের সেটআপ গাইড ব্যবহার করুন, তারপর নিচে এটি সক্রিয় করুন।',
    enabled: 'সক্রিয়',
    disabled: 'নিষ্ক্রিয়',
    unsavedChanges: 'অসংরক্ষিত পরিবর্তন',
    saving: 'সংরক্ষণ করা হচ্ছে...',
    saveChanges: 'পরিবর্তন সংরক্ষণ করুন',
    saved: 'সংরক্ষিত',
    replaceValue: 'বর্তমান মান প্রতিস্থাপন করুন',
    openDocs: 'ডকুমেন্টেশন খুলুন',
    restartToApply: 'এই পরিবর্তনটি গেটওয়ে পুনরায় চালু করার পরে কার্যকর হবে।',
    restartToReconnect: 'নতুন ক্রেডেনশিয়াল গেটওয়ে পুনরায় চালু করার পরে কার্যকর হবে।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'বট টোকেন',
        help: '@BotFather দিয়ে একটি বট তৈরি করুন, তারপর এটি যে টোকেন দেয় তা পেস্ট করুন।',
        placeholder: 'Telegram বট টোকেন পেস্ট করুন'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'অনুমোদিত Telegram ব্যবহারকারী ID',
        help: 'সুপারিশকৃত। @userinfobot থেকে কমা-বিভক্ত সংখ্যাসূচক ID। এটি ছাড়া, যে কেউ আপনার বটে DM করতে পারবে।'
      },
      TELEGRAM_PROXY: {
        label: 'প্রক্সি URL',
        help: 'শুধুমাত্র সেই নেটওয়ার্কে প্রয়োজন যেখানে Telegram ব্লক করা আছে।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'বট টোকেন',
        help: 'Discord Developer Portal-এ একটি অ্যাপ্লিকেশন তৈরি করুন, একটি বট যোগ করুন, তারপর এর টোকেন পেস্ট করুন।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'অনুমোদিত Discord ব্যবহারকারী ID',
        help: 'সুপারিশকৃত। কমা-বিভক্ত Discord ব্যবহারকারী ID।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'উত্তর স্টাইল',
        help: 'প্রথম, সব, বা বন্ধ।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'সব Discord ব্যবহারকারীকে অনুমতি দিন',
        help: 'শুধুমাত্র ডেভেলপমেন্ট। true হলে, যে কেউ allowlist ছাড়াই বটকে DM করতে পারবে।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'হোম চ্যানেল ID',
        help: 'চ্যানেল যেখানে বট সক্রিয় বার্তা পাঠায় (cron আউটপুট, রিমাইন্ডার)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'হোম চ্যানেলের নাম',
        help: 'লগ ও স্ট্যাটাস আউটপুটে হোম চ্যানেলের প্রদর্শিত নাম।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'সব iMessage ব্যবহারকারীকে অনুমতি দিন',
        help: 'true হলে, BlueBubbles allowlist বাদ দিন।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'সব Mattermost ব্যবহারকারীকে অনুমতি দিন'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'হোম চ্যানেল'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'সব QQ ব্যবহারকারীকে অনুমতি দিন'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ হোম চ্যানেল',
        help: 'cron ডেলিভারির জন্য ডিফল্ট চ্যানেল বা গ্রুপ।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ হোম চ্যানেলের নাম'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack বট টোকেন',
        help: 'Slack অ্যাপ ইনস্টল করার পরে OAuth & Permissions থেকে বট টোকেন ব্যবহার করুন।',
        placeholder: 'Slack বট টোকেন পেস্ট করুন'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack অ্যাপ টোকেন',
        help: 'Socket Mode-এর জন্য প্রয়োজনীয় অ্যাপ-লেভেল টোকেন ব্যবহার করুন।',
        placeholder: 'Slack অ্যাপ টোকেন পেস্ট করুন'
      },
      SLACK_ALLOWED_USERS: {
        label: 'অনুমোদিত Slack ব্যবহারকারী ID',
        help: 'সুপারিশকৃত। কমা দিয়ে পৃথক করা Slack ব্যবহারকারী ID।'
      },
      MATTERMOST_URL: {
        label: 'সার্ভার URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'বট টোকেন'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'অনুমোদিত ব্যবহারকারী ID',
        help: 'সুপারিশকৃত। কমা দিয়ে পৃথক করা Mattermost ব্যবহারকারী ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'হোমসার্ভার URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'অ্যাক্সেস টোকেন'
      },
      MATRIX_USER_ID: {
        label: 'বট ব্যবহারকারী ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'অনুমোদিত Matrix ব্যবহারকারী ID',
        help: 'সুপারিশকৃত। @user:server ফরম্যাটে কমা দিয়ে পৃথক করা ব্যবহারকারী ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ব্রিজ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'চলমান signal-cli REST ব্রিজের URL।'
      },
      SIGNAL_ACCOUNT: {
        label: 'ফোন নম্বর',
        help: 'আপনার signal-cli ব্রিজে নিবন্ধিত নম্বর।'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'অনুমোদিত Signal ব্যবহারকারী',
        help: 'প্রস্তাবিত। কমা-বিচ্ছেদিত Signal আইডেন্টিফায়ার।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ব্রিজ সক্রিয় করুন',
        help: 'নিচের টগল দ্বারা স্বয়ংক্রিয়ভাবে সেট হয়। প্রয়োজন না জানলে অপরিবর্তিত রাখুন।'
      },
      WHATSAPP_MODE: {
        label: 'ব্রিজ মোড'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'অনুমোদিত WhatsApp ব্যবহারকারী',
        help: 'প্রস্তাবিত। কমা-বিচ্ছেদিত ফোন নম্বর বা WhatsApp আইডি।'
      }
    },
    advanced: count => `উন্নত (${count})`,
    clearField: key => `${key} ক্লিয়ার করুন`,
    enableAria: name => `${name} সক্ষম করুন`,
    disableAria: name => `${name} নিষ্ক্রিয় করুন`,
    platformEnabled: name => `${name} সক্ষম`,
    platformDisabled: name => `${name} নিষ্ক্রিয়`,
    setupSaved: name => `${name} সেটআপ সংরক্ষিত`,
    keyCleared: key => `${key} ক্লিয়ার করা হয়েছে`,
    setupUpdated: name => `${name} সেটআপ আপডেট করা হয়েছে।`,
    failedUpdate: name => `${name} আপডেট করতে ব্যর্থ`,
    failedSave: name => `${name} সংরক্ষণ করতে ব্যর্থ`,
    failedClear: key => `${key} ক্লিয়ার করতে ব্যর্থ`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ওয়েবহুক খুঁজুন...',
    loading: 'ওয়েবহুক লোড হচ্ছে...',
    loadFailed: 'ওয়েবহুক লোড করতে ব্যর্থ হয়েছে',
    hint: 'রিসিভার চললে সাবস্ক্রিপশন পরিবর্তনগুলো হট-রিলোড হয়। নিষ্ক্রিয় সাবস্ক্রিপশন আগত ইভেন্ট প্রত্যাখ্যান করে।',
    empty: 'এখনও কোনো ওয়েবহুক সাবস্ক্রিপশন নেই।',
    disabledTitle: 'ওয়েবহুক রিসিভার নিষ্ক্রিয়',
    disabledBody:
      'ওয়েবহুকগুলো নিজস্ব গেটওয়ে প্ল্যাটফর্ম। আগত HTTP ইভেন্ট গ্রহণ করতে এখানে সেগুলো সক্রিয় করুন; কোনো সাবস্ক্রিপশন Telegram, Discord, Slack বা অন্য চ্যানেলে ডেলিভার করলেই কেবল চ্যাট চ্যানেল প্রয়োজন।',
    enable: 'ওয়েবহুক সক্রিয় করুন',
    enabling: 'সক্রিয় করা হচ্ছে...',
    enableRow: 'সক্রিয় করুন',
    disableRow: 'নিষ্ক্রিয় করুন',
    delete: 'মুছুন',
    deleting: 'মুছে ফেলা হচ্ছে...',
    deleted: 'ওয়েবহুক মুছে ফেলা হয়েছে',
    deleteTitle: 'ওয়েবহুক মুছুন',
    deleteDescPrefix: 'এটি স্থায়ীভাবে সরিয়ে দেবে',
    deleteDescSuffix: '. এটি ফিরিয়ে আনা যাবে না।',
    newSubscription: 'নতুন সাবস্ক্রিপশন',
    restarting: 'গেটওয়ে পুনরায় চালু হচ্ছে...',
    restartNeeded: 'ওয়েবহুক চালু আছে, তবে রিসিভার অনলাইনে আসার আগে গেটওয়েকে এখনও পুনরায় চালু করতে হবে।',
    restartGateway: 'গেটওয়ে পুনরায় চালু করুন',
    restartingGateway: 'পুনরায় চালু হচ্ছে...',
    enabledRestarting: 'ওয়েবহুক চালু; গেটওয়ে পুনরায় চালু হচ্ছে...',
    all: '(সব)',
    deliverOnly: 'শুধু ডেলিভারি',
    createdTitle: 'সাবস্ক্রিপশন তৈরি হয়েছে',
    createdSecretHint: 'সিক্রেটটি এখনই কপি করুন — এটি কেবল একবারই দেখানো হবে।',
    webhookUrl: 'ওয়েবহুক URL',
    secretOnce: 'সিক্রেট (একবার দেখানো হয়)',
    done: 'সম্পন্ন',
    fieldName: 'নাম',
    fieldNamePlaceholder: 'যেমন: github-push',
    fieldDescription: 'বিবরণ',
    fieldDescriptionPlaceholder: 'এই ওয়েবহুক কী করে (ঐচ্ছিক)',
    fieldEvents: 'ইভেন্ট',
    fieldEventsPlaceholder: 'কমা দিয়ে আলাদা, সবের জন্য খালি রাখুন',
    fieldSkills: 'দক্ষতা',
    fieldSkillsPlaceholder: 'কমা দিয়ে আলাদা দক্ষতার নাম (ঐচ্ছিক)',
    fieldDeliver: 'পাঠানোর গন্তব্য',
    fieldDeliverOnly: 'শুধু পেলোড পাঠান',
    fieldPrompt: 'প্রম্পট',
    fieldPromptPlaceholder: 'এই ওয়েবহুক চালু হলে এজেন্টের নির্দেশনা (ঐচ্ছিক)',
    nameRequired: 'নাম আবশ্যক',
    create: 'তৈরি করুন',
    creating: 'তৈরি হচ্ছে...',
    created: 'তৈরি হয়েছে',
    copy: 'কপি',
    deliverOptions: {
      log: 'লগ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ইমেল',
      github_comment: 'GitHub মন্তব্য'
    },
    subscriptions: (count: number) => `সাবস্ক্রিপশন (${count})`,
    enabled: (name: string) => `সক্রিয়: "${name}"`,
    disabled: (name: string) => `নিষ্ক্রিয়: "${name}"`,
    deleteFailed: (name: string) => `"${name}" মুছে ফেলতে ব্যর্থ`,
    toggleFailed: (name: string) => `"${name}" আপডেট করতে ব্যর্থ`,
    restartFailed: (detail: string) => `গেটওয়ে পুনরায় চালু করতে ব্যর্থ${detail}`,
    createFailed: (detail: string) => `তৈরি করতে ব্যর্থ: ${detail}`
  },
  profiles: {
    close: 'প্রোফাইল বন্ধ করুন',
    nameHint: 'ছোট হাতের অক্ষর, সংখ্যা, হাইফেন ও আন্ডারস্কোর। অক্ষর বা সংখ্যা দিয়ে শুরু করতে হবে।',
    title: 'প্রোফাইল',
    search: 'প্রোফাইল খুঁজুন...',
    loading: 'প্রোফাইল লোড হচ্ছে...',
    newProfile: 'নতুন প্রোফাইল',
    allProfiles: 'সব প্রোফাইল',
    showAllProfiles: 'সব প্রোফাইল দেখান',
    manageProfiles: 'প্রোফাইল পরিচালনা…',
    color: 'রঙ…',
    autoColor: 'স্বয়ংক্রিয়',
    noProfiles: 'এখনও কোনো প্রোফাইল নেই।',
    selectPrompt: 'বিস্তারিত দেখতে একটি প্রোফাইল নির্বাচন করুন।',
    refresh: 'প্রোফাইল রিফ্রেশ করুন',
    refreshing: 'প্রোফাইল রিফ্রেশ হচ্ছে',
    default: 'ডিফল্ট',
    defaultBadge: 'ডিফল্ট',
    rename: 'নাম পরিবর্তন করুন',
    renameMenu: 'নাম পরিবর্তন…',
    editSoul: 'SOUL.md সম্পাদনা…',
    copySetup: 'সেটআপ কপি করুন',
    copying: 'কপি হচ্ছে...',
    modelLabel: 'মডেল',
    skillsLabel: 'দক্ষতা',
    notSet: 'সেট করা নেই',
    soulDesc: 'এই প্রোফাইলে অন্তর্ভুক্ত সিস্টেম প্রম্পট ও পার্সোনা নির্দেশাবলি।',
    soulOptional: 'ঐচ্ছিক',
    soulPlaceholderCloned: 'ক্লোন করা',
    soulPlaceholderEmpty: 'খালি',
    unsavedChanges: 'অসংরক্ষিত পরিবর্তন',
    loadingSoul: 'SOUL.md লোড হচ্ছে...',
    emptySoul: 'খালি SOUL.md — পার্সোনা লেখা শুরু করুন...',
    saving: 'সংরক্ষণ হচ্ছে...',
    saveSoul: 'SOUL.md সংরক্ষণ করুন',
    deleteTitle: 'প্রোফাইল মুছবেন?',
    deleteDescPrefix: 'এটি মুছে ফেলবে',
    deleteDescMid: 'এবং এর',
    deleteDescSuffix: 'ডিরেক্টরি সরিয়ে ফেলবে। এটি ফেরানো যাবে না।',
    deleting: 'মুছে ফেলা হচ্ছে...',
    createDesc: 'প্রোফাইলগুলো স্বতন্ত্র OpenAmer পরিবেশ: আলাদা কনফিগ, স্কিল ও SOUL.md।',
    nameLabel: 'নাম',
    cloneFrom: 'যেখান থেকে ক্লোন',
    cloneFromNone: 'কোনোটিই না (খালি)',
    cloneFromDesc: 'নির্বাচিত সোর্স প্রোফাইল থেকে কনফিগ, স্কিল ও SOUL.md কপি করে।',
    cloneFromDefault: 'ডিফল্ট থেকে ক্লোন',
    cloneFromDefaultDesc: 'আপনার ডিফল্ট প্রোফাইল থেকে কনফিগ, স্কিল ও SOUL.md কপি করুন।',
    nameRequired: 'নাম আবশ্যক।',
    creating: 'তৈরি করা হচ্ছে...',
    createAction: 'প্রোফাইল তৈরি করুন',
    renameTitle: 'প্রোফাইলের নাম বদলান',
    renameDescPrefix: 'নাম বদলালে প্রোফাইল ডিরেক্টরি এবং যেকোনো র‍্যাপার স্ক্রিপ্ট আপডেট হয়',
    renameDescSuffix: '।',
    newNameLabel: 'নতুন নাম',
    renaming: 'নাম বদলানো হচ্ছে...',
    created: 'প্রোফাইল তৈরি হয়েছে',
    renamed: 'প্রোফাইলের নাম পরিবর্তিত হয়েছে',
    deleted: 'প্রোফাইল মুছে ফেলা হয়েছে',
    setupCopied: 'সেটআপ কমান্ড কপি হয়েছে',
    soulSaved: 'SOUL.md সংরক্ষিত হয়েছে',
    failedLoad: 'প্রোফাইল লোড করা যায়নি',
    failedDelete: 'প্রোফাইল মুছে ফেলা যায়নি',
    failedCopy: 'সেটআপ কমান্ড কপি করা যায়নি',
    failedLoadSoul: 'SOUL.md লোড করা যায়নি',
    failedSaveSoul: 'SOUL.md সংরক্ষণ করা যায়নি',
    failedCreate: 'প্রোফাইল তৈরি করা যায়নি',
    failedRename: 'প্রোফাইলের নাম পরিবর্তন করা যায়নি',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}-এ স্যুইচ করুন`,
    actionsFor: name => `${name}-এর জন্য অ্যাকশন`,
    colorFor: name => `${name}-এর জন্য রঙ`,
    setColor: color => `রঙ সেট করুন ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'পরিবেশ',
    soulPlaceholder: mode => `এই প্রোফাইলের সিস্টেম প্রম্পট / পারসোনা।
খালি রেখে দিন ${mode} ডিফল্ট রাখতে।`,
    invalidName: hint => `অবৈধ নাম। ${hint}`
  },
  cron: {
    close: 'cron বন্ধ করুন',
    title: 'নির্ধারিত কাজ',
    search: 'cron কাজ খুঁজুন...',
    loading: 'cron কাজ লোড হচ্ছে...',
    states: {
      enabled: 'সক্রিয়',
      scheduled: 'নির্ধারিত',
      running: 'চলছে',
      paused: 'বিরত',
      disabled: 'নিষ্ক্রিয়',
      error: 'ত্রুটি',
      completed: 'সম্পন্ন'
    },
    deliveryLabels: {
      local: 'এই ডেস্কটপ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ইমেইল'
    },
    scheduleLabels: {
      daily: 'দৈনিক',
      weekdays: 'কর্মদিবস',
      weekly: 'সাপ্তাহিক',
      monthly: 'মাসিক',
      hourly: 'ঘণ্টায়',
      'every-15-minutes': 'প্রতি ১৫ মিনিটে',
      custom: 'কাস্টম'
    },
    scheduleHints: {
      daily: 'প্রতিদিন সকাল ৯:০০ টায়',
      weekdays: 'সোমবার থেকে শুক্রবার সকাল ৯:০০ টায়',
      weekly: 'প্রতি সোমবার সকাল ৯:০০ টায়',
      monthly: 'প্রতি মাসের প্রথম দিন সকাল ৯:০০ টায়',
      hourly: 'প্রতি ঘণ্টার শুরুতে',
      'every-15-minutes': 'প্রতি ১৫ মিনিটে',
      custom: 'Cron সিনট্যাক্স বা প্রাকৃতিক ভাষা'
    },
    days: {
      '0': 'রবিবার',
      '1': 'সোমবার',
      '2': 'মঙ্গলবার',
      '3': 'বুধবার',
      '4': 'বৃহস্পতিবার',
      '5': 'শুক্রবার',
      '6': 'শনিবার',
      '7': 'রবিবার'
    },
    topOfHour: 'প্রতি ঘণ্টার শুরুতে',
    newCron: 'নতুন ক্রন',
    emptyDescNew:
      'একটি ক্রন এক্সপ্রেশনে চালানোর জন্য প্রম্পট শিডিউল করুন। OpenAmer এটি চালাবে এবং আপনি যে গন্তব্য বেছে নেবেন সেখানে ফলাফল পৌঁছে দেবে।',
    emptyDescSearch: 'আরও বিস্তৃত অনুসন্ধান চেষ্টা করুন।',
    emptyTitleNew: 'এখনও কোনো শিডিউলড কাজ নেই',
    emptyTitleSearch: 'কোনো মিল নেই',
    last: 'শেষ:',
    next: 'পরবর্তী:',
    noRuns: 'এখনও কোনো রান নেই',
    manage: 'পরিচালনা',
    showRuns: 'রান দেখান',
    hideRuns: 'রান লুকান',
    runHistory: 'রান ইতিহাস',
    actionsTitle: 'ক্রন জবের ক্রিয়াকলাপ',
    resume: 'ক্রন পুনরায় শুরু করুন',
    pause: 'ক্রন বিরত করুন',
    resumeTitle: 'পুনরায় শুরু',
    pauseTitle: 'বিরত',
    triggerNow: 'এখনই ট্রিগার করুন',
    edit: 'ক্রন সম্পাদনা',
    deleteTitle: 'ক্রন জব মুছবেন?',
    deleteDescPrefix: 'এটি মুছে ফেলবে',
    deleteDescSuffix: 'স্থায়ীভাবে। এটি সঙ্গে সঙ্গে চলা বন্ধ করবে।',
    deleting: 'মুছে ফেলা হচ্ছে...',
    resumed: 'ক্রন পুনরায় শুরু হয়েছে',
    paused: 'ক্রন বিরত হয়েছে',
    triggered: 'ক্রন ট্রিগার হয়েছে',
    deleted: 'ক্রন মুছে ফেলা হয়েছে',
    created: 'ক্রন তৈরি হয়েছে',
    updated: 'ক্রন আপডেট হয়েছে',
    failedLoad: 'ক্রন জব লোড করতে ব্যর্থ',
    failedUpdate: 'ক্রন জব আপডেট করতে ব্যর্থ',
    failedTrigger: 'ক্রন জব ট্রিগার করতে ব্যর্থ',
    failedDelete: 'ক্রন জব মুছতে ব্যর্থ',
    failedSave: 'ক্রন জব সংরক্ষণ ব্যর্থ হয়েছে',
    editTitle: 'ক্রন জব সম্পাদনা',
    createTitle: 'নতুন ক্রন জব',
    editDesc: 'সময়সূচি, প্রম্পট বা ডেলিভারি টার্গেট আপডেট করুন। পরিবর্তনগুলি পরবর্তী রানে প্রয়োগ হবে।',
    createDesc:
      'একটি প্রম্পট স্বয়ংক্রিয়ভাবে চালানোর সময়সূচি দিন। ক্রন সিনট্যাক্স বা "প্রতি ১৫ মিনিটে"-এর মতো স্বাভাবিক বাক্যাংশ ব্যবহার করুন।',
    nameLabel: 'নাম',
    namePlaceholder: 'সকালের ব্রিফিং',
    promptLabel: 'প্রম্পট',
    promptPlaceholder: 'আমার অপঠিত Slack থ্রেডগুলো সারসংক্ষেপ করুন এবং শীর্ষ ৫টি ইমেল করুন...',
    frequencyLabel: 'ফ্রিকোয়েন্সি',
    deliverLabel: 'প্রেরণের গন্তব্য',
    deliverNeedsHomeChannel: 'প্রথমে একটি হোম চ্যানেল সেট করুন',
    modelLabel: 'মডেল',
    modelDefault: 'ডিফল্ট (গ্লোবাল মডেল)',
    customScheduleLabel: 'কাস্টম সময়সূচি',
    customPlaceholder: '0 9 * * * বা কর্মদিবসে সকাল ৯টায়',
    customHint: 'ক্রন এক্সপ্রেশন, বা "প্রতি ঘণ্টায়" বা "কর্মদিবসে সকাল ৯টায়"-এর মতো বাক্যাংশ।',
    optional: 'ঐচ্ছিক',
    promptRequired: 'প্রম্পট আবশ্যক।',
    promptScheduleRequired: 'প্রম্পট এবং সময়সূচি আবশ্যক।',
    scheduleRequired: 'সময়সূচি আবশ্যক।',
    scriptOnlyEditHint: 'স্ক্রিপ্ট-শুধু জব (AI প্রম্পট নেই)। জব id:',
    saveChanges: 'পরিবর্তন সংরক্ষণ করুন',
    createAction: 'ক্রন তৈরি করুন',
    tabs: {
      jobs: 'জবস',
      blueprints: 'ব্লুপ্রিন্ট'
    },
    blueprints: {
      tab: 'ব্লুপ্রিন্ট',
      startFrom: 'শুরু করুন',
      custom: 'কাস্টম',
      subtitle: 'রেডিমেড অটোমেশন',
      dialogDesc: 'বিবরণ পূরণ করে সময়সূচি দিন।',
      scheduleIt: 'সময়সূচি দিন',
      scheduling: 'সময়সূচি দেওয়া হচ্ছে...',
      scheduled: 'ব্লুপ্রিন্ট সময়সূচিবদ্ধ হয়েছে',
      loading: 'ব্লুপ্রিন্ট লোড হচ্ছে...',
      failedLoad: 'ব্লুপ্রিন্ট লোড করা যায়নি',
      emptyTitle: 'কোনো ব্লুপ্রিন্ট নেই',
      emptyDesc: 'এই ব্যাকএন্ডে কোনো অটোমেশন ব্লুপ্রিন্ট নেই।'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `দিন ${value}`,
    everyDayAt: time => `প্রতিদিন ${time}-এ`,
    weekdaysAt: time => `সপ্তাহের দিনগুলোতে ${time}-এ`,
    everyDayOfWeekAt: (day, time) => `প্রতি ${day}-এ ${time}-এ`,
    monthlyOnDayAt: (dayOfMonth, time) => `মাসিক দিন ${dayOfMonth}-এ ${time}-এ`,
    everyHourAt: minute => `প্রতি ঘন্টায় :${minute}-এ`,
    actionsFor: title => `${title}-এর জন্য অ্যাকশন`,
    runOk: 'ঠিক আছে',
    runFailed: 'ব্যর্থ হয়েছে'
  },
  artifacts: {
    search: 'আর্টিফ্যাক্ট খুঁজুন...',
    refresh: 'আর্টিফ্যাক্ট রিফ্রেশ করুন',
    refreshing: 'আর্টিফ্যাক্ট রিফ্রেশ করা হচ্ছে',
    indexing: 'সাম্প্রতিক সেশন আর্টিফ্যাক্ট ইনডেক্স করা হচ্ছে',
    tabAll: 'সব',
    tabImages: 'ছবি',
    tabFiles: 'ফাইল',
    tabLinks: 'লিংক',
    noArtifactsTitle: 'কোনো আর্টিফ্যাক্ট পাওয়া যায়নি',
    noArtifactsDesc: 'সেশন থেকে তৈরি ছবি ও ফাইল আউটপুট এখানে দেখা যাবে।',
    failedLoad: 'আর্টিফ্যাক্ট লোড হয়নি',
    openFailed: 'খুলতে ব্যর্থ হয়েছে',
    itemsImage: 'ছবি',
    itemsLink: 'লিংক',
    itemsFile: 'ফাইল',
    itemsGeneric: 'আইটেম',
    zero: '০',
    colTitleLink: 'লিংকের শিরোনাম',
    colTitleFile: 'নাম',
    colTitleDefault: 'শিরোনাম / নাম',
    colLocationLink: 'ইউআরএল',
    colLocationFile: 'পথ',
    colLocationDefault: 'অবস্থান',
    colSession: 'সেশন',
    kindImage: 'ছবি',
    kindFile: 'ফাইল',
    kindLink: 'লিংক',
    chat: 'চ্যাট',
    copyUrl: 'URL কপি করুন',
    copyPath: 'পাথ কপি করুন',
    rangeOf: (start, end, total) => `${start}-${end} ${total}-এর মধ্যে`,
    goToPage: (itemLabel, page) => `${itemLabel} পৃষ্ঠা ${page}-এ যান`
  },
  sidebar: {
    nav: {
      'new-session': 'নতুন সেশন',
      skills: 'সক্ষমতা',
      messaging: 'মেসেজিং',
      artifacts: 'আর্টিফ্যাক্ট'
    },
    searchAria: 'সেশন খুঁজুন',
    searchPlaceholder: 'সেশন খুঁজুন…',
    clearSearch: 'অনুসন্ধান মুছুন',
    results: 'ফলাফল',
    pinned: 'পিন করা',
    sessions: 'সেশনসমূহ',
    cronJobs: 'ক্রন জব',
    groupAriaGrouped: 'সেশনগুলো একক তালিকায় দেখান',
    groupAriaUngrouped: 'ওয়ার্কস্পেস অনুযায়ী সেশন গ্রুপ করুন',
    showProjects: 'প্রকল্প দেখান',
    showSessions: 'সেশন দেখান',
    groupTitleGrouped: 'সেশন গ্রুপ ভাঙুন',
    groupTitleUngrouped: 'ওয়ার্কস্পেস অনুযায়ী গ্রুপ করুন',
    allPinned: 'এখানে সবকিছু পিন করা আছে। সাম্প্রতিক তালিকায় দেখাতে একটি চ্যাট আনপিন করুন।',
    shiftClickHint: 'পিন করতে চ্যাটে Shift-ক্লিক করুন',
    noWorkspace: 'কোনো ওয়ার্কস্পেস নেই',
    noProject: 'কোনো প্রকল্প নেই',
    projectEmpty: 'এখনো কোনো সেশন নেই',
    noSessions: 'এখনো কোনো সেশন নেই',
    projects: {
      sectionLabel: 'প্রকল্প',
      newButton: 'নতুন প্রকল্প',
      createTitle: 'নতুন প্রকল্প',
      createDesc: 'একটি ওয়ার্কস্পেসের নাম দিন এবং এক বা একাধিক ফোল্ডার যোগ করুন।',
      renameTitle: 'প্রকল্পের নাম বদলান',
      addFolderTitle: 'ফোল্ডার যোগ করুন',
      namePlaceholder: 'যেমন: Skunkworks',
      foldersLabel: 'ফোল্ডার',
      ideaLabel: 'আইডিয়া',
      ideaPlaceholder: 'এই প্রকল্পটি কী সম্পর্কে? (IDEA.md-এ সংরক্ষিত)',
      ideaGenerate: 'আইডিয়া তৈরি করুন',
      ideaGenerating: 'তৈরি হচ্ছে…',
      ideaShuffle: 'টেমপ্লেট এলোমেলো করুন',
      noFolders: 'এখনও কোনো ফোল্ডার যোগ করা হয়নি।',
      addFolder: 'ফোল্ডার যোগ করুন',
      primaryBadge: 'প্রাথমিক',
      removeFolder: 'সরান',
      create: 'তৈরি করুন',
      menu: 'প্রকল্পের ক্রিয়া',
      menuRename: 'নাম বদলান',
      menuAppearance: 'অবয়ব',
      noColor: 'কোনো রঙ নেই',
      menuAddFolder: 'ফোল্ডার যোগ করুন',
      menuSetActive: 'সক্রিয় করুন',
      menuDelete: 'মুছুন',
      reveal: 'ফোল্ডারে দেখান',
      copyPath: 'পাথ কপি করুন',
      removeFromSidebar: 'সাইডবার থেকে লুকান',
      createFailed: 'প্রকল্প তৈরি করা যায়নি',
      staleBackend:
        'প্রকল্প তৈরি করতে OpenAmer ব্যাকএন্ড আপডেট করুন — আপনার ব্যাকএন্ড এই ডেস্কটপ অ্যাপের চেয়ে পুরোনো (সেটিংস → আপডেট → ব্যাকএন্ড)।',
      deleteConfirm: 'এটি OpenAmer থেকে সংরক্ষিত প্রকল্পটি সরায়। ফাইল, git রেপো এবং ওয়ার্কট্রি অপরিবর্তিত থাকে।',
      startWork: 'নতুন ওয়ার্কট্রি',
      newWorktreeTitle: 'নতুন ওয়ার্কট্রি',
      newWorktreeDesc: 'এই ওয়ার্কট্রির জন্য শাখার নাম দিন।',
      branchPlaceholder: 'যেমন my-feature',
      baseBranchPlaceholder: 'শাখা খুঁজুন…',
      baseBranchNone: 'কোনো শাখা পাওয়া যায়নি',
      startWorkFailed: 'ওয়ার্কট্রি তৈরি করা যায়নি',
      convertBranch: 'একটি শাখা রূপান্তর করুন…',
      convertBranchTitle: 'একটি শাখা রূপান্তর করুন',
      convertBranchDesc: 'চেকআউট করা শাখা খুলুন, বা একটি মুক্ত শাখার জন্য ওয়ার্কট্রি তৈরি করুন।',
      convertBranchPlaceholder: 'শাখা খুঁজুন…',
      convertBranchInstead: 'একটি বিদ্যমান শাখা রূপান্তর করুন',
      branchOpenExisting: 'খুলুন',
      branchSwitchHome: 'হোমে যান',
      branchCreateWorktree: 'নতুন ওয়ার্কট্রি',
      branchesLoading: 'শাখা লোড হচ্ছে…',
      noBranches: 'কোনো শাখা পাওয়া যায়নি',
      removeWorktree: 'ওয়ার্কট্রি সরান',
      removeWorktreeFailed: 'ওয়ার্কট্রি সরানো যায়নি (আনকমিটেড পরিবর্তন?)',
      removeWorktreeConfirm:
        'এটি git থেকে সরান (ওয়ার্কট্রি ডিরেক্টরি মুছে যায়; ব্রাঞ্চ থাকে), অথবা শুধু সাইডবার থেকে লেন লুকান এবং ওয়ার্কট্রি ডিস্কে রেখে দিন।',
      removeWorktreeDirty:
        'এই ওয়ার্কট্রিতে আনকমিটেড পরিবর্তন রয়েছে। জোরপূর্বক সরান (সেগুলো বাতিল হয়), অথবা শুধু লেন লুকান এবং এটি ডিস্কে রাখুন।',
      forceRemove: 'জোরপূর্বক সরান',
      back: 'সব প্রকল্প',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} খুলুন`,
      reorder: label => `${label} পুনর্বিন্যাস করুন`,
      toggle: label => `${label} সেশন টগল করুন`
    },
    loading: 'লোড হচ্ছে…',
    loadMore: 'আরও লোড করুন',
    row: {
      pin: 'পিন করুন',
      unpin: 'আনপিন করুন',
      copyId: 'ID কপি করুন',
      export: 'এক্সপোর্ট করুন',
      branchFrom: 'ব্রাঞ্চ',
      rename: 'নাম বদলান',
      archive: 'আর্কাইভ করুন',
      newWindow: 'নতুন উইন্ডো',
      hideTabBar: 'ট্যাব বার লুকান',
      openInNewTab: 'নতুন ট্যাবে খুলুন',
      openInSplit: 'স্প্লিটে খুলুন',
      copyIdFailed: 'সেশন ID কপি করা যায়নি',
      sessionActions: 'সেশন অ্যাকশন',
      sessionRunning: 'সেশন চলছে',
      needsInput: 'আপনার ইনপুট প্রয়োজন',
      waitingForAnswer: 'আপনার উত্তরের অপেক্ষায়',
      finishedUnread: 'সম্পন্ন — অপঠিত',
      backgroundRunning: 'ব্যাকগ্রাউন্ড কাজ চলছে',
      renamed: 'নাম পরিবর্তিত',
      renameFailed: 'নাম পরিবর্তন ব্যর্থ',
      renameTitle: 'সেশনের নাম পরিবর্তন করুন',
      renameDesc: 'এই চ্যাটকে একটি মনে রাখার মতো শিরোনাম দিন। খালি রাখলে শিরোনাম মুছে যাবে।',
      untitledPlaceholder: 'শিরোনামহীন সেশন',
      ageNow: 'এখন',
      ageDay: 'দিন',
      ageHour: 'ঘণ্টা',
      ageMin: 'মিনিট',
      actionsFor: title => `${title}-এর জন্য অ্যাকশন`,
      handoffOrigin: platform => `${platform}- থেকে হস্তান্তরিত`,
      ownedByProfile: profile => `প্রোফাইল: ${profile}`,
      untitledChat: id => `চ্যাট ${id}`
    },
    dateDivider: {
      today: 'আজ আগে',
      yesterday: 'গতকাল',
      thisWeek: 'এই সপ্তাহের আগে',
      lastWeek: 'গত সপ্তাহ',
      thisMonth: 'এই মাসের আগে'
    },
    noMatch: query => `“${query}” মিলে কোনো সেশন নেই।`,
    newSessionIn: label => `${label}-এ নতুন সেশন`,
    showMoreIn: (count, label) => `${count} আরও ${label}-এ দেখান`,
    loadCount: step => `আরও ${step} লোড করুন`
  },
  composer: {
    message: 'বার্তা',
    placeholderStarting: 'OpenAmer শুরু হচ্ছে...',
    placeholderReconnecting: 'OpenAmer-এ পুনরায় সংযোগ হচ্ছে…',
    placeholderFollowUp: 'ফলো-আপ পাঠান',
    startVoice: 'ভয়েস কথোপকথন শুরু করুন',
    queueMessage: 'বার্তা সারিবদ্ধ করুন',
    steer: 'বর্তমান রান পরিচালনা করুন',
    stop: 'থামুন',
    send: 'পাঠান',
    speaking: 'কথা বলছি',
    transcribing: 'প্রতিলিখন হচ্ছে',
    thinking: 'ভাবছি',
    muted: 'মিউট',
    listening: 'শুনছি',
    muteMic: 'মাইক্রোফোন মিউট করুন',
    unmuteMic: 'মাইক্রোফোন আনমিউট করুন',
    stopListening: 'শোনা থামিয়ে পাঠান',
    stopShort: 'থামুন',
    endConversation: 'ভয়েস কথোপকথন শেষ করুন',
    endShort: 'শেষ',
    stopDictation: 'ডিক্টেশন থামান',
    transcribingDictation: 'ডিকটেশন প্রতিলিপি করা হচ্ছে',
    voiceDictation: 'ভয়েস ডিকটেশন',
    speakReplies: 'উত্তর জোরে পড়ুন',
    stopSpeakingReplies: 'উত্তর জোরে পড়া বন্ধ করুন',
    lookupLoading: 'খোঁজা হচ্ছে…',
    lookupNoMatches: 'কোনো মিল নেই।',
    lookupTry: 'চেষ্টা করুন',
    lookupOr: 'অথবা',
    commonCommands: 'সাধারণ কমান্ড',
    hotkeys: 'হটকি',
    helpFooter: 'সম্পূর্ণ প্যানেল খোলে · ব্যাকস্পেসে বন্ধ হয়',
    commandDescs: {
      '/help': 'কমান্ড + হটকির সম্পূর্ণ তালিকা',
      '/clear': 'নতুন সেশন শুরু করুন',
      '/resume': 'আগের সেশন পুনরায় চালু করুন',
      '/details': 'ট্রান্সক্রিপ্টের বিস্তার নিয়ন্ত্রণ করুন',
      '/copy': 'নির্বাচিত অংশ বা শেষ সহায়কের বার্তা কপি করুন',
      '/quit': 'openamer থেকে প্রস্থান করুন'
    },
    hotkeyDescs: {
      'composer.mention': 'ফাইল, ফোল্ডার, urls, git রেফার করুন',
      'composer.slash': 'স্ল্যাশ কমান্ড প্যালেট',
      'composer.help': 'এই দ্রুত সহায়তা (খারিজ করতে ডিলিট)',
      'composer.sendNewline': 'পাঠান · নতুন লাইনের জন্য Shift+Enter',
      'composer.sendQueued': 'পরবর্তী সারিবদ্ধ টার্ন পাঠান',
      'keybinds.openPanel': 'সব কীবোর্ড শর্টকাট',
      'composer.cancel': 'পপওভার বন্ধ করুন · রান বাতিল করুন',
      'composer.history': 'পপওভার / ইতিহাস সাইকেল করুন'
    },
    attachUrlTitle: 'একটি URL সংযুক্ত করুন',
    attachUrlDesc: 'OpenAmer পৃষ্ঠাটি আনবে এবং এই টার্নের প্রসঙ্গ হিসেবে অন্তর্ভুক্ত করবে।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'সম্পূর্ণ URL অন্তর্ভুক্ত করুন, যেমন',
    attach: 'সংযুক্ত করুন',
    attachmentOnly: 'শুধু সংযুক্তির টার্ন',
    emptyTurn: 'খালি টার্ন',
    editingInComposer: 'কম্পোজারে সম্পাদনা',
    editingQueuedInComposer: 'কম্পোজারে সারিবদ্ধ টার্ন সম্পাদনা',
    queueEdit: 'সম্পাদনা',
    queueSendNext: 'পরবর্তী',
    queueSend: 'পাঠান',
    queueDelete: 'মুছুন',
    queueResume: 'পুনরায় শুরু',
    queueResumeTip: 'Stop-এ বিরত — সারিবদ্ধ টার্ন পাঠানো পুনরায় শুরু করুন',
    queueStuckTitle: 'সারিবদ্ধ বার্তা পাঠানো হয়নি',
    queueStuckBody: 'সারিবদ্ধ একটি টার্ন পাঠাতে বারবার ব্যর্থ হয়েছে। এটি এখনও সারিতে আছে — আবার পাঠানোর চেষ্টা করুন।',
    previewUnavailable: 'প্রিভিউ অনুপলব্ধ',
    dictating: 'ডিকটেশন চলছে',
    preparingAudio: 'অডিও প্রস্তুত হচ্ছে',
    speakingResponse: 'উত্তর বলা হচ্ছে',
    readingAloud: 'জোরে পড়া হচ্ছে',
    themeSuggestions: 'ডেস্কটপ থিমের পরামর্শ',
    noMatchingThemes: 'কোনো মিলে যাওয়া থিম নেই।',
    themeTryPre: 'চেষ্টা করুন',
    themeTryPost: '।',
    attachLabel: 'সংযুক্ত করুন',
    files: 'ফাইল…',
    folder: 'ফোল্ডার…',
    images: 'ছবি…',
    pasteImage: 'ছবি পেস্ট করুন',
    promptSnippets: 'প্রম্পট স্নিপেট…',
    tipPre: 'টিপ: টাইপ করুন',
    tipPost: 'ইনলাইন ফাইল রেফারেন্স করতে।',
    snippetsTitle: 'প্রম্পট স্নিপেট',
    snippetsDesc: 'কম্পোজারে ঢোকানোর জন্য একটি স্টার্টার প্রম্পট বেছে নিন।',
    dropFiles: 'সংযুক্ত করতে ফাইল ড্রপ করুন',
    dropSession: 'এই চ্যাট লিঙ্ক করতে ড্রপ করুন',
    snippets: {
      codeReview: {
        label: 'কোড রিভিউ',
        description: 'রিগ্রেশন, বাদ পড়া এজ কেস ও অনুপস্থিত টেস্টের জন্য বর্তমান পরিবর্তন অডিট করুন।',
        text: 'অনুগ্রহ করে এটি বাগ, রিগ্রেশন এবং অনুপস্থিত টেস্টের জন্য পর্যালোচনা করুন।'
      },
      implementationPlan: {
        label: 'বাস্তবায়ন পরিকল্পনা',
        description: 'কোড ছোঁয়ার আগে একটি পদ্ধতির রূপরেখা দিন যেন ডিফ ফোকাসড থাকে।',
        text: 'কোড পরিবর্তনের আগে অনুগ্রহ করে একটি সংক্ষিপ্ত বাস্তবায়ন পরিকল্পনা করুন।'
      },
      explainThis: {
        label: 'এটি ব্যাখ্যা করুন',
        description: 'নির্বাচিত কোডটি কীভাবে কাজ করে তা বুঝিয়ে দিন এবং মূল ফাইলগুলোর লিঙ্ক দিন।',
        text: 'অনুগ্রহ করে এটি কীভাবে কাজ করে ব্যাখ্যা করুন এবং মূল ফাইলগুলো দেখান।'
      }
    },
    wakingProfile: profile => `জাগছে ${profile}…`,
    newSessionPlaceholders: [
      'আমরা কী তৈরি করছি?',
      'OpenAmer-কে একটি কাজ দিন',
      'আপনার মনে কী?',
      'আপনার প্রয়োজন বর্ণনা করুন',
      'আমরা কী সমাধান করব?',
      'কিছুই জিজ্ঞেস করুন',
      'একটি লক্ষ্য দিয়ে শুরু করুন'
    ],
    followUpPlaceholders: [
      'ফলো-আপ পাঠান',
      'আরো প্রসঙ্গ যোগ করুন',
      'অনুরোধ সংশোধন করুন',
      'এখন কী?',
      'চালিয়ে যান',
      'আগে বাড়ান',
      'সংশোধন বা চালিয়ে যান'
    ],
    queued: count => `${count} কিউতে`,
    queuedPaused: count => `${count} কিউতে — বিরত`,
    attachments: count => `${count} সংযুক্তি${count === 1 ? '' : 's'}`,
    previewLabel: label => `প্রিভিউ ${label}`,
    couldNotPreview: label => `${label} প্রিভিউ করা যায়নি`,
    removeAttachment: label => `${label} সরান`,
    url: 'ইউআরএল…',
    promptLab: {
      title: 'প্রম্পট ল্যাব',
      description: 'প্রম্পট অনুসন্ধান করুন, বিষয় অনুযায়ী ব্রাউজ করুন বা আপনার নিজের প্রম্পট সংরক্ষণ করুন।',
      searchPlaceholder: 'প্রম্পট খুঁজুন',
      saved: 'সংরক্ষিত প্রম্পট',
      savedEmpty: 'এখনও কোনো সংরক্ষিত প্রম্পট নেই',
      topicsTitle: 'বিষয়সমূহ',
      showLess: 'কম দেখান',
      showMore: 'আরও দেখান',
      filterAll: 'সব',
      filterCore: 'OpenAmer',
      filterOwn: 'আমার',
      empty: 'কোনো প্রম্পট মেলেনি',
      emptyHint: 'অন্য একটি বিষয় বেছে নিন বা অনুসন্ধান মুছে ফেলুন।',
      newPrompt: 'নতুন প্রম্পট',
      newPromptTitle: 'শিরোনাম',
      newPromptBody: '[প্লেসহোল্ডার] সহ প্রম্পট পাঠ',
      savePrompt: 'প্রম্পট সংরক্ষণ করুন',
      cancelPrompt: 'বাতিল',
      bookmark: 'প্রম্পট বুকমার্ক করুন',
      unsavePrompt: 'বুকমার্ক সরান',
      removePrompt: 'প্রম্পট মুছুন',
      suggestedByCore: 'OpenAmer দ্বারা প্রস্তাবিত',
      createdByYou: 'আপনার তৈরি',
      insertHint: 'প্রম্পটে এটি কম্পোজারে সন্নিবেশ করে',
      topics: {
        analyze: 'বিশ্লেষণ করুন',
        ask: 'জিজ্ঞাসা করুন',
        assist: 'সহায়তা করুন',
        followUp: 'ফলো-আপ',
        code: 'কোড',
        create: 'তৈরি করুন',
        edit: 'সম্পাদনা করুন',
        learn: 'শিখুন',
        optimize: 'অপ্টিমাইজ করুন',
        personalize: 'পার্সোনালাইজ করুন',
        prepare: 'প্রস্তুত করুন',
        troubleshoot: 'সমস্যা সমাধান করুন'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose]-এর জন্য ম্যানুয়াল বিশ্লেষণের সাথে AI-সহায়ক বিশ্লেষণের তুলনা করুন: শক্তি, অন্ধবিন্দু এবং কোন ক্ষেত্রে কোন পদ্ধতিটি জয়ী হয়।',
          title: 'ম্যানুয়াল বিশ্লেষণের সাথে AI-এর তুলনা করুন'
        },
        'compare-options': {
          body: '[project]-এর জন্য একই মানদণ্ডের বিপরীতে [Option A] এবং [Option B]-এর ভালো ও মন্দ দিকগুলোর তালিকা তৈরি করুন, তারপর কারণসহ একটির সুপারিশ করুন।',
          title: 'অপশন A এবং B-এর তুলনা করুন'
        },
        'compare-history': {
          body: '[time range]-এর মধ্যে [projects or approaches] কীভাবে কাজ করেছে তার তুলনা করুন এবং এখনও প্রযোজ্য এমন শিক্ষাগুলো বের করুন।',
          title: 'অতীতের পারফরম্যান্স তুলনা করুন'
        },
        'summarize-differences': {
          body: '[use case]-এর জন্য [tool 1] এবং [tool 2]-এর মধ্যে মূল পার্থক্যগুলো একটি টেবিলে সংক্ষেপে লিখুন: সক্ষমতা, খরচ, প্রচেষ্টা, ঝুঁকি।',
          title: 'টুলের পার্থক্যগুলো সংক্ষেপে লিখুন'
        },
        'root-cause': {
          body: '[symptom] বিশ্লেষণ করুন এবং মূল কারণকে পার্শ্বপ্রতিক্রিয়া থেকে আলাদা করুন। প্রতিটি হাইপোথিসিসের জন্য এমন একটি পরীক্ষার নাম লিখুন যা এটিকে ভুল প্রমাণ করবে।',
          title: 'লক্ষণ থেকে কারণ আলাদা করুন'
        },
        'measure-claim': {
          body: 'আমার দাবি হলো [claim]। এটি প্রমাণ বা অপ্রমাণ করার জন্য সঠিক পরিমাপ নির্ধারণ করুন, তারপর সেটি চালিয়ে ফলাফল রিপোর্ট করুন।',
          title: 'একটি দাবিকে পরিমাপে রূপান্তর করুন'
        },
        'clarify-scope': {
          body: '[task] বাস্তবায়নের আগে, আমাকে এমন পাঁচটি প্রশ্ন জিজ্ঞাসা করুন যেগুলোর উত্তর ডিজাইনটিকে সবচেয়ে বেশি পরিবর্তন করবে।',
          title: 'তৈরির আগে স্পষ্ট করুন'
        },
        'challenge-assumptions': {
          body: '[area] সম্পর্কে এই পরিকল্পনাটি যে সমস্ত অনুমান করে তার তালিকা তৈরি করুন। কোনগুলো যাচাই করা হয়েছে এবং কোনগুলো অনুমান তা চিহ্নিত করুন।',
          title: 'লুকানো অনুমানগুলো প্রকাশ করুন'
        },
        'whats-missing': {
          body: '[goal]-কে সম্পন্ন বলার জন্য এখানে কী বাকি আছে? প্রমাণ, পরীক্ষা, ডকুমেন্ট এবং এরর হ্যান্ডলিং-এর ঘাটতিগুলো আলাদাভাবে উল্লেখ করুন।',
          title: 'এখনো কী বাকি আছে'
        },
        'decision-record': {
          body: '[decision]-এর জন্য একটি সংক্ষিপ্ত সিদ্ধান্ত রেকর্ড লিখুন: প্রেক্ষাপট, বিবেচিত বিকল্পসমূহ, পছন্দ, ফলাফল এবং কী হলে এটি পরিবর্তন করা হবে।',
          title: 'একটি সিদ্ধান্ত রেকর্ড লিখুন'
        },
        'second-opinion': {
          body: '[plan or code]-এর একজন সন্দিহান পর্যালোচক হিসেবে কাজ করুন। আপনার মতে এটি প্রথমে কোথায় ভেঙে পড়বে এবং তার বিরুদ্ধে সবচেয়ে সাশ্রয়ী সুরক্ষা কী?',
          title: 'দ্বিতীয় মতামত নিন'
        },
        'plan-my-day': {
          body: 'এই প্রজেক্টের ওপেন কাজগুলোকে প্রভাব অনুযায়ী সাজান এবং আজ আমার করা উচিত এমন তিনটি জিনিস কারণসহ বেছে নিন।',
          title: 'আমার দিনটি পরিকল্পনা করুন'
        },
        'summarize-thread': {
          body: 'এই কথোপকথনটি সংক্ষেপে লিখুন: নেওয়া সিদ্ধান্তসমূহ, খোলা প্রশ্ন এবং পরবর্তীতে কী হবে। এটি ১৫০ শব্দের নিচে রাখুন।',
          title: 'এই থ্রেডটি সংক্ষেপে লিখুন'
        },
        'draft-reply': {
          body: 'আমার কথা বলার শৈলীতে [message]-এর একটি খসড়া উত্তর লিখুন: সংক্ষিপ্ত, তথ্যনির্ভর, অপ্রয়োজনীয় কথা ছাড়া। তাদের কাছ থেকে আমার আর কী প্রয়োজন তা উল্লেখ করুন।',
          title: 'একটি উত্তরের খসড়া তৈরি করুন'
        },
        checklist: {
          body: '[goal]-কে একটি ক্রমানুসারে সাজানো চেকলিস্টে রূপান্তর করুন যেখানে প্রতিটি আইটেমের জন্য একটি যাচাইকরণ ধাপ থাকবে, যাতে প্রমাণ ছাড়া কোনোটিই সম্পন্ন হিসেবে চিহ্নিত করা না যায়।',
          title: 'এটিকে একটি চেকলিস্টে রূপান্তর করুন'
        },
        'meeting-notes': {
          body: 'এই নোটগুলোকে মালিক এবং পরবর্তী পদক্ষেপসহ অ্যাকশন আইটেমে রূপান্তর করুন, তারপর যা এখনও অনিশ্চিত তার তালিকা তৈরি করুন।',
          title: 'নোট থেকে অ্যাকশনে রূপান্তর'
        },
        'resume-work': {
          body: 'এই প্রজেক্টের বর্তমান অবস্থা পড়ুন এবং আমাকে ঠিক করে বলুন আমরা কোথায় থেমেছি, কী যাচাই করা হয়েছে এবং পরবর্তী একক পদক্ষেপটি কী।',
          title: 'যেখানে থেমেছিলাম সেখান থেকে শুরু করুন'
        },
        'find-open-todos': {
          body: 'এই প্রজেক্টে TODO, FIXME এবং অর্ধেক শেষ হওয়া কোড পাথগুলো খুঁজুন, তারপর সেগুলো অবহেলা করলে কী ঝুঁকি হতে পারে তার র‍্যাঙ্কিং করুন।',
          title: 'অসম্পূর্ণ অংশগুলো খুঁজুন'
        },
        'recap-session': {
          body: '[topic]-এর শেষ সেশনের সারাংশ দিন: ডিস্কে কী পরিবর্তন হয়েছে, কোনগুলো শুধু দাবি করা হয়েছে এবং কোনগুলোর এখনও প্রমাণ প্রয়োজন।',
          title: 'শেষ সেশনের সারাংশ দিন'
        },
        'catch-up-changes': {
          body: '[date or commit]-এর পর থেকে এই রিপোতে কী পরিবর্তন হয়েছে তা দেখান এবং আচরণগত পরিবর্তনগুলোকে রিফ্যাক্টর এবং ফরম্যাটিং থেকে আলাদা করুন।',
          title: 'পরিবর্তনগুলো দেখে নিন'
        },
        'restore-context': {
          body: 'রিপো এবং নোট থেকে [task]-এর জন্য আমার কনটেক্সট পুনর্গঠন করুন: এটি কী করে, কীভাবে পরীক্ষা করা হয় এবং সাধারণত কোথায় সমস্যা হয়।',
          title: 'আমার কনটেক্সট পুনরুদ্ধার করুন'
        },
        'code-review': {
          body: 'রিগ্রেশন, বাদ পড়া এজ কেস এবং অনুপস্থিত টেস্টের জন্য বর্তমান পরিবর্তনটি পর্যালোচনা করুন। ফাইল এবং লাইন নম্বরসহ গুরুত্ব অনুযায়ী ফলাফল রিপোর্ট করুন।',
          title: 'কোড রিভিউ'
        },
        'implementation-plan': {
          body: 'কোড স্পর্শ করার আগে একটি সংক্ষিপ্ত বাস্তবায়ন পরিকল্পনা লিখুন: ফাইলসমূহ, পরিবর্তনের ক্রম, ঝুঁকি এবং প্রতিটি ধাপ কীভাবে যাচাই করা হবে।',
          title: 'বাস্তবায়ন পরিকল্পনা'
        },
        'explain-this': {
          body: 'এটি কীভাবে কাজ করে তা ব্যাখ্যা করুন এবং আমাকে মূল ফাইলগুলোর দিকে নির্দেশ করুন: এন্ট্রি পয়েন্ট, ডেটা ফ্লো এবং অস্পষ্ট অংশটি।',
          title: 'এই কোডটি ব্যাখ্যা করুন'
        },
        'write-tests': {
          body: 'এই পরিবর্তনের জন্য যে টেস্টগুলো অনুপস্থিত তা লিখুন, যার মধ্যে একটি ফিক্স করার আগে ফেইল করবে। সেগুলো চালান এবং আউটপুট দেখান।',
          title: 'মিসিং টেস্টগুলো লিখুন'
        },
        'find-bug': {
          body: 'কেন [symptom] ঘটছে তা খুঁজে বের করুন। একবারে একটি হাইপোথিসিস তৈরি করুন, পরিমাপের মাধ্যমে তা প্রমাণ বা বাতিল করুন, এবং তারপরেই কোড পরিবর্তন করুন।',
          title: 'বাগটি খুঁজে বের করুন'
        },
        'tighten-diff': {
          body: 'এই পরিবর্তনটিকে সমস্যা সমাধানের ক্ষুদ্রতম ডিফে (diff) নামিয়ে আনুন। আপনি কী বাদ দেবেন এবং কেন, তার তালিকা দিন।',
          title: 'ডিফ ছোট রাখুন'
        },
        'scaffold-feature': {
          body: '[feature] এন্ড-টু-এন্ড স্ক্যাফোল্ড করুন: ডেটা মডেল, এন্ট্রি পয়েন্ট, টেস্ট এবং ডক্স। আপনার তৈরি করা প্রতিটি ফাইলের নাম লিখুন।',
          title: 'একটি ফিচার স্ক্যাফোল্ড করুন'
        },
        'write-readme': {
          body: 'এই প্রজেক্টের জন্য একটি README লিখুন: এটি কী করে, কীভাবে চালাতে হয়, কীভাবে কাজ করছে তা যাচাই করতে হয় এবং এর পরিচিত সীমাবদ্ধতাগুলো কী।',
          title: 'README লিখুন'
        },
        'api-endpoint': {
          body: '[resource]-এর জন্য একটি এন্ডপয়েন্ট যোগ করুন: রুট, ভ্যালিডেশন, এরর কেস এবং প্রতি কেসের জন্য একটি টেস্ট। বিদ্যমান প্যাটার্ন অনুসরণ করুন।',
          title: 'একটি এন্ডপয়েন্ট যোগ করুন'
        },
        'ui-component': {
          body: 'বিদ্যমান প্রিমিতিভ ব্যবহার করে [component] তৈরি করুন: লোডিং, এম্পটি, এরর এবং ফুল স্টেট, সাথে কিবোর্ড অ্যাক্সেস।',
          title: 'একটি UI কম্পোনেন্ট তৈরি করুন'
        },
        'sample-data': {
          body: '[entity]-এর জন্য বাস্তবসম্মত স্যাম্পল ডেটা তৈরি করুন: ২০টি রো যা সেই এজ কেসগুলোকে প্রকাশ করে যা UI-এর মোকাবিলা করতে হবে।',
          title: 'স্যাম্পল ডেটা তৈরি করুন'
        },
        'rename-across': {
          body: '[old name]-কে যেখানে যেখানে ব্যবহার করা হয়েছে সব জায়গায় [new name] করে রিনেম করুন, যার মধ্যে টেস্ট, ডক্স এবং কনফিগ অন্তর্ভুক্ত। এডিট করার আগে তালিকাটি দেখান।',
          title: 'পুরো কোডবেসে রিনেম করুন'
        },
        'extract-function': {
          body: '[block]-কে একটি টেস্টসহ নামযুক্ত ফাংশনে এক্সট্রাক্ট করুন। আচরণ অভিন্ন রাখুন এবং নাম কেন সঠিক তা জানান।',
          title: 'একটি ফাংশন এক্সট্রাক্ট করুন'
        },
        'migrate-api': {
          body: '[call site]-কে [new API]-তে মাইগ্রেট করুন। আচরণের প্রতিটি পার্থক্যের তালিকা দিন এবং প্রতিটি টেস্ট দিয়ে কভার করুন।',
          title: 'নতুন API-তে মাইগ্রেট করুন'
        },
        'update-deps': {
          body: '[dependency]-কে সর্বশেষ সামঞ্জস্যপূর্ণ ভার্সনে আপডেট করুন, চেকগুলো চালান এবং কী ভেঙেছে তা জানান এবং তা ঠিক করার ডিফটি দেখান।',
          title: 'ডিপেন্ডেন্সি আপডেট করুন'
        },
        'format-pass': {
          body: '[path]-এ ফরম্যাটারটি একটি আলাদা কমিট হিসেবে চালান যাতে পরবর্তী আসল পরিবর্তনটি পাঠযোগ্য হয়। প্রমাণ করুন যে ডিফটি শুধুমাত্র ফরম্যাটিং সংক্রান্ত।',
          title: 'শুধুমাত্র ফরম্যাটার পাস'
        },
        'tour-codebase': {
          body: 'আমাকে এই কোডবেসের একটি রিডিং ট্যুর দিন: পাঁচটি ফাইল যা এর বেশিরভাগ অংশ ব্যাখ্যা করে, সঠিক ক্রমে, প্রতিটির জন্য এক বাক্য করে।',
          title: 'কোডবেস ট্যুর'
        },
        'teach-concept': {
          body: '[related thing] সম্পর্কে আমি যা জানি তা থেকে শুরু করে আমাকে [concept] শেখান, সাথে একটি বাস্তব উদাহরণ এবং একটি সম্ভাব্য ভুল (trap)।',
          title: 'কনসেপ্টটি শেখান'
        },
        'trace-dataflow': {
          body: '[value] সিস্টেমের যেখানে প্রবেশ করে সেখান থেকে যেখানে এটি স্টোর এবং রেন্ডার হয় তা ট্রেস করুন। প্রতিটি ধাপের ফাইল এবং ফাংশনের নাম লিখুন।',
          title: 'ডেটা ফ্লো ট্রেস করুন'
        },
        'quiz-me': {
          body: '[topic]-এর উপর আমাকে পাঁচটি প্রশ্ন করে কুইজ নিন যা ক্রমান্বয়ে কঠিন হবে, তারপর যেগুলোতে আমি ভুল করব সেগুলো ব্যাখ্যা করুন।',
          title: 'আমাকে কুইজ নিন'
        },
        'reading-list': {
          body: '[topic]-এর উপর একটি সংক্ষিপ্ত রিডিং লিস্ট দিন: প্রথমে প্রাথমিক উৎসগুলো, প্রতিটির জন্য এটি কী উত্তর দেয় এবং কী দেয় না তা লিখুন।',
          title: 'একটি রিডিং লিস্ট কিউরেট করুন'
        },
        'profile-hotpath': {
          body: '[path or function] প্রোফাইল করুন এবং সংখ্যার সাথে শীর্ষ তিনটি খরচের নাম লিখুন। পরিমাপটি পুনরাবৃত্তি না হওয়া পর্যন্ত কিছু পরিবর্তন করবেন না।',
          title: 'হট পাথ প্রোফাইল করুন'
        },
        'reduce-tokens': {
          body: '[prompt or request]-এর টোকেন খরচ অর্ধেক করে ফেলুন যাতে উত্তরের পরিবর্তনকারী অংশগুলো হারিয়ে না যায়। আগের এবং পরের অবস্থা দেখান।',
          title: 'টোকেন খরচ কমান'
        },
        'cache-plan': {
          body: '[call]-এর জন্য ক্যাশ ডিজাইন করুন: কী (key), ইনভ্যালিডেশন, স্টেলনেস রিস্ক এবং একটি টেস্ট যা প্রমাণ করে যে স্টেল রিড হতে পারে না।',
          title: 'একটি ক্যাশ যোগ করুন'
        },
        'query-tuning': {
          body: '[query]-কে দ্রুততর করুন এবং আগের ও পরের প্ল্যান দেখান। যদি প্ল্যান পরিবর্তন না হয়, তবে তা জানান এবং থামুন।',
          title: 'কুয়েরি টিউন করুন'
        },
        'bundle-size': {
          body: '[bundle] কেন [size] পরিমাণ বেড়েছে তা ব্যাখ্যা করুন এবং আচরণ পরিবর্তন না করে এটি সরিয়ে ফেলুন। সাইজের পার্থক্য প্রমাণ করুন।',
          title: 'বান্ডেল ছোট করুন'
        },
        'set-tone': {
          body: 'এখন থেকে [tone, e.g. blunt and short] টোনে উত্তর দিন। কোড এবং কমিটগুলো ইংরেজিতে রাখুন।',
          title: 'টোন সেট করুন'
        },
        'set-format': {
          body: 'প্রথমে ফলাফল দিয়ে উত্তর দিন, তারপর সর্বোচ্চ তিনটি সাপোর্টিং লাইন। কোনো ভূমিকা বা শেষে কোনো সারসংক্ষেপ নয়।',
          title: 'উত্তরের ফরম্যাট সেট করুন'
        },
        'define-boundaries': {
          body: 'এই প্রজেক্টের জন্য এই নিয়মগুলো মনে রাখুন: সবসময় [do this], কখনোই [do that]। পুনরায় জিজ্ঞাসা না করেই এগুলো প্রয়োগ করুন।',
          title: 'করণীয় এবং বর্জনীয় নির্ধারণ করুন'
        },
        'remember-context': {
          body: 'এটি স্থায়ী কনটেক্সট হিসেবে স্টোর করুন: [fact]। ভবিষ্যতে জিজ্ঞাসা না করেই এটি ব্যবহার করুন।',
          title: 'এই কনটেক্সট মনে রাখুন'
        },
        'explain-my-style': {
          body: 'আমার শেষ মেসেজগুলো পড়ুন এবং আমার কাজের স্টাইল পাঁচটি পয়েন্টে বর্ণনা করুন, তারপর আমাকে জানান যে আমার সাথে খাপ খাইয়ে নিতে আপনার কী পরিবর্তন করা উচিত।',
          title: 'আমার স্টাইল পড়ুন'
        },
        'release-checklist': {
          body: '[version]-এর জন্য রিলিজ চেকলিস্ট লিখুন: কী যাচাই করা হয়েছে, কী শিপ হবে, কী ঘোষণা করা হবে এবং রোলব্যাক ট্রিগার কী।',
          title: 'রিলিজ চেকলিস্ট'
        },
        'migration-plan': {
          body: '[change]-এর জন্য মাইগ্রেশন প্ল্যান লিখুন: ধাপের ক্রম, কোনটি নিরাপদে দুইবার চালানো যায় এবং প্রতিটি পর্যায় কীভাবে যাচাই করতে হয়।',
          title: 'মাইগ্রেশন প্ল্যান'
        },
        'test-plan': {
          body: '[feature]-এর জন্য টেস্ট প্ল্যান লিখুন: গুরুত্বপূর্ণ কেসগুলো, প্রতিটির জন্য একটি টেস্ট, এবং আপনি প্রথমে কোনটি লিখবেন।',
          title: 'টেস্ট পরিকল্পনা'
        },
        'risk-register': {
          body: '[plan]-এর ঝুঁকিগুলো সম্ভাবনা, প্রভাব এবং প্রতিটির জন্য সবচেয়ে কম খরচের প্রাথমিক সংকেতসহ তালিকা করুন।',
          title: 'ঝুঁকি রেজিস্টার'
        },
        'rollback-plan': {
          body: '[change]-এর জন্য রোলব্যাক পরিকল্পনা লিখুন: ফিরে যাওয়ার সঠিক ধাপ, কোন ডেটা সংরক্ষণ করতে হবে, এবং রোলব্যাক কাজ করেছে কীভাবে প্রমাণ করবেন।',
          title: 'রোলব্যাক পরিকল্পনা'
        },
        'debug-repro': {
          body: '[bug]-এর সবচেয়ে ছোট পুনরুৎপাদন তৈরি করুন এবং এটি ব্যর্থ হচ্ছে দেখান। পুনরুৎপাদন নির্ভরযোগ্য হওয়ার আগে সমাধান করবেন না।',
          title: 'একটি পুনরুৎপাদন তৈরি করুন'
        },
        'read-stacktrace': {
          body: 'এই স্ট্যাক ট্রেসটি পড়ুন, আমাদের অন্তর্গত প্রথম ফ্রেমের নাম বলুন, এবং সেই সময়ে কোড কোন অবস্থায় ছিল বলুন।',
          title: 'স্ট্যাক ট্রেসটি পড়ুন'
        },
        'flaky-test': {
          body: '[test] কেন ফ্লেকি তা খুঁজে বের করুন: এটি কি টাইমিং, শেয়ারড স্টেট নাকি পরিবেশ? প্রমাণ দিন, তারপর কারণ ঠিক করুন।',
          title: 'একটি ফ্লেকি টেস্ট সামলান'
        },
        'env-diff': {
          body: 'যে পরিবেশে [thing] কাজ করে এবং যে পরিবেশে এটি ব্যর্থ হয় তা তুলনা করুন: সংস্করণ, পাথ, পরিবেশ ভেরিয়েবল, অনুমতি।',
          title: 'পরিবেশ তুলনা করুন'
        },
        'recover-state': {
          body: 'এই অবস্থাটি ভাঙা: [symptom]। কী এখনও অক্ষত আছে তা নির্ধারণ করুন, এর ব্যাকআপ নিন, তারপর একবারে একটি যাচাইযোগ্য ধাপে মেরামত করুন।',
          title: 'ভাঙা অবস্থা পুনরুদ্ধার করুন'
        }
      }
    }
  },
  statusStack: {
    coding: {
      clean: 'পরিষ্কার',
      review: 'পর্যালোচনা',
      close: 'বন্ধ',
      openChanges: 'পরিবর্তন খুলুন',
      openFile: 'ফাইল খুলুন',
      stage: 'স্টেজ',
      unstage: 'আনস্টেজ',
      stageAll: 'সব স্টেজ করুন',
      viewAsTree: 'ট্রি হিসেবে দেখুন',
      viewAsList: 'তালিকা হিসেবে দেখুন',
      revert: 'রিভার্ট',
      revertAll: 'সব রিভার্ট করুন',
      revertConfirm: 'এই ফাইলের পরিবর্তন বাতিল করে কমিট করা অবস্থায় ফিরিয়ে আনবেন? এটি ফেরানো যাবে না।',
      revertAllConfirm: 'সব পরিবর্তন বাতিল করে ফাইলগুলো কমিট করা অবস্থায় ফিরিয়ে আনবেন? এটি ফেরানো যাবে না।',
      staged: 'স্টেজ করা',
      noChanges: 'কোনো পরিবর্তন নেই',
      notRepo: 'git রিপোজিটরি নয়',
      noDiff: 'দেখানোর মতো কোনো diff নেই',
      scopeUncommitted: 'আনকমিটেড',
      scopeBranch: 'শাখা',
      title: 'ওয়ার্কিং ট্রি',
      noBranch: 'কোনো ব্র্যাঞ্চ নেই',
      detached: 'বিচ্ছিন্ন',
      scopeLastTurn: 'শেষ পালা',
      commit: 'কমিট',
      commitAndPush: 'কমিট ও পুশ',
      generateCommitMessage: 'কমিট বার্তা তৈরি করুন',
      stopGenerating: 'তৈরি করা থামান',
      createPr: 'PR তৈরি করুন',
      openPr: 'PR খুলুন',
      ghMissing: 'PR খুলতে GitHub CLI (`gh`) ইনস্টল করুন এবং সাইন ইন করুন',
      agentShip: 'OpenAmer-কে PR খুলতে বলুন',
      agentShipPrompt:
        'বর্তমান পরিবর্তনগুলো পর্যালোচনা করুন, স্পষ্ট conventional-commit বার্তাসহ কমিট করুন, ব্র্যাঞ্চ পুশ করুন, এবং pull request খুলুন।',
      newBranch: 'নতুন ব্র্যাঞ্চ',
      worktrees: 'ওয়ার্কট্রি',
      changed: count => `${count} পরিবর্তিত`,
      ahead: count => `${count} এগিয়ে`,
      behind: count => `${count} পিছনে`,
      commitPlaceholder: 'বার্তা (কমিট করতে ⌘↵)',
      branchOffFrom: base => `${base} থেকে নতুন শাখা`,
      switchTo: branch => `${branch}-এ স্যুইচ করুন`,
      switchFailed: branch => `${branch}-এ স্যুইচ করা যায়নি`
    },
    agents: 'এজেন্ট',
    running: 'চলছে',
    stop: 'থামান',
    dismiss: 'খারিজ করুন',
    background: count => `${count} পটভূমি`,
    subagents: count => `${count} সাব-এজেন্ট${count === 1 ? '' : 's'}`,
    todos: (done, total) => `কাজ ${done}/${total}`,
    exit: code => `বের হন ${code}`
  },
  updates: {
    stages: {
      idle: 'প্রস্তুত হচ্ছে…',
      prepare: 'প্রস্তুত হচ্ছে…',
      fetch: 'ডাউনলোড হচ্ছে…',
      pull: 'প্রায় শেষ…',
      pydeps: 'শেষ করা হচ্ছে…',
      update: 'OpenAmer আপডেট হচ্ছে…',
      rebuild: 'ডেস্কটপ অ্যাপ পুনর্নির্মাণ করা হচ্ছে…',
      restart: 'OpenAmer পুনরায় চালু হচ্ছে…',
      done: 'আপডেট সম্পন্ন',
      manual: 'আপনার টার্মিনাল থেকে আপডেট করুন',
      guiSkew: 'ডেস্কটপ অ্যাপ আপডেট করুন',
      error: 'আপডেট বিরত'
    },
    checking: 'আপডেট খোঁজা হচ্ছে…',
    checkFailedTitle: 'আপডেটের জন্য চেক করা যায়নি',
    tryAgain: 'আবার চেষ্টা করুন',
    notAvailableTitle: 'আপডেট পাওয়া যায়নি',
    unsupportedMessage: 'OpenAmer-এর এই সংস্করণটি অ্যাপের ভেতর থেকে নিজে আপডেট করতে পারবে না।',
    connectionRetry: 'আপনার সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
    latestBody: 'আপনি সর্বশেষ সংস্করণ চালাচ্ছেন।',
    latestBodyBackend: 'ব্যাকএন্ড সর্বশেষ সংস্করণ চালাচ্ছে।',
    allSetTitle: 'সব প্রস্তুত',
    availableTitle: 'নতুন আপডেট পাওয়া যাচ্ছে',
    availableBody: 'OpenAmer-এর একটি নতুন সংস্করণ ইনস্টল করার জন্য প্রস্তুত।',
    availableTitleBackend: 'ব্যাকএন্ড আপডেট পাওয়া যাচ্ছে',
    availableBodyBackend: 'সংযুক্ত OpenAmer ব্যাকএন্ডের একটি নতুনতর সংস্করণ ইনস্টল করার জন্য প্রস্তুত।',
    availableBodyNoChangelog: 'একটি নতুনতর সংস্করণ প্রস্তুত। এই ইনস্টল ধরনের জন্য রিলিজ নোট পাওয়া যায় না।',
    updateNow: 'এখন আপডেট করুন',
    maybeLater: 'পরে হয়তো',
    manualTitle: 'আপনার টার্মিনাল থেকে আপডেট করুন',
    manualBody:
      'আপনি OpenAmer কমান্ড লাইন থেকে ইনস্টল করেছেন, তাই আপডেটও সেখানেই চলে। এটি আপনার টার্মিনালে পেস্ট করুন:',
    manualPickedUp: 'পরের বার চালু করলে OpenAmer নতুন সংস্করণটি পাবে।',
    guiSkewTitle: 'ডেস্কটপ অ্যাপ আপডেট করুন',
    guiSkewBody:
      'ব্যাকএন্ড আপডেট হয়েছে, কিন্তু এই ডেস্কটপ অ্যাপ প্যাকেজ পরিবর্তিত হয়নি। মিল রাখতে OpenAmer ডেস্কটপ অ্যাপ (আপনার AppImage / .deb / .rpm) আপডেট করুন বা পুনরায় ইনস্টল করুন।',
    copy: 'কপি',
    copied: 'কপি হয়েছে',
    done: 'সম্পন্ন',
    applyingBody:
      'OpenAmer আপডেটার নিজের উইন্ডোতে কাজ নেয় এবং শেষ হলে OpenAmer স্বয়ংক্রিয়ভাবে আবার খোলে। আপডেট চলাকালীন অনুগ্রহ করে নিজে OpenAmer পুনরায় খুলবেন না।',
    applyingBodyBackend:
      'রিমোট ব্যাকএন্ড আপডেট প্রয়োগ করছে এবং পুনরায় চালু হবে। ফিরে এলে OpenAmer স্বয়ংক্রিয়ভাবে পুনরায় সংযোগ করবে।',
    applyingClose: 'আপডেট চলাকালীন এই উইন্ডোটি বন্ধ হবে, তারপর OpenAmer নিজে থেকেই আবার খুলবে।',
    errorTitle: 'আপডেট সম্পন্ন হয়নি',
    errorBody: 'চিন্তা নেই — কিছুই হারায়নি। এখন আবার চেষ্টা করতে পারেন।',
    notNow: 'এখন নয়',
    applyStatus: {
      preparing: 'ব্যাকএন্ড আপডেট হচ্ছে…',
      pulling: 'ব্যাকএন্ড আপডেট চলছে…',
      restarting: 'আপডেট লোড করতে ব্যাকএন্ড পুনরায় চালু হচ্ছে…',
      notAvailable: 'এই ব্যাকএন্ডের জন্য আপডেট উপলব্ধ নয়।',
      failed: 'ব্যাকএন্ড আপডেট ব্যর্থ হয়েছে।',
      noReturn: 'ব্যাকএন্ড আবার অনলাইনে আসেনি। আপডেটটি সম্পূর্ণ নাও হতে পারে — ব্যাকএন্ড হোস্টটি যাচাই করুন।'
    },
    appErrors: {
      updateLocked:
        'আপডেট বাতিল হয়েছে: অন্য একটি OpenAmer উইন্ডো বা openamer চালানো একটি টার্মিনাল এই ইনস্টলটি খোলা রাখছে। এটি বন্ধ করে আবার চেষ্টা করুন।',
      updateFailed: 'আপডেটটি সম্পূর্ণ হয়নি। চিন্তা নেই — কিছুই হারায়নি। এখন আবার চেষ্টা করতে পারেন।'
    },
    moreChanges: count => `+ ${count} আরও পরিবর্তন${count === 1 ? '' : 's'} অন্তর্ভুক্ত।`
  },
  install: {
    stageStates: {
      pending: 'অপেক্ষমাণ',
      running: 'ইনস্টল হচ্ছে',
      succeeded: 'সম্পন্ন',
      skipped: 'বাদ দেওয়া হয়েছে',
      failed: 'ব্যর্থ'
    },
    oneTimeTitle: 'OpenAmer একবার ইনস্টল করতে হবে',
    installCommand: 'ইনস্টল কমান্ড',
    copyCommand: 'কমান্ড কপি করুন',
    viewDocs: 'ইনস্টল ডকস দেখুন',
    installTo: 'এখানে ইনস্টল হবে',
    retryAfterRun: 'আমি এটি চালিয়েছি -- আবার চেষ্টা করুন',
    setupChoiceTitle: 'OpenAmer Desktop সেট আপ করুন',
    setupChoiceDesc:
      'এই অ্যাপটি আপনার ইতিমধ্যে চালানো একটি OpenAmer গেটওয়েতে সংযুক্ত করুন, অথবা এই কম্পিউটারে স্থানীয়ভাবে OpenAmer ইনস্টল করুন।',
    connectExistingTitle: 'বিদ্যমান OpenAmer-এ সংযুক্ত করুন',
    connectExistingShort: 'বিদ্যমানটিতে সংযুক্ত করুন',
    connectExistingDesc:
      'সেশন টোকেন বা ব্রাউজার সাইন-ইনসহ একটি রিমোট ব্যাকএন্ড ব্যবহার করুন। কোনো স্থানীয় ইনস্টল শুরু হবে না।',
    installLocalTitle: 'স্থানীয়ভাবে OpenAmer ইনস্টল করুন',
    installLocalDesc: 'OpenAmer ডাউনলোড করুন, এর Python পরিবেশ তৈরি করুন, এবং এই কম্পিউটারে ব্যাকএন্ড চালান।',
    localStartUnavailable: 'লোকাল ইনস্টলেশন শুরু করা যায়নি। OpenAmer Desktop পুনরায় চালু করে আবার চেষ্টা করুন।',
    remoteSetupTitle: 'বিদ্যমান OpenAmer-এ সংযোগ করুন',
    remoteSetupDesc: 'আপনার গেটওয়ে URL দিন। OpenAmer Desktop টোকেন বা ব্রাউজার সাইন-ইন প্রয়োজন কিনা শনাক্ত করবে।',
    remoteUrlTitle: 'গেটওয়ে URL',
    remoteUrlDesc: 'OpenAmer গেটওয়ের বেস URL ব্যবহার করুন, রিমোট হলে https:// সহ।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'গেটওয়ে প্রমাণীকরণ শনাক্ত করা হচ্ছে...',
    probeError: 'সেই OpenAmer গেটওয়েতে পৌঁছানো যায়নি।',
    identityProvider: 'আপনার পরিচয় প্রদানকারী',
    authTitle: 'প্রমাণীকরণ',
    authSignedIn: 'ব্রাউজার সাইন-ইন সম্পন্ন হয়েছে।',
    connected: 'সংযুক্ত',
    signIn: 'সাইন ইন করুন',
    enterUrlFirst: 'প্রথমে একটি গেটওয়ে URL দিন।',
    signInIncomplete: 'প্রমাণীকরণ সম্পন্ন হওয়ার আগেই সাইন-ইন উইন্ডো বন্ধ হয়ে গেছে।',
    tokenTitle: 'সেশন টোকেন',
    tokenDesc: 'রিমোট গেটওয়ের .env ফাইল থেকে সেশন টোকেন পেস্ট করুন।',
    pasteSessionToken: 'সেশন টোকেন পেস্ট করুন',
    incompleteSignInTest: 'এই OAuth-গেটেড গেটওয়ে পরীক্ষার আগে সাইন ইন করুন।',
    incompleteTokenTest: 'এই গেটওয়ে পরীক্ষা করার আগে একটি সেশন টোকেন লিখুন।',
    testConnection: 'সংযোগ পরীক্ষা করুন',
    applyRemote: 'প্রয়োগ করুন এবং পুনঃসংযোগ করুন',
    backToSetup: 'ফিরে যান',
    failedTitle: 'ইনস্টলেশন ব্যর্থ হয়েছে',
    settingUpTitle: 'OpenAmer Agent সেট আপ করা হচ্ছে',
    finishingTitle: 'শেষ করা হচ্ছে',
    failedDesc:
      'ইনস্টলের একটি ধাপ ব্যর্থ হয়েছে। Windows-এ এটি হতে পারে যদি অন্য একটি OpenAmer CLI বা ডেস্কটপ ইনস্ট্যান্স চলছে। চলমান যেকোনো OpenAmer ইনস্ট্যান্স বন্ধ করুন, তারপর আবার চেষ্টা করুন। বিস্তারিত নিচে বা সম্পূর্ণ ট্রান্সক্রিপ্টের জন্য ডেস্কটপ লগ দেখুন।',
    activeDesc:
      'এটি একবারের সেটআপ। OpenAmer ইনস্টলার নির্ভরতা ডাউনলোড করছে এবং আপনার মেশিন কনফিগার করছে। পরবর্তী লঞ্চগুলো এই ধাপটি এড়িয়ে যাবে।',
    fetchingManifest: 'ইনস্টলার ম্যানিফেস্ট আনা হচ্ছে...',
    error: 'ত্রুটি',
    hideOutput: 'ইনস্টলার আউটপুট লুকান',
    showOutput: 'ইনস্টলার আউটপুট দেখান',
    noOutput: 'এখনো কোনো আউটপুট নেই।',
    cancelling: 'বাতিল করা হচ্ছে...',
    cancelInstall: 'ইনস্টল বাতিল করুন',
    transcriptSaved: 'সম্পূর্ণ ট্রান্সক্রিপ্ট সংরক্ষিত হয়েছে:',
    copiedOutput: 'কপি হয়েছে!',
    copyOutput: 'আউটপুট কপি করুন',
    reloadRetry: 'পুনঃলোড করুন এবং আবার চেষ্টা করুন',
    unsupportedDesc: platform =>
      `${platform}-এ স্বয়ংক্রিয় প্রথম-লঞ্চ ইনস্টল এখনো উপলব্ধ নয়। টার্মিনাল খুলুন এবং নিচের কমান্ডটি চালান, তারপর এই অ্যাপটি পুনরায় চালু করুন। পরবর্তী লঞ্চগুলো এই ধাপটি বাদ দেবে।`,
    authNeedsOauth: provider => `এই গেটওয়ে টেস্ট করার আগে ${provider}-এ সাইন ইন করুন।`,
    signInWith: provider => `${provider} দিয়ে সাইন ইন করুন`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}-এ সংযুক্ত`,
    progress: (completed, total) => `${completed}/${total} ধাপ সম্পূর্ণ`,
    currentStage: stage => ` -- এখন: ${stage}`,
    lines: count => `${count} লাইন${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'চলুন আপনাকে OpenAmer Agent-এ সেটআপ করি',
    headerDesc: 'চ্যাট শুরু করতে একটি মডেল প্রোভাইডার সংযুক্ত করুন। বেশিরভাগ বিকল্পে এক ক্লিক লাগে।',
    preparingInstall: 'OpenAmer ইনস্টল সম্পন্ন করছে। প্রথম রানে সাধারণত এক মিনিটের কম সময় লাগে।',
    starting: 'OpenAmer শুরু হচ্ছে…',
    lookingUpProviders: 'প্রোভাইডার খোঁজা হচ্ছে...',
    collapse: 'সংকুচিত করুন',
    otherProviders: 'অন্যান্য প্রোভাইডার',
    haveApiKey: 'আমার একটি API key আছে',
    chooseLater: 'আমি পরে একটি প্রোভাইডার বেছে নেব',
    recommended: 'প্রস্তাবিত',
    connected: 'সংযুক্ত',
    featuredPitch: 'একটি সাবস্ক্রিপশন, 300+ ফ্রন্টিয়ার মডেল — OpenAmer চালানোর প্রস্তাবিত উপায়',
    fireworksPitch: 'সরাসরি মডেল API — Fireworks-হোস্টেড ফ্রন্টিয়ার মডেল',
    openRouterPitch: 'একটি কী, শত শত মডেল — একটি নির্ভরযোগ্য ডিফল্ট',
    apiKeyOptions: {
      fireworks: {
        short: 'সরাসরি মডেল API',
        description: 'Fireworks AI-হোস্টেড মডেলগুলিতে সরাসরি অ্যাক্সেস।'
      },
      openrouter: {
        short: 'একটি কী, অনেক মডেল',
        description: 'একটি একক কী-এর পিছনে শত শত মডেল হোস্ট করে। নতুন ইনস্টলের জন্য ভালো ডিফল্ট।'
      },
      openai: {
        short: 'GPT-শ্রেণির মডেল',
        description: 'OpenAI মডেলগুলিতে সরাসরি অ্যাক্সেস।'
      },
      gemini: {
        short: 'জেমিনি মডেল',
        description: 'Google জেমিনি মডেলগুলিতে সরাসরি অ্যাক্সেস।'
      },
      xai: {
        short: 'গ্রোক মডেল',
        description: 'xAI গ্রোক মডেলগুলিতে সরাসরি অ্যাক্সেস।'
      },
      local: {
        short: 'স্ব-হোস্টেড',
        description:
          'OpenAmer-কে একটি স্থানীয় বা স্ব-হোস্টেড OpenAI-সামঞ্জস্যপূর্ণ এন্ডপয়েন্টে (vLLM, llama.cpp, Ollama, ইত্যাদি) নির্দেশ করুন।'
      }
    },
    copyAuthCode: 'অনুমোদন কোডটি কপি করুন এবং নিচে পেস্ট করুন।',
    pasteAuthCode: 'অনুমোদন কোড পেস্ট করুন',
    reopenAuthPage: 'অনুমোদন পৃষ্ঠা আবার খুলুন',
    reopenSignInPage: 'সাইন-ইন পৃষ্ঠা আবার খুলুন',
    waitingAuthorize: 'আপনার অনুমোদনের জন্য অপেক্ষা করা হচ্ছে...',
    signedIn: 'আমি সাইন ইন করেছি',
    reopenVerification: 'যাচাইকরণ পৃষ্ঠা আবার খুলুন',
    copy: 'কপি',
    defaultModel: 'ডিফল্ট মডেল',
    freeTier: 'ফ্রি টিয়ার',
    pro: 'প্রো',
    free: 'ফ্রি',
    change: 'পরিবর্তন',
    startChatting: 'শুরু করুন',
    backToSignIn: 'সাইন ইন-এ ফিরে যান',
    getKey: 'একটি কী নিন',
    replaceCurrent: 'বর্তমান মান প্রতিস্থাপন করুন',
    pasteApiKey: 'API কী পেস্ট করুন',
    localApiKeyPlaceholder: 'API কী (ঐচ্ছিক — শুধুমাত্র যদি আপনার এন্ডপয়েন্টের একটি প্রয়োজন হয়)',
    couldNotSave: 'ক্রেডেনশিয়াল সংরক্ষণ করা যায়নি।',
    connecting: 'সংযোগ করা হচ্ছে',
    update: 'আপডেট',
    flowSubtitles: {
      pkce: 'সাইন ইন করতে আপনার ব্রাউজার খোলে, তারপর এখানে চালিয়ে যায়',
      device_code: 'আপনার ব্রাউজারে একটি যাচাইকরণ পৃষ্ঠা খোলে — OpenAmer স্বয়ংক্রিয়ভাবে সংযোগ করে',
      external: 'আপনার টার্মিনালে একবার সাইন ইন করুন, তারপর চ্যাটে ফিরে আসুন'
    },
    signInFailed: 'সাইন-ইন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।',
    pickDifferentProvider: 'একটি ভিন্ন প্রদানকারী বেছে নিন',
    authorizeThere: 'সেখানে OpenAmer অনুমোদন করুন।',
    startingSignIn: provider => `${provider}-এর জন্য সাইন-ইন শুরু হচ্ছে...`,
    verifyingCode: provider => `আপনার কোড ${provider}-এর সাথে যাচাই করা হচ্ছে...`,
    connectedProvider: provider => `${provider} সংযুক্ত`,
    connectedPicking: provider => `${provider} সংযুক্ত। ডিফল্ট মডেল বেছে নেওয়া হচ্ছে...`,
    signInWith: provider => `${provider} দিয়ে সাইন ইন করুন`,
    openedBrowser: provider => `আমরা আপনার ব্রাউজারে ${provider} খুলেছি।`,
    autoBrowser: provider =>
      `আমরা আপনার ব্রাউজারে ${provider} খুলেছি। সেখানে OpenAmer অনুমোদন করুন এবং আপনি স্বয়ংক্রিয়ভাবে সংযুক্ত হবেন — কপি বা পেস্ট করার কিছু নেই।`,
    externalPending: provider =>
      `${provider} নিজস্ব CLI-র মাধ্যমে সাইন ইন করে। একটি টার্মিনালে এই কমান্ডটি চালান, তারপর ফিরে আসুন এবং "আমি সাইন ইন করেছি" বেছে নিন:`,
    deviceCodeOpened: provider => `আমরা আপনার ব্রাউজারে ${provider} খুলেছি। সেখানে এই কোডটি লিখুন:`,
    price: (input, output) => `প্রতি Mtok-এ ${input} ইন / ${output} আউট`,
    docs: provider => `${provider} ডক্স`
  },
  modelPicker: {
    title: 'মডেল পরিবর্তন করুন',
    current: 'বর্তমান:',
    unknown: '(অজানা)',
    search: 'প্রদানকারী ও মডেল ফিল্টার করুন...',
    noModels: 'কোনো মডেল পাওয়া যায়নি।',
    addProvider: 'প্রদানকারী যোগ করুন',
    loadFailed: 'মডেল লোড করা যায়নি',
    noAuthenticatedProviders: 'কোনো প্রমাণীকৃত প্রোভাইডার নেই।',
    pro: 'প্রো',
    proNeedsSubscription: 'প্রো মডেলের জন্য একটি পেইড OpenAmer সাবস্ক্রিপশন প্রয়োজন।',
    free: 'ফ্রি',
    freeTier: 'ফ্রি টিয়ার',
    priceTitle: 'প্রতি মিলিয়ন টোকেনের ইনপুট / আউটপুট মূল্য',
    wasPrice: 'ছিল'
  },
  modelVisibility: {
    title: 'মডেল',
    search: 'মডেল খুঁজুন',
    noAuthenticatedProviders: 'কোনো প্রমাণীকৃত প্রোভাইডার নেই।',
    addProvider: 'প্রোভাইডার যোগ করুন…'
  },
  shell: {
    windowControls: 'উইন্ডো নিয়ন্ত্রণ',
    paneControls: 'প্যান নিয়ন্ত্রণ',
    appControls: 'অ্যাপ নিয়ন্ত্রণ',
    modelMenu: {
      search: 'মডেল খুঁজুন',
      noModels: 'কোনো মডেল পাওয়া যায়নি',
      editModels: 'মডেল সম্পাদনা…',
      refreshModels: 'মডেল রিফ্রেশ করুন',
      fast: 'দ্রুত'
    },
    modelOptions: {
      noOptions: 'এই মডেলের জন্য কোনো বিকল্প নেই',
      options: 'বিকল্প',
      thinking: 'চিন্তা',
      fast: 'দ্রুত',
      effort: 'প্রচেষ্টা',
      minimal: 'ন্যূনতম',
      low: 'নিম্ন',
      medium: 'মধ্যম',
      high: 'উচ্চ',
      xhigh: 'অতিরিক্ত উচ্চ',
      max: 'সর্বোচ্চ',
      ultra: 'আল্ট্রা',
      updateFailed: 'মডেল অপশন আপডেট ব্যর্থ হয়েছে',
      fastFailed: 'দ্রুত মোড আপডেট ব্যর্থ হয়েছে'
    },
    gatewayMenu: {
      gateway: 'গেটওয়ে',
      connected: 'সংযুক্ত',
      connecting: 'সংযুক্ত হচ্ছে',
      offline: 'অফলাইন',
      inferenceReady: 'ইনফারেন্স প্রস্তুত',
      inferenceNotReady: 'ইনফারেন্স প্রস্তুত নয়',
      checkingInference: 'ইনফারেন্স যাচাই হচ্ছে',
      disconnected: 'সংযুক্ত নয়',
      openSystem: 'সিস্টেম প্যানেল খুলুন',
      recentActivity: 'সাম্প্রতিক কার্যকলাপ',
      viewAllLogs: 'সব লগ দেখুন →',
      messagingPlatforms: 'মেসেজিং প্ল্যাটফর্ম',
      connection: label => `সংযোগ: ${label}`
    },
    approvalMode: {
      title: 'অনুমোদন মোড',
      manual: 'ম্যানুয়াল',
      manualDescription: 'অনুমোদন প্রয়োজন এমন কাজের আগে জিজ্ঞাসা করুন',
      smart: 'স্মার্ট',
      smartDescription: 'কাজ স্বয়ংক্রিয়ভাবে মূল্যায়ন করে প্রয়োজন হলে জিজ্ঞাসা করুন',
      off: 'বন্ধ',
      offDescription: 'অনুমোদন প্রম্পট ছাড়াই চালান',
      ariaLabel: mode => `অনুমোদন মোড: ${mode}`
    },
    statusbar: {
      unknown: 'অজানা',
      restart: 'রিস্টার্ট',
      update: 'আপডেট',
      updateInProgress: 'আপডেট চলছে',
      closeCommandCenter: 'কমান্ড সেন্টার বন্ধ করুন',
      openCommandCenter: 'কমান্ড সেন্টার খুলুন',
      showTerminal: 'টার্মিনাল দেখান',
      hideTerminal: 'টার্মিনাল লুকান',
      gateway: 'গেটওয়ে',
      gatewayReady: 'প্রস্তুত',
      gatewayNeedsSetup: 'সেটআপ প্রয়োজন',
      gatewayChecking: 'যাচাই চলছে',
      gatewayConnecting: 'সংযোগ হচ্ছে',
      gatewayOffline: 'অফলাইন',
      gatewayRestarting: 'পুনরায় চালু হচ্ছে…',
      gatewayTitle: 'OpenAmer ইনফারেন্স গেটওয়ে স্ট্যাটাস',
      agents: 'এজেন্ট',
      closeAgents: 'এজেন্ট বন্ধ করুন',
      openAgents: 'এজেন্ট খুলুন',
      cron: 'ক্রন',
      openCron: 'ক্রন জব খুলুন',
      webhooks: 'ওয়েবহুক',
      openWebhooks: 'ওয়েবহুক খুলুন',
      starmap: 'মেমরি গ্রাফ',
      openStarmap: 'মেমরি গ্রাফ খুলুন',
      turnRunning: 'চলছে',
      currentTurnElapsed: 'বর্তমান টার্ন অতিবাহিত',
      contextUsage: 'প্রসঙ্গ ব্যবহার',
      contextUsagePanel: {
        categories: {
          conversation: 'কথোপকথন',
          memory: 'মেমোরি',
          rules: 'নিয়ম',
          skills: 'দক্ষতা',
          subagent_definitions: 'সাবএজেন্ট সংজ্ঞা',
          system_prompt: 'সিস্টেম প্রম্পট',
          tool_definitions: 'টুল সংজ্ঞা',
          mcp: 'MCP'
        },
        empty: 'এখনও কোনো প্রসঙ্গ ডেটা নেই',
        loading: 'ব্রেকডাউন লোড হচ্ছে…',
        title: 'প্রসঙ্গ ব্যবহার',
        percentFull: percent => `${percent}% পূর্ণ`,
        tokenSummary: (used, max) => `${used} / ${max} টোকেন`
      },
      openContextUsage: 'প্রসঙ্গ ব্যবহারের ব্রেকডাউন খুলুন',
      session: 'সেশন',
      runtimeSessionElapsed: 'রানটাইম সেশন অতিবাহিত',
      yoloOn:
        'YOLO চালু — বিপজ্জনক কমান্ড স্বয়ংক্রিয়ভাবে অনুমোদন করছে। বন্ধ করতে ক্লিক করুন। Shift+click এটি বিশ্বব্যাপী টগল করে।',
      yoloOff:
        'YOLO বন্ধ — বিপজ্জনক কমান্ড স্বয়ংক্রিয়ভাবে অনুমোদন করতে ক্লিক করুন। Shift+click এটি বিশ্বব্যাপী টগল করে।',
      modelNone: 'কোনোটি নয়',
      noModel: 'কোনো মডেল নেই',
      switchModel: 'মডেল পরিবর্তন করুন',
      openModelPicker: 'মডেল পিকার খুলুন',
      modelPinned: 'আপনার পিন করা; নতুন চ্যাটে সেটিংসের ডিফল্টের বদলে এটি ব্যবহৃত হবে',
      commitsBehind: (count, branch) => `${count} কমিট${count === 1 ? '' : 's'} ${branch}-এর পেছনে`,
      desktopVersion: version => `OpenAmer ডেস্কটপ v${version}`,
      backendVersion: version => `ব্যাকএন্ড v${version}`,
      clientLabel: version => `ক্লায়েন্ট v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `রিমোট: ${host}`,
      connectionCloud: host => `ক্লাউড: ${host}`,
      connectionCloudTooltip: host => `OpenAmer ক্লাউডে ${host}-এ সংযুক্ত · পরিচালনার জন্য ক্লিক করুন`,
      connectionSshTooltip: host => `SSH-এর মাধ্যমে ${host}-এ সংযুক্ত · পরিচালনার জন্য ক্লিক করুন`,
      connectionRemoteTooltip: host => `রিমোট ব্যাকএন্ড ${host}-এ সংযুক্ত · পরিচালনার জন্য ক্লিক করুন`,
      backendLabel: version => `ব্যাকএন্ড v${version}`,
      commit: sha => `কমিট ${sha}`,
      branch: branch => `শাখা ${branch}`,
      subagents: count => `${count} সাব-এজেন্ট${count === 1 ? '' : 's'}`,
      failed: count => `${count} ব্যর্থ`,
      running: count => `${count} চলছে`,
      modelTitle: (provider, model) => `মডেল · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'ডান সাইডবার',
    panelsAria: 'ডান সাইডবার প্যানেল',
    files: 'ফাইল সিস্টেম',
    terminal: 'টার্মিনাল',
    noFolderSelected: 'কোনো ফোল্ডার নির্বাচিত নেই',
    changeCwdTitle: 'ওয়ার্কিং ডিরেক্টরি পরিবর্তন করুন',
    remotePickerTitle: 'রিমোট ফোল্ডার নির্বাচন করুন',
    remotePickerDescription: 'সংযুক্ত ব্যাকএন্ডে ফোল্ডার ব্রাউজ করুন।',
    remotePickerSelect: 'ফোল্ডার নির্বাচন করুন',
    openFolder: 'ফোল্ডার খুলুন',
    refreshTree: 'ট্রি রিফ্রেশ করুন',
    collapseAll: 'সব ফোল্ডার সংকুচিত করুন',
    previewUnavailable: 'প্রিভিউ উপলব্ধ নয়',
    noProjectTitle: 'কোনো প্রকল্প নেই',
    noProjectBody: 'ফাইল ব্রাউজ ও পরিবর্তন পর্যালোচনা করতে একটি প্রকল্প খুলুন।',
    noProjectOpen: 'কোনো প্রকল্প খোলা নেই',
    noDiffs: 'কোনো ডিফ নেই',
    unreadableTitle: 'পড়া যায় না',
    emptyTitle: 'খালি',
    emptyBody: 'এই ফোল্ডারটি খালি।',
    treeErrorTitle: 'ট্রি ত্রুটি',
    treeErrorBody: 'এই ফোল্ডারটি রেন্ডার করতে ফাইল ট্রি-তে ত্রুটি হয়েছে।',
    tryAgain: 'আবার চেষ্টা করুন',
    loadingTree: 'ফাইল ট্রি লোড হচ্ছে',
    loadingFiles: 'ফাইল লোড হচ্ছে',
    terminalHide: 'টার্মিনাল লুকান',
    terminalsAria: 'টার্মিনাল',
    terminalNew: 'নতুন টার্মিনাল',
    terminalCloseOthers: 'অন্যগুলো বন্ধ করুন',
    terminalCloseAll: 'সব বন্ধ করুন',
    addToChat: 'চ্যাটে যোগ করুন',
    folderTip: cwd => `${cwd} — ফোল্ডার পরিবর্তনের জন্য ক্লিক করুন`,
    couldNotPreview: path => `প্রিভিউ করা যায়নি ${path}`,
    unreadableBody: error => `এই ফোল্ডারটি পড়া যায়নি (${error})।`
  },
  preview: {
    tab: 'প্রিভিউ',
    closeOthers: 'অন্যগুলো বন্ধ করুন',
    closeToRight: 'ডানদিকেরগুলো বন্ধ করুন',
    closeAll: 'সব বন্ধ করুন',
    closePane: 'প্রিভিউ প্যান বন্ধ করুন',
    loading: 'প্রিভিউ লোড হচ্ছে',
    unavailable: 'প্রিভিউ উপলব্ধ নয়',
    opening: 'খোলা হচ্ছে...',
    hide: 'লুকান',
    openPreview: 'প্রিভিউ খুলুন',
    openInBrowser: 'ব্রাউজারে খুলুন',
    sourceLineTitle: 'নির্বাচন করতে ক্লিক করুন · বাড়াতে shift-ক্লিক · কম্পোজারে ড্র্যাগ করুন',
    source: 'সোর্স',
    renderedPreview: 'প্রিভিউ',
    diff: 'ডিফ',
    unknownSize: 'অজানা আকার',
    binaryTitle: 'এটি বাইনারি ফাইলের মতো দেখাচ্ছে',
    largeTitle: 'এই ফাইলটি বড়',
    previewAnyway: 'তবুও প্রিভিউ করুন',
    truncated: 'প্রথম 512 KB দেখানো হচ্ছে।',
    noInlineTitle: 'ইনলাইন প্রিভিউ নেই',
    edit: 'সম্পাদনা',
    editing: 'সম্পাদনা চলছে',
    unsavedChanges: 'অসংরক্ষিত পরিবর্তন',
    diskChangedTitle: 'ডিস্কে ফাইল পরিবর্তিত হয়েছে',
    diskChangedBody:
      'আপনি এটি খোলার পর থেকে ফাইলটি পরিবর্তিত হয়েছে। আপনার সংস্করণ দিয়ে এটি ওভাররাইট করবেন, নাকি আপনার সম্পাদনা বাতিল করে পুনরায় লোড করবেন?',
    overwrite: 'ওভাররাইট করুন',
    discardReload: 'বাতিল করে পুনরায় লোড করুন',
    console: {
      deselect: 'এন্ট্রি অনির্বাচন করুন',
      select: 'এন্ট্রি নির্বাচন করুন',
      copyFailed: 'কনসোল আউটপুট কপি করা যায়নি',
      copyEntry: 'এই এন্ট্রি কপি করুন',
      sendEntry: 'এই এন্ট্রি চ্যাটে পাঠান',
      resize: 'প্রিভিউ কনসোলের আকার পরিবর্তন করুন',
      title: 'প্রিভিউ কনসোল',
      sendToChat: 'চ্যাটে পাঠান',
      copySelected: 'নির্বাচিতগুলো ক্লিপবোর্ডে কপি করুন',
      copyAll: 'সব ক্লিপবোর্ডে কপি করুন',
      copy: 'কপি',
      clear: 'পরিষ্কার করুন',
      empty: 'এখনও কোনো কনসোল বার্তা নেই।',
      promptHeader: 'প্রিভিউ কনসোল:',
      sentTitle: 'চ্যাটে পাঠানো হয়েছে',
      messages: count => `${count} কনসোল বার্তা`,
      selected: count => `${count} নির্বাচিত`,
      sentMessage: count => `${count} লগ এন্ট্রি${count === 1 ? 'y' : 'ies'} কম্পোজারে যোগ করা হয়েছে`
    },
    web: {
      appFailedToBoot: 'প্রিভিউ অ্যাপ চালু হতে ব্যর্থ হয়েছে',
      serverNotFound: 'সার্ভার পাওয়া যায়নি',
      failedToLoad: 'প্রিভিউ লোড হতে ব্যর্থ হয়েছে',
      tryAgain: 'আবার চেষ্টা করুন',
      restarting: 'OpenAmer পুনরায় চালু হচ্ছে...',
      askRestart: 'OpenAmer-কে সার্ভার পুনরায় চালু করতে বলুন',
      restartingTitle: 'প্রিভিউ সার্ভার পুনরায় চালু হচ্ছে',
      restartingMessage: 'OpenAmer ব্যাকগ্রাউন্ডে কাজ করছে। অগ্রগতির জন্য প্রিভিউ কনসোল দেখুন।',
      restartFailed: 'সার্ভার পুনরায় চালু করা ব্যর্থ হয়েছে',
      hideConsole: 'প্রিভিউ কনসোল লুকান',
      showConsole: 'প্রিভিউ কনসোল দেখান',
      hideDevTools: 'প্রিভিউ ডেভটুলস লুকান',
      openDevTools: 'প্রিভিউ ডেভটুলস খুলুন',
      unknownError: 'অজানা ত্রুটি',
      restartedTitle: 'প্রিভিউ সার্ভার পুনরায় চালু হয়েছে',
      reloadingNow: 'এখন প্রিভিউ পুনরায় লোড করা হচ্ছে।',
      restartFailedTitle: 'প্রিভিউ পুনরায় চালু করা ব্যর্থ হয়েছে',
      restartFailedMessage: 'OpenAmer সার্ভার পুনরায় চালু করতে পারেনি।',
      stillWorking:
        'OpenAmer এখনও কাজ করছে, কিন্তু পুনরায় চালুর ফলাফল এখনও আসেনি। সার্ভার কমান্ডটি ফোরগ্রাউন্ডে চলছে হতে পারে।',
      workspaceReloading: 'ওয়ার্কস্পেস পরিবর্তিত হয়েছে, প্রিভিউ পুনরায় লোড করা হচ্ছে',
      moduleMimeDescription:
        'মডিউল স্ক্রিপ্টগুলো ভুল MIME টাইপে পরিবেশন করা হচ্ছে। এর অর্থ সাধারণত একটি স্ট্যাটিক ফাইল সার্ভার প্রকল্পের ডেভ সার্ভারের পরিবর্তে একটি Vite/React অ্যাপ পরিবেশন করছে।',
      unreachableDescription: 'প্রিভিউ পৃষ্ঠায় পৌঁছানো যায়নি।',
      fallbackTitle: 'প্রিভিউ',
      lookingRestart: taskId => `OpenAmer একটি প্রিভিউ সার্ভার খুঁজছে রিস্টার্ট করার জন্য (${taskId})`,
      startRestartFailed: message => `সার্ভার রিস্টার্ট শুরু করা যায়নি: ${message}`,
      finishedRestarting: message => `OpenAmer প্রিভিউ সার্ভার রিস্টার্ট করা শেষ করেছে${message ? `: ${message}` : ''}`,
      failedRestarting: message => `সার্ভার রিস্টার্ট ব্যর্থ: ${message}`,
      fileChanged: url => `ফাইল পরিবর্তিত, প্রিভিউ পুনরায় লোড করা হচ্ছে: ${url}`,
      filesChanged: (count, url) => `${count} ফাইল পরিবর্তন, প্রিভিউ পুনরায় লোড করা হচ্ছে: ${url}`,
      watchFailed: message => `প্রিভিউ ফাইল নজরদারি করা যায়নি: ${message}`,
      loadFailedConsole: (code, message) => `লোড ব্যর্থ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `খুলুন ${url}`
    },
    closeTab: label => `বন্ধ করুন ${label}`,
    linkHint: 'প্রিভিউ প্যানের জন্য ⌘/Ctrl-click',
    binaryBody: label => `${label} প্রিভিউ করলে অপঠনীয় টেক্সট দেখানো যেতে পারে।`,
    largeBody: (label, size) => `${label} হল ${size}। OpenAmer শুধু প্রথম 512 KB দেখাবে।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} এখনও প্রসঙ্গ হিসেবে সংযুক্ত করা যাবে।`,
    saveFailed: message => `সংরক্ষণ করা যায়নি: ${message}`
  },
  zones: {
    showHeader: 'হেডার দেখান',
    hideHeader: 'হেডার লুকান',
    minimize: 'মিনিমাইজ করুন',
    restore: 'পুনরুদ্ধার করুন',
    closeRunningTitle: 'চলমান ট্যাব বন্ধ করবেন?',
    closeRunningBody:
      'এই চ্যাটটি এখনও কাজ করছে (অথবা আপনার ইনপুটের জন্য অপেক্ষা করছে)। ট্যাবটি বন্ধ করলে এটি লুকিয়ে যাবে — সেশনটি তার অগ্রগতি সংরক্ষণ করে এবং সাইডবার থেকে আবার খোলা যাবে।',
    closeRunningConfirm: 'ট্যাব বন্ধ করুন',
    closeOthers: 'অন্যগুলো বন্ধ করুন',
    closeToRight: 'ডানদিকেরগুলো বন্ধ করুন',
    closeAll: 'সব বন্ধ করুন',
    newSessionTab: 'নতুন সেশন ট্যাব',
    dirUp: 'উপরে',
    dirDown: 'নিচে',
    dirLeft: 'বাঁয়ে',
    dirRight: 'ডানে',
    pluginDisabledBody: 'প্যানটি ফিরিয়ে আনতে সেটিংস → প্লাগইনে এটি আবার সক্ষম করুন।',
    editTitle: 'লেআউট',
    editHint: 'একটি লেআউট বাছুন, বা জোনের মধ্যে প্যান টেনে আনুন। বিভক্ত করতে একটি জোনে রাইট-ক্লিক করুন।',
    reset: 'রিসেট',
    templates: 'টেমপ্লেট',
    custom: 'কাস্টম',
    newGridLayout: 'নতুন গ্রিড লেআউট',
    saveCurrentAs: 'বর্তমান বিন্যাস টেমপ্লেট হিসেবে সংরক্ষণ করুন',
    nameLayoutPlaceholder: 'এই লেআউটের নাম দিন…',
    zoneEditorTitle: 'জোন এডিটর',
    editorHintPre: 'ভাগ করতে ক্লিক করুন ·',
    editorHintPost: 'লাইন উল্টায় · জোনের উপর টেনে একত্র করুন · শেয়ার করা প্রান্ত টেনে আকার বদলান',
    templateColumns: 'কলাম',
    templateRows: 'সারি',
    templateGrid: 'গ্রিড',
    templatePriority: 'অগ্রাধিকার',
    saveApply: 'সংরক্ষণ ও প্রয়োগ',
    notExpressible: 'এই বিন্যাসটি পরস্পর আলিঙ্গিত (পিনহুইল) — এখনও নেস্টেড স্প্লিট হিসেবে প্রকাশযোগ্য নয়',
    split: dir => `বিভাজন ${dir}`,
    move: dir => `স্থানান্তর ${dir}`,
    pluginDisabled: pluginId => `প্লাগইন "${pluginId}" নিষ্ক্রিয়`,
    missingPane: paneId => `পেন অনুপস্থিত: ${paneId}`,
    deletePreset: name => `মুছুন ${name}`,
    zoneTag: index => `জোন ${index}`,
    mergeZones: count => `${count} জোন একত্রিত করুন`,
    customZoneName: count => `কাস্টম ${count}-জোন`,
    layoutNamePlaceholder: fallback => `লেআউট নাম (${fallback})`,
    zoneCount: count => `${count} জোন`
  },
  assistant: {
    thread: {
      loadingSession: 'সেশন লোড হচ্ছে',
      showEarlier: 'আগের বার্তা দেখান',
      loadingResponse: 'OpenAmer একটি উত্তর লোড করছে',
      thinking: 'ভাবছে',
      copy: 'কপি',
      refresh: 'রিফ্রেশ',
      moreActions: 'আরও ক্রিয়া',
      branchNewChat: 'নতুন চ্যাটে শাখা',
      dismissError: 'ত্রুটি খারিজ করুন',
      readAloudFailed: 'উচ্চস্বরে পড়া ব্যর্থ হয়েছে',
      preparingAudio: 'অডিও প্রস্তুত হচ্ছে...',
      stopReading: 'পড়া থামান',
      readAloud: 'উচ্চস্বরে পড়ুন',
      editMessage: 'বার্তা সম্পাদনা করুন',
      expandMessage: 'বার্তা প্রসারিত করুন',
      scrollToBottom: 'নিচে স্ক্রল করুন',
      stop: 'থামান',
      restorePrevious: 'আগের চেকপয়েন্ট পুনরুদ্ধার করুন',
      restoreCheckpoint: 'চেকপয়েন্ট পুনরুদ্ধার করুন',
      restoreFromHere: 'চেকপয়েন্ট পুনরুদ্ধার করুন — এই প্রম্পট থেকে আবার চালান',
      restoreTitle: 'এই চেকপয়েন্টে পুনরুদ্ধার করবেন?',
      restoreBody: 'এই প্রম্পটের পরের সবকিছু কথোপকথন থেকে সরানো হবে, এবং প্রম্পট এখান থেকে আবার চালানো হবে।',
      restoreConfirm: 'পুনরুদ্ধার ও আবার চালান',
      restoreNext: 'পরের চেকপয়েন্ট পুনরুদ্ধার করুন',
      goForward: 'সামনে যান',
      sendEdited: 'সম্পাদিত বার্তা পাঠান',
      attachingFile: 'সংযুক্ত করা হচ্ছে…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `আজ, ${time}`,
      yesterday: time => `গতকাল, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer গেটওয়ে সংযুক্ত নয়',
      sendFailed: 'অনুমোদনের প্রতিক্রিয়া পাঠানো যায়নি',
      run: 'চালান',
      command: 'কমান্ড',
      moreOptions: 'আরও অনুমোদন বিকল্প',
      allowSession: 'এই সেশন অনুমোদন করুন',
      alwaysAllowMenu: 'সর্বদা অনুমোদন…',
      jumpToApproval: 'অনুমোদন প্রয়োজন',
      reject: 'প্রত্যাখ্যান করুন',
      alwaysTitle: 'এই কমান্ডটি সর্বদা অনুমোদন করবেন?',
      alwaysAllow: 'সর্বদা অনুমোদন',
      alwaysDescription: pattern =>
        `এটি আপনার স্থায়ী অনুমোদন তালিকায় “${pattern}” প্যাটার্ন যোগ করবে (~/.openamer/config.yaml)। OpenAmer এই সেশনে বা ভবিষ্যতে এই ধরনের কমান্ডের জন্য আবার জিজ্ঞাসা করবে না।`
    },
    clarify: {
      notReady: 'স্পষ্টিকরণ অনুরোধ এখনও প্রস্তুত নয়',
      gatewayDisconnected: 'OpenAmer গেটওয়ে সংযুক্ত নয়',
      sendFailed: 'স্পষ্টিকরণের প্রতিক্রিয়া পাঠানো যায়নি',
      loadingQuestion: 'প্রশ্ন লোড হচ্ছে…',
      other: 'অন্যান্য (আপনার উত্তর লিখুন)',
      placeholder: 'আপনার উত্তর লিখুন…',
      skip: 'এড়িয়ে যান',
      skipped: 'এড়িয়ে যাওয়া হয়েছে',
      continueLabel: 'চালিয়ে যান',
      lateAnswerTip: 'এই উত্তরটি ফলো-আপ বার্তা হিসেবে খসড়া করুন',
      lateAnswerHint: 'এই প্রম্পট আর অপেক্ষা করছে না। ফলো-আপ বার্তা হিসেবে খসড়া করতে একটি বিকল্প বেছে নিন।',
      lateAnswer: (question, choice) => `রিঃ "${question}" — আমার উত্তর: ${choice}`
    },
    tool: {
      code: 'কোড',
      copyCode: 'কোড কপি করুন',
      renderingImage: 'ছবি রেন্ডার হচ্ছে',
      copyOutput: 'আউটপুট কপি করুন',
      copyCommand: 'কমান্ড কপি করুন',
      copyContent: 'কনটেন্ট কপি করুন',
      copyUrl: 'URL কপি করুন',
      copyResults: 'ফলাফল কপি করুন',
      copyQuery: 'কোয়েরি কপি করুন',
      copyFile: 'ফাইল কপি করুন',
      copyPath: 'পাথ কপি করুন',
      outputAlt: 'টুল আউটপুট',
      rawResponse: 'কাঁচা প্রতিক্রিয়া',
      copyActivity: 'কার্যকলাপ কপি করুন',
      recoveredOne: '১টি ব্যর্থ ধাপের পর পুনরুদ্ধার',
      failedOne: '১টি ধাপ ব্যর্থ হয়েছে',
      statusRunning: 'চলছে',
      statusError: 'ত্রুটি',
      statusRecovered: 'পুনরুদ্ধার হয়েছে',
      statusDone: 'সম্পন্ন',
      actions: {
        read: 'পড়া হয়েছে',
        reading: 'পড়ছে',
        opened: 'খোলা হয়েছে',
        opening: 'খুলছে',
        failedToOpen: 'খুলতে ব্যর্থ',
        searched: 'অনুসন্ধান হয়েছে',
        searching: 'অনুসন্ধান করছে',
        ran: 'চালানো হয়েছে',
        running: 'চলছে',
        ranCode: 'কোড চালানো হয়েছে',
        runningCode: 'স্ক্রিপ্টিং'
      },
      prefixes: {
        browser: 'ব্রাউজার',
        web: 'ওয়েব'
      },
      titles: {
        browser_click: {
          done: 'পৃষ্ঠা উপাদানে ক্লিক হয়েছে',
          pending: 'পৃষ্ঠা উপাদানে ক্লিক করছে',
          pendingAction: 'ক্লিক করছে'
        },
        browser_fill: {
          done: 'ফর্ম ক্ষেত্র পূরণ হয়েছে',
          pending: 'ফর্ম ক্ষেত্র পূরণ করছে',
          pendingAction: 'পূরণ করা হচ্ছে'
        },
        browser_navigate: {
          done: 'পৃষ্ঠা খোলা হয়েছে',
          pending: 'পৃষ্ঠা খোলা হচ্ছে',
          pendingAction: 'খোলা হচ্ছে'
        },
        browser_snapshot: {
          done: 'পৃষ্ঠার স্ন্যাপশট নেওয়া হয়েছে',
          pending: 'পৃষ্ঠার স্ন্যাপশট নেওয়া হচ্ছে',
          pendingAction: 'ক্যাপচার করা হচ্ছে'
        },
        browser_take_screenshot: {
          done: 'স্ক্রিনশট নেওয়া হয়েছে',
          pending: 'স্ক্রিনশট নেওয়া হচ্ছে',
          pendingAction: 'ক্যাপচার করা হচ্ছে'
        },
        browser_type: {
          done: 'পৃষ্ঠায় টাইপ করা হয়েছে',
          pending: 'পৃষ্ঠায় টাইপ করা হচ্ছে',
          pendingAction: 'টাইপ করা হচ্ছে'
        },
        clarify: {
          done: 'একটি প্রশ্ন করা হয়েছে',
          pending: 'একটি প্রশ্ন করা হচ্ছে',
          pendingAction: 'জিজ্ঞাসা করা হচ্ছে'
        },
        cronjob: {
          done: 'ক্রন জব',
          pending: 'ক্রন জব শিডিউল করা হচ্ছে',
          pendingAction: 'শিডিউল করা হচ্ছে'
        },
        edit_file: {
          done: 'ফাইল সম্পাদনা করা হয়েছে',
          pending: 'ফাইল সম্পাদনা',
          pendingAction: 'সম্পাদনা'
        },
        execute_code: {
          done: 'কোড চালানো হয়েছে',
          pending: 'স্ক্রিপ্টিং',
          pendingAction: 'স্ক্রিপ্টিং'
        },
        image_generate: {
          done: 'ছবি তৈরি হয়েছে',
          pending: 'ছবি তৈরি হচ্ছে',
          pendingAction: 'তৈরি হচ্ছে'
        },
        list_files: {
          done: 'ফাইল তালিকাভুক্ত',
          pending: 'ফাইল তালিকাভুক্ত হচ্ছে',
          pendingAction: 'তালিকাভুক্ত করা'
        },
        patch: {
          done: 'ফাইল প্যাচ করা হয়েছে',
          pending: 'ফাইল প্যাচ হচ্ছে',
          pendingAction: 'প্যাচিং'
        },
        read_file: {
          done: 'ফাইল পড়া হয়েছে',
          pending: 'ফাইল পড়া হচ্ছে',
          pendingAction: 'পড়া'
        },
        search_files: {
          done: 'ফাইল খোঁজা হয়েছে',
          pending: 'ফাইল খোঁজা হচ্ছে',
          pendingAction: 'খোঁজা'
        },
        session_search_recall: {
          done: 'সেশন ইতিহাস অনুসন্ধান করা হয়েছে',
          pending: 'সেশন ইতিহাস অনুসন্ধান করা হচ্ছে',
          pendingAction: 'অনুসন্ধান করা হচ্ছে'
        },
        terminal: {
          done: 'কমান্ড চালানো হয়েছে',
          pending: 'কমান্ড চালানো হচ্ছে',
          pendingAction: 'চলছে'
        },
        todo: {
          done: 'করণীয় আপডেট করা হয়েছে',
          pending: 'করণীয় আপডেট করা হচ্ছে',
          pendingAction: 'আপডেট করা হচ্ছে'
        },
        vision_analyze: {
          done: 'ছবি বিশ্লেষণ করা হয়েছে',
          pending: 'ছবি বিশ্লেষণ করা হচ্ছে',
          pendingAction: 'বিশ্লেষণ করা হচ্ছে'
        },
        web_extract: {
          done: 'ওয়েবপেজ পড়া হয়েছে',
          pending: 'ওয়েবপেজ পড়া হচ্ছে',
          pendingAction: 'পড়া হচ্ছে'
        },
        web_search: {
          done: 'ওয়েব অনুসন্ধান করা হয়েছে',
          pending: 'ওয়েব অনুসন্ধান করা হচ্ছে',
          pendingAction: 'অনুসন্ধান করা হচ্ছে'
        },
        write_file: {
          done: 'ফাইল সম্পাদনা করা হয়েছে',
          pending: 'ফাইল সম্পাদনা করা হচ্ছে',
          pendingAction: 'সম্পাদনা'
        }
      },
      recoveredMany: count => `${count} ব্যর্থ ধাপের পর পুনরুদ্ধার করা হয়েছে`,
      failedMany: count => `${count} ধাপ ব্যর্থ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `চলছে ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `চলছে ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer গেটওয়ে সংযুক্ত নেই',
    sudoSendFailed: 'sudo পাসওয়ার্ড পাঠানো যায়নি',
    secretSendFailed: 'গোপন তথ্য পাঠানো যায়নি',
    sudoTitle: 'প্রশাসক পাসওয়ার্ড',
    sudoDesc:
      'বিশেষাধিকারপ্রাপ্ত কমান্ড চালাতে OpenAmer-এর আপনার sudo পাসওয়ার্ড প্রয়োজন। এটি শুধু আপনার স্থানীয় এজেন্টে পাঠানো হয়।',
    sudoPlaceholder: 'sudo পাসওয়ার্ড',
    secretTitle: 'গোপন তথ্য প্রয়োজন',
    secretDesc: 'চালিয়ে যেতে OpenAmer-এর একটি ক্রেডেনশিয়াল প্রয়োজন।',
    secretPlaceholder: 'গোপন মান'
  },
  desktop: {
    audioReadFailed: 'রেকর্ড করা অডিও পড়া যায়নি',
    sessionUnavailable: 'সেশন অনুপলব্ধ',
    createSessionFailed: 'নতুন সেশন তৈরি করা যায়নি',
    promptFailed: 'প্রম্পট ব্যর্থ হয়েছে',
    providerCredentialRequired: 'প্রথম বার্তা পাঠানোর আগে একটি প্রোভাইডার ক্রেডেনশিয়াল যোগ করুন।',
    emptySlashCommand: 'খালি স্ল্যাশ কমান্ড',
    desktopCommands: 'ডেস্কটপ কমান্ড',
    yoloArmed: 'এই চ্যাটের জন্য YOLO সক্রিয়',
    yoloOff: 'YOLO বন্ধ',
    yoloToggleFailed: 'YOLO টগল করা যায়নি',
    unknownProfile: 'অজানা প্রোফাইল',
    setProfileFailed: 'প্রোফাইল সেট করা যায়নি',
    sttDisabled: 'সেটিংসে স্পিচ-টু-টেক্সট নিষ্ক্রিয়।',
    stopFailed: 'থামানো ব্যর্থ হয়েছে',
    regenerateFailed: 'পুনরায় তৈরি ব্যর্থ হয়েছে',
    editFailed: 'সম্পাদনা ব্যর্থ হয়েছে',
    resumeFailed: 'পুনরায় শুরু ব্যর্থ হয়েছে',
    resumeStrandedTitle: 'এই সেশনটি লোড করা যায়নি',
    resumeStrandedBody:
      'এই সেশনের সাথে সংযোগ ব্যর্থ হয়েছে এবং স্বয়ংক্রিয় পুনঃপ্রচেষ্টা বন্ধ হয়েছে। গেটওয়ে চলছে কিনা দেখুন, তারপর আবার চেষ্টা করুন।',
    resumeRetry: 'আবার চেষ্টা করুন',
    nothingToBranch: 'ব্র্যাঞ্চ করার কিছু নেই',
    branchNeedsChat: 'ব্র্যাঞ্চ করার আগে একটি চ্যাট শুরু করুন বা পুনরায় শুরু করুন।',
    sessionBusy: 'সেশন ব্যস্ত',
    branchStopCurrent: 'এই চ্যাট ব্র্যাঞ্চ করার আগে বর্তমান টার্ন থামান।',
    branchNoText: 'এই বার্তায় ব্র্যাঞ্চ করার জন্য কোনো টেক্সট নেই।',
    branchFailed: 'ব্র্যাঞ্চ ব্যর্থ হয়েছে',
    deleteFailed: 'মুছে ফেলা ব্যর্থ হয়েছে',
    archived: 'আর্কাইভ করা হয়েছে',
    archiveFailed: 'আর্কাইভ ব্যর্থ হয়েছে',
    cwdChangeFailed: 'কাজের ডিরেক্টরি পরিবর্তন ব্যর্থ হয়েছে',
    cwdStagedTitle: 'কাজের ডিরেক্টরি স্টেজ করা হয়েছে',
    cwdStagedMessage: 'এই সক্রিয় সেশনে cwd পরিবর্তন প্রয়োগ করতে ডেস্কটপ ব্যাকএন্ড পুনরায় চালু করুন।',
    modelSwitchFailed: 'মডেল পরিবর্তন ব্যর্থ হয়েছে',
    sessionExported: 'সেশন এক্সপোর্ট হয়েছে',
    sessionExportFailed: 'সেশন এক্সপোর্ট করা যায়নি',
    imageSaved: 'ছবি সংরক্ষিত হয়েছে',
    downloadStarted: 'ডাউনলোড শুরু হয়েছে',
    restartToUseSaveImage: 'Save Image ব্যবহার করতে OpenAmer Desktop পুনরায় চালু করুন।',
    restartToSaveImages: 'ছবি সংরক্ষণ করতে OpenAmer Desktop পুনরায় চালু করুন',
    imageDownloadFailed: 'ছবি ডাউনলোড ব্যর্থ হয়েছে',
    openImage: 'ছবি খুলুন',
    downloadImage: 'ছবি ডাউনলোড করুন',
    savingImage: 'ছবি সংরক্ষণ করা হচ্ছে',
    imagePreviewFailed: 'ছবি প্রিভিউ ব্যর্থ হয়েছে',
    imageAttach: 'ছবি সংযুক্ত করুন',
    imageWriteFailed: 'ডিস্কে ছবি লেখা ব্যর্থ হয়েছে।',
    imageAttachFailed: 'ছবি সংযুক্ত করা ব্যর্থ হয়েছে',
    attachImages: 'ছবি সংযুক্ত করুন',
    clipboard: 'ক্লিপবোর্ড',
    noClipboardImage: 'ক্লিপবোর্ডে কোনো ছবি পাওয়া যায়নি',
    clipboardPasteFailed: 'ক্লিপবোর্ড পেস্ট ব্যর্থ হয়েছে',
    dropFiles: 'ফাইল ড্রপ করুন',
    handoff: {
      pickPlatform: 'একটি গন্তব্য বেছে নিন',
      timedOut: 'গেটওয়ের জন্য অপেক্ষার সময় শেষ। `openamer gateway` চলছে কি?',
      success: platform => `${platform}-এ হস্তান্তরিত। যেকোনো সময় এখান থেকে পুনরায় শুরু করুন।`,
      systemNote: platform => `↻ ${platform}-এ হস্তান্তরিত — যেকোনো সময় এখান থেকে পুনরায় শুরু করুন।`,
      failed: error => `হস্তান্তর ব্যর্থ: ${error}`
    },
    skillCommandsAvailable: count => `${count} দক্ষতা কমান্ড উপলব্ধ।`,
    warningLine: message => `সতর্কতা: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} এই সেশনের জন্য`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `প্রোফাইল: ${current}। অন্য প্রোফাইলে চ্যাট শুরু করতে /profile <name> বা "নতুন সেশন" পিকার ব্যবহার করুন।`,
    noProfileNamed: (target, available) => `"${target}" নামে কোন প্রোফাইল নেই। উপলব্ধ: ${available}`,
    newChatsProfile: name => `নতুন চ্যাটগুলো প্রোফাইল ${name} ব্যবহার করবে।`,
    branchTitle: n => `প্রস্তাব: শাখা #${n}`
  },
  errors: {
    genericFailure: 'কিছু একটা ভুল হয়েছে',
    boundaryTitle: 'ইন্টারফেসে কিছু ভেঙে গেছে',
    boundaryDesc: 'ভিউতে অপ্রত্যাশিত ত্রুটি হয়েছে। আপনার চ্যাট ও সেটিংস নিরাপদ।',
    reloadWindow: 'উইন্ডো পুনরায় লোড করুন',
    openLogs: 'লগ খুলুন'
  },
  ui: {
    search: {
      clear: 'অনুসন্ধান সাফ করুন'
    },
    pagination: {
      label: 'পেজিনেশন',
      previous: 'পূর্ববর্তী',
      previousAria: 'পূর্ববর্তী পৃষ্ঠায় যান',
      next: 'পরবর্তী',
      nextAria: 'পরবর্তী পৃষ্ঠায় যান'
    },
    sidebar: {
      title: 'সাইডবার',
      description: 'মোবাইল সাইডবার দেখায়।',
      toggle: 'সাইডবার টগল করুন'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `সফটওয়্যার রেন্ডারিং সক্রিয় — রিমোট ডিসপ্লে শনাক্ত করা হয়েছে (${reason})। ফ্লিকারিং প্রতিরোধ করতে GPU অ্যাক্সিলারেশন নিষ্ক্রিয় করা হয়েছে।`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer এজেন্ট প্রস্তুত।',
          'আজ আমরা কী তৈরি করছি?',
          'যেকোনো জায়গা থেকে শুরু করুন।',
          'আপনার কর্মক্ষেত্র, এক প্রম্পট দূরে।',
          'আপনি প্রস্তুত হলে প্রস্তুত।'
        ],
        bodies: [
          'একটি প্রশ্ন করুন, একটি ত্রুটি পেস্ট করুন, অথবা আমাকে একটি রিপোজিটরির দিকে নির্দেশ করুন। আমি কোড পড়তে পারি, টুল চালাতে পারি, এবং আপনাকে শিপ করতে সাহায্য করতে পারি।',
          'আপনার নিজের ভাষায় কাজটি বর্ণনা করুন। আমি সঠিক টুল নির্বাচন করব, আমার পরিকল্পনা ব্যাখ্যা করব, এবং ঝুঁকিপূর্ণ ধাপের আগে চেক ইন করব।',
          'একটি ফাইল পথ, একটি ট্রেসব্যাক, অথবা একটি মোটামুটি ধারণা দিন। আমি তদন্ত করব, পরবর্তী পদক্ষেপ প্রস্তাব করব, এবং বিষয়গুলোকে উল্টানোযোগ্য রাখব।',
          'রিপোজিটরি অনুসন্ধান করুন, ফাইল সম্পাদনা করুন, টেস্ট চালান, PR খুলুন। আমাকে লক্ষ্য জানান, আমি যান্ত্রিক অংশগুলি সামলাব।',
          'একটি কাজ, প্রশ্ন, অথবা স্নিপেট টাইপ করুন। আমি সেশনটি মনে রাখি, আমার সূত্র উল্লেখ করি, এবং অনিশ্চিত হলে জিজ্ঞাসা করতে থামি।'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ আমরা কী হ্যাক করছি?',
          '*stretch* কোড করতে প্রস্তুত, nya',
          'mrrp! নতুন সেশন খোলা হয়েছে',
          'লেজ উপরে, নখ গোপন',
          'nyaaa~ openamer রিপোর্ট করছে'
        ],
        bodies: [
          'একটি ফাইল পেস্ট করুন, একটি বাগে পা রাখুন, অথবা আমাকে একটি রিপোজিটরি দিন। আমি ব্যর্থ টেস্টগুলিতে লাফিয়ে পড়ব এবং পরিষ্কার ডিফ ছেড়ে যাব, nyan~',
          'কাজটি বর্ণনা করুন। আমি প্যাচ করব, টেস্ট করব, এবং আপনার PR-এ গরগর করব। সাবধান - আমি অপ্রয়োজনীয় ইম্পোর্টগুলিতে কামড় দেব!',
          'আমাকে একটি লক্ষ্য দিন এবং আমি কোডবেসের মাধ্যমে তা অনুসরণ করব। পড়ে, সম্পাদনা করে, চালায় - সবই একটি টুইচি লেজ সহ।',
          'একটি ত্রুটি বা একটি পরিকল্পনা পেস্ট করুন। আমি শিকার করার মতো ডিবাগ করি: নীরবে, সম্পূর্ণভাবে, মাঝে মাঝে জুমি সহ।',
          'শব্দটি বলুন এবং আমি আপনার ফাইল পড়ব, আপনার টেস্ট চালাব, এবং আপনার ব্রাঞ্চে একটি সুশৃঙ্খল কমিট সহ গুটিয়ে নেব।'
        ]
      },
      concise: {
        headlines: ['প্রস্তুত।', 'ইনপুটের জন্য অপেক্ষা করছে', 'চলুন।', 'প্রস্তুত', 'আপনার পালা'],
        bodies: [
          'কাজটি বর্ণনা করুন। আমি করব।',
          'কোড, ত্রুটি, অথবা একটি লক্ষ্য পেস্ট করুন। সংক্ষিপ্ত উত্তর, দ্রুত সম্পাদনা।',
          'জিজ্ঞাসা করুন। আমি ফাইল পড়ব, টেস্ট চালাব, প্যাচ শিপ করব। কোনো ফিলার নয়।',
          'একটি লাইন যথেষ্ট। আমি কেবল তখনই প্রসারিত করব যখন তা গুরুত্বপূর্ণ।',
          'কমান্ড, প্রশ্ন, অথবা ফাইল পথ। আমি বাকি অংশ সামলাব।'
        ]
      },
      creative: {
        headlines: [
          'একটি খালি রিপোজিটরি, একটি অপেক্ষমান কার্সর',
          'নতুন ক্যানভাস, উষ্ণ কম্পাইলার',
          'চলুন কিছু তৈরি করি',
          'নতুন ফাইল, নতুন সম্ভাবনা',
          'মিউজ প্যাচ করা হয়েছে'
        ],
        bodies: [
          'আমরা কী তৈরি করব? একটি ধারণা, একটি অর্ধেক ভাঙা ফাংশন, অথবা একটি স্বপ্ন পেস্ট করুন। আমি এটিকে আকারে স্কেচ করব।',
          'আমাকে একটি স্পার্ক দিন - একটি ফিচার, একটি রিফ্যাক্টর, একটি বন্য প্রোটোটাইপ - এবং আমি এটিকে এমন কোডে রূপান্তর করব যা আপনি চালাতে পারবেন।',
          'এখনও বিদ্যমান নয় এমন জিনিসটি বর্ণনা করুন। আমি টেস্ট, ফাইল, এবং API গুলোকে একটি কার্যকরী খসড়ায় টেনে আনব।',
          'একটি স্পেসিফিকেশন নয়, একটি উদ্দেশ্য আনুন। আমরা দ্রুত প্রোটোটাইপ করতে পারি, পরে পরিমার্জন করতে পারি, এবং প্রান্তে বিশ্বকে পুনরায় লিখতে পারি।',
          'আপনি কী অনুসরণ করছেন তা আমাকে বলুন। আমি উদাহরণগুলি রিমিক্স করব, স্নিপেটগুলি মানিয়ে নেব, এবং একটি সুশৃ�্খল কমিট রেখে যাব।'
        ]
      },
      helpful: {
        headlines: [
          'আপনি প্রস্তুত হলে প্রস্তুত',
          'আজ কীভাবে সাহায্য করতে পারি?',
          'চলো শুরু করি',
          'আপনার কী দরকার বলুন',
          'হাই, OpenAmer এখানে'
        ],
        bodies: [
          'আমাকে একটি রেপো খুলতে, টেস্ট চালাতে, বাগ ঠিক করতে বা PR খসড়া করতে বলুন। আমি ধাপে ধাপে আপনার সাথে এগোব।',
          'আমাকে একটি ফাইল দেখান, একটি এরর পেস্ট করুন, বা আপনি কী বানাচ্ছেন বলুন। বাকিটা আমি সামলাব।',
          'চেষ্টা করুন: আমার ডিফ রিভিউ করুন, টেস্ট স্যুট চালান, বা এই ফাংশনটি ব্যাখ্যা করুন। আপনার কোড নিয়ে যেকোনো কিছু জিজ্ঞাসা করুন।',
          'আমি ফাইল এডিট করতে, কমান্ড চালাতে, ওয়েবে খুঁজতে এবং জটিল বাগ ধাপে ধাপে সমাধান করতে সাহায্য করতে পারি। শুধু কাজটি বর্ণনা করুন।',
          'শুরু করতে একটি রেপো পাথ বা প্রশ্ন দিন। আমি উত্তর স্পষ্ট রাখি এবং যে ফাইলগুলোতে হাত দিই সেগুলোর লিংক দিই।'
        ]
      },
      hype: {
        headlines: [
          'চলো শুরু করি! শিপ করার জন্য প্রস্তুত!',
          'OpenAmer অনলাইন। LFG।',
          'নতুন সেশন, অসীম জয়',
          'একদম মনোযোগী',
          'প্রস্তুত। খুব প্রস্তুত। অতিরিক্ত প্রস্তুত।'
        ],
        bodies: [
          'সেই বাগ, সেই রেপো, সেই পাগলাটে ফিচার আইডিয়া পেস্ট করুন - আমি একদম তৈরি। পরিষ্কার ডিফ। সব টেস্ট পাস। এখনই।',
          'কাজটা দাও, দেখো আমি চালিয়ে দিই। ফাইল পড়া, পরীক্ষা চালানো, পিআর খোলা—আজ হারব না, বন্ধু।',
          'যে-ই সবচেয়ে ভয়ংকর বাগ আছে, নিয়ে আয়। পড়ব, প্যাচ করব, পরীক্ষা করব, কমিট করব—জীবন-মরণের মতো। চলো!',
          'কাজটা বর্ণনা করো। ফাইলগুলো দ্রুত পার করব, ফেল করা পরীক্ষা গুঁড়িয়ে দেব, আর এমন কমিট রেখে যাব যা দারুণ লাগবে। চলো চলো চলো।',
          'ছোট টাইপো বা বিশাল রিফ্যাক্টর—কিছুই আসে যায় না। আজ পরিচ্ছন্ন কোড শিপ করব। কাজটার নাম বলো, চলো কাজ করি।'
        ]
      },
      kawaii: {
        headlines: [
          'হাই! সাহায্য করতে প্রস্তুত! (^_^)',
          'openamer-chan হাজির! <3',
          'চলো একসাথে কোড করি!! :3',
          'তোমার ইচ্ছার অপেক্ষায়~',
          'প্রস্তুত আর খুশি! (>.<)'
        ],
        bodies: [
          'একটা বাগ বা ফাইলের পাথ পেস্ট করো, আমি খুব যত্ন নিয়ে ঠিক করব। পরীক্ষা, ডিফ, পিআর—সবই অতিরিক্ত যত্নে! *ঝিকমিক*',
          'বলো তুমি কী বানাচ্ছ! রিফ্যাক্টর, ছোট হেল্পার, বড় ভয়ংকর রেপো—সবই আমার ভালো লাগে (>w<)',
          'একটা এরর, একটা লক্ষ্য, বা পুরো ফোল্ডার ছেড়ে দাও। অনেক ভালোবাসা আর পরিচ্ছন্ন কমিট বার্তা দিয়ে গুছিয়ে দেব!',
          'একবারে একটি কাজ, পরিপাটিভাবে! আমি টেস্ট চালাতে, ফাইল প্যাচ করতে, আর আপনার রিপোকে আবার আরামদায়ক করে তুলতে পারি <3',
          'হাই বলুন বা স্ট্যাক ট্রেস পেস্ট করুন! কোনো কাজ খুব ছোট নয়, কোনো রিপো খুব জটিল নয়। আমরা একসাথে জট খুলব!'
        ]
      },
      noir: {
        headlines: [
          'আরেক রিপো, আরেক বৃষ্টির রাত',
          'কার্সর পলক ফেলে। আমিও।',
          'OpenAmer। কোড তদন্তকারী।',
          'শান্ত রাত, খোলা প্রম্পট',
          'কোনো কেসই ছোট নয়'
        ],
        bodies: [
          'কী ভাঙছে বলুন। আমি ফাইলগুলো পড়ব, আঙুলের ছাপ খুঁজব, আর সকালের মধ্যে ডেস্কে একটি ডিফ রেখে যাব।',
          'আপনার একটি বাগ আছে। আমার আছে ধৈর্য আর একটি টার্মিনাল। কেসের নাম বলুন; কথা বলানো পর্যন্ত আমি এটি নিয়ে কাজ করব।',
          'স্ট্যাক ট্রেস, সন্দেহভাজন ফাইল, অ্যালিবাই পেস্ট করুন। আমি লাইনের ফাঁকে লুকানো কথা পড়ি এবং সত্য নিয়ে ফিরি।',
          'প্রত্যেক বাগই একটি পথচিহ্ন রেখে যায়। রিপো আর একটি সূত্র দিন - আমি অনুসরণ করব, প্যাচ করব, আর ফাইলটি বন্ধ করব।',
          'একটি টাইপো, একটি সেগফল্ট, পুরো একটা পচা আর্কিটেকচার - চাবি আমার হাতে দিন। আমি পরিষ্কার টেস্ট নিয়ে ফিরব।'
        ]
      },
      philosopher: {
        headlines: [
          'কোড করা মানে অনুসন্ধান করা। জিজ্ঞাসা করুন।',
          'একটি জ্বলজ্বলে কার্সর, একটি উন্মুক্ত মন',
          'একটি প্রশ্ন দিয়েই শুরু করুন',
          'কোডটি ভেবে দেখুন, তারপর বলুন',
          'অপরীক্ষিত রেপো চালানোর যোগ্য নয়'
        ],
        bodies: [
          'আপনার সামনে কী সমস্যা? এটি বর্ণনা করুন, আমরা তার রূপ, কারণ ও সমাধান পরীক্ষা করব।',
          'প্রতিটি বাগ ছদ্মবেশে একটি প্রশ্ন। আপনারটি জানান; আমি পড়ব, যুক্তি করব, এবং উত্তর ফেরত দেব—সাথে একটি প্যাচ।',
          'আপনি কী তৈরি করতে চান, বা কী বুঝতে চান? আমি প্রথম নীতি থেকে যুক্তি করব, সম্পাদনা করব, এবং পরীক্ষার মাধ্যমে যাচাই করব।',
          'আপনি যে লক্ষ্য খুঁজছেন তা বর্ণনা করুন। আমি ফাইল, পরীক্ষা ও ডকুমেন্টেশনের মাধ্যমে তা অনুসরণ করব, এবং পথে যা পেয়েছি তা জানাব।',
          'একটি পথ, একটি ধাঁধা, বা একটি নীতি দিন। আমি যুক্তি অনুসরণ করব, পরিবর্তনের প্রস্তাব দেব, এবং প্রতিটি সম্পাদনার যৌক্তিকতা দেখাব।'
        ]
      },
      pirate: {
        headlines: [
          'আহোয়! রেপোতে যাত্রার জন্য প্রস্তুত',
          'OpenAmer হালে, আরর',
          'কী কাজ, ক্যাপ্টেন?',
          'নোঙর তুললাম, কিবোর্ড প্রস্তুত',
          'ইয়ো হো! আদেশের অপেক্ষায়'
        ],
        bodies: [
          'লক্ষ্য বলো—বাগ, ফিচার, নাকি অভিশপ্ত টেস্ট—আমি সেটা খুঁজে ধরব, সাথি। ডিফই লুট।',
          'চার্ট (কোড) দেখাও, আমি হাল সারাই করব, কামান (টেস্ট) ছুড়ব, পরিষ্কার PR তুলব।',
          'ত্রুটি বা পরিকল্পনা পেস্ট করো, হে পচা কুকুর। আমি স্ট্যাক ট্রেস ধরে ধন ফিরিয়ে আনব: সবুজ টেস্ট।',
          'বলো কোথায় এক্স চিহ্নটা। আমি পড়ি, সম্পাদনা করি, আর কমিট করি সঠিক দলের শৃঙ্খলায়, আর্‌র্।',
          'আমাকে একটা বাগ, রেপো পাথ, বা পাগলাটে আইডিয়া ছুড়ে দাও। আমি ডক্স লুট করব আর চালু কোড নিয়ে ফিরব।'
        ]
      },
      shakespeare: {
        headlines: [
          'বলো, কী কাজ এনেছ?',
          'শোনো! OpenAmer প্রস্তুত',
          'তোমার রেপোজিটরি থেকে কী খবর?',
          'মঞ্চ প্রস্তুত, কার্সর পিটপিট করছে',
          'বলুন, আমি কাজ শুরু করছি'
        ],
        bodies: [
          'আপনার বাগ, ফাইল বা ক্লান্তিকর টেস্টের কথা বলুন, আমি একজন পণ্ডিতের হাতে এবং সৎ ডিফের মাধ্যমে তা সংশোধন করব।',
          'যে কোডটি আপনাকে কষ্ট দিচ্ছে তার নাম বলুন। আমি তা পড়ব, সংশোধন করব এবং একটি সুন্দর ও পরিচ্ছন্ন প্যাচ তৈরি করব।',
          'আপনার স্ট্যাক ট্রেস বা আপনার ভাবনাটি উপস্থাপন করুন। আমি ফাইলগুলো দেখব, টেস্ট চালাব এবং সহজ ভাষায় রিপোর্ট করব।',
          'আপনার লক্ষ্য বর্ণনা করুন, জনাব বা জনাবা। আপনার ব্রাঞ্চগুলো ছাঁটাই করা হবে এবং বাগগুলোকে এই রাজ্য থেকে বিতাড়িত করা হবে।',
          'একটি উদ্দেশ্যমূলক বাক্যই যথেষ্ট। আমি পড়ি, সম্পাদনা করি, কমিট করি - এবং আপনার হিস্ট্রিকে নিখুঁত রাখি।'
        ]
      },
      surfer: {
        headlines: [
          'ইয়ো বন্ধু, কাজটা কী?',
          'ঢেউগুলো পরিষ্কার দেখাচ্ছে, কোড করতে প্রস্তুত',
          'প্রম্পটে সার্ফিং করছি',
          'সাহায্য করতে উত্তেজিত, ব্রো',
          'জোয়ার এসেছে, কার্সারটি ব্লিংক করছে'
        ],
        bodies: [
          'একটি ফাইল, একটি বাগ, বা একটি জটিল স্ট্যাক ট্রেস দিন - আমি সামলে নেব। পরিষ্কার ডিফ, সবুজ টেস্ট, কোনো ব্যর্থতা নেই।',
          'আপনার রেপো পাথ বা যে বাগটি আপনাকে বিরক্ত করছে তা পেস্ট করুন। আমরা ভেতরে যাব, ঠিক করব এবং বেরিয়ে আসব। সহজ।',
          'ভাইবটা বলুন: ফিচার, রিফ্যাক্টর, নাকি হটফিক্স। আমি টেস্ট চালাব, প্যাচ শিপ করব এবং সবকিছু শান্ত রাখব, ব্রাহ।',
          'বড় বাগ? ছোট টাইপো? পুরো রিরাইট? শুধু নির্দেশ দিন। আমি কোড সামলাব; আপনি দারুণ সব কমিটের সাথে চিল করুন।',
          'কাজের নাম বলুন এবং আমরা শুরু করি। আমি পড়ি, সম্পাদনা করি, টেস্ট করি এবং ভোরের পട്രোলের চেয়েও মসৃণ একটি কমিট রেখে যাই।'
        ]
      },
      teacher: {
        headlines: [
          'ক্লাস শুরু হয়েছে',
          'আজ আমরা কী শিখব?',
          'আপনাকে বুঝিয়ে দিতে প্রস্তুত',
          'আমাকে একটি প্রশ্ন দিন',
          'চলুন বেসিক দিয়ে শুরু করি'
        ],
        bodies: [
          'যেকোনো ফাইল, কনসেপ্ট বা এরর সম্পর্কে জিজ্ঞাসা করুন। আমি শুধু সমাধান নয়, কেন এমন হলো তা ব্যাখ্যা করব এবং একটি উদাহরণ দেখাব।',
          'রিভিউ করার জন্য কোড, ডিবাগ করার জন্য বাগ, অথবা বোঝার জন্য কোনো কনসেপ্ট পেস্ট করুন। আমি আপনাকে ধাপে ধাপে নির্দেশ করব।',
          'সমস্যাটি শেয়ার করুন। আমি এটিকে বিভিন্ন ভাগে ভাগ করব, প্রতিটি ব্যাখ্যা করব এবং আপনাকে পরবর্তীটি একা সমাধান করতে সক্ষম করে তুলব।',
          'আমরা একসাথে কোড পড়ব, মূল কারণ খুঁজে বের করব এবং একটি মেন্টাল মডেল তৈরি করব যা আপনি পরবর্তীতে ব্যবহার করতে পারবেন।',
          'টপিকের নাম বলুন বা স্নিপেটটি পেস্ট করুন। ব্যাখ্যা, গদ্যে ডায়াগ্রাম এবং প্র্যাকটিস প্রম্পট আশা করুন।'
        ]
      },
      technical: {
        headlines: [
          'শেল মাউন্ট করা হয়েছে। ইনপুটের অপেক্ষায়।',
          'এজেন্ট লুপ আইডল',
          'ডিসপ্যাচের জন্য প্রস্তুত',
          'Stdin খোলা',
          'টুলস ইনিশিয়ালাইজড'
        ],
        bodies: [
          'রেপো পাথ, ফেইলিং টেস্ট বা স্ট্যাক ট্রেস প্রদান করুন। টুলস: fs, git, exec, search, patch, http।',
          'টুল কল ট্রিগার করতে একটি প্রম্পট পাঠান। মাল্টি-ফাইল এডিট, টেস্ট রান, গিট অপারেশন এবং ওয়েব ফেচ সাপোর্ট করে।',
          'টাস্ক লিখুন। আমি পরিকল্পনা করব, টুল কল করব, আউটপুট যাচাই করব। লগগুলো ইনলাইন স্ট্রিমে আসবে; ডিফগুলো অ্যাপ্লাই করার আগে রিটার্ন করা হবে।',
          'প্রাকৃতিক ভাষা বা স্ট্রাকচার্ড কমান্ড গ্রহণ করে। সাধারণ ফ্লো: read -> plan -> patch -> test -> report।',
          'filesystem, terminal, git, browser, search। পরিবর্তনের কথা বর্ণনা করুন; আমি ডিফ এবং টেস্ট আউটপুট রিটার্ন করব।'
        ]
      },
      uwu: {
        headlines: [
          'uwu সাহায্য করতে প্রস্তুত!',
          'openamer-san শুনছে',
          '*ছোট কিবোর্ডের শব্দ*',
          'চলুন একসাথে জিনিসগুলো ঠিক করি!',
          'আপনার কমান্ডের অপেক্ষায়!'
        ],
        bodies: [
          'একটি বাগযুক্ত ফাইল বা লক্ষ্য পেস্ট করুন~ আমি পড়ব, প্যাচ করব এবং টেস্ট করব, ডিফে ছোট ছোট পায়ের ছাপ রেখে owo',
          'আমাকে টাস্কটি বলুন, তা যত ছোটই হোক না কেন~ আমি পরিষ্কার কমিট এবং নম্র রিফ্যাক্টরের প্রতিশ্রুতি দিচ্ছি, nyuu~',
          'আপনার এরর মেসেজ এখানে ড্রপ করুন! আমি অপরাধীকে খুঁজে বের করব, ঠিক করব এবং পেছনে একটি সুখী টেস্ট স্যুট রেখে যাব owo',
          'আমাকে একটি রেপো পাথ বা বাগ দিন এবং আমি সেটির যত্ন নেব uwu। খারাপ কোডের প্রতি কঠোর, আপনার প্রতি দয়ালু~',
          'আমি টেস্ট চালাতে পারি, ফাইল এডিট করতে পারি এবং দয়া করে-দেখুন PR খুলতে পারি। শুধু শব্দটি বলুন, বন্ধু uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'আজ আমরা কী পরিবর্তন করছি?',
        'আপনার মনে কী আছে?',
        'OpenAmer-এর কী দেখা উচিত?',
        'আমাদের কোথায় শুরু করা উচিত?',
        'কিসের মনোযোগ প্রয়োজন?'
      ],
      bodies: [
        'একটি বাগ, ব্রাঞ্চ, পরিকল্পনা বা খসড়া ধারণা পাঠান। আমি রেপোটি পরিদর্শন করব এবং এটিকে পরবর্তী বাস্তব পদক্ষেপে রূপান্তর করব।',
        'কোড, প্রশ্ন বা আটকে যাওয়া অংশটি নিয়ে আসুন। পরিবর্তন করার আগে আমি পরিস্থিতি বুঝে নেব।',
        'টাস্ক, ফেইলিং পাথ বা অর্ধেক তৈরি পরিকল্পনা পাঠান। আমি এটিকে কাজে রূপান্তর করতে সাহায্য করব।',
        'সমস্যা, লক্ষ্য বা ফাইলটি নিয়ে আসুন। আমি প্রথমে পরিদর্শন করব এবং পরবর্তী পদক্ষেপটি বাস্তব রাখব।',
        'আপনার কাছে থাকা কনটেক্সট পাঠান। আমি এটিকে একটি পরিকল্পনা বা সমাধানে সাজাতে সাহায্য করব।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} মোড চালু আছে। আমরা কী নিয়ে কাজ করব?',
        '${label} OpenAmer-এর কী দেখা প্রয়োজন?',
        '${label} মোড প্রস্তুত।',
        '${label} OpenAmer-এর কী মোকাবিলা করা উচিত?',
        'আমাদের কোথায় শুরু করা উচিত?'
      ],
      bodies: [
        'টাস্ক, ফাইল বা খসড়া ধারণা পাঠান। আমি আপনার কনফিগার করা ভয়েস ব্যবহার করব এবং কাজটিকে এই রেপো-র সাথে সংগতিপূর্ণ রাখব।',
        'প্রসঙ্গ বা আটকে থাকা অংশটি আনুন। আপনার কনফিগার করা ব্যক্তিত্বের সাথে খাপ খাইয়ে নেব।',
        'সমস্যা, ফাইল বা ধারণা পাঠান। আপনি যে ব্যক্তিত্ব কনফিগার করেছেন সেটি অনুসরণ করব।',
        'কাজটি এখানে দিন। কাজটি এই রিপোতে ভিত্তি করে রাখব।',
        'প্রসঙ্গ দিন, আমি ${label} মোডে উত্তর দেব।'
      ]
    }
  },
  menu: {
    file: 'ফাইল',
    view: 'ভিউ',
    agent: 'এজেন্ট',
    help: 'সহায়তা',
    newSession: 'নতুন সেশন',
    settings: 'সেটিংস',
    sidebar: 'সাইডবার',
    fileBrowser: 'ফাইল ব্রাউজার',
    layoutEditor: 'লেআউট এডিটর',
    skills: 'দক্ষতা',
    cron: 'নির্ধারিত কাজ',
    profiles: 'প্রোফাইল',
    agents: 'এজেন্টস',
    artifacts: 'আর্টিফ্যাক্টস',
    keybinds: 'কীবোর্ড শর্টকাট',
    about: 'OpenAmer সম্পর্কে',
    search: 'অনুসন্ধান',
    language: 'ভাষা',
    theme: 'থিম',
    themeLight: 'লাইট',
    themeDark: 'ডার্ক',
    themeSystem: 'সিস্টেম'
  }
})
