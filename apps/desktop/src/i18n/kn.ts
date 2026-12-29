import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// kn — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const kn = defineLocale({
  common: {
    apply: 'ಯೋಜನೆ',
    back: 'ಹಿಂದೆ',
    save: 'ಸೇವ್',
    saving: 'ಸೇವಿಂಗ್…',
    cancel: 'ರದ್ದು',
    change: 'ಬದಲಾವಣೆ',
    choose: 'ಆಯ್ಕೆ',
    clear: 'ಖಾಲಿ',
    close: 'closure',
    collapse: 'closure',
    confirm: 'closure',
    connect: 'closure',
    connecting: 'closure',
    continue: 'closure',
    copied: 'closure',
    copy: 'closure',
    copyFailed: 'closure',
    delete: 'closure',
    docs: 'closure',
    done: 'closure',
    error: 'ದೋಷ',
    expand: 'ವಿಸ್ತರಿಸಿ',
    failed: 'ವಿಫಲ',
    formatJson: 'JSON ಸ್ವರೂಪಗೊಳಿಸಿ',
    free: 'ಉಚಿತ',
    loading: 'ಲೋಡಿಂಗ್…',
    notSet: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
    refresh: 'ರಿಫ್ರೆಶ್',
    remove: 'ಅಳಿಸಿ',
    replace: 'ಬದಲಾಯಿಸಿ',
    retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    run: 'ಚಲಾಯಿಸಿ',
    send: 'ಕಳುಹಿಸಿ',
    set: 'ಸೆಟ್',
    skip: 'ಬಿಟ್ಟುಬಿಡಿ',
    update: 'ನವೀಕರಿಸಿ',
    tryHint: term => `“${term}” ಪ್ರಯತ್ನಿಸಿ`,
    on: 'ಆನ್',
    off: 'ಆಫ್'
  },
  fileMenu: {
    revealFinder: 'ಫೈಂಡರ್‌ನಲ್ಲಿ ತೋರಿಸಿ',
    revealExplorer: 'ಫೈಲ್ ಎಕ್ಸ್‌ಪ್ಲೋರರ್‌ನಲ್ಲಿ ತೋರಿಸಿ',
    revealFileManager: 'ಸೇರಿರುವ ಫೋಲ್ಡರ್ ತೆರೆಯಿರಿ',
    revealInSidebar: 'ಫೈಲ್‌ಟ್ರೀನಲ್ಲಿ ತೋರಿಸಿ',
    copyPath: 'ಮಾರ್ಗವನ್ನು ನಕಲಿಸಿ',
    copyRelativePath: 'ಸಾಪೇಕ್ಷ ಮಾರ್ಗವನ್ನು ನಕಲಿಸಿ',
    rename: 'ಹೆಸರನ್ನು ಬದಲಿಸಿ…',
    delete: 'ಅಳಿಸಿ',
    renameTitle: 'ಹೆಸರನ್ನು ಬದಲಿಸಿ',
    renameLabel: 'ಹೊಸ ಹೆಸರು',
    deleteTitle: name => `${name} ಅನ್ನು ಅಳಿಸಿ?`,
    deleteBody: 'ಇದು ಕಸದ ಬುಟ್ಟಿಗೆ ಸರಿಸಲಾಗುತ್ತದೆ — ಅಲ್ಲಿ ನೀವು ಅದನ್ನು ಪುನಃಸ್ಥಾಪಿಸಬಹುದು.',
    pathCopied: 'ಮಾರ್ಗ ನಕಲಿಸಲಾಗಿದೆ'
  },
  boot: {
    ready: 'OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಸಿದ್ಧವಾಗಿದೆ',
    desktopBootFailedWithMessage: message => `ಡೆಸ್ಕ್‌ಟಾಪ್ ಬೂಟ್ ವಿಫಲವಾಗಿದೆ: ${message}`,
    steps: {
      connectingGateway: 'ಲೈವ್ ಡೆಸ್ಕ್‌ಟಾಪ್ ಗೇಟ್‌ವೇಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದೆ',
      loadingSettings: 'OpenAmer ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡುತ್ತಿದೆ',
      loadingSessions: 'ಇತ್ತೀಚಿನ ಸೆಷನ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡುತ್ತಿದೆ',
      startingDesktopConnection: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಸಂಪರ್ಕವನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತಿದೆ',
      startingOpenAmerDesktop: 'OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಪ್ರಾರಂಭಿಸುತ್ತಿದೆ…'
    },
    errors: {
      backgroundExited: 'OpenAmer ಹಿನ್ನೆಲೆ ಪ್ರಕ್ರಿಯೆ ನಿರ್ಗಮಿಸಿದೆ.',
      backgroundExitedDuringStartup: 'OpenAmer ಹಿನ್ನೆಲೆ ಪ್ರಕ್ರಿಯೆ ಪ್ರಾರಂಭಿಸುವಾಗ ನಿರ್ಗಮಿಸಿದೆ.',
      backendStopped: 'ಬ್ಯಾಕೆಂಡ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
      desktopBootFailed: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಬೂಟ್ ವಿಫಲವಾಗಿದೆ',
      gatewayConnectionLost: 'ಗೇಟ್‌ವೇಯೊಂದಿಗೆ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ',
      gatewaySignInRequired: 'ಗ್ಯಾಟ್ವೇ ಸೈನ್-ಇನ್ ಅಗತ್ಯ',
      ipcBridgeUnavailable: 'Desktop IPC bridge ಅವಲೇಬಲ್ ಇಲ್ಲ.'
    },
    failure: {
      title: 'OpenAmer ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ',
      description:
        'ಹಿನ್ನೆಲೆ ಗೇಟ್‌ವೇ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಕೆಳಗಿನ ಯಾವುದಾದರೊಂದು ರಿಕವರಿ ಹಂತಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ. ಇಲ್ಲಿ ಯಾವುದೂ ನಿಮ್ಮ ಚಾಟ್‌ಗಳು ಅಥವಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಅಳಿಸುವುದಿಲ್ಲ.',
      remoteTitle: 'ರಿಮೋಟ್ ಗ್ಯಾಟ್ವೇ ಸೈನ್-ಇನ್ ಅಗತ್ಯ',
      remoteDescription:
        'ನಿಮ್ಮ ರಿಮೋಟ್ ಗೇಟ್‌ವೇ ಸೆಷನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ಮರುಸಂಪರ್ಕಿಸಲು ಮತ್ತೊಮ್ಮೆ ಸೈನ್ ಇನ್ ಮಾಡಿ. ಇಲ್ಲಿ ಯಾವುದೂ ನಿಮ್ಮ ಚಾಟ್‌ಗಳು ಅಥವಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಅಳಿಸುವುದಿಲ್ಲ.',
      retry: 'ಪ್ರಯತ್ನಿಸಿ',
      repairInstall: 'ಸ್ಥಾಪನೆ ದುರಸ್ತಿ ಮಾಡಿ',
      useLocalGateway: 'ಸ್ಥಳೀಯ ಗೇಟ್ವೇ ಬಳಸಿ',
      gatewaySettings: 'ಗೇಟ್ವೇ ಸೆಟ್ಟಿಂಗ್ಗಳು',
      back: 'ಹಿಂದಿರು',
      openLogs: 'Logs ಅಪ್‌ಲೋಡ್',
      repairHint: 'ದುರಸ್ತಿ ಇನ್ಸ್ಟಾಲರ್ ಅನ್ನು ಮತ್ತೆ ಚಲಿಸುತ್ತದೆ ಮತ್ತು ಹೊಸ ಯಂತ್ರದಲ್ಲಿ ಕೆಲವು ನಿಮಿಷಗಳು ತೆಗೆದುಕೊಳ್ಳಬಹುದು.',
      remoteSignInHint: signInLabel =>
        `ಉಳಿತಿರುವ ರಿಮೋಟ್ ಬ್ರೌಸರ್ ಸೆಷನ್‌ನಿಂದ ಸೈನ್ ಔಟ್ ಆಗುತ್ತದೆ, ನಂತರ ${signInLabel} ಅನ್ನು ತೆರೆಯುತ್ತದೆ. ಬಂಡಲ್ ಮಾಡಿದ ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಬದಲಾಯಿಸಲು ಲೋಕಲ್ ಗೇಟ್‌ವೇ ಬಳಸಿ.`,
      signOutAndSignIn: 'ಸೈನ್ ಔಟ್ ಮತ್ತು ಸೈನ್ ಇನ್',
      remoteFailureHint:
        'Gateway URL ಮತ್ತು Gateway settings ಅಡಿಯಲ್ಲಿ sign-in ಮಾಡಿ, ಅಥವಾ local gateway ಅನ್ನು switch ಮಾಡಿ.',
      hideRecentLogs: 'ಇತ್ತೀಚಿನ ಲಾಗ್ಗಳನ್ನು ಮರೆಮಾಡಿ',
      showRecentLogs: 'ಇತ್ತೀಚಿನ ಲಾಗ್ಗಳನ್ನು ತೋರಿಸಿ',
      signedInTitle: 'ಸೈನ್ ಇನ್ ಆಗಿದೆ',
      signedInMessage: 'ರಿಮೋಟ್ ಗೇಟ್ವೇಗೆ ಮರುಸಂಪರ್ಕಿಸುತ್ತಿದೆ…',
      signInIncompleteTitle: 'ಸೈನ್-ಇನ್ ಅಪೂರ್ಣ',
      signInIncompleteMessage: 'ಪ್ರಮಾಣೀಕರಣ ಮುಗಿಯುವ ಮೊದಲು ಲಾಗಿನ್ ವಿಂಡೋ ಮುಚ್ಚಿತು',
      signInFailed: 'ಸೈನ್-ಇನ್ ವಿಫಲವಾಯಿತು',
      signInToRemoteGateway: 'ದೂರಸ್ಥ ಗೇಟ್‌ವೇಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signInWithProvider: provider => `${provider} ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ`,
      identityProvider: 'ನಿಮ್ಮ ಗುರುತಿನ ಪೂರೈಕೆದಾರ'
    }
  },
  notifications: {
    region: 'ಸೂಚನೆಗಳು',
    hide: 'ಮರೆಮಾಡಿ',
    show: 'ತೋರಿಸಿ',
    more: count => `ಇನ್ನೂ ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    clearAll: 'ಎಲ್ಲವನ್ನು ತೆರವುಗೊಳಿಸಿ',
    dismiss: 'ಸೂಚನೆಯನ್ನು ಮುಚ್ಚಿ',
    details: 'ವಿವರಗಳು',
    copyDetail: 'ವಿವರವನ್ನು ನಕಲಿಸಿ',
    copyDetailFailed: 'ಸೂಚನಾ ವಿವರವನ್ನು ನಕಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    backendOutOfDateTitle: 'ಬ್ಯಾಕೆಂಡ್ ಹಳೆಯದು',
    backendOutOfDateMessage:
      'ನಿಮ್ಮ OpenAmer ಬ್ಯಾಕೆಂಡ್ ಈ ಡೆಸ್ಕ್‌ಟಾಪ್ ನಿರ್ಮಾಣಕ್ಕಿಂತ ಹಳೆಯದು ಮತ್ತು ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡದಿರಬಹುದು. ಅವುಗಳನ್ನು ಹೊಂದಿಸಲು ನವೀಕರಿಸಿ.',
    installMethodUnsupportedTitle: 'ಬೆಂಬಲಿಸದ ಸ್ಥಾಪನಾ ವಿಧಾನ',
    updateOpenAmer: 'OpenAmer ನವೀಕರಿಸಿ',
    updateReadyTitle: 'ನವೀಕರಣ ಸಿದ್ಧ',
    updateReadyMessage: count => `${count} ಹೊಸ ಬದಲಾವಣೆ${count === 1 ? '' : 's'} ಲಭ್ಯವಿದೆ.`,
    seeWhatsNew: 'ಹೊಸದು ಏನು ಎಂದು ನೋಡಿ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ಗೆ ELEVENLABS_API_KEY ಅಗತ್ಯವಿದೆ.',
      elevenLabsRejectedKey: 'ElevenLabs API ಕೀ (401) ಅನ್ನು ನಿರಾಕರಿಸಿದೆ.',
      gatewayAuthFailed: 'ಗೇಟ್‌ವೇ ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ — ನಿಮ್ಮ API_SERVER_KEY ಪರಿಶೀಲಿಸಿ.',
      methodNotAllowed:
        'ಡೆಸ್ಕ್‌ಟಾಪ್ ಬ್ಯಾಕ್‌ಎಂಡ್ ಆ ವಿನಂತಿಯನ್ನು ನಿರಾಕರಿಸಿದೆ (405 ವಿಧಾನ ಅನುಮತಿಸಲಾಗಿಲ್ಲ). OpenAmer Desktop ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ.',
      microphonePermission: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ.',
      openaiRejectedApiKey: 'OpenAI API ಕೀ ಅನ್ನು ನಿರಾಕರಿಸಿದೆ.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API ಕೀಲಿಯನ್ನು ತಿರಸ್ಕರಿಸಿದೆ (${status} invalid_api_key).`,
      openaiTtsNeedsKey: 'OpenAI TTS ಗೆ VOICE_TOOLS_OPENAI_KEY ಅಥವಾ OPENAI_API_KEY ಅಗತ್ಯವಿದೆ.'
    },
    voice: {
      configureSpeechToText: 'ಧ್ವನಿ ಮೋಡ್ ಬಳಸಲು ಸ್ಪೀಚ್-ಟು-ಟೆಕ್ಸ್ಟ್ ಅನ್ನು ಸಂರಚಿಸಿ.',
      couldNotStartSession: 'ಧ್ವನಿ ಸೆಷನ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      microphoneAccessDenied: 'ಮೈಕ್ರೋಫೋನ್ ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ.',
      microphoneConstraintsUnsupported: 'ಈ ಸಾಧನವು ಮೈಕ್ರೋಫೋನ್ ನಿರ್ಬಂಧಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.',
      microphoneFailed: 'ಮೈಕ್ರೋಫೋನ್ ವಿಫಲವಾಗಿದೆ',
      microphoneInUse: 'ಮೈಕ್ರೋಫೋನ್ ಈಗಾಗಲೇ ಮತ್ತೊಂದು ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುತ್ತಿದೆ.',
      microphonePermissionDenied: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ.',
      microphoneStartFailed: 'ಮೈಕ್ರೋಫೋನ್ ದಾಖಲಿಸುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      microphoneUnsupported: 'ಈ ರನ್‌ಟೈಮ್ ಮೈಕ್ರೋಫೋನ್ ದಾಖಲಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.',
      noMicrophone: 'ಯಾವುದೇ ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ.',
      noSpeechDetected: 'ಯಾವುದೇ ಮಾತು ಪತ್ತೆಯಾಗಿಲ್ಲ',
      playbackFailed: 'ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್ ವಿಫಲವಾಗಿದೆ',
      recordingFailed: 'ಧ್ವನಿ ದಾಖಲಿಸುವಿಕೆ ವಿಫಲವಾಗಿದೆ',
      transcriptionFailed: 'ಧ್ವನಿ ವರ್ಣನ ವಿಫಲವಾಗಿದೆ',
      transcriptionUnavailable: 'ಧ್ವನಿ ಲಿಪ್ಯಂತರಣೆ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ',
      tryRecordingAgain: 'ಮತ್ತೆ ದಾಖಲಿಸಲು ಪ್ರಯತ್ನಿಸಿ',
      unavailable: 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ'
    },
    native: {
      approvalTitle: 'ಅನುಮೋದನೆ ಅಗತ್ಯ',
      approveAction: 'ಅನುಮೋದಿಸಿ',
      rejectAction: 'ತಿರಸ್ಕರಿಸಿ',
      inputTitle: 'ಇನ್‌ಪುಟ್ ಅಗತ್ಯ',
      inputBody: 'OpenAmer ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಕಾಯುತ್ತಿದೆ',
      turnDoneTitle: 'OpenAmer ಮುಗಿದಿದೆ',
      turnDoneBody: 'ಪ್ರತಿಕ್ರಿಯೆ ಸಿದ್ಧವಾಗಿದೆ',
      turnErrorTitle: 'ತಿರುಗು ವಿಫಲವಾಯಿತು',
      backgroundDoneTitle: 'ಹಿನ್ನೆಲೆ ಕಾರ್ಯ ಮುಗಿದಿದೆ',
      backgroundFailedTitle: 'ಹಿನ್ನೆಲೆ ಕಾರ್ಯ ವಿಫಲವಾಯಿತು',
      creditsTitle: 'ಕ್ರೆಡಿಟ್‌ಗಳು'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ಸಾಫ್ಟ್‌ವೇರ್ ರೆಂಡರಿಂಗ್ ಸಕ್ರಿಯವಾಗಿದೆ — ರಿಮೋಟ್ ಡಿಸ್‌ಪ್ಲೇ ಪತ್ತೆಯಾಗಿದೆ (${reason}). ಫ್ಲಿಕರಿಂಗ್ ಅನ್ನು ತಡೆಗಟ್ಟಲು GPU ವೇಗವರ್ಧನೆಯನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ಕ್ರೆಡಿಟ್‌ಗಳು ಮುಗಿದಿವೆ',
    titleProvider: provider => `ಕ್ರೆಡಿಟ್‌ಗಳು ಮುಗಿದಿವೆ — ${provider}`,
    fallbackMessage: 'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಕ್ರೆಡಿಟ್‌ಗಳು ಮುಗಿದಿವೆ. ಮುಂದುವರಿಯಲು ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
    openBilling: 'ಬಿಲ್ಲಿಂಗ್ ತೆರೆಯಿರಿ',
    addCredits: 'ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
    dismiss: 'ಅಡಗಿಸಿ'
  },
  titlebar: {
    hideSidebar: 'ಸೈಡ್ಬಾರ್ ಅಡಗಿಸಿ',
    showSidebar: 'ಸೈಡ್ಬಾರ್ ತೋರಿಸಿ',
    search: 'ಹುಡುಕು',
    searchTitle: 'ಸೆಷನ್, ವೀಕ್ಷಣೆ, ಕ್ರಿಯೆಗಳು ಹುಡುಕು',
    swapSidebarSides: 'ಸೈಡ್ಬಾರ್ ಬದಿಗಳನ್ನು ಬದಲಿಸಿ',
    swapSidebarSidesTitle: 'ಸೆಷನ್ ಮತ್ತು ಫೈಲ್ ಬ್ರೌಸರ್ ಬದಿಗಳನ್ನು ಬದಲಿಸಿ',
    hideRightSidebar: 'ಬಲ ಸೈಡ್ಬಾರ್ ಮರೆಮಾಡಿ',
    showRightSidebar: 'ಬಲ ಸೈಡ್ಬಾರ್ ತೋರಿಸಿ',
    muteHaptics: 'ಹ್ಯಾಪ್ಟಿಕ್ಸ್ ಮ್ಯೂಟ್',
    unmuteHaptics: 'ಹ್ಯಾಪ್ಟಿಕ್ಸ್ ಅನ್ಮ್ಯೂಟ್',
    openSettings: 'ಸೆಟ್ಟಿಂಗ್ ತೆರೆಯಿರಿ',
    openStarmap: 'ಮೆಮೊರಿ ಗ್ರಾಫ್ ತೆರೆಯಿರಿ',
    openKeybinds: 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
    layoutEditor: 'ಲೇಔಟ್ ಸಂಪಾದಕ',
    layoutEditorTitle: 'ಲೇಔಟ್ ಸಂಪಾದಕ — ⌘-ಕ್ಲಿಕ್ ಲೇಔಟ್ ಮರುಹೊಂದಿಸುತ್ತದೆ',
    minimize: 'ಚಿಕ್ಕದಾಗಿಸು',
    maximize: 'ದೊಡ್ಡದಾಗಿಸು',
    closeWindow: 'ಮುಚ್ಚು'
  },
  keybinds: {
    title: 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
    subtitle: open => `ರಿಬೈಂಡ್ ಮಾಡಲು ಶಾರ್ಟ್‌ಕಟ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ · ${open} ಈ ಪ್ಯಾನಲ್ ಅನ್ನು ಮರುತೆರೆಯುತ್ತದೆ.`,
    search: 'ಶಾರ್ಟ್‌ಕಟ್‌ಗಳನ್ನು ಹುಡುಕು…',
    rebind: 'ಮರುಬೈಂಡ್',
    reset: 'ಡೀಫಾಲ್ಟ್‌ಗೆ ಮರುಹೊಂದಿಸಿ',
    resetAll: 'ಎಲ್ಲವನ್ನು ಮರುಹೊಂದಿಸಿ',
    pressKey: 'ಒಂದು ಕೀ ಒತ್ತಿ…',
    set: 'ಸೆಟ್',
    conflictWith: label => `“${label}” ಗೆ ಸಹ ಬೌಂಡ್ ಆಗಿದೆ`,
    categories: {
      composer: 'ಸಂಯೋಜಕ',
      profiles: 'ಪ್ರೊಫೈಲ್‌ಗಳು',
      session: 'ಸೆಷನ್',
      navigation: 'ನ್ಯಾವಿಗೇಶನ್',
      view: 'ವೀಕ್ಷಣೆ'
    },
    actions: {
      'keybinds.openPanel': 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
      'nav.commandPalette': 'ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್',
      'nav.commandCenter': 'ಕಮಾಂಡ್ ಸೆಂಟರ್',
      'nav.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      'nav.profiles': 'ಪ್ರೊಫೈಲ್‌ಗಳು',
      'nav.skills': 'ಕೌಶಲ್ಯಗಳು',
      'nav.messaging': 'ಸಂದೇಶ',
      'nav.artifacts': 'ಆರ್ಟಿಫ್ಯಾಕ್ಟ್‌ಗಳು',
      'nav.cron': 'ಯೋಜಿತ ಕೆಲಸಗಳು',
      'nav.agents': 'ಏಜೆಂಟ್‌ಗಳು',
      'session.new': 'ಹೊಸ ಸೆಷನ್',
      'session.newTab': 'ಹೊಸ ಸೆಷನ್ ಟ್ಯಾಬ್',
      'session.newWindow': 'ಹೊಸ ವಿಂಡೋ',
      'session.next': 'ಮುಂದಿನ ಸೆಷನ್',
      'session.prev': 'ಹಿಂದಿನ ಸೇಷನ್',
      'session.slot.1': 'ಹೊರಟು 1ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.2': 'ಹೊರಟು 2ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.3': 'ಹೊರಟು 3ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.4': 'ಹೊರಟು 4ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.5': 'ಹೊರಟು 5ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.6': 'ಹೊರಟು 6ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.7': 'ಹೊರಟು 7ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.8': 'ಹೊರಟು 8ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.slot.9': 'ಹೊರಟು 9ನೇ ಸೇಷನ್ ಹೋಗಿ',
      'session.focusSearch': 'ಹುಡುಕಿ ಸೇಷನ್ಸ್',
      'session.togglePin': 'ವಳಗಿಸಿ / ಅಳಗಿಸಿ ಹಠಿನ ಸೇಷನ್',
      'workspace.newWorktree': 'ಹೊಸ ವRKTREE',
      'composer.focus': 'ಫೋಕಸ್ ಕೋಮೋಡರ್',
      'composer.modelPicker': 'ಮೋಡಲ್picker ತೆರೆಯಿ',
      'composer.voice': 'ವಾಯಸ್ ಸಂವಾದ ಆರಂಭಿಸಿ / ಮುಗಿಸಿ',
      'view.toggleSidebar': 'ಸೆSSIONS ಸೈಡಬಾರ್ ಬದಲಾಯಿಸಿ',
      'view.toggleRightSidebar': 'ಫೈಲ್ browser ಬದಲಾಯಿಸಿ',
      'view.toggleReview': 'ರಿವ್ಯೂ pane ಬದಲಾಯಿಸಿ',
      'view.showFiles': 'ಫೈಲ್ browser ತೋರಿಸಿ',
      'view.showTerminal': 'ಟರ್ಮಿನಲ್ ಟಾಗಲ್',
      'view.newTerminal': 'ಹೊಸ ಟರ್ಮಿನಲ್',
      'view.nextTerminal': 'ಮುಂದಿನ ಟರ್ಮಿನಲ್',
      'view.prevTerminal': 'ಹಿಂದಿನ ಟರ್ಮಿನಲ್',
      'view.closeTerminal': 'ಟರ್ಮಿನಲ್ ಮುಚ್ಚಿ',
      'view.terminalSelection': 'ಟರ್ಮಿನಲ್ ಆಯ್ಕೆಯನ್ನು ಸಂಯೋಜಕಕ್ಕೆ ಕಳುಹಿಸಿ',
      'view.closeTab': 'ಟ್ಯಾಬ್ ಮುಚ್ಚಿ',
      'view.reopenTab': 'ಮುಚ್ಚಿದ ಟ್ಯಾಬ್ ಪುನಃ ತೆರೆಯಿರಿ',
      'view.flipPanes': 'ಸೈಡ್ಬಾರ್ ಬದಿಗಳನ್ನು ಬದಲಿಸಿ',
      'appearance.toggleMode': 'ಲೈಟ್ / ಡಾರ್ಕ್ ಟಾಗಲ್',
      'profile.default': 'ಡೀಫಾಲ್ಟ್ ಪ್ರೊಫೈಲ್‌ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.1': 'ಪ್ರೊಫೈಲ್ 1 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.2': 'ಪ್ರೊಫೈಲ್ 2 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.3': 'ಪ್ರೊಫೈಲ್ 3 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.4': 'ಪ್ರೊಫೈಲ್ 4 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.5': 'ಪ್ರೊಫೈಲ್ 5 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.6': 'ಪ್ರೊಫೈಲ್ 6 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.7': 'ಪ್ರೊಫೈಲ್ 7 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.8': 'ಪ್ರೊಫೈಲ್ 8 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.9': 'ಪ್ರೊಫೈಲ್ 9 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.10': 'ಪ್ರೊಫೈಲ್ 10 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.11': 'ಪ್ರೊಫೈಲ್ 11 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.12': 'ಪ್ರೊಫೈಲ್ 12 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.13': 'ಪ್ರೊಫೈಲ್ 13 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.14': 'ಪ್ರೊಫೈಲ್ 14 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.15': 'ಪ್ರೊಫೈಲ್ 15 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.16': 'ಪ್ರೊಫೈಲ್ 16 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.17': 'ಪ್ರೊಫೈಲ್ 17 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.switch.18': 'ಪ್ರೊಫೈಲ್ 18 ಗೆ ಬದಲಾಯಿಸಿ',
      'profile.next': 'ಮುಂದಿನ ಪ್ರೊಫೈಲ್',
      'profile.prev': 'ಹಿಂದಿನ ಪ್ರೊಫೈಲ್',
      'profile.toggleAll': 'ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್‌ಗಳ ವೀಕ್ಷಣೆ',
      'profile.create': 'ಪ್ರೊಫೈಲ್ ರಚಿಸಿ',
      'composer.send': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      'composer.newline': 'ಹೊಸ ಸಾಲು ಸೇರಿಸಿ',
      'composer.steer': 'ಚಾಲನೆಯ ತಿರುವನ್ನು ಮಾರ್ಗದರ್ಶಿಸಿ',
      'composer.queue': 'ಸಂದೇಶವನ್ನು ಸಾಲಿನಲ್ಲಿ ಹಾಕಿ',
      'composer.sendQueued': 'ಮುಂದಿನ ಸಾಲಿನ ತಿರುವನ್ನು ಕಳುಹಿಸಿ',
      'composer.mention': 'ಫೈಲ್‌ಗಳು, ಫೋಲ್ಡರ್‌ಗಳು, URL‌ಗಳನ್ನು ಉಲ್ಲೇಖಿಸಿ',
      'composer.slash': 'ಸ್ಲ್ಯಾಶ್ ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್',
      'composer.help': 'ತ್ವರಿತ ಸಹಾಯ',
      'composer.history': 'ಪೋಪವರ್ ಚಕ್ರವೃತ್ತಿ',
      'composer.cancel': 'ಪೋಪವರ್closure · ಚಲನೆ ರದ್ದು'
    }
  },
  language: {
    label: 'ಭಾಷೆ',
    description: 'ದೆಸ್ಕ್ಟಾಪ್ ಅಂಟರ್ಫೇಸ್ ಭಾಷೆ ಆಯ್ಕೆ',
    saving: 'ಭಾಷೆ ಸೇವಿಸಲಾಗುತ್ತಿದೆ…',
    saveError: 'ಭಾಷೆ ಅಪಡೇಟ್ ಹೋದಿಲ್ಲ',
    switchTo: 'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
    searchPlaceholder: 'ಭಾಷೆಗಳನ್ನು ಹುಡುಕಿ…',
    noResults: 'ಭಾಷೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲಾಗಿಲ್ಲ'
  },
  settings: {
    closeSettings: 'ಸೆಟ್ಟಿಂಗ್ಸ್closure',
    exportConfig: 'ವಿತರನ ರಚನೆ',
    importConfig: 'ಉಪಾದ್ರವ ರಚನೆ',
    resetToDefaults: 'ರಿಸೆಟ್ ಮೂಲಭೂತ ರಚನೆ',
    resetConfirm: 'OpenAmer settings-ga ಮೂಲಭೂತ ರಚನೆ?',
    exportFailed: 'ವಿತರನ ಹೋದಿಲ್ಲ',
    resetFailed: 'ರಿಸೆಟ್ ಹೋದillac',
    nav: {
      providers: 'ಪ್ರವಿದಾರರು',
      providerAccounts: 'ಖಾತೆಗಳು',
      providerApiKeys: 'API chabi',
      providerCustomEndpoints: 'ಕಸ್ಟಮ್ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳು',
      gateway: 'ಗೇಟ್‌ವೇ',
      apiKeys: 'ಉಪಕರಣಗಳು & ಕೀಲಿಗಳು',
      keybinds: 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
      keysTools: 'ಉಪಕರಣಗಳು',
      keysSettings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      mcp: 'ಎಂಸಿಪಿ',
      archivedChats: 'ಆರ್ಕೈವ್ ಮಾಡಿದ ಚಾಟ್‌ಗಳು',
      about: 'ಬಗ್ಗೆ',
      billing: 'ಬಿಲ್ಲಿಂಗ್',
      notifications: 'ಸೂಚನೆಗಳು',
      plugins: 'ಪ್ಲಗಿನ್‌ಗಳು',
      groups: {
        chat: 'ಚಾಟ್ ಮತ್ತು ಉತ್ತರಗಳು',
        connect: 'ಪ್ರವೇಶ ಮತ್ತು ಕೀಗಳು',
        behavior: 'ವರ್ತನೆ',
        surface: 'ಇಂಟರ್ಫೇಸ್',
        system: 'ಸಿಸ್ಟಂ'
      },
      appearanceViews: {
        display: 'ಪ್ರದರ್ಶನ',
        language: 'ಭಾಷೆ',
        pet: 'ಸಹಚರ',
        theme: 'ಥೀಮ್'
      },
      modelViews: {
        main: 'ಮುಖ್ಯ ಮಾದರಿ',
        fallback: 'ಪರ್ಯಾಯ ಮಾದರಿಗಳು',
        auxiliary: 'ಸಹಾಯಕ ಮಾದರಿಗಳು',
        subagents: 'ಉಪ ಏಜೆಂಟ್‌ಗಳು',
        moa: 'ಏಜೆಂಟ್‌ಗಳ ಮಿಶ್ರಣ'
      }
    },
    plugins: {
      title: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಪ್ಲಗಿನ್‌ಗಳು',
      blurb:
        'ಈ ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ಲೋಡ್ ಮಾಡಲಾದ UI ವಿಸ್ತರಣೆಗಳು — ನಿರ್ಮಾಣದೊಂದಿಗೆ ಬಂಡಲ್ ಮಾಡಲ್ಪಟ್ಟವು, ಅಥವಾ desktop-plugins ಫೋಲ್ಡರ್‌ಗೆ ಹಾಕಲ್ಪಟ್ಟವು (OpenAmer ಬರೆಯುವವು ಸೇರಿ). ನಿಷ್ಕ್ರಿಯಗೊಳಿಸುವುದು ಪ್ಲಗಿನ್ ಅನ್ನು ನೇರವಾಗಿ ಅನ್ಲೋಡ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಮರುಪ್ರಾರಂಭಗಳಲ್ಲೂ ಉಳಿಯುತ್ತದೆ.',
      count: n => `${n} ಸ್ಥಾಪಿಸಲಾಗಿದೆ`,
      openFolder: 'ಪ್ಲಗಿನ್ ಫೋಲ್ಡರ್ ತೆರೆಯಿರಿ',
      rescan: 'ಮರುಸ್ಕ್ಯಾನ್',
      reveal: 'ಫೈಲ್ ಮ್ಯಾನೇಜರ್‌ನಲ್ಲಿ ಪ್ರದರ್ಶಿಸಿ',
      enable: 'ಸಕ್ರಿಯಗೊಳಿಸಿ',
      disable: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
      failed: 'ವಿಫಲ',
      empty: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಪ್ಲಗಿನ್‌ಗಳು ಇನ್ನೂ ಸ್ಥಾಪಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
      kinds: {
        bundled: 'ಬಂಡಲ್',
        disk: 'ಡಿಸ್ಕ್‌ನಲ್ಲಿ',
        runtime: 'ರನ್‌ಟೈಮ್'
      },
      manage: 'ಏಜೆಂಟ್ ಪ್ಲಗಿನ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ'
    },
    notifications: {
      title: 'ಸೂಚನೆಗಳು',
      intro:
        'ನೆಟಿವ್ ಡೆಸ್ಕ್‌ಟಾಪ್ ಸೂಚನೆಗಳು, ಅಪ್ಲಿಕೇಶನ್ ಒಳಗಿನ ಟೋಸ್ಟ್‌ಗಳಿಂದ ಪ್ರತ್ಯೇಕ. ಇವು ಸಾಧನ-ಸ್ಥಳೀಯ — ಪ್ರತಿ ಕಂಪ್ಯೂಟರ್ ತನ್ನದೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ.',
      enableAll: 'ಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ',
      enableAllDesc: 'ಮುಖ್ಯ ಸ್ವಿಚ್. ಕೆಳಗಿನ ಎಲ್ಲಾ ಸೂಚನೆಗಳನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲು ಇದನ್ನು ಆಫ್ ಮಾಡಿ.',
      focusedHint: 'ಪೂರ್ಣಗೊಳಿಸುವ ಎಚ್ಚರಿಕೆಗಳು OpenAmer ಹಿನ್ನೆಲೆಯಲ್ಲಿರುವಾಗ ಮಾತ್ರ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತವೆ.',
      kinds: {
        approval: {
          label: 'ಅನುಮೋದನೆ ಅಗತ್ಯ',
          description: 'ಒಂದು ಆಜ್ಞೆ ನಿಮ್ಮ ಅನುಮೋದನೆ ಅಥವಾ ನಿರಾಕರಣೆಗೆ ಕಾಯುತ್ತಿದೆ.'
        },
        input: {
          label: 'ಇನ್‌ಪುಟ್ ಅಗತ್ಯ',
          description: 'OpenAmer ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಿದೆ ಅಥವಾ ಪಾಸ್ವರ್ಡ್/ರಹಸ್ಯ ಅಗತ್ಯವಿದೆ.'
        },
        turnDone: {
          label: 'ಪ್ರತಿಕ್ರಿಯೆ ಸಿದ್ಧ',
          description: 'OpenAmer ಹಿನ್ನೆಲೆಯಲ್ಲಿರುವಾಗ ಒಂದು ಹಂತ ಮುಗಿದಿದೆ.'
        },
        turnError: {
          label: 'ಹಂತ ವಿಫಲ',
          description: 'ಒಂದು ಹಂತ ದೋಷದೊಂದಿಗೆ ಮುಗಿದಿದೆ.'
        },
        backgroundDone: {
          label: 'ಹಿನ್ನೆಲೆ ಕಾರ್ಯ ಮುಗಿದಿದೆ',
          description: 'ಹಿನ್ನೆಲೆಯಲ್ಲಿರುವ ಟರ್ಮಿನಲ್ ಆಜ್ಞೆ ಪೂರ್ಣಗೊಂಡಿದೆ.'
        },
        credits: {
          label: 'ಕ್ರೆಡಿಟ್ ಎಚ್ಚರಿಕೆಗಳು',
          description: 'ಕ್ರೆಡಿಟ್ ಪ್ರವೇಶವನ್ನು ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ ಅಥವಾ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.'
        }
      },
      test: 'ಪರೀಕ್ಷಾ ಸೂಚನೆಯನ್ನು ಕಳುಹಿಸಿ',
      testTitle: 'OpenAmer',
      testBody: 'ಸೂಚನೆಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿವೆ.',
      testSent:
        'ಪರೀಕ್ಷೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಏನೂ ಕಾಣಿಸದಿದ್ದರೆ, ನಿಮ್ಮ OS ಸೂಚನೆ ಅನುಮತಿಗಳನ್ನು ಮತ್ತು Focus/Do Not Disturb ಅನ್ನು ಪರಿಶೀಲಿಸಿ.',
      testUnsupported: 'ಈ ವ್ಯವಸ್ಥೆ ಸ್ಥಳೀಯ ಸೂಚನೆಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.',
      completionSoundTitle: 'ಪೂರ್ಣಗೊಳಿಸುವ ಧ್ವನಿ',
      completionSoundDesc:
        'ಏಜೆಂಟ್‌ನ ತಿರುವು ಮುಗಿದಾಗ ಪ್ಲೇ ಆಗುತ್ತದೆ. ಪೂರ್ವನಿಯೋಜಿತವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಇಲ್ಲಿ ಪೂರ್ವಾವಲೋಕನ ಮಾಡಿ.',
      completionSoundPreview: 'ಪೂರ್ವಾವಲೋಕನ'
    },
    sections: {
      model: 'ಮಾದರಿ',
      chat: 'ಚಾಟ್',
      appearance: 'ದೃಶ್ಯ',
      workspace: 'ಕಾರ್ಯಸ್ಥಳ',
      safety: 'ಸುರಕ್ಷತೆ',
      memory: 'ಸ್ಮರಣೆ & ಸಂದರ್ಭ',
      voice: 'ಧ್ವನಿ',
      advanced: 'ಮುನ್ನಡೆ'
    },
    searchPlaceholder: {
      about: 'OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಬಗ್ಗೆ',
      config: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹುಡುಕಿ...',
      gateway: 'ಗೇಟ್‌ವೇ ಸಂಪರ್ಕ...',
      keys: 'API ಕೀಗಳನ್ನು ಹುಡುಕಿ...',
      mcp: 'MCP ಸರ್ವರ್‌ಗಳನ್ನು ಹುಡುಕಿ...',
      sessions: 'ಆರ್ಕೈವ್ ಮಾಡಲಾದ ಸೆಷನ್‌ಗಳನ್ನು ಹುಡುಕಿ...'
    },
    modeOptions: {
      light: {
        label: 'ಲೈಟ್',
        description: 'ಪ್ರಕಾಶಮಾನ ಡೆಸ್ಕ್‌ಟಾಪ್ ಮೇಲ್ಮೈಗಳು'
      },
      dark: {
        label: 'ಡಾರ್ಕ್',
        description: 'ಕಡಿಮೆ ಹೊಳಪು ಕಾರ್ಯಸ್ಥಳ'
      },
      system: {
        label: 'ಸಿಸ್ಟಮ್',
        description: 'OS ಕಾಣುವಿಕೆಯನ್ನು ಅನುಸರಿಸಿ'
      }
    },
    appearance: {
      title: 'ಕಾಣುವಿಕೆ',
      intro:
        'ಇವು ಡೆಸ್ಕ್‌ಟಾಪ್-ಮಾತ್ರ ಪ್ರದರ್ಶನ ಆದ್ಯತೆಗಳು. ಮೋಡ್ ಪ್ರಕಾಶಮಾನತೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ; ಥೀಮ್ ಅಕ್ಸೆಂಟ್ ಪ್ಯಾಲೆಟ್ ಮತ್ತು ಚಾಟ್ ಮೇಲ್ಮೈ ಶೈಲಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.',
      colorMode: 'ಬಣ್ಣ ಮೋಡ್',
      colorModeDesc: 'ಸ್ಥಿರ ಮೋಡ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ OpenAmer ನಿಮ್ಮ ಸಿಸ್ಟಮ್ ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು ಅನುಸರಿಸಲಿ.',
      toolViewTitle: 'ಟೂಲ್ ಕಾಲ್ ಪ್ರದರ್ಶನ',
      toolViewDesc:
        'ಉತ್ಪನ್ನವು ಮೂಲ ಟೂಲ್ ಪೇಲೋಡ್‌ಗಳನ್ನು ಮರೆಮಾಡುತ್ತದೆ; ತಾಂತ್ರಿಕವು ಸಂಪೂರ್ಣ ಇನ್‌ಪುಟ್/ಔಟ್‌ಪುಟ್ ಅನ್ನು ತೋರಿಸುತ್ತದೆ.',
      uiScaleTitle: 'UI ಮಾಪನ',
      uiScaleDesc: (percent: number) =>
        `ಇಡೀ ಆ್ಯಪ್‌ನ ಪಠ್ಯ ಮತ್ತು ಕಂಟ್ರೋಲ್‌ಗಳನ್ನು ಸ್ಕೇಲ್ ಮಾಡುತ್ತದೆ. Cmd/Ctrl ನೊಂದಿಗೆ +, - ಮತ್ತು 0 ಕೂಡ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಪ್ರಸ್ತುತ: ${percent}%.`,
      translucencyTitle: 'ವಿಂಡೋ ಪಾರದರ್ಶಕತೆ',
      translucencyDesc: 'ವಿಂಡೋ ಸಂಪೂರ್ಣವಾಗಿ ನಿಮ್ಮ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ನೋಡಿ. macOS ಮತ್ತು Windows ಮಾತ್ರ.',
      backdropTitle: 'ಚಾಟ್ ಹಿನ್ನೆಲೆ',
      backdropDesc: 'ಸಂಭಾಷಣೆಯ ಹಿಂದೆ ಇರುವ ನಾಜೂಕಾದ ಪ್ರತಿಮೆಯ ಚಿತ್ರ.',
      embedsTitle: 'ಸಮ್ಮಿಲನ್ ಅಡ್ಡುಗಳು',
      embedsDesc:
        'ತೃತೀಯ ಪೂರ್ವೋತ್ಕೋಶಗಳು (YouTube, X, …) ಅಡಿಯಲ್ಲಿ. Ask ಪ್ಲೇಸ್‌ಹೋಲರ್ ತೋರಿಸುತ್ತದೆ ತಕ್ಕ ಅನುಮತಿಸಿ; ಯಾವಾಗಲೂ ಸ್ವಯಂ ಲೋಡ್; ಬOUND ಸರಳ ಲಿಂಕಗಳು.',
      embedsAsk: 'ಪುಶ್ಶೋಚಿ',
      embedsAlways: 'ಯಾವಾಗಲೂ',
      embedsOff: 'ಬOUND',
      embedsReset: (count: number) => `ಮರುಹೊಂದಿಸಿ ${count} ಅನುಮತಿಸಲಾಗಿದೆ ${count === 1 ? 'service' : 'services'}`,
      product: 'ಉತ್ಪಾದನ',
      productDesc: 'ಸುಲಭ ಉಪಕರಣ ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶಗಳು',
      technical: 'ತಂತ್ರಜ್ಞಾನ',
      technicalDesc: 'ಕುಳಿತArgs/results ಮತ್ತು ನೀಚೆಟ್ಟೆ ಮಾಹಿತಿ ಸೇrichi.',
      themeTitle: 'ರಂಗ',
      themeDesc: 'ಡೆಸ್ಕ್ಟಾಪ್ ಪ್ಯಾಲೆಟ್ಸ್ ಮಾತ್ರ. ಆಯ್ಕೆ ಮಾಡಿದ ಮೋಡ್ ಮೇಲೆ ಅನ್ವಯಿಸಲ್ಪಡುತ್ತದೆ.',
      themeProfileNote: profile =>
        `${profile} ಪ್ರೊಫೈಲ್‌ಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ — ಪ್ರತಿ ಪ್ರೊಫೈಲ್ ತನ್ನದೇ ಆದ ಥೀಮ್ ಅನ್ನು ಹೊಂದಿರುತ್ತದೆ.`,
      installTitle: 'VS Code ನಿಂದ ಇನ್ಸ್ಟಾಲ್',
      installDesc:
        'Marketplace extension id (e.g. dracula-theme.theme-dracula) ಅನ್ನು ಪೇಸ್‌ಟ್ color theme desktop palette ಗೆ.',
      installPlaceholder: 'ಪ್ರಕಟಕ.ವಿಸ್ತಾರಣೆ',
      installButton: 'ಇನ್ಸ್ಟಾಲ್',
      installing: 'ಇನ್ಸ್ಟಾಲ್ ಮಾಡುತ್ತ…',
      installError: 'ಅದು ರಂಗವನ್ನು ಇನ್ಸ್ಟಾಲ್ ಮಾಡಲಾಗಲಿಲ್ಲ.',
      installed: name => `“${name}” ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ.`,
      removeTheme: 'ರಂಗ ತೆಗೆದುಹಾಕಿ',
      importedBadge: 'ಅವಲೋಕಿತ',
      pet: {
        title: 'ಪುಷ್ಪ',
        intro:
          'OpenAmer ನ ಕಾರ್ಯಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ, ಅಪ್ಲಿಕೇಶನ್ ಮೇಲೆ ತೇಲುವ ಅನಿಮೇಟೆಡ್ ಪೆಟ್ಡೆಕ್ಸ್ ಮಾಸ್ಕಾಟ್ ಅನ್ನು ಅಳವಡಿಸಿ — ಸಾಧನಗಳು ಕಾರ್ಯಗತಗೊಳ್ಳುವಾಗ ಓಡುತ್ತದೆ, ಯಶಸ್ಸಿನಲ್ಲಿ ಹರ್ಷಿಸುತ್ತದೆ, ದೋಷಗಳಲ್ಲಿ ದುಃಖಿಸುತ್ತದೆ.',
        restartHint:
          'ಪೆಟ್ಗಳು ವೇಗದ ಮರುಪ್ರಾರಂಭ ಅಗತ್ಯವಿದೆ — ಈ ವೈಶಿಷ್ಟ್ಯ ಸೇರಿಸುವ ಮೊದಲು ಅಪ್ಲಿಕೇಶನ್ ಚಾಲನೆಯಲ್ಲಿತ್ತು. OpenAmer ನ್ನು ಮುಚ್ಚಿ ಪುನಃ ತೆರೆಯಿರಿ, ನಂತರ ಇಲ್ಲಿ ಮರಳಿ ಬನ್ನಿ.',
        on: 'ಆನ್',
        off: 'ಆಫ್',
        scaleTitle: 'ಗಾತ್ರ',
        scaleDesc: 'ತೇಲುವ ಮಾಸ್ಕಾಟ್ ಗಾತ್ರವನ್ನು ಬದಲಿಸಿ. ಎಲ್ಲೆಡೆ ತಕ್ಷಣ ಅನ್ವಯಿಸುತ್ತದೆ.',
        roamTitle: 'ಸಂಚರಿಸು',
        roamDesc: 'ಪೆಟ್ ನಿಷ್ಕ್ರಿಯವಾಗಿರುವಾಗ ಸ್ವತಃ ವಿಂಡೋದಲ್ಲಿ ಸಂಚರಿಸಲು ಬಿಡಿ.',
        chooseTitle: 'ಪೆಟ್ ಆಯ್ಕೆಮಾಡಿ',
        chooseDesc: 'ಒಂದು ಆಯ್ಕೆ ಮಾಡಿದರೆ ಅದು ಸ್ಥಾಪನೆ (ಅಗತ್ಯವಿದ್ದರೆ) ಆಗಿ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತದೆ.',
        searchPlaceholder: 'ಪೆಟ್ಗಳನ್ನು ಹುಡುಕಿ…',
        unreachable:
          'ಪೆಟ್ಡೆಕ್ಸ್ ಗ್ಯಾಲರಿಗೆ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಈ ಪುಟವನ್ನು ಪುನಃ ತೆರೆಯಿರಿ.',
        noMatch: query => `"${query}" ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಸಾಕುಪ್ರಾಣಿಗಳಿಲ್ಲ.`,
        installedTag: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
        generatedTag: 'ಉತ್ಪಾದಿಸಲಾಗಿದೆ',
        countCapped: (cap, total) => `${cap} ತೋರಿಸಲಾಗುತ್ತಿದೆ, ಒಟ್ಟು ${total} — ಕಿರಿದಾಗಿಸಲು ಟೈಪ್ ಮಾಡಿ.`,
        count: n => `${n} ಸಾಕುಪ್ರಾಣಿ${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ಅನ್ನು ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ`,
        delete: name => `${name} ಅನ್ನು ಅಳಿಸಿ`,
        deleteTitle: name => `${name} ಅನ್ನು ಅಳಿಸಬೇಕೆ?`,
        deleteBody: 'ಇದು ಪೆಟ್ನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುತ್ತದೆ — ಮರುಸ್ಥಾಪನೆ ಸಾಧ್ಯವಿಲ್ಲ.',
        deleteConfirm: 'ಅಳಿಸಿ',
        rename: name => `${name} ಅನ್ನು ಮರುನಾಮಕರಣ ಮಾಡಿ`,
        renameTitle: 'ಪೆಟ್ ಮರುಹೆಸರಿಸಿ',
        renamePlaceholder: 'ನಿಮ್ಮ ಪೆಟ್ಗೆ ಹೆಸರಿಡಿ',
        renameSave: 'ಉಳಿಸಿ',
        exportPet: name => `${name} ರಫ್ತು ಮಾಡಿ`,
        adoptFailed: slug => `${slug} ಅನ್ನು ಅಡಾಪ್ಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
        uninstallFailed: slug => `${slug} ಅನ್ನು ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
        renameFailed: slug => `${slug} ಅನ್ನು ಮರುನಾಮಕರಣ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
        exportFailed: slug => `${slug} ಅನ್ನು ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
        noneAvailable: 'ಈಗ ಯಾವುದೇ ಪೆಟ್ಗಳು ಸಕ್ರಿಯಗೊಳಿಸಲು ಲಭ್ಯವಿಲ್ಲ.',
        turnOnFailed: 'ಪೆಟ್ ಅನ್ನು ಆನ್ ಮಾಡಲಾಗಲಿಲ್ಲ.',
        turnOffFailed: 'ಪೆಟ್ ಅನ್ನು ಆಫ್ ಮಾಡಲಾಗಲಿಲ್ಲ.'
      },
      themeDescriptions: {
        cyberpunk: 'ಕಪ್ಪಿನ ಮೇಲೆ ನಿಯಾನ್ ಹಸಿರು — ಮ್ಯಾಟ್ರಿಕ್ಸ್ ಟರ್ಮಿನಲ್',
        ember: 'ಬೆಚ್ಚನೆಯ ಕಡುಗೆಂಪು ಮತ್ತು ಕಂಚು — ಫೋರ್ಜ್ ಶೈಲಿ',
        midnight: 'ತಂಪು ಒತ್ತುಬಣ್ಣಗಳೊಂದಿಗೆ ಆಳವಾದ ನೀಲಿ-ನೇರಳೆ',
        mono: 'ಸ್ವಚ್ಛ ಗ್ರೇಸ್ಕೇಲ್ — ಸರಳ ಮತ್ತು ಕೇಂದ್ರೀಕೃತ',
        openamer: 'OpenAmer ನೀಲಿ ಒತ್ತುಬಣ್ಣಗಳೊಂದಿಗೆ ಗಾಜಿನ ತಟಸ್ಥ ಬಣ್ಣಗಳು',
        'openamer-2026': 'ತಟಸ್ಥ ಬೂದುಗಳು, ಕಪ್ಪಿನ ಹತ್ತಿರದ ಕ್ರಿಯೆಗಳು, ಪಿಲ್ ಕಂಪೋಸರ್ — 2026 ಪ್ರಮಾಣಿತ',
        slate: 'ಸ್ಲೇಟ್ ನೀಲಿ — ಸಂಘಟಿತ ಡೆವಲಪರ್ ಥೀಮ್',
        'openamer-2027': 'ಪದರಗಳ ಪೇಪರ್ ಕ್ಯಾನ್ವಾಸ್, ಅಬ್ಸಿಡಿಯನ್ ಕಪ್ಪು, ಒಂದು ನೀಲಿ ಸಂಕೇತ — 2027 ಮಾನದಂಡ'
      },
      themeSearchPlaceholder: 'ನಿಮ್ಮ ಥೀಮ್‌ಗಳನ್ನು ಅಥವಾ VS Code Marketplace ಅನ್ನು ಹುಡುಕಿ…',
      themeMarketplaceTag: 'VS Code Marketplace ನಿಂದ'
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    about: {
      heading: 'OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್',
      version: value => `ಆವೃತ್ತಿ ${value}`,
      versionUnavailable: 'ಆವೃತ್ತಿ ಲಭ್ಯವಿಲ್ಲ',
      updates: 'ನವೀಕರಣಗಳು',
      checkNow: 'ಈಗ ಪರಿಶೀಲಿಸಿ',
      checking: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…',
      seeWhatsNew: 'ಹೊಸದು ಏನು ಎಂದು ನೋಡಿ',
      updateNow: 'ಈಗ ನವೀಕರಿಸಿ',
      releaseNotes: 'ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳು',
      onLatest: 'ನೀವು ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಯಲ್ಲಿ ಇದ್ದೀರಿ.',
      installing: 'ನವೀಕರಣವನ್ನು ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ.',
      cantUpdate: 'ಈ ನಿರ್ಮಾಣವು ಅಪ್ಲಿಕೇಶನ್‌ನಿಂದ ಸ್ವತಃ ನವೀಕರಿಸಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      cantReach: 'ನವೀಕರಣ ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಲಾಗಲಿಲ್ಲ.',
      tapCheck: 'ನವೀಕರಣಗಳನ್ನು ಹುಡುಕಲು "ಈಗ ಪರಿಶೀಲಿಸಿ" ಒತ್ತಿರಿ.',
      updateReady: count => `ಹೊಸ ನವೀಕರಣ ಸಿದ್ಧವಾಗಿದೆ (${count} ಬದಲಾವಣೆ${count === 1 ? '' : 's'} ಒಳಗೊಂಡಿದೆ).`,
      lastChecked: age => `ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ ಸಮಯ ${age}`,
      justNowSuffix: '· ಈಗಷ್ಟೇ',
      automaticUpdates: 'ಸ್ವಯಂ ನವೀಕರಣಗಳು',
      automaticUpdatesDesc: 'OpenAmer ಹಿನ್ನೆಲೆಯಲ್ಲೇ ಸ್ವಯಂ ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಒಂದು ಸಿದ್ಧವಾದಾಗ ನಿಮಗೆ ತಿಳಿಸುತ್ತದೆ.',
      branchCommit: (branch, commit) => `ಬ್ರಾಂಚ್ ${branch} · ಕಮಿಟ್ ${commit}`,
      never: 'ಎಂದಿಗೂ',
      justNow: 'ಈಗಷ್ಟೇ',
      minAgo: count => `${count} ನಿಮಿಷಗಳ ಹಿಂದೆ`,
      hoursAgo: count => `${count} ಗಂಟೆಗಳ ಹಿಂದೆ`,
      daysAgo: count => `${count} ದಿನಗಳ ಹಿಂದೆ`
    },
    config: {
      none: 'ಇಲ್ಲ',
      noneParen: '(ಇಲ್ಲ)',
      builtinOnly: 'ಅಂತರ್ನಿರ್ಮಿತ ಮಾತ್ರ',
      notSet: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
      commaSeparated: 'ಕಾಮಾ-ಪ್ರತ್ಯೇಕಿತ ಮೌಲ್ಯಗಳು',
      loading: 'OpenAmer ಸಂರಚನೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      emptyTitle: 'ಸಂರಚಿಸಲು ಏನೂ ಇಲ್ಲ',
      emptyDesc: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಹೊಂದಿಸಬಹುದಾದ ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಲ್ಲ.',
      failedLoad: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಯಿತು',
      autosaveFailed: 'ಸ್ವಯಂ-ಉಳಿಸುವಿಕೆ ವಿಫಲವಾಯಿತು',
      imported: 'ಸಂರಚನೆ ಆಮದು ಮಾಡಲಾಗಿದೆ',
      invalidJson: 'ಅಮಾನ್ಯ ಸಂರಚನೆ JSON',
      keepAwakeTitle: 'ಕಂಪ್ಯೂಟರ್ ಜಾಗೃತವಾಗಿರಿಸಿ',
      keepAwakeDesc:
        'ಈ ಯಂತ್ರವನ್ನು ನಿದ್ರೆಗೆ ಹೋಗುವುದನ್ನು ನಿಲ್ಲಿಸಿ, ಹೀಗಾಗಿ ದೀರ್ಘಕಾಲ ಅಥವಾ ರಾತ್ರಿ ಕಾರ್ಯಗಳು ಮುಂದುವರಿಯುತ್ತವೆ. ಪ್ರದರ್ಶನ ಇನ್ನೂ ಮಂದಗೊಳ್ಳಬಹುದು.'
    },
    credentials: {
      pasteKey: 'ಕೀ ಅಂಟಿಸಿ',
      pasteLabelKey: label => `${label} ಕೀಲಿಯನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ`,
      optional: 'ಐಚ್ಛಿಕ',
      enterValueFirst: 'ಮೊದಲು ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ',
      couldNotSave: 'ಪ್ರಮಾಣಪತ್ರವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      remove: 'ತೆಗೆದುಹಾಕಿ',
      getKey: 'ಕೀ ಪಡೆಯಿರಿ',
      saving: 'ಉಳಿದುಹಾಕು'
    },
    envActions: {
      actionsFor: label => `${label} ಗಾಗಿ ಕ್ರಮಗಳು`,
      credentialActions: 'ಪರCredential ಕ್ರಿಯೆಗಳು',
      manageInKeys: 'API Keys ನಲ್ಲಿ ನಿರ್ವಹಿಸಿ',
      docs: 'ಸಾಹಿತ್ಯ',
      hideValue: 'ಮೌಲ್ಯ ಅಡಗಿ',
      revealValue: 'ಮೌಲ್ಯ ತೋರಿಸಿ',
      replace: 'ಬದಲಾಯಿಸಿ',
      set: 'ಸ್ಥಾಪಿಸಿ',
      clear: 'ಶುಚಿ'
    },
    gateway: {
      loading: 'ಗೇಟ್ವೇಿ ಸೆಟ್ಟಿಂಗ್ಸ್ ಆಳವಡe...',
      unavailableTitle: 'ಗೇಟ್ವೇಿ ಸೆಟ್ಟಿಂಗ್ಸ್ ಲಭ್ಯವillac',
      unavailableDesc: 'ದೇಸ್ಕ್ಟಾಪ್ IPC ಬ್ರಿಡ್ಜ್ ಗೇಟ್ವೇಿ ಸೆಟ್ಟಿಂಗ್ಸ್ ಅನ್ನು ಪ್ರಕಟಿಸುವುದillac.',
      title: 'ಗೇಟ್ವೇಿ ಸಂಪರ್ಕ',
      envOverride: 'ವಾತಾವರಣ ಓವರ್ರೈಡ್',
      intro:
        'OpenAmer ದೆಸ್ಕ್ಟೋಪ್ ತನ್ನ ಸ್ವಂತ ಲೋಕಲ್ ಗೇಟ್ವೇಯನ್ನು ಮೌಲ್ಯಮಾಪನದಂತೆ ಪ್ರಾರಂಭಿಸುತ್ತದೆ. ದೂರದ ಗೇಟ್ವೇಯನ್ನು ಬಳಸಿ, ಈ ಅಪ್ಲಿಕೇಶನ್ ಇತರ ಮಶೀನೆಯ ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ ಪ್ರಾಕ್ಸಿ ನಡುವೆ ಇರುವ ಮುಂದೆ OpenAmer ಬ್ಯಾಕೆಂಡನ್ನು ನಿಯಂತ್ರಿಸಲು ಬಯಸಿದರೆ. ಪ್ರೋಫೈಲ್ ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಅದರ ದೂರದ ಹೋಸ್ಟ್ ಅನ್ನು ನೀಡಿ.',
      appliesTo: 'ಯೋಗ್ಯತೆಗೆ',
      allProfiles: 'ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್',
      defaultConnection: 'ಮೂಲಭೂತ ಸಂಪರ್ಕ ಪ್ರೊಫೈಲ್ ಪ್ರತಿ ತನ್ನೇಲೂ ಓವರ್ರೈಡ್ ಇಲ್ಲದಾಗ.',
      profileConnection: profile =>
        `“${profile}” ಸಕ್ರಿಯ ಪ್ರೊಫೈಲ್ ಆಗಿದ್ದಾಗ ಮಾತ್ರ ಸಂಪರ್ಕವನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಇದರ ಓವರ್‌ರೈಡ್ ಅನ್ನು ತೆಗೆದುಹಾಕಲು 'ಡೀಫಾಲ್ಟ್ ಗೇಟ್‌ವೇ ಬಳಸಿ' ಎಂಬುದನ್ನು ಆರಿಸಿ.`,
      envOverrideTitle: 'ವಾತಾವರಣ ವೇರಿಯಬಲ್्स ಈ ದೇಸ್ಕ್ಟಾಪ್ ಸೆッಶನ್ ಕಂಟ್ರೋಲಿಂಗ್ ಇರಲಿ.',
      envOverrideDesc:
        'OPENAMER_DESKTOP_REMOTE_URL and OPENAMER_DESKTOP_REMOTE_TOKEN ಅಳಿಸಿ ಕೆಳಗಿನ ಉಳಿದ ಸೆಟ್ಟಿಂಗ್ ಬಳಸಿ.',
      modeTitle: 'ಸಂಬಂಧ ಮೋಡ',
      localTitle: 'ಮೂಲ ಗೇಟ್ವೇಿ',
      localDesc:
        'ಪ್ರಾರಂಭಿಸಿ ನಿಜಿ OpenAmer ಪೈವatinib್ localhost-ನಲ್ಲೇ. ಈ ಮೌಲ್ಯಮಾಪಕವಾಗಿದೆ ಮತ್ತು Offline-ನಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      inheritTitle: 'ಮೂಲ ಗೇಟ್ವೇಿ ಬಳಸಿ',
      inheritDesc: 'ಈ ಪ್ರೊಫೈಲ್ ಅಡಚಣೆ ಹಟಕಿ ಮತ್ತು ಮೂಲ ಸಂವಹನವನ್ನು ಬಳಸಿ.',
      remoteTitle: 'ದೂರ ಗೇಟ್ವೇಿ',
      remoteDesc: 'ಕಂಪ್ಯೂಟರ್ ಶೆಲ್ ದೂರ OpenAmer ಪೈವatinib್ಗೆ ಸಂಪರ್ಕಿಸಿ.',
      remoteAuthHint:
        'ಹೋಸ್ಟಗೇಟ್ವೇಿ OAuth ಅಥವಾ ವಳಕೆದಾರ ನಾಮ ಮತ್ತು ಪಾಸ್ವರ್ಡ್ ಬಳಸು; ಸ್ವ-ಹೋಸ್ಟಗೇಟ್ವೇಿ ಒಂದುಗಳು session token ಬಳಸಬಹುದು.',
      cloudTitle: 'OpenAmer ಕ್ಲೌಡ್',
      cloudDesc: 'OpenAmer Cloud ಗೆ ಒಂದು ಬಾರಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ ಮತ್ತು ಅಜೆಂಟ್‌ಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ — URL ಪೇಸ್ ಮಾಡುವುದಿಲ್ಲ.',
      cloudSignInTitle: 'OpenAmer ಕ್ಲೌಡ್',
      cloudSignIn: 'OpenAmer Cloud ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      cloudSignedIn: 'OpenAmer Cloud ಗೆ ಸೈನ್ ಇನ್_done.',
      cloudNeedsSignIn: 'OpenAmer Cloud ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ ನಿಮ್ಮ ಅಕconti ಅಜೆಂಟ್‌ಗಳನ್ನು ಹುಡುಕಿ.',
      cloudSignedInDesc: 'ನೀವು ಸೈನ್ ಇನ್_done. ಕೆಳಗಿನ ಅಜೆಂಟ್‌ಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ; ಸೆッಶನ್ ಸ್ವಯಂ ರಿಫ್ರೆಶ್ ಮಾಡುತ್ತದೆ.',
      cloudAgentsTitle: 'ನಿಮ್ಮ ಅಜೆಂಟ್‌ಗಳು',
      cloudOrgPickerTitle: 'ಸಂಸ್ಥೆ ಆಯ್ಕೆ ಮಾಡಿ',
      cloudOrgSelect: 'ಆಯ್ಕೆ ಮಾಡಿ',
      cloudOrgChange: 'ಔರ್ಗ್ ಬದಲಾಯಿಸಿ',
      cloudOrgRole: role => `ಪಾತ್ರ: ${role}`,
      cloudLoadingAgents: 'ನಿಮ್ಮ ಏಜೆಂಟ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡುತ್ತಿದೆ…',
      cloudNoAgents: {
        before: 'ಈ ಖಾತೆಯಲ್ಲಿ ಯಾವುದೇ ಏಜೆಂಟ್ಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಒಂದನ್ನು ರಚಿಸಿ',
        linkText: 'OpenAmer ಪೋರ್ಟಲ್',
        after: 'ನಲ್ಲಿ, ನಂತರ ರಿಫ್ರೆಶ್ ಮಾಡಿ.'
      },
      cloudRefresh: 'ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      cloudConnect: 'ಸಂಪರ್ಕಿಸಿ',
      cloudConnecting: 'ಸಂಪರ್ಕಿಸುತ್ತಿದೆ…',
      cloudDiscoverFailed: 'ನಿಮ್ಮ OpenAmer ಕ್ಲೌಡ್ ಏಜೆಂಟ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      cloudConnectFailed: 'ಆ ಏಜೆಂಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      cloudSignInFailed: 'OpenAmer Cloud ಸೈನ್ ಇನ್ ವಿಫಲವಾಗಿದೆ',
      cloudSignedOutTitle: 'OpenAmer Cloud ನಿಂದ ಸೈನ್ ಔಟ್ ಆಗಿದೆ',
      cloudSignedOutMessage: 'OpenAmer Cloud ಸೆಷನ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.',
      cloudConnectedTitle: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      cloudConnectedPill: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      cloudConnectedTo: name => `${name} ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ.`,
      cloudAgentProvisioning: 'ಒದಗಿಸಲಾಗುತ್ತಿದೆ…',
      cloudStatusLabel: status => `ಸ್ಥಿತಿ: ${status}`,
      remoteUrlTitle: 'ರಿಮೋಟ್ URL',
      remoteUrlDesc:
        'ರಿಮೋಟ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಬ್ಯಾಕೆಂಡ್‌ಗಾಗಿ ಮೂಲ URL. ಪಥ ಪೂರ್ವಪ್ರತ್ಯಯಗಳನ್ನು ಬೆಂಬಲಿಸಲಾಗುತ್ತದೆ, ಉದಾಹರಣೆಗೆ /openamer.',
      probing: 'ಈ ಗೇಟ್‌ವೇ ಹೇಗೆ ದೃಢೀಕರಿಸುತ್ತದೆ ಎಂದು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…',
      probeError: 'ಈ ಗೇಟ್‌ವೇ ಇನ್ನೂ ತಲುಪಲಾಗಿಲ್ಲ. URL ಪರಿಶೀಲಿಸಿ — ಅದು ಪ್ರತಿಕ್ರಿಯಿಸಿದ ನಂತರ ದೃಢೀಕರಣ ವಿಧಾನ ಕಾಣಿಸುತ್ತದೆ.',
      signedIn: 'ಸೈನ್ ಇನ್ ಆಗಿದೆ',
      signIn: 'ಸೈನ್ ಇನ್',
      signOut: 'ಲಾಗ್ ಔಟ್',
      signInWith: provider => `${provider} ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ`,
      authTitle: 'ಪ್ರಮಾಣೀಕರಣ',
      authSignedInPassword:
        'ಈ ಗೇಟ್‌ವೇ ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಗುಪ್ತಪದವನ್ನು ಬಳಸುತ್ತದೆ. ನೀವು ಸೈನ್ ಇನ್ ಆಗಿದ್ದೀರಿ; ಸೆಷನ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನವೀಕರಿಸುತ್ತದೆ.',
      authSignedInOauth:
        'ಈ ಗೇಟ್‌ವೇ OAuth ಅನ್ನು ಬಳಸುತ್ತದೆ. ನೀವು ಸೈನ್ ಇನ್ ಆಗಿದ್ದೀರಿ; ಸೆಷನ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನವೀಕರಿಸುತ್ತದೆ.',
      authNeedsPassword:
        'ಈ ಗೇಟ್‌ವೇ ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಗುಪ್ತಪದವನ್ನು ಬಳಸುತ್ತದೆ. ಈ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಅನುಮೋದಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      authNeedsOauth: provider =>
        `ಈ ಗೇಟ್‌ವೇ OAuth ಅನ್ನು ಬಳಸುತ್ತದೆ. ಈ ಡೆಸ್ಕ್‌ಟಾಪ್ ಆ್ಯಪ್ ಅನ್ನು ಅಧಿಕೃತಗೊಳಿಸಲು ${provider} ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.`,
      tokenTitle: 'ಸೆಷನ್ ಟೋಕನ್',
      tokenDesc:
        'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸೆಷನ್ ಟೋಕನ್ REST ಮತ್ತು WebSocket ಪ್ರವೇಶಕ್ಕೆ ಬಳಸಲಾಗುತ್ತದೆ. ಉಳಿಸಿದ ಟೋಕನ್ ಉಳಿಸಿಕೊಳ್ಳಲು ಖಾಲಿ ಬಿಡಿ.',
      existingToken: value => `ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಟೋಕನ್ ${value}`,
      savedToken: 'ಉಳಿಸಲಾಗಿದೆ',
      pasteSessionToken: 'ಸೆಷನ್ ಟೋಕನ್ ಅಂಟಿಸಿ',
      testRemote: 'ದೂರಸ್ಥ ಪರೀಕ್ಷೆ',
      saveForRestart: 'ಮುಂದಿನ ಮರುಪ್ರಾರಂಭಕ್ಕಾಗಿ ಉಳಿಸಿ',
      saveAndReconnect: 'ಉಳಿಸಿ ಮತ್ತು ಮರುಸಂಪರ್ಕಿಸಿ',
      diagnostics: 'ನಿರ್ಣಯಗಳು',
      diagnosticsDesc: 'ಫೈಲ್ ಮ್ಯಾನೇಜರ್‌ನಲ್ಲಿ desktop.log ಅನ್ನು ಪ್ರದರ್ಶಿಸಿ — ಗೇಟ್‌ವೇ ಪ್ರಾರಂಭವಾಗದಾಗ ಉಪಯುಕ್ತ.',
      openLogs: 'ಲಾಗ್‌ಗಳನ್ನು ತೆರೆಯಿರಿ',
      incompleteTitle: 'ದೂರಸ್ಥ ಗೇಟ್‌ವೇ ಅಪೂರ್ಣ',
      incompleteSignIn: 'ದೂರಸ್ಥ URL ನಮೂದಿಸಿ ಮತ್ತು ಸೈನ್ ಇನ್ ಮಾಡಿ, ನಂತರ ದೂರಸ್ಥಕ್ಕೆ ಬದಲಾಯಿಸಿ.',
      incompleteToken: 'ದೂರಸ್ಥ URL ಮತ್ತು ಸೆಷನ್ ಟೋಕನ್ ನಮೂದಿಸಿ, ನಂತರ ದೂರಸ್ಥಕ್ಕೆ ಬದಲಾಯಿಸಿ.',
      incompleteSignInTest: 'ದೂರಸ್ಥ URL ನಮೂದಿಸಿ ಮತ್ತು ಸೈನ್ ಇನ್ ಮಾಡಿ, ನಂತರ ಪರೀಕ್ಷಿಸಿ.',
      incompleteTokenTest: 'ದೂರಸ್ಥ URL ಮತ್ತು ಸೆಷನ್ ಟೋಕನ್ ನಮೂದಿಸಿ, ನಂತರ ಪರೀಕ್ಷಿಸಿ.',
      enterUrlFirst: 'ಮೊದಲು ರಿಮೋಟ್ URL ನಮೂದಿಸಿ.',
      restartingTitle: 'ಗೇಟ್‌ವೇ ಸಂಪರ್ಕ ಮರುಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ',
      savedTitle: 'ಗೇಟ್‌ವೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ',
      restartingMessage: 'OpenAmer Desktop ಉಳಿಸಿದ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬಳಸಿ ಮರುಸಂಪರ್ಕಗೊಳ್ಳುತ್ತದೆ — ಶೆಲ್ ತೆರೆದಿರುತ್ತದೆ.',
      savedMessage: 'ಮುಂದಿನ ಮರುಪ್ರಾರಂಭಕ್ಕಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ`,
      reachableTitle: 'ರಿಮೋಟ್ ಗೇಟ್‌ವೇ ತಲುಪಬಹುದಾಗಿದೆ',
      signedOutTitle: 'ಸೈನ್ ಔಟ್ ಆಗಿದೆ',
      signedOutMessage: 'ರಿಮೋಟ್ ಗೇಟ್‌ವೇ ಸೆಷನ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ.',
      failedLoad: 'ಗೇಟ್‌ವೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
      signInFailed: 'ಸೈನ್-ಇನ್ ವಿಫಲವಾಗಿದೆ',
      signOutFailed: 'ಸೈನ್-ಔಟ್ ವಿಫಲವಾಗಿದೆ',
      testFailed: 'ರಿಮೋಟ್ ಗೇಟ್‌ವೇ ಪರೀಕ್ಷೆ ವಿಫಲವಾಗಿದೆ',
      applyFailed: 'ಗೇಟ್‌ವೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಅನ್ವಯಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      saveFailed: 'ಗೇಟ್‌ವೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      sshTitle: 'SSH ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ',
      sshDesc:
        'OpenAmer ಅನ್ನು SSH ಮೂಲಕ ರಿಮೋಟ್‌ನಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ ಈ ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ಟನೆಲ್ ಮಾಡಲಾಗುತ್ತದೆ — ನೀವೇ ಏನನ್ನೂ ಪ್ರಾರಂಭಿಸುವ ಅಥವಾ ಬಹಿರಂಗಪಡಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. ಹೋಸ್ಟ್‌ಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಕೀ-ಆಧಾರಿತ SSH ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ.',
      sshTrustHint:
        'ಮೊದಲು ಪ್ರಸ್ತುತಪಡಿಸಿದ ಹೋಸ್ಟ್ ಕೀಯನ್ನು ನಂಬಿ ಪಿನ್ ಮಾಡಲಾಗುತ್ತದೆ; ನಂತರದ ಬದಲಾವಣೆಗಳು ವಿಫಲವಾಗಿ ಮುಚ್ಚುತ್ತವೆ.',
      sshHostTitle: 'ಹೋಸ್ಟ್',
      sshHostDesc: 'user@host, ಅಥವಾ ~/.ssh/config ನಿಂದ Host ಅಲಿಯಾಸ್.',
      sshHostPick: 'ಹೋಸ್ಟ್ ಆಯ್ಕೆಮಾಡಿ…',
      sshHostPickTitle: 'ಹೋಸ್ಟ್',
      sshHostPickDesc: '~/.ssh/config ನಿಂದ Host ಅಲಿಯಾಸ್, ಅಥವಾ ಒಂದನ್ನು ನಮೂದಿಸಲು ಕಸ್ಟಮ್.',
      sshHostCustom: 'ಕಸ್ಟಮ್ (ಹಸ್ತಚಾಲಿತವಾಗಿ ನಮೂದಿಸಿ)…',
      sshUserTitle: 'ಬಳಕೆದಾರ',
      sshUserDesc: 'ಖಾಲಿ = ~/.ssh/config ಅಥವಾ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಬಳಕೆದಾರ.',
      sshUserPlaceholder: '~/.ssh/config ನಿಂದ',
      sshPortTitle: 'ಪೋರ್ಟ್',
      sshPortDesc: 'ಖಾಲಿ = 22 ಅಥವಾ ~/.ssh/config ಪೋರ್ಟ್.',
      sshKeyTitle: 'ಗುರುತಿನ ಫೈಲ್',
      sshKeyDesc: 'ಖಾಸಗಿ ಕೀ ಪಥ. ಖಾಲಿ = ssh-agent ಅಥವಾ ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer ಪಥ (ಐಚ್ಛಿಕ)',
      sshOpenAmerPathDesc: 'ರಿಮೋಟ್ openamer ಬೈನರಿಯ ಪೂರ್ಣ ಪಥ. ಖಾಲಿ = ಸ್ವಯಂ-ಪತ್ತೆ.',
      sshOpenAmerPathPlaceholder: 'ಸ್ವಯಂ-ಪತ್ತೆ',
      sshTestConnection: 'SSH ಪರೀಕ್ಷಿಸಿ',
      sshConnect: 'ಸಂಪರ್ಕಿಸಿ',
      sshButtonsHint: 'ಉಳಿಸಿದ್ದು ಮುಂದಿನ ಬಾರಿ ಅನ್ವಯವಾಗುತ್ತದೆ. ಸಂಪರ್ಕಿಸಿ ಈಗ ಮರುಸಂಪರ್ಕಿಸುತ್ತದೆ.',
      sshReachable: (host, platform) => `ತಲುಪಬಹುದು: ${host} (${platform}) — OpenAmer ಪತ್ತೆಯಾಗಿದೆ`,
      sshIncompleteHost: 'ಸಂಪರ್ಕಿಸುವ ಮೊದಲು SSH ಹೋಸ್ಟ್ ನಮೂದಿಸಿ.',
      sshErrUnreachable: 'SSH ಮೂಲಕ ಆ ಹೋಸ್ಟ್ ತಲುಪಲಾಗಲಿಲ್ಲ. ಹೋಸ್ಟ್, ಪೋರ್ಟ್ ಮತ್ತು ನಿಮ್ಮ ನೆಟ್ವರ್ಕ್ ಪರಿಶೀಲಿಸಿ.',
      sshErrAuth:
        'SSH ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ. ನಿಮ್ಮ ಕೀಯನ್ನು ssh-agent ಗೆ ಲೋಡ್ ಮಾಡಿ (ssh-add) ಅಥವಾ ~/.ssh/config ನಲ್ಲಿ IdentityFile ಸೆಟ್ ಮಾಡಿ — OpenAmer ssh ಅನ್ನು ಸಂವಾದರಹಿತವಾಗಿ ಚಲಾಯಿಸುತ್ತದೆ.',
      sshErrHostKey:
        'ಹೋಸ್ ಕೀ ಬದಲಾಯಿಸಿದೆ. ಈ ಅಪೆಕ್ಷಿತ ಎಂದು ಪರಿಶೀಲಿಸಿ, ssh-keygen -R <host> ಚಲankan ಮತ್ತು ಪುನರ್ನಿರ್ಮispose.',
      sshErrNotInstalled:
        'OpenAmer remote host-ige installed illa. Ithage install cheyyitu (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) or OpenAmer path set cheyyitu.',
      sshErrPlatform:
        'ಅನುಪಯೋಗಿಸಲಾಗದ ದೂರದ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್. OpenAmer ದೆಸ್ಕ್ಟಾಪ್ SSH ಮೋಡ್ Linux, macOS, ಮತ್ತು Windows ದೂರದ ಹೋಸ್ಟ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.',
      sshErrTimeout: 'SSH sambandha time out agide. Host unreachable vagi koti vasa.',
      sshErrUpdateRequired: 'Remote host-ige OpenAmer update cheyyuva before Desktop SSH-ge connect agide.',
      sshErrUnknown: 'SSH sambandha failed agide.'
    },
    keys: {
      loading: 'API keys and credentials load agide...',
      failedLoad: 'API keys failed load agide',
      empty: 'This category-ige nothing configured yet.'
    },
    mcp: {
      loading: 'MCP servers load agide...',
      failedLoad: 'MCP config failed load agide',
      nameRequiredTitle: 'ಹೆಸರು ಅಗತ್ಯವಿದೆ',
      nameRequiredMessage: 'MCP server-ige config key add cheyyitu.',
      objectRequired: 'Server config must be JSON object aagi bittu.',
      invalidJson: 'ಅಮಾನ್ಯ MCP JSON',
      saveFailed: 'Save failed agide',
      removeFailed: 'Remove failed agide',
      gatewayUnavailableTitle: 'Gateway unavailable agide',
      gatewayUnavailableMessage: 'Gateway reconnect before MCP reload agide.',
      reloadedTitle: 'MCP tools reloaded agide.',
      reloadedMessage: 'ಹೊಸ ಟೂಲ್ ಸ್ಕೀಮಾಗಳು ಹೊಸ ಸರದಿಗಳಿಗೆ ಅನ್ವಯವಾಗುತ್ತವೆ.',
      reloadFailed: 'MCP ಮರುಲೋಡ್ ವಿಫಲವಾಗಿದೆ',
      savedTitle: 'MCP ಸರ್ವರ್ ಉಳಿಸಲಾಗಿದೆ',
      savedMessage: name => `MCP ಮರುಲೋಡ್ ಆದ ನಂತರ ${name} ಅನ್ವಯಿಸುತ್ತದೆ.`,
      newServer: 'ಹೊಸ ಸರ್ವರ್',
      reload: 'MCP ಮರುಲೋಡ್ ಮಾಡಿ',
      reloading: 'ಮರುಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      emptyTitle: 'MCP ಸರ್ವರ್‌ಗಳಿಲ್ಲ',
      emptyDesc: 'MCP ಉಪಕರಣಗಳನ್ನು ಒದಗಿಸಲು stdio ಅಥವಾ HTTP ಸರ್ವರ್ ಸೇರಿಸಿ.',
      disabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
      editServer: 'ಸರ್ವರ್ ಸಂಪಾದಿಸಿ',
      name: 'ಹೆಸರು',
      serverJson: 'ಸರ್ವರ್ JSON',
      remove: 'ತೆಗೆದುಹಾಕಿ',
      saveServer: 'ಸರ್ವರ್ ಉಳಿಸಿ',
      test: 'ಸಂಪರ್ಕ ಪರೀಕ್ಷಿಸಿ',
      testing: 'ಪರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ...',
      testOk: count => `ಸಂಪರ್ಕಗೊಂಡಿದೆ — ${count} ಪರಿಕರ${count === 1 ? '' : 's'} ಲಭ್ಯವಿದೆ`,
      testFailed: 'ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ',
      enableServer: name => `${name} ಸಕ್ರಿಯಗೊಳಿಸಿ`,
      disableServer: name => `${name} ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ`,
      serverEnabled: name => `${name} ಸಕ್ರಿಯವಾಗಿದೆ — ಹೊಸ ಅವಧಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      serverDisabled: name => `${name} ನಿಷ್ಕ್ರಿಯವಾಗಿದೆ — ಹೊಸ ಅವಧಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      toggleFailed: name => `${name} ಟೋಗಲ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      tabServers: 'ಸರ್ವರ್‌ಗಳು',
      tabCatalog: 'ಕ್ಯಾಟಲಾಗ್',
      catalogLoading: 'MCP ಕ್ಯಾಟಲಾಗ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      catalogLoadFailed: 'MCP ಕ್ಯಾಟಲಾಗ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ',
      catalogEmpty: 'ಕ್ಯಾಟಲಾಗ್ ನಮೂದುಗಳಿಲ್ಲ.',
      catalogInstalled: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      catalogEnabled: 'ಸಕ್ರಿಯ',
      catalogNeedsInstall: 'ಬಿಲ್ಡ್ ಅಗತ್ಯವಿದೆ',
      catalogInstall: 'ಸ್ಥಾಪಿಸಿ',
      catalogInstalling: 'ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ...',
      catalogInstallStarted: name =>
        `${name} ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗುತ್ತಿದೆ... ಪೂರ್ಣಗೊಂಡ ನಂತರ ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      catalogInstallFailed: name => `${name} ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      catalogEnvPrompt: name => `${name} ಗೆ ಪ್ರವೇಶ ರುಜುವಾತುಗಳು ಅಗತ್ಯ`,
      catalogEnvRequired: 'ಸ್ಥಾಪಿಸುವ ಮೊದಲು ಅಗತ್ಯ ಮೌಲ್ಯಗಳನ್ನು ತುಂಬಿ.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ಸಕ್ರಿಯವಾಗಿದೆ`,
      statusConnecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…',
      statusNeedsAuth: 'ಪ್ರಮಾಣೀಕರಣ ಅಗತ್ಯವಿದೆ',
      statusError: 'ದೋಷ',
      statusOff: 'ಆಫ್',
      allServers: 'ಎಲ್ಲಾ ಸರ್ವರ್‌ಗಳು',
      authenticatedTitle: 'ಪ್ರಮಾಣೀಕೃತ',
      authenticatedMessage: (server, count) => `${server}: ${count} ಪರಿಕರಗಳು`,
      waitingForBrowser: 'ಬ್ರೌಸರ್‌ಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ…',
      authenticate: 'ಪ್ರಮಾಣೀಕರಿಸಿ',
      unsavedConnect: 'ಉಳಿಸದ — ಸಂಪರ್ಕಿಸಲು mcp.json ಉಳಿಸಿ.',
      enableTool: tool => `${tool} ಸಕ್ರಿಯಗೊಳಿಸಿ`,
      disableTool: tool => `${tool} ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ`,
      noOutput: 'ಇನ್ನೂ ಔಟ್‌ಪುಟ್ ಇಲ್ಲ.'
    },
    model: {
      loading: 'ಮಾದರಿ ಸಂರಚನೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      appliesDesc: 'ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಸಂಯೋಜಕದ ಮಾದರಿ ಆಯ್ಕೆಗಾರದಿಂದ ಸಕ್ರಿಯ ಚಾಟ್ ಅನ್ನು ಹಾಟ್-ಸ್ವಾಪ್ ಮಾಡಿ.',
      provider: 'ಪೂರೈಕೆದಾರ',
      model: 'ಮಾಡೆಲ್',
      applying: 'ಅನ್ವಯಿಸಲಾಗುತ್ತಿದೆ...',
      defaultsLabel: 'ಡೀಫಾಲ್ಟ್‌ಗಳು',
      reasoning: 'ತಾರ್ಕಿಕತೆ',
      reasoningOff: 'ಆಫ್',
      defaultsFailed: 'ಮಾದರಿ ಡೀಫಾಲ್ಟ್‌ಗಳನ್ನು ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
      auxiliaryTitle: 'ಸಹಾಯಕ ಮಾದರಿಗಳು',
      resetAllToMain: 'ಎಲ್ಲವನ್ನೂ ಮುಖ್ಯ ಮಾದರಿಗೆ ಮರುಹೊಂದಿಸಿ',
      auxiliaryDesc:
        'ಸಹಾಯಕ ಕಾರ್ಯಗಳು ಡೀಫಾಲ್ಟ್ ಆಗಿ ಮುಖ್ಯ ಮಾದರಿಯಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ಅತಿಕ್ರಮಿಸಲು ಯಾವುದೇ ಕಾರ್ಯಕ್ಕೆ ಮೀಸಲಾದ ಮಾದರಿಯನ್ನು ನಿಗದಿಪಡಿಸಿ.',
      setToMain: 'ಮುಖ್ಯ ಮಾದರಿಗೆ ಹೊಂದಿಸಿ',
      change: 'ಬದಲಿಸಿ',
      autoUseMain: 'ಸ್ವಯಂ · ಮುಖ್ಯ ಮಾದರಿ ಬಳಸಿ',
      providerDefault: '(ಪೂರೈಕೆದಾರ ಡೀಫಾಲ್ಟ್)',
      fallbackAdd: 'ಫಾಲ್ಬ್ಯಾಕ್ ಸೇರಿಸಿ',
      fallbackEmpty: 'ಫಾಲ್ಬ್ಯಾಕ್ ಮಾದರಿಗಳಿಲ್ಲ — ಡೀಫಾಲ್ಟ್ ಮಾದರಿ ವಿಫಲವಾಗದಿದ್ದರೆ ಅದನ್ನೇ ಬಳಸಲಾಗುತ್ತದೆ.',
      notInCatalog: 'ಈ ಪೂರೈಕೆದಾರರ ಮಾದರಿ ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ — ಕರೆಗಳು ಬ್ಯಾಕಪ್‌ಗೆ ಫಾಲ್ಬ್ಯಾಕ್ ಆಗಬಹುದು.',
      tasks: {
        vision: {
          label: 'ದೃಶ್ಯ',
          hint: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ'
        },
        web_extract: {
          label: 'ವೆಬ್ ಹೊರತೆಗೆಯುವಿಕೆ',
          hint: 'ಪುಟ ಸಾರಾಂಶೀಕರಣ'
        },
        compression: {
          label: 'ಸಂಕೋಚನ',
          hint: 'ಸಂದರ್ಭ ಸಂಕೋಚನ'
        },
        skills_hub: {
          label: 'ಕೌಶಲ್ಯ ಕೇಂದ್ರ',
          hint: 'ಕೌಶಲ್ಯ ಹುಡುಕಾಟ'
        },
        approval: {
          label: 'ಅನುಮೋದನೆ',
          hint: 'ಸ್ಮಾರ್ಟ್ ಸ್ವಯಂ-ಅನುಮೋದನೆ'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP ಉಪಕರಣ ರೂಟಿಂಗ್'
        },
        title_generation: {
          label: 'ಶೀರ್ಷಿಕೆ ರಚನೆ',
          hint: 'ಸೆಷನ್ ಶೀರ್ಷಿಕೆಗಳು'
        },
        curator: {
          label: 'ಕ್ಯುರೇಟರ್',
          hint: 'ಕೌಶಲ್ಯ-ಬಳಕೆ ಪರಿಶೀಲನೆ'
        }
      },
      moaDesc:
        'Mixture of Agents ಪ್ರೈವೈಡರ್ ಅಡಿಯಲ್ಲಿ ಮಾಡೆಲ್‌ಗಳಾಗಿ ಕಾಣುವ ಹೆಸರಿಟ್ಟ ಪ್ರಿಸೆಟ್‌ಗಳನ್ನು ಕನ್ಫಿಗರ್ ಮಾಡಿ. ಅಗ್ರೆಗೇಟರ್ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಮಾಡೆಲ್ ಆಗಿದೆ - ಇದು ಟೂಲ್ ಲೂಪ್‌ನ ಪ್ರತಿ ಹೆಜ್ಜೆಯನ್ನು ನಡೆಸುತ್ತದೆ ಮತ್ತು ರನ್ ವೆಚ್ಚದ ಬಹುಭಾಗವನ್ನು ಅದರ ಪ್ರೈವೈಡರ್‌ಗೆ ಬಿಲ್ ಮಾಡಲಾಗುತ್ತದೆ.',
      staleAux: (count, names, provider) =>
        `${count} ಸಹಾಯಕ ಕಾರ್ಯ${count === 1 ? '' : 's'} (${names}) ಇನ್ನೂ ${provider} ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ನಿಮ್ಮ ಮುಖ್ಯ ಮಾದರಿಯಲ್ಲಿ ಅಲ್ಲ.`,
      otherProviders: 'ಇತರ ಪ್ರೈವೈಡರ್‌ಗಳು',
      setDefault: 'ಡಿಫಾಲ್ಟ್ ಹೊಂದಿಸಿ',
      addPreset: 'ಪ್ರಿಸೆಟ್ ಸೇರಿಸಿ',
      addReference: 'ರೆಫರೆನ್ಸ್ ಮಾಡೆಲ್ ಸೇರಿಸಿ',
      aggregator: 'ಅಗ್ರೆಗೇಟರ್'
    },
    providers: {
      connectAccount: 'ಖಾತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ',
      haveApiKey: 'ಬದಲಿಗೆ API ಕೀ ಇದೆಯೇ?',
      intro:
        'ಚಂದಾದಾರಿಕೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ — ನಕಲಿಸಲು API ಕೀ ಬೇಕಿಲ್ಲ. OpenAmer ನಿಮಗಾಗಿ ಬ್ರೌಸರ್ ಸೈನ್-ಇನ್ ಅನ್ನು ಇಲ್ಲೇ ಅಪ್ಲಿಕೇಶನ್ನಲ್ಲಿ ನಡೆಸುತ್ತದೆ.',
      connected: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      collapse: 'ಸಂಕುಚಿಸಿ',
      connectAnother: 'ಇನ್ನೊಂದು ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ',
      otherProviders: 'ಇತರ ಪೂರೈಕೆದಾರರು',
      disconnect: 'ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ',
      disconnectInTerminal: 'ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ (ಟರ್ಮಿನಲ್ನಲ್ಲಿ ತೆಗೆದುಹಾಕುವ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸುತ್ತದೆ)',
      removeConfirm: provider => `${provider} ಅನ್ನು ತೆಗೆದುಹಾಕಬೇಕೆ?`,
      removeExternalGeneric: provider => `${provider} ಅನ್ನು ಅದರ ಸ್ವಂತ CLI ನಿರ್ವಹಿಸುತ್ತದೆ — ಅಲ್ಲಿಯೇ ತೆಗೆದುಹಾಕಿ.`,
      removeKeyManaged: provider => `${provider} ಅನ್ನು API ಕೀಲಿಯಿಂದ ಸಂರಚಿಸಲಾಗಿದೆ. API ಕೀಲಿಗಳಿಂದ ಅದನ್ನು ತೆಗೆದುಹಾಕಿ.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಬೇಕೆ? ಇದು ಕ್ರೆಡೆನ್ಶಿಯಲ್ ಅನ್ನು ತೆರವುಗೊಳಿಸಲು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ "${command}" ಅನ್ನು ರನ್ ಮಾಡುತ್ತದೆ.`,
      removeTerminalRunning: provider => `ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ${provider} ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸುವಿಕೆಯನ್ನು ರನ್ ಮಾಡಲಾಗುತ್ತಿದೆ…`,
      removedTitle: 'ಖಾತೆ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
      removedMessage: provider => `${provider} ತೆಗೆದುಹಾಕಲಾಗಿದೆ.`,
      failedRemove: provider => `${provider} ಅನ್ನು ತೆಗೆದುಹಾಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
      noProviderKeys: 'ಯಾವುದೇ ಪೂರೈಕೆದಾರ API ಕೀಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      searchKeys: 'ಪೂರೈಕೆದಾರರನ್ನು ಹುಡುಕಿ…',
      noKeysMatch: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಪೂರೈಕೆದಾರರು ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.',
      localEndpoint: {
        title: 'ಸ್ಥಳೀಯ / ಕಸ್ಟಮ್ ಎಂಡ್ಪಾಯಿಂಟ್',
        description:
          'OpenAmer ಅನ್ನು ಯಾವುದೇ OpenAI-ಸಮ್ಮತ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ (Zyphra, vLLM, llama.cpp, Ollama, ಇತ್ಯಾದಿ) ತೋರಿಸಿ.'
      },
      loading: 'ಪ್ರೊವೈಡರ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...'
    },
    sessions: {
      loading: 'ಆರ್ಕೈವ್ ಮಾಡಿದ ಸೆಷನ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
      archivedTitle: 'ಆರ್ಕೈವ್ ಮಾಡಿದ ಸೆಷನ್‌ಗಳು',
      archivedIntro:
        'ಆರ್ಕೈವ್ ಮಾಡಿದ ಚಾಟ್‌ಗಳು ಸೈಡ್‌ಬಾರ್‌ನಿಂದ ಮರೆಯಾಗುತ್ತವೆ ಆದರೆ ಅವುಗಳ ಎಲ್ಲಾ ಸಂದೇಶಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಆರ್ಕೈವ್ ಮಾಡಲು ಸೈಡ್‌ಬಾರ್‌ನಲ್ಲಿ ಚಾಟ್ ಮೇಲೆ Ctrl/⌘-ಕ್ಲಿಕ್ ಮಾಡಿ.',
      emptyArchivedTitle: 'ಆರ್ಕೈವ್ ಮಾಡಿದ್ದು ಏನೂ ಇಲ್ಲ',
      emptyArchivedDesc: 'ಇಲ್ಲಿ ಮರೆಮಾಡಲು ಚಾಟ್ ಅನ್ನು ಆರ್ಕೈವ್ ಮಾಡಿ.',
      unarchive: 'ಆರ್ಕೈವ್ ತೆಗೆದುಹಾಕಿ',
      deletePermanently: 'ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      deleteConfirm: title => `"${title}" ಅನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬೇಕೆ? ಇದನ್ನು ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.`,
      autoArchiveTitle: 'ಹಳೆಯ ಚಾಟ್‌ಗಳನ್ನು ಸ್ವಯಂ-ಆರ್ಕೈವ್ ಮಾಡಿ',
      autoArchiveDesc:
        'ಸ್ವಲ್ಪ ಸಮಯದಿಂದ ನೀವು ಸ್ಪರ್ಶಿಸದ ಚಾಟ್‌ಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆರ್ಕೈವ್ ಮಾಡಿ. ಪಿನ್ ಮಾಡಿದ ಚಾಟ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಆರ್ಕೈವ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ, ಮತ್ತು ಏನನ್ನೂ ಅಳಿಸಲಾಗುವುದಿಲ್ಲ — ಆರ್ಕೈವ್ ಮಾಡಿದ ಚಾಟ್‌ಗಳು ಇಲ್ಲಿಗೆ ಸರಿಯುತ್ತವೆ.',
      autoArchiveDaysLabel: 'ಇದರ ನಂತರ ಆರ್ಕೈವ್',
      autoArchiveDaysUnit: 'ನಿಷ್ಕ್ರಿಯತೆಯ ದಿನಗಳು',
      autoArchiveFailed: 'ಸ್ವಯಂ-ಆರ್ಕೈವ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      defaultDirTitle: 'ಡೀಫಾಲ್ಟ್ ಪ್ರಾಜೆಕ್ಟ್ ಡೈರೆಕ್ಟರಿ',
      defaultDirDesc:
        'ನೀವು ಬೇರೆ ಆಯ್ಕೆ ಮಾಡದಿದ್ದರೆ ಹೊಸ ಸೆಷನ್‌ಗಳು ಈ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಪ್ರಾರಂಭವಾಗುತ್ತವೆ. ನಿಮ್ಮ ಹೋಮ್ ಡೈರೆಕ್ಟರಿ ಬಳಸಲು ಇದನ್ನು ಸೆಟ್ ಮಾಡದೆ ಬಿಡಿ.',
      defaultDirUpdated: 'ಡೀಫಾಲ್ಟ್ ಪ್ರಾಜೆಕ್ಟ್ ಡೈರೆಕ್ಟರಿ ನವೀಕರಿಸಲಾಗಿದೆ — ಇದು ಜಾರಿಗೆ ಬರಲು ಹೊಸ ಚಾಟ್ (Ctrl/⌘+N) ಪ್ರಾರಂಭಿಸಿ',
      defaultsTo: label => `${label} ಗೆ ಡಿಫಾಲ್ಟ್ ಆಗಿದೆ.`,
      change: 'ಬದಲಾಯಿಸಿ',
      choose: 'ಆಯ್ಕೆಮಾಡಿ',
      clear: 'ತೆರವುಗೊಳಿಸಿ',
      notSet: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
      failedLoad: 'ಆರ್ಕೈವ್ ಮಾಡಿದ ಸೆಷನ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      unarchiveFailed: 'ಆರ್ಕೈವ್ ತೆರೆಯುವುದು ವಿಫಲವಾಗಿದೆ',
      deleteFailed: 'ಅಳಿಸುವುದು ವಿಫಲವಾಗಿದೆ',
      updateDirFailed: 'ಡೀಫಾಲ್ಟ್ ಡೈರೆಕ್ಟರಿಯನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      clearDirFailed: 'ಡೀಫಾಲ್ಟ್ ಡೈರೆಕ್ಟರಿಯನ್ನು ತೆರವುಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ'
    },
    toolsets: {
      loadingConfig: 'ಸಂರಚನೆಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
      savedTitle: 'ರುಜುವಾತು ಉಳಿಸಲಾಗಿದೆ',
      savedMessage: key => `${key} ನವೀಕರಿಸಲಾಗಿದೆ.`,
      removedTitle: 'ರುಜುವಾತು ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
      removedMessage: key => `${key} ತೆಗೆದುಹಾಕಲಾಗಿದೆ.`,
      failedSave: key => `${key} ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ`,
      failedRemove: key => `${key} ತೆಗೆದುಹಾಕಲು ವಿಫಲವಾಗಿದೆ`,
      failedReveal: key => `${key} ಅನ್ನು ರಿವೀಲ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      removeConfirm: key => `.env ನಿಂದ ${key} ಅನ್ನು ತೆಗೆದುಹಾಕಬೇಕೆ?`,
      set: 'ಸೆಟ್ ಮಾಡಿ',
      notSet: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
      selectedTitle: 'ಪೂರೈಕೆದಾರರನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ',
      selectedMessage: provider => `${provider} ಈಗ ಸಕ್ರಿಯವಾಗಿದೆ.`,
      failedSelect: provider => `${provider} ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      failedLoad: 'ಉಪಕರಣ ಸಂರಚನೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
      noProviderOptions:
        'ಈ ಉಪಕರಣ ಸೆಟ್‌ಗೆ ಪೂರೈಕೆದಾರರ ಆಯ್ಕೆಗಳಿಲ್ಲ — ಅದನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ, ಅದು ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸೆಟಪ್‌ನೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      noProviders: 'ಈ ಉಪಕರಣ ಸೆಟ್‌ಗೆ ಈಗ ಯಾವುದೇ ಪೂರೈಕೆದಾರರು ಲಭ್ಯವಿಲ್ಲ.',
      ready: 'ಸಿದ್ಧ',
      needsSignIn: 'ಸೈನ್-ಇನ್ ಅಗತ್ಯವಿದೆ',
      needsSetup: 'ಸೆಟಪ್ ಅಗತ್ಯವಿದೆ',
      openamerIncluded: 'OpenAmer ಚಂದಾದಾರಿಕೆಯೊಂದಿಗೆ ಸೇರಿಸಲಾಗಿದೆ — ಸಕ್ರಿಯಗೊಳಿಸಲು OpenAmer Portal ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      openamerAuthNeededTitle: 'OpenAmer Portal ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      openamerAuthNeededMessage: provider =>
        `${provider} ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ನೀವು OpenAmer ಪೋರ್ಟಲ್‌ಗೆ ಸೈನ್ ಇನ್ ಮಾಡುವವರೆಗೆ ಸಕ್ರಿಯವಾಗುವುದಿಲ್ಲ.`,
      openamerAuthSignIn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
      openamerAuthDoneTitle: 'OpenAmer Portal ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      openamerAuthDoneMessage: 'ನಿಮ್ಮ ಚಂದಾದಾರಿಕೆ ಬ್ಯಾಕೆಂಡ್‌ಗಳು ಈಗ ಸಕ್ರಿಯವಾಗಿವೆ.',
      openamerAuthFailed: 'OpenAmer Portal ಸೈನ್ ಇನ್ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ',
      noApiKeyRequired: 'API ಕೀ ಅಗತ್ಯವಿಲ್ಲ.',
      postSetupHint: step =>
        `ಈ ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಒಂದು ಬಾರಿ ಇನ್‌ಸ್ಟಾಲ್ ಅಗತ್ಯವಿದೆ (${step}). ಇದು ಈ ಯಂತ್ರದಲ್ಲಿ ರನ್ ಆಗುತ್ತದೆ — ಕೆಲವು ನಿಮಿಷಗಳು ತೆಗೆದುಕೊಳ್ಳಬಹುದು.`,
      postSetupInstalledHint: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ. ಏನಾದರೂ ಕೆಟ್ಟಿದ್ದರೆ ಮಾತ್ರ ಸೆಟಪ್ ಅನ್ನು ಮತ್ತೆ ರನ್ ಮಾಡಿ.',
      postSetupRun: 'ಸೆಟಪ್ ರನ್ ಮಾಡಿ',
      postSetupRerun: 'ಸೆಟಪ್ ಮತ್ತೆ ರನ್ ಮಾಡಿ',
      postSetupInstalled: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      postSetupRunning: 'ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ…',
      postSetupStarting: 'ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ…',
      postSetupCompleteTitle: 'ಸೆಟಪ್ ಪೂರ್ಣಗೊಂಡಿದೆ',
      postSetupCompleteMessage: step => `${step} ಸ್ಥಾಪಿಸಲಾಗಿದೆ.`,
      postSetupErrorTitle: 'ಸೆಟಪ್ ದೋಷಗಳೊಂದಿಗೆ ಮುಗಿದಿದೆ',
      postSetupErrorMessage: step => `${step} ಲಾಗ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ.`,
      postSetupFailed: step => `${step} ಸೆಟಪ್ ರನ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      webSearchActive: backend => `ಹುಡುಕಿ: ${backend}`,
      webExtractActive: backend => `ತೆಗೆಯಿರಿ: ${backend}`,
      webCapabilityUnset: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
      webUseForSearch: 'ಹುಡುಕಾಟಕ್ಕೆ ಬಳಸಿ',
      webUseForExtract: 'ಎಕ್ಸ್ಟ್ರಾಕ್ಟ್‌ಗೆ ಬಳಸಿ',
      webUsedForSearch: 'ಹುಡುಕಾಟ ಬ್ಯಾಕೆಂಡ್',
      webUsedForExtract: 'ಎಕ್ಸ್ಟ್ರಾಕ್ಟ್ ಬ್ಯಾಕೆಂಡ್',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ಈಗ ವೆಬ್ ${capability} ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.`,
      failedSelectCapability: provider => `${provider} ಅನ್ನು ಸೆಟ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      loadingModels: 'ಮಾದರಿ ಕ್ಯಾಟಲಾಗ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      modelSectionTitle: 'ಮಾಡೆಲ್',
      modelCount: count => `${count} ಮಾದರಿ${count === 1 ? '' : 's'}`,
      modelInUse: 'ಬಳಕೆಯಲ್ಲಿದೆ',
      modelDefault: 'ಡೀಫಾಲ್ಟ್',
      modelInactiveHint: 'ಇದರ ಮಾಡೆಲ್ ಬದಲಿಸಲು ಮೊದಲು ಈ ಬ್ಯಾಕೆಂಡ್ ಆಯ್ಕೆಮಾಡಿ.',
      modelSelectedTitle: 'ಮಾಡೆಲ್ ಆಯ್ಕೆಯಾಗಿದೆ',
      modelSelectedMessage: model => `${model} ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      failedSelectModel: model => `${model} ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
      terminalBackend: {
        sectionTitle: 'ಕಾರ್ಯನಿರ್ವಹಣಾ ಬ್ಯಾಕೆಂಡ್',
        loading: 'ಕಾರ್ಯನಿರ್ವಹಣಾ ಬ್ಯಾಕೆಂಡ್ಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…',
        failedLoad: 'ಟರ್ಮಿನಲ್ ಬ್ಯಾಕೆಂಡ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
        ready: 'ಸಿದ್ಧ',
        needsSetup: 'ಸೆಟಪ್ ಅಗತ್ಯವಿದೆ',
        unavailable: 'ಲಭ್ಯವಿಲ್ಲ',
        inUse: 'ಬಳಕೆಯಲ್ಲಿದೆ',
        selectedTitle: 'ಬ್ಯಾಕೆಂಡ್ ಆಯ್ಕೆಯಾಗಿದೆ',
        selectedMessage: backend =>
          `ಟರ್ಮಿನಲ್ ಕಮಾಂಡ್‌ಗಳು ಈಗ ${backend} ಮೂಲಕ ರನ್ ಆಗುತ್ತವೆ. ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
        failedSelect: backend => `${backend} ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
        needsSetupHint: 'ಈಗ ಈ ಬ್ಯಾಕೆಂಡ್ ಆಯ್ಕೆಮಾಡಬಹುದು — ಸೆಟಪ್ ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ ಆಜ್ಞೆಗಳು ವಿಫಲವಾಗುತ್ತವೆ.'
      }
    },
    customEndpoints: {
      title: 'ಕಸ್ಟಮ್ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳು',
      delete: 'ಎಂಡ್‌ಪಾಯಿಂಟ್ ಅಳಿಸಿ',
      emptyTitle: 'ಕಸ್ಟಮ್ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳಿಲ್ಲ',
      emptyDesc: 'ಕೆಳಗೆ OpenAI-ಹೊಂದಾಣಿಕೆಯ ಎಂಡ್‌ಪಾಯಿಂಟ್ ಸೇರಿಸಿ.',
      providerId: 'ಪ್ರೊವೈಡರ್ ID',
      endpointUrl: 'ಎಂಡ್‌ಪಾಯಿಂಟ್ URL',
      defaultModel: 'ಡೀಫಾಲ್ಟ್ ಮಾದರಿ',
      apiKey: 'API ಕೀ',
      useForNewChats: 'ಹೊಸ ಚಾಟ್‌ಗಳಿಗೆ ಬಳಸಿ',
      discover: 'ಮಾದರಿಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      newEndpoint: 'ಹೊಸ ಅಂತಿಮ ಬಿಂದು'
    },
    computerUse: {
      checking: 'ಕಂಪ್ಯೂಟರ್ ಬಳಕೆ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…',
      installHint: 'ಈ ಯಂತ್ರವನ್ನು ಚಾಲನೆ ಮಾಡಲು ಕೆಳಗಿನ cua-driver ಬ್ಯಾಕೆಂಡ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ.',
      screenRecording: 'ಸ್ಕ್ರೀನ್ ದಾಖಲಾತಿ',
      driverHealth: 'ಡ್ರೈವರ್ ಆರೋಗ್ಯ',
      ready: 'ಕಂಪ್ಯೂಟರ್ ಬಳಕೆ ಸಿದ್ಧವಾಗಿದೆ. ಏಜೆಂಟ್‌ಗೆ ಒಂದು ಅಪ್ಲಿಕೇಶನ್ ಸೆರೆಹಿಡಿಯಲು ಮತ್ತು ಕ್ಲಿಕ್ ಮಾಡಲು ಕೇಳಿ.'
    },
    uninstall: {
      dangerZone: 'ಅಪಾಯ ವಲಯ',
      confirm: 'ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ದೃಢೀಕರಿಸಿ',
      action: 'OpenAmer ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      guiTitle: 'Chat GUI ಮಾತ್ರ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      guiDesc:
        'ಈ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ. OpenAmer ಏಜೆಂಟ್, ನಿಮ್ಮ ಸಂರಚನೆ, ಮತ್ತು ಚಾಟ್‌ಗಳು ಎಲ್ಲವೂ ಉಳಿಯುತ್ತವೆ.',
      guiConsequence: 'ಡೆಸ್ಕ್‌ಟಾಪ್ Chat GUI (ಈ ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು ಅದರ ಡೇಟಾ)',
      liteTitle: 'GUI + ಏಜೆಂಟ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ, ನನ್ನ ಡೇಟಾವನ್ನು ಉಳಿಸಿ',
      liteDesc:
        'ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು OpenAmer ಏಜೆಂಟ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ, ಆದರೆ ಸಂರಚನೆ, ಚಾಟ್‌ಗಳು, ಮತ್ತು ರಹಸ್ಯಗಳನ್ನು ಭವಿಷ್ಯದ ಮರುಸ್ಥಾಪನೆಗಾಗಿ ಉಳಿಸಿ.',
      liteConsequence: 'Chat GUI ಮತ್ತು OpenAmer ಏಜೆಂಟ್ (ಸಂರಚನೆ, ಚಾಟ್‌ಗಳು, ಮತ್ತು ರಹಸ್ಯಗಳು ಉಳಿಯುತ್ತವೆ)',
      fullTitle: 'ಎಲ್ಲವನ್ನೂ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      fullDesc:
        'ಅಪ್ಲಿಕೇಶನ್, ಏಜೆಂಟ್, ಮತ್ತು ಎಲ್ಲಾ ಬಳಕೆದಾರ ಡೇಟಾ - ಸಂರಚನೆ, ಚಾಟ್‌ಗಳು, ವೇಳಾಪಟ್ಟಿಯ ಕೆಲಸಗಳು, ರಹಸ್ಯಗಳು, ಲಾಗ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
      fullConsequence:
        'ಎಲ್ಲವನ್ನೂ - Chat GUI, OpenAmer ಏಜೆಂಟ್, ಮತ್ತು ನಿಮ್ಮ ಎಲ್ಲಾ ಸಂರಚನೆ, ಚಾಟ್‌ಗಳು, ರಹಸ್ಯಗಳು, ಮತ್ತು ಲಾಗ್‌ಗಳು'
    },
    billingUi: {
      threshold: 'ಮಿತಿ',
      thresholdAria: 'ಸ್ವಯಂ-ಪುನಃಪೂರಣ ಮಿತಿ',
      reloadTo: 'ಮರುಲೋಡ್ ಮಾಡಿ',
      reloadToAria: 'ಸ್ವಯಂ-ಪುನಃಪೂರಣ ಮರುಲೋಡ್-ಟು ಮೊತ್ತ',
      turnOffQuestion: 'ಸ್ವಯಂ-ಪುನಃಪೂರಣವನ್ನು ನಿಲ್ಲಿಸಬೇಕೇ?',
      turnOff: 'ನಿಲ್ಲಿಸಿ',
      disable: 'ಅಶಕ್ತಗೊಳಿಸಿ',
      openVerification: 'ಪರಿಶೀಲನಾ ಪುಟ ತೆರೆಯಿರಿ',
      dismiss: 'ವಜಾಗೊಳಿಸಿ',
      waiting: 'ಪರಿಶೀಲನಾ ಲಿಂಕ್‌ಗಾಗಿ ನಿರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ…',
      verifyToContinue: 'ಮುಂದುವರಿಯಲು ಪರಿಶೀಲಿಸಿ',
      openPortal: 'ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ',
      currentPlan: 'ಪ್ರಸ್ತುತ ಯೋಜನೆ',
      scheduled: 'ನಿಗದಿತವಾಗಿದೆ',
      downgrade: 'ಡೌನ್‌ಗ್ರೇಡ್',
      backToBilling: 'ಬಿಲ್ಲಿಂಗ್‌ಗೆ ಹಿಂತಿರುಗಿ',
      plans: 'ಯೋಜನೆಗಳು',
      noPlans: 'ಈಗ ಬದಲಾಯಿಸಲು ಯಾವುದೇ ಯೋಜನೆಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ'
    },
    memoryProvider: {
      loadFailed: error => `ಮೆಮೊರಿ ಪ್ರೊವೈಡರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ: ${error}`,
      retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      loading: 'ಮೆಮೊರಿ ಪ್ರೊವೈಡರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      settingsTitle: label => `${label} ಸೆಟ್ಟಿಂಗ್‌ಗಳು`,
      pillSet: label => `${label} ಸೆಟ್ ಆಗಿದೆ`,
      pillUnset: label => `${label} ಸೆಟ್ ಆಗಿಲ್ಲ`,
      fullConfig: 'ಪೂರ್ಣ ಕಾನ್ಫಿಗ್…'
    }
  },
  skills: {
    tabSkills: 'ಕೌಶಲ್ಯಗಳು',
    tabToolsets: 'ಉಪಕರಣಗಳು',
    tabMcp: 'ಎಂಸಿಪಿ',
    tabHub: 'ಬ್ರೌಸ್ ಹಬ್',
    all: 'ಎಲ್ಲಾ',
    searchSkills: 'ಕೌಶಲ್ಯಗಳನ್ನು ಹುಡುಕಿ...',
    searchToolsets: 'ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ...',
    refresh: 'ಕೌಶಲ್ಯಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    refreshing: 'ಕೌಶಲ್ಯಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    loading: 'ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    noSkillsTitle: 'ಯಾವುದೇ ಕೌಶಲ್ಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    noSkillsDesc: 'ಹೆಚ್ಚು ವ್ಯಾಪಕ ಹುಡುಕಾಟ ಅಥವಾ ಬೇರೆ ವರ್ಗ ಪ್ರಯತ್ನಿಸಿ.',
    noToolsetsTitle: 'ಯಾವುದೇ ಉಪಕರಣಸಮೂಹಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    noToolsetsDesc: 'ಹೆಚ್ಚು ವ್ಯಾಪಕ ಹುಡುಕಾಟ ಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಿಸಿ.',
    noDescription: 'ವಿವರಣೆ ಇಲ್ಲ.',
    configured: 'ಸಂರಚಿಸಲಾಗಿದೆ',
    needsKeys: 'ಕೀಗಳು ಅಗತ್ಯ',
    visionModelHint:
      'ವಿಷನ್ ನಿಮ್ಮ ಸಹಾಯಕ ಮಾದರಿ ಸಂರಚನೆಯನ್ನು ಬಳಸುತ್ತದೆ — ಚಿತ್ರ-ಸಾಮರ್ಥ್ಯ ಮಾದರಿ ಅಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಲ್ಪಡುತ್ತದೆ, ಇಲ್ಲಿ ಪ್ರತಿ-ಪ್ರೊವೈಡರ್ ಅಲ್ಲ.',
    visionModelLink: 'ಸೆಟ್ಟಿಂಗ್ಸ್ → ಮಾದರಿಗಳಲ್ಲಿ ವಿಷನ್ ಮಾದರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ಪರಿಕರ ಸಮೂಹಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ`,
    configureToolset: label => `${label} ಕಾನ್ಫಿಗರ್ ಮಾಡಿ`,
    toggleToolset: label => `${label} ಟೂಲ್‌ಸೆಟ್ ಟೋಗಲ್ ಮಾಡಿ`,
    skillsLoadFailed: 'ಕೌಶಲ್ಯಗಳು ಲೋಡ್ ಆಗಲು ವಿಫಲವಾಯಿತು',
    toolsetsRefreshFailed: 'ಟೂಲ್ಸೆಟ್ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    skillEnabled: 'ಕೌಶಲ್ಯ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    skillDisabled: 'ಕೌಶಲ್ಯ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    toolsetEnabled: 'ಟೂಲ್ಸೆಟ್ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    toolsetDisabled: 'ಟೂಲ್ಸೆಟ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    appliesToNewSessions: name => `${name} ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`,
    failedToUpdate: name => `${name} ಅನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
    sortMostUsed: 'ಹೆಚ್ಚು ಬಳಸಲಾದ',
    sortAlpha: 'ಅ–ಹ',
    sortMostUsedDesc: '↓ ಹೆಚ್ಚು ಬಳಸಲಾಗಿದೆ',
    sortLeastUsedAsc: '↑ ಕಡಿಮೆ ಬಳಸಲಾಗಿದೆ',
    enableAll: 'ಎಲ್ಲವನ್ನೂ ಸಕ್ರಿಯಗೊಳಿಸಿ',
    disableAll: 'ಎಲ್ಲವನ್ನೂ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
    disableUnused: 'ಬಳಸದಿರುವುದನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
    bulkUpdated: count => `ಹೊಸ ಅವಧಿಗಳಿಗಾಗಿ ${count} ${count === 1 ? 'item' : 'items'} ನವೀಕರಿಸಲಾಗಿದೆ.`,
    bulkNoChange: 'ಬದಲಾಯಿಸಲು ಏನೂ ಇಲ್ಲ.',
    usageCount: count => `ಬಳಸಲಾಗಿದೆ ${count}×`,
    provenance: {
      agent: 'ಕಲಿತಿದೆ',
      bundled: 'ಒಳನಿರ್ಮಿತ',
      hub: 'ಹಬ್'
    },
    emptyNoneFound: noun => `${noun} ಕಂಡುಬಂದಿಲ್ಲ`,
    emptyNothingMatches: query => `“${query}” ಗೆ ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯಿಲ್ಲ.`,
    emptyNoneAvailable: noun => `ಇನ್ನೂ ಯಾವುದೇ ${noun} ಲಭ್ಯವಿಲ್ಲ.`,
    changesApplyNewSessions: 'ಬದಲಾವಣೆಗಳು ಹೊಸ ಸೆಷನ್‌ಗಳಿಗೆ ಅನ್ವಯವಾಗುತ್ತವೆ.',
    skillUpdated: 'ಕೌಶಲ್ಯ ನವೀಕರಿಸಲಾಗಿದೆ',
    edit: 'ಸಂಪಾದಿಸಿ',
    archive: 'ಆರ್ಕೈವ್',
    skillArchivedTitle: 'ಕೌಶಲ್ಯ ಆರ್ಕೈವ್ ಮಾಡಲಾಗಿದೆ',
    skillArchivedMessage: 'openamer curator restore ಮೂಲಕ ಮರುಸ್ಥಾಪಿಸಬಹುದು.',
    hub: {
      searchPlaceholder: 'ಕೌಶಲ್ಯ ಹಬ್ ಹುಡುಕಿ',
      search: 'ಹುಡುಕಿ',
      searching: 'ಹುಡುಕುತ್ತಿದೆ...',
      connectingHubs: 'ಕೌಶಲ್ಯ ಹಬ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದೆ...',
      connectedHubs: 'ಸಂಪರ್ಕಿತ ಹಬ್‌ಗಳು:',
      featured: 'ವಿಶೇಷ ಕೌಶಲ್ಯಗಳು',
      landingHint:
        'ಅಧಿಕೃತ ಸೂಚ್ಯಂಕ, GitHub ಮತ್ತು ಸಮುದಾಯ ಮೂಲಗಳಿಂದ ಸ್ಥಾಪಿಸಬಹುದಾದ ಕೌಶಲ್ಯಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಲು ಹಬ್ ಅನ್ನು ಹುಡುಕಿ.',
      noResults: 'ಹಬ್‌ನಲ್ಲಿ ಹೊಂದುವ ಕೌಶಲ್ಯಗಳು ಸಿಗಲಿಲ್ಲ.',
      resultCount: (count, ms) => `${count} ಫಲಿತಾಂಶ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ಸಮಯ ಮೀರಿತು: ${sources}`,
      installed: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      install: 'ಸ್ಥಾಪಿಸಿ',
      installing: 'ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ...',
      uninstall: 'ಅನ್‌ಸ್ಥಾಪಿಸಿ',
      uninstalling: 'ಅನ್‌ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ...',
      updateAll: 'ಸ್ಥಾಪಿಸಿದವುಗಳನ್ನು ನವೀಕರಿಸಿ',
      updating: 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
      preview: 'ಮುನ್ನೋಟ',
      scan: 'ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
      scanning: 'ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      close: 'ಮುಚ್ಚಿ',
      files: 'ಫೈಲ್‌ಗಳು',
      noReadme: 'ಈ ಕೌಶಲ್ಯಕ್ಕೆ SKILL.md ಮುನ್ನೋಟವಿಲ್ಲ.',
      trust: {
        builtin: 'ಒಳನಿರ್ಮಿತ',
        trusted: 'ವಿಶ್ವಾಸಾರ್ಹ',
        community: 'ಸಮುದಾಯ'
      },
      verdictSafe: 'ಸುರಕ್ಷಿತ',
      verdictCaution: 'ಎಚ್ಚರಿಕೆ',
      verdictDangerous: 'ಅಪಾಯಕಾರಿ',
      policyAllow: 'ಸ್ಥಾಪನೆಗೆ ಅನುಮತಿಸಲಾಗಿದೆ',
      policyAsk: 'ಸ್ಥಾಪಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
      policyBlock: 'ನೀತಿಯಿಂದ ಸ್ಥಾಪನೆ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ',
      findings: count => `${count} ಪತ್ತೆ${count === 1 ? '' : 's'}`,
      noFindings: 'ಯಾವುದೇ ಭದ್ರತಾ ಸಮಸ್ಯೆಗಳಿಲ್ಲ.',
      installStarted: name => `ಇನ್‌ಸ್ಟಾಲಿಂಗ್ ${name}...`,
      uninstallStarted: name => `ಅನ್‌ಇನ್‌ಸ್ಟಾಲಿಂಗ್ ${name}...`,
      updateStarted: 'ಸ್ಥಾಪಿತ ಕೌಶಲಗಳನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
      actionFailed: 'ಕೌಶಲ ಕ್ರಿಯೆ ವಿಫಲವಾಗಿದೆ',
      actionLog: 'ಕ್ರಿಯೆ ಲಾಗ್',
      loadFailed: 'ಕೌಶಲ ಹಬ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ',
      previewFailed: 'ಕೌಶಲ ಪೂರ್ವವೀಕ್ಷಣೆ ವಿಫಲವಾಗಿದೆ',
      scanFailed: 'ಭದ್ರತಾ ಸ್ಕ್ಯಾನ್ ವಿಫಲವಾಗಿದೆ',
      searchFailed: 'ಹಬ್ ಹುಡುಕಾಟ ವಿಫಲವಾಗಿದೆ'
    },
    tabPlugins: 'ಪ್ಲಗಿನ್‌ಗಳು',
    searchPlugins: 'ಪ್ಲಗಿನ್‌ಗಳನ್ನು ಹುಡುಕಿ...',
    pluginsCount: n => `${n} ಪ್ಲಗಿನ್‌ಗಳು`,
    pluginsEmptyTitle: 'ಯಾವುದೇ ಪ್ಲಗಿನ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    pluginsEmptyDesc:
      'ಮೇಲಿನ Git ರಿಪಾಸಿಟರಿಯಿಂದ ಒಂದನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ — ಪ್ಲಗಿನ್‌ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುವವರೆಗೆ ಅವು ನಿಷ್ಕ್ರಿಯವಾಗಿರುತ್ತವೆ.',
    pluginsNoMatch: 'ಈ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಪ್ಲಗಿನ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
    pluginsLoadFailed: 'ಪ್ಲಗಿನ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    pluginsInstall: 'ಸ್ಥಾಪಿಸಿ',
    pluginsInstallOk: name => `ಪ್ಲಗಿನ್ "${name}" ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ`,
    pluginsInstallFailed: 'ಇನ್‌ಸ್ಟಾಲೇಶನ್ ವಿಫಲವಾಗಿದೆ',
    pluginsInstallPlaceholder: 'owner/repo ಅಥವಾ https://github.com/owner/repo',
    pluginsRescan: 'ಮರುಪರಿಶೀಲಿಸಿ',
    pluginsRescanFailed: 'ಮರುಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ',
    pluginsStatusDisabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    pluginsStatusEnabled: 'ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    pluginsSearchFailed: 'GitHub ಹುಡುಕಾಟ ವಿಫಲವಾಗಿದೆ',
    pluginsDiscoverAction: query => `GitHub ನಲ್ಲಿ "${query}" ಗಾಗಿ ಹುಡುಕಿ`,
    pluginsDiscoverResults: (n, query) => `${n} openamer-plugin ಟ್ಯಾಗ್ ಮಾಡಲಾಗಿರುವ "${query}" ರೆಪೋಸಿಟರಿಗಳು`,
    pluginsDiscoverEmpty: query =>
      `GitHub ನಲ್ಲಿ "${query}" ಗೆ ಸಂಬಂಧಿಸಿದ ಏನೂ ಇಲ್ಲ — ಈ ಹುಡುಕಾಟವು openamer-plugin ವಿಷಯವನ್ನು ಹೊಂದಿರುವ ರಿಪಾಸಿಟರಿಗಳನ್ನು ಮಾತ್ರ ಹುಡುಕುತ್ತದೆ ಮತ್ತು ಅನ್-ಅಥೆಂಟಿಕೇಟೆಡ್ GitHub ಹುಡುಕಾಟಕ್ಕೆ ಮಿತಿ ಇದೆ. ಬದಲಿಗೆ ನಿಖರವಾದ owner/repo ಅನ್ನು ಮೇಲೆ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.`,
    pluginsStatusInactive: 'ನಿಷ್ಕ್ರಿಯ',
    pluginsToggleFailed: 'ಪ್ಲಗಿನ್ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ'
  },
  starmap: {
    title: 'ಮೆಮೊರಿ ಗ್ರಾಫ್',
    subtitle: (nodes, clusters) => `${nodes} ಕೌಶಲ್ಯಗಳು ${clusters} ವರ್ಗಗಳಲ್ಲಿವೆ`,
    close: 'ಮೆಮೊರಿ ಗ್ರಾಫ್ ಮುಚ್ಚಿ',
    refresh: 'ರಿಫ್ರೆಶ್',
    memory: 'ಮೆಮೊರಿ',
    filterAll: 'ಎಲ್ಲಾ',
    filterUsed: 'ಬಳಸಲಾಗಿದೆ',
    filterLearned: 'ಕಲಿತದ್ದು',
    viewGraph: 'ಗ್ರಾಫ್',
    loadFailed: 'ಮೆಮೊರಿ ಗ್ರಾಫ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
    emptyTitle: 'ಇನ್ನೂ ಏನನ್ನೂ ಕಲಿತಿಲ್ಲ',
    emptyDesc: 'OpenAmer ನಿಮ್ಮ ಕೆಲಸಕ್ಕಾಗಿ ಕೌಶಲ್ಯಗಳು ಮತ್ತು ನೆನಪುಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತಿದ್ದಂತೆ, ಅವು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    share: 'ನಕ್ಷೆ ಹಂಚಿಕೊಳ್ಳಿ',
    shareHint:
      'ಈ ನಕ್ಷೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಕೋಡ್ ನಕಲಿಸಿ, ಅಥವಾ ಲೋಡ್ ಮಾಡಲು ಒಂದನ್ನು ಅಂಟಿಸಿ. ಇದು ಕೇವಲ ಲೇಔಟ್ ಅನ್ನು ಒಳಗೊಂಡಿದೆ, ನಿಮ್ಮ ಮೆಮೊರಿ ಅಥವಾ ಕೌಶಲ್ಯ ಪಠ್ಯವಲ್ಲ.',
    shareTitle: 'ನಕ್ಷೆ ಆಮದು / ರಫ್ತು',
    sharePlaceholder: 'ನಕ್ಷೆ ಕೋಡ್ ಅಂಟಿಸಿ…',
    copy: 'ನಕ್ಷೆ ಕೋಡ್ ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ!',
    importMap: 'ನಕ್ಷೆ ಆಮದು ಮಾಡಿ',
    importBtn: 'ಲೋಡ್ ಮಾಡಿ',
    importEmpty: 'ಲೋಡ್ ಮಾಡಲು ನಕ್ಷೆ ಕೋಡ್ ಅಂಟಿಸಿ.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ಹೊಂದಿರುವ ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.`,
    importedBadge: 'ಆಮದು ಮಾಡಿದ ನಕ್ಷೆ',
    resetToMine: 'ನನ್ನ ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ'
  },
  agents: {
    close: 'ಏಜೆಂಟ್ಗಳನ್ನು ಮುಚ್ಚಿ',
    title: 'ಸ್ಪಾನ್ ವೃಕ್ಷ',
    subtitle: 'ಪ್ರಸ್ತುತ ಸರದಿಗೆ ಲೈವ್ ಉಪಏಜೆಂಟ್ ಚಟುವಟಿಕೆ.',
    emptyTitle: 'ಲೈವ್ ಉಪಏಜೆಂಟ್ಗಳಿಲ್ಲ',
    emptyDesc: 'ಒಂದು ಸರದಿ ಕೆಲಸವನ್ನು ನಿಯೋಜಿಸಿದಾಗ, ಚೈಲ್ಡ್ ಏಜೆಂಟ್ಗಳು ತಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಇಲ್ಲಿ ಸ್ಟ್ರೀಮ್ ಮಾಡುತ್ತವೆ.',
    running: 'ನಡೆಯುತ್ತಿದೆ',
    failed: 'ವಿಫಲವಾಗಿದೆ',
    done: 'ಮುಗಿದಿದೆ',
    streaming: 'ಸ್ಟ್ರೀಮಿಂಗ್',
    files: 'ಫೈಲ್ಗಳು',
    moreFiles: count => `+${count} ಹೆಚ್ಚಿನ ಫೈಲ್‌ಗಳು`,
    delegation: index => `ಡೆಲಿಗೇಶನ್ ${index}`,
    workers: count => `${count} ಕಾರ್ಯಕರ್ತರು`,
    workersActive: count => `${count} ಸಕ್ರಿಯ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ಸಕ್ರಿಯ`,
    failedCount: count => `${count} ವಿಫಲ`,
    toolsCount: count => `${count} ಪರಿಕರಗಳು`,
    filesCount: count => `${count} ಕಡತಗಳು`,
    updatedAgo: age => `ಅಪ್‌ಡೇಟ್ ಮಾಡಲಾಗಿದೆ ${age}`,
    ageNow: 'ಈಗ',
    ageSeconds: seconds => `${seconds} ಸೆಕೆಂಡುಗಳ ಹಿಂದೆ`,
    ageMinutes: minutes => `${minutes} ನಿಮಿಷಗಳ ಹಿಂದೆ`,
    ageHours: hours => `${hours} ಗಂಟೆಗಳ ಹಿಂದೆ`,
    ageDays: days => `${days} ದಿನಗಳ ಹಿಂದೆ`,
    durationSeconds: seconds => `${seconds} ಸೆಕೆಂ`,
    durationMinutes: (minutes, seconds) => `${minutes} ನಿಮಿ ${seconds} ಸೆಕೆಂ`,
    tokens: value => `${value} ಟೋಕನ್‌ಗಳು`
  },
  commandCenter: {
    close: 'ಕಮಾಂಡ್ ಸೆಂಟರ್ ಮುಚ್ಚಿ',
    paletteTitle: 'ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್',
    back: 'ಹಿಂದೆ',
    searchPlaceholder: 'ಸೆಷನ್ಗಳು, ವೀಕ್ಷಣೆಗಳು ಮತ್ತು ಕ್ರಿಯೆಗಳನ್ನು ಹುಡುಕಿ',
    goTo: 'ಹೋಗಿ',
    goToSession: 'ಸೆಷನ್ಗೆ ಹೋಗಿ',
    branches: 'ಶಾಖೆಗಳು',
    commands: 'ಕಮಾಂಡ್ಗಳು',
    startInBranch: branch => `${branch} ನಲ್ಲಿ ಹೊಸ ಸಂಭಾಷಣೆ`,
    commandCenter: 'ಕಮಾಂಡ್ ಸೆಂಟರ್',
    appearance: 'ಗೋಚರತೆ',
    settings: 'ಸೆಟ್ಟಿಂಗ್ಗಳು',
    changeTheme: 'ಥೀಮ್ ಬದಲಿಸಿ',
    changeColorMode: 'ಬಣ್ಣ ಮೋಡ್ ಬದಲಿಸಿ…',
    pets: {
      title: 'ಸಾಕುಪ್ರಾಣಿಗಳು',
      placeholder: 'ಸಾಕುಪ್ರಾಣಿಗಳನ್ನು ಹುಡುಕಿ…',
      loading: 'petdex ಗ್ಯಾಲರಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      error: 'petdex ಗ್ಯಾಲರಿ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      staleBackend: 'ಸಾಕುಪ್ರಾಣಿಗಳನ್ನು ಬಳಸಲು OpenAmer ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ — ಬ್ಯಾಕೆಂಡ್ ಈ ವೈಶಿಷ್ಟ್ಯಕ್ಕಿಂತ ಹಳೆಯದು.',
      empty: 'ಹೊಂದುವ ಸಾಕುಪ್ರಾಣಿಗಳಿಲ್ಲ.',
      turnOff: 'ಆಫ್ ಮಾಡಿ',
      turnOn: 'ಆನ್ ಮಾಡಿ',
      installed: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      generatedTag: 'ರಚಿಸಲಾಗಿದೆ',
      adoptFailed: 'ಆ ಸಾಕುಪ್ರಾಣಿಯನ್ನು ದತ್ತು ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      toggleFailed: 'ಸಾಕುಪ್ರಾಣಿಯನ್ನು ಟಾಗಲ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      noneAvailable: 'ಸಾಕುಪ್ರಾಣಿಗಳು ಲಭ್ಯವಿಲ್ಲ — ಸ್ಥಾಪಿಸಲು ಕೆಳಗಿನ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
    },
    generatePet: {
      title: 'ಸಾಕುಪ್ರಾಣಿಯನ್ನು ರಚಿಸಿ',
      placeholder: 'ರಚಿಸಲು ಸಾಕುಪ್ರಾಣಿಯನ್ನು ವಿವರಿಸಿ…',
      promptHint: 'ವಿವರಣೆ ಟೈಪ್ ಮಾಡಿ, ನಂತರ ನಾಲ್ಕು ರೂಪಗಳನ್ನು ರಚಿಸಲು Enter ಒತ್ತಿ.',
      readyHint: 'ನಿಮ್ಮ ವಿವರಣೆಯಿಂದ ನಾಲ್ಕು ರೂಪಗಳನ್ನು ರಚಿಸಲು Enter ಒತ್ತಿ.',
      generate: 'ರಚಿಸಿ',
      generating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ…',
      retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      hatch: 'ಮೊಟ್ಟೆಯಿಂದ ಹೊರಬರಿಸು',
      spawning: 'ಸೃಷ್ಟಿಸಲಾಗುತ್ತಿದೆ…',
      hatching: 'ನಿಮ್ಮ ಪೆಟ್ ಮೊಟ್ಟೆಯಿಂದ ಹೊರಬರುತ್ತಿದೆ…',
      hatchingSub: 'ಅದಕ್ಕೆ ಜೀವ ತುಂಬುತ್ತಿದೆ…',
      hatched: 'ಅದು ಮೊಟ್ಟೆಯಿಂದ ಹೊರಬಂತು!',
      hatchRow: (_state, done, total) => `ಸ್ಕೇಚಿಂಗ್ ಫ್ರೇಮ್ ${done} of ${total}…`,
      hatchComposing: 'ಅದನ್ನು ಜೋಡಿಸಲಾಗುತ್ತಿದೆ…',
      hatchSaving: 'ಬಹುತೇಕ ಮುಗಿಯಿತು…',
      namePlaceholder: 'ನಿಮ್ಮ ಪೆಟ್‌ಗೆ ಹೆಸರಿಡಿ',
      staleBackend: 'ಪೆಟ್‌ಗಳನ್ನು ರಚಿಸಲು OpenAmer ಅನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.',
      backgroundHint: 'ಇದನ್ನು ಮುಚ್ಚಬಹುದು — ಮುಗಿದಾಗ OpenAmer ನಿಮಗೆ ತಿಳಿಸುತ್ತದೆ.',
      slowProviderHint: 'ಇದಕ್ಕೆ ಕೆಲವು ನಿಮಿಷಗಳು ಬೇಕಾಗಬಹುದು',
      remix: 'ರೀಮಿಕ್ಸ್',
      remixConfirmTitle: 'ಈ ಲುಕ್ ಅನ್ನು ರೀಮಿಕ್ಸ್ ಮಾಡುವುದೇ?',
      remixConfirmBody: 'ಇದನ್ನು ಆರಂಭಿಕ ಹಂತವಾಗಿ ಬಳಸಿ ಹೊಸ ಕರಡುಗಳ ಗುಂಪನ್ನು ರಚಿಸುತ್ತದೆ. ಇದಕ್ಕೆ ಕೆಲವು ನಿಮಿಷಗಳು ಬೇಕಾಗಬಹುದು.',
      genericError: 'ರಚನೆ ವಿಫಲವಾಗಿದೆ — ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಸಲಹೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      referenceImageTooLarge: 'ಉಲ್ಲೇಖ ಚಿತ್ರ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. 16 MB ಗಿಂತ ಕಡಿಮೆ ಇರುವುದನ್ನು ಬಳಸಿ.',
      referenceImageInvalid: 'ಆ ಉಲ್ಲೇಖ ಚಿತ್ರವನ್ನು ಓದಲಾಗಲಿಲ್ಲ. PNG, JPG, WebP, ಅಥವಾ GIF ಪ್ರಯತ್ನಿಸಿ.',
      adopt: 'ದತ್ತು ತೆಗೆದುಕೊಳ್ಳಿ',
      startOver: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ'
    },
    installTheme: {
      title: 'ಥೀಮ್ ಸ್ಥಾಪಿಸಿ…',
      pageTitle: 'ಥೀಮ್ ಸ್ಥಾಪಿಸಿ',
      placeholder: 'VS Code ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್‌ನಲ್ಲಿ ಹುಡುಕಿ...',
      loading: 'ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್‌ನಲ್ಲಿ ಹುಡುಕುತ್ತಿದೆ...',
      error: 'ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      empty: 'ಹೊಂದುವ ಥೀಮ್‌ಗಳಿಲ್ಲ.',
      install: 'ಸ್ಥಾಪಿಸಿ',
      installing: 'ಸ್ಥಾಪಿಸುತ್ತಿದೆ...',
      installed: 'ಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      installs: count => `${count} ಸ್ಥಾಪನೆಗಳು`
    },
    settingsFields: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಕ್ಷೇತ್ರಗಳು',
    mcpServers: 'MCP ಸರ್ವರ್‌ಗಳು',
    archivedChats: 'ಆರ್ಕೈವ್ ಮಾಡಿದ ಚಾಟ್‌ಗಳು',
    sections: {
      maintenance: 'ನಿರ್ವಹಣೆ',
      sessions: 'ಸೆಷನ್‌ಗಳು',
      system: 'ಸಿಸ್ಟಮ್',
      usage: 'ಬಳಕೆ'
    },
    sectionDescriptions: {
      maintenance: 'ಡಯಾಗ್ನೋಸ್ಟಿಕ್ಸ್, ಬ್ಯಾಕ್ಅಪ್‌ಗಳು, ಕ್ಯೂರೆಟರ್, ಮತ್ತು ಮೆಮೊರಿ ಡೇಟಾ',
      sessions: 'ಸೆಷನ್‌ಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',
      system: 'ಸ್ಥಿತಿ, ಲಾಗ್‌ಗಳು, ಮತ್ತು ಸಿಸ್ಟಮ್ ಕ್ರಿಯೆಗಳು',
      usage: 'ಟೋಕನ್, ವೆಚ್ಚ, ಮತ್ತು ಕೌಶಲ್ಯ ಚಟುವಟಿಕೆ ಸಮಯದೊಂದಿಗೆ'
    },
    nav: {
      newChat: {
        title: 'ಹೊಸ ಸೆಷನ್',
        detail: 'ಹೊಸ ಸೆಷನ್ ಪ್ರಾರಂಭಿಸಿ'
      },
      settings: {
        title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
        detail: 'OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ಸಂರಚಿಸಿ'
      },
      skills: {
        title: 'ಸಾಮರ್ಥ್ಯಗಳು',
        detail: 'ಕೌಶಲ್ಯಗಳು, ಸಾಧನಗಳು, ಮತ್ತು MCP ಸರ್ವರ್‌ಗಳು'
      },
      messaging: {
        title: 'ಸಂದೇಶ',
        detail: 'ಟೆಲಿಗ್ರಾಮ್, ಸ್ಲ್ಯಾಕ್, ಡಿಸ್ಕೋರ್ಡ್, ಮತ್ತು ಇನ್ನಷ್ಟು ಸೆಟ್ ಅಪ್ ಮಾಡಿ'
      },
      artifacts: {
        title: 'ಆರ್ಟಿಫ್ಯಾಕ್ಟ್‌ಗಳು',
        detail: 'ಉತ್ಪಾದಿತ ಔಟ್‌ಪುಟ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ಸೆಷನ್ ಪ್ಯಾನಲ್',
        detail: 'ಸೆಷನ್‌ಗಳನ್ನು ಹುಡುಕಿ, ಪಿನ್ ಮಾಡಿ, ಮತ್ತು ನಿರ್ವಹಿಸಿ'
      },
      system: {
        title: 'ಸಿಸ್ಟಮ್ ಪ್ಯಾನಲ್',
        detail: 'ಗೇಟ್‌ವೇ ಸ್ಥಿತಿ, ಲಾಗ್‌ಗಳು, ಮರುಪ್ರಾರಂಭ/ನವೀಕರಣ'
      },
      usage: {
        title: 'ಬಳಕೆ ಪ್ಯಾನೆಲ್',
        detail: 'ಟೋಕನ್, ವೆಚ್ಚ ಮತ್ತು ಕೌಶಲ್ಯ ಚಟುವಟಿಕೆ'
      }
    },
    providerNavigate: 'ನ್ಯಾವಿಗೇಟ್ ಮಾಡಿ',
    providerSessions: 'ಸೆಷನ್‌ಗಳು',
    refresh: 'ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    refreshing: 'ರಿಫ್ರೆಶ್ ಆಗುತ್ತಿದೆ...',
    noResults: 'ಹೊಂದುವ ಫಲಿತಾಂಶಗಳು ಸಿಗಲಿಲ್ಲ.',
    pinSession: 'ಸೆಷನ್ ಪಿನ್ ಮಾಡಿ',
    unpinSession: 'ಸೆಷನ್ ಪಿನ್ ತೆಗೆದುಹಾಕಿ',
    exportSession: 'ಸೆಷನ್ ರಫ್ತು ಮಾಡಿ',
    deleteSession: 'ಸೆಷನ್ ಅಳಿಸಿ',
    noSessions: 'ಇನ್ನೂ ಸೆಷನ್‌ಗಳಿಲ್ಲ.',
    gatewayRunning: 'ಸಂದೇಶ ಗೇಟ್‌ವೇ ಚಾಲನೆಯಲ್ಲಿದೆ',
    gatewayStopped: 'ಸಂದೇಶ ಗೇಟ್‌ವೇ ನಿಂತಿದೆ',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ಸಕ್ರಿಯ ಸೆಷನ್‌ಗಳು ${count}`,
    restartGateway: 'ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭಿಸಿ',
    gatewayRestartFailed: 'ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭ ವಿಫಲವಾಯಿತು.',
    updateOpenAmer: 'OpenAmer ನವೀಕರಿಸಿ',
    actionRunning: 'ಚಾಲನೆಯಲ್ಲಿದೆ',
    actionDone: 'ಮುಗಿದಿದೆ',
    actionFailed: 'ವಿಫಲವಾಗಿದೆ',
    actionStartedWaiting: 'ಕ್ರಿಯೆ ಪ್ರಾರಂಭವಾಗಿದೆ, ಸ್ಥಿತಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ...',
    loadingStatus: 'ಸ್ಥಿತಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    recentLogs: 'ಇತ್ತೀಚಿನ ಲಾಗ್‌ಗಳು',
    noLogs: 'ಇನ್ನೂ ಲಾಗ್‌ಗಳು ಲೋಡ್ ಆಗಿಲ್ಲ.',
    days: count => `${count} ದಿನ`,
    statSessions: 'ಸೆಷನ್‌ಗಳು',
    statApiCalls: 'API ಕರೆಗಳು',
    statTokens: 'ಟೋಕನ್‌ಗಳು ಒಳ/ಹೊರ',
    statCost: 'ಅಂದಾಜು ವೆಚ್ಚ',
    actualCost: cost => `ವಾಸ್ತವಿಕ ${cost}`,
    loadingUsage: 'ಬಳಕೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    noUsage: period => `ಕಳೆದ ${period} ದಿನಗಳಲ್ಲಿ ಯಾವುದೇ ಬಳಕೆಯಿಲ್ಲ.`,
    retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    dailyTokens: 'ದೈನಂದಿನ ಟೋಕನ್‌ಗಳು',
    input: 'ಇನ್‌ಪುಟ್',
    output: 'ಔಟ್‌ಪುಟ್',
    noDailyActivity: 'ದೈನಂದಿನ ಚಟುವಟಿಕೆ ಇಲ್ಲ.',
    topModels: 'ಪ್ರಮುಖ ಮಾದರಿಗಳು',
    noModelUsage: 'ಇನ್ನೂ ಮಾದರಿ ಬಳಕೆ ಇಲ್ಲ.',
    topSkills: 'ಪ್ರಮುಖ ಕೌಶಲ್ಯಗಳು',
    noSkillActivity: 'ಇನ್ನೂ ಕೌಶಲ್ಯ ಚಟುವಟಿಕೆ ಇಲ್ಲ.',
    actions: count => `${count} ಕ್ರಿಯೆಗಳು`,
    logFile: 'ಲಾಗ್ ಫೈಲ್',
    logLevel: 'ಮಟ್ಟ',
    logSearchPlaceholder: 'ಲಾಗ್ ಸಾಲುಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ...',
    maintenance: {
      runOps: 'ಡಯಾಗ್ನೋಸ್ಟಿಕ್ಸ್',
      doctor: 'ಡಾಕ್ಟರ್ ಚಲಾಯಿಸಿ',
      doctorDesc: 'ಸ್ಥಾಪನೆ, ಕಾನ್ಫಿಗ್ ಮತ್ತು ಪೂರೈಕೆದಾರರ ಆರೋಗ್ಯ ಪರಿಶೀಲನೆ ಮಾಡಿ',
      securityAudit: 'ಭದ್ರತಾ ಆಡಿಟ್',
      securityAuditDesc: 'ಅಪಾಯಕಾರಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಗಾಗಿ ಕಾನ್ಫಿಗ್ ಮತ್ತು ಕೌಶಲ್ಯಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
      backup: 'ಬ್ಯಾಕಪ್ ರಚಿಸಿ',
      backupDesc: 'ಕಾನ್ಫಿಗ್, ಮೆಮೊರಿಗಳು, ಸ್ಕಿಲ್ಗಳು ಮತ್ತು ಸೆಷನ್ಗಳನ್ನು ಜಿಪ್ ಮಾಡಿ',
      debugShare: 'ಡೀಬಗ್ ಹಂಚಿಕೆ',
      debugShareDesc:
        'ರಿಡ್ಯಾಕ್ಟ್ ಮಾಡಿದ ವರದಿ + ಲಾಗ್ಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ, ಹಂಚಬಹುದಾದ ಲಿಂಕ್ಗಳನ್ನು ಪಡೆಯಿರಿ (6 ಗಂಟೆಗಳಲ್ಲಿ ಸ್ವಯಂ-ಅಳಿಸಲಾಗುತ್ತದೆ)',
      debugShareRunning: 'ಡೀಬಗ್ ವರದಿ ಅಪ್ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      debugShareLinks: 'ಹಂಚಿಕೆ ಲಿಂಕ್ಗಳು',
      debugShareFailed: 'ಡೀಬಗ್ ಹಂಚಿಕೆ ವಿಫಲವಾಗಿದೆ',
      copyLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
      linkCopied: 'ಲಿಂಕ್ ನಕಲಾಗಿದೆ',
      curator: 'ಸ್ಕಿಲ್ ಕ್ಯುರೇಟರ್',
      curatorDesc: 'ಹಳೆಯ ಏಜೆಂಟ್-ರಚಿಸಿದ ಸ್ಕಿಲ್ಗಳನ್ನು ಆರ್ಕೈವ್ ಮಾಡುವ ಹಿನ್ನೆಲೆ ಪರಿಶೀಲನೆ',
      curatorPaused: 'ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ',
      curatorActive: 'ಸಕ್ರಿಯ',
      curatorDisabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
      curatorLastRun: when => `ಕೊನೆಯ ಬಾರಿ ರನ್ ಮಾಡಿದ್ದು ${when}`,
      curatorNeverRan: 'ಎಂದೂ ರನ್ ಆಗಿಲ್ಲ',
      pause: 'ವಿರಾಮ',
      resume: 'ಮುಂದುವರಿಸಿ',
      runNow: 'ಈಗ ರನ್ ಮಾಡಿ',
      memoryData: 'ಮೆಮೊರಿ ಡೇಟಾ',
      memoryDataDesc: 'ಪ್ರತಿ ಸೆಷನ್ಗೂ ಇಂಜೆಕ್ಟ್ ಆಗುವ ಒಳನಿರ್ಮಿತ ಮೆಮೊರಿ ಫೈಲ್ಗಳು',
      memoryProvider: name => `ಸಕ್ರಿಯ ಪ್ರೊವೈಡರ್: ${name}`,
      builtinMemory: 'ಒಳನಿರ್ಮಿತ',
      memoryFile: 'ಏಜೆಂಟ್ ಮೆಮೊರಿ (MEMORY.md)',
      userFile: 'ಬಳಕೆದಾರ ಪ್ರೊಫೈಲ್ (USER.md)',
      bytes: size => size,
      empty: 'ಖಾಲಿ',
      resetMemory: 'ಮೆಮೊರಿ ಮರುಹೊಂದಿಸಿ',
      resetUser: 'ಪ್ರೊಫೈಲ್ ಮರುಹೊಂದಿಸಿ',
      resetAll: 'ಎರಡನ್ನೂ ಮರುಹೊಂದಿಸಿ',
      resetConfirm: target => `${target} ಅನ್ನು ಡಿಲೀಟ್ ಮಾಡಬೇಕೆ? ಇದನ್ನು ಹಿಂಪಡೆಯಲಾಗುವುದಿಲ್ಲ.`,
      resetDone: files => `${files} ಡಿಲೀಟ್ ಮಾಡಲಾಗಿದೆ.`,
      resetFailed: 'ಮೆಮೊರಿ ಮರುಹೊಂದಿಕೆ ವಿಫಲವಾಗಿದೆ',
      actionStarted: name => `${name} ಪ್ರಾರಂಭವಾಗಿದೆ — ದಾಖಲೆಯ ಹೊಸ ಸಾಲುಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ...`,
      actionFailed: name => `${name} ಪ್ರಾರಂಭಿಸಲು ವಿಫಲವಾಗಿದೆ`,
      running: 'ಚಾಲನೆಯಲ್ಲಿದೆ...',
      viewLog: 'ಕ್ರಿಯೆ ಲಾಗ್'
    }
  },
  messaging: {
    search: 'ಸಂದೇಶ ರವಾನೆ ಹುಡುಕಿ...',
    loading: 'ಸಂದೇಶ ವೇದಿಕೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    loadFailed: 'ಸಂದೇಶ ವೇದಿಕೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    states: {
      connected: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
      connecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ',
      disabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
      fatal: 'ದೋಷ',
      gateway_stopped: 'ಸಂದೇಶ ಗೇಟ್‌ವೇ ನಿಂತಿದೆ',
      not_configured: 'ಸೆಟಪ್ ಅಗತ್ಯವಿದೆ',
      pending_restart: 'ಮರುಪ್ರಾರಂಭ ಅಗತ್ಯವಿದೆ',
      retrying: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲಾಗುತ್ತಿದೆ',
      startup_failed: 'ಪ್ರಾರಂಭ ವಿಫಲವಾಯಿತು'
    },
    unknown: 'ಅಜ್ಞಾತ',
    hintPendingRestart: 'ಈ ಬದಲಾವಣೆಯನ್ನು ಅನ್ವಯಿಸಲು ಸ್ಟೇಟಸ್ ಬಾರ್‌ನಿಂದ ಗೇಟ್‌ವೇ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ.',
    hintGatewayStopped: 'ಸಂಪರ್ಕಿಸಲು ಸ್ಟೇಟಸ್ ಬಾರ್‌ನಿಂದ ಗೇಟ್‌ವೇ ಅನ್ನು ಪ್ರಾರಂಭಿಸಿ.',
    credentialsSet: 'ರುಜುವಾತುಗಳನ್ನು ಸೆಟ್ ಮಾಡಲಾಗಿದೆ',
    needsSetup: 'ಸೆಟಪ್ ಅಗತ್ಯವಿದೆ',
    gatewayStopped: 'ಸಂದೇಶ ಗೇಟ್‌ವೇ ನಿಂತಿದೆ',
    getCredentials: 'ನಿಮ್ಮ ರುಜುವಾತುಗಳನ್ನು ಪಡೆಯಿರಿ',
    openSetupGuide: 'ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ',
    required: 'ಅಗತ್ಯವಿದೆ',
    recommended: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ',
    advanced: count => `ಸುಧಾರಿತ (${count})`,
    noTokenNeeded:
      'ಈ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗೆ ಇಲ್ಲಿ ಟೋಕನ್ ಅಗತ್ಯವಿಲ್ಲ. ಮೇಲಿನ ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಬಳಸಿ, ನಂತರ ಕೆಳಗೆ ಅದನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.',
    enabled: 'ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    disabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    unsavedChanges: 'ಉಳಿಸದ ಬದಲಾವಣೆಗಳು',
    saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    saved: 'ಉಳಿಸಲಾಗಿದೆ',
    replaceValue: 'ಪ್ರಸ್ತುತ ಮೌಲ್ಯವನ್ನು ಬದಲಿಸಿ',
    openDocs: 'ಡಾಕ್ಸ್ ತೆರೆಯಿರಿ',
    clearField: key => `ಕ್ಲಿಯರ್ ${key}`,
    enableAria: name => `ಸಕ್ರಿಯಗೊಳಿಸಿ ${name}`,
    disableAria: name => `ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ ${name}`,
    platformEnabled: name => `${name} ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ`,
    platformDisabled: name => `${name} ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ`,
    restartToApply: 'ಈ ಬದಲಾವಣೆ ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭದ ನಂತರ ಜಾರಿಗೆ ಬರುತ್ತದೆ.',
    setupSaved: name => `${name} ಸಂರಚನೆ ಉಳಿಸಲಾಗಿದೆ`,
    restartToReconnect: 'ಹೊಸ ರುಜುವಾತುಗಳು ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭದ ನಂತರ ಜಾರಿಗೆ ಬರುತ್ತವೆ.',
    keyCleared: key => `${key} ತೆರವುಗೊಳಿಸಲಾಗಿದೆ`,
    setupUpdated: name => `${name} ಸಂರಚನೆ ನವೀಕರಿಸಲಾಗಿದೆ.`,
    failedUpdate: name => `${name} ಅನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
    failedSave: name => `${name} ಅನ್ನು ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ`,
    failedClear: key => `${key} ಅನ್ನು ಕ್ಲಿಯರ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ಬಾಟ್ ಟೋಕನ್',
        help: '@BotFather ನೊಂದಿಗೆ ಬಾಟ್ ರಚಿಸಿ, ನಂತರ ಅದು ನೀಡುವ ಟೋಕನ್ ಅನ್ನು ಅಂಟಿಸಿ.',
        placeholder: 'Telegram ಬಾಟ್ ಟೋಕನ್ ಅಂಟಿಸಿ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ Telegram ಬಳಕೆದಾರ IDಗಳು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. @userinfobot ನಿಂದ ಕಾಮಾದಿಂದ ಬೇರ್ಪಡಿಸಿದ ಸಂಖ್ಯಾ IDಗಳು. ಇದಿಲ್ಲದೆ, ಯಾರಾದರೂ ನಿಮ್ಮ ಬಾಟ್‌ಗೆ DM ಮಾಡಬಹುದು.'
      },
      TELEGRAM_PROXY: {
        label: 'ಪ್ರಾಕ್ಸಿ URL',
        help: 'Telegram ನಿರ್ಬಂಧಿಸಲಾದ ನೆಟ್‌ವರ್ಕ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಅಗತ್ಯವಿದೆ.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'ಬಾಟ್ ಟೋಕನ್',
        help: 'Discord Developer Portal ನಲ್ಲಿ ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಿ, ಬಾಟ್ ಸೇರಿಸಿ, ನಂತರ ಅದರ ಟೋಕನ್ ಅಂಟಿಸಿ.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ Discord ಬಳಕೆದಾರ IDಗಳು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಕಾಮಾದಿಂದ ಬೇರ್ಪಡಿಸಿದ Discord ಬಳಕೆದಾರ IDಗಳು.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ಪ್ರತ್ಯುತ್ತರ ಶೈಲಿ',
        help: 'ಮೊದಲು, ಎಲ್ಲಾ, ಅಥವಾ ಆಫ್.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'ಎಲ್ಲಾ Discord ಬಳಕೆದಾರರಿಗೆ ಅನುಮತಿಸಿ',
        help: 'ಅಭಿವೃದ್ಧಿಗೆ ಮಾತ್ರ. true ಆಗಿದ್ದಾಗ, ಅನುಮತಿ ಪಟ್ಟಿ ಇಲ್ಲದೆ ಯಾರಾದರೂ ಬಾಟ್‌ಗೆ DM ಮಾಡಬಹುದು.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ಹೋಮ್ ಚಾನೆಲ್ ID',
        help: 'ಬಾಟ್ ಸ್ವಯಂಪ್ರೇರಿತ ಸಂದೇಶಗಳನ್ನು (cron ಔಟ್‌ಪುಟ್, ಜ್ಞಾಪನೆಗಳು) ಕಳುಹಿಸುವ ಚಾನೆಲ್.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ಹೋಮ್ ಚಾನೆಲ್ ಹೆಸರು',
        help: 'ಲಾಗ್ ಮತ್ತು ಸ್ಥಿತಿ ಔಟ್ಪುಟ್ನಲ್ಲಿ ಹೋಮ್ ಚಾನೆಲ್ ಪ್ರದರ್ಶನ ಹೆಸರು.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'ಎಲ್ಲಾ iMessage ಬಳಕೆದಾರರಿಗೆ ಅನುಮತಿಸಿ',
        help: 'true ಆದಾಗ, BlueBubbles ಅನುಮತಿಪಟ್ಟಿಯನ್ನು ಬಿಟ್ಟುಬಿಡಿ.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'ಎಲ್ಲಾ Mattermost ಬಳಕೆದಾರರಿಗೆ ಅನುಮತಿಸಿ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ಹೋಮ್ ಚಾನೆಲ್'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'ಎಲ್ಲಾ QQ ಬಳಕೆದಾರರಿಗೆ ಅನುಮತಿಸಿ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ಹೋಮ್ ಚಾನೆಲ್',
        help: 'cron ವಿತರಣೆಗಾಗಿ ಡೀಫಾಲ್ಟ್ ಚಾನೆಲ್ ಅಥವಾ ಗುಂಪು.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ಹೋಮ್ ಚಾನೆಲ್ ಹೆಸರು'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ಬಾಟ್ ಟೋಕನ್',
        help: 'ನಿಮ್ಮ Slack ಅಪ್ಲಿಕೇಶನ್ ಸ್ಥಾಪಿಸಿದ ನಂತರ OAuth & Permissions ನಿಂದ ಬಾಟ್ ಟೋಕನ್ ಬಳಸಿ.',
        placeholder: 'Slack ಬಾಟ್ ಟೋಕನ್ ಅಂಟಿಸಿ'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ಆ್ಯಪ್ ಟೋಕನ್',
        help: 'Socket Mode ಗೆ ಅಗತ್ಯವಿರುವ ಆ್ಯಪ್-ಮಟ್ಟದ ಟೋಕನ್ ಬಳಸಿ.',
        placeholder: 'Slack ಆ್ಯಪ್ ಟೋಕನ್ ಅಂಟಿಸಿ'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ Slack ಬಳಕೆದಾರ IDಗಳು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಕಾಮಾದಿಂದ ಬೇರ್ಪಡಿಸಿದ Slack ಬಳಕೆದಾರ IDಗಳು.'
      },
      MATTERMOST_URL: {
        label: 'ಸರ್ವರ್ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ಬಾಟ್ ಟೋಕನ್'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ ಬಳಕೆದಾರ IDಗಳು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿದ Mattermost ಬಳಕೆದಾರ IDಗಳು.'
      },
      MATRIX_HOMESERVER: {
        label: 'ಹೋಮ್ಸರ್ವರ್ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ಪ್ರವೇಶ ಟೋಕನ್'
      },
      MATRIX_USER_ID: {
        label: 'ಬಾಟ್ ಬಳಕೆದಾರ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ Matrix ಬಳಕೆದಾರ IDಗಳು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. @user:server ಸ್ವರೂಪದಲ್ಲಿ ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿದ ಬಳಕೆದಾರ IDಗಳು.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ಬ್ರಿಡ್ಜ್ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ಚಾಲನೆಯಲ್ಲಿರುವ signal-cli REST ಬ್ರಿಡ್ಜ್ನ URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'ಫೋನ್ ಸಂಖ್ಯೆ',
        help: 'ನಿಮ್ಮ signal-cli ಬ್ರಿಡ್ಜ್ನೊಂದಿಗೆ ನೋಂದಾಯಿಸಲಾದ ಸಂಖ್ಯೆ.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ Signal ಬಳಕೆದಾರರು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿದ Signal ಗುರುತುಗಳು.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ಬ್ರಿಡ್ಜ್ ಸಕ್ರಿಯಗೊಳಿಸಿ',
        help: 'ಕೆಳಗಿನ ಟಾಗಲ್ನಿಂದ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ನಿಮಗೆ ಅದು ಬೇಕು ಎಂದು ತಿಳಿದಿಲ್ಲದಿದ್ದರೆ ಬದಲಾಯಿಸಬೇಡಿ.'
      },
      WHATSAPP_MODE: {
        label: 'ಬ್ರಿಡ್ಜ್ ಮೋಡ್'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ಅನುಮತಿಸಲಾದ WhatsApp ಬಳಕೆದಾರರು',
        help: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿದ ಫೋನ್ ಸಂಖ್ಯೆಗಳು ಅಥವಾ WhatsApp IDಗಳು.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    search: 'ವೆಬ್ಹುಕ್ಗಳನ್ನು ಹುಡುಕಿ...',
    loading: 'ವೆಬ್ಹುಕ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    loadFailed: 'ವೆಬ್ಹುಕ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    subscriptions: (count: number) => `ಚಂದಾದಾರಿಕೆಗಳು (${count})`,
    hint: 'ರಿಸೀವರ್ ಚಾಲನೆಯಲ್ಲಿದ್ದಾಗ ಸಬ್ಸ್ಕ್ರಿಪ್ಷನ್ ಬದಲಾವಣೆಗಳು ಹಾಟ್-ರೀಲೋಡ್ ಆಗುತ್ತವೆ. ನಿಷ್ಕ್ರಿಯ ಸಬ್ಸ್ಕ್ರಿಪ್ಷನ್ಗಳು ಬರುವ ಈವೆಂಟ್ಗಳನ್ನು ತಿರಸ್ಕರಿಸುತ್ತವೆ.',
    empty: 'ಇನ್ನೂ ವೆಬ್ಹೂಕ್ ಸಬ್ಸ್ಕ್ರಿಪ್ಷನ್ಗಳಿಲ್ಲ.',
    disabledTitle: 'ವೆಬ್ಹೂಕ್ ರಿಸೀವರ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
    disabledBody:
      'ವೆಬ್ಹೂಕ್ಗಳು ತಮ್ಮದೇ ಗೇಟ್ವೇ ಪ್ಲಾಟ್ಫಾರ್ಮ್. ಒಳಬರುವ HTTP ಈವೆಂಟ್ಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಅವುಗಳನ್ನು ಇಲ್ಲಿ ಸಕ್ರಿಯಗೊಳಿಸಿ; ಸಬ್ಸ್ಕ್ರಿಪ್ಷನ್ Telegram, Discord, Slack ಅಥವಾ ಇನ್ನೊಂದು ಚಾನಲ್ಗೆ ತಲುಪಿಸಿದಾಗ ಮಾತ್ರ ಚಾಟ್ ಚಾನಲ್ಗಳು ಬೇಕಾಗುತ್ತವೆ.',
    enable: 'ವೆಬ್ಹೂಕ್ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ',
    enabling: 'ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
    enabled: (name: string) => `ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ: "${name}"`,
    disabled: (name: string) => `ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ: "${name}"`,
    enableRow: 'ಸಕ್ರಿಯಗೊಳಿಸಿ',
    disableRow: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    deleting: 'ಅಳಿಸಲಾಗುತ್ತಿದೆ...',
    deleted: 'ವೆಬ್‌ಹುಕ್ ಅಳಿಸಲಾಗಿದೆ',
    deleteTitle: 'ವೆಬ್‌ಹುಕ್ ಅಳಿಸಿ',
    deleteDescPrefix: 'ಇದು ಶಾಶ್ವತವಾಗಿ ತೆಗೆದುಹಾಕುತ್ತದೆ',
    deleteDescSuffix: '. ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುವುದಿಲ್ಲ.',
    deleteFailed: (name: string) => `"${name}" ಅನ್ನು ಡಿಲೀಟ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
    toggleFailed: (name: string) => `"${name}" ಅನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ`,
    newSubscription: 'ಹೊಸ ಚಂದಾದಾರಿಕೆ',
    restarting: 'ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...',
    restartNeeded: 'ವೆಬ್‌ಹುಕ್‌ಗಳು ಸಕ್ರಿಯ, ಆದರೆ ಗೇಟ್‌ವೇಗೆ ಮರುಪ್ರಾರಂಭ ಅಗತ್ಯವಿದೆ ಸ್ವೀಕರಿಸುವವರು ಆನ್‌ಲೈನ್ ಆಗುವ ಮೊದಲು.',
    restartGateway: 'ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭಿಸಿ',
    restartingGateway: 'ಮರುಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...',
    restartFailed: (detail: string) => `ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭ ವಿಫಲವಾಗಿದೆ${detail}`,
    enabledRestarting: 'ವೆಬ್‌ಹುಕ್‌ಗಳು ಸಕ್ರಿಯ; ಗೇಟ್‌ವೇ ಮರುಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...',
    all: '(ಎಲ್ಲಾ)',
    deliverOnly: 'ಮಾತ್ರ ವಿತರಿಸಿ',
    createdTitle: 'ಚಂದಾದಾರಿಕೆ ರಚಿಸಲಾಗಿದೆ',
    createdSecretHint: 'ಗುಪ್ತವನ್ನು ಈಗ ನಕಲಿಸಿ — ಇದು ಒಮ್ಮೆ ಮಾತ್ರ ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತದೆ.',
    webhookUrl: 'ವೆಬ್‌ಹುಕ್ URL',
    secretOnce: 'ಗುಪ್ತ (ಒಮ್ಮೆ ಮಾತ್ರ ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತದೆ)',
    done: 'ಸಂಪೂರ್ಣ',
    fieldName: 'ಹೆಸರು',
    fieldNamePlaceholder: 'ಉದಾ. github-push',
    fieldDescription: 'ವಿವರಣೆ',
    fieldDescriptionPlaceholder: 'ಈ ವೆಬ್ಹೂಕ್ ಏನು ಮಾಡುತ್ತದೆ (ಐಚ್ಛಿಕ)',
    fieldEvents: 'ಈವೆಂಟ್ಗಳು',
    fieldEventsPlaceholder: 'ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ, ಎಲ್ಲದಕ್ಕೂ ಖಾಲಿ ಬಿಡಿ',
    fieldSkills: 'ಕೌಶಲ್ಯಗಳು',
    fieldSkillsPlaceholder: 'ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿದ ಕೌಶಲ್ಯ ಹೆಸರುಗಳು (ಐಚ್ಛಿಕ)',
    fieldDeliver: 'ಇಲ್ಲಿಗೆ ತಲುಪಿಸಿ',
    fieldDeliverOnly: 'ಪೇಲೋಡ್ ಮಾತ್ರ ತಲುಪಿಸಿ',
    fieldPrompt: 'ಪ್ರಾಂಪ್ಟ್',
    fieldPromptPlaceholder: 'ಈ ವೆಬ್ಹೂಕ್ ಪ್ರಚೋದನೆಯಾದಾಗ ಏಜೆಂಟ್ಗೆ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
    nameRequired: 'ಹೆಸರು ಅಗತ್ಯವಿದೆ',
    create: 'ರಚಿಸಿ',
    creating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ...',
    created: 'ರಚಿಸಲಾಗಿದೆ',
    createFailed: (detail: string) => `ಸೃಷ್ಟಿಸಲು ವಿಫಲವಾಗಿದೆ: ${detail}`,
    copy: 'ನಕಲಿಸಿ',
    deliverOptions: {
      log: 'ಲಾಗ್',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ಇಮೇಲ್',
      github_comment: 'GitHub ಟಿಪ್ಪಣಿ'
    }
  },
  profiles: {
    close: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಮುಚ್ಚಿ',
    nameHint: 'ಸಣ್ಣ ಅಕ್ಷರಗಳು, ಅಂಕಿಗಳು, ಹೈಫನ್‌ಗಳು, ಮತ್ತು ಅಂಡರ್ಸ್ಕೋರ್‌ಗಳು. ಅಕ್ಷರ ಅಥವಾ ಅಂಕಿಯಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು.',
    title: 'ಪ್ರೊಫೈಲ್‌ಗಳು',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಹುಡುಕಿ...',
    loading: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    newProfile: 'ಹೊಸ ಪ್ರೊಫೈಲ್',
    allProfiles: 'ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್‌ಗಳು',
    showAllProfiles: 'ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ತೋರಿಸಿ',
    switchToProfile: name => `${name} ಗೆ ಬದಲಾಯಿಸಿ`,
    manageProfiles: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ…',
    actionsFor: name => `${name} ಗಾಗಿ ಕ್ರಮಗಳು`,
    color: 'ಬಣ್ಣ…',
    colorFor: name => `${name} ಗಾಗಿ ಬಣ್ಣ`,
    setColor: color => `ಬಣ್ಣವನ್ನು ಸೆಟ್ ಮಾಡಿ ${color}`,
    autoColor: 'ಸ್ವಯಂ',
    noProfiles: 'ಇನ್ನೂ ಪ್ರೊಫೈಲ್‌ಗಳಿಲ್ಲ.',
    selectPrompt: 'ವಿವರಗಳನ್ನು ನೋಡಲು ಪ್ರೊಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
    refresh: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    refreshing: 'ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    default: 'ಡೀಫಾಲ್ಟ್',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'ಪರಿಸರ',
    defaultBadge: 'ಡೀಫಾಲ್ಟ್',
    rename: 'ಹೆಸರನ್ನು ಬದಲಿಸಿ',
    renameMenu: 'ಹೆಸರನ್ನು ಬದಲಿಸಿ…',
    editSoul: 'SOUL.md ಸಂಪಾದಿಸಿ…',
    copySetup: 'ಸೆಟಪ್ ನಕಲಿಸಿ',
    copying: 'ನಕಲಿಸಲಾಗುತ್ತಿದೆ...',
    modelLabel: 'ಮಾದರಿ',
    skillsLabel: 'ಕೌಶಲ್ಯಗಳು',
    notSet: 'ಸೆಟ್ ಮಾಡಿಲ್ಲ',
    soulDesc: 'ಈ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಸಿಸ್ಟಮ್ ಪ್ರಾಂಪ್ಟ್ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವ ಸೂಚನೆಗಳು ಸೇರಿಸಲಾಗಿದೆ.',
    soulOptional: 'ಐಚ್ಛಿಕ',
    soulPlaceholder: mode => `ಈ ಪ್ರೊಫೈಲ್‌ಗಾಗಿ ಸಿಸ್ಟಮ್ ಪ್ರಾಂಪ್ಟ್ / ಪರ್ಸೋನಾ.
${mode} ಡಿಫಾಲ್ಟ್ ಅನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಖಾಲಿ ಬಿಡಿ.`,
    soulPlaceholderCloned: 'ಕ್ಲೋನ್ ಮಾಡಲಾಗಿದೆ',
    soulPlaceholderEmpty: 'ಖಾಲಿ',
    unsavedChanges: 'ಉಳಿಸದ ಬದಲಾವಣೆಗಳು',
    loadingSoul: 'SOUL.md ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    emptySoul: 'ಖಾಲಿ SOUL.md — ವ್ಯಕ್ತಿತ್ವ ಬರೆಯಲು ಪ್ರಾರಂಭಿಸಿ...',
    saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    saveSoul: 'SOUL.md ಉಳಿಸಿ',
    deleteTitle: 'ಪ್ರೊಫೈಲ್ ಅಳಿಸಬೇಕೇ?',
    deleteDescPrefix: 'ಇದು ಅಳಿಸುತ್ತದೆ',
    deleteDescMid: 'ಮತ್ತು ಅದರ',
    deleteDescSuffix: 'ಡೈರೆಕ್ಟರಿಯನ್ನು. ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುವುದಿಲ್ಲ.',
    deleting: 'ಅಳಿಸಲಾಗುತ್ತಿದೆ...',
    createDesc: 'ಪ್ರೊಫೈಲ್ಗಳು ಸ್ವತಂತ್ರ OpenAmer ಪರಿಸರಗಳು: ಪ್ರತ್ಯೇಕ ಕಾನ್ಫಿಗ್, ಕೌಶಲ್ಯಗಳು ಮತ್ತು SOUL.md.',
    nameLabel: 'ಹೆಸರು',
    cloneFrom: 'ಇದರಿಂದ ಕ್ಲೋನ್ ಮಾಡಿ',
    cloneFromNone: 'ಯಾವುದೂ ಇಲ್ಲ (ಖಾಲಿ)',
    cloneFromDesc: 'ಆಯ್ಕೆಮಾಡಿದ ಮೂಲ ಪ್ರೊಫೈಲ್ನಿಂದ ಕಾನ್ಫಿಗ್, ಕೌಶಲ್ಯಗಳು ಮತ್ತು SOUL.md ಅನ್ನು ನಕಲಿಸುತ್ತದೆ.',
    cloneFromDefault: 'ಡೀಫಾಲ್ಟ್ನಿಂದ ಕ್ಲೋನ್ ಮಾಡಿ',
    cloneFromDefaultDesc: 'ನಿಮ್ಮ ಡೀಫಾಲ್ಟ್ ಪ್ರೊಫೈಲ್ನಿಂದ ಕಾನ್ಫಿಗ್, ಕೌಶಲ್ಯಗಳು ಮತ್ತು SOUL.md ಅನ್ನು ನಕಲಿಸಿ.',
    invalidName: hint => `ಅಮಾನ್ಯ ಹೆಸರು. ${hint}`,
    nameRequired: 'ಹೆಸರು ಅಗತ್ಯವಿದೆ.',
    creating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ...',
    createAction: 'ಪ್ರೊಫೈಲ್ ರಚಿಸಿ',
    renameTitle: 'ಪ್ರೊಫೈಲ್ ಮರುನಾಮಕರಣ ಮಾಡಿ',
    renameDescPrefix: 'ಮರುನಾಮಕರಣವು ಪ್ರೊಫೈಲ್ ಡೈರೆಕ್ಟರಿ ಮತ್ತು ಯಾವುದೇ ರ್ಯಾಪರ್ ಸ್ಕ್ರಿಪ್ಟ್ಗಳನ್ನು ನವೀಕರಿಸುತ್ತದೆ',
    renameDescSuffix: '.',
    newNameLabel: 'ಹೊಸ ಹೆಸರು',
    renaming: 'ಮರುಹೆಸರಿಸಲಾಗುತ್ತಿದೆ...',
    created: 'ಪ್ರೊಫೈಲ್ ರಚಿಸಲಾಗಿದೆ',
    renamed: 'ಪ್ರೊಫೈಲ್ ಮರುಹೆಸರಿಸಲಾಗಿದೆ',
    deleted: 'ಪ್ರೊಫೈಲ್ ಅಳಿಸಲಾಗಿದೆ',
    setupCopied: 'ಸೆಟಪ್ ಆಜ್ಞೆ ನಕಲಿಸಲಾಗಿದೆ',
    soulSaved: 'SOUL.md ಉಳಿಸಲಾಗಿದೆ',
    failedLoad: 'ಪ್ರೊಫೈಲ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    failedDelete: 'ಪ್ರೊಫೈಲ್ ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedCopy: 'ಸೆಟಪ್ ಆಜ್ಞೆಯನ್ನು ನಕಲಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedLoadSoul: 'SOUL.md ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    failedSaveSoul: 'SOUL.md ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedCreate: 'ಪ್ರೊಫೈಲ್ ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedRename: 'ಪ್ರೊಫೈಲ್ ಮರುಹೆಸರಿಸಲು ವಿಫಲವಾಗಿದೆ'
  },
  cron: {
    close: 'ಕ್ರಾನ್ ಮುಚ್ಚಿ',
    title: 'ನಿಗದಿತ ಕೆಲಸಗಳು',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'ಕ್ರಾನ್ ಕೆಲಸಗಳನ್ನು ಹುಡುಕಿ...',
    loading: 'ಕ್ರಾನ್ ಕೆಲಸಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    states: {
      enabled: 'ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
      scheduled: 'ನಿಗದಿತ',
      running: 'ಚಾಲನೆಯಲ್ಲಿದೆ',
      paused: 'ವಿರಾಮದಲ್ಲಿದೆ',
      disabled: 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ',
      error: 'ದೋಷ',
      completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ'
    },
    deliveryLabels: {
      local: 'ಈ ಡೆಸ್ಕ್ಟಾಪ್',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ಇಮೇಲ್'
    },
    scheduleLabels: {
      daily: 'ದೈನಂದಿನ',
      weekdays: 'ವಾರದ ದಿನಗಳು',
      weekly: 'ವಾರದ',
      monthly: 'ಮಾಸಿಕ',
      hourly: 'ಗಂಟೆಗೆ',
      'every-15-minutes': 'ಪ್ರತಿ 15 ನಿಮಿಷಕ್ಕೆ',
      custom: 'ಕಸ್ಟಮ್'
    },
    scheduleHints: {
      daily: 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಗೆ',
      weekdays: 'ಸೋಮವಾರದಿಂದ ಶುಕ್ರವಾರ ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಗೆ',
      weekly: 'ಪ್ರತಿ ಸೋಮವಾರ ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಗೆ',
      monthly: 'ಪ್ರತಿ ತಿಂಗಳ ಮೊದಲ ದಿನ ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಗೆ',
      hourly: 'ಪ್ರತಿ ಗಂಟೆಯ ಆರಂಭದಲ್ಲಿ',
      'every-15-minutes': 'ಪ್ರತಿ 15 ನಿಮಿಷಕ್ಕೆ',
      custom: 'ಕ್ರಾನ್ ಸಿಂಟ್ಯಾಕ್ಸ್ ಅಥವಾ ಸಹಜ ಭಾಷೆ'
    },
    days: {
      '0': 'ಭಾನುವಾರ',
      '1': 'ಸೋಮವಾರ',
      '2': 'ಮಂಗಳವಾರ',
      '3': 'ಬುಧವಾರ',
      '4': 'ಗುರುವಾರ',
      '5': 'ಶುಕ್ರವಾರ',
      '6': 'ಶನಿವಾರ',
      '7': 'ಭಾನುವಾರ'
    },
    dayFallback: value => `ದಿನ ${value}`,
    everyDayAt: time => `ಪ್ರತಿದಿನ ${time} ಕ್ಕೆ`,
    weekdaysAt: time => `ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ${time} ಕ್ಕೆ`,
    everyDayOfWeekAt: (day, time) => `ಪ್ರತಿ ${day} ${time} ಕ್ಕೆ`,
    monthlyOnDayAt: (dayOfMonth, time) => `ತಿಂಗಳ ಪ್ರತಿ ${dayOfMonth} ನೇ ದಿನ ${time} ಕ್ಕೆ`,
    topOfHour: 'ಪ್ರತಿ ಗಂಟೆಯ ಆರಂಭದಲ್ಲಿ',
    everyHourAt: minute => `ಪ್ರತಿ ಗಂಟೆಯು :${minute} ಕ್ಕೆ`,
    newCron: 'ಹೊಸ ಕ್ರಾನ್',
    emptyDescNew:
      'ಕ್ರಾನ್ ಅಭಿವ್ಯಕ್ತಿಯಲ್ಲಿ ಪ್ರಾಂಪ್ಟ್ ಅನ್ನು ಚಾಲನೆ ಮಾಡಲು ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ. OpenAmer ಅದನ್ನು ಚಾಲನೆ ಮಾಡಿ ನೀವು ಆಯ್ಕೆಮಾಡುವ ಗುರಿಗೆ ಫಲಿತಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.',
    emptyDescSearch: 'ವಿಶಾಲವಾದ ಹುಡುಕಾಟ ಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
    emptyTitleNew: 'ಇನ್ನೂ ಯಾವುದೇ ವೇಳಾಪಟ್ಟಿಯ ಕೆಲಸಗಳಿಲ್ಲ',
    emptyTitleSearch: 'ಹೊಂದಾಣಿಕೆಗಳಿಲ್ಲ',
    last: 'ಕೊನೆಯದು:',
    next: 'ಮುಂದಿನದು:',
    noRuns: 'ಇನ್ನೂ ಯಾವುದೇ ಚಾಲನೆಗಳಿಲ್ಲ',
    manage: 'ನಿರ್ವಹಿಸಿ',
    showRuns: 'ಚಾಲನೆಗಳನ್ನು ತೋರಿಸಿ',
    hideRuns: 'ಚಾಲನೆಗಳನ್ನು ಮರೆಮಾಡಿ',
    runHistory: 'ಚಾಲನೆ ಇತಿಹಾಸ',
    actionsFor: title => `${title} ಗಾಗಿ ಕ್ರಮಗಳು`,
    actionsTitle: 'ಕ್ರಾನ್ ಕೆಲಸದ ಕ್ರಿಯೆಗಳು',
    resume: 'ಕ್ರಾನ್ ಮುಂದುವರಿಸಿ',
    pause: 'ಕ್ರಾನ್ ವಿರಾಮಗೊಳಿಸಿ',
    resumeTitle: 'ಮುಂದುವರಿಸಿ',
    pauseTitle: 'ವಿರಾಮಗೊಳಿಸಿ',
    triggerNow: 'ಈಗ ಪ್ರಚೋದಿಸಿ',
    edit: 'ಕ್ರಾನ್ ಸಂಪಾದಿಸಿ',
    deleteTitle: 'ಕ್ರಾನ್ ಕೆಲಸ ಅಳಿಸುವುದೇ?',
    deleteDescPrefix: 'ಇದು ತೆಗೆದುಹಾಕುತ್ತದೆ',
    deleteDescSuffix: 'ಶಾಶ್ವತವಾಗಿ. ಇದು ತಕ್ಷಣವೇ ಚಾಲನೆಯಾಗುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.',
    deleting: 'ಅಳಿಸಲಾಗುತ್ತಿದೆ...',
    resumed: 'ಕ್ರಾನ್ ಮುಂದುವರಿಸಲಾಗಿದೆ',
    paused: 'ಕ್ರಾನ್ ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ',
    triggered: 'ಕ್ರಾನ್ ಪ್ರಚೋದಿಸಲಾಗಿದೆ',
    deleted: 'ಕ್ರಾನ್ ಅಳಿಸಲಾಗಿದೆ',
    created: 'ಕ್ರಾನ್ ರಚಿಸಲಾಗಿದೆ',
    updated: 'ಕ್ರಾನ್ ನವೀಕರಿಸಲಾಗಿದೆ',
    failedLoad: 'ಕ್ರಾನ್ ಕೆಲಸಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
    failedUpdate: 'ಕ್ರಾನ್ ಕೆಲಸವನ್ನು ನವೀಕರಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedTrigger: 'ಕ್ರಾನ್ ಕೆಲಸವನ್ನು ಪ್ರಚೋದಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedDelete: 'ಕ್ರಾನ್ ಕೆಲಸವನ್ನು ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
    failedSave: 'ಕ್ರಾನ್ ಕೆಲಸ ಉಳಿಸುವಲ್ಲಿ ವಿಫಲವಾಯಿತು',
    editTitle: 'ಕ್ರಾನ್ ಕೆಲಸ ಸಂಪಾದಿಸಿ',
    createTitle: 'ಹೊಸ ಕ್ರಾನ್ ಕೆಲಸ',
    editDesc: 'ಸಮಯಸೂಚಿ, ಪ್ರಾಂಪ್ಟ್, ಅಥವಾ ವಿತರಣೆ ಗುರಿಯನ್ನು ನವೀಕರಿಸಿ. ಬದಲಾವಣೆಗಳು ಮುಂದಿನ ಚಾಲನೆಯಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತವೆ.',
    createDesc:
      'ಪ್ರಾಂಪ್ಟ್ ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಚಾಲನೆ ಮಾಡಲು ಸಮಯಸೂಚಿ ಮಾಡಿ. ಕ್ರಾನ್ ಸಂರಚನೆ ಅಥವಾ "ಪ್ರತಿ 15 ನಿಮಿಷ" ಎಂಬ ಸ್ವಾಭಾವಿಕ ವಾಕ್ಯವನ್ನು ಬಳಸಿ.',
    nameLabel: 'ಹೆಸರು',
    namePlaceholder: 'ಬೆಳಗಿನ ಸಂಕ್ಷಿಪ್ತ',
    promptLabel: 'ಪ್ರಾಂಪ್ಟ್',
    promptPlaceholder: 'ನನ್ನ ಓದದ Slack ಥ್ರೆಡ್‌ಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ ಮತ್ತು ಮೇಲಿನ 5 ಅನ್ನು ನನಗೆ ಇಮೇಲ್ ಮಾಡಿ...',
    frequencyLabel: 'ಆವೃತ್ತಿ',
    deliverLabel: 'ವಿತರಿಸಿ',
    deliverNeedsHomeChannel: 'ಮೊದಲು ಮನೆ ಚಾನಲ್ ಅನ್ನು ಹೊಂದಿಸಿ',
    modelLabel: 'ಮಾದರಿ',
    modelDefault: 'ಡೀಫಾಲ್ಟ್ (ಜಾಗತಿಕ ಮಾದರಿ)',
    customScheduleLabel: 'ಕಸ್ಟಮ್ ಸಮಯಸೂಚಿ',
    customPlaceholder: '0 9 * * * ಅಥವಾ ವಾರದ ದಿನಗಳಲ್ಲಿ ಬೆಳಿಗ್ಗೆ 9 ಗಂಟೆಗೆ',
    customHint: 'ಕ್ರಾನ್ ಅಭಿವ್ಯಕ್ತಿ, ಅಥವಾ "ಪ್ರತಿ ಗಂಟೆ" ಅಥವಾ "ವಾರದ ದಿನಗಳಲ್ಲಿ ಬೆಳಿಗ್ಗೆ 9 ಗಂಟೆಗೆ" ಎಂಬ ವಾಕ್ಯಗಳು.',
    optional: 'ಐಚ್ಛಿಕ',
    promptRequired: 'ಪ್ರಾಂಪ್ಟ್ ಅಗತ್ಯವಿದೆ.',
    promptScheduleRequired: 'ಪ್ರಾಂಪ್ಟ್ ಮತ್ತು ಸಮಯಸೂಚಿ ಅಗತ್ಯವಿದೆ.',
    scheduleRequired: 'ವೇಳಾಪಟ್ಟಿ ಅಗತ್ಯವಿದೆ.',
    scriptOnlyEditHint: 'ಸ್ಕ್ರಿಪ್ಟ್-ಮಾತ್ರ ಕೆಲಸ (AI ಪ್ರಾಂಪ್ಟ್ ಇಲ್ಲ). ಕೆಲಸದ ಐಡಿ:',
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    createAction: 'ಕ್ರಾನ್ ರಚಿಸಿ',
    tabs: {
      jobs: 'ಕೆಲಸಗಳು',
      blueprints: 'ಬ್ಲೂಪ್ರಿಂಟ್ಗಳು'
    },
    blueprints: {
      tab: 'ಬ್ಲೂಪ್ರಿಂಟ್ಗಳು',
      startFrom: 'ಇದರಿಂದ ಪ್ರಾರಂಭಿಸಿ',
      custom: 'ಕಸ್ಟಮ್',
      subtitle: 'ಸಿದ್ಧ ಸ್ವಯಂಚಾಲನೆಗಳು',
      dialogDesc: 'ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ.',
      scheduleIt: 'ವೇಳಾಪಟ್ಟಿ ಮಾಡಿ',
      scheduling: 'ವೇಳಾಪಟ್ಟಿ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      scheduled: 'ಬ್ಲೂಪ್ರಿಂಟ್ ವೇಳಾಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ',
      loading: 'ಬ್ಲೂಪ್ರಿಂಟ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      failedLoad: 'ಬ್ಲೂಪ್ರಿಂಟ್ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ',
      emptyTitle: 'ಯಾವುದೇ ಬ್ಲೂಪ್ರಿಂಟ್ಗಳು ಲಭ್ಯವಿಲ್ಲ',
      emptyDesc: 'ಈ ಬ್ಯಾಕೆಂಡ್ನಲ್ಲಿ ಯಾವುದೇ ಆಟೊಮೇಷನ್ ಬ್ಲೂಪ್ರಿಂಟ್ಗಳು ಲಭ್ಯವಿಲ್ಲ.'
    },
    runOk: 'ಸರಿ',
    runFailed: 'ವಿಫಲವಾಗಿದೆ'
  },
  artifacts: {
    search: 'ಆರ್ಟಿಫ್ಯಾಕ್ಟ್ಗಳನ್ನು ಹುಡುಕಿ...',
    refresh: 'ಆರ್ಟಿಫ್ಯಾಕ್ಟ್ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    refreshing: 'ಅಂಶಗಳ ನವೀಕರಣ',
    indexing: 'ಇತ್ತೀಚಿನ ಸೆಷನ್ ಅಂಶಗಳ ಸೂಚ್ಯಂಕ',
    tabAll: 'ಎಲ್ಲಾ',
    tabImages: 'ಚಿತ್ರಗಳು',
    tabFiles: 'ಫೈಲ್‌ಗಳು',
    tabLinks: 'ಲಿಂಕ್‌ಗಳು',
    noArtifactsTitle: 'ಅಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    noArtifactsDesc: 'ಸೆಷನ್‌ಗಳು ಉತ್ಪಾದಿಸುವಾಗ ಇಲ್ಲಿ ರಚಿಸಲಾದ ಚಿತ್ರಗಳು ಮತ್ತು ಫೈಲ್ ಔಟ್‌ಪುಟ್‌ಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ.',
    failedLoad: 'ಅಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಯಿತು',
    openFailed: 'ತೆರೆಯಲು ವಿಫಲವಾಯಿತು',
    itemsImage: 'ಚಿತ್ರಗಳು',
    itemsLink: 'ಲಿಂಕ್‌ಗಳು',
    itemsFile: 'ಫೈಲ್‌ಗಳು',
    itemsGeneric: 'ಐಟಂಗಳು',
    zero: '೦',
    rangeOf: (start, end, total) => `${start}-${end} ರಲ್ಲಿ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} ಪುಟ ${page} ಗೆ ಹೋಗಿ`,
    colTitleLink: 'ಲಿಂಕ್ ಶೀರ್ಷಿಕೆ',
    colTitleFile: 'ಹೆಸರು',
    colTitleDefault: 'ಶೀರ್ಷಿಕೆ / ಹೆಸರು',
    colLocationLink: 'URL',
    colLocationFile: 'ಮಾರ್ಗ',
    colLocationDefault: 'ಸ್ಥಳ',
    colSession: 'ಸೆಷನ್',
    kindImage: 'ಚಿತ್ರ',
    kindFile: 'ಫೈಲ್',
    kindLink: 'ಲಿಂಕ್',
    chat: 'ಚಾಟ್',
    copyUrl: 'URL ನಕಲಿಸಿ',
    copyPath: 'ಮಾರ್ಗ ನಕಲಿಸಿ'
  },
  sidebar: {
    nav: {
      'new-session': 'ಹೊಸ ಸೆಷನ್',
      skills: 'ಸಾಮರ್ಥ್ಯಗಳು',
      messaging: 'ಸಂದೇಶ',
      artifacts: 'ಅವಶೇಷಗಳು'
    },
    searchAria: 'ಸೆಷನ್‌ಗಳನ್ನು ಹುಡುಕಿ',
    searchPlaceholder: 'ಸೆಷನ್‌ಗಳನ್ನು ಹುಡುಕಿ…',
    clearSearch: 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ',
    noMatch: query => `ಯಾವುದೇ ಸೆಷನ್‌ಗಳು “${query}” ಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.`,
    results: 'ಫಲಿತಾಂಶಗಳು',
    pinned: 'ಅಂಟಿಸಲಾಗಿದೆ',
    sessions: 'ಸೆಷನ್‌ಗಳು',
    cronJobs: 'ಕ್ರೋನ್ ಕೆಲಸಗಳು',
    groupAriaGrouped: 'ಸೆಷನ್‌ಗಳನ್ನು ಒಂದೇ ಪಟ್ಟಿಯಾಗಿ ತೋರಿಸಿ',
    groupAriaUngrouped: 'ಕಾರ್ಯಸ್ಥಳದ ಪ್ರಕಾರ ಗುಂಪು',
    showProjects: 'ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ತೋರಿಸಿ',
    showSessions: 'ಸೆಷನ್‌ಗಳನ್ನು ತೋರಿಸಿ',
    groupTitleGrouped: 'ಸೆಷನ್‌ಗಳ ಗುಂಪು ಬಿಡಿ',
    groupTitleUngrouped: 'ಕಾರ್ಯಸ್ಥಳದ ಪ್ರಕಾರ ಗುಂಪು',
    allPinned: 'ಇಲ್ಲಿ ಎಲ್ಲವೂ ಪಿನ್ ಆಗಿದೆ. ಇತ್ತೀಚಿನಗಳಲ್ಲಿ ತೋರಿಸಲು ಚಾಟ್ ಅನ್ನು ಅನ್ಪಿನ್ ಮಾಡಿ.',
    shiftClickHint: 'ಶಿಫ್ಟ್-ಕ್ಲಿಕ್ ಮಾಡಿ ಚಾಟ್ ಅನ್ನು ಪಿನ್ ಮಾಡಿ',
    noWorkspace: 'ಕಾರ್ಯಸ್ಥಳ ಇಲ್ಲ',
    noProject: 'ಪ್ರಾಜೆಕ್ಟ್ ಇಲ್ಲ',
    projectEmpty: 'ಇನ್ನೂ ಸೆಷನ್‌ಗಳಿಲ್ಲ',
    noSessions: 'ಇನ್ನೂ ಸೆಷನ್‌ಗಳಿಲ್ಲ',
    projects: {
      sectionLabel: 'ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು',
      newButton: 'ಹೊಸ ಪ್ರಾಜೆಕ್ಟ್',
      createTitle: 'ಹೊಸ ಪ್ರಾಜೆಕ್ಟ್',
      createDesc: 'ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಹೆಸರಿಡಿ ಮತ್ತು ಒಂದು ಅಥವಾ ಹೆಚ್ಚಿನ ಫೋಲ್ಡರ್‌ಗಳನ್ನು ಸೇರಿಸಿ.',
      renameTitle: 'ಪ್ರಾಜೆಕ್ಟ್ ಮರುಹೆಸರಿಸಿ',
      addFolderTitle: 'ಫೋಲ್ಡರ್ ಸೇರಿಸಿ',
      namePlaceholder: 'ಉದಾ. Skunkworks',
      foldersLabel: 'ಫೋಲ್ಡರ್‌ಗಳು',
      ideaLabel: 'ಐಡಿಯಾ',
      ideaPlaceholder: 'ಈ ಯೋಜನೆ ಏನನ್ನು ಕುರಿತು? (IDEA.md ಗೆ ಉಳಿಸಲಾಗಿದೆ)',
      ideaGenerate: 'ಐಡಿಯಾ ರಚಿಸಿ',
      ideaGenerating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ…',
      ideaShuffle: 'ಟೆಂಪ್ಲೇಟುಗಳನ್ನು ಮಿಶ್ರಣಿಸಿ',
      noFolders: 'ಇನ್ನೂ ಫೋಲ್ಡರ್‌ಗಳು ಸೇರಿಸಲಾಗಿಲ್ಲ.',
      addFolder: 'ಫೋಲ್ಡರ್ ಸೇರಿಸಿ',
      primaryBadge: 'ಪ್ರಾಥಮಿಕ',
      removeFolder: 'ತೆಗೆದುಹಾಕಿ',
      create: 'ರಚಿಸಿ',
      menu: 'ಯೋಜನೆ ಕ್ರಿಯೆಗಳು',
      menuRename: 'ಹೆಸರನ್ನು ಬದಲಿಸಿ',
      menuAppearance: 'ದೃಶ್ಯ',
      noColor: 'ಬಣ್ಣ ಇಲ್ಲ',
      menuAddFolder: 'ಫೋಲ್ಡರ್ ಸೇರಿಸಿ',
      menuSetActive: 'ಸಕ್ರಿಯಗೊಳಿಸಿ',
      menuDelete: 'ಅಳಿಸಿ',
      reveal: 'ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ತೋರಿಸಿ',
      copyPath: 'ಪಥವನ್ನು ನಕಲಿಸಿ',
      removeFromSidebar: 'ಸೈಡ್ಬಾರ್‌ನಿಂದ ಮರೆಮಾಡಿ',
      createFailed: 'ಯೋಜನೆಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      staleBackend:
        'OpenAmer ಬ್ಯಾಕೆಂಡ್ ಅನ್ನು ಅಪ್ಡೇಟ್ ಮಾಡಿ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ರಚಿಸಿ — ನಿಮ್ಮ ಬ್ಯಾಕೆಂಡ್ ಈ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಿಂತ ಹಳೆಯದು (ಸೆಟ್ಟಿಂಗ್ಸ್ → ಅಪ್ಡೇಟ್‌ಗಳು → ಬ್ಯಾಕೆಂಡ್).',
      deleteConfirm:
        'ಇದು OpenAmer ನಿಂದ ಉಳಿಸಿದ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ. ಫೈಲ್‌ಗಳು, git ರೆಪೊಗಳು, ಮತ್ತು ವರ್ಕ್‌ಟ್ರೀಗಳು ಅಚಲವಾಗಿರುತ್ತವೆ.',
      startWork: 'ಹೊಸ ವರ್ಕ್‌ಟ್ರೀ',
      newWorktreeTitle: 'ಹೊಸ ವರ್ಕ್‌ಟ್ರೀ',
      newWorktreeDesc: 'ಈ ವರ್ಕ್‌ಟ್ರೀಗೆ ಶಾಖೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      branchPlaceholder: 'ಉದಾ. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'ಶಾಖೆಗಳನ್ನು ಹುಡುಕಿ…',
      baseBranchNone: 'ಶಾಖೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
      startWorkFailed: 'ವರ್ಕ್‌ಟ್ರೀ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      convertBranch: 'ಶಾಖೆಯನ್ನು ಪರಿವರ್ತಿಸಿ…',
      convertBranchTitle: 'ಶಾಖೆಯನ್ನು ಪರಿವರ್ತಿಸಿ',
      convertBranchDesc: 'ಚೆಕ್‌ಔಟ್ ಮಾಡಲಾದ ಶಾಖೆಗಳನ್ನು ತೆರೆಯಿರಿ, ಅಥವಾ ಮುಕ್ತ ಶಾಖೆಗೆ ವರ್ಕ್‌ಟ್ರೀ ರಚಿಸಿ.',
      convertBranchPlaceholder: 'ಶಾಖೆಗಳನ್ನು ಹುಡುಕಿ…',
      convertBranchInstead: 'ಇರುವ ಶಾಖೆಯನ್ನು ಪರಿವರ್ತಿಸಿ',
      branchOpenExisting: 'ತೆರೆ',
      branchSwitchHome: 'ಹೋಮ್‌ಗೆ ಬದಲಾಯಿಸಿ',
      branchCreateWorktree: 'ಹೊಸ ವರ್ಕ್‌ಟ್ರೀ',
      branchesLoading: 'ಶಾಖೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
      noBranches: 'ಶಾಖೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
      removeWorktree: 'ವರ್ಕ್‌ಟ್ರೀ ತೆಗೆದುಹಾಕಿ',
      removeWorktreeFailed: 'ವರ್ಕ್‌ಟ್ರೀ ತೆಗೆದುಹಾಕಲು ಸಾಧ್ಯವಿಲ್ಲ (ಕಮಿಟ್ ಮಾಡದ ಬದಲಾವಣೆಗಳು?)',
      removeWorktreeConfirm:
        'git ನಿಂದ ತೆಗೆದುಹಾಕಿ (ವರ್ಕ್‌ಟ್ರೀ ಡೈರೆಕ್ಟರಿಯನ್ನು ಅಳಿಸುತ್ತದೆ; ಶಾಖೆ ಉಳಿಯುತ್ತದೆ), ಅಥವಾ ಬದಿಯ ಪಟ್ಟಿಯಿಂದ ಲೇನ್ ಅನ್ನು ಮರೆಮಾಡಿ ಮತ್ತು ವರ್ಕ್‌ಟ್ರೀ ಅನ್ನು ಡಿಸ್ಕ್‌ನಲ್ಲಿ ಬಿಡಿ.',
      removeWorktreeDirty:
        'ಈ ವರ್ಕ್‌ಟ್ರೀಗೆ ಕಮಿಟ್ ಮಾಡದ ಬದಲಾವಣೆಗಳಿವೆ. ಬಲವಂತವಾಗಿ ತೆಗೆದುಹಾಕಿ (ಅವುಗಳನ್ನು ತಿರಸ್ಕರಿಸುತ್ತದೆ), ಅಥವಾ ಲೇನ್ ಅನ್ನು ಮರೆಮಾಡಿ ಮತ್ತು ಡಿಸ್ಕ್‌ನಲ್ಲಿ ಉಳಿಸಿ.',
      forceRemove: 'ಬಲವಂತವಾಗಿ ತೆಗೆದುಹಾಕಿ',
      enter: label => `${label} ತೆರೆಯಿರಿ`,
      reorder: label => `${label} ಮರುಕ್ರಮಗೊಳಿಸಿ`,
      toggle: label => `${label} ಸೆಷನ್‌ಗಳನ್ನು ತೋರಿಸಿ ಅಥವಾ ಮರೆಮಾಡಿ`,
      back: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು'
    },
    newSessionIn: label => `${label} ನಲ್ಲಿ ಹೊಸ ಸೆಷನ್`,
    showMoreIn: (count, label) => `ಇನ್ನಷ್ಟು ${count} ಅನ್ನು ${label} ನಲ್ಲಿ ತೋರಿಸಿ`,
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
    loadMore: 'ಇನ್ನಷ್ಟು ಲೋಡ್ ಮಾಡಿ',
    loadCount: step => `ಇನ್ನೂ ${step} ಲೋಡ್ ಮಾಡಿ`,
    row: {
      pin: 'ಅಂಟಿಸಿ',
      unpin: 'ಅಂಟಿಸು ಬಿಡಿ',
      copyId: 'ID ನಕಲಿಸಿ',
      export: 'ರಫ್ತು',
      branchFrom: 'ಶಾಖೆ',
      rename: 'ಹೆಸರು ಬದಲಿಸಿ',
      archive: 'ಸಂಗ್ರಹಿಸಿ',
      newWindow: 'ಹೊಸ ವಿಂಡೋ',
      hideTabBar: 'ಟ್ಯಾಬ್ ಬಾರ್ ಮರೆಮಾಡಿ',
      openInNewTab: 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      openInSplit: 'ವಿಭಜಿತವಾಗಿ ತೆರೆಯಿರಿ',
      copyIdFailed: 'ಸೆಷನ್ ID ನಕಲಿಸಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ',
      actionsFor: title => `${title} ಗಾಗಿ ಕ್ರಿಯೆಗಳು`,
      sessionActions: 'ಸೆಷನ್ ಕ್ರಿಯೆಗಳು',
      sessionRunning: 'ಸೆಷನ್ ನಡೆಯುತ್ತಿದೆ',
      needsInput: 'ಇನ್‌ಪುಟ್ ಅಗತ್ಯ',
      waitingForAnswer: 'ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ',
      finishedUnread: 'ಪೂರ್ಣ — ಓದಿಲ್ಲ',
      backgroundRunning: 'ಹಿನ್ನೆಲೆ ಕಾರ್ಯ ನಡೆಯುತ್ತಿದೆ',
      handoffOrigin: platform => `${platform} ನಿಂದ ಹಸ್ತಾಂತರಿಸಲಾಗಿದೆ`,
      ownedByProfile: profile => `ಪ್ರೊಫೈಲ್: ${profile}`,
      renamed: 'ಹೆಸರನ್ನು ಬದಲಾಯಿಸಲಾಗಿದೆ',
      renameFailed: 'ಹೆಸರಿಸುವಿಕೆ ವಿಫಲ',
      renameTitle: 'ಸೆಷನ್ ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ',
      renameDesc: 'ಈ ಚಾಟ್‌ಗೆ ನೆನಪಿನ ಶೀರ್ಷಿಕೆ ನೀಡಿ. ತೆರವುಗೊಳಿಸಲು ಖಾಲಿ ಬಿಡಿ.',
      untitledPlaceholder: 'ಶೀರ್ಷಿಕೆ ಇಲ್ಲದ ಸೆಷನ್',
      untitledChat: id => `ಚಾಟ್ ${id}`,
      ageNow: 'ಈಗ',
      ageDay: 'ದಿ',
      ageHour: 'ಗಂ',
      ageMin: 'ನಿಮಿ'
    },
    dateDivider: {
      today: 'ಇಂದು ಮುಂಚೆ',
      yesterday: 'ನಿನ್ನೆ',
      thisWeek: 'ಈ ವಾರ ಮುಂಚೆ',
      lastWeek: 'ಕಳೆದ ವಾರ',
      thisMonth: 'ಈ ತಿಂಗಳು ಮುಂಚೆ'
    }
  },
  composer: {
    message: 'ಸಂದೇಶ',
    wakingProfile: profile => `${profile} ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತಿದೆ…`,
    placeholderStarting: 'OpenAmer ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...',
    placeholderReconnecting: 'OpenAmer ಗೆ ಮರುಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...',
    placeholderFollowUp: 'ಅನುಸರಣೆ ಕಳುಹಿಸಿ',
    newSessionPlaceholders: [
      'ನಾವು ಏನು ನಿರ್ಮಿಸೋಣ?',
      'OpenAmer ಗೆ ಕೆಲಸ ನೀಡಿ',
      'ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನಿದೆ?',
      'ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ವಿವರಿಸಿ',
      'ನಾವು ಏನನ್ನು ಕೈಗೆತ್ತಿಕೊಳ್ಳೋಣ?',
      'ಏನಾದರೂ ಕೇಳಿ',
      'ಗುರಿಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ'
    ],
    followUpPlaceholders: [
      'ಮುಂದಿನ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      'ಹೆಚ್ಚಿನ ಸಂದರ್ಭ ಸೇರಿಸಿ',
      'ವಿನಂತಿಯನ್ನು ಪರಿಷ್ಕರಿಸಿ',
      'ಮುಂದೇನು?',
      'ಮುಂದುವರಿಸಿ',
      'ಇನ್ನಷ್ಟು ಮುಂದಕ್ಕೆ ಕೊಂಡೊಯ್ಯಿರಿ',
      'ಹೊಂದಿಸಿ ಅಥವಾ ಮುಂದುವರಿಸಿ'
    ],
    startVoice: 'ಧ್ವನಿ ಸಂಭಾಷಣೆ ಪ್ರಾರಂಭಿಸಿ',
    queueMessage: 'ಸಂದೇಶವನ್ನು ಸಾಲಿನಲ್ಲಿ ಹಾಕಿ',
    steer: 'ಪ್ರಸ್ತುತ ಕಾರ್ಯವನ್ನು ಮಾರ್ಗದರ್ಶಿಸಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    send: 'ಕಳುಹಿಸಿ',
    speaking: 'ಮಾತನಾಡುತ್ತಿದೆ',
    transcribing: 'ಟ್ರಾನ್ಸ್ಕ್ರೈಬ್ ಮಾಡುತ್ತಿದೆ',
    thinking: 'ಚಿಂತಿಸುತ್ತಿದೆ',
    muted: 'ಮೌನಗೊಳಿಸಲಾಗಿದೆ',
    listening: 'ಕೇಳುತ್ತಿದೆ',
    muteMic: 'ಮೈಕ್ರೋಫೋನ್ ಮೌನಗೊಳಿಸಿ',
    unmuteMic: 'ಮೈಕ್ರೋಫೋನ್ ಮೌನ ತೆರವುಗೊಳಿಸಿ',
    stopListening: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ ಮತ್ತು ಕಳುಹಿಸಿ',
    stopShort: 'ನಿಲ್ಲಿಸಿ',
    endConversation: 'ಧ್ವನಿ ಸಂಭಾಷಣೆಯನ್ನು ಮುಗಿಸಿ',
    endShort: 'ಮುಗಿಸಿ',
    stopDictation: 'ಡಿಕ್ಟೇಶನ್ ನಿಲ್ಲಿಸಿ',
    transcribingDictation: 'ಡಿಕ್ಟೇಶನ್ ಟ್ರಾನ್ಸ್ಕ್ರೈಬ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    voiceDictation: 'ಧ್ವನಿ ಡಿಕ್ಟೇಶನ್',
    speakReplies: 'ಉತ್ತರಗಳನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದಿ',
    stopSpeakingReplies: 'ಉತ್ತರಗಳನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    lookupLoading: 'ಹುಡುಕುತ್ತಿದೆ…',
    lookupNoMatches: 'ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಗಳಿಲ್ಲ.',
    lookupTry: 'ಪ್ರಯತ್ನಿಸಿ',
    lookupOr: 'ಅಥವಾ',
    commonCommands: 'ಸಾಮಾನ್ಯ ಆಜ್ಞೆಗಳು',
    hotkeys: 'ಹಾಟ್ಕೀಗಳು',
    helpFooter: 'ಪೂರ್ಣ ಪ್ಯಾನೆಲ್ ತೆರೆಯುತ್ತದೆ · ಬ್ಯಾಕ್ಸ್ಪೇಸ್ ಮುಚ್ಚುತ್ತದೆ',
    commandDescs: {
      '/help': 'ಆಜ್ಞೆಗಳು + ಹಾಟ್ಕೀಗಳ ಪೂರ್ಣ ಪಟ್ಟಿ',
      '/clear': 'ಹೊಸ ಸೆಷನ್ ಪ್ರಾರಂಭಿಸಿ',
      '/resume': 'ಹಿಂದಿನ ಸೆಷನ್ ಮುಂದುವರಿಸಿ',
      '/details': 'ಟ್ರಾನ್ಸ್ಕ್ರಿಪ್ಟ್ ವಿವರ ಮಟ್ಟ ನಿಯಂತ್ರಿಸಿ',
      '/copy': 'ಆಯ್ಕೆ ಅಥವಾ ಕೊನೆಯ ಸಹಾಯಕ ಸಂದೇಶ ನಕಲಿಸಿ',
      '/quit': 'openamer ನಿಂದ ನಿರ್ಗಮಿಸಿ'
    },
    hotkeyDescs: {
      'composer.mention': 'ಫೈಲ್ಗಳು, ಫೋಲ್ಡರ್ಗಳು, URLಗಳು, git ಅನ್ನು ಉಲ್ಲೇಖಿಸಿ',
      'composer.slash': 'ಸ್ಲಾಶ್ ಕಮಾಂಡ್ ಪ್ಯಾಲೆಟ್',
      'composer.help': 'ಈ ತ್ವರಿತ ಸಹಾಯ (ವಜಾಗೊಳಿಸಲು ಅಳಿಸಿ)',
      'composer.sendNewline': 'ಕಳುಹಿಸಿ · Shift+Enter ಹೊಸ ಸಾಲಿಗೆ',
      'composer.sendQueued': 'ಮುಂದಿನ ಕಾಯ್ದಿರಿಸಿದ ತಿರುವನ್ನು ಕಳುಹಿಸಿ',
      'keybinds.openPanel': 'ಎಲ್ಲಾ ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು',
      'composer.cancel': 'ಪಾಪ್‌ಅವರ್ ಮುಚ್ಚಿ · ರನ್ ರದ್ದುಮಾಡಿ',
      'composer.history': 'ಪಾಪ್‌ಅವರ್ / ಇತಿಹಾಸವನ್ನು ಚಕ್ರಿಸಿ'
    },
    attachUrlTitle: 'URL ಅನ್ನು ಜೋಡಿಸಿ',
    attachUrlDesc: 'OpenAmer ಪುಟವನ್ನು ಪಡೆದು ಈ ತಿರುವಿನ ಸಂಧರ್ಭವಾಗಿ ಸೇರಿಸುತ್ತದೆ.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ಪೂರ್ಣ URL ಅನ್ನು ಸೇರಿಸಿ, ಉದಾ.',
    attach: 'ಜೋಡಿಸಿ',
    queued: count => `${count} ಸರದಿಯಲ್ಲಿದೆ`,
    queuedPaused: count => `${count} ಸರದಿಯಲ್ಲಿದೆ — ವಿರಾಮಗೊಳಿಸಲಾಗಿದೆ`,
    attachmentOnly: 'ಅಟ್ಯಾಚ್ಮೆಂಟ್-ಮಾತ್ರ ತಿರುವು',
    emptyTurn: 'ಖಾಲಿ ತಿರುವು',
    attachments: count => `${count} ಲಗತ್ತು${count === 1 ? '' : 's'}`,
    editingInComposer: 'ಸಂಯೋಜಕದಲ್ಲಿ ಸಂಪಾದನೆ',
    editingQueuedInComposer: 'ಸಂಯೋಜಕದಲ್ಲಿ ಕಾಯ್ದಿರಿಸಿದ ತಿರುವನ್ನು ಸಂಪಾದನೆ',
    queueEdit: 'ಸಂಪಾದಿಸಿ',
    queueSendNext: 'ಮುಂದಿನ',
    queueSend: 'ಕಳುಹಿಸಿ',
    queueDelete: 'ಅಳಿಸಿ',
    queueResume: 'ಮುಂದುವರಿಸಿ',
    queueResumeTip: 'Stop ಮೂಲಕ ವಿರಾಮ — ಕಾಯ್ದಿರಿಸಿದ ತಿರುವುಗಳನ್ನು ಕಳುಹಿಸುವುದನ್ನು ಮುಂದುವರಿಸಿ',
    queueStuckTitle: 'ಕ್ಯೂ ಮಾಡಿದ ಸಂದೇಶ ಕಳುಹಿಸಲಿಲ್ಲ',
    queueStuckBody: 'ಕ್ಯೂ ಮಾಡಿದ ಸಂದೇಶ ಕಳುಹಿಸುವಲ್ಲಿ ವಿಫಲವಾಗಿದೆ. ಇನ್ನೂ ಕ್ಯೂನಲ್ಲಿ ಇದೆ — ಮತ್ತೆ ಕಳುಹಿಸಿ.',
    previewUnavailable: 'ಪೂರ್ವಾವಲೋಕನ ಲಭ್ಯವಿಲ್ಲ',
    previewLabel: label => `${label} ಪೂರ್ವವೀಕ್ಷಣೆ`,
    couldNotPreview: label => `${label} ಪೂರ್ವವೀಕ್ಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
    removeAttachment: label => `${label} ತೆಗೆದುಹಾಕಿ`,
    dictating: 'ಡಿಕ್ಟೇಟ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    preparingAudio: 'ಆಡಿಯೋ ತಯಾರಿಸಲಾಗುತ್ತಿದೆ',
    speakingResponse: 'ಪ್ರತಿಕ್ರಿಯೆ ಮಾತನಾಡಲಾಗುತ್ತಿದೆ',
    readingAloud: 'ಜೋರಾಗಿ ಓದುತ್ತಿದೆ',
    themeSuggestions: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಥೀಮ್ ಸಲಹೆಗಳು',
    noMatchingThemes: 'ಸಂಬಂಧಿತ ಥೀಮ್‌ಗಳಿಲ್ಲ.',
    themeTryPre: 'ಪ್ರಯತ್ನಿಸಿ',
    themeTryPost: '.',
    attachLabel: 'ಜೋಡಿಸಿ',
    files: 'ಫೈಲ್‌ಗಳು…',
    folder: 'ಫೋಲ್ಡರ್…',
    images: 'ಚಿತ್ರಗಳು…',
    pasteImage: 'ಚಿತ್ರ ಅಂಟಿಸಿ',
    url: 'URL…',
    promptSnippets: 'ಪ್ರಾಂಪ್ಟ್ ತುಣುಕುಗಳು…',
    tipPre: 'ಸೂಚನೆ: ಟೈಪ್ ಮಾಡಿ',
    tipPost: 'ಫೈಲ್‌ಗಳನ್ನು ಇನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಲ್ಲೇಖಿಸಲು.',
    snippetsTitle: 'ಪ್ರಾಂಪ್ಟ್ ತುಣುಕುಗಳು',
    snippetsDesc: 'ಸಂಯೋಜಕಕ್ಕೆ ಪ್ರಾರಂಭಿಕ ಪ್ರಾಂಪ್ಟ್ ಆಯ್ಕೆಮಾಡಿ',
    dropFiles: 'ಫೈಲ್‌ಗಳನ್ನು ಅಟ್ಯಾಚ್ ಮಾಡಲು ಹಾಕಿ',
    dropSession: 'ಈ ಚಾಟ್‌ಗೆ ಲಿಂಕ್ ಮಾಡಲು ಹಾಕಿ',
    snippets: {
      codeReview: {
        label: 'ಕೋಡ್ ವಿಮರ್ಶೆ',
        description: 'ಬದಲಾವಣೆಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಹಿಂದುಳಿದ ಪ್ರಕರಣಗಳು ಮತ್ತು ಪರೀಕ್ಷೆಗಳು',
        text: 'ದೋಷಗಳು, ಹಿಂದುಳಿದ ಪ್ರಕರಣಗಳು ಮತ್ತು ಪರೀಕ್ಷೆಗಳಿಗೆ ಪರಿಶೀಲಿಸಿ'
      },
      implementationPlan: {
        label: 'ಅಮಲು ಯೋಜನೆ',
        description: 'ಕೋಡ್ ಮುನ್ನ ವಿಧಾನ ರೂಪಿಸಿ, ಡಿಫ್ ಕೇಂದ್ರೀಕೃತ',
        text: 'ಬದಲಾವಣೆ ಮುನ್ನ ಸಂಕ್ಷಿಪ್ತ ಯೋಜನೆ ಮಾಡಿ'
      },
      explainThis: {
        label: 'ಇದನ್ನು ವಿವರಿಸಿ',
        description: 'ಆಯ್ದ ಕೋಡ್ ಕಾರ್ಯವಿಧಾನ ಮತ್ತು ಮುಖ್ಯ ಫೈಲ್‌ಗಳು',
        text: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಮತ್ತು ಮುಖ್ಯ ಫೈಲ್‌ಗಳು'
      }
    },
    promptLab: {
      title: 'ಪ್ರಾಂಪ್ಟ್ ಲ್ಯಾಬ್',
      description: 'ಹುಡುಕಿ, ವಿಷಯದಿಂದ ಬ್ರೌಸ್ ಮಾಡಿ, ಅಥವಾ ನಿಮ್ಮ ಸ್ವಂತ ಪ್ರಾಂಪ್ಟ್ಗಳನ್ನು ಉಳಿಸಿ.',
      searchPlaceholder: 'ಪ್ರಾಂಪ್ಟ್ಗಳನ್ನು ಹುಡುಕಿ',
      saved: 'ಉಳಿಸಿದ ಪ್ರಾಂಪ್ಟ್ಗಳು',
      savedEmpty: 'ಇನ್ನೂ ಉಳಿಸಿದ ಪ್ರಾಂಪ್ಟ್ಗಳಿಲ್ಲ',
      topicsTitle: 'ವಿಷಯಗಳು',
      showLess: 'ಕಡಿಮೆ ತೋರಿಸಿ',
      showMore: 'ಹೆಚ್ಚು ತೋರಿಸಿ',
      filterAll: 'ಎಲ್ಲಾ',
      filterCore: 'OpenAmer',
      filterOwn: 'ನನ್ನವು',
      empty: 'ಯಾವುದೇ ಪ್ರಾಂಪ್ಟ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
      emptyHint: 'ಬೇರೆ ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ.',
      newPrompt: 'ಹೊಸ ಪ್ರಾಂಪ್ಟ್',
      newPromptTitle: 'ಶೀರ್ಷಿಕೆ',
      newPromptBody: '[ಪ್ಲೇಸ್ಹೋಲ್ಡರ್ಗಳೊಂದಿಗೆ] ಪ್ರಾಂಪ್ಟ್ ಪಠ್ಯ',
      savePrompt: 'ಪ್ರಾಂಪ್ಟ್ ಉಳಿಸಿ',
      cancelPrompt: 'ರದ್ದುಮಾಡಿ',
      bookmark: 'ಪ್ರಾಂಪ್ಟ್ ಬುಕ್ಮಾರ್ಕ್ ಮಾಡಿ',
      unsavePrompt: 'ಬುಕ್ಮಾರ್ಕ್ ತೆಗೆದುಹಾಕಿ',
      removePrompt: 'ಪ್ರಾಂಪ್ಟ್ ಅಳಿಸಿ',
      suggestedByCore: 'OpenAmer ಸೂಚಿಸಿದ್ದು',
      createdByYou: 'ನೀವು ರಚಿಸಿದ್ದು',
      insertHint: 'ಪ್ರಾಂಪ್ಟ್ನಲ್ಲಿ ಇದನ್ನು ಕಂಪೋಸರ್ನಲ್ಲಿ ಸೇರಿಸುತ್ತದೆ',
      topics: {
        analyze: 'ವಿಶ್ಲೇಷಿಸಿ',
        ask: 'ಕೇಳಿ',
        assist: 'ಸಹಾಯಿಸಿ',
        followUp: 'ಅನುಸರಿಸಿ',
        code: 'ಕೋಡ್',
        create: 'ಸೃಷ್ಟಿಸಿ',
        edit: 'ಸಂಪಾದಿಸಿ',
        learn: 'ಕಲಿಯಿರಿ',
        optimize: 'ಅಪ್ಟಿಮೈಸ್',
        personalize: 'ವೈಯಕ್ತಿಕಗೊಳಿಸಿ',
        prepare: 'ತಯಾರಿಸಿ',
        troubleshoot: 'ಸಮಸ್ಯೆ ಪರಿಹರಿಸಿ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI ಸಹಾಯಿತ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಕೈಯಿಂದ ಮಾಡುವ ವಿಶ್ಲೇಷಣೆಯೊಂದಿಗೆ ಹೋಲಿಸಿ [purpose]: ಬಲಗಳು, ಅಂಧಬಿಂದುಗಳು, ಮತ್ತು ಯಾವ ವಿಧಾನ ಯಾವ ಪ್ರಕರಣದಲ್ಲಿ ಗೆಲ್ಲುತ್ತದೆ.',
          title: 'AI ಅನ್ನು ಕೈಯಿಂದ ಮಾಡುವ ವಿಶ್ಲೇಷಣೆಯೊಂದಿಗೆ ಹೋಲಿಸಿ'
        },
        'compare-options': {
          body: ' [Option A] ಮತ್ತು [Option B] ಯ [project]ಗಾಗಿ ಅದೇ ಮಾನದಂಡಗಳ ವಿರುದ್ಧ ಲಾಭ ಮತ್ತು ಹಾನಿಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ, ನಂತರ ಕಾರಣದೊಂದಿಗೆ ಒಂದನ್ನು ಶಿಫಾರಸು ಮಾಡಿ.',
          title: 'ಆಯ್ಕೆಗಳು A ಮತ್ತು B ಅನ್ನು ಹೋಲಿಸಿ'
        },
        'compare-history': {
          body: ' [projects or approaches] ಗಳ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು [time range] ಅವಧಿಯಲ್ಲಿ ಹೋಲಿಸಿ ಮತ್ತು ಇನ್ನೂ ಅನ್ವಯಿಸುವ ಪಾಠಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ.',
          title: 'ಹಿಂದಿನ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಹೋಲಿಸಿ'
        },
        'summarize-differences': {
          body: ' [tool 1] ಮತ್ತು [tool 2] ಗಳ [use case]ಗಾಗಿ ಪ್ರಮುಖ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಟೇಬಲ್‌ನಲ್ಲಿ ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ: ಸಾಮರ್ಥ್ಯ, ವೆಚ್ಚ, ಪ್ರಯತ್ನ, ಅಪಾಯ.',
          title: 'ಉಪಕರಣಗಳ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ'
        },
        'root-cause': {
          body: ' [symptom] ಅನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಮೂಲ ಕಾರಣವನ್ನು ಪಾರ್ಶ್ವ ಪರಿಣಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ. ಪ್ರತಿ ಹಿಪೋಥೆಸಿಸ್‌ಗೆ ಅದನ್ನು ತಪ್ಪು ಎಂದು ಸಾಬೀತುಪಡಿಸುವ ಪರಿಶೀಲನೆಯನ್ನು ಹೆಸರಿಸಿ.',
          title: 'ಕಾರಣವನ್ನು ಲಕ್ಷಣದಿಂದ ಬೇರ್ಪಡಿಸಿ'
        },
        'measure-claim': {
          body: 'ನನ್ನ ಹೇಳಿಕೆ [claim] ಆಗಿದೆ. ಅದನ್ನು ಸಾಬೀತುಪಡಿಸುವ ಅಥವಾ ಖಂಡಿಸುವ ನಿಖರ ಮಾಪನವನ್ನು ನಿರ್ಧರಿಸಿ, ನಂತರ ಅದನ್ನು ನಡೆಸಿ ಮತ್ತು ಸಂಖ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ.',
          title: 'ಹೇಳಿಕೆಯನ್ನು ಮಾಪನವಾಗಿ ಪರಿವರ್ತಿಸಿ'
        },
        'clarify-scope': {
          body: ' [task] ಅನ್ನು ಜಾರಿಗೆ ತರಲು ಮುನ್ನ, ವಿನ್ಯಾಸವನ್ನು ಅತ್ಯಂತ ಬದಲಾಯಿಸುವ ಐದು ಪ್ರಶ್ನೆಗಳನ್ನು ನನ್ನನ್ನು ಕೇಳಿ.',
          title: 'ನಿರ್ಮಿಸುವ ಮೊದಲು ಸ್ಪಷ್ಟಪಡಿಸಿ'
        },
        'challenge-assumptions': {
          body: 'ಈ ಯೋಜನೆ [area] ಬಗ್ಗೆ ಮಾಡುವ ಪ್ರತಿಯೊಂದು ಊಹೆಯನ್ನು ಪಟ್ಟಿ ಮಾಡಿ. ಯಾವವು ದೃಢೀಕರಿಸಲಾಗಿದೆ ಮತ್ತು ಯಾವವು ಊಹೆಗಳು ಎಂದು ಗುರುತಿಸಿ.',
          title: 'ಮರೆಮಾಡಿದ ಊಹೆಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸಿ'
        },
        'whats-missing': {
          body: 'ಇಲ್ಲಿ [goal] ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗಿದೆ ಎಂದು ಕರೆಯಲು ಏನು ಕೊರತೆಯಾಗಿದೆ? ಸಾಕ್ಷ್ಯ, ಪರೀಕ್ಷೆಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ದೋಷ ನಿರ್ವಹಣೆಯಲ್ಲಿನ ಅಂತರಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಹೆಸರಿಸಿ.',
          title: 'ಇನ್ನೂ ಏನು ಕೊರತೆಯಾಗಿದೆ'
        },
        'decision-record': {
          body: 'ಸಣ್ಣ ನಿರ್ಧಾರ ದಾಖಲೆ ಬರೆಯಿರಿ [decision]ಗಾಗಿ: ಸಂದರ್ಭ, ಪರಿಗಣಿಸಿದ ಆಯ್ಕೆಗಳು, ಆಯ್ಕೆ, ಪರಿಣಾಮಗಳು, ಮತ್ತು ಅದನ್ನು ಹಿಮ್ಮುಖಗೊಳಿಸುವುದು ಏನು.',
          title: 'ನಿರ್ಧಾರ ದಾಖಲೆ ಬರೆಯಿರಿ'
        },
        'second-opinion': {
          body: '[plan or code] ನ ಸಂಶಯಾಸ್ಪದ ವಿಮರ್ಶಕರಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿ. ಅದು ಮೊದಲಿಗೆ ಯಾವಲ್ಲಿ ವಿಫಲವಾಗಬಹುದು ಎಂದು ನೀವು ಊಹಿಸುತ್ತೀರಿ, ಮತ್ತು ಅದಕ್ಕೆ ಅಗ್ಗದ ರಕ್ಷಣೆ ಏನು?',
          title: 'ಎರಡನೇ ಅಭಿಪ್ರಾಯ ಪಡೆಯಿರಿ'
        },
        'plan-my-day': {
          body: 'ಈ ಯೋಜನೆಯಲ್ಲಿ ತೆರೆಯಿರುವ ಕೆಲಸವನ್ನು ಪರಿಣಾಮದ ಆಧಾರದ ಮೇಲೆ ವರ್ಗೀಕರಿಸಿ ಮತ್ತು ಇಂದು ನಾನು ಮಾಡಬೇಕಾದ ಮೂರು ವಿಷಯಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ಪ್ರತಿ ಒಂದರ ಕಾರಣವನ್ನು ನೀಡಿ.',
          title: 'ನನ್ನ ದಿನವನ್ನು ಯೋಜಿಸಿ'
        },
        'summarize-thread': {
          body: 'ಈ ಸಂಭಾಷಣೆಯನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ: ತೆಗೆದುಕೊಂಡ ನಿರ್ಧಾರಗಳು, ತೆರೆಯಿರುವ ಪ್ರಶ್ನೆಗಳು, ಮುಂದೇನು ನಡೆಯುತ್ತದೆ. 150 ಪದಗಳ ಒಳಗೆ ಇರಲಿ.',
          title: 'ಈ ಥ್ರೆಡ್ ಅನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ'
        },
        'draft-reply': {
          body: '[message] ಗೆ ನನ್ನ ಧ್ವನಿಯಲ್ಲಿ ಉತ್ತರವನ್ನು ಕರಡು ಮಾಡಿ: ಸಂಕ್ಷಿಪ್ತ, ವಾಸ್ತವಿಕ, ಅತಿರೇಕವಿಲ್ಲದೆ. ಅವರಿಂದ ನನಗೆ ಇನ್ನೂ ಬೇಕಾದ ಒಂದು ವಿಷಯವನ್ನು ಹೆಸರಿಸಿ.',
          title: 'ಉತ್ತರವನ್ನು ಕರಡು ಮಾಡಿ'
        },
        checklist: {
          body: '[goal] ಅನ್ನು ಕ್ರಮಬದ್ಧ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯಾಗಿ ಪರಿವರ್ತಿಸಿ, ಪ್ರತಿ ಅಂಶಕ್ಕೆ ಪರಿಶೀಲನಾ ಹಂತವನ್ನು ಸೇರಿಸಿ, ಹೀಗಾಗಿ ಸಾಕ್ಷ್ಯವಿಲ್ಲದೆ ಯಾವುದನ್ನೂ ಪೂರ್ಣಗೊಂಡಂತೆ ಗುರುತಿಸಲಾಗುವುದಿಲ್ಲ.',
          title: 'ಇದನ್ನು ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯಾಗಿ ಪರಿವರ್ತಿಸಿ'
        },
        'meeting-notes': {
          body: 'ಈ ಟಿಪ್ಪಣಿಗಳನ್ನು ಕಾರ್ಯ ಅಂಶಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ, ಮಾಲೀಕ ಮತ್ತು ಮುಂದಿನ ಹಂತವನ್ನು ಸೇರಿಸಿ, ನಂತರ ಇನ್ನೂ ನಿರ್ಧಾರವಾಗದ ವಿಷಯಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ.',
          title: 'ಟಿಪ್ಪಣಿಗಳನ್ನು ಕಾರ್ಯಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ'
        },
        'resume-work': {
          body: 'ಈ ಯೋಜನೆಯ ಪ್ರಸ್ತುತ ಸ್ಥಿತಿಯನ್ನು ಓದಿ, ನಾವು ನಿಲ್ಲಿಸಿದ ನಿಖರ ಸ್ಥಳ, ಏನು ದೃಢೀಕರಿಸಲಾಗಿದೆ, ಮತ್ತು ಮುಂದಿನ ಏಕೈಕ ಹಂತವನ್ನು ತಿಳಿಸಿ.',
          title: 'ನಾವು ನಿಲ್ಲಿಸಿದ ಸ್ಥಳದಿಂದ ಪುನರಾರಂಭಿಸಿ'
        },
        'find-open-todos': {
          body: 'ಈ ಯೋಜನೆಯಲ್ಲಿ TODO, FIXME ಮತ್ತು ಅರ್ಧ ಮುಗಿದ ಕೋಡ್ ಮಾರ್ಗಗಳನ್ನು ಹುಡುಕಿ, ನಂತರ ಅವುಗಳನ್ನು ಅಪಾಯದ ಆಧಾರದ ಮೇಲೆ ಕ್ರಮಗೊಳಿಸಿ.',
          title: 'ತೆರೆದ ಅಂತ್ಯಗಳನ್ನು ಹುಡುಕಿ'
        },
        'recap-session': {
          body: '[topic] ನಲ್ಲಿ ಕೊನೆಯ ಸೆಷನ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸಿ: ಡಿಸ್ಕ್‌ನಲ್ಲಿ ಏನು ಬದಲಾಗಿದೆ, ಏನು ಮಾತ್ರ ಹೇಳಲಾಗಿದೆ, ಮತ್ತು ಇನ್ನೂ ಯಾವುದು ಸಾಬೀತುಪಡಿಸಬೇಕಾಗಿದೆ.',
          title: 'ಕೊನೆಯ ಸೆಷನ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸಿ'
        },
        'catch-up-changes': {
          body: '[date or commit] ರಿಂದ ಈ ರೆಪೊದಲ್ಲಿ ಏನು ಬದಲಾಗಿದೆ ಎಂದು ತೋರಿಸಿ, ವರ್ತನೆ ಬದಲಾವಣೆಗಳನ್ನು ರಿಫ್ಯಾಕ್ಟರ್ ಮತ್ತು ಫಾರ್ಮ್ಯಾಟಿಂಗ್‌ನಿಂದ ಬೇರ್ಪಡಿಸಿ.',
          title: 'ಬದಲಾವಣೆಗಳನ್ನು ಅನುಸರಿಸಿ'
        },
        'restore-context': {
          body: 'ರೆಪೊ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳಿಂದ [task]ಗಾಗಿ ನನ್ನ ಸಂಧರ್ಭವನ್ನು ಪುನರ್ ನಿರ್ಮಿಸಿ: ಅದು ಏನು ಮಾಡುತ್ತದೆ, ಹೇಗೆ ಪರೀಕ್ಷಿಸಲಾಗಿದೆ, ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಎಲ್ಲಿ ವಿಫಲವಾಗುತ್ತದೆ.',
          title: 'ನನ್ನ ಸಂಧರ್ಭವನ್ನು ಪುನಃಸ್ಥಾಪಿಸಿ'
        },
        'code-review': {
          body: 'ಪ್ರಸ್ತುತ ಬದಲಾವಣೆಯನ್ನು ಹಿಂತಿರುಗುವಿಕೆಗಳು, ಬಿಟ್ಟ ಎಡ್ಜ್ ಪ್ರಕರಣಗಳು ಮತ್ತು ಕಾಣೆಯಾದ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಿ. ಗಂಭೀರತೆ, ಫೈಲ್ ಮತ್ತು ಸಾಲುಗಳೊಂದಿಗೆ ವರದಿ ಮಾಡಿ.',
          title: 'ಕೋಡ್ ವಿಮರ್ಶೆ'
        },
        'implementation-plan': {
          body: 'ಕೋಡ್ ಸ್ಪರ್ಶಿಸುವ ಮೊದಲು ಸಂಕ್ಷಿಪ್ತ ಅನುಷ್ಠಾನ ಯೋಜನೆಯನ್ನು ಬರೆಯಿರಿ: ಫೈಲ್‌ಗಳು, ಬದಲಾವಣೆಗಳ ಕ್ರಮ, ಅಪಾಯಗಳು, ಮತ್ತು ಪ್ರತಿ ಹಂತದ ಪರಿಶೀಲನೆ.',
          title: 'ಅನುಷ್ಠಾನ ಯೋಜನೆ'
        },
        'explain-this': {
          body: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂದು ವಿವರಿಸಿ ಮತ್ತು ಮುಖ್ಯ ಫೈಲ್‌ಗಳನ್ನು ಸೂಚಿಸಿ: ಪ್ರವೇಶ ಬಿಂದು, ಡೇಟಾ ಹರಿವು, ಮತ್ತು ಅಸ್ಪಷ್ಟ ಭಾಗ.',
          title: 'ಈ ಕೋಡ್ ಅನ್ನು ವಿವರಿಸಿ'
        },
        'write-tests': {
          body: 'ಈ ಬದಲಾವಣೆಗೆ ಕಾಣೆಯಾದ ಪರೀಕ್ಷೆಗಳನ್ನು ಬರೆಯಿರಿ, ಸರಿಪಡಿಸುವ ಮೊದಲು ವಿಫಲವಾಗುವ ಒಂದು ಪರೀಕ್ಷೆಯನ್ನು ಸೇರಿಸಿ. ಅವುಗಳನ್ನು ಚಾಲನೆ ಮಾಡಿ ಮತ್ತು ಫಲಿತಾಂಶ ತೋರಿಸಿ.',
          title: 'ಕಾಣೆಯಾದ ಪರೀಕ್ಷೆಗಳನ್ನು ಬರೆಯಿರಿ'
        },
        'find-bug': {
          body: '[symptom] ಏಕೆ ಸಂಭವಿಸುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ. ಒಂದೇ ಹಿಪೋಥೆಸಿಸ್ ರೂಪಿಸಿ, ಅಳೆಯುವ ಮೂಲಕ ಸಾಬೀತುಪಡಿಸಿ ಅಥವಾ ನಾಶಮಾಡಿ, ನಂತರ ಮಾತ್ರ ಕೋಡ್ ಬದಲಾಯಿಸಿ.',
          title: 'ದೋಷವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ'
        },
        'tighten-diff': {
          body: 'ಈ ಬದಲಾವಣೆಯನ್ನು ಸಮಸ್ಯೆಯನ್ನು ಪರಿಹರಿಸುವ ಅತಿ ಚಿಕ್ಕ ವ್ಯತ್ಯಾಸಕ್ಕೆ ಕಡಿಮೆ ಮಾಡಿ. ಬಿಡುವದು ಮತ್ತು ಕಾರಣವನ್ನು ಪಟ್ಟಿ ಮಾಡಿ.',
          title: 'ವ್ಯತ್ಯಾಸವನ್ನು ಚಿಕ್ಕದಾಗಿ ಇಡಿ'
        },
        'scaffold-feature': {
          body: '[feature] ಅನ್ನು ಅಂತ್ಯದಿಂದ ಅಂತ್ಯಕ್ಕೆ ಸ್ಕಾಫೋಲ್ಡ್ ಮಾಡಿ: ಡೇಟಾ ಮಾದರಿ, ಪ್ರವೇಶ ಬಿಂದು, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳು. ರಚಿಸುವ ಪ್ರತಿಯೊಂದು ಫೈಲ್ ಹೆಸರಿಸಿ.',
          title: 'ಒಂದು ವೈಶಿಷ್ಟ್ಯವನ್ನು ಸ್ಕಾಫೋಲ್ಡ್ ಮಾಡಿ'
        },
        'write-readme': {
          body: 'ಈ ಯೋಜನೆಗಾಗಿ README ಬರೆಯಿರಿ: ಅದು ಏನು ಮಾಡುತ್ತದೆ, ಚಾಲನೆ ಮಾಡುವ ವಿಧಾನ, ಪರಿಶೀಲಿಸುವ ವಿಧಾನ, ಮತ್ತು ತಿಳಿದಿರುವ ಮಿತಿಗಳು.',
          title: 'README ಬರೆಯಿರಿ'
        },
        'api-endpoint': {
          body: '[resource]ಗಾಗಿ ಎಂಡ್‌ಪಾಯಿಂಟ್ ಸೇರಿಸಿ: ಮಾರ್ಗ, ಮಾನ್ಯತೆ, ದೋಷ ಪ್ರಕರಣಗಳು ಮತ್ತು ಪ್ರತಿ ಪ್ರಕರಣಕ್ಕೆ ಪರೀಕ್ಷೆ. ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಮಾದರಿಗಳನ್ನು ಅನುಸರಿಸಿ.',
          title: 'ಎಂಡ್‌ಪಾಯಿಂಟ್ ಸೇರಿಸಿ'
        },
        'ui-component': {
          body: 'ಇರುವ ಪ್ರಾಥಮಿಕಗಳೊಂದಿಗೆ [component] ನಿರ್ಮಿಸಿ: ಲೋಡಿಂಗ್, ಖಾಲಿ, ದೋಷ ಮತ್ತು ಸಂಪೂರ್ಣ ಸ್ಥಿತಿಗಳು, ಜೊತೆಗೆ ಕೀಬೋರ್ಡ್ ಪ್ರವೇಶ.',
          title: 'UI ಘಟಕವನ್ನು ನಿರ್ಮಿಸಿ'
        },
        'sample-data': {
          body: '[entity]ಗಾಗಿ ವಾಸ್ತವಿಕ ಮಾದರಿ ಡೇಟಾವನ್ನು ರಚಿಸಿ: UI ಬದುಕಬೇಕಾದ ಎಡ್ಜ್ ಪ್ರಕರಣಗಳನ್ನು ಪ್ರದರ್ಶಿಸುವ 20 ಸಾಲುಗಳು.',
          title: 'ಮಾದರಿ ಡೇಟಾವನ್ನು ರಚಿಸಿ'
        },
        'rename-across': {
          body: 'ಎಲ್ಲೆಡೆ [old name] ಅನ್ನು [new name] ಗೆ ಮರುಹೆಸರಿಸಿ, ಪರೀಕ್ಷೆಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ಸಂರಚನೆ ಸೇರಿ. ಸಂಪಾದಿಸುವ ಮೊದಲು ಪಟ್ಟಿಯನ್ನು ತೋರಿಸಿ.',
          title: 'ಕೋಡ್‌ಬೇಸ್‌ನಲ್ಲಿ ಮರುಹೆಸರಿಸಿ'
        },
        'extract-function': {
          body: '[block] ಅನ್ನು ಹೆಸರಿಸಲಾದ ಕಾರ್ಯಕ್ಕೆ ಹೊರತೆಗೆದು ಪರೀಕ್ಷೆ ಸೇರಿಸಿ. ವರ್ತನೆ ಒಂದೇ ಇರಲಿ ಮತ್ತು ಹೆಸರಿನ ಕಾರಣವನ್ನು ಹೇಳಿ.',
          title: 'ಕಾರ್ಯವನ್ನು ಹೊರತೆಗೆ'
        },
        'migrate-api': {
          body: '[call site] ಅನ್ನು [new API] ಗೆ ಸ್ಥಳಾಂತರಿಸಿ. ಪ್ರತಿಯೊಂದು ವರ್ತನೆ ವ್ಯತ್ಯಾಸವನ್ನು ಪಟ್ಟಿ ಮಾಡಿ ಮತ್ತು ಪ್ರತಿ ಒಂದನ್ನು ಪರೀಕ್ಷೆಯಿಂದ ಮುಚ್ಚಿ.',
          title: 'ಹೊಸ API ಗೆ ಸ್ಥಳಾಂತರಿಸಿ'
        },
        'update-deps': {
          body: '[dependency] ಅನ್ನು ಅತ್ಯಾಧುನಿಕ ಹೊಂದಾಣಿಕೆಯ ಆವೃತ್ತಿಗೆ ನವೀಕರಿಸಿ, ಪರಿಶೀಲನೆಗಳನ್ನು ನಡೆಸಿ, ಮತ್ತು ಸರಿಪಡಿಸಿದ ವ್ಯತ್ಯಾಸದೊಂದಿಗೆ ಏನು ಮುರಿದಿದೆ ಎಂದು ವರದಿ ಮಾಡಿ.',
          title: 'ಅವಲಂಬನೆಗಳನ್ನು ನವೀಕರಿಸಿ'
        },
        'format-pass': {
          body: '[path] ಮೇಲೆ ಫಾರ್ಮ್ಯಾಟರ್ ಅನ್ನು ಪ್ರತ್ಯೇಕ ಕಮಿಟ್ ಆಗಿ ಚಾಲನೆ ಮಾಡಿ, ಹೀಗಾಗಿ ಮುಂದಿನ ನಿಜವಾದ ಬದಲಾವಣೆ ಓದಲು ಸುಲಭವಾಗಿರಲಿ. ವ್ಯತ್ಯಾಸವು ಕೇವಲ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಮಾತ್ರ ಎಂದು ಸಾಬೀತುಪಡಿಸಿ.',
          title: 'ಫಾರ್ಮ್ಯಾಟರ್-ಮಾತ್ರ ಪಾಸ್'
        },
        'tour-codebase': {
          body: 'ಈ ಕೋಡ್‌ಬೇಸ್‌ನ ಓದು ಪ್ರವಾಸವನ್ನು ನೀಡಿ: ಅದನ್ನು ಹೆಚ್ಚು ವಿವರಿಸುವ ಐದು ಫೈಲ್‌ಗಳು, ಸರಿಯಾದ ಕ್ರಮದಲ್ಲಿ, ಪ್ರತಿ ಒಂದರಿಗಾಗಿ ಒಂದು ವಾಕ್ಯ.',
          title: 'ಕೋಡ್‌ಬೇಸ್ ಪ್ರವಾಸ'
        },
        'teach-concept': {
          body: '[concept] ಅನ್ನು ನನಗೆ ಕಲಿಸಿ, ನಾನು ಈಗಾಗಲೇ ತಿಳಿದಿರುವ [related thing] ನಿಂದ ಪ್ರಾರಂಭಿಸಿ, ಒಂದು ಕಾರ್ಯಗತ ಉದಾಹರಣೆ ಮತ್ತು ಒಂದು ಬಲೆ ಸಹಿತ.',
          title: 'ಸಂಕಲ್ಪವನ್ನು ಕಲಿಸಿ'
        },
        'trace-dataflow': {
          body: '[value] ಅನ್ನು ಅದು ವ್ಯವಸ್ಥೆಗೆ ಪ್ರವೇಶಿಸುವ ಸ್ಥಳದಿಂದ ಅದು ಸಂಗ್ರಹಿಸಿ ಪ್ರದರ್ಶಿಸುವ ಸ್ಥಳದವರೆಗೆ ಹಾದುಹೋಗುವ ಪ್ರತಿ ಹಂತವನ್ನು ಫೈಲ್ ಮತ್ತು ಕಾರ್ಯದ ಮೂಲಕ ಹೆಸರಿಸಿ.',
          title: 'ಡೇಟಾ ಹರಿವನ್ನು ಹಾದುಹೋಗಿಸಿ'
        },
        'quiz-me': {
          body: '[topic] ಬಗ್ಗೆ ನನ್ನನ್ನು ಪರೀಕ್ಷಿಸಿ, ಐದು ಪ್ರಶ್ನೆಗಳು ಕಠಿಣವಾಗುವಂತೆ, ನಂತರ ನಾನು ತಪ್ಪಿಸಿದವುಗಳನ್ನು ವಿವರಿಸಿ.',
          title: 'ನನ್ನನ್ನು ಪರೀಕ್ಷಿಸಿ'
        },
        'reading-list': {
          body: '[topic] ಬಗ್ಗೆ ಸಂಕ್ಷಿಪ್ತ ಓದು ಪಟ್ಟಿಯನ್ನು ನೀಡಿ: ಮೊದಲಿಗೆ ಪ್ರಾಥಮಿಕ ಮೂಲಗಳು, ಪ್ರತಿ ಒಂದರ ಉತ್ತರಿಸುವುದು ಮತ್ತು ಉತ್ತರಿಸದಿರುವುದು ಏನು ಎಂದು.',
          title: 'ಓದು ಪಟ್ಟಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ'
        },
        'profile-hotpath': {
          body: '[path or function] ಅನ್ನು ಪ್ರೊಫೈಲ್ ಮಾಡಿ ಮತ್ತು ಮೇಲಿನ ಮೂರು ವೆಚ್ಚಗಳನ್ನು ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಹೆಸರಿಸಿ. ಅಳತೆ ಪುನರಾವರ್ತಿಸುವವರೆಗೆ ಏನನ್ನೂ ಬದಲಾಯಿಸಬೇಡಿ.',
          title: 'ಹಾಟ್ ಪಾತ್ ಅನ್ನು ಪ್ರೊಫೈಲ್ ಮಾಡಿ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ನ ಟೋಕನ್ ವೆಚ್ಚವನ್ನು ಅರ್ಧಕ್ಕೆ ಕಡಿಮೆ ಮಾಡಿ, ಉತ್ತರವನ್ನು ಬದಲಿಸುವ ಭಾಗಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳದೆ. ಮುನ್ನ ಮತ್ತು ನಂತರವನ್ನು ತೋರಿಸಿ.',
          title: 'ಟೋಕನ್ ವೆಚ್ಚವನ್ನು ಕಡಿಮೆ ಮಾಡಿ'
        },
        'cache-plan': {
          body: '[call] ಗೆ ಕ್ಯಾಶ್ ವಿನ್ಯಾಸಗೊಳಿಸಿ: ಕೀ, ಅಮಾನ್ಯಗೊಳಿಸುವಿಕೆ, ಹಳೆಯತನದ ಅಪಾಯ ಮತ್ತು ಹಳೆಯ ಓದು ಸಂಭವಿಸದಿರುವುದನ್ನು ಸಾಬೀತುಪಡಿಸುವ ಪರೀಕ್ಷೆ.',
          title: 'ಕ್ಯಾಶ್ ಸೇರಿಸಿ'
        },
        'query-tuning': {
          body: '[query] ಅನ್ನು ವೇಗಗೊಳಿಸಿ ಮತ್ತು ಯೋಜನೆಯನ್ನು ಮುಂಚೆ ಮತ್ತು ನಂತರ ತೋರಿಸಿ. ಯೋಜನೆ ಬದಲಾಗದಿದ್ದರೆ, ಅದನ್ನು ಹೇಳಿ ಮತ್ತು ನಿಲ್ಲಿಸಿ.',
          title: 'ಪ್ರಶ್ನೆಯನ್ನು ಸೂಕ್ಷ್ಮಗೊಳಿಸಿ'
        },
        'bundle-size': {
          body: '[bundle] ಏಕೆ [size] ವೃದ್ಧಿಯಾಯಿತು ಎಂದು ವಿವರಿಸಿ ಮತ್ತು ವರ್ತನೆಯನ್ನು ಬದಲಾಯಿಸದೆ ಅದನ್ನು ತೆಗೆದುಹಾಕಿ. ಗಾತ್ರದ ವ್ಯತ್ಯಾಸವನ್ನು ಸಾಬೀತುಪಡಿಸಿ.',
          title: 'ಬಂಡಲ್ ಅನ್ನು ಕುಗ್ಗಿಸಿ'
        },
        'set-tone': {
          body: 'ಇಂದಿನಿಂದ [tone, e.g. blunt and short] ನಲ್ಲಿ ಉತ್ತರಿಸಿ. ಕೋಡ್ ಮತ್ತು ಕಮಿಟ್‌ಗಳನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಇರಿಸಿ.',
          title: 'ಸ್ವರವನ್ನು ಹೊಂದಿಸಿ'
        },
        'set-format': {
          body: 'ಫಲಿತಾಂಶವನ್ನು ಮೊದಲು ನೀಡಿ, ನಂತರ ಗರಿಷ್ಠ ಮೂರು ಬೆಂಬಲಿಸುವ ಸಾಲುಗಳು. ಮುನ್ನೋಟವಿಲ್ಲ, ಕೊನೆಯಲ್ಲಿ ಸಾರಾಂಶವಿಲ್ಲ.',
          title: 'ಉತ್ತರದ ಸ್ವರೂಪವನ್ನು ಹೊಂದಿಸಿ'
        },
        'define-boundaries': {
          body: 'ಈ ಯೋಜನೆಗಾಗಿ ಈ ನಿಯಮಗಳನ್ನು ನೆನಪಿಡಿ: ಯಾವಾಗಲೂ [do this] ಮಾಡಿ, ಎಂದಿಗೂ [do that] ಮಾಡಬೇಡಿ. ಮತ್ತೆ ಕೇಳದೆ ಅವುಗಳನ್ನು ಅನ್ವಯಿಸಿ.',
          title: 'do ಮತ್ತು do not ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ'
        },
        'remember-context': {
          body: 'ಇದನ್ನು ದೀರ್ಘಕಾಲಿಕ ಸಂಧರ್ಭವಾಗಿ ಸಂಗ್ರಹಿಸಿ: [fact]. ಭವಿಷ್ಯದ ಸೆಷನ್‌ಗಳಲ್ಲಿ ಅದನ್ನು ಕೇಳದೆ ಬಳಸಿ.',
          title: 'ಈ ಸಂಧರ್ಭವನ್ನು ನೆನಪಿಡಿ'
        },
        'explain-my-style': {
          body: 'ನನ್ನ ಕೊನೆಯ ಸಂದೇಶಗಳನ್ನು ಓದಿ, ನನ್ನ ಕೆಲಸದ ಶೈಲಿಯನ್ನು ಐದು ಅಂಶಗಳಲ್ಲಿ ವಿವರಿಸಿ, ನಂತರ ಅದಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳಲು ನೀವು ಏನು ಬದಲಾಯಿಸಬೇಕು ಎಂದು ಹೇಳಿ.',
          title: 'ನನ್ನ ಶೈಲಿಯನ್ನು ಓದಿ'
        },
        'release-checklist': {
          body: '[version]ಗಾಗಿ ಬಿಡುಗಡೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯನ್ನು ಬರೆಯಿರಿ: ಯಾವುದು ಪರಿಶೀಲಿಸಲಾಗಿದೆ, ಯಾವುದು ಸಾಗಿಸಲಾಗಿದೆ, ಯಾವುದು ಘೋಷಿಸಲಾಗಿದೆ, ಮತ್ತು ರೋಲ್ಬ್ಯಾಕ್ ಟ್ರಿಗರ್.',
          title: 'ಬಿಡುಗಡೆ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ'
        },
        'migration-plan': {
          body: '[change]ಗಾಗಿ ಮೈಗ್ರೇಶನ್ ಯೋಜನೆಯನ್ನು ಬರೆಯಿರಿ: ಹಂತಗಳ ಕ್ರಮ, ಯಾವುದು ಸುರಕ್ಷಿತವಾಗಿ ಎರಡು ಬಾರಿ ನಡೆಯುತ್ತದೆ, ಮತ್ತು ಪ್ರತಿ ಹಂತವನ್ನು ಹೇಗೆ ಪರಿಶೀಲಿಸಬೇಕು.',
          title: 'ಮೈಗ್ರೇಶನ್ ಯೋಜನೆ'
        },
        'test-plan': {
          body: '[feature]ಗಾಗಿ ಪರೀಕ್ಷಾ ಯೋಜನೆಯನ್ನು ಬರೆಯಿರಿ: ಮುಖ್ಯ ಪ್ರಕರಣಗಳು, ಪ್ರತಿ ಒಂದು ಪರೀಕ್ಷೆ, ಮತ್ತು ನೀವು ಮೊದಲು ಯಾವುದು ಬರೆಯುತ್ತೀರಿ.',
          title: 'ಪರೀಕ್ಷಾ ಯೋಜನೆ'
        },
        'risk-register': {
          body: '[plan]ನ ಅಪಾಯಗಳನ್ನು ಸಾಧ್ಯತೆ, ಪರಿಣಾಮ ಮತ್ತು ಪ್ರತಿ ಒಂದರ ಅಗ್ಗದ ಪ್ರಾರಂಭಿಕ ಸೂಚಕದೊಂದಿಗೆ ಪಟ್ಟಿ ಮಾಡಿ.',
          title: 'ಅಪಾಯ ನೋಂದಣಿ'
        },
        'rollback-plan': {
          body: '[change]ಗಾಗಿ ರೋಲ್ಬ್ಯಾಕ್ ಯೋಜನೆಯನ್ನು ಬರೆಯಿರಿ: ನಿಖರ ಹಿಂತಿರುಗುವ ಹಂತಗಳು, ಯಾವ ಡೇಟಾವನ್ನು ಉಳಿಸಬೇಕು, ಮತ್ತು ರೋಲ್ಬ್ಯಾಕ್ ಕಾರ್ಯನಿರ್ವಹಿಸಿದೆ ಎಂದು ಹೇಗೆ ಸಾಬೀತುಪಡಿಸಬೇಕು.',
          title: 'ರೋಲ್ಬ್ಯಾಕ್ ಯೋಜನೆ'
        },
        'debug-repro': {
          body: '[bug] ನ ಚೆನ್ನಾಟ ಪುನರಾವರ್ತನೆ ನಿರ್ಮಿಸಿ ಮತ್ತು ಅದು ವೈಫಲ್ಯವಾಗುತ್ತಿದೆ ಎಂದು ತೋರಿಸಿ. ಪುನರಾವರ್ತನೆ ವಿಶ್ವಾಸಾರ್ಹವಾಗುವ ಮೊದಲು ಯಾವುದೇ ಪರಿಹಾರ ಇಲ್ಲ.',
          title: 'ಪುನರಾವರ್ತನೆ ನಿರ್ಮಿಸಿ'
        },
        'read-stacktrace': {
          body: 'ಈ ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್ ಓದಿ, ನಮ್ಮದ್ದಕ್ಕೆ ಸೇರಿದ ಮೊದಲ ಫ್ರೇಮ್ ಹೆಸರಿಸಿ, ಮತ್ತು ಆ ಸಮಯದಲ್ಲಿ ಕೋಡ್ ಯಾವ ಸ್ಥಿತಿಯಲ್ಲಿ ಇತ್ತು ಎಂದು ತಿಳಿಸಿ.',
          title: 'ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್ ಓದಿ'
        },
        'flaky-test': {
          body: '[test] ಏಕೆ ಅಸ್ಥಿರವಾಗಿದೆ ಎಂದು ಕಂಡುಹಿಡಿ: ಇದು ಟೈಮಿಂಗ್, ಹಂಚಿಕೆ ಮಾಡಿಕೊಳ್ಳುವ ಸ್ಥಿತಿ, ಅಥವಾ ಪರಿಸರವೇ? ಸಾಕ್ಷ್ಯವನ್ನು ವರದಿ, ನಂತರ ಕಾರಣವನ್ನು ಪರಿಹರಿಸಿ.',
          title: 'ಅಸ್ಥಿರ ಟೆಸ್ಟ್ ನಿಯಂತ್ರಿಸಿ'
        },
        'env-diff': {
          body: '[thing] ಕೆಲಸ ಮಾಡುವ ಪರಿಸರವನ್ನು ಅದು ವೈಫಲ್ಯವಾಗುವ ಪರಿಸರದೊಂದಿಗೆ ಹೋಲಿಸಿ: ಆವೃತ್ತಿಗಳು, ಮಾರ್ಗಗಳು, ಎನ್ವಿ ವೇರಿಯೇಬಲ್ ಗಳು, ಅನುಮತಿಗಳು.',
          title: 'ಪರಿಸರಗಳನ್ನು ಹೋಲಿಸಿ'
        },
        'recover-state': {
          body: 'ಈ ಸ್ಥಿತಿ ಹಾಳವಾಗಿದೆ: [symptom]. ಏನು ಇನ್ನೂ ಸರಿಯಾಗಿದೆ ಎಂದು ನಿರ್ಧರಿಸಿ, ಅದನ್ನು ಬ್ಯಾಕಪ್ ಪಡೆಯಿರಿ, ನಂತರ ಒಂದು ಪರಿಶೀಲಿಸಬಹುದಾದ ಹಂತದಿಂದ ಹಂತ ದುದ್ದುಸಿ.',
          title: 'ಹಾಳಾದ ಸ್ಥಿತಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಿ'
        }
      }
    }
  },
  statusStack: {
    agents: 'ಏಜೆಂಟ್‌ಗಳು',
    background: count => `${count} ಹಿನ್ನೆಲೆ`,
    subagents: count => `${count} ಉಪಏಜೆಂಟ್${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ಕಾರ್ಯಗಳು ${done}/${total}`,
    running: 'ಚಲಿಸುತ್ತಿದೆ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    dismiss: 'ತಿರಸ್ಕರಿಸಿ',
    exit: code => `ನಿರ್ಗಮನ ${code}`,
    coding: {
      title: 'ಕಾರ್ಯ ಮರ',
      noBranch: 'ಶಾಖೆ ಇಲ್ಲ',
      detached: 'ವಿಚ್ಛೇದಿತ',
      clean: 'ಸ್ವಚ್ಛಗೊಳಿಸಿ',
      changed: count => `${count} ಬದಲಾಗಿದೆ`,
      ahead: count => `${count} ಮುಂದೆ`,
      behind: count => `${count} ಹಿಂದೆ`,
      review: 'ಪರಿಶೀಲಿಸಿ',
      close: 'ಮುಚ್ಚಿ',
      openChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ತೆರೆಯಿರಿ',
      openFile: 'ಫೈಲ್ ತೆರೆಯಿರಿ',
      stage: 'ಸ್ಟೇಜ್ ಮಾಡಿ',
      unstage: 'ಸ್ಟೇಜ್ನಿಂದ ತೆಗೆಯಿರಿ',
      stageAll: 'ಎಲ್ಲವನ್ನೂ ಸ್ಟೇಜ್ ಮಾಡಿ',
      viewAsTree: 'ಮರವಾಗಿ ವೀಕ್ಷಿಸಿ',
      viewAsList: 'ಪಟ್ಟಿಯಾಗಿ ವೀಕ್ಷಿಸಿ',
      revert: 'ಹಿಂತಿರುಗಿಸಿ',
      revertAll: 'ಎಲ್ಲವನ್ನೂ ಹಿಂತಿರುಗಿಸಿ',
      revertConfirm:
        'ಈ ಫೈಲ್‌ನ ಬದಲಾವಣೆಗಳನ್ನು ತ್ಯಜಿಸಿ ಮತ್ತು ಅದನ್ನು ಕಮಿಟ್ ಮಾಡಿದ ಸ್ಥಿತಿಗೆ ಮರುಸ್ಥಾಪಿಸುವುದೇ? ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      revertAllConfirm:
        'ಎಲ್ಲಾ ಬದಲಾವಣೆಗಳನ್ನು ತ್ಯಜಿಸಿ ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ಕಮಿಟ್ ಮಾಡಿದ ಸ್ಥಿತಿಗೆ ಮರುಸ್ಥಾಪಿಸುವುದೇ? ಇದನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      staged: 'ಸ್ಟೇಜ್ ಮಾಡಲಾಗಿದೆ',
      noChanges: 'ಬದಲಾವಣೆಗಳಿಲ್ಲ',
      notRepo: 'ಇದು git ರೆಪೊಸಿಟರಿ ಅಲ್ಲ',
      noDiff: 'ತೋರಿಸಲು ಯಾವುದೇ ವ್ಯತ್ಯಾಸವಿಲ್ಲ',
      scopeUncommitted: 'ಕಮಿಟ್ ಮಾಡದ',
      scopeBranch: 'ಬ್ರಾಂಚ್',
      scopeLastTurn: 'ಕೊನೆಯ ಸರದಿ',
      commit: 'ಕಮಿಟ್',
      commitAndPush: 'ಕಮಿಟ್ ಮತ್ತು ಪುಶ್',
      commitPlaceholder: 'ಸಂದೇಶ (ಕಮಿಟ್ ಮಾಡಲು ⌘↵)',
      generateCommitMessage: 'ಕಮಿಟ್ ಸಂದೇಶ ರಚಿಸಿ',
      stopGenerating: 'ರಚಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      createPr: 'PR ರಚಿಸಿ',
      openPr: 'PR ತೆರೆಯಿರಿ',
      ghMissing: 'PRಗಳನ್ನು ತೆರೆಯಲು GitHub CLI (gh) ಸ್ಥಾಪಿಸಿ ಮತ್ತು ಸೈನ್ ಇನ್ ಮಾಡಿ',
      agentShip: 'PR ತೆರೆಯಲು OpenAmer ಅನ್ನು ಕೇಳಿ',
      agentShipPrompt:
        'ಪ್ರಸ್ತುತ ಬದಲಾವಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸ್ಪಷ್ಟವಾದ conventional-commit ಸಂದೇಶದೊಂದಿಗೆ ಅವುಗಳನ್ನು ಕಮಿಟ್ ಮಾಡಿ, ಬ್ರಾಂಚ್ ಅನ್ನು ಪುಶ್ ಮಾಡಿ ಮತ್ತು ಪುಲ್ ರಿಕ್ವೆಸ್ಟ್ ತೆರೆಯಿರಿ.',
      newBranch: 'ಹೊಸ ಬ್ರಾಂಚ್',
      branchOffFrom: base => `${base} ನಿಂದ ಹೊಸ ಶಾಖೆ (branch)`,
      switchTo: branch => `${branch} ಗೆ ಬದಲಾಯಿಸಿ`,
      switchFailed: branch => `${branch} ಗೆ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
      worktrees: 'ವರ್ಕ್ಟ್ರೀಸ್'
    }
  },
  updates: {
    stages: {
      idle: 'ಸಿದ್ಧವಾಗುತ್ತಿದೆ…',
      prepare: 'ಸಿದ್ಧವಾಗುತ್ತಿದೆ…',
      fetch: 'ಡೌನ್ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      pull: 'ಸ್ವಲ್ಪವೇ ಬಾಕಿ…',
      pydeps: 'ಮುಗಿಸುತ್ತಿದೆ…',
      update: 'OpenAmer ಅನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ…',
      rebuild: 'ಡೆಸ್ಕ್ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ಮರುನಿರ್ಮಿಸಲಾಗುತ್ತಿದೆ…',
      restart: 'OpenAmer ಮರುಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ…',
      done: 'ನವೀಕರಣ ಪೂರ್ಣಗೊಂಡಿದೆ',
      manual: 'ನಿಮ್ಮ ಟರ್ಮಿನಲ್‌ನಿಂದ ನವೀಕರಿಸಿ',
      guiSkew: 'ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ನವೀಕರಿಸಿ',
      error: 'ನವೀಕರಣ ವಿರಾಮಗೊಂಡಿದೆ'
    },
    checking: 'ನವೀಕರಣಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…',
    checkFailedTitle: 'ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    notAvailableTitle: 'ನವೀಕರಣ ಲಭ್ಯವಿಲ್ಲ',
    unsupportedMessage: 'OpenAmer ನ ಈ ಆವೃತ್ತಿ ಅಪ್ಲಿಕೇಶನ್‌ನೊಳಗಿಂದ ಸ್ವತಃ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    connectionRetry: 'ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    latestBody: 'ನೀವು ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಯನ್ನು ಬಳಸುತ್ತಿದ್ದೀರಿ.',
    latestBodyBackend: 'ಬ್ಯಾಕೆಂಡ್ ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಯನ್ನು ನಡೆಸುತ್ತಿದೆ.',
    allSetTitle: 'ನೀವು ಸಿದ್ಧರಾಗಿದ್ದೀರಿ',
    availableTitle: 'ಹೊಸ ನವೀಕರಣ ಲಭ್ಯವಿದೆ',
    availableBody: 'OpenAmer ನ ಹೊಸ ಆವೃತ್ತಿ ಸ್ಥಾಪಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.',
    availableTitleBackend: 'ಬ್ಯಾಕೆಂಡ್ ನವೀಕರಣ ಲಭ್ಯವಿದೆ',
    availableBodyBackend: 'ಸಂಪರ್ಕಿತ OpenAmer ಬ್ಯಾಕೆಂಡ್‌ನ ಹೊಸ ಆವೃತ್ತಿ ಸ್ಥಾಪಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.',
    availableBodyNoChangelog: 'ಹೊಸ ಆವೃತ್ತಿ ಸಿದ್ಧವಾಗಿದೆ. ಈ ಸ್ಥಾಪನಾ ಪ್ರಕಾರಕ್ಕೆ ಬಿಡುಗಡೆ ಟಿಪ್ಪಣಿಗಳು ಲಭ್ಯವಿಲ್ಲ.',
    updateNow: 'ಈಗ ನವೀಕರಿಸಿ',
    maybeLater: 'ಬಹುಶಃ ನಂತರ',
    moreChanges: count => `+ ${count} ಇನ್ನಷ್ಟು ಬದಲಾವಣೆ${count === 1 ? '' : 's'} ಸೇರಿಸಲಾಗಿದೆ.`,
    manualTitle: 'ನಿಮ್ಮ ಟರ್ಮಿನಲ್ನಿಂದ ನವೀಕರಿಸಿ',
    manualBody:
      'ನೀವು OpenAmer ಅನ್ನು ಕಮಾಂಡ್ ಲೈನ್ನಿಂದ ಸ್ಥಾಪಿಸಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ನವೀಕರಣಗಳು ಅಲ್ಲಿಯೂ ನಡೆಯುತ್ತವೆ. ಇದನ್ನು ನಿಮ್ಮ ಟರ್ಮಿನಲ್ಗೆ ಅಂಟಿಸಿ:',
    manualPickedUp: 'ನೀವು ಮುಂದಿನ ಬಾರಿ OpenAmer ಅನ್ನು ಪ್ರಾರಂಭಿಸಿದಾಗ ಅದು ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.',
    guiSkewTitle: 'ಡೆಸ್ಕ್ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ನವೀಕರಿಸಿ',
    guiSkewBody:
      'ಬ್ಯಾಕೆಂಡ್ ನವೀಕರಿಸಲಾಗಿದೆ, ಆದರೆ ಈ ಡೆಸ್ಕ್ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ ಪ್ಯಾಕೇಜ್ ಬದಲಾಗಿಲ್ಲ. ಹೊಂದಿಕೆಯಾಗಲು OpenAmer ಡೆಸ್ಕ್ಟಾಪ್ ಅಪ್ಲಿಕೇಶನ್ (ನಿಮ್ಮ AppImage / .deb / .rpm) ನವೀಕರಿಸಿ ಅಥವಾ ಮರುಸ್ಥಾಪಿಸಿ.',
    copy: 'ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ',
    done: 'ಮುಗಿದಿದೆ',
    applyingBody:
      'OpenAmer ನವೀಕರಣಕಾರನು ತನ್ನದೇ ವಿಂಡೋದಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಮುಗಿದ ನಂತರ OpenAmer ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮತ್ತೆ ತೆರೆಯುತ್ತದೆ. ನವೀಕರಣ ನಡೆಯುತ್ತಿರುವಾಗ ದಯವಿಟ್ಟು ನೀವೇ OpenAmer ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಬೇಡಿ.',
    applyingBodyBackend:
      'ರಿಮೋಟ್ ಬ್ಯಾಕೆಂಡ್ ನವೀಕರಣವನ್ನು ಅನ್ವಯಿಸುತ್ತಿದೆ ಮತ್ತು ಮರುಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ಅದು ಮತ್ತೆ ಬಂದಾಗ OpenAmer ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮರುಸಂಪರ್ಕಗೊಳ್ಳುತ್ತದೆ.',
    applyingClose: 'ನವೀಕರಣ ನಡೆಯುವಾಗ ಈ ವಿಂಡೋ ಮುಚ್ಚುತ್ತದೆ, ನಂತರ OpenAmer ತಾನೇ ಮತ್ತೆ ತೆರೆಯುತ್ತದೆ.',
    errorTitle: 'ಅಪ್ಡೇಟ್ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ',
    errorBody: 'ಚಿಂತೆ ಬೇಡ — ಏನೂ ಕಳೆದುಹೋಗಿಲ್ಲ. ಈಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    notNow: 'ಈಗ ಬೇಡ',
    applyStatus: {
      preparing: 'ಬ್ಯಾಕೆಂಡ್ ಅಪ್ಡೇಟ್ ಆಗುತ್ತಿದೆ…',
      pulling: 'ಬ್ಯಾಕೆಂಡ್ ಅಪ್ಡೇಟ್ ಆಗುತ್ತಿದೆ…',
      restarting: 'ಅಪ್ಡೇಟ್ ಲೋಡ್ ಮಾಡಲು ಬ್ಯಾಕೆಂಡ್ ಮರುಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ…',
      notAvailable: 'ಈ ಬ್ಯಾಕೆಂಡ್ಗೆ ಅಪ್ಡೇಟ್ ಲಭ್ಯವಿಲ್ಲ.',
      failed: 'ಬ್ಯಾಕೆಂಡ್ ಅಪ್ಡೇಟ್ ವಿಫಲವಾಗಿದೆ.',
      noReturn: 'ಬ್ಯಾಕೆಂಡ್ ಮತ್ತೆ ಆನ್ಲೈನ್ಗೆ ಬಂದಿಲ್ಲ. ಅಪ್ಡೇಟ್ ಪೂರ್ಣಗೊಂಡಿಲ್ಲದಿರಬಹುದು — ಬ್ಯಾಕೆಂಡ್ ಹೋಸ್ಟ್ ಪರಿಶೀಲಿಸಿ.'
    },
    appErrors: {
      updateLocked:
        'ಅಪ್ಡೇಟ್ ರದ್ದಾಗಿದೆ: ಇನ್ನೊಂದು OpenAmer ವಿಂಡೋ ಅಥವಾ openamer ಚಾಲನೆಯಲ್ಲಿರುವ ಟರ್ಮಿನಲ್ ಈ ಇನ್ಸ್ಟಾಲ್ ಅನ್ನು ತೆರೆದಿಟ್ಟಿದೆ. ಅದನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      updateFailed: 'ಅಪ್ಡೇಟ್ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ. ಚಿಂತೆ ಬೇಡ — ಏನೂ ಕಳೆದುಹೋಗಿಲ್ಲ. ಈಗ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.'
    }
  },
  install: {
    stageStates: {
      pending: 'ಬಾಕಿ',
      running: 'ಇನ್ಸ್ಟಾಲ್ ಆಗುತ್ತಿದೆ',
      succeeded: 'ಮುಗಿದಿದೆ',
      skipped: 'ಬಿಟ್ಟುಬಿಡಲಾಗಿದೆ',
      failed: 'ವಿಫಲವಾಗಿದೆ'
    },
    oneTimeTitle: 'OpenAmer ಗೆ ಒಮ್ಮೆ ಇನ್ಸ್ಟಾಲ್ ಮಾಡಬೇಕು',
    unsupportedDesc: platform =>
      `ಅಳಿದು ಬರುವುದಿಲ್ಲ ${platform} ನಲ್ಲಿ. ಟರ್ಮಿನಲ್ ಅನ್ನು ತೆರೆಯಿ ಮತ್ತು ಕೆಳಗಿನ ಕಮಾಂಡ್ ಅನ್ನು ರನ್ ಮಾಡಿ, ಈ ಅಪ್‌ಲೋಡ್ ಅನ್ನು ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ. ಮುಂದಿನ ಲೋಚನಗಳು ಈ ಹಂತವನ್ನು ತಪ್ಪಿಸುತ್ತವೆ.`,
    installCommand: 'ಇನ್ಸ್ಟಾಲ್ ಕಮಾಂಡ್',
    copyCommand: 'ಕಮಾಂಡ್ ನಕಲಿಸಿ',
    viewDocs: 'ಇನ್ಸ್ಟಾಲ್ ಡಾಕ್ಸ್ ವೀಕ್ಷಿಸಿ',
    installTo: 'ಇಲ್ಲಿ ಸ್ಥಾಪಿಸಲಾಗುತ್ತದೆ',
    retryAfterRun: 'ನಾನು ಅದನ್ನು ಚಲಾಯಿಸಿದ್ದೇನೆ -- ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    setupChoiceTitle: 'OpenAmer Desktop ಸೆಟಪ್ ಮಾಡಿ',
    setupChoiceDesc:
      'ನೀವು ಈಗಾಗಲೇ ನಡೆಸುತ್ತಿರುವ OpenAmer ಗೇಟ್ವೇಗೆ ಈ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ, ಅಥವಾ ಈ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ OpenAmer ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಸ್ಥಾಪಿಸಿ.',
    connectExistingTitle: 'ಇರುವ OpenAmer ಗೆ ಸಂಪರ್ಕಿಸಿ',
    connectExistingShort: 'ಇರುವುದನ್ನು ಸಂಪರ್ಕಿಸಿ',
    connectExistingDesc:
      'ಸೆಷನ್ ಟೋಕನ್ ಅಥವಾ ಬ್ರೌಸರ್ ಸೈನ್-ಇನ್ ಜೊತೆಗೆ ರಿಮೋಟ್ ಬ್ಯಾಕೆಂಡ್ ಬಳಸಿ. ಯಾವುದೇ ಸ್ಥಳೀಯ ಸ್ಥಾಪನೆ ಪ್ರಾರಂಭವಾಗುವುದಿಲ್ಲ.',
    installLocalTitle: 'OpenAmer ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಸ್ಥಾಪಿಸಿ',
    installLocalDesc: 'OpenAmer ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, Python ಪರಿಸರ ರಚಿಸಿ, ಮತ್ತು ಬ್ಯಾಕೆಂಡ್ ಚಾಲನೆ ಮಾಡಿ.',
    localStartUnavailable:
      'ಸ್ಥಳೀಯ ಸ್ಥಾಪನೆ ಆರಂಭವಾಗಲಿಲ್ಲ. OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ ಮತ್ತು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    remoteSetupTitle: 'ಇರುವ OpenAmer ಗೆ ಸಂಪರ್ಕಿಸಿ',
    remoteSetupDesc:
      'ನಿಮ್ಮ ಗೇಟ್‌ವೇ URL ನಮೂದಿಸಿ. OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಟೋಕನ್ ಅಥವಾ ಬ್ರೌಸರ್ ಸೈನ್‑ಇನ್ ಅಗತ್ಯವಿದೆಯೇ ಎಂದು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ.',
    remoteUrlTitle: 'ಗೇಟ್‌ವೇ URL',
    remoteUrlDesc: 'OpenAmer ಗೇಟ್‌ವೇಯ ಮೂಲ URL ಅನ್ನು ಬಳಸಿ, ದೂರಸ್ಥವಾಗಿದ್ದರೆ https:// ಸೇರಿಸಿ.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'ಗೇಟ್‌ವೇ ಪ್ರಮಾಣೀಕರಣ ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...',
    probeError: 'ಆ OpenAmer ಗೇಟ್‌ವೇಗೆ ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    identityProvider: 'ನಿಮ್ಮ ಗುರುತಿನ ಪೂರೈಕೆದಾರ',
    authTitle: 'ಪ್ರಮಾಣೀಕರಣ',
    authNeedsOauth: provider => `ಈ ಗೇಟ್‌ವೇಯನ್ನು ಪರೀಕ್ಷಿಸುವ ಮೊದಲು ${provider} ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.`,
    authSignedIn: 'ಬ್ರೌಸರ್ ಸೈನ್‑ಇನ್ ಪೂರ್ಣಗೊಂಡಿದೆ.',
    connected: 'ಸಂಪರ್ಕಿಸಲಾಗಿದೆ',
    signIn: 'ಸೈನ್‑ಇನ್',
    signInWith: provider => `${provider} ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ`,
    enterUrlFirst: 'ಮೊದಲು ಗೇಟ್‌ವೇ URL ನಮೂದಿಸಿ.',
    signInIncomplete: 'ಪ್ರಮಾಣೀಕರಣ ಪೂರ್ಣಗೊಳ್ಳುವ ಮೊದಲು ಸೈನ್‑ಇನ್ ವಿಂಡೋ ಮುಚ್ಚಿತು.',
    tokenTitle: 'ಸೆಷನ್ ಟೋಕನ್',
    tokenDesc: 'ದೂರಸ್ಥ ಗೇಟ್‌ವೇ .env ಫೈಲ್‌ನಿಂದ ಸೆಷನ್ ಟೋಕನ್ ಅನ್ನು ಅಂಟಿಸಿ.',
    pasteSessionToken: 'ಸೆಷನ್ ಟೋಕನ್ ಅಂಟಿಸಿ',
    incompleteSignInTest: 'ಈ OAuth‑ಗೇಟ್‌ವೇ ಪರೀಕ್ಷಿಸುವ ಮೊದಲು ಸೈನ್‑ಇನ್ ಮಾಡಿ.',
    incompleteTokenTest: 'ಈ ಗೇಟ್‌ವೇ ಪರೀಕ್ಷಿಸುವ ಮೊದಲು ಸೆಷನ್ ಟೋಕನ್ ನಮೂದಿಸಿ.',
    testConnection: 'ಸಂಪರ್ಕ ಪರೀಕ್ಷಿಸಿ',
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ.`,
    applyRemote: 'ಅನ್ವಯಿಸಿ ಮತ್ತು ಮರುಸಂಪರ್ಕಿಸಿ',
    backToSetup: 'ಹಿಂದಕ್ಕೆ',
    failedTitle: 'ಸ್ಥಾಪನೆ ವಿಫಲವಾಯಿತು',
    settingUpTitle: 'OpenAmer ಏಜೆಂಟ್ ಸ್ಥಾಪಿಸಲಾಗುತ್ತಿದೆ',
    finishingTitle: 'ಅಂತಿಮಗೊಳಿಸಲಾಗುತ್ತಿದೆ',
    failedDesc:
      'ಸ್ಥಾಪನೆಯ ಒಂದು ಹಂತ ವಿಫಲವಾಗಿದೆ. ವಿಂಡೋಸ್‌ನಲ್ಲಿ, ಮತ್ತೊಂದು OpenAmer CLI ಅಥವಾ ಡೆಸ್ಕ್‌ಟಾಪ್ ಉದಾಹರಣೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದ್ದರೆ ಇದು ಸಂಭವಿಸಬಹುದು. ಯಾವುದೇ ಕಾರ್ಯನಿರ್ವಹಿಸುವ OpenAmer ಉದಾಹರಣೆಗಳನ್ನು ನಿಲ್ಲಿಸಿ, ನಂತರ ಮರುಪ್ರಯತ್ನಿಸಿ. ಕೆಳಗಿನ ವಿವರಗಳು ಅಥವಾ ಡೆಸ್ಕ್‌ಟಾಪ್ ಲಾಗ್‌ನಲ್ಲಿ ಸಂಪೂರ್ಣ ವರ್ಣನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    activeDesc:
      'ಇದು ಒಮ್ಮೆ ಮಾತ್ರದ ಸೆಟಪ್. OpenAmer ಸ್ಥಾಪಕ ಅವಲಂಬನೆಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡುತ್ತಿದೆ ಮತ್ತು ನಿಮ್ಮ ಯಂತ್ರವನ್ನು ಸಂರಚಿಸುತ್ತಿದೆ. ಮುಂದಿನ ಪ್ರಾರಂಭಗಳು ಈ ಹಂತವನ್ನು ಬಿಟ್ಟುಹೋಗುತ್ತವೆ.',
    progress: (completed, total) => `${completed} / ${total} ಹಂತಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ`,
    currentStage: stage => ` -- ಈಗ: ${stage}`,
    fetchingManifest: 'ಸ್ಥಾಪಕ ಮ್ಯಾನಿಫೆಸ್ಟ್ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
    error: 'ದೋಷ',
    hideOutput: 'ಸ್ಥಾಪಕ ಔಟ್‌ಪುಟ್ ಮರೆಮಾಡಿ',
    showOutput: 'ಸ್ಥಾಪಕ ಔಟ್‌ಪುಟ್ ತೋರಿಸಿ',
    lines: count => `${count} ಸಾಲು${count === 1 ? '' : 's'}`,
    noOutput: 'ಇನ್ನೂ ಔಟ್‌ಪುಟ್ ಇಲ್ಲ.',
    cancelling: 'ರದ್ದು ಮಾಡಲಾಗುತ್ತಿದೆ...',
    cancelInstall: 'ಸ್ಥಾಪನೆ ರದ್ದುಮಾಡಿ',
    transcriptSaved: 'ಪೂರ್ಣ ವರ್ಣನೆ ಉಳಿಸಲಾಗಿದೆ',
    copiedOutput: 'ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!',
    copyOutput: 'ಔಟ್‌ಪುಟ್ ನಕಲಿಸಿ',
    reloadRetry: 'ಮರುಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಮರುಪ್ರಯತ್ನಿಸಿ'
  },
  onboarding: {
    headerTitle: 'OpenAmer ಏಜೆಂಟ್ ಸೆಟಪ್ ಮಾಡೋಣ',
    headerDesc: 'ಚಾಟ್ ಪ್ರಾರಂಭಿಸಲು ಮಾದರಿ ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಹೆಚ್ಚಿನ ಆಯ್ಕೆಗಳು ಒಂದು ಕ್ಲಿಕ್.',
    preparingInstall:
      'OpenAmer ಸ್ಥಾಪನೆ ಮುಗಿಯುತ್ತಿದೆ. ಮೊದಲ ಬಾರಿ ಚಾಲನೆಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ನಿಮಿಷಕ್ಕಿಂತ ಕಡಿಮೆ ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.',
    starting: 'OpenAmer ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ…',
    lookingUpProviders: 'ಪೂರೈಕೆದಾರರನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ…',
    collapse: 'ಕುಗ್ಗಿಸು',
    otherProviders: 'ಇತರೆ ಪೂರೈಕೆದಾರರು',
    haveApiKey: 'ನನ್ನ ಬಳಿ API ಕೀ ಇದೆ',
    chooseLater: 'ನಂತರ ಪೂರೈಕೆದಾರರನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತೇನೆ',
    recommended: 'ಶಿಫಾರಸು',
    connected: 'ಸಂಪರ್ಕಿಸಲಾಗಿದೆ',
    featuredPitch: 'ಒಂದು ಚಂದಾದಾರಿಕೆ, 300+ ಫ್ರಂಟಿಯರ್ ಮಾದರಿಗಳು — OpenAmer ಅನ್ನು ಚಾಲನೆ ಮಾಡುವ ಶಿಫಾರಸು ಮಾರ್ಗ',
    fireworksPitch: 'ನೇರ ಮಾದರಿ API — Fireworks-ಹೋಸ್ಟ್ ಮಾಡಿದ ಫ್ರಂಟಿಯರ್ ಮಾದರಿಗಳು',
    openRouterPitch: 'ಒಂದು ಕೀ, ನೂರಾರು ಮಾದರಿಗಳು — ದೃಢ ಡೀಫಾಲ್ಟ್',
    apiKeyOptions: {
      fireworks: {
        short: 'ನೇರ ಮಾದರಿ API',
        description: 'Fireworks AI ಹೋಸ್ಟ್ ಮಾಡಿದ ಮಾದರಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.'
      },
      openrouter: {
        short: 'ಒಂದು ಕೀ, ಅನೇಕ ಮಾದರಿಗಳು',
        description: 'ಒಂದು ಕೀ ಹಿಂದೆ ನೂರಾರು ಮಾದರಿಗಳನ್ನು ಹೋಸ್ಟ್ ಮಾಡುತ್ತದೆ. ಹೊಸ ಸ್ಥಾಪನೆಗಳಿಗೆ ಉತ್ತಮ ಡೀಫಾಲ್ಟ್.'
      },
      openai: {
        short: 'GPT-ಶ್ರೇಣಿಯ ಮಾದರಿಗಳು',
        description: 'OpenAI ಮಾದರಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.'
      },
      gemini: {
        short: 'Gemini ಮಾದರಿಗಳು',
        description: 'Google Gemini ಮಾದರಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.'
      },
      xai: {
        short: 'Grok ಮಾದರಿಗಳು',
        description: 'xAI Grok ಮಾದರಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.'
      },
      local: {
        short: 'ಸ್ವಯಂ-ಹೋಸ್ಟ್',
        description:
          'OpenAmer ಅನ್ನು ಸ್ಥಳೀಯ ಅಥವಾ ಸ್ವಯಂ-ಹೋಸ್ಟ್ OpenAI-ಸಂಗತ ಅಂತಿಮ ಬಿಂದುವಿಗೆ (vLLM, llama.cpp, Ollama, ಇತ್ಯಾದಿ) ಸೂಚಿಸಿ'
      }
    },
    backToSignIn: 'ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    getKey: 'ಕೀ ಪಡೆಯಿರಿ',
    replaceCurrent: 'ಪ್ರಸ್ತುತ ಮೌಲ್ಯವನ್ನು ಬದಲಾಯಿಸಿ',
    pasteApiKey: 'API ಕೀ ಅಂಟಿಸಿ',
    localApiKeyPlaceholder: 'API ಕೀ (ಐಚ್ಛಿಕ — ನಿಮ್ಮ ಅಂತಿಮ ಬಿಂದುವಿಗೆ ಅಗತ್ಯವಿದ್ದರೆ ಮಾತ್ರ)',
    couldNotSave: 'ಪ್ರಮಾಣಪತ್ರವನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    connecting: 'ಸಂಪರ್ಕಿಸುತ್ತಿದೆ',
    update: 'ನವೀಕರಿಸಿ',
    flowSubtitles: {
      pkce: 'ಸೈನ್ ಇನ್ ಮಾಡಲು ನಿಮ್ಮ ಬ್ರೌಸರ್ ತೆರೆಯುತ್ತದೆ, ನಂತರ ಇಲ್ಲಿ ಮುಂದುವರಿಯುತ್ತದೆ',
      device_code: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪರಿಶೀಲನಾ ಪುಟ ತೆರೆಯುತ್ತದೆ — OpenAmer ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ',
      external: 'ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಒಮ್ಮೆ ಸೈನ್ ಇನ್ ಮಾಡಿ, ನಂತರ ಚಾಟ್‌ಗೆ ಹಿಂತಿರುಗಿ'
    },
    startingSignIn: provider => `${provider} ಗಾಗಿ ಸೈನ್-ಇನ್ ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ...`,
    verifyingCode: provider => `${provider} ಮೂಲಕ ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...`,
    connectedProvider: provider => `${provider} ಸಂಪರ್ಕಗೊಂಡಿದೆ`,
    connectedPicking: provider => `${provider} ಸಂಪರ್ಕಗೊಂಡಿದೆ. ಡಿಫಾಲ್ಟ್ ಮಾದರಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತಿದೆ...`,
    signInFailed: 'ಸೈನ್-ಇನ್ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    pickDifferentProvider: 'ಇನ್ನೊಂದು ಪೂರೈಕೆದಾರರನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    signInWith: provider => `${provider} ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ`,
    openedBrowser: provider => `ನಾವು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ${provider} ಅನ್ನು ತೆರೆದಿದ್ದೇವೆ.`,
    authorizeThere: 'ಅಲ್ಲಿ OpenAmer ಅನ್ನು ಅನುಮೋದಿಸಿ',
    copyAuthCode: 'ಅಧಿಕೃತ ಕೋಡ್ ಅನ್ನು ನಕಲಿಸಿ ಮತ್ತು ಕೆಳಗೆ ಅಂಟಿಸಿ.',
    pasteAuthCode: 'ಅಧಿಕೃತ ಕೋಡ್ ಅಂಟಿಸಿ',
    reopenAuthPage: 'ಅಧಿಕೃತ ಪುಟವನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ',
    autoBrowser: provider =>
      `ನಾವು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ${provider} ಅನ್ನು ತೆರೆದಿದ್ದೇವೆ. ಅಲ್ಲಿ OpenAmer ಅನ್ನು ಅಧಿಕೃತಗೊಳಿಸಿ ಮತ್ತು ನೀವು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಪರ್ಕಗೊಳ್ಳುವಿರಿ — ಏನನ್ನೂ ಕಾಪಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.`,
    reopenSignInPage: 'ಸೈನ್-ಇನ್ ಪುಟವನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ',
    waitingAuthorize: 'ನೀವು ಅಧಿಕೃತಗೊಳಿಸುವವರೆಗೆ ಕಾಯುತ್ತಿದೆ...',
    externalPending: provider =>
      `${provider} ತನ್ನದೇ CLI ಮೂಲಕ ಸೈನ್ ಇನ್ ಆಗುತ್ತದೆ. ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಈ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ, ನಂತರ ಹಿಂತಿರುಗಿ "ನಾನು ಸೈನ್ ಇನ್ ಆಗಿದ್ದೇನೆ" ಆಯ್ಕೆಮಾಡಿ:`,
    signedIn: 'ನಾನು ಸೈನ್ ಇನ್ ಆಗಿದ್ದೇನೆ',
    deviceCodeOpened: provider =>
      `ನಾವು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ${provider} ಅನ್ನು ತೆರೆದಿದ್ದೇವೆ. ಅಲ್ಲಿ ಈ ಕೋಡ್ ಅನ್ನು ನಮೂದಿಸಿ:`,
    reopenVerification: 'ಪರಿಶೀಲನಾ ಪುಟವನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ',
    copy: 'ನಕಲಿಸಿ',
    defaultModel: 'ಡೀಫಾಲ್ಟ್ ಮಾದರಿ',
    freeTier: 'ಉಚಿತ ಶ್ರೇಣಿ',
    pro: 'ಪ್ರೊ',
    free: 'ಉಚಿತ',
    price: (input, output) => `ಪ್ರತಿ Mtok‌ಗೆ ${input} ಒಳ / ${output} ಹೊರ`,
    change: 'ಬದಲಿಸಿ',
    startChatting: 'ಪ್ರಾರಂಭಿಸಿ',
    docs: provider => `${provider} ದಾಖಲೆಗಳು`
  },
  modelPicker: {
    title: 'ಮಾಡೆಲ್ ಬದಲಿಸಿ',
    current: 'ಪ್ರಸ್ತುತ:',
    unknown: '(ಅಜ್ಞಾತ)',
    search: 'ಪ್ರೊವೈಡರ್‌ಗಳು ಮತ್ತು ಮಾದರಿಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ...',
    noModels: 'ಯಾವುದೇ ಮಾದರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    addProvider: 'ಪ್ರೊವೈಡರ್ ಸೇರಿಸಿ',
    loadFailed: 'ಮಾದರಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
    noAuthenticatedProviders: 'ಪ್ರಾಮಾಣೀಕೃತ ಪೂರೈಕೆದಾರರು ಇಲ್ಲ.',
    pro: 'ಪ್ರೊ',
    proNeedsSubscription: 'ಪ್ರೊ ಮಾದರಿಗಳಿಗೆ ಪಾವತಿಸಿದ OpenAmer ಚಂದಾದಾರಿಕೆ ಅಗತ್ಯವಿದೆ.',
    free: 'ಉಚಿತ',
    freeTier: 'ಉಚಿತ ಮಟ್ಟ',
    priceTitle: 'ಇನ್‌ಪುಟ್/ಔಟ್‌ಪುಟ್ ಪ್ರತಿ ಮಿಲಿಯನ್ ಟೋಕನ್‌ಗಳ ಬೆಲೆ',
    wasPrice: 'ಇತ್ತು'
  },
  modelVisibility: {
    title: 'ಮಾದರಿಗಳು',
    search: 'ಮಾದರಿಗಳನ್ನು ಹುಡುಕಿ',
    noAuthenticatedProviders: 'ಪ್ರಾಮಾಣೀಕೃತ ಪೂರೈಕೆದಾರರು ಇಲ್ಲ.',
    addProvider: 'ಪೂರೈಕೆದಾರರನ್ನು ಸೇರಿಸಿ…'
  },
  shell: {
    windowControls: 'ವಿಂಡೋ ನಿಯಂತ್ರಣಗಳು',
    paneControls: 'ಪೇನ್ ನಿಯಂತ್ರಣಗಳು',
    appControls: 'ಅಪ್ ನಿಯಂತ್ರಣಗಳು',
    modelMenu: {
      search: 'ಮಾದರಿಗಳನ್ನು ಹುಡುಕಿ',
      noModels: 'ಯಾವುದೇ ಮಾದರಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
      editModels: 'ಮಾದರಿಗಳನ್ನು ಸಂಪಾದಿಸಿ…',
      refreshModels: 'ಮಾದರಿಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
      fast: 'ವೇಗದ'
    },
    modelOptions: {
      noOptions: 'ಈ ಮಾದರಿಗಾಗಿ ಆಯ್ಕೆಗಳು ಇಲ್ಲ',
      options: 'ಆಯ್ಕೆಗಳು',
      thinking: 'ಚಿಂತಿಸುತ್ತಿದೆ',
      fast: 'ವೇಗ',
      effort: 'ಪ್ರಯತ್ನ',
      minimal: 'ಕನಿಷ್ಠ',
      low: 'ಕಡಿಮೆ',
      medium: 'ಮಧ್ಯಮ',
      high: 'ಹೆಚ್ಚು',
      xhigh: 'ಅತಿಹೆಚ್ಚು',
      max: 'ಗರಿಷ್ಠ',
      ultra: 'ಅಲ್ಟ್ರಾ',
      updateFailed: 'ಮಾದರಿ ಆಯ್ಕೆಯ ನವೀಕರಣ ವಿಫಲವಾಯಿತು',
      fastFailed: 'ವೇಗದ ಮೋಡ್ ನವೀಕರಣ ವಿಫಲವಾಯಿತು'
    },
    gatewayMenu: {
      gateway: 'ಗೇಟ್‌ವೇ',
      connected: 'ಸಂಪರ್ಕಿಸಲಾಗಿದೆ',
      connecting: 'ಸಂಪರ್ಕಿಸುತ್ತಿದೆ',
      offline: 'ಆಫ್‌ಲೈನ್',
      inferenceReady: 'ಅನುಮಾನ ಸಿದ್ಧ',
      inferenceNotReady: 'ಅನುಮಾನ ಸಿದ್ಧವಿಲ್ಲ',
      checkingInference: 'ಅನುಮಾನ ಪರಿಶೀಲನೆ',
      disconnected: 'ಸಂಪರ್ಕ ಕಡಿತ',
      openSystem: 'ಸಿಸ್ಟಮ್ ಫಲಕ ತೆರೆಯಿರಿ',
      connection: label => `ಸಂಪರ್ಕ: ${label}`,
      recentActivity: 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ',
      viewAllLogs: 'ಎಲ್ಲಾ ಲಾಗ್‌ಗಳನ್ನು ನೋಡಿ →',
      messagingPlatforms: 'ಸಂದೇಶ ವೇದಿಕೆಗಳು'
    },
    approvalMode: {
      title: 'ಅನುಮೋದನೆ ಮೋಡ್',
      ariaLabel: mode => `ಅನುಮೋದನೆ ಮೋಡ್: ${mode}`,
      manual: 'ಕೈಯಾರೆ',
      manualDescription: 'ಅನುಮೋದನೆ ಅಗತ್ಯವಿರುವ ಕ್ರಿಯೆಗಳ ಮೊದಲು ಕೇಳಿ',
      smart: 'ಸ್ಮಾರ್ಟ್',
      smartDescription: 'ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕ್ರಿಯೆಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ, ಅಗತ್ಯವಿದ್ದಾಗ ಕೇಳಿ',
      off: 'ಆಫ್',
      offDescription: 'ಅನುಮೋದನೆ ಪ್ರಾಂಪ್ಟ್‌ಗಳಿಲ್ಲದೆ ಚಾಲನೆ'
    },
    statusbar: {
      unknown: 'ಅಜ್ಞಾತ',
      restart: 'ಮರುಪ್ರಾರಂಭಿಸಿ',
      update: 'ನವೀಕರಿಸಿ',
      updateInProgress: 'ನವೀಕರಣ ನಡೆಯುತ್ತಿದೆ',
      commitsBehind: (count, branch) => `${count} ಕಮಿಟ್${count === 1 ? '' : 's'} ಹಿಂದೆ ${branch}`,
      desktopVersion: version => `OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ v${version}`,
      backendVersion: version => `ಬ್ಯಾಕೆಂಡ್ v${version}`,
      clientLabel: version => `ಕ್ಲೈಂಟ್ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ರಿಮೋಟ್: ${host}`,
      connectionCloud: host => `ಕ್ಲೌಡ್: ${host}`,
      connectionCloudTooltip: host => `${host} ನಲ್ಲಿ OpenAmer ಕ್ಲೌಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ · ನಿರ್ವಹಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ`,
      connectionSshTooltip: host => `SSH ಮೂಲಕ ${host} ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ · ನಿರ್ವಹಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ`,
      connectionRemoteTooltip: host => `ರಿಮೋಟ್ ಬ್ಯಾಕೆಂಡ್ ${host} ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ · ನಿರ್ವಹಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ`,
      backendLabel: version => `ಬ್ಯಾಕೆಂಡ್ v${version}`,
      commit: sha => `ಕಮಿಟ್ ${sha}`,
      branch: branch => `ಶಾಖೆ (branch) ${branch}`,
      closeCommandCenter: 'ಕಮಾಂಡ್ ಸೆಂಟರ್ ಮುಚ್ಚಿ',
      openCommandCenter: 'ಕಮಾಂಡ್ ಸೆಂಟರ್ ತೆರೆಯಿರಿ',
      showTerminal: 'ಟರ್ಮಿನಲ್ ತೋರಿಸಿ',
      hideTerminal: 'ಟರ್ಮಿನಲ್ ಅಡಗಿಸಿ',
      gateway: 'ಗೇಟ್‌ವೇ',
      gatewayReady: 'ಸಿದ್ಧ',
      gatewayNeedsSetup: 'ಸೆಟಪ್ ಅಗತ್ಯ',
      gatewayChecking: 'ಪರಿಶೀಲನೆ',
      gatewayConnecting: 'ಸಂಪರ್ಕ',
      gatewayOffline: 'ಆಫ್‌ಲೈನ್',
      gatewayRestarting: 'ಮರುಪ್ರಾರಂಭ…',
      gatewayTitle: 'OpenAmer ನಿರ್ಣಯ ಗೇಟ್‌ವೇ ಸ್ಥಿತಿ',
      agents: 'ಏಜೆಂಟ್ಸ್',
      closeAgents: 'ಏಜೆಂಟ್ಸ್ ಮುಚ್ಚಿ',
      openAgents: 'ಏಜೆಂಟ್ಸ್ ತೆರೆಯಿರಿ',
      subagents: count => `${count} ಉಪ ಏಜೆಂಟ್${count === 1 ? '' : 's'}`,
      failed: count => `${count} ವಿಫಲವಾಗಿದೆ`,
      running: count => `${count} ಚಾಲನೆಯಲ್ಲಿದೆ`,
      cron: 'ಕ್ರೋನ್',
      openCron: 'ಕ್ರೋನ್ ಕೆಲಸಗಳನ್ನು ತೆರೆಯಿರಿ',
      webhooks: 'ವೆಬ್‌ಹುಕ್ಸ್',
      openWebhooks: 'ವೆಬ್‌ಹುಕ್ಸ್ ತೆರೆಯಿರಿ',
      starmap: 'ಸ್ಮೃತಿ ಗ್ರಾಫ್',
      openStarmap: 'ಸ್ಮೃತಿ ಗ್ರಾಫ್ ತೆರೆಯಿರಿ',
      turnRunning: 'ಚಲಿಸುತ್ತಿದೆ',
      currentTurnElapsed: 'ಪ್ರಸ್ತುತ ತಿರುವು ಕಳೆದಿದೆ',
      contextUsage: 'ಸಂದರ್ಭ ಬಳಕೆ',
      contextUsagePanel: {
        categories: {
          conversation: 'ಸಂವಾದ',
          mcp: 'MCP',
          memory: 'ಸ್ಮರಣೆ',
          rules: 'ನಿಯಮಗಳು',
          skills: 'ಕೌಶಲ್ಯಗಳು',
          subagent_definitions: 'ಉಪ-ಏಜೆಂಟ್ ವ್ಯಾಖ್ಯಾನಗಳು',
          system_prompt: 'ಸಿಸ್ಟಮ್ ಸೂಚನೆ',
          tool_definitions: 'ಉಪಕರಣ ವ್ಯಾಖ್ಯಾನಗಳು'
        },
        empty: 'ಇನ್ನೂ ಯಾವುದೇ ಸಂದರ್ಭದ ಡೇಟಾ ಇಲ್ಲ',
        loading: 'ಲೋಡಿಂಗ್ ವಿಭಜನೆ…',
        percentFull: percent => `${percent}% ಭರ್ತಿ`,
        title: 'ಸಂದರ್ಭ ಬಳಕೆ',
        tokenSummary: (used, max) => `${used} / ${max} ಟೋಕನ್‌ಗಳು`
      },
      openContextUsage: 'ಸಂದರ್ಭ ಬಳಕೆ ವಿಭಜನೆ ತೆರೆಯಿರಿ',
      session: 'ಸೆಷನ್',
      runtimeSessionElapsed: 'ರನ್‌ಟೈಮ್ ಸೆಷನ್ ಕಳೆದಿದೆ',
      yoloOn: 'YOLO on — ಅಪಾಯಕರ ಆದೇಶಗಳನ್ನು ಸ್ವಯಂ-ಅನುಮೋದನೆ. ನಿಲ್ಲಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ. Shift+click ಜಾಗತಿಕವಾಗಿ ಟಾಗಲ್.',
      yoloOff: 'YOLO off — ಅಪಾಯಕರ ಆದೇಶಗಳನ್ನು ಸ್ವಯಂ-ಅನುಮೋದನೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ. Shift+click ಜಾಗತಿಕವಾಗಿ ಟಾಗಲ್.',
      modelNone: 'ಇಲ್ಲ',
      noModel: 'ಮಾದರಿ ಇಲ್ಲ',
      switchModel: 'ಮಾದರಿ ಬದಲಾಯಿಸಿ',
      openModelPicker: 'ಮಾದರಿ ಆಯ್ಕೆಗಾರ ತೆರೆಯಿರಿ',
      modelPinned: 'ನಿಮ್ಮಿಂದ ಪಿನ್ ಮಾಡಲಾಗಿದೆ; ಹೊಸ ಚಾಟ್‌ಗಳು ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಡೀಫಾಲ್ಟ್ ಬದಲು ಇದನ್ನು ಬಳಸುತ್ತವೆ',
      modelTitle: (provider, model) => `ಮಾಡೆಲ್ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'ಬಲ ಬದಿಯ ಪಟ್ಟೆ',
    panelsAria: 'ಬಲ ಬದಿಯ ಪಟ್ಟೆ ಫಲಕಗಳು',
    files: 'ಫೈಲ್ ವ್ಯವಸ್ಥೆ',
    terminal: 'ಟರ್ಮಿನಲ್',
    noFolderSelected: 'ಯಾವುದೇ ಫೋಲ್ಡರ್ ಆಯ್ಕೆ ಮಾಡಲಾಗಿಲ್ಲ',
    changeCwdTitle: 'ಕಾರ್ಯ ನಿರ್ವಹಣಾ ಡೈರೆಕ್ಟರಿಯನ್ನು ಬದಲಿಸಿ',
    remotePickerTitle: 'ದೂರಸ್ಥ ಫೋಲ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ',
    remotePickerDescription: 'ಸಂಪರ್ಕಿತ ಬ್ಯಾಕೆಂಡ್‌ನಲ್ಲಿನ ಫೋಲ್ಡರ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ.',
    remotePickerSelect: 'ಫೋಲ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ',
    folderTip: cwd => `${cwd} — ಫೋಲ್ಡರ್ ಬದಲಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ`,
    openFolder: 'ಫೋಲ್ಡರ್ ತೆರೆಯಿರಿ',
    refreshTree: 'ಮರವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    collapseAll: 'ಎಲ್ಲಾ ಫೋಲ್ಡರ್‌ಗಳನ್ನು ಕುಗ್ಗಿಸಿ',
    previewUnavailable: 'ಪೂರ್ವಾವಲೋಕನ ಲಭ್ಯವಿಲ್ಲ',
    couldNotPreview: path => `${path} ಅನ್ನು ಪ್ರಿವ್ಯೂ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ`,
    noProjectTitle: 'ಪ್ರಾಜೆಕ್ಟ್ ಇಲ್ಲ',
    noProjectBody: 'ಅದರ ಫೈಲ್ಗಳನ್ನು ನೋಡಲು ಮತ್ತು ಬದಲಾವಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.',
    noProjectOpen: 'ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆದಿಲ್ಲ',
    noDiffs: 'ಡಿಫ್ಗಳಿಲ್ಲ',
    unreadableTitle: 'ಓದಲಾಗದ',
    unreadableBody: error => `ಈ ಫೋಲ್ಡರ್ ಅನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ (${error}).`,
    emptyTitle: 'ಖಾಲಿ',
    emptyBody: 'ಈ ಫೋಲ್ಡರ್ ಖಾಲಿಯಾಗಿದೆ.',
    treeErrorTitle: 'ಮರದ ದೋಷ',
    treeErrorBody: 'ಫೈಲ್ ಮರವು ಈ ಫೋಲ್ಡರ್ ಅನ್ನು ರೆಂಡರ್ ಮಾಡುವಾಗ ದೋಷವನ್ನು ಎದುರಿಸಿದೆ.',
    tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    loadingTree: 'ಫೈಲ್ ಮರವನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    loadingFiles: 'ಫೈಲ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    terminalHide: 'ಟರ್ಮಿನಲ್ ಮರೆಮಾಡಿ',
    terminalsAria: 'ಟರ್ಮಿನಲ್‌ಗಳು',
    terminalNew: 'ಹೊಸ ಟರ್ಮಿನಲ್',
    terminalCloseOthers: 'ಇತರರನ್ನು ಮುಚ್ಚಿ',
    terminalCloseAll: 'ಎಲ್ಲವನ್ನು ಮುಚ್ಚಿ',
    addToChat: 'ಚಾಟ್‌ಗೆ ಸೇರಿಸಿ'
  },
  preview: {
    tab: 'ಪೂರ್ವಾವಲೋಕನ',
    closeTab: label => `${label} ಮುಚ್ಚಿ`,
    closeOthers: 'ಇತರರನ್ನು ಮುಚ್ಚಿ',
    closeToRight: 'ಬಲಕ್ಕೆ ಮುಚ್ಚಿ',
    closeAll: 'ಎಲ್ಲವನ್ನು ಮುಚ್ಚಿ',
    closePane: 'ಪೂರ್ವಾವಲೋಕನ ಪೇನ್ ಮುಚ್ಚಿ',
    loading: 'ಪೂರ್ವಾವಲೋಕನ ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
    unavailable: 'ಪೂರ್ವಾವಲೋಕನ ಲಭ್ಯವಿಲ್ಲ',
    opening: 'ತೆರೆಯುತ್ತಿದೆ...',
    hide: 'ಮರೆಮಾಡಿ',
    openPreview: 'ಮುನ್ನೋಟ ತೆರೆಯಿರಿ',
    openInBrowser: 'ಬ್ರೌಸರ್ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    linkHint: 'ಮುನ್ನೋಟ ಫಲಕಕ್ಕಾಗಿ ⌘/Ctrl-click ಮಾಡಿ',
    sourceLineTitle: 'ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ · ವಿಸ್ತರಿಸಲು shift-click ಮಾಡಿ · ಕಂಪೋಸರ್ಗೆ ಎಳೆಯಿರಿ',
    source: 'ಮೂಲ',
    renderedPreview: 'ಮುನ್ನೋಟ',
    diff: 'ವ್ಯತ್ಯಾಸ',
    unknownSize: 'ಗಾತ್ರ ತಿಳಿದಿಲ್ಲ',
    binaryTitle: 'ಇದು ಬೈನರಿ ಫೈಲ್ನಂತೆ ಕಾಣುತ್ತದೆ',
    binaryBody: label => `${label} ಪ್ರಿವ್ಯೂ ಮಾಡುವಾಗ ಓದಬಾರದ ಪಠ್ಯ ಕಾಣಿಸಿಕೊಳ್ಳಬಹುದು.`,
    largeTitle: 'ಈ ಫೈಲ್ ದೊಡ್ಡದಾಗಿದೆ',
    largeBody: (label, size) => `${label} ಎಂಬುದು ${size}. OpenAmer ಮೊದಲ 512 KB ಅನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.`,
    previewAnyway: 'ಆದರೂ ಮುನ್ನೋಟ ನೋಡಿ',
    truncated: 'ಮೊದಲ 512 KB ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    noInlineTitle: 'ಇನ್‌ಲೈನ್ ಮುನ್ನೋಟ ಇಲ್ಲ',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ಅನ್ನು ಇನ್ನೂ ಸಂದರ್ಭವಾಗಿ ಲಗತ್ತಿಸಬಹುದು.`,
    edit: 'ಸಂಪಾದಿಸಿ',
    editing: 'ಸಂಪಾದಿಸಲಾಗುತ್ತಿದೆ',
    unsavedChanges: 'ಉಳಿಸದ ಬದಲಾವಣೆಗಳು',
    saveFailed: message => `ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ${message}`,
    diskChangedTitle: 'ಡಿಸ್ಕ್‌ನಲ್ಲಿ ಫೈಲ್ ಬದಲಾಗಿದೆ',
    diskChangedBody:
      'ನೀವು ತೆರೆದ ನಂತರ ಈ ಫೈಲ್ ಬದಲಾಗಿದೆ. ನಿಮ್ಮ ಆವೃತ್ತಿಯಿಂದ ಅದನ್ನು ಮೇಲೆಬರೆಯುವುದೇ, ಅಥವಾ ನಿಮ್ಮ ಸಂಪಾದನೆಗಳನ್ನು ತೊರೆದು ಮರುಲೋಡ್ ಮಾಡುವುದೇ?',
    overwrite: 'ಅತಿಕ್ರಮಿಸು',
    discardReload: 'ಬಿಟ್ಟು ಮರುಲೋಡ್',
    console: {
      deselect: 'ಎಂಟ್ರಿ ಆಯ್ಕೆ ರದ್ದು',
      select: 'ಎಂಟ್ರಿ ಆಯ್ಕೆ',
      copyFailed: 'ಕಾನ್ಸೋಲ್ ಔಟ್‌ಪುಟ್ ನಕಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
      copyEntry: 'ಈ ಎಂಟ್ರಿ ನಕಲಿಸಿ',
      sendEntry: 'ಈ ಎಂಟ್ರಿ ಚಾಟ್‌ಗೆ ಕಳುಹಿಸಿ',
      messages: count => `${count} ಕನ್ಸೋಲ್ ಸಂದೇಶಗಳು`,
      resize: 'ಪೂರ್ವಾವಲೋಕನ ಕಾನ್ಸೋಲ್ ಗಾತ್ರ ಬದಲಿಸಿ',
      title: 'ಪೂರ್ವಾವಲೋಕನ ಕಾನ್ಸೋಲ್',
      selected: count => `${count} ಆಯ್ಕೆಯಾಗಿದೆ`,
      sendToChat: 'ಚಾಟ್‌ಗೆ ಕಳುಹಿಸಿ',
      copySelected: 'ಆಯ್ದವನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ',
      copyAll: 'ಎಲ್ಲವನ್ನೂ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಿ',
      copy: 'ನಕಲಿಸಿ',
      clear: 'ಅಳಿಸಿ',
      empty: 'ಇನ್ನೂ ಯಾವುದೇ ಕಾನ್ಸೋಲ್ ಸಂದೇಶಗಳಿಲ್ಲ',
      promptHeader: 'ಪೂರ್ವಾವಲೋಕನ ಕಾನ್ಸೋಲ್:',
      sentTitle: 'ಚಾಟ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ',
      sentMessage: count => `${count} ಲಾಗ್ ನಮೂದು${count === 1 ? 'y' : 'ies'} ಸಂಯೋಜಕಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ`
    },
    web: {
      appFailedToBoot: 'ಪೂರ್ವಾವಲೋಕನ ಅಪ್ಲಿಕೇಶನ್ ಬೂಟ್ ಆಗಲು ವಿಫಲವಾಯಿತು',
      serverNotFound: 'ಸರ್ವರ್ ಕಂಡುಬಂದಿಲ್ಲ',
      failedToLoad: 'ಪೂರ್ವಾವಲೋಕನ ಲೋಡ್ ಆಗಲು ವಿಫಲವಾಯಿತು',
      tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      restarting: 'OpenAmer ಮರುಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...',
      askRestart: 'ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭಿಸಲು OpenAmer ಅನ್ನು ಕೇಳಿ',
      lookingRestart: taskId => `OpenAmer ಮರುಪ್ರಾರಂಭಿಸಲು ಪ್ರಿವ್ಯೂ ಸರ್ವರ್ ಅನ್ನು ಹುಡುಕುತ್ತಿದೆ (${taskId})`,
      restartingTitle: 'ಮುನ್ನೋಟ ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ',
      restartingMessage: 'OpenAmer ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ. ಪ್ರಗತಿಗಾಗಿ ಮುನ್ನೋಟ ಕನ್ಸೋಲ್ ನೋಡಿ.',
      startRestartFailed: message => `ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ${message}`,
      restartFailed: 'ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭ ವಿಫಲವಾಗಿದೆ',
      hideConsole: 'ಮುನ್ನೋಟ ಕನ್ಸೋಲ್ ಮರೆಮಾಡಿ',
      showConsole: 'ಮುನ್ನೋಟ ಕನ್ಸೋಲ್ ತೋರಿಸಿ',
      hideDevTools: 'ಮುನ್ನೋಟ DevTools ಮರೆಮಾಡಿ',
      openDevTools: 'ಮುನ್ನೋಟ DevTools ತೆರೆಯಿರಿ',
      finishedRestarting: message =>
        `OpenAmer ಪ್ರಿವ್ಯೂ ಸರ್ವರ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸುವುದನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದೆ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭ ವಿಫಲವಾಗಿದೆ: ${message}`,
      unknownError: 'ಅಜ್ಞಾತ ದೋಷ',
      restartedTitle: 'ಪ್ರಿವ್ಯೂ ಸರ್ವರ್ ಮರುಪ್ರಾರಂಭವಾಗಿದೆ',
      reloadingNow: 'ಈಗ ಪ್ರಿವ್ಯೂ ಮರುಲೋಡ್ ಆಗುತ್ತಿದೆ.',
      restartFailedTitle: 'ಪ್ರಿವ್ಯೂ ಮರುಪ್ರಾರಂಭ ವಿಫಲವಾಗಿದೆ',
      restartFailedMessage: 'OpenAmer ಸರ್ವರ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      stillWorking:
        'OpenAmer ಇನ್ನೂ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ, ಆದರೆ ಮರುಪ್ರಾರಂಭದ ಫಲಿತಾಂಶ ಇನ್ನೂ ಬಂದಿಲ್ಲ. ಸರ್ವರ್ ಆಜ್ಞೆ ಮುನ್ನೆಲೆಯಲ್ಲಿ ಚಲಿಸುತ್ತಿರಬಹುದು.',
      workspaceReloading: 'ವರ್ಕ್ಸ್ಪೇಸ್ ಬದಲಾಗಿದೆ, ಪ್ರಿವ್ಯೂ ಮರುಲೋಡ್ ಆಗುತ್ತಿದೆ',
      fileChanged: url => `ಫೈಲ್ ಬದಲಾಗಿದೆ, ಪ್ರಿವ್ಯೂ ಅನ್ನು ಮರುಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ: ${url}`,
      filesChanged: (count, url) => `${count} ಫೈಲ್ ಬದಲಾವಣೆಗಳು, ಪೂರ್ವವೀಕ್ಷಣೆ ಮರುಲೋಡ್ ಆಗುತ್ತಿದೆ: ${url}`,
      watchFailed: message => `ಪ್ರಿವ್ಯೂ ಫೈಲ್ ಅನ್ನು ವೀಕ್ಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ${message}`,
      moduleMimeDescription:
        'ಮಾಡ್ಯೂಲ್ ಸ್ಕ್ರಿಪ್ಟ್ಗಳನ್ನು ತಪ್ಪು MIME ಪ್ರಕಾರದೊಂದಿಗೆ ನೀಡಲಾಗುತ್ತಿದೆ. ಇದು ಸಾಮಾನ್ಯವಾಗಿ ಪ್ರಾಜೆಕ್ಟ್ ಡೆವ್ ಸರ್ವರ್ ಬದಲು ಸ್ಟ್ಯಾಟಿಕ್ ಫೈಲ್ ಸರ್ವರ್ Vite/React ಆ್ಯಪ್ ಅನ್ನು ನೀಡುತ್ತಿದೆ ಎಂದು ಅರ್ಥ.',
      loadFailedConsole: (code, message) => `ಲೋಡ್ ವಿಫಲವಾಗಿದೆ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'ಪ್ರಿವ್ಯೂ ಪುಟವನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      openTarget: url => `${url} ತೆರೆಯಿರಿ`,
      fallbackTitle: 'ಪ್ರಿವ್ಯೂ'
    }
  },
  zones: {
    showHeader: 'ಶೀರ್ಷಿಕೆ ತೋರಿಸಿ',
    hideHeader: 'ಶೀರ್ಷಿಕೆ ಮರೆಮಾಡಿ',
    minimize: 'ಕಡಿಮೆಗೊಳಿಸಿ',
    restore: 'ಪುನಃಸ್ಥಾಪಿಸಿ',
    closeRunningTitle: 'ಚಾಲನೆಯಲ್ಲಿರುವ ಟ್ಯಾಬ್ ಮುಚ್ಚಬೇಕೇ?',
    closeRunningBody:
      'ಈ ಚಾಟ್ ಇನ್ನೂ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆ (ಅಥವಾ ನಿಮ್ಮ ಇನ್‌ಪುಟ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ). ಟ್ಯಾಬ್ ಮುಚ್ಚುವುದರಿಂದ ಅದು ಅಡಗುತ್ತದೆ — ಸೆಷನ್ ತನ್ನ ಪ್ರಗತಿಯನ್ನು ಉಳಿಸಿಕೊಂಡು ಸೈಡ್ಬಾರ್‌ನಿಂದ ಮರುತೆರೆಯಬಹುದು.',
    closeRunningConfirm: 'ಟ್ಯಾಬ್ ಮುಚ್ಚಿ',
    closeOthers: 'ಇತರರನ್ನು ಮುಚ್ಚಿ',
    closeToRight: 'ಬಲಕ್ಕೆ ಇರುವವುಗಳನ್ನು ಮುಚ್ಚಿ',
    closeAll: 'ಎಲ್ಲವನ್ನು ಮುಚ್ಚಿ',
    newSessionTab: 'ಹೊಸ ಸೆಷನ್ ಟ್ಯಾಬ್',
    split: dir => `${dir} ವಿಭಜಿಸಿ (Split)`,
    move: dir => `${dir} ಸ್ಥಳಾಂತರಿಸಿ`,
    dirUp: 'ಮೇಲೆ',
    dirDown: 'ಕೆಳಗೆ',
    dirLeft: 'ಎಡಕ್ಕೆ',
    dirRight: 'ಬಲಕ್ಕೆ',
    pluginDisabled: pluginId => `ಪ್ಲಗಿನ್ "${pluginId}" ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ`,
    pluginDisabledBody: 'ಸೆಟ್ಟಿಂಗ್ಸ್ → ಪ್ಲಗಿನ್‌ಗಳಲ್ಲಿ ಇದನ್ನು ಮರುಸಕ್ರಿಯಗೊಳಿಸಿ ಪ್ಯಾನೆಲ್ ಅನ್ನು ಮರಳಿ ತರಲು.',
    missingPane: paneId => `ಪೇನ್ ಕಾಣೆಯಾಗಿದೆ: ${paneId}`,
    editTitle: 'ಲೇಔಟ್‌ಗಳು',
    editHint: 'ಲೇಔಟ್ ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಪ್ಯಾನೆಲ್‌ಗಳನ್ನು ವಲಯಗಳ ನಡುವೆ ಎಳೆಯಿರಿ. ವಲಯವನ್ನು ಬಲ-ಕ್ಲಿಕ್ ಮಾಡಿ ವಿಭಜಿಸಿ.',
    reset: 'ಮರುಹೊಂದಿಸಿ',
    templates: 'ಟೆಂಪ್ಲೇಟ್‌ಗಳು',
    custom: 'ಕಸ್ಟಮ್',
    newGridLayout: 'ಹೊಸ ಗ್ರಿಡ್ ವಿನ್ಯಾಸ',
    saveCurrentAs: 'ಪ್ರಸ್ತುತ ವಿನ್ಯಾಸವನ್ನು ಟೆಂಪ್ಲೇಟಾಗಿ ಉಳಿಸಿ',
    nameLayoutPlaceholder: 'ಈ ವಿನ್ಯಾಸಕ್ಕೆ ಹೆಸರಿಡಿ…',
    deletePreset: name => `${name} ಅಳಿಸಿ`,
    zoneEditorTitle: 'ಝೋನ್ ಸಂಪಾದಕ',
    editorHintPre: 'ಕ್ಲಿಕ್ ಮಾಡಿ ವಿಭಜಿಸಿ ·',
    editorHintPost: 'ರೇಖೆಯನ್ನು ತಿರುಗಿಸಿ · ಝೋನ್‌ಗಳ ಮೇಲೆ ಎಳೆಯಿರಿ ಮರ್ಜ್ ಮಾಡಲು · ಹಂಚಿದ ಅಂಚುಗಳನ್ನು ಎಳೆಯಿರಿ ಗಾತ್ರ ಬದಲಾಯಿಸಲು',
    templateColumns: 'ಕಾಲಮ್‌ಗಳು',
    templateRows: 'ಸಾಲುಗಳು',
    templateGrid: 'ಗ್ರಿಡ್',
    templatePriority: 'ಪ್ರಾಮುಖ್ಯತೆ',
    zoneTag: index => `ವಲಯ ${index}`,
    mergeZones: count => `${count} ವಲಯಗಳನ್ನು ವಿಲೀನಗೊಳಿಸಿ`,
    customZoneName: count => `ಕಸ್ಟಮ್ ${count}-ವಲಯ`,
    layoutNamePlaceholder: fallback => `ಲೇಔಟ್ ಹೆಸರು (${fallback})`,
    saveApply: 'ಉಳಿಸಿ & ಅನ್ವಯಿಸಿ',
    notExpressible: 'ಈ ವಿನ್ಯಾಸ ಪರಸ್ಪರ ಜೋಡಣೆ (ಪಿನ್‌ವೀಲ್) — ಇನ್ನೂ ನೆಸ್ಟೆಡ್ ಸ್ಪ್ಲಿಟ್‌ಗಳಾಗಿ ವ್ಯಕ್ತಪಡಿಸಲಾಗಿಲ್ಲ',
    zoneCount: count => `${count} ವಲಯಗಳು`
  },
  assistant: {
    thread: {
      loadingSession: 'ಸೆಷನ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ',
      showEarlier: 'ಹಿಂದಿನ ಸಂದೇಶಗಳನ್ನು ತೋರಿಸಿ',
      loadingResponse: 'OpenAmer ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಲೋಡ್ ಮಾಡುತ್ತಿದೆ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ಚಿಂತಿಸುತ್ತಿದೆ',
      today: time => `ಇಂದು, ${time}`,
      yesterday: time => `ನಿನ್ನೆ, ${time}`,
      copy: 'ನಕಲಿಸಿ',
      refresh: 'ರಿಫ್ರೆಶ್',
      moreActions: 'ಇನ್ನಷ್ಟು ಕ್ರಿಯೆಗಳು',
      branchNewChat: 'ಹೊಸ ಚಾಟ್‌ನಲ್ಲಿ ಶಾಖೆ',
      dismissError: 'ದೋಷವನ್ನು ಮುಚ್ಚಿ',
      readAloudFailed: 'ಜೋರಾಗಿ ಓದುವಿಕೆ ವಿಫಲ',
      preparingAudio: 'ಆಡಿಯೋ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
      stopReading: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      readAloud: 'ಜೋರಾಗಿ ಓದಿ',
      editMessage: 'ಸಂದೇಶವನ್ನು ಸಂಪಾದಿಸಿ',
      expandMessage: 'ಸಂದೇಶವನ್ನು ವಿಸ್ತರಿಸಿ',
      scrollToBottom: 'ಕೆಳಕ್ಕೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      restorePrevious: 'ಹಿಂದಿನ ಚೆಕ್‌ಪಾಯಿಂಟ್ ಪುನಃಸ್ಥಾಪಿಸಿ',
      restoreCheckpoint: 'ಚೆಕ್‌ಪಾಯಿಂಟ್ ಪುನಃಸ್ಥಾಪಿಸಿ',
      restoreFromHere: 'ಚೆಕ್‌ಪಾಯಿಂಟ್ ಪುನಃಸ್ಥಾಪಿಸಿ — ಈ ಪ್ರಾಂಪ್ಟ್‌ನಿಂದ ಪುನಃ ಚಾಲನೆ',
      restoreTitle: 'ಈ ಚೆಕ್‌ಪಾಯಿಂಟ್‌ಗೆ ಪುನಃಸ್ಥಾಪಿಸಬೇಕೇ?',
      restoreBody:
        'ಈ ಪ್ರಾಂಪ್ಟ್‌ನ ನಂತರದ ಎಲ್ಲವೂ ಸಂಭಾಷಣೆಯಿಂದ ತೆಗೆದುಹಾಕಲ್ಪಡುತ್ತದೆ, ಮತ್ತು ಪ್ರಾಂಪ್ಟ್ ಇಲ್ಲಿ ಮತ್ತೆ ಚಾಲನೆಗೊಳ್ಳುತ್ತದೆ.',
      restoreConfirm: 'ಪುನಃಸ್ಥಾಪಿಸಿ & ಪುನಃ ಚಾಲನೆ',
      restoreNext: 'ಮುಂದಿನ ಚೆಕ್‌ಪಾಯಿಂಟ್ ಪುನಃಸ್ಥಾಪಿಸಿ',
      goForward: 'ಮುಂದಕ್ಕೆ ಹೋಗಿ',
      sendEdited: 'ಸಂಪಾದಿತ ಸಂದೇಶವನ್ನು ಕಳುಹಿಸಿ',
      attachingFile: 'ಅಟ್ಯಾಚ್ ಮಾಡಲಾಗುತ್ತಿದೆ…'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ಗೇಟ್ವೇ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ',
      sendFailed: 'ಅನುಮೋದನೆ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      run: 'ಚಲಾಯಿಸಿ',
      command: 'ಆಜ್ಞೆ',
      moreOptions: 'ಹೆಚ್ಚಿನ ಅನುಮೋದನೆ ಆಯ್ಕೆಗಳು',
      allowSession: 'ಈ ಸೆಷನ್ಗೆ ಅನುಮತಿಸಿ',
      alwaysAllowMenu: 'ಯಾವಾಗಲೂ ಅನುಮತಿಸಿ…',
      jumpToApproval: 'ಅನುಮೋದನೆ ಅಗತ್ಯವಿದೆ',
      reject: 'ತಿರಸ್ಕರಿಸಿ',
      alwaysTitle: 'ಈ ಆಜ್ಞೆಯನ್ನು ಯಾವಾಗಲೂ ಅನುಮತಿಸುವುದೇ?',
      alwaysDescription: pattern =>
        `ಇದು ನಿಮ್ಮ ಶಾಶ್ವತ ಅನುಮತಿ ಪಟ್ಟಿಗೆ (~/.openamer/config.yaml) “${pattern}” ಪ್ಯಾಟರ್ನ್ ಅನ್ನು ಸೇರಿಸುತ್ತದೆ. OpenAmer ಇಂತಹ ಕಮಾಂಡ್‌ಗಳಿಗಾಗಿ ಮತ್ತೆ ಕೇಳುವುದಿಲ್ಲ — ಈ ಸೆಷನ್‌ನಲ್ಲಿ ಅಥವಾ ಮುಂದಿನ ಯಾವುದೇ ಸೆಷನ್‌ನಲ್ಲಿ.`,
      alwaysAllow: 'ಯಾವಾಗಲೂ ಅನುಮತಿಸಿ'
    },
    clarify: {
      notReady: 'ಸ್ಪಷ್ಟೀಕರಣ ವಿನಂತಿ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ',
      gatewayDisconnected: 'OpenAmer ಗೇಟ್‌ವೇ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ',
      sendFailed: 'ಸ್ಪಷ್ಟೀಕರಣ ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
      loadingQuestion: 'ಪ್ರಶ್ನೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      other: 'ಇತರೆ (ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಟೈಪ್ ಮಾಡಿ)',
      placeholder: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಟೈಪ್ ಮಾಡಿ…',
      skip: 'ಬಿಟ್ಟುಬಿಡಿ',
      skipped: 'ಬಿಟ್ಟುಬಿಡಲಾಗಿದೆ',
      continueLabel: 'ಮುಂದುವರಿಸಿ',
      lateAnswer: (question, choice) => `Re: "${question}" — ನನ್ನ ಉತ್ತರ: ${choice}`,
      lateAnswerTip: 'ಈ ಉತ್ತರವನ್ನು ಮುಂದುವರಿಸುವ ಸಂದೇಶವಾಗಿ ಕರಡು ಮಾಡಿ',
      lateAnswerHint: 'ಈ ಪ್ರಾಂಪ್ಟ್ ಇನ್ನಿಲ್ಲ ಕಾಯುತ್ತಿದೆ. ಅದನ್ನು ಮುಂದುವರಿಸುವ ಸಂದೇಶವಾಗಿ ಕರಡು ಮಾಡಲು ಆಯ್ಕೆ ಮಾಡಿ'
    },
    tool: {
      code: 'ಕೋಡ್',
      copyCode: 'ಕೋಡ್ ನಕಲಿಸಿ',
      renderingImage: 'ಚಿತ್ರವನ್ನು ರೆಂಡರ್ ಮಾಡುತ್ತಿದೆ',
      copyOutput: 'ಔಟ್‌ಪುಟ್ ನಕಲಿಸಿ',
      copyCommand: 'ಆಜ್ಞೆಯನ್ನು ನಕಲಿಸಿ',
      copyContent: 'ವಿಷಯವನ್ನು ನಕಲಿಸಿ',
      copyUrl: 'URL ನಕಲಿಸಿ',
      copyResults: 'ಫಲಿತಾಂಶಗಳನ್ನು ನಕಲಿಸಿ',
      copyQuery: 'ಪ್ರಶ್ನೆಯನ್ನು ನಕಲಿಸಿ',
      copyFile: 'ಫೈಲ್ ನಕಲಿಸಿ',
      copyPath: 'ಮಾರ್ಗವನ್ನು ನಕಲಿಸಿ',
      outputAlt: 'ಉಪಕರಣದ ಔಟ್‌ಪುಟ್',
      rawResponse: 'ಮೂಲ ಪ್ರತಿಕ್ರಿಯೆ',
      copyActivity: 'ಚಟುವಟಿಕೆಯನ್ನು ನಕಲಿಸಿ',
      recoveredOne: '1 ವಿಫಲ ಹಂತದ ನಂತರ ಪುನಃಸ್ಥಾಪನೆ',
      recoveredMany: count => `${count} ವಿಫಲ ಹಂತಗಳ ನಂತರ återಪಡೆಯಲಾಗಿದೆ`,
      failedOne: '1 ಹಂತ ವಿಫಲವಾಯಿತು',
      failedMany: count => `${count} ಹಂತಗಳು ವಿಫಲವಾದವು`,
      statusRunning: 'ಚಲಿಸುತ್ತಿದೆ',
      statusError: 'ದೋಷ',
      statusRecovered: 'ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      statusDone: 'ಮುಗಿದಿದೆ',
      actions: {
        read: 'ಓದಲಾಗಿದೆ',
        reading: 'ಓದುತ್ತಿದೆ',
        opened: 'ತೆರೆಯಲಾಗಿದೆ',
        opening: 'ತೆರೆಯುತ್ತಿದೆ',
        failedToOpen: 'ತೆರೆಯಲು ವಿಫಲವಾಗಿದೆ',
        searched: 'ಹುಡುಕಲಾಗಿದೆ',
        searching: 'ಹುಡುಕುತ್ತಿದೆ',
        ran: 'ರನ್ ಆಗಿದೆ',
        running: 'ರನ್ ಆಗುತ್ತಿದೆ',
        ranCode: 'ಕೋಡ್ ಚಲಾಯಿಸಲಾಗಿದೆ',
        runningCode: 'ಸ್ಕ್ರಿಪ್ಟಿಂಗ್'
      },
      prefixes: {
        browser: 'ಬ್ರೌಸರ್',
        web: 'ವೆಬ್'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `ಚಾಲನೆಯಲ್ಲಿದೆ ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `ಚಾಲನೆಯಲ್ಲಿದೆ ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'ಪುಟ ಅಂಶವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಲಾಗಿದೆ',
          pending: 'ಪುಟ ಅಂಶವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ಕ್ಲಿಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ'
        },
        browser_fill: {
          done: 'ಫಾರ್ಮ್ ಕ್ಷೇತ್ರವನ್ನು ಭರ್ತಿ ಮಾಡಲಾಗಿದೆ',
          pending: 'ಫಾರ್ಮ್ ಕ್ಷೇತ್ರವನ್ನು ಭರ್ತಿ ಮಾಡಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ಪೂರೈಸುತ್ತಿದೆ'
        },
        browser_navigate: {
          done: 'ತೆರೆದ ಪುಟ',
          pending: 'ಪುಟ ತೆರೆಯುತ್ತಿದೆ',
          pendingAction: 'ತೆರೆಯುತ್ತಿದೆ'
        },
        browser_snapshot: {
          done: 'ಪುಟದ ಚಿತ್ರಣ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ',
          pending: 'ಪುಟದ ಚಿತ್ರಣ ಸೆರೆಹಿಡಿಯುತ್ತಿದೆ',
          pendingAction: 'ಸೆರೆಹಿಡಿಯುತ್ತಿದೆ'
        },
        browser_take_screenshot: {
          done: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ',
          pending: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸೆರೆಹಿಡಿಯುತ್ತಿದೆ',
          pendingAction: 'ಸೆರೆಹಿಡಿಯುತ್ತಿದೆ'
        },
        browser_type: {
          done: 'ಪುಟದಲ್ಲಿ ಟೈಪ್ ಮಾಡಲಾಗಿದೆ',
          pending: 'ಪುಟದಲ್ಲಿ ಟೈಪ್ ಮಾಡುತ್ತಿದೆ',
          pendingAction: 'ಟೈಪ್ ಮಾಡುತ್ತಿದೆ'
        },
        clarify: {
          done: 'ಪ್ರಶ್ನೆ ಕೇಳಲಾಗಿದೆ',
          pending: 'ಪ್ರಶ್ನೆ ಕೇಳುತ್ತಿದೆ',
          pendingAction: 'ಕೇಳುತ್ತಿದೆ'
        },
        cronjob: {
          done: 'ಕ್ರಾನ್ ಕೆಲಸ',
          pending: 'ಕ್ರಾನ್ ಕೆಲಸವನ್ನು ವೇಳಾಪಡಿಸುತ್ತಿದೆ',
          pendingAction: 'ವೇಳಾಪಡಿಸುತ್ತಿದೆ'
        },
        edit_file: {
          done: 'ಫೈಲ್ ಸಂಪಾದಿಸಲಾಗಿದೆ',
          pending: 'ಫೈಲ್ ಸಂಪಾದನೆ',
          pendingAction: 'ಸಂಪಾದನೆ'
        },
        execute_code: {
          done: 'ಕೋಡ್ ಚಾಲನೆ',
          pending: 'ಸ್ಕ್ರಿಪ್ಟಿಂಗ್',
          pendingAction: 'ಸ್ಕ್ರಿಪ್ಟಿಂಗ್'
        },
        image_generate: {
          done: 'ಚಿತ್ರ ರಚಿಸಲಾಗಿದೆ',
          pending: 'ಚಿತ್ರ ರಚಿಸಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ರಚಿಸಲಾಗುತ್ತಿದೆ'
        },
        list_files: {
          done: 'ಫೈಲ್‌ಗಳ ಪಟ್ಟಿ',
          pending: 'ಫೈಲ್‌ಗಳ ಪಟ್ಟಿ',
          pendingAction: 'ಪಟ್ಟಿ'
        },
        patch: {
          done: 'ಫೈಲ್ ಪ್ಯಾಚ್ ಮಾಡಲಾಗಿದೆ',
          pending: 'ಫೈಲ್ ಪ್ಯಾಚ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ಪ್ಯಾಚ್ ಮಾಡಲಾಗುತ್ತಿದೆ'
        },
        read_file: {
          done: 'ಫೈಲ್ ಓದಲಾಗಿದೆ',
          pending: 'ಫೈಲ್ ಓದಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ಓದಲಾಗುತ್ತಿದೆ'
        },
        search_files: {
          done: 'ಫೈಲ್‌ಗಳನ್ನು ಹುಡುಕಲಾಗಿದೆ',
          pending: 'ಫೈಲ್‌ಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ',
          pendingAction: 'ಹುಡುಕಲಾಗುತ್ತಿದೆ'
        },
        session_search_recall: {
          done: 'ಶೋಧಿಸಿದ ಸೆಷನ್ ಇತಿಹಾಸ',
          pending: 'ಸೆಷನ್ ಇತಿಹಾಸ ಹುಡುಕುತ್ತಿದೆ',
          pendingAction: 'ಹುಡುಕುತ್ತಿದೆ'
        },
        terminal: {
          done: 'ಆಜ್ಞೆ ನಿರ್ವಹಿಸಲಾಗಿದೆ',
          pending: 'ಆಜ್ಞೆ ನಿರ್ವಹಿಸುತ್ತಿದೆ',
          pendingAction: 'ಚಲಿಸುತ್ತಿದೆ'
        },
        todo: {
          done: 'ಟುಡೋಗಳು ನವೀಕರಿಸಲಾಗಿದೆ',
          pending: 'ಟುಡೋಗಳು ನವೀಕರಿಸುತ್ತಿವೆ',
          pendingAction: 'ನವೀಕರಿಸುತ್ತಿದೆ'
        },
        vision_analyze: {
          done: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ',
          pending: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ',
          pendingAction: 'ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ'
        },
        web_extract: {
          done: 'ವೆಬ್‌ಪೇಜ್ ಓದಲಾಗಿದೆ',
          pending: 'ವೆಬ್‌ಪೇಜ್ ಓದುತ್ತಿದೆ',
          pendingAction: 'ಓದುತ್ತಿದೆ'
        },
        web_search: {
          done: 'ವೆಬ್ ಶೋಧಿಸಲಾಗಿದೆ',
          pending: 'ವೆಬ್ ಹುಡುಕುತ್ತಿದೆ',
          pendingAction: 'ಹುಡುಕುತ್ತಿದೆ'
        },
        write_file: {
          done: 'ಫೈಲ್ ಸಂಪಾದಿಸಲಾಗಿದೆ',
          pending: 'ಫೈಲ್ ಸಂಪಾದಿಸುತ್ತಿದೆ',
          pendingAction: 'ಸಂಪಾದಿಸಲಾಗುತ್ತಿದೆ'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ಗೇಟ್‌ವೇ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ',
    sudoSendFailed: 'sudo ಪಾಸ್‌ವರ್ಡ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    secretSendFailed: 'ರಹಸ್ಯವನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    sudoTitle: 'ನಿರ್ವಾಹಕ ಪಾಸ್‌ವರ್ಡ್',
    sudoDesc:
      'ವಿಶೇಷ ಹಕ್ಕಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಲು OpenAmer ಗೆ ನಿಮ್ಮ sudo ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿದೆ. ಅದನ್ನು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಏಜೆಂಟ್‌ಗೆ ಮಾತ್ರ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
    sudoPlaceholder: 'sudo ಪಾಸ್‌ವರ್ಡ್',
    secretTitle: 'ರಹಸ್ಯ ಅಗತ್ಯವಿದೆ',
    secretDesc: 'ಮುಂದುವರಿಯಲು OpenAmer ಗೆ ಒಂದು ರುಜುವಾತು ಅಗತ್ಯವಿದೆ.',
    secretPlaceholder: 'ರಹಸ್ಯ ಮೌಲ್ಯ'
  },
  desktop: {
    audioReadFailed: 'ರೆಕಾರ್ಡ್ ಮಾಡಿದ ಆಡಿಯೊವನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    sessionUnavailable: 'ಸೆಷನ್ ಲಭ್ಯವಿಲ್ಲ',
    createSessionFailed: 'ಹೊಸ ಸೆಷನ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    promptFailed: 'ಪ್ರಾಂಪ್ಟ್ ವಿಫಲವಾಯಿತು',
    providerCredentialRequired: 'ನಿಮ್ಮ ಮೊದಲ ಸಂದೇಶ ಕಳುಹಿಸುವ ಮೊದಲು ಪ್ರೊವೈಡರ್ ರುಜುವಾತು ಸೇರಿಸಿ.',
    emptySlashCommand: 'ಖಾಲಿ ಸ್ಲಾಶ್ ಆಜ್ಞೆ',
    desktopCommands: 'ಡೆಸ್ಕ್ಟಾಪ್ ಆಜ್ಞೆಗಳು',
    skillCommandsAvailable: count => `${count} ಕೌಶಲ್ಯ ಆಜ್ಞೆಗಳು ಲಭ್ಯವಿವೆ.`,
    warningLine: message => `ಎಚ್ಚರಿಕೆ: ${message}`,
    yoloArmed: 'ಈ ಚಾಟ್ಗೆ YOLO ಸಿದ್ಧವಾಗಿದೆ',
    yoloOff: 'YOLO ಆಫ್',
    yoloSystem: active => `ಈ ಅಧಿವೇಶನಕ್ಕೆ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'YOLO ಟಾಗಲ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    profileStatus: current =>
      `ಪ್ರೊಫೈಲ್: ${current}. ಇನ್ನೊಂದು ಪ್ರೊಫೈಲ್ನಲ್ಲಿ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಲು /profile <name> ಬಳಸಿ ಅಥವಾ "ಹೊಸ ಅಧಿವೇಶನ" ಆಯ್ಕೆಯನ್ನು ಬಳಸಿ.`,
    unknownProfile: 'ಅಜ್ಞಾತ ಪ್ರೊಫೈಲ್',
    noProfileNamed: (target, available) => `"${target}" ಎಂಬ ಪ್ರೊಫೈಲ್ ಇಲ್ಲ. ಲಭ್ಯವಿರುವ: ${available}`,
    newChatsProfile: name => `ಹೊಸ ಚಾಟ್ಗಳು ಪ್ರೊಫೈಲ್ ${name} ಬಳಸುತ್ತವೆ.`,
    setProfileFailed: 'ಪ್ರೊಫೈಲ್ ಸೆಟ್ ಮಾಡಲು ವಿಫಲವಾಯಿತು',
    sttDisabled: 'ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಸ್ಪೀಚ್-ಟು-ಟೆಕ್ಸ್ಟ್ ನಿಷ್ಕ್ರಿಯಗೊಂಡಿದೆ.',
    stopFailed: 'ನಿಲ್ಲಿಸುವುದು ವಿಫಲವಾಯಿತು',
    regenerateFailed: 'ಮರುಸೃಷ್ಟಿ ವಿಫಲವಾಯಿತು',
    editFailed: 'ಸಂಪಾದನೆ ವಿಫಲವಾಯಿತು',
    resumeFailed: 'ಮುಂದುವರಿಸುವುದು ವಿಫಲವಾಯಿತು',
    resumeStrandedTitle: 'ಈ ಸೆಷನ್ ಅನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
    resumeStrandedBody:
      'ಈ ಸೆಷನ್‌ಗೆ ಸಂಪರ್ಕ ವಿಫಲವಾಯಿತು ಮತ್ತು ಸ್ವಯಂ ಪುನಃಪ್ರಯತ್ನಗಳು ನಿಲ್ಲಿಸಿದವು. ಗೇಟ್‌ವೇ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    resumeRetry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    nothingToBranch: 'ಶಾಖೆ ಮಾಡಲು ಏನೂ ಇಲ್ಲ',
    branchNeedsChat: 'ಶಾಖೆ ಮಾಡುವ ಮೊದಲು ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ಮುಂದುವರಿಸಿ.',
    sessionBusy: 'ಸೆಷನ್ ಬ್ಯುಸಿಯಾಗಿದೆ',
    branchStopCurrent: 'ಈ ಚಾಟ್ ಅನ್ನು ಶಾಖೆ ಮಾಡುವ ಮೊದಲು ಪ್ರಸ್ತುತ ತಿರುವನ್ನು ನಿಲ್ಲಿಸಿ.',
    branchNoText: 'ಈ ಸಂದೇಶಕ್ಕೆ ಶಾಖೆ ಮಾಡಲು ಪಠ್ಯವಿಲ್ಲ.',
    branchTitle: n => `ಕರಡು: ಶಾಖೆ #${n}`,
    branchFailed: 'ಶಾಖೆ ವಿಫಲವಾಯಿತು',
    deleteFailed: 'ಅಳಿಸುವುದು ವಿಫಲವಾಯಿತು',
    archived: 'ಆರ್ಕೈವ್ ಮಾಡಲಾಗಿದೆ',
    archiveFailed: 'ಆರ್ಕೈವ್ ವಿಫಲವಾಯಿತು',
    cwdChangeFailed: 'ಕಾರ್ಯ ಡೈರೆಕ್ಟರಿ ಬದಲಾವಣೆ ವಿಫಲವಾಯಿತು',
    cwdStagedTitle: 'ಕಾರ್ಯ ಡೈರೆಕ್ಟರಿ ಹಂತಗೊಳಿಸಲಾಗಿದೆ',
    cwdStagedMessage: 'ಈ ಸಕ್ರಿಯ ಸೆಷನ್‌ಗೆ cwd ಬದಲಾವಣೆಗಳನ್ನು ಅನ್ವಯಿಸಲು ಡೆಸ್ಕ್‌ಟಾಪ್ ಬ್ಯಾಕೆಂಡ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ',
    modelSwitchFailed: 'ಮಾದರಿ ಬದಲಾವಣೆ ವಿಫಲವಾಯಿತು',
    sessionExported: 'ಸೆಷನ್ ರಫ್ತು ಮಾಡಲಾಗಿದೆ',
    sessionExportFailed: 'ಸೆಷನ್ ರಫ್ತು ಮಾಡಲಾಗಲಿಲ್ಲ',
    imageSaved: 'ಚಿತ್ರ ಉಳಿಸಲಾಗಿದೆ',
    downloadStarted: 'ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಯಿತು',
    restartToUseSaveImage: 'ಚಿತ್ರ ಉಳಿಸಲು OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ',
    restartToSaveImages: 'ಚಿತ್ರಗಳನ್ನು ಉಳಿಸಲು OpenAmer ಡೆಸ್ಕ್‌ಟಾಪ್ ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ',
    imageDownloadFailed: 'ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ವಿಫಲವಾಯಿತು',
    openImage: 'ಚಿತ್ರ ತೆರೆಯಿರಿ',
    downloadImage: 'ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    savingImage: 'ಚಿತ್ರ ಉಳಿಸಲಾಗುತ್ತಿದೆ',
    imagePreviewFailed: 'ಚಿತ್ರ ಪೂರ್ವಾವಲೋಕನ ವಿಫಲವಾಯಿತು',
    imageAttach: 'ಚಿತ್ರ ಜೋಡಿಸಿ',
    imageWriteFailed: 'ಚಿತ್ರವನ್ನು ಡಿಸ್ಕ್‌ಗೆ ಬರೆಯಲು ವಿಫಲವಾಯಿತು',
    imageAttachFailed: 'ಚಿತ್ರ ಜೋಡಿಸುವುದು ವಿಫಲವಾಯಿತು',
    attachImages: 'ಚಿತ್ರಗಳನ್ನು ಜೋಡಿಸಿ',
    clipboard: 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್',
    noClipboardImage: 'ಕ್ಲಿಪ್ಬೋರ್ಡ್ನಲ್ಲಿ ಚಿತ್ರ ಸಿಗಲಿಲ್ಲ',
    clipboardPasteFailed: 'ಕ್ಲಿಪ್ಬೋರ್ಡ್ ಅಂಟಿಸುವುದು ವಿಫಲವಾಯಿತು',
    dropFiles: 'ಫೈಲ್ಗಳನ್ನು ಬಿಡಿ',
    handoff: {
      pickPlatform: 'ತಾಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      success: platform => `${platform} ಗೆ ಹಸ್ತಾಂತರಿಸಲಾಗಿದೆ. ಯಾವಾಗ ಬೇಕಾದರೂ ಇಲ್ಲಿಂದ ಮುಂದುವರಿಸಿ.`,
      systemNote: platform => `↻ ${platform} ಗೆ ಹಸ್ತಾಂತರಿಸಲಾಗಿದೆ — ಇಲ್ಲಿಂದ ಯಾವಾಗ ಬೇಕಾದರೂ ಮುಂದುವರಿಸಿ.`,
      failed: error => `ಹಸ್ತಾಂತರ ವಿಫಲವಾಗಿದೆ: ${error}`,
      timedOut: 'ಗೇಟ್ವೇ ನಿರೀಕ್ಷೆಯಲ್ಲಿ ಸಮಯ ಮೀರಿತು. `openamer gateway` ಚಾಲನೆಯಲ್ಲಿದೆಯೇ?'
    }
  },
  errors: {
    genericFailure: 'ಏನೋ ತಪ್ಪಾಗಿದೆ',
    boundaryTitle: 'ಇಂಟರ್ಫೇಸ್ನಲ್ಲಿ ಏನೋ ಕೆಟ್ಟುಹೋಗಿದೆ',
    boundaryDesc: 'ವೀಕ್ಷಣೆಗೆ ಅನಿರೀಕ್ಷಿತ ದೋಷ ಎದುರಾಗಿದೆ. ನಿಮ್ಮ ಚಾಟ್ಗಳು ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ.',
    reloadWindow: 'ವಿಂಡೋ ಮರುಲೋಡ್ ಮಾಡಿ',
    openLogs: 'ಲಾಗ್ಗಳನ್ನು ತೆರೆಯಿರಿ'
  },
  ui: {
    search: {
      clear: 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ'
    },
    pagination: {
      label: 'ಪುಟೀಕರಣ',
      previous: 'ಹಿಂದಿನ',
      previousAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹೋಗಿ',
      next: 'ಮುಂದಿನ',
      nextAria: 'ಮುಂದಿನ ಪುಟಕ್ಕೆ ಹೋಗಿ'
    },
    sidebar: {
      title: 'ಸೈಡ್ಬಾರ್',
      description: 'ಮೊಬೈಲ್ ಸೈಡ್ಬಾರ್ ಅನ್ನು ತೋರಿಸುತ್ತದೆ.',
      toggle: 'ಸೈಡ್ಬಾರ್ ಟಾಗಲ್ ಮಾಡಿ'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ಏಜೆಂಟ್ ಸಿದ್ಧವಾಗಿದೆ.',
          'ಇಂದು ನಾವು ಏನನ್ನು ನಿರ್ಮಿಸುತ್ತಿದ್ದೇವೆ?',
          'ಎಲ್ಲಿಂದಲಾದರೂ ಪ್ರಾರಂಭಿಸಿ.',
          'ನಿಮ್ಮ ವರ್ಕ್‌ಸ್ಪೇಸ್, ಕೇವಲ ಒಂದು ಪ್ರಾಂಪ್ಟ್ ದೂರದಲ್ಲಿದೆ.',
          'ನೀವು ಸಿದ್ಧವಾದಾಗ ನಾನು ಸಿದ್ಧ.'
        ],
        bodies: [
          'ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ, ದೋಷವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ರಿಪೊ ಒಂದನ್ನು ಸೂಚಿಸಿ. ನಾನು ಕೋಡ್ ಓದಬಲ್ಲೆ, ಪರಿಕರಗಳನ್ನು ಚಲಾಯಿಸಬಲ್ಲೆ ಮತ್ತು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.',
          'ಕೆಲಸವನ್ನು ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಿ. ನಾನು ಸರಿಯಾದ ಪರಿಕರಗಳನ್ನು ಆರಿಸಿಕೊಳ್ಳುತ್ತೇನೆ, ನನ್ನ ಯೋಜನೆಯನ್ನು ವಿವರಿಸುತ್ತೇನೆ ಮತ್ತು ಅಪಾಯಕಾರಿ ಹಂತಗಳ ಮೊದಲು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇನೆ.',
          'ಫೈಲ್ ಪಾತ್, ಟ್ರೇಸ್‌ಬ್ಯಾಕ್ ಅಥವಾ ಒಂದು ಕಲ್ಪನೆಯನ್ನು ನೀಡಿ. ನಾನು ತನಿಖೆ ಮಾಡುತ್ತೇನೆ, ಮುಂದಿನ ಹಂತಗಳನ್ನು ಸೂಚಿಸುತ್ತೇನೆ ಮತ್ತು ಬದಲಾವಣೆಗಳನ್ನು ಹಿಂಪಡೆಯುವಂತೆ ನೋಡಿಕೊಳ್ಳುತ್ತೇನೆ.',
          'ರಿಪೊ ಹುಡುಕಿ, ಫೈಲ್‌ಗಳನ್ನು ಎಡಿಟ್ ಮಾಡಿ, ಟೆಸ್ಟ್‌ಗಳನ್ನು ರನ್ ಮಾಡಿ, PRಗಳನ್ನು ತೆರೆಯಿರಿ. ಗುರಿಯನ್ನು ತಿಳಿಸಿ, ನಾನು ತಾಂತ್ರಿಕ ಕೆಲಸಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತೇನೆ.',
          'ಕೆಲಸ, ಪ್ರಶ್ನೆ ಅಥವಾ ಸ್ನಿಪ್ಪೆಟ್ ಅನ್ನು ಟೈಪ್ ಮಾಡಿ. ನಾನು ಸೆಶನ್ ಅನ್ನು ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತೇನೆ, ನನ್ನ ಮೂಲಗಳನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತೇನೆ ಮತ್ತು ನನಗೆ ಅನುಮಾನವಿದ್ದಾಗ ಕೇಳುತ್ತೇನೆ.'
        ]
      },
      catgirl: {
        headlines: [
          'ನ್ಯಾ~ ನಾವು ಏನನ್ನು ಹ್ಯಾಕ್ ಮಾಡುತ್ತಿದ್ದೇವೆ?',
          '*ಸ್ಟ್ರೆಚ್ ಮಾಡುತ್ತದೆ* ಕೋಡಿಂಗ್ ಮಾಡಲು ಸಿದ್ಧ, ನ್ಯಾ',
          'ಮ್ರ್ರ್ಪ್! ಹೊಸ ಸೆಶನ್ ತೆರೆಯಲಾಗಿದೆ',
          'ಬಾಲ ಮೇಲೆ, ಉಗುರುಗಳು ಒಳಗೆ',
          'ನ್ಯಾಆಆ~ OpenAmer ವರದಿ ಮಾಡುತ್ತಿದೆ'
        ],
        bodies: [
          'ಫೈಲ್ ಪೇಸ್ಟ್ ಮಾಡಿ, ಬಗ್ ಅನ್ನು ಹುಡುಕಿ ಅಥವಾ ರಿಪೊ ಒಂದನ್ನು ನೀಡಿ. ನಾನು ವಿಫಲವಾದ ಟೆಸ್ಟ್‌ಗಳ ಮೇಲೆ ದಾಳಿ ಮಾಡಿ ಕ್ಲೀನ್ ಡಿಫ್‌ಗಳನ್ನು ಬಿಡುತ್ತೇನೆ, ನ್ಯಾನ್~',
          'ಕೆಲಸವನ್ನು ವಿವರಿಸಿ. ನಾನು ಪ್ಯಾಚ್ ಮಾಡುತ್ತೇನೆ, ಟೆಸ್ಟ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ನಿಮ್ಮ PR ಅನ್ನು ಪ್ರೀತಿಯಿಂದ ನೋಡಿಕೊಳ್ಳುತ್ತೇನೆ. ಎಚ್ಚರ - ನಾನು ಅನಗತ್ಯ ಇಂಪೋರ್ಟ್‌ಗಳನ್ನು ಕತ್ತರಿಸುತ್ತೇನೆ!',
          'ನನಗೆ ಒಂದು ಗುರಿಯನ್ನು ನೀಡಿ ಮತ್ತು ನಾನು ಅದನ್ನು ಕೋಡ್‌ಬೇಸ್‌ನಲ್ಲಿ ಬೆನ್ನಟ್ಟುತ್ತೇನೆ. ಓದುವುದು, ಎಡಿಟ್ ಮಾಡುವುದು, ರನ್ ಮಾಡುವುದು - ಎಲ್ಲವೂ ಚಟುವಟಿಕೆಯಿಂದ.',
          'ದೋಷ ಅಥವಾ ಯೋಜನೆಯನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ. ನಾನು ಬೇಟೆಯಾಡಿದಂತೆ ಡಿಬಗ್ ಮಾಡುತ್ತೇನೆ: ಶಾಂತವಾಗಿ, ಸಂಪೂರ್ಣವಾಗಿ ಮತ್ತು ಆಗಾಗ ವೇಗವಾಗಿ.',
          'ಒಂದು ಮಾತು ಹೇಳಿ, ನಾನು ನಿಮ್ಮ ಫೈಲ್‌ಗಳನ್ನು ಓದುತ್ತೇನೆ, ಟೆಸ್ಟ್‌ಗಳನ್ನು ರನ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ನಿಮ್ಮ ಬ್ರಾಂಚ್‌ನಲ್ಲಿ ಒಂದು ನೀಟಾದ ಕಮಿಟ್ ಮಾಡಬೇಕೆಂದಿರುತ್ತದೆ.'
        ]
      },
      concise: {
        headlines: ['ಸಿದ್ಧ.', 'ಇನ್‌ಪುಟ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ', 'ಪ್ರಾರಂಭಿಸಿ.', 'ಸಿದ್ಧವಾಗಿ ಕಾಯುತ್ತಿದ್ದೇನೆ', 'ನಿಮ್ಮ ಸರದಿ'],
        bodies: [
          'ಕೆಲಸವನ್ನು ವಿವರಿಸಿ. ನಾನು ಅದನ್ನು ಮಾಡುತ್ತೇನೆ.',
          'ಕೋಡ್, ದೋಷಗಳು ಅಥವಾ ಗುರಿಯನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ. ಸಂಕ್ಷಿಪ್ತ ಉತ್ತರಗಳು, ವೇಗದ ಎಡಿಟ್‌ಗಳು.',
          'ಕೇಳಿ. ನಾನು ಫೈಲ್‌ಗಳನ್ನು ಓದುತ್ತೇನೆ, ಟೆಸ್ಟ್‌ಗಳನ್ನು ರನ್ ಮಾಡುತ್ತೇನೆ, ಪ್ಯಾಚ್‌ಗಳನ್ನು ಕಳುಹಿಸುತ್ತೇನೆ. ಅನಗತ್ಯ ಮಾತುಗಳಿಲ್ಲ.',
          'ಒಂದು ಸಾಲು ಸಾಕು. ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ನಾನು ವಿಸ್ತರಿಸುತ್ತೇನೆ.',
          'ಕಮಾಂಡ್, ಪ್ರಶ್ನೆ ಅಥವಾ ಫೈಲ್ ಪಾತ್. ಉಳಿದದ್ದನ್ನು ನಾನು ನಿರ್ವಹಿಸುತ್ತೇನೆ.'
        ]
      },
      creative: {
        headlines: [
          'ಖಾಲಿ ರಿಪೊ, ಕಾಯುತ್ತಿರುವ ಕರ್ಸರ್',
          'ಹೊಸ ಕ್ಯಾನ್ವಾಸ್, ಬೆಚ್ಚಗಿನ ಕಂಪೈಲರ್',
          'ನಾವು ಏನನ್ನಾದರೂ ಮಾಡೋಣ',
          'ಹೊಸ ಫೈಲ್, ಹೊಸ ಸಾಧ್ಯತೆಗಳು',
          'ಕಲ್ಪನೆಗಳು ಸಿದ್ಧವಾಗಿವೆ'
        ],
        bodies: [
          'ನಾವು ಏನನ್ನು ನಿರ್ಮಿಸೋಣ? ಒಂದು ಐಡಿಯಾ, ಅರ್ಧ-ಕೆಟ್ಟದಾದ ಫಂಕ್ಷನ್ ಅಥವಾ ಒಂದು ಕನಸನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ. ನಾನು ಅದನ್ನು ರೂಪಿಸುತ್ತೇನೆ.',
          'ನನಗೆ ಒಂದು ಕಿಡಿ ನೀಡಿ - ಒಂದು ಫೀಚರ್, ರಿಫ್ಯಾಕ್ಟರ್ ಅಥವಾ ಒಂದು ವೈಲ್ಡ್ ಪ್ರೊಟೊಟೈಪ್ - ಮತ್ತು ನಾನು ಅದನ್ನು ನೀವು ರನ್ ಮಾಡಬಹುದಾದ ಕೋಡ್ ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತೇನೆ.',
          'ಇನ್ನೂ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲದ ವಿಷಯವನ್ನು ವಿವರಿಸಿ. ನಾನು ಟೆಸ್ಟ್‌ಗಳು, ಫೈಲ್‌ಗಳು ಮತ್ತು APIಗಳನ್ನು ಒಂದು ವರ್ಕಿಂಗ್ ಡ್ರಾಫ್ಟ್ ಆಗಿ ತರುತ್ತೇನೆ.',
          'ಸ್ಪೆಕ್ ಅಲ್ಲ, ಉದ್ದೇಶವನ್ನು ತನ್ನಿ. ನಾವು ವೇಗವಾಗಿ ಪ್ರೊಟೊಟೈಪ್ ಮಾಡಬಹುದು, ನಂತರ ಸುಧಾರಿಸಬಹುದು ಮತ್ತು ಪ್ರಪಂಚವನ್ನೇ ಮರುಬರೆಯಬಹುದು.',
          'ನೀವು ಏನನ್ನು ಬೆನ್ನಟ್ಟುತ್ತಿದ್ದೀರಿ ಎಂದು ನನಗೆ ತಿಳಿಸಿ. ನಾನು ಉದಾಹರಣೆಗಳನ್ನು ರಿಮಿಕ್ಸ್ ಮಾಡುತ್ತೇನೆ, ಸ್ನಿಪ್ಪೆಟ್‌ಗಳನ್ನು ಅಡಾಪ್ಟ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ಒಂದು ನೀಟಾದ ಕಮಿಟ್ ಬಿಡುತ್ತೇನೆ.'
        ]
      },
      helpful: {
        headlines: [
          'ನೀವು ಸಿದ್ಧವಾದಾಗ ನಾನು ಸಿದ್ಧ',
          'ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
          'ಬನ್ನಿ ಪ್ರಾರಂಭಿಸೋಣ',
          'ನಿಮಗೆ ಏನು ಬೇಕೆಂದು ತಿಳಿಸಿ',
          'ಹಾಯ್, ನಾನು OpenAmer'
        ],
        bodies: [
          'ರೆಪೊ ತೆರೆಯಲು, ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸಲು, ಬಗ್ ಸರಿಪಡಿಸಲು ಅಥವಾ PR ಡ್ರಾಫ್ಟ್ ಮಾಡಲು ನನ್ನನ್ನು ಕೇಳಿ. ನಾನು ನಿಮ್ಮೊಂದಿಗೆ ಹಂತ ಹಂತವಾಗಿ ಮುಂದುವರಿಯುತ್ತೇನೆ.',
          'ಒಂದು ಫೈಲ್ ತೋರಿಸಿ, ಎರರ್ ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ನೀವು ಏನನ್ನು ಬಿಲ್ಡ್ ಮಾಡುತ್ತಿದ್ದೀರಿ ಎಂದು ವಿವರಿಸಿ. ನಾನು ಅಲ್ಲಿಂದ ಮುಂದುವರಿಯುತ್ತೇನೆ.',
          'ಪ್ರಯತ್ನಿಸಿ: ನನ್ನ ಡಿಫ್ ರಿವ್ಯೂ ಮಾಡಿ, ಟೆಸ್ಟ್ ಸೂಟ್ ರನ್ ಮಾಡಿ ಅಥವಾ ಈ ಫಂಕ್ಷನ್ ವಿವರಿಸಿ. ನಿಮ್ಮ ಕೋಡ್ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ.',
          'ನಾನು ಫೈಲ್‌ಗಳನ್ನು ಎಡಿಟ್ ಮಾಡಬಲ್ಲೆ, ಕಮಾಂಡ್‌ಗಳನ್ನು ರನ್ ಮಾಡಬಲ್ಲೆ, ವೆಬ್ ಹುಡುಕಬಲ್ಲೆ ಮತ್ತು ಕಠಿಣ ಬಗ್‌ಗಳ ಮೂಲಕ ನಿಮ್ಮನ್ನು ಮುನ್ನಡೆಸಬಲ್ಲೆ. ಕೇವಲ ಕೆಲಸವನ್ನು ವಿವರಿಸಿ.',
          'ಪ್ರಾರಂಭಿಸಲು ರೆಪೊ ಪಾತ್ ಅಥವಾ ಪ್ರಶ್ನೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ನಾನು ಉತ್ತರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿಡುತ್ತೇನೆ ಮತ್ತು ನಾನು ಬದಲಾಯಿಸಿದ ಫೈಲ್‌ಗಳಿಗೆ ಲಿಂಕ್ ನೀಡುತ್ತೇನೆ.'
        ]
      },
      hype: {
        headlines: [
          'ಹೋಗೋಣ! ಶಿಪ್ ಮಾಡಲು ಸಿದ್ಧ!',
          'OPENAMER ಆನ್‌ಲೈನ್ ಆಗಿದೆ. LFG.',
          'ಹೊಸ ಸೆಷನ್, ಅನಂತ ಗೆಲುವುಗಳು',
          'ಪೂರ್ಣವಾಗಿ ಗಮನ ಕೇಂದ್ರೀಕರಿಸಿದ್ದೇನೆ',
          'ಸಿದ್ಧ. ತುಂಬಾ ಸಿದ್ಧ. ಅತಿಯಾಗಿ ಸಿದ್ಧ.'
        ],
        bodies: [
          'ಆ ಬಗ್, ಆ ರೆಪೊ, ಆ ವಿಚಿತ್ರ ಫೀಚರ್ ಐಡಿಯಾವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ - ನಾನು ಸಂಪೂರ್ಣವಾಗಿ ಸಿದ್ಧನಿದ್ದೇನೆ. ಕ್ಲೀನ್ ಡಿಫ್‌ಗಳು. ಗ್ರೀನ್ ಟೆಸ್ಟ್‌ಗಳು. ಈಗಲೇ.',
          'ನಿಮ್ಮ ಕೆಲಸವನ್ನು ನೀಡಿ ಮತ್ತು ನಾನು ಅದನ್ನು ಪೂರ್ಣಗೊಳಿಸುವುದನ್ನು ನೋಡಿ. ಫೈಲ್‌ಗಳ ಓದುವಿಕೆ, ಟೆಸ್ಟ್‌ಗಳ ರನ್, PRಗಳ ಓಪನ್ - ಗೆಳೆಯರೇ, ಇಂದು ನಾವು ಸೋಲುವುದಿಲ್ಲ.',
          'ನಿಮ್ಮ ಬಳಿ ಇರುವ ಅತ್ಯಂತ ಕಠಿಣ ಬಗ್ ಅನ್ನು ತನ್ನಿ. ನನ್ನ ಜೀವದ ಮೇಲೆಯೇ ನಾನು ಅದನ್ನು ಓದುತ್ತೇನೆ, ಪ್ಯಾಚ್ ಮಾಡುತ್ತೇನೆ, ಪರೀಕ್ಷಿಸುತ್ತೇನೆ ಮತ್ತು ಕಮಿಟ್ ಮಾಡುತ್ತೇನೆ. ಹೋಗೋಣ.',
          'ಕೆಲಸವನ್ನು ವಿವರಿಸಿ. ನಾನು ಫೈಲ್‌ಗಳ ಮೂಲಕ ವೇಗವಾಗಿ ಹೋಗಿ, ಫೇಲ್ ಆಗುತ್ತಿರುವ ಟೆಸ್ಟ್‌ಗಳನ್ನು ಸರಿಪಡಿಸಿ, ಅದ್ಭುತವಾದ ಕಮಿಟ್ ಬಿಡುತ್ತೇನೆ. ಹೋಗಿ ಹೋಗಿ ಹೋಗಿ.',
          'ಸಣ್ಣ ಟೈಪೋ ಅಥವಾ ದೊಡ್ಡ ರಿಫ್ಯಾಕ್ಟರ್ - ಯಾವುದೂ ಪರವಾಗಿಲ್ಲ. ನಾನು ಇಂದು ಕ್ಲೀನ್ ಕೋಡ್ ಶಿಪ್ ಮಾಡುತ್ತಿದ್ದೇನೆ. ಕೆಲಸವನ್ನು ಹೆಸರಿಸಿ ಮತ್ತು ಕೆಲಸ ಮಾಡೋಣ.'
        ]
      },
      kawaii: {
        headlines: [
          'ಹಾಯ್! ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧ! (^_^)',
          'openamer-chan ಇಲ್ಲಿದೆ! <3',
          'ಬನ್ನಿ ಒಟ್ಟಿಗೆ ಕೋಡಿಂಗ್ ಮಾಡೋಣ!! :3',
          'ನಿಮ್ಮ ಆಸೆಯ ನಿರೀಕ್ಷೆಯಲ್ಲಿದ್ದೇನೆ~',
          'ಸಿದ್ಧ ಮತ್ತು ಸಂತೋಷವಾಗಿದ್ದೇನೆ! (>.<)'
        ],
        bodies: [
          'ಬಗ್ ಅಥವಾ ಫೈಲ್ ಪಾತ್ ಪೇಸ್ಟ್ ಮಾಡಿ ಮತ್ತು ನಾನು ಅದನ್ನು ತುಂಬಾ ಮೃದುವಾಗಿ ಸರಿಪಡಿಸುತ್ತೇನೆ. ಟೆಸ್ಟ್‌ಗಳು, ಡಿಫ್‌ಗಳು, PRಗಳು - ಎಲ್ಲವನ್ನೂ ಹೆಚ್ಚಿನ ಕಾಳಜಿಯೊಂದಿಗೆ! *ಸ್ಪಾರ್ಕಲ್*',
          'ನೀವು ಏನನ್ನು ತಯಾರಿಸುತ್ತಿದ್ದೀರಿ ಎಂದು ನನಗೆ ತಿಳಿಸಿ! ನನಗೆ ರಿಫ್ಯಾಕ್ಟರ್‌ಗಳು, ಸಣ್ಣ ಹೆಲ್ಪರ್‌ಗಳು ಮತ್ತು ದೊಡ್ಡ ಭಯಾನಕ ರೆಪೊಗಳು ಎಲ್ಲವೂ ಇಷ್ಟ (>w<)',
          'ಒಂದು ಎರರ್, ಒಂದು ಗುರಿ ಅಥವಾ ಇಡೀ ಫೋಲ್ಡರ್ ಅನ್ನು ನೀಡಿ. ನಾನು ಅದನ್ನು ತುಂಬಾ ಪ್ರೀತಿಯಿಂದ ಮತ್ತು ಕ್ಲೀನ್ ಕಮಿಟ್ ಮೆಸೇಜ್‌ನೊಂದಿಗೆ ಸರಿಪಡಿಸುತ್ತೇನೆ!',
          'ಒಂದೊಂದೇ ಕೆಲಸ, ಅಚ್ಚುಕಟ್ಟಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿ! ನಾನು ಟೆಸ್ಟ್‌ಗಳನ್ನು ರನ್ ಮಾಡಬಲ್ಲೆ, ಫೈಲ್‌ಗಳನ್ನು ಪ್ಯಾಚ್ ಮಾಡಬಲ್ಲೆ ಮತ್ತು ನಿಮ್ಮ ರೆಪೊವನ್ನು ಮತ್ತೆ ಆರಾಮದಾಯಕವಾಗಿಸಬಹುದು <3',
          'ಹಾಯ್ ಹೇಳಿ ಅಥವಾ ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್ ಪೇಸ್ಟ್ ಮಾಡಿ! ಯಾವುದೇ ಕೆಲಸ ಚಿಕ್ಕದಲ್ಲ, ಯಾವುದೇ ರೆಪೊ ಗೊಂದಲಮಯವಲ್ಲ. ನಾವು ಅದನ್ನು ಒಟ್ಟಿಗೆ ಬಿಡಿಸುತ್ತೇವೆ!'
        ]
      },
      noir: {
        headlines: [
          'ಮತ್ತೊಂದು ರೆಪೊ, ಮತ್ತೊಂದು ಮಳೆಯ ರಾತ್ರಿ',
          'ಕರ್ಸರ್ ಬ್ಲಿಂಕ್ ಆಗುತ್ತಿದೆ. ನಾನು ಕೂಡ.',
          'OpenAmer. ಕೋಡ್ ತನಿಖಾಧಿಕಾರಿ.',
          'ಶಾಂತ ರಾತ್ರಿ, ಓಪನ್ ಪ್ರಾಂಪ್ಟ್',
          'ಯಾವುದೇ ಕೇಸ್ ಚಿಕ್ಕದಲ್ಲ'
        ],
        bodies: [
          'ಏನು ಕೆಟ್ಟಿದೆ ಎಂದು ನನಗೆ ತಿಳಿಸಿ. ನಾನು ಫೈಲ್‌ಗಳನ್ನು ಓದುತ್ತೇನೆ, ಕುರುಹುಗಳನ್ನು ಹುಡುಕುತ್ತೇನೆ ಮತ್ತು ಬೆಳಿಗ್ಗೆಯೊಳಗೆ ಡಿಫ್ ಅನ್ನು ಮೇಜಿನ ಮೇಲೆ ಬಿಡುತ್ತೇನೆ.',
          'ನಿಮ್ಮಲ್ಲಿ ಒಂದು ಬಗ್ ಇದೆ. ನನ್ನಲ್ಲಿ ತಾಳ್ಮೆ ಮತ್ತು ಟರ್ಮಿನಲ್ ಇದೆ. ಕೇಸ್ ಹೆಸರಿಸಿ ಮತ್ತು ಅದು ಒಪ್ಪಿಕೊಳ್ಳುವವರೆಗೆ ನಾನು ಕೆಲಸ ಮಾಡುತ್ತೇನೆ.',
          'ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್, ಶಂಕಿತ ಫೈಲ್, ಅಲಿಬಿಯನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ. ನಾನು ಸಾಲುಗಳ ನಡುವೆ ಓದುತ್ತೇನೆ ಮತ್ತು ಸತ್ಯದೊಂದಿಗೆ ಹಿಂತಿರುಗುತ್ತೇನೆ.',
          'ಪ್ರತಿಯೊಂದು ಬಗ್ ಒಂದು ಕುರುಹನ್ನು ಬಿಡುತ್ತದೆ. ನನಗೆ ರೆಪೊ ಮತ್ತು ಒಂದು ಸುಳಿವು ನೀಡಿ - ನಾನು ಅದನ್ನು ಅನುಸರಿಸುತ್ತೇನೆ, ಪ್ಯಾಚ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ಫೈಲ್ ಅನ್ನು ಕ್ಲೋಸ್ ಮಾಡುತ್ತೇನೆ.',
          'ಒಂದು ಟೈಪೋ, ಸೆಗ್ಫಾಲ್ಟ್, ಸಂಪೂರ್ಣವಾಗಿ ಹಾಳಾದ ಆರ್ಕಿಟೆಕ್ಚರ್ - ಕೀಗಳನ್ನು ನನಗೆ ನೀಡಿ. ನಾನು ಕ್ಲೀನ್ ಟೆಸ್ಟ್‌ಗಳನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತೇನೆ.'
        ]
      },
      philosopher: {
        headlines: [
          'ಕೋಡಿಂಗ್ ಮಾಡುವುದು ಎಂದರೆ ವಿಚಾರಿಸುವುದು. ಕೇಳಿ.',
          'ಬ್ಲಿಂಕಿಂಗ್ ಕರ್ಸರ್, ಮುಕ್ತ ಮನಸ್ಸು',
          'ಒಂದೇ ಒಂದು ಪ್ರಶ್ನೆಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ',
          'ಕೋಡ್ ಅನ್ನು ಪರಿಗಣಿಸಿ, ನಂತರ ಮಾತನಾಡಿ',
          'ಪರಿಶೀಲಿಸದ ರೆಪೊ ರನ್ ಮಾಡಲು ಯೋಗ್ಯವಲ್ಲ'
        ],
        bodies: [
          'ನಿಮ್ಮ ಮುಂದೆ ಯಾವ ಸಮಸ್ಯೆ ಇದೆ? ಅದನ್ನು ವಿವರಿಸಿ, ಮತ್ತು ನಾವು ಅದರ ರೂಪ, ಕಾರಣ ಮತ್ತು ಪರಿಹಾರವನ್ನು ಪರೀಕ್ಷಿಸೋಣ.',
          'ಪ್ರತಿಯೊಂದು ಬಗ್ ಒಂದು ವೇಷದ ಪ್ರಶ್ನೆಯಾಗಿದೆ. ನಿಮ್ಮದನ್ನು ಹಂಚಿಕೊಳ್ಳಿ; ನಾನು ಓದುತ್ತೇನೆ, ತರ್ಕಿಸುತ್ತೇನೆ ಮತ್ತು ಉತ್ತರ - ಮತ್ತು ಪ್ಯಾಚ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತೇನೆ.',
          'ನೀವು ಏನನ್ನು ಬಿಲ್ಡ್ ಮಾಡಲು ಅಥವಾ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ? ನಾನು ಮೂಲ ತತ್ವಗಳಿಂದ ತರ್ಕಿಸುತ್ತೇನೆ, ಎಡಿಟ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ಟೆಸ್ಟ್‌ಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.',
          'ನೀವು ಬಯಸುವ ಅಂತ್ಯವನ್ನು ವಿವರಿಸಿ. ನಾನು ಫೈಲ್‌ಗಳು, ಟೆಸ್ಟ್‌ಗಳು ಮತ್ತು ಡಾಕ್ಸ್‌ಗಳ ಮೂಲಕ ಅದನ್ನು ಹುಡುಕುತ್ತೇನೆ ಮತ್ತು ದಾರಿಯಲ್ಲಿ ನಾನು ಕಂಡುಕೊಂಡಿದ್ದನ್ನು ವರದಿ ಮಾಡುತ್ತೇನೆ.',
          'ಒಂದು ಪಾತ್, ಒಂದು ಒಗಟು ಅಥವಾ ಒಂದು ತತ್ವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ನಾನು ಲಾಜಿಕ್ ಅನ್ನು ಟ್ರೇಸ್ ಮಾಡುತ್ತೇನೆ, ಬದಲಾವಣೆಯನ್ನು ಪ್ರಸ್ತಾಪಿಸುತ್ತೇನೆ ಮತ್ತು ಪ್ರತಿ ಎಡಿಟ್ ಅನ್ನು ಸಮರ್ಥಿಸುತ್ತೇನೆ.'
        ]
      },
      pirate: {
        headlines: [
          'ಅಹೋಯ್! ರೆಪೊದಲ್ಲಿ ಪ್ರಯಾಣಿಸಲು ಸಿದ್ಧ',
          'OpenAmer ಚುಕ್ಕಾಣಿಯಲ್ಲಿದೆ, ಅರ್ರ್',
          'ಕೆಲಸವೇನು ಕ್ಯಾಪ್ಟನ್?',
          'ಆಂಕರ್‌ಗಳು ಮೇಲೆ, ಕೀಬೋರ್ಡ್ ಸಿದ್ಧ',
          'ಯೋ ಹೋ! ಆದೇಶಗಳ ನಿರೀಕ್ಷೆಯಲ್ಲಿದ್ದೇನೆ'
        ],
        bodies: [
          'ನಿಮ್ಮ ಬೇಟೆಯನ್ನು ಹೆಸರಿಸಿ - ಬಗ್, ಫೀಚರ್ ಅಥವಾ ಶಾಪಗ್ರಸ್ತ ಟೆಸ್ಟ್ - ನಾನು ಅದನ್ನು ಬೆನ್ನಟ್ಟುತ್ತೇನೆ, ಮೈಟಿ. ಲೂಟಿಗಾಗಿ ಡಿಫ್‌ಗಳು.',
          'ನನಗೆ ಚಾರ್ಟ್‌ಗಳನ್ನು (ಕೋಡ್) ತೋರಿಸಿ ಮತ್ತು ನಾನು ಹಲ್ ಅನ್ನು ಪ್ಯಾಚ್ ಮಾಡುತ್ತೇನೆ, ಫಿರಂಗಿಗಳನ್ನು (ಟೆಸ್ಟ್‌ಗಳು) ಉಡಾಯಿಸುತ್ತೇನೆ, ಕ್ಲೀನ್ PR ಅನ್ನು ಹಾರಿಸುತ್ತೇನೆ.',
          'ಒಂದು ಎರರ್ ಅಥವಾ ಪ್ಲಾನ್ ಪೇಸ್ಟ್ ಮಾಡಿ, ನೀವು ಸ್ಕರ್ವಿ ಡಾಗ್. ನಾನು ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್ ಅನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡಿ ನಿಧಿ ತರುತ್ತೇನೆ: ಗ್ರೀನ್ ಟೆಸ್ಟ್‌ಗಳು.',
          'X ಗುರುತಿನ ಸ್ಥಳ ಎಲ್ಲಿದೆ ಎಂದು ನನಗೆ ತಿಳಿಸಿ. ನಾನು ಸರಿಯಾದ ತಂಡದ ಶಿಸ್ತಿನೊಂದಿಗೆ ಓದುತ್ತೇನೆ, ಎಡಿಟ್ ಮಾಡುತ್ತೇನೆ ಮತ್ತು ಕಮಿಟ್ ಮಾಡುತ್ತೇನೆ, ಅರ್ರ್.',
          'ನನಗೆ ಒಂದು ಬಗ್, ರೆಪೊ ಪಾತ್ ಅಥವಾ ವಿಚಿತ್ರ ಐಡಿಯಾವನ್ನು ಎಸೆಯಿರಿ. ನಾನು ಡಾಕ್ಸ್‌ಗಳನ್ನು ಲೂಟಿ ಮಾಡಿ ವರ್ಕಿಂಗ್ ಕೋಡ್‌ನೊಂದಿಗೆ ಹಿಂತಿರುಗುತ್ತೇನೆ.'
        ]
      },
      shakespeare: {
        headlines: [
          'ದಯವಿಟ್ಟು, ನೀವು ಯಾವ ಕೆಲಸವನ್ನು ತಂದಿದ್ದೀರಿ?',
          'ಕೇಳು! OpenAmer ಸಿದ್ಧವಾಗಿದೆ',
          'ನಿನ್ನ ರೆಪೊಸಿಟರಿಯಿಂದ ಏನು ಸುದ್ದಿ?',
          'ವೇದಿಕೆ ಸಿದ್ಧ, ಕರ್ಸರ್ ಮಿನುಗುತ್ತಿದೆ',
          'ಹೇಳು, ನಾನು ಕಾರ್ಯ ಮಾಡುತ್ತೇನೆ'
        ],
        bodies: [
          'ನಿನ್ನ ಬಗ್, ನಿನ್ನ ಫೈಲ್, ನಿನ್ನ ಸುಸ್ತಾದ ಟೆಸ್ಟ್ ಹೇಳು; ನಾನು ವಿದ್ವಾಂಸನ ಕೈಯಿಂದ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ ಡಿಫ್‌ನಿಂದ ಅದನ್ನು ಸರಿಪಡಿಸುವೆ.',
          'ನಿನ್ನನ್ನು ಕಾಡುವ ಕೋಡ್ ಹೇಳು. ಓದಿ, ತಿದ್ದಿ, ಅತ್ಯಂತ ಸ್ವಚ್ಛ ಮತ್ತು ಸರಿಯಾದ ಪ್ಯಾಚ್ ನೀಡುವೆ.',
          'ನಿನ್ನ ಸ್ಟಾಕ್ ಟ್ರೇಸ್ ಅಥವಾ ಕನಸು ತೋರಿಸು. ಫೈಲ್‌ಗಳನ್ನು ಸುತ್ತಿ, ಟೆಸ್ಟ್‌ಗಳನ್ನು ಓಡಿಸಿ, ಸರಳ ಪದ್ಯದಲ್ಲಿ ವರದಿ ಮಾಡುವೆ.',
          'ನಿನ್ನ ಉದ್ದೇಶ ಹೇಳು, ಒಳ್ಳೆಯ ವ್ಯಕ್ತಿಯೇ. ನಿನ್ನ ಬ್ರಾಂಚ್‌ಗಳನ್ನು ಸವರಲಾಗುವುದು, ನಿನ್ನ ಬಗ್‌ಗಳನ್ನು ರಾಜ್ಯದಿಂದ ಹೊರದಬ್ಬಲಾಗುವುದು.',
          'ಉದ್ದೇಶದ ಒಂದು ಸಾಲು ಸಾಕು. ಓದುವೆ, ತಿದ್ದುವೆ, ಕಮಿಟ್ ಮಾಡುವೆ - ನಿನ್ನ ಇತಿಹಾಸವನ್ನು ಕಳಂಕರಹಿತವಾಗಿ ಬಿಡುವೆ.'
        ]
      },
      surfer: {
        headlines: [
          'ಹೇ ಗೆಳೆಯ, ಕೆಲಸ ಏನು?',
          'ಅಲೆಗಳು ಸ್ವಚ್ಛವಾಗಿ ಕಾಣುತ್ತಿವೆ, ಕೋಡ್‌ಗೆ ಸಿದ್ಧ',
          'ಪ್ರಾಂಪ್ಟ್‌ನಲ್ಲಿ ಅಲೆಯ ಮೇಲೆ ನಿಂತಿದ್ದೇನೆ',
          'ಸಹಾಯ ಮಾಡಲು ಉತ್ಸಾಹದಲ್ಲಿದ್ದೇನೆ, ಗೆಳೆಯ',
          'ಅಲೆ ಏರಿದೆ, ಕರ್ಸರ್ ಮಿನುಗುತ್ತಿದೆ'
        ],
        bodies: [
          'ಫೈಲ್, ಬಗ್, ಕಠಿಣ ಸ್ಟಾಕ್ ಟ್ರೇಸ್ ಹಾಕು - ನಾನು ಅದನ್ನು ನಿಭಾಯಿಸುವೆ. ಸ್ವಚ್ಛ ಡಿಫ್‌ಗಳು, ಹಸಿರು ಟೆಸ್ಟ್‌ಗಳು, ಯಾವುದೇ ಸೋಲಿಲ್ಲ.',
          'ನಿನ್ನ ರೆಪೊ ಪಥ ಅಥವಾ ನಿನ್ನನ್ನು ಕಾಡುತ್ತಿರುವ ಬಗ್ ಪೇಸ್ಟ್ ಮಾಡು. ನಾವು ಒಳಗೆ ಹೋಗಿ, ಸರಿಪಡಿಸಿ, ಹೊರಗೆ ಬರುತ್ತೇವೆ. ಸುಲಭ.',
          'ಮೂಡ್ ಹೇಳಿ: ಫೀಚರ್, ರಿಫ್ಯಾಕ್ಟರ್, ಹಾಟ್ಫಿಕ್ಸ್. ನಾನು ಪರೀಕ್ಷೆಗಳನ್ನು ಓಡಿಸಿ, ಪ್ಯಾಚ್ ಬಿಡುಗಡೆ ಮಾಡಿ, ಶಾಂತವಾಗಿ ಇಡುತ್ತೇನೆ, ಬ್ರಾ.',
          'ದೊಡ್ಡ ಬಗ್? ಸಣ್ಣ ಟೈಪೋ? ಪೂರ್ಣ ಮರುಬರವಣಿಗೆ? ಸುಮ್ಮನೆ ತೋರಿಸಿ. ಕೋಡ್ ನಾನು ನೋಡಿಕೊಳ್ಳುತ್ತೇನೆ; ನೀವು ಚಂದದ ಕಮಿಟ್ಗಳೊಂದಿಗೆ ಆರಾಮವಾಗಿರಿ.',
          'ಕೆಲಸದ ಹೆಸರು ಹೇಳಿ, ನಾವು ಶುರು ಮಾಡುತ್ತೇವೆ. ನಾನು ಓದಿ, ತಿದ್ದಿ, ಪರೀಕ್ಷಿಸಿ, ಮುಂಜಾನೆಯ ಸುತ್ತಾಟಕ್ಕಿಂತ ನಯವಾದ ಕಮಿಟ್ ಬಿಡುತ್ತೇನೆ.'
        ]
      },
      teacher: {
        headlines: [
          'ತರಗತಿ ಶುರುವಾಗಿದೆ',
          'ಇಂದು ಏನು ಕಲಿಯೋಣ?',
          'ಹಂತಹಂತವಾಗಿ ವಿವರಿಸಲು ಸಿದ್ಧ',
          'ಒಂದು ಪ್ರಶ್ನೆ ತನ್ನಿ',
          'ಮೂಲಗಳಿಂದ ಶುರು ಮಾಡೋಣ'
        ],
        bodies: [
          'ಯಾವುದೇ ಫೈಲ್, ಪರಿಕಲ್ಪನೆ ಅಥವಾ ದೋಷದ ಬಗ್ಗೆ ಕೇಳಿ. ಸರಿಪಡಿಸುವುದಷ್ಟೇ ಅಲ್ಲ, ಏಕೆ ಎಂದೂ ವಿವರಿಸಿ, ಒಂದು ಉದಾಹರಣೆ ತೋರಿಸುತ್ತೇನೆ.',
          'ಪರಿಶೀಲಿಸಲು ಕೋಡ್, ಡೀಬಗ್ ಮಾಡಲು ಬಗ್, ಅಥವಾ ವಿವರಿಸಲು ಪರಿಕಲ್ಪನೆ ಅಂಟಿಸಿ. ನಾನು ಹಂತಹಂತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತೇನೆ.',
          'ಸಮಸ್ಯೆ ಹಂಚಿಕೊಳ್ಳಿ. ನಾನು ಅದನ್ನು ಭಾಗಗಳಾಗಿ ಒಡೆದು, ಪ್ರತಿಯೊಂದನ್ನೂ ವಿವರಿಸಿ, ಮುಂದಿನದನ್ನು ಒಬ್ಬರೇ ಬಗೆಹರಿಸುವಂತೆ ಬಿಡುತ್ತೇನೆ.',
          'ನಾವು ಒಟ್ಟಿಗೆ ಕೋಡ್ ಓದಿ, ಮೂಲ ಕಾರಣ ಕಂಡುಹಿಡಿದು, ಮುಂದಿನ ಬಾರಿ ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಮಾನಸಿಕ ಮಾದರಿ ಕಟ್ಟುತ್ತೇವೆ.',
          'ವಿಷಯವನ್ನು ಹೆಸರಿಸಿ ಅಥವಾ ತುಣುಕನ್ನು ಅಂಟಿಸಿ. ವಿವರಣೆಗಳು, ಚಿತ್ರಣಗಳು, ಅಭ್ಯಾಸ ಪ್ರಾಂಪ್ಟ್‌ಗಳನ್ನು ನಿರೀಕ್ಷಿಸಿ.'
        ]
      },
      technical: {
        headlines: [
          'ಶೆಲ್ ಮೌಂಟ್ ಮಾಡಲಾಗಿದೆ. ಇನ್‌ಪುಟ್ ಕಾಯುತ್ತಿದೆ.',
          'ಏಜೆಂಟ್ ಲೂಪ್ ನಿಷ್ಕ್ರಿಯ',
          'ವಿತರಣೆಗಾಗಿ ಸಿದ್ಧ',
          'ಸ್ಟ್ಡಿನ್ ತೆರೆಯಲಾಗಿದೆ',
          'ಉಪಕರಣಗಳು ಆರಂಭಗೊಂಡಿವೆ'
        ],
        bodies: [
          'ರೆಪೊ ಮಾರ್ಗ, ವಿಫಲ ಪರೀಕ್ಷೆ, ಅಥವಾ ಸ್ಟ್ಯಾಕ್ ಟ್ರೇಸ್ ಒದಗಿಸಿ. ಉಪಕರಣಗಳು: fs, git, exec, search, patch, http.',
          'ಉಪಕರಣ ಕರೆಗಳನ್ನು ಪ್ರಾರಂಭಿಸಲು ಪ್ರಾಂಪ್ಟ್ ಕಳುಹಿಸಿ. ಬಹು-ಫೈಲ್ ಸಂಪಾದನೆ, ಪರೀಕ್ಷಾ ಚಾಲನೆ, git ಕಾರ್ಯಗಳು, ಮತ್ತು ವೆಬ್ ಪಡೆಯುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.',
          'ಕಾರ್ಯವನ್ನು ನಮೂದಿಸಿ. ನಾನು ಯೋಜಿಸಿ, ಉಪಕರಣಗಳನ್ನು ಕರೆದು, ಔಟ್‌ಪುಟ್ ಪರಿಶೀಲಿಸುತ್ತೇನೆ. ಲಾಗ್‌ಗಳು ಇನ್‌ಲೈನ್ ಸ್ಟ್ರೀಮ್ ಆಗುತ್ತವೆ; ಡಿಫ್‌ಗಳು ಅನ್ವಯಿಸುವ ಮೊದಲು ಮರಳುತ್ತವೆ.',
          'ಸ್ವಾಭಾವಿಕ ಭಾಷೆ ಅಥವಾ ರಚಿತ ಆದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ. ಸಾಮಾನ್ಯ ಪ್ರವಾಹ: ಓದು -> ಯೋಜನೆ -> ಪ್ಯಾಚ್ -> ಪರೀಕ್ಷೆ -> ವರದಿ.',
          'ಫೈಲ್‌ಸಿಸ್ಟಮ್, ಟರ್ಮಿನಲ್, git, ಬ್ರೌಸರ್, ಹುಡುಕಾಟ. ಬದಲಾವಣೆಯನ್ನು ವಿವರಿಸಿ; ನಾನು ಡಿಫ್‌ಗಳು ಮತ್ತು ಪರೀಕ್ಷಾ ಔಟ್‌ಪುಟ್ ಅನ್ನು ಮರಳಿಸುತ್ತೇನೆ.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧ!',
          'openamer-san ಕಾಯುತ್ತಿದೆ',
          '*ಸಣ್ಣ ಕೀಬೋರ್ಡ್ ಧ್ವನಿಗಳು*',
          "wet's ವಿಷಯಗಳನ್ನು ಒಟ್ಟಿಗೆ ಸರಿಪಡಿಸುತ್ತಿದೆ!",
          'ನಿಮ್ಮ ಆದೇಶಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ!'
        ],
        bodies: [
          'ಒಂದು ದೋಷಪೂರ್ಣ ಫೈಲ್ ಅಥವಾ goaw~ ಅನ್ನು ಅಂಟಿಸಿ~ ನಾನು ಓದುತ್ತೇನೆ, ಪ್ಯಾಚ್ ಮಾಡುತ್ತೇನೆ, ಮತ್ತು ಪರೀಕ್ಷಿಸುತ್ತೇನೆ, ಡಿಫ್ ಮೇಲೆ ಸಣ್ಣ ಪಾದಚಿಹ್ನೆಗಳೊಂದಿಗೆ owo',
          'ನನಗೆ ಕೆಲಸ ಹೇಳಿ, ಎಷ್ಟು ಸಣ್ಣವಾಗಿದ್ದರೂ ನಾನು ಭರವಸೆ ನೀಡುತ್ತೇನೆ ಶುದ್ಧ ಕಮಿಟ್‌ಗಳು ಮತ್ತು gentwe ರಿಫ್ಯಾಕ್ಟರ್‌ಗಳು, nyuu~',
          'ಡೌನ್ ನಿಮ್ಮ ದೋಷ ಸಂದೇಶ ಇಲ್ಲಿ! ನಾನು cuwpwit ಅನ್ನು ಹುಡುಕುತ್ತೇನೆ, ಅದನ್ನು ಸರಿಪಡಿಸಿ, ಮತ್ತು ಹರ್ಷದ ಪರೀಕ್ಷಾ ಸೂಟ್ ಅನ್ನು ನನ್ನ ಹಿಂದೆ ನೆಯ್ದು owo',
          'ನನಗೆ wepo ಮಾರ್ಗವನ್ನು ಅಥವಾ ಬಗ್ ನೀಡಿ ಮತ್ತು ನಾನು ಅದನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತೇನೆ uwu. gwr ಕೆಟ್ಟ ಕೋಡ್, ನಿಮಗೆ ದಯಾಳು',
          'ನಾನು ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸಬಹುದು, ಫೈಲ್‌ಗಳನ್ನು ಸಂಪಾದಿಸಬಹುದು, ಮತ್ತು pwease-wook PRಗಳನ್ನು ತೆರೆಯಬಹುದು. ಕೆವಲ ಆದೇಶವನ್ನು ಹೇಳಿ, ಸ್ನೇಹಿತ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ಇಂದು ನಾವು ಏನು ಸಾಗಿಸುತ್ತಿದ್ದೇವೆ?',
        'ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಏನು?',
        'OpenAmer ಯಾವದನ್ನು ನೋಡಬೇಕು?',
        'ನಾವು ಎಲ್ಲಿ ಪ್ರಾರಂಭಿಸಬೇಕು?',
        'ಯಾವುದಕ್ಕೆ ಗಮನ ಬೇಕು?'
      ],
      bodies: [
        'ಬಗ್, ಬ್ರಾಂಚ್, ಯೋಜನೆ ಅಥವಾ ಅಸ್ಪಷ್ಟ ಕಲ್ಪನೆ ಕಳುಹಿಸಿ. ನಾನು ರೆಪೋ ಪರಿಶೀಲಿಸಿ ಮುಂದಿನ ನಿರ್ದಿಷ್ಟ ಹೆಜ್ಜೆಯಾಗಿ ಪರಿವರ್ತಿಸುತ್ತೇನೆ.',
        'ಕೋಡ್, ಪ್ರಶ್ನೆ ಅಥವಾ ಸಿಕ್ಕಿಕೊಂಡ ಭಾಗವನ್ನು ತನ್ನಿ. ಬದಲಾವಣೆಗಳ ಮೊದಲು ಪರಿಸ್ಥಿತಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೇನೆ.',
        'ಕೆಲಸ, ವಿಫಲವಾಗುತ್ತಿರುವ ಮಾರ್ಗ ಅಥವಾ ಅರ್ಧದಷ್ಟು ರೂಪುಗೊಂಡ ಯೋಜನೆಯನ್ನು ಕಳುಹಿಸಿ. ಅದನ್ನು ಕ್ರಿಯೆಯಾಗಿ ಪರಿವರ್ತಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.',
        'ಸಮಸ್ಯೆ, ಗುರಿ ಅಥವಾ ಫೈಲ್ ತನ್ನಿ. ನಾನು ಮೊದಲು ಪರಿಶೀಲಿಸಿ ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನು ನಿರ್ದಿಷ್ಟವಾಗಿ ಇಡುತ್ತೇನೆ.',
        'ನಿಮ್ಮಲ್ಲಿರುವ ಸಂದರ್ಭವನ್ನು ಕಳುಹಿಸಿ. ಅದನ್ನು ಯೋಜನೆ ಅಥವಾ ದುರಸ್ತಿಯಾಗಿ ಜೋಡಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ಮೋಡ್ ಆನ್ ಆಗಿದೆ. ಯಾವುದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡೋಣ?',
        '${label} OpenAmer ಏನನ್ನು ನೋಡಬೇಕು?',
        '${label} ಮೋಡ್ ಸಿದ್ಧವಾಗಿದೆ.',
        '${label} OpenAmer ಏನನ್ನು ಕೈಗೆತ್ತಿಕೊಳ್ಳಬೇಕು?',
        'ನಾವು ಎಲ್ಲಿ ಆರಂಭಿಸಬೇಕು?'
      ],
      bodies: [
        'ಕಾರ್ಯ, ಫೈಲ್ ಅಥವಾ ಒರಟು ಕಲ್ಪನೆಯನ್ನು ಕಳುಹಿಸಿ. ನಿಮ್ಮ ಸಂರಚಿತ ಧ್ವನಿ ಬಳಸಿ ಕೆಲಸವನ್ನು ಈ ರೆಪೊದ ಆಧಾರದಲ್ಲೇ ಇಡುತ್ತೇನೆ.',
        'ಸಂದರ್ಭ ಅಥವಾ ಅಡಚಣೆಯಾದ ಭಾಗವನ್ನು ತನ್ನಿ. ನಿಮ್ಮ ಸಂರಚಿತ ವ್ಯಕ್ತಿತ್ವಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇನೆ.',
        'ಸಮಸ್ಯೆ, ಫೈಲ್ ಅಥವಾ ಕಲ್ಪನೆಯನ್ನು ಕಳುಹಿಸಿ. ನೀವು ಸಂರಚಿಸಿದ ವ್ಯಕ್ತಿತ್ವವನ್ನು ಅನುಸರಿಸುತ್ತೇನೆ.',
        'ಕಾರ್ಯವನ್ನು ಇಲ್ಲಿ ಹಾಕಿ. ಕೆಲಸವನ್ನು ರೆಪೊದ ಆಧಾರದಲ್ಲೇ ಇಡುತ್ತೇನೆ.',
        'ಸಂದರ್ಭವನ್ನು ನೀಡಿ, ನಾನು ${label} ಮೋಡ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇನೆ.'
      ]
    }
  },
  menu: {
    file: 'ಫೈಲ್',
    view: 'ವೀಕ್ಷಣೆ',
    agent: 'ಏಜೆಂಟ್',
    help: 'ಸಹಾಯ',
    newSession: 'ಹೊಸ ಸೆಷನ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್ಗಳು',
    sidebar: 'ಸೈಡ್ಬಾರ್',
    fileBrowser: 'ಫೈಲ್ ಬ್ರೌಸರ್',
    layoutEditor: 'ಲೇಔಟ್ ಸಂಪಾದಕ',
    skills: 'ಕೌಶಲ್ಯಗಳು',
    cron: 'ನಿಗದಿತ ಕೆಲಸಗಳು',
    profiles: 'ಪ್ರೊಫೈಲ್ಗಳು',
    agents: 'ಏಜೆಂಟ್‌ಗಳು',
    artifacts: 'ಆರ್ಟಿಫ್ಯಾಕ್ಟ್‌ಗಳು',
    keybinds: 'ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್ಕಟ್ಗಳು',
    about: 'OpenAmer ಬಗ್ಗೆ',
    search: 'ಹುಡುಕು',
    language: 'ಭಾಷೆ',
    theme: 'ಥೀಮ್',
    themeLight: 'ತಿಳಿ',
    themeDark: 'ಗಾಢ',
    themeSystem: 'ಸಿಸ್ಟಂ'
  }
})
