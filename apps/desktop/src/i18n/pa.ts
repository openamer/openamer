import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// pa — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const pa = defineLocale({
  common: {
    apply: 'ਲਾਗੂ ਕਰੋ',
    back: 'ਵਾਪਸ',
    save: 'ਸੰਭਾਲੋ',
    saving: 'ਸੰਭਾਲ ਰਿਹਾ ਹੈ…',
    cancel: 'ਰੱਦ ਕਰੋ',
    change: 'ਬਦਲੋ',
    choose: 'ਚੁਣੋ',
    clear: 'ਸਾਫ਼ ਕਰੋ',
    close: 'ਬੰਦ ਕਰੋ',
    collapse: 'ਸੰਕੁਚਿਤ ਕਰੋ',
    confirm: 'ਪੁਸ਼ਟੀ ਕਰੋ',
    connect: 'ਜੋੜੋ',
    connecting: 'ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ',
    continue: 'ਜਾਰੀ ਰੱਖੋ',
    copied: 'ਕਾਪੀ ਕੀਤਾ ਗਿਆ',
    copy: 'ਕਾਪੀ ਕਰੋ',
    copyFailed: 'ਕਾਪੀ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ',
    delete: 'ਮਿਟਾਓ',
    docs: 'ਦਸਤਾਵੇਜ਼',
    done: 'ਹੋ ਗਿਆ',
    error: 'ਗਲਤੀ',
    expand: 'ਵਿਸਥਾਰ ਕਰੋ',
    failed: 'ਅਸਫਲ',
    formatJson: 'JSON ਫਾਰਮੈਟ ਕਰੋ',
    free: 'ਮੁਫਤ',
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
    notSet: 'ਸੈਟ ਨਹੀਂ ਕੀਤਾ',
    refresh: 'ਰਿਫਰੈਸ਼ ਕਰੋ',
    remove: 'ਹਟਾਓ',
    replace: 'ਬਦਲੋ',
    retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    run: 'ਚਲਾਓ',
    send: 'ਭੇਜੋ',
    set: 'ਸੈਟ ਕਰੋ',
    skip: 'ਛੱਡ ਦਿਓ',
    update: 'ਅੱਪਡੇਟ ਕਰੋ',
    on: 'ਚਾਲੂ',
    off: 'ਬੰਦ',
    tryHint: term => `“${term}” ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ`
  },
  fileMenu: {
    revealFileManager: 'ਫੋਲਡਰ ਖੋਲ੍ਹੋ ਜਿਸ ਵਿੱਚ ਇਹ ਹੈ',
    revealInSidebar: 'ਫਾਈਲਟ੍ਰੀ ਵਿੱਚ ਦਿਖਾਓ',
    copyPath: 'ਪਾਥ ਕਾਪੀ ਕਰੋ',
    copyRelativePath: 'ਸਾਬੰਧਿਕ ਪਾਥ ਕਾਪੀ ਕਰੋ',
    rename: 'ਨਾਮ ਬਦਲੋ…',
    delete: 'ਮਿਟਾਓ',
    renameTitle: 'ਨਾਮ ਬਦਲੋ',
    renameLabel: 'ਨਵਾਂ ਨਾਮ',
    deleteBody: 'ਇਹ ਟ੍ਰੈਸ਼ ਵਿੱਚ ਭੇਜਿਆ ਜਾਵੇਗਾ — ਤੁਸੀਂ ਉੱਥੋਂ ਇਸਨੂੰ ਮੁੜ ਬਹਾਲ ਕਰ ਸਕਦੇ ਹੋ।',
    pathCopied: 'ਪਾਥ ਕਾਪੀ ਕਰ ਦਿੱਤਾ ਗਿਆ',
    revealFinder: 'Finder ਵਿੱਚ ਦਿਖਾਓ',
    revealExplorer: 'File Explorer ਵਿੱਚ ਦਿਖਾਓ',
    deleteTitle: name => `${name} ਨੂੰ ਮਿਟਾਓ?`
  },
  boot: {
    ready: 'OpenAmer Desktop ਤਿਆਰ ਹੈ',
    steps: {
      connectingGateway: 'ਲਾਈਵ ਡੈਸਕਟਾਪ ਗੇਟਵੇ ਨਾਲ ਜੁੜ ਰਹੇ ਹਾਂ',
      loadingSettings: 'OpenAmer ਸੈਟਿੰਗਾਂ ਲੋਡ ਕਰ ਰਹੇ ਹਾਂ',
      loadingSessions: 'ਹਾਲੀਆ ਸੈਸ਼ਨ ਲੋਡ ਕਰ ਰਹੇ ਹਾਂ',
      startingDesktopConnection: 'ਡੈਸਕਟਾਪ ਕਨੈਕਸ਼ਨ ਸ਼ੁਰੂ ਕਰ ਰਹੇ ਹਾਂ',
      startingOpenAmerDesktop: 'OpenAmer Desktop ਸ਼ੁਰੂ ਕਰ ਰਹੇ ਹਾਂ…'
    },
    errors: {
      backgroundExited: 'OpenAmer ਬੈਕਗ੍ਰਾਊਂਡ ਪ੍ਰੋਸੈਸ ਬੰਦ ਹੋ ਗਿਆ।',
      backgroundExitedDuringStartup: 'OpenAmer ਬੈਕਗ੍ਰਾਊਂਡ ਪ੍ਰੋਸੈਸ ਸ਼ੁਰੂਆਤ ਦੌਰਾਨ ਬੰਦ ਹੋ ਗਿਆ।',
      backendStopped: 'ਬੈਕਐਂਡ ਰੁਕ ਗਿਆ',
      desktopBootFailed: 'ਡੈਸਕਟਾਪ ਬੂਟ ਅਸਫਲ ਰਿਹਾ',
      gatewayConnectionLost: 'ਗੇਟਵੇ ਨਾਲ ਕਨੈਕਸ਼ਨ ਗੁਮਾਊਂ',
      gatewaySignInRequired: 'ਗੇਟਵੇ ਲਈ ਸਾਈਨ-ਇਨ ਲੋੜੀਂ ਹੈ',
      ipcBridgeUnavailable: 'ਡੈਸਕਟਾਪ IPC ਬ੍ਰਿਜ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।'
    },
    failure: {
      title: 'OpenAmer ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ',
      description:
        'ਬੈਕਗ੍ਰਾਊਂਡ ਗੇਟਵੇ ਚਾਲੂ ਨਹੀਂ ਹੋਇਆ। ਹੇਠਾਂ ਦਿੱਤੇ ਕਿਸੇ ਮੁਲਾਮਣਾ ਕਦਮ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਇੱਥੇ ਕੁਝ ਵੀ ਤੁਹਾਡੀਆਂ ਚੈਟਾਂ ਜਾਂ ਸੈਟਿੰਗਾਂ ਨਹੀਂ ਮਿਟਾਉਂਦਾ।',
      remoteTitle: 'ਰਿਮੋਟ ਗੇਟਵੇ ਲਈ ਸਾਈਨ-ਇਨ ਲੋੜੀਂ ਹੈ',
      remoteDescription:
        'ਤੁਹਾਡਾ ਰਿਮੋਟ ਗੇਟਵੇ ਸੈਸ਼ਨ ਮਿਆਦ ਪੁੱਗ ਗਿਆ ਹੈ। ਮੁੜ ਕਨੈਕਟ ਕਰਨ ਲਈ ਦੁਬਾਰਾ ਸਾਈਨ-ਇਨ ਕਰੋ। ਇੱਥੇ ਕੁਝ ਵੀ ਤੁਹਾਡੀਆਂ ਚੈਟਾਂ ਜਾਂ ਸੈਟਿੰਗਾਂ ਨਹੀਂ ਮਿਟਾਉਂਦਾ।',
      retry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      repairInstall: 'ਇੰਸਟਾਲ ਦੀ ਮੁਰੰਮਤ ਕਰੋ',
      useLocalGateway: 'ਲੋਕਲ ਗੇਟਵੇ ਦੀ ਵਰਤੋਂ ਕਰੋ',
      gatewaySettings: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ',
      back: 'ਵਾਪਸ',
      openLogs: 'ਲੌਗ ਖੋਲ੍ਹੋ',
      repairHint: "ਮੁਰੰਮਤ ਇੰਸਟਾਲਰ ਨੂੰ ਮੁੜ ਚਲਾਉਂਦੀ ਹੈ ਅਤੇ ਨਵੇਂ ਕੰਪਿਊਟਰ 'ਤੇ ਕੁਝ ਮਿੰਟ ਲੱਗ ਸਕਦੀ ਹੈ।",
      signOutAndSignIn: 'ਸਾਈਨ ਆਉਟ ਕਰੋ ਅਤੇ ਸਾਈਨ ਇਨ ਕਰੋ',
      remoteFailureHint: "ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਗੇਟਵੇ URL ਅਤੇ ਸਾਈਨ-ਇਨ ਜਾਂਚੋ, ਜਾਂ ਲੋਕਲ ਗੇਟਵੇ 'ਤੇ ਸਵਿੱਚ ਕਰੋ।",
      hideRecentLogs: 'ਹਾਲੀਆ ਲੌਗ ਲੁਕਾਓ',
      showRecentLogs: 'ਹਾਲੀਆ ਲੌਗ ਦਿਖਾਓ',
      signedInTitle: 'ਸਾਈਨ ਇਨ ਹੈ',
      signedInMessage: 'ਰਿਮੋਟ ਗੇਟਵੇ ਨਾਲ ਮੁੜ ਕਨੈਕਟ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ…',
      signInIncompleteTitle: 'ਸਾਈਨ-ਇਨ ਅਧੂਰਾ',
      signInIncompleteMessage: 'ਪ੍ਰਮਾਣੀਕਰਨ ਪੂਰਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਲੌਗਇਨ ਵਿੰਡੋ ਬੰਦ ਹੋ ਗਈ।',
      signInFailed: 'ਸਾਈਨ-ਇਨ ਅਸਫਲ',
      signInToRemoteGateway: 'ਰਿਮੋਟ ਗੇਟਵੇ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ',
      identityProvider: 'ਤੁਹਾਡਾ ਪਛਾਣ ਪ੍ਰਦਾਤਾ',
      remoteSignInHint: signInLabel =>
        `ਸੇਵ ਕੀਤੇ ਰਿਮੋਟ ਬ੍ਰਾਊਜ਼ਰ ਸੈਸ਼ਨ ਤੋਂ ਸਾਈਨ ਆਊਟ ਕਰੋ, ਫਿਰ ${signInLabel} ਖੋਲ੍ਹੋ। ਬੰਡਲ ਕੀਤੇ ਬੈਕਐਂਡ ਵਿੱਚ ਬਦਲਣ ਲਈ ਲੋਕਲ ਗੇਟਵੇ ਦੀ ਵਰਤੋਂ ਕਰੋ।`,
      signInWithProvider: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`
    },
    desktopBootFailedWithMessage: message => `ਡੈਸਕਟਾਪ ਬੂਟ ਫੇਲ ਹੋ ਗਿਆ: ${message}`
  },
  notifications: {
    region: 'ਸੂਚਨਾਵਾਂ',
    hide: 'ਲੁਕਾਓ',
    show: 'ਦਿਖਾਓ',
    clearAll: 'ਸਭ ਸਾਫ਼ ਕਰੋ',
    dismiss: 'ਸੂਚਨਾ ਖਾਰਜ ਕਰੋ',
    details: 'ਵੇਰਵੇ',
    copyDetail: 'ਵੇਰਵਾ ਕਾਪੀ ਕਰੋ',
    copyDetailFailed: 'ਸੂਚਨਾ ਦਾ ਵੇਰਵਾ ਕਾਪੀ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ',
    backendOutOfDateTitle: 'ਬੈਕਐਂਡ ਪਿੱਛਾ ਹੈ',
    backendOutOfDateMessage:
      'ਤੁਹਾਡਾ OpenAmer ਬੈਕਐਂਡ ਇਸ ਡੈਸਕਟਾਪ ਬਿਲਡ ਤੋਂ ਪੁਰਾਣਾ ਹੈ ਅਤੇ ਠੀਕ ਤਰੀਕੇ ਨਾਲ ਕੰਮ ਨਹੀਂ ਕਰ ਸਕਦਾ। ਸੁਮੇਲਣ ਲਈ ਅੱਪਡੇਟ ਕਰੋ।',
    installMethodUnsupportedTitle: 'ਅਸਮਰਥ ਇੰਸਟਾਲ ਵਿਧੀ',
    updateOpenAmer: 'OpenAmer ਅੱਪਡੇਟ ਕਰੋ',
    updateReadyTitle: 'ਅੱਪਡੇਟ ਤਿਆਰ ਹੈ',
    seeWhatsNew: 'ਨਵਾਂ ਕੀ ਹੈ ਵੇਖੋ',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ਨੂੰ ELEVENLABS_API_KEY ਚਾਹੀਦਾ ਹੈ।',
      elevenLabsRejectedKey: 'ElevenLabs ਨੇ API ਕੀ ਠੁਕਰਾਈ (401)।',
      gatewayAuthFailed: 'ਗੇਟਵੇ ਪ੍ਰਮਾਣੀਕਰਨ ਅਸਫਲ ਹੋਇਆ — ਆਪਣੀ API_SERVER_KEY ਜਾਂਚੋ।',
      methodNotAllowed:
        'ਡੈਸਕਟਾਪ ਬੈਕਐਂਡ ਨੇ ਉਹ ਬੇਨਤੀ ਠੁਕਰਾਈ (405 ਵਿਧੀ ਜਾਇਜ਼ ਨਹੀਂ)। OpenAmer ਡੈਸਕਟਾਪ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      microphonePermission: 'ਮਾਈਕ੍ਰੋਫੋਨ ਦੀ ਇਜਾਜ਼ਤ ਠੁਕਰਾਈ ਗਈ।',
      openaiRejectedApiKey: 'OpenAI ਨੇ API ਕੀ ਠੁਕਰਾਈ।',
      openaiTtsNeedsKey: 'OpenAI TTS ਨੂੰ VOICE_TOOLS_OPENAI_KEY ਜਾਂ OPENAI_API_KEY ਦੀ ਲੋੜ ਹੈ।',
      openaiRejectedApiKeyWithStatus: status => `OpenAI ਨੇ API ਕੀ ਨੂੰ ਰੱਦ ਕਰ ਦਿੱਤਾ (${status} invalid_api_key)।`
    },
    voice: {
      transcriptionUnavailable: 'ਵੋਇਸ ਟ੍ਰਾਨਸਕ੍ਰਿਪਸ਼ਨ ਅਜੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      tryRecordingAgain: 'ਦੁਬਾਰਾ ਰਿਕਾਰਡਿੰਗ ਕਰੋ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      unavailable: 'ਵੋਇਸ ਉਪਲਬਧ ਨਹੀਂ',
      configureSpeechToText: 'ਆਵਾਜ਼ ਮੋਡ ਵਰਤਣ ਲਈ ਸਪੀਚ-ਟੂ-ਟੈਕਸਟ ਕੌਂਫਿਗਰ ਕਰੋ।',
      couldNotStartSession: 'ਆਵਾਜ਼ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ',
      microphoneAccessDenied: 'ਮਾਈਕ੍ਰੋਫੋਨ ਪਹੁੰਚ ਠੁਕਰਾਈ ਗਈ।',
      microphoneConstraintsUnsupported: 'ਇਹ ਡਿਵਾਈਸ ਮਾਈਕ੍ਰੋਫੋਨ ਸ਼ੁਰੂਆਤੀਆਂ ਦੀ ਸਹਿਯੋਗਤਾ ਨਹੀਂ ਕਰਦਾ।',
      microphoneFailed: 'ਮਾਈਕ੍ਰੋਫੋਨ ਅਸਫਲ ਰਿਹਾ',
      microphoneInUse: 'ਮਾਈਕ੍ਰੋਫੋਨ ਪਹਿਲਾਂ ਹੀ ਕਿਸੇ ਹੋਰ ਐਪ ਵੱਲੋਂ ਵਰਤੀਆ ਜਾ ਰਿਹਾ ਹੈ।',
      microphonePermissionDenied: 'ਮਾਈਕ੍ਰੋਫੋਨ ਦੀ ਇਜਾਜ਼ਤ ਠੁਕਰਾਈ ਗਈ।',
      microphoneStartFailed: 'ਮਾਈਕ੍ਰੋਫੋਨ ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ।',
      microphoneUnsupported: 'ਇਹ ਰੰਟਾਈਮ ਮਾਈਕ੍ਰੋਫੋਨ ਰਿਕਾਰਡਿੰਗ ਦੀ ਸਹਿਯੋਗਤਾ ਨਹੀਂ ਕਰਦਾ।',
      noMicrophone: 'ਕੋਈ ਮਾਈਕ੍ਰੋਫੋਨ ਨਹੀਂ ਮਿਲਿਆ।',
      noSpeechDetected: 'ਕੋਈ ਬੋਲ ਨਹੀਂ ਮਿਲੀ',
      playbackFailed: 'ਆਵਾਜ਼ ਪਲੇਬੈਕ ਅਸਫਲ ਰਿਹਾ',
      recordingFailed: 'ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ ਅਸਫਲ ਰਿਹੀ',
      transcriptionFailed: 'ਆਵਾਜ਼ ਟ੍ਰਾਨਸਕ੍ਰਿਪਸ਼ਨ ਅਸਫਲ ਰਿਹੀ'
    },
    native: {
      approvalTitle: 'ਮਨਜ਼ੂਰੀ ਲੋੜੀਂਦੀ ਹੈ',
      approveAction: 'ਮਨਜ਼ੂਰ ਕਰੋ',
      rejectAction: 'ਠੁਕਰਾਓ',
      inputTitle: 'ਇਨਪੁੱਟ ਲੋੜੀਂਦੀ ਹੈ',
      inputBody: 'OpenAmer ਤੁਹਾਡੇ ਜਵਾਬ ਦੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹੈ।',
      turnDoneTitle: 'OpenAmer ਪੂਰਾ ਹੋਇਆ',
      turnDoneBody: 'ਜਵਾਬ ਤਿਆਰ ਹੈ।',
      turnErrorTitle: 'ਟਰਨ ਅਸਫਲ ਰਹੀ',
      backgroundDoneTitle: 'ਬੈਕਗ੍ਰਾਊਂਡ ਕਾਰਜ ਪੂਰਾ ਹੋਇਆ',
      backgroundFailedTitle: 'ਬੈਕਗ੍ਰਾਊਂਡ ਕਾਰਜ ਅਸਫਲ ਰਹਾ',
      creditsTitle: 'ਕ੍ਰੈਡਿਟਾਂ'
    },
    more: count => `${count} ਹੋਰ ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} ਨਵੀਆਂ ਤਬਦੀਲੀਆਂ${count === 1 ? '' : 's'} ਉਪਲਬਧ ਹਨ।`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer ਕ੍ਰੈਡਿਟਾਂ ਖਤਮ ਹਨ',
    fallbackMessage: 'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ ਕ੍ਰੈਡਿਟਾਂ ਖਤਮ ਹਨ। ਜਾਰੀ ਰੱਖਣ ਲਈ ਕ੍ਰੈਡਿਟਾਂ ਜੋੜੋ।',
    openBilling: 'ਬਿਲਿੰਗ ਖੋਲ੍ਹੋ',
    addCredits: 'ਕ੍ਰੈਡਿਟਾਂ ਜੋੜੋ',
    dismiss: 'ਖਾਰਜ ਕਰੋ',
    titleProvider: provider => `ਕ੍ਰੈਡਿਟਸ ਖਤਮ ਹੋ ਗਏ — ${provider}`
  },
  titlebar: {
    hideSidebar: 'ਸਾਈਡਬਾਰ ਲੁਕਾਓ',
    showSidebar: 'ਸਾਈਡਬਾਰ ਦਿਖਾਓ',
    search: 'ਖੋਜੋ',
    searchTitle: 'ਸੈਸ਼ਨ, ਵਿਊ ਅਤੇ ਕਿਰਿਆਵਾਂ ਖੋਜੋ',
    swapSidebarSides: 'ਸਾਈਡਬਾਰ ਦੀਆਂ ਪਾਸੇਆਂ ਨੂੰ ਬਦਲੋ',
    swapSidebarSidesTitle: 'ਸੈਸ਼ਨ ਅਤੇ ਫਾਈਲ ਬ੍ਰਾਊਜ਼ਰ ਦੀਆਂ ਪਾਸੇਆਂ ਨੂੰ ਬਦਲੋ',
    hideRightSidebar: 'ਸੱਜੇ ਸਾਈਡਬਾਰ ਲੁਕਾਓ',
    showRightSidebar: 'ਸੱਜੇ ਸਾਈਡਬਾਰ ਦਿਖਾਓ',
    muteHaptics: 'ਹੈਪਟਿਕਸ ਮਿਟਾਓ',
    unmuteHaptics: 'ਹੈਪਟਿਕਸ ਮੁੜ ਚਾਲੂ ਕਰੋ',
    openSettings: 'ਸੈਟਿੰਗਾਂ ਖੋਲ੍ਹੋ',
    openStarmap: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼ ਖੋਲ੍ਹੋ',
    openKeybinds: 'ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
    layoutEditor: 'ਲੇਆਉਟ ਐਡੀਟਰ',
    layoutEditorTitle: 'ਲੇਆਉਟ ਐਡੀਟਰ — ⌘-ਕਲਿੱਕ ਲੇਆਉਟ ਰੀਸੈੱਟ ਕਰਦਾ ਹੈ',
    minimize: 'ਛੋਟਾ ਕਰੋ',
    maximize: 'ਵੱਡਾ ਕਰੋ',
    closeWindow: 'ਬੰਦ ਕਰੋ'
  },
  keybinds: {
    title: 'ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
    search: 'ਸ਼ਾਰਟਕੱਟ ਖੋਜੋ…',
    rebind: 'ਬਾਈਂਡ ਬਦਲੋ',
    reset: "ਡਿਫੌਲਟ 'ਤੇ ਰੀਸੈੱਟ ਕਰੋ",
    resetAll: 'ਸਭ ਰੀਸੈੱਟ ਕਰੋ',
    pressKey: 'ਕੋਈ ਕੁੱਕੜ ਦਬਾਓ…',
    actions: {
      'profile.switch.10': "ਪ੍ਰੋਫਾਈਲ 10 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.11': "ਪ੍ਰੋਫਾਈਲ 11 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.12': "ਪ੍ਰੋਫਾਈਲ 12 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.13': "ਪ੍ਰੋਫਾਈਲ 13 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.14': "ਪ੍ਰੋਫਾਈਲ 14 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.15': "ਪ੍ਰੋਫਾਈਲ 15 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.16': "ਪ੍ਰੋਫਾਈਲ 16 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.17': "ਪ੍ਰੋਫਾਈਲ 17 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.switch.18': "ਪ੍ਰੋਫਾਈਲ 18 'ਤੇ ਸਵਿੱਚ ਕਰੋ",
      'profile.next': 'ਅਗਲੀ ਪ੍ਰੋਫਾਈਲ',
      'profile.prev': 'ਪਿਛਲੀ ਪ੍ਰੋਫਾਈਲ',
      'profile.toggleAll': 'ਸਾਰੀਆਂ ਪ੍ਰੋਫਾਈਲਾਂ ਦਾ ਵਿਆਪ ਬਦਲੋ',
      'profile.create': 'ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ',
      'composer.send': 'ਸੁਨੇਹਾ ਭੇਜੋ',
      'composer.newline': 'ਨਵੀਂ ਲਾਈਨ ਪਾਓ',
      'composer.steer': 'ਚੱਲ ਰਹੀ ਟਰਨ ਨੂੰ ਦਿਸਾਓ',
      'composer.queue': 'ਸੁਨੇਹਾ ਕਤਾਰ ਵਿੱਚ ਲਗਾਓ',
      'composer.sendQueued': 'ਅਗਲੀ ਕਤਾਰਬੱਧ ਟਰਨ ਭੇਜੋ',
      'composer.mention': 'ਫ਼ਾਈਲਾਂ, ਫ਼ੋਲਡਰਾਂ, URLs ਦੇ ਹਵਾਲੇ ਲਗਾਓ',
      'composer.slash': 'ਸਲੈਸ਼ ਕਮਾਂਡ ਪੈਲੇਟ',
      'composer.help': 'ਤੁਰੰਤ ਮਦਦ',
      'composer.history': 'ਪੋਪਓਵਰ / ਇਤਿਹਾਸ ਵਿਚ ਬਦਲੋ',
      'composer.cancel': 'ਪੋਪਓਵਰ ਬੰਦ ਕਰੋ · ਚਲਾਈ ਰੱਦ ਕਰੋ',
      'keybinds.openPanel': 'ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ ਖੋਲ੍ਹੋ',
      'nav.commandPalette': 'ਕਮਾਂਡ ਪੈਲੇਟ ਖੋਲ੍ਹੋ',
      'nav.commandCenter': 'ਕਮਾਂਡ ਸੈਂਟਰ ਖੋਲ੍ਹੋ',
      'nav.settings': 'ਸੈਟਿੰਗਾਂ ਖੋਲ੍ਹੋ',
      'nav.profiles': 'ਪ੍ਰੋਫਾਈਲਾਂ ਖੋਲ੍ਹੋ',
      'nav.skills': 'ਹੁਨਰ ਖੋਲ੍ਹੋ',
      'nav.messaging': 'ਮੈਸੇਜਿੰਗ ਖੋਲ੍ਹੋ',
      'nav.artifacts': 'ਆਰਟੀਫੈਕਟਸ ਖੋਲ੍ਹੋ',
      'nav.cron': 'ਸ਼ਡਿਊਲ ਕੀਤੇ ਕੰਮ ਖੋਲ੍ਹੋ',
      'nav.agents': 'ਏਜੰਟ ਖੋਲ੍ਹੋ',
      'session.new': 'ਨਵਾਂ ਸੈਸ਼ਨ',
      'session.newTab': 'ਨਵਾਂ ਸੈਸ਼ਨ ਟੈਬ',
      'session.newWindow': 'ਨਵੀਂ ਵਿੰਡੋ',
      'session.next': 'ਅਗਲਾ ਸੈਸ਼ਨ',
      'session.prev': 'ਪਿਛਲਾ ਸੈਸ਼ਨ',
      'session.slot.1': "ਹਾਲੀਆ ਸੈਸ਼ਨ 1 'ਤੇ ਜਾਓ",
      'session.slot.2': "ਹਾਲੀਆ ਸੈਸ਼ਨ 2 'ਤੇ ਜਾਓ",
      'session.slot.3': "ਹਾਲੀਆ ਸੈਸ਼ਨ 3 'ਤੇ ਜਾਓ",
      'session.slot.4': "ਹਾਲੀਆ ਸੈਸ਼ਨ 4 'ਤੇ ਜਾਓ",
      'session.slot.5': "ਹਾਲੀਆ ਸੈਸ਼ਨ 5 'ਤੇ ਜਾਓ",
      'session.slot.6': "ਹਾਲੀਆ ਸੈਸ਼ਨ 6 'ਤੇ ਜਾਓ",
      'session.slot.7': "ਹਾਲੀਆ ਸੈਸ਼ਨ 7 'ਤੇ ਜਾਓ",
      'session.slot.8': "ਹਾਲੀਆ ਸੈਸ਼ਨ 8 'ਤੇ ਜਾਓ",
      'session.slot.9': "ਹਾਲੀਆ ਸੈਸ਼ਨ 9 'ਤੇ ਜਾਓ",
      'session.focusSearch': 'ਸੈਸ਼ਨ ਖੋਜੋ',
      'session.togglePin': 'ਮੌਜੂਦਾ ਸੈਸ਼ਨ ਨੂੰ ਪਿੰਨ / ਅਨਪਿੰਨ ਕਰੋ',
      'workspace.newWorktree': 'ਨਵਾਂ ਵਰਕਟ੍ਰੀ',
      'composer.focus': "ਕੰਪੋਜ਼ਰ 'ਤੇ ਫੋਕਸ ਕਰੋ",
      'composer.modelPicker': 'ਮਾਡਲ ਪਿਕਰ ਖੋਲ੍ਹੋ',
      'composer.voice': 'ਆਵਾਜ਼ ਵਾਲੀ ਗੱਲਬਾਤ ਸ਼ੁਰੂ / ਬੰਦ ਕਰੋ',
      'view.toggleSidebar': 'ਸੈਸ਼ਨ ਸਾਈਡਬਾਰ ਟੋਗਲ ਕਰੋ',
      'view.toggleRightSidebar': 'ਫਾਈਲ ਬ੍ਰਾਊਜ਼ਰ ਟੋਗਲ ਕਰੋ',
      'view.toggleReview': 'ਰਿਵਿਊ ਪੈਨ ਟੋਗਲ ਕਰੋ',
      'view.showFiles': 'ਫਾਈਲ ਬ੍ਰਾਊਜ਼ਰ ਦਿਖਾਓ',
      'view.showTerminal': 'ਟਰਮੀਨਲ ਟੋਗਲ ਕਰੋ',
      'view.newTerminal': 'ਨਵਾਂ ਟਰਮੀਨਲ',
      'view.nextTerminal': 'ਅਗਲਾ ਟਰਮੀਨਲ',
      'view.prevTerminal': 'ਪਿਛਲਾ ਟਰਮੀਨਲ',
      'view.closeTerminal': 'ਟਰਮੀਨਲ ਬੰਦ ਕਰੋ',
      'view.terminalSelection': "ਟਰਮੀਨਲ ਸਿਲੈਕਸ਼ਨ ਨੂੰ ਕੰਪੋਜ਼ਰ 'ਤੇ ਭੇਜੋ",
      'view.closeTab': 'ਟੈਬ ਬੰਦ ਕਰੋ',
      'view.reopenTab': 'ਬੰਦ ਕੀਤਾ ਟੈਬ ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ',
      'view.flipPanes': 'ਸਾਈਡਬਾਰ ਪਾਸੇ ਬਦਲੋ',
      'appearance.toggleMode': 'ਲਾਈਟ / ਡਾਰਕ ਟੋਗਲ ਕਰੋ',
      'profile.default': "ਡਿਫਾਲਟ ਪ੍ਰੋਫਾਈਲ 'ਤੇ ਜਾਓ",
      'profile.switch.1': "ਪ੍ਰੋਫਾਈਲ 1 'ਤੇ ਜਾਓ",
      'profile.switch.2': "ਪ੍ਰੋਫਾਈਲ 2 'ਤੇ ਜਾਓ",
      'profile.switch.3': "ਪ੍ਰੋਫਾਈਲ 3 'ਤੇ ਜਾਓ",
      'profile.switch.4': "ਪ੍ਰੋਫਾਈਲ 4 'ਤੇ ਜਾਓ",
      'profile.switch.5': "ਪ੍ਰੋਫਾਈਲ 5 'ਤੇ ਜਾਓ",
      'profile.switch.6': "ਪ੍ਰੋਫਾਈਲ 6 'ਤੇ ਜਾਓ",
      'profile.switch.7': "ਪ੍ਰੋਫਾਈਲ 7 'ਤੇ ਜਾਓ",
      'profile.switch.8': "ਪ੍ਰੋਫਾਈਲ 8 'ਤੇ ਜਾਓ",
      'profile.switch.9': "ਪ੍ਰੋਫਾਈਲ 9 'ਤੇ ਜਾਓ"
    },
    subtitle: open => `ਰੀਬਾਈਂਡ ਕਰਨ ਲਈ ਸ਼ਾਰਟਕੱਟ 'ਤੇ ਕਲਿੱਕ ਕਰੋ · ${open} ਇਸ ਪੈਨਲ ਨੂੰ ਦੁਬਾਰਾ ਖੋਲ੍ਹਦਾ ਹੈ।`,
    set: 'ਸੈੱਟ ਕਰੋ',
    conflictWith: label => `“${label}” ਨਾਲ ਵੀ ਬੰਦ ਹੈ`,
    categories: {
      composer: 'ਕੰਪੋਜ਼ਰ',
      profiles: 'ਪ੍ਰੋਫ਼ਾਈਲਾਂ',
      session: 'ਸੈਸ਼ਨ',
      navigation: 'ਨੈਵੀਗੇਸ਼ਨ',
      view: 'ਵਿਊ'
    }
  },
  language: {
    label: 'ਭਾਸ਼ਾ',
    description: 'ਡੈਸਕਟਾਪ ਇੰਟਰਫ਼ੇਸ ਲਈ ਭਾਸ਼ਾ ਚੁਣੋ।',
    saving: 'ਭਾਸ਼ਾ ਸੰਭਾਲ ਰਹੀ ਹੈ…',
    saveError: 'ਭਾਸ਼ਾ ਅੱਪਡੇਟ ਅਸਫਲ ਰਿਹਾ',
    switchTo: 'ਭਾਸ਼ਾ ਬਦਲੋ',
    searchPlaceholder: 'ਭਾਸ਼ਾਵਾਂ ਖੋਜੋ…',
    noResults: 'ਕੋਈ ਭਾਸ਼ਾ ਨਹੀਂ ਮਿਲਿਆ'
  },
  settings: {
    closeSettings: 'ਸੈਟਿੰਗਾਂ ਬੰਦ ਕਰੋ',
    exportConfig: 'ਕੌਂਫਿਗ ਐਕਸਪੋਰਟ ਕਰੋ',
    importConfig: 'ਕੌਂਫਿਗ ਇੰਪੋਰਟ ਕਰੋ',
    resetToDefaults: "ਡਿਫਾਲਟਾਂ 'ਤੇ ਰੀਸੈੱਟ ਕਰੋ",
    resetConfirm: "ਸਾਰੀਆਂ ਸੈਟਿੰਗਾਂ OpenAmer ਡਿਫਾਲਟਾਂ 'ਤੇ ਰੀਸੈੱਟ ਕਰੋਁ?",
    exportFailed: 'ਐਕਸਪੋਰਟ ਅਸਫਲ ਰਿਹਾ',
    resetFailed: 'ਰੀਸੈੱਟ ਅਸਫਲ ਰਿਹਾ',
    nav: {
      providers: 'ਪ੍ਰਦਾਤਾ',
      providerAccounts: 'ਖਾਤੇ',
      providerApiKeys: 'API ਕੀਡੀਆਂ',
      providerCustomEndpoints: 'ਕਸਟਮ ਐਂਡਪੁਆਇੰਟ',
      gateway: 'ਗੇਟਵੇ',
      apiKeys: 'ਟੂਲ ਅਤੇ ਕੁੰਜੀਆਂ',
      keybinds: 'ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
      keysTools: 'ਟੂਲ',
      keysSettings: 'ਸੈਟਿੰਗਾਂ',
      mcp: 'MCP',
      archivedChats: 'ਪੁਰਾਲੇਖਬੱਧ ਚੈਟਾਂ',
      about: 'ਬਾਰੇ',
      billing: 'ਬਿਲਿੰਗ',
      notifications: 'ਸੂਚਨਾਵਾਂ',
      plugins: 'ਪਲੱਗਇਨ',
      groups: {
        chat: 'ਚੈਟ ਅਤੇ ਜਵਾਬ',
        connect: 'ਪਹੁੰਚ ਅਤੇ ਕੁੰਜੀਆਂ',
        behavior: 'ਵਿਵਹਾਰ',
        surface: 'ਇੰਟਰਫੇਸ',
        system: 'ਸਿਸਟਮ'
      },
      appearanceViews: {
        display: 'ਡਿਸਪਲੇ',
        language: 'ਭਾਸ਼ਾ',
        pet: 'ਸਾਥੀ',
        theme: 'ਥੀਮ'
      },
      modelViews: {
        main: 'ਮੁੱਖ ਮਾਡਲ',
        fallback: 'ਫਾਲਬੈਕ ਮਾਡਲ',
        auxiliary: 'ਸਹਾਇਕ ਮਾਡਲ',
        subagents: 'ਉਪ-ਏਜੰਟ',
        moa: 'ਏਜੰਟਾਂ ਦਾ ਮਿਸ਼ਰਣ'
      }
    },
    appearance: {
      pet: {
        turnOnFailed: 'ਪੈਟ ਨੂੰ ਚਾਲੂ ਨਹੀਂ ਕਰ ਸਕੇ।',
        turnOffFailed: 'ਪੈਟ ਨੂੰ ਬੰਦ ਨਹੀਂ ਕਰ ਸਕੇ।',
        title: 'ਪਾਲਤੂ ਜਾਨਵਰ',
        intro:
          "ਇੱਕ ਐਨੀਮੇਟਿਡ ਪੈਟਡੈਕਸ ਮਾਸਕਟ ਅਪਣਾਓ ਜੋ ਐਪ ਉੱਤੇ ਤੈਰਦਾ ਹੈ ਅਤੇ OpenAmer ਦੀਆਂ ਕਾਰਵਾਈਆਂ 'ਤੇ ਪ੍ਰਤੀਕਿਰਿਆ ਕਰਦਾ ਹੈ — ਟੂਲ ਚੱਲਣ ਵੇਲੇ ਦੌੜਦਾ ਹੈ, ਸਫਲਤਾ 'ਤੇ ਜਸ਼ਨ ਮਨਾਉਂਦਾ ਹੈ ਅਤੇ ਗਲਤੀਆਂ 'ਤੇ ਰੁੱਸ ਜਾਂਦਾ ਹੈ।",
        restartHint:
          'ਪਾਲਤੂ ਜਾਨਵਰਾਂ ਲਈ ਐਪ ਮੁੜ ਚਾਲੂ ਕਰਨ ਦੀ ਲੋੜ ਹੈ — ਚੱਲ ਰਹੀ ਐਪ ਇਸ ਵਿਸ਼ੇਸ਼ਤਾ ਦੇ ਸ਼ਾਮਲ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂ ਕੀਤੀ ਗਈ ਸੀ। OpenAmer ਬੰਦ ਕਰਕੇ ਮੁੜ ਖੋਲ੍ਹੋ, ਫਿਰ ਇੱਥੇ ਵਾਪਸ ਆਓ।',
        on: 'ਚਾਲੂ',
        off: 'ਬੰਦ',
        scaleTitle: 'ਆਕਾਰ',
        scaleDesc: 'ਤੈਰਦੇ ਮਾਸਕਟ ਦਾ ਆਕਾਰ ਬਦਲੋ। ਤੁਰੰਤ ਹਰ ਥਾਂ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।',
        roamTitle: 'ਘੁੰਮਣਾ',
        roamDesc: 'ਵਿਹਲਾ ਹੋਣ ਵੇਲੇ ਪਾਲਤੂ ਨੂੰ ਵਿੰਡੋ ਵਿੱਚ ਆਪਣੇ ਆਪ ਘੁੰਮਣ ਦਿਓ।',
        chooseTitle: 'ਪਾਲਤੂ ਚੁਣੋ',
        chooseDesc: 'ਚੁਣਨ ਨਾਲ ਇਹ ਸਥਾਪਤ ਹੁੰਦਾ ਹੈ (ਜੇ ਲੋੜ ਹੋਵੇ) ਅਤੇ ਸਰਗਰਮ ਹੋ ਜਾਂਦਾ ਹੈ।',
        searchPlaceholder: 'ਪਾਲਤੂ ਲੱਭੋ…',
        unreachable: 'ਪੈੱਟਡੈਕਸ ਗੈਲਰੀ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਆਪਣਾ ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਅਤੇ ਇਹ ਪੰਨਾ ਮੁੜ ਖੋਲ੍ਹੋ।',
        noMatch: query => `"${query}" ਨਾਲ ਕੋਈ ਪਾਲਤੂ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।`,
        installedTag: 'ਸਥਾਪਤ',
        generatedTag: 'ਤਿਆਰ ਕੀਤਾ',
        countCapped: (cap, total) => `${cap} ਵਿੱਚੋਂ ${total} ਦਿਖਾ ਰਹੇ ਹਾਂ — ਖੋਜਣ ਲਈ ਟਾਈਪ ਕਰੋ।`,
        count: n => `${n} ਪਾਲਤੂ ਜਾਨਵਰ${n === 1 ? '' : 's'}।`,
        uninstall: name => `${name} ਅਣਇੰਸਟਾਲ ਕਰੋ`,
        delete: name => `${name} ਮਿਟਾਓ`,
        deleteTitle: name => `ਕੀ ${name} ਨੂੰ ਮਿਟਾਉਣਾ ਹੈ?`,
        deleteBody: "ਇਹ ਪਾਲਤੂ ਜਾਨਵਰ ਨੂੰ ਪੱਕੇ ਤੌਰ 'ਤੇ ਮਿਟਾ ਦੇਵੇਗਾ — ਇਸਨੂੰ ਮੁੜ ਇੰਸਟਾਲ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕੇਗਾ।",
        deleteConfirm: 'ਮਿਟਾਓ',
        rename: name => `${name} ਦਾ ਨਾਮ ਬਦਲੋ`,
        renameTitle: 'ਪਾਲਤੂ ਜਾਨਵਰ ਦਾ ਨਾਮ ਬਦਲੋ',
        renamePlaceholder: 'ਆਪਣੇ ਪਾਲਤੂ ਜਾਨਵਰ ਦਾ ਨਾਮ ਰੱਖੋ',
        renameSave: 'ਸੰਭਾਲੋ',
        exportPet: name => `${name} ਨਿਰਯਾਤ ਕਰੋ`,
        adoptFailed: slug => `${slug} ਨੂੰ ਅਪਣਾ ਨਹੀਂ ਸਕੇ`,
        uninstallFailed: slug => `${slug} ਨੂੰ ਅਣਇੰਸਟਾਲ ਨਹੀਂ ਕਰ ਸਕੇ`,
        renameFailed: slug => `${slug} ਦਾ ਨਾਮ ਨਹੀਂ ਬਦਲ ਸਕੇ`,
        exportFailed: slug => `${slug} ਨੂੰ ਨਿਰਯਾਤ ਨਹੀਂ ਕਰ ਸਕੇ`,
        noneAvailable: 'ਇਸ ਵੇਲੇ ਚਾਲੂ ਕਰਨ ਲਈ ਕੋਈ ਪਾਲਤੂ ਜਾਨਵਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।'
      },
      title: 'ਦਿੱਖ',
      intro:
        'ਇਹ ਡਿਸਪਲੇ ਤਰਜੀਹਾਂ ਸਿਰਫ਼ ਡੈਸਕਟਾਪ ਲਈ ਹਨ। ਮੋਡ ਚਮਕ ਨੂੰ ਕੰਟਰੋਲ ਕਰਦਾ ਹੈ; ਥੀਮ ਮੁੱਖ ਰੰਗਾਂ ਅਤੇ ਚੈਟ ਦੀ ਸਤਹ ਦੀ ਸ਼ੈਲੀ ਨੂੰ ਕੰਟਰੋਲ ਕਰਦਾ ਹੈ।',
      colorMode: 'ਰੰਗ ਮੋਡ',
      colorModeDesc: 'ਇੱਕ ਪੱਕਾ ਮੋਡ ਚੁਣੋ ਜਾਂ OpenAmer ਨੂੰ ਤੁਹਾਡੀ ਸਿਸਟਮ ਸੈਟਿੰਗ ਮੁਤਾਬਕ ਚੱਲਣ ਦਿਓ।',
      toolViewTitle: 'ਟੂਲ ਕਾਲ ਦੀ ਦਿੱਖ',
      toolViewDesc: 'ਉਤਪਾਦ ਮੋਡ ਟੂਲ ਦਾ ਕੱਚਾ ਡਾਟਾ ਲੁਕਾਉਂਦਾ ਹੈ; ਤਕਨੀਕੀ ਮੋਡ ਪੂਰਾ ਇਨਪੁੱਟ/ਆਉਟਪੁੱਟ ਦਿਖਾਉਂਦਾ ਹੈ।',
      uiScaleTitle: 'ਇੰਟਰਫੇਸ ਦਾ ਆਕਾਰ',
      uiScaleDesc: (percent: number) =>
        `ਪੂਰੀ ਐਪ ਵਿੱਚ ਲਿਖਤ ਅਤੇ ਕੰਟਰੋਲਾਂ ਦਾ ਆਕਾਰ ਬਦਲਦਾ ਹੈ। ਕਮਾਂਡ/ਕੰਟਰੋਲ ਨਾਲ +, - ਅਤੇ 0 ਵੀ ਵਰਤ ਸਕਦੇ ਹੋ। ਮੌਜੂਦਾ: ${percent}%।`,
      translucencyTitle: 'ਵਿੰਡੋ ਦੀ ਪਾਰਦਰਸ਼ਤਾ',
      translucencyDesc: 'ਪੂਰੀ ਵਿੰਡੋ ਵਿੱਚੋਂ ਆਪਣਾ ਡੈਸਕਟਾਪ ਵੇਖੋ। ਸਿਰਫ਼ ਮੈਕ ਓਐੱਸ ਅਤੇ ਵਿੰਡੋਜ਼ ਲਈ।',
      backdropTitle: 'ਚੈਟ ਦੀ ਪਿੱਠਭੂਮੀ',
      backdropDesc: 'ਗੱਲਬਾਤ ਦੇ ਪਿੱਛੇ ਮੂਰਤੀ ਦੀ ਹਲਕੀ ਤਸਵੀਰ।',
      embedsTitle: 'ਵਿਚਕਾਰਲੇ ਏਮਬੈੱਡ',
      embedsDesc:
        'ਵਿਸਤ੍ਰਿਤ ਝਲਕਾਂ ਤੀਜੀਆਂ ਧਿਰਾਂ ਦੀਆਂ ਸਾਈਟਾਂ ਤੋਂ ਲੋਡ ਹੁੰਦੀਆਂ ਹਨ (ਯੂਟਿਊਬ, ਐਕਸ, …)। ‘ਪੁੱਛੋ’ ਹਰ ਝਲਕ ਦੀ ਇਜਾਜ਼ਤ ਦੇਣ ਤੱਕ ਉਸ ਦੀ ਥਾਂ ਸੰਕੇਤ ਦਿਖਾਉਂਦਾ ਹੈ; ‘ਹਮੇਸ਼ਾ’ ਉਹਨਾਂ ਨੂੰ ਆਪਣੇ ਆਪ ਲੋਡ ਕਰਦਾ ਹੈ; ‘ਬੰਦ’ ਸਿਰਫ਼ ਸਾਦੇ ਲਿੰਕ ਰੱਖਦਾ ਹੈ।',
      embedsAsk: 'ਪੁੱਛੋ',
      embedsAlways: 'ਹਮੇਸ਼ਾ',
      embedsOff: 'ਬੰਦ',
      embedsReset: (count: number) => `ਮਨਜ਼ੂਰ ਕੀਤੇ ${count} ਨੂੰ ਰੀਸੈੱਟ ਕਰੋ ${count === 1 ? 'service' : 'services'}`,
      product: 'ਉਤਪਾਦ',
      productDesc: 'ਸੰਖੇਪ ਸਾਰਾਂ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਸਮਝ ਆਉਣ ਵਾਲੀ ਟੂਲ ਗਤੀਵਿਧੀ।',
      technical: 'ਤਕਨੀਕੀ',
      technicalDesc: 'ਟੂਲ ਦੇ ਕੱਚੇ ਆਰਗੂਮੈਂਟ/ਨਤੀਜੇ ਅਤੇ ਹੇਠਲੇ ਪੱਧਰ ਦੇ ਵੇਰਵੇ ਸ਼ਾਮਲ ਕਰੋ।',
      themeTitle: 'ਥੀਮ',
      themeDesc: 'ਸਿਰਫ਼ ਡੈਸਕਟਾਪ ਰੰਗ-ਸੰਗ੍ਰਹਿ। ਚੁਣਿਆ ਮੋਡ ਇਸ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।',
      themeProfileNote: profile => `${profile} ਪ੍ਰੋਫ਼ਾਈਲ ਲਈ ਸੰਭਾਲਿਆ ਗਿਆ — ਹਰ ਪ੍ਰੋਫ਼ਾਈਲ ਦੀ ਆਪਣੀ ਥੀਮ ਹੁੰਦੀ ਹੈ।`,
      installTitle: 'ਵੀਐੱਸ ਕੋਡ ਤੋਂ ਸਥਾਪਤ ਕਰੋ',
      installDesc:
        'ਮਾਰਕੀਟਪਲੇਸ ਐਕਸਟੈਂਸ਼ਨ ਦੀ ਆਈਡੀ (ਜਿਵੇਂ ਡ੍ਰੈਕੁਲਾ-ਥੀਮ.ਥੀਮ-ਡ੍ਰੈਕੁਲਾ) ਪੇਸਟ ਕਰੋ ਤਾਂ ਜੋ ਇਸ ਦੀ ਰੰਗ ਥੀਮ ਨੂੰ ਡੈਸਕਟਾਪ ਪੈਲੇਟ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕੇ।',
      installPlaceholder: 'ਪ੍ਰਕਾਸ਼ਕ.ਐਕਸਟੈਂਸ਼ਨ',
      installButton: 'ਇੰਸਟਾਲ ਕਰੋ',
      installing: 'ਇੰਸਟਾਲ ਹੋ ਰਿਹਾ ਹੈ…',
      installError: 'ਉਹ ਥੀਮ ਇੰਸਟਾਲ ਨਹੀਂ ਹੋ ਸਕੀ।',
      installed: name => `“${name}” ਇੰਸਟਾਲ ਹੋ ਗਈ।`,
      removeTheme: 'ਥੀਮ ਹਟਾਓ',
      importedBadge: 'ਇੰਪੋਰਟ ਕੀਤੀ',
      themeDescriptions: {
        cyberpunk: "ਕਾਲੇ 'ਤੇ ਨੀਓਨ ਹਰਾ — ਮੈਟ੍ਰਿਕਸ ਟਰਮੀਨਲ",
        ember: 'ਗਰਮ ਕ੍ਰਿਮਸਨ ਅਤੇ ਕਾਂਸੀ — ਫੋਰਜ ਵਾਈਬਸ',
        midnight: 'ਠੰਡੇ ਲਹਿਜਿਆਂ ਵਾਲਾ ਗਹਿਰਾ ਨੀਲਾ-ਵਾਇਲਟ',
        mono: 'ਸਾਫ਼ ਗ੍ਰੇਸਕੇਲ — ਘੱਟੋ-ਘੱਟ ਅਤੇ ਕੇਂਦ੍ਰਿਤ',
        openamer: 'OpenAmer ਨੀਲੇ ਲਹਿਜਿਆਂ ਵਾਲੇ ਗਲਾਸ ਨਿਊਟ੍ਰਲ',
        'openamer-2026': 'ਨਿਊਟਰਲ ਗ੍ਰੇ, ਨੇਰ-ਬਲੈਕ ਐਕਸ਼ਨ, ਪਿਲ ਕੰਪੋਜ਼ਰ — 2026 ਦਾ ਮਿਆਰੀ',
        slate: 'ਠੰਢਾ ਸਲੇਟ ਨੀਲਾ — ਫੋਕਸਡ ਡਿਵੈਲਪਰ ਥੀਮ',
        'openamer-2027': 'ਤਹਿਆਂ ਵਾਲਾ ਕਾਗਜ਼ੀ ਕੈਨਵਸ, ਓਬਸੀਡੀਅਨ ਗੂੜ੍ਹਾ, ਇੱਕ ਨੀਲਾ ਸੰਕੇਤ — 2027 ਦਾ ਮਿਆਰ'
      },
      themeSearchPlaceholder: 'ਆਪਣੀਆਂ ਥੀਮਾਂ ਜਾਂ VS Code Marketplace ਖੋਜੋ…',
      themeMarketplaceTag: 'VS Code Marketplace ਤੋਂ'
    },
    about: {
      heading: 'OpenAmer ਡੈਸਕਟਾਪ',
      versionUnavailable: 'ਵਰਸਨ ਉਪਲਬਧ ਨਹੀਂ',
      updates: 'ਅੱਪਡੇਟ',
      checkNow: 'ਹੁਣੇ ਜਾਂਚੋ',
      checking: 'ਜਾਂਚ ਰਹੇ ਹਾਂ…',
      seeWhatsNew: 'ਨਵਾਂ ਕੀ ਹੈ ਵੇਖੋ',
      updateNow: 'ਹੁਣੇ ਅੱਪਡੇਟ ਕਰੋ',
      releaseNotes: 'ਰੀਲੀਜ਼ ਨੋਟਸ',
      onLatest: 'ਤੁਸੀਂ ਨਵੀਨਤਮ ਵਰਸਨ ਵਰਤ ਰਹੇ ਹੋ।',
      installing: 'ਇੱਕ ਅੱਪਡੇਟ ਇਸ ਵਿਸ਼ਾਂ ਇੰਸਟਾਲ ਹੋ ਰਹਾ ਹੈ।',
      cantUpdate: 'ਇਹ ਬਿਲਡ ਐਪ ਦੇ ਅੰਦਰ ਆਪਣੇ ਆਪ ਨੂੰ ਅੱਪਡੇਟ ਨਹੀਂ ਕਰ ਸਕਦਾ।',
      cantReach: 'ਅੱਪਡੇਟ ਸਰਵਰ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ।',
      tapCheck: 'ਅੱਪਡੇਟਾਂ ਲੱਭਣ ਲਈ "ਹੁਣੇ ਜਾਂਚੋ" ਟੈਪ ਕਰੋ।',
      justNowSuffix: '· ਹੁਣੇ ਹੀ',
      automaticUpdates: 'ਸਵੈਚਾਲਿਤ ਅੱਪਡੇਟ',
      automaticUpdatesDesc: 'OpenAmer ਪਿੱਛੇ ਆਪਣੇ ਆਪ ਅੱਪਡੇਟਾਂ ਲੱਭਦਾ ਹੈ ਅਤੇ ਤੁਹਾਨੂੰ ਦੱਸਦਾ ਹੈ ਜਦੋਂ ਕੋਈ ਤੈਆਰ ਹੋਵੇ।',
      never: 'ਕਦੇ ਨਹੀਂ',
      justNow: 'ਹੁਣੇ ਹੀ',
      version: value => `ਸੰਸਕਰਣ ${value}`,
      updateReady: count => `ਨਵਾਂ ਅੱਪਡੇਟ ਤਿਆਰ ਹੈ (${count} ਬਦਲਾਅ${count === 1 ? '' : 's'} ਸ਼ਾਮਲ ਹਨ)।`,
      lastChecked: age => `ਆਖਰੀ ਵਾਰ ਜਾਂਚਿਆ ${age}`,
      branchCommit: (branch, commit) => `ਸ਼ਾਖਾ ${branch} · ਕਮਿਟ ${commit}`,
      minAgo: count => `${count} ਮਿੰਟ ਪਹਿਲਾਂ`,
      hoursAgo: count => `${count} ਘੰਟੇ ਪਹਿਲਾਂ`,
      daysAgo: count => `${count} ਦਿਨ ਪਹਿਲਾਂ`
    },
    gateway: {
      modeTitle: 'ਸੰਪਰਕ ਮੋਡ',
      localTitle: 'ਲੋਕਲ ਗੇਟਵੇ',
      localDesc: 'localhost ਉੱਤੇ ਨਿੱਜੀ OpenAmer ਬੈਕਅੰਡ ਸ਼ੁਰੂ ਕਰੋ। ਇਹ ਡਿਫੌਲਟ ਹੈ ਅਤੇ ਆਫਲਾਈਨ ਕੰਮ ਕਰਦਾ ਹੈ।',
      inheritTitle: 'ਡਿਫੌਲਟ ਗੇਟਵੇ ਵਰਤੋ',
      inheritDesc: 'ਇਸ ਪ੍ਰੋਫਾਈਲ ਦਾ ਓਵਰਰਾਈਡ ਹਟਾ ਕੇ ਡਿਫੌਲਟ ਸੰਪਰਕ ਵਰਤੋ।',
      remoteTitle: 'ਰਿਮੋਟ ਗੇਟਵੇ',
      remoteDesc: 'ਇਸ ਡੈਸਕਟਾਪ ਸ਼ੈੱਲ ਨੂੰ ਰਿਮੋਟ OpenAmer ਬੈਕਅੰਡ ਨਾਲ ਜੋੜੋ।',
      remoteAuthHint: 'ਹੋਸਟ ਕੀਤੇ ਗੇਟਵੇ OAuth ਜਾਂ ਯੂਜ਼ਰਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਵਰਤਦੇ ਹਨ; ਸਵੈ-ਹੋਸਟ ਕੀਤੇ ਸੈਸ਼ਨ ਟੋਕਨ ਵਰਤ ਸਕਦੇ ਹਨ।',
      cloudDesc:
        'OpenAmer Cloud ਵਿੱਚ ਇੱਕ ਵਾਰ ਸਾਈਨ ਇਨ ਕਰੋ ਅਤੇ ਆਪਣੇ ਖਾਤੇ ਦੇ ਏਜੰਟਾਂ ਵਿੱਚੋਂ ਚੁਣੋ — ਕੋਈ URL ਪੇਸਟ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
      cloudSignIn: 'OpenAmer Cloud ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ',
      cloudSignedIn: 'OpenAmer Cloud ਵਿੱਚ ਸਾਈਨ ਇਨ ਕੀਤਾ ਗਿਆ',
      cloudNeedsSignIn: 'ਆਪਣੇ ਖਾਤੇ ਦੇ ਏਜੰਟ ਲੱਭਣ ਲਈ OpenAmer Cloud ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ।',
      cloudSignedInDesc: 'ਤੁਸੀਂ ਸਾਈਨ ਇਨ ਹੋ। ਹੇਠਾਂ ਇੱਕ ਏਜੰਟ ਚੁਣੋ; ਸੈਸ਼ਨ ਆਪਣੇ ਆਪ ਰਿਫਰੈਸ਼ ਹੁੰਦਾ ਹੈ।',
      cloudAgentsTitle: 'ਤੁਹਾਡੇ ਏਜੰਟ',
      cloudOrgPickerTitle: 'ਸੰਗਠਨ ਚੁਣੋ',
      cloudOrgSelect: 'ਚੁਣੋ',
      cloudOrgChange: 'ਸੰਗਠਨ ਬਦਲੋ',
      cloudLoadingAgents: 'ਤੁਹਾਡੇ ਏਜੰਟ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…',
      loading: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...',
      unavailableTitle: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਉਪਲਬਧ ਨਹੀਂ ਹਨ',
      unavailableDesc: 'ਡੈਸਕਟਾਪ IPC ਬ੍ਰਿਜ ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਉਪਲਬਧ ਨਹੀਂ ਕਰਦਾ।',
      title: 'ਗੇਟਵੇ ਕਨੈਕਸ਼ਨ',
      envOverride: 'ਐਨਵ ਓਵਰਰਾਈਡ',
      intro:
        "OpenAmer Desktop ਆਪਣਾ ਆਪਣਾ ਲੋਕਲ ਗੇਟਵੇ ਡਿਫੌਲਟ ਰਾਹੀਂ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ। ਜਦੋਂ ਤੁਸੀਂ ਇਸ ਐਪ ਨੂੰ ਕਿਸੇ ਹੋਰ ਮਸ਼ੀਨ 'ਤੇ ਜਾਂ ਭਰੋਸੇਯੋਗ ਪ੍ਰੌਕਸੀ ਪਿੱਛੇ ਪਹਿਲਾਂ ਤੋਂ ਚੱਲ ਰਹੇ OpenAmer ਬੈਕਐਂਡ ਨੂੰ ਕੰਟਰੋਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਰਿਮੋਟ ਗੇਟਵੇ ਵਰਤੋ। ਇਸਨੂੰ ਆਪਣਾ ਰਿਮੋਟ ਹੋਸਟ ਦੇਣ ਲਈ ਹੇਠਾਂ ਇੱਕ ਪ੍ਰੋਫਾਈਲ ਚੁਣੋ।",
      appliesTo: 'ਲਾਗੂ ਹੁੰਦਾ ਹੈ',
      allProfiles: 'ਸਾਰੀਆਂ ਪ੍ਰੋਫਾਈਲਾਂ',
      defaultConnection: 'ਉਨ੍ਹਾਂ ਹਰ ਪ੍ਰੋਫਾਈਲ ਲਈ ਡਿਫੌਲਟ ਕਨੈਕਸ਼ਨ ਜਿਸ ਦੀ ਆਪਣੀ ਕੋਈ ਓਵਰਰਾਈਡ ਨਹੀਂ ਹੈ।',
      envOverrideTitle: 'ਵਾਤਾਵਰਨ ਵੇਰੀਏਬਲ ਇਸ ਡੈਸਕਟਾਪ ਸੈਸ਼ਨ ਨੂੰ ਕੰਟਰੋਲ ਕਰ ਰਹੀਆਂ ਹਨ।',
      envOverrideDesc:
        'ਹੇਠਾਂ ਸੁਰੱਖਿਅਤ ਸੈਟਿੰਗ ਵਰਤਣ ਲਈ OPENAMER_DESKTOP_REMOTE_URL ਅਤੇ OPENAMER_DESKTOP_REMOTE_TOKEN ਅਨਸੈੱਟ ਕਰੋ।',
      cloudNoAgents: {
        before: "ਇਸ ਖਾਤੇ 'ਤੇ ਕੋਈ ਏਜੰਟ ਨਹੀਂ ਮਿਲਿਆ। ਇਸ ਨੂੰ ਬਣਾਓ",
        linkText: 'OpenAmer ਪੋਰਟਲ ਵਿੱਚ',
        after: ', ਫਿਰ ਤਾਜ਼ਾ ਕਰੋ।'
      },
      cloudRefresh: 'ਤਾਜ਼ਾ ਕਰੋ',
      cloudConnect: 'ਜੋੜੋ',
      cloudConnecting: 'ਜੋੜਿਆ ਜਾ ਰਹਾ ਹੈ…',
      cloudDiscoverFailed: 'ਤੁਹਾਡੇ OpenAmer Cloud ਏਜੰਟ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
      cloudConnectFailed: 'ਉਸ ਏਜੰਟ ਨਾਲ ਜੋੜਿਆ ਨਹੀਂ ਜਾ ਸਕੇ',
      cloudSignInFailed: 'OpenAmer Cloud ਸਾਈਨ-ਇਨ ਅਸਫਲ ਰਿਹਾ',
      cloudSignedOutTitle: 'OpenAmer Cloud ਵਿੱਚੋਂ ਸਾਈਨ ਆਉਟ ਕੀਤਾ ਗਿਆ',
      cloudSignedOutMessage: 'OpenAmer Cloud ਸੈਸ਼ਨ ਸਾਫ਼ ਕਰ ਦਿੱਤਾ ਗਿਆ।',
      cloudConnectedTitle: 'ਜੋੜਿਆ ਗਿਆ',
      cloudConnectedPill: 'ਜੋੜਿਆ ਗਿਆ',
      cloudAgentProvisioning: 'ਪ੍ਰੋਵਿਜ਼ਨਿੰਗ ਹੋ ਰਹੀ ਹੈ…',
      remoteUrlTitle: 'ਰਿਮੋਟ URL',
      remoteUrlDesc: 'ਰਿਮੋਟ ਡੈਸ਼ਬੋਰਡ ਬੈਕਐਂਡ ਲਈ ਬੇਸ URL। ਪਾਥ ਪ੍ਰਿਫਿੱਕਸ ਵੀ ਸਮਰਥਿਤ ਹਨ, ਉਦਾਹਰਨ ਲਈ /openamer।',
      probing: 'ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ ਕਿ ਇਹ ਗੇਟਵੇ ਦੀ ਪ੍ਰਮਾਣੀਕਤਾ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ…',
      probeError: "ਇਸ ਗੇਟਵੇ ਤੱਕ ਹਾਲੇ ਪਹੁੰਚ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕੇ। URL ਜਾਂਚੋ — ਜਵਾਬ ਮਿਲਣ 'ਤੇ ਪ੍ਰਮਾਣੀਕਤਾ ਵਿਧੀ ਦਿਖਾਈ ਦੇਵੇਗੀ।",
      signedIn: 'ਸਾਈਨ ਇਨ ਕੀਤਾ ਗਿਆ',
      signIn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
      sshErrNotInstalled:
        "ਰਿਮੋਟ ਹੋਸਟ 'ਤੇ OpenAmer ਇੰਸਟਾਲ ਨਹੀਂ ਕੀਤਾ ਹੋਇਆ। ਉੱਥੇ ਇਸਟਾਲ ਕਰੋ (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) ਜਾਂ OpenAmer ਪਾਥ ਸੈੱਟ ਕਰੋ।",
      sshErrPlatform:
        'ਅਸਮਰਥਿਤ ਰਿਮੋਟ ਪਲੇਟਫਾਰਮ। OpenAmer Desktop SSH ਮੋਡ Linux, macOS ਅਤੇ Windows ਰਿਮੋਟ ਹੋਸਟਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।',
      sshErrTimeout: 'SSH ਕਨੈਕਸ਼ਨ ਦਾ ਸਮਾਂ ਪੁੱਗ ਗਿਆ। ਹੋਸਟ ਅਗੌਲਮ ਜਾਂ ਸੁਫ਼ਿੱਤ ਹੋ ਸਕਦਾ ਹੈ।',
      sshErrUpdateRequired: "Desktop SSH ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਰਿਮੋਟ ਹੋਸਟ 'ਤੇ OpenAmer ਅੱਪਡੇਟ ਕਰੋ।",
      sshErrUnknown: 'SSH ਕਨੈਕਸ਼ਨ ਅਸਫਲ ਰਿਹਾ।',
      profileConnection: profile =>
        `ਇਹ ਕਨੈਕਸ਼ਨ ਸਿਰਫ਼ ਉਦੋਂ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ ਜਦੋਂ “${profile}” ਸਰਗਰਮ ਪ੍ਰੋਫਾਈਲ ਹੋਵੇ। ਇਸ ਦੀ ਵੱਖਰੀ ਸੈਟਿੰਗ ਹਟਾਉਣ ਲਈ ਡਿਫੌਲਟ ਗੇਟਵੇ ਵਰਤੋ ਚੁਣੋ।`,
      cloudTitle: 'OpenAmer ਕਲਾਊਡ',
      cloudSignInTitle: 'OpenAmer ਕਲਾਊਡ',
      cloudOrgRole: role => `ਭੂਮਿਕਾ: ${role}`,
      cloudConnectedTo: name => `${name} ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ।`,
      cloudStatusLabel: status => `ਸਥਿਤੀ: ${status}`,
      signOut: 'ਸਾਈਨ ਆਊਟ',
      signInWith: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`,
      authTitle: 'ਪ੍ਰਮਾਣਿਕਤਾ',
      authSignedInPassword:
        'ਇਹ ਗੇਟਵੇ ਯੂਜ਼ਰਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਤੁਸੀਂ ਸਾਈਨ ਇਨ ਹੋ; ਸੈਸ਼ਨ ਆਪਣੇ ਆਪ ਰਿਫ੍ਰੈਸ਼ ਹੋ ਜਾਂਦਾ ਹੈ।',
      authSignedInOauth: 'ਇਹ ਗੇਟਵੇ OAuth ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਤੁਸੀਂ ਸਾਈਨ ਇਨ ਹੋ; ਸੈਸ਼ਨ ਆਪਣੇ ਆਪ ਰਿਫ੍ਰੈਸ਼ ਹੋ ਜਾਂਦਾ ਹੈ।',
      authNeedsPassword: 'ਇਹ ਗੇਟਵੇ ਯੂਜ਼ਰਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਇਸ ਡੈਸਕਟਾਪ ਐਪ ਨੂੰ ਅਧਿਕਾਰਤ ਕਰਨ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ।',
      authNeedsOauth: provider =>
        `ਇਹ ਗੇਟਵੇ OAuth ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਇਸ ਡੈਸਕਟਾਪ ਐਪ ਨੂੰ ਅਧਿਕਾਰਤ ਕਰਨ ਲਈ ${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ।`,
      tokenTitle: 'ਸੈਸ਼ਨ ਟੋਕਨ',
      tokenDesc: 'REST ਅਤੇ WebSocket ਐਕਸੈਸ ਲਈ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਡੈਸ਼ਬੋਰਡ ਸੈਸ਼ਨ ਟੋਕਨ। ਸੇਵ ਕੀਤੇ ਟੋਕਨ ਨੂੰ ਰੱਖਣ ਲਈ ਖਾਲੀ ਛੱਡੋ।',
      existingToken: value => `ਮੌਜੂਦਾ ਟੋਕਨ ${value}`,
      savedToken: 'ਸੇਵ ਕੀਤਾ ਗਿਆ',
      pasteSessionToken: 'ਸੈਸ਼ਨ ਟੋਕਨ ਪੇਸਟ ਕਰੋ',
      testRemote: 'ਰਿਮੋਟ ਟੈਸਟ ਕਰੋ',
      saveForRestart: 'ਅਗਲੀ ਰੀਸਟਾਰਟ ਲਈ ਸੇਵ ਕਰੋ',
      saveAndReconnect: 'ਸੇਵ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਜੁੜੋ',
      diagnostics: 'ਸਮੱਸਿਆ ਨਿਦਾਨ',
      diagnosticsDesc:
        'ਆਪਣੇ ਫਾਈਲ ਮੈਨੇਜਰ ਵਿੱਚ desktop.log ਦਿਖਾਓ — ਜਦੋਂ ਗੇਟਵੇ ਸ਼ੁਰੂ ਹੋਣ ਵਿੱਚ ਅਸਫਲ ਰਹਿੰਦਾ ਹੈ ਤਾਂ ਇਹ ਲਾਭਦਾਇਕ ਹੁੰਦਾ ਹੈ।',
      openLogs: 'ਲੌਗ ਖੋਲ੍ਹੋ',
      incompleteTitle: 'ਰਿਮੋਟ ਗੇਟਵੇ ਅਧੂਰਾ ਹੈ',
      incompleteSignIn: "ਰਿਮੋਟ 'ਤੇ ਸਵਿਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਰਿਮੋਟ URL ਦਰਜ ਕਰੋ ਅਤੇ ਸਾਈਨ ਇਨ ਕਰੋ।",
      incompleteToken: "ਰਿਮੋਟ 'ਤੇ ਸਵਿਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਰਿਮੋਟ URL ਅਤੇ ਸੈਸ਼ਨ ਟੋਕਨ ਦਰਜ ਕਰੋ।",
      incompleteSignInTest: 'ਟੈਸਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਰਿਮੋਟ URL ਦਰਜ ਕਰੋ ਅਤੇ ਸਾਈਨ ਇਨ ਕਰੋ।',
      incompleteTokenTest: 'ਟੈਸਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਰਿਮੋਟ URL ਅਤੇ ਸੈਸ਼ਨ ਟੋਕਨ ਦਰਜ ਕਰੋ।',
      enterUrlFirst: 'ਪਹਿਲਾਂ ਇੱਕ ਰਿਮੋਟ URL ਦਰਜ ਕਰੋ।',
      restartingTitle: 'ਗੇਟਵੇ ਕਨੈਕਸ਼ਨ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ',
      savedTitle: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਸੇਵ ਹੋ ਗਈਆਂ',
      restartingMessage: 'OpenAmer ਡੈਸਕਟਾਪ ਸੇਵ ਕੀਤੀਆਂ ਸੈਟਿੰਗਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਦੁਬਾਰਾ ਜੁੜੇਗਾ — ਸ਼ੈੱਲ ਖੁੱਲ੍ਹਾ ਰਹੇਗਾ।',
      savedMessage: 'ਅਗਲੀ ਰੀਸਟਾਰਟ ਲਈ ਸੇਵ ਕੀਤਾ ਗਿਆ।',
      connectedTo: (baseUrl, version) => `ਜੁੜਿਆ ਹੋਇਆ ਹੈ ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      reachableTitle: 'ਰਿਮੋਟ ਗੇਟਵੇ ਪਹੁੰਚਯੋਗ ਹੈ',
      signedOutTitle: 'ਸਾਈਨ ਆਊਟ ਹੋ ਗਿਆ',
      signedOutMessage: 'ਰਿਮੋਟ ਗੇਟਵੇ ਸੈਸ਼ਨ ਨੂੰ ਸਾਫ਼ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      failedLoad: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
      signInFailed: 'ਸਾਈਨ-ਇਨ ਅਸਫਲ',
      signOutFailed: 'ਸਾਈਨ-ਆਊਟ ਅਸਫਲ',
      testFailed: 'ਰਿਮੋਟ ਗੇਟਵੇ ਟੈਸਟ ਅਸਫਲ',
      applyFailed: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਲਾਗੂ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
      saveFailed: 'ਗੇਟਵੇ ਸੈਟਿੰਗਾਂ ਸੇਵ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
      sshTitle: 'SSH ਰਾਹੀਂ ਜੁੜੋ',
      sshDesc:
        "OpenAmer ਨੂੰ SSH ਰਾਹੀਂ ਰਿਮੋਟ 'ਤੇ ਲਾਂਚ ਕੀਤਾ ਗਿਆ ਹੈ ਅਤੇ ਇਸ ਐਪ ਨਾਲ ਟਨਲ ਕੀਤਾ ਗਿਆ ਹੈ — ਤੁਹਾਨੂੰ ਖੁਦ ਕੁਝ ਵੀ ਸ਼ੁਰੂ ਕਰਨ ਜਾਂ ਐਕਸਪੋਜ਼ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਹੋਸਟ ਲਈ ਕੰਮ ਕਰਨ ਵਾਲੇ ਕੀ-ਅਧਾਰਿਤ SSH ਐਕਸੈਸ ਦੀ ਲੋੜ ਹੈ।",
      sshTrustHint: 'ਪਹਿਲਾ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੋਸਟ ਕੀ ਭਰੋਸੇਮੰਦ ਅਤੇ ਪਿੰਨ ਕੀਤਾ ਗਿਆ ਹੈ; ਬਾਅਦ ਦੇ ਬਦਲਾਅ ਅਸਫਲ ਹੋ ਜਾਣਗੇ।',
      sshHostTitle: 'ਹੋਸਟ',
      sshHostDesc: 'user@host, ਜਾਂ ~/.ssh/config ਤੋਂ ਇੱਕ ਹੋਸਟ ਐਲੀਅਸ।',
      sshHostPick: 'ਇੱਕ ਹੋਸਟ ਚੁਣੋ…',
      sshHostPickTitle: 'ਹੋਸਟ',
      sshHostPickDesc: '~/.ssh/config ਤੋਂ ਇੱਕ ਹੋਸਟ ਐਲੀਅਸ, ਜਾਂ ਟਾਈਪ ਕਰਨ ਲਈ ਕਸਟਮ।',
      sshHostCustom: 'ਕਸਟਮ (ਮੈਨੁਅਲੀ ਦਰਜ ਕਰੋ)…',
      sshUserTitle: 'ਯੂਜ਼ਰ',
      sshUserDesc: 'ਖਾਲੀ = ~/.ssh/config ਜਾਂ ਤੁਹਾਡਾ ਮੌਜੂਦਾ ਯੂਜ਼ਰ।',
      sshUserPlaceholder: '~/.ssh/config ਤੋਂ',
      sshPortTitle: 'ਪੋਰਟ',
      sshPortDesc: 'ਖਾਲੀ = 22 ਜਾਂ ~/.ssh/config ਪੋਰਟ।',
      sshKeyTitle: 'ਪਛਾਣ ਫਾਈਲ',
      sshKeyDesc: 'ਪ੍ਰਾਈਵੇਟ ਕੀ ਪਾਥ। ਖਾਲੀ = ssh-agent ਜਾਂ ~/.ssh/config।',
      sshOpenAmerPathTitle: 'OpenAmer ਪਾਥ (ਵਿਕਲਪਿਕ)',
      sshOpenAmerPathDesc: 'ਰਿਮੋਟ openamer ਬਾਈਨਰੀ ਦਾ ਪੂਰਾ ਪਾਥ। ਖਾਲੀ = ਆਟੋ-ਡਿਟੈਕਟ।',
      sshOpenAmerPathPlaceholder: 'ਆਟੋ-ਡਿਟੈਕਟ',
      sshTestConnection: 'SSH ਟੈਸਟ ਕਰੋ',
      sshConnect: 'ਜੁੜੋ',
      sshButtonsHint: "ਸੇਵ ਅਗਲੀ ਲਾਂਚ 'ਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ। ਕਨੈਕਟ ਹੁਣੇ ਦੁਬਾਰਾ ਜੁੜਦਾ ਹੈ।",
      sshReachable: (host, platform) => `ਪਹੁੰਚਯੋਗ: ${host} (${platform}) — OpenAmer ਮਿਲ ਗਿਆ`,
      sshIncompleteHost: 'ਕਨੈਕਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ SSH ਹੋਸਟ ਦਰਜ ਕਰੋ।',
      sshErrUnreachable: 'SSH ਰਾਹੀਂ ਉਸ ਹੋਸਟ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ ਜਾ ਸਕਿਆ। ਹੋਸਟ, ਪੋਰਟ ਅਤੇ ਆਪਣੇ ਨੈਟਵਰਕ ਦੀ ਜਾਂਚ ਕਰੋ।',
      sshErrAuth:
        'SSH ਪ੍ਰਮਾਣਿਕਤਾ ਅਸਫਲ ਰਹੀ। ਆਪਣੀ ਕੀ (key) ਨੂੰ ssh-agent (ssh-add) ਵਿੱਚ ਲੋਡ ਕਰੋ ਜਾਂ ~/.ssh/config ਵਿੱਚ IdentityFile ਸੈੱਟ ਕਰੋ — OpenAmer ਗੈਰ-ਇੰਟਰਐਕਟਿਵ ਤਰੀਕੇ ਨਾਲ ssh ਚਲਾਉਂਦਾ ਹੈ।',
      sshErrHostKey:
        'ਪਿਛਲੀ ਵਾਰ ਕਨੈਕਟ ਕਰਨ ਤੋਂ ਬਾਅਦ ਹੋਸਟ ਕੀ (host key) ਬਦਲ ਗਈ ਹੈ। ਤਸਦੀਕ ਕਰੋ ਕਿ ਇਹ ਉਮੀਦ ਕੀਤੀ ਗਈ ਸੀ, ਫਿਰ ssh-keygen -R <host> ਚਲਾਓ ਅਤੇ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋ।'
    },
    credentials: {
      saving: 'ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ',
      pasteKey: 'ਕੁੰਜੀ ਪੇਸਟ ਕਰੋ',
      pasteLabelKey: label => `${label} ਕੁੰਜੀ ਪੇਸਟ ਕਰੋ`,
      optional: 'ਵਿਕਲਪਿਕ',
      enterValueFirst: 'ਪਹਿਲਾਂ ਕੋਈ ਮੁੱਲ ਦਾਖਲ ਕਰੋ।',
      couldNotSave: 'ਪ੍ਰਮਾਣ ਪੱਤਰ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।',
      remove: 'ਹਟਾਓ',
      getKey: 'ਕੁੰਜੀ ਪ੍ਰਾਪਤ ਕਰੋ'
    },
    envActions: {
      credentialActions: 'ਪ੍ਰਮਾਣ ਕਾਰਵਾਈਆਂ',
      manageInKeys: 'API ਕੁਜ਼ੀਆਂ ਵਿੱਚ ਪ੍ਰਬੰਧਿਤ ਕਰੋ',
      docs: 'ਦਸਤਾਵੇਜ',
      hideValue: 'ਮੁੱਲ ਲੁਕਾਓ',
      revealValue: 'ਮੁੱਲ ਦਿਖਾਓ',
      replace: 'ਬਦਲੋ',
      set: 'ਸੈੱਟ ਕਰੋ',
      clear: 'ਸਾਫ਼ ਕਰੋ',
      actionsFor: label => `${label} ਲਈ ਕਾਰਵਾਈਆਂ`
    },
    mcp: {
      catalogEmpty: 'ਕੋਈ ਕੈਟਲੋਗ ਐਂਟਰੀ ਉਪਲਬਧ ਨਹੀਂ।',
      catalogInstalled: 'ਸਥਾਪਿਤ',
      catalogEnabled: 'ਸਮਰੱਧ',
      catalogNeedsInstall: 'ਬਿਲਡ ਦੀ ਲੋੜ ਹੈ',
      catalogInstall: 'ਸਥਾਪਿਤ ਕਰੋ',
      catalogInstalling: 'ਸਥਾਪਿਤ ਕਿਰਾ ਰਿਹਾ ਹੈ...',
      catalogEnvRequired: 'ਸਥਾਪਨ ਤੋਂ ਪਹਿਲਾਂ ਲੋੜੀਂਦੇ ਮੁੱਲ ਭਰੋ।',
      statusConnecting: 'ਜੁੜਿਆ ਜਾ ਰਿਹਾ ਹੈ…',
      statusNeedsAuth: 'ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਲੋੜ ਹੈ',
      statusError: 'ਗ਼ਲਤੀ',
      statusOff: 'ਬੰਦ',
      allServers: 'ਸਾਰੇ ਸਰਵਰ',
      authenticatedTitle: 'ਪ੍ਰਮਾਣੀਕੂਤ',
      waitingForBrowser: 'ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਉਡੀਕ ਹੈ…',
      authenticate: 'ਪ੍ਰਮਾਣੀਕੁਤ ਕਰੋ',
      unsavedConnect: 'ਅਣਸੰਭਾਲੇ — ਜੁੜਨ ਲਈ mcp.json ਸੰਭਾਲੋ।',
      noOutput: 'ਹਾਲੇ ਕੋਈ ਆਉਟਪੁੱਟ ਨਹੀਂ।',
      loading: 'MCP ਸਰਵਰ ਲੋਡ ਕੀਤੇ ਜਾ ਰਹੇ ਹਨ...',
      failedLoad: 'MCP ਕੌਂਫਿਗ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਾ',
      nameRequiredTitle: 'ਨਾਮ ਲੋੜੀਂਦਾ ਹੈ',
      nameRequiredMessage: 'ਇਸ MCP ਸਰਵਰ ਨੂੰ ਕੌਂਫਿਗਰੇਸ਼ਨ ਕੀ ਦਿਓ।',
      objectRequired: 'ਸਰਵਰ ਕੌਂਫਿਗਰੇਸ਼ਨ ਇੱਕ JSON ਆਬਜੈਕਟ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ',
      invalidJson: 'ਅਵੈਧ MCP JSON',
      saveFailed: 'ਸੇਵ ਅਸਫਲ ਰਿਹਾ',
      removeFailed: 'ਹਟਾਉਣਾ ਅਸਫਲ ਰਿਹਾ',
      gatewayUnavailableTitle: 'ਗੇਟਵੇ ਉਪਲਬਧ ਨਹੀਂ',
      gatewayUnavailableMessage: 'MCP ਮੁੜ ਲੋਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਗੇਟਵੇ ਨਾਲ ਮੁੜ ਕਨੈਕਟ ਕਰੋ।',
      reloadedTitle: 'MCP ਟੂਲ ਮੁੜ ਲੋਡ ਕੀਤੇ ਗਏ',
      reloadedMessage: "ਨਵੇਂ ਟੂਲ ਸਕੀਮਾ ਨਵੀਆਂ ਗੱਲਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
      reloadFailed: 'MCP ਰੀਲੋਡ ਅਸਫਲ ਰਿਹਾ',
      savedTitle: 'MCP ਸਰਵਰ ਸੇਵ ਕੀਤਾ ਗਿਆ',
      savedMessage: name => `${name} MCP ਮੁੜ ਲੋਡ ਕਰਨ ਤੋਂ ਬਾਅਦ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`,
      newServer: 'ਨਵਾਂ ਸਰਵਰ',
      reload: 'MCP ਰੀਲੋਡ ਕਰੋ',
      reloading: 'ਰੀਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
      emptyTitle: 'ਕੋਈ MCP ਸਰਵਰ ਨਹੀਂ',
      emptyDesc: 'MCP ਟੂਲਸ ਨੂੰ ਐਕਸਪੋਜ਼ ਕਰਨ ਲਈ ਇੱਕ stdio ਜਾਂ HTTP ਸਰਵਰ ਜੋੜੋ।',
      disabled: 'ਅਸਮਰੱਥ',
      editServer: 'ਸਰਵਰ ਸੋਧੋ',
      name: 'ਨਾਮ',
      serverJson: 'ਸਰਵਰ JSON',
      remove: 'ਹਟਾਓ',
      saveServer: 'ਸਰਵਰ ਸੇਵ ਕਰੋ',
      test: 'ਕਨੈਕਸ਼ਨ ਦੀ ਜਾਂਚ ਕਰੋ',
      testing: 'ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
      testOk: count => `ਜੁੜਿਆ ਹੋਇਆ — ${count} ਟੂਲ${count === 1 ? '' : 's'} ਉਪਲਬਧ`,
      testFailed: 'ਕਨੈਕਸ਼ਨ ਅਸਫਲ ਰਿਹਾ',
      enableServer: name => `${name} ਨੂੰ ਸਮਰੱਥ ਕਰੋ`,
      disableServer: name => `${name} ਨੂੰ ਅਸਮਰੱਥ ਕਰੋ`,
      serverEnabled: name => `${name} ਚਾਲੂ ਹੈ — ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੋਵੇਗਾ।`,
      serverDisabled: name => `${name} ਬੰਦ ਹੈ — ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੋਵੇਗਾ।`,
      toggleFailed: name => `${name} ਨੂੰ ਟੋਗਲ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
      tabServers: 'ਸਰਵਰ',
      tabCatalog: 'ਕੈਟਾਲਾਗ',
      catalogLoading: 'MCP ਕੈਟਾਲਾਗ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
      catalogLoadFailed: 'MCP ਕੈਟਾਲਾਗ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
      catalogInstallStarted: name => `${name} ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ... ਪੂਰਾ ਹੋਣ 'ਤੇ ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੋਵੇਗਾ।`,
      catalogInstallFailed: name => `${name} ਇੰਸਟਾਲ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
      catalogEnvPrompt: name => `${name} ਲਈ ਪ੍ਰਮਾਣ ਪੱਤਰ ਲੋੜੀਂਦੇ ਹਨ`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} ਸਮਰੱਥ ਹੈ`,
      authenticatedMessage: (server, count) => `${server}: ${count} ਟੂਲ`,
      enableTool: tool => `${tool} ਨੂੰ ਸਮਰੱਥ ਕਰੋ`,
      disableTool: tool => `${tool} ਨੂੰ ਅਸਮਰੱਥ ਕਰੋ`
    },
    model: {
      loading: 'ਮੋਡਲ ਕੌਂਫਿਗਰੇਸ਼ਨ ਲੋਡ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      appliesDesc: "ਨਵੀਆਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ। ਸਰਗਰਮ ਚੈਟ ਨੂੰ ਤੁਰੰਤ ਬਦਲਣ ਲਈ ਕੰਪੋਜ਼ਰ ਵਿੱਚ ਮੋਡਲ ਪਿੱਕਰ ਵਰਤੋ।",
      provider: 'ਪ੍ਰਦਾਤਾ',
      model: 'ਮਾਡਲ',
      applying: 'ਲਾਗੂ ਕਰ ਰਿਹਾ ਹੈ...',
      defaultsLabel: 'ਡਿਫਾਲਟ',
      reasoning: 'ਤਰਕ',
      reasoningOff: 'ਬੰਦ',
      defaultsFailed: 'ਮਾਡਲ ਦੇ ਡਿਫਾਲਟ ਸੰਭਾਲਣ ਵਿੱਲ ਅਸਫਲ',
      auxiliaryTitle: 'ਸਹਾਇਕ ਮਾਡਲ',
      resetAllToMain: "ਸਾਰੇ ਮੁੱਖ ਮਾਡਲ 'ਤੇ ਰੀਸੈੱਟ ਕਰੋ",
      auxiliaryDesc:
        "ਸਹਾਇਕ ਕੰਮ ਮੁੱਖ ਮਾਡਲ 'ਤੇ ਹੁੱਧ ਕੰਮ ਕਰਦੇ ਹਨ। ਕਿਸੇ ਵੀ ਕੰਮ ਨੂੰ ਵੱਖਰਾ ਮਾਡਲ ਦੇਣ ਲਈ ਉਸ ਨੂੰ ਬਦਲਣ ਲਈ ਵੱਖਰਾ ਮਾਡਲ ਨਿਰਧਾਰਤ ਕਰੋ।",
      setToMain: "ਮੁੱਖ 'ਤੇ ਸੈੱਟ ਕਰੋ",
      change: 'ਬਦਲੋ',
      autoUseMain: 'ਆਟੋ · ਮੁੱਖ ਮਾਡਲ ਵਰਤੋ',
      providerDefault: '(ਪ੍ਰਦਾਤਾ ਡਿਫਾਲਟ)',
      fallbackAdd: 'ਫਾਲਬੈਕ ਜੋੜੋ',
      fallbackEmpty: 'ਕੋਈ ਫਾਲਬੈਕ ਮਾਡਲ ਨਹੀਂ — ਅਸਫਲ ਹੋਣ ਤੱਕ ਡਿਫਾਲਟ ਮਾਡਲ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।',
      notInCatalog: "ਇਸ ਪ੍ਰਦਾਤਾ ਦੀ ਮਾਡਲ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ — ਕਾਲਾਂ ਬੈਕਅੱਪ 'ਤੇ ਜਾ ਸਕਦੀਆਂ ਹਨ।",
      tasks: {
        vision: {
          label: 'ਵਿਜ਼ਨ',
          hint: 'ਚਿੱਤਰ ਵਿਸ਼ਲੇਸ਼ਣ'
        },
        web_extract: {
          label: 'ਵੈੱਬ ਐਕਸਟ੍ਰੈਕਟ',
          hint: 'ਪੰਨੇ ਦਾ ਸਾਰ'
        },
        compression: {
          label: 'ਸੰਕੁਚਨ',
          hint: 'ਸੰਦਰਭ ਸੰਕੁਚਨ'
        },
        skills_hub: {
          label: 'ਸਕਿਲਾਂ ਹੱਬ',
          hint: 'ਸਕਿਲ ਖੋਜ'
        },
        approval: {
          label: 'ਮਨਜ਼ੂਰੀ',
          hint: 'ਸਮਾਰਟ ਆਟੋ-ਮਨਜ਼ੂਰੀ'
        },
        mcp: {
          hint: 'MCP ਟੂਲ ਰੂਟਿੰਗ',
          label: 'MCP'
        },
        title_generation: {
          label: 'ਟਾਈਟਲ ਜਨਰੇਸ਼ਨ',
          hint: 'ਸੈਸ਼ਨ ਟਾਈਟਲ'
        },
        curator: {
          label: 'ਕਿਉਰੇਟਰ',
          hint: 'ਸਕਿਲ-ਵਰਤੋਂ ਸਮੀਖਿਆ'
        }
      },
      moaDesc:
        'ਨਾਮ ਦਿੱਤੇ ਪ੍ਰੀਸੈੱਟ ਕੌਂਫਿਗਰ ਕਰੋ ਜੋ Mixture of Agents ਪ੍ਰਾਵਾਈਡਰ ਅਧੀਨ ਮਾਡਲਾਂ ਵਜੋਂ ਦਿਸਦੇ ਹਨ। ਐਗ੍ਰੀਗੇਟਰ ਹੀ ਕਿਰਤੀ ਮਾਡਲ ਹੈ - ਇਹ ਟੂਲ ਲੂਪ ਦਾ ਹਰ ਕਦਮ ਚਲਾਉਂਦਾ ਹੈ ਅਤੇ ਚਲਾਉਣ ਦੀ ਜ਼ਿਆਦਾਤਰ ਲਾਗਤ ਇਸਦੇ ਪ੍ਰਾਵਾਈਡਰ ਨੂੰ ਬਿਲ ਹੁੰਦੀ ਹੈ।',
      staleAux: (count, names, provider) =>
        `${count} ਸਹਾਇਕ ਕੰਮ${count === 1 ? '' : 's'} (${names}) ਅਜੇ ਵੀ ${provider} ਉੱਤੇ ਚੱਲਦੇ ਹਨ, ਤੁਹਾਡੇ ਮੁੱਖ ਮਾਡਲ ਉੱਤੇ ਨਹੀਂ।`,
      otherProviders: 'ਹੋਰ ਪ੍ਰਾਵਾਈਡਰ',
      setDefault: 'ਡਿਫਾਲਟ ਸੈੱਟ ਕਰੋ',
      addPreset: 'ਪ੍ਰੀਸੈੱਟ ਜੋੜੋ',
      addReference: 'ਹਵਾਲਾ ਮਾਡਲ ਜੋੜੋ',
      aggregator: 'ਐਗ੍ਰੀਗੇਟਰ'
    },
    keys: {
      loading: 'API ਕੀਜ਼ ਅਤੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਲੋਡ ਕੀਤੇ ਜਾ ਰਹੇ ਹਨ...',
      failedLoad: 'API ਕੀਜ਼ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ',
      empty: 'ਇਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਹਾਲੇ ਕੁਝ ਕੌਂਫਿਗਰ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।'
    },
    providers: {
      connectAccount: 'ਖਾਤਾ ਕਨੈਕਟ ਕਰੋ',
      haveApiKey: 'ਇਸ ਦੀ ਥਾਂ API ਕੀ ਹੈ?',
      intro:
        'ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ — ਕੋਈ API ਕੀ ਕਾਪੀ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ। OpenAmer ਤੁਹਾਡੇ ਲਈ ਐਪ ਵਿੱਚ ਹੀ ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਚਲਾਉਂਦਾ ਹੈ।',
      connected: 'ਕਨੈਕਟ ਕੀਤਾ',
      collapse: 'ਸੰਕੁਚਿਤ ਕਰੋ',
      connectAnother: 'ਹੋਰ ਪ੍ਰਦਾਤਾ ਕਨੈਕਟ ਕਰੋ',
      otherProviders: 'ਹੋਰ ਪ੍ਰਦਾਤਾ',
      disconnect: 'ਡਿਸਕਨੈਕਟ ਕਰੋ',
      disconnectInTerminal: 'ਡਿਸਕਨੈਕਟ ਕਰੋ (ਟਰਮੀਨਲ ਵਿੱਚ ਹਟਾਉਣ ਦਾ ਕਮਾਂਡ ਚੰਗਾ)',
      removedTitle: 'ਖਾਤਾ ਹਟਾਇਆ ਗਿਆ',
      noProviderKeys: 'ਕੋਈ ਪ੍ਰੋਵਾਈਡਰ API ਕੀਆਂ ਉਪਲਬਧ ਨਹੀਂ।',
      searchKeys: 'ਪ੍ਰੋਵਾਈਡਰ ਖੋਜੋ…',
      noKeysMatch: 'ਕੋਈ ਪ੍ਰੋਵਾਈਡਰ ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।',
      localEndpoint: {
        title: 'ਲੋਕਲ / ਕਸਟਮ ਐਂਡਪੌਇੰਟ',
        description: 'OpenAmer ਨੂੰ ਕਿਸੇ ਵੀ OpenAI-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਵੱਲ ਦਿਸਾਓ (Zyphra, vLLM, llama.cpp, Ollama, ਆਦਿ)।'
      },
      loading: 'ਪ੍ਰੋਵਾਈਡਰ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...',
      removeConfirm: provider => `${provider} ਨੂੰ ਹਟਾਓ?`,
      removeExternalGeneric: provider => `${provider} ਦਾ ਪ੍ਰਬੰਧ ਇਸਦੇ ਆਪਣੇ CLI ਰਾਹੀਂ ਹੁੰਦਾ ਹੈ — ਇਸਨੂੰ ਉੱਥੋਂ ਹਟਾਓ।`,
      removeKeyManaged: provider => `${provider} ਨੂੰ API ਕੁੰਜੀ ਨਾਲ ਸੰਰਚਿਤ ਕੀਤਾ ਗਿਆ ਹੈ। ਇਸਨੂੰ API ਕੁੰਜੀਆਂ ਵਿੱਚੋਂ ਹਟਾਓ।`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ਨੂੰ ਡਿਸਕਨੈਕਟ ਕਰੋ? ਇਹ ਕ੍ਰੇਡੈਂਸ਼ੀਅਲ ਨੂੰ ਸਾਫ਼ ਕਰਨ ਲਈ ਟਰਮੀਨਲ ਵਿੱਚ "${command}" ਚਲਾਉਂਦਾ ਹੈ।`,
      removeTerminalRunning: provider => `ਟਰਮੀਨਲ ਵਿੱਚ ${provider} ਡਿਸਕਨੈਕਟ ਚਲਾਇਆ ਜਾ ਰਿਹਾ ਹੈ…`,
      removedMessage: provider => `${provider} ਹਟਾਇਆ ਗਿਆ।`,
      failedRemove: provider => `${provider} ਨੂੰ ਹਟਾਉਣ ਵਿੱਚ ਅਸਫਲ`
    },
    sessions: {
      autoArchiveFailed: 'ਆਟੋ-ਆਰਕਾਈਵ ਅੱਪਡੇਟ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ',
      defaultDirTitle: 'ਡਿਫਾਲਟ ਪ੍ਰੋਜੈਕਟ ਡਾਇਰੈਕਟਰੀ',
      defaultDirDesc:
        'ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਹੋਰ ਫੋਲਡਰ ਨਹੀਂ ਚੁਣਦੇ, ਨਵੇਂ ਸੈਸ਼ਨ ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ। ਇਸਨੂੰ ਖਾਲੀ ਛੱਡ ਦਿਓ ਤਾਂ ਤੁਹਾਡਾ ਹੋਮ ਡਾਇਰੈਕਟਰੀ ਵਰਤੇ ਜਾਵੇਗੀ।',
      defaultDirUpdated: 'ਡਿਫਾਲਟ ਪ੍ਰੋਜੈਕਟ ਡਾਇਰੈਕਟਰੀ ਅੱਪਡੇਟ ਕੀਤੀ ਗਈ — ਇਸ ਨੂੰ ਲਾਗੂ ਕਰਨ ਲਈ ਨਵੀਂ ਚੈਟ (Ctrl/⌘+N) ਸ਼ੁਰੂ ਕਰੋ',
      change: 'ਬਦਲੋ',
      choose: 'ਚੁਣੋ',
      clear: 'ਸਾਫ਼ ਕਰੋ',
      notSet: 'ਸੈਟ ਨਹੀਂ ਕੀਤਾ',
      failedLoad: 'ਆਰਕਾਈਵ ਕੀਤੇ ਸੈਸ਼ਨ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
      unarchiveFailed: 'ਅਨ-ਆਰਕਾਈਵ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ',
      deleteFailed: 'ਮਿਟਾਉਣਾ ਅਸਫਲ ਰਿਹਾ',
      updateDirFailed: 'ਡਿਫਾਲਟ ਡਾਇਰੈਕਟਰੀ ਅੱਪਡੇਟ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ',
      clearDirFailed: 'ਡਿਫਾਲਟ ਡਾਇਰੈਕਟਰੀ ਸਾਫ਼ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ',
      loading: 'ਆਰਕਾਈਵ ਕੀਤੇ ਸੈਸ਼ਨ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…',
      archivedTitle: 'ਆਰਕਾਈਵ ਕੀਤੇ ਸੈਸ਼ਨ',
      archivedIntro:
        'ਆਰਕਾਈਵ ਕੀਤੀਆਂ ਚੈਟਾਂ ਸਾਈਡਬਾਰ ਵਿੱਚ ਲੁਕਵੀਆਂ ਹੁੰਦੀਆਂ ਹਨ, ਪਰ ਉਹਾਂ ਦੇ ਸਾਰੇ ਸੁਨੇਹੇ ਬਣੇ ਰਹਿੰਦੇ ਹਨ। ਕੋਈ ਚੈਟ ਨੂੰ ਆਰਕਾਈਵ ਕਰਨ ਲਈ ਸਾਈਡਬਾਰ ਵਿੱਚ Ctrl/⌘-click ਕਰੋ।',
      emptyArchivedTitle: 'ਕੁਝ ਵੀ ਆਰਕਾਈਵ ਨਹੀਂ ਕੀਤਾ',
      emptyArchivedDesc: 'ਇੱਥੇ ਲੁਕਾਉਣ ਲਈ ਕੋਈ ਚੈਟ ਆਰਕਾਈਵ ਕਰੋ।',
      unarchive: 'ਅਨ-ਆਰਕਾਈਵ ਕਰੋ',
      deletePermanently: "ਪੱਕੀ ਤੌਰ 'ਤੇ ਮਿਟਾਓ",
      restored: 'ਮੁੜ ਬਹਾਲ ਕੀਤਾ ਗਿਆ',
      autoArchiveTitle: 'ਪੁਰਾਣੀਆਂ ਚੈਟਾਂ ਆਪਣੇ ਆਪ ਆਰਕਾਈਵ ਕਰੋ',
      autoArchiveDesc:
        'ਉਹਾਂ ਚੈਟਾਂ ਨੂੰ ਆਪਣੇ ਆਪ ਆਰਕਾਈਵ ਕਰੋ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਕਪੀ ਨਹੀਂ ਛੂਹਿਆ। ਪਿੰਨ ਕੀਤੀਆਂ ਚੈਟਾਂ ਕਦੇ ਵੀ ਆਰਕਾਈਵ ਨਹੀਂ ਹੁੰਦੀਆਂ, ਅਤੇ ਕੁਝ ਵੀ ਮਿਟਾਇਆ ਨਹੀਂ ਜਾਂਦਾ — ਆਰਕਾਈਵ ਕੀਤੀਆਂ ਚੈਟਾਂ ਸਿਰਫ਼ ਇੱਥੇ ਆ ਜਾਂਦੀਆਂ ਹਨ।',
      autoArchiveDaysLabel: 'ਆਰਕਾਈਵ ਕਰਨ ਤੋਂ ਬਾਅਦ',
      autoArchiveDaysUnit: 'ਦਿਨਾਂ ਦੀ ਨਿਸ਼ਕਿਰਿਆ',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `"${title}" ਨੂੰ ਸਥਾਈ ਤੌਰ 'ਤੇ ਮਿਟਾਓ? ਇਸਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।`,
      defaultsTo: label => `ਡਿਫੌਲਟ ਤੌਰ 'ਤੇ ${label} ਹੈ।`
    },
    toolsets: {
      loadingConfig: 'ਕੌਂਫਿਗਰੇਸ਼ਨ ਲੋਡ ਹੋ ਰਹੀ ਹੈ',
      savedTitle: 'ਪ੍ਰਮਾਣ-ਪੱਤਰ ਸੰਭਾਲਿਆ ਗਿਆ',
      removedTitle: 'ਪ੍ਰਮਾਣ-ਪੱਤਰ ਹਟਾਇਆ ਗਿਆ',
      set: 'ਸੈਟ ਕਰੋ',
      notSet: 'ਸੈਟ ਨਹੀਂ ਕੀਤਾ',
      selectedTitle: 'ਪ੍ਰੋਵਾਈਡਰ ਚੁਣਿਆ ਗਿਆ',
      failedLoad: 'ਟੂਲ ਕੌਂਫਿਗਰੇਸ਼ਨ ਲੋਡ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ',
      noProviderOptions:
        'ਇਸ ਟੂਲਸੈੱਟ ਵਿੱਚ ਕੋਈ ਪ੍ਰਵਾਈਡਰ ਵਿਕਲਪ ਨਹੀਂ ਹਨ — ਇਸਨੂੰ ਸਮਰੱਭ ਕਰੋ ਅਤੇ ਇਹ ਤੁਹਾਡੇ ਮੌਜੂਦਾ ਸੈਟਅੱਪ ਨਾਲ ਕੰਮ ਕਰੇਗਾ।',
      noProviders: 'ਇਸ ਵੇਲੇ ਇਸ ਟੂਲਸੈੱਟ ਲਈ ਕੋਈ ਪ੍ਰਵਾਈਡਰ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।',
      ready: 'ਤਿਆਰ',
      needsSignIn: 'ਸਾਈਨ-ਇਨ ਦੀ ਲੋੜ ਹੈ',
      needsSetup: 'ਸੈਟਅੱਪ ਦੀ ਲੋੜ ਹੈ',
      openamerIncluded: 'OpenAmer ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਵਿੱਚ ਸ਼ਾਮਲ — ਸਕ੍ਰਿਪਸ਼ਨ ਸਮਰੱਭ ਕਰਨ ਲਈ OpenAmer Portal ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ।',
      openamerAuthNeededTitle: 'OpenAmer Portal ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ',
      openamerAuthSignIn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
      openamerAuthDoneTitle: 'OpenAmer Portal ਜੁੜਿਆ ਗਿਆ ਹੈ',
      openamerAuthDoneMessage: 'ਤੁਹਾਡੇ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਬੈਕਏਂਡ ਹੁਣ ਸਰਗਰਮ ਹਨ।',
      openamerAuthFailed: 'OpenAmer Portal ਸਾਈਨ-ਇਨ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ',
      noApiKeyRequired: 'ਕੋਈ API ਕੀ ਲੋੜ ਨਹੀਂ ਹੈ।',
      postSetupInstalledHint: 'ਇਨਸਟਾਲ ਹੋਇਆ ਹੈ। ਸੈਟਅੱਪ ਮੁੜ ਚਲਾਓ ਸਿਰਫ਼ ਜੇ ਕੁਝ ਖਰਾਬ ਹੋਵੇ।',
      postSetupRun: 'ਸੈਟਅੱਪ ਚਲਾਓ',
      postSetupRerun: 'ਸੈਟਅੱਪ ਮੁੜ ਚਲਾਓ',
      postSetupInstalled: 'ਇਨਸਟਾਲ ਹੋਇਆ ਹੈ',
      postSetupRunning: 'ਇਨਸਟਾਲ ਹੋ ਰਿਹਾ ਹੈ…',
      postSetupStarting: 'ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ…',
      postSetupCompleteTitle: 'ਸੈਟਅੱਪ ਪੂਰਾ ਹੋਇਆ',
      postSetupErrorTitle: 'ਸੈਟਅੱਪ ਤਰੱਕਾਂ ਪੂਰਾ ਹੋਇਆ',
      webCapabilityUnset: 'ਸੈੱਟ ਨਹੀਂ',
      webUseForSearch: 'ਖੋਜ ਲਈ ਵਰਤੋ',
      webUseForExtract: 'ਐਕਸਟ੍ਰੈਕਟ ਲਈ ਵਰਤੋ',
      webUsedForSearch: 'ਖੋਜ ਬੈਕਐਂਡ',
      webUsedForExtract: 'ਐਕਸਟ੍ਰੈਕਟ ਬੈਕਐਂਡ',
      loadingModels: 'ਮਾਡਲ ਕੈਟਾਲਾਗ ਲੋਡ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      modelSectionTitle: 'ਮਾਡਲ',
      modelInUse: 'ਵਰਤੇ ਜਾ ਰਹੇ ਹਨ',
      modelDefault: 'ਡਿਫੌਲਟ',
      modelInactiveHint: 'ਇਸ ਬੈਕਐਂਡ ਦਾ ਮਾਡਲ ਬਦਲਣ ਲਈ ਪਹਿਲਾਂ ਇਸਨੂੰ ਚੁਣੋ।',
      modelSelectedTitle: 'ਮਾਡਲ ਚੁਣਿਆ ਗਿਆ',
      terminalBackend: {
        sectionTitle: 'ਚਲਾਉਣ ਦਾ ਬੈਕਐਂਡ',
        loading: 'ਚਲਾਉਣ ਵਾਲੇ ਬੈਕਐਂਡਾਂ ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ…',
        failedLoad: 'ਟਰਮੀਨਲ ਬੈਕਐਂਡ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
        ready: 'ਤਿਆਰ',
        needsSetup: 'ਸੈੱਟਅੱਪ ਚਾਹੀਦਾ ਹੈ',
        unavailable: 'ਉਪਲਬਧ ਨਹੀਂ',
        inUse: 'ਵਰਤੇ ਜਾ ਰਹੇ ਹਨ',
        selectedTitle: 'ਬੈਕਐਂਡ ਚੁਣਿਆ ਗਿਆ',
        needsSetupHint: 'ਤੁਸੀਂ ਹੁਣ ਇਹ ਬੈਕਐਂਡ ਚੁਣ ਸਕਤੇ ਹੋ — ਸੈੱਟਅੱਪ ਪੂਰੀ ਹੋਣ ਤੱਕ ਕਮਾਂਡਸ ਅਸਫਲ ਹੋਣਗੀਆਂ।',
        selectedMessage: backend => `ਟਰਮੀਨਲ ਕਮਾਂਡਾਂ ਹੁਣ ${backend} ਰਾਹੀਂ ਚੱਲਦੀਆਂ ਹਨ। ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`,
        failedSelect: backend => `${backend} ਚੁਣਨ ਵਿੱਚ ਅਸਫਲ`
      },
      savedMessage: key => `${key} ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ।`,
      removedMessage: key => `${key} ਹਟਾਇਆ ਗਿਆ।`,
      failedSave: key => `${key} ਸੇਵ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
      failedRemove: key => `${key} ਹਟਾਉਣ ਵਿੱਚ ਅਸਫਲ`,
      failedReveal: key => `${key} ਨੂੰ ਪ੍ਰਗਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
      removeConfirm: key => `.env ਤੋਂ ${key} ਨੂੰ ਹਟਾਓ?`,
      selectedMessage: provider => `${provider} ਹੁਣ ਸਰਗਰਮ ਹੈ।`,
      failedSelect: provider => `${provider} ਚੁਣਨ ਵਿੱਚ ਅਸਫਲ`,
      openamerAuthNeededMessage: provider =>
        `${provider} ਸੰਭਾਲਿਆ ਗਿਆ ਹੈ ਪਰ ਤੁਹਾਡੇ OpenAmer ਪੋਰਟਲ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰਨ ਤੱਕ ਸਰਗਰਮ ਨਹੀਂ ਹੋਵੇਗਾ।`,
      postSetupHint: step =>
        `ਇਸ ਬੈਕਐਂਡ ਨੂੰ ਇੱਕ ਵਾਰ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਹੈ (${step})। ਇਹ ਇਸ ਮਸ਼ੀਨ 'ਤੇ ਚੱਲਦਾ ਹੈ — ਇਸ ਵਿੱਚ ਕੁਝ ਮਿੰਟ ਲੱਗ ਸਕਦੇ ਹਨ।`,
      postSetupCompleteMessage: step => `${step} ਇੰਸਟਾਲ ਕੀਤਾ ਗਿਆ।`,
      postSetupErrorMessage: step => `${step} ਲੌਗ ਦੀ ਜਾਂਚ ਕਰੋ।`,
      postSetupFailed: step => `${step} ਸੈੱਟਅੱਪ ਚਲਾਉਣ ਵਿੱਚ ਅਸਫਲ`,
      webSearchActive: backend => `ਖੋਜ: ${backend}`,
      webExtractActive: backend => `ਐਕਸਟਰੈਕਟ: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ਹੁਣ ਵੈੱਬ ${capability} ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ।`,
      failedSelectCapability: provider => `${provider} ਸੈੱਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
      modelCount: count => `${count} ਮਾਡਲ${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`,
      failedSelectModel: model => `${model} ਚੁਣਨ ਵਿੱਚ ਅਸਫਲ`
    },
    plugins: {
      title: 'ਡੈਸਕਟਾਪ ਪਲੱਗਇਨ',
      blurb:
        'ਇਸ ਐਪ ਵਿੱਚ ਲੋਡ ਕੀਤੇ ਯੂਆਈ ਐਕਸਟੈਂਸ਼ਨ — ਬਿਲਡ ਨਾਲ ਸ਼ਾਮਲ ਜਾਂ ਡੈਸਕਟਾਪ-ਪਲੱਗਇਨ ਫੋਲਡਰ ਵਿੱਚ ਰੱਖੇ ਹੋਏ (OpenAmer ਵੱਲੋਂ ਲਿਖੇ ਐਕਸਟੈਂਸ਼ਨਾਂ ਸਮੇਤ)। ਅਯੋਗ ਕਰਨ ਨਾਲ ਪਲੱਗਇਨ ਤੁਰੰਤ ਅਨਲੋਡ ਹੁੰਦਾ ਹੈ ਅਤੇ ਮੁੜ ਚਾਲੂ ਕਰਨ ਤੋਂ ਬਾਅਦ ਵੀ ਅਯੋਗ ਰਹਿੰਦਾ ਹੈ।',
      count: n => `${n} ਸਥਾਪਤ`,
      openFolder: 'ਪਲੱਗਇਨ ਫੋਲਡਰ ਖੋਲ੍ਹੋ',
      rescan: 'ਮੁੜ ਸਕੈਨ ਕਰੋ',
      reveal: 'ਫਾਈਲ ਮੈਨੇਜਰ ਵਿੱਚ ਦਿਖਾਓ',
      enable: 'ਯੋਗ ਕਰੋ',
      disable: 'ਅਯੋਗ ਕਰੋ',
      failed: 'ਅਸਫਲ',
      empty: 'ਹਾਲੇ ਕੋਈ ਡੈਸਕਟਾਪ ਪਲੱਗਇਨ ਸਥਾਪਤ ਨਹੀਂ ਹੈ।',
      kinds: {
        bundled: 'ਨਾਲ ਸ਼ਾਮਲ',
        disk: 'ਡਿਸਕ ਉੱਤੇ',
        runtime: 'ਰਨਟਾਈਮ'
      },
      manage: 'ਏਜੰਟ ਪਲਗਇਨਾਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ'
    },
    notifications: {
      title: 'ਸੂਚਨਾਵਾਂ',
      intro:
        'ਐਪ ਦੇ ਅੰਦਰਲੇ ਟੋਸਟ ਸੁਨੇਹਿਆਂ ਤੋਂ ਵੱਖਰੀਆਂ, ਡੈਸਕਟਾਪ ਦੀਆਂ ਮੂਲ ਸੂਚਨਾਵਾਂ। ਇਹ ਸਿਰਫ਼ ਇਸ ਡਿਵਾਈਸ ਲਈ ਹਨ — ਹਰ ਕੰਪਿਊਟਰ ਦੀਆਂ ਆਪਣੀਆਂ ਸੈਟਿੰਗਾਂ ਹੁੰਦੀਆਂ ਹਨ।',
      enableAll: 'ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਕਰੋ',
      enableAllDesc: 'ਮੁੱਖ ਸਵਿੱਚ। ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਸਾਰੀਆਂ ਸੂਚਨਾਵਾਂ ਬੰਦ ਕਰਨ ਲਈ ਇਸਨੂੰ ਬੰਦ ਕਰੋ।',
      focusedHint: 'ਕੰਮ ਪੂਰਾ ਹੋਣ ਦੀਆਂ ਸੂਚਨਾਵਾਂ ਸਿਰਫ਼ ਉਦੋਂ ਆਉਂਦੀਆਂ ਹਨ ਜਦੋਂ OpenAmer ਪਿਛੋਕੜ ਵਿੱਚ ਹੋਵੇ।',
      kinds: {
        approval: {
          label: 'ਮਨਜ਼ੂਰੀ ਦੀ ਲੋੜ ਹੈ',
          description: 'ਇੱਕ ਕਮਾਂਡ ਤੁਹਾਡੀ ਮਨਜ਼ੂਰੀ ਜਾਂ ਅਸਵੀਕਾਰ ਦੀ ਉਡੀਕ ਕਰ ਰਹੀ ਹੈ।'
        },
        input: {
          label: 'ਇਨਪੁੱਟ ਦੀ ਲੋੜ ਹੈ',
          description: 'OpenAmer ਨੇ ਕੋਈ ਸਵਾਲ ਪੁੱਛਿਆ ਹੈ ਜਾਂ ਇਸਨੂੰ ਪਾਸਵਰਡ ਜਾਂ ਗੁਪਤ ਜਾਣਕਾਰੀ ਦੀ ਲੋੜ ਹੈ।'
        },
        turnDone: {
          label: 'ਜਵਾਬ ਤਿਆਰ ਹੈ',
          description: 'OpenAmer ਦੇ ਪਿਛੋਕੜ ਵਿੱਚ ਹੋਣ ਦੌਰਾਨ ਇੱਕ ਵਾਰੀ ਪੂਰੀ ਹੋਈ।'
        },
        turnError: {
          label: 'ਵਾਰੀ ਅਸਫਲ ਰਹੀ',
          description: 'ਇੱਕ ਵਾਰੀ ਗਲਤੀ ਨਾਲ ਖਤਮ ਹੋਈ।'
        },
        backgroundDone: {
          label: 'ਪਿਛੋਕੜ ਦਾ ਕੰਮ ਪੂਰਾ ਹੋਇਆ',
          description: 'ਪਿਛੋਕੜ ਵਿੱਚ ਚੱਲ ਰਹੀ ਟਰਮੀਨਲ ਕਮਾਂਡ ਪੂਰੀ ਹੋਈ।'
        },
        credits: {
          label: 'ਕ੍ਰੈਡਿਟ ਚੇਤਾਵਨੀਆਂ',
          description: 'ਕ੍ਰੈਡਿਟ ਦੀ ਪਹੁੰਚ ਰੋਕੀ ਜਾਂ ਬਹਾਲ ਕੀਤੀ ਗਈ ਹੈ।'
        }
      },
      test: 'ਟੈਸਟ ਸੂਚਨਾ ਭੇਜੋ',
      testTitle: 'OpenAmer',
      testBody: 'ਸੂਚਨਾਵਾਂ ਕੰਮ ਕਰ ਰਹੀਆਂ ਹਨ।',
      testSent:
        'ਟੈਸਟ ਭੇਜਿਆ ਗਿਆ। ਜੇ ਕੁਝ ਨਹੀਂ ਦਿਸਦਾ, ਤਾਂ ਆਪਣੇ ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ ਦੀਆਂ ਸੂਚਨਾ ਇਜਾਜ਼ਤਾਂ ਅਤੇ ਧਿਆਨ ਕੇਂਦਰਿਤ ਕਰੋ/ਪਰੇਸ਼ਾਨ ਨਾ ਕਰੋ ਸੈਟਿੰਗਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।',
      testUnsupported: 'ਇਹ ਸਿਸਟਮ ਮੂਲ ਸੂਚਨਾਵਾਂ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ।',
      completionSoundTitle: 'ਪੂਰਾ ਹੋਣ ਦੀ ਧੁਨੀ',
      completionSoundDesc: "ਏਜੰਟ ਦੀ ਵਾਰੀ ਪੂਰੀ ਹੋਣ 'ਤੇ ਵੱਜਦਾ ਹੈ। ਇੱਕ ਪੂਰਵ-ਨਿਰਧਾਰਤ ਧੁਨੀ ਚੁਣੋ ਅਤੇ ਇੱਥੇ ਸੁਣੋ।",
      completionSoundPreview: 'ਸੁਣ ਕੇ ਵੇਖੋ'
    },
    sections: {
      model: 'ਮਾਡਲ',
      chat: 'ਗੱਲਬਾਤ',
      appearance: 'ਦਿੱਖ',
      workspace: 'ਕਾਰਜ-ਖੇਤਰ',
      safety: 'ਸੁਰੱਖਿਆ',
      memory: 'ਯਾਦਦਾਸ਼ਤ ਅਤੇ ਸੰਦਰਭ',
      voice: 'ਆਵਾਜ਼',
      advanced: 'ਉੱਨਤ'
    },
    searchPlaceholder: {
      about: 'OpenAmer ਡੈਸਕਟਾਪ ਬਾਰੇ',
      config: 'ਸੈਟਿੰਗਾਂ ਖੋਜੋ...',
      gateway: 'ਗੇਟਵੇ ਨਾਲ ਕਨੈਕਟ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      keys: 'API ਕੁੰਜੀਆਂ ਖੋਜੋ...',
      mcp: 'MCP ਸਰਵਰ ਖੋਜੋ...',
      sessions: 'ਪੁਰਾਲੇਖ ਕੀਤੇ ਸੈਸ਼ਨ ਖੋਜੋ...'
    },
    modeOptions: {
      light: {
        label: 'ਹਲਕਾ',
        description: 'ਚਮਕਦਾਰ ਡੈਸਕਟਾਪ ਸਤਹਾਂ'
      },
      dark: {
        label: 'ਗੂੜ੍ਹਾ',
        description: 'ਘੱਟ ਚਮਕ ਵਾਲਾ ਕਾਰਜ-ਖੇਤਰ'
      },
      system: {
        label: 'ਸਿਸਟਮ',
        description: 'ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ ਦੀ ਦਿੱਖ ਅਪਣਾਓ'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'ਕੋਈ ਨਹੀਂ',
      noneParen: '(ਕੋਈ ਨਹੀਂ)',
      builtinOnly: 'ਸਿਰਫ਼ ਬਿਲਟ-ਇਨ',
      notSet: 'ਸੈੱਟ ਨਹੀਂ ਕੀਤਾ',
      commaSeparated: 'ਕਾਮਿਆਂ ਨਾਲ ਵੱਖ ਕੀਤੇ ਮੁੱਲ',
      loading: 'OpenAmer ਦੀ ਸੰਰਚਨਾ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
      emptyTitle: 'ਸੰਰਚਿਤ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ',
      emptyDesc: 'ਇਸ ਭਾਗ ਵਿੱਚ ਬਦਲਣਯੋਗ ਸੈਟਿੰਗਾਂ ਨਹੀਂ ਹਨ।',
      failedLoad: 'ਸੈਟਿੰਗਾਂ ਲੋਡ ਨਹੀਂ ਹੋਈਆਂ',
      autosaveFailed: 'ਆਪਣੇ ਆਪ ਸੰਭਾਲਣਾ ਅਸਫਲ ਰਿਹਾ',
      imported: 'ਸੰਰਚਨਾ ਆਯਾਤ ਕੀਤੀ ਗਈ',
      invalidJson: 'ਸੰਰਚਨਾ ਦਾ JSON ਅਵੈਧ ਹੈ',
      keepAwakeTitle: 'ਕੰਪਿਊਟਰ ਜਾਗਦਾ ਰੱਖੋ',
      keepAwakeDesc:
        'ਇਸ ਕੰਪਿਊਟਰ ਨੂੰ ਸਲੀਪ ਮੋਡ ਵਿੱਚ ਜਾਣ ਤੋਂ ਰੋਕੋ ਤਾਂ ਜੋ ਲੰਮੇ ਜਾਂ ਰਾਤ ਭਰ ਚੱਲਣ ਵਾਲੇ ਕੰਮ ਜਾਰੀ ਰਹਿਣ। ਸਕ੍ਰੀਨ ਫਿਰ ਵੀ ਮੱਧਮ ਹੋ ਸਕਦੀ ਹੈ।'
    },
    customEndpoints: {
      title: 'ਕਸਟਮ ਐਂਡਪੌਇੰਟ',
      delete: 'ਐਂਡਪੌਇੰਟ ਹਟਾਓ',
      emptyTitle: 'ਕੋਈ ਕਸਟਮ ਐਂਡਪੌਇੰਟ ਨਹੀਂ',
      emptyDesc: 'ਹੇਠਾਂ OpenAI-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਸ਼ਾਮਲ ਕਰੋ।',
      providerId: 'ਪ੍ਰਦਾਤਾ ID',
      endpointUrl: 'ਐਂਡਪੌਇੰਟ URL',
      defaultModel: 'ਡਿਫਾਲਟ ਮਾਡਲ',
      apiKey: 'API ਕੁੰਜੀ',
      useForNewChats: 'ਨਵੀਆਂ ਚੈਟਾਂ ਲਈ ਵਰਤੋ',
      discover: 'ਮਾਡਲ ਖੋਜੋ',
      newEndpoint: 'ਨਵਾਂ ਐਂਡਪੌਇੰਟ'
    },
    computerUse: {
      checking: 'Computer Use ਸਥਿਤੀ ਜਾਂਚ ਰਹੀ ਹੈ…',
      installHint: 'ਇਸ ਮਸ਼ੀਨ ਨੂੰ ਚਲਾਉਣ ਲਈ ਹੇਠਾਂ cua-driver ਬੈਕਐਂਡ ਇੰਸਟਾਲ ਕਰੋ।',
      screenRecording: 'ਸਕ੍ਰੀਨ ਰਿਕਾਰਡਿੰਗ',
      driverHealth: 'ਡਰਾਈਵਰ ਹੈਲਥ',
      ready: 'Computer Use ਤਿਆਰ ਹੈ। ਏਜੰਟ ਨੂੰ ਕਿਸੇ ਐਪ ਦੀ ਸਕ੍ਰੀਨ ਲੈਣ ਅਤੇ ਕਲਿੱਕ ਕਰਨ ਲਈ ਕਹੋ।'
    },
    uninstall: {
      dangerZone: 'ਖ਼ਤਰਨਾਕ ਜੋਨ',
      confirm: 'ਅਨਇੰਸਟਾਲ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
      action: 'OpenAmer ਅਨਇੰਸਟਾਲ ਕਰੋ',
      guiTitle: 'ਸਿਰਫ਼ Chat GUI ਅਨਇੰਸਟਾਲ ਕਰੋ',
      guiDesc: 'ਇਹ ਡੈਸਕਟਾਪ ਐਪ ਹਟਾਓ। OpenAmer ਏਜੰਟ, ਤੁਹਾਡੀ ਕੌਂਫਿਗ ਅਤੇ ਚੈਟਾਂ ਸਭ ਬਣੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।',
      guiConsequence: 'ਡੈਸਕਟਾਪ Chat GUI (ਇਹ ਐਪ ਅਤੇ ਇਸਦਾ ਡਾਟਾ)',
      liteTitle: 'GUI + ਏਜੰਟ ਅਨਇੰਸਟਾਲ ਕਰੋ, ਮੇਰਾ ਡਾਟਾ ਰੱਖੋ',
      liteDesc: 'ਐਪ ਅਤੇ OpenAmer ਏਜੰਟ ਹਟਾਓ, ਪਰ ਭਵਿੱਖਲੀ ਮੁੜ ਇੰਸਟਾਲ ਲਈ ਕੌਂਫਿਗ, ਚੈਟਾਂ ਅਤੇ ਸਿਕ੍ਰਿਟਸ ਰੱਖੋ।',
      liteConsequence: 'Chat GUI ਅਤੇ OpenAmer ਏਜੰਟ (ਕੌਂਫਿਗ, ਚੈਟਾਂ ਅਤੇ ਸਿਕ੍ਰਿਟਸ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ)',
      fullTitle: 'ਸਭ ਕੁਝ ਅਨਇੰਸਟਾਲ ਕਰੋ',
      fullDesc: 'ਐਪ, ਏਜੰਟ ਅਤੇ ਸਾਰਾ ਯੂਜ਼ਰ ਡਾਟਾ ਹਟਾਓ - ਕੌਂਫਿਗ, ਚੈਟਾਂ, ਨਿਯਤ ਕੰਮ, ਸਿਕ੍ਰਿਟਸ, ਲੌਗ।',
      fullConsequence: 'ਸਭ ਕੁਝ - Chat GUI, OpenAmer ਏਜੰਟ, ਅਤੇ ਤੁਹਾਡੀ ਸਾਰੀ ਕੌਂਫਿਗ, ਚੈਟਾਂ, ਸਿਕ੍ਰਿਟਸ ਅਤੇ ਲੌਗ'
    },
    billingUi: {
      threshold: 'ਥ੍ਰੈਸ਼ਹੋਲਡ',
      thresholdAria: 'ਆਟੋ-ਰਿਫਿਲ ਥ੍ਰੈਸ਼ਹੋਲਡ',
      reloadTo: 'ਮੁੜ ਲੋਡ ਕਰੋ',
      reloadToAria: 'ਆਟੋ-ਰਿਫਿਲ ਮੁੜ ਲੋਡ ਰਕਮ',
      turnOffQuestion: 'ਆਟੋ-ਰਿਫਿਲ ਬੰਦ ਕਰੋ?',
      turnOff: 'ਬੰਦ ਕਰੋ',
      disable: 'ਅਸਮਰੱਥ ਕਰੋ',
      openVerification: 'ਤਸਦੀਕ ਪੰਨਾ ਖੋਲ੍ਹੋ',
      dismiss: 'ਖਾਰਜ ਕਰੋ',
      waiting: 'ਤਸਦੀਕ ਲਿੰਕ ਦੀ ਉਡੀਕ ਹੋ ਰਹੀ ਹੈ…',
      verifyToContinue: 'ਜਾਰੀ ਰੱਖਣ ਲਈ ਤਸਦੀਕ ਕਰੋ',
      openPortal: 'ਪੋਰਟਲ ਖੋਲ੍ਹੋ',
      currentPlan: 'ਮੌਜੂਦਾ ਯੋਜਨਾ',
      scheduled: 'ਨਿਰਧਾਰਿਤ',
      downgrade: 'ਡਾਊਨਗ੍ਰੇਡ',
      backToBilling: "ਬਿਲਿੰਗ 'ਤੇ ਵਾਪਸ",
      plans: 'ਯੋਜਨਾਵਾਂ',
      noPlans: 'ਹੁਣੇ ਬਦਲਣ ਲਈ ਕੋਈ ਯੋਜਨਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      tryAgain: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ'
    },
    memoryProvider: {
      loadFailed: error => `ਮੈਮੋਰੀ ਪ੍ਰਦਾਤਾ ਸੈਟਿੰਗਾਂ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ: ${error}`,
      retry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      loading: 'ਮੈਮੋਰੀ ਪ੍ਰਦਾਤਾ ਸੈਟਿੰਗਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...',
      settingsTitle: label => `${label} ਸੈਟਿੰਗਾਂ`,
      pillSet: label => `${label} ਸੈੱਟ ਹੈ`,
      pillUnset: label => `${label} ਸੈੱਟ ਨਹੀਂ ਹੈ`,
      fullConfig: 'ਪੂਰੀ ਕਨਫਿਗ…'
    }
  },
  skills: {
    toolsetsRefreshFailed: 'ਟੂਲਸੈੱਟਸ ਰਿਫ੍ਰੈਸ਼ ਨਾਲ ਅਸਫਲ ਰਹੇ',
    skillEnabled: 'ਸਕਿੱਲ ਸਮਰੱਥ ਕੀਤਾ ਗਿਆ',
    skillDisabled: 'ਸਕਿੱਲ ਅਸਮਰੱਥ ਕੀਤਾ ਗਿਆ',
    toolsetEnabled: 'ਟੂਲਸੈੱਟ ਸਮਰੱਥ ਕੀਤਾ ਗਿਆ',
    toolsetDisabled: 'ਟੂਲਸੈੱਟ ਅਸਮਰੱਥ ਕੀਤਾ ਗਿਆ',
    sortMostUsed: 'ਸਭ ਤੋਂ ਵੱਧ ਵਰਤੇ ਗਏ',
    sortMostUsedDesc: '↓ ਸਭ ਤੋਂ ਵੱਧ ਵਰਤੇ ਗਏ',
    sortLeastUsedAsc: '↑ ਸਭ ਤੋਂ ਘੱਟ ਵਰਤੇ ਗਏ',
    enableAll: 'ਸਾਰੇ ਸਮਰੱਥ ਕਰੋ',
    disableAll: 'ਸਾਰੇ ਅਸਮਰੱਥ ਕਰੋ',
    disableUnused: 'ਅਣਵਰਤੇ ਅਸਮਰੱਥ ਕਰੋ',
    bulkNoChange: 'ਬਦਲਣ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ।',
    provenance: {
      agent: 'ਸਿੱਖ ਲਿਆ ਗਿਆ',
      bundled: 'ਬਿਲਟ-ਇਨ',
      hub: 'ਹੱਬ'
    },
    changesApplyNewSessions: "ਬਦਲਾਅ ਨਵੀਆਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
    skillUpdated: 'ਸਕਿੱਲ ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ',
    edit: 'ਸੋਧੋ',
    archive: 'ਆਰਕਾਈਵ ਕਰੋ',
    tabSkills: 'ਕੌਸਲਾਂ',
    tabToolsets: 'ਟੂਲਾਂ',
    tabHub: 'ਬ੍ਰਾਉਜ਼ ਹੱਬ',
    all: 'ਸਾਰੇ',
    searchSkills: 'ਕੌਸਲਾਂ ਖੋਜੋ...',
    searchToolsets: 'ਟੂਲਾਂ ਖੋਜੋ...',
    refresh: 'ਕੌਸਲਾਂ ਤਾਜ਼ਾ ਕਰੋ',
    refreshing: 'ਕੌਸਲਾਂ ਤਾਜ਼ਾ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ',
    loading: 'ਸਮਰੱਥਾਵਾਂ ਲੋਡ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...',
    noSkillsTitle: 'ਕੋਈ ਕੌਸਲ ਨਹੀਂ ਮਿਲੀਆਂ',
    noSkillsDesc: 'ਕੋਈ ਵਧੇਰੇ ਵਿਆਪੀ ਜਾਂ ਵੱਖਰੀ ਸ਼੍ਰੇਣੀ ਨਾਲ ਖੋਜ ਕਰੋ।',
    noToolsetsTitle: 'ਕੋਈ ਟੂਲਸੈੱਟ ਨਹੀਂ ਮਿਲੇ',
    noToolsetsDesc: 'ਕੋਈ ਵਧੇਰੇ ਵਿਆਪੀ ਖੋਜ ਪ੍ਰਵਾਨ ਕਰੋ।',
    noDescription: 'ਕੋਈ ਵੇਰਵਾ ਨਹੀਂ।',
    configured: 'ਕੌਂਫਿਗਰ ਕੀਤਾ',
    needsKeys: 'ਕੀਜ਼ਾਂ ਦੀ ਲੋੜ ਹੈ',
    visionModelHint:
      'ਵਿਜ਼ਨ ਤੁਹਾਡੀ ਸਹਾਇਕ ਮਾਡਲ ਕੌਂਫਿਗਰੇਸ਼ਨ ਵਰਤਦੀ ਹੈ — ਚਿੱਤਰ-ਸਮਰੱਥ ਮਾਡਲ ਉੱਥੇ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ, ਹਰ ਪ੍ਰਦਾਤਾ ਲਈ ਵੱਖਰਾ ਨਹੀਂ।',
    visionModelLink: 'ਸੈਟਿੰਗਾਂ → ਮਾਡਲਾਂ ਵਿੱਚ ਵਿਜ਼ਨ ਮਾਡਲ ਚੁਣੋ',
    skillsLoadFailed: 'ਕੌਸਲਾਂ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀਆਂ',
    skillArchivedTitle: 'ਸਕਿੱਲ ਆਰਕਾਈਵ ਕੀਤਾ ਗਿਆ',
    skillArchivedMessage: 'openamer curator restore ਰਾਹੀਂ ਬਹਾਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
    hub: {
      searchPlaceholder: 'ਸਕਿੱਲ ਹੱਬ ਖੋਜੋ',
      search: 'ਖੋਜੋ',
      searching: 'ਖੋਜ ਜਾਰੀ ਹੈ...',
      connectingHubs: 'ਸਕਿੱਲ ਹੱਬਾਂ ਨਾਲ ਜੁੜ ਰਿਹਾ ਹੈ...',
      connectedHubs: 'ਜੁੜੇ ਹੱਬ:',
      featured: 'ਵਿਸ਼ੇਸ਼ ਸਕਿੱਲਾਂ',
      landingHint: 'ਅਧਿਕਾਰਤ ਇੰਡੈਕਸ, GitHub ਅਤੇ ਭਾਈਚਾਰਕ ਸਰੋਤਾਂ ਤੋਂ ਸਥਿਤਾਪਿਤ ਕਰਨ ਯੋਗ ਸਕਿੱਲਾਂ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਹੱਬ ਖੋਜੋ।',
      noResults: 'ਹੱਬ ਵਿੱਚ ਕੋਈ ਮੇਲ ਖਾਂ ਸਕਿੱਲ ਨਹੀਂ ਮਿਲੀ।',
      installed: 'ਸਥਿਤਾਪਿਤ',
      install: 'ਸਥਿਤਾਪਿਤ ਕਰੋ',
      installing: 'ਸਥਿਤਾਪਿਤ ਕਰ ਰਿਹਾ ਹੈ...',
      uninstall: 'ਅਸਥਿਤਾਪਿਤ ਕਰੋ',
      uninstalling: 'ਅਸਥਿਤਾਪਿਤ ਕਰ ਰਿਹਾ ਹੈ...',
      updateAll: 'ਸਥਿਤਾਪਿਤ ਅੱਪਡੇਟ ਕਰੋ',
      updating: 'ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ...',
      preview: 'ਝਲਕ',
      scan: 'ਸਕੈਨ ਕਰੋ',
      scanning: 'ਸਕੈਨ ਕਰ ਰਿਹਾ ਹੈ...',
      close: 'ਬੰਦ ਕਰੋ',
      files: 'ਫ਼ਾਈਲਾਂ',
      noReadme: 'ਇਸ ਸਕਿੱਲ ਲਈ ਕੋਈ SKILL.md ਝਲਕ ਨਹੀਂ ਹੈ।',
      trust: {
        builtin: 'ਅੰਦਰੂਨੀ',
        trusted: 'ਭਰੋਸੇਯੋਗ',
        community: 'ਭਾਈਚਾਰਾ'
      },
      verdictSafe: 'ਸੁਰੱਖਿਅਤ',
      verdictCaution: 'ਸਾਵਧਾਨ',
      verdictDangerous: 'ਖ਼ਤਰਨਾਕ',
      policyAllow: 'ਇੰਸਟਾਲ ਦੀ ਇਜਾਜ਼ਤ ਹੈ',
      policyAsk: 'ਇੰਸਟਾਲ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਮੀਖਿਆ ਕਰੋ',
      policyBlock: 'ਨੀਤੀ ਰਾਹੀਂ ਇੰਸਟਾਲ ਬ੍ਲਾਕ ਹੈ',
      noFindings: 'ਕੋਈ ਸੁਰੱਖਿਆ ਖੋਜ ਨਤੀਜੇ ਨਹੀਂ ਮਿਲੇ।',
      updateStarted: 'ਸਥਾਪਿਆ ਗਿਆ ਸਕਿੱਲਾਂ ਅੱਪਡੇਟ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...',
      actionFailed: 'ਸਕਿੱਲ ਕਾਰਵਾਈ ਅਸਫਲ',
      actionLog: 'ਕਾਰਵਾਈ ਲੌਗ',
      loadFailed: 'ਸਕਿੱਲ ਹੱਬ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ',
      previewFailed: 'ਸਕਿੱਲ ਝਲਕ ਅਸਫਲ',
      scanFailed: 'ਸੁਰੱਖਿਆ ਸਕੈਨ ਅਸਫਲ',
      searchFailed: 'ਹੱਬ ਖੋਜ ਅਸਫਲ',
      resultCount: (count, ms) => `${count} ਨਤੀਜਾ${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `ਸਮਾਂ ਖਤਮ ਹੋ ਗਿਆ: ${sources}`,
      findings: count => `${count} ਖੋਜ${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...`,
      uninstallStarted: name => `${name} ਨੂੰ ਅਨ-ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...`
    },
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} ਟੂਲਸੈੱਟ ਚਾਲੂ ਹਨ`,
    configureToolset: label => `${label} ਨੂੰ ਕੌਂਫਿਗਰ ਕਰੋ`,
    toggleToolset: label => `${label} ਟੂਲਸੈੱਟ ਟੋਗਲ ਕਰੋ`,
    appliesToNewSessions: name => `${name} ਨਵੇਂ ਸੈਸ਼ਨਾਂ 'ਤੇ ਲਾਗੂ ਹੁੰਦਾ ਹੈ।`,
    failedToUpdate: name => `${name} ਨੂੰ ਅਪਡੇਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    sortAlpha: 'ਅ–ਹ',
    bulkUpdated: count => `ਨਵੇਂ ਸੈਸ਼ਨਾਂ ਲਈ ${count} ${count === 1 ? 'item' : 'items'} ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ।`,
    usageCount: count => `ਵਰਤਿਆ ਗਿਆ ${count}×`,
    emptyNoneFound: noun => `ਕੋਈ ${noun} ਨਹੀਂ ਮਿਲਿਆ`,
    emptyNothingMatches: query => `ਕੋਈ ਵੀ “${query}” ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।`,
    emptyNoneAvailable: noun => `ਅਜੇ ਤੱਕ ਕੋਈ ${noun} ਉਪਲਬਧ ਨਹੀਂ ਹੈ।`,
    tabPlugins: 'ਪਲਗਇਨਾਂ',
    searchPlugins: 'ਪਲਗਇਨਾਂ ਖੋਜੋ...',
    pluginsCount: n => `${n} ਪਲੱਗਇਨ`,
    pluginsEmptyTitle: 'ਕੋਈ ਪਲਗਇਨ ਨਹੀਂ ਮਿਲੀ',
    pluginsEmptyDesc:
      'ਉੱਪਰ ਦਿੱਤੇ ਗਿਟ ਰਿਪੋਜ਼ਿਟਰੀ ਤੋਂ ਇੱਕ ਇੰਸਟਾਲ ਕਰੋ — ਏਜੰਟ ਪਲਗਇਨਾਂ ਸක්‍ਰਿਯ ਹੋਣ ਤੱਕ ਨਿਸ਼ਕਿਰਿਆ ਰਹਿੰਦੀਆਂ ਹਨ।',
    pluginsNoMatch: 'ਖੋਜ ਨਾਲ ਕੋਈ ਪਲਗਇਨ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ',
    pluginsLoadFailed: 'ਪਲਗਇਨਾਂ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀਆਂ',
    pluginsInstall: 'ਇੰਸਟਾਲ ਕਰੋ',
    pluginsInstallOk: name => `ਪਲਗਇਨ "${name}" ਇੰਸਟਾਲ ਹੋ ਗਈ`,
    pluginsInstallFailed: 'ਇੰਸਟਾਲੇਸ਼ਨ ਫੇਲ ਹੋ ਗਈ',
    pluginsInstallPlaceholder: 'owner/repo ਜਾਂ https://github.com/owner/repo',
    pluginsRescan: 'ਦੁਬਾਰਾ ਸਕੈਨ ਕਰੋ',
    pluginsRescanFailed: 'ਦੁਬਾਰਾ ਸਕੈਨ ਫੇਲ ਹੋ ਗਿਆ',
    pluginsStatusDisabled: 'ਅਸਮਰੱਥ',
    pluginsStatusEnabled: 'ਸਮਰੱਥ',
    pluginsSearchFailed: 'GitHub ਖੋਜ ਫੇਲ ਹੋ ਗਈ',
    pluginsDiscoverAction: query => `GitHub 'ਤੇ "${query}" ਖੋਜੋ`,
    pluginsDiscoverResults: (n, query) => `${n} ਰਿਪੋਜ਼ਟਰੀਆਂ openamer-plugin ਟੈਗ ਵਾਲੀਆਂ "${query}" ਲਈ`,
    pluginsDiscoverEmpty: query =>
      `GitHub 'ਤੇ "${query}" ਲਈ ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ — ਖੋਜ ਸਿਰਫ਼ openamer-plugin ਟਾਪਿਕ ਵਾਲੀਆਂ ਰਿਪੋਜ਼ਿਟਰੀਆਂ ਨੂੰ ਲੱਭਦੀ ਹੈ, ਅਤੇ ਬਿਨਾਂ ਪ੍ਰਮਾਣਿਕਤਾ ਵਾਲੀ GitHub ਖੋਜ ਦੀ ਸੀਮਾ ਹੁੰਦੀ ਹੈ। ਇਸ ਦੀ ਬਜਾਏ ਉੱਪਰ ਸਹੀ owner/repo ਇੰਸਟਾਲ ਕਰੋ।`,
    pluginsStatusInactive: 'ਨਿਸ਼ਕਿਰਿਆ',
    pluginsToggleFailed: 'ਪਲਗਇਨ ਦੀ ਸਥਿਤੀ ਨਹੀਂ ਬਦਲੀ ਜਾ ਸਕੀ'
  },
  starmap: {
    title: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼',
    close: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼ ਬੰਦ ਕਰੋ',
    refresh: 'ਰਿਫ਼ਰੈਸ਼ ਕਰੋ',
    memory: 'ਮੈਮਰੀ',
    filterAll: 'ਸਭ',
    filterUsed: 'ਵਰਤਿਆ ਗਿਆ',
    filterLearned: 'ਸਿੱਖਿਆ ਗਿਆ',
    viewGraph: 'ਗ੍ਰਾਫ਼',
    loadFailed: 'ਮੈਮਰੀ ਗ੍ਰਾਫ਼ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ',
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
    emptyTitle: 'ਹਾਲੇ ਕੁਝ ਨਹੀਂ ਸਿੱਖਿਆ ਗਿਆ',
    emptyDesc: 'ਜਿਵੇਂ OpenAmer ਤੁਹਾਡੇ ਕੰਮ ਲਈ ਹੁਨਰ ਅਤੇ ਮੈਮਰੀਆਂ ਬਣਾਉਂਦਾ ਹੈ, ਉਹ ਇੱਥੇ ਦਿਸਦੀਆਂ ਹਨ।',
    share: 'ਨਕਸ਼ਾ ਸਾਂਝਾ ਕਰੋ',
    shareHint:
      'ਇਹ ਨਕਸ਼ਾ ਸਾਂਝਾ ਕਰਨ ਲਈ ਕੋਡ ਕਾਪੀ ਕਰੋ, ਜਾਂ ਲੋਡ ਕਰਨ ਲਈ ਕੋਈ ਕੋਡ ਪੇਸਟ ਕਰੋ। ਇਸ ਵਿੱਚ ਸਿਰਫ਼ ਲੇਆਉਟ ਹੈ, ਤੁਹਾਡੀ ਮੈਮਰੀ ਜਾਂ ਹੁਨਰ ਦਾ ਪਠ ਨਹੀਂ।',
    shareTitle: 'ਨਕਸ਼ਾ ਇਮਪੋਰਟ / ਐਕਸਪੋਰਟ ਕਰੋ',
    sharePlaceholder: 'ਨਕਸ਼ੇ ਦਾ ਕੋਡ ਪੇਸਟ ਕਰੋ…',
    copy: 'ਨਕਸ਼ੇ ਦਾ ਕੋਡ ਕਾਪੀ ਕਰੋ',
    copied: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
    importMap: 'ਨਕਸ਼ਾ ਇਮਪੋਰਟ ਕਰੋ',
    importBtn: 'ਲੋਡ ਕਰੋ',
    importEmpty: 'ਨਕਸ਼ਾ ਲੋਡ ਕਰਨ ਲਈ ਮੈਪ ਕੋਡ ਪੇਸਟ ਕਰੋ।',
    importedBadge: 'ਆਯਾਤਿਤ ਨਕਸ਼ਾ',
    resetToMine: "ਮੇਰੇ ਨਕਸ਼ੇ 'ਤੇ ਵਾਪਸ",
    subtitle: (nodes, clusters) => `${nodes} ਹੁਨਰ ${clusters} ਸ਼੍ਰੇਣੀਆਂ ਵਿੱਚ`,
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} ਵਾਲਾ ਨਕਸ਼ਾ ਲੋਡ ਕੀਤਾ।`
  },
  agents: {
    close: 'ਏਜੰਟ ਬੰਦ ਕਰੋ',
    title: 'ਟ੍ਰੀ ਸਪਾਊਨ ਕਰੋ',
    subtitle: 'ਮੌਜੂਦਾ ਟਰਨ ਲਈ ਲਾਈਵ ਸਬ-ਏਜੰਟ ਸਰਗਰਮੀ।',
    emptyTitle: 'ਕੋਈ ਲਾਈਵ ਸਬ-ਏਜੰਟ ਨਹੀਂ',
    emptyDesc: 'ਜਦੋਂ ਕੋਈ ਟਰਨ ਕੰਮ ਸੌਂਪਦਾ ਹੈ, ਚਾਈਲਡ ਏਜੰਟ ਆਪਣੀ ਪ੍ਰਗਤੀ ਇੱਥੇ ਦਿਖਾਉਂਦੇ ਹਨ।',
    running: 'ਚੱਲ ਰਿਹਾ ਹੈ',
    failed: 'ਅਸਫਲ',
    done: 'ਪੂਰਾ',
    streaming: 'ਸਟ੍ਰੀਮਿੰਗ',
    files: 'ਫਾਈਲਾਂ',
    ageNow: 'ਹੁਣ',
    moreFiles: count => `+${count} ਹੋਰ ਫਾਈਲਾਂ`,
    delegation: index => `ਡੈਲੀਗੇਸ਼ਨ ${index}`,
    workers: count => `${count} ਵਰਕਰ`,
    workersActive: count => `${count} ਸਰਗਰਮ`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ਸਰਗਰਮ`,
    failedCount: count => `${count} ਅਸਫਲ`,
    toolsCount: count => `${count} ਟੂਲ`,
    filesCount: count => `${count} ਫ਼ਾਈਲਾਂ`,
    updatedAgo: age => `ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ ${age}`,
    ageSeconds: seconds => `${seconds} ਸਕਿੰਟ ਪਹਿਲਾਂ`,
    ageMinutes: minutes => `${minutes} ਮਿੰਟ ਪਹਿਲਾਂ`,
    ageHours: hours => `${hours} ਘੰਟੇ ਪਹਿਲਾਂ`,
    ageDays: days => `${days} ਦਿਨ ਪਹਿਲਾਂ`,
    durationSeconds: seconds => `${seconds} ਸਕਿੰਟ`,
    durationMinutes: (minutes, seconds) => `${minutes} ਮਿੰਟ ${seconds} ਸਕਿੰਟ`,
    tokens: value => `${value} ਟੋਕਨ`
  },
  commandCenter: {
    close: 'ਕਮਾਂਡ ਸੈਂਟਰ ਬੰਦ ਕਰੋ',
    paletteTitle: 'ਕਮਾਂਡ ਪੈਲੇਟ',
    back: 'ਵਾਪਸ',
    searchPlaceholder: 'ਸੈਸ਼ਨ, ਵਿਊ ਅਤੇ ਕਿਰਿਆਵਾਂ ਖੋਜੋ',
    goTo: 'ਜਾਓ',
    goToSession: "ਸੈਸ਼ਨ 'ਤੇ ਜਾਓ",
    branches: 'ਬ੍ਰਾਂਚ',
    commands: 'ਕਮਾਂਡ',
    commandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ',
    appearance: 'ਦਿਖਾਵਟ',
    settings: 'ਸੈਟਿੰਗਜ਼',
    changeTheme: 'ਥੀਮ ਬਦਲੋ',
    changeColorMode: 'ਰੰਗ ਮੋਡ ਬਦਲੋ…',
    pets: {
      title: 'ਪਾਲਤੂ',
      placeholder: 'ਪਾਲਤੂ ਖੋਜੋ…',
      loading: 'ਪੈਟਡੈਕ्स ਗੈਲਰੀ ਲੋਡ ਹੋ ਰਹੀ ਹੈ…',
      error: 'ਪੈਟਡੈਕ्स ਗੈਲਰੀ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ।',
      staleBackend: 'ਪਾਲਤੂਆਂ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ OpenAmer ਮੁੜ ਚਾਲੂ ਕਰੋ — ਬੈਕਐਂਡ ਇਸ ਵਿਸ਼ੇਸ਼ਤਾ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਹੈ।',
      empty: 'ਕੋਈ ਮੈਚ ਕਰਨ ਵਾਲੇ ਪਾਲਤੂ ਨਹੀਂ।',
      turnOff: 'ਬੰਦ ਕਰੋ',
      turnOn: 'ਚਾਲੂ ਕਰੋ',
      installed: 'ਇੰਸਟਾਲ ਕੀਤੇ',
      generatedTag: 'ਬਣਾਏ',
      adoptFailed: 'ਉਸ ਪਾਲਤੂ ਨੂੰ ਅਪਨਾਇ ਨਹੀਂ ਸਕੇ।',
      toggleFailed: 'ਪਾਲਤੂ ਨੂੰ ਚਾਲੂ/ਬੰਦ ਨਹੀਂ ਕਰ ਸਕੇ।',
      noneAvailable: 'ਕੋਈ ਪਾਲਤੂ ਉਪਲਬਧ ਨਹੀਂ — ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਇੱਕ ਚੁਣੋ।'
    },
    generatePet: {
      title: 'ਇੱਕ ਪੇਟ ਜਨਮੀ',
      placeholder: 'ਪੇਟ ਦਾ ਵੇਰਵ ਕਰੋ ਤਾਂ ਕਿ ਜਨਮੀ...',
      promptHint: 'ਵੇਰਵ ਲਿਖੋ, ਫਿਰ ਚਾਰ ਰੂਪਾਂ ਬਣਾਉਣ ਲਈ Enter ਦਬਾਓ।',
      readyHint: 'ਆਪਣੇ ਵੇਰਵ ਤੋਂ ਚਾਰ ਰੂਪਾਂ ਬਣਾਉਣ ਲਈ Enter ਦਬਾਓ।',
      generate: 'ਜਨਮੀ',
      generating: 'ਜਨਮੀ ਹੋ ਰਹੀ ਹੈ...',
      retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      hatch: 'ਸਫੂਟੋ',
      spawning: 'ਪ੍ਰਗਟ ਹੋ ਰਹੀ ਹੈ...',
      hatching: 'ਤੁਹਾਡਾ ਪੇਟ ਸਫੂਟ ਰਿਹਾ ਹੈ...',
      hatchingSub: 'ਇਸਨੂੰ ਜੀਵੰਤ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      hatched: 'ਇਹ ਸਫੂਟ ਗਿਆ!',
      hatchComposing: 'ਇਸਨੂੰ ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
      hatchSaving: 'ਲਗਭਗ ਹੋ ਗਿਆ...',
      namePlaceholder: 'ਆਪਣੇ ਪੇਟ ਨੂੰ ਨਾਮ ਦਿਓ',
      staleBackend: 'ਪੇਟ ਜਨਮੀ ਕਰਨ ਲਈ OpenAmer ਅੱਪਡੇਟ ਕਰੋ।',
      backgroundHint: 'ਤੁਸੀਂ ਇਸਨੂੰ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ — ਕੰਮ ਪੂਰਾ ਹੋਣ ਤੇ OpenAmer ਤੁਹਾਨੂੰ ਸੂਚਿਤ ਕਰੇਗਾ।',
      slowProviderHint: 'ਇਸ ਵਿੱਚ ਕਈ ਮਿੰਟ ਲੱਗ ਸਕਦੀਆਂ ਹਨ',
      remix: 'ਰੀਮਿਕਸ',
      remixConfirmTitle: 'ਇਸ ਰੂਪ ਦਾ ਰੀਮਿਕਸ ਕਰੇਂ?',
      hatchRow: (_state, done, total) => `ਫਰੇਮ ${done} of ${total} ਦਾ ਸਕੈਚ ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...`,
      remixConfirmBody:
        'ਇਹ ਇਸ ਨੂੰ ਸ਼ੁਰੂਆਤੀ ਬਿੰਦੂ ਵਜੋਂ ਵਰਤ ਕੇ ਡਰਾਫਟਾਂ ਦਾ ਇੱਕ ਨਵਾਂ ਸੈੱਟ ਤਿਆਰ ਕਰਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਕਈ ਮਿੰਟ ਲੱਗ ਸਕਦੇ ਹਨ।',
      genericError: 'ਜਨਰੇਸ਼ਨ ਫੇਲ ਹੋ ਗਈ — ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਕੋਈ ਸੁਝਾਅ ਚੁਣੋ।',
      referenceImageTooLarge: 'ਰੇਫਰੈਂਸ ਇਮੇਜ ਬਹੁਤ ਵੱਡੀ ਹੈ। 16 MB ਤੋਂ ਘੱਟ ਵਾਲੀ ਵਰਤੋ।',
      referenceImageInvalid: 'ਉਸ ਰੇਫਰੈਂਸ ਇਮੇਜ ਨੂੰ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। PNG, JPG, WebP, ਜਾਂ GIF ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      adopt: 'ਅਪਣਾਓ',
      startOver: 'ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ'
    },
    sections: {
      system: 'ਸਿਸਟਮ',
      usage: 'ਵਰਤੋਂ',
      maintenance: 'ਰੱਖ-ਰਖਾਅ',
      sessions: 'ਸੈਸ਼ਨ'
    },
    sectionDescriptions: {
      maintenance: 'ਡਾਇਗਨੋਸਟਿਕਸ, ਬੈਕਅੱਪ, ਕਿਉਰੇਟਰ ਅਤੇ ਮੈਮਰੀ ਡਾਟਾ',
      sessions: 'ਸੈਸ਼ਨ ਲੱਭੋ ਅਤੇ ਪ੍ਰਬੰਧਿਤ ਕਰੋ',
      system: 'ਸਥਿਤੀ, ਲੌਗ ਅਤੇ ਸਿਸਟਮ ਕਾਰਵਾਈਆਂ',
      usage: 'ਟੋਕਨ, ਲਾਗਤ ਅਤੇ ਹੁਨਰਾ ਸਕਿੱਲ ਸਰਗਰਮੀ'
    },
    nav: {
      newChat: {
        title: 'ਨਵੀਂ ਸੈਸ਼ਨ',
        detail: 'ਨਵੀਂ ਤਾਜ਼ਾ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਕਰੋ'
      },
      settings: {
        title: 'ਸੈਟਿੰਗਾਂ',
        detail: 'OpenAmer ਡੈਸਕਟਾਪ ਕੌਂਫਿਗਰ ਕਰੋ'
      },
      skills: {
        title: 'ਸਮਰੱਥਾਵਾਂ',
        detail: 'ਸਕਿੱਲਾਂ, ਟੂਲ ਅਤੇ MCP ਸਰਵਰ'
      },
      messaging: {
        title: 'ਸੁਨੇਹਾ',
        detail: 'Telegram, Slack, Discord ਅਤੇ ਹੋਰ ਸੈਟ ਅੱਪ ਕਰੋ'
      },
      artifacts: {
        title: 'ਕਲਾਵਟ',
        detail: 'ਬਣਾਏ ਆਉਟਪੁੱਟ ਬ੍ਰਾਊਜ਼ ਕਰੋ'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'ਸੈਸ਼ਨ ਪੈਨਲ',
        detail: 'ਸੈਸ਼ਨ ਲੱਭੋ, ਪਿੰਨ ਕਰੋ ਅਤੇ ਪ੍ਰਬੰਧਿਤ ਕਰੋ'
      },
      system: {
        title: 'ਸਿਸਟਮ ਪੈਨਲ',
        detail: 'ਗੇਟਵੇ ਦੀ ਸਥਿਤੀ, ਲੌਗ, ਮੁੜ ਚਾਲੂ ਕਰੋ/ਅੱਪਡੇਟ ਕਰੋ'
      },
      usage: {
        title: 'ਵਰਤੋਂ ਪੈਨਲ',
        detail: 'ਟੋਕਨ, ਲਾਗਤ ਅਤੇ ਹੁਨਰ ਸਰਗਰਮੀ'
      }
    },
    providerNavigate: 'ਨੈਵੀਗੇਟ ਕਰੋ',
    providerSessions: 'ਸੈਸ਼ਨਾਂ',
    refresh: 'ਰਿਫਰਸ਼ ਕਰੋ',
    refreshing: 'ਰਿਫਰਸ਼ ਹੋ ਰਿਹਾ ਹੈ...',
    noResults: 'ਕੋਈ ਮੈਚਿੰਗ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ।',
    pinSession: 'ਸੈਸ਼ਨ ਪਿੰਨ ਕਰੋ',
    unpinSession: 'ਸੈਸ਼ਨ ਅਨਪਿੰਨ ਕਰੋ',
    exportSession: 'ਸੈਸ਼ਨ ਐਕਸਪੋਰਟ ਕਰੋ',
    deleteSession: 'ਸੈਸ਼ਨ ਮਿਟਾਓ',
    noSessions: 'ਹਾਲੇ ਕੋਈ ਸੈਸ਼ਨ ਨਹੀਂ ਹੈ।',
    gatewayRunning: 'ਮੈਸੇਜਿੰਗ ਗੇਟਵੇ ਚੱਲ ਰਿਹਾ ਹੈ',
    gatewayStopped: 'ਮੈਸੇਜਿੰਗ ਗੇਟਵੇ ਬੰਦ ਹੈ',
    restartGateway: 'ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ',
    gatewayRestartFailed: 'ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ।',
    updateOpenAmer: 'OpenAmer ਅੱਪਡੇਟ ਕਰੋ',
    actionRunning: 'ਚੱਲ ਰਿਹਾ ਹੈ',
    actionDone: 'ਪੂਰਾ ਹੋਇਆ',
    actionFailed: 'ਅਸਫਲ',
    actionStartedWaiting: 'ਕਾਰਜ ਸ਼ੁਰੂ ਹੋਇਆ, ਸਥਿਤੀ ਦੀ ਉਡੀਕ ਹੈ...',
    loadingStatus: 'ਸਥਿਤੀ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
    recentLogs: 'ਹਾਲੀਆ ਲੌਗ',
    noLogs: 'ਹਾਲੇ ਕੋਈ ਲੌਗ ਲੋਡ ਨਹੀਂ ਹੋਏ।',
    statSessions: 'ਸੈਸ਼ਨਾਂ',
    statApiCalls: 'API ਕਾਲਾਂ',
    statTokens: 'ਟੋਕਨ ਅਲਾ/ਆਉਟ',
    statCost: 'ਅਨੁਮਾਨਿਤ ਲਾਗਤ',
    loadingUsage: 'ਵਰਤੋਂ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
    retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    dailyTokens: 'ਰੋਜ਼ਾਨਾ ਟੋਕਨ',
    input: 'ਇਨਪੁੱਟ',
    output: 'ਆਉਟਪੁੱਟ',
    noDailyActivity: 'ਰੋਜ਼ਾਨਾ ਕੋਈ ਸਰਗਰਮੀ ਨਹੀਂ।',
    topModels: 'ਸਭ ਤੋਂ ਵੱਧ ਵਰਤੇ ਗਏ ਮਾਡਲ',
    noModelUsage: 'ਹਾਲੇ ਕੋਈ ਮਾਡਲ ਵਰਤੋਂ ਨਹੀਂ ਹੋਈ।',
    topSkills: 'ਸਭ ਤੋਂ ਵੱਧ ਵਰਤੇ ਗਏ ਸਕਿੱਲ',
    noSkillActivity: 'ਹਾਲੇ ਕੋਈ ਸਕਿੱਲ ਸਰਗਰਮੀ ਨਹੀਂ ਹੋਈ।',
    logFile: 'ਲੌਗ ਫਾਈਲ',
    logLevel: 'ਪੱਧਰ',
    logSearchPlaceholder: 'ਲੋਗ ਲਾਈਨਾਂ ਫਿਲਟਰ ਕਰੋ...',
    maintenance: {
      runOps: 'ਡਾਇਗਨੋਸਟਿਕਸ',
      doctor: 'ਡਾਕਟਰ ਚਲਾਓ',
      doctorDesc: 'ਇੰਸਟਾਲ, ਕੌਂਫਿਗ ਅਤੇ ਪ੍ਰੋਵਾਈਡਰਾਂ ਦੀ ਸਿਹਤ-ਜਾਂਚ ਕਰੋ',
      securityAudit: 'ਸੁਰੱਖਿਆ ਆਡਿਟ',
      securityAuditDesc: 'ਕੌਂਫਿਗ ਅਤੇ ਸਕਿੱਲਾਂ ਵਿੱਚ ਜੋਖਮੀ ਸੈਟਿੰਗਾਂ ਲਈ ਸਕੈਨ ਕਰੋ',
      backup: 'ਬੈਕਅੱਪ ਬਣਾਓ',
      backupDesc: 'ਕੌਂਫਿਗ, ਮੈਮੋਰੀਆਂ, ਸਕਿੱਲਾਂ ਅਤੇ ਸੈਸ਼ਨਾਂ ਜ਼ਿਪ ਕਰੋ',
      debugShare: 'ਡਿਬੱਗ ਸਾਂਝੋ',
      debugShareDesc: 'ਲੋਡ ਕੀਤੀ ਰਿਪੋਰਟ + ਲੋਗਾਂ ਭੇਜੋ, ਸਾਂਝਣ ਯੋਗ ਲਿੰਕ ਪ੍ਰਾਪਤ ਕਰੋ (6 ਘੰਟਿਆਂ ਵਿੱਚ ਆਪਣੇ ਆਪ ਮਿਟਾਇਆ ਜਾਵੇਗਾ)',
      debugShareRunning: 'ਡਿਬੱਗ ਰਿਪੋਰਟ ਲੋਡ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
      debugShareLinks: 'ਸਾਂਝੇ ਲਿੰਕ',
      debugShareFailed: 'ਡਿਬੱਗ ਸਾਂਝਣਾ ਅਸਫਲ ਰਿਹਾ',
      copyLink: 'ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
      linkCopied: 'ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ',
      curator: 'ਸਕਿੱਲ ਕਿਉਰੇਟਰ',
      curatorDesc: 'ਪਿਛੜੇ ਮੁਖਿਲ੍ਹ ਸਮੀਖਿਆ ਜੋ ਪੁਰਾਣੇ ਏਜੰਟ-ਬਣਾਏ ਸਕਿੱਲਾਂ ਨੂੰ ਆਰਕਾਈਵ ਕਰਦੀ ਹੈ',
      curatorPaused: 'ਰੁਕਿਆ ਹੋਇਆ',
      curatorActive: 'ਸਰਗਰਮ',
      curatorDisabled: 'ਬੰਦ',
      curatorNeverRan: 'ਕਦੇ ਨਹੀਂ ਚਲਿਆ',
      pause: 'ਰੋਕੋ',
      resume: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
      runNow: 'ਹੁਣ ਚਲਾਓ',
      memoryData: 'ਮੈਮੋਰੀ ਡਾਟਾ',
      memoryDataDesc: 'ਹਰ ਸੈਸ਼ਨ ਵਿੱਚ ਅੰਦਰੂਨੀ ਮੈਮੋਰੀ ਫਾਈਲਾਂ ਪਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ',
      builtinMemory: 'ਅੰਦਰੂਨੀ',
      memoryFile: 'ਏਜੰਟ ਮੈਮੋਰੀ (MEMORY.md)',
      userFile: 'ਉਪਭੋਗਤਾ ਪ੍ਰੋਫਾਈਲ (USER.md)',
      empty: 'ਖਾਲੀ',
      resetMemory: 'ਮੈਮੋਰੀ ਰੀਸੈੱਟ ਕਰੋ',
      resetUser: 'ਪ੍ਰੋਫਾਈਲ ਰੀਸੈੱਟ ਕਰੋ',
      resetAll: 'ਦੋਵੇਂ ਰੀਸੈੱਟ ਕਰੋ',
      resetFailed: 'ਮੈਮੋਰੀ ਰੀਸੈੱਟ ਅਸਫਲ ਰਹੀ',
      running: 'ਚੱਲ ਰਿਹਾ ਹੈ...',
      viewLog: 'ਕਿਰਿਆ ਲੌਗ',
      curatorLastRun: when => `ਆਖਰੀ ਵਾਰ ਚਲਾਇਆ ਗਿਆ ${when}`,
      memoryProvider: name => `ਐਕਟਿਵ ਪ੍ਰੋਵਾਈਡਰ: ${name}`,
      bytes: size => size,
      resetConfirm: target => `ਕੀ ${target} ਨੂੰ ਡਿਲੀਟ ਕਰਨਾ ਹੈ? ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।`,
      resetDone: files => `${files} ਡਿਲੀਟ ਕਰ ਦਿੱਤਾ ਗਿਆ।`,
      actionStarted: name => `${name} ਸ਼ੁਰੂ ਹੋਇਆ — ਲੌਗ ਦੀਆਂ ਨਵੀਆਂ ਐਂਟਰੀਆਂ ਵੇਖੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...`,
      actionFailed: name => `${name} ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ`
    },
    startInBranch: branch => `${branch} ਵਿੱਚ ਨਵੀਂ ਗੱਲਬਾਤ`,
    installTheme: {
      title: 'ਥੀਮ ਇੰਸਟਾਲ ਕਰੋ...',
      pageTitle: 'ਥੀਮ ਇੰਸਟਾਲ ਕਰੋ',
      placeholder: 'VS Code Marketplace ਵਿੱਚ ਖੋਜ ਕਰੋ...',
      loading: 'Marketplace ਵਿੱਚ ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
      error: 'Marketplace ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਹੋ ਸਕੀ।',
      empty: 'ਕੋਈ ਮਿਲਦੀ-ਜੁਲਦੀ ਥੀਮ ਨਹੀਂ ਮਿਲੀ।',
      install: 'ਸਥਾਪਤ ਕਰੋ',
      installing: 'ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      installed: 'ਇੰਸਟਾਲ ਕੀਤਾ ਗਿਆ',
      installs: count => `${count} ਸਥਾਪਨਾਵਾਂ`
    },
    settingsFields: 'ਸੈਟਿੰਗਜ਼ ਫੀਲਡਸ',
    mcpServers: 'MCP ਸਰਵਰ',
    archivedChats: 'ਆਰਕਾਈਵ ਕੀਤੀਆਂ ਚੈਟਾਂ',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · ਐਕਟਿਵ ਸੈਸ਼ਨ ${count}`,
    days: count => `${count} ਦਿਨ`,
    actualCost: cost => `ਅਸਲ ${cost}`,
    noUsage: period => `ਪਿਛਲੇ ${period} ਦਿਨਾਂ ਵਿੱਚ ਕੋਈ ਵਰਤੋਂ ਨਹੀਂ ਹੋਈ।`,
    actions: count => `${count} ਕਾਰਵਾਈਆਂ`
  },
  messaging: {
    states: {
      connecting: 'ਜੁੜਾਈ ਜਾਰੀ ਹੈ',
      disabled: 'ਬੰਧਿਆਂ ਹੈ',
      fatal: 'ਗ਼ਲਤੀ',
      gateway_stopped: 'ਸੁਨੇਹਾ ਗੇਟਵੇ ਨੂੰ ਰੋਕਿਆ ਗਿਆ',
      not_configured: 'ਸੈਟअਪ ਦੀ ਲੋੜ ਹੈ',
      pending_restart: 'ਮੁੜ ਚਾਲੂ ਕਰਨ ਦੀ ਲੋੜ ਹੈ',
      retrying: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ',
      startup_failed: 'ਸਟਾਰਟਅੱਪ ਅਸਫਲ',
      connected: 'ਜੁੜਿਆ ਹੋਇਆ'
    },
    unknown: 'ਅਣਜਾਣ',
    hintPendingRestart: 'ਇਹ ਤਬਦੀਲ ਲਾਗੂ ਕਰਨ ਲਈ ਸਥਿਤੀ ਪੱਟੀ ਤੋਂ ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ।',
    hintGatewayStopped: 'ਜੁੜਨ ਲਈ ਸਥਿਤੀ ਪੱਟੀ ਤੋਂ ਗੇਟਵੇ ਨੂੰ ਸ਼ੁਰੂ ਕਰੋ।',
    credentialsSet: 'ਪ੍ਰਮਾਣ ਪੱਤਰ ਸੈੱਟ ਹਨ',
    needsSetup: 'ਸੈਟअਪ ਦੀ ਲੋੜ ਹੈ',
    gatewayStopped: 'ਸੁਨੇਹਾ ਗੇਟਵੇ ਨੂੰ ਰੋਕਿਆ ਗਿਆ',
    getCredentials: 'ਆਪਣੇ ਪ੍ਰਮਾਣ ਪੱਤਰ ਲਵੋ',
    openSetupGuide: 'ਸੈਟअਪ ਗਾਈਡ ਖੋਲ੍ਹੋ',
    required: 'ਲੋੜੀਂਦਾ',
    recommended: 'ਸਿਫ਼ਾਰਤ',
    noTokenNeeded: "ਇਹ ਪਲੇਟਫਾਰਮ 'ਤੇ ਇੱਥੇ ਟੋਕਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਉਪਰ ਦਿੱਤੀ ਸੈਟअਪ ਗਾਈਡ ਵਰਤੋ, ਫਿਰ ਹੇਠਾਂ ਇਸਨੂੰ ਸਮਰੱਥ ਕਰੋ।",
    enabled: 'ਸਮਰੱਥ',
    search: 'ਮੈਸੇਜਿੰਗ ਖੋਜੋ...',
    loading: 'ਮੈਸੇਜਿੰਗ ਪਲੇਟਫਾਰਮ ਲੋਡ ਕਰ ਰਹੇ ਹਾਂ...',
    loadFailed: 'ਮੈਸੇਜਿੰਗ ਪਲੇਟਫਾਰਮ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ',
    disabled: 'ਬੰਧ',
    unsavedChanges: 'ਅਣਸੰਭਾਲੀਤ ਤਬਦੀਲੀਆਂ',
    saving: 'ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    saveChanges: 'ਤਬਦੀਲੀਆਂ ਸੰਭਾਲੋ',
    saved: 'ਸੰਭਾਲਿਆ ਗਿਆ',
    replaceValue: 'ਮੌਜੂਦਾ ਮੁੱਲ ਬਦਲੋ',
    openDocs: 'ਦਸਤਾਵੇਜ਼ ਖੋਲ੍ਹੋ',
    restartToApply: 'ਇਹ ਤਬਦੀਲੀ ਗੇਟਵੇ ਰੀਸਟਾਰਟ ਹੋਣ ਤੋਂ ਬਾਅਦ ਪ੍ਰਭਾਵੀ ਹੁੰਗੀ।',
    restartToReconnect: 'ਨਵੇਂ ਪ੍ਰਮਾਣ ਗੇਟਵੇ ਰੀਸਟਾਰਟ ਹੋਣ ਤੋਂ ਬਾਅਦ ਪ੍ਰਭਾਵੀ ਹੁੰਗੇ।',
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'ਬੌਟ ਟੋਕਨ',
        help: '@BotFather ਨਾਲ ਬੌਟ ਬਣਾਓ, ਫਿਰ ਉਹ ਦਿੱਤਾ ਟੋਕਨ ਪੇਸਟ ਕਰੋ।',
        placeholder: 'Telegram ਬੌਟ ਟੋਕਨ ਪੇਸਟ ਕਰੋ'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'ਪ੍ਰਵਾਲਿਤ Telegram ਵਰਤੋਂਕਾਰ ID',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ। @userinfobot ਤੋਂ ਲਿਏ ਅੰਕੜਿਆਂ ਵਾਲੇ ID, ਕਾਮਾ ਦੀ ਵਿਚ ਵੱਲੋਂ ਵੱਖਰੀਆਂ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ID ਪੇਸਟ ਕਰੋ। ਇਹ ਨਾ ਹੋਵੇ ਤਾਂ ਕੋਈ ਵੀ ਤੁਹਾਡੇ ਬੌਟ ਨੂੰ DM ਕਰ ਸਕਦਾ ਹੈ।'
      },
      TELEGRAM_PROXY: {
        label: 'ਪ੍ਰੌਕਸੀ URL',
        help: "ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਨੈੱਟਵਰਕਾਂ 'ਤੇ ਲੋੜੀਂਦਾ ਹੈ ਜਿੱਥੇ Telegram ਬੰਧ ਹੈ।"
      },
      DISCORD_BOT_TOKEN: {
        label: 'ਬੌਟ ਟੋਕਨ',
        help: 'Discord Developer Portal ਵਿੱਚ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਓ, ਬੌਟ ਜੋੜੋ, ਫਿਰ ਉਸ ਦਾ ਟੋਕਨ ਪੇਸਟ ਕਰੋ।'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'ਪ੍ਰਵਾਲਿਤ Discord ਵਰਤੋਂਕਾਰ ID',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ। ਕਾਮਾ ਦੀ ਵਿਚ ਵੱਲੋਂ ਵੱਖਰੇ Discord ਵਰਤੋਂਕਾਰ ID।'
      },
      SLACK_APP_TOKEN: {
        help: 'Socket Mode ਲਈ ਐਪ-ਲੈਵਲ ਟੋਕਨ ਵਰਤੋ',
        placeholder: 'Slack ਐਪ ਟੋਕਨ ਪੇਸਟ ਕਰੋ',
        label: 'Slack ਐਪ ਟੋਕਨ'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ਇਜਾਜ਼ਤ Slack ਵਰਤੋਂਗਤਾ ID',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ। ਕੋਮਾ-ਵੱਖਰੀਆਂ Slack ਵਰਤੋਂਗਤਾ ID।'
      },
      MATTERMOST_URL: {
        label: 'ਸਰਵਰ URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'ਬੌਟ ਟੋਕਨ'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ਇਜਾਜ਼ਤ ਵਰਤੋਂਗਤਾ ID',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ। ਕੋਮਾ-ਵੱਖਰੀਆਂ Mattermost ਵਰਤੋਂਗਤਾ ID।'
      },
      MATRIX_HOMESERVER: {
        label: 'ਹੋਮਸਰਵਰ URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'ਐਕਸੈੱਸ ਟੋਕਨ'
      },
      MATRIX_USER_ID: {
        label: 'ਬੌਟ ਵਰਤੋਂਗਤਾ ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ਇਜਾਜ਼ਤ Matrix ਵਰਤੋਂਗਤਾ ID',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ। @user:server ਫਾਰਮੈਟ ਵਿੱਚ ਕੋਮਾ-ਵੱਖਰੀਆਂ ਵਰਤੋਂਗਤਾ ID।'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal ਬ੍ਰਿਜ URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'ਚੱਲਦੇ signal-cli REST ਬ੍ਰਿਜ ਦਾ URL।'
      },
      SIGNAL_ACCOUNT: {
        label: 'ਫ਼ੋਨ ਨੰਬਰ',
        help: 'ਤੁਹਾਡੇ signal-cli ਬ੍ਰਿਜ ਨਾਲ ਰਜਿਸਟਰ ਕੀਤਾ ਨੰਬਰ।'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'ਜਵਾਬ ਦਾ ਢੰਗ',
        help: 'ਪਹਿਲਾ, ਸਭ, ਜਾਂ ਬੰਦ।'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'ਸਾਰੇ Discord ਵਰਤੋਂਕਾਰਾਂ ਨੂੰ ਮਨਜ਼ੂਰ ਕਰੋ',
        help: 'ਸਿਰਫ਼ ਡਿਵੈਲਪਮੈਂਟ ਲਈ। ਜਦ੍ਹਾਂ ਇਹ ਸੱਭ ਹੈ, ਕੋਈ ਵੀ ਬਿਨਾਂ ਇਜਾਜ਼ਤ ਸੂਚੀ ਦੇ ਬੌਟ ਨੂੰ DM ਕਰ ਸਕਦਾ ਹੈ।'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ਹੋਮ ਚੈਨਲ ID',
        help: 'ਉਹ ਚੈਨਲ ਜਿੱਥੇ ਬੌਟ ਐਕਟਿਵ ਸੁਨੇਹਾ ਭੇਜਦਾ ਹੈ (cron ਆਉਟਪੁੱਟ, ਯਾਦ ਕਰਾਉਣਾਂ)।'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'ਹੋਮ ਚੈਨਲ ਦਾ ਨਾਮ',
        help: 'ਲੌਗਸ ਅਤੇ ਸਥਿਤੀ ਆਉਟਪੁੱਟ ਵਿੱਚ ਹੋਮ ਚੈਨਲ ਲਈ ਪ੍ਰਦਰਸ਼ਨ ਨਾਮ।'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'ਸਾਰੇ iMessage ਵਰਤੋਂਕਾਰਾਂ ਨੂੰ ਮਨਜ਼ੂਰ ਕਰੋ',
        help: 'ਜਦ੍ਹਾਂ ਇਹ ਸੱਭ ਹੈ, BlueBubbles ਦੀ ਇਜਾਜ਼ਤ ਸੂਚੀ ਛੱਡ ਦਿਓ।'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'ਸਾਰੇ Mattermost ਵਰਤੋਂਕਾਰਾਂ ਨੂੰ ਮਨਜ਼ੂਰ ਕਰੋ'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'ਹੋਮ ਚੈਨਲ'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'ਸਾਰੇ QQ ਵਰਤੋਂਕਾਰਾਂ ਨੂੰ ਮਨਜ਼ੂਰ ਕਰੋ'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ ਹੋਮ ਚੈਨਲ',
        help: 'cron ਡਿਲੀਵਰੀ ਲਈ ਡਿਫਾਲਟ ਚੈਨਲ ਜਾਂ ਗਰੁੱਪ।'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ਹੋਮ ਚੈਨਲ ਦਾ ਨਾਮ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack ਬੌਟ ਟੋਕਨ',
        help: 'Slack ਐਪ ਇੰਸਟਾਲ ਕਰਨ ਤੋਂ ਬਾਅਦ OAuth & Permissions ਵਿੱਚੋਂ ਬੌਟ ਟੋਕਨ ਵਰਤੋ।',
        placeholder: 'Slack ਬੌਟ ਟੋਕਨ ਪੇਸਟ ਕਰੋ'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'ਮਨਜ਼ੂਰ Signal ਵਰਤੋਂਕਾਰ',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ। ਕੋਮਾ-ਵੱਖਰੇ Signal ਪਛਾਣਕਰਤਾਵਾਂ।'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp ਬ੍ਰਿਜ ਸਮਰੱਥ ਬਣਾਓ',
        help: 'ਹੇਠਾਂ ਟੌਗਲ ਦੁਆਰਾ ਆਪਣੇ ਆਪ ਸੈੱਟ ਹੁੰਦਾ ਹੈ। ਜਦੋਂ ਤੱਕ ਤੁਹਾਨੂੰ ਪਤਾ ਨਹੀਂ ਕਿ ਇਸ ਦੀ ਲੋੜ ਹੈ, ਇਸ ਨੂੰ ਅਜਿਹਾ ਹੀ ਛੱਡੋ।'
      },
      WHATSAPP_MODE: {
        label: 'ਬ੍ਰਿਜ ਮੋਡ'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'ਮਨਜ਼ੂਰ WhatsApp ਵਰਤੋਂਕਾਰ',
        help: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤਾ। ਕੋਮਾ-ਵੱਖਰੇ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ WhatsApp IDs।'
      }
    },
    advanced: count => `ਐਡਵਾਂਸ (${count})`,
    clearField: key => `ਸਾਫ਼ ਕਰੋ ${key}`,
    enableAria: name => `ਸਮਰੱਥ ਕਰੋ ${name}`,
    disableAria: name => `ਅਸਮਰੱਥ ਕਰੋ ${name}`,
    platformEnabled: name => `${name} ਚਾਲੂ ਹੈ`,
    platformDisabled: name => `${name} ਬੰਦ ਹੈ`,
    setupSaved: name => `${name} ਦੀ ਸੰਰਚਨਾ ਸੁਰੱਖਿਅਤ ਕੀਤੀ ਗਈ`,
    keyCleared: key => `${key} ਸਾਫ਼ ਕੀਤਾ ਗਿਆ`,
    setupUpdated: name => `${name} ਦਾ ਸੈੱਟਅੱਪ ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ।`,
    failedUpdate: name => `${name} ਨੂੰ ਅੱਪਡੇਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    failedSave: name => `${name} ਨੂੰ ਸੇਵ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    failedClear: key => `${key} ਨੂੰ ਸਾਫ਼ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    platformIntro: {}
  },
  webhooks: {
    search: 'ਵੈੱਬਹੁੱਕਸ ਖੋਜੋ...',
    loading: 'ਵੈੱਬਹੁੱਕਸ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...',
    loadFailed: 'ਵੈੱਬਹੁੱਕਸ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ',
    hint: 'ਰੀਸੀਵਰ ਚੱਲਣ ਤੋਂ ਬਾਅਦ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਤਬਦੀਲੀਆਂ ਤੁਰੰਤ ਮੁੜ-ਲੋਡ ਹੁੰਦੀਆਂ ਹਨ। ਬੰਦ ਸਬਸਕ੍ਰਿਪਸ਼ਨਸ ਆਉਣ ਵਾਲੇ ਇਵੈਂਟਸ ਨੂੰ ਠੁਕਰਾ ਦਿੰਦੀਆਂ ਹਨ।',
    empty: 'ਅਜੇ ਕੋਈ ਵੈੱਬਹੁੱਕ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਨਹੀਂ।',
    disabledTitle: 'ਵੈੱਬਹੁੱਕ ਰੀਸੀਵਰ ਬੰਦ ਹੈ',
    disabledBody:
      'ਵੈੱਬਹੁੱਕਸ ਆਪਣੀ ਵੱਖਰੀ ਗੇਟਵੇ ਪਲੇਟਫਾਰਮ ਹਨ। ਆਉਣ ਵਾਲੇ HTTP ਇਵੈਂਟਸ ਸਵੀਕਾਰ ਕਰਨ ਲਈ ਇੱਥੇ ਇਨ੍ਹਾਂ ਨੂੰ ਸਮਰੱਥ ਬਣਾਓ; ਚੈਟ ਚੈਨਲਸ ਸਿਰਫ਼ ਤਦ ਲੋੜੀਂਦੀਆਂ ਹਨ ਜਦ ਕੋਈ ਸਬਸਕ੍ਰਿਪਸ਼ਨ Telegram, Discord, Slack ਜਾਂ ਹੋਰ ਚੈਨਲ ਨੂੰ ਪਹੁੰਚਾਉਂਦੀ ਹੈ।',
    enable: 'ਵੈੱਬਹੁੱਕਸ ਸਮਰੱਥ ਬਣਾਓ',
    enabling: 'ਸਮਰੱਥ ਕਿਤੇ ਜਾ ਰਹੇ ਹਾਂ...',
    enableRow: 'ਸਮਰੱਥ ਕਰੋ',
    disableRow: 'ਬੰਦ ਕਰੋ',
    delete: 'ਮਿਟਾਓ',
    fieldDescription: 'ਵੇਰਵਾ',
    fieldDescriptionPlaceholder: 'ਇਹ ਵੈବਹੁੱਕ ਕੀ ਕਰਦਾ ਹੈ (ਚੋਣਵੀਂ)',
    fieldEvents: 'ਇਵੈਂਟਸ',
    fieldEventsPlaceholder: 'ਕੋਮਾ-ਵੱਖਰੀ, ਸਾਰੇ ਲਈ ਖਾਲੀ ਛੱਡੋ',
    fieldSkills: 'ਹੁਨਰ',
    fieldSkillsPlaceholder: 'ਕੋਮਾ-ਵੱਖਰੀਆਂ ਹੁਨਰਾਂ ਦੇ ਨਾਮ (ਚੋਣਵੀਂ)',
    fieldDeliver: 'ਡਿਲੀਵਰ ਕਰੋ',
    fieldDeliverOnly: 'ਸਿਰਫ਼ ਪੇਲੋਡ ਡਿਲੀਵਰ ਕਰੋ',
    fieldPrompt: 'ਪ੍ਰੋਂਪਟ',
    fieldPromptPlaceholder: 'ਜਦੋਂ ਇਹ ਵੈਬਹੁੱਕ ਚੱਲਦਾ ਹੈ, ਤਾਂ ਏਜੰਟ ਲਈ ਹੁਦਾਵਿਆਂ (ਚੋਣਵੀਂ)',
    nameRequired: 'ਨਾਮ ਲੋੜੀਂਦਾ ਹੈ',
    create: 'ਬਣਾਓ',
    creating: 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    created: 'ਬਣਾਇਆ ਗਿਆ',
    copy: 'ਕਾਪੀ ਕਰੋ',
    deliverOptions: {
      log: 'ਲੌਗ',
      github_comment: 'GitHub ਟਿੱਪਣੀ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'ਈਮੇਲ'
    },
    deleting: 'ਮਿਟਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    deleted: 'ਵੈਬਹੂਕ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ',
    deleteTitle: 'ਵੈਬਹੂਕ ਮਿਟਾਓ',
    deleteDescPrefix: "ਇਹ ਪੱਕੇ ਤੌਰ 'ਤੇ ਹਟਾ ਦੇਗਾ",
    deleteDescSuffix: '. ਇਸਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।',
    newSubscription: 'ਨਵੀਂ ਸਬਸਕ੍ਰਿਪਸ਼ਨ',
    restarting: 'ਗੇਟਵੇ ਮੁੜ ਚਾਲੂ ਹੋ ਰਿਹਾ ਹੈ...',
    restartNeeded: 'ਵੈਬਹੂਕ ਸਮਰਥ ਹਨ, ਪਰ ਰੀਸੀਵਰ ਆਨਲਾਈਨ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰਨਾ ਲੋੜੀਂਦਾ ਹੈ।',
    restartGateway: 'ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ',
    restartingGateway: 'ਮੁੜ ਚਾਲੂ ਹੋ ਰਿਹਾ ਹੈ...',
    enabledRestarting: 'ਵੈਬਹੂਕ ਸਮਰਥ; ਗੇਟਵੇ ਨੂੰ ਮੁੜ ਚਾਲੂ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    all: '(ਸਾਰੇ)',
    deliverOnly: 'ਸਿਰਫ਼ ਡਿਲੀਵਰ ਕਰੋ',
    createdTitle: 'ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਬਣਾ ਦਿੱਤਾ ਗਿਆ',
    createdSecretHint: 'ਅਜੇ ਸੀਕ੍ਰਿਟ ਕਾਪੀ ਕਰੋ — ਇਹ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ।',
    webhookUrl: 'ਵੈਬਹੂਕ URL',
    secretOnce: 'ਸੀਕ੍ਰਿਟ (ਇੱਕ ਵਾਰ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ)',
    done: 'ਹੋ ਗਿਆ',
    fieldName: 'ਨਾਮ',
    fieldNamePlaceholder: 'ਜਿਵੇਂ github-push',
    subscriptions: (count: number) => `ਸਬਸਕ੍ਰਿਪਸ਼ਨਾਂ (${count})`,
    enabled: (name: string) => `ਚਾਲੂ: "${name}"`,
    disabled: (name: string) => `ਬੰਦ: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ਨੂੰ ਡਿਲੀਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    toggleFailed: (name: string) => `"${name}" ਨੂੰ ਅੱਪਡੇਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ`,
    restartFailed: (detail: string) => `ਗੇਟਵੇ ਰੀਸਟਾਰਟ ਫੇਲ ਹੋ ਗਿਆ${detail}`,
    createFailed: (detail: string) => `ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ: ${detail}`
  },
  profiles: {
    close: 'ਪ੍ਰੋਫਾਈਲਾਂ ਬੰਦ ਕਰੋ',
    nameHint: 'ਛੋਟੇ ਅੱਖਰ, ਅੰਕ, ਹਾਇਫਨ ਅਤੇ ਅੰਡਰਸਕੋਰ। ਅੱਖਰ ਜਾਂ ਅੰਕ ਨਾਲ ਸ਼ੁਰੂ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
    title: 'ਪ੍ਰੋਫਾਈਲਾਂ',
    search: 'ਪ੍ਰੋਫਾਈਲਾਂ ਖੋਜੋ...',
    loading: 'ਪ੍ਰੋਫਾਈਲਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...',
    newProfile: 'ਨਵੀਂ ਪ੍ਰੋਫਾਈਲ',
    allProfiles: 'ਸਾਰੀਆਂ ਪ੍ਰੋਫਾਈਲਾਂ',
    showAllProfiles: 'ਸਾਰੀਆਂ ਪ੍ਰੋਫਾਈਲਾਂ ਦਿਖਾਓ',
    manageProfiles: 'ਪ੍ਰੋਫਾਈਲਾਂ ਪ੍ਰਬੰਧਿਤ ਕਰੋ…',
    color: 'ਰੰਗ…',
    autoColor: 'ਆਪਣੇ ਆਪ',
    noProfiles: 'ਹਾਲੇ ਕੋਈ ਪ੍ਰੋਫਾਈਲ ਨਹੀਂ।',
    selectPrompt: 'ਵੇਰਵੇ ਦੇਖਣ ਲਈ ਪ੍ਰੋਫਾਈਲ ਚੁਣੋ।',
    refresh: 'ਪ੍ਰੋਫਾਈਲਾਂ ਤਾਜ਼ਾ ਕਰੋ',
    refreshing: 'ਪ੍ਰੋਫਾਈਲਾਂ ਤਾਜ਼ਾ ਹੋ ਰਹੀਆਂ ਹਨ',
    default: 'ਡਿਫਾਲਟ',
    env: 'ਐਨਵ',
    defaultBadge: 'ਡਿਫਾਲਟ',
    rename: 'ਨਾਮ ਬਦਲੋ',
    renameMenu: 'ਨਾਮ ਬਦਲੋ…',
    editSoul: 'SOUL.md ਸੋਧੋ…',
    copySetup: 'ਸੈਟਅੱਪ ਕਾਪੀ ਕਰੋ',
    copying: 'ਕਾਪੀ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    modelLabel: 'ਮਾਡਲ',
    skillsLabel: 'ਹੁਨਰ',
    notSet: 'ਸੈੱਟ ਨਹੀਂ ਕੀਤਾ',
    soulDesc: 'ਇਸ ਪ੍ਰੋਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਸਿਸਟਮ ਪ੍ਰੋਮਪਟ ਅਤੇ ਪਰਸੋਨਾ ਹੋਦਾਂ।',
    soulOptional: 'ਵਿਕਲਪਿਕ',
    soulPlaceholderCloned: 'ਕਲੋਨ ਕੀਤਾ',
    soulPlaceholderEmpty: 'ਖਾਲੀ',
    unsavedChanges: 'ਅਸੁਰੱਖਿਅਤ ਤਬਦੀਲੀਆਂ',
    loadingSoul: 'SOUL.md ਲੋਡ ਹੋ ਰਹਾ ਹੈ...',
    emptySoul: 'SOUL.md ਖਾਲੀ ਹੈ — ਪਰਸੋਨਾ ਲਿਖਣਾ ਸ਼ੁਰੂ ਕਰੋ...',
    saving: 'ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    saveSoul: 'SOUL.md ਸੰਭਾਲੋ',
    deleteTitle: 'ਪ੍ਰੋਫਾਈਲ ਮਿਟਾਉਣੀ ਹੈ?',
    deleteDescPrefix: 'ਇਹ ਮਿਟਾ ਦੇਵੇਗਾ',
    deleteDescMid: 'ਅਤੇ ਇਸ ਦੀ',
    deleteDescSuffix: 'ਡਾਇਰੈਕਟਰੀ ਹਟਾ ਦੇਵੇਗਾ। ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।',
    deleting: 'ਮਿਟਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    createDesc: 'ਪ੍ਰੋਫਾਈਲਾਂ ਸੁਤੰਤਰ `OpenAmer` ਵਾਤਾਵਰਨ ਹਨ: ਵੱਖ-ਵੱਖ ਕੌਂਫਿਗ, ਸਕਿੱਲਾਂ ਅਤੇ `SOUL.md`।',
    nameLabel: 'ਨਾਮ',
    cloneFrom: 'ਕਿਸੇ ਤੋਂ ਕਲੋਨ ਕਰੋ',
    cloneFromNone: 'ਕੋਈ ਨਹੀਂ (ਖਾਲੀ)',
    cloneFromDesc: 'ਚੁਣੀ ਗਈ ਸੋਰਸ ਪ੍ਰੋਫਾਈਲ ਤੋਂ ਕੌਂਫਿਗ, ਸਕਿੱਲਾਂ ਅਤੇ `SOUL.md` ਕਾਪੀ ਕਰਦਾ ਹੈ।',
    cloneFromDefault: 'ਡਿਫਾਲਟ ਤੋਂ ਕਲੋਨ ਕਰੋ',
    cloneFromDefaultDesc: 'ਆਪਣੀ ਡਿਫਾਲਟ ਪ੍ਰੋਫਾਈਲ ਤੋਂ ਕੌਂਫਿਗ, ਸਕਿੱਲਾਂ ਅਤੇ `SOUL.md` ਕਾਪੀ ਕਰੋ।',
    nameRequired: 'ਨਾਮ ਲੋੜੀਂਦਾ ਹੈ।',
    creating: 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    createAction: 'ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ',
    renameTitle: 'ਪ੍ਰੋਫਾਈਲ ਦਾ ਨਾਮ ਬਦਲੋ',
    renameDescPrefix: 'ਨਾਮ ਬਦਲਣ ਨਾਲ ਪ੍ਰੋਫਾਈਲ ਡਾਇਰੈਕਟਰੀ ਅਤੇ ਇਸ ਵਿੱਚ ਮੌਜੂਦ ਕੋਈ ਵੀ ਰੈਪਰ ਸਕ੍ਰਿਪਟ',
    renameDescSuffix: '.',
    newNameLabel: 'ਨਵਾਂ ਨਾਮ',
    renaming: 'ਨਾਮ ਬਦਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    created: 'ਪ੍ਰੋਫਾਈਲ ਬਣ ਗਈ',
    renamed: 'ਪ੍ਰੋਫਾਈਲ ਦਾ ਨਾਮ ਬਦਲ ਦਿੱਤਾ ਗਿਆ',
    deleted: 'ਪ੍ਰੋਫਾਈਲ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ',
    setupCopied: 'ਸੈਟਅੱਪ ਕਮਾਂਡ ਕਾਪੀ ਹੋ ਗਈ',
    soulSaved: 'SOUL.md ਸੰਭਾਲਿਆ ਗਿਆ',
    failedLoad: 'ਪ੍ਰੋਫਾਈਲਾਂ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedDelete: 'ਪ੍ਰੋਫਾਈਲ ਮਿਟਾਉਣ ਵਿੱਚ ਅਸਫਲ',
    failedCopy: 'ਸੈੱਟਅਪ ਕਮਾਂਡ ਕਾਪੀ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedLoadSoul: 'SOUL.md ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedSaveSoul: 'SOUL.md ਸੰਭਾਲਣ ਵਿੱਚ ਅਸਫਲ',
    failedCreate: 'ਪ੍ਰੋਫਾਈਲ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ',
    failedRename: 'ਪ੍ਰੋਫਾਈਲ ਦਾ ਨਾਮ ਬਦਲਣ ਵਿੱਚ ਅਸਫਲ',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `${name} 'ਤੇ ਜਾਓ`,
    actionsFor: name => `${name} ਲਈ ਕਾਰਵਾਈਆਂ`,
    colorFor: name => `${name} ਲਈ ਰੰਗ`,
    setColor: color => `ਰੰਗ ਸੈੱਟ ਕਰੋ ${color}`,
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    soulPlaceholder: mode => `ਇਸ ਪ੍ਰੋਫਾਈਲ ਲਈ ਸਿਸਟਮ ਪ੍ਰੋਂਪਟ / ਪਰਸੋਨਾ।
${mode} ਡਿਫੌਲਟ ਰੱਖਣ ਲਈ ਖਾਲੀ ਛੱਡੋ।`,
    invalidName: hint => `ਗਲਤ ਨਾਮ। ${hint}`
  },
  cron: {
    close: 'ਕ੍ਰੋਨ ਬੰਦ ਕਰੋ',
    title: 'ਨਿਯੁਕਤ ਕੰਮ',
    search: 'ਕ੍ਰੋਨ ਕੰਮ ਖੋਜੋ...',
    loading: 'ਕ੍ਰੋਨ ਕੰਮ ਲੋਡ ਹੋ ਰਹੇ ਹਨ...',
    states: {
      enabled: 'ਸਮਰਥ',
      scheduled: 'ਨਿਯੁਕਤ',
      running: 'ਚੱਲ ਰਹੇ',
      paused: 'ਰੋਕਿਆ ਗਿਆ',
      disabled: 'ਅਸਮਰਥ',
      error: 'ਗਲਤੀ',
      completed: 'ਪੂਰਾ'
    },
    deliveryLabels: {
      local: 'ਇਹ ਡੈਸਕਟਾਪ',
      email: 'ਈਮੇਲ',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'ਰੋਜ਼ਾਨਾ',
      weekdays: 'ਹਫ਼ਤੇ ਦੇ ਦਿਨ',
      weekly: 'ਹਫ਼ਤਾਵਾਰ',
      monthly: 'ਮਹੀਨਾਵਾਰ',
      hourly: 'ਘੰਟੇ ਦੇ ਹਨ',
      'every-15-minutes': 'ਹਰ 15 ਮਿੰਟ',
      custom: 'ਵਿਅਸਤ'
    },
    scheduleHints: {
      daily: 'ਹਰ ਰੋਜ਼ ਸਵਿਹਨੇ 9:00 ਬਜੇ',
      weekdays: 'ਸੋਮਵਾਰ ਤੋਂ ਸ਼ੁਕਰਵਾਰ ਸਵਿਹਨੇ 9:00 ਬਜੇ',
      weekly: 'ਹਰ ਸੋਮਵਾਰ ਸਵਿਹਨੇ 9:00 ਬਜੇ',
      monthly: 'ਹਰ ਮਹੀਨੇ ਦਾ ਪਹਿਲਾ ਦਿਨ ਸਵਿਹਨੇ 9:00 ਬਜੇ',
      hourly: 'ਹਰ ਘੰਟੇ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ',
      'every-15-minutes': 'ਹਰ 15 ਮਿੰਟ',
      custom: 'ਕ੍ਰੋਨ ਸਿਨਟੈਕਸ ਜਾਂ ਕੁਦਰਤੀ ਭਾਸ਼ਾ'
    },
    days: {
      '0': 'ਐਤਵਾਰ',
      '1': 'ਸੋਮਵਾਰ',
      '2': 'ਮੰਗਲਵਾਰ',
      '3': 'ਬੁਧਵਾਰ',
      '4': 'ਵੀਰਵਾਰ',
      '5': 'ਸ਼ੁਕਰਵਾਰ',
      '6': 'ਸ਼ਨਿਚਰਵਾਰ',
      '7': 'ਐਤਵਾਰ'
    },
    topOfHour: "ਹਰ ਘੰਟੇ ਦੇ ਸਿਖਰ 'ਤੇ",
    newCron: 'ਨਵਾਂ ਕ੍ਰੋਨ',
    emptyDescNew:
      "ਕ੍ਰੋਨ ਐਕਸਪ੍ਰੈਸ਼ਨ ਨਾਲ ਚੱਲਣ ਲਈ ਪ੍ਰੋਮਪਟ ਨਿਯੋਜਿਤ ਕਰੋ। OpenAmer ਇਸਨੂੰ ਚਲਾ ਕੇ ਤੁਹਾਡੇ ਦੁਆਰੇ ਚੁਣੇ ਗਏ ਸਥਾਨ 'ਤੇ ਨਤੀਜੇ ਭੇਜੇਗਾ।",
    emptyDescSearch: 'ਵੱਧ ਵਿਆਪੀ ਖੋਜ ਕਵਰੀ ਅਜ਼ਮਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    emptyTitleNew: 'ਹਾਲੇ ਕੋਈ ਨਿਯੋਜਿਤ ਕੰਮ ਨਹੀਂ',
    emptyTitleSearch: 'ਕੋਈ ਮੈਚ ਨਹੀਂ',
    last: 'ਪਿਛਲਾ:',
    next: 'ਅਗਲਾ:',
    noRuns: 'ਹਾਲੇ ਕੋਈ ਚਲਾਅ ਨਹੀਂ',
    manage: 'ਪ੍ਰਬੰਧਿਤ ਕਰੋ',
    showRuns: 'ਚਲਾਅ ਦਿਖਾਓ',
    hideRuns: 'ਚਲਾਅ ਲੁਕਾਓ',
    runHistory: 'ਚਲਾਅ ਦੀ ਇਤਿਹਾਸ',
    actionsTitle: 'ਕ੍ਰੋਨ ਜੌਬ ਕਾਰਵਾਈਆਂ',
    resume: 'cron ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    pause: 'cron ਰੋਕੋ',
    resumeTitle: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    pauseTitle: 'ਰੋਕੋ',
    triggerNow: 'ਹੁਣੇ ਟ੍ਰਿਗਰ ਕਰੋ',
    edit: 'cron ਸੋਧੋ',
    deleteTitle: 'cron ਜਾਬ ਮਿਟਾਉਣੀ ਹੈ?',
    deleteDescPrefix: 'ਇਹ ਹਟਾ ਦੇਵੇਗਾ',
    deleteDescSuffix: "ਸਥਾਈ ਤੌਰ 'ਤੇ। ਇਹ ਤੁਰੰਤ ਬੰਦ ਹੋ ਜਾਵੇਗਾ।",
    deleting: 'ਮਿਟਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
    resumed: 'cron ਮੁੜ ਸ਼ੁਰੂ ਹੋਇਆ',
    paused: 'cron ਰੋਕਿਆ ਗਿਆ',
    triggered: 'cron ਟ੍ਰਿਗਰ ਹੋਇਆ',
    deleted: 'cron ਮਿਟਾਇਆ ਗਿਆ',
    created: 'cron ਬਣਾਇਆ ਗਿਆ',
    updated: 'cron ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ',
    failedLoad: 'cron ਜਾਬਾਂ ਲੋਡ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedUpdate: 'cron ਜਾਬ ਅੱਪਡੇਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedTrigger: 'cron ਜਾਬ ਟ੍ਰਿਗਰ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
    failedDelete: 'cron ਜਾਬ ਮਿਟਾਉਣ ਵਿੱਚ ਅਸਫਲ',
    scheduleRequired: 'ਸਕਡਿਊਲ ਲੋੜੀਂਦਾ ਹੈ।',
    scriptOnlyEditHint: 'ਸਿਰਫ਼ ਸਕ੍ਰਿਪਟ ਜੌਬ (ਕੋਈ AI ਪ੍ਰੋਮਪਟ ਨਹੀਂ)। ਜੌਬ id:',
    saveChanges: 'ਤਰਕੀਲਾਂ ਸੰਭਾਲੋ',
    createAction: 'Cron ਬਣਾਓ',
    tabs: {
      jobs: 'ਜੌਬ',
      blueprints: 'ਬਲੂਪ੍ਰਿੰਟ'
    },
    blueprints: {
      tab: 'ਬਲੂਪ੍ਰਿੰਟ',
      startFrom: 'ਇੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ',
      custom: 'ਕਸਟਮ',
      subtitle: 'ਤਿਆਰ-ਮੁਕਤਮ ਆਟੋਮੇਸ਼ਨ',
      dialogDesc: 'ਵੇਰਵੇ ਭਰੋ ਅਤੇ ਸਕਡਿਊਲ ਕਰੋ।',
      scheduleIt: 'ਸਕਡਿਊਲ ਕਰੋ',
      scheduling: 'ਸਕਡਿਊਲ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      scheduled: 'ਬਲੂਪ੍ਰਿੰਟ ਸਕਡਿਊਲ ਹੋ ਗਿਆ',
      loading: 'ਬਲੂਪ੍ਰਿੰਟ ਲੋਡ ਕੀਤੇ ਜਾ ਰਹੇ ਹਨ...',
      failedLoad: 'ਬਲੂਪ੍ਰਿੰਟ ਲੋਡ ਕਰਨੇ ਵਿੱਲ ਅਸਫਲ',
      emptyTitle: 'ਕੋਈ ਬਲੂਪ੍ਰਿੰਟ ਉਪਲਬਧ ਨਹੀਂ',
      emptyDesc: "ਇਸ ਬੈਕਐਂਡ 'ਤੇ ਕੋਈ ਆਟੋਮੇਸ਼ਨ ਬਲੂਪ੍ਰਿੰਟ ਉਪਲਬਧ ਨਹੀਂ।"
    },
    failedSave: 'ਕ੍ਰੋਨ ਨੌਕਰੀ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ',
    editTitle: 'ਕ੍ਰੋਨ ਨੌਕਰੀ ਸੋਧੋ',
    createTitle: 'ਨਵੀਂ ਕ੍ਰੋਨ ਨੌਕਰੀ',
    editDesc: 'ਸਮੇਟਾ, ਪ੍ਰੋਮਪਟ ਜਾਂ ਡਿਲੀਵਰੀ ਟੈਗਰਟ ਅੱਪਡੇਟ ਕਰੋ। ਤਬਦੀਲੀਆਂ ਅਗਲੀ ਵਾਰ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ।',
    createDesc: 'ਪ੍ਰੋਮਪਟ ਨੂੰ ਆਪਣੇ ਆਪ ਚਲਣ ਲਈ ਸਮੇਟੋ। ਕ੍ਰੋਨ ਸਿੰਟੈਕਸ ਜਾਂ "ਹਰ 15 ਮਿੰਟ" ਵਰਗੀ ਕੁਦਰਤੀ ਵਾਕਂਸ਼ ਵਰਤੋ।',
    nameLabel: 'ਨਾਮ',
    namePlaceholder: 'ਸਵੇਰੇ ਦੀ ਜਾਣਕਾਰੀ',
    promptLabel: 'ਪ੍ਰੋਮਪਟ',
    promptPlaceholder: 'ਮੇਰੀਆਂ ਅਗਿਆਨੀਆਂ Slack ਥ੍ਰੈੱਡਾਂ ਨੂੰ ਸਾਰ ਕਰੋ ਅਤੇ ਮੈਨੂੰ ਸਿਖਰਲੀਆਂ 5... ਈਮੇਲ ਕਰੋ',
    frequencyLabel: 'ਬਾਰਮਤਾ',
    deliverLabel: 'ਇਸ ਨੂੰ ਭੇਜੋ',
    deliverNeedsHomeChannel: 'ਪਹਿਲਾਂ ਹੋਮ ਚੈਨਲ ਸੈੱਟ ਕਰੋ',
    modelLabel: 'ਮਾਡਲ',
    modelDefault: 'ਡਿਫਾਲਟ (ਗਲੋਬਲ ਮਾਡਲ)',
    customScheduleLabel: 'ਕਸਟਮ ਸਮੇਟਾ',
    customPlaceholder: '0 9 * * * ਜਾਂ ਹਫ਼ਤੇ ਦੇ ਦਿਨਾਂ 9 ਵਜੇ',
    customHint: 'ਕ੍ਰੋਨ ਐਕਸਪ੍ਰੈਸ਼ਨ, ਜਾਂ "ਹਰ ਘੰਟੇ" ਜਾਂ "ਹਫ਼ਤੇ ਦੇ ਦਿਨਾਂ 9 ਵਜੇ" ਵਰਗੀਆਂ ਵਾਕਂਸ਼ਾਂ।',
    optional: 'ਵਿਕਲਪਿਕ',
    promptRequired: 'ਪ੍ਰੋਮਪਟ ਲੋੜੀਂਦਾ ਹੈ।',
    promptScheduleRequired: 'ਪ੍ਰੋਮਪਟ ਅਤੇ ਸਮੇਟਾ ਲੋੜੀਂਦੇ ਹਨ।',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `ਦਿਨ ${value}`,
    everyDayAt: time => `ਹਰ ਰੋਜ਼ ${time} ਵਜੇ`,
    weekdaysAt: time => `ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ${time} ਵਜੇ`,
    everyDayOfWeekAt: (day, time) => `ਹਰ ${day} ਨੂੰ ${time} ਵਜੇ`,
    monthlyOnDayAt: (dayOfMonth, time) => `ਮਹੀਨੇ ਦੇ ${dayOfMonth} ਤਰੀਕ ਨੂੰ ${time} ਵਜੇ`,
    everyHourAt: minute => `ਹਰ ਘੰਟੇ :${minute} ਵਜੇ`,
    actionsFor: title => `${title} ਲਈ ਕਾਰਵਾਈਆਂ`,
    runOk: 'ਠੀਕ ਹੈ',
    runFailed: 'ਅਸਫਲ'
  },
  artifacts: {
    search: 'ਆਰਟੀਫੈਕਟ ਖੋਜੋ...',
    refresh: 'ਆਰਟੀਫੈਕਟ ਰਿਫਰੈਸ਼ ਕਰੋ',
    colLocationDefault: 'ਟਿਕਾਣਾ',
    colSession: 'ਸੈਸ਼ਨ',
    kindImage: 'ਚਿੱਤਰ',
    kindFile: 'ਫਾਈਲ',
    kindLink: 'ਲਿੰਕ',
    chat: 'ਚੈਟ',
    copyUrl: 'URL ਕਾਪੀ ਕਰੋ',
    copyPath: 'ਪਾਥ ਕਾਪੀ ਕਰੋ',
    refreshing: 'ਕਲਾਟਕਾਂ ਨੂੰ ਤਾਜ਼ਾ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
    indexing: 'ਹਾਲੀਆ ਸੈਸ਼ਨ ਦੇ ਕਲਾਟਕਾਂ ਦੀ ਇੰਡੈਕਿੰਗ ਜਾ ਰਹੀ ਹੈ',
    tabAll: 'ਸਾਰੇ',
    tabImages: 'ਤਸਵੀਰਾਂ',
    tabFiles: 'ਫ਼ਾਈਲਾਂ',
    tabLinks: 'ਲਿੰਕ',
    noArtifactsTitle: 'ਕੋਈ ਕਲਾਟਕ ਨਹੀਂ ਮਿਲਿਆ',
    noArtifactsDesc: 'ਜਿਵੇਂ ਸੈਸ਼ਨਾਂ ਬਣਨਾ ਸ਼ੁਰੂ ਕਰਨ, ਤਾਜ਼ਾ-ਤਰੱਤੀ ਤਸਵੀਰਾਂ ਅਤੇ ਫ਼ਾਈਲ ਆਉਟਪੁੱਟ ਇੱਥੇ ਦਿਸਣਗੇ',
    failedLoad: 'ਕਲਾਟਕਾਂ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ',
    openFailed: 'ਖੋਲ੍ਹਣਾ ਅਸਫਲ ਰਿਹਾ',
    itemsImage: 'ਤਸਵੀਰਾਂ',
    itemsLink: 'ਲਿੰਕ',
    itemsFile: 'ਫ਼ਾਈਲਾਂ',
    itemsGeneric: 'ਆਈਟਮਾਂ',
    zero: '੦',
    colTitleLink: 'ਲਿੰਕ ਦਾ ਸਿਰਲੇਖ',
    colTitleFile: 'ਨਾਮ',
    colTitleDefault: 'ਸਿਰਲੇਖ / ਨਾਮ',
    colLocationLink: 'URL',
    colLocationFile: 'ਪਾਥ',
    rangeOf: (start, end, total) => `${start}-${end} ਵਿੱਚੋਂ ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} ਪੇਜ ${page} 'ਤੇ ਜਾਓ`
  },
  sidebar: {
    nav: {
      'new-session': 'ਨਵੀਂ ਸੈਸ਼ਨ',
      skills: 'ਸਮਰੱਥਾਵਾਂ',
      messaging: 'ਸੁਨੇਹਾ',
      artifacts: 'ਕਲਾਕਾਰ'
    },
    searchAria: 'ਸੈਸ਼ਨ ਖੋਜੋ',
    searchPlaceholder: 'ਸੈਸ਼ਨ ਖੋਜੋ…',
    clearSearch: 'ਖੋਜ ਸਾਫ਼ ਕਰੋ',
    results: 'ਨਤੀਜੇ',
    pinned: 'ਪਿੰਨ ਕੀਤੇ',
    sessions: 'ਸੈਸ਼ਨ',
    cronJobs: 'ਕ੍ਰੋਨ ਜੌਬਾਂ',
    groupAriaGrouped: 'ਸੈਸ਼ਨਾਂ ਨੂੰ ਇੱਕੋ ਸੂਚੀ ਵਜੋਂ ਦਿਖਾਓ',
    groupAriaUngrouped: 'ਸੈਸ਼ਨਾਂ ਨੂੰ ਵਰਕਸਪੇਸ ਅਨੁਸਾਰ ਸਮੂਹਿਤ ਕਰੋ',
    showProjects: 'ਪ੍ਰੋਜੈਕਟ ਦਿਖਾਓ',
    showSessions: 'ਸੈਸ਼ਨ ਦਿਖਾਓ',
    groupTitleGrouped: 'ਸੈਸ਼ਨਾਂ ਦੀ ਸਮੂਹਿਂਗ ਹਟਾਓ',
    groupTitleUngrouped: 'ਵਰਕਸਪੇਸ ਅਨੁਸਾਰ ਸਮੂਹਿਤ ਕਰੋ',
    allPinned: 'ਇੱਥੇ ਸਭ ਕੁਝ ਪਿੰਨ ਕੀਤਾ ਹੈ। ਕੋਈ ਚੈਟ ਨੂੰ ਹਾਲੀਆਂ ਵਿੱਚ ਦਿਖਾਉਣ ਲਈ ਅਨਪਿੰਨ ਕਰੋ।',
    shiftClickHint: 'ਚੈਟ ਨੂੰ ਪਿੰਨ ਕਰਨ ਲਈ Shift-ਕਲਿੱਕ ਕਰੋ',
    noWorkspace: 'ਕੋਈ ਵਰਕਸਪੇਸ ਨਹੀਂ',
    noProject: 'ਕੋਈ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ',
    projectEmpty: 'ਹਾਲੇ ਕੋਈ ਸੈਸ਼ਨ ਨਹੀਂ',
    noSessions: 'ਹਾਲੇ ਕੋਈ ਸੈਸ਼ਨ ਨਹੀਂ',
    projects: {
      sectionLabel: 'ਪ੍ਰੋਜੈਕਟ',
      newButton: 'ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ',
      createTitle: 'ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ',
      createDesc: 'ਵਰਕਸਪੇਸ ਨਾਮ ਦਿਓ ਅਤੇ ਇੱਕ ਜਾਂ ਵੱਧ ਫੋਲਡਰ ਸ਼ਾਮਲ ਕਰੋ।',
      renameTitle: 'ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਬਦਲੋ',
      addFolderTitle: 'ਫੋਲਡਰ ਸ਼ਾਮਲ ਕਰੋ',
      namePlaceholder: 'ਜਿਵੇਂ Skunkworks',
      foldersLabel: 'ਫੋਲਡਰ',
      ideaLabel: 'ਵਿਚਾਰ',
      ideaPlaceholder: 'ਇਹ ਪ੍ਰੋਜੈਕਟ ਕਿਸ ਬਾਰੇ ਹੈ? (saved to IDEA.md)',
      ideaGenerate: 'ਆਇਡੀਆ ਬਣਾਓ',
      ideaGenerating: 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ…',
      ideaShuffle: 'ਟੈਂਪਲੇਟ ਬਦਲੋ',
      noFolders: 'ਹਾਲੇ ਕੋਈ ਫੋਲਡਰ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ।',
      addFolder: 'ਫੋਲਡਰ ਜੋੜੋ',
      primaryBadge: 'ਮੁੱਖ',
      removeFolder: 'ਹਟਾਓ',
      create: 'ਬਣਾਓ',
      menu: 'ਪ੍ਰੋਜੈਕਟ ਕਾਰਵਾਈਆਂ',
      menuRename: 'ਨਾਮ ਬਦਲੋ',
      menuAppearance: 'ਦਿੱਖਤ',
      noColor: 'ਕੋਈ ਰੰਗ ਨਹੀਂ',
      menuAddFolder: 'ਫੋਲਡਰ ਜੋੜੋ',
      menuSetActive: 'ਸਰਗਰਮ ਬਣਾਓ',
      menuDelete: 'ਮਿਟਾਓ',
      reveal: 'ਫੋਲਡਰ ਵਿੱਚ ਦਿਖਾਓ',
      copyPath: 'ਪਾਥ ਕਾਪੀ ਕਰੋ',
      removeFromSidebar: 'ਸਾਈਡਬਾਰ ਤੋਂ ਲੁਕਾਓ',
      createFailed: 'ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ ਬਣਾਇਆ ਜਾ ਸਕਿਆ',
      staleBackend:
        'ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਲਈ OpenAmer ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਕਰੋ — ਤੁਹਾਡਾ ਬੈਕਐਂਡ ਇਸ ਡੈਸਕਟਾਪ ਐਪ ਨਾਲੋਂ ਪੁਰਾਣਾ ਹੈ (ਸੈਟਿੰਗਾਂ → ਅੱਪਡੇਟਸ → ਬੈਕਐਂਡ)।',
      deleteConfirm:
        'ਇਹ OpenAmer ਵਿੱਚ ਸੰਭਾਲੇ ਪ੍ਰੋਜੈਕਟ ਨੂੰ ਹਟਾ ਦਿੰਦਾ ਹੈ। ਫਾਈਲਾਂ, git ਰਿਪੋਜ਼ਟਰੀਆਂ ਅਤੇ ਵਰਕਟ੍ਰੀਆਂ ਅਣਛੂਹੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।',
      startWork: 'ਨਵੀਂ ਵਰਕਟ੍ਰੀ',
      newWorktreeTitle: 'ਨਵੀਂ ਵਰਕਟ੍ਰੀ',
      newWorktreeDesc: 'ਇਸ ਵਰਕਟ੍ਰੀ ਲਈ ਬ੍ਰਾਂਚ ਦਾ ਨਾਮ ਦਿਓ।',
      branchPlaceholder: 'ਜਿਵੇਂ my-feature',
      baseBranchPlaceholder: 'ਬ੍ਰਾਂਚ ਖੋਜੋ…',
      baseBranchNone: 'ਕੋਈ ਬ੍ਰਾਂਚ ਨਹੀਂ ਮਿਲਿਆ',
      startWorkFailed: 'ਵਰਕਟ੍ਰੀ ਨਹੀਂ ਬਣ ਸਕੀ',
      convertBranch: 'ਬ੍ਰਾਂਚ ਕਨਵਰਟ ਕਰੋ…',
      convertBranchTitle: 'ਬ੍ਰਾਂਚ ਕਨਵਰਟ ਕਰੋ',
      convertBranchDesc: 'ਚੈੱਕ ਆਉਟ ਕੀਤੇ ਬ੍ਰਾਂਚ ਖੋਲ੍ਹੋ ਜਾਂ ਉਪਲਬਧ ਬ੍ਰਾਂਚ ਲਈ ਵਰਕਟ੍ਰੀ ਬਣਾਓ।',
      convertBranchPlaceholder: 'ਬ੍ਰਾਂਚ ਖੋਜੋ…',
      convertBranchInstead: 'ਮੌਜੂਦਾ ਬ੍ਰਾਂਚ ਕਨਵਰਟ ਕਰੋ',
      branchOpenExisting: 'ਖੋਲ੍ਹੋ',
      branchSwitchHome: 'ਹੋਮ ਬਦਲੋ',
      branchCreateWorktree: 'ਨਵੀਂ ਵਰਕਟ੍ਰੀ',
      branchesLoading: 'ਬ੍ਰਾਂਚ ਲੋਡ ਹੋ ਰਹੇ ਹਨ…',
      noBranches: 'ਕੋਈ ਬ੍ਰਾਂਚ ਨਹੀਂ ਮਿਲਿਆ',
      removeWorktree: 'ਵਰਕਟ੍ਰੀ ਹਟਾਓ',
      removeWorktreeFailed: 'ਵਰਕਟ੍ਰੀ ਹਟਾਈ ਨਹੀਂ ਜਾ ਸਕੀ (ਅਣਕਮਿਟ ਕੀਤੇ ਬਦਲਾਅ?)',
      removeWorktreeConfirm:
        "ਇਸਦੋ ਗਿਟ ਤੋਂ ਹਟਾਓ (ਵਰਕਟ੍ਰੀ ਡਾਇਰੈਕਟਰੀ ਮਿਟਾਉਂਦਾ ਹੈ; ਬ੍ਰਾਂਚ ਬਣੀ ਰਹਿੰਦੀ ਹੈ), ਜਾਂ ਸਿਡਬਾਰ ਵਿੱਚੋਂ ਲੇਨ ਲੁਕਾ ਕੇ ਵਰਕਟ੍ਰੀ ਡਿਸਕ 'ਤੇ ਛੱਡੀ ਰਹਿ।",
      removeWorktreeDirty:
        "ਇਸ ਵਰਕਟ੍ਰੀ ਵਿੱਚ ਅਣਕਮਿਟ ਕੀਤੇ ਬਦਲਾਅ ਹਨ। ਇਸਨੂੰ ਜ਼ਬਰਦਸ਼ਤ ਹਟਾਓ (ਬਦਲਾਅ ਮਿਟਾ ਦਿੰਦਾ ਹੈ), ਜਾਂ ਲੇਨ ਲੁਕਾ ਕੇ ਡਿਸਕ 'ਤੇ ਰੱਖੋ।",
      forceRemove: 'ਜ਼ਬਰਦਸ਼ਤ ਹਟਾਓ',
      back: 'ਸਾਰੇ ਪ੍ਰੋਜੈਕਟ',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      enter: label => `ਖੋਲ੍ਹੋ ${label}`,
      reorder: label => `${label} ਦਾ ਕ੍ਰਮ ਬਦਲੋ`,
      toggle: label => `${label} ਦੇ ਸੈਸ਼ਨ ਚਾਲੂ/ਬੰਦ ਕਰੋ`
    },
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
    loadMore: 'ਹੋਰ ਲੋਡ ਕਰੋ',
    row: {
      pin: 'ਪਿੰਨ ਕਰੋ',
      unpin: 'ਅਨਪਿੰਨ ਕਰੋ',
      copyId: 'ਆਈਡੀ ਕਾਪੀ ਕਰੋ',
      export: 'ਐਕਸਪੋਰਟ',
      branchFrom: 'ਬ੍ਰਾਂਚ',
      rename: 'ਨਾਮ ਬਦਲੋ',
      archive: 'ਆਰਕਾਈਵ',
      newWindow: 'ਨਵਾਂ ਵਿੰਡੋ',
      hideTabBar: 'ਟੈਬ ਬਾਰ ਲੁਕਾਓ',
      openInNewTab: 'ਨਵੇਂ ਟੈਬ ਵਿੱਚ ਖੋਲ੍ਹੋ',
      openInSplit: 'ਵੰਡਿਆ ਵਿੱਚ ਖੋਲ੍ਹੋ',
      copyIdFailed: 'ਸੈਸ਼ਨ ਆਈਡੀ ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕੀ',
      sessionActions: 'ਸੈਸ਼ਨ ਕਾਰਵਾਈਆਂ',
      sessionRunning: 'ਸੈਸ਼ਨ ਚੱਲ ਰਿਹਾ ਹੈ',
      needsInput: 'ਤੁਹਾਡੇ ਇਨਪੁੱਟ ਦੀ ਲੋੜ ਹੈ',
      waitingForAnswer: 'ਤੁਹਾਡੇ ਜਵਾਬ ਦੀ ਉਡੀਕ ਹੈ',
      finishedUnread: 'ਪੂਰਾ — ਨਹੀਂ ਪੜ੍ਹਿਆ ਗਿਆ',
      backgroundRunning: 'ਬੈਕਗ੍ਰਾਊਂਡ ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ',
      renamed: 'ਨਾਮ ਬਦਲਿਆ ਗਿਆ',
      renameFailed: 'ਨਾਮ ਬਦਲਣ ਅਸਫਲ',
      renameTitle: 'ਸੈਸ਼ਨ ਦਾ ਨਾਮ ਬਦਲੋ',
      renameDesc: 'ਇਸ ਚੈਟ ਨੂੰ ਯਾਦਗਾਰ ਨਾਮ ਦਿਓ। ਸਾਫ਼ ਕਰਨ ਲਈ ਖਾਲੀ ਛੱਡੋ।',
      untitledPlaceholder: 'ਬੇਨਾਮ ਸੈਸ਼ਨ',
      ageNow: 'ਹੁਣ',
      ageDay: 'ਦਿ',
      ageHour: 'ਘੰ',
      ageMin: 'ਮਿ',
      actionsFor: title => `${title} ਲਈ ਕਾਰਵਾਈਆਂ`,
      handoffOrigin: platform => `${platform} ਤੋਂ ਸੌਂਪਿਆ ਗਿਆ`,
      ownedByProfile: profile => `ਪ੍ਰੋਫ਼ਾਈਲ: ${profile}`,
      untitledChat: id => `ਗੱਲਬਾਤ ${id}`
    },
    dateDivider: {
      today: 'ਅੱਜ ਸਵੇਰੇ',
      yesterday: 'ਕੱਲ੍ਹ',
      thisWeek: 'ਇਸ ਹਫਤੇ ਸਵੇਰੇ',
      lastWeek: 'ਪਿਛਲੇ ਹਫਤੇ',
      thisMonth: 'ਇਸ ਮਹੀਨੇ ਸਵੇਰੇ'
    },
    noMatch: query => `ਕੋਈ ਸੈਸ਼ਨ “${query}” ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।`,
    newSessionIn: label => `${label} ਵਿੱਚ ਨਵਾਂ ਸੈਸ਼ਨ`,
    showMoreIn: (count, label) => `${count} ਨੂੰ ${label} ਵਿੱਚ ਹੋਰ ਦਿਖਾਓ`,
    loadCount: step => `${step} ਹੋਰ ਲੋਡ ਕਰੋ`
  },
  composer: {
    message: 'ਸੁਨੇਹਾ',
    placeholderStarting: 'OpenAmer ਸ਼ੁਰੂ ਕਰਦੇ ਹੋਏ...',
    placeholderReconnecting: 'OpenAmer ਨਾਲ ਮੁੜ ਜੁੜਦੇ ਹੋਏ…',
    placeholderFollowUp: 'ਫੋਲੋ-ਅੱਪ ਭੇਜੋ',
    startVoice: 'ਆਵਾਜ਼ੀ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ',
    queueMessage: 'ਸੁਨੇਹਾ ਕਤਾਰ ਵਿੱਚ ਲਗਾਓ',
    steer: 'ਮੌਜੂਦਾ ਚਲਾਅ ਨੂੰ ਦਿਸਾਓ',
    stop: 'ਰੋਕੋ',
    send: 'ਭੇਜੋ',
    speaking: 'ਬੋਲ ਰਹੇ ਹੋ',
    transcribing: 'ਲਿਖਤੇ ਹੋ',
    thinking: 'ਸੋਚ ਰਹੇ ਹੋ',
    muted: 'ਮਾਇਕ ਬੰਦ ਹੈ',
    listening: 'ਸੁਣ ਰਹੇ ਹੋ',
    muteMic: 'ਮਾਇਕ੍ਰੋਫੋਨ ਬੰਦ ਕਰੋ',
    unmuteMic: 'ਮਾਇਕ੍ਰੋਫੋਨ ਚਾਲੂ ਕਰੋ',
    stopListening: 'ਸੁਣਨਾ ਬੰਦ ਕਰਕੇ ਭੇਜੋ',
    stopShort: 'ਰੋਕੋ',
    endConversation: 'ਆਵਾਜ਼ੀ ਗੱਲਬਾਤ ਸਮਾਪਤ ਕਰੋ',
    endShort: 'ਸਮਾਪਤ ਕਰੋ',
    stopDictation: 'ਡਿਕਟੇਸ਼ਨ ਰੋਕੋ',
    transcribingDictation: 'ਡਿਕਟੇਸ਼ਨ ਲਿਖ ਰਿਹਾ ਹੈ',
    voiceDictation: 'ਵੌਇਸ ਡਿਕਟੇਸ਼ਨ',
    speakReplies: 'ਜਵਾਬ ਉੱਚੇ ਬੋਲ ਕੇ ਪੜ੍ਹੋ',
    stopSpeakingReplies: 'ਜਵਾਬ ਉੱਚੇ ਬੋਲਨਾ ਬੰਦ ਕਰੋ',
    lookupLoading: 'ਲੱਭ ਰਿਹਾ ਹੈ…',
    lookupNoMatches: 'ਕੋਈ ਮੈਚ ਨਹੀਂ।',
    lookupTry: 'ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    lookupOr: 'ਜਾਂ',
    commonCommands: 'ਆਮ ਕਮਾਂਡਾਂ',
    hotkeys: 'ਹਾਟਕੀਜ਼',
    helpFooter: 'ਪੂਰਾ ਪੈਨਲ ਖੋਲ੍ਹਦਾ ਹੈ · ਬੈਕਸਪੇਸ ਬੰਦ ਕਰਦਾ ਹੈ',
    commandDescs: {
      '/help': 'ਕਮਾਂਡਾਂ + ਹਾਟਕੀਜ਼ ਦੀ ਪੂਰੀ ਸੂਚੀ',
      '/clear': 'ਨਵਾਂ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਕਰੋ',
      '/resume': 'ਪਿਛਲਾ ਸੈਸ਼ਨ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
      '/details': 'ਟ੍ਰਾਂਸਕ੍ਰਿਪਟ ਦਾ ਵੇਰਵਾ ਪੱਧਰ ਕੰਟਰੋਲ ਕਰੋ',
      '/copy': 'ਚੋਣ ਜਾਂ ਆਖਰੀ ਸਹਾਇਕ ਸੁਨੇਹੇ ਦੀ ਕਾਪੀ ਕਰੋ',
      '/quit': 'OpenAmer ਤੋਂ ਬਾਹਰ ਨਿਕਲੋ'
    },
    hotkeyDescs: {
      'composer.mention': 'ਹਵਾਲਾ ਫ਼ਾਈਲਾਂ, ਫੋਲਡਰ, urls, git',
      'composer.slash': 'ਸਲੈਸ਼ ਕਮਾਂਡ ਪੈਲੇਟ',
      'composer.help': 'ਇਹ ਤੁਰੰਤ ਮਦਦ (ਬੰਦ ਕਰਨ ਲਈ ਮਿਟਾਓ)',
      'composer.sendNewline': 'ਭੇਜੋ · Shift+Enter ਲਈ ਨਵੀਂ ਲਾਈਨ',
      'composer.sendQueued': 'ਅਗਲਾ ਕਤਾਰਬੱਧ ਟਰਨ ਭੇਜੋ',
      'keybinds.openPanel': 'ਸਾਰੇ ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
      'composer.cancel': 'ਪੌਪਓਵਰ ਬੰਦ ਕਰੋ · ਰਨ ਰੱਦ ਕਰੋ',
      'composer.history': 'ਪੌਪਓਵਰ / ਇਤਿਹਾਸ ਚਕਲਾਓ'
    },
    attachUrlTitle: 'URL ਨਾਲ ਜੋੜੋ',
    attachUrlDesc: 'OpenAmer ਪੇਜ ਲਵੇਗਾ ਅਤੇ ਇਸ ਟਰਨ ਲਈ ਇਸਨੂੰ ਸਨਿਹਾਰੇ ਵਜੋਂ ਸ਼ਾਮਲ ਕਰੇਗਾ।',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'ਪੂਰਾ URL ਸ਼ਾਮਲ ਕਰੋ, ਜਿਵੇਂ ਕਿ',
    attach: 'ਜੋੜੋ',
    attachmentOnly: 'ਸਿਰਫ਼ ਅਟੈਚਮੈਂਟ ਵਾਲਾ ਟਰਨ',
    emptyTurn: 'ਖਾਲੀ ਟਰਨ',
    editingInComposer: 'ਕੋਮਪੋਜ਼ਰ ਵਿੱਚ ਸੋਧ ਰਿਹਾ ਹੈ',
    editingQueuedInComposer: 'ਕੋਮਪੋਜ਼ਰ ਵਿੱਚ ਕਤਾਰਬੱਧ ਟਰਨ ਦੀ ਸੋਧ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ',
    queueEdit: 'ਸੋਧੋ',
    queueSendNext: 'ਅਗਲਾ',
    queueSend: 'ਭੇਜੋ',
    queueDelete: 'ਮਿਟਾਓ',
    queueResume: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    queueResumeTip: 'ਸਟਾਪ ਦੁਆਰਾ ਰੋਕਿਆ ਗਿਆ — ਕਤਾਰਬੱਧ ਟਰਨ ਭੇਜਣਾ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ',
    queueStuckTitle: 'ਕਤਾਰ ਵਿੱਚ ਲਗੀ ਸੁਨੇਹਾ ਨਹੀਂ ਭੇਜਿਆ ਗਿਆ',
    queueStuckBody:
      'ਕਤਾਰ ਵਿੱਚ ਲਗੀ ਟਰਨ ਭੇਜਣ ਵਿੱਚ ਲਗਾਤਾਰ ਅਸਫਲ ਰਹੀ। ਇਹ ਅਜੇ ਵੀ ਕਤਾਰ ਵਿੱਚ ਹੈ — ਇਸਨੂੰ ਦੁਬਾਰਾ ਭੇਜਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    previewUnavailable: 'ਝਲਕ ਉਪਲਬਧ ਨਹੀਂ',
    dictating: 'ਬੋਲ ਰਿਹਾ ਹੈ',
    preparingAudio: 'ਆਡੀਓ ਤਿਆਰ ਕਰ ਰਿਹਾ ਹੈ',
    speakingResponse: 'ਜਵਾਬ ਬੋਲ ਰਿਹਾ ਹੈ',
    readingAloud: 'ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਪੜ੍ਹ ਰਿਹਾ ਹੈ',
    themeSuggestions: 'ਡੈਸਕਟਾਪ ਥੀਮ ਸੁਝਾਅ',
    noMatchingThemes: 'ਕੋਈ ਮੈਚਿੰਗ ਥੀਮ ਨਹੀਂ।',
    themeTryPre: 'ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    themeTryPost: '।',
    attachLabel: 'ਸਾਮਲ ਕਰੋ',
    files: 'ਫ਼ਾਈਲਾਂ…',
    folder: 'ਫੋਲਡਰ…',
    images: 'ਤਸਵੀਰਾਂ…',
    pasteImage: 'ਤਸਵੀਰ ਪੇਸਟ ਕਰੋ',
    promptSnippets: 'ਪ੍ਰੋਮਪਟ ਸਨਿਪਸ…',
    tipPre: 'ਸੁਝਾਅ: ਟਾਈਪ ਕਰੋ',
    tipPost: 'ਫ਼ਾਈਲਾਂ ਨੂੰ ਸਿੱਧਾ ਹਵਾਜ਼ ਵਿੱਚ ਸੰਦਰਭ ਬਣਾਉਣ ਲਈ।',
    snippetsTitle: 'ਪ੍ਰੋਂਪਟ ਸਨਿਪਟ',
    snippetsDesc: 'ਸੰਪਤਕਰਤਾ ਵਿੱਚ ਪਾਉਣ ਲਈ ਸ਼ੁਰੂਆਤੀ ਪ੍ਰੋਂਪਟ ਚੁਣੋ',
    dropFiles: 'ਫਾਈਲਾਂ ਨੱਥੇ ਜੋੜਨ ਲਈ ਛੱਡੋ',
    dropSession: 'ਇਸ ਚੈਟ ਨੂੰ ਲਿੰਕ ਕਰਨ ਲਈ ਛੱਡੋ',
    snippets: {
      codeReview: {
        label: 'ਕੋਡ ਸਮੀਖਿਆ',
        description: 'ਮੌਜੂਦਾ ਬਦਲਾਅ ਦੀ ਜਾਂਚ ਕਰੋ, ਜਿਵੇਂ ਗਲਤੀਆਂ, ਛੱਡੇ ਗਏ ਐਜ ਕੇਸ ਅਤੇ ਗੁੰਮ ਟੈਸਟਾਂ।',
        text: 'ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਦੀ ਗਲਤੀਆਂ, ਰਿਗ੍ਰੈਸ਼ਨਾਂ ਅਤੇ ਗੁੰਮ ਟੈਸਟਾਂ ਲਈ ਸਮੀਖਿਆ ਕਰੋ।'
      },
      implementationPlan: {
        label: 'ਲਾਗੂਕਰਨ ਯੋਜਨਾ',
        description: 'ਕੋਡ ਨੂੰ ਛੇੜਨ ਤੋਂ ਪਹਿਲਾਂ ਤਰੀਕਾ ਦੱਸੋ, ਤਾਂ ਜੋ ਬਦਲਾਅ ਕੇਂਦਰਿਤ ਰਹੇ।',
        text: 'ਕੋਡ ਬਦਲਣ ਤੋਂ ਪਹਿਲਾਂ ਸੰਖੇਪ ਵਿੱਚ ਲਾਗੂਕਰਨ ਯੋਜਨਾ ਬਣਾਓ।'
      },
      explainThis: {
        label: 'ਇਸ ਦੀ ਵਿਆਖਿਆ ਕਰੋ',
        description: 'ਚੁਣੀ ਗਈ ਕੋਡ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਦੱਸੋ ਅਤੇ ਮੁੱਖ ਫਾਈਲਾਂ ਨਾਲ ਲਿੰਕ ਕਰੋ।',
        text: 'ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਦੀ ਵਿਆਖਿਆ ਕਰੋ ਅਤੇ ਮੁੱਖ ਫਾਈਲਾਂ ਦਿਖਾਓ।'
      }
    },
    wakingProfile: profile => `${profile} ਨੂੰ ਜਗਾਇਆ ਜਾ ਰਿਹਾ ਹੈ…`,
    newSessionPlaceholders: [
      'ਅਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹਾਂ?',
      'OpenAmer ਨੂੰ ਕੋਈ ਕੰਮ ਦਿਓ',
      'ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ ਕੀ ਹੈ?',
      'ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ',
      'ਸਾਨੂੰ ਕੀ ਹੱਲ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?',
      'ਕੁਝ ਵੀ ਪੁੱਛੋ',
      'ਇੱਕ ਟੀਚੇ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ'
    ],
    followUpPlaceholders: [
      'ਫਾਲੋ-ਅੱਪ ਭੇਜੋ',
      'ਹੋਰ ਸੰਦਰਭ ਜੋੜੋ',
      'ਬੇਨਤੀ ਨੂੰ ਸੋਧੋ',
      'ਅੱਗੇ ਕੀ ਹੈ?',
      'ਇਸਨੂੰ ਜਾਰੀ ਰੱਖੋ',
      'ਇਸਨੂੰ ਹੋਰ ਅੱਗੇ ਵਧਾਓ',
      'ਸੋਧੋ ਜਾਂ ਜਾਰੀ ਰੱਖੋ'
    ],
    queued: count => `${count} ਕਤਾਰ ਵਿੱਚ`,
    queuedPaused: count => `${count} ਕਤਾਰ ਵਿੱਚ — ਰੋਕਿਆ ਹੋਇਆ`,
    attachments: count => `${count} ਨੱਥੀ ਫ਼ਾਈਲ${count === 1 ? '' : 's'}`,
    previewLabel: label => `${label} ਦੀ ਝਲਕ`,
    couldNotPreview: label => `${label} ਦਾ ਪ੍ਰੀਵਿਊ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ`,
    removeAttachment: label => `${label} ਨੂੰ ਹਟਾਓ`,
    url: 'URL…',
    promptLab: {
      title: 'ਪ੍ਰੌਮਪਟ ਲੈਬ',
      description: 'ਖੋਜੋ, ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਬ੍ਰਾਊਜ਼ ਕਰੋ, ਜਾਂ ਆਪਣੇ ਪ੍ਰੌਮਪਟ ਸੰਭਾਲੋ।',
      searchPlaceholder: 'ਪ੍ਰੌਮਪਟ ਲੱਭੋ',
      saved: 'ਸੰਭਾਲੇ ਪ੍ਰੌਮਪਟ',
      savedEmpty: 'ਹਾਲੇ ਕੋਈ ਸੰਭਾਲੇ ਪ੍ਰੌਮਪਟ ਨਹੀਂ',
      topicsTitle: 'ਵਿਸ਼ੇ',
      showLess: 'ਘੱਟ ਦਿਖਾਓ',
      showMore: 'ਹੋਰ ਦਿਖਾਓ',
      filterAll: 'ਸਭ',
      filterCore: 'OpenAmer',
      filterOwn: 'ਮੇਰੇ',
      empty: 'ਕੋਈ ਪ੍ਰੌਮਪਟ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ',
      emptyHint: 'ਹੋਰ ਵਿਸ਼ਾ ਚੁਣੋ ਜਾਂ ਖੋਜ ਸਾਫ਼ ਕਰੋ।',
      newPrompt: 'ਨਵਾਂ ਪ੍ਰੌਮਪਟ',
      newPromptTitle: 'ਸਿਰਲੇਖ',
      newPromptBody: 'ਪ੍ਰੌਮਪਟ ਪਾਠ [placeholders] ਨਾਲ',
      savePrompt: 'ਪ੍ਰੌਮਪਟ ਸੰਭਾਲੋ',
      cancelPrompt: 'ਰੱਦ ਕਰੋ',
      bookmark: 'ਪ੍ਰੌਮਪਟ ਬੁੱਕਮਾਰਕ ਕਰੋ',
      unsavePrompt: 'ਬੁੱਕਮਾਰਕ ਹਟਾਓ',
      removePrompt: 'ਪ੍ਰੌਮਪਟ ਮਿਟਾਓ',
      suggestedByCore: 'OpenAmer ਵੱਲੋਂ ਸੁਝਾਇਆ ਗਿਆ',
      createdByYou: 'ਤੁਹਾਡੇ ਦੁਆਰਾ ਬਣਾਇਆ ਗਿਆ',
      insertHint: "ਪ੍ਰੌਮਪਟ 'ਤੇ ਕਲਿੱਕ ਕਰਨ ਨਾਲ ਇਹ ਕੰਪੋਜ਼ਰ ਵਿੱਚ ਸ਼ਾਮਲ ਹੁੰਦਾ ਹੈ",
      topics: {
        analyze: 'ਵਿਸ਼ਲੇਸ਼ਣ',
        ask: 'ਪੁੱਛੋ',
        assist: 'ਮਦਦ',
        followUp: 'ਫਾਲੋ-ਅਪ',
        code: 'ਕੋਡ',
        create: 'ਬਣਾਓ',
        edit: 'ਸੰਪਾਦਨ',
        learn: 'ਸਿੱਖੋ',
        optimize: 'ਸੁਧਾਰੋ',
        personalize: 'ਵਿਅਕਤੀਗਤ',
        prepare: 'ਤਿਆਰ',
        troubleshoot: 'ਟ੍ਰਬਲਸ਼ੂਟ'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'AI-ਸਹਾਇਤਾ ਵਿਸ਼ਲੇਸ਼ਣ ਨੂੰ ਹੱਥੋਂ ਵਿਸ਼ਲੇਸ਼ਣ ਨਾਲ [ਉਦੇਸ਼] ਲਈ ਤੁਲਨਾ ਕਰੋ: ਤਾਕਤਾਂ, ਅੰਨ੍ਹੇ ਬਿੰਦੂ, ਅਤੇ ਕਿਹੜਾ ਤਰੀਕਾ ਕਿਸ ਮਾਮਲੇ ਵਿੱਚ ਜਿੱਤਦਾ ਹੈ।',
          title: 'AI ਨੂੰ ਹੱਥੋਂ ਵਿਸ਼ਲੇਸ਼ਣ ਨਾਲ ਤੁਲਨਾ ਕਰੋ'
        },
        'compare-options': {
          body: "[Option A] ਅਤੇ [Option B] ਦੇ ਫਾਇਦੇ ਅਤੇ ਨੁਕਸਾਨਾਂ ਦੀ ਸੂਚੀ ਬਣਾਓ [project] ਲਈ ਇੱਕੋ ਮਾਪਦੰਡਾਂ ਦੇ ਅਧਾਰ 'ਤੇ, ਫਿਰ ਕਾਰਨ ਸਮੇਤ ਇੱਕ ਦੀ ਸਿਫਾਰਸ਼ ਕਰੋ।",
          title: 'ਵਿਕਲਪ A ਅਤੇ B ਨੂੰ ਤੋਲੋ'
        },
        'compare-history': {
          body: '[projects or approaches] ਨੇ [time range] ਦੌਰਾਨ ਕਿਵੇਂ ਪ੍ਰਦਰਸ਼ਨ ਕੀਤਾ, ਇਸ ਦੀ ਤੁਲਨਾ ਕਰੋ ਅਤੇ ਅਜੇ ਵੀ ਲਾਗੂ ਹੋਣ ਵਾਲੇ ਸਬਕ ਨਿਕਾਲੋ।',
          title: 'ਪਿਛਲੇ ਪ੍ਰਦਰਸ਼ਨ ਦੀ ਤੁਲਨਾ ਕਰੋ'
        },
        'summarize-differences': {
          body: '[tool 1] ਅਤੇ [tool 2] ਦੇ ਮੁੱਖ ਅੰਤਰਾਂ ਨੂੰ [use case] ਲਈ ਟੇਬਲ ਵਿੱਚ ਸੰਖੇਪ ਕਰੋ: ਸਮਰੱਥਾ, ਲਾਗਤ, ਮਿਹਨਤ, ਜੋਖਮ।',
          title: 'ਉਪਕਰਣ ਅੰਤਰਾਂ ਦਾ ਸੰਖੇਪ'
        },
        'root-cause': {
          body: '[symptom] ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ ਅਤੇ ਮੁੱਖ ਕਾਰਨ ਨੂੰ ਪਾਸੇ ਪ੍ਰਭਾਵ ਤੋਂ ਵੱਖ ਕਰੋ। ਹਰ ਹਿਪੋਥੈਸਿਸ ਲਈ, ਉਸ ਨੂੰ ਝੂਠਾ ਸਾਬਤ ਕਰਨ ਵਾਲੀ ਜਾਂਚ ਦਾ ਨਾਮ ਦਿਓ।',
          title: 'ਕਾਰਨ ਨੂੰ ਲੱਛਣ ਤੋਂ ਵੱਖ ਕਰੋ'
        },
        'measure-claim': {
          body: 'ਮੇਰਾ ਦਾਅਵਾ ਹੈ [claim]। ਉਸ ਨੂੰ ਸਾਬਤ ਜਾਂ ਝੂਠਾ ਸਾਬਤ ਕਰਨ ਵਾਲੀ ਸਹੀ ਮਾਪਦੰਡ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ, ਫਿਰ ਇਸ ਨੂੰ ਚਲਾਓ ਅਤੇ ਨੰਬਰ ਰਿਪੋਰਟ ਕਰੋ।',
          title: 'ਦਾਅਵੇ ਨੂੰ ਮਾਪਦੰਡ ਵਿੱਚ ਬਦਲੋ'
        },
        'clarify-scope': {
          body: '[task] ਲਾਗੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਮੈਨੂੰ ਉਹ ਪੰਜ ਸਵਾਲ ਪੁੱਛੋ ਜਿਨ੍ਹਾਂ ਦੇ ਜਵਾਬ ਡਿਜ਼ਾਇਨ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਬਦਲ ਸਕਦੇ ਹਨ।',
          title: 'ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਪਸ਼ਟ ਕਰੋ'
        },
        'challenge-assumptions': {
          body: 'ਇਸ ਯੋਜਨਾ ਦੁਆਰਾ [area] ਬਾਰੇ ਕੀਤੇ ਗਏ ਹਰ ਇਕ ਅਨੁਮਾਨ ਦੀ ਸੂਚੀ ਬਣਾਓ। ਦਰਸਾਓ ਕਿ ਕਿਹੜੇ ਪੁਸ਼ਟੀਤ ਹਨ ਅਤੇ ਕਿਹੜੇ ਅਨੁਮਾਨ ਹਨ।',
          title: 'ਛੁਪੇ ਅਨੁਮਾਨ ਬਾਹਰ ਲਿਆਓ'
        },
        'whats-missing': {
          body: 'ਇਸ ਨੂੰ [goal] ਪੂਰਾ ਕਹਿਣ ਲਈ ਕੀ ਘਾਟ ਹੈ? ਸਬੂਤ, ਟੈਸਟ, ਦਸਤਾਵੇਜ਼ ਅਤੇ ਗਲਤੀ ਸੰਭਾਲ ਵਿੱਚ ਖਾਲੀਆਂ ਵੱਖ-ਵੱਖ ਦੱਸੋ।',
          title: 'ਹਾਲੇ ਵੀ ਕੀ ਘਾਟ ਹੈ'
        },
        'decision-record': {
          body: 'ਇੱਕ ਛੋਟਾ ਫੈਸਲਾ ਰਿਕਾਰਡ ਲਿਖੋ [decision] ਲਈ: ਸੰਦਰਭ, ਵਿਚਾਰੇ ਗਏ ਵਿਕਲਪ, ਚੋਣ, ਨਤੀਜੇ, ਅਤੇ ਕੀ ਇਸ ਨੂੰ ਉਲਟ ਸਕਦਾ ਹੈ।',
          title: 'ਫੈਸਲਾ ਰਿਕਾਰਡ ਲਿਖੋ'
        },
        'second-opinion': {
          body: '[plan ਜਾਂ code] ਦਾ ਸੰਦੇਹਪੂਰਨ ਸਮੀਖਿਆਕਾਰ ਬਣੋ। ਤੁਸੀਂ ਕਿੱਥੇ ਪਹਿਲਾਂ ਟੁੱਟਣ ਦੀ ਸੰਭਾਵਨਾ ਰੱਖਦੇ ਹੋ, ਅਤੇ ਇਸ ਤੋਂ ਬਚਣ ਲਈ ਸਭ ਤੋਂ ਸਸਤਾ ਉਪਾਅ ਕੀ ਹੈ?',
          title: 'ਦੂਜੀ ਰਾਏ ਲਵੋ'
        },
        'plan-my-day': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਦੇ ਖੁੱਲ੍ਹੇ ਕੰਮ ਨੂੰ ਪ੍ਰਭਾਵ ਅਨੁਸਾਰ ਕ੍ਰਮਬੱਧ ਕਰੋ ਅਤੇ ਅੱਜ ਕਰਨ ਵਾਲੀਆਂ ਤਿੰਨ ਚੀਜ਼ਾਂ ਚੁਣੋ, ਹਰ ਇੱਕ ਦਾ ਕਾਰਨ ਦੱਸੋ।',
          title: 'ਮੇਰਾ ਦਿਨ ਯੋਜਨਾ ਬਣਾਓ'
        },
        'summarize-thread': {
          body: 'ਇਸ ਗੱਲਬਾਤ ਦਾ ਸੰਖੇਪ ਕਰੋ: ਕੀਤੇ ਫੈਸਲੇ, ਖੁੱਲ੍ਹੇ ਸਵਾਲ, ਅਤੇ ਅਗਲਾ ਕੀ ਹੋਵੇਗਾ। 150 ਸ਼ਬਦਾਂ ਤੋਂ ਘੱਟ ਰੱਖੋ।',
          title: 'ਇਸ ਥ੍ਰੈਡ ਦਾ ਸੰਖੇਪ ਕਰੋ'
        },
        'draft-reply': {
          body: '[message] ਨੂੰ ਮੇਰੀ ਆਵਾਜ਼ ਵਿੱਚ ਜਵਾਬ ਤਿਆਰ ਕਰੋ: ਛੋਟਾ, ਤੱਥਾਤਮਕ, ਬੇਕਾਰ ਬਿਨਾ। ਉਹ ਇੱਕ ਚੀਜ਼ ਦੱਸੋ ਜੋ ਮੈਨੂੰ ਉਨ੍ਹਾਂ ਤੋਂ ਅਜੇ ਵੀ ਚਾਹੀਦੀ ਹੈ।',
          title: 'ਜਵਾਬ ਤਿਆਰ ਕਰੋ'
        },
        checklist: {
          body: '[goal] ਨੂੰ ਕ੍ਰਮਬੱਧ ਚੈਕਲਿਸਟ ਵਿੱਚ ਬਦਲੋ, ਹਰ ਆਈਟਮ ਲਈ ਪੁਸ਼ਟੀਕਰਨ ਕਦਮ ਨਾਲ, ਤਾਂ ਜੋ ਬਿਨਾ ਸਬੂਤ ਦੇ ਕੁਝ ਵੀ ਪੂਰਾ ਨਾ ਮੰਨਿਆ ਜਾ ਸਕੇ।',
          title: 'ਇਸ ਨੂੰ ਚੈਕਲਿਸਟ ਵਿੱਚ ਬਦਲੋ'
        },
        'meeting-notes': {
          body: 'ਇਨ੍ਹਾਂ ਨੋਟਾਂ ਨੂੰ ਕਾਰਵਾਈ ਆਈਟਮਾਂ ਵਿੱਚ ਬਦਲੋ, ਮਾਲਕ ਅਤੇ ਅਗਲਾ ਕਦਮ ਸਮੇਤ, ਫਿਰ ਅਜੇ ਵੀ ਅਣਨਿਰਧਾਰਤ ਚੀਜ਼ਾਂ ਦੀ ਸੂਚੀ ਦਿਓ।',
          title: 'ਨੋਟਾਂ ਨੂੰ ਕਾਰਵਾਈ ਵਿੱਚ ਬਦਲੋ'
        },
        'resume-work': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਦੀ ਮੌਜੂਦਾ ਹਾਲਤ ਪੜ੍ਹੋ ਅਤੇ ਦੱਸੋ ਕਿ ਅਸੀਂ ਕਿੱਥੇ ਰੁਕੇ, ਕੀ ਪੁਸ਼ਟੀਤ ਹੈ, ਅਤੇ ਅਗਲਾ ਇਕਲੌਤਾ ਕਦਮ ਕੀ ਹੈ।',
          title: 'ਜਿੱਥੇ ਅਸੀਂ ਰੁਕੇ ਉੱਥੇ ਤੋਂ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ'
        },
        'find-open-todos': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ TODO, FIXME ਅਤੇ ਅਧੂਰੇ ਕੋਡ ਪਾਥ ਲੱਭੋ, ਫਿਰ ਉਨ੍ਹਾਂ ਨੂੰ ਖਤਰੇ ਅਨੁਸਾਰ ਰੈਂਕ ਕਰੋ ਜੇ ਛੱਡ ਦਿੱਤਾ ਜਾਵੇ।',
          title: 'ਖੁੱਲ੍ਹੇ ਅੰਤ ਲੱਭੋ'
        },
        'recap-session': {
          body: "[topic] ਉੱਤੇ ਪਿਛਲੇ ਸੈਸ਼ਨ ਦਾ ਸੰਖੇਪ ਕਰੋ: ਡਿਸਕ 'ਤੇ ਕੀ ਬਦਲਿਆ, ਕੀ ਸਿਰਫ ਦਾਅਵਾ ਕੀਤਾ ਗਿਆ, ਅਤੇ ਕੀ ਅਜੇ ਵੀ ਸਬੂਤ ਦੀ ਲੋੜ ਹੈ।",
          title: 'ਪਿਛਲੇ ਸੈਸ਼ਨ ਦਾ ਸੰਖੇਪ ਕਰੋ'
        },
        'catch-up-changes': {
          body: 'ਇਸ ਰਿਪੋ ਵਿੱਚ [date ਜਾਂ commit] ਤੋਂ ਬਾਅਦ ਕੀ ਬਦਲਿਆ ਹੈ ਦਿਖਾਓ, ਅਤੇ ਵਿਹਾਰ ਬਦਲਾਅ ਨੂੰ ਰੀਫੈਕਟਰ ਅਤੇ ਫਾਰਮੈਟਿੰਗ ਤੋਂ ਵੱਖ ਕਰੋ।',
          title: 'ਬਦਲਾਵਾਂ ਨਾਲ ਪਕੜੋ'
        },
        'restore-context': {
          body: 'ਰਿਪੋ ਅਤੇ ਨੋਟਸ ਤੋਂ [task] ਲਈ ਮੇਰਾ ਸੰਦਰਭ ਮੁੜ ਬਣਾਓ: ਕੀ ਕਰਦਾ ਹੈ, ਕਿਵੇਂ ਟੈਸਟ ਹੁੰਦਾ ਹੈ, ਕਿੱਥੇ ਫੇਲ ਹੁੰਦਾ ਹੈ।',
          title: 'ਮੇਰਾ ਸੰਦਰਭ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ'
        },
        'code-review': {
          body: 'ਮੌਜੂਦਾ ਬਦਲਾਅ ਦੀ ਰਿਗਰੈਸ਼ਨ, ਛੁੱਟੇ ਐਜ ਕੇਸ ਅਤੇ ਗੁੰਮ ਟੈਸਟਾਂ ਲਈ ਸਮੀਖਿਆ ਕਰੋ। ਗੰਭੀਰਤਾ, ਫਾਈਲ ਅਤੇ ਲਾਈਨ ਨਾਲ ਖੋਜਾਂ ਰਿਪੋਰਟ ਕਰੋ।',
          title: 'ਕੋਡ ਸਮੀਖਿਆ'
        },
        'implementation-plan': {
          body: 'ਕੋਡ ਛੂਹਣ ਤੋਂ ਪਹਿਲਾਂ ਛੋਟਾ ਇੰਪਲੀਮੈਂਟੇਸ਼ਨ ਯੋਜਨਾ ਲਿਖੋ: ਫਾਈਲਾਂ, ਬਦਲਾਅ ਦਾ ਕ੍ਰਮ, ਖਤਰੇ, ਅਤੇ ਹਰ ਕਦਮ ਦੀ ਪੁਸ਼ਟੀ ਕਿਵੇਂ ਹੋਵੇਗੀ।',
          title: 'ਇੰਪਲੀਮੈਂਟੇਸ਼ਨ ਯੋਜਨਾ'
        },
        'explain-this': {
          body: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਸਮਝਾਓ ਅਤੇ ਮੁੱਖ ਫਾਈਲਾਂ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ: ਐਂਟਰੀ ਪੌਇੰਟ, ਡਾਟਾ ਫਲੋ, ਅਤੇ ਗੈਰ-ਸਪਸ਼ਟ ਹਿੱਸਾ।',
          title: 'ਇਹ ਕੋਡ ਸਮਝਾਓ'
        },
        'write-tests': {
          body: 'ਇਸ ਬਦਲਾਅ ਲਈ ਗੁੰਮ ਟੈਸਟ ਲਿਖੋ, ਜਿਸ ਵਿੱਚ ਇੱਕ ਫਿਕਸ ਤੋਂ ਪਹਿਲਾਂ ਫੇਲ ਹੋਣ ਵਾਲਾ ਟੈਸਟ ਵੀ ਸ਼ਾਮਲ ਹੋਵੇ। ਉਨ੍ਹਾਂ ਨੂੰ ਚਲਾਓ ਅਤੇ ਨਤੀਜਾ ਦਿਖਾਓ।',
          title: 'ਗੁੰਮ ਟੈਸਟ ਲਿਖੋ'
        },
        'find-bug': {
          body: '[symptom] ਕਿਉਂ ਹੁੰਦਾ ਹੈ ਪਤਾ ਕਰੋ। ਇੱਕ ਵਾਰ ਵਿੱਚ ਇੱਕ ਹਿਪੋਥੈਸਿਸ ਬਣਾਓ, ਮਾਪ ਨਾਲ ਸਾਬਤ ਜਾਂ ਖਤਮ ਕਰੋ, ਫਿਰ ਕੋਡ ਬਦਲੋ।',
          title: 'ਬੱਗ ਲੱਭੋ'
        },
        'tighten-diff': {
          body: 'ਇਸ ਬਦਲਾਅ ਨੂੰ ਸਭ ਤੋਂ ਛੋਟੇ ਡਿਫ ਤੱਕ ਘਟਾਓ ਜੋ ਸਮੱਸਿਆ ਹੱਲ ਕਰੇ। ਕੀ ਛੱਡੋਗੇ ਅਤੇ ਕਿਉਂ, ਲਿਸਟ ਕਰੋ।',
          title: 'ਡਿਫ ਛੋਟਾ ਰੱਖੋ'
        },
        'scaffold-feature': {
          body: '[feature] ਨੂੰ ਅੰਤ ਤੱਕ ਸਕੈਫੋਲਡ ਕਰੋ: ਡਾਟਾ ਮਾਡਲ, ਐਂਟਰੀ ਪੌਇੰਟ, ਟੈਸਟ ਅਤੇ ਡੌਕਸ। ਬਣਾਈਆਂ ਹਰ ਫਾਈਲ ਦਾ ਨਾਮ ਦਿਓ।',
          title: 'ਇੱਕ ਫੀਚਰ ਸਕੈਫੋਲਡ ਕਰੋ'
        },
        'write-readme': {
          body: 'ਇਸ ਪ੍ਰੋਜੈਕਟ ਲਈ README ਲਿਖੋ: ਇਹ ਕੀ ਕਰਦਾ ਹੈ, ਕਿਵੇਂ ਚਲਾਉਣਾ ਹੈ, ਕਿਵੇਂ ਜਾਂਚਣਾ ਹੈ, ਅਤੇ ਜਾਣੇ-ਪਛਾਣੇ ਸੀਮਾਵਾਂ।',
          title: 'README ਲਿਖੋ'
        },
        'api-endpoint': {
          body: '[resource] ਲਈ ਐਂਡਪੌਇੰਟ ਸ਼ਾਮਲ ਕਰੋ: ਰੂਟ, ਵੈਲੀਡੇਸ਼ਨ, ਗਲਤੀ ਕੇਸ ਅਤੇ ਹਰ ਕੇਸ ਲਈ ਟੈਸਟ। ਮੌਜੂਦਾ ਪੈਟਰਨ ਦੀ ਪਾਲਣਾ ਕਰੋ।',
          title: 'ਐਂਡਪੌਇੰਟ ਸ਼ਾਮਲ ਕਰੋ'
        },
        'ui-component': {
          body: 'ਮੌਜੂਦਾ ਪ੍ਰਿਮਿਟਿਵ ਨਾਲ [component] ਬਣਾਓ: ਲੋਡਿੰਗ, ਖਾਲੀ, ਗਲਤੀ ਅਤੇ ਪੂਰਾ ਸਟੇਟ, ਅਤੇ ਕੀਬੋਰਡ ਪਹੁੰਚ।',
          title: 'UI ਕੰਪੋਨੈਂਟ ਬਣਾਓ'
        },
        'sample-data': {
          body: '[entity] ਲਈ ਹਕੀਕਤੀ ਨਮੂਨਾ ਡਾਟਾ ਬਣਾਓ: 20 ਰੋਜ਼ ਜੋ UI ਨੂੰ ਬਚਣ ਵਾਲੇ ਐਜ ਕੇਸ ਦਿਖਾਉਂਦੀਆਂ ਹਨ।',
          title: 'ਨਮੂਨਾ ਡਾਟਾ ਬਣਾਓ'
        },
        'rename-across': {
          body: "ਸਭ ਥਾਵਾਂ 'ਤੇ [old name] ਨੂੰ [new name] ਨਾਲ ਬਦਲੋ, ਟੈਸਟ, ਦਸਤਾਵੇਜ਼ ਅਤੇ ਸੰਰਚਨਾ ਸਮੇਤ। ਸੋਧ ਤੋਂ ਪਹਿਲਾਂ ਸੂਚੀ ਦਿਖਾਓ।",
          title: 'ਕੋਡਬੇਸ ਵਿੱਚ ਰੀਨੇਮ ਕਰੋ'
        },
        'extract-function': {
          body: '[block] ਨੂੰ ਨਾਮ ਵਾਲੇ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੱਢੋ, ਟੈਸਟ ਸਮੇਤ। ਵਿਹਾਰ ਇਕੋ ਜਿਹਾ ਰੱਖੋ ਅਤੇ ਦੱਸੋ ਕਿ ਨਾਮ ਠੀਕ ਕਿਉਂ ਹੈ।',
          title: 'ਫੰਕਸ਼ਨ ਕੱਢੋ'
        },
        'migrate-api': {
          body: '[call site] ਨੂੰ [new API] ਵੱਲ ਮਾਈਗਰੇਟ ਕਰੋ। ਹਰ ਵਿਹਾਰ ਅੰਤਰ ਦੀ ਸੂਚੀ ਬਣਾਓ ਅਤੇ ਹਰ ਇੱਕ ਨੂੰ ਟੈਸਟ ਨਾਲ ਕਵਰ ਕਰੋ।',
          title: 'ਨਵੇਂ API ਵੱਲ ਮਾਈਗਰੇਟ ਕਰੋ'
        },
        'update-deps': {
          body: "[dependency] ਨੂੰ ਸਭ ਤੋਂ ਨਵੀਂ ਅਨੁਕੂਲ ਵਰਜਨ 'ਤੇ ਅਪਡੇਟ ਕਰੋ, ਜਾਂਚ ਚਲਾਓ, ਅਤੇ ਉਹ ਕੀ ਤੋੜਿਆ ਗਿਆ ਹੈ, ਉਸ ਦੀ ਰਿਪੋਰਟ diff ਨਾਲ ਦਿਓ।",
          title: 'ਡਿਪੈਂਡੇੰਸੀਜ਼ ਅਪਡੇਟ ਕਰੋ'
        },
        'format-pass': {
          body: "[path] 'ਤੇ ਫਾਰਮੈਟਰ ਚਲਾਓ ਇੱਕ ਵੱਖਰੇ ਕਮਿਟ ਵਜੋਂ ਤਾਂ ਜੋ ਅਗਲਾ ਅਸਲ ਬਦਲਾਅ ਪੜ੍ਹਨਯੋਗ ਹੋਵੇ। ਸਾਬਤ ਕਰੋ ਕਿ diff ਸਿਰਫ ਫਾਰਮੈਟਿੰਗ ਹੈ।",
          title: 'ਫਾਰਮੈਟਰ-ਮਾਤਰ ਪਾਸ'
        },
        'tour-codebase': {
          body: 'ਇਸ ਕੋਡਬੇਸ ਦੀ ਪੜ੍ਹਨ ਯਾਤਰਾ ਦਿਓ: ਪੰਜ ਫਾਈਲਾਂ ਜੋ ਇਸ ਦੀ ਵਧੀਕ ਵਿਆਖਿਆ ਕਰਦੀਆਂ ਹਨ, ਠੀਕ ਕ੍ਰਮ ਵਿੱਚ, ਹਰ ਇੱਕ ਲਈ ਇੱਕ ਵਾਕ।',
          title: 'ਕੋਡਬੇਸ ਦਾ ਦੌਰਾ ਕਰੋ'
        },
        'teach-concept': {
          body: '[concept] ਸਿਖਾਓ, ਜੋ ਮੈਂ ਪਹਿਲਾਂ [related thing] ਬਾਰੇ ਜਾਣਦਾ ਹਾਂ, ਇੱਕ ਕੰਮ ਕੀਤਾ ਉਦਾਹਰਨ ਅਤੇ ਇੱਕ ਫੰਧੇ ਨਾਲ।',
          title: 'ਸੰਕਲਪ ਸਿਖਾਓ'
        },
        'trace-dataflow': {
          body: '[value] ਨੂੰ ਉਸ ਥਾਂ ਤੋਂ ਟ੍ਰੇਸ ਕਰੋ ਜਿੱਥੇ ਇਹ ਸਿਸਟਮ ਵਿੱਚ ਦਾਖਲ ਹੁੰਦਾ ਹੈ ਤੱਕ ਜਿੱਥੇ ਇਹ ਸਟੋਰ ਅਤੇ ਰੈਂਡਰ ਹੁੰਦਾ ਹੈ। ਹਰ ਕਦਮ ਨੂੰ ਫਾਈਲ ਅਤੇ ਫੰਕਸ਼ਨ ਨਾਲ ਨਾਮ ਦਿਓ।',
          title: 'ਡਾਟਾ ਫਲੋ ਟ੍ਰੇਸ ਕਰੋ'
        },
        'quiz-me': {
          body: "[topic] 'ਤੇ ਮੈਨੂੰ ਪੰਜ ਪ੍ਰਸ਼ਨਾਂ ਨਾਲ ਕਵਿਜ਼ ਕਰੋ ਜੋ ਮੁਸ਼ਕਲ ਹੁੰਦੇ ਜਾਣ, ਫਿਰ ਜਿਨ੍ਹਾਂ ਨੂੰ ਮੈਂ ਗੁਆ ਲਿਆ ਉਹ ਸਮਝਾਓ।",
          title: 'ਕਵਿਜ਼ ਕਰੋ'
        },
        'reading-list': {
          body: "[topic] 'ਤੇ ਇੱਕ ਛੋਟੀ ਪੜ੍ਹਨ ਸੂਚੀ ਦਿਓ: ਪਹਿਲਾਂ ਮੁੱਖ ਸਰੋਤ, ਹਰ ਇੱਕ ਲਈ ਕੀ ਜਵਾਬ ਦਿੰਦਾ ਹੈ ਅਤੇ ਕੀ ਨਹੀਂ।",
          title: 'ਪੜ੍ਹਨ ਸੂਚੀ ਤਿਆਰ ਕਰੋ'
        },
        'profile-hotpath': {
          body: '[path or function] ਦੀ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ ਅਤੇ ਤਿੰਨ ਮੁੱਖ ਖਰਚੇ ਨੰਬਰਾਂ ਨਾਲ ਦੱਸੋ। ਮਾਪ ਦੁਹਰਾਏ ਜਾਣ ਤੱਕ ਕੁਝ ਨਾ ਬਦਲੋ।',
          title: 'ਹੌਟ ਪਾਥ ਦੀ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ'
        },
        'reduce-tokens': {
          body: '[prompt or request] ਦੀ ਟੋਕਨ ਲਾਗਤ ਨੂੰ ਅੱਧਾ ਕਰੋ ਬਿਨਾ ਉਹ ਹਿੱਸੇ ਗੁਆਏ ਜੋ ਜਵਾਬ ਬਦਲਦੇ ਹਨ। ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦਿਖਾਓ।',
          title: 'ਟੋਕਨ ਲਾਗਤ ਘਟਾਓ'
        },
        'cache-plan': {
          body: '[call] ਲਈ ਕੈਸ਼ ਡਿਜ਼ਾਈਨ ਕਰੋ: ਕੁੰਜੀ, ਅਣਮਾਨਤਾ, ਪੁਰਾਣੇਪਨ ਦਾ ਖਤਰਾ ਅਤੇ ਟੈਸਟ ਜੋ ਸਾਬਤ ਕਰੇ ਕਿ ਪੁਰਾਣੀ ਪੜ੍ਹਾਈ ਨਹੀਂ ਹੋ ਸਕਦੀ।',
          title: 'ਕੈਸ਼ ਸ਼ਾਮਲ ਕਰੋ'
        },
        'query-tuning': {
          body: '[query] ਨੂੰ ਤੇਜ਼ ਕਰੋ ਅਤੇ ਯੋਜਨਾ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਦਿਖਾਓ। ਜੇ ਯੋਜਨਾ ਬਦਲਦੀ ਨਹੀਂ, ਤਾਂ ਕਹੋ ਅਤੇ ਰੁਕੋ।',
          title: 'ਕੁਐਰੀ ਨੂੰ ਸੁਧਾਰੋ'
        },
        'bundle-size': {
          body: '[bundle] ਨੂੰ [size] ਵਧਾਉਣ ਵਾਲੀ ਚੀਜ਼ ਦੱਸੋ ਅਤੇ ਬਿਨਾ ਵਿਵਹਾਰ ਬਦਲੇ ਇਸ ਨੂੰ ਹਟਾਓ। ਆਕਾਰ ਦੇ ਫਰਕ ਨੂੰ ਸਾਬਤ ਕਰੋ।',
          title: 'ਬੰਡਲ ਨੂੰ ਘਟਾਓ'
        },
        'set-tone': {
          body: 'ਹੁਣ ਤੋਂ [tone, e.g. blunt and short] ਵਿੱਚ ਜਵਾਬ ਦਿਓ। ਕੋਡ ਅਤੇ ਕਮਿਟਸ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਰੱਖੋ।',
          title: 'ਟੋਨ ਸੈੱਟ ਕਰੋ'
        },
        'set-format': {
          body: 'ਪਹਿਲਾਂ ਨਤੀਜਾ ਦਿਓ, ਫਿਰ ਵੱਧ ਤੋਂ ਵੱਧ ਤਿੰਨ ਸਹਾਇਕ ਲਾਈਨਾਂ। ਪਹਿਲਾਂ ਕੋਈ ਪਰੇਚਾ ਨਹੀਂ, ਅੰਤ ਵਿੱਚ ਕੋਈ ਸੰਖੇਪ ਨਹੀਂ।',
          title: 'ਜਵਾਬ ਫਾਰਮੈਟ ਸੈੱਟ ਕਰੋ'
        },
        'define-boundaries': {
          body: 'ਇਹ ਨਿਯਮ ਯਾਦ ਰੱਖੋ: ਹਮੇਸ਼ਾ [do this], ਕਦੇ ਵੀ [do that] ਨਹੀਂ। ਬਿਨਾ ਪੁੱਛੇ ਲਾਗੂ ਕਰੋ।',
          title: 'ਕਰੋ ਅਤੇ ਨਾ ਕਰੋ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ'
        },
        'remember-context': {
          body: 'ਇਸ ਨੂੰ ਸਥਾਈ ਸੰਦਰਭ ਵਜੋਂ ਸਟੋਰ ਕਰੋ: [fact]। ਬਿਨਾ ਪੁੱਛੇ ਭਵਿੱਖੀ ਸੈਸ਼ਨਾਂ ਵਿੱਚ ਵਰਤੋਂ।',
          title: 'ਇਸ ਸੰਦਰਭ ਨੂੰ ਯਾਦ ਰੱਖੋ'
        },
        'explain-my-style': {
          body: 'ਮੇਰੇ ਆਖਰੀ ਸੁਨੇਹੇ ਪੜ੍ਹੋ ਅਤੇ ਮੇਰੀ ਕੰਮ ਕਰਨ ਦੀ ਸ਼ੈਲੀ ਨੂੰ ਪੰਜ ਬਿੰਦੂਆਂ ਵਿੱਚ ਵਰਣਨ ਕਰੋ, ਫਿਰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਇਸ ਨੂੰ ਫਿੱਟ ਕਰਨ ਲਈ ਕੀ ਬਦਲਣਾ ਚਾਹੀਦਾ ਹੈ।',
          title: 'ਮੇਰੀ ਸ਼ੈਲੀ ਪੜ੍ਹੋ'
        },
        'release-checklist': {
          body: '[version] ਲਈ ਰਿਲੀਜ਼ ਚੈਕਲਿਸਟ ਲਿਖੋ: ਕੀ ਪੁਸ਼ਟੀਤ ਹੈ, ਕੀ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਕੀ ਘੋਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਰੋਲਬੈਕ ਟ੍ਰਿਗਰ।',
          title: 'ਰਿਲੀਜ਼ ਚੈਕਲਿਸਟ'
        },
        'migration-plan': {
          body: "[change] ਲਈ ਮਾਈਗ੍ਰੇਸ਼ਨ ਯੋਜਨਾ ਲਿਖੋ: ਕਦਮਾਂ ਦੀ ਕ੍ਰਮ, ਕੀ ਦੋ ਵਾਰ ਸੁਰੱਖਿਅਤ ਤੌਰ 'ਤੇ ਚਲਦਾ ਹੈ, ਅਤੇ ਹਰ ਪੜਾਅ ਨੂੰ ਕਿਵੇਂ ਸਤਿਆਪਿਤ ਕਰਨਾ ਹੈ।",
          title: 'ਮਾਈਗ੍ਰੇਸ਼ਨ ਯੋਜਨਾ'
        },
        'test-plan': {
          body: '[feature] ਲਈ ਟੈਸਟ ਯੋਜਨਾ ਲਿਖੋ: ਮਹੱਤਵਪੂਰਨ ਕੇਸ, ਹਰ ਇੱਕ ਲਈ ਇੱਕ ਟੈਸਟ, ਅਤੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਲਿਖੋਗੇ।',
          title: 'ਟੈਸਟ ਯੋਜਨਾ'
        },
        'risk-register': {
          body: '[plan] ਦੇ ਖ਼ਤਰੇ ਦੀ ਸੂਚੀ ਬਣਾਓ: ਸੰਭਾਵਨਾ, ਪ੍ਰਭਾਵ ਅਤੇ ਹਰ ਇੱਕ ਲਈ ਸਭ ਤੋਂ ਸਸਤਾ ਪਹਿਲਾ ਸੰਕੇਤ।',
          title: 'ਖ਼ਤਰਾ ਰਜਿਸਟਰ'
        },
        'rollback-plan': {
          body: '[change] ਲਈ ਰੋਲਬੈਕ ਯੋਜਨਾ ਲਿਖੋ: ਪਿੱਛੇ ਦੇ ਸਹੀ ਕਦਮ, ਕਿਹੜਾ ਡਾਟਾ ਸੰਭਾਲਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ, ਅਤੇ ਰੋਲਬੈਕ ਕੰਮ ਕੀਤਾ ਇਹ ਕਿਵੇਂ ਸਾਬਤ ਕਰਨਾ ਹੈ।',
          title: 'ਰੋਲਬੈਕ ਯੋਜਨਾ'
        },
        'debug-repro': {
          body: '[bug] ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਪੁਨਰ-ਨਿਰਮਾਣ ਬਣਾਓ ਅਤੇ ਇਸ ਨੂੰ ਫੇਲ ਹੁੰਦਾ ਦਿਖਾਓ। ਪੁਨਰ-ਨਿਰਮਾਣ ਭਰੋਸੇਯੋਗ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸੁਧਾਰ ਨਹੀਂ।',
          title: 'ਪੁਨਰ-ਨਿਰਮਾਣ ਬਣਾਓ'
        },
        'read-stacktrace': {
          body: 'ਇਹ ਸਟੈਕ ਟ੍ਰੇਸ ਪੜ੍ਹੋ, ਸਾਡਾ ਪਹਿਲਾ ਫਰੇਮ ਦੱਸੋ, ਅਤੇ ਦੱਸੋ ਕਿ ਉਸ ਵੇਲੇ ਕੋਡ ਕਿਸ ਹਾਲਤ ਵਿੱਚ ਸੀ।',
          title: 'ਸਟੈਕ ਟ੍ਰੇਸ ਪੜ੍ਹੋ'
        },
        'flaky-test': {
          body: 'ਪਤਾ ਲਗਾਓ ਕਿ [test] ਕਿਉਂ ਅਸਥਿਰ ਹੈ: ਸਮਾਂ, ਸਾਂਝੀ ਹਾਲਤ ਜਾਂ ਵਾਤਾਵਰਨ? ਸਬੂਤ ਦਿਓ, ਫਿਰ ਕਾਰਨ ਠੀਕ ਕਰੋ।',
          title: 'ਅਸਥਿਰ ਟੈਸਟ ਕਾਬੂ ਕਰੋ'
        },
        'env-diff': {
          body: 'ਉਸ ਵਾਤਾਵਰਨ ਦੀ ਤੁਲਨਾ ਕਰੋ ਜਿੱਥੇ [thing] ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ ਜਿੱਥੇ ਫੇਲ ਹੁੰਦਾ ਹੈ: ਵਰਜ਼ਨ, ਪਾਥ, env vars, ਇਜਾਜ਼ਤਾਂ।',
          title: 'ਵਾਤਾਵਰਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ'
        },
        'recover-state': {
          body: 'ਇਹ ਹਾਲਤ ਖਰਾਬ ਹੈ: [symptom]। ਪਤਾ ਕਰੋ ਕਿ ਕੀ ਅਜੇ ਬਰਕਰਾਰ ਹੈ, ਉਸ ਦਾ ਬੈਕਅੱਪ ਲਓ, ਫਿਰ ਇੱਕ-ਇੱਕ ਪੁਸ਼ਟੀਯੋਗ ਕਦਮ ਨਾਲ ਮੁਰੰਮਤ ਕਰੋ।',
          title: 'ਖਰਾਬ ਹਾਲਤ ਬਹਾਲ ਕਰੋ'
        }
      }
    }
  },
  statusStack: {
    agents: 'ਏਜੰਟ',
    running: 'ਚੱਲ ਰਿਹਾ ਹੈ',
    stop: 'ਰੋਕੋ',
    dismiss: 'ਖਾਰਜ ਕਰੋ',
    coding: {
      title: 'ਕੰਮ ਕਰਦੀ ਟ੍ਰੀ',
      noBranch: 'ਕੋਈ ਬ੍ਰਾਂਚ ਨਹੀਂ',
      detached: 'ਵੱਖਰੀ ਹੋਈ ਸਥਿਤੀ',
      scopeLastTurn: 'ਪਿਛਲਾ ਟਰਨ',
      commit: 'ਕਮਿਟ ਕਰੋ',
      commitAndPush: 'ਕਮਿਟ ਅਤੇ ਪੁਸ਼ ਕਰੋ',
      commitPlaceholder: 'ਸੁਨੇਹਾ (⌘↵ ਨਾਲ ਕਮਿਟ ਕਰੋ)',
      generateCommitMessage: 'ਕਮਿਟ ਸੁਨੇਹਾ ਤਿਆਰ ਕਰੋ',
      stopGenerating: 'ਤਿਆਰ ਕਰਨਾ ਬੰਦ ਕਰੋ',
      createPr: 'PR ਬਣਾਓ',
      openPr: 'PR ਖੋਲ੍ਹੋ',
      ghMissing: 'GitHub CLI (gh) ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ PR ਖੋਲ੍ਹਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ',
      agentShip: 'OpenAmer ਨੂੰ PR ਖੋਲ੍ਹਣ ਲਈ ਕਹੋ',
      agentShipPrompt:
        'ਮੌਜੂਦਾ ਤਬਦੀਲੀਆਂ ਦੀ ਸਮੀਖਿਆ ਕਰੋ, ਸਾਫ਼ conventional-commit ਸੁਨੇਹੇ ਨਾਲ ਕਮਿਟ ਕਰੋ, ਬ੍ਰਾਂਚ ਪੁਸ਼ ਕਰੋ ਅਤੇ ਪੁਲ ਰਿਕਵੇਸਟ ਖੋਲ੍ਹੋ।',
      newBranch: 'ਨਵੀਂ ਬ੍ਰਾਂਚ',
      worktrees: 'ਵਰਕਟ੍ਰੀਆਂ',
      clean: 'ਸਾਫ਼-ਸੁਥਰਾ',
      review: 'ਸਮੀਖਿਆ',
      close: 'ਬੰਦ ਕਰੋ',
      openChanges: 'ਤਰਕਾਰਾਂ ਖੋਲ੍ਹੋ',
      openFile: 'ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ',
      stage: 'ਸਟੇਜ਼ ਕਰੋ',
      unstage: 'ਅਨਸਟੇਜ਼ ਕਰੋ',
      stageAll: 'ਸਭ ਸਟੇਜ਼ ਕਰੋ',
      viewAsTree: 'ਰੁੱਖ ਵਜੋਂ ਵੇਖੋ',
      viewAsList: 'ਸੂਚੀ ਵਜੋਂ ਵੇਖੋ',
      revert: "ਮੂਲ ਸਥਿਤ੩� 'ਤੇ ਵਾਪਸ ਕਰੋ",
      revertAll: "ਸਭ ਨੂੰ ਮੂਲ ਸਥਿਤ੩� 'ਤੇ ਵਾਪਸ ਕਰੋ",
      revertConfirm:
        "ਇਸ ਫ਼ਾਈਲ ਦੀਆਂ ਤਰਕਾਰਾਂ ਛੱਡ ਦਿਓ ਅਤੇ ਇਸਨੂੰ ਕਮਿਟ ਕੀਤੀ ਸਥਿਤੀ 'ਤੇ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ? ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।",
      revertAllConfirm:
        "ਹਰ ਤਰਕਾਰ ਛੱਡ ਦਿਓ ਅਤੇ ਫ਼ਾਈਲਾਂ ਨੂੰ ਕਮਿਟ ਕੀਤੀ ਸਥਿਤੀ 'ਤੇ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ? ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।",
      staged: 'ਸਟੇਜ਼ ਕੀਤੀਆਂ',
      noChanges: 'ਕੋਈ ਤਰਕਾਰ ਨਹੀਂ',
      notRepo: 'ਇਹ git ਰਿਪੋਜ਼ਟਰੀ ਨਹੀਂ ਹੈ',
      noDiff: 'ਦਿਖਾਉਣ ਲਈ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ',
      scopeUncommitted: 'ਕਮਿਟ ਨਹੀਂ ਕੀਤੀਆਂ',
      scopeBranch: 'ਬ੍ਰਾਂਚ',
      changed: count => `${count} ਬਦਲੇ ਗਏ`,
      ahead: count => `${count} ਅੱਗੇ`,
      behind: count => `${count} ਪਿੱਛੇ`,
      branchOffFrom: base => `${base} ਤੋਂ ਨਵੀਂ ਬ੍ਰਾਂਚ`,
      switchTo: branch => `${branch} 'ਤੇ ਜਾਓ`,
      switchFailed: branch => `${branch} 'ਤੇ ਨਹੀਂ ਜਾ ਸਕੇ`
    },
    background: count => `${count} ਪਿਛੋਕੜ`,
    subagents: count => `${count} ਉਪ-ਏਜੰਟ${count === 1 ? '' : 's'}`,
    todos: (done, total) => `ਕਾਰਜ ${done}/${total}`,
    exit: code => `ਬਾਹਰ ਨਿਕਲੋ ${code}`
  },
  updates: {
    stages: {
      idle: 'ਤਿਆਰ ਹੋ ਰਹੇ ਹਾਂ…',
      prepare: 'ਤਿਆਰ ਹੋ ਰਹੇ ਹਾਂ…',
      fetch: 'ਡਾਊਨਲੋਡ ਹੋ ਰਹੇ ਹਾਂ…',
      pull: 'ਲਗਭਗ ਪੂਰਾ ਹੋ ਗਿਆ…',
      pydeps: 'ਅੰਤਮ ਕਦਮ…',
      update: 'OpenAmer ਨੂੰ ਅੱਪਡੇਟ ਕਰ ਰਹੇ ਹਾਂ…',
      rebuild: 'ਡੈਸਕਟਾਪ ਐਪ ਨੂੰ ਮੁੜ ਬਣਾ ਰਹੇ ਹਾਂ…',
      restart: 'OpenAmer ਨੂੰ ਮੁੜ ਚਾਲੂ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ…',
      done: 'ਅੱਪਡੇਟ ਪੂਰਾ',
      manual: 'ਟਰਮੀਨਲ ਤੋਂ ਅੱਪਡੇਟ ਕਰੋ',
      guiSkew: 'ਡੈਸਕਟਾਪ ਐਪ ਅੱਪਡੇਟ ਕਰੋ',
      error: 'ਅੱਪਡੇਟ ਰੋਕਿਆ ਗਿਆ'
    },
    checking: 'ਅੱਪਡੇਟਾਂ ਲੱਭ ਰਹੇ ਹਾਂ…',
    checkFailedTitle: 'ਅੱਪਡੇਟਾਂ ਲੱਭਣ ਲਈ ਅਸਫਲ',
    tryAgain: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    notAvailableTitle: 'ਕੋਈ ਅੱਪਡੇਟ ਉਪਲਬਧ ਨਹੀਂ',
    unsupportedMessage: 'ਇਸ ਇੰਸਟਾਲ ਵਿੱਚੋਂ OpenAmer ਆਪਣੇ ਆਪ ਨੂੰ ਅੱਪਡੇਟ ਨਹੀਂ ਕਰ ਸਕਦਾ।',
    connectionRetry: 'ਆਪਣਾ ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਅਤੇ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    latestBody: 'ਤੁਸੀਂ ਨਵੀਨਤਮ ਵਰਜਨ ਚਲਾ ਰਹੇ ਹੋ।',
    latestBodyBackend: 'ਬੈਕਐਂਡ ਨਵੀਨਤਮ ਵਰਜਨ ਚਲਾ ਰਿਹਾ ਹੈ।',
    allSetTitle: 'ਤੁਹਾਡਾ ਸਭ ਕੁਝ ਤਿਆਰ ਹੈ',
    availableTitle: 'ਨਵਾਂ ਅੱਪਡੇਟ ਉਪਲਬਧ',
    availableBody: 'OpenAmer ਦਾ ਨਵਾਂ ਵਰਜਨ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ।',
    availableTitleBackend: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਉਪਲਬਧ',
    availableBodyBackend: 'ਕਨੈਕਟ ਕੀਤੇ OpenAmer ਬੈਕਐਂਡ ਦਾ ਨਵਾਂ ਵਰਜਨ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ।',
    availableBodyNoChangelog: 'ਨਵਾਂ ਵਰਜਨ ਤਿਆਰ ਹੈ। ਇਸ ਇੰਸਟਾਲ ਕਿਸਮ ਲਈ ਰੀਲੀਜ਼ ਨੋਟਸ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।',
    updateNow: 'ਹੁਣੇ ਅੱਪਡੇਟ ਕਰੋ',
    maybeLater: 'ਬਾਅਦ ਵਿੱਚ ਵੀ ਹੋ ਸਕਦਾ ਹੈ',
    manualTitle: 'ਆਪਣੇ ਟਰਮੀਨਲ ਤੋਂ ਅੱਪਡੇਟ ਕਰੋ',
    manualBody:
      'ਤੁਸੀਂ OpenAmer ਕਮਾਂਡ ਲਾਈਨ ਤੋਂ ਇੰਸਟਾਲ ਕੀਤਾ ਹੈ, ਇਸ ਲਈ ਅੱਪਡੇਟ ਵੀ ਉੱਥੇ ਹੀ ਚੱਲਦੇ ਹਨ। ਇਹ ਆਪਣੇ ਟਰਮੀਨਲ ਵਿੱਚ ਪੇਸਟ ਕਰੋ:',
    manualPickedUp: 'OpenAmer ਅਗਲੀ ਵਾਰ ਸ਼ੁਰੂ ਕਰਨ ਵੇਲੇ ਨਵਾਂ ਵਰਜਨ ਲੈ ਲਵੇਗਾ।',
    guiSkewTitle: 'ਡੈਸਕਟਾਪ ਐਪ ਅੱਪਡੇਟ ਕਰੋ',
    guiSkewBody:
      'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਹੋ ਗਿਆ ਸੀ, ਪਰ ਇਸ ਡੈਸਕਟਾਪ ਐਪ ਪੈਕੇਜ ਵਿੱਚ ਕੋਈ ਬਦਲਾਅ ਨਹੀਂ ਕੀਤਾ ਗਿਆ। ਮੈਚ ਕਰਨ ਲਈ OpenAmer ਡੈਸਕਟਾਪ ਐਪ (ਤੁਹਾਡਾ AppImage / .deb / .rpm) ਅੱਪਡੇਟ ਜਾਂ ਮੁੜ ਇੰਸਟਾਲ ਕਰੋ।',
    copy: 'ਕਾਪੀ ਕਰੋ',
    copied: 'ਕਾਪੀ ਹੋ ਗਿਆ',
    done: 'ਹੋ ਗਿਆ',
    applyingBody:
      'OpenAmer ਅੱਪਡੇਟਰ ਆਪਣੇ ਵੱਖਰੇ ਵਿੰਡੋ ਵਿੱਚ ਕੰਮ ਸੰਭਾਲਦਾ ਹੈ ਅਤੇ ਪੂਰਾ ਹੋਣ ਤੋਂ ਬਾਅਦ OpenAmer ਆਪਣੇ ਆਪ ਮੁੜ ਖੁੱਲ੍ਹਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਅੱਪਡੇਟ ਹੁਣੇ ਦੌਰਾਨ OpenAmer ਨੂੰ ਆਪਣੇ ਆਪ ਮੁੜ ਨਾ ਖੋਲ੍ਹੋ।',
    applyingBodyBackend: 'ਰਿਮੋਟ ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਲਾਗੂ ਕਰ ਰਿਸਟਾਰਟ ਹੋਵੇਗਾ। OpenAmer ਵਾਪਸ ਆਉਣ ਤੇ ਆਪਣੇ ਆਪ ਮੁੜ ਜੁੜ ਜਾਵੇਗਾ।',
    applyingClose: 'ਅੱਪਡੇਟ ਚੱਲਣ ਦੌਰਾਨ ਇਹ ਵਿੰਡੋ ਬੰਦ ਹੋ ਜਾਵੇਗੀ, ਫਿਰ OpenAmer ਆਪਣੇ ਆਪ ਮੁੜ ਖੁੱਲ੍ਹੇਗਾ।',
    errorTitle: 'ਅੱਪਡੇਟ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ',
    errorBody: 'ਕੋਈ ਚਿੰਤਾ ਨਹੀਂ — ਕੁਝ ਵੀ ਨਹੀਂ ਗੁਆਇਆ ਗਿਆ। ਤੁਸੀਂ ਹੁਣੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰ ਸਕਦੇ ਹੋ।',
    notNow: 'ਹੁਣੇ ਨਹੀਂ',
    applyStatus: {
      preparing: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ…',
      pulling: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ…',
      restarting: 'ਅੱਪਡੇਟ ਲੋਡ ਕਰਨ ਲਈ ਬੈਕਐਂਡ ਰੀਸਟਾਰਟ ਹੋ ਰਿਹਾ ਹੈ…',
      notAvailable: 'ਇਸ ਬੈਕਐਂਡ ਲਈ ਅੱਪਡੇਟ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
      failed: 'ਬੈਕਐਂਡ ਅੱਪਡੇਟ ਅਸਫਲ ਰਿਹਾ।',
      noReturn: 'ਬੈਕਐਂਡ ਆਨਲਾਇਨ ਨਹੀਂ ਆਇਆ। ਅੱਪਡੇਟ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ — ਬੈਕਐਂਡ ਹੋਸਟ ਜਾਂਚੋ।'
    },
    appErrors: {
      updateLocked:
        'ਅੱਪਡੇਟ ਰੱਦ ਕੀਤਾ: ਹੋਰ OpenAmer ਵਿੰਡੋ ਜਾਂ openamer ਚੱਲਾ ਰਹੇ ਟਰਮੀਨਲ ਨੇ ਇਹ ਇੰਸਟਾਲ ਖੁੱਲ੍ਹਾ ਰੱਖਿਆ ਹੈ। ਇਸ ਨੂੰ ਬੰਦ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      updateFailed: 'ਅੱਪਡੇਟ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ। ਚਿੰਤਾ ਨਾ ਕਰੋ — ਕੁਝ ਵੀ ਨਹੀਂ ਗਿਆ। ਹੁਣ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰ ਸਕਦੇ ਹੋ।'
    },
    moreChanges: count => `+ ${count} ਹੋਰ ਤਬਦੀਲੀ${count === 1 ? '' : 's'} ਸ਼ਾਮਲ।`
  },
  install: {
    stageStates: {
      pending: 'ਬਾਕੀ',
      running: 'ਇੰਸਟਾਲ ਹੋ ਰਿਹਾ ਹੈ',
      succeeded: 'ਪੂਰਾ ਹੋਇਆ',
      skipped: 'ਛੱਡ ਦਿੱਤਾ ਗਿਆ',
      failed: 'ਅਸਫਲ'
    },
    oneTimeTitle: 'OpenAmer ਨੂੰ ਇੱਕ ਵਾਰ ਇੰਸਟਾਲ ਦੀ ਲੋੜ ਹੈ',
    installCommand: 'ਇੰਸਟਾਲ ਕਮਾਂਡ',
    copyCommand: 'ਕਮਾਂਡ ਕਾਪੀ ਕਰੋ',
    viewDocs: 'ਇੰਸਟਾਲ ਦੀਆਂ ਡਾਕਸ ਵੇਖੋ',
    installTo: 'ਇੱਥੇ ਇੰਸਟਾਲ ਹੋਵੇਗਾ',
    retryAfterRun: 'ਮੈਂ ਇਸ ਨੂੰ ਚਲਾ ਦਿੱਤਾ ਹੈ — ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    setupChoiceTitle: 'OpenAmer Desktop ਸੈੱਟ ਅੱਪ ਕਰੋ',
    setupChoiceDesc: "ਇਸ ਐਪ ਨੂੰ ਆਪਣੇ ਚੱਲਾ ਰਹੇ OpenAmer ਗੇਟਵੇ ਨਾਲ ਜੋੜੋ, ਜਾਂ ਇਸ ਕੰਪਿਊਟਰ 'ਤੇ OpenAmer ਲੋਕਲੀ ਇੰਸਟਾਲ ਕਰੋ।",
    connectExistingTitle: 'ਮੌਜੂਦਾ OpenAmer ਨਾਲ ਜੋੜੋ',
    connectExistingShort: 'ਮੌਜੂਦਾ ਜੋੜੋ',
    connectExistingDesc: 'ਸੈਸ਼ਨ ਟੋਕਨ ਜਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਨਾਲ ਰਿਮੋਟ ਬੈਕਐਂਡ ਵਰਤੋ। ਕੋਈ ਲੋਕਲ ਇੰਸਟਾਲ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਵੇਗਾ।',
    installLocalTitle: 'OpenAmer ਲੋਕਲੀ ਇੰਸਟਾਲ ਕਰੋ',
    installLocalDesc: "OpenAmer ਡਾਊਨਲੋਡ ਕਰੋ, ਇਸ ਦਾ Python ਵਾਤਾਵਰਾਨ ਬਣਾਓ ਅਤੇ ਬੈਕਐਂਡ ਇਸ ਕੰਪਿਊਟਰ 'ਤੇ ਚਲਾਓ।",
    localStartUnavailable:
      'ਸਥਾਨਕ ਇੰਸਟਾਲੇਸ਼ਨ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ। OpenAmer Desktop ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    remoteSetupTitle: 'ਮੌਜੂਦਾ OpenAmer ਨਾਲ ਜੁੜੋ',
    remoteSetupDesc:
      'ਆਪਣਾ ਗੇਟਵੇ URL ਦਰਜ ਕਰੋ। OpenAmer Desktop ਪਤਾ ਲਗਾਏਗਾ ਕਿ ਟੋਕਨ ਜਾਂ ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਦੀ ਲੋੜ ਹੈ ਜਾਂ ਨਹੀਂ।',
    remoteUrlTitle: 'ਗੇਟਵੇ URL',
    remoteUrlDesc: "ਰਿਮੋਟ ਹੋਣ 'ਤੇ https:// ਸਮੇਤ OpenAmer ਗੇਟਵੇ ਦਾ ਬੇਸ URL ਵਰਤੋ।",
    remoteUrlPlaceholder: '`https://gateway.example.com/openamer`',
    probing: 'ਗੇਟਵੇ ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਪਛਾਣ ਹੋ ਰਹੀ ਹੈ...',
    probeError: 'ਉਸ OpenAmer ਗੇਟਵੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ।',
    identityProvider: 'ਤੁਹਾਡਾ ਪਛਾਣ ਪ੍ਰਦਾਤਾ',
    authTitle: 'ਪ੍ਰਮਾਣੀਕਰਨ',
    authSignedIn: 'ਬ੍ਰਾਊਜ਼ਰ ਸਾਈਨ-ਇਨ ਪੂਰਾ ਹੋਇਆ।',
    connected: 'ਜੁੜ ਗਿਆ',
    signIn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
    enterUrlFirst: 'ਪਹਿਲਾਂ ਗੇਟਵੇ URL ਦਰਜ ਕਰੋ।',
    signInIncomplete: 'ਪ੍ਰਮਾਣੀਕਰਨ ਪੂਰਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸਾਈਨ-ਇਨ ਵਿੰਡੋ ਬੰਦ ਹੋ ਗਈ।',
    tokenTitle: 'ਸੈਸ਼ਨ ਟੋਕਨ',
    tokenDesc: 'ਰਿਮੋਟ ਗੇਟਵੇ ਦੀ .env ਫਾਈਲ ਤੋਂ ਸੈਸ਼ਨ ਟੋਕਨ ਪੇਸਟ ਕਰੋ।',
    pasteSessionToken: 'ਸੈਸ਼ਨ ਟੋਕਨ ਪੇਸਟ ਕਰੋ',
    incompleteSignInTest: 'ਇਸ OAuth-ਗੇਟਡ ਗੇਟਵੇ ਦੀ ਜਾਂਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਾਈਨ ਇਨ ਕਰੋ।',
    incompleteTokenTest: 'ਟੈਸਟਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਸੈਸ਼ਨ ਟੋਕਨ ਦਰਜ ਕਰੋ।',
    testConnection: 'ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ',
    applyRemote: 'ਲਾਗੂ ਕਰੋ ਅਤੇ ਮੁੜ ਕਨੈਕਟ ਕਰੋ',
    backToSetup: 'ਵਾਪਸ',
    failedTitle: 'ਇੰਸਟਾਲੇਸ਼ਨ ਅਸਫਲ ਰਹਿ',
    settingUpTitle: 'OpenAmer Agent ਸੈਟ ਅੱਪ ਹੋ ਰਿਹਾ ਹੈ',
    finishingTitle: 'ਪੂਰਾ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
    failedDesc:
      "ਇੰਸਟਾਲੇਸ਼ਨ ਦੇ ਕਿਸੇ ਕਦਮ ਅਸਫਲ ਰਹੇ। Windows 'ਤੇ ਇਹ ਹੋ ਸਕਦਾ ਹੈ ਜੇ OpenAmer CLI ਜਾਂ ਡੈਸਕਟਾਪ ਦਾ ਕੋਈ ਹੋਰ ਇੰਸਟੈਂਸ ਚੱਲ ਰਿਹਾ ਹੋਵੇ। ਚੱਲ ਰਹੇ OpenAmer ਇੰਸਟੈਂਸਾਂ ਨੂੰ ਬੰਦ ਕਰੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਪੂਰੀ ਰਿਕਾਰਡ ਲਈ ਹੇਠਾਂ ਵਿਵਰਤਾ ਜਾਂ ਡੈਸਕਟਾਪ ਲੌਗ ਦੇਖੋ।",
    activeDesc:
      'ਇਹ ਇੱਕ ਵਾਰ ਦਾ ਸੈਟਅੱਪ ਹੈ। OpenAmer ਇੰਸਟਾਲਰ ਨਿਰਭਰਤਾਂ ਡਾਊਨਲੋਡ ਕਰ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀ ਮਸ਼ੀਨ ਕੌਂਫਿਗਰ ਕਰ ਰਿਹਾ ਹੈ। ਅਗਲੀਆਂ ਲਾਂਚਾਂ ਇਹ ਕਦਮ ਛੱਡ ਦੇਣਗੀਆਂ।',
    fetchingManifest: 'ਇੰਸਟਾਲਰ ਮੈਨੀਫੈਸਟ ਲਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    error: 'ਗਲਤੀ',
    hideOutput: 'ਇੰਸਟਾਲਰ ਆਉਟਪੁੱਟ ਲੁਕਾਓ',
    showOutput: 'ਇੰਸਟਾਲਰ ਆਉਟਪੁੱਟ ਦਿਖਾਓ',
    noOutput: 'ਹਾਲੇ ਕੋਈ ਆਉਟਪੁੱਟ ਨਹੀਂ।',
    cancelling: 'ਰੱਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    cancelInstall: 'ਇੰਸਟਾਲੇਸ਼ਨ ਰੱਦ ਕਰੋ',
    transcriptSaved: 'ਪੂਰਾ ਰਿਕਾਰਡ ਸੰਭਾਲਿਆ ਗਿਆ',
    copiedOutput: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
    copyOutput: 'ਆਉਟਪੁੱਟ ਕਾਪੀ ਕਰੋ',
    reloadRetry: 'ਮੁੜ ਲੋਡ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    unsupportedDesc: platform =>
      `ਪਹਿਲੀ ਵਾਰ ਲਾਂਚ ਕਰਨ ਵੇਲੇ ਆਟੋਮੇਟਿਡ ਇੰਸਟਾਲੇਸ਼ਨ ${platform} 'ਤੇ ਅਜੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ, ਫਿਰ ਇਸ ਐਪ ਨੂੰ ਦੁਬਾਰਾ ਲਾਂਚ ਕਰੋ। ਅਗਲੀਆਂ ਵਾਰਾਂ ਵਿੱਚ ਇਹ ਕਦਮ ਨਹੀਂ ਕੀਤਾ ਜਾਵੇਗਾ।`,
    authNeedsOauth: provider => `ਇਸ ਗੇਟਵੇ ਦੀ ਜਾਂਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ।`,
    signInWith: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`,
    testSucceeded: (baseUrl, version) => `${baseUrl}${version ? ` (${version})` : ''} ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ।`,
    progress: (completed, total) => `${completed}/${total} ਕਦਮ ਪੂਰੇ`,
    currentStage: stage => ` -- ਹੁਣ: ${stage}`,
    lines: count => `${count} ਲਾਈਨ${count === 1 ? '' : 's'}`
  },
  onboarding: {
    headerTitle: 'ਆਓ ਤੁਹਾਨੂੰ OpenAmer Agent ਨਾਲ ਸੈੱਟ ਅਪ ਕਰਨ ਦਿੰਦਾ ਹਾਂ',
    headerDesc: 'ਚੈਟ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਮਾਡਲ ਪ੍ਰਦਾਤਾ ਕਨੈਕਟ ਕਰੋ। ਜ਼ਿਆਦਾਤਰ ਵਿਕਲਪ ਇੱਕ ਕਲਿੱਕ ਨਾਲ ਸਥਾਪਿਤ ਹੁੰਦੇ ਹਨ।',
    preparingInstall: "OpenAmer ਇੰਸਟਾਲ ਪੂਰਾ ਕਰ ਰਿਹਾ ਹੈ। ਪਹਿਲੀ ਵਾਰ ਇਹ ਆਮ ਤੌਰ 'ਤੇ ਇੱਕ ਮਿੰਟ ਤੋਂ ਘੱਟ ਲੱਗਦਾ ਹੈ।",
    starting: 'OpenAmer ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ…',
    lookingUpProviders: 'ਪ੍ਰਦਾਤਾ ਲੱਭ ਰਹੇ ਹਾਂ...',
    collapse: 'ਸੁਰੁਚਾਵਾਂ ਕਰੋ',
    otherProviders: 'ਹੋਰ ਪ੍ਰਦਾਤਾ',
    haveApiKey: 'ਮੇਰੇ ਕੋਲ API ਕੀ ਹੈ',
    chooseLater: 'ਮੈਂ ਬਾਅਦ ਵਿੱਚ ਪ੍ਰਦਾਤਾ ਚੁਣਾਂਗਾ',
    recommended: 'ਸਿਫ਼ਰਸ਼ਯੋਗ',
    connected: 'ਕਨੈਕਟ ਹੋ ਗਿਆ',
    featuredPitch: 'ਇੱਕ ਸਬਸਕ੍ਰਿਪਸ਼ਨ, 300+ ਅਗੇਤਰ ਮਾਡਲ — OpenAmer ਚਲਾਉਣ ਦਾ ਸਿਫ਼ਰਸ਼ਯੋਗ ਤਰੀਕਾ',
    fireworksPitch: 'ਸਿੱਧਾ ਮਾਡਲ API — Fireworks ਦੁਆਰਾ ਹੋਸਟ ਕੀਤੇ ਅਗੇਤਰ ਮਾਡਲ',
    openRouterPitch: 'ਇੱਕ ਕੀ, ਸੱਜੇ ਮਾਡਲ — ਇੱਕ ਮਜ਼ਬੂਤ ਡਿਫਾਲਟ',
    apiKeyOptions: {
      fireworks: {
        short: 'ਸਿੱਧਾ ਮਾਡਲ API',
        description: 'Fireworks AI ਦੁਆਰਾ ਹੋਸਟ ਕੀਤੇ ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧਾ ਪਹੁੰਚ।'
      },
      openrouter: {
        short: 'ਇੱਕ ਕੀ, ਕਈ ਮਾਡਲ',
        description: 'ਇੱਕ ਕੀ ਹੇਠ ਸੱਜੇ ਮਾਡਲ ਹੋਸਟ ਕਰਦਾ ਹੈ। ਨਵੀਆਂ ਇੰਸਟਾਲਾਂ ਲਈ ਵਧੀਆ ਡਿਫਾਲਟ।'
      },
      openai: {
        short: 'GPT-ਦਰਜਾ ਮਾਡਲ',
        description: 'OpenAI ਮਾਡਲਾਂ ਤੱਕ ਸਿੱਧਾ ਪਹੁੰਚ।'
      },
      gemini: {
        short: 'Gemini ਮਾਡਲ',
        description: 'Google Gemini ਮਾਡਲਾਂ ਨੂੰ ਸਿੱਧਾ ਪਹੁੰਚ।'
      },
      xai: {
        short: 'Grok ਮਾਡਲ',
        description: 'xAI Grok ਮਾਡਲਾਂ ਨੂੰ ਸਿੱਧਾ ਪਹੁੰਚ।'
      },
      local: {
        short: 'ਸਵੈ-ਹੋਸਟਡ',
        description: 'OpenAmer ਨੂੰ ਸਥਾਨਕ ਜਾਂ ਸਵੈ-ਹੋਸਟਡ OpenAI-ਅਨੁਕੂਲ ਐਂਡਪੌਇੰਟ ਵੱਲ ਦਿਓ (vLLM, llama.cpp, Ollama, ਆਦਿ)।'
      }
    },
    backToSignIn: 'ਸਾਈਨ ਇਨ ਵੱਲ ਵਾਪਸ',
    getKey: 'ਕੀ ਪ੍ਰਾਪਤ ਕਰੋ',
    replaceCurrent: 'ਮੌਜੂਦਾ ਮੁੱਲ ਬਦਲੋ',
    pasteApiKey: 'API ਕੀ ਪੇਸਟ ਕਰੋ',
    localApiKeyPlaceholder: 'API ਕੀ (ਵਿਕਲਪਿਕ — ਸਿਰਫ਼ ਜੇ ਤੁਹਾਡੇ ਐਂਡਪੌਇੰਟ ਨੂੰ ਇੱਕ ਲੋੜੀਂਦਾ ਹੈ)',
    couldNotSave: 'ਪ੍ਰਮਾਣ-ਪੱਤਰ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ।',
    connecting: 'ਜੁੜਿਆ ਜਾ ਰਿਹਾ ਹੈ',
    update: 'ਅੱਪਡੇਟ ਕਰੋ',
    flowSubtitles: {
      pkce: 'ਸਾਈਨ ਇਨ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਬ੍ਰਾਊਜਰ ਖੋਲ੍ਹਦਾ ਹੈ, ਫਿਰ ਅੱਗੇ ਇੱਥੇ ਜਾਂਦਾ ਹੈ',
      device_code: 'ਤੁਹਾਡੇ ਬ੍ਰਾਊਜਰ ਵਿੱਚ ਪੁਸ਼ਟੀ ਪੰਨਾ ਖੋਲ੍ਹਦਾ ਹੈ — OpenAmer ਆਪਣੇ ਆਪ ਜੁੜਿਆ ਜਾਂਦਾ ਹੈ',
      external: 'ਆਪਣੇ ਟਰਮੀਨਲ ਵਿੱਚ ਇੱਕ ਵਾਰ ਸਾਈਨ ਇਨ ਕਰੋ, ਫਿਰ ਚੈਟ ਕਰਨ ਲਈ ਵਾਪਸ ਆਓ'
    },
    signInFailed: 'ਸਾਈਨ ਇਨ ਅਸਫਲ ਰਿਹਾ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    pickDifferentProvider: 'ਵੱਖ-ਵੱਖ ਪ੍ਰਦਾਤਾ ਚੁਣੋ',
    authorizeThere: 'ਉੱਥੇ OpenAmer ਨੂੰ ਅਨੁਮਤੀ ਦਿਓ।',
    copyAuthCode: 'ਪ੍ਰਮਾਣੀਕਰਨ ਕੋਡ ਕਾਪੀ ਕਰੋ ਅਤੇ ਹੇਠਾਂ ਪੇਸਟ ਕਰੋ।',
    pasteAuthCode: 'ਪ੍ਰਮਾਣੀਕਰਨ ਕੋਡ ਪੇਸਟ ਕਰੋ',
    reopenAuthPage: 'ਪ੍ਰਮਾਣੀਕਰਨ ਪੰਨਾ ਮੁੜ ਖੋਲ੍ਹੋ',
    reopenSignInPage: 'ਸਾਈਨ-ਇਨ ਪੰਨਾ ਮੁੜ ਖੋਲ੍ਹੋ',
    waitingAuthorize: 'ਤੁਹਾਡੇ ਪ੍ਰਮਾਣੀਕਰਨ ਦੀ ਉਡੀਕ ਹੈ...',
    signedIn: 'ਮੈਂ ਸਾਈਨ ਇਨ ਕਰ ਲਿਆ ਹੈ',
    reopenVerification: 'ਪੁਸ਼ਟੀ ਪੰਨਾ ਮੁੜ ਖੋਲ੍ਹੋ',
    copy: 'ਕਾਪੀ ਕਰੋ',
    defaultModel: 'ਡਿਫਾਲਟ ਮਾਡਲ',
    freeTier: 'ਮੁਫ਼ਤ ਟੀਅਰ',
    pro: 'ਪ੍ਰੋ',
    free: 'ਮੁਫ਼ਤ',
    change: 'ਬਦਲੋ',
    startChatting: 'ਸ਼ੁਰੂ ਕਰੋ',
    startingSignIn: provider => `${provider} ਲਈ ਸਾਈਨ-ਇਨ ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ...`,
    verifyingCode: provider => `${provider} ਨਾਲ ਤੁਹਾਡੇ ਕੋਡ ਦੀ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...`,
    connectedProvider: provider => `${provider} ਜੁੜ ਗਿਆ`,
    connectedPicking: provider => `${provider} ਜੁੜ ਗਿਆ। ਮੂਲ ਮਾਡਲ ਚੁਣਿਆ ਜਾ ਰਿਹਾ ਹੈ...`,
    signInWith: provider => `${provider} ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ`,
    openedBrowser: provider => `ਅਸੀਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ${provider} ਖੋਲ੍ਹਿਆ ਹੈ।`,
    autoBrowser: provider =>
      `ਅਸੀਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ${provider} ਖੋਲ੍ਹਿਆ ਹੈ। ਉੱਥੇ OpenAmer ਨੂੰ ਮਨਜ਼ੂਰੀ ਦਿਓ ਅਤੇ ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਓਗੇ — ਕੁਝ ਵੀ ਕਾਪੀ ਜਾਂ ਪੇਸਟ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।`,
    externalPending: provider =>
      `${provider} ਆਪਣੇ ਕਮਾਂਡ-ਲਾਈਨ ਇੰਟਰਫੇਸ ਰਾਹੀਂ ਸਾਈਨ ਇਨ ਕਰਦਾ ਹੈ। ਟਰਮੀਨਲ ਵਿੱਚ ਇਹ ਕਮਾਂਡ ਚਲਾਓ, ਫਿਰ ਵਾਪਸ ਆ ਕੇ "ਮੈਂ ਸਾਈਨ ਇਨ ਕਰ ਲਿਆ ਹੈ" ਚੁਣੋ:`,
    deviceCodeOpened: provider => `ਅਸੀਂ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ${provider} ਖੋਲ੍ਹਿਆ ਹੈ। ਉੱਥੇ ਇਹ ਕੋਡ ਦਰਜ ਕਰੋ:`,
    price: (input, output) => `${input} ਇਨ / ${output} ਆਉਟ ਪ੍ਰਤੀ ਮਿਲੀਅਨ ਟੋਕਨ`,
    docs: provider => `${provider} ਦਸਤਾਵੇਜ਼`
  },
  modelPicker: {
    title: 'ਮਾਡਲ ਬਦਲੋ',
    current: 'ਮੌਜੂਦਾ:',
    unknown: '(ਅਣਜਾਣ)',
    search: 'ਪ੍ਰਦਾਤਾਵਾਂ ਅਤੇ ਮਾਡਲ ਫਿਲਟਰ ਕਰੋ...',
    noModels: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ ਮਿਲਿਆ।',
    addProvider: 'ਪ੍ਰਦਾਤਾ ਜੋੜੋ',
    loadFailed: 'ਮਾਡਲ ਲੋਡ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕੇ',
    noAuthenticatedProviders: 'ਕੋਈ ਪ੍ਰਮਾਣਿਤ ਪ੍ਰੋਵਾਇਡਰ ਨਹੀਂ।',
    pro: 'ਪ੍ਰੋ',
    proNeedsSubscription: 'ਪ੍ਰੋ ਮਾਡਲਾਂ ਲਈ ਭੁਗਤਾਨ ਵਾਲਾ OpenAmer ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਲੋੜੀਂਦਾ ਹੈ।',
    free: 'ਮੁਫ਼ਤ',
    freeTier: 'ਮੁਫ਼ਤ ਪੱਧਰ',
    priceTitle: 'ਪ੍ਰਤੀ ਦਸ ਲੱਖ ਟੋਕਨਾਂ ਲਈ ਇਨਪੁੱਟ / ਆਉਟਪੁੱਟ ਕੀਮਤ',
    wasPrice: 'ਸੀ'
  },
  modelVisibility: {
    title: 'ਮਾਡਲ',
    search: 'ਮਾਡਲ ਖੋਜੋ',
    noAuthenticatedProviders: 'ਕੋਈ ਪ੍ਰਮਾਣਿਤ ਪ੍ਰੋਵਾਇਡਰ ਨਹੀਂ।',
    addProvider: 'ਪ੍ਰੋਵਾਇਡਰ ਜੋੜੋ…'
  },
  shell: {
    windowControls: 'ਵਿੰਡੋ ਕੰਟਰੋਲ',
    paneControls: 'ਪੈਨ ਕੰਟਰੋਲ',
    appControls: 'ਐਪ ਕੰਟਰੋਲ',
    modelMenu: {
      search: 'ਮਾਡਲ ਖੋਜੋ',
      noModels: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ ਮਿਲੇ',
      editModels: 'ਮਾਡਲ ਸੋਧੋ…',
      refreshModels: 'ਮਾਡਲ ਰਿਫਰੈਸ਼ ਕਰੋ',
      fast: 'ਤੇਜ਼'
    },
    modelOptions: {
      noOptions: 'ਇਸ ਮਾਡਲ ਲਈ ਕੋਈ ਵਿਕਲਪ ਨਹੀਂ',
      options: 'ਵਿਕਲਪ',
      thinking: 'ਸੋਚ ਰਿਹਾ',
      fast: 'ਤੇਜ਼',
      effort: 'ਮਿਹਨਤ',
      minimal: 'ਘੱਟੋ-ਘੱਟ',
      low: 'ਘੱਟ',
      medium: 'ਮੱਧਮਮ',
      high: 'ਉੱਚਾ',
      xhigh: 'ਬਹੁਤ ਉੱਚਾ',
      max: 'ਅਧਿਕਤਮ',
      ultra: 'ਅਲਟਰਾ',
      updateFailed: 'ਮਾਡਲ ਵਿਕਲਪ ਅੱਪਡੇਟ ਅਸਫਲ ਹੋਇਆ',
      fastFailed: 'ਤੇਜ਼ ਮੋਡ ਅੱਪਡੇਟ ਅਸਫਲ ਹੋਇਆ'
    },
    gatewayMenu: {
      gateway: 'ਗੇਟਵੇ',
      connected: 'ਜੁੜਿਆ ਹੋਇਆ',
      connecting: 'ਜੁੜਿਆ ਜਾ ਰਿਹਾ',
      offline: 'ਆਫਲਾਈਨ',
      inferenceReady: 'ਅਨੁਮਾਨ ਤਿਆਰ',
      inferenceNotReady: 'ਅਨੁਮਾਨ ਤਿਆਰ ਨਹੀਂ',
      checkingInference: 'ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ',
      disconnected: 'ਡਿਸਕਨੈਕਟ ਕੀਤਾ',
      openSystem: 'ਸਿਸਟਮ ਪੈਨਲ ਖੋਲ੍ਹੋ',
      recentActivity: 'ਹਾਲੀਆ ਸਰਗਰਮੀ',
      viewAllLogs: 'ਸਾਰੇ ਲੌਗ ਵੇਖੋ →',
      messagingPlatforms: 'ਸੁਨੇਹਾ ਪਲੇਟਫਾਰਮ',
      connection: label => `ਕਨੈਕਸ਼ਨ: ${label}`
    },
    approvalMode: {
      title: 'ਮਨਜ਼ੂਰੀ ਮੋਡ',
      manual: 'ਹੱਥੀਂ',
      manualDescription: 'ਮਨਜ਼ੂਰੀ ਲੋੜੀਂਦੀਆਂ ਕਿਰਿਆਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ',
      smart: 'ਸਮਰਥ',
      smartDescription: 'ਲੋੜ ਪੱਖੇ ਕਿਰਿਆਵਾਂ ਦਾ ਆਪਣੇ ਆਪ ਮੁਲਾਂਕਣ ਕਰੋ ਅਤੇ ਪੁੱਛੋ',
      off: 'ਬੰਦ',
      offDescription: 'ਮਨਜ਼ੂਰੀ ਪ੍ਰੰਪਟ ਬਿਨਾਂ ਚਲਾਓ',
      ariaLabel: mode => `ਮਨਜ਼ੂਰੀ ਮੋਡ: ${mode}`
    },
    statusbar: {
      unknown: 'ਅਣਜਾਣ',
      restart: 'ਮੁੜ ਚਾਲੂ ਕਰੋ',
      update: 'ਅੱਪਡੇਟ ਕਰੋ',
      updateInProgress: 'ਅੱਪਡੇਟ ਜਾਰੀ ਹੈ',
      closeCommandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ ਬੰਦ ਕਰੋ',
      openCommandCenter: 'ਕਮਾਂਡ ਸੈਂਟਰ ਖੋਲ੍ਹੋ',
      showTerminal: 'ਟਰਮੀਨਲ ਦਿਖਾਓ',
      hideTerminal: 'ਟਰਮੀਨਲ ਲੁਕਾਓ',
      gateway: 'ਗੇਟਵੇ',
      gatewayReady: 'ਤਿਆਰ',
      gatewayNeedsSetup: 'ਸੈਟਅੱਪ ਦੀ ਲੋੜ ਹੈ',
      gatewayChecking: 'ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ',
      gatewayConnecting: 'ਜੁੜ ਰਹੇ ਹਾਂ',
      gatewayOffline: 'ਆਫਲਾਈਨ',
      gatewayRestarting: 'ਮੁੜ ਚਾਲੂ ਕੀਤਾ ਜਾ ਰਹ੍ਹਾ ਹੈ…',
      gatewayTitle: 'OpenAmer ਇਨਫਰੈਂਸ ਗੇਟਵੇ ਸਥਿਤੀ',
      agents: 'ਏਜੰਟਸ',
      closeAgents: 'ਏਜੰਟਸ ਬੰਦ ਕਰੋ',
      openAgents: 'ਏਜੰਟਸ ਖੋਲ੍ਹੋ',
      cron: 'ਕ੍ਰੋਨ',
      openCron: 'ਕ੍ਰੋਨ ਜੌਬਾਂ ਖੋਲ੍ਹੋ',
      webhooks: 'ਵੈਬਹੁੱਕਸ',
      openWebhooks: 'ਵੈਬਹੁੱਕਸ ਖੋਲ੍ਹੋ',
      starmap: 'ਮੈਮੋਰੀ ਗ੍ਰਾਫ਼',
      openStarmap: 'ਮੈਮੋਰੀ ਗ੍ਰਾਫ਼ ਖੋਲ੍ਹੋ',
      turnRunning: 'ਚੱਲ ਰਿਹਾ ਹੈ',
      currentTurnElapsed: 'ਮੌਜੂਦਾ ਟਰਨ ਵਿਆਪ ਬੀਤਾ ਸਮਾਂ',
      contextUsage: 'ਸੰਦਰਭ ਵਰਤੋਂ',
      contextUsagePanel: {
        categories: {
          conversation: 'ਗੱਲਬਾਤ',
          memory: 'ਯਾਦਦਾਸ਼ਤ',
          rules: 'ਨਿਯਮ',
          skills: 'ਹੁਨਰ',
          subagent_definitions: 'ਸਬ-ਏਜੈਂਟ ਪਰਿਭਾਸ਼ਾਂ',
          system_prompt: 'ਸਿਸਟਮ ਪ੍ਰੋਮਪਟ',
          tool_definitions: 'ਟੂਲ ਪਰਿਭਾਸ਼ਾਂ',
          mcp: 'MCP'
        },
        empty: 'ਹਾਲੇ ਕੋਈ ਸੰਦਰਭ ਡਾਟਾ ਨਹੀਂ ਹੈ',
        loading: 'ਵਿਆਖ ਲੋਡ ਹੋ ਰਹੀ ਹੈ…',
        title: 'ਸੰਦਰਭ ਵਰਤੋਂ',
        percentFull: percent => `${percent}% ਭਰਿਆ`,
        tokenSummary: (used, max) => `${used} / ${max} ਟੋਕਨ`
      },
      openContextUsage: 'ਸੰਦਰਭ ਵਰਤੋਂ ਦੀ ਵਿਆਖ ਖੋਲ੍ਹੋ',
      session: 'ਸੈਸ਼ਨ',
      runtimeSessionElapsed: 'ਰੰਨਟਾਈਮ ਸੈਸ਼ਨ ਦਾ ਸਮਾਂ ਪੁੱਗਾ',
      yoloOn:
        'YOLO ਚਾਲੂ — ਖ਼ਤਰਨਾਕ ਕਮਾਂਡਾਂ ਦੀ ਆਪਣੇ ਆਪ ਮਨਜ਼ੂਰੀ ਹੋ ਰਹੀ ਹੈ। ਬੰਦ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ। Shift+click ਇਸ ਨੂੰ ਵਿਸ਼ਵ-ਵਿਆਪੀ ਬਦਲਦਾ ਹੈ।',
      yoloOff:
        'YOLO ਬੰਦ — ਖ਼ਤਰਨਾਕ ਕਮਾਂਡਾਂ ਦੀ ਆਪਣੇ ਆਪ ਮਨਜ਼ੂਰੀ ਦੇਣ ਲਈ ਕਲਿੱਕ ਕਰੋ। Shift+click ਇਸ ਨੂੰ ਵਿਸ਼ਵ-ਵਿਆਪੀ ਬਦਲਦਾ ਹੈ।',
      modelNone: 'ਕੋਈ ਨਹੀਂ',
      noModel: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ',
      switchModel: 'ਮਾਡਲ ਬਦਲੋ',
      openModelPicker: 'ਮਾਡਲ ਚੁਣਨ ਵਾਲਾ ਖੋਲ੍ਹੋ',
      modelPinned: 'ਤੁਸੀਂ ਦੁਆਰਾ ਪਿਨ ਕੀਤਾ; ਨਵੀਆਂ ਚੈਟਸ ਸੈਟਿੰਗਜ਼ ਦੀ ਡਿਫਾਲਟ ਦੀ ਥਾਂ ਇਹ ਵਰਤਦੀਆਂ ਹਨ',
      commitsBehind: (count, branch) => `${count} ਕਮਿਟ${count === 1 ? '' : 's'} ${branch} ਪਿੱਛੇ`,
      desktopVersion: version => `OpenAmer ਡੈਸਕਟਾਪ v${version}`,
      backendVersion: version => `ਬੈਕਐਂਡ v${version}`,
      clientLabel: version => `ਕਲਾਇੰਟ v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `ਰਿਮੋਟ: ${host}`,
      connectionCloud: host => `ਕਲਾਊਡ: ${host}`,
      connectionCloudTooltip: host => `OpenAmer ਕਲਾਊਡ ${host} 'ਤੇ ਜੁੜਿਆ ਹੋਇਆ ਹੈ · ਪ੍ਰਬੰਧਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      connectionSshTooltip: host => `SSH ਰਾਹੀਂ ${host} ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ · ਪ੍ਰਬੰਧਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      connectionRemoteTooltip: host => `ਰਿਮੋਟ ਬੈਕਐਂਡ ${host} ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ · ਪ੍ਰਬੰਧਨ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
      backendLabel: version => `ਬੈਕਐਂਡ v${version}`,
      commit: sha => `ਕਮਿਟ ${sha}`,
      branch: branch => `ਬ੍ਰਾਂਚ ${branch}`,
      subagents: count => `${count} ਉਪ-ਏਜੰਟ${count === 1 ? '' : 's'}`,
      failed: count => `${count} ਅਸਫਲ`,
      running: count => `${count} ਚੱਲ ਰਹੇ ਹਨ`,
      modelTitle: (provider, model) => `ਮਾਡਲ · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'ਸੱਜ਼ਾ ਸਾਈਡਬਾਰ',
    panelsAria: 'ਸੱਜ਼ਾ ਸਾਈਡਬਾਰ ਪੈਨਲ',
    files: 'ਫਾਈਲ ਸਿਸਟਮ',
    terminal: 'ਟਰਮੀਨਲ',
    noFolderSelected: 'ਕੋਈ ਫੋਲਡਰ ਨਹੀਂ ਚੁਣਿਆ ਗਿਆ',
    changeCwdTitle: 'ਕੰਮ ਕਰਨ ਵਾਲੀ ਡਾਇਰੈਕਟਰੀ ਬਦਲੋ',
    remotePickerTitle: 'ਰਿਮੋਟ ਫੋਲਡਰ ਚੁਣੋ',
    remotePickerDescription: "ਕਨੈਕਟ ਕੀਤੇ ਬੈਕਐਂਡ 'ਤੇ ਫੋਲਡਰ ਬ੍ਰਾਊਜ਼ ਕਰੋ।",
    remotePickerSelect: 'ਫੋਲਡਰ ਚੁਣੋ',
    openFolder: 'ਫੋਲਡਰ ਖੋਲ੍ਹੋ',
    refreshTree: 'ਟ੍ਰੀ ਰਿਫਰੈਸ਼ ਕਰੋ',
    collapseAll: 'ਸਾਰੇ ਫੋਲਡਰ ਸੰਕੁਚਿਤ ਕਰੋ',
    previewUnavailable: 'ਝਲਪ ਉਪਲਬਧ ਨਹੀਂ',
    noProjectTitle: 'ਕੋਈ ਪ੍ਰੋਜੈਕਟ ਨਹੀਂ',
    noProjectBody: 'ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ ਤਾਂ ਕਿ ਇਸ ਦੀਆਂ ਫਾਈਲਾਂ ਬ੍ਰਾਊਜ਼ ਕਰੋ ਅਤੇ ਤਬਦੀਲੀਆਂ ਜਾਂਚੋ।',
    noProjectOpen: 'ਕੋਈ ਪ੍ਰੋਜੈਕਟ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ',
    noDiffs: 'ਕੋਈ ਅੰਤਰ ਨਹੀਂ',
    unreadableTitle: 'ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ',
    emptyTitle: 'ਖਾਲੀ',
    emptyBody: 'ਇਹ ਫੋਲਡਰ ਖਾਲੀ ਹੈ।',
    treeErrorTitle: 'ਰੁੱਖ ਗਲਤੀ',
    treeErrorBody: 'ਇਹ ਫੋਲਡਰ ਨੂੰ ਰੈਂਡਰ ਕਰਦੇ ਸਮੇਂ ਫਾਈਲ ਰੁੱਖ ਵਿੱਚ ਗਲਤੀ ਆਈ।',
    tryAgain: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    loadingTree: 'ਫਾਈਲ ਰੁੱਖ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
    loadingFiles: 'ਫਾਈਲਾਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ',
    terminalHide: 'ਟਰਮੀਨਲ ਲੁਕਾਓ',
    terminalsAria: 'ਟਰਮੀਨਲ',
    terminalNew: 'ਨਵਾਂ ਟਰਮੀਨਲ',
    terminalCloseOthers: 'ਹੋਰ ਬੰਦ ਕਰੋ',
    terminalCloseAll: 'ਸਭ ਬੰਦ ਕਰੋ',
    addToChat: 'ਚੈਟ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ',
    folderTip: cwd => `${cwd} — ਫੋਲਡਰ ਬਦਲਣ ਲਈ ਕਲਿੱਕ ਕਰੋ`,
    couldNotPreview: path => `${path} ਦਾ ਪ੍ਰੀਵਿਊ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ`,
    unreadableBody: error => `ਇਸ ਫੋਲਡਰ (${error}) ਨੂੰ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ।`
  },
  preview: {
    tab: 'ਝਲਕ',
    closeOthers: 'ਹੋਰ ਬੰਦ ਕਰੋ',
    closeToRight: 'ਸੱਜੇ ਨੂੰ ਬੰਦ ਕਰੋ',
    closeAll: 'ਸਭ ਬੰਦ ਕਰੋ',
    closePane: 'ਝਲਕ ਪੈਨ ਬੰਦ ਕਰੋ',
    loading: 'ਝਲਕ ਲੋਡ ਹੋ ਰਹੀ ਹੈ',
    unavailable: 'ਝਲਕ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
    opening: 'ਖੋਲ੍ਹ ਰਿਹਾ ਹੈ...',
    hide: 'ਲੁਕਾਓ',
    openPreview: 'ਝਲਕ ਖੋਲ੍ਹੋ',
    openInBrowser: 'ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਖੋਲ੍ਹੋ',
    linkHint: '⌘/Ctrl-click ਨਾਲ ਝਲਕ ਪੈਨੇ ਲਈ',
    sourceLineTitle: 'ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ · ਵਿਸਤਾਰ ਲਈ shift-click ਕਰੋ · ਰਚਨਾ ਕੀਤੇ ਵੱਲ ਖਿੱਚੋ',
    source: 'ਸਰੋਤ',
    renderedPreview: 'ਝਲਕ',
    diff: 'ਫਰਕ',
    unknownSize: 'ਅਣਜਾਣ ਆਕਾਰ',
    binaryTitle: 'ਇਹ ਬਾਈਨਰੀ ਫ਼ਾਈਲ ਲੱਗਦੀ ਹੈ',
    largeTitle: 'ਇਹ ਫ਼ਾਈਲ ਵੱਡੀ ਹੈ',
    previewAnyway: 'ਕੀਤੇ ਵੀ ਝਲਕ ਦਿਖਾਓ',
    truncated: 'ਪਹਿਲੇ 512 KB ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਾਂ।',
    noInlineTitle: 'ਕੋਈ ਇਨਲਾਈਨ ਝਲਕ ਨਹੀਂ',
    edit: 'ਸੋਧੋ',
    editing: 'ਸੋਧ ਰਿਹਾ ਹੈ',
    unsavedChanges: 'ਅਣਸੁਰੱਖਿਅਤ ਤਬਦੀਲੀਆਂ',
    diskChangedTitle: "ਡਿਸਕ 'ਤੇ ਫ਼ਾਈਲ ਬਦਲ ਗਈ",
    diskChangedBody:
      'ਤੁਸੀਂ ਇਸਨੂੰ ਖੋਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਇਹ ਫ਼ਾਈਲ ਬਦਲ ਗਈ ਹੈ। ਇਸਨੂੰ ਆਪਣੇ ਵਰਜਨ ਨਾਲ ਓਵਰਰਾਈਟ ਕਰੋ, ਜਾਂ ਆਪਣੀਆਂ ਸੋਧਾਂ ਛੱਡ ਕੇ ਮੁੜ ਲੋਡ ਕਰੋ?',
    overwrite: 'ਓਵਰਰਾਈਟ ਕਰੋ',
    discardReload: 'ਛੱਡੋ ਅਤੇ ਮੁੜ ਲੋਡ ਕਰੋ',
    console: {
      deselect: 'ਐਂਟਰੀ ਅਣ-ਚੁਣੀ ਕਰੋ',
      select: 'ਐਂਟਰੀ ਚੁਣੋ',
      copyFailed: 'ਕੰਸੋਲ ਆਉਟਪੁੱਟ ਕਾਪੀ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ',
      copyEntry: 'ਇਹ ਐਂਟਰੀ ਕਾਪੀ ਕਰੋ',
      sendEntry: 'ਇਹ ਐਂਟਰੀ ਚੈਟ ਨੂੰ ਭੇਜੋ',
      resize: 'ਪ੍ਰਿਵਿਊ ਕੰਸੋਲ ਦਾ ਆਕਾਰ ਬਦਲੋ',
      title: 'ਪ੍ਰਿਵਿਊ ਕੰਸੋਲ',
      sendToChat: 'ਚੈਟ ਨੂੰ ਭੇਜੋ',
      copySelected: "ਚੁਣੀ ਹੋਈ ਕੀਤਾ ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਕਰੋ",
      copyAll: "ਸਭ ਕੁਝ ਕਲਿੱਪਬੋਰਡ 'ਤੇ ਕਾਪੀ ਕਰੋ",
      copy: 'ਕਾਪੀ ਕਰੋ',
      clear: 'ਸਾਫ਼ ਕਰੋ',
      empty: 'ਹਾਲੇ ਕੋਈ ਕੰਸੋਲ ਸੁਨੇਹਾ ਨਹੀਂ ਹੈ।',
      promptHeader: 'ਪ੍ਰਿਵਿਊ ਕੰਸੋਲ:',
      sentTitle: 'ਚੈਟ ਨੂੰ ਭੇਜਿਆ ਗਿਆ',
      messages: count => `${count} ਕੰਸੋਲ ਸੁਨੇਹੇ`,
      selected: count => `${count} ਚੁਣਿਆ ਗਿਆ`,
      sentMessage: count => `${count} ਲੌਗ ਐਂਟਰੀ${count === 1 ? 'y' : 'ies'} ਸੁਨੇਹਾ ਸੰਪਾਦਕ ਵਿੱਚ ਜੋੜੀ ਗਈ`
    },
    web: {
      appFailedToBoot: 'ਪ੍ਰਿਵਿਊ ਐਪ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ',
      serverNotFound: 'ਸਰਵਰ ਨਹੀਂ ਮਿਲਿਆ',
      failedToLoad: 'ਪ੍ਰਿਵਿਊ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ',
      tryAgain: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      restarting: 'OpenAmer ਰੀਸਟਾਰਟ ਹੋ ਰਿਹਾ ਹੈ...',
      askRestart: 'OpenAmer ਨੂੰ ਸਰਵਰ ਰੀਸਟਾਰਟ ਕਰਨ ਲਈ ਕਹੋ',
      lookingRestart: taskId => `OpenAmer ਰੀਸਟਾਰਟ ਕਰਨ ਲਈ ਪ੍ਰੀਵਿਊ ਸਰਵਰ ਲੱਭ ਰਿਹਾ ਹੈ (${taskId})`,
      restartingTitle: 'ਪ੍ਰੀਵਿਊ ਸਰਵਰ ਰੀਸਟਾਰਟ ਹੋ ਰਿਹਾ ਹੈ',
      restartingMessage: 'OpenAmer ਬੈਕਗ੍ਰਾਊਂਡ ਵਿੱਚ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ। ਪ੍ਰਗਤੀ ਲਈ ਪ੍ਰੀਵਿਊ ਕੰਸੋਲ ਦੇਖੋ।',
      startRestartFailed: message => `ਸਰਵਰ ਰੀਸਟਾਰਟ ਸ਼ੁਰੂ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ: ${message}`,
      restartFailed: 'ਸਰਵਰ ਰੀਸਟਾਰਟ ਫੇਲ ਹੋ ਗਿਆ',
      hideConsole: 'ਪ੍ਰੀਵਿਊ ਕੰਸੋਲ ਲੁਕਾਓ',
      showConsole: 'ਪ੍ਰੀਵਿਊ ਕੰਸੋਲ ਦਿਖਾਓ',
      hideDevTools: 'ਪ੍ਰੀਵਿਊ DevTools ਲੁਕਾਓ',
      openDevTools: 'ਪ੍ਰੀਵਿਊ DevTools ਖੋਲ੍ਹੋ',
      finishedRestarting: message => `OpenAmer ਨੇ ਪ੍ਰੀਵਿਊ ਸਰਵਰ ਨੂੰ ਰੀਸਟਾਰਟ ਕਰ ਦਿੱਤਾ ਹੈ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `ਸਰਵਰ ਮੁੜ ਚਾਲੂ ਨਹੀਂ ਹੋਇਆ: ${message}`,
      unknownError: 'ਅਣਜਾਣ ਗਲਤੀ',
      restartedTitle: 'ਪੂਰਵ-ਝਲਕ ਸਰਵਰ ਮੁੜ ਚਾਲੂ ਹੋਇਆ',
      reloadingNow: 'ਹੁਣ ਪੂਰਵ-ਝਲਕ ਮੁੜ ਲੋਡ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
      restartFailedTitle: 'ਪੂਰਵ-ਝਲਕ ਮੁੜ ਚਾਲੂ ਨਹੀਂ ਹੋਈ',
      restartFailedMessage: 'OpenAmer ਸਰਵਰ ਨੂੰ ਮੁੜ ਚਾਲੂ ਨਹੀਂ ਕਰ ਸਕਿਆ।',
      stillWorking:
        'OpenAmer ਅਜੇ ਵੀ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ, ਪਰ ਮੁੜ ਚਾਲੂ ਕਰਨ ਦਾ ਨਤੀਜਾ ਅਜੇ ਨਹੀਂ ਆਇਆ। ਸਰਵਰ ਕਮਾਂਡ ਅੱਗੇ ਚੱਲ ਰਹੀ ਹੋ ਸਕਦੀ ਹੈ।',
      workspaceReloading: 'ਕਾਰਜ-ਖੇਤਰ ਬਦਲਿਆ, ਪੂਰਵ-ਝਲਕ ਮੁੜ ਲੋਡ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ',
      fileChanged: url => `ਫ਼ਾਈਲ ਬਦਲੀ, ਪੂਰਵ-ਝਲਕ ਮੁੜ ਲੋਡ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ: ${url}`,
      filesChanged: (count, url) => `ਫ਼ਾਈਲਾਂ ਵਿੱਚ ${count} ਬਦਲਾਅ, ਪੂਰਵ-ਝਲਕ ਮੁੜ ਲੋਡ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ: ${url}`,
      watchFailed: message => `ਪੂਰਵ-ਝਲਕ ਫ਼ਾਈਲ ਦੀ ਨਿਗਰਾਨੀ ਨਹੀਂ ਹੋ ਸਕੀ: ${message}`,
      moduleMimeDescription:
        "ਮੋਡੀਊਲ ਸਕ੍ਰਿਪਟਾਂ ਗਲਤ MIME ਕਿਸਮ ਨਾਲ ਦਿੱਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ। ਇਸਦਾ ਆਮ ਤੌਰ 'ਤੇ ਮਤਲਬ ਹੈ ਕਿ ਪ੍ਰੋਜੈਕਟ ਦੇ ਵਿਕਾਸ ਸਰਵਰ ਦੀ ਥਾਂ ਇੱਕ ਸਥਿਰ ਫ਼ਾਈਲ ਸਰਵਰ ਵਾਈਟ/ਰੀਐਕਟ ਐਪ ਚਲਾ ਰਿਹਾ ਹੈ।",
      loadFailedConsole: (code, message) => `ਲੋਡ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'ਝਲਕ ਵਾਲੇ ਸਫ਼ੇ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਹੋ ਸਕੀ।',
      openTarget: url => `${url} ਖੋਲ੍ਹੋ`,
      fallbackTitle: 'ਝਲਕ'
    },
    closeTab: label => `${label} ਬੰਦ ਕਰੋ`,
    binaryBody: label => `${label} ਦਾ ਪ੍ਰੀਵਿਊ ਕਰਨ 'ਤੇ ਨਾ ਪੜ੍ਹਿਆ ਜਾਣ ਵਾਲਾ ਟੈਕਸਟ ਦਿਖਾਈ ਦੇ ਸਕਦਾ ਹੈ।`,
    largeBody: (label, size) => `${label} ਦਾ ਆਕਾਰ ${size} ਹੈ। OpenAmer ਸਿਰਫ਼ ਪਹਿਲੇ 512 ਕਿਲੋਬਾਈਟ ਦਿਖਾਏਗਾ।`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} ਨੂੰ ਹਾਲੇ ਵੀ ਸੰਦਰਭ ਵਜੋਂ ਨੱਥੀ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।`,
    saveFailed: message => `ਸੇਵ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ: ${message}`
  },
  assistant: {
    thread: {
      branchNewChat: 'ਨਵੀਂ ਚੈਟ ਵਿੱਚ ਬ੍ਰਾਂਚ',
      dismissError: 'ਗਲਤੀ ਖਾਰਜ ਕਰੋ',
      readAloudFailed: 'ਪੜ੍ਹ ਕੇ ਉਚਿਤ ਹੋਣਾ ਅਸਫਲ ਰਿਹਾ',
      preparingAudio: 'ਆਡੀਓ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      stopReading: 'ਪੜ੍ਹਨਾ ਬੰਦ ਕਰੋ',
      readAloud: 'ਪੜ੍ਹ ਕੇ ਉਚਿਤ ਕਰੋ',
      editMessage: 'ਸੁਨੇਹਾ ਸੋਧੋ',
      expandMessage: 'ਸੁਨੇਹਾ ਵਿਸਤਾਰ ਕਰੋ',
      scrollToBottom: 'ਹੇਠਾਂ ਤੱਕ ਸਕ੍ਰੋਲ ਕਰੋ',
      stop: 'ਰੋਕੋ',
      restorePrevious: 'ਪਿਛਲਾ ਚੈੱਕਪੌਇੰਟ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ',
      restoreCheckpoint: 'ਚੈੱਕਪੌਇੰਟ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ',
      restoreFromHere: 'ਚੈੱਕਪੌਇੰਟ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ — ਇਸ ਪ੍ਰੋਂਪਟ ਤੋਂ ਮੁੜ ਚਲਾਓ',
      restoreTitle: 'ਇਸ ਚੈੱਕਪੌਇੰਟ ਤੱਕ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ?',
      restoreBody: 'ਇਸ ਪ੍ਰੋਂਪਟ ਤੋਂ ਬਾਅਦ ਦੀ ਸਾਰੀ ਗੱਲਬਾਤ ਹਟਾ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਪ੍ਰੋਂਪਟ ਇੱਥੋਂ ਤੋਂ ਮੁੜ ਚੱਲਾਇਆ ਜਾਂਦਾ ਹੈ।',
      restoreConfirm: 'ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ ਅਤੇ ਮੁੜ ਚਲਾਓ',
      restoreNext: 'ਅਗਲਾ ਚੈੱਕਪੌਇੰਟ ਮੁੜ ਸਥਾਪਿਤ ਕਰੋ',
      goForward: 'ਅੱਗੇ ਵਧੋ',
      sendEdited: 'ਸੋਧਿਆ ਸੁਨੇਹਾ ਭੇਜੋ',
      attachingFile: 'ਜੁੜਿਆ ਜਾ ਰਿਹਾ ਹੈ…',
      loadingSession: 'ਸੈਸ਼ਨ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
      showEarlier: 'ਪੁਰਾਣੇ ਸੁਨੇਹੇ ਦਿਖਾਓ',
      loadingResponse: 'OpenAmer ਜਵਾਬ ਲੋਡ ਕਰ ਰਿਹਾ ਹੈ',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'ਸੋਚ ਰਿਹਾ ਹੈ',
      today: time => `ਅੱਜ, ${time}`,
      yesterday: time => `ਕੱਲ੍ਹ, ${time}`,
      copy: 'ਕਾਪੀ ਕਰੋ',
      refresh: 'ਤਾਜ਼ਾ ਕਰੋ',
      moreActions: 'ਹੋਰ ਕਾਰਵਾਈਆਂ'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer ਗੇਟਵੇ ਨਾਲ ਕੁਨੈਕਸ਼ਨ ਨਹੀਂ ਹੈ',
      sendFailed: 'ਮਨਜ਼ੂਰੀ ਦਾ ਜਵਾਬ ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ',
      run: 'ਚਲਾਓ',
      command: 'ਕਮਾਂਡ',
      moreOptions: 'ਹੋਰ ਮਨਜ਼ੂਰੀ ਵਿਕਲਪ',
      allowSession: 'ਇਸ ਸੈਸ਼ਨ ਨੂੰ ਆਗਿਆ ਦਿਓ',
      alwaysAllowMenu: 'ਹਮੇਸ਼ਾ ਆਗਿਆ ਦਿਓ…',
      jumpToApproval: 'ਮਨਜ਼ੂਰੀ ਲੋੜੀਦੀ ਹੈ',
      reject: 'ਠਕਰਾਓ',
      alwaysTitle: 'ਕੀ ਇਹ ਕਮਾਂਡ ਹਮੇਸ਼ਾ ਆਗਿਆ ਦਿੱਤੀ ਜਾਵੇ?',
      alwaysAllow: 'ਹਮੇਸ਼ਾ ਆਗਿਆ ਦਿਓ',
      alwaysDescription: pattern =>
        `ਇਹ “${pattern}” ਪੈਟਰਨ ਨੂੰ ਤੁਹਾਡੀ ਸਥਾਈ ਇਜਾਜ਼ਤ ਸੂਚੀ (~/.openamer/config.yaml) ਵਿੱਚ ਜੋੜਦਾ ਹੈ। OpenAmer ਅਜਿਹੀਆਂ ਕਮਾਂਡਾਂ ਲਈ ਦੁਬਾਰਾ ਨਹੀਂ ਪੁੱਛੇਗਾ — ਨਾ ਇਸ ਸੈਸ਼ਨ ਵਿੱਚ, ਨਾ ਹੀ ਕਿਸੇ ਅਗਲੇ ਸੈਸ਼ਨ ਵਿੱਚ।`
    },
    clarify: {
      notReady: 'ਸਪਸ਼ਟੀਕਰਨ ਬੇਨਤੀ ਅਜੇ ਤਿਆਰ ਨਹੀਂ ਹੈ',
      gatewayDisconnected: 'OpenAmer ਗੇਟਵੇ ਨਾਲ ਕੁਨੈਕਸ਼ਨ ਨਹੀਂ ਹੈ',
      sendFailed: 'ਸਪਸ਼ਟੀਕਰਨ ਦਾ ਜਵਾਬ ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ',
      loadingQuestion: 'ਸਵਾਲ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
      other: 'ਹੋਰ (ਆਪਣਾ ਜਵਾਬ ਲਿਖੋ)',
      placeholder: 'ਆਪਣਾ ਜਵਾਬ ਲਿਖੋ…',
      skip: 'ਛੱਡ ਦਿਓ',
      skipped: 'ਛੱਡ ਦਿੱਤਾ ਗਿਆ',
      continueLabel: 'ਜਾਰੀ ਰੱਖੋ',
      lateAnswerTip: 'ਇਸ ਜਵਾਬ ਨੂੰ ਫੋਲੋ-ਅੱਪ ਸੁਨੇਹੇ ਵਜੋਂ ਡਰਾਫਟ ਕਰੋ',
      lateAnswerHint: 'ਇਹ ਪ੍ਰੋਮਪਟ ਹੁਣ ਬਾਕੀ ਨਹੀਂ ਹੈ। ਇਸ ਨੂੰ ਫੋਲੋ-ਅੱਪ ਸੁਨੇਹੇ ਵਜੋਂ ਡਰਾਫਟ ਕਰਨ ਲਈ ਇੱਕ ਚੋਣ ਚੁਣੋ।',
      lateAnswer: (question, choice) => `ਜਵਾਬ: "${question}" — ਮੇਰਾ ਜਵਾਬ: ${choice}`
    },
    tool: {
      code: 'ਕੋਡ',
      copyCode: 'ਕੋਡ ਕਾਪੀ ਕਰੋ',
      renderingImage: 'ਚਿੱਤਰ ਬਣਾਉਣਾ',
      copyOutput: 'ਆਉਟਪੁੱਟ ਕਾਪੀ ਕਰੋ',
      copyCommand: 'ਕਮਾਂਡ ਕਾਪੀ ਕਰੋ',
      copyContent: 'ਸਮੱਗਰੀ ਕਾਪੀ ਕਰੋ',
      copyUrl: 'URL ਕਾਪੀ ਕਰੋ',
      copyResults: 'ਨਤੀਜੇ ਕਾਪੀ ਕਰੋ',
      copyQuery: 'ਪ੍ਰਸ਼ਨ ਕਾਪੀ ਕਰੋ',
      copyFile: 'ਫਾਈਲ ਕਾਪੀ ਕਰੋ',
      copyPath: 'ਪਾਥ ਕਾਪੀ ਕਰੋ',
      outputAlt: 'ਟੂਲ ਆਉਟਪੁੱਟ',
      rawResponse: 'ਕੱਚਾ ਜਵਾਬ',
      copyActivity: 'ਸਰਗਰਮੀ ਕਾਪੀ ਕਰੋ',
      recoveredOne: '1 ਅਸਫਲ ਕਦਮ ਤੋਂ ਬਾਅਦ ਮੁੜ ਪ੍ਰਾਪਤ ਕੀਤਾ ਗਿਆ',
      failedOne: '1 ਕਦਮ ਅਸਫਲ ਰਿਹਾ',
      statusRunning: 'ਚੱਲ ਰਿਹਾ ਹੈ',
      statusError: 'ਗਲਤੀ',
      statusRecovered: 'ਮੁੜ ਪ੍ਰਾਪਤ ਕੀਤਾ',
      statusDone: 'ਪੂਰਾ',
      actions: {
        read: 'ਪੜ੍ਹਿਆ',
        reading: 'ਪੜ੍ਹ ਰਿਹਾ ਹੈ',
        opened: 'ਖੋਲ੍ਹਿਆ',
        opening: 'ਖੋਲ੍ਹ ਰਿਹਾ ਹੈ',
        failedToOpen: 'ਖੋਲ੍ਹਣ ਵਿੱਲ ਅਸਫਲ',
        searched: 'ਖੋਜਿਆ',
        searching: 'ਖੋਜ ਰਿਹਾ ਹੈ',
        ran: 'ਚਲਾਇਆ',
        running: 'ਚੱਲ ਰਿਹਾ ਹੈ',
        ranCode: 'ਕੋਡ ਚਲਾਇਆ',
        runningCode: 'ਸਕ੍ਰਿਪਟ ਲਿਖਣਾ'
      },
      prefixes: {
        browser: 'ਬ੍ਰਾਊਜ਼ਰ',
        web: 'ਵੈੱਬ'
      },
      titles: {
        browser_click: {
          done: 'ਪੇਜ ਐਲੀਮੈਂਟ ਕਲਿੱਕ ਕੀਤਾ',
          pending: 'ਪੇਜ ਐਲੀਮੈਂਟ ਕਲਿੱਕ ਕਰ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਕਲਿੱਕ ਕਰ ਰਿਹਾ ਹੈ'
        },
        browser_fill: {
          done: 'ਫਾਰਮ ਫੀਲਡ ਭਰੀ',
          pending: 'ਫਾਰਮ ਫੀਲਡ ਭਰ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਭਰਨਾ'
        },
        browser_navigate: {
          done: 'ਪੰਨਾ ਖੋਲ੍ਹਿਆ ਗਿਆ',
          pending: 'ਪੰਨਾ ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ'
        },
        browser_snapshot: {
          done: 'ਪੰਨੇ ਦਾ ਸਨੈਪਸ਼ਾਟ ਲਿਆ ਗਿਆ',
          pending: 'ਪੰਨੇ ਦਾ ਸਨੈਪਸ਼ਾਟ ਲਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਕੈਪਚਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        browser_take_screenshot: {
          done: 'ਸਕ੍ਰੀਨਸ਼ਾਟ ਲਿਆ ਗਿਆ',
          pending: 'ਸਕ੍ਰੀਨਸ਼ਾਟ ਲਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਕੈਪਚਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        browser_type: {
          done: "ਪੰਨੇ 'ਤੇ ਟਾਈਪ ਕੀਤਾ ਗਿਆ",
          pending: "ਪੰਨੇ 'ਤੇ ਟਾਈਪ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ",
          pendingAction: 'ਟਾਈਪ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        clarify: {
          done: 'ਸਵਾਲ ਪੁੱਛਿਆ ਗਿਆ',
          pending: 'ਸਵਾਲ ਪੁੱਛਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਪੁੱਛਿਆ ਜਾ ਰਿਹਾ ਹੈ'
        },
        cronjob: {
          done: 'ਕ੍ਰੋਨ ਜੌਬ',
          pending: 'ਕ੍ਰੋਨ ਜੌਬ ਨੂੰ ਸਮੇਂਟਬੱਧ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਸਮੇਂਟਬੱਧ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        edit_file: {
          done: 'ਫਾਈਲ ਸੋਧੀ ਗਈ',
          pending: 'ਫਾਈਲ ਐਡਿਟ ਕਰ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਐਡਿਟ ਕਰ ਰਹੇ ਹਾਂ'
        },
        execute_code: {
          done: 'ਕੋਡ ਚਲਾਇਆ',
          pending: 'ਸਕ੍ਰਿਪਟ ਲਿਖ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਸਕ੍ਰਿਪਟ ਲਿਖ ਰਹੇ ਹਾਂ'
        },
        image_generate: {
          done: 'ਚितਰ ਤਿਆਰ ਕੀਤਾ',
          pending: 'ਚितਰ ਤਿਆਰ ਕਰ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਤਿਆਰ ਕਰ ਰਹੇ ਹਾਂ'
        },
        list_files: {
          done: 'ਫਾਈਲਾਂ ਸੂਚੀਬੱਧ ਕੀਤੀਆਂ',
          pending: 'ਫਾਈਲਾਂ ਸੂਚੀਬੱਧ ਕਰ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਸੂਚੀ ਬਣਾ ਰਹੇ ਹਾਂ'
        },
        patch: {
          done: 'ਫਾਈਲ ਨੂੰ ਪੈਚ ਕੀਤਾ',
          pending: 'ਫਾਈਲ ਨੂੰ ਪੈਚ ਕਰ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਪੈਚ ਕਰ ਰਹੇ ਹਾਂ'
        },
        read_file: {
          done: 'ਫਾਈਲ ਪੜ੍ਹੀ',
          pending: 'ਫਾਈਲ ਪੜ੍ਹ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਪੜ੍ਹ ਰਹੇ ਹਾਂ'
        },
        search_files: {
          done: 'ਫਾਈਲਾਂ ਖੋਜੀਆਂ',
          pending: 'ਫਾਈਲਾਂ ਖੋਜ ਰਹੇ ਹਾਂ',
          pendingAction: 'ਖੋਜ ਰਹੇ ਹਾਂ'
        },
        write_file: {
          pendingAction: 'ਸੋਧ-ਸੋਧ',
          done: 'ਫ਼ਾਈਲ ਸੋਧੀ ਗਈ',
          pending: 'ਫ਼ਾਈਲ ਸੋਧੀ ਜਾ ਰਹੀ ਹੈ'
        },
        session_search_recall: {
          done: 'ਸੈਸ਼ਨ ਇਤਿਹਾਸ ਖੋਜਿਆ',
          pending: 'ਸੈਸ਼ਨ ਇਤਿਹਾਸ ਖੋਜਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਖੋਜ ਜਾਰੀ ਹੈ'
        },
        terminal: {
          done: 'ਕਮਾਂਡ ਚਲਾਈ',
          pending: 'ਕਮਾਂਡ ਚੱਲ ਰਹੀ ਹੈ',
          pendingAction: 'ਚੱਲ ਰਿਹਾ ਹੈ'
        },
        todo: {
          done: 'ਕਰਨ ਵਾਲੇ ਕੰਮ ਅੱਪਡੇਟ ਕੀਤੇ',
          pending: 'ਕਰਨ ਵਾਲੇ ਕੰਮ ਅੱਪਡੇਟ ਕੀਤੇ ਜਾ ਰਹੇ ਹਨ',
          pendingAction: 'ਅੱਪਡੇਟ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        vision_analyze: {
          done: 'ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ',
          pending: 'ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
        },
        web_extract: {
          done: 'ਵੈੱਬਪੰਨਾ ਪੜ੍ਹਿਆ',
          pending: 'ਵੈੱਬਪੰਨਾ ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ',
          pendingAction: 'ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ'
        },
        web_search: {
          done: "ਵੈੱਬ 'ਤੇ ਖੋਜ ਕੀਤੀ",
          pending: "ਵੈੱਬ 'ਤੇ ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ",
          pendingAction: 'ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ'
        }
      },
      recoveredMany: count => `${count} ਅਸਫਲ ਪੜਾਵਾਂ ਤੋਂ ਬਾਅਦ ਮੁੜ ਬਹਾਲ ਹੋਇਆ`,
      failedMany: count => `${count} ਪੜਾਅ ਅਸਫਲ ਹੋਏ`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} ਚੱਲ ਰਿਹਾ ਹੈ`,
        runningTool: action => `${action.toLowerCase()} ਚੱਲ ਰਿਹਾ ਹੈ`
      }
    }
  },
  desktop: {
    yoloToggleFailed: 'YOLO ਨੂੰ ਟੌਗਲ ਨਹੀਂ ਕਰ ਸਕੇ',
    unknownProfile: 'ਅਣਜਾਣ ਪ੍ਰੋਫਾਈਲ',
    setProfileFailed: 'ਪ੍ਰੋਫਾਈਲ ਸੈੱਟ ਕਰਨ ਵਿੱਲ ਅਸਫਲ',
    sttDisabled: 'ਸੈਟਿੰਗਾਂ ਵਿੱਲ ਬੋਲਿਆ-ਲਿਖਤ ਬੰਦ ਹੈ।',
    stopFailed: 'ਰੋਕਣਾ ਅਸਫਲ',
    regenerateFailed: 'ਮੁੜ ਬਣਾਉਣਾ ਅਸਫਲ',
    editFailed: 'ਸੋਧ ਅਸਫਲ',
    resumeFailed: 'ਮੁੜ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਲ ਅਸਫਲ',
    resumeStrandedTitle: 'ਇਹ ਸੈਸ਼ਨ ਲੋਡ ਨਹੀਂ ਕਰ ਸਕੇ',
    resumeStrandedBody:
      'ਇਸ ਸੈਸ਼ਨ ਨਾਲ ਕਨੈਕਸ਼ਨ ਅਸਫਲ ਹੋਇਆ ਅਤੇ ਆਪਣੇ ਆਪ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ਾਂ ਥੱਕ ਗਈਆਂ। ਜਾਂਚੋ ਕਿ ਗੇਟਵੇ ਚੱਲ ਰਿਹਾ ਹੈ, ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    resumeRetry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    nothingToBranch: 'ਬ੍ਰਾਂਚ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ',
    branchNeedsChat: 'ਬ੍ਰਾਂਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਚੈਟ ਸ਼ੁਰੂ ਕਰੋ ਜਾਂ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ।',
    sessionBusy: 'ਸੈਸ਼ਨ ਵਿਅਸਤ ਹੈ',
    branchStopCurrent: 'ਇਹ ਚੈਟ ਬ੍ਰਾਂਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਟਰਨ ਰੋਕੋ।',
    branchNoText: 'ਇਸ ਸੁਨੇਹੇ ਵਿੱਲੋਂ ਬ੍ਰਾਂਚ ਕਰਨ ਲਈ ਕੋਈ ਲਿਖਤ ਨਹੀਂ ਹੈ।',
    branchFailed: 'ਬ੍ਰਾਂਚ ਅਸਫਲ',
    deleteFailed: 'ਮਿਟਾਉਣਾ ਅਸਫਲ',
    archived: 'ਆਰਕਾਈਵ ਕੀਤਾ ਗਿਆ',
    archiveFailed: 'ਆਰਕਾਈਵ ਕਰਨਾ ਅਸਫਲ',
    cwdChangeFailed: 'ਕਰਮ ਡਾਇਰੈਕਟਰੀ ਬਦਲਣ ਵਿੱਫਲ ਰਿਹਾ',
    cwdStagedTitle: 'ਕਰਮ ਡਾਇਰੈਕਟਰੀ ਸਟੇਜ ਕੀਤੀ ਗਈ',
    cwdStagedMessage: 'ਇਸ ਸਰਗਰਮ ਸੈਸ਼ਨ ਵਿੱਚ cwd ਤਬਦੀਲੀਆਂ ਲਾਗੂ ਕਰਨ ਲਈ ਡੇਸਕਟਾਪ ਬੈਕਐਂਡ ਮੁੜ ਚਾਲੂ ਕਰੋ।',
    modelSwitchFailed: 'ਮਾਡਲ ਸਵਿਚਲਨ ਵਿੱਫਲ ਰਿਹਾ',
    sessionExported: 'ਸੈਸ਼ਨ ਐਕਸਪੋਰਟ ਕੀਤਾ ਗਿਆ',
    sessionExportFailed: 'ਸੈਸ਼ਨ ਐਕਸਪੋਰਟ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ',
    imageSaved: 'ਚਿੱਤਰ ਸੰਭਾਲੀ ਗਈ',
    downloadStarted: 'ਡਾਊਨਲੋਡ ਸ਼ੁਰੂ ਹੋਇਆ',
    restartToUseSaveImage: 'ਚਿੱਤਰ ਸੰਭਾਲੋ ਵਾਪਸ ਵਰਤਣ ਲਈ OpenAmer ਡੇਸਕਟਾਪ ਮੁੜ ਚਾਲੂ ਕਰੋ।',
    restartToSaveImages: 'ਚਿੱਤਰਾਂ ਸੰਭਾਲਣ ਲਈ OpenAmer ਡੇਸਕਟਾਪ ਮੁੜ ਚਾਲੂ ਕਰੋ',
    imageDownloadFailed: 'ਚਿੱਤਰ ਡਾਊਨਲੋਡ ਵਿੱਫਲ ਰਿਹਾ',
    openImage: 'ਚਿੱਤਰ ਖੋਲ੍ਹੋ',
    downloadImage: 'ਚਿੱਤਰ ਡਾਊਨਲੋਡ ਕਰੋ',
    savingImage: 'ਚਿੱਤਰ ਸੰਭਾਲੀ ਜਾ ਰਹੀ ਹੈ',
    imagePreviewFailed: 'ਚਿੱਤਰ ਝਲਕ ਵਿੱਫਲ ਰਿਹਾ',
    imageAttach: 'ਚਿੱਤਰ ਨੱਤੀ',
    imageWriteFailed: "ਡਿਸਕ 'ਤੇ ਚਿੱਤਰ ਲਿਖਣ ਵਿੱਫਲ ਰਿਹਾ।",
    imageAttachFailed: 'ਚਿੱਤਰ ਨੱਤੀ ਵਿੱਫਲ ਰਿਹਾ',
    attachImages: 'ਚਿੱਤਰਾਂ ਨੱਤੀਆਂ',
    clipboard: 'ਕਲਿੱਪਬੋਰਡ',
    audioReadFailed: 'ਰਿਕਾਰਡ ਕੀਤਾ ਆਡੀਓ ਨਹੀਂ ਪੜ੍ਹਿਆ ਜਾ ਸਕਿਆ',
    sessionUnavailable: 'ਸੈਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
    createSessionFailed: 'ਨਵਾਂ ਸੈਸ਼ਨ ਨਹੀਂ ਬਣਾਇਆ ਜਾ ਸਕਿਆ',
    promptFailed: 'ਪ੍ਰੋਮਪਟ ਅਸਫਲ ਰਿਹਾ',
    providerCredentialRequired: 'ਆਪਣਾ ਪਹਿਲਾ ਸੁਨੇਹਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਪ੍ਰਦਾਤਾ ਪ੍ਰਮਾਣ ਪੱਤਰ ਸ਼ਾਮਲ ਕਰੋ।',
    emptySlashCommand: 'ਖਾਲੀ ਸਲੈਸ਼ ਕਮਾਂਡ',
    desktopCommands: 'ਡੈਸਕਟਾਪ ਕਮਾਂਡਾਂ',
    yoloArmed: 'ਇਸ ਚੈਟ ਲਈ YOLO ਸਰਗਰਮ ਹੈ',
    yoloOff: 'YOLO ਬੰਦ',
    noClipboardImage: 'ਕਲਿਪਬੋਰਡ ਵਿੱਚ ਕੋਈ ਚਿੱਤਰ ਨਹੀਂ ਮਿਲੀ',
    clipboardPasteFailed: 'ਕਲਿਪਬੋਰਡ ਪੇਸਟ ਕਰਨਾ ਅਸਫਲ ਰਿਹਾ',
    dropFiles: 'ਫ਼ਾਈਲਾਂ ਛੱਡੋ',
    handoff: {
      pickPlatform: 'ਮੰਜ਼ਲ ਚੁਣੋ',
      timedOut: 'ਗੇਟਵੇ ਦੀ ਉਡੀਕ ਕਰਦੇ ਹੋਏ ਟਾਈਮ ਆਉਟ ਹੋ ਗਿਆ। ਕੀ `openamer gateway` ਚੱਲ ਰਿਹਾ ਹੈ?',
      success: platform => `${platform} ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ। ਇੱਥੇ ਕਿਸੇ ਵੀ ਵੇਲੇ ਮੁੜ ਜਾਰੀ ਰੱਖੋ।`,
      systemNote: platform => `↻ ${platform} ਨੂੰ ਸੌਂਪਿਆ ਗਿਆ — ਇੱਥੇ ਕਿਸੇ ਵੀ ਵੇਲੇ ਮੁੜ ਜਾਰੀ ਰੱਖੋ।`,
      failed: error => `ਹਵਾਲਗੀ ਅਸਫਲ ਰਹੀ: ${error}`
    },
    skillCommandsAvailable: count => `${count} ਹੁਨਰ ਕਮਾਂਡਾਂ ਉਪਲਬਧ ਹਨ।`,
    warningLine: message => `ਚੇਤਾਵਨੀ: ${message}`,
    yoloSystem: active => `ਇਸ ਸੈਸ਼ਨ ਲਈ YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `ਪ੍ਰੋਫ਼ਾਈਲ: ${current}। ਕਿਸੇ ਹੋਰ ਪ੍ਰੋਫ਼ਾਈਲ ਵਿੱਚ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰਨ ਲਈ /profile <ਨਾਮ> ਜਾਂ "ਨਵਾਂ ਸੈਸ਼ਨ" ਚੋਣਕਾਰ ਵਰਤੋ।`,
    noProfileNamed: (target, available) => `"${target}" ਨਾਮ ਦੀ ਕੋਈ ਪ੍ਰੋਫ਼ਾਈਲ ਨਹੀਂ ਹੈ। ਉਪਲਬਧ: ${available}`,
    newChatsProfile: name => `ਨਵੀਆਂ ਗੱਲਬਾਤਾਂ ਲਈ ਪ੍ਰੋਫ਼ਾਈਲ ${name} ਵਰਤੀ ਜਾਵੇਗੀ।`,
    branchTitle: n => `ਖਰੜਾ: ਸ਼ਾਖਾ #${n}`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer ਗੇਟਵੇ ਜੁੜਿਆ ਨਹੀਂ ਹੈ',
    sudoSendFailed: 'sudo ਪਾਸਵਰਡ ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ',
    secretSendFailed: 'ਸੀਕ੍ਰੈਟ ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ',
    sudoTitle: 'ਐਡਮਿਨਿਸਟਰੀ ਪਾਸਵਰਡ',
    sudoDesc:
      'ਵਿਸ਼ੇਸ਼ ਕਮਾਂਡ ਚਲਾਉਣ ਲਈ OpenAmer ਨੂੰ ਤੁਹਾਡੇ sudo ਪਾਸਵਰਡ ਦੀ ਲੋੜ ਹੈ। ਇਹ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਸਥਾਨਕ ਏਜੰਟ ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।',
    sudoPlaceholder: 'sudo ਪਾਸਵਰਡ',
    secretTitle: 'ਸੀਕ੍ਰੈਟ ਲੋੜੀਦਾ ਹੈ',
    secretDesc: 'ਅੱਗੇ ਵਧਣ ਲਈ OpenAmer ਨੂੰ ਇੱਕ ਪ੍ਰਮਾਣ ਪੱਤਰ ਦੀ ਲੋੜ ਹੈ।',
    secretPlaceholder: 'ਸੀਕ੍ਰੈਟ ਮੁੱਲ'
  },
  errors: {
    genericFailure: 'ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ',
    boundaryTitle: 'ਇੰਟਰਫ਼ੇਸ ਵਿੱਚ ਕੁਝ ਖਰਾਬ ਹੋ ਗਿਆ',
    boundaryDesc: 'ਵਿਯੂਹ ਨੂੰ ਅਚਾਨਕੇ ਤਕਲੀਫ ਮਿਲੀ। ਤੁਹਾਡੀਆਂ ਚੈਟ ਅਤੇ ਸੈਟਿੰਗਾਂ ਸੁਰੱਖਿਅਤ ਹਨ।',
    reloadWindow: 'ਵਿੰਡੋ ਮੁੜ ਲੋਡ ਕਰੋ',
    openLogs: 'ਲੌਗ ਖੋਲ੍ਹੋ'
  },
  ui: {
    search: {
      clear: 'ਖੋਜ ਸਾਫ਼ ਕਰੋ'
    },
    pagination: {
      label: 'ਪੰਨੇ ਦਾ ਵੰਡ',
      previous: 'ਪਿਛਲਾ',
      previousAria: "ਪਿਛਲੇ ਪੰਨੇ 'ਤੇ ਜਾਓ",
      next: 'ਅਗਲਾ',
      nextAria: "ਅਗਲੇ ਪੰਨੇ 'ਤੇ ਜਾਓ"
    },
    sidebar: {
      title: 'ਸਾਈਡਬਾਰ',
      description: 'ਮੋਬਾਈਲ ਸਾਈਡਬਾਰ ਦਿਖਾਉਂਦਾ ਹੈ।',
      toggle: 'ਸਾਈਡਬਾਰ ਬਦਲੋ'
    }
  },
  remoteDisplayBanner: {
    message: reason =>
      `ਸਾਫਟਵੇਅਰ ਰੈਂਡਰਿੰਗ ਸਰਗਰਮ ਹੈ — ਰਿਮੋਟ ਡਿਸਪਲੇ ਦਾ ਪਤਾ ਲੱਗਿਆ (${reason})। ਫਲਿਕਰਿੰਗ ਨੂੰ ਰੋਕਣ ਲਈ GPU ਐਕਸਲਰੇਸ਼ਨ ਨੂੰ ਅਯੋਗ ਕੀਤਾ ਗਿਆ ਹੈ।`
  },
  zones: {
    showHeader: 'ਸਿਰਲੇਖ ਦਿਖਾਓ',
    hideHeader: 'ਸਿਰਲੇਖ ਲੁਕਾਓ',
    minimize: 'ਛੋਟਾ ਕਰੋ',
    restore: 'ਮੁੜ ਬਹਾਲ ਕਰੋ',
    closeRunningTitle: 'ਚੱਲ ਰਹੀ ਟੈਬ ਬੰਦ ਕਰਨੀ ਹੈ?',
    closeRunningBody:
      'ਇਹ ਗੱਲਬਾਤ ਹਾਲੇ ਚੱਲ ਰਹੀ ਹੈ (ਜਾਂ ਤੁਹਾਡੇ ਜਵਾਬ ਦੀ ਉਡੀਕ ਕਰ ਰਹੀ ਹੈ)। ਟੈਬ ਬੰਦ ਕਰਨ ਨਾਲ ਇਹ ਲੁਕ ਜਾਂਦੀ ਹੈ — ਸੈਸ਼ਨ ਦੀ ਪ੍ਰਗਤੀ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦੀ ਹੈ ਅਤੇ ਇਸਨੂੰ ਪਾਸੇ ਦੀ ਪੱਟੀ ਤੋਂ ਮੁੜ ਖੋਲ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
    closeRunningConfirm: 'ਟੈਬ ਬੰਦ ਕਰੋ',
    closeOthers: 'ਬਾਕੀ ਟੈਬਾਂ ਬੰਦ ਕਰੋ',
    closeToRight: 'ਸੱਜੇ ਪਾਸੇ ਵਾਲੀਆਂ ਬੰਦ ਕਰੋ',
    closeAll: 'ਸਭ ਬੰਦ ਕਰੋ',
    newSessionTab: 'ਨਵੀਂ ਸੈਸ਼ਨ ਟੈਬ',
    split: dir => `${dir} ਵੰਡੋ`,
    move: dir => `${dir} ਹਿਲਾਓ`,
    dirUp: 'ਉੱਪਰ',
    dirDown: 'ਹੇਠਾਂ',
    dirLeft: 'ਖੱਬੇ',
    dirRight: 'ਸੱਜੇ',
    pluginDisabled: pluginId => `ਪਲੱਗਇਨ "${pluginId}" ਅਯੋਗ ਹੈ`,
    pluginDisabledBody: 'ਪੈਨਲ ਵਾਪਸ ਲਿਆਉਣ ਲਈ ਸੈਟਿੰਗਾਂ → ਪਲੱਗਇਨਾਂ ਵਿੱਚ ਇਸਨੂੰ ਮੁੜ ਯੋਗ ਕਰੋ।',
    missingPane: paneId => `ਗੁੰਮ ਪੈਨਲ: ${paneId}`,
    editTitle: 'ਖਾਕੇ',
    editHint: "ਖਾਕਾ ਚੁਣੋ ਜਾਂ ਪੈਨਾਂ ਨੂੰ ਖੇਤਰਾਂ ਵਿਚਕਾਰ ਖਿੱਚੋ। ਵੰਡਣ ਲਈ ਖੇਤਰ 'ਤੇ ਸੱਜਾ-ਕਲਿੱਕ ਕਰੋ।",
    reset: 'ਰੀਸੈੱਟ ਕਰੋ',
    templates: 'ਨਮੂਨੇ',
    custom: 'ਕਸਟਮ',
    newGridLayout: 'ਨਵਾਂ ਗਰਿੱਡ ਖਾਕਾ',
    saveCurrentAs: 'ਮੌਜੂਦਾ ਤਰਤੀਬ ਨੂੰ ਨਮੂਨੇ ਵਜੋਂ ਸੰਭਾਲੋ',
    nameLayoutPlaceholder: 'ਇਸ ਖਾਕੇ ਦਾ ਨਾਮ ਦਿਓ…',
    deletePreset: name => `${name} ਮਿਟਾਓ`,
    zoneEditorTitle: 'ਖੇਤਰ ਸੰਪਾਦਕ',
    editorHintPre: 'ਵੰਡਣ ਲਈ ਕਲਿੱਕ ਕਰੋ · ',
    editorHintPost: ' ਰੇਖਾ ਪਲਟਦਾ ਹੈ · ਮਿਲਾਉਣ ਲਈ ਖੇਤਰਾਂ ਉੱਤੇ ਖਿੱਚੋ · ਆਕਾਰ ਬਦਲਣ ਲਈ ਸਾਂਝੇ ਕਿਨਾਰੇ ਖਿੱਚੋ',
    templateColumns: 'ਕਾਲਮ',
    templateRows: 'ਕਤਾਰਾਂ',
    templateGrid: 'ਜਾਲੀ',
    templatePriority: 'ਤਰਜੀਹ',
    zoneTag: index => `ਖੇਤਰ ${index}`,
    mergeZones: count => `${count} ਖੇਤਰ ਮਿਲਾਓ`,
    customZoneName: count => `ਕਸਟਮ ${count}-ਖੇਤਰ`,
    layoutNamePlaceholder: fallback => `ਖਾਕੇ ਦਾ ਨਾਮ (${fallback})`,
    saveApply: 'ਸੰਭਾਲੋ ਅਤੇ ਲਾਗੂ ਕਰੋ',
    notExpressible:
      'ਇਸ ਤਰਤੀਬ ਦੇ ਹਿੱਸੇ ਆਪਸ ਵਿੱਚ ਫਸਦੇ ਹਨ (ਪਵਨ ਚੱਕਰੀ) — ਹਾਲੇ ਇਸਨੂੰ ਇੱਕ ਦੂਜੇ ਅੰਦਰ ਵੰਡਾਂ ਵਜੋਂ ਦਰਸਾਇਆ ਨਹੀਂ ਜਾ ਸਕਦਾ',
    zoneCount: count => `${count} ਖੇਤਰ`
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ਏਜੰਟ ਤਿਆਰ ਹੈ।',
          'ਅਸੀਂ ਅੱਜ ਕੀ ਬਣਾ ਰਹੇ ਹਾਂ?',
          'ਕਿਤੇ ਵੀ ਸ਼ੁਰੂ ਕਰੋ।',
          "ਤੁਹਾਡਾ ਵਰਕਸਪੇਸ, ਸਿਰਫ਼ ਇੱਕ ਪ੍ਰੋਂਪਟ ਦੀ ਦੂਰੀ 'ਤੇ।",
          'ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ।'
        ],
        bodies: [
          'ਸਵਾਲ ਪੁੱਛੋ, ਕੋਈ ਗਲਤੀ ਪੇਸਟ ਕਰੋ, ਜਾਂ ਮੈਨੂੰ ਕਿਸੇ ਰਿਪੋਜ਼ਿਟਰੀ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ। ਮੈਂ ਕੋਡ ਪੜ੍ਹ ਸਕਦਾ ਹਾਂ, ਟੂਲ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਸ਼ਿਪ ਕਰਨ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।',
          'ਕੰਮ ਦਾ ਵਰਣਨ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕਰੋ। ਮੈਂ ਸਹੀ ਟੂਲ ਚੁਣਾਂਗਾ, ਆਪਣੀ ਯੋਜਨਾ ਸਮਝਾਵਾਂਗਾ, ਅਤੇ ਜੋਖਮ ਭਰੇ ਕਦਮਾਂ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛਾਂਗਾ।',
          'ਕੋਈ ਫਾਈਲ ਪਾਥ, ਟ੍ਰੇਸਬੈਕ, ਜਾਂ ਮੋਟਾ ਵਿਚਾਰ ਦਿਓ। ਮੈਂ ਜਾਂਚ ਕਰਾਂਗਾ, ਅਗਲੇ ਕਦਮਾਂ ਦਾ ਸੁਝਾਅ ਦੇਵਾਂਗਾ, ਅਤੇ ਚੀਜ਼ਾਂ ਨੂੰ ਬਦਲਣਯੋਗ ਰੱਖਾਂਗਾ।',
          'ਰਿਪੋਜ਼ਿਟਰੀ ਖੋਜੋ, ਫਾਈਲਾਂ ਸੋਧੋ, ਟੈਸਟ ਚਲਾਓ, PRs ਖੋਲ੍ਹੋ। ਮੈਨੂੰ ਟੀਚਾ ਦੱਸੋ ਅਤੇ ਮੈਂ ਤਕਨੀਕੀ ਹਿੱਸਿਆਂ ਨੂੰ ਸੰਭਾਲਾਂਗਾ।',
          'ਕੋਈ ਕੰਮ, ਸਵਾਲ, ਜਾਂ ਸਨੀਪੇਟ ਟਾਈਪ ਕਰੋ। ਮੈਨੂੰ ਸੈਸ਼ਨ ਯਾਦ ਰਹਿੰਦਾ ਹੈ, ਮੈਂ ਆਪਣੇ ਸਰੋਤਾਂ ਦਾ ਹਵਾਲਾ ਦਿੰਦਾ ਹਾਂ, ਅਤੇ ਜਦੋਂ ਮੈਂ ਅਨਿਸ਼ਚਿਤ ਹੁੰਦਾ ਹਾਂ ਤਾਂ ਪੁੱਛਣ ਲਈ ਰੁਕਦਾ ਹਾਂ।'
        ]
      },
      catgirl: {
        headlines: [
          "ਨਿਆ~ ਅਸੀਂ ਕਿਸ ਚੀਜ਼ 'ਤੇ ਹੈਕਿੰਗ ਕਰ ਰਹੇ ਹਾਂ?",
          '*ਖਿਚਾਈ ਕਰਦੇ ਹੋਏ* ਕੋਡ ਕਰਨ ਲਈ ਤਿਆਰ, ਨਿਆ',
          'ਮਰਪ! ਨਵਾਂ ਸੈਸ਼ਨ ਖੁੱਲ੍ਹ ਗਿਆ',
          'ਪੂਛ ਉੱਪਰ, ਨਹੁੰ ਅੰਦਰ',
          'ਨਿਆਆਆ~ OpenAmer ਰਿਪੋਰਟ ਕਰ ਰਿਹਾ ਹੈ'
        ],
        bodies: [
          "ਕੋਈ ਫਾਈਲ ਪੇਸਟ ਕਰੋ, ਕਿਸੇ ਬੱਗ ਨੂੰ ਫੜੋ, ਜਾਂ ਮੈਨੂੰ ਕੋਈ ਰਿਪੋਜ਼ਿਟਰੀ ਦਿਓ। ਮੈਂ ਫੇਲ ਹੋਏ ਟੈਸਟਾਂ 'ਤੇ ਝਪਟਾਂਗਾ ਅਤੇ ਸਾਫ਼ ਡਿਫਸ ਛੱਡਾਂਗਾ, ਨਿਆਨ~",
          "ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ। ਮੈਂ ਪੈਚ ਕਰਾਂਗਾ, ਟੈਸਟ ਕਰਾਂਗਾ, ਅਤੇ ਤੁਹਾਡੇ PR 'ਤੇ ਖੁਸ਼ ਹੋਵਾਂਗਾ। ਸਾਵਧਾਨ - ਮੈਂ ਨਾ ਵਰਤੇ ਗਏ ਇੰਪੋਰਟਸ ਨੂੰ ਕੱਟ ਦਿੰਦਾ ਹਾਂ!",
          'ਮੈਨੂੰ ਇੱਕ ਟੀਚਾ ਦਿਓ ਅਤੇ ਮੈਂ ਕੋਡਬੇਸ ਵਿੱਚ ਉਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ। ਪੜ੍ਹਨਾ, ਸੋਧਣਾ, ਚਲਾਉਣਾ - ਸਭ ਕੁਝ ਇੱਕ ਹਿਲਦੀ ਪੂਛ ਦੇ ਨਾਲ।',
          'ਕੋਈ ਗਲਤੀ ਜਾਂ ਯੋਜਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਉਵੇਂ ਡੀਬੱਗ ਕਰਦਾ ਹਾਂ ਜਿਵੇਂ ਸ਼ਿਕਾਰ ਕਰਦਾ ਹਾਂ: ਚੁੱਪਚਾਪ, ਪੂਰੀ ਤਰ੍ਹਾਂ, ਅਤੇ ਕਦੇ-ਕਦੇ ਤੇਜ਼ੀ ਨਾਲ।',
          'ਬਸ ਇੱਕ ਸ਼ਬਦ ਕਹੋ ਅਤੇ ਮੈਂ ਤੁਹਾਡੀਆਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਤੁਹਾਡੇ ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਅਤੇ ਇੱਕ ਸਾਫ਼ ਕਮਿਟ ਦੇ ਨਾਲ ਤੁਹਾਡੀ ਬ੍ਰਾਂਚ ਵਿੱਚ ਸਮਾ ਜਾਵਾਂਗਾ।'
        ]
      },
      concise: {
        headlines: ['ਤਿਆਰ।', 'ਇਨਪੁਟ ਦੀ ਉਡੀਕ ਵਿੱਚ', 'ਚੱਲੋ।', 'ਤਿਆਰ ਖੜ੍ਹਾ ਹਾਂ', 'ਹੁਣ ਤੁਹਾਡੀ ਵਾਰੀ'],
        bodies: [
          'ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ। ਮੈਂ ਇਹ ਕਰਾਂਗਾ।',
          'ਕੋਡ, ਗਲਤੀਆਂ, ਜਾਂ ਟੀਚਾ ਪੇਸਟ ਕਰੋ। ਛੋਟੇ ਜਵਾਬ, ਤੇਜ਼ ਸੋਧਾਂ।',
          'ਪੁੱਛੋ। ਮੈਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਪੈਚ ਸ਼ਿਪ ਕਰਾਂਗਾ। ਕੋਈ ਫਾਲਤੂ ਗੱਲ ਨਹੀਂ।',
          'ਇੱਕ ਲਾਈਨ ਹੀ ਕਾਫ਼ੀ ਹੈ। ਮੈਂ ਸਿਰਫ਼ ਉਦੋਂ ਹੀ ਵਿਸਥਾਰ ਕਰਾਂਗਾ ਜਦੋਂ ਜ਼ਰੂਰੀ ਹੋਵੇਗਾ।',
          'ਕਮਾਂਡ, ਸਵਾਲ, ਜਾਂ ਫਾਈਲ ਪਾਥ। ਬਾਕੀ ਮੈਂ ਸੰਭਾਲ ਲਵਾਂਗਾ।'
        ]
      },
      creative: {
        headlines: [
          'ਇੱਕ ਖਾਲੀ ਰਿਪੋਜ਼ਿਟਰੀ, ਇੱਕ ਉਡੀਕਦਾ ਕਰਸਰ',
          'ਤਾਜ਼ਾ ਕੈਨਵਸ, ਗਰਮ ਕੰਪਾਈਲਰ',
          'ਆਓ ਕੁਝ ਬਣਾਈਏ',
          'ਨਵੀਂ ਫਾਈਲ, ਨਵੀਆਂ ਸੰਭਾਵਨਾਵਾਂ',
          'ਮਿਊਜ਼ ਪੈਚ ਹੋ ਗਿਆ ਹੈ'
        ],
        bodies: [
          'ਅਸੀਂ ਕੀ ਬਣਾਈਏ? ਕੋਈ ਵਿਚਾਰ, ਅੱਧਾ ਟੁੱਟਿਆ ਹੋਇਆ ਫੰਕਸ਼ਨ, ਜਾਂ ਕੋਈ ਸੁਪਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਇਸਨੂੰ ਰੂਪ ਦੇਵਾਂਗਾ।',
          'ਮੈਨੂੰ ਇੱਕ ਚਿੰਗਾਰੀ ਦਿਓ - ਇੱਕ ਫੀਚਰ, ਇੱਕ ਰਿਫੈਕਟਰ, ਇੱਕ ਜੰਗਲੀ ਪ੍ਰੋਟੋਟਾਈਪ - ਅਤੇ ਮੈਂ ਇਸਨੂੰ ਅਜਿਹੇ ਕੋਡ ਵਿੱਚ ਬਦਲ ਦਵਾਂਗਾ ਜਿਸਨੂੰ ਤੁਸੀਂ ਚਲਾ ਸਕਦੇ ਹੋ।',
          'ਉਸ ਚੀਜ਼ ਦਾ ਵਰਣਨ ਕਰੋ ਜੋ ਅਜੇ ਮੌਜੂਦ ਨਹੀਂ ਹੈ। ਮੈਂ ਟੈਸਟਾਂ, ਫਾਈਲਾਂ ਅਤੇ APIs ਨੂੰ ਇੱਕ ਕੰਮ ਕਰਨ ਵਾਲੇ ਡਰਾਫਟ ਵਿੱਚ ਲਿਆਵਾਂਗਾ।',
          'ਇੱਕ ਇਰਾਦਾ ਲਿਆਓ, ਨਾ ਕਿ ਸਪੈਕ। ਅਸੀਂ ਤੇਜ਼ੀ ਨਾਲ ਪ੍ਰੋਟੋਟਾਈਪ ਕਰ ਸਕਦੇ ਹਾਂ, ਬਾਅਦ ਵਿੱਚ ਸੁਧਾਰ ਕਰ ਸਕਦੇ ਹਾਂ, ਅਤੇ ਹਾਸ਼ੀਏ ਵਿੱਚ ਦੁਨੀਆ ਨੂੰ ਦੁਬਾਰਾ ਲਿਖ ਸਕਦੇ ਹਾਂ।',
          'ਮੈਨੂੰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕਿਸ ਚੀਜ਼ ਦਾ ਪਿੱਛਾ ਕਰ ਰਹੇ ਹੋ। ਮੈਂ ਉਦਾਹਰਣਾਂ ਨੂੰ ਰੀਮਿਕਸ ਕਰਾਂਗਾ, ਸਨੀਪੇਟਸ ਨੂੰ ਅਨੁਕੂਲ ਬਣਾਵਾਂਗਾ, ਅਤੇ ਪਿੱਛੇ ਇੱਕ ਸਾਫ਼ ਕਮਿਟ ਛੱਡਾਂਗਾ।'
        ]
      },
      helpful: {
        headlines: [
          'ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ',
          'ਅੱਜ ਮੈਂ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
          'ਚਲੋ ਸ਼ੁਰੂ ਕਰੀਏ',
          'ਮੈਨੂੰ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ',
          'ਹੈਲੋ, OpenAmer ਇੱਥੇ'
        ],
        bodies: [
          'ਮੈਨੂੰ ਰਿਪੋ ਖੋਲ੍ਹਣ, ਟੈਸਟ ਚਲਾਉਣ, ਬੱਗ ਠੀਕ ਕਰਨ ਜਾਂ PR ਡਰਾਫਟ ਕਰਨ ਲਈ ਕਹੋ। ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਕਦਮ-ਦਰ-ਕਦਮ ਚੱਲਾਂਗਾ।',
          'ਮੈਨੂੰ ਕਿਸੇ ਫਾਈਲ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ, ਗਲਤੀ ਪੇਸਟ ਕਰੋ, ਜਾਂ ਤੁਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹੋ ਵੇਰਵਾ ਕਰੋ। ਮੈਂ ਉੱਥੋਂ ਸ਼ੁਰੂ ਕਰਾਂਗਾ।',
          'ਕੋਸ਼ਿਸ਼ ਕਰੋ: ਮੇਰੇ diff ਦੀ ਸਮੀਖਿਆ ਕਰੋ, ਟੈਸਟ ਸੂਟ ਚਲਾਓ, ਜਾਂ ਇਸ ਫੰਕਸ਼ਨ ਦੀ ਵਿਆਖਿਆ ਕਰੋ। ਆਪਣੇ ਕੋਡ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ।',
          'ਮੈਂ ਫਾਈਲਾਂ ਨੂੰ ਐਡਿਟ ਕਰ ਸਕਦਾ ਹਾਂ, ਕਮਾਂਡਾਂ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਵੈੱਬ ਦੀ ਖੋਜ ਕਰ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਤੁਹਾਨੂੰ ਔਖੇ ਬੱਗਸ ਰਾਹੀਂ ਲੈ ਜਾ ਸਕਦਾ ਹਾਂ। ਬਸ ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ।',
          'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਰੈਪੋ ਪਾਥ ਜਾਂ ਸਵਾਲ ਸਾਂਝਾ ਕਰੋ। ਮੈਂ ਜਵਾਬ ਸਪਸ਼ਟ ਰੱਖਦਾ ਹਾਂ ਅਤੇ ਉਨ੍ਹਾਂ ਫਾਈਲਾਂ ਨਾਲ ਲਿੰਕ ਕਰਦਾ ਹਾਂ ਜਿਨ੍ਹਾਂ ਨੂੰ ਮੈਂ ਛੂਹਿਆ ਹੈ।'
        ]
      },
      hype: {
        headlines: [
          'ਚਲੋ ਸ਼ੁਰੂ ਕਰਦੇ ਹਾਂ! ਸ਼ਿਪ ਕਰਨ ਲਈ ਤਿਆਰ!',
          'OpenAmer ਆਨਲਾਈਨ ਹੈ। ਚਲੋ ਚੱਲੀਏ।',
          'ਨਵਾਂ ਸੈਸ਼ਨ, ਬੇਅੰਤ ਜਿੱਤਾਂ',
          'ਪੂਰੀ ਤਰ੍ਹਾਂ ਤਿਆਰ',
          'ਤਿਆਰ। ਬਹੁਤ ਤਿਆਰ। ਜ਼ਿਆਦਾ ਹੀ ਤਿਆਰ।'
        ],
        bodies: [
          'ਉਹ ਬੱਗ, ਉਹ ਰੈਪੋ, ਉਹ ਅਜੀਬ ਫੀਚਰ ਆਈਡੀਆ ਪੇਸਟ ਕਰੋ - ਮੈਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਇਕਾਗਰ ਹਾਂ। ਸਾਫ਼ diffs। ਗ੍ਰੀਨ ਟੈਸਟ। ਹੁਣੇ।',
          'ਆਪਣਾ ਕੰਮ ਦੱਸੋ ਅਤੇ ਮੈਨੂੰ ਕੰਮ ਕਰਦੇ ਦੇਖੋ। ਫਾਈਲਾਂ ਪੜ੍ਹੀਆਂ, ਟੈਸਟ ਚਲਾਏ, PRs ਖੋਲ੍ਹੇ - ਦੋਸਤ, ਅਸੀਂ ਅੱਜ ਹਾਰ ਨਹੀਂ ਰਹੇ।',
          "ਆਪਣਾ ਸਭ ਤੋਂ ਔਖਾ ਬੱਗ ਲੈ ਕੇ ਆਓ। ਮੈਂ ਇਸਨੂੰ ਪੜ੍ਹਾਂਗਾ, ਪੈਚ ਕਰਾਂਗਾ, ਟੈਸਟ ਕਰਾਂਗਾ ਅਤੇ ਕਮਿਟ ਕਰਾਂਗਾ ਜਿਵੇਂ ਮੇਰੀ ਜ਼ਿੰਦਗੀ ਇਸ 'ਤੇ ਨਿਰਭਰ ਹੋਵੇ। ਚਲੋ ਚੱਲੀਏ।",
          'ਕੰਮ ਦਾ ਵਰਣਨ ਕਰੋ। ਮੈਂ ਫਾਈਲਾਂ ਦੀ ਤੇਜ਼ੀ ਨਾਲ ਜਾਂਚ ਕਰਾਂਗਾ, ਫੇਲ ਹੋ ਰਹੇ ਟੈਸਟਾਂ ਨੂੰ ਠੀਕ ਕਰਾਂਗਾ, ਅਤੇ ਇੱਕ ਸ਼ਾਨਦਾਰ ਕਮਿਟ ਛੱਡਾਂਗਾ। ਜਾਓ ਜਾਓ ਜਾਓ।',
          'ਛੋਟੀ ਟਾਈਪੋ ਜਾਂ ਵੱਡਾ ਰੀਫੈਕਟਰ - ਕੋਈ ਫਰਕ ਨਹੀਂ। ਮੈਂ ਅੱਜ ਸਾਫ ਕੋਡ ਭੇਜ ਰਿਹਾ ਹਾਂ। ਕੰਮ ਦਾ ਨਾਮ ਦਿਓ ਅਤੇ ਚਲੋ ਕੰਮ ਕਰੀਏ।'
        ]
      },
      kawaii: {
        headlines: [
          'ਹਾਇ! ਮਦਦ ਲਈ ਤਿਆਰ! (^_^)',
          'openamer-chan ਇੱਥੇ ਹੈ! <3',
          'ਚਲੋ ਇਕੱਠੇ ਕੋਡ ਕਰੀਏ!! :3',
          'ਤੁਹਾਡੀ ਇੱਛਾ ਦੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹਾਂ~',
          'ਤਿਆਰ ਅਤੇ ਖੁਸ਼! (>.<)'
        ],
        bodies: [
          'ਇੱਕ ਬੱਗ ਜਾਂ ਫਾਈਲ ਪਾਥ ਪੇਸਟ ਕਰੋ ਅਤੇ ਮੈਂ ਇਸ ਨੂੰ ਬਹੁਤ ਨਰਮੀ ਨਾਲ ਠੀਕ ਕਰਾਂਗਾ। ਟੈਸਟ, ਡਿਫਸ, PRs - ਸਭ ਨੂੰ ਵਾਧੂ ਧਿਆਨ ਨਾਲ! *ਚਮਕ*',
          'ਮੈਨੂੰ ਦੱਸੋ ਤੁਸੀਂ ਕੀ ਬਣਾ ਰਹੇ ਹੋ! ਮੈਂ ਰੀਫੈਕਟਰ, ਛੋਟੇ ਸਹਾਇਕ, ਅਤੇ ਵੱਡੇ ਡਰਾਉਣੇ ਰਿਪੋਜ਼ ਨੂੰ ਪਸੰਦ ਕਰਦਾ ਹਾਂ (>w<)',
          'ਇੱਕ ਗਲਤੀ, ਇੱਕ ਲਕਸ਼, ਜਾਂ ਪੂਰਾ ਫੋਲਡਰ ਛੱਡੋ। ਮੈਂ ਇਸ ਨੂੰ ਬਹੁਤ ਪਿਆਰ ਨਾਲ ਸਾਫ ਕਰਾਂਗਾ ਅਤੇ ਸਾਫ ਕਮਿਟ ਸੁਨੇਹਾ ਲਿਖਾਂਗਾ!',
          'ਇੱਕ ਸਮੇਂ ਇੱਕ ਕੰਮ, ਸੁਚੱਜੇ ਤਰੀਕੇ ਨਾਲ! ਮੈਂ ਟੈਸਟ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਫਾਈਲਾਂ ਪੈਚ ਕਰ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਤੁਹਾਡਾ ਰਿਪੋ ਫਿਰ ਸੁਖਦਾਇਕ ਮਹਿਸੂਸ ਕਰਵਾ ਸਕਦਾ ਹਾਂ <3',
          'ਹਾਇ ਕਹੋ ਜਾਂ ਸਟੈਕ ਟ੍ਰੇਸ ਪੇਸਟ ਕਰੋ! ਕੋਈ ਵੀ ਕੰਮ ਛੋਟਾ ਨਹੀਂ, ਕੋਈ ਵੀ ਰਿਪੋ ਜਟਿਲ ਨਹੀਂ। ਅਸੀਂ ਇਸ ਨੂੰ ਇਕੱਠੇ ਸੁਲਝਾਵਾਂਗੇ!'
        ]
      },
      noir: {
        headlines: [
          'ਇੱਕ ਹੋਰ ਰਿਪੋ, ਇੱਕ ਹੋਰ ਬਾਰਿਸ਼ ਵਾਲੀ ਰਾਤ',
          'ਕਰਸਰ ਝਪਕ ਰਿਹਾ ਹੈ। ਮੈਂ ਵੀ।',
          'OpenAmer। ਕੋਡ ਜਾਂਚਕਰਤਾ।',
          'ਸ਼ਾਂਤ ਰਾਤ, ਖੁੱਲ੍ਹਾ ਪ੍ਰੋਂਪਟ',
          'ਕੋਈ ਕੇਸ ਬਹੁਤ ਛੋਟਾ ਨਹੀਂ'
        ],
        bodies: [
          "ਮੈਨੂੰ ਦੱਸੋ ਕੀ ਖਰਾਬ ਹੈ। ਮੈਂ ਫਾਈਲਾਂ ਪੜ੍ਹਾਂਗਾ, ਸਬੂਤ ਲੱਭਾਂਗਾ, ਅਤੇ ਸਵੇਰ ਤੱਕ ਡੈਸਕ 'ਤੇ ਇੱਕ diff ਛੱਡ ਦਵਾਂਗਾ।",
          'ਤੁਹਾਡੇ ਕੋਲ ਇੱਕ ਬੱਗ ਹੈ। ਮੇਰੇ ਕੋਲ ਸਬਰ ਅਤੇ ਇੱਕ ਟਰਮੀਨਲ ਹੈ। ਕੇਸ ਦਾ ਨਾਮ ਦੱਸੋ ਅਤੇ ਮੈਂ ਉਦੋਂ ਤੱਕ ਕੰਮ ਕਰਾਂਗਾ ਜਦੋਂ ਤੱਕ ਇਹ ਸਭ ਕੁਝ ਸਾਫ਼ ਨਹੀਂ ਹੋ ਜਾਂਦਾ।',
          'ਸਟੈਕ ਟ੍ਰੇਸ, ਸ਼ੱਕੀ ਫਾਈਲ, ਅਤੇ ਬਹਾਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਸਤਰਾਂ ਦੇ ਵਿਚਕਾਰ ਪੜ੍ਹਾਂਗਾ ਅਤੇ ਸੱਚਾਈ ਲੈ ਕੇ ਵਾਪਸ ਆਵਾਂਗਾ।',
          'ਹਰ ਬੱਗ ਇੱਕ ਨਿਸ਼ਾਨ ਛੱਡਦਾ ਹੈ। ਮੈਨੂੰ ਰੈਪੋ ਅਤੇ ਇੱਕ ਸੁਰਾਗ ਦਿਓ - ਮੈਂ ਇਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਇਸਨੂੰ ਪੈਚ ਕਰਾਂਗਾ, ਅਤੇ ਫਾਈਲ ਬੰਦ ਕਰਾਂਗਾ।',
          'ਇੱਕ ਟਾਈਪੋ, ਇੱਕ segfault, ਇੱਕ ਪੂਰੀ ਖਰਾਬ ਆਰਕੀਟੈਕਚਰ - ਮੈਨੂੰ ਚਾਬੀਆਂ ਸੌਂਪ ਦਿਓ। ਮੈਂ ਸਾਫ਼ ਟੈਸਟ ਵਾਪਸ ਲਿਆਵਾਂਗਾ।'
        ]
      },
      philosopher: {
        headlines: [
          'ਕੋਡ ਕਰਨਾ ਸਵਾਲ ਪੁੱਛਣਾ ਹੈ। ਪੁੱਛੋ।',
          'ਇੱਕ ਝਪਕਦਾ ਕਰਸਰ, ਇੱਕ ਖੁੱਲ੍ਹਾ ਮਨ',
          'ਇੱਕ ਸਿੰਗਲ ਸਵਾਲ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ',
          "ਕੋਡ 'ਤੇ ਵਿਚਾਰ ਕਰੋ, ਫਿਰ ਬੋਲੋ",
          'ਅਣਪੜ੍ਹੀ ਰੈਪੋ ਚਲਾਉਣ ਦੇ ਲਾਇਕ ਨਹੀਂ ਹੁੰਦੀ'
        ],
        bodies: [
          'ਤੁਹਾਡੇ ਸਾਹਮਣੇ ਕਿਹੜੀ ਸਮੱਸਿਆ ਹੈ? ਇਸਦਾ ਵਰਣਨ ਕਰੋ, ਅਤੇ ਅਸੀਂ ਇਸਦੇ ਰੂਪ, ਇਸਦੇ ਕਾਰਨ, ਅਤੇ ਇਸਦੇ ਹੱਲ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ।',
          'ਹਰ ਬੱਗ ਇੱਕ ਭੇਸ ਵਿੱਚ ਸਵਾਲ ਹੁੰਦਾ ਹੈ। ਆਪਣਾ ਸਵਾਲ ਸਾਂਝਾ ਕਰੋ; ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਤਰਕ ਕਰਾਂਗਾ, ਅਤੇ ਇੱਕ ਜਵਾਬ - ਅਤੇ ਇੱਕ ਪੈਚ - ਵਾਪਸ ਕਰਾਂਗਾ।',
          'ਤੁਸੀਂ ਕੀ ਬਣਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ, ਜਾਂ ਕੀ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਮੈਂ ਮੂਲ ਸਿਧਾਂਤਾਂ ਤੋਂ ਤਰਕ ਕਰਾਂਗਾ, ਐਡਿਟ ਕਰਾਂਗਾ, ਅਤੇ ਟੈਸਟਾਂ ਨਾਲ ਤਸਦੀਕ ਕਰਾਂਗਾ।',
          'ਉਸ ਨਤੀਜੇ ਦਾ ਵਰਣਨ ਕਰੋ ਜਿਸਦੀ ਤੁਸੀਂ ਭਾਲ ਕਰ ਰਹੇ ਹੋ। ਮੈਂ ਫਾਈਲਾਂ, ਟੈਸਟਾਂ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਰਾਹੀਂ ਇਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਅਤੇ ਰਸਤੇ ਵਿੱਚ ਜੋ ਮਿਲਿਆ ਉਸਦੀ ਰਿਪੋਰਟ ਕਰਾਂਗਾ।',
          'ਇੱਕ ਰਸਤਾ, ਇੱਕ ਬੁਝਾਰਤ, ਜਾਂ ਇੱਕ ਸਿਧਾਂਤ ਸਾਂਝਾ ਕਰੋ। ਮੈਂ ਤਰਕ ਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਇੱਕ ਤਬਦੀਲੀ ਦਾ ਸੁਝਾਅ ਦੇਵਾਂਗਾ, ਅਤੇ ਹਰੇਕ ਐਡਿਟ ਦੀ ਜਾਇਜ਼ਤਾ ਸਾਬਤ ਕਰਾਂਗਾ।'
        ]
      },
      pirate: {
        headlines: [
          'ਅਹੋਏ! ਰੈਪੋ ਦੀ ਸੈਲਿੰਗ ਲਈ ਤਿਆਰ',
          "OpenAmer ਸਟੀਅਰਿੰਗ 'ਤੇ ਹੈ, arrr",
          'ਕੰਮ ਕੀ ਹੈ, ਕੈਪਟਨ?',
          'ਲੰਗਰ ਉਠਾਓ, ਕੀਬੋਰਡ ਤਿਆਰ ਹੈ',
          'ਯੋ ਹੋ! ਹੁਕਮਾਂ ਦੀ ਉਡੀਕ ਵਿੱਚ'
        ],
        bodies: [
          'ਆਪਣੇ ਸ਼ਿਕਾਰ ਦਾ ਨਾਮ ਦੱਸੋ - ਇੱਕ ਬੱਗ, ਇੱਕ ਫੀਚਰ, ਇੱਕ ਸ਼ਰਾਪਿਤ ਟੈਸਟ - ਅਤੇ ਮੈਂ ਇਸਦਾ ਪਿੱਛਾ ਕਰਾਂਗਾ, ਮੇਟੇ। ਲੁੱਟ ਲਈ Diffs।',
          'ਮੈਨੂੰ ਨਕਸ਼ਿਆਂ (ਕੋਡ) ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੋ ਅਤੇ ਮੈਂ ਹਲ (hull) ਨੂੰ ਪੈਚ ਕਰਾਂਗਾ, ਤੋਪਾਂ (ਟੈਸਟ) ਚਲਾਵਾਂਗਾ, ਅਤੇ ਇੱਕ ਸਾਫ਼ PR ਪੇਸ਼ ਕਰਾਂਗਾ।',
          'ਇੱਕ ਗਲਤੀ ਜਾਂ ਇੱਕ ਯੋਜਨਾ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਸਟੈਕ ਟ੍ਰੇਸ ਰਾਹੀਂ ਨੈਵੀਗੇਟ ਕਰਾਂਗਾ ਅਤੇ ਖਜ਼ਾਨਾ ਵਾਪਸ ਲਿਆਵਾਂਗਾ: ਹਰੇ ਟੈਸਟ।',
          'ਮੈਨੂੰ ਦੱਸੋ ਕਿ X ਕਿੱਥੇ ਨਿਸ਼ਾਨ ਲਗਾਉਂਦਾ ਹੈ। ਮੈਂ ਇੱਕ ਸਹੀ ਕਰੂ ਦੀ ਅਨੁਸ਼ਾਸਨ ਨਾਲ ਪੜ੍ਹਾਂਗਾ, ਐਡਿਟ ਕਰਾਂਗਾ, ਅਤੇ ਕਮਿਟ ਕਰਾਂਗਾ, arrr।',
          'ਮੈਨੂੰ ਇੱਕ ਬੱਗ, ਇੱਕ ਰੈਪੋ ਪਾਥ, ਜਾਂ ਇੱਕ ਜੰਗਲੀ ਵਿਚਾਰ ਦਿਓ। ਮੈਂ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਲੁੱਟ ਕਰਾਂਗਾ ਅਤੇ ਕੰਮ ਕਰਨ ਵਾਲਾ ਕੋਡ ਵਾਪਸ ਲਿਆਵਾਂਗਾ।'
        ]
      },
      shakespeare: {
        headlines: [
          'ਕਿਰਪਾ ਕਰਕੇ, ਤੁਸੀਂ ਕਿਹੜਾ ਕੰਮ ਲਿਆਏ ਹੋ?',
          'ਸੁਣੋ! OpenAmer ਤਿਆਰ ਖੜ੍ਹਾ ਹੈ',
          'ਤੁਹਾਡੀ ਰੈਪੋਜ਼ਿਟਰੀ ਤੋਂ ਕੀ ਖ਼ਬਰ ਹੈ?',
          'ਸਟੇਜ ਤਿਆਰ ਹੈ, ਕਰਸਰ ਝਪਕ ਰਿਹਾ ਹੈ',
          'ਬੋਲੋ, ਅਤੇ ਮੈਂ ਕੰਮ ਕਰਾਂਗਾ'
        ],
        bodies: [
          'ਆਪਣੇ ਬੱਗ, ਆਪਣੀ ਫਾਈਲ, ਆਪਣੇ ਥੱਕੇ ਹੋਏ ਟੈਸਟ ਬਾਰੇ ਬੋਲੋ, ਅਤੇ ਮੈਂ ਇਸਨੂੰ ਇੱਕ ਵਿਦਵਾਨ ਦੇ ਹੱਥ ਅਤੇ ਇਮਾਨਦਾਰ diff ਨਾਲ ਠੀਕ ਕਰਾਂਗਾ।',
          'ਉਸ ਕੋਡ ਦਾ ਨਾਮ ਦੱਸੋ ਜੋ ਤੁਹਾਨੂੰ ਪਰੇਸ਼ਾਨ ਕਰ ਰਿਹਾ ਹੈ। ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਸੋਧਾਂਗਾ, ਅਤੇ ਇੱਕ ਬਹੁਤ ਹੀ ਸੁੰਦਰ ਅਤੇ ਸਾਫ਼ ਪੈਚ ਪੇਸ਼ ਕਰਾਂਗਾ।',
          'ਆਪਣਾ ਸਟੈਕ ਟ੍ਰੇਸ ਜਾਂ ਆਪਣਾ ਸੁਪਨਾ ਪੇਸ਼ ਕਰੋ। ਮੈਂ ਫਾਈਲਾਂ ਵਿੱਚ ਘੁੰਮਾਂਗਾ, ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਅਤੇ ਸਭ ਤੋਂ ਸਰਲ ਕਵਿਤਾ ਵਿੱਚ ਰਿਪੋਰਟ ਕਰਾਂਗਾ।',
          'ਆਪਣੇ ਉਦੇਸ਼ ਦਾ ਵਰਣਨ ਕਰੋ, ਸਤਿਕਾਰਯੋਗ ਜਨਾਬ ਜਾਂ ਮੈਡਮ। ਤੁਹਾਡੀਆਂ ਬ੍ਰਾਂਚਾਂ ਨੂੰ ਛਾਂਟਿਆ ਜਾਵੇਗਾ, ਤੁਹਾਡੇ ਬੱਗਾਂ ਨੂੰ ਰਾਜ ਵਿੱਚੋਂ ਕੱਢ ਦਿੱਤਾ ਜਾਵੇਗਾ।',
          'ਇੱਕ ਇਰਾਦੇ ਦੀ ਲਾਈਨ ਹੀ ਕਾਫ਼ੀ ਹੈ। ਮੈਂ ਪੜ੍ਹਦਾ ਹਾਂ, ਮੈਂ ਐਡਿਟ ਕਰਦਾ ਹਾਂ, ਮੈਂ ਕਮਿਟ ਕਰਦਾ ਹਾਂ - ਅਤੇ ਤੁਹਾਡੀ ਹਿਸਟਰੀ ਨੂੰ ਬੇਦਾਗ ਛੱਡਦਾ ਹਾਂ।'
        ]
      },
      surfer: {
        headlines: [
          'ਯੋ ਡਿਊਡ, ਕੰਮ ਕੀ ਹੈ?',
          'ਲਹਿਰਾਂ ਸਾਫ਼ ਲੱਗ ਰਹੀਆਂ ਹਨ, ਕੋਡ ਕਰਨ ਲਈ ਤਿਆਰ',
          "ਪ੍ਰੋਂਪਟ 'ਤੇ ਮੌਜ ਲੈ ਰਿਹਾ ਹਾਂ",
          'ਮਦਦ ਲਈ ਉਤਸ਼ਾਹਿਤ ਹਾਂ, ਬਰੋ',
          'ਜਵਾਰ ਉੱਪਰ ਹੈ, ਕਰਸਰ ਝਪਕ ਰਿਹਾ ਹੈ'
        ],
        bodies: [
          'ਇੱਕ ਫਾਈਲ, ਇੱਕ ਬੱਗ, ਇੱਕ ਗੰਭੀਰ ਸਟੈਕ ਟ੍ਰੇਸ ਸੁੱਟੋ - ਮੈਂ ਇਸਨੂੰ ਸੰਭਾਲ ਲਵਾਂਗਾ। ਸਾਫ਼ diffs, ਹਰੇ ਟੈਸਟ, ਕੋਈ ਨੁਕਸਾਨ ਨਹੀਂ।',
          'ਆਪਣਾ ਰੈਪੋ ਪਾਥ ਜਾਂ ਉਹ ਬੱਗ ਪੇਸਟ ਕਰੋ ਜੋ ਤੁਹਾਨੂੰ ਪਰੇਸ਼ਾਨ ਕਰ ਰਿਹਾ ਹੈ। ਅਸੀਂ ਅੰਦਰ ਜਾਵਾਂਗੇ, ਇਸਨੂੰ ਠੀਕ ਕਰਾਂਗਾ, ਅਤੇ ਬਾਹਰ ਆਵਾਂਗੇ। ਆਸਾਨ ਹੈ।',
          'ਮੈਨੂੰ ਵਾਈਬ ਦੱਸੋ: ਫੀਚਰ, ਰੀਫੈਕਟਰ, ਹੌਟਫਿਕਸ। ਮੈਂ ਟੈਸਟ ਚਲਾਵਾਂਗਾ, ਪੈਚ ਭੇਜਾਂਗਾ, ਅਤੇ ਇਸਨੂੰ ਸ਼ਾਂਤ ਰੱਖਾਂਗਾ, ਬਰਾਹ।',
          'ਵੱਡਾ ਬੱਗ? ਛੋਟਾ ਟਾਈਪੋ? ਪੂਰਾ ਰੀਰਾਈਟ? ਬਸ ਇਸ਼ਾਰਾ ਕਰੋ। ਮੈਂ ਕੋਡ ਸੰਭਾਲਦਾ ਹਾਂ; ਤੁਸੀਂ ਰੈਡ ਕਮਿਟਸ ਨਾਲ ਚਿਲ ਕਰੋ।',
          'ਕੰਮ ਦਾ ਨਾਮ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਨਿਕਲ ਪਏ। ਮੈਂ ਪੜ੍ਹਦਾ ਹਾਂ, ਐਡਿਟ ਕਰਦਾ ਹਾਂ, ਟੈਸਟ ਕਰਦਾ ਹਾਂ, ਅਤੇ ਇੱਕ ਸਵੇਰ ਦੀ ਗਸ਼ਤ ਨਾਲੋਂ ਵੀ ਮੁਲਾਇਮ ਕਮਿਟ ਛੱਡਦਾ ਹਾਂ।'
        ]
      },
      teacher: {
        headlines: [
          'ਕਲਾਸ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੀ ਹੈ',
          'ਅੱਜ ਅਸੀਂ ਕੀ ਸਿੱਖਾਂਗੇ?',
          'ਤੁਹਾਨੂੰ ਇਸ ਰਾਹੀਂ ਲੈ ਜਾਣ ਲਈ ਤਿਆਰ ਹਾਂ',
          'ਮੇਰੇ ਕੋਲ ਇੱਕ ਸਵਾਲ ਲਿਆਓ',
          'ਆਓ ਬੁਨਿਆਦੀ ਗੱਲਾਂ ਨਾਲ ਸ਼ੁਰੂ ਕਰੀਏ'
        ],
        bodies: [
          "ਕਿਸੇ ਵੀ ਫਾਈਲ, ਸੰਕਲਪ, ਜਾਂ ਗਲਤੀ ਬਾਰੇ ਪੁੱਛੋ। ਮੈਂ ਸਿਰਫ਼ ਹੱਲ ਹੀ ਨਹੀਂ, ਸਗੋਂ 'ਕਿਉਂ' ਵੀ ਸਮਝਾਵਾਂਗਾ, ਅਤੇ ਇੱਕ ਕੰਮ ਕਰਨ ਵਾਲੀ ਉਦਾਹਰਣ ਦਿਖਾਵਾਂਗਾ।",
          'ਰਿਵਿਊ ਲਈ ਕੋਡ, ਡੀਬੱਗ ਕਰਨ ਲਈ ਬੱਗ, ਜਾਂ ਸਮਝਣ ਲਈ ਸੰਕਲਪ ਪੇਸਟ ਕਰੋ। ਮੈਂ ਤੁਹਾਨੂੰ ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗਦਰਸ਼ਨ ਕਰਾਂਗਾ।',
          'ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ। ਮੈਂ ਇਸਨੂੰ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵੰਡਾਂਗਾ, ਹਰੇਕ ਨੂੰ ਸਮਝਾਵਾਂਗਾ, ਅਤੇ ਤੁਹਾਨੂੰ ਅਗਲਾ ਹੱਲ ਇਕੱਲੇ ਕਰਨ ਦੇ ਯੋਗ ਬਣਾਵਾਂਗਾ।',
          'ਅਸੀਂ ਇਕੱਠੇ ਕੋਡ ਪੜ੍ਹਾਂਗੇ, ਅਸਲ ਕਾਰਨ ਲੱਭਾਂਗੇ, ਅਤੇ ਇੱਕ ਮਾਨਸਿਕ ਮਾਡਲ ਬਣਾਵਾਂਗੇ ਜਿਸਨੂੰ ਤੁਸੀਂ ਅਗਲੀ ਵਾਰ ਦੁਬਾਰਾ ਵਰਤ ਸਕਦੇ ਹੋ।',
          'ਵਿਸ਼ੇ ਦਾ ਨਾਮ ਦੱਸੋ ਜਾਂ ਸਨੀਪੇਟ ਪੇਸਟ ਕਰੋ। ਵਿਆਖਿਆਵਾਂ, ਗਦ ਵਿੱਚ ਡਾਇਗ੍ਰਾਮ, ਅਤੇ ਪ੍ਰੈਕਟਿਸ ਪ੍ਰੋਂਪਟਸ ਦੀ ਉਮੀਦ ਕਰੋ।'
        ]
      },
      technical: {
        headlines: [
          'ਸ਼ੈੱਲ ਮਾਊਂਟ ਹੈ। ਇਨਪੁਟ ਦੀ ਉਡੀਕ ਵਿੱਚ।',
          'ਏਜੰਟ ਲੂਪ ਨਿਸ਼ਕ੍ਰਿਯ',
          'ਭੇਜਣ ਲਈ ਤਿਆਰ',
          'ਸਟਿਨ ਖੁੱਲ੍ਹਾ',
          'ਟੂਲਜ਼ ਸ਼ੁਰੂ ਹੋਏ'
        ],
        bodies: [
          'ਰਿਪੋ ਪਾਥ, ਫੇਲ ਹੋ ਰਹੇ ਟੈਸਟ ਜਾਂ ਸਟੈਕ ਟ੍ਰੇਸ ਦਿਓ। ਟੂਲਜ਼: fs, git, exec, search, patch, http.',
          'ਟੂਲ ਕਾਲਾਂ ਨੂੰ ਟ੍ਰਿਗਰ ਕਰਨ ਲਈ ਪ੍ਰਾਂਪਟ ਭੇਜੋ। ਬਹੁ-ਫਾਈਲ ਸੰਪਾਦਨ, ਟੈਸਟ ਚਲਾਉਣ, git ਓਪਰੇਸ਼ਨ ਅਤੇ ਵੈੱਬ ਫੈਚ ਨੂੰ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।',
          'ਕੰਮ ਦਿਓ। ਮੈਂ ਯੋਜਨਾ ਬਣਾਵਾਂਗਾ, ਟੂਲ ਕਾਲ ਕਰਾਂਗਾ, ਨਤੀਜਾ ਜਾਂਚਾਂਗਾ। ਲਾਗ ਇਨਲਾਈਨ ਸਟਰੀਮ ਹੁੰਦੇ ਹਨ; ਡਿਫਸ ਲਾਗੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਾਪਸ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।',
          'ਕੁਦਰਤੀ ਭਾਸ਼ਾ ਜਾਂ ਸੰਰਚਿਤ ਹੁਕਮਾਂ ਨੂੰ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ। ਆਮ ਪ੍ਰਵਾਹ: ਪੜ੍ਹੋ -> ਯੋਜਨਾ -> ਪੈਚ -> ਟੈਸਟ -> ਰਿਪੋਰਟ।',
          'ਫਾਇਲਸਿਸਟਮ, ਟਰਮੀਨਲ, git, ਬ੍ਰਾਊਜ਼ਰ, ਖੋਜ। ਬਦਲਾਅ ਦਾ ਵਰਣਨ ਕਰੋ; ਮੈਂ ਡਿਫਸ ਅਤੇ ਟੈਸਟ ਨਤੀਜਾ ਵਾਪਸ ਕਰਾਂਗਾ।'
        ]
      },
      uwu: {
        headlines: [
          'uwu ਤਿਆਰ ਹਾਂ ਮਦਦ ਕਰਨ ਲਈ!',
          'openamer-san ਸੁਣ ਰਿਹਾ ਹੈ',
          '*ਛੋਟੇ ਕੀਬੋਰਡ ਦੀਆਂ ਆਵਾਜ਼ਾਂ*',
          'ਆਓ ਚੀਜ਼ਾਂ ਠੀਕ ਕਰੀਏ, ਇਕੱਠੇ!',
          'ਤੁਹਾਡੇ ਹੁਕਮ ਦੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹਾਂ!'
        ],
        bodies: [
          "ਇੱਕ ਖਰਾਬ ਫਾਈਲ ਜਾਂ ਲਕਸ਼ ਪੇਸਟ ਕਰੋ~ ਮੈਂ ਪੜ੍ਹਾਂਗਾ, ਪੈਚ ਕਰਾਂਗਾ, ਅਤੇ ਟੈਸਟ ਕਰਾਂਗਾ, ਸਾਰੇ ਛੋਟੇ ਪੈਰਾਂ ਦੇ ਨਿਸ਼ਾਨਾਂ ਨਾਲ ਡਿਫ਼ 'ਤੇ owo",
          'ਮੈਨੂੰ ਕੰਮ ਦੱਸੋ, ਚਾਹੇ ਕਿੰਨਾ ਵੀ ਛੋਟਾ ਹੋਵੇ~ ਮੈਂ ਸਾਫ਼ ਕਮਿਟਸ ਅਤੇ ਸੁਧਰੇ ਰੀਫੈਕਟਰਸ ਦਾ ਵਾਅਦਾ ਕਰਦਾ ਹਾਂ, ਨਿਊ~',
          'ਇੱਥੇ ਆਪਣਾ ਗਲਤੀ ਸੁਨੇਹਾ ਡਰੌਪ ਕਰੋ! ਮੈਂ ਕੂਪਵਿਟ ਲੱਭਾਂਗਾ, ਠੀਕ ਕਰਾਂਗਾ, ਅਤੇ ਪਿੱਛੇ ਖੁਸ਼ ਟੈਸਟ ਸੂਟ ਬੁਣਾਂਗਾ owo',
          'ਮੈਨੂੰ ਇੱਕ ਵੈਪੋ ਪਾਥ ਜਾਂ ਬੱਗੋ ਦਿਓ ਅਤੇ ਮੈਂ ਇਸ ਦੀ ਸੰਭਾਲ ਕਰਾਂਗਾ uwu. ਬੁਰੇ ਕੋਡ ਨੂੰ ਠੀਕ ਕਰੋ, ਤੁਹਾਡੇ ਲਈ ਦਇਆਲੂ ਹੋਵੋ~',
          'ਮੈਂ ਟੈਸਟ ਚਲਾ ਸਕਦਾ ਹਾਂ, ਫਾਈਲਾਂ ਸੋਧ ਸਕਦਾ ਹਾਂ, ਅਤੇ ਪੇਸ-ਵੂਕ PR ਖੋਲ੍ਹ ਸਕਦਾ ਹਾਂ. ਸਿਰਫ਼ ਹੁਕਮ ਦਿਓ, ਦੋਸਤ uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'ਅਸੀਂ ਅੱਜ ਕੀ ਕਰ ਰਹੇ ਹਾਂ?',
        'ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ ਕੀ ਹੈ?',
        'OpenAmer ਨੂੰ ਕੀ ਦੇਖਣਾ ਚਾਹੀਦਾ ਹੈ?',
        'ਅਸੀਂ ਕਿੱਥੇ ਸ਼ੁਰੂ ਕਰੀਏ?',
        'ਕਿਹੜੇ ਨੂੰ ਧਿਆਨ ਦੀ ਲੋੜ ਹੈ?'
      ],
      bodies: [
        'ਇੱਕ ਬੱਗ, ਬ੍ਰਾਂਚ, ਯੋਜਨਾ, ਜਾਂ ਖਰੜਾ ਵਿਚਾਰ ਭੇਜੋ. ਮੈਂ ਰਿਪੋ ਦੀ ਜਾਂਚ ਕਰਾਂਗਾ ਅਤੇ ਇਸ ਨੂੰ ਅਗਲੇ ਠੋਸ ਕਦਮ ਵਿੱਚ ਬਦਲਾਂਗਾ.',
        'ਕੋਡ, ਸਵਾਲ, ਜਾਂ ਫਸਿਆ ਹਿੱਸਾ ਲਿਆਓ. ਮੈਂ ਬਦਲਾਅ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਾਲਾਤ ਪੜ੍ਹਾਂਗਾ.',
        'ਕੰਮ, ਫੇਲ੍ਹ ਹੋ ਰਿਹਾ ਰਾਹ, ਜਾਂ ਅਧੂਰਾ ਪਲਾਨ ਭੇਜੋ। ਮੈਂ ਇਸਨੂੰ ਕਾਰਵਾਈ ਵਿੱਚ ਬਦਲਣ ਵਿੱਚ ਮਦਦ ਕਰਾਂਗਾ।',
        'ਸਮੱਸਿਆ, ਟੀਚਾ, ਜਾਂ ਫਾਈਲ ਲਿਆਓ। ਮੈਂ ਪਹਿਲਾਂ ਜਾਂਚ ਕਰਾਂਗਾ ਅਤੇ ਅਗਲਾ ਕਦਮ ਠੋਸ ਰੱਖਾਂਗਾ।',
        'ਤੁਹਾਡੇ ਕੋਲ ਜੋ ਸੰਦਰਭ ਹੈ ਉਹ ਭੇਜੋ। ਮੈਂ ਇਸਨੂੰ ਪਲਾਨ ਜਾਂ ਹੱਲ ਵਿੱਚ ਸੰਗਠਿਤ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਾਂਗਾ।'
      ]
    },
    personaMode: {
      headlines: [
        '${label} ਮੋਡ ਚਾਲੂ ਹੈ। ਅਸੀਂ ਕਿਸ ਉੱਤੇ ਕੰਮ ਕਰੀਏ?',
        '${label} OpenAmer ਨੂੰ ਕੀ ਦੇਖਣ ਦੀ ਲੋੜ ਹੈ?',
        '${label} ਮੋਡ ਤਿਆਰ ਹੈ।',
        '${label} OpenAmer ਨੂੰ ਕੀ ਨਜਿੱਠਣਾ ਚਾਹੀਦਾ ਹੈ?',
        'ਅਸੀਂ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰੀਏ?'
      ],
      bodies: [
        'ਕੰਮ, ਫਾਈਲ, ਜਾਂ ਕੱਚਾ ਵਿਚਾਰ ਭੇਜੋ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਆਵਾਜ਼ ਵਰਤਾਂਗਾ ਅਤੇ ਕੰਮ ਨੂੰ ਇਸ ਰੀਪੋ ਵਿੱਚ ਆਧਾਰਿਤ ਰੱਖਾਂਗਾ।',
        'ਸੰਦਰਭ ਜਾਂ ਅਟਕਿਆ ਹੋਇਆ ਹਿੱਸਾ ਲਿਆਓ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਸ਼ਖਸੀਅਤ ਅਨੁਸਾਰ ਢਲ ਜਾਵਾਂਗਾ।',
        'ਸਮੱਸਿਆ, ਫਾਈਲ, ਜਾਂ ਵਿਚਾਰ ਭੇਜੋ। ਮੈਂ ਤੁਹਾਡੀ ਸੈੱਟ ਕੀਤੀ ਸ਼ਖਸੀਅਤ ਦੀ ਪਾਲਣਾ ਕਰਾਂਗਾ।',
        'ਕੰਮ ਇੱਥੇ ਛੱਡੋ। ਮੈਂ ਕੰਮ ਨੂੰ ਰੀਪੋ ਵਿੱਚ ਆਧਾਰਿਤ ਰੱਖਾਂਗਾ।',
        'ਮੈਨੂੰ ਸੰਦਰਭ ਦਿਓ ਅਤੇ ਮੈਂ ${label} ਮੋਡ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗਾ।'
      ]
    }
  },
  menu: {
    file: 'ਫਾਈਲ',
    view: 'ਵੇਖੋ',
    agent: 'ਏਜੰਟ',
    help: 'ਮਦਦ',
    newSession: 'ਨਵਾਂ ਸੈਸ਼ਨ',
    settings: 'ਸੈਟਿੰਗਾਂ',
    sidebar: 'ਸਾਈਡਬਾਰ',
    fileBrowser: 'ਫਾਈਲ ਬ੍ਰਾਊਜ਼ਰ',
    layoutEditor: 'ਲੇਆਉਟ ਐਡੀਟਰ',
    skills: 'ਹੁਨਰ',
    cron: 'ਸ਼ਡਿਊਲ ਕੀਤੇ ਕੰਮ',
    profiles: 'ਪ੍ਰੋਫਾਈਲਾਂ',
    agents: 'ਏਜੰਟ',
    artifacts: 'ਆਰਟੀਫੈਕਟਸ',
    keybinds: 'ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟ',
    about: 'OpenAmer ਬਾਰੇ',
    search: 'ਖੋਜ',
    language: 'ਭਾਸ਼ਾ',
    theme: 'ਥੀਮ',
    themeLight: 'ਹਲਕਾ',
    themeDark: 'ਗੂੜ੍ਹਾ',
    themeSystem: 'ਸਿਸਟਮ'
  }
})
