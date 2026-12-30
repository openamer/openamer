import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// as — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const as = defineLocale({
  common: {
    apply: 'প্ৰয়োগ কৰক',
    back: 'পিছলৈ',
    save: 'সংৰক্ষণ কৰক',
    saving: 'সংৰক্ষণ কৰি আছে…',
    cancel: 'বাতিল কৰক',
    change: 'সলনি কৰক',
    choose: 'বাছনি কৰক',
    clear: 'পৰিষ্কাৰ কৰক',
    close: 'বন্ধ কৰক',
    collapse: 'সংকোচন কৰক',
    confirm: 'নিশ্চিত কৰক',
    connect: 'সংযোগ কৰক',
    connecting: 'সংযোগ কৰি আছে',
    continue: 'অব্যাহত ৰাখক',
    copied: 'প্ৰতিলিপি কৰা হৈছে',
    copy: 'প্ৰতিলিপি কৰক',
    copyFailed: 'প্ৰতিলিপি ব্যৰ্থ হৈছে',
    delete: 'মচক',
    docs: 'নথিপত্ৰ',
    done: 'সম্পন্ন',
    error: 'ত্ৰুটি',
    expand: 'বিস্তাৰ কৰক',
    failed: 'ব্যৰ্থ',
    formatJson: 'JSON ফৰ্মেট কৰক',
    free: 'বিনামূলীয়া',
    loading: 'লোড হৈ আছে…',
    notSet: 'সংহতি কৰা নাই',
    refresh: 'ৰিফ্ৰেছ কৰক',
    remove: 'আঁতৰাওক',
    replace: 'সলনি কৰক',
    retry: 'পুনৰ চেষ্টা কৰক',
    run: 'চলাওক',
    send: 'পঠিয়াওক',
    set: 'সংহতি কৰক',
    skip: 'এৰি যাওক',
    update: 'আপডেট কৰক',
    on: 'চালু',
    off: 'বন্ধ',
    tryHint: term => `${term} চেষ্টা কৰক`
  },
  fileMenu: {
    revealFinder: 'Finder ত দেখুৱাওক',
    revealExplorer: 'File Explorer ত দেখুৱাওক',
    revealFileManager: 'অৱস্থিত ফোল্ডাৰ খোলক',
    revealInSidebar: 'ফাইল ট্ৰিত দেখুৱাওক',
    copyPath: 'পথ কপি কৰক',
    copyRelativePath: 'সাপেক্ষ পথ কপি কৰক',
    rename: 'নাম সলনি কৰক…',
    delete: 'মচক',
    renameTitle: 'নাম সলনি কৰক',
    renameLabel: 'নতুন নাম',
    deleteBody: 'ইয়াক ট্ৰেছলৈ স্থানান্তৰ কৰা হ’ব — তাত পৰা আপুনি পুনৰুদ্ধাৰ কৰিব পাৰে।',
    pathCopied: 'পথ কপি কৰা হ’ল',
    deleteTitle: name => `${name} মুচাব?`
  },
  boot: {
    ready: 'OpenAmer Desktop সাজু হৈছে',
    steps: {
      connectingGateway: 'লাইভ ডেস্কটপ গেটৱে সংযোগ কৰি আছে',
      loadingSettings: 'OpenAmer ছেটিংছ লোড কৰি আছে',
      loadingSessions: 'শেহতীয়া ছেছনসমূহ লোড কৰি আছে',
      startingDesktopConnection: 'ডেস্কটপ সংযোগ আৰম্ভ কৰি আছে',
      startingOpenAmerDesktop: 'OpenAmer Desktop আৰম্ভ কৰি আছে…'
    },
    errors: {
      backgroundExited: 'OpenAmer পটভূমি প্ৰক্ৰিয়া সমাপ্ত হৈছে।',
      backgroundExitedDuringStartup: 'আৰম্ভণিৰ সময়ত OpenAmer পটভূমি প্ৰক্ৰিয়া সমাপ্ত হৈছে।',
      backendStopped: 'বেকএণ্ড বন্ধ হৈছে',
      desktopBootFailed: 'ডেস্কটপ বুট বিফল হৈছে',
      gatewayConnectionLost: 'গেটৱেৰ সৈতে সংযোগ হেৰাইছে',
      gatewaySignInRequired: 'গেটৱেত ছাইন-ইন প্ৰয়োজন',
      ipcBridgeUnavailable: 'ডেস্কটপ IPC ব্ৰিজ উপলব্ধ নহয়।'
    },
    failure: {
      title: "OpenAmer আৰম্ভ কৰিব পৰা নগ'ল",
      description:
        "পটভূমি গেটৱে আৰম্ভ নহ'ল। তলৰ পুনৰুদ্ধাৰ পদক্ষেপসমূহৰ এটা চেষ্টা কৰক। ইয়াত ক'ৰো আপোনাৰ চেট বা ছেটিংছ মচা নহয়।",
      remoteTitle: "ৰিম'ট গেটৱেত ছাইন-ইন প্ৰয়োজন",
      remoteDescription:
        "আপোনাৰ ৰিম'ট গেটৱে ছেছনৰ ম্যাদ উকলিছে। পুনৰ সংযোগ কৰিবলৈ আকৌ ছাইন-ইন কৰক। ইয়াত ক'ৰো আপোনাৰ চেট বা ছেটিংছ মচা নহয়।",
      retry: 'পুনৰ চেষ্টা কৰক',
      repairInstall: 'ইনষ্টল মেৰামতি কৰক',
      useLocalGateway: 'স্থানীয় গেটৱে ব্যৱহাৰ কৰক',
      gatewaySettings: 'গেটৱে ছেটিংছ',
      back: 'পিছলৈ',
      openLogs: 'লগ খোলক',
      repairHint: "মেৰামতিয়ে ইনষ্টলাৰ পুনৰ চলায় আৰু নতুন মেচিনত কেইমিনিটমান সময় ল'ব পাৰে।",
      signOutAndSignIn: 'ছাইন আউট কৰি ছাইন ইন কৰক',
      remoteFailureHint: 'গেটৱে ছেটিংছত গেটৱে URL আৰু ছাইন-ইন পৰীক্ষা কৰক, বা স্থানীয় গেটৱেলৈ সলনি কৰক।',
      hideRecentLogs: 'শেহতীয়া লগ লুকুৱাওক',
      showRecentLogs: 'শেহতীয়া লগ দেখুৱাওক',
      signedInTitle: 'ছাইন ইন কৰা হৈছে',
      signedInMessage: "ৰিম'ট গেটৱেলৈ পুনৰ সংযোগ কৰি আছে…",
      signInIncompleteTitle: 'ছাইন-ইন অসম্পূৰ্ণ',
      signInIncompleteMessage: "প্ৰমাণীকৰণ সম্পূৰ্ণ হোৱাৰ আগতে লগইন উইণ্ড' বন্ধ হৈ গ'ল।",
      signInFailed: "ছাইন-ইন ব্যৰ্থ হ'ল",
      signInToRemoteGateway: 'দূৰৱৰ্তী গেটৱেত ছাইন ইন কৰক',
      identityProvider: 'আপোনাৰ পৰিচয় প্ৰদানকাৰী',
      remoteSignInHint: signInLabel =>
        `সঞ্চিত ৰিমোট ব্ৰাউজাৰ সেশনৰ পৰা সাইন আউট কৰে, পৰা ${signInLabel} খুলক। বান্ডল্ড ব্যাকএণ্ডত পৰিবৰ্তন কৰিবলৈ স্থানীয় গেটৱে ব্যৱহাৰ কৰক।`,
      signInWithProvider: provider => `${provider} দিয়ে সাইন ইন কৰক`
    },
    desktopBootFailedWithMessage: message => `ডেস্কটপ বুট ব্যর্থ: ${message}`
  },
  notifications: {
    region: 'জাননীসমূহ',
    hide: 'লুকুৱাওক',
    show: 'দেখুৱাওক',
    clearAll: 'সকলো পৰিষ্কাৰ কৰক',
    dismiss: 'জাননী অগ্ৰাহ্য কৰক',
    details: 'বিৱৰণ',
    copyDetail: 'বিৱৰণ কপি কৰক',
    copyDetailFailed: "জাননীৰ বিৱৰণ কপি কৰিব পৰা নগ'ল",
    backendOutOfDateTitle: 'বেকএণ্ড পুৰণি হৈ গৈছে',
    backendOutOfDateMessage:
      'আপোনাৰ OpenAmer বেকএণ্ড এই ডেস্কটপ বিল্ডতকৈ পুৰণি আৰু সঠিকভাৱে কাম নকৰিব পাৰে। মিলোৱাবলৈ আপডেট কৰক।',
    installMethodUnsupportedTitle: 'অসমৰ্থিত ইনষ্টল পদ্ধতি',
    updateOpenAmer: 'OpenAmer আপডেট কৰক',
    updateReadyTitle: 'আপডেট সাজু হৈছে',
    seeWhatsNew: 'নতুন কি আছে চাওক',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ৰ বাবে ELEVENLABS_API_KEY প্ৰয়োজন।',
      elevenLabsRejectedKey: 'ElevenLabs-এ API key নাকচ কৰিছে (401)।',
      gatewayAuthFailed: 'গেটৱে প্ৰমাণীকৰণ ব্যৰ্থ — আপোনাৰ API_SERVER_KEY পৰীক্ষা কৰক।',
      methodNotAllowed:
        'ডেস্কটপ বেকএণ্ডে সেই অনুৰোধ নাকচ কৰিছে (405 Method Not Allowed)। OpenAmer Desktop পুনৰ আৰম্ভ কৰি চাওক।',
      microphonePermission: "মাইক্ৰ'ফোনৰ অনুমতি নাকচ কৰা হৈছে।",
      openaiRejectedApiKey: 'OpenAI-এ API key নাকচ কৰিছে।',
      openaiTtsNeedsKey: 'OpenAI TTS-ৰ বাবে VOICE_TOOLS_OPENAI_KEY বা OPENAI_API_KEY প্ৰয়োজন।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI-এ API key টো প্ৰত্যাখ্যান কৰিছে (${status} invalid_api_key)।`
    },
    voice: {
      configureSpeechToText: "ভইচ ম'ড ব্যৱহাৰ কৰিবলৈ speech-to-text কনফিগাৰ কৰক।",
      couldNotStartSession: "ভইচ ছেছন আৰম্ভ কৰিব পৰা নগ'ল",
      microphoneAccessDenied: "মাইক্ৰ'ফোন প্ৰৱেশাধিকাৰ নাকচ কৰা হৈছে।",
      microphoneConstraintsUnsupported: "এই ডিভাইচে মাইক্ৰ'ফোনৰ সীমাবদ্ধতা সমৰ্থন নকৰে।",
      microphoneFailed: "মাইক্ৰ'ফোন ব্যৰ্থ হ'ল",
      microphoneInUse: "মাইক্ৰ'ফোন ইতিমধ্যে অন্য এপত ব্যৱহৃত হৈ আছে।",
      microphonePermissionDenied: "মাইক্ৰ'ফোনৰ অনুমতি নাকচ কৰা হৈছে।",
      microphoneStartFailed: "মাইক্ৰ'ফোন ৰেকৰ্ডিং আৰম্ভ কৰিব পৰা নগ'ল।",
      microphoneUnsupported: "এই ৰানটাইমে মাইক্ৰ'ফোন ৰেকৰ্ডিং সমৰ্থন নকৰে।",
      noMicrophone: "কোনো মাইক্ৰ'ফোন পোৱা নগ'ল।",
      noSpeechDetected: 'কোনো কথা ধৰা পৰা নাই',
      playbackFailed: "ভইচ প্লেবেক ব্যৰ্থ হ'ল",
      recordingFailed: "ভইচ ৰেকৰ্ডিং ব্যৰ্থ হ'ল",
      transcriptionFailed: "ভইচ ট্ৰান্সক্ৰিপশন ব্যৰ্থ হ'ল",
      transcriptionUnavailable: 'ভয়েছ ট্ৰান্সক্ৰিপশন এতিয়াও উপলব্ধ নহয়।',
      tryRecordingAgain: 'পুনৰ ৰেকৰ্ডিং কৰি চাওক।',
      unavailable: 'ভয়েছ উপলব্ধ নহয়'
    },
    native: {
      approvalTitle: 'অনুমোদন প্ৰয়োজন',
      approveAction: 'অনুমোদন কৰক',
      rejectAction: 'প্ৰত্যাখ্যান কৰক',
      inputTitle: 'ইনপুট প্ৰয়োজন',
      inputBody: 'OpenAmer আপোনাৰ উত্তৰৰ বাবে অপেক্ষা কৰি আছে।',
      turnDoneTitle: 'OpenAmer সমাপ্ত হৈছে',
      turnDoneBody: 'উত্তৰটো সাজু হৈছে।',
      turnErrorTitle: 'পাল ব্যৰ্থ হৈছে',
      backgroundDoneTitle: 'পটভূমি কাৰ্য সম্পন্ন হৈছে',
      backgroundFailedTitle: 'পটভূমি কাৰ্য ব্যৰ্থ হৈছে',
      creditsTitle: 'ক্ৰেডিট'
    },
    more: count => `${count} অধিক ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} নতুন পৰিবৰ্তন ${count === 1 ? '' : 's'} উপলব্ধ।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ক্ৰেডিট শেষ',
    fallbackMessage: 'আপোনাৰ একাউণ্টত ক্ৰেডিট শেষ। আগবাঢ়ি যাবলৈ ক্ৰেডিট যোগ কৰক।',
    openBilling: 'বিলিং খোলক',
    addCredits: 'ক্ৰেডিট যোগ কৰক',
    dismiss: 'অৱজ্ঞা কৰক',
    titleProvider: provider => `ক্ৰেডিট শেষ — ${provider}`
  },
  titlebar: {
    hideSidebar: 'চাইডবাৰ লুকুৱাওক',
    showSidebar: 'ছাইডবাৰ দেখুওৱাওক',
    search: 'সন্ধান',
    searchTitle: 'ছেছন, ভিউ আৰু কাৰ্য সন্ধান কৰক',
    swapSidebarSides: 'ছাইডবাৰৰ ফাল সলনি কৰক',
    swapSidebarSidesTitle: 'ছেছন আৰু ফাইল ব্ৰাউজাৰৰ ফাল সলনি কৰক',
    hideRightSidebar: 'সোঁ ছাইডবাৰ লুকুওৱাওক',
    showRightSidebar: 'সোঁ ছাইডবাৰ দেখুওৱাওক',
    muteHaptics: 'হেপ্টিক্স মিউট কৰক',
    unmuteHaptics: 'হেপ্টিক্স আনমিউট কৰক',
    openSettings: 'ছেটিংছ খোলক',
    openStarmap: 'মেমৰি গ্ৰাফ খোলক',
    openKeybinds: 'কীবৰ্ড চৰ্টকাটসমূহ',
    layoutEditor: 'লেআউট এডিটৰ',
    layoutEditorTitle: 'লেআউট এডিটৰ — ⌘ ক্লিকে লেআউট ৰিছেট কৰে',
    minimize: 'সৰু কৰক',
    maximize: 'ডাঙৰ কৰক',
    closeWindow: 'বন্ধ কৰক'
  },
  keybinds: {
    title: 'কীবৰ্ড চৰ্টকাটসমূহ',
    search: 'চৰ্টকাট সন্ধান কৰক…',
    rebind: 'পুনঃবাইণ্ড কৰক',
    reset: 'ডিফল্টলৈ ৰিছেট কৰক',
    resetAll: 'সকলো ৰিছেট কৰক',
    pressKey: 'এটা কী টিপক…',
    set: 'ছেট কৰক',
    categories: {
      composer: 'কম্পজাৰ',
      profiles: "প্ৰ'ফাইল",
      session: 'ছেছন',
      navigation: 'নেভিগেশ্যন',
      view: 'দৰ্শন'
    },
    actions: {
      'keybinds.openPanel': 'কীবৰ্ড চৰ্টকাটসমূহ খোলক',
      'nav.commandPalette': 'কমাণ্ড পেলেট খোলক',
      'nav.commandCenter': 'কমাণ্ড চেণ্টাৰ খোলক',
      'nav.settings': 'ছেটিংছ খোলক',
      'nav.profiles': "প্ৰ'ফাইল খোলক",
      'nav.skills': 'স্কিলসমূহ খোলক',
      'nav.messaging': 'মেছেজিং খোলক',
      'nav.artifacts': 'আৰ্টিফেক্টসমূহ খোলক',
      'nav.cron': 'শিডিউল কৰা জবসমূহ খোলক',
      'nav.agents': 'এজেন্টসমূহ খোলক',
      'session.new': 'নতুন ছেছন',
      'session.newTab': 'নতুন ছেছন টেব',
      'session.newWindow': 'নতুন উইণ্ডো',
      'session.next': 'পৰৱৰ্তী ছেছন',
      'session.prev': 'পূৰ্বৱৰ্তী ছেছন',
      'session.slot.1': 'শেহতীয়া ছেছন 1লৈ সলনি কৰক',
      'session.slot.2': 'শেহতীয়া ছেছন 2লৈ সলনি কৰক',
      'session.slot.3': 'শেহতীয়া ছেছন 3লৈ সলনি কৰক',
      'session.slot.4': 'শেহতীয়া ছেছন 4লৈ সলনি কৰক',
      'session.slot.5': 'শেহতীয়া ছেছন 5লৈ সলনি কৰক',
      'session.slot.6': 'শেহতীয়া ছেছন 6লৈ সলনি কৰক',
      'session.slot.7': 'শেহতীয়া ছেছন 7লৈ সলনি কৰক',
      'session.slot.8': 'শেহতীয়া ছেছন 8লৈ সলনি কৰক',
      'session.slot.9': 'শেহতীয়া ছেছন 9লৈ সলনি কৰক',
      'session.focusSearch': 'ছেছন সন্ধান কৰক',
      'session.togglePin': 'বৰ্তমান ছেছন পিন / আনপিন কৰক',
      'workspace.newWorktree': 'নতুন ৱৰ্কট্ৰি',
      'composer.focus': "কম্প'জাৰত ফ'কাছ কৰক",
      'composer.modelPicker': 'মডেল বাছনি খোলক',
      'composer.voice': 'ভইচ কথাবতৰা আৰম্ভ / বন্ধ কৰক',
      'view.toggleSidebar': 'ছেছন চাইডবাৰ টগল কৰক',
      'view.toggleRightSidebar': 'ফাইল ব্ৰাউজাৰ টগল কৰক',
      'view.toggleReview': 'ৰিভিউ পেন টগল কৰক',
      'view.showFiles': 'ফাইল ব্ৰাউজাৰ দেখুৱাওক',
      'view.showTerminal': 'টাৰ্মিনেল টগল কৰক',
      'view.newTerminal': 'নতুন টাৰ্মিনেল',
      'view.nextTerminal': 'পৰৱৰ্তী টাৰ্মিনেল',
      'view.prevTerminal': 'পূৰ্বৱৰ্তী টাৰ্মিনেল',
      'view.closeTerminal': 'টাৰ্মিনেল বন্ধ কৰক',
      'view.terminalSelection': 'টাৰ্মিনেল নিৰ্বাচন কম্পোজাৰলৈ পঠিয়াওক',
      'view.closeTab': 'টেব বন্ধ কৰক',
      'view.reopenTab': 'বন্ধ টেব পুনৰ খোলক',
      'view.flipPanes': 'চাইডবাৰৰ ফাল সলনি কৰক',
      'appearance.toggleMode': 'পোহৰ / আন্ধাৰ টগল কৰক',
      'profile.default': 'ডিফল্ট প্ৰফাইললৈ যাওক',
      'profile.switch.1': 'প্ৰফাইল 1 লৈ যাওক',
      'profile.switch.2': 'প্ৰফাইল 2 লৈ যাওক',
      'profile.switch.3': 'প্ৰফাইল 3 লৈ যাওক',
      'profile.switch.4': 'প্ৰফাইল 4 লৈ যাওক',
      'profile.switch.5': 'প্ৰফাইল 5 লৈ যাওক',
      'profile.switch.6': 'প্ৰফাইল 6 লৈ যাওক',
      'profile.switch.7': 'প্ৰফাইল 7 লৈ যাওক',
      'profile.switch.8': 'প্ৰফাইল 8 লৈ যাওক',
      'profile.switch.9': 'প্ৰফাইল 9 লৈ যাওক',
      'profile.switch.10': 'প্ৰফাইল 10 লৈ সলনি কৰক',
      'profile.switch.11': 'প্ৰফাইল 11 লৈ সলনি কৰক',
      'profile.switch.12': 'প্ৰফাইল 12 লৈ সলনি কৰক',
      'profile.switch.13': 'প্ৰফাইল 13 লৈ সলনি কৰক',
      'profile.switch.14': 'প্ৰফাইল 14 লৈ সলনি কৰক',
      'profile.switch.15': 'প্ৰফাইল 15 লৈ সলনি কৰক',
      'profile.switch.16': 'প্ৰফাইল 16 লৈ সলনি কৰক',
      'profile.switch.17': 'প্ৰফাইল 17 লৈ সলনি কৰক',
      'profile.switch.18': 'প্ৰফাইল 18 লৈ সলনি কৰক',
      'profile.next': 'পৰৱৰ্তী প্ৰফাইল',
      'profile.prev': 'পূৰ্বৱৰ্তী প্ৰফাইল',
      'profile.toggleAll': 'সকলো প্ৰফাইল দৃশ্য টগল কৰক',
      'profile.create': 'প্ৰফাইল সৃষ্টি কৰক',
      'composer.send': 'বাৰ্তা পঠিয়াওক',
      'composer.newline': 'নতুন শাৰী সুমুৱাওক',
      'composer.steer': 'চলি থকা টাৰ্ণ পৰিচালনা কৰক',
      'composer.queue': 'বাৰ্তা কিউ কৰক',
      'composer.sendQueued': 'পৰৱৰ্তী কিউ কৰা টাৰ্ণ পঠিয়াওক',
      'composer.mention': 'ফাইল, ফোল্ডাৰ, URL উল্লেখ কৰক',
      'composer.slash': 'স্লেশ কমাণ্ড পেলেট',
      'composer.help': 'দ্ৰুত সহায়',
      'composer.history': 'পপঅ’ভাৰ / ইতিহাস চক্ৰ কৰক',
      'composer.cancel': 'পপঅ’ভাৰ বন্ধ কৰক · ৰান বাতিল কৰক'
    },
    subtitle: open => `এটা শর্টকাট ক্লিক কৰক পুনৰ্বন্ধন কৰিবলৈ · ${open} এই প্যানেল পুনৰায় খুলক।`,
    conflictWith: label => `“${label}”ত বন্ধন কৰা হৈছে`
  },
  language: {
    label: 'ভাষা',
    description: 'ডেস্কটপ ইণ্টাৰফে’ছৰ ভাষা বাছনি কৰক।',
    saving: 'ভাষা সংৰক্ষণ কৰি আছে…',
    saveError: 'ভাষা আপডে’ট বিফল হ’ল',
    switchTo: 'ভাষা সলনি কৰক',
    searchPlaceholder: 'ভাষা বিচাৰক…',
    noResults: 'কোনো ভাষা পোৱা নগ’ল'
  },
  settings: {
    closeSettings: 'ছেটিংছ বন্ধ কৰক',
    exportConfig: 'কনফিগ এক্সপ’ৰ্ট কৰক',
    importConfig: 'কনফিগ ইমপ’ৰ্ট কৰক',
    resetToDefaults: 'ডিফল্টলৈ ৰিছেট কৰক',
    resetConfirm: 'সকলো ছেটিংছ OpenAmer ডিফল্টলৈ ৰিছেট কৰিবনে?',
    exportFailed: 'এক্সপ’ৰ্ট বিফল হ’ল',
    resetFailed: 'ৰিছেট বিফল হ’ল',
    nav: {
      providers: 'প্ৰদানকাৰী',
      providerAccounts: 'একাউণ্ট',
      providerApiKeys: 'API কীসমূহ',
      providerCustomEndpoints: 'কাষ্টম এণ্ডপয়েন্ট',
      gateway: 'গেটৱে',
      apiKeys: 'সঁজুলি আৰু কী',
      keybinds: 'কীবোৰ্ড চাৰ্টকাট',
      keysTools: 'সঁজুলি',
      keysSettings: 'ছেটিংছ',
      mcp: 'এমসিপি',
      archivedChats: 'আৰ্কাইভ কৰা চেট',
      about: 'সম্পৰ্কে',
      billing: 'বিলিং',
      notifications: 'জাননী',
      plugins: 'প্লাগইন',
      groups: {
        chat: 'চাট আৰু উত্তৰ',
        connect: 'প্ৰৱেশ আৰু কী',
        behavior: 'আচৰণ',
        surface: 'ইণ্টাৰফেচ',
        system: 'চিস্টেম'
      },
      appearanceViews: {
        display: 'প্ৰদৰ্শন',
        language: 'ভাষা',
        pet: 'সংগী',
        theme: 'থীম'
      },
      modelViews: {
        main: 'মূল মডেল',
        fallback: 'ফলবেক মডেলসমূহ',
        auxiliary: 'সহায়ক মডেলসমূহ',
        subagents: 'উপ-এজেন্ট',
        moa: 'এজেন্টৰ মিশ্ৰণ'
      }
    },
    plugins: {
      title: 'ডেস্কটপ প্লাগইন',
      blurb:
        'এই এপত লোড কৰা UI এক্সটেনশ্যন — বিল্ডৰ সৈতে বান্ডল কৰা, বা desktop-plugins ফোল্ডাৰত ফেলি দিয়া (OpenAmer-এ লিখা সেমেতাও ধৰি)। নিষ্ক্ৰিয় কৰিলে প্লাগইনটো লাইভ আনলোড হয় আৰু পুনৰাৰম্ভতো টিকি থাকে।',
      openFolder: 'প্লাগইন ফোল্ডাৰ খোলক',
      rescan: 'পুনৰ স্কেন কৰক',
      reveal: 'ফাইল মেনেজাৰত দেখুৱাওক',
      enable: 'সক্ৰিয় কৰক',
      disable: 'নিষ্ক্ৰিয় কৰক',
      failed: 'বিফল',
      empty: 'এতিয়ালৈকে কোনো ডেস্কটপ প্লাগইন ইনষ্টল কৰা হোৱা নাই।',
      kinds: {
        bundled: 'বান্ডলড',
        disk: 'ডিস্কত',
        runtime: 'ৰানটাইম'
      },
      count: n => `${n} ইনস্টল কৰা হৈছে`,
      manage: 'এজেন্ট প্লাগইনসমূহ পৰিচালনা কৰক'
    },
    notifications: {
      title: 'জাননী',
      intro: 'নেটিভ ডেস্কটপ জাননী, ইন-এপ টোষ্টৰ পৰা পৃথক। এইবোৰ ডিভাইচ-স্থানীয় — প্ৰতিখন কম্পিউটাৰে নিজৰ ছেটিংছ ৰাখে।',
      enableAll: 'জাননী সক্ৰিয় কৰক',
      enableAllDesc: 'মাষ্টাৰ ছুইচ। তলৰ প্ৰতিটো জাননী নীৰৱ কৰিবলৈ ইয়াক বন্ধ কৰক।',
      focusedHint: 'সম্পূৰ্ণতাৰ সতৰ্কবাণী কেৱল তেতিয়া জাৰি হয় যেতিয়া OpenAmer পটভূমিত থাকে।',
      kinds: {
        approval: {
          label: 'অনুমোদন প্ৰয়োজন',
          description: 'এটা কামাণ্ডে আপোনাৰ অনুমোদন বা প্ৰত্যাখ্যানৰ বাবে অপেক্ষা কৰি আছে।'
        },
        input: {
          label: 'ইনপুট প্ৰয়োজন',
          description: 'OpenAmer-এ এটা প্ৰশ্ন সোধা আছে বা এটা পাছৱৰ্ড বা গোপন তথ্যৰ প্ৰয়োজন আছে।'
        },
        turnDone: {
          label: 'সঁহাৰি সাজু',
          description: 'OpenAmer পটভূমিত থকাৰ সময়ত এটা টাৰ্ণ সমাপ্ত হৈছে।'
        },
        turnError: {
          label: 'টাৰ্ণ বিফল',
          description: 'এটা টাৰ্ণ এটা ত্ৰুটিৰ সৈতে শেষ হৈছে।'
        },
        backgroundDone: {
          label: 'পটভূমি কাৰ্য সম্পূৰ্ণ হৈছে',
          description: 'পটভূমিত চলোৱা এটা টাৰ্মিনেল কামাণ্ড সম্পূৰ্ণ হৈছে।'
        },
        credits: {
          label: 'ক্ৰেডিট সতৰ্কবাণী',
          description: 'ক্ৰেডিট প্ৰৱেশাধিকাৰ স্থগিত বা পুনৰুদ্ধাৰ কৰা হৈছে।'
        }
      },
      test: 'পৰীক্ষামূলক অধিসূচনা পঠিয়াওক',
      testTitle: 'OpenAmer',
      testBody: 'অধিসূচনাসমূহ কাম কৰি আছে।',
      testSent:
        'পৰীক্ষা পঠোৱা হৈছে। যদি একো নেদেখা যায়, আপোনাৰ OS অধিসূচনা অনুমতি আৰু Focus/Do Not Disturb পৰীক্ষা কৰক।',
      testUnsupported: 'এই ব্যৱস্থাই নেটিভ অধিসূচনা সমৰ্থন নকৰে।',
      completionSoundTitle: 'সমাপ্তিৰ শব্দ',
      completionSoundDesc: "এজেণ্টৰ এটা টাৰ্ন শেষ হ'লে বজায়। এটা প্ৰিসেট বাছি ইয়াত পূৰ্বদৰ্শন কৰক।",
      completionSoundPreview: 'পূৰ্বদৰ্শন'
    },
    sections: {
      model: 'মডেল',
      chat: 'চেট',
      appearance: 'ৰূপ',
      workspace: 'কাৰ্যক্ষেত্ৰ',
      safety: 'সুৰক্ষা',
      memory: 'স্মৃতি আৰু প্ৰসংগ',
      voice: 'স্বৰ',
      advanced: 'উন্নত'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop ৰ বিষয়ে',
      config: 'ছেটিংছ সন্ধান কৰক...',
      gateway: 'গেটৱে সংযোগ...',
      keys: 'API কীসমূহ সন্ধান কৰক...',
      mcp: 'MCP ছাৰ্ভাৰসমূহ সন্ধান কৰক...',
      sessions: 'আৰ্কাইভ কৰা ছেছনসমূহ সন্ধান কৰক...'
    },
    modeOptions: {
      light: {
        label: 'হালকা',
        description: 'উজ্জ্বল ডেস্কটপ পৃষ্ঠতল'
      },
      dark: {
        label: 'গাঢ়',
        description: 'কম জিলিকনিৰ কাৰ্যক্ষেত্ৰ'
      },
      system: {
        label: 'চিস্টেম',
        description: 'OS ৰ ৰূপ অনুসৰণ কৰক'
      }
    },
    appearance: {
      title: 'ৰূপ',
      intro:
        "এইবোৰ কেৱল ডেস্কটপৰ প্ৰদৰ্শন পছন্দ। ম'ডে উজ্জ্বলতা নিয়ন্ত্ৰণ কৰে; থীমে accent পেলেট আৰু চেট পৃষ্ঠৰ শৈলী নিয়ন্ত্ৰণ কৰে।",
      colorMode: "ৰঙৰ ম'ড",
      colorModeDesc: "এটা নিৰ্দিষ্ট ম'ড বাছক বা OpenAmer-ক আপোনাৰ চিস্টেম ছেটিং অনুসৰণ কৰিবলৈ দিয়ক।",
      toolViewTitle: 'টুল কল প্ৰদৰ্শন',
      toolViewDesc: 'প্ৰডাক্টে কেঁচা টুল পেলোড লুকুৱায়; টেকনিকেলে সম্পূৰ্ণ ইনপুট/আউটপুট দেখুৱায়।',
      uiScaleTitle: 'UI স্কেল',
      translucencyTitle: 'উইণ্ডোৰ আধা-পাৰদৰ্শিতা',
      translucencyDesc: 'গোটেই উইণ্ডোৰ মাজেৰে আপোনাৰ ডেস্কটপ দেখক। কেৱল macOS আৰু Windows-ত।',
      backdropTitle: 'চেট পৃষ্ঠভূমি',
      backdropDesc: 'কথোপকথনৰ পিছফালে থকা ক্ষীণ প্ৰতিমূৰ্তিৰ ছবি।',
      embedsTitle: 'ইনলাইন এম্বেডসমূহ',
      embedsDesc:
        'তৃতীয় পক্ষৰ ছাইটসমূহৰ (YouTube, X, …) পৰা সমৃদ্ধ পূৰ্বদৰ্শন লোড হয়। ‘সোধক’ ৱিকল্পই আপুনি প্ৰতিটোৰ অনুমতি নিদিয়ালৈকে এটা প্লেছহোল্ডাৰ দেখুৱায়; ‘সদায়’ ৱিকল্পই সেইবোৰ স্বয়ংক্ৰিয়ভাৱে লোড কৰে; ‘বন্ধ’ ৱিকল্পই সাধাৰণ লিংক ৰাখে।',
      embedsAsk: 'সোধক',
      embedsAlways: 'সদায়',
      embedsOff: 'বন্ধ',
      product: 'প্ৰডাক্ট',
      productDesc: 'সংক্ষিপ্ত সাৰাংশৰ সৈতে মানৱ-বান্ধৱ টুল কাৰ্যকলাপ।',
      technical: 'কাৰিকৰী',
      technicalDesc: 'কেঁচা টুল আৰ্গুমেণ্ট/ফলাফল আৰু নিম্নস্তৰৰ বিৱৰণ অন্তৰ্ভুক্ত কৰক।',
      themeTitle: 'থীম',
      themeDesc: 'কেৱল ডেস্কটপ পেলেট। বাছনি কৰা ম’ড ওপৰত প্ৰয়োগ কৰা হয়।',
      installTitle: 'VS Code ৰ পৰা ইনস্টল কৰক',
      installDesc:
        'এটা Marketplace এক্সটেনশ্যন আইডি (যেনে dracula-theme.theme-dracula) পেষ্ট কৰক, যাতে ইয়াৰ ৰঙৰ থীমটো ডেস্কটপ পেলেটলৈ ৰূপান্তৰিত হয়।',
      installPlaceholder: 'পাবলিশাৰ.এক্সটেনশন',
      installButton: 'ইনস্টল কৰক',
      installing: 'ইনস্টল কৰি আছে…',
      installError: "সেই থীমটো ইনস্টল কৰিব পৰা নগ'ল।",
      removeTheme: 'থীম আঁতৰাওক',
      importedBadge: 'ইম্পৰ্ট কৰা',
      pet: {
        title: 'পেট',
        intro:
          'এপৰ ওপৰত ভাহি থকা এনে এটা এনিমেটেড petdex মাস্কট গ্ৰহণ কৰক যিয়ে OpenAmer এ কৰি থকা কামত প্ৰতিক্ৰিয়া কৰে — সঁজুলি চলি থাকোঁতে দৌৰে, সফলতাত উদযাপন কৰে, আৰু ত্ৰুটিত বিৰক্ত হয়।',
        restartHint:
          'পেটবোৰক দ্ৰুত পুনৰাৰম্ভৰ প্ৰয়োজন — চলি থকা এপটো এই বৈশিষ্ট্য যোগ কৰাৰ আগতে আৰম্ভ হৈছিল। OpenAmer বন্ধ কৰি পুনৰ খোলক, তাৰ পিছত ইয়ালৈ ঘূৰি আহক।',
        on: 'চালু',
        off: 'বন্ধ',
        scaleTitle: 'আকাৰ',
        scaleDesc: 'ভাহি থকা মাস্কটৰ আকাৰ সলনি কৰক। সকলোতে তৎক্ষণাত প্ৰযোজ্য হয়।',
        roamTitle: 'ঘূৰি ফুৰা',
        roamDesc: 'নিষ্ক্ৰিয় থকাৰ সময়ত পেটক নিজেই উইণ্ডোত ঘূৰি ফুৰিবলৈ দিয়ক।',
        chooseTitle: 'এটা পেট বাছনি কৰক',
        chooseDesc: "এটা বাছনি কৰিলে (প্ৰয়োজন হ'লে) ইয়াক ইনস্টল কৰে আৰু সক্ৰিয় কৰে।",
        searchPlaceholder: 'পেট সন্ধান কৰক…',
        unreachable: "petdex গেলেৰীত উপনীত হ'ব নোৱাৰিলোঁ। আপোনাৰ সংযোগ পৰীক্ষা কৰি এই পৃষ্ঠাটো পুনৰ খোলক।",
        installedTag: 'ইনস্টল হৈছে',
        generatedTag: 'উৎপন্ন',
        deleteBody: 'ইয়ে পেটটো স্থায়ীভাৱে মচি পেলাব — ইয়াক পুনৰ ইনস্টল কৰিব নোৱাৰি।',
        deleteConfirm: 'মচক',
        renameTitle: 'পেটৰ নাম সলনি কৰক',
        renamePlaceholder: 'আপোনাৰ পেটৰ নাম দিয়ক',
        renameSave: 'সংৰক্ষণ কৰক',
        noneAvailable: 'এতিয়া চালু কৰিবলৈ কোনো পেট উপলব্ধ নাই।',
        turnOnFailed: "পেটটো অন কৰিব পৰা নগ'ল।",
        turnOffFailed: "পেটটো অফ কৰিব পৰা নগ'ল।",
        noMatch: query => `"${query}" সৈতে মিলিবোৰ কোনো পেলত নাই।`,
        countCapped: (cap, total) => `${cap} ৰ ${total} দেখুৱা হৈছে — সৰু কৰিবলৈ টাইপ কৰক`,
        count: n => `${n} পেলত${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} আনইনস্টল কৰক`,
        delete: name => `${name} মুচক`,
        deleteTitle: name => `${name} মুচাব?`,
        rename: name => `${name} নাম বদলক`,
        exportPet: name => `${name} এক্সপোৰ্ট কৰক`,
        adoptFailed: slug => `${slug} গ্ৰহণ কৰিব নোৱাৰে`,
        uninstallFailed: slug => `${slug} আনইনস্টল কৰিব নোৱাৰে`,
        renameFailed: slug => `${slug} নাম বদলিব নোৱাৰে`,
        exportFailed: slug => `${slug} এক্সপোৰ্ট কৰিব নোৱাৰে`
      },
      uiScaleDesc: (percent: number) =>
        `সকল অ্যাপত টেক্স্ট আৰু নিয়ন্ত্ৰণ স্কেল কৰক। +, - আৰু ০ সহ Cmd/Ctrl ও কাম কৰে। বৰ্তমান: ${percent}%。`,
      embedsReset: (count: number) => `${count} ৰিসেট অনুমত ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} প্ৰোফাইলৰ বাবে সঞ্চিত — প্ৰতিটো প্ৰোফাইল আপোনাৰ থিম ৰাখে।`,
      installed: name => `“${name}” ইনস্টল কৰা হৈছে।`,
      themeDescriptions: {
        cyberpunk: "ক'লা পটভূমিত নিয়ন সেউজীয়া — মেট্ৰিক্স টাৰ্মিনেল",
        ember: "উষ্ণ ক্ৰিমছন আৰু ব্ৰঞ্জ — ফ'ৰ্জৰ অনুভৱ",
        midnight: 'শীতল আভাসেৰে গাঢ় নীলা-বেগুনী',
        mono: 'পৰিষ্কাৰ গ্ৰেস্কেল — ন্যূনতম আৰু কেন্দ্ৰিত',
        openamer: 'OpenAmer নীলা আভাসেৰে কাঁচৰ দৰে নিৰপেক্ষ ৰং',
        'openamer-2026': "নিৰপেক্ষ ধূসৰ ৰং, প্ৰায় ক'লা ক্ৰিয়া, পিল কম্পোজাৰ — 2026ৰ মানদণ্ড",
        slate: 'শীতল স্লেট নীলা — ফোকাসড ডেভেলপাৰ থিম',
        'openamer-2027': 'স্তৰযুক্ত কাগজৰ কেনভাছ, অবচিডিয়ান ক’লা, এটা নীলা সংকেত — ২০২৭ৰ ষ্টেণ্ডাৰ্ড'
      },
      themeSearchPlaceholder: 'আপোনাৰ থিম বা VS Code Marketplace সন্ধান কৰা…',
      themeMarketplaceTag: 'VS Code Marketplace থৰ'
    },
    about: {
      heading: 'OpenAmer ডেস্কটপ',
      versionUnavailable: 'সংস্কৰণ উপলব্ধ নহয়',
      updates: 'আপডেটসমূহ',
      checkNow: 'এতিয়া পৰীক্ষা কৰক',
      checking: 'পৰীক্ষা কৰি আছে…',
      seeWhatsNew: 'নতুন কি চাওক',
      updateNow: 'এতিয়া আপডেট কৰক',
      releaseNotes: 'ৰিলিজ টোকা',
      onLatest: 'আপুনি শেহতীয়া সংস্কৰণত আছে।',
      installing: 'এটা আপডেট এতিয়া ইনষ্টল হৈ আছে।',
      cantUpdate: 'এই বিল্ডে অ্যাপৰ ভিতৰৰ পৰা নিজকে আপডেট কৰিব নোৱাৰে।',
      cantReach: 'আমি আপডেট ছাৰ্ভাৰত সংযোগ কৰিব নোৱাৰিলো।',
      tapCheck: 'আপডেট বিচাৰিবলৈ "এতিয়া পৰীক্ষা কৰক" টেপ কৰক।',
      justNowSuffix: '· এইমাত্ৰ',
      automaticUpdates: 'স্বয়ংক্ৰিয় আপডেট',
      automaticUpdatesDesc: 'OpenAmer এ পটভূমিত স্বয়ংক্ৰিয়ভাৱে আপডেট পৰীক্ষা কৰে আৰু এটা প্ৰস্তুত হ’লে আপোনাক জনায়।',
      never: 'কেতিয়াও নহয়',
      justNow: 'এইমাত্ৰ',
      version: value => `সংস্কৰণ ${value}`,
      updateReady: count => `এটা নতুন আপডেট প্ৰস্তুত (${count} পৰিবৰ্তন ${count === 1 ? '' : 's'} অন্তৰ্ভুক্ত)।`,
      lastChecked: age => `শেষত যাচাই ${age}`,
      branchCommit: (branch, commit) => `শাখা ${branch} · কমিট ${commit}`,
      minAgo: count => `${count} মিনিট আগে`,
      hoursAgo: count => `${count} ঘণ্টা আগে`,
      daysAgo: count => `${count} দিন আগে`
    },
    config: {
      none: 'কোনো নহয়',
      noneParen: '(কোনো নহয়)',
      builtinOnly: 'কেৱল বিল্ট-ইন',
      notSet: 'ছেট কৰা নাই',
      commaSeparated: 'কমা-বিভক্ত মানসমূহ',
      loading: 'OpenAmer কনফিগাৰেশ্যন লোড কৰি আছে...',
      emptyTitle: 'কনফিগাৰ কৰিবলৈ একো নাই',
      emptyDesc: 'এই অংশত কোনো সমন্বয়যোগ্য ছেটিংছ নাই।',
      failedLoad: "ছেটিংছ লোড কৰাত বিফল হ'ল",
      autosaveFailed: "অটোছেভ বিফল হ'ল",
      imported: "কনফিগ ইমপ'ৰ্ট কৰা হ'ল",
      invalidJson: 'অবৈধ কনফিগ JSON',
      keepAwakeTitle: 'কম্পিউটাৰ জাগ্ৰত ৰাখক',
      keepAwakeDesc:
        "এই মেচিনটো টোপনি নোযোৱাকৈ ৰাখক, যাতে দীঘলীয়া বা ৰাতিজুৰা ৰানসমূহ চলি থাকে। ডিচপ্লে' এতিয়াও ম্লান হ'ব পাৰে।"
    },
    credentials: {
      pasteKey: 'কী পেষ্ট কৰক',
      optional: 'ঐচ্ছিক',
      enterValueFirst: 'প্ৰথমে এটা মান দিয়ক।',
      couldNotSave: "ক্ৰেডেন্সিয়েল সংৰক্ষণ কৰিব পৰা নগ'ল।",
      remove: 'আঁতৰাওক',
      getKey: 'এটা কী লওক',
      saving: 'সংৰক্ষণ কৰি আছে',
      pasteLabelKey: label => `${label} কী পেষ্ট কৰক`
    },
    envActions: {
      credentialActions: 'প্ৰমাণপত্ৰ কাৰ্য',
      manageInKeys: 'API Keys-ত পৰিচালনা কৰক',
      docs: 'ডকছ',
      hideValue: 'মান লুকুৱাওক',
      revealValue: 'মান দেখুৱাওক',
      replace: 'প্ৰতিস্থাপন কৰক',
      set: 'ছেট কৰক',
      clear: 'পৰিষ্কাৰ কৰক',
      actionsFor: label => `${label} বাবে কাৰ্য্য`
    },
    gateway: {
      loading: 'গেটৱে ছেটিংছ লোড কৰি আছে...',
      unavailableTitle: 'গেটৱে ছেটিংছ উপলব্ধ নহয়',
      unavailableDesc: 'ডেস্কটপ IPC ব্রিজে গেটৱে ছেটিংছ উন্মোচন নকৰে।',
      title: 'গেটৱে সংযোগ',
      envOverride: 'env অভাৰৰাইড',
      intro:
        'OpenAmer Desktop এ ডিফল্টভাৱে নিজৰ স্থানীয় গেটৱে আৰম্ভ কৰে। যেতিয়া আপুনি এই এপ্লিকেশ্যনে আন মেচিনত বা বিশ্বস্ত প্ৰক্সিৰ পিছত চলি থকা OpenAmer বেকএণ্ড নিয়ন্ত্ৰণ কৰিব বিচাৰে, তেতিয়া ৰিমোট গেটৱে ব্যৱহাৰ কৰক। তলৰ প্ৰফাইল এটা বাছনি কৰি ইয়াক নিজৰ ৰিমোট হোষ্ট দিয়ক।',
      appliesTo: 'প্ৰযোজ্য',
      allProfiles: 'সকলো প্ৰফাইল',
      defaultConnection: 'যি প্ৰফাইলৰ নিজৰ অভাৰৰাইড নাই, তাৰ বাবে ডিফল্ট সংযোগ।',
      envOverrideTitle: 'পৰিৱেশ চলকসমূহে এই ডেস্কটপ ছেছন নিয়ন্ত্ৰণ কৰি আছে।',
      envOverrideDesc:
        'তলৰ সংৰক্ষিত ছেটিং ব্যৱহাৰ কৰিবলৈ OPENAMER_DESKTOP_REMOTE_URL আৰু OPENAMER_DESKTOP_REMOTE_TOKEN আনছেট কৰক।',
      modeTitle: "সংযোগ ম'ড",
      localTitle: 'স্থানীয় গেটৱে',
      localDesc: 'localhostত ব্যক্তিগত OpenAmer বেকএণ্ড আৰম্ভ কৰক। ই ডিফল্ট আৰু অফলাইনত কাম কৰে।',
      inheritTitle: 'ডিফল্ট গেটৱে ব্যৱহাৰ কৰক',
      inheritDesc: 'এই প্ৰফাইলৰ অভাৰৰাইড আঁতৰাই ডিফল্ট সংযোগ ব্যৱহাৰ কৰক।',
      remoteTitle: 'দূৰৱৰ্তী গেটৱে',
      remoteDesc: 'এই ডেস্কটপ শ্বেলটো এটা দূৰৱৰ্তী OpenAmer বেকএণ্ডলৈ সংযোগ কৰক।',
      remoteAuthHint:
        'হোষ্টেড গেটৱেসমূহে OAuth বা ব্যৱহাৰকাৰীনাম আৰু পাছৱৰ্ড ব্যৱহাৰ কৰে; স্ব-হোষ্টেডবোৰে ছেছন টোকেন ব্যৱহাৰ কৰিব পাৰে।',
      cloudTitle: 'OpenAmer ক্লাউড',
      cloudDesc:
        "OpenAmer Cloud লৈ এবাৰ ছাইন ইন কৰি আপোনাৰ একাউণ্টৰ এজেণ্টসমূহৰ পৰা বাছনি কৰক — URL পে'ষ্ট কৰাৰ প্ৰয়োজন নাই।",
      cloudSignInTitle: 'OpenAmer ক্লাউড',
      cloudSignIn: 'OpenAmer Cloud লৈ ছাইন ইন কৰক',
      cloudSignedIn: 'OpenAmer Cloud লৈ ছাইন ইন কৰা হৈছে',
      cloudNeedsSignIn: 'আপোনাৰ একাউণ্টৰ এজেণ্টসমূহ আৱিষ্কাৰ কৰিবলৈ OpenAmer Cloud লৈ ছাইন ইন কৰক।',
      cloudSignedInDesc: 'আপুনি ছাইন ইন কৰা আছে। তলৰ পৰা এজন এজেণ্ট বাছনি কৰক; ছেছন স্বয়ংক্ৰিয়ভাৱে ৰিফ্ৰেছ হয়।',
      cloudAgentsTitle: 'আপোনাৰ এজেণ্টসমূহ',
      cloudOrgPickerTitle: 'এটা সংস্থা বাছনি কৰক',
      cloudOrgSelect: 'বাছনি কৰক',
      cloudOrgChange: 'সংস্থা সলনি কৰক',
      cloudLoadingAgents: 'আপোনাৰ এজেণ্টসমূহ লোড কৰি আছে…',
      cloudNoAgents: {
        before: 'এই একাউণ্টত কোনো এজেন্ট পোৱা নাই।',
        linkText: "OpenAmer প'ৰ্টেলত এটা সৃষ্টি কৰক",
        after: ', তাৰ পিছত ৰিফ্ৰেশ কৰক।'
      },
      cloudRefresh: 'ৰিফ্ৰেশ',
      cloudConnect: 'সংযোগ কৰক',
      cloudConnecting: 'সংযোগ কৰি আছে…',
      cloudDiscoverFailed: "আপোনাৰ OpenAmer Cloud এজেন্টসমূহ লোড কৰিব পৰা নগ'ল",
      cloudConnectFailed: "সেই এজেন্টৰ সৈতে সংযোগ কৰিব পৰা নগ'ল",
      cloudSignInFailed: "OpenAmer Cloud ছাইন-ইন ব্যৰ্থ হ'ল",
      cloudSignedOutTitle: "OpenAmer Cloud ৰ পৰা ছাইন আউট হ'ল",
      cloudSignedOutMessage: "OpenAmer Cloud ছেছন পৰিষ্কাৰ কৰা হ'ল।",
      cloudConnectedTitle: 'সংযুক্ত',
      cloudConnectedPill: 'সংযুক্ত',
      cloudAgentProvisioning: 'প্ৰস্তুত কৰি আছে…',
      remoteUrlTitle: 'দূৰৱৰ্তী URL',
      remoteUrlDesc: "দূৰৱৰ্তী ডেশব'ৰ্ড বেকএণ্ডৰ বাবে মূল URL। পথ উপসৰ্গসমূহ সমৰ্থিত, উদাহৰণস্বৰূপে /openamer।",
      probing: 'এই গেটৱেৱে কেনেকৈ প্ৰমাণীকৰণ কৰে তাক পৰীক্ষা কৰি আছে…',
      probeError:
        "এই গেটৱেৰ লগত এতিয়ালৈকে সংযোগ কৰিব পৰা নগ'ল। URL পৰীক্ষা কৰক — ই সঁহাৰি দিলে প্ৰমাণীকৰণ পদ্ধতি দেখুৱা হ'ব।",
      signedIn: 'ছাইন ইন হৈছে',
      signIn: 'ছাইন ইন কৰক',
      signOut: 'ছাইন আউট',
      authTitle: 'প্ৰমাণীকৰণ',
      authSignedInPassword:
        'এই গেটৱে এটা ব্যৱহাৰকাৰীনাম আৰু পাছৱৰ্ড ব্যৱহাৰ কৰে। আপুনি ছাইন ইন কৰা আছে; ছেছন স্বয়ংক্ৰিয়ভাৱে ৰিফ্ৰেছ হয়।',
      authSignedInOauth: 'এই গেটৱে OAuth ব্যৱহাৰ কৰে। আপুনি ছাইন ইন কৰা আছে; ছেছন স্বয়ংক্ৰিয়ভাৱে ৰিফ্ৰেছ হয়।',
      authNeedsPassword:
        'এই গেটৱে এটা ব্যৱহাৰকাৰীনাম আৰু পাছৱৰ্ড ব্যৱহাৰ কৰে। এই ডেস্কটপ এপ্ অনুমোদন কৰিবলৈ ছাইন ইন কৰক।',
      tokenTitle: 'ছেছন টোকেন',
      tokenDesc: 'ডেশবৰ্ড ছেছন টোকেন যি REST আৰু WebSocket প্ৰৱেশৰ বাবে ব্যৱহাৰ হয়। সংৰক্ষিত টোকেন ৰাখিবলৈ খালী এৰক।',
      savedToken: 'সংৰক্ষিত',
      pasteSessionToken: 'ছেছন টোকেন পেষ্ট কৰক',
      testRemote: 'ৰিম’ট পৰীক্ষা কৰক',
      saveForRestart: 'পৰৱৰ্তী ৰিষ্টাৰ্টৰ বাবে সংৰক্ষণ কৰক',
      saveAndReconnect: 'সংৰক্ষণ কৰি পুনৰ সংযোগ কৰক',
      diagnostics: 'ডায়াগনষ্টিক্স',
      diagnosticsDesc: "আপোনাৰ ফাইল মেনেজাৰত `desktop.log` দেখুৱাওক — গেটৱে আৰম্ভ হ'বলৈ বিফল হ'লে উপযোগী।",
      openLogs: 'লগসমূহ খোলক',
      incompleteTitle: 'ৰিম’ট গেটৱে অসম্পূৰ্ণ',
      incompleteSignIn: 'ৰিম’টলৈ সলনি কৰাৰ আগতে এটা ৰিম’ট URL দিয়ক আৰু ছাইন ইন কৰক।',
      incompleteToken: 'ৰিম’টলৈ সলনি কৰাৰ আগতে এটা ৰিম’ট URL আৰু ছেছন টোকেন দিয়ক।',
      incompleteSignInTest: 'পৰীক্ষা কৰাৰ আগতে এটা ৰিম’ট URL দিয়ক আৰু ছাইন ইন কৰক।',
      incompleteTokenTest: 'পৰীক্ষা কৰাৰ আগতে এটা ৰিম’ট URL আৰু ছেছন টোকেন দিয়ক।',
      enterUrlFirst: "প্ৰথমে এটা ৰিম'ট URL লিখক।",
      restartingTitle: 'গেটৱে সংযোগ পুনৰাৰম্ভ হৈছে',
      savedTitle: "গেটৱে ছেটিংছ সংৰক্ষিত হ'ল",
      restartingMessage: 'OpenAmer Desktop-এ সংৰক্ষিত ছেটিংছ ব্যৱহাৰ কৰি পুনৰ সংযোগ কৰিব — শ্বেল খোলা থাকিব।',
      savedMessage: 'পৰৱৰ্তী পুনৰাৰম্ভৰ বাবে সংৰক্ষিত।',
      reachableTitle: "ৰিম'ট গেটৱে সংযোগযোগ্য",
      signedOutTitle: 'ছাইন আউট হৈছে',
      signedOutMessage: "ৰিম'ট গেটৱে ছেছন পৰিষ্কাৰ কৰা হ'ল।",
      failedLoad: "গেটৱে ছেটিংছ লোড কৰাত ব্যৰ্থ হ'ল",
      signInFailed: "ছাইন-ইন ব্যৰ্থ হ'ল",
      signOutFailed: "ছাইন-আউট ব্যৰ্থ হ'ল",
      testFailed: "ৰিম'ট গেটৱে পৰীক্ষা ব্যৰ্থ হ'ল",
      applyFailed: "গেটৱে ছেটিংছ প্ৰয়োগ কৰিব পৰা নগ'ল",
      saveFailed: "গেটৱে ছেটিংছ সংৰক্ষণ কৰিব পৰা নগ'ল",
      sshTitle: 'SSH ৰ জৰিয়তে সংযোগ কৰক',
      sshDesc:
        "OpenAmer ৰিম'টত SSH ৰ জৰিয়তে আৰম্ভ কৰা হয় আৰু এই এপলৈ টানেল কৰা হয় — আৰম্ভ কৰিবলগীয়া বা নিজে উন্মুক্ত কৰিবলগীয়া একো নাই। হোস্টলৈ কাৰ্যক্ষম কী-ভিত্তিক SSH প্ৰৱেশৰ প্ৰয়োজন।",
      sshTrustHint: 'প্ৰথমে উপস্থাপন কৰা হোস্ট কী বিশ্বাস কৰি পিন কৰা হয়; পিছৰ পৰিৱৰ্তনসমূহ বিফল-বন্ধ হয়।',
      sshHostTitle: 'হোস্ট',
      sshHostDesc: 'user@host, বা ~/.ssh/config ৰ পৰা এটা হোস্ট উপনাম।',
      sshHostPick: 'এটা হোস্ট বাছনি কৰক…',
      sshHostPickTitle: 'হোষ্ট',
      sshHostPickDesc: '~/.ssh/config ৰ পৰা এটা হোষ্ট এলিয়াছ, বা নিজে লিখিবলৈ Custom।',
      sshHostCustom: 'Custom (হাতেৰে লিখক)…',
      sshUserTitle: 'ব্যৱহাৰকাৰী',
      sshUserDesc: 'খালী = ~/.ssh/config বা আপোনাৰ বৰ্তমান ব্যৱহাৰকাৰী।',
      sshUserPlaceholder: '~/.ssh/config ৰ পৰা',
      sshPortTitle: 'পোৰ্ট',
      sshPortDesc: 'খালী = 22 বা ~/.ssh/config ৰ পোৰ্ট।',
      sshKeyTitle: 'পৰিচয় ফাইল',
      sshKeyDesc: 'ব্যক্তিগত কী পথ। খালী = ssh-agent বা ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer পথ (বৈকল্পিক)',
      sshOpenAmerPathDesc: 'দূৰৰ openamer বাইনাৰীৰ সম্পূৰ্ণ পথ। খালী = স্বয়ংক্ৰিয় চিনাক্ত।',
      sshOpenAmerPathPlaceholder: 'স্বয়ংক্ৰিয় চিনাক্ত',
      sshTestConnection: 'SSH পৰীক্ষা কৰক',
      sshConnect: 'সংযোগ কৰক',
      sshButtonsHint: 'সংৰক্ষণ পৰৱৰ্তী লঞ্চত প্ৰযোজ্য। সংযোগে এতিয়া পুনৰ সংযোগ কৰে।',
      sshIncompleteHost: 'সংযোগ কৰাৰ আগতে SSH হোষ্ট লিখক।',
      sshErrUnreachable: "SSH ৰ জৰিয়তে সেই হোষ্ট পাব পৰা নগ'ল। হোষ্ট, পোৰ্ট, আৰু নেটৱৰ্ক পৰীক্ষা কৰক।",
      sshErrAuth:
        'SSH প্ৰমাণীকৰণ বিফল। আপোনাৰ কী ssh-agent (ssh-add) ত লোড কৰক বা ~/.ssh/config ত IdentityFile সংহতি কৰক — OpenAmer এ ssh অ-ইণ্টাৰেক্টিভভাৱে চলায়।',
      sshErrHostKey:
        'শেষ সংযোগৰ পিছত হোষ্ট কী সলনি হৈছে। এইটো আশানুৰূপ হয় নে পৰীক্ষা কৰক, তাৰ পিছত ssh-keygen -R <host> চলাওক আৰু পুনৰ সংযোগ কৰক।',
      sshErrNotInstalled:
        "ৰিম'ট হ'ষ্টত OpenAmer ইনষ্টল কৰা নাই। তাত ইয়াক ইনষ্টল কৰক (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) বা OpenAmer পথ নিৰ্ধাৰণ কৰক।",
      sshErrPlatform:
        "ৰিম'ট প্লেটফৰ্ম সমৰ্থিত নহয়। OpenAmer Desktop SSH ম'ডে Linux, macOS, আৰু Windows ৰিম'ট হ'ষ্ট সমৰ্থন কৰে।",
      sshErrTimeout: "SSH সংযোগৰ সময় উকলি গ'ল। হ'ষ্ট উপলব্ধ নহ'ব পাৰে বা সুপ্ত অৱস্থাত থাকিব পাৰে।",
      sshErrUpdateRequired: "Desktop SSH-ৰ সৈতে সংযোগ কৰাৰ আগতে ৰিম'ট হ'ষ্টত OpenAmer আপডেট কৰক।",
      sshErrUnknown: "SSH সংযোগ বিফল হ'ল।",
      profileConnection: profile =>
        `সংযোগ শুধুমাত্র তখন ব্যৱহাৰ কৰা হয় যেতিয়া “${profile}” সক্ৰিয় প্ৰোফাইল। ইয়াৰ ওভাৰাইড অপসাৰণ কৰিবলৈ ডিফল্ট গেটওয়ে ব্যৱহাৰ কৰক চুজ কৰক।`,
      cloudOrgRole: role => `ভূমিকা: ${role}`,
      cloudConnectedTo: name => `${name}ত সংযুক্ত।`,
      cloudStatusLabel: status => `অবস্থা: ${status}`,
      signInWith: provider => `${provider}দ্বাৰা সাইন ইন কৰক`,
      authNeedsOauth: provider =>
        `ইই গেটওয়ে OAuth ব্যৱহাৰ কৰে। ইই ডেস্কটপ অ্যাপটো অনুমোদন কৰিবলৈ ${provider}দ্বাৰা সাইন ইন কৰক।`,
      existingToken: value => `মৌজুদ টোকেন ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''}ত সংযুক্ত`,
      sshReachable: (host, platform) => `প্ৰাপ্য: ${host} (${platform}) — OpenAmer পোৱা গেল`
    },
    keys: {
      loading: 'API কী আৰু ক্ৰেডেন্সিয়েল লোড কৰি আছে...',
      failedLoad: "API কীসমূহ লোড হ'ব নোৱাৰিলে।",
      empty: 'এই শ্ৰেণীত এতিয়াও একো কনফিগাৰ কৰা নাই।'
    },
    mcp: {
      loading: 'MCP চাৰ্ভাৰসমূহ লোড কৰি আছে...',
      failedLoad: "MCP কনফিগ লোড কৰাত বিফল হ'ল।",
      nameRequiredTitle: 'নাম প্ৰয়োজনীয়',
      nameRequiredMessage: 'এই MCP চাৰ্ভাৰটোৰ বাবে এটা কনফিগ কী দিয়ক।',
      objectRequired: "চাৰ্ভাৰ কনফিগ এটা JSON অবজেক্ট হ'ব লাগিব।",
      invalidJson: 'অবৈধ MCP JSON',
      saveFailed: "সংৰক্ষণ বিফল হ'ল।",
      removeFailed: "আঁতৰোৱাত বিফল হ'ল।",
      gatewayUnavailableTitle: 'গেটৱে উপলব্ধ নহয়',
      gatewayUnavailableMessage: 'MCP পুনৰ লোড কৰাৰ আগতে গেটৱে পুনৰ সংযোগ কৰক।',
      reloadedTitle: "MCP টুলসমূহ পুনৰ লোড কৰা হ'ল।",
      reloadedMessage: 'নতুন টুল স্কিমাসমূহ নতুন টাৰ্ণত প্ৰযোজ্য হয়।',
      reloadFailed: 'MCP পুনৰ লোড ব্যৰ্থ',
      savedTitle: 'MCP ছাৰ্ভাৰ সংৰক্ষিত',
      newServer: 'নতুন ছাৰ্ভাৰ',
      reload: 'MCP পুনৰ লোড কৰক',
      reloading: 'পুনৰ লোড হৈ আছে...',
      emptyTitle: 'কোনো MCP ছাৰ্ভাৰ নাই',
      emptyDesc: 'MCP সঁজুলি উন্মুক্ত কৰিবলৈ stdio বা HTTP ছাৰ্ভাৰ যোগ কৰক।',
      disabled: 'নিষ্ক্ৰিয়',
      editServer: 'ছাৰ্ভাৰ সম্পাদনা কৰক',
      name: 'নাম',
      serverJson: 'ছাৰ্ভাৰ JSON',
      remove: 'আঁতৰাওক',
      saveServer: 'ছাৰ্ভাৰ সংৰক্ষণ কৰক',
      test: 'সংযোগ পৰীক্ষা কৰক',
      testing: 'পৰীক্ষা কৰি আছে...',
      testFailed: "সংযোগ ব্যৰ্থ হ'ল",
      tabServers: 'ছাৰ্ভাৰসমূহ',
      tabCatalog: 'কেটালগ',
      catalogLoading: 'MCP কেটালগ লোড হৈ আছে...',
      catalogLoadFailed: "MCP কেটালগ লোড কৰাত ব্যৰ্থ হ'ল",
      catalogEmpty: 'কোনো কেটলগ এন্ট্ৰি উপলব্ধ নাই।',
      catalogInstalled: 'ইনস্টল কৰা হৈছে',
      catalogEnabled: 'সক্ৰিয়',
      catalogNeedsInstall: 'বিল্ড প্ৰয়োজন',
      catalogInstall: 'ইনস্টল কৰক',
      catalogInstalling: 'ইনস্টল কৰি আছে...',
      catalogEnvRequired: 'ইনস্টল কৰাৰ আগতে প্ৰয়োজনীয় মান দিয়ক।',
      statusConnecting: 'সংযোগ কৰি আছে…',
      statusNeedsAuth: 'প্ৰমাণীকৰণ প্ৰয়োজন',
      statusError: 'ত্ৰুটি',
      statusOff: 'বন্ধ',
      allServers: 'সকলো চাৰ্ভাৰ',
      authenticatedTitle: 'প্ৰমাণীকৃত',
      waitingForBrowser: 'ব্ৰাউজাৰলৈ অপেক্ষা কৰি আছে…',
      authenticate: 'প্ৰমাণীকৰণ কৰক',
      unsavedConnect: 'সংৰক্ষণ নোহোৱা — সংযোগ কৰিবলৈ mcp.json সংৰক্ষণ কৰক।',
      noOutput: 'এতিয়ালৈকে কোনো আউটপুট নাই।',
      savedMessage: name => `${name} MCP ৰিলোডৰ পিছত প্ৰযোজ্য।`,
      testOk: count => `সংযুক্ত — ${count} টুল${count === 1 ? '' : 's'} উপলব্ধ`,
      enableServer: name => `${name} সক্ৰিয় কৰক`,
      disableServer: name => `${name} নিষ্ক্ৰিয় কৰক`,
      serverEnabled: name => `${name} সক্ৰিয় — নতুন চেশনত প্ৰযোজ্য।`,
      serverDisabled: name => `${name} নিষ্ক্ৰিয় — নতুন চেশনত প্ৰযোজ্য।`,
      toggleFailed: name => `${name} টগল কৰিবে ব্যৰ্থ হ'ল`,
      catalogInstallStarted: name => `${name} ইনষ্টল কৰি আছে... সেশন সম্পন্ন হ'লে নতুন চেশনত প্ৰযোজ্য।`,
      catalogInstallFailed: name => `${name} ইনষ্টল কৰিবে ব্যৰ্থ হ'ল`,
      catalogEnvPrompt: name => `${name}ত প্ৰমাণপত্ৰ প্ৰয়োজন`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} সক্ৰিয়`,
      authenticatedMessage: (server, count) => `${server}: ${count} টুল`,
      enableTool: tool => `${tool} সক্ৰিয় কৰক`,
      disableTool: tool => `${tool} নিষ্ক্ৰিয় কৰক`
    },
    model: {
      loading: 'মডেল কনফিগাৰেচন লোড কৰি আছে...',
      appliesDesc: "নতুন ছেছনত প্ৰযোজ্য। সক্ৰিয় চেট সলনি কৰিবলৈ কম্প'জাৰত মডেল পিকাৰ ব্যৱহাৰ কৰক।",
      provider: 'প্ৰদানকাৰী',
      model: 'মডেল',
      applying: 'প্ৰয়োগ কৰি আছে...',
      defaultsLabel: 'ডিফল্টসমূহ',
      reasoning: 'যুক্তি',
      reasoningOff: 'বন্ধ',
      defaultsFailed: 'মডেল ডিফল্ট সংৰক্ষণ কৰিব নোৱাৰিলে',
      auxiliaryTitle: 'সহায়ক মডেলসমূহ',
      resetAllToMain: 'সকলো মূললৈ ৰিছেট কৰক',
      auxiliaryDesc:
        'সহায়ক কাৰ্যসমূহ ডিফল্টভাৱে মূল মডেলত চলে। ওভাৰৰাইড কৰিবলৈ যিকোনো কাৰ্যত নিৰ্দিষ্ট মডেল নিয়োগ কৰক।',
      setToMain: 'মূললৈ ছেট কৰক',
      change: 'সলনি কৰক',
      autoUseMain: 'স্বয়ং · মূল মডেল ব্যৱহাৰ কৰক',
      providerDefault: '(প্ৰদানকাৰী ডিফল্ট)',
      fallbackAdd: 'ফলবেক যোগ কৰক',
      fallbackEmpty: 'কোনো ফলবেক মডেল নাই — ডিফল্ট মডেল ব্যৱহাৰ কৰা হয় যদিহে ই বিফল নহয়।',
      notInCatalog: "এই প্ৰদানকাৰীৰ মডেল তালিকাত নাই — কলসমূহ বেকআপলৈ ফলবেক হ'ব পাৰে।",
      tasks: {
        vision: {
          label: 'দৃষ্টি',
          hint: 'ছবি বিশ্লেষণ'
        },
        web_extract: {
          label: 'ৱেব এক্সট্ৰেক্ট',
          hint: 'পৃষ্ঠা সাৰাংশ'
        },
        compression: {
          label: 'সংকোচন',
          hint: 'প্ৰসংগ সংকোচন'
        },
        skills_hub: {
          label: 'দক্ষতা কেন্দ্ৰ',
          hint: 'দক্ষতা সন্ধান'
        },
        approval: {
          label: 'অনুমোদন',
          hint: 'স্মাৰ্ট স্বয়ং-অনুমোদন'
        },
        mcp: {
          label: 'এমসিপি',
          hint: 'MCP সঁজুলি ৰাউটিং'
        },
        title_generation: {
          label: 'শিৰোনাম জেন',
          hint: 'অধিবেশন শিৰোনাম'
        },
        curator: {
          label: 'কিউৰেটৰ',
          hint: 'দক্ষতা-ব্যৱহাৰ পৰ্যালোচনা'
        }
      },
      moaDesc:
        'Mixture of Agents প্ৰোভাইডাৰ অধীন মডেল হিচাপে দেখুওৱা নামযুক্ত প্ৰিছেট কনফিগাৰ কৰা। এগ্ৰিগেটৰটো হৈছে কাৰ্যকৰী মডেল — ইয়ে টুল লুপৰ প্ৰতিটো পদ চলায় আৰু ৰানৰ বেছিভাগ ব্যয় তাৰ প্ৰোভাইডাৰক দিয়া হয়।',
      staleAux: (count, names, provider) =>
        `${count} সহায়ক কাজ${count === 1 ? '' : 's'} (${names}) এতিয়াও ${provider} ত চলে, আপোনাৰ মূল মডেলত নহয়।`,
      otherProviders: 'অন্য প্ৰোভাইডাৰসমূহ',
      setDefault: 'ডিফল্ট সেট কৰা',
      addPreset: 'প্ৰিছেট যোগ কৰা',
      addReference: 'ৰেফাৰেন্স মডেল যোগ কৰা',
      aggregator: 'এগ্ৰিগেটৰ'
    },
    providers: {
      connectAccount: 'এটা একাউণ্ট সংযোগ কৰক',
      haveApiKey: 'ইয়াৰ পৰিৱৰ্তে API key আছে?',
      intro:
        'ছাবস্ক্ৰিপশনৰ সৈতে ছাইন ইন কৰক — কপি কৰিবলৈ কোনো API key নাই। OpenAmer-এ আপোনাৰ বাবে ব্ৰাউজাৰ ছাইন-ইন চলায়, ইয়াতেই এপত।',
      connected: 'সংযুক্ত',
      collapse: 'সংকুচিত কৰক',
      connectAnother: 'অন্য এজন প্ৰদানকাৰী সংযোগ কৰক',
      otherProviders: 'অন্য প্ৰদানকাৰীসকল',
      disconnect: 'সংযোগ বিচ্ছিন্ন কৰক',
      disconnectInTerminal: 'সংযোগ বিচ্ছিন্ন কৰক (টাৰ্মিনেলত আঁতৰোৱা আদেশ চলায়)',
      removedTitle: 'একাউণ্ট আঁতৰোৱা হৈছে',
      noProviderKeys: 'কোনো প্ৰদানকাৰী API কী উপলব্ধ নাই।',
      searchKeys: 'প্ৰদানকাৰী সন্ধান কৰক…',
      noKeysMatch: 'আপোনাৰ সন্ধানৰ সৈতে কোনো প্ৰদানকাৰী মিল নাই।',
      localEndpoint: {
        title: 'স্থানীয় / কাষ্টম এণ্ডপইণ্ট',
        description:
          'OpenAmer-ক যিকোনো OpenAI-সামঞ্জস্যপূৰ্ণ এণ্ডপইণ্টলৈ নিৰ্দেশ কৰক (Zyphra, vLLM, llama.cpp, Ollama, আদি)।'
      },
      loading: 'প্ৰদানকাৰী লোড কৰি আছে...',
      removeConfirm: provider => `${provider} অপসাৰণ কৰিব?`,
      removeExternalGeneric: provider => `${provider} ইয়াৰ নিজৰ CLI দ্বাৰা পৰিচালিত — সেখানে অপসাৰণ কৰক।`,
      removeKeyManaged: provider => `${provider} API কীদ্বাৰা কনফিগাৰ কৰা হৈছে। API Keysৰ পৰা অপসাৰণ কৰক।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ডিসকানেক্ট কৰিব? ইয়াত টাৰ্মিনেলত "${command}" ৰান কৰিব প্ৰমাণপত্ৰ পাৰি হ'ব।`,
      removeTerminalRunning: provider => `টাৰ্মিনেলত ${provider} ডিসকানেক্ট ৰান কৰি আছে…`,
      removedMessage: provider => `${provider} অপসাৰণ কৰা হ'ল।`,
      failedRemove: provider => `${provider} অপসাৰণ কৰিব নোৱাৰে`
    },
    sessions: {
      loading: 'সংৰক্ষিত অধিৱেশন লোড কৰি আছে…',
      archivedTitle: 'সংৰক্ষিত অধিৱেশন',
      archivedIntro:
        'আৰ্কাইভ কৰা চেটসমূহ ছাইডবাৰৰ পৰা লুকুৱাই ৰখা হয় কিন্তু ইয়াৰ সকলো বাৰ্তা ৰখা হয়। ছাইডবাৰত চেট এটাত Ctrl/⌘ ক্লিক কৰি আৰ্কাইভ কৰক।',
      emptyArchivedTitle: 'কিছুই সংৰক্ষিত নাই',
      emptyArchivedDesc: 'ইয়াত লুকুৱাবলৈ এটা চেট সংৰক্ষণ কৰক।',
      unarchive: 'সংৰক্ষণমুক্ত কৰক',
      deletePermanently: 'স্থায়ীভাৱে মচক',
      restored: 'পুনৰুদ্ধাৰ কৰা হৈছে',
      autoArchiveTitle: 'পুৰণি চেট স্বয়ংক্ৰিয়ভাৱে সংৰক্ষণ কৰক',
      autoArchiveDesc:
        'কিছুসময়ৰ বাবে স্পৰ্শ নকৰা চেটবোৰ স্বয়ংক্ৰিয়ভাৱে সংৰক্ষণ কৰক। পিন কৰা চেটবোৰ কেতিয়াও সংৰক্ষণ নহয়, আৰু কিছুই মচা নহয় — সংৰক্ষিত চেটবোৰ কেৱল ইয়ালৈ স্থানান্তৰিত হয়।',
      autoArchiveDaysLabel: 'ইয়াৰ পিছত সংৰক্ষণ কৰক',
      autoArchiveDaysUnit: 'নিষ্ক্ৰিয়তাৰ দিন',
      autoArchiveFailed: "অটো-আৰ্কাইভ আপডেট কৰিব পৰা নগ'ল",
      defaultDirTitle: 'ডিফল্ট প্ৰজেক্ট ডাইৰেক্টৰি',
      defaultDirDesc:
        'নতুন ছেছন এই ফোল্ডাৰত আৰম্ভ হয় যদিহে আপুনি অন্য এটা বাছনি নকৰে। হোম ডাইৰেক্টৰি ব্যৱহাৰ কৰিবলৈ ইয়াক ছেট নকৰাকৈ ৰাখক।',
      defaultDirUpdated: 'ডিফল্ট প্ৰজেক্ট ডাইৰেক্টৰি আপডেট হৈছে — প্ৰভাৱ পেলাবলৈ নতুন চেট (Ctrl/⌘+N) আৰম্ভ কৰক',
      change: 'সলনি কৰক',
      choose: 'বাছনি কৰক',
      clear: 'পৰিষ্কাৰ কৰক',
      notSet: 'ছেট কৰা নাই',
      failedLoad: "আৰ্কাইভ কৰা ছেছনসমূহ লোড কৰিব পৰা নগ'ল",
      unarchiveFailed: "আনআৰ্কাইভ কৰাত ব্যৰ্থ হ'ল",
      deleteFailed: "মচাত ব্যৰ্থ হ'ল",
      updateDirFailed: "ডিফল্ট ডাইৰেক্টৰি আপডেট কৰিব পৰা নগ'ল",
      clearDirFailed: "ডিফল্ট ডাইৰেক্টৰি পৰিষ্কাৰ কৰিব পৰা নগ'ল",
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" চিৰকালিক মুচিব? ইয়াক পূৰ্বৱত কৰিব নোৱাৰে।`,
      defaultsTo: label => `ডিফল্ট ${label}।`
    },
    toolsets: {
      loadingConfig: 'কনফিগাৰেচন লোড কৰি আছে',
      savedTitle: "ক্ৰেডেন্সিয়েল সংৰক্ষণ কৰা হ'ল",
      removedTitle: "ক্ৰেডেন্সিয়েল আঁতৰোৱা হ'ল",
      set: 'ছেট কৰক',
      notSet: 'ছেট কৰা নাই',
      selectedTitle: "প্ৰ'ভাইডাৰ বাছনি কৰা হ'ল",
      failedLoad: "টুল কনফিগাৰেচন লোড কৰাত ব্যৰ্থ হ'ল",
      noProviderOptions:
        'এই টুলছেটত কোনো প্ৰদানকাৰী বিকল্প নাই — ইয়াক সক্ৰিয় কৰক আৰু আপোনাৰ বৰ্তমান ছেটআপৰ সৈতে কাম কৰিব।',
      noProviders: 'এই টুলছেটৰ বাবে এতিয়া কোনো প্ৰদানকাৰী উপলব্ধ নাই।',
      ready: 'সাজু',
      needsSignIn: 'ছাইন-ইন কৰিব লাগিব',
      needsSetup: 'ছেটআপ কৰিব লাগিব',
      openamerIncluded: 'OpenAmer ছাবস্ক্ৰিপশনৰ সৈতে অন্তৰ্ভুক্ত — সক্ৰিয় কৰিবলৈ OpenAmer Portalত ছাইন ইন কৰক।',
      openamerAuthNeededTitle: 'OpenAmer Portalত ছাইন ইন কৰক',
      openamerAuthSignIn: 'ছাইন ইন কৰক',
      openamerAuthDoneTitle: 'OpenAmer Portal সংযুক্ত হৈছে',
      openamerAuthDoneMessage: 'আপোনাৰ ছাবস্ক্ৰিপশন বেকএণ্ডসমূহ এতিয়া সক্ৰিয়।',
      openamerAuthFailed: "OpenAmer Portal ছাইন-ইন সম্পূৰ্ণ নহ'ল",
      noApiKeyRequired: 'API keyৰ প্ৰয়োজন নাই।',
      postSetupInstalledHint: "ইনস্টল কৰা হৈছে। কিবা বেয়া হ'লেহে ছেটআপ পুনৰ চলাওক।",
      postSetupRun: 'ছেটআপ চলাওক',
      postSetupRerun: 'ছেটআপ পুনৰ চলাওক',
      postSetupInstalled: 'ইনস্টল কৰা হৈছে',
      postSetupRunning: 'ইনস্টল কৰি আছে…',
      postSetupStarting: 'আৰম্ভ কৰি আছে…',
      postSetupCompleteTitle: 'ছেটআপ সম্পূৰ্ণ',
      postSetupErrorTitle: "ছেটআপত ত্ৰুটিৰ সৈতে সমাপ্ত হ'ল",
      webCapabilityUnset: 'ছেট কৰা নাই',
      webUseForSearch: 'সন্ধানৰ বাবে ব্যৱহাৰ কৰক',
      webUseForExtract: 'এক্সট্ৰেক্টৰ বাবে ব্যৱহাৰ কৰক',
      webUsedForSearch: 'সন্ধান বেকএণ্ড',
      webUsedForExtract: 'এক্সট্ৰেক্ট বেকএণ্ড',
      loadingModels: 'মডেল কেটালগ লোড কৰি আছে...',
      modelSectionTitle: 'মডেল',
      modelInUse: 'ব্যৱহাৰত আছে',
      modelDefault: 'ডিফল্ট',
      modelInactiveHint: 'ইয়াৰ মডেল সলনি কৰিবলৈ প্ৰথমে এই বেকএণ্ডটো বাছনি কৰক।',
      modelSelectedTitle: 'মডেল বাছনি কৰা হৈছে',
      terminalBackend: {
        sectionTitle: 'এক্সিকিউচন বেকএণ্ড',
        loading: 'এক্সিকিউচন বেকএণ্ডসমূহ পৰীক্ষা কৰি আছে…',
        failedLoad: "টাৰ্মিনেল বেকএণ্ডসমূহ লোড কৰিব পৰা নগ'ল",
        ready: 'প্ৰস্তুত',
        needsSetup: 'ছেটআপ প্ৰয়োজন',
        unavailable: 'উপলব্ধ নহয়',
        inUse: 'ব্যৱহাৰত আছে',
        selectedTitle: 'বেকএণ্ড বাছনি কৰা হৈছে',
        needsSetupHint: "আপুনি এতিয়া এই বেকএণ্ডটো বাছনি কৰিব পাৰে — ছেটআপ সম্পূৰ্ণ নোহোৱালৈকে কমান্ডসমূহ বিফল হ'ব।",
        selectedMessage: backend => `টাৰ্মিনেল কমান্ড এতিয়া ${backend} দ্বাৰা চলে। নতুন চেশনসমূহত প্ৰযোজ্য।`,
        failedSelect: backend => `${backend} চয়ন কৰিব নোৱাৰিল`
      },
      savedMessage: key => `${key} আপডেট কৰা হ'ল।`,
      removedMessage: key => `${key} অপসাৰণ কৰা হ'ল।`,
      failedSave: key => `${key} সংৰক্ষণ কৰিবে ব্যৰ্থ হ'ল`,
      failedRemove: key => `${key} অপসাৰণ কৰিবে ব্যৰ্থ হ'ল`,
      failedReveal: key => `${key} প্০কাশ কৰিবে ব্যৰ্থ হ'ল`,
      removeConfirm: key => `.env ৰ পৰা ${key} অপসাৰণ কৰিব?`,
      selectedMessage: provider => `${provider} এতিয়া সক্ৰিয়।`,
      failedSelect: provider => `${provider} চয়ন কৰিব নোৱাৰিল`,
      openamerAuthNeededMessage: provider =>
        `${provider} সংৰক্ষিত কৰা হৈছে, কিন্তু আপুনি OpenAmer Portal-ত সাইন ইন নকৰিব লগত সক্রিয় নহব।`,
      postSetupHint: step =>
        `ইয় ব্যাকএণ্ডৰ একবাৰ ইনস্টল প্ৰয়োজন (${step})। ইয় মেশিনত চলে — কেইমান মিনিট লাগিব পাৰে।`,
      postSetupCompleteMessage: step => `${step} ইনস্টল হৈছে।`,
      postSetupErrorMessage: step => `${step} লগ চেক কৰক।`,
      postSetupFailed: step => `${step} সেটআপ চালিব নোৱাৰিল`,
      webSearchActive: backend => `সন্ধান: ${backend}`,
      webExtractActive: backend => `নিষ্কাশন: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} এতিয়া ৱেব ${capability} হ্যান্ডল কৰে।`,
      failedSelectCapability: provider => `${provider} সেট কৰিব নোৱাৰিল`,
      modelCount: count => `${count} মডেল${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} নতুন চেশনসমূহত প্ৰযোজ্য।`,
      failedSelectModel: model => `${model} চয়ন কৰিব নোৱাৰিল`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'কাষ্টম এণ্ডপইণ্ট',
      delete: 'এণ্ডপইণ্ট মচক',
      emptyTitle: 'কোনো কাষ্টম এণ্ডপইণ্ট নাই',
      emptyDesc: 'তলত OpenAI-সামঞ্জস্যপূৰ্ণ এণ্ডপইণ্ট যোগ কৰক।',
      providerId: 'প্ৰদানকাৰী ID',
      endpointUrl: 'এণ্ডপইণ্ট URL',
      defaultModel: 'ডিফল্ট মডেল',
      apiKey: 'API কী',
      useForNewChats: 'নতুন চাটৰ বাবে ব্যৱহাৰ কৰক',
      discover: 'মডেল আৱিষ্কাৰ কৰক',
      newEndpoint: 'নতুন এন্ডপইণ্ট'
    },
    computerUse: {
      checking: 'কম্পিউটাৰ ব্যৱহাৰৰ অৱস্থা পৰীক্ষা কৰা হৈছে…',
      installHint: 'এই মেচিনটি চালাবলৈ তলত cua-driver বেকএণ্ড ইনস্টল কৰা।',
      screenRecording: 'স্ক্ৰীন ৰেকৰ্ডিং',
      driverHealth: 'ড্ৰাইভাৰৰ স্বাস্থ্য',
      ready: 'কম্পিউটাৰ ব্যৱহাৰ সাজু। এজেন্টক অ্যাপটি কেপ্চাৰ কৰি চাৰিওফালে ক্লিক কৰত বলা।'
    },
    uninstall: {
      dangerZone: 'বিপদৰ অঞ্চল',
      confirm: 'আনইনস্টল নিশ্চিত কৰা',
      action: 'OpenAmer আনইনস্টল কৰা',
      guiTitle: 'কেৱাৰ চেট GUI মাথোন আনইনস্টল কৰা',
      guiDesc: 'এই ডেস্কটপ অ্যাপটি আঁতৰাওক। OpenAmer এজেন্ট, আপোনাৰ কনফিগ আৰু চেট সকলো থাকে।',
      guiConsequence: 'ডেস্কটপ চেট GUI (এই অ্যাপ আৰু ইয়াৰ ডেটা)',
      liteTitle: 'GUI + এজেন্ট আনইনস্টল কৰা, মোৰ ডেটা ৰখা',
      liteDesc: 'অ্যাপ আৰু OpenAmer এজেন্ট আঁতৰাওক, কিন্তু ভৰিবলৈ পুনৰ ইনস্টলৰ বাবে কনফিগ, চেট আৰু সিক্ৰেট ৰখা।',
      liteConsequence: 'চেট GUI আৰু OpenAmer এজেন্ট (কনফিগ, চেট আৰু সিক্ৰেট ৰখা হয়)',
      fullTitle: 'সকলো আনইনস্টল কৰা',
      fullDesc: 'অ্যাপ, এজেন্ট আৰু সকলো ব্যৱহাৰকাৰী ডেটা - কনফিগ, চেট, আসূচিত কাৰ্যসমূহ, সিক্ৰেট, লগ আঁতৰাওক।',
      fullConsequence: 'সকলো - চেট GUI, OpenAmer এজেন্ট, আৰু আপোনাৰ সকলো কনফিগ, চেট, সিক্ৰেট আৰু লগ'
    },
    billingUi: {
      threshold: 'সীমা',
      thresholdAria: 'স্বয়ং-পূৰণ সীমা',
      reloadTo: 'লোড-লক্ষ্য',
      reloadToAria: 'স্বয়ং-পূৰণৰ লোড-লক্ষ্য পৰিমাণ',
      turnOffQuestion: 'স্বয়ং-পূৰণ বন্ধ কৰিব?',
      turnOff: 'বন্ধ কৰা',
      disable: 'নিষ্ক্ৰিয় কৰা',
      openVerification: 'সত্যাপন পৃষ্ঠা খোলক',
      dismiss: 'বন্ধ কৰক',
      waiting: 'সত্যাপন লিংকলৈ অপেক্ষা কৰি আছে…',
      verifyToContinue: 'আগবাঢ়িবলৈ সত্যাপন কৰক',
      openPortal: 'পৰ্টেল খোলক',
      currentPlan: 'বৰ্তমান প্লেন',
      scheduled: 'নিৰ্ধাৰিত',
      downgrade: 'ডাউনগ্ৰেড',
      backToBilling: 'বিলিঙলৈ ঘূৰি যাওক',
      plans: 'প্লেনসমূহ',
      noPlans: 'এতিয়া সলনি কৰিবলৈ কোনো প্লেন উপলব্ধ নাই।',
      tryAgain: 'পুনৰ চেষ্টা কৰক'
    },
    memoryProvider: {
      loadFailed: error => `মেমৰি প্ৰদানকাৰীৰ ছেটিংছ ল'ড কৰিবলৈ ব্যৰ্থ: ${error}`,
      retry: 'পুনৰ চেষ্টা',
      loading: "মেমৰি প্ৰদানকাৰীৰ ছেটিংছ ল'ড কৰি আছে...",
      settingsTitle: label => `${label} ছেটিংছ`,
      pillSet: label => `${label} ছেট কৰা হৈছে`,
      pillUnset: label => `${label} ছেট কৰা নাই`,
      fullConfig: 'সম্পূৰ্ণ কনফিগ…'
    }
  },
  skills: {
    tabSkills: 'দক্ষতা',
    tabToolsets: 'সঁজুলি',
    tabMcp: 'এমসিপি',
    tabHub: 'হাব চাওক',
    all: 'সকলো',
    searchSkills: 'দক্ষতা সন্ধান কৰক...',
    searchToolsets: 'সঁজুলি সন্ধান কৰক...',
    refresh: 'দক্ষতা ৰিফ্ৰেছ কৰক',
    refreshing: 'দক্ষতা ৰিফ্ৰেছ কৰি আছে',
    loading: 'ক্ষমতাসমূহ লোড কৰি আছে...',
    noSkillsTitle: "কোনো দক্ষতা পোৱা নগ'ল",
    noSkillsDesc: 'অধিক বিস্তৃত সন্ধান বা অন্য শ্ৰেণী চেষ্টা কৰক।',
    noToolsetsTitle: "কোনো সঁজুলি সংহতি পোৱা নগ'ল",
    noToolsetsDesc: 'অধিক বিস্তৃত সন্ধান প্ৰশ্ন চেষ্টা কৰক।',
    noDescription: 'কোনো বিৱৰণ নাই।',
    configured: 'কনফিগাৰ কৰা',
    needsKeys: 'কী প্ৰয়োজন',
    visionModelHint:
      'ভিজনে আপোনাৰ সহায়ক মডেল কনফিগাৰেচন ব্যৱহাৰ কৰে — ছবিৰ ক্ষমতাসম্পন্ন মডেল তাত বাছনি কৰা হয়, ইয়াত প্ৰদানকাৰী অনুসৰি নহয়।',
    visionModelLink: 'ছেটিংছ → মডেলত ভিজন মডেল বাছনি কৰক',
    skillsLoadFailed: "দক্ষতা লোড কৰাত ব্যৰ্থ হ'ল",
    toolsetsRefreshFailed: 'টুলছেটসমূহ ৰিফ্ৰেছ কৰাত ব্যৰ্থ',
    skillEnabled: 'স্কিল সক্ৰিয় কৰা হৈছে',
    skillDisabled: 'স্কিল নিষ্ক্ৰিয় কৰা হৈছে',
    toolsetEnabled: 'টুলছেট সক্ৰিয় কৰা হৈছে',
    toolsetDisabled: 'টুলছেট নিষ্ক্ৰিয় কৰা হৈছে',
    sortMostUsed: 'সৰ্বাধিক ব্যৱহৃত',
    sortAlpha: 'ক-হ',
    sortMostUsedDesc: '↓ সৰ্বাধিক ব্যৱহৃত',
    sortLeastUsedAsc: '↑ সৰ্বনিম্ন ব্যৱহৃত',
    enableAll: 'সকলো সক্ৰিয় কৰক',
    disableAll: 'সকলো নিষ্ক্ৰিয় কৰক',
    disableUnused: 'অব্যৱহৃত নিষ্ক্ৰিয় কৰক',
    bulkNoChange: 'পৰিৱৰ্তন কৰিবলৈ একো নাই।',
    provenance: {
      agent: 'শিকা',
      bundled: 'অন্তৰ্নিৰ্মিত',
      hub: 'হাব'
    },
    changesApplyNewSessions: "পৰিৱৰ্তনসমূহ নতুন ছেছনত প্ৰযোজ্য হ'ব।",
    skillUpdated: 'স্কিল আপডেট কৰা হৈছে',
    edit: 'সম্পাদনা কৰক',
    archive: 'আৰ্কাইভ কৰক',
    skillArchivedTitle: 'দক্ষতা আৰ্কাইভ কৰা হৈছে',
    skillArchivedMessage: '`openamer curator restore` ৰ জৰিয়তে পুনৰুদ্ধাৰ কৰিব পৰা যায়।',
    hub: {
      searchPlaceholder: 'দক্ষতা হাব সন্ধান কৰক',
      search: 'সন্ধান',
      searching: 'সন্ধান কৰি আছে...',
      connectingHubs: 'দক্ষতা হাবসমূহলৈ সংযোগ কৰি আছে...',
      connectedHubs: 'সংযুক্ত হাবসমূহ:',
      featured: 'বৈশিষ্ট্যযুক্ত দক্ষতা',
      landingHint: 'অফিচিয়েল ইনডেক্স, GitHub, আৰু কমিউনিটি উৎসৰ পৰা স্থাপনযোগ্য দক্ষতা ব্ৰাউজ কৰিবলৈ হাবত সন্ধান কৰক।',
      noResults: "হাবত মিল থকা কোনো দক্ষতা পোৱা নগ'ল।",
      installed: 'স্থাপিত',
      install: 'স্থাপন কৰক',
      installing: 'স্থাপন কৰি আছে...',
      uninstall: 'অপস্থাপন কৰক',
      uninstalling: 'অপস্থাপন কৰি আছে...',
      updateAll: 'স্থাপিত আপডেট কৰক',
      updating: 'আপডেট কৰি আছে...',
      preview: 'পূৰ্বদৰ্শন',
      scan: 'স্কেন কৰক',
      scanning: 'স্কেন কৰি আছে...',
      close: 'বন্ধ কৰক',
      files: 'ফাইল',
      noReadme: 'এই দক্ষতাত SKILL.md ৰ কোনো পূৰ্বদৰ্শন নাই।',
      trust: {
        builtin: 'অন্তৰ্নিৰ্মিত',
        trusted: 'বিশ্বাসযোগ্য',
        community: 'সম্প্ৰদায়'
      },
      verdictSafe: 'সুৰক্ষিত',
      verdictCaution: 'সাৱধান',
      verdictDangerous: 'বিপজ্জনক',
      policyAllow: 'ইনষ্টল অনুমোদিত',
      policyAsk: 'ইনষ্টল কৰাৰ আগতে পৰ্যালোচনা কৰক',
      policyBlock: 'নীতিৰ দ্বাৰা ইনষ্টল অৱৰোধিত',
      noFindings: 'কোনো সুৰক্ষা সমস্যা পোৱা নাই।',
      updateStarted: 'ইনষ্টল কৰা দক্ষতাসমূহ আপডেট কৰি আছে...',
      actionFailed: 'দক্ষতা কাৰ্য ব্যৰ্থ হৈছে',
      actionLog: 'কাৰ্য লগ',
      loadFailed: 'দক্ষতা হাব লোড কৰাত ব্যৰ্থ হৈছে',
      previewFailed: 'দক্ষতা পূৰ্বদৰ্শন ব্যৰ্থ হৈছে',
      scanFailed: 'সুৰক্ষা স্কেন ব্যৰ্থ হৈছে',
      searchFailed: 'হাব সন্ধান ব্যৰ্থ হৈছে',
      resultCount: (count, ms) => `${count} ফলাফল${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `সময় সমাপ্ত: ${sources}`,
      findings: count => `${count} সন্ধান${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ইনস্টল কৰা হৈছে...`,
      uninstallStarted: name => `${name} আনইনস্টল কৰা হৈছে...`
    },
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} টুলচেট সক্ষম কৰা হৈছে`,
    configureToolset: label => `${label} কনফিগাৰ কৰক`,
    toggleToolset: label => `${label} টুলচেট টগল কৰক`,
    appliesToNewSessions: name => `${name} নতুন চেশনসমূহত প্ৰযোজ্য।`,
    failedToUpdate: name => `${name} আপডেট কৰিব নোৱাৰিল`,
    bulkUpdated: count => `নতুন চেশনসমূহৰ বাবে ${count} ${count === 1 ? 'item' : 'items'} আপডেট কৰা হৈছে।`,
    usageCount: count => `ব্যবহৃত ${count}×`,
    emptyNoneFound: noun => `${noun} পোৱা নগেল`,
    emptyNothingMatches: query => `“${query}” ৰ সৈতে কিচু মিলে নাই।`,
    emptyNoneAvailable: noun => `${noun} এতিয়া উপলব্ধ নাই।`,
    tabPlugins: 'প্লাগইনসমূহ',
    searchPlugins: 'প্লাগইন খোজক...',
    pluginsCount: n => `${n} প্লাগইনসমূহ`,
    pluginsEmptyTitle: "কোনো প্লাগইন পোৱা নগ'ল",
    pluginsEmptyDesc:
      'ওপৰৰ এটা Git ৰিপজিটৰীৰ পৰা এটা সংস্থাপন কৰক — সক্ৰিয় নকৰা পৰ্যন্ত এজেন্ট প্লাগইনসমূহ নিষ্ক্ৰিয় হৈ থাকে।',
    pluginsNoMatch: 'এই সন্ধানৰ সৈতে কোনো প্লাগইনৰ মিল নাই',
    pluginsLoadFailed: 'প্লাগইনসমূহ লোড কৰিব নোৱাৰিল',
    pluginsInstall: 'ইনষ্টল কৰক',
    pluginsInstallOk: name => `প্লাগইন "${name}" সংস্থাপন কৰা হ'ল`,
    pluginsInstallFailed: "সংস্থাপন বিফল হ'ল",
    pluginsInstallPlaceholder: 'owner/repo বা https://github.com/owner/repo',
    pluginsRescan: 'পুনৰ স্কেন কৰক',
    pluginsRescanFailed: "পুনৰ স্কেন বিফল হ'ল",
    pluginsStatusDisabled: 'নিষ্ক্ৰিয়',
    pluginsStatusEnabled: 'সক্ৰিয়',
    pluginsSearchFailed: "GitHub সন্ধান বিফল হ'ল",
    pluginsDiscoverAction: query => `GitHub-ত "${query}"-ৰ বাবে খোজক`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin টেগ দিয়া ৰিপ'জিটৰীসমূহ "${query}"ৰ বাবে`,
    pluginsDiscoverEmpty: query =>
      `GitHub-ত "${query}"-ৰ বাবে একো পোৱা নগ'ল — এই সন্ধানত কেৱল openamer-plugin টপিক থকা ৰিপজিটৰীসমূহহে পোৱা যায়, আৰু প্ৰমাণীকৰণবিহীন GitHub সন্ধানৰ এটা সীমা থাকে। তাৰ পৰিৱৰ্তে ওপৰত সঠিক owner/repo সংস্থাপন কৰক।`,
    pluginsStatusInactive: 'নিষ্ক্ৰিয়',
    pluginsToggleFailed: 'প্লাগইনৰ অৱস্থা সলনি কৰিব নোৱাৰিল'
  },
  starmap: {
    title: "মেম'ৰি গ্ৰাফ",
    close: "মেম'ৰি গ্ৰাফ বন্ধ কৰক",
    refresh: 'সতেজ কৰক',
    memory: "মেম'ৰি",
    filterAll: 'সকলো',
    filterUsed: 'ব্যৱহৃত',
    filterLearned: 'শিকা',
    viewGraph: 'গ্ৰাফ',
    loadFailed: "মেম'ৰি গ্ৰাফ লোড কৰিব পৰা নগ'ল",
    loading: 'লোড হৈ আছে…',
    emptyTitle: 'এতিয়াও একো শিকা নাই',
    emptyDesc: 'OpenAmerে আপোনাৰ কামৰ বাবে দক্ষতা আৰু স্মৃতি গঢ়ি তোলে, সেইবোৰ ইয়াত দেখা যায়।',
    share: 'মেপ শ্বেয়াৰ কৰক',
    shareHint:
      "এই মেপ শ্বেয়াৰ কৰিবলৈ ক'ড কপি কৰক, বা লোড কৰিবলৈ এটা পেষ্ট কৰক। ইয়াত কেৱল লেআউট থাকে, আপোনাৰ মেম'ৰি বা দক্ষতাৰ টেক্সট নাথাকে।",
    shareTitle: "মেপ ইমপ'ৰ্ট / এক্সপ'ৰ্ট কৰক",
    sharePlaceholder: "এটা মেপ ক'ড পেষ্ট কৰক…",
    copy: "মেপ ক'ড কপি কৰক",
    copied: "কপি হ'ল!",
    importMap: "এটা মেপ ইমপ'ৰ্ট কৰক",
    importBtn: 'লোড কৰক',
    importEmpty: "লোড কৰিবলৈ মেপ ক'ড পেইস্ট কৰক।",
    importedBadge: 'ইম্পৰ্ট কৰা মেপ',
    resetToMine: 'মোৰ মেপলৈ উভতি যাওক',
    subtitle: (nodes, clusters) => `${nodes} দক্ষতা ${clusters} ক্যাটেগরিৰ মাজত`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ৰ সৈতে মানচিত্ৰ লোড কৰা হৈছে।`
  },
  agents: {
    close: 'এজেন্টসমূহ বন্ধ কৰক',
    title: 'ট্ৰি স্পন কৰক',
    subtitle: 'বৰ্তমান টাৰ্নৰ লাইভ ছাবএজেন্ট কাৰ্যকলাপ।',
    emptyTitle: 'কোনো লাইভ ছাবএজেন্ট নাই',
    emptyDesc: 'যেতিয়া এটা টাৰ্নে কাম ডেলিগেট কৰে, চাইল্ড এজেন্টসমূহে নিজৰ অগ্ৰগতি ইয়াত ষ্ট্ৰীম কৰে।',
    running: 'চলি আছে',
    failed: 'ব্যৰ্থ',
    done: 'সম্পন্ন',
    streaming: 'ষ্ট্ৰীমিং',
    files: 'ফাইল',
    ageNow: 'এতিয়া',
    moreFiles: count => `+${count} অধিক ফাইল`,
    delegation: index => `প্ৰতিনিধিত্ব ${index}`,
    workers: count => `${count} কাৰ্মিক`,
    workersActive: count => `${count} সক্রিয়`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} সক্রিয়`,
    failedCount: count => `${count} ব্যৰ্থ হৈছে`,
    toolsCount: count => `${count} টুল`,
    filesCount: count => `${count} ফাইল`,
    updatedAgo: age => `আপডেট কৰা ${age}`,
    ageSeconds: seconds => `${seconds}সেকেন্ড আগে`,
    ageMinutes: minutes => `${minutes}মিনিট আগে`,
    ageHours: hours => `${hours}ঘণ্টা আগে`,
    ageDays: days => `${days}দিন আগে`,
    durationSeconds: seconds => `${seconds}সেকেন্ড`,
    durationMinutes: (minutes, seconds) => `${minutes}মিনিট ${seconds}সেকেন্ড`,
    tokens: value => `${value} টোকেন`
  },
  commandCenter: {
    close: 'কমাণ্ড চেণ্টাৰ বন্ধ কৰক',
    paletteTitle: 'কমাণ্ড পেলেট',
    back: 'পিছলৈ',
    searchPlaceholder: 'ছেছন, ভিউ, আৰু কাৰ্য সন্ধান কৰক',
    goTo: 'যাওক',
    goToSession: 'ছেছনলৈ যাওক',
    branches: 'শাখাসমূহ',
    commands: 'আদেশসমূহ',
    commandCenter: 'আদেশ কেন্দ্ৰ',
    appearance: 'ৰূপ',
    settings: 'ছেটিংছ',
    changeTheme: 'থীম সলনি কৰক',
    changeColorMode: "ৰঙৰ ম'ড সলনি কৰক…",
    pets: {
      title: 'পোহনীয়া জন্তু',
      placeholder: 'পোহনীয়া জন্তু বিচাৰক…',
      loading: 'পেটডেক্স গেলেৰী লোড কৰি আছে…',
      error: "পেটডেক্স গেলেৰীত সংযোগ কৰিব পৰা নগ'ল।",
      staleBackend: 'পোহনীয়া জন্তু ব্যৱহাৰ কৰিবলৈ OpenAmer পুনৰ আৰম্ভ কৰক — বেকএণ্ডত এই সুবিধা নাই।',
      empty: 'কোনো মিল থকা পোহনীয়া জন্তু নাই।',
      turnOff: 'বন্ধ কৰক',
      turnOn: 'অন কৰক',
      installed: 'ইনষ্টল কৰা হৈছে',
      generatedTag: 'সৃষ্টি কৰা হৈছে',
      adoptFailed: "সেই পোহনীয়া জন্তুটো গ্ৰহণ কৰিব পৰা নগ'ল।",
      toggleFailed: "পোহনীয়া জন্তুটো টগল কৰিব পৰা নগ'ল।",
      noneAvailable: 'কোনো পোহনীয়া জন্তু উপলব্ধ নাই — ইনষ্টল কৰিবলৈ তলৰ পৰা এটা বাছনি কৰক।'
    },
    generatePet: {
      remixConfirmBody:
        "এইটো আৰম্ভণি বিন্দু হিচাপে ব্যৱহাৰ কৰি নতুন ড্ৰাফ্টৰ এটা ছেট সৃষ্টি কৰে। ই কেইবামিনিটো সময় ল'ব পাৰে।",
      genericError: "জেনাৰেশ্যন ব্যৰ্থ হ'ল — পুনৰ চেষ্টা কৰক বা এটা পৰামৰ্শ বাছনি কৰক।",
      referenceImageTooLarge: 'প্ৰসংগ ছবি অতি ডাঙৰ। 16 MB তকৈ কম এটা ব্যৱহাৰ কৰক।',
      referenceImageInvalid: "সেই প্ৰসংগ ছবি পঢ়িব পৰা নগ'ল। PNG, JPG, WebP, বা GIF চেষ্টা কৰক।",
      adopt: 'গ্ৰহণ কৰক',
      startOver: 'পুনৰ আৰম্ভ কৰক',
      title: 'এটা পোহনীয়া জন্তু সৃষ্টি কৰক',
      placeholder: 'সৃষ্টি কৰিবলৈ এটা পোহনীয়া জন্তুৰ বৰ্ণনা কৰক…',
      promptHint: 'বৰ্ণনা লিখক, তাৰ পিছত চাৰিটা ৰূপৰ খচৰা কৰিবলৈ Enter টিপক।',
      readyHint: 'আপোনাৰ বৰ্ণনাৰ পৰা চাৰিটা ৰূপৰ খচৰা কৰিবলৈ Enter টিপক।',
      generate: 'সৃষ্টি কৰক',
      generating: 'সৃষ্টি কৰি আছে…',
      retry: 'পুনৰ চেষ্টা কৰক',
      hatch: 'ফুটি উলিয়াওক',
      spawning: 'জন্ম দি আছে…',
      hatching: 'আপোনাৰ পোহনীয়া জন্তুটো ফুটি ওলাই আছে…',
      hatchingSub: 'জীৱন্ত কৰি তোলা হৈছে…',
      hatched: 'ই ফুটি ওলাল!',
      hatchComposing: 'ইয়াক জোৰা লগাই আছে…',
      hatchSaving: 'আৰু অলপ…',
      namePlaceholder: 'আপোনাৰ পোহনীয়া জন্তুটোৰ নাম দিয়ক',
      staleBackend: 'পোহনীয়া জন্তু সৃষ্টি কৰিবলৈ OpenAmer আপডেট কৰক।',
      backgroundHint: 'আপুনি ইয়াক বন্ধ কৰিব পাৰে — কাম শেষ হ’লে OpenAmer-এ আপোনাক জনাব।',
      slowProviderHint: 'ইয়াত কেইবামিনিটো সময় লাগিব পাৰে',
      remix: 'ৰিমিক্স',
      remixConfirmTitle: 'এই ৰূপটো ৰিমিক্স কৰিব?',
      hatchRow: (_state, done, total) => `ফ্ৰেম ${done} আঁকা হৈছে ${total}ৰ…`
    },
    installTheme: {
      title: 'থিম ইনস্টল কৰক…',
      pageTitle: 'থিম ইনস্টল কৰক',
      placeholder: 'VS Code Marketplace সন্ধান কৰক...',
      loading: 'Marketplace সন্ধান কৰি আছে...',
      error: "Marketplace লৈ সংযোগ কৰিব পৰা নগ'ল।",
      empty: 'কোনো মিল থকা থিম নাই।',
      install: 'ইনস্টল কৰক',
      installing: 'ইনস্টল কৰি আছে...',
      installed: 'ইনস্টল হৈছে',
      installs: count => `${count} ইনস্টল`
    },
    settingsFields: 'ছেটিংছ ফিল্ড',
    mcpServers: 'MCP ছাৰ্ভাৰ',
    archivedChats: 'আৰ্কাইভ কৰা চ্যাট',
    sections: {
      maintenance: 'ৰক্ষণাবেক্ষণ',
      sessions: 'ছেছনসমূহ',
      system: 'ব্যৱস্থা',
      usage: 'ব্যৱহাৰ'
    },
    sectionDescriptions: {
      maintenance: 'ডায়াগনষ্টিক্স, বেকআপ, কিউৰেটৰ, আৰু মেমৰি ডেটা',
      sessions: 'ছেছন সন্ধান আৰু পৰিচালনা',
      system: 'স্থিতি, লগ, আৰু ব্যৱস্থা কাৰ্য',
      usage: 'সময়ৰ লগে টোকেন, খৰচ, আৰু দক্ষতা কাৰ্যকলাপ'
    },
    nav: {
      newChat: {
        title: 'নতুন ছেছন',
        detail: 'এটা নতুন ছেছন আৰম্ভ কৰক'
      },
      settings: {
        title: 'ছেটিংছ',
        detail: 'OpenAmer ডেস্কটপ কনফিগাৰ কৰক'
      },
      skills: {
        title: 'ক্ষমতা',
        detail: 'দক্ষতা, টুল, আৰু MCP চাৰ্ভাৰ'
      },
      messaging: {
        title: 'মেছেজিং',
        detail: 'Telegram, Slack, Discord, আৰু অধিক ছেট আপ কৰক'
      },
      artifacts: {
        title: 'আৰ্টিফেক্ট',
        detail: 'উৎপন্ন আউটপুট চাওক'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ছেছন পেনেল',
        detail: 'ছেছন সন্ধান, পিন, আৰু পৰিচালনা কৰক'
      },
      system: {
        title: 'ব্যৱস্থা পেনেল',
        detail: 'গেটৱে স্থিতি, লগ, ৰিষ্টাৰ্ট/আপডেট'
      },
      usage: {
        title: 'ব্যৱহাৰ পেনেল',
        detail: 'টোকেন, খৰচ, আৰু দক্ষতা কাৰ্যকলাপ'
      }
    },
    providerNavigate: 'নেভিগেট',
    providerSessions: 'ছেছনসমূহ',
    refresh: 'সতেজ কৰক',
    refreshing: 'সতেজ কৰি আছে...',
    noResults: "কোনো মিল থকা ফলাফল পোৱা নগ'ল।",
    pinSession: 'ছেছন পিন কৰক',
    unpinSession: 'ছেছন আনপিন কৰক',
    exportSession: 'ছেছন ৰপ্তানি কৰক',
    deleteSession: 'ছেছন মচক',
    noSessions: 'এতিয়ালৈকে কোনো ছেছন নাই।',
    gatewayRunning: 'মেছেজিং গেটৱে চলি আছে',
    gatewayStopped: 'মেছেজিং গেটৱে বন্ধ আছে',
    restartGateway: 'গেটৱে পুনৰ আৰম্ভ কৰক',
    gatewayRestartFailed: "গেটৱে পুনৰ আৰম্ভ কৰাত বিফল হ'ল।",
    updateOpenAmer: 'OpenAmer আপডেট কৰক',
    actionRunning: 'চলি আছে',
    actionDone: 'সম্পন্ন',
    actionFailed: 'বিফল',
    actionStartedWaiting: 'কাৰ্য আৰম্ভ হৈছে, স্থিতিৰ অপেক্ষাত...',
    loadingStatus: 'স্থিতি লোড কৰি আছে...',
    recentLogs: 'শেহতীয়া লগসমূহ',
    noLogs: 'এতিয়ালৈকে কোনো লগ লোড হোৱা নাই।',
    statSessions: 'ছেছনসমূহ',
    statApiCalls: 'API কলসমূহ',
    statTokens: 'টোকেন ইন/আউট',
    statCost: 'আনুমানিক খৰচ',
    loadingUsage: 'ব্যৱহাৰ লোড কৰি আছে...',
    retry: 'পুনৰ চেষ্টা',
    dailyTokens: 'দৈনিক টোকেন',
    input: 'ইনপুট',
    output: 'আউটপুট',
    noDailyActivity: 'কোনো দৈনিক কাৰ্যকলাপ নাই।',
    topModels: 'শীৰ্ষ মডেলসমূহ',
    noModelUsage: 'এতিয়ালৈকে কোনো মডেল ব্যৱহাৰ হোৱা নাই।',
    topSkills: 'শীৰ্ষ দক্ষতাসমূহ',
    noSkillActivity: 'এতিয়ালৈকে কোনো দক্ষতা কাৰ্যকলাপ নাই।',
    logFile: 'লগ ফাইল',
    logLevel: 'স্তৰ',
    logSearchPlaceholder: 'লগ শাৰী ফিল্টাৰ কৰক...',
    maintenance: {
      runOps: 'ডায়াগনষ্টিকছ',
      doctor: 'ডক্টৰ চলাওক',
      doctorDesc: 'ইনষ্টল, কনফিগ আৰু প্ৰদানকাৰীৰ স্বাস্থ্য পৰীক্ষা কৰক',
      securityAudit: 'সুৰক্ষা অডিট',
      securityAuditDesc: 'কনফিগ আৰু স্কিলত বিপদজনক ছেটিংছ স্কেন কৰক',
      backup: 'বেকআপ বনাওক',
      backupDesc: 'কনফিগ, মেমৰি, স্কিল আৰু ছেশ্যন জিপ কৰক',
      debugShare: 'ডিবাগ শ্বেয়াৰ',
      debugShareDesc:
        'ৰিডেক্ট কৰা ৰিপৰ্ট + লগ আপলোড কৰক, শ্বেয়াৰযোগ্য লিংক পাওক (৬ ঘণ্টাত স্বয়ংক্ৰিয়ভাৱে মচি পেলায়)',
      debugShareRunning: 'ডিবাগ ৰিপৰ্ট আপলোড কৰি আছে...',
      debugShareLinks: 'শ্বেয়াৰ লিংকসমূহ',
      debugShareFailed: "ডিবাগ শ্বেয়াৰ ব্যৰ্থ হ'ল",
      copyLink: 'লিংক কপি কৰক',
      linkCopied: "লিংক কপি হ'ল",
      curator: 'স্কিল কিউৰেটৰ',
      curatorDesc: 'এজেণ্ট-সৃষ্ট পুৰণি স্কিল আৰ্কাইভ কৰা পটভূমি পৰ্যালোচনা',
      curatorPaused: 'স্থগিত',
      curatorActive: 'সক্ৰিয়',
      curatorDisabled: 'নিষ্ক্ৰিয়',
      curatorNeverRan: 'কেতিয়াও চলোৱা নাই',
      pause: 'বিৰতি',
      resume: 'পুনৰাৰম্ভ',
      runNow: 'এতিয়াই চলাওক',
      memoryData: "মেম'ৰি ডেটা",
      memoryDataDesc: "প্ৰতিটো ছেছনত ইনজেক্ট কৰা বিল্ট-ইন মেম'ৰি ফাইল",
      builtinMemory: 'বিল্ট-ইন',
      memoryFile: "এজেণ্ট মেম'ৰি (MEMORY.md)",
      userFile: 'ব্যৱহাৰকাৰী প্ৰফাইল (USER.md)',
      empty: 'খালী',
      resetMemory: "মেম'ৰি ৰিছেট কৰক",
      resetUser: 'প্ৰফাইল ৰিছেট কৰক',
      resetAll: 'দুটোৱেই ৰিছেট কৰক',
      resetFailed: "মেম'ৰি ৰিছেট বিফল হ'ল",
      running: 'চলি আছে...',
      viewLog: 'কাৰ্য্য লগ',
      curatorLastRun: when => `শেষত চলা ${when}`,
      memoryProvider: name => `সক্ৰিয় প্ৰদানকাৰী: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} মুছাব? ইয়াক পূৰ্বৱত কৰিব নোৱাৰে।`,
      resetDone: files => `${files} মুছে দিয়া।`,
      actionStarted: name => `${name} আৰম্ভ হৈছে — লগ অনুসৰণ কৰা হৈছে...`,
      actionFailed: name => `${name} আৰম্ভ কৰিব নোৱাৰে`
    },
    startInBranch: branch => `নতুন কথোপকথন ${branch}ত`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · সক্ৰিয় সেশন ${count}`,
    days: count => `${count}দিন`,
    actualCost: cost => `বাস্তৱ ${cost}`,
    noUsage: period => `শেষ ${period} দিনত কোনো ব্যৱহাৰ নাই।`,
    actions: count => `${count} কাৰ্য্য`
  },
  messaging: {
    search: 'মেছেজিং সন্ধান কৰক...',
    loading: 'মেছেজিং প্লেটফৰ্ম লোড হৈ আছে...',
    loadFailed: "মেছেজিং প্লেটফৰ্ম লোড কৰাত বিফল হ'ল",
    states: {
      connected: 'সংযুক্ত',
      connecting: 'সংযোগ কৰি আছে',
      disabled: 'নিষ্ক্ৰিয়',
      fatal: 'ত্ৰুটি',
      gateway_stopped: 'মেছেজিং গেটৱে বন্ধ হৈছে',
      not_configured: 'ছেটআপ প্ৰয়োজন',
      pending_restart: 'পুনৰাৰম্ভ প্ৰয়োজন',
      retrying: 'পুনৰ চেষ্টা কৰি আছে',
      startup_failed: 'আৰম্ভণি বিফল হৈছে'
    },
    unknown: 'অজ্ঞাত',
    hintPendingRestart: 'এই পৰিৱৰ্তন প্ৰয়োগ কৰিবলৈ স্থিতি বাৰৰ পৰা গেটৱে পুনৰাৰম্ভ কৰক।',
    hintGatewayStopped: 'সংযোগ কৰিবলৈ স্থিতি বাৰৰ পৰা গেটৱে আৰম্ভ কৰক।',
    credentialsSet: 'প্ৰমাণপত্ৰ ছেট কৰা হৈছে',
    needsSetup: 'ছেটআপ প্ৰয়োজন',
    gatewayStopped: 'মেছেজিং গেটৱে বন্ধ হৈছে',
    getCredentials: 'আপোনাৰ প্ৰমাণপত্ৰ লওক',
    openSetupGuide: 'ছেটআপ গাইড খোলক',
    required: 'প্ৰয়োজনীয়',
    recommended: 'পৰামৰ্শিত',
    noTokenNeeded:
      'এই প্লেটফৰ্মত ইয়াত টোকেনৰ প্ৰয়োজন নাই। ওপৰৰ ছেটআপ গাইড ব্যৱহাৰ কৰক, তাৰ পিছত তলত ইয়াক সক্ষম কৰক।',
    enabled: 'সক্ৰিয়',
    disabled: 'নিষ্ক্ৰিয়',
    unsavedChanges: 'অসংৰক্ষিত পৰিৱৰ্তন',
    saving: 'সংৰক্ষণ কৰি আছে...',
    saveChanges: 'পৰিৱৰ্তন সংৰক্ষণ কৰক',
    saved: 'সংৰক্ষিত',
    replaceValue: 'বৰ্তমান মান প্ৰতিস্থাপন কৰক',
    openDocs: 'ডকছ খোলক',
    restartToApply: "এই পৰিৱৰ্তন গেটৱে পুনৰাৰম্ভ কৰাৰ পিছত কাৰ্যকৰী হ'ব।",
    restartToReconnect: "নতুন প্ৰমাণপত্ৰ গেটৱে পুনৰাৰম্ভ কৰাৰ পিছত কাৰ্যকৰী হ'ব।",
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'বট টকেন',
        help: '@BotFather ৰ সৈতে এটা বট সৃষ্টি কৰক, তাৰ পিছত ই দিয়া টকেনটো পেষ্ট কৰক।',
        placeholder: 'Telegram বট টকেন পেষ্ট কৰক'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'অনুমোদিত Telegram ব্যৱহাৰকাৰী IDসমূহ',
        help: 'পৰামৰ্শিত। @userinfobot ৰ পৰা কমাৰে পৃথক কৰা সংখ্যাত্মক IDসমূহ। ইয়াৰ অবিহনে যিকোনোৱে আপোনাৰ বটলৈ DM কৰিব পাৰে।'
      },
      TELEGRAM_PROXY: {
        label: 'প্ৰক্সি URL',
        help: "কেৱল সেই নেটৱৰ্কত প্ৰয়োজন য'ত Telegram অৱৰোধিত।"
      },
      DISCORD_BOT_TOKEN: {
        label: 'বট টকেন',
        help: 'Discord Developer Portal ত এটা এপ্লিকেচন সৃষ্টি কৰক, এটা বট যোগ কৰক, তাৰ পিছত তাৰ টকেন পেষ্ট কৰক।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'অনুমোদিত Discord ব্যৱহাৰকাৰী IDসমূহ',
        help: 'পৰামৰ্শিত। কমাৰে পৃথক কৰা Discord ব্যৱহাৰকাৰী IDসমূহ।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'উত্তৰ শৈলী',
        help: 'প্ৰথম, সকলো, বা বন্ধ।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'সকলো Discord ব্যৱহাৰকাৰীক অনুমতি দিয়ক',
        help: 'কেৱল উন্নয়নৰ বাবে। সত্য হ’লে, যিকোনোৱে allowlist নোহোৱাকৈ বটক DM কৰিব পাৰে।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'হোম চেনেল ID',
        help: 'যি চেনেলত বটে স্বতঃপ্ৰেৰিত বাৰ্তা পঠিয়ায় (cron আউটপুট, সোঁৱৰণী)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'হোম চেনেলৰ নাম',
        help: 'লগ আৰু স্থিতি আউটপুটত হোম চেনেলৰ বাবে দেখুওৱা নাম।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'সকলো iMessage ব্যৱহাৰকাৰীক অনুমতি দিয়ক',
        help: 'সত্য হ’লে, BlueBubbles allowlist এৰি দিয়ক।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'সকলো Mattermost ব্যৱহাৰকাৰীক অনুমতি দিয়ক'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'হোম চেনেল'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'সকলো QQ ব্যৱহাৰকাৰীক অনুমতি দিয়ক'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ হোম চেনেল',
        help: 'cron ডেলিভাৰীৰ বাবে পূৰ্বনিৰ্ধাৰিত চেনেল বা গোট।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ হোম চেনেলৰ নাম'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack বট টোকেন',
        help: 'আপোনাৰ Slack এপ ইনস্টল কৰাৰ পিছত OAuth & Permissions ৰ পৰা বট টোকেন ব্যৱহাৰ কৰক।',
        placeholder: 'Slack বট টোকেন পেষ্ট কৰক'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack এপ টোকেন',
        help: 'Socket Mode ৰ বাবে প্ৰয়োজনীয় app-level token ব্যৱহাৰ কৰক।',
        placeholder: 'Slack app token পেষ্ট কৰক'
      },
      SLACK_ALLOWED_USERS: {
        label: 'অনুমোদিত Slack ব্যৱহাৰকাৰী ID',
        help: 'পৰামৰ্শিত। কমাৰে পৃথক কৰা Slack ব্যৱহাৰকাৰী ID।'
      },
      MATTERMOST_URL: {
        label: 'ছাৰ্ভাৰ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'বট টোকেন'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'অনুমোদিত ব্যৱহাৰকাৰী ID',
        help: 'পৰামৰ্শিত। কমাৰে পৃথক কৰা Mattermost ব্যৱহাৰকাৰী ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'হোমছাৰ্ভাৰ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'এক্সেছ টোকেন'
      },
      MATRIX_USER_ID: {
        label: 'বট ব্যৱহাৰকাৰী ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'অনুমোদিত Matrix ব্যৱহাৰকাৰী ID',
        help: 'পৰামৰ্শিত। @user:server ফৰ্মেটত কমাৰে পৃথক কৰা ব্যৱহাৰকাৰী ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal সেতু URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'চলি থকা signal-cli REST bridge ৰ URL।'
      },
      SIGNAL_ACCOUNT: {
        label: 'ফোন নম্বৰ',
        help: 'আপোনাৰ signal-cli bridge-ত পঞ্জীভুক্ত নম্বৰ।'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'অনুমোদিত Signal ব্যৱহাৰকাৰী',
        help: 'পৰামৰ্শিত। কমা-বিভক্ত Signal চিনাক্তক।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge সক্ষম কৰক',
        help: "তলৰ টগলে স্বয়ংক্ৰিয়ভাৱে সংহিত কৰে। প্ৰয়োজন নহ'লে এৰি দিয়ক।"
      },
      WHATSAPP_MODE: {
        label: 'Bridge মোড'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'অনুমোদিত WhatsApp ব্যৱহাৰকাৰী',
        help: 'পৰামৰ্শিত। কমা-বিভক্ত ফোন নম্বৰ বা WhatsApp ID।'
      }
    },
    advanced: count => `উন্নত (${count})`,
    clearField: key => `${key} পুৰা কৰক`,
    enableAria: name => `${name} সক্ৰিয় কৰক`,
    disableAria: name => `${name} নিষ্ক্ৰিয় কৰক`,
    platformEnabled: name => `${name} সক্ৰিয় কৰা হৈছে`,
    platformDisabled: name => `${name} নিষ্ক্ৰিয় কৰা হৈছে`,
    setupSaved: name => `${name} সেটআপ সংৰক্ষিত`,
    keyCleared: key => `${key} পুৰা কৰা হৈছে`,
    setupUpdated: name => `${name} সেটআপ আপডেট কৰা হৈছে।`,
    failedUpdate: name => `${name} আপডেট কৰিব নোৱাৰে`,
    failedSave: name => `${name} সংৰক্ষণ কৰিব নোৱাৰে`,
    failedClear: key => `${key} পুৰা কৰিব নোৱাৰে`,
    platformIntro: {}
  },
  webhooks: {
    search: 'webhooks সন্ধান কৰক...',
    loading: 'webhooks লোড হৈ আছে...',
    loadFailed: "webhooks লোড কৰাত ব্যৰ্থ হ'ল",
    hint: 'receiver চলি থকাৰ পিছত subscription সলনি hot-reload হয়। নিষ্ক্ৰিয় subscription-এ অহা event নাকচ কৰে।',
    empty: 'এতিয়ালৈকে কোনো webhook subscription নাই।',
    disabledTitle: 'webhook receiver নিষ্ক্ৰিয়',
    disabledBody:
      'webhooks নিজেই এক gateway প্লেটফৰ্ম। অহা HTTP event গ্ৰহণ কৰিবলৈ ইয়াত সিবিলাক সক্ষম কৰক; chat channel কেৱল তেতিয়া প্ৰয়োজন যেতিয়া subscription-এ Telegram, Discord, Slack বা অন্য channel-লৈ ডেলিভাৰ কৰে।',
    enable: 'webhooks সক্ষম কৰক',
    enabling: 'সক্ষম কৰি আছে...',
    enableRow: 'সক্ষম কৰক',
    disableRow: 'নিষ্ক্ৰিয় কৰক',
    delete: 'মচক',
    deleting: 'মচি থকা হৈছে...',
    deleted: "ৱেবহুক মচা হ'ল",
    deleteTitle: 'ৱেবহুক মচক',
    deleteDescPrefix: "ইয়াৰ দ্বাৰা স্থায়ীভাৱে আঁতৰোৱা হ'ব",
    deleteDescSuffix: '. এইটো ঘূৰাই পোৱা নাযাব।',
    newSubscription: 'নতুন চাবস্ক্ৰিপশ্বন',
    restarting: 'গেটৱে পুনৰ আৰম্ভ হৈছে...',
    restartNeeded: "ৱেবহুকসমূহ সক্ৰিয় কৰা হৈছে, কিন্তু ৰিচিভাৰ অনলাইন হোৱাৰ আগতে গেটৱে'টো পুনৰ আৰম্ভ কৰিব লাগিব।",
    restartGateway: 'গেটৱে পুনৰ আৰম্ভ কৰক',
    restartingGateway: 'পুনৰ আৰম্ভ হৈছে...',
    enabledRestarting: 'ৱেবহুক সক্ৰিয়; গেটৱে পুনৰ আৰম্ভ হৈছে...',
    all: '(সকলো)',
    deliverOnly: 'কেৱল ডেলিভাৰ',
    createdTitle: "চাবস্ক্ৰিপশ্বন তৈয়াৰ হ'ল",
    createdSecretHint: 'এতিয়াই চিক্ৰেটটো কপি কৰক — ইয়াক মাত্ৰ এবাৰহে দেখুওৱা হয়।',
    webhookUrl: 'ৱেবহুক URL',
    secretOnce: 'চিক্ৰেট (এবাৰ দেখুওৱা)',
    done: 'সম্পন্ন',
    fieldName: 'নাম',
    fieldNamePlaceholder: 'উদা. github-push',
    fieldDescription: 'বিৱৰণ',
    fieldDescriptionPlaceholder: 'এই ৱেবহুকটোৱে কি কৰে (ঐচ্ছিক)',
    fieldEvents: 'ঘটনাসমূহ',
    fieldEventsPlaceholder: 'কমা-বিভক্ত, সকলোৰ বাবে খালী ৰাখক',
    fieldSkills: 'দক্ষতাসমূহ',
    fieldSkillsPlaceholder: 'কমা-বিভক্ত দক্ষতাৰ নাম (ঐচ্ছিক)',
    fieldDeliver: 'লৈ প্ৰেৰণ কৰক',
    fieldDeliverOnly: 'কেৱল পেলোড প্ৰেৰণ কৰক',
    fieldPrompt: 'প্ৰম্প্ট',
    fieldPromptPlaceholder: "এই ৱেবহুক সক্ৰিয় হ'লে এজেণ্টৰ বাবে নিৰ্দেশনা (ঐচ্ছিক)",
    nameRequired: 'নাম প্ৰয়োজনীয়',
    create: 'সৃষ্টি কৰক',
    creating: 'সৃষ্টি কৰি আছে...',
    created: 'সৃষ্টি কৰা হৈছে',
    copy: 'কপি কৰক',
    deliverOptions: {
      log: 'লগ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ইমেইল',
      github_comment: 'GitHub মন্তব্য'
    },
    subscriptions: (count: number) => `সদস্যতা (${count})`,
    enabled: (name: string) => `সক্ষম: "${name}"`,
    disabled: (name: string) => `নিষ্ক্রিয়: "${name}"`,
    deleteFailed: (name: string) => `"${name}" মুছে নোৱাৰতে ব্যৰ্থ`,
    toggleFailed: (name: string) => `"${name}" আপডেট কৰিবতে ব্যৰ্থ`,
    restartFailed: (detail: string) => `গেটৱে ৰি-স্টাৰ্ট ব্যৰ্থ হৈছে${detail}`,
    createFailed: (detail: string) => `সৃষ্টি কৰিবতে ব্যৰ্থ: ${detail}`
  },
  profiles: {
    close: "প্ৰ'ফাইল বন্ধ কৰক",
    nameHint: "সৰু আখৰ, সংখ্যা, হাইফেন আৰু আণ্ডাৰস্ক'ৰ। আখৰ বা সংখ্যাৰে আৰম্ভ হ'ব লাগিব।",
    title: "প্ৰ'ফাইলসমূহ",
    search: "প্ৰ'ফাইল সন্ধান কৰক...",
    loading: "প্ৰ'ফাইল লোড হৈ আছে...",
    newProfile: "নতুন প্ৰ'ফাইল",
    allProfiles: "সকলো প্ৰ'ফাইল",
    showAllProfiles: "সকলো প্ৰ'ফাইল দেখুৱাওক",
    manageProfiles: "প্ৰ'ফাইল পৰিচালনা কৰক…",
    color: 'ৰং…',
    autoColor: 'স্বয়ং',
    noProfiles: "এতিয়ালৈকে কোনো প্ৰ'ফাইল নাই।",
    selectPrompt: "ইয়াৰ বিৱৰণ চাবলৈ এটা প্ৰ'ফাইল বাছনি কৰক।",
    refresh: "প্ৰ'ফাইল সতেজ কৰক",
    refreshing: "প্ৰ'ফাইল সতেজ কৰি আছে",
    default: 'ডিফল্ট',
    env: 'পৰিবেশ',
    defaultBadge: 'ডিফল্ট',
    rename: 'পুনৰ নাম দিয়ক',
    renameMenu: 'নাম সলনি কৰক…',
    editSoul: 'SOUL.md সম্পাদনা কৰক…',
    copySetup: 'ছেটআপ কপি কৰক',
    copying: 'কপি কৰি আছে...',
    modelLabel: 'মডেল',
    skillsLabel: 'দক্ষতা',
    notSet: 'ছেট কৰা নাই',
    soulDesc: "এই প্ৰ'ফাইলত অন্তৰ্ভুক্ত ছিষ্টেম প্ৰম্পট আৰু পাৰ্চনা নিৰ্দেশনা।",
    soulOptional: 'ঐচ্ছিক',
    soulPlaceholderCloned: "ক্ল'ন কৰা",
    soulPlaceholderEmpty: 'খালী',
    unsavedChanges: 'ছেভ নকৰা পৰিৱৰ্তন',
    loadingSoul: 'SOUL.md লোড কৰি আছে...',
    emptySoul: 'খালী SOUL.md — পাৰ্চনা লিখা আৰম্ভ কৰক...',
    saving: 'ছেভ কৰি আছে...',
    saveSoul: 'SOUL.md ছেভ কৰক',
    deleteTitle: "প্ৰ'ফাইল মচিব?",
    deleteDescPrefix: 'ই মচিব',
    deleteDescMid: 'আৰু ইয়াৰ',
    deleteDescSuffix: 'ডাইৰেক্টৰী আঁতৰাব। এইটো পূৰ্বাৱস্থালৈ ঘূৰাই নিব নোৱাৰি।',
    deleting: 'মচি থকা হৈছে...',
    createDesc: "প্ৰ'ফাইলবোৰ স্বতন্ত্ৰ OpenAmer পৰিৱেশ: পৃথক config, skills, আৰু SOUL.md।",
    nameLabel: 'নাম',
    cloneFrom: "ইয়াৰ পৰা ক্ল'ন কৰক",
    cloneFromNone: 'একো নাই (খালী)',
    cloneFromDesc: "নিৰ্বাচিত উৎস প্ৰ'ফাইলৰ পৰা config, skills, আৰু SOUL.md কপি কৰে।",
    cloneFromDefault: "ডিফল্টৰ পৰা ক্ল'ন কৰক",
    cloneFromDefaultDesc: "আপোনাৰ ডিফল্ট প্ৰ'ফাইলৰ পৰা config, skills, আৰু SOUL.md কপি কৰক।",
    nameRequired: 'নাম প্ৰয়োজনীয়।',
    creating: 'সৃষ্টি কৰি থকা হৈছে...',
    createAction: "প্ৰ'ফাইল সৃষ্টি কৰক",
    renameTitle: "প্ৰ'ফাইলৰ নাম সলনি কৰক",
    renameDescPrefix: "নাম সলনি কৰিলে প্ৰ'ফাইল ডাইৰেক্টৰি আৰু ইয়াৰ ভিতৰৰ যিকোনো wrapper স্ক্ৰিপ্ট আপডেট হয়",
    renameDescSuffix: '।',
    newNameLabel: 'নতুন নাম',
    renaming: 'নাম সলনি কৰি থকা হৈছে...',
    created: "প্ৰ'ফাইল সৃষ্টি হ'ল",
    renamed: "প্ৰ'ফাইলৰ নাম সলনি হ'ল",
    deleted: "প্ৰ'ফাইল মচা হ'ল",
    setupCopied: "ছেটআপ কমান্ড কপি হ'ল",
    soulSaved: 'SOUL.md সংৰক্ষিত',
    failedLoad: 'প্ৰফাইলসমূহ লোড কৰিবলৈ ব্যৰ্থ',
    failedDelete: 'প্ৰফাইল মচিবলৈ ব্যৰ্থ',
    failedCopy: 'ছেটআপ কমান্ড কপি কৰিবলৈ ব্যৰ্থ',
    failedLoadSoul: 'SOUL.md লোড কৰিবলৈ ব্যৰ্থ',
    failedSaveSoul: 'SOUL.md সংৰক্ষণ কৰিবলৈ ব্যৰ্থ',
    failedCreate: 'প্ৰফাইল সৃষ্টি কৰিবলৈ ব্যৰ্থ',
    failedRename: 'প্ৰফাইল নাম সলনি কৰিবলৈ ব্যৰ্থ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name}লৈ পৰিবৰ্তন কৰক`,
    actionsFor: name => `${name}ৰ বাবে কাৰ্য্য`,
    colorFor: name => `${name}ৰ বাবে ৰঙ`,
    setColor: color => `ৰঙ ${color} সেট কৰক`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ইয়া প্ৰোফাইলৰ বাবে সিস্টেম প্ৰম্প্ট / ব্যক্তিত্ব।
খালি থকা দিয়া ${mode} ডিফল্ট ৰাখিবলৈ।`,
    invalidName: hint => `অবৈধ নাম। ${hint}`
  },
  cron: {
    close: 'ক্ৰন বন্ধ কৰক',
    title: 'অনুসূচিত কামসমূহ',
    search: 'ক্ৰন কামসমূহ সন্ধান কৰক...',
    loading: 'ক্ৰন কামসমূহ লোড কৰি আছে...',
    states: {
      enabled: 'সক্ষম',
      scheduled: 'অনুসূচিত',
      running: 'চলি আছে',
      paused: 'বিৰত',
      disabled: 'অক্ষম',
      error: 'ত্ৰুটি',
      completed: 'সম্পূৰ্ণ'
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
      weekdays: 'কৰ্মদিৱস',
      weekly: 'সাপ্তাহিক',
      monthly: 'মাহেকীয়া',
      hourly: 'প্ৰতি ঘণ্টাত',
      'every-15-minutes': 'প্ৰতি 15 মিনিটত',
      custom: 'নিজস্ব'
    },
    scheduleHints: {
      daily: 'প্ৰতিদিনে পুৱা 9:00 বজাত',
      weekdays: 'সোমবাৰৰ পৰা শুক্ৰবাৰলৈ পুৱা 9:00 বজাত',
      weekly: 'প্ৰতি সোমবাৰে পুৱা 9:00 বজাত',
      monthly: 'প্ৰতি মাহৰ প্ৰথম দিনা পুৱা 9:00 বজাত',
      hourly: 'প্ৰতি ঘণ্টাৰ আৰম্ভণিত',
      'every-15-minutes': 'প্ৰতি 15 মিনিটত',
      custom: 'Cron ছিণ্টেক্স বা প্ৰাকৃতিক ভাষা'
    },
    days: {
      '0': 'দেওবাৰ',
      '1': 'সোমবাৰ',
      '2': 'মঙ্গলবাৰ',
      '3': 'বুধবাৰ',
      '4': 'বৃহস্পতিবাৰ',
      '5': 'শুক্ৰবাৰ',
      '6': 'শনিবাৰ',
      '7': 'দেওবাৰ'
    },
    topOfHour: 'প্ৰতি ঘণ্টাৰ আৰম্ভণিতে',
    newCron: 'নতুন ক্ৰন',
    emptyDescNew:
      'এটা ক্ৰন এক্সপ্ৰেছনত চলিবলৈ এটা প্ৰম্পট শিডিউল কৰক। OpenAmer এ ইয়াক চলাই আপুনি বাছনি কৰা গন্তব্যত ফলাফল প্ৰদান কৰিব।',
    emptyDescSearch: 'অধিক বিস্তৃত সন্ধান কুৱেৰি চেষ্টা কৰক।',
    emptyTitleNew: 'এতিয়াও কোনো শিডিউল কৰা কাম নাই',
    emptyTitleSearch: 'কোনো মিল নাই',
    last: 'শেষ:',
    next: 'পৰৱৰ্তী:',
    noRuns: 'এতিয়াও কোনো ৰান নাই',
    manage: 'পৰিচালনা',
    showRuns: 'ৰান দেখুৱাওক',
    hideRuns: 'ৰান লুকুৱাওক',
    runHistory: 'ৰান ইতিহাস',
    actionsTitle: 'ক্ৰন কামৰ কাৰ্য',
    failedSave: 'ক্ৰন জব সংৰক্ষণ ব্যৰ্থ',
    editTitle: 'ক্ৰন জব সম্পাদনা কৰক',
    createTitle: 'নতুন ক্ৰন জব',
    editDesc: "সময়সূচী, প্ৰম্পট, বা ডেলিভাৰী লক্ষ্য আপডেট কৰক। পৰিৱৰ্তনসমূহ পৰৱৰ্তী ৰানত প্ৰযোজ্য হ'ব।",
    createDesc:
      'স্বয়ংক্ৰিয়ভাৱে চলাবলৈ এটা প্ৰম্পট সময়সূচী কৰক। ক্ৰন ছিণ্টেক্স বা "প্ৰতি 15 মিনিট"ৰ দৰে স্বাভাৱিক বাক্যাংশ ব্যৱহাৰ কৰক।',
    nameLabel: 'নাম',
    namePlaceholder: 'ৰাতিপুৱাৰ ব্ৰিফিং',
    promptLabel: 'প্ৰম্পট',
    promptPlaceholder: 'মোৰ অপঠিত Slack থ্ৰেডসমূহৰ সাৰাংশ দিয়ক আৰু শীৰ্ষ 5 টা মোলৈ ইমেইল কৰক...',
    frequencyLabel: 'পুনৰাবৃত্তি',
    deliverLabel: 'ইয়ালৈ ডেলিভাৰ কৰক',
    deliverNeedsHomeChannel: 'প্ৰথমে এটা হোম চেনেল ছেট কৰক',
    modelLabel: 'মডেল',
    modelDefault: 'ডিফল্ট (গোলকীয় মডেল)',
    customScheduleLabel: 'কাষ্টম সময়সূচী',
    customPlaceholder: '0 9 * * * বা কৰ্মদিৱসত পুৱা 9 বজাত',
    customHint: 'ক্ৰন এক্সপ্ৰেশ্যন, বা "প্ৰতি ঘণ্টা" বা "কৰ্মদিৱসত পুৱা 9 বজাত"ৰ দৰে বাক্যাংশ।',
    optional: 'ঐচ্ছিক',
    promptRequired: 'প্ৰম্পট প্ৰয়োজনীয়।',
    promptScheduleRequired: 'প্ৰম্পট আৰু সময়সূচী প্ৰয়োজনীয়।',
    resume: 'ক্ৰন পুনৰাৰম্ভ কৰক',
    pause: 'ক্ৰন স্থগিত কৰক',
    resumeTitle: 'পুনৰাৰম্ভ কৰক',
    pauseTitle: 'স্থগিত কৰক',
    triggerNow: 'এতিয়া ট্ৰিগাৰ কৰক',
    edit: 'ক্ৰন সম্পাদনা কৰক',
    deleteTitle: 'ক্ৰন জব মচিবনে?',
    deleteDescPrefix: 'ই আঁতৰাই পেলাব',
    deleteDescSuffix: 'স্থায়ীভাৱে। ই লগে লগে চলা বন্ধ কৰিব।',
    deleting: 'মচি থকা হৈছে...',
    resumed: "ক্ৰন পুনৰাৰম্ভ হ'ল",
    paused: "ক্ৰন স্থগিত কৰা হ'ল",
    triggered: "ক্ৰন ট্ৰিগাৰ হ'ল",
    deleted: "ক্ৰন মচা হ'ল",
    created: "ক্ৰন সৃষ্টি কৰা হ'ল",
    updated: "ক্ৰন নবীকৰণ কৰা হ'ল",
    failedLoad: 'ক্ৰন জব লোড কৰিবলৈ ব্যৰ্থ',
    failedUpdate: 'ক্ৰন জব নবীকৰণ কৰিবলৈ ব্যৰ্থ',
    failedTrigger: 'ক্ৰন জব ট্ৰিগাৰ কৰিবলৈ ব্যৰ্থ',
    failedDelete: 'ক্ৰন জব মচিবলৈ ব্যৰ্থ',
    scheduleRequired: 'সময়সূচী প্ৰয়োজনীয়।',
    scriptOnlyEditHint: 'কেৱল স্ক্ৰিপ্টৰ কৰ্ম (AI প্ৰম্পট নাই)। কৰ্ম id:',
    saveChanges: 'পৰিবৰ্তনসমূহ সংৰক্ষণ কৰক',
    createAction: 'cron সৃষ্টি কৰক',
    tabs: {
      jobs: 'কৰ্মসমূহ',
      blueprints: 'ব্লুপ্ৰিণ্টসমূহ'
    },
    blueprints: {
      tab: 'ব্লুপ্ৰিণ্টসমূহ',
      startFrom: 'ইয়াৰ পৰা আৰম্ভ কৰক',
      custom: 'কাষ্টম',
      subtitle: "প্ৰস্তুত অট'মেশ্যনসমূহ",
      dialogDesc: 'বিৱৰণসমূহ পূৰণ কৰি ইয়াক সময়সূচী কৰক।',
      scheduleIt: 'ইয়াক সময়সূচী কৰক',
      scheduling: 'সময়সূচী কৰি আছে...',
      scheduled: "ব্লুপ্ৰিণ্ট সময়সূচী কৰা হ'ল",
      loading: 'ব্লুপ্ৰিণ্টসমূহ লোড কৰি আছে...',
      failedLoad: 'ব্লুপ্ৰিণ্টসমূহ লোড কৰিবলৈ ব্যৰ্থ',
      emptyTitle: 'কোনো ব্লুপ্ৰিণ্ট উপলব্ধ নাই',
      emptyDesc: "এই বেকএণ্ডত কোনো অট'মেশ্যন ব্লুপ্ৰিণ্ট উপলব্ধ নাই।"
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `দিন ${value}`,
    everyDayAt: time => `প্ৰতিদিন ${time}ত`,
    weekdaysAt: time => `কাৰ্য্য দিনত ${time}ত`,
    everyDayOfWeekAt: (day, time) => `প্ৰতি ${day}ত ${time}ত`,
    monthlyOnDayAt: (dayOfMonth, time) => `মাসিক দিন ${dayOfMonth}ত ${time}ত`,
    everyHourAt: minute => `প্ৰতি ঘণ্টাত :${minute}ত`,
    actionsFor: title => `${title}ৰ বাবে কাৰ্য্য`,
    runOk: 'ঠিক আছে',
    runFailed: 'ব্যৰ্থ হৈছে'
  },
  artifacts: {
    search: 'আৰ্টিফেক্টসমূহ সন্ধান কৰক...',
    refresh: 'আৰ্টিফেক্টসমূহ ৰিফ্ৰেশ কৰক',
    refreshing: 'আৰ্টিফেক্ট সতেজ কৰি আছে',
    indexing: 'শেহতীয়া ছেছন আৰ্টিফেক্ট সূচীভুক্ত কৰি আছে',
    tabAll: 'সকলো',
    tabImages: 'ছবি',
    tabFiles: 'ফাইল',
    tabLinks: 'লিংক',
    noArtifactsTitle: "কোনো আৰ্টিফেক্ট পোৱা নগ'ল",
    noArtifactsDesc: 'ছেছনসমূহে উৎপন্ন কৰা সৃষ্ট ছবি আৰু ফাইল আউটপুট ইয়াত দেখা যাব।',
    failedLoad: 'আৰ্টিফেক্ট লোড কৰাত ব্যৰ্থ',
    openFailed: 'খোলাত ব্যৰ্থ',
    itemsImage: 'ছবি',
    itemsLink: 'লিংক',
    itemsFile: 'ফাইল',
    itemsGeneric: 'আইটেম',
    zero: '০',
    colTitleLink: 'লিংক শিৰোনাম',
    colTitleFile: 'নাম',
    colTitleDefault: 'শিৰোনাম / নাম',
    colLocationLink: 'URL',
    colLocationFile: 'পথ',
    colLocationDefault: 'অৱস্থান',
    colSession: 'ছেছন',
    kindImage: 'ছবি',
    kindFile: 'ফাইল',
    kindLink: 'লিংক',
    chat: 'চাট',
    copyUrl: 'URL কপি কৰক',
    copyPath: 'পথ কপি কৰক',
    rangeOf: (start, end, total) => `${start}-${end} ${total}ৰ`,
    goToPage: (itemLabel, page) => `${itemLabel} পৃষ্ঠা ${page}লৈ যাওক`
  },
  sidebar: {
    groupAriaUngrouped: 'কৰ্মক্ষেত্ৰ অনুসৰি ছেছন গোট কৰক',
    showProjects: 'প্ৰকল্পসমূহ দেখুৱাওক',
    showSessions: 'ছেছনসমূহ দেখুৱাওক',
    groupTitleGrouped: 'ছেছনসমূহৰ গোট ভাঙক',
    groupTitleUngrouped: 'কৰ্মক্ষেত্ৰ অনুসৰি গোট কৰক',
    allPinned: 'ইয়াত সকলো পিন কৰা আছে। সাম্প্ৰতিকত দেখুৱাবলৈ এটা চেট আনপিন কৰক।',
    shiftClickHint: 'পিন কৰিবলৈ চেটত Shift-ক্লিক কৰক',
    noWorkspace: 'কৰ্মক্ষেত্ৰ নাই',
    noProject: 'প্ৰকল্প নাই',
    projectEmpty: 'এতিয়াও ছেছন নাই',
    noSessions: 'এতিয়াও ছেছন নাই',
    projects: {
      sectionLabel: 'প্ৰকল্পসমূহ',
      newButton: 'নতুন প্ৰকল্প',
      createTitle: 'নতুন প্ৰকল্প',
      createDesc: 'কৰ্মক্ষেত্ৰৰ নাম দিয়ক আৰু এটা বা অধিক ফোল্ডাৰ যোগ কৰক।',
      renameTitle: 'প্ৰকল্পৰ নাম সলনি কৰক',
      addFolderTitle: 'ফোল্ডাৰ যোগ কৰক',
      namePlaceholder: 'উদাহৰণ: Skunkworks',
      foldersLabel: 'ফোল্ডাৰসমূহ',
      ideaLabel: 'ধাৰণা',
      ideaPlaceholder: 'এই প্ৰকল্পটোৰ বিষয়ে কি? (IDEA.md ত সংৰক্ষিত)',
      ideaGenerate: 'আইডিয়া উৎপন্ন কৰক',
      ideaGenerating: 'উৎপন্ন কৰি আছে…',
      ideaShuffle: 'টেমপ্লেট শ্বাফল কৰক',
      noFolders: 'এতিয়ালৈকে কোনো ফোল্ডাৰ যোগ কৰা হোৱা নাই।',
      addFolder: 'ফোল্ডাৰ যোগ কৰক',
      primaryBadge: 'প্ৰাথমিক',
      removeFolder: 'আঁতৰাওক',
      create: 'সৃষ্টি কৰক',
      menu: 'প্ৰকল্প কাৰ্য্য',
      menuRename: 'নাম সলনি কৰক',
      menuAppearance: 'অৱয়ব',
      noColor: 'ৰং নাই',
      menuAddFolder: 'ফোল্ডাৰ যোগ কৰক',
      menuSetActive: 'সক্ৰিয় কৰক',
      menuDelete: 'মচক',
      reveal: 'ফোল্ডাৰত দেখুৱাওক',
      copyPath: 'পথ কপি কৰক',
      removeFromSidebar: 'চাইডবাৰৰ পৰা লুকুৱাওক',
      createFailed: 'প্ৰকল্প সৃষ্টি কৰিব পৰা নগ’ল',
      staleBackend:
        'প্ৰকল্প সৃষ্টি কৰিবলৈ OpenAmer বেকএণ্ড আপডেট কৰক — আপোনাৰ বেকএণ্ড এই ডেস্কটপ এপতকৈ পুৰণি (ছেটিংছ → আপডেটসমূহ → বেকএণ্ড)।',
      deleteConfirm: 'এইটোৱে OpenAmerৰ পৰা সংৰক্ষিত প্ৰকল্পটো আঁতৰায়। ফাইল, git ৰেপো, আৰু ৱৰ্কট্ৰি অক্ষত থাকে।',
      startWork: 'নতুন ৱৰ্কট্ৰি',
      newWorktreeTitle: 'নতুন ৱৰ্কট্ৰি',
      newWorktreeDesc: 'এই ৱৰ্কট্ৰিৰ বাবে শাখাৰ নাম দিয়ক।',
      branchPlaceholder: 'উদাহৰণ: my-feature',
      baseBranchPlaceholder: 'শাখা সন্ধান কৰক…',
      baseBranchNone: "কোনো শাখা পোৱা নগ'ল",
      startWorkFailed: "ৱৰ্কট্ৰি সৃষ্টি কৰিব পৰা নগ'ল",
      convertBranch: 'এটা শাখা ৰূপান্তৰ কৰক…',
      convertBranchTitle: 'এটা শাখা ৰূপান্তৰ কৰক',
      convertBranchDesc: 'চেক-আউট কৰা শাখা খোলক, বা মুক্ত শাখাৰ বাবে ৱৰ্কট্ৰি সৃষ্টি কৰক।',
      convertBranchPlaceholder: 'শাখা সন্ধান কৰক…',
      convertBranchInstead: 'এটা বিদ্যমান শাখা ৰূপান্তৰ কৰক',
      branchOpenExisting: 'খোলক',
      branchSwitchHome: 'হোমলৈ সলনি কৰক',
      branchCreateWorktree: 'নতুন ৱৰ্কট্ৰি',
      branchesLoading: 'শাখা লোড কৰি আছে…',
      noBranches: "কোনো শাখা পোৱা নগ'ল",
      removeWorktree: 'ৱৰ্কট্ৰি আঁতৰাওক',
      removeWorktreeFailed: "ৱাৰ্কট্ৰি আঁতৰাব পৰা নগ'ল (কমিট নকৰা পৰিৱৰ্তন?)",
      removeWorktreeConfirm:
        'ইয়াক gitৰ পৰা আঁতৰাওক (ৱাৰ্কট্ৰি ডিৰেক্টৰী মচি পেলায়; শাখা থাকি যায়), বা কেৱল চাইডবাৰৰ পৰা লেইনটো লুকুৱাওক আৰু ৱাৰ্কট্ৰিক ডিস্কত ৰাখক।',
      removeWorktreeDirty:
        'এই ৱাৰ্কট্ৰিত কমিট নকৰা পৰিৱৰ্তন আছে। জোৰকৈ আঁতৰাওক (সেই পৰিৱৰ্তনবোৰ বাদ পৰে), বা কেৱল লেইনটো লুকুৱাই ডিস্কত ৰাখক।',
      forceRemove: 'জোৰকৈ আঁতৰাওক',
      back: 'সকলো প্ৰকল্প',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} খোলক`,
      reorder: label => `${label} পুণৰ্বিন্যাস কৰক`,
      toggle: label => `${label} সেশন টগল কৰক`
    },
    nav: {
      'new-session': 'নতুন ছেছন',
      skills: 'সামৰ্থ্য',
      messaging: 'বাৰ্তাপ্ৰেৰণ',
      artifacts: 'আৰ্টিফেক্ট'
    },
    searchAria: 'ছেছন সন্ধান কৰক',
    searchPlaceholder: 'ছেছন সন্ধান কৰক…',
    clearSearch: 'সন্ধান পৰিষ্কাৰ কৰক',
    results: 'ফলাফল',
    pinned: 'পিন কৰা',
    sessions: 'ছেছনসমূহ',
    cronJobs: 'ক্ৰন জব',
    groupAriaGrouped: 'ছেছনসমূহ একক তালিকা হিচাপে দেখুৱাওক',
    loading: 'লোড হৈ আছে…',
    loadMore: 'অধিক লোড কৰক',
    row: {
      pin: 'পিন কৰক',
      unpin: 'পিন আঁতৰাওক',
      copyId: 'ID কপি কৰক',
      export: 'এক্সপৰ্ট কৰক',
      branchFrom: 'শাখা',
      rename: 'নাম সলনি কৰক',
      archive: 'আৰ্কাইভ কৰক',
      newWindow: "নতুন উইণ্ড'",
      hideTabBar: 'টেব বাৰ লুকুৱাওক',
      openInNewTab: 'নতুন টেবত খোলক',
      openInSplit: 'স্প্লিটত খোলক',
      copyIdFailed: "ছেছন ID কপি কৰিব পৰা নগ'ল",
      sessionActions: 'ছেছন কাৰ্য্যসমূহ',
      sessionRunning: 'ছেছন চলি আছে',
      needsInput: 'আপোনাৰ ইনপুট প্ৰয়োজন',
      waitingForAnswer: 'আপোনাৰ উত্তৰৰ বাবে অপেক্ষা কৰি আছে',
      finishedUnread: 'সম্পূৰ্ণ — অপঠিত',
      backgroundRunning: 'পটভূমি কাৰ্য চলি আছে',
      renamed: "নাম সলনি কৰা হ'ল",
      renameFailed: 'নাম সলনি কৰাত ব্যৰ্থ',
      renameTitle: 'ছেছনৰ নাম সলনি কৰক',
      renameDesc: 'এই চেটটো এটা স্মৰণীয় শিৰোনাম দিয়ক। মচি পেলাবলৈ খালী ৰাখক।',
      untitledPlaceholder: 'শিৰোনামহীন ছেছন',
      ageNow: 'এতিয়া',
      ageDay: 'দ',
      ageHour: 'ঘ',
      ageMin: 'ম',
      actionsFor: title => `${title}ৰ বাবে কাৰ্য্য`,
      handoffOrigin: platform => `${platform}ৰ পৰা হস্তান্তৰিত`,
      ownedByProfile: profile => `প্ৰোফাইল: ${profile}`,
      untitledChat: id => `চ্যাট ${id}`
    },
    dateDivider: {
      today: 'আজিৰ আগতে',
      yesterday: 'কালি',
      thisWeek: 'এই সপ্তাহৰ আগতে',
      lastWeek: 'যোৱা সপ্তাহ',
      thisMonth: 'এই মাহৰ আগতে'
    },
    noMatch: query => `কোনো সেশন “${query}”ৰ সৈতে মেলে নাই।`,
    newSessionIn: label => `${label}ত নতুন সেশন`,
    showMoreIn: (count, label) => `${count} আৰো দেখাওক ${label}ত`,
    loadCount: step => `${step} অধিক লোড কৰক`
  },
  composer: {
    message: 'বাৰ্তা',
    placeholderStarting: 'OpenAmer আৰম্ভ হৈ আছে...',
    placeholderReconnecting: 'OpenAmer লৈ পুনৰ সংযোগ হৈ আছে…',
    placeholderFollowUp: 'অনুগামী বাৰ্তা পঠাওক',
    startVoice: 'ভয়েছ কথোপকথন আৰম্ভ কৰক',
    queueMessage: 'বাৰ্তা শাৰীত ৰাখক',
    steer: 'বৰ্তমান ৰান পৰিচালনা কৰক',
    stop: 'বন্ধ কৰক',
    send: 'পঠাওক',
    speaking: 'কৈ আছে',
    transcribing: 'প্ৰতিলিপি কৰি আছে',
    thinking: 'ভাবি আছে',
    muted: 'মিউট',
    listening: 'শুনি আছে',
    muteMic: 'মাইক্ৰফোন মিউট কৰক',
    unmuteMic: 'মাইক্ৰফোন আনমিউট কৰক',
    stopListening: 'শুনা বন্ধ কৰি পঠাওক',
    stopShort: 'বন্ধ কৰক',
    endConversation: 'ভয়েছ কথোপকথন শেষ কৰক',
    endShort: 'শেষ কৰক',
    stopDictation: 'ডিক্টেচন বন্ধ কৰক',
    transcribingDictation: 'ডিক্টেশ্যন লিপ্যন্তৰ কৰি আছে',
    voiceDictation: 'ভইচ ডিক্টেশ্যন',
    speakReplies: 'উত্তৰসমূহ উচ্চস্বৰে পঢ়ক',
    stopSpeakingReplies: 'উত্তৰ উচ্চস্বৰে পঢ়া বন্ধ কৰক',
    lookupLoading: 'সন্ধান কৰি আছে…',
    lookupNoMatches: 'কোনো মিল নাই।',
    lookupTry: 'চেষ্টা কৰক',
    lookupOr: 'বা',
    commonCommands: 'সাধাৰণ কমাণ্ডসমূহ',
    hotkeys: 'হটকীসমূহ',
    helpFooter: 'সম্পূৰ্ণ পেনেল খোলে · বেকস্পেচে বন্ধ কৰে',
    commandDescs: {
      '/help': 'কমাণ্ড + হটকীসমূহৰ সম্পূৰ্ণ তালিকা',
      '/clear': 'নতুন ছেছন আৰম্ভ কৰক',
      '/resume': 'আগৰ ছেছন পুনৰ আৰম্ভ কৰক',
      '/details': 'ট্ৰান্সক্ৰিপ্টৰ বিৱৰণৰ স্তৰ নিয়ন্ত্ৰণ কৰক',
      '/copy': 'নিৰ্বাচন বা শেষ সহায়কৰ বাৰ্তা কপি কৰক',
      '/quit': 'openamer ৰ পৰা ওলাওক'
    },
    hotkeyDescs: {
      'composer.mention': 'ফাইল, ফোল্ডাৰ, urls, git ৰেফাৰেন্স কৰক',
      'composer.slash': 'স্লেছ কমাণ্ড পেলেট',
      'composer.help': 'এই দ্ৰুত সহায় (বন্ধ কৰিবলৈ delete)',
      'composer.sendNewline': 'পঠাও · নতুন শাৰীৰ বাবে Shift+Enter',
      'composer.sendQueued': 'পৰৱৰ্তী শাৰীত থকা টাৰ্ন পঠাও',
      'keybinds.openPanel': "সকলো কীব'ৰ্ড চৰ্টকাট",
      'composer.cancel': "পপঅ'ভাৰ বন্ধ কৰা · ৰান বাতিল কৰা",
      'composer.history': "পপঅ'ভাৰ / ইতিহাস চক্ৰ কৰা"
    },
    attachUrlTitle: 'URL সংলগ্ন কৰা',
    attachUrlDesc: 'OpenAmer-এ পৃষ্ঠাটো আনিব আৰু এই টাৰ্নৰ বাবে প্ৰসংগ হিচাপে অন্তৰ্ভুক্ত কৰিব।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'সম্পূৰ্ণ URL অন্তৰ্ভুক্ত কৰা, যেনে',
    attach: 'সংলগ্ন কৰা',
    attachmentOnly: 'কেৱল সংলগ্ন টাৰ্ন',
    emptyTurn: 'খালী টাৰ্ন',
    editingInComposer: "কম্প'জাৰত সম্পাদনা কৰি আছে",
    editingQueuedInComposer: "কম্প'জাৰত শাৰীত থকা টাৰ্ন সম্পাদনা কৰি আছে",
    queueEdit: 'সম্পাদনা',
    queueSendNext: 'পৰৱৰ্তী',
    queueSend: 'পঠাও',
    queueDelete: 'মচক',
    queueResume: 'পুনৰাৰম্ভ',
    queueResumeTip: 'Stop-ৰ দ্বাৰা স্থগিত — শাৰীত থকা টাৰ্নসমূহ পঠোৱা পুনৰ আৰম্ভ কৰা',
    queueStuckTitle: 'কিউত থকা বাৰ্তা পঠোৱা নহ’ল',
    queueStuckBody: 'কিউত থকা এটা পালি পঠোৱাত বাৰে বাৰে বিফল হৈছে। ই এতিয়াও কিউত আছে — পুনৰ পঠোৱাৰ চেষ্টা কৰক।',
    previewUnavailable: 'পূৰ্বদৰ্শন উপলব্ধ নহয়',
    dictating: 'ডিক্টেট কৰি আছে',
    preparingAudio: 'অডিঅ’ প্ৰস্তুত কৰি আছে',
    speakingResponse: 'উত্তৰ কৈ আছে',
    readingAloud: 'উচ্চস্বৰে পঢ়ি আছে',
    themeSuggestions: 'ডেস্কটপ থীমৰ পৰামৰ্শ',
    noMatchingThemes: 'কোনো মিল থকা থীম নাই।',
    themeTryPre: 'চেষ্টা কৰক',
    themeTryPost: '.',
    attachLabel: 'সংলগ্ন কৰক',
    files: 'ফাইল…',
    folder: 'ফোল্ডাৰ…',
    images: 'ছবি…',
    pasteImage: 'ছবি পেষ্ট কৰক',
    url: 'URL…',
    promptSnippets: 'প্ৰম্পট স্নিপেট…',
    tipPre: 'টিপ: টাইপ কৰক',
    tipPost: 'ইনলাইনভাৱে ফাইল উল্লেখ কৰিবলৈ।',
    snippetsTitle: 'প্ৰম্পট স্নিপেটসমূহ',
    snippetsDesc: "কম্প'জাৰত ব্যৱহাৰ কৰিবলৈ এটা আৰম্ভণি প্ৰম্পট বাছনি কৰক।",
    dropFiles: 'সংলগ্ন কৰিবলৈ ফাইল ড্ৰপ কৰক',
    dropSession: 'এই চেট লিংক কৰিবলৈ ড্ৰপ কৰক',
    snippets: {
      codeReview: {
        label: "ক'ড পৰ্যালোচনা",
        description: 'বৰ্তমান পৰিৱৰ্তনটোত ৰিগ্ৰেছন, বাদ পৰা এজ কেছ আৰু অনুপস্থিত পৰীক্ষাৰ বাবে অডিট কৰক।',
        text: 'অনুগ্ৰহ কৰি ইয়াত বাগ, ৰিগ্ৰেছন আৰু অনুপস্থিত পৰীক্ষাৰ বাবে পৰ্যালোচনা কৰক।'
      },
      implementationPlan: {
        label: 'বাস্তৱায়ন পৰিকল্পনা',
        description: "ক'ড স্পৰ্শ কৰাৰ আগতে এটা পদ্ধতি ৰচনা কৰক যাতে ডিফ কেন্দ্ৰিত থাকে।",
        text: "ক'ড সলনি কৰাৰ আগতে এটা সংক্ষিপ্ত বাস্তৱায়ন পৰিকল্পনা কৰক।"
      },
      explainThis: {
        label: 'ইয়াক ব্যাখ্যা কৰক',
        description: "বাছনি কৰা ক'ড কেনেকৈ কাম কৰে দেখুৱাওক আৰু মূল ফাইলসমূহলৈ লিংক কৰক।",
        text: 'অনুগ্ৰহ কৰি ই কেনেকৈ কাম কৰে ব্যাখ্যা কৰক আৰু মূল ফাইলসমূহ দেখুৱাওক।'
      }
    },
    wakingProfile: profile => `${profile} উঠাই আছো…`,
    newSessionPlaceholders: [
      'আমি কি নির্মাণ করি?',
      'OpenAmer ক একটি কাজ দিয়া',
      'তোমাৰ মনে কি?',
      'তোমাক কি প্ৰয়োজন তা বৰ্ণনা কৰা',
      'আমি কি সমাধান কৰিব?',
      'কোনো কিছুর প্ৰশ্ন কৰা',
      'এটা লক্ষ্যৰ সৈতে আৰম্ভ কৰা'
    ],
    followUpPlaceholders: [
      'এটা ফল-আপ প্ৰে৷িত কৰা',
      'আরো প্ৰসঙ্গ যোগ কৰা',
      'অনুৰোধটো পৰিশোধ কৰা',
      'পাছত কি?',
      'চালি থকা',
      'আগবढ़াওক',
      'পৰিবৰ্তন কৰা বা চালি থকা'
    ],
    queued: count => `${count} কিউত`,
    queuedPaused: count => `${count} কিউত — বন্ধ কৰা`,
    attachments: count => `${count} সংযুক্তি${count === 1 ? '' : 's'}`,
    previewLabel: label => `প্ৰিভিউ ${label}`,
    couldNotPreview: label => `${label} প্ৰিভিউ কৰিব নোৱাৰে`,
    removeAttachment: label => `${label} অপসাৰণ কৰা`,
    promptLab: {
      title: 'প্ৰম্পট লেব',
      description: 'বিষয় অনুসৰি সন্ধান কৰক, চাওক, বা নিজৰ প্ৰম্পট সংৰক্ষণ কৰক।',
      searchPlaceholder: 'প্ৰম্পট বিচাৰক',
      saved: 'সংৰক্ষিত প্ৰম্পট',
      savedEmpty: 'এতিয়ালৈকে কোনো সংৰক্ষিত প্ৰম্পট নাই',
      topicsTitle: 'বিষয়সমূহ',
      showLess: 'কম দেখুৱাওক',
      showMore: 'অধিক দেখুৱাওক',
      filterAll: 'সকলো',
      filterCore: 'OpenAmer',
      filterOwn: 'মোৰ',
      empty: 'কোনো প্ৰম্পট মিল নাই',
      emptyHint: 'আন এটা বিষয় বাছক বা সন্ধান পৰিষ্কাৰ কৰক।',
      newPrompt: 'নতুন প্ৰম্পট',
      newPromptTitle: 'শিৰোনাম',
      newPromptBody: "প্লে'চহোল্ডাৰৰ সৈতে প্ৰম্পট পাঠ",
      savePrompt: 'প্ৰম্পট সংৰক্ষণ কৰক',
      cancelPrompt: 'বাতিল কৰক',
      bookmark: 'প্ৰম্পট বুকমাৰ্ক কৰক',
      unsavePrompt: 'বুকমাৰ্ক আঁতৰাওক',
      removePrompt: 'প্ৰম্পট মচক',
      suggestedByCore: 'OpenAmer-এ প্ৰস্তাৱ কৰা',
      createdByYou: 'আপুনি সৃষ্টি কৰা',
      insertHint: 'প্ৰম্পটত ইয়াক কম্পোজাৰত সোমাই দিয়ে',
      topics: {
        analyze: 'বিশ্লেষণ কৰক',
        ask: 'প্ৰশ্ন কৰক',
        assist: 'সহায় কৰক',
        followUp: 'অনুসৰণ-প্ৰশ্ন',
        code: 'কোড',
        create: 'তৈৰ কৰক',
        edit: 'সম্পাদনা কৰক',
        learn: 'শিকা',
        optimize: 'অপ্টিমাইজ কৰক',
        personalize: 'ব্যক্তিগতকৰণ কৰক',
        prepare: 'প্ৰস্তুত কৰক',
        troubleshoot: 'সমস্যা সমাধান কৰক'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[উদ্দেশ্য]-ৰ বাবে AI-সহায়ক বিশ্লেষণ আৰু মানুৱেল বিশ্লেষণৰ তুলনা কৰক: সবলতা, অন্ধ বিন্দু, আৰু কোনটো পদ্ধতি কোনটো ক্ষেত্ৰত জয়ী হয়।',
          title: 'AI আৰু মানুৱেল বিশ্লেষণৰ তুলনা কৰক'
        },
        'compare-options': {
          body: '[প্ৰকল্প]-ৰ বাবে একেই মাপকাঠীৰ ওপৰত [বিকল্প A] আৰু [বিকল্প B]-ৰ সুবিধা আৰু অসুবিধাসমূহ তালিকাভুক্ত কৰক, তাৰপিছত কাৰণসহ এটাৰ পৰামৰ্শ দিয়ক।',
          title: 'বিকল্প A আৰু B ওজন কৰক'
        },
        'compare-history': {
          body: '[সময়ৰ পৰিসৰ]-ৰ ভিতৰত [প্ৰকল্প বা দৃষ্টিভংগী]-বোৰে কেনেকৈ কাম কৰিছে তাৰ তুলনা কৰক আৰু বৰ্তমানো প্ৰযোজ্য হোৱা পাঠসমূহ উলিয়াই আনক।',
          title: 'অতীতৰ কাৰ্যক্ষমতাৰ তুলনা কৰক'
        },
        'summarize-differences': {
          body: '[ব্যৱহাৰৰ ক্ষেত্ৰ]-ৰ বাবে [টুল ১] আৰু [টুল ২]-ৰ মাজৰ মূল পাৰ্থক্যবোৰ এটা তালিকাৰ মাধ্যমেৰে সামৰিকৰণ কৰক: ক্ষমতা, খৰচ, প্ৰচেষ্টা, বিপদাশংকা।',
          title: 'টুলৰ পাৰ্থক্যসমূহ সামৰিকৰণ কৰক'
        },
        'root-cause': {
          body: '[লক্ষণ]-ৰ বিশ্লেষণ কৰক আৰু মূল কাৰণক পার্শ্ব-প্ৰভাৱৰ পৰা পৃথক কৰক। প্ৰতিটো হাইপোথেছিছৰ বাবে সেইটো ভুল প্ৰমাণ কৰিব পৰা পৰীক্ষাটোৰ নাম লিখক।',
          title: 'কাৰণক লক্ষণৰ পৰা পৃথক কৰক'
        },
        'measure-claim': {
          body: "মোৰ দাবীটো হ'ল [দাবী]। ইয়াক প্ৰমাণ বা খণ্ডন কৰিব পৰা সঠিক জোখটো সংজ্ঞায়িত কৰক, তাৰপিছত ইয়াক পৰীক্ষা কৰি সংখ্যাটোৰ প্ৰতিবেদন দিয়ক।",
          title: 'দাবীক এটা জোখত পৰিণত কৰক'
        },
        'clarify-scope': {
          body: 'আপুনি [কাৰ্য] ৰূপায়ণ কৰাৰ আগতে, মোক সেই পাঁচটা প্ৰশ্ন কৰক যাৰ উত্তৰে ডিজাইনটো আটাইতকৈ বেছি সলনি কৰিব পাৰে।',
          title: 'নিৰ্মাণৰ আগতে স্পষ্ট কৰক'
        },
        'challenge-assumptions': {
          body: '[ক্ষেত্ৰ]-ৰ বিষয়ে এই পৰিকল্পনাই কৰা প্ৰতিটো ধাৰণাৰ তালিকা দিয়ক। কোনবোৰ প্ৰমাণিত আৰু কোনবোৰ অনুমান সেয়া চিহ্নিত কৰক।',
          title: 'লুকাই থকা ধাৰণাসমূহ উদঘাটন কৰক'
        },
        'whats-missing': {
          body: "[লক্ষ্য]-ক সম্পূৰ্ণ বুলি ক'বলৈ ইয়াত কি খালী আছে? প্ৰমাণ, পৰীক্ষা, নথি-পত্ৰ আৰু ত্ৰুটি নিয়ন্ত্ৰণৰ খালী ঠাইবোৰ পৃথককৈ নাম দিয়ক।",
          title: 'আৰু কি খালী আছে'
        },
        'decision-record': {
          body: '[সিদ্ধান্ত]-ৰ বাবে এটা চুটি সিদ্ধান্তৰ ৰেকৰ্ড লিখক: প্ৰসংগ, বিবেচনা কৰা বিকল্পসমূহ, পছন্দ, পৰিণাম, আৰু কিহৰ দ্বাৰা ইয়াক সলনি কৰিব পৰা যাব।',
          title: 'সিদ্ধান্তৰ ৰেকৰ্ড লিখক'
        },
        'second-opinion': {
          body: "[পৰিকল্পনা বা কোড]-ৰ এজন সন্দিহান পৰ্যবেক্ষক হিচাপে কাম কৰক। আপুনি ক'ত পোনপ্ৰথমে ই ভাঙি পৰিব বুলি ভাবিব, আৰু তাৰ বিৰুদ্ধে আটাইতকৈ সস্তীয়া প্ৰতিৰোধ কি হ'ব?",
          title: 'দ্বিতীয় মতামত লওক'
        },
        'plan-my-day': {
          body: 'এই প্ৰকল্পৰ মুকলি কামবোৰক ইয়াৰ প্ৰভাৱ অনুসৰি সৰ্বিনাম কৰক আৰু আজি মই কৰিবলগীয়া তিনিটা কাম কাৰণসহ বাছনি কৰক।',
          title: 'মোৰ দিনটোৰ পৰিকল্পনা কৰক'
        },
        'summarize-thread': {
          body: "এই কথোপকথনটো সামৰিকৰণ কৰক: লোৱা সিদ্ধান্তসমূহ, মুকলি প্ৰশ্নসমূহ, আৰু পিছত কি হ'ব। ইয়াক ১৫০ শব্দৰ ভিতৰত ৰাখক।",
          title: 'এই থ্ৰেডটো সামৰিকৰণ কৰক'
        },
        'draft-reply': {
          body: 'মোৰ শৈলীত [বাৰ্তা]-ৰ এটা উত্তৰৰ খচৰা প্ৰস্তুত কৰক: চুটি, তথ্যভিত্তিক, কোনো অতিৰিক্ত কথা নোহোৱাকৈ। তেওঁলোকৰ পৰা মোৰ এতিয়াও কি লাগে তাৰ নাম লিখক।',
          title: 'উত্তৰৰ খচৰা প্ৰস্তুত কৰক'
        },
        checklist: {
          body: "[লক্ষ্য]-ক এটা ক্ৰমিক চেকলিষ্টত পৰিণত কৰক য'ত প্ৰতিটো আইটেমৰ বাবে এটা ভেরিফিকেচন পদক্ষেপ থাকিব, যাতে প্ৰমাণ অবিহনে একোকে সম্পূৰ্ণ বুলি চিহ্নিত কৰিব নোৱাৰি।",
          title: 'ইয়াক এটা চেকলিষ্টত পৰিণত কৰক'
        },
        'meeting-notes': {
          body: 'এই নোটবোৰক মালিক আৰু পৰৱৰ্তী পদক্ষেপৰ সৈতে একচন আইটেমত পৰিণত কৰক, তাৰপিছত কি এতিয়াও অনিৰ্ণয়িত হৈ আছে তাৰ তালিকা দিয়ক।',
          title: 'নোটক একচনত পৰিণত কৰক'
        },
        'resume-work': {
          body: "এই প্ৰকল্পৰ বৰ্তমানৰ অৱস্থাটো পঢ়ক আৰু মোক কওক যে আমি ঠিক ক'ত ৰৈছিলোঁ, কি প্ৰমাণিত হৈছে, আৰু পৰৱৰ্তী একক পদক্ষেপটো কি।",
          title: "য'ত ৰৈছিলোঁ তাৰ পৰা পুনৰ আৰম্ভ কৰক"
        },
        'find-open-todos': {
          body: 'এই প্ৰকল্পত TODO, FIXME আৰু আধৰুৱা কোড পাথবোৰৰ বাবে সন্ধান কৰক, তাৰপিছত সেইবোৰক অৱহেলা কৰিলে হোৱা বিপদাশংকাৰ ভিত্তিত ৰেংকিং কৰক।',
          title: 'মুকলি শেষবোৰ বিচাৰক'
        },
        'recap-session': {
          body: '[বিষয়]-ৰ ওপৰত শেষৰ অধিবেশনটোৰ সাৰাংশ দিয়ক: ডিস্কত কি সলনি হৈছে, কি কেৱল দাবী কৰা হৈছে, আৰু কিহৰ এতিয়াও প্ৰমাণৰ প্ৰয়োজন।',
          title: 'শেষ অধিবেশনটোৰ সাৰাংশ দিয়ক'
        },
        'catch-up-changes': {
          body: '[তাৰিখ বা কমিট]-ৰ পৰা এই ৰিপোজিটৰীত কি সলনি হৈছে মোক দেখুৱাওক আৰু আচৰণৰ পৰিৱৰ্তনক ৰিফেক্টৰ আৰু ফৰমেটিংৰ পৰা পৃথক কৰক।',
          title: 'পৰিৱৰ্তনবোৰৰ সৈতে আপডেট হওক'
        },
        'restore-context': {
          body: "ৰিপোজিটৰী আৰু নোটবোৰৰ পৰা [কাৰ্য]-ৰ বাবে মোৰ প্ৰসংগ (context) পুনৰ নিৰ্মাণ কৰক: ই কি কৰে, ইয়াক কেনেকৈ পৰীক্ষা কৰা হয়, আৰু ই সাধাৰণতে ক'ত ভাঙি পৰে।",
          title: 'মোৰ প্ৰসংগ পুনৰুদ্ধাৰ কৰক'
        },
        'code-review': {
          body: 'ৰিগ্ৰেছন, বাদ পৰা এজ কেছ আৰু অনুপস্থিত পৰীক্ষাসমূহৰ বাবে বৰ্তমানৰ পৰিৱৰ্তনটো পৰ্যবেক্ষণ কৰক। ফাইল আৰু লাইনৰ সৈতে গুৰুত্ব অনুসৰি ফলাফলবোৰৰ প্ৰতিবেদন দিয়ক।',
          title: 'কোড পৰ্যবেক্ষণ'
        },
        'implementation-plan': {
          body: 'কোড স্পৰ্শ কৰাৰ আগতে এটা চুটি ইমপ্লিমেন্টেশ্যন প্লেন লিখক: ফাইলসমূহ, পৰিৱৰ্তনৰ ক্ৰম, বিপদাশংকা, আৰু প্ৰতিটো পদক্ষেপ কেনেকৈ পৰীক্ষা কৰা হয়।',
          title: 'ইমপ্লিমেন্টেশ্যন প্লেন'
        },
        'explain-this': {
          body: 'এইটো কেনেকৈ কাম কৰে বুজাই কওক আৰু মোক মূল ফাইলবোৰৰ দিশত নিৰ্দেশনা দিয়ক: এণ্ট্ৰি পইণ্ট, ডাটা ফ্লো, আৰু অস্পষ্ট অংশটো।',
          title: 'এই কোডটো বুজাই কওক'
        },
        'write-tests': {
          body: 'এই সলনিত অনুপস্থিত পৰীক্ষাবোৰ লিখা, এনে এটাও অন্তৰ্ভুক্ত কৰি যিটো সমাধানৰ আগতে বিফল হয়। সেইবোৰ চলোৱা আৰু আউটপুট দেখুওৱা।',
          title: 'অনুপস্থিত পৰীক্ষাবোৰ লিখা'
        },
        'find-bug': {
          body: '[symptom] কিয় হয় সেটা বিচাৰা। এটা সময়ত এটা অনুমান ধাৰা, এটা মাপৰে সেইটা প্ৰমাণ বা খণ্ডন কৰা, আৰু তাৰ পিছতেই কোড সলনি কৰা।',
          title: 'বাগটো বিচাৰা'
        },
        'tighten-diff': {
          body: 'এই ডিফটো সমস্যাটো সমাধান কৰা সৰ্বনিম্ন ডিফলৈ লগুৱা। কি বাদ দিবা আৰু কিয়, সেটা তালিকাভুক্ত কৰা।',
          title: 'ডিফ সৰু ৰাখা'
        },
        'scaffold-feature': {
          body: '[feature] সম্পূৰ্ণভাৱে স্কেফোল্ড কৰা: ডেটা মডেল, এন্ট্ৰি পইণ্ট, টেস্ট আৰু ডকচেন্ট। আপুনি যেতোনা ফাইল তৈলি কৰা সেইখিনি নাম লিখা।',
          title: 'এটা ফিচাৰ স্কেফোল্ড কৰা'
        },
        'write-readme': {
          body: 'এই প্ৰজেক্টৰ বাবে README লিখা: ইয়াৰ কি কৰে, কেনেকৈ চালাবা, কেনেকৈ ইয়াৰ কাম কৰা পৰীক্ষা কৰিবা, আৰু জ্ঞাত সীমাবদ্ধতা।',
          title: 'README লিখা'
        },
        'api-endpoint': {
          body: '[resource]ৰ বাবে এটা এন্ডপইণ্ট যোগ কৰা: ৰুট, বৈধতা পৰীক্ষা, ত্ৰুটৰ কেস আৰু প্ৰতি কেসৰ বাবে এটা টেস্ট। আগৰ পেটৰ্নসমূহ অনুসৰণ কৰা।',
          title: 'এটা এন্ডপইণ্ট যোগ কৰা'
        },
        'ui-component': {
          body: '[component]টো ইতিমধ্য থকা প্ৰিমিটিভসমূহৰে তৈলি কৰা: লোডিং, খালী, ত্ৰুট আৰু পূৰ্ণ অৱস্থাৰ বাবে স্থান, লগতে কীবোৰ্ডৰে অ্যাক্সেচযোগ্যতা।',
          title: 'এটা UI কম্পোনেন্ট তৈলি কৰা'
        },
        'sample-data': {
          body: '[entity] ৰ বাবে বাস্তৱিক নমুনা ডেটা সৃষ্টি কৰক: ২০ শাৰী যিয়ে UI-এ সহ্য কৰিবলগীয়া প্ৰান্তীয় অৱস্থাসমূহ উন্মোচন কৰে।',
          title: 'নমুনা ডেটা সৃষ্টি কৰক'
        },
        'rename-across': {
          body: "[old name] য'ত য'ত ব্যৱহৃত হৈছে তাত [new name] লৈ নাম সলনি কৰক, পৰীক্ষা, নথিপত্ৰ আৰু কনফিগকে ধৰি। সম্পাদনা কৰাৰ আগতে তালিকাখন দেখুৱাওক।",
          title: "ক'ডবেছজুৰি নাম সলনি কৰক"
        },
        'extract-function': {
          body: '[block] এটা নামযুক্ত ফাংচনলৈ উলিয়াই আনক, এটা পৰীক্ষাসহ। আচৰণ একে ৰাখক আৰু নামটো কিয় সঠিক তাক কওক।',
          title: 'এটা ফাংচন উলিয়াই আনক'
        },
        'migrate-api': {
          body: '[call site] ক [new API] লৈ মাইগ্ৰেট কৰক। প্ৰতিটো আচৰণৰ পাৰ্থক্য তালিকাভুক্ত কৰক আৰু প্ৰতিটো এটা পৰীক্ষাৰে সামৰি লওক।',
          title: 'নতুন API লৈ মাইগ্ৰেট কৰক'
        },
        'update-deps': {
          body: "[dependency] ক নতুনতম সুসংগত সংস্কৰণলৈ আপডেট কৰক, পৰীক্ষাসমূহ চলাওক, আৰু কি ভাঙিছিল সেইয়া ঠিক কৰা diff-ৰ সৈতে ৰিপ'ৰ্ট কৰক।",
          title: 'নিৰ্ভৰশীলতাসমূহ আপডেট কৰক'
        },
        'format-pass': {
          body: '[path] ত ফৰ্মেটাৰ চলাওক এটা পৃথক কমিট হিচাপে, যাতে পৰৱৰ্তী প্ৰকৃত পৰিৱৰ্তন পঢ়িব পৰা যায়। diff-টো কেৱল ফৰ্মেটিং বুলি প্ৰমাণ কৰক।',
          title: 'কেৱল ফৰ্মেটাৰ পাছ'
        },
        'tour-codebase': {
          body: 'মোক এই ক’ডবেছৰ পঢ়াৰ টুৰ দিয়া: ইয়াৰ বেছিভাগ ব্যাখ্যা কৰা পাঁচখন ফাইল সঠিক ক্ৰমত, প্ৰতিখনৰ বাবে এটা বাক্য।',
          title: 'ক’ডবেছৰ টুৰ দিয়া'
        },
        'teach-concept': {
          body: 'মোক [ধাৰণা] শিকোৱা, [সম্পৰ্কিত বস্তু]ৰ বিষয়ে মই ইতিমধ্যে যি জানো তাৰ পৰা আৰম্ভ কৰি, এটা সমাধান কৰা উদাহৰণ আৰু এটা ফান্দৰ সৈতে।',
          title: 'মোক ধাৰণাটো শিকোৱা'
        },
        'trace-dataflow': {
          body: '[মান] সিস্টেমত প্ৰৱেশ কৰা ঠাইৰ পৰা সংৰক্ষিত আৰু ৰেণ্ডাৰ হোৱা ঠাইলৈকে ট্ৰেছ কৰা। প্ৰতিটো জাঁপ ফাইল আৰু ফাংচনৰ নামেৰে কোৱা।',
          title: 'ডেটাৰ প্ৰবাহ ট্ৰেছ কৰা'
        },
        'quiz-me': {
          body: 'মোক [বিষয়]ৰ ওপৰত পাঁচটা ক্ৰমে কঠিন হোৱা প্ৰশ্নৰ কুইজ দিয়া, তাৰ পিছত মই ভুল কৰা প্ৰশ্নবোৰ ব্যাখ্যা কৰা।',
          title: 'মোক কুইজ দিয়া'
        },
        'reading-list': {
          body: 'মোক [বিষয়]ৰ ওপৰত এটা চমু পঢ়াৰ তালিকা দিয়া: প্ৰথমে প্ৰাথমিক উৎস, প্ৰতিটোৰ বাবে ই কি উত্তৰ দিয়ে আৰু কি নিদিয়ে।',
          title: 'পঢ়াৰ তালিকা প্ৰস্তুত কৰা'
        },
        'profile-hotpath': {
          body: 'মোক [পথ বা ফাংচন] প্ৰফাইল কৰি সংখ্যাৰে শীৰ্ষ তিনিটা খৰচৰ নাম কোৱা। মাপ পুনৰাবৃত্তি নোহোৱালৈকে একো সলনি নকৰিবা।',
          title: 'হট পাথ প্ৰফাইল কৰা'
        },
        'reduce-tokens': {
          body: '[prompt বা request] ৰ টোকেন খৰচ আধালৈ কমাওক, কিন্তু উত্তৰ সলনি কৰা অংশবোৰ নেহেৰুৱাকৈ। আগৰ আৰু পিছৰ অৱস্থা দেখুৱাওক।',
          title: 'টোকেন খৰচ কমাওক'
        },
        'cache-plan': {
          body: "[call] ৰ বাবে কেশ্ব ডিজাইন কৰক: key, invalidation, stale হোৱাৰ আশংকা আৰু stale read হ'ব নোৱাৰে বুলি প্ৰমাণ কৰা টেষ্ট।",
          title: 'কেশ্ব যোগ কৰক'
        },
        'query-tuning': {
          body: "[query] খৰতকীয়া কৰক আৰু আগৰ-পিছৰ প্লেন দেখুৱাওক। প্লেন সলনি নহ'লে কৈ দিয়ক আৰু বন্ধ কৰক।",
          title: 'কোৱেৰী টিউন কৰক'
        },
        'bundle-size': {
          body: "[bundle] [size] ৰে কিয় ডাঙৰ হ'ল ব্যাখ্যা কৰক আৰু আচৰণ নসলোৱাকৈ আঁতৰাওক। চাইজৰ পাৰ্থক্য প্ৰমাণ কৰক।",
          title: 'বাণ্ডল সৰু কৰক'
        },
        'set-tone': {
          body: 'এতিয়াৰ পৰা [tone, যেনে স্পষ্ট আৰু চমু] ৰে উত্তৰ দিয়ক। কোড আৰু কমিট ইংৰাজীত ৰাখক।',
          title: 'টোন নিৰ্ধাৰণ কৰক'
        },
        'set-format': {
          body: 'প্ৰথমে ফলাফল দি উত্তৰ দিয়ক, তাৰ পিছত সৰ্বাধিক তিনিটা সহায়ক শাৰী। আৰম্ভণিতে কোনো ভূমিকা নাই, শেষত সাৰাংশ নাই।',
          title: 'উত্তৰৰ ফৰ্মেট নিৰ্ধাৰণ কৰক'
        },
        'define-boundaries': {
          body: 'এই প্ৰকল্পৰ বাবে এই নিয়মবোৰ মনত ৰাখক: সদায় [এইটো কৰক], কেতিয়াও [সেইটো নকৰিব]। পুনৰ নুসুধি ইহঁত প্ৰয়োগ কৰক।',
          title: 'কৰিবলগীয়া আৰু নকৰিবলগীয়া নিৰ্ধাৰণ কৰক'
        },
        'remember-context': {
          body: 'ইয়াক স্থায়ী প্ৰসংগ হিচাপে সংৰক্ষণ কৰক: [তথ্য]। ভৱিষ্যতৰ অধিবেশনত নুসুধি ব্যৱহাৰ কৰক।',
          title: 'এই প্ৰসংগ মনত ৰাখক'
        },
        'explain-my-style': {
          body: 'মোৰ শেষৰ বাৰ্তাবোৰ পঢ়ক আৰু মোৰ কৰ্মশৈলী পাঁচটা বিন্দুত বৰ্ণনা কৰক, তাৰ পিছত ইয়াৰ লগত খাপ খাবলৈ আপুনি কি সলনি কৰিব লাগে কওক।',
          title: 'মোৰ শৈলী পঢ়ক'
        },
        'release-checklist': {
          body: '[সংস্কৰণ]ৰ বাবে মুক্তি তালিকা লিখক: কি যাচাই কৰা হয়, কি মুক্তি পায়, কি ঘোষণা কৰা হয়, আৰু ৰলবেক ট্ৰিগাৰ।',
          title: 'মুক্তি তালিকা'
        },
        'migration-plan': {
          body: '[পৰিৱৰ্তন]ৰ বাবে মাইগ্ৰেচন পৰিকল্পনা লিখক: পদক্ষেপৰ ক্ৰম, কি দুবাৰ নিৰাপদে চলিব, আৰু প্ৰতিটো পৰ্যায় কেনেকৈ যাচাই কৰিব।',
          title: 'মাইগ্ৰেচন পৰিকল্পনা'
        },
        'test-plan': {
          body: '[বৈশিষ্ট্য]ৰ বাবে পৰীক্ষা পৰিকল্পনা লিখক: গুৰুত্বপূৰ্ণ কেছবোৰ, প্ৰতিটোৰ বাবে এটা পৰীক্ষা, আৰু আপুনি প্ৰথমে কোনটো লিখিব।',
          title: 'পৰীক্ষা পৰিকল্পনা'
        },
        'risk-register': {
          body: '[plan] ৰ সম্ভাব্যতা, প্ৰভাৱ আৰু প্ৰতিটিৰ বেছিভাগ কম দামৰ আৰমণণীয় সংকেতসহ সম্ভাব্য বিপদসমূহ তালিকাভুক্ত কৰা।',
          title: 'বিপদ পঞ্জী'
        },
        'rollback-plan': {
          body: '[change] ৰ ৰোলবেক পৰিকল্পনা লিখা: ঠিক কোন ধাপসমূহ উলম্ব লাগিব, কোনো তথ্য সংরক্ষণ কৰিব লাগিব, আৰু ৰোলবেক সফল হৈছে বুলি কেনেকৈ প্ৰমাণ কৰিব।',
          title: 'ৰোলবেক পৰিকল্পনা'
        },
        'debug-repro': {
          body: "[bug] ৰ সৰ্বনিম্ন পুনৰুৎপাদন গঢ়ি তাৰ ব্যৰ্থতা দেখুওৱা। পুনৰুৎপাদন নিৰপেক্ষ নহ'বলৈ কোনো সমাধান নকৰিব।",
          title: 'পুনৰুৎপাদন গঢ়া'
        },
        'read-stacktrace': {
          body: 'এই ষ্টেক ট্ৰেইচ পঢ়া, আমালৱ প্ৰথম ফ্ৰেমটোৰ নাম উল্লেখ কৰা, আৰু সেই সময়ত কোডটো কি অৱস্থাত আছিল সেটা কও।',
          title: 'ষ্টেক ট্ৰেইচ পঢ়া'
        },
        'flaky-test': {
          body: '[test] কিয় অস্থিৰ হৈছে নিৣয় কৰা: সময়, ভাগ-বতৰ অৱস্থা নেকি পৰিৱেশ? প্ৰমাণ প্ৰতিবেদন কৰা, তাৰপৰ কাৰণ সমাধান কৰা।',
          title: 'অস্থিৰ পৰীক্ষা নিয়ন্ত্ৰণ কৰা'
        },
        'env-diff': {
          body: '[thing] যেতিয়া কাম কৰে তেতিয়াৰ পৰিৱেশ আৰু যেতিয়া ব্যৰ্থ হয় সেই পৰিৱেশৰ সৈতে তুলনা কৰা: সংস্কৰণ, পথ, এনভি ভেৰিয়েবল, অনুমতি।',
          title: 'পৰিৱেশসমূহ তুলনা কৰা'
        },
        'recover-state': {
          body: 'এই অৱস্থাটো ভাঙি গৈছে: [লক্ষণ]। কি এতিয়াও অক্ষত আছে নিৰ্ণয় কৰক, ইয়াৰ বেকআপ লওক, তাৰ পিছত এটা এটা পৰীক্ষাযোগ্য পদক্ষেপেৰে মেৰামতি কৰক।',
          title: 'ভাঙি যোৱা অৱস্থা পুনৰুদ্ধাৰ কৰক'
        }
      }
    }
  },
  statusStack: {
    agents: 'এজেণ্টসমূহ',
    running: 'চলি আছে',
    stop: 'বন্ধ কৰক',
    dismiss: 'আঁতৰাওক',
    coding: {
      title: 'ৱাৰ্কিং ট্ৰি',
      noBranch: 'শাখা নাই',
      detached: 'বিচ্ছিন্ন',
      clean: 'পৰিষ্কাৰ',
      review: 'পৰ্যালোচনা',
      close: 'বন্ধ কৰক',
      openChanges: 'পৰিৱৰ্তনসমূহ খোলক',
      openFile: 'ফাইল খোলক',
      stage: 'ষ্টেজ কৰক',
      unstage: 'আনষ্টেজ কৰক',
      stageAll: 'সকলো ষ্টেজ কৰক',
      viewAsTree: 'গছ হিচাপে চাওক',
      viewAsList: 'তালিকা হিচাপে চাওক',
      revert: 'পূৰ্বাৱস্থালৈ ঘূৰাই আনক',
      revertAll: 'সকলো পূৰ্বাৱস্থালৈ ঘূৰাই আনক',
      revertConfirm:
        'এই ফাইলৰ পৰিৱৰ্তনসমূহ বাতিল কৰি ইয়াক কমিট কৰা অৱস্থালৈ ঘূৰাই আনিবনে? এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰি.',
      revertAllConfirm:
        'সকলো পৰিৱৰ্তন বাতিল কৰি ফাইলসমূহ কমিট কৰা অৱস্থালৈ ঘূৰাই আনিবনে? এইটো পূৰ্বাৱস্থালৈ ঘূৰাই আনিব নোৱাৰি.',
      staged: 'ষ্টেজ কৰা হৈছে',
      noChanges: 'কোনো পৰিৱৰ্তন নাই',
      notRepo: 'git ৰিপজিটৰি নহয়',
      noDiff: 'দেখুৱাবলৈ কোনো পাৰ্থক্য নাই',
      scopeUncommitted: 'কমিট নকৰা',
      scopeBranch: 'শাখা',
      scopeLastTurn: 'শেষ পাল',
      commit: 'কমিট',
      commitAndPush: 'কমিট আৰু পুশ',
      commitPlaceholder: 'বাৰ্তা (⌘↵ ৰে কমিট কৰক)',
      generateCommitMessage: 'কমিট বাৰ্তা সৃষ্টি কৰক',
      stopGenerating: 'সৃষ্টি কৰা বন্ধ কৰক',
      createPr: 'PR সৃষ্টি কৰক',
      openPr: 'PR খোলক',
      ghMissing: 'PR খুলিবলৈ GitHub CLI (gh) ইনষ্টল কৰি ছাইন ইন কৰক',
      agentShip: 'OpenAmer-ক PR খুলিবলৈ কওক',
      agentShipPrompt:
        'বৰ্তমান পৰিৱৰ্তনসমূহ পৰ্যালোচনা কৰি স্পষ্ট conventional-commit বাৰ্তাৰে কমিট কৰক, শাখা পুশ কৰক, আৰু PR খোলক।',
      newBranch: 'নতুন শাখা',
      worktrees: 'ৱৰ্কট্ৰি',
      changed: count => `${count} পৰিবৰ্তিত`,
      ahead: count => `${count} আগত`,
      behind: count => `${count} পিছত`,
      branchOffFrom: base => `${base} পৰা নতুন শাখা`,
      switchTo: branch => `${branch}লৈ পৰিবৰ্তন কৰা`,
      switchFailed: branch => `${branch}লৈ পৰিবৰ্তন কৰিব নোৱাৰে`
    },
    background: count => `${count} পৃষ্ঠভূমি`,
    subagents: count => `${count} উপ-এজেণ্ট${count === 1 ? '' : 's'}`,
    todos: (done, total) => `কাৰ্য্য ${done}/${total}`,
    exit: code => `বাহিৰ ${code}`
  },
  updates: {
    stages: {
      idle: 'প্ৰস্তুত হৈ আছে…',
      prepare: 'প্ৰস্তুত হৈ আছে…',
      fetch: 'ডাউনলোড কৰি আছে…',
      pull: 'প্ৰায় শেষ…',
      pydeps: 'সমাপ্ত কৰি আছে…',
      update: 'OpenAmer আপডেট কৰি আছে…',
      rebuild: 'ডেস্কটপ এপ পুনৰ নিৰ্মাণ কৰি আছে…',
      restart: 'OpenAmer পুনৰ আৰম্ভ কৰি আছে…',
      done: 'আপডেট সম্পূৰ্ণ',
      manual: 'আপোনাৰ টাৰ্মিনেলৰ পৰা আপডেট কৰক',
      guiSkew: 'ডেস্কটপ এপ আপডেট কৰক',
      error: 'আপডেট স্থগিত'
    },
    checking: 'আপডেট বিচাৰি আছে…',
    checkFailedTitle: 'আপডেট পৰীক্ষা কৰিব পৰা নগ’ল',
    tryAgain: 'পুনৰ চেষ্টা কৰক',
    notAvailableTitle: 'আপডেট উপলব্ধ নহয়',
    unsupportedMessage: 'OpenAmer ৰ এই সংস্কৰণে এপটোৰ ভিতৰৰ পৰা নিজকে আপডেট কৰিব নোৱাৰে.',
    connectionRetry: 'আপোনাৰ সংযোগ পৰীক্ষা কৰি পুনৰ চেষ্টা কৰক.',
    latestBody: 'আপুনি শেহতীয়া সংস্কৰণ চলাই আছে.',
    latestBodyBackend: 'বেকএণ্ডে শেহতীয়া সংস্কৰণ চলাই আছে.',
    allSetTitle: 'আপুনি সাজু',
    availableTitle: 'নতুন আপডেট উপলব্ধ',
    availableBody: 'OpenAmer ৰ এটা নতুন সংস্কৰণ ইনষ্টল কৰিবলৈ সাজু.',
    availableTitleBackend: 'বেকএণ্ড আপডেট উপলব্ধ',
    availableBodyBackend: 'সংযুক্ত OpenAmer বেকএণ্ডৰ এটা নতুন সংস্কৰণ ইনষ্টল কৰিবলৈ সাজু.',
    availableBodyNoChangelog: 'এটা নতুন সংস্কৰণ সাজু. এই ইনষ্টল প্ৰকাৰৰ বাবে ৰিলিজ নোট উপলব্ধ নহয়.',
    updateNow: 'এতিয়া আপডেট কৰক',
    maybeLater: 'পিছত চাম',
    manualTitle: 'আপোনাৰ টাৰ্মিনেলৰ পৰা আপডেট কৰক',
    manualBody:
      'আপুনি OpenAmer কমান্ড লাইনৰ পৰা ইনষ্টল কৰিছে, সেয়া আপডেটবোৰো তাতেই চলিব। এইটো আপোনাৰ টাৰ্মিনেলত পেষ্ট কৰক:',
    manualPickedUp: "পৰৱৰ্তী বাৰ আৰম্ভ কৰোঁতে OpenAmer এ নতুন সংস্কৰণটো ল'ব।",
    guiSkewTitle: 'ডেস্কটপ এপ আপডেট কৰক',
    guiSkewBody:
      'বেকএণ্ড আপডেট হৈছে, কিন্তু এই ডেস্কটপ এপ পেকেজ সলনি হোৱা নাই। মিলোৱাবলৈ OpenAmer ডেস্কটপ এপ (আপোনাৰ AppImage / .deb / .rpm) আপডেট বা পুনৰ ইনষ্টল কৰক।',
    copy: 'কপি কৰক',
    copied: 'কপি হৈছে',
    done: 'সম্পন্ন',
    applyingBody:
      "OpenAmer আপডেটাৰে নিজৰ উইণ্ডোত দায়িত্ব ল'ব আৰু শেষ হ'লে OpenAmer স্বয়ংক্ৰিয়ভাৱে পুনৰ খুলিব। আপডেট চলি থাকোঁতে অনুগ্ৰহ কৰি নিজে OpenAmer পুনৰ নাখুলিব।",
    applyingBodyBackend:
      "ৰিম'ট বেকএণ্ডে আপডেট প্ৰয়োগ কৰি আছে আৰু পুনৰ আৰম্ভ হ'ব। ঘূৰি আহিলে OpenAmer স্বয়ংক্ৰিয়ভাৱে পুনৰ সংযোগ কৰিব।",
    applyingClose: "আপডেট চলি থাকোঁতে এই উইণ্ডো বন্ধ হ'ব, তাৰ পিছত OpenAmer নিজেই পুনৰ খুলিব।",
    errorTitle: "আপডেট সম্পূৰ্ণ নহ'ল",
    errorBody: 'চিন্তা নকৰিব — একো হেৰাই যোৱা নাই। আপুনি এতিয়া পুনৰ চেষ্টা কৰিব পাৰে।',
    notNow: 'এতিয়া নহয়',
    applyStatus: {
      preparing: 'বেকএণ্ড আপডেট কৰি আছে…',
      pulling: 'বেকএণ্ড আপডেট হৈ আছে…',
      restarting: 'আপডেট লোড কৰিবলৈ বেকএণ্ড পুনৰ আৰম্ভ হৈ আছে…',
      notAvailable: 'এই বেকএণ্ডৰ বাবে আপডেট উপলব্ধ নহয়।',
      failed: "বেকএণ্ড আপডেট বিফল হ'ল।",
      noReturn: 'বেকএণ্ড পুনৰ অনলাইন হোৱা নাই। আপডেট সম্পূৰ্ণ নহ’ব পাৰে — বেকএণ্ড হ’ষ্ট পৰীক্ষা কৰক।'
    },
    appErrors: {
      updateLocked:
        'আপডেট বাতিল হ’ল: অন্য এটা OpenAmer উইণ্ডো বা openamer চলি থকা টাৰ্মিনেলে এই ইনস্টল খোলা ৰাখিছে। ইয়াক বন্ধ কৰি পুনৰ চেষ্টা কৰক।',
      updateFailed: 'আপডেট সম্পূৰ্ণ নহ’ল। চিন্তা নকৰিব — একো হেৰাই যোৱা নাই। এতিয়া পুনৰ চেষ্টা কৰিব পাৰে।'
    },
    moreChanges: count => `+ ${count} অধিক পৰিবৰ্তন${count === 1 ? '' : 's'} অন্তৰ্ভুক্ত।`
  },
  install: {
    stageStates: {
      pending: 'প্ৰতীক্ষিত',
      running: 'ইনস্টল হৈছে',
      succeeded: 'সম্পন্ন',
      skipped: 'এৰি দিয়া',
      failed: 'ব্যৰ্থ'
    },
    oneTimeTitle: 'OpenAmer-ত এবাৰীয়া ইনস্টল প্ৰয়োজন',
    installCommand: 'ইনস্টল ক’মাণ্ড',
    copyCommand: 'ক’মাণ্ড কপি কৰক',
    viewDocs: 'ইনস্টল ডকুমেন্ট চাওক',
    installTo: 'ইয়াত ইনস্টল হ’ব',
    retryAfterRun: 'মই ইয়াক চলাইছোঁ -- পুনৰ চেষ্টা কৰক',
    setupChoiceTitle: 'OpenAmer Desktop ছেট আপ কৰক',
    setupChoiceDesc:
      'এই এপ্পটো আপুনি ইতিমধ্যে চলোৱা OpenAmer গেটৱেলৈ সংযোগ কৰক, বা এই কম্পিউটাৰত স্থানীয়ভাৱে OpenAmer ইনস্টল কৰক।',
    connectExistingTitle: 'বৰ্তমান থকা OpenAmer-লৈ সংযোগ কৰক',
    connectExistingShort: 'বৰ্তমানটো সংযোগ কৰক',
    connectExistingDesc:
      'ছেছন টোকেন বা ব্ৰাউজাৰ ছাইন-ইনৰ সৈতে ৰিম’ট বেকএণ্ড ব্যৱহাৰ কৰক। কোনো স্থানীয় ইনস্টল আৰম্ভ নহ’ব।',
    installLocalTitle: 'OpenAmer স্থানীয়ভাৱে ইনস্টল কৰক',
    incompleteTokenTest: 'এই গেটৱে পৰীক্ষা কৰাৰ আগতে এটা ছেছন টোকেন দিয়ক।',
    testConnection: 'সংযোগ পৰীক্ষা কৰক',
    applyRemote: 'প্ৰয়োগ কৰি পুনৰ সংযোগ কৰক',
    backToSetup: 'পিছলৈ',
    failedTitle: 'ইনস্টলেশন ব্যৰ্থ হ’ল',
    settingUpTitle: 'OpenAmer Agent ছেট আপ কৰা হৈছে',
    finishingTitle: 'শেষ কৰি আছে',
    failedDesc:
      'ইনস্টলৰ এটা পদক্ষেপ ব্যৰ্থ হ’ল। Windowsত, যদি আন এটা OpenAmer CLI বা ডেস্কটপ ইনষ্টেন্স চলি থাকে তেন্তে এনে হ’ব পাৰে। চলি থকা যিকোনো OpenAmer ইনষ্টেন্স বন্ধ কৰক, তাৰপিছত পুনৰ চেষ্টা কৰক। তলৰ বিৱৰণ বা সম্পূৰ্ণ ট্ৰান্সক্ৰিপ্টৰ বাবে ডেস্কটপ লগ চাওক।',
    activeDesc:
      'এইটো এটা এবাৰীয়া ছেটআপ। OpenAmer ইনষ্টলাৰে নিৰ্ভৰতাসমূহ ডাউনলোড কৰি আপোনাৰ মেচিন কনফিগাৰ কৰি আছে। পৰৱৰ্তী লঞ্চসমূহে এই পদক্ষেপ এৰি যাব।',
    fetchingManifest: 'ইনষ্টলাৰ মেনিফেষ্ট আনিছে...',
    error: 'ত্ৰুটি',
    hideOutput: 'ইনষ্টলাৰ আউটপুট লুকুৱাওক',
    showOutput: 'ইনষ্টলাৰ আউটপুট দেখুৱাওক',
    noOutput: 'এতিয়ালৈকে কোনো আউটপুট নাই।',
    cancelling: 'বাতিল কৰা হৈছে...',
    cancelInstall: 'ইনষ্টল বাতিল কৰক',
    transcriptSaved: 'সম্পূৰ্ণ ট্ৰান্সক্ৰিপ্ট সংৰক্ষিত:',
    copiedOutput: 'কপি হ’ল!',
    copyOutput: 'আউটপুট কপি কৰক',
    reloadRetry: 'পুনৰ লোড কৰি পুনৰ চেষ্টা কৰক',
    installLocalDesc: 'OpenAmer ডাউনলোড কৰক, ইয়াৰ Python পৰিৱেশ সৃষ্টি কৰক, আৰু এই কম্পিউটাৰত বেকএণ্ড চলাওক।',
    localStartUnavailable: "স্থানীয় ইনষ্টলেশ্যন আৰম্ভ হ'ব নোৱাৰিলে। OpenAmer Desktop পুনৰ আৰম্ভ কৰি পুনৰ চেষ্টা কৰক।",
    remoteSetupTitle: 'বৰ্তমান থকা OpenAmer লৈ সংযোগ কৰক',
    remoteSetupDesc:
      'আপোনাৰ গেটৱে URL দিয়ক। OpenAmer Desktop এ টোকেন বা ব্ৰাউজাৰ ছাইন-ইনৰ প্ৰয়োজন আছে নেকি চিনাক্ত কৰিব।',
    remoteUrlTitle: 'গেটৱে URL',
    remoteUrlDesc: "OpenAmer গেটৱেৰ বেছ URL ব্যৱহাৰ কৰক, দূৰৱৰ্তী হ'লে https:// অন্তৰ্ভুক্ত কৰক।",
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'গেটৱে প্ৰমাণীকৰণ চিনাক্ত কৰি আছে...',
    probeError: 'সেই OpenAmer গেটৱেত সংযোগ কৰিব নোৱাৰিলে।',
    identityProvider: 'আপোনাৰ পৰিচয় প্ৰদানকাৰী',
    authTitle: 'প্ৰমাণীকৰণ',
    authSignedIn: "ব্ৰাউজাৰ ছাইন-ইন সম্পন্ন হ'ল।",
    connected: 'সংযুক্ত',
    signIn: 'ছাইন ইন',
    enterUrlFirst: 'প্ৰথমে গেটৱে URL দিয়ক।',
    signInIncomplete: "প্ৰমাণীকৰণ সম্পন্ন হোৱাৰ আগতে ছাইন-ইন উইণ্ডো বন্ধ হ'ল।",
    tokenTitle: 'ছেছন টোকেন',
    tokenDesc: 'দূৰৱৰ্তী গেটৱেৰ .env ফাইলৰ পৰা ছেছন টোকেন পেষ্ট কৰক।',
    pasteSessionToken: 'ছেছন টোকেন পেষ্ট কৰক',
    incompleteSignInTest: 'এই OAuth-সুৰক্ষিত গেটৱে পৰীক্ষা কৰাৰ আগতে ছাইন ইন কৰক।',
    unsupportedDesc: platform =>
      `স্বয়ংক্রিয় প্ৰথম-লঞ্চ ইনষ্টল ${platform}ত এখন উপলব্ধ নহয়। টাৰ্মিনেল খুলি আৰু তলৰ কমান্ডটো চালু কৰা, পাছত এই অ্যাপটো পুনৰায় লঞ্চ কৰা। পাছতৰ লঞ্চবোৰ এই ধাপটো এড়ি যাব।`,
    authNeedsOauth: provider => `এই গেটওয়েটা পৰীক্ষা কৰাৰ আগতে ${provider}লৈ সাইন-ইন কৰা।`,
    signInWith: provider => `${provider}লৈ সাইন-ইন কৰা`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''}লৈ সংযুক্ত।`,
    progress: (completed, total) => `${completed} ${total} ধাপ পূৰ্ণ`,
    currentStage: stage => ` -- এতিয়া: ${stage}`,
    lines: count => `${count} লাইন${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'আপোনাক OpenAmer Agent ৰ সৈতে ছেটআপ কৰোঁ',
    headerDesc: 'চ্যাট আৰম্ভ কৰিবলৈ এজন মডেল প্ৰদানকাৰী সংযোগ কৰক। বেছিভাগ বিকল্প এক ক্লিকত হয়।',
    preparingInstall: 'OpenAmer ৰ ইনস্টল সম্পূৰ্ণ হৈ আছে। প্ৰথমবাৰ চলোৱাত সাধাৰণতে এক মিনিটতকৈ কম সময় লাগে।',
    starting: 'OpenAmer আৰম্ভ কৰি আছে…',
    lookingUpProviders: 'প্ৰদানকাৰী সন্ধান কৰি আছে...',
    collapse: 'সংকুচিত কৰক',
    otherProviders: 'অন্য প্ৰদানকাৰী',
    haveApiKey: 'মোৰ এটা API key আছে',
    chooseLater: 'মই পিছত এজন প্ৰদানকাৰী বাছনি কৰিম',
    recommended: 'পৰামৰ্শিত',
    connected: 'সংযুক্ত',
    featuredPitch: 'এটা গ্ৰাহকত্ব, 300+ আগশাৰীৰ মডেল — OpenAmer চলোৱাৰ পৰামৰ্শিত উপায়',
    fireworksPitch: 'প্ৰত্যক্ষ মডেল API — Fireworks-হোষ্ট কৰা আগশাৰীৰ মডেল',
    openRouterPitch: 'এটা key, শতাধিক মডেল — এটা নিৰ্ভৰযোগ্য ডিফল্ট',
    apiKeyOptions: {
      fireworks: {
        short: 'প্ৰত্যক্ষ মডেল API',
        description: 'Fireworks AI-য়ে হোষ্ট কৰা মডেললৈ প্ৰত্যক্ষ প্ৰৱেশাধিকাৰ।'
      },
      openrouter: {
        short: 'এটা key, বহু মডেল',
        description: 'এটা key ৰ আঁৰত শতাধিক মডেল হোষ্ট কৰে। নতুন ইনস্টলৰ বাবে ভাল ডিফল্ট।'
      },
      openai: {
        short: 'GPT-শ্ৰেণীৰ মডেল',
        description: 'OpenAI মডেললৈ প্ৰত্যক্ষ প্ৰৱেশাধিকাৰ।'
      },
      gemini: {
        short: 'Gemini মডেলসমূহ',
        description: 'Google Gemini মডেলসমূহলৈ প্ৰত্যক্ষ প্ৰৱেশ।'
      },
      xai: {
        short: 'Grok মডেলসমূহ',
        description: 'xAI Grok মডেলসমূহলৈ প্ৰত্যক্ষ প্ৰৱেশ।'
      },
      local: {
        short: 'স্ব-হোষ্টেড',
        description:
          'OpenAmer-ক স্থানীয় বা স্ব-হোষ্টেড OpenAI-সামঞ্জস্যপূৰ্ণ এণ্ডপইণ্টলৈ নিৰ্দেশ কৰক (vLLM, llama.cpp, Ollama, আদি)।'
      }
    },
    backToSignIn: 'ছাইন ইনলৈ ঘূৰি যাওক',
    getKey: 'এটা কী লওক',
    replaceCurrent: 'বৰ্তমানৰ মান প্ৰতিস্থাপন কৰক',
    pasteApiKey: 'API কী পেষ্ট কৰক',
    localApiKeyPlaceholder: 'API কী (ঐচ্ছিক — কেৱল যদি আপোনাৰ এণ্ডপইণ্টে এটাৰ প্ৰয়োজন হয়)',
    couldNotSave: 'প্ৰমাণপত্ৰ সংৰক্ষণ কৰিব নোৱাৰি।',
    connecting: 'সংযোগ কৰি আছে',
    update: 'আপডেট',
    flowSubtitles: {
      pkce: 'ছাইন ইন কৰিবলৈ আপোনাৰ ব্ৰাউজাৰ খোলে, তাৰ পিছত ইয়াতে আগবাঢ়ে',
      device_code: 'আপোনাৰ ব্ৰাউজাৰত এটা সত্যাপন পৃষ্ঠা খোলে — OpenAmer স্বয়ংক্ৰিয়ভাৱে সংযোগ কৰে',
      external: 'আপোনাৰ টাৰ্মিনেলত এবাৰ ছাইন ইন কৰক, তাৰ পিছত চেটলৈ ঘূৰি আহক'
    },
    signInFailed: 'ছাইন ইন বিফল হৈছে। আকৌ চেষ্টা কৰক।',
    pickDifferentProvider: 'আন এটা প্ৰদানকৰ্তা বাছনি কৰক',
    authorizeThere: 'তাত OpenAmer-ক অনুমোদন দিয়ক।',
    copyAuthCode: "অনুমোদন ক'ড কপি কৰি তলত পেষ্ট কৰক।",
    pasteAuthCode: "অনুমোদন ক'ড পেষ্ট কৰক",
    reopenAuthPage: 'অনুমোদন পৃষ্ঠা পুনৰ খোলক',
    reopenSignInPage: 'ছাইন-ইন পৃষ্ঠা পুনৰ খোলক',
    waitingAuthorize: 'আপুনি অনুমোদন কৰাৰ বাবে অপেক্ষা কৰি আছে...',
    signedIn: 'মই ছাইন-ইন কৰিছোঁ',
    reopenVerification: 'যাচাই পৃষ্ঠা পুনৰ খোলক',
    copy: 'কপি',
    defaultModel: 'ডিফল্ট মডেল',
    freeTier: 'বিনামূলীয়া স্তৰ',
    pro: 'প্রো',
    free: 'বিনামূলীয়া',
    change: 'সলনি কৰক',
    startChatting: 'আৰম্ভ কৰক',
    startingSignIn: provider => `${provider}ৰ বাবে সাইন-ইন আৰম্ভ কৰিছে...`,
    verifyingCode: provider => `${provider} সৈতে আপোনাৰ কোড যাচাই কৰিছে...`,
    connectedProvider: provider => `${provider} সংযুক্ত`,
    connectedPicking: provider => `${provider} সংযুক্ত। ডিফল্ট মডেল বাছনি কৰিছে...`,
    signInWith: provider => `${provider} দিয়ে সাইন ইন কৰক`,
    openedBrowser: provider => `আমি ${provider} আপোনাৰ ব্রাউজাৰত খুলি দিয়েছো।`,
    autoBrowser: provider =>
      `আমি ${provider} আপোনাৰ ব্রাউজাৰত খুলি দিয়েছো। সেখানে OpenAmer কে অনুমতি দিয়া আৰু আপুনি স্বয়ংক্রিয়ভাৱে সংযুক্ত হ'ব — কপি বা পেষ্ট কৰিব লাগিব নাই।`,
    externalPending: provider =>
      `${provider} ইয়াৰ নিজৰ CLI দিয়ে সাইন ইন কৰে। এই কমান্ডটো টাৰ্মিনেলত চালাও, পাছত ফিৰি আহা আৰু "মই সাইন ইন কৰিছো" বাছনি কৰক:`,
    deviceCodeOpened: provider => `আমি ${provider} আপোনাৰ ব্রাউজাৰত খুলি দিয়েছো। এই কোডটো সেখানে লিখক:`,
    price: (input, output) => `${input} ইন / ${output} আউট প্ৰতি Mtok`,
    docs: provider => `${provider} ডকচুমেন্ট`
  },
  modelPicker: {
    title: 'মডেল সলনি কৰক',
    current: 'বৰ্তমান:',
    unknown: '(অজ্ঞাত)',
    search: 'প্ৰদানকাৰী আৰু মডেল ফিল্টাৰ কৰক...',
    noModels: "কোনো মডেল পোৱা নগ'ল।",
    addProvider: 'প্ৰদানকাৰী যোগ কৰক',
    loadFailed: "মডেলসমূহ লোড কৰিব পৰা নগ'ল",
    noAuthenticatedProviders: 'প্ৰমাণিত প্ৰদানকাৰী নাই।',
    pro: "প্ৰ'",
    proNeedsSubscription: "প্ৰ' মডেলসমূহৰ বাবে OpenAmer ৰ পেইড ছাবস্ক্ৰিপশন প্ৰয়োজন।",
    free: 'বিনামূলীয়া',
    freeTier: 'বিনামূলীয়া স্তৰ',
    priceTitle: 'প্ৰতি মিলিয়ন টোকেনত ইনপুট / আউটপুটৰ মূল্য',
    wasPrice: 'আছিল'
  },
  modelVisibility: {
    title: 'মডেলসমূহ',
    search: 'মডেল সন্ধান কৰক',
    noAuthenticatedProviders: 'প্ৰমাণিত প্ৰদানকাৰী নাই।',
    addProvider: 'প্ৰদানকাৰী যোগ কৰক…'
  },
  shell: {
    windowControls: "উইণ্ড' নিয়ন্ত্ৰণ",
    paneControls: 'পেন নিয়ন্ত্ৰণ',
    appControls: 'এপ নিয়ন্ত্ৰণ',
    modelMenu: {
      search: 'মডেল সন্ধান কৰক',
      noModels: "কোনো মডেল পোৱা নগ'ল",
      editModels: 'মডেল সম্পাদনা কৰক…',
      refreshModels: 'মডেলসমূহ সতেজ কৰক',
      fast: 'দ্ৰুত'
    },
    modelOptions: {
      noOptions: 'এই মডেলৰ বাবে কোনো বিকল্প নাই',
      options: 'বিকল্পসমূহ',
      thinking: 'চিন্তা',
      fast: 'দ্ৰুত',
      effort: 'প্ৰচেষ্টা',
      minimal: 'নূন্যতম',
      low: 'নিম্ন',
      medium: 'মধ্যম',
      high: 'উচ্চ',
      xhigh: 'অতি উচ্চ',
      max: 'সৰ্বোচ্চ',
      ultra: 'আল্ট্ৰা',
      updateFailed: 'মডেল বিকল্প আপডেট বিফল',
      fastFailed: 'দ্ৰুত মোড আপডেট বিফল'
    },
    gatewayMenu: {
      gateway: 'গেটৱে',
      connected: 'সংযুক্ত',
      connecting: 'সংযোগ কৰি আছে',
      offline: 'অফলাইন',
      inferenceReady: 'ইনফাৰেন্স সাজু',
      inferenceNotReady: 'ইনফাৰেন্স সাজু নহয়',
      checkingInference: 'ইনফাৰেন্স পৰীক্ষা কৰি আছে',
      disconnected: 'সংযোগ বিচ্ছিন্ন',
      openSystem: 'ছিস্টেম পেনেল খোলক',
      recentActivity: 'শেহতীয়া কাৰ্যকলাপ',
      viewAllLogs: 'সকলো লগ চাওক →',
      messagingPlatforms: 'মেছেজিং প্লেটফৰ্মসমূহ',
      connection: label => `সংযোগ: ${label}`
    },
    approvalMode: {
      title: "অনুমোদন ম'ড",
      manual: 'মেনুৱেল',
      manualDescription: 'অনুমোদন প্ৰয়োজন হোৱা কাৰ্যৰ আগতে সোধক',
      smart: 'স্মাৰ্ট',
      smartDescription: 'কাৰ্য স্বয়ংক্ৰিয়ভাৱে মূল্যায়ন কৰি প্ৰয়োজনত সোধক',
      off: 'বন্ধ',
      offDescription: 'অনুমোদন প্ৰম্পট নোহোৱাকৈ চলাওক',
      ariaLabel: mode => `অনুমতি মোড: ${mode}`
    },
    statusbar: {
      unknown: 'অজ্ঞাত',
      restart: 'পুনৰাৰম্ভ',
      update: 'আপডেট',
      updateInProgress: 'আপডেট চলি আছে',
      closeCommandCenter: 'কমাণ্ড চেণ্টাৰ বন্ধ কৰক',
      openCommandCenter: 'কমাণ্ড চেণ্টাৰ খোলক',
      showTerminal: 'টাৰ্মিনেল দেখুৱাওক',
      hideTerminal: 'টাৰ্মিনেল লুকুৱাওক',
      gateway: 'গেটৱে',
      gatewayReady: 'সাজু',
      gatewayNeedsSetup: 'ছেটআপৰ প্ৰয়োজন',
      gatewayChecking: 'পৰীক্ষা কৰি আছে',
      gatewayConnecting: 'সংযোগ কৰি আছে',
      gatewayOffline: 'অফলাইন',
      gatewayRestarting: 'পুনৰ আৰম্ভ কৰি আছে…',
      gatewayTitle: 'OpenAmer ইনফাৰেন্স গেটৱে স্থিতি',
      agents: 'এজেন্ট',
      closeAgents: 'এজেন্ট বন্ধ কৰক',
      openAgents: 'এজেন্ট খোলক',
      cron: 'ক্ৰন',
      openCron: 'ক্ৰন কৰ্ম খোলক',
      webhooks: 'ৱেবহুক',
      openWebhooks: 'ৱেবহুক খোলক',
      starmap: 'মেমৰি গ্ৰাফ',
      openStarmap: 'মেমৰি গ্ৰাফ খোলক',
      turnRunning: 'চলি আছে',
      currentTurnElapsed: 'বৰ্তমান টাৰ্ণৰ ব্যয়িত সময়',
      contextUsage: 'প্ৰসংগ ব্যৱহাৰ',
      contextUsagePanel: {
        categories: {
          conversation: 'কথোপকথন',
          mcp: 'এমসিপি',
          memory: 'স্মৃতি',
          rules: 'নিয়ম',
          skills: 'দক্ষতা',
          subagent_definitions: 'উপ-এজেণ্ট সংজ্ঞা',
          system_prompt: 'চিস্টেম প্ৰম্পট',
          tool_definitions: 'সঁজুলি সংজ্ঞা'
        },
        empty: 'এতিয়ালৈকে কোনো প্ৰসংগ তথ্য নাই',
        loading: 'বিভাজন লোড হৈ আছে…',
        title: 'প্ৰসংগ ব্যৱহাৰ',
        percentFull: percent => `${percent}% পূৰ্ণ`,
        tokenSummary: (used, max) => `${used} / ${max} টোকেন`
      },
      openContextUsage: 'প্ৰসংগ ব্যৱহাৰৰ বিভাজন খোলক',
      session: 'ছেছন',
      runtimeSessionElapsed: 'ৰানটাইম ছেছনৰ সময় অতিবাহিত',
      yoloOn:
        'YOLO সক্ৰিয় — বিপজ্জনক কমান্ড স্বয়ংক্ৰিয় অনুমোদন কৰি আছে। বন্ধ কৰিবলৈ ক্লিক কৰক। Shift+click এ ইয়াক গোলকীয়ভাৱে টগল কৰে।',
      yoloOff:
        'YOLO নিষ্ক্ৰিয় — বিপজ্জনক কমান্ড স্বয়ংক্ৰিয় অনুমোদন কৰিবলৈ ক্লিক কৰক। Shift+click এ ইয়াক গোলকীয়ভাৱে টগল কৰে।',
      modelNone: 'কোনো নাই',
      noModel: 'কোনো মডেল নাই',
      switchModel: 'মডেল সলনি কৰক',
      openModelPicker: 'মডেল পিকৰ খোলক',
      modelPinned: 'আপুনি পিন কৰা; নতুন চেটে ছেটিংছৰ ডিফল্টৰ পৰিৱৰ্তে ইয়াক ব্যৱহাৰ কৰে',
      commitsBehind: (count, branch) => `${count} কমিট${count === 1 ? '' : 's'} ${branch} পিছত`,
      desktopVersion: version => `OpenAmer ডেস্কটপ v${version}`,
      backendVersion: version => `ব্যাকএন্ড v${version}`,
      clientLabel: version => `ক্লায়েন্ট v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ৰিমোট: ${host}`,
      connectionCloud: host => `ক্লাউড: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud ৰ সৈতে ${host}ত সংযুক্ত · পৰিচালন কৰিবলৈ ক্লিক কৰক`,
      connectionSshTooltip: host => `SSH ৰ মাধ্যমে ${host}ত সংযুক্ত · পৰিচালন কৰিবলৈ ক্লিক কৰক`,
      connectionRemoteTooltip: host => `ৰিমোট ব্যাকএন্ড ${host} ৰ সৈতে সংযুক্ত · পৰিচালন কৰিবলৈ ক্লিক কৰক`,
      backendLabel: version => `ব্যাকএন্ড v${version}`,
      commit: sha => `কমিট ${sha}`,
      branch: branch => `শাখা ${branch}`,
      subagents: count => `${count} উপ-এজেন্ট${count === 1 ? '' : 's'}`,
      failed: count => `${count} ব্যৰ্থ`,
      running: count => `${count} চলছে`,
      modelTitle: (provider, model) => `মডেল · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'সোঁ সাইডবাৰ',
    panelsAria: 'সোঁ সাইডবাৰ পেনেলসমূহ',
    files: 'ফাইল চিস্টেম',
    terminal: 'টাৰ্মিনেল',
    noFolderSelected: 'কোনো ফোল্ডাৰ বাছনি কৰা নাই',
    changeCwdTitle: 'ৱৰ্কিং ডাইৰেক্টৰী সলনি কৰক',
    remotePickerTitle: "ৰিম'ট ফোল্ডাৰ বাছনি কৰক",
    remotePickerDescription: 'সংযুক্ত বেকএণ্ডত ফোল্ডাৰসমূহ চাওক।',
    remotePickerSelect: 'ফোল্ডাৰ বাছনি কৰক',
    openFolder: 'ফোল্ডাৰ খোলক',
    refreshTree: 'ট্ৰী ৰিফ্ৰেছ কৰক',
    collapseAll: 'সকলো ফোল্ডাৰ সংকুচিত কৰক',
    previewUnavailable: 'পূৰ্বদৰ্শন উপলব্ধ নহয়',
    noProjectTitle: 'কোনো প্ৰকল্প নাই',
    noProjectBody: 'ইয়াৰ ফাইলসমূহ চাবলৈ আৰু পৰিৱৰ্তনসমূহ পৰ্যালোচনা কৰিবলৈ এটা প্ৰকল্প খোলক।',
    noProjectOpen: 'কোনো প্ৰকল্প খোলা নাই',
    noDiffs: 'কোনো ডিফ নাই',
    unreadableTitle: 'অপঠনীয়',
    emptyTitle: 'খালী',
    emptyBody: 'এই ফোল্ডাৰটো খালী।',
    treeErrorTitle: 'ট্ৰি ত্ৰুটি',
    treeErrorBody: 'এই ফোল্ডাৰটো ৰেণ্ডাৰ কৰোঁতে ফাইল ট্ৰিয়ে এটা ত্ৰুটি পাইছে।',
    tryAgain: 'পুনৰ চেষ্টা কৰক',
    loadingTree: 'ফাইল ট্ৰি লোড হৈ আছে',
    loadingFiles: 'ফাইলসমূহ লোড হৈ আছে',
    terminalHide: 'টাৰ্মিনেল লুকুৱাওক',
    terminalsAria: 'টাৰ্মিনেলসমূহ',
    terminalNew: 'নতুন টাৰ্মিনেল',
    terminalCloseOthers: 'বাকীবোৰ বন্ধ কৰক',
    terminalCloseAll: 'সকলো বন্ধ কৰক',
    addToChat: 'চেটত যোগ কৰক',
    folderTip: cwd => `${cwd} — ফোল্ডাৰ পৰিবৰ্তন কৰিবলৈ ক্লিক কৰক`,
    couldNotPreview: path => `${path} প্ৰিভিউ কৰিব নোৱাৰে`,
    unreadableBody: error => `ইয়াত ফোল্ডাৰটো পঢ়িব নোৱাৰে (${error})।`
  },
  preview: {
    tab: 'পূৰ্বদৰ্শন',
    closeOthers: 'বাকীবোৰ বন্ধ কৰক',
    closeToRight: 'সোঁফালৰবোৰ বন্ধ কৰক',
    closeAll: 'সকলো বন্ধ কৰক',
    closePane: 'পূৰ্বদৰ্শন পেন বন্ধ কৰক',
    loading: 'পূৰ্বদৰ্শন লোড হৈ আছে',
    unavailable: 'পূৰ্বদৰ্শন উপলব্ধ নহয়',
    opening: 'খোলা হৈ আছে...',
    hide: 'লুকুৱাওক',
    openPreview: 'পূৰ্বদৰ্শন খোলক',
    openInBrowser: 'ব্ৰাউজাৰত খোলক',
    linkHint: 'পূৰ্বদৰ্শন পেনেলৰ বাবে ⌘/Ctrl ক্লিক কৰক',
    sourceLineTitle: "বাছনি কৰিবলৈ ক্লিক কৰক · বিস্তাৰ কৰিবলৈ shift-ক্লিক কৰক · কম্প'জাৰলৈ টানক",
    source: 'উৎস',
    renderedPreview: 'পূৰ্বদৰ্শন',
    diff: 'পাৰ্থক্য',
    unknownSize: 'অজ্ঞাত আকাৰ',
    binaryTitle: 'এইটো বাইনেৰি ফাইল যেন লাগিছে',
    largeTitle: 'এই ফাইলটো ডাঙৰ',
    previewAnyway: 'তথাপিও পূৰ্বদৰ্শন কৰক',
    truncated: 'প্ৰথম 512 KB দেখুওৱা হৈছে।',
    noInlineTitle: 'ইনলাইন পূৰ্বদৰ্শন নাই',
    edit: 'সম্পাদনা',
    editing: 'সম্পাদনা কৰি আছে',
    unsavedChanges: 'অসংৰক্ষিত পৰিৱৰ্তন',
    diskChangedTitle: 'ডিস্কত ফাইল সলনি হৈছে',
    diskChangedBody:
      'আপুনি এই ফাইলটো খোলাৰ পিছত ই সলনি হৈছে। আপোনাৰ সংস্কৰণেৰে ইয়াক অভাৰৰাইট কৰিবনে, নে আপোনাৰ সম্পাদনা বাতিল কৰি পুনৰ লোড কৰিব?',
    overwrite: 'ওভাৰৰাইট কৰক',
    discardReload: "বাতিল কৰি পুনৰ ল'ড কৰক",
    console: {
      deselect: 'এণ্ট্ৰিৰ বাছনি আঁতৰাওক',
      select: 'এণ্ট্ৰি বাছনি কৰক',
      copyFailed: "কনচ'ল আউটপুট কপি কৰিব নোৱাৰিলোঁ",
      copyEntry: 'এই এণ্ট্ৰি কপি কৰক',
      sendEntry: 'এই এণ্ট্ৰি চেটলৈ পঠিয়াওক',
      resize: "পূৰ্বদৰ্শন কনচ'লৰ আকাৰ সলনি কৰক",
      title: "পূৰ্বদৰ্শন কনচ'ল",
      sendToChat: 'চেটলৈ পঠিয়াওক',
      copySelected: 'বাছনি কৰা অংশ ক্লিপবৰ্ডলৈ কপি কৰক',
      copyAll: 'সকলো ক্লিপবৰ্ডলৈ কপি কৰক',
      copy: 'কপি কৰক',
      clear: 'পৰিষ্কাৰ কৰক',
      empty: "এতিয়ালৈকে কোনো কনচ'ল বাৰ্তা নাই।",
      promptHeader: "পূৰ্বদৰ্শন কনচ'ল:",
      sentTitle: "চেটলৈ পঠিওৱা হ'ল",
      messages: count => `${count} কনচোল সন্দেশ`,
      selected: count => `${count} বাছি লোৱা`,
      sentMessage: count => `${count} লগ প্ৰৱেশ ${count === 1 ? 'y' : 'ies'} কম্পোজাৰত যোগ কৰা হৈছে`
    },
    web: {
      appFailedToBoot: "পূৰ্বদৰ্শন এপ্লিকেচন বুট কৰাত ব্যৰ্থ হ'ল",
      serverNotFound: "চাৰ্ভাৰ পোৱা নগ'ল",
      failedToLoad: "পূৰ্বদৰ্শন ল'ড কৰাত ব্যৰ্থ হ'ল",
      tryAgain: 'পুনৰ চেষ্টা কৰক',
      restarting: 'OpenAmer পুনৰ আৰম্ভ হৈ আছে...',
      askRestart: 'OpenAmer-ক চাৰ্ভাৰ পুনৰ আৰম্ভ কৰিবলৈ কওক',
      restartingTitle: 'প্ৰিভিউ চাৰ্ভাৰ পুনৰ আৰম্ভ কৰি আছে',
      restartingMessage: 'OpenAmer পটভূমিত কাম কৰি আছে। অগ্ৰগতি চাবলৈ প্ৰিভিউ কনচল চাওক।',
      restartFailed: "চাৰ্ভাৰ পুনৰ আৰম্ভ কৰাত ব্যৰ্থ হ'ল",
      hideConsole: 'প্ৰিভিউ কনচল লুকুৱাওক',
      showConsole: 'প্ৰিভিউ কনচল দেখুৱাওক',
      hideDevTools: 'প্ৰিভিউ DevTools লুকুৱাওক',
      openDevTools: 'প্ৰিভিউ DevTools খোলক',
      unknownError: 'অজ্ঞাত ত্ৰুটি',
      restartedTitle: "প্ৰিভিউ চাৰ্ভাৰ পুনৰ আৰম্ভ হ'ল",
      reloadingNow: 'এতিয়া প্ৰিভিউ পুনৰ লোড কৰি আছে।',
      restartFailedTitle: "প্ৰিভিউ পুনৰ আৰম্ভ কৰাত ব্যৰ্থ হ'ল",
      restartFailedMessage: 'OpenAmer-এ চাৰ্ভাৰ পুনৰ আৰম্ভ কৰিব পৰা নাই।',
      stillWorking:
        'OpenAmer এতিয়াও কাম কৰি আছে, কিন্তু পুনৰ আৰম্ভৰ ফলাফল এতিয়াও নাহিল। চাৰ্ভাৰ কমান্ডটো সম্মুখভাগত চলি থাকিব পাৰে।',
      workspaceReloading: 'ৱৰ্কস্পেচ সলনি হৈছে, প্ৰিভিউ পুনৰ লোড কৰি আছে',
      moduleMimeDescription:
        'মডিউল স্ক্ৰিপ্টবোৰ ভুল MIME প্ৰকাৰেৰে পৰিবেশন কৰা হৈছে। ইয়াৰ অৰ্থ সাধাৰণতে এই যে এটা ষ্টেটিক ফাইল চাৰ্ভাৰে প্ৰকল্পৰ ডেভ চাৰ্ভাৰৰ সলনি Vite/React এপ্লিকেচন পৰিবেশন কৰি আছে।',
      unreachableDescription: "প্ৰিভিউ পৃষ্ঠাত প্ৰৱেশ কৰিব পৰা নগ'ল।",
      fallbackTitle: 'প্ৰিভিউ',
      lookingRestart: taskId => `OpenAmer প্ৰিভিউ সাৰ্ভাৰ খুঁজি আছে ৰি-স্টাৰ্ট কৰিবলৈ (${taskId})`,
      startRestartFailed: message => `সাৰ্ভাৰ ৰি-স্টাৰ্ট আৰম্ভ কৰিব নোৱাৰিল: ${message}`,
      finishedRestarting: message =>
        `OpenAmer প্ৰিভিউ সাৰ্ভাৰ ৰি-স্টাৰ্ট সম্পন্ন কৰিছে${message ? `: ${message}` : ''}`,
      failedRestarting: message => `সাৰ্ভাৰ ৰি-স্টাৰ্ট ব্যৰ্থ: ${message}`,
      fileChanged: url => `ফাইল পৰিবৰ্তিত, প্ৰিভিউ পুনৰ্লোড কৰি আছে: ${url}`,
      filesChanged: (count, url) => `${count} ফাইল পৰিবৰ্তন, প্ৰিভিউ পুনৰ্লোড কৰি আছে: ${url}`,
      watchFailed: message => `প্ৰিভিউ ফাইল নিগৰাণী কৰিব নোৱাৰিল: ${message}`,
      loadFailedConsole: (code, message) => `লোড ব্যৰ্থ${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `খোল ${url}`
    },
    closeTab: label => `${label} বন্ধ কৰক`,
    binaryBody: label => `${label} প্ৰিভিউ কৰিলে অপঠনীয় লেখা দেখা দিব পাৰে।`,
    largeBody: (label, size) => `${label} ${size}। OpenAmer কেবল প্ৰথম 512 KB দেখাব।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} এখনো পৰিপ্ৰেক্ষ্য হিচাপে সংযুক্ত কৰিব পাৰিব।`,
    saveFailed: message => `সংৰক্ষণ কৰিব নোৱাৰিল: ${message}`
  },
  zones: {
    showHeader: 'হেডাৰ দেখুৱাওক',
    hideHeader: 'হেডাৰ লুকাওক',
    minimize: 'মিনিমাইজ কৰক',
    restore: 'পুনৰুদ্ধাৰ কৰক',
    closeRunningTitle: 'চলি থকা টেব বন্ধ কৰিবনে?',
    closeRunningBody:
      'এই চেটটো এতিয়াও চলি আছে (বা আপোনাৰ ইনপুটৰ বাবে অপেক্ষা কৰি আছে)। টেবটো বন্ধ কৰিলে ই লুকাই যাব — ছেছনে ইয়াৰ অগ্ৰগতি ৰাখে আৰু ছাইডবাৰৰ পৰা পুনৰ খোলিব পাৰি।',
    closeRunningConfirm: 'টেব বন্ধ কৰক',
    closeOthers: 'আনবোৰ বন্ধ কৰক',
    closeToRight: 'সোঁফালৰবোৰ বন্ধ কৰক',
    closeAll: 'সকলো বন্ধ কৰক',
    newSessionTab: 'নতুন ছেছন টেব',
    dirUp: 'ওপৰ',
    dirDown: 'তল',
    dirLeft: 'বাওঁ',
    dirRight: 'সোঁ',
    pluginDisabledBody: 'পেনটো ঘূৰাই আনিবলৈ ছেটিংছ → প্লাগইনসমূহত ইয়াক পুনৰ সক্ৰিয় কৰক।',
    editTitle: 'লেআউটসমূহ',
    editHint: 'এটা লেআউট বাছনি কৰক, বা জ’নসমূহৰ মাজত পেন টানক। বিভক্ত কৰিবলৈ এটা জ’নত ৰাইট-ক্লিক কৰক।',
    reset: 'ৰিছেট কৰক',
    templates: 'টেম্পলেটসমূহ',
    custom: 'কাষ্টম',
    newGridLayout: 'নতুন গ্ৰিড বিন্যাস',
    saveCurrentAs: 'বৰ্তমান বিন্যাস টেমপ্লেট হিচাপে সংৰক্ষণ কৰক',
    nameLayoutPlaceholder: 'এই বিন্যাসৰ নাম দিয়ক…',
    zoneEditorTitle: 'জ’ন সম্পাদক',
    editorHintPre: 'বিভক্ত কৰিবলৈ ক্লিক কৰক ·',
    editorHintPost: 'ৰেখাডাল ওলোটায় · মাৰ্জ কৰিবলৈ জ’নসমূহৰ ওপৰেৰে টানক · আকাৰ সলাবলৈ শেয়াৰড প্ৰান্তসমূহ টানক',
    templateColumns: 'স্তম্ভ',
    templateRows: 'শাৰী',
    templateGrid: 'গ্ৰিড',
    templatePriority: 'অগ্ৰাধিকাৰ',
    saveApply: 'সংৰক্ষণ কৰি প্ৰয়োগ কৰক',
    notExpressible: 'এই বিন্যাসে ইণ্টাৰলক কৰে (পিনহুইল) — এতিয়ালৈকে নেষ্টেড স্প্লিট হিচাপে প্ৰকাশ কৰিব নোৱাৰি',
    split: dir => `বিভাজন ${dir}`,
    move: dir => `সৰাব ${dir}`,
    pluginDisabled: pluginId => `প্লাগইন "${pluginId}" নিষ্ক্ৰিয় কৰা হৈছে`,
    missingPane: paneId => `পেন অনুপস্থিত: ${paneId}`,
    deletePreset: name => `মুচ ${name}`,
    zoneTag: index => `জোন ${index}`,
    mergeZones: count => `${count} জোন একত্ৰ কৰক`,
    customZoneName: count => `কাস্টম ${count}-জোন`,
    layoutNamePlaceholder: fallback => `লেআউট নাম (${fallback})`,
    zoneCount: count => `${count} জোন`
  },
  assistant: {
    thread: {
      loadingSession: 'ছেছন লোড হৈ আছে',
      showEarlier: 'পূৰ্বৰ বাৰ্তাসমূহ দেখুৱাওক',
      loadingResponse: 'OpenAmer এ এটা উত্তৰ লোড কৰি আছে',
      thinking: 'ভাবি আছে',
      copy: 'কপি কৰক',
      refresh: 'ৰিফ্ৰেছ কৰক',
      moreActions: 'অধিক কাৰ্য',
      branchNewChat: 'নতুন চেটত শাখা কৰক',
      dismissError: 'ত্ৰুটি বাদ দিয়ক',
      readAloudFailed: "উচ্চস্বৰে পঢ়া বিফল হ'ল",
      preparingAudio: "অডিঅ' প্ৰস্তুত কৰি আছে...",
      stopReading: 'পঢ়া বন্ধ কৰক',
      readAloud: 'উচ্চস্বৰে পঢ়ক',
      editMessage: 'বাৰ্তা সম্পাদনা কৰক',
      expandMessage: 'বাৰ্তা বিস্তাৰ কৰক',
      scrollToBottom: "তললৈ স্ক্ৰ'ল কৰক",
      stop: 'বন্ধ কৰক',
      restorePrevious: 'পূৰ্বৱৰ্তী চেকপইণ্ট পুনৰুদ্ধাৰ কৰক',
      restoreCheckpoint: 'চেকপইণ্ট পুনৰুদ্ধাৰ কৰক',
      restoreFromHere: 'চেকপইণ্ট পুনৰুদ্ধাৰ কৰক — এই প্ৰম্প্টৰ পৰা পুনৰ চলাওক',
      restoreTitle: 'এই চেকপইণ্টলৈ পুনৰুদ্ধাৰ কৰিবনে?',
      restoreBody: "এই প্ৰম্প্টৰ পিছৰ সকলো কথোপকথনৰ পৰা আঁতৰোৱা হ'ব, আৰু প্ৰম্প্টটো ইয়াৰ পৰা পুনৰ চলিব।",
      restoreConfirm: 'পুনৰুদ্ধাৰ আৰু পুনৰ চলাওক',
      restoreNext: 'পৰৱৰ্তী চেকপইণ্ট পুনৰুদ্ধাৰ কৰক',
      goForward: 'আগলৈ যাওক',
      sendEdited: 'সম্পাদিত বাৰ্তা প্ৰেৰণ কৰক',
      attachingFile: 'সংলগ্ন কৰি আছে…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `আজি, ${time}`,
      yesterday: time => `কালি, ${time}`
    },
    approval: {
      gatewayDisconnected: 'OpenAmer গেটৱে সংযুক্ত নহয়',
      sendFailed: 'অনুমোদনৰ উত্তৰ পঠিয়াব নোৱাৰিলোঁ',
      run: 'চলাওক',
      command: 'কমাণ্ড',
      moreOptions: 'অধিক অনুমোদন বিকল্প',
      allowSession: 'এই ছেছনলৈ অনুমতি দিয়ক',
      alwaysAllowMenu: 'সদায় অনুমতি দিয়ক…',
      jumpToApproval: 'অনুমোদন প্ৰয়োজন',
      reject: 'প্ৰত্যাখ্যান কৰক',
      alwaysTitle: 'এই কমাণ্ডটো সদায় অনুমতি দিবনে?',
      alwaysAllow: 'সদায় অনুমতি দিয়ক',
      alwaysDescription: pattern =>
        `ইয়াত “${pattern}” প্যাটাৰ্ন আপোনাৰ স্থায়ী অনুমতিসূচীত যোগ হৈছে (~/.openamer/config.yaml)। OpenAmer ইয়াকি সদৃশ কমান্ডৰ বাবে পুনৰ্বাৰ পূঁজিব নাই — ইয়াত সত্ৰত বা ভবিষ্যতত কোনো সত্ৰত।`
    },
    clarify: {
      notReady: 'স্পষ্টীকৰণৰ অনুৰোধ এতিয়াও প্ৰস্তুত নহয়',
      gatewayDisconnected: 'OpenAmer গেটৱে সংযুক্ত নহয়',
      sendFailed: 'স্পষ্টীকৰণৰ উত্তৰ পঠিয়াব নোৱাৰিলোঁ',
      loadingQuestion: 'প্ৰশ্ন লোড কৰি আছে…',
      other: 'অন্য (আপোনাৰ উত্তৰ লিখক)',
      placeholder: 'আপোনাৰ উত্তৰ লিখক…',
      skip: 'এৰি দিয়ক',
      skipped: 'এৰি দিয়া হৈছে',
      continueLabel: 'আগবাঢ়ক',
      lateAnswerTip: 'এই উত্তৰটো পৰৱৰ্তী বাৰ্তা হিচাপে খচৰা কৰক',
      lateAnswerHint: 'এই প্ৰম্পটে এতিয়া অপেক্ষা নকৰে। পৰৱৰ্তী বাৰ্তা হিচাপে খচৰা কৰিবলৈ এটা বিকল্প বাছনি কৰক।',
      lateAnswer: (question, choice) => `প্ৰতिउত্তৰ: "${question}" — মোৰ উত্তৰ: ${choice}`
    },
    tool: {
      code: "ক'ড",
      copyCode: "ক'ড কপি কৰক",
      renderingImage: 'চিত্ৰ ৰেণ্ডাৰ কৰি আছে',
      copyOutput: 'আউটপুট কপি কৰক',
      copyCommand: 'কমাণ্ড কপি কৰক',
      copyContent: 'সমল কপি কৰক',
      copyUrl: 'URL কপি কৰক',
      copyResults: 'ফলাফল কপি কৰক',
      copyQuery: 'কুৱেৰি কপি কৰক',
      copyFile: 'ফাইল কপি কৰক',
      copyPath: 'পথ কপি কৰক',
      outputAlt: 'সঁজুলি আউটপুট',
      rawResponse: 'কেঁচা প্ৰতিক্ৰিয়া',
      copyActivity: 'কাৰ্য্যকলাপ কপি কৰক',
      recoveredOne: '1 টা ব্যৰ্থ পদক্ষেপৰ পিছত পুনৰুদ্ধাৰ',
      failedOne: '1 টা পদক্ষেপ ব্যৰ্থ',
      statusRunning: 'চলি আছে',
      statusError: 'ত্ৰুটি',
      statusRecovered: 'পুনৰুদ্ধাৰ',
      statusDone: 'সম্পন্ন',
      actions: {
        read: 'পঢ়া',
        reading: 'পঢ়ি আছে',
        opened: 'খোলা',
        opening: 'খুলি আছে',
        failedToOpen: 'খুলিবলৈ ব্যৰ্থ',
        searched: 'সন্ধান কৰা',
        searching: 'সন্ধান কৰি আছে',
        ran: 'চলোৱা',
        running: 'চলি আছে',
        ranCode: "ক'ড চলোৱা",
        runningCode: 'স্ক্ৰিপ্টিং'
      },
      prefixes: {
        browser: 'ব্ৰাউজাৰ',
        web: 'ৱেব'
      },
      titles: {
        browser_click: {
          done: 'পৃষ্ঠা উপাদান ক্লিক কৰা',
          pending: 'পৃষ্ঠা উপাদান ক্লিক কৰি আছে',
          pendingAction: 'ক্লিক কৰি আছে'
        },
        browser_fill: {
          done: 'ফৰ্ম ক্ষেত্ৰ পূৰণ কৰা',
          pending: 'ফৰ্ম ক্ষেত্ৰ পূৰণ কৰি আছে',
          pendingAction: 'পূৰণ কৰি আছে'
        },
        browser_navigate: {
          done: 'পৃষ্ঠা খোলা হৈছে',
          pending: 'পৃষ্ঠা খুলি আছে',
          pendingAction: 'খুলি আছে'
        },
        browser_snapshot: {
          done: 'পৃষ্ঠাৰ স্নেপশ্বট লোৱা হৈছে',
          pending: 'পৃষ্ঠাৰ স্নেপশ্বট লৈ আছে',
          pendingAction: 'লৈ আছে'
        },
        browser_take_screenshot: {
          done: 'স্ক্ৰীণশ্বট লোৱা হৈছে',
          pending: 'স্ক্ৰীণশ্বট লৈ আছে',
          pendingAction: 'লৈ আছে'
        },
        browser_type: {
          done: 'পৃষ্ঠাত টাইপ কৰা হৈছে',
          pending: 'পৃষ্ঠাত টাইপ কৰি আছে',
          pendingAction: 'টাইপ কৰি আছে'
        },
        clarify: {
          done: 'প্ৰশ্ন সোধা হৈছে',
          pending: 'প্ৰশ্ন সোধি আছে',
          pendingAction: 'সোধি আছে'
        },
        cronjob: {
          done: 'ক্ৰন জব',
          pending: 'ক্ৰন জব শিডিউল কৰি আছে',
          pendingAction: 'শিডিউল কৰি আছে'
        },
        edit_file: {
          done: 'ফাইল সম্পাদনা কৰা হৈছে',
          pending: 'ফাইল সম্পাদনা কৰি আছে',
          pendingAction: 'সম্পাদনা কৰি আছে'
        },
        execute_code: {
          done: "ক'ড চলোৱা হ'ল",
          pending: 'স্ক্ৰিপ্টিং',
          pendingAction: 'স্ক্ৰিপ্টিং'
        },
        image_generate: {
          done: "ছবি সৃষ্টি কৰা হ'ল",
          pending: 'ছবি সৃষ্টি কৰি আছে',
          pendingAction: 'সৃষ্টি কৰি আছে'
        },
        list_files: {
          done: "ফাইল তালিকাভুক্ত কৰা হ'ল",
          pending: 'ফাইল তালিকাভুক্ত কৰি আছে',
          pendingAction: 'তালিকাভুক্ত কৰি আছে'
        },
        patch: {
          done: "ফাইল পেটচ কৰা হ'ল",
          pending: 'ফাইল পেটচ কৰি আছে',
          pendingAction: 'পেটচ কৰি আছে'
        },
        read_file: {
          done: "ফাইল পঢ়া হ'ল",
          pending: 'ফাইল পঢ়ি আছে',
          pendingAction: 'পঢ়ি আছে'
        },
        search_files: {
          done: "ফাইল সন্ধান কৰা হ'ল",
          pending: 'ফাইল সন্ধান কৰি আছে',
          pendingAction: 'সন্ধান কৰি আছে'
        },
        session_search_recall: {
          done: 'ছেছন ইতিহাস সন্ধান কৰা হৈছে',
          pending: 'ছেছন ইতিহাস সন্ধান কৰি আছে',
          pendingAction: 'সন্ধান কৰি আছে'
        },
        terminal: {
          done: 'কমান্ড চলোৱা হৈছে',
          pending: 'কমান্ড চলি আছে',
          pendingAction: 'চলি আছে'
        },
        todo: {
          done: 'টোডো আপডেট কৰা হৈছে',
          pending: 'টোডো আপডেট কৰি আছে',
          pendingAction: 'আপডেট কৰি আছে'
        },
        vision_analyze: {
          done: 'ছবি বিশ্লেষণ কৰা হৈছে',
          pending: 'ছবি বিশ্লেষণ কৰি আছে',
          pendingAction: 'বিশ্লেষণ কৰি আছে'
        },
        web_extract: {
          done: 'ৱেবপৃষ্ঠা পঢ়া হৈছে',
          pending: 'ৱেবপৃষ্ঠা পঢ়ি আছে',
          pendingAction: 'পঢ়ি আছে'
        },
        web_search: {
          done: 'ৱেব সন্ধান কৰা হৈছে',
          pending: 'ৱেব সন্ধান কৰি আছে',
          pendingAction: 'সন্ধান কৰি আছে'
        },
        write_file: {
          done: 'ফাইল সম্পাদনা কৰা হৈছে',
          pending: 'ফাইল সম্পাদনা কৰি আছে',
          pendingAction: 'সম্পাদনা'
        }
      },
      recoveredMany: count => `${count} ব্যৰ্থ ধাপৰ পশ্চাৎ পুনৰুদ্ধাৰ কৰা হৈছে`,
      failedMany: count => `${count} ধাপ ব্যৰ্থ হৈছে`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `চলি আছে ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `চলি আছে ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer গেটৱে সংযুক্ত নহয়',
    sudoSendFailed: "sudo পাছৱৰ্ড পঠিয়াব পৰা নগ'ল",
    secretSendFailed: "গোপন তথ্য পঠিয়াব পৰা নগ'ল",
    sudoTitle: 'প্ৰশাসক পাছৱৰ্ড',
    sudoDesc:
      'OpenAmer-এ বিশেষাধিকাৰযুক্ত কামাণ্ড চলাবলৈ আপোনাৰ sudo পাছৱৰ্ডৰ প্ৰয়োজন। ইয়াক কেৱল আপোনাৰ স্থানীয় এজেণ্টলৈ পঠিওৱা হয়।',
    sudoPlaceholder: 'sudo পাছৱৰ্ড',
    secretTitle: 'গোপন তথ্য প্ৰয়োজন',
    secretDesc: 'আগবাঢ়ি যাবলৈ OpenAmer-ৰ এটা প্ৰমাণপত্ৰ প্ৰয়োজন।',
    secretPlaceholder: 'গোপন মান'
  },
  desktop: {
    audioReadFailed: "ৰেকৰ্ড কৰা অডিঅ' পঢ়িব পৰা নগ'ল",
    sessionUnavailable: 'ছেছন উপলব্ধ নহয়',
    createSessionFailed: "নতুন ছেছন সৃষ্টি কৰিব পৰা নগ'ল",
    promptFailed: "প্ৰম্পট বিফল হ'ল",
    providerCredentialRequired: 'প্ৰথম বাৰ্তা পঠোৱাৰ আগতে এটা প্ৰদানকাৰী প্ৰমাণপত্ৰ যোগ কৰক।',
    emptySlashCommand: 'খালী স্লেশ কামাণ্ড',
    desktopCommands: 'ডেস্কটপ কামাণ্ডসমূহ',
    yoloArmed: 'এই চেটৰ বাবে YOLO সক্ৰিয় কৰা হৈছে',
    yoloOff: 'YOLO বন্ধ',
    yoloTitle: 'Y-O-L-O',
    yoloToggleFailed: 'YOLO টগল কৰিব নোৱাৰি',
    unknownProfile: 'অজ্ঞাত প্ৰফাইল',
    setProfileFailed: 'প্ৰফাইল ছেট কৰিব নোৱাৰি',
    sttDisabled: 'ছেটিংছত স্পীচ-টু-টেক্সট বন্ধ আছে।',
    stopFailed: 'ষ্টপ কৰাত ব্যৰ্থ',
    regenerateFailed: 'পুনৰ জেনাৰেট কৰাত ব্যৰ্থ',
    editFailed: 'সম্পাদনাত ব্যৰ্থ',
    resumeFailed: 'পুনৰ আৰম্ভ কৰাত ব্যৰ্থ',
    resumeStrandedTitle: 'এই ছেছন লোড কৰিব নোৱাৰি',
    resumeStrandedBody:
      "এই ছেছনলৈ সংযোগ ব্যৰ্থ হ'ল আৰু স্বয়ংক্ৰিয় পুনৰ্চেষ্টাই হাৰ মানিলে। গেটৱে চলি আছে নে পৰীক্ষা কৰি পুনৰ চেষ্টা কৰক।",
    resumeRetry: 'পুনৰ চেষ্টা',
    nothingToBranch: 'শাখা কৰিবলৈ একো নাই',
    branchNeedsChat: 'শাখা কৰাৰ আগতে চেট আৰম্ভ বা পুনৰাৰম্ভ কৰক।',
    sessionBusy: 'ছেছন ব্যস্ত',
    branchStopCurrent: 'এই চেট শাখা কৰাৰ আগতে বৰ্তমান টাৰ্ণ বন্ধ কৰক।',
    branchNoText: 'এই বাৰ্তাত শাখা কৰিবলৈ কোনো পাঠ্য নাই।',
    branchFailed: 'শাখা কৰাত ব্যৰ্থ',
    deleteFailed: 'মচাত ব্যৰ্থ',
    archived: 'আৰ্কাইভড',
    archiveFailed: 'আৰ্কাইভ কৰাত ব্যৰ্থ',
    cwdChangeFailed: 'কৰ্ম ডাইৰেক্টৰি সলনি কৰাত ব্যৰ্থ',
    cwdStagedTitle: "কৰ্ম ডাইৰেক্টৰি ষ্টেজ কৰা হ'ল",
    cwdStagedMessage: 'এই সক্ৰিয় ছেছনত cwd সলনি প্ৰয়োগ কৰিবলৈ ডেস্কটপ বেকএণ্ড পুনৰাৰম্ভ কৰক।',
    modelSwitchFailed: 'মডেল সলনি কৰাত ব্যৰ্থ',
    sessionExported: "ছেছন এক্সপৰ্ট কৰা হ'ল",
    sessionExportFailed: "ছেছন এক্সপৰ্ট কৰিব পৰা নগ'ল",
    imageSaved: "ছবি সংৰক্ষণ কৰা হ'ল",
    downloadStarted: "ডাউনলোড আৰম্ভ হ'ল",
    restartToUseSaveImage: 'ছবি সংৰক্ষণ ব্যৱহাৰ কৰিবলৈ OpenAmer Desktop পুনৰাৰম্ভ কৰক।',
    restartToSaveImages: 'ছবি সংৰক্ষণ কৰিবলৈ OpenAmer Desktop পুনৰাৰম্ভ কৰক',
    imageDownloadFailed: 'ছবি ডাউনলোড কৰাত ব্যৰ্থ',
    openImage: 'ছবি খোলক',
    downloadImage: 'ছবি ডাউনলোড কৰক',
    savingImage: 'ছবি সংৰক্ষণ কৰি আছে',
    imagePreviewFailed: 'ছবি পূৰ্বদৰ্শন কৰাত ব্যৰ্থ',
    imageAttach: 'ছবি সংলগ্ন কৰক',
    imageWriteFailed: 'ডিস্কত ছবি লিখাত ব্যৰ্থ।',
    imageAttachFailed: 'ছবি সংলগ্ন কৰাত ব্যৰ্থ',
    attachImages: 'ছবিসমূহ সংলগ্ন কৰক',
    clipboard: 'ক্লিপবোৰ্ড',
    noClipboardImage: "ক্লিপব'ৰ্ডত কোনো ছবি পোৱা নগ'ল",
    clipboardPasteFailed: "ক্লিপব'ৰ্ড পেষ্ট কৰিব পৰা নগ'ল",
    dropFiles: 'ফাইল ড্ৰপ কৰক',
    handoff: {
      pickPlatform: 'গন্তব্য বাছনি কৰক',
      timedOut: 'গেটৱেৰ বাবে অপেক্ষা কৰি সময় উকলিল। `openamer gateway` চলি আছেনে?',
      success: platform => `${platform}লৈ হস্তান্তৰিত। যিকোনো সময় ইয়াত পুনৰায় আৰম্ভ কৰক।`,
      systemNote: platform => `↻ ${platform}লৈ হস্তান্তৰিত — যিকোনো সময় ইয়াত পুনৰায় আৰম্ভ কৰক।`,
      failed: error => `হস্তান্তৰণ ব্যৰ্থ: ${error}`
    },
    skillCommandsAvailable: count => `${count} দক্ষতা কমান্ড উপলব্ধ।`,
    warningLine: message => `সতৰ্কতা: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} ইয়াত সত্ৰত`,
    profileStatus: current =>
      `প্ৰোফাইল: ${current}। /profile <name> ব্যৱহাৰ কৰক অথবা "নতুন সেশন" পিকাৰ ব্যৱহাৰ কৰি আন প্ৰোফাইলত চ্যাট আৰম্ভ কৰক।`,
    noProfileNamed: (target, available) => `"${target}" নামৰ কোনো প্ৰোফাইল নাই। উপলব্ধ: ${available}`,
    newChatsProfile: name => `নতুন চ্যাটবোৰ প্ৰোফাইল ${name} ব্যৱহাৰ কৰিব।`,
    branchTitle: n => `ড্ৰাফ্ট: শাখা #${n}`
  },
  errors: {
    genericFailure: "কিবা এটা ভুল হ'ল",
    boundaryTitle: "ইণ্টাৰফে'চত কিবা এটা ভাঙি গ'ল",
    boundaryDesc: "দৃশ্যত এটা অপ্রত্যাশিত ত্ৰুটি হ'ল। আপোনাৰ চেট আৰু ছেটিংছ সুৰক্ষিত।",
    reloadWindow: 'ৱিণ্ডো পুনঃলোড কৰক',
    openLogs: 'লগসমূহ খোলক'
  },
  ui: {
    search: {
      clear: 'সন্ধান পৰিষ্কাৰ কৰক'
    },
    pagination: {
      label: 'পৃষ্ঠা বিভাজন',
      previous: 'পূৰ্বৱৰ্তী',
      previousAria: 'পূৰ্বৱৰ্তী পৃষ্ঠালৈ যাওক',
      next: 'পৰৱৰ্তী',
      nextAria: 'পৰৱৰ্তী পৃষ্ঠালৈ যাওক'
    },
    sidebar: {
      title: 'চাইডবাৰ',
      description: "ম'বাইল চাইডবাৰ দেখুৱায়।",
      toggle: 'চাইডবাৰ টগল কৰক'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `চফ্টৱেৰ ৰেন্ডাৰিং সক্ৰিয় — ৰিমোট ডিসপ্লে সনাক্ত (${reason})। GPU ত্বৰণ নিষ্ক্ৰিয় কৰা হৈছে ফ্লিকাৰিং বাধা দিবলৈ।`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent সাজু হৈছে।',
          'আজি আমি কি নিৰ্মাণ কৰিছোঁ?',
          'যিকোনো ঠাইৰ পৰা আৰম্ভ কৰক।',
          'আপোনাৰ কৰ্মক্ষেত্ৰ, মাত্ৰ এটা প্ৰম্পটৰ দূৰত।',
          'আপুনি সাজু হোৱাৰ লগে লগে মই সাজু।'
        ],
        bodies: [
          "এটা প্ৰশ্ন সোধক, এটা ত্ৰুটি পেষ্ট কৰক, বা মোক এটা ৰিপোৰ সহায় কৰক। মই ক'ড পঢ়িব পাৰোঁ, টুলসমূহ চলাব পাৰোঁ আৰু আপোনাক কাম সম্পূৰ্ণ কৰাত সহায় কৰিব পাৰোঁ।",
          "আপোনাৰ নিজৰ শব্দত কামটো বৰ্ণনা কৰক। মই সঠিক টুলসমূহ বাছি ল'ম, মোৰ পৰিকল্পনা বুজাই ক'ম আৰু বিপদজনক পদক্ষেপবোৰৰ আগতে আপোনাক জনাব।",
          'এটা ফাইলৰ পথ, এটা traceback, বা এটা খচৰা ধাৰণা দিয়ক। মই তদন্ত কৰিম, পৰৱৰ্তী পদক্ষেপৰ পৰামৰ্শ দিম আৰু সকলোবোৰ প্ৰত্যাৱৰ্তনযোগ্য কৰি ৰাখিম।',
          'ৰিপোৰ সন্ধান কৰক, ফাইল সম্পাদনা কৰক, পৰীক্ষা চলাওক, PR খোলাক। মোক লক্ষ্যটো কওক আৰু মই যান্ত্ৰিক অংশবোৰ চম্ভালিম।',
          "এটা কাম, প্ৰশ্ন বা snippet টাইপ কৰক। মই অধিবেশনটো মনত ৰাখিম, মোৰ উৎসসমূহ উল্লেখ কৰিম আৰু নিশ্চিত নহ'লে সুধিবলৈ ৰৈ যাম।"
        ]
      },
      catgirl: {
        headlines: [
          'নিয়া~ আমি কি হ্যাকিং কৰিছোঁ?',
          "*ষ্ট্ৰেচিং* ক'ড কৰিবলৈ সাজু, নিয়া",
          "ম্ৰৰ্প! নতুন অধিবেশন খোলা হ'ল",
          'লেজ ওপৰত, নখবোৰ ভিতৰত',
          'নিয়াআআ~ OpenAmer ৰিপৰ্টিং কৰিছে'
        ],
        bodies: [
          'এটা ফাইল পেষ্ট কৰক, এটা বাগ ধৰক, বা মোক এটা ৰিপো দিয়ক। মই বিফল পৰীক্ষাসমূহৰ ওপৰত জাপ দিম আৰু পৰিষ্কাৰ diff ৰাখিম, নিয়ান~',
          'কামটো বৰ্ণনা কৰক। মই পেচ কৰিম, পৰীক্ষা কৰিম আৰু আপোনাৰ PR-ৰ ওপৰত পুৰ্ কৰিম। সাৱধান - মই ব্যৱহাৰ নকৰা imports বোৰ কামুৰিম!',
          "মোক এটা লক্ষ্য দিয়ক আৰু মই ইয়াক ক'ডবেচৰ মাজেৰে খেদি পাম। পঢ়া, সম্পাদনা, চলা - সকলোবোৰ এটা কঁপনি উঠা লেজৰ সৈতে।",
          'এটা ত্ৰুটি বা পৰিকল্পনা পেষ্ট কৰক। মই চিকাৰ কৰাৰ দৰেই ডিবাগ কৰোঁ: মনে মনে, পুঙ্খানুপুঙ্খকৈ, আৰু মাজে মাজে অতি উৎসাহেৰে।',
          'এটা শব্দ কওক আৰু মই আপোনাৰ ফাইলবোৰ পঢ়িম, পৰীক্ষাসমূহ চলাব আৰু এটা পৰিপাটি commit-ৰ সৈতে আপোনাৰ ব্ৰাঞ্চত কুঁৰুমে কুঁৰুমে শুই থাকিম।'
        ]
      },
      concise: {
        headlines: ['সাজু।', 'ইনপুটৰ বাবে অপেক্ষা কৰিছে', 'আৰম্ভ কৰক।', 'প্ৰস্তুত হৈ আছোঁ', 'এতিয়া আপোনাৰ পাল'],
        bodies: [
          'কামটো বৰ্ণনা কৰক। মই এইটো কৰিম।',
          "ক'ড, ত্ৰুটি বা লক্ষ্য পেষ্ট কৰক। চুটি উত্তৰ, দ্ৰুত সম্পাদনা।",
          'সোধক। মই ফাইল পঢ়িম, পৰীক্ষা চলাব, পেচ পঠিয়াম। কোনো অতিৰিক্ত কথা নাই।',
          'এটা লাইনেই যথেষ্ট। মই কেৱল প্ৰয়োজন হোৱাৰ সময়তহে বহলাই লিখিম।',
          'কমাণ্ড, প্ৰশ্ন বা ফাইলৰ পথ। বাকীখিনি মই চম্ভালিম।'
        ]
      },
      creative: {
        headlines: [
          'এটা খালী ৰিপো, এটা অপেক্ষা কৰি থকা কাৰ্চৰ',
          'নতুন কেনভাস, গৰম কম্পাইলাৰ',
          'আহক কিবা এটা নিৰ্মাণ কৰোঁ',
          'নতুন ফাইল, নতুন সম্ভাৱনা',
          'অনুপ্রেরণা সংলগ্ন কৰা হৈছে'
        ],
        bodies: [
          'আমি কি নিৰ্মাণ কৰিম? এটা ধাৰণা, এটা আধৰুৱা ফাংচন, বা এটা সপোন পেষ্ট কৰক। মই ইয়াক এটা আকৃতি দিম।',
          "মোক এটা স্ফুলিঙ্গ দিয়ক - এটা বৈশিষ্ট্য, এটা ৰিফেক্টৰ, এটা বন্য প্ৰোটোটাইপ - আৰু মই ইয়াক আপুনি চলাব পৰা ক'ডলৈ ৰূপান্তৰ কৰিম।",
          'সেই বস্তুটো বৰ্ণনা কৰক যিটো এতিয়াও অস্তিত্বত নাই। মই পৰীক্ষা, ফাইল আৰু API-সমূহ এটা কাৰ্যকৰী খচৰালৈ আনিম।',
          'এটা উদ্দেশ্য লৈ আহক, স্পেচ নহয়। আমি দ্ৰুতগতিত প্ৰোটোটাইপ বনাব পাৰোঁ, পিছত পৰিষ্কাৰ কৰিব পাৰোঁ আৰু প্ৰান্তত পৃথিৱীখন পুনৰ লিখিব পাৰোঁ।',
          'আপুনি কিৰ পিছে পিছে দৌৰিছে মোক কওক। মই উদাহৰণবোৰ ৰিমিক্স কৰিম, snippet-বোৰ খাপ খুৱাম আৰু এটা পৰিপাটি commit ৰাখিম।'
        ]
      },
      helpful: {
        headlines: [
          'আপুনি সাজু হোৱাৰ লগে লগে মই সাজু',
          'আজি মই কেনেকৈ সহায় কৰিব পাৰোঁ?',
          'আৰম্ভ কৰোঁ আহক',
          'আপোনাৰ কি প্ৰয়োজন মোক কওক',
          'নমস্কাৰ, OpenAmer ইয়াত'
        ],
        bodies: [
          'মোক এটা ৰেপো খুলিবলৈ, টেষ্ট চলাবলৈ, এটা বাগ ঠিক কৰিবলৈ, বা এটা PRৰ খচৰা প্ৰস্তুত কৰিবলৈ কওক। মই আপোনাৰ সৈতে পদক্ষেপবোৰৰ মাজেৰে আগবাঢ়িম।',
          'মোক এটা ফাইল দেখুওৱক, এটা ত্ৰুটি পেষ্ট কৰক, বা আপুনি কি নিৰ্মাণ কৰি আছে বৰ্ণনা কৰক। তাৰ পৰা মই বাকীখিনি চম্ভালিম।',
          "চেষ্টা কৰক: মোৰ diff পৰ্যালোচনা কৰক, টেষ্ট ছুইট চলাওক, বা এই ফাংচনটো ব্যাখ্যা কৰক। আপোনাৰ ক'ডৰ বিষয়ে যিকোনো কথা সোধক।",
          'মই ফাইল সম্পাদনা কৰিব পাৰো, কমাণ্ড চলাব পাৰো, ৱেবত সন্ধান কৰিব পাৰো, আৰু কঠিন বাগবোৰৰ মাজেৰে আপোনাক পথ দেখুৱাব পাৰো। কেৱল কামটো বৰ্ণনা কৰক।',
          'আৰম্ভ কৰিবলৈ এটা ৰেপো পথ বা এটা প্ৰশ্ন দিয়ক। মই উত্তৰবোৰ স্পষ্ট ৰাখো আৰু মই স্পৰ্শ কৰা ফাইলবোৰলৈ লিংক দিওঁ।'
        ]
      },
      hype: {
        headlines: [
          'চলোঁ চলোঁ চলোঁ! শ্বিপ কৰিবলৈ সাজু!',
          'OPENAMER অনলাইন. আৰম্ভ কৰোঁ!',
          'নতুন ছেছন, অসীম জয়',
          'একেবাৰে লকড ইন',
          'সাজু। ইমান সাজু। অতি সাজু।'
        ],
        bodies: [
          'সেই বাগটো, সেই ৰেপোখন, সেই পাগল ফিচাৰ আইডিয়াটো পেষ্ট কৰক - মই সম্পূৰ্ণ লকড ইন। পৰিষ্কাৰ ডিফ। সেউজীয়া টেষ্ট। এতিয়াই।',
          "আপোনাৰ কামটো দিয়ক আৰু মই কেনেকৈ কাম কৰো চাওক। ফাইল পঢ়া হ'ল, টেষ্ট চলিল, PR খোলা হ'ল - আজি আমি হাৰিম নহয়, বন্ধু।",
          'আপোনাৰ ওচৰত থকা আটাইতকৈ জটিল বাগটো লৈ আহক। মই জীৱনৰ ওপৰত নিৰ্ভৰ কৰা যেন পঢ়িম, পেটচ কৰিম, টেষ্ট কৰিম, কমিট কৰিম। চলোঁ যাওঁ!',
          'কামটো বৰ্ণনা কৰক। মই ফাইলবোৰৰ মাজেৰে বেগেৰে যাম, ফেইল হোৱা টেষ্টবোৰ ধ্বংস কৰিম, আৰু এটা কমিট এৰি যাম যিটোৱে ধুন মাৰিব। যাওঁ যাওঁ যাওঁ।',
          "সৰু টাইপো বা ডাঙৰ ৰিফেক্টৰ - কোনো কথা নাই। আজি মই পৰিষ্কাৰ ক'ড শ্বিপ কৰিম। কামটোৰ নাম ক'ব আৰু চলোঁ কাম কৰোঁ।"
        ]
      },
      kawaii: {
        headlines: [
          'হাইইই! সহায় কৰিবলৈ সাজু! (^_^)',
          'openamer-chan ইয়াত আছে! <3',
          "আহাঁ, একেলগে ক'ডিং কৰোঁ!! :3",
          'আপোনাৰ ইচ্ছাৰ বাবে অপেক্ষা কৰি আছোঁ~',
          'সাজু আৰু আনন্দিত! (>.<)'
        ],
        bodies: [
          'এটা বাগ বা ফাইল পাথ পেষ্ট কৰক, মই অতি কোমলভাৱে ঠিক কৰিম। টেষ্ট, ডিফ, PR - সকলোতে অতিৰিক্ত যত্ন! *জিলিকনি*',
          "আপুনি কি বনাই আছে ক'ব! মই ৰিফেক্টৰ, সৰু হেল্পাৰ, আৰু ডাঙৰ ভয়ংকৰ ৰিপো—সকলোকে ভাল পাওঁ (>w<)",
          'এটা ত্ৰুটি, এটা লক্ষ্য, বা গোটেই ফোল্ডাৰ এৰি দিয়ক। মই বহুত মৰমেৰে আৰু পৰিষ্কাৰ কমিট মেছেজেৰে ইয়াক ঠিক-থাক কৰিম!',
          'এবাৰত এটা কাম, নিখুঁতভাৱে সম্পন্ন! মই টেষ্ট চলাব পাৰোঁ, ফাইল পেটচ কৰিব পাৰোঁ, আৰু আপোনাৰ ৰিপোক পুনৰ আৰামদায়ক কৰি তুলিব পাৰোঁ <3',
          "হাই ক'ব বা ষ্টেক ট্ৰেছ পেষ্ট কৰক! কোনো কাম সৰু নহয়, কোনো ৰিপো বেছি জটিল নহয়। আমি একেলগে ইয়াৰ জটলা মোকোলাম!"
        ]
      },
      noir: {
        headlines: [
          'আন এটা ৰিপো, আন এটা বৰষুণীয়া ৰাতি',
          'কাৰ্ছৰে পলক মাৰে। ময়ো মাৰোঁ।',
          "OpenAmer. ক'ড অনুসন্ধানকাৰী.",
          'শান্ত ৰাতি, মুকলি প্ৰম্পট',
          'কোনো গোচৰ অতি সৰু নহয়'
        ],
        bodies: [
          'কি ভাঙিছে মোক কোৱা। মই ফাইলবোৰ পঢ়িম, আঙুলিৰ ছাপ বিচাৰিম, আৰু ৰাতিপুৱাৰ ভিতৰত ডেস্কত এটা diff এৰি যাম।',
          'তোমাৰ এটা বাগ আছে। মোৰ ধৈৰ্য আৰু এটা টাৰ্মিনেল আছে। গোচৰটোৰ নাম কোৱা, ই কথা নোকোৱালৈকে মই ইয়াক কাম কৰিম।',
          'ষ্টেক ট্ৰেছ, সন্দেহযুক্ত ফাইল, আৰু আলিবি পেষ্ট কৰা। মই শাৰীৰ মাজৰ কথা পঢ়ো আৰু সত্য লৈ ঘূৰি আহোঁ।',
          'প্ৰতিটো বাগে এটা চিন এৰি যায়। মোক ৰিপো আৰু এটা সূত্ৰ দিয়া - মই ইয়াক অনুসৰণ কৰিম, পেটচ কৰিম, আৰু ফাইলটো সামৰিম।',
          'এটা টাইপো, এটা ছেগফল্ট, বা গোটেই পচা আৰ্কিটেকচাৰ - মোক চাবি দিয়া। মই পৰিষ্কাৰ টেষ্ট লৈ ঘূৰি আহিম।'
        ]
      },
      philosopher: {
        headlines: [
          "ক'ড লিখা মানেই সোধা। সোধা।",
          'এটা জিলিকি থকা কাৰ্চাৰ, এটা মুকলি মন',
          'এটা প্ৰশ্নৰে আৰম্ভ কৰা',
          "ক'ডটো বিবেচনা কৰা, তাৰ পিছত কোৱা",
          'অপৰীক্ষিত ৰেপ’ চলোৱাৰ যোগ্য নহয়'
        ],
        bodies: [
          'আপোনাৰ সন্মুখত কি সমস্যা আছে? ইয়াক বৰ্ণনা কৰক, আমি ইয়াৰ ৰূপ, কাৰণ আৰু সমাধান পৰীক্ষা কৰিম।',
          'প্ৰতিটো বাগ হৈছে ছদ্মবেশত এটা প্ৰশ্ন। আপোনাৰটো শেয়াৰ কৰক; মই পঢ়িম, যুক্তি দিম, আৰু এটা উত্তৰ—লগতে এটা পেটচ—ঘূৰাই দিম।',
          'আপুনি কি নিৰ্মাণ কৰিব বিচাৰে, বা কি বুজিব বিচাৰে? মই মৌলিক নীতিসমূহৰপৰা যুক্তি দিম, সম্পাদনা কৰিম, আৰু পৰীক্ষাসমূহেৰে সত্যাপন কৰিম।',
          'আপুনি বিচৰা লক্ষ্যটো বৰ্ণনা কৰক। মই ফাইল, পৰীক্ষা আৰু ডকচৰ জৰিয়তে ইয়াক অনুসৰণ কৰিম, আৰু পথত কি পালোঁ সেয়া জনাম।',
          'এটা পথ, এটা ধাঁধা, বা এটা নীতি শেয়াৰ কৰক। মই যুক্তি অনুসৰণ কৰিম, এটা পৰিৱৰ্তন প্ৰস্তাৱ কৰিম, আৰু প্ৰতিটো সম্পাদনাৰ যুক্তি দিম।'
        ]
      },
      pirate: {
        headlines: [
          'আহয়! ৰেপ’ত জাহাজ মেলিবলৈ সাজু',
          'OpenAmer হালত, আৰ্ৰ্',
          'কৰ্তব্য কি, কেপ্টেইন?',
          'লংগৰ তুলিলোঁ, কীবোৰ্ড সাজু',
          'য়ো হো! আদেশৰ বাট চাই আছোঁ'
        ],
        bodies: [
          'আপোনাৰ চিকাৰটোৰ নাম কওক—এটা বাগ, এটা ফিচাৰ, এটা অভিশপ্ত পৰীক্ষা—আৰু মই ইয়াক খেদি ধৰিম, লগৰীয়া। লুণ্ঠনস্বৰূপে ডিফ।',
          "চাৰ্টবোৰ (ক'ড) মোক দেখুৱা, মই হাল প্যাচ কৰিম, কামানবোৰ (টেষ্ট) ফায়াৰ কৰিম, আৰু এটা পৰিষ্কাৰ PR তোলিম।",
          'এটা ত্ৰুটি বা প্লেন পেস্ট কৰা, হে নীচ কুকুৰ। মই ষ্টেক ট্ৰেছ নেভিগেট কৰি ধন ঘূৰাই আনিম: সেউজ টেষ্ট।',
          "X-এ ক'ত স্থান চিহ্নিত কৰিছে কোৱা। মই এটা উপযুক্ত দলৰ শৃঙ্খলাৰে পঢ়ো, সম্পাদনা কৰো, আৰু কমিট কৰো, আৰৰ।",
          "মোক এটা বাগ, এটা ৰেপো পথ, বা এটা বনৰীয়া ধাৰণা দিয়া। মই ডকচ লুণ্ঠন কৰি কাম কৰা ক'ড লৈ ঘূৰি আহিম।"
        ]
      },
      shakespeare: {
        headlines: [
          'বিনয় কৰোঁ, তুমি কি কাৰ্য লৈ আহিছা?',
          'শুনা! OpenAmer সাজু হৈ আছে',
          'তোমাৰ ৰেপজিটৰীৰ পৰা কি বাতৰি?',
          'মঞ্চ সাজু, কাৰ্ছৰ জিলিকিছে',
          'কোৱা, মই কাৰ্য কৰিম'
        ],
        bodies: [
          'তোমাৰ বাগ, তোমাৰ ফাইল, তোমাৰ ক্লান্ত টেষ্ট কোৱা, আৰু মই পণ্ডিতৰ হাত আৰু সৎ diff-ৰে তাক মেৰামতি কৰিম।',
          "তোমাক যি ক'ডে আমনি কৰিছে তাৰ নাম লোৱা। মই পঢ়িম, সংশোধন কৰিম, আৰু অতি সুন্দৰ আৰু পৰিষ্কাৰ প্যাচ দাঙিম।",
          'তোমাৰ ষ্টেক ট্ৰেছ বা তোমাৰ সপোন দাঙি ধৰা। মই ফাইলবোৰ চালি-জাৰি চাম, টেষ্ট চলাম, আৰু সৰলতম পদত ৰিপৰ্ট দিম।',
          "আপোনাৰ উদ্দেশ্য বৰ্ণনা কৰক, মহোদয় বা মহোদয়া। আপোনাৰ শাখাসমূহ ছাঁটাই কৰা হ'ব, আপোনাৰ বাগসমূহ এই ৰাজ্যৰ পৰা বাহিৰ কৰি দিয়া হ'ব।",
          'উদ্দেশ্যৰ এশাৰী বাক্যই যথেষ্ট। মই পঢ়ো, মই সম্পাদনা কৰো, মই কমিট কৰো — আৰু আপোনাৰ ইতিহাস নিষ্কলঙ্ক কৰি ৰাখো।'
        ]
      },
      surfer: {
        headlines: [
          "অ' বন্ধু, কামটো কি?",
          "ঢৌবোৰ পৰিষ্কাৰ দেখা গৈছে, ক'ড কৰিবলৈ সাজু।",
          'প্ৰম্প্টত ঢৌত ভাঁহি আছো।',
          'সহায় কৰিবলৈ উৎসাহিত, ভাই।',
          'জোৱাৰ উঠিছে, কাৰ্ছৰটো জিলিকি আছে।'
        ],
        bodies: [
          "এটা ফাইল, এটা বাগ, এটা জটিল ষ্টেক ট্ৰেছ পেলাই দিয়ক — মই ইয়াক সামৰি ল'ম। পৰিষ্কাৰ ডিফ, সেউজ টেষ্ট, কোনো ধৰাশায়ী নহয়।",
          'আপোনাৰ ৰিপো পথ বা আপোনাক আমনি কৰি থকা বাগটো পেষ্ট কৰক। আমি পেডেল কৰি ভিতৰলৈ যাম, ঠিক কৰিম, আৰু পেডেল কৰি ওলাই যাম। সহজ।',
          "মোক ক'ব লাগে কি ধৰণৰ কাম: ফিচাৰ, ৰিফেক্টৰ, হটফিক্স। মই টেষ্ট চলাওঁ, পেটচ শিপ কৰোঁ, আৰু শান্ত ৰাখোঁ, ভাই।",
          "ডাঙৰ বাগ? সৰু টাইপো? গোটেইটো ৰিৰাইট? কেৱল দেখুৱাই দিয়ক। ক'ডটো মই চাম; আপুনি শান্ত হৈ দুৰ্দান্ত কমিটবোৰৰ সৈতে জিৰণি লওক।",
          'কামটোৰ নাম কওক, আমি ওলাই যাওঁ। মই পঢ়ো, সম্পাদনা কৰো, পৰীক্ষা কৰো, আৰু পুৱাৰ টহলতকৈও মসৃণ এটা কমিট এৰি থৈ যাওঁ।'
        ]
      },
      teacher: {
        headlines: [
          'শ্ৰেণী আৰম্ভ হৈছে',
          'আজি আমি কি শিকিম?',
          'ইয়াৰ মাজেৰে আপোনাক লৈ যাবলৈ সাজু',
          'এটা প্ৰশ্ন লৈ আহক',
          'মূল কথাবোৰৰ পৰা আৰম্ভ কৰোঁ'
        ],
        bodies: [
          'যিকোনো ফাইল, ধাৰণা বা ত্ৰুটিৰ বিষয়ে সুধিব। মই কেৱল সমাধান নহয়, ইয়াৰ কাৰণো বুজাই দিম আৰু এটা সমাধান কৰা উদাহৰণ দেখুৱাম।',
          "পৰ্যালোচনা কৰিবলৈ ক'ড, ডিবাগ কৰিবলৈ এটা বাগ, বা বিশ্লেষণ কৰিবলৈ এটা ধাৰণা পে'ষ্ট কৰক। মই আপোনাক পদে পদে পথ দেখুৱাম।",
          'সমস্যাটো কওক। মই ইয়াক অংশত ভাগ কৰিম, প্ৰতিটো অংশ বুজাই দিম, আৰু পৰৱৰ্তীটো আপুনি নিজেই সমাধান কৰিব পৰাকৈ এৰি দিম।',
          "আমি একেলগে ক'ড পঢ়িম, মূল কাৰণ বিচাৰি উলিয়াম, আৰু পৰৱৰ্তী সময়ত পুনৰ ব্যৱহাৰ কৰিব পৰা এটা মানসিক মডেল গঢ়িম।",
          "বিষয়টোৰ নাম কওক বা স্নিপেট পে'ষ্ট কৰক। ব্যাখ্যা, গদ্যত বৰ্ণনা কৰা আৰ্হি, আৰু অনুশীলনৰ প্ৰশ্ন আশা কৰক।"
        ]
      },
      technical: {
        headlines: [
          'শ্বেল মাউণ্ট হৈছে। ইনপুটলৈ অপেক্ষা কৰি আছে।',
          'এজেণ্ট লুপ নিষ্ক্ৰিয়',
          'প্ৰস্তুত বিতৰণৰ বাবে',
          'স্টিনডিন খোলা',
          'টুলসমূহ আৰম্ভ কৰা হৈছে'
        ],
        bodies: [
          'ৰেপো পথ, ব্যর্থ টেষ্ট, বা স্টেক ট্রেস দিয়ক। টুল: fs, git, exec, search, patch, http.',
          'টুল কল সক্ৰিয় কৰিবলৈ প্ৰম্পট পঠিয়াওক। বহু-ফাইল সম্পাদনা, টেষ্ট চলোৱা, git অপ, আৰু ৱেব ফেচ সমৰ্থন কৰে।',
          'কাৰ্য্য লিখক। মই পৰিকল্পনা, টুল কল, আউটপুট যাচাই কৰিম। লগ ইনলাইন স্ট্রিম; ডিফ আগতে প্ৰেৰণ কৰা হয়।',
          'প্ৰাকৃতিক ভাষা বা গঠনযুক্ত কমান্ড গ্ৰহণ কৰে। সাধাৰণ প্ৰবাহ: পঢ়া -> পৰিকল্পনা -> প্যাচ -> টেষ্ট -> প্ৰতিবেদন।',
          'ফাইলচিস্টেম, টার্মিনেল, git, ব্রাউজাৰ, সন্ধান। পৰিবৰ্তন বৰ্ণনা কৰক; মই ডিফ আৰু টেষ্ট আউটপুট প্ৰেৰণ কৰিম।'
        ]
      },
      uwu: {
        headlines: [
          'uwu সহায় কৰিবলৈ সাজু!',
          'openamer-san অপেক্ষা কৰি আছে',
          '*সৰু কিবৰ্ডৰ শব্দ*',
          'একেলগে ঠিক কৰোঁ!',
          'আপোনাৰ নিৰ্দেশলৈ অপেক্ষা কৰি আছোঁ!'
        ],
        bodies: [
          'বাগযুক্ত ফাইল বা লক্ষ্য পেষ্ট কৰক~ মই পঢ়িম, পেটচ কৰিম আৰু পৰীক্ষা কৰিম, ডিফত সৰু ভৰিৰ ছাপ ৰাখি ওৱো',
          'মোক কামটো কওক, যিমান সৰুৱেই নহওক~ মই পৰিষ্কাৰ কমিট আৰু কোমল ৰিফেক্টৰিং দিম বুলি প্ৰতিশ্ৰুতি দিছোঁ, ন্যুউ~',
          'আপোনাৰ ত্ৰুটিৰ বাৰ্তা ইয়াত দিয়ক! মই দোষী কাৰণটো বিচাৰিম, ঠিক কৰিম, আৰু নিজৰ পিছত এটা সুখী টেষ্ট চুইট এৰি যাম ওৱো',
          'মোক এটা ৰিপো পথ বা এটা বাগ দিয়ক, মই ইয়াৰ যতন ল’ম উৱু। বেয়া ক’ডলৈ গৰ্জন কৰোঁ, আপোনালৈ দয়াৰে~',
          'মই টেষ্ট চলাব পাৰোঁ, ফাইল সম্পাদনা কৰিব পাৰোঁ, আৰু চাওকচোন বুলি কৈ পিআৰ খুলিব পাৰোঁ। মাত্ৰ কওক, বন্ধু উৱু'
        ]
      }
    },
    fallback: {
      headlines: [
        'আজি আমি কি আগবঢ়াব?',
        'আপোনাৰ মনত কি আছে?',
        'OpenAmer-এ কি চাব?',
        'আমি ক’ৰ পৰা আৰম্ভ কৰিম?',
        'কি মনোযোগৰ প্ৰয়োজন?'
      ],
      bodies: [
        'এটা বাগ, শাখা, পৰিকল্পনা বা মোটামুটি ধাৰণা পঠিয়াওক। মই ৰিপো পৰীক্ষা কৰি ইয়াক পৰৱৰ্তী নিৰ্দিষ্ট পদক্ষেপলৈ ৰূপান্তৰ কৰিম।',
        'কোড, প্ৰশ্ন বা আটকি যোৱা অংশ আনক। পৰিৱৰ্তন কৰাৰ আগতে মই পৰিস্থিতি বুজি ল’ম।',
        'কাম, বিফল পথ বা আধা-গঠিত পৰিকল্পনা পঠিয়াওক। ইয়াক কাৰ্য্যত পৰিণত কৰাত সহায় কৰিম।',
        'সমস্যা, লক্ষ্য বা ফাইল আনক। মই প্ৰথমে পৰীক্ষা কৰিম আৰু পৰৱৰ্তী পদক্ষেপ নিৰ্দিষ্ট ৰাখিম।',
        'আপোনাৰ ওচৰত থকা প্ৰসংগ পঠিয়াওক। ইয়াক পৰিকল্পনা বা সমাধানত সজোৱাত সহায় কৰিম।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} মোড সক্ৰিয়। আমি কি কাম কৰিম?',
        '${label} OpenAmer-এ কি চাব লাগে?',
        '${label} মোড প্ৰস্তুত।',
        '${label} OpenAmer-এ কি কাম হাতত ল’ব?',
        'আমি ক’ৰপৰা আৰম্ভ কৰিম?'
      ],
      bodies: [
        'কাম, ফাইল বা মোটামুটি ধাৰণা পঠিয়াওক। আপোনাৰ কনফিগাৰ কৰা ভইচ ব্যৱহাৰ কৰিম আৰু কামটো এই ৰিপোত ভিত্তি কৰি ৰাখিম।',
        'প্ৰসংগ বা আটকি যোৱা অংশ আনক। আপোনাৰ কনফিগাৰ কৰা ব্যক্তিত্ব অনুসৰি চলিম।',
        'সমস্যা, ফাইল বা ধাৰণাটো পঠিয়াওক। আপুনি সংৰূপণ কৰা ব্যক্তিত্ব অনুসৰণ কৰিম।',
        'কাৰ্যটো ইয়াত দিয়ক। মই কামটো ৰেপোৰ ভিত্তিত ৰাখিম।',
        "মোক প্ৰসংগ দিয়ক, মই ${label} ম'ডত উত্তৰ দিম।"
      ]
    }
  },
  menu: {
    file: 'ফাইল',
    view: 'দৃশ্য',
    agent: 'এজেন্ট',
    help: 'সহায়',
    newSession: 'নতুন ছেছন',
    settings: 'ছেটিংছ',
    sidebar: 'ছাইডবাৰ',
    fileBrowser: 'ফাইল ব্ৰাউজাৰ',
    layoutEditor: 'লেআউট সম্পাদক',
    skills: 'দক্ষতা',
    cron: 'নিৰ্ধাৰিত কাৰ্য',
    profiles: 'প্রোফাইল',
    agents: 'এজেন্টসমূহ',
    artifacts: 'আর্টিফ্যাক্টসমূহ',
    keybinds: 'কীবৰ্ড চমুপথ',
    about: 'OpenAmer সম্পৰ্কে',
    search: 'অনুসন্ধান',
    language: 'ভাষা',
    theme: 'থীম',
    themeLight: 'পোহৰ',
    themeDark: 'আন্ধাৰ',
    themeSystem: 'সিস্টেম'
  }
})
