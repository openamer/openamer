import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// yi — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const yi = defineLocale({
  common: {
    apply: 'אָנווענדן',
    back: 'צוריק',
    save: 'אויפֿהיטן',
    saving: 'היט אויף…',
    cancel: 'אָפּזאָגן',
    change: 'ענדערן',
    choose: 'אויסקלייבן',
    clear: 'ליידיקן',
    close: 'פֿאַרמאַכן',
    collapse: 'אַרײַנציען',
    confirm: 'באַשטעטיקן',
    connect: 'פֿאַרבינדן',
    connecting: 'פֿאַרבינדונג…',
    continue: 'ממשיך זיין',
    copied: 'אָפּגעשריבן',
    copy: 'אָפּשרײַבן',
    copyFailed: 'אָפּשרײַבן איז דורכגעפֿאַלן',
    delete: 'אויסמעקן',
    docs: 'דאָקומענטן',
    done: 'פֿאַרטיק',
    error: 'טעות',
    expand: 'אויסציען',
    failed: 'דורכגעפֿאַלן',
    formatJson: 'פֿאָרמאַטירן JSON',
    free: 'פֿרײַ',
    loading: 'לאָדט…',
    notSet: 'נישט באַשטימט',
    refresh: 'דערפֿרישן',
    remove: 'אַוועקנעמען',
    replace: 'פֿאַרבײַטן',
    retry: 'נאָכאַמאָל פּרוּוון',
    run: 'אויספֿירן',
    send: 'שיקן',
    set: 'באַשטימען',
    skip: 'אויסלאָזן',
    update: 'דערהײַנטיקן',
    tryHint: term => `פּרוּווט “${term}”`,
    on: 'אַקטיוו',
    off: 'אָפּגעשטעלט'
  },
  fileMenu: {
    revealFinder: 'ווײַזן אין Finder',
    revealExplorer: 'ווײַזן אין פֿײַלן־אויספֿירער',
    revealFileManager: 'עפֿענען דעם פּאַפּקע וואָס ענטהאַלט דאָס',
    revealInSidebar: 'ווײַזן אין דער פֿײַלן־לײַסטע',
    copyPath: 'אָפּשרײַבן דעם וועג',
    copyRelativePath: 'אָפּשרײַבן דעם רעלאַטיוון וועג',
    rename: 'באַנייען…',
    delete: 'אויסמעקן',
    renameTitle: 'באַנייען',
    renameLabel: 'נײַער נאָמען',
    deleteTitle: name => `אויסמעקן ${name}?`,
    deleteBody: 'ער וועט געלייגט ווערן אין אָפּפֿאַל — איר קענט אים דאָ צוריקבאַקומען.',
    pathCopied: 'וועג אָפּגעשריבן'
  },
  boot: {
    ready: 'OpenAmer Desktop איז גרייט',
    desktopBootFailedWithMessage: message => `דער אויפֿשטאַנד פֿון Desktop איז דורכגעפֿאַלן: ${message}`,
    steps: {
      connectingGateway: 'פֿאַרבינדונג צו דעם Desktop־שער',
      loadingSettings: 'לאָדן די OpenAmer־איינשטעלונגען',
      loadingSessions: 'לאָדן די לעצטע סעסיעס',
      startingDesktopConnection: 'אָנהייבן די Desktop־פֿאַרבינדונג',
      startingOpenAmerDesktop: 'אָנהייבן OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'דער הינטערגרונט־פּראָצעס פֿון OpenAmer איז אַרויס.',
      backgroundExitedDuringStartup: 'דער הינטערגרונט־פּראָצעס פֿון OpenAmer איז אַרויס בעת דעם אָנהייב.',
      backendStopped: 'דער סערווירער איז אָפּגעשטעלט געוואָרן',
      desktopBootFailed: 'דער אויפֿשטאַנד פֿון Desktop איז דורכגעפֿאַלן',
      gatewayConnectionLost: 'פֿאַרבינדונג צו דעם שער פֿאַרלאָרן',
      gatewaySignInRequired: 'פֿאַרבינדונג צו דעם שער פֿאָדערט אַרײַנלאָגירן',
      ipcBridgeUnavailable: 'די IPC־בריק פֿון Desktop איז נישט פֿאַראַן.'
    },
    failure: {
      title: 'OpenAmer האָט נישט געקענט אָנהייבן',
      description:
        'דער הינטערגרונט־שער איז נישט אַרויף. פּרוּווט איינעם פֿון די אָפּטראָגן אונטן. גאָרנישט דאָ מעקט נישט אויס אייערע שמועסן אָדער איינשטעלונגען.',
      remoteTitle: 'פֿאַרבינדונג צו דעם ווײַטן שער פֿאָדערט אַרײַנלאָגירן',
      remoteDescription:
        'אייער סעסיע מיטן ווײַטן שער איז אָפּגעלאָפֿן. פֿאַרבינדט זיך ווידער צו באַשטעטיקן. גאָרנישט דאָ מעקט נישט אויס אייערע שמועסן אָדער איינשטעלונגען.',
      retry: 'נאָכאַמאָל פּרוּוון',
      repairInstall: 'פֿאַרריכטן די אינסטאַלאַציע',
      useLocalGateway: 'באַנוצן דעם לאָקאַלן שער',
      gatewaySettings: 'שער־איינשטעלונגען',
      back: 'צוריק',
      openLogs: 'עפֿענען די פּראָטאָקאָלן',
      repairHint:
        'די פֿאַרריכטונג פֿירט ווידער אויס דעם אינסטאַלירער און קען דויערן עטלעכע מינוט אויף אַ נײַער מאַשין.',
      remoteSignInHint: signInLabel =>
        `שרײַבט אויס די געהיטענע ווײַטע בראַוזער־סעסיע, דערנאָך עפֿענט ${signInLabel}. באַנוצט דעם לאָקאַלן שער צו ווײַטערן מיטן איינגעבויעטן סערווירער.`,
      signOutAndSignIn: 'אויסשרײַבן און פֿאַרבינדן זיך',
      remoteFailureHint:
        'פּרוּווט די שער־URL און די פֿאַרבינדונג אין די שער־איינשטעלונגען, אָדער ווײַטערט מיטן לאָקאַלן שער.',
      hideRecentLogs: 'באַהאַלטן די לעצטע פּראָטאָקאָלן',
      showRecentLogs: 'ווײַזן די לעצטע פּראָטאָקאָלן',
      signedInTitle: 'פֿאַרבונדן',
      signedInMessage: 'פֿאַרבינדונג ווידער מיטן ווײַטן שער…',
      signInIncompleteTitle: 'אומפֿאַרענדיקטע פֿאַרבינדונג',
      signInIncompleteMessage:
        'דאָס פֿענצטער פֿון אַרײַנלאָגירן האָט זיך פֿאַרמאַכט פֿאַר דער פֿאַרענדיקונג פֿון דער אויטענטיפֿיקאַציע.',
      signInFailed: 'די פֿאַרבינדונג איז דורכגעפֿאַלן',
      signInToRemoteGateway: 'פֿאַרבינדן זיך צום ווײַטן שער',
      signInWithProvider: provider => `פֿאַרבינדן זיך מיט ${provider}`,
      identityProvider: 'אייער אידענטיטעט־פֿאַרזאָרגער'
    }
  },
  notifications: {
    region: 'מעלדונגען',
    hide: 'באַהאַלטן',
    show: 'ווײַזן',
    more: count => `${count} נאָך ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'אויסליידיקן אַלץ',
    dismiss: 'אָפּוואַרפֿן די מעלדונג',
    details: 'פּרטים',
    copyDetail: 'אָפּשרײַבן דעם פּרט',
    copyDetailFailed: 'נישט געקענט אָפּשרײַבן דעם פּרט פֿון דער מעלדונג',
    backendOutOfDateTitle: 'אַלטער סערווירער',
    backendOutOfDateMessage:
      'אייער OpenAmer־סערווירער איז עלטער ווי די ווערסיע פֿון Desktop און קען נישט אַרבעטן ריכטיק. דערהײַנטיקט אים צו פֿאַראייניקן.',
    installMethodUnsupportedTitle: 'אומגעשטיצטער אינסטאַלאַציע־אופֿן',
    updateOpenAmer: 'דערהײַנטיקן OpenAmer',
    updateReadyTitle: 'דערהײַנטיקונג גרייט',
    updateReadyMessage: count => `${count} נײַע ענדערונג ${count === 1 ? '' : 's'} פֿאַראַן.`,
    seeWhatsNew: 'זען וואָס איז נײַ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT דאַרף ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs האָט אָפּגעוואָרפֿן דעם API־שליסל (401).',
      gatewayAuthFailed: 'די אויטענטיפֿיקאַציע פֿון שער איז דורכגעפֿאַלן — פּרוּווט אייער API_SERVER_KEY.',
      methodNotAllowed:
        'דער Desktop־סערווירער האָט אָפּגעוואָרפֿן די בקשה (405 Method Not Allowed). פּרוּווט אָנהייבן OpenAmer Desktop פֿון נײַ.',
      microphonePermission: 'די רשות פֿאַרן מיקראָפֿאָן איז אָפּגעוואָרפֿן.',
      openaiRejectedApiKey: 'OpenAI האָט אָפּגעוואָרפֿן דעם API־שליסל.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI האָט אָפּגעוואָרפֿן דעם API־שליסל (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS דאַרף VOICE_TOOLS_OPENAI_KEY אָדער OPENAI_API_KEY.'
    },
    voice: {
      configureSpeechToText: 'באַשטימט די רעדע־צו־טעקסט אַרבעט צו באַנוצן דעם קול־מאָדוס.',
      couldNotStartSession: 'נישט געקענט אָנהייבן די קול־סעסיע',
      microphoneAccessDenied: 'צוטריט צום מיקראָפֿאָן אָפּגעוואָרפֿן.',
      microphoneConstraintsUnsupported: 'דאָס געצייג שטיצט נישט די מיקראָפֿאָן־באַגרענענישן.',
      microphoneFailed: 'דער מיקראָפֿאָן איז דורכגעפֿאַלן',
      microphoneInUse: 'דער מיקראָפֿאָן ווערט שוין באַנוצט פֿון אַן אַנדער אַפּ.',
      microphonePermissionDenied: 'די רשות פֿאַרן מיקראָפֿאָן איז אָפּגעוואָרפֿן.',
      microphoneStartFailed: 'נישט געקענט אָנהייבן די מיקראָפֿאָן־אויפֿנאַמע.',
      microphoneUnsupported: 'די לויפֿנדיקע פֿאָרמונג שטיצט נישט קיין מיקראָפֿאָן־אויפֿנאַמע.',
      noMicrophone: 'קיין מיקראָפֿאָן נישט געפֿונען.',
      noSpeechDetected: 'קיין רעדע נישט דערקענט',
      playbackFailed: 'אָפּשפּילן פֿון קול איז דורכגעפֿאַלן',
      recordingFailed: 'קול־אויפֿנאַמע איז דורכגעפֿאַלן',
      transcriptionFailed: 'רעדע־טראַנסקריפּציע איז דורכגעפֿאַלן',
      transcriptionUnavailable: 'רעדע־טראַנסקריפּציע איז נאָך נישט פֿאַראַן.',
      tryRecordingAgain: 'פּרוּווט ווידער אויפֿנעמען.',
      unavailable: 'קול נישט פֿאַראַן'
    },
    native: {
      approvalTitle: 'באַשטעטיקונג נויטיק',
      approveAction: 'באַשטעטיקן',
      rejectAction: 'אָפּוואַרפֿן',
      inputTitle: 'ענטפֿער נויטיק',
      inputBody: 'OpenAmer וואַרט אויף אייער ענטפֿער.',
      turnDoneTitle: 'OpenAmer האָט פֿאַרענדיקט',
      turnDoneBody: 'דער ענטפֿער איז גרייט.',
      turnErrorTitle: 'דער איבערגאַנג איז דורכגעפֿאַלן',
      backgroundDoneTitle: 'די הינטערגרונט־אַרבעט איז פֿאַרטיק',
      backgroundFailedTitle: 'די הינטערגרונט־אַרבעט איז דורכגעפֿאַלן',
      creditsTitle: 'קרעדיטן'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `סאָפֿטווער־רינדערונג אַקטיוו — ווײַטער עקראַן דערקענט (${reason}). GPU־באַשווינדיקונג איז אָפּגעשטעלט צו פֿאַרמיידן צעשפּאַלטונג.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer־קרעדיטן פֿאַרנוצט',
    titleProvider: provider => `קרעדיטן פֿאַרנוצט — ${provider}`,
    fallbackMessage: 'אייער קאָנטאָ האָט נישט מער קרעדיטן. לייגט צו מער צו ממשיך זיין.',
    openBilling: 'עפֿענען אָפּרעכענונג',
    addCredits: 'צולייגן קרעדיטן',
    dismiss: 'אָפּוואַרפֿן'
  },
  titlebar: {
    hideSidebar: 'באַהאַלטן די זײַט־לײַסטע',
    showSidebar: 'ווײַזן די זײַט־לײַסטע',
    search: 'זוכן',
    searchTitle: 'זוכן אין סעסיעס, אַנזיכטן און אַקציעס',
    swapSidebarSides: 'פֿאַרבײַטן די זײַטן פֿון דער לײַסטע',
    swapSidebarSidesTitle: 'פֿאַרבײַטן די זײַטן פֿון סעסיעס און פֿײַלן־נאַוויגאַציע',
    hideRightSidebar: 'באַהאַלטן די רעכטע זײַט־לײַסטע',
    showRightSidebar: 'ווײַזן די רעכטע זײַט־לײַסטע',
    muteHaptics: 'אָפּשטעלן וויבראַציעס',
    unmuteHaptics: 'צוריקשאַלטן וויבראַציעס',
    openSettings: 'עפֿענען איינשטעלונגען',
    openStarmap: 'עפֿענען די זכּרון־גראַפֿיק',
    openKeybinds: 'קלאַוויאַטור־קירצלעך',
    layoutEditor: 'אויסלייג־רעדאַקטאָר',
    layoutEditorTitle: 'אויסלייג־רעדאַקטאָר — ⌘-קליק שטעלט צוריק דעם אויסלייג',
    minimize: 'מינימיזירן',
    maximize: 'מאַקסימיזירן',
    closeWindow: 'פארמאכן'
  },
  keybinds: {
    title: 'קלאַוויאַטור־קירצלעך',
    subtitle: open => `קליקט אויף אַ קירצל צו ענדערן אים · ${open} עפֿענט דעם פּאַנעל ווידער.`,
    search: 'זוכן קירצלעך…',
    rebind: 'ענדערן',
    reset: 'צוריקשטעלן אויפֿן פֿאַרבאַשטימטן',
    resetAll: 'צוריקשטעלן אַלץ',
    pressKey: 'דריקט אַ קלאַוויש…',
    set: 'באַשטימט',
    conflictWith: label => `אויך פֿאַרבונדן מיט “${label}”`,
    categories: {
      composer: 'רעדאַקטאָר',
      profiles: 'פּראָפֿילן',
      session: 'סעסיע',
      navigation: 'נאַוויגאַציע',
      view: 'אַנזיכט'
    },
    actions: {
      'keybinds.openPanel': 'עפֿענען קלאַוויאַטור־קירצלעך',
      'nav.commandPalette': 'עפֿענען די באַפֿעלן־פּאַליטרע',
      'nav.commandCenter': 'עפֿענען דאָס באַפֿעלן־צענטער',
      'nav.settings': 'עפֿענען איינשטעלונגען',
      'nav.profiles': 'עפֿענען פּראָפֿילן',
      'nav.skills': 'עפֿענען פֿעיִקייטן',
      'nav.messaging': 'עפֿענען מעלדונגען',
      'nav.artifacts': 'עפֿענען אַרטעפֿאַקטן',
      'nav.cron': 'עפֿענען פּלאַנירטע אַרבעטן',
      'nav.agents': 'עפֿענען אַגענטן',
      'session.new': 'נײַע סעסיע',
      'session.newTab': 'נײַע סעסיע־טאַב',
      'session.newWindow': 'נײַ פֿענצטער',
      'session.next': 'קומענדיקע סעסיע',
      'session.prev': 'פֿריִערדיקע סעסיע',
      'session.slot.1': 'גיין צו סעסיע 1',
      'session.slot.2': 'גיין צו סעסיע 2',
      'session.slot.3': 'גיין צו סעסיע 3',
      'session.slot.4': 'גיין צו סעסיע 4',
      'session.slot.5': 'גיין צו סעסיע 5',
      'session.slot.6': 'גיין צו סעסיע 6',
      'session.slot.7': 'גיין צו סעסיע 7',
      'session.slot.8': 'גיין צו סעסיע 8',
      'session.slot.9': 'גיין צו סעסיע 9',
      'session.focusSearch': 'זוכן אין סעסיעס',
      'session.togglePin': 'אָנהעפֿטן / אָפּהעפֿטן די אַקטיווע סעסיע',
      'workspace.newWorktree': 'נײַער אַרבעטסצווייג',
      'composer.focus': 'שטעלן דעם פֿאָקוס אויפֿן רעדאַקטאָר',
      'composer.modelPicker': 'עפֿענען די מאָדעל־אויסוואַל',
      'composer.voice': 'אָנהייבן / ענדיקן די קול־שמועס',
      'view.toggleSidebar': 'באַהאַלטן/ווײַזן די סעסיע־לײַסטע',
      'view.toggleRightSidebar': 'באַהאַלטן/ווײַזן די פֿײַלן־נאַוויגאַציע',
      'view.toggleReview': 'באַהאַלטן/ווײַזן דעם איבערקוק־פּאַנעל',
      'view.showFiles': 'ווײַזן די פֿײַלן־נאַוויגאַציע',
      'view.showTerminal': 'באַהאַלטן/ווײַזן דעם טערמינאַל',
      'view.newTerminal': 'נײַער טערמינאַל',
      'view.nextTerminal': 'קומענדיקער טערמינאַל',
      'view.prevTerminal': 'פֿריִערדיקער טערמינאַל',
      'view.closeTerminal': 'פֿאַרמאַכן דעם טערמינאַל',
      'view.terminalSelection': 'שיקן די אויסוואַל פֿונעם טערמינאַל צום רעדאַקטאָר',
      'view.closeTab': 'פֿאַרמאַכן דעם טאַב',
      'view.reopenTab': 'ווידער עפֿענען דעם פֿאַרמאַכטן טאַב',
      'view.flipPanes': 'פֿאַרבײַטן די זײַטן פֿון דער לײַסטע',
      'appearance.toggleMode': 'פֿאַרבײַטן ליכטיק / טונקל',
      'profile.default': 'גיין צום פֿאַרבאַשטימטן פּראָפֿיל',
      'profile.switch.1': 'גיין צום פּראָפֿיל 1',
      'profile.switch.2': 'גיין צום פּראָפֿיל 2',
      'profile.switch.3': 'גיין צום פּראָפֿיל 3',
      'profile.switch.4': 'גיין צום פּראָפֿיל 4',
      'profile.switch.5': 'גיין צום פּראָפֿיל 5',
      'profile.switch.6': 'גיין צום פּראָפֿיל 6',
      'profile.switch.7': 'גיין צום פּראָפֿיל 7',
      'profile.switch.8': 'גיין צום פּראָפֿיל 8',
      'profile.switch.9': 'גיין צום פּראָפֿיל 9',
      'profile.switch.10': 'גיין צום פּראָפֿיל 10',
      'profile.switch.11': 'גיין צום פּראָפֿיל 11',
      'profile.switch.12': 'גיין צום פּראָפֿיל 12',
      'profile.switch.13': 'גיין צום פּראָפֿיל 13',
      'profile.switch.14': 'גיין צום פּראָפֿיל 14',
      'profile.switch.15': 'גיין צום פּראָפֿיל 15',
      'profile.switch.16': 'גיין צום פּראָפֿיל 16',
      'profile.switch.17': 'גיין צום פּראָפֿיל 17',
      'profile.switch.18': 'גיין צום פּראָפֿיל 18',
      'profile.next': 'קומענדיקער פּראָפֿיל',
      'profile.prev': 'פֿריִערדיקער פּראָפֿיל',
      'profile.toggleAll': 'באַהאַלטן/ווײַזן די אַלע־פּראָפֿילן אַנזיכט',
      'profile.create': 'שאַפֿן אַ פּראָפֿיל',
      'composer.send': 'שיקן די מעלדונג',
      'composer.newline': 'אַרײַנשטעלן אַ נײַע שורה',
      'composer.steer': 'ריכטן דעם לויפֿנדיקן איבערגאַנג',
      'composer.queue': 'שטעלן די מעלדונג אין דער רייע',
      'composer.sendQueued': 'שיקן דעם קומענדיקן איבערגאַנג אין דער רייע',
      'composer.mention': 'באַציטירן פֿײַלן, פּאַפּקעס, URL־ן',
      'composer.slash': 'באַפֿעלן־פּאַליטרע מיט /',
      'composer.help': 'גיך־הילף',
      'composer.history': 'דרייען דעם פּאָפּאָווער / די היסטאָריע',
      'composer.cancel': 'פֿאַרמאַכן דעם פּאָפּאָווער · אָפּזאָגן דעם לויף'
    }
  },
  language: {
    label: 'שפּראַך',
    description: 'קליקט די שפּראַך פֿון דער Desktop־אינטערפֿייס.',
    saving: 'היט אויף די שפּראַך…',
    saveError: 'דערהײַנטיקן פֿון דער שפּראַך איז דורכגעפֿאַלן',
    switchTo: 'ענדערן שפּראַך',
    searchPlaceholder: 'זוכן שפּראַכן…',
    noResults: 'קיין שפּראַך נישט געפֿונען'
  },
  settings: {
    closeSettings: 'פֿאַרמאַכן איינשטעלונגען',
    exportConfig: 'עקספּאָרטירן די קאָנפֿיגוראַציע',
    importConfig: 'אימפּאָרטירן די קאָנפֿיגוראַציע',
    resetToDefaults: 'צוריקשטעלן צו די פֿאַרבאַשטימטע ווערטן',
    resetConfirm: 'צוריקשטעלן אַלע איינשטעלונגען צו די פֿאַרבאַשטימטע ווערטן פֿון OpenAmer?',
    exportFailed: 'דער עקספּאָרט איז דורכגעפֿאַלן',
    resetFailed: 'דאָס צוריקשטעלן איז דורכגעפֿאַלן',
    nav: {
      providers: 'פֿאַרזאָרגער',
      providerAccounts: 'קאָנטאָס',
      providerApiKeys: 'API־שליסלען',
      providerCustomEndpoints: 'אייגענע ענדפּוינטן',
      gateway: 'שער',
      apiKeys: 'געצייג און שליסלען',
      keybinds: 'קלאַוויאַטור־קירצלעך',
      keysTools: 'געצייג',
      keysSettings: 'איינשטעלונגען',
      mcp: 'MCP',
      archivedChats: 'אַרכיווירטע שמועסן',
      about: 'וועגן',
      billing: 'אָפּרעכענונג',
      notifications: 'מעלדונגען',
      plugins: 'פּלוגינען',
      groups: {
        chat: 'שמועס און ענטפֿערס',
        connect: 'צוטריט און שליסלען',
        behavior: 'אויפֿפֿיר',
        surface: 'אינטערפֿייס',
        system: 'סיסטעם'
      },
      appearanceViews: {
        display: 'אַנצייג',
        language: 'שפּראַך',
        pet: 'באַגלייטער',
        theme: 'טעמע'
      },
      modelViews: {
        main: 'הויפּט־מאָדעל',
        fallback: 'צוריקפֿאַל־מאָדעלן',
        auxiliary: 'הילפֿס־מאָדעלן',
        subagents: 'אונטער־אַגענטן',
        moa: 'מישונג פֿון אַגענטן'
      }
    },
    plugins: {
      title: 'Desktop־פּלוגינען',
      blurb:
        'אינטערפֿייס־פֿאַרברייטונגען וואָס ווערן געלאָדן אין דער אַפּ — איינגעבויט אין דער ווערסיע, אָדער געלייגט אין דעם desktop-plugins פּאַפּקע (אַרײַנגערעכנט די וואָס OpenAmer שרײַבט). אָפּשטעלן לאָדט זיי באַלד אָפּ און איבערלעבט אַ ווידער־אָנהייב.',
      count: n => `${n} אינסטאַלירט`,
      openFolder: 'עפֿענען דעם פּלוגין־פּאַפּקע',
      rescan: 'ווידער סרקענען',
      reveal: 'ווײַזן אין פֿײַלן־פֿירער',
      enable: 'אַקטיווירן',
      disable: 'אָפּשטעלן',
      failed: 'דורכגעפֿאַלן',
      empty: 'נאָך קיין Desktop־פּלוגין נישט אינסטאַלירט.',
      kinds: {
        bundled: 'איינגעבויט',
        disk: 'אויף דיסק',
        runtime: 'אין לויפֿנדיקער צײַט'
      },
      manage: 'פירן אַגענט-פּלאַגינס'
    },
    notifications: {
      title: 'מעלדונגען',
      intro:
        'נאַטיווע Desktop־מעלדונגען, אַנדערש פֿון די אינלייג־טאָסטן. זיי זענען לאָקאַל צום געצייג — יעדער קאָמפּיוטער האָט זיינע אייגענע איינשטעלונגען.',
      enableAll: 'אַקטיווירן מעלדונגען',
      enableAllDesc: 'הויפּט־שלטער. שטעלט אים אָפּ צו פֿאַרשטומען אַלע מעלדונגען אונטן.',
      focusedHint: 'ענדיקונג־אָנזאָגן צינדן זיך נאָר ווען OpenAmer איז אין הינטערגרונט.',
      kinds: {
        approval: {
          label: 'באַשטעטיקונג נויטיק',
          description: 'אַ באַפֿעל וואַרט איר זאָלט באַשטעטיקן אָדער אָפּוואַרפֿן.'
        },
        input: {
          label: 'ענטפֿער נויטיק',
          description: 'OpenAmer האָט געפֿרעגט אַ פֿראַגע אָדער דאַרף אַ געהיימען וואָרט.'
        },
        turnDone: {
          label: 'ענטפֿער גרייט',
          description: 'אַן איבערגאַנג איז פֿאַרענדיקט געוואָרן בעת OpenAmer איז געווען אין הינטערגרונט.'
        },
        turnError: {
          label: 'דער איבערגאַנג איז דורכגעפֿאַלן',
          description: 'אַן איבערגאַנג איז פֿאַרענדיקט מיט אַ טעות.'
        },
        backgroundDone: {
          label: 'די הינטערגרונט־אַרבעט איז פֿאַרטיק',
          description: 'אַ הינטערגרונט־טערמינאַל־באַפֿעל איז פֿאַרענדיקט.'
        },
        credits: {
          label: 'קרעדיט־אָנזאָגן',
          description: 'דער צוטריט צו קרעדיטן איז אָפּגעשטעלט אָדער צוריקגעשטעלט.'
        }
      },
      test: 'שיקן אַ פּרובירמעלדונג',
      testTitle: 'OpenAmer',
      testBody: 'די מעלדונגען אַרבעטן.',
      testSent:
        'פּרוּווע געשיקט. אויב גאָרנישט דערשיינט זיך, פּרוּווט די מעלדונג־רשות פֿון אייער סיסטעם און Focus / Do Not Disturb.',
      testUnsupported: 'דאָס סיסטעם שטיצט נישט נאַטיווע מעלדונגען.',
      completionSoundTitle: 'ענדיקונג־קלאַנג',
      completionSoundDesc: 'קלינגען ווען אַן אַגענט־איבערגאַנג ענדיקט זיך. קליקט אַ פֿאַרבאַשטימטן און הערט אים דאָ.',
      completionSoundPreview: 'הערן'
    },
    sections: {
      model: 'מאָדעל',
      chat: 'שמועס',
      appearance: 'אויסזען',
      workspace: 'אַרבעטספּלאַץ',
      safety: 'זיכערקייט',
      memory: 'זכּרון און קאָנטעקסט',
      voice: 'קול',
      advanced: 'פֿאָרגעשריטן'
    },
    searchPlaceholder: {
      about: 'וועגן OpenAmer Desktop',
      config: 'זוכן אין איינשטעלונגען...',
      gateway: 'פֿאַרבינדונג צום שער...',
      keys: 'זוכן API־שליסלען...',
      mcp: 'זוכן MCP־סערווירער...',
      sessions: 'זוכן אין אַרכיווירטע סעסיעס...'
    },
    modeOptions: {
      light: {
        label: 'ליכטיק',
        description: 'ליכטיקע Desktop־אייבערפֿלאַך'
      },
      dark: {
        label: 'טונקל',
        description: 'אַרבעטספּלאַץ אָן בליִענדיקייט'
      },
      system: {
        label: 'סיסטעם',
        description: 'נאָכגיין דעם סיסטעם־אויסזען'
      }
    },
    appearance: {
      title: 'אויסזען',
      intro:
        'דאָס זענען נאָר Desktop־וויזועלע פּרעפֿערענצן. דער מאָדוס קאָנטראָלירט די ליכטיקייט; דער טעמע קאָנטראָלירט די אַקצענט־פּאַליטרע און דעם שמועס־סטיל.',
      colorMode: 'קאָליר־מאָדוס',
      colorModeDesc: 'קליקט אַ פֿעסטן מאָדוס אָדער לאָזט OpenAmer נאָכגיין אייער סיסטעם.',
      toolViewTitle: 'אַנזיכט פֿון געצייג־אויפֿרופֿן',
      toolViewDesc:
        'Product פֿלאַכט די רוי דאַטן פֿון די געצייג; Technical ווײַזט דעם גאַנצן אַרײַנגאַנג און אַרויסגאַנג.',
      uiScaleTitle: 'אינטערפֿייס־סקאַלע',
      uiScaleDesc: (percent: number) =>
        `פֿאַרגרעסערט טעקסט און קאָנטראָלן אין דער גאַנצער אַפּ. Cmd/Ctrl מיט +, - און 0 אַרבעט אויך. איצטיק: ${percent}%.`,
      translucencyTitle: 'דורכזיכטיקייט פֿונעם פֿענצטער',
      translucencyDesc: 'זעט אייער ארבעטספּלאַץ דורך דעם גאַנצן פֿענצטער. נאָר macOS און Windows.',
      backdropTitle: 'הינטערגרונט פֿונעם שמועס',
      backdropDesc: 'דאָס שטילע סטאַטוע־בילד הינטער דעם שמועס.',
      embedsTitle: 'אַרײַנגעלייגטע אין דער שורה',
      embedsDesc:
        'רײַכע פֿאָרויסקוקן געלאָדן פֿון דריטע פּלאַצן (YouTube, X, …). Ask ווײַזט אַ ליידיקן אָרט ביז איר דערלויבט יעדן; Always לאָדט זיי אויטאָמאַטיש; Off ווײַזט פּשוטע לינקען.',
      embedsAsk: 'פֿרעגן',
      embedsAlways: 'שטענדיק',
      embedsOff: 'אָפּגעשטעלט',
      embedsReset: (count: number) => `צוריקשטעלן ${count} allowed ${count === 1 ? 'service' : 'services'}`,
      product: 'פּראָדוקט',
      productDesc: 'פֿרײַנדלעכע געצייג־אַקטיוויטעט מיט קורצע סיכומים.',
      technical: 'טעכניש',
      technicalDesc: 'שליסט איין די רוי אַרגומענטן און רעזולטאַטן פֿון די געצייג און נידעריקע פּרטים.',
      themeTitle: 'טעמע',
      themeDesc: 'נאָר Desktop־פּאַליטרע. דער אויסגעקליבענער מאָדוס ווערט געלייגט דערויף.',
      themeProfileNote: profile => `געהיט פֿאַרן פּראָפֿיל ${profile} — יעדער פּראָפֿיל האָט זיין אייגענע טעמע.`,
      installTitle: 'אינסטאַלירן פֿון VS Code',
      installDesc:
        'לייגט אַרײַן אַ Marketplace־פֿאַרברייטונג־ID (למשל dracula-theme.theme-dracula) צו פֿאַרוואַנדלען זיין קאָליר־טעמע אין אַ Desktop־פּאַליטרע.',
      installPlaceholder: 'אַרויסגעבער.פֿאַרבּאַנד',
      installButton: 'אינסטאַלירן',
      installing: 'אינסטאַלירט…',
      installError: 'נישט געקענט אינסטאַלירן די טעמע.',
      installed: name => `אינסטאַלירט “${name}”.`,
      removeTheme: 'אַוועקנעמען די טעמע',
      importedBadge: 'אימפּאָרטירט',
      pet: {
        title: 'חיה',
        intro:
          'באַשטימט אַ באַלעבאָס־חיה פֿון petdex וואָס שוועבט אויף דער אַפּ און רעאַגירט אויף וואָס OpenAmer טוט — עס לויפֿט בשעת געצייג אַרבעטן, פֿײַערט בײַ הצלחה, און אָנקלאָגט זיך בײַ טעותן.',
        restartHint:
          'די חיות דאַרפֿן אַ גיכן ווידער־אָנהייב — די לויפֿנדיקע אַפּ איז אַרויף פֿאַר דער פֿונקציע. פֿאַרמאַכט און עפֿענט OpenAmer ווידער, דערנאָך קומט צוריק אַהער.',
        on: 'אַקטיוו',
        off: 'אָפּגעשטעלט',
        scaleTitle: 'גרייס',
        scaleDesc: 'ענדערן די גרייס פֿון דער שוועבנדיקער חיה. ווערט אוממיטעלט איבעראַל אָנווענדיקט.',
        roamTitle: 'אַרומרינגלען',
        roamDesc: 'לאָזט די חיה אַרומרינגלען דאָס פֿענצטער אַליין ווען זי איז אומאַקטיוו.',
        chooseTitle: 'אויסקלייבן אַ חיה',
        chooseDesc: 'קליקט איינעם — ער ווערט אינסטאַלירט (אויב נייטיק) און אַקטיווירט.',
        searchPlaceholder: 'זוכן חיות…',
        unreachable:
          'נישט געקענט דערגרייכן די petdex־גאַלעריע. פּרוּווט אייער פֿאַרבינדונג און עפֿענט דעם בלאַט ווידער.',
        noMatch: query => `קיין חיה פּאַסט נישט צו "${query}".`,
        installedTag: 'אינסטאַלירט',
        generatedTag: 'דערצייגט',
        countCapped: (cap, total) => `ווײַזט ${cap} פֿון ${total} — שרײַבט צו באַגרענעצן.`,
        count: n => `${n} כאָומאַץ${n === 1 ? '' : 's'}.`,
        uninstall: name => `אָפּאינסטאַלירן ${name}`,
        delete: name => `אויסמעקן ${name}`,
        deleteTitle: name => `אויסמעקן ${name}?`,
        deleteBody: 'דאָס מעקט אויס די חיה סופֿיקע — מען קען זי נישט ווידער אינסטאַלירן.',
        deleteConfirm: 'אויסמעקן',
        rename: name => `באַנייען ${name}`,
        renameTitle: 'באַנייען די חיה',
        renamePlaceholder: 'גיט אַ נאָמען צו אייער חיה',
        renameSave: 'אויפֿהיטן',
        exportPet: name => `עקספּאָרטירן ${name}`,
        adoptFailed: slug => `נישט געקענט אָננעמען ${slug}`,
        uninstallFailed: slug => `נישט געקענט אָפּאינסטאַלירן ${slug}`,
        renameFailed: slug => `נישט געקענט באַנייען ${slug}`,
        exportFailed: slug => `נישט געקענט עקספּאָרטירן ${slug}`,
        noneAvailable: 'קיין חיה נישט פֿאַראַן צו אַקטיווירן איצט.',
        turnOnFailed: 'נישט געקענט אַקטיווירן די חיה.',
        turnOffFailed: 'נישט געקענט אָפּשטעלן די חיה.'
      },
      themeDescriptions: {
        cyberpunk: 'ניאָן גרין אויף שוואַרץ — מאַטריקס טערמינאַל',
        ember: 'וואַרמע קרימזאָן און בראָנז — פֿאָרגע־פֿיל',
        midnight: 'טיף בלוי־וויאָלעט מיט קילע אַקצענטען',
        mono: 'ריין גרייסקייל — מינימאַל און פֿאָקוסירט',
        openamer: 'גלאָס נייטראַלען מיט OpenAmer בלויע אַקצענטען',
        'openamer-2026': 'נייטראלע גרייז, אקציעס קרוב לשחור, פיל-קאמפאזער — דער 2026 סטאנדארט',
        slate: 'קול סלייט בלו — פוקוסט דעוועלאפער טעמא',
        'openamer-2027': 'שיכטיקע פּאַפּיר־לייַוואַנט, אָבסידיאַן־טונקל, איין בלויער סיגנאַל — דער 2027 סטאַנדאַרד'
      },
      themeSearchPlaceholder: 'זוכט אייערע טעמעס אדער דעם VS Code Marketplace…',
      themeMarketplaceTag: 'פון VS Code Marketplace'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer דעסקטאָפּ',
      version: value => `ווערסיע ${value}`,
      versionUnavailable: 'ווערסיע נישט פֿאַראַן',
      updates: 'דערהײַנטיקונגען',
      checkNow: 'איצט פּרוּוון',
      checking: 'פּרוּווט…',
      seeWhatsNew: 'זען וואָס איז נײַ',
      updateNow: 'איצט דערהײַנטיקן',
      releaseNotes: 'ווערסיע־באַמערקונגען',
      onLatest: 'איר האָט די נײַסטע ווערסיע.',
      installing: 'אַ דערהײַנטיקונג ווערט אינסטאַלירט.',
      cantUpdate: 'די ווערסיע קען זיך נישט דערהײַנטיקן פֿון אין דער אַפּ.',
      cantReach: 'מיר קענען נישט דערגרייכן דעם דערהײַנטיקונג־סערווירער.',
      tapCheck: 'קליקט "איצט פּרוּוון" צו זוכן דערהײַנטיקונגען.',
      updateReady: count => `אַ נײַע דערהײַנטיקונג איז גרייט (${count} ענדערונג ${count === 1 ? '' : 's'} אַרײַן).`,
      lastChecked: age => `לעצטע פּרוּוונג ${age}`,
      justNowSuffix: ' · איצט',
      automaticUpdates: 'אויטאָמאַטישע דערהײַנטיקונגען',
      automaticUpdatesDesc:
        'OpenAmer פּרוּווט דערהײַנטיקונגען אויטאָמאַטיש אין הינטערגרונט און מעלדט ווען איינע איז גרייט.',
      branchCommit: (branch, commit) => `צווייג ${branch} · קאָמיט ${commit}`,
      never: 'קיינמאָל',
      justNow: 'איצט',
      minAgo: count => `${count} מין צוריק`,
      hoursAgo: count => `${count} שעה צוריק`,
      daysAgo: count => `${count} טעג צוריק`
    },
    config: {
      none: 'קיין',
      noneParen: '(קיין)',
      builtinOnly: 'נאָר איינגעבויט',
      notSet: 'נישט באַשטימט',
      commaSeparated: 'ווערטן צעשיידט מיט קאָמעס',
      loading: 'לאָדן די OpenAmer־קאָנפֿיגוראַציע...',
      emptyTitle: 'גאָרנישט צו באַשטימען',
      emptyDesc: 'די אָפּטיילונג האָט נישט קיין ענדערבאַרע איינשטעלונגען.',
      failedLoad: 'די איינשטעלונגען האָבן נישט געקענט לאָדן ווערן',
      autosaveFailed: 'אויטאָמאַטיש אויפֿהיטן איז דורכגעפֿאַלן',
      imported: 'קאָנפֿיגוראַציע אימפּאָרטירט',
      invalidJson: 'אומגילטיקער קאָנפֿיגוראַציע־JSON',
      keepAwakeTitle: 'האַלטן דעם קאָמפּיוטער וואַך',
      keepAwakeDesc:
        'פֿאַרהיט דעם קאָמפּיוטער פֿון שלאָפֿן כּדי לאַנגע אָדער נאַכט־לויפֿן זאָלן ממשיך זיין. דער עקראַן קען זיך נאָך אַלץ אָפּשטעלן.'
    },
    credentials: {
      pasteKey: 'אַרײַנלייגן דעם שליסל',
      pasteLabelKey: label => `אַרײַנלייגן דעם שליסל ${label}`,
      optional: 'אָפּציאָנעל',
      enterValueFirst: 'לייגט קודם אַרײַן אַ ווערט.',
      couldNotSave: 'נישט געקענט אויפֿהיטן די באַשײַנונג.',
      remove: 'אַוועקנעמען',
      getKey: 'באַקומען אַ שליסל',
      saving: 'היט אויף'
    },
    envActions: {
      actionsFor: label => `אַקציעס פֿאַר ${label}`,
      credentialActions: 'אַקציעס אויף באַשײַנונגען',
      manageInKeys: 'פֿירן אין API־שליסלען',
      docs: 'דאָקומענטן',
      hideValue: 'באַהאַלטן דעם ווערט',
      revealValue: 'ווײַזן דעם ווערט',
      replace: 'פֿאַרבײַטן',
      set: 'באַשטימען',
      clear: 'ליידיקן'
    },
    gateway: {
      loading: 'לאָדן די שער־איינשטעלונגען...',
      unavailableTitle: 'שער־איינשטעלונגען נישט פֿאַראַן',
      unavailableDesc: 'די IPC־בריק פֿון Desktop שטעלט נישט צו די שער־איינשטעלונגען.',
      title: 'פֿאַרבינדונג צום שער',
      envOverride: 'ענדערונג דורך env',
      intro:
        'OpenAmer Desktop הויבט אָן זיין אייגענעם לאָקאַלן שער פֿאַרבאַשטימט. באַנוצט אַ ווײַטן שער ווען איר ווילט די אַפּ זאָל פֿירן אַן OpenAmer־סערווירער וואָס לויפֿט שוין אויף אַן אַנדערר מאַשין אָדער הינטער אַ פֿאַרלאָזלעכן פּראָקסי. קליקט אַ פּראָפֿיל אונטן צו געבן אים זיין אייגענעם ווײַטן סערווירער.',
      appliesTo: 'גילט פֿאַר',
      allProfiles: 'אַלע פּראָפֿילן',
      defaultConnection: 'פֿאַרבאַשטימטע פֿאַרבינדונג פֿאַר יעדן פּראָפֿיל אָן זיין אייגענער ענדערונג.',
      profileConnection: profile =>
        `פֿאַרבינדונג באַנוצט נאָר ווען “${profile}” איז דער אַקטיווער פּראָפֿיל. קליקט באַנוצן דעם פֿאַרבאַשטימטן שער צו אַוועקנעמען זיין ענדערונג.`,
      envOverrideTitle: 'סבֿיבֿה־וואַריאַבלען פֿירן די Desktop־סעסיע.',
      envOverrideDesc:
        'נעמט אַוועק OPENAMER_DESKTOP_REMOTE_URL און OPENAMER_DESKTOP_REMOTE_TOKEN צו באַנוצן די אויפֿגעהיטענע איינשטעלונג אונטן.',
      modeTitle: 'פֿאַרבינדונג־מאָדוס',
      localTitle: 'לאָקאַלער שער',
      localDesc:
        'אָנהייבן אַ פּריוואַטן OpenAmer־סערווירער אויף localhost. דאָס איז דער פֿאַרבאַשטימטער און אַרבעט אָן נעצווערק.',
      inheritTitle: 'באַנוצן דעם פֿאַרבאַשטימטן שער',
      inheritDesc: 'אַוועקנעמען די ענדערונג פֿון דעם פּראָפֿיל און באַנוצן די פֿאַרבאַשטימטע פֿאַרבינדונג.',
      remoteTitle: 'ווײַטער שער',
      remoteDesc: 'פֿאַרבינדן די Desktop־שאַלע צו אַ ווײַטן OpenAmer־סערווירער.',
      remoteAuthHint:
        'געהאָסטעטע שערן באַנוצן OAuth אָדער אַ באַנוצער־נאָמען מיט אַ פּאַראָל; זעלבסט־געהאָסטעטע קענען באַנוצן אַ סעסיע־טאָקען.',
      cloudTitle: 'OpenAmer וואָלקן',
      cloudDesc:
        'פֿאַרבינדט זיך איין מאָל מיט OpenAmer Cloud און קליקט צווישן די אַגענטן פֿון אייער קאָנטאָ — קיין URL צו אַרײַנלייגן.',
      cloudSignInTitle: 'OpenAmer וואָלקן',
      cloudSignIn: 'פֿאַרבינדן זיך מיט OpenAmer Cloud',
      cloudSignedIn: 'פֿאַרבונדן מיט OpenAmer Cloud',
      cloudNeedsSignIn: 'פֿאַרבינדט זיך מיט OpenAmer Cloud צו זען די אַגענטן פֿון אייער קאָנטאָ.',
      cloudSignedInDesc: 'איר זענט פֿאַרבונדן. קליקט אַן אַגענט אונטן; די סעסיע דערפֿרישט זיך אויטאָמאַטיש.',
      cloudAgentsTitle: 'אייערע אַגענטן',
      cloudOrgPickerTitle: 'אויסקלייבן אַן אָרגאַניזאַציע',
      cloudOrgSelect: 'אויסקלייבן',
      cloudOrgChange: 'ענדערן אָרגאַניזאַציע',
      cloudOrgRole: role => `ראָלע: ${role}`,
      cloudLoadingAgents: 'לאָדן אייערע אַגענטן…',
      cloudNoAgents: {
        before: 'קיין אַגענטן נישט געפֿונען אויף דעם קאָנטאָ. שאַפֿט איינעם אין ',
        linkText: 'OpenAmer־פּאָרטאַל',
        after: ', דערנאָך דערפֿרישט.'
      },
      cloudRefresh: 'דערפֿרישן',
      cloudConnect: 'פֿאַרבינדן',
      cloudConnecting: 'פֿאַרבינדונג…',
      cloudDiscoverFailed: 'נישט געקענט לאָדן אייערע OpenAmer Cloud־אַגענטן',
      cloudConnectFailed: 'נישט געקענט פֿאַרבינדן זיך צו יענעם אַגענט',
      cloudSignInFailed: 'אַרײַנלאָגירן אין OpenAmer Cloud איז דורכגעפֿאַלן',
      cloudSignedOutTitle: 'אויסגעשריבן פֿון OpenAmer Cloud',
      cloudSignedOutMessage: 'די OpenAmer Cloud־סעסיע איז אויסגעמעקט געוואָרן.',
      cloudConnectedTitle: 'פֿאַרבונדן',
      cloudConnectedPill: 'פֿאַרבונדן',
      cloudConnectedTo: name => `פֿאַרבונדן מיט ${name}.`,
      cloudAgentProvisioning: 'צוגרייטונג…',
      cloudStatusLabel: status => `סטאַטוס: ${status}`,
      remoteUrlTitle: 'ווײַטע URL',
      remoteUrlDesc: 'באַזיס־URL פֿאַרן ווײַטן דאַשבאָרד־סערווירער. וועג־פּרעפֿיקסן ווערן געשטיצט, למשל /openamer.',
      probing: 'פּרוּווט ווי אַזוי דער שער אויטענטיפֿיצירט זיך…',
      probeError:
        'נאָך נישט געקענט דערגרייכן דעם שער. פּרוּווט די URL — דער אויטענטיפֿיקאַציע־אופֿן וועט דערשיינען ווי נאָר ער ענטפֿערט.',
      signedIn: 'אַרײַנגעלאָגירט',
      signIn: 'אַרײַנלאָגירן זיך',
      signOut: 'אויסשרײַבן זיך',
      signInWith: provider => `אַרײַנלאָגירן זיך מיט ${provider}`,
      authTitle: 'אויטענטיפֿיקאַציע',
      authSignedInPassword:
        'דער שער באַנוצט אַ באַנוצער־נאָמען מיט אַ פּאַראָל. איר זענט אַרײַנגעלאָגירט; די סעסיע דערפֿרישט זיך אויטאָמאַטיש.',
      authSignedInOauth: 'דער שער באַנוצט OAuth. איר זענט אַרײַנגעלאָגירט; די סעסיע דערפֿרישט זיך אויטאָמאַטיש.',
      authNeedsPassword:
        'דער שער באַנוצט אַ באַנוצער־נאָמען מיט אַ פּאַראָל. לאָגירט זיך אַרײַן צו דערלויבן די Desktop־אַפּ.',
      authNeedsOauth: provider =>
        `דער שער באַנוצט OAuth. לאָגירט זיך אַרײַן מיט ${provider} צו דערלויבן די Desktop־אַפּ.`,
      tokenTitle: 'סעסיע־טאָקען',
      tokenDesc:
        'דער דאַשבאָרד־סעסיע־טאָקען וואָס ווערט באַנוצט פֿאַר REST און WebSocket. לאָזט ליידיק צו האַלטן דעם געהיטענעם טאָקען.',
      existingToken: value => `באַשטייענדיקער טאָקען ${value}`,
      savedToken: 'געהיט',
      pasteSessionToken: 'אַרײַנלייגן דעם סעסיע־טאָקען',
      testRemote: 'פּרוּוון דעם ווײַטן',
      saveForRestart: 'אויפֿהיטן פֿאַרן קומענדיקן ווידער־אָנהייב',
      saveAndReconnect: 'אויפֿהיטן און ווידער פֿאַרבינדן',
      diagnostics: 'דיאַגנאָסטיק',
      diagnosticsDesc: 'ווײַזן desktop.log אין אייער פֿײַלן־פֿירער — נוציק ווען דער שער הויבט נישט אָן.',
      openLogs: 'עפֿענען די פּראָטאָקאָלן',
      incompleteTitle: 'ווײַטער שער אומפֿאַרענדיקט',
      incompleteSignIn: 'לייגט אַרײַן אַ ווײַטע URL און לאָגירט זיך אַרײַן פֿאַר איר ווײַטערט דעם ווײַטן.',
      incompleteToken: 'לייגט אַרײַן אַ ווײַטע URL און אַ סעסיע־טאָקען פֿאַר איר ווײַטערט דעם ווײַטן.',
      incompleteSignInTest: 'לייגט אַרײַן אַ ווײַטע URL און לאָגירט זיך אַרײַן פֿאַר דער פּרוּוונג.',
      incompleteTokenTest: 'לייגט אַרײַן אַ ווײַטע URL און אַ סעסיע־טאָקען פֿאַר דער פּרוּוונג.',
      enterUrlFirst: 'לייגט קודם אַרײַן אַ ווײַטע URL.',
      restartingTitle: 'שער־פֿאַרבינדונג הויבט ווידער אָן',
      savedTitle: 'שער־איינשטעלונגען געהיט',
      restartingMessage:
        'OpenAmer Desktop וועט זיך ווידער פֿאַרבינדן מיט די געהיטענע איינשטעלונגען — די שאַלע בלײַבט אָפֿן.',
      savedMessage: 'געהיט פֿאַרן קומענדיקן ווידער־אָנהייב.',
      connectedTo: (baseUrl, version) => `פֿאַרבונדן מיט ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'ווײַטער שער דערגרייכבאַר',
      signedOutTitle: 'אויסגעשריבן',
      signedOutMessage: 'די ווײַטע שער־סעסיע איז אויסגעמעקט געוואָרן.',
      failedLoad: 'שער־איינשטעלונגען האָבן נישט געקענט לאָדן ווערן',
      signInFailed: 'אַרײַנלאָגירן איז דורכגעפֿאַלן',
      signOutFailed: 'אויסשרײַבן איז דורכגעפֿאַלן',
      testFailed: 'די פּרוּוונג פֿונעם ווײַטן שער איז דורכגעפֿאַלן',
      applyFailed: 'נישט געקענט אָנווענדן די שער־איינשטעלונגען',
      saveFailed: 'נישט געקענט אויפֿהיטן די שער־איינשטעלונגען',
      sshTitle: 'פֿאַרבינדן דורך SSH',
      sshDesc:
        'OpenAmer ווערט אָנגעהויבן אויף דער ווײַטער מאַשין דורך SSH און געטונעלט צו דער אַפּ — גאָרנישט אַליין אָנצוהייבן אָדער אַנטדעקן. פֿאָדערט אַרבעטנדיקן שליסל־באַזירטן SSH־צוטריט צו דער מאַשין.',
      sshTrustHint:
        'דער ערשטער אָנגעבאָטענער וירט־שליסל ווערט פֿאַרלאָזט און אָנגעהעפֿט; שפּעטערדיקע ענדערונגען שלאָגן פֿײַל.',
      sshHostTitle: 'וירט',
      sshHostDesc: 'user@host, אָדער אַ Host־אַליאַס פֿון ~/.ssh/config.',
      sshHostPick: 'קליקט אַ וירט…',
      sshHostPickTitle: 'וירט',
      sshHostPickDesc: 'אַ Host־אַליאַס פֿון ~/.ssh/config, אָדער Custom צו שרײַבן איינעם.',
      sshHostCustom: 'Custom (אַרײַנשרײַבן מיט דער האַנט)…',
      sshUserTitle: 'באַנוצער',
      sshUserDesc: 'ליידיק = ~/.ssh/config אָדער אייער איצטיקער באַנוצער.',
      sshUserPlaceholder: 'פֿון ~/.ssh/config',
      sshPortTitle: 'פּאָרט',
      sshPortDesc: 'ליידיק = 22 אָדער דער פּאָרט פֿון ~/.ssh/config.',
      sshKeyTitle: 'אידענטיטעט־טעקע',
      sshKeyDesc: 'וועג צום פּריוואַטן שליסל. ליידיק = ssh-agent אָדער ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer־וועג (אָפּציאָנעל)',
      sshOpenAmerPathDesc: 'גאַנצער וועג צו דער ווײַטער openamer־בינאַר. ליידיק = אויטאָ־דערקענונג.',
      sshOpenAmerPathPlaceholder: 'אויטאָ־דערקענונג',
      sshTestConnection: 'פּרוּוון SSH',
      sshConnect: 'פֿאַרבינדן',
      sshButtonsHint: 'אויפֿהיטן גילט בײַם קומענדיקן אָנהייב. פֿאַרבינדן פֿאַרבינדט איצט.',
      sshReachable: (host, platform) => `דערגרייכבאַר: ${host} (${platform}) — OpenAmer געפֿונען`,
      sshIncompleteHost: 'לייגט אַרײַן אַ SSH־וירט פֿאַר איר פֿאַרבינדט זיך.',
      sshErrUnreachable: 'נישט געקענט דערגרייכן יענעם וירט דורך SSH. פּרוּווט דעם וירט, דעם פּאָרט און אייער נעצווערק.',
      sshErrAuth:
        'SSH־אויטענטיפֿיקאַציע איז דורכגעפֿאַלן. לאָדט אייער שליסל אין ssh-agent (ssh-add) אָדער באַשטימט אַן IdentityFile אין ~/.ssh/config — OpenAmer פֿירט ssh אָן אַנטעראַקטיווקייט.',
      sshErrHostKey:
        'דער וירט־שליסל האָט זיך געענדערט זינט אייער לעצטער פֿאַרבינדונג. באַשטעטיקט אַז דאָס איז ערוואַרטעט, דערנאָך פֿירט אויס ssh-keygen -R <host> און פֿאַרבינדט זיך ווידער.',
      sshErrNotInstalled:
        'OpenAmer איז נישט אינסטאַלירט אויף דער ווײַטער מאַשין. אינסטאַלירט אים דאָרט (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) אָדער באַשטימט דעם OpenAmer־וועג.',
      sshErrPlatform: 'אומגעשטיצטע ווײַטע פּלאַטפֿאָרם. דער Desktop SSH־מאָדוס שטיצט Linux, macOS און Windows־וירטן.',
      sshErrTimeout: 'SSH־פֿאַרבינדונג איז אָפּגעלאָפֿן. דער וירט איז מעגלעך נישט דערגרייכבאַר אָדער שלאָופֿט.',
      sshErrUpdateRequired: 'דערהײַנטיקט OpenAmer אויף דער ווײַטער מאַשין פֿאַר איר פֿאַרבינדט זיך מיט Desktop SSH.',
      sshErrUnknown: 'SSH־פֿאַרבינדונג איז דורכגעפֿאַלן.'
    },
    keys: {
      loading: 'לאָדן API־שליסלען און באַשײַנונגען...',
      failedLoad: 'API־שליסלען האָבן נישט געקענט לאָדן ווערן',
      empty: 'אין דער קאַטעגאָריע נאָך גאָרנישט באַשטימט.'
    },
    mcp: {
      loading: 'לאָדן MCP־סערווירער...',
      failedLoad: 'MCP־קאָנפֿיגוראַציע האָט נישט געקענט לאָדן ווערן',
      nameRequiredTitle: 'נאָמען נייטיק',
      nameRequiredMessage: 'גיט דעם MCP־סערווירער אַ קאָנפֿיגוראַציע־שליסל.',
      objectRequired: 'די סערווירער־קאָנפֿיגוראַציע מוז זיין אַ JSON־אָביעקט',
      invalidJson: 'אומגילטיקער MCP־JSON',
      saveFailed: 'אויפֿהיטן איז דורכגעפֿאַלן',
      removeFailed: 'אַוועקנעמען איז דורכגעפֿאַלן',
      gatewayUnavailableTitle: 'שער נישט פֿאַראַן',
      gatewayUnavailableMessage: 'פֿאַרבינדט דעם שער ווידער פֿאַר איר לאָדט MCP אויף נײַ.',
      reloadedTitle: 'MCP־געצייג איבערגעלאָדן',
      reloadedMessage: 'נײַע געצייג־סכימות גילטן פֿאַר נײַע איבערגאַנגען.',
      reloadFailed: 'MCP־איבערלאָדן איז דורכגעפֿאַלן',
      savedTitle: 'MCP־סערווירער געהיט',
      savedMessage: name => `${name} גילט נאָכן MCP־איבערלאָדן.`,
      newServer: 'נײַער סערווירער',
      reload: 'איבערלאָדן MCP',
      reloading: 'לאָדט איבער...',
      emptyTitle: 'קיין MCP־סערווירער',
      emptyDesc: 'לייגט צו אַ stdio־ אָדער HTTP־סערווירער צו צושטעלן MCP־געצייג.',
      disabled: 'אָפּגעשטעלט',
      editServer: 'רעדאַקטירן דעם סערווירער',
      name: 'נאָמען',
      serverJson: 'סערווירער־JSON',
      remove: 'אַוועקנעמען',
      saveServer: 'אויפֿהיטן דעם סערווירער',
      test: 'פּרוּוון די פֿאַרבינדונג',
      testing: 'פּרוּווט...',
      testOk: count => `פֿאַרבונדן — ${count} tool${count === 1 ? '' : 's'} פֿאַראַן`,
      testFailed: 'די פֿאַרבינדונג איז דורכגעפֿאַלן',
      enableServer: name => `אַקטיווירן ${name}`,
      disableServer: name => `אָפּשטעלן ${name}`,
      serverEnabled: name => `${name} אַקטיווירט — גילט פֿאַר נײַע סעסיעס.`,
      serverDisabled: name => `${name} אָפּגעשטעלט — גילט פֿאַר נײַע סעסיעס.`,
      toggleFailed: name => `דורכגעפֿאַלן צו טוישן ${name}`,
      tabServers: 'סערווירער',
      tabCatalog: 'קאַטאַלאָג',
      catalogLoading: 'לאָדן דעם MCP־קאַטאַלאָג...',
      catalogLoadFailed: 'דער MCP־קאַטאַלאָג האָט נישט געקענט לאָדן ווערן',
      catalogEmpty: 'קיין קאַטאַלאָג־איינטראָג פֿאַראַן.',
      catalogInstalled: 'אינסטאַלירט',
      catalogEnabled: 'אַקטיווירט',
      catalogNeedsInstall: 'דאַרף בויען',
      catalogInstall: 'אינסטאַלירן',
      catalogInstalling: 'אינסטאַלירט...',
      catalogInstallStarted: name => `אינסטאַלירט ${name}... גילט פֿאַר נײַע סעסיעס אַז עס איז פֿאַרטיק.`,
      catalogInstallFailed: name => `דורכגעפֿאַלן צו אינסטאַלירן ${name}`,
      catalogEnvPrompt: name => `${name} דאַרף באַשײַנונגען`,
      catalogEnvRequired: 'פֿילט אויס די נייטיקע ווערטן פֿאַר איר אינסטאַלירט.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} אַקטיווירט`,
      statusConnecting: 'פֿאַרבינדונג…',
      statusNeedsAuth: 'דאַרף אויטענטיפֿיקאַציע',
      statusError: 'טעות',
      statusOff: 'אָפּגעשטעלט',
      allServers: 'אַלע סערווירער',
      authenticatedTitle: 'אויטענטיפֿיצירט',
      authenticatedMessage: (server, count) => `${server}: ${count} געצייג`,
      waitingForBrowser: 'וואַרט אויפֿן בראַוזער…',
      authenticate: 'אויטענטיפֿיצירן',
      unsavedConnect: 'נישט געהיט — היט mcp.json צו פֿאַרבינדן.',
      enableTool: tool => `אַקטיווירן ${tool}`,
      disableTool: tool => `אָפּשטעלן ${tool}`,
      noOutput: 'נאָך קיין אַרויסגאַנג.'
    },
    model: {
      loading: 'לאָדן די מאָדעל־קאָנפֿיגוראַציע...',
      appliesDesc:
        'גילט פֿאַר נײַע סעסיעס. באַנוצט די מאָדעל־אויסוואַל אין רעדאַקטאָר צו באַלד פֿאַרבײַטן דעם אַקטיוון שמועס.',
      provider: 'פֿאַרזאָרגער',
      model: 'מאָדעל',
      applying: 'אָנווענדט...',
      defaultsLabel: 'פֿאַרבאַשטימטע',
      reasoning: 'איבערלעגונג',
      reasoningOff: 'אָפּגעשטעלט',
      defaultsFailed: 'דורכגעפֿאַלן צו אויפֿהיטן די מאָדעל־פֿאַרבאַשטימונגען',
      auxiliaryTitle: 'הילף־מאָדעלן',
      resetAllToMain: 'צוריקשטעלן אַלץ אויפֿן הויפּט־מאָדעל',
      auxiliaryDesc:
        'הילף־אַרבעטן לויפֿן פֿאַרבאַשטימט אויפֿן הויפּט־מאָדעל. באַשטימט אַ באַזונדער מאָדעל פֿאַר אַן אַרבעט צו איבערשטייגן.',
      setToMain: 'באַשטימען אויפֿן הויפּט־מאָדעל',
      change: 'ענדערן',
      autoUseMain: 'אויטאָ · באַנוצן דעם הויפּט־מאָדעל',
      providerDefault: '(פֿאַרזאָרגער־פֿאַרבאַשטימונג)',
      fallbackAdd: 'צולייגן אַ פֿאַלבאַק',
      fallbackEmpty: 'קיין פֿאַלבאַק־מאָדעלן — דאָס פֿאַרבאַשטימטע מאָדעל ווערט באַנוצט ביז עס שלאָגט פֿײַל.',
      notInCatalog:
        'איז נישט אין דער מאָדעל־ליסטע פֿון דעם פֿאַרזאָרגער — אויפֿרופֿן קענען אַריבערגיין צו אַ באַקאַפּ.',
      tasks: {
        vision: {
          label: 'זעאונג',
          hint: 'בילד־אַנאַליז'
        },
        web_extract: {
          label: 'וועב־אויסצוג',
          hint: 'בלאַט־סיכום'
        },
        compression: {
          label: 'קאָמפּרעסיע',
          hint: 'קאָנטעקסט־צונויפֿציִען'
        },
        skills_hub: {
          label: 'פֿעיִקייט־האַב',
          hint: 'פֿעיִקייט־זוכן'
        },
        approval: {
          label: 'באַשטעטיקונג',
          hint: 'קלוגע אויטאָ־באַשטעטיקונג'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP־געצייג־אויספֿירונג'
        },
        title_generation: {
          label: 'טיטל־דערצייגונג',
          hint: 'סעסיע־טיטלען'
        },
        curator: {
          label: 'קוראַטאָר',
          hint: 'איבערקוק פֿון פֿעיִקייט־באַניץ'
        }
      },
      moaDesc:
        'קאנפיגורירט נאמענדע פרעסעטס וואס ערשיינען אלס מאדעלס אונטער דעם Mixture of Agents פראוויידער. דער אגרעגאטאר איז דער אקטינג מאדעל — ער רענט אלע שריטען פון דעם טול לופ און דער מערסטער טייל פון דער לאנף קאסט ווערט אפגערעכענט צו זיין פראוויידער.',
      staleAux: (count, names, provider) =>
        `${count} הילפּאויפֿגאַבע ${count === 1 ? '' : 's'} (${names}) לויפֿט נאָך אויף ${provider}, ניט דיין הויפּט־מאָדעל.`,
      otherProviders: 'אנדערע פראוויידערס',
      setDefault: 'צו שטעלן דעפאלט',
      addPreset: 'פרעסעט צוגעבן',
      addReference: 'רעפערענץ מאדעל צוגעבן',
      aggregator: 'אגרעגאטאר'
    },
    providers: {
      connectAccount: 'פֿאַרבינדן אַ קאָנטאָ',
      haveApiKey: 'האָט איר ענדערש אַן API־שליסל?',
      intro:
        'לאָגירט זיך אַרײַן מיט אַן אַבאָנעמענט — קיין API־שליסל צו קאָפּירן. OpenAmer פֿירט דאָס בראַוזער־אַרײַנלאָגירן פֿאַר אייך, דאָ אין דער אַפּ.',
      connected: 'פֿאַרבונדן',
      collapse: 'אַרײַנציען',
      connectAnother: 'פֿאַרבינדן אַן אַנדער פֿאַרזאָרגער',
      otherProviders: 'אַנדערע פֿאַרזאָרגער',
      disconnect: 'אָפּפֿאַרבינדן',
      disconnectInTerminal: 'אָפּפֿאַרבינדן (פֿירט אויס דעם אַוועקנעם־באַפֿעל אין טערמינאַל)',
      removeConfirm: provider => `אַוועקנעמען ${provider}?`,
      removeExternalGeneric: provider => `${provider} ווערט געפֿירט פֿון זיין אייגענעם CLI — נעמט אים אַוועק דאָרט.`,
      removeKeyManaged: provider => `${provider} איז באַשטימט פֿון אַן API־שליסל. נעמט אים אַוועק פֿון API־שליסלען.`,
      removeTerminalConfirm: (provider, command) =>
        `אָפּפֿאַרבינדן ${provider}? דאָס פֿירט אויס "${command}" אין טערמינאַל צו אויסמעקן די באַשײַנונג.`,
      removeTerminalRunning: provider => `פֿירט אויס די ${provider}־אָפּפֿאַרבינדונג אין טערמינאַל…`,
      removedTitle: 'קאָנטאָ אַוועקגענומען',
      removedMessage: provider => `${provider} איז אַוועקגענומען געוואָרן.`,
      failedRemove: provider => `נישט געקענט אַוועקנעמען ${provider}`,
      noProviderKeys: 'קיין פֿאַרזאָרגער־API־שליסלען פֿאַראַן.',
      searchKeys: 'זוכן פֿאַרזאָרגער…',
      noKeysMatch: 'קיין פֿאַרזאָרגער פּאַסט נישט צו אייער זוך.',
      localEndpoint: {
        title: 'לאָקאַלער / אייגענער ענדפּוינט',
        description:
          'ריכט OpenAmer אויף סיי וועלכן OpenAI־קאָמפּאַטיבלען ענדפּוינט (Zyphra, vLLM, llama.cpp, Ollama, אאז"ו).'
      },
      loading: 'לאָדן פֿאַרזאָרגער...'
    },
    sessions: {
      loading: 'לאָדן אַרכיווירטע סעסיעס…',
      archivedTitle: 'אַרכיווירטע סעסיעס',
      archivedIntro:
        'אַרכיווירטע שמועסן זענען באַהאַלטן פֿון דער לײַסטע אָבער האַלטן אַלע זייערע מעלדונגען. Ctrl/⌘-קליק אויף אַ שמועס אין דער לײַסטע צו אַרכיווירן.',
      emptyArchivedTitle: 'גאָרנישט אַרכיווירט',
      emptyArchivedDesc: 'אַרכיווירט אַ שמועס צו באַהאַלטן אים דאָ.',
      unarchive: 'אויסאַרכיווירן',
      deletePermanently: 'אויסמעקן אויף אייביק',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'צוריקגעשטעלט',
      deleteConfirm: title => `אויסמעקן אויף אייביק "${title}"? דאָס קען נישט צוריקגעמאַכט ווערן.`,
      autoArchiveTitle: 'אויטאָ־אַרכיווירן פֿאַרלאָזנע שמועסן',
      autoArchiveDesc:
        'אַרכיווירט אויטאָמאַטיש שמועסן וואָס איר האָט נישט אָנגערירט אַ ווײַלע. אָנגעהעפֿטע שמועסן ווערן קיינמאָל נישט אַרכיווירט, און גאָרנישט ווערט נישט אויסגעמעקט — אַרכיווירטע שמועסן צִיִען זיך נאָר אַהער.',
      autoArchiveDaysLabel: 'אַרכיווירן נאָך',
      autoArchiveDaysUnit: 'טעג אָן באַניץ',
      autoArchiveFailed: 'נישט געקענט דערהײַנטיקן דאָס אויטאָ־אַרכיווירן',
      defaultDirTitle: 'פֿאַרבאַשטימטער פּראָיעקט־פּאַפּקע',
      defaultDirDesc:
        "נײַע סעסיעס הייבן אָן אין דעם פּאַפּקע ס'איז נישט איר קליקט אַן אַנדערן. לאָזט אים אומבאַשטימט צו באַנוצן אייער היים־פּאַפּקע.",
      defaultDirUpdated:
        'דער פֿאַרבאַשטימטער פּראָיעקט־פּאַפּקע איז דערהײַנטיקט — הויבט אָן אַ נײַעם שמועס (Ctrl/⌘+N) כּדי עס זאָל גילטן',
      defaultsTo: label => `פֿאַרבאַשטימט אויף ${label}.`,
      change: 'ענדערן',
      choose: 'אויסקלייבן',
      clear: 'ליידיקן',
      notSet: 'נישט באַשטימט',
      failedLoad: 'נישט געקענט לאָדן אַרכיווירטע סעסיעס',
      unarchiveFailed: 'אויסאַרכיווירן איז דורכגעפֿאַלן',
      deleteFailed: 'אויסמעקן איז דורכגעפֿאַלן',
      updateDirFailed: 'נישט געקענט דערהײַנטיקן דעם פֿאַרבאַשטימטן פּאַפּקע',
      clearDirFailed: 'נישט געקענט אויסליידיקן דעם פֿאַרבאַשטימטן פּאַפּקע'
    },
    toolsets: {
      loadingConfig: 'לאָדן די קאָנפֿיגוראַציע',
      savedTitle: 'באַשײַנונג געהיט',
      savedMessage: key => `${key} דערהײַנטיקט.`,
      removedTitle: 'באַשײַנונג אַוועקגענומען',
      removedMessage: key => `${key} אַוועקגענומען.`,
      failedSave: key => `דורכגעפֿאַלן צו אויפֿהיטן ${key}`,
      failedRemove: key => `דורכגעפֿאַלן צו אַוועקנעמען ${key}`,
      failedReveal: key => `דורכגעפֿאַלן צו ווײַזן ${key}`,
      removeConfirm: key => `אַוועקנעמען ${key} פֿון .env?`,
      set: 'באַשטימען',
      notSet: 'נישט באַשטימט',
      selectedTitle: 'פֿאַרזאָרגער אויסגעקליבן',
      selectedMessage: provider => `${provider} איז איצט אַקטיוו.`,
      failedSelect: provider => `דורכגעפֿאַלן צו אויסקלייבן ${provider}`,
      failedLoad: 'געצייג־קאָנפֿיגוראַציע האָט נישט געקענט לאָדן ווערן',
      noProviderOptions:
        'דער געצייג־סעט האָט נישט קיין פֿאַרזאָרגער־אָפּציעס — אַקטיווירט אים און ער אַרבעט מיט אייער איצטיקער איינשטעלונג.',
      noProviders: 'קיין פֿאַרזאָרגער פֿאַראַן פֿאַר דעם סעט איצט.',
      ready: 'גרייט',
      needsSignIn: 'דאַרף אַרײַנלאָגירן',
      needsSetup: 'דאַרף איינשטעלונג',
      openamerIncluded:
        'אַרײַנגערעכנט אין אַן OpenAmer־אַבאָנעמענט — לאָגירט זיך אַרײַן אין OpenAmer Portal צו אַקטיווירן.',
      openamerAuthNeededTitle: 'לאָגירט זיך אַרײַן אין OpenAmer Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} איז געהיט אָבער וועט נישט אַקטיווירט ווערן ביז איר לאָגירט זיך אַרײַן אין OpenAmer Portal.`,
      openamerAuthSignIn: 'אַרײַנלאָגירן זיך',
      openamerAuthDoneTitle: 'OpenAmer Portal פֿאַרבונדן',
      openamerAuthDoneMessage: 'אייערע אַבאָנעמענט־סערווירער זענען איצט אַקטיוו.',
      openamerAuthFailed: 'אַרײַנלאָגירן אין OpenAmer Portal איז נישט פֿאַרענדיקט געוואָרן',
      noApiKeyRequired: 'קיין API־שליסל נייטיק.',
      postSetupHint: step =>
        `דער סערווירער דאַרף אַן איין־מאָליקע אינסטאַלאַציע (${step}). לויפֿט אויף דער מאַשין — קען דויערן עטלעכע מינוט.`,
      postSetupInstalledHint: 'אינסטאַלירט. פֿירט ווידער אויס די איינשטעלונג נאָר אויב עפּעס איז צעבראָכן.',
      postSetupRun: 'אויספֿירן די איינשטעלונג',
      postSetupRerun: 'ווידער אויספֿירן די איינשטעלונג',
      postSetupInstalled: 'אינסטאַלירט',
      postSetupRunning: 'אינסטאַלירט…',
      postSetupStarting: 'הויבט אָן…',
      postSetupCompleteTitle: 'איינשטעלונג פֿאַרענדיקט',
      postSetupCompleteMessage: step => `${step} אינסטאַלירט.`,
      postSetupErrorTitle: 'איינשטעלונג פֿאַרענדיקט מיט טעותן',
      postSetupErrorMessage: step => `פּרוּווט דעם ${step}־פּראָטאָקאָל.`,
      postSetupFailed: step => `דורכגעפֿאַלן צו אויספֿירן די ${step}־איינשטעלונג`,
      webSearchActive: backend => `זוך: ${backend}`,
      webExtractActive: backend => `אויסצוג: ${backend}`,
      webCapabilityUnset: 'נישט באַשטימט',
      webUseForSearch: 'באַנוצן פֿאַר זוך',
      webUseForExtract: 'באַנוצן פֿאַר אויסצוג',
      webUsedForSearch: 'זוך־סערווירער',
      webUsedForExtract: 'אויסצוג־סערווירער',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} באַהאַנדלט איצט די וועב־${capability}.`,
      failedSelectCapability: provider => `דורכגעפֿאַלן צו באַשטימען ${provider}`,
      loadingModels: 'לאָדן דעם מאָדעל־קאַטאַלאָג...',
      modelSectionTitle: 'מאָדעל',
      modelCount: count => `${count} מאָדעל${count === 1 ? '' : 's'}`,
      modelInUse: 'אין באַניץ',
      modelDefault: 'פֿאַרבאַשטימט',
      modelInactiveHint: 'קליקט קודם דעם סערווירער צו ענדערן זיין מאָדעל.',
      modelSelectedTitle: 'מאָדעל אויסגעקליבן',
      modelSelectedMessage: model => `${model} גילט פֿאַר נײַע סעסיעס.`,
      failedSelectModel: model => `דורכגעפֿאַלן צו אויסקלייבן ${model}`,
      terminalBackend: {
        sectionTitle: 'אויספֿיר־סערווירער',
        loading: 'פּרוּווט די אויספֿיר־סערווירער…',
        failedLoad: 'נישט געקענט לאָדן טערמינאַל־סערווירער',
        ready: 'גרייט',
        needsSetup: 'דאַרף איינשטעלונג',
        unavailable: 'נישט פֿאַראַן',
        inUse: 'אין באַניץ',
        selectedTitle: 'סערווירער אויסגעקליבן',
        selectedMessage: backend => `טערמינאַל־באַפֿעלן לויפֿן איצט דורך ${backend}. גילט פֿאַר נײַע סעסיעס.`,
        failedSelect: backend => `דורכגעפֿאַלן צו אויסקלייבן ${backend}`,
        needsSetupHint:
          'איר קענט איצט אויסקלייבן דעם סערווירער — באַפֿעלן וועלן פֿײַלן ביז די איינשטעלונג איז פֿאַרענדיקט.'
      }
    },
    customEndpoints: {
      title: 'אייגענע ענדפּונקטן',
      delete: 'מעק ענדפּונקט',
      emptyTitle: 'קיין אייגענע ענדפּונקטן',
      emptyDesc: 'לייג אונטן צו אַן ענדפּונקט וואָס איז קאָמפּאַטיבל מיט OpenAI.',
      providerId: 'פּראָוויידער־ID',
      endpointUrl: 'ענדפּונקט־URL',
      defaultModel: 'סטאַנדאַרט־מאָדעל',
      apiKey: 'API־שליסל',
      useForNewChats: 'ניצן פֿאַר נײַע שמועסן',
      discover: 'אַנטדעקן מאָדעלן',
      newEndpoint: 'נײַער ענדפּונקט'
    },
    computerUse: {
      checking: 'באַקוקט סטאַטוס פון קאָמפּיוטער־באַניץ…',
      installHint: 'אינסטאַלירט דעם cua-driver בעקענד אונטן צו פירן דעם מאשין.',
      screenRecording: 'עקראַן־רעקאָרדירונג',
      driverHealth: 'דריווער־צושטאַנד',
      ready: 'קאָמפּיוטער־באַניץ איז גרייט. בעט דעם אַגענט צו כאַפּן אַ פּראָגראַם און קליקן אַרום.'
    },
    uninstall: {
      dangerZone: 'געפֿאַר־זאָנע',
      confirm: 'באַשטעטיק אָפּאינסטאַלירונג',
      action: 'אָפּאינסטאַליר OpenAmer',
      guiTitle: 'אָפּאינסטאַליר נאָר די שמועס־GUI',
      guiDesc: 'באַזײַטיקט די דעסקטאָפּ־אַפּ. דער OpenAmer־אַגענט, דיין קאָנפֿיג און שמועסן בלײַבן אַלע.',
      guiConsequence: 'די דעסקטאָפּ־שמועס־GUI (די אַפּ און אירע דאַטן)',
      liteTitle: 'אָפּאינסטאַליר GUI + אַגענט, לאָז מײַנע דאַטן',
      liteDesc:
        'באַזײַטיקט די אַפּ און דעם OpenAmer־אַגענט, אָבער לאָז קאָנפֿיג, שמועסן און סודות פֿאַר אַ שפּעטערדיקער ווידער־אינסטאַלאַציע.',
      liteConsequence: 'די שמועס־GUI און דער OpenAmer־אַגענט (קאָנפֿיג, שמועסן און סודות בלײַבן)',
      fullTitle: 'אָפּאינסטאַליר אַלץ',
      fullDesc:
        'באַזײַטיקט די אַפּ, דעם אַגענט און אַלע באַניצער־דאַטן – קאָנפֿיג, שמועסן, פּלאַנירטע אַרבעטן, סודות און לאָגן.',
      fullConsequence: 'אַלץ – די שמועס־GUI, דער OpenAmer־אַגענט, און אַלע דיינע קאָנפֿיג, שמועסן, סודות און לאָגן'
    },
    billingUi: {
      threshold: 'שוועל',
      thresholdAria: 'אויטאָ־אָנפֿיל־שוועל',
      reloadTo: 'צוריקלאָדן ביז',
      reloadToAria: 'אויטאָ־אָנפֿיל: סומע צו צוריקלאָדן ביז',
      turnOffQuestion: 'אויסשאַלטן אויטאָ־אָנפֿיל?',
      turnOff: 'אויסשאַלטן',
      disable: 'אָפשטעלן',
      openVerification: 'עפענען די באַווייזונגס־זייט',
      dismiss: 'פארשלאָסען',
      waiting: 'ווארטען אויף די באַווייזונגס־לינק…',
      verifyToContinue: 'באַווייזען צו פאָרזעצן',
      openPortal: 'עפענען די פאָרטאַל',
      currentPlan: 'איציגער פּלאַן',
      scheduled: 'פּלאַנירט',
      downgrade: 'אַראָפגריידען',
      backToBilling: 'צוריק צו רעכנונג',
      plans: 'פּלאַנען',
      noPlans: 'עס זײַנען דעם זייט קיין פּלאַנען פאַראַנדערן צו.',
      tryAgain: 'פּרובירן אויך אַמאָל'
    },
    memoryProvider: {
      loadFailed: error => `די זעלוואַר־פּראָוויידער סעטינגס האָבען ניט געלאָדען: ${error}`,
      retry: 'ווידער פּרובירן',
      loading: 'לאָדען די זעלוואַר־פּראָוויידער סעטינגס...',
      settingsTitle: label => `${label} סעטינגס`,
      pillSet: label => `${label} געזעצט`,
      pillUnset: label => `${label} ניט געזעצט`,
      fullConfig: 'פֿולע קאָנפיג…'
    }
  },
  skills: {
    tabSkills: 'פֿעיִקייטן',
    tabToolsets: 'געצייג',
    tabMcp: 'MCP',
    tabHub: 'בלעטערן דעם האַב',
    all: 'אַלע',
    searchSkills: 'זוכן פֿעיִקייטן...',
    searchToolsets: 'זוכן געצייג...',
    refresh: 'דערפֿרישן פֿעיִקייטן',
    refreshing: 'דערפֿרישט פֿעיִקייטן',
    loading: 'לאָדן פֿעיִקייטן...',
    noSkillsTitle: 'קיין פֿעיִקייט נישט געפֿונען',
    noSkillsDesc: 'פּרוּווט אַ ברייטערן זוך אָדער אַן אַנדערע קאַטעגאָריע.',
    noToolsetsTitle: 'קיין געצייג־סעט נישט געפֿונען',
    noToolsetsDesc: 'פּרוּווט אַ ברייטערן זוך.',
    noDescription: 'קיין באַשרײַבונג.',
    configured: 'באַשטימט',
    needsKeys: 'דאַרף שליסלען',
    visionModelHint:
      'זעאונג באַנוצט אייער הילף־מאָדעל־קאָנפֿיגוראַציע — דאָס בילד־פֿעיִק מאָדעל ווערט דאָרט אויסגעקליבן, נישט פּער פֿאַרזאָרגער דאָ.',
    visionModelLink: 'אויסקלייבן דאָס זעאונג־מאָדעל אין איינשטעלונגען → מאָדעלן',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} געצייג־סעטן אַקטיווירט`,
    configureToolset: label => `באַשטימען ${label}`,
    toggleToolset: label => `טוישן דעם ${label}־סעט`,
    skillsLoadFailed: 'פֿעיִקייטן האָבן נישט געקענט לאָדן ווערן',
    toolsetsRefreshFailed: 'געצייג־סעטן האָבן נישט געקענט דערפֿרישט ווערן',
    skillEnabled: 'פֿעיִקייט אַקטיווירט',
    skillDisabled: 'פֿעיִקייט אָפּגעשטעלט',
    toolsetEnabled: 'געצייג־סעט אַקטיווירט',
    toolsetDisabled: 'געצייג־סעט אָפּגעשטעלט',
    appliesToNewSessions: name => `${name} גילט פֿאַר נײַע סעסיעס.`,
    failedToUpdate: name => `דורכגעפֿאַלן צו דערהײַנטיקן ${name}`,
    sortMostUsed: 'מערסט באַנוצט',
    sortAlpha: 'א–ת',
    sortMostUsedDesc: '↓ מערסט באַנוצט',
    sortLeastUsedAsc: '↑ ווייניקסט באַנוצט',
    enableAll: 'אַקטיווירן אַלץ',
    disableAll: 'אָפּשטעלן אַלץ',
    disableUnused: 'אָפּשטעלן אומבאַנוצטע',
    bulkUpdated: count => `דערהײַנטיקט ${count} ${count === 1 ? 'item' : 'items'} פֿאַר נײַע סעסיעס.`,
    bulkNoChange: 'גאָרנישט צו ענדערן.',
    usageCount: count => `באַנוצט ${count}×`,
    provenance: {
      agent: 'געלערנט',
      bundled: 'איינגעבויט',
      hub: 'האַב'
    },
    emptyNoneFound: noun => `קיין ${noun} נישט געפֿונען`,
    emptyNothingMatches: query => `גאָרנישט פּאַסט נישט צו “${query}”.`,
    emptyNoneAvailable: noun => `קיין ${noun} נאָך נישט פֿאַראַן.`,
    changesApplyNewSessions: 'ענדערונגען גילטן פֿאַר נײַע סעסיעס.',
    skillUpdated: 'פֿעיִקייט דערהײַנטיקט',
    edit: 'רעדאַקטירן',
    archive: 'אַרכיווירן',
    skillArchivedTitle: 'פֿעיִקייט אַרכיווירט',
    skillArchivedMessage: 'צוריקשטעלבאַר דורך openamer curator restore.',
    hub: {
      searchPlaceholder: 'זוכן אין פֿעיִקייט־האַב',
      search: 'זוכן',
      searching: 'זוכט...',
      connectingHubs: 'פֿאַרבינדונג צו פֿעיִקייט־האַבן...',
      connectedHubs: 'פֿאַרבונדענע האַבן:',
      featured: 'אויסגעקליבענע פֿעיִקייטן',
      landingHint:
        'זוכט אין האַב צו בלעטערן אינסטאַלירבאַרע פֿעיִקייטן פֿונעם אָפֿיציעלן אינדעקס, GitHub און קהילה־מקורים.',
      noResults: 'קיין פּאַסנדיקע פֿעיִקייטן אין האַב.',
      resultCount: (count, ms) => `${count} רעזולטאַט${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `אָפּגעלאָפֿן: ${sources}`,
      installed: 'אינסטאַלירט',
      install: 'אינסטאַלירן',
      installing: 'אינסטאַלירט...',
      uninstall: 'אָפּאינסטאַלירן',
      uninstalling: 'אָפּאינסטאַלירט...',
      updateAll: 'דערהײַנטיקן די אינסטאַלירטע',
      updating: 'דערהײַנטיקט...',
      preview: 'פֿאָרויסקוק',
      scan: 'סרקענען',
      scanning: 'סרקענט...',
      close: 'פֿאַרמאַכן',
      files: 'טעקעס',
      noReadme: 'די פֿעיִקייט האָט נישט קיין SKILL.md־פֿאָרויסקוק.',
      trust: {
        builtin: 'איינגעבויט',
        trusted: 'פֿאַרלאָזלעך',
        community: 'קהילה'
      },
      verdictSafe: 'זיכער',
      verdictCaution: 'כאָשעד',
      verdictDangerous: 'געפֿערלעך',
      policyAllow: 'אינסטאַלאַציע דערלויבט',
      policyAsk: 'איבערקוקן פֿאַר אינסטאַלאַציע',
      policyBlock: 'אינסטאַלאַציע פֿאַרשלאָסן דורך פּאָליטיק',
      findings: count => `${count} געפינען${count === 1 ? '' : 's'}`,
      noFindings: 'קיין זיכערקייט־געפֿינסן.',
      installStarted: name => `אינסטאַלירט ${name}...`,
      uninstallStarted: name => `אָפּאינסטאַלירט ${name}...`,
      updateStarted: 'דערהײַנטיקט אינסטאַלירטע פֿעיִקייטן...',
      actionFailed: 'פֿעיִקייט־אַקציע דורכגעפֿאַלן',
      actionLog: 'אַקציע־פּראָטאָקאָל',
      loadFailed: 'פֿעיִקייט־האַב האָט נישט געקענט לאָדן ווערן',
      previewFailed: 'פֿעיִקייט־פֿאָרויסקוק דורכגעפֿאַלן',
      scanFailed: 'זיכערקייט־סריקענונג דורכגעפֿאַלן',
      searchFailed: 'האַב־זוך דורכגעפֿאַלן'
    },
    tabPlugins: 'פּלאַגינס',
    searchPlugins: 'זוך פּלאַגינס...',
    pluginsCount: n => `${n} פּלוגינס`,
    pluginsEmptyTitle: 'קיין פּלאַגינס זענען נישט געפונען געוואָרן',
    pluginsEmptyDesc:
      'אינסטאַליר איינס פון אַ Git רעפּאָזיטאָריִם אויבן — אַגענט-פּלאַגינס בלייבן אינאַקטיוו ביז זיי ווערן ענאַבלד.',
    pluginsNoMatch: 'קיין פּלאַגין פאַס ט נישט צו דעם זוך',
    pluginsLoadFailed: 'איז נישט געגליכט צו לאָדן פּלאַגינס',
    pluginsInstall: 'אינסטאַלירן',
    pluginsInstallOk: name => `פּלאַגין "${name}" איז אינסטאַלירט`,
    pluginsInstallFailed: 'אינסטאַלאַציע איז פֿעלערדיק',
    pluginsInstallPlaceholder: 'בעזיצער/רעפּאָ אָדער https://github.com/owner/repo',
    pluginsRescan: 'רע-סקאַן',
    pluginsRescanFailed: 'רע-סקאַן איז פֿעלערדיק',
    pluginsStatusDisabled: 'דיסעיבלד',
    pluginsStatusEnabled: 'ענאַבלד',
    pluginsSearchFailed: 'GitHub זוך איז פֿעלערדיק',
    pluginsDiscoverAction: query => `זוך אויף GitHub פֿאַר "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} ריפּאָזיטאָריעס מיט טאַג openamer-plugin פֿאַר "${query}"`,
    pluginsDiscoverEmpty: query =>
      `נישט געפונען אויף GitHub פֿאַר "${query}" — דער זוך געפֿינט נאָר רעפּאָזיטאָריים מיט דעם openamer-plugin טאָפּיק, און נישט-אַוטענטיקאַטירט GitHub זוך האָט אַ לימיט. אינסטאַליר אַ פֿון אַ גענויעם בעזיצער/רעפּאָ אויבן אַנשטאָט דעם.`,
    pluginsStatusInactive: 'אינאַקטיוו',
    pluginsToggleFailed: 'איז נישט געגליכט צו טוישן דעם פּלאַגין סטאַטוס'
  },
  starmap: {
    title: 'זכּרון־גראַפֿיק',
    subtitle: (nodes, clusters) => `${nodes} פֿעיִקייטן אין ${clusters} קאַטעגאָריעס`,
    close: 'פֿאַרמאַכן די זכּרון־גראַפֿיק',
    refresh: 'דערפֿרישן',
    memory: 'זכּרון',
    filterAll: 'אַלע',
    filterUsed: 'באַנוצטע',
    filterLearned: 'געלערנטע',
    viewGraph: 'גראַפֿיק',
    loadFailed: 'נישט געקענט לאָדן די זכּרון־גראַפֿיק',
    loading: 'לאָדט…',
    emptyTitle: 'נאָך גאָרנישט געלערנט',
    emptyDesc: 'ווי OpenAmer בויט פֿעיִקייטן און זכּרונות פֿאַר אייער אַרבעט, דערשיינען זיי דאָ.',
    share: 'טיילן די מאַפּע',
    shareHint:
      'קאָפּירט דעם קאָד צו טיילן די מאַפּע, אָדער לייגט אַרײַן איינעם צו לאָדן. ער שליסט נאָר דעם אויסלייג, נישט אייער זכּרון אָדער פֿעיִקייט־טעקסט.',
    shareTitle: 'אימפּאָרטירן / עקספּאָרטירן מאַפּע',
    sharePlaceholder: 'לייגט אַרײַן אַ מאַפּע־קאָד…',
    copy: 'קאָפּירן דעם מאַפּע־קאָד',
    copied: 'קאָפּירט!',
    importMap: 'אימפּאָרטירן אַ מאַפּע',
    importBtn: 'לאָדן',
    importEmpty: 'לייגט אַרײַן אַ מאַפּע־קאָד צו לאָדן.',
    importSuccess: nodes => `געלאָדן אַ מאַפּע מיט ${nodes} ${nodes === 1 ? 'node' : 'nodes'}.`,
    importedBadge: 'אימפּאָרטירטע מאַפּע',
    resetToMine: 'צוריק צו מײַן מאַפּע'
  },
  agents: {
    close: 'פֿאַרמאַכן אַגענטן',
    title: 'אָפּשטאַמונג־בוים',
    subtitle: 'לעבעדיקע אונטער־אַגענט־אַקטיוויטעט פֿאַרן איצטיקן איבערגאַנג.',
    emptyTitle: 'קיין לעבעדיקע אונטער־אַגענטן',
    emptyDesc: 'ווען אַן איבערגאַנג דעלאַגירט אַרבעט, שטראָמען קינד־אַגענטן זייער פּראָגרעס אַהער.',
    running: 'לויפֿט',
    failed: 'דורכגעפֿאַלן',
    done: 'פֿאַרטיק',
    streaming: 'שטראָמט',
    files: 'טעקעס',
    moreFiles: count => `+${count} נאָך טעקעס`,
    delegation: index => `דעלאַגאַציע ${index}`,
    workers: count => `${count} אַרבעטער`,
    workersActive: count => `${count} אַקטיוו`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} אַקטיוו`,
    failedCount: count => `${count} דורכגעפֿאַלן`,
    toolsCount: count => `${count} געצייג`,
    filesCount: count => `${count} טעקעס`,
    updatedAgo: age => `דערהײַנטיקט ${age}`,
    ageNow: 'איצט',
    ageSeconds: seconds => `${seconds}s צוריק`,
    ageMinutes: minutes => `${minutes}m צוריק`,
    ageHours: hours => `${hours}h צוריק`,
    ageDays: days => `${days}d צוריק`,
    durationSeconds: seconds => `${seconds}ס`,
    durationMinutes: (minutes, seconds) => `${minutes}מ ${seconds}ס`,
    tokens: value => `${value} טאָק`
  },
  commandCenter: {
    close: 'פֿאַרמאַכן דאָס באַפֿעלן־צענטער',
    paletteTitle: 'באַפֿעלן־פּאַליטרע',
    back: 'צוריק',
    searchPlaceholder: 'זוכן סעסיעס, אַנזיכטן און אַקציעס',
    goTo: 'גיין צו',
    goToSession: 'גיין צו דער סעסיע',
    branches: 'צווייגן',
    commands: 'באַפֿעלן',
    startInBranch: branch => `נײַער שמועס אין ${branch}`,
    commandCenter: 'באַפֿעלן־צענטער',
    appearance: 'אויסזען',
    settings: 'איינשטעלונגען',
    changeTheme: 'ענדערן טעמע',
    changeColorMode: 'ענדערן קאָליר־מאָדוס…',
    pets: {
      title: 'חיות',
      placeholder: 'זוכן חיות…',
      loading: 'לאָדן די petdex־גאַלעריע…',
      error: 'נישט געקענט דערגרייכן די petdex־גאַלעריע.',
      staleBackend: 'הויבט OpenAmer ווידער אָן צו באַנוצן חיות — דער סערווירער איז עלטער ווי די פֿונקציע.',
      empty: 'קיין פּאַסנדיקע חיות.',
      turnOff: 'אָפּשטעלן',
      turnOn: 'אַקטיווירן',
      installed: 'אינסטאַלירט',
      generatedTag: 'דערצייגט',
      adoptFailed: 'נישט געקענט אָננעמען די חיה.',
      toggleFailed: 'נישט געקענט טוישן די חיה.',
      noneAvailable: 'קיין חיה נישט פֿאַראַן — קליקט איינע אונטן צו אינסטאַלירן.'
    },
    generatePet: {
      title: 'דערצייגן אַ חיה',
      placeholder: 'באַשרײַבט אַ חיה צו דערצייגן…',
      promptHint: 'שרײַבט אַ באַשרײַבונג, דערנאָך דריקט Enter צו אַנטוואַרפֿן פֿיר אויסזעענדיקע.',
      readyHint: 'דריקט Enter צו אַנטוואַרפֿן פֿיר אויסזעענדיקע פֿון אייער באַשרײַבונג.',
      generate: 'דערצייגן',
      generating: 'דערצייגט…',
      retry: 'נאָכאַמאָל פּרוּוון',
      hatch: 'אויסזאַפּן',
      spawning: 'דערצייגט…',
      hatching: 'דערצייגט אייער חיה…',
      hatchingSub: 'ברענגט זי צום לעבן…',
      hatched: 'זי איז אויסגעזאַפּט!',
      hatchRow: (_state, done, total) => `אַנטוואַרפֿט פֿראַם ${done} פֿון ${total}…`,
      hatchComposing: 'צונויפֿשטעלט…',
      hatchSaving: 'כּמעט דאָרט…',
      namePlaceholder: 'גיט אַ נאָמען צו אייער חיה',
      staleBackend: 'דערהײַנטיקט OpenAmer צו דערצייגן חיות.',
      backgroundHint: 'איר קענט דאָס פֿאַרמאַכן — OpenAmer וועט אייך מעלדן ווען עס איז פֿאַרטיק.',
      slowProviderHint: 'דאָס קען דויערן עטלעכע מינוט',
      remix: 'איבערמאַכן',
      remixConfirmTitle: 'איבערמאַכן דעם אויסזען?',
      remixConfirmBody:
        'דאָס דערצייגט אַ נײַע סכום אַנטוואַרפן מיט דעם אַלס אָנהייבּפּונקט. עס קען דויערן עטלעכע מינוט.',
      genericError: 'דערצייגונג דורכגעפֿאַלן — פּרוּווט ווידער אָדער קליקט אַ פֿאָרשלאָג.',
      referenceImageTooLarge: 'דאָס רעפֿערענץ־בילד איז צו גרויס. באַנוצט איינס אונטער 16 MB.',
      referenceImageInvalid: 'נישט געקענט לייענען דאָס רעפֿערענץ־בילד. פּרוּווט PNG, JPG, WebP אָדער GIF.',
      adopt: 'אָננעמען',
      startOver: 'אָנהייבן פֿון נײַ'
    },
    installTheme: {
      title: 'אינסטאַלירן אַ טעמע…',
      pageTitle: 'אינסטאַלירן אַ טעמע',
      placeholder: 'זוכן אין VS Code Marketplace...',
      loading: 'זוכט אין Marketplace...',
      error: 'נישט געקענט דערגרייכן דעם Marketplace.',
      empty: 'קיין פּאַסנדיקע טעמעס.',
      install: 'אינסטאַלירן',
      installing: 'אינסטאַלירט...',
      installed: 'אינסטאַלירט',
      installs: count => `${count} אינסטאַלאַציעס`
    },
    settingsFields: 'איינשטעלונג־פֿעלדער',
    mcpServers: 'MCP־סערווירער',
    archivedChats: 'אַרכיווירטע שמועסן',
    sections: {
      maintenance: 'אויפֿהאַלטונג',
      sessions: 'סעסיעס',
      system: 'סיסטעם',
      usage: 'באַניץ'
    },
    sectionDescriptions: {
      maintenance: 'דיאַגנאָסטיק, באַקאַפּס, קוראַטאָר און זכּרון־דאַטן',
      sessions: 'זוכן און פֿירן סעסיעס',
      system: 'סטאַטוס, פּראָטאָקאָלן און סיסטעם־אַקציעס',
      usage: 'טאָקענס, קאָסטן און פֿעיִקייט־אַקטיוויטעט איבער דער צײַט'
    },
    nav: {
      newChat: {
        title: 'נײַע סעסיע',
        detail: 'אָנהייבן אַ נײַע סעסיע'
      },
      settings: {
        title: 'איינשטעלונגען',
        detail: 'באַשטימען OpenAmer desktop'
      },
      skills: {
        title: 'פֿעיִקייטן',
        detail: 'פֿעיִקייטן, געצייג און MCP־סערווירער'
      },
      messaging: {
        title: 'מעלדונגען',
        detail: 'באַשטימען Telegram, Slack, Discord און מער'
      },
      artifacts: {
        title: 'אַרטעפֿאַקטן',
        detail: 'בלעטערן דערצייגטע אַרויסגאַבן'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'סעסיע־פּאַנעל',
        detail: 'זוכן, אָנהעפֿטן און פֿירן סעסיעס'
      },
      system: {
        title: 'סיסטעם־פּאַנעל',
        detail: 'שער־סטאַטוס, פּראָטאָקאָלן, ווידער־אָנהייבן/דערהײַנטיקן'
      },
      usage: {
        title: 'באַניץ־פּאַנעל',
        detail: 'טאָקענס, קאָסטן און פֿעיִקייט־אַקטיוויטעט'
      }
    },
    providerNavigate: 'נאַוויגירן',
    providerSessions: 'סעסיעס',
    refresh: 'דערפֿרישן',
    refreshing: 'דערפֿרישט...',
    noResults: 'קיין פּאַסנדיקע רעזולטאַטן.',
    pinSession: 'אָנהעפֿטן די סעסיע',
    unpinSession: 'אָפּהעפֿטן די סעסיע',
    exportSession: 'עקספּאָרטירן די סעסיע',
    deleteSession: 'אויסמעקן די סעסיע',
    noSessions: 'נאָך קיין סעסיעס.',
    gatewayRunning: 'מעלדונג־שער לויפֿט',
    gatewayStopped: 'מעלדונג־שער אָפּגעשטעלט',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · אַקטיווע סעסיעס ${count}`,
    restartGateway: 'ווידער אָנהייבן דעם שער',
    gatewayRestartFailed: 'ווידער־אָנהייבן פֿונעם שער דורכגעפֿאַלן.',
    updateOpenAmer: 'דערהײַנטיקן OpenAmer',
    actionRunning: 'לויפֿט',
    actionDone: 'פֿאַרטיק',
    actionFailed: 'דורכגעפֿאַלן',
    actionStartedWaiting: 'אַקציע אָנגעהויבן, וואַרט אויפֿן סטאַטוס...',
    loadingStatus: 'לאָדן סטאַטוס...',
    recentLogs: 'לעצטע פּראָטאָקאָלן',
    noLogs: 'נאָך קיין פּראָטאָקאָלן געלאָדן.',
    days: count => `${count}ט`,
    statSessions: 'סעסיעס',
    statApiCalls: 'API־אויפֿרופֿן',
    statTokens: 'טאָקענס אַרײַן/אַרויס',
    statCost: 'געשאַצטער קאָסטן',
    actualCost: cost => `טאַקע ${cost}`,
    loadingUsage: 'לאָדן באַניץ...',
    noUsage: period => `קיין באַניץ אין די לעצטע ${period} טעג.`,
    retry: 'נאָכאַמאָל פּרוּוון',
    dailyTokens: 'טעגלעכע טאָקענס',
    input: 'אַרײַנגאַנג',
    output: 'אַרויסגאַנג',
    noDailyActivity: 'קיין טעגלעכע אַקטיוויטעט.',
    topModels: 'העכסטע מאָדעלן',
    noModelUsage: 'נאָך קיין מאָדעל־באַניץ.',
    topSkills: 'העכסטע פֿעיִקייטן',
    noSkillActivity: 'נאָך קיין פֿעיִקייט־אַקטיוויטעט.',
    actions: count => `${count} אַקציעס`,
    logFile: 'פּראָטאָקאָל־טעקע',
    logLevel: 'ניוואָ',
    logSearchPlaceholder: 'פֿילטערן פּראָטאָקאָל־שורות...',
    maintenance: {
      runOps: 'דיאַגנאָסטיק',
      doctor: 'אויספֿירן doctor',
      doctorDesc: 'פּרוּוון די געזונט פֿון אינסטאַלאַציע, קאָנפֿיגוראַציע און פֿאַרזאָרגער',
      securityAudit: 'זיכערקייט־אוידיט',
      securityAuditDesc: 'סרקענען קאָנפֿיגוראַציע און פֿעיִקייטן פֿאַר ריזיקאָנטע איינשטעלונגען',
      backup: 'שאַפֿן אַ באַקאַפּ',
      backupDesc: 'צִיפּן קאָנפֿיגוראַציע, זכּרונות, פֿעיִקייטן און סעסיעס',
      debugShare: 'דעבוג־טיילן',
      debugShareDesc:
        'אַרויפֿלאָדן אַ רייניקטן באַריכט + פּראָטאָקאָלן, באַקומען טיילבאַרע לינקען (מעקט זיך אַליין אויס אין 6 שעה)',
      debugShareRunning: 'לאָדט אַרויף דעם דעבוג־באַריכט...',
      debugShareLinks: 'טייל־לינקען',
      debugShareFailed: 'דעבוג־טיילן דורכגעפֿאַלן',
      copyLink: 'קאָפּירן דעם לינק',
      linkCopied: 'לינק קאָפּירט',
      curator: 'פֿעיִקייט־קוראַטאָר',
      curatorDesc: 'הינטערגרונט־איבערקוק וואָס אַרכיווירט פֿאַרלאָזנע אַגענט־געשאַפֿענע פֿעיִקייטן',
      curatorPaused: 'אָפּגעשטעלט',
      curatorActive: 'אַקטיוו',
      curatorDisabled: 'צוגעמאַכט',
      curatorLastRun: when => `לעצטער לויף ${when}`,
      curatorNeverRan: 'קיינמאָל נישט געלאָפֿן',
      pause: 'פּויזע',
      resume: 'ממשיך זיין',
      runNow: 'איצט אויספֿירן',
      memoryData: 'זכּרון־דאַטן',
      memoryDataDesc: 'איינגעבויטע זכּרון־טעקעס אַרײַנגעשפּריצט אין יעדער סעסיע',
      memoryProvider: name => `אַקטיווער פֿאַרזאָרגער: ${name}`,
      builtinMemory: 'איינגעבויט',
      memoryFile: 'אַגענט־זכּרון (MEMORY.md)',
      userFile: 'באַנוצער־פּראָפֿיל (USER.md)',
      bytes: size => size,
      empty: 'ליידיק',
      resetMemory: 'צוריקשטעלן דעם זכּרון',
      resetUser: 'צוריקשטעלן דעם פּראָפֿיל',
      resetAll: 'צוריקשטעלן ביידע',
      resetConfirm: target => `אויסמעקן ${target}? דאָס קען נישט צוריקגעמאַכט ווערן.`,
      resetDone: files => `אויסגעמעקט ${files}.`,
      resetFailed: 'זכּרון־צוריקשטעלן דורכגעפֿאַלן',
      actionStarted: name => `${name} אָנגעהויבן — נאָכגייט דעם פּראָטאָקאָל...`,
      actionFailed: name => `${name} האָט נישט געקענט אָנהייבן`,
      running: 'לויפֿט...',
      viewLog: 'אַקציע־פּראָטאָקאָל'
    }
  },
  messaging: {
    search: 'זוכן מעלדונגען...',
    loading: 'לאָדן מעלדונג־פּלאַטפֿאָרמען...',
    loadFailed: 'מעלדונג־פּלאַטפֿאָרמען האָבן נישט געקענט לאָדן ווערן',
    states: {
      connected: 'פֿאַרבונדן',
      connecting: 'פֿאַרבינדונג',
      disabled: 'אָפּגעשטעלט',
      fatal: 'טעות',
      gateway_stopped: 'מעלדונג־שער אָפּגעשטעלט',
      not_configured: 'דאַרף איינשטעלונג',
      pending_restart: 'נייטיק אַ ווידער־אָנהייב',
      retrying: 'פּרוּווט ווידער',
      startup_failed: 'אָנהייב דורכגעפֿאַלן'
    },
    unknown: 'אומבאַקאַנט',
    hintPendingRestart: 'הויבט דעם שער ווידער אָן פֿון דער סטאַטוס־לײַסטע צו אָנווענדן די ענדערונג.',
    hintGatewayStopped: 'הויבט דעם שער אָן פֿון דער סטאַטוס־לײַסטע צו פֿאַרבינדן זיך.',
    credentialsSet: 'באַשײַנונגען באַשטימט',
    needsSetup: 'דאַרף איינשטעלונג',
    gatewayStopped: 'מעלדונג־שער אָפּגעשטעלט',
    getCredentials: 'באַקומט אייערע באַשײַנונגען',
    openSetupGuide: 'עפֿענען די איינשטעלונג־אָנווײַזונג',
    required: 'נייטיק',
    recommended: 'רעקאָמענדירט',
    advanced: count => `פֿאָרגעשריטן (${count})`,
    noTokenNeeded:
      'די פּלאַטפֿאָרם דאַרף נישט קיין טאָקען דאָ. באַנוצט די אָנווײַזונג אויבן, דערנאָך אַקטיווירט זי אונטן.',
    enabled: 'אַקטיווירט',
    disabled: 'אָפּגעשטעלט',
    unsavedChanges: 'נישט געהיטענע ענדערונגען',
    saving: 'היט אויף...',
    saveChanges: 'אויפֿהיטן ענדערונגען',
    saved: 'געהיט',
    replaceValue: 'פֿאַרבײַטן דעם איצטיקן ווערט',
    openDocs: 'עפֿענען דאָקומענטן',
    clearField: key => `אויסליידיקן ${key}`,
    enableAria: name => `אַקטיווירן ${name}`,
    disableAria: name => `אָפּשטעלן ${name}`,
    platformEnabled: name => `${name} אַקטיווירט`,
    platformDisabled: name => `${name} אָפּגעשטעלט`,
    restartToApply: 'די ענדערונג גילט נאָך אַ ווידער־אָנהייב פֿונעם שער.',
    setupSaved: name => `${name}־איינשטעלונג געהיט`,
    restartToReconnect: 'נײַע באַשײַנונגען גילטן נאָך אַ ווידער־אָנהייב פֿונעם שער.',
    keyCleared: key => `${key} אויסגעליידיקט`,
    setupUpdated: name => `די ${name}־איינשטעלונג איז דערהײַנטיקט געוואָרן.`,
    failedUpdate: name => `דורכגעפֿאַלן צו דערהײַנטיקן ${name}`,
    failedSave: name => `דורכגעפֿאַלן צו אויפֿהיטן ${name}`,
    failedClear: key => `דורכגעפֿאַלן צו אויסליידיקן ${key}`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'באָט־טאָקען',
        help: 'שאַפֿט אַ באָט מיט @BotFather, דערנאָך לייגט אַרײַן דעם טאָקען וואָס ער גיט אייך.',
        placeholder: 'לייגט אַרײַן דעם Telegram־באָט־טאָקען'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'דערלויבטע Telegram־באַנוצער־IDס',
        help: 'רעקאָמענדירט. נומערישע IDס צעשיידט מיט קאָמעס פֿון @userinfobot. אָן דעם קען יעדער שיקן אַ דירעקט־מעלדונג צו אייער באָט.'
      },
      TELEGRAM_PROXY: {
        label: 'פּראָקסי־URL',
        help: 'נייטיק נאָר אויף נעצן וואו Telegram איז פֿאַרשלאָסן.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'באָט־טאָקען',
        help: 'שאַפֿט אַן אַפּליקאַציע אין דעם Discord Developer Portal, לייגט צו אַ באָט, דערנאָך לייגט אַרײַן זיין טאָקען.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'דערלויבטע Discord־באַנוצער־IDס',
        help: 'רעקאָמענדירט. Discord־באַנוצער־IDס צעשיידט מיט קאָמעס.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ענטפֿער־סטיל',
        help: 'first, all, אָדער off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'דערלויבן אַלע Discord־באַנוצער',
        help: 'נאָר פֿאַר אַנטוויקלונג. ווען אמת, קען יעדער שיקן צום באָט אָן אַ דערלויבניש־ליסטע.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'היים־קאַנאַל־ID',
        help: 'קאַנאַל וואו דער באָט שיקט פּראָאַקטיווע מעלדונגען (cron־אַרויסגאַנג, דערמאָנונגען).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'היים־קאַנאַל־נאָמען',
        help: 'אַנצייג־נאָמען פֿאַרן היים־קאַנאַל אין פּראָטאָקאָלן און סטאַטוס.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'דערלויבן אַלע iMessage־באַנוצער',
        help: 'ווען אמת, איבערשפּרינגט די BlueBubbles־ליסטע.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'דערלויבן אַלע Mattermost־באַנוצער'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'היים־קאַנאַל'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'דערלויבן אַלע QQ־באַנוצער'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ־היים־קאַנאַל',
        help: 'פֿאַרבאַשטימטער קאַנאַל אָדער גרופּע פֿאַר cron־איבערגאַבע.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ־היים־קאַנאַל־נאָמען'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack־באָט־טאָקען',
        help: 'באַנוצט דעם באָט־טאָקען פֿון OAuth & Permissions נאָך איר האָט אינסטאַלירט אייער Slack־אַפּ.',
        placeholder: 'לייגט אַרײַן דעם Slack־באָט־טאָקען'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack־אַפּ־טאָקען',
        help: 'באַנוצט דעם אַפּ־ניוואָ־טאָקען נייטיק פֿאַרן Socket־מאָדוס.',
        placeholder: 'לייגט אַרײַן דעם Slack־אַפּ־טאָקען'
      },
      SLACK_ALLOWED_USERS: {
        label: 'דערלויבטע Slack־באַנוצער־IDס',
        help: 'רעקאָמענדירט. Slack־באַנוצער־IDס צעשיידט מיט קאָמעס.'
      },
      MATTERMOST_URL: {
        label: 'סערווירער־URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'באָט־טאָקען'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'דערלויבטע באַנוצער־IDס',
        help: 'רעקאָמענדירט. Mattermost־באַנוצער־IDס צעשיידט מיט קאָמעס.'
      },
      MATRIX_HOMESERVER: {
        label: 'היים־סערווירער־URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'צוטריט־טאָקען'
      },
      MATRIX_USER_ID: {
        label: 'באָט־באַנוצער־ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'דערלויבטע Matrix־באַנוצער־IDס',
        help: 'רעקאָמענדירט. באַנוצער־IDס צעשיידט מיט קאָמעס אין פֿאָרמ @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal־בריק־URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL פֿון אַ לויפֿנדיקער signal-cli REST־בריק.'
      },
      SIGNAL_ACCOUNT: {
        label: 'טעלעפֿאָן־נומער',
        help: 'דער נומער רעגיסטרירט מיט אייער signal-cli־בריק.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'דערלויבטע Signal־באַנוצער',
        help: 'רעקאָמענדירט. Signal־אידענטיפֿיקאַטאָרן צעשיידט מיט קאָמעס.'
      },
      WHATSAPP_ENABLED: {
        label: 'אַקטיווירן די WhatsApp־בריק',
        help: "באַשטימט אויטאָמאַטיש דורכן שלטער אונטן. לאָזט עס אַזוי ס'איז ס'איר ווייסט נישט אַז איר דאַרפֿט עס."
      },
      WHATSAPP_MODE: {
        label: 'בריק־מאָדוס'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'דערלויבטע WhatsApp־באַנוצער',
        help: 'רעקאָמענדירט. טעלעפֿאָן־נומערן אָדער WhatsApp־IDס צעשיידט מיט קאָמעס.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'זוכן webhooks...',
    loading: 'לאָדן webhooks...',
    loadFailed: 'Webhooks האָבן נישט געקענט לאָדן ווערן',
    subscriptions: (count: number) => `אַבאָנעמענטן (${count})`,
    hint: 'אַבאָנעמענט־ענדערונגען לאָדן זיך איבער באַלד ווי דער אָננעמער לויפֿט. אָפּגעשטעלטע אַבאָנעמענטן וואַרפֿן אָפּ אַרײַנקומענדיקע געשעענישן.',
    empty: 'נאָך קיין webhook־אַבאָנעמענט.',
    disabledTitle: 'Webhook־אָננעמער אָפּגעשטעלט',
    disabledBody:
      'Webhooks זענען אַ באַזונדערע שער־פּלאַטפֿאָרם. אַקטיווירט זיי דאָ צו אָננעמען אַרײַנקומענדיקע HTTP־געשעענישן; שמועס־קאַנאַלן זענען נייטיק נאָר ווען אַן אַבאָנעמענט גיט איבער צו Telegram, Discord, Slack אָדער אַן אַנדער קאַנאַל.',
    enable: 'אַקטיווירן webhooks',
    enabling: 'אַקטיווירט...',
    enabled: (name: string) => `אַקטיווירט: "${name}"`,
    disabled: (name: string) => `אָפּגעשטעלט: "${name}"`,
    enableRow: 'אַקטיווירן',
    disableRow: 'אָפּשטעלן',
    delete: 'אויסמעקן',
    deleting: 'מעקט אויס...',
    deleted: 'Webhook אויסגעמעקט',
    deleteTitle: 'אויסמעקן דעם webhook',
    deleteDescPrefix: 'דאָס וועט אויף אייביק אַוועקנעמען ',
    deleteDescSuffix: '. דאָס קען נישט צוריקגעמאַכט ווערן.',
    deleteFailed: (name: string) => `דורכגעפֿאַלן צו אויסמעקן "${name}"`,
    toggleFailed: (name: string) => `דורכגעפֿאַלן צו דערהײַנטיקן "${name}"`,
    newSubscription: 'נײַער אַבאָנעמענט',
    restarting: 'שער הויבט ווידער אָן...',
    restartNeeded:
      'Webhooks זענען אַקטיווירט, אָבער דער שער דאַרף נאָך אַ ווידער־אָנהייב פֿאַר דער אָננעמער קען אַרויף.',
    restartGateway: 'ווידער אָנהייבן דעם שער',
    restartingGateway: 'הויבט ווידער אָן...',
    restartFailed: (detail: string) => `ווידער־אָנהייבן פֿונעם שער דורכגעפֿאַלן${detail}`,
    enabledRestarting: 'Webhooks אַקטיווירט; שער הויבט ווידער אָן...',
    all: '(אַלע)',
    deliverOnly: 'נאָר איבערגעבן',
    createdTitle: 'אַבאָנעמענט געשאַפֿן',
    createdSecretHint: 'קאָפּירט דאָס סוד איצט — עס ווערט נאָר איין מאָל געוויזן.',
    webhookUrl: 'Webhook־URL',
    secretOnce: 'סוד (איין מאָל געוויזן)',
    done: 'פֿאַרטיק',
    fieldName: 'נאָמען',
    fieldNamePlaceholder: 'למשל github-push',
    fieldDescription: 'באַשרײַבונג',
    fieldDescriptionPlaceholder: 'וואָס דער webhook טוט (אָפּציאָנעל)',
    fieldEvents: 'געשעענישן',
    fieldEventsPlaceholder: 'צעשיידט מיט קאָמעס, לאָזט ליידיק פֿאַר אַלע',
    fieldSkills: 'פֿעיִקייטן',
    fieldSkillsPlaceholder: 'פֿעיִקייט־נעמען צעשיידט מיט קאָמעס (אָפּציאָנעל)',
    fieldDeliver: 'איבערגעבן צו',
    fieldDeliverOnly: 'נאָר איבערגעבן די נוץלאַסט',
    fieldPrompt: 'פּראָמפּט',
    fieldPromptPlaceholder: 'אַנווײַזונגען פֿאַרן אַגענט ווען דער webhook צינדט זיך (אָפּציאָנעל)',
    nameRequired: 'נאָמען נייטיק',
    create: 'שאַפֿן',
    creating: 'שאַפֿט...',
    created: 'געשאַפֿן',
    createFailed: (detail: string) => `דורכגעפֿאַלן צו שאַפֿן: ${detail}`,
    copy: 'קאָפּירן',
    deliverOptions: {
      log: 'פּראָטאָקאָל',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'עמעיל',
      github_comment: 'GitHub־באַמערקונג'
    }
  },
  profiles: {
    close: 'פֿאַרמאַכן פּראָפֿילן',
    nameHint: 'קליינע אותיות, ציפֿערן, בינדשטרעכל און אונטערשטרעכל. מוז אָנהייבן מיט אַן אות אָדער אַ ציפֿער.',
    title: 'פּראָפֿילן',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'זוכן פּראָפֿילן...',
    loading: 'לאָדן פּראָפֿילן...',
    newProfile: 'נײַער פּראָפֿיל',
    allProfiles: 'אַלע פּראָפֿילן',
    showAllProfiles: 'ווײַזן אַלע פּראָפֿילן',
    switchToProfile: name => `אַריבערגיין צו ${name}`,
    manageProfiles: 'פֿירן פּראָפֿילן…',
    actionsFor: name => `אַקציעס פֿאַר ${name}`,
    color: 'קאָליר…',
    colorFor: name => `קאָליר פֿאַר ${name}`,
    setColor: color => `באַשטימען קאָליר ${color}`,
    autoColor: 'אויטאָ',
    noProfiles: 'נאָך קיין פּראָפֿילן.',
    selectPrompt: 'קליקט אַ פּראָפֿיל צו זען זיינע פּרטים.',
    refresh: 'דערפֿרישן פּראָפֿילן',
    refreshing: 'דערפֿרישט פּראָפֿילן',
    default: 'פֿאַרבאַשטימט',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'סביבה',
    defaultBadge: 'פֿאַרבאַשטימט',
    rename: 'באַנייען',
    renameMenu: 'באַנייען…',
    editSoul: 'רעדאַקטירן SOUL.md…',
    copySetup: 'קאָפּירן די איינשטעלונג',
    copying: 'קאָפּירט...',
    modelLabel: 'מאָדעל',
    skillsLabel: 'פֿעיִקייטן',
    notSet: 'נישט באַשטימט',
    soulDesc: 'דער סיסטעם־פּראָמפּט און די פּערסאָנע־אַנווײַזונגען איינגעבויט אין דעם פּראָפֿיל.',
    soulOptional: 'אָפּציאָנעל',
    soulPlaceholder: mode => `דער סיסטעם־פּראָמפּט / די פּערסאָנע פֿאַר דעם פּראָפֿיל.
לאָזט ליידיק צו האַלטן די ${mode}־פֿאַרבאַשטימונג.`,
    soulPlaceholderCloned: 'געקלאָנט',
    soulPlaceholderEmpty: 'ליידיק',
    unsavedChanges: 'נישט געהיטענע ענדערונגען',
    loadingSoul: 'לאָדן SOUL.md...',
    emptySoul: 'ליידיקער SOUL.md — אָנהייבט צו שרײַבן די פּערסאָנע...',
    saving: 'היט אויף...',
    saveSoul: 'אויפֿהיטן SOUL.md',
    deleteTitle: 'אויסמעקן דעם פּראָפֿיל?',
    deleteDescPrefix: 'דאָס וועט אויסמעקן ',
    deleteDescMid: ' און אַוועקנעמען זיין ',
    deleteDescSuffix: ' פּאַפּקע. דאָס קען נישט צוריקגעמאַכט ווערן.',
    deleting: 'מעקט אויס...',
    createDesc: 'פּראָפֿילן זענען אומאָהענגיקע OpenAmer־סבֿיבֿות: באַזונדערע קאָנפֿיגוראַציע, פֿעיִקייטן און SOUL.md.',
    nameLabel: 'נאָמען',
    cloneFrom: 'קלאָנען פֿון',
    cloneFromNone: 'קיין (ליידיק)',
    cloneFromDesc: 'קאָפּירט קאָנפֿיגוראַציע, פֿעיִקייטן און SOUL.md פֿונעם אויסגעקליבענעם מקור־פּראָפֿיל.',
    cloneFromDefault: 'קלאָנען פֿונעם פֿאַרבאַשטימטן',
    cloneFromDefaultDesc: 'קאָפּירן קאָנפֿיגוראַציע, פֿעיִקייטן און SOUL.md פֿון אייער פֿאַרבאַשטימטן פּראָפֿיל.',
    invalidName: hint => `אומגילטיקער נאָמען. ${hint}`,
    nameRequired: 'א נאָמען איז נייטיק.',
    creating: 'שאַפֿט...',
    createAction: 'שאַפֿן אַ פּראָפֿיל',
    renameTitle: 'באַנייען דעם פּראָפֿיל',
    renameDescPrefix: 'באַנייען דערהײַנטיקט דעם פּראָפֿיל־פּאַפּקע און סיי וועלכע פֿאַרפּעק־סקריפּטן אין ',
    renameDescSuffix: '.',
    newNameLabel: 'נײַער נאָמען',
    renaming: 'באַנייט...',
    created: 'פּראָפֿיל געשאַפֿן',
    renamed: 'פּראָפֿיל באַנייט',
    deleted: 'פּראָפֿיל אויסגעמעקט',
    setupCopied: 'איינשטעלונג־באַפֿעל קאָפּירט',
    soulSaved: 'SOUL.md געהיט',
    failedLoad: 'דורכגעפֿאַלן צו לאָדן פּראָפֿילן',
    failedDelete: 'דורכגעפֿאַלן צו אויסמעקן דעם פּראָפֿיל',
    failedCopy: 'דורכגעפֿאַלן צו קאָפּירן דעם איינשטעלונג־באַפֿעל',
    failedLoadSoul: 'דורכגעפֿאַלן צו לאָדן SOUL.md',
    failedSaveSoul: 'דורכגעפֿאַלן צו אויפֿהיטן SOUL.md',
    failedCreate: 'דורכגעפֿאַלן צו שאַפֿן דעם פּראָפֿיל',
    failedRename: 'דורכגעפֿאַלן צו באַנייען דעם פּראָפֿיל'
  },
  cron: {
    close: 'פֿאַרמאַכן cron',
    title: 'פּלאַנירטע אַרבעטן',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'זוכן cron־אַרבעטן...',
    loading: 'לאָדן cron־אַרבעטן...',
    states: {
      enabled: 'אַקטיווירט',
      scheduled: 'פּלאַנירט',
      running: 'לויפֿט',
      paused: 'פּויזירט',
      disabled: 'אָפּגעשטעלט',
      error: 'טעות',
      completed: 'פֿאַרענדיקט'
    },
    deliveryLabels: {
      local: 'דער Desktop',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'עמעיל'
    },
    scheduleLabels: {
      daily: 'טעגלעך',
      weekdays: 'וואָכנטעג',
      weekly: 'וועכנטלעך',
      monthly: 'חודשלעך',
      hourly: 'שעה־ווײַז',
      'every-15-minutes': 'יעדע 15 מינוט',
      custom: 'אייגענע'
    },
    scheduleHints: {
      daily: 'יעדן טאָג אין 9:00',
      weekdays: 'מאָנטיק ביז פֿרײַטיק אין 9:00',
      weekly: 'יעדן מאָנטיק אין 9:00',
      monthly: 'דעם ערשטן טאָג פֿון יעדן חודש אין 9:00',
      hourly: 'אין אָנהייב פֿון יעדער שעה',
      'every-15-minutes': 'יעדע 15 מינוט',
      custom: 'Cron־סינטאַקס אָדער נאַטירלעכע שפּראַך'
    },
    days: {
      '0': 'זונטיק',
      '1': 'מאָנטיק',
      '2': 'דינסטיק',
      '3': 'מיטוואָך',
      '4': 'דאָנערשטיק',
      '5': 'פֿרײַטיק',
      '6': 'שבת',
      '7': 'זונטיק'
    },
    dayFallback: value => `טאָג ${value}`,
    everyDayAt: time => `יעדן טאָג אין ${time}`,
    weekdaysAt: time => `וואָכנטעג אין ${time}`,
    everyDayOfWeekAt: (day, time) => `יעדן ${day} אין ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `חודשלעך אויפֿן ${dayOfMonth}. טאָג אין ${time}`,
    topOfHour: 'אין אָנהייב פֿון יעדער שעה',
    everyHourAt: minute => `יעדע שעה אין :${minute}`,
    newCron: 'נײַער cron',
    emptyDescNew:
      'פּלאַנירט אַ פּראָמפּט צו לויפֿן אויף אַ cron־אויסדרוק. OpenAmer וועט אים אויספֿירן און איבערגעבן די רעזולטאַטן צו דער דעסטינאַציע וואָס איר קליקט.',
    emptyDescSearch: 'פּרוּווט אַ ברייטערן זוך.',
    emptyTitleNew: 'נאָך קיין פּלאַנירטע אַרבעטן',
    emptyTitleSearch: 'קיין פּאַסונג',
    last: 'לעצטע:',
    next: 'ווײַטערדיקע:',
    noRuns: 'נאָך קיין לויפֿן',
    manage: 'פֿירן',
    showRuns: 'ווײַזן לויפֿן',
    hideRuns: 'באַהאַלטן לויפֿן',
    runHistory: 'לויפֿן־היסטאָריע',
    actionsFor: title => `אַקציעס פֿאַר ${title}`,
    actionsTitle: 'cron־אַרבעט־אַקציעס',
    resume: 'ממשיך זיין cron',
    pause: 'פּויזירן cron',
    resumeTitle: 'ממשיך זיין',
    pauseTitle: 'פּויזע',
    triggerNow: 'איצט צינדן',
    edit: 'רעדאַקטירן cron',
    deleteTitle: 'אויסמעקן די cron־אַרבעט?',
    deleteDescPrefix: 'דאָס וועט אַוועקנעמען ',
    deleteDescSuffix: ' אויף אייביק. עס וועט תּיכּף אויפֿהערן צו צינדן.',
    deleting: 'מעקט אויס...',
    resumed: 'Cron ממשיך געוואָרן',
    paused: 'Cron פּויזירט',
    triggered: 'Cron געצינדן',
    deleted: 'Cron אויסגעמעקט',
    created: 'Cron געשאַפֿן',
    updated: 'Cron דערהײַנטיקט',
    failedLoad: 'דורכגעפֿאַלן צו לאָדן cron־אַרבעטן',
    failedUpdate: 'דורכגעפֿאַלן צו דערהײַנטיקן די cron־אַרבעט',
    failedTrigger: 'דורכגעפֿאַלן צו צינדן די cron־אַרבעט',
    failedDelete: 'דורכגעפֿאַלן צו אויסמעקן די cron־אַרבעט',
    failedSave: 'דורכגעפֿאַלן צו אויפֿהיטן די cron־אַרבעט',
    editTitle: 'רעדאַקטירן די cron־אַרבעט',
    createTitle: 'נײַע cron־אַרבעט',
    editDesc: 'דערהײַנטיקט די פּלאַנירונג, דעם פּראָמפּט אָדער די איבערגאַבע. ענדערונגען גילטן בײַם קומענדיקן לויף.',
    createDesc:
      'פּלאַנירט אַ פּראָמפּט צו לויפֿן אויטאָמאַטיש. באַנוצט cron־סינטאַקס אָדער אַ נאַטירלעכן אויסדרוק ווי "יעדע 15 מינוט".',
    nameLabel: 'נאָמען',
    namePlaceholder: 'מאָרגן־בריפֿינג',
    promptLabel: 'פּראָמפּט',
    promptPlaceholder: 'פֿאַסן די אומגעלייענע Slack־פֿעדעם און שיקט מיר די 5 בעסטע פּער ע־פּאָסט...',
    frequencyLabel: 'אָפטיקייט',
    deliverLabel: 'איבערגעבן צו',
    deliverNeedsHomeChannel: 'באַשטימט קודם אַ היים־קאַנאַל',
    modelLabel: 'מאָדעל',
    modelDefault: 'פֿאַרבאַשטימט (גלאָבאַלער מאָדעל)',
    customScheduleLabel: 'אייגענע פּלאַנירונג',
    customPlaceholder: '0 9 * * * אָדער weekdays at 9am',
    customHint: 'Cron־אויסדרוק, אָדער אויסדרוקן ווי "every hour" אָדער "weekdays at 9am".',
    optional: 'אָפּציאָנעל',
    promptRequired: 'א פּראָמפּט איז נייטיק.',
    promptScheduleRequired: 'א פּראָמפּט און אַ פּלאַנירונג זענען נייטיק.',
    scheduleRequired: 'א פּלאַנירונג איז נייטיק.',
    scriptOnlyEditHint: 'סקריפּט־בלויזיקע אַרבעט (אָן אַן AI־פּראָמפּט). אַרבעט־ID:',
    saveChanges: 'אויפֿהיטן ענדערונגען',
    createAction: 'שאַפֿן cron',
    tabs: {
      jobs: 'אַרבעטן',
      blueprints: 'בלויזדרוקן'
    },
    blueprints: {
      tab: 'בלויזדרוקן',
      startFrom: 'אָנהייבן פֿון',
      custom: 'אייגענע',
      subtitle: 'פֿאַרטיקע אויטאָמאַציעס',
      dialogDesc: 'פֿילט אויס די פּרטים און פּלאַנירט עס.',
      scheduleIt: 'פּלאַנירט עס',
      scheduling: 'פּלאַנירט...',
      scheduled: 'בלויזדרוק פּלאַנירט',
      loading: 'לאָדן בלויזדרוקן...',
      failedLoad: 'דורכגעפֿאַלן צו לאָדן בלויזדרוקן',
      emptyTitle: 'קיין בלויזדרוקן פֿאַראַן',
      emptyDesc: 'קיין אויטאָמאַציע־בלויזדרוקן פֿאַראַן אויף דעם סערווירער.'
    },
    runOk: 'אָקיי',
    runFailed: 'דורכגעפֿאַלן'
  },
  artifacts: {
    search: 'זוכן אַרטעפֿאַקטן...',
    refresh: 'דערפֿרישן אַרטעפֿאַקטן',
    refreshing: 'דערפֿרישט אַרטעפֿאַקטן',
    indexing: 'אינדעקסירט לעצטע סעסיע־אַרטעפֿאַקטן',
    tabAll: 'אַלע',
    tabImages: 'בילדער',
    tabFiles: 'טעקעס',
    tabLinks: 'לינקען',
    noArtifactsTitle: 'קיין אַרטעפֿאַקטן נישט געפֿונען',
    noArtifactsDesc: 'דערצייגטע בילדער און טעקע־אַרויסגאַבן וועלן דערשיינען דאָ ווי סעסיעס פּראָדוצירן זיי.',
    failedLoad: 'אַרטעפֿאַקטן האָבן נישט געקענט לאָדן ווערן',
    openFailed: 'עפֿענען דורכגעפֿאַלן',
    itemsImage: 'בילדער',
    itemsLink: 'לינקען',
    itemsFile: 'טעקעס',
    itemsGeneric: 'זאַכן',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} פֿון ${total}`,
    goToPage: (itemLabel, page) => `גיין צו ${itemLabel} בלאַט ${page}`,
    colTitleLink: 'לינק־טיטל',
    colTitleFile: 'נאָמען',
    colTitleDefault: 'טיטל / נאָמען',
    colLocationLink: 'URL',
    colLocationFile: 'וועג',
    colLocationDefault: 'אָרט',
    colSession: 'סעסיע',
    kindImage: 'בילד',
    kindFile: 'טעקע',
    kindLink: 'לינק',
    chat: 'שמועס',
    copyUrl: 'קאָפּירן URL',
    copyPath: 'קאָפּירן דעם וועג'
  },
  sidebar: {
    nav: {
      'new-session': 'נײַע סעסיע',
      skills: 'פֿעיִקייטן',
      messaging: 'מעלדונגען',
      artifacts: 'אַרטעפֿאַקטן'
    },
    searchAria: 'זוכן סעסיעס',
    searchPlaceholder: 'זוכן סעסיעס…',
    clearSearch: 'אויסליידיקן דעם זוך',
    noMatch: query => `קיין סעסיע פּאַסט נישט צו “${query}”.`,
    results: 'רעזולטאַטן',
    pinned: 'אָנגעהעפֿט',
    sessions: 'סעסיעס',
    cronJobs: 'cron־אַרבעטן',
    groupAriaGrouped: 'ווײַזן סעסיעס ווי איין ליסטע',
    groupAriaUngrouped: 'גרופּירן סעסיעס לויט אַרבעטספּלאַץ',
    showProjects: 'ווײַזן פּראָיעקטן',
    showSessions: 'ווײַזן סעסיעס',
    groupTitleGrouped: 'צענעמען סעסיעס',
    groupTitleUngrouped: 'גרופּירן לויט אַרבעטספּלאַץ',
    allPinned: 'אַלץ דאָ איז אָנגעהעפֿט. העצט אָפּ אַ שמועס כּדי ער זאָל דערשיינען אין די לעצטע.',
    shiftClickHint: 'Shift-קליק אויף אַ שמועס צו אָנהעפֿטן',
    noWorkspace: 'קיין אַרבעטספּלאַץ',
    noProject: 'קיין פּראָיעקט',
    projectEmpty: 'נאָך קיין סעסיעס',
    noSessions: 'נאָך קיין סעסיעס',
    projects: {
      sectionLabel: 'פּראָיעקטן',
      newButton: 'נײַער פּראָיעקט',
      createTitle: 'נײַער פּראָיעקט',
      createDesc: 'גיט אַ נאָמען צו אַן אַרבעטספּלאַץ און לייגט צו איין אָדער מער פּאַפּקעס.',
      renameTitle: 'באַנייען דעם פּראָיעקט',
      addFolderTitle: 'צולייגן אַ פּאַפּקע',
      namePlaceholder: 'למשל Skunkworks',
      foldersLabel: 'פּאַפּקעס',
      ideaLabel: 'געדאַנק',
      ideaPlaceholder: 'וועגן וואָס איז דער פּראָיעקט? (געהיט אין IDEA.md)',
      ideaGenerate: 'דערצייגן אַ געדאַנק',
      ideaGenerating: 'דערצייגט…',
      ideaShuffle: 'מישן די מוסטערן',
      noFolders: 'נאָך קיין פּאַפּקעס צוגעלייגט.',
      addFolder: 'צולייגן אַ פּאַפּקע',
      primaryBadge: 'הויפּט',
      removeFolder: 'אַוועקנעמען',
      create: 'שאַפֿן',
      menu: 'פּראָיעקט־אַקציעס',
      menuRename: 'באַנייען',
      menuAppearance: 'אויסזען',
      noColor: 'קיין קאָליר',
      menuAddFolder: 'צולייגן אַ פּאַפּקע',
      menuSetActive: 'מאַכן אַקטיוו',
      menuDelete: 'אויסמעקן',
      reveal: 'ווײַזן אין פּאַפּקע',
      copyPath: 'קאָפּירן דעם וועג',
      removeFromSidebar: 'באַהאַלטן פֿון דער לײַסטע',
      createFailed: 'נישט געקענט שאַפֿן דעם פּראָיעקט',
      staleBackend:
        'דערהײַנטיקט דעם OpenAmer־סערווירער צו שאַפֿן פּראָיעקטן — אייער סערווירער איז עלטער ווי די אַפּ (איינשטעלונגען → דערהײַנטיקונגען → סערווירער).',
      deleteConfirm:
        'דאָס נעמט אַוועק דעם געהיטענעם פּראָיעקט פֿון OpenAmer. טעקעס, git־רעפּאָז און אַרבעטסצווייגן בלײַבן אומגערירט.',
      startWork: 'נײַער אַרבעטסצווייג',
      newWorktreeTitle: 'נײַער אַרבעטסצווייג',
      newWorktreeDesc: 'גיט אַ נאָמען צום צווייג פֿאַר דעם אַרבעטסצווייג.',
      branchPlaceholder: 'למשל my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'זוכן צווייגן…',
      baseBranchNone: 'קיין צווייגן נישט געפֿונען',
      startWorkFailed: 'נישט געקענט שאַפֿן דעם אַרבעטסצווייג',
      convertBranch: 'פֿאַרוואַנדלען אַ צווייג…',
      convertBranchTitle: 'פֿאַרוואַנדלען אַ צווייג',
      convertBranchDesc: 'עפֿענט אָפּגעצויגענע צווייגן, אָדער שאַפֿט אַן אַרבעטסצווייג פֿאַר אַ פֿרײַער צווייג.',
      convertBranchPlaceholder: 'זוכן צווייגן…',
      convertBranchInstead: 'פֿאַרוואַנדלען אַ באַשטייענדיקן צווייג',
      branchOpenExisting: 'עפֿענען',
      branchSwitchHome: 'אַריבערגיין צו היים',
      branchCreateWorktree: 'נײַער אַרבעטסצווייג',
      branchesLoading: 'לאָדן צווייגן…',
      noBranches: 'קיין צווייגן נישט געפֿונען',
      removeWorktree: 'אַוועקנעמען דעם אַרבעטסצווייג',
      removeWorktreeFailed: 'נישט געקענט אַוועקנעמען דעם אַרבעטסצווייג (אומגעקאָמיטע ענדערונגען?)',
      removeWorktreeConfirm:
        'אַוועקנעמען אים פֿון git (מעקט אויס דעם אַרבעטסצווייג־פּאַפּקע; דער צווייג בלײַבט), אָדער נאָר באַהאַלטן די שפּור פֿון דער לײַסטע און לאָזן דעם אַרבעטסצווייג אויפֿן דיסק.',
      removeWorktreeDirty:
        'דער אַרבעטסצווייג האָט אומגעקאָמיטע ענדערונגען. אַוועקנעמען מיט גוואַלד (וואַרפֿט אָפּ די ענדערונגען), אָדער נאָר באַהאַלטן די שפּור און אים לאָזן אויפֿן דיסק.',
      forceRemove: 'אַוועקנעמען מיט גוואַלד',
      enter: label => `עפֿענען ${label}`,
      reorder: label => `איבערסאָרטירן ${label}`,
      toggle: label => `טוישן די ${label}־סעסיעס`,
      back: 'אַלע פּראָיעקטן'
    },
    newSessionIn: label => `נײַע סעסיע אין ${label}`,
    showMoreIn: (count, label) => `ווײַזן ${count} נאָך אין ${label}`,
    loading: 'לאָדט…',
    loadMore: 'לאָדן נאָך',
    loadCount: step => `לאָדן ${step} נאָך`,
    row: {
      pin: 'אָנהעפֿטן',
      unpin: 'אָפּהעפֿטן',
      copyId: 'קאָפּירן ID',
      export: 'עקספּאָרטירן',
      branchFrom: 'צווייג',
      rename: 'באַנייען',
      archive: 'אַרכיווירן',
      newWindow: 'נײַ פֿענצטער',
      hideTabBar: 'באַהאַלטן די טאַב־לײַסטע',
      openInNewTab: 'עפֿענען אין אַ נײַעם טאַב',
      openInSplit: 'עפֿענען צעטיילט',
      copyIdFailed: 'נישט געקענט קאָפּירן די סעסיע־ID',
      actionsFor: title => `אַקציעס פֿאַר ${title}`,
      sessionActions: 'סעסיע־אַקציעס',
      sessionRunning: 'סעסיע לויפֿט',
      needsInput: 'דאַרף אייער אַרײַנגאַנג',
      waitingForAnswer: 'וואַרט אויף אייער ענטפֿער',
      finishedUnread: 'פֿאַרענדיקט — אומגעלייענט',
      backgroundRunning: 'הינטערגרונט־אַרבעט לויפֿט',
      handoffOrigin: platform => `איבערגעגעבן פֿון ${platform}`,
      ownedByProfile: profile => `פּראָפֿיל: ${profile}`,
      renamed: 'באַנייט',
      renameFailed: 'באַנייען דורכגעפֿאַלן',
      renameTitle: 'באַנייען די סעסיע',
      renameDesc: 'גיט דעם שמועס אַ דערמאָנבאַרן טיטל. לאָזט ליידיק צו אויסליידיקן.',
      untitledPlaceholder: 'סעסיע אָן טיטל',
      untitledChat: id => `שמועס ${id}`,
      ageNow: 'איצט',
      ageDay: 'ט',
      ageHour: 'ש',
      ageMin: 'מ'
    },
    dateDivider: {
      today: 'פֿריִער הײַנט',
      yesterday: 'נעכטן',
      thisWeek: 'פֿריִער די וואָך',
      lastWeek: 'פֿאַרגאַנגענע וואָך',
      thisMonth: 'פֿריִער דעם חודש'
    }
  },
  composer: {
    message: 'מעלדונג',
    wakingProfile: profile => `וועקט אויף ${profile}…`,
    placeholderStarting: 'אָנהייבט OpenAmer...',
    placeholderReconnecting: 'פֿאַרבינדט זיך ווידער מיט OpenAmer…',
    placeholderFollowUp: 'שיקט אַ נאָכפֿאָלגע',
    newSessionPlaceholders: [
      'וואָס בויען מיר?',
      'גיט OpenAmer אַן אַרבעט',
      'וואָס האָט איר אין זינען?',
      'באַשרײַבט וואָס איר דאַרפֿט',
      'וואָס זאָלן מיר אָננעמען?',
      'פֿרעגט עפּעס',
      'אָנהייבט מיט אַ ציל'
    ],
    followUpPlaceholders: [
      'שיקט אַ נאָכפֿאָלגע',
      'לייגט צו מער קאָנטעקסט',
      'פֿײַנט אויס די בקשה',
      'וואָס ווײַטער?',
      'מאַכט ווײַטער',
      'שטופּט ווײַטער',
      'פֿאַרבעסערט אָדער פֿירט ווײַטער'
    ],
    startVoice: 'אָנהייבן אַ קול־שמועס',
    queueMessage: 'שטעלן די מעלדונג אין דער רייע',
    steer: 'ריכטן דעם לויפֿנדיקן לויף',
    stop: 'אָפּשטעלן',
    send: 'שיקן',
    speaking: 'רעדט',
    transcribing: 'טראַנסקריבירט',
    thinking: 'טראַכט',
    muted: 'פֿאַרשטומט',
    listening: 'הערט צו',
    muteMic: 'פֿאַרשטומען דעם מיקראָפֿאָן',
    unmuteMic: 'אָפּשטעלן די פֿאַרשטומונג',
    stopListening: 'אויפֿהערן צוצוהערן און שיקן',
    stopShort: 'אָפּשטעלן',
    endConversation: 'ענדיקן די קול־שמועס',
    endShort: 'ענדיקן',
    stopDictation: 'אָפּשטעלן די דיקטירונג',
    transcribingDictation: 'טראַנסקריבירט די דיקטירונג',
    voiceDictation: 'קול־דיקטירונג',
    speakReplies: 'לייענען ענטפֿער הויך',
    stopSpeakingReplies: 'אויפֿהערן לייענען ענטפֿער הויך',
    lookupLoading: 'זוכט…',
    lookupNoMatches: 'קיין פּאַסונג.',
    lookupTry: 'פּרוּווט',
    lookupOr: 'אָדער',
    commonCommands: 'פּראָסטע באַפֿעלן',
    hotkeys: 'קלאַוויאַטור־קירצלעך',
    helpFooter: 'עפֿענט דעם גאַנצן פּאַנעל · backspace שליסט',
    commandDescs: {
      '/help': 'גאַנצע ליסטע פֿון באַפֿעלן + קירצלעך',
      '/clear': 'אָנהייבן אַ נײַע סעסיע',
      '/resume': 'ממשיך זיין אַ פֿריִערדיקע סעסיע',
      '/details': 'קאָנטראָלירן דעם פּרוט־ניוואָ',
      '/copy': 'קאָפּירן די אויסוואַל אָדער די לעצטע אַסיסטענט־מעלדונג',
      '/quit': 'אַרויסגיין פֿון openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'באַציטירן טעקעס, פּאַפּקעס, URL־ן, git',
      'composer.slash': 'באַפֿעל־פּאַליטרע מיט /',
      'composer.help': 'די גיכע הילף (אויסמעקן צו שליסן)',
      'composer.sendNewline': 'שיקן · Shift+Enter פֿאַר אַ נײַע שורה',
      'composer.sendQueued': 'שיקן דעם קומענדיקן איבערגאַנג אין דער רייע',
      'keybinds.openPanel': 'אַלע קלאַוויאַטור־קירצלעך',
      'composer.cancel': 'שליסן דעם פּאָפּאָווער · אָפּזאָגן דעם לויף',
      'composer.history': 'דרייען דעם פּאָפּאָווער / די היסטאָריע'
    },
    attachUrlTitle: 'צולייגן אַ URL',
    attachUrlDesc: 'OpenAmer וועט אָפּרופֿן דעם בלאַט און אים אַרײַננעמען אַלס קאָנטעקסט פֿאַר דעם איבערגאַנג.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'נעמט אַרײַן די גאַנצע URL, למשל ',
    attach: 'צולייגן',
    queued: count => `${count} אין דער רייע`,
    queuedPaused: count => `${count} אין דער רייע — פּויזירט`,
    attachmentOnly: 'איבערגאַנג נאָר מיט אַ צולייג',
    emptyTurn: 'ליידיקער איבערגאַנג',
    attachments: count => `${count} צוגעהענגטע טעקע${count === 1 ? '' : 's'}`,
    editingInComposer: 'רעדאַקטירט אין רעדאַקטאָר',
    editingQueuedInComposer: 'רעדאַקטירט אַ רייע־איבערגאַנג אין רעדאַקטאָר',
    queueEdit: 'רעדאַקטירן',
    queueSendNext: 'ווײַטער',
    queueSend: 'שיקן',
    queueDelete: 'אויסמעקן',
    queueResume: 'ממשיך זיין',
    queueResumeTip: 'פּויזירט דורך אָפּשטעלן — מאַכט ווײַטער שיקן די רייע־איבערגאַנגען',
    queueStuckTitle: 'רייע־מעלדונג נישט געשיקט',
    queueStuckBody:
      'אַ רייע־איבערגאַנג האָט אָנגעהאַלטן פֿײַלן צו שיקן. ער איז נאָך אין דער רייע — פּרוּווט אים ווידער שיקן.',
    previewUnavailable: 'פֿאָרויסקוק נישט פֿאַראַן',
    previewLabel: label => `פֿאָרויסקוק ${label}`,
    couldNotPreview: label => `נישט געקענט פֿאָרויסקוקן ${label}`,
    removeAttachment: label => `אַוועקנעמען ${label}`,
    dictating: 'דיקטירט',
    preparingAudio: 'גרייט אָן אודיאָ',
    speakingResponse: 'רעדט דעם ענטפֿער',
    readingAloud: 'לייענט הויך',
    themeSuggestions: 'Desktop־טעמע־פֿאָרשלאָגן',
    noMatchingThemes: 'קיין פּאַסנדיקע טעמעס.',
    themeTryPre: 'פּרוּווט ',
    themeTryPost: '.',
    attachLabel: 'צולייגן',
    files: 'טעקעס…',
    folder: 'פּאַפּקע…',
    images: 'בילדער…',
    pasteImage: 'אַרײַנלייגן אַ בילד',
    url: 'URL…',
    promptSnippets: 'פּראָמפּט־שטיקלעך…',
    tipPre: 'טיפּ: שרײַבט ',
    tipPost: ' צו באַציטירן טעקעס אין דער שורה.',
    snippetsTitle: 'פּראָמפּט־שטיקלעך',
    snippetsDesc: 'קליקט אַן אָנהייבּ־פּראָמפּט אַרײַנצולייגן אין רעדאַקטאָר.',
    dropFiles: 'וואַרפֿט אַראָפּ טעקעס צו צולייגן',
    dropSession: 'וואַרפֿט אַראָפּ צו פֿאַרבינדן דעם שמועס',
    snippets: {
      codeReview: {
        label: 'קאָד־איבערקוק',
        description: 'אוידיטירט די איצטיקע ענדערונג פֿאַר רעגרעסיעס, פֿאַרלאָזנע פֿאַלן און פֿעלנדיקע טעסטן.',
        text: 'ביטע איבערקוקט דאָס פֿאַר באַגס, רעגרעסיעס און פֿעלנדיקע טעסטן.'
      },
      implementationPlan: {
        label: 'אימפּלעמענטאַציע־פּלאַן',
        description: 'באַשרײַבט אַן אַנגאַנג פֿאַר איר רירט דעם קאָד כּדי דער דיף זאָל בלײַבן פֿאָקוסירט.',
        text: 'ביטע מאַכט אַ קורצן אימפּלעמענטאַציע־פּלאַן פֿאַר איר ענדערט דעם קאָד.'
      },
      explainThis: {
        label: 'דערקלערט דאָס',
        description: 'גייט דורך ווי דער אויסגעקליבענער קאָד אַרבעט און פֿאַרבינדט צו די הויפּט־טעקעס.',
        text: 'ביטע דערקלערט ווי דאָס אַרבעט און ווײַזט מיר די הויפּט־טעקעס.'
      }
    },
    promptLab: {
      title: 'פּראָמפּט לאַב',
      description: 'זוך, בלעטער לויט טעמע, אָדער היט אויף דיינע אייגענע פּראָמפּטן.',
      searchPlaceholder: 'געפֿין פּראָמפּטן',
      saved: 'אויפֿגעהיטע פּראָמפּטן',
      savedEmpty: 'נאָך נישטאָ קיין אויפֿגעהיטע פּראָמפּטן',
      topicsTitle: 'טעמעס',
      showLess: 'ווייז ווייניקער',
      showMore: 'ווייז מער',
      filterAll: 'אַלע',
      filterCore: 'OpenAmer',
      filterOwn: 'מיינע',
      empty: 'קיין פּראָמפּט שטימט נישט',
      emptyHint: 'קלייב אַן אַנדער טעמע אָדער מעק אויס די זוך.',
      newPrompt: 'נײַער פּראָמפּט',
      newPromptTitle: 'טיטל',
      newPromptBody: 'פּראָמפּט־טעקסט מיט [אָרט־האַלטערס]',
      savePrompt: 'היט אויף פּראָמפּט',
      cancelPrompt: 'אַנוליר',
      bookmark: 'צייכן אָן פּראָמפּט',
      unsavePrompt: 'אַוועק מיטן צייכן',
      removePrompt: 'מעק אויס פּראָמפּט',
      suggestedByCore: 'פֿאָרגעשלאָגן פֿון OpenAmer',
      createdByYou: 'באשאפֿן פֿון דיר',
      insertHint: 'אויף אַ פּראָמפּט לייגט עס אים אַרײַן אין קאָמפּאָזער',
      topics: {
        analyze: 'אַנאַליזיר',
        ask: 'פרע',
        assist: 'הילף',
        followUp: 'המשך',
        code: 'קוד',
        create: 'צור',
        edit: 'ערוך',
        learn: 'למד',
        optimize: 'ייעל',
        personalize: 'התאם',
        prepare: 'הכן',
        troubleshoot: 'אבחן ותקן'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'השווה אנליזה מסובסת-AI עם אנליזה ידנית עבור [purpose]: חוזקות, נקודות עיוון, ואיזו שיטה מנצחת באיזה מקרה.',
          title: 'השווה AI עם אנליזה ידנית'
        },
        'compare-options': {
          body: 'רשום את היתרונות והחסרונות של [Option A] ו-[Option B] עבור [project] לפי אותם קריטריונים, ואז המלץ על אחת עם הנימוק.',
          title: 'שקול אפשרויות A ו-B'
        },
        'compare-history': {
          body: 'השווה כיצד [projects or approaches] הצטיינו במהלך [time range] וחלץ את הלקחים שעדיין רלוונטיים.',
          title: 'השווה ביצועים קודמים'
        },
        'summarize-differences': {
          body: 'סכם את ההבדלים המרכזיים בין [tool 1] ל-[tool 2] עבור [use case] בטבלה: יכולת, עלות, מאמץ, סיכון.',
          title: 'סכם הבדלים בין כלים'
        },
        'root-cause': {
          body: 'נתח את [symptom] והפרד בין סיבת השורש לתופעת לוואי. לכל היפותזה ציין את הבדיקה שתפסח אותה.',
          title: 'הפרד סיבה מתסמינט'
        },
        'measure-claim': {
          body: 'הטענה שלי היא [claim]. הגדר את המדידה המדויקת שתוכיח או תפסח אותה, ואז הרץ אותה ודווח על המספר.',
          title: 'הפוך טענה למדידה'
        },
        'clarify-scope': {
          body: 'לפני שאתה מממש [task], שאל אותי חמש שאלות שהתשובות שלהן ישנו את התכנון ביותר.',
          title: 'בהר לפני בנייה'
        },
        'challenge-assumptions': {
          body: 'ליסטען אלע אנטיילונגען וואס דער פלאן מאכט אויף [area]. מארקירען וועלכע זיינען פארשטעלט און וועלכע זיינען ריידען.',
          title: 'ווייזן פארבארגענע אנטיילונגען'
        },
        'whats-missing': {
          body: 'וואס פעלט דא ארום צו קריגען [goal] פארטיג? נאמען לעפעלען אין באווייז, טעסטס, דאקומענטאציע און פעלערהאנדלונג איינצעלנע.',
          title: 'וואס פעלט נאך'
        },
        'decision-record': {
          body: 'שרייבן א קורץ אנטשיידונגס רעקארד פאר [decision]: קאנטעקסט, בעטאקענע אפשאייקען, בחירה, קאנסעקווענסען און וואס וואלט זיי אומקערן.',
          title: 'שרייבן אנטשיידונגס רעקארד'
        },
        'second-opinion': {
          body: 'האלטן זיך אויף אויף א סקעפטישער רעוויוער פון [plan or code]. ווו וואלטען זיי וועגן דערפאר ברעכען צו פריהער, און וואס איז דער גערענגסטער שוץ פאר דעם?',
          title: 'באקומען א צווייטע מיינונג'
        },
        'plan-my-day': {
          body: 'סארטירען די אפענע ארבעט אין דעם פראיעקט לויט אפעקט און קליבען די דריי זאכען וואס איך זאל היינט טהן, מיט דער סיבה פאר יעדע.',
          title: 'פלאנען מיין טאג'
        },
        'summarize-thread': {
          body: 'צופאסעמירען דעם געשפרעך: געמאכטע אנטשיידונגען, אפענע פראגען און וואס קומט צו. האלטן עס אונטער 150 ווארטער.',
          title: 'צופאסעמירען דעם טרעד'
        },
        'draft-reply': {
          body: 'ענטווארפן א תשובה צו [message] אין מיין קול: קורץ, פאקטיש, אן פילער. נאמען דאס איינע זאך וואס איך באדארף נאך פון זיי.',
          title: 'ענטווארפן א תשובה'
        },
        checklist: {
          body: 'ווערן [goal] צו א ארדענעדע טשעקליסט מיט א וועריפיקאציע שריט פאר יעדער פונקט, אזף ניט קען מען אנטצייכענען פארטיג אן באווייז.',
          title: 'ווערן דאס צו א טשעקליסט'
        },
        'meeting-notes': {
          body: 'ווערן די נאטעס צו אקציאן-פונקטען מיט איינגער און נעכטע שריט, דערנאך ליסטען וואס איז נאך אומענטשידען.',
          title: 'נאטעס צו אקציאן-פונקטען'
        },
        'resume-work': {
          body: 'לייענען די יעצטיגע לאגע פון דעם פראיעקט און זאג מיר בדיוק ווו מיר סטאפטען, וואס איז פארשטעלט און וואס איז דער איינציגע נעכטע שריט.',
          title: 'פארזעצען ווו מיר סטאפטען'
        },
        'find-open-todos': {
          body: 'זוכען אין דעם פראיעקט אפט TODO, FIXME און האלב-פארטיגע קאד-פאדען, דערנאך ראנקען זיי לויט ריסק אויב מען לאזט זיי אליין.',
          title: 'פינדען אפענע ענדען'
        },
        'recap-session': {
          body: 'רעקאפען די לעצטע סעסיע אויף [topic]: וואס איז אנגענאמען אין דער דיסק, וואס איז נאר געוואלט געווארען און וואס דארף נאך באווייז.',
          title: 'רעקאפען די לעצטע סעסיע'
        },
        'catch-up-changes': {
          body: 'ווייז מיר וואס איז אנגענאמען אין דעם רעפא אז [date or commit] און טעמען בעהוירונגס-ענדערונגען פון רעפאקטארינג און פארמאטירונג.',
          title: 'האט זיך אויסגעפֿיגט מיט ענדערונגען'
        },
        'restore-context': {
          body: 'בוי איבער מיין קאָנטעקסט פֿאַר [task] פֿון דעם רעפּאָ און די נאטס: וואָס עס טוט, ווי עס ווערט געטעסט, און וווּ עס ברעכט געווענליך.',
          title: 'רעסטאָריר מיין קאָנטעקסט'
        },
        'code-review': {
          body: 'איבערקוק די יעצטיקע ענדערונג פֿאַר רעגרעסיעס, פֿאַרלאָסענע עדזש-קעיסעס און פֿעלענדיקע טעסטס. באריכט די פֿינדונגען לויט שווערקייט, מיט דעם פֿייל און שורה.',
          title: 'קאָד רעוויו'
        },
        'implementation-plan': {
          body: 'שרייב אַ קורצן אימפּלעמענטאַציע פּלאַן פֿאַרן רערן דעם קאָד: פֿיילס, רייכנפאָלג פֿון ענדערונגען, ריזיקעס, און ווי יעדע שריט ווערט פֿעריפֿיצירט.',
          title: 'אימפּלעמענטאַציע פּלאַן'
        },
        'explain-this': {
          body: 'ערקלער ווי דאָס אַרבעט און ווייז מיר די הויפּט פֿיילס: ענטרי פּוינט, דאַטן פֿלאָו, און דעם נישט-אויפֿגעקלאַרטן טייל.',
          title: 'ערקלער דעם קאָד'
        },
        'write-tests': {
          body: 'שרייב די טעסטס וואָס פֿעלן פֿאַר דער ענדערונג, אַריינרעכענדיק איינס וואָס פֿעלט פֿאַרן פֿיקס. לויף זיי און ווייז דעם אויסגאַב.',
          title: 'שרייב די פֿעלענדיקע טעסטס'
        },
        'find-bug': {
          body: 'פֿינד אויס פֿאַר וואָס [symptom] פּאַסירט. פֿאָרמיר איינע היפּאָטעזע פֿאַר אַ מאָל, באווייז אָדער פֿאַרניכט עס מיט אַ מעסור, און נאָר דאַן ענדער דעם קאָד.',
          title: 'פֿינד דעם באג'
        },
        'tighten-diff': {
          body: 'רעדוציר דעם ענדערונג צו דעם קליינסטן דיף וואָס לויזט דעם פּראָבלעם. ליסט אויס וואָס דו וואָלטסט איבערלאָזן און פֿאַר וואָס.',
          title: 'האַלט דעם דיף קליין'
        },
        'scaffold-feature': {
          body: 'שאפֿע [feature] פֿון אָנהייב ביז סוף: דאַטן מאָדעל, ענטרי פּוינט, טעסטס און דאָקומענטאַציע. נאַמען יעדע פֿייל וואָס דו שאפֿסט.',
          title: 'שאפֿע אַ פֿיטשער'
        },
        'write-readme': {
          body: 'שרייב אַ README פֿאַר דעם פּראָיעקט: וואָס עס טוט, ווי אַזוי עס לויפֿט, ווי אַזוי פֿעריפֿיצירן אַז עס אַרבעט, און די באקאַנטע לימיטס.',
          title: 'שרייב דעם README'
        },
        'api-endpoint': {
          body: 'צו פֿוגט אַן ענדפּוינט פֿאַר [resource]: ראָוט, וואַלידאַציע, עראָר קעיסעס און אַ טעסט פֿאַר יעדען קעיס. פֿאָלג די עקזיסטירנדיקע פּאַטערנס.',
          title: 'צו פֿוגט אַן ענדפּוינט'
        },
        'ui-component': {
          body: 'בוי [component] מיט די עקזיסטירנדיקע פּרימיטיוון: סטעיטס פֿאַר לאָדינג, ליידיק, עראָר און פֿול, פֿלוס קייבאָרד צוגאַנג.',
          title: 'בוי אַ UI קאָמפּאָנענט'
        },
        'sample-data': {
          body: 'גענעריר רעאַליסטישע סאַמפּל דאַטן פֿאַר [entity]: 20 שורות וואָס ווייזן די עדזש-קעיסעס וואָס די UI מוז איבערלעבן.',
          title: 'גענעריר סאַמפּל דאַטן'
        },
        'rename-across': {
          body: 'ווענדער [old name] צו [new name] אַלע שטעלען ווו עס ווערט געברויכט, איינשליס טעסטס, דאקס און קאנפיג. צייג די ליסט פאר דער עדיטירונג.',
          title: 'ווענדער אין דעם קאדעבאזע'
        },
        'extract-function': {
          body: 'צייג [block] ארויס אין א פונקציע מיט נאמען, מיט א טעסט. האלט דעם פארהאלטן איידענטיש און ערקלער וואס דער נאמען איז רעכט.',
          title: 'צייג א פונקציע ארויס'
        },
        'migrate-api': {
          body: 'מיגריר [call site] צו [new API]. ליסטע אלע פארהאלטן-פערשיעדענהייטן און דעקען יעדע מיט א טעסט.',
          title: 'מיגריר צו דעם נייעם API'
        },
        'update-deps': {
          body: 'אפדאטיר [dependency] צו דער נייעסטער קאמפאטיבלער ווערזיע, פיהר די טשעקס, און באריכט וואס איז געבראכען מיט דעם דיף וואס האט עס געפיקסט.',
          title: 'אפדאטיר דעפענדענסיעס'
        },
        'format-pass': {
          body: 'פיהר דעם פארמאטער אויף [path] אין אן איינער פייער קאמיט, אזוי אז די נאכטע רעאלע ענדערונג איז לייענבאר. באווייז אז דער דיף איז נאר פארמאטירונג.',
          title: 'פארמאטירונג-נאר פאס'
        },
        'tour-codebase': {
          body: 'גיב מיר א לייענ-טור פון דעם קאדעבאזע: די פינף פיילען וואס ערקלערען מערסטען פון עס, אין רעכטע סדר, מיט איין זאץ יעדער.',
          title: 'טור דעם קאדעבאזע'
        },
        'teach-concept': {
          body: 'לערנען מיר [concept] אנפאנגענד פון וואס איך שוין ווייס פון [related thing], מיט איין אובערגעארבעטען ביישפיעל און איין פאל.',
          title: 'לערנען מיר דעם קאנצעפט'
        },
        'trace-dataflow': {
          body: 'פאלג [value] פון ווו עס קומט אריין אין דעם סיסטעם ביז ווו עס ווערט געשטארעט און רענדערט. נאמען יעדען שריט פון פייל און פונקציע.',
          title: 'פאלג דעם דאטא-פלאו'
        },
        'quiz-me': {
          body: 'קוואזיר מיך אויף [topic] מיט פינף פראגען וואס ווערען שווערער, דערנאך ערקלער די וואס איך פארמאס.',
          title: 'קוואזיר מיך'
        },
        'reading-list': {
          body: 'גיב מיר א קורצע לייענ-ליסט אויף [topic]: ראש-מקורות קודם, פאר יעדען וואס עס ענטפערט און וואס ניט.',
          title: 'קוריר א לייענ-ליסט'
        },
        'profile-hotpath': {
          body: 'פראפיליר [path or function] און נאמען די דריי גרעסטע קאסטן מיט ציפערן. ענדער ניטט קיין זאך ביז די מעסונג ווערט אפגעהאלטען.',
          title: 'פראפיליר דעם האט-פאד'
        },
        'reduce-tokens': {
          body: 'האלביר דעם טאקען-קאסט פון [prompt or request] אַרום, אָבער פארליר ניט די טיילען וואס ענדערען דעם ענטפער. צייג די פאר און נאך.',
          title: 'האלביר דעם טאקען-קאסט'
        },
        'cache-plan': {
          body: 'דעזיין דעם קאש פאר [call]: שליסל, אינוואלידירונג, סטאלנעס-ריסק און דער טעסט וואס באווייזט אז א סטאלע לייענונג קען ניט געשעהן.',
          title: 'צוזעצן אַ קעש'
        },
        'query-tuning': {
          body: 'מאַך [query] שנעלער און ווייז דעם פלאן פֿאַר און נאָך. אויב דער פלאן טויערט זיך נישט, זאָג עס און הער אויף.',
          title: 'טונען די קוווערי'
        },
        'bundle-size': {
          body: 'ערקלער וואָס האָט פֿאַרגרויסערט [bundle] מיט [size] און רעמווו עס אָן צו טויערן דעם פֿאַרוואַנדלונג. באווייז דעם חילעף אין גרעסן.',
          title: 'פֿאַרקליינערן דעם באנדל'
        },
        'set-tone': {
          body: 'פֿון יעצט אָן ענטפער אין [tone, e.g. blunt and short]. האַלט קאָד און קאָמיטס אויף ענגליש.',
          title: 'שטעלן דעם טאָן'
        },
        'set-format': {
          body: 'ענטפער מיט דעם רעזולטאַט קריגסט, דערנאָך מאַקסימום דריי שטיצן שורות. קיין פֿאָרוואָרט, קיין סומאַרי אין סוף.',
          title: 'שטעלן דעם פֿאָרמאַט פֿון ענטפערן'
        },
        'define-boundaries': {
          body: 'גערמאַגט די רעגלישן פֿאַר דעם פּראָיעקט: שטענדיק [do this], קיינמאָל [do that]. פֿאַרוואַנדל זיי אָן נאָך אַ פֿראַגע.',
          title: 'באַשטימען וואָס צו טון און וואָס נישט'
        },
        'remember-context': {
          body: 'שפּייער דאָס ווי דוראַבּל קאָנטעקסט: [fact]. ניץ עס אין צוקונפֿטיגע סעסיעס אָן פֿראַגן.',
          title: 'גערמאַגט דעם קאָנטעקסט'
        },
        'explain-my-style': {
          body: 'לייען מיינע לעצטע מעסעדזשעס און באַשריב מיין אַרבעט-סטיל אין פֿינף פֿונקטן, דערנאָך זאָג מיר וואָס דו זאָלסט טויערן צו פּאַסן צו עס.',
          title: 'לייען מיין סטיל'
        },
        'release-checklist': {
          body: 'שרייב דעם רעליז-טשעקליסט פֿאַר [version]: וואָס איז פֿעריפֿיצירט, וואָס ווערט פֿאַרשיקט, וואָס ווערט אַנגעקונדזירט, און דער טריגער פֿאַר ראָלבאַק.',
          title: 'רעליז-טשעקליסט'
        },
        'migration-plan': {
          body: 'שרייב דעם מיגראַציע-פלאן פֿאַר [change]: רייכנפולג פֿון שריט, וואָס לויפֿט צוויי מאָל זיכער, און ווי אַזוי צו פֿעריפֿיצירן יעדן סטאַגע.',
          title: 'מיגראַציע-פלאן'
        },
        'test-plan': {
          body: 'שרייב דעם טעסט-פלאן פֿאַר [feature]: די פֿעלער וואָס זענען וויכטיק, איין טעסט פֿאַר יעדן, און וועלכע דו וואָלטסט געשריבן ערשט.',
          title: 'טעסט-פלאן'
        },
        'risk-register': {
          body: 'ליסט דעם ריזיקאָ פֿון [plan] מיט וואָרשאַיניקקייט, השפּאַלונג און דעם ביליגסטן פֿריען סיגנאַל פֿאַר יעדן.',
          title: 'ריזיקאָ-רעגיסטער'
        },
        'rollback-plan': {
          body: 'שרייב דעם ראָלבאַק-פלאן פֿאַר [change]: גענויע שריט צוריק, וועלכע דאַטן מוזן ווערן באַוואָלטן, און ווי אַזוי צו באווייזן אַז דער ראָלבאַק האָט געאַרבעט.',
          title: 'ראָלבאַק-פלאן'
        },
        'debug-repro': {
          body: 'באַריידן דעם קלענסטן רעפּראָדוקציע פון [bug] און זייגען אַז עס פאלט. קיין פיקס בער דער רעפּראָדוקציע איז רעליאבל.',
          title: 'אַריימען אַ רעפּראָדוקציע'
        },
        'read-stacktrace': {
          body: 'לייענען דעם סטאַק טרייס, נאמען דעם ערשטן פריים וואס געהערט אונז, און זאָגען וואס פֿאַר אַ שטאַט דער קאָד איז געווען אין דעם פונקט.',
          title: 'לייענען דעם סטאַק טרייס'
        },
        'flaky-test': {
          body: 'פֿינדן אויף וואס [test] איז פלאקי: איז עס טיימינג, געטיילטע שטאַט אָדער דער אַנווירונמענט? רעפּאָרטען דעם באווייז, דאָן פיקסען דעם גרונד.',
          title: 'צאַמען אַ פלאקי טעסט'
        },
        'env-diff': {
          body: 'פֿאַרגלייכען דעם אַנווירונמענט ווו [thing] אַרבעט מיט דעם ווו עס פאלט: ווערזיעס, פאטס, ענוו־וואריאבלעס, רעכטע.',
          title: 'פֿאַרגלייכען אַנווירונמענטס'
        },
        'recover-state': {
          body: 'דער שטאַט איז געבראָכען: [symptom]. באַשטימען וואס איז נאך אינטאַקט, מאַכען א באקאפ, דאָן רעפּאַרען מיט איין פאַרבאַרבארן שריט פּער שריט.',
          title: 'אויסהאָלען אַ געבראָכענעם שטאַט'
        }
      }
    }
  },
  statusStack: {
    agents: 'אַגענטן',
    background: count => `${count} אין הינטערגרונט`,
    subagents: count => `${count} אונטער־אגענט${count === 1 ? '' : 's'}`,
    todos: (done, total) => `אויפֿגאַבן ${done}/${total}`,
    running: 'לויפֿט',
    stop: 'אָפּשטעלן',
    dismiss: 'אָפּוואַרפֿן',
    exit: code => `אַרויס ${code}`,
    coding: {
      title: 'אַרבעטסצווייג',
      noBranch: 'קיין צווייג',
      detached: 'אָפּגעהאַקט',
      clean: 'ריין',
      changed: count => `${count} געענדערט`,
      ahead: count => `${count} פֿאָרויס`,
      behind: count => `${count} הינטער`,
      review: 'איבערקוק',
      close: 'שליסן',
      openChanges: 'עפֿענען ענדערונגען',
      openFile: 'עפֿענען טעקע',
      stage: 'צוגרייטן',
      unstage: 'אָפּצוגרייטן',
      stageAll: 'צוגרייטן אַלץ',
      viewAsTree: 'זען ווי אַ בוים',
      viewAsList: 'זען ווי אַ ליסטע',
      revert: 'צוריקשטעלן',
      revertAll: 'צוריקשטעלן אַלץ',
      revertConfirm:
        'אָפּוואַרפֿן די ענדערונגען צו דער טעקע און זי צוריקשטעלן אויפֿן געקאָמיטן סטאַטוס? דאָס קען נישט צוריקגעמאַכט ווערן.',
      revertAllConfirm:
        'אָפּוואַרפֿן יעדע ענדערונג און צוריקשטעלן די טעקעס אויפֿן געקאָמיטן סטאַטוס? דאָס קען נישט צוריקגעמאַכט ווערן.',
      staged: 'צוגעגרייט',
      noChanges: 'קיין ענדערונגען',
      notRepo: 'נישט קיין git־רעפּאָ',
      noDiff: 'קיין דיף צו ווײַזן',
      scopeUncommitted: 'אומגעקאָמיט',
      scopeBranch: 'צווייג',
      scopeLastTurn: 'לעצטער איבערגאַנג',
      commit: 'קאָמיטן',
      commitAndPush: 'קאָמיטן און שיקן',
      commitPlaceholder: 'מעלדונג (⌘↵ צו קאָמיטן)',
      generateCommitMessage: 'דערצייגן אַ קאָמיט־מעלדונג',
      stopGenerating: 'אָפּשטעלן דערצייגן',
      createPr: 'שאַפֿן אַ PR',
      openPr: 'עפֿענען די PR',
      ghMissing: 'אינסטאַלירט די GitHub CLI (gh) און לאָגירט זיך אַרײַן צו עפֿענען PRס',
      agentShip: 'בעטן OpenAmer צו עפֿענען אַ PR',
      agentShipPrompt:
        'איבערקוקט די איצטיקע ענדערונגען, קאָמיט זיי מיט אַ קלאָרער conventional-commit־מעלדונג, שיקט דעם צווייג און עפֿענט אַ pull request.',
      newBranch: 'נײַער צווייג',
      branchOffFrom: base => `נײַער צווייג פֿון ${base}`,
      switchTo: branch => `אַריבערגיין צו ${branch}`,
      switchFailed: branch => `נישט געקענט אַריבערגיין צו ${branch}`,
      worktrees: 'אַרבעטסצווייגן'
    }
  },
  updates: {
    stages: {
      idle: 'גרייט זיך אָן…',
      prepare: 'גרייט זיך אָן…',
      fetch: 'לאָדט אַראָפּ…',
      pull: 'כּמעט דאָרט…',
      pydeps: 'פֿאַרענדיקט…',
      update: 'דערהײַנטיקט OpenAmer…',
      rebuild: 'בויט ווידער די Desktop־אַפּ…',
      restart: 'הויבט OpenAmer ווידער אָן…',
      done: 'דערהײַנטיקונג פֿאַרענדיקט',
      manual: 'דערהײַנטיקן פֿון אייער טערמינאַל',
      guiSkew: 'דערהײַנטיקן די Desktop־אַפּ',
      error: 'דערהײַנטיקונג פּויזירט'
    },
    checking: 'זוכט דערהײַנטיקונגען…',
    checkFailedTitle: 'נישט געקענט פּרוּוון דערהײַנטיקונגען',
    tryAgain: 'פּרוּווט ווידער',
    notAvailableTitle: 'דערהײַנטיקונג נישט פֿאַראַן',
    unsupportedMessage: 'די ווערסיע פֿון OpenAmer קען זיך נישט דערהײַנטיקן פֿון אין דער אַפּ.',
    connectionRetry: 'פּרוּווט אייער פֿאַרבינדונג און פּרוּווט ווידער.',
    latestBody: 'איר האָט די נײַסטע ווערסיע.',
    latestBodyBackend: 'דער סערווירער האָט די נײַסטע ווערסיע.',
    allSetTitle: 'אַלץ איז גרייט',
    availableTitle: 'נײַע דערהײַנטיקונג פֿאַראַן',
    availableBody: 'אַ נײַע ווערסיע פֿון OpenAmer איז גרייט צו אינסטאַלירן.',
    availableTitleBackend: 'סערווירער־דערהײַנטיקונג פֿאַראַן',
    availableBodyBackend: 'אַ נײַערע ווערסיע פֿונעם פֿאַרבונדענעם OpenAmer־סערווירער איז גרייט צו אינסטאַלירן.',
    availableBodyNoChangelog:
      'אַ נײַערע ווערסיע איז גרייט. ווערסיע־באַמערקונגען זענען נישט פֿאַראַן פֿאַר דעם אינסטאַלאַציע־טיפּ.',
    updateNow: 'איצט דערהײַנטיקן',
    maybeLater: 'אפֿשר שפּעטער',
    moreChanges: count => `+ ${count} more change${count === 1 ? '' : 's'} אַרײַן.`,
    manualTitle: 'דערהײַנטיקן פֿון אייער טערמינאַל',
    manualBody:
      'איר האָט אינסטאַלירט OpenAmer פֿון דער באַפֿעל־שורה, דערפֿאַר לויפֿן דערהײַנטיקונגען אויך דאָרט. לייגט דאָס אַרײַן אין אייער טערמינאַל:',
    manualPickedUp: 'OpenAmer וועט אָננעמען די נײַע ווערסיע בײַם קומענדיקן אָנהייב.',
    guiSkewTitle: 'דערהײַנטיקן די Desktop־אַפּ',
    guiSkewBody:
      'דער סערווירער איז דערהײַנטיקט געוואָרן, אָבער דער Desktop־אַפּ־פּאַקעט איז נישט געענדערט. דערהײַנטיקט אָדער אינסטאַלירט ווידער די OpenAmer Desktop־אַפּ (אייער AppImage / .deb / .rpm) צו פֿאַראייניקן.',
    copy: 'קאָפּירן',
    copied: 'קאָפּירט',
    done: 'פֿאַרטיק',
    applyingBody:
      'דער OpenAmer־דערהײַנטיקער נעמט איבער אין זיין אייגענעם פֿענצטער און עפֿענט OpenAmer אויטאָמאַטיש ווידער ווען ער איז פֿאַרטיק. ביטע עפֿענט נישט OpenAmer אַליין בשעת דער דערהײַנטיקונג.',
    applyingBodyBackend:
      'דער ווײַטער סערווירער ווענדט אָן די דערהײַנטיקונג און וועט זיך ווידער אָנהייבן. OpenAmer פֿאַרבינדט זיך אויטאָמאַטיש ווידער ווען ער איז צוריק.',
    applyingClose: 'דאָס פֿענצטער וועט זיך שליסן בשעת דער דערהײַנטיקונג לויפֿט, דערנאָך עפֿענט זיך OpenAmer אַליין.',
    errorTitle: 'דערהײַנטיקונג איז נישט פֿאַרענדיקט',
    errorBody: 'קיין זאָרג — גאָרנישט איז נישט פֿאַרלאָרן. איר קענט איצט ווידער פּרוּוון.',
    notNow: 'נישט איצט',
    applyStatus: {
      preparing: 'דערהײַנטיקט דעם סערווירער…',
      pulling: 'סערווירער דערהײַנטיקט זיך…',
      restarting: 'סערווירער הויבט זיך ווידער אָן צו לאָדן די דערהײַנטיקונג…',
      notAvailable: 'דערהײַנטיקונג נישט פֿאַראַן פֿאַר דעם סערווירער.',
      failed: 'סערווירער־דערהײַנטיקונג דורכגעפֿאַלן.',
      noReturn:
        'דער סערווירער איז נישט צוריקגעקומען אין ליניע. די דערהײַנטיקונג איז מעגלעך נישט פֿאַרענדיקט — פּרוּווט דעם סערווירער־וירט.'
    },
    appErrors: {
      updateLocked:
        'דערהײַנטיקונג אָפּגעזאָגט: אַן אַנדער OpenAmer־פֿענצטער אָדער אַ טערמינאַל וואָס פֿירט openamer האַלט די אינסטאַלאַציע אָפֿן. שליסט עס און פּרוּווט ווידער.',
      updateFailed:
        'די דערהײַנטיקונג איז נישט פֿאַרענדיקט. קיין זאָרג — גאָרנישט איז נישט פֿאַרלאָרן. איר קענט איצט ווידער פּרוּוון.'
    }
  },
  install: {
    stageStates: {
      pending: 'אין דערוואַרטונג',
      running: 'אינסטאַלירט',
      succeeded: 'פֿאַרטיק',
      skipped: 'איבערגעשפּרונגען',
      failed: 'דורכגעפֿאַלן'
    },
    oneTimeTitle: 'OpenAmer דאַרף אַן איין־מאָליקע אינסטאַלאַציע',
    unsupportedDesc: platform =>
      `אויטאָמאַטישע אינסטאַלאַציע בײַם ערשטן אָנהייב איז נאָך נישט פֿאַראַן אויף ${platform}. עפֿענט Terminal און פֿירט אויס דעם באַפֿעל אונטן, דערנאָך אָנהייבט די אַפּ פֿון נײַ. שפּעטערדיקע אָנהייבן וועלן איבערשפּרינגען דעם טריט.`,
    installCommand: 'אינסטאַלאַציע־באַפֿעל',
    copyCommand: 'קאָפּירן דעם באַפֿעל',
    viewDocs: 'זען די אינסטאַלאַציע־דאָקומענטן',
    installTo: 'וועט זיך אינסטאַלירן אין',
    retryAfterRun: 'איך האָב עס אויסגעפֿירט -- פּרוּווט ווידער',
    setupChoiceTitle: 'באַשטימען OpenAmer Desktop',
    setupChoiceDesc:
      'פֿאַרבינדט די אַפּ צו אַן OpenAmer־שער וואָס איר פֿירט שוין, אָדער אינסטאַלירט OpenAmer לאָקאַל אויף דעם קאָמפּיוטער.',
    connectExistingTitle: 'פֿאַרבינדן זיך צו אַ באַשטייענדיקן OpenAmer',
    connectExistingShort: 'פֿאַרבינדן באַשטייענדיקן',
    connectExistingDesc:
      'באַנוצט אַ ווײַטן סערווירער מיט אַ סעסיע־טאָקען אָדער בראַוזער־אַרײַנלאָגירן. קיין לאָקאַלע אינסטאַלאַציע וועט זיך נישט אָנהייבן.',
    installLocalTitle: 'אינסטאַלירן OpenAmer לאָקאַל',
    installLocalDesc:
      'לאָדט אַראָפּ OpenAmer, שאַפֿט זיין Python־סבֿיבֿה און פֿירט דעם סערווירער אויף דעם קאָמפּיוטער.',
    localStartUnavailable:
      'די לאָקאַלע אינסטאַלאַציע האָט נישט געקענט אָנהייבן. הויבט OpenAmer Desktop ווידער אָן און פּרוּווט ווידער.',
    remoteSetupTitle: 'פֿאַרבינדן זיך צו אַ באַשטייענדיקן OpenAmer',
    remoteSetupDesc:
      'לייגט אַרײַן אייער שער־URL. OpenAmer Desktop וועט דערקענען צי ער דאַרף אַ טאָקען אָדער אַ בראַוזער־אַרײַנלאָגירן.',
    remoteUrlTitle: 'שער־URL',
    remoteUrlDesc: 'באַנוצט די באַזיס־URL פֿונעם OpenAmer־שער, אַרײַנגערעכנט https:// ווען ווײַט.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'דערקענט די שער־אויטענטיפֿיקאַציע...',
    probeError: 'נישט געקענט דערגרייכן דעם OpenAmer־שער.',
    identityProvider: 'אייער אידענטיטעט־פֿאַרזאָרגער',
    authTitle: 'אויטענטיפֿיקאַציע',
    authNeedsOauth: provider => `לאָגירט זיך אַרײַן מיט ${provider} פֿאַר איר פּרוּווט דעם שער.`,
    authSignedIn: 'דאָס בראַוזער־אַרײַנלאָגירן איז פֿאַרענדיקט.',
    connected: 'פֿאַרבונדן',
    signIn: 'אַרײַנלאָגירן זיך',
    signInWith: provider => `אַרײַנלאָגירן זיך מיט ${provider}`,
    enterUrlFirst: 'לייגט קודם אַרײַן אַ שער־URL.',
    signInIncomplete:
      'דאָס אַרײַנלאָגירונג־פֿענצטער האָט זיך פֿאַרמאַכט פֿאַר דער אויטענטיפֿיקאַציע איז פֿאַרענדיקט געוואָרן.',
    tokenTitle: 'סעסיע־טאָקען',
    tokenDesc: 'לייגט אַרײַן דעם סעסיע־טאָקען פֿון דער .env־טעקע פֿונעם ווײַטן שער.',
    pasteSessionToken: 'אַרײַנלייגן דעם סעסיע־טאָקען',
    incompleteSignInTest: 'לאָגירט זיך אַרײַן פֿאַר איר פּרוּווט דעם OAuth־שער.',
    incompleteTokenTest: 'לייגט אַרײַן אַ סעסיע־טאָקען פֿאַר איר פּרוּווט דעם שער.',
    testConnection: 'פּרוּוון די פֿאַרבינדונג',
    testSucceeded: (baseUrl, version) => `פֿאַרבונדן מיט ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'אָנווענדן און ווידער פֿאַרבינדן',
    backToSetup: 'צוריק',
    failedTitle: 'אינסטאַלאַציע דורכגעפֿאַלן',
    settingUpTitle: 'באַשטימט OpenAmer Agent',
    finishingTitle: 'פֿאַרענדיקט',
    failedDesc:
      'איינער פֿון די אינסטאַלאַציע־טריטען איז דורכגעפֿאַלן. אויף Windows קען דאָס פּאַסירן אויב אַן אַנדער OpenAmer CLI אָדער Desktop־אינסטאַנץ לויפֿט. שטעלט אָפּ יעדע לויפֿנדיקע OpenAmer־אינסטאַנץ, דערנאָך פּרוּווט ווידער. פּרוּווט די פּרטים אונטן אָדער דעם Desktop־פּראָטאָקאָל פֿאַר דער גאַנצער פּרוט.',
    activeDesc:
      'דאָס איז אַן איין־מאָליקע איינשטעלונג. דער OpenAmer־אינסטאַלירער לאָדט אַראָפּ אָהענגיקייטן און באַשטימט אייער מאַשין. שפּעטערדיקע אָנהייבן וועלן איבערשפּרינגען דעם טריט.',
    progress: (completed, total) => `${completed} פֿון ${total} טריטען פֿאַרענדיקט`,
    currentStage: stage => ` -- איצט: ${stage}`,
    fetchingManifest: 'רופֿט אָפּ דעם אינסטאַלירער־מאַניפֿעסט...',
    error: 'טעות',
    hideOutput: 'באַהאַלטן דעם אינסטאַלירער־אַרויסגאַנג',
    showOutput: 'ווײַזן דעם אינסטאַלירער־אַרויסגאַנג',
    lines: count => `${count} שורה${count === 1 ? '' : 's'}`,
    noOutput: 'נאָך קיין אַרויסגאַנג.',
    cancelling: 'זאָגט אָפּ...',
    cancelInstall: 'אָפּזאָגן די אינסטאַלאַציע',
    transcriptSaved: 'דער גאַנצער פּרוט געהיט אין',
    copiedOutput: 'קאָפּירט!',
    copyOutput: 'קאָפּירן דעם אַרויסגאַנג',
    reloadRetry: 'נײַ־לאָדן און פּרוּווט ווידער'
  },
  onboarding: {
    headerTitle: 'באַשטימען מיט OpenAmer Agent',
    headerDesc: 'פֿאַרבינדט אַ מאָדעל־פֿאַרזאָרגער צו אָנהייבן שמועסן. רובֿ אָפּציעס דאַרפֿן איין קליק.',
    preparingInstall:
      'OpenAmer פֿאַרענדיקט די אינסטאַלאַציע. דאָס דויערט געוויינטלעך ווייניקער ווי אַ מינוט בײַם ערשטן לויף.',
    starting: 'אָנהייבט OpenAmer…',
    lookingUpProviders: 'זוכט פֿאַרזאָרגער...',
    collapse: 'אַרײַנציען',
    otherProviders: 'אַנדערע פֿאַרזאָרגער',
    haveApiKey: 'איך האָב אַן API־שליסל',
    chooseLater: 'איך וועל שפּעטער אויסקלייבן אַ פֿאַרזאָרגער',
    recommended: 'רעקאָמענדירט',
    connected: 'פֿאַרבונדן',
    featuredPitch: 'איין אַבאָנעמענט, 300+ פֿראָנט־מאָדעלן — דער רעקאָמענדירטער וועג צו פֿירן OpenAmer',
    fireworksPitch: 'דירעקטע מאָדעל־API — פֿראָנט־מאָדעלן געהאָסטעט פֿון Fireworks',
    openRouterPitch: 'איין שליסל, הונדערטער מאָדעלן — אַ שטאַרקער פֿאַרבאַשטימונג',
    apiKeyOptions: {
      fireworks: {
        short: 'דירעקטע מאָדעל־API',
        description: 'דירעקטער צוטריט צו מאָדעלן געהאָסטעט פֿון Fireworks AI.'
      },
      openrouter: {
        short: 'איין שליסל, פֿיל מאָדעלן',
        description: 'האָסטעט הונדערטער מאָדעלן הינטער איין שליסל. גוטע פֿאַרבאַשטימונג פֿאַר נײַע אינסטאַלאַציעס.'
      },
      openai: {
        short: 'GPT־קלאַס מאָדעלן',
        description: 'דירעקטער צוטריט צו OpenAI־מאָדעלן.'
      },
      gemini: {
        short: 'Gemini־מאָדעלן',
        description: 'דירעקטער צוטריט צו Google Gemini־מאָדעלן.'
      },
      xai: {
        short: 'Grok־מאָדעלן',
        description: 'דירעקטער צוטריט צו xAI Grok־מאָדעלן.'
      },
      local: {
        short: 'זעלבסט־געהאָסטעט',
        description:
          'ריכט OpenAmer אויף אַ לאָקאַלן אָדער זעלבסט־געהאָסטעטן OpenAI־קאָמפּאַטיבלען ענדפּוינט (vLLM, llama.cpp, Ollama, אאז"ו).'
      }
    },
    backToSignIn: 'צוריק צום אַרײַנלאָגירן',
    getKey: 'באַקומען אַ שליסל',
    replaceCurrent: 'פֿאַרבײַטן דעם איצטיקן ווערט',
    pasteApiKey: 'אַרײַנלייגן דעם API־שליסל',
    localApiKeyPlaceholder: 'API־שליסל (אָפּציאָנעל — נאָר אויב אייער ענדפּוינט פֿאָדערט איינעם)',
    couldNotSave: 'נישט געקענט אויפֿהיטן די באַשײַנונג.',
    connecting: 'פֿאַרבינדונג',
    update: 'דערהײַנטיקן',
    flowSubtitles: {
      pkce: 'עפֿענט אייער בראַוזער צום אַרײַנלאָגירן, דערנאָך פֿירט ווײַטער דאָ',
      device_code: 'עפֿענט אַ וועריפֿיקאַציע־בלאַט אין אייער בראַוזער — OpenAmer פֿאַרבינדט זיך אויטאָמאַטיש',
      external: 'לאָגירט זיך איין מאָל אַרײַן אין אייער טערמינאַל, דערנאָך קומט צוריק צום שמועס'
    },
    startingSignIn: provider => `אָנהייבט דאָס אַרײַנלאָגירן פֿאַר ${provider}...`,
    verifyingCode: provider => `באַשטעטיקט אייער קאָד מיט ${provider}...`,
    connectedProvider: provider => `${provider} פֿאַרבונדן`,
    connectedPicking: provider => `${provider} פֿאַרבונדן. קליקט אַ פֿאַרבאַשטימט מאָדעל...`,
    signInFailed: 'אַרײַנלאָגירן דורכגעפֿאַלן. פּרוּווט ווידער.',
    pickDifferentProvider: 'קליקט אַן אַנדער פֿאַרזאָרגער',
    signInWith: provider => `אַרײַנלאָגירן זיך מיט ${provider}`,
    openedBrowser: provider => `מיר האָבן געעפֿנט ${provider} אין אייער בראַוזער.`,
    authorizeThere: 'דערלויבט OpenAmer דאָרט.',
    copyAuthCode: 'קאָפּירט דעם דערלויבניש־קאָד און לייגט אים אַרײַן אונטן.',
    pasteAuthCode: 'אַרײַנלייגן דעם דערלויבניש־קאָד',
    reopenAuthPage: 'ווידער עפֿענען דעם דערלויבניש־בלאַט',
    autoBrowser: provider =>
      `מיר האָבן געעפֿנט ${provider} אין אייער בראַוזער. דערלויבט OpenAmer דאָרט און איר וועט זיך פֿאַרבינדן אויטאָמאַטיש — גאָרנישט צו קאָפּירן אָדער אַרײַנלייגן.`,
    reopenSignInPage: 'ווידער עפֿענען דעם אַרײַנלאָגירונג־בלאַט',
    waitingAuthorize: 'וואַרט איר זאָלט דערלויבן...',
    externalPending: provider =>
      `${provider} לאָגירט זיך אַרײַן דורך זיין אייגענעם CLI. פֿירט אויס דעם באַפֿעל אין אַ טערמינאַל, דערנאָך קומט צוריק און קליקט "איך האָב זיך אַרײַנגעלאָגירט":`,
    signedIn: 'איך האָב זיך אַרײַנגעלאָגירט',
    deviceCodeOpened: provider => `מיר האָבן געעפֿנט ${provider} אין אייער בראַוזער. לייגט דעם קאָד אַרײַן דאָרט:`,
    reopenVerification: 'ווידער עפֿענען דעם וועריפֿיקאַציע־בלאַט',
    copy: 'קאָפּירן',
    defaultModel: 'פֿאַרבאַשטימט מאָדעל',
    freeTier: 'פֿרײַער ניוואָ',
    pro: 'פּראָ',
    free: 'פֿרײַ',
    price: (input, output) => `${input} אַרײַן / ${output} אַרויס פּער Mtok`,
    change: 'ענדערן',
    startChatting: 'אָנהייבן',
    docs: provider => `${provider}־דאָקומענטן`
  },
  modelPicker: {
    title: 'ענדערן מאָדעל',
    current: 'איצטיק:',
    unknown: '(אומבאַקאַנט)',
    search: 'פֿילטערן פֿאַרזאָרגער און מאָדעלן...',
    noModels: 'קיין מאָדעלן נישט געפֿונען.',
    addProvider: 'צולייגן אַ פֿאַרזאָרגער',
    loadFailed: 'נישט געקענט לאָדן מאָדעלן',
    noAuthenticatedProviders: 'קיין אויטענטיפֿיצירטע פֿאַרזאָרגער.',
    pro: 'פּראָ',
    proNeedsSubscription: 'Pro־מאָדעלן דאַרפֿן אַ באַצאָלטן OpenAmer־אַבאָנעמענט.',
    free: 'פֿרײַ',
    freeTier: 'פֿרײַער ניוואָ',
    priceTitle: 'אַרײַן / אַרויס פּרײַז פּער מיליאָן טאָקענס',
    wasPrice: 'איז געווען'
  },
  modelVisibility: {
    title: 'מאָדעלן',
    search: 'זוכן מאָדעלן',
    noAuthenticatedProviders: 'קיין אויטענטיפֿיצירטע פֿאַרזאָרגער.',
    addProvider: 'צולייגן אַ פֿאַרזאָרגער…'
  },
  shell: {
    windowControls: 'פֿענצטער־קאָנטראָלן',
    paneControls: 'פּאַנעל־קאָנטראָלן',
    appControls: 'אַפּ־קאָנטראָלן',
    modelMenu: {
      search: 'זוכן מאָדעלן',
      noModels: 'קיין מאָדעלן נישט געפֿונען',
      editModels: 'רעדאַקטירן מאָדעלן…',
      refreshModels: 'דערפֿרישן מאָדעלן',
      fast: 'גיך'
    },
    modelOptions: {
      noOptions: 'קיין אָפּציעס פֿאַר דעם מאָדעל',
      options: 'אָפּציעס',
      thinking: 'טראַכטן',
      fast: 'גיך',
      effort: 'כּוח',
      minimal: 'מינימאַל',
      low: 'נידעריק',
      medium: 'מיטל',
      high: 'הויך',
      xhigh: 'זייער הויך',
      max: 'מאַקס',
      ultra: 'אולטראַ',
      updateFailed: 'מאָדעל־אָפּציע־דערהײַנטיקונג דורכגעפֿאַלן',
      fastFailed: 'גיך־מאָדוס־דערהײַנטיקונג דורכגעפֿאַלן'
    },
    gatewayMenu: {
      gateway: 'שער',
      connected: 'פֿאַרבונדן',
      connecting: 'פֿאַרבינדונג',
      offline: 'אָפֿליין',
      inferenceReady: 'אינפֿערענץ גרייט',
      inferenceNotReady: 'אינפֿערענץ נישט גרייט',
      checkingInference: 'פּרוּווט די אינפֿערענץ',
      disconnected: 'אָפּגעהאַקט',
      openSystem: 'עפֿענען דעם סיסטעם־פּאַנעל',
      connection: label => `פֿאַרבינדונג: ${label}`,
      recentActivity: 'לעצטע אַקטיוויטעט',
      viewAllLogs: 'זען אַלע פּראָטאָקאָלן →',
      messagingPlatforms: 'מעלדונג־פּלאַטפֿאָרמען'
    },
    approvalMode: {
      title: 'באַשטעטיקונג־מאָדוס',
      ariaLabel: mode => `באַשטעטיקונג־מאָדוס: ${mode}`,
      manual: 'מאַנועל',
      manualDescription: 'פֿרעגן פֿאַר אַקציעס וואָס דאַרפֿן באַשטעטיקונג',
      smart: 'קלוג',
      smartDescription: 'אָפּשאַצן אַקציעס אויטאָמאַטיש און פֿרעגן ווען נייטיק',
      off: 'אָפּגעשטעלט',
      offDescription: 'לויפֿן אָן באַשטעטיקונג־אויפֿפֿאָדערונגען'
    },
    statusbar: {
      unknown: 'אומבאַקאַנט',
      restart: 'ווידער אָנהייבן',
      update: 'דערהײַנטיקן',
      updateInProgress: 'דערהײַנטיקונג לויפֿט',
      commitsBehind: (count, branch) => `${count} commit${count === 1 ? '' : 's'} הינטער ${branch}`,
      desktopVersion: version => `OpenAmer דעסקעט v${version}`,
      backendVersion: version => `סערווירער v${version}`,
      clientLabel: version => `קליענט v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ווײַט: ${host}`,
      connectionCloud: host => `וואָלקן: ${host}`,
      connectionCloudTooltip: host => `פֿאַרבונדן מיט OpenAmer Cloud אויף ${host} · קליקט צו פֿירן`,
      connectionSshTooltip: host => `פֿאַרבונדן דורך SSH צו ${host} · קליקט צו פֿירן`,
      connectionRemoteTooltip: host => `פֿאַרבונדן מיט ווײַטן סערווירער ${host} · קליקט צו פֿירן`,
      backendLabel: version => `סערווירער v${version}`,
      commit: sha => `קאָמיט ${sha}`,
      branch: branch => `צווייג ${branch}`,
      closeCommandCenter: 'שליסן דאָס באַפֿעלן־צענטער',
      openCommandCenter: 'עפֿענען דאָס באַפֿעלן־צענטער',
      showTerminal: 'ווײַזן דעם טערמינאַל',
      hideTerminal: 'באַהאַלטן דעם טערמינאַל',
      gateway: 'שער',
      gatewayReady: 'גרייט',
      gatewayNeedsSetup: 'דאַרף איינשטעלונג',
      gatewayChecking: 'פּרוּווט',
      gatewayConnecting: 'פֿאַרבינדט זיך',
      gatewayOffline: 'אָפֿליין',
      gatewayRestarting: 'הויבט ווידער אָן…',
      gatewayTitle: 'סטאַטוס פֿונעם OpenAmer־אינפֿערענץ־שער',
      agents: 'אַגענטן',
      closeAgents: 'שליסן אַגענטן',
      openAgents: 'עפֿענען אַגענטן',
      subagents: count => `${count} סובאַגענט${count === 1 ? '' : 's'}`,
      failed: count => `${count} דורכגעפֿאַלן`,
      running: count => `${count} לויפֿט`,
      cron: 'קראָן',
      openCron: 'עפֿענען cron־אַרבעטן',
      webhooks: 'וועבהאָוקס',
      openWebhooks: 'עפֿענען webhooks',
      starmap: 'זכּרון־גראַפֿיק',
      openStarmap: 'עפֿענען די זכּרון־גראַפֿיק',
      turnRunning: 'לויפֿט',
      currentTurnElapsed: 'פֿאַרלאָפֿן צײַט פֿונעם איצטיקן איבערגאַנג',
      contextUsage: 'קאָנטעקסט־באַניץ',
      contextUsagePanel: {
        categories: {
          conversation: 'שמועס',
          mcp: 'MCP',
          memory: 'זכּרון',
          rules: 'כללים',
          skills: 'פֿעיִקייטן',
          subagent_definitions: 'אונטער־אַגענט־דעפֿיניציעס',
          system_prompt: 'סיסטעם־פּראָמפּט',
          tool_definitions: 'געצייג־דעפֿיניציעס'
        },
        empty: 'נאָך קיין קאָנטעקסט־דאַטן',
        loading: 'לאָדן די צעטיילונג…',
        percentFull: percent => `${percent}% פֿול`,
        title: 'קאָנטעקסט־באַניץ',
        tokenSummary: (used, max) => `${used} / ${max} טאָקענס`
      },
      openContextUsage: 'עפֿענען די קאָנטעקסט־באַניץ־צעטיילונג',
      session: 'סעסיע',
      runtimeSessionElapsed: 'פֿאַרלאָפֿן סעסיע־צײַט',
      yoloOn:
        'YOLO אָן — אויטאָמאַטיש באַשטעטיקן געפֿערלעכע באַפֿעלן. קליקט צו אויסלעשן. Shift+click שאַלט עס גלאָבאַל.',
      yoloOff: 'YOLO אויס — קליקט צו אויטאָמאַטיש באַשטעטיקן געפֿערלעכע באַפֿעלן. Shift+click שאַלט עס גלאָבאַל.',
      modelNone: 'קיין',
      noModel: 'קיין מאָדעל',
      switchModel: 'ענדערן מאָדעל',
      openModelPicker: 'עפֿענען די מאָדעל־אויסוואַל',
      modelPinned: 'אָנגעהעפֿט פֿון אייך; נײַע שמועסן באַנוצן דאָס אַנשטאָט דער איינשטעלונג־פֿאַרבאַשטימונג',
      modelTitle: (provider, model) => `מאָדעל · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'רעכטע זײַט־לײַסטע',
    panelsAria: 'פּאַנעלן פֿון דער רעכטער זײַט־לײַסטע',
    files: 'טעקע־סיסטעם',
    terminal: 'טערמינאַל',
    noFolderSelected: 'קיין פּאַפּקע אויסגעקליבן',
    changeCwdTitle: 'ענדערן דעם אַרבעט־פּאַפּקע',
    remotePickerTitle: 'אויסקלייבן אַ ווײַטן פּאַפּקע',
    remotePickerDescription: 'בלעטערן פּאַפּקעס אויפֿן פֿאַרבונדענעם סערווירער.',
    remotePickerSelect: 'אויסקלייבן די פּאַפּקע',
    folderTip: cwd => `${cwd} — קליקט צו ענדערן די פּאַפּקע`,
    openFolder: 'עפֿענען די פּאַפּקע',
    refreshTree: 'דערפֿרישן דעם בוים',
    collapseAll: 'אַרײַנציען אַלע פּאַפּקעס',
    previewUnavailable: 'פֿאָרויסקוק נישט פֿאַראַן',
    couldNotPreview: path => `נישט געקענט פֿאָרויסקוקן ${path}`,
    noProjectTitle: 'קיין פּראָיעקט',
    noProjectBody: 'עפֿענט אַ פּראָיעקט צו בלעטערן זיינע טעקעס און איבערקוקן ענדערונגען.',
    noProjectOpen: 'קיין פּראָיעקט אָפֿן',
    noDiffs: 'קיין דיפֿס',
    unreadableTitle: 'אומלייענבאַר',
    unreadableBody: error => `נישט געקענט לייענען דעם פּאַפּקע (${error}).`,
    emptyTitle: 'ליידיק',
    emptyBody: 'דער פּאַפּקע איז ליידיק.',
    treeErrorTitle: 'בוים־טעות',
    treeErrorBody: 'דער טעקע־בוים האָט געטראָפֿן אַ טעות בשעת ער האָט געוויזן דעם פּאַפּקע.',
    tryAgain: 'פּרוּווט ווידער',
    loadingTree: 'לאָדן דעם טעקע־בוים',
    loadingFiles: 'לאָדן טעקעס',
    terminalHide: 'באַהאַלטן דעם טערמינאַל',
    terminalsAria: 'טערמינאַלן',
    terminalNew: 'נײַער טערמינאַל',
    terminalCloseOthers: 'שליסן די אַנדערע',
    terminalCloseAll: 'שליסן אַלע',
    addToChat: 'צולייגן צום שמועס'
  },
  preview: {
    tab: 'פֿאָרויסקוק',
    closeTab: label => `שליסן ${label}`,
    closeOthers: 'שליסן די אַנדערע',
    closeToRight: 'שליסן צו דער רעכטער',
    closeAll: 'שליסן אַלע',
    closePane: 'שליסן דעם פֿאָרויסקוק־פּאַנעל',
    loading: 'לאָדן דעם פֿאָרויסקוק',
    unavailable: 'פֿאָרויסקוק נישט פֿאַראַן',
    opening: 'עפֿענט...',
    hide: 'באַהאַלטן',
    openPreview: 'עפֿענען דעם פֿאָרויסקוק',
    openInBrowser: 'עפֿענען אין בראַוזער',
    linkHint: '⌘/Ctrl-קליק פֿאַרן פֿאָרויסקוק־פּאַנעל',
    sourceLineTitle: 'קליקט צו אויסקלייבן · shift-קליק צו פֿאַרברייטערן · שלעפּט צום רעדאַקטאָר',
    source: 'קוואַל',
    renderedPreview: 'פֿאָרויסקוק',
    diff: 'דיף',
    unknownSize: 'אומבאַקאַנטע גרייס',
    binaryTitle: 'דאָס קוקט אויס ווי אַ בינאַר־טעקע',
    binaryBody: label => `אַ פֿאָרויסקוק פֿון ${label} קען ווײַזן אומלייענבאַרן טעקסט.`,
    largeTitle: 'די טעקע איז גרויס',
    largeBody: (label, size) => `${label} איז ${size}. OpenAmer וועט נאָר ווײַזן די ערשטע 512 KB.`,
    previewAnyway: 'פֿאָרויסקוקן סייַ ווי סייַ',
    truncated: 'ווײַזט די ערשטע 512 KB.',
    noInlineTitle: 'קיין אין־דער־שורה פֿאָרויסקוק',
    noInlineBody: mimeType => `${mimeType || 'This file type'} קען נאָך אַלץ ווערן צוגעלייגט אַלס קאָנטעקסט.`,
    edit: 'רעדאַקטירן',
    editing: 'רעדאַקטירט',
    unsavedChanges: 'נישט געהיטענע ענדערונגען',
    saveFailed: message => `נישט געקענט אויפֿהיטן: ${message}`,
    diskChangedTitle: 'טעקע געענדערט אויפֿן דיסק',
    diskChangedBody:
      'די טעקע איז געענדערט זינט איר האָט זי געעפֿנט. איבערשרַײַבן מיט אייער ווערסיע, אָדער אָפּוואַרפֿן אייערע ענדערונגען און נײַ־לאָדן?',
    overwrite: 'איבערשרַײַבן',
    discardReload: 'אָפּוואַרפֿן און נײַ־לאָדן',
    console: {
      deselect: 'אָפּוואַהלן די איינטראָג',
      select: 'אויסקלייבן די איינטראָג',
      copyFailed: 'נישט געקענט קאָפּירן דעם קאָנסאָל־אַרויסגאַנג',
      copyEntry: 'קאָפּירן די איינטראָג',
      sendEntry: 'שיקן די איינטראָג צום שמועס',
      messages: count => `${count} קאָנסאָל־מעלדונגען`,
      resize: 'ענדערן די גרייס פֿונעם פֿאָרויסקוק־קאָנסאָל',
      title: 'פֿאָרויסקוק־קאָנסאָל',
      selected: count => `${count} אויסגעקליבן`,
      sendToChat: 'שיקן צום שמועס',
      copySelected: 'קאָפּירן די אויסגעקליבענע אין קליפּבאָרד',
      copyAll: 'קאָפּירן אַלץ אין קליפּבאָרד',
      copy: 'קאָפּירן',
      clear: 'אויסליידיקן',
      empty: 'נאָך קיין קאָנסאָל־מעלדונגען.',
      promptHeader: 'פֿאָרויסקוק־קאָנסאָל:',
      sentTitle: 'געשיקט צום שמועס',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} צוגעלייגט צום רעדאַקטאָר`
    },
    web: {
      appFailedToBoot: 'די פֿאָרויסקוק־אַפּ האָט נישט געקענט אָנהייבן',
      serverNotFound: 'סערווירער נישט געפֿונען',
      failedToLoad: 'פֿאָרויסקוק האָט נישט געקענט לאָדן',
      tryAgain: 'פּרוּווט ווידער',
      restarting: 'OpenAmer הויבט ווידער אָן...',
      askRestart: 'בעטן OpenAmer צו אָנהייבן דעם סערווירער ווידער',
      lookingRestart: taskId => `OpenAmer זוכט אַ פֿאָרויסקוק־סערווירער צו אָנהייבן ווידער (${taskId})`,
      restartingTitle: 'הויבט דעם פֿאָרויסקוק־סערווירער ווידער אָן',
      restartingMessage: 'OpenAmer אַרבעט אין הינטערגרונט. פֿאָלגט דעם פֿאָרויסקוק־קאָנסאָל פֿאַר פּראָגרעס.',
      startRestartFailed: message => `נישט געקענט אָנהייבן דעם סערווירער־ווידער־אָנהייב: ${message}`,
      restartFailed: 'סערווירער־ווידער־אָנהייב דורכגעפֿאַלן',
      hideConsole: 'באַהאַלטן דעם פֿאָרויסקוק־קאָנסאָל',
      showConsole: 'ווײַזן דעם פֿאָרויסקוק־קאָנסאָל',
      hideDevTools: 'באַהאַלטן די פֿאָרויסקוק־DevTools',
      openDevTools: 'עפֿענען די פֿאָרויסקוק־DevTools',
      finishedRestarting: message =>
        `OpenAmer האָט פֿאַרענדיקט אָנהייבן דעם פֿאָרויסקוק־סערווירער ווידער${message ? `: ${message}` : ''}`,
      failedRestarting: message => `סערווירער־ווידער־אָנהייב דורכגעפֿאַלן: ${message}`,
      unknownError: 'אומבאַקאַנטער טעות',
      restartedTitle: 'פֿאָרויסקוק־סערווירער אָנגעהויבן ווידער',
      reloadingNow: 'לאָדט דעם פֿאָרויסקוק איצט נײַ.',
      restartFailedTitle: 'פֿאָרויסקוק־ווידער־אָנהייב דורכגעפֿאַלן',
      restartFailedMessage: 'OpenAmer האָט נישט געקענט אָנהייבן דעם סערווירער ווידער.',
      stillWorking:
        'OpenAmer אַרבעט נאָך, אָבער קיין רעזולטאַט פֿונעם ווידער־אָנהייב איז נאָך נישט אָנגעקומען. דער סערווירער־באַפֿעל לויפֿט מעגלעך אין פֿאָרגרונט.',
      workspaceReloading: 'אַרבעטספּלאַץ געענדערט, לאָדט דעם פֿאָרויסקוק נײַ',
      fileChanged: url => `טעקע געענדערט, לאָדט דעם פֿאָרויסקוק נײַ: ${url}`,
      filesChanged: (count, url) => `${count} טעקע־ענדערונגען, לאָדט דעם פֿאָרויסקוק נײַ: ${url}`,
      watchFailed: message => `נישט געקענט נאָכפֿאָלגן די פֿאָרויסקוק־טעקע: ${message}`,
      moduleMimeDescription:
        'מאָדול־סקריפּטן ווערן געדינט מיט אַ פֿאַלשן MIME־טיפּ. דאָס מיינט געוויינטלעך אַז אַ סטאַטישער טעקע־סערווירער דינט אַ Vite/React־אַפּ אַנשטאָט דעם פּראָיעקט־אַנטוויקלונג־סערווירער.',
      loadFailedConsole: (code, message) => `לאָדן דורכגעפֿאַלן${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'דער פֿאָרויסקוק־בלאַט איז נישט דערגרייכבאַר געווען.',
      openTarget: url => `עפֿענען ${url}`,
      fallbackTitle: 'פֿאָרויסקוק'
    }
  },
  zones: {
    showHeader: 'ווײַזן דעם קאָפּ',
    hideHeader: 'באַהאַלטן דעם קאָפּ',
    minimize: 'מינימיזירן',
    restore: 'צוריקשטעלן',
    closeRunningTitle: 'שליסן דעם לויפֿנדיקן טאַב?',
    closeRunningBody:
      'דער שמועס אַרבעט נאָך (אָדער וואַרט אויף אייער אַרײַנגאַנג). שליסן דעם טאַב באַהאַלט אים — די סעסיע האַלט איר פּראָגרעס און קען ווערן ווידער געעפֿנט פֿון דער לײַסטע.',
    closeRunningConfirm: 'שליסן דעם טאַב',
    closeOthers: 'שליסן די אַנדערע',
    closeToRight: 'שליסן צו דער רעכטער',
    closeAll: 'שליסן אַלע',
    newSessionTab: 'נײַער סעסיע־טאַב',
    split: dir => `צעטיילן ${dir}`,
    move: dir => `באַוועגן ${dir}`,
    dirUp: 'אַרויף',
    dirDown: 'אַראָפּ',
    dirLeft: 'לינקס',
    dirRight: 'רעכטס',
    pluginDisabled: pluginId => `פּלוגין "${pluginId}" אָפּגעשטעלט`,
    pluginDisabledBody: 'אַקטיווירט אים ווידער אין איינשטעלונגען → פּלוגינען כּדי דער פּאַנעל זאָל צוריקקומען.',
    missingPane: paneId => `פֿעלנדיקער פּאַנעל: ${paneId}`,
    editTitle: 'אויסלייגן',
    editHint: 'קליקט אַן אויסלייג, אָדער שלעפּט פּאַנעלן צווישן זאָנען. רעכט־קליק אויף אַ זאָנע צו צעטיילן.',
    reset: 'צוריקשטעלן',
    templates: 'מוסטערן',
    custom: 'אייגענע',
    newGridLayout: 'נײַער גריד־אויסלייג',
    saveCurrentAs: 'אויפֿהיטן דעם איצטיקן אָרדענונג אַלס מוסטער',
    nameLayoutPlaceholder: 'גיט אַ נאָמען צום אויסלייג…',
    deletePreset: name => `אויסמעקן ${name}`,
    zoneEditorTitle: 'זאָנע־רעדאַקטאָר',
    editorHintPre: 'קליקט צו צעטיילן · ',
    editorHintPost: ' דרייט די ליניע · שלעפּט צווישן זאָנען צו פֿאַראייניקן · שלעפּט געמיינזאַמע עק צו ענדערן די גרייס',
    templateColumns: 'זײַלן',
    templateRows: 'רייִעס',
    templateGrid: 'גריד',
    templatePriority: 'פּריאָריטעט',
    zoneTag: index => `זאָנע ${index}`,
    mergeZones: count => `פֿאַראייניקן ${count} זאָנען`,
    customZoneName: count => `אייגענע ${count}־זאָנע`,
    layoutNamePlaceholder: fallback => `אויסלייג־נאָמען (${fallback})`,
    saveApply: 'אויפֿהיטן און אָנווענדן',
    notExpressible: 'דער אָרדענונג פֿאַרצאַנקט זיך (מיל) — נאָך נישט אויסדריקבאַר אַלס פֿאַרשאַכטלטע צעטיילונגען',
    zoneCount: count => `${count} זאָנען`
  },
  assistant: {
    thread: {
      loadingSession: 'לאָדן די סעסיע',
      showEarlier: 'ווײַזן פֿריִערדיקע מעלדונגען',
      loadingResponse: 'OpenAmer לאָדט אַן ענטפֿער',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'וועט ווייטער גיין ווען די הינטערגרונט־אויפגאבע ענדיגט זיך'
          : `וועט ווייטער גיין ווען ${count} הינטערגרונט־אויפגאבעס ענדיגן זיך`,
      thinking: 'טראַכט',
      today: time => `הײַנט, ${time}`,
      yesterday: time => `נעכטן, ${time}`,
      copy: 'קאָפּירן',
      refresh: 'דערפֿרישן',
      moreActions: 'מער אַקציעס',
      branchNewChat: 'צווייג אין אַ נײַעם שמועס',
      dismissError: 'אָפּוואַרפֿן דעם טעות',
      readAloudFailed: 'לייענען הויך דורכגעפֿאַלן',
      preparingAudio: 'גרייט אָן אודיאָ...',
      stopReading: 'אויפֿהערן לייענען',
      readAloud: 'לייענען הויך',
      editMessage: 'רעדאַקטירן די מעלדונג',
      expandMessage: 'אויסציען די מעלדונג',
      scrollToBottom: 'סקראָלן אַראָפּ',
      stop: 'אָפּשטעלן',
      restorePrevious: 'צוריקשטעלן דעם פֿריִערדיקן קאָנטראָל־פּונקט',
      restoreCheckpoint: 'צוריקשטעלן דעם קאָנטראָל־פּונקט',
      restoreFromHere: 'צוריקשטעלן דעם קאָנטראָל־פּונקט — לויפֿט ווידער פֿון דעם פּראָמפּט',
      restoreTitle: 'צוריקשטעלן צו דעם קאָנטראָל־פּונקט?',
      restoreBody: 'אַלץ נאָך דעם פּראָמפּט ווערט אַוועקגענומען פֿון שמועס, און דער פּראָמפּט לויפֿט ווידער פֿון דאָ.',
      restoreConfirm: 'צוריקשטעלן און ווידער לויפֿן',
      restoreNext: 'צוריקשטעלן דעם קומענדיקן קאָנטראָל־פּונקט',
      goForward: 'גיין פֿאָרויס',
      sendEdited: 'שיקן די רעדאַקטירטע מעלדונג',
      attachingFile: 'לייגט צו…'
    },
    approval: {
      gatewayDisconnected: 'דער OpenAmer־שער איז נישט פֿאַרבונדן',
      sendFailed: 'נישט געקענט שיקן דעם באַשטעטיקונג־ענטפֿער',
      run: 'אויספֿירן',
      command: 'באַפֿעל',
      moreOptions: 'מער באַשטעטיקונג־אָפּציעס',
      allowSession: 'דערלויבן די סעסיע',
      alwaysAllowMenu: 'שטענדיק דערלויבן…',
      jumpToApproval: 'באַשטעטיקונג נייטיק',
      reject: 'אָפּוואַרפֿן',
      alwaysTitle: 'שטענדיק דערלויבן דאָס באַפֿעל?',
      alwaysDescription: pattern =>
        `דאָס לייגט צו דעם מוסטער “${pattern}” צו אייער שטענדיקער דערלויבניש־ליסטע (~/.openamer/config.yaml). OpenAmer וועט מער נישט פֿרעגן פֿאַר אַזוינע באַפֿעלן — אין דער סעסיע אָדער אין סיי וועלכער צוקונפֿטיקער.`,
      alwaysAllow: 'שטענדיק דערלויבן'
    },
    clarify: {
      notReady: 'די פֿרעג־בקשה איז נאָך נישט גרייט',
      gatewayDisconnected: 'דער OpenAmer־שער איז נישט פֿאַרבונדן',
      sendFailed: 'נישט געקענט שיקן דעם פֿרעג־ענטפֿער',
      loadingQuestion: 'לאָדן די פֿראַגע…',
      other: 'אַנדערש (שרײַבט אייער ענטפֿער)',
      placeholder: 'שרײַבט אייער ענטפֿער…',
      skip: 'איבערשפּרינגען',
      skipped: 'איבערגעשפּרונגען',
      continueLabel: 'ממשיך זיין',
      lateAnswer: (question, choice) => `וועגן: "${question}" — מײַן ענטפֿער: ${choice}`,
      lateAnswerTip: 'אַנטוואַרפֿט דעם ענטפֿער אַלס נאָכפֿאָלגע־מעלדונג',
      lateAnswerHint: 'דער פּראָמפּט וואַרט מער נישט. קליקט אַן אָפּציע צו אים אַנטוואַרפֿן אַלס נאָכפֿאָלגע־מעלדונג.'
    },
    tool: {
      code: 'קאָד',
      copyCode: 'קאָפּירן דעם קאָד',
      renderingImage: 'רענדערט דאָס בילד',
      copyOutput: 'קאָפּירן דעם אַרויסגאַנג',
      copyCommand: 'קאָפּירן דעם באַפֿעל',
      copyContent: 'קאָפּירן דעם אינהאַלט',
      copyUrl: 'קאָפּירן URL',
      copyResults: 'קאָפּירן די רעזולטאַטן',
      copyQuery: 'קאָפּירן די אָפּפֿרעג',
      copyFile: 'קאָפּירן די טעקע',
      copyPath: 'קאָפּירן דעם וועג',
      outputAlt: 'געצייג־אַרויסגאַנג',
      rawResponse: 'רוי ענטפֿער',
      copyActivity: 'קאָפּירן די אַקטיוויטעט',
      recoveredOne: 'דערקוקט נאָך 1 דורכגעפֿאַלן טריט',
      recoveredMany: count => `דערקוקט נאָך ${count} דורכגעפֿאַלענע טריטען`,
      failedOne: '1 טריט דורכגעפֿאַלן',
      failedMany: count => `${count} טריטען דורכגעפֿאַלן`,
      statusRunning: 'לויפֿט',
      statusError: 'טעות',
      statusRecovered: 'דערקוקט',
      statusDone: 'פֿאַרטיק',
      actions: {
        read: 'געלייענט',
        reading: 'לייענט',
        opened: 'געעפֿנט',
        opening: 'עפֿענט',
        failedToOpen: 'דורכגעפֿאַלן צו עפֿענען',
        searched: 'געזוכט',
        searching: 'זוכט',
        ran: 'אויסגעפֿירט',
        running: 'לויפֿט',
        ranCode: 'אויסגעפֿירט קאָד',
        runningCode: 'סקריפּט'
      },
      prefixes: {
        browser: 'בראַוזער',
        web: 'וועב'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `לויפֿט ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `לויפֿט ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'האָט געקליקט אַ בלאַט־עלעמענט',
          pending: 'קליקט אַ בלאַט־עלעמענט',
          pendingAction: 'קליקט'
        },
        browser_fill: {
          done: 'האָט אויסגעפֿילט אַ פֿאָרמולאַר־פֿעלד',
          pending: 'פֿילט אויס אַ פֿאָרמולאַר־פֿעלד',
          pendingAction: 'פֿילט אויס'
        },
        browser_navigate: {
          done: 'האָט געעפֿנט דעם בלאַט',
          pending: 'עפֿענט דעם בלאַט',
          pendingAction: 'עפֿענט'
        },
        browser_snapshot: {
          done: 'האָט אָפּגענומען אַ בלאַט־סנאַפּשאָט',
          pending: 'נעמט אָפּ אַ בלאַט־סנאַפּשאָט',
          pendingAction: 'נעמט אָפּ'
        },
        browser_take_screenshot: {
          done: 'האָט אָפּגענומען אַ סקרינשאָט',
          pending: 'נעמט אָפּ אַ סקרינשאָט',
          pendingAction: 'נעמט אָפּ'
        },
        browser_type: {
          done: 'האָט געשריבן אויפֿן בלאַט',
          pending: 'שרײַבט אויפֿן בלאַט',
          pendingAction: 'שרײַבט'
        },
        clarify: {
          done: 'האָט געפֿרעגט אַ פֿראַגע',
          pending: 'פֿרעגט אַ פֿראַגע',
          pendingAction: 'פֿרעגט'
        },
        cronjob: {
          done: 'Cron־אַרבעט',
          pending: 'פּלאַנירט אַ cron־אַרבעט',
          pendingAction: 'פּלאַנירט'
        },
        edit_file: {
          done: 'האָט רעדאַקטירט אַ טעקע',
          pending: 'רעדאַקטירט אַ טעקע',
          pendingAction: 'רעדאַקטירט'
        },
        execute_code: {
          done: 'האָט אויסגעפֿירט קאָד',
          pending: 'סקריפּט',
          pendingAction: 'סקריפּט'
        },
        image_generate: {
          done: 'האָט דערצייגט אַ בילד',
          pending: 'דערצייגט אַ בילד',
          pendingAction: 'דערצייגט'
        },
        list_files: {
          done: 'האָט אויסגערעכנט טעקעס',
          pending: 'רעכנט אויס טעקעס',
          pendingAction: 'רעכנט אויס'
        },
        patch: {
          done: 'האָט געפּאַטשט אַ טעקע',
          pending: 'פּאַטשט אַ טעקע',
          pendingAction: 'פּאַטשט'
        },
        read_file: {
          done: 'האָט געלייענט אַ טעקע',
          pending: 'לייענט אַ טעקע',
          pendingAction: 'לייענט'
        },
        search_files: {
          done: 'האָט געזוכט אין טעקעס',
          pending: 'זוכט אין טעקעס',
          pendingAction: 'זוכט'
        },
        session_search_recall: {
          done: 'האָט געזוכט אין דער סעסיע־היסטאָריע',
          pending: 'זוכט אין דער סעסיע־היסטאָריע',
          pendingAction: 'זוכט'
        },
        terminal: {
          done: 'האָט אויסגעפֿירט אַ באַפֿעל',
          pending: 'פֿירט אויס אַ באַפֿעל',
          pendingAction: 'פֿירט אויס'
        },
        todo: {
          done: 'האָט דערהײַנטיקט די אויפֿגאַבן',
          pending: 'דערהײַנטיקט די אויפֿגאַבן',
          pendingAction: 'דערהײַנטיקט'
        },
        vision_analyze: {
          done: 'האָט אַנאַליזירט אַ בילד',
          pending: 'אַנאַליזירט אַ בילד',
          pendingAction: 'אַנאַליזירט'
        },
        web_extract: {
          done: 'האָט געלייענט אַ וועב־בלאַט',
          pending: 'לייענט אַ וועב־בלאַט',
          pendingAction: 'לייענט'
        },
        web_search: {
          done: 'האָט געזוכט אויפֿן וועב',
          pending: 'זוכט אויפֿן וועב',
          pendingAction: 'זוכט'
        },
        write_file: {
          done: 'האָט רעדאַקטירט אַ טעקע',
          pending: 'רעדאַקטירט אַ טעקע',
          pendingAction: 'רעדאַקטירט'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'דער OpenAmer־שער איז נישט פֿאַרבונדן',
    sudoSendFailed: 'נישט געקענט שיקן דאָס sudo־פּאַראָל',
    secretSendFailed: 'נישט געקענט שיקן דאָס סוד',
    sudoTitle: 'אַדמיניסטראַטאָר־פּאַראָל',
    sudoDesc:
      'OpenAmer דאַרף אייער sudo־פּאַראָל צו אויספֿירן אַ פּריווילעגירטן באַפֿעל. עס ווערט נאָר געשיקט צו אייער לאָקאַלן אַגענט.',
    sudoPlaceholder: 'sudo־פּאַראָל',
    secretTitle: 'סוד נייטיק',
    secretDesc: 'OpenAmer דאַרף אַ באַשײַנונג צו ממשיך זיין.',
    secretPlaceholder: 'סוד־ווערט'
  },
  desktop: {
    audioReadFailed: 'נישט געקענט לייענען דאָס אויפֿגענומענע אודיאָ',
    sessionUnavailable: 'סעסיע נישט פֿאַראַן',
    createSessionFailed: 'נישט געקענט שאַפֿן אַ נײַע סעסיע',
    promptFailed: 'פּראָמפּט דורכגעפֿאַלן',
    providerCredentialRequired: 'לייגט צו אַ פֿאַרזאָרגער־באַשײַנונג פֿאַר איר שיקט אייער ערשטע מעלדונג.',
    emptySlashCommand: 'ליידיקער סלאַש־באַפֿעל',
    desktopCommands: 'Desktop־באַפֿעלן',
    skillCommandsAvailable: count => `${count} פֿעיִקייט־באַפֿעלן פֿאַראַן.`,
    warningLine: message => `וואָרענונג: ${message}`,
    yoloArmed: 'YOLO געשאַרפֿט פֿאַר דעם שמועס',
    yoloOff: 'YOLO אָפּ',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} פֿאַר דער סעסיע`,
    yoloTitle: 'יולאָ',
    yoloToggleFailed: 'נישט געקענט טוישן YOLO',
    profileStatus: current =>
      `פּראָפֿיל: ${current}. באַנוצט /profile <name> אָדער די "נײַע סעסיע"־אויסוואַל צו אָנהייבן אַ שמועס אין אַן אַנדער פּראָפֿיל.`,
    unknownProfile: 'אומבאַקאַנטער פּראָפֿיל',
    noProfileNamed: (target, available) => `קיין פּראָפֿיל מיטן נאָמען "${target}". פֿאַראַן: ${available}`,
    newChatsProfile: name => `נײַע שמועסן וועלן באַנוצן דעם פּראָפֿיל ${name}.`,
    setProfileFailed: 'דורכגעפֿאַלן צו באַשטימען דעם פּראָפֿיל',
    sttDisabled: 'רעדע־צו־טעקסט איז אָפּגעשטעלט אין די איינשטעלונגען.',
    stopFailed: 'אָפּשטעלן דורכגעפֿאַלן',
    regenerateFailed: 'ווידער־דערצייגן דורכגעפֿאַלן',
    editFailed: 'רעדאַקטירן דורכגעפֿאַלן',
    resumeFailed: 'ממשיך זיין דורכגעפֿאַלן',
    resumeStrandedTitle: 'נישט געקענט לאָדן די סעסיע',
    resumeStrandedBody:
      'די פֿאַרבינדונג צו דער סעסיע איז דורכגעפֿאַלן און די אויטאָמאַטישע פּרוּוון האָבן אויפֿגעגעבן. פּרוּווט אַז דער שער לויפֿט, דערנאָך פּרוּווט ווידער.',
    resumeRetry: 'פּרוּווט ווידער',
    nothingToBranch: 'גאָרנישט צו צווייגן',
    branchNeedsChat: 'אָנהייבט אָדער מאַכט ווײַטער אַ שמועס פֿאַר איר צווייגט.',
    sessionBusy: 'סעסיע פֿאַרנומען',
    branchStopCurrent: 'שטעלט אָפּ דעם איצטיקן איבערגאַנג פֿאַר איר צווייגט דעם שמועס.',
    branchNoText: 'די מעלדונג האָט נישט קיין טעקסט פֿון וואָס צו צווייגן.',
    branchTitle: n => `אַנטוואָרף: צווייג #${n}`,
    branchFailed: 'צווייגן דורכגעפֿאַלן',
    deleteFailed: 'אויסמעקן דורכגעפֿאַלן',
    archived: 'אַרכיווירט',
    archiveFailed: 'אַרכיווירן דורכגעפֿאַלן',
    cwdChangeFailed: 'ענדערן דעם אַרבעט־פּאַפּקע דורכגעפֿאַלן',
    cwdStagedTitle: 'אַרבעט־פּאַפּקע צוגעגרייט',
    cwdStagedMessage:
      'הויבט דעם Desktop־סערווירער ווידער אָן צו אָנווענדן די פּאַפּקע־ענדערונגען אויף דער אַקטיווער סעסיע.',
    modelSwitchFailed: 'ענדערן מאָדעל דורכגעפֿאַלן',
    sessionExported: 'סעסיע עקספּאָרטירט',
    sessionExportFailed: 'נישט געקענט עקספּאָרטירן די סעסיע',
    imageSaved: 'בילד געהיט',
    downloadStarted: 'אַראָפּלאָדן אָנגעהויבן',
    restartToUseSaveImage: 'הויבט OpenAmer Desktop ווידער אָן צו באַנוצן אויפֿהיטן בילד.',
    restartToSaveImages: 'הויבט OpenAmer Desktop ווידער אָן צו אויפֿהיטן בילדער',
    imageDownloadFailed: 'אַראָפּלאָדן בילד דורכגעפֿאַלן',
    openImage: 'עפֿענען דאָס בילד',
    downloadImage: 'אַראָפּלאָדן דאָס בילד',
    savingImage: 'היט אויף דאָס בילד',
    imagePreviewFailed: 'בילד־פֿאָרויסקוק דורכגעפֿאַלן',
    imageAttach: 'צולייגן בילד',
    imageWriteFailed: 'דורכגעפֿאַלן צו שרײַבן דאָס בילד אויפֿן דיסק.',
    imageAttachFailed: 'צולייגן בילד דורכגעפֿאַלן',
    attachImages: 'צולייגן בילדער',
    clipboard: 'קליפּבאָרד',
    noClipboardImage: 'קיין בילד געפֿונען אין קליפּבאָרד',
    clipboardPasteFailed: 'אַרײַנלייגן פֿון קליפּבאָרד דורכגעפֿאַלן',
    dropFiles: 'וואַרפֿט אַראָפּ טעקעס',
    handoff: {
      pickPlatform: 'קליקט אַ דעסטינאַציע',
      success: platform => `איבערגעגעבן צו ${platform}. מאַכט ווײַטער דאָ סיי ווען.`,
      systemNote: platform => `↻ איבערגעגעבן צו ${platform} — מאַכט ווײַטער דאָ סיי ווען.`,
      failed: error => `איבערגאַבע דורכגעפֿאַלן: ${error}`,
      timedOut: 'אָפּגעלאָפֿן בשעת וואַרטן אויפֿן שער. לויפֿט `openamer gateway`?'
    }
  },
  errors: {
    genericFailure: 'עפּעס איז געגאַנגען אומריכטיק',
    boundaryTitle: 'עפּעס איז צעבראָכן אין דער אינטערפֿייס',
    boundaryDesc: 'די אַנזיכט האָט געטראָפֿן אַן אומדערוואַרטעטן טעות. אייערע שמועסן און איינשטעלונגען זענען זיכער.',
    reloadWindow: 'נײַ־לאָדן דאָס פֿענצטער',
    openLogs: 'עפֿענען די פּראָטאָקאָלן'
  },
  ui: {
    search: {
      clear: 'אויסליידיקן דעם זוך'
    },
    pagination: {
      label: 'בלאַטבלאַטערן',
      previous: 'פֿריִער',
      previousAria: 'גיין צום פֿריִערדיקן בלאַט',
      next: 'ווײַטער',
      nextAria: 'גיין צום קומענדיקן בלאַט'
    },
    sidebar: {
      title: 'זײַט־לײַסטע',
      description: 'ווײַזט די מאָבילע זײַט־לײַסטע.',
      toggle: 'טוישן די זײַט־לײַסטע'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent איז גרייט.',
          'וואָס בויען מיר היינט?',
          'הייב אָן איבעקלאַנג.',
          'דיין וווּרקספּעיס, נאָר איין פּראָמפּט אַוועג.',
          'גרייט ווען דו ביסט.'
        ],
        bodies: [
          'שטעל אַ פֿראַגע, פּאַסט אַ פֿעלער, אָדער ווייז מיר אויף אַ רעפּאָ. איך קען לייענען קאָד, לויפֿן טולס, און העלפֿן דיר שיפּן.',
          'בעשרייב די אויפגאַבע מיט דיינע ווערטער. איך וועל אויסקלייבן די ריכטיקע טולס, דערקלערן מיין פּלאַן, און איבערפּרופֿן פֿאַר ריזיקע שריט.',
          'לאָז אַ פֿייל-פּפֿאַד, אַ טרעיסבאַק, אָדער אַ גרובע אידעע. איך וועל פֿאָרשן, פֿאָרשלאָגן ווייטערע שריט, און האַלטן זאַכן רעווערסיבל.',
          'זוך אין רעפּאָ, רעדאַגיר פֿיילס, לויפֿן טעסטס, עפֿן PRs. זאָג מיר דעם ציל און איך וועל באַהאַנדלען די מעכאַנישע טיילן.',
          'טייפּ אַ אויפגאַבע, פֿראַגע, אָדער שניפּעט. איך געדענק די סעסיע, ציטיר מיין קוועלן, און האַלט זיך צו פֿראַגן ווען איך בין נישט זיכער.'
        ]
      },
      catgirl: {
        headlines: [
          'ניאַ~ וואָס האַקן מיר?',
          '*סטרעטשעס* גרייט צו קאָדירן, ניאַ',
          'מריפּ! נייע סעסיע געעפֿנט',
          'שווַנץ אויף, קלאָוז געשלאָסן',
          'ניאַאַאַ~ OpenAmer באַריכטעט'
        ],
        bodies: [
          'פּאַסט אַ פֿייל, פּאַו אַ באַג, אָדער וואַרף מיר אַ רעפּאָ. איך וועל שפּרינגען אויף פֿעלערדיקע טעסטס און לאָזן ריינע דיפֿס, ניאַן~',
          'בעשרייב די אויפגאַבע. איך וועל פּאַטשן, טעסטן, און פּוררן איבער דיין PR. פֿאָרזיכטיק — איך ניפּט נישט-גענוצטע אימפּאָרטס!',
          'געב מיר אַ ציל און איך וועל עס יאָגן דורך דעם קאָדבעיס. לייענען, רעדאַגירן, לויפֿן — אַלץ מיט אַ טוויטשיגער שווַנץ.',
          'פּאַסט אַ פֿעלער אָדער אַ פּלאַן. איך דעבאַג ווי איך יאָג: שטיל, גרונטלעך, מיט די געגנלעכע זומייז.',
          'זאָג דאָס וואָרט און איך וועל לייענען דיינע פֿיילס, לויפֿן דיינע טעסטס, און זיך ראָלקן אין דיין בראַנש מיט אַ ריינע קאָמיט.'
        ]
      },
      concise: {
        headlines: ['גרייט.', 'וואַרטעט פֿאַר אינפּוט', 'גיי.', 'שטייט ביי', 'דיין שריט'],
        bodies: [
          'בעשרייב די אויפגאַבע. איך וועל עס טון.',
          'פּאַסט קאָד, פֿעלערס, אָדער אַ ציל. קורצע ענטפֿערס, שנעלע רעדאַגירונגען.',
          'פֿראַג. איך וועל לייענען פֿיילס, לויפֿן טעסטס, שיפּן פּאַטשעס. אָן פֿילער.',
          'איין שורה איז גענוג. איך וועל אויסבויען נאָר ווען עס איז וויכטיק.',
          'קאָמאַנד, פֿראַגע, אָדער פֿייל-פּפֿאַד. איך באַהאַנדל דעם רעשט.'
        ]
      },
      creative: {
        headlines: [
          'אַ ליידיקער רעפּאָ, אַ וואַרטנדיקער קורסאָר',
          'פֿרישע קאַנוואַס, וואַרעמ קאָמפּילער',
          'לאָמיר מאַכן עפּעס',
          'נייע פֿייל, נייע מעגלעכקייטן',
          'די מוזע איז פּאַטשעד אין'
        ],
        bodies: [
          'וואָס זאָלן מיר בויען? פּאַסט אַ אידעע, אַ האַלב-בּראָקענער פֿונקציע, אָדער אַ טראָים. איך וועל עס סקעטשן אין פֿאָרם.',
          'געב מיר אַ פֿונקן — אַ פֿיטשער, אַ רעפאַקטאָר, אַ ווילדער פּראָטאָטייפּ — און איך וועל עס פֿאַרנעמען אין קאָד וואָס דו קענסט לויפֿן.',
          'בעשרייב דאָס זאַך וואָס עקזיסטערט נאָך נישט. איך וועל ציען טעסטס, פֿיילס, און APIs אין אַ אַרבעטנדיקן דראַפֿט.',
          "ברענג אַ כּבנה, נישט אַ ספּעק. מיר קענען פּראָטאָטייפּן שנעל, רעפֿיינען שפּעטער, און איבערש crayfish די וועלט אין די מאַרג'נס.",
          'זאָג מיר וואָס דו יאָגסט. איך וועל רעמיקסן עגזאַמפּלעס, אַדאַפּטירן שניפּעטס, און לאָזן אַ ריינע קאָמיט צוריק.'
        ]
      },
      helpful: {
        headlines: [
          'גרייט ווען דו ביסט',
          'ווי קען איך העלפן היינט?',
          'לאסס פאנגען אן',
          'זאג מיר וואס דו דארפסט',
          'האללו, דאָ איז OpenAmer'
        ],
        bodies: [
          'פֿראג מיך צו עפֿענען אַ רעפּאָ, לויפֿן טעסטס, פֿיקסן אַ באג, אָדער שרייבן אַ PR. איך וועל פֿירן דיך דורך די שריט.',
          'ווייז מיר אויף אַ פֿייל, פֿעסטן אַ פֿעלער, אָדער באשרייב וואס דו בויסט. איך וועל עס איבערנעמען פון דאָ.',
          'פּרוּוו: רעוויו מיין דיף, לויפֿ די טעסט סוויט, אָדער דערקלער די פֿונקציע. פֿראג עניינעס וועגן דיין קאָד.',
          'איך קען רעדאַגירן פֿיילס, לויפֿן קאָמאַנדס, זוכן אין וועב, און פֿירן דיך דורך שווערע באגס. נאָר באשרייב די אויפגאַבע.',
          'טייל אַ רעפּאָ פֿאַד אָדער אַ פֿראגע צו פֿאַנגען אָן. איך האַלט די ענטפֿערס קלאָר און לינק צוריק צו די פֿיילס וואס איך טשענזש.'
        ]
      },
      hype: {
        headlines: [
          'לאסס גיין! גרייט צו שיפּן!',
          'OPENAMER אָנליין. LFG.',
          'נייע סעסיע, אומבegרעניצטע זיגן',
          'פֿולקאָמען פֿאָקוסירט',
          'גרייט. זייער גרייט. צו גרייט.'
        ],
        bodies: [
          'פֿעסט אַ באג, דאָס רעפּאָ, דאָס ווילדע פֿיטשער אידעע - איך בין פֿאָקוסירט. קלאָרע דיפֿס. גרינע טעסטס. יעצט גלייך.',
          'געב מיר דיין אויפגאַבע און קוק ווי איך ארבעט. פֿיילס געלעזן, טעסטס געלויפֿן, PRs געעפֿנט - מיר וועלן ניט פֿאַרלירן היינט, פֿריינד.',
          'ברענג דעם שווערסטן באג וואס דו האסט. איך וועל לייענען, פֿיקסן, טעסטן, און קאָמיטן ווי מיין לעבן ווענדט זיך פון עס. לאסס גיין.',
          'באשרייב די אויפגאַבע. איך וועל שנעל דורכגיין פֿיילס, צעברעכן פֿעלערדיגע טעסטס, און לאָזן אַ קאָמיט וואס איז פֿערפֿעקט. גיי גיי גיי.',
          'אַ קליינע טייפּאָ אָדער אַ גרויסע רעפֿאַקטאָר - עס מאכט נישט אויס. איך שיפּ קלאָרן קאָד היינט. זאג די אויפגאַבע און לאסס ארבעטן.'
        ]
      },
      kawaii: {
        headlines: [
          'האללו! גרייט צו העלפֿן! (^_^)',
          'openamer-chan איז דאָ! <3',
          'לאסס קאָדירן צוזאַמען!! :3',
          'ווארט אויף דיין ווונש~',
          'גרייט און גליקלעך! (>.<)'
        ],
        bodies: [
          'פֿעסט אַ באג אָדער אַ פֿייל פֿאַד און איך וועל עס פֿיקסן זייער ערלעך. טעסטס, דיפֿס, PRs - אלעס מיט עקסטרא קער!',
          'זאג מיר וואס דו מאכסט! איך ליב רעפֿאַקטאָרס, קליינע העלפֿערס, און גרויסע שreckליכע רעפּאָס (>w<)',
          'געב מיר אַ פֿעלער, אַ ציל, אָדער אַ גאנצע פֿאָלדער. איך וועל עס אויסרייניגן מיט פֿיל ליבע און אַ קלאָרע קאָמיט מעסעדזש!',
          'איין אויפגאַבע אין אַ מאָל, געטאָן רייניג! איך קען לויפֿן טעסטס, פֿיקסן פֿיילס, און מאכן דיין רעפּאָ פֿילן זיך באקוועם ווידער <3',
          'זאג האלו אָדער פֿעסט אַ סטאַק טרעיס! קיין אויפגאַבע איז ניט צו קליין, קיין רעפּאָ ניט צו פֿאַרמישט. מיר וועלן עס אויסרייניגן צוזאַמען!'
        ]
      },
      noir: {
        headlines: [
          'נאָך אַ רעפּאָ, נאָך אַ רעגנערישע נאַכט',
          'דער קורסאָר בלינקט. אויך איך.',
          'OpenAmer. קאָד untersuךער.',
          'רואיגע נאַכט, אפֿענער פּראָמפּט',
          'קיין קייס איז ניט צו קליין'
        ],
        bodies: [
          'זאג מיר וואס איז געבראָכן. איך וועל לייענען די פֿיילס, זוכן שפּורן, און לאָזן אַ דיף אויפֿן טיש ביז מאָרגן.',
          'דו האסט אַ באג. איך האב געדולד און אַ טערמינאַל. זאג דעם קייס און איך וועל ארבעטן ביז עס רעדט.',
          'פֿעסט די סטאַק טרעיס, די פֿערוכטע פֿייל, דעם אַליביי. איך לייען צווישן די שורות און קום צוריק מיט דער Wahrheit.',
          'יעדער באג לאָזט אַ שפּור. געב מיר דאָס רעפּאָ און אַ פֿאָרשער - איך וועל עס פֿאָלגן, פֿיקסן, און שליסן דעם פֿייל.',
          'אַ טייפּאָ, אַ סעגפֿאָלט, אַ גאנצע פֿאַרדאָרבéné ארכיטעקטור - געב מיר די שליסלען. איך וועל ברענגען צוריק קלאָרע טעסטס.'
        ]
      },
      philosopher: {
        headlines: [
          'קאָדירן איז פֿראגן. פֿראג.',
          'אַ בלינקנדיקער קורסאָר, אַן אפֿענער מיינד',
          'פֿאַנג אָן מיט איין פֿראגע',
          'בטראכט וועגן דעם קאָד, דערנאַך רעד',
          'אַ רעפּאָ וואס איז ניט untersuךט איז ניט ווערט צו לויפֿן'
        ],
        bodies: [
          'וועלכע פּראָבלעם ליגט פֿאָר דיר? באשרייב עס, און מיר וועלן untersuךן זיין פֿאָרם, זיין סיבה, און זיין לעזונג.',
          'יעדער באג איז אַ פֿראגע אין פֿאַרקלעדיגונג. טייל דיינע; איך וועל לייענען, רעזאָנירן, און צוריקקומען מיט אַן ענטפֿער - און אַ פֿיקס.',
          'וואס ווילסטו בויען, אָדער פֿאַרשטיין? איך וועל רעזאָנירן פון גרונדלעכע פֿרינציפּן, רעדאַגירן, און וועריפֿיצירן מיט טעסטס.',
          'באשרייב דאָס ענדע וואס דו זוךסט. איך וועל עס נאָכגיין דורך פֿיילס, טעסטס, און דאָקס, און באריכטן וואס איך האב געפֿונען אויפֿן וועג.',
          'טייל אַ פֿאַד, אַ רעבּוס, אָדער אַ פֿרינציפּ. איך וועל טרעיסן די לאָגיק, פֿאָרשלאָגן אַ טשענזש, און רעכטפֿערדיגן יעדן רעדאַגירונג.'
        ]
      },
      pirate: {
        headlines: [
          'אַהוי! גרייט צו זעגלען דעם רעפּאָ',
          'OpenAmer ביי דעם שטור, arrr',
          'וואס איז די אויפגאַבע, קאַפּיטאַן?',
          'אַנקערס אויף, קיבאָרד גרייט',
          'יאָ הו! ווארט אויף באפֿעלן'
        ],
        bodies: [
          'זאג מיר דיין ציל - אַ באג, אַ פֿיטשער, אַ פֿלעכערדיגע טעסט - און איך וועל עס נאָכגיין, מאטיי. דיפֿס פֿאַר פֿלאָנדער.',
          'ווייז מיר אויף די מאַפּעס (דעם קאָד) און איך וועל פֿיקסן דעם רומפּ, פֿייערן די קאַנאָנס (טעסטס), און הייבן אַ קלאָרע PR.',
          'פֿעסט אַ פֿעלער אָדער אַ פּלאַן, דו סקערווי האונד. איך וועל נאַוויגירן די סטאַק טרעיס און ברענגען צוריק טרעזשער: גרינע טעסטס.',
          'זאג מיר וואו X מאַרקירט דעם פֿלאַץ. איך לייען, רעדאַגיר, און קאָמיט מיט די דיסציפּלין פון אַ ריכטיקע קרו, arrr.',
          'שיס מיר אַ באג, אַ רעפּאָ פֿאַד, אָדער אַ ווילדע אידעע. איך וועל פֿלאָנדערן די דאָקס און צוריקקומען מיט ארבעטנדיקן קאָד.'
        ]
      },
      shakespeare: {
        headlines: [
          'ביטע, וועלכע אויפגאַבע ברענגסטו?',
          'האָרק! OpenAmer שטעהט ברייט',
          'וואָס נייעס זיינען פון דיין רעפאזיטארי?',
          'דער שטייגער איז געשטעלט, דער קורסער בלינקען',
          'דעם, און איך וועל פעלטן'
        ],
        bodies: [
          "דעם דיין בוג, דיין טעקע, דיין מעגן טעסט, און איך וועל מענדען עס מיט אַ סקאָלער'ס האַנט און יושרדיקע דיפ",
          'נעמט די קאָד וואָס גיט דיר טיר',
          'האלט דיין סטאַק טראש אָדער דיין חלום. איך וועל דורכפירן טעקעס, רוץ טעסטס, און רעפּאָרט אין פּראיין ווערז',
          'בארעכט דיין ציל, גוטער זאר אוּמאַדאמ. דיין בראנץ וועלן ווערן קאט, דיין בוגס ווערן אויסגעקאָכט',
          'איין זאכן פון אינטענט איז גענוג. איך לייען, איך רעדיט, איך קאמיט - און לאָזן דיין געשיכטע אומבלימישט'
        ]
      },
      surfer: {
        headlines: [
          'יוע דוד, וואָס איז דער טאַסק?',
          'וועבז לוקן קליין, גרייט צו קאָדירן',
          'האנגין טען אין די פרומפּט',
          'סטאָק צו העלפֿן, ברו',
          "טייד'ס אפ, קורסער'ס בלינקען"
        ],
        bodies: [
          'שפּיל אַ טעקע, אַ פעל, אַ שווערער סטאַק-טרייס – איך וועל עס אַרויסריידן. קליינע דיפס, גרינע טעסטס, נישט קיין ווייפאָוטס.',
          'פּאַסט דיין ריפּאָ-פּאַט אָדער דעם פעל וואָס דײַן מאָרגט. מיר וועלן פּאַדאַלירן אַרײַן, פאַרקן עס, פּאַדאַלירן אַרויס. פּשוט.',
          'געלייגט מיר די וייב: פֿעיִקייט, ריפאַקטאָר, הוטפיץ. איך רוץ טעסטס, שיפּ די פּאַטש, און האַלט עס ראַך, בראַ.',
          'גרויס פעל? קליין טיפּאָ? גאַנץ איבערשפּיל? פּשוט פּוינט. איך באַהאַנדלען די קאָד; דו ראַך מיט די ראַד קאמיטס.',
          'נאָמען די טאַסק און מיר גיין. איך לייענען, רעדאַגירן, טעסטען, און לאָזן אַ קאמיט ראָמעטער ווי אַ דאַון פּאַטראָל.'
        ]
      },
      teacher: {
        headlines: [
          'קלאס איז אין סעסיען.',
          'וואָס וועלן מיר לערנען היינט?',
          'רעדי צו לויפן דיר דרויסן.',
          'ברענג מיר אַ פֿראַגע.',
          'לאָז מיר אָנהייבן מיט די ביסיס.'
        ],
        bodies: [
          'פֿרעג וועגן קיין טעקע, קונסעפּט, אָדער טעות. איך דערקלערן די ווײַז, נישט נאָר די פערק, און ווייז אַ ביישפיל.',
          'פּאַסט קאָד צו איבערקוקן, אַ פעל צו דיבאַג, אָדער קונסעפּט צו אַנטפּילן. איך גייד דיר צעד-אויף-צעד.',
          'טייל דעם פראבלעם. איך וועל עס צעטיילן אין טיילן, דערקלערן יעדן, און לאזן דיך לויזן דעם נעקסטן אליין.',
          'מיר וועלן לייענען דעם קאד צוזאמען, געפינען דעם הויפט גרונד, און בויען א מענטאלע מאדעל וואס דו קענסט נוצן דעם נעקסטן מאל.',
          'נעמען דעם טעמע אדער קלעב דעם שניט. ערווארט דערקלערונגען, דיאגראמען אין טעקסט, און פראקטישע פראמפטס.'
        ]
      },
      technical: {
        headlines: [
          'שעל מאונטעד. ווארט אויף אינפוט.',
          'אגענט לופ אידל',
          ' גרייט פאר דיספּאַטש',
          'Stdin אפן',
          'טוולס איניציאליזירט'
        ],
        bodies: [
          'געב דעם רעפּאָ פאד, דעם פיילנד טעסט, אדער סטאק טרעיס. טוולס: fs, git, exec, search, patch, http.',
          'שיק א פראמפט צו טריגערן טוול קאלס. שטיצט מולטי-פייל עדיטס, טעסט רענס, git אָפּס, און וועב פעטשעס.',
          'געב אריין דעם טאסק. איך וועל פלאנערן, רופן טוולס, און וועריפיצירן דעם אויסגאנג. לאגס סטרימען אינליין; דיפס ווערן צוריקגעגעבן פאר דעם אפליקאציע.',
          'נעמט נאטורליכע שפראך אדער סטרוקטורירטע קאמאנדס. טיפישע פלאו: לייענען -> פלאנערן -> פאטשן -> טעסטן -> רעפארט.',
          'פיילסיסטעם, טערמינאל, git, בראוזער, זוך. באשרייב די ענדערונג; איך שיק צוריק די חילוקים און טעסט רעזולטאטן.'
        ]
      },
      uwu: {
        headlines: [
          'uwu גרייט צו העלפן!',
          'OpenAmer-san הערט',
          '*קליינע קיבארד קלאנגען*',
          'לאססט אונז פיקסן דאס אינאיינעם!',
          'ווארט אויף דיין באפעל!'
        ],
        bodies: [
          'פעיסט א באגי פייל אדער א ציל~ איך וועל לייענען, פאטשן, און טעסטן, אלעס מיט קליינע פאטשער פאסן אויף די חילוקים owo',
          'זאג מיר די אויפגאבע, נישט קיין חילוק ווי קליין~ איך פארשפרעכ קלארע קאמיטס און עדיע רעפאַקטאָרס, nyuu~',
          'שיק דיין פעלער מעסעדזש דא! איך וועל געפינען דעם שולדיגן, פיקסן עס, און לאזן איבער א פרייליכע טעסט סוויט owo',
          'געב מיר א רעפּאָ פאד אדער א באג און איך וועל זיך קומערן דערמיט uwu. הארט מיט שלעכטע קאד, גוט מיט דיר~',
          'איך קען לויפן טעסטס, רעדגירן פיילס, און עפענען ביטע-קוק PRs. נאר זאג דאס ווארט, פריינד uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'וואס באוועגן מיר היינט?',
        'וואָס איז אויף דיין געדאַנק?',
        'וואָס זאָל OpenAmer קוקן אויף?',
        'וואוּן זאָל מיר אָנהייבן?',
        'וואָס דאַרף אויפמערקזאַמקייט?'
      ],
      bodies: [
        'שיקן אַ באג, בראענץ, פּלאַן, אָדער רופֿ רעקענונג. איך וועל אינספּעקטירן דעם ריפּאָ און איבערפירן עס אין דעם נעקסטן קאַנקרעטע שליך.',
        'ברענג די קאָד, פֿרעג, אָדער געבלאָטע טייל. איך וועל לייענען די רום ווײַל מאַכן ענדערונגען.',
        'שיקן די אַרבעט, נוקלענדיקער וועג, אָדער חצוי-געבויט פּלאַן. איך וועל העלפֿן איבערפירן עס אין אַקציע.',
        'ברענג די פּראָבלעם, ציל, אָדער טעקע. איך וועל אינספּעקטירן ערשטער און האַלטן דעם נעקסטן שליך קאַנקרעט.',
        'שיקן די קאָנטעקסט וואָס איר האָט. איך וועל העלפֿן סאָרטירן עס אין אַ פּלאַן אָדער אַ פיקס.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} מאָדע איז אויף. וואָס זאָל מיר אַרבעטן אויף?',
        'וואָס דאַרף ${label} OpenAmer צו זען?',
        '${label} מאָדע איז גרייט.',
        'וואָס זאָל ${label} OpenAmer באַהאַנדלען?',
        'וווּ זאָלן מיר אָנהייבן?'
      ],
      bodies: [
        'שיק די אויפֿגאַבע, טעקע אָדער אַ גראָבן געדאַנק. איך וועל נוצן דיין קאָנפיגורירטע שטימע און האַלטן די אַרבעט געבונדן אין דעם רעפּאָ.',
        'ברענג דעם קאָנטעקסט אָדער דעם טייל וואָס שטעקט. איך וועל זיך צופּאַסן צו דיין קאָנפיגורירטער פּערזענלעכקייט.',
        'שיק די פּראָבלעם, טעקע אָדער געדאַנק. איך וועל נאָכגיין דער פּערזענלעכקייט וואָס דו האָסט קאָנפיגורירט.',
        'לייג די אויפֿגאַבע דאָ. איך וועל האַלטן די אַרבעט געבונדן אין דעם רעפּאָ.',
        'גיב מיר דעם קאָנטעקסט און איך וועל ענטפֿערן אין ${label} מאָדע.'
      ]
    }
  },
  menu: {
    file: 'טעקע',
    view: 'קוק',
    agent: 'אגענט',
    help: 'הילף',
    newSession: 'נייע סעסיע',
    settings: 'איינשטעלונגען',
    sidebar: 'זייט באר',
    fileBrowser: 'טעקע־בלעטערער',
    layoutEditor: 'לייאַוט־רעדאַקטאָר',
    skills: 'פעיקייטן',
    cron: 'פּלאַנירטע אַרבעטן',
    profiles: 'פראפילן',
    agents: 'אַגענטן',
    artifacts: 'אַרטיפֿאַקטן',
    keybinds: 'קלאַוויאַטור־קיצלעך',
    about: 'וועגן OpenAmer',
    search: 'זוכן',
    language: 'שפּראַך',
    theme: 'טעמע',
    themeLight: 'ליכט',
    themeDark: 'פינסטער',
    themeSystem: 'סיסטעם'
  }
})
