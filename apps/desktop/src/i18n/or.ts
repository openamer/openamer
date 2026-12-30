import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// or — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const or = defineLocale({
  notifications: {
    voice: {
      transcriptionUnavailable: 'ଭଏସ୍ ଟ୍ରାନ୍ସକ୍ରିପ୍ସନ୍ ଏପର୍ଯ୍ୟନ୍ତ ଉପଲବ୍ଧ ନାହିଁ।',
      tryRecordingAgain: 'ପୁଣି ରେକର୍ଡିଂ କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।',
      unavailable: 'ଭଏସ୍ ଉପଲବ୍ଧ ନାହିଁ',
      configureSpeechToText: 'ଭଏସ୍ ମୋଡ୍ ବ୍ୟବହାର କରିବା ପାଇଁ ସ୍ପିଚ୍-ଟୁ-ଟେକ୍ସଟ୍ ସେଟ୍ କରନ୍ତୁ।',
      couldNotStartSession: 'ଭଏସ୍ ସେସନ୍ ଆରମ୍ଭ କରିପାରିଲୁ ନାହିଁ',
      microphoneAccessDenied: 'ମାଇକ୍ରୋଫୋନ୍ ପ୍ରବେଶ ଅଗ୍ରାହ୍ୟ।',
      microphoneConstraintsUnsupported: 'ଏହି ଡିଭାଇସ୍ ମାଇକ୍ରୋଫୋନ୍ ପ୍ରତିବନ୍ଧକଗୁଡ଼ିକୁ ସମର୍ଥନ କରେ ନାହିଁ।',
      microphoneFailed: 'ମାଇକ୍ରୋଫୋନ୍ ବିଫଳ ହେଲା',
      microphoneInUse: 'ମାଇକ୍ରୋଫୋନ୍ ଅନ୍ୟ ଆପ୍ ଦ୍ୱାରା ପୂର୍ବରୁ ବ୍ୟବହାରରେ ଅଛି।',
      microphonePermissionDenied: 'ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ଅଗ୍ରାହ୍ୟ ହୋଇଛି।',
      microphoneStartFailed: 'ମାଇକ୍ରୋଫୋନ୍ ରେକର୍ଡିଂ ଆରମ୍ଭ କରିପାରିଲୁ ନାହିଁ।',
      microphoneUnsupported: 'ଏହି ରନ୍ଟାଇମ୍ ମାଇକ୍ରୋଫୋନ୍ ରେକର୍ଡିଂକୁ ସମର୍ଥନ କରେ ନାହିଁ।',
      noMicrophone: 'କୌଣସି ମାଇକ୍ରୋଫୋନ୍ ମିଳିଲା ନାହିଁ।',
      noSpeechDetected: 'କୌଣସି କଥନ ଚିହ୍ନଟ ହେଲା ନାହିଁ',
      playbackFailed: 'ଭଏସ୍ ପ୍ଲେବ୍ୟାକ୍ ବିଫଳ ହେଲା',
      recordingFailed: 'ଭଏସ୍ ରେକର୍ଡିଂ ବିଫଳ ହେଲା',
      transcriptionFailed: 'ଭଏସ୍ ଟ୍ରାନ୍ସକ୍ରିପ୍ସନ୍ ବିଫଳ ହେଲା'
    },
    native: {
      approvalTitle: 'ଅନୁମୋଦନ ଆବଶ୍ୟକ',
      approveAction: 'ଅନୁମୋଦନ କରନ୍ତୁ',
      rejectAction: 'ପ୍ରତ୍ୟାଖ୍ୟାନ କରନ୍ତୁ',
      inputTitle: 'ଇନପୁଟ୍ ଆବଶ୍ୟକ',
      inputBody: 'OpenAmer ଆପଣଙ୍କ ପ୍ରତିକ୍ରିୟା ଅପେକ୍ଷା କରୁଛି।',
      turnDoneTitle: 'OpenAmer ସମାପ୍ତ ହୋଇଛି',
      turnDoneBody: 'ପ୍ରତିକ୍ରିୟା ପ୍ରସ୍ତୁତ।',
      turnErrorTitle: 'ଟର୍ନ ବିଫଳ ହେଲା',
      backgroundDoneTitle: 'ବ୍ୟାକଗ୍ରାଉଣ୍ଡ କାର୍ଯ୍ୟ ସମାପ୍ତ ହୋଇଛି',
      backgroundFailedTitle: 'ବ୍ୟାକଗ୍ରାଉଣ୍ଡ କାର୍ଯ୍ୟ ବିଫଳ ହେଲା',
      creditsTitle: 'କ୍ରେଡିଟ୍'
    },
    region: 'ବିଜ୍ଞପ୍ତିଗୁଡ଼ିକ',
    hide: 'ଲୁଚାନ୍ତୁ',
    show: 'ଦେଖାନ୍ତୁ',
    clearAll: 'ସବୁ ପରିଷ୍କାର କରନ୍ତୁ',
    dismiss: 'ବିଜ୍ଞପ୍ତି ଖାରଜ କରନ୍ତୁ',
    details: 'ବିବରଣୀ',
    copyDetail: 'ବିବରଣୀ କପି କରନ୍ତୁ',
    copyDetailFailed: 'ବିଜ୍ଞପ୍ତି ବିବରଣୀ କପି କରିପାରିଲୁ ନାହିଁ',
    backendOutOfDateTitle: 'ବ୍ୟାକେଣ୍ଡ ପୁରୁଣା ହୋଇଗଲା',
    backendOutOfDateMessage:
      'ଆପଣଙ୍କ OpenAmer ବ୍ୟାକେଣ୍ଡ ଏହି ଡେସ୍କଟପ୍ ବିଲ୍ଡଠାରୁ ପୁରୁଣା ଏବଂ ସଠିକ୍ ଭାବରେ କାମ ନକରିପାରେ। ସେମାନଙ୍କୁ ମେଳ କରିବାକୁ ଅଦ୍ୟତନ କରନ୍ତୁ।',
    installMethodUnsupportedTitle: 'ଅସମର୍ଥିତ ସ୍ଥାପନ ପଦ୍ଧତି',
    updateOpenAmer: 'OpenAmer ଅଦ୍ୟତନ କରନ୍ତୁ',
    updateReadyTitle: 'ଅଦ୍ୟତନ ପ୍ରସ୍ତୁତ',
    seeWhatsNew: 'ନୂତନ କଣ ଅଛି ଦେଖନ୍ତୁ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ପାଇଁ ELEVENLABS_API_KEY ଆବଶ୍ୟକ।',
      elevenLabsRejectedKey: 'ElevenLabs API କୀକୁ ଅଗ୍ରାହ୍ୟ କଲା (401)।',
      gatewayAuthFailed: 'ଗେଟୱେ ପ୍ରମାଣୀକରଣ ବିଫଳ ହେଲା — ଆପଣଙ୍କ API_SERVER_KEY ଯାଞ୍ଚ କରନ୍ତୁ।',
      methodNotAllowed:
        'ଡେସ୍କଟପ୍ ବ୍ୟାକେଣ୍ଡ ସେହି ଅନୁରୋଧକୁ ଅଗ୍ରାହ୍ୟ କଲା (405 ପଦ୍ଧତି ଅନୁମୋଦିତ ନୁହେଁ)। OpenAmer Desktop ପୁନଃଚାଲୁ କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।',
      microphonePermission: 'ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ଅଗ୍ରାହ୍ୟ ହୋଇଛି।',
      openaiRejectedApiKey: 'OpenAI API କୀକୁ ଅଗ୍ରାହ୍ୟ କଲା।',
      openaiTtsNeedsKey: 'OpenAI TTS ପାଇଁ VOICE_TOOLS_OPENAI_KEY କିମ୍ବା OPENAI_API_KEY ଆବଶ୍ୟକ।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI odrzuciło klucz API (${status} invalid_api_key).`
    },
    more: count => `ଆହୁରି ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ନୂଆ ପରିବର୍ତ୍ତନ${count === 1 ? '' : 's'} ଉପଲବ୍ଧ।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer କ୍ରେଡିଟ୍ ସମାପ୍ତ',
    fallbackMessage: 'ଆପଣଙ୍କ ଖାତାରେ କ୍ରେଡିଟ୍ ସମାପ୍ତ ହୋଇଛି। ଜାରି ରଖିବାକୁ କ୍ରେଡିଟ୍ ଯୋଡନ୍ତୁ।',
    openBilling: 'ବିଲିଂ ଖୋଲନ୍ତୁ',
    addCredits: 'କ୍ରେଡିଟ୍ ଯୋଡନ୍ତୁ',
    dismiss: 'ଖାରଜ କରନ୍ତୁ',
    titleProvider: provider => `Brak kredytów — ${provider}`
  },
  titlebar: {
    hideSidebar: 'ସାଇଡବାର୍ ଲୁଚାନ୍ତୁ',
    showSidebar: 'ସାଇଡବାର୍ ଦେଖାନ୍ତୁ',
    search: 'ଖୋଜନ୍ତୁ',
    searchTitle: 'ସେସନ୍, ଭ୍ୟୁ ଏବଂ କାର୍ଯ୍ୟ ଖୋଜନ୍ତୁ',
    swapSidebarSides: 'ସାଇଡବାର୍ ପାର୍ଶ୍ୱ ବଦଳାନ୍ତୁ',
    swapSidebarSidesTitle: 'ସେସନ୍ ଏବଂ ଫାଇଲ୍ ବ୍ରାଉଜର୍ ପାର୍ଶ୍ୱ ବଦଳାନ୍ତୁ',
    hideRightSidebar: 'ଡାହାଣ ସାଇଡବାର୍ ଲୁଚାନ୍ତୁ',
    showRightSidebar: 'ଡାହାଣ ସାଇଡବାର୍ ଦେଖାନ୍ତୁ',
    muteHaptics: 'ହ୍ୟାପ୍ଟିକ୍ସ ମ୍ୟୁଟ୍ କରନ୍ତୁ',
    unmuteHaptics: 'ହ୍ୟାପ୍ଟିକ୍ସ ଅନମ୍ୟୁଟ୍ କରନ୍ତୁ',
    openSettings: 'ସେଟିଂସ୍ ଖୋଲନ୍ତୁ',
    openStarmap: 'ମେମୋରୀ ଗ୍ରାଫ୍ ଖୋଲନ୍ତୁ',
    openKeybinds: 'କୀବୋର୍ଡ୍ ସର୍ଟକଟ୍',
    layoutEditor: 'ଲେଆଉଟ୍ ଏଡିଟର',
    layoutEditorTitle: 'ଲେଆଉଟ୍ ଏଡିଟର — ⌘-କ୍ଲିକ୍ ଲେଆଉଟ୍ ରିସେଟ୍ କରେ',
    minimize: 'ନ୍ୟୁନତମ',
    maximize: 'ଅଧିକତମ',
    closeWindow: 'ବନ୍ଦ'
  },
  keybinds: {
    title: 'କୀବୋର୍ଡ୍ ସର୍ଟକଟ୍',
    search: 'ସର୍ଟକଟ୍ ଖୋଜନ୍ତୁ…',
    rebind: 'ପୁନଃବାଇଣ୍ଡ',
    reset: 'ଡିଫଲ୍ଟକୁ ରିସେଟ୍ କରନ୍ତୁ',
    resetAll: 'ସବୁ ରିସେଟ୍ କରନ୍ତୁ',
    pressKey: 'ଏକ କୀ ଦବାନ୍ତୁ…',
    actions: {
      'view.showTerminal': 'ଟର୍ମିନାଲ ଟୋଗଲ କରନ୍ତୁ',
      'view.newTerminal': 'ନୂତନ ଟର୍ମିନାଲ',
      'view.nextTerminal': 'ପରବର୍ତ୍ତୀ ଟର୍ମିନାଲ',
      'view.prevTerminal': 'ପୂର୍ବବର୍ତ୍ତୀ ଟର୍ମିନାଲ',
      'view.closeTerminal': 'ଟର୍ମିନାଲ ବନ୍ଦ କରନ୍ତୁ',
      'view.terminalSelection': 'ଟର୍ମିନାଲ ଚୟନକୁ କମ୍ପୋଜରକୁ ପଠାନ୍ତୁ',
      'view.closeTab': 'ଟ୍ୟାବ ବନ୍ଦ କରନ୍ତୁ',
      'view.reopenTab': 'ବନ୍ଦ ଟ୍ୟାବ ପୁନଃ ଖୋଲନ୍ତୁ',
      'view.flipPanes': 'ସାଇଡବାର ପାର୍ଶ୍ୱ ବଦଳାନ୍ତୁ',
      'appearance.toggleMode': 'ଲାଇଟ / ଡାର୍କ ଟୋଗଲ କରନ୍ତୁ',
      'profile.default': 'ଡିଫଲ୍ଟ ପ୍ରୋଫାଇଲକୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.1': 'ପ୍ରୋଫାଇଲ 1 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.2': 'ପ୍ରୋଫାଇଲ 2 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.3': 'ପ୍ରୋଫାଇଲ 3 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.4': 'ପ୍ରୋଫାଇଲ 4 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.5': 'ପ୍ରୋଫାଇଲ 5 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.6': 'ପ୍ରୋଫାଇଲ 6 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.7': 'ପ୍ରୋଫାଇଲ 7 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.8': 'ପ୍ରୋଫାଇଲ 8 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.9': 'ପ୍ରୋଫାଇଲ 9 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.10': 'ପ୍ରୋଫାଇଲ 10 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.11': 'ପ୍ରୋଫାଇଲ 11 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.12': 'ପ୍ରୋଫାଇଲ 12 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.13': 'ପ୍ରୋଫାଇଲ 13 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.14': 'ପ୍ରୋଫାଇଲ 14 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.15': 'ପ୍ରୋଫାଇଲ 15 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.16': 'ପ୍ରୋଫାଇଲ 16 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.17': 'ପ୍ରୋଫାଇଲ 17 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.switch.18': 'ପ୍ରୋଫାଇଲ 18 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'profile.next': 'ପରବର୍ତ୍ତୀ ପ୍ରୋଫାଇଲ',
      'profile.prev': 'ପୂର୍ବବର୍ତ୍ତୀ ପ୍ରୋଫାଇଲ',
      'profile.toggleAll': 'ସମସ୍ତ ପ୍ରୋଫାଇଲ ଦୃଶ୍ୟ ଟୋଗଲ କରନ୍ତୁ',
      'profile.create': 'ପ୍ରୋଫାଇଲ ସୃଷ୍ଟି କରନ୍ତୁ',
      'composer.send': 'ସନ୍ଦେଶ ପଠାନ୍ତୁ',
      'composer.newline': 'ନୂତନ ଧାଡ଼ି ଭର୍ତ୍ତି କରନ୍ତୁ',
      'composer.steer': 'ଚାଲୁଥିବା ଟର୍ନକୁ ନିର୍ଦ୍ଦେଶ ଦିଅନ୍ତୁ',
      'composer.queue': 'ସନ୍ଦେଶ କ୍ୟୁ କରନ୍ତୁ',
      'composer.sendQueued': 'କ୍ୟୁରେ ଥିବା ପରବର୍ତ୍ତୀ ଟର୍ନ ପଠାନ୍ତୁ',
      'composer.mention': 'ଫାଇଲ, ଫୋଲ୍ଡର, URLs ରେଫରେନ୍ସ କରନ୍ତୁ',
      'composer.slash': 'ସ୍ଲାଶ କମାଣ୍ଡ ପାଲେଟ୍',
      'keybinds.openPanel': 'କୀବୋର୍ଡ ସର୍ଟକଟ୍ ଖୋଲନ୍ତୁ',
      'nav.commandPalette': 'କମାଣ୍ଡ ପାଲେଟ୍ ଖୋଲନ୍ତୁ',
      'nav.commandCenter': 'କମାଣ୍ଡ ସେଣ୍ଟର ଖୋଲନ୍ତୁ',
      'nav.settings': 'ସେଟିଂସ୍ ଖୋଲନ୍ତୁ',
      'nav.profiles': 'ପ୍ରୋଫାଇଲ୍ସ ଖୋଲନ୍ତୁ',
      'nav.skills': 'ସ୍କିଲ୍ସ ଖୋଲନ୍ତୁ',
      'nav.messaging': 'ମେସେଜିଂ ଖୋଲନ୍ତୁ',
      'nav.artifacts': 'ଆର୍ଟିଫାକ୍ଟସ୍ ଖୋଲନ୍ତୁ',
      'nav.cron': 'ଅନୁସୂଚିତ କାର୍ଯ୍ୟଗୁଡ଼ିକ ଖୋଲନ୍ତୁ',
      'nav.agents': 'ଏଜେଣ୍ଟସ୍ ଖୋଲନ୍ତୁ',
      'session.new': 'ନୂତନ ସେସନ୍',
      'session.newTab': 'ନୂତନ ସେସନ୍ ଟ୍ୟାବ୍',
      'session.newWindow': 'ନୂତନ ୱିଣ୍ଡୋ',
      'session.next': 'ପରବର୍ତ୍ତୀ ସେସନ୍',
      'session.prev': 'ପୂର୍ବ ସେସନ୍',
      'session.slot.1': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 1 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.2': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 2 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.3': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 3 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.4': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 4 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.5': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 5 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.6': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 6 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.7': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 7 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.8': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 8 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.slot.9': 'ସାମ୍ପ୍ରତିକ ସେସନ୍ 9 କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ',
      'session.focusSearch': 'ସେସନ୍ସ ଖୋଜନ୍ତୁ',
      'session.togglePin': 'ବର୍ତ୍ତମାନ ସେସନ୍ ପିନ୍ / ଅନପିନ୍ କରନ୍ତୁ',
      'workspace.newWorktree': 'ନୂତନ ୱାର୍କଟ୍ରି',
      'composer.focus': 'କମ୍ପୋଜରକୁ ଫୋକସ୍ କରନ୍ତୁ',
      'composer.modelPicker': 'ମଡେଲ୍ ପିକର୍ ଖୋଲନ୍ତୁ',
      'composer.voice': 'ଭଏସ୍ ସଂଳାପ ଆରମ୍ଭ / ବନ୍ଦ କରନ୍ତୁ',
      'view.toggleSidebar': 'ସେସନ୍ସ ସାଇଡବାର୍ ଟୋଗଲ୍ କରନ୍ତୁ',
      'view.toggleRightSidebar': 'ଫାଇଲ୍ ବ୍ରାଉଜର୍ ଟୋଗଲ୍ କରନ୍ତୁ',
      'view.toggleReview': 'ସମୀକ୍ଷା ପେନ୍ ଟୋଗଲ୍ କରନ୍ତୁ',
      'view.showFiles': 'ଫାଇଲ୍ ବ୍ରାଉଜର୍ ଦେଖାନ୍ତୁ',
      'composer.help': 'Szybka pomoc',
      'composer.history': 'Przełącz okno pop-up / historię',
      'composer.cancel': 'Zamknij okno pop-up · anuluj uruchamianie'
    },
    set: 'ସେଟ୍',
    categories: {
      composer: 'କମ୍ପୋଜର',
      profiles: 'ପ୍ରୋଫାଇଲ୍ସ',
      session: 'ସେସନ୍',
      navigation: 'ନାଭିଗେସନ୍',
      view: 'ଭ୍ୟୁ'
    },
    subtitle: open => `Kliknij skrót, aby go zmienić · ${open} ponownie otwiera ten panel.`,
    conflictWith: label => `Przypisane również do „${label}”`
  },
  common: {
    apply: 'ପ୍ରୟୋଗ କରନ୍ତୁ',
    back: 'ପଛକୁ',
    save: 'ସଞ୍ଚୟ କରନ୍ତୁ',
    saving: 'ସଞ୍ଚୟ ହେଉଛି…',
    cancel: 'ବାତିଲ୍ କରନ୍ତୁ',
    change: 'ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
    choose: 'ଚୟନ କରନ୍ତୁ',
    clear: 'ସଫା କରନ୍ତୁ',
    close: 'ବନ୍ଦ କରନ୍ତୁ',
    collapse: 'ସଙ୍କୁଚିତ କରନ୍ତୁ',
    confirm: 'ନିଶ୍ଚିତ କରନ୍ତୁ',
    connect: 'ସଂଯୋଗ କରନ୍ତୁ',
    connecting: 'ସଂଯୋଗ ହେଉଛି',
    continue: 'ଆଗକୁ ବଢ଼ନ୍ତୁ',
    copied: 'କପି ହୋଇଛି',
    copy: 'କପି କରନ୍ତୁ',
    copyFailed: 'କପି ବିଫଳ ହେଲା',
    delete: 'ଡିଲିଟ୍ କରନ୍ତୁ',
    docs: 'ଡକ୍ୟୁମେଣ୍ଟସ୍',
    done: 'ସମ୍ପନ୍ନ',
    error: 'ତ୍ରୁଟି',
    expand: 'ବିସ୍ତାର କରନ୍ତୁ',
    failed: 'ବିଫଳ ହେଲା',
    formatJson: 'JSON ଫର୍ମାଟ୍ କରନ୍ତୁ',
    free: 'ମାଗଣା',
    loading: 'ଲୋଡ୍ ହେଉଛି…',
    notSet: 'ସେଟ୍ ହୋଇନାହିଁ',
    refresh: 'ରିଫ୍ରେସ୍ କରନ୍ତୁ',
    remove: 'ଅପସାରଣ କରନ୍ତୁ',
    replace: 'ବଦଳାନ୍ତୁ',
    retry: 'ପୁନଃଚେଷ୍ଟା କରନ୍ତୁ',
    run: 'ଚଲାନ୍ତୁ',
    send: 'ପଠାନ୍ତୁ',
    set: 'ସେଟ୍ କରନ୍ତୁ',
    skip: 'ଛାଡ଼ିଦିଅନ୍ତୁ',
    update: 'ଅପଡେଟ୍ କରନ୍ତୁ',
    on: 'ଚାଲୁ',
    off: 'ବନ୍ଦ',
    tryHint: term => `Próbuj „${term}”`
  },
  fileMenu: {
    revealFinder: 'Finder ରେ ଦେଖାନ୍ତୁ',
    revealExplorer: 'File Explorer ରେ ଦେଖାନ୍ତୁ',
    revealFileManager: 'ଧାରକ ଫୋଲ୍ଡର ଖୋଲନ୍ତୁ',
    revealInSidebar: 'ଫାଇଲ୍‌ଟ୍ରିରେ ଦେଖାନ୍ତୁ',
    copyPath: 'ପଥ କପି କରନ୍ତୁ',
    copyRelativePath: 'ସାପେକ୍ଷ ପଥ କପି କରନ୍ତୁ',
    rename: 'ନାମ ବଦଳାନ୍ତୁ…',
    delete: 'ଡିଲିଟ୍ କରନ୍ତୁ',
    renameTitle: 'ନାମ ବଦଳାନ୍ତୁ',
    renameLabel: 'ନୂଆ ନାମ',
    deleteBody: 'ଏହା ଟ୍ରାଶ୍‌କୁ ସ୍ଥାନାନ୍ତରିତ ହେବ — ସେଠାରୁ ଆପଣ ପୁନଃସ୍ଥାପିତ କରିପାରିବେ।',
    pathCopied: 'ପଥ କପି ହେଲା',
    deleteTitle: name => `Usunąć ${name}?`
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'ସାଇନ୍-ଇନ୍ ଅସମ୍ପୂର୍ଣ୍ଣ',
      signInIncompleteMessage: 'ପ୍ରମାଣୀକରଣ ସମାପ୍ତ ହେବା ପୂର୍ବରୁ ଲଗଇନ୍ ୱିଣ୍ଡୋ ବନ୍ଦ ହୋଇଗଲା।',
      signInFailed: 'ସାଇନ୍-ଇନ୍ ବିଫଳ ହେଲା',
      signInToRemoteGateway: 'ରିମୋଟ୍ ଗେଟୱେକୁ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ',
      identityProvider: 'ଆପଣଙ୍କ ପରିଚୟ ପ୍ରଦାନକାରୀ',
      title: 'OpenAmer ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ',
      description:
        'ପୃଷ୍ଠଭୂମି ଗେଟ୍‌ୱେ ଉଠିଲା ନାହିଁ। ତଳେ ଦିଆଯାଇଥିବା ପୁନରୁଦ୍ଧାର ପଦକ୍ଷେପଗୁଡ଼ିକରୁ ଗୋଟିଏ ଚେଷ୍ଟା କରନ୍ତୁ। ଏଠାରେ କିଛି ଆପଣଙ୍କ ଚାଟ୍ କିମ୍ବା ସେଟିଂସ୍ ଡିଲିଟ୍ କରେ ନାହିଁ।',
      remoteTitle: 'ରିମୋଟ୍ ଗେଟ୍‌ୱେ ସାଇନ୍-ଇନ୍ ଆବଶ୍ୟକ',
      remoteDescription:
        'ଆପଣଙ୍କ ରିମୋଟ୍ ଗେଟ୍‌ୱେ ସେସନ୍ ସମାପ୍ତ ହୋଇଛି। ପୁନଃସଂଯୋଗ ପାଇଁ ପୁଣି ସାଇନ୍-ଇନ୍ କରନ୍ତୁ। ଏଠାରେ କିଛି ଆପଣଙ୍କ ଚାଟ୍ କିମ୍ବା ସେଟିଂସ୍ ଡିଲିଟ୍ କରେ ନାହିଁ।',
      retry: 'ପୁନଃଚେଷ୍ଟା',
      repairInstall: 'ସଂସ୍ଥାପନ ମରାମତି',
      useLocalGateway: 'ସ୍ଥାନୀୟ ଗେଟ୍‌ୱେ ବ୍ୟବହାର କରନ୍ତୁ',
      gatewaySettings: 'ଗେଟ୍‌ୱେ ସେଟିଂସ୍',
      back: 'ଫେରନ୍ତୁ',
      openLogs: 'ଲଗ୍ ଖୋଲନ୍ତୁ',
      repairHint: 'ମରାମତି ଇନଷ୍ଟଲର୍ ପୁନଃଚାଲିତ କରେ ଏବଂ ନୂଆ ମେସିନ୍‌ରେ କିଛି ମିନିଟ୍ ନେଇପାରେ।',
      signOutAndSignIn: 'ସାଇନ୍ ଆଉଟ୍ ଓ ସାଇନ୍ ଇନ୍',
      remoteFailureHint:
        'ଗେଟ୍‌ୱେ ସେଟିଂସ୍ ଅଧୀନରେ ଗେଟ୍‌ୱେ URL ଏବଂ ସାଇନ୍-ଇନ୍ ଯାଞ୍ଚ କରନ୍ତୁ, କିମ୍ବା ସ୍ଥାନୀୟ ଗେଟ୍‌ୱେକୁ ସ୍ୱିଚ୍ କରନ୍ତୁ।',
      hideRecentLogs: 'ସମ୍ପ୍ରତି ଲଗ୍ ଲୁଚାନ୍ତୁ',
      showRecentLogs: 'ସମ୍ପ୍ରତି ଲଗ୍ ଦେଖାନ୍ତୁ',
      signedInTitle: 'ସାଇନ୍ ଇନ୍ ହୋଇଛି',
      signedInMessage: 'ରିମୋଟ୍ ଗେଟ୍‌ୱେକୁ ପୁନଃସଂଯୋଗ କରୁଛି…',
      remoteSignInHint: signInLabel =>
        `Wylogowuje z zapisanej zdalnej sesji przeglądarki, a następnie otwiera ${signInLabel}. Użyj lokalnej bramy, aby przełączyć się na dołączony backend.`,
      signInWithProvider: provider => `Zaloguj się przez ${provider}`
    },
    ready: 'OpenAmer ଡେସ୍କଟପ୍ ପ୍ରସ୍ତୁତ',
    steps: {
      connectingGateway: 'ଲାଇଭ୍ ଡେସ୍କଟପ୍ ଗେଟ୍‌ୱେ ସଂଯୋଗ କରୁଛି',
      loadingSettings: 'OpenAmer ସେଟିଂସ୍ ଲୋଡ୍ ହେଉଛି',
      loadingSessions: 'ସମ୍ପ୍ରତି ସେସନ୍ ଲୋଡ୍ ହେଉଛି',
      startingDesktopConnection: 'ଡେସ୍କଟପ୍ ସଂଯୋଗ ଆରମ୍ଭ ହେଉଛି',
      startingOpenAmerDesktop: 'OpenAmer ଡେସ୍କଟପ୍ ଆରମ୍ଭ ହେଉଛି…'
    },
    errors: {
      backgroundExited: 'OpenAmer ପୃଷ୍ଠଭୂମି ପ୍ରକ୍ରିୟା ବନ୍ଦ ହୋଇଗଲା।',
      backgroundExitedDuringStartup: 'ଆରମ୍ଭ ସମୟରେ OpenAmer ପୃଷ୍ଠଭୂମି ପ୍ରକ୍ରିୟା ବନ୍ଦ ହୋଇଗଲା।',
      backendStopped: 'ବ୍ୟାକେଣ୍ଡ ବନ୍ଦ ହେଲା',
      desktopBootFailed: 'ଡେସ୍କଟପ୍ ବୁଟ୍ ବିଫଳ ହେଲା',
      gatewayConnectionLost: 'ଗେଟ୍‌ୱେ ସହିତ ସଂଯୋଗ ହଜିଗଲା',
      gatewaySignInRequired: 'ଗେଟ୍‌ୱେ ସାଇନ୍-ଇନ୍ ଆବଶ୍ୟକ',
      ipcBridgeUnavailable: 'ଡେସ୍କଟପ୍ IPC ବ୍ରିଜ୍ ଉପଲବ୍ଧ ନାହିଁ।'
    },
    desktopBootFailedWithMessage: message => `Błąd uruchamiania aplikacji: ${message}`
  },
  settings: {
    gateway: {
      modeTitle: 'ସଂଯୋଗ ମୋଡ୍',
      localTitle: 'ସ୍ଥାନୀୟ ଗେଟୱେ',
      localDesc: 'localhost ଉପରେ ଏକ ବ୍ୟକ୍ତିଗତ OpenAmer ବ୍ୟାକ୍‌ଏଣ୍ଡ ଆରମ୍ଭ କରନ୍ତୁ। ଏହା ଡିଫଲ୍ଟ ଏବଂ ଅଫ୍‌ଲାଇନ୍‌ରେ କାମ କରେ।',
      inheritTitle: 'ଡିଫଲ୍ଟ ଗେଟୱେ ବ୍ୟବହାର କରନ୍ତୁ',
      inheritDesc: 'ଏହି ପ୍ରୋଫାଇଲ୍‌ର ଓଭରରାଇଡ୍ ହଟାନ୍ତୁ ଏବଂ ଡିଫଲ୍ଟ ସଂଯୋଗ ବ୍ୟବହାର କରନ୍ତୁ।',
      remoteTitle: 'ରିମୋଟ୍ ଗେଟୱେ',
      remoteDesc: 'ଏହି ଡେସ୍କଟପ୍ ଶେଲ୍‌କୁ ରିମୋଟ୍ OpenAmer ବ୍ୟାକ୍‌ଏଣ୍ଡ ସହିତ ସଂଯୋଗ କରନ୍ତୁ।',
      remoteAuthHint:
        'ହୋଷ୍ଟେଡ୍ ଗେଟୱେଗୁଡ଼ିକ OAuth କିମ୍ବା ଉପଯୋଗକର୍ତ୍ତାନାମ ଏବଂ ପାସ୍‌ୱାର୍ଡ ବ୍ୟବହାର କରେ; ସ୍ୱ-ହୋଷ୍ଟେଡ୍ ଗେଟୱେଗୁଡ଼ିକ ସେସନ୍ ଟୋକେନ୍ ବ୍ୟବହାର କରିପାରେ।',
      cloudDesc:
        'OpenAmer Cloud‌କୁ ଥରେ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ଖାତାରେ ଥିବା ଏଜେଣ୍ଟଗୁଡ଼ିକରୁ ବାଛନ୍ତୁ — ପେସ୍ଟ କରିବାକୁ URL ନାହିଁ।',
      cloudSignIn: 'OpenAmer Cloud‌କୁ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ',
      cloudSignedIn: 'OpenAmer Cloud‌କୁ ସାଇନ୍ ଇନ୍ ହୋଇଛି',
      cloudNeedsSignIn: 'ଆପଣଙ୍କ ଖାତାରେ ଥିବା ଏଜେଣ୍ଟଗୁଡ଼ିକୁ ଆବିଷ୍କାର କରିବାକୁ OpenAmer Cloud‌କୁ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।',
      cloudSignedInDesc: 'ଆପଣ ସାଇନ୍ ଇନ୍ ହୋଇଛନ୍ତି। ତଳେ ଏକ ଏଜେଣ୍ଟ ବାଛନ୍ତୁ; ସେସନ୍ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ରିଫ୍ରେଶ ହେବ।',
      cloudAgentsTitle: 'ଆପଣଙ୍କ ଏଜେଣ୍ଟଗୁଡ଼ିକ',
      cloudOrgPickerTitle: 'ଏକ ସଂସ୍ଥା ବାଛନ୍ତୁ',
      cloudOrgSelect: 'ବାଛନ୍ତୁ',
      cloudOrgChange: 'ସଂସ୍ଥା ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
      cloudLoadingAgents: 'ଆପଣଙ୍କ ଏଜେଣ୍ଟଗୁଡ଼ିକ ଲୋଡ୍ ହେଉଛି…',
      cloudNoAgents: {
        before: 'ଏହି ଖାତାରେ କୌଣସି ଏଜେଣ୍ଟ ମିଳିଲା ନାହିଁ। ଏଥିରେ ଏକ ତିଆରି କରନ୍ତୁ',
        linkText: 'OpenAmer ପୋର୍ଟାଲ୍',
        after: ', ତାପରେ ରିଫ୍ରେଶ କରନ୍ତୁ।'
      },
      cloudRefresh: 'ରିଫ୍ରେଶ କରନ୍ତୁ',
      cloudConnect: 'ସଂଯୋଗ କରନ୍ତୁ',
      cloudConnecting: 'ସଂଯୋଗ ହେଉଛି…',
      cloudDiscoverFailed: 'ଆପଣଙ୍କ OpenAmer Cloud ଏଜେଣ୍ଟଗୁଡ଼ିକ ଲୋଡ୍ କରିପାରିଲା ନାହିଁ',
      cloudConnectFailed: 'ସେହି ଏଜେଣ୍ଟ ସହିତ ସଂଯୋଗ କରିପାରିଲା ନାହିଁ',
      cloudSignInFailed: 'OpenAmer Cloud ସାଇନ୍-ଇନ୍ ବିଫଳ ହେଲା',
      cloudSignedOutTitle: 'OpenAmer Cloudରୁ ସାଇନ୍ ଆଉଟ୍ ହୋଇଛି',
      cloudSignedOutMessage: 'OpenAmer Cloud ସେସନ୍ ସଫା କରାଯାଇଛି।',
      cloudConnectedTitle: 'ସଂଯୁକ୍ତ',
      cloudConnectedPill: 'ସଂଯୁକ୍ତ',
      cloudAgentProvisioning: 'ପ୍ରୋଭିଜନିଂ…',
      remoteUrlTitle: 'ରିମୋଟ୍ URL',
      remoteUrlDesc: 'ରିମୋଟ୍ ଡ୍ୟାସବୋର୍ଡ ବ୍ୟାକ୍‌ଏଣ୍ଡ ପାଇଁ ବେସ୍ URL। ପାଥ୍ ପ୍ରିଫିକ୍ସ ସମର୍ଥିତ, ଉଦାହରଣ ସ୍ୱରୂପ /openamer।',
      probing: 'ଏହି ଗେଟୱେ କିପରି ପ୍ରମାଣୀକରଣ କରେ ତାହା ଯାଞ୍ଚ ହେଉଛି…',
      probeError:
        'ଏହି ଗେଟୱେ ପର୍ଯ୍ୟନ୍ତ ଏପର୍ଯ୍ୟନ୍ତ ପହଞ୍ଚିପାରିଲା ନାହିଁ। URL ଯାଞ୍ଚ କରନ୍ତୁ — ଏହା ପ୍ରତିକ୍ରିୟା ଦେଲେ ପ୍ରମାଣୀକରଣ ପଦ୍ଧତି ଦେଖାଯିବ।',
      signedIn: 'ସାଇନ୍ ଇନ୍ ହୋଇଛି',
      signIn: 'ସାଇନ୍ ଇନ୍ କରନ୍ତୁ',
      sshHostPickTitle: 'ହୋଷ୍ଟ',
      sshHostPickDesc: '~/.ssh/config ରୁ ଏକ ହୋଷ୍ଟ ଆଲିଆସ୍, କିମ୍ବା ନିଜେ ଟାଇପ୍ କରିବାକୁ କଷ୍ଟମ୍।',
      sshHostCustom: 'କଷ୍ଟମ୍ (ନିଜେ ଲେଖନ୍ତୁ)…',
      sshUserTitle: 'ୟୁଜର',
      sshUserDesc: 'ଖାଲି = ~/.ssh/config କିମ୍ବା ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ୟୁଜର।',
      sshUserPlaceholder: '~/.ssh/config ରୁ',
      sshPortTitle: 'ପୋର୍ଟ',
      sshPortDesc: 'ଖାଲି = 22 କିମ୍ବା ~/.ssh/config ପୋର୍ଟ।',
      sshKeyTitle: 'ପରିଚୟ ଫାଇଲ୍',
      sshKeyDesc: 'ପ୍ରାଇଭେଟ୍ କୀ ପାଥ୍। ଖାଲି = ssh-agent କିମ୍ବା ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer ପାଥ୍ (ଇଚ୍ଛାଧୀନ)',
      sshOpenAmerPathDesc: 'ରିମୋଟ୍ openamer ବାଇନାରୀର ସମ୍ପୂର୍ଣ୍ଣ ପାଥ୍। ଖାଲି = ଅଟୋ-ଡିଟେକ୍ଟ।',
      sshOpenAmerPathPlaceholder: 'ଅଟୋ-ଡିଟେକ୍ଟ',
      sshTestConnection: 'SSH ପରୀକ୍ଷା କରନ୍ତୁ',
      sshConnect: 'ସଂଯୋଗ କରନ୍ତୁ',
      sshButtonsHint: 'ସେଭ୍ ପରବର୍ତ୍ତୀ ଲଞ୍ଚରେ ଲାଗୁ ହେବ। ସଂଯୋଗ ଏବେ ପୁନଃସଂଯୋଗ କରେ।',
      sshIncompleteHost: 'ସଂଯୋଗ କରିବା ପୂର୍ବରୁ ଏକ SSH ହୋଷ୍ଟ ଦିଅନ୍ତୁ।',
      sshErrUnreachable:
        'SSH ମାଧ୍ୟମରେ ସେହି ହୋଷ୍ଟକୁ ପହଞ୍ଚି ପାରିଲୁ ନାହିଁ। ହୋଷ୍ଟ, ପୋର୍ଟ ଏବଂ ଆପଣଙ୍କ ନେଟୱାର୍କ ଯାଞ୍ଚ କରନ୍ତୁ।',
      sshErrAuth:
        'SSH ପ୍ରମାଣୀକରଣ ବିଫଳ ହେଲା। ଆପଣଙ୍କ କୀକୁ ssh-agent (ssh-add) ରେ ଲୋଡ୍ କରନ୍ତୁ ଅଥବା ~/.ssh/config ରେ IdentityFile ସେଟ୍ କରନ୍ତୁ — OpenAmer ssh କୁ ଅଣ-ଇଣ୍ଟରାକ୍ଟିଭ୍ ଭାବରେ ଚଲାଏ।',
      sshErrHostKey:
        'ଆପଣ ଶେଷ ଥର ସଂଯୋଗ କରିବା ପରେ ହୋଷ୍ଟ କୀ ବଦଳିଯାଇଛି। ଏହା ଆଶାନୁରୂପ କି ନାହିଁ ଯାଞ୍ଚ କରନ୍ତୁ, ତାପରେ ssh-keygen -R <host> ଚଲାନ୍ତୁ ଏବଂ ପୁନଃସଂଯୋଗ କରନ୍ତୁ।',
      sshErrNotInstalled:
        'ରିମୋଟ୍ ହୋଷ୍ଟରେ OpenAmer ସ୍ଥାପିତ ହୋଇନାହିଁ। ସେଠାରେ ଏହାକୁ ସ୍ଥାପନ କରନ୍ତୁ (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) କିମ୍ବା OpenAmer ପାଥ୍ ସେଟ୍ କରନ୍ତୁ।',
      sshErrPlatform:
        'ଅସମର୍ଥିତ ରିମୋଟ୍ ପ୍ଲାଟଫର୍ମ। OpenAmer Desktop SSH ମୋଡ୍ Linux, macOS ଏବଂ Windows ରିମୋଟ୍ ହୋଷ୍ଟକୁ ସମର୍ଥନ କରେ।',
      sshErrTimeout: 'SSH ସଂଯୋଗ ସମୟ ସମାପ୍ତ ହେଲା। ହୋଷ୍ଟ ପହଞ୍ଚିବାଯୋଗ୍ୟ ନଥାଇପାରେ କିମ୍ବା ସୁପ୍ତ ଅବସ୍ଥାରେ ଥାଇପାରେ।',
      sshErrUpdateRequired: 'Desktop SSH ସହିତ ସଂଯୋଗ କରିବା ପୂର୍ବରୁ ରିମୋଟ୍ ହୋଷ୍ଟରେ OpenAmer ଅପଡେଟ୍ କରନ୍ତୁ।',
      sshErrUnknown: 'SSH ସଂଯୋଗ ବିଫଳ ହେଲା।',
      loading: 'ଗେଟୱେ ସେଟିଂସ୍ ଲୋଡ୍ ହେଉଛି...',
      unavailableTitle: 'ଗେଟୱେ ସେଟିଂସ୍ ଉପଲବ୍ଧ ନାହିଁ',
      unavailableDesc: 'ଡେସ୍କଟପ୍ IPC ବ୍ରିଜ୍ ଗେଟୱେ ସେଟିଂସ୍ ଉପଲବ୍ଧ କରାଏ ନାହିଁ।',
      title: 'ଗେଟୱେ ସଂଯୋଗ',
      envOverride: 'ପରିବେଶ ସେଟିଂ ଅଗ୍ରାଧିକାର',
      intro:
        'OpenAmer ଡେସ୍କଟପ୍ ସାଧାରଣତଃ ନିଜର ସ୍ଥାନୀୟ ଗେଟୱେ ଆରମ୍ଭ କରେ। ଅନ୍ୟ ଏକ କମ୍ପ୍ୟୁଟରରେ କିମ୍ବା ଏକ ବିଶ୍ୱସ୍ତ ପ୍ରକ୍ସି ପଛରେ ପୂର୍ବରୁ ଚାଲୁଥିବା OpenAmer ବ୍ୟାକଏଣ୍ଡକୁ ଏହି ଆପ୍ ମାଧ୍ୟମରେ ନିୟନ୍ତ୍ରଣ କରିବାକୁ ଦୂରସ୍ଥ ଗେଟୱେ ବ୍ୟବହାର କରନ୍ତୁ। ଏକ ପ୍ରୋଫାଇଲ୍ ପାଇଁ ଅଲଗା ଦୂରସ୍ଥ ହୋଷ୍ଟ ନିର୍ଦ୍ଧାରଣ କରିବାକୁ ତଳେ ସେହି ପ୍ରୋଫାଇଲ୍ ବାଛନ୍ତୁ।',
      appliesTo: 'ପ୍ରଯୁଜ୍ୟ',
      allProfiles: 'ସମସ୍ତ ପ୍ରୋଫାଇଲ୍',
      defaultConnection: 'ନିଜସ୍ୱ ଅଗ୍ରାଧିକାର ସେଟିଂ ନଥିବା ପ୍ରତ୍ୟେକ ପ୍ରୋଫାଇଲ୍ ପାଇଁ ପୂର୍ବନିର୍ଦ୍ଧାରିତ ସଂଯୋଗ।',
      profileConnection: profile =>
        `କେବଳ “${profile}” ସକ୍ରିୟ ପ୍ରୋଫାଇଲ୍ ଥିଲେ ଏହି ସଂଯୋଗ ବ୍ୟବହାର ହୁଏ। ଏହାର ଅଗ୍ରାଧିକାର ସେଟିଂ ହଟାଇବାକୁ ପୂର୍ବନିର୍ଦ୍ଧାରିତ ଗେଟୱେ ବ୍ୟବହାର କରନ୍ତୁ ବାଛନ୍ତୁ।`,
      envOverrideTitle: 'ପରିବେଶ ଚଳଗୁଡ଼ିକ ଏହି ଡେସ୍କଟପ୍ ଅଧିବେଶନକୁ ନିୟନ୍ତ୍ରଣ କରୁଛନ୍ତି।',
      envOverrideDesc:
        'ତଳେ ସଞ୍ଚିତ ସେଟିଂ ବ୍ୟବହାର କରିବାକୁ OPENAMER_DESKTOP_REMOTE_URL ଓ OPENAMER_DESKTOP_REMOTE_TOKEN ର ମୂଲ୍ୟ ହଟାନ୍ତୁ।',
      cloudTitle: 'OpenAmer କ୍ଲାଉଡ୍',
      cloudSignInTitle: 'OpenAmer କ୍ଲାଉଡ୍',
      cloudOrgRole: role => `ଭୂମିକା: ${role}`,
      cloudConnectedTo: name => `${name} ସହିତ ସଂଯୁକ୍ତ।`,
      cloudStatusLabel: status => `ସ୍ଥିତି: ${status}`,
      signOut: 'ସାଇନ୍ ଆଉଟ୍ କରନ୍ତୁ',
      signInWith: provider => `${provider} ସହ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ`,
      authTitle: 'ପ୍ରମାଣୀକରଣ',
      authSignedInPassword:
        'ଏହି ଗେଟୱେ ଏକ ଉପଯୋଗକର୍ତ୍ତା ନାମ ଓ ପାସୱାର୍ଡ ବ୍ୟବହାର କରେ। ଆପଣ ସାଇନ୍ ଇନ୍ କରିଛନ୍ତି; ଅଧିବେଶନ ଆପେ ଆପେ ନବୀକରଣ ହୁଏ।',
      authSignedInOauth: 'ଏହି ଗେଟୱେ OAuth ବ୍ୟବହାର କରେ। ଆପଣ ସାଇନ୍ ଇନ୍ କରିଛନ୍ତି; ଅଧିବେଶନ ଆପେ ଆପେ ନବୀକରଣ ହୁଏ।',
      authNeedsPassword:
        'ଏହି ଗେଟୱେ ଏକ ଉପଯୋଗକର୍ତ୍ତା ନାମ ଓ ପାସୱାର୍ଡ ବ୍ୟବହାର କରେ। ଏହି ଡେସ୍କଟପ୍ ଆପ୍‌କୁ ଅନୁମତି ଦେବାକୁ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।',
      authNeedsOauth: provider =>
        `ଏହି ଗେଟୱେ OAuth ବ୍ୟବହାର କରେ। ଏହି ଡେସ୍କଟପ୍ ଆପ୍‌କୁ ଅନୁମତି ଦେବାକୁ ${provider} ସହ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।`,
      tokenTitle: 'ଅଧିବେଶନ ଟୋକେନ୍',
      tokenDesc: 'REST ଓ ୱେବସକେଟ୍ ପ୍ରବେଶ ପାଇଁ ବ୍ୟବହୃତ ଡ୍ୟାସବୋର୍ଡ ଅଧିବେଶନ ଟୋକେନ୍। ସଞ୍ଚିତ ଟୋକେନ୍ ରଖିବାକୁ ଖାଲି ଛାଡ଼ନ୍ତୁ।',
      existingToken: value => `ବିଦ୍ୟମାନ ଟୋକେନ୍ ${value}`,
      savedToken: 'ସଞ୍ଚିତ',
      pasteSessionToken: 'ସେସନ୍ ଟୋକେନ୍ ଲେପନ କରନ୍ତୁ',
      testRemote: 'ରିମୋଟ୍ ପରୀକ୍ଷା କରନ୍ତୁ',
      saveForRestart: 'ପରବର୍ତ୍ତୀ ପୁନଃଆରମ୍ଭ ପାଇଁ ସଞ୍ଚୟ କରନ୍ତୁ',
      saveAndReconnect: 'ସଞ୍ଚୟ କରି ପୁନଃସଂଯୋଗ କରନ୍ତୁ',
      diagnostics: 'ସମସ୍ୟା ନିଦାନ',
      diagnosticsDesc: 'ଆପଣଙ୍କ ଫାଇଲ୍ ପରିଚାଳକରେ ଡେସ୍କଟପ୍.ଲଗ୍ ଦେଖାନ୍ତୁ — ଗେଟୱେ ଆରମ୍ଭ ନହେଲେ ଏହା ଉପଯୋଗୀ।',
      openLogs: 'ଲଗ୍ ଖୋଲନ୍ତୁ',
      incompleteTitle: 'ରିମୋଟ୍ ଗେଟୱେ ଅସମ୍ପୂର୍ଣ୍ଣ',
      incompleteSignIn: 'ରିମୋଟ୍‌କୁ ବଦଳାଇବା ପୂର୍ବରୁ ଏକ ରିମୋଟ୍ URL ଦିଅନ୍ତୁ ଏବଂ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।',
      incompleteToken: 'ରିମୋଟ୍‌କୁ ବଦଳାଇବା ପୂର୍ବରୁ ଏକ ରିମୋଟ୍ URL ଏବଂ ସେସନ୍ ଟୋକେନ୍ ଦିଅନ୍ତୁ।',
      incompleteSignInTest: 'ପରୀକ୍ଷା କରିବା ପୂର୍ବରୁ ଏକ ରିମୋଟ୍ URL ଦିଅନ୍ତୁ ଏବଂ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।',
      incompleteTokenTest: 'ପରୀକ୍ଷା କରିବା ପୂର୍ବରୁ ଏକ ରିମୋଟ୍ URL ଏବଂ ସେସନ୍ ଟୋକେନ୍ ଦିଅନ୍ତୁ।',
      enterUrlFirst: 'ପ୍ରଥମେ ଏକ ରିମୋଟ୍ URL ଦିଅନ୍ତୁ।',
      restartingTitle: 'ଗେଟୱେ ସଂଯୋଗ ପୁନଃଆରମ୍ଭ ହେଉଛି',
      savedTitle: 'ଗେଟୱେ ସେଟିଂସ୍ ସଞ୍ଚୟ ହୋଇଛି',
      restartingMessage: 'OpenAmer ଡେସ୍କଟପ୍ ସଞ୍ଚିତ ସେଟିଂସ୍ ବ୍ୟବହାର କରି ପୁଣି ସଂଯୋଗ କରିବ — ଶେଲ୍ ଖୋଲା ରହିବ।',
      savedMessage: 'ପରବର୍ତ୍ତୀ ପୁନଃଆରମ୍ଭ ପାଇଁ ସଞ୍ଚୟ ହୋଇଛି।',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ସହ ସଂଯୁକ୍ତ`,
      reachableTitle: 'ରିମୋଟ୍ ଗେଟୱେ ପହଞ୍ଚଯୋଗ୍ୟ',
      signedOutTitle: 'ସାଇନ୍ ଆଉଟ୍ ହୋଇଛି',
      signedOutMessage: 'ରିମୋଟ୍ ଗେଟୱେ ସେସନ୍ ସଫା ହୋଇଛି।',
      failedLoad: 'ଗେଟୱେ ସେଟିଂସ୍ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ',
      signInFailed: 'ସାଇନ୍ ଇନ୍ ବିଫଳ ହୋଇଛି',
      signOutFailed: 'ସାଇନ୍ ଆଉଟ୍ ବିଫଳ ହୋଇଛି',
      testFailed: 'ଦୂରସ୍ଥ ଗେଟୱେ ପରୀକ୍ଷା ବିଫଳ ହେଲା',
      applyFailed: 'ଗେଟୱେ ସେଟିଂସ୍ ଲାଗୁ କରିହେଲା ନାହିଁ',
      saveFailed: 'ଗେଟୱେ ସେଟିଂସ୍ ସଞ୍ଚୟ କରିହେଲା ନାହିଁ',
      sshTitle: 'SSH ମାଧ୍ୟମରେ ସଂଯୋଗ କରନ୍ତୁ',
      sshDesc:
        'OpenAmer କୁ SSH ମାଧ୍ୟମରେ ଦୂରସ୍ଥ ହୋଷ୍ଟରେ ଚାଲୁ କରି ଏହି ଆପ୍ ସହ ଟନେଲ୍ ଦ୍ୱାରା ସଂଯୋଗ କରାଯାଏ — ଆପଣଙ୍କୁ ନିଜେ କିଛି ଚାଲୁ କରିବାକୁ କିମ୍ବା ବାହାରୁ ପ୍ରବେଶ ପାଇଁ ଖୋଲିବାକୁ ପଡ଼ିବ ନାହିଁ। ହୋଷ୍ଟକୁ କି-ଆଧାରିତ SSH ପ୍ରବେଶ କାର୍ଯ୍ୟକ୍ଷମ ଥିବା ଆବଶ୍ୟକ।',
      sshTrustHint:
        'ପ୍ରଥମେ ମିଳିଥିବା ହୋଷ୍ଟ କିକୁ ବିଶ୍ୱସ୍ତ ମାନି ସ୍ଥିର କରାଯାଏ; ପରେ ଏହା ବଦଳିଲେ ସୁରକ୍ଷା ପାଇଁ ସଂଯୋଗ ବନ୍ଦ କରାଯାଏ।',
      sshHostTitle: 'ହୋଷ୍ଟ',
      sshHostDesc: 'ବ୍ୟବହାରକାରୀ@ହୋଷ୍ଟ, କିମ୍ବା ~/.ssh/config ରେ ଥିବା ହୋଷ୍ଟର ବିକଳ୍ପ ନାମ।',
      sshHostPick: 'ଏକ ହୋଷ୍ଟ ବାଛନ୍ତୁ…',
      sshReachable: (host, platform) => `ପହଞ୍ଚଯୋଗ୍ୟ: ${host} (${platform}) — OpenAmer ମିଳିଲା`
    },
    keys: {
      loading: 'API କୀ ଏବଂ କ୍ରେଡେନ୍ସିଆଲ୍ସ ଲୋଡ୍ ହେଉଛି...',
      failedLoad: 'API କୀ ଲୋଡ୍ ହେବାରେ ବିଫଳ ହେଲା',
      empty: 'ଏହି ବର୍ଗରେ ଏପର୍ଯ୍ୟନ୍ତ କିଛି କନଫିଗର୍ ହୋଇନାହିଁ।'
    },
    mcp: {
      loading: 'MCP ସର୍ଭରଗୁଡ଼ିକ ଲୋଡ୍ ହେଉଛି...',
      failedLoad: 'MCP କନଫିଗ୍ ଲୋଡ୍ ହେବାରେ ବିଫଳ ହେଲା',
      nameRequiredTitle: 'ନାମ ଆବଶ୍ୟକ',
      nameRequiredMessage: 'ଏହି MCP ସର୍ଭରକୁ ଏକ କନଫିଗ୍ କୀ ଦିଅନ୍ତୁ।',
      objectRequired: 'ସର୍ଭର କନଫିଗ୍ ଏକ JSON ଅବଜେକ୍ଟ ହେବା ଆବଶ୍ୟକ',
      invalidJson: 'ଅବୈଧ MCP JSON',
      saveFailed: 'ସେଭ୍ ବିଫଳ ହେଲା',
      removeFailed: 'ଅପସାରଣ ବିଫଳ ହେଲା',
      gatewayUnavailableTitle: 'ଗେଟୱେ ଉପଲବ୍ଧ ନାହିଁ',
      gatewayUnavailableMessage: 'MCP ପୁନଃଲୋଡ୍ କରିବା ପୂର୍ବରୁ ଗେଟୱେ ସହିତ ପୁନଃସଂଯୋଗ କରନ୍ତୁ।',
      reloadedTitle: 'MCP ଟୁଲ୍ସ ପୁନଃଲୋଡ୍ ହୋଇଛି',
      reloadedMessage: 'ନୂତନ ଟୁଲ୍ ସ୍କିମାଗୁଡ଼ିକ ନୂଆ ଟର୍ନରେ ଲାଗୁ ହେବ।',
      reloadFailed: 'MCP ପୁନଃଲୋଡ୍ ବିଫଳ ହେଲା',
      savedTitle: 'MCP ସର୍ଭର ସଞ୍ଚୟ ହେଲା',
      savedMessage: name => `MCP ପୁନଃଲୋଡ୍ ପରେ ${name} ଲାଗୁ ହେବ।`,
      newServer: 'ନୂଆ ସର୍ଭର',
      reload: 'MCP ପୁନଃଲୋଡ୍ କରନ୍ତୁ',
      reloading: 'ପୁନଃଲୋଡ୍ ହେଉଛି...',
      emptyTitle: 'କୌଣସି MCP ସର୍ଭର ନାହିଁ',
      emptyDesc: 'MCP ଉପକରଣ ଉପଲବ୍ଧ କରିବାକୁ ଏକ ଷ୍ଟାଣ୍ଡାର୍ଡ ଇନପୁଟ୍/ଆଉଟପୁଟ୍ କିମ୍ବା HTTP ସର୍ଭର ଯୋଡ଼ନ୍ତୁ।',
      disabled: 'ନିଷ୍କ୍ରିୟ',
      editServer: 'ସର୍ଭର ସମ୍ପାଦନ କରନ୍ତୁ',
      name: 'ନାମ',
      serverJson: 'ସର୍ଭର JSON',
      remove: 'ହଟାନ୍ତୁ',
      saveServer: 'ସର୍ଭର ସଞ୍ଚୟ କରନ୍ତୁ',
      test: 'ସଂଯୋଗ ପରୀକ୍ଷା କରନ୍ତୁ',
      testing: 'ପରୀକ୍ଷା ଚାଲିଛି...',
      testOk: count => `ସଂଯୁକ୍ତ — ${count} ସାଧନ${count === 1 ? '' : 's'} ଉପଲବ୍ଧ`,
      testFailed: 'ସଂଯୋଗ ବିଫଳ ହେଲା',
      enableServer: name => `${name} ସକ୍ଷମ କରନ୍ତୁ`,
      disableServer: name => `${name} ଅକ୍ଷମ କରନ୍ତୁ`,
      serverEnabled: name => `${name} ସକ୍ଷମ ହେଲା — ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।`,
      serverDisabled: name => `${name} ଅକ୍ଷମ ହେଲା — ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।`,
      toggleFailed: name => `${name}ର ସ୍ଥିତି ବଦଳାଇବା ବିଫଳ ହେଲା`,
      tabServers: 'ସର୍ଭରଗୁଡ଼ିକ',
      tabCatalog: 'ତାଲିକା',
      catalogLoading: 'MCP ତାଲିକା ଲୋଡ୍ ହେଉଛି...',
      catalogLoadFailed: 'MCP ତାଲିକା ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ',
      catalogEmpty: 'ତାଲିକାରେ କୌଣସି ପ୍ରବେଶ ଉପଲବ୍ଧ ନାହିଁ।',
      catalogInstalled: 'ସଂସ୍ଥାପିତ',
      catalogEnabled: 'ସକ୍ଷମ',
      catalogNeedsInstall: 'ବିଲ୍ଡ ଆବଶ୍ୟକ',
      catalogInstall: 'ସଂସ୍ଥାପନ କରନ୍ତୁ',
      catalogInstalling: 'ସଂସ୍ଥାପନ ହେଉଛି...',
      catalogInstallStarted: name => `${name} ସଂସ୍ଥାପନ ହେଉଛି... ସରିବା ପରେ ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।`,
      catalogInstallFailed: name => `${name} ସଂସ୍ଥାପନ ହୋଇପାରିଲା ନାହିଁ`,
      catalogEnvPrompt: name => `${name} ପାଇଁ ପରିଚୟ ପ୍ରମାଣ ଆବଶ୍ୟକ`,
      catalogEnvRequired: 'ସଂସ୍ଥାପନ ପୂର୍ବରୁ ଆବଶ୍ୟକ ମୂଲ୍ୟଗୁଡ଼ିକ ପୂରଣ କରନ୍ତୁ।',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ସକ୍ଷମ`,
      statusConnecting: 'ସଂଯୋଗ ହେଉଛି…',
      statusNeedsAuth: 'ପ୍ରମାଣୀକରଣ ଆବଶ୍ୟକ',
      statusError: 'ତ୍ରୁଟି',
      statusOff: 'ବନ୍ଦ',
      allServers: 'ସମସ୍ତ ସର୍ଭର',
      authenticatedTitle: 'ପ୍ରମାଣୀକୃତ',
      authenticatedMessage: (server, count) => `${server}: ${count} ଉପକରଣ`,
      waitingForBrowser: 'ବ୍ରାଉଜର ପାଇଁ ଅପେକ୍ଷା କରୁଛି…',
      authenticate: 'ପ୍ରମାଣୀକରଣ କରନ୍ତୁ',
      unsavedConnect: 'ସଞ୍ଚୟ ହୋଇନାହିଁ — ସଂଯୋଗ କରିବାକୁ mcp.json ସଞ୍ଚୟ କରନ୍ତୁ।',
      enableTool: tool => `${tool} ସକ୍ଷମ କରନ୍ତୁ`,
      disableTool: tool => `${tool} ଅକ୍ଷମ କରନ୍ତୁ`,
      noOutput: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫଳାଫଳ ନାହିଁ।'
    },
    searchPlaceholder: {
      keys: 'API କୀ ଖୋଜନ୍ତୁ...',
      mcp: 'MCP ସର୍ଭର ଖୋଜନ୍ତୁ...',
      sessions: 'ଆର୍କାଇଭ୍ ହୋଇଥିବା ସେସନ୍ ଖୋଜନ୍ତୁ...',
      about: 'OpenAmer ଡେସ୍କଟପ୍ ବିଷୟରେ',
      config: 'ସେଟିଂସ୍ ଖୋଜନ୍ତୁ...',
      gateway: 'ଗେଟୱେ ସଂଯୋଗ...'
    },
    modeOptions: {
      light: {
        label: 'ହାଲୁକା',
        description: 'ଉଜ୍ଜ୍ୱଳ ଡେସ୍କଟପ୍ ପୃଷ୍ଠ'
      },
      dark: {
        label: 'ଅନ୍ଧାର',
        description: 'କମ୍ ଝଲସା କାର୍ଯ୍ୟକ୍ଷେତ୍ର'
      },
      system: {
        label: 'ସିଷ୍ଟମ',
        description: 'OS ରୂପ ଅନୁସରଣ କରନ୍ତୁ'
      }
    },
    appearance: {
      title: 'ରୂପ',
      intro:
        'ଏଗୁଡ଼ିକ କେବଳ ଡେସ୍କଟପ୍ ପାଇଁ ପ୍ରଦର୍ଶନ ପସନ୍ଦ। ମୋଡ୍ ଉଜ୍ଜ୍ୱଳତା ନିୟନ୍ତ୍ରଣ କରେ; ଥିମ୍ ଆକ୍ସେଣ୍ଟ ପ୍ୟାଲେଟ୍ ଏବଂ ଚାଟ୍ ପୃଷ୍ଠ ଷ୍ଟାଇଲିଂ ନିୟନ୍ତ୍ରଣ କରେ।',
      colorMode: 'ରଙ୍ଗ ମୋଡ୍',
      colorModeDesc: 'ଏକ ସ୍ଥିର ମୋଡ୍ ବାଛନ୍ତୁ କିମ୍ବା OpenAmer କୁ ଆପଣଙ୍କ ସିଷ୍ଟମ ସେଟିଂ ଅନୁସରଣ କରିବାକୁ ଦିଅନ୍ତୁ।',
      toolViewTitle: 'ଟୁଲ୍ କଲ୍ ପ୍ରଦର୍ଶନ',
      toolViewDesc: 'ପ୍ରୋଡକ୍ଟ କଞ୍ଚା ଟୁଲ୍ ପେଲୋଡ୍ ଲୁଚାଏ; ଟେକ୍ନିକାଲ ସମ୍ପୂର୍ଣ୍ଣ ଇନପୁଟ୍/ଆଉଟପୁଟ୍ ଦେଖାଏ।',
      uiScaleTitle: 'UI ସ୍କେଲ୍',
      translucencyTitle: 'ୱିଣ୍ଡୋ ପାରଦର୍ଶିତା',
      translucencyDesc: 'ସମଗ୍ର ୱିଣ୍ଡୋ ମାଧ୍ୟମରେ ଆପଣଙ୍କ ଡେସ୍କଟପ୍ ଦେଖନ୍ତୁ। କେବଳ macOS ଏବଂ Windows।',
      backdropTitle: 'ଚାଟ୍ ବ୍ୟାକଡ୍ରପ୍',
      backdropDesc: 'ବାର୍ତ୍ତାଳାପ ପଛରେ ଥିବା ଅସ୍ପଷ୍ଟ ପ୍ରତିମୂର୍ତ୍ତି ଚିତ୍ର।',
      embedsTitle: 'ଇନଲାଇନ୍ ଏମ୍ବେଡ୍',
      embedsDesc:
        'YouTube, X, … ପରି ତୃତୀୟ-ପକ୍ଷ ସାଇଟ୍‌ରୁ ସମୃଦ୍ଧ ପ୍ରିଭ୍ୟୁ ଲୋଡ୍ ହୁଏ। ପଚାରନ୍ତୁ ପ୍ରତ୍ୟେକଟିକୁ ଅନୁମତି ଦେବା ପର୍ଯ୍ୟନ୍ତ ଏକ ପ୍ଲେସହୋଲ୍ଡର ଦେଖାଏ; ସର୍ବଦା ସେଗୁଡ଼ିକୁ ସ୍ୱଚାଳିତଭାବେ ଲୋଡ୍ କରେ; ବନ୍ଦ ସାଧାରଣ ଲିଙ୍କ୍ ରଖେ।',
      embedsAsk: 'ପଚାରନ୍ତୁ',
      embedsAlways: 'ସର୍ବଦା',
      embedsOff: 'ବନ୍ଦ',
      product: 'ପ୍ରୋଡକ୍ଟ',
      productDesc: 'ସଂକ୍ଷିପ୍ତ ସାରାଂଶ ସହିତ ମାନବ-ଅନୁକୂଳ ଟୁଲ୍ କାର୍ଯ୍ୟକଳାପ।',
      technical: 'ଟେକ୍ନିକାଲ',
      technicalDesc: 'କଞ୍ଚା ଟୁଲ୍ ଆର୍ଗସ୍/ଫଳାଫଳ ଏବଂ ନିମ୍ନସ୍ତରୀୟ ବିବରଣୀ ଅନ୍ତର୍ଭୁକ୍ତ କରନ୍ତୁ।',
      themeTitle: 'ଥିମ୍',
      themeDesc: 'କେବଳ ଡେସ୍କଟପ୍ ପ୍ୟାଲେଟ୍। ମନୋନୀତ ମୋଡ୍ ଉପରେ ଲାଗୁ ହୁଏ।',
      installTitle: 'VS Code ରୁ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      installDesc:
        'ଏହାର ରଙ୍ଗ ଥିମ୍କୁ ଡେସ୍କଟପ୍ ପ୍ୟାଲେଟ୍କୁ ରୂପାନ୍ତର କରିବାକୁ ଏକ Marketplace ଏକ୍ସଟେନ୍ସନ୍ ଆଇଡି ପେଷ୍ଟ କରନ୍ତୁ (ଯଥା dracula-theme.theme-dracula)।',
      installButton: 'ଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      installing: 'ଇନଷ୍ଟଲ୍ ହେଉଛି…',
      installError: 'ସେହି ଥିମ୍ ଇନଷ୍ଟଲ୍ କରାଯାଇପାରିଲା ନାହିଁ।',
      removeTheme: 'ଥିମ୍ ଅପସାରଣ କରନ୍ତୁ',
      importedBadge: 'ଆମଦାନୀ ହୋଇଛି',
      pet: {
        title: 'ପୋଷା',
        intro:
          'ଏକ ଚଳନ୍ତା ପେଟ୍‌ଡେକ୍ସ ଶୁଭଙ୍କର ଆପଣାନ୍ତୁ, ଯାହା ଆପ୍ ଉପରେ ଭାସି ରହେ ଓ OpenAmerର କାମ ଅନୁସାରେ ପ୍ରତିକ୍ରିୟା କରେ — ଉପକରଣ ଚାଲିବାବେଳେ ଦୌଡ଼େ, ସଫଳ ହେଲେ ଉତ୍ସବ କରେ, ତ୍ରୁଟି ହେଲେ ମୁହଁ ଫୁଲାଏ।',
        restartHint:
          'ପୋଷା ପ୍ରାଣୀଙ୍କ ପାଇଁ ଆପ୍ ପୁନଃଚାଳନ ଆବଶ୍ୟକ — ଏହି ସୁବିଧା ଯୋଡ଼ାଯିବା ପୂର୍ବରୁ ଆପ୍ ଚାଲୁ ହୋଇଥିଲା। OpenAmer ବନ୍ଦ କରି ପୁଣି ଖୋଲନ୍ତୁ, ତାପରେ ଏଠାକୁ ଫେରନ୍ତୁ।',
        on: 'ଚାଲୁ',
        off: 'ବନ୍ଦ',
        scaleTitle: 'ଆକାର',
        scaleDesc: 'ଭାସମାନ ଶୁଭଙ୍କରର ଆକାର ବଦଳାନ୍ତୁ। ତୁରନ୍ତ ସବୁଠି ଲାଗୁ ହୁଏ।',
        roamTitle: 'ବୁଲାବୁଲି',
        roamDesc: 'ନିଷ୍କ୍ରିୟ ଥିବାବେଳେ ପୋଷା ପ୍ରାଣୀକୁ ନିଜେ ଝରକାରେ ବୁଲିବାକୁ ଦିଅନ୍ତୁ।',
        chooseTitle: 'ଏକ ପୋଷା ପ୍ରାଣୀ ବାଛନ୍ତୁ',
        chooseDesc: 'ଗୋଟିଏ ବାଛିଲେ ତାହା ସ୍ଥାପିତ ହୁଏ (ଆବଶ୍ୟକ ହେଲେ) ଓ ସକ୍ରିୟ ହୁଏ।',
        searchPlaceholder: 'ପୋଷା ପ୍ରାଣୀ ଖୋଜନ୍ତୁ…',
        unreachable: 'ପେଟଡେକ୍ସ ଗ୍ୟାଲେରୀ ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ। ଆପଣଙ୍କ ସଂଯୋଗ ଯାଞ୍ଚ କରି ଏହି ପୃଷ୍ଠା ପୁଣି ଖୋଲନ୍ତୁ।',
        noMatch: query => `"${query}" ସହ ମେଳ ଖାଉଥିବା ପୋଷା ପ୍ରାଣୀ ନାହିଁ।`,
        installedTag: 'ସଂସ୍ଥାପିତ',
        generatedTag: 'ତିଆରି ହୋଇଛି',
        countCapped: (cap, total) => `ଏହି ${cap} ରୁ ${total} ଦେଖାଯାଉଛି — ଟାଇପ୍ କରି ଫିଲ୍ଟର୍ କରନ୍ତୁ।`,
        count: n => `${n} ପୋଷା ପ୍ରାଣୀ${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} ଅପସାରଣ କରନ୍ତୁ`,
        delete: name => `${name} ବିଲୋପ କରନ୍ତୁ`,
        deleteTitle: name => `${name} ବିଲୋପ କରିବେ?`,
        deleteBody: 'ଏହା ପୋଷା ପ୍ରାଣୀକୁ ସ୍ଥାୟୀ ଭାବେ ବିଲୋପ କରିବ — ଏହାକୁ ପୁଣି ସଂସ୍ଥାପନ କରିହେବ ନାହିଁ।',
        deleteConfirm: 'ବିଲୋପ କରନ୍ତୁ',
        rename: name => `${name}ର ନାମ ବଦଳାନ୍ତୁ`,
        renameTitle: 'ପୋଷା ପ୍ରାଣୀର ନାମ ବଦଳାନ୍ତୁ',
        renamePlaceholder: 'ଆପଣଙ୍କ ପୋଷା ପ୍ରାଣୀର ନାମ ଦିଅନ୍ତୁ',
        renameSave: 'ସଞ୍ଚୟ କରନ୍ତୁ',
        exportPet: name => `${name}କୁ ରପ୍ତାନି କରନ୍ତୁ`,
        adoptFailed: slug => `${slug}କୁ ପୋଷ୍ୟ ଭାବେ ଗ୍ରହଣ କରିହେଲା ନାହିଁ`,
        uninstallFailed: slug => `${slug}କୁ ଅଣସଂସ୍ଥାପନ କରିହେଲା ନାହିଁ`,
        renameFailed: slug => `${slug}ର ନାମ ବଦଳାଇହେଲା ନାହିଁ`,
        exportFailed: slug => `${slug}କୁ ରପ୍ତାନି କରିହେଲା ନାହିଁ`,
        noneAvailable: 'ଏବେ ଚାଲୁ କରିବାକୁ କୌଣସି ପୋଷା ପ୍ରାଣୀ ଉପଲବ୍ଧ ନାହିଁ।',
        turnOnFailed: 'ପୋଷା ପ୍ରାଣୀକୁ ଚାଲୁ କରିହେଲା ନାହିଁ।',
        turnOffFailed: 'ପୋଷା ପ୍ରାଣୀକୁ ବନ୍ଦ କରିହେଲା ନାହିଁ।'
      },
      uiScaleDesc: (percent: number) =>
        `ସମଗ୍ର ଆପ୍‌ର ଲେଖା ଓ ନିୟନ୍ତ୍ରଣର ଆକାର ବଦଳାଏ। କମାଣ୍ଡ/କଣ୍ଟ୍ରୋଲ୍ ସହିତ +, - ଓ ୦ ମଧ୍ୟ କାମ କରେ। ବର୍ତ୍ତମାନ: ${percent}%।`,
      embedsReset: (count: number) => `ପୁନଃସ୍ଥାପନ ${count} ଅନୁମୋଦିତ ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `${profile} ପ୍ରୋଫାଇଲ୍ ପାଇଁ ସଞ୍ଚିତ — ପ୍ରତ୍ୟେକ ପ୍ରୋଫାଇଲ୍ ନିଜସ୍ୱ ଥିମ୍ ରଖେ।`,
      installPlaceholder: 'ପ୍ରକାଶକ.ବିସ୍ତାର',
      installed: name => `“${name}” ସ୍ଥାପିତ ହେଲା।`,
      themeDescriptions: {
        cyberpunk: 'କଳା ଉପରେ ନିଅନ୍ ସବୁଜ — ମ୍ୟାଟ୍ରିକ୍ସ ଟର୍ମିନାଲ',
        ember: 'ଉଷ୍ମ କ୍ରିମସନ୍ ଓ ବ୍ରୋଞ୍ଜ — ଫୋର୍ଜ ଭାଇବ୍ସ',
        midnight: 'ଗଭୀର ନୀଳ-ବାଇଗଣୀ ସହ ଥଣ୍ଡା ଆକ୍ସେଣ୍ଟ',
        mono: 'ସ୍ୱଚ୍ଛ ଗ୍ରେସ୍କେଲ — ସରଳ ଓ କେନ୍ଦ୍ରିତ',
        openamer: 'OpenAmer ନୀଳ ଆକ୍ସେଣ୍ଟ ସହ ଗ୍ଲାସ୍ ନ୍ୟୁଟ୍ରାଲ୍',
        'openamer-2026': 'ନ୍ୟୁଟ୍ରାଲ ଧୂସର, ପ୍ରାୟ-କଳା କ୍ରିୟା, ପିଲ୍ କମ୍ପୋଜର — 2026 ମାନକ',
        slate: 'ଥଣ୍ଡା ସ୍ଲେଟ୍ ନୀଳ — ଫୋକସ୍ ଡେଭଲପର ଥିମ୍',
        'openamer-2027': 'ସ୍ତରୀୟ କାଗଜ କାନଭାସ, ଅବସିଡିଆନ୍ ଅନ୍ଧାର, ଏକ ନୀଳ ସଙ୍କେତ — ୨୦୨୭ ମାନକ'
      },
      themeSearchPlaceholder: 'ଆପଣଙ୍କ ଥିମ୍ କିମ୍ବା ଭିଏସ୍ କୋଡ୍ ମାର୍କେଟପ୍ଲେସ୍ ଖୋଜନ୍ତୁ…',
      themeMarketplaceTag: 'ଭିଏସ୍ କୋଡ୍ ମାର୍କେଟପ୍ଲେସରୁ'
    },
    toolsets: {
      notSet: 'ସେଟ୍ କରାଯାଇନି',
      selectedTitle: 'ପ୍ରବାଇଡର ବାଛିଛନ୍ତି',
      failedLoad: 'ଟୁଲ କନ୍ଫିଗ୍ୟୁରେସନ ଲୋଡ ହେବାରୁ ବିଫଳ',
      noProviderOptions:
        'ଏହି ଟୁଲସେଟରେ କୌଣସି ପ୍ରବାଇଡର ବିକଳ୍ପ ନାହିଁ — ଏହାକୁ ସକ୍ରିୟ କରନ୍ତୁ, ତାହା ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ସେଟପ୍ ସହ କାମ କରିବ।',
      noProviders: 'ଏହି ଟୁଲସେଟର ପାଇଁ ବର୍ତ୍ତମାନରେ କୌଣସି ପ୍ରବାଇଡର ଉପଲବ୍ଧ ନାହିଁ।',
      ready: 'ପ୍ରସ୍ତୁତ',
      needsSignIn: 'ସାଇନ୍ ଇନ ଆବଶ୍ୟକ',
      needsSetup: 'ସେଟପ୍ ଆବଶ୍ୟକ',
      openamerIncluded: 'OpenAmer ସବସ୍କ୍ରିପ୍ସନ୍ ସହ ଅନ୍ତର୍ଭୁକ୍ତ — ସକ୍ରିୟ କରିବାକୁ OpenAmer Portal ରେ ସାଇନ ଇନ କରନ୍ତୁ।',
      openamerAuthNeededTitle: 'OpenAmer Portal ରେ ସାଇନ ଇନ କରନ୍ତୁ',
      openamerAuthSignIn: 'ସାଇନ ଇନ କରନ୍ତୁ',
      openamerAuthDoneTitle: 'OpenAmer Portal ସଂଯୁକ୍ତ',
      openamerAuthDoneMessage: 'ଆପଣଙ୍କ ସବସ୍କ୍ରିପ୍ସନ ବ୍ୟାକେଣ୍ଡ ବର୍ତ୍ତମାନ ସକ୍ରିୟ ଅଛି।',
      openamerAuthFailed: 'OpenAmer Portal ସାଇନ ଇନ ସମ୍ପୂର୍ଣ୍ଣ ହେବାରୁ ବିଫଳ',
      noApiKeyRequired: 'କୌଣସି API କୀ ଆବଶ୍ୟକ ନାହିଁ।',
      postSetupInstalledHint: 'ଇନଷ୍ଟାଲ ହେଇଛି। କିଛି ଭଙ୍ଗ ହେଉଥିଲେ ମାତ୍ର ସେଟପ୍ ପୁନଃ ଚଲାନ୍ତୁ।',
      postSetupRun: 'ସେଟପ୍ ଚଲାନ୍ତୁ',
      postSetupRerun: 'ସେଟପ୍ ପୁନଃ ଚଲାନ୍ତୁ',
      postSetupInstalled: 'ଇନଷ୍ଟାଲ ହେଇଛି',
      postSetupRunning: 'ଇନଷ୍ଟାଲ ହେଉଛି…',
      postSetupStarting: 'ଆରମ୍ଭ ହେଉଛି…',
      postSetupCompleteTitle: 'ସେଟପ୍ ସମ୍ପୂର୍ଣ୍ଣ',
      postSetupErrorTitle: 'ସେଟପ୍ ତ୍ରୁଟି ସହ ସମ୍ପୂର୍ଣ୍ଣ ହେଇଛି',
      webCapabilityUnset: 'ସେଟ୍ କରାଯାଇନି',
      webUseForSearch: 'ସର୍ଚ୍ଚ ପାଇଁ ବ୍ୟବହାର କରନ୍ତୁ',
      webUseForExtract: 'ଏକ୍ସଟ୍ରାକ୍ଟ ପାଇଁ ବ୍ୟବହାର କରନ୍ତୁ',
      webUsedForSearch: 'ସର୍ଚ୍ଚ ବ୍ୟାକେଣ୍ଡ',
      webUsedForExtract: 'ଏକ୍ସଟ୍ରାକ୍ଟ ବ୍ୟାକେଣ୍ଡ',
      loadingModels: 'ମଡେଲ କାଟାଲଗ ଲୋଡ ହେଉଛି...',
      modelSectionTitle: 'ମଡେଲ',
      modelInUse: 'ବ୍ୟବହାରରେ',
      modelDefault: 'ଡିଫଲ୍ଟ',
      modelInactiveHint: 'ଏହି ବ୍ୟାକେଣ୍ଡର ମଡେଲ ବଦଳାଇବା ପୂର୍ବରୁ ପ୍ରଥମେ ଏହି ବ୍ୟାକେଣ୍ଡ ବାଛନ୍ତୁ।',
      modelSelectedTitle: 'ମଡେଲ ବାଛିଛନ୍ତି',
      terminalBackend: {
        sectionTitle: 'ଏକ୍ସିକ୍ୟୁସନ ବ୍ୟାକେଣ୍ଡ',
        loading: 'ଏକ୍ସିକ୍ୟୁସନ ବ୍ୟାକେଣ୍ଡ ଯାଞ୍ଚ ହେଉଛି…',
        failedLoad: 'ଟର୍ମିନାଲ ବ୍ୟାକେଣ୍ଡ ଲୋଡ କରିହିବାରୁ ବିଫଳ',
        ready: 'ପ୍ରସ୍ତୁତ',
        needsSetup: 'ସେଟପ୍ ଆବଶ୍ୟକ',
        unavailable: 'ଉପଲବ୍ଧ ନାହିଁ',
        inUse: 'ବ୍ୟବହାରରେ ଅଛି',
        selectedTitle: 'ବ୍ୟାକଏଣ୍ଡ ବଛାଯାଇଛି',
        selectedMessage: backend => `ଟର୍ମିନାଲ ନିର୍ଦ୍ଦେଶ ଏବେ ${backend} ମାଧ୍ୟମରେ ଚାଲିବ। ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।`,
        failedSelect: backend => `${backend} ବାଛିବାରେ ବିଫଳ`,
        needsSetupHint: 'ଆପଣ ଏବେ ଏହି ବ୍ୟାକଏଣ୍ଡ ବାଛିପାରିବେ — ସେଟଅପ୍ ସମ୍ପୂର୍ଣ୍ଣ ହେବା ପର୍ଯ୍ୟନ୍ତ ନିର୍ଦ୍ଦେଶ ବିଫଳ ହେବ।'
      },
      loadingConfig: 'କନ୍ଫିଗୁରେସନ ଲୋଡ ହେଉଛି',
      savedTitle: 'କ୍ରେଡେଣ୍ଟିଆଲ ସାଭରିତ',
      removedTitle: 'କ୍ରେଡେଣ୍ଟିଆଲ ଅପସାରିତ',
      set: 'ସେଟ କରନ୍ତୁ',
      savedMessage: key => `${key} ଅଦ୍ୟତନ ହେଲା।`,
      removedMessage: key => `${key} ହଟାଗଲା।`,
      failedSave: key => `${key} ସଞ୍ଚୟ କରିବାରେ ବିଫଳ`,
      failedRemove: key => `${key} ହଟାଇବାରେ ବିଫଳ`,
      failedReveal: key => `${key} ଦେଖାଇବାରେ ବିଫଳ`,
      removeConfirm: key => `.ଇଏନ୍‌ଭିରୁ ${key} ହଟାଇବେ?`,
      selectedMessage: provider => `${provider} ଏବେ ସକ୍ରିୟ ଅଛି।`,
      failedSelect: provider => `${provider} ବାଛିବାରେ ବିଫଳ`,
      openamerAuthNeededMessage: provider =>
        `${provider} ସଞ୍ଚିତ ହୋଇଛି, କିନ୍ତୁ ଆପଣ OpenAmer ପୋର୍ଟାଲ୍‌ରେ ସାଇନ୍ ଇନ୍ ନ କରିବା ଯାଏଁ ସକ୍ରିୟ ହେବ ନାହିଁ।`,
      postSetupHint: step =>
        `ଏହି ବ୍ୟାକ୍‌ଏଣ୍ଡ୍ ପାଇଁ ଥରେ ସଂସ୍ଥାପନ କରିବା ଆବଶ୍ୟକ (${step})। ଏହି କମ୍ପ୍ୟୁଟରରେ ଚାଲେ — କିଛି ମିନିଟ୍ ଲାଗିପାରେ।`,
      postSetupCompleteMessage: step => `${step} ସଂସ୍ଥାପିତ ହୋଇଛି।`,
      postSetupErrorMessage: step => `${step} ଲଗ୍ ଯାଞ୍ଚ କରନ୍ତୁ।`,
      postSetupFailed: step => `${step} ସେଟ୍‌ଅପ୍ ଚଲାଇବାରେ ବିଫଳ`,
      webSearchActive: backend => `ସନ୍ଧାନ: ${backend}`,
      webExtractActive: backend => `ନିଷ୍କାସନ: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ଏବେ ୱେବ୍ ${capability} ପରିଚାଳନା କରୁଛି।`,
      failedSelectCapability: provider => `${provider} ସେଟ୍ କରିବାରେ ବିଫଳ`,
      modelCount: count => `${count} ମଡେଲ୍${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।`,
      failedSelectModel: model => `${model} ବାଛିବାରେ ବିଫଳ`
    },
    providers: {
      connectAnother: 'ଅନ୍ୟ ଏକ ପ୍ରଭାଗତା ଯୋଡ଼ନ୍ତୁ',
      otherProviders: 'ଅନ୍ୟ ପ୍ରଭାଗତା',
      disconnect: 'ବିଚ୍ଛିନ୍ନ କରନ୍ତୁ',
      disconnectInTerminal: 'ବିଚ୍ଛିନ୍ନ କରନ୍ତୁ (ଟର୍ମିନାଲରେ ଅପସାରଣ କମାଣ୍ଡ ଚଲାଇଦେ)',
      removedTitle: 'ଖାତା ଅପସାରିତ',
      noProviderKeys: 'କୌଣସି ପ୍ରଭାଗତା API କୀ ଉପଲବ୍ଧ ନାହିଁ।',
      searchKeys: 'ପ୍ରଭାଗତା ଖୋଜନ୍ତୁ…',
      noKeysMatch: 'ଆପଣଙ୍କ ଖୋଜରେ କୌଣସି ପ୍ରଭାଗତା ମେଳ ଖାଇନଥିବା ନାହିଁ।',
      localEndpoint: {
        title: 'ସ୍ଥାନୀୟ / କଷ୍ଟମ ଏଣ୍ଡପୋଇଣ୍ଟ',
        description:
          '`OpenAmer` କୁ ଯେକୌଣସି OpenAI-ସମର୍ତ୍ତ ଏଣ୍ଡପୋଇଣ୍ଟ (Zyphra, vLLM, llama.cpp, Ollama, ଇତ୍ୟାଦି) ଅଭିସର୍ଦ୍ଦିଭିତ କରନ୍ତୁ।'
      },
      loading: 'ପ୍ରଭାଗତା ଲୋଡ ହେଉଛି...',
      connectAccount: 'ଏକ ଖାତା ସଂଯୋଗ କରନ୍ତୁ',
      haveApiKey: 'ଏହା ବଦଳରେ API କୀ ଅଛି କି?',
      intro:
        'ସଦସ୍ୟତା ସହ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ — API କୀ କପି କରିବା ଦରକାର ନାହିଁ। OpenAmer ଏହି ଆପ୍‌ରେ ଆପଣଙ୍କ ପାଇଁ ବ୍ରାଉଜର୍ ସାଇନ୍ ଇନ୍ କରାଏ।',
      connected: 'ସଂଯୁକ୍ତ',
      collapse: 'ସଙ୍କୁଚିତ କରନ୍ତୁ',
      removeConfirm: provider => `${provider} ହଟାଇବେ କି?`,
      removeExternalGeneric: provider => `${provider} ଏହାର ନିଜସ୍ୱ CLI ଦ୍ୱାରା ପରିଚାଳିତ — ସେଠାରେ ଏହାକୁ ହଟାନ୍ତୁ।`,
      removeKeyManaged: provider => `${provider} ଏକ API କୀ ଦ୍ୱାରା ବିନ୍ୟାସିତ। API କୀଗୁଡ଼ିକରୁ ଏହାକୁ ହଟାନ୍ତୁ।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ର ସଂଯୋଗ ବିଚ୍ଛିନ୍ନ କରିବେ କି? ପ୍ରମାଣପତ୍ର ହଟାଇବାକୁ ଏହା ଟର୍ମିନାଲ୍‌ରେ "${command}" ଚଲାଏ।`,
      removeTerminalRunning: provider => `ଟର୍ମିନାଲ୍‌ରେ ${provider} ସଂଯୋଗ ବିଚ୍ଛିନ୍ନ କରାଯାଉଛି…`,
      removedMessage: provider => `${provider} ହଟାଗଲା।`,
      failedRemove: provider => `${provider} ହଟାଇ ହେଲା ନାହିଁ`
    },
    sessions: {
      loading: 'ଆର୍କାଇଭଡ ସେସନ୍ ଲୋଡ ହେଉଛି…',
      archivedTitle: 'ଆର୍କାଇଭଡ ସେସନ୍',
      archivedIntro:
        'ଆର୍କାଇଭଡ ଚାଟ୍ ସାଇଡବାରରୁ ଲୁଚିଥିବା ହେଲେ ମଧୁ ସବୁ ମେସେଜ ରହେ। ଆର୍କାଇଭଡ କରିବାକୁ ସାଇଡବାରରେ ଥିବା ଚାଟ� Ctrl/⌘-କ୍ଲିକ କରନ୍ତୁ।',
      emptyArchivedTitle: 'କିଛି ଆର୍କାଇଭଡ ନାହିଁ',
      emptyArchivedDesc: 'ଏଠାରେ ଲୁଚାଇବାକୁ ଚାଟ� ଆର୍କାଇଭଡ କରନ୍ତୁ।',
      unarchive: 'ଆର୍କାଇଭଡ ବାହାର କରନ୍ତୁ',
      deletePermanently: 'ସବୁଶେଷ ମାରିଦିଅନ୍ତୁ',
      restored: 'ପୁନରୁଦ୍ଧାର',
      autoArchiveTitle: 'ଅକ୍ରିୟ ଚାଟ୍ ସ୍ୱତଃକ୍ରିୟ ଆର୍କାଇଭଡ କରନ୍ତୁ',
      autoArchiveDesc:
        'ଆପଣ ଅନେ ଦିନରୁ ବ୍ୟବହାର କରିନଥିବା ଚାଟ� ସ୍ୱତଃକ୍ରିୟ ଆର୍କାଇଭଡ କରନ୍ତୁ। ପିନ୍ କରାଯାଇଥିବା ଚାଟ� କେବେ ଆର୍କାଇଭଡ ହୁଏ ନାହିଁ, ଏବଂ କିଛି ମାରାଯାଇ ନାହିଁ — ଆର୍କାଇଭଡ ଚାଟ� କେବଳ ଏଠାକୁ ସ୍ଥାନାନ୍ତର ହୁଏ।',
      autoArchiveDaysLabel: 'ଆର୍କାଇଭଡ କରନ୍ତୁ',
      autoArchiveDaysUnit: 'ନିଷ୍କ୍ରିୟତାର ଦିନ',
      autoArchiveFailed: 'ସ୍ୱତଃ-ଆର୍କାଇଭଡ ଅପଡେଟ କରିବାଯାଇ ପାରିଲେ ନାହିଁ',
      defaultDirTitle: 'ଡିଫଲ୍ଟ ପ୍ରଜେକ୍ଟ ଡାଇରେକ୍ଟୋରୀ',
      defaultDirDesc:
        'ଅନ୍ୟ ନିର୍ବାଚନ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ନୂଆ ସେସନ୍ ଏହି ଫୋଲ୍ଡରରେ ଆରମ୍ଭ ହେବ। ହୋମ ଡାଇରେକ୍ଟୋରୀ ବ୍ୟବହାର କରିବାକୁ ଖାଲି ରଖନ୍ତୁ।',
      defaultDirUpdated: 'ଡିଫଲ୍ଟ ପ୍ରଜେକ୍ଟ ଡାଇରେକ୍ଟୋରୀ ଅପଡେଟ ହେଲା — ଏହିକୁ ଲାଗୁ କରିବାକୁ ନୂଆ ଚାଟ� ଆରମ୍ଭ କରନ୍ତୁ (Ctrl/⌘+N)',
      change: 'ବଦଳାନ୍ତୁ',
      choose: 'ବାଛନ୍ତୁ',
      clear: 'ସଫାକରନ୍ତୁ',
      notSet: 'ସେଟ କରାଯାଇନି',
      failedLoad: 'ଆର୍କାଇଭଡ ସେସନ୍ ଲୋଡ କରିବାଯାଇ ପାରିଲେ ନାହିଁ',
      unarchiveFailed: 'ଆର୍କାଇଭଡ ବାହାର କରିବା ବିଫଳ ହେଲା ନାହିଁ',
      deleteFailed: 'ମାରିବା ବିଫଳ ହେଲା ନାହିଁ',
      updateDirFailed: 'ଡିଫଲ୍ଟ ଡାଇରେକ୍ଟୋରୀ ଅପଡେଟ କରିବାଯାଇ ପାରିଲେ ନାହିଁ',
      clearDirFailed: 'ଡିଫଲ୍ଟ ଡାଇରେକ୍ଟୋରୀ ସଫା କରିବାଯାଇ ପାରିଲେ ନାହିଁ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ସ୍ଥାୟୀ ଭାବେ ବିଲୋପ କରିବେ? ଏହାକୁ ପୂର୍ବବତ୍ କରିହେବ ନାହିଁ।`,
      defaultsTo: label => `ପୂର୍ବନିର୍ଦ୍ଧାରିତ ମୂଲ୍ୟ ${label}।`
    },
    closeSettings: 'Zamknij ustawienia',
    exportConfig: 'Eksportuj konfigurację',
    importConfig: 'Importuj konfigurację',
    resetToDefaults: 'Resetuj do domyślnych',
    resetConfirm: 'Zresetować wszystkie ustawienia do domyślnych wartości OpenAmer?',
    exportFailed: 'Błąd eksportu',
    resetFailed: 'Błąd resetowania',
    nav: {
      providers: 'ପ୍ରଦାନକାରୀ',
      providerAccounts: 'Konta',
      providerApiKeys: 'Klucze API',
      providerCustomEndpoints: 'Własne punkty końcowe',
      gateway: 'ଗେଟୱେ',
      apiKeys: 'Narzędzia i klucze',
      keybinds: 'Skróty klawiszowe',
      keysTools: 'ଉପକରଣ',
      keysSettings: 'Ustawienia',
      mcp: 'MCP',
      archivedChats: 'Zarchiwizowane czaty',
      about: 'O programie',
      billing: 'Rozliczenia',
      notifications: 'ବିଜ୍ଞପ୍ତି',
      plugins: 'Wtyczki',
      groups: {
        chat: 'ଚାଟ୍ ଓ ଉତ୍ତର',
        connect: 'ପ୍ରବେଶ ଓ କୀ',
        behavior: 'ଆଚରଣ',
        surface: 'ଇଣ୍ଟରଫେସ୍',
        system: 'ସିଷ୍ଟମ'
      },
      appearanceViews: {
        display: 'ପ୍ରଦର୍ଶନ',
        language: 'ଭାଷା',
        pet: 'ସାଥୀ',
        theme: 'ଥିମ୍'
      },
      modelViews: {
        main: 'ମୁଖ୍ୟ ମଡେଲ',
        fallback: 'ଫଲବ୍ୟାକ୍ ମଡେଲଗୁଡ଼ିକ',
        auxiliary: 'ସହାୟକ ମଡେଲଗୁଡ଼ିକ',
        subagents: 'ଉପ-ଏଜେଣ୍ଟଗୁଡ଼ିକ',
        moa: 'ଏଜେଣ୍ଟ ମିଶ୍ରଣ'
      }
    },
    plugins: {
      title: 'Wtyczki aplikacji',
      blurb:
        'Rozszerzenia UI załadowane do aplikacji — dołączone do wersji lub umieszczone w folderze desktop-plugins (w tym te zapisane przez OpenAmer). Wyłączenie usuwa wtyczkę w czasie rzeczywistym i pozostaje po restarcie.',
      count: n => `${n} ସଂସ୍ଥାପିତ`,
      openFolder: 'Otwórz folder wtyczek',
      rescan: 'Skanuj ponownie',
      reveal: 'Pokaż w menedżerze plików',
      enable: 'Włącz',
      disable: 'Wyłącz',
      failed: 'nie powiodło się',
      empty: 'Nie zainstalowano jeszcze żadnych wtyczek aplikacji.',
      kinds: {
        bundled: 'dołączone',
        disk: 'na dysku',
        runtime: 'ଚାଳନ ସମୟ'
      },
      manage: 'ଏଜେଣ୍ଟ ପ୍ଲଗିନ୍ ଚାଳନା'
    },
    notifications: {
      title: 'ବିଜ୍ଞପ୍ତି',
      intro:
        'Natywne powiadomienia systemowe, oddzielne od powiadomień w aplikacji. Są one lokalne dla urządzenia — każdy komputer przechowuje własne ustawienia.',
      enableAll: 'Włącz powiadomienia',
      enableAllDesc: 'Główny przełącznik. Wyłącz go, aby wyciszyć wszystkie poniższe powiadomienia.',
      focusedHint: 'Alerty o ukończeniu działają tylko wtedy, gdy OpenAmer jest w tle.',
      kinds: {
        approval: {
          label: 'Wymagana zgoda',
          description: 'Polecenie oczekuje na Twoją zgodę lub odrzucenie.'
        },
        input: {
          label: 'Wymagane dane wejściowe',
          description: 'OpenAmer zadał pytanie lub potrzebuje hasła lub klucza.'
        },
        turnDone: {
          label: 'Odpowiedź gotowa',
          description: 'Tura zakończyła się, gdy OpenAmer był w tle.'
        },
        turnError: {
          label: 'Błąd tury',
          description: 'ଏକ ପର୍ଯ୍ୟାୟ ତ୍ରୁଟି ସହ ସମାପ୍ତ ହୋଇଛି।'
        },
        backgroundDone: {
          label: 'ପୃଷ୍ଠଭୂମି କାର୍ଯ୍ୟ ସମାପ୍ତ',
          description: 'ପୃଷ୍ଠଭୂମିରେ ଚାଲୁଥିବା ଏକ ଟର୍ମିନାଲ୍ ନିର୍ଦ୍ଦେଶ ସମାପ୍ତ ହୋଇଛି।'
        },
        credits: {
          label: 'କ୍ରେଡିଟ୍ ସତର୍କତା',
          description: 'କ୍ରେଡିଟ୍ ବ୍ୟବହାର ବନ୍ଦ ହୋଇଛି କିମ୍ବା ପୁଣି ଚାଲୁ ହୋଇଛି।'
        }
      },
      test: 'ପରୀକ୍ଷା ସୂଚନା ପଠାନ୍ତୁ',
      testTitle: 'OpenAmer',
      testBody: 'ସୂଚନା କାମ କରୁଛି।',
      testSent:
        'ପରୀକ୍ଷା ସୂଚନା ପଠାଗଲା। କିଛି ଦେଖା ନଗଲେ, ଆପଣଙ୍କ ଅପରେଟିଂ ସିଷ୍ଟମ୍‌ର ସୂଚନା ଅନୁମତି ଏବଂ ଏକାଗ୍ରତା/ବିଚଳିତ କରନ୍ତୁ ନାହିଁ ସେଟିଂ ଯାଞ୍ଚ କରନ୍ତୁ।',
      testUnsupported: 'ଏହି ସିଷ୍ଟମ୍ ସ୍ଥାନୀୟ ସୂଚନା ସମର୍ଥନ କରେ ନାହିଁ।',
      completionSoundTitle: 'ସମାପ୍ତି ଧ୍ୱନି',
      completionSoundDesc: 'ଏଜେଣ୍ଟର ପାଳି ଶେଷ ହେଲେ ବାଜେ। ଏଠାରେ ଏକ ପୂର୍ବନିର୍ଦ୍ଧାରିତ ଧ୍ୱନି ବାଛି ଶୁଣନ୍ତୁ।',
      completionSoundPreview: 'ପୂର୍ବଦର୍ଶନ'
    },
    sections: {
      model: 'ମଡେଲ୍',
      chat: 'ଚାଟ୍',
      appearance: 'ଦୃଶ୍ୟରୂପ',
      workspace: 'କାର୍ଯ୍ୟକ୍ଷେତ୍ର',
      safety: 'ସୁରକ୍ଷା',
      memory: 'ସ୍ମୃତି ଓ ପ୍ରସଙ୍ଗ',
      voice: 'ସ୍ୱର',
      advanced: 'ଉନ୍ନତ'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ଡେସ୍କଟପ୍',
      version: value => `ସଂସ୍କରଣ ${value}`,
      versionUnavailable: 'ସଂସ୍କରଣ ଉପଲବ୍ଧ ନାହିଁ',
      updates: 'ଅଦ୍ୟତନ',
      checkNow: 'ଏବେ ଯାଞ୍ଚ କରନ୍ତୁ',
      checking: 'ଯାଞ୍ଚ ଚାଲିଛି…',
      seeWhatsNew: 'ନୂଆ କ’ଣ ଅଛି ଦେଖନ୍ତୁ',
      updateNow: 'ଏବେ ଅଦ୍ୟତନ କରନ୍ତୁ',
      releaseNotes: 'ପ୍ରକାଶନ ଟିପ୍ପଣୀ',
      onLatest: 'ଆପଣ ସର୍ବଶେଷ ସଂସ୍କରଣ ବ୍ୟବହାର କରୁଛନ୍ତି।',
      installing: 'ଏକ ଅଦ୍ୟତନ ଏବେ ସ୍ଥାପନ ହେଉଛି।',
      cantUpdate: 'ଏହି ସଂସ୍କରଣ ଆପ୍ ଭିତରୁ ନିଜକୁ ଅଦ୍ୟତନ କରିପାରିବ ନାହିଁ।',
      cantReach: 'ଅଦ୍ୟତନ ସର୍ଭର ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ।',
      tapCheck: 'ଅଦ୍ୟତନ ଖୋଜିବାକୁ "ଏବେ ଯାଞ୍ଚ କରନ୍ତୁ" ଟ୍ୟାପ୍ କରନ୍ତୁ।',
      updateReady: count => `ନୂଆ ଅଦ୍ୟତନ ପ୍ରସ୍ତୁତ ଅଛି (${count} ପରିବର୍ତ୍ତନ${count === 1 ? '' : 's'} ଅନ୍ତର୍ଭୁକ୍ତ)।`,
      lastChecked: age => `ଶେଷ ଯାଞ୍ଚ ${age}`,
      justNowSuffix: ' · ଏବେ ମାତ୍ର',
      automaticUpdates: 'ସ୍ୱୟଂଚାଳିତ ଅଦ୍ୟତନ',
      automaticUpdatesDesc:
        'OpenAmer ପୃଷ୍ଠଭୂମିରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଅଦ୍ୟତନ ଯାଞ୍ଚ କରେ ଏବଂ ଅଦ୍ୟତନ ପ୍ରସ୍ତୁତ ହେଲେ ଆପଣଙ୍କୁ ଜଣାଏ।',
      branchCommit: (branch, commit) => `ଶାଖା ${branch} · କମିଟ୍ ${commit}`,
      never: 'କେବେ ନୁହେଁ',
      justNow: 'ଏବେ ମାତ୍ର',
      minAgo: count => `${count} ମିନିଟ୍ ପୂର୍ବେ`,
      hoursAgo: count => `${count} ଘଣ୍ଟା ପୂର୍ବେ`,
      daysAgo: count => `${count} ଦିନ ପୂର୍ବେ`
    },
    config: {
      none: 'କିଛି ନାହିଁ',
      noneParen: '(କିଛି ନାହିଁ)',
      builtinOnly: 'କେବଳ ଅନ୍ତର୍ନିହିତ',
      notSet: 'ସେଟ୍ ହୋଇନାହିଁ',
      commaSeparated: 'କମା ଦ୍ୱାରା ପୃଥକ ମୂଲ୍ୟଗୁଡ଼ିକ',
      loading: 'OpenAmer ବିନ୍ୟାସ ଲୋଡ୍ ହେଉଛି...',
      emptyTitle: 'ବିନ୍ୟାସ କରିବାକୁ କିଛି ନାହିଁ',
      emptyDesc: 'ଏହି ବିଭାଗରେ ବଦଳାଇବାଯୋଗ୍ୟ ସେଟିଂସ୍ ନାହିଁ।',
      failedLoad: 'ସେଟିଂସ୍ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ',
      autosaveFailed: 'ସ୍ୱୟଂଚାଳିତ ସଂରକ୍ଷଣ ବିଫଳ ହେଲା',
      imported: 'ବିନ୍ୟାସ ଆମଦାନି ହୋଇଛି',
      invalidJson: 'ଅବୈଧ ବିନ୍ୟାସ JSON',
      keepAwakeTitle: 'କମ୍ପ୍ୟୁଟରକୁ ଜାଗ୍ରତ ରଖନ୍ତୁ',
      keepAwakeDesc:
        'ଦୀର୍ଘ ସମୟ କିମ୍ବା ରାତିସାରା କାମ ଚାଲୁ ରଖିବାକୁ ଏହି କମ୍ପ୍ୟୁଟରକୁ ସୁପ୍ତ ହେବାରୁ ରୋକନ୍ତୁ। ପରଦା ତଥାପି ମଳିନ ହୋଇପାରିବ।'
    },
    credentials: {
      pasteKey: 'କୁଞ୍ଚି ଲେପନ କରନ୍ତୁ',
      pasteLabelKey: label => `${label} କୁଞ୍ଚି ଲେପନ କରନ୍ତୁ`,
      optional: 'ଇଚ୍ଛାଧୀନ',
      enterValueFirst: 'ପ୍ରଥମେ ଏକ ମୂଲ୍ୟ ଦିଅନ୍ତୁ।',
      couldNotSave: 'ପ୍ରମାଣପତ୍ର ସଞ୍ଚୟ କରିହେଲା ନାହିଁ।',
      remove: 'ହଟାନ୍ତୁ',
      getKey: 'ଏକ କୁଞ୍ଚି ପାଆନ୍ତୁ',
      saving: 'ସଞ୍ଚୟ ହେଉଛି'
    },
    envActions: {
      actionsFor: label => `${label} ପାଇଁ କାର୍ଯ୍ୟଗୁଡ଼ିକ`,
      credentialActions: 'ପ୍ରମାଣପତ୍ର କାର୍ଯ୍ୟ',
      manageInKeys: 'API କିଗୁଡ଼ିକରେ ପରିଚାଳନା କରନ୍ତୁ',
      docs: 'ଦଲିଲ',
      hideValue: 'ମୂଲ୍ୟ ଲୁଚାନ୍ତୁ',
      revealValue: 'ମୂଲ୍ୟ ଦେଖାନ୍ତୁ',
      replace: 'ବଦଳାନ୍ତୁ',
      set: 'ସେଟ୍ କରନ୍ତୁ',
      clear: 'ସଫା କରନ୍ତୁ'
    },
    model: {
      loading: 'ମଡେଲ୍ ବିନ୍ୟାସ ଲୋଡ୍ ହେଉଛି...',
      appliesDesc:
        'ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହୁଏ। ସକ୍ରିୟ ଚାଟ୍‌ର ମଡେଲ୍ ତୁରନ୍ତ ବଦଳାଇବାକୁ ଲେଖନ କ୍ଷେତ୍ରରେ ଥିବା ମଡେଲ୍ ଚୟନକାରୀ ବ୍ୟବହାର କରନ୍ତୁ।',
      provider: 'ପ୍ରଦାନକାରୀ',
      model: 'ମଡେଲ୍',
      applying: 'ଲାଗୁ ହେଉଛି...',
      defaultsLabel: 'ପୂର୍ବନିର୍ଦ୍ଧାରିତ ସେଟିଂସ୍',
      reasoning: 'ତର୍କବିଚାର',
      reasoningOff: 'ବନ୍ଦ',
      defaultsFailed: 'ମଡେଲର ପୂର୍ବନିର୍ଦ୍ଧାରିତ ସେଟିଂ ସଞ୍ଚୟ ବିଫଳ ହେଲା',
      auxiliaryTitle: 'ସହାୟକ ମଡେଲଗୁଡ଼ିକ',
      resetAllToMain: 'ସବୁକୁ ମୁଖ୍ୟ ମଡେଲକୁ ଫେରାନ୍ତୁ',
      auxiliaryDesc:
        'ସହାୟକ କାର୍ଯ୍ୟଗୁଡ଼ିକ ପୂର୍ବନିର୍ଦ୍ଧାରିତ ଭାବେ ମୁଖ୍ୟ ମଡେଲରେ ଚାଲେ। ଏହା ବଦଳାଇବାକୁ ଯେକୌଣସି କାର୍ଯ୍ୟ ପାଇଁ ଏକ ସ୍ୱତନ୍ତ୍ର ମଡେଲ ବାଛନ୍ତୁ।',
      setToMain: 'ମୁଖ୍ୟ ମଡେଲ ବାଛନ୍ତୁ',
      change: 'ବଦଳାନ୍ତୁ',
      autoUseMain: 'ସ୍ୱୟଂଚାଳିତ · ମୁଖ୍ୟ ମଡେଲ ବ୍ୟବହାର କରନ୍ତୁ',
      providerDefault: '(ପ୍ରଦାନକାରୀଙ୍କ ପୂର୍ବନିର୍ଦ୍ଧାରିତ)',
      fallbackAdd: 'ବିକଳ୍ପ ମଡେଲ ଯୋଡ଼ନ୍ତୁ',
      fallbackEmpty: 'କୌଣସି ବିକଳ୍ପ ମଡେଲ ନାହିଁ — ବିଫଳ ନ ହେବା ଯାଏଁ ପୂର୍ବନିର୍ଦ୍ଧାରିତ ମଡେଲ ବ୍ୟବହାର ହୁଏ।',
      notInCatalog: 'ଏହି ପ୍ରଦାନକାରୀଙ୍କ ମଡେଲ ତାଲିକାରେ ନାହିଁ — ଅନୁରୋଧଗୁଡ଼ିକ ପାଇଁ ବିକଳ୍ପ ମଡେଲ ବ୍ୟବହାର ହୋଇପାରେ।',
      tasks: {
        vision: {
          label: 'ଦୃଷ୍ଟି',
          hint: 'ଛବି ବିଶ୍ଳେଷଣ'
        },
        web_extract: {
          label: 'ୱେବ୍ ତଥ୍ୟ ନିଷ୍କାସନ',
          hint: 'ପୃଷ୍ଠା ସାରାଂଶ'
        },
        compression: {
          label: 'ସଙ୍କୋଚନ',
          hint: 'ପ୍ରସଙ୍ଗ ସଙ୍କୋଚନ'
        },
        skills_hub: {
          label: 'ଦକ୍ଷତା କେନ୍ଦ୍ର',
          hint: 'ଦକ୍ଷତା ସନ୍ଧାନ'
        },
        approval: {
          label: 'ଅନୁମୋଦନ',
          hint: 'ବୁଦ୍ଧିମାନ ସ୍ୱୟଂଚାଳିତ ଅନୁମୋଦନ'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ଉପକରଣ ମାର୍ଗନିର୍ଦ୍ଧାରଣ'
        },
        title_generation: {
          label: 'ଶୀର୍ଷକ ସୃଷ୍ଟି',
          hint: 'ଅଧିବେଶନ ଶୀର୍ଷକ'
        },
        curator: {
          label: 'ସଂଗ୍ରହ ପରିଚାଳକ',
          hint: 'ଦକ୍ଷତା ବ୍ୟବହାର ସମୀକ୍ଷା'
        }
      },
      moaDesc:
        'ମିକ୍ସଚର ଅଫ୍ ଏଜେଣ୍ଟସ୍ ପ୍ରଦାନକାରୀ ଅଧୀନରେ ମଡେଲ୍ ଭାବରେ ଦେଖାଯାଉଥିବା ନାମିତ ପ୍ରିସେଟ୍ଗୁଡ଼ିକୁ ବିନ୍ୟାସ କରନ୍ତୁ। ଏଗ୍ରିଗେଟର ହେଉଛି କାର୍ଯ୍ୟକାରୀ ମଡେଲ୍ - ଏହା ଟୁଲ୍ ଲୁପ୍ର ପ୍ରତ୍ୟେକ ପଦକ୍ଷେପ ଚଲାଏ ଏବଂ ଅଧିକାଂଶ ରନ୍ ଖର୍ଚ୍ଚ ଏହାର ପ୍ରଦାନକାରୀକୁ ବିଲ୍ ହୁଏ।',
      staleAux: (count, names, provider) =>
        `${count} ସହାୟକ କାର୍ଯ୍ୟ${count === 1 ? '' : 's'} (${names}) ତଥାପି ${provider} ଉପରେ ଚାଲେ, ଆପଣଙ୍କ ମୁଖ୍ୟ ମଡେଲ୍ ନୁହେଁ।`,
      otherProviders: 'ଅନ୍ୟ ପ୍ରଦାନକାରୀ',
      setDefault: 'ଡିଫଲ୍ଟ ସେଟ୍ କରନ୍ତୁ',
      addPreset: 'ପ୍ରିସେଟ୍ ଯୋଡନ୍ତୁ',
      addReference: 'ରେଫରେନ୍ସ ମଡେଲ୍ ଯୋଡନ୍ତୁ',
      aggregator: 'ଏଗ୍ରିଗେଟର'
    },
    customEndpoints: {
      title: 'କଷ୍ଟମ ଏଣ୍ଡପଏଣ୍ଟଗୁଡ଼ିକ',
      delete: 'ଏଣ୍ଡପଏଣ୍ଟ ଡିଲିଟ୍ କରନ୍ତୁ',
      emptyTitle: 'କୌଣସି କଷ୍ଟମ ଏଣ୍ଡପଏଣ୍ଟ ନାହିଁ',
      emptyDesc: 'ତଳେ ଏକ OpenAI-ସୁସଙ୍ଗତ ଏଣ୍ଡପଏଣ୍ଟ ଯୋଡ଼ନ୍ତୁ।',
      providerId: 'ପ୍ରୋଭାଇଡର ID',
      endpointUrl: 'ଏଣ୍ଡପଏଣ୍ଟ URL',
      defaultModel: 'ଡିଫଲ୍ଟ ମଡେଲ',
      apiKey: 'API କୀ',
      useForNewChats: 'ନୂଆ ଚାଟ୍ ପାଇଁ ବ୍ୟବହାର କରନ୍ତୁ',
      discover: 'ମଡେଲ ଖୋଜ',
      newEndpoint: 'ନୂତନ ଏଣ୍ଡପଏଣ୍ଟ'
    },
    computerUse: {
      checking: 'କମ୍ପ୍ୟୁଟର ବ୍ୟବହାର ଅବସ୍ଥା ଯାଞ୍ଚ ହେଉଛି…',
      installHint: 'ଏହି ମେସିନ ଚାଲାଇବା ପାଇଁ ତଳେ ଥିବା cua-driver ବ୍ୟାକଏଣ୍ଡ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ।',
      screenRecording: 'ସ୍କ୍ରିନ ରେକର୍ଡିଂ',
      driverHealth: 'ଡ୍ରାଇଭର ଅବସ୍ଥା',
      ready: 'କମ୍ପ୍ୟୁଟର ବ୍ୟବହାର ପ୍ରସ୍ତୁତ। ଏଜେଣ୍ଟକୁ ଏକ ଆପ୍ ଧରି ଚାରିପାଖ ଦବାଇବାକୁ ଅନୁରୋଧ କରନ୍ତୁ।'
    },
    uninstall: {
      dangerZone: 'ଝୁମ୍ପ ଅଞ୍ଚଳ',
      confirm: 'ଅନଇନଷ୍ଟଲ୍ ନିଶ୍ଚିତ କରନ୍ତୁ',
      action: 'OpenAmer ଅନଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      guiTitle: 'କେବଳ Chat GUI ଅନଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      guiDesc: 'ଏହି ଡେସ୍କଟପ ଆପ୍ ହଟାନ୍ତୁ। OpenAmer ଏଜେଣ୍ଟ, ଆପଣଙ୍କର ବିନ୍ୟାସ ଓ ଚାଟ ରହିବ।',
      guiConsequence: 'ଡେସ୍କଟପ Chat GUI (ଏହି ଆପ୍ ଓ ଏହାର ତଥ୍ୟ)',
      liteTitle: 'GUI + ଏଜେଣ୍ଟ ଅନଇନଷ୍ଟଲ୍ କରନ୍ତୁ, ମୋର ତଥ୍ୟ ରଖନ୍ତୁ',
      liteDesc: 'ଆପ୍ ଓ OpenAmer ଏଜେଣ୍ଟ ହଟାନ୍ତୁ, ତଥାପି ବିନ୍ୟାସ, ଚାଟ ଓ ଗୁପ୍ତ ତଥ୍ୟ ଭବିଷ୍ୟତ ଇନଷ୍ଟଲ୍ ପାଇଁ ରଖନ୍ତୁ।',
      liteConsequence: 'Chat GUI ଓ OpenAmer ଏଜେଣ୍ଟ (ବିନ୍ୟାସ, ଚାଟ ଓ ଗୁପ୍ତ ତଥ୍ୟ ରଖାଯାଇଛି)',
      fullTitle: 'ସବୁ ଅନଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      fullDesc: 'ଆପ୍, ଏଜେଣ୍ଟ ଓ ସମସ୍ତ ଉପଯୋଗକର୍ତ୍ତା ତଥ୍ୟ ହଟାନ୍ତୁ - ବିନ୍ୟାସ, ଚାଟ, ନିର୍ଦ୍ଧାରିତ ଜବ, ଗୁପ୍ତ ତଥ୍ୟ, ଲଗ୍।',
      fullConsequence: 'ସବୁ - Chat GUI, OpenAmer ଏଜେଣ୍ଟ ଓ ଆପଣଙ୍କର ସମସ୍ତ ବିନ୍ୟାସ, ଚାଟ, ଗୁପ୍ତ ତଥ୍ୟ ଓ ଲଗ୍'
    },
    billingUi: {
      threshold: 'ସୀମା',
      thresholdAria: 'ଅଟୋ-ରିଫିଲ୍ ସୀମା',
      reloadTo: 'ରିଲୋଡ୍ ହେଉ',
      reloadToAria: 'ଅଟୋ-ରିଫିଲ୍ ରିଲୋଡ୍ ଟୁ ରାଶି',
      turnOffQuestion: 'ଅଟୋ-ରିଫିଲ୍ ବନ୍ଦ କରିବେ?',
      turnOff: 'ବନ୍ଦ କରନ୍ତୁ',
      disable: 'ନିଷ୍କ୍ରିୟ',
      openVerification: 'ଯାଞ୍ଚ ପୃଷ୍ଠା ଖୋଲନ୍ତୁ',
      dismiss: 'ଖାରଜ କରନ୍ତୁ',
      waiting: 'ଯାଞ୍ଚ ଲିଙ୍କ ଅପେକ୍ଷାରେ…',
      verifyToContinue: 'ଜାରି ରଖିବାକୁ ଯାଞ୍ଚ କରନ୍ତୁ',
      openPortal: 'ପୋର୍ଟାଲ ଖୋଲନ୍ତୁ',
      currentPlan: 'ସାମ୍ପ୍ରତିକ ପ୍ଲାନ',
      scheduled: 'ନିର୍ଧାରିତ',
      downgrade: 'ଡାଉନଗ୍ରେଡ',
      backToBilling: 'ବିଲିଂକୁ ଫେରନ୍ତୁ',
      plans: 'ପ୍ଲାନଗୁଡ଼ିକ',
      noPlans: 'ବର୍ତ୍ତମାନ ପରିବର୍ତ୍ତନ ପାଇଁ କୌଣସି ପ୍ଲାନ ଉପଲବ୍ଧ ନାହିଁ।',
      tryAgain: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ'
    },
    memoryProvider: {
      loadFailed: error => `ମେମୋରୀ ପ୍ରଦାନକାରୀ ସେଟିଂସ୍ ଲୋଡ୍ ହେବାରେ ବିଫଳ: ${error}`,
      retry: 'ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ',
      loading: 'ମେମୋରୀ ପ୍ରଦାନକାରୀ ସେଟିଂସ୍ ଲୋଡ୍ ହେଉଛି...',
      settingsTitle: label => `${label} ସେଟିଂସ୍`,
      pillSet: label => `${label} ସେଟ୍ ହୋଇଛି`,
      pillUnset: label => `${label} ସେଟ୍ ହୋଇନାହିଁ`,
      fullConfig: 'ସମ୍ପୂର୍ଣ୍ଣ କନଫିଗ…'
    }
  },
  starmap: {
    title: 'ସ୍ମୃତି ଗ୍ରାଫ୍',
    close: 'ସ୍ମୃତି ଗ୍ରାଫ୍ ବନ୍ଦ କରନ୍ତୁ',
    refresh: 'ରିଫ୍ରେଶ୍ କରନ୍ତୁ',
    memory: 'ସ୍ମୃତି',
    filterAll: 'ସମସ୍ତ',
    filterUsed: 'ବ୍ୟବହୃତ',
    filterLearned: 'ଶିଖାଯାଇଛି',
    viewGraph: 'ଗ୍ରାଫ୍',
    loadFailed: 'ସ୍ମୃତି ଗ୍ରାଫ୍ ଲୋଡ୍ କରିପାରିଲୁ ନାହିଁ',
    loading: 'ଲୋଡ୍ ହେଉଛି…',
    emptyTitle: 'ଏପର୍ଯ୍ୟନ୍ତ କିଛି ଶିଖିନାହିଁ',
    emptyDesc: 'ଯେହେତୁ OpenAmer ଆପଣଙ୍କ କାର୍ଯ୍ୟ ପାଇଁ ଦକ୍ଷତା ଏବଂ ସ୍ମୃତି ଗଠନ କରେ, ସେଗୁଡ଼ିକ ଏଠାରେ ଦେଖାଯାଏ।',
    share: 'ମ୍ୟାପ୍ ସେୟାର କରନ୍ତୁ',
    shareHint:
      'ଏହି ମ୍ୟାପ୍ ସେୟାର କରିବାକୁ କୋଡ୍ କପି କରନ୍ତୁ, କିମ୍ବା ଲୋଡ୍ କରିବାକୁ ଗୋଟିଏ ପେଷ୍ଟ କରନ୍ତୁ। ଏଥିରେ କେବଳ ଲେଆଉଟ୍ ଅନ୍ତର୍ଭୁକ୍ତ, ଆପଣଙ୍କ ସ୍ମୃତି କିମ୍ବା ଦକ୍ଷତା ପାଠ୍ୟ ନୁହେଁ।',
    shareTitle: 'ମ୍ୟାପ୍ ଆମଦାନୀ / ରପ୍ତାନି',
    sharePlaceholder: 'ମ୍ୟାପ୍ କୋଡ୍ ପେଷ୍ଟ କରନ୍ତୁ…',
    copy: 'ମ୍ୟାପ୍ କୋଡ୍ କପି କରନ୍ତୁ',
    copied: 'କପି ହୋଇଗଲା!',
    importMap: 'ମ୍ୟାପ୍ ଆମଦାନୀ କରନ୍ତୁ',
    importBtn: 'ଲୋଡ୍ କରନ୍ତୁ',
    importEmpty: 'ଲୋଡ୍ କରିବାକୁ ମ୍ୟାପ୍ କୋଡ୍ ପେଷ୍ଟ କରନ୍ତୁ।',
    importedBadge: 'ଆମଦାନୀ ହୋଇଥିବା ମ୍ୟାପ୍',
    resetToMine: 'ମୋ ମ୍ୟାପ୍କୁ ଫେରନ୍ତୁ',
    subtitle: (nodes, clusters) => `${nodes} ଦକ୍ଷତା ${clusters} ବର୍ଗ ମଧ୍ୟରେ`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ଥିବା ମାନଚିତ୍ର ଲୋଡ୍ ହେଲା।`
  },
  agents: {
    close: 'ଏଜେଣ୍ଟଗୁଡ଼ିକୁ ବନ୍ଦ କରନ୍ତୁ',
    title: 'ସ୍ପନ୍ ଟ୍ରି',
    subtitle: 'ବର୍ତ୍ତମାନ ଟର୍ନ ପାଇଁ ଲାଇଭ୍ ସବ୍ଏଜେଣ୍ଟ କାର୍ଯ୍ୟକଳାପ।',
    emptyTitle: 'କୌଣସି ଲାଇଭ୍ ସବ୍ଏଜେଣ୍ଟ ନାହିଁ',
    emptyDesc: 'ଯେତେବେଳେ ଏକ ଟର୍ନ କାର୍ଯ୍ୟ ପ୍ରତିନିଧି କରେ, ଶିଶୁ ଏଜେଣ୍ଟମାନେ ସେମାନଙ୍କ ଅଗ୍ରଗତି ଏଠାରେ ସ୍ଟ୍ରିମ୍ କରନ୍ତି।',
    running: 'ଚାଲୁଛି',
    failed: 'ବିଫଳ',
    done: 'ସମ୍ପୂର୍ଣ୍ଣ',
    streaming: 'ସ୍ଟ୍ରିମିଂ',
    files: 'ଫାଇଲଗୁଡ଼ିକ',
    ageNow: 'ବର୍ତ୍ତମାନ',
    moreFiles: count => `ଆହୁରି +${count} ଫାଇଲ୍`,
    delegation: index => `କାର୍ଯ୍ୟ ବଣ୍ଟନ ${index}`,
    workers: count => `${count} କର୍ମୀ`,
    workersActive: count => `${count} ସକ୍ରିୟ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ସକ୍ରିୟ`,
    failedCount: count => `${count} ବିଫଳ`,
    toolsCount: count => `${count} ଉପକରଣ`,
    filesCount: count => `${count} ଫାଇଲ୍`,
    updatedAgo: age => `${age} ଅଦ୍ୟତନ ହୋଇଛି`,
    ageSeconds: seconds => `${seconds} ସେକେଣ୍ଡ ପୂର୍ବେ`,
    ageMinutes: minutes => `${minutes} ମିନିଟ୍ ପୂର୍ବେ`,
    ageHours: hours => `${hours} ଘଣ୍ଟା ପୂର୍ବେ`,
    ageDays: days => `${days} ଦିନ ପୂର୍ବେ`,
    durationSeconds: seconds => `${seconds} ସେକେଣ୍ଡ`,
    durationMinutes: (minutes, seconds) => `${minutes} ମିନିଟ୍ ${seconds} ସେକେଣ୍ଡ`,
    tokens: value => `${value} ଟୋକେନ୍`
  },
  commandCenter: {
    close: 'କମାଣ୍ଡ୍ ସେଣ୍ଟର ବନ୍ଦ କରନ୍ତୁ',
    paletteTitle: 'କମାଣ୍ଡ୍ ପ୍ୟାଲେଟ୍',
    back: 'ଫେରନ୍ତୁ',
    searchPlaceholder: 'ସେସନ୍, ଭ୍ୟୁ ଏବଂ କାର୍ଯ୍ୟ ଖୋଜନ୍ତୁ',
    goTo: 'ଯାଆନ୍ତୁ',
    goToSession: 'ସେସନକୁ ଯାଆନ୍ତୁ',
    branches: 'ଶାଖାଗୁଡ଼ିକ',
    commands: 'ନିର୍ଦ୍ଦେଶଗୁଡ଼ିକ',
    startInBranch: branch => `${branch}ରେ ନୂଆ କଥୋପକଥନ`,
    commandCenter: 'ନିୟନ୍ତ୍ରଣ କେନ୍ଦ୍ର',
    appearance: 'ଦୃଶ୍ୟରୂପ',
    settings: 'ସେଟିଂସ୍',
    changeTheme: 'ଥିମ୍ ବଦଳାନ୍ତୁ',
    changeColorMode: 'ରଙ୍ଗ ମୋଡ୍ ବଦଳାନ୍ତୁ…',
    pets: {
      title: 'ପୋଷା ପ୍ରାଣୀ',
      placeholder: 'ପୋଷା ପ୍ରାଣୀ ଖୋଜନ୍ତୁ…',
      loading: 'ପେଟ୍‌ଡେକ୍ସ ଗ୍ୟାଲେରୀ ଲୋଡ୍ ହେଉଛି…',
      error: 'ପେଟ୍‌ଡେକ୍ସ ଗ୍ୟାଲେରୀ ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ।',
      staleBackend: 'ପୋଷା ପ୍ରାଣୀ ବ୍ୟବହାର କରିବାକୁ OpenAmer ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ — ବ୍ୟାକ୍‌ଏଣ୍ଡ୍ ଏହି ସୁବିଧାଠାରୁ ପୁରୁଣା।',
      empty: 'କୌଣସି ମେଳ ଖାଉଥିବା ପୋଷା ପ୍ରାଣୀ ନାହିଁ।',
      turnOff: 'ବନ୍ଦ କରନ୍ତୁ',
      turnOn: 'ଚାଲୁ କରନ୍ତୁ',
      installed: 'ସଂସ୍ଥାପିତ',
      generatedTag: 'ସୃଷ୍ଟି ହୋଇଛି',
      adoptFailed: 'ସେହି ପୋଷା ପ୍ରାଣୀକୁ ଗ୍ରହଣ କରିହେଲା ନାହିଁ।',
      toggleFailed: 'ପୋଷା ପ୍ରାଣୀକୁ ଚାଲୁ ବା ବନ୍ଦ କରିହେଲା ନାହିଁ।',
      noneAvailable: 'କୌଣସି ପୋଷା ପ୍ରାଣୀ ଉପଲବ୍ଧ ନାହିଁ — ସଂସ୍ଥାପନ ପାଇଁ ତଳୁ ଗୋଟିଏ ବାଛନ୍ତୁ।'
    },
    generatePet: {
      title: 'ଏକ ପୋଷା ପ୍ରାଣୀ ସୃଷ୍ଟି କରନ୍ତୁ',
      placeholder: 'ସୃଷ୍ଟି କରିବା ପାଇଁ ପୋଷା ପ୍ରାଣୀର ବର୍ଣ୍ଣନା ଦିଅନ୍ତୁ…',
      promptHint: 'ଏକ ବର୍ଣ୍ଣନା ଲେଖନ୍ତୁ, ତାପରେ ଚାରୋଟି ରୂପର ଖସଡ଼ା ପାଇଁ ଏଣ୍ଟର ଦବାନ୍ତୁ।',
      readyHint: 'ଆପଣଙ୍କ ବର୍ଣ୍ଣନାରୁ ଚାରୋଟି ରୂପର ଖସଡ଼ା ପାଇଁ ଏଣ୍ଟର ଦବାନ୍ତୁ।',
      generate: 'ସୃଷ୍ଟି କରନ୍ତୁ',
      generating: 'ସୃଷ୍ଟି ହେଉଛି…',
      retry: 'ପୁନଃ ଚେଷ୍ଟା',
      hatch: 'ଫୁଟାଇବା',
      spawning: 'ସୃଷ୍ଟି ହେଉଛି…',
      hatching: 'ଆପଣଙ୍କ ପେଟ୍ ଫୁଟାଉଛି…',
      hatchingSub: 'ଏହାକୁ ଜୀବନ ଦେଉଛି…',
      hatched: 'ଏହା ଫୁଟିଗଲା!',
      hatchRow: (_state, done, total) => `ଫ୍ରେମ୍ ${done} ରୁ ${total} ର ଖସଡା ତିଆରି ହେଉଛି…`,
      hatchComposing: 'ଏହାକୁ ଏକତ୍ରିତ କରୁଛି…',
      hatchSaving: 'ଅଧିକ ନିକଟ…',
      namePlaceholder: 'ଆପଣଙ୍କ ପେଟ୍ ର ନାମ ଦିଅନ୍ତୁ',
      staleBackend: 'ପେଟ୍ ତିଆରି ପାଇଁ OpenAmer ଅଦ୍ୟତନ କରନ୍ତୁ।',
      backgroundHint: 'ଆପଣ ଏହା ବନ୍ଦ କରିପାରିବେ — OpenAmer ଏହା ଶେଷ ହେଲେ ଆପଣଙ୍କୁ ଜଣାଇବ।',
      slowProviderHint: 'ଏହା ଅନେକ ମିନିଟ୍ ନେଇପାରେ',
      remix: 'ରିମିକ୍ସ',
      remixConfirmTitle: 'ଏହି ଦୃଶ୍ୟ ରିମିକ୍ସ କରିବେ?',
      remixConfirmBody: 'ଏହା ଏହି ଏକ ଆରମ୍ଭ ରୂପେ ନୂତନ ଖସଡା ତିଆରି କରେ। ଏହା ଅନେକ ମିନିଟ୍ ନେଇପାରେ।',
      genericError: 'ତିଆରି ବିଫଳ ହେଲା — ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ ଅଥବା ଏକ ପ୍ରସ୍ତାବ ଚୟନ କରନ୍ତୁ।',
      referenceImageTooLarge: 'ଉଦ୍ଧୃତ ଛବି ଅତ୍ୟଧିକ ଠୁଲା। 16 MB ରୁ ଛୋଟ ଏକ ଛବି ବ୍ୟବହାର କରନ୍ତୁ।',
      referenceImageInvalid: 'ଉଦ୍ଧୃତ ଛବି ପଢ଼ି ପାରିଲା ନାହିଁ। PNG, JPG, WebP, ଅଥବା GIF ଚେଷ୍ଟା କରନ୍ତୁ।',
      adopt: 'ଅପନାଇବା',
      startOver: 'ପୁନଃ ଆରମ୍ଭ'
    },
    installTheme: {
      title: 'ଥିମ୍ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ…',
      pageTitle: 'ଥିମ୍ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
      placeholder: 'VS Code ମାର୍କେଟପ୍ଲେସ୍ ଖୋଜନ୍ତୁ...',
      loading: 'ମାର୍କେଟପ୍ଲେସ୍ ଖୋଜାଯାଉଛି...',
      error: 'ମାର୍କେଟପ୍ଲେସ୍ ରେ ପହଞ୍ଚି ପାରିଲା ନାହିଁ।',
      empty: 'କୌଣସି ମେଳ ଥିମ୍ ନାହିଁ।',
      install: 'ଇନଷ୍ଟଲ କରନ୍ତୁ',
      installing: 'ଇନଷ୍ଟଲ୍ ହେଉଛି...',
      installed: 'ଇନଷ୍ଟଲ୍ ହୋଇଛି',
      installs: count => `${count} ଇନଷ୍ଟଲ`
    },
    settingsFields: 'ସେଟିଂ ଫିଲ୍ଡଗୁଡିକ',
    mcpServers: 'MCP ସର୍ଭରଗୁଡିକ',
    archivedChats: 'ଆର୍କାଇଭ୍ ଚାଟ୍',
    sections: {
      maintenance: 'ରକ୍ଷଣାବକାଳ',
      sessions: 'ସେସନ୍‌ସ',
      system: 'ସିଷ୍ଟମ୍',
      usage: 'ଉପଯୋଗ'
    },
    sectionDescriptions: {
      maintenance: 'ଡାଏଗ୍ନୋଷ୍ଟିକ୍ସ, ବ୍ୟାକଅପ୍, ରକ୍ଷକ, ଏବଂ ମେମୋରୀ ତଥ୍ୟ',
      sessions: 'ସେସନ୍ ଖୋଜ ଏବଂ ପରିଚାଳନା',
      system: 'ସ୍ଥିତି, ଲଗ୍, ଏବଂ ସିଷ୍ଟମ୍ ଆକ୍ଷନ୍',
      usage: 'ଟୋକେନ୍, ଖର୍ଚ୍ଚ, ଏବଂ ଦକ୍ଷତା ଗତିବିଧି ର ଟାଇମ୍'
    },
    nav: {
      newChat: {
        title: 'ନୂତନ ସେସନ୍',
        detail: 'ଏକ ନୂତନ ସେସନ୍ ଆରମ୍ଭ କରନ୍ତୁ'
      },
      settings: {
        title: 'ସେଟିଂ',
        detail: 'OpenAmer ଡେସ୍କଟପ୍ ବିନ୍ୟାସ କରନ୍ତୁ'
      },
      skills: {
        title: 'କ୍ଷମତା',
        detail: 'ଦକ୍ଷତା, ଟୁଲ୍, ଏବଂ MCP ସର୍ଭରଗୁଡିକ'
      },
      messaging: {
        title: 'ମେସେଜିଂ',
        detail: 'Telegram, Slack, Discord ଏବଂ ଅଧିକ ସେଟ୍ ଅପ୍ କରନ୍ତୁ'
      },
      artifacts: {
        title: 'ଆର୍ଟିଫ୍ୟାକ୍ଟସ୍',
        detail: 'ତିଆରି ହୋଇଥିବା ଆଉଟପୁଟ୍ ଦେଖନ୍ତୁ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ସେସନ୍ ପ୍ୟାନେଲ୍',
        detail: 'ସେସନ୍ ଖୋଜ, ପିନ୍, ଏବଂ ପରିଚାଳନା'
      },
      system: {
        title: 'ସିଷ୍ଟମ୍ ପ୍ୟାନେଲ୍',
        detail: 'ଗେଟୱେ ଷ୍ଟାଟସ୍, ଲଗ୍, ରିଷ୍ଟାର୍ଟ/ଅପଡେଟ୍'
      },
      usage: {
        title: 'ଉପଯୋଗ ପ୍ୟାନେଲ୍',
        detail: 'ଟୋକେନ୍, ଖର୍ଚ୍ଚ, ଏବଂ ଦକ୍ଷତା ଗତିବିଧି'
      }
    },
    providerNavigate: 'ନାଭିଗେଟ୍',
    providerSessions: 'ସେସନ୍ସ',
    refresh: 'ରିଫ୍ରେଶ',
    refreshing: 'ରିଫ୍ରେଶ ହେଉଛି...',
    noResults: 'କୌଣସି ମେଳ ଫଳାଫଳ ମିଳିଲା ନାହିଁ।',
    pinSession: 'ସେସନ୍ ପିନ୍ କରନ୍ତୁ',
    unpinSession: 'ସେସନ୍ ଅନପିନ୍ କରନ୍ତୁ',
    exportSession: 'ସେସନ୍ ର ଏକ୍ସପୋର୍ଟ୍',
    deleteSession: 'ସେସନ୍ ଡିଲିଟ୍',
    noSessions: 'ଏଯାଁତ ଯେତେଷ୍ଟ ନାହିଁ।',
    gatewayRunning: 'ମେସେଜିଂ ଗେଟୱେ ଚାଲୁ ଅଛି',
    gatewayStopped: 'ମେସେଜିଂ ଗେଟୱେ ବନ୍ଦ ହୋଇଛି',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ଏକ୍ଟିଭ୍ ସେସନ୍ ${count}`,
    restartGateway: 'ଗେଟୱେ ରିଷ୍ଟାର୍ଟ',
    gatewayRestartFailed: 'ଗେଟୱେ ରିଷ୍ଟାର୍ଟ ବିଫଳ ହେଲା।',
    updateOpenAmer: 'OpenAmer ଅପଡେଟ୍',
    actionRunning: 'ଚାଲୁ ଅଛି',
    actionDone: 'ସମ୍ପୂର୍ଣ୍ଣ',
    actionFailed: 'ବିଫଳ',
    actionStartedWaiting: 'କାର୍ଯ୍ୟ ଆରମ୍ଭ ହେଲା, ଷ୍ଟାଟସ୍ ଅପେକ୍ଷା ରହିଛି...',
    loadingStatus: 'ଷ୍ଟାଟସ୍ ଲୋଡ୍ ହେଉଛି...',
    recentLogs: 'ସମ୍ପ୍ରତି ଲଗ୍',
    noLogs: 'ଏଯାଁତ ଲଗ୍ ଲୋଡ୍ ହୋଇନାହିଁ।',
    days: count => `${count}ଦିନ`,
    statSessions: 'ସେସନ୍',
    statApiCalls: 'API ଡାକ',
    statTokens: 'ଟୋକେନ୍ ଇନ/ଆଉଟ୍',
    statCost: 'ଆନୁମାନିକ ଖର୍ଚ୍ଚ',
    actualCost: cost => `ବାସ୍ତବିକ ${cost}`,
    loadingUsage: 'ଉପଯୋଗ ଲୋଡ୍ ହେଉଛି...',
    noUsage: period => `ଶେଷ ${period} ଦିନରେ ଉପଯୋଗ ନାହିଁ।`,
    retry: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    dailyTokens: 'ଦୈନିକ ଟୋକେନ୍',
    input: 'ଇନପୁଟ୍',
    output: 'ଆଉଟପୁଟ୍',
    noDailyActivity: 'କୌଣସି ଦୈନିକ କାର୍ଯ୍ୟ ନାହିଁ।',
    topModels: 'ଶୀର୍ଷ ମଡେଲ୍',
    noModelUsage: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ମଡେଲ୍ ବ୍ୟବହାର ହୋଇନି।',
    topSkills: 'ଶୀର୍ଷ ଦକ୍ଷତା',
    noSkillActivity: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଦକ୍ଷତା କାର୍ଯ୍ୟ ନାହିଁ।',
    actions: count => `${count} କ୍ରିୟା`,
    logFile: 'ଲଗ ଫାଇଲ୍',
    logLevel: 'ସ୍ତର',
    logSearchPlaceholder: 'ଲଗ ଲାଇନ୍ ଫିଲ୍ଟର୍ କରନ୍ତୁ...',
    maintenance: {
      runOps: 'ନିଦାନ',
      doctor: 'ଡାକ୍ତର ଚାଲାନ୍ତୁ',
      doctorDesc: 'ଇନଷ୍ଟଲ୍, ବିନ୍ୟାସ ଓ ପ୍ରଦାତାଙ୍କୁ ହେଲ୍ଥ-ଚେକ୍ କରନ୍ତୁ',
      securityAudit: 'ସୁରକ୍ଷା ଅଡିଟ୍',
      securityAuditDesc: 'ଝୁମ୍ରି ରହିଥିବା ବିନ୍ୟାସ ଓ ଦକ୍ଷତା ଯାଞ୍ଚ କରନ୍ତୁ',
      backup: 'ବ୍ୟାକଅପ୍ ତିଆରି କରନ୍ତୁ',
      backupDesc: 'ବିନ୍ୟାସ, ମେମୋରୀ, ଦକ୍ଷତା ଓ ସେସନ୍ ଜିପ୍ କରନ୍ତୁ',
      debugShare: 'ଡିବଗ୍ ଶେୟର୍',
      debugShareDesc: 'ଏକ ରିଡାକ୍ଟ ରିପୋର୍ଟ + ଲଗ୍ ଅପଲୋଡ୍ କରନ୍ତୁ, ଶେୟରେବଲ୍ ଲିଙ୍କ୍ ପାଆନ୍ତୁ (6 ଘଣ୍ଟାରେ ଆପେ ହଟିଯିବ)',
      debugShareRunning: 'ଡିବଗ୍ ରିପୋର୍ଟ ଅପଲୋଡ୍ ହେଉଛି...',
      debugShareLinks: 'ଲିଙ୍କ୍ ଶେୟର୍',
      debugShareFailed: 'ଡିବଗ୍ ଶେୟର୍ ବିଫଳ ହେଲା',
      copyLink: 'ଲିଙ୍କ୍ ନକଲ୍ କରନ୍ତୁ',
      linkCopied: 'ଲିଙ୍କ୍ ନକଲ୍ ହେଲା',
      curator: 'ଦକ୍ଷତା ରକ୍ଷକ',
      curatorDesc: 'ଏଜେଣ୍ଟ ଦ୍ୱାରା ତିଆରି ହୋଇଥିବା ଅପରିଚାଳିତ ଦକ୍ଷତା ଆର୍କାଇଭ୍ କରିଥିବା ପୃଷ୍ଠଭୂମି ରିଭ୍ୟୁ',
      curatorPaused: 'ବିରତ',
      curatorActive: 'ସକ୍ରିୟ',
      curatorDisabled: 'ନିଷ୍କ୍ରିୟ',
      curatorLastRun: when => `ଶେଷ ଚାଲିଥିବା ${when}`,
      curatorNeverRan: 'କେବେ ଚାଲିନି',
      pause: 'ସ୍ଥଗିତ କରନ୍ତୁ',
      resume: 'ପୁନରାରମ୍ଭ',
      runNow: 'ଏବେ ଚାଲାନ୍ତୁ',
      memoryData: 'ମେମୋରୀ ତଥ୍ୟ',
      memoryDataDesc: 'ପ୍ରତ୍ୟେକ ସେସନ୍ ରେ ଇଞ୍ଜେକ୍ଟ ହୋଇଥିବା ନିର୍ମିତ ମେମୋରୀ ଫାଇଲ୍',
      memoryProvider: name => `ସକ୍ରିୟ ପ୍ରଦାତା: ${name}`,
      builtinMemory: 'ନିର୍ମିତ',
      memoryFile: 'ଏଜେଣ୍ଟ ମେମୋରୀ (MEMORY.md)',
      userFile: 'ଉପଯୋଗକର୍ତ୍ତା ପ୍ରୋଫାଇଲ୍ (USER.md)',
      bytes: size => size,
      empty: 'ଖାଲି',
      resetMemory: 'ମେମୋରୀ ରିସେଟ୍',
      resetUser: 'ପ୍ରୋଫାଇଲ୍ ରିସେଟ୍',
      resetAll: 'ଦୁହିଁଟି ରିସେଟ୍',
      resetConfirm: target => `${target} ହଟାଇବେ? ଏହା ଅନୁଲୋପ ହେବ ନାହିଁ।`,
      resetDone: files => `${files} ହଟାଯାଇଛି।`,
      resetFailed: 'ମେମୋରୀ ରିସେଟ୍ ବିଫଳ ହେଲା',
      actionStarted: name => `${name} ଆରମ୍ଭ ହେଲା — ଲଗ୍ ଅନୁସରଣ କରୁଛି...`,
      actionFailed: name => `${name} ଆରମ୍ଭ କରିବାରେ ବିଫଳ ହେଲା`,
      running: 'ଚାଲିଛି...',
      viewLog: 'କାର୍ଯ୍ୟ ଲଗ୍'
    }
  },
  messaging: {
    states: {
      connecting: 'ସଂଯୋଗ କରୁଛି',
      disabled: 'ନିଷ୍କ୍ରିୟ',
      fatal: 'ତ୍ରୁଟି',
      gateway_stopped: 'ମେସେଜିଂ ଗେଟୱେ ବନ୍ଦ ହୋଇଛି',
      not_configured: 'ସେଟଅପ୍ ଆବଶ୍ୟକ',
      pending_restart: 'ପୁନଃଆରମ୍ଭ ଆବଶ୍ୟକ',
      retrying: 'ପୁନଃଚେଷ୍ଟା କରୁଛି',
      startup_failed: 'ଆରମ୍ଭ ବିଫଳ ହେଲା',
      connected: 'ଯୋଗାଯୋଗ ହେଇଛି'
    },
    unknown: 'ଅଜ୍ଞାତ',
    hintPendingRestart: 'ଏହି ପରିବର୍ତ୍ତନ ଲାଗୁ କରିବାକୁ ସ୍ଥିତି ବାର୍‌ରୁ ଗେଟୱେ ପୁନଃଆରମ୍ଭ କରନ୍ତୁ।',
    hintGatewayStopped: 'ସଂଯୋଗ କରିବାକୁ ସ୍ଥିତି ବାର୍‌ରୁ ଗେଟୱେ ଆରମ୍ଭ କରନ୍ତୁ।',
    credentialsSet: 'ପ୍ରମାଣପତ୍ର ସେଟ୍ ହୋଇଛି',
    needsSetup: 'ସେଟଅପ୍ ଆବଶ୍ୟକ',
    gatewayStopped: 'ମେସେଜିଂ ଗେଟୱେ ବନ୍ଦ ହୋଇଛି',
    getCredentials: 'ଆପଣଙ୍କ ପ୍ରମାଣପତ୍ର ପାଆନ୍ତୁ',
    openSetupGuide: 'ସେଟଅପ୍ ଗାଇଡ୍ ଖୋଲନ୍ତୁ',
    required: 'ଆବଶ୍ୟକ',
    recommended: 'ସୁପାରିଶିତ',
    noTokenNeeded:
      'ଏହି ପ୍ଲାଟଫର୍ମରେ ଏଠାରେ ଟୋକେନ୍ ଆବଶ୍ୟକ ନାହିଁ। ଉପରୋକ୍ତ ସେଟଅପ୍ ଗାଇଡ୍ ବ୍ୟବହାର କରନ୍ତୁ, ତାପରେ ତାହା ତଳେ ସକ୍ରିୟ କରନ୍ତୁ।',
    enabled: 'ସକ୍ରିୟ',
    disabled: 'ନିଷ୍କ୍ରିୟ',
    unsavedChanges: 'ଅସଂରକ୍ଷିତ ପରିବର୍ତ୍ତନ',
    saving: 'ସଂରକ୍ଷଣ ହେଉଛି...',
    saveChanges: 'ପରିବର୍ତ୍ତନ ସଂରକ୍ଷଣ କରନ୍ତୁ',
    saved: 'ସଂରକ୍ଷିତ',
    replaceValue: 'ବର୍ତ୍ତମାନ ମୂଲ୍ୟ ବଦଳାନ୍ତୁ',
    openDocs: 'ଡକ୍ସ ଖୋଲନ୍ତୁ',
    restartToApply: 'ଏହି ପରିବର୍ତ୍ତନ ଗେଟୱେ ପୁନଃଆରମ୍ଭ ପରେ ଲାଗୁ ହେବ।',
    restartToReconnect: 'ନୂତନ ପ୍ରମାଣପତ୍ର ଗେଟୱେ ପୁନଃଆରମ୍ଭ ପରେ ଲାଗୁ ହେବ।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ବଟ୍ ଟୋକେନ୍',
        help: '@BotFather ସହିତ ଏକ ବଟ୍ ସୃଷ୍ଟି କରନ୍ତୁ, ତାପରେ ସେହି ଟୋକେନ୍ ପେଷ୍ଟ କରନ୍ତୁ ଯାହା ସେ ଆପଣଙ୍କୁ ଦେବ।',
        placeholder: 'Telegram ବଟ୍ ଟୋକେନ୍ ପେଷ୍ଟ କରନ୍ତୁ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ Telegram ଉପଭୋକ୍ତା ID',
        help: 'ସୁପାରିଶିତ। @userinfobot ରୁ କମା-ଦ୍ୱାରା ପୃଥକ ନ୍ୟୁମେରିକ୍ ID। ଏହା ବିନା, ଯେକୌଣସି ବ୍ୟକ୍ତି ଆପଣଙ୍କ ବଟ୍କୁ DM କରିପାରିବ।'
      },
      TELEGRAM_PROXY: {
        label: 'ପ୍ରକ୍ସି URL',
        help: 'କେବଳ ସେହି ନେଟୱର୍କରେ ଆବଶ୍ୟକ ଯେଉଁଠାରେ Telegram ଅବରୋଧିତ।'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ବଟ୍ ଟୋକେନ୍',
        help: 'Discord Developer Portal ରେ ଏକ ଆପ୍ଲିକେସନ୍ ସୃଷ୍ଟି କରନ୍ତୁ, ଏକ ବଟ୍ ଯୋଡନ୍ତୁ, ତାପରେ ଏହାର ଟୋକେନ୍ ପେଷ୍ଟ କରନ୍ତୁ।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ Discord ଉପଭୋକ୍ତା ID',
        help: 'ସୁପାରିଶିତ। କମା-ଦ୍ୱାରା ପୃଥକ Discord ଉପଭୋକ୍ତା ID।'
      },
      SIGNAL_ACCOUNT: {
        help: 'ଆପଣଙ୍କ signal-cli ବ୍ରିଜ୍ ସହିତ ପଞ୍ଜୀକୃତ ନମ୍ବର।',
        label: 'ଫୋନ୍ ନମ୍ବର'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ Signal ବ୍ୟବହାରକାରୀ',
        help: 'ସୁପାରିଶ କରାଯାଏ। କମା-ଦ୍ୱାରା ଅଲଗା କରାଯାଇଥିବା Signal ପରିଚାୟକ।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ବ୍ରିଜ୍ ସକ୍ଷମ କରନ୍ତୁ',
        help: 'ତଳେ ଥିବା ଟୋଗଲ୍ ଦ୍ୱାରା ସ୍ୱଚାଲିତ ଭାବେ ସେଟ୍ ହୁଏ। ଆପଣଙ୍କୁ ଏହା ଆବଶ୍ୟକ ବୋଲି ଜଣା ନ ଥିଲେ ଏହାକୁ ଅପରିବର୍ତ୍ତିତ ରଖନ୍ତୁ।'
      },
      WHATSAPP_MODE: {
        label: 'ବ୍ରିଜ୍ ମୋଡ୍'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ WhatsApp ବ୍ୟବହାରକାରୀ',
        help: 'ସୁପାରିଶ କରାଯାଏ। କମା-ଦ୍ୱାରା ଅଲଗା କରାଯାଇଥିବା ଫୋନ୍ ନମ୍ବର କିମ୍ବା WhatsApp ID।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ଉତ୍ତର ଶୈଳୀ',
        help: 'ପ୍ରଥମ, ସମସ୍ତ, କିମ୍ବା ବନ୍ଦ।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Discord ବ୍ୟବହାରକଙ୍କ ସବୁକୁ ଅନୁମତି ଦିଅନ୍ତୁ',
        help: 'କେବଳ ବିକାଶ ପାଇଁ। ସକ୍ରିୟ ଥିବା ସ୍ଥିତିରେ, ଅନୁମତି ତଲିକା ବିନା ଯେକୌ ବୋଟକୁ ସିଧାସଳଖ ମେସେଜ ପଠାଇପାରେ।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ହୋମ ଚାନେଲ ID',
        help: 'ଯେ ଚାନେଲରେ ବୋଟ ପ୍ରକାଶନାମୂଳକ ମେସେଜ ପଠାଇଥାଏ (cron ଆଉଟପୁଟ, ରିମାଇଣ୍ଡର)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ହୋମ ଚାନେଲ ନାମ',
        help: 'ଲଗ ଏବଂ ସ୍ଟାଟସ ଆଉଟପୁଟରେ ହୋମ ଚାନେଲର ପ୍ରଦର୍ଶନ ନାମ।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'iMessage ବ୍ୟବହାରକଙ୍କ ସବୁକୁ ଅନୁମତି ଦିଅନ୍ତୁ',
        help: 'ସକ୍ରିୟ ଥିବା ସ୍ଥିତିରେ, BlueBubbles ଅନୁମତି ତଲିକା ଲଞ୍ଜାନ୍ତୁ।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Mattermost ବ୍ୟବହାରକଙ୍କ ସବୁକୁ ଅନୁମତି ଦିଅନ୍ତୁ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ହୋମ ଚାନେଲ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'QQ ବ୍ୟବହାରକଙ୍କ ସବୁକୁ ଅନୁମତି ଦିଅନ୍ତୁ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ହୋମ ଚାନେଲ',
        help: 'cron ଡିଲିଭରୀ ପାଇଁ ଡିଫଲ୍ଟ ଚାନେଲ କିମ୍ବା ଗ୍ରୁପ।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ହୋମ ଚାନେଲ ନାମ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ବୋଟ ଟୋକେନ',
        help: 'Slack ଆପ ଇନଷ୍ଟଲ କରିବା ପରେ OAuth & Permissions ରୁ ବୋଟ ଟୋକେନ ବ୍ୟବହାର କରନ୍ତୁ।',
        placeholder: 'Slack ବୋଟ ଟୋକେନ ପେଷ୍ଟ କରନ୍ତୁ'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ଆପ ଟୋକେନ',
        help: 'Socket Mode ପାଇଁ ଆବଶ୍ୟକ ଆପ-ଲେଭଲ ଟୋକେନ ବ୍ୟବହାର କରନ୍ତୁ।',
        placeholder: 'Slack ଆପ ଟୋକେନ ପେଷ୍ଟ କରନ୍ତୁ'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ Slack ବ୍ୟବହାରକ ID',
        help: 'ସୁପାରିଶ କରାଯାଏ। କମା-ଦାଯାରେ ବିଭାଜିତ Slack ବ୍ୟବହାରକ ID।'
      },
      MATTERMOST_URL: {
        label: 'ସର୍ଭର URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ବୋଟ ଟୋକେନ'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ ବ୍ୟବହାରକ ID',
        help: 'ସୁପାରିଶ କରାଯାଏ। କମା-ଦାଯାରେ ବିଭାଜିତ Mattermost ବ୍ୟବହାରକ ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'ହୋମସର୍ଭର URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ଆକ୍ସେସ ଟୋକେନ'
      },
      MATRIX_USER_ID: {
        label: 'ବୋଟ ବ୍ୟବହାରକ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ଅନୁମତିପ୍ରାପ୍ତ Matrix ବ୍ୟବହାରକ ID',
        help: 'ସୁପାରିଶ କରାଯାଏ। @user:server ଫର୍ମାଟରେ କମା-ଦାଯାରେ ବିଭାଜିତ ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ବ୍ରିଜ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ଚାଲିଥିବା signal-cli REST ଗେଟୱେର ଇଉଆରଏଲ୍।'
      }
    },
    loading: 'ମେସାଜିଂ ପ୍ଲାଟଫର୍ମଗୁଡ଼ ଲୋଡ ହେଉଛି...',
    loadFailed: 'ମେସାଜିଂ ପ୍ଲାଟଫର୍ମଗୁଡ଼ ଲୋଡ ହେଲା',
    search: 'ମେସେଜିଂ ଖୋଜନ୍ତୁ...',
    advanced: count => `ଉନ୍ନତ (${count})`,
    clearField: key => `${key} ଖାଲି କରନ୍ତୁ`,
    enableAria: name => `${name} ସକ୍ରିୟ କରନ୍ତୁ`,
    disableAria: name => `${name} ନିଷ୍କ୍ରିୟ କରନ୍ତୁ`,
    platformEnabled: name => `${name} ସକ୍ଷମ ହୋଇଛି`,
    platformDisabled: name => `${name} ଅକ୍ଷମ ହୋଇଛି`,
    setupSaved: name => `${name} ସେଟଅପ୍ ସଞ୍ଚିତ ହୋଇଛି`,
    keyCleared: key => `${key} ସଫା ହୋଇଛି`,
    setupUpdated: name => `${name} ସେଟଅପ୍ ଅପଡେଟ୍ ହୋଇଛି।`,
    failedUpdate: name => `${name} ଅଦ୍ୟତନ ହେଲା ନାହିଁ`,
    failedSave: name => `${name} ସଞ୍ଚୟ ହେଲା ନାହିଁ`,
    failedClear: key => `${key} ଖାଲି ହେଲା ନାହିଁ`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ୱେବହୁକ୍ ଖୋଜନ୍ତୁ...',
    loading: 'ୱେବହୁକ୍ ଲୋଡ୍ ହେଉଛି...',
    loadFailed: 'ୱେବହୁକ୍ ଲୋଡ୍ ହେବାରେ ବିଫଳ ହେଲା',
    hint: 'ରିସିଭର୍ ଚାଲୁ ଥିଲେ ସବସ୍କ୍ରିପ୍ସନ୍ ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ହଟ୍-ରିଲୋଡ୍ ହୁଏ। ଅକ୍ଷମ ସବସ୍କ୍ରିପ୍ସନ୍ ଆସୁଥିବା ଇଭେଣ୍ଟ୍ ଅଗ୍ରାହ୍ୟ କରେ।',
    empty: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ୱେବହୁକ୍ ସବସ୍କ୍ରିପ୍ସନ୍ ନାହିଁ।',
    disabledTitle: 'ୱେବହୁକ୍ ରିସିଭର୍ ଅକ୍ଷମ ଅଛି',
    disabledBody:
      'ୱେବହୁକ୍ଗୁଡ଼ିକ ନିଜର ଗେଟୱେ ପ୍ଲାଟଫର୍ମ। ଆସୁଥିବା HTTP ଇଭେଣ୍ଟ୍ ଗ୍ରହଣ କରିବା ପାଇଁ ସେଗୁଡ଼ିକୁ ଏଠାରେ ସକ୍ଷମ କରନ୍ତୁ; ସବସ୍କ୍ରିପ୍ସନ୍ Telegram, Discord, Slack କିମ୍ବା ଅନ୍ୟ ଚ୍ୟାନେଲକୁ ଡେଲିଭର୍ କରିବା ସମୟରେ ହିଁ ଚାଟ୍ ଚ୍ୟାନେଲଗୁଡ଼ିକ ଆବଶ୍ୟକ।',
    enable: 'ୱେବହୁକ୍ ସକ୍ଷମ କରନ୍ତୁ',
    enabling: 'ସକ୍ଷମ କରାଯାଉଛି...',
    enableRow: 'ସକ୍ଷମ କରନ୍ତୁ',
    disableRow: 'ଅକ୍ଷମ କରନ୍ତୁ',
    delete: 'ବିଲୋପ କରନ୍ତୁ',
    deleting: 'ବିଲୋପ କରାଯାଉଛି...',
    deleted: 'ୱେବହୁକ୍ ବିଲୋପ ହୋଇଗଲା',
    deleteTitle: 'ୱେବହୁକ୍ ବିଲୋପ କରନ୍ତୁ',
    deleteDescPrefix: 'ଏହା ସ୍ଥାୟୀ ଭାବେ ହଟାଇବ',
    deleteDescSuffix: '. ଏହା ପୂର୍ବାବସ୍ଥାକୁ ଫେରାଯାଇପାରିବ ନାହିଁ।',
    newSubscription: 'ନୂଆ ସବସ୍କ୍ରିପ୍ସନ୍',
    restarting: 'ଗେଟୱେ ପୁନଃଚାଲୁ ହେଉଛି...',
    restartNeeded: 'ୱେବହୁକ୍ଗୁଡ଼ିକ ସକ୍ଷମ ଅଛି, କିନ୍ତୁ ରିସିଭର୍ ଅନଲାଇନ୍ ହେବା ପୂର୍ବରୁ ଗେଟୱେର ଏକ ପୁନଃଚାଲୁ ଆବଶ୍ୟକ।',
    restartGateway: 'ଗେଟୱେ ପୁନଃଚାଲୁ କରନ୍ତୁ',
    restartingGateway: 'ପୁନଃଚାଲୁ କରାଯାଉଛି...',
    enabledRestarting: 'ୱେବହୁକ୍ ସକ୍ଷମ ହୋଇଛି; ଗେଟୱେ ପୁନଃଚାଲୁ ହେଉଛି...',
    all: '(ସମସ୍ତ)',
    deliverOnly: 'କେବଳ ଡେଲିଭର୍',
    createdTitle: 'ସବସ୍କ୍ରିପ୍ସନ୍ ସୃଷ୍ଟି ହୋଇଗଲା',
    createdSecretHint: 'ସିକ୍ରେଟ୍ ଏବେ କପି କରନ୍ତୁ — ଏହା କେବଳ ଥରେ ଦେଖାଯାଏ।',
    webhookUrl: 'ୱେବହୁକ୍ URL',
    secretOnce: 'ସିକ୍ରେଟ୍ (ଥରେ ଦେଖାଯାଏ)',
    done: 'ସମ୍ପନ୍ନ',
    fieldName: 'ନାମ',
    fieldNamePlaceholder: 'ଉଦାହରଣ: github-push',
    subscriptions: (count: number) => `ସଦସ୍ୟତା (${count})`,
    enabled: (name: string) => `ସକ୍ରିୟ: "${name}"`,
    disabled: (name: string) => `ନିଷ୍କ୍ରିୟ: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ହଟାଇବା ଅସଫଳ ହେଲା`,
    toggleFailed: (name: string) => `"${name}" ଅଦ୍ୟତନ ଅସଫଳ ହେଲା`,
    restartFailed: (detail: string) => `ଗେଟୱେ ପୁନରାରମ୍ଭ ବିଫଳ ହେଲା${detail}`,
    fieldDescription: 'ବିବରଣୀ',
    fieldDescriptionPlaceholder: 'ଏହି ୱେବହୁକ୍ କ’ଣ କରେ (ঐଚ୍ଛିକ)',
    fieldEvents: 'ଘଟଣାବଳୀ',
    fieldEventsPlaceholder: 'କମା-ସେପରେଟେଡ୍, ସମସ୍ତଙ୍କ ପାଇଁ ଖାଲି ଛାଡନ୍ତୁ',
    fieldSkills: 'କୌଶଳ',
    fieldSkillsPlaceholder: 'କମା-ସେପରେଟେଡ୍ ସ୍କିଲ୍ ନାମ (ঐଚ୍ଛିକ)',
    fieldDeliver: 'ପଠାନ୍ତୁ',
    fieldDeliverOnly: 'କେବଳ ପେଲୋଡ୍ ପଠାନ୍ତୁ',
    fieldPrompt: 'ପ୍ରମ୍ପ୍ଟ',
    fieldPromptPlaceholder: 'ଏହି ୱେବହୁକ୍ ଚାଲିବା ସମୟରେ ଏଜେଣ୍ଟ ପାଇଁ ନିର୍ଦ୍ଦେଶାବଳୀ (ঐଚ୍ଛିକ)',
    nameRequired: 'ନାମ ଆବଶ୍ୟକ',
    create: 'ତିଆରି କରନ୍ତୁ',
    creating: 'ତିଆରି ହେଉଛି...',
    created: 'ତିଆରି ହୋଇଗଲା',
    createFailed: (detail: string) => `ତିଆରି କରିବାରେ ବିଫଳ: ${detail}`,
    copy: 'କପି କରନ୍ତୁ',
    deliverOptions: {
      log: 'ଲଗ୍',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ଇମେଲ୍',
      github_comment: 'GitHub କମେଣ୍ଟ'
    }
  },
  cron: {
    failedSave: 'cron ଜବ୍ ସେଭ୍ କରିବାରେ ବିଫଳ',
    editTitle: 'cron ଜବ୍ ସମ୍ପାଦନ କରନ୍ତୁ',
    createTitle: 'ନୂଆ cron ଜବ୍',
    editDesc: 'ସିଡ୍ୟୁଲ୍, ପ୍ରମ୍ପ୍ଟ କିମ୍ବା ଡେଲିଭରି ଟାର୍ଗେଟ୍ ଅପଡେଟ୍ କରନ୍ତୁ। ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ପରବର୍ତ୍ତୀ ରନ୍ରେ ଲାଗୁ ହେବ।',
    createDesc:
      'ଏକ ପ୍ରମ୍ପ୍ଟକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଚଲାଇବା ପାଇଁ ସିଡ୍ୟୁଲ୍ କରନ୍ତୁ। cron ସିନ୍ଟାକ୍ସ କିମ୍ବା ପ୍ରତି 15 ମିନିଟ୍ ଭଳି ସ୍ୱାଭାବିକ ବାକ୍ୟାଂଶ ବ୍ୟବହାର କରନ୍ତୁ।',
    nameLabel: 'ନାମ',
    namePlaceholder: 'ସକାଳର ବ୍ରିଫିଂ',
    promptLabel: 'ପ୍ରମ୍ପ୍ଟ',
    promptPlaceholder: 'ମୋର ଅପଠିତ Slack ଥ୍ରେଡଗୁଡ଼ିକର ସାରାଂଶ ଦିଅ ଏବଂ ମୋତେ ଟପ୍ 5 ଇମେଲ୍ କର...',
    frequencyLabel: 'ଆବୃତ୍ତି',
    deliverLabel: 'ଡେଲିଭର୍ କରନ୍ତୁ',
    deliverNeedsHomeChannel: 'ପ୍ରଥମେ ଏକ ହୋମ୍ ଚ୍ୟାନେଲ୍ ସେଟ୍ କରନ୍ତୁ',
    modelLabel: 'ମଡେଲ୍',
    modelDefault: 'ଡିଫଲ୍ଟ (ଗ୍ଲୋବାଲ୍ ମଡେଲ୍)',
    customScheduleLabel: 'କଷ୍ଟମ୍ ସିଡ୍ୟୁଲ୍',
    customPlaceholder: '0 9 * * * କିମ୍ବା କାର୍ଯ୍ୟଦିନ ସକାଳ 9ଟା',
    customHint: 'cron ଅଭିବ୍ୟକ୍ତି, କିମ୍ବା ପ୍ରତି ଘଣ୍ଟା କିମ୍ବା କାର୍ଯ୍ୟଦିନରେ ସକାଳ 9ଟା ଭଳି ବାକ୍ୟାଂଶ।',
    optional: 'ବୈକଳ୍ପିକ',
    promptRequired: 'ପ୍ରମ୍ପ୍ଟ ଆବଶ୍ୟକ।',
    promptScheduleRequired: 'ପ୍ରମ୍ପ୍ଟ ଏବଂ ସିଡ୍ୟୁଲ୍ ଆବଶ୍ୟକ।',
    scheduleRequired: 'ସିଡ୍ୟୁଲ୍ ଆବଶ୍ୟକ।',
    scriptOnlyEditHint: 'କେବଳ ସ୍କ୍ରିପ୍ଟ ଜବ୍ (AI ପ୍ରମ୍ପ୍ଟ ନାହିଁ)। ଜବ୍ id:',
    saveChanges: 'ପରିବର୍ତ୍ତନ ସେଭ୍ କରନ୍ତୁ',
    createAction: 'cron ସୃଷ୍ଟି କରନ୍ତୁ',
    tabs: {
      jobs: 'ଜବ୍ଗୁଡ଼ିକ',
      blueprints: 'ବ୍ଲୁପ୍ରିଣ୍ଟଗୁଡ଼ିକ'
    },
    blueprints: {
      tab: 'ବ୍ଲୁପ୍ରିଣ୍ଟଗୁଡ଼ିକ',
      startFrom: 'ଏଥିରୁ ଆରମ୍ଭ କରନ୍ତୁ',
      custom: 'କଷ୍ଟମ୍',
      subtitle: 'ପ୍ରସ୍ତୁତ ଅଟୋମେସନ୍ଗୁଡ଼ିକ',
      dialogDesc: 'ବିବରଣୀ ପୂରଣ କରନ୍ତୁ ଏବଂ ଏହାକୁ ସିଡ୍ୟୁଲ୍ କରନ୍ତୁ।',
      scheduleIt: 'ଏହାକୁ ସିଡ୍ୟୁଲ୍ କରନ୍ତୁ',
      scheduling: 'ସିଡ୍ୟୁଲ୍ ହେଉଛି...',
      scheduled: 'ବ୍ଲୁପ୍ରିଣ୍ଟ ସିଡ୍ୟୁଲ୍ ହୋଇଛି',
      loading: 'ବ୍ଲୁପ୍ରିଣ୍ଟଗୁଡ଼ିକ ଲୋଡ୍ ହେଉଛି...',
      failedLoad: 'ବ୍ଲୁପ୍ରିଣ୍ଟଗୁଡ଼ିକ ଲୋଡ୍ କରିବାରେ ବିଫଳ',
      emptyTitle: 'କୌଣସି ବ୍ଲୁପ୍ରିଣ୍ଟ ଉପଲବ୍ଧ ନାହିଁ',
      emptyDesc: 'ଏହି ବ୍ୟାକେଣ୍ଡରେ କୌଣସି ଅଟୋମେସନ୍ ବ୍ଲୁପ୍ରିଣ୍ଟ ଉପଲବ୍ଧ ନାହିଁ।'
    },
    scheduleHints: {
      custom: 'କ୍ରୋନ ସିନ୍ଟାକ୍ସ କିମ୍ବା ପ୍ରାସଙ୍ଗିକ ଭାଷା',
      daily: 'ପ୍ରତ୍ୟେକ ଦିନ ପୂର୍ବାହ୍ନ ୯:୦୦ରେ',
      weekdays: 'ସୋମବାରରୁ ଶୁକ୍ରବାର ପର୍ଯ୍ୟନ୍ତ ପୂର୍ବାହ୍ନ ୯:୦୦ରେ',
      weekly: 'ପ୍ରତ୍ୟେକ ସୋମବାର ପୂର୍ବାହ୍ନ ୯:୦୦ରେ',
      monthly: 'ପ୍ରତ୍ୟେକ ମାସର ପ୍ରଥମ ଦିନ ପୂର୍ବାହ୍ନ ୯:୦୦ରେ',
      hourly: 'ପ୍ରତ୍ୟେକ ଘଣ୍ଟାର ଆଦ୍ୟ ସମୟରେ',
      'every-15-minutes': 'ପ୍ରତ୍ୟେକ ୧୫ ମିନିଟ'
    },
    days: {
      '0': 'ରବିବାର',
      '1': 'ସୋମବାର',
      '2': 'ମଙ୍ଗଳବାର',
      '3': 'ବୁଧବାର',
      '4': 'ଗୁରୁବାର',
      '5': 'ଶୁକ୍ରବାର',
      '6': 'ଶନିବାର',
      '7': 'ରବିବାର'
    },
    topOfHour: 'ପ୍ରତ୍ୟେକ ଘଣ୍ଟାର ଆରମ୍ଭରେ',
    newCron: 'ନୂଆ କ୍ରୋନ',
    emptyDescNew:
      'କ୍ରୋନ ଏକ୍ସପ୍ରେସନରେ ଚଲାଇବାକୁ ପ୍ରମ୍ପଟ୍ ସମ୍ଯାଇବା। OpenAmer ଏହାକୁ ଚଲାଇବ ଏବଂ ଆପଣ ବାଛିବା ଗନ୍ତବ୍ୟକୁ ଫଳ ପଠାଇବ।',
    emptyDescSearch: 'ଅଧିକ ସାଧାରଣ ଖୋଜ ଦେବାର ପ୍ରୟାସ କରନ୍ତୁ।',
    emptyTitleNew: 'ଏ ପର୍ଯ୍ୟନ୍ତ କୌଣସି ସମସୂହିତ କାମ ନାହିଁ।',
    emptyTitleSearch: 'କୌଣସି ମେଳ ନାହିଁ',
    last: 'ଶେଷ:',
    next: 'ପରବର୍ତ୍ତୀ:',
    noRuns: 'ଏ ପର୍ଯ୍ୟନ୍ତ କୌଣସି ଚାଲ ନାହିଁ।',
    manage: 'ପରିଚାଳନା',
    showRuns: 'ଚାଲ ଦେଖାନ୍ତୁ',
    hideRuns: 'ଚାଲ ଲୁଝାନ୍ତୁ',
    runHistory: 'ଚାଲର ଇତିହାସ',
    actionsTitle: 'କ୍ରୋନ କାମର କାର୍ଯ୍ୟ',
    resume: 'କ୍ରୋନ ପୁନରାରମ୍ଭ କରନ୍ତୁ',
    pause: 'କ୍ରୋନ ଥାକନ୍ତୁ',
    resumeTitle: 'ପୁନରାରମ୍ଭ',
    pauseTitle: 'ବିରତି',
    triggerNow: 'ବର୍ତ୍ତମାନ ଚଲାନ୍ତୁ',
    edit: 'କ୍ରୋନ ସମ୍ପାଦନା',
    deleteTitle: 'କ୍ରୋନ କାମ ମିଟାନ୍ତୁ?',
    deleteDescPrefix: 'ଏହା ସଥିଆରିତ ଅପସାରିବ',
    deleteDescSuffix: '। ଏହା ତାଲଖଣା ଅବିଶେଷ ବନ୍ଦ ହେବ।',
    deleting: 'ମିଟାଯାଉଛି...',
    resumed: 'କ୍ରୋନ ପୁନରାରମ୍ଭ ହେଇଛି',
    paused: 'କ୍ରୋନ ବିରତିଅଛି',
    triggered: 'କ୍ରୋନ ଚଲାଇଛି',
    deleted: 'କ୍ରୋନ ମିଟାଯାଇଛି',
    created: 'କ୍ରୋନ ସୃଷ୍ଟି ହେଇଛି',
    updated: 'କ୍ରୋନ ଅଦ୍ୟତନ ହେଇଛି',
    failedLoad: 'କ୍ରୋନ କାମ ଲୋଡ କରିବା ବିଫଳ',
    close: 'କ୍ରୋନ ବନ୍ଦ କରନ୍ତୁ',
    title: 'ନିର୍ଦ୍ଦିଷ୍ଟ କାମ',
    search: 'କ୍ରୋନ କାମ ଖୋଜନ୍ତୁ...',
    loading: 'କ୍ରୋନ କାମ ଲୋଡ ହେଉଛି...',
    states: {
      enabled: 'ସକ୍ରିୟ',
      scheduled: 'ନିର୍ଦ୍ଦିଷ୍ଟ',
      running: 'ଚଲୁଛି',
      paused: 'ବିରତି',
      disabled: 'ନିଷ୍କ୍ରିୟ',
      error: 'ତ୍ରୁଟି',
      completed: 'ସମ୍ପୂର୍ଣ୍ଣ'
    },
    deliveryLabels: {
      local: 'ଏହି ଡେସ୍କଟପ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ଇମେଲ'
    },
    scheduleLabels: {
      daily: 'ଦୈନନ୍ଦିନ',
      weekdays: 'କାର୍ଯ୍ୟଦିବସ',
      weekly: 'ସାପ୍ତାହିକ',
      monthly: 'ମାସିକ',
      hourly: 'ଘଣ୍ଟାପର',
      'every-15-minutes': 'ପ୍ରତ୍ୟେକ ୧୫ ମିନିଟ',
      custom: 'ନିଜସେମ'
    },
    failedUpdate: 'କ୍ରୋନ ଜାବ ଅଦ୍ୟତନ ବିଫଳ ହେଲା',
    failedTrigger: 'କ୍ରୋନ ଜାବ ଚାଲୁ କରିବା ବିଫଳ ହେଲା',
    failedDelete: 'କ୍ରୋନ ଜାବ ମଡ଼ିବା ବିଫଳ ହେଲା',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ଦିନ ${value}`,
    everyDayAt: time => `ପ୍ରତିଦିନ ${time} ସମୟରେ`,
    weekdaysAt: time => `କାର୍ଯ୍ୟଦିନ ${time} ସମୟରେ`,
    everyDayOfWeekAt: (day, time) => `ପ୍ରତି ${day} ${time} ସମୟରେ`,
    monthlyOnDayAt: (dayOfMonth, time) => `ମାସିକ ${dayOfMonth} ତାରିଖ ${time} ସମୟରେ`,
    everyHourAt: minute => `ପ୍ରତି ଘଣ୍ଟାରେ :${minute}`,
    actionsFor: title => `${title} ର କାର୍ଯ୍ୟ`,
    runOk: 'ଠିକ୍',
    runFailed: 'ବିଫଳ'
  },
  artifacts: {
    search: 'ଆର୍ଟିଫ୍ୟାକ୍ଟଗୁଡ଼ିକ ଖୋଜନ୍ତୁ...',
    refresh: 'ଆର୍ଟିଫ୍ୟାକ୍ଟଗୁଡ଼ିକ ରିଫ୍ରେଶ୍ କରନ୍ତୁ',
    refreshing: 'କାର୍ଟିଫାକ୍ଟ ରିଫ୍ରେସ୍ ହେଉଛି',
    indexing: 'ସମ୍ପ୍ରତି ସେସନର କାର୍ଟିଫାକ୍ଟ ସୂଚିକଭୂକିତ ହେଉଛି',
    tabAll: 'ସବୁ',
    tabImages: 'ଛବି',
    tabFiles: 'ଫାଇଲ',
    tabLinks: 'ଲିଙ୍କ',
    noArtifactsTitle: 'କୌଣସି କାର୍ଟିଫାକ୍ଟ ମିଳିଲା ନାହିଁ',
    noArtifactsDesc: 'ସେସନ ଦ୍ୱାରା ସୃଷ୍ଟି ହେଉଥିବା ଛବି ଓ ଫାଇଲ ଫଳାଫଳ ଏଠାରେ ଦେଖାଯିବ।',
    failedLoad: 'କାର୍ଟିଫାକ୍ଟ ଲୋଡ ହେବା ବିଫଳ ହେଲା',
    openFailed: 'ଖୋଲିବା ବିଫଳ ହେଲା',
    itemsImage: 'ଛବି',
    itemsLink: 'ଲିଙ୍କ',
    itemsFile: 'ଫାଇଲ',
    itemsGeneric: 'ବସ୍ତୁ',
    zero: '୦',
    colTitleLink: 'ଲିଙ୍କ ଶୀର୍ଷକ',
    colTitleFile: 'ନାମ',
    colTitleDefault: 'ଶୀର୍ଷକ / ନାମ',
    colLocationLink: 'URL',
    colLocationFile: 'ପାଥ',
    colLocationDefault: 'ସ୍ଥାନ',
    colSession: 'ସେସନ',
    kindImage: 'ଛବି',
    kindFile: 'ଫାଇଲ',
    kindLink: 'ଲିଙ୍କ',
    chat: 'ଚାଟ',
    copyUrl: 'URL କପି କରନ୍ତୁ',
    copyPath: 'ପାଥ କପି କରନ୍ତୁ',
    rangeOf: (start, end, total) => `${start}-${end} ର ମଧ୍ୟରୁ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} ପୃଷ୍ଠା ${page} ରେ ଯାଆନ୍ତୁ`
  },
  composer: {
    transcribingDictation: 'ଡିକ୍ଟେସନ୍ ଟ୍ରାନ୍ସକ୍ରାଇବ୍ ହେଉଛି',
    voiceDictation: 'ସ୍ୱର ଡିକ୍ଟେସନ୍',
    speakReplies: 'ଉତ୍ତରଗୁଡ଼ିକୁ ଉଚ୍ଚ ସ୍ୱରରେ ପଢ଼ନ୍ତୁ',
    stopSpeakingReplies: 'ଉତ୍ତର ଉଚ୍ଚ ସ୍ୱରରେ ପଢ଼ିବା ବନ୍ଦ କରନ୍ତୁ',
    lookupLoading: 'ଖୋଜୁଛି…',
    lookupNoMatches: 'କୌଣସି ମେଳ ନାହିଁ।',
    lookupTry: 'ଚେଷ୍ଟା କରନ୍ତୁ',
    lookupOr: 'କିମ୍ବା',
    commonCommands: 'ସାଧାରଣ କମାଣ୍ଡ',
    hotkeys: 'ହଟକୀ',
    helpFooter: 'ସମ୍ପୂର୍ଣ୍ଣ ପ୍ୟାନେଲ୍ ଖୋଲେ · backspace ବନ୍ଦ କରେ',
    commandDescs: {
      '/help': 'ସମ୍ପୂର୍ଣ୍ଣ କମାଣ୍ଡ + ହଟକୀ ତାଲିକା',
      '/clear': 'ନୂଆ ସେସନ୍ ଆରମ୍ଭ କରନ୍ତୁ',
      '/resume': 'ପୂର୍ବ ସେସନ୍ ପୁନଃଆରମ୍ଭ କରନ୍ତୁ',
      '/details': 'ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ବିବରଣୀ ସ୍ତର ନିୟନ୍ତ୍ରଣ କରନ୍ତୁ',
      '/copy': 'ଚୟନ କିମ୍ବା ଶେଷ ସହାୟକ ବାର୍ତ୍ତା କପି କରନ୍ତୁ',
      '/quit': 'openamer ରୁ ବାହାରନ୍ତୁ'
    },
    hotkeyDescs: {
      'composer.mention': 'ଫାଇଲ୍, ଫୋଲ୍ଡର, URL, git କୁ ସନ୍ଦର୍ଭ କରନ୍ତୁ',
      'composer.slash': 'ସ୍ଲାସ୍ କମାଣ୍ଡ ପ୍ୟାଲେଟ୍',
      'composer.help': 'ଏହି ଶୀଘ୍ର ସହାୟତା (ବନ୍ଦ କରିବାକୁ delete)',
      'composer.sendNewline': 'ପଠାନ୍ତୁ · ନୂଆ ଲାଇନ ପାଇଁ Shift+Enter',
      'composer.sendQueued': 'ପରବର୍ତ୍ତୀ କ୍ୟୁଡ୍ ଟର୍ନ ପଠାନ୍ତୁ',
      'keybinds.openPanel': 'ସମସ୍ତ କୀବୋର୍ଡ ସର୍ଟକଟ୍',
      'composer.cancel': 'ପପ୍ଓଭର ବନ୍ଦ କରନ୍ତୁ · ରନ୍ ବାତିଲ କରନ୍ତୁ',
      'composer.history': 'ପପ୍ଓଭର / ଇତିହାସ ଚକ୍ର କରନ୍ତୁ'
    },
    attachUrlTitle: 'ଏକ URL ସଂଲଗ୍ନ କରନ୍ତୁ',
    attachUrlDesc: 'OpenAmer ପୃଷ୍ଠାଟି ଆଣିବ ଏବଂ ଏହାକୁ ଏହି ଟର୍ନ ପାଇଁ ପ୍ରସଙ୍ଗ ଭାବରେ ଅନ୍ତର୍ଭୁକ୍ତ କରିବ।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ସମ୍ପୂର୍ଣ୍ଣ URL ଅନ୍ତର୍ଭୁକ୍ତ କରନ୍ତୁ, ଯଥା',
    attach: 'ସଂଲଗ୍ନ କରନ୍ତୁ',
    attachmentOnly: 'କେବଳ ସଂଲଗ୍ନ ଟର୍ନ',
    emptyTurn: 'ଖାଲି ଟର୍ନ',
    editingInComposer: 'କମ୍ପୋଜରରେ ସମ୍ପାଦନ କରୁଛି',
    editingQueuedInComposer: 'କମ୍ପୋଜରରେ କ୍ୟୁଡ୍ ଟର୍ନ ସମ୍ପାଦନ କରୁଛି',
    queueEdit: 'ସମ୍ପାଦନ କରନ୍ତୁ',
    queueSendNext: 'ପରବର୍ତ୍ତୀ',
    queueSend: 'ପଠାନ୍ତୁ',
    queueDelete: 'ଡିଲିଟ୍ କରନ୍ତୁ',
    queueResume: 'ପୁନଃଆରମ୍ଭ କରନ୍ତୁ',
    queueResumeTip: 'Stop ଦ୍ୱାରା ବିରତ — କ୍ୟୁଡ୍ ଟର୍ନଗୁଡ଼ିକ ପଠାଇବା ପୁନଃଆରମ୍ଭ କରନ୍ତୁ',
    message: 'ସନ୍ଦେଶ',
    wakingProfile: profile => `${profile} ଜଗାଉଛି…`,
    placeholderStarting: 'OpenAmer ଆରମ୍ଭ ହେଉଛି...',
    placeholderReconnecting: 'OpenAmer ସହିତ ପୁନଃ ଯୋଗ ହେଉଛି…',
    placeholderFollowUp: 'ଅନୁଗାମୀ ପଠାନ୍ତୁ',
    newSessionPlaceholders: [
      'ଆମେ କଣ ନିର୍ମାଣ କରୁଛୁ?',
      'OpenAmer ଙ୍କୁ ଏକ ଦାୟିତ୍ୱ ଦିଅନ୍ତୁ',
      'ଆପଣଙ୍କ ମନରେ କଣ ଅଛି?',
      'ଆପଣଙ୍କ ଆବଶ୍ୟକତା ବର୍ଣ୍ଣନା କରନ୍ତୁ',
      'ଆମେ କଣ ଆକ୍ରମଣ କରିବା ଉଚିତ?',
      'କିଛି ମଧ୍ୟ ପଚାରନ୍ତୁ',
      'ଏକ ଲକ୍ଷ୍ୟ ରୁ ଆରମ୍ଭ କରନ୍ତୁ'
    ],
    followUpPlaceholders: [
      'ଅନୁଗାମୀ ପଠାନ୍ତୁ',
      'ଅଧିକ ପରିପ୍ରେକ୍ଷ ଯୋଗ କରନ୍ତୁ',
      'ଅନୁରୋଧ ଶୁଦ୍ଧିକରଣ',
      'ପରେ କଣ?',
      'ଏହା ଚାଲୁ ରଖନ୍ତୁ',
      'ଏହାକୁ ଆଗକୁ ଧକ୍କ ଦିଅନ୍ତୁ',
      'ସଂଶୋଧନ କିମ୍ବା ଜାରି ରଖନ୍ତୁ'
    ],
    startVoice: 'ଭୋଇସ୍ ଆଲୋଚନା ଆରମ୍ଭ କରନ୍ତୁ',
    queueMessage: 'ସନ୍ଦେଶ ରାଖନ୍ତୁ',
    steer: 'ଏହି ଚାଲୁ ଚାଳନା ଦିଗ ନିର୍ଦ୍ଦେଶ କରନ୍ତୁ',
    stop: 'ବନ୍ଦ କରନ୍ତୁ',
    send: 'ପଠାନ୍ତୁ',
    speaking: 'କଥା ହେଉଛି',
    transcribing: 'ଲେଖା ହେଉଛି',
    thinking: 'ଚିନ୍ତା ହେଉଛି',
    muted: 'ମୁଟ୍ ହେଲା',
    listening: 'ଶୁଣୁଛି',
    muteMic: 'ମାଇକ୍ ମୁଟ୍ କରନ୍ତୁ',
    unmuteMic: 'ମାଇକ୍ ଅନ୍ ମୁଟ୍ କରନ୍ତୁ',
    stopListening: 'ଶୁଣିବା ବନ୍ଦ କରି ପଠାନ୍ତୁ',
    stopShort: 'ବନ୍ଦ କରନ୍ତୁ',
    endConversation: 'ଭୋଇସ୍ ଆଲୋଚନା ଶେଷ କରନ୍ତୁ',
    endShort: 'ଶେଷ',
    stopDictation: 'ଡିକ୍ଟେସନ୍ ବନ୍ଦ କରନ୍ତୁ',
    queued: count => `${count} କ୍ୟୁରେ ଅଛି`,
    queuedPaused: count => `${count} କ୍ୟୁରେ — ବିରତ`,
    attachments: count => `${count} ସଂଲଗ୍ନ${count === 1 ? '' : 's'}`,
    queueStuckTitle: 'ରାଖା ଥିବା ମେସେଜ୍ ପଠାଯାଇ ନାହିଁ',
    queueStuckBody: 'ଏକ ରାଖା ଟର୍ଣ୍ଣ ଅନୁଷ୍ଠିତ ହେଉ ନଥିଲା। ଏହା ଏଯାଁ ରାଖା ଅଛି — ପୁଣି ପଠାଇ ଚେଷ୍ଟା କରନ୍ତୁ।',
    previewUnavailable: 'ପ୍ରିଭ୍ୟୁ ଉପଲବ୍ଧ ନୁହେଁ',
    previewLabel: label => `ପ୍ରିଭ୍ୟୁ ${label}`,
    couldNotPreview: label => `${label} ପ୍ରିଭ୍ୟୁ ହେଉ ନାହିଁ`,
    removeAttachment: label => `${label} ହଟାନ୍ତୁ`,
    dictating: 'ଡିକ୍ଟେଟିଂ',
    preparingAudio: 'ଅଡିଓ ପ୍ରସ୍ତୁତ ହେଉଛି',
    speakingResponse: 'ଉତ୍ତର ଉଚ୍ଚାରଣ ହେଉଛି',
    readingAloud: 'ଜୋରରେ ପଢ଼ୁଛି',
    themeSuggestions: 'ଡେସ୍କଟପ୍ ଥିମ୍ ପ୍ରସ୍ତାବ',
    noMatchingThemes: 'କୌଣସି ମେଳ ଥିମ୍ ନାହିଁ।',
    themeTryPre: 'ଚେଷ୍ଟା କରନ୍ତୁ ',
    themeTryPost: '।',
    attachLabel: 'ସଂଲଗ୍ନ କରନ୍ତୁ',
    files: 'ଫାଇଲ୍…',
    folder: 'ଫୋଲ୍ଡର…',
    images: 'ଛବି…',
    pasteImage: 'ଛବି ପେଷ୍ଟ କରନ୍ତୁ',
    url: 'URL…',
    promptSnippets: 'ପ୍ରମ୍ପ୍ଟ ସ୍ନିପେଟ୍ସ…',
    tipPre: 'ଟିପ୍: ଲେଖନ୍ତୁ ',
    tipPost: ' ଫାଇଲ୍‌ଗୁଡ଼ିକୁ ଇନ୍‌ଲାଇନ୍ ସନ୍ଦର୍ଭ କରିବାକୁ।',
    snippetsTitle: 'ପ୍ରମ୍ପ୍ଟ ସ୍ନିପେଟ୍ସ',
    snippetsDesc: 'କମ୍ପୋଜରରେ ରଖିବାକୁ ଏକ ପ୍ରାରମ୍ଭିକ ପ୍ରମ୍ପ୍ଟ ବାଛନ୍ତୁ।',
    dropFiles: 'ସଂଲଗ୍ନ କରିବାକୁ ଫାଇଲ୍ ଛାଡ଼ନ୍ତୁ',
    dropSession: 'ଏହି ଚାଟ୍‌କୁ ଲିଙ୍କ୍ କରିବାକୁ ଏଠାରେ ଛାଡ଼ନ୍ତୁ',
    snippets: {
      codeReview: {
        label: 'କୋଡ୍ ସମୀକ୍ଷା',
        description:
          'ପ୍ରତ୍ୟାବର୍ତ୍ତନ ତ୍ରୁଟି, ଛାଡ଼ିଯାଇଥିବା ବିଶେଷ ପରିସ୍ଥିତି ଏବଂ ଅନୁପସ୍ଥିତ ପରୀକ୍ଷା ପାଇଁ ବର୍ତ୍ତମାନର ପରିବର୍ତ୍ତନ ଯାଞ୍ଚ କରନ୍ତୁ।',
        text: 'ତ୍ରୁଟି, ପ୍ରତ୍ୟାବର୍ତ୍ତନ ସମସ୍ୟା ଏବଂ ଅନୁପସ୍ଥିତ ପରୀକ୍ଷା ପାଇଁ ଦୟାକରି ଏହାର ସମୀକ୍ଷା କରନ୍ତୁ।'
      },
      implementationPlan: {
        label: 'କାର୍ଯ୍ୟାନ୍ୱୟନ ଯୋଜନା',
        description: 'ପରିବର୍ତ୍ତନଗୁଡ଼ିକୁ ସୀମିତ ରଖିବା ପାଇଁ କୋଡ୍ ବଦଳାଇବା ପୂର୍ବରୁ ଏକ ପଦ୍ଧତିର ରୂପରେଖା ଦିଅନ୍ତୁ।',
        text: 'କୋଡ୍ ବଦଳାଇବା ପୂର୍ବରୁ ଦୟାକରି ଏକ ସଂକ୍ଷିପ୍ତ କାର୍ଯ୍ୟାନ୍ୱୟନ ଯୋଜନା ପ୍ରସ୍ତୁତ କରନ୍ତୁ।'
      },
      explainThis: {
        label: 'ଏହା ବୁଝାନ୍ତୁ',
        description: 'ଚୟନିତ କୋଡ୍ କିପରି କାମ କରେ ତାହା ବୁଝାନ୍ତୁ ଏବଂ ମୁଖ୍ୟ ଫାଇଲ୍‌ଗୁଡ଼ିକର ଲିଙ୍କ୍ ଦିଅନ୍ତୁ।',
        text: 'ଏହା କିପରି କାମ କରେ ଦୟାକରି ବୁଝାନ୍ତୁ ଏବଂ ମୁଖ୍ୟ ଫାଇଲ୍‌ଗୁଡ଼ିକ ଦେଖାନ୍ତୁ।'
      }
    },
    promptLab: {
      title: 'ପ୍ରମ୍ପ୍ଟ ଲ୍ୟାବ',
      description: 'ଖୋଜନ୍ତୁ, ବିଷୟ ଅନୁସାରେ ବ୍ରାଉଜ୍ କରନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କର ନିଜ ପ୍ରମ୍ପ୍ଟ ସଞ୍ଚୟ କରନ୍ତୁ।',
      searchPlaceholder: 'ପ୍ରମ୍ପ୍ଟ ଖୋଜନ୍ତୁ',
      saved: 'ସଞ୍ଚିତ ପ୍ରମ୍ପ୍ଟ',
      savedEmpty: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ସଞ୍ଚିତ ପ୍ରମ୍ପ୍ଟ ନାହିଁ',
      topicsTitle: 'ବିଷୟଗୁଡ଼ିକ',
      showLess: 'କମ୍ ଦେଖାନ୍ତୁ',
      showMore: 'ଅଧିକ ଦେଖାନ୍ତୁ',
      filterAll: 'ସମସ୍ତ',
      filterCore: 'OpenAmer',
      filterOwn: 'ମୋର',
      empty: 'କୌଣସି ପ୍ରମ୍ପ୍ଟ ମେଳ ଖାଉ ନାହିଁ',
      emptyHint: 'ଅନ୍ୟ ଏକ ବିଷୟ ଚୟନ କରନ୍ତୁ କିମ୍ବା ସନ୍ଧାନ ଖାଲି କରନ୍ତୁ।',
      newPrompt: 'ନୂଆ ପ୍ରମ୍ପ୍ଟ',
      newPromptTitle: 'ଶୀର୍ଷକ',
      newPromptBody: '[ପ୍ଲେସହୋଲ୍ଡର] ସହିତ ପ୍ରମ୍ପ୍ଟ ଟେକ୍ସଟ୍',
      savePrompt: 'ପ୍ରମ୍ପ୍ଟ ସଞ୍ଚୟ କରନ୍ତୁ',
      cancelPrompt: 'ବାତିଲ୍ କରନ୍ତୁ',
      bookmark: 'ପ୍ରମ୍ପ୍ଟ ବୁକମାର୍କ କରନ୍ତୁ',
      unsavePrompt: 'ବୁକମାର୍କ ହଟାନ୍ତୁ',
      removePrompt: 'ପ୍ରମ୍ପ୍ଟ ଡିଲିଟ୍ କରନ୍ତୁ',
      suggestedByCore: 'OpenAmer ଦ୍ୱାରା ସୁପାରିଶ କରାଯାଇଛି',
      createdByYou: 'ଆପଣଙ୍କ ଦ୍ୱାରା ସୃଷ୍ଟ',
      insertHint: 'ପ୍ରମ୍ପ୍ଟ ଉପରେ ଏହା କମ୍ପୋଜରରେ ସନ୍ନିବେଶ କରେ',
      topics: {
        analyze: 'ବିଶ୍ଳେଷଣ',
        ask: 'ପଚାରନ୍ତୁ',
        assist: 'ସହାୟତା',
        followUp: 'ଫଲୋ-ଅପ୍',
        code: 'କୋଡ୍',
        create: 'ତିଆରି କରନ୍ତୁ',
        edit: 'ସଂଶୋଧନ',
        learn: 'ଶିଖନ୍ତୁ',
        optimize: 'ଅପ୍ଟିମାଇଜ୍',
        personalize: 'ବ୍ୟକ୍ତିଗତ କରନ୍ତୁ',
        prepare: 'ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
        troubleshoot: 'ସମସ୍ୟା ନିରାକରଣ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[ଉଦ୍ଦେଶ୍ୟ] ପାଇଁ AI-ସହାୟକ ବିଶ୍ଳେଷଣ ଏବଂ ମାନୁଆ ବିଶ୍ଳେଷଣର ତୁଳନା କରନ୍ତୁ: ଶକ୍ତି, ଅଜ୍ଞାତ ଦିଗ, ଏବଂ କେଉଁ ପଦ୍ଧତି କେଉଁ କ୍ଷେତ୍ରରେ ଜିତେ।',
          title: 'AI ଏବଂ ମାନୁଆ ବିଶ୍ଳେଷଣର ତୁଳନା କରନ୍ତୁ'
        },
        'compare-options': {
          body: '[ପ୍ରକଳ୍ପ] ପାଇଁ ସମାନ ମାପଦଣ୍ଡ ଆଧାରରେ [ବିକଳ୍ପ A] ଏବଂ [ବିକଳ୍ପ B] ର ସୁବିଧା ଏବଂ ଅସୁବିଧାର ତାଲିକା ପ୍ରସ୍ତୁତ କରନ୍ତୁ, ତା’ପରେ କାରଣ ସହିତ ଗୋଟିଏକୁ ಶಿଫାରିଶ କରନ୍ତୁ।',
          title: 'ବିକଳ୍ପ A ଏବଂ B ର ତୁଳନା କରନ୍ତୁ'
        },
        'compare-history': {
          body: '[ସମୟ ସୀମା] ମଧ୍ୟରେ [ପ୍ରକଳ୍ପ କିମ୍ବା ଆପ୍ରୋଚ୍] କିପରି ପ୍ରଦର୍ଶନ କରିଛି ତାହାର ତୁଳନା କରନ୍ତୁ ଏବଂ ଏବେ ବି ପ୍ରଯୁଜ୍ୟ ଥିବା ଶିକ୍ଷାଗୁଡ଼ିକୁ ବାହାର କରନ୍ତୁ।',
          title: 'ଅତୀତ ପ୍ରଦର୍ଶନର ତୁଳନା କରନ୍ତୁ'
        },
        'summarize-differences': {
          body: '[ବ୍ୟବହାର କ୍ଷେତ୍ର] ପାଇଁ [ଟୁଲ୍ ୧] ଏବଂ [ଟୁଲ୍ ୨] ମଧ୍ୟରେ ମୁଖ୍ୟ ପାର୍ଥକ୍ୟଗୁଡ଼ିକୁ ଏକ ଟେବୁଲରେ ସାରାଂଶ କରନ୍ତୁ: କ୍ଷମତା, ଖର୍ଚ୍ଚ, ପ୍ରୟାସ, ବିପଦ।',
          title: 'ଟୁଲ୍ ପାର୍ଥକ୍ୟର ସାରାଂଶ'
        },
        'root-cause': {
          body: '[ଲକ୍ଷଣ] ବିଶ୍ଳେଷଣ କରନ୍ତୁ ଏବଂ ମୂଳ କାରଣକୁ ପାର୍ଶ୍ୱ ପ୍ରଭାବରୁ ଅଲଗା କରନ୍ତୁ। ପ୍ରତ୍ୟେକ ପରିକଳ୍ପନା ପାଇଁ ସେହି ଯାଞ୍ଚର ନାମ ଲେଖନ୍ତୁ ଯାହା ଏହାକୁ ଭୁଲ୍ ପ୍ରମାଣ କରିବ।',
          title: 'କାରଣକୁ ଲକ୍ଷଣରୁ ଅଲଗା କରନ୍ତୁ'
        },
        'measure-claim': {
          body: 'This state is broken: [symptom]. Determine what is still intact, back it up, then repair with one verifiable step at a time.',
          title: 'ଦାବିକୁ ଏକ ମାପରେ ପରିବର୍ତ୍ତନ କରନ୍ତୁ'
        },
        'clarify-scope': {
          body: '[task] କାର୍ଯ୍ୟକାରୀ କରିବା ପୂର୍ବରୁ, ମୋତେ ସେହି ପାଞ୍ଚଟି ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ ଯାହାର ଉତ୍ତର ଡିଜାଇନକୁ ସବୁଠାରୁ ଅଧିକ ପରିବର୍ତ୍ତନ କରିବ।',
          title: 'ନିର୍ମାଣ ପୂର୍ବରୁ ସ୍ପଷ୍ଟ କରନ୍ତୁ'
        },
        'challenge-assumptions': {
          body: '[area] ବିଷୟରେ ଏହି ଯୋଜନାର ପ୍ରତ୍ୟେକ ଅନୁମାନର ତାଲିକା ପ୍ରସ୍ତୁତ କରନ୍ତୁ। କେଉଁଗୁଡ଼ିକ ଯାଞ୍ଚ କରାଯାଇଛି ଏବଂ କେଉଁଗୁଡ଼ିକ ଅନୁମାନ, ତାହା ଚିହ୍ନିତ କରନ୍ତୁ।',
          title: 'ଲୁକ୍କାୟିତ ଅନୁମାନଗୁଡ଼ିକୁ ପ୍ରକାଶ କରନ୍ତୁ'
        },
        'whats-missing': {
          body: '[goal] କୁ ସମ୍ପୂର୍ଣ୍ଣ କରିବା ପାଇଁ ଏଠାରେ କ’ଣ ଅଭାବ ରହିଛି? ପ୍ରମାଣ, ପରୀକ୍ଷା, ଦଲିଲ ଏବଂ ତ୍ରୁଟି ପରିଚାଳନାରେ ଥିବା ଫାଙ୍କଗୁଡ଼ିକୁ ଅଲଗା ଅଲଗା ଭାବରେ ନାମିତ କରନ୍ତୁ।',
          title: 'କ’ଣ ଏବେ ବି ଅଭାବ ରହିଛି'
        },
        'decision-record': {
          body: '[decision] ପାଇଁ ଏକ ସଂକ୍ଷିପ୍ତ ନିଷ୍ପତ୍ତି ରେକର୍ଡ ଲେଖନ୍ତୁ: ପ୍ରସଙ୍ଗ, ବିଚାରିତ ବିକଳ୍ପ, ପସନ୍ଦ, ପରିଣାମ ଏବଂ କ’ଣ ଏହାକୁ ପରିବର୍ତ୍ତନ କରିବ।',
          title: 'ଏକ ନିଷ୍ପତ୍ତି ରେକର୍ଡ ଲେଖନ୍ତୁ'
        },
        'second-opinion': {
          body: '[plan or code] ର ଜଣେ ସନ୍ଦେହବାଦୀ ସମୀକ୍ଷକ ଭାବରେ କାର୍ଯ୍ୟ କରନ୍ତୁ। ଆପଣଙ୍କ ମତରେ ଏହା ପ୍ରଥମେ କେଉଁଠାରେ ବିଫଳ ହେବ, ଏବଂ ତାହାର ସବୁଠାରୁ ଶସ୍ତା ପ୍ରତିରୋଧ କ’ଣ?',
          title: 'ଦ୍ୱିତୀୟ ମତ ନିଅନ୍ତୁ'
        },
        'plan-my-day': {
          body: 'ଏହି ପ୍ରୋଜେକ୍ଟର ଖୋଲା କାମଗୁଡ଼ିକୁ ପ୍ରଭାବ ଅନୁସାରେ ସଜାନ୍ତୁ ଏବଂ ମୁଁ ଆଜି କରିବା ଉଚିତ ଏପରି ତିନୋଟି ଜିନିଷକୁ ପ୍ରତ୍ୟେକର କାରଣ ସହିତ ବାଛନ୍ତୁ।',
          title: 'ମୋ ଦିନର ଯୋଜନା କରନ୍ତୁ'
        },
        'summarize-thread': {
          body: 'ଏହି ଆଲୋଚନାକୁ ସାରାଂଶ କରନ୍ତୁ: ନିଆଯାଇଥିବା ନିଷ୍ପତ୍ତି, ଖୋଲା ପ୍ରଶ୍ନ ଏବଂ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ। ଏହାକୁ ୧୫୦ ଶବ୍ଦ ମଧ୍ୟରେ ରଖନ୍ତୁ।',
          title: 'ଏହି ଥ୍ରେଡ୍‌କୁ ସାରାଂଶ କରନ୍ତୁ'
        },
        'draft-reply': {
          body: 'ମୋ ଶୈଳୀରେ [message] ର ଏକ ଉତ୍ତର ଖସଡ଼ା ପ୍ରସ୍ତୁତ କରନ୍ତୁ: ସଂକ୍ଷିପ୍ତ, ତଥ୍ୟଭିତ୍ତିକ, ଅନାବଶ୍ୟକ ଶବ୍ଦ ବିନା। ମୋତେ ସେମାନଙ୍କଠାରୁ ଆଉ କେଉଁ ଜିନିଷଟି ଆବଶ୍ୟକ ତାହା ଉଲ୍ଲେଖ କରନ୍ତୁ।',
          title: 'ଉତ୍ତରର ଖସଡ଼ା ପ୍ରସ୍ତୁତ କରନ୍ତୁ'
        },
        checklist: {
          body: '[goal] କୁ ଏକ କ୍ରମିତ ଚେକଲିଷ୍ଟରେ ପରିବର୍ତ୍ତନ କରନ୍ତୁ ଯେଉଁଥିରେ ପ୍ରତିଟି ଆଇଟମ୍ ପାଇଁ ଏକ ଯାଞ୍ଚ ପଦକ୍ଷେପ ଥାଉ, ଯାହାଫଳରେ ପ୍ରମାଣ ବିନା କୌଣସି ଜିନିଷକୁ ସମ୍ପୂର୍ଣ୍ଣ ବୋଲି ଚିହ୍ନିତ କରାଯାଇ ନପାରିବ।',
          title: 'ଏହାକୁ ଏକ ଚେକଲିଷ୍ଟରେ ପରିବର୍ତ୍ତନ କରନ୍ତୁ'
        },
        'meeting-notes': {
          body: 'ଏହି ନୋଟ୍‌ଗୁଡ଼ିକୁ ମାଲିକ ଏବଂ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ ସହିତ କାର୍ଯ୍ୟ ଆଇଟମ୍‌ରେ ପରିବର୍ତ୍ତନ କରନ୍ତୁ, ତା’ପରେ କ’ଣ ଏବେ ବି ଅନିଷ୍ପଷ୍ଟ ଅଛି ତାହାର ତାଲିକା ପ୍ରସ୍ତୁତ କରନ୍ତୁ।',
          title: 'ନୋଟ୍‌ରୁ କାର୍ଯ୍ୟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ'
        },
        'resume-work': {
          body: 'ଏହି ପ୍ରୋଜେକ୍ଟର ବର୍ତ୍ତମାନର ଅବସ୍ଥା ପଢନ୍ତୁ ଏବଂ ମୋତେ ଠିକ୍ ଭାବରେ କୁହନ୍ତୁ ଯେ ଆମେ କେଉଁଠାରେ ଅଟକିଛୁ, କ’ଣ ଯାଞ୍ଚ କରାଯାଇଛି ଏବଂ ପରବର୍ତ୍ତୀ ଏକମାତ୍ର ପଦକ୍ଷେପ କ’ଣ।',
          title: 'ଯେଉଁଠାରେ ଅଟକିଥିଲୁ ସେଠାରୁ ଆରମ୍ଭ କରନ୍ତୁ'
        },
        'find-open-todos': {
          body: 'ଏହି ପ୍ରୋଜେକ୍ଟରେ TODO, FIXME ଏବଂ ଅଧା-ସମ୍ପୂର୍ଣ୍ଣ କୋଡ୍ ପଥ ଖୋଜନ୍ତୁ, ତା’ପରେ ଯଦି ଏହାକୁ ଏମିତି ଛାଡିଦିଆଯାଏ ତେବେ ତା’ର ବିପଦ ଅନୁସାରେ ରେଙ୍କିଂ କରନ୍ତୁ।',
          title: 'ଖୋଲା ଅଂଶଗୁଡ଼ିକୁ ଖୋଜନ୍ତୁ'
        },
        'recap-session': {
          body: '[topic] ଉପରେ ଶେଷ ସେସନ୍‌ର ସାରାଂଶ ଦିଅନ୍ତୁ: ଡିସ୍କରେ କ’ଣ ପରିବର୍ତ୍ତନ ହୋଇଛି, କ’ଣ କେବଳ ଦାବି କରାଯାଇଛି ଏବଂ କାହାର ଏବେ ବି ପ୍ରମାଣ ଆବଶ୍ୟକ।',
          title: 'ଶେଷ ଅଧିବେଶନ ର ସାରାଂଶ'
        },
        'catch-up-changes': {
          body: 'ଏହି ରିପୋରେ [ତାରିଖ ବା କମିଟ୍] ଠାରୁ ଯାହା ରଦ୍ଦ ହୋଇଛି ଦେଖାଅ ଏବଂ ବ୍ୟବହାର ରଦ୍ଦ ଓ ରିଫ୍ୟାକ୍ଟର ଓ ଫର୍ମାଟିଂ ଭିନ୍ନ କର।',
          title: 'ପରିବର୍ତ୍ତନ ଅନୁସରଣ କର'
        },
        'restore-context': {
          body: 'ରିପୋ ଓ ଟୀକା ଠାରୁ [କାର୍ଯ୍ୟ] ପାଇଁ ମୋର ପରିପ୍ରେକ୍ଷ ନବୀକରଣ କର: ଏହା କଣ କରେ, କିପରି ପରୀକ୍ଷା ହୁଏ ଓ ଏହା ଯେଉଁଠାରେ ଭଙ୍ଗିଯାଏ।',
          title: 'ମୋର ପରିପ୍ରେକ୍ଷ ପୁନଃସ୍ଥାପନ କର'
        },
        'code-review': {
          body: 'ଏହି ପରିବର୍ତ୍ତନ ରେ ରିଗ୍ରେସନ, ଛାଡ଼ି ଦିଆ ଏଜ୍ ମାମଲା ଓ ଅନୁପସ୍ଥିତ ପରୀକ୍ଷା ଖୋଜି ଦେଖ। ଗୁରୁତ୍ୱ ଅନୁଯାୟୀ ଫାଇଲ ଓ ଲାଇନ ଦେଇ ରିପୋର୍ଟ ଦିଅ।',
          title: 'କୋଡ ରିଭ୍ୟୁ'
        },
        'implementation-plan': {
          body: 'କୋଡ ଛୁଅ ଆଗରୁ ଛୋଟ ନିଷ୍ପାଦନ ଯୋଜନା ଲେଖ: ଫାଇଲ, ପରିବର୍ତ୍ତନ ଅନୁକ୍ରମ, ଜୋଖିମ ଓ ପ୍ରତ୍ୟେକ ପଦକ୍ଷେପ ଯାଞ୍ଚ।',
          title: 'ନିଷ୍ପାଦନ ଯୋଜନା'
        },
        'explain-this': {
          body: 'ଏହା କିପରି ଚାଲିଛି ଖୋଲା ଓ ମୁଖ୍ୟ ଫାଇଲ ଦେଖାଅ: ଏଣ୍ଟ୍ରି ପଏଣ୍ଟ, ଡାଟା ଫ୍ଲୋ ଓ ଅସ୍ପଷ୍ଟ ଅଂଶ।',
          title: 'ଏହି କୋଡ ଖୋଲା'
        },
        'write-tests': {
          body: 'ଏହି ପରିବର୍ତ୍ତନ ରେ ଅନୁପସ୍ଥିତ ପରୀକ୍ଷା ଲେଖ, ଏକ ଯାହା ଠିକ ହେବା ପୂର୍ବରୁ ଫେଲ ହୁଏ। ଚାଲାଅ ଓ ଫଳ ଦେଖାଅ।',
          title: 'ଅନୁପସ୍ଥିତ ପରୀକ୍ଷା ଲେଖ'
        },
        'find-bug': {
          body: '[ଲକ୍ଷଣ] ହେଉଥିବା ହେତୁ ଖୋଜ। ଏକ ହାଇପୋଥେସିସ ଗଠନ କର, ମାପ ଦ୍ୱାରା ପ୍ରମାଣ ଅଥବା ନଷ୍ଟ କର, ତାପରେ ମାତ୍ର କୋଡ ରଦ୍ଦ କର।',
          title: 'ତ୍ରୁଟି ଖୋଜ'
        },
        'tighten-diff': {
          body: 'ଏହି ପରିବର୍ତ୍ତନ ର ଛୋଟ ଡିଫ ରେ ନିଷ୍ପତ୍ତି ଦିଅ। ଯାହା ଛାଡ଼ି ଦେବ ଓ ତାହାର ହେତୁ ଲେଖ।',
          title: 'ଡିଫ ଛୋଟ ରଖ'
        },
        'scaffold-feature': {
          body: '[ଫିଚର] ଏଣ୍ଡ ଟୁ ଏଣ୍ଡ ଗଠନ: ଡାଟା ମଡେଲ, ଏଣ୍ଟ୍ରି ପଏଣ୍ଟ, ପରୀକ୍ଷା ଓ ଡକ୍। ତୁମେ ଯେଉଁ ଫାଇଲ ତିଆରି କରିବ ତାହା ନାମ ଦିଅ।',
          title: 'ଫିଚର ଗଠନ'
        },
        'write-readme': {
          body: 'ଏହି ପ୍ରୋଜେକ୍ଟ ପାଇଁ README ଲେଖ: ଏହା କଣ କରେ, ଚାଲାଉ ଉପାୟ, ଯାଞ୍ଚ ଉପାୟ ଓ ଜଣା ଶୀମା।',
          title: 'README ଲେଖ'
        },
        'api-endpoint': {
          body: '[ରିସୋର୍ସ] ପାଇଁ ଏଣ୍ଡପଏଣ୍ଟ ଯୋଗ କର: ରୁଟ, ଭାଲିଡେସନ, ତ୍ରୁଟି ମାମଲା ଓ ପ୍ରତ୍ୟେକ ମାମଲା ର ପରୀକ୍ଷା। ଅବସ୍ଥିତ ରୂପ ଅନୁସରଣ କର।',
          title: 'ଏଣ୍ଡପଏଣ୍ଟ ଯୋଗ'
        },
        'ui-component': {
          body: '[କମ୍ପୋନେଣ୍ଟ] ଅବସ୍ଥିତ ପ୍ରିମିଟିଭ ଦ୍ୱାରା ଗଠନ: ଲୋଡିଂ, ଖାଲି, ତ୍ରୁଟି ଓ ପୂର୍ଣ୍ଣ ଅବସ୍ଥା, ଏବଂ କୀବୋର୍ଡ ଆକ୍ସେସ।',
          title: 'UI କମ୍ପୋନେଣ୍ଟ ଗଠନ'
        },
        'sample-data': {
          body: 'ଯଥାର୍ଥ ନମୁନା ତଥ୍ୟ ତିଆରି କରନ୍ତୁ [entity]: 20 ରୋ ଯେଉଁଥିରେ UI ର ଜଟିଳ ମାମଲା ଦେଖାଯିବ।',
          title: 'ନମୁନା ତଥ୍ୟ ତିଆରି କରନ୍ତୁ'
        },
        'rename-across': {
          body: 'ସମସ୍ତ ଜଗାରେ [old name] ର ନାମକୁ [new name] ରେ ପରିବର୍ତ୍ତନ କରନ୍ତୁ, ଟେଷ୍ଟ, ଡକ୍ ଓ କନଫିଗ ମଧ୍ୟ ଶାମିଲ। ଏଡିଟିଂ ପୂର୍ବରୁ ତାଲିକା ଦେଖାନ୍ତୁ।',
          title: 'କୋଡବେସ ଜୁଡି ରିନେମ୍ କରନ୍ତୁ'
        },
        'extract-function': {
          body: '[block] ର ଏକ ନାମିତ ଫଙ୍କସନ ତିଆରି କରି ଟେଷ୍ଟ ଲେଖନ୍ତୁ। ଆଚରଣ ଏକ ରହିବ ଓ ନାମ ଠିକ ହେବାର କାରଣ ଦିଅନ୍ତୁ।',
          title: 'ଏକ ଫଙ୍କସନ ତିଆରି କରନ୍ତୁ'
        },
        'migrate-api': {
          body: '[call site] ରୁ [new API] ରେ ମାଇଗ୍ରେଟ୍ କରନ୍ତୁ। ପ୍ରତ୍ୟେକ ଆଚରଣ ତଫାତ ତାଲିକା ଓ ଟେଷ୍ଟ ଦିଅନ୍ତୁ।',
          title: 'ନୂତନ API ରେ ମାଇଗ୍ରେଟ୍ କରନ୍ତୁ'
        },
        'update-deps': {
          body: '[dependency] ର ନୂତନ ଅନୁକୂଳ ଭର୍ଷନ ରେ ଅପଡେଟ୍ କରି ଚେକ୍ ଚଲାନ୍ତୁ ଓ ଭଙ୍ଗିଥିବା ଅଂଶ ଓ ଠିକ ଡିଫ୍ ରିପୋର୍ଟ କରନ୍ତୁ।',
          title: 'ଡିପେଣ୍ଡେନ୍ସି ଅପଡେଟ୍ କରନ୍ତୁ'
        },
        'format-pass': {
          body: '[path] ରେ ଫର୍ମାଟର ଚଲାନ୍ତୁ ଏକ ଅଲଗା କମିଟ ଭାବରେ ଯାହା ଫଳରେ ଅଗାମୀ ଚେଞ୍ଜ ରିଡେବଲ ହେବ। ଡିଫ୍ ମାତ୍ର ଫର୍ମାଟିଂ ହେଉଥିବା ଦେଖାନ୍ତୁ।',
          title: 'ଫର୍ମାଟର ମାତ୍ର ଚାଲିଲା'
        },
        'tour-codebase': {
          body: 'ଏହି କୋଡବେସ ର ଏକ ରିଡିଂ ଟୁର ଦିଅନ୍ତୁ: ଶୀର୍ଷ ଫାଇଲ ଗୁଡିକ ଯେଉଁଥିରେ ଅଧିକ ଭାଗ ବ୍ୟାଖ୍ୟା ହୋଇଛି, ଠିକ ଅନୁକ୍ରମ ଓ ପ୍ରତ୍ୟେକ ରେ ଏକ ବାକ୍ୟ।',
          title: 'କୋଡବେସ ଟୁର'
        },
        'teach-concept': {
          body: '[concept] ଶିଖାନ୍ତୁ ଯେଉଁଥିରେ ମୋ ଜଣା [related thing] ରୁ ଆରମ୍ଭ ହେଉ, ଏକ ଉଦାହରଣ ଓ ଏକ ଫାନ୍ଦ ଦିଅନ୍ତୁ।',
          title: 'ଧାରଣା ଶିଖାନ୍ତୁ'
        },
        'trace-dataflow': {
          body: '[value] ର ଟ୍ରେସ୍ ଦିଅନ୍ତୁ ଯେଉଁଠାରୁ ଏହା ଏଣ୍ଟର ହେଉଛି ଓ ଯେଉଁଠାରେ ଷ୍ଟୋର ଓ ରେଣ୍ଡର ହେଉଛି। ପ୍ରତ୍ୟେକ ହପ ଫାଇଲ ଓ ଫଙ୍କସନ ନାମ ଦିଅନ୍ତୁ।',
          title: 'ତଥ୍ୟ ଫ୍ଲୋ ଟ୍ରେସ୍'
        },
        'quiz-me': {
          body: '[topic] ଉପରେ ମୋତେ ପଞ୍ଚ ଟି ପ୍ରଶ୍ନ ଦିଅ ଯାହା ଦୁର୍ହ ହେଉଛି, ତାପରେ ମୁଁ ଭୁଲ ଯେଉଁ ଗୁଡିକ ତାହା ଖୋଲାସା କରନ୍ତୁ।',
          title: 'ପରୀକ୍ଷା ଦିଅ'
        },
        'reading-list': {
          body: '[topic] ଉପରେ ଏକ ଛୋଟ ରିଡିଂ ଲିଷ୍ଟ ଦିଅନ୍ତୁ: ପ୍ରଥମେ ପ୍ରାଥମିକ ଉତ୍ସ ଓ ପ୍ରତ୍ୟେକ ର ଉତ୍ତର ଓ ନ ଦେଉଥିବା ଦିଅନ୍ତୁ।',
          title: 'ରିଡିଂ ଲିଷ୍ଟ ତିଆରି'
        },
        'profile-hotpath': {
          body: '[path or function] ର ପ୍ରୋଫାଇଲ ନିଅ ଓ ଶୀର୍ଷ ତିନି ଖର୍ଚ୍ଚ ନମ୍ବର ଦିଅ। ମେଜରମେଣ୍ଟ ରିପିଟ ହେଉଅ ଯାଏ ଯାଏ ରଦ୍ଦ ନ କରନ୍ତୁ।',
          title: 'ହଟ୍ ପାଥ ପ୍ରୋଫାଇଲ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ର ଟୋକେନ ଖର୍ଚ୍ଚ ଅର୍ଦ୍ଧ ହେଉ ଯାହା ଉତ୍ତର ର ଭାଗ ହରାଇ ନ ଦେଉ। ପୂର୍ବ ଓ ପରେ ଦେଖାନ୍ତୁ।',
          title: 'ଟୋକେନ୍ ଖର୍ଚ୍ଚ କମାନ୍ତୁ'
        },
        'cache-plan': {
          body: '[call] ପାଇଁ କ୍ୟାଶ୍ ଡିଜାଇନ୍ କରନ୍ତୁ: କି (key), ଅବୈଧକରଣ (invalidation), ଷ୍ଟେଲନେସ୍ ରିସ୍କ ଏବଂ ଏକ ପରୀକ୍ଷା ଯାହା ପ୍ରମାଣ କରିବ ଯେ ଏକ ଷ୍ଟେଲ୍ ରିଡ୍ (stale read) ହୋଇପାରିବ ନାହିଁ।',
          title: 'ଏକ କ୍ୟାଶ୍ ଯୋଗ କରନ୍ତୁ'
        },
        'query-tuning': {
          body: '[query] କୁ ଅଧିକ ଦ୍ରୁତ କରନ୍ତୁ ଏବଂ ପୂର୍ବ ଏବଂ ପରର ପ୍ଲାନ ଦେଖାନ୍ତୁ। ଯଦି ପ୍ଲାନ ପରିବର୍ତ୍ତନ ହୁଏ ନାହିଁ, ତେବେ ତାହା ଜଣାନ୍ତୁ ଏବଂ ଅଟକି ଯାନ୍ତୁ।',
          title: 'କ୍ୱେରୀ ଟ୍ୟୁନ୍ କରନ୍ତୁ'
        },
        'bundle-size': {
          body: '[bundle] କାହିଁକି [size] ବଢିଲା ତାହା ବୁଝାନ୍ତୁ ଏବଂ ବ୍ୟବହାରରେ କୌଣସି ପରିବର୍ତ୍ତନ ନକରି ଏହାକୁ ହଟାନ୍ତୁ। ଆକାରର ପାର୍ଥକ୍ୟ ପ୍ରମାଣ କରନ୍ତୁ।',
          title: 'ବଣ୍ଡଲ୍ ଆକାର କମାନ୍ତୁ'
        },
        'set-tone': {
          body: 'ଏବେଠାରୁ [tone, e.g. blunt and short] ରେ ଉତ୍ତର ଦିଅନ୍ତୁ। କୋଡ୍ ଏବଂ କମିଟ୍‌ଗୁଡ଼ିକୁ ଇଂରାଜୀରେ ରଖନ୍ତୁ।',
          title: 'ଟୋନ୍ ସେଟ୍ କରନ୍ତୁ'
        },
        'set-format': {
          body: 'ପ୍ରଥମେ ଫଳାଫଳ ସହିତ ଉତ୍ତର ଦିଅନ୍ତୁ, ତାପରେ ଅଧିକତମ ତିନୋଟି ସମର୍ଥନକାରୀ ଧାଡ଼ି। କୌଣସି ପ୍ରାରମ୍ଭିକ କଥା ନାହିଁ, ଶେଷରେ କୌଣସି ସାରାଂଶ ନାହିଁ।',
          title: 'ଉତ୍ତର ଫର୍ମାଟ୍ ସେଟ୍ କରନ୍ତୁ'
        },
        'define-boundaries': {
          body: 'ଏହି ପ୍ରୋଜେକ୍ଟ ପାଇଁ ଏହି ନିୟମଗୁଡ଼ିକୁ ମନେ ରଖନ୍ତୁ: ସବୁବେଳେ [do this] କରନ୍ତୁ, କେବେବି [do that] କରନ୍ତୁ ନାହିଁ। ପୁଣି ନ ପଚାରି ଏଗୁଡ଼ିକୁ ପ୍ରୟୋଗ କରନ୍ତୁ।',
          title: 'କ’ଣ କରିବେ ଏବଂ କ’ଣ କରିବେ ନାହିଁ ତାହା ସ୍ଥିର କରନ୍ତୁ'
        },
        'remember-context': {
          body: 'ଏହାକୁ ସ୍ଥାୟୀ ସନ୍ଦର୍ଭ ଭାବରେ ସଂରକ୍ଷଣ କରନ୍ତୁ: [fact]। ଭବିଷ୍ୟତ ସେସନ୍‌ରେ ନ ପଚାରି ଏହାକୁ ବ୍ୟବହାର କରନ୍ତୁ।',
          title: 'ଏହି ପ୍ରସଙ୍ଗ ମନେ ରଖନ୍ତୁ'
        },
        'explain-my-style': {
          body: 'ମୋର ଶେଷ ମେସେଜ୍ ଗୁଡ଼ିକୁ ପଢନ୍ତୁ ଏବଂ ମୋର କାମ କରିବାର ଶୈଳୀକୁ ପାଞ୍ଚଟି ପଏଣ୍ଟରେ ବର୍ଣ୍ଣନା କରନ୍ତୁ, ତାପରେ ମୋ ସହିତ ମିଶିବା ପାଇଁ ଆପଣଙ୍କୁ କ’ଣ ପରିବର୍ତ୍ତନ କରିବାକୁ ହେବ ତାହା କୁହନ୍ତୁ।',
          title: 'ମୋର ଶୈଳୀ ପଢନ୍ତୁ'
        },
        'release-checklist': {
          body: '[version] ପାଇଁ ରିଲିଜ୍ ଚେକଲିଷ୍ଟ ଲେଖନ୍ତୁ: କ’ଣ ଯାଞ୍ଚ କରାଯାଇଛି, କ’ଣ ପଠାଯାଉଛି, କ’ଣ ଘୋଷଣା କରାଯାଉଛି ଏବଂ ରୋଲ୍‌ବ୍ୟାକ୍ ଟ୍ରିଗର୍।',
          title: 'ରିଲିଜ୍ ଚେକଲିଷ୍ଟ'
        },
        'migration-plan': {
          body: '[change] ପାଇଁ ମାଇଗ୍ରେସନ୍ ପ୍ଲାନ ଲେଖନ୍ତୁ: ପଦକ୍ଷେପର କ୍ରମ, କ’ଣ ଦୁଇଥର ସୁରକ୍ଷିତ ଭାବରେ ଚାଲିବ ଏବଂ ପ୍ରତ୍ୟେକ ପର୍ଯ୍ୟାୟକୁ କିପରି ଯାଞ୍ଚ କରିବେ।',
          title: 'ମାଇଗ୍ରେସନ୍ ପ୍ଲାନ'
        },
        'test-plan': {
          body: '[feature] ପାଇଁ ଟେଷ୍ଟ ପ୍ଲାନ ଲେଖନ୍ତୁ: ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ କେସଗୁଡ଼ିକ, ପ୍ରତ୍ୟେକ ପାଇଁ ଗୋଟିଏ ଟେଷ୍ଟ, ଏବଂ ଆପଣ ପ୍ରଥମେ କେଉଁଟି ଲେଖିବେ।',
          title: 'ଟେଷ୍ଟ ପ୍ଲାନ'
        },
        'risk-register': {
          body: '[plan] ର ବିପଦଗୁଡ଼ିକୁ ସମ୍ଭାବନା, ପ୍ରଭାବ ଏବଂ ପ୍ରତ୍ୟେକ ପାଇଁ ସବୁଠାରୁ ଶସ୍ତା ପ୍ରାରମ୍ଭିକ ସଙ୍କେତ ସହିତ ତାଲିକା କରନ୍ତୁ।',
          title: 'ରିସ୍କ ରେଜିଷ୍ଟର'
        },
        'rollback-plan': {
          body: 'ଏହି [change] ପାଇଁ ରୋଲ୍‌ବ୍ୟାକ୍ ଯୋଜନା ଲେଖନ୍ତୁ: ଠିକ୍ ଫେରିବା ପଦକ୍ଷେପ, ଯେଉଁ ତଥ୍ୟ ରକ୍ଷିତ ହେବା ଉଚିତ ଏବଂ ରୋଲ୍‌ବ୍ୟାକ୍ ହୋଇଥିବା ଦେଖାଇବା ପାଇଁ କିପରି ପ୍ରମାଣ ଦେବେ।',
          title: 'ରୋଲ୍‌ବ୍ୟାକ୍ ଯୋଜନା'
        },
        'debug-repro': {
          body: 'ଏହି [bug] ର ଅତ୍ୟନ୍ତ ଛୋଟ ପୁନରୁତ୍ପାଦ ତିଆରି କରି ଏହାକୁ ବିଫଳ ଦେଖାନ୍ତୁ। ପୁନରୁତ୍ପାଦ ଭରସାଯୋଗ୍ୟ ହେଉଅ ଯାଏଁ ଠିକ୍ ନ ହେଉ।',
          title: 'ଏକ ପୁନରୁତ୍ପାଦ ତିଆରି କରନ୍ତୁ'
        },
        'read-stacktrace': {
          body: 'ଏହି ଷ୍ଟ୍ୟାକ୍ ଟ୍ରେସ୍ ପଢ଼ନ୍ତୁ, ଆମର ପ୍ରଥମ ଫ୍ରେମ୍ ନାମ ଦିଅନ୍ତୁ ଏବଂ ଏହି ମହୁର୍ତ୍ତରେ କୋଡ୍ ର ଅବସ୍ଥା କଣ ଥିଲା ତାହା ଉଲ୍ଲେଖ କରନ୍ତୁ।',
          title: 'ଷ୍ଟ୍ୟାକ୍ ଟ୍ରେସ୍ ପଢ଼ନ୍ତୁ'
        },
        'flaky-test': {
          body: 'କାହିଁକି [test] ଅସ୍ଥିର ଅଛି ତାହା ଜାଣନ୍ତୁ: ଏହା ଟାଇମିଂ, ଶେୟର୍ ଷ୍ଟେଟ୍ ନା ଇନଭାରୋନ୍ମେଣ୍ଟ? ପ୍ରମାଣ ରିପୋର୍ଟ କରି ତାପରେ କାରଣ ଠିକ୍ କରନ୍ତୁ।',
          title: 'ଏକ ଅସ୍ଥିର ଟେଷ୍ଟ ନିୟନ୍ତ୍ରଣ କରନ୍ତୁ'
        },
        'env-diff': {
          body: '[thing] ଯେଉଁ ଇନଭାରୋନ୍ମେଣ୍ଟରେ ଚାଲିଛି ତାହା ଏବଂ ଯେଉଁଠାରେ ଫେଲ୍ ହେଉଛି ତାହା ତୁଳନା କରନ୍ତୁ: ଭର୍ଷନ୍, ପଥ, ଇନଭାରୋନ୍ମେଣ୍ଟ ଭେରିଏବଲ୍, ଅନୁମତି।',
          title: 'ଇନଭାରୋନ୍ମେଣ୍ଟ ତୁଳନା କରନ୍ତୁ'
        },
        'recover-state': {
          body: 'ଏହି ଅବସ୍ଥା ଭଙ୍ଗି ଯାଇଛି: [symptom]। ଯାହା ଏଯାଁ ଠିକ୍ ଅଛି ତାହା ଚିହ୍ନଟ କରି ତାହାକୁ ବ୍ୟାକଅପ୍ ନିଅନ୍ତୁ, ତାପରେ ଗୋଟିଏ ଯାଞ୍ଚ ଯୋଗ୍ୟ ପଦକ୍ଷେପ ଦ୍ୱାରା ମରାମତି କରନ୍ତୁ।',
          title: 'ଭଙ୍ଗି ଯାଇଥିବା ଅବସ୍ଥା ପୁନରୁଦ୍ଧାର କରନ୍ତୁ'
        }
      }
    }
  },
  modelPicker: {
    loadFailed: 'ମଡେଲଗୁଡ଼ିକ ଲୋଡ କରାଯାଇପାରିଲା ନାହିଁ',
    noAuthenticatedProviders: 'କୌଣସି ପ୍ରମାଣୀକୃତ ପ୍ରଦାତା ନାହିଁ।',
    pro: 'ପ୍ରୋ',
    proNeedsSubscription: 'ପ୍ରୋ ମଡେଲଗୁଡ଼ିକ ପାଇଁ ଦେୟ OpenAmer ସବସ୍କ୍ରିପ୍ସନ ଆବଶ୍ୟକ।',
    free: 'ମାଗଣା',
    freeTier: 'ମାଗଣା ସ୍ତର',
    priceTitle: 'ପ୍ରତି ନିୟୁତ ଟୋକେନ ପାଇଁ ଇନପୁଟ / ଆଉଟପୁଟ ମୂଲ୍ୟ',
    wasPrice: 'ଥିଲା',
    title: 'ମଡେଲ୍ ବଦଳାନ୍ତୁ',
    current: 'ବର୍ତ୍ତମାନ:',
    unknown: '(ଅଜ୍ଞାତ)',
    search: 'ପ୍ରଦାନକାରୀ ଏବଂ ମଡେଲ୍ ଫିଲ୍ଟର କରନ୍ତୁ...',
    noModels: 'କୋଣସି ମଡେଲ୍ ମିଳିଲା ନାହିଁ।',
    addProvider: 'ପ୍ରଦାନକାରୀ ଯୋଡ଼ନ୍ତୁ'
  },
  modelVisibility: {
    title: 'ମଡେଲଗୁଡ଼ିକ',
    search: 'ମଡେଲ ଖୋଜନ୍ତୁ',
    noAuthenticatedProviders: 'କୌଣସି ପ୍ରମାଣୀକୃତ ପ୍ରଦାତା ନାହିଁ।',
    addProvider: 'ପ୍ରଦାତା ଯୋଡ଼ନ୍ତୁ…'
  },
  shell: {
    windowControls: 'ୱିଣ୍ଡୋ ନିୟନ୍ତ୍ରଣ',
    paneControls: 'ପେନ ନିୟନ୍ତ୍ରଣ',
    appControls: 'ଆପ ନିୟନ୍ତ୍ରଣ',
    modelMenu: {
      search: 'ମଡେଲ ଖୋଜନ୍ତୁ',
      noModels: 'କୌଣସି ମଡେଲ ମିଳିଲା ନାହିଁ',
      editModels: 'ମଡେଲଗୁଡ଼ିକୁ ସମ୍ପାଦନ କରନ୍ତୁ…',
      refreshModels: 'ମଡେଲଗୁଡ଼ିକୁ ରିଫ୍ରେସ କରନ୍ତୁ',
      fast: 'ଦ୍ରୁତ'
    },
    modelOptions: {
      noOptions: 'ଏହି ମଡେଲ ପାଇଁ କୌଣସି ବିକଳ୍ପ ନାହିଁ',
      options: 'ବିକଳ୍ପ',
      thinking: 'ଚିନ୍ତନ',
      fast: 'ଦ୍ରୁତ',
      effort: 'ପ୍ରୟାସ',
      minimal: 'ସର୍ବନିମ୍ନ',
      low: 'ନିମ୍ନ',
      medium: 'ମଧ୍ୟମ',
      high: 'ଉଚ୍ଚ',
      xhigh: 'ଅତି ଉଚ୍ଚ',
      max: 'ସର୍ବାଧିକ',
      ultra: 'ଅଲ୍ଟ୍ରା',
      updateFailed: 'ମଡେଲ ବିକଳ୍ପ ଅପଡେଟ ବିଫଳ ହେଲା',
      fastFailed: 'ଦ୍ରୁତ ମୋଡ ଅପଡେଟ ବିଫଳ ହେଲା'
    },
    gatewayMenu: {
      gateway: 'ଗେଟୱେ',
      connected: 'ସଂଯୁକ୍ତ',
      connecting: 'ସଂଯୋଗ ହେଉଛି',
      offline: 'ଅଫଲାଇନ',
      inferenceReady: 'ଇନଫରେନ୍ସ ପ୍ରସ୍ତୁତ',
      inferenceNotReady: 'ଇନଫରେନ୍ସ ପ୍ରସ୍ତୁତ ନାହିଁ',
      checkingInference: 'ଇନଫରେନ୍ସ ଯାଞ୍ଚ କରାଯାଉଛି',
      disconnected: 'ବିଚ୍ଛିନ୍ନ',
      openSystem: 'ସିଷ୍ଟମ ପ୍ୟାନେଲ୍ ଖୋଲନ୍ତୁ',
      connection: label => `ସଂଯୋଗ: ${label}`,
      recentActivity: 'ସମ୍ପ୍ରତି କାର୍ଯ୍ୟକଳାପ',
      viewAllLogs: 'ସବୁ ଲଗ୍ ଦେଖନ୍ତୁ →',
      messagingPlatforms: 'ମେସଜିଙ୍ଗ ପ୍ଲାଟଫର୍ମ'
    },
    approvalMode: {
      title: 'ଅନୁମୋଦନ ମୋଡ',
      ariaLabel: mode => `ଅନୁମୋଦନ ମୋଡ: ${mode}`,
      manual: 'ମାନୁଆଲ',
      manualDescription: 'ଅନୁମୋଦନ ଆବଶ୍ୟକ କରମଗୁଡ଼ିକ ପୂର୍ବରେ ପଚାରନ୍ତୁ',
      smart: 'ସ୍ମାର୍ଟ',
      smartDescription: 'କରମଗୁଡ଼ିକୁ ସ୍ୱତଃସୃତ ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ ଏବଂ ଆବଶ୍ୟକ ହେଲେ ପଚାରନ୍ତୁ',
      off: 'ବନ୍ଦ',
      offDescription: 'ଅନୁମୋଦନ ପ୍ରମ୍ପଟ ବିନ୍ଧୀ ଚଲାନ୍ତୁ'
    },
    statusbar: {
      unknown: 'ଅଜଣା',
      restart: 'ପୁନଃଆରମ୍ଭ',
      update: 'ଅପଡେଟ୍',
      updateInProgress: 'ଅପଡେଟ୍ ଚାଲିଛି',
      commitsBehind: (count, branch) => `${count} କମିଟ୍ ${count === 1 ? '' : 's'} ପଛିଁ ${branch}`,
      desktopVersion: version => `OpenAmer ଡେସ୍କଟପ୍ v${version}`,
      backendVersion: version => `ବ୍ୟାକଏଣ୍ଡ v${version}`,
      clientLabel: version => `କ୍ଲାଏଣ୍ଟ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ରିମୋଟ୍: ${host}`,
      connectionCloud: host => `କ୍ଲାଉଡ୍: ${host}`,
      connectionCloudTooltip: host => `${host} ଠାରେ OpenAmer କ୍ଲାଉଡ୍ ସହିତ ଜୁଡ଼ିଛି · ପରିଚାଳନା କରିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ`,
      connectionSshTooltip: host => `${host} ସହିତ SSH ମାଧ୍ୟମରେ ଜୁଡ଼ିଛି · ପରିଚାଳନା କରିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ`,
      connectionRemoteTooltip: host => `ରିମୋଟ୍ ବ୍ୟାକଏଣ୍ଡ ${host} ସହିତ ଜୁଡ଼ିଛି · ପରିଚାଳନା କରିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ`,
      backendLabel: version => `ବ୍ୟାକଏଣ୍ଡ v${version}`,
      commit: sha => `କମିଟ୍ ${sha}`,
      branch: branch => `ବ୍ରାଞ୍ଚ ${branch}`,
      closeCommandCenter: 'କମାଣ୍ଡ ସେଣ୍ଟର ବନ୍ଦ କରନ୍ତୁ',
      openCommandCenter: 'କମାଣ୍ଡ ସେଣ୍ଟର ଖୋଲନ୍ତୁ',
      showTerminal: 'ଟର୍ମିନାଲ୍ ଦେଖାନ୍ତୁ',
      hideTerminal: 'ଟର୍ମିନାଲ୍ ଲୁଚାନ୍ତୁ',
      gateway: 'ଗେଟୱେ',
      gatewayReady: 'ପ୍ରସ୍ତୁତ',
      gatewayNeedsSetup: 'ସେଟଅପ୍ ଆବଶ୍ୟକ',
      gatewayChecking: 'ଯାଞ୍ଚ କରାଯାଉଛି',
      gatewayConnecting: 'ଜୁଡ଼ୁଛି',
      gatewayOffline: 'ଅଫଲାଇନ୍',
      gatewayRestarting: 'ପୁନଃଆରମ୍ଭ ହେଉଛି…',
      gatewayTitle: 'OpenAmer ଇନଫରେନ୍ସ ଗେଟୱେ ସ୍ଥିତି',
      agents: 'ଏଜେଣ୍ଟ',
      closeAgents: 'ଏଜେଣ୍ଟମାନଙ୍କୁ ବନ୍ଦ କରନ୍ତୁ',
      openAgents: 'ଏଜେଣ୍ଟମାନଙ୍କୁ ଖୋଲନ୍ତୁ',
      subagents: count => `${count} ଉପଏଜେଣ୍ଟ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ବିଫଳ`,
      running: count => `${count} ଚାଲୁଛି`,
      cron: 'କ୍ରନ୍',
      openCron: 'କ୍ରନ ଜବ୍ସ ଖୋଲନ୍ତୁ',
      webhooks: 'ୱେବହୁକ୍ସ',
      openWebhooks: 'ୱେବହୁକ୍ସ ଖୋଲନ୍ତୁ',
      starmap: 'ମେମୋରୀ ଗ୍ରାଫ୍',
      openStarmap: 'ମେମୋରୀ ଗ୍ରାଫ୍ ଖୋଲନ୍ତୁ',
      turnRunning: 'ଚାଲିଛି',
      currentTurnElapsed: 'ବର୍ତ୍ତମାନର ଟର୍ନ ସମୟ',
      contextUsage: 'ସନ୍ଦର୍ଭ ବ୍ୟବହାର',
      contextUsagePanel: {
        categories: {
          conversation: 'ବାର୍ତ୍ତାଳାପ',
          mcp: 'MCP',
          memory: 'ମେମୋରୀ',
          rules: 'ନିୟମାବଳୀ',
          skills: 'ଦକ୍ଷତା',
          subagent_definitions: 'ସବ-ଏଜେଣ୍ଟ ସଂଜ୍ଞା',
          system_prompt: 'ସିଷ୍ଟମ ପ୍ରମ୍ପ୍ଟ',
          tool_definitions: 'ଟୁଲ୍ ସଂଜ୍ଞା'
        },
        empty: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ସନ୍ଦର୍ଭ ତଥ୍ୟ ନାହିଁ',
        loading: 'ବିବରଣୀ ଲୋଡ୍ ହେଉଛି…',
        percentFull: percent => `${percent}% ପୂର୍ଣ୍ଣ`,
        title: 'ସନ୍ଦର୍ଭ ବ୍ୟବହାର',
        tokenSummary: (used, max) => `${used} / ${max} ଟୋକେନ୍`
      },
      openContextUsage: 'ସନ୍ଦର୍ଭ ବ୍ୟବହାର ବିବରଣୀ ଖୋଲନ୍ତୁ',
      session: 'ସେସନ୍',
      runtimeSessionElapsed: 'ରନଟାଇମ୍ ସେସନ୍ ସମୟ',
      yoloOn:
        'YOLO ଅନ୍ ଅଛି — ବିପଜ୍ଜନକ କମାଣ୍ଡଗୁଡ଼ିକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଅନୁମୋଦନ କରାଯାଉଛି। ବନ୍ଦ କରିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ। Shift+କ୍ଲିକ୍ ଏହାକୁ ସାମଗ୍ରିକ ଭାବେ ପରିବର୍ତ୍ତନ କରେ।',
      yoloOff:
        'YOLO ଅଫ୍ ଅଛି — ବିପଜ୍ଜନକ କମାଣ୍ଡଗୁଡ଼ିକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଅନୁମୋଦନ କରିବା ପାଇଁ କ୍ଲିକ୍ କରନ୍ତୁ। Shift+କ୍ଲିକ୍ ଏହାକୁ ସାମଗ୍ରିକ ଭାବେ ପରିବର୍ତ୍ତନ କରେ।',
      modelNone: 'କିଛି ନାହିଁ',
      noModel: 'କୌଣସି ମଡେଲ୍ ନାହିଁ',
      switchModel: 'ମଡେଲ୍ ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
      openModelPicker: 'ମଡେଲ୍ ପିକର୍ ଖୋଲନ୍ତୁ',
      modelPinned: 'ଆପଣଙ୍କ ଦ୍ୱାରା ପିନ୍ କରାଯାଇଛି; ନୂତନ ଚାଟ୍ ସେଟିଙ୍ଗ୍ସ ଡିଫଲ୍ଟ ପରିବର୍ତ୍ତେ ଏହାକୁ ବ୍ୟବହାର କରିବ',
      modelTitle: (provider, model) => `ମଡେଲ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  preview: {
    overwrite: 'ଅଧିଲେଖ କରନ୍ତୁ',
    discardReload: 'ଛାଡ଼ି ପୁନଃଲୋଡ କରନ୍ତୁ',
    console: {
      deselect: 'ଏଣ୍ଟ୍ରି ଅଚୟନ କରନ୍ତୁ',
      select: 'ଏଣ୍ଟ୍ରି ଚୟନ କରନ୍ତୁ',
      copyFailed: 'କନସୋଲ ଆଉଟପୁଟ କପି କରାଯାଇପାରିଲା ନାହିଁ',
      copyEntry: 'ଏହି ଏଣ୍ଟ୍ରି କପି କରନ୍ତୁ',
      sendEntry: 'ଏହି ଏଣ୍ଟ୍ରିକୁ ଚାଟକୁ ପଠାନ୍ତୁ',
      resize: 'ପ୍ରିଭ୍ୟୁ କନସୋଲ ଆକାର ବଦଳାନ୍ତୁ',
      title: 'ପ୍ରିଭ୍ୟୁ କନସୋଲ',
      sendToChat: 'ଚାଟକୁ ପଠାନ୍ତୁ',
      copySelected: 'ଚୟନିତ କ୍ଲିପବୋର୍ଡକୁ କପି କରନ୍ତୁ',
      copyAll: 'ସମସ୍ତ କ୍ଲିପବୋର୍ଡକୁ କପି କରନ୍ତୁ',
      copy: 'କପି',
      clear: 'ସଫା କରନ୍ତୁ',
      empty: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି କନସୋଲ ସନ୍ଦେଶ ନାହିଁ।',
      promptHeader: 'ପ୍ରିଭ୍ୟୁ କନସୋଲ:',
      sentTitle: 'ଚାଟକୁ ପଠାଯାଇଛି',
      messages: count => `${count} କନସୋଲ୍ ସନ୍ଦେଶ`,
      selected: count => `${count} ଚୟନିତ`,
      sentMessage: count => `${count} ଲଗ୍ ଏଣ୍ଟ୍ରି${count === 1 ? 'y' : 'ies'} କମ୍ପୋଜରରେ ଯୋଡା ହୋଇଛି`
    },
    web: {
      appFailedToBoot: 'ପ୍ରିଭ୍ୟୁ ଆପ ବୁଟ ହୋଇପାରିଲା ନାହିଁ',
      serverNotFound: 'ସର୍ଭର ମିଳିଲା ନାହିଁ',
      failedToLoad: 'ପ୍ରିଭ୍ୟୁ ଲୋଡ ହୋଇପାରିଲା ନାହିଁ',
      tryAgain: 'ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ',
      restarting: 'OpenAmer ପୁନଃଆରମ୍ଭ ହେଉଛି...',
      askRestart: 'ସର୍ଭର ପୁନଃଆରମ୍ଭ କରିବାକୁ OpenAmer କୁ କୁହନ୍ତୁ',
      restartingTitle: 'ପ୍ରିଭ୍ୟୁ ସର୍ଭର ପୁନଃଆରମ୍ଭ ହେଉଛି',
      restartingMessage: 'OpenAmer ପୃଷ୍ଠଭୂମିରେ କାମ କରୁଛି। ଅଗ୍ରଗତି ପାଇଁ ପ୍ରିଭ୍ୟୁ କନସୋଲ ଦେଖନ୍ତୁ।',
      restartFailed: 'ସର୍ଭର ପୁନଃଆରମ୍ଭ ବିଫଳ ହେଲା',
      hideConsole: 'ପ୍ରିଭ୍ୟୁ କନସୋଲ ଲୁଚାନ୍ତୁ',
      showConsole: 'ପ୍ରିଭ୍ୟୁ କନସୋଲ ଦେଖାନ୍ତୁ',
      hideDevTools: 'ପ୍ରିଭ୍ୟୁ DevTools ଲୁଚାନ୍ତୁ',
      openDevTools: 'ପ୍ରିଭ୍ୟୁ DevTools ଖୋଲନ୍ତୁ',
      unknownError: 'ଅଜ୍ଞାତ ତ୍ରୁଟି',
      restartedTitle: 'ପ୍ରିଭ୍ୟୁ ସର୍ଭର ପୁନଃଆରମ୍ଭ ହୋଇଛି',
      reloadingNow: 'ବର୍ତ୍ତମାନ ପ୍ରିଭ୍ୟୁ ପୁନଃଲୋଡ ହେଉଛି।',
      restartFailedTitle: 'ପ୍ରିଭ୍ୟୁ ପୁନଃଆରମ୍ଭ ବିଫଳ ହେଲା',
      restartFailedMessage: 'OpenAmer ସର୍ଭର ପୁନଃଆରମ୍ଭ କରିପାରିଲା ନାହିଁ।',
      stillWorking:
        'OpenAmer ଏବେ ମଧ୍ୟ କାମ କରୁଛି, କିନ୍ତୁ ପୁନଃଆରମ୍ଭ ଫଳାଫଳ ଏପର୍ଯ୍ୟନ୍ତ ଆସିନାହିଁ। ସର୍ଭର କମାଣ୍ଡ ଅଗ୍ରଭାଗରେ ଚାଲୁଥାଇପାରେ।',
      workspaceReloading: 'ୱାର୍କସ୍ପେସ ବଦଳିଛି, ପ୍ରିଭ୍ୟୁ ପୁନଃଲୋଡ ହେଉଛି',
      moduleMimeDescription:
        'ମଡ୍ୟୁଲ ସ୍କ୍ରିପ୍ଟଗୁଡ଼ିକ ଭୁଲ MIME ପ୍ରକାର ସହିତ ସର୍ଭ କରାଯାଉଛି। ସାଧାରଣତଃ ଏହାର ଅର୍ଥ ଏକ ସ୍ଥିର ଫାଇଲ ସର୍ଭର ପ୍ରୋଜେକ୍ଟ ଡେଭ ସର୍ଭର ପରିବର୍ତ୍ତେ ଏକ Vite/React ଆପ ସର୍ଭ କରୁଛି।',
      unreachableDescription: 'ପ୍ରିଭ୍ୟୁ ପୃଷ୍ଠାରେ ପହଞ୍ଚିବାକୁ ସମ୍ଭବ ହେଲା ନାହିଁ।',
      fallbackTitle: 'ପ୍ରିଭ୍ୟୁ',
      lookingRestart: taskId => `OpenAmer ପୁନଃଚାଲୁ ପାଇଁ ପ୍ରିଭ୍ୟୁ ସର୍ଭର ଖୋଜୁଛି (${taskId})`,
      startRestartFailed: message => `ସର୍ଭର ପୁନଃଚାଲୁ ଆରମ୍ଭ କରିପାରିଲା ନାହିଁ: ${message}`,
      finishedRestarting: message =>
        `OpenAmer ପ୍ରିଭ୍ୟୁ ସର୍ଭର ପୁନଃଚାଲୁ କରିବା ସମାପ୍ତ କରିଛି${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ସର୍ଭର ପୁନଃଚାଲୁ ବିଫଳ ହେଲା: ${message}`,
      fileChanged: url => `ଫାଇଲ ପରିବର୍ତ୍ତିତ, ପ୍ରିଭ୍ୟୁ ପୁନଃଲୋଡ୍ ହେଉଛି: ${url}`,
      filesChanged: (count, url) => `${count} ଫାଇଲ ପରିବର୍ତ୍ତନ, ପ୍ରିଭ୍ୟୁ ପୁନଃଲୋଡ୍ ହେଉଛି: ${url}`,
      watchFailed: message => `ପ୍ରିଭ୍ୟୁ ଫାଇଲ ଉପରେ ନଜର ରଖିବା ସମ୍ଭବ ହେଲା ନାହିଁ: ${message}`,
      loadFailedConsole: (code, message) => `ଲୋଡ୍ ବିଫଳ ହେଲା${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `ଖୋଲନ୍ତୁ ${url}`
    },
    tab: 'ପ୍ରିଭ୍ୟୁ',
    closeOthers: 'ଅନ୍ୟ ସବୁ ବନ୍ଦ କରନ୍ତୁ',
    closeToRight: 'ଡାହିନକୁ ବନ୍ଦ କରନ୍ତୁ',
    closeAll: 'ସବୁ ବନ୍ଦ କରନ୍ତୁ',
    closePane: 'ପ୍ରିଭ୍ୟୁ ପ୍ୟାନ ବନ୍ଦ କରନ୍ତୁ',
    loading: 'ପ୍ରିଭ୍ୟୁ ଲୋଡ ହେଉଛି',
    unavailable: 'ପ୍ରିଭ୍ୟୁ ଉପଲବ୍ଧ ନାହିଁ',
    opening: 'ଖୋଲାଯାଉଛି...',
    hide: 'ଲୁଚାନ୍ତୁ',
    openPreview: 'ପ୍ରିଭ୍ୟୁ ଖୋଲନ୍ତୁ',
    openInBrowser: 'ବ୍ରାଉଜରରେ ଖୋଲନ୍ତୁ',
    linkHint: '⌘/Ctrl-କ୍ଲିକ୍ କରି ପ୍ରିଭ୍ୟୁ ପ୍ୟାନ ଦେଖାନ୍ତୁ',
    sourceLineTitle: 'ବାଛିବାକୁ କ୍ଲିକ୍ କରନ୍ତୁ · shift-କ୍ଲିକ୍ କରି ବିସ୍ତାର କରନ୍ତୁ · କମ୍ପୋଜରକୁ ଟାଇଁ ଟାକନ୍ତୁ',
    source: 'ଉତ୍ସର',
    renderedPreview: 'ପ୍ରିଭ୍ୟୁ',
    diff: 'ଡିଫ୍',
    unknownSize: 'ଅଜଣା ଆକାର',
    binaryTitle: 'ଏହିଟି ବାଇନାରୀ ଫାଇଲ୍ ପରି ଦେଖାଯାଉଛି',
    largeTitle: 'ଏହି ଫାଇଲ୍ ବଡ଼',
    previewAnyway: 'ତାଦାନାମୂଳକ ପ୍ରିଭ୍ୟୁ ଦେଖାନ୍ତୁ',
    truncated: 'ପ୍ରଥମ 512 KB ଦେଖାଯାଉଛି।',
    noInlineTitle: 'ଇନଲାଇନ୍ ପ୍ରିଭ୍ୟୁ ନାହିଁ',
    edit: 'ସମ୍ପାଦନା',
    editing: 'ସମ୍ପାଦନା ଚଲିଛି',
    closeTab: label => `${label} ବନ୍ଦ କରନ୍ତୁ`,
    binaryBody: label => `${label} ପ୍ରିଭ୍ୟୁ କରୁଥିବା ସମୟରେ ଅପାଠାଯୋଗ୍ୟ ଲେଖା ଦେଖାଯାଇପାରି।`,
    largeBody: (label, size) => `${label} ଆକାର ${size}। OpenAmer ପ୍ରଥମ 512 KB ମାତ୍ର ଦେଖାଇବ।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ସନ୍ଦର୍ଭ ଭାବେ ସଂଯୋଗ କରାଯାଇପାରି।`,
    unsavedChanges: 'ସେଭ ନହୋଇଥିବା ପରିବର୍ତ୍ତନ',
    saveFailed: message => `ସେଭ କରିପାରି ନାହିଁ: ${message}`,
    diskChangedTitle: 'ଡିସ୍କରେ ଫାଇଲ ପରିବର୍ତ୍ତନ ହେଇଛି',
    diskChangedBody:
      'ଏହି ଫାଇଲ ଖୋଲିବା ପରଠାରୁ ଏହା ପରିବର୍ତ୍ତିତ ହୋଇଛି। ଆପଣଙ୍କ ସଂସ୍କରଣରେ ଓଭରରାଇଟ୍ କରିବେ କି ଆପଣଙ୍କ ସମ୍ପାଦନା ବାତିଲ କରି ପୁନଃଲୋଡ୍ କରିବେ?'
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'ଏହି ଉତ୍ତରକୁ ଅନୁସରଣ ବାର୍ତ୍ତା ଭାବେ ଡ୍ରାଫ୍ଟ କରନ୍ତୁ',
      lateAnswerHint: 'ଏହି ପ୍ରମ୍ପ୍ଟ ଆଉ ଅପେକ୍ଷା କରୁନାହିଁ। ଅନୁସରଣ ବାର୍ତ୍ତା ଭାବେ ଡ୍ରାଫ୍ଟ କରିବାକୁ ଏକ ବିକଳ୍ପ ବାଛନ୍ତୁ।',
      notReady: 'ସ୍ପଷ୍ଟୀକରଣ ଅନୁରୋଧ ଏବେ ପ୍ରସ୍ତୁତ ନାହିଁ',
      gatewayDisconnected: 'OpenAmer ଗେଟୱେ ସଂଯୁକ୍ତ ନାହିଁ',
      sendFailed: 'ସ୍ପଷ୍ଟୀକରଣ ପ୍ରତିକ୍ରିୟା ପଠାଇ ପାରିଲା ନାହିଁ',
      loadingQuestion: 'ପ୍ରଶ୍ନ ଲୋଡ୍ ହେଉଛି…',
      other: 'ଅନ୍ୟାନ୍ୟ (ଆପଣଙ୍କ ଉତ୍ତର ଟାଇପ୍ କରନ୍ତୁ)',
      placeholder: 'ଆପଣଙ୍କ ଉତ୍ତର ଟାଇପ୍ କରନ୍ତୁ…',
      skip: 'ଛାଡନ୍ତୁ',
      skipped: 'ଛାଡିଦିଆଗଲା',
      continueLabel: 'ଜାରି ରଖନ୍ତୁ',
      lateAnswer: (question, choice) => `Re: "${question}" — ମୋର ଉତ୍ତର: ${choice}`
    },
    tool: {
      code: 'କୋଡ୍',
      copyCode: 'କୋଡ୍ କପି କରନ୍ତୁ',
      renderingImage: 'ଚିତ୍ର ରେଣ୍ଡର ହେଉଛି',
      copyOutput: 'ଆଉଟପୁଟ୍ କପି କରନ୍ତୁ',
      copyCommand: 'କମାଣ୍ଡ କପି କରନ୍ତୁ',
      copyContent: 'ବିଷୟବସ୍ତୁ କପି କରନ୍ତୁ',
      copyUrl: 'URL କପି କରନ୍ତୁ',
      copyResults: 'ଫଳାଫଳ କପି କରନ୍ତୁ',
      copyQuery: 'କ୍ୱେରୀ କପି କରନ୍ତୁ',
      copyFile: 'ଫାଇଲ୍ କପି କରନ୍ତୁ',
      copyPath: 'ପାଥ୍ କପି କରନ୍ତୁ',
      outputAlt: 'ଟୁଲ୍ ଆଉଟପୁଟ୍',
      rawResponse: 'କଞ୍ଚା ପ୍ରତିକ୍ରିୟା',
      copyActivity: 'କାର୍ଯ୍ୟକଳାପ କପି କରନ୍ତୁ',
      recoveredOne: '୧ଟି ବିଫଳ ପଦକ୍ଷେପ ପରେ ପୁନରୁଦ୍ଧାର ହେଲା',
      failedOne: '୧ଟି ପଦକ୍ଷେପ ବିଫଳ ହେଲା',
      statusRunning: 'ଚାଲୁଛି',
      statusError: 'ତ୍ରୁଟି',
      statusRecovered: 'ପୁନରୁଦ୍ଧାର ହେଲା',
      statusDone: 'ସମ୍ପନ୍ନ',
      actions: {
        read: 'ପଢ଼ାଗଲା',
        reading: 'ପଢ଼ୁଛି',
        opened: 'ଖୋଲାଗଲା',
        opening: 'ଖୋଲୁଛି',
        failedToOpen: 'ଖୋଲିବାରେ ବିଫଳ',
        searched: 'ଖୋଜାଗଲା',
        searching: 'ଖୋଜୁଛି',
        ran: 'ଚଲାଗଲା',
        running: 'ଚାଲୁଛି',
        ranCode: 'କୋଡ୍ ଚଲାଗଲା',
        runningCode: 'ସ୍କ୍ରିପ୍ଟିଂ'
      },
      prefixes: {
        browser: 'ବ୍ରାଉଜର୍',
        web: 'ୱେବ୍'
      },
      titles: {
        browser_click: {
          done: 'ପୃଷ୍ଠା ଉପାଦାନ କ୍ଲିକ୍ କରାଗଲା',
          pending: 'ପୃଷ୍ଠା ଉପାଦାନ କ୍ଲିକ୍ କରୁଛି',
          pendingAction: 'କ୍ଲିକ୍ କରୁଛି'
        },
        browser_fill: {
          done: 'ଫର୍ମ ଫିଲ୍ଡ ପୂରଣ କରାଗଲା',
          pending: 'ଫର୍ମ ଫିଲ୍ଡ ପୂରଣ କରୁଛି',
          pendingAction: 'ପୂରଣ କରୁଛି'
        },
        browser_navigate: {
          done: 'ପୃଷ୍ଠା ଖୋଲିଲା',
          pending: 'ପୃଷ୍ଠା ଖୋଲୁଛି',
          pendingAction: 'ଖୋଲୁଛି'
        },
        browser_snapshot: {
          done: 'ପୃଷ୍ଠାର ସ୍ନାପସଟ୍ ନିଆଯାଇଛି',
          pending: 'ପୃଷ୍ଠାର ସ୍ନାପସଟ୍ ନିଉଛି',
          pendingAction: 'ନିଉଛି'
        },
        browser_take_screenshot: {
          done: 'ସ୍କ୍ରିନସଟ୍ ନିଆଯାଇଛି',
          pending: 'ସ୍କ୍ରିନସଟ୍ ନିଉଛି',
          pendingAction: 'ନିଉଛି'
        },
        browser_type: {
          done: 'ପୃଷ୍ଠାରେ ଟାଇପ୍ କରାଗଲା',
          pending: 'ପୃଷ୍ଠାରେ ଟାଇପ୍ କରୁଛି',
          pendingAction: 'ଟାଇପ୍ କରୁଛି'
        },
        clarify: {
          done: 'ଏକ ପ୍ରଶ୍ନ ପଚାରିଲା',
          pending: 'ଏକ ପ୍ରଶ୍ନ ପଚାରୁଛି',
          pendingAction: 'ପଚାରୁଛି'
        },
        cronjob: {
          done: 'କ୍ରନ ଜବ୍',
          pending: 'କ୍ରନ ଜବ୍ ସିଡ୍ୟୁଲିଂ କରୁଛି',
          pendingAction: 'ସିଡ୍ୟୁଲିଂ'
        },
        edit_file: {
          done: 'ଫାଇଲ୍ ସଂଶୋଧିତ ହେଲା',
          pending: 'ଫାଇଲ୍ ସଂଶୋଧନ କରୁଛି',
          pendingAction: 'ସଂଶୋଧନ କରୁଛି'
        },
        execute_code: {
          done: 'କୋଡ୍ ଚଲାଗଲା',
          pending: 'ସ୍କ୍ରିପ୍ଟିଂ',
          pendingAction: 'ସ୍କ୍ରିପ୍ଟିଂ'
        },
        image_generate: {
          done: 'ଚିତ୍ର ପ୍ରସ୍ତୁତ ହେଲା',
          pending: 'ଚିତ୍ର ପ୍ରସ୍ତୁତ ହେଉଛି',
          pendingAction: 'ପ୍ରସ୍ତୁତ ହେଉଛି'
        },
        list_files: {
          done: 'ଫାଇଲଗୁଡ଼ିକ ତାଲିକାଭୁକ୍ତ ହେଲା',
          pending: 'ଫାଇଲଗୁଡ଼ିକ ତାଲିକାଭୁକ୍ତ କରାଯାଉଛି',
          pendingAction: 'ତାଲିକାଭୁକ୍ତ କରାଯାଉଛି'
        },
        patch: {
          done: 'ଫାଇଲ୍ ପ୍ୟାଚ୍ ହେଲା',
          pending: 'ଫାଇଲ୍ ପ୍ୟାଚ୍ କରାଯାଉଛି',
          pendingAction: 'ପ୍ୟାଚ୍ କରାଯାଉଛି'
        },
        read_file: {
          done: 'ଫାଇଲ୍ ପଢ଼ାଗଲା',
          pending: 'ଫାଇଲ୍ ପଢ଼ାଯାଉଛି',
          pendingAction: 'ପଢ଼ାଯାଉଛି'
        },
        search_files: {
          done: 'ଫାଇଲଗୁଡ଼ିକ ଖୋଜା ହୋଇଛି',
          pending: 'ଫାଇଲଗୁଡ଼ିକ ଖୋଜୁଛି',
          pendingAction: 'ଖୋଜୁଛି'
        },
        session_search_recall: {
          done: 'ସେସନ୍ ଇତିହାସ ଖୋଜା ହୋଇଛି',
          pending: 'ସେସନ୍ ଇତିହାସ ଖୋଜୁଛି',
          pendingAction: 'ଖୋଜୁଛି'
        },
        terminal: {
          done: 'କମାଣ୍ଡ ଚଳିଛି',
          pending: 'କମାଣ୍ଡ ଚାଲୁଛି',
          pendingAction: 'ଚାଲୁଛି'
        },
        todo: {
          done: 'ଟୁଡୁଗୁଡ଼ିକ ଅପଡେଟ୍ ହୋଇଛି',
          pending: 'ଟୁଡୁଗୁଡ଼ିକ ଅପଡେଟ୍ ହେଉଛି',
          pendingAction: 'ଅପଡେଟ୍ ହେଉଛି'
        },
        vision_analyze: {
          done: 'ଚିତ୍ର ବିଶ୍ଳେଷଣ ହୋଇଛି',
          pending: 'ଚିତ୍ର ବିଶ୍ଳେଷଣ ଚାଲିଛି',
          pendingAction: 'ବିଶ୍ଳେଷଣ ଚାଲିଛି'
        },
        web_extract: {
          done: 'ୱେବପେଜ ପଢ଼ାଗଲା',
          pending: 'ୱେବପେଜ ପଢ଼ାଯାଉଛି',
          pendingAction: 'ପଢ଼ାଯାଉଛି'
        },
        web_search: {
          done: 'ୱେବ ସନ୍ଧାନ କରାଗଲା',
          pending: 'ୱେବ ସନ୍ଧାନ କରାଯାଉଛି',
          pendingAction: 'ସନ୍ଧାନ କରାଯାଉଛି'
        },
        write_file: {
          done: 'ଫାଇଲ ସମ୍ପାଦନ କରାଗଲା',
          pending: 'ଫାଇଲ ସମ୍ପାଦନ କରାଯାଉଛି',
          pendingAction: 'ସମ୍ପାଦନ କରାଯାଉଛି'
        }
      },
      recoveredMany: count => `${count} ବିଫଳ ପଦକ୍ଷେପ ପରେ ପୁନରୁଦ୍ଧାର କରାଗଲା`,
      failedMany: count => `${count} ପଦକ୍ଷେପ ବିଫଳ ହେଲା`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ଚଲାଉଛି ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ଚଲାଉଛି ${action.toLowerCase()}`
      }
    },
    thread: {
      loadingSession: 'ସେସନ୍ ଲୋଡ୍ ହେଉଛି',
      showEarlier: 'ପୂର୍ବ ସନ୍ଦେଶଗୁଡ଼ିକ ଦେଖାନ୍ତୁ',
      loadingResponse: 'OpenAmer ଏକ ପ୍ରତିକ୍ରିୟା ଲୋଡ୍ କରୁଛି',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ଭାବୁଛି',
      today: time => `ଆଜି, ${time}`,
      yesterday: time => `ଗତକାଲି, ${time}`,
      copy: 'କପି କରନ୍ତୁ',
      refresh: 'ରିଫ୍ରେଶ କରନ୍ତୁ',
      moreActions: 'ଅଧିକ କାର୍ଯ୍ୟ',
      branchNewChat: 'ନୂଆ ଚାଟରେ ଶାଖା କରନ୍ତୁ',
      dismissError: 'ତ୍ରୁଟି ଖାରଜ କରନ୍ତୁ',
      readAloudFailed: 'ଉଚ୍ଚ ସ୍ୱରରେ ପଢ଼ିବା ବିଫଳ ହେଲା',
      preparingAudio: 'ଅଡିଓ ପ୍ରସ୍ତୁତ ହେଉଛି...',
      stopReading: 'ପଢ଼ିବା ବନ୍ଦ କରନ୍ତୁ',
      readAloud: 'ଉଚ୍ଚ ସ୍ୱରରେ ପଢ଼ନ୍ତୁ',
      editMessage: 'ସନ୍ଦେଶ ସମ୍ପାଦନ କରନ୍ତୁ',
      expandMessage: 'ସନ୍ଦେଶ ବିସ୍ତାର କରନ୍ତୁ',
      scrollToBottom: 'ତଳକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
      stop: 'ବନ୍ଦ କରନ୍ତୁ',
      restorePrevious: 'ପୂର୍ବ ଚେକପଏଣ୍ଟ ପୁନରୁଦ୍ଧାର କରନ୍ତୁ',
      restoreCheckpoint: 'ଚେକପଏଣ୍ଟ ପୁନରୁଦ୍ଧାର କରନ୍ତୁ',
      restoreFromHere: 'ଚେକପଏଣ୍ଟ ପୁନରୁଦ୍ଧାର କରନ୍ତୁ — ଏହି ପ୍ରମ୍ପ୍ଟରୁ ପୁନର୍ବାର ଚଲାନ୍ତୁ',
      restoreTitle: 'ଏହି ଚେକପଏଣ୍ଟକୁ ପୁନରୁଦ୍ଧାର କରିବେ?',
      restoreBody: 'ଏହି ପ୍ରମ୍ପ୍ଟ ପରେ ଥିବା ସବୁକିଛି କଥୋପକଥନରୁ ହଟାଇ ଦିଆଯିବ, ଏବଂ ପ୍ରମ୍ପ୍ଟ ଏଠାରୁ ପୁଣି ଚାଲିବ।',
      restoreConfirm: 'ପୁନରୁଦ୍ଧାର ଏବଂ ପୁନର୍ବାର ଚଲାନ୍ତୁ',
      restoreNext: 'ପରବର୍ତ୍ତୀ ଚେକପଏଣ୍ଟ ପୁନରୁଦ୍ଧାର କରନ୍ତୁ',
      goForward: 'ଆଗକୁ ଯାଆନ୍ତୁ',
      sendEdited: 'ସଂଶୋଧିତ ସନ୍ଦେଶ ପଠାନ୍ତୁ',
      attachingFile: 'ଜଡ଼ିତ ହେଉଛି…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ଗେଟୱେ ସଂଯୁକ୍ତ ନାହିଁ',
      sendFailed: 'ଅନୁମୋଦନ ପ୍ରତିକ୍ରିୟା ପଠାଇ ପାରିଲା ନାହିଁ',
      run: 'ଚଲାନ୍ତୁ',
      command: 'କମାଣ୍ଡ',
      moreOptions: 'ଅଧିକ ଅନୁମୋଦନ ବିକଳ୍ପ',
      allowSession: 'ଏହି ସେସନକୁ ଅନୁମତି ଦିଅନ୍ତୁ',
      alwaysAllowMenu: 'ସବୁବେଳେ ଅନୁମତି ଦିଅନ୍ତୁ…',
      jumpToApproval: 'ଅନୁମୋଦନ ଆବଶ୍ୟକ',
      reject: 'ପ୍ରତ୍ୟାଖ୍ୟାନ କରନ୍ତୁ',
      alwaysTitle: 'ଏହି କମାଣ୍ଡକୁ ସବୁବେଳେ ଅନୁମତି ଦେବେ?',
      alwaysDescription: pattern =>
        `ଏହା ଆପଣଙ୍କ ସ୍ଥାୟୀ ଅନୁମତି జాଲିଷ୍ଟ (~/.openamer/config.yaml) ରେ “${pattern}” ପ୍ୟାଟର୍ନ ଯୋଡ଼ିବ। OpenAmer ଏହି ସେସନରେ କିମ୍ବା ଭବିଷ୍ୟତରେ ଏହିଭଳି କମାଣ୍ଡ ପାଇଁ ପୁଣି ପଚାରିବ ନାହିଁ।`,
      alwaysAllow: 'ସବୁବେଳେ ଅନୁମତି ଦିଅନ୍ତୁ'
    }
  },
  skills: {
    skillUpdated: 'ଦକ୍ଷତା ଅଦ୍ୟତନ ହେଲା',
    edit: 'ସମ୍ପାଦନା',
    archive: 'ଆର୍କାଇଭ',
    skillArchivedTitle: 'ଦକ୍ଷତା ଆର୍କାଇଭ ହେଲା',
    skillArchivedMessage: 'OpenAmer curator restore ଦ୍ୱାରା ପୁନରୁଦ୍ଧାର ସମ୍ଭବ।',
    hub: {
      searchPlaceholder: 'ଦକ୍ଷତା ହବ୍‌ରୂଟ ଖୋଜନ୍ତୁ',
      search: 'ଖୋଜନ୍ତୁ',
      searching: 'ଖୋଜାଯାଉଛି...',
      connectingHubs: 'ଦକ୍ଷତା ହବ୍‌ରୂଟଗୁଡ଼କୁ ସଂଯୋଗ କରୁଛି...',
      connectedHubs: 'ସଂଯୋଗିତ ହବ୍‌ରୂଟ:',
      featured: 'ବିଶେଷ ଦକ୍ଷତା',
      landingHint: 'ଅଧିକୃତ ସୂଚିପଟକ, GitHub ଓ ସମ୍ପ୍ରଦାୟ ସ୍ରୋତରୁ ସ୍ଥାପନଯୋଗ୍ୟ ଦକ୍ଷତା ଦେଖିବାକୁ ହବ୍‌ରୂଟ ଖୋଜନ୍ତୁ।',
      noResults: 'ହବ୍‌ରୂଟରେ କୌଣସି ମେଳ ଖାଇଁ ଦକ୍ଷତା ମିଳିଲା ନାହିଁ।',
      installed: 'ସ୍ଥାପିତ',
      install: 'ସ୍ଥାପନା',
      installing: 'ସ୍ଥାପନ ଚଲିଛି...',
      uninstall: 'ଅପସଂସ୍କରଣ',
      uninstalling: 'ଅପସଂସ୍କରଣ ଚଲିଛି...',
      updateAll: 'ସ୍ଥାପିତଙ୍କୁ ଅଦ୍ୟତନ କରନ୍ତୁ',
      updating: 'ଅଦ୍ୟତନ ଚଲିଛି...',
      preview: 'ପ୍ରିଭ୍ୟୁ',
      scan: 'ସ୍କାନ୍',
      scanning: 'ସ୍କାନ୍ ଚଲିଛି...',
      close: 'ବନ୍ଦ କରନ୍ତୁ',
      files: 'ଫାଇଲ୍‌ସ',
      noReadme: 'ଏହି ଦକ୍ଷତାର SKILL.md ପ୍ରିଭ୍ୟୁ ନାହିଁ।',
      trust: {
        builtin: 'ଅନ୍ତର୍ନିର୍ମିତ',
        trusted: 'ବିଶ୍ୱସନୀୟ',
        community: 'ସମ୍ପ୍ରଦାୟ'
      },
      verdictSafe: 'ସୁରକ୍ଷିତ',
      verdictCaution: 'ସତର୍କ',
      verdictDangerous: 'ବିପଜ୍ଜନକ',
      policyAllow: 'ସ୍ଥାପନ ଅନୁମୋଦିତ',
      policyAsk: 'ସ୍ଥାପନ ପୂର୍ବରୁ ସମୀକ୍ଷା କରନ୍ତୁ',
      policyBlock: 'ନୀତି ଦ୍ୱାରା ସ୍ଥାପନ ଅବରୋଧିତ',
      noFindings: 'କୌଣସି ସୁରକ୍ଷା ସମସ୍ୟା ମିଳିଲା ନାହିଁ।',
      updateStarted: 'ସ୍ଥାପିତ ଦକ୍ଷତାଙ୍କୁ ଅଦ୍ୟତନ କରାଯାଉଛି...',
      actionFailed: 'ଦକ୍ଷତା କାର୍ଯ୍ୟ ବିଫଳ',
      actionLog: 'କାର୍ଯ୍ୟ ଲଗ',
      loadFailed: 'ଦକ୍ଷତା ହବ୍‌ରୂଟ ଲୋଡ୍ ହେବାରେ ବିଫଳ',
      resultCount: (count, ms) => `${count} ଫଳାଫଳ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ସମୟ ସୀମା ସରିଗଲା: ${sources}`,
      findings: count => `${count} ଅନୁସନ୍ଧାନ ଫଳ${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ସଂସ୍ଥାପନ ହେଉଛି...`,
      uninstallStarted: name => `${name} ଅପସାରଣ ହେଉଛି...`,
      previewFailed: 'ଦକ୍ଷତାର ପୂର୍ବାବଲୋକନ ବିଫଳ ହେଲା',
      scanFailed: 'ସୁରକ୍ଷା ଯାଞ୍ଚ ବିଫଳ ହେଲା',
      searchFailed: 'ହବ୍ ସନ୍ଧାନ ବିଫଳ ହେଲା'
    },
    tabSkills: 'ଦକ୍ଷତା',
    tabToolsets: 'ସାଧନ',
    tabMcp: 'MCP',
    tabHub: 'ହବ୍ ବ୍ରାଉଜ୍ କରନ୍ତୁ',
    all: 'ସମସ୍ତ',
    searchSkills: 'ଦକ୍ଷତା ଖୋଜନ୍ତୁ...',
    searchToolsets: 'ଟୁଲ୍ ଖୋଜନ୍ତୁ...',
    refresh: 'ଦକ୍ଷତା ରିଫ୍ରେଶ୍ କରନ୍ତୁ',
    refreshing: 'ଦକ୍ଷତା ରିଫ୍ରେଶ୍ ହେଉଛି',
    loading: 'କ୍ଷମତା ଲୋଡ୍ ହେଉଛି...',
    noSkillsTitle: 'କୌଣସି ଦକ୍ଷତା ମିଳିଲା ନାହିଁ',
    noSkillsDesc: 'ଅଧିକ ବ୍ୟାପକ ଖୋଜ କିମ୍ବା ଭିନ୍ନ ବର୍ଗ ଚେଷ୍ଟା କରନ୍ତୁ।',
    noToolsetsTitle: 'କୌଣସି ଟୁଲ୍ ସମୂହ ମିଳିଲା ନାହିଁ',
    noToolsetsDesc: 'ଅଧିକ ବ୍ୟାପକ ଖୋଜ ଚେଷ୍ଟା କରନ୍ତୁ।',
    noDescription: 'କୌଣସି ବିବରଣୀ ନାହିଁ।',
    configured: 'ବିନ୍ୟାସିତ',
    needsKeys: 'କୀ ଆବଶ୍ୟକ',
    visionModelHint:
      'ଦୃଷ୍ଟି ଆପଣଙ୍କ ସହାୟକ ମଡେଲ୍ ବିନ୍ୟାସ ବ୍ୟବହାର କରେ — ଛବି ସମର୍ଥିତ ମଡେଲ୍ ସେଠାରେ ବାଛାଯାଏ, ଏଠାରେ ପ୍ରତି ପ୍ରଦାନକାରୀ ପାଇଁ ନୁହେଁ।',
    visionModelLink: 'ସେଟିଂସ୍ → ମଡେଲ୍‌ରେ ଦୃଷ୍ଟି ମଡେଲ୍ ବାଛନ୍ତୁ',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ଉପକରଣ ସମୂହ ସକ୍ରିୟ`,
    configureToolset: label => `${label} ବିନ୍ୟାସ କରନ୍ତୁ`,
    toggleToolset: label => `${label} ଉପକରଣ ସମୂହ ସକ୍ରିୟ କିମ୍ବା ନିଷ୍କ୍ରିୟ କରନ୍ତୁ`,
    skillsLoadFailed: 'ଦକ୍ଷତାଗୁଡ଼ିକ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ',
    toolsetsRefreshFailed: 'ଉପକରଣ ସମୂହଗୁଡ଼ିକ ସତେଜ ହୋଇପାରିଲା ନାହିଁ',
    skillEnabled: 'ଦକ୍ଷତା ସକ୍ରିୟ ହେଲା',
    skillDisabled: 'ଦକ୍ଷତା ନିଷ୍କ୍ରିୟ ହେଲା',
    toolsetEnabled: 'ଉପକରଣ ସମୂହ ସକ୍ରିୟ ହେଲା',
    toolsetDisabled: 'ଉପକରଣ ସମୂହ ନିଷ୍କ୍ରିୟ ହେଲା',
    appliesToNewSessions: name => `${name} ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହୁଏ।`,
    failedToUpdate: name => `${name} ଅଦ୍ୟତନ କରିବାରେ ବିଫଳ`,
    sortMostUsed: 'ସର୍ବାଧିକ ବ୍ୟବହୃତ',
    sortAlpha: 'ଅ–ହ',
    sortMostUsedDesc: '↓ ସର୍ବାଧିକ ବ୍ୟବହୃତ',
    sortLeastUsedAsc: '↑ ସର୍ବନିମ୍ନ ବ୍ୟବହୃତ',
    enableAll: 'ସବୁ ସକ୍ଷମ କରନ୍ତୁ',
    disableAll: 'ସବୁ ଅକ୍ଷମ କରନ୍ତୁ',
    disableUnused: 'ଅବ୍ୟବହୃତଗୁଡ଼ିକୁ ଅକ୍ଷମ କରନ୍ତୁ',
    bulkUpdated: count => `ନୂଆ ଅଧିବେଶନ ପାଇଁ ${count} ${count === 1 ? 'item' : 'items'} ଅଦ୍ୟତନ ହୋଇଛି।`,
    bulkNoChange: 'ବଦଳାଇବାକୁ କିଛି ନାହିଁ।',
    usageCount: count => `${count}× ବ୍ୟବହୃତ`,
    provenance: {
      agent: 'ଶିଖିଛି',
      bundled: 'ଅନ୍ତର୍ନିହିତ',
      hub: 'କେନ୍ଦ୍ର'
    },
    emptyNoneFound: noun => `କୌଣସି ${noun} ମିଳିଲା ନାହିଁ`,
    emptyNothingMatches: query => `“${query}” ସହ କିଛି ମେଳ ଖାଉନାହିଁ।`,
    emptyNoneAvailable: noun => `ଏଯାଏଁ କୌଣସି ${noun} ଉପଲବ୍ଧ ନାହିଁ।`,
    changesApplyNewSessions: 'ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ନୂଆ ଅଧିବେଶନରେ ଲାଗୁ ହେବ।',
    tabPlugins: 'ପ୍ଲଗିନ୍',
    searchPlugins: 'ପ୍ଲଗିନ୍ ଖୋଜନ୍ତୁ...',
    pluginsCount: n => `${n} ପ୍ଲଗଇନ୍`,
    pluginsEmptyTitle: 'କୌଣସି ପ୍ଲଗିନ୍ ମିଳିଲା ନାହିଁ',
    pluginsEmptyDesc:
      'ଉପରେ ଥିବା ଗିଟ୍ ରିପୋଜିଟରୀରୁ ଗୋଟିଏ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ — ଏଜେଣ୍ଟ ପ୍ଲଗିନ୍ ଏନେବଲ୍ ହେଉଅ ଯାଏଁ ନିଷ୍କ୍ରିୟ ରହିବ।',
    pluginsNoMatch: 'ଏହି ଖୋଜରେ ମେଳ ଥିବା ପ୍ଲଗିନ୍ ନାହିଁ',
    pluginsLoadFailed: 'ପ୍ଲଗିନ୍ ଲୋଡ୍ ହେଲା ନାହିଁ',
    pluginsInstall: 'ସ୍ଥାପନ କରନ୍ତୁ',
    pluginsInstallOk: name => `ପ୍ଲଗିନ୍ "${name}" ଇନଷ୍ଟଲ୍ ହେଲା`,
    pluginsInstallFailed: 'ଇନଷ୍ଟଲ୍ ବିଫଳ ହେଲା',
    pluginsInstallPlaceholder: 'owner/repo ଅଥବା https://github.com/owner/repo',
    pluginsRescan: 'ପୁନଃ ତଦାରଖ',
    pluginsRescanFailed: 'ପୁନଃ ତଦାରଖ ବିଫଳ ହେଲା',
    pluginsStatusDisabled: 'ଅସକ୍ରିୟ',
    pluginsStatusEnabled: 'ସକ୍ରିୟ',
    pluginsSearchFailed: 'GitHub ଖୋଜ ବିଫଳ ହେଲା',
    pluginsDiscoverAction: query => `GitHub ରେ "${query}" ଖୋଜନ୍ତୁ`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin ଟ୍ୟାଗ୍ ଥିବା ${n} ରିପୋଜିଟୋରୀ "${query}" ପାଇଁ`,
    pluginsDiscoverEmpty: query =>
      `GitHub ରେ "${query}" ପାଇଁ କିଛି ନାହିଁ — ଖୋଜ ମାତ୍ର openamer-plugin ବିଷୟ ଥିବା ରିପୋଜିଟରୀ ଖୋଜିଥାଏ, ଏବଂ ଅନଅଧିକୃତ GitHub ଖୋଜ ରେଟ୍ ଲିମିଟ୍ ହୋଇଥାଏ। ତାହାର ବଦଳରେ ଉପରେ ଥିବା ନିଷ୍ପତ୍ତି owner/repo ଇନଷ୍ଟଲ୍ କରନ୍ତୁ।`,
    pluginsStatusInactive: 'ନିଷ୍କ୍ରିୟ',
    pluginsToggleFailed: 'ପ୍ଲଗିନ୍ ର ଅବସ୍ଥା ବଦଳାଯାଇ ନାହିଁ'
  },
  profiles: {
    renamed: 'ପ୍ରୋଫାଇଲ ନାମ ବଦଳାଗିଲା',
    deleted: 'ପ୍ରୋଫାଇଲ ମଡ଼ିଲା',
    setupCopied: 'ସେଟଅପ କମାଣ୍ଡ କପି ହେଇଛି',
    soulSaved: 'SOUL.md ସେଭ ହେଇଛି',
    failedLoad: 'ପ୍ରୋଫାଇଲ ଲୋଡ କରିବାରେ ବିଫଳ',
    failedDelete: 'ପ୍ରୋଫାଇଲ ମଡ଼ିବାରେ ବିଫଳ',
    failedCopy: 'ସେଟଅପ କମାଣ୍ଡ କପି କରିବାରେ ବିଫଳ',
    failedLoadSoul: 'SOUL.md ଲୋଡ କରିବାରେ ବିଫଳ',
    failedSaveSoul: 'SOUL.md ସେଭ କରିବାରେ ବିଫଳ',
    failedCreate: 'ପ୍ରୋଫାଇଲ ସୃଷ୍ଟି କରିବାରେ ବିଫଳ',
    failedRename: 'ପ୍ରୋଫାଇଲ ନାମ ବଦଳାଇବାରେ ବିଫଳ',
    close: 'ପ୍ରୋଫାଇଲ୍ ବନ୍ଦ କରନ୍ତୁ',
    nameHint: 'ଛୋଟ ଅକ୍ଷର, ଅଙ୍କ, ହାଇଫେନ୍ ଏବଂ ଅଣ୍ଡରସ୍କୋର। ଏହା ଏକ ଅକ୍ଷର କିମ୍ବା ଅଙ୍କରୁ ଆରମ୍ଭ ହେବା ଉଚିତ୍।',
    title: 'ପ୍ରୋଫାଇଲ୍ଗୁଡ଼ିକ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'ପ୍ରୋଫାଇଲ୍ ଖୋଜନ୍ତୁ...',
    loading: 'ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ ହେଉଛି...',
    newProfile: 'ନୂତନ ପ୍ରୋଫାଇଲ୍',
    allProfiles: 'ସମସ୍ତ ପ୍ରୋଫାଇଲ୍',
    showAllProfiles: 'ସମସ୍ତ ପ୍ରୋଫାଇଲ୍ ଦେଖାନ୍ତୁ',
    switchToProfile: name => `${name} କୁ ପରିବର୍ତ୍ତନ କରନ୍ତୁ`,
    manageProfiles: 'ପ୍ରୋଫାଇଲ୍ ପରିଚାଳନା କରନ୍ତୁ…',
    actionsFor: name => `${name} ପାଇଁ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ`,
    color: 'ରଙ୍ଗ…',
    colorFor: name => `${name} ପାଇଁ ରଙ୍ଗ`,
    setColor: color => `ରଙ୍ଗ ସେଟ୍ କରନ୍ତୁ ${color}`,
    autoColor: 'ଅଟୋ',
    noProfiles: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପ୍ରୋଫାଇଲ୍ ନାହିଁ।',
    selectPrompt: 'ବିବରଣୀ ଦେଖିବା ପାଇଁ ଏକ ପ୍ରୋଫାଇଲ୍ ଚୟନ କରନ୍ତୁ।',
    refresh: 'ପ୍ରୋଫାଇଲ୍ ರಿଫ୍ରେଶ କରନ୍ତୁ',
    refreshing: 'ପ୍ରୋଫାଇଲ୍ ರಿଫ୍ରେଶ ହେଉଛି',
    default: 'ଡିଫଲ୍ଟ',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ପରିବେଶ',
    defaultBadge: 'ଡିଫଲ୍ଟ',
    rename: 'ନାମ ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
    renameMenu: 'ନାମ ପରିବର୍ତ୍ତନ…',
    editSoul: 'SOUL.md ଏଡିଟ୍ କରନ୍ତୁ…',
    copySetup: 'ସେଟଅପ୍ କପି କରନ୍ତୁ',
    copying: 'କପି ହେଉଛି...',
    modelLabel: 'ମଡେଲ',
    skillsLabel: 'କୌଶଳ',
    notSet: 'ସେଟ୍ କରାଯାଇ ନାହିଁ',
    soulDesc: 'ଏହି ପ୍ରୋଫାଇଲରେ ଅନ୍ତର୍ଭୁକ୍ତ ସିଷ୍ଟମ ପ୍ରମ୍ପ୍ଟ ଏବଂ ପର୍ସୋନା ନିର୍ଦ୍ଦେଶାବଳୀ।',
    soulOptional: 'ঐଚ୍ଛିକ',
    soulPlaceholder: mode => `ଏହି ପ୍ରୋଫାଇଲ ପାଇଁ ସିଷ୍ଟମ ପ୍ରମ୍ପ୍ଟ / ପର୍ସୋନା।
${mode} ଡିଫଲ୍ଟ ରଖିବା ପାଇଁ ଖାଲି ଛାଡନ୍ତୁ।`,
    soulPlaceholderCloned: 'କ୍ଲୋନ୍ଡ',
    soulPlaceholderEmpty: 'ଖାଲି',
    unsavedChanges: 'ସେଭ୍ ନକରାଯାଇଥିବା ପରିବର୍ତ୍ତନ',
    loadingSoul: 'SOUL.md ଲୋଡ୍ ହେଉଛି...',
    emptySoul: 'ଖାଲି SOUL.md — ପର୍ସୋନା ଲେଖିବା ଆରମ୍ଭ କରନ୍ତୁ...',
    saving: 'ସେଭ୍ ହେଉଛି...',
    saveSoul: 'SOUL.md ସେଭ୍ କରନ୍ତୁ',
    deleteTitle: 'ପ୍ରୋଫାଇଲ୍ ଡିଲିଟ୍ କରିବେ?',
    deleteDescPrefix: 'ଏହା ଡିଲିଟ୍ କରିବ ',
    deleteDescMid: ' ଏବଂ ଏହାର ',
    deleteDescSuffix: ' ଡିରେକ୍ଟୋରୀକୁ ହଟାଇବ। ଏହାକୁ ପୁନରୁଦ୍ଧାର କରାଯାଇପାରିବ ନାହିଁ।',
    deleting: 'ଡିଲିଟ୍ ହେଉଛି...',
    createDesc: 'ପ୍ରୋଫାଇଲ୍ ଗୁଡିକ ସ୍ୱତନ୍ତ୍ର OpenAmer ପରିବେଶ: ପୃଥକ କନଫିଗ, ସ୍କିଲ୍ ଏବଂ SOUL.md।',
    nameLabel: 'ନାମ',
    cloneFrom: 'କ୍ଲୋନ୍ କରନ୍ତୁ',
    cloneFromNone: 'କୌଣସି ନାହିଁ (ଖାଲି)',
    cloneFromDesc: 'ଚୟନିତ ସୋର୍ସ ପ୍ରୋଫାଇଲରୁ କନଫିଗ, ସ୍କିଲ୍ ଏବଂ SOUL.md କପି କରେ।',
    cloneFromDefault: 'ଡିଫଲ୍ଟରୁ କ୍ଲୋନ୍ କରନ୍ତୁ',
    cloneFromDefaultDesc: 'ଆପଣଙ୍କ ଡିଫଲ୍ଟ ପ୍ରୋଫାଇଲରୁ କନଫିଗ, ସ୍କିଲ୍ ଏବଂ SOUL.md କପି କରନ୍ତୁ।',
    invalidName: hint => `ଅବୈଧ ନାମ। ${hint}`,
    nameRequired: 'ନାମ ଆବଶ୍ୟକ।',
    creating: 'ତିଆରି ହେଉଛି...',
    createAction: 'ପ୍ରୋଫାଇଲ୍ ତିଆରି କରନ୍ତୁ',
    renameTitle: 'ପ୍ରୋଫାଇଲ୍‌ର ନାମ ବଦଳାନ୍ତୁ',
    renameDescPrefix: 'ନାମ ବଦଳାଇଲେ ପ୍ରୋଫାଇଲ୍ ଡିରେକ୍ଟୋରୀ ଏବଂ ଏଥିରେ ଥିବା ରାପର୍ ସ୍କ୍ରିପ୍ଟଗୁଡ଼ିକ ଅପଡେଟ୍ ହୁଏ: ',
    renameDescSuffix: '।',
    newNameLabel: 'ନୂଆ ନାମ',
    renaming: 'ନାମ ବଦଳାଉଛି...',
    created: 'ପ୍ରୋଫାଇଲ୍ ସୃଷ୍ଟି ହେଲା'
  },
  sidebar: {
    nav: {
      'new-session': 'ନୂଆ ସେସନ',
      skills: 'ସମର୍ଥନ',
      messaging: 'ସନ୍ଦେଶ',
      artifacts: 'କାର୍ଟିଫାକ୍ଟ'
    },
    searchAria: 'ସେସନ ଖୋଜନ୍ତୁ',
    searchPlaceholder: 'ସେସନ ଖୋଜନ୍ତୁ…',
    clearSearch: 'ଖୋଜ ସଫା କରନ୍ତୁ',
    results: 'ଫଳାଫଳ',
    pinned: 'ପିନ୍ କରାଯାଇଥିଲା',
    sessions: 'ସତ୍ର',
    cronJobs: 'କ୍ରନ କାମ',
    groupAriaGrouped: 'ସତ୍ରଗୁଡ଼ିକୁ ଏକ ତାଲିକା ଭାବେ ଦେଖାନ୍ତୁ',
    groupAriaUngrouped: 'ସତ୍ରକୁ ଓର୍କସ୍ପେସ ଅନୁସାରେ ଗୁପ୍ତ କରନ୍ତୁ',
    showProjects: 'ପ୍ରୋଜେକ୍ଟ ଦେଖାନ୍ତୁ',
    showSessions: 'ସତ୍ର ଦେଖାନ୍ତୁ',
    groupTitleGrouped: 'ସତ୍ର ଗୁପ୍ତବଦ୍ଧ ଅକରନ୍ତୁ',
    groupTitleUngrouped: 'ଓର୍କସ୍ପେସ ଅନୁସାରେ ଗୁପ୍ତ କରନ୍ତୁ',
    allPinned: 'ଏଠାରେ ଥିବା ସବୁ ପିନ୍ କରାଯାଇଛି। ରିସେଣ୍ଟସରେ ଦେଖାବାକୁ ଚାଟ ଅନପିନ୍ କରନ୍ତୁ।',
    shiftClickHint: 'Shift-କ୍ଲିକ କରି ଚାଟ ପିନ୍ କରନ୍ତୁ',
    noWorkspace: 'କୌଣସି ଓର୍କସ୍ପେସ ନାହିଁ',
    noProject: 'କୌଣସି ପ୍ରୋଜେକ୍ଟ ନାହିଁ',
    projectEmpty: 'ଏ ପର୍ଯ୍ୟନ୍ତ କୌଣସି ସତ୍ର ନାହିଁ',
    noSessions: 'ଏ ପର୍ଯ୍ୟନ୍ତ କୌଣସି ସତ୍ର ନାହିଁ',
    projects: {
      sectionLabel: 'ପ୍ରୋଜେକ୍ଟ',
      newButton: 'ନୂଆ ପ୍ରୋଜେକ୍ଟ',
      createTitle: 'ନୂଆ ପ୍ରୋଜେକ୍ଟ',
      createDesc: 'ଏକ ଓର୍କସ୍ପେସର ନାମ ଦେଇ ଏକ କିମ୍ବା ଅଧିକ ଫୋଲ୍ଡର ଯୋଗ କରନ୍ତୁ।',
      renameTitle: 'ପ୍ରୋଜେକ୍ଟର ନାମ ବଦଳାନ୍ତୁ',
      addFolderTitle: 'ଫୋଲ୍ଡର ଯୋଗ କରନ୍ତୁ',
      namePlaceholder: 'ଯଥେବା ଉଦାହରଣ: Skunkworks',
      foldersLabel: 'ଫୋଲ୍ଡର',
      ideaLabel: 'ଧାରଣା',
      ideaPlaceholder: "ଏହି ପ୍ରୋଜେକ୍ଟ ବିଷୟରେ କ'ଣ? (IDEA.mdରେ ସେଭ ହେବ)",
      ideaGenerate: 'ଧାରଣା ସୃଷ୍ଟି କରନ୍ତୁ',
      ideaGenerating: 'ସୃଷ୍ଟି ହେଉଛି…',
      ideaShuffle: 'ଟେମ୍ପଲେଟ ବିଶ୍ରେଷ କରନ୍ତୁ',
      noFolders: 'ଏ ପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫୋଲ୍ଡର ଯୋଗ କରାଯାଇନି।',
      addFolder: 'ଫୋଲ୍ଡର ଯୋଗ କରନ୍ତୁ',
      primaryBadge: 'ପ୍ରାଥମିକ',
      removeFolder: 'ଅପସାରନ୍ତୁ',
      create: 'ସୃଷ୍ଟି କରନ୍ତୁ',
      menu: 'ପ୍ରୋଜେକ୍ଟ କାର୍ଯ୍ୟ',
      menuRename: 'ନାମ ବଦଳାନ୍ତୁ',
      menuAppearance: 'ଦେଖାବା ରୂପ',
      noColor: 'କୌଣସି ରଙ୍ଗ ନାହିଁ',
      menuAddFolder: 'ଫୋଲ୍ଡର ଯୋଗ କରନ୍ତୁ',
      menuSetActive: 'ସକ୍ରିୟ ସେଟ କରନ୍ତୁ',
      menuDelete: 'ମିଟାନ୍ତୁ',
      reveal: 'ଫୋଲ୍ଡରରେ ଦେଖାନ୍ତୁ',
      copyPath: 'ପଥ ନକଲ୍',
      removeFromSidebar: 'ସାଇଡବାର ରୁ ଲୁଚାନ୍ତୁ',
      createFailed: 'ପ୍ରୋଜେକ୍ଟ ତିଆରି ହେଲା ନାହିଁ',
      staleBackend:
        'OpenAmer ପଛଦିଗ ଅଦ୍ୟତନ କରି ପ୍ରୋଜେକ୍ଟ ତିଆରି କରନ୍ତୁ — ଆପଣଙ୍କର ପଛଦିଗ ଏହି ଡେସ୍କଟପ ଆପ୍ ଠାରୁ ଅଧିକ ପୁରୁଣା (Settings → Updates → Backend).',
      deleteConfirm: 'ଏହା ରଖାଯାଇଥିବା ପ୍ରୋଜେକ୍ଟକୁ OpenAmer ରୁ ହଟାଏ। ଫାଇଲ, git ରିପୋ ଏବଂ ଓର୍କଟ୍ରୀ ଅପରିବର୍ତ୍ତିତ ରହିଥାଏ।',
      startWork: 'ନୂତନ ୱାର୍କଟ୍ରି',
      newWorktreeTitle: 'ନୂତନ ୱାର୍କଟ୍ରି',
      newWorktreeDesc: 'ଏହି ୱାର୍କଟ୍ରି ପାଇଁ ବ୍ରାଞ୍ଚର ନାମ ଦିଅନ୍ତୁ।',
      branchPlaceholder: 'ଉଦାହରଣ: ମୋ-ଫିଚର',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ବ୍ରାଞ୍ଚ ଖୋଜନ୍ତୁ…',
      baseBranchNone: 'କୌଣସି ବ୍ରାଞ୍ଚ ମିଳିଲା ନାହିଁ',
      startWorkFailed: 'ୱାର୍କଟ୍ରି ସୃଷ୍ଟି କରାଯାଇପାରିଲା ନାହିଁ',
      convertBranch: 'ଏକ ବ୍ରାଞ୍ଚ ରୂପାନ୍ତର କରନ୍ତୁ…',
      convertBranchTitle: 'ଏକ ବ୍ରାଞ୍ଚ ରୂପାନ୍ତର କରନ୍ତୁ',
      convertBranchDesc: 'ଚେକ୍-ଆଉଟ୍ ହୋଇଥିବା ବ୍ରାଞ୍ଚଗୁଡ଼ିକ ଖୋଲନ୍ତୁ, କିମ୍ବା ମୁକ୍ତ ବ୍ରାଞ୍ଚ ପାଇଁ ୱାର୍କଟ୍ରି ସୃଷ୍ଟି କରନ୍ତୁ।',
      convertBranchPlaceholder: 'ବ୍ରାଞ୍ଚ ଖୋଜନ୍ତୁ…',
      convertBranchInstead: 'ଏକ ବିଦ୍ୟମାନ ବ୍ରାଞ୍ଚ ରୂପାନ୍ତର କରନ୍ତୁ',
      branchOpenExisting: 'ଖୋଲନ୍ତୁ',
      branchSwitchHome: 'ହୋମ୍କୁ ସୁଇଚ୍ କରନ୍ତୁ',
      branchCreateWorktree: 'ନୂଆ ୱାର୍କଟ୍ରି',
      branchesLoading: 'ବ୍ରାଞ୍ଚ ଲୋଡ୍ ହେଉଛି…',
      noBranches: 'କୌଣସି ବ୍ରାଞ୍ଚ ମିଳିଲା ନାହିଁ',
      removeWorktree: 'ୱାର୍କଟ୍ରି ହଟାନ୍ତୁ',
      removeWorktreeFailed: 'ୱାର୍କଟ୍ରି ହଟାଇ ପାରିଲା ନାହିଁ (କମିଟ୍ ନ ହୋଇଥିବା ପରିବର୍ତ୍ତନ?)',
      removeWorktreeConfirm:
        'ଏହାକୁ ଗିଟ୍ରୁ ଅପସାରଣ କରନ୍ତୁ (ୱାର୍କଟ୍ରି ଡିରେକ୍ଟୋରୀ ଡିଲିଟ୍ ହେବ; ବ୍ରାଞ୍ଚ ରହିବ), କିମ୍ବା କେବଳ ସାଇଡବାରରୁ ଲେନ୍ ଲୁଚାନ୍ତୁ ଏବଂ ୱାର୍କଟ୍ରିକୁ ଡିସ୍କରେ ରଖନ୍ତୁ।',
      removeWorktreeDirty:
        'ଏହି ୱାର୍କଟ୍ରିରେ କମିଟ୍ ନ ହୋଇଥିବା ପରିବର୍ତ୍ତନ ଅଛି। ଜୋରପୂର୍ବକ ଏହାକୁ ହଟାନ୍ତୁ (ସେହି ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ବାତିଲ୍ ହେବେ), କିମ୍ବା କେବଳ ଲେନ୍ ଲୁଚାନ୍ତୁ ଏବଂ ଏହାକୁ ଡିସ୍କରେ ରଖନ୍ତୁ।',
      forceRemove: 'ଜୋରପୂର୍ବକ ହଟାନ୍ତୁ',
      enter: label => `ଖୋଲନ୍ତୁ ${label}`,
      reorder: label => `କ୍ରମ ବଦଳାନ୍ତୁ ${label}`,
      toggle: label => `${label} ସେସନ୍ ଟୋଗଲ୍ କରନ୍ତୁ`,
      back: 'ସମସ୍ତ ପ୍ରକଳ୍ପ'
    },
    noMatch: query => `“${query}” ର ମେଳ ହେଉଥିବା ଅଧିବେଶନ ନାହିଁ।`,
    newSessionIn: label => `${label} ରେ ନୂଆ ସେସନ୍`,
    showMoreIn: (count, label) => `${count} ଅଧିକ ${label} ରେ ଦେଖାନ୍ତୁ`,
    loading: 'ଲୋଡ୍ ହେଉଛି…',
    loadMore: 'ଅଧିକ ଲୋଡ୍ କରନ୍ତୁ',
    loadCount: step => `${step} ଅଧିକ ଲୋଡ୍ କରନ୍ତୁ`,
    row: {
      pin: 'ପିନ୍ କରନ୍ତୁ',
      unpin: 'ଅନପିନ୍ କରନ୍ତୁ',
      copyId: 'ID କପି କରନ୍ତୁ',
      export: 'ଏକ୍ସପୋର୍ଟ କରନ୍ତୁ',
      branchFrom: 'ବ୍ରାଞ୍ଚ',
      rename: 'ନାମ ବଦଳାନ୍ତୁ',
      archive: 'ଆର୍କାଇଭ୍ କରନ୍ତୁ',
      newWindow: 'ନୂତନ ୱିଣ୍ଡୋ',
      hideTabBar: 'ଟାବ୍ ବାର୍ ଲୁଚାନ୍ତୁ',
      openInNewTab: 'ନୂତନ ଟାବ୍‌ରେ ଖୋଲନ୍ତୁ',
      openInSplit: 'ବିଭାଜିତ ଦୃଶ୍ୟରେ ଖୋଲନ୍ତୁ',
      copyIdFailed: 'ସେସନ୍ ID କପି କରାଯାଇପାରିଲା ନାହିଁ',
      actionsFor: title => `${title} ପାଇଁ କାର୍ଯ୍ୟ`,
      sessionActions: 'ସେସନ୍ କାର୍ଯ୍ୟ',
      sessionRunning: 'ସେସନ୍ ଚାଲୁଛି',
      needsInput: 'ଆପଣଙ୍କ ଇନପୁଟ୍ ଆବଶ୍ୟକ',
      waitingForAnswer: 'ଆପଣଙ୍କ ଉତ୍ତର ଅପେକ୍ଷାରେ',
      finishedUnread: 'ସମାପ୍ତ — ଅପଢ଼ା',
      backgroundRunning: 'ପୃଷ୍ଠଭୂମି ଟାସ୍କ ଚାଲିଛି',
      handoffOrigin: platform => `ଠାରୁ ହାଣ୍ଡଓଫ୍ ହେଲା ${platform}`,
      ownedByProfile: profile => `ପ୍ରୋଫାଇଲ: ${profile}`,
      renamed: 'ନାମ ପରିବର୍ତ୍ତିତ',
      renameFailed: 'ନାମ ପରିବର୍ତ୍ତନ ବିଫଳ ହେଲା',
      renameTitle: 'ସେସନ ନାମ ପରିବର୍ତ୍ତନ',
      renameDesc: 'ଏହି ଚାଟ୍‌କୁ ଏକ ମନୋହର ଶୀର୍ଷକ ଦିଅନ୍ତୁ। ଖାଲି ରଖିଲେ ହଟିଯିବ।',
      untitledPlaceholder: 'ଅନାମିତ ସେସନ',
      untitledChat: id => `ଚାଟ୍ ${id}`,
      ageNow: 'ଏବେ',
      ageDay: 'ଦିନ',
      ageHour: 'ଘଣ୍ଟା',
      ageMin: 'ମି'
    },
    dateDivider: {
      today: 'ଆଜି ପୂର୍ବରୁ',
      yesterday: 'ଗତକାଲି',
      thisWeek: 'ଏହି ହପ୍ତାର ପୂର୍ବରୁ',
      lastWeek: 'ଗତ ହପ୍ତା',
      thisMonth: 'ଏହି ମାସର ପୂର୍ବରୁ'
    }
  },
  rightSidebar: {
    noProjectOpen: 'କୌଣସି କୋର୍ତା ଖୋଲା ନାହିଁ',
    noDiffs: 'କୌଣସି ଡିଫ୍ ନାହିଁ',
    unreadableTitle: 'ପଢ଼ାଯାଇ ନାହିଁ',
    emptyTitle: 'ଖାଲି',
    emptyBody: 'ଏହି ଫୋଲ୍ଡର୍ ଖାଲି ଅଛି।',
    treeErrorTitle: 'ଟ୍ରୀ ତ୍ରୁଟି',
    treeErrorBody: 'ଏହି ଫୋଲ୍ଡର୍ ରେଣ୍ଡର କରୁଥିବା ବେଳେ ଫାଇଲ୍ ଟ୍ରୀରେ ତ୍ରୁଟି ହେଲା।',
    tryAgain: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    loadingTree: 'ଫାଇଲ୍ ଟ୍ରୀ ଲୋଡ ହେଉଛି',
    loadingFiles: 'ଫାଇଲ୍ ଲୋଡ ହେଉଛି',
    terminalHide: 'ଟର୍ମିନାଲ ଲୁଚାନ୍ତୁ',
    terminalsAria: 'ଟର୍ମିନାଲ',
    terminalNew: 'ନୂଆ ଟର୍ମିନାଲ',
    terminalCloseOthers: 'ଅନ୍ୟ ସବୁ ବନ୍ଦ କରନ୍ତୁ',
    terminalCloseAll: 'ସବୁ ବନ୍ଦ କରନ୍ତୁ',
    addToChat: 'ଚାଟରେ ଯୋଡ଼ନ୍ତୁ',
    aria: 'ଡାହାଣ ପାର୍ଶ୍ୱବାର',
    panelsAria: 'ଡାହାଣ ପାର୍ଶ୍ୱବାର ପ୍ୟାନେଲ୍',
    files: 'ଫାଇଲ୍ ସିଷ୍ଟମ',
    terminal: 'ଟର୍ମିନାଲ',
    noFolderSelected: 'କୌଣସି ଫୋଲଡର୍ ଚୟନ କରାଯାଇ ନାହିଁ',
    changeCwdTitle: 'କାର୍ଯ୍ୟକାରୀ ଡିରେକ୍ଟୋରୀ ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
    remotePickerTitle: 'ରିମୋଟ୍ ଫୋଲଡର୍ ଚୟନ କରନ୍ତୁ',
    remotePickerDescription: 'ଜୁଡ଼ିଥିବା ବ୍ୟାକଏଣ୍ଡରେ ଫୋଲଡର୍ଗୁଡ଼ିକୁ ବ୍ରାଉଜ୍ କରନ୍ତୁ।',
    remotePickerSelect: 'ଫୋଲଡର୍ ଚୟନ କରନ୍ତୁ',
    folderTip: cwd => `${cwd} — ଫୋଲ୍ଡର ପରିବର୍ତ୍ତନ କରିବାକୁ କ୍ଲିକ କରନ୍ତୁ`,
    openFolder: 'ଫୋଲଡର୍ ଖୋଲନ୍ତୁ',
    refreshTree: 'ଟ୍ରି ರಿଫ୍ରେଶ କରନ୍ତୁ',
    collapseAll: 'ସମସ୍ତ ଫୋଲ୍ଡର ସଂକୁଚିତ କରନ୍ତୁ',
    previewUnavailable: 'ପ୍ରିଭ୍ୟୁ ଉପଲବ୍ଧ ନାହିଁ',
    couldNotPreview: path => `${path} ପ୍ରିଭ୍ୟୁ କରିପାରି ନାହିଁ`,
    noProjectTitle: 'କୌଣସି ପ୍ରଜେକ୍ଟ ନାହିଁ',
    noProjectBody: 'ଫାଇଲ୍ ବ୍ରାଉଜ୍ କରିବା ଏବଂ ପରିବର୍ତ୍ତନ ସମୀକ୍ଷା କରିବାକୁ ଏକ ପ୍ରଜେକ୍ଟ ଖୋଲନ୍ତୁ।',
    unreadableBody: error => `ଏହି ଫୋଲ୍ଡର (${error}) ପଢ଼ିପାରି ନାହିଁ।`
  },
  desktop: {
    yoloArmed: 'ଏହି ଚାଟର ପାଇଁ YOLO ସଜ୍ଜିତ',
    yoloOff: 'YOLO ବନ୍ଦ',
    yoloToggleFailed: 'YOLO ବଦଳାଇ କରିପାର ଅସମ୍ଭବ ହେଲା',
    unknownProfile: 'ଅଜଣା ପ୍ରୋଫାଇଲ',
    setProfileFailed: 'ପ୍ରୋଫାଇଲ ସେଟ କରିବା ବିଫଳ ହେଲା',
    sttDisabled: 'ସ୍ପେଚ୍-ଟୁ-ଟେକ୍ସ୍ଟ ସେଟିଙ୍ଗସରେ ବନ୍ଦ ଅଛି।',
    stopFailed: 'ଥମିବା ବିଫଳ ହେଲା',
    regenerateFailed: 'ପୁନଃସୃଷ୍ଟି ବିଫଳ ହେଲା',
    editFailed: 'ସମ୍ପାଦନା ବିଫଳ ହେଲା',
    resumeFailed: 'ପୁନରାରମ୍ଭ ବିଫଳ ହେଲା',
    resumeStrandedTitle: 'ଏହି ସେସନ ଲୋଡ କରିବା ସମ୍ଭବ ହେଲା ନାହିଁ',
    resumeStrandedBody:
      'ଏହି ସେସନର ସଂଯୋଗ ବିଫଳ ହେଲା ଏବଂ ସ୍ୱଯମ୍ଭବ ପୁନଃପ୍ରଚେଷ୍ଟ ଅସମାପ୍ତ ହେଲା। ଗେଟୱେ ଚାଲୁଛି କିମ୍ବା ନାହିଁ ଯାଞ୍ଚ କରନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
    resumeRetry: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    nothingToBranch: 'ଶାଖା କରିବା କିଛି ନାହିଁ',
    branchNeedsChat: 'ଶାଖା କରିବା ପୂର୍ବରୁ ଏକଟି ଚାଟ ଆରମ୍ଭ କରନ୍ତୁ କିମ୍ବା ପୁନରାରମ୍ଭ କରନ୍ତୁ।',
    sessionBusy: 'ସେସନ ବ୍ୟସ୍ତ ଅଛି',
    branchStopCurrent: 'ଏହି ଚାଟ ଶାଖା କରିବା ପୂର୍ବରୁ ବର୍ତ୍ତମାନ ଟର୍ନ ଥମାନ୍ତୁ।',
    branchNoText: 'ଏହି ସନ୍ଦେଶରୁ ଶାଖା କରିବା ପାଇଁ କୌଣସି ଲେଖ ନାହିଁ।',
    branchFailed: 'ଶାଖା କରିବା ବିଫଳ ହେଲା',
    deleteFailed: 'ମିଟାଇବା ବିଫଳ ହେଲା',
    archived: 'ଅଭିଲେଖିତ',
    archiveFailed: 'ଅଭିଲେଖ କରିବା ବିଫଳ ହେଲା',
    cwdChangeFailed: 'କାର୍ଯ୍ୟଦାବାନ ବଦଳାଇବା ବିଫଳ ହେଲା',
    cwdStagedTitle: 'କାର୍ଯ୍ୟଦାବାନ ପ୍ରସ୍ତୁତ ହେଲା',
    cwdStagedMessage: 'ସକ୍ରିୟ ସେସନରେ କାର୍ଯ୍ୟଦାବାନ ପରିବର୍ତ୍ତନ ଲାଗୁ କରିବା ପାଇଁ ଡେସ୍କଟପ ବ୍ୟାକେଣ୍ଡ ପୁନଃଆରମ୍ଭ କରନ୍ତୁ।',
    modelSwitchFailed: 'ମଡେଲ ବଦଳାଇବା ବିଫଳ ହେଲା',
    sessionExported: 'ସେସନ ରେଡିଆର ହେଲା',
    sessionExportFailed: 'ସେସନ ରେଡିଆର କରିବା ସମ୍ଭବ ହେଲା ନାହିଁ',
    imageSaved: 'ଛବି ସେଭ ହେଲା',
    downloadStarted: 'ଡାଉନଲୋଡ ଆରମ୍ଭ ହେଲା',
    restartToUseSaveImage: 'ଛବି ସେଭ କରିବା ପାଇଁ OpenAmer Desktop ପୁନଃଆରମ୍ଭ କରନ୍ତୁ।',
    restartToSaveImages: 'ଛବି ସେଭ କରିବା ପାଇଁ OpenAmer Desktop ପୁନଃଆରମ୍ଭ କରନ୍ତୁ',
    imageDownloadFailed: 'ଛବି ଡାଉନଲୋଡ ବିଫଳ ହେଲା',
    openImage: 'ଛବି ଖୋଲନ୍ତୁ',
    downloadImage: 'ଛବି ଡାଉନଲୋଡ କରନ୍ତୁ',
    savingImage: 'ଛବି ସେଭ ହେଉଛି',
    imagePreviewFailed: 'ଛବିର ପ୍ରିଭ୍ୱ ବିଫଳ ହେଲା',
    imageAttach: 'ଛବି ଅଟ୍ଟାଚ କରନ୍ତୁ',
    imageWriteFailed: 'ଡିସ୍କରେ ଛବି ଲେଖିବା ବିଫଳ ହେଲା।',
    audioReadFailed: 'ରେକର୍ଡ କରାଯାଇଥିବା ଅଡିଓ ପଢ଼ି ପାରିଲୁ ନାହିଁ',
    sessionUnavailable: 'ସେସନ୍ ଉପଲବ୍ଧ ନାହିଁ',
    createSessionFailed: 'ନୂଆ ସେସନ୍ ସୃଷ୍ଟି କରି ପାରିଲୁ ନାହିଁ',
    promptFailed: 'ପ୍ରମ୍ପ୍ଟ ବିଫଳ ହେଲା',
    providerCredentialRequired: 'ଆପଣଙ୍କ ପ୍ରଥମ ସନ୍ଦେଶ ପଠାଇବା ପୂର୍ବରୁ ଏକ ପ୍ରୋଭାଇଡର୍ କ୍ରେଡେନ୍ସିଆଲ୍ ଯୋଡ଼ନ୍ତୁ।',
    emptySlashCommand: 'ଖାଲି ସ୍ଲାଶ୍ କମାଣ୍ଡ',
    desktopCommands: 'ଡେସ୍କଟପ୍ କମାଣ୍ଡ',
    skillCommandsAvailable: count => `${count} ସ୍କିଲ୍ କମାଣ୍ଡ ଉପଲବ୍ଧ।`,
    warningLine: message => `ଚେତାବନୀ: ${message}`,
    yoloSystem: active => `ଏହି ସେସନ୍ ପାଇଁ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'ୟୋଲୋ',
    profileStatus: current =>
      `ପ୍ରୋଫାଇଲ୍: ${current}। ଅନ୍ୟ ପ୍ରୋଫାଇଲରେ ଚାଟ୍ ଆରମ୍ଭ କରିବାକୁ /profile <name> କିମ୍ବା "ନୂଆ ସେସନ୍" ପିକର୍ ବ୍ୟବହାର କରନ୍ତୁ।`,
    noProfileNamed: (target, available) => `"${target}" ନାମରେ କୌଣସି ପ୍ରୋଫାଇଲ୍ ନାହିଁ। ଉପଲବ୍ଧ: ${available}`,
    newChatsProfile: name => `ନୂଆ ଚାଟ୍‌ଗୁଡ଼ିକ ପ୍ରୋଫାଇଲ୍ ${name} ବ୍ୟବହାର କରିବେ।`,
    branchTitle: n => `ଡ୍ରାଫ୍ଟ: ବ୍ରାଞ୍ଚ #${n}`,
    imageAttachFailed: 'ଛବି ସଂଲଗ୍ନ କରିବା ବିଫଳ ହେଲା',
    attachImages: 'ଛବି ସଂଲଗ୍ନ କରନ୍ତୁ',
    clipboard: 'କ୍ଲିପବୋର୍ଡ',
    noClipboardImage: 'କ୍ଲିପବୋର୍ଡରେ କୌଣସି ଛବି ମିଳିଲା ନାହିଁ',
    clipboardPasteFailed: 'କ୍ଲିପବୋର୍ଡ ପେଷ୍ଟ ବିଫଳ ହେଲା',
    dropFiles: 'ଫାଇଲ୍ ଛାଡ଼ନ୍ତୁ',
    handoff: {
      pickPlatform: 'ଗନ୍ତବ୍ୟ ସ୍ଥାନ ବାଛନ୍ତୁ',
      success: platform => `${platform}କୁ ହସ୍ତାନ୍ତରିତ ହେଲା। ଯେକୌଣସି ସମୟରେ ଏଠାରୁ ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ।`,
      systemNote: platform => `↻ ${platform}କୁ ହସ୍ତାନ୍ତରିତ ହେଲା — ଯେକୌଣସି ସମୟରେ ଏଠାରୁ ପୁନଃ ଆରମ୍ଭ କରନ୍ତୁ।`,
      failed: error => `ହସ୍ତାନ୍ତରଣ ବିଫଳ ହେଲା: ${error}`,
      timedOut: 'ଗେଟୱେ ପାଇଁ ଅପେକ୍ଷା ସମୟ ସମାପ୍ତ ହୋଇଗଲା। `openamer gateway` ଚାଲୁଛି କି?'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `Aktywne renderowanie programowe — wykryto zdalny wyświetlacz (${reason}). Akceleracja GPU została wyłączona, aby zapobiec migotaniu.`
  },
  language: {
    label: 'Język',
    description: 'Wybierz język interfejsu aplikacji.',
    saving: 'Zapisywanie języka…',
    saveError: 'Błąd aktualizacji języka',
    switchTo: 'Zmień język',
    searchPlaceholder: 'Szukaj języków…',
    noResults: 'Nie znaleziono języków'
  },
  statusStack: {
    agents: 'ଏଜେଣ୍ଟଗୁଡ଼ିକ',
    background: count => `${count} ପୃଷ୍ଠଭୂମି`,
    subagents: count => `${count} ସବଏଜେଣ୍ଟ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `କାର୍ଯ୍ୟ ${done}/${total}`,
    running: 'ଚାଲୁଛି',
    stop: 'ବନ୍ଦ କରନ୍ତୁ',
    dismiss: 'ଖାରଜ କରନ୍ତୁ',
    exit: code => `ପ୍ରସ୍ଥାନ ${code}`,
    coding: {
      title: 'ୱାର୍କିଂ ଟ୍ରି',
      noBranch: 'ଶାଖା ନାହିଁ',
      detached: 'ବିଚ୍ଛିନ୍ନ',
      clean: 'ପରିଷ୍କାର',
      changed: count => `${count} ପରିବର୍ତ୍ତିତ`,
      ahead: count => `${count} ଆଗରେ`,
      behind: count => `${count} ପଛରେ`,
      review: 'ସମୀକ୍ଷା',
      close: 'ବନ୍ଦ',
      openChanges: 'ପରିବର୍ତ୍ତନ ଖୋଲନ୍ତୁ',
      openFile: 'ଫାଇଲ ଖୋଲନ୍ତୁ',
      stage: 'ଷ୍ଟେଜ',
      unstage: 'ଷ୍ଟେଜ ହଟାନ୍ତୁ',
      stageAll: 'ସବୁ ଷ୍ଟେଜ କରନ୍ତୁ',
      viewAsTree: 'ବୃକ୍ଷ ଭାବରେ ଦେଖନ୍ତୁ',
      viewAsList: 'ତାଲିକା ଭାବରେ ଦେଖନ୍ତୁ',
      revert: 'ପ୍ରତ୍ୟାବର୍ତ୍ତନ',
      revertAll: 'ସବୁ ପ୍ରତ୍ୟାବର୍ତ୍ତନ କରନ୍ତୁ',
      revertConfirm:
        'ଏହି ଫାଇଲର ପରିବର୍ତ୍ତନଗୁଡ଼ିକୁ ବାତିଲ କରି ଏହାକୁ କମିଟ ହୋଇଥିବା ସ୍ଥିତିକୁ ଫେରାଇ ଆଣିବେ? ଏହା ପୁନର୍ବାର କରାଯାଇପାରିବ ନାହିଁ।',
      revertAllConfirm:
        'ସମସ୍ତ ପରିବର୍ତ୍ତନ ବାତିଲ କରି ଫାଇଲଗୁଡ଼ିକୁ କମିଟ ହୋଇଥିବା ସ୍ଥିତିକୁ ଫେରାଇ ଆଣିବେ? ଏହା ପୁନର୍ବାର କରାଯାଇପାରିବ ନାହିଁ।',
      staged: 'ଷ୍ଟେଜ୍ଡ',
      noChanges: 'କୌଣସି ପରିବର୍ତ୍ତନ ନାହିଁ',
      notRepo: 'ଏହା ଏକ ଗିଟ୍ ରିପୋଜିଟରୀ ନୁହେଁ',
      noDiff: 'ଦେଖାଇବାକୁ କୌଣସି ଡିଫ ନାହିଁ',
      scopeUncommitted: 'କମିଟ ହୋଇନାହିଁ',
      scopeBranch: 'ବ୍ରାଞ୍ଚ',
      scopeLastTurn: 'ଶେଷ ଟର୍ନ',
      commit: 'କମିଟ',
      commitAndPush: 'କମିଟ ଓ ପୁଶ',
      commitPlaceholder: 'ସନ୍ଦେଶ (କମିଟ କରିବାକୁ ⌘↵)',
      generateCommitMessage: 'କମିଟ୍ ସନ୍ଦେଶ ସୃଷ୍ଟି କରନ୍ତୁ',
      stopGenerating: 'ସୃଷ୍ଟି ବନ୍ଦ କରନ୍ତୁ',
      createPr: 'PR ସୃଷ୍ଟି କରନ୍ତୁ',
      openPr: 'PR ଖୋଲନ୍ତୁ',
      ghMissing: 'PR ଖୋଲିବା ପାଇଁ ଗିଟହବ୍ CLI (gh) ସ୍ଥାପନ କରି ସାଇନ୍ ଇନ୍ କରନ୍ତୁ',
      agentShip: 'OpenAmer କୁ PR ଖୋଲିବାକୁ କୁହନ୍ତୁ',
      agentShipPrompt:
        'ସାମ୍ପ୍ରତିକ ପରିବର୍ତ୍ତନଗୁଡ଼ିକ ସମୀକ୍ଷା କରନ୍ତୁ, ସ୍ପଷ୍ଟ କନଭେନ୍ସନାଲ୍-କମିଟ୍ ସନ୍ଦେଶ ସହିତ ସେଗୁଡ଼ିକୁ କମିଟ୍ କରନ୍ତୁ, ବ୍ରାଞ୍ଚ ପୁଶ୍ କରନ୍ତୁ, ଏବଂ ଏକ ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ ଖୋଲନ୍ତୁ।',
      newBranch: 'ନୂତନ ବ୍ରାଞ୍ଚ',
      branchOffFrom: base => `${base} ରୁ ନୂତନ ବ୍ରାଞ୍ଚ`,
      switchTo: branch => `${branch} କୁ ସ୍ୱିଚ୍ କରନ୍ତୁ`,
      switchFailed: branch => `${branch} କୁ ସ୍ୱିଚ୍ କରାଯାଇ ପାରିଲା ନାହିଁ`,
      worktrees: 'ୱାର୍କଟ୍ରିଗୁଡ଼ିକ'
    }
  },
  updates: {
    stages: {
      idle: 'ପ୍ରସ୍ତୁତ ହେଉଛି…',
      prepare: 'ପ୍ରସ୍ତୁତ ହେଉଛି…',
      fetch: 'ଡାଉନଲୋଡ଼ ହେଉଛି…',
      pull: 'ପ୍ରାୟ ସରିଗଲା…',
      pydeps: 'ଶେଷ କରୁଛି…',
      update: 'OpenAmer ଅପଡେଟ୍ ହେଉଛି…',
      rebuild: 'ଡେସ୍କଟପ୍ ଆପ୍ ପୁନଃନିର୍ମାଣ ହେଉଛି…',
      restart: 'OpenAmer ପୁନଃ ଆରମ୍ଭ ହେଉଛି…',
      done: 'ଅପଡେଟ୍ ସମ୍ପୂର୍ଣ୍ଣ',
      manual: 'ଆପଣଙ୍କ ଟର୍ମିନାଲ୍ରୁ ଅପଡେଟ୍ କରନ୍ତୁ',
      guiSkew: 'ଡେସ୍କଟପ୍ ଆପ୍ ଅପଡେଟ୍ କରନ୍ତୁ',
      error: 'ଅପଡେଟ୍ ସ୍ଥଗିତ'
    },
    checking: 'ଅପଡେଟ୍ ଖୋଜୁଛି…',
    checkFailedTitle: 'ଅପଡେଟ୍ ଯାଞ୍ଚ କରିପାରିଲୁ ନାହିଁ',
    tryAgain: 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    notAvailableTitle: 'ଅପଡେଟ୍ ଉପଲବ୍ଧ ନାହିଁ',
    unsupportedMessage: 'OpenAmer ର ଏହି ସଂସ୍କରଣ ଆପ୍ ଭିତରୁ ନିଜକୁ ଅପଡେଟ୍ କରିପାରିବ ନାହିଁ।',
    connectionRetry: 'ଆପଣଙ୍କ ସଂଯୋଗ ଯାଞ୍ଚ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
    latestBody: 'ଆପଣ ସର୍ବନୂତନ ସଂସ୍କରଣ ଚଲାଉଛନ୍ତି।',
    latestBodyBackend: 'ବ୍ୟାକଏଣ୍ଡ ସର୍ବନୂତନ ସଂସ୍କରଣ ଚଲାଉଛି।',
    allSetTitle: 'ସବୁ ପ୍ରସ୍ତୁତ',
    availableTitle: 'ନୂଆ ଅପଡେଟ୍ ଉପଲବ୍ଧ',
    availableBody: 'OpenAmer ର ଏକ ନୂଆ ସଂସ୍କରଣ ସ୍ଥାପନ ପାଇଁ ପ୍ରସ୍ତୁତ।',
    availableTitleBackend: 'ବ୍ୟାକଏଣ୍ଡ ଅପଡେଟ୍ ଉପଲବ୍ଧ',
    availableBodyBackend: 'ସଂଯୁକ୍ତ OpenAmer ବ୍ୟାକଏଣ୍ଡର ଏକ ନୂତନ ସଂସ୍କରଣ ସଂସ୍ଥାପନ ପାଇଁ ପ୍ରସ୍ତୁତ ଅଛି।',
    availableBodyNoChangelog: 'ଏକ ନୂତନ ସଂସ୍କରଣ ପ୍ରସ୍ତୁତ ଅଛି। ଏହି ସଂସ୍ଥାପନ ପ୍ରକାର ପାଇଁ ରିଲିଜ୍ ଟିପ୍ପଣୀ ଉପଲବ୍ଧ ନାହିଁ।',
    updateNow: 'ଏବେ ଅଦ୍ୟତନ କରନ୍ତୁ',
    maybeLater: 'ପରେ କରିବି',
    moreChanges: count => `+ ${count} ଅଧିକ ପରିବର୍ତ୍ତନ${count === 1 ? '' : 's'} ଅନ୍ତର୍ଭୁକ୍ତ।`,
    manualTitle: 'ଆପଣଙ୍କ ଟର୍ମିନାଲରୁ ଅଦ୍ୟତନ କରନ୍ତୁ',
    manualBody:
      'ଆପଣ OpenAmer କୁ କମାଣ୍ଡ ଲାଇନ୍‌ରୁ ସଂସ୍ଥାପନ କରିଛନ୍ତି, ତେଣୁ ଅଦ୍ୟତନ ମଧ୍ୟ ସେଠାରେ ହେବ। ଏହାକୁ ଆପଣଙ୍କ ଟର୍ମିନାଲରେ ଲେପନ କରନ୍ତୁ:',
    manualPickedUp: 'ପରବର୍ତ୍ତୀ ଥର ଆପଣ ଏହାକୁ ଖୋଲିବାବେଳେ OpenAmer ନୂତନ ସଂସ୍କରଣ ଗ୍ରହଣ କରିବ।',
    guiSkewTitle: 'ଡେସ୍କଟପ୍ ଆପ୍ ଅଦ୍ୟତନ କରନ୍ତୁ',
    guiSkewBody:
      'ବ୍ୟାକଏଣ୍ଡ ଅଦ୍ୟତନ ହୋଇଛି, କିନ୍ତୁ ଏହି ଡେସ୍କଟପ୍ ଆପ୍ ପ୍ୟାକେଜ୍‌ରେ ପରିବର୍ତ୍ତନ ହୋଇନାହିଁ। ମେଳ ଖାଇବା ପାଇଁ OpenAmer ଡେସ୍କଟପ୍ ଆପ୍ (ଆପଣଙ୍କ AppImage / .deb / .rpm) ଅଦ୍ୟତନ କିମ୍ବା ପୁନଃସଂସ୍ଥାପନ କରନ୍ତୁ।',
    copy: 'କପି କରନ୍ତୁ',
    copied: 'କପି ହୋଇଛି',
    done: 'ସମ୍ପୂର୍ଣ୍ଣ',
    applyingBody:
      'OpenAmer ଅପଡେଟର ଏହାର ନିଜ ୱିଣ୍ଡୋରେ କାମ କରିବ ଏବଂ ସମ୍ପୂର୍ଣ୍ଣ ହେବା ପରେ OpenAmer କୁ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ପୁଣି ଖୋଲିବ। ଦୟାକରି ଅପଡେଟ୍ ଚାଲିଥିବା ସମୟରେ OpenAmer କୁ ନିଜେ ଖୋଲନ୍ତୁ ନାହିଁ।',
    applyingBodyBackend:
      'ରିମୋଟ୍ ବ୍ୟାକେଣ୍ଡ ଅପଡେଟ୍ ପ୍ରୟୋଗ କରୁଛି ଏବଂ ପୁନର୍ବାର ଆରମ୍ଭ ହେବ। ବ୍ୟାକେଣ୍ଡ ଫେରିବା ପରେ OpenAmer ସ୍ୱୟଂଚାଳିତ ଭାବରେ ପୁଣି ସଂଯୋଗ ହେବ।',
    applyingClose: 'ଅପଡେଟ୍ ଚାଲିଥିବା ସମୟରେ ଏହି ୱିଣ୍ଡୋଟି ବନ୍ଦ ହୋଇଯିବ, ତା’ପରେ OpenAmer ନିଜେ ପୁଣି ଖୋଲିବ।',
    errorTitle: 'ଅପଡେଟ୍ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇପାରିଲା ନାହିଁ',
    errorBody: 'ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ — କିଛି ବି ହରାଇ ନାହିଁ। ଆପଣ ଏବେ ପୁଣି ଚେଷ୍ଟା କରିପାରିବେ।',
    notNow: 'ଏବେ ନୁହେଁ',
    applyStatus: {
      preparing: 'ବ୍ୟାକେଣ୍ଡ ଅପଡେଟ୍ ହେଉଛି…',
      pulling: 'ବ୍ୟାକେଣ୍ଡ ଅପଡେଟ୍ ଚାଲିଛି…',
      restarting: 'ଅପଡେଟ୍ ଲୋଡ୍ କରିବା ପାଇଁ ବ୍ୟାକେଣ୍ଡ ପୁନର୍ବାର ଆରମ୍ଭ ହେଉଛି…',
      notAvailable: 'ଏହି ବ୍ୟାକେଣ୍ଡ ପାଇଁ ଅପଡେଟ୍ ଉପଲବ୍ଧ ନାହିଁ।',
      failed: 'ବ୍ୟାକେଣ୍ଡ ଅପଡେଟ୍ ବିଫଳ ହେଲା।',
      noReturn: 'ବ୍ୟାକେଣ୍ଡ ଅନଲାଇନ୍ ଆସିଲା ନାହିଁ। ଅପଡେଟ୍ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇନଥାଇ ପାରେ — ବ୍ୟାକେଣ୍ଡ ହୋଷ୍ଟ ଯାଞ୍ଚ କରନ୍ତୁ।'
    },
    appErrors: {
      updateLocked:
        'ଅପଡେଟ୍ ବର୍ତ୍ତିତ ହେଲା: ଅନ୍ୟ ଏକ OpenAmer ୱିଣ୍ଡୋ କିମ୍ବା openamer ଚଲାଉଥିବା ଏକ ଟର୍ମିନାଲ ଏହି ଇନଷ୍ଟଲିଂକୁ ଧରି ରଖିଛି। ଏହାକୁ ବନ୍ଦ କରନ୍ତୁ ଏବଂ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
      updateFailed:
        'ଅପଡେଟ୍ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇପାରିଲା ନାହିଁ। ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ — କିଛି ବି ହରାଇ ନାହିଁ। ଆପଣ ଏବେ ପୁଣି ଚେଷ୍ଟା କରିପାରିବେ।'
    }
  },
  install: {
    stageStates: {
      pending: 'ପେଣ୍ଡିଂ',
      running: 'ଇନଷ୍ଟଲ୍ ହେଉଛି',
      succeeded: 'ସମ୍ପୂର୍ଣ୍ଣ',
      skipped: 'ଛାଡିଦିଆଗଲା',
      failed: 'ବିଫଳ'
    },
    oneTimeTitle: 'OpenAmer ପାଇଁ ଏକକାଳିନ ଇନଷ୍ଟଲ୍ ଆବଶ୍ୟକ',
    unsupportedDesc: platform =>
      `ସ୍ୱୟଂଚାଳିତ ପ୍ରଥମ-ଲଞ୍ଚ ଇନଷ୍ଟଲ୍ ${platform} ରେ ଏବେ ପର୍ଯ୍ୟନ୍ତ ଉପଲବ୍ଧ ନାହିଁ। ଟର୍ମିନାଲ ଖୋଲନ୍ତୁ ଏବଂ ତଳେ ଥିବା କମାଣ୍ଡ ଚଲାନ୍ତୁ, ତା’ପରେ ଏହି ଆପ୍‌କୁ ପୁଣି ଲଞ୍ଚ କରନ୍ତୁ। ପରବର୍ତ୍ତୀ ଲଞ୍ଚଗୁଡ଼ିକ ଏହି ପଦକ୍ଷେପକୁ ଛାଡିଦେବେ।`,
    installCommand: 'ଇନଷ୍ଟଲ କମାଣ୍ଡ',
    copyCommand: 'କମାଣ୍ଡ କପି କରନ୍ତୁ',
    viewDocs: 'ଇନଷ୍ଟଲ୍ ଡକ୍ୟୁମେଣ୍ଟ ଦେଖନ୍ତୁ',
    installTo: 'ଇନଷ୍ଟଲ୍ ହେବ',
    retryAfterRun: 'ମୁଁ ଏହା ଚଲାଇଛି -- ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    setupChoiceTitle: 'OpenAmer ଡେସ୍କଟପ୍ ସେଟ୍ ଅପ୍ କରନ୍ତୁ',
    setupChoiceDesc:
      'ଏହି ଆପ୍‌କୁ ଆପଣ ପୂର୍ବରୁ ଚଲାଇଥିବା OpenAmer ଗେଟୱେ ସହିତ ସଂଯୋଗ କରନ୍ତୁ, କିମ୍ବା ଏହି କମ୍ପ୍ୟୁଟରରେ OpenAmer ଲୋକାଲି ଇନଷ୍ଟଲ୍ କରନ୍ତୁ।',
    connectExistingTitle: 'ମିଶିଥିବା OpenAmer ସହିତ ସଂଯୋଗ କରନ୍ତୁ',
    connectExistingShort: 'ମିଶିଥିବା ସଂଯୋଗ',
    connectExistingDesc:
      'ସେସନ୍ ଟୋକେନ୍ କିମ୍ବା ବ୍ରାଉଜର୍ ସାଇନ୍-ଇନ୍ ସହିତ ଏକ ରିମୋଟ୍ ବ୍ୟାକେଣ୍ଡ ବ୍ୟବହାର କରନ୍ତୁ। କୌଣସି ଲୋକାଲ୍ ଇନଷ୍ଟଲ୍ ଆରମ୍ଭ ହେବ ନାହିଁ।',
    installLocalTitle: 'OpenAmer ଲୋକାଲି ଇନଷ୍ଟଲ୍ କରନ୍ତୁ',
    installLocalDesc:
      'OpenAmer ଡାଉନଲୋଡ୍ କରନ୍ତୁ, ଏହାର Python ଏନଭାଇରନମେଣ୍ଟ ତିଆରି କରନ୍ତୁ ଏବଂ ଏହି କମ୍ପ୍ୟୁଟରରେ ବ୍ୟାକେଣ୍ଡ ଚଲାନ୍ତୁ।',
    localStartUnavailable:
      'ଲୋକାଲ୍ ଇନଷ୍ଟଲେସନ୍ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। OpenAmer ଡେସ୍କଟପ୍ ପୁନର୍ବାର ଆରମ୍ଭ କରନ୍ତୁ ଏବଂ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
    remoteSetupTitle: 'ମିଶିଥିବା OpenAmer ସହିତ ସଂଯୋଗ କରନ୍ତୁ',
    remoteSetupDesc:
      'ଆପଣଙ୍କ ଗେଟୱେ URL ପ୍ରବେଶ କରନ୍ତୁ। OpenAmer ଡେସ୍କଟପ୍ ଚିହ୍ନିବ ଯେ ଏହାର ଟୋକେନ୍ କିମ୍ବା ବ୍ରାଉଜର୍ ସାଇନ୍-ଇନ୍ ଆବଶ୍ୟକ କି।',
    remoteUrlTitle: 'ଗେଟୱେ URL',
    remoteUrlDesc: 'OpenAmer ଗେଟୱେର ବେସ୍ URL ବ୍ୟବହାର କରନ୍ତୁ, ରିମୋଟ୍ ହେଲେ https:// ସହିତ।',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ଗେଟୱେ ଅଥେଣ୍ଟିକେସନ୍ ଚିହ୍ନଟ କରାଯାଉଛି...',
    probeError: 'ସେହି OpenAmer ଗେଟୱେ ପାଖରେ ପହଞ୍ଚି ପାରିଲି ନାହିଁ।',
    identityProvider: 'ଆପଣଙ୍କ ପରିଚୟ ପ୍ରଦାନକାରୀ',
    authTitle: 'ଅଥେଣ୍ଟିକେସନ୍',
    authNeedsOauth: provider => `ଏହି ଗେଟୱେ ପରୀକ୍ଷା କରିବା ପୂର୍ବରୁ ${provider} ସହିତ ସାଇନ୍-ଇନ୍ କରନ୍ତୁ।`,
    authSignedIn: 'ବ୍ରାଉଜର୍ ସାଇନ୍-ଇନ୍ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା।',
    connected: 'ସଂଯୁକ୍ତ',
    signIn: 'ସାଇନ୍-ଇନ୍',
    signInWith: provider => `${provider} ସହିତ ସାଇନ୍-ଇନ୍ କରନ୍ତୁ`,
    enterUrlFirst: 'ପ୍ରଥମେ ଏକ ଗେଟୱେ URL ପ୍ରବେଶ କରନ୍ତୁ।',
    signInIncomplete: 'ଅଥେଣ୍ଟିକେସନ୍ ସମ୍ପୂର୍ଣ୍ଣ ହେବା ପୂର୍ବରୁ ସାଇନ୍-ଇନ୍ ୱିଣ୍ଡୋ ବନ୍ଦ ହୋଇଗଲା।',
    tokenTitle: 'ସେସନ୍ ଟୋକେନ୍',
    tokenDesc: 'ରିମୋଟ୍ ଗେଟୱେ .env ଫାଇଲରୁ ସେସନ୍ ଟୋକେନ୍ ପେଷ୍ଟ କରନ୍ତୁ।',
    pasteSessionToken: 'ସେସନ୍ ଟୋକେନ୍ ପେଷ୍ଟ କରନ୍ତୁ',
    incompleteSignInTest: 'ଏହି OAuth-ଗେଟେଡ୍ ଗେଟୱେ ପରୀକ୍ଷା କରିବା ପୂର୍ବରୁ ସାଇନ୍-ଇନ୍ କରନ୍ତୁ।',
    incompleteTokenTest: 'ଏହି ଗେଟୱେ ପରୀକ୍ଷା କରିବା ପୂର୍ବରୁ ଏକ ସେସନ୍ ଟୋକେନ୍ ପ୍ରବେଶ କରନ୍ତୁ।',
    testConnection: 'ସଂଯୋଗ ପରୀକ୍ଷା କରନ୍ତୁ',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ସହିତ ସଂଯୁକ୍ତ।`,
    applyRemote: 'ପ୍ରୟୋଗ ଏବଂ ପୁଣି ସଂଯୋଗ କରନ୍ତୁ',
    backToSetup: 'ପଛକୁ',
    failedTitle: 'ଇନଷ୍ଟଲେସନ୍ ବିଫଳ ହେଲା',
    settingUpTitle: 'OpenAmer ଏଜେଣ୍ଟ ସେଟ୍ ଅପ୍ କରାଯାଉଛି',
    finishingTitle: 'ସମାପ୍ତ କରାଯାଉଛି',
    failedDesc:
      'ଗୋଟିଏ ଇନଷ୍ଟଲ୍ ପଦକ୍ଷେପ ବିଫଳ ହେଲା। Windows ରେ, ଯଦି ଅନ୍ୟ ଏକ OpenAmer CLI କିମ୍ବା ଡେସ୍କଟପ୍ ଇନଷ୍ଟାନ୍ସ ଚାଲୁଛି ତେବେ ଏହା ହୋଇପାରେ। ଚାଲୁଥିବା ଯେକୌଣସି OpenAmer ଇନଷ୍ଟାନ୍ସ ବନ୍ଦ କରନ୍ତୁ, ତାପରେ ପୁନଃଚେଷ୍ଟା କରନ୍ତୁ। ସମ୍ପୂର୍ଣ୍ଣ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ପାଇଁ ତଳେ ଥିବା ବିବରଣୀ କିମ୍ବା ଡେସ୍କଟପ୍ ଲଗ୍ ଦେଖନ୍ତୁ।',
    activeDesc:
      'ଏହା ଏକ ଥର ସେଟଅପ୍। OpenAmer ଇନଷ୍ଟଲର୍ ନିର୍ଭରତା ଡାଉନଲୋଡ୍ କରୁଛି ଏବଂ ଆପଣଙ୍କ ମେସିନ୍ କନଫିଗର କରୁଛି। ପରବର୍ତ୍ତୀ ଲଞ୍ଚଗୁଡ଼ିକ ଏହି ପଦକ୍ଷେପକୁ ଛାଡ଼ିଦେବ।',
    progress: (completed, total) => `${completed} / ${total} ପଗଲା ସମ୍ପୂର୍ଣ୍ଣ`,
    currentStage: stage => ` -- ବର୍ତ୍ତମାନ: ${stage}`,
    fetchingManifest: 'ଇନଷ୍ଟଲର୍ ମାନିଫେଷ୍ଟ ଆଣାଯାଉଛି...',
    error: 'ତ୍ରୁଟି',
    hideOutput: 'ଇନଷ୍ଟଲର୍ ଆଉଟପୁଟ୍ ଲୁଚାନ୍ତୁ',
    showOutput: 'ସଂସ୍ଥାପକ ଆଉଟପୁଟ୍ ଦେଖାନ୍ତୁ',
    lines: count => `${count} ଧାଡ଼ି${count === 1 ? '' : 's'}`,
    noOutput: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଆଉଟପୁଟ୍ ନାହିଁ।',
    cancelling: 'ବାତିଲ କରାଯାଉଛି...',
    cancelInstall: 'ସଂସ୍ଥାପନ ବାତିଲ କରନ୍ତୁ',
    transcriptSaved: 'ପୂର୍ଣ୍ଣ ଟ୍ରାନ୍ସକ୍ରିପ୍ଟ ସଞ୍ଚୟ ହୋଇଛି',
    copiedOutput: 'କପି ହୋଇଛି!',
    copyOutput: 'ଆଉଟପୁଟ୍ କପି କରନ୍ତୁ',
    reloadRetry: 'ପୁନଃଲୋଡ୍ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ'
  },
  onboarding: {
    headerTitle: 'OpenAmer ଏଜେଣ୍ଟ ସହିତ ସେଟ୍‌ଅପ୍ କରନ୍ତୁ',
    headerDesc: 'ଚାଟ୍ ଆରମ୍ଭ କରିବାକୁ ଏକ ମଡେଲ୍ ପ୍ରଦାନକାରୀଙ୍କ ସହ ସଂଯୋଗ କରନ୍ତୁ। ଅଧିକାଂଶ ବିକଳ୍ପ ଗୋଟିଏ କ୍ଲିକ୍‌ରେ ହୋଇଯାଏ।',
    preparingInstall: 'OpenAmer ସଂସ୍ଥାପନ ସମାପ୍ତ କରୁଛି। ପ୍ରଥମ ଥର ଚଲାଇବାବେଳେ ସାଧାରଣତଃ ଏହାକୁ ଏକ ମିନିଟ୍‌ରୁ କମ୍ ସମୟ ଲାଗେ।',
    starting: 'OpenAmer ଆରମ୍ଭ ହେଉଛି…',
    lookingUpProviders: 'ପ୍ରଦାନକାରୀମାନଙ୍କୁ ଖୋଜୁଛି...',
    collapse: 'ସଙ୍କୁଚିତ କରନ୍ତୁ',
    otherProviders: 'ଅନ୍ୟ ପ୍ରଦାନକାରୀ',
    haveApiKey: 'ମୋର ଏକ API କି ଅଛି',
    chooseLater: 'ମୁଁ ପରେ ପ୍ରଦାନକାରୀ ବାଛିବି',
    recommended: 'ସୁପାରିଶ କରାଯାଇଛି',
    connected: 'ସଂଯୁକ୍ତ',
    featuredPitch: 'ଏକ ସବସ୍କ୍ରିପ୍ସନ, 300+ ଅଗ୍ରଣୀ ମଡେଲ — OpenAmer ଚଲାଇବାର ସୁପାରିଶ କରାଯାଇଥିବା ଉପାୟ',
    fireworksPitch: 'ସିଧାସଳଖ ମଡେଲ API — Fireworks-ଦ୍ୱାରା ହୋଷ୍ଟ କରାଯାଇଥିବା ଅଗ୍ରଣୀ ମଡେଲ',
    openRouterPitch: 'ଏକ କି, ଶହ ଶହ ମଡେଲ — ଏକ ଉତ୍ତମ ଡିଫଲ୍ଟ',
    apiKeyOptions: {
      fireworks: {
        short: 'ସିଧାସଳଖ ମଡେଲ API',
        description: 'ଫାୟାରୱର୍କସ୍ AI ଦ୍ୱାରା ହୋଷ୍ଟ କରାଯାଇଥିବା ମଡେଲଗୁଡ଼ିକୁ ସିଧାସଳଖ ପ୍ରବେଶ।'
      },
      openrouter: {
        short: 'ଏକ କୀ, ଅନେକ ମଡେଲ',
        description: 'ଏକକ କୀ ପଛରେ ଶହ ଶହ ମଡେଲ ହୋଷ୍ଟ କରେ। ନୂଆ ସ୍ଥାପନ ପାଇଁ ଭଲ ଡିଫଲ୍ଟ।'
      },
      openai: {
        short: 'GPT-ଶ୍ରେଣୀର ମଡେଲ',
        description: 'ଓପନଏଆଇ ମଡେଲଗୁଡ଼ିକୁ ସିଧାସଳଖ ପ୍ରବେଶ।'
      },
      gemini: {
        short: 'ଜେମିନି ମଡେଲ',
        description: 'ଗୁଗଲ୍ ଜେମିନି ମଡେଲଗୁଡ଼ିକୁ ସିଧାସଳଖ ପ୍ରବେଶ।'
      },
      xai: {
        short: 'ଗ୍ରକ୍ ମଡେଲ',
        description: 'ଏକ୍ସଏଆଇ ଗ୍ରକ୍ ମଡେଲଗୁଡ଼ିକୁ ସିଧାସଳଖ ପ୍ରବେଶ।'
      },
      local: {
        short: 'ସ୍ୱ-ହୋଷ୍ଟେଡ୍',
        description:
          'OpenAmerକୁ ସ୍ଥାନୀୟ କିମ୍ବା ସ୍ୱ-ହୋଷ୍ଟେଡ୍ ଓପନଏଆଇ-ସଙ୍ଗତ ଏଣ୍ଡପଏଣ୍ଟକୁ ସେଟ୍ କରନ୍ତୁ (ଭିଏଲଏଲଏମ୍, ଲାମା.ସିପିପି, ଓଲାମା, ଆଦି)।'
      }
    },
    backToSignIn: 'ସାଇନ୍ ଇନକୁ ଫେରନ୍ତୁ',
    getKey: 'କୀ ନିଅନ୍ତୁ',
    replaceCurrent: 'ବର୍ତ୍ତମାନ ମୂଲ୍ୟ ପରିବର୍ତ୍ତନ',
    pasteApiKey: 'API କୀ ଲଗାନ୍ତୁ',
    localApiKeyPlaceholder: 'API କୀ (ଇଚ୍ଛାଧୀନ — ଯଦି ଆପଣଙ୍କ ଏଣ୍ଡପଏଣ୍ଟ ଏହା ଚାହିଁଥାଏ ତେବେ ମାତ୍ର)',
    couldNotSave: 'ପ୍ରମାଣପତ୍ର ସଞ୍ଚୟ ହୋଇପାରିଲା ନାହିଁ.',
    connecting: 'ଯୋଗ ହେଉଛି',
    update: 'ଅଦ୍ୟତନ',
    flowSubtitles: {
      pkce: 'ବ୍ରାଉଜର ଖୋଲି ଲଗିନ୍ କରି ଏଠାରେ ଜାରି ରଖିବ',
      device_code: 'ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ଏକ ଯାଞ୍ଚ ପୃଷ୍ଠା ଖୋଲିବ — OpenAmer ଆପେ ଯୋଗ ହେବ',
      external: 'ଟର୍ମିନାଲରେ ଏକଥର ଲଗିନ୍ କରି ଚାଟ୍ ଫେରି ଆସନ୍ତୁ'
    },
    startingSignIn: provider => `ଏହି ${provider} ପାଇଁ ଲଗିନ୍ ଆରମ୍ଭ ହେଉଛି...`,
    verifyingCode: provider => `ଏହି ${provider} ସହିତ ଆପଣଙ୍କ କୋଡ୍ ଯାଞ୍ଚ ହେଉଛି...`,
    connectedProvider: provider => `${provider} ସଂଯୁକ୍ତ`,
    connectedPicking: provider => `${provider} ସଂଯୁକ୍ତ। ଏକ ଡିଫଲ୍ଟ ମଡେଲ ଚୟନ କରାଯାଉଛି...`,
    signInFailed: 'ସାଇନ୍-ଇନ୍ ବିଫଳ ହେଲା। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
    pickDifferentProvider: 'ଅନ୍ୟ ପ୍ରଦାନକାରୀ ଚୟନ କରନ୍ତୁ',
    signInWith: provider => `${provider} ସହିତ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ`,
    openedBrowser: provider => `ଆମେ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ${provider} ଖୋଲିଛୁ।`,
    authorizeThere: 'ସେଠାରେ OpenAmerକୁ ଅନୁମତି ଦିଅନ୍ତୁ।',
    copyAuthCode: 'ଅନୁମୋଦନ କୋଡ୍ କପି କରି ତଳେ ପେଷ୍ଟ କରନ୍ତୁ।',
    pasteAuthCode: 'ଅନୁମୋଦନ କୋଡ୍ ପେଷ୍ଟ କରନ୍ତୁ',
    reopenAuthPage: 'ଅନୁମୋଦନ ପୃଷ୍ଠା ପୁନଃ ଖୋଲନ୍ତୁ',
    autoBrowser: provider =>
      `ଆମେ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ${provider} ଖୋଲିଛୁ। ସେଠାରେ OpenAmerକୁ ଅନୁମତି ଦିଅନ୍ତୁ, ଆପଣ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ସଂଯୁକ୍ତ ହୋଇଯିବେ — କିଛି କପି କିମ୍ବା ପେଷ୍ଟ କରିବାକୁ ପଡ଼ିବ ନାହିଁ।`,
    reopenSignInPage: 'ସାଇନ୍-ଇନ୍ ପୃଷ୍ଠା ପୁନଃ ଖୋଲନ୍ତୁ',
    waitingAuthorize: 'ଆପଣ ଅନୁମତି ଦେବା ପାଇଁ ଅପେକ୍ଷା କରୁଛୁ...',
    externalPending: provider =>
      `${provider} ନିଜ CLI ମାଧ୍ୟମରେ ସାଇନ୍ ଇନ୍ କରେ। ଏହି କମାଣ୍ଡ ଏକ ଟର୍ମିନାଲରେ ଚଲାନ୍ତୁ, ତାପରେ ଫେରି ଆସି "ମୁଁ ସାଇନ୍ ଇନ୍ କରିଛି" ବାଛନ୍ତୁ:`,
    signedIn: 'ମୁଁ ସାଇନ୍ ଇନ୍ କରିଛି',
    deviceCodeOpened: provider => `ଆମେ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ${provider} ଖୋଲିଛୁ। ସେଠାରେ ଏହି କୋଡ୍ ଦିଅନ୍ତୁ:`,
    reopenVerification: 'ଯାଞ୍ଚ ପୃଷ୍ଠା ପୁନଃ ଖୋଲନ୍ତୁ',
    copy: 'କପି',
    defaultModel: 'ଡିଫଲ୍ଟ ମଡେଲ',
    freeTier: 'ମାଗଣା ସ୍ତର',
    pro: 'ପ୍ରୋ',
    free: 'ମାଗଣା',
    price: (input, output) => `${input} ଇନପୁଟ୍ / ${output} ଆଉଟପୁଟ୍ ପ୍ରତି ମିଲିୟନ୍ ଟୋକେନ୍`,
    change: 'ବଦଳାନ୍ତୁ',
    startChatting: 'ଆରମ୍ଭ କରନ୍ତୁ',
    docs: provider => `${provider} ଡକ୍ୟୁମେଣ୍ଟ`
  },
  zones: {
    showHeader: 'ହେଡର ଦେଖାନ୍ତୁ',
    hideHeader: 'ହେଡର ଲୁଚାନ୍ତୁ',
    minimize: 'ମିନିମାଇଜ୍ କରନ୍ତୁ',
    restore: 'ପୁନରୁଦ୍ଧାର କରନ୍ତୁ',
    closeRunningTitle: 'ଚାଲୁଥିବା ଟ୍ୟାବ ବନ୍ଦ କରିବେ?',
    closeRunningBody:
      'ଏହି ଚାଟ୍ ଏବେ ମଧ୍ୟ କାମ କରୁଛି (କିମ୍ବା ଆପଣଙ୍କ ଇନପୁଟ ଅପେକ୍ଷା କରୁଛି)। ଟ୍ୟାବ ବନ୍ଦ କଲେ ଏହା ଲୁଚିଯିବ — ସେସନ୍ ଏହାର ପ୍ରଗତି ରଖେ ଏବଂ ସାଇଡବାରରୁ ପୁନଃ ଖୋଲାଯାଇପାରିବ।',
    closeRunningConfirm: 'ଟ୍ୟାବ ବନ୍ଦ କରନ୍ତୁ',
    closeOthers: 'ଅନ୍ୟଗୁଡ଼ିକ ବନ୍ଦ କରନ୍ତୁ',
    closeToRight: 'ଡାହାଣ ପଟର ଟ୍ୟାବଗୁଡ଼ିକ ବନ୍ଦ କରନ୍ତୁ',
    closeAll: 'ସବୁ ବନ୍ଦ କରନ୍ତୁ',
    newSessionTab: 'ନୂଆ ସେସନ୍ ଟ୍ୟାବ',
    split: dir => `ବିଭାଜନ ${dir}`,
    move: dir => `ଘୁଞ୍ଚାନ୍ତୁ ${dir}`,
    dirUp: 'ଉପରକୁ',
    dirDown: 'ତଳକୁ',
    dirLeft: 'ବାମକୁ',
    dirRight: 'ଡାହାଣକୁ',
    pluginDisabled: pluginId => `ପ୍ଲଗଇନ୍ "${pluginId}" ନିଷ୍କ୍ରିୟ କରାଯାଇଛି`,
    pluginDisabledBody: 'ପେନ୍କୁ ଫେରାଇ ଆଣିବାକୁ ସେଟିଂସ୍ → ପ୍ଲଗଇନ୍ସରେ ଏହାକୁ ପୁନଃ ସକ୍ଷମ କରନ୍ତୁ।',
    missingPane: paneId => `ଅନୁପସ୍ଥିତ ପେନ୍: ${paneId}`,
    editTitle: 'ଲେଆଉଟ୍ଗୁଡ଼ିକ',
    editHint:
      'ଏକ ଲେଆଉଟ୍ ବାଛନ୍ତୁ, କିମ୍ବା ଜୋନ୍ ମଧ୍ୟରେ ପେନ୍ଗୁଡ଼ିକୁ ଡ୍ରାଗ୍ କରନ୍ତୁ। ବିଭାଜନ କରିବାକୁ ଏକ ଜୋନ୍ ଉପରେ ରାଇଟ୍-କ୍ଲିକ୍ କରନ୍ତୁ।',
    reset: 'ରିସେଟ୍',
    templates: 'ଟେମ୍ପଲେଟ୍ଗୁଡ଼ିକ',
    custom: 'କଷ୍ଟମ',
    newGridLayout: 'ନୂଆ ଗ୍ରିଡ୍ ଲେଆଉଟ୍',
    saveCurrentAs: 'ସାମ୍ପ୍ରତିକ ବ୍ୟବସ୍ଥାକୁ ଟେମ୍ପଲେଟ୍ ଭାବେ ସଞ୍ଚୟ କରନ୍ତୁ',
    nameLayoutPlaceholder: 'ଏହି ଲେଆଉଟ୍‌କୁ ନାମ ଦିଅନ୍ତୁ…',
    deletePreset: name => `${name} ଡିଲିଟ୍ କରନ୍ତୁ`,
    zoneEditorTitle: 'ଜୋନ୍ ଏଡିଟର',
    editorHintPre: 'ବିଭାଜନ କରିବାକୁ କ୍ଲିକ୍ କରନ୍ତୁ · ',
    editorHintPost: ' ଲାଇନ୍‌କୁ ଫ୍ଲିପ୍ କରେ · ମର୍ଜ୍ କରିବାକୁ ଜୋନ୍‌ଗୁଡ଼ିକ ଉପରେ ଟାଣନ୍ତୁ · ଆକାର ବଦଳାଇବାକୁ ସହଭାଗୀ ଧାର ଟାଣନ୍ତୁ',
    templateColumns: 'ସ୍ତମ୍ଭ',
    templateRows: 'ଧାଡ଼ି',
    templateGrid: 'ଗ୍ରିଡ୍',
    templatePriority: 'ପ୍ରାଥମିକତା',
    zoneTag: index => `ଜୋନ୍ ${index}`,
    mergeZones: count => `${count} ଜୋନ୍ ମିଶାନ୍ତୁ`,
    customZoneName: count => `କଷ୍ଟମ ${count}-ଜୋନ୍`,
    layoutNamePlaceholder: fallback => `ଲେଆଉଟ୍ ନାମ (${fallback})`,
    saveApply: 'ସେଭ୍ କରି ଲାଗୁ କରନ୍ତୁ',
    notExpressible: 'ଏହି ବ୍ୟବସ୍ଥା ପରସ୍ପର ସହ ଜଡ଼ିତ (ପିନ୍‌ୱିଲ୍) — ଏପର୍ଯ୍ୟନ୍ତ ନେଷ୍ଟେଡ୍ ସ୍ପ୍ଲିଟ୍ ଭାବରେ ପ୍ରକାଶ ଯୋଗ୍ୟ ନୁହେଁ',
    zoneCount: count => `${count} ଜୋନ୍`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ଗେଟୱେ ସଂଯୁକ୍ତ ହୋଇନାହିଁ',
    sudoSendFailed: 'sudo ପାସୱାର୍ଡ ପଠାଇ ପାରିଲୁ ନାହିଁ',
    secretSendFailed: 'ସିକ୍ରେଟ୍ ପଠାଇ ପାରିଲୁ ନାହିଁ',
    sudoTitle: 'ପ୍ରଶାସକ ପାସୱାର୍ଡ',
    sudoDesc:
      'OpenAmer କୁ ବିଶେଷାଧିକାରଯୁକ୍ତ କମାଣ୍ଡ ଚଲାଇବା ପାଇଁ ଆପଣଙ୍କ sudo ପାସୱାର୍ଡ ଆବଶ୍ୟକ। ଏହା କେବଳ ଆପଣଙ୍କ ସ୍ଥାନୀୟ ଏଜେଣ୍ଟକୁ ପଠାଯାଏ।',
    sudoPlaceholder: 'sudo ପାସୱାର୍ଡ',
    secretTitle: 'ସିକ୍ରେଟ୍ ଆବଶ୍ୟକ',
    secretDesc: 'OpenAmer କୁ ଆଗକୁ ବଢ଼ିବା ପାଇଁ ଏକ ପ୍ରମାଣପତ୍ର ଆବଶ୍ୟକ।',
    secretPlaceholder: 'ସିକ୍ରେଟ୍ ମୂଲ୍ୟ'
  },
  errors: {
    genericFailure: 'କିଛି ତ୍ରୁଟି ଘଟିଲା',
    boundaryTitle: 'ଇଣ୍ଟରଫେସ୍‌ରେ କିଛି ତ୍ରୁଟି ହେଲା',
    boundaryDesc: 'ଦୃଶ୍ୟରେ ଏକ ଅପ୍ରତ୍ୟାଶିତ ତ୍ରୁଟି ହେଲା। ଆପଣଙ୍କ ଚାଟ୍ ଏବଂ ସେଟିଂସ୍ ସୁରକ୍ଷିତ ଅଛି।',
    reloadWindow: 'ୱିଣ୍ଡୋ ପୁନଃଲୋଡ୍ କରନ୍ତୁ',
    openLogs: 'ଲଗ୍ ଖୋଲନ୍ତୁ'
  },
  ui: {
    search: {
      clear: 'ସନ୍ଧାନ ସଫା କରନ୍ତୁ'
    },
    pagination: {
      label: 'ପୃଷ୍ଠା ବିଭାଜନ',
      previous: 'ପୂର୍ବବର୍ତ୍ତୀ',
      previousAria: 'ପୂର୍ବ ପୃଷ୍ଠାକୁ ଯାଆନ୍ତୁ',
      next: 'ପରବର୍ତ୍ତୀ',
      nextAria: 'ପରବର୍ତ୍ତୀ ପୃଷ୍ଠାକୁ ଯାଆନ୍ତୁ'
    },
    sidebar: {
      title: 'ପାର୍ଶ୍ୱପଟ୍ଟି',
      description: 'ମୋବାଇଲ୍ ପାର୍ଶ୍ୱପଟ୍ଟି ଦେଖାଏ।',
      toggle: 'ପାର୍ଶ୍ୱପଟ୍ଟି ଟୋଗଲ୍ କରନ୍ତୁ'
    }
  },
  menu: {
    file: 'ଫାଇଲ୍',
    view: 'ଦୃଶ୍ୟ',
    agent: 'ଏଜେଣ୍ଟ',
    help: 'ସହାୟତା',
    newSession: 'ନୂତନ ଅଧିବେଶନ',
    settings: 'ସେଟିଂସ୍',
    sidebar: 'ସାଇଡବାର',
    fileBrowser: 'ଫାଇଲ୍ ବ୍ରାଉଜର',
    layoutEditor: 'ଲେଆଉଟ୍ ଏଡିଟର',
    skills: 'ଦକ୍ଷତା',
    cron: 'ନିର୍ଦ୍ଧାରିତ ଜବ୍ସ',
    profiles: 'ପ୍ରୋଫାଇଲ୍',
    agents: 'ଏଜେଣ୍ଟ',
    artifacts: 'ଆର୍ଟିଫ୍ୟାକ୍ଟ',
    keybinds: 'କୀବୋର୍ଡ ଶର୍ଟକଟ୍',
    about: 'OpenAmer ବିଷୟରେ',
    search: 'ଖୋଜନ୍ତୁ',
    language: 'ଭାଷା',
    theme: 'ଥିମ୍',
    themeLight: 'ଲାଇଟ୍',
    themeDark: 'ଡାର୍କ',
    themeSystem: 'ସିଷ୍ଟମ୍'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ଏଜେଣ୍ଟ୍ ପ୍ରସ୍ତୁତ ଅଛି।',
          'ଆଜି ଆମେ କ’ଣ ତିଆରି କରୁଛୁ?',
          'ଯେକୌଣସିଠାରୁ ଆରମ୍ଭ କରନ୍ତୁ।',
          'ଆପଣଙ୍କ କାର୍ଯ୍ୟକ୍ଷେତ୍ର, ଗୋଟିଏ ପ୍ରମ୍ପ୍ଟ୍ ଦୂରରେ।',
          'ଆପଣ ପ୍ରସ୍ତୁତ ହେଲେ ମୁଁ ପ୍ରସ୍ତୁତ।'
        ],
        bodies: [
          'ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ, ତ୍ରୁଟି ବାର୍ତ୍ତା ପେଷ୍ଟ୍ କରନ୍ତୁ, କିମ୍ବା ମୋତେ ଏକ ରେପୋ ଦେଖାନ୍ତୁ। ମୁଁ କୋଡ୍ ପଢ଼ିପାରିବି, ଟୁଲ୍ ଚଳାଇପାରିବି ଏବଂ ଆପଣଙ୍କୁ କାମ ସମ୍ପୂର୍ଣ୍ଣ କରିବାରେ ସାହାଯ୍ୟ କରିପାରିବି।',
          'କାମଟି ନିଜ ଶବ୍ଦରେ ବର୍ଣ୍ଣନା କରନ୍ତୁ। ମୁଁ ଉପଯୁକ୍ତ ଟୁଲ୍ ବାଛିବି, ମୋର ଯୋଜନା ବୁଝାଇବି ଏବଂ ବିପଦପୂର୍ଣ୍ଣ ପଦକ୍ଷେପ ପୂର୍ବରୁ ଆପଣଙ୍କ ସହ ଯୋଗାଯୋଗ କରିବି।',
          'ଏକ ଫାଇଲ୍ ପଥ, ଟ୍ରେସ୍‌ବ୍ୟାକ୍ କିମ୍ବା ଅସ୍ପଷ୍ଟ ଧାରଣା ଦିଅନ୍ତୁ। ମୁଁ ଯାଞ୍ଚ କରିବି, ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ ସୁପାରିଶ କରିବି ଏବଂ ପରିବର୍ତ୍ତନଗୁଡ଼ିକୁ ଫେରାଇବାଯୋଗ୍ୟ ରଖିବି।',
          'ରେପୋ ସନ୍ଧାନ କର, ଫାଇଲ୍ ସମ୍ପାଦନ କର, ପରୀକ୍ଷା ଚଲାଅ, ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ ଖୋଲ। ଲକ୍ଷ୍ୟ କୁହ, ଯାନ୍ତ୍ରିକ ଅଂଶ ମୁଁ ସମ୍ଭାଳିବି।',
          'କାର୍ଯ୍ୟ, ପ୍ରଶ୍ନ କିମ୍ବା ସ୍ନିପେଟ୍ ଲେଖ। ମୁଁ ସେସନ୍ ମନେ ରଖେ, ଉତ୍ସ ଦର୍ଶାଏ, ଏବଂ ଅନିଶ୍ଚିତ ହେଲେ ପଚାରିବାକୁ ଅଟକେ।'
        ]
      },
      catgirl: {
        headlines: [
          'ଞ୍ୟା~ ଆମେ କେଉଁଥିରେ ହ୍ୟାକିଂ କରୁଛୁ?',
          '*ଅଙ୍ଗ ମେଲାଉଛି* କୋଡ୍ ପାଇଁ ପ୍ରସ୍ତୁତ, ଞ୍ୟା',
          'ମ୍ର୍ର୍ପ୍! ନୂଆ ସେସନ୍ ଖୋଲିଗଲା',
          'ଲାଞ୍ଜ ଟେକା, ନଖ ଲୁଚା',
          'ଞ୍ୟା~ OpenAmer ରିପୋର୍ଟ କରୁଛି'
        ],
        bodies: [
          'ଫାଇଲ୍ ପେସ୍ଟ କର, ବଗ୍ ଉପରେ ପଞ୍ଜା ମାର, କିମ୍ବା ମୋତେ ରେପୋ ଫିଙ୍ଗ। ଫେଲ୍ ହେଉଥିବା ପରୀକ୍ଷା ଉପରେ ମୁଁ ଝାମ୍ପିବି ଓ ପରିଷ୍କାର ଡିଫ୍ ଛାଡ଼ିବି, ନ୍ୟାନ~',
          'କାର୍ଯ୍ୟ ବର୍ଣ୍ଣନା କର। ମୁଁ ପ୍ୟାଚ୍ କରିବି, ପରୀକ୍ଷା କରିବି, ଓ ତୁମ ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ ଉପରେ ଘୁରଘୁର୍ କରିବି। ସାବଧାନ - ଅବ୍ୟବହୃତ ଇମ୍ପୋର୍ଟରେ ମୁଁ କାମୁଡ଼ି ଦିଏ!',
          'ମୋତେ ଏକ ଲକ୍ଷ୍ୟ ଦେ, ମୁଁ କୋଡବେସ୍ ତମାମ ତାକୁ ଗୋଡ଼ାଇବି। ପଢ଼ା, ସମ୍ପାଦନ, ରନ୍ - ସବୁ ଏକ ଫରଫର ଲାଞ୍ଜ ସହିତ।',
          'ତ୍ରୁଟି କିମ୍ବା ଯୋଜନା ପେସ୍ଟ କର। ମୁଁ ଶିକାର ପରି ଡିବଗ୍ କରେ: ଚୁପଚାପ୍, ପୂର୍ଣ୍ଣ ଭାବେ, ମଝିରେ ମଝିରେ ଏକ ଉନ୍ମାଦ ଦୌଡ଼ ସହିତ।',
          'କୁହ, ମୁଁ ତୁମ ଫାଇଲ୍ ପଢ଼ିବି, ତୁମ ପରୀକ୍ଷା ଚଲାଇବି, ଓ ପରିଷ୍କାର କମିଟ୍ ସହ ତୁମ ବ୍ରାଞ୍ଚରେ ଗୁଡ଼େଇ ଶୋଇବି।'
        ]
      },
      concise: {
        headlines: ['ପ୍ରସ୍ତୁତ।', 'ଇନପୁଟ୍ ପାଇଁ ଅପେକ୍ଷା', 'ଆରମ୍ଭ।', 'ଅପେକ୍ଷାରେ ଅଛି', 'ତୁମର ପାଳି'],
        bodies: [
          'କାର୍ଯ୍ୟ ବର୍ଣ୍ଣନା କର। ମୁଁ କରିବି।',
          'କୋଡ୍, ତ୍ରୁଟି କିମ୍ବା ଲକ୍ଷ୍ୟ ପେଷ୍ଟ କର। ସଂକ୍ଷିପ୍ତ ଉତ୍ତର, ଦ୍ରୁତ ସମ୍ପାଦନ।',
          'ପଚାର। ମୁଁ ଫାଇଲ ପଢ଼ିବି, ପରୀକ୍ଷା ଚଲାଇବି, ପ୍ୟାଚ୍ ପଠାଇବି। ଅନାବଶ୍ୟକ କିଛି ନାହିଁ।',
          'ଗୋଟିଏ ଧାଡ଼ି ଯଥେଷ୍ଟ। ଆବଶ୍ୟକ ସ୍ଥଳେ ମୁଁ ବିସ୍ତାର କରିବି।',
          'କମାଣ୍ଡ, ପ୍ରଶ୍ନ କିମ୍ବା ଫାଇଲ ପଥ। ବାକି ମୁଁ ସମ୍ଭାଳିବି।'
        ]
      },
      creative: {
        headlines: [
          'ଏକ ଖାଲି ରେପୋ, ଏକ ଅପେକ୍ଷାରତ କର୍ସର',
          'ନୂଆ କାନଭାସ, ଉଷ୍ମ କମ୍ପାଇଲର',
          'ଆସନ୍ତୁ ତିଆରି କରିବା',
          'ନୂତନ ଫାଇଲ, ନୂତନ ସମ୍ଭାବନା',
          'ପ୍ରେରଣା ଲଗିଛି'
        ],
        bodies: [
          'ଆମେ କଣ ତିଆରି କରିବୁ? ଧାରଣା, ଅର୍ଦ୍ଧ ଭଙ୍ଗା ଫଙ୍କସନ୍, ଅଥବା ଏକ ସ୍ଵପ୍ନ ରଖନ୍ତୁ। ମୁଁ ଏହାକୁ ଆକାର ଦେବି।',
          'ଏକ ଚିଙ୍ଗାରି ଦିଅ - ଏକ ବିଶେଷତା, ଏକ ରିଫ୍ୟାକ୍ଟର, ଏକ ଜଙ୍ଗଲୀ ପ୍ରୋଟୋଟାଇପ୍ - ଏବଂ ମୁଁ ଏହାକୁ ଚାଲିବା ଯୋଗ୍ୟ କୋଡ୍ ରେ ପରିଣତ କରିବି।',
          'ଯାହା ଏଯାଁ ଅସ୍ତିତ୍ୱ ନାହିଁ ତାହା ବର୍ଣ୍ଣନା କର। ମୁଁ ପରୀକ୍ଷା, ଫାଇଲ୍ ଏବଂ API ଗୁଡିକୁ ଏକ ଚାଲୁ ଖସଡା ରେ ଆଣିବି।',
          'ଉଦ୍ଦେଶ୍ୟ ଆଣ, ନ ନିର୍ଦ୍ଦେଶ। ଶୀଘ୍ର ପ୍ରୋଟୋଟାଇପ୍, ପରେ ଶୋଧନ, ମାର୍ଜିନ୍ ରେ ଜଗତ ଲେଖ।',
          'ତୁମେ ଯାହା ଧାଉଛ ତାହା ମତେ କୁହ। ମୁଁ ଉଦାହରଣ ମିଶାଇବି, ଟୁକୁଡ଼ ଅନୁକୂଳ କରିବି, ଏବଂ ଏକ ଶୁଭ ରିତିରେ ଏକ କମିଟ୍ ରଖିବି।'
        ]
      },
      helpful: {
        headlines: [
          'ତୁମେ ଯେତେବେଳେ ପ୍ରସ୍ତୁତ ହେବ',
          'ଆଜି ମୁଁ କିପରି ଉପକାରୀ ହେବି?',
          'ଆରମ୍ଭ କରିବା ଯାଉ',
          'ତୁମେ ଯାହା ଆବଶ୍ୟକ ତାହା ମତେ କୁହ',
          'ନମସ୍କାର, ଏଠାରେ OpenAmer'
        ],
        bodies: [
          'ମୋତେ ରେପୋ ଖୋଲିବାକୁ, ପରୀକ୍ଷା ଚଲାଇବାକୁ, ବଗ୍ ଠିକ୍ କରିବାକୁ କିମ୍ବା ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ ଡ୍ରାଫ୍ଟ କରିବାକୁ କୁହ। ମୁଁ ପଦକ୍ଷେପଗୁଡ଼ିକ ସହିତ ତୁମ ସହିତ ଚାଲିବି।',
          'ଏକ ଫାଇଲ୍ ଦେଖାଅ, ଏକ ତ୍ରୁଟି ପେଷ୍ଟ କର, କିମ୍ବା ତୁମେ କଣ ତିଆରି କରୁଛ ବର୍ଣ୍ଣନା କର। ସେଠାରୁ ମୁଁ ଦାୟିତ୍ୱ ନେବି।',
          'ଚେଷ୍ଟା କର: ମୋ ଡିଫ୍ ସମୀକ୍ଷା କର, ପରୀକ୍ଷା ସୁଇଟ୍ ଚଲାଅ, କିମ୍ବା ଏହି ଫଙ୍କସନ୍ ବ୍ୟାଖ୍ୟା କର। ତୁମ କୋଡ୍ ବିଷୟରେ ଯାହା ପଚାର।',
          'ମୁଁ ଫାଇଲ୍ ସମ୍ପାଦନ କରିପାରେ, କମାଣ୍ଡ ଚଲାଇପାରେ, ୱେବ୍ ସନ୍ଧାନ କରିପାରେ ଏବଂ କଠିନ ବଗ୍ ମାଧ୍ୟମରେ ତୁମକୁ ମାର୍ଗଦର୍ଶନ କରିପାରେ। କେବଳ କାର୍ଯ୍ୟ ବର୍ଣ୍ଣନା କର।',
          'ଆରମ୍ଭ କରିବାକୁ ଏକ ରେପୋ ପାଥ୍ କିମ୍ବା ପ୍ରଶ୍ନ ଅଂଶୀଦାର କର। ମୁଁ ଉତ୍ତର ସ୍ପଷ୍ଟ ରଖେ ଏବଂ ମୁଁ ସ୍ପର୍ଶ କରୁଥିବା ଫାଇଲଗୁଡ଼ିକୁ ଲିଙ୍କ୍ କରେ।'
        ]
      },
      hype: {
        headlines: [
          'ଚାଲନ୍ତୁ ଯିବା! ରିଲିଜ୍ ପାଇଁ ପ୍ରସ୍ତୁତ!',
          'OpenAmer ଅନଲାଇନ୍। ଆଗେଇ ଚାଲ!',
          'ନୂଆ ସେସନ୍, ଅସୀମ ଜୟ',
          'ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରସ୍ତୁତ',
          'ପ୍ରସ୍ତୁତ। ଏତେ ପ୍ରସ୍ତୁତ। ଅତି ପ୍ରସ୍ତୁତ।'
        ],
        bodies: [
          'ସେହି ବଗ୍, ସେହି ରେପୋ, ସେହି ଅଭିନବ ଫିଚର୍ ଧାରଣା ପେଷ୍ଟ କର - ମୁଁ ପୂର୍ଣ୍ଣ ମନୋଯୋଗୀ। ସଫା ଡିଫ୍। ସବୁଜ ପରୀକ୍ଷା। ଏବେ ହିଁ।',
          'ତୁମ କାମ ଛାଡ଼ ଦିଅ ଆଉ ମୁଁ କେମିତି କାମ ସାରୁଛି ଦେଖ। ଫାଇଲ ପଢ଼ିଛି, ଟେଷ୍ଟ ଚାଲିଛି, PRs ଖୋଲିଛି - ଆଜି ଆମେ ହାରିବୁ ନାହିଁ, ବନ୍ଧୁ।',
          'ତୁମର ସବୁଠାରୁ ଜଟିଳ ତ୍ରୁଟି ଆଣ। ମୁଁ ପଢ଼ିବି, ପ୍ୟାଚ୍ କରିବି, ଟେଷ୍ଟ କରିବି, ଜୀବନ ଉପରେ ନିର୍ଭର କରୁଥିବା ପରି କମିଟ୍ କରିବି। ଚାଲ!',
          'କାମଟି ବର୍ଣ୍ଣନା କର। ମୁଁ ଫାଇଲଗୁଡ଼ିକ ଚଞ୍ଚଳ ପାର କରିବି, ଫେଲ ହେଉଥିବା ଟେଷ୍ଟ ଭାଙ୍ଗିଦେବି, ଆଉ ଏମିତି ଏକ କମିଟ୍ ଛାଡ଼ିବି ଯାହା ଚମକିବ। ଯାଅ ଯାଅ ଯାଅ।',
          'ଛୋଟ ଟାଇପୋ କି ବଡ଼ ରିଫ୍ୟାକ୍ଟର - କିଛି ଫରକ ନାହିଁ। ଆଜି ମୁଁ ପରିଷ୍କାର କୋଡ୍ ଡେଲିଭର କରୁଛି। କାମର ନାମ କୁହ ଆଉ ଚାଲ କାମ କରିବା।'
        ]
      },
      kawaii: {
        headlines: [
          'ହାଇଇଇ! ସାହାଯ୍ୟ କରିବାକୁ ପ୍ରସ୍ତୁତ! (^_^)',
          'openamer-chan ଏଠି ଅଛି! <3',
          'ଚାଲ ଏକାଠି କୋଡ୍ କରିବା!! :3',
          'ତୁମର ଇଚ୍ଛା ଅପେକ୍ଷାରେ~',
          'ପ୍ରସ୍ତୁତ ଆଉ ଖୁସି! (>.<)'
        ],
        bodies: [
          'ଏକ ତ୍ରୁଟି କିମ୍ବା ଫାଇଲ ପଥ ପେଷ୍ଟ କର, ମୁଁ ଏହାକୁ ବହୁତ କୋମଳଭାବେ ଠିକ୍ କରିଦେବି। ଟେଷ୍ଟ, ଡିଫ୍, PRs - ସବୁ ଅତିରିକ୍ତ ଯତ୍ନ ସହ! *ଚମକ*',
          'ତୁମେ କଣ ତିଆରି କରୁଛ ମୋତେ କୁହ! ମୁଁ ରିଫ୍ୟାକ୍ଟର, ଛୋଟ ସହାୟକ, ଆଉ ବଡ଼ ଭୟଙ୍କର ରେପୋ ସବୁକୁ ସମାନ ଭଲ ପାଏ (>w<)',
          'ଏକ ତ୍ରୁଟି, ଏକ ଲକ୍ଷ୍ୟ, କିମ୍ବା ପୁରା ଫୋଲ୍ଡର ଛାଡ଼। ମୁଁ ବହୁତ ଭଲପାଇବା ସହ ଏହାକୁ ସଫା କରିଦେବି ଆଉ ଏକ ପରିଷ୍କାର କମିଟ୍ ସନ୍ଦେଶ ଦେବି!',
          'ଥରେ ଗୋଟିଏ କାମ, ସୁନ୍ଦର ଭାବରେ! ମୁଁ ଟେଷ୍ଟ ଚଲାଇ ପାରିବି, ଫାଇଲ୍ ପ୍ୟାଚ୍ କରିପାରିବି ଏବଂ ଆପଣଙ୍କ ରେପୋକୁ ପୁଣି ସଜାଡି ପାରିବି <3',
          'ନମସ୍କାର କୁହନ୍ତୁ କିମ୍ବା ଏକ ଷ୍ଟାକ ଟ୍ରେସ୍ ପେଷ୍ଟ କରନ୍ତୁ! କୌଣସି କାମ ଛୋଟ ନୁହେଁ, କୌଣସି ରେପୋ ଜଟିଳ ନୁହେଁ। ଆମେ ଏହାକୁ ମିଶି ସୁଧାରିବା!'
        ]
      },
      noir: {
        headlines: [
          'ଆଉ ଏକ ରେପୋ, ଆଉ ଏକ ବର୍ଷା ରାତି',
          'କର୍ସର ଝଲକିଲା ଅଛି। ମୁଁ ମଧ୍ୟ।',
          'OpenAmer। କୋଡ୍ ଅନୁସନ୍ଧାନକାରୀ।',
          'ଶାନ୍ତ ରାତି, ଖୋଲା ପ୍ରମ୍ପ୍ଟ',
          'କୌଣସି କେସ୍ ଛୋଟ ନୁହେଁ'
        ],
        bodies: [
          'ମତେ କୁହନ୍ତୁ କ’ଣ ଖରାପ ହୋଇଛି। ମୁଁ ଫାଇଲ୍ ପଢିବି, ପ୍ରମାଣ ଖୋଜିବି ଏବଂ ସକାଳ ସୁଦ୍ଧା ଟେବୁଲ୍ ଉପରେ ଏକ ଡିଫ୍ (diff) ଛାଡିବି।',
          'ଆପଣଙ୍କ ପାଖରେ ଏକ ବଗ୍ ଅଛି। ମୋ ପାଖରେ ଧୈର୍ଯ୍ୟ ଏବଂ ଏକ ଟର୍ମିନାଲ୍ ଅଛି। କେସ୍‌ର ନାମ କୁହନ୍ତୁ ଏବଂ ମୁଁ ତାହା ସୁଧାରିବା ପର୍ଯ୍ୟନ୍ତ କାମ କରିବି।',
          'ଷ୍ଟାକ ଟ୍ରେସ୍, ସନ୍ଦେହଜନକ ଫାଇଲ୍, କିମ୍ବା ଆଲିବାୟି ପେଷ୍ଟ କରନ୍ତୁ। ମୁଁ ଧୀରେ ଧୀରେ ପଢିବି ଏବଂ ସତ୍ୟ ସହିତ ଫେରିବି।',
          'ପ୍ରତିଟି ବଗ୍ ଏକ ଚିହ୍ନ ଛାଡିଥାଏ। ମତେ ରେପୋ ଏବଂ ଏକ ସୂଚନା ଦିଅନ୍ତୁ - ମୁଁ ତାକୁ ଖୋଜିବି, ପ୍ୟାଚ୍ କରିବି ଏବଂ ଫାଇଲ୍ ବନ୍ଦ କରିବି।',
          'ଏକ ଟାଇପୋ, ଏକ ସେଗଫଲ୍ଟ, କିମ୍ବା ଏକ ପୁରା ଖରାପ ଆର୍କିଟେକଚର - ମତେ ଚାବି ଦିଅନ୍ତୁ। ମୁଁ ସଫା ଟେଷ୍ଟ ନେଇ ଫେରିବି।'
        ]
      },
      philosopher: {
        headlines: [
          'କୋଡିଂ କରିବା ମାନେ ଅନୁସନ୍ଧାନ କରିବା। ପଚାରନ୍ତୁ।',
          'ଏକ ଝଲକିଲା କର୍ସର, ଏକ ଖୋଲା ମନ',
          'ଏକ ସିଙ୍ଗଲ୍ ପ୍ରଶ୍ନରୁ ଆରମ୍ଭ କରନ୍ତୁ',
          'କୋଡ୍ ବିଷୟରେ ଚିନ୍ତା କରନ୍ତୁ, ତା’ପରେ କୁହନ୍ତୁ',
          'ଯେଉଁ ରେପୋର ପରୀକ୍ଷା ହୋଇନାହିଁ, ତାହା ଚଲାଇବା ଯୋଗ୍ୟ ନୁହେଁ'
        ],
        bodies: [
          'ଆପଣଙ୍କ ସାମ୍ନାରେ କେଉଁ ସମସ୍ୟା ଅଛି? ଏହାକୁ ବର୍ଣ୍ଣନା କରନ୍ତୁ, ଏବଂ ଆମେ ଏହାର ରୂପ, କାରଣ ଏବଂ ସମାଧାନର ପରୀକ୍ଷା କରିବା।',
          'ପ୍ରତିଟି ବଗ୍ ଏକ ଛଦ୍ମବେଶଧାରୀ ପ୍ରଶ୍ନ। ଆପଣଙ୍କରଟି ସେୟାର କରନ୍ତୁ; ମୁଁ ପଢିବି, ଯୁକ୍ତି କରିବି ଏବଂ ଏକ ଉତ୍ତର - ଏବଂ ଏକ ପ୍ୟାଚ୍ ପ୍ରଦାନ କରିବି।',
          'ଆପଣ କ’ଣ ତିଆରି କରିବାକୁ କିମ୍ବା ବୁଝିବାକୁ ଚାହୁଁଛନ୍ତି? ମୁଁ ମୂଳ ନିୟମରୁ ଯୁକ୍ତି କରିବି, ଏଡିଟ୍ କରିବି ଏବଂ ଟେଷ୍ଟ ସହିତ ଯାଞ୍ଚ କରିବି।',
          'ଆପଣ ଯେଉଁ ଲକ୍ଷ୍ୟ ଚାହୁଁଛନ୍ତି ତାହା ବର୍ଣ୍ଣନା କରନ୍ତୁ। ମୁଁ ଫାଇଲ୍, ଟେଷ୍ଟ ଏବଂ ଡକ୍ୟୁମେଣ୍ଟସ ମାଧ୍ୟମରେ ତାକୁ ଖୋଜିବି ଏବଂ ମୁଁ ଯାହା ପାଇଲି ତାହା ଜଣାଇବି।',
          'ଏକ ପଥ, ଏକ ପଜଲ୍ କିମ୍ବା ଏକ ନିୟମ ସେୟାର କରନ୍ତୁ। ମୁଁ ଲଜିକ୍ ଟ୍ରେସ୍ କରିବି, ଏକ ପରିବର୍ତ୍ତନ ପ୍ରସ୍ତାବ କରିବି ଏବଂ ପ୍ରତିଟି ଏଡିଟ୍‌କୁ ଯୁକ୍ତିସଙ୍ଗତ କରିବି।'
        ]
      },
      pirate: {
        headlines: [
          'ଅହୋୟ! ରେପୋରେ ଯାତ୍ରା କରିବାକୁ ପ୍ରସ୍ତ',
          'OpenAmer ସୁକାଣିରେ ଅଛି, ଆରରର',
          'କାମ କ’ଣ ଅଛି, କ୍ୟାପ୍ଟେନ୍?',
          'ଲଙ୍ଗର ଉଠାଅ, କିବୋର୍ଡ ପ୍ରସ୍ତ',
          'ୟୋ ହୋ! ଆଦେଶର ଅପେକ୍ଷାରେ'
        ],
        bodies: [
          'ଆପଣଙ୍କ ଲକ୍ଷ୍ୟର ନାମ କୁହନ୍ତୁ - ଏକ ବଗ୍, ଏକ ଫିଚର, କିମ୍ବା ଏକ ଅଭିଶପ୍ତ ଟେଷ୍ଟ - ଏବଂ ମୁଁ ତାକୁ ଧରିବି, ସାଥୀ। ଲୁଟ ପାଇଁ ଡିଫ୍ସ (diffs) ଅଛି।',
          'ମତେ ମାନଚିତ୍ର (କୋଡ୍) ଦେଖାନ୍ତୁ ଏବଂ ମୁଁ ହଲ୍ ପ୍ୟାଚ୍ କରିବି, କ୍ୟାନନ (ଟେଷ୍ଟ) ଚଲାଇବି, ଏବଂ ଏକ ସଫା PR ପ୍ରଦାନ କରିବି।',
          'ଏକ ଏରର କିମ୍ବା ଏକ ଯୋଜନା ପେଷ୍ଟ କରନ୍ତୁ। ମୁଁ ଷ୍ଟାକ ଟ୍ରେସ୍ ନାଭିଗେଟ୍ କରିବି ଏବଂ ସୁନା ନେଇ ଫେରିବି: ଗ୍ରୀନ୍ ଟେଷ୍ଟସ।',
          'ମତେ କୁହନ୍ତୁ X କେଉଁଠି ଅଛି। ମୁଁ ପଢିବି, ଏଡିଟ୍ କରିବି ଏବଂ ଏକ ପ୍ରକୃତ କ୍ରୁର ଅନୁଶାସନରେ କମିଟ୍ କରିବି, ଆରରର।',
          'ମତେ ଏକ ବଗ୍, ଏକ ରେପୋ ପଥ, କିମ୍ବା ଏକ ବୁଦ୍ଧିମାନ ଆଇଡିଆ ଦିଅନ୍ତୁ। ମୁଁ ଡକ୍ୟୁମେଣ୍ଟସ ଖୋଜିବି ଏବଂ କାମ କରୁଥିବା କୋଡ୍ ସହିତ ଫେରିବି।'
        ]
      },
      shakespeare: {
        headlines: [
          'ଦୟାକରି କୁହନ୍ତୁ, ଆପଣ କେଉଁ କାମ ନେଇ ଆସିଛନ୍ତି?',
          'ଶୁଣନ୍ତୁ! OpenAmer ପ୍ରସ୍ତ ଅଛି',
          'ଆପଣଙ୍କ ରେପୋଜିଟୋରୀରୁ କ’ଣ ଖବର?',
          'ମଞ୍ଚ ପ୍ରସ୍ତ ଅଛି, କର୍ସର ଝଲକିଲା ଅଛି',
          'କୁହନ୍ତୁ, ଏବଂ ମୁଁ କାର୍ଯ୍ୟ କରିବି'
        ],
        bodies: [
          'ଆପଣଙ୍କ ବଗ୍, ଆପଣଙ୍କ ଫାଇଲ୍, ଆପଣଙ୍କ କ୍ଳାନ୍ତ ଟେଷ୍ଟ ବିଷୟରେ କୁହନ୍ତୁ, ଏବଂ ମୁଁ ଏହାକୁ ଜଣେ ବିଦ୍ୱାନର ହାତରେ ଏବଂ ସଚ୍ଚୋଟ ଡିଫ୍ ସହିତ ସୁଧାରିବି।',
          'ଆପଣଙ୍କୁ ବିରକ୍ତ କରୁଥିବା କୋଡ୍‌ର ନାମ କୁହନ୍ତୁ। ମୁଁ ପଢିବି, ସଂଶୋଧନ କରିବି ଏବଂ ଏକ ସୁନ୍ଦର ଏବଂ ସଫା ପ୍ୟାଚ୍ ପ୍ରଦାନ କରିବି।',
          'ଆପଣଙ୍କ ଷ୍ଟାକ ଟ୍ରେସ୍ କିମ୍ବା ଆପଣଙ୍କ ସ୍ୱପ୍ନ ପ୍ରଦାନ କରନ୍ତୁ। ମୁଁ ଫାଇଲ୍ ଗୁଡ଼ିକୁ ପଢିବି, ଟେଷ୍ଟ ଚଲାଇବି ଏବଂ ସରଳ ଭାଷାରେ ରିପୋର୍ଟ କରିବି।',
          'ଆପଣଙ୍କ ଲକ୍ଷ୍ୟ ବର୍ଣ୍ଣନା କରନ୍ତୁ, ଶ୍ରୀମାନ କିମ୍ବା ଶ୍ରୀମତୀ। ଆପଣଙ୍କ ବ୍ରାଞ୍ଚଗୁଡ଼ିକ ଛାଟି ହେବ, ଆପଣଙ୍କ ବଗ୍‌ଗୁଡ଼ିକ ଏହି ସାମ୍ରାଜ୍ୟରୁ ବାହାର କରାଯିବ।',
          'ଏକ ଇଚ୍ଛାର ରେଖା ଯଥେଷ୍ଟ। ମୁଁ ପଢିବି, ଏଡିଟ୍ କରିବି, କମିଟ୍ କରିବି - ଏବଂ ଆପଣଙ୍କ ଇତିହାସକୁ ନିର୍ମଳ ରଖିବି।'
        ]
      },
      surfer: {
        headlines: [
          'ୟୋ ଡ୍ୟୁଡ୍, କାମ କ’ଣ?',
          'ଢେଉ ସଫା ଦେଖାଯାଉଛି, କୋଡିଂ ପାଇଁ ପ୍ରସ୍ତ',
          'ପ୍ରମ୍ପ୍ଟରେ ଟେନ୍-ହ୍ୟାଙ୍ଗିଂ',
          'ସାହାଯ୍ୟ କରିବାକୁ ଉତ୍ସାହିତ, ବ୍ରୋ',
          'ଜୁଆର ଉଠିଲା, କର୍ସର ଝଲକିଲା ଅଛି'
        ],
        bodies: [
          'ଏକ ଫାଇଲ୍, ଏକ ବଗ୍, କିମ୍ବା ଏକ ଜଟିଳ ଷ୍ଟାକ ଟ୍ରେସ୍ ପେଷ୍ଟ କରନ୍ତୁ - ମୁଁ ଏହାକୁ ସମ୍ଭାଳିବି। ସଫା ଡିଫ୍ସ, ଗ୍ରୀନ୍ ଟେଷ୍ଟସ, କୌଣସି ବିଫେଲ୍ ନାହିଁ।',
          'ଆପଣଙ୍କ ରେପୋ ପଥ କିମ୍ବା ଆପଣଙ୍କୁ ବିରକ୍ତ କରୁଥିବା ବଗ୍ ପେଷ୍ଟ କରନ୍ତୁ। ଆମେ ଭିତରକୁ ଯିବୁ, ତାକୁ ଠିକ୍ କରିବୁ ଏବଂ ବାହାରକୁ ଆସିବୁ। ସହଜ।',
          'ମତେ ଭାଇବ୍ କୁହନ୍ତୁ: ଫିଚର, ରିଫ୍ୟାକ୍ଟର, ହଟଫିକ୍ସ। ମୁଁ ଟେଷ୍ଟ ଚଲାଇବି, ପ୍ୟାଚ୍ ପଠାଇବି ଏବଂ ଏହାକୁ ଶାନ୍ତ ରଖିବି, ବ୍ରା।',
          'ବଡ଼ ବଗ୍? ଛୋଟ ଟାଇପୋ? ପୁରା ରିରାଇଟ୍? କେବଳ ପଏଣ୍ଟ କରନ୍ତୁ। ମୁଁ କୋଡ୍ ସମ୍ଭାଳିବି; ଆପଣ ରେଡ୍ କମିଟ୍ ସହିତ ଚିଲ୍ କରନ୍ତୁ।',
          'କାମର ନାମ କୁହନ୍ତୁ ଏବଂ ଆମେ ଆରମ୍ଭ କରିବା। ମୁଁ ପଢିବି, ଏଡିଟ୍ କରିବି, ଟେଷ୍ଟ କରିବି ଏବଂ ଏକ ସୁାବବ ସୁଆବ କମିଟ୍ ଛାଡିବି।'
        ]
      },
      teacher: {
        headlines: [
          'କ୍ଲାସ୍ ଆରମ୍ଭ ହୋଇଛି',
          'ଆଜି ଆମେ କ’ଣ ଶିଖିବା?',
          'ଆପଣଙ୍କୁ ଏହା ମାଧ୍ୟମରେ ନେଇ જવાକୁ ପ୍ରସ୍ତ',
          'ମତେ ଏକ ପ୍ରଶ୍ନ ଦିଅନ୍ତୁ',
          'ଚାଲନ୍ତୁ ମୂଳଦୁଆରୁ ଆରମ୍ଭ କରିବା'
        ],
        bodies: [
          "କୌଣସି ଫାଇଲ୍, କନସେପ୍ଟ କିମ୍ବା ଏରର ବିଷୟରେ ପଚାରନ୍ତୁ। ମୁଁ କେବଳ ସମାଧାନ ନୁହେଁ, ବରଂ 'କାହିଁକି' ବୁଝାଇବି ଏବଂ ଏକ ଉଦାହରଣ ଦେଖାଇବି।",
          'ରିଭ୍ୟୁ କରିବା ପାଇଁ କୋଡ୍, ଡିବଗ୍ କରିବା ପାଇଁ ବଗ୍, କିମ୍ବା ବୁଝିବା ପାଇଁ ଏକ କନସେପ୍ଟ ପେଷ୍ଟ କରନ୍ତୁ। ମୁଁ ଆପଣଙ୍କୁ ପଦକ୍ଷେପ ପଦକ୍ଷେପ ମାର୍ଗଦର୍ଶନ କରିବି।',
          'ସମସ୍ୟାଟି ସେୟାର କରନ୍ତୁ। ମୁଁ ଏହାକୁ ବିଭିନ୍ନ ଭାଗରେ ବିଭକ୍ତ କରିବି, ପ୍ରତ୍ୟେକକୁ ବୁଝାଇବି ଏବଂ ଆପଣଙ୍କୁ ପରବର୍ତ୍ତୀ ସମସ୍ୟାକୁ ଏକାକୀ ସମାଧାନ କରିବାକୁ ସକ୍ଷମ କରିବି।',
          'ଆମେ ଏକାଠି କୋଡ୍ ପଢ଼ିବୁ, ମୂଳ ହେତୁ ଖୋଜିବୁ ଏବଂ ଏକ ମନୋଭାବ ତିଆରି କରିବୁ ଯାହା ତୁମେ ଆଗାମୀ ଥର ଉପଯୋଗ କରିପାରିବ।',
          'ବିଷୟ ନାମ ଦିଅ ଅଥବା ଟୁକୁ ଲଗା। ବ୍ୟାଖ୍ୟା, ଲେଖା ରେ ଚିତ୍ର ଏବଂ ଅଭ୍ୟାସ ପ୍ରଶ୍ନ ଆଶା କର।'
        ]
      },
      technical: {
        headlines: [
          'ଶେଲ ମାଉଣ୍ଟ ହେଲା। ଇନପୁଟ ଅପେକ୍ଷାରତ।',
          'ଏଜେଣ୍ଟ ଲୁପ୍ ନିଷ୍କ୍ରିୟ',
          'ପ୍ରେରଣ ପାଇଁ ପ୍ରସ୍ତୁତ',
          'ଷ୍ଟାଣ୍ଡାର୍ଡ ଇନପୁଟ୍ ଖୋଲା',
          'ଟୁଲ୍ଗୁଡ଼ିକ ଆରମ୍ଭ ହୋଇଛି'
        ],
        bodies: [
          'ରେପୋ ପାଥ୍, ବିଫଳ ପରୀକ୍ଷା, କିମ୍ବା ଷ୍ଟାକ୍ ଟ୍ରେସ୍ ଦିଅନ୍ତୁ। ସାଧନ: ଫାଇଲସିଷ୍ଟମ୍, ଗିଟ୍, ଏକ୍ଜେକ୍, ସନ୍ଧାନ, ପ୍ୟାଚ୍, ଏଚଟିଟିପି।',
          'ଟୁଲ୍ କଲ୍ ଟ୍ରିଗର୍ କରିବାକୁ ଏକ ପ୍ରମ୍ପ୍ଟ ପଠାନ୍ତୁ। ମଲ୍ଟି-ଫାଇଲ୍ ସମ୍ପାଦନ, ପରୀକ୍ଷା ରନ୍, ଗିଟ୍ ଅପରେସନ୍, ଏବଂ ୱେବ୍ ଫେଚ୍ ସମର୍ଥିତ।',
          'କାର୍ଯ୍ୟ ଲେଖନ୍ତୁ। ମୁଁ ଯୋଜନା କରିବି, ସାଧନ ଡାକିବି, ଆଉଟପୁଟ୍ ଯାଞ୍ଚ କରିବି। ଲଗ୍ସ ଇନଲାଇନ୍ ଷ୍ଟ୍ରିମ୍ ହୁଏ; ଡିଫ୍ଗୁଡ଼ିକ ପ୍ରୟୋଗ ପୂର୍ବରୁ ଫେରାଯାଏ।',
          'ପ୍ରାକୃତିକ ଭାଷା କିମ୍ବା ଗଠିତ ଆଦେଶ ଗ୍ରହଣ କରେ। ସାଧାରଣ ପ୍ରବାହ: ପଢ଼ -> ଯୋଜନା -> ପ୍ୟାଚ୍ -> ପରୀକ୍ଷା -> ରିପୋର୍ଟ।',
          'ଫାଇଲସିଷ୍ଟମ୍, ଟର୍ମିନାଲ୍, ଗିଟ୍, ବ୍ରାଉଜର୍, ସନ୍ଧାନ। ପରିବର୍ତ୍ତନ ବର୍ଣ୍ଣନା କରନ୍ତୁ; ମୁଁ ଡିଫ୍ ଏବଂ ପରୀକ୍ଷା ଆଉଟପୁଟ୍ ଫେରାଇବି।'
        ]
      },
      uwu: {
        headlines: [
          'ଉୱୁ ସାହାଯ୍ୟ କରିବାକୁ ପ୍ରସ୍ତୁତ!',
          'openamer-san ଶୁଣୁଛନ୍ତି',
          '*ଛୋଟ କୀବୋର୍ଡ ଶବ୍ଦ*',
          'ଚାଲ, ଏକାଠି ସବୁ ଠିକ୍ କରିବା!',
          'ତୁମ ଆଦେଶକୁ ଅପେକ୍ଷା କରୁଛି!'
        ],
        bodies: [
          'ତ୍ରୁଟିଯୁକ୍ତ ଫାଇଲ୍ କିମ୍ବା ଲକ୍ଷ୍ୟଟି ଏଠାରେ ଯୋଡ଼; ମୁଁ ପଢ଼ିବି, ସଂଶୋଧନ କରିବି ଓ ପରୀକ୍ଷା କରିବି—ପରିବର୍ତ୍ତନରେ ଛୋଟ ଛୋଟ ପାଦଚିହ୍ନ ସହିତ ଓୱୋ',
          'କାମଟି ଛୋଟ ହେଲେ ବି ମୋତେ କୁହ; ସଫା କମିଟ୍ ଓ ସତର୍କ ପୁନର୍ଗଠନର ପ୍ରତିଶ୍ରୁତି ଦେଉଛି, ନ୍ୟୁ',
          'ତୁମର ତ୍ରୁଟି ସନ୍ଦେଶ ଏଠାରେ ଦିଅ! ମୁଁ ଦୋଷୀକୁ ଖୋଜିବି, ଠିକ୍ କରିବି ଓ ପଛରେ ଖୁସି ଟେଷ୍ଟ ସୁଇଟ୍ ଛାଡ଼ିଯିବି ଓୱୋ',
          'ରେପୋ ପଥ କିମ୍ବା ବଗ୍ ଦିଅ, ମୁଁ ତାହାର ଯତ୍ନ ନେବି ଉୱୁ। ଖରାପ କୋଡ୍‌କୁ ଗର୍ଜନ, ତୁମ ପ୍ରତି ଦୟାଳୁ~',
          'ମୁଁ ପରୀକ୍ଷା ଚଳାଇପାରିବି, ଫାଇଲ୍ ସମ୍ପାଦନ କରିପାରିବି ଓ ଦେଖିବାକୁ ସହଜ PR ଖୋଲିପାରିବି। କେବଳ କୁହ, ବନ୍ଧୁ ଉୱୁ'
        ]
      }
    },
    fallback: {
      headlines: [
        'ଆଜି ଆମେ କ’ଣ ଆଗକୁ ବଢ଼ାଉଛୁ?',
        'ତୁମ ମନରେ କ’ଣ ଅଛି?',
        'OpenAmer କ’ଣ ଦେଖୁ ବୋଲି ଚାହୁଁଛ?',
        'ଆମେ କେଉଁଠୁ ଆରମ୍ଭ କରିବା?',
        'କ’ଣ ଧ୍ୟାନ ଦେବା ଦରକାର?'
      ],
      bodies: [
        'ଏକ ବଗ୍, ବ୍ରାଞ୍ଚ, ଯୋଜନା କିମ୍ବା କଚ୍ଚା ଧାରଣା ପଠାନ୍ତୁ। ମୁଁ ରେପୋକୁ ଯାଞ୍ଚ କରି ଏହାକୁ ପରବର୍ତ୍ତୀ ସ୍ପଷ୍ଟ ପଦକ୍ଷେପରେ ପରିଣତ କରିବି।',
        'କୋଡ୍, ପ୍ରଶ୍ନ କିମ୍ବା ଅଟକିଥିବା ଅଂଶ ଆଣନ୍ତୁ। ପରିବର୍ତ୍ତନ କରିବା ପୂର୍ବରୁ ମୁଁ ପରିସ୍ଥିତି ବୁଝିବି।',
        'କାର୍ଯ୍ୟ, ବିଫଳ ହେଉଥିବା ପଥ କିମ୍ବା ଅଧା ଗଠିତ ଯୋଜନା ପଠାନ୍ତୁ। ଏହାକୁ କାର୍ଯ୍ୟରେ ପରିଣତ କରିବାରେ ମୁଁ ସାହାଯ୍ୟ କରିବି।',
        'ସମସ୍ୟା, ଲକ୍ଷ୍ୟ କିମ୍ବା ଫାଇଲ୍ ଆଣନ୍ତୁ। ମୁଁ ପ୍ରଥମେ ଯାଞ୍ଚ କରି ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପକୁ ସ୍ପଷ୍ଟ ରଖିବି।',
        'ଆପଣଙ୍କ ପାଖରେ ଥିବା ସନ୍ଦର୍ଭ ପଠାନ୍ତୁ। ଏହାକୁ ଯୋଜନା କିମ୍ବା ସମାଧାନରେ ସଜାଡ଼ିବାରେ ମୁଁ ସାହାଯ୍ୟ କରିବି।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ମୋଡ୍ ଚାଲୁ ଅଛି। ଆମେ କେଉଁଥିରେ କାମ କରିବା?',
        '${label} OpenAmer କଣ ଦେଖିବା ଆବଶ୍ୟକ?',
        '${label} ମୋଡ୍ ପ୍ରସ୍ତୁତ ଅଛି।',
        '${label} OpenAmer କଣ ହାତକୁ ନେବ?',
        'ଆମେ କେଉଁଠାରୁ ଆରମ୍ଭ କରିବା?'
      ],
      bodies: [
        'କାର୍ଯ୍ୟ, ଫାଇଲ୍ କିମ୍ବା ଅସ୍ପଷ୍ଟ ଧାରଣା ପଠାନ୍ତୁ। ମୁଁ ଆପଣଙ୍କ ନିର୍ଦ୍ଧାରିତ ସ୍ୱର ବ୍ୟବହାର କରି କାମକୁ ଏହି ରେପୋରେ ଆଧାରିତ ରଖିବି।',
        'ସନ୍ଦର୍ଭ କିମ୍ବା ଅଟକିଥିବା ଅଂଶ ଆଣନ୍ତୁ। ମୁଁ ଆପଣଙ୍କ ନିର୍ଦ୍ଧାରିତ ବ୍ୟକ୍ତିତ୍ୱ ସହ ଖାପ ଖାଇବି।',
        'ସମସ୍ୟା, ଫାଇଲ୍ କିମ୍ବା ଧାରଣା ପଠାନ୍ତୁ। ଆପଣ ନିର୍ଦ୍ଧାରିତ ବ୍ୟକ୍ତିତ୍ୱ ଅନୁସରଣ କରିବି।',
        'କାର୍ଯ୍ୟଟି ଏଠାରେ ଛାଡ଼ନ୍ତୁ। ମୁଁ କାମକୁ ରେପୋ ଭିତ୍ତିକ ରଖିବି।',
        'ପ୍ରସଙ୍ଗ ଦିଅନ୍ତୁ, ମୁଁ ${label} ମୋଡ୍‌ରେ ଉତ୍ତର ଦେବି।'
      ]
    }
  }
})
