import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// si — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const si = defineLocale({
  fileMenu: {
    revealFileManager: 'අඩංගු ෆෝල්ඩරය විවෘත කරන්න',
    revealInSidebar: 'ගොනු ගසෙහි පෙන්වන්න',
    copyPath: 'මාර්ගය පිටපත් කරන්න',
    copyRelativePath: 'සාපේක්ෂ මාර්ගය පිටපත් කරන්න',
    rename: 'නැවත නම් කරන්න…',
    delete: 'මකන්න',
    renameTitle: 'නැවත නම් කරන්න',
    renameLabel: 'නව නම',
    deleteBody: 'එය කසළ බඳුනට ගෙන යනු ලැබේ — එතැනින් ඔබට එය ප්‍රතිසාධනය කළ හැක.',
    pathCopied: 'මාර්ගය පිටපත් කරන ලදි',
    revealFinder: 'Finder හි පෙන්වන්න',
    revealExplorer: 'File Explorer හි පෙන්වන්න',
    deleteTitle: name => `${name} මකන්නද?`
  },
  boot: {
    ready: 'OpenAmer Desktop සූදානම්',
    steps: {
      connectingGateway: 'සජීවී ඩෙස්ක්ටොප් ගේට්වේට සම්බන්ධ වෙමින්',
      loadingSettings: 'OpenAmer සැකසුම් පූරණය වෙමින්',
      loadingSessions: 'මෑත සැසි පූරණය වෙමින්',
      startingDesktopConnection: 'ඩෙස්ක්ටොප් සම්බන්ධතාව ආරම්භ කරමින්',
      startingOpenAmerDesktop: 'OpenAmer Desktop ආරම්භ කරමින්…'
    },
    errors: {
      backgroundExited: 'OpenAmer පසුබිම් ක්‍රියාවලිය අවසන් විය.',
      backgroundExitedDuringStartup: 'ආරම්භයේදී OpenAmer පසුබිම් ක්‍රියාවලිය අවසන් විය.',
      backendStopped: 'පසුපස අන්තය නැවතුණි',
      desktopBootFailed: 'ඩෙස්ක්ටොප් ඇරඹුම අසාර්ථක විය',
      gatewayConnectionLost: 'ගේට්වේ සමඟ සම්බන්ධතාවය අහිමි විය',
      gatewaySignInRequired: 'ගේට්වේ පිවිසුම අවශ්‍යයි',
      ipcBridgeUnavailable: 'ඩෙස්ක්ටොප් IPC පාලම නොමැත.'
    },
    failure: {
      title: 'OpenAmer ආරම්භ කළ නොහැකි විය',
      description:
        'පසුබිම් ගේට්වේ ආරම්භ වූයේ නැත. පහත ප්‍රතිසාධන පියවරවලින් එකක් උත්සාහ කරන්න. මෙහි කිසිවක් ඔබේ චැට් හෝ සැකසුම් මකන්නේ නැත.',
      remoteTitle: 'දුරස්ථ ගේට්වේ පිවිසුම අවශ්‍යයි',
      remoteDescription:
        'ඔබේ දුරස්ථ ගේට්වේ සැසිය කල් ඉකුත් වී ඇත. නැවත සම්බන්ධ වීමට ආයෙත් පිවිසෙන්න. මෙහි කිසිවක් ඔබේ චැට් හෝ සැකසුම් මකන්නේ නැත.',
      retry: 'නැවත උත්සාහ කරන්න',
      repairInstall: 'ස්ථාපනය අලුත්වැඩියා කරන්න',
      useLocalGateway: 'දේශීය ගේට්වේ භාවිත කරන්න',
      gatewaySettings: 'ගේට්වේ සැකසුම්',
      back: 'ආපසු',
      openLogs: 'ලොග් විවෘත කරන්න',
      repairHint: 'අලුත්වැඩියාව ස්ථාපකය නැවත ධාවනය කරන අතර නව යන්ත්‍රයක මිනිත්තු කිහිපයක් ගත විය හැක.',
      signOutAndSignIn: 'ඉවත් වී නැවත පිවිසෙන්න',
      remoteFailureHint: 'ගේට්වේ සැකසුම් යටතේ ගේට්වේ URL සහ පිවිසුම පරීක්ෂා කරන්න, නැතහොත් දේශීය ගේට්වේ වෙත මාරු වන්න.',
      hideRecentLogs: 'මෑත ලොග් සඟවන්න',
      showRecentLogs: 'මෑත ලොග් පෙන්වන්න',
      signedInTitle: 'පිවිසී ඇත',
      signedInMessage: 'දුරස්ථ ගේට්වේ වෙත නැවත සම්බන්ධ වෙමින්…',
      signInIncompleteTitle: 'පිවිසීම අසම්පූර්ණයි',
      signInIncompleteMessage: 'සත්‍යාපනය අවසන් වීමට පෙර පිවිසුම් කවුළුව වැසී ඇත.',
      signInFailed: 'පිවිසීම අසාර්ථකයි',
      signInToRemoteGateway: 'දුරස්ථ ගේට්වේවරයට පිවිසෙන්න',
      identityProvider: 'ඔබේ අනන්‍යතා සපයන්නා',
      remoteSignInHint: signInLabel =>
        `සුරැකි දුරස්ථ බ්‍රවුසර් සැසියෙන් ඉවත් වී, පසුව ${signInLabel} විවෘත කරයි. බන්ඩල් කරන ලද බැකෙන්ඩ් එකට මාරු වීමට ලෝකල් ගේට්වේ එක භාවිතා කරන්න.`,
      signInWithProvider: provider => `${provider} හරහා ඇතුළු වන්න`
    },
    desktopBootFailedWithMessage: message => `ඩෙස්ක්ටොප් බූට් කිරීම අසාර්ථකයි: ${message}`
  },
  common: {
    apply: 'යොදන්න',
    back: 'ආපසු',
    save: 'සුරකින්න',
    saving: 'සුරකිමින්…',
    cancel: 'අවලංගු කරන්න',
    change: 'වෙනස් කරන්න',
    choose: 'තෝරන්න',
    clear: 'හිස් කරන්න',
    close: 'වසන්න',
    collapse: 'හකුළන්න',
    confirm: 'තහවුරු කරන්න',
    connect: 'සම්බන්ධ කරන්න',
    connecting: 'සම්බන්ධ වෙමින්',
    continue: 'ඉදිරියට යන්න',
    copied: 'පිටපත් විය',
    copy: 'පිටපත් කරන්න',
    copyFailed: 'පිටපත් කිරීම අසාර්ථකයි',
    delete: 'මකන්න',
    docs: 'ලේඛන',
    done: 'අවසන්',
    error: 'දෝෂය',
    expand: 'දිගහරින්න',
    failed: 'අසාර්ථකයි',
    formatJson: 'JSON හැඩගසන්න',
    free: 'නොමිලේ',
    loading: 'පූරණය වෙමින්…',
    notSet: 'සකසා නැත',
    refresh: 'නැවුම් කරන්න',
    remove: 'ඉවත් කරන්න',
    replace: 'ප්‍රතිස්ථාපනය කරන්න',
    retry: 'නැවත උත්සාහ කරන්න',
    run: 'ක්‍රියාත්මක කරන්න',
    send: 'යවන්න',
    set: 'සකසන්න',
    skip: 'මග හරින්න',
    update: 'යාවත්කාලීන කරන්න',
    on: 'සක්‍රීය',
    off: 'අක්‍රීය',
    tryHint: term => `“${term}” උත්සාහ කරන්න`
  },
  notifications: {
    region: 'දැනුම්දීම්',
    hide: 'සඟවන්න',
    show: 'පෙන්වන්න',
    clearAll: 'සියල්ල ඉවත් කරන්න',
    dismiss: 'දැනුම්දීම ඉවත් කරන්න',
    details: 'විස්තර',
    copyDetail: 'විස්තර පිටපත් කරන්න',
    copyDetailFailed: 'දැනුම්දීමේ විස්තර පිටපත් කළ නොහැකි විය',
    backendOutOfDateTitle: 'පසුතලය යල් පැන ඇත',
    backendOutOfDateMessage:
      'ඔබේ OpenAmer පසුතලය මෙම ඩෙස්ක්ටොප් අනුවාදයට වඩා පැරණිය; නිවැරදිව ක්‍රියා නොකරනු ඇත. ඒවා ගැළපෙන පරිදි යාවත්කාලීන කරන්න.',
    installMethodUnsupportedTitle: 'සහාය නොදක්වන ස්ථාපන ක්‍රමය',
    updateOpenAmer: 'OpenAmer යාවත්කාලීන කරන්න',
    updateReadyTitle: 'යාවත්කාලීනය සූදානම්',
    seeWhatsNew: 'අලුත් දේ බලන්න',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT සඳහා ELEVENLABS_API_KEY අවශ්‍යයි.',
      elevenLabsRejectedKey: 'ElevenLabs API යතුර ප්‍රතික්ෂේප කළේය (401).',
      gatewayAuthFailed: 'ගේට්වේ සත්‍යාපනය අසාර්ථක විය — ඔබේ API_SERVER_KEY පරීක්ෂා කරන්න.',
      methodNotAllowed:
        'ඩෙස්ක්ටොප් බැකෙන්ඩ් එම ඉල්ලීම ප්‍රතික්ෂේප කළේය (405 ක්‍රමයට අවසර නැත). OpenAmer Desktop නැවත ආරම්භ කිරීමට උත්සාහ කරන්න.',
      microphonePermission: 'මයික්‍රොෆෝන අවසරය ප්‍රතික්ෂේප විය.',
      openaiRejectedApiKey: 'OpenAI API යතුර ප්‍රතික්ෂේප කළේය.',
      openaiTtsNeedsKey: 'OpenAI TTS සඳහා VOICE_TOOLS_OPENAI_KEY හෝ OPENAI_API_KEY අවශ්‍යයි.',
      openaiRejectedApiKeyWithStatus: status =>
        `OpenAI විසින් API යතුර ප්‍රතික්ෂේප කරන ලදී (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'හඬ මාදිලිය භාවිතා කිරීමට කථනය-සිට-පෙළට සකසන්න.',
      couldNotStartSession: 'හඬ සැසිය ආරම්භ කළ නොහැක',
      microphoneAccessDenied: 'මයික්‍රොෆෝන ප්‍රවේශය ප්‍රතික්ෂේප විය.',
      microphoneConstraintsUnsupported: 'මෙම උපාංගය මයික්‍රොෆෝන සීමාවන්ට සහාය නොදක්වයි.',
      microphoneFailed: 'මයික්‍රොෆෝනය අසාර්ථක විය',
      microphoneInUse: 'මයික්‍රොෆෝනය වෙනත් යෙදුමක් විසින් දැනටමත් භාවිතයේ ඇත.',
      microphonePermissionDenied: 'මයික්‍රොෆෝන අවසරය ප්‍රතික්ෂේප විය.',
      microphoneStartFailed: 'මයික්‍රොෆෝන පටිගත කිරීම ආරම්භ කළ නොහැක.',
      microphoneUnsupported: 'මෙම රන්ටයිම් මයික්‍රොෆෝන පටිගත කිරීමට සහාය නොදක්වයි.',
      noMicrophone: 'මයික්‍රොෆෝනයක් හමු නොවීය.',
      noSpeechDetected: 'කථනයක් හඳුනාගෙන නැත',
      playbackFailed: 'හඬ වාදනය අසාර්ථක විය',
      recordingFailed: 'හඬ පටිගත කිරීම අසාර්ථක විය',
      transcriptionFailed: 'හඬ පිටපත්කිරීම අසාර්ථක විය',
      transcriptionUnavailable: 'හඬ පිටපත් කිරීම තවම ලබා නොමැත.',
      tryRecordingAgain: 'නැවත පටිගත කිරීම උත්සාහ කරන්න.',
      unavailable: 'හඬ ලබා නොහැක'
    },
    native: {
      approvalTitle: 'අනුමැතිය අවශ්‍යයි',
      approveAction: 'අනුමත කරන්න',
      rejectAction: 'ප්‍රතික්ෂේප කරන්න',
      inputTitle: 'ආදානය අවශ්‍යයි',
      inputBody: 'OpenAmer ඔබේ ප්‍රතිචාරය එනතුරු බලා සිටී.',
      turnDoneTitle: 'OpenAmer අවසන් විය',
      turnDoneBody: 'ප්‍රතිචාරය සූදානම්.',
      turnErrorTitle: 'වාරය අසාර්ථක විය',
      backgroundDoneTitle: 'පසුබිම් කාර්යය අවසන් විය',
      backgroundFailedTitle: 'පසුබිම් කාර්යය අසාර්ථක විය',
      creditsTitle: 'ක්‍රෙඩිට්'
    },
    more: count => `තවත් ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `නව වෙනස්කම් ${count}ක්${count === 1 ? '' : 's'} තිබේ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ක්‍රෙඩිට් අවසන්',
    fallbackMessage: 'ඔබේ ගිණුමේ ක්‍රෙඩිට් අවසන්. දිගටම යාමට ක්‍රෙඩිට් එකතු කරන්න.',
    openBilling: 'බිල්පත් විවෘත කරන්න',
    addCredits: 'ක්‍රෙඩිට් එකතු කරන්න',
    dismiss: 'ඉවත් කරන්න',
    titleProvider: provider => `ක්‍රෙඩිට් අවසන් — ${provider}`
  },
  titlebar: {
    hideSidebar: 'පැති තීරුව සඟවන්න',
    showSidebar: 'පැති තීරුව පෙන්වන්න',
    search: 'සොයන්න',
    searchTitle: 'සැසි, දර්ශන සහ ක්‍රියා සොයන්න',
    swapSidebarSides: 'පැති තීරුවේ පැත්ත මාරු කරන්න',
    swapSidebarSidesTitle: 'සැසි සහ ගොනු බ්‍රවුසරයේ පැති මාරු කරන්න',
    hideRightSidebar: 'දකුණු පැති තීරුව සඟවන්න',
    showRightSidebar: 'දකුණු පැති තීරුව පෙන්වන්න',
    muteHaptics: 'හැප්ටික් නිශ්ශබ්ද කරන්න',
    unmuteHaptics: 'හැප්ටික් සක්‍රීය කරන්න',
    openSettings: 'සැකසුම් විවෘත කරන්න',
    openStarmap: 'මතක ප්‍රස්තාරය විවෘත කරන්න',
    openKeybinds: 'යතුරුපුවරු කෙටිමඟ',
    layoutEditor: 'පිරිසැලසුම් සංස්කාරකය',
    layoutEditorTitle: 'පිරිසැලසුම් සංස්කාරකය — âŒ˜-click මගින් පිරිසැලසුම නැවත සකසයි',
    minimize: 'කුඩා කරන්න',
    maximize: 'විශාල කරන්න',
    closeWindow: 'වසන්න'
  },
  keybinds: {
    title: 'යතුරුපුවරු කෙටිමඟ',
    search: 'කෙටිමඟ සොයන්න…',
    rebind: 'නැවත පවරන්න',
    reset: 'පෙරනිමියට යළි සකසන්න',
    resetAll: 'සියල්ල යළි සකසන්න',
    pressKey: 'යතුරක් ඔබන්න…',
    set: 'සකසන්න',
    categories: {
      composer: 'සම්පාදකය',
      profiles: 'පැතිකඩ',
      session: 'සැසිය',
      navigation: 'සංචලනය',
      view: 'දර්ශනය'
    },
    actions: {
      'keybinds.openPanel': 'යතුරුපුවරු කෙටිමඟුන් විවෘත කරන්න',
      'nav.commandPalette': 'විධාන පැලටය විවෘත කරන්න',
      'nav.commandCenter': 'විධාන මධ්‍යස්ථානය විවෘත කරන්න',
      'nav.settings': 'සැකසීම් විවෘත කරන්න',
      'nav.profiles': 'පැතිකඩ විවෘත කරන්න',
      'nav.skills': 'නිපුණතා විවෘත කරන්න',
      'nav.messaging': 'පණිවිඩකරණය විවෘත කරන්න',
      'nav.artifacts': 'ආටිෆැක්ට් විවෘත කරන්න',
      'nav.cron': 'නියමිත කාර්යයන් විවෘත කරන්න',
      'nav.agents': 'නියෝජිතයන් විවෘත කරන්න',
      'session.new': 'නව සැසිය',
      'session.newTab': 'නව සැසි ටැබය',
      'session.newWindow': 'නව කවුළුව',
      'session.next': 'ඊළඟ සැසිය',
      'session.prev': 'පෙර සැසිය',
      'session.slot.1': 'මෑත සැසිය 1 වෙත මාරු වන්න',
      'session.slot.2': 'මෑත සැසිය 2 වෙත මාරු වන්න',
      'session.slot.3': 'මෑත සැසිය 3 වෙත මාරු වන්න',
      'session.slot.4': 'මෑත සැසිය 4 වෙත මාරු වන්න',
      'session.slot.5': 'මෑත සැසිය 5 වෙත මාරු වන්න',
      'session.slot.6': 'මෑත සැසිය 6 වෙත මාරු වන්න',
      'session.slot.7': 'මෑත සැසිය 7 වෙත මාරු වන්න',
      'session.slot.8': 'මෑත සැසිය 8 වෙත මාරු වන්න',
      'session.slot.9': 'මෑත සැසිය 9 වෙත මාරු වන්න',
      'session.focusSearch': 'සැසි සොයන්න',
      'session.togglePin': 'වත්මන් සැසිය අමුණන්න / ගලවන්න',
      'workspace.newWorktree': 'නව worktree',
      'composer.focus': 'composer වෙත අවධානය',
      'composer.modelPicker': 'ආකෘති තේරීම විවෘත කරන්න',
      'composer.voice': 'හඬ සංවාදය අරඹන්න / නවත්වන්න',
      'view.toggleSidebar': 'සැසි පැති තීරුව මාරු කරන්න',
      'view.toggleRightSidebar': 'ගොනු බ්‍රව්සරය මාරු කරන්න',
      'view.toggleReview': 'සමාලෝචන පුවරුව මාරු කරන්න',
      'view.showFiles': 'ගොනු බ්‍රව්සරය පෙන්වන්න',
      'view.showTerminal': 'ටර්මිනලය පෙන්වන්න/සඟවන්න',
      'view.newTerminal': 'නව ටර්මිනලය',
      'view.nextTerminal': 'ඊළඟ ටර්මිනලය',
      'view.prevTerminal': 'පෙර ටර්මිනලය',
      'view.closeTerminal': 'ටර්මිනලය වසන්න',
      'view.terminalSelection': 'ටර්මිනල් තේරීම කොම්පෝසර් වෙත යවන්න',
      'view.closeTab': 'ටැබය වසන්න',
      'view.reopenTab': 'වසා දැමූ ටැබය නැවත විවෘත කරන්න',
      'view.flipPanes': 'පැති තීරු පැති මාරු කරන්න',
      'appearance.toggleMode': 'දීප්ත/අඳුරු මාරු කරන්න',
      'profile.default': 'පෙරනිමි පැතිකඩ වෙත මාරු වන්න',
      'profile.switch.1': 'පැතිකඩ 1 වෙත මාරු වන්න',
      'profile.switch.2': 'පැතිකඩ 2 වෙත මාරු වන්න',
      'profile.switch.3': 'පැතිකඩ 3 වෙත මාරු වන්න',
      'profile.switch.4': 'පැතිකඩ 4 වෙත මාරු වන්න',
      'profile.switch.5': 'පැතිකඩ 5 වෙත මාරු වන්න',
      'profile.switch.6': 'පැතිකඩ 6 වෙත මාරු වන්න',
      'profile.switch.7': 'පැතිකඩ 7 වෙත මාරු වන්න',
      'profile.switch.8': 'පැතිකඩ 8 වෙත මාරු වන්න',
      'profile.switch.9': 'පැතිකඩ 9 වෙත මාරු වන්න',
      'profile.switch.10': 'පැතිකඩ 10 වෙත මාරු වන්න',
      'profile.switch.11': 'පැතිකඩ 11 වෙත මාරු වන්න',
      'profile.switch.12': 'පැතිකඩ 12 වෙත මාරු වන්න',
      'profile.switch.13': 'පැතිකඩ 13 වෙත මාරු වන්න',
      'profile.switch.14': 'පැතිකඩ 14 වෙත මාරු වන්න',
      'profile.switch.15': 'පැතිකඩ 15 වෙත මාරු වන්න',
      'profile.switch.16': 'පැතිකඩ 16 වෙත මාරු වන්න',
      'profile.switch.17': 'පැතිකඩ 17 වෙත මාරු වන්න',
      'profile.switch.18': 'පැතිකඩ 18 වෙත මාරු වන්න',
      'profile.next': 'ඊළඟ පැතිකඩ',
      'profile.prev': 'පෙර පැතිකඩ',
      'profile.toggleAll': 'සියලු පැතිකඩ දර්ශනය මාරු කරන්න',
      'profile.create': 'පැතිකඩ සාදන්න',
      'composer.send': 'පණිවිඩය යවන්න',
      'composer.newline': 'නව පේළියක් ඇතුළු කරන්න',
      'composer.steer': 'ක්‍රියාත්මක වන වාරය මෙහෙයවන්න',
      'composer.queue': 'පණිවිඩය පෝලිමට දමන්න',
      'composer.sendQueued': 'ඊළඟ පෝලිම් වාරය යවන්න',
      'composer.mention': 'ගොනු, ෆෝල්ඩර, URL යොමු කරන්න',
      'composer.slash': 'ස්ලැෂ් විධාන පැලට්',
      'composer.help': 'ඉක්මන් උපකාර',
      'composer.history': 'පොප්ඕවර් / ඉතිහාසය මාරු කරන්න',
      'composer.cancel': 'පොප්ඕවර් වසන්න · ධාවනය අවලංගු කරන්න'
    },
    subtitle: open => `නැවත බයින්ඩ් කිරීමට ෂෝට්කට් එකක් ක්ලික් කරන්න · ${open} මගින් මෙම පැනලය නැවත විවෘත කරයි.`,
    conflictWith: label => `“${label}” සඳහා ද බයින්ඩ් කර ඇත`
  },
  language: {
    label: 'භාෂාව',
    description: 'ඩෙස්ක්ටොප් අතුරුමුහුණත සඳහා භාෂාව තෝරන්න.',
    saving: 'භාෂාව සුරකිමින්…',
    saveError: 'භාෂා යාවත්කාලීනය අසාර්ථකයි',
    switchTo: 'භාෂාව මාරු කරන්න',
    searchPlaceholder: 'භාෂා සොයන්න…',
    noResults: 'භාෂා හමු නොවිණි'
  },
  settings: {
    closeSettings: 'සැකසුම් වසන්න',
    exportConfig: 'වින්‍යාසය අපනයනය කරන්න',
    importConfig: 'වින්‍යාසය ආනයනය කරන්න',
    resetToDefaults: 'පෙරනිමියට යළි සකසන්න',
    resetConfirm: 'සියලු සැකසුම් OpenAmer පෙරනිමියට යළි සකසන්නද?',
    exportFailed: 'අපනයනය අසාර්ථකයි',
    resetFailed: 'යළි සැකසීම අසාර්ථකයි',
    nav: {
      providers: 'සැපයුම්කරුවන්',
      providerAccounts: 'ගිණුම්',
      providerApiKeys: 'API යතුරු',
      providerCustomEndpoints: 'අභිරුචි එන්ඩ්පොයින්ට්',
      gateway: 'ගේට්වේ',
      apiKeys: 'මෙවලම් සහ යතුරු',
      keybinds: 'යතුරුපුවරු කෙටිමං',
      keysTools: 'මෙවලම්',
      keysSettings: 'සැකසීම්',
      archivedChats: 'සංරක්ෂිත චැට්',
      about: 'පිළිබඳව',
      billing: 'බිල්පත්',
      notifications: 'දැනුම්දීම්',
      plugins: 'ප්ලගින්',
      mcp: 'MCP',
      groups: {
        chat: 'කතාබහ සහ පිළිතුරු',
        connect: 'ප්‍රවේශය සහ යතුරු',
        behavior: 'හැසිරීම',
        surface: 'අතුරුමුහුණත',
        system: 'පද්ධතිය'
      },
      appearanceViews: {
        display: 'ප්‍රදර්ශනය',
        language: 'භාෂාව',
        pet: 'සහකරු',
        theme: 'තේමාව'
      },
      modelViews: {
        main: 'ප්‍රධාන ආකෘතිය',
        fallback: 'ආපසු ආකෘති',
        auxiliary: 'සහායක ආකෘති',
        subagents: 'උප නියෝජිතයන්',
        moa: 'නියෝජිත මිශ්‍රණය'
      }
    },
    plugins: {
      title: 'ඩෙස්ක්ටොප් ප්ලගින්',
      blurb:
        'මෙම යෙදුමට පූරණය වන UI දිගු — build එක සමඟ බැඳුණු, නැතහොත් desktop-plugins ෆෝල්ඩරයට දමන ලද (OpenAmer ලියන ඒවා ඇතුළුව). අක්‍රීය කිරීමෙන් ප්ලගින් එකක් සජීවීව ඉවත් වන අතර නැවත ආරම්භ කිරීම්වලින් පසුවත් පවතී.',
      openFolder: 'ප්ලගින් ෆෝල්ඩරය විවෘත කරන්න',
      rescan: 'නැවත ස්කෑන් කරන්න',
      reveal: 'ගොනු කළමනාකරුවෙන් පෙන්වන්න',
      enable: 'සක්‍රීය කරන්න',
      disable: 'අක්‍රීය කරන්න',
      failed: 'අසාර්ථක',
      empty: 'තවම ඩෙස්ක්ටොප් ප්ලගින ස්ථාපනය කර නැත.',
      kinds: {
        bundled: 'බණ්ඩල් කළ',
        disk: 'ඩිස්කයේ',
        runtime: 'රන්ටයිම්'
      },
      count: n => `${n} ස්ථාපිතයි`,
      manage: 'නියෝජිත ප්ලගීන කළමනාකරණය කරන්න'
    },
    notifications: {
      title: 'දැනුම්දීම්',
      intro:
        'ස්වදේශීය ඩෙස්ක්ටොප් දැනුම්දීම්, යෙදුම තුළ ටෝස්ට්වලින් වෙන්ව. මේවා උපාංගයට පමණක් වන අතර — සෑම පරිගණකයක්ම තමන්ගේම සැකසුම් තබා ගනී.',
      enableAll: 'දැනුම්දීම් සබල කරන්න',
      enableAllDesc: 'ප්‍රධාන ස්විචය. පහත සියලු දැනුම්දීම් නිහඬ කිරීමට මෙය අක්‍රිය කරන්න.',
      focusedHint: 'සම්පූර්ණ කිරීමේ ඇඟවීම් ක්‍රියාත්මක වන්නේ OpenAmer පසුබිමේ සිටියදී පමණි.',
      kinds: {
        approval: {
          label: 'අනුමැතිය අවශ්‍යයි',
          description: 'විධානයක් ඔබ අනුමත කිරීමට හෝ ප්‍රතික්ෂේප කිරීමට බලා සිටී.'
        },
        input: {
          label: 'ආදානය අවශ්‍යයි',
          description: 'OpenAmer ප්‍රශ්නයක් ඇසුවා හෝ මුරපදයක් හෝ රහසක් අවශ්‍ය වේ.'
        },
        turnDone: {
          label: 'ප්‍රතිචාරය සූදානම්',
          description: 'OpenAmer පසුබිමේ සිටියදී වටයක් අවසන් විය.'
        },
        turnError: {
          label: 'වටය අසාර්ථක විය',
          description: 'වටයක් දෝෂයකින් අවසන් විය.'
        },
        backgroundDone: {
          label: 'පසුබිම් කාර්යය අවසන් විය',
          description: 'පසුබිමට යවන ලද ටර්මිනල් විධානයක් සම්පූර්ණ විය.'
        },
        credits: {
          label: 'ක්‍රෙඩිට් ඇඟවීම්',
          description: 'ක්‍රෙඩිට් ප්‍රවේශය විරාම කර ඇත හෝ ප්‍රතිසාධනය කර ඇත.'
        }
      },
      test: 'පරීක්ෂණ දැනුම්දීමක් යවන්න',
      testTitle: 'OpenAmer',
      testBody: 'දැනුම්දීම් ක්‍රියා කරමින් පවතී.',
      testSent: 'පරීක්ෂණය යවා ඇත. කිසිවක් නොපෙනේ නම්, ඔබේ OS දැනුම්දීම් අවසර සහ Focus/Do Not Disturb පරීක්ෂා කරන්න.',
      testUnsupported: 'මෙම පද්ධතිය ස්වදේශීය දැනුම්දීම් සඳහා සහාය නොදක්වයි.',
      completionSoundTitle: 'සම්පූර්ණ වීමේ ශබ්දය',
      completionSoundDesc: 'ඒජන්ට් වාරයක් අවසන් වූ විට වාදනය වේ. පෙරසැකසුමක් තෝරා මෙහි පෙරදසුන් කරන්න.',
      completionSoundPreview: 'පෙරදසුන'
    },
    sections: {
      model: 'ආකෘතිය',
      chat: 'කතාබහ',
      appearance: 'පෙනුම',
      workspace: 'වැඩබිම',
      safety: 'ආරක්ෂාව',
      memory: 'මතකය සහ සන්දර්භය',
      voice: 'හඬ',
      advanced: 'උසස්'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop පිළිබඳව',
      config: 'සැකසුම් සොයන්න...',
      gateway: 'ගේට්වේ සම්බන්ධතාවය...',
      keys: 'API යතුරු සොයන්න...',
      mcp: 'MCP සර්වර් සොයන්න...',
      sessions: 'සංරක්ෂිත සැසි සොයන්න...'
    },
    modeOptions: {
      light: {
        label: 'ලා',
        description: 'දීප්ත ඩෙස්ක්ටොප් මතුපිට'
      },
      dark: {
        label: 'අඳුරු',
        description: 'අඩු දිලිසීම් වැඩබිම'
      },
      system: {
        label: 'පද්ධතිය',
        description: 'OS පෙනුම අනුගමනය කරන්න'
      }
    },
    appearance: {
      title: 'පෙනුම',
      intro:
        'මේවා ඩෙස්ක්ටොප්-පමණක් දර්ශන මනාප වේ. මාදිලිය දීප්තිය පාලනය කරයි; තේමාව ඇක්සන්ට් වර්ණ පුවරුව සහ චැට් මතුපිට ශෛලිය පාලනය කරයි.',
      colorMode: 'වර්ණ මාදිලිය',
      colorModeDesc: 'ස්ථිර මාදිලියක් තෝරන්න හෝ OpenAmer ඔබේ පද්ධති සැකසුම අනුගමනය කිරීමට ඉඩ දෙන්න.',
      toolViewTitle: 'මෙවලම් ඇමතුම් ප්‍රදර්ශනය',
      toolViewDesc: 'නිෂ්පාදන මාදිලිය අමු මෙවලම් පේලෝඩ සඟවයි; තාක්ෂණික මාදිලිය සම්පූර්ණ ආදාන/ප්‍රතිදාන පෙන්වයි.',
      uiScaleTitle: 'UI පරිමාණය',
      translucencyTitle: 'කවුළු පාරදෘශ්‍යතාව',
      translucencyDesc: 'සම්පූර්ණ කවුළුව හරහා ඔබේ ඩෙස්ක්ටොප් දකින්න. macOS සහ Windows පමණි.',
      backdropTitle: 'චැට් පසුබිම',
      backdropDesc: 'සංවාදය පිටුපස ඇති මඳ ප්‍රතිමා රූපය.',
      pet: {
        intro:
          'යෙදුමට ඉහළින් පාවෙමින් OpenAmer කරන දේට ප්‍රතිචාර දක්වන සජීවී petdex මස්කට් එකක් භාරගන්න — මෙවලම් ක්‍රියාත්මක වන විට දුවයි, සාර්ථකත්වයේදී සමරයි, දෝෂවලදී කේන්ති ගනියි.',
        restartHint:
          'සුරතල් සතුන්ට ඉක්මන් නැවත ආරම්භයක් අවශ්‍යයි — මෙම විශේෂාංගය එකතු කිරීමට පෙර යෙදුම ධාවනය වී ඇත. OpenAmer වසා නැවත විවෘත කර, මෙතැනට ආපසු එන්න.',
        on: 'සක්‍රීය',
        off: 'අක්‍රීය',
        scaleTitle: 'ප්‍රමාණය',
        scaleDesc: 'පාවෙන මස්කට් එකේ ප්‍රමාණය වෙනස් කරන්න. සෑම තැනකම වහාම අදාළ වේ.',
        roamTitle: 'සැරිසරන්න',
        roamDesc: 'නිශ්චලව ඇති විට සුරතලාට කවුළුව තුළම තනිව සැරිසැරීමට ඉඩ දෙන්න.',
        chooseTitle: 'සුරතලෙකු තෝරන්න',
        chooseDesc: 'එකක් තේරීමෙන් අවශ්‍ය නම් එය ස්ථාපනය කර සක්‍රීය කරයි.',
        searchPlaceholder: 'සුරතල් සොයන්න…',
        unreachable: 'petdex ගැලරියට ප්‍රවේශ විය නොහැකි විය. ඔබේ සම්බන්ධතාවය පරීක්ෂා කර මෙම පිටුව නැවත විවෘත කරන්න.',
        installedTag: 'ස්ථාපිතයි',
        generatedTag: 'ජනනය කළා',
        deleteBody: 'මෙය සුරතලා ස්ථිරවම මකා දමයි — නැවත ස්ථාපනය කළ නොහැක.',
        deleteConfirm: 'මකන්න',
        renameTitle: 'සුරතලා නැවත නම් කරන්න',
        renamePlaceholder: 'ඔබේ සුරතලාට නමක් දෙන්න',
        renameSave: 'සුරකින්න',
        noneAvailable: 'දැන් ක්‍රියාත්මක කිරීමට සුරතල් සතුන් නොමැත.',
        title: 'සුරතලා',
        turnOnFailed: 'සුරතලා සක්‍රීය කළ නොහැකි විය.',
        turnOffFailed: 'සුරතලා අක්‍රීය කළ නොහැකි විය.',
        noMatch: query => `"${query}" සමඟ ගැලපෙන සුරැකුම් සතුන් නැත.`,
        countCapped: (cap, total) => `${cap} / ${total} පෙන්වමින් — පටු කිරීමට ටයිප් කරන්න.`,
        count: n => `සුරතලුන් ${n}${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ඉවත් කරන්න`,
        delete: name => `${name} මකන්න`,
        deleteTitle: name => `${name} මකන්නද?`,
        rename: name => `${name} නැවත නම් කරන්න`,
        exportPet: name => `${name} නිර්යාත කරන්න`,
        adoptFailed: slug => `${slug} ලබා ගැනීමට නොහැකි විය`,
        uninstallFailed: slug => `${slug} ඉවත් කිරීමට නොහැකි විය`,
        renameFailed: slug => `${slug} නැවත නම් කිරීමට නොහැකි විය`,
        exportFailed: slug => `${slug} අපනයනය කිරීමට නොහැකි විය`
      },
      embedsTitle: 'පේළිගත එම්බෙඩ්',
      embedsDesc:
        'පොහොසත් පෙරදසුන් තෙවන පාර්ශවීය අඩවිවලින් (YouTube, X, …) පූරණය වේ. අසන්න මගින් ඔබ එක් එකකට අවසර දෙන තෙක් ආදේශකයක් පෙන්වයි; සැමවිටම ඒවා ස්වයංක්‍රීයව පූරණය කරයි; අක්‍රිය සරල සබැඳි තබා ගනී.',
      embedsAsk: 'අසන්න',
      embedsAlways: 'සැමවිටම',
      embedsOff: 'අක්‍රිය',
      product: 'නිෂ්පාදන',
      productDesc: 'සංක්ෂිප්ත සාරාංශ සමඟ මිනිසුන්ට හිතකර මෙවලම් ක්‍රියාකාරකම්.',
      technical: 'තාක්ෂණික',
      technicalDesc: 'අමු මෙවලම් තර්ක/ප්‍රතිඵල සහ පහළ මට්ටමේ විස්තර ඇතුළත් කරන්න.',
      themeTitle: 'තේමාව',
      themeDesc: 'ඩෙස්ක්ටොප් වර්ණ පුවරු පමණි. තෝරාගත් මාදිලිය ඉහළින් යෙදේ.',
      installTitle: 'VS Code වෙතින් ස්ථාපනය කරන්න',
      installDesc:
        'Marketplace දිගුවේ id එකක් (උදා: dracula-theme.theme-dracula) අලවන්න, එහි වර්ණ තේමාව ඩෙස්ක්ටොප් වර්ණ පුවරුවකට පරිවර්තනය කිරීමට.',
      installButton: 'ස්ථාපනය කරන්න',
      installing: 'ස්ථාපනය වෙමින්…',
      installError: 'එම තේමාව ස්ථාපනය කළ නොහැකි විය.',
      removeTheme: 'තේමාව ඉවත් කරන්න',
      importedBadge: 'ආයාත කළ',
      uiScaleDesc: (percent: number) =>
        `මුළු ඇප් එකෙහිම ඇති පෙළ සහ පාලක පරිමාණය කරයි. Cmd/Ctrl සමඟ +, - සහ 0 ද ක්‍රියා කරයි. වත්මන්: ${percent}%.`,
      embedsReset: (count: number) => `අවසර ලත් ${count} ${count === 1 ? 'service' : 'services'} යළි සකසන්න`,
      themeProfileNote: profile => `${profile} ප්‍රෝෆයිලය සඳහා සුරැකි — එක් එක් ප්‍රෝෆයිලය එහිම තේමාව තබා ගනී.`,
      installPlaceholder: 'ප්‍රකාශකයා.දිගුව',
      installed: name => `“${name}” ස්ථාපනය කරන ලදී.`,
      themeDescriptions: {
        cyberpunk: 'කළු පසුබිමේ නියන් කොළ — මැට්‍රික්ස් ටර්මිනලය',
        ember: 'උණුසුම් ක්‍රම්පතු සහ ලාඹු — ඉල්ලන වාතාවක්',
        midnight: 'ගැඹුරු නිල්-ජංජුරු පැහැය සමඟ සීතල උපලෙස්',
        mono: 'පිරිසිදු අසලු-අළු පැහැය — අවම සහ අවධානය කළ',
        openamer: 'වීදුරු අනිත්තර පැහැය සමඟ OpenAmer නිල් උපලෙස්',
        'openamer-2026': 'මධ්‍යම අළු අනුර්ණ, කළුපැත්ත ක්‍රියා, pill composer — 2026 ප්‍රමිතිය',
        slate: 'සීතල තල නිල් — අවධානය යොමු කරන ඩිවලෝපර් තේමාව',
        'openamer-2027': 'ස්තර කළ කඩදාසි කැන්වසය, ඔබ්සිඩියන් අඳුර, එක් නිල් සංඥාවක් — 2027 සම්මතය'
      },
      themeSearchPlaceholder: 'ඔබගේ තේමා හෝ VS Code Marketplace සොයන්න…',
      themeMarketplaceTag: 'VS Code Marketplace එකින්'
    },
    about: {
      heading: 'OpenAmer ඩෙස්ක්ටොප්',
      versionUnavailable: 'අනුවාදය නොමැත',
      updates: 'යාවත්කාලීන',
      checkNow: 'දැන් පරීක්ෂා කරන්න',
      checking: 'පරීක්ෂා කරමින්…',
      seeWhatsNew: 'අලුත් දේ බලන්න',
      updateNow: 'දැන් යාවත්කාලීන කරන්න',
      releaseNotes: 'නිකුතු සටහන්',
      onLatest: 'ඔබ නවතම අනුවාදයේ සිටී.',
      installing: 'යාවත්කාලීනයක් දැන් ස්ථාපනය වෙමින් පවතී.',
      cantUpdate: 'මෙම ගොඩනැගීමට යෙදුම තුළින්ම යාවත්කාලීන විය නොහැක.',
      cantReach: 'යාවත්කාලීන සේවාදායකයට සම්බන්ධ විය නොහැකි විය.',
      tapCheck: 'යාවත්කාලීන සොයා බැලීමට "දැන් පරීක්ෂා කරන්න" ඔබන්න.',
      justNowSuffix: '· දැන්ම',
      automaticUpdates: 'ස්වයංක්‍රීය යාවත්කාලීන',
      automaticUpdatesDesc: 'OpenAmer පසුබිමින් ස්වයංක්‍රීයව යාවත්කාලීන පරීක්ෂා කර, එකක් සූදානම් වූ විට ඔබට දන්වයි.',
      never: 'කිසිවිටෙකත් නැත',
      justNow: 'දැන්ම',
      version: value => `අනුවාදය ${value}`,
      updateReady: count => `නව යාවත්කාලීනයක් සූදානම් (වෙනස්කම් ${count}${count === 1 ? '' : 's'} ඇතුළත්ය).`,
      lastChecked: age => `අවසාන වරට පරීක්ෂා කළේ ${age}`,
      branchCommit: (branch, commit) => `බ්‍රාන්චය ${branch} · කොමිට් ${commit}`,
      minAgo: count => `මිනිත්තු ${count}කට පෙර`,
      hoursAgo: count => `පැය ${count}කට පෙර`,
      daysAgo: count => `දින ${count}කට පෙර`
    },
    credentials: {
      saving: 'සුරකිමින්',
      pasteKey: 'යතුර අලවන්න',
      optional: 'විකල්ප',
      enterValueFirst: 'පළමුව අගයක් ඇතුළත් කරන්න.',
      couldNotSave: 'අක්තපත්‍රය සුරැකිය නොහැකි විය.',
      remove: 'ඉවත් කරන්න',
      getKey: 'යතුරක් ලබාගන්න',
      pasteLabelKey: label => `${label} යතුර පේස්ට් කරන්න`
    },
    envActions: {
      credentialActions: 'අක්තපත්‍ර ක්‍රියා',
      manageInKeys: 'API Keys හි කළමනාකරණය කරන්න',
      docs: 'ලේඛන',
      hideValue: 'අගය සඟවන්න',
      revealValue: 'අගය පෙන්වන්න',
      replace: 'ප්‍රතිස්ථාපනය කරන්න',
      set: 'සකසන්න',
      clear: 'හිස් කරන්න',
      actionsFor: label => `${label} සඳහා ක්‍රියාකාරකම්`
    },
    gateway: {
      loading: 'ගේට්වේ සැකසුම් පූරණය වෙමින්...',
      unavailableTitle: 'ගේට්වේ සැකසුම් නොමැත',
      unavailableDesc: 'ඩෙස්ක්ටොප් IPC පාලම මගින් ගේට්වේ සැකසුම් හෙළි නොකරයි.',
      title: 'ගේට්වේ සම්බන්ධතාව',
      envOverride: 'env අභිබවා යාම',
      intro:
        'OpenAmer Desktop පෙරනිමියෙන් තමන්ගේම දේශීය ගේට්වේ එකක් ආරම්භ කරයි. වෙනත් යන්ත්‍රයක හෝ විශ්වාසදායක ප්‍රොක්සියක් පිටුපස දැනටමත් ක්‍රියාත්මක වන OpenAmer බැක්එන්ඩ් එකක් මෙම යෙදුමෙන් පාලනය කිරීමට අවශ්‍ය විට දුරස්ථ ගේට්වේ එකක් භාවිත කරන්න. එයට තමන්ගේම දුරස්ථ සත්කාරකයක් ලබා දීමට පහත පැතිකඩක් තෝරන්න.',
      appliesTo: 'අදාළ වන්නේ',
      allProfiles: 'සියලු පැතිකඩ',
      defaultConnection: 'තමන්ගේම අභිබවා යාමක් නොමැති සෑම පැතිකඩකටම පෙරනිමි සම්බන්ධතාව.',
      envOverrideTitle: 'පරිසර විචල්‍ය මෙම ඩෙස්ක්ටොප් සැසිය පාලනය කරමින් පවතී.',
      envOverrideDesc:
        'පහත සුරකින ලද සැකසුම භාවිත කිරීමට OPENAMER_DESKTOP_REMOTE_URL සහ OPENAMER_DESKTOP_REMOTE_TOKEN ඉවත් කරන්න.',
      signOut: 'ඉවත් වීම',
      authTitle: 'සත්‍යාපනය',
      authSignedInPassword:
        'මෙම ගේට්වේ පරිශීලක නාමයක් සහ මුරපදයක් භාවිතා කරයි. ඔබ පිවිසී ඇත; සැසිය ස්වයංක්‍රීයව නැවුම් වේ.',
      authSignedInOauth: 'මෙම ගේට්වේ OAuth භාවිතා කරයි. ඔබ පිවිසී ඇත; සැසිය ස්වයංක්‍රීයව නැවුම් වේ.',
      authNeedsPassword:
        'මෙම ගේට්වේ පරිශීලක නාමයක් සහ මුරපදයක් භාවිතා කරයි. මෙම ඩෙස්ක්ටොප් යෙදුම බලගැන්වීමට පිවිසෙන්න.',
      tokenTitle: 'සැසි ටෝකනය',
      tokenDesc:
        'REST සහ WebSocket ප්‍රවේශය සඳහා භාවිතා කරන dashboard සැසි ටෝකනය. සුරකින ලද ටෝකනය තබා ගැනීමට හිස්ව තබන්න.',
      savedToken: 'සුරකින ලදි',
      pasteSessionToken: 'සැසි ටෝකනය අලවන්න',
      testRemote: 'දුරස්ථය පරීක්ෂා කරන්න',
      saveForRestart: 'ඊළඟ නැවත ආරම්භය සඳහා සුරකින්න',
      saveAndReconnect: 'සුරකින්න සහ නැවත සම්බන්ධ වන්න',
      diagnostics: 'රෝග විනිශ්චය',
      diagnosticsDesc:
        'ඔබේ ගොනු කළමනාකරු තුළ `desktop.log` හෙළිදරව් කරන්න — ගේට්වේ ආරම්භ කිරීමට අපොහොසත් වන විට ප්‍රයෝජනවත්.',
      openLogs: 'ලොග් විවෘත කරන්න',
      incompleteTitle: 'දුරස්ථ ගේට්වේ අසම්පූර්ණයි',
      incompleteSignIn: 'දුරස්ථ වෙත මාරු වීමට පෙර දුරස්ථ URL එකක් ඇතුළත් කර පිවිසෙන්න.',
      incompleteToken: 'දුරස්ථ වෙත මාරු වීමට පෙර දුරස්ථ URL එකක් සහ සැසි ටෝකනයක් ඇතුළත් කරන්න.',
      incompleteSignInTest: 'පරීක්ෂා කිරීමට පෙර දුරස්ථ URL එකක් ඇතුළත් කර පිවිසෙන්න.',
      incompleteTokenTest: 'පරීක්ෂා කිරීමට පෙර දුරස්ථ URL එකක් සහ සැසි ටෝකනයක් ඇතුළත් කරන්න.',
      sshErrNotInstalled:
        'OpenAmer දුරස්ථ සත්කාරකයේ ස්ථාපනය කර නැත. එහි එය ස්ථාපනය කරන්න (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) හෝ OpenAmer මාර්ගය සකසන්න.',
      sshErrPlatform:
        'සහාය නොදක්වන දුරස්ථ වේදිකාවකි. OpenAmer Desktop SSH මාදිලිය Linux, macOS සහ Windows දුරස්ථ සත්කාරක සඳහා සහාය දක්වයි.',
      sshErrTimeout: 'SSH සම්බන්ධතාවය කාලය ඉක්මවා ගියේය. සත්කාරකයට ළඟා විය නොහැකි හෝ නිදාගෙන සිටිය හැක.',
      sshErrUpdateRequired: 'Desktop SSH සමඟ සම්බන්ධ වීමට පෙර දුරස්ථ සත්කාරකයේ OpenAmer යාවත්කාලීන කරන්න.',
      sshErrUnknown: 'SSH සම්බන්ධතාවය අසාර්ථක විය.',
      cloudOrgSelect: 'තෝරන්න',
      cloudOrgChange: 'සංවිධානය වෙනස් කරන්න',
      cloudLoadingAgents: 'ඔබේ ඒජන්ට් පූරණය වෙමින්…',
      cloudNoAgents: {
        before: 'මෙම ගිණුමේ ඒජන්ට් කිසිවක් හමු නොවීය. එකක් සාදන්න',
        linkText: 'OpenAmer ද්වාරය',
        after: ', පසුව නැවුම් කරන්න.'
      },
      cloudRefresh: 'නැවුම් කරන්න',
      cloudConnect: 'සම්බන්ධ කරන්න',
      cloudConnecting: 'සම්බන්ධ වෙමින්…',
      cloudDiscoverFailed: 'ඔබේ OpenAmer Cloud ඒජන්ට් පූරණය කළ නොහැකි විය',
      cloudConnectFailed: 'එම ඒජන්ට් වෙත සම්බන්ධ විය නොහැකි විය',
      cloudSignInFailed: 'OpenAmer Cloud පිවිසීම අසාර්ථක විය',
      cloudSignedOutTitle: 'OpenAmer Cloud වෙතින් පිටවී ඇත',
      cloudSignedOutMessage: 'OpenAmer Cloud සැසිය ඉවත් කරන ලදී.',
      cloudConnectedTitle: 'සම්බන්ධ වී ඇත',
      cloudConnectedPill: 'සම්බන්ධ වී ඇත',
      cloudAgentProvisioning: 'සැපයුම් සකසමින්…',
      remoteUrlTitle: 'දුරස්ථ URL',
      remoteUrlDesc: 'දුරස්ථ ඩෑෂ්බෝඩ් බැකෙන්ඩ් සඳහා මූලික URL. මාර්ග උපසර්ග සහාය දක්වයි, උදාහරණයක් ලෙස /openamer.',
      probing: 'මෙම ගේට්වේ සත්‍යාපනය කරන ආකාරය පරීක්ෂා කරමින්…',
      sshHostTitle: 'හොස්ට්',
      sshHostDesc: 'user@host, හෝ ~/.ssh/config හි Host alias එකක්.',
      sshHostPick: 'හොස්ට් එකක් තෝරන්න…',
      sshHostPickTitle: 'හොස්ට්',
      sshHostPickDesc: '~/.ssh/config හි Host alias එකක්, නැතහොත් එකක් ටයිප් කිරීමට Custom.',
      sshHostCustom: 'Custom (අතින් ඇතුළත් කරන්න)…',
      sshUserTitle: 'පරිශීලක',
      sshUserDesc: 'හිස් නම් = ~/.ssh/config හෝ ඔබේ වත්මන් පරිශීලකයා.',
      sshUserPlaceholder: '~/.ssh/config වෙතින්',
      sshPortTitle: 'පෝට්',
      sshPortDesc: 'හිස් නම් = 22 හෝ ~/.ssh/config පෝට් එක.',
      sshKeyTitle: 'අනන්‍යතා ගොනුව',
      sshKeyDesc: 'පුද්ගලික යතුරු මාර්ගය. හිස් නම් = ssh-agent හෝ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer මාර්ගය (විකල්ප)',
      sshOpenAmerPathDesc: 'දුරස්ථ openamer binary සඳහා සම්පූර්ණ මාර්ගය. හිස් නම් = ස්වයංක්‍රීයව හඳුනාගන්න.',
      sshOpenAmerPathPlaceholder: 'ස්වයංක්‍රීයව හඳුනාගන්න',
      sshTestConnection: 'SSH පරීක්ෂා කරන්න',
      sshConnect: 'සම්බන්ධ වන්න',
      sshButtonsHint: 'සුරකින්න ඊළඟ දියත් කිරීමේදී අදාළ වේ. සම්බන්ධ වන්න දැන් නැවත සම්බන්ධ වේ.',
      sshIncompleteHost: 'සම්බන්ධ වීමට පෙර SSH හොස්ට් එකක් ඇතුළත් කරන්න.',
      modeTitle: 'සම්බන්ධතා මාදිලිය',
      localTitle: 'දේශීය ද්වාරය',
      localDesc: 'localhost හි පෞද්ගලික OpenAmer පසුතලයක් අරඹන්න. මෙය පෙරනිමිය වන අතර නොබැඳිව ක්‍රියා කරයි.',
      inheritTitle: 'පෙරනිමි ද්වාරය භාවිත කරන්න',
      inheritDesc: 'මෙම පැතිකඩේ අධික්‍රමණය ඉවත් කර පෙරනිමි සම්බන්ධතාව භාවිත කරන්න.',
      remoteTitle: 'දුරස්ථ ද්වාරය',
      remoteDesc: 'මෙම ඩෙස්ක්ටොප් ෂෙලය දුරස්ථ OpenAmer පසුතලයකට සම්බන්ධ කරන්න.',
      remoteAuthHint:
        'සත්කාරක ද්වාර OAuth හෝ පරිශීලක නාමයක් සහ මුරපදයක් භාවිත කරයි; ස්වයං-සත්කාරක ඒවා සැසි ටෝකනයක් භාවිත කළ හැක.',
      cloudDesc: 'OpenAmer Cloud වෙත එක් වරක් පිවිස ඔබේ ගිණුමේ ඇති නියෝජිතයන්ගෙන් තෝරන්න — අලවා ගැනීමට URL එකක් නැත.',
      cloudSignIn: 'OpenAmer Cloud වෙත පිවිසෙන්න',
      cloudSignedIn: 'OpenAmer Cloud වෙත පිවිසී ඇත',
      cloudNeedsSignIn: 'ඔබේ ගිණුමේ ඇති නියෝජිතයන් සොයා ගැනීමට OpenAmer Cloud වෙත පිවිසෙන්න.',
      cloudSignedInDesc: 'ඔබ පිවිසී ඇත. පහතින් නියෝජිතයෙක් තෝරන්න; සැසිය ස්වයංක්‍රීයව නැවුම් වේ.',
      cloudAgentsTitle: 'ඔබේ නියෝජිතයන්',
      cloudOrgPickerTitle: 'සංවිධානයක් තෝරන්න',
      probeError: 'මෙම ගේට්වේ වෙත තවම ළඟා විය නොහැක. URL එක පරීක්ෂා කරන්න — ප්‍රතිචාර දුන් පසු සත්‍යාපන ක්‍රමය දිස්වේ.',
      signedIn: 'පුරනය වී ඇත',
      signIn: 'පුරනය වන්න',
      enterUrlFirst: 'පළමුව දුරස්ථ URL එකක් ඇතුළත් කරන්න.',
      restartingTitle: 'ගේට්වේ සම්බන්ධතාවය නැවත ආරම්භ වෙමින්',
      savedTitle: 'ගේට්වේ සැකසුම් සුරකින ලදි',
      restartingMessage: 'OpenAmer Desktop සුරකින ලද සැකසුම් භාවිතයෙන් නැවත සම්බන්ධ වේ — shell විවෘතව පවතී.',
      savedMessage: 'ඊළඟ නැවත ආරම්භය සඳහා සුරකින ලදි.',
      reachableTitle: 'දුරස්ථ ගේට්වේ වෙත ළඟා විය හැක',
      signedOutTitle: 'පුරනයෙන් පිටවී ඇත',
      signedOutMessage: 'දුරස්ථ ගේට්වේ සැසිය ඉවත් කරන ලදි.',
      failedLoad: 'ගේට්වේ සැකසුම් පූරණය කිරීම අසාර්ථක විය',
      signInFailed: 'පුරනය වීම අසාර්ථක විය',
      signOutFailed: 'පිටවීම අසාර්ථක විය',
      testFailed: 'දුරස්ථ ගේට්වේ පරීක්ෂණය අසාර්ථක විය',
      applyFailed: 'ගේට්වේ සැකසුම් යෙදිය නොහැකි විය',
      saveFailed: 'ගේට්වේ සැකසුම් සුරකින්න නොහැකි විය',
      sshTitle: 'SSH හරහා සම්බන්ධ වන්න',
      sshDesc:
        'OpenAmer දුරස්ථයේ SSH හරහා ආරම්භ කර මෙම යෙදුමට tunnel කරනු ලැබේ — ඔබම ආරම්භ කිරීමට හෝ නිරාවරණය කිරීමට කිසිවක් නැත. සත්කාරකයට වැඩ කරන යතුරු මත පදනම් වූ SSH ප්‍රවේශය අවශ්‍යයි.',
      sshTrustHint:
        'පළමුව ඉදිරිපත් වන සත්කාරක යතුර විශ්වාස කර pin කරනු ලැබේ; පසුව සිදුවන වෙනස්කම් fail closed ලෙස අසාර්ථක වේ.',
      sshErrUnreachable: 'SSH හරහා එම host වෙත ළඟා විය නොහැකි විය. host, port සහ ඔබේ ජාලය පරීක්ෂා කරන්න.',
      sshErrAuth:
        'SSH සත්‍යාපනය අසාර්ථක විය. ඔබේ key එක ssh-agent (ssh-add) වෙත පූරණය කරන්න හෝ ~/.ssh/config හි IdentityFile එකක් සකසන්න — OpenAmer ssh එක අන්තර්ක්‍රියා රහිතව ධාවනය කරයි.',
      sshErrHostKey:
        'ඔබ අවසන් වරට සම්බන්ධ වූ දා සිට host key වෙනස් වී ඇත. මෙය අපේක්ෂිත බව තහවුරු කර, ssh-keygen -R <host> ධාවනය කර නැවත සම්බන්ධ වන්න.',
      cloudTitle: 'OpenAmer ක්ලවුඩ්',
      cloudSignInTitle: 'OpenAmer ක්ලවුඩ්',
      profileConnection: profile =>
        `සම්බන්ධතාවය භාවිතා වන්නේ “${profile}” සක්‍රිය ප්‍රෝෆයිලය වන විට පමණි. එහි ඕවර්රයිඩ් එක ඉවත් කිරීමට Use default gateway තෝරන්න.`,
      cloudOrgRole: role => `භූමිකාව: ${role}`,
      cloudConnectedTo: name => `${name} වෙත සම්බන්ධ විය.`,
      cloudStatusLabel: status => `තත්ත්වය: ${status}`,
      signInWith: provider => `${provider} හරහා ඇතුළු වන්න`,
      authNeedsOauth: provider =>
        `මෙම ගේට්වේ එක OAuth භාවිතා කරයි. මෙම ඩෙස්ක්ටොප් ඇප් එක බලය පැවරීමට ${provider} හරහා ඇතුළු වන්න.`,
      existingToken: value => `පවතින ටෝකනය ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl} වෙත සම්බන්ධ විය${version ? ` · OpenAmer ${version}` : ''}`,
      sshReachable: (host, platform) => `ළඟා විය හැක: ${host} (${platform}) — OpenAmer හමු විය`
    },
    config: {
      none: 'කිසිවක් නැත',
      noneParen: '(කිසිවක් නැත)',
      builtinOnly: 'අන්තර්ගත පමණි',
      notSet: 'සකසා නැත',
      commaSeparated: 'කොමාවෙන් වෙන් කළ අගයන්',
      loading: 'OpenAmer වින්‍යාසය පූරණය වෙමින්...',
      emptyTitle: 'වින්‍යාස කිරීමට කිසිවක් නැත',
      emptyDesc: 'මෙම කොටසේ සකසිය හැකි සැකසුම් නොමැත.',
      failedLoad: 'සැකසුම් පූරණය කිරීම අසාර්ථක විය',
      autosaveFailed: 'ස්වයං සුරැකීම අසාර්ථක විය',
      imported: 'වින්‍යාසය ආයාත කරන ලදි',
      invalidJson: 'වලංගු නොවන වින්‍යාස JSON',
      keepAwakeTitle: 'පරිගණකය අවදියෙන් තබා ගන්න',
      keepAwakeDesc:
        'දිගු හෝ රාත්‍රී ධාවන ක්‍රියාත්මක වීමට මෙම යන්ත්‍රය නිදාගැනීමෙන් වළක්වන්න. තිරය තවමත් අඳුරු විය හැක.'
    },
    mcp: {
      catalogEmpty: 'කැටලොග් සටහන් නොමැත.',
      catalogInstalled: 'ස්ථාපිතයි',
      catalogEnabled: 'සක්‍රීයයි',
      catalogNeedsInstall: 'ගොඩනැගීම අවශ්‍යයි',
      catalogInstall: 'ස්ථාපනය කරන්න',
      catalogInstalling: 'ස්ථාපනය වෙමින්...',
      catalogEnvRequired: 'ස්ථාපනයට පෙර අවශ්‍ය අගයන් පුරවන්න.',
      statusConnecting: 'සම්බන්ධ වෙමින්…',
      statusNeedsAuth: 'සත්‍යාපනය අවශ්‍යයි',
      statusError: 'දෝෂය',
      statusOff: 'අක්‍රීයයි',
      allServers: 'සියලු සේවාදායක',
      authenticatedTitle: 'සත්‍යාපිතයි',
      waitingForBrowser: 'බ්‍රව්සරය සඳහා රැඳී සිටී…',
      authenticate: 'සත්‍යාපනය කරන්න',
      unsavedConnect: 'සුරකා නැත — සම්බන්ධ වීමට `mcp.json` සුරකින්න.',
      noOutput: 'තවම ප්‍රතිදානයක් නැත.',
      loading: 'MCP සත්කාරක පූරණය වෙමින්...',
      failedLoad: 'MCP වින්‍යාසය පූරණය කිරීම අසාර්ථක විය',
      nameRequiredTitle: 'නම අවශ්‍යයි',
      nameRequiredMessage: 'මෙම MCP සත්කාරකයට වින්‍යාස යතුරක් දෙන්න.',
      objectRequired: 'සත්කාරක වින්‍යාසය JSON වස්තුවක් විය යුතුය',
      invalidJson: 'වලංගු නොවන MCP JSON',
      saveFailed: 'සුරැකීම අසාර්ථක විය',
      removeFailed: 'ඉවත් කිරීම අසාර්ථක විය',
      gatewayUnavailableTitle: 'ගේට්වේ ලබා ගත නොහැක',
      gatewayUnavailableMessage: 'MCP නැවත පූරණය කිරීමට පෙර ගේට්වේ නැවත සම්බන්ධ කරන්න.',
      reloadedTitle: 'MCP මෙවලම් නැවත පූරණය කරන ලදි',
      reloadedMessage: 'නව මෙවලම් ස්කීමා නව සංවාද වාර සඳහා අදාළ වේ.',
      tabCatalog: 'නාමාවලිය',
      catalogLoading: 'MCP නාමාවලිය පූරණය වෙමින්...',
      catalogLoadFailed: 'MCP නාමාවලිය පූරණය කිරීමට අසාර්ථක විය',
      reloadFailed: 'MCP නැවත පූරණය කිරීම අසාර්ථක විය',
      savedTitle: 'MCP server සුරකින ලදී',
      newServer: 'නව server',
      reload: 'MCP නැවත පූරණය',
      reloading: 'නැවත පූරණය වෙමින්...',
      emptyTitle: 'MCP servers නැත',
      emptyDesc: 'MCP මෙවලම් හෙළිදරව් කිරීමට stdio හෝ HTTP server එකක් එක් කරන්න.',
      disabled: 'අක්‍රීයයි',
      editServer: 'server සංස්කරණය',
      name: 'නම',
      remove: 'ඉවත් කරන්න',
      saveServer: 'server සුරකින්න',
      test: 'සම්බන්ධතාවය පරීක්ෂා කරන්න',
      testing: 'පරීක්ෂා කරමින්...',
      testFailed: 'සම්බන්ධතාවය අසාර්ථක විය',
      tabServers: 'සේවාදායකයන්',
      serverJson: 'සේවාදායක JSON',
      savedMessage: name => `MCP නැවත පූරණය කළ පසු ${name} අදාළ වේ.`,
      testOk: count => `සම්බන්ධයි — ${count} මෙවලම්${count === 1 ? '' : 's'} තිබේ`,
      enableServer: name => `${name} සක්‍රිය කරන්න`,
      disableServer: name => `${name} අක්‍රිය කරන්න`,
      serverEnabled: name => `${name} සක්‍රියයි — නව සැසි සඳහා අදාළ වේ.`,
      serverDisabled: name => `${name} අක්‍රියයි — නව සැසි සඳහා අදාළ වේ.`,
      toggleFailed: name => `${name} ටොගල් කිරීමට අසමත් විය`,
      catalogInstallStarted: name => `${name} ස්ථාපනය වෙමින් පවතී... අවසන් වූ පසු නව සැසි සඳහා අදාළ වේ.`,
      catalogInstallFailed: name => `${name} ස්ථාපනය කිරීමට අසමත් විය`,
      catalogEnvPrompt: name => `${name} සඳහා පිවිසුම් තොරතුරු අවශ්‍යයි`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} සබලයි`,
      authenticatedMessage: (server, count) => `${server}: මෙවලම් ${count}`,
      enableTool: tool => `${tool} සක්‍රිය කරන්න`,
      disableTool: tool => `${tool} අක්‍රිය කරන්න`
    },
    model: {
      loading: 'ආකෘති වින්‍යාසය පූරණය වෙමින්...',
      appliesDesc: 'නව සැසි සඳහා අදාළ වේ. සක්‍රීය කතාබහ ඉක්මනින් මාරු කිරීමට සංයුකාරකයේ ආකෘති තේරීම භාවිත කරන්න.',
      provider: 'සැපයුම්කරු',
      tasks: {
        compression: {
          label: 'සම්පීඩනය',
          hint: 'සන්දර්භ සංකෝචනය'
        },
        skills_hub: {
          label: 'නිපුණතා කේන්ද්‍රය',
          hint: 'නිපුණතා සෙවීම'
        },
        approval: {
          label: 'අනුමැතිය',
          hint: 'බුද්ධිමත් ස්වයං අනුමැතිය'
        },
        mcp: {
          hint: 'MCP මෙවලම් මාර්ගගත කිරීම',
          label: 'MCP'
        },
        title_generation: {
          label: 'ශීර්ෂක ජනනය',
          hint: 'සැසි ශීර්ෂක'
        },
        curator: {
          label: 'සංග්‍රාහක',
          hint: 'නිපුණතා භාවිත සමාලෝචනය'
        },
        vision: {
          label: 'දෘශ්‍ය',
          hint: 'රූප විශ්ලේෂණය'
        },
        web_extract: {
          label: 'වෙබ් උපුටා ගැනීම',
          hint: 'පිටු සාරාංශය'
        }
      },
      model: 'ආකෘතිය',
      applying: 'යොදමින්...',
      defaultsLabel: 'පෙරනිමි',
      reasoning: 'තර්කනය',
      reasoningOff: 'අක්‍රිය',
      defaultsFailed: 'ආකෘති පෙරනිමි සුරැකීමට අසාර්ථක විය',
      auxiliaryTitle: 'සහායක ආකෘති',
      resetAllToMain: 'සියල්ල ප්‍රධාන ආකෘතියට නැවත සකසන්න',
      auxiliaryDesc:
        'සහායක කාර්යයන් පෙරනිමියෙන් ප්‍රධාන ආකෘතියේ ධාවනය වේ. ඕනෑම කාර්යයක් සඳහා වෙන් කළ ආකෘතියක් පවරා එය අභිබවා යන්න.',
      setToMain: 'ප්‍රධාන ආකෘතියට සකසන්න',
      change: 'වෙනස් කරන්න',
      autoUseMain: 'ස්වයං Â· ප්‍රධාන ආකෘතිය භාවිත කරන්න',
      providerDefault: '(සපයන්නාගේ පෙරනිමිය)',
      fallbackAdd: 'ආපසු ආකෘතියක් එක් කරන්න',
      fallbackEmpty: 'ආපසු ආකෘති නැත â€” එය අසාර්ථක නොවන්නේ නම් පෙරනිමි ආකෘතිය භාවිත වේ.',
      notInCatalog: 'මෙම සපයන්නාගේ ආකෘති ලැයිස්තුවේ නොමැත â€” ඇමතුම් උපස්ථයකට ආපසු යා හැක.',
      moaDesc:
        'Mixture of Agents ප්‍රවර්දායක යටතේ මොඩල ලෙස පෙන්වන නම් කළ ප්‍රසිද්ධ සකස් කරන්න. එකතුකරණය යනු ක්‍රියා කරන මොඩල බව ඇත — එය tool loop එකේ සෑම පියවරක්ම ධාවනය කරයි, ධාවන පියලිම ගොනු ප්‍රමාණයක් එහි ප්‍රවර්දායකයට බිල් කරනු ලැබේ.',
      staleAux: (count, names, provider) =>
        `${count} සහාය කාර්යය${count === 1 ? '' : 's'} (${names}) තවමත් ඔබගේ ප්‍රධාන මොඩලය මත නොව, ${provider} මත ධාවනය වේ.`,
      otherProviders: 'වෙනත් ප්‍රවර්දායක',
      setDefault: 'පෙරනිමාය ලකුණු කරන්න',
      addPreset: 'ප්‍රසිද්ධය එකතු කරන්න',
      addReference: 'යොමු මොඩලය එකතු කරන්න',
      aggregator: 'එකතුකරණය'
    },
    keys: {
      loading: 'API යතුරු සහ අක්තපත්‍ර පූරණය වෙමින්...',
      failedLoad: 'API යතුරු පූරණය කිරීම අසාර්ථක විය',
      empty: 'මෙම කාණ්ඩයේ තවම කිසිවක් වින්‍යාස කර නැත.'
    },
    providers: {
      connectAccount: 'ගිණුමක් සම්බන්ධ කරන්න',
      haveApiKey: 'ඒ වෙනුවට API යතුරක් තිබේද?',
      intro:
        'දායකත්වයකින් පිවිසෙන්න — පිටපත් කිරීමට API යතුරක් අවශ්‍ය නැත. OpenAmer ඔබ වෙනුවෙන් බ්‍රවුසර පිවිසුම මෙහි යෙදුම තුළම ධාවනය කරයි.',
      connected: 'සම්බන්ධයි',
      collapse: 'හකුළන්න',
      connectAnother: 'තවත් සැපයුම්කරුවෙකු සම්බන්ධ කරන්න',
      otherProviders: 'වෙනත් සැපයුම්කරුවන්',
      disconnect: 'විසන්ධි කරන්න',
      disconnectInTerminal: 'විසන්ධි කරන්න (ටර්මිනලයේ ඉවත් කිරීමේ විධානය ධාවනය කරයි)',
      removedTitle: 'ගිණුම ඉවත් කරන ලදි',
      noProviderKeys: 'සපයන්නන්ගේ API යතුරු නොමැත.',
      searchKeys: 'සපයන්නන් සොයන්න…',
      noKeysMatch: 'ඔබේ සෙවුමට ගැළපෙන සපයන්නන් නොමැත.',
      localEndpoint: {
        title: 'දේශීය / අභිරුචි අන්ත ලක්ෂ්‍යය',
        description: 'OpenAmer ඕනෑම OpenAI-ගැළපෙන අන්ත ලක්ෂ්‍යයකට යොමු කරන්න (Zyphra, vLLM, llama.cpp, Ollama, ආදිය).'
      },
      loading: 'සපයන්නන් පූරණය වෙමින්...',
      removeConfirm: provider => `${provider} ඉවත් කරන්නද?`,
      removeExternalGeneric: provider => `${provider} එහිම CLI මඟින් කළමනාකරණය කෙරේ — එතැනින් එය ඉවත් කරන්න.`,
      removeKeyManaged: provider => `${provider} API යතුරක් මඟින් වින්‍යාස කර ඇත. එය API යතුරු වෙතින් ඉවත් කරන්න.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} විසන්ධි කරන්නද? මෙහිදී විස්තර මකනලීම සඳහා ටර්මිනලයේ "${command}" ක්‍රියාත්මක වේ.`,
      removeTerminalRunning: provider => `ටර්මිනලයේ ${provider} විසන්ධි කිරීම ක්‍රියාත්මක වේ…`,
      removedMessage: provider => `${provider} ඉවත් කරන ලදී.`,
      failedRemove: provider => `${provider} ඉවත් කිරීමට නොහැකි විය`
    },
    toolsets: {
      webCapabilityUnset: 'සකසා නැත',
      webUseForSearch: 'සෙවීම සඳහා භාවිතා කරන්න',
      webUseForExtract: 'උපුටා ගැනීම සඳහා භාවිතා කරන්න',
      webUsedForSearch: 'සෙවුම් බැකෙන්ඩ්',
      webUsedForExtract: 'උපුටා ගැනීම් බැකෙන්ඩ්',
      loadingModels: 'මාදිලි නාමාවලිය පූරණය වෙමින්...',
      modelSectionTitle: 'මාදිලිය',
      modelInUse: 'භාවිතයේ',
      modelDefault: 'පෙරනිමි',
      modelInactiveHint: 'එහි මාදිලිය වෙනස් කිරීමට පළමුව මෙම බැකෙන්ඩ් තෝරන්න.',
      modelSelectedTitle: 'මාදිලිය තෝරන ලදි',
      terminalBackend: {
        sectionTitle: 'ක්‍රියාත්මක කිරීමේ බැකෙන්ඩ්',
        loading: 'ක්‍රියාත්මක කිරීමේ බැකෙන්ඩ් පරීක්ෂා කරමින්…',
        failedLoad: 'ටර්මිනල් බැකෙන්ඩ් පූරණය කළ නොහැකි විය',
        ready: 'සූදානම්',
        needsSetup: 'සැකසුම අවශ්‍යයි',
        unavailable: 'ලබාගත නොහැක',
        inUse: 'භාවිතයේ',
        selectedTitle: 'බැකෙන්ඩ් තෝරන ලදි',
        needsSetupHint: 'දැන් ඔබට මෙම බැකෙන්ඩ් තෝරාගත හැක — සැකසුම සම්පූර්ණ වන තෙක් විධාන අසාර්ථක වනු ඇත.',
        selectedMessage: backend => `දැන් අග්‍ර විධාන ${backend} හරහා ධාවනය වේ. නව සැසි සඳහා අදාළ වේ.`,
        failedSelect: backend => `${backend} තේරීමට නොහැකි විය`
      },
      loadingConfig: 'වින්‍යාසය පූරණය වෙමින්',
      savedTitle: 'අක්තපත්‍රය සුරකින ලදි',
      removedTitle: 'අක්තපත්‍රය ඉවත් කරන ලදි',
      set: 'සකසා ඇත',
      notSet: 'සකසා නැත',
      selectedTitle: 'සැපයුම්කරු තෝරන ලදි',
      failedLoad: 'මෙවලම් වින්‍යාසය පූරණය කිරීමට අසාර්ථක විය',
      postSetupInstalled: 'ස්ථාපිතයි',
      postSetupRunning: 'ස්ථාපනය වෙමින්…',
      postSetupStarting: 'ආරම්භ වෙමින්…',
      postSetupCompleteTitle: 'සැකසුම සම්පූර්ණයි',
      postSetupErrorTitle: 'සැකසුම දෝෂ සහිතව අවසන් විය',
      noProviderOptions:
        'මෙම මෙවලම් කට්ටලයට සැපයුම්කරු විකල්ප නොමැත — එය සක්‍රීය කරන්න, එවිට එය ඔබේ වත්මන් සැකසුම සමඟ ක්‍රියා කරයි.',
      noProviders: 'මෙම මෙවලම් කට්ටලය සඳහා දැන් සැපයුම්කරුවන් නොමැත.',
      ready: 'සූදානම්',
      needsSignIn: 'පිවිසුම අවශ්‍යයි',
      needsSetup: 'සැකසුම අවශ්‍යයි',
      openamerIncluded: 'OpenAmer දායකත්වයක් සමඟ ඇතුළත් — සක්‍රීය කිරීමට OpenAmer Portal වෙත පිවිසෙන්න.',
      openamerAuthNeededTitle: 'OpenAmer Portal වෙත පිවිසෙන්න',
      openamerAuthSignIn: 'පිවිසෙන්න',
      openamerAuthDoneTitle: 'OpenAmer Portal සම්බන්ධ විය',
      openamerAuthDoneMessage: 'ඔබේ දායකත්ව පසුබිම් දැන් සක්‍රීයයි.',
      openamerAuthFailed: 'OpenAmer Portal පිවිසුම සම්පූර්ණ නොවීය',
      noApiKeyRequired: 'API යතුරක් අවශ්‍ය නොවේ.',
      postSetupInstalledHint: 'ස්ථාපිතයි. යමක් කැඩී ඇත්නම් පමණක් සැකසුම නැවත ධාවනය කරන්න.',
      postSetupRun: 'සැකසුම ධාවනය කරන්න',
      postSetupRerun: 'සැකසුම නැවත ධාවනය කරන්න',
      savedMessage: key => `${key} යාවත්කාලීන කෙරිණි.`,
      removedMessage: key => `${key} ඉවත් කෙරිණි.`,
      failedSave: key => `${key} සුරැකීමට අසමත් විය`,
      failedRemove: key => `${key} ඉවත් කිරීමට අසමත් විය`,
      failedReveal: key => `${key} අනාවරණය කිරීමට අසමත් විය`,
      removeConfirm: key => `.env වෙතින් ${key} ඉවත් කරන්නද?`,
      selectedMessage: provider => `${provider} දැන් සක්‍රියයි.`,
      failedSelect: provider => `${provider} තෝරා ගැනීමට අසමත් විය`,
      openamerAuthNeededMessage: provider =>
        `${provider} සුරැකිණි. එහෙත් ඔබ OpenAmer ද්වාරයට පුරන තුරු එය සක්‍රිය නොවේ.`,
      postSetupHint: step =>
        `මෙම බැකෙන්ඩ් එකට එක් වරක් ස්ථාපනය කිරීමක් අවශ්‍ය වේ (${step}). මෙම මැෂින් එකෙහි ක්‍රියාත්මක වේ — මිනිත්තු කිහිපයක් ගත විය හැක.`,
      postSetupCompleteMessage: step => `${step} ස්ථාපනය කර ඇත.`,
      postSetupErrorMessage: step => `${step} ලොග් එක පරීක්ෂා කරන්න.`,
      postSetupFailed: step => `${step} සැකසුම ක්‍රියාත්මක කිරීමට අසමත් විය`,
      webSearchActive: backend => `සොයන්න: ${backend}`,
      webExtractActive: backend => `නිස්සාරණය: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `දැන් ${provider} වෙබ් ${capability} හසුරුවයි.`,
      failedSelectCapability: provider => `${provider} සැකසීමට අසමත් විය`,
      modelCount: count => `${count} ආකෘතිය${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} නව සැසි සඳහා අදාළ වේ.`,
      failedSelectModel: model => `${model} තේරීමට අසමත් විය`
    },
    sessions: {
      autoArchiveFailed: 'ස්වයංක්‍රීය ලේඛනාගාරය යාවත්කාලීන කළ නොහැක',
      defaultDirTitle: 'පෙරනිමි ව්‍යාපෘති ෆෝල්ඩරය',
      defaultDirDesc:
        'ඔබ වෙනත් එකක් තෝරා නොගන්නේ නම් නව සැසි මෙම ෆෝල්ඩරයේ ආරම්භ වේ. ඔබේ ගෘහ ෆෝල්ඩරය භාවිතා කිරීමට එය සකසා නොමැතිව තබන්න.',
      change: 'වෙනස් කරන්න',
      choose: 'තෝරන්න',
      clear: 'හිස් කරන්න',
      notSet: 'සකසා නැත',
      failedLoad: 'සංරක්ෂිත සැසි පූරණය කළ නොහැක',
      unarchiveFailed: 'සංරක්ෂණයෙන් ඉවත් කිරීම අසාර්ථක විය',
      deleteFailed: 'මැකීම අසාර්ථක විය',
      updateDirFailed: 'පෙරනිමි ෆෝල්ඩරය යාවත්කාලීන කළ නොහැක',
      clearDirFailed: 'පෙරනිමි ෆෝල්ඩරය හිස් කළ නොහැක',
      loading: 'සංරක්ෂිත සැසි පූරණය වෙමින්…',
      archivedTitle: 'සංරක්ෂිත සැසි',
      archivedIntro:
        'සංරක්ෂිත චැට් පැති තීරුවෙන් සඟවා ඇත, නමුත් ඒවායේ සියලු පණිවිඩ තබා ගනී. එය සංරක්ෂණය කිරීමට පැති තීරුවේ චැට් එකක් Ctrl/âŒ˜-click කරන්න.',
      emptyArchivedTitle: 'කිසිවක් සංරක්ෂණය කර නැත',
      emptyArchivedDesc: 'එය මෙහි සැඟවීමට චැට් එකක් සංරක්ෂණය කරන්න.',
      unarchive: 'සංරක්ෂණය ඉවත් කරන්න',
      deletePermanently: 'ස්ථිරව මකන්න',
      restored: 'ප්‍රතිස්ථාපනය කර ඇත',
      autoArchiveTitle: 'ක්‍රියාකාරී නොවන කතාබහ ස්වයංක්‍රීයව සංරක්ෂණය කරන්න',
      autoArchiveDesc:
        'ඔබ දිගු කලක් ස්පර්ශ නොකළ කතාබහ ස්වයංක්‍රීයව සංරක්ෂණය කරන්න. ඇමිණූ කතාබහ කිසිදා සංරක්ෂණය නොවේ, කිසිවක් මකා නොදමයි — සංරක්ෂිත කතාබහ මෙතැනට පමණක් ගෙන එයි.',
      autoArchiveDaysLabel: 'පසු සංරක්ෂණය කරන්න',
      autoArchiveDaysUnit: 'ක්‍රියාකාරීත්වය නොමැති දින',
      defaultDirUpdated: 'පෙරනිමි ව්‍යාපෘති නාමාවලිය යාවත්කාලීන විය — එය බලපැවැත්වීමට නව චැට් එකක් අරඹන්න (Ctrl/âŒ˜+N)',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ස්ථිරවම මකන්නද? මෙය නැවත හැරවිය නොහැක.`,
      defaultsTo: label => `පෙරනිමිය ${label} වේ.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'අභිරුචි අන්ත ලක්ෂ්‍ය',
      delete: 'අන්ත ලක්ෂ්‍යය මකන්න',
      emptyTitle: 'අභිරුචි අන්ත ලක්ෂ්‍ය නැත',
      emptyDesc: 'පහත OpenAI-ට ගැළපෙන අන්ත ලක්ෂ්‍යයක් එක් කරන්න.',
      providerId: 'සැපයුම්කරු ID',
      endpointUrl: 'අන්ත ලක්ෂ්‍ය URL',
      defaultModel: 'පෙරනිමි ආකෘතිය',
      apiKey: 'API යතුර',
      useForNewChats: 'නව කතාබහ සඳහා භාවිත කරන්න',
      discover: 'මොඩල් සොයන්න',
      newEndpoint: 'නව එන්ඩ්පොයන්ට්'
    },
    computerUse: {
      checking: 'Computer Use තත්ත්වය පරීක්ෂා කරමින්…',
      installHint: 'මෙම යන්ත්‍රය පාලනය කිරීමට පහත cua-driver පිටුපස් එන්ඩ් ස්ථාපනය කරන්න.',
      screenRecording: 'තිර පටිගත කිරීම',
      driverHealth: 'ඩ්‍රයිවර් ගොඩතැන්තිය',
      ready: 'Computer Use සූදානම්. ඇගන්ටෙන්ට යෝගය අල්ලා ක්ලික් කිරීමට ඉල්ලන්න.'
    },
    uninstall: {
      dangerZone: 'අනතුරු කොලය',
      confirm: 'අවලංගු කිරීම තහවුරු කරන්න',
      action: 'OpenAmer අවලංගු කරන්න',
      guiTitle: 'Chat GUI පමණක් අවලංගු කරන්න',
      guiDesc: 'මෙම ඩෙස්ක්ටොප් යෝගය ඉවත් කරන්න. OpenAmer ඇගන්ට්, ඔබගේ සැකසුම් සහ ඇතුළත් කතා පවතී.',
      guiConsequence: 'ඩෙස්ක්ටොප් Chat GUI (මෙම යෝගය සහ එහි දත්ත)',
      liteTitle: 'GUI + ඇගන්ට් අවලංගු කරන්න, මගේ දත්ත තබන්න',
      liteDesc: 'යෝගය සහ OpenAmer ඇගන්ට් ඉවත් කරන්න, නමුත් නැවත ස්ථාපනය කිරීමට සැකසුම්, ඇතුළත් කතා සහ රහස් තබන්න.',
      liteConsequence: 'Chat GUI සහ OpenAmer ඇගන්ට් (සැකසුම්, ඇතුළත් කතා සහ රහස් තබා ඇත)',
      fullTitle: 'සියල්ල අවලංගු කරන්න',
      fullDesc: 'යෝගය, ඇගන්ට් සහ සියලුම පරිශීලක දත්ත - සැකසුම්, ඇතුළත් කතා, උපලේඛනගත රිද්ම, රහස්, ලොග.',
      fullConsequence: 'සියල්ල - Chat GUI, OpenAmer ඇගන්ට්, සහ ඔබගේ සැකසුම්, ඇතුළත් කතා, රහස් සහ ලොග සියල්ල'
    },
    billingUi: {
      threshold: 'සීමාව',
      thresholdAria: 'ස්වයං පිරවීමේ සීමාව',
      reloadTo: 'නැවත පුරවන මුදල',
      reloadToAria: 'ස්වයං පිරවීමේ නැවත පුරවන මුදල',
      turnOffQuestion: 'ස්වයං පිරවීම නිවා දගන්නද?',
      turnOff: 'නිවා දගන්න',
      disable: 'අක්‍රිය කරන්න',
      openVerification: 'තහවුරු කිරීමේ පිටුව විවෘත කරන්න',
      dismiss: 'මග හරින්න',
      waiting: 'තහවුරු කිරීමේ සබැඳිය බලාපොරොත්තුව…',
      verifyToContinue: 'ඉදිරියට යාමට තහවුරු කරන්න',
      openPortal: 'දොරටුව විවෘත කරන්න',
      currentPlan: 'වත්මන් ප්‍රතිචාරය',
      scheduled: 'උපලේඛනගත',
      downgrade: 'පහත ප්‍රතිචාරයට බාහිර කරන්න',
      backToBilling: 'බිල්පතට ආපසු',
      plans: 'ප්‍රතිචාර',
      noPlans: 'මේ විට වෙනස් කළ හැකි ප්‍රතිචාර නොමැත.',
      tryAgain: 'නැවත උත්සාහ කරන්න'
    },
    memoryProvider: {
      loadFailed: error => `මතක සපයන්නාගේ සැකසීම් පූරණය කිරීමට අසාර්ථක විය: ${error}`,
      retry: 'නැවත උත්සාහ කරන්න',
      loading: 'මතක සපයන්නා සැකසුම් පූර්ණය වෙමින්...',
      settingsTitle: label => `${label} සැකසුම්`,
      pillSet: label => `${label} සකසා ඇත`,
      pillUnset: label => `${label} සකසා නැත`,
      fullConfig: 'සම්පූර්ණ සැකසුම…'
    }
  },
  skills: {
    toolsetsRefreshFailed: 'මෙවලම් කට්ටල නැවුම් කිරීමට අසමත් විය',
    skillEnabled: 'කුසලතාව සක්‍රීයයි',
    skillDisabled: 'කුසලතාව අක්‍රීයයි',
    toolsetEnabled: 'මෙවලම් කට්ටලය සක්‍රීයයි',
    toolsetDisabled: 'මෙවලම් කට්ටලය අක්‍රීයයි',
    sortMostUsed: 'වැඩිපුරම භාවිතා වන',
    sortMostUsedDesc: '↓ වැඩිපුරම භාවිතා වන',
    sortLeastUsedAsc: '↑ අඩුවෙන්ම භාවිතා වන',
    enableAll: 'සියල්ල සක්‍රීය කරන්න',
    disableAll: 'සියල්ල අක්‍රීය කරන්න',
    disableUnused: 'භාවිත නොවන ඒවා අක්‍රීය කරන්න',
    bulkNoChange: 'වෙනස් කිරීමට කිසිවක් නැත.',
    provenance: {
      agent: 'ඉගෙන ගත්',
      bundled: 'ආවේණික',
      hub: 'හබ්'
    },
    changesApplyNewSessions: 'වෙනස්කම් නව සැසිවලට අදාළ වේ.',
    skillUpdated: 'කුසලතාව යාවත්කාලීන විය',
    edit: 'සංස්කරණය',
    archive: 'සංරක්ෂණය',
    skillArchivedTitle: 'කුසලතාව සංරක්ෂිතයි',
    skillArchivedMessage: '`openamer curator restore` මගින් ප්‍රතිසාධනය කළ හැක.',
    hub: {
      searchPlaceholder: 'කුසලතා මධ්‍යස්ථානය සොයන්න',
      search: 'සොයන්න',
      searching: 'සොයමින්...',
      connectingHubs: 'කුසලතා මධ්‍යස්ථානවලට සම්බන්ධ වෙමින්...',
      connectedHubs: 'සම්බන්ධිත මධ්‍යස්ථාන:',
      featured: 'විශේෂිත කුසලතා',
      landingHint: 'නිල සුචිය, GitHub සහ ප්‍රජා මූලාශ්‍රවලින් ස්ථාපනය කළ හැකි කුසලතා බැලීමට මධ්‍යස්ථානය සොයන්න.',
      noResults: 'මධ්‍යස්ථානයේ ගැළපෙන කුසලතා හමු නොවීය.',
      installed: 'ස්ථාපිතයි',
      install: 'ස්ථාපනය කරන්න',
      installing: 'ස්ථාපනය කරමින්...',
      uninstall: 'ඉවත් කරන්න',
      uninstalling: 'ඉවත් කරමින්...',
      updateAll: 'ස්ථාපිත යාවත්කාලීන කරන්න',
      updating: 'යාවත්කාලීන කරමින්...',
      preview: 'පෙරදසුන',
      scan: 'පරිලෝකනය කරන්න',
      scanning: 'පරිලෝකනය කරමින්...',
      close: 'වසන්න',
      files: 'ගොනු',
      noReadme: 'මෙම කුසලතාව සඳහා SKILL.md පෙරදසුනක් නොමැත.',
      trust: {
        builtin: 'ඇතුළත්',
        trusted: 'විශ්වාසනීය',
        community: 'ප්‍රජාව'
      },
      verdictSafe: 'ආරක්ෂිත',
      verdictCaution: 'ප්‍රවේශම්',
      verdictDangerous: 'අනතුරුදායක',
      policyAllow: 'ස්ථාපනයට අවසර ඇත',
      policyAsk: 'ස්ථාපනයට පෙර සමාලෝචනය කරන්න',
      policyBlock: 'ප්‍රතිපත්තිය මගින් ස්ථාපනය අවහිර කර ඇත',
      noFindings: 'ආරක්ෂක සොයාගැනීම් නැත.',
      updateStarted: 'ස්ථාපිත කුසලතා යාවත්කාලීන කරමින්...',
      actionFailed: 'කුසලතා ක්‍රියාව අසාර්ථක විය',
      actionLog: 'ක්‍රියා ලොගය',
      loadFailed: 'කුසලතා කේන්ද්‍රය පූරණය කිරීම අසාර්ථක විය',
      previewFailed: 'කුසලතා පෙරදසුන අසාර්ථක විය',
      scanFailed: 'ආරක්ෂක ස්කෑනය අසාර්ථක විය',
      searchFailed: 'කේන්ද්‍ර සෙවීම අසාර්ථක විය',
      resultCount: (count, ms) => `${count} ප්‍රතිඵල${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `කාලය ඉක්මවිය: ${sources}`,
      findings: count => `${count} සොයාගැනීම්${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ස්ථාපනය කරමින්...`,
      uninstallStarted: name => `${name} අස්ථාපනය කරමින්...`
    },
    tabSkills: 'කුසලතා',
    tabToolsets: 'මෙවලම්',
    tabHub: 'Hub බ්‍රවුස් කරන්න',
    all: 'සියල්ල',
    searchSkills: 'කුසලතා සොයන්න...',
    searchToolsets: 'මෙවලම් සොයන්න...',
    refresh: 'කුසලතා නැවුම් කරන්න',
    refreshing: 'කුසලතා නැවුම් කරමින්',
    loading: 'හැකියාවන් පූරණය වෙමින්...',
    noSkillsTitle: 'කුසලතා හමු නොවිණි',
    noSkillsDesc: 'පුළුල් සෙවුමක් හෝ වෙනත් ප්‍රවර්ගයක් උත්සාහ කරන්න.',
    noToolsetsTitle: 'මෙවලම් කට්ටල හමු නොවිණි',
    noToolsetsDesc: 'පුළුල් සෙවුම් විමසුමක් උත්සාහ කරන්න.',
    noDescription: 'විස්තරයක් නැත.',
    configured: 'වින්‍යාස කර ඇත',
    needsKeys: 'යතුරු අවශ්‍යයි',
    visionModelHint:
      'දර්ශනය ඔබේ සහායක ආකෘති වින්‍යාසය භාවිතා කරයි — රූපයට හැකියාව ඇති ආකෘතිය එහි තෝරාගනු ලැබේ, මෙහි සපයන්නා අනුව නොවේ.',
    visionModelLink: 'සැකසුම් → ආකෘති තුළ දර්ශන ආකෘතිය තෝරන්න',
    skillsLoadFailed: 'කුසලතා පූරණය වීම අසාර්ථක විය',
    sortAlpha: 'අ–ෆ',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `මෙවලම් කට්ටල ${enabled}/${total} සක්‍රියයි`,
    configureToolset: label => `${label} වින්‍යාස කරන්න`,
    toggleToolset: label => `${label} මෙවලම් කට්ටලය සක්‍රිය හෝ අක්‍රිය කරන්න`,
    appliesToNewSessions: name => `${name} නව සැසි සඳහා අදාළ වේ.`,
    failedToUpdate: name => `${name} යාවත්කාලීන කිරීමට නොහැකි විය`,
    bulkUpdated: count => `නව සැසි සඳහා ${count} ${count === 1 ? 'item' : 'items'} යාවත්කාලීන කරන ලදී.`,
    usageCount: count => `${count} වරක් භාවිත කර ඇත`,
    emptyNoneFound: noun => `${noun} හමු නොවීය`,
    emptyNothingMatches: query => `“${query}” සමඟ ගැළපෙන කිසිවක් නැත.`,
    emptyNoneAvailable: noun => `තවමත් ${noun} නොමැත.`,
    tabPlugins: 'ප්ලගීන',
    searchPlugins: 'ප්ලගීන සොයන්න...',
    pluginsCount: n => `${n} ප්ලගින`,
    pluginsEmptyTitle: 'ප්ලගීන හමු නොවීය',
    pluginsEmptyDesc: 'ඉහත Git ගබඩාවකින් එකක් ස්ථාපනය කරන්න — ප්ලගීන සක්‍රිය කරන තෙක් අක්‍රියව පවතී.',
    pluginsNoMatch: 'මෙම සෙවුමට ගැලපෙන ප්ලගීන නොමැත',
    pluginsLoadFailed: 'ප්ලගීන පූරණය කිරීමට නොහැකි විය',
    pluginsInstall: 'ස්ථාපනය කරන්න',
    pluginsInstallOk: name => `ප්ලගීනය "${name}" ස්ථාපනය කරන ලදී`,
    pluginsInstallFailed: 'ස්ථාපනය අසාර්ථක විය',
    pluginsInstallPlaceholder: 'owner/repo හෝ https://github.com/owner/repo',
    pluginsRescan: 'නැවත පරීක්ෂා කරන්න',
    pluginsRescanFailed: 'නැවත පරීක්ෂා කිරීම අසාර්ථක විය',
    pluginsStatusDisabled: 'අක්‍රියයි',
    pluginsStatusEnabled: 'සක්‍රියයි',
    pluginsSearchFailed: 'GitHub සෙවුම අසාර්ථක විය',
    pluginsDiscoverAction: query => `GitHub හි "${query}" සඳහා සොයන්න`,
    pluginsDiscoverResults: (n, query) => `${n} ගබඩා "${query}" සඳහා openamer-plugin ලෙස ටැග් කර ඇත`,
    pluginsDiscoverEmpty: query =>
      `GitHub හි "${query}" සඳහා කිසිවක් නැත — මෙම සෙවුම openamer-plugin මාතෘකාව සහිත ගබඩා පමණක් සොයා ගන්නා අතර, අනවසර GitHub සෙවුම් සඳහා සීමාවන් පවතී. ඒ වෙනුවට නිවැරදි owner/repo එකක් ඉහතින් ස්ථාපනය කරන්න.`,
    pluginsStatusInactive: 'අක්‍රියයි',
    pluginsToggleFailed: 'ප්ලගීන තත්ත්වය වෙනස් කිරීමට නොහැකි විය'
  },
  commandCenter: {
    branches: 'ශාඛා',
    commands: 'විධාන',
    commandCenter: 'විධාන මධ්‍යස්ථානය',
    appearance: 'පෙනුම',
    settings: 'සැකසීම්',
    changeTheme: 'තේමාව වෙනස් කරන්න',
    changeColorMode: 'වර්ණ මාදිලිය වෙනස් කරන්න…',
    pets: {
      title: 'සුරතල් සතුන්',
      placeholder: 'සුරතල් සතුන් සොයන්න…',
      loading: 'petdex ගැලරිය පූරණය වෙමින්…',
      error: 'petdex ගැලරියට ළඟා විය නොහැක.',
      staleBackend: 'සුරතල් භාවිතයට OpenAmer නැවත අරඹන්න — මෙම විශේෂාංගයට පෙර පසුතල සේවාව පවතී.',
      empty: 'ගැළපෙන සුරතල් සතුන් නැත.',
      turnOff: 'අක්‍රිය කරන්න',
      turnOn: 'සක්‍රිය කරන්න',
      installed: 'ස්ථාපිතයි',
      generatedTag: 'උත්පාදිතයි',
      adoptFailed: 'එම සුරතල් සතා හදාගත නොහැක.',
      toggleFailed: 'සුරතල් සතා සක්‍රීය/අක්‍රීය කළ නොහැක.',
      noneAvailable: 'සුරතල් සතුන් නොමැත — ස්ථාපනයට පහතින් එකක් තෝරන්න.'
    },
    generatePet: {
      title: 'සුරතලෙක් ජනනය කරන්න',
      placeholder: 'ජනනය කිරීමට සුරතලෙක් විස්තර කරන්න…',
      promptHint: 'විස්තරයක් ලියා, පෙනුම් හතරක් කෙටුම්පත් කිරීමට Enter ඔබන්න.',
      readyHint: 'ඔබේ විස්තරයෙන් පෙනුම් හතරක් කෙටුම්පත් කිරීමට Enter ඔබන්න.',
      generate: 'ජනනය කරන්න',
      generating: 'ජනනය කරමින්…',
      retry: 'නැවත උත්සාහ කරන්න',
      hatch: 'බිහි කරන්න',
      spawning: 'බිහි කරමින්…',
      hatching: 'ඔබේ සුරතලා බිහි කරමින්…',
      hatchingSub: 'එය ජීවයට ගෙන එමින්…',
      hatched: 'එය බිහි විය!',
      hatchComposing: 'එය එකට එකතු කරමින්…',
      hatchSaving: 'බොහෝ ආසන්නයි…',
      namePlaceholder: 'ඔබේ සුරතලාට නමක් දෙන්න',
      staleBackend: 'සුරතල් සතුන් ජනනය කිරීමට OpenAmer යාවත්කාලීන කරන්න.',
      backgroundHint: 'ඔබට මෙය වසා දැමිය හැක — අවසන් වූ විට OpenAmer ඔබට දන්වයි.',
      slowProviderHint: 'මෙයට මිනිත්තු කිහිපයක් ගත විය හැක',
      remix: 'නැවත මිශ්‍ර කරන්න',
      remixConfirmTitle: 'මෙම පෙනුම නැවත මිශ්‍ර කරන්නද?',
      remixConfirmBody:
        'මෙය ආරම්භක ලක්ෂ්‍යය ලෙස භාවිතා කර නව කෙටුම්පත් කට්ටලයක් ජනනය කරයි. මෙයට විනාඩි කිහිපයක් ගත විය හැක.',
      genericError: 'ජනනය අසාර්ථක විය — නැවත උත්සාහ කරන්න හෝ යෝජනාවක් තෝරන්න.',
      referenceImageTooLarge: 'යොමු රූපය ඉතා විශාලය. 16 MB ට අඩු එකක් භාවිතා කරන්න.',
      referenceImageInvalid: 'එම යොමු රූපය කියවිය නොහැකි විය. PNG, JPG, WebP හෝ GIF උත්සාහ කරන්න.',
      adopt: 'භාරගන්න',
      startOver: 'නැවත අරඹන්න',
      hatchRow: (_state, done, total) => `සිතියම් රාමුව ${done} / ${total} සකසමින්…`
    },
    sections: {
      system: 'පද්ධතිය',
      usage: 'භාවිතය',
      maintenance: 'නඩත්තුව',
      sessions: 'සැසි'
    },
    sectionDescriptions: {
      maintenance: 'රෝග විනිශ්චය, උපස්ථ කිරීම්, කියුරේටර් සහ මතක දත්ත',
      sessions: 'සැසි සොයන්න සහ කළමනාකරණය කරන්න',
      system: 'තත්ත්වය, ලොග්, සහ පද්ධති ක්‍රියා',
      usage: 'කාලයත් සමඟ ටෝකන්, පිරිවැය සහ කුසලතා ක්‍රියාකාරකම්'
    },
    nav: {
      newChat: {
        title: 'නව සැසිය',
        detail: 'නව සැසියක් අරඹන්න'
      },
      settings: {
        title: 'සැකසුම්',
        detail: 'OpenAmer ඩෙස්ක්ටොප් වින්‍යාස කරන්න'
      },
      skills: {
        title: 'හැකියාවන්',
        detail: 'කුසලතා, මෙවලම් සහ MCP සේවාදායක'
      },
      messaging: {
        title: 'පණිවිඩකරණය',
        detail: 'Telegram, Slack, Discord සහ තවත් සකසන්න'
      },
      artifacts: {
        title: 'ආටිෆැක්ට්ස්',
        detail: 'ජනනය කළ ප්‍රතිදාන බලන්න'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'සැසි පැනලය',
        detail: 'සැසි සොයන්න, පින් කරන්න සහ කළමනාකරණය කරන්න'
      },
      system: {
        title: 'පද්ධති පැනලය',
        detail: 'ගේට්වේ තත්ත්වය, ලොග්, නැවත අරඹන්න/යාවත්කාලීන කරන්න'
      },
      usage: {
        title: 'භාවිත පැනලය',
        detail: 'ටෝකන්, පිරිවැය සහ කුසලතා ක්‍රියාකාරකම්'
      }
    },
    installTheme: {
      title: 'තේමාව ස්ථාපනය කරන්න…',
      pageTitle: 'තේමාව ස්ථාපනය කරන්න',
      placeholder: 'VS Code Marketplace සොයන්න...',
      loading: 'Marketplace සොයමින්...',
      error: 'Marketplace වෙත ළඟා විය නොහැකි විය.',
      empty: 'ගැළපෙන තේමා නැත.',
      install: 'ස්ථාපනය කරන්න',
      installing: 'ස්ථාපනය කරමින්...',
      installed: 'ස්ථාපනය කර ඇත',
      installs: count => `ස්ථාපන ${count}`
    },
    settingsFields: 'සැකසුම් ක්ෂේත්‍ර',
    mcpServers: 'MCP සේවාදායක',
    archivedChats: 'සංරක්ෂිත චැට්',
    providerNavigate: 'සංචාලනය',
    providerSessions: 'සැසි',
    refresh: 'නැවුම් කරන්න',
    refreshing: 'නැවුම් කරමින්...',
    noResults: 'ගැළපෙන ප්‍රතිඵල නැත.',
    pinSession: 'සැසිය අමුණන්න',
    unpinSession: 'සැසිය ගලවන්න',
    exportSession: 'සැසිය අපනයනය කරන්න',
    deleteSession: 'සැසිය මකන්න',
    noSessions: 'තවම සැසි නැත.',
    gatewayRunning: 'පණිවිඩ ද්වාරය ක්‍රියාත්මකයි',
    gatewayStopped: 'පණිවිඩ ද්වාරය නතරයි',
    restartGateway: 'ද්වාරය නැවත අරඹන්න',
    gatewayRestartFailed: 'ද්වාරය නැවත ඇරඹීම අසාර්ථකයි.',
    updateOpenAmer: 'OpenAmer යාවත්කාලීන කරන්න',
    actionRunning: 'ක්‍රියාත්මකයි',
    actionDone: 'සම්පූර්ණයි',
    actionFailed: 'අසාර්ථකයි',
    actionStartedWaiting: 'ක්‍රියාව ආරම්භ විය, තත්ත්වය එනතුරු බලා සිටී...',
    loadingStatus: 'තත්ත්වය පූරණය වෙමින්...',
    recentLogs: 'මෑත ලොග්',
    noLogs: 'තවම ලොග් පූරණය වී නැත.',
    statSessions: 'සැසි',
    statApiCalls: 'API ඇමතුම්',
    statTokens: 'ටෝකන් ඇතුළට/පිටතට',
    statCost: 'ඇස්ත. පිරිවැය',
    loadingUsage: 'භාවිතය පූරණය වෙමින්...',
    retry: 'නැවත උත්සාහ කරන්න',
    dailyTokens: 'දෛනික ටෝකන්',
    input: 'ආදානය',
    output: 'ප්‍රතිදානය',
    noDailyActivity: 'දෛනික ක්‍රියාකාරකම් නැත.',
    topModels: 'ඉහළ ආකෘති',
    noModelUsage: 'තවම ආකෘති භාවිතයක් නැත.',
    topSkills: 'ඉහළ කුසලතා',
    noSkillActivity: 'තවම කුසලතා ක්‍රියාකාරකම් නැත.',
    logFile: 'ලොග් ගොනුව',
    logLevel: 'මට්ටම',
    logSearchPlaceholder: 'ලොග් පේළි පෙරහන් කරන්න...',
    maintenance: {
      runOps: 'දෝෂ නිර්ණය',
      doctor: 'doctor ධාවනය කරන්න',
      doctorDesc: 'ස්ථාපනය, වින්‍යාසය සහ සපයන්නන් සෞඛ්‍ය පරීක්ෂා කරන්න',
      securityAudit: 'ආරක්ෂක විගණනය',
      securityAuditDesc: 'අවදානම් සැකසුම් සඳහා වින්‍යාසය සහ කුසලතා පරිලෝකනය කරන්න',
      backup: 'උපස්ථයක් සාදන්න',
      backupDesc: 'වින්‍යාසය, මතකයන්, කුසලතා සහ සැසි zip කරන්න',
      debugShare: 'නිදොස් බෙදාගැනීම',
      debugShareDesc:
        'රහස්‍ය ඉවත් කළ වාර්තාවක් + ලොග් උඩුගත කරන්න, බෙදාගත හැකි සබැඳි ලබාගන්න (පැය 6කින් ස්වයංක්‍රීයව මැකේ)',
      debugShareRunning: 'නිදොස් වාර්තාව උඩුගත කරමින්...',
      debugShareLinks: 'බෙදාගැනීමේ සබැඳි',
      debugShareFailed: 'නිදොස් බෙදාගැනීම අසාර්ථක විය',
      copyLink: 'සබැඳිය පිටපත් කරන්න',
      linkCopied: 'සබැඳිය පිටපත් විය',
      curator: 'කුසලතා සංරක්ෂක',
      curatorDesc: 'කල් ඉකුත් වූ නියෝජිත-නිර්මිත කුසලතා සංරක්ෂණය කරන පසුබිම් සමාලෝචනය',
      curatorPaused: 'විරාමිත',
      curatorActive: 'සක්‍රීය',
      curatorDisabled: 'අක්‍රීය',
      curatorNeverRan: 'කිසිදා ධාවනය වී නැත',
      pause: 'විරාමය',
      resume: 'නැවත ආරම්භ කරන්න',
      runNow: 'දැන් ධාවනය කරන්න',
      memoryData: 'මතක දත්ත',
      memoryDataDesc: 'සෑම සැසියකටම ඇතුළත් කරන ආවේණික මතක ගොනු',
      builtinMemory: 'ආවේණික',
      memoryFile: 'නියෝජිත මතකය (MEMORY.md)',
      userFile: 'පරිශීලක පැතිකඩ (USER.md)',
      empty: 'හිස්',
      resetMemory: 'මතකය යළි පිහිටුවන්න',
      resetUser: 'පැතිකඩ යළි පිහිටුවන්න',
      resetAll: 'දෙකම යළි පිහිටුවන්න',
      resetFailed: 'මතක යළි පිහිටුවීම අසාර්ථක විය',
      running: 'ක්‍රියාත්මක වෙමින්...',
      viewLog: 'ක්‍රියා ලොගය',
      curatorLastRun: when => `අවසන් වරට ධාවනය කළේ ${when}`,
      memoryProvider: name => `සක්‍රිය සැපයුම්කරු: ${name}`,
      bytes: size => size,
      resetConfirm: target => `${target} මකන්නද? මෙය ආපසු හැරවිය නොහැක.`,
      resetDone: files => `${files} මකා දමන ලදී.`,
      actionStarted: name => `${name} ආරම්භ විය — ලොගයේ නව සටහන් බලමින්...`,
      actionFailed: name => `${name} ආරම්භ කිරීමට අසමත් විය`
    },
    close: 'විධාන මධ්‍යස්ථානය වසන්න',
    paletteTitle: 'විධාන පැලට්',
    back: 'ආපසු',
    searchPlaceholder: 'සැසි, දර්ශන සහ ක්‍රියා සොයන්න',
    goTo: 'වෙත යන්න',
    goToSession: 'සැසියට යන්න',
    startInBranch: branch => `${branch} තුළ නව සංවාදයක්`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · සක්‍රිය සැසි ${count}`,
    days: count => `දින ${count}`,
    actualCost: cost => `සැබෑ ${cost}`,
    noUsage: period => `පසුගිය දින ${period} තුළ භාවිතයක් නැත.`,
    actions: count => `ක්‍රියා ${count}`
  },
  messaging: {
    states: {
      connecting: 'සම්බන්ධ වෙමින්',
      disabled: 'අක්‍රීයයි',
      fatal: 'දෝෂයකි',
      gateway_stopped: 'පණිවිඩ ගේට්වේ නතර විය',
      not_configured: 'සැකසුම අවශ්‍යයි',
      pending_restart: 'නැවත ආරම්භ කිරීම අවශ්‍යයි',
      retrying: 'නැවත උත්සාහ කරමින්',
      startup_failed: 'ආරම්භ කිරීම අසාර්ථකයි',
      connected: 'සම්බන්ධයි'
    },
    unknown: 'නොදනී',
    hintPendingRestart: 'මෙම වෙනස යෙදීමට තත්ත්ව තීරුවෙන් ගේට්වේ නැවත ආරම්භ කරන්න.',
    hintGatewayStopped: 'සම්බන්ධ වීමට තත්ත්ව තීරුවෙන් ගේට්වේ ආරම්භ කරන්න.',
    credentialsSet: 'අක්තපත්‍ර සකසා ඇත',
    needsSetup: 'සැකසුම අවශ්‍යයි',
    gatewayStopped: 'පණිවිඩ ගේට්වේ නතර විය',
    getCredentials: 'ඔබේ අක්තපත්‍ර ලබාගන්න',
    openSetupGuide: 'සැකසුම් මාර්ගෝපදේශය විවෘත කරන්න',
    required: 'අවශ්‍යයි',
    recommended: 'නිර්දේශිතයි',
    noTokenNeeded:
      'මෙම වේදිකාවට මෙහි ටෝකනයක් අවශ්‍ය නැත. ඉහත සැකසුම් මාර්ගෝපදේශය භාවිත කර, පසුව පහතින් එය සක්‍රීය කරන්න.',
    enabled: 'සක්‍රීයයි',
    fieldCopy: {
      DISCORD_REPLY_TO_MODE: {
        label: 'පිළිතුරු විලාසය',
        help: 'පළමු, සියල්ල, හෝ අක්‍රිය.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'සියලු Discord පරිශීලකයින්ට ඉඩ දෙන්න',
        help: 'සංවර්ධනයට පමණි. true නම්, අනුමත ලැයිස්තුවක් නොමැතිව ඕනෑම කෙනෙකුට bot එකට DM කළ හැක.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'මුල් නාලිකා ID',
        help: 'bot පෙරගමන් පණිවිඩ යවන නාලිකාව (cron ප්‍රතිදාන, මතක් කිරීම්).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'මුල් නාලිකා නම',
        help: 'ලොග සහ තත්ත්ව ප්‍රතිදානයේ මුල් නාලිකාව සඳහා පෙන්වන නම.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'සියලු iMessage පරිශීලකයින්ට ඉඩ දෙන්න',
        help: 'true වූ විට, BlueBubbles අනුමත ලැයිස්තුව මඟ හරින්න.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'සියලු Mattermost පරිශීලකයින්ට ඉඩ දෙන්න'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'මුල් නාලිකාව'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'සියලු QQ පරිශීලකයින්ට ඉඩ දෙන්න'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ මුල් නාලිකාව',
        help: 'cron බෙදාහැරීම සඳහා පෙරනිමි නාලිකාව හෝ කණ්ඩායම.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ මුල් නාලිකා නම'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot ටෝකනය',
        help: 'ඔබේ Slack යෙදුම ස්ථාපනය කිරීමෙන් පසු OAuth & Permissions හි ඇති bot ටෝකනය භාවිත කරන්න.',
        placeholder: 'Slack bot ටෝකනය අලවන්න'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack යෙදුම් ටෝකනය',
        help: 'Socket Mode සඳහා අවශ්‍ය යෙදුම්-මට්ටමේ ටෝකනය භාවිත කරන්න.',
        placeholder: 'Slack යෙදුම් ටෝකනය අලවන්න'
      },
      SLACK_ALLOWED_USERS: {
        label: 'අනුමත Slack පරිශීලක ID',
        help: 'නිර්දේශිතයි. කොමාවෙන් වෙන් කළ Slack පරිශීලක ID.'
      },
      MATTERMOST_URL: {
        label: 'සේවාදායක URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'බොට් ටෝකනය'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'අනුමත පරිශීලක ID',
        help: 'නිර්දේශිතයි. කොමාවෙන් වෙන් කළ Mattermost පරිශීලක ID.'
      },
      MATRIX_HOMESERVER: {
        placeholder: 'https://matrix.org',
        label: 'හෝම්සර්වර් URL'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ප්‍රවේශ ටෝකනය'
      },
      MATRIX_USER_ID: {
        label: 'බොට් පරිශීලක ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'අනුමත Matrix පරිශීලක ID',
        help: 'නිර්දේශිතයි. @user:server ආකෘතියෙන් කොමාවෙන් වෙන් කළ පරිශීලක ID.'
      },
      SIGNAL_HTTP_URL: {
        placeholder: 'http://127.0.0.1:8080',
        help: 'ක්‍රියාත්මක වන signal-cli REST bridge එකක URL.',
        label: 'Signal පාලම URL'
      },
      SIGNAL_ACCOUNT: {
        label: 'දුරකථන අංකය',
        help: 'ඔබේ signal-cli bridge එක සමඟ ලියාපදිංචි කර ඇති අංකය.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'අවසර ලත් Signal පරිශීලකයින්',
        help: 'නිර්දේශිතයි. කොමාවෙන් වෙන් කළ Signal හැඳුනුම්.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp bridge සක්‍රීය කරන්න',
        help: 'පහත ටොගලය මගින් ස්වයංක්‍රීයව සකසයි. අවශ්‍ය බව ඔබ දන්නේ නැත්නම් මෙය වෙනස් නොකරන්න.'
      },
      WHATSAPP_MODE: {
        label: 'Bridge මාදිලිය'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'අවසර ලත් WhatsApp පරිශීලකයින්',
        help: 'නිර්දේශිතයි. කොමාවෙන් වෙන් කළ දුරකථන අංක හෝ WhatsApp හැඳුනුම්.'
      },
      TELEGRAM_ALLOWED_USERS: {
        help: 'නිර්දේශිතයි. @userinfobot වෙතින් කොමාවෙන් වෙන් කළ සංඛ්‍යාත්මක ID. මෙය නොමැතිව, ඕනෑම කෙනෙකුට ඔබේ බොට් එකට DM කළ හැක.',
        label: 'අවසර ලත් Telegram පරිශීලක ID'
      },
      TELEGRAM_PROXY: {
        label: 'ප්‍රොක්සි URL',
        help: 'Telegram අවහිර කර ඇති ජාලවලට පමණක් අවශ්‍යයි.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'බොට් ටෝකනය',
        help: 'Discord Developer Portal හි යෙදුමක් සාදන්න, බොට් එකක් එක් කරන්න, පසුව එහි ටෝකනය අලවන්න.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'අවසර ලත් Discord පරිශීලක ID',
        help: 'නිර්දේශිතයි. කොමාවෙන් වෙන් කළ Discord පරිශීලක ID.'
      },
      TELEGRAM_BOT_TOKEN: {
        placeholder: 'Telegram බොට් ටෝකනය අලවන්න',
        label: 'බොට් ටෝකනය',
        help: '@BotFather සමඟ බොට් එකක් සාදා, එය ලබා දෙන ටෝකනය අලවන්න.'
      }
    },
    saving: 'සුරකිමින්...',
    saveChanges: 'වෙනස්කම් සුරකින්න',
    saved: 'සුරකින ලදී',
    replaceValue: 'වත්මන් අගය ප්‍රතිස්ථාපනය කරන්න',
    openDocs: 'ලේඛන විවෘත කරන්න',
    restartToApply: 'මෙම වෙනස ගේට්වේ නැවත ආරම්භ කිරීමෙන් පසු ක්‍රියාත්මක වේ.',
    restartToReconnect: 'නව අක්තපත්‍ර ගේට්වේ නැවත ආරම්භ කිරීමෙන් පසු ක්‍රියාත්මක වේ.',
    search: 'පණිවිඩකරණය සෙවීම...',
    loading: 'පණිවිඩකරණ වේදිකා පූරණය වෙමින්...',
    loadFailed: 'පණිවිඩකරණ වේදිකා පූරණය කිරීම අසාර්ථක විය',
    disabled: 'අක්‍රියයි',
    unsavedChanges: 'නොසුරැකි වෙනස්කම්',
    advanced: count => `උසස් (${count})`,
    clearField: key => `${key} හිස් කරන්න`,
    enableAria: name => `${name} සක්‍රිය කරන්න`,
    disableAria: name => `${name} අක්‍රිය කරන්න`,
    platformEnabled: name => `${name} සක්‍රියයි`,
    platformDisabled: name => `${name} අක්‍රියයි`,
    setupSaved: name => `${name} සැකසුම සුරකින ලදී`,
    keyCleared: key => `${key} හිස් කරන ලදී`,
    setupUpdated: name => `${name} සැකසුම යාවත්කාලීන කරන ලදී.`,
    failedUpdate: name => `${name} යාවත්කාලීන කිරීමට නොහැකි විය`,
    failedSave: name => `${name} සුරැකීමට නොහැකි විය`,
    failedClear: key => `${key} හිස් කිරීමට නොහැකි විය`,
    platformIntro: {}
  },
  webhooks: {
    search: 'Webhooks සොයන්න...',
    loading: 'Webhooks පූරණය වෙමින්...',
    loadFailed: 'Webhooks පූරණය කිරීම අසාර්ථක විය',
    hint: 'ලබන්නා ක්‍රියාත්මක වූ පසු subscription වෙනස්කම් hot-reload වේ. අබල කළ subscriptions එන events ප්‍රතික්ෂේප කරයි.',
    empty: 'තවම webhook subscriptions නැත.',
    disabledTitle: 'Webhook ලබන්නා අබලයි',
    disabledBody:
      'Webhooks යනු තමන්ගේම gateway වේදිකාවකි. එන HTTP සිදුවීම් පිළිගැනීමට මෙහි ඒවා සක්‍රීය කරන්න; subscription එකක් Telegram, Discord, Slack හෝ වෙනත් channel එකකට බෙදාහරින විට පමණක් chat channels අවශ්‍ය වේ.',
    enable: 'Webhooks සක්‍රීය කරන්න',
    enabling: 'සක්‍රීය කරමින්...',
    enableRow: 'සක්‍රීය කරන්න',
    disableRow: 'අබල කරන්න',
    delete: 'මකන්න',
    deleting: 'මකමින්...',
    deleted: 'වෙබ්හුක් මකා දැමිනි',
    deleteTitle: 'වෙබ්හුක් මකන්න',
    deleteDescPrefix: 'මෙය ස්ථිරව ඉවත් කරනු ඇත',
    deleteDescSuffix: '. මෙය අහෝසි කළ නොහැක.',
    newSubscription: 'නව දායකත්වය',
    restarting: 'ගේට්වේ නැවත ආරම්භ වෙමින්...',
    restartNeeded: 'වෙබ්හුක් සක්‍රීයයි, නමුත් ලබන්නා සම්බන්ධ වීමට පෙර ගේට්වේ තවමත් නැවත ආරම්භ කළ යුතුය.',
    restartGateway: 'ගේට්වේ නැවත ආරම්භ කරන්න',
    restartingGateway: 'නැවත ආරම්භ වෙමින්...',
    enabledRestarting: 'වෙබ්හුක් සක්‍රීයයි; ගේට්වේ නැවත ආරම්භ වෙමින්...',
    all: '(සියල්ල)',
    deliverOnly: 'පමණක් ලබා දෙන්න',
    createdTitle: 'දායකත්වය සාදන ලදි',
    createdSecretHint: 'රහස දැන් පිටපත් කරන්න — එය එක් වරක් පමණක් පෙන්වයි.',
    webhookUrl: 'වෙබ්හුක් URL',
    secretOnce: 'රහස (එක් වරක් පෙන්වයි)',
    done: 'අවසන්',
    fieldName: 'නම',
    fieldNamePlaceholder: 'උදා: github-push',
    fieldDescription: 'විස්තරය',
    fieldDescriptionPlaceholder: 'මෙම වෙබ්හුක් කරන්නේ කුමක්ද (විකල්ප)',
    fieldEvents: 'සිදුවීම්',
    fieldEventsPlaceholder: 'කොමාවෙන් වෙන් කරන්න, සියල්ලට හිස්ව තබන්න',
    fieldSkills: 'කුසලතා',
    fieldSkillsPlaceholder: 'කොමාවෙන් වෙන් කළ කුසලතා නම් (විකල්ප)',
    fieldDeliver: 'මෙයට බෙදාහරින්න',
    fieldDeliverOnly: 'පේලෝඩ් පමණක් බෙදාහරින්න',
    fieldPrompt: 'ප්‍රොම්ප්ට්',
    fieldPromptPlaceholder: 'මෙම වෙබ්හුක් ක්‍රියාත්මක වන විට ඒජන්ට් සඳහා උපදෙස් (විකල්ප)',
    nameRequired: 'නම අවශ්‍යයි',
    create: 'සාදන්න',
    creating: 'සාදමින්...',
    created: 'සාදන ලදි',
    copy: 'පිටපත් කරන්න',
    deliverOptions: {
      log: 'ලොගය',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ඊමේල්',
      github_comment: 'GitHub අදහස'
    },
    subscriptions: (count: number) => `දායකත්වයන් (${count})`,
    enabled: (name: string) => `සක්‍රියයි: "${name}"`,
    disabled: (name: string) => `අක්‍රියයි: "${name}"`,
    deleteFailed: (name: string) => `"${name}" මකා දැමීමට නොහැකි විය`,
    toggleFailed: (name: string) => `"${name}" යාවත්කාලීන කිරීමට නොහැකි විය`,
    restartFailed: (detail: string) => `Gateway නැවත ආරම්භ කිරීම අසාර්ථක විය${detail}`,
    createFailed: (detail: string) => `සෑදීමට නොහැකි විය: ${detail}`
  },
  profiles: {
    close: 'පැතිකඩ වසන්න',
    nameHint: 'කුඩා අකුරු, අංක, හයිෆන් සහ යටි ඉරි. අකුරකින් හෝ අංකයකින් ආරම්භ විය යුතුය.',
    title: 'පැතිකඩ',
    search: 'පැතිකඩ සොයන්න...',
    loading: 'පැතිකඩ පූරණය වෙමින්...',
    newProfile: 'නව පැතිකඩ',
    allProfiles: 'සියලු පැතිකඩ',
    showAllProfiles: 'සියලු පැතිකඩ පෙන්වන්න',
    manageProfiles: 'පැතිකඩ කළමනාකරණය…',
    color: 'වර්ණය…',
    autoColor: 'ස්වයං',
    noProfiles: 'තවම පැතිකඩ නැත.',
    selectPrompt: 'එහි විස්තර බැලීමට පැතිකඩක් තෝරන්න.',
    refresh: 'පැතිකඩ නැවුම් කරන්න',
    refreshing: 'පැතිකඩ නැවුම් කරමින්',
    default: 'පෙරනිමි',
    env: 'පරිසරය',
    defaultBadge: 'පෙරනිමි',
    rename: 'නම වෙනස් කරන්න',
    renameMenu: 'නම වෙනස් කරන්න…',
    editSoul: 'SOUL.md සංස්කරණය කරන්න…',
    copySetup: 'සැකසුම පිටපත් කරන්න',
    copying: 'පිටපත් කරමින්...',
    modelLabel: 'මොඩලය',
    skillsLabel: 'කුසලතා',
    notSet: 'සකසා නැත',
    soulDesc: 'මෙම පැතිකඩට කාවැද්දූ පද්ධති විමසුම සහ පුද්ගලත්ව උපදෙස්.',
    soulOptional: 'විකල්ප',
    soulPlaceholderCloned: 'ක්ලෝන කර ඇත',
    soulPlaceholderEmpty: 'හිස්',
    unsavedChanges: 'සුරකින නොලද වෙනස්කම්',
    loadingSoul: 'SOUL.md පූරණය වෙමින්...',
    emptySoul: 'හිස් SOUL.md — පුද්ගලත්වය ලිවීම ආරම්භ කරන්න...',
    saving: 'සුරකිමින්...',
    saveSoul: 'SOUL.md සුරකින්න',
    deleteTitle: 'පැතිකඩ මකන්නද?',
    deleteDescPrefix: 'මෙය මකා දමනු ඇත',
    deleteDescMid: 'සහ එහි',
    deleteDescSuffix: 'නාමාවලිය ඉවත් කරනු ඇත. මෙය අහෝසි කළ නොහැක.',
    deleting: 'මකමින්...',
    createDesc: 'පැතිකඩ යනු ස්වාධීන OpenAmer පරිසර වේ: වෙන වෙනම වින්‍යාසය, කුසලතා, සහ SOUL.md.',
    nameLabel: 'නම',
    cloneFrom: 'මෙයින් පිටපත් කරන්න',
    cloneFromNone: 'කිසිවක් නැත (හිස්)',
    cloneFromDesc: 'තෝරාගත් මූල පැතිකඩෙන් වින්‍යාසය, කුසලතා සහ SOUL.md පිටපත් කරයි.',
    cloneFromDefault: 'පෙරනිමියෙන් පිටපත් කරන්න',
    cloneFromDefaultDesc: 'ඔබේ පෙරනිමි පැතිකඩෙන් වින්‍යාසය, කුසලතා සහ SOUL.md පිටපත් කරන්න.',
    nameRequired: 'නම අවශ්‍යයි.',
    creating: 'සාදමින්...',
    createAction: 'පැතිකඩ සාදන්න',
    renameTitle: 'පැතිකඩ නම වෙනස් කරන්න',
    renameDescPrefix: 'නම වෙනස් කිරීම පැතිකඩ නාමාවලිය සහ ඇතුළත ඕනෑම wrapper ස්ක්‍රිප්ට් එකක් යාවත්කාලීන කරයි',
    renameDescSuffix: '.',
    newNameLabel: 'නව නම',
    renaming: 'නම වෙනස් කරමින්...',
    created: 'පැතිකඩ සාදන ලදී',
    renamed: 'පැතිකඩ නම වෙනස් කරන ලදී',
    deleted: 'පැතිකඩ මකා දමන ලදී',
    setupCopied: 'සැකසුම් විධානය පිටපත් කරන ලදී',
    soulSaved: 'SOUL.md සුරකින ලදී',
    failedLoad: 'පැතිකඩ පූරණය කිරීමට අසමත් විය',
    failedDelete: 'පැතිකඩ මැකීමට අසමත් විය',
    failedCopy: 'සැකසුම් විධානය පිටපත් කිරීමට අසමත් විය',
    failedLoadSoul: 'SOUL.md පූරණය කිරීමට අසමත් විය',
    failedSaveSoul: 'SOUL.md සුරැකීමට අසමත් විය',
    failedCreate: 'පැතිකඩ සෑදීමට අසමත් විය',
    failedRename: 'පැතිකඩ නැවත නම් කිරීමට අසමත් විය',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} වෙත මාරු වන්න`,
    actionsFor: name => `${name} සඳහා ක්‍රියාකාරකම්`,
    colorFor: name => `${name} සඳහා වර්ණය`,
    setColor: color => `වර්ණය ${color} ලෙස සකසන්න`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `මෙම පැතිකඩ සඳහා පද්ධති ප්‍රොම්ප්ට් / පෞරුෂය.
${mode} පෙරනිමිය තබා ගැනීමට හිස්ව තබන්න.`,
    invalidName: hint => `අවලංගු නමකි. ${hint}`
  },
  cron: {
    close: 'cron වසන්න',
    title: 'නියමිත කාර්යයන්',
    search: 'cron කාර්යයන් සොයන්න...',
    loading: 'cron කාර්යයන් පූරණය වෙමින්...',
    states: {
      enabled: 'සක්‍රීය',
      scheduled: 'නියමිත',
      running: 'ක්‍රියාත්මක',
      paused: 'විරාමිත',
      disabled: 'අක්‍රීය',
      error: 'දෝෂය',
      completed: 'සම්පූර්ණයි'
    },
    deliveryLabels: {
      local: 'මෙම ඩෙස්ක්ටොපය',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ඊමේල්'
    },
    scheduleLabels: {
      daily: 'දිනපතා',
      weekdays: 'සතියේ දිනවල',
      weekly: 'සතිපතා',
      monthly: 'මාසිකව',
      hourly: 'පැයකට වරක්',
      'every-15-minutes': 'සෑම විනාඩි 15කට වරක්',
      custom: 'අභිරුචි'
    },
    scheduleHints: {
      daily: 'සෑම දිනකම පෙ.ව. 9:00ට',
      weekdays: 'සඳුදා සිට සිකුරාදා දක්වා පෙ.ව. 9:00ට',
      weekly: 'සෑම සඳුදාකම පෙ.ව. 9:00ට',
      monthly: 'සෑම මාසයකම පළමු දිනය පෙ.ව. 9:00ට',
      hourly: 'සෑම පැයක ආරම්භයේදී',
      'every-15-minutes': 'සෑම විනාඩි 15කට වරක්',
      custom: 'Cron සින්ටැක්ස් හෝ ස්වභාවික භාෂාව'
    },
    days: {
      '0': 'ඉරිදා',
      '1': 'සඳුදා',
      '2': 'අඟහරුවාදා',
      '3': 'බදාදා',
      '4': 'බ්‍රහස්පතින්දා',
      '5': 'සිකුරාදා',
      '6': 'සෙනසුරාදා',
      '7': 'ඉරිදා'
    },
    topOfHour: 'සෑම පැයක ආරම්භයේදී',
    newCron: 'නව cron',
    emptyDescNew:
      'cron ප්‍රකාශනයකට අනුව ඉල්ලීමක් ධාවනය කිරීමට නියම කරන්න. OpenAmer එය ධාවනය කර ඔබ තෝරන ගමනාන්තයට ප්‍රතිඵල ලබා දෙයි.',
    emptyDescSearch: 'වඩාත් පුළුල් සෙවුම් විමසුමක් උත්සාහ කරන්න.',
    emptyTitleNew: 'තවම නියමිත කාර්යයන් නැත',
    emptyTitleSearch: 'ගැළපීම් නැත',
    last: 'අවසන්:',
    next: 'ඊළඟ:',
    noRuns: 'තවම ධාවන නැත',
    manage: 'කළමනාකරණය',
    showRuns: 'ධාවන පෙන්වන්න',
    hideRuns: 'ධාවන සඟවන්න',
    runHistory: 'ධාවන ඉතිහාසය',
    actionsTitle: 'cron කාර්ය ක්‍රියා',
    resume: 'ක්‍රොන් නැවත අරඹන්න',
    pause: 'ක්‍රොන් විරාම කරන්න',
    resumeTitle: 'නැවත අරඹන්න',
    pauseTitle: 'විරාම කරන්න',
    triggerNow: 'දැන් ක්‍රියාත්මක කරන්න',
    edit: 'ක්‍රොන් සංස්කරණය කරන්න',
    deleteTitle: 'ක්‍රොන් කාර්යය මකන්නද?',
    deleteDescPrefix: 'මෙය ඉවත් කරනු ඇත',
    deleteDescSuffix: 'ස්ථිරවම. එය වහාම ක්‍රියාත්මක වීම නවතිනු ඇත.',
    deleting: 'මකමින්...',
    resumed: 'ක්‍රොන් නැවත අරඹන ලදි',
    paused: 'ක්‍රොන් විරාම කරන ලදි',
    triggered: 'ක්‍රොන් ක්‍රියාත්මක කරන ලදි',
    deleted: 'ක්‍රොන් මකන ලදි',
    created: 'ක්‍රොන් සාදන ලදි',
    updated: 'ක්‍රොන් යාවත්කාලීන කරන ලදි',
    failedLoad: 'ක්‍රොන් කාර්යයන් පූරණය කිරීමට අසාර්ථක විය',
    failedUpdate: 'ක්‍රොන් කාර්යය යාවත්කාලීන කිරීමට අසාර්ථක විය',
    failedTrigger: 'ක්‍රොන් කාර්යය ක්‍රියාත්මක කිරීමට අසාර්ථක විය',
    failedDelete: 'ක්‍රොන් කාර්යය මැකීමට අසාර්ථක විය',
    failedSave: 'cron කාර්යය සුරැකීම අසාර්ථක විය',
    editTitle: 'cron කාර්යය සංස්කරණය කරන්න',
    createTitle: 'නව cron කාර්යය',
    editDesc: 'කාලසටහන, විමසුම හෝ බෙදාහැරීමේ ඉලක්කය යාවත්කාලීන කරන්න. වෙනස්කම් ඊළඟ ධාවනයේදී අදාළ වේ.',
    createDesc:
      'විමසුමක් ස්වයංක්‍රීයව ධාවනය වීමට කාලසටහන් කරන්න. cron වාක්‍ය වින්‍යාසය හෝ "සෑම මිනිත්තු 15කම" වැනි ස්වාභාවික වාක්‍යයක් භාවිත කරන්න.',
    nameLabel: 'නම',
    namePlaceholder: 'උදෑසන සාරාංශය',
    promptLabel: 'විමසුම',
    promptPlaceholder: 'මගේ නොකියවූ Slack ත්‍රෙඩ් සාරාංශ කර ඉහළම 5 මට ඊමේල් කරන්න...',
    frequencyLabel: 'සංඛ්‍යාතය',
    deliverLabel: 'බෙදාහැරීමට',
    deliverNeedsHomeChannel: 'පළමුව මුල් නාලිකාවක් සකසන්න',
    modelLabel: 'ආකෘතිය',
    modelDefault: 'පෙරනිමි (ගෝලීය ආකෘතිය)',
    customScheduleLabel: 'අභිරුචි කාලසටහන',
    customPlaceholder: '0 9 * * * හෝ සතියේ දිනවල උදේ 9ට',
    customHint: 'Cron ප්‍රකාශනය, හෝ "සෑම පැයකම" හෝ "සතියේ දිනවල උදේ 9ට" වැනි වාක්‍ය.',
    optional: 'විකල්ප',
    promptRequired: 'විමසුම අවශ්‍යයි.',
    promptScheduleRequired: 'විමසුම සහ කාලසටහන අවශ්‍යයි.',
    scheduleRequired: 'කාලසටහන අවශ්‍යයි.',
    scriptOnlyEditHint: 'ස්ක්‍රිප්ට්-පමණක් කාර්යය (AI විමසුමක් නැත). කාර්ය හැඳුනුම:',
    saveChanges: 'වෙනස්කම් සුරකින්න',
    createAction: 'cron සාදන්න',
    tabs: {
      jobs: 'කාර්යයන්',
      blueprints: 'නිල්සටහන්'
    },
    blueprints: {
      tab: 'නිල්සටහන්',
      startFrom: 'මෙයින් අරඹන්න',
      custom: 'අභිරුචි',
      subtitle: 'සූදානම් ස්වයංක්‍රීයකරණ',
      dialogDesc: 'විස්තර පුරවා එය කාලසටහන් කරන්න.',
      scheduleIt: 'එය කාලසටහන් කරන්න',
      scheduling: 'කාලසටහන් කරමින්...',
      scheduled: 'නිල්සටහන කාලසටහන් කරන ලදි',
      loading: 'නිල්සටහන් පූරණය වෙමින්...',
      failedLoad: 'නිල්සටහන් පූරණය කිරීමට අසාර්ථක විය',
      emptyTitle: 'නිල්සටහන් නොමැත',
      emptyDesc: 'මෙම බැකෙන්ඩ් තුළ ස්වයංක්‍රීයකරණ නිල්සටහන් නොමැත.'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `දිනය ${value}`,
    everyDayAt: time => `සෑම දිනකම ${time} ට`,
    weekdaysAt: time => `සතියේ දිනවල ${time} ට`,
    everyDayOfWeekAt: (day, time) => `සෑම ${day} දිනකම ${time} ට`,
    monthlyOnDayAt: (dayOfMonth, time) => `මාසිකව ${dayOfMonth} වන දින ${time} ට`,
    everyHourAt: minute => `සෑම පැයකම :${minute} ට`,
    actionsFor: title => `${title} සඳහා ක්‍රියාකාරකම්`,
    runOk: 'හරි',
    runFailed: 'අසාර්ථක විය'
  },
  artifacts: {
    search: 'ආටිෆැක්ට් සොයන්න...',
    refresh: 'ආටිෆැක්ට් නැවුම් කරන්න',
    refreshing: 'කෘති නැවුම් කරමින්',
    indexing: 'මෑත සැසි කෘති සුචිගත කරමින්',
    tabAll: 'සියල්ල',
    tabImages: 'පින්තූර',
    tabFiles: 'ගොනු',
    tabLinks: 'සබැඳි',
    noArtifactsTitle: 'කෘති හමු නොවීය',
    noArtifactsDesc: 'සැසි විසින් නිපදවන ජනිත පින්තූර සහ ගොනු ප්‍රතිදාන මෙහි දිස්වනු ඇත.',
    failedLoad: 'කෘති පූරණය අසාර්ථක විය',
    openFailed: 'විවෘත කිරීම අසාර්ථක විය',
    itemsImage: 'පින්තූර',
    itemsLink: 'සබැඳි',
    itemsFile: 'ගොනු',
    itemsGeneric: 'අයිතම',
    zero: '0',
    colTitleLink: 'සබැඳි මාතෘකාව',
    colTitleFile: 'නම',
    colTitleDefault: 'මාතෘකාව / නම',
    colLocationLink: 'URL',
    colLocationFile: 'මාර්ගය',
    colLocationDefault: 'ස්ථානය',
    colSession: 'සැසිය',
    kindImage: 'රූපය',
    kindFile: 'ගොනුව',
    kindLink: 'සබැඳිය',
    chat: 'කතාබස්',
    copyUrl: 'URL පිටපත් කරන්න',
    copyPath: 'මාර්ගය පිටපත් කරන්න',
    rangeOf: (start, end, total) => `${start}-${end} / ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} හි ${page} පිටුවට යන්න`
  },
  sidebar: {
    nav: {
      'new-session': 'නව සැසිය',
      skills: 'හැකියාවන්',
      messaging: 'පණිවිඩකරණය',
      artifacts: 'නිර්මාණ'
    },
    searchAria: 'සැසි සොයන්න',
    searchPlaceholder: 'සැසි සොයන්න…',
    clearSearch: 'සෙවීම ඉවත් කරන්න',
    results: 'ප්‍රතිඵල',
    pinned: 'පින් කළ',
    sessions: 'සැසි',
    cronJobs: 'Cron කාර්යයන්',
    groupAriaGrouped: 'සැසි තනි ලැයිස්තුවක් ලෙස පෙන්වන්න',
    groupAriaUngrouped: 'සැසි වැඩබිම අනුව කාණ්ඩ කරන්න',
    showProjects: 'ව්‍යාපෘති පෙන්වන්න',
    showSessions: 'සැසි පෙන්වන්න',
    groupTitleGrouped: 'සැසි කාණ්ඩ ඉවත් කරන්න',
    groupTitleUngrouped: 'වැඩබිම අනුව කාණ්ඩ කරන්න',
    allPinned: 'මෙහි සියල්ල පින් කර ඇත. මෑත ඒවායේ පෙන්වීමට චැට් එකක පින් ඉවත් කරන්න.',
    shiftClickHint: 'පින් කිරීමට චැට් එකක් Shift-ක්ලික් කරන්න',
    noWorkspace: 'වැඩබිමක් නැත',
    noProject: 'ව්‍යාපෘතියක් නැත',
    projectEmpty: 'තවම සැසි නැත',
    noSessions: 'තවම සැසි නැත',
    projects: {
      sectionLabel: 'ව්‍යාපෘති',
      newButton: 'නව ව්‍යාපෘතිය',
      createTitle: 'නව ව්‍යාපෘතිය',
      createDesc: 'වැඩබිමක් නම් කර එක් හෝ වැඩි ෆෝල්ඩර එකතු කරන්න.',
      renameTitle: 'ව්‍යාපෘතිය නම වෙනස් කරන්න',
      addFolderTitle: 'ෆෝල්ඩරයක් එක් කරන්න',
      namePlaceholder: 'උදා: Skunkworks',
      foldersLabel: 'ෆෝල්ඩර',
      ideaLabel: 'අදහස',
      ideaPlaceholder: 'මෙම ව්‍යාපෘතිය කුමක් ගැනද? (IDEA.md වෙත සුරකිනු ලැබේ)',
      ideaGenerate: 'අදහසක් ජනනය කරන්න',
      ideaGenerating: 'ජනනය කරමින්…',
      ideaShuffle: 'ටෙම්ප්ලේට් මිශ්‍ර කරන්න',
      noFolders: 'තවම ෆෝල්ඩර එකතු කර නැත.',
      addFolder: 'ෆෝල්ඩරය එකතු කරන්න',
      primaryBadge: 'ප්‍රාථමික',
      removeFolder: 'ඉවත් කරන්න',
      create: 'සාදන්න',
      menu: 'ව්‍යාපෘති ක්‍රියා',
      menuRename: 'නම වෙනස් කරන්න',
      menuAppearance: 'පෙනුම',
      noColor: 'වර්ණයක් නැත',
      menuAddFolder: 'ෆෝල්ඩරය එකතු කරන්න',
      menuSetActive: 'සක්‍රීය කරන්න',
      menuDelete: 'මකන්න',
      reveal: 'ෆෝල්ඩරයේ පෙන්වන්න',
      copyPath: 'මාර්ගය පිටපත් කරන්න',
      removeFromSidebar: 'පැති තීරුවෙන් සඟවන්න',
      createFailed: 'ව්‍යාපෘතිය සෑදිය නොහැකි විය',
      staleBackend:
        'ව්‍යාපෘති සෑදීමට OpenAmer backend යාවත්කාලීන කරන්න — ඔබේ backend මෙම ඩෙස්ක්ටොප් යෙදුමට වඩා පැරණියි (සැකසුම් → යාවත්කාලීන → Backend).',
      deleteConfirm:
        'මෙය සුරකින ලද ව්‍යාපෘතිය OpenAmer වෙතින් ඉවත් කරයි. ගොනු, git repos සහ worktrees ස්පර්ශ නොවී පවතී.',
      startWork: 'නව worktree',
      newWorktreeTitle: 'නව worktree',
      newWorktreeDesc: 'මෙම worktree සඳහා ශාඛාව නම් කරන්න.',
      branchPlaceholder: 'උදා: my-feature',
      baseBranchPlaceholder: 'ශාඛා සොයන්න…',
      baseBranchNone: 'ශාඛා හමු නොවීය',
      startWorkFailed: 'worktree සෑදිය නොහැකි විය',
      convertBranch: 'ශාඛාවක් පරිවර්තනය කරන්න…',
      convertBranchTitle: 'ශාඛාවක් පරිවර්තනය කරන්න',
      convertBranchDesc: 'checkout කළ ශාඛා විවෘත කරන්න, නැතහොත් නිදහස් ශාඛාවක් සඳහා worktree එකක් සාදන්න.',
      convertBranchPlaceholder: 'ශාඛා සොයන්න…',
      convertBranchInstead: 'පවතින ශාඛාවක් පරිවර්තනය කරන්න',
      branchOpenExisting: 'විවෘත',
      branchSwitchHome: 'මුල් තිරයට මාරු වන්න',
      branchCreateWorktree: 'නව worktree',
      branchesLoading: 'ශාඛා පූරණය වෙමින්…',
      noBranches: 'ශාඛා හමු නොවීය',
      removeWorktree: 'worktree ඉවත් කරන්න',
      removeWorktreeFailed: 'වර්ක්ට්‍රී ඉවත් කළ නොහැක (කමිට් නොකළ වෙනස්කම්?)',
      removeWorktreeConfirm:
        'එය git වෙතින් ඉවත් කරන්න (වර්ක්ට්‍රී නාමාවලිය මකා දමයි; ශාඛාව රැඳේ), නැතහොත් පැති තීරුවෙන් ලේන් සඟවා වර්ක්ට්‍රී තැටියේ තබන්න.',
      removeWorktreeDirty:
        'මෙම වර්ක්ට්‍රීට කමිට් නොකළ වෙනස්කම් ඇත. බලහත්කාරයෙන් ඉවත් කරන්න (එම වෙනස්කම් ඉවතලයි), නැතහොත් ලේන් සඟවා එය තැටියේ තබන්න.',
      forceRemove: 'බලහත්කාරයෙන් ඉවත් කරන්න',
      back: 'සියලුම ව්‍යාපෘති',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `${label} විවෘත කරන්න`,
      reorder: label => `${label} නැවත පිළිවෙල කරන්න`,
      toggle: label => `${label} සැසි මාරු කරන්න`
    },
    loading: 'පූරණය වෙමින්…',
    loadMore: 'තව පූරණය කරන්න',
    row: {
      pin: 'අමුණන්න',
      unpin: 'අමුණු ඉවත් කරන්න',
      copyId: 'ID පිටපත් කරන්න',
      export: 'අපනයනය',
      branchFrom: 'ශාඛාව',
      rename: 'නම වෙනස් කරන්න',
      archive: 'සංරක්ෂණය',
      newWindow: 'නව කවුළුව',
      hideTabBar: 'ටැබ් තීරුව සඟවන්න',
      openInNewTab: 'නව ටැබයක විවෘත කරන්න',
      openInSplit: 'බෙදුම් දර්ශනයේ විවෘත කරන්න',
      copyIdFailed: 'සැසි ID පිටපත් කළ නොහැක',
      sessionActions: 'සැසි ක්‍රියා',
      sessionRunning: 'සැසිය ක්‍රියාත්මක වෙමින්',
      needsInput: 'ඔබේ ආදානය අවශ්‍යයි',
      waitingForAnswer: 'ඔබේ පිළිතුර සඳහා රැඳී සිටී',
      finishedUnread: 'අවසන් — නොකියවූ',
      backgroundRunning: 'පසුබිම් කාර්යය ක්‍රියාත්මකයි',
      renamed: 'නැවත නම් කළා',
      renameFailed: 'නැවත නම් කිරීම අසාර්ථකයි',
      renameTitle: 'සැසිය නැවත නම් කරන්න',
      renameDesc: 'මෙම කතාබහට මතක තබා ගත හැකි මාතෘකාවක් දෙන්න. හිස් කිරීමට හිස්ව තබන්න.',
      untitledPlaceholder: 'මාතෘකා රහිත සැසිය',
      ageNow: 'දැන්',
      ageDay: 'දි',
      ageHour: 'පැ',
      ageMin: 'මි',
      actionsFor: title => `${title} සඳහා ක්‍රියාකාරකම්`,
      handoffOrigin: platform => `${platform} වෙතින් භාර දෙන ලදී`,
      ownedByProfile: profile => `පැතිකඩ: ${profile}`,
      untitledChat: id => `චැට් ${id}`
    },
    dateDivider: {
      today: 'අද මුල් භාගයේ',
      yesterday: 'ඊයේ',
      thisWeek: 'මෙම සතියේ මුල් භාගයේ',
      lastWeek: 'පසුගිය සතිය',
      thisMonth: 'මෙම මාසයේ මුල් භාගයේ'
    },
    noMatch: query => `“${query}” සමඟ ගැලපෙන සැසි නොමැත.`,
    newSessionIn: label => `${label} හි නව සැසියක්`,
    showMoreIn: (count, label) => `තවත් ${count} ${label} තුළ පෙන්වන්න`,
    loadCount: step => `තවත් ${step} ක් පූරණය කරන්න`
  },
  composer: {
    placeholderStarting: 'OpenAmer ආරම්භ වෙමින්...',
    placeholderReconnecting: 'OpenAmer වෙත නැවත සම්බන්ධ වෙමින්…',
    placeholderFollowUp: 'පසු විමසුම යවන්න',
    startVoice: 'හඬ සංවාදය අරඹන්න',
    queueMessage: 'පණිවිඩය පෝලිමට දමන්න',
    steer: 'වත්මන් ධාවනය මෙහෙයවන්න',
    stop: 'නවත්වන්න',
    send: 'යවන්න',
    speaking: 'කථා කරමින්',
    transcribing: 'පෙළට හරවමින්',
    thinking: 'සිතමින්',
    muted: 'නිශ්ශබ්දයි',
    listening: 'සවන් දෙමින්',
    muteMic: 'මයික්‍රොෆෝනය නිශ්ශබ්ද කරන්න',
    unmuteMic: 'මයික්‍රොෆෝනය සක්‍රීය කරන්න',
    stopListening: 'සවන් දීම නවත්වා යවන්න',
    stopShort: 'නවත්වන්න',
    endConversation: 'හඬ සංවාදය අවසන් කරන්න',
    endShort: 'අවසන් කරන්න',
    stopDictation: 'ආඥා ලේඛනය නවත්වන්න',
    message: 'පණිවිඩය',
    transcribingDictation: 'ඩික්ටේෂන් පරිවර්තනය කරමින්',
    voiceDictation: 'හඬ ඩික්ටේෂන්',
    speakReplies: 'පිළිතුරු හඬින් කියවන්න',
    stopSpeakingReplies: 'පිළිතුරු හඬින් කියවීම නවතන්න',
    lookupLoading: 'සොයමින්…',
    lookupNoMatches: 'ගැළපීම් නැත.',
    lookupTry: 'උත්සාහ කරන්න',
    lookupOr: 'හෝ',
    commonCommands: 'පොදු විධාන',
    hotkeys: 'කෙටි යතුරු',
    helpFooter: 'සම්පූර්ණ පැනලය විවෘත කරයි · backspace මගින් ඉවත් කරයි',
    commandDescs: {
      '/help': 'විධාන + කෙටි යතුරු සම්පූර්ණ ලැයිස්තුව',
      '/clear': 'නව සැසියක් අරඹන්න',
      '/resume': 'පෙර සැසියක් අඛණ්ඩව කරගෙන යන්න',
      '/details': 'ප්‍රතිලේඛන විස්තර මට්ටම පාලනය කරන්න',
      '/copy': 'තේරීම හෝ අවසන් සහායක පණිවිඩය පිටපත් කරන්න',
      '/quit': 'openamer වෙතින් ඉවත් වන්න'
    },
    hotkeyDescs: {
      'composer.mention': 'ගොනු, ෆෝල්ඩර, urls, git යොමු කරන්න',
      'composer.slash': 'slash විධාන පැලට්',
      'composer.help': 'මෙම ඉක්මන් උදව් (ඉවත් කිරීමට delete)',
      'composer.sendNewline': 'යවන්න · නව පේළියක් සඳහා Shift+Enter',
      'composer.sendQueued': 'ඊළඟ පෝලිම් වාරය යවන්න',
      'keybinds.openPanel': 'සියලු යතුරුපුවරු කෙටිමං',
      'composer.cancel': 'පොප්ඕවරය වසන්න · ධාවනය අවලංගු කරන්න',
      'composer.history': 'පොප්ඕවරය / ඉතිහාසය මාරු කරන්න'
    },
    attachUrlTitle: 'URL එකක් අමුණන්න',
    attachUrlDesc: 'OpenAmer මෙම පිටුව ගෙනැවිත් මෙම වාරය සඳහා සන්දර්භය ලෙස ඇතුළත් කරයි.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'සම්පූර්ණ URL එක ඇතුළත් කරන්න, උදා:',
    attach: 'අමුණන්න',
    attachmentOnly: 'ඇමුණුම්-පමණක් වාරය',
    emptyTurn: 'හිස් වාරය',
    editingInComposer: 'කොම්පෝසරයේ සංස්කරණය කරමින්',
    editingQueuedInComposer: 'පෝලිමේ වාරය කොම්පෝසරයේ සංස්කරණය කරමින්',
    queueEdit: 'සංස්කරණය',
    queueSendNext: 'ඊළඟ',
    queueSend: 'යවන්න',
    queueDelete: 'මකන්න',
    queueResume: 'නැවත ආරම්භ කරන්න',
    queueResumeTip: 'Stop මගින් විරාම කර ඇත — පෝලිමේ වාර යැවීම නැවත ආරම්භ කරන්න',
    snippetsTitle: 'ප්‍රොම්ප්ට් කොටස්',
    snippetsDesc: 'කොම්පෝසරයට දැමීමට ආරම්භක ප්‍රොම්ප්ට් එකක් තෝරන්න.',
    dropFiles: 'අමුණා ගැනීමට ගොනු මෙතැනට දමන්න',
    dropSession: 'මෙම කතාබහ සබැඳීමට මෙතැනට දමන්න',
    snippets: {
      codeReview: {
        label: 'කේත සමාලෝචනය',
        description: 'වර්තමාන වෙනස පසුබැසීම්, අත්හැරුණු අන්ත අවස්ථා සහ නොමැති පරීක්ෂණ සඳහා විගණනය කරන්න.',
        text: 'කරුණාකර මෙය දෝෂ, පසුබැසීම් සහ නොමැති පරීක්ෂණ සඳහා සමාලෝචනය කරන්න.'
      },
      implementationPlan: {
        label: 'ක්‍රියාත්මක කිරීමේ සැලැස්ම',
        description: 'කේතය ස්පර්ශ කිරීමට පෙර ප්‍රවේශයක් සටහන් කරන්න, එවිට වෙනස කේන්ද්‍රීයව පවතී.',
        text: 'කේතය වෙනස් කිරීමට පෙර සංක්ෂිප්ත ක්‍රියාත්මක කිරීමේ සැලැස්මක් සකසන්න.'
      },
      explainThis: {
        label: 'මෙය පැහැදිලි කරන්න',
        description: 'තෝරාගත් කේතය ක්‍රියා කරන ආකාරය පැහැදිලි කර ප්‍රධාන ගොනු වෙත සබැඳි දෙන්න.',
        text: 'කරුණාකර මෙය ක්‍රියා කරන ආකාරය පැහැදිලි කර ප්‍රධාන ගොනු වෙත මට යොමු දෙන්න.'
      }
    },
    queueStuckTitle: 'පෝලිම්ගත පණිවිඩය යවා නැත',
    queueStuckBody: 'පෝලිම්ගත වාරයක් යැවීම නැවත නැවත අසාර්ථක විය. එය තවමත් පෝලිමේ ඇත — නැවත යැවීමට උත්සාහ කරන්න.',
    previewUnavailable: 'පෙරදසුන නොමැත',
    dictating: 'ඩික්ටේට් කරමින්',
    preparingAudio: 'ශ්‍රව්‍ය සූදානම් කරමින්',
    speakingResponse: 'ප්‍රතිචාරය කියමින්',
    readingAloud: 'හඬ නගා කියවමින්',
    themeSuggestions: 'ඩෙස්ක්ටොප් තේමා යෝජනා',
    noMatchingThemes: 'ගැළපෙන තේමා නොමැත.',
    themeTryPre: 'උත්සාහ කරන්න',
    themeTryPost: '.',
    attachLabel: 'අමුණන්න',
    files: 'ගොනු…',
    folder: 'ෆෝල්ඩරය…',
    images: 'පින්තූර…',
    pasteImage: 'පින්තූරය අලවන්න',
    promptSnippets: 'ප්‍රොම්ප්ට් කොටස්…',
    tipPre: 'ඉඟිය: ටයිප් කරන්න',
    tipPost: 'පේළිය තුළ ගොනු යොමු කිරීමට.',
    url: 'URL…',
    wakingProfile: profile => `${profile} අවදි කරමින්…`,
    newSessionPlaceholders: [
      'අපි නිර්මාණය කරන්නේ කුමක්ද?',
      'OpenAmer වෙත කාර්යයක් ලබා දෙන්න',
      'ඔබේ සිතේ ඇත්තේ කුමක්ද?',
      'ඔබට අවශ්‍ය දේ විස්තර කරන්න',
      'අපි කුමක් විසඳිය යුතුද?',
      'ඕනෑම දෙයක් අසන්න',
      'ඉලක්කයකින් ආරම්භ කරන්න'
    ],
    followUpPlaceholders: [
      'පසු විපරම් පණිවිඩයක් යවන්න',
      'වැඩිදුර සන්දර්භය එක් කරන්න',
      'ඉල්ලීම පිරිපහදු කරන්න',
      'ඊළඟට කුමක්ද?',
      'එය දිගටම කරගෙන යන්න',
      'එය තවදුරටත් ඉදිරියට ගෙන යන්න',
      'ගළපන්න හෝ දිගටම කරගෙන යන්න'
    ],
    queued: count => `${count} පෝලිමේ ඇත`,
    queuedPaused: count => `${count} පෝලිමේ — විරාම කර ඇත`,
    attachments: count => `${count} ඇමුණුම${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} පෙරදසුන`,
    couldNotPreview: label => `${label} පෙරදසුන පෙන්විය නොහැකි විය`,
    removeAttachment: label => `${label} ඉවත් කරන්න`,
    promptLab: {
      title: 'උපදේශ පරීක්ෂණය',
      description: 'සොයන්න, මාතෘකාව අනුව බලන්න, හෝ ඔබගේම උපදේශ සුරකින්න.',
      searchPlaceholder: 'උපදේශ සොයන්න',
      saved: 'සුරැකූ උපදේශ',
      savedEmpty: 'තවම සුරැකූ උපදේශ නොමැත',
      topicsTitle: 'මාතෘකා',
      showLess: 'අඩුව පෙන්වන්න',
      showMore: 'තවත් පෙන්වන්න',
      filterAll: 'සියල්ල',
      filterCore: 'OpenAmer',
      filterOwn: 'මගේ',
      empty: 'උපදේශ කිසිවක් නොගැලපේ',
      emptyHint: 'වෙනත් මාතෘකාවක් තෝරන්න හෝ සොයුම පිහිටන්න.',
      newPrompt: 'නව උපදේශය',
      newPromptTitle: 'මාතෘකාව',
      newPromptBody: '[ප්ලේසිදාර] සහිත උපදේශ පෙළ',
      savePrompt: 'උපදේශය සුරකින්න',
      cancelPrompt: 'අවලංගු කරන්න',
      bookmark: 'උපදේශය බුක්මාර්ක් කරන්න',
      unsavePrompt: 'බුක්මාර්ක් ඉවත් කරන්න',
      removePrompt: 'උපදේශය මකන්න',
      suggestedByCore: 'OpenAmer යෝජනා කළය',
      createdByYou: 'ඔබ විසින් සාදන ලදය',
      insertHint: 'උපදේශයක මත ක්ලික් කිරීම එය සංගීනයට ඇතුළත් කරයි',
      topics: {
        analyze: 'විශ්ලේෂණය කරන්න',
        ask: 'ඇස',
        assist: 'උදව්',
        followUp: 'අනුගමනය',
        code: 'කේත',
        create: 'නිර්මාණය',
        edit: 'සංස්කරණය',
        learn: 'බික්ෂණය',
        optimize: 'උපරිම',
        personalize: 'අනුරූපණය',
        prepare: 'සූදානම්',
        troubleshoot: 'දෝෂ නිරාකරණය'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI-සහාය විශ්ලේෂණය හා මැනුල් විශ්ලේෂණය [purpose] සඳහා සසඳන්න: ශක්ති, අඳුරු ස්ථාන, හා කුමන ක්‍රමය කුමන අවස්ථාවට ජයග්‍රහණය කරයි.',
          title: 'AI හා මැනුල් විශ්ලේෂණය සසඳන්න'
        },
        'compare-options': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'විකල්ප A හා B වගකීම් මැනව'
        },
        'compare-history': {
          body: ' [projects or approaches] [time range] තුළ කෙසේ ක්‍රියාත්මක වුවද, තවමත් යෙදෙන පාඩම් ලබා ගන්න.',
          title: 'පෙර ක්‍රියාකාරිත්වය සසඳන්න'
        },
        'summarize-differences': {
          body: ' [tool 1] හා [tool 2] අතර [use case] සඳහා ප්‍රධාන වෙනස්කම් සාරාංශය වගුවක් තුළ: හැකියාව, වියදම, උත්සාහ, අවදානම.',
          title: 'මෙවලම් වෙනස්කම් සාරාංශය'
        },
        'root-cause': {
          body: ' [symptom] විශ්ලේෂණය කර, මූලික හේතුව හා පසුව ඇති බලපෑම වෙන් කරන්න. සෑම අනුමාන සඳහාම එය වැරදි බව පරීක්ෂා කරන පරීක්ෂාව නාමය දක්වන්න.',
          title: 'හේතුව හා ලක්ෂණ වෙන් කරන්න'
        },
        'measure-claim': {
          body: 'මගේ වාදය [claim] වේ. එය සනාථ කිරීමට හෝ අසත්‍ය කිරීමට නිරවද්‍ය මිනුම් සකස් කර, එය ක්‍රියාත්මක කර සංඛ්‍යාව වාර්තා කරන්න.',
          title: 'වාදය මිනුමකට පරිවර්තනය කරන්න'
        },
        'clarify-scope': {
          body: ' [task] ක්‍රියාත්මක කිරීමට පෙර, සැලසුම වැඩිදියුණු කරන පස් ප්‍රශ්න මට අසන්න.',
          title: 'ගොඩනැගීමේ පෙර පැහැදිලි කරන්න'
        },
        'challenge-assumptions': {
          body: 'මෙම සැලසුම [area] පිළිබඳව කරන සෑම උපකල්පනයක්ම ලැයිස්තුගත කරන්න. තහවුරු කළ ඒවා සහ අනුමාන කළ ඒවා ලකුණු කරන්න.',
          title: 'සැඟවුණු උපකල්පන හෙළි කරන්න'
        },
        'whats-missing': {
          body: '[goal] සම්පූර්ණ යැයි පැවසීමට මෙහි අඩු කුමක්ද? සාක්ෂි, පරීක්ෂණ, ලේඛන සහ දෝෂ හැසිරවීමේ හිඩැස් වෙන වෙනම නම් කරන්න.',
          title: 'තවමත් අඩු කුමක්ද'
        },
        'decision-record': {
          body: '[decision] සඳහා කෙටි තීරණ වාර්තාවක් ලියන්න: සන්දර්භය, සලකා බැලූ විකල්ප, තේරීම, ප්‍රතිවිපාක සහ එය ආපසු හැරවිය හැක්කේ කෙසේද යන්න.',
          title: 'තීරණ වාර්තාවක් ලියන්න'
        },
        'second-opinion': {
          body: '[plan or code] පිළිබඳ සැක සහිත සමාලෝචකයෙකු ලෙස ක්‍රියා කරන්න. එය මුලින්ම බිඳ වැටෙනු ඇතැයි ඔබ ඔට්ටු අල්ලන්නේ කොතැනටද, සහ එයින් ආරක්ෂා වීමට ඇති ලාභදායී ක්‍රමය කුමක්ද?',
          title: 'දෙවන අදහසක් ලබා ගන්න'
        },
        'plan-my-day': {
          body: 'මෙම ව්‍යාපෘතියේ විවෘත වැඩ බලපෑම අනුව වර්ග කර, මා අද කළ යුතු කරුණු තුන සහ ඒ සඳහා හේතු තෝරන්න.',
          title: 'මගේ දිනය සැලසුම් කරන්න'
        },
        'summarize-thread': {
          body: 'මෙම සංවාදය සාරාංශ කරන්න: ගත් තීරණ, විවෘත ප්‍රශ්න සහ ඊළඟට සිදුවන දේ. වචන 150 කට අඩු කරන්න.',
          title: 'මෙම සංවාදය සාරාංශ කරන්න'
        },
        'draft-reply': {
          body: '[message] සඳහා මගේ ශෛලියෙන් පිළිතුරක් කෙටුම්පත් කරන්න: කෙටි, කරුණු සහිත, අනවශ්‍ය දේ රහිත. ඔවුන්ගෙන් මට තවමත් අවශ්‍ය එකම දෙය නම් කරන්න.',
          title: 'පිළිතුරක් කෙටුම්පත් කරන්න'
        },
        checklist: {
          body: '[goal] අනුපිළිවෙලින් යුත් පරීක්ෂණ ලැයිස්තුවක් බවට පත් කරන්න, එක් අයිතමයක් සඳහා සත්‍යාපන පියවරක් සහිතව, එවිට සාක්ෂි නොමැතිව කිසිවක් සම්පූර්ණ ලෙස ලකුණු කළ නොහැක.',
          title: 'මෙය පරීක්ෂණ ලැයිස්තුවක් බවට පත් කරන්න'
        },
        'meeting-notes': {
          body: 'මෙම සටහන්, හිමිකරු සහ මීළඟ පියවර සහිත ක්‍රියාකාරී අයිතම බවට පත් කරන්න, පසුව තවමත් තීරණය නොවූ දේ ලැයිස්තුගත කරන්න.',
          title: 'සටහන් ක්‍රියාකාරකම් බවට පත් කරන්න'
        },
        'resume-work': {
          body: 'මෙම ව්‍යාපෘතියේ වත්මන් තත්ත්වය කියවා අප නැවතුණේ හරියටම කොතැනද, තහවුරු කර ඇත්තේ කුමක්ද සහ මීළඟ තනි පියවර කුමක්දැයි මට පවසන්න.',
          title: 'නැවතුණු තැනින් නැවත ආරම්භ කරන්න'
        },
        'find-open-todos': {
          body: 'මෙම ව්‍යාපෘතියේ TODO, FIXME සහ අඩක් නිම කළ කේත මාර්ග සොයන්න, පසුව ඒවා නොසලකා හැරියහොත් ඇති වන අවදානම අනුව ශ්‍රේණිගත කරන්න.',
          title: 'විවෘත අවසානයන් සොයන්න'
        },
        'recap-session': {
          body: '[topic] පිළිබඳ අවසන් සැසිය නැවත මතක් කරන්න: තැටියේ වෙනස් වූ දේ, ප්‍රකාශ කළ පමණක් දේ සහ තවමත් සාක්ෂි අවශ්‍ය දේ.',
          title: 'අවසන් සැසිය නැවත මතක් කරන්න'
        },
        'catch-up-changes': {
          body: '[date or commit] සිට මෙම රිපෝසිටරියේ වෙනස් වූ දේ පෙන්වන්න සහ හැසිරීම් වෙනස්කම්, ප්‍රතිසංස්කරණ සහ හැඩසවි කිරීම් වෙන් කරන්න.',
          title: 'වෙනස්කම් අලුත් කරගන්න'
        },
        'restore-context': {
          body: 'repo එකෙන් සහ සටහන් වලින් [task] සඳහා මගේ සන්දර්භය නැවත ගොඩනගන්න: එයින් සිදුවන දේ, එය පරීක්ෂා කරන ආකාරය සහ එය සාමාන්‍යයෙන් බිඳ වැටෙන ස්ථාන.',
          title: 'මගේ සන්දර්භය ප්‍රතිස්ථාපනය කරන්න'
        },
        'code-review': {
          body: 'ප්‍රතිගමනයන්, මග හැරුණු අන්ත අවස්ථා සහ අඩුවන පරීක්ෂණ සඳහා වත්මන් වෙනස්කම් සමාලෝචනය කරන්න. සොයාගැනීම්වල බරපතලකම, ගොනුව සහ පේළිය සමඟ වාර්තා කරන්න.',
          title: 'කේත සමාලෝචනය'
        },
        'implementation-plan': {
          body: 'කේතය වෙනස් කිරීමට පෙර කෙටි ක්‍රියාත්මක කිරීමේ සැලසුමක් ලියන්න: ගොනු, වෙනස්කම්වල අනුපිළිවෙල, අවදානම් සහ එක් එක් පියවර සත්‍යාපනය කරන ආකාරය.',
          title: 'ක්‍රියාත්මක කිරීමේ සැලසුම'
        },
        'explain-this': {
          body: 'මෙය ක්‍රියා කරන ආකාරය පැහැදිලි කර ප්‍රධාන ගොනු වෙත මාව යොමු කරන්න: ඇතුල්වීමේ ලක්ෂ්‍යය, දත්ත ගලනය සහ පැහැදිලි නොවන කොටස.',
          title: 'මෙම කේතය පැහැදිලි කරන්න'
        },
        'write-tests': {
          body: 'මෙම වෙනස්කමට අඩුවන පරීක්ෂණ ලියන්න, නිවැරදි කිරීමට පෙර අසාර්ථක වන එකක් ඇතුළුව. ඒවා ක්‍රියාත්මක කර ප්‍රතිදානය පෙන්වන්න.',
          title: 'අඩුවන පරීක්ෂණ ලියන්න'
        },
        'find-bug': {
          body: '[symptom] සිදුවන්නේ ඇයිදැයි සොයන්න. වරකට එක් උපකල්පනයක් ගොඩනගා, මිනුමකින් එය ඔප්පු කරන්න හෝ බැහැර කරන්න, ඉන්පසු පමණක් කේතය වෙනස් කරන්න.',
          title: 'දෝෂය සොයන්න'
        },
        'tighten-diff': {
          body: 'ගැටලුව විසඳන කුඩාම වෙනසට (diff) මෙය අඩු කරන්න. ඔබ ඉවත් කරන දේ සහ හේතුව ලැයිස්තුගත කරන්න.',
          title: 'වෙනස කුඩාවට තබා ගන්න'
        },
        'scaffold-feature': {
          body: '[feature] මුල සිට අගට සැකසින්න: දත්ත ආකෘතිය, ඇතුල්වීමේ ලක්ෂ්‍යය, පරීක්ෂණ සහ ලේඛන. ඔබ නිර්මාණය කරන සෑම ගොනුවකටම නමක් දෙන්න.',
          title: 'විශේෂාංගයක් සැකසින්න'
        },
        'write-readme': {
          body: 'මෙම ව්‍යාපෘතිය සඳහා README එකක් ලියන්න: එයින් සිදුවන දේ, එය ක්‍රියාත්මක කරන ආකාරය, එය ක්‍රියා කරන බව සත්‍යාපනය කරන ආකාරය සහ දන්නා සීමාවන්.',
          title: 'README ලියන්න'
        },
        'api-endpoint': {
          body: '[resource] සඳහා endpoint එකක් එක් කරන්න: මාර්ගය, වලංගුකරණය, දෝෂ අවස්ථා සහ එක් එක් අවස්ථාව සඳහා පරීක්ෂණයක්. පවතින රටා අනුගමනය කරන්න.',
          title: 'endpoint එකක් එක් කරන්න'
        },
        'ui-component': {
          body: 'පවතින මූලිකාංග සමඟ [component] ගොඩනගන්න: loading, හිස්, දෝෂ සහ පූර්ණ අවස්ථා, සහ යතුරුපුවරු ප්‍රවේශය.',
          title: 'UI සංරචකයක් ගොඩනගන්න'
        },
        'sample-data': {
          body: '[entity] සඳහා යථාර්ථවාදී සාම්පල දත්ත ජනනය කරන්න: UI එක ඔරොත්තු දිය යුතු අන්ත අවස්ථා නිරූපණය කරන පේළි 20ක්.',
          title: 'සාම්පල දත්ත ජනනය කරන්න'
        },
        'rename-across': {
          body: 'පරීක්ෂණ, ලේඛන සහ වින්‍යාසයන් ඇතුළුව [old name] භාවිතා වන සෑම තැනකම [new name] ලෙස නැවත නම් කරන්න. සංස්කරණය කිරීමට පෙර ලැයිස්තුව පෙන්වන්න.',
          title: 'මුළු කේත පද්ධතිය පුරාම නැවත නම් කරන්න'
        },
        'extract-function': {
          body: '[block] කොටස පරීක්ෂණයක් සහිත නම් කරන ලද ශ්‍රිතයක් (function) ලෙස වෙන් කරන්න. හැසිරීම නොවෙනස්ව තබා ගන්න සහ එම නම නිවැරදි වන්නේ ඇයිදැයි පවසන්න.',
          title: 'ශ්‍රිතයක් වෙන් කරන්න'
        },
        'migrate-api': {
          body: '[call site] කොටස [new API] වෙත සංක්‍රමණය කරන්න. හැසිරීම් වල ඇති සෑම වෙනසක්ම ලැයිස්තුගත කර ඒ සෑම එකක් සඳහාම පරීක්ෂණයක් ඇතුළත් කරන්න.',
          title: 'නව API වෙත සංක්‍රමණය කරන්න'
        },
        'update-deps': {
          body: '[dependency] නවතම ගැළපෙන සංස්කරණයට යාවත්කාලීන කරන්න, පරීක්ෂණ ක්‍රියාත්මක කරන්න, සහ බිඳ වැටුණු දේ සහ එය නිවැරදි කළ ආකාරය වාර්තා කරන්න.',
          title: 'Dependencies යාවත්කාලීන කරන්න'
        },
        'format-pass': {
          body: 'ඊළඟ සැබෑ වෙනස කියවීමට පහසු වන පරිදි [path] සඳහා formatter එක වෙනම commit එකක් ලෙස ක්‍රියාත්මක කරන්න. වෙනස formatting සඳහා පමණක් බව ඔප්පු කරන්න.',
          title: 'Formatter-only පියවර'
        },
        'tour-codebase': {
          body: 'මෙම කේත පද්ධතිය පිළිබඳ කියවීමේ සංචාරයක් ලබා දෙන්න: එය වැඩිපුරම පැහැදිලි කරන ගොනු පහ, නිවැරදි අනුපිළිවෙලින්, එක් එක් ගොනුව සඳහා එක් වාක්‍යයකින්.',
          title: 'කේත පද්ධතිය සංචාරය කරන්න'
        },
        'teach-concept': {
          body: '[related thing] ගැන මා දැනට දන්නා දේ ඇසුරින් [concept] සංකල්පය මට උගන්වන්න, එක් ප්‍රායෝගික උදාහරණයක් සහ එක් පොදු වැරදීමක් සමඟ.',
          title: 'සංකල්පය උගන්වන්න'
        },
        'trace-dataflow': {
          body: '[value] පද්ධතියට ඇතුළු වන තැන සිට එය ගබඩා කර පෙන්වන තැන දක්වා ලුහුබඳින්න. සෑම පියවරක්ම ගොනුව සහ ශ්‍රිතය අනුව නම් කරන්න.',
          title: 'දත්ත ප්‍රවාහය ලුහුබඳින්න'
        },
        'quiz-me': {
          body: '[topic] පිළිබඳව ක්‍රමයෙන් අපහසු වන ප්‍රශ්න පහකින් මගෙන් ප්‍රශ්න විමසන්න, පසුව මා අතින් වැරදුණු ප්‍රශ්න පැහැදිලි කරන්න.',
          title: 'මාගෙන් ප්‍රශ්න විමසන්න'
        },
        'reading-list': {
          body: '[topic] පිළිබඳ කෙටි කියවීමේ ලැයිස්තුවක් ලබා දෙන්න: ප්‍රාථමික මූලාශ්‍ර පළමුව, එක් එක් මූලාශ්‍රයෙන් පිළිතුරු සපයන දේ සහ නොසපයන දේ සඳහන් කරන්න.',
          title: 'කියවීමේ ලැයිස්තුවක් සකසන්න'
        },
        'profile-hotpath': {
          body: '[path or function] ප්‍රොෆයිල් (profile) කර වැඩිම පිරිවැයක් යන ස්ථාන තුන අංක සමඟ නම් කරන්න. මිනුම නැවත තහවුරු කරන තෙක් කිසිවක් වෙනස් නොකරන්න.',
          title: 'Hot path එක ප්‍රොෆයිල් කරන්න'
        },
        'reduce-tokens': {
          body: 'පිළිතුර වෙනස් කරන කොටස් ඉවත් නොකර [prompt or request] හි ටෝකන් පිරිවැය අඩුවෙන් කරන්න. පෙර සහ පසු තත්ත්වයන් පෙන්වන්න.',
          title: 'ටෝකන් පිරිවැය අඩු කරන්න'
        },
        'cache-plan': {
          body: '[call] සඳහා cache එක නිර්මාණය කරන්න: යතුර (key), අවලංගු කිරීම (invalidation), පරණ දත්ත ලැබීමේ අවදානම සහ පරණ දත්ත කියවීමක් සිදු නොවන බව ඔප්පු කරන පරීක්ෂණය ඇතුළත් කරන්න.',
          title: 'කැෂ් එකතු කරන්න'
        },
        'query-tuning': {
          body: '[query] වේගවත් කර, සැලැස්ම පෙර හා පසු පෙන්වන්න. සැලැස්ම වෙනස් නොවන්නේ නම්, එය කියා නවත්වන්න.',
          title: 'සඳුන සකස් කරන්න'
        },
        'bundle-size': {
          body: '[bundle] [size] වර්ධනය කළේ කුමක්ද, හැසිරීම වෙනස් නොකර එය ඉවත් කරන්න. ප්‍රමාණ වෙනස සනාථ කරන්න.',
          title: 'බන්ඩල් කුඩා කරන්න'
        },
        'set-tone': {
          body: 'ඊළඟට [tone, e.g. blunt and short] ලෙස පිළිතුරු දෙන්න. කේතය සහ commit-වල ඉංග්‍රීසි භාවිතා කරන්න.',
          title: 'සුරුව සකසන්න'
        },
        'set-format': {
          body: 'ප්‍රථමයෙන් ප්‍රතිඵලය ලබා දෙන්න, පසුව උපරිම තුන් පේළි සහාය. පෙරකථනයක් නැත, අවසන් සාරාංශයක් නැත.',
          title: 'පිළිතුරු ආකෘතිය සකසන්න'
        },
        'define-boundaries': {
          body: 'මෙම ව්‍යාපෘතිය සඳහා මෙම නීති මතක තබා ගන්න: සෑම විටම [do this] කරන්න, කිසිදා [do that] නොකරන්න. නැවත අසන්නෙ නැත.',
          title: 'do සහ do not නියම කරන්න'
        },
        'remember-context': {
          body: 'මෙය ස්ථිර පසුබැසීමක් ලෙස සුරකින්න: [fact]. අනාගත සැසියවල භාවිතා කරන්න, අසන්නෙ නැත.',
          title: 'මෙම පසුබැසීම මතක තබා ගන්න'
        },
        'explain-my-style': {
          body: 'මගේ අවසන් පණිවිඩ කියවන්න, මගේ වැඩ කිරීමේ රටාව පහක් ලෙස විස්තර කරන්න, පසුව ඒකට ගැළපීමට ඔබට වෙනස් කළ යුතුය කියන්න.',
          title: 'මගේ රටාව කියවන්න'
        },
        'release-checklist': {
          body: '[version] සඳහා නිකුත් කිරීමේ පරීක්ෂණ ලැයිස්තුව ලියන්න: සත්‍යාපිතය, යවන ලද, ප්‍රකාශිතය, සහ පසුපසට ආපසු යන ක්‍රියාකාරකම.',
          title: 'නිකුත් කිරීමේ පරීක්ෂණ ලැයිස්තුව'
        },
        'migration-plan': {
          body: '[change] සඳහා මයිග්‍රේෂන් සැලැස්ම ලියන්න: පියවර අනුක්‍රම, ආරක්ෂිතව දෙවරක් ක්‍රියාත්මක වන දේ, සහ සෑම අදියරක්ම සනාථ කරන ආකාරය.',
          title: 'මයිග්‍රේෂන් සැලැස්ම'
        },
        'test-plan': {
          body: '[feature] සඳහා පරීක්ෂණ සැලැස්ම ලියන්න: වැදගත්ම නඩත්තු, එක් එක් පරීක්ෂණයක්, සහ මුලින් ලියන පරීක්ෂණය.',
          title: 'පරීක්ෂණ සැලැස්ම'
        },
        'risk-register': {
          body: '[plan] හි අවදානම් ලැයිස්තුගත කරන්න: සම්භාව්‍යතාව, බලපෑම, සහ සෑම එකකටම වියදම් අඩු මුල් පණිවිඩ.',
          title: 'අවදානම් ලේඛනය'
        },
        'rollback-plan': {
          body: '[change] සඳහා පසුපසට ආපසු යන සැලැස්ම ලියන්න: නිරවද්‍ය පියවර, රැකවරණය කළ යුතු දත්ත, සහ ආපසු යන ක්‍රියාවලිය සනාථ කරන ආකාරය.',
          title: 'පසුපසට ආපසු යන සැලැස්ම'
        },
        'debug-repro': {
          body: '[bug] හි කුඩාම ප්‍රතිනිර්මාණය සාදා එය අසාර්ථක වන ආකාරය පෙන්වන්න. ප්‍රතිනිර්මාණය විශ්වාසදායක වන තුරු නිවැරදි කිරීමක් නොකරන්න.',
          title: 'ප්‍රතිනිර්මාණයක් සාදන්න'
        },
        'read-stacktrace': {
          body: 'මෙම ස්ටැක් ට්‍රේස් කියවා, අපට අයත් පළමු ෆ්‍රේමය නම් කර, එම අවස්ථාවේදී කේතය කුමන තත්ත්වයක තිබුණිද යන්න කියන්න.',
          title: 'ස්ටැක් ට්‍රේස් කියවන්න'
        },
        'flaky-test': {
          body: '[test] අස්ථිර වන්නේ ඇයිදැයි සොයන්න: එය කාලය, හවුල් තත්ත්වය හෝ පරිසරය නිසාද? සාක්ෂි වාර්තා කර, පසුව හේතුව නිවැරදි කරන්න.',
          title: 'අස්ථිර පරීක්ෂණයක් දමනය කරන්න'
        },
        'env-diff': {
          body: '[thing] ක්‍රියා කරන පරිසරය එය අසාර්ථක වන පරිසරය සමඟ සසඳන්න: අනුවාද, මාර්ග, පරිසර විචල්‍ය, අවසර.',
          title: 'පරිසර සසඳන්න'
        },
        'recover-state': {
          body: 'මෙම තත්ත්වය බිඳී ඇත: [symptom]. තවමත් නිරුපද්‍රිතව ඇත්තේ කුමක්දැයි තීරණය කර, එය උපස්ථ කර, පසුව සත්‍යාපනය කළ හැකි එක් පියවරක් බැගින් අලුත්වැඩියා කරන්න.',
          title: 'බිඳුණු තත්ත්වයක් යථා තත්ත්වයට පත් කරන්න'
        }
      }
    }
  },
  statusStack: {
    agents: 'නියෝජිතයන්',
    running: 'ක්‍රියාත්මක වෙමින්',
    stop: 'නවත්වන්න',
    dismiss: 'ඉවත් කරන්න',
    coding: {
      title: 'වැඩ කරන වෘක්ෂය',
      noBranch: 'ශාඛාවක් නැත',
      detached: 'වෙන්වූ',
      clean: 'පිරිසිදු',
      review: 'සමාලෝචනය',
      close: 'වසන්න',
      openChanges: 'වෙනස්කම් විවෘත කරන්න',
      openFile: 'ගොනුව විවෘත කරන්න',
      stage: 'ස්ටේජ් කරන්න',
      unstage: 'ස්ටේජ් ඉවත් කරන්න',
      stageAll: 'සියල්ල ස්ටේජ් කරන්න',
      viewAsTree: 'ගස් ලෙස බලන්න',
      viewAsList: 'ලැයිස්තුවක් ලෙස බලන්න',
      revert: 'ආපසු හරවන්න',
      revertAll: 'සියල්ල ආපසු හරවන්න',
      revertConfirm: 'මෙම ගොනුවේ වෙනස්කම් ඉවතලා එය කමිට් කළ තත්ත්වයට ප්‍රතිසාධනය කරන්නද? මෙය ආපසු හැරවිය නොහැක.',
      revertAllConfirm: 'සියලු වෙනස්කම් ඉවතලා ගොනු කමිට් කළ තත්ත්වයට ප්‍රතිසාධනය කරන්නද? මෙය ආපසු හැරවිය නොහැක.',
      staged: 'ස්ටේජ් කළ',
      noChanges: 'වෙනස්කම් නැත',
      notRepo: 'git ගබඩාවක් නොවේ',
      noDiff: 'පෙන්වීමට වෙනසක් නැත',
      scopeUncommitted: 'කමිට් නොකළ',
      scopeBranch: 'ශාඛාව',
      scopeLastTurn: 'අවසන් වාරය',
      commit: 'කමිට්',
      commitAndPush: 'කමිට් සහ Push',
      generateCommitMessage: 'කමිට් පණිවිඩයක් සාදන්න',
      stopGenerating: 'සෑදීම නවත්වන්න',
      createPr: 'PR සාදන්න',
      openPr: 'PR විවෘත කරන්න',
      ghMissing: 'PR විවෘත කිරීමට GitHub CLI (gh) ස්ථාපනය කර පුරනය වන්න',
      agentShip: 'OpenAmer හට PR විවෘත කරන්නට කියන්න',
      agentShipPrompt:
        'වත්මන් වෙනස්කම් සමාලෝචනය කර, පැහැදිලි conventional-commit පණිවිඩයක් සමඟ කමිට් කර, ශාඛාව push කර, pull request එකක් විවෘත කරන්න.',
      newBranch: 'නව ශාඛාව',
      worktrees: 'Worktree ස්ථාන',
      commitPlaceholder: 'පණිවිඩය (âŒ˜â†µ ඉදිරිපත් කිරීමට)',
      changed: count => `${count} වෙනස් විය`,
      ahead: count => `${count}ක් ඉදිරියෙන්`,
      behind: count => `${count}ක් පසුපසින්`,
      branchOffFrom: base => `${base} වෙතින් නව ශාඛාවක්`,
      switchTo: branch => `${branch} වෙත මාරු වන්න`,
      switchFailed: branch => `${branch} වෙත මාරු විය නොහැකි විය`
    },
    background: count => `${count} පසුබිම`,
    subagents: count => `${count} උප නියෝජිතයා${count === 1 ? '' : 's'}`,
    todos: (done, total) => `කාර්යයන් ${done}/${total}`,
    exit: code => `පිටවන්න ${code}`
  },
  updates: {
    stages: {
      restart: 'OpenAmer නැවත ආරම්භ කරමින්…',
      done: 'යාවත්කාලීනය සම්පූර්ණයි',
      manual: 'ඔබේ ටර්මිනලයෙන් යාවත්කාලීන කරන්න',
      guiSkew: 'ඩෙස්ක්ටොප් යෙදුම යාවත්කාලීන කරන්න',
      error: 'යාවත්කාලීන කිරීම විරාමිතයි',
      idle: 'සූදානම් වෙමින්…',
      prepare: 'සූදානම් වෙමින්…',
      fetch: 'බාගනිමින්…',
      pull: 'පාහේ අවසන්…',
      pydeps: 'අවසන් කරමින්…',
      update: 'OpenAmer යාවත්කාලීන කරමින්…',
      rebuild: 'ඩෙස්ක්ටොප් යෙදුම නැවත ගොඩනගමින්…'
    },
    checking: 'යාවත්කාලීන සොයමින්…',
    checkFailedTitle: 'යාවත්කාලීන පරීක්ෂා කිරීමට නොහැකි විය',
    tryAgain: 'නැවත උත්සාහ කරන්න',
    notAvailableTitle: 'යාවත්කාලීනය නොමැත',
    unsupportedMessage: 'මෙම OpenAmer අනුවාදයට යෙදුම තුළින් තමන්ම යාවත්කාලීන කරගත නොහැක.',
    connectionRetry: 'ඔබේ සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
    latestBody: 'ඔබ භාවිතා කරන්නේ නවතම අනුවාදයයි.',
    latestBodyBackend: 'බැක්එන්ඩ් නවතම අනුවාදය ධාවනය කරයි.',
    allSetTitle: 'සියල්ල සූදානම්',
    availableTitle: 'නව යාවත්කාලීනයක් තිබේ',
    availableBody: 'OpenAmer හි නව අනුවාදයක් ස්ථාපනයට සූදානම්.',
    availableTitleBackend: 'බැක්එන්ඩ් යාවත්කාලීනයක් තිබේ',
    availableBodyBackend: 'සම්බන්ධිත OpenAmer බැක්එන්ඩ් හි නව අනුවාදයක් ස්ථාපනයට සූදානම්.',
    availableBodyNoChangelog: 'නව අනුවාදයක් සූදානම්. මෙම ස්ථාපන වර්ගයට නිකුතු සටහන් නොමැත.',
    updateNow: 'දැන් යාවත්කාලීන කරන්න',
    maybeLater: 'පසුව බලමු',
    manualTitle: 'ඔබේ ටර්මිනලයෙන් යාවත්කාලීන කරන්න',
    manualBody:
      'ඔබ OpenAmer විධාන රේඛාවෙන් ස්ථාපනය කළා, ඒ නිසා යාවත්කාලීන කිරීම් ද එහි ක්‍රියාත්මක වේ. මෙය ඔබේ ටර්මිනලයට අලවන්න:',
    manualPickedUp: 'ඊළඟ වතාවේ OpenAmer ආරම්භ කරන විට එය නව අනුවාදය ලබාගනී.',
    guiSkewTitle: 'ඩෙස්ක්ටොප් යෙදුම යාවත්කාලීන කරන්න',
    guiSkewBody:
      'බැක්එන්ඩ් යාවත්කාලීන කළා, නමුත් මෙම ඩෙස්ක්ටොප් යෙදුම් පැකේජය වෙනස් වී නැත. ගැළපෙන පරිදි OpenAmer ඩෙස්ක්ටොප් යෙදුම (ඔබේ AppImage / .deb / .rpm) යාවත්කාලීන කරන්න හෝ නැවත ස්ථාපනය කරන්න.',
    copy: 'පිටපත් කරන්න',
    copied: 'පිටපත් කළා',
    done: 'අවසන්',
    applyingBody:
      'OpenAmer යාවත්කාලීනකරු තමන්ගේම කවුළුවකින් පාලනය ගනී, අවසන් වූ පසු OpenAmer ස්වයංක්‍රීයව නැවත විවෘත කරයි. යාවත්කාලීන වන අතරතුර කරුණාකර ඔබම OpenAmer නැවත විවෘත නොකරන්න.',
    applyingBodyBackend:
      'දුරස්ථ බැක්එන්ඩ් යාවත්කාලීනය යොදමින් සිටින අතර නැවත ආරම්භ වේ. එය නැවත පැමිණි විට OpenAmer ස්වයංක්‍රීයව නැවත සම්බන්ධ වේ.',
    applyingClose: 'යාවත්කාලීනය ක්‍රියාත්මක වන අතරතුර මෙම කවුළුව වැසේ, පසුව OpenAmer තමන්ම නැවත විවෘත වේ.',
    errorTitle: 'යාවත්කාලීනය අවසන් නොවීය',
    errorBody: 'කිසිම කරදරයක් නැහැ — කිසිවක් නැති වී නැත. ඔබට දැන් නැවත උත්සාහ කළ හැක.',
    notNow: 'දැන් නොවේ',
    applyStatus: {
      preparing: 'බැක්එන්ඩ් යාවත්කාලීන කරමින්…',
      pulling: 'බැක්එන්ඩ් යාවත්කාලීන වෙමින්…',
      restarting: 'යාවත්කාලීනය පූරණය කිරීමට බැක්එන්ඩ් නැවත ආරම්භ වෙමින්…',
      notAvailable: 'මෙම බැක්එන්ඩ් සඳහා යාවත්කාලීනය නොමැත.',
      failed: 'බැක්එන්ඩ් යාවත්කාලීනය අසාර්ථක විය.',
      noReturn: 'Backend නැවත online වුණේ නැහැ. Update එක සම්පූර්ණ නොවන්නට ඇත — backend host එක පරීක්ෂා කරන්න.'
    },
    appErrors: {
      updateLocked:
        'Update එක නතර කළා: තවත් OpenAmer කවුළුවක් හෝ openamer ධාවනය වන ටර්මිනලයක් මෙම ස්ථාපනය විවෘතව තබා ඇත. එය වසා නැවත උත්සාහ කරන්න.',
      updateFailed: 'Update එක සම්පූර්ණ වුණේ නැහැ. කිසිවක් නැති වී නැත — දැන් නැවත උත්සාහ කළ හැක.'
    },
    moreChanges: count => `+ තවත් වෙනස්කම් ${count}${count === 1 ? '' : 's'} ඇතුළත් කර ඇත.`
  },
  install: {
    stageStates: {
      pending: 'පොරොත්තුවෙන්',
      running: 'ස්ථාපනය වෙමින්',
      succeeded: 'අවසන්',
      skipped: 'මඟ හැරියා',
      failed: 'අසාර්ථක'
    },
    oneTimeTitle: 'OpenAmer සඳහා එක් වරක් ස්ථාපනයක් අවශ්‍යයි',
    installCommand: 'ස්ථාපන විධානය',
    copyCommand: 'විධානය පිටපත් කරන්න',
    viewDocs: 'ස්ථාපන ලේඛන බලන්න',
    installTo: 'ස්ථාපනය වන්නේ',
    retryAfterRun: 'මම එය ධාවනය කළා -- නැවත උත්සාහ කරන්න',
    setupChoiceTitle: 'OpenAmer Desktop සකසන්න',
    setupChoiceDesc:
      'ඔබ දැනටමත් ධාවනය කරන OpenAmer ගේට්වේ එකකට මෙම යෙදුම සම්බන්ධ කරන්න, නැතිනම් මෙම පරිගණකයේ OpenAmer දේශීයව ස්ථාපනය කරන්න.',
    connectExistingTitle: 'පවතින OpenAmer වෙත සම්බන්ධ වන්න',
    connectExistingShort: 'පවතින එක සම්බන්ධ කරන්න',
    connectExistingDesc:
      'සැසි ටෝකනයක් හෝ බ්‍රවුසර පිවිසුමක් සමඟ දුරස්ථ backend එකක් භාවිත කරන්න. දේශීය ස්ථාපනයක් ආරම්භ නොවේ.',
    installLocalTitle: 'OpenAmer දේශීයව ස්ථාපනය කරන්න',
    installLocalDesc: 'OpenAmer බාගන්න, එහි Python පරිසරය සාදන්න, සහ මෙම පරිගණකයේ backend ධාවනය කරන්න.',
    localStartUnavailable: 'දේශීය ස්ථාපනය ආරම්භ කළ නොහැකි විය. OpenAmer Desktop නැවත අරඹා නැවත උත්සාහ කරන්න.',
    remoteSetupTitle: 'පවතින OpenAmer වෙත සම්බන්ධ වන්න',
    remoteSetupDesc:
      'ඔබේ ගේට්වේ URL ඇතුළත් කරන්න. OpenAmer Desktop මගින් token එකක් අවශ්‍යද නැතහොත් බ්‍රව්සරයෙන් පිවිසීම අවශ්‍යද යන්න හඳුනා ගනී.',
    remoteUrlTitle: 'ගේට්වේ URL',
    remoteUrlDesc: 'දුරස්ථ විට https:// ඇතුළුව OpenAmer ගේට්වේයේ මූලික URL භාවිත කරන්න.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ගේට්වේ සත්‍යාපනය හඳුනා ගනිමින්...',
    probeError: 'එම OpenAmer ගේට්වේ වෙත ළඟා විය නොහැකි විය.',
    identityProvider: 'ඔබේ අනන්‍යතා සපයන්නා',
    authTitle: 'සත්‍යාපනය',
    authSignedIn: 'බ්‍රව්සර පිවිසීම සම්පූර්ණයි.',
    connected: 'සම්බන්ධයි',
    signIn: 'පිවිසෙන්න',
    enterUrlFirst: 'පළමුව ගේට්වේ URL එකක් ඇතුළත් කරන්න.',
    signInIncomplete: 'සත්‍යාපනය සම්පූර්ණ වීමට පෙර පිවිසුම් කවුළුව වැසී ගියේය.',
    tokenTitle: 'සැසි ටෝකනය',
    tokenDesc: 'දුරස්ථ ගේට්වේ .env ගොනුවෙන් සැසි ටෝකනය අලවන්න.',
    pasteSessionToken: 'සැසි ටෝකනය අලවන්න',
    incompleteSignInTest: 'මෙම OAuth-ආරක්ෂිත ගේට්වේ පරීක්ෂා කිරීමට පෙර පිවිසෙන්න.',
    incompleteTokenTest: 'මෙම ගේට්වේ පරීක්ෂා කිරීමට පෙර සැසි ටෝකනයක් ඇතුළත් කරන්න.',
    testConnection: 'සම්බන්ධතාව පරීක්ෂා කරන්න',
    applyRemote: 'යොදන්න සහ නැවත සම්බන්ධ වන්න',
    backToSetup: 'ආපසු',
    failedTitle: 'ස්ථාපනය අසාර්ථක විය',
    settingUpTitle: 'OpenAmer Agent සකසමින්',
    finishingTitle: 'අවසන් කරමින්',
    failedDesc:
      'ස්ථාපන පියවරක් අසාර්ථක විය. Windows තුළ, තවත් OpenAmer CLI හෝ ඩෙස්ක්ටොප් අවස්ථාවක් ක්‍රියාත්මක වන්නේ නම් මෙය සිදු විය හැක. ක්‍රියාත්මක වන සියලුම OpenAmer අවස්ථා නවත්වා නැවත උත්සාහ කරන්න. සම්පූර්ණ පිටපත සඳහා පහත විස්තර හෝ ඩෙස්ක්ටොප් ලොගය පරීක්ෂා කරන්න.',
    activeDesc:
      'මෙය එක් වරක් සිදු කරන සැකසුමකි. OpenAmer ස්ථාපකය පරායත්තතා බාගත කර ඔබේ යන්ත්‍රය වින්‍යාස කරමින් සිටී. පසුව ආරම්භ කිරීම්වලදී මෙම පියවර මඟ හරිනු ඇත.',
    fetchingManifest: 'ස්ථාපක මැනිෆෙස්ටය ලබා ගනිමින්...',
    error: 'දෝෂය',
    hideOutput: 'ස්ථාපක ප්‍රතිදානය සඟවන්න',
    showOutput: 'ස්ථාපක ප්‍රතිදානය පෙන්වන්න',
    noOutput: 'තවම ප්‍රතිදානයක් නැත.',
    cancelling: 'අවලංගු කරමින්...',
    cancelInstall: 'ස්ථාපනය අවලංගු කරන්න',
    transcriptSaved: 'සම්පූර්ණ පිටපත සුරකින ලද්දේ',
    copiedOutput: 'පිටපත් කරන ලදි!',
    copyOutput: 'ප්‍රතිදානය පිටපත් කරන්න',
    reloadRetry: 'නැවත පූරණය කර නැවත උත්සාහ කරන්න',
    unsupportedDesc: platform =>
      `පළමු වරට දියත් කිරීමේදී ස්වයංක්‍රීයව ස්ථාපනය කිරීම තවමත් ${platform} මත ලබා ගත නොහැක. පර්යන්තය විවෘත කර පහත විධානය ක්‍රියාත්මක කරන්න. ඉන්පසු මෙම යෙදුම නැවත දියත් කරන්න. ඊළඟ දියත් කිරීම්වලදී මෙම පියවර මඟ හරිනු ඇත.`,
    authNeedsOauth: provider => `මෙම ද්වාරය පරීක්ෂා කිරීමට පෙර ${provider} සමඟ පුරනය වන්න.`,
    signInWith: provider => `${provider} සමඟ පුරනය වන්න`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} වෙත සම්බන්ධ විය.`,
    progress: (completed, total) => `${completed}/${total} පියවර සම්පූර්ණයි`,
    currentStage: stage => ` -- දැන්: ${stage}`,
    lines: count => `පේළි ${count}${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'OpenAmer ඒජන්ට් සමඟ ඔබව සකසා ගනිමු',
    headerDesc: 'කතාබහ අරඹීමට ආකෘති සැපයුම්කරුවෙකු සම්බන්ධ කරන්න. බොහෝ විකල්ප සඳහා එක් ක්ලික් එකක් පමණි.',
    preparingInstall: 'OpenAmer ස්ථාපනය අවසන් කරමින් සිටී. පළමු ධාවනයේදී මෙය සාමාන්‍යයෙන් විනාඩියකට අඩු කාලයක් ගනී.',
    starting: 'OpenAmer ආරම්භ කරමින්…',
    lookingUpProviders: 'සැපයුම්කරුවන් සොයමින්...',
    collapse: 'හකුළන්න',
    otherProviders: 'වෙනත් සැපයුම්කරුවන්',
    haveApiKey: 'මට API යතුරක් ඇත',
    chooseLater: 'මම පසුව සැපයුම්කරුවෙකු තෝරා ගන්නම්',
    recommended: 'නිර්දේශිත',
    connected: 'සම්බන්ධයි',
    featuredPitch: 'එක් දායකත්වයක්, ප්‍රමුඛ ආකෘති 300+ — OpenAmer ක්‍රියාත්මක කිරීමට නිර්දේශිත ක්‍රමය',
    fireworksPitch: 'සෘජු ආකෘති API — Fireworks සත්කාරක ප්‍රමුඛ ආකෘති',
    openRouterPitch: 'එක් යතුරක්, ආකෘති සියගණනක් — ශක්තිමත් පෙරනිමියක්',
    apiKeyOptions: {
      fireworks: {
        short: 'සෘජු ආකෘති API',
        description: 'Fireworks AI විසින් සත්කාරකත්වය දෙන ආකෘති සඳහා සෘජු ප්‍රවේශය.'
      },
      openrouter: {
        short: 'එක් යතුරක්, බොහෝ ආකෘති',
        description: 'එක් යතුරක් පිටුපස ආකෘති සියගණනක් සත්කාරකත්වය දෙයි. නව ස්ථාපන සඳහා හොඳ පෙරනිමියකි.'
      },
      openai: {
        short: 'GPT පන්තියේ ආකෘති',
        description: 'OpenAI ආකෘති සඳහා සෘජු ප්‍රවේශය.'
      },
      gemini: {
        short: 'Gemini ආකෘති',
        description: 'Google Gemini ආකෘතිවලට සෘජු ප්‍රවේශය.'
      },
      xai: {
        short: 'Grok ආකෘති',
        description: 'xAI Grok ආකෘතිවලට සෘජු ප්‍රවේශය.'
      },
      local: {
        short: 'ස්වයං සත්කාරක',
        description:
          'OpenAmer එක දේශීය හෝ ස්වයං සත්කාරක OpenAI-අනුකූල endpoint එකකට යොමු කරන්න (vLLM, llama.cpp, Ollama, ආදිය).'
      }
    },
    backToSignIn: 'පුරනය වීමට ආපසු',
    getKey: 'යතුරක් ලබා ගන්න',
    replaceCurrent: 'වත්මන් අගය ප්‍රතිස්ථාපනය කරන්න',
    pasteApiKey: 'API යතුර අලවන්න',
    localApiKeyPlaceholder: 'API යතුර (විකල්ප — ඔබේ endpoint එකට එකක් අවශ්‍ය නම් පමණි)',
    couldNotSave: 'අක්තපත්‍රය සුරැකීමට නොහැකි විය.',
    connecting: 'සම්බන්ධ වෙමින්',
    update: 'යාවත්කාලීන කරන්න',
    flowSubtitles: {
      pkce: 'පුරනය වීමට ඔබේ බ්‍රවුසරය විවෘත කරයි, පසුව මෙහි දිගටම කරගෙන යයි',
      device_code: 'ඔබේ බ්‍රවුසරයේ සත්‍යාපන පිටුවක් විවෘත කරයි — OpenAmer ස්වයංක්‍රීයව සම්බන්ධ වේ',
      external: 'ඔබේ ටර්මිනලයේ එක් වරක් පුරනය වන්න, පසුව චැට් වෙත නැවත එන්න'
    },
    signInFailed: 'පුරනය වීම අසාර්ථක විය. නැවත උත්සාහ කරන්න.',
    pickDifferentProvider: 'වෙනත් සැපයුම්කරුවෙකු තෝරන්න',
    authorizeThere: 'එහිදී OpenAmer අවසර දෙන්න.',
    copyAuthCode: 'අවසර කේතය පිටපත් කර පහත අලවන්න.',
    pasteAuthCode: 'අවසර කේතය අලවන්න',
    reopenAuthPage: 'අවසර පිටුව නැවත විවෘත කරන්න',
    reopenSignInPage: 'පිවිසුම් පිටුව නැවත විවෘත කරන්න',
    waitingAuthorize: 'ඔබ අවසර දෙන තුරු රැඳී සිටී...',
    signedIn: 'මම පිවිසී ඇත',
    reopenVerification: 'සත්‍යාපන පිටුව නැවත විවෘත කරන්න',
    copy: 'පිටපත් කරන්න',
    defaultModel: 'පෙරනිමි ආකෘතිය',
    freeTier: 'නොමිලේ මට්ටම',
    pro: 'ප්‍රෝ',
    free: 'නොමිලේ',
    change: 'වෙනස් කරන්න',
    startChatting: 'ආරම්භ කරන්න',
    startingSignIn: provider => `${provider} සඳහා පුරනය වීම අරඹමින්...`,
    verifyingCode: provider => `${provider} සමඟ ඔබේ කේතය තහවුරු කරමින්...`,
    connectedProvider: provider => `${provider} සම්බන්ධ විය`,
    connectedPicking: provider => `${provider} සම්බන්ධ විය. පෙරනිමි ආකෘතියක් තෝරමින්...`,
    signInWith: provider => `${provider} සමඟ පුරනය වන්න`,
    openedBrowser: provider => `අපි ඔබේ බ්‍රවුසරයේ ${provider} විවෘත කළෙමු.`,
    autoBrowser: provider =>
      `අපි ඔබේ බ්‍රවුසරයේ ${provider} විවෘත කළෙමු. එහි OpenAmer වෙත අවසර දෙන්න. ඔබ ස්වයංක්‍රීයව සම්බන්ධ වනු ඇත — කිසිවක් පිටපත් කිරීමට හෝ ඇලවීමට අවශ්‍ය නැත.`,
    externalPending: provider =>
      `${provider} එහිම CLI හරහා පුරනය වේ. මෙම විධානය අග්‍රයක ධාවනය කර, ආපසු පැමිණ "මම පුරනය වුණා" තෝරන්න:`,
    deviceCodeOpened: provider => `අපි ඔබේ බ්‍රවුසරයේ ${provider} විවෘත කළෙමු. එහි මෙම කේතය ඇතුළත් කරන්න:`,
    price: (input, output) => `ටෝකන මිලියනයකට ආදානය ${input} / ප්‍රතිදානය ${output}`,
    docs: provider => `${provider} ලේඛන`
  },
  modelPicker: {
    title: 'ආකෘතිය මාරු කරන්න',
    current: 'වත්මන්:',
    unknown: '(නොදන්නා)',
    search: 'සැපයුම්කරුවන් සහ ආකෘති පෙරහන් කරන්න...',
    noModels: 'ආකෘති හමු නොවීය.',
    addProvider: 'සැපයුම්කරු එකතු කරන්න',
    loadFailed: 'මාදිලි පූරණය කළ නොහැක',
    noAuthenticatedProviders: 'සත්‍යාපිත සැපයුම්කරුවන් නොමැත.',
    pro: 'ප්‍රෝ',
    proNeedsSubscription: 'ප්‍රෝ මාදිලි සඳහා ගෙවන OpenAmer දායකත්වයක් අවශ්‍ය වේ.',
    free: 'නොමිලේ',
    freeTier: 'නොමිලේ ස්තරය',
    priceTitle: 'ටෝකන මිලියනයකට ආදාන / ප්‍රතිදාන මිල',
    wasPrice: 'විය'
  },
  modelVisibility: {
    title: 'මාදිලි',
    search: 'මාදිලි සොයන්න',
    noAuthenticatedProviders: 'සත්‍යාපිත සැපයුම්කරුවන් නොමැත.',
    addProvider: 'සැපයුම්කරු එක් කරන්න…'
  },
  shell: {
    windowControls: 'කවුළු පාලන',
    paneControls: 'පැනල පාලන',
    appControls: 'යෙදුම් පාලන',
    modelMenu: {
      search: 'මාදිලි සොයන්න',
      noModels: 'මාදිලි හමු නොවිණි',
      editModels: 'මාදිලි සංස්කරණය…',
      refreshModels: 'මාදිලි නැවුම් කරන්න',
      fast: 'වේගවත්'
    },
    modelOptions: {
      noOptions: 'මෙම මාදිලියට විකල්ප නැත',
      options: 'විකල්ප',
      thinking: 'සිතීම',
      fast: 'වේගවත්',
      effort: 'ප්‍රයත්නය',
      minimal: 'අවම',
      low: 'අඩු',
      medium: 'මධ්‍යම',
      high: 'ඉහළ',
      xhigh: 'අති ඉහළ',
      max: 'උපරිම',
      ultra: 'අල්ට්‍රා',
      updateFailed: 'මාදිලියේ විකල්පය යාවත්කාලීන කිරීම අසාර්ථකයි',
      fastFailed: 'වේගවත් මාදිලිය යාවත්කාලීන කිරීම අසාර්ථකයි'
    },
    gatewayMenu: {
      gateway: 'ගේට්වේ',
      connected: 'සම්බන්ධයි',
      connecting: 'සම්බන්ධ වෙමින්',
      offline: 'නොබැඳි',
      inferenceReady: 'අනුමානය සූදානම්',
      inferenceNotReady: 'අනුමානය සූදානම් නැත',
      checkingInference: 'අනුමිතිය පරීක්ෂා කරමින්',
      disconnected: 'විසන්ධියි',
      openSystem: 'පද්ධති පැනලය විවෘත කරන්න',
      recentActivity: 'මෑත ක්‍රියාකාරකම්',
      viewAllLogs: 'සියලු ලොග් බලන්න →',
      messagingPlatforms: 'පණිවිඩ වේදිකා',
      connection: label => `සම්බන්ධතාව: ${label}`
    },
    approvalMode: {
      title: 'අනුමැති මාදිලිය',
      manual: 'අතින්',
      manualDescription: 'අනුමැතිය අවශ්‍ය ක්‍රියාවලට පෙර අසන්න',
      smart: 'බුද්ධිමත්',
      smartDescription: 'ක්‍රියා ස්වයංක්‍රීයව ඇගයා අවශ්‍ය විට අසන්න',
      off: 'අක්‍රීය',
      offDescription: 'අනුමැති විමසීම් නොමැතිව ධාවනය කරන්න',
      ariaLabel: mode => `අනුමැති ප්‍රකාරය: ${mode}`
    },
    statusbar: {
      unknown: 'නොදනී',
      restart: 'නැවත ආරම්භ කරන්න',
      update: 'යාවත්කාලීන කරන්න',
      updateInProgress: 'යාවත්කාලීන වෙමින් පවතී',
      closeCommandCenter: 'අණ මධ්‍යස්ථානය වසන්න',
      openCommandCenter: 'අණ මධ්‍යස්ථානය විවෘත කරන්න',
      showTerminal: 'ටර්මිනලය පෙන්වන්න',
      hideTerminal: 'ටර්මිනලය සඟවන්න',
      gateway: 'ද්වාරය',
      gatewayReady: 'සූදානම්',
      gatewayNeedsSetup: 'සැකසුම් අවශ්‍යයි',
      gatewayChecking: 'පරීක්ෂා කරමින්',
      gatewayConnecting: 'සම්බන්ධ වෙමින්',
      gatewayOffline: 'නොබැඳි',
      gatewayRestarting: 'නැවත ආරම්භ වෙමින්…',
      gatewayTitle: 'OpenAmer අනුමාන ද්වාර තත්ත්වය',
      agents: 'නියෝජිතයන්',
      closeAgents: 'නියෝජිතයන් වසන්න',
      openAgents: 'නියෝජිතයන් විවෘත කරන්න',
      cron: 'ක්‍රොන්',
      openCron: 'ක්‍රොන් කාර්යයන් විවෘත කරන්න',
      webhooks: 'වෙබ්හුක්ස්',
      openWebhooks: 'වෙබ්හුක්ස් විවෘත කරන්න',
      starmap: 'මතක ප්‍රස්තාරය',
      openStarmap: 'මතක ප්‍රස්තාරය විවෘත කරන්න',
      turnRunning: 'ක්‍රියාත්මක වෙමින්',
      currentTurnElapsed: 'වත්මන් වාරය ගත වී ඇත',
      contextUsage: 'සන්දර්භ භාවිතය',
      contextUsagePanel: {
        categories: {
          conversation: 'සංවාදය',
          memory: 'මතකය',
          rules: 'රීති',
          skills: 'කුසලතා',
          subagent_definitions: 'උප නියෝජිත අර්ථ දැක්වීම්',
          system_prompt: 'පද්ධති ප්‍රොම්ප්ට්',
          tool_definitions: 'මෙවලම් අර්ථ දැක්වීම්',
          mcp: 'MCP'
        },
        empty: 'තවම සන්දර්භ දත්ත නැත',
        loading: 'විස්තරය පූරණය වෙමින්…',
        title: 'සන්දර්භ භාවිතය',
        percentFull: percent => `${percent}% පිරී ඇත`,
        tokenSummary: (used, max) => `${used} / ${max} ටෝකන`
      },
      openContextUsage: 'සන්දර්භ භාවිත විස්තරය විවෘත කරන්න',
      session: 'සැසිය',
      runtimeSessionElapsed: 'ධාවන සැසියේ ගත වූ වේලාව',
      yoloOn:
        'YOLO සක්‍රීයයි — අනතුරුදායක විධාන ස්වයංක්‍රීයව අනුමත කරමින්. ක්‍රියා විරහිත කිරීමට ක්ලික් කරන්න. Shift+click මගින් එය ගෝලීයව මාරු කරයි.',
      yoloOff:
        'YOLO අක්‍රීයයි — අනතුරුදායක විධාන ස්වයංක්‍රීයව අනුමත කිරීමට ක්ලික් කරන්න. Shift+click මගින් එය ගෝලීයව මාරු කරයි.',
      modelNone: 'නැත',
      noModel: 'මොඩලයක් නැත',
      switchModel: 'මොඩලය මාරු කරන්න',
      openModelPicker: 'මාදිලි තෝරනය විවෘත කරන්න',
      modelPinned: 'ඔබ විසින් පින් කර ඇත; නව කතාබස් සැකසුම් පෙරනිමිය වෙනුවට මෙය භාවිතා කරයි',
      commitsBehind: (count, branch) => `${count} කමිට්${count === 1 ? '' : 's'} කින් ${branch} ට පසුපසින්`,
      desktopVersion: version => `OpenAmer ඩෙස්ක්ටොප් අනුවාදය ${version}`,
      backendVersion: version => `පසුඅන්ත අනුවාදය ${version}`,
      clientLabel: version => `සේවාලාභී අනුවාදය ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `දුරස්ථ: ${host}`,
      connectionCloud: host => `වලාකුළ: ${host}`,
      connectionCloudTooltip: host => `${host} හි OpenAmer වලාකුළට සම්බන්ධයි · කළමනාකරණයට ක්ලික් කරන්න`,
      connectionSshTooltip: host => `SSH හරහා ${host} වෙත සම්බන්ධයි · කළමනාකරණයට ක්ලික් කරන්න`,
      connectionRemoteTooltip: host => `දුරස්ථ පසුපස සේවාවට සම්බන්ධයි ${host} · කළමනාකරණයට ක්ලික් කරන්න`,
      backendLabel: version => `පසුපස සේවා අනුවාදය ${version}`,
      commit: sha => `කමිටය ${sha}`,
      branch: branch => `ශාඛාව ${branch}`,
      subagents: count => `${count} උපනියෝජිත${count === 1 ? '' : 's'}`,
      failed: count => `${count} අසාර්ථකයි`,
      running: count => `${count} ක්‍රියාත්මකයි`,
      modelTitle: (provider, model) => `මාදිලිය · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'දකුණු පැති තීරුව',
    panelsAria: 'දකුණු පැති තීරු පැනල',
    files: 'ගොනු පද්ධතිය',
    terminal: 'ටර්මිනලය',
    noFolderSelected: 'ෆෝල්ඩරයක් තෝරා නැත',
    changeCwdTitle: 'වැඩ කරන ඩිරෙක්ටරිය වෙනස් කරන්න',
    remotePickerTitle: 'දුරස්ථ ෆෝල්ඩරය තෝරන්න',
    remotePickerDescription: 'සම්බන්ධිත බැකෙන්ඩ් එකේ ෆෝල්ඩර පිරික්සන්න.',
    remotePickerSelect: 'ෆෝල්ඩරය තෝරන්න',
    openFolder: 'ෆෝල්ඩරය විවෘත කරන්න',
    refreshTree: 'ට්‍රී නැවුම් කරන්න',
    collapseAll: 'සියලු ෆෝල්ඩර හකුළන්න',
    previewUnavailable: 'පෙරදසුන නොමැත',
    noProjectTitle: 'ව්‍යාපෘතියක් නැත',
    noProjectBody: 'එහි ගොනු පිරික්සීමට සහ වෙනස්කම් සමාලෝචනය කිරීමට ව්‍යාපෘතියක් විවෘත කරන්න.',
    noProjectOpen: 'විවෘත ව්‍යාපෘතියක් නැත',
    noDiffs: 'වෙනස්කම් නැත',
    unreadableTitle: 'කියවිය නොහැකි',
    emptyTitle: 'හිස්',
    emptyBody: 'මෙම ෆෝල්ඩරය හිස්.',
    treeErrorTitle: 'ගොනු ගස් දෝෂය',
    treeErrorBody: 'මෙම ෆෝල්ඩරය පෙන්වීමේදී ගොනු ගසට දෝෂයක් ඇති විය.',
    tryAgain: 'නැවත උත්සාහ කරන්න',
    loadingTree: 'ගොනු ගස පූරණය වෙමින්',
    loadingFiles: 'ගොනු පූරණය වෙමින්',
    terminalHide: 'ටර්මිනලය සඟවන්න',
    terminalsAria: 'ටර්මිනල',
    terminalNew: 'නව ටර්මිනලය',
    terminalCloseOthers: 'අනෙක් ඒවා වසන්න',
    terminalCloseAll: 'සියල්ල වසන්න',
    addToChat: 'කතාබහට එකතු කරන්න',
    folderTip: cwd => `${cwd} — ෆෝල්ඩරය වෙනස් කිරීමට ක්ලික් කරන්න`,
    couldNotPreview: path => `${path} පෙරදසුන් කළ නොහැකි විය`,
    unreadableBody: error => `මෙම ෆෝල්ඩරය කියවිය නොහැකි විය (${error}).`
  },
  preview: {
    tab: 'පෙරදසුන',
    closeOthers: 'අනෙක් ඒවා වසන්න',
    closeToRight: 'දකුණට ඇති ඒවා වසන්න',
    closeAll: 'සියල්ල වසන්න',
    closePane: 'පෙරදසුන පුවරුව වසන්න',
    loading: 'පෙරදසුන පූරණය වෙමින්',
    unavailable: 'පෙරදසුන ලබා ගත නොහැක',
    overwrite: 'උඩින් ලියන්න',
    discardReload: 'අත්හැර නැවත පූරණය කරන්න',
    console: {
      deselect: 'සටහන තේරීම ඉවත් කරන්න',
      select: 'සටහන තෝරන්න',
      copyFailed: 'කොන්සෝල් ප්‍රතිදානය පිටපත් කළ නොහැක',
      copyEntry: 'මෙම සටහන පිටපත් කරන්න',
      sendEntry: 'මෙම සටහන චැට් වෙත යවන්න',
      resize: 'පෙරදසුන් කොන්සෝලය ප්‍රමාණය වෙනස් කරන්න',
      title: 'පෙරදසුන් කොන්සෝලය',
      sendToChat: 'චැට් වෙත යවන්න',
      copySelected: 'තෝරාගත් දේ ක්ලිප්බෝඩ් එකට පිටපත් කරන්න',
      copyAll: 'සියල්ල ක්ලිප්බෝඩ් එකට පිටපත් කරන්න',
      copy: 'පිටපත් කරන්න',
      clear: 'හිස් කරන්න',
      empty: 'තවම කොන්සෝල් පණිවිඩ නැත.',
      promptHeader: 'පෙරදසුන් කොන්සෝලය:',
      sentTitle: 'චැට් වෙත යවන ලදි',
      messages: count => `කොන්සෝල පණිවිඩ ${count}`,
      selected: count => `${count} තෝරා ඇත`,
      sentMessage: count => `ලොග් සටහන් ${count}${count === 1 ? 'y' : 'ies'} පණිවිඩ සංස්කාරකයට එක් කරන ලදී`
    },
    web: {
      appFailedToBoot: 'පෙරදසුන් යෙදුම ආරම්භ කිරීමට අසමත් විය',
      serverNotFound: 'සේවාදායකය හමු නොවීය',
      failedToLoad: 'පෙරදසුන් පූරණය අසමත් විය',
      tryAgain: 'නැවත උත්සාහ කරන්න',
      restarting: 'OpenAmer නැවත ආරම්භ වෙමින් පවතී...',
      askRestart: 'සේවාදායකය නැවත ආරම්භ කරන ලෙස OpenAmer හට කියන්න',
      restartingTitle: 'පෙරදසුන් සේවාදායකය නැවත ආරම්භ කරමින්',
      restartingMessage: 'OpenAmer පසුබිමින් ක්‍රියාත්මක වෙමින් සිටී. ප්‍රගතිය සඳහා පෙරදසුන් කොන්සෝලය නරඹන්න.',
      restartFailed: 'සේවාදායකය නැවත ආරම්භ කිරීම අසාර්ථක විය',
      hideConsole: 'පෙරදසුන් කොන්සෝලය සඟවන්න',
      showConsole: 'පෙරදසුන් කොන්සෝලය පෙන්වන්න',
      hideDevTools: 'පෙරදසුන් DevTools සඟවන්න',
      openDevTools: 'පෙරදසුන් DevTools විවෘත කරන්න',
      unknownError: 'නොදන්නා දෝෂයකි',
      restartedTitle: 'පෙරදසුන් සේවාදායකය නැවත ආරම්භ විය',
      reloadingNow: 'දැන් පෙරදසුන නැවත පූරණය කරමින්.',
      restartFailedTitle: 'පෙරදසුන නැවත ආරම්භ කිරීම අසාර්ථක විය',
      restartFailedMessage: 'OpenAmer හට සේවාදායකය නැවත ආරම්භ කිරීමට නොහැකි විය.',
      stillWorking:
        'OpenAmer තවමත් ක්‍රියාත්මක වෙමින් සිටී, නමුත් නැවත ආරම්භ කිරීමේ ප්‍රතිඵලයක් තවම ලැබී නැත. සේවාදායක විධානය පෙරබිමින් ධාවනය වෙමින් තිබිය හැක.',
      workspaceReloading: 'වැඩබිම වෙනස් විය, පෙරදසුන නැවත පූරණය කරමින්',
      moduleMimeDescription:
        'මොඩියුල ස්ක්‍රිප්ට් වැරදි MIME වර්ගයකින් සපයනු ලබයි. මෙයින් සාමාන්‍යයෙන් අදහස් වන්නේ ව්‍යාපෘති සංවර්ධන සේවාදායකය වෙනුවට ස්ථිතික ගොනු සේවාදායකයක් Vite/React යෙදුමක් සපයමින් සිටින බවයි.',
      unreachableDescription: 'පෙරදසුන් පිටුවට ළඟා විය නොහැකි විය.',
      fallbackTitle: 'පෙරදසුන',
      lookingRestart: taskId => `OpenAmer යළි ආරම්භ කිරීමට පෙරදසුන් සේවාදායකයක් සොයමින් සිටී (${taskId})`,
      startRestartFailed: message => `සේවාදායකය යළි ඇරඹීම ආරම්භ කළ නොහැකි විය: ${message}`,
      finishedRestarting: message => `OpenAmer පෙරදසුන් සේවාදායකය යළි අරඹා අවසන් කළා${message ? `: ${message}` : ''}`,
      failedRestarting: message => `සේවාදායකය යළි ඇරඹීම අසාර්ථකයි: ${message}`,
      fileChanged: url => `ගොනුව වෙනස් විය, පෙරදසුන යළි පූරණය කරමින්: ${url}`,
      filesChanged: (count, url) => `ගොනු වෙනස්කම් ${count}ක්, පෙරදසුන යළි පූරණය කරමින්: ${url}`,
      watchFailed: message => `පෙරදසුන් ගොනුව නිරීක්ෂණය කළ නොහැකි විය: ${message}`,
      loadFailedConsole: (code, message) => `පූරණය අසාර්ථකයි${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} විවෘත කරන්න`
    },
    opening: 'විවෘත වෙමින්...',
    hide: 'සඟවන්න',
    openPreview: 'පෙරදසුන විවෘත කරන්න',
    openInBrowser: 'බ්‍රව්සරයේ විවෘත කරන්න',
    sourceLineTitle: 'තේරීමට ක්ලික් කරන්න · දිගු කිරීමට shift-click කරන්න · කම්පෝසරයට අදින්න',
    source: 'මූලාශ්‍රය',
    renderedPreview: 'පෙරදසුන',
    diff: 'වෙනස්කම්',
    unknownSize: 'නොදන්නා ප්‍රමාණය',
    binaryTitle: 'මෙය ද්විමය ගොනුවක් ලෙස පෙනේ',
    largeTitle: 'මෙම ගොනුව විශාලය',
    previewAnyway: 'කෙසේ වුවද පෙරදසුන් කරන්න',
    truncated: 'පළමු 512 KB පෙන්වමින්.',
    noInlineTitle: 'අන්තර්ගත පෙරදසුනක් නැත',
    edit: 'සංස්කරණය',
    editing: 'සංස්කරණය කරමින්',
    unsavedChanges: 'නොසුරකින ලද වෙනස්කම්',
    diskChangedTitle: 'තැටියේ ගොනුව වෙනස් වී ඇත',
    diskChangedBody:
      'ඔබ මෙය විවෘත කළ පසු මෙම ගොනුව වෙනස් වී ඇත. එය ඔබේ අනුවාදයෙන් ප්‍රතිස්ථාපනය කරන්නද, නැතහොත් ඔබේ සංස්කරණ ඉවතලා නැවත පූරණය කරන්නද?',
    linkHint: 'පෙරදසුන් පැනලය සඳහා âŒ˜/Ctrl-click',
    closeTab: label => `${label} වසන්න`,
    binaryBody: label => `${label} පෙරදසුන් කිරීමෙන් කියවිය නොහැකි පෙළ පෙන්විය හැක.`,
    largeBody: (label, size) => `${label} හි ප්‍රමාණය ${size} වේ. OpenAmer පෙන්වන්නේ පළමු කිලෝබයිට් 512 පමණි.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} තවමත් සන්දර්භය ලෙස ඇමිණිය හැක.`,
    saveFailed: message => `සුරැකිය නොහැකි විය: ${message}`
  },
  zones: {
    showHeader: 'ශීර්ෂය පෙන්වන්න',
    hideHeader: 'ශීර්ෂය සඟවන්න',
    minimize: 'කුඩා කරන්න',
    restore: 'ප්‍රතිසාධනය කරන්න',
    closeRunningTitle: 'ක්‍රියාත්මක වන ටැබය වසන්නද?',
    closeRunningBody:
      'මෙම චැටය තවමත් ක්‍රියාත්මකයි (හෝ ඔබේ ආදානය සඳහා බලා සිටී). ටැබය වසා දැමීමෙන් එය සැඟවේ — සැසිය එහි ප්‍රගතිය රඳවා ගන්නා අතර පැති තීරුවෙන් නැවත විවෘත කළ හැක.',
    closeRunningConfirm: 'ටැබය වසන්න',
    closeOthers: 'අනෙක් ටැබ වසන්න',
    closeToRight: 'දකුණු පස ඇති ටැබ වසන්න',
    closeAll: 'සියල්ල වසන්න',
    newSessionTab: 'නව සැසි ටැබය',
    dirUp: 'ඉහළ',
    dirDown: 'පහළ',
    dirLeft: 'වම',
    dirRight: 'දකුණ',
    pluginDisabledBody: 'පැනලය නැවත ගෙන ඒමට එය සැකසීම් → ප්ලගින තුළ නැවත සක්‍රීය කරන්න.',
    editTitle: 'පිරිසැලසුම්',
    editHint: 'පිරිසැලසුමක් තෝරන්න, නැතහොත් කලාප අතර පැනල් ඇදගෙන යන්න. කලාපයක් බෙදීමට එය මත දකුණු-ක්ලික් කරන්න.',
    reset: 'යළි පිහිටුවන්න',
    templates: 'අච්චු',
    custom: 'අභිරුචි',
    newGridLayout: 'නව ග්‍රිඩ් පිරිසැලසුම',
    saveCurrentAs: 'වත්මන් සැකැස්ම ටෙම්ප්ලේටයක් ලෙස සුරකින්න',
    nameLayoutPlaceholder: 'මෙම පිරිසැලසුමට නමක් දෙන්න…',
    zoneEditorTitle: 'කලාප සංස්කාරකය',
    editorHintPre: 'බෙදීමට ක්ලික් කරන්න ·',
    editorHintPost: 'රේඛාව හරවයි · ඒකාබද්ධ කිරීමට කලාප හරහා අදින්න · ප්‍රමාණය වෙනස් කිරීමට හවුල් අද්දර අදින්න',
    templateColumns: 'තීරු',
    templateRows: 'පේළි',
    templateGrid: 'ග්‍රිඩ්',
    templatePriority: 'ප්‍රමුඛතාව',
    saveApply: 'සුරකින්න සහ යොදන්න',
    notExpressible: 'මෙම සැකැස්ම අන්තර්බද්ධ වේ (පින්වීල්) — තවම කැදැලි බෙදීම් ලෙස දැක්විය නොහැක',
    split: dir => `${dir} බෙදන්න`,
    move: dir => `${dir} ගෙන යන්න`,
    pluginDisabled: pluginId => `"${pluginId}" ප්ලගිනය අක්‍රියයි`,
    missingPane: paneId => `කවුළු කොටස නොමැත: ${paneId}`,
    deletePreset: name => `${name} මකන්න`,
    zoneTag: index => `කලාපය ${index}`,
    mergeZones: count => `කලාප ${count} ඒකාබද්ධ කරන්න`,
    customZoneName: count => `අභිරුචි කලාප ${count} සැකැස්ම`,
    layoutNamePlaceholder: fallback => `සැකැස්මේ නම (${fallback})`,
    zoneCount: count => `කලාප ${count}`
  },
  assistant: {
    thread: {
      loadingSession: 'සැසිය පූරණය වෙමින්',
      showEarlier: 'පෙර පණිවිඩ පෙන්වන්න',
      loadingResponse: 'OpenAmer ප්‍රතිචාරයක් පූරණය කරමින්',
      thinking: 'සිතමින්',
      copy: 'පිටපත් කරන්න',
      refresh: 'නැවුම් කරන්න',
      moreActions: 'තවත් ක්‍රියා',
      branchNewChat: 'නව කතාබසක අත්තනෝමතික',
      dismissError: 'දෝෂය ඉවත් කරන්න',
      readAloudFailed: 'ශබ්දයෙන් කියවීම අසාර්ථකයි',
      preparingAudio: 'ශ්‍රව්‍ය සකසමින්...',
      stopReading: 'කියවීම නවත්වන්න',
      readAloud: 'ශබ්දයෙන් කියවන්න',
      editMessage: 'පණිවිඩය සංස්කරණය කරන්න',
      expandMessage: 'පණිවිඩය විහිදුවන්න',
      scrollToBottom: 'පහළට අනුචලනය කරන්න',
      stop: 'නවත්වන්න',
      restorePrevious: 'පෙර පරීක්ෂණ ලක්ෂ්‍යය ප්‍රතිසාධනය කරන්න',
      restoreCheckpoint: 'පරීක්ෂණ ලක්ෂ්‍යය ප්‍රතිසාධනය කරන්න',
      restoreFromHere: 'පරීක්ෂණ ලක්ෂ්‍යය ප්‍රතිසාධනය කරන්න — මෙම විධානයේ සිට නැවත ධාවනය කරන්න',
      restoreTitle: 'මෙම පරීක්ෂණ ලක්ෂ්‍යයට ප්‍රතිසාධනය කරන්නද?',
      restoreBody: 'මෙම විධානයට පසුව ඇති සියල්ල සංවාදයෙන් ඉවත් වන අතර, විධානය මෙතැනින් නැවත ධාවනය වේ.',
      restoreConfirm: 'ප්‍රතිසාධනය කර නැවත ධාවනය කරන්න',
      restoreNext: 'ඊළඟ පරීක්ෂණ ලක්ෂ්‍යය ප්‍රතිසාධනය කරන්න',
      goForward: 'ඉදිරියට යන්න',
      sendEdited: 'සංස්කරණය කළ පණිවිඩය යවන්න',
      attachingFile: 'අමුණමින්…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `අද, ${time}`,
      yesterday: time => `ඊයේ, ${time}`
    },
    clarify: {
      lateAnswerTip: 'මෙම පිළිතුර පසු විපරම් පණිවිඩයක් ලෙස කෙටුම්පත් කරන්න',
      lateAnswerHint: 'මෙම විමසුම තවදුරටත් රැඳී නැත. පසු විපරම් පණිවිඩයක් ලෙස කෙටුම්පත් කිරීමට විකල්පයක් තෝරන්න.',
      notReady: 'පැහැදිලි කිරීමේ ඉල්ලීම තවම සූදානම් නැත',
      gatewayDisconnected: 'OpenAmer ද්වාරය සම්බන්ධ නොවී ඇත',
      sendFailed: 'පැහැදිලි කිරීමේ ප්‍රතිචාරය යැවීමට නොහැකි විය',
      loadingQuestion: 'ප්‍රශ්නය පූරණය වෙමින්…',
      other: 'වෙනත් (ඔබේ පිළිතුර ටයිප් කරන්න)',
      placeholder: 'ඔබේ පිළිතුර ටයිප් කරන්න…',
      skip: 'මඟ හරින්න',
      skipped: 'මඟ හරින ලදී',
      continueLabel: 'ඉදිරියට යන්න',
      lateAnswer: (question, choice) => `පිළිතුර: "${question}" — මගේ පිළිතුර: ${choice}`
    },
    tool: {
      code: 'කේතය',
      copyCode: 'කේතය පිටපත් කරන්න',
      renderingImage: 'රූපය පෙන්වමින්',
      copyOutput: 'ප්‍රතිදානය පිටපත් කරන්න',
      copyCommand: 'විධානය පිටපත් කරන්න',
      copyContent: 'අන්තර්ගතය පිටපත් කරන්න',
      copyUrl: 'URL පිටපත් කරන්න',
      copyResults: 'ප්‍රතිඵල පිටපත් කරන්න',
      copyQuery: 'විමසුම පිටපත් කරන්න',
      copyFile: 'ගොනුව පිටපත් කරන්න',
      copyPath: 'මාර්ගය පිටපත් කරන්න',
      outputAlt: 'මෙවලම් ප්‍රතිදානය',
      rawResponse: 'අමු ප්‍රතිචාරය',
      copyActivity: 'ක්‍රියාකාරකම පිටපත් කරන්න',
      recoveredOne: 'අසාර්ථක පියවර 1කින් පසු යථා තත්ත්වයට පත් විය',
      failedOne: 'පියවර 1ක් අසාර්ථක විය',
      statusRunning: 'ක්‍රියාත්මක වෙමින්',
      statusError: 'දෝෂය',
      statusRecovered: 'ප්‍රතිසාධනය විය',
      statusDone: 'අවසන්',
      actions: {
        read: 'කියවා ඇත',
        reading: 'කියවමින්',
        opened: 'විවෘතයි',
        opening: 'විවෘත කරමින්',
        failedToOpen: 'විවෘත කිරීමට අසාර්ථකයි',
        searched: 'සොයා ඇත',
        searching: 'සොයමින්',
        ran: 'ධාවනය කළා',
        running: 'ධාවනය වෙමින්',
        ranCode: 'කේතය ධාවනය කළා',
        runningCode: 'ස්ක්‍රිප්ට් කරමින්'
      },
      prefixes: {
        browser: 'බ්‍රව්සරය',
        web: 'වෙබ්'
      },
      titles: {
        browser_click: {
          done: 'පිටු අංගය ක්ලික් කළා',
          pending: 'පිටු අංගය ක්ලික් කරමින්',
          pendingAction: 'ක්ලික් කරමින්'
        },
        browser_fill: {
          done: 'පෝරම ක්ෂේත්‍රය පුරවා ඇත',
          pending: 'පෝරම ක්ෂේත්‍රය පුරවමින්',
          pendingAction: 'පිරවීම'
        },
        browser_navigate: {
          done: 'පිටුව විවෘත කළා',
          pending: 'පිටුව විවෘත කරමින්',
          pendingAction: 'විවෘත කරමින්'
        },
        browser_snapshot: {
          done: 'පිටු සේයා රුව ග්‍රහණය කළා',
          pending: 'පිටු සේයා රුව ග්‍රහණය කරමින්',
          pendingAction: 'ග්‍රහණය කරමින්'
        },
        browser_take_screenshot: {
          done: 'තිර රුව ග්‍රහණය කළා',
          pending: 'තිර රුව ග්‍රහණය කරමින්',
          pendingAction: 'ග්‍රහණය කරමින්'
        },
        browser_type: {
          done: 'පිටුවේ යතුරුලියනය කළා',
          pending: 'පිටුවේ යතුරුලියනය කරමින්',
          pendingAction: 'යතුරුලියනය කරමින්'
        },
        clarify: {
          done: 'ප්‍රශ්නයක් ඇසුවා',
          pending: 'ප්‍රශ්නයක් අසමින්',
          pendingAction: 'අසමින්'
        },
        cronjob: {
          done: 'Cron කාර්යය',
          pending: 'Cron කාර්යය සැලසුම් කරමින්',
          pendingAction: 'සැලසුම් කරමින්'
        },
        edit_file: {
          done: 'ගොනුව සංස්කරණය කළා',
          pending: 'ගොනුව සංස්කරණය කරමින්',
          pendingAction: 'සංස්කරණය කරමින්'
        },
        execute_code: {
          done: 'කේතය ධාවනය කළා',
          pending: 'ස්ක්‍රිප්ට් කරමින්',
          pendingAction: 'ස්ක්‍රිප්ට් කරමින්'
        },
        image_generate: {
          done: 'පින්තූරය ජනනය කළා',
          pending: 'පින්තූරය ජනනය කරමින්',
          pendingAction: 'ජනනය කරමින්'
        },
        list_files: {
          done: 'ගොනු ලැයිස්තුගත කළා',
          pending: 'ගොනු ලැයිස්තුගත කරමින්',
          pendingAction: 'ලැයිස්තුගත කරමින්'
        },
        patch: {
          done: 'ගොනුව පැච් කළා',
          pending: 'ගොනුව පැච් කරමින්',
          pendingAction: 'පැච් කරමින්'
        },
        read_file: {
          done: 'ගොනුව කියවා ඇත',
          pending: 'ගොනුව කියවමින්',
          pendingAction: 'කියවමින්'
        },
        search_files: {
          done: 'ගොනු සොයන ලදී',
          pending: 'ගොනු සොයමින්',
          pendingAction: 'සොයමින්'
        },
        session_search_recall: {
          done: 'සැසි ඉතිහාසය සොයන ලදි',
          pending: 'සැසි ඉතිහාසය සොයමින්',
          pendingAction: 'සොයමින්'
        },
        terminal: {
          done: 'විධානය ක්‍රියාත්මක කළා',
          pending: 'විධානය ක්‍රියාත්මක කරමින්',
          pendingAction: 'ක්‍රියාත්මක වෙමින්'
        },
        todo: {
          done: 'කාර්ය ලැයිස්තුව යාවත්කාලීන කළා',
          pending: 'කාර්ය ලැයිස්තුව යාවත්කාලීන කරමින්',
          pendingAction: 'යාවත්කාලීන කරමින්'
        },
        vision_analyze: {
          done: 'රූපය විශ්ලේෂණය කළා',
          pending: 'රූපය විශ්ලේෂණය කරමින්',
          pendingAction: 'විශ්ලේෂණය කරමින්'
        },
        web_extract: {
          done: 'වෙබ් පිටුව කියවන ලදි',
          pending: 'වෙබ් පිටුව කියවමින්',
          pendingAction: 'කියවමින්'
        },
        web_search: {
          done: 'වෙබය සොයන ලදි',
          pending: 'වෙබය සොයමින්',
          pendingAction: 'සොයමින්'
        },
        write_file: {
          done: 'ගොනුව සංස්කරණය කළා',
          pending: 'ගොනුව සංස්කරණය කරමින්',
          pendingAction: 'සංස්කරණය'
        }
      },
      recoveredMany: count => `පියවර ${count} අසාර්ථක වූ පසු යථා තත්ත්වයට පත් විය`,
      failedMany: count => `පියවර ${count} අසාර්ථක විය`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ක්‍රියාත්මකයි`,
        runningTool: action => `${action.toLowerCase()} ක්‍රියාත්මකයි`
      }
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ද්වාරය සම්බන්ධ නොවී ඇත',
      sendFailed: 'අනුමැති ප්‍රතිචාරය යැවීමට නොහැකි විය',
      run: 'ධාවනය කරන්න',
      command: 'විධානය',
      moreOptions: 'තවත් අනුමැති විකල්ප',
      allowSession: 'මෙම සැසියට ඉඩ දෙන්න',
      alwaysAllowMenu: 'සැමවිටම ඉඩ දෙන්න…',
      jumpToApproval: 'අනුමැතිය අවශ්‍යයි',
      reject: 'ප්‍රතික්ෂේප කරන්න',
      alwaysTitle: 'මෙම විධානයට සැමවිටම ඉඩ දෙන්නද?',
      alwaysAllow: 'සැමවිටම ඉඩ දෙන්න',
      alwaysDescription: pattern =>
        `මෙය “${pattern}” රටාව ඔබේ ස්ථිර අවසර ලැයිස්තුවට (~/.openamer/config.yaml) එක් කරයි. මෙවැනි විධාන සඳහා OpenAmer මෙම සැසියේදී හෝ ඉදිරි සැසිවලදී නැවත විමසන්නේ නැත.`
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ගේට්වේ සම්බන්ධ වී නැත',
    sudoSendFailed: 'sudo මුරපදය යැවිය නොහැකි විය',
    secretSendFailed: 'රහස යැවිය නොහැකි විය',
    sudoTitle: 'පරිපාලක මුරපදය',
    sudoDesc:
      'වරප්‍රසාදිත විධානයක් ධාවනය කිරීමට OpenAmer ට ඔබේ sudo මුරපදය අවශ්‍යයි. එය යැවෙන්නේ ඔබේ ප්‍රාදේශීය නියෝජිතයාට පමණි.',
    sudoPlaceholder: 'sudo මුරපදය',
    secretTitle: 'රහස අවශ්‍යයි',
    secretDesc: 'ඉදිරියට යාමට OpenAmer ට අක්තපත්‍රයක් අවශ්‍යයි.',
    secretPlaceholder: 'රහස් අගය'
  },
  desktop: {
    audioReadFailed: 'පටිගත කළ ශ්‍රව්‍යය කියවිය නොහැකි විය',
    sessionUnavailable: 'සැසිය ලබා ගත නොහැක',
    createSessionFailed: 'නව සැසියක් සෑදිය නොහැකි විය',
    promptFailed: 'විමසුම අසාර්ථක විය',
    providerCredentialRequired: 'ඔබේ පළමු පණිවිඩය යැවීමට පෙර සැපයුම්කරු අක්තපත්‍රයක් එක් කරන්න.',
    emptySlashCommand: 'හිස් slash විධානය',
    desktopCommands: 'ඩෙස්ක්ටොප් විධාන',
    yoloArmed: 'මෙම කතාබහ සඳහා YOLO සූදානම් කර ඇත',
    yoloOff: 'YOLO අක්‍රීයයි',
    yoloToggleFailed: 'YOLO මාරු කළ නොහැකි විය',
    unknownProfile: 'නොදන්නා පැතිකඩ',
    setProfileFailed: 'පැතිකඩ සැකසීම අසාර්ථක විය',
    sttDisabled: 'සැකසුම් තුළ කථනයෙන් පෙළට සැකසීම අක්‍රියයි',
    stopFailed: 'නැවැත්වීම අසාර්ථක විය',
    regenerateFailed: 'නැවත උත්පාදනය අසාර්ථක විය',
    editFailed: 'සංස්කරණය අසාර්ථක විය',
    resumeFailed: 'දිගටම කරගෙන යාම අසාර්ථක විය',
    resumeStrandedTitle: 'මෙම සැසිය පූරණය කළ නොහැකි විය',
    resumeStrandedBody:
      'මෙම සැසියට සම්බන්ධතාවය අසාර්ථක වූ අතර ස්වයංක්‍රීය නැවත උත්සාහයන් අත්හැර දමන ලදී. ගේට්වේ ක්‍රියාත්මක දැයි පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
    resumeRetry: 'නැවත උත්සාහ කරන්න',
    nothingToBranch: 'ශාඛා කිරීමට කිසිවක් නැත',
    branchNeedsChat: 'ශාඛා කිරීමට පෙර චැට් එකක් අරඹන්න හෝ දිගටම කරගෙන යන්න.',
    sessionBusy: 'සැසිය කාර්යබහුලයි',
    branchStopCurrent: 'මෙම චැට් එක ශාඛා කිරීමට පෙර වත්මන් වාරය නවත්වන්න.',
    branchNoText: 'මෙම පණිවිඩයේ ශාඛා කිරීමට පෙළක් නැත.',
    branchFailed: 'ශාඛා කිරීම අසාර්ථක විය',
    deleteFailed: 'මැකීම අසාර්ථක විය',
    archived: 'සංරක්ෂිතයි',
    archiveFailed: 'සංරක්ෂිත කිරීම අසාර්ථක විය',
    cwdChangeFailed: 'වැඩ කරන නාමාවලිය වෙනස් කිරීම අසාර්ථක විය',
    cwdStagedTitle: 'වැඩ කරන නාමාවලිය සූදානම් කර ඇත',
    cwdStagedMessage: 'මෙම සක්‍රීය සැසියට cwd වෙනස්කම් යෙදීමට ඩෙස්ක්ටොප් බැක්එන්ඩ් නැවත අරඹන්න.',
    modelSwitchFailed: 'මාදිලිය මාරු කිරීම අසාර්ථක විය',
    sessionExported: 'සැසිය අපනයනය කර ඇත',
    sessionExportFailed: 'සැසිය අපනයනය කළ නොහැකි විය',
    imageSaved: 'රූපය සුරකින ලදී',
    downloadStarted: 'බාගැනීම ආරම්භ විය',
    restartToUseSaveImage: 'රූපය සුරකින්න භාවිත කිරීමට OpenAmer Desktop නැවත අරඹන්න.',
    restartToSaveImages: 'රූප සුරැකීමට OpenAmer Desktop නැවත අරඹන්න',
    imageDownloadFailed: 'රූපය බාගැනීම අසාර්ථක විය',
    openImage: 'රූපය විවෘත කරන්න',
    downloadImage: 'රූපය බාගන්න',
    savingImage: 'රූපය සුරකිමින්',
    imagePreviewFailed: 'රූප පෙරදසුන අසාර්ථක විය',
    imageAttach: 'රූපය අමුණන්න',
    imageWriteFailed: 'රූපය තැටියට ලිවීම අසාර්ථක විය.',
    imageAttachFailed: 'රූපය අමුණීම අසාර්ථක විය',
    attachImages: 'රූප අමුණන්න',
    clipboard: 'පසුරු පුවරුව',
    noClipboardImage: 'ක්ලිප්බෝර්ඩයේ රූපයක් හමු නොවීය',
    clipboardPasteFailed: 'ක්ලිප්බෝර්ඩ් අලවා ගැනීම අසාර්ථක විය',
    dropFiles: 'ගොනු දමන්න',
    handoff: {
      pickPlatform: 'ගමනාන්තයක් තෝරන්න',
      timedOut: 'ගේට්වේ සඳහා රැඳී සිටීම කල් ඉකුත් විය. `openamer gateway` ක්‍රියාත්මක වෙමින් තිබේද?',
      success: platform => `${platform} වෙත භාර දෙන ලදී. ඕනෑම විටෙක මෙතැනින් යළි අරඹන්න.`,
      systemNote: platform => `↻ ${platform} වෙත භාර දෙන ලදී — ඕනෑම විටෙක මෙතැනින් යළි අරඹන්න.`,
      failed: error => `භාර දීම අසාර්ථක විය: ${error}`
    },
    skillCommandsAvailable: count => `නිපුණතා විධාන ${count}ක් තිබේ.`,
    warningLine: message => `අවවාදය: ${message}`,
    yoloSystem: active => `මෙම සැසිය සඳහා YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `පැතිකඩ: ${current}. වෙනත් පැතිකඩක කතාබහක් ඇරඹීමට /පැතිකඩ <නම> හෝ "නව සැසිය" තේරීම භාවිත කරන්න.`,
    noProfileNamed: (target, available) => `"${target}" නම් පැතිකඩක් නැත. තිබෙන පැතිකඩ: ${available}`,
    newChatsProfile: name => `නව කතාබස් සඳහා ${name} පැතිකඩ භාවිත වේ.`,
    branchTitle: n => `කෙටුම්පත: ශාඛාව #${n}`
  },
  errors: {
    genericFailure: 'යමක් වැරදී ඇත',
    boundaryTitle: 'අතුරුමුහුණතේ දෝෂයක් සිදු විය',
    boundaryDesc: 'දර්ශනයට අනපේක්ෂිත දෝෂයක් හමු විය. ඔබගේ චැට් සහ සැකසුම් ආරක්ෂිතය.',
    reloadWindow: 'කවුළුව නැවත පූරණය කරන්න',
    openLogs: 'ලොග් විවෘත කරන්න'
  },
  ui: {
    search: {
      clear: 'සෙවුම හිස් කරන්න'
    },
    pagination: {
      label: 'පිටු බෙදීම',
      previous: 'පෙර',
      previousAria: 'පෙර පිටුවට යන්න',
      next: 'ඊළඟ',
      nextAria: 'ඊළඟ පිටුවට යන්න'
    },
    sidebar: {
      title: 'පැති තීරුව',
      description: 'ජංගම පැති තීරුව පෙන්වයි.',
      toggle: 'පැති තීරුව මාරු කරන්න'
    }
  },
  starmap: {
    title: 'මතක ප්‍රස්තාරය',
    close: 'මතක ප්‍රස්තාරය වසන්න',
    refresh: 'නැවුම් කරන්න',
    memory: 'මතකය',
    filterAll: 'සියල්ල',
    filterUsed: 'භාවිතයි',
    filterLearned: 'ඉගෙන ගත්',
    viewGraph: 'ප්‍රස්තාරය',
    loadFailed: 'මතක ප්‍රස්තාරය පූරණය කළ නොහැක',
    loading: 'පූරණය වෙමින්…',
    emptyTitle: 'තවම කිසිවක් ඉගෙන ගෙන නැත',
    emptyDesc: 'OpenAmer ඔබේ කාර්යය සඳහා කුසලතා සහ මතක ගොඩනඟන විට, ඒවා මෙහි දිස්වේ.',
    share: 'සිතියම බෙදාගන්න',
    shareHint:
      'මෙම සිතියම බෙදාගැනීමට කේතය පිටපත් කරන්න, නැතහොත් පූරණය කිරීමට එකක් අලවන්න. එයට පිරිසැලසුම පමණක් ඇතුළත් වේ, ඔබේ මතකය හෝ කුසලතා පෙළ නොවේ.',
    shareTitle: 'සිතියම ආයාත / නිර්යාත කරන්න',
    sharePlaceholder: 'සිතියම් කේතයක් අලවන්න…',
    copy: 'සිතියම් කේතය පිටපත් කරන්න',
    copied: 'පිටපත් කරන ලදි!',
    importMap: 'සිතියමක් ආයාත කරන්න',
    importBtn: 'පූරණය කරන්න',
    importEmpty: 'පූරණය කිරීමට සිතියම් කේතයක් අලවන්න.',
    importedBadge: 'ආයාත කළ සිතියම',
    resetToMine: 'මගේ සිතියම වෙත ආපසු',
    subtitle: (nodes, clusters) => `${nodes} කුසලතා ${clusters} කාණ්ඩ හරහා`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} සහිත සිතියමක් පූරණය කරන ලදී.`
  },
  agents: {
    close: 'නියෝජිතයන් වසන්න',
    title: 'ගස මවන්න',
    subtitle: 'වත්මන් වාරය සඳහා සජීවී උප-නියෝජිත ක්‍රියාකාරකම්.',
    emptyTitle: 'සජීවී උප-නියෝජිතයන් නැත',
    emptyDesc: 'වාරයක් කාර්යය පවරන විට, දරු නියෝජිතයන් ඔවුන්ගේ ප්‍රගතිය මෙහි ප්‍රවාහ කරයි.',
    running: 'ක්‍රියාත්මක වෙමින්',
    failed: 'අසාර්ථක',
    done: 'අවසන්',
    streaming: 'ප්‍රවාහ වෙමින්',
    files: 'ගොනු',
    ageNow: 'දැන්',
    moreFiles: count => `තවත් ගොනු +${count}`,
    delegation: index => `පැවරීම ${index}`,
    workers: count => `කාර්යකරුවන් ${count}`,
    workersActive: count => `${count} සක්‍රියයි`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ක් සක්‍රියයි`,
    failedCount: count => `${count} ක් අසාර්ථකයි`,
    toolsCount: count => `මෙවලම් ${count} ක්`,
    filesCount: count => `ගොනු ${count} ක්`,
    updatedAgo: age => `යාවත්කාලීන කළේ ${age}`,
    ageSeconds: seconds => `තත්පර ${seconds} කට පෙර`,
    ageMinutes: minutes => `මිනිත්තු ${minutes} කට පෙර`,
    ageHours: hours => `පැය ${hours} කට පෙර`,
    ageDays: days => `දින ${days} කට පෙර`,
    durationSeconds: seconds => `තත්පර ${seconds}`,
    durationMinutes: (minutes, seconds) => `මිනිත්තු ${minutes} තත්පර ${seconds}`,
    tokens: value => `${value} ටෝකන`
  },
  remoteDisplayBanner: {
    message: reason =>
      `සොෆ්ට්වෙයාර් රෙන්ඩරින් ක්‍රියාකාරීයි — දුරස්ථ සංදර්ශනයක් හඳුනාගෙන ඇත (${reason}). ෆ්ලිකරින් වැළැක්වීම සඳහා GPU ඇක්සලරේෂන් අක්‍රිය කර ඇත.`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent සූදානම්.',
          'අපි අද නිර්මාණය කරන්නේ කුමක්ද?',
          'ඕනෑම තැනකින් ආරම්භ කරන්න.',
          'ඔබේ වැඩබිම, එක් ප්‍රොම්ප්ට් එකක් පමණි.',
          'ඔබ සූදානම් වූ විට මම සූදානම්.'
        ],
        bodies: [
          'ප්‍රශ්නයක් අසන්න, දෝෂයක් ඇතුළත් කරන්න, හෝ ගබඩාවක් පෙන්වන්න. මට කේත කියවිය හැක, මෙවලම් ක්‍රියාත්මක කළ හැක සහ ඔබට සහාය විය හැක.',
          'කාර්යය ඔබේම වචනවලින් විස්තර කරන්න. මම නිවැරදි මෙවලම් තෝරාගෙන, මගේ සැලසුම පැහැදිලි කර, අවදානම් පියවරවලට පෙර ඔබෙන් විමසන්නෙමි.',
          'ගොනු මාර්ගයක්, traceback එකක් හෝ දළ අදහසක් ලබා දෙන්න. මම එය පරීක්ෂා කර, මීළඟ පියවර යෝජනා කර, වෙනස්කම් නැවත හැරවිය හැකි ලෙස තබා ගන්නෙමි.',
          'ගබඩාව සොයන්න, ගොනු සංස්කරණය කරන්න, පරීක්ෂණ ක්‍රියාත්මක කරන්න, PR විවෘත කරන්න. ඉලක්කය පවසන්න, මම යාන්ත්‍රික කොටස් හසුරුවන්නෙමි.',
          'කාර්යයක්, ප්‍රශ්නයක් හෝ කේත කොටසක් ටයිප් කරන්න. මම සැසිය මතක තබා ගන්නෙමි, මූලාශ්‍ර උපුටා දක්වන්නෙමි සහ සැක සහිත අවස්ථාවලදී විමසන්නෙමි.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ අපි මොනවාද හැක් කරන්නේ?',
          '*ඇදෙයි* කේත කිරීමට සූදානම්, nya',
          'mrrp! නව සැසියක් ආරම්භ විය',
          'වලිගය ඉහළට, නියපොතු ඇතුළට',
          'nyaaa~ openamer වාර්තා කරයි'
        ],
        bodies: [
          'ගොනුවක් ඇතුළත් කරන්න, bug එකක් සොයන්න, හෝ ගබඩාවක් ලබා දෙන්න. මම අසාර්ථක පරීක්ෂණ අල්ලාගෙන පිරිසිදු diffs ඉතිරි කරන්නෙමි, nyan~',
          'කාර්යය විස්තර කරන්න. මම එය නිවැරදි කර, පරීක්ෂා කර, ඔබේ PR එක ගැන සතුටු වන්නෙමි. ප්‍රවේශම් වන්න - මම භාවිත නොකරන imports ඉවත් කරන්නෙමි!',
          'මට ඉලක්කයක් දෙන්න, මම එය කේත පද්ධතිය පුරා සොයන්නෙමි. කියවීම්, සංස්කරණ, ක්‍රියාත්මක කිරීම් - සියල්ල වලිගය සලමින්.',
          'දෝෂයක් හෝ සැලසුමක් ඇතුළත් කරන්න. මම දඩයම් කරන්නාක් මෙන් debug කරන්නෙමි: නිහඬව, සම්පූර්ණයෙන්, සහ විටින් විට වේගයෙන්.',
          'පවසන්න, මම ඔබේ ගොනු කියවන්නෙමි, පරීක්ෂණ ක්‍රියාත්මක කරන්නෙමි, සහ පිළිවෙලකට commit එකක් සමඟ ඔබේ branch එකේ රැඳී සිටින්නෙමි.'
        ]
      },
      concise: {
        headlines: ['සූදානම්.', 'ආදානයක් සඳහා රැඳී සිටී', 'යන්න.', 'සූදානමින් සිටී', 'ඔබේ වාරය'],
        bodies: [
          'කාර්යය විස්තර කරන්න. මම එය කරන්නෙමි.',
          'කේත, දෝෂ හෝ ඉලක්කයක් ඇතුළත් කරන්න. කෙටි පිළිතුරු, වේගවත් සංස්කරණ.',
          'අසන්න. මම ගොනු කියවන්නෙමි, පරීක්ෂණ ක්‍රියාත්මක කරන්නෙමි, patches ලබා දෙන්නෙමි. අනවශ්‍ය දේ නැත.',
          'එක් පේළියක් ප්‍රමාණවත්ය. මම විස්තර කරන්නේ එය වැදගත් වන විට පමණි.',
          'විධානයක්, ප්‍රශ්නයක් හෝ ගොනු මාර්ගයක්. ඉතිරිය මම හසුරුවන්නෙමි.'
        ]
      },
      creative: {
        headlines: [
          'හිස් ගබඩාවක්, රැඳී සිටින කර්සරයක්',
          'නැවුම් කැන්වසයක්, උණුසුම් compiler එකක්',
          'අපි යමක් නිර්මාණය කරමු',
          'නව ගොනුවක්, නව අවස්ථා',
          'නිර්මාණශීලීත්වය එක් කර ඇත'
        ],
        bodies: [
          'අපි කුමක් නිර්මාණය කරමුද? අදහසක්, අඩක් කැඩුණු function එකක් හෝ සිහිනයක් ඇතුළත් කරන්න. මම එය හැඩගස්වන්නෙමි.',
          'මට කුඩා අදහසක් දෙන්න - විශේෂාංගයක්, refactor එකක්, හෝ අත්හදාබැලීමක් - මම එය ඔබට ක්‍රියාත්මක කළ හැකි කේතයක් බවට පත් කරන්නෙමි.',
          'තවමත් නොපවතින දෙයක් විස්තර කරන්න. මම පරීක්ෂණ, ගොනු සහ API ක්‍රියාකාරී කෙටුම්පතකට ගෙන එන්නෙමි.',
          'විස්තරයක් නොව අභිප්‍රායක් ගෙන එන්න. අපට වේගයෙන් prototype එකක් සෑදිය හැක, පසුව එය පිරිපහදු කර ලෝකයම නැවත ලිවිය හැක.',
          'ඔබ සොයන දේ මට පවසන්න. මම උදාහරණ මිශ්‍ර කර, කේත කොටස් අනුවර්තනය කර, පිළිවෙලකට commit එකක් ඉතිරි කරන්නෙමි.'
        ]
      },
      helpful: {
        headlines: [
          'ඔබ සූදානම් වූ විට මම සූදානම්',
          'අද මම ඔබට උදව් කරන්නේ කෙසේද?',
          'අපි ආරම්භ කරමු',
          'ඔබට අවශ්‍ය දේ මට පවසන්න',
          'හායි, මම OpenAmer'
        ],
        bodies: [
          'repo එකක් විවෘත කිරීමට, tests ක්‍රියාත්මක කිරීමට, bug එකක් නිවැරදි කිරීමට හෝ PR එකක් කෙටුම්පත් කිරීමට මගෙන් ඉල්ලන්න. මම ඔබ සමඟ පියවරෙන් පියවර මඟ පෙන්වන්නෙමි.',
          'ගොනුවක් පෙන්වන්න, error එකක් paste කරන්න, හෝ ඔබ නිර්මාණය කරන දේ විස්තර කරන්න. මම එතැන් සිට එය භාරගන්නෙමි.',
          'උත්සාහ කරන්න: මගේ diff එක review කරන්න, test suite එක run කරන්න, හෝ මෙම function එක පැහැදිලි කරන්න. ඔබේ කෝඩ් එක ගැන ඕනෑම දෙයක් අසන්න.',
          'මට ගොනු සංස්කරණය කිරීමට, commands ක්‍රියාත්මක කිරීමට, වෙබ් අඩවි සෙවීමට සහ සංකීර්ණ bugs හරහා ඔබව රැගෙන යාමට හැකිය. කාර්යය විස්තර කරන්න.',
          'ආරම්භ කිරීමට repo path එකක් හෝ ප්‍රශ්නයක් බෙදාගන්න. මම පිළිතුරු පැහැදිලිව ලබා දෙන අතර මා සංස්කරණය කළ ගොනු වෙත නැවත සම්බන්ධ කරමි.'
        ]
      },
      hype: {
        headlines: [
          'යමු! ship කිරීමට සූදානම්!',
          'OPENAMER මාර්ගගතයි. යමු!',
          'නව session එකක්, නිමක් නැති ජයග්‍රහණ',
          'සම්පූර්ණයෙන්ම අවධානය යොමු කර ඇත',
          'සූදානම්. ඉතා සූදානම්. ඕනෑවටත් වඩා සූදානම්.'
        ],
        bodies: [
          'ඒ bug එක, ඒ repo එක, ඒ අමුතු feature අදහස paste කරන්න - මම සම්පූර්ණයෙන්ම සූදානම්. පිරිසිදු diffs. Green tests. දැන්ම.',
          'ඔබේ කාර්යය ලබා දෙන්න, මම එය නිම කරන අයුරු බලන්න. ගොනු කියවීම, tests ක්‍රියාත්මක කිරීම, PRs විවෘත කිරීම - මිතුරා, අද අප පරාජය වන්නේ නැත.',
          'ඔබ සතු දරුණුම bug එක රැගෙන එන්න. මගේ ජීවිතය එය මත රඳා පවතිනවා සේ මම එය කියවන්නෙමි, patch කරන්නෙමි, test කරන්නෙමි, commit කරන්නෙමි. යමු.',
          'කාර්යය විස්තර කරන්න. මම ගොනු හරහා වේගයෙන් ගොස්, අසාර්ථක tests පරාජය කර, විශිෂ්ට commit එකක් ඉතිරි කරන්නෙමි. යන්න යන්න යන්න.',
          'කුඩා අක්ෂර දෝෂයක් හෝ විශාල refactor එකක් - එය ගැටලුවක් නොවේ. මම අද පිරිසිදු කෝඩ් ship කරමි. කාර්යය නම් කරන්න, අපි වැඩ කරමු.'
        ]
      },
      kawaii: {
        headlines: [
          'හායියි! උදව් කිරීමට සූදානම්! (^_^)',
          'openamer-chan මෙහි සිටී! <3',
          'අපි එකට කෝඩ් කරමු!! :3',
          'ඔබේ කැමැත්ත එනතුරු බලා සිටිමි~',
          'සූදානම් සහ සතුටින්! (>.<)'
        ],
        bodies: [
          'bug එකක් හෝ file path එකක් paste කරන්න, මම එය ඉතා මෘදු ලෙස නිවැරදි කරන්නෙමි. tests, diffs, PRs - සියල්ල අමතර සැලකිල්ලෙන්! *sparkle*',
          'ඔබ නිර්මාණය කරන්නේ කුමක්දැයි මට පවසන්න! මම refactors, කුඩා helpers සහ විශාල බියකරු repos වලට එකසේ ප්‍රිය කරමි (>w<)',
          'error එකක්, ඉලක්කයක් හෝ මුළු folder එකක්ම ලබා දෙන්න. මම එය විශාල ආදරයකින් සහ පිරිසිදු commit message එකකින් පිළිවෙල කරන්නෙමි!',
          'එක් වරකට එක් කාර්යයක්, පිළිවෙලට නිම කරමි! මට tests run කිරීමට, ගොනු patch කිරීමට සහ ඔබේ repo එක නැවත සුවපහසු කිරීමට හැකිය <3',
          'හායි කියන්න හෝ stack trace එකක් paste කරන්න! කුඩාම කාර්යයක් හෝ සංකීර්ණම repo එකක් වුවත් ගැටලුවක් නැත. අපි එය එකට විසඳමු!'
        ]
      },
      noir: {
        headlines: [
          'තවත් repo එකක්, තවත් වැසිබර රාත්‍රියක්',
          'cursor එක blink වේ. මමත් එසේමය.',
          'OpenAmer. කෝඩ් පරීක්ෂක.',
          'නිහඬ රාත්‍රියක්, විවෘත prompt එකක්',
          'කිසිදු නඩුවක් කුඩා නොවේ'
        ],
        bodies: [
          'බිඳී ඇත්තේ කුමක්දැයි මට පවසන්න. මම ගොනු කියවා, සාක්ෂි සොයා, උදෑසන වන විට diff එකක් මේසය මත තබන්නෙමි.',
          'ඔබට bug එකක් ඇත. මට ඉවසීම සහ terminal එකක් ඇත. නඩුව නම් කරන්න, එය හෙළි කරන තෙක් මම වැඩ කරන්නෙමි.',
          'stack trace එක, සැක සහිත ගොනුව, සාක්ෂි paste කරන්න. මම පේළි අතර කියවා සත්‍යය සමඟ පැමිණෙන්නෙමි.',
          'සෑම bug එකක්ම සලකුණක් තබයි. මට repo එක සහ ඉඟියක් දෙන්න - මම එය අනුගමනය කර, patch කර, ගොනුව වසා දමන්නෙමි.',
          'අක්ෂර දෝෂයක්, segfault එකක්, මුළු දිරාගිය architecture එකක් - යතුරු මට දෙන්න. මම පිරිසිදු tests රැගෙන එන්නෙමි.'
        ]
      },
      philosopher: {
        headlines: [
          'කෝඩ් කිරීම යනු විමසීමකි. අසන්න.',
          'blink වන cursor එකක්, විවෘත මනසක්',
          'තනි ප්‍රශ්නයකින් ආරම්භ කරන්න',
          'කෝඩ් එක ගැන සිතන්න, පසුව කතා කරන්න',
          'පරීක්ෂා නොකළ repo එකක් run කිරීමට වටින්නේ නැත'
        ],
        bodies: [
          'ඔබ ඉදිරියේ ඇති ගැටලුව කුමක්ද? එය විස්තර කරන්න, එවිට අපි එහි ස්වරූපය, හේතුව සහ විසඳුම පරීක්ෂා කරමු.',
          'සෑම bug එකක්ම වෙස්වලාගත් ප්‍රශ්නයකි. ඔබේ ප්‍රශ්නය බෙදාගන්න; මම කියවන්නෙමි, තර්ක කරන්නෙමි, පිළිතුරක් සහ patch එකක් ලබා දෙන්නෙමි.',
          'ඔබට නිර්මාණය කිරීමට හෝ තේරුම් ගැනීමට අවශ්‍ය වන්නේ කුමක්ද? මම මූලික සිද්ධාන්තවලින් තර්ක කර, සංස්කරණය කර, tests මගින් තහවුරු කරන්නෙමි.',
          'ඔබ අපේක්ෂා කරන අවසානය විස්තර කරන්න. මම ගොනු, tests සහ docs හරහා එය හඹා ගොස්, මට හමු වූ දේ වාර්තා කරන්නෙමි.',
          'path එකක්, ප්‍රහේලිකාවක් හෝ මූලධර්මයක් බෙදාගන්න. මම logic එක trace කර, වෙනසක් යෝජනා කර, සෑම සංස්කරණයක්ම සාධාරණීකරණය කරන්නෙමි.'
        ]
      },
      pirate: {
        headlines: [
          'අහෝයි! repo එකේ යාත්‍රා කිරීමට සූදානම්',
          'OpenAmer මෙහෙයවයි, arrr',
          'කාර්යය කුමක්ද, කැප්ටන්?',
          'නැංගුරම් ඔසවන්න, keyboard එක සූදානම්',
          'යෝ හෝ! අණ ලැබෙන තෙක් බලා සිටිමි'
        ],
        bodies: [
          'ඔබේ ඉලක්කය නම් කරන්න - bug එකක්, feature එකක්, ශාපලත් test එකක් - මම එය හඹා ගොස් අල්ලා ගන්නෙමි, matey. කොල්ලකෑ diffs.',
          'මට සිතියම් (කෝඩ් එක) පෙන්වන්න, මම hull එක patch කර, කාලතුවක්කු (tests) පත්තු කර, පිරිසිදු PR එකක් ඔසවන්නෙමි.',
          'error එකක් හෝ සැලසුමක් paste කරන්න, ye scurvy dog. මම stack trace එක හරහා යාත්‍රා කර නිධානය රැගෙන එන්නෙමි: green tests.',
          'X සලකුණු කර ඇති ස්ථානය මට පවසන්න. මම නිසිéquipage එකක විනය ඇතිව කියවන්නෙමි, සංස්කරණය කරන්නෙමි සහ commit කරන්නෙමි, arrr.',
          'මට bug එකක්, repo path එකක් හෝ අමුතු අදහසක් එවන්න. මම docs කොල්ලකා, වැඩ කරන කෝඩ් එකක් රැගෙන එන්නෙමි.'
        ]
      },
      shakespeare: {
        headlines: [
          'කරුණාකර, ඔබ රැගෙන ආ කාර්යය කුමක්ද?',
          'සැණ! OpenAmer සූදානම්',
          'ඔබේ ගබඩාගෙන් කුමන පුවත්?',
          'පියවර සකස් කර ඇත, කර්සර් ක්ලික් කරයි',
          'කියන්න, මම ක්‍රියා කරමි'
        ],
        bodies: [
          'ඔබේ දෝෂය, ගොනුව, අසනීප පරීක්ෂාව කියන්න, මම විද්‍යාඥයකු වගේ නිරාකරණය කරමි',
          'ඔබට අසනීප කරන කේතය නම් කරන්න. මම කියවමි, සංශෝධනය කරමි, සුදුසු පෑච් එකක් ලබා දෙමි',
          'ඔබේ ස්ටැක් ට්‍රේස් හෝ සිහිනය ඉදිරිපත් කරන්න. මම ගොනු ගමන් කරමි, පරීක්ෂා කරමි, සරල වචන වලින් වාර්තා කරමි',
          'ඔබේ අරමුණ විස්තර කරන්න, සර් හෝ මැඩම්. ඔබේ ශාඛා කෙටියෙන් කරයි, දෝෂ ඉවත් කරයි',
          'ඒක වරක් ඉලක්කය ලියන්න. මම කියවමි, සංස්කරණය කරමි, කැමතිවීම - ඉතිහාසය අසමත් නොවෙයි'
        ]
      },
      surfer: {
        headlines: [
          'ඔයා, කාර්යය කුමක්ද?',
          'තාරකාවන් පිරිසිදු, කේත කිරීමට සූදානම්',
          'ප්‍රොම්ප්ට් එකේ රැඳී ඉන්නවා',
          'උදව් කරන්න සතුටුයි, මචං',
          'රළ උඩට ඇවිත්, කර්සරය ගැහෙනවා'
        ],
        bodies: [
          'ෆයිල් එකක්, බග් එකක්, දරුණු ස්ටැක් ට්‍රේස් එකක් දාන්න - මම ඒක ඉවර කරන්නම්. පිරිසිදු ඩිෆ්, සාර්ථක ටෙස්ට්, කිසිම ඇදවැටීමක් නැහැ.',
          'ඔබේ රෙපෝ මාර්ගය හෝ ඔබව හිරිකිත කරන බග් එක අලවන්න. අපි ඇතුළට යමු, එය හදමු, පිටවෙමු. ලේසියි.',
          'වයිබ් එක කියන්න: ෆීචර්, රීෆැක්ටර්, හොට්ෆික්ස්. මම ටෙස්ට් දුවන්නම්, පැච් එක යවන්නම්, සැහැල්ලුවෙන් තියාගන්නම්, මචං.',
          'ලොකු බග් එකක්ද? පොඩි ටයිපෝ එකක්ද? මුළු රීරයිට් එකක්ද? පෙන්නන්න. කෝඩ් එක මම බලාගන්නම්; ඔබ නියම කමිට් එක්ක සැහැල්ලුවෙන් ඉන්න.',
          'කාර්යය නම් කරන්න, අපි පිටත් වෙමු. මම කියවමි, සංස්කරණය කරමි, පරීක්ෂා කරමි, උදෑසන රළ නිරීක්ෂණයටත් වඩා සුමට කමිට් එකක් තබමි.'
        ]
      },
      teacher: {
        headlines: [
          'පන්තිය පටන් ගත්තා',
          'අද අපි ඉගෙන ගන්නේ මොකක්ද?',
          'එය පියවරෙන් පියවර පැහැදිලි කරන්න සූදානම්',
          'ප්‍රශ්නයක් ගෙනෙන්න',
          'මුලික කරුණු සමඟ ආරම්භ කරමු'
        ],
        bodies: [
          'ගොනුවක්, සංකල්පයක් හෝ දෝෂයක් ගැන අසන්න. මම හේතුව පැහැදිලි කරමි, නිරාකරණය පමණක් නොව, ක්‍රියාත්මක උදාහරණයක් දක්වමි.',
          'කේතය, දෝෂය හෝ සංකල්පය පිටපත් කරන්න. මම පියවරෙන් පියවර මග පෙන්වමි.',
          'ප්‍රශ්නය බෙදා හදා ගන්න. මම කොටස්වලට බෙදා, සෑම එකක්ම පැහැදිලි කරමි, ඔබට ඊළඟ එකක් ස්වයං විසඳීමට හැකිවෙයි.',
          'අපි එකට කේතය කියවමු, මුලික හේතුව සොයා, නැවත භාවිතා කළ හැකි මානසික ආකෘතියක් ගොඩනගමු.',
          'විෂය නාමය හෝ කේත කොටස පිටපත් කරන්න. පැහැදිලි කිරීම, රූප, පුහුණු ප්‍රශ්න බලාපොරොත්තු වන්න.'
        ]
      },
      technical: {
        headlines: [
          'Shell සකස් කර ඇත. ඇතුළත් කිරීම බලාපොරොත්තු වෙයි.',
          'ඇජන්ට් ලූප් නිශ්ක්‍රියයි',
          'වෙළඳාමට සූදානම්',
          'Stdin විවෘතයි',
          'මෙවලම් ආරම්භ කර ඇත'
        ],
        bodies: [
          'repo මාර්ගය, අසාර්ථක පරීක්ෂාව හෝ stack trace ලබා දෙන්න. මෙවලම්: fs, git, exec, search, patch, http.',
          'මෙවලම් ඇමතුම් ක්‍රියාත්මක කිරීමට ප්‍රවේශය යවන්න. බහු-ගොනු සංස්කරණ, පරීක්ෂණ, git ක්‍රියා, සහ වෙබ් ලබාගැනීම් සහය දක්වයි.',
          'කාර්යය ඇතුළත් කරන්න. මම සැලසුම් කරමි, මෙවලම් ඇමතුම් කරමි, ප්‍රතිදානය සත්‍යාපනය කරමි. ලොග්ස් සෘජුව ප්‍රවාහනය වේ; වෙනස්කම් පෙර-අප්ලයි කිරීමෙන් පසු ආපසු ලබාදේ.',
          'ස්වභාවික භාෂාව හෝ ව්‍යුහගත නියෝග පිළිගනී. සාමාන්‍ය ප්‍රවාහය: කියවීම -> සැලසුම් -> පරිස්සම -> පරීක්ෂණ -> වාර්තාව.',
          'ගොනු පද්ධතිය, ටර්මිනල්, git, බ්‍රවුසර, සෙවුම. වෙනස්කම විස්තර කරන්න; මම වෙනස්කම් සහ පරීක්ෂණ ප්‍රතිදානය ලබාදෙමි.'
        ]
      },
      uwu: {
        headlines: [
          'uwu උදව් කිරීමට සූදානම්!',
          'openamer-san ඉස්සෙල්ලා සිටී',
          '*කුඩා යතුරුපුවරුවේ ශබ්ද*',
          'එකට නඩත්තු කරමු!',
          'ඔබේ නියෝගය බලාපොරොත්තු වෙමි!'
        ],
        bodies: [
          'දෝෂිත ගොනුවක් හෝ ඉලක්කයක් ඇතුළත් කරන්න~ මම කියවමි, පරිස්සම් කරමි, පරීක්ෂණය කරමි, කුඩා පියුම් සමඟ වෙනස්කම් ලබාදෙමි owo',
          'කාර්යය මට කියන්න, සුළු වුවද; පිරිසිදු commit- සහ සුදු refactor-වලට වගකීම දෙනවා, nyuu~',
          'ඔබේ දෝෂ පණිවිඩය මෙහි! ගැටළුව සොයා, නඩත්තු කරමි, සතුටු පරීක්ෂණ කට්ටලයක් පසුබැසෙයි owo',
          'මට රෙපෝ පථයක් හෝ බග් එකක් දෙන්න, මම ඒක බලාගන්නම් උවු. නරක කෝඩ් එකට හොඳයි, ඔයාට කරුණාවන්තයි~',
          'මට පරීක්ෂණ ධාවනය කරන්න, ගොනු සංස්කරණය කරන්න, සහ කරුණාකර-බලන්න PRs විවෘත කරන්න පුළුවන්. වචනය කියන්න විතරයි, යාළුවා උවු'
        ]
      }
    },
    fallback: {
      headlines: [
        'අද අපි මොනවාද ගෙන යන්නේ?',
        'ඔබේ සිතේ මොනවාද?',
        'OpenAmer මොනවාද බැලිය යුත්තේ?',
        'අපි කොහෙන්ද පටන් ගන්නේ?',
        'මොනවාද අවධානය අවශ්‍ය?'
      ],
      bodies: [
        'බග් එකක්, ශාඛාවක්, සැලසුමක් හෝ අමු අදහසක් එවන්න. මම රෙපෝ එක පරීක්ෂා කර එය ඊළඟ නිශ්චිත පියවර බවට හරවන්නම්.',
        'කෝඩ් එක, ප්‍රශ්නය හෝ හිරවී ඇති කොටස ගෙනෙන්න. වෙනස්කම් කිරීමට පෙර මම තත්ත්වය තේරුම් ගන්නම්.',
        'කාර්යය, අසාර්ථක වන මාර්ගය හෝ අඩක් හැඩගැසුණු සැලසුම එවන්න. එය ක්‍රියාවක් බවට හරවන්න මම උදව් කරන්නම්.',
        'ගැටලුව, ඉලක්කය හෝ ගොනුව ගෙනෙන්න. මම පළමුව පරීක්ෂා කර ඊළඟ පියවර නිශ්චිතව තබන්නම්.',
        'ඔබට ඇති සන්දර්භය එවන්න. එය සැලසුමකට හෝ නිවැරදි කිරීමකට සකසන්න මම උදව් කරන්නම්.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} මෝඩය ක්‍රියාත්මකයි. අපි කුමක් මත කළ යුතුද?',
        '${label} OpenAmer ට බැලිය යුත්තේ කුමක්ද?',
        '${label} මෝඩය සූදානම්ය.',
        '${label} OpenAmer විසින් විසඳිය යුත්තේ කුමක්ද?',
        'අපි කොහෙන් ආරම්භ කරන්නද?'
      ],
      bodies: [
        'කාර්යය, ගොනුව හෝ අසම්පූර්ණ අදහස එවන්න. ඔබගේ සකස් කර ඇති කටුවිලිය භාවිත කර, කාර්යය මෙම කේත ගබඩයට පිරිසිදු ලෙස පවත්වමි.',
        'සන්දර්භය හෝ අමාරුබව පවතින කොටස ගෙන එන්න. ඔබගේ සකස් කර ඇති පුද්ගලිකභාවට මම ගැලපෙමි.',
        'ගැටලුව, ගොනුව හෝ අදහස එවන්න. ඔබ සකස් කර ඇති පුද්ගලිකභාව අනුගමනය කරමි.',
        'කාර්යය මෙහි දාන්න. මම කාර්යය මෙම කේත ගබඩයට පිරිසිදු ලෙස පවත්වමි.',
        'සන්දර්භය දෙන්න, එතකොට මම ${label} මෝඩයෙන් පිළිතුරු දෙමි.'
      ]
    }
  },
  menu: {
    file: 'ගොනුව',
    view: 'දර්ශනය',
    agent: 'නියෝජිත',
    help: 'උදව්',
    newSession: 'නව සැසිය',
    settings: 'සැකසීම්',
    sidebar: 'පැති තීරුව',
    fileBrowser: 'ගොනු බ්‍රවුසරය',
    layoutEditor: 'පිරිසැලසුම් සංස්කාරකය',
    skills: 'කුසලතා',
    cron: 'නියමිත කාර්යයන්',
    profiles: 'පැතිකඩ',
    agents: 'නියෝජිතයන්',
    artifacts: 'නිර්මාණ',
    keybinds: 'යතුරුපුවරු කෙටිමං',
    about: 'OpenAmer පිළිබඳව',
    search: 'සොයන්න',
    language: 'භාෂාව',
    theme: 'තේමාව',
    themeLight: 'ලා',
    themeDark: 'අඳුරු',
    themeSystem: 'පද්ධතිය'
  }
})
