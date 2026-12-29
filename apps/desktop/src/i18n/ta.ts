import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ta — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ta = defineLocale({
  boot: {
    failure: {
      signInIncompleteTitle: 'உள்நுழைவு முடியவில்லை',
      signInIncompleteMessage: 'அடையாளச் சரிபார்ப்பு முடிவதற்கு முன் உள்நுழைவு சாளி மூடப்பட்டது.',
      signInFailed: 'உள்நுழைவு தோல்வியடைந்தது',
      signInToRemoteGateway: 'தொலைவழி வாயில் உள்நுழையவும்',
      identityProvider: 'உங்கள் அடையாள வழங்கி',
      title: 'OpenAmer தொடங்க முடியவில்லை',
      description:
        'பின்னணி கேட்வே இயங்கவில்லை. கீழேயுள்ள மீட்பு நடவடிக்கைகளில் ஒன்றை முயற்சிக்கவும். இங்கு உங்கள் வர்த்தகங்கள் அல்லது அமைப்புகள் நீக்கப்படுவதில்லை.',
      remoteTitle: 'ரிமோட் கேட்வேக்கு உள்நுழைவு தேவை',
      remoteDescription:
        'உங்கள் ரிமோட் கேட்வே அமர்வின் காலம் முடிந்துவிட்டது. மீண்டும் இணைக்க உள்நுழையவும். இங்கு உங்கள் வர்த்தகங்கள் அல்லது அமைப்புகள் நீக்கப்படுவதில்லை.',
      retry: 'மீண்டும் முயற்சி',
      repairInstall: 'நிறுவனத்தை மீண்டும் நிறுவு',
      useLocalGateway: 'உள்ளூரக் கேட்வேவைப் பயன்படுத்து',
      gatewaySettings: 'கேட்வே அமைப்புகள்',
      back: 'பின்செல்',
      openLogs: 'பதிவுகளைத் திற',
      repairHint: 'பழுதுபாரிப்பு நிறுவனத்தை மீண்டும் இயக்கும்; புதிய இயந்திரத்தில் இது சில நிமிடங்கள் ஆகலாம்.',
      signOutAndSignIn: 'வெளியேறு & உள்நுழை',
      remoteFailureHint:
        'கேட்வே URL-ஐயும், கேட்வே அமைப்புகளின் கீழ் உள்ள உள்நுழைவையும் சரிபார்க்கவும் அல்லது உள்ளூரக் கேட்வேவுக்கு மாறவும்.',
      hideRecentLogs: 'சமீபத்திய பதிவுகளை மறை',
      showRecentLogs: 'சமீபத்திய பதிவுகளைக் காட்டு',
      signedInTitle: 'உள்நுழைந்துள்ளது',
      signedInMessage: 'ரிமோட் கேட்வேவுடன் மீண்டும் இணைக்கப்படுகிறது…',
      remoteSignInHint: signInLabel =>
        `சேமிக்கப்பட்ட ரிமோட் பிரவுசர் அமர்விலிருந்து வெளியேறி, பின்னர் ${signInLabel} ஐத் திறக்கிறது. பண்டில் செய்யப்பட்ட பேக்எண்டிற்கு மாற லோக்கல் கேட்வேயைப் பயன்படுத்தவும்.`,
      signInWithProvider: provider => `${provider} மூலம் உள்நுழையவும்`
    },
    ready: 'OpenAmer டெஸ்க்டாப் தயாராக உள்ளது',
    steps: {
      connectingGateway: 'நேரடி டெஸ்க்டாப் கேட்வே இணைக்கப்படுகிறது',
      loadingSettings: 'OpenAmer அமைப்புகள் ஏற்றப்படுகின்றன',
      loadingSessions: 'சமீபத்திய அமர்வுகள் ஏற்றப்படுகின்றன',
      startingDesktopConnection: 'டெஸ்க்டாப் இணைப்பு தொடங்கப்படுகிறது',
      startingOpenAmerDesktop: 'OpenAmer டெஸ்க்டாப் தொடங்கப்படுகிறது…'
    },
    errors: {
      backgroundExited: 'OpenAmer பின்னணிச் செயல்முறை முடிந்தது.',
      backgroundExitedDuringStartup: 'தொடக்கத்தின்போது OpenAmer பின்னணிச் செயல்முறை முடிந்தது.',
      backendStopped: 'பின்னணி நிறுத்தப்பட்டது',
      desktopBootFailed: 'டெஸ்க்டாப் தொடங்க முடியவில்லை',
      gatewayConnectionLost: 'கேட்வேவுடனான இணைப்பு இழக்கப்பட்டது',
      gatewaySignInRequired: 'கேட்வேக்கு உள்நுழைவு தேவை',
      ipcBridgeUnavailable: 'டெஸ்க்டாப் IPC பாலம் கிடைக்கவில்லை.'
    },
    desktopBootFailedWithMessage: message => `டெஸ்க்டாப் பூட் தோல்வியுற்றது: ${message}`
  },
  notifications: {
    region: 'அறிவிப்புகள்',
    hide: 'மறைக்க',
    show: 'காட்டு',
    clearAll: 'அனைத்தையும் அழி',
    dismiss: 'அறிவிப்பை நிராகரி',
    details: 'விவரங்கள்',
    copyDetail: 'விவரத்தை நகலெடு',
    copyDetailFailed: 'அறிவிப்பு விவரத்தை நகலெடுக்க முடியவில்லை',
    backendOutOfDateTitle: 'பின்புறம் காலமுறைக்குரியது',
    backendOutOfDateMessage:
      'உங்கள் OpenAmer பின்புறம் இந்த டெஸ்க்டாப் பதிப்பைவிடப் பழையது; சரியாகச் செயல்படாமல் இருக்கலாம். இரண்டையும் பொருத்த பொருத்தத்திற்கு புதுப்பிடுங்கள்.',
    installMethodUnsupportedTitle: 'ஆதரிக்கப்படாத நிறுவன முறை',
    updateOpenAmer: 'OpenAmer-ஐப் புதுப்பி',
    updateReadyTitle: 'புதுப்பாண்வு தயார்',
    seeWhatsNew: 'புதியவை என்ன என்பதைப் பாருங்கள்',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT-க்கு ELEVENLABS_API_KEY தேவை.',
      elevenLabsRejectedKey: 'ElevenLabs API விசையை நிராகரித்தது (401).',
      gatewayAuthFailed: 'வாயில் அடையாளச் சரிபார்ப்பு தோல்வியடைந்தது — உங்கள் API_SERVER_KEY-ஐச் சரிபார்க்கவும்.',
      methodNotAllowed:
        'டெஸ்க்டாப் பின்புறம் அந்தக் கோரிக்கையை நிராகரித்தது (405 Method Not Allowed). OpenAmer Desktop-ஐ மீண்டும் தொடங்க முயற்சிக்கவும்.',
      microphonePermission: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது.',
      openaiRejectedApiKey: 'OpenAI API விசையை நிராகரித்தது.',
      openaiTtsNeedsKey: 'OpenAI TTS-க்கு VOICE_TOOLS_OPENAI_KEY அல்லது OPENAI_API_KEY தேவை.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API கீயை நிராகரித்தது (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'குரல் முறையைப் பயன்படுத்த பேச்சு எழுத்தாக்கத்தை அமைக்கவும்.',
      couldNotStartSession: 'குரல் அமர்வைத் தொடங்க முடியவில்லை',
      microphoneAccessDenied: 'மைக்ரோஃபோன் அணுகல் மறுக்கப்பட்டது.',
      microphoneConstraintsUnsupported: 'இந்தச் சாதனம் மைக்ரோஃபோன் கட்டுப்பாடுகளை ஆதரிக்கவில்லை.',
      microphoneFailed: 'மைக்ரோஃபோன் தோல்வியடைந்தது',
      microphoneInUse: 'மைக்ரோஃபோன் ஏற்கனவே மற்றொரு பயன்பாட்டில் பயன்படுத்தப்படுகிறது.',
      microphonePermissionDenied: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது.',
      microphoneStartFailed: 'மைக்ரோஃபோன் பதிவைத் தொடங்க முடியவில்லை.',
      microphoneUnsupported: 'இந்த ரUNTIME மைக்ரோஃபோன் பதிவை ஆதரிக்கவில்லை.',
      noMicrophone: 'மைக்ரோஃபோன் எதுவும் கிடைக்கவில்லை.',
      noSpeechDetected: 'பேச்சு எதுவும் கண்டறியப்படவில்லை',
      playbackFailed: 'குரல் ப playback தோல்வியடைந்தது',
      recordingFailed: 'குரல் பதிவு தோல்வியடைந்தது',
      transcriptionFailed: 'குரல் பெயர்ப்பு தோல்வியடைந்தது',
      transcriptionUnavailable: 'குரல் உரைமாற்றம் இன்னும் கிடைக்கவில்லை.',
      tryRecordingAgain: 'மீண்டும் பதிவு செய்ய முயற்சிக்கவும்.',
      unavailable: 'குரல் கிடைக்கவில்லை'
    },
    more: count => `மேலும் ${count} ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} புதிய மாற்றம்${count === 1 ? '' : 's'} உள்ளது.`,
    native: {
      approvalTitle: 'ஒப்புதல் தேவை',
      approveAction: 'அனுமதி',
      rejectAction: 'நிராகரி',
      inputTitle: 'உள்ளீடு தேவை',
      inputBody: 'OpenAmer உங்கள் பதிலுக்காக காத்திருக்கிறது.',
      turnDoneTitle: 'OpenAmer முடிந்தது',
      turnDoneBody: 'பதில் தயாராக உள்ளது.',
      turnErrorTitle: 'சுற்று தோல்வியடைந்தது',
      backgroundDoneTitle: 'பின்னணி பணி முடிந்தது',
      backgroundFailedTitle: 'பின்னணி பணி தோல்வியடைந்தது',
      creditsTitle: 'கிரெடிட்கள்'
    }
  },
  fileMenu: {
    revealFileManager: 'உள்ளடக்கும் கோப்புறையைத் திற',
    revealInSidebar: 'கோப்பு மரத்தில் காட்டு',
    copyPath: 'பாதையை நகலெடு',
    copyRelativePath: 'ஒப்பீட்டுப் பாதையை நகலெடு',
    rename: 'பெயரை மாற்று…',
    delete: 'நீக்கு',
    renameTitle: 'பெயரை மாற்று',
    renameLabel: 'புதிய பெயர்',
    deleteBody: 'அது குப்பைக்கு நகர்த்தப்படும் — அங்கிருந்து அதை மீட்டெடுக்கலாம்.',
    pathCopied: 'பாதை நகலெடுக்கப்பட்டது',
    revealFinder: 'Finder-இல் காட்டு',
    revealExplorer: 'File Explorer-இல் காட்டு',
    deleteTitle: name => `${name} ஐ நீக்க வேண்டுமா?`
  },
  keybinds: {
    actions: {
      'composer.help': 'விரைவு உதவி',
      'composer.history': 'சுழற்சி பாப்ஓவர் / வரலாறு',
      'composer.cancel': 'பாப்ஓவரை மூடு · இயக்கத்தை ரத்து',
      'keybinds.openPanel': 'விசைப்பலகை குறுக்குவழிகளைத் திற',
      'nav.commandPalette': 'கட்டளைத் தட்டைத் திற',
      'nav.commandCenter': 'கட்டளை மையத்தைத் திற',
      'nav.settings': 'அமைப்புகளைத் திற',
      'nav.profiles': 'சுயவிவரங்களைத் திற',
      'nav.skills': 'திறன்களைத் திற',
      'nav.messaging': 'செய்தியிடலைத் திற',
      'nav.artifacts': 'கலைப்பொருட்களைத் திற',
      'nav.cron': 'திட்டமிட்ட பணிகளைத் திற',
      'nav.agents': 'முகவர்களைத் திற',
      'session.new': 'புதிய அமர்வு',
      'session.newTab': 'புதிய அமர்வு தாவல்',
      'session.newWindow': 'புதிய சாளரம்',
      'session.next': 'அடுத்த அமர்வு',
      'session.prev': 'முந்தைய அமர்வு',
      'session.slot.1': 'சமீபத்திய அமர்வு 1க்கு மாறு',
      'session.slot.2': 'சமீபத்திய அமர்வு 2க்கு மாறு',
      'session.slot.3': 'சமீபத்திய அமர்வு 3க்கு மாறு',
      'session.slot.4': 'சமீபத்திய அமர்வு 4க்கு மாறு',
      'session.slot.5': 'சமீபத்திய அமர்வு 5க்கு மாறு',
      'session.slot.6': 'சமீபத்திய அமர்வு 6க்கு மாறு',
      'session.slot.7': 'சமீபத்திய அமர்வு 7க்கு மாறு',
      'session.slot.8': 'சமீபத்திய அமர்வு 8க்கு மாறு',
      'session.slot.9': 'சமீபத்திய அமர்வு 9க்கு மாறு',
      'session.focusSearch': 'அமர்வுகளைத் தேடு',
      'session.togglePin': 'தற்போதைய அமர்வைப் பின் / பின் நீக்கு',
      'workspace.newWorktree': 'புதிய வேலைமரம்',
      'composer.focus': 'எழுத்துப் பகுதியில் கவனம்',
      'composer.modelPicker': 'மாதிரி தேர்வியைத் திற',
      'composer.voice': 'குரல் உரையாடலைத் தொடங்கு / நிறுத்து',
      'view.toggleSidebar': 'அமர்வுகள் பக்கப்பட்டியை மாற்று',
      'view.toggleRightSidebar': 'கோப்பு உலாவியை மாற்று',
      'view.toggleReview': 'மதிப்பாய்வு பலகத்தை மாற்று',
      'view.showFiles': 'கோப்பு உலாவியைக் காட்டு',
      'view.showTerminal': 'முனையத்தை நிலைமாற்று',
      'view.newTerminal': 'புதிய முனையம்',
      'view.nextTerminal': 'அடுத்த முனையம்',
      'view.prevTerminal': 'முந்தைய முனையம்',
      'view.closeTerminal': 'முனையத்தை மூடு',
      'view.terminalSelection': 'முனையத் தேர்வை கம்போசருக்கு அனுப்பு',
      'view.closeTab': 'தாவலை மூடு',
      'view.reopenTab': 'மூடிய தாவலை மீண்டும் திற',
      'view.flipPanes': 'பக்கப்பட்டி பக்கங்களை மாற்று',
      'appearance.toggleMode': 'ஒளி / இருள் நிலைமாற்று',
      'profile.default': 'இயல்புநிலை சுயவிவரத்திற்கு மாறு',
      'profile.switch.1': 'சுயவிவரம் 1க்கு மாறு',
      'profile.switch.2': 'சுயவிவரம் 2க்கு மாறு',
      'profile.switch.3': 'சுயவிவரம் 3க்கு மாறு',
      'profile.switch.4': 'சுயவிவரம் 4க்கு மாறு',
      'profile.switch.5': 'சுயவிவரம் 5க்கு மாறு',
      'profile.switch.6': 'சுயவிவரம் 6க்கு மாறு',
      'profile.switch.7': 'சுயவிவரம் 7க்கு மாறு',
      'profile.switch.8': 'சுயவிவரம் 8க்கு மாறு',
      'profile.switch.9': 'சுயவிவரம் 9க்கு மாறு',
      'profile.switch.10': 'சுயவிவரம் 10க்கு மாறு',
      'profile.switch.11': 'சுயவிவரம் 11க்கு மாறு',
      'profile.switch.12': 'சுயவிவரம் 12க்கு மாறு',
      'profile.switch.13': 'சுயவிவரம் 13க்கு மாறு',
      'profile.switch.14': 'சுயவிவரம் 14க்கு மாறு',
      'profile.switch.15': 'சுயவிவரம் 15க்கு மாறு',
      'profile.switch.16': 'சுயவிவரம் 16க்கு மாறு',
      'profile.switch.17': 'சுயவிவரம் 17க்கு மாறு',
      'profile.switch.18': 'சுயவிவரம் 18க்கு மாறு',
      'profile.next': 'அடுத்த சுயவிவரம்',
      'profile.prev': 'முந்தைய சுயவிவரம்',
      'profile.toggleAll': 'அனைத்து சுயவிவரங்கள் காட்சியை மாற்று',
      'profile.create': 'சுயவிவரம் உருவாக்கு',
      'composer.send': 'செய்தி அனுப்பு',
      'composer.newline': 'புதிய வரி செருகு',
      'composer.steer': 'இயங்கும் சுற்றை வழிநடத்து',
      'composer.queue': 'செய்தியை வரிசைப்படுத்து',
      'composer.sendQueued': 'அடுத்த வரிசைச் சுற்றை அனுப்பு',
      'composer.mention': 'கோப்புகள், கோப்புறைகள், URLகளைக் குறிப்பிடு',
      'composer.slash': 'ஸ்லாஷ் கட்டளைத் தட்டு'
    },
    title: 'விசைப்பலகைக் குறுக்குவழிகள்',
    subtitle: open => `மறுபடியும் இணைக்க ஷார்ட்கட்டை கிளிக் செய்யவும் · ${open} இந்த பேனலை மீண்டும் திறக்கும்.`,
    search: 'குறுக்குவழிகளைத் தேடு…',
    rebind: 'மறுபிணை',
    reset: 'இயல்புநிலைக்கு மீட்டமை',
    resetAll: 'அனைத்தையும் மீட்டமை',
    pressKey: 'ஒரு விசையை அழுத்து…',
    set: 'அமை',
    conflictWith: label => `“${label}” என்பதற்கும் இணைக்கப்பட்டுள்ளது`,
    categories: {
      composer: 'எழுதுபெட்டி',
      profiles: 'சுயவிவரங்கள்',
      session: 'அமர்வு',
      navigation: 'வழிசெலுத்தல்',
      view: 'காட்சி'
    }
  },
  language: {
    label: 'மொழி',
    description: 'டெஸ்க்டாப் இடைமுகத்திற்கான மொழியைத் தேர்ந்தெடுக்கவும்.',
    saving: 'மொழி சேமிக்கப்படுகிறது…',
    saveError: 'மொழி புதுப்பிப்பு தோல்வியடைந்தது',
    switchTo: 'மொழியை மாற்று',
    searchPlaceholder: 'மொழிகளைத் தேடு…',
    noResults: 'மொழிகள் எதுவும் கிடைக்கவில்லை'
  },
  settings: {
    closeSettings: 'அமைப்புகளை மூடு',
    exportConfig: 'கட்டமைப்பை ஏற்றுமதி',
    importConfig: 'கட்டமைப்பை இறக்குமதி',
    resetToDefaults: 'இயல்பு அமைப்புகளுக்கு மீட்டமை',
    resetConfirm: 'அனைத்து அமைப்புகளையும் OpenAmer இயல்புகளுக்கு மீட்டமையா?',
    exportFailed: 'ஏற்றுமதி தோல்வியடைந்தது',
    resetFailed: 'மீட்டமைப்பு தோல்வியடைந்தது',
    nav: {
      providers: 'வழங்குவர்கள்',
      providerAccounts: 'கணக்குகள்',
      providerApiKeys: 'API விசைகள்',
      providerCustomEndpoints: 'தனிப்பயன் இறுதிப்புள்ளிகள்',
      gateway: 'கேட்வே',
      apiKeys: 'கருவிகள் & விசைகள்',
      keybinds: 'விசைப்பல் துணுக்குகள்',
      keysTools: 'கருவிகள்',
      keysSettings: 'அமைப்புகள்',
      archivedChats: 'காப்பிடப்பட்ட செய்திகள்',
      about: 'பற்றி',
      billing: 'கட்டணம்',
      notifications: 'அறிவிப்புகள்',
      plugins: 'செplug-inகள்',
      mcp: 'MCP',
      groups: {
        chat: 'அரட்டை & பதில்கள்',
        connect: 'அணுகல் & விசைகள்',
        behavior: 'நடத்தை',
        surface: 'இடைமுகம்',
        system: 'அமைப்பு'
      },
      appearanceViews: {
        display: 'காட்சி',
        language: 'மொழி',
        pet: 'துணை',
        theme: 'தீம்'
      },
      modelViews: {
        main: 'முதன்மை மாதிரி',
        fallback: 'காப்பு மாதிரிகள்',
        auxiliary: 'துணை மாதிரிகள்',
        subagents: 'துணை முகவர்கள்',
        moa: 'முகவர்களின் கலவை'
      }
    },
    plugins: {
      title: 'டெஸ்க்டாப் செplug-inகள்',
      blurb:
        'இந்தச் செயலிக்கு ஏற்றப்பட்ட UI நீட்சிகள் — பில்டுடன் இணைக்கப்பட்டவை அல்லது desktop-plugins கோப்புறையில் வைக்கப்பட்டவை (OpenAmer எழுதுபவை உட்பட). செயலிழக்கும்போது அந்த plug-in உடனடியாக அகற்றப்பட்டு, மறுதொடர்களிலும் இதுவே இருக்கும்.',
      openFolder: 'செplug-in கோப்புறையைத் திற',
      rescan: 'மீண்டும் ஆய்கு',
      reveal: 'கோப்பு மேலாணியில் காட்டு',
      enable: 'இயக்கு',
      disable: 'செயலிழக்கு',
      failed: 'தோல்வியடைந்தது',
      empty: 'இன்னும் டெஸ்க்டாப் செலுகள் நிறுவப்படவில்லை.',
      kinds: {
        bundled: 'பொருந்தப்பட்டது',
        disk: 'வெற்றிடத்தில் உள்ளது',
        runtime: 'இயக்க நேரம்'
      },
      count: n => `${n} நிறுவப்பட்டது`,
      manage: 'ஏஜென்ட் செருகுநிரல்களை நிர்வகிக்கவும்'
    },
    notifications: {
      title: 'அறிவிப்புகள்',
      intro:
        'உள்ளப் பயன்பாட்டு செய்திகளிலிருந்து தனிப்பட்ட, இயற்கையான டெஸ்க்டாப் அறிவிப்புகள். இவை சாதனத்திற்குரியவை — ஒவ்வொரு கணினியும் தனது அமைப்புகளைத் தனித்து வைத்திருக்கும்.',
      enableAll: 'அறிவிப்புகளை இயக்கு',
      enableAllDesc: 'முதன்மை நிலைமாற்றி. அனைத்து அறிவிப்புகளையும் நிச்சூக்க இதை முறக்கவும்.',
      focusedHint: 'OpenAmer பின்னணியில் இருக்கும்போதே முடிவு அறிவிப்புகள் வழங்கப்படும்.',
      kinds: {
        approval: {
          label: 'ஒப்புதல் தேவை',
          description: 'ஒரு கட்டளைய ஒப்புதல் அல்லது நிராகரிப்பதற்காகக் காத்திருக்கிறது.'
        },
        input: {
          label: 'உள்ளீடு தேவை',
          description: 'OpenAmer ஒரு கேள்வியைக் கேட்டுள்ளது அல்லது கடவுச்சொல் அல்லது ரகசியத்தைத் தேவைப்படுகிறது.'
        },
        turnDone: {
          label: 'பதில் தயார்',
          description: 'OpenAmer பின்னணியில் இருக்கும்போது ஒரு சுற்று முடிந்தது.'
        },
        turnError: {
          label: 'சுற்று தோல்வியடைந்தது',
          description: 'ஒரு சுற்று பிழையுடன் முடிந்தது.'
        },
        backgroundDone: {
          label: 'பின்னணிப் பணி முடிந்தது',
          description: 'பின்னணியில் இயக்கப்பட்ட முனைக்கட்டளை முடிந்தது.'
        },
        credits: {
          label: 'கிரெடிட் அறிவிப்புகள்',
          description: 'கிரெடிட் அணுகல் இடமூற்றப்பட்டது அல்லது மீட்டமைக்கப்பட்டது.'
        }
      },
      test: 'சோதனை அறிவிப்பு அனுப்பு',
      testTitle: 'OpenAmer',
      testBody: 'அறிவிப்புகள் சரியாகச் செயல்படுகின்றன.',
      testSent:
        'சோதனை அனுப்பப்பட்டது. எதுவும் தெரியவில்லைந்தால், உங்கள் OS அறிவிப்பு அனுமதிகளையும் Focus/Do Not Disturb அமைப்புகளையும் சரிபார்க்கவும்.',
      testUnsupported: 'இந்தக் கணினி இயற்கையான அறிவிப்புகளை ஆதரிக்கவில்லை.',
      completionSoundTitle: 'முடிவுச் சத்தம்',
      completionSoundDesc:
        'ஒரு முக்கியச் சுற்று முடியும்போது இது இயக்கப்படும். ஒரு முன்னமைவைத் தேர்ந்தெடுத்து இங்கு முன்னோட்டம் செய்யவும்.',
      completionSoundPreview: 'முன்னோட்டம்'
    },
    sections: {
      model: 'மாதிரி',
      chat: 'உரையாடல்',
      appearance: 'தோற்றம்',
      workspace: 'பணியிடம்',
      safety: 'பாதுகாப்பு',
      memory: 'நினைவு & சூழல்',
      voice: 'குரல்',
      advanced: 'மேம்பட்டமான'
    },
    searchPlaceholder: {
      about: 'OpenAmer Desktop பற்றி',
      config: 'அமைப்புகளைத் தேடு...',
      gateway: 'Gateway இணைப்பு...',
      keys: 'API விசைகளைத் தேடு...',
      mcp: 'MCP சர்வர்களைத் தேடு...',
      sessions: 'ச|archive செய்யப்பட்ட அமர்வுகளைத் தேடு...'
    },
    modeOptions: {
      light: {
        label: 'ஒளி',
        description: 'ஒளியுள்ள டெஸ்க்டாப் மேற்பரப்புகள்'
      },
      dark: {
        label: 'இருள்',
        description: 'குறைந்த கதிர்வுடைய வேலைப்பளம்'
      },
      system: {
        label: 'கணினி',
        description: 'OS தோற்றத்தைப் பின்பற்று'
      }
    },
    appearance: {
      title: 'தோற்றம்',
      intro:
        'இவை டெஸ்க்டாப் மட்டுமான காட்சி விருப்பங்கள். பயன்முறை ஒளித்தன்மையைக் கட்டுப்படுத்துகிறது; தீம் விருப்பத்தின் விபர நிறவரிசையையும் சாட்டின் பின்னணி வடிவமையையும் கட்டுப்படுத்துகிறது.',
      colorMode: 'நிற முறை',
      colorModeDesc: 'ஒரு நிலையான முறையைத் தேர்வு செய் அல்லது OpenAmer உங்கள் கணினியின் அமைப்பைப் பின்பற்றச் செய்.',
      toolViewTitle: 'கருவி அழைப்புக் காட்சி',
      toolViewDesc:
        'செயல்முறை முறை அசல் கருவிப் பொருட்களை மறைக்கும்; தொழில்நுட்ப முறை முழு உள்ளீடு/வெளியீட்டைக் காட்டும்.',
      uiScaleTitle: 'UI அளவு',
      translucencyTitle: 'சாளி ந Translucency',
      translucencyDesc: 'சாளியின் முழுவதும் உங்கள் டெஸ்க்டாபைப் பார்க்கலாம். macOS மற்றும் Windows மட்டும்.',
      backdropTitle: 'சாட்டின் பின்னணி',
      backdropDesc: 'உரையாடலுக்குப் பின்னால் உள்ள மங்கலமான சிலைப் படம்.',
      embedsTitle: 'உட்செருகல்கள்',
      embedsDesc:
        'மூன்றாம் தரப்பு தளங்களிலிருந்து (YouTube, X, …) செறிவான முன்னோட்டங்கள் ஏற்றப்படும். கேட்டு ஒவ்வொன்றையும் அனுமதிக்கும் வரை placeholder காட்டும்; எப்போதும் அவற்றைத் தானியாக ஏற்றும்; மூடு வழக்கமான இணைப்புகளையே வைத்திருக்கும்.',
      embedsAsk: 'கேட்டு',
      embedsAlways: 'எப்போதும்',
      embedsOff: 'மூடு',
      product: 'செயல்முறை',
      productDesc: 'சுருக்கமான சுருக்கங்களுடன் பயன்படுத்த எளிமையான கருவிச் செயல்பாடு.',
      technical: 'தொழில்நுட்ப',
      technicalDesc: 'அசல் கருவி விதிகள்/முடிவுகள் மற்றும் குறைந்த மட்ட விவரங்களைச் சேர்க்கும்.',
      themeTitle: 'தீம்',
      themeDesc: 'டெஸ்க்டாப் நிறவரிசைகள் மட்டும். தேர்ந்தெடுக்கப்பட்ட முறை அவற்றின் மேல் பயன்படுத்தப்படும்.',
      installTitle: 'VS Code-இலிருந்து நிறுவி',
      installDesc:
        'ஒரு Marketplace விதிவிருத்தி id-ஐ (எ.கா. dracula-theme.theme-dracula) ஒட்டி, அதன் நிறத் தீமை டெஸ்க்டாப் நிறவரிசையாக மாற்றுங்கள்.',
      installButton: 'நிறுவி',
      installing: 'நிறுவிக்கிறது…',
      installError: 'அந்தத் தீமை நிறுவ முடியவில்லை.',
      removeTheme: 'தீமை நீக்கு',
      importedBadge: 'இறக்குமதி செய்யப்பட்டது',
      pet: {
        title: 'செல்லப்பெரி',
        intro:
          'ஆப் மீது மிதவை மேலே மிதவை நகரும் விலங்கு வடிவத்தைப் பதிவிசெய்யவும் — கருவிகள் செயல்படும்போது ஓடும், வெற்றியில் மகிந்து, பிழைகளில் வருத்தப்படும்.',
        restartHint:
          'விலங்குகளுக்கு விரைவாக மீண்டும் தொடங்க வேண்டும் — இந்த அமைப்பு சேர்க்கப்படுவதற்கு முன் பயன்பாடு தொடங்கப்பட்டது. OpenAmer-ஐ மூடி மீண்டும் திறந்து, பின்னர் மீண்டும் இங்கே வரவும்.',
        on: 'இயக்கு',
        off: 'நிறுத்து',
        scaleTitle: 'அளவு',
        scaleDesc: 'மிதவை விலங்கின் அளவை மாற்றவும். இது எல்லா இடங்களிலும் உடனே பொருந்தும்.',
        roamTitle: 'சுத்தலாகச் செல்லு',
        roamDesc: 'விலங்கு செயலற்ற நிலையில் தனியாகச் சாளத்தில் சுற்றிப் பார்க்க அனுமதிக்கவும்.',
        chooseTitle: 'விலங்கைத் தேர்ந்தெடுக்கவும்',
        chooseDesc: 'ஒன்றைத் தேர்ந்தெடுப்பது அதை நிறுவித்து (தேவைப்பட்டால்) செயல்படுத்தும்.',
        searchPlaceholder: 'விலங்குகளைத் தேடவும்…',
        unreachable: 'பெட்டெக்ஸ் கேலரியை அணுக முடியவில்லை. இணைப்பைச் சரிபார்த்து, இந்தப் பக்கத்தை மீண்டும் திறக்கவும்.',
        installedTag: 'நிறுவப்பட்டது',
        generatedTag: 'உருவாக்கப்பட்டது',
        deleteBody: 'இது விலங்கை நிரந்தரமாக நீக்கும் — மீண்டும் நிறுவ முடியாது.',
        deleteConfirm: 'நீக்கு',
        renameTitle: 'விலங்கின் பெயரை மாற்று',
        renamePlaceholder: 'விலங்குக்குப் பெயர் இடவும்',
        renameSave: 'சேமி',
        noneAvailable: 'இப்போது இயக்கக்கூடிய விலங்குகள் எதுவும் இல்லை.',
        turnOnFailed: 'விலங்கை இயக்க முடியவில்லை.',
        turnOffFailed: 'விலங்கை நிறுத்த முடியவில்லை.',
        noMatch: query => `"${query}" உடன் பொருந்தும் செல்லப்பிராணிகள் இல்லை.`,
        countCapped: (cap, total) => `காட்டுகிறது ${cap} / ${total} — தெரிவுபடுத்தத் தட்டச்சு செய்யவும்.`,
        count: n => `${n} செல்லப்பிராணி${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} ஐ நிறுக்கு நீக்கம் செய்`,
        delete: name => `${name} ஐ நீக்கு`,
        deleteTitle: name => `${name} ஐ நீக்க வேண்டுமா?`,
        rename: name => `${name} ஐ பெயர் மாற்றம் செய்`,
        exportPet: name => `${name} ஐ ஏற்றுமதி செய்`,
        adoptFailed: slug => `${slug} ஐ ஏற்றுக்கொள்ள முடியவில்லை`,
        uninstallFailed: slug => `${slug} ஐ நிறுக்கு நீக்கம் செய்ய முடியவில்லை`,
        renameFailed: slug => `${slug} ஐ பெயர் மாற்றம் செய்ய முடியவில்லை`,
        exportFailed: slug => `${slug} ஐ ஏற்றுமதி செய்ய முடியவில்லை`
      },
      uiScaleDesc: (percent: number) =>
        `ஆப் முழுவதும் உள்ள உரை மற்றும் கட்டுப்பாடுகளை அளவிடுகிறது. Cmd/Ctrl உடன் +, - மற்றும் 0-வும் வேலை செய்யும். தற்போது: ${percent}%.`,
      embedsReset: (count: number) => `மீட்டமை ${count} அனுமதிக்கப்பட்டது ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile =>
        `${profile} புரொஃபைலுக்காக சேமிக்கப்பட்டது — ஒவ்வொரு புரொஃபைலும் அதன் சொந்த தீம்களை வைத்திருக்கும்.`,
      installPlaceholder: 'வெளியீட்டாளர்.நீட்சி',
      installed: name => `“${name}” நிறுவப்பட்டது.`,
      themeDescriptions: {
        cyberpunk: 'கருப்பில் நியான் பச்சை — மேட்ரிக்ஸ் முனையம்',
        ember: 'சூடான கருஞ்சிவப்பு மற்றும் வெண்கலம் — ஃபோர்ஜ் உணர்வு',
        midnight: 'குளிர்ந்த வண்ணச் சாயல்களுடன் அடர் நீல-ஊதா',
        mono: 'தூய சாம்பல் நிறம் — எளிமையானது மற்றும் கவனம்',
        openamer: 'OpenAmer நீல வண்ணச் சாயல்களுடன் கண்ணாடி போன்ற நடுநிலை நிறங்கள்',
        'openamer-2026': 'நடுநிலை சாம்பல்கள், கிட்டிய கருப்பு செயல்கள், பில் கம்போசர் — 2026 தரநிலைம்',
        slate: 'குளிர் ஸ்லேட் நீலம் — செறிவான டெவலப்பர் தீம்',
        'openamer-2027': 'அடுக்கு காகித கேன்வாஸ், ஒப்சிடியன் கருமை, ஒரு நீல சமிக்ஞை — 2027 தரநிலை'
      },
      themeSearchPlaceholder: 'உங்கள் தீம்கள் அல்லது VS Code Marketplace… ஐத் தேடுங்கள்',
      themeMarketplaceTag: 'VS Code Marketplace இலிருந்து'
    },
    about: {
      heading: 'OpenAmer டெஸ்க்டாப்',
      versionUnavailable: 'பதிப்பு கிடைக்கவில்லை',
      updates: 'புதுப்பிப்புகள்',
      checkNow: 'இப்போது சரிபார்க்கவும்',
      checking: 'சரிபார்க்கப்படுகிறது…',
      seeWhatsNew: 'புதியவை என்ன என்பதைப் பார்க்கவும்',
      updateNow: 'இப்போது புதுப்பி',
      releaseNotes: 'வெளியீட்டுக் குறிப்புகள்',
      onLatest: 'நீங்கள் சமீபத்திய பதிப்பைப் பயன்படுத்துகிறீர்கள்.',
      installing: 'ஒரு புதுப்பிப்பு தற்போது நிறுவப்படுகிறது.',
      cantUpdate: 'இந்த பதிப்பு பயன்பாட்டினுள் இருந்து தானாகப் புதுப்பிக்க முடியாது.',
      cantReach: 'புதுப்பிப்பு சேவையை அணுக முடியவில்லை.',
      tapCheck: 'புதுப்பிப்புகளைத் தேட "இப்போது சரிபார்க்கவும்" என்பதைத் தட்டவும்.',
      justNowSuffix: '· இப்போதுதான்',
      automaticUpdates: 'தானியான புதுப்பிப்புகள்',
      automaticUpdatesDesc:
        'OpenAmer பின்னணியில் தானியாகப் புதுப்பிப்புகளைச் சரிபார்த்து, ஒன்று தயாராகும்போது உங்களுக்குத் தெரிவிக்கும்.',
      never: 'எப்போதும் இல்லை',
      justNow: 'இப்போதுதான்',
      version: value => `பதிப்பு ${value}`,
      updateReady: count => `புதிய புதுப்பிப்பு தயார் (${count} மாற்றம்${count === 1 ? '' : 's'} சேர்க்கப்பட்டுள்ளது).`,
      lastChecked: age => `கடைசியாக சரிபார்க்கப்பட்டது ${age}`,
      branchCommit: (branch, commit) => `கிளை ${branch} · கமிட் ${commit}`,
      minAgo: count => `${count} நிமிடங்களுக்கு முன்`,
      hoursAgo: count => `${count} மணிநேரங்களுக்கு முன்`,
      daysAgo: count => `${count} நாட்களுக்கு முன்`
    },
    gateway: {
      modeTitle: 'இணைப்பு முறை',
      localTitle: 'உள்ளூர் கேட்வி',
      localDesc:
        'localhost-இல் தனியான OpenAmer பின்னணியைத் தொடங்குங்கள். இது இயல்பான அமைப்பாகும், இணைப்பிலி வேலை செய்கிறது.',
      inheritTitle: 'வழக்கமான கேட்வியைப் பயன்படுத்து',
      inheritDesc: 'இந்தச் சுயவடிவத்தின் மாற்றத்தை நீக்கி, வழக்கமான இணைப்பைப் பயன்படுத்துங்கள்.',
      remoteTitle: 'தொலைநிலை கேட்வி',
      remoteDesc: 'இந்த டெஸ்க்டாப் ஷெலைத் தொலைநிலை OpenAmer பின்னணியுடன் இணைக்குங்கள்.',
      remoteAuthHint:
        'ஹோஸ்ட் செய்யப்பட்ட கேட்விகள் OAuth அல்லது பயனரின் பெயர், கடவுச்சொல்லைப் பயன்படுத்தும்; சுய-ஹோஸ்ட் செய்யப்பட்டவை அமர்வு டோக்கனைப் பயன்படுத்தலாம்.',
      cloudDesc:
        'OpenAmer Cloud-இல் ஒருமுறை உள்நுழைந்து, உங்கள் கணக்கின் ஏஜென்ட்களைத் தேர்ந்தெடுக்குங்கள் — URL-ஐpaste செய்ய வேண்டியதில்லை.',
      cloudSignIn: 'OpenAmer Cloud-இல் உள்நுழைக',
      cloudSignedIn: 'OpenAmer Cloud-இல் உள்நுழைந்துள்ளீர்கள்',
      cloudNeedsSignIn: 'உங்கள் கணக்கின் ஏஜென்ட்களைக் கண்டறிய, OpenAmer Cloud-இல் உள்நுழைக.',
      cloudSignedInDesc:
        'நீங்கள் உள்நுழைந்துள்ளீர்கள். கீழே ஒரு ஏஜென்டைத் தேர்ந்தெடுக்குங்கள்; அமர்வு தானாகப் புதுப்பிக்கப்படும்.',
      cloudAgentsTitle: 'உங்கள் ஏஜென்ட்கள்',
      cloudOrgPickerTitle: 'ஒரு அமைப்பைத் தேர்ந்தெடுக்குங்கள்',
      cloudOrgSelect: 'தேர்ந்தெடு',
      cloudOrgChange: 'அமைப்பை மாற்று',
      cloudLoadingAgents: 'உங்கள் ஏஜென்ட்கள் ஏற்றப்படுகின்றன…',
      cloudNoAgents: {
        before: 'இந்தக் கணக்கில் ஏஜென்ட்கள் எதுவும் கிடைக்கவில்லை.',
        linkText: 'OpenAmer போர்டலில் ஒன்றை உருவாக்குங்கள்',
        after: ', பின்னர் புதுப்பித்து.'
      },
      cloudRefresh: 'புதுப்பி',
      cloudConnect: 'இணை',
      cloudConnecting: 'இணைக்கப்படுகிறது…',
      cloudDiscoverFailed: 'உங்கள் OpenAmer Cloud ஏஜென்ட்களை ஏற்ற முடியவில்லை',
      cloudConnectFailed: 'அந்த ஏஜென்டுடன் இணைக்க முடியவில்லை',
      cloudSignInFailed: 'OpenAmer Cloud உள்நுழைவு தோல்வியடைந்தது',
      cloudSignedOutTitle: 'OpenAmer Cloud-இலிருந்து வெளியேறியீர்கள்',
      cloudSignedOutMessage: 'OpenAmer Cloud அமர்வு அழிக்கப்பட்டது.',
      cloudConnectedTitle: 'இணைக்கப்பட்டது',
      cloudConnectedPill: 'இணைக்கப்பட்டது',
      cloudAgentProvisioning: 'வழங்கப்படுகிறது…',
      remoteUrlTitle: 'தொலைநிலை URL',
      remoteUrlDesc:
        'தொலைநிலை டாஷ்போர்டு பின்னணிக்கான Base URL. பாதை முன்னொடிகள் ஆதரிக்கப்படுகின்றன, எடுத்துக்காட்டாக /openamer.',
      probing: 'இந்தக் கேட்வி எவ்வாறு அங்கீகரிக்கிறது என்பது சரிபார்க்கப்படுகிறது…',
      probeError:
        'இந்தக் கேட்வியை இன்னும் அடைய முடியவில்லை. URL-ஐச் சரிபார்க்குங்கள் — அது பதிலளித்தவும் அங்கீகரிக்கும் முறை தெரியும்.',
      signedIn: 'உள்நுழைந்துள்ளீர்கள்',
      signIn: 'உள்நுழை',
      signOut: 'வெளியேறு',
      authTitle: 'உறுதிப்படுத்தல்',
      authSignedInPassword:
        'இந்த கேட்வேயில் பயனர்பெயர் மற்றும் கடவுச்சொல் பயன்படுத்தப்படுகிறது. நீங்கள் உள்நுழைந்துள்ளீர்; அமர்வு தானாக புதுப்பிக்கப்படும்.',
      authSignedInOauth:
        'இந்த கேட்வேயில் OAuth பயன்படுத்தப்படுகிறது. நீங்கள் உள்நுழைந்துள்ளீர்; அமர்வு தானாக புதுப்பிக்கப்படும்.',
      authNeedsPassword:
        'இந்த கேட்வேயில் பயனர்பெயர் மற்றும் கடவுச்சொல் பயன்படுத்தப்படுகிறது. இந்தச் செயலிட்டை அனுமதிக்க உள்நுழையவும்.',
      tokenTitle: 'அமர்வு டோக்கன்',
      tokenDesc:
        'REST மற்றும் WebSocket அணுகலுக்குப் பயன்படுத்தப்படும் டாஷ்போர்டு அமர்வு டோக்கன். சேமித்த டோக்கனை வைத்திருக்க காலியாக விடவும்.',
      savedToken: 'சேமிக்கப்பட்டது',
      pasteSessionToken: 'அமர்வு டோக்கனை ஒட்டவும்',
      testRemote: 'தூரநிலைச் சோதனை',
      saveForRestart: 'அடுத்த மறுபூக்கத்திற்குச் சேமி',
      saveAndReconnect: 'சேமித்து மீண்டும் இணைக்கவும்',
      diagnostics: 'நோயறிதல்',
      diagnosticsDesc:
        'கேட்வே தொடங்க முடியாதபோது பயனுள்ளதாக இருக்கும், உங்கள் கோப்பு மேலாணலில் `desktop.log`ஐக் காட்டவும்.',
      openLogs: 'பதிவுகளைத் திற',
      incompleteTitle: 'தூரநிலைக் கேட்வே முழுமையாக இல்லை',
      incompleteSignIn: 'தூரநிலைக்கு மாறுவதற்கு முன் ஒரு தூரநிலை URL-ஐ உள்ளிட்டு உள்நுழையவும்.',
      incompleteToken: 'தூரநிலைக்கு மாறுவதற்கு முன் ஒரு தூரநிலை URL-ஐயும் அமர்வு டோக்கனையும் உள்ளிடவும்.',
      incompleteSignInTest: 'சோதிப்பதற்கு முன் ஒரு தூரநிலை URL-ஐ உள்ளிட்டு உள்நுழையவும்.',
      incompleteTokenTest: 'சோதிப்பதற்கு முன் ஒரு தூரநிலை URL-ஐயும் அமர்வு டோக்கனையும் உள்ளிடவும்.',
      enterUrlFirst: 'முதலில் ஒரு தூரநிலை URL-ஐ உள்ளிடவும்.',
      restartingTitle: 'கேட்வே இணைப்பு மறுபூக்கப்படுகிறது',
      savedTitle: 'கேட்வே அமைப்புகள் சேமிக்கப்பட்டன',
      restartingMessage:
        'OpenAmer Desktop சேமித்த அமைப்புகளைப் பயன்படுத்தி மீண்டும் இணைக்கும் — செயலிட்டு திறந்தே இருக்கும்.',
      savedMessage: 'அடுத்த மறுபூக்கத்திற்காகச் சேமிக்கப்பட்டது.',
      reachableTitle: 'தூரநிலைக் கேட்வே அணுகலாம்',
      signedOutTitle: 'வெளியேறியீர்',
      signedOutMessage: 'தூரநிலைக் கேட்வே அமர்வு அழிக்கப்பட்டது.',
      failedLoad: 'கேட்வே அமைப்புகளை ஏற்ற முடியவில்லை',
      signInFailed: 'உள்நுழைவு தோல்வியடைந்தது',
      signOutFailed: 'வெளியேற்றம் தோல்வியடைந்தது',
      testFailed: 'தூரநிலைக் கேட்வே சோதனை தோல்வியடைந்தது',
      applyFailed: 'கேட்வே அமைப்புகளைப் பயன்படுத்த முடியவில்லை',
      saveFailed: 'கேட்வே அமைப்புகளைச் சேமிக்க முடியவில்லை',
      sshTitle: 'SSH வழியாக இணைக்கவும்',
      sshDesc:
        'OpenAmer தூரநிலையில் SSH வழியாகத் தொடங்கி, இந்தச் செயலிட்டிற்குள் சுருக்கம் வழியாக இணைக்கப்படுகிறது — தொடங்க வேண்டியதோ குறிப்பிட வேண்டியதோ எதுவும் இல்லை. பேட்டையில் விசை அடிப்படையிலான SSH அணுகல் தேவை.',
      sshTrustHint:
        'முதலில் காட்டப்படும் பேட்டை விசை நம்பப்படுகிறது மற்றும் நிலைப்படுத்தப்படுகிறது; பின்னர் மாற்றம் இருந்தால் இணைப்பு மறுக்கப்படும்.',
      sshHostTitle: 'பேட்டை',
      sshHostDesc: 'user@host, அல்லது `~/.ssh/config` இல் உள்ள பேட்டை பெயர்ச்சி.',
      sshHostPick: 'ஒரு பேட்டையைத் தேர்வு செய்யவும்…',
      sshHostPickTitle: 'ஹோஸ்ட்',
      sshHostPickDesc: '~/.ssh/config இல் உள்ள ஹோஸ்ட் பெயர்ச்சி, அல்லது கைமுறையாக டைப் செய்ய Custom.',
      sshHostCustom: 'Custom (கைமுறையாக உள்ளிடவும்)…',
      sshUserTitle: 'பயனர்',
      sshUserDesc: 'காலியாக விட்டால் = ~/.ssh/config அல்லது உங்கள் தற்போதைய பயனர்.',
      sshUserPlaceholder: '~/.ssh/config இலிருந்து',
      sshPortTitle: 'போர்ட்',
      sshPortDesc: 'காலியாக விட்டால் = 22 அல்லது ~/.ssh/config போர்ட்.',
      sshKeyTitle: 'அடையாளக் கோப்பு',
      sshKeyDesc: 'தனியார் விசைப் பாதை. காலியாக விட்டால் = ssh-agent அல்லது ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer பாதை (விருப்பம்)',
      sshOpenAmerPathDesc: 'தொலைநிலை openamer binary-இன் முழுப் பாதை. காலியாக விட்டால் = தானியங்கி கண்டறிதல்.',
      sshOpenAmerPathPlaceholder: 'தானியங்கி கண்டறிதல்',
      sshTestConnection: 'SSH சோதனை',
      sshConnect: 'இணைக்கவும்',
      sshButtonsHint: 'சேமித்தால் அடுத்த தொடக்கத்தில் பயன்படும். இணைக்கவும் என்பது இப்போது மீண்டும் இணைக்கும்.',
      sshIncompleteHost: 'இணைவதற்கு முன் ஒரு SSH ஹோஸ்டை உள்ளிடவும்.',
      sshErrUnreachable:
        'SSH வழியாக அந்த ஹோஸ்டை அணுக முடியவில்லை. ஹோஸ்ட், போர்ட் மற்றும் உங்கள் ப networkspace ஐச் சரிபார்க்கவும்.',
      sshErrAuth:
        'SSH அங்கீகாரம் தோல்வியடைந்தது. உங்கள் விசையை ssh-agent-ல் ஏற்றவும் (ssh-add), அல்லது ~/.ssh/config-இல் IdentityFile அமைக்கவும் — OpenAmer ssh-ஐ அல்லாமல் இயக்கும்.',
      sshErrHostKey:
        'கடந்த முறையாக இணைந்ததிலிருந்து ஹோஸ்ட் விசை மாறியுள்ளது. இது எதிர்பார்க்கப்படுவதா என்பதைச் சரிபார்த்து, பின்னர் `ssh-keygen -R <host>` என்று இயக்கி மீண்டும் இணைக்கவும்.',
      sshErrNotInstalled:
        'தொலைநிலை ஹோஸ்டில் OpenAmer நிறுவப்படவில்லை. அங்கு நிறுவவும் (`curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh`) அல்லது OpenAmer பாதையை அமைக்கவும்.',
      sshErrPlatform:
        'தொலைநிலை தளம் ஆதரிக்கப்படவில்லை. OpenAmer Desktop SSH முறை Linux, macOS மற்றும் Windows தொலைநிலை ஹோஸ்ட்களை ஆதரிக்கிறது.',
      sshErrTimeout: 'SSH இணைப்பு காலநிறுத்தமடைந்தது. ஹோஸ்ட் அணுக முடியாமல் இருக்கலாம் அல்லது உறக்கத்தில் இருக்கலாம்.',
      sshErrUpdateRequired: 'Desktop SSH-இல் இணைப்பதற்கு முன் தொலைநிலை ஹோஸ்டில் OpenAmer-ஐப் புதுப்பிக்கவும்.',
      sshErrUnknown: 'SSH இணைப்பு தோல்வியடைந்தது.',
      loading: 'கேட்வே அமைப்புகள் ஏற்றப்படுகின்றன...',
      unavailableTitle: 'கேட்வே அமைப்புகள் கிடைக்கவில்லை',
      unavailableDesc: 'டெஸ்க்டாப் IPC பாலம் கேட்வே அமைப்புகளை வெளிப்படுத்தாது.',
      title: 'கேட்வே இணைப்பு',
      envOverride: 'env மேலெழுதல்',
      intro:
        'OpenAmer Desktop இயல்பாக அதன் சொந்த உள்ளூர் கேட்வேயைத் தொடங்குகிறது. மற்றொரு கணினியில் அல்லது நம்பகமான ப்ராக்ஸிக்குப் பின்னால் ஏற்கனவே இயங்கும் OpenAmer பின்தளத்தை இந்தச் செயலி கட்டுப்படுத்த வேண்டுமெனில் தொலை கேட்வேயைப் பயன்படுத்தவும். அதற்குத் தனி தொலை ஹோஸ்ட் வழங்க கீழே ஒரு சுயவிவரத்தைத் தேர்ந்தெடுக்கவும்.',
      appliesTo: 'இதற்குப் பொருந்தும்',
      allProfiles: 'அனைத்து சுயவிவரங்களும்',
      defaultConnection: 'தனக்கென மேலெழுதல் இல்லாத ஒவ்வொரு சுயவிவரத்திற்கும் இயல்புநிலை இணைப்பு.',
      profileConnection: profile =>
        `“${profile}” ஆக்டிவ் புரொஃபைலாக இருக்கும்போது மட்டுமே இந்த இணைப்பு பயன்படுத்தப்படும். அதன் ஓவர்ரைடை நீக்க Use default gateway என்பதைத் தேர்ந்தெடுக்கவும்.`,
      envOverrideTitle: 'சூழல் மாறிகள் இந்த டெஸ்க்டாப் அமர்வைக் கட்டுப்படுத்துகின்றன.',
      envOverrideDesc:
        'கீழே சேமித்த அமைப்பைப் பயன்படுத்த OPENAMER_DESKTOP_REMOTE_URL மற்றும் OPENAMER_DESKTOP_REMOTE_TOKEN ஆகியவற்றை அமைக்காதே.',
      cloudTitle: 'OpenAmer கிளவுட்',
      cloudSignInTitle: 'OpenAmer கிளவுட்',
      cloudOrgRole: role => `பங்கு: ${role}`,
      cloudConnectedTo: name => `${name} உடன் இணைக்கப்பட்டது.`,
      cloudStatusLabel: status => `நிலை: ${status}`,
      signInWith: provider => `${provider} மூலம் உள்நுழையவும்`,
      authNeedsOauth: provider =>
        `இந்த கேட்வே OAuth-ஐப் பயன்படுத்துகிறது. இந்த டெஸ்க்டாப் ஆப்பை அங்கீகரிக்க ${provider} மூலம் உள்நுழையவும்.`,
      existingToken: value => `தற்போதுள்ள டோக்கன் ${value}`,
      connectedTo: (baseUrl, version) => `${baseUrl}${version ? ` · OpenAmer ${version}` : ''} உடன் இணைக்கப்பட்டது`,
      sshReachable: (host, platform) => `தொடர்பு கொள்ள முடிகிறது: ${host} (${platform}) — OpenAmer கண்டறியப்பட்டது`
    },
    mcp: {
      reloadFailed: 'MCP ரீலோடு தோல்வியடைந்தது',
      savedTitle: 'MCP சர்வர் சேமிக்கப்பட்டது',
      newServer: 'புதிய சர்வர்',
      reload: 'MCP-ஐ ரீலோடு செய்',
      reloading: 'ரீலோடு செய்யப்படுகிறது...',
      emptyTitle: 'MCP சர்வர்கள் இல்லை',
      emptyDesc: 'MCP கருவிகளை வெளிப்படுத்த stdio அல்லது HTTP சர்வரைச் சேர்க்கவும்.',
      disabled: 'தவறு நிலையில்',
      editServer: 'சர்வரைத் திருத்து',
      name: 'பெயர்',
      serverJson: 'சர்வர் JSON',
      remove: 'அகற்று',
      saveServer: 'சர்வரைச் சேமி',
      test: 'இணைப்பைச் சோதி',
      testing: 'சோதிக்கப்படுகிறது...',
      testFailed: 'இணைப்பு தோல்வியடைந்தது',
      tabServers: 'சர்வர்கள்',
      tabCatalog: 'பட்டியல்',
      catalogLoading: 'MCP பட்டியல் ஏற்றப்படுகிறது...',
      catalogLoadFailed: 'MCP பட்டியலை ஏற்ற முடியவில்லை',
      catalogEmpty: 'பட்டியல் பதிவுகள் எதுவும் இல்லை.',
      catalogInstalled: 'நிறுவப்பட்டது',
      catalogEnabled: 'இயக்கப்பட்டது',
      catalogNeedsInstall: 'கட்டுமானம் தேவை',
      catalogInstall: 'நிறுவு',
      catalogInstalling: 'நிறுவப்படுகிறது...',
      catalogEnvRequired: 'நிறுவுவதற்கு முன் தேவையான மதிப்புகளை நிரப்பவும்.',
      statusConnecting: 'இணைக்கப்படுகிறது…',
      statusNeedsAuth: 'அங்கீகாரம் தேவை',
      statusError: 'பிழை',
      statusOff: 'இயக்கப்படவில்லை',
      allServers: 'அனைத்துச் சர்வர்கள்',
      authenticatedTitle: 'அங்கீகரிக்கப்பட்டது',
      waitingForBrowser: 'பிரௌசரைக்காகக் காத்திருக்கிறது…',
      authenticate: 'அங்கீகாரி',
      unsavedConnect: 'சேமிக்கப்படவில்லை — இணைக்க mcp.json-ஐச் சேமியவும்.',
      noOutput: 'இதுவரை வெளியீடு இல்லை.',
      loading: 'MCP சர்வர்கள் ஏற்றப்படுகின்றன...',
      failedLoad: 'MCP config-ஐ ஏற்ற முடியவில்லை',
      nameRequiredTitle: 'பெயர் அவசியம்',
      nameRequiredMessage: 'இந்த MCP சர்வருக்கு ஒரு config விசை கொடுக்கவும்.',
      objectRequired: 'சர்வர் config JSON object ஆக இருக்க வேண்டும்',
      invalidJson: 'தவறான MCP JSON',
      saveFailed: 'சேமிக்க முடியவில்லை',
      removeFailed: 'அகற்ற முடியவில்லை',
      gatewayUnavailableTitle: 'Gateway கிடைக்கவில்லை',
      gatewayUnavailableMessage: 'MCP-ஐ மீண்டும் ஏற்றுவதற்கு முன் gateway-ஐ மீண்டும் இணைக்கவும்.',
      reloadedTitle: 'MCP கருவிகள் மீண்டும் ஏற்றப்பட்டன',
      reloadedMessage: 'புதிய கருவி schema-கள் புதிய தொடர்களுக்குப் பயன்படும்.',
      savedMessage: name => `MCP மீண்டும் ஏற்றப்பட்டதும் ${name} செயல்படும்.`,
      testOk: count => `இணைக்கப்பட்டது — ${count} கருவி${count === 1 ? '' : 's'} கிடைக்கிறது`,
      enableServer: name => `${name} ஐ இயக்கு`,
      disableServer: name => `${name} ஐ முடக்கு`,
      serverEnabled: name => `${name} இயக்கப்பட்டது — புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
      serverDisabled: name => `${name} முடக்கப்பட்டது — புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
      toggleFailed: name => `${name} ஐ மாற்ற முடியவில்லை`,
      catalogInstallStarted: name => `${name} நிறுவப்படுகிறது... முடிந்ததும் புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
      catalogInstallFailed: name => `${name} ஐ நிறுவுவதில் தோல்வி`,
      catalogEnvPrompt: name => `${name} பயன்படுத்த உள்நுழைவுச் சான்றுகள் தேவை`,
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} இயக்கப்பட்டது`,
      authenticatedMessage: (server, count) => `${server}: ${count} கருவிகள்`,
      enableTool: tool => `${tool} ஐ இயக்கு`,
      disableTool: tool => `${tool} ஐ முடக்கு`
    },
    model: {
      loading: 'மாடல் அமைப்பு ஏற்றப்படுகிறது...',
      appliesDesc:
        'புதிய அமர்வுகளுக்குப் பொருந்தும். செயலிலுள்ள சாட்டை ஒட்ற மாடல் தேர்வியை இணைப்பாளரில் பயன்படுத்தவும்.',
      provider: 'வழங்குநர்',
      model: 'மாதிரி',
      applying: 'பயன்படுத்தப்படுகிறது...',
      defaultsLabel: 'இயல்புகள்',
      reasoning: 'சிந்தனை',
      reasoningOff: 'அணை',
      defaultsFailed: 'மாதிரி இயல்புகளைச் சேமிக்க முடியவில்லை',
      auxiliaryTitle: 'துணை மாதிரிகள்',
      resetAllToMain: 'அனைத்தையும் முக்கிய மாதிரிக்கு மீட்டமை',
      auxiliaryDesc:
        'துணைப் பணிகள் இயல்பாக முக்கிய மாதிரியில் இயங்கும். மாற்றுவதற்கு ஒவ்வொரு பணிக்கும் தனித்த மாதிரியைக் குறிப்பிடுங்கள்.',
      setToMain: 'முக்கிய மாதிரிக்கு அமை',
      change: 'மாற்று',
      autoUseMain: 'தானியங்கு · முக்கிய மாதிரியைப் பயன்படுத்து',
      providerDefault: '(வழங்குநர் இயல்பு)',
      fallbackAdd: 'காப்பு மாதிரியைச் சேர்',
      fallbackEmpty: 'காப்பு மாதிரிகள் இல்லை — தோல்வியடையும் வரை இயல்பு மாதிரி பயன்படுத்தப்படும்.',
      notInCatalog: 'இந்த வழங்குநரின் மாதிரிப் பட்டியலில் இல்லை — அழைப்புகள் காப்பு மாதிரிக்குச் செல்லலாம்.',
      tasks: {
        vision: {
          label: 'பார்வை',
          hint: 'படம் ஆய்வு'
        },
        web_extract: {
          label: 'வெப் உரைப் பிரிப்பு',
          hint: 'பக்கம் சுருக்கம்'
        },
        compression: {
          label: 'சுருக்கம்',
          hint: 'சூழல் சுருக்கம்'
        },
        skills_hub: {
          label: 'திறன்கள் மையம்',
          hint: 'திறன் தேடல்'
        },
        approval: {
          label: 'ஒப்புதல்',
          hint: 'ஸ்மார்ட் தானியங்கு ஒப்புதல்'
        },
        mcp: {
          hint: 'MCP கருவி வழிப்பாடு',
          label: 'MCP'
        },
        title_generation: {
          label: 'தலைப்பு உருவாக்கம்',
          hint: 'அமர்வு தலைப்புகள்'
        },
        curator: {
          label: 'பராமரிப்பாளர்',
          hint: 'திறன் பயன்பாடு மதிப்பாய்வு'
        }
      },
      moaDesc:
        'Mixture of Agents வழங்கியின் கீழ் மாடல்களாகத் தெரியும் பெயரிடப்பட்ட முன்னமைவுகளை அமைக்கவும். திரள்காரி தான் செயல்படும் மாடல் — அது கருவி வட்டத்தின் ஒவ்வொரு படியையும் இயக்குகிறது, மேலும் இயக்கத்தின் பெரும்பகுதி செலவு அதன் வழங்கிக்கே கட்டணம் விடப்படுகிறது.',
      staleAux: (count, names, provider) =>
        `${count} துணைப் பணி${count === 1 ? '' : 's'} (${names}) இன்னும் ${provider} இல்தான் இயங்கும், உங்கள் முதன்மை மாடலில் அல்ல.`,
      otherProviders: 'மற்ற வழங்கிகள்',
      setDefault: 'இயல்பாக அமைக்கவும்',
      addPreset: 'முன்னமைவு சேர்க்கவும்',
      addReference: 'குறிப்பு மாடல் சேர்க்கவும்',
      aggregator: 'திரள்காரி'
    },
    keys: {
      loading: 'API விசைகள் மற்றும் சான்றுகள் ஏற்றப்படுகின்றன...',
      failedLoad: 'API விசைகளை ஏற்ற முடியவில்லை',
      empty: 'இந்த வகையில் இதுவரை எதுவும் அமைக்கப்படவில்லை.'
    },
    providers: {
      connectAccount: 'கணக்கை இணை',
      haveApiKey: 'மாற்று API விசை உள்ளீரா?',
      intro:
        'சந்தா கையொப்பத்தால் உள்நுழை — நகலெடுக்க API விசை தேவையில்லை. OpenAmer உங்களுக்காக உலாவி உள்நுழைவைச் செய்கிறது, சரியாக இந்தச் செயலியில்.',
      connected: 'இணைக்கப்பட்டது',
      collapse: 'சுருக்கு',
      connectAnother: 'மற்றொரு வழங்குநரை இணை',
      otherProviders: 'மற்ற வழங்குநர்கள்',
      disconnect: 'இணைப்பைத் துண்டி',
      disconnectInTerminal: 'இணைப்பைத் துண்டி (முனையத்தில் அகற்றும் கட்டளையை இயக்கும்)',
      removeConfirm: provider => `${provider} ஐ நீக்க வேண்டுமா?`,
      removeExternalGeneric: provider =>
        `${provider} அதன் சொந்த CLI மூலம் நிர்வகிக்கப்படுகிறது — அங்கேயே அதை அகற்றவும்.`,
      removeKeyManaged: provider =>
        `${provider} ஓர் API விசையால் அமைக்கப்பட்டுள்ளது. API விசைகள் பகுதியிலிருந்து அதை அகற்றவும்.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ஐ துண்டிக்க வேண்டுமா? இது கிரெடென்ஷியலை நீக்க டெர்மினலில் "${command}" ஐ இயக்கும்.`,
      removeTerminalRunning: provider => `டெர்மினலில் ${provider} துண்டிப்பு இயங்குகிறது…`,
      removedTitle: 'கணக்கு அகற்றப்பட்டது',
      removedMessage: provider => `${provider} அகற்றப்பட்டது.`,
      failedRemove: provider => `${provider} ஐ நீக்க முடியவில்லை`,
      noProviderKeys: 'வழங்குநர் API விசைகள் எதுவும் கிடைக்கவில்லை.',
      searchKeys: 'வழங்குநர்களைத் தேடு…',
      noKeysMatch: 'உங்கள் தேடலுக்கு எந்த வழங்குநரும் பொருந்தவில்லை.',
      localEndpoint: {
        title: 'உள்ளூர் / தனிப்பயன் முனை',
        description: 'OpenAmer-ஐ எந்த OpenAI-இணக்கமான முனைக்கும் சுட்டவும் (Zyphra, vLLM, llama.cpp, Ollama போன்றவை).'
      },
      loading: 'வழங்குநர்கள் ஏற்றப்படுகிறார்கள்...'
    },
    toolsets: {
      noProviderOptions:
        'இந்த கருவிக்கூட்டில் எந்த provider விருப்பங்களும் இல்லை — அதை இயக்கவும், உங்கள் தற்போதைய அமைப்புடன் அது செயல்படும்.',
      noProviders: 'இந்த கருவிக்கூட்டிற்கு இப்போது எந்த provider-களும் கிடைக்கவில்லை.',
      ready: 'தயார்',
      needsSignIn: 'உள்நுழைவு தேவை',
      needsSetup: 'அமைப்பு தேவை',
      openamerIncluded: 'OpenAmer சந்தா உள்ளது — செயல்படுத்த OpenAmer Portal-ல் உள்நுழையவும்.',
      openamerAuthNeededTitle: 'OpenAmer Portal-ல் உள்நுழையவும்',
      openamerAuthSignIn: 'உள்நுழையவும்',
      openamerAuthDoneTitle: 'OpenAmer Portal இணைக்கப்பட்டது',
      openamerAuthDoneMessage: 'உங்கள் சந்தா backend-கள் இப்போது செயல்படுகின்றன.',
      openamerAuthFailed: 'OpenAmer Portal உள்நுழைவு முடியவில்லை',
      noApiKeyRequired: 'API key தேவையில்லை.',
      postSetupInstalledHint: 'நிறுவப்பட்டது. ஏதாவது பிழை இருந்தால் மட்டும் அமைப்பை மீண்டும் இயக்கவும்.',
      postSetupRun: 'அமைப்பை இயக்கவும்',
      postSetupRerun: 'அமைப்பை மீண்டும் இயக்கவும்',
      postSetupInstalled: 'நிறுவப்பட்டது',
      postSetupRunning: 'நிறுவிக்கிறது…',
      postSetupStarting: 'தொடங்குகிறது…',
      postSetupCompleteTitle: 'அமைப்பு முடிந்தது',
      postSetupErrorTitle: 'அமைப்பு பிழைகளுடன் முடிந்தது',
      webCapabilityUnset: 'அமைக்கப்படவில்லை',
      webUseForSearch: 'Search-க்கு பயன்படுத்தவும்',
      webUseForExtract: 'Extract-க்கு பயன்படுத்தவும்',
      loadingModels: 'மாடல் பட்டியல் ஏற்றப்படுகிறது...',
      modelSectionTitle: 'மாடல்',
      modelInUse: 'பயன்பாட்டில்',
      modelDefault: 'இயல்புநிலை',
      modelInactiveHint: 'இதன் மாடலை மாற்ற முதலில் இந்த backend-ஐத் தேர்ந்தெடுக்கவும்.',
      modelSelectedTitle: 'மாடல் தேர்ந்தெடுக்கப்பட்டது',
      terminalBackend: {
        sectionTitle: 'செயல்பாட்டு backend',
        loading: 'செயல்பாட்டு backend-கள் சரிபார்க்கப்படுகின்றன…',
        failedLoad: 'Terminal backend-களை ஏற்ற முடியவில்லை',
        ready: 'தயார்',
        needsSetup: 'அமைப்பு தேவை',
        unavailable: 'கிடைக்கவில்லை',
        inUse: 'பயன்பாட்டில்',
        selectedTitle: 'Backend தேர்ந்தெடுக்கப்பட்டது',
        needsSetupHint: 'இந்த backend-ஐ இப்போது தேர்ந்தெடுக்கலாம் — அமைப்பு முடியும் வரை commands தோல்வியடையும்.',
        selectedMessage: backend =>
          `முனையக் கட்டளைகள் இப்போது ${backend} வழியாக இயங்கும். புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
        failedSelect: backend => `${backend} ஐத் தேர்ந்தெடுப்பதில் தோல்வி`
      },
      loadingConfig: 'கட்டமைப்பு ஏற்றப்படுகிறது',
      savedTitle: 'சான்று சேமிக்கப்பட்டது',
      savedMessage: key => `${key} புதுப்பிக்கப்பட்டது.`,
      removedTitle: 'சான்று அகற்றப்பட்டது',
      removedMessage: key => `${key} அகற்றப்பட்டது.`,
      failedSave: key => `${key} ஐ சேமிப்பதில் தோல்வி`,
      failedRemove: key => `${key} ஐ நீக்குவதில் தோல்வி`,
      failedReveal: key => `${key} ஐ வெளிப்படுத்துவதில் தோல்வி`,
      removeConfirm: key => `.env-லிருந்து ${key} ஐ நீக்க வேண்டுமா?`,
      set: 'அமை',
      notSet: 'அமைக்கப்படவில்லை',
      selectedTitle: 'வழங்குநர் தேர்ந்தெடுக்கப்பட்டது',
      selectedMessage: provider => `${provider} இப்போது செயலில் உள்ளது.`,
      failedSelect: provider => `${provider} ஐ தேர்ந்தெடுப்பதில் தோல்வி`,
      failedLoad: 'கருவி உள்ளமைவை ஏற்ற முடியவில்லை',
      openamerAuthNeededMessage: provider =>
        `${provider} சேமிக்கப்பட்டது. ஆனால் OpenAmer இணையவாயிலில் உள்நுழையும் வரை செயல்படாது.`,
      postSetupHint: step =>
        `இந்த பேக்எண்டிற்கு ஒருமுறை நிறுவல் தேவை (${step}). இது இந்த இயந்திரத்தில் இயங்கும் — சில நிமிடங்கள் ஆகலாம்.`,
      postSetupCompleteMessage: step => `${step} நிறுவப்பட்டது.`,
      postSetupErrorMessage: step => `${step} லாக்-ஐ சரிபார்க்கவும்.`,
      postSetupFailed: step => `${step} செட்டப்பை இயக்குவதில் தோல்வி`,
      webSearchActive: backend => `தேடு: ${backend}`,
      webExtractActive: backend => `எக்ஸ்ட்ராக்ட்: ${backend}`,
      webUsedForSearch: 'தேடல் பின்தளம்',
      webUsedForExtract: 'பிரித்தெடுப்பு பின்தளம்',
      webCapabilitySelectedMessage: (provider, capability) =>
        `${provider} இப்போது இணைய ${capability} பணிகளைக் கையாளுகிறது.`,
      failedSelectCapability: provider => `${provider} அமைக்க முடியவில்லை`,
      modelCount: count => `${count} மாதிரி${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
      failedSelectModel: model => `${model} தேர்ந்தெடுக்க முடியவில்லை`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    config: {
      none: 'எதுவுமில்லை',
      noneParen: '(எதுவுமில்லை)',
      builtinOnly: 'உள்ளமைந்தவை மட்டும்',
      notSet: 'அமைக்கப்படவில்லை',
      commaSeparated: 'காற்புள்ளியால் பிரிக்கப்பட்ட மதிப்புகள்',
      loading: 'OpenAmer உள்ளமைப்பை ஏற்றுகிறது...',
      emptyTitle: 'கட்டமைக்க எதுவுமில்லை',
      emptyDesc: 'இந்தப் பகுதியில் சரிசெய்யக்கூடிய அமைப்புகள் இல்லை.',
      failedLoad: 'அமைப்புகளை ஏற்ற முடியவில்லை',
      autosaveFailed: 'தானியங்கிச் சேமிப்பு தோல்வியடைந்தது',
      imported: 'உள்ளமைப்பு இறக்குமதி செய்யப்பட்டது',
      invalidJson: 'தவறான உள்ளமைப்பு JSON',
      keepAwakeTitle: 'கணினியை விழித்திருக்க வை',
      keepAwakeDesc:
        'நீண்ட அல்லது இரவு முழுவதும் இயங்கும் செயல்கள் தொடர, இந்த இயந்திரம் உறங்காமல் தடுக்கவும். திரை இன்னும் மங்கலாம்.'
    },
    credentials: {
      pasteKey: 'விசையை ஒட்டு',
      pasteLabelKey: label => `${label} கீயை பேஸ்ட் செய்யவும்`,
      optional: 'விருப்பத்தேர்வு',
      enterValueFirst: 'முதலில் ஒரு மதிப்பை உள்ளிடவும்.',
      couldNotSave: 'சான்றுகளைச் சேமிக்க முடியவில்லை.',
      remove: 'நீக்கு',
      getKey: 'விசையைப் பெறு',
      saving: 'சேமிக்கிறது'
    },
    envActions: {
      actionsFor: label => `${label} க்கான செயல்பாடுகள்`,
      credentialActions: 'சான்று செயல்கள்',
      manageInKeys: 'API விசைகளில் நிர்வகி',
      docs: 'ஆவணங்கள்',
      hideValue: 'மதிப்பை மறை',
      revealValue: 'மதிப்பைக் காட்டு',
      replace: 'மாற்று',
      set: 'அமை',
      clear: 'அழி'
    },
    sessions: {
      loading: 'காப்பகப்படுத்தப்பட்ட அமர்வுகள் ஏற்றப்படுகின்றன…',
      archivedTitle: 'காப்பகப்படுத்தப்பட்ட அமர்வுகள்',
      archivedIntro:
        'காப்பகப்படுத்தப்பட்ட அரட்டைகள் பக்கப்பட்டியில் மறைக்கப்படும், ஆனால் அவற்றின் அனைத்து செய்திகளும் தக்கவைக்கப்படும். காப்பகப்படுத்த, பக்கப்பட்டியில் ஒரு அரட்டையை Ctrl/⌘-click செய்யவும்.',
      emptyArchivedTitle: 'எதுவும் காப்பகப்படுத்தப்படவில்லை',
      emptyArchivedDesc: 'இங்கே மறைக்க ஒரு அரட்டையைக் காப்பகப்படுத்தவும்.',
      unarchive: 'காப்பகத்திலிருந்து மீட்டெடு',
      deletePermanently: 'நிரந்தரமாக நீக்கு',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'மீட்டெடுக்கப்பட்டது',
      deleteConfirm: title => `"${title}" ஐ நிரந்தரமாக நீக்க வேண்டுமா? இதை மாற்ற முடியாது.`,
      autoArchiveTitle: 'பழைய அரட்டைகளைத் தானாகக் காப்பகப்படுத்து',
      autoArchiveDesc:
        'சிறிது காலமாக நீங்கள் தொடாத அரட்டைகளைத் தானாகக் காப்பகப்படுத்தும். பின்னிட் செய்யப்பட்ட அரட்டைகள் ஒருபோதும் காப்பகப்படுத்தப்படாது, எதுவும் நீக்கப்படாது — காப்பகப்படுத்தப்பட்ட அரட்டைகள் இங்கே மட்டும் நகரும்.',
      autoArchiveDaysLabel: 'இதற்குப் பிறகு காப்பகப்படுத்து',
      autoArchiveDaysUnit: 'செயல்படாத நாட்கள்',
      autoArchiveFailed: 'தானியங்கு காப்பகத்தைப் புதுப்பிக்க முடியவில்லை',
      defaultDirTitle: 'இயல்புநிலை திட்டக் கோப்பகம்',
      defaultDirDesc:
        'நீங்கள் வேறொன்றைத் தேர்ந்தெடுக்காத வரை புதிய அமர்வுகள் இந்தக் கோப்புறையில் தொடங்கும். உங்கள் முகப்புக் கோப்பகத்தைப் பயன்படுத்த இதை அமைக்காமல் விடவும்.',
      defaultDirUpdated:
        'இயல்புநிலை திட்டக் கோப்பகம் புதுப்பிக்கப்பட்டது — அது நடைமுறைக்கு வர புதிய அரட்டையைத் தொடங்கவும் (Ctrl/⌘+N)',
      defaultsTo: label => `${label} என இயல்பாக உள்ளது.`,
      change: 'மாற்று',
      choose: 'தேர்ந்தெடு',
      clear: 'அழி',
      notSet: 'அமைக்கப்படவில்லை',
      failedLoad: 'காப்பகப்படுத்தப்பட்ட அமர்வுகளை ஏற்ற முடியவில்லை',
      unarchiveFailed: 'காப்பகத்திலிருந்து மீட்க முடியவில்லை',
      deleteFailed: 'நீக்க முடியவில்லை',
      updateDirFailed: 'இயல்புநிலை கோப்பகத்தைப் புதுப்பிக்க முடியவில்லை',
      clearDirFailed: 'இயல்புநிலை கோப்பகத்தை அழிக்க முடியவில்லை'
    },
    customEndpoints: {
      title: 'தனிப்பயன் முனைகள்',
      delete: 'முனையை நீக்கு',
      emptyTitle: 'தனிப்பயன் முனைகள் இல்லை',
      emptyDesc: 'கீழே OpenAI-இணக்கமான முனையைச் சேர்.',
      providerId: 'வழங்குநர் ID',
      endpointUrl: 'முனை URL',
      defaultModel: 'இயல்புநிலை மாதிரி',
      apiKey: 'API விசை',
      useForNewChats: 'புதிய அரட்டைகளுக்கு பயன்படுத்து',
      discover: 'மாடல்களைக் கண்டறியவும்',
      newEndpoint: 'புதிய இறுதிப்புள்ளி'
    },
    computerUse: {
      checking: 'கணினி பயன்பாட்டு நிலையைச் சரிபார்க்கிறது…',
      installHint: 'இந்த இயந்திரத்தை இயக்க, கீழே உள்ள கூஆ-டிரைவர் பின்தளத்தை நிறுவவும்.',
      screenRecording: 'திரைப் பதிவு',
      driverHealth: 'இயக்கி நலம்',
      ready: 'கணினி பயன்பாடு தயாராக உள்ளது. ஒரு செயலியைப் படம்பிடித்து சுற்றி கிளிக் செய்ய முகவரைக் கேளுங்கள்.'
    },
    uninstall: {
      dangerZone: 'ஆபத்து மண்டலம்',
      confirm: 'நீக்குதலை உறுதிசெய்',
      action: 'OpenAmer ஐ நிறுவல் நீக்கு',
      guiTitle: 'அரட்டை GUI-ஐ மட்டும் நிறுவல் நீக்கு',
      guiDesc:
        'இந்த டெஸ்க்டாப் செயலியை அகற்றவும். OpenAmer முகவர், உங்கள் கட்டமைப்பு மற்றும் அரட்டைகள் அனைத்தும் இருக்கும்.',
      guiConsequence: 'டெஸ்க்டாப் அரட்டை GUI (இந்தச் செயலி மற்றும் அதன் தரவு)',
      liteTitle: 'GUI + முகவரை நிறுவல் நீக்கு, என் தரவை வைத்திரு',
      liteDesc:
        'செயலியையும் OpenAmer முகவரையும் அகற்று, ஆனால் எதிர்கால மறுநிறுவலுக்காக கட்டமைப்பு, அரட்டைகள் மற்றும் ரகசியங்களை வைத்திரு.',
      liteConsequence: 'அரட்டை GUI மற்றும் OpenAmer முகவர் (கட்டமைப்பு, அரட்டைகள், ரகசியங்கள் வைக்கப்படும்)',
      fullTitle: 'அனைத்தையும் நிறுவல் நீக்கு',
      fullDesc:
        'செயலி, முகவர் மற்றும் அனைத்து பயனர் தரவையும் அகற்று - கட்டமைப்பு, அரட்டைகள், திட்டமிடப்பட்ட பணிகள், ரகசியங்கள், பதிவுகள்.',
      fullConsequence:
        'அனைத்தும் - அரட்டை GUI, OpenAmer முகவர், மற்றும் உங்கள் அனைத்து கட்டமைப்பு, அரட்டைகள், ரகசியங்கள் மற்றும் பதிவுகள்'
    },
    billingUi: {
      threshold: 'வரம்பு',
      thresholdAria: 'தானியங்கி நிரப்பு வரம்பு',
      reloadTo: 'மீண்டும் ஏற்று அளவு',
      reloadToAria: 'தானியங்கி நிரப்பு மீண்டும் ஏற்று அளவு',
      turnOffQuestion: 'தானியங்கி நிரப்பை அணைக்கவா?',
      turnOff: 'அணை',
      disable: 'முடக்கு',
      openVerification: 'சரிபார்ப்புப் பக்கத்தைத் திற',
      dismiss: 'விலக்கு',
      waiting: 'சரிபார்ப்பு இணைப்புக்காகக் காத்திருக்கிறது…',
      verifyToContinue: 'தொடரச் சரிபார்க்கவும்',
      openPortal: 'போர்ட்டலைத் திற',
      currentPlan: 'தற்போதைய திட்டம்',
      scheduled: 'திட்டமிடப்பட்டது',
      downgrade: 'தரமிறக்கு',
      backToBilling: 'பில்லிங்கிற்குத் திரும்பு',
      plans: 'திட்டங்கள்',
      noPlans: 'மாற்றுவதற்கு இப்போது திட்டங்கள் எதுவும் இல்லை.',
      tryAgain: 'மீண்டும் முயற்சி'
    },
    memoryProvider: {
      loadFailed: error => `நினைவக வழங்குநர் அமைப்புகளை ஏற்ற முடியவில்லை: ${error}`,
      retry: 'மீண்டும் முயற்சி',
      loading: 'நினைவக வழங்குநர் அமைப்புகள் ஏற்றப்படுகின்றன...',
      settingsTitle: label => `${label} அமைப்புகள்`,
      pillSet: label => `${label} அமைக்கப்பட்டது`,
      pillUnset: label => `${label} அமைக்கப்படவில்லை`,
      fullConfig: 'முழு உள்ளமைவு…'
    }
  },
  skills: {
    tabSkills: 'திறன்கள்',
    tabToolsets: 'கருவிகள்',
    tabHub: 'ஹப் உலவு',
    all: 'அனைத்தும்',
    searchSkills: 'திறன்களைத் தேடவும்...',
    searchToolsets: 'கருவிகளைத் தேடவும்...',
    refresh: 'திறன்களைப் புதுப்பித்து',
    refreshing: 'திறன்கள் புதுப்பிக்கப்படுகின்றன',
    loading: 'திறன்கள் ஏற்றப்படுகின்றன...',
    noSkillsTitle: 'திறன்கள் எதுவும் கிடைக்கவில்லை',
    noSkillsDesc: 'பரந்த தேடல் அல்லது வேறு வகையை முயற்சிக்கவும்.',
    noToolsetsTitle: 'கருவித் தொகுதிகள் எதுவும் கிடைக்கவில்லை',
    noToolsetsDesc: 'பரந்த தேடல் வினாவை முயற்சிக்கவும்.',
    noDescription: 'விவரம் இல்லை.',
    configured: 'கட்டமைக்கப்பட்டது',
    needsKeys: 'சாவிகள் தேவை',
    visionModelHint:
      'பார்வைக்கு உங்கள் துணை மாதிரி அமைப்பு பயன்படுகிறது — படத்தைப் புரிந்துகொள்ளும் மாதிரி அங்கே தேர்ந்தெடுக்கப்படுகிறது, ஒவ்வொரு வழங்கியிலும் அல்ல.',
    visionModelLink: 'அமைப்புகளில் → மாதிரிகளில் பார்வை மாதிரியைத் தேர்ந்தெடுக்கவும்',
    skillsLoadFailed: 'திறன்களை ஏற்ற முடியவில்லை',
    toolsetsRefreshFailed: 'கருவித் தொகுதிகளைப் புதுப்பிக்க முடியவில்லை',
    skillEnabled: 'திறன் இயக்கப்பட்டது',
    skillDisabled: 'திறன் முடக்கப்பட்டது',
    toolsetEnabled: 'கருவித் தொகுதி இயக்கப்பட்டது',
    toolsetDisabled: 'கருவித் தொகுதி முடக்கப்பட்டது',
    sortMostUsed: 'அதிகம் பயன்படுத்தியவை',
    sortAlpha: 'எழுத்து வரிசை',
    sortMostUsedDesc: '↓ அதிகம் பயன்படுத்தியவை',
    sortLeastUsedAsc: '↑ குறைவு பயன்படுத்தியவை',
    enableAll: 'அனைத்தையும் இயக்கு',
    disableAll: 'அனைத்தையும் முடக்கு',
    disableUnused: 'பயன்படுத்தப்படாதவற்றை முடக்கு',
    bulkNoChange: 'மாற்றத்தக்கு எதுவும் இல்லை.',
    provenance: {
      agent: 'கற்றவை',
      bundled: 'உள்ளமைந்தவை',
      hub: 'ஹப்'
    },
    changesApplyNewSessions: 'மாற்றங்கள் புதிய அமர்வுகளில் பொருந்தும்.',
    skillUpdated: 'திறன் புதுப்பிக்கப்பட்டது',
    edit: 'திருத்து',
    archive: 'காப்புப்படி',
    tabMcp: 'MCP',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} கருவித்தொகுப்புகள் இயக்கப்பட்டுள்ளன`,
    configureToolset: label => `${label} ஐ உள்ளமைக்கவும்`,
    toggleToolset: label => `${label} கருவித்தொகுப்பை மாற்றவும்`,
    appliesToNewSessions: name => `${name} புதிய அமர்வுகளுக்குப் பொருந்தும்.`,
    failedToUpdate: name => `${name} ஐப் புதுப்பிப்பதில் தோல்வி`,
    bulkUpdated: count => `புதிய அமர்வுகளுக்கு ${count} ${count === 1 ? 'item' : 'items'} புதுப்பிக்கப்பட்டது.`,
    usageCount: count => `${count}× பயன்படுத்தப்பட்டது`,
    emptyNoneFound: noun => `${noun} எதுவும் காணப்படவில்லை`,
    emptyNothingMatches: query => `“${query}” உடன் எதுவும் பொருந்தவில்லை.`,
    emptyNoneAvailable: noun => `${noun} இன்னும் கிடைக்கவில்லை.`,
    skillArchivedTitle: 'திறன் காப்பகப்படுத்தப்பட்டது',
    skillArchivedMessage: 'openamer curator restore மூலம் மீட்டெடுக்கலாம்.',
    hub: {
      searchPlaceholder: 'திறன் மையத்தில் தேடு',
      search: 'தேடு',
      searching: 'தேடுகிறது...',
      connectingHubs: 'திறன் மையங்களுடன் இணைக்கிறது...',
      connectedHubs: 'இணைக்கப்பட்ட மையங்கள்:',
      featured: 'சிறப்புத் திறன்கள்',
      landingHint:
        'அதிகாரப்பூர்வ அட்டவணை, GitHub மற்றும் சமூக ஆதாரங்களிலிருந்து நிறுவக்கூடிய திறன்களை உலாவ மையத்தில் தேடு.',
      noResults: 'மையத்தில் பொருந்தும் திறன்கள் எதுவும் கிடைக்கவில்லை.',
      resultCount: (count, ms) => `${count} முடிவு${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `காலாவதியானது: ${sources}`,
      installed: 'நிறுவப்பட்டது',
      install: 'நிறுவு',
      installing: 'நிறுவுகிறது...',
      uninstall: 'நீக்கு',
      uninstalling: 'நீக்குகிறது...',
      updateAll: 'நிறுவப்பட்டதைப் புதுப்பி',
      updating: 'புதுப்பிக்கிறது...',
      preview: 'முன்னோட்டம்',
      scan: 'ஸ்கேன்',
      scanning: 'ஸ்கேன் செய்கிறது...',
      close: 'மூடு',
      files: 'கோப்புகள்',
      noReadme: 'இந்த திறனுக்கு SKILL.md முன்னோட்டம் இல்லை.',
      trust: {
        builtin: 'உள்ளமைந்தது',
        trusted: 'நம்பகமானது',
        community: 'சமூகம்'
      },
      verdictSafe: 'பாதுகாப்பானது',
      verdictCaution: 'எச்சரிக்கை',
      verdictDangerous: 'ஆபத்தானது',
      policyAllow: 'நிறுவல் அனுமதிக்கப்பட்டது',
      policyAsk: 'நிறுவுவதற்கு முன் மதிப்பாய்வு செய்',
      policyBlock: 'கொள்கையால் நிறுவல் தடுக்கப்பட்டது',
      findings: count => `${count} கண்டறிதல்${count === 1 ? '' : 's'}`,
      noFindings: 'பாதுகாப்பு கண்டறிதல்கள் இல்லை.',
      installStarted: name => `${name} நிறுவப்படுகிறது...`,
      uninstallStarted: name => `${name} நீக்கப்படுகிறது...`,
      updateStarted: 'நிறுவப்பட்ட திறன்களைப் புதுப்பிக்கிறது...',
      actionFailed: 'திறன் செயல் தோல்வியடைந்தது',
      actionLog: 'செயல் பதிவு',
      loadFailed: 'திறன் மையத்தை ஏற்ற முடியவில்லை',
      previewFailed: 'திறன் முன்னோட்டம் தோல்வியடைந்தது',
      scanFailed: 'பாதுகாப்பு ஸ்கேன் தோல்வியடைந்தது',
      searchFailed: 'மையத் தேடல் தோல்வியடைந்தது'
    },
    tabPlugins: 'செருகுநிரல்கள்',
    searchPlugins: 'செருகுநிரல்களைத் தேடுங்கள்...',
    pluginsCount: n => `${n} செருகிகள்`,
    pluginsEmptyTitle: 'செருகுநிரல்கள் எதுவும் கிடைக்கவில்லை',
    pluginsEmptyDesc:
      'மேலே உள்ள Git களஞ்சியத்திலிருந்து ஒன்றை நிறுவவும் — செருகுநிரல்கள் செயல்படுத்தப்படும் வரை செயலற்றதாக இருக்கும்.',
    pluginsNoMatch: 'இந்தத் தேடலுக்குப் பொருத்தமான செருகுநிரல்கள் இல்லை',
    pluginsLoadFailed: 'செருகுநிரல்களை ஏற்ற முடியவில்லை',
    pluginsInstall: 'நிறுவு',
    pluginsInstallOk: name => `செருகுநிரல் "${name}" நிறுவப்பட்டது`,
    pluginsInstallFailed: 'நிறுவல் தோல்வியுற்றது',
    pluginsInstallPlaceholder: 'உரிமையாளர்/களஞ்சியம் அல்லது https://github.com/owner/repo',
    pluginsRescan: 'மீண்டும் ஸ்கேன் செய்',
    pluginsRescanFailed: 'மீண்டும் ஸ்கேன் செய்வது தோல்வியுற்றது',
    pluginsStatusDisabled: 'முடக்கப்பட்டது',
    pluginsStatusEnabled: 'செயல்படுத்தப்பட்டது',
    pluginsSearchFailed: 'GitHub தேடல் தோல்வியுற்றது',
    pluginsDiscoverAction: query => `"${query}"-க்கு GitHub-இல் தேடுங்கள்`,
    pluginsDiscoverResults: (n, query) => `openamer-plugin எனக் குறியிடப்பட்ட ${n} சேமிப்பகங்கள் "${query}" க்கானவை`,
    pluginsDiscoverEmpty: query =>
      `"${query}"-க்கு GitHub-இல் எதுவும் இல்லை — இந்தத் தேடல் openamer-plugin தலைப்பைக் கொண்ட களஞ்சியங்களை மட்டுமே கண்டறியும், மேலும் அங்கீகரிக்கப்படாத GitHub தேடலுக்குக் கட்டுப்பாடுகள் உள்ளன. அதற்குப் பதிலாக மேலே சரியான உரிமையாளர்/களஞ்சியத்தை நிறுவுங்கள்.`,
    pluginsStatusInactive: 'செயலற்றது',
    pluginsToggleFailed: 'செருகுநிரல் நிலையை மாற்ற முடியவில்லை'
  },
  commandCenter: {
    branches: 'கிளைகள்',
    commands: 'கமாண்டுகள்',
    commandCenter: 'கட்டுப்பாட்டு மையம்',
    appearance: 'தோற்றம்',
    settings: 'அமைப்புகள்',
    changeTheme: 'தீம் மாற்று',
    changeColorMode: 'நிற முறையை மாற்று…',
    pets: {
      title: 'விலங்குகள்',
      placeholder: 'விலங்குகளைத் தேடு…',
      loading: 'petdex தளக்காட்சி ஏற்றப்படுகிறது…',
      error: 'petdex தளக்காட்சியை அணுக முடியவில்லை.',
      staleBackend:
        'விலங்குகளைப் பயன்படுத்த OpenAmer-ஐ மீண்டும் தொடங்கவும் — பின்புற அமைப்பு இந்த அம்சத்திற்கு முன்பானது.',
      empty: 'பொருந்தும் விலங்குகள் இல்லை.',
      turnOff: 'அணை',
      turnOn: 'இயக்கு',
      installed: 'நிறுத்தப்பட்டது',
      generatedTag: 'உருவாக்கப்பட்டது',
      adoptFailed: 'அந்த விலங்கைத் தத்தெடுக்க முடியவில்லை.',
      toggleFailed: 'விலங்கை இயக்கவோ அணைக்கவோ முடியவில்லை.',
      noneAvailable: 'விலங்குகள் எதுவும் கிடைப்பதில்லை — நிறுத்த ஒன்றைத் தேர்ந்தெடுக்கவும்.'
    },
    generatePet: {
      title: 'ஒரு விலங்கை உருவாக்கு',
      placeholder: 'உருவாக்க ஒரு விலங்கை விவரிக்கவும்…',
      promptHint: 'நான்கு தோற்றங்களை வரைவைக்க உரையைத் தட்டச்சு செய்து, Enter அழுத்தவும்.',
      readyHint: 'உங்கள் விவரத்திலிருந்து நான்கு தோற்றங்களை வரைவைக்க Enter அழுத்தவும்.',
      generate: 'உருவாக்கு',
      generating: 'உருவாக்கப்படுகிறது…',
      retry: 'மீண்டும் முயற்சிக்கவும்',
      hatch: 'முட்டைக்கட்டு',
      spawning: 'தோன்றுகிறது…',
      hatching: 'உங்கள் விலங்கு முட்டைக்கட்டப்படுகிறது…',
      hatchingSub: 'அதை உயிர்ப்புபடுத்தப்படுகிறது…',
      hatched: 'அது முட்டைக்கட்டியது!',
      hatchComposing: 'துண்டுகள் சேர்க்கப்படுகின்றன…',
      hatchSaving: 'கிட்டத்தட்ட முடிந்தது…',
      namePlaceholder: 'உங்கள் விலங்குக்குப் பெயர் இடுங்கள்',
      staleBackend: 'விலங்குகளை உருவாக்க OpenAmer-ஐப் புதுப்பித்துக்கொள்ளுங்கள்.',
      backgroundHint: 'இதை நீங்கள் மூடலாம் — முடிந்ததும் OpenAmer உங்களுக்கு அறிவிக்கும்.',
      slowProviderHint: 'இதற்குச் சில நிமிடங்கள் ஆகலாம்',
      remix: 'மீளமை',
      remixConfirmTitle: 'இந்தத் தோற்றத்தை மீளமைக்கவா?',
      hatchRow: (_state, done, total) => `உருக்கம் ${done} / ${total} வரைகிறது…`,
      remixConfirmBody:
        'இதைத் தொடக்கப் புள்ளியாகக் கொண்டு புதிய வரைவுகள் உருவாக்கப்படும். இதற்கு சில நிமிடங்கள் ஆகலாம்.',
      genericError: 'உருவாக்கம் தோல்வியடைந்தது — மீண்டும் முயலவும் அல்லது பரிந்துரையைத் தேர்ந்தெடுக்கவும்.',
      referenceImageTooLarge: 'குறிப்புப் படம் மிகப் பெரியது. 16 MB-க்குக் குறைவானதைப் பயன்படுத்தவும்.',
      referenceImageInvalid: 'அந்தக் குறிப்புப் படத்தைப் படிக்க முடியவில்லை. PNG, JPG, WebP அல்லது GIF முயலவும்.',
      adopt: 'ஏற்றுக்கொள்',
      startOver: 'மீண்டும் தொடங்கு'
    },
    close: 'கட்டளை மையத்தை மூடு',
    paletteTitle: 'கட்டளைத் தட்டு',
    back: 'பின்செல்',
    searchPlaceholder: 'அமர்வுகள், காட்சிகள், செயல்களைத் தேடு',
    goTo: 'இதற்குச் செல்',
    goToSession: 'அமர்வுக்குச் செல்',
    startInBranch: branch => `${branch} இல் புதிய உரையாடல்`,
    installTheme: {
      title: 'தீம் நிறுவு…',
      pageTitle: 'தீம் நிறுவு',
      placeholder: 'VS Code Marketplace-இல் தேடு...',
      loading: 'Marketplace-இல் தேடுகிறது...',
      error: 'Marketplace-ஐ அணுக முடியவில்லை.',
      empty: 'பொருந்தும் தீம்கள் இல்லை.',
      install: 'நிறுவு',
      installing: 'நிறுவுகிறது...',
      installed: 'நிறுவப்பட்டது',
      installs: count => `${count} நிறுவல்கள்`
    },
    settingsFields: 'அமைப்புப் புலங்கள்',
    mcpServers: 'MCP சேவையகங்கள்',
    archivedChats: 'காப்பகப்படுத்தப்பட்ட அரட்டைகள்',
    sections: {
      maintenance: 'பராமரிப்பு',
      sessions: 'அமர்வுகள்',
      system: 'சிஸ்டம்',
      usage: 'பயன்பாடு'
    },
    sectionDescriptions: {
      maintenance: 'கண்டறிதல், காப்புப்பிரதிகள், கியூரேட்டர் மற்றும் நினைவகத் தரவு',
      sessions: 'அமர்வுகளைத் தேடி நிர்வகிக்கவும்',
      system: 'நிலை, பதிவுகள் மற்றும் சிஸ்டம் செயல்கள்',
      usage: 'டோக்கன், செலவு மற்றும் திறன் செயல்பாடு காலப்போக்கில்'
    },
    nav: {
      newChat: {
        title: 'புதிய அமர்வு',
        detail: 'புதிய அமர்வைத் தொடங்கு'
      },
      settings: {
        title: 'அமைப்புகள்',
        detail: 'OpenAmer டெஸ்க்டாப்பை உள்ளமைக்கவும்'
      },
      skills: {
        title: 'திறன்கள்',
        detail: 'திறன்கள், கருவிகள் மற்றும் MCP சேவையகங்கள்'
      },
      messaging: {
        title: 'செய்தியிடல்',
        detail: 'Telegram, Slack, Discord மற்றும் பலவற்றை அமைக்கவும்'
      },
      artifacts: {
        title: 'ஆர்டிஃபாக்ட்கள்',
        detail: 'உருவாக்கப்பட்ட வெளியீடுகளை உலாவுக'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'அமர்வுகள் பலகம்',
        detail: 'அமர்வுகளைத் தேடி, பின் செய்து நிர்வகிக்கவும்'
      },
      system: {
        title: 'அமைப்பு பலகம்',
        detail: 'கேட்வே நிலை, பதிவுகள், மறுதொடக்கம்/புதுப்பிப்பு'
      },
      usage: {
        title: 'பயன்பாட்டு பலகம்',
        detail: 'டோக்கன், செலவு, திறன் செயல்பாடு'
      }
    },
    providerNavigate: 'வழிசெலுத்து',
    providerSessions: 'அமர்வுகள்',
    refresh: 'புதுப்பி',
    refreshing: 'புதுப்பிக்கிறது...',
    noResults: 'பொருந்தும் முடிவுகள் இல்லை.',
    pinSession: 'அமர்வைப் பின் செய்',
    unpinSession: 'அமர்வைப் பின் நீக்கு',
    exportSession: 'அமர்வை ஏற்றுமதி செய்',
    deleteSession: 'அமர்வை நீக்கு',
    noSessions: 'இன்னும் அமர்வுகள் இல்லை.',
    gatewayRunning: 'செய்தி கேட்வே இயங்குகிறது',
    gatewayStopped: 'செய்தி கேட்வே நிறுத்தப்பட்டது',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · செயலில் உள்ள அமர்வுகள் ${count}`,
    restartGateway: 'கேட்வேயை மறுதொடக்கம் செய்',
    gatewayRestartFailed: 'கேட்வே மறுதொடக்கம் தோல்வியடைந்தது.',
    updateOpenAmer: 'OpenAmer ஐப் புதுப்பி',
    actionRunning: 'இயங்குகிறது',
    actionDone: 'முடிந்தது',
    actionFailed: 'தோல்வி',
    actionStartedWaiting: 'செயல் தொடங்கியது, நிலைக்காகக் காத்திருக்கிறது...',
    loadingStatus: 'நிலை ஏற்றப்படுகிறது...',
    recentLogs: 'சமீபத்திய பதிவுகள்',
    noLogs: 'இன்னும் பதிவுகள் ஏற்றப்படவில்லை.',
    days: count => `${count} நா`,
    statSessions: 'அமர்வுகள்',
    statApiCalls: 'API அழைப்புகள்',
    statTokens: 'உள்ளீடு/வெளியீடு டோக்கன்கள்',
    statCost: 'மதிப்பிடப்பட்ட செலவு',
    actualCost: cost => `உண்மையான ${cost}`,
    loadingUsage: 'பயன்பாடு ஏற்றப்படுகிறது...',
    noUsage: period => `கடந்த ${period} நாட்களில் பயன்பாடு இல்லை.`,
    retry: 'மீண்டும் முயற்சி',
    dailyTokens: 'தினசரி டோக்கன்கள்',
    input: 'உள்ளீடு',
    output: 'வெளியீடு',
    noDailyActivity: 'தினசரி செயல்பாடு இல்லை.',
    topModels: 'முன்னணி மாடல்கள்',
    noModelUsage: 'இன்னும் மாடல் பயன்பாடு இல்லை.',
    topSkills: 'முதன்மைத் திறன்கள்',
    noSkillActivity: 'இன்னும் திறன் செயல்பாடு இல்லை.',
    actions: count => `${count} செயல்கள்`,
    logFile: 'பதிவு கோப்பு',
    logLevel: 'நிலை',
    logSearchPlaceholder: 'பதிவு வரிகளை வடிகட்டு...',
    maintenance: {
      runOps: 'கண்டறிதல்',
      doctor: 'Doctor-ஐ இயக்கு',
      doctorDesc: 'நிறுவல், கட்டமைப்பு மற்றும் வழங்குநர்களின் ஆரோக்கியத்தைச் சரிபார்',
      securityAudit: 'பாதுகாப்பு தணிக்கை',
      securityAuditDesc: 'ஆபத்தான அமைப்புகளுக்காக கட்டமைப்பு மற்றும் திறன்களை ஸ்கேன் செய்',
      backup: 'காப்புப்பிரதி உருவாக்கு',
      backupDesc: 'கட்டமைப்பு, நினைவுகள், திறன்கள் மற்றும் அமர்வுகளை ஜிப் செய்',
      debugShare: 'பிழைத்திருத்தப் பகிர்வு',
      debugShareDesc:
        'திருத்தப்பட்ட அறிக்கை + பதிவுகளைப் பதிவேற்றி, பகிரக்கூடிய இணைப்புகளைப் பெறு (6 மணி நேரத்தில் தானாக நீக்கப்படும்)',
      debugShareRunning: 'பிழைத்திருத்த அறிக்கை பதிவேற்றப்படுகிறது...',
      debugShareLinks: 'பகிர்வு இணைப்புகள்',
      debugShareFailed: 'பிழைத்திருத்தப் பகிர்வு தோல்வியடைந்தது',
      copyLink: 'இணைப்பை நகலெடு',
      linkCopied: 'இணைப்பு நகலெடுக்கப்பட்டது',
      curator: 'திறன் தொகுப்பாளர்',
      curatorDesc: 'காலாவதியான முகவர்-உருவாக்கிய திறன்களை காப்பகப்படுத்தும் பின்னணி மதிப்பாய்வு',
      curatorPaused: 'இடைநிறுத்தப்பட்டது',
      curatorActive: 'செயலில்',
      curatorDisabled: 'முடக்கப்பட்டது',
      curatorLastRun: when => `கடைசியாக இயங்கியது ${when}`,
      curatorNeverRan: 'ஒருபோதும் இயங்கவில்லை',
      pause: 'இடைநிறுத்து',
      resume: 'தொடர்',
      runNow: 'இப்போது இயக்கு',
      memoryData: 'நினைவக தரவு',
      memoryDataDesc: 'ஒவ்வொரு அமர்விலும் உட்செலுத்தப்படும் உள்ளமைந்த நினைவகக் கோப்புகள்',
      memoryProvider: name => `செயலில் உள்ள வழங்குநர்: ${name}`,
      builtinMemory: 'உள்ளமைந்த',
      memoryFile: 'முகவர் நினைவகம் (MEMORY.md)',
      userFile: 'பயனர் சுயவிவரம் (USER.md)',
      bytes: size => size,
      empty: 'காலி',
      resetMemory: 'நினைவகத்தை மீட்டமை',
      resetUser: 'சுயவிவரத்தை மீட்டமை',
      resetAll: 'இரண்டையும் மீட்டமை',
      resetConfirm: target => `${target} ஐ நீக்க வேண்டுமா? இதை மாற்ற முடியாது.`,
      resetDone: files => `${files} நீக்கப்பட்டது.`,
      resetFailed: 'நினைவக மீட்டமைப்பு தோல்வியடைந்தது',
      actionStarted: name => `${name} தொடங்கியது — பதிவின் புதிய வரிகளைக் கண்காணிக்கிறது...`,
      actionFailed: name => `${name} தொடங்கவில்லை`,
      running: 'இயங்குகிறது...',
      viewLog: 'செயல் பதிவு'
    }
  },
  profiles: {
    soulSaved: 'SOUL.md சேமிக்கப்பட்டது',
    failedLoad: 'சுயவிவரங்களை ஏற்ற முடியவில்லை',
    failedDelete: 'சுயவிவரத்தை நீக்க முடியவில்லை',
    failedCopy: 'அமைப்பு கட்டளையை நகலெடுக்க முடியவில்லை',
    failedLoadSoul: 'SOUL.md ஐ ஏற்ற முடியவில்லை',
    failedSaveSoul: 'SOUL.md ஐ சேமிக்க முடியவில்லை',
    failedCreate: 'சுயவிவரத்தை உருவாக்க முடியவில்லை',
    failedRename: 'சுயவிவரத்தின் பெயரை மாற்ற முடியவில்லை',
    close: 'சுயவிவரங்களை மூடு',
    nameHint:
      'சிறிய எழுத்துகள், இலக்கங்கள், இணைப்புக்கோடுகள் மற்றும் அடிக்கோடுகள். எழுத்து அல்லது இலக்கத்தில் தொடங்க வேண்டும்.',
    title: 'சுயவிவரங்கள்',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'சுயவிவரங்களைத் தேடு...',
    loading: 'சுயவிவரங்கள் ஏற்றப்படுகின்றன...',
    newProfile: 'புதிய சுயவிவரம்',
    allProfiles: 'அனைத்து சுயவிவரங்கள்',
    showAllProfiles: 'அனைத்து சுயவிவரங்களையும் காட்டு',
    switchToProfile: name => `${name} க்கு மாறவும்`,
    manageProfiles: 'சுயவிவரங்களை நிர்வகி…',
    actionsFor: name => `${name}க்கான செயல்கள்`,
    color: 'நிறம்…',
    colorFor: name => `${name} க்கான நிறம்`,
    setColor: color => `நிறத்தை ${color} என அமைக்கவும்`,
    autoColor: 'தானியங்கு',
    noProfiles: 'இன்னும் சுயவிவரங்கள் இல்லை.',
    selectPrompt: 'விவரங்களைக் காண ஒரு சுயவிவரத்தைத் தேர்ந்தெடு.',
    refresh: 'சுயவிவரங்களைப் புதுப்பி',
    refreshing: 'சுயவிவரங்கள் புதுப்பிக்கப்படுகின்றன',
    default: 'இயல்புநிலை',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'சூழல்',
    defaultBadge: 'இயல்புநிலை',
    rename: 'மறுபெயரிடு',
    renameMenu: 'மறுபெயரிடு…',
    editSoul: 'SOUL.md ஐத் திருத்து…',
    copySetup: 'அமைப்பை நகலெடு',
    copying: 'நகலெடுக்கிறது...',
    modelLabel: 'மாடல்',
    skillsLabel: 'திறன்கள்',
    notSet: 'அமைக்கப்படவில்லை',
    soulDesc: 'இந்தச் சுயவிவரத்தில் உள்ளமைக்கப்பட்ட சிஸ்டம் ப்ராம்ப்ட் மற்றும் ஆளுமை வழிமுறைகள்.',
    soulOptional: 'விருப்பத்தேர்வு',
    soulPlaceholder: mode => `இந்த சுயவிவரத்திற்கான கணினி தூண்டுதல் / ஆளுமை.
${mode} இயல்பாக இருக்க காலியாக விடவும்.`,
    soulPlaceholderCloned: 'நகலெடுக்கப்பட்டது',
    soulPlaceholderEmpty: 'காலி',
    unsavedChanges: 'சேமிக்கப்படாத மாற்றங்கள்',
    loadingSoul: 'SOUL.md ஏற்றப்படுகிறது...',
    emptySoul: 'காலியான SOUL.md — ஆளுமையை எழுதத் தொடங்குங்கள்...',
    saving: 'சேமிக்கிறது...',
    saveSoul: 'SOUL.md சேமி',
    deleteTitle: 'சுயவிவரத்தை நீக்கவா?',
    deleteDescPrefix: 'இது நீக்கும்',
    deleteDescMid: 'மற்றும் அதன்',
    deleteDescSuffix: 'கோப்பகத்தை அகற்றும். இதைச் செயல்தவிர்க்க முடியாது.',
    deleting: 'நீக்குகிறது...',
    createDesc: 'சுயவிவரங்கள் தனித்தனி OpenAmer சூழல்கள்: தனி கட்டமைப்பு, திறன்கள் மற்றும் SOUL.md.',
    nameLabel: 'பெயர்',
    cloneFrom: 'இதிலிருந்து நகலெடு',
    cloneFromNone: 'எதுவுமில்லை (காலி)',
    cloneFromDesc: 'தேர்ந்தெடுத்த மூல சுயவிவரத்திலிருந்து config, skills மற்றும் SOUL.md ஆகியவற்றை நகலெடுக்கிறது.',
    cloneFromDefault: 'இயல்புநிலையிலிருந்து நகலெடு',
    cloneFromDefaultDesc:
      'உங்கள் இயல்புநிலை சுயவிவரத்திலிருந்து config, skills மற்றும் SOUL.md ஆகியவற்றை நகலெடுக்கவும்.',
    invalidName: hint => `தவறான பெயர். ${hint}`,
    nameRequired: 'பெயர் தேவை.',
    creating: 'உருவாக்குகிறது...',
    createAction: 'சுயவிவரத்தை உருவாக்கு',
    renameTitle: 'சுயவிவரத்தை மறுபெயரிடு',
    renameDescPrefix: 'மறுபெயரிடுவது சுயவிவர அடைவையும், இதில் உள்ள எந்த wrapper scripts-ஐயும் புதுப்பிக்கிறது',
    renameDescSuffix: '.',
    newNameLabel: 'புதிய பெயர்',
    renaming: 'மறுபெயரிடுகிறது...',
    created: 'சுயவிவரம் உருவாக்கப்பட்டது',
    renamed: 'சுயவிவரம் மறுபெயரிடப்பட்டது',
    deleted: 'சுயவிவரம் நீக்கப்பட்டது',
    setupCopied: 'அமைப்பு கட்டளை நகலெடுக்கப்பட்டது'
  },
  cron: {
    close: 'Cron ஐ நிறுத்து',
    title: 'திட்டமிடப்பட்ட பணிகள்',
    search: 'Cron பணிகளைத் தேடு...',
    loading: 'Cron பணிகள் ஏற்றப்படுகின்றன...',
    states: {
      enabled: 'இயக்கப்பட்டது',
      scheduled: 'திட்டமிடப்பட்டது',
      running: 'இயங்குகிறது',
      paused: 'இடைநிறுத்தப்பட்டது',
      disabled: 'முடக்கப்பட்டது',
      error: 'பிழை',
      completed: 'முடிந்தது'
    },
    deliveryLabels: {
      local: 'இந்த டெஸ்க்டாப்',
      email: 'மின்னஞ்சல்',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    scheduleLabels: {
      daily: 'தினமும்',
      weekdays: 'வார நாட்களில்',
      weekly: 'வாராந்திரம்',
      monthly: 'மாதாந்திரம்',
      hourly: 'மணிநேரம்',
      'every-15-minutes': 'ஒவ்வொரு 15 நிமிடங்களுக்கும்',
      custom: 'தனிப்பயன்'
    },
    scheduleHints: {
      daily: 'தினமும் மாலை 9:00 மணிக்கு',
      weekdays: 'திங்கட்கொள்ளது முதல் வியாழக்கிழமை வரை மாலை 9:00 மணிக்கு',
      weekly: 'ஒவ்வொரு திங்கட்கிழமும் மாலை 9:00 மணிக்கு',
      monthly: 'ஒவ்வொரு மாதத்தின் முதல் நாளில் மாலை 9:00 மணிக்கு',
      hourly: 'ஒவ்வொரு மணி நேரத்தின் தொடக்கத்தில்',
      'every-15-minutes': 'ஒவ்வொரு 15 நிமிடங்களுக்கும்',
      custom: 'Cron தொடரியல் அல்லது இயற்கை மொழி'
    },
    days: {
      '0': 'ஞாயிறு',
      '1': 'திங்கட்கிழமை',
      '2': 'செவ்வாய்',
      '3': 'புதன்',
      '4': 'வியாழன்',
      '5': 'வெள்ளிக்கிழமை',
      '6': 'சனிக்கிழமை',
      '7': 'ஞாயிற்றுக்கிழமை'
    },
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    dayFallback: value => `நாள் ${value}`,
    everyDayAt: time => `தினமும் ${time} மணிக்கு`,
    weekdaysAt: time => `வேலை நாட்களில் ${time} மணிக்கு`,
    everyDayOfWeekAt: (day, time) => `ஒவ்வொரு ${day} அன்று ${time} மணிக்கு`,
    monthlyOnDayAt: (dayOfMonth, time) => `மாதந்தோறும் ${dayOfMonth} ஆம் தேதி ${time} மணிக்கு`,
    topOfHour: 'ஒவ்வொரு மணி நேரத்தின் தொடக்கத்திலும்',
    everyHourAt: minute => `ஒவ்வொரு மணிநேரமும் :${minute} மணிக்கு`,
    newCron: 'புதிய க்ரோன்',
    emptyDescNew:
      'க்ரோன் வெளிப்பாட்டில் இயங்க ஒரு கேள்வியைத் திட்டமிடுங்கள். OpenAmer அதை இயக்கி, நீங்கள் தேர்ந்தெடுக்கும் இலக்குக்கு முடிவுகளை வழங்கும்.',
    emptyDescSearch: 'பரந்த தேடல் வினவலை முயற்சிக்கவும்.',
    emptyTitleNew: 'இன்னும் திட்டமிடப்பட்ட பணிகள் இல்லை',
    emptyTitleSearch: 'பொருத்தங்கள் இல்லை',
    last: 'கடைசி:',
    next: 'அடுத்து:',
    noRuns: 'இன்னும் இயக்கங்கள் இல்லை',
    manage: 'நிர்வகி',
    showRuns: 'இயக்கங்களைக் காட்டு',
    hideRuns: 'இயக்கங்களை மறை',
    runHistory: 'இயக்க வரலாறு',
    actionsFor: title => `${title}க்கான செயல்கள்`,
    actionsTitle: 'க்ரோன் பணி செயல்கள்',
    resume: 'க்ரோனைத் தொடர்',
    pause: 'க்ரோனை இடைநிறுத்து',
    resumeTitle: 'தொடர்',
    pauseTitle: 'இடைநிறுத்து',
    triggerNow: 'இப்போது தூண்டு',
    edit: 'cron திருத்து',
    deleteTitle: 'cron பணியை நீக்கவா?',
    deleteDescPrefix: 'இது நீக்கும்',
    deleteDescSuffix: 'நிரந்தரமாக. இது உடனடியாக இயங்குவதை நிறுத்தும்.',
    deleting: 'நீக்குகிறது...',
    resumed: 'cron மீண்டும் தொடங்கியது',
    paused: 'cron இடைநிறுத்தப்பட்டது',
    triggered: 'cron தூண்டப்பட்டது',
    deleted: 'cron நீக்கப்பட்டது',
    created: 'cron உருவாக்கப்பட்டது',
    updated: 'cron புதுப்பிக்கப்பட்டது',
    failedLoad: 'cron பணிகளை ஏற்ற முடியவில்லை',
    failedUpdate: 'cron பணியைப் புதுப்பிக்க முடியவில்லை',
    failedTrigger: 'cron பணியைத் தூண்ட முடியவில்லை',
    failedDelete: 'cron பணியை நீக்க முடியவில்லை',
    failedSave: 'cron பணியைச் சேமிக்க முடியவில்லை',
    editTitle: 'cron பணியைத் திருத்து',
    createTitle: 'புதிய cron பணி',
    editDesc: 'அட்டவணை, ப்ராம்ப்ட் அல்லது டெலிவரி இலக்கைப் புதுப்பிக்கவும். மாற்றங்கள் அடுத்த இயக்கத்தில் பொருந்தும்.',
    createDesc:
      'ஒரு ப்ராம்ப்டை தானாக இயக்க அட்டவணைப்படுத்தவும். cron தொடரியல் அல்லது "ஒவ்வொரு 15 நிமிடங்களுக்கும்" போன்ற இயல்பான சொற்றொடரைப் பயன்படுத்தவும்.',
    nameLabel: 'பெயர்',
    namePlaceholder: 'காலை அறிக்கை',
    promptLabel: 'ப்ராம்ப்ட்',
    promptPlaceholder: 'எனது படிக்காத Slack த்ரெட்களைச் சுருக்கி, முதல் 5ஐ எனக்கு மின்னஞ்சல் செய்யவும்...',
    frequencyLabel: 'அதிர்வெண்',
    deliverLabel: 'டெலிவரி இலக்கு',
    deliverNeedsHomeChannel: 'முதலில் ஒரு ஹோம் சேனலை அமைக்கவும்',
    modelLabel: 'மாடல்',
    modelDefault: 'இயல்புநிலை (உலகளாவிய மாடல்)',
    customScheduleLabel: 'தனிப்பயன் அட்டவணை',
    customPlaceholder: '0 9 * * * அல்லது வாரநாட்களில் காலை 9 மணிக்கு',
    customHint:
      'Cron வெளிப்பாடு, அல்லது "ஒவ்வொரு மணி நேரமும்" அல்லது "வாரநாட்களில் காலை 9 மணிக்கு" போன்ற சொற்றொடர்கள்.',
    optional: 'விருப்பத்தேர்வு',
    promptRequired: 'ப்ராம்ப்ட் தேவை.',
    promptScheduleRequired: 'ப்ராம்ப்ட் மற்றும் அட்டவணை தேவை.',
    scheduleRequired: 'அட்டவணை தேவை.',
    scriptOnlyEditHint: 'ஸ்கிரிப்ட்-மட்டும் வேலை (AI ப்ராம்ப்ட் இல்லை). வேலை ஐடி:',
    saveChanges: 'மாற்றங்களைச் சேமி',
    createAction: 'cron உருவாக்கு',
    tabs: {
      jobs: 'பணிகள்',
      blueprints: 'புளூபிரிண்ட்கள்'
    },
    blueprints: {
      tab: 'புளூபிரிண்ட்கள்',
      startFrom: 'இதிலிருந்து தொடங்கு',
      custom: 'தனிப்பயன்',
      subtitle: 'தயார் தானியங்கிகள்',
      dialogDesc: 'விவரங்களை நிரப்பி திட்டமிடுங்கள்.',
      scheduleIt: 'திட்டமிடு',
      scheduling: 'திட்டமிடுகிறது...',
      scheduled: 'புளூபிரிண்ட் திட்டமிடப்பட்டது',
      loading: 'புளூபிரிண்ட்கள் ஏற்றப்படுகின்றன...',
      failedLoad: 'புளூபிரிண்ட்களை ஏற்ற முடியவில்லை',
      emptyTitle: 'புளூபிரிண்ட்கள் எதுவும் இல்லை',
      emptyDesc: 'இந்த பின்தளத்தில் தானியங்கி புளூபிரிண்ட்கள் எதுவும் இல்லை.'
    },
    runOk: 'சரி',
    runFailed: 'தோல்வியடைந்தது'
  },
  composer: {
    queueStuckTitle: 'வரிசையில் இருந்த செய்தி அனுப்பப்படவில்லை',
    queueStuckBody:
      'வரிசையில் இருந்த ஒரு சுற்று தொடர்ந்து அனுப்ப முடியவில்லை. அது இன்னும் வரிசையில் உள்ளது — மீண்டும் அனுப்ப முயற்சிக்கவும்.',
    previewUnavailable: 'முன்னோட்டம் கிடைக்கவில்லை',
    dictating: 'பதிவு செய்கிறது',
    preparingAudio: 'ஒலியைத் தயாரிக்கிறது',
    speakingResponse: 'பதிலைப் பேசுகிறது',
    readingAloud: 'உரக்கப் படிக்கிறது',
    themeSuggestions: 'டெஸ்க்டாப் தீம் பரிந்துரைகள்',
    noMatchingThemes: 'பொருந்தும் தீம்கள் இல்லை.',
    themeTryPre: 'முயற்சிக்கவும்',
    themeTryPost: '.',
    attachLabel: 'இணைக்க',
    files: 'கோப்புகள்…',
    folder: 'கோப்புறை…',
    images: 'படங்கள்…',
    pasteImage: 'படத்தை ஒட்டு',
    promptSnippets: 'குறிப்பு முன்னோடிகள்…',
    tipPre: 'குறிப்பு:',
    tipPost: 'இல் தட்டச்சு செய்து கோப்புகளை நேரடியாகக் குறிப்பிடவும்.',
    snippetsTitle: 'குறிப்பு முன்னோடிகள்',
    snippetsDesc: 'தொடக்கக் குறிப்பைத் தேர்ந்தெடுத்து உருவாக்கிக்கு சேர்க்கவும்.',
    dropFiles: 'இணைக்கக் கோப்புகளை விடுங்கள்',
    dropSession: 'இந்த சாட்டை இணைக்க இங்கு விடுங்கள்',
    snippets: {
      codeReview: {
        label: 'குறியீட்டு மதிப்பாய்வு',
        description:
          'மீளச்சிகள், மறக்கப்பட்ட விதிமுறை நிலைகள் மற்றும் குறைந்த சோதனைகளைக் கண்டறிய மூல மாற்றத்தை மதிப்பாய்வு செய்யவும்.',
        text: 'பிழைகள், மீளச்சிகள் மற்றும் குறைந்த சோதனைகள் இருக்கின்றனவா என்பதை மதிப்பாய்வு செய்யவும்.'
      },
      implementationPlan: {
        label: 'செயல்பாட்டுத் திட்டம்',
        description: 'குறியீட்டைத் தொடுவதற்கு முன் ஒரு அணுகலை வரைபடமாகக் காட்டுங்கள்.',
        text: 'குறியீட்டை மாற்றுவதற்கு முன் சுருக்கமான செயல்பாட்டுத் திட்டத்தை வழங்கவும்.'
      },
      explainThis: {
        label: 'விளக்குக',
        description:
          'தேர்ந்தெடுக்கப்பட்ட குறியீட்டு எப்படி செயல்படுகிறது என்பதை விளக்கி முக்கிய கோப்புகளுடன் இணைக்கவும்.',
        text: 'இது எப்படி செயல்படுகிறது என்பதை விளக்கி முக்கிய கோப்புகளைச் சுட்டிக்காட்டவும்.'
      }
    },
    message: 'செய்தி',
    wakingProfile: profile => `${profile}-ஐ எழுப்புகிறது…`,
    placeholderStarting: 'OpenAmer தொடங்குகிறது...',
    placeholderReconnecting: 'OpenAmer உடன் மீண்டும் இணைகிறது…',
    placeholderFollowUp: 'தொடர்ச்சி அனுப்பு',
    newSessionPlaceholders: [
      'நாம் எதை உருவாக்குகிறோம்?',
      'OpenAmer-க்கு ஒரு பணியைக் கொடுங்கள்',
      'உங்கள் மனதில் என்ன உள்ளது?',
      'உங்களுக்கு என்ன தேவை என்பதை விவரிக்கவும்',
      'நாம் எதைக் கையாள வேண்டும்?',
      'எது வேண்டுமானாலும் கேளுங்கள்',
      'ஒரு இலக்குடன் தொடங்குங்கள்'
    ],
    followUpPlaceholders: [
      'தொடர் கேள்வியைச் சமர்ப்பிக்கவும்',
      'கூடுதல் சூழலைச் சேர்க்கவும்',
      'கோரிக்கையை மேம்படுத்தவும்',
      'அடுத்து என்ன?',
      'தொடர்ந்து செல்லுங்கள்',
      'இன்னும் முன்னேற்றுங்கள்',
      'சரிசெய்யவும் அல்லது தொடரவும்'
    ],
    startVoice: 'குரல் உரையாடலைத் தொடங்கு',
    queueMessage: 'செய்தியை வரிசைப்படுத்து',
    steer: 'தற்போதைய இயக்கத்தை வழிநடத்து',
    stop: 'நிறுத்து',
    send: 'அனுப்பு',
    speaking: 'பேசுகிறது',
    transcribing: 'எழுத்தாக்குகிறது',
    thinking: 'சிந்திக்கிறது',
    muted: 'முடக்கப்பட்டது',
    listening: 'கேட்கிறது',
    muteMic: 'ஒலிவாங்கியை முடக்கு',
    unmuteMic: 'ஒலிவாங்கியை இயக்கு',
    stopListening: 'கேட்பதை நிறுத்தி அனுப்பு',
    stopShort: 'நிறுத்து',
    endConversation: 'குரல் உரையாடலை முடி',
    endShort: 'முடி',
    stopDictation: 'எழுத்துப்படிவை நிறுத்து',
    transcribingDictation: 'எழுத்துப்படிவை எழுத்தாக்குகிறது',
    voiceDictation: 'குரல் எழுத்துப்படிவு',
    speakReplies: 'பதில்களை சத்தமாக படி',
    stopSpeakingReplies: 'பதில்களை சத்தமாக படிப்பதை நிறுத்து',
    lookupLoading: 'தேடுகிறது…',
    lookupNoMatches: 'பொருத்தங்கள் இல்லை.',
    lookupTry: 'முயற்சி',
    lookupOr: 'அல்லது',
    commonCommands: 'பொதுவான கட்டளைகள்',
    hotkeys: 'விரைவு விசைகள்',
    helpFooter: 'முழுப் பலகத்தைத் திறக்கும் · backspace மூடும்',
    commandDescs: {
      '/help': 'கட்டளைகள் + விரைவு விசைகளின் முழுப் பட்டியல்',
      '/clear': 'புதிய அமர்வைத் தொடங்கு',
      '/resume': 'முந்தைய அமர்வைத் தொடர்',
      '/details': 'பதிவு விவர அளவைக் கட்டுப்படுத்து',
      '/copy': 'தேர்வை அல்லது கடைசி உதவியாளர் செய்தியை நகலெடு',
      '/quit': 'openamer இலிருந்து வெளியேறு'
    },
    hotkeyDescs: {
      'composer.mention': 'கோப்புகள், கோப்புறைகள், urls, git ஆகியவற்றைக் குறிப்பிடு',
      'composer.slash': 'slash கட்டளைத் தட்டு',
      'composer.help': 'இந்த விரைவு உதவி (delete மூடும்)',
      'composer.sendNewline': 'அனுப்பு · புதிய வரிக்கு Shift+Enter',
      'composer.sendQueued': 'அடுத்த வரிசைத் திருப்பத்தை அனுப்பு',
      'keybinds.openPanel': 'அனைத்து விசைப்பலகை குறுக்குவழிகள்',
      'composer.cancel': 'பாப்ஓவரை மூடு · ஓட்டத்தை ரத்துசெய்',
      'composer.history': 'பாப்ஓவர் / வரலாற்றைச் சுழற்று'
    },
    attachUrlTitle: 'ஒரு URL இணைக்கவும்',
    attachUrlDesc: 'OpenAmer பக்கத்தைப் பெற்று இந்தச் சுற்றுக்கான சூழலாகச் சேர்க்கும்.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'முழு URL-ஐச் சேர்க்கவும், எ.கா.',
    attach: 'இணை',
    queued: count => `${count} வரிசையில் உள்ளது`,
    queuedPaused: count => `${count} வரிசையில் உள்ளது — இடைநிறுத்தப்பட்டது`,
    attachmentOnly: 'இணைப்பு-மட்டும் சுற்று',
    emptyTurn: 'காலிச் சுற்று',
    attachments: count => `${count} இணைப்பு${count === 1 ? '' : 's'}`,
    editingInComposer: 'கம்போசரில் திருத்தம்',
    editingQueuedInComposer: 'வரிசைச் சுற்றை கம்போசரில் திருத்துகிறது',
    queueEdit: 'திருத்து',
    queueSendNext: 'அடுத்து',
    queueSend: 'அனுப்பு',
    queueDelete: 'நீக்கு',
    queueResume: 'தொடர்',
    queueResumeTip: 'நிறுத்து மூலம் இடைநிறுத்தப்பட்டது — வரிசைச் சுற்றுகளை அனுப்பத் தொடரவும்',
    previewLabel: label => `${label} முன்னோட்டம்`,
    couldNotPreview: label => `${label}-ஐ முன்னோட்டமாகக் காட்ட முடியவில்லை`,
    removeAttachment: label => `${label}-ஐ நீக்கு`,
    url: 'இணைய முகவரி…',
    promptLab: {
      title: 'புரொம்ட் ஆய்வகம்',
      description: 'தேடுங்கள், தலைப்பு வாரியாக உலவுங்கள், அல்லது உங்கள் சொந்த புரொம்ட்களைச் சேமியுங்கள்.',
      searchPlaceholder: 'புரொம்ட்களைக் கண்டறியுங்கள்',
      saved: 'சேமிக்கப்பட்ட புரொம்ட்கள்',
      savedEmpty: 'இன்னும் சேமிக்கப்பட்ட புரொம்ட்கள் இல்லை',
      topicsTitle: 'தலைப்புகள்',
      showLess: 'குறைவாகக் காட்டு',
      showMore: 'அதிகமாகக் காட்டு',
      filterAll: 'அனைத்தும்',
      filterCore: 'OpenAmer',
      filterOwn: 'என்னுடையவை',
      empty: 'புரொம்ட் பொருத்தங்கள் இல்லை',
      emptyHint: 'வேறு தலைப்பைத் தேர்ந்தெடுங்கள் அல்லது தேடலை அழியுங்கள்.',
      newPrompt: 'புதிய புரொம்ட்',
      newPromptTitle: 'தலைப்பு',
      newPromptBody: '[இடங்களுடன்] புரொம்ட் உரை',
      savePrompt: 'புரொம்டைச் சேமி',
      cancelPrompt: 'ரத்து',
      bookmark: 'புரொம்டைப் புக்குறி செய்',
      unsavePrompt: 'புக்குறியை நீக்கு',
      removePrompt: 'புரொம்டை நீக்கு',
      suggestedByCore: 'OpenAmer பரிந்துரைத்தது',
      createdByYou: 'நீங்கள் உருவாக்கியது',
      insertHint: 'ஒரு புரொம்டைத் தேர்ந்தெடுத்தால் அது தொகுப்பானில் சேர்க்கப்படும்',
      topics: {
        analyze: 'பகுப்பாய்வு செய்',
        ask: 'கேள்',
        assist: 'உதவு',
        followUp: 'தொடர்ச்சி',
        code: 'குறியீடு',
        create: 'உருவாக்கு',
        edit: 'திருத்து',
        learn: 'கற்றுக்கொள்',
        optimize: 'செயல்திறன் பெறு',
        personalize: 'தனிப்பயனாக்கு',
        prepare: 'தயார்',
        troubleshoot: 'சிக்கல் தீர்ப்பு'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: '[purpose] க்காக AI உதவியுடன் செய்யும் ஆய்வையும் கைமுறை ஆய்வையும் ஒப்பிடு: பல strengths, blind spots, மேலும் எந்த சூழலுக்கு எந்த முறை சிறந்தது.',
          title: 'AI-ஐ கைமுறை ஆய்வுடன் ஒப்பிடு'
        },
        'compare-options': {
          body: '[project] க்காக [Option A] மற்றும் [Option B] ஆகியவற்றின் நன்மைகளையும் தீமைகளையும் ஒரே அளவுகோல்களின்படி பட்டியலிடு, பின்னர் காரணத்துடன் ஒன்றைப் பரிந்துரை செய்.',
          title: 'A மற்றும் B தெரிவுகளை ஒப்பிடு'
        },
        'compare-history': {
          body: '[projects or approaches] எவ்வாறு செயல்பட்டன என்பதை [time range] காலத்தில் ஒப்பிடு, இன்னும் பொருந்தும் படிப்பினங்களை எடு.',
          title: 'கடந்தகால செயல்பாட்டை ஒப்பிடு'
        },
        'summarize-differences': {
          body: '[use case] க்காக [tool 1] மற்றும் [tool 2] ஆகியவற்றின் முக்கிய வேறுபாடுகளை அட்டவணையில் சுருக்கம் செய்: திறன், செலவு, முயற்சி, ஆபத்து.',
          title: 'கருவி வேறுபாடுகளை சுருக்கம் செய்'
        },
        'root-cause': {
          body: '[symptom] ஐ ஆய்வு செய்து அடிப்படைக் காரணத்தையும் விளைவு விளக்கத்தையும் பிரிக்க. ஒவ்வொரு கருத்துக்கும் அதைத் தவறென்று நிரூபிக்கும் சரிபாரிப்பைக் குறிப்பிடு.',
          title: 'காரணத்தையும் அறிகுறியையும் பிரிக்க'
        },
        'measure-claim': {
          body: 'எனது கூற்று [claim]. அதை நிரூபிக்கும் அல்லது தவறென்று நிரூபிக்கும் சரியான அளவீட்டை வரையறை செய், பின்னர் அதைச் செய்து எண்ணைத் தெரிவி.',
          title: 'கூற்றை அளவீட்டாக மாற்று'
        },
        'clarify-scope': {
          body: '[task] ஐச் செயல்படுத்துவதற்கு முன், விடைகள் வடிவமைப்பை மிகவும் மாற்றும் ஐந்து கேள்விகளை எனக்குக் கேள்.',
          title: 'கட்டுவதற்கு முன் தெளிவாக்கு'
        },
        'challenge-assumptions': {
          body: 'இந்தத் திட்டம் [area] பற்றிய எந்த அனுபானங்களையும் பட்டியலிடுக. எவை சரிபார்க்கப்பட்டவை, எவை ஊகிகள் என்பதைக் குறிக்குக.',
          title: 'மறைந்த அனுபானங்களை வெளிப்படுத்துக'
        },
        'whats-missing': {
          body: '[goal] முடிந்தது என்று அழைக்க இங்கு எது விடுபட்டுள்ளது? சான்றுகள், சோதனைகள், ஆவணங்கள் மற்றும் பிழை கையாள்வு ஆகியவற்றிலுள்ள இடைவெளிகளைத் தனித்தனியாகக் குறிப்பிடுக.',
          title: 'என்னும் விடுபட்டுள்ளது'
        },
        'decision-record': {
          body: '[decision] குறித்து ஒரு சுருக்கமான முடிவுப் பதிவை எழுதுக: சூழல், கருத்திற்கொள்ளப்பட்ட விருப்பங்கள், தேர்வு, விளைவுகள், அதை எது மாற்றும்.',
          title: 'முடிவுப் பதிவை எழுதுக'
        },
        'second-opinion': {
          body: '[plan or code] குறித்து ஐயமுள்ள விமர்சனையாகச் செயல்படுக. அது முதலில் எங்கே உடைகிறது என்று நீங்கள் பதில் விதிப்பது எது, அதற்கான மிகவும் மலீசான பாதுகாப்பு எது?',
          title: 'இரண்டாவது கருத்தைப் பெறுக'
        },
        'plan-my-day': {
          body: 'இந்தத் திட்டத்தில் திறந்துள்ள பணிகளைத் தாக்கத்தின் அடிப்படையில் வரிசைப்படுத்தி, நான் இன்று செய்ய வேண்டிய மூன்று விஷயங்களைத் தேர்ந்தெடுக, ஒவ்வொன்றுக்கான காரணத்துடன்.',
          title: 'எனது நாளைத் திட்டமிடுக'
        },
        'summarize-thread': {
          body: 'இந்த உரையாடலைச் சுருக்கமாக்குக: எடுத்த முடிவுகள், திறந்த கேள்விகள், அடுத்து என்ன நடக்கும். 150 சொற்களுக்குள் வைத்திருக்கவும்.',
          title: 'இந்த இழையைச் சுருக்கமாக்குக'
        },
        'draft-reply': {
          body: '[message] க்கு எனது குரலில் பதிலைத் தயாரித்துக: குறுகியது, உண்மையானது, நிரப்பும் சொற்கள் இல்லை. அவர்களிடம் இன்னும் தேவைப்படும் ஒரே விஷயத்தைக் குறிப்பிடுக.',
          title: 'பதிலைத் தயாரித்துக'
        },
        checklist: {
          body: '[goal] ஐ ஒரு வரிசைப்படுத்தப்பட்ட பட்டியலாக மாற்றுக, ஒவ்வொரு பொருளுக்கும் ஒரு சரிபார்ப்புப் படி, சான்று இல்லாமல் எதுவும் முடிந்தது எனக் குறிக்க முடியாதபடி.',
          title: 'இதை ஒரு பட்டியலாக மாற்றுக'
        },
        'meeting-notes': {
          body: 'இந்தக் குறிப்புகளை உரிமையாளர் மற்றும் அடுத்த படி உள்ள செயல் பொருட்களாக மாற்றுக, பின்னர் இன்னும் முடிவு செய்யப்படாதவற்றைப் பட்டியலிடுக.',
          title: 'குறிப்புகளைச் செயல்களாக மாற்றுக'
        },
        'resume-work': {
          body: 'இந்தத் திட்டத்தின் தற்போதைய நிலையைப் படித்து, நாம் எங்கே நிறுத்தினோம், என்ன சரிபார்க்கப்பட்டது, அடுத்த ஒரே படி என்ன என்பதைத் துல்லியமாகச் சொல்லுக.',
          title: 'நாம் நிறுத்திய இடத்திலிருந்து தொடர்க'
        },
        'find-open-todos': {
          body: 'இந்தத் திட்டத்தில் TODO, FIXME மற்றும் பாதியாக முடிக்கப்பட்ட குறியீட்டுப் பாதைகளைத் தேடுக, பின்னர் அவற்றை விட்டுவிட்டால் உள்ள ஆபத்தின் அடிப்படையில் வரிசைப்படுத்துக.',
          title: 'திறந்த முனைகளைக் கண்டுபிடியுங்கள்'
        },
        'recap-session': {
          body: '[topic] பற்றிய கடந்த அமர்வைச் சுருக்கமாகக் கூறுக: டிஸ்கில் என்ன மாறியது, எது கூறப்பட்டதே மட்டுமே, எதற்கு இன்னும் சான்று தேவை.',
          title: 'கடந்த அமர்வைச் சுருக்கமாகக் கூறுக'
        },
        'catch-up-changes': {
          body: 'இந்தக் களஞ்சியில் [date or commit] தொடக்கம் என்ன மாறியது என்பதைக் காட்டுக, செயல்பாட்டு மாற்றங்களையும் மறுசீரமாக்கங்களையும் வடிவமைப்பு மாற்றங்களையும் பிரித்துக் காட்டுக.',
          title: 'மாற்றங்களைப் பின்பற்றுங்கள்'
        },
        'restore-context': {
          body: '[task] குறித்த எனது சூழலை repo மற்றும் குறிப்புகளிலிருந்து மீண்டும் உருவாக்குங்கள்: அது என்ன செய்கிறது, எப்படி சோதிக்கப்படுகிறது, பொதுவாக எங்கே உடைகிறது.',
          title: 'எனது சூழலை மீட்டமைக்குங்கள்'
        },
        'code-review': {
          body: 'தற்போதைய மாற்றத்தைப் பின்னடைவுகள், விடுபட்ட எதிருரு நிலைகள் மற்றும் குறைந்த சோதனைகள் ஆகியவற்றிற்கு மதிப்பாய்வு செய்யுங்கள். கண்டுபிடிப்புகளை தீவிரத்தின் அடிப்படையில், கோப்பு மற்றும் வரி எண்ணுடன் தெரிவியுங்கள்.',
          title: 'கோட் மதிப்பாய்வு'
        },
        'implementation-plan': {
          body: 'கோடைத் தொடுவதற்கு முன் ஒரு சுருக்கமான செயல்படுத்தல் திட்டத்தை எழுதுங்கள்: கோப்புகள், மாற்றங்களின் வரிசை, அபாயங்கள், ஒவ்வொரு படிவும் எப்படி சரிபார்க்கப்படுகிறது.',
          title: 'செயல்படுத்தல் திட்டம்'
        },
        'explain-this': {
          body: 'இது எப்படி வேலை செய்கிறது என விளக்கி, முக்கிய கோப்புகளைச் சுட்டுங்கள்: நுழைவுப் புள்ளி, தரவு ஓட்டம், புரிவாகாத பகுதி.',
          title: 'இந்தக் கோட்டை விளக்குங்கள்'
        },
        'write-tests': {
          body: 'இந்த மாற்றத்திற்குக் குறைந்த சோதனைகளை எழுதுங்கள், பிழைத் திருத்தத்திற்கு முன் தோல்வியடையும் ஒன்று உட்பட. அவற்றை இயக்கி வெளியீட்டைக் காட்டுங்கள்.',
          title: 'குறைந்த சோதனைகளை எழுதுங்கள்'
        },
        'find-bug': {
          body: '[symptom] ஏன் ஏற்படுகிறது எனக் கண்டுபிடியுங்கள். ஒரே நேரத்தில் ஒரு கருத்துரு உருவாக்கி, அளவீட்டால் அதை நிரூபியுங்கள் அல்லது மறுக்குங்கள், பின்னர் மட்டுமே கோட்டை மாற்றுங்கள்.',
          title: 'பிழையைக் கண்டுபிடியுங்கள்'
        },
        'tighten-diff': {
          body: 'இந்த மாற்றத்தைப் பிரச்சினையைத் தீர்க்கும் மிகச் சிறிய diff ஆகச் சுருக்குங்கள். நீங்கள் விட்டுச் செல்லவுள்ளவை மற்றும் ஏன் என்பதைப் பட்டியலிடுங்கள்.',
          title: 'diff ஐச் சிறியதாக வையுங்கள்'
        },
        'scaffold-feature': {
          body: '[feature] ஐ முழுமையாக அமைக்குங்கள்: தரவு மாதிரி, நுழைவுப் புள்ளி, சோதனைகள் மற்றும் ஆவணங்கள். நீங்கள் உருவாக்கும் ஒவ்வொரு கோப்பையும் பெயரிடுங்கள்.',
          title: 'ஒரு அம்சத்தை அமைக்குங்கள்'
        },
        'write-readme': {
          body: 'இந்தத் திட்டத்திற்கு ஒரு README எழுதுங்கள்: அது என்ன செய்கிறது, எப்படி இயக்குவது, அது வேலை செய்கிறது என்பதை எப்படி சரிபார்ப்பது, அறியப்பட்ட வரம்புகள்.',
          title: 'README எழுதுங்கள்'
        },
        'api-endpoint': {
          body: '[resource] க்கு ஒரு எண்ட்பாயிண்ட் சேர்க்குங்கள்: வழி, சரிபார்த்தல், பிழை நிலைகள், ஒவ்வொரு நிலைக்கும் ஒரு சோதனை. ஏற்கனவே உள்ள முறைகளைப் பின்பற்றுங்கள்.',
          title: 'ஒரு எண்ட்பாயிண்ட் சேர்க்குங்கள்'
        },
        'ui-component': {
          body: '[component] ஐ ஏற்கனவே உள்ள மூலக் கூறுகளால் உருவாக்குங்கள்: ஏற்றுதல், காலி, பிழை மற்றும் முழு நிலைகள், மேலும் விசைப்பல் அணுகல்.',
          title: 'ஒரு UI கூறை உருவாக்குங்கள்'
        },
        'sample-data': {
          body: '[entity] க்கு நம்பகமான மாதிரி தரவை உருவாக்குங்கள்: UI தாங்க வேண்டிய எதிருரு நிலைகளை வெளிப்படுத்தும் 20 வரிசைகள்.',
          title: 'மாதிரி தரவை உருவாக்குங்கள்'
        },
        'rename-across': {
          body: 'எல்லா இடங்களிலும் [old name] ஐ [new name] ஆக மாற்றவும், சோதனைகள், ஆவணங்கள் மற்றும் கட்டமைப்பை உட்பட. திருத்துவதற்கு முன் பட்டியலைக் காட்டவும்.',
          title: 'கோட்பேஸில் மறுபெயரிடு'
        },
        'extract-function': {
          body: '[block] ஐ பெயரிடப்பட்ட செயல்பாட்டாக எடுத்து, சோதனையுடன். நடத்தை ஒரேபோல வைத்துக் கொண்டு, பெயர் ஏன் சரி என்பதைச் சொல்லவும்.',
          title: 'செயல்பாட்டை எடு'
        },
        'migrate-api': {
          body: '[call site] ஐ [new API] க்கு மாற்றவும். ஒவ்வொரு நடத்தை வேறுபாட்டையும் பட்டியலிட்டு, ஒவ்வொன்றையும் சோதனையுடன் கவர் செய்யவும்.',
          title: 'புதிய API க்கு மாற்று'
        },
        'update-deps': {
          body: '[dependency] ஐ சமீபத்திய பொருந்தக்கூடிய பதிப்புக்கு மேம்படுத்து, சோதனைகளை இயக்கி, சரிசெய்த diff உடன் என்ன உடைந்தது என்பதை அறிக்கையிடு.',
          title: 'இணைப்புகளை மேம்படுத்து'
        },
        'format-pass': {
          body: '[path] இல் வடிவமைப்பியை தனி commit ஆக இயக்கி, அடுத்த உண்மையான மாற்றம் வாசிக்கக்கூடியதாக இருக்கட்டும். diff வடிவமைப்புக்கே மட்டுமே என்பதை நிரூபிக்கவும்.',
          title: 'வடிவமைப்பு மட்டும் கடந்து'
        },
        'tour-codebase': {
          body: 'இந்த கோட்பேஸின் வாசிப்பு சுற்றுப்பயணத்தை கொடு: மிக முக்கியமான ஐந்து கோப்புகள், சரியான வரிசையில், ஒவ்வொன்றும் ஒரு வாக்கியத்தில்.',
          title: 'கோட்பேஸை சுற்றி'
        },
        'teach-concept': {
          body: '[concept] ஐ நான் ஏற்கனவே அறிந்த [related thing] இலிருந்து தொடங்கி, ஒரு செயல்படுத்தப்பட்ட உதாரணம் மற்றும் ஒரு சிக்கல் உடன் கற்பிக்கவும்.',
          title: 'கான்செப்டை கற்பிக்கவும்'
        },
        'trace-dataflow': {
          body: '[value] ஐ அது அமைப்பில் நுழையும் இடத்திலிருந்து சேமிக்கப்பட்டு காட்சிப்படுத்தப்படும் இடம் வரை தடம் பிடிக்கவும். ஒவ்வொரு படியையும் கோப்பு மற்றும் செயல்பாட்டால் பெயரிடவும்.',
          title: 'தரவு ஓட்டத்தை தடம் பிடி'
        },
        'quiz-me': {
          body: '[topic] பற்றி எனக்கு ஐந்து கடினமான கேள்விகளுடன் வினாடி வினா கொடு, பின்னர் நான் தவறியவற்றை விளக்கவும்.',
          title: 'வினாடி வினா'
        },
        'reading-list': {
          body: '[topic] பற்றிய குறுகிய வாசிப்பு பட்டியலை கொடு: முதன்மை ஆதாரங்கள் முதலில், ஒவ்வொன்றும் என்ன பதிலளிக்கிறது மற்றும் என்ன பதிலளிக்காது என்பதை.',
          title: 'வாசிப்பு பட்டியலைத் தேர்ந்தெடு'
        },
        'profile-hotpath': {
          body: '[path or function] ஐப் புரொஃபைல் செய்து, மூன்று முக்கிய செலவுகளை எண்களுடன் பெயரிடவும். அளவீடு மீண்டும் செய்யப்படும் வரை எதையும் மாற்றாதீர்கள்.',
          title: 'சூடான பாதையை புரொஃபைல் செய்'
        },
        'reduce-tokens': {
          body: '[prompt or request] இன் டோக்கன் செலவை பாதியாகக் குறைத்து, பதிலை மாற்றும் பகுதிகளை இழக்காமல். முன் மற்றும் பின் காட்டவும்.',
          title: 'டோக்கன் செலவை குறை'
        },
        'cache-plan': {
          body: '[call] க்கான கேச்சை வடிவமைக்கவும்: விசை, செல்லாதாக்கல், பழையதன்மை ஆபத்து மற்றும் பழைய வாசிப்பு நிகழாததை நிரூபிக்கும் சோதனை.',
          title: 'ஒரு கேசு சேர்'
        },
        'query-tuning': {
          body: '[query] ஐ வேகமாக்கி, முன் மற்றும் பின் திட்டத்தைக் காட்டு. திட்டம் மாறவில்லை என்றால், அதைச் சொல்லி நிறுத்து.',
          title: 'வினாவைச் சீர்த்திச் செய்'
        },
        'bundle-size': {
          body: '[bundle] ஏன் [size] அளவில் ஒர்க்கியதை விளக்கு, செயல்பாட்டை மாற்றாமல் அதை அகற்று. அளவு வேறுபாட்டை நிரூபி.',
          title: 'பேணல் கட்டமைப்பைச் சுருக்கு'
        },
        'set-tone': {
          body: 'இனிமேல் [tone, e.g. blunt and short] பதிலளி. குறியீடு மற்றும் கமிட்களை ஆங்கிலத்தில் வைத்திரு.',
          title: 'நடக்கை அமைக்கவும்'
        },
        'set-format': {
          body: 'முதலில் விடையைக் கூறு, பின் அதிகபட்சம் மூன்று ஆதரவு வரிகள். முன்னுரை இல்லை, இறுதி சுருக்கமும் இல்லை.',
          title: 'விடை வடிவத்தை அமைக்கவும்'
        },
        'define-boundaries': {
          body: 'இந்தத் திட்டத்திற்கு இந்த விதிகளை நினைவில் வைக்கவும்: எப்போதும் [do this], ஒருபோதும் [do that]. மீண்டும் கேட்காமல் அவற்றைப் பயன்படுத்தவும்.',
          title: 'செய்வதையும் செய்யாததையும் வரையறுக்கவும்'
        },
        'remember-context': {
          body: 'இதை நிலையான சூழலாகச் சேமி: [fact]. எதிர்கால அமர்வுகளில் கேட்காமல் பயன்படுத்தவும்.',
          title: 'இந்தச் சூழலை நினைவில் வைக்கவும்'
        },
        'explain-my-style': {
          body: 'எனது கடைசி செய்திகளைப் படித்து, எனது வேலைப் பாணியை ஐந்து புள்ளிகளில் விளக்கு, பின் அதற்கு ஏற்ற நீர் என்ன மாற்ற வேண்டும் என்று சொல்.',
          title: 'எனது பாணியைப் படிக்கவும்'
        },
        'release-checklist': {
          body: '[version] க்கான வெளியீட்டுப் பட்டியலை எழுது: என்ன சரிபார்க்கப்பட்டது, என்ன வெளியேறுகிறது, என்ன அறிவிக்கப்படுகிறது, மற்றும் ரோல்பேக் தூண்டு எது.',
          title: 'வெளியீட்டுப் பட்டியல்'
        },
        'migration-plan': {
          body: '[change] க்கான இடமாற்றத் திட்டத்தை எழுது: படிகளின் வரிசை, என்ன இரண்டுமுறை பாதுகாப்பாக இயங்கும், ஒவ்வொரு நிலையையும் எப்படிச் சரிபார்ப்பது.',
          title: 'இடமாற்றத் திட்டம்'
        },
        'test-plan': {
          body: '[feature] க்கான சோதனைத் திட்டத்தை எழுது: முக்கியமான சூழல்கள், ஒவ்வொன்றுக்கும் ஒரு சோதனை, நீ முதலில் எதை எழுதுவாய்.',
          title: 'சோதனைத் திட்டம்'
        },
        'risk-register': {
          body: '[plan] இன் அபாயங்களை நிகழ்தகவு, தாக்கம் மற்றும் ஒவ்வொன்றுக்கும் மிகவும் மல்ல செலவான முன்கூட்டிய அறிகுறியுடன் பட்டியலிடு.',
          title: 'அபாயப் பதிவேடு'
        },
        'rollback-plan': {
          body: '[change] க்கான ரோல்பேக் திட்டத்தை எழுது: துல்லியமான பின்னால் படிகள், எந்தத் தரவைப் பாதுகாக்க வேண்டும், ரோல்பேக் வேலை செய்ததை எப்படி நிரூப்புவது.',
          title: 'ரோல்பேக் திட்டம்'
        },
        'debug-repro': {
          body: '[bug] ஆகிய பிழையின் மிகச் சிறிய இயக்கப்படுத்தலை உருவாக்கி, அது தோல்வியடைவதைக் காட்டுங்கள். இயக்கப்படுத்தல் நம்பகமாகாவதற்கு முன் எந்தத் திருத்தமும் இருக்க வேண்டாது.',
          title: 'இயக்கப்படுத்தலை உருவாக்குங்கள்'
        },
        'read-stacktrace': {
          body: 'இந்த ஸ்டேக் ட்ரேஸைப் படித்து, நமக்குரிய முதல் ஃப்ரேம் எது என்று பெயரிடுங்கள், அந்தக் கட்டத்தில் கோடு என்ன நிலையில் இருந்தது என்பதைச் சொல்லுங்கள்.',
          title: 'ஸ்டேக் ட்ரேஸைப் படியுங்கள்'
        },
        'flaky-test': {
          body: '[test] ஏன் தள்ளாது என்பதைக் கண்டறியுங்கள்: நேரம், பகிர்ந்த நிலை அல்லது சூழலா? சான்றுகளைத் தெரிவித்து, பின்னர் காரணத்தைத் திருத்துங்கள்.',
          title: 'தள்ளாத தேர்வைக் கட்டுப்படுத்துங்கள்'
        },
        'env-diff': {
          body: '[thing] வேலை செய்யும் சூழலையும் அது தோல்வியடையும் சூழலையும் ஒப்பிடுங்கள்: பதிப்புகள், பாதைகள், சூழல் மாறிகள், அனுமதிகள்.',
          title: 'சூழல்களை ஒப்பிடுங்கள்'
        },
        'recover-state': {
          body: 'இந்த நிலை சிதைந்துள்ளது: [symptom]. என்ன இன்னும் சரியாக உள்ளது என்பதைக் கண்டறியுங்கள், அதற்கு ஒரு பிரதி எடுங்கள், பின்னர் ஒவ்வொரு படியையும் சரிபார்க்கக்கூடிய வகையில் சீராக்குங்கள்.',
          title: 'சிதைந்த நிலையை மீட்டெடுங்கள்'
        }
      }
    }
  },
  statusStack: {
    agents: 'முகவர்கள்',
    running: 'இயங்குகிறது',
    stop: 'நிறுத்து',
    dismiss: 'நிராகரி',
    coding: {
      title: 'பணி மரம்',
      noBranch: 'கிளை இல்லை',
      detached: 'பிரிக்கப்பட்ட நிலை',
      clean: 'சுத்தம்',
      changed: count => `${count} மாற்றப்பட்டது`,
      ahead: count => `${count} முன்னால்`,
      behind: count => `${count} பின்னால்`,
      review: 'மதிப்பாய்வு',
      close: 'மூடு',
      openChanges: 'மாற்றங்களைத் திற',
      openFile: 'கோப்பைத் திற',
      stage: 'நிலைப்படுத்து',
      unstage: 'ஸ்டேஜ் நீக்கு',
      stageAll: 'அனைத்தையும் ஸ்டேஜ் செய்',
      viewAsTree: 'மர வடிவில் காண்க',
      viewAsList: 'பட்டியலாகக் காண்க',
      revert: 'மீளமை',
      revertAll: 'அனைத்தையும் மீளமை',
      revertConfirm:
        'இந்தக் கோப்பின் மாற்றங்களை நிராகரித்து, கமிட் செய்யப்பட்ட நிலைக்கு மீட்டமைக்கவா? இதைச் செயல்தவிர்க்க முடியாது.',
      revertAllConfirm:
        'அனைத்து மாற்றங்களையும் நிராகரித்து, கோப்புகளை கமிட் செய்யப்பட்ட நிலைக்கு மீட்டமைக்கவா? இதைச் செயல்தவிர்க்க முடியாது.',
      staged: 'ஸ்டேஜ் செய்யப்பட்டது',
      noChanges: 'மாற்றங்கள் இல்லை',
      notRepo: 'இது git களஞ்சியம் அல்ல',
      noDiff: 'காட்ட வேறுபாடு இல்லை',
      scopeUncommitted: 'கமிட் செய்யப்படாதது',
      scopeBranch: 'கிளை',
      scopeLastTurn: 'கடைசி சுற்று',
      commit: 'கமிட்',
      commitAndPush: 'கமிட் & புஷ்',
      commitPlaceholder: 'செய்தி (கமிட் செய்ய ⌘↵)',
      generateCommitMessage: 'கமிட் செய்தியை உருவாக்கு',
      stopGenerating: 'உருவாக்குவதை நிறுத்து',
      createPr: 'PR உருவாக்கு',
      openPr: 'PR திற',
      ghMissing: 'PRகளைத் திறக்க GitHub CLI (gh) ஐ நிறுவி உள்நுழைக',
      agentShip: 'PR திறக்க OpenAmer-ஐக் கேள்',
      agentShipPrompt:
        'தற்போதைய மாற்றங்களை மதிப்பாய்வு செய்து, தெளிவான conventional-commit செய்தியுடன் commit செய்து, branch-ஐ push செய்து, pull request திற',
      newBranch: 'புதிய branch',
      branchOffFrom: base => `${base}-லிருந்து புதிய கிளை`,
      switchTo: branch => `${branch}-க்கு மாறவும்`,
      switchFailed: branch => `${branch}-க்கு மாற முடியவில்லை`,
      worktrees: 'Worktreeகள்'
    },
    background: count => `${count} பின்னணி`,
    subagents: count => `${count} துணை முகவர்${count === 1 ? '' : 's'}`,
    todos: (done, total) => `பணிகள் ${done}/${total}`,
    exit: code => `வெளியேறு ${code}`
  },
  updates: {
    applyStatus: {
      noReturn: 'பின்புறம் மீண்டும் இணையவில்லை. புதுப்பிப்பு முடியாமல் இருக்கலாம் — பின்புற ஹோஸ்டைச் சரிபார்க்கவும்.',
      preparing: 'பின்தளத்தைப் புதுப்பிக்கிறது…',
      pulling: 'பின்தளம் புதுப்பிக்கப்படுகிறது…',
      restarting: 'புதுப்பிப்பை ஏற்ற பின்தளம் மறுதொடங்குகிறது…',
      notAvailable: 'இந்த பின்தளத்திற்கு புதுப்பிப்பு கிடைக்கவில்லை.',
      failed: 'பின்தளப் புதுப்பிப்பு தோல்வியடைந்தது.'
    },
    appErrors: {
      updateLocked:
        'புதுப்பிப்பு நிறுத்தப்பட்டது: இந்த நிறுவனத்தை வைத்திருக்கும் மற்றொரு OpenAmer சாளி அல்லது openamer இயக்கும் முனைப்பாடி உள்ளது. அதை மூடி மீண்டும் முயற்சிக்கவும்.',
      updateFailed:
        'புதுப்பிப்பு முடியவில்லை. கவலி வேண்டாம் — எதுவும் இழக்கப்படவில்லை. இப்போது மீண்டும் முயற்சிக்கலாம்.'
    },
    stages: {
      idle: 'தயாராகிறது…',
      prepare: 'தயாராகிறது…',
      fetch: 'பதிவிறக்குகிறது…',
      pull: 'கிட்டத்தட்ட முடிந்தது…',
      pydeps: 'இறுதிசெய்கிறது…',
      update: 'OpenAmer-ஐப் புதுப்பிக்கிறது…',
      rebuild: 'டெஸ்க்டாப் செயலியை மீண்டும் உருவாக்குகிறது…',
      restart: 'OpenAmer-ஐ மீண்டும் தொடங்குகிறது…',
      done: 'புதுப்பிப்பு முடிந்தது',
      manual: 'உங்கள் முனையத்திலிருந்து புதுப்பிக்கவும்',
      guiSkew: 'டெஸ்க்டாப் செயலியைப் புதுப்பிக்கவும்',
      error: 'புதுப்பிப்பு இடைநிறுத்தப்பட்டது'
    },
    checking: 'புதுப்பிப்புகளைத் தேடுகிறது…',
    checkFailedTitle: 'புதுப்பிப்புகளைச் சரிபார்க்க முடியவில்லை',
    tryAgain: 'மீண்டும் முயற்சிக்கவும்',
    notAvailableTitle: 'புதுப்பிப்பு கிடைக்கவில்லை',
    unsupportedMessage: 'இந்த OpenAmer பதிப்பு பயன்பாட்டின் உள்ளிருந்து தன்னைப் புதுப்பிக்க முடியாது.',
    connectionRetry: 'உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
    latestBody: 'நீங்கள் சமீபத்திய பதிப்பை இயக்குகிறீர்கள்.',
    latestBodyBackend: 'பின்தளம் சமீபத்திய பதிப்பை இயக்குகிறது.',
    allSetTitle: 'எல்லாம் தயார்',
    availableTitle: 'புதிய புதுப்பிப்பு கிடைக்கிறது',
    availableBody: 'OpenAmer-இன் புதிய பதிப்பு நிறுவத் தயாராக உள்ளது.',
    availableTitleBackend: 'பின்தளப் புதுப்பிப்பு கிடைக்கிறது',
    availableBodyBackend: 'இணைக்கப்பட்ட OpenAmer பின்தளத்தின் புதிய பதிப்பு நிறுவத் தயாராக உள்ளது.',
    availableBodyNoChangelog:
      'புதிய பதிப்பு தயாராக உள்ளது. இந்த நிறுவல் வகைக்கு வெளியீட்டுக் குறிப்புகள் கிடைக்கவில்லை.',
    updateNow: 'இப்போது புதுப்பிக்கவும்',
    maybeLater: 'பிறகு பார்க்கலாம்',
    moreChanges: count => `+ ${count} கூடுதல் மாற்றம்${count === 1 ? '' : 's'} சேர்க்கப்பட்டது.`,
    manualTitle: 'உங்கள் முனையத்திலிருந்து புதுப்பிக்கவும்',
    manualBody:
      'OpenAmer-ஐ கட்டளை வரியிலிருந்து நிறுவியுள்ளீர்கள், எனவே புதுப்பிப்புகளும் அங்கே இயங்கும். இதை உங்கள் முனையத்தில் ஒட்டவும்:',
    manualPickedUp: 'அடுத்த முறை OpenAmer-ஐத் தொடங்கும்போது புதிய பதிப்பை எடுத்துக்கொள்ளும்.',
    guiSkewTitle: 'டெஸ்க்டாப் பயன்பாட்டைப் புதுப்பிக்கவும்',
    guiSkewBody:
      'பின்தளம் புதுப்பிக்கப்பட்டது, ஆனால் இந்த டெஸ்க்டாப் பயன்பாட்டுத் தொகுப்பு மாறவில்லை. பொருந்துவதற்கு OpenAmer டெஸ்க்டாப் பயன்பாட்டை (உங்கள் AppImage / .deb / .rpm) புதுப்பிக்கவும் அல்லது மீண்டும் நிறுவவும்.',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    done: 'முடிந்தது',
    applyingBody:
      'OpenAmer புதுப்பிப்பான் அதன் சொந்த சாளரத்தில் பொறுப்பேற்று, முடிந்ததும் OpenAmer-ஐ தானாகவே மீண்டும் திறக்கும். புதுப்பிப்பு நடைபெறும் போது OpenAmer-ஐ நீங்களே மீண்டும் திறக்க வேண்டாம்.',
    applyingBodyBackend:
      'தொலை பின்தளம் புதுப்பிப்பைப் பயன்படுத்துகிறது, பின்னர் மறுதொடக்கம் செய்யும். அது திரும்பியதும் OpenAmer தானாகவே மீண்டும் இணைக்கும்.',
    applyingClose: 'புதுப்பிப்பு இயங்கும் போது இந்த சாளரம் மூடப்படும், பின்னர் OpenAmer தானாகவே மீண்டும் திறக்கும்.',
    errorTitle: 'புதுப்பிப்பு முடியவில்லை',
    errorBody: 'கவலை வேண்டாம் — எதுவும் இழக்கப்படவில்லை. இப்போது மீண்டும் முயற்சிக்கலாம்.',
    notNow: 'இப்போது வேண்டாம்'
  },
  install: {
    stageStates: {
      pending: 'நிலுவையில்',
      running: 'நிறுவுகிறது',
      succeeded: 'முடிந்தது',
      skipped: 'தவிர்க்கப்பட்டது',
      failed: 'தோல்வி'
    },
    oneTimeTitle: 'OpenAmer-க்கு ஒர�ுறை நிறுவனம் தேவை',
    installCommand: 'நிறுவனக் கட்டளை',
    copyCommand: 'கட்டளையை நகலெடுக்கவும்',
    viewDocs: 'நிறுவன ஆவணங்களைப் பார்க்கவும்',
    installTo: 'நிறுவனம் செய்ய இடம்',
    retryAfterRun: 'இயக்கிவிட்டேன் -- மீண்டும் முயற்சிக்கவும்',
    setupChoiceTitle: 'OpenAmer Desktop-ஐ அமைக்கவும்',
    setupChoiceDesc:
      'இந்தச் செயலியை நீங்கள் ஏற்கனவே இயக்கும் OpenAmer gateway-உடன் இணைக்கவும் அல்லது இந்தக் கணினியில் OpenAmer-ஐ நிறுவனம் செய்யவும்.',
    connectExistingTitle: 'ஏற்கனவே உள்ள OpenAmer-உடன் இணைக்கவும்',
    connectExistingShort: 'ஏற்கனவே உள்ளதுடன் இணைக்கவும்',
    connectExistingDesc:
      'remote backend-ஐ session token அல்லது browser sign-in மூலம் பயன்படுத்தவும். Local நிறுவனம் தொடங்கப்படாது.',
    installLocalTitle: 'OpenAmer-ஐ இல்லாமல் நிறுவனம் செய்யவும்',
    installLocalDesc:
      'OpenAmer-ஐப் பதிவிற்கிவங்கவும், அதன் Python சூழலை உருவாக்கவும், backend-ஐ இந்தக் கணினியில் இயக்கவும்.',
    localStartUnavailable: 'Local நிறுவனத்தைத் தொடங்க முடியவில்லை. OpenAmer Desktop-ஐ மீண்டும் தொடங்கி முயற்சிக்கவும்.',
    remoteSetupTitle: 'ஏற்கனவே உள்ள OpenAmer-உடன் இணைக்கவும்',
    remoteSetupDesc:
      'உங்கள் gateway URL-ஐ உள்ளிடவும். OpenAmer Desktop அதற்கு token தேவையா அல்லது browser sign-in தேவையா என்பதைக் கண்டறியும்.',
    remoteUrlDesc: 'remote பயன்படுத்தும்போது https:// உள்ளிட்ட OpenAmer gateway-இன் base URL-ஐ பயன்படுத்தவும்.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway authentication கண்டறியப்படுகிறது...',
    probeError: 'அந்த OpenAmer gateway-ஐ அணுக முடியவில்லை.',
    identityProvider: 'உங்கள் அடையாள வழங்கல்',
    authSignedIn: 'Browser sign-in முடிந்தது.',
    connected: 'இணைக்கப்பட்டது',
    enterUrlFirst: 'முதலில் ஒரு gateway URL-ஐ உள்ளிடவும்.',
    signInIncomplete: 'Authentication முடியாமலே sign-in சாளி மூடப்பட்டது.',
    tokenDesc: 'Remote gateway .env கோப்பிலிருந்து session token-ஐ நகலெடுத்து ஒட்டவும்.',
    pasteSessionToken: 'Session token-ஐ ஒட்டவும்',
    incompleteSignInTest: 'இந்த OAuth gateway-ஐச் சோதிக்க முன் sign in செய்யவும்.',
    unsupportedDesc: platform =>
      `தானியங்கி முதல்முறை நிறுவல் ${platform}-இல் இன்னும் கிடைக்கவில்லை. டெர்மினலைத் திறந்து கீழே உள்ள கட்டளையை இயக்கவும், பின்னர் இந்த செயலியை மீண்டும் தொடங்கவும். அடுத்தடுத்த தொடக்கங்களில் இந்த படி தவிர்க்கப்படும்.`,
    remoteUrlTitle: 'நுழைவாயில் URL',
    authTitle: 'அங்கீகாரம்',
    authNeedsOauth: provider => `இந்த நுழைவாயிலைச் சோதிக்கும் முன் ${provider} மூலம் உள்நுழையவும்.`,
    signIn: 'உள்நுழைக',
    signInWith: provider => `${provider} மூலம் உள்நுழையவும்`,
    tokenTitle: 'அமர்வு டோக்கன்',
    incompleteTokenTest: 'இந்த நுழைவாயிலைச் சோதிக்கும் முன் அமர்வு டோக்கனை உள்ளிடவும்.',
    testConnection: 'இணைப்பைச் சோதி',
    testSucceeded: (baseUrl, version) => `${baseUrl}-உடன் இணைக்கப்பட்டது${version ? ` (${version})` : ''}.`,
    applyRemote: 'பயன்படுத்தி மீண்டும் இணைக்கவும்',
    backToSetup: 'பின்செல்',
    failedTitle: 'நிறுவல் தோல்வியடைந்தது',
    settingUpTitle: 'OpenAmer Agent அமைக்கப்படுகிறது',
    finishingTitle: 'இறுதி செய்யப்படுகிறது',
    failedDesc:
      'நிறுவல் படிகளில் ஒன்று தோல்வியடைந்தது. Windows இல், மற்றொரு OpenAmer CLI அல்லது டெஸ்க்டாப் இன்ஸ்டன்ஸ் இயங்கினால் இது நிகழலாம். இயங்கும் OpenAmer இன்ஸ்டன்ஸ்களை நிறுத்தி மீண்டும் முயலவும். முழு டிரான்ஸ்கிரிப்டுக்கு கீழே உள்ள விவரங்கள் அல்லது டெஸ்க்டாப் பதிவைப் பார்க்கவும்.',
    activeDesc:
      'இது ஒரு முறை மட்டும் செய்யப்படும் அமைப்பு. OpenAmer நிறுவி சார்புகளைப் பதிவிறக்கி உங்கள் கணினியை அமைக்கிறது. அடுத்த தொடக்கங்களில் இந்தப் படி தவிர்க்கப்படும்.',
    progress: (completed, total) => `${completed} / ${total} படிகள் முடிந்தன`,
    currentStage: stage => ` -- இப்போது: ${stage}`,
    fetchingManifest: 'நிறுவி மேனிஃபெஸ்ட் பெறப்படுகிறது...',
    error: 'பிழை',
    hideOutput: 'நிறுவி வெளியீட்டை மறை',
    showOutput: 'நிறுவி வெளியீட்டைக் காட்டு',
    lines: count => `${count} வரி${count === 1 ? '' : 's'}`,
    noOutput: 'இன்னும் வெளியீடு இல்லை.',
    cancelling: 'ரத்து செய்யப்படுகிறது...',
    cancelInstall: 'நிறுவலை ரத்து செய்',
    transcriptSaved: 'முழு டிரான்ஸ்கிரிப்ட் சேமிக்கப்பட்டது:',
    copiedOutput: 'நகலெடுக்கப்பட்டது!',
    copyOutput: 'வெளியீட்டை நகலெடு',
    reloadRetry: 'மீள்ஏற்றி மீண்டும் முயலவும்'
  },
  assistant: {
    clarify: {
      lateAnswerTip: 'இந்தப் பதிலைத் தொடர்ச்சி செய்தியாக வரைவழையுங்கள்',
      lateAnswerHint:
        'இந்தக் கோரிக்கை ஏற்கனவே காத்திருக்கவில்லை. தொடர்ச்சி செய்தியாக வரைவழைய ஒரு விருப்பத்தைத் தேர்ந்தெடுங்கள்.',
      notReady: 'விளக்கம் கோரிக்கை இன்னும் தயார் இல்லை',
      gatewayDisconnected: 'OpenAmer கேட்வே இணைக்கப்படவில்லை',
      sendFailed: 'விளக்க பதில் அனுப்ப முடியவில்லை',
      loadingQuestion: 'கேள்வி ஏற்றுகிறது…',
      other: 'மற்றவை (உங்கள் பதில் தட்டச்சு செய்யவும்)',
      placeholder: 'உங்கள் பதில் தட்டச்சு செய்யவும்…',
      skip: 'தவிர்க்கவும்',
      skipped: 'தவிர்க்கப்பட்டது',
      continueLabel: 'தொடரவும்',
      lateAnswer: (question, choice) => `"${question}" குறித்து — என் பதில்: ${choice}`
    },
    tool: {
      code: 'குறியீடு',
      copyCode: 'குறியீட்டை நகலெடு',
      renderingImage: 'படத்தை வழங்குகிறது',
      copyOutput: 'வெளியீட்டை நகலெடு',
      copyCommand: 'கட்டளையை நகலெடு',
      copyContent: 'உள்ளடக்கத்தை நகலெடு',
      copyUrl: 'URL-ஐ நகலெடு',
      copyResults: 'முடிவுகளை நகலெடு',
      copyQuery: 'தேடல் வினாவை நகலெடு',
      copyFile: 'கோப்பை நகலெடு',
      copyPath: 'பாதையை நகலெடு',
      outputAlt: 'கருவி வெளியீடு',
      rawResponse: 'மூலப் பதில்',
      copyActivity: 'செயல்பாட்டை நகலெடு',
      recoveredOne: '1 தோல்வடைந்த படிக்குப் பிறகு மீட்டெடுக்கப்பட்டது',
      failedOne: '1 படி தோல்வடைந்தது',
      statusRunning: 'இயங்குகிறது',
      statusError: 'பிழை',
      statusRecovered: 'மீட்டெடுக்கப்பட்டது',
      statusDone: 'முடிந்தது',
      actions: {
        read: 'படித்தது',
        reading: 'படிக்கிறது',
        opened: 'திறக்கப்பட்டது',
        opening: 'திறக்கிறது',
        failedToOpen: 'திறக்க முடியவில்லை',
        searched: 'தேடப்பட்டது',
        searching: 'தேடுகிறது',
        ran: 'இயக்கப்பட்டது',
        running: 'இயங்குகிறது',
        ranCode: 'குறியீடு இயக்கப்பட்டது',
        runningCode: 'ஸ்கிரிப்ட் செய்கிறது'
      },
      prefixes: {
        browser: 'உலாவி',
        web: 'இணையம்'
      },
      titles: {
        browser_click: {
          done: 'பக்கக் கூறு கிளிக் செய்யப்பட்டது',
          pending: 'பக்கக் கூறை கிளிக் செய்கிறது',
          pendingAction: 'கிளிக் செய்கிறது'
        },
        browser_fill: {
          done: 'படிவப் புலம் நிரப்பப்பட்டது',
          pending: 'படிவப் புலத்தை நிரப்புகிறது',
          pendingAction: 'நிரப்புகிறது'
        },
        browser_navigate: {
          done: 'பக்கம் திறந்தது',
          pending: 'பக்கம் திறக்கிறது',
          pendingAction: 'திறக்கிறது'
        },
        browser_snapshot: {
          done: 'பக்க ச்னாப்ஷாட் பிடித்தது',
          pending: 'பக்க ச்னாப்ஷாட் பிடிக்கிறது',
          pendingAction: 'பிடிக்கிறது'
        },
        browser_take_screenshot: {
          done: 'ஸ்க்ரீன்ஷாட் பிடித்தது',
          pending: 'ஸ்க்ரீன்ஷாட் பிடிக்கிறது',
          pendingAction: 'பிடிக்கிறது'
        },
        browser_type: {
          done: 'பக்கத்தில் தட்டச்சு செய்யப்பட்டது',
          pending: 'பக்கத்தில் தட்டச்சு செய்கிறது',
          pendingAction: 'தட்டச்சு செய்கிறது'
        },
        clarify: {
          done: 'கேள்வி கேட்டது',
          pending: 'கேள்வி கேட்கிறது',
          pendingAction: 'கேட்கிறது'
        },
        cronjob: {
          done: 'கிரோன் வேலை',
          pending: 'கிரோன் வேலை திட்டமிடுகிறது',
          pendingAction: 'திட்டமிடுகிறது'
        },
        edit_file: {
          done: 'கோப்பு திருத்தப்பட்டது',
          pending: 'கோப்பு திருத்துகிறது',
          pendingAction: 'திருத்துகிறது'
        },
        execute_code: {
          done: 'கோடு இயக்கப்பட்டது',
          pending: 'ஸ்கிரிப்டிங்',
          pendingAction: 'ஸ்கிரிப்டிங்'
        },
        image_generate: {
          done: 'உருவாக்கப்பட்ட படம்',
          pending: 'படம் உருவாக்குகிறது',
          pendingAction: 'உருவாக்குகிறது'
        },
        list_files: {
          done: 'பட்டியலிடப்பட்ட கோப்புகள்',
          pending: 'கோப்புகள் பட்டியலிடுகிறது',
          pendingAction: 'பட்டியலிடுகிறது'
        },
        patch: {
          done: 'பேட்ச் செய்யப்பட்ட கோப்பு',
          pending: 'கோப்பு பேட்ச் செய்கிறது',
          pendingAction: 'பேட்ச் செய்கிறது'
        },
        read_file: {
          done: 'கோப்பை படிக்கவும்',
          pending: 'கோப்பு படிக்கிறது',
          pendingAction: 'படிக்கிறது'
        },
        search_files: {
          done: 'தேடப்பட்ட கோப்புகள்',
          pending: 'கோப்புகள் தேடுகிறது',
          pendingAction: 'தேடுகிறது'
        },
        session_search_recall: {
          done: 'தேடப்பட்ட அமர்வு வரலாறு',
          pending: 'அமர்வு வரலாறு தேடுகிறது',
          pendingAction: 'தேடுகிறது'
        },
        terminal: {
          done: 'கட்டளை இயக்கப்பட்டது',
          pending: 'கட்டளை இயக்குகிறது',
          pendingAction: 'இயக்குகிறது'
        },
        todo: {
          done: 'புதுப்பிக்கப்பட்ட டூடூக்கள்',
          pending: 'டூடூக்கள் புதுப்பிக்கிறது',
          pendingAction: 'புதுப்பிக்கிறது'
        },
        vision_analyze: {
          done: 'பகுப்பாய்வு செய்யப்பட்ட படம்',
          pending: 'படம் பகுப்பாய்வு செய்கிறது',
          pendingAction: 'பகுப்பாய்வு செய்கிறது'
        },
        web_extract: {
          done: 'வலைப்பக்கத்தை படிக்கவும்',
          pending: 'வலைப்பக்கம் படிக்கிறது',
          pendingAction: 'படிக்கிறது'
        },
        web_search: {
          done: 'தேடப்பட்ட வலை',
          pending: 'வலை தேடுகிறது',
          pendingAction: 'தேடுகிறது'
        },
        write_file: {
          done: 'திருத்தப்பட்ட கோப்பு',
          pending: 'கோப்பு திருத்துகிறது',
          pendingAction: 'திருத்துகிறது'
        }
      },
      recoveredMany: count => `${count} படிகள் தோல்வியடைந்த பிறகு மீட்கப்பட்டது`,
      failedMany: count => `${count} படிகள் தோல்வியடைந்தன`,
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `${prefix.toLowerCase()} ${action.toLowerCase()} இயங்குகிறது`,
        runningTool: action => `${action.toLowerCase()} இயங்குகிறது`
      }
    },
    approval: {
      moreOptions: 'மேலும் அனுமதிகள்',
      allowSession: 'இந்த அமர்வை அனுமதிக்கவும்',
      alwaysAllowMenu: 'எப்போதும் அனுமதிக்கவும்…',
      jumpToApproval: 'அனுமதி தேவை',
      reject: 'நிராகரிக்கவும்',
      alwaysTitle: 'இந்த கட்டளையை எப்போதும் அனுமதிக்கலாமா?',
      alwaysAllow: 'எப்போதும் அனுமதிக்கவும்',
      gatewayDisconnected: 'OpenAmer கேட்வே இணைக்கப்படவில்லை',
      sendFailed: 'அனுமதி பதில் அனுப்ப முடியவில்லை',
      run: 'இயக்கு',
      command: 'கமாண்ட்',
      alwaysDescription: pattern =>
        `இது “${pattern}” வடிவத்தை உங்கள் நிரந்தர அனுமதிப் பட்டியலில் (~/.openamer/config.yaml) சேர்க்கும். இதுபோன்ற கட்டளைகளுக்கு OpenAmer மீண்டும் கேட்காது — இந்த அமர்விலும் இனிவரும் அமர்வுகளிலும்.`
    },
    thread: {
      loadingSession: 'செஷன் ஏற்றுகிறது',
      showEarlier: 'முன்னের செய்திகளைக் காட்டு',
      loadingResponse: 'OpenAmer பதிலை ஏற்றுகிறது',
      thinking: 'சிந்திக்கிறது',
      copy: 'நகலெடுக்கவும்',
      refresh: 'புதுப்பிக்கவும்',
      moreActions: 'மேலும் செயல்கள்',
      branchNewChat: 'புதிய அரட்டையில் கிளை',
      dismissError: 'பிழையை தவிர்க்கவும்',
      readAloudFailed: 'உரை வாசிப்பு தோல்வி',
      preparingAudio: 'ஒலி தயாராகிறது...',
      stopReading: 'வாசிப்பை நிறுத்து',
      readAloud: 'உரை வாசி',
      editMessage: 'செய்தியை திருத்து',
      expandMessage: 'செய்தியை விரிவாக்கு',
      scrollToBottom: 'கீழே குச்சி',
      stop: 'நிறுத்து',
      restorePrevious: 'முந்தைய செக்க்பாயின்ட் மீட்டமைக்கவும்',
      restoreCheckpoint: 'செக்க்பாயின்ட் மீட்டமைக்கவும்',
      restoreFromHere: 'செக்க்பாயின்ட் மீட்டமைக்கவும் — இந்த தூண்டுதலிலிருந்து மீண்டும் இயக்கவும்',
      restoreTitle: 'இந்த செக்க்பாயின்ட்டிற்கு மீட்டமைக்கவும்?',
      restoreBody:
        'இந்த தூண்டுதலுக்கு பின் அனைத்தும் உரையாடலிலிருந்து நீக்கப்படுகிறது, மற்றும் தூண்டுதல் இங்கிருந்து மீண்டும் இயங்குகிறது.',
      restoreConfirm: 'மீட்டமைக்கவும் & மீண்டும் இயக்கவும்',
      restoreNext: 'அடுத்த செக்க்பாயின்ட் மீட்டமைக்கவும்',
      goForward: 'முன்னேறவும்',
      sendEdited: 'திருத்தப்பட்ட செய்தியை அனுப்பு',
      attachingFile: 'இணைக்கிறது…',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      today: time => `இன்று, ${time}`,
      yesterday: time => `நேற்று, ${time}`
    }
  },
  preview: {
    linkHint: '⌘/Ctrl-கிளிக் முன்னோட்டம் பேனிற்காக',
    sourceLineTitle: 'தேர்வுக்குக் கிளிக் · நீட்டுவதற்கு shift-கிளிக் · கம்போசருக்கு இழுத்து விடு',
    source: 'மூலம்',
    renderedPreview: 'முன்னோட்டம்',
    diff: 'வித்தியாசம்',
    unknownSize: 'அறியப்படாத அளவு',
    binaryTitle: 'இது பைனரி கோப்பாகத் தெரிகிறது',
    largeTitle: 'இந்த கோப்பு பெரியது',
    previewAnyway: 'அதற்காகவும் முன்னோட்டம்',
    truncated: 'முதல் 512 KB காட்டப்படுகிறது.',
    noInlineTitle: 'உள்ளே முன்னோட்டம் இல்லை',
    edit: 'தொகு',
    editing: 'தொகுக்கிறது',
    unsavedChanges: 'சேமிக்காத மாற்றங்கள்',
    diskChangedTitle: 'கோப்பு திஸ்கில் மாற்றப்பட்டது',
    diskChangedBody:
      'நீங்கள் திறந்த பிறகு இந்த கோப்பு மாற்றப்பட்டது. உங்கள் பதிப்புடன் மேல் எழுதுவது நல்லதா, அல்லது உங்கள் தொகுப்புகளை விட்டு மறுபடியும் ஏற்றுவது நல்லதா?',
    overwrite: 'மேல் எழுது',
    discardReload: 'விட்டு மறுபடியே ஏற்று',
    console: {
      deselect: 'உள்ளீட்டைத் தேர்வு நீக்கு',
      select: 'உள்ளீட்டைத் தேர்வு செய்',
      copyFailed: 'கன்சோல் வெளியீட்டை நகலெடுக்க முடியவில்லை',
      copyEntry: 'இந்த உள்ளீட்டை நகலெடுக்கவும்',
      sendEntry: 'இந்த உள்ளீட்டை அரட்டைக்கு அனுப்பு',
      resize: 'முன்னோட்டம் கன்சோலை அளவு மாற்று',
      title: 'முன்னோட்டம் கன்சோல்',
      sendToChat: 'அரட்டைக்கு அனுப்பு',
      copySelected: 'தேர்ந்ததை கிளிப்போர்டுக்கு நகலெடுக்கவும்',
      copyAll: 'அனைத்தையும் கிளிப்போர்டுக்கு நகலெடுக்கவும்',
      copy: 'நகலெடுக்கவும்',
      clear: 'அழிக்கவும்',
      empty: 'இன்னும் கன்சோல் செய்திகள் இல்லை.',
      promptHeader: 'முன்னோட்டம் கன்சோல்:',
      sentTitle: 'அரட்டைக்கு அனுப்பப்பட்டது',
      messages: count => `${count} கன்சோல் செய்திகள்`,
      selected: count => `${count} தேர்ந்தெடுக்கப்பட்டது`,
      sentMessage: count => `${count} பதிவு உருப்படி${count === 1 ? 'y' : 'ies'} எழுதும் பகுதியில் சேர்க்கப்பட்டது`
    },
    web: {
      appFailedToBoot: 'முன்னோட்டம் பயன்பாடு துவக்கவில்லை',
      serverNotFound: 'சேவையகம் கிடைக்கவில்லை',
      failedToLoad: 'முன்னோட்டம் ஏற்றவில்லை',
      tryAgain: 'மீண்டும் முயற்சிக்கவும்',
      restarting: 'OpenAmer மறுபடியும் துவங்குகிறது...',
      askRestart: 'OpenAmer-ஐ சேவையகத்தை மறுபடியும் துவக்கக் கேளுங்கள்',
      restartingTitle: 'முன்னோட்டம் சேவையகத்தை மறுபடியும் துவக்குகிறது',
      restartingMessage: 'OpenAmer பின் முனையில் வேலை செய்கிறது. முன்னோட்டம் கன்சோலை முன்னேற்றத்திற்காக பார்க்கவும்.',
      restartFailed: 'சேவர் மறுதொடக்கம் தோல்வியடைந்தது',
      hideConsole: 'முன்னோட்டம் கன்சோலை மறைக்கவும்',
      showConsole: 'முன்னோட்டம் கன்சோலை காட்டவும்',
      hideDevTools: 'முன்னோட்டம் DevTools ஐ மறைக்கவும்',
      openDevTools: 'முன்னோட்டம் DevTools ஐ திறக்கவும்',
      unknownError: 'அறியப்படாத பிழை',
      restartedTitle: 'முன்னோட்டம் சேவர் மறுதொடங்கியது',
      reloadingNow: 'இப்போது முன்னோட்டத்தை மறுதோற்றுகிறது.',
      restartFailedTitle: 'முன்னோட்டம் மறுதொடக்கம் தோல்வியடைந்தது',
      restartFailedMessage: 'OpenAmer சேவரை மறுதொடங்க முடியவில்லை.',
      stillWorking:
        'OpenAmer இன்னும் வேலை செய்கிறது, ஆனால் மறுதொடக்க முடிவு இன்னும் வரவில்லை. சேவர் கட்டளை முன்னிலையில் இயங்கிக் கொண்டிருக்கலாம்.',
      workspaceReloading: 'பணி இடம் மாறியது, முன்னோட்டத்தை மறுதோற்றுகிறது',
      moduleMimeDescription:
        'தொகுதிக் குறுநிரல்கள் தவறான MIME வகையில் வழங்கப்படுகின்றன. வழக்கமாக, திட்டத்தின் உருவாக்கச் சேவையகத்திற்குப் பதிலாக நிலையான கோப்புச் சேவையகம் ஒரு வைட்/ரியாக்ட் செயலியை வழங்குவதை இது குறிக்கிறது.',
      unreachableDescription: 'முன்னோட்டம் பக்கம் அணுக முடியவில்லை.',
      fallbackTitle: 'முன்னோட்டம்',
      lookingRestart: taskId => `OpenAmer மீண்டும் தொடங்க ஒரு முன்னோட்ட சேவையகத்தைத் தேடுகிறது (${taskId})`,
      startRestartFailed: message => `சேவையக மறுதொடக்கத்தைத் தொடங்க முடியவில்லை: ${message}`,
      finishedRestarting: message =>
        `முன்னோட்டச் சேவையகத்தை OpenAmer மறுதொடக்கம் செய்துவிட்டது${message ? `: ${message}` : ''}`,
      failedRestarting: message => `சேவையக மறுதொடக்கம் தோல்வியடைந்தது: ${message}`,
      fileChanged: url => `கோப்பு மாறியுள்ளது, முன்னோட்டம் மீண்டும் ஏற்றப்படுகிறது: ${url}`,
      filesChanged: (count, url) => `${count} கோப்பு மாற்றங்கள், முன்னோட்டம் மீண்டும் ஏற்றப்படுகிறது: ${url}`,
      watchFailed: message => `முன்னோட்டக் கோப்பைக் கண்காணிக்க முடியவில்லை: ${message}`,
      loadFailedConsole: (code, message) => `ஏற்ற முடியவில்லை${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `${url} திற`
    },
    tab: 'முன்னோட்டம்',
    closeOthers: 'மற்றவற்றை மூடு',
    closeToRight: 'வலப்பக்கத்திலுள்ளவற்றை மூடு',
    closeAll: 'அனைத்தையும் மூடு',
    closePane: 'முன்னோட்டு பலகையை மூடு',
    loading: 'முன்னோட்டம் ஏற்றப்படுகிறது',
    unavailable: 'முன்னோட்டம் கிடைக்கவில்லை',
    opening: 'திறக்கப்படுகிறது...',
    hide: 'மறை',
    openPreview: 'முன்னோட்டத்தை திற',
    openInBrowser: 'ப்ரௌசரில் திற',
    closeTab: label => `${label}-ஐ மூடவும்`,
    binaryBody: label => `${label}-ஐ முன்னோட்டமாகக் காணும்போது படிக்க முடியாத உரைகள் தோன்றலாம்.`,
    largeBody: (label, size) => `${label} அளவு ${size}. OpenAmer முதல் 512 கிலோபைட்டுகளை மட்டுமே காட்டும்.`,
    noInlineBody: mimeType => `${mimeType || 'This file type'} என்பதை இன்னும் சூழலாக இணைக்கலாம்.`,
    saveFailed: message => `சேமிக்க முடியவில்லை: ${message}`
  },
  shell: {
    statusbar: {
      gatewayChecking: 'சரிபார்க்கிறது',
      gatewayConnecting: 'இணைக்கிறது',
      gatewayOffline: 'ஆஃப்லைன்',
      gatewayRestarting: 'மீண்டும் தொடங்குகிறது…',
      gatewayTitle: 'OpenAmer அனுமான வாயில் நிலை',
      agents: 'ஏஜன்ட்கள்',
      closeAgents: 'ஏஜன்ட்களை மூடு',
      openAgents: 'ஏஜன்ட்களை திற',
      cron: 'க்ரான்',
      openCron: 'க்ரான் பணிகளைத் திற',
      webhooks: 'வெப்புக்கூடுகள்',
      openWebhooks: 'வெப்புக்கூடுகளைத் திற',
      starmap: 'நினைவு வரைபடம்',
      openStarmap: 'நினைவு வரைபடத்தைத் திற',
      turnRunning: 'இயங்குகிறது',
      currentTurnElapsed: 'தற்போதைய வட்டம் கடந்தது',
      contextUsage: 'சந்தர்ப்ப பயன்பாடு',
      contextUsagePanel: {
        categories: {
          conversation: 'உரையாடல்',
          memory: 'நினைவு',
          rules: 'நியமங்கள்',
          skills: 'திறன்கள்',
          subagent_definitions: 'உப-ஏஜன்ட் வரையறைகள்',
          system_prompt: 'தொகுப்பு வினவல்',
          tool_definitions: 'கருவி வரையறைகள்',
          mcp: 'MCP'
        },
        empty: 'இன்னும் சந்தர்ப்ப தரவு இல்லை',
        loading: 'பிரிவை ஏற்றுகிறது…',
        title: 'சந்தர்ப்ப பயன்பாடு',
        percentFull: percent => `${percent}% நிரம்பியுள்ளது`,
        tokenSummary: (used, max) => `${used} / ${max} டோக்கன்கள்`
      },
      openContextUsage: 'சந்தர்ப்ப பயன்பாடு பிரிவைத் திற',
      session: 'சேஷன்',
      runtimeSessionElapsed: 'இயக்க நேரம் சேஷன் கடந்தது',
      modelNone: 'ஏதும் இல்லை',
      noModel: 'மாதிரி இல்லை',
      switchModel: 'மாதிரியை மாற்று',
      openModelPicker: 'மாதிரி தேர்வைத் திற',
      modelPinned: 'நீங்கள் பின்னிட்டது; புதிய அரட்டைகள் அமைப்பு முன்னிருப்பு பதிலாக இதைப் பயன்படுத்தும்',
      unknown: 'தெரியாது',
      restart: 'மறுதவிர்க்கவும்',
      update: 'புதுப்பி',
      updateInProgress: 'புதுப்பிப்பு நடைபெறுகிறது',
      closeCommandCenter: 'கட்டுப்பாட்டு மையத்தை மூடு',
      openCommandCenter: 'கட்டுப்பாட்டு மையத்தைத் திற',
      showTerminal: 'முனைக்காட்டியைக் காட்டு',
      hideTerminal: 'முனைக்காட்டியை மறை',
      gateway: 'நுழைவாயில்',
      gatewayReady: 'தயார்',
      gatewayNeedsSetup: 'அமைப்பு தேவை',
      commitsBehind: (count, branch) => `${count} கமிட்${count === 1 ? '' : 's'} ${branch}-க்குப் பின்தங்கியுள்ளது`,
      desktopVersion: version => `OpenAmer கணினிப் பயன்பாடு பதிப்பு ${version}`,
      backendVersion: version => `பின்தளப் பதிப்பு ${version}`,
      clientLabel: version => `கிளையன்ட் பதிப்பு ${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `தூரம்: ${host}`,
      connectionCloud: host => `மேகம்: ${host}`,
      connectionCloudTooltip: host =>
        `${host}-இல் OpenAmer Cloud-உடன் இணைக்கப்பட்டுள்ளது · நிர்வகிக்க கிளிக் செய்யவும்`,
      connectionSshTooltip: host => `SSH மூலம் ${host}-உடன் இணைக்கப்பட்டுள்ளது · நிர்வகிக்க கிளிக் செய்யவும்`,
      connectionRemoteTooltip: host => `ரிமோட் பேக்எண்ட் ${host}-உடன் இணைக்கப்பட்டுள்ளது · நிர்வகிக்க கிளிக் செய்யவும்`,
      backendLabel: version => `பின்தளப் பதிப்பு ${version}`,
      commit: sha => `உறுதிப்பதிவு ${sha}`,
      branch: branch => `கிளை ${branch}`,
      subagents: count => `${count} துணை முகவர்${count === 1 ? '' : 's'}`,
      failed: count => `${count} தோல்வியடைந்தது`,
      running: count => `${count} இயங்குகிறது`,
      yoloOn:
        'YOLO இயக்கத்தில் — ஆபத்தான கட்டளைகளை தானாக அனுமதிக்கிறது. அணைக்க கிளிக் செய்யவும். Shift+click அதை உலகளவில் மாற்றியமைக்கும்.',
      yoloOff:
        'YOLO அணைக்கப்பட்டுள்ளது — ஆபத்தான கட்டளைகளை தானாக அனுமதிக்க கிளிக் செய்யவும். Shift+click அதை உலகளவில் மாற்றியமைக்கும்.',
      modelTitle: (provider, model) => `மாதிரி · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    modelOptions: {
      effort: 'முயற்சி',
      minimal: 'குறைந்தது',
      low: 'குறைவு',
      medium: 'நடுத்தரம்',
      high: 'உயர்',
      xhigh: 'மிக உயர்',
      max: 'அதிகம்',
      ultra: 'அதிக மட்டம்',
      updateFailed: 'மாடல் விருப்பத்தைப் புதுப்பிப்பது தோல்வியடைந்தது',
      fastFailed: 'வேகமான முறையைப் புதுப்பிப்பது தோல்வியடைந்தது',
      noOptions: 'இந்த மாடலுக்கு விருப்பங்கள் இல்லை',
      options: 'விருப்பங்கள்',
      thinking: 'சிந்தனை',
      fast: 'விரைவு'
    },
    gatewayMenu: {
      gateway: 'நுழைவாயில்',
      connected: 'இணைக்கப்பட்டது',
      connecting: 'இணைக்கப்படுகிறது',
      offline: 'இணைப்பு இல்லை',
      inferenceReady: 'ஊகித்தல் தயார்',
      inferenceNotReady: 'ஊகித்தல் தயாராக இல்லை',
      checkingInference: 'ஊகித்தல் சரிபார்க்கப்படுகிறது',
      disconnected: 'இணைப்பு துண்டிக்கப்பட்டது',
      openSystem: 'கணினி கட்டுப்பாட்டுப் பலகையைத் திற',
      recentActivity: 'சமீபத்திய செயல்பாடு',
      viewAllLogs: 'அனைத்துப் பதிவுகளையும் காட்டு →',
      messagingPlatforms: 'செய்தி அனுப்பும் தளங்கள்',
      connection: label => `இணைப்பு: ${label}`
    },
    approvalMode: {
      title: 'ஒப்புதல் முறை',
      manual: 'கைமுறை',
      manualDescription: 'ஒப்புதல் தேவையான செயல்களுக்கு முன் கேளுங்கள்',
      smart: 'ஸ்மார்ட்',
      smartDescription: 'செயல்களைத் தானியாக மதிப்பிட்டு தேவைப்படும்போது கேளுங்கள்',
      off: 'இயக்கப்படாதது',
      offDescription: 'ஒப்புதல் வினாக்களின்றி இயக்கு',
      ariaLabel: mode => `அங்கீகார முறை: ${mode}`
    },
    windowControls: 'சாளரக் கட்டுப்பாடுகள்',
    paneControls: 'பலகக் கட்டுப்பாடுகள்',
    appControls: 'செயலி கட்டுப்பாடுகள்',
    modelMenu: {
      search: 'மாடல்களைத் தேடு',
      noModels: 'மாடல்கள் எதுவும் கிடைக்கவில்லை',
      editModels: 'மாடல்களைத் திருத்து…',
      refreshModels: 'மாடல்களைப் புதுப்பி',
      fast: 'விரைவு'
    }
  },
  rightSidebar: {
    aria: 'வலது பக்க பட்டி',
    panelsAria: 'வலது பக்க பட்டி பலகைகள்',
    files: 'கோப்பு அமைப்பு',
    terminal: 'டெர்மினல்',
    noFolderSelected: 'ஏதே ஒரு கோப்பகமும் தேர்ந்தெடுக்கப்படவில்லை',
    changeCwdTitle: 'வேலை செய்யும் அடைவு மாற்று',
    remotePickerTitle: 'தொலைநிலை கோப்பகம் தேர்வு செய்',
    remotePickerDescription: 'இணைக்கப்பட்ட பேக்கெண்டில் கோப்பகங்களை உலாவு.',
    remotePickerSelect: 'கோப்பகம் தேர்வு செய்',
    openFolder: 'கோப்பகம் திற',
    refreshTree: 'மரத்தை புதுப்பி',
    collapseAll: 'அனைத்து கோப்பகங்களையும் சுருக்க',
    previewUnavailable: 'முன்னோட்டம் கிடைக்கவில்லை',
    noProjectTitle: 'திட்டம் இல்லை',
    noProjectBody: 'ஒரு திட்டத்தை திறந்து அதன் கோப்பகங்களை உலாவி மாற்றங்களை மதிப்பாய்வு செய்யவும்.',
    noProjectOpen: 'திறந்த திட்டம் இல்லை',
    noDiffs: 'வித்தியாசங்கள் இல்லை',
    unreadableTitle: 'படிக்க முடியாது',
    emptyTitle: 'உள்ளடக்கமில்லாத',
    emptyBody: 'இந்த கோப்பகம் காலியாக உள்ளது.',
    treeErrorTitle: 'மர பிழை',
    treeErrorBody: 'கோப்பு மரம் இந்த கோப்பகத்தை காட்டும்போது பிழை ஏற்பட்டது.',
    tryAgain: 'மீண்டும் முயற்சி செய்',
    loadingTree: 'கோப்பு மரம் ஏற்றப்படுகிறது',
    loadingFiles: 'கோப்புகள் ஏற்றப்படுகின்றன',
    terminalHide: 'டெர்மினலை மறை',
    terminalsAria: 'டெர்மினல்கள்',
    terminalNew: 'புதிய டெர்மினல்',
    terminalCloseOthers: 'மற்றவற்றை மூடு',
    terminalCloseAll: 'அனைத்தையும் மூடு',
    addToChat: 'அரட்டையில் சேர்க்க',
    folderTip: cwd => `${cwd} — கோப்புறையை மாற்றச் சொடுக்கவும்`,
    couldNotPreview: path => `${path}-ஐ முன்னோட்டமாகக் காட்ட முடியவில்லை`,
    unreadableBody: error => `இந்தக் கோப்புறையை (${error}) படிக்க முடியவில்லை.`
  },
  onboarding: {
    lookingUpProviders: 'சேவையகங்களைக் கண்டுபிடிக்கிறது...',
    collapse: 'சுருக்கவும்',
    otherProviders: 'மற்ற சேவையகங்கள்',
    haveApiKey: 'எனக்கு ஒரு API விசை உள்ளது',
    chooseLater: 'நான் பின்னர் ஒரு சேவையகத்தைத் தேர்வு செய்வேன்',
    recommended: 'பரிந்துரைக்கப்பட்டது',
    connected: 'இணைக்கப்பட்டது',
    featuredPitch: 'ஒரு சந்தா, 300+ முன்னணி மாதிரிகள் — OpenAmer ஐ இயக்க பரிந்துரைக்கப்படும் வழி',
    fireworksPitch: 'நேரடி மாதிரி API — Fireworks-இயக்கப்படும் முன்னணி மாதிரிகள்',
    openRouterPitch: 'ஒரு விசை, நூறுகணக்கான மாதிரிகள் — ஒரு திடமான முன்னிருப்பு',
    apiKeyOptions: {
      fireworks: {
        short: 'நேரடி மாதிரி API',
        description: 'Fireworks AI வழங்கும் மாதிரிகளுக்கு நேரடி அணுகல்.'
      },
      openrouter: {
        short: 'ஒரு விசை, பல மாதிரிகள்',
        description: 'ஒரு விசையின் பின்னால் நூறுகணக்கான மாதிரிகளை வழங்குகிறது. புதிய நிறுவல்களுக்கு நல்ல முன்னிருப்பு.'
      },
      openai: {
        short: 'GPT-வகை மாதிரிகள்',
        description: 'OpenAI மாதிரிகளுக்கு நேரடி அணுகல்.'
      },
      gemini: {
        short: 'Gemini மாதிரிகள்',
        description: 'Google Gemini மாதிரிகளுக்கு நேரடி அணுகல்.'
      },
      xai: {
        short: 'Grok மாதிரிகள்',
        description: 'xAI Grok மாதிரிகளுக்கு நேரடி அணுகல்.'
      },
      local: {
        short: 'தனியே இயக்கப்படும்',
        description:
          'OpenAmer ஐ ஒரு உள்ளூர் அல்லது தனியே இயக்கப்படும் OpenAI-உதவியுள்ள முடிப்புக்குச் (vLLM, llama.cpp, Ollama, முதலியன) நோக்கி அமைக்கவும்.'
      }
    },
    backToSignIn: 'உள்நுழைய திரும்பவும்',
    getKey: 'ஒரு விசையைப் பெறுங்கள்',
    replaceCurrent: 'தற்போதைய மதிப்பை மாற்றவும்',
    pasteApiKey: 'API விசையைப் பேஸ்ட் செய்யவும்',
    localApiKeyPlaceholder: 'API விசை (விருப்பம் — உங்கள் முடிப்பு அதை தேவைப்படுத்தும்போது மட்டும்)',
    couldNotSave: 'உரிமையை சேமிக்க முடியவில்லை.',
    connecting: 'இணைக்கிறது',
    update: 'புதுப்பிக்கவும்',
    flowSubtitles: {
      pkce: 'உங்கள் உலாவியைத் திறந்து உள்நுழையவும், பின்னர் இங்கே தொடரவும்',
      device_code: 'உங்கள் உலாவியில் ஒரு சரிபார்ப்பு பக்கத்தைத் திறக்கிறது — OpenAmer தானாக இணைகிறது',
      external: 'உங்கள் டெர்மினலில் ஒருமுறை உள்நுழையவும், பின்னர் உரையாடலுக்கு திரும்பவும்'
    },
    signInFailed: 'உள்நுழைவு தோல்வி. மீண்டும் முயற்சிக்கவும்.',
    pickDifferentProvider: 'வேறு ஒரு சேவையகத்தைத் தேர்வு செய்யவும்',
    authorizeThere: 'அங்கே OpenAmer ஐ அனுமதிக்கவும்.',
    copyAuthCode: 'அனுமதிக் குறியீட்டை நகலெடுக்கவும் மற்றும் கீழே பேஸ்ட் செய்யவும்.',
    pasteAuthCode: 'அனுமதிக் குறியீட்டைப் பேஸ்ட் செய்யவும்',
    reopenAuthPage: 'அனுமதி பக்கத்தைத் திரும்பத் திறக்கவும்',
    reopenSignInPage: 'உள்நுழைவு பக்கத்தைத் திரும்பத் திறக்கவும்',
    headerTitle: 'OpenAmer Agent உடன் உங்களை அமைக்கலாம்',
    headerDesc: 'அரட்டையைத் தொடங்க மாடல் வழங்குநரை இணைக்கவும். பெரும்பாலான விருப்பங்கள் ஒரு கிளிக்கில் முடியும்.',
    preparingInstall: 'OpenAmer நிறுவலை முடிக்கிறது. முதல் முறை இயக்கும்போது இது பொதுவாக ஒரு நிமிடத்திற்குள் முடியும்.',
    starting: 'OpenAmer தொடங்குகிறது…',
    startingSignIn: provider => `${provider}-க்கான உள்நுழைவைத் தொடங்குகிறது...`,
    verifyingCode: provider => `${provider} மூலம் உங்கள் குறியீட்டைச் சரிபார்க்கிறது...`,
    connectedProvider: provider => `${provider} இணைக்கப்பட்டது`,
    connectedPicking: provider => `${provider} இணைக்கப்பட்டது. இயல்புநிலை மாதிரி தேர்ந்தெடுக்கப்படுகிறது...`,
    signInWith: provider => `${provider} மூலம் உள்நுழையவும்`,
    openedBrowser: provider => `உங்கள் உலாவியில் ${provider}-ஐத் திறந்தோம்.`,
    autoBrowser: provider =>
      `உங்கள் உலாவியில் ${provider}-ஐத் திறந்தோம். அங்கு OpenAmer-க்கு அங்கீகாரம் அளிக்கவும், நீங்கள் தானாகவே இணைக்கப்படுவீர்கள் — எதையும் நகலெடுக்கவோ ஒட்டவோ தேவையில்லை.`,
    waitingAuthorize: 'நீங்கள் அனுமதிப்பதற்காக காத்திருக்கிறது...',
    externalPending: provider =>
      `${provider} அதன் சொந்த CLI மூலம் உள்நுழைகிறது. முனையத்தில் இந்தக் கட்டளையை இயக்கிய பின், இங்கு வந்து "உள்நுழைந்துவிட்டேன்" என்பதைத் தேர்ந்தெடுக்கவும்:`,
    signedIn: 'நான் உள்நுழைந்துவிட்டேன்',
    deviceCodeOpened: provider => `உங்கள் உலாவியில் ${provider}-ஐத் திறந்தோம். அங்கு இந்தக் குறியீட்டை உள்ளிடவும்:`,
    reopenVerification: 'சரிபார்ப்புப் பக்கத்தை மீண்டும் திற',
    copy: 'நகலெடு',
    defaultModel: 'இயல்புநிலை மாதிரி',
    freeTier: 'இலவச நிலை',
    pro: 'புரோ',
    free: 'இலவசம்',
    price: (input, output) => `பத்து இலட்சம் டோக்கன்களுக்கு உள்ளீடு ${input} / வெளியீடு ${output}`,
    change: 'மாற்று',
    startChatting: 'தொடங்கு',
    docs: provider => `${provider} ஆவணங்கள்`
  },
  zones: {
    zoneEditorTitle: 'சோன் தொகுப்பி',
    editorHintPre: 'பிளக்க கிளிக் செய்யவும் ·',
    editorHintPost: 'வரியை மறுக்கிறது · பகுதிகளுக்கிடையே இழுத்து இணைக்கவும் · பகிர்ந்த எட்ஜ்களை இழுத்து அளவு மாற்றவும்',
    templateColumns: 'காலங்கள்',
    templateRows: 'வரிசைகள்',
    templateGrid: 'கிரிட்',
    templatePriority: 'முன்னுரிமை',
    saveApply: 'சேமி & பயன்படுத்து',
    notExpressible:
      'இந்த அமைப்பு ஒன்றுக்கொன்று இணைக்கிறது (பின்வீல்) — இன்னும் நெஸ்ட்டட் பிளக்கலாக வெளிப்படுத்த முடியாது',
    showHeader: 'தலைப்பை காட்டவும்',
    hideHeader: 'தலைப்பை மறைக்கவும்',
    minimize: 'சிறிதாக்கு',
    restore: 'மீட்டமைக்கு',
    closeRunningTitle: 'இயங்கும் டாப் மூடுவது?',
    closeRunningBody:
      'இந்த உரையாடல் இன்னும் வேலை செய்கிறது (அல்லது உங்கள் உள்ளீட்டுக்காக காத்திருக்கிறது). டாப் மூடுவதால் அது மறைகிறது — அமர்வு அதன் முன்னேற்றத்தை வைத்திருக்கிறது மற்றும் பக்க பட்டியலில் இருந்து மீண்டும் திறக்கலாம்.',
    closeRunningConfirm: 'டாப் மூடு',
    closeOthers: 'மற்றவற்றை மூடு',
    closeToRight: 'வலப்பக்கத்திற்கு மூடு',
    closeAll: 'அனைத்தையும் மூடு',
    newSessionTab: 'புதிய அமர்வு டாப்',
    dirUp: 'மேல்',
    dirDown: 'கீழ்',
    dirLeft: 'இடது',
    dirRight: 'வலது',
    pluginDisabledBody: 'அமைப்புகள் → செருகு நிரல்கள் இல் மீண்டும் இயக்கி பலகையை திரும்பப் பெறுங்கள்.',
    editTitle: 'அமைப்புகள்',
    editHint:
      'ஒரு அமைப்பைத் தேர்ந்தெடுக்கவும், அல்லது பகுதிகள் இடையே பலகைகளை இழுத்து விடவும். ஒரு பகுதியை வலது கிளிக் செய்து பிரிக்கவும்.',
    reset: 'மீட்டமைக்கு',
    templates: 'மாதிரிகள்',
    custom: 'தனிப்பயன்',
    newGridLayout: 'புதிய கிரிட் அமைப்பு',
    saveCurrentAs: 'தற்போதைய அமைப்பை ஒரு மாதிரியாக சேமிக்கவும்',
    nameLayoutPlaceholder: 'இந்த அமைப்பிற்கு பெயர் வைக்கவும்…',
    split: dir => `${dir} பிரி`,
    move: dir => `${dir} நகர்த்து`,
    pluginDisabled: pluginId => `"${pluginId}" செருகுநிரல் முடக்கப்பட்டது`,
    missingPane: paneId => `பலகம் இல்லை: ${paneId}`,
    deletePreset: name => `${name} நீக்கு`,
    zoneTag: index => `மண்டலம் ${index}`,
    mergeZones: count => `${count} மண்டலங்களை ஒன்றிணை`,
    customZoneName: count => `தனிப்பயன் ${count}-மண்டலம்`,
    layoutNamePlaceholder: fallback => `தளவமைப்புப் பெயர் (${fallback})`,
    zoneCount: count => `${count} மண்டலங்கள்`
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer கேட்வே இணைக்கப்படவில்லை',
    sudoSendFailed: 'sudo கடவுச்சொல் அனுப்ப முடியவில்லை',
    secretSendFailed: 'இரகசியம் அனுப்ப முடியவில்லை',
    sudoTitle: 'நிர்வாகி கடவுச்சொல்',
    sudoDesc:
      'OpenAmer உங்கள் sudo கடவுச்சொல்லை ஒரு உரிமை கட்டளையை இயக்க தேவைப்படுகிறது. அது உங்கள் உள்ளூர் ஏஜண்டுக்கு மட்டுமே அனுப்பப்படுகிறது.',
    sudoPlaceholder: 'sudo கடவுச்சொல்',
    secretTitle: 'ரகசியம் தேவை',
    secretDesc: 'OpenAmer தொடர ஒரு சான்று தேவைப்படுகிறது.',
    secretPlaceholder: 'ரகசிய மதிப்பு'
  },
  desktop: {
    sessionExported: 'செஷன் ஏற்றுமதி செய்யப்பட்டது',
    sessionExportFailed: 'செஷன் ஏற்றுமதி செய்ய முடியவில்லை',
    imageSaved: 'படம் சேமிக்கப்பட்டது',
    downloadStarted: 'பதிவிறக்கம் தொடங்கியது',
    restartToUseSaveImage: 'OpenAmer Desktop-ஐ மறுதொடக்கம் செய்யவும் Save Image பயன்படுத்த.',
    restartToSaveImages: 'படங்களை சேமிக்க OpenAmer Desktop-ஐ மறுதொடக்கம் செய்யவும்',
    imageDownloadFailed: 'படம் பதிவிறக்கம் தோல்வியடைந்தது',
    openImage: 'படத்தை திறக்கவும்',
    downloadImage: 'படத்தை பதிவிறக்கவும்',
    savingImage: 'படம் சேமிக்கப்படுகிறது',
    imagePreviewFailed: 'படம் முன்னோட்டம் தோல்வியடைந்தது',
    imageAttach: 'படம் இணைக்கவும்',
    imageWriteFailed: 'டிஸ்கில் படம் எழுத முடியவில்லை.',
    imageAttachFailed: 'படம் இணைப்பு தோல்வியடைந்தது',
    attachImages: 'படங்களை இணைக்கவும்',
    clipboard: 'கிளிப்போர்டு',
    noClipboardImage: 'கிளிப்போர்டில் படம் காணப்படவில்லை',
    clipboardPasteFailed: 'கிளிப்போர்டு பேஸ்ட் தோல்வியடைந்தது',
    dropFiles: 'கோப்புகளை விடுங்கள்',
    handoff: {
      pickPlatform: 'தேர்வை தேர்ந்தெடுக்கவும்',
      timedOut: 'கேட்வே காத்திருக்கும் போது நேரம் முடிந்தது. `openamer gateway` இயங்குகிறதா?',
      success: platform => `${platform} வசம் ஒப்படைக்கப்பட்டது. எப்போது வேண்டுமானாலும் இங்கே தொடரலாம்.`,
      systemNote: platform => `↻ ${platform} வசம் ஒப்படைக்கப்பட்டது — எப்போது வேண்டுமானாலும் இங்கே தொடரலாம்.`,
      failed: error => `ஒப்படைப்பு தோல்வியடைந்தது: ${error}`
    },
    audioReadFailed: 'பதிவு செய்யப்பட்ட ஒலியை படிக்க முடியவில்லை',
    sessionUnavailable: 'செஷன் கிடைக்கவில்லை',
    createSessionFailed: 'புதிய செஷனை உருவாக்க முடியவில்லை',
    promptFailed: 'தூண்டுதல் தோல்வி',
    providerCredentialRequired: 'உங்கள் முதல் செய்தியை அனுப்புவதற்கு முன் ஒரு வழங்குநர் சான்றைச் சேர்க்கவும்.',
    emptySlashCommand: 'பூஜ்ஜியம் சிளாஷ் கட்டளை',
    desktopCommands: 'டெஸ்க்டாப் கட்டளைகள்',
    yoloArmed: 'இந்த அரட்டைக்கு YOLO ஆயுதம் செய்யப்பட்டுள்ளது',
    yoloOff: 'YOLO끔',
    yoloToggleFailed: 'YOLOவை மாற்ற முடியவில்லை',
    unknownProfile: 'அறியப்படாத புரோஃபைல்',
    setProfileFailed: 'புரோஃபைல் அமைக்க தோல்வி',
    sttDisabled: 'உரை-க்கு-உரை அமைப்புகளில் முடக்கப்பட்டுள்ளது.',
    stopFailed: 'நிறுத்துதல் தோல்வி',
    regenerateFailed: 'மறுபடியும் உருவாக்குதல் தோல்வி',
    editFailed: 'தொகுப்பு தோல்வி',
    resumeFailed: 'மறுபடியும் தொடங்குதல் தோல்வி',
    resumeStrandedTitle: 'இந்த செஷனை ஏற்ற முடியவில்லை',
    resumeStrandedBody:
      'இந்த அமர்வுடனான இணைப்பு தோல்வியடைந்தது, தானியங்கி மறுமுயற்சிகள் கைவிடப்பட்டன. கேட்வே இயங்குகிறதா எனச் சரிபார்த்து, மீண்டும் முயற்சிக்கவும்.',
    resumeRetry: 'மீண்டும் முயற்சி',
    nothingToBranch: 'கிளைக்க எதுவும் இல்லை',
    branchNeedsChat: 'இந்த அரட்டையை கிளைக்க முன் ஒரு அரட்டையைத் தொடங்கவும் அல்லது மறுபடியும் தொடங்கவும்.',
    sessionBusy: 'செஷன் வியாபாரம்',
    branchStopCurrent: 'இந்த அரட்டையை கிளைக்க முன் தற்போதைய வட்டத்தைப் நிறுத்தவும்.',
    branchNoText: 'இந்த செய்தியில் கிளைக்க உரை இல்லை.',
    branchFailed: 'கிளை தோல்வி',
    deleteFailed: 'நீக்கம் தோல்வி',
    archived: 'ஆவணப்படுத்தப்பட்டது',
    archiveFailed: 'ஆவணப்படுத்துதல் தோல்வி',
    cwdChangeFailed: 'வேலை அடைவு மாற்றம் தோல்வி',
    cwdStagedTitle: 'வேலை அடைவு மஞ்சமைக்கப்பட்டது',
    cwdStagedMessage:
      'டெஸ்க்டாப் பேக்கெண்டை மறுபடியும் தொடங்கவும் cwd மாற்றங்களை இந்த செயலில் உள்ள செஷனுக்கு பயன்படுத்த.',
    modelSwitchFailed: 'மாதிரி மாற்றம் தோல்வி',
    skillCommandsAvailable: count => `${count} திறன் கட்டளைகள் உள்ளன.`,
    warningLine: message => `எச்சரிக்கை: ${message}`,
    yoloSystem: active => `இந்த அமர்வுக்கு YOLO ${active ? 'on' : 'off'}`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `சுயவிவரம்: ${current}. வேறொரு சுயவிவரத்தில் அரட்டையைத் தொடங்க /சுயவிவரம் <பெயர்> அல்லது "புதிய அமர்வு" தேர்வியைப் பயன்படுத்தவும்.`,
    noProfileNamed: (target, available) => `"${target}" என்ற சுயவிவரம் இல்லை. உள்ளவை: ${available}`,
    newChatsProfile: name => `புதிய அரட்டைகள் ${name} சுயவிவரத்தைப் பயன்படுத்தும்.`,
    branchTitle: n => `வரைவு: கிளை #${n}`
  },
  errors: {
    genericFailure: 'ஏதோ தவறு ஏற்பட்டது',
    boundaryTitle: 'இணைமுகத்தில் ஏதோ உடைந்தது',
    boundaryDesc: 'நோக்கம் எதிர்பாராத பிழையை எதிர்கொண்டது. உங்கள் அரட்டைகள் மற்றும் அமைப்புகள் பாதுகாப்பாக உள்ளன.',
    reloadWindow: 'ஜன்னலை மறுதொடக்கம் செய்யவும்',
    openLogs: 'லாக்களை திறக்கவும்'
  },
  ui: {
    search: {
      clear: 'தேடலை தீர்க்கவும்'
    },
    pagination: {
      label: 'பக்கமைப்பு',
      previous: 'முன்',
      previousAria: 'முந்தைய பக்கத்திற்கு செல்லவும்',
      next: 'அடுத்தது',
      nextAria: 'அடுத்த பக்கத்திற்கு செல்லவும்'
    },
    sidebar: {
      title: 'பக்கப்புறம்',
      description: 'மொபைல் பக்கப்புறத்தை காட்டுகிறது.',
      toggle: 'பக்கப்புறத்தை மாற்றவும்'
    }
  },
  messaging: {
    fieldCopy: {
      MATRIX_USER_ID: {
        label: 'பாட் பயனர் ID',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட Matrix பயனர் ID-கள்',
        help: 'பரிந்துரைக்கப்படுகிறது. @user:server வடிவில் இடைக்கட்டியுடன் பயனர் ID-கள்.'
      },
      SIGNAL_HTTP_URL: {
        label: 'Signal பாலம் URL',
        placeholder: 'http://127.0.0.1:8080',
        help: 'செயல்படும் signal-cli REST பாலத்தின் URL.'
      },
      SIGNAL_ACCOUNT: {
        label: 'தொலைபேசி எண்',
        help: 'உங்கள் signal-cli பாலத்தில் பதிவு செய்யப்பட்ட எண்.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட Signal பயனர்கள்',
        help: 'பரிந்துரைக்கப்படுகிறது. இடைக்கட்டியுடன் Signal அடையாளங்கள்.'
      },
      WHATSAPP_ENABLED: {
        label: 'WhatsApp பாலத்தை இயக்கு',
        help: 'கீழுள்ள நிலைமாற்றத்தால் தானியாக அமைக்கப்படும். தேவைப்படுகிறது என்பதை அறியும் வரை மாற்றாமல் விடவும்.'
      },
      WHATSAPP_MODE: {
        label: 'பாலம் முறை'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட WhatsApp பயனர்கள்',
        help: 'பரிந்துரைக்கப்படுகிறது. இடைக்கட்டியுடன் தொலைபேசி எண்கள் அல்லது WhatsApp ID-கள்.'
      },
      TELEGRAM_BOT_TOKEN: {
        label: 'போட் டோக்கன்',
        help: '@BotFather மூலம் போட்டை உருவாக்கி, அது தரும் டோக்கனை ஒட்டவும்.',
        placeholder: 'Telegram போட் டோக்கனை ஒட்டவும்'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட Telegram பயனர் IDகள்',
        help: 'பரிந்துரைக்கப்படுகிறது. @userinfobot இலிருந்து கமாவால் பிரிக்கப்பட்ட எண் IDகள். இது இல்லாமல், யாரும் உங்கள் போட்டிற்கு DM அனுப்பலாம்.'
      },
      TELEGRAM_PROXY: {
        label: 'ப்ராக்ஸி URL',
        help: 'Telegram தடுக்கப்பட்ட நெட்வொர்க்குகளில் மட்டுமே தேவை.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'பாட் டோக்கன்',
        help: 'Discord Developer Portal-ல் ஒரு பயன்பாட்டை உருவாக்கி, ஒரு பாட்டைச் சேர்த்து, அதன் டோக்கனை ஒட்டவும்.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட Discord பயனர் ID-கள்',
        help: 'பரிந்துரைக்கப்படுகிறது. கமாவால் பிரிக்கப்பட்ட Discord பயனர் ID-கள்.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'பதில் பாணி',
        help: 'first, all, அல்லது off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'அனைத்து Discord பயனர்களையும் அனுமதி',
        help: 'உருவாக்கத்திற்கு மட்டும். true எனில், அனுமதிப்பட்டியல் இல்லாமல் யாரும் பாட்டுக்கு DM செய்யலாம்.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'முகப்பு சேனல் ID',
        help: 'பாட் முன்முயற்சி செய்திகளை (cron வெளியீடு, நினைவூட்டல்கள்) அனுப்பும் சேனல்.'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'முகப்பு சேனல் பெயர்',
        help: 'பதிவுகள் மற்றும் நிலை வெளியீட்டில் முகப்பு சேனலுக்கான காட்சிப் பெயர்.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'அனைத்து iMessage பயனர்களையும் அனுமதி',
        help: 'true எனில், BlueBubbles அனுமதிப்பட்டியலைத் தவிர்.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'அனைத்து Mattermost பயனர்களையும் அனுமதி'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'முகப்பு சேனல்'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'அனைத்து QQ பயனர்களையும் அனுமதி'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ முகப்பு சேனல்',
        help: 'cron விநியோகத்திற்கான இயல்புநிலை சேனல் அல்லது குழு.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ முகப்பு சேனல் பெயர்'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack பாட் டோக்கன்',
        help: 'உங்கள் Slack செயலியை நிறுவிய பிறகு OAuth & Permissions இல் உள்ள பாட் டோக்கனைப் பயன்படுத்தவும்.',
        placeholder: 'Slack பாட் டோக்கனை ஒட்டவும்'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack செயலி டோக்கன்',
        help: 'Socket Mode-க்குத் தேவையான செயலி-நிலை டோக்கனைப் பயன்படுத்தவும்.',
        placeholder: 'Slack செயலி டோக்கனை ஒட்டவும்'
      },
      SLACK_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட Slack பயனர் IDகள்',
        help: 'பரிந்துரைக்கப்படுகிறது. கமாவால் பிரிக்கப்பட்ட Slack பயனர் IDகள்.'
      },
      MATTERMOST_URL: {
        label: 'சேவையக URL',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'பாட் டோக்கன்'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'அனுமதிக்கப்பட்ட பயனர் IDகள்',
        help: 'பரிந்துரைக்கப்படுகிறது. கமாவால் பிரிக்கப்பட்ட Mattermost பயனர் IDகள்.'
      },
      MATRIX_HOMESERVER: {
        label: 'முகப்பு சேவையக URL',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'அணுகல் டோக்கன்'
      }
    },
    search: 'செய்தியிடலைத் தேடு...',
    loading: 'செய்தியிடல் தளங்கள் ஏற்றப்படுகின்றன...',
    loadFailed: 'செய்தியிடல் தளங்களை ஏற்ற முடியவில்லை',
    states: {
      connected: 'இணைக்கப்பட்டது',
      connecting: 'இணைக்கிறது',
      disabled: 'முடக்கப்பட்டது',
      fatal: 'பிழை',
      gateway_stopped: 'செய்தியிடல் கேட்வே நிறுத்தப்பட்டது',
      not_configured: 'அமைப்பு தேவை',
      pending_restart: 'மறுதொடக்கம் தேவை',
      retrying: 'மீண்டும் முயற்சிக்கிறது',
      startup_failed: 'தொடக்கம் தோல்வியடைந்தது'
    },
    unknown: 'தெரியாதது',
    hintPendingRestart: 'இந்த மாற்றத்தைப் பயன்படுத்த, நிலைப் பட்டியிலிருந்து கேட்வேயை மறுதொடக்கம் செய்யவும்.',
    hintGatewayStopped: 'இணைக்க, நிலைப் பட்டியிலிருந்து கேட்வேயைத் தொடங்கவும்.',
    credentialsSet: 'சான்றுகள் அமைக்கப்பட்டன',
    needsSetup: 'அமைப்பு தேவை',
    gatewayStopped: 'செய்தியிடல் கேட்வே நிறுத்தப்பட்டது',
    getCredentials: 'உங்கள் சான்றுகளைப் பெறுங்கள்',
    openSetupGuide: 'அமைப்பு வழிகாட்டியைத் திற',
    required: 'தேவை',
    recommended: 'பரிந்துரைக்கப்படுகிறது',
    advanced: count => `மேம்பட்ட (${count})`,
    noTokenNeeded:
      'இந்தத் தளத்திற்கு இங்கே டோக்கன் தேவையில்லை. மேலே உள்ள அமைப்பு வழிகாட்டியைப் பயன்படுத்தி, கீழே இயக்கவும்.',
    enabled: 'இயக்கப்பட்டது',
    disabled: 'முடக்கப்பட்டது',
    unsavedChanges: 'சேமிக்கப்படாத மாற்றங்கள்',
    saving: 'சேமிக்கிறது...',
    saveChanges: 'மாற்றங்களைச் சேமி',
    saved: 'சேமிக்கப்பட்டது',
    replaceValue: 'தற்போதைய மதிப்பை மாற்று',
    openDocs: 'ஆவணங்களைத் திற',
    clearField: key => `${key} ஐ அழிக்கவும்`,
    enableAria: name => `${name} ஐ இயக்கவும்`,
    disableAria: name => `${name} ஐ முடக்கவும்`,
    platformEnabled: name => `${name} இயக்கப்பட்டது`,
    platformDisabled: name => `${name} முடக்கப்பட்டது`,
    restartToApply: 'இந்த மாற்றம் கேட்வே மறுதொடக்கத்திற்குப் பிறகு செயல்படும்.',
    setupSaved: name => `${name} அமைவு சேமிக்கப்பட்டது`,
    restartToReconnect: 'புதிய சான்றுகள் கேட்வே மறுதொடக்கத்திற்குப் பிறகு செயல்படும்.',
    keyCleared: key => `${key} அழிக்கப்பட்டது`,
    setupUpdated: name => `${name} அமைவு புதுப்பிக்கப்பட்டது.`,
    failedUpdate: name => `${name} ஐப் புதுப்பிப்பதில் தோல்வி`,
    failedSave: name => `${name} ஐச் சேமிப்பதில் தோல்வி`,
    failedClear: key => `${key} ஐ அழிப்பதில் தோல்வி`,
    platformIntro: {}
  },
  webhooks: {
    search: 'வெப்ஹூக்களைத் தேடு...',
    loading: 'வெப்ஹூக்கள் ஏற்றப்படுகின்றன...',
    loadFailed: 'வெப்ஹூக்களை ஏற்ற முடியவில்லை',
    hint: 'ரிசீவர் இயங்கிய பிறகு சந்தா மாற்றங்கள் வெப்பமாக மீண்டும் ஏற்றப்படும். ம-disabled சந்தாக்கள் வரும் நிகழ்வுகளை நிராகரிக்கும்.',
    empty: 'இன்னும் வெப்ஹூக் சந்தாக்கள் இல்லை.',
    disabledTitle: 'வெப்ஹூக் ரிசீவர் முடக்கப்பட்டுள்ளது',
    disabledBody:
      'வெப்ஹூக்கள் தனக்கான கேட்வே பிளாட்ஃபார்ம். வரும் HTTP நிகழ்வுகளை ஏற்க இங்கே இயக்கவும்; சந்தா, Discord, Slack அல்லது மற்றொரு சேனலுக்கு சந்தா வழங்கும்போது மட்டும் தேவை.',
    enable: 'வெப்ஹூக்களை இயக்கு',
    enabling: 'இயக்கப்படுகிறது...',
    enableRow: 'இயக்கு',
    disableRow: 'முடக்கு',
    delete: 'நீக்கு',
    deleting: 'நீக்கப்படுகிறது...',
    deleted: 'வெப்ஹூக் நீக்கப்பட்டது',
    deleteTitle: 'வெப்ஹூகை நீக்கு',
    deleteDescPrefix: 'இது நிரந்தரமாக அகற்றும்',
    deleteDescSuffix: '. இதை மீளெடுக்க முடியாது.',
    newSubscription: 'புதிய சந்தா',
    restarting: 'கேட்வே மீண்டும் இயக்கப்படுகிறது...',
    restartNeeded: 'வெப்ஹூக்கள் இயக்கப்பட்டுள்ளன, ஆனால் ரிசீவர் இணையும் முன் கேட்வே மற்றொரு முறை இயக்கப்பட வேண்டும்.',
    restartGateway: 'கேட்வேவை மீண்டும் இயக்கு',
    restartingGateway: 'மீண்டும் இயக்கப்படுகிறது...',
    enabledRestarting: 'வெப்ஹூக்கள் இயக்கப்பட்டுள்ளன; கேட்வே மீண்டும் இயக்கப்படுகிறது...',
    all: '(அனைத்தும்)',
    subscriptions: (count: number) => `சந்தாக்கள் (${count})`,
    enabled: (name: string) => `இயக்கப்பட்டது: "${name}"`,
    disabled: (name: string) => `முடக்கப்பட்டது: "${name}"`,
    deleteFailed: (name: string) => `"${name}" ஐ நீக்குவதில் தோல்வி`,
    toggleFailed: (name: string) => `"${name}" ஐப் புதுப்பிப்பதில் தோல்வி`,
    restartFailed: (detail: string) => `கேட்வே மறுதொடக்கம் தோல்வியுற்றது${detail}`,
    deliverOnly: 'மட்டும் வழங்கு',
    createdTitle: 'சந்தா உருவாக்கப்பட்டது',
    createdSecretHint: 'ரகசியத்தை இப்போது நகலெடுக்கவும் — இது ஒருமுறை மட்டுமே காட்டப்படும்.',
    webhookUrl: 'வலைக்கொக்கி URL',
    secretOnce: 'ரகசியம் (ஒருமுறை காட்டப்படும்)',
    done: 'முடிந்தது',
    fieldName: 'பெயர்',
    fieldNamePlaceholder: 'எ.கா. github-push',
    fieldDescription: 'விவரம்',
    fieldDescriptionPlaceholder: 'இந்த webhook என்ன செய்கிறது (விருப்பம்)',
    fieldEvents: 'நிகழ்வுகள்',
    fieldEventsPlaceholder: 'காற்புள்ளியால் பிரிக்கப்பட்டது, அனைத்திற்கும் காலியாக விடவும்',
    fieldSkills: 'திறன்கள்',
    fieldSkillsPlaceholder: 'காற்புள்ளியால் பிரிக்கப்பட்ட திறன் பெயர்கள் (விருப்பம்)',
    fieldDeliver: 'இதற்கு அனுப்பு',
    fieldDeliverOnly: 'பேலோட் மட்டும் அனுப்பு',
    fieldPrompt: 'உந்துதல்',
    fieldPromptPlaceholder: 'இந்த webhook தூண்டப்படும்போது முகவருக்கான வழிமுறைகள் (விருப்பம்)',
    nameRequired: 'பெயர் தேவை',
    create: 'உருவாக்கு',
    creating: 'உருவாக்குகிறது...',
    created: 'உருவாக்கப்பட்டது',
    createFailed: (detail: string) => `உருவாக்குவதில் தோல்வி: ${detail}`,
    copy: 'நகலெடு',
    deliverOptions: {
      log: 'பதிவு',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'மின்னஞ்சல்',
      github_comment: 'GitHub கருத்து'
    }
  },
  common: {
    apply: 'பயன்படுத்து',
    back: 'பின்செல்',
    save: 'சேமி',
    saving: 'சேமிக்கிறது…',
    cancel: 'ரத்து செய்',
    change: 'மாற்று',
    choose: 'தேர்ந்தெடு',
    clear: 'அழி',
    close: 'மூடு',
    collapse: 'சுருக்கு',
    confirm: 'உறுதிசெய்',
    connect: 'இணை',
    connecting: 'இணைக்கிறது',
    continue: 'தொடர்',
    copied: 'நகலெடுக்கப்பட்டது',
    copy: 'நகலெடு',
    copyFailed: 'நகலெடுக்க முடியவில்லை',
    delete: 'நீக்கு',
    docs: 'ஆவணங்கள்',
    done: 'முடிந்தது',
    error: 'பிழை',
    expand: 'விரிவாக்கு',
    failed: 'தோல்வி',
    formatJson: 'JSON வடிவமை',
    free: 'இலவசம்',
    loading: 'ஏற்றுகிறது…',
    notSet: 'அமைக்கப்படவில்லை',
    refresh: 'புதுப்பி',
    remove: 'அகற்று',
    replace: 'மாற்று',
    retry: 'மீண்டும் முயற்சி',
    run: 'இயக்கு',
    send: 'அனுப்பு',
    set: 'அமை',
    skip: 'தவிர்',
    update: 'புதுப்பி',
    tryHint: term => `“${term}” என்பதை முயற்சிக்கவும்`,
    on: 'இயக்கு',
    off: 'அணை'
  },
  remoteDisplayBanner: {
    message: reason =>
      `மென்பொருள் ரெண்டரிங் செயல்பாட்டில் உள்ளது — ரிமோட் டிஸ்ப்ளே கண்டறியப்பட்டது (${reason}). திரை மின்னுவதைத் தடுக்க GPU முடுக்கம் முடக்கப்பட்டுள்ளது.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer கிரெடிட்கள் தீர்ந்துவிட்டன',
    titleProvider: provider => `கிரெடிட்கள் தீர்ந்துவிட்டன — ${provider}`,
    fallbackMessage: 'உங்கள் கணக்கில் கிரெடிட்கள் தீர்ந்துவிட்டன. தொடர கிரெடிட்களைச் சேர்க்கவும்.',
    openBilling: 'பில்லிங்கைத் திற',
    addCredits: 'கிரெடிட்களைச் சேர்',
    dismiss: 'மூடு'
  },
  titlebar: {
    hideSidebar: 'பக்கப்பட்டியை மறை',
    showSidebar: 'பக்கப்பட்டியைக் காட்டு',
    search: 'தேடு',
    searchTitle: 'அமர்வுகள், காட்சிகள், செயல்களைத் தேடு',
    swapSidebarSides: 'பக்கப்பட்டிப் பக்கங்களை மாற்று',
    swapSidebarSidesTitle: 'அமர்வுகள் மற்றும் கோப்பு உலாவிப் பக்கங்களை மாற்று',
    hideRightSidebar: 'வலப் பக்கப்பட்டியை மறை',
    showRightSidebar: 'வலப் பக்கப்பட்டியைக் காட்டு',
    muteHaptics: 'அதிர்வூட்டலை முடக்கு',
    unmuteHaptics: 'அதிர்வூட்டலை இயக்கு',
    openSettings: 'அமைப்புகளைத் திற',
    openStarmap: 'நினைவக வரைபடத்தைத் திற',
    openKeybinds: 'விசைப்பலகைக் குறுக்குவழிகள்',
    layoutEditor: 'தளவமைப்பு திருத்தி',
    layoutEditorTitle: 'தளவமைப்பு திருத்தி — ⌘-click தளவமைப்பை மீட்டமைக்கும்',
    minimize: 'சிறிதாக்கு',
    maximize: 'பெரிதாக்கு',
    closeWindow: 'மூடு'
  },
  starmap: {
    title: 'நினைவக வரைபடம்',
    subtitle: (nodes, clusters) => `${nodes} திறன்கள் ${clusters} வகைகளில்`,
    close: 'நினைவக வரைபடத்தை மூடு',
    refresh: 'புதுப்பி',
    memory: 'நினைவகம்',
    filterAll: 'அனைத்தும்',
    filterUsed: 'பயன்படுத்தப்பட்டது',
    filterLearned: 'கற்றது',
    viewGraph: 'வரைபடம்',
    loadFailed: 'நினைவக வரைபடத்தை ஏற்ற முடியவில்லை',
    loading: 'ஏற்றுகிறது…',
    emptyTitle: 'இன்னும் எதுவும் கற்றுக்கொள்ளப்படவில்லை',
    emptyDesc: 'OpenAmer உங்கள் வேலைக்கான திறன்களையும் நினைவுகளையும் உருவாக்கும்போது, அவை இங்கே தோன்றும்.',
    share: 'வரைபடத்தைப் பகிர்',
    shareHint:
      'இந்த வரைபடத்தைப் பகிர குறியீட்டை நகலெடுக்கவும் அல்லது ஏற்ற ஒன்றை ஒட்டவும். இது அமைப்பை மட்டுமே உள்ளடக்கும், உங்கள் நினைவகம் அல்லது திறன் உரையை அல்ல.',
    shareTitle: 'வரைபடத்தை இறக்குமதி / ஏற்றுமதி செய்',
    sharePlaceholder: 'வரைபடக் குறியீட்டை ஒட்டு…',
    copy: 'வரைபடக் குறியீட்டை நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது!',
    importMap: 'வரைபடத்தை இறக்குமதி செய்',
    importBtn: 'ஏற்று',
    importEmpty: 'ஏற்ற வரைபடக் குறியீட்டை ஒட்டவும்.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} கொண்ட வரைபடம் ஏற்றப்பட்டது.`,
    importedBadge: 'இறக்குமதி செய்யப்பட்ட வரைபடம்',
    resetToMine: 'எனது வரைபடத்திற்குத் திரும்பு'
  },
  agents: {
    close: 'முகவர்களை மூடு',
    title: 'மரத்தை உருவாக்கு',
    subtitle: 'தற்போதைய சுற்றின் நேரடி துணைமுகவர் செயல்பாடு.',
    emptyTitle: 'நேரடி துணைமுகவர்கள் இல்லை',
    emptyDesc: 'ஒரு சுற்று வேலையை ஒப்படைக்கும்போது, குழந்தை முகவர்கள் தங்கள் முன்னேற்றத்தை இங்கே ஸ்ட்ரீம் செய்வார்கள்.',
    running: 'இயங்குகிறது',
    failed: 'தோல்வி',
    done: 'முடிந்தது',
    streaming: 'ஸ்ட்ரீமிங்',
    files: 'கோப்புகள்',
    moreFiles: count => `+${count} கூடுதல் கோப்புகள்`,
    delegation: index => `பதிலிருப்பு ${index}`,
    workers: count => `${count} பணியாளர்கள்`,
    workersActive: count => `${count} செயலில்`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} செயலில்`,
    failedCount: count => `${count} தோல்வி`,
    toolsCount: count => `${count} கருவிகள்`,
    filesCount: count => `${count} கோப்புகள்`,
    updatedAgo: age => `புதுப்பிக்கப்பட்டது ${age}`,
    ageNow: 'இப்போது',
    ageSeconds: seconds => `${seconds} வினாடிகளுக்கு முன்`,
    ageMinutes: minutes => `${minutes} நிமிடங்களுக்கு முன்`,
    ageHours: hours => `${hours} மணி நேரத்திற்கு முன்`,
    ageDays: days => `${days} நாட்களுக்கு முன்`,
    durationSeconds: seconds => `${seconds} வி`,
    durationMinutes: (minutes, seconds) => `${minutes} நி ${seconds} வி`,
    tokens: value => `${value} டோக்கன்கள்`
  },
  artifacts: {
    search: 'ஆர்டிஃபாக்ட்களைத் தேடு...',
    refresh: 'ஆர்டிஃபாக்ட்களைப் புதுப்பி',
    refreshing: 'ஆர்டிஃபாக்ட்கள் புதுப்பிக்கப்படுகின்றன',
    indexing: 'சமீபத்திய அமர்வு ஆர்டிஃபாக்ட்கள் அட்டவணைப்படுத்தப்படுகின்றன',
    tabAll: 'அனைத்தும்',
    tabImages: 'படங்கள்',
    tabFiles: 'கோப்புகள்',
    tabLinks: 'இணைப்புகள்',
    noArtifactsTitle: 'ஆர்ட்டிஃபாக்ட்கள் எதுவும் கிடைக்கவில்லை',
    noArtifactsDesc: 'அமர்வுகள் உருவாக்கும்போது உருவாக்கப்பட்ட படங்களும் கோப்பு வெளியீடுகளும் இங்கே தோன்றும்.',
    failedLoad: 'ஆர்ட்டிஃபாக்ட்களை ஏற்ற முடியவில்லை',
    openFailed: 'திறக்க முடியவில்லை',
    itemsImage: 'படங்கள்',
    itemsLink: 'இணைப்புகள்',
    itemsFile: 'கோப்புகள்',
    itemsGeneric: 'உருப்படிகள்',
    zero: '௦',
    rangeOf: (start, end, total) => `${start}-${end} இல் ${total}`,
    goToPage: (itemLabel, page) => `${itemLabel} பக்கத்திற்கு ${page} செல்லவும்`,
    colTitleLink: 'இணைப்பு தலைப்பு',
    colTitleFile: 'பெயர்',
    colTitleDefault: 'தலைப்பு / பெயர்',
    colLocationLink: 'இணைய முகவரி',
    colLocationFile: 'பாதை',
    colLocationDefault: 'இருப்பிடம்',
    colSession: 'அமர்வு',
    kindImage: 'படம்',
    kindFile: 'கோப்பு',
    kindLink: 'இணைப்பு',
    chat: 'அரட்டை',
    copyUrl: 'URL நகலெடு',
    copyPath: 'பாதையை நகலெடு'
  },
  sidebar: {
    nav: {
      'new-session': 'புதிய அமர்வு',
      skills: 'திறன்கள்',
      messaging: 'செய்தியிடல்',
      artifacts: 'ஆக்கங்கள்'
    },
    searchAria: 'அமர்வுகளைத் தேடு',
    searchPlaceholder: 'அமர்வுகளைத் தேடு…',
    clearSearch: 'தேடலை அழி',
    noMatch: query => `எந்த அமர்வும் “${query}” உடன் பொருந்தவில்லை.`,
    results: 'முடிவுகள்',
    pinned: 'பொருத்தப்பட்டவை',
    sessions: 'அமர்வுகள்',
    cronJobs: 'Cron பணிகள்',
    groupAriaGrouped: 'அமர்வுகளை ஒற்றைப் பட்டியலாகக் காட்டு',
    groupAriaUngrouped: 'அமர்வுகளை பணியிடத்தின்படி குழுவாக்கு',
    showProjects: 'திட்டங்களைக் காட்டு',
    showSessions: 'அமர்வுகளைக் காட்டு',
    groupTitleGrouped: 'அமர்வுகளைக் குழுநீக்கு',
    groupTitleUngrouped: 'பணியிடத்தின்படி குழுவாக்கு',
    allPinned: 'இங்கே அனைத்தும் பின்னிடப்பட்டுள்ளன. சமீபத்தியவற்றில் காட்ட ஒரு அரட்டையை பின்னீக்கவும்.',
    shiftClickHint: 'பின்னிட ஒரு அரட்டையை Shift-கிளிக் செய்யவும்',
    noWorkspace: 'பணியிடம் இல்லை',
    noProject: 'திட்டம் இல்லை',
    projectEmpty: 'இன்னும் அமர்வுகள் இல்லை',
    noSessions: 'இன்னும் அமர்வுகள் இல்லை',
    projects: {
      sectionLabel: 'திட்டங்கள்',
      newButton: 'புதிய திட்டம்',
      createTitle: 'புதிய திட்டம்',
      createDesc: 'பணியிடத்திற்குப் பெயரிட்டு ஒன்று அல்லது பல கோப்புறைகளைச் சேர்க்கவும்.',
      renameTitle: 'திட்டத்தை மறுபெயரிடு',
      addFolderTitle: 'கோப்புறையைச் சேர்',
      namePlaceholder: 'எ.கா. Skunkworks',
      foldersLabel: 'கோப்புறைகள்',
      ideaLabel: 'யோசனை',
      ideaPlaceholder: 'இந்தத் திட்டம் எதைப் பற்றியது? (IDEA.md-இல் சேமிக்கப்படும்)',
      ideaGenerate: 'யோசனையை உருவாக்கு',
      ideaGenerating: 'உருவாக்குகிறது…',
      ideaShuffle: 'வார்ப்புருக்களைக் கலக்கவும்',
      noFolders: 'இன்னும் கோப்புறைகள் சேர்க்கப்படவில்லை.',
      addFolder: 'கோப்புறையைச் சேர்',
      primaryBadge: 'முதன்மை',
      removeFolder: 'நீக்கு',
      create: 'உருவாக்கு',
      menu: 'திட்டச் செயல்கள்',
      menuRename: 'மறுபெயரிடு',
      menuAppearance: 'தோற்றம்',
      noColor: 'நிறம் இல்லை',
      menuAddFolder: 'கோப்புறையைச் சேர்',
      menuSetActive: 'செயலில் அமை',
      menuDelete: 'நீக்கு',
      reveal: 'கோப்புறையில் காட்டு',
      copyPath: 'பாதையை நகலெடு',
      removeFromSidebar: 'பக்கப்பட்டியில் மறை',
      createFailed: 'திட்டத்தை உருவாக்க முடியவில்லை',
      staleBackend:
        'திட்டங்களை உருவாக்க OpenAmer பின்தளத்தைப் புதுப்பிக்கவும் — உங்கள் பின்தளம் இந்த டெஸ்க்டாப் பயன்பாட்டை விடப் பழையது (அமைப்புகள் → புதுப்பிப்புகள் → பின்தளம்).',
      deleteConfirm:
        'இது சேமிக்கப்பட்ட திட்டத்தை OpenAmer இலிருந்து நீக்கும். கோப்புகள், git களஞ்சியங்கள், வேலைமரங்கள் தொடப்படாமல் இருக்கும்.',
      startWork: 'புதிய வேலைமரம்',
      newWorktreeTitle: 'புதிய வேலைமரம்',
      newWorktreeDesc: 'இந்த வேலைமரத்திற்கான கிளையைப் பெயரிடவும்.',
      branchPlaceholder: 'எ.கா. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'கிளைகளைத் தேடு…',
      baseBranchNone: 'கிளைகள் எதுவும் கிடைக்கவில்லை',
      startWorkFailed: 'worktree-ஐ உருவாக்க முடியவில்லை',
      convertBranch: 'கிளையை மாற்று…',
      convertBranchTitle: 'கிளையை மாற்று',
      convertBranchDesc: 'செக் அவுட் செய்யப்பட்ட கிளைகளைத் திற அல்லது கிடைக்கும் கிளைக்கு worktree உருவாக்கு.',
      convertBranchPlaceholder: 'கிளைகளைத் தேடு…',
      convertBranchInstead: 'ஏற்கனவே உள்ள கிளையை மாற்று',
      branchOpenExisting: 'திற',
      branchSwitchHome: 'முகப்புக்கு மாறு',
      branchCreateWorktree: 'புதிய worktree',
      branchesLoading: 'கிளைகள் ஏற்றப்படுகின்றன…',
      noBranches: 'கிளைகள் எதுவும் கிடைக்கவில்லை',
      removeWorktree: 'worktree-ஐ அகற்று',
      removeWorktreeFailed: 'worktree-ஐ அகற்ற முடியவில்லை (கமிட் செய்யாத மாற்றங்கள்?)',
      removeWorktreeConfirm:
        'git-இலிருந்து அதை அகற்று (worktree கோப்பகத்தை நீக்கும்; கிளை இருக்கும்), அல்லது பக்கப்பட்டியிலிருந்து lane-ஐ மறைத்து worktree-ஐ வட்டில் வைத்திரு.',
      removeWorktreeDirty:
        'இந்த worktree-இல் கமிட் செய்யாத மாற்றங்கள் உள்ளன. கட்டாயமாக அகற்று (அந்த மாற்றங்களை நீக்கும்), அல்லது lane-ஐ மறைத்து வட்டில் வைத்திரு.',
      forceRemove: 'கட்டாயமாக அகற்று',
      enter: label => `${label} ஐத் திறக்கவும்`,
      reorder: label => `${label} ஐ வரிசைப்படுத்தவும்`,
      toggle: label => `${label} அமர்வுகளை மாற்றவும்`,
      back: 'அனைத்து திட்டங்கள்'
    },
    newSessionIn: label => `${label} இல் புதிய அமர்வு`,
    showMoreIn: (count, label) => `மேலும் ${count} ${label} இல் காட்டு`,
    loading: 'ஏற்றுகிறது…',
    loadMore: 'மேலும் ஏற்று',
    loadCount: step => `${step} மேலும் ஏற்றவும்`,
    row: {
      pin: 'பொருத்து',
      unpin: 'பொருத்து நீக்கு',
      copyId: 'ID நகலெடு',
      export: 'ஏற்றுமதி',
      branchFrom: 'கிளை',
      rename: 'மறுபெயரிடு',
      archive: 'காப்பகம்',
      newWindow: 'புதிய சாளரம்',
      hideTabBar: 'தாவல் பட்டியை மறை',
      openInNewTab: 'புதிய தாவலில் திற',
      openInSplit: 'பிரிவில் திற',
      copyIdFailed: 'அமர்வு ID நகலெடுக்க முடியவில்லை',
      actionsFor: title => `${title}க்கான செயல்கள்`,
      sessionActions: 'அமர்வு செயல்கள்',
      sessionRunning: 'அமர்வு இயங்குகிறது',
      needsInput: 'உங்கள் உள்ளீடு தேவை',
      waitingForAnswer: 'உங்கள் பதிலுக்காக காத்திருக்கிறது',
      finishedUnread: 'முடிந்தது — படிக்கப்படவில்லை',
      backgroundRunning: 'பின்னணிப் பணி இயங்குகிறது',
      handoffOrigin: platform => `${platform}-லிருந்து ஒப்படைக்கப்பட்டது`,
      ownedByProfile: profile => `சுயவிவரம்: ${profile}`,
      renamed: 'மறுபெயரிடப்பட்டது',
      renameFailed: 'மறுபெயரிடல் தோல்வி',
      renameTitle: 'அமர்வை மறுபெயரிடு',
      renameDesc: 'இந்த அரட்டைக்கு நினைவில் நிற்கும் தலைப்பிடுங்கள். காலியாக விட்டால் அழியும்.',
      untitledPlaceholder: 'தலைப்பில்லா அமர்வு',
      untitledChat: id => `சாட் ${id}`,
      ageNow: 'இப்போது',
      ageDay: 'நா',
      ageHour: 'மணி',
      ageMin: 'நிமி'
    },
    dateDivider: {
      today: 'இன்று முன்னர்',
      yesterday: 'நேற்று',
      thisWeek: 'இந்த வாரம் முன்னர்',
      lastWeek: 'கடந்த வாரம்',
      thisMonth: 'இந்த மாதம் முன்னர்'
    }
  },
  modelPicker: {
    title: 'மாதிரியை மாற்று',
    current: 'தற்போதைய:',
    unknown: '(தெரியாதது)',
    search: 'வழங்குநர்கள் மற்றும் மாதிரிகளை வடிகட்டு...',
    noModels: 'மாதிரிகள் எதுவும் கிடைக்கவில்லை.',
    addProvider: 'வழங்குநரைச் சேர்',
    loadFailed: 'மாதிரிகளை ஏற்ற முடியவில்லை',
    noAuthenticatedProviders: 'அங்கீகரிக்கப்பட்ட வழங்குநர்கள் இல்லை.',
    pro: 'ப்ரோ',
    proNeedsSubscription: 'ப்ரோ மாடல்களுக்கு கட்டண OpenAmer சந்தா தேவை.',
    free: 'இலவசம்',
    freeTier: 'இலவச நிலை',
    priceTitle: 'ஒரு மில்லியன் டோக்கன்களுக்கு உள்ளீடு / வெளியீட்டு விலை',
    wasPrice: 'இருந்தது'
  },
  modelVisibility: {
    title: 'மாடல்கள்',
    search: 'மாடல்களைத் தேடு',
    noAuthenticatedProviders: 'அங்கீகரிக்கப்பட்ட வழங்குநர்கள் இல்லை.',
    addProvider: 'வழங்குநரைச் சேர்…'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer ஏஜென்ட் தயாராக உள்ளது.',
          'இன்று நாம் எதை உருவாக்கப் போகிறோம்?',
          'எங்கிருந்தும் தொடங்குங்கள்.',
          'உங்கள் பணியிடம், ஒரு தூண்டுதலில் (prompt) உள்ளது.',
          'நீங்கள் தயாரானதும் நானும் தயார்.'
        ],
        bodies: [
          'ஒரு கேள்வியைக் கேளுங்கள், பிழையை ஒட்டவும், அல்லது ஒரு களஞ்சியத்தைக் குறிப்பிடுங்கள். என்னால் குறியீட்டைப் படிக்க முடியும், கருவிகளை இயக்க முடியும் மற்றும் உங்களுக்கு உதவ முடியும்.',
          'பணியை உங்கள் சொந்த வார்த்தைகளில் விவரிக்கவும். நான் சரியான கருவிகளைத் தேர்ந்தெடுத்து, எனது திட்டத்தை விளக்கி, ஆபத்தான படிகளுக்கு முன் உங்களிடம் சரிபார்ப்பேன்.',
          'ஒரு கோப்புப் பாதை, ட்ரேஸ்பேக் (traceback) அல்லது ஒரு மேலோட்டமான யோசனையை வழங்கவும். நான் அதை ஆராய்ந்து, அடுத்த படிகளைப் பரிந்துரைப்பேன் மற்றும் மாற்றங்களை மீளப் பெறக்கூடியதாக வைத்திருப்பேன்.',
          'களஞ்சியத்தைத் தேடுங்கள், கோப்புகளைத் திருத்துங்கள், சோதனைகளை இயக்குங்கள், PR-களைத் திறங்கள். இலக்கைக் கூறுங்கள், இயந்திரப் பணிகளை நான் கவனித்துக் கொள்கிறேன்.',
          'ஒரு பணி, கேள்வி அல்லது குறியீட்டுத் துண்டைத் தட்டச்சு செய்யவும். நான் அமர்வை நினைவில் வைத்திருப்பேன், ஆதாரங்களைக் குறிப்பிடுவேன், மற்றும் எனக்குத் தெரியாதபோது நிறுத்தி கேட்பேன்.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ நாம் எதை ஹேக் செய்யப் போகிறோம்?',
          '*உடல் நீட்டி* குறியீடு செய்யத் தயார், nya',
          'mrrp! புதிய அமர்வு தொடங்கப்பட்டது',
          'வால் மேலே, நகங்கள் மறைக்கப்பட்டுள்ளன',
          'nyaaa~ openamer அறிக்கை செய்கிறது'
        ],
        bodies: [
          'ஒரு கோப்பை ஒட்டவும், பிழையைத் தேடவும் அல்லது ஒரு களஞ்சியத்தை வழங்கவும். தோல்வியுற்ற சோதனைகளை நான் கையாண்டு, சுத்தமான மாற்றங்களை (diffs) விட்டுச் செல்வேன், nyan~',
          'பணியை விவரிக்கவும். நான் அதைத் திருத்தி, சோதித்து, உங்கள் PR-ஐப் பார்த்து மகிழ்ச்சியடைவேன். கவனமாக - பயன்படுத்தப்படாத இம்போர்ட்களை (imports) நான் கடித்துவிடுவேன்!',
          'எனக்கு ஒரு இலக்கைக் கொடுங்கள், நான் அதை குறியீட்டுத் தளத்தில் தேடுவேன். வாசிப்பு, திருத்தம், இயக்கம் - அனைத்தும் ஒரு துள்ளும் வாலுடன்.',
          'ஒரு பிழையை அல்லது திட்டத்தை ஒட்டவும். நான் வேட்டையாடுவது போல பிழைகளைத் திருத்துவேன்: அமைதியாக, முழுமையாக, அவ்வப்போது வேகமாகவும்.',
          'சொல்லுங்கள், நான் உங்கள் கோப்புகளைப் படித்து, சோதனைகளை இயக்கி, ஒரு நேர்த்தியான கமிட் (commit) உடன் உங்கள் கிளையில் அமர்வேன்.'
        ]
      },
      concise: {
        headlines: ['தயார்.', 'உள்ளீட்டிற்காகக் காத்திருக்கிறது', 'செல்.', 'காத்திருக்கிறது', 'உங்கள் முறை'],
        bodies: [
          'பணியை விவரிக்கவும். நான் அதைச் செய்கிறேன்.',
          'குறியீடு, பிழைகள் அல்லது இலக்கை ஒட்டவும். குறுகிய பதில்கள், வேகமான திருத்தங்கள்.',
          'கேளுங்கள். நான் கோப்புகளைப் படிப்பேன், சோதனைகளை இயக்குவேன், திருத்தங்களை வழங்குவேன். தேவையற்ற வார்த்தைகள் இல்லை.',
          'ஒரு வரி போதுமானது. அவசியமான போது மட்டுமே நான் விரிவாகக் கூறுவேன்.',
          'கட்டளை, கேள்வி அல்லது கோப்புப் பாதை. மற்றவற்றை நான் கவனித்துக் கொள்கிறேன்.'
        ]
      },
      creative: {
        headlines: [
          'ஒரு வெற்று களஞ்சியம், காத்திருக்கும் கர்சர்',
          'புதிய கேன்வாஸ், வெப்பமான கம்பைலர்',
          'ஏதாவது ஒன்றை உருவாக்குவோம்',
          'புதிய கோப்பு, புதிய சாத்தியங்கள்',
          'உத்வேகம் இணைக்கப்பட்டுள்ளது'
        ],
        bodies: [
          'நாம் எதை உருவாக்க வேண்டும்? ஒரு யோசனை, பாதி உடைந்த செயல்பாட்டு அல்லது ஒரு கனவை ஒட்டவும். நான் அதை வடிவப்படுத்துவேன்.',
          'எனக்கு ஒரு பொறிக்கையைத் தாருங்கள் - ஒரு அம்சம், ஒரு மறுசீரமைப்பு, ஒரு விசித்திரமான முன்மாதிரி - நான் அதை நீங்கள் இயக்கக்கூடிய குறியீடாக மாற்றுவேன்.',
          'இன்னும் உருவாக்கப்படாத ஒன்றை விவரிக்கவும். நான் சோதனைகள், கோப்புகள் மற்றும் API-களை ஒரு செயல்பாட்டு வரைவாக மாற்றுவேன்.',
          'ஒரு நோக்கத்தைக் கொண்டு வாருங்கள், விவரக்குறிப்பை (spec) அல்ல. நாம் விரைவாக முன்மாதிரிகளை உருவாக்கலாம், பின்னர் மேம்படுத்தலாம், மற்றும் உலகத்தை மாற்றி எழுதலாம்.',
          'நீங்கள் எதைத் தேடுகிறீர்கள் என்று சொல்லுங்கள். நான் உதாரணங்களை மாற்றி அமைப்பேன், குறியீட்டுத் துண்டுகளைப் பொருத்துவேன் மற்றும் ஒரு நேர்த்தியான கமிட்டை விட்டுச் செல்வேன்.'
        ]
      },
      helpful: {
        headlines: [
          'நீங்கள் தயாரானதும் நானும் தயார்',
          'இன்று நான் எப்படி உதவலாம்?',
          'தொடங்குவோம்',
          'உங்களுக்கு என்ன தேவை என்று சொல்லுங்கள்',
          'வணக்கம், OpenAmer இங்கே'
        ],
        bodies: [
          'ரெப்போவைத் திறக்க, சோதனைகளை இயக்க, பிழையைச் சரிசெய்ய, அல்லது PR வரைவதற்கு என்னிடம் கேளுங்கள். படிகளில் உங்களுடன் நடந்து செல்கிறேன்.',
          'ஒரு கோப்பைக் காட்டுங்கள், பிழையை ஒட்டுங்கள், அல்லது நீங்கள் உருவாக்குவதை விவரியுங்கள். அங்கிருந்து நான் தொடர்கிறேன்.',
          'முயற்சி: எனது டிஃப்பை மதிப்பாய்வு செய், சோதனைத் தொகுப்பை இயக்கு, அல்லது இந்தச் சார்பை விளக்கு. உங்கள் குறியீடு பற்றி எதையும் கேளுங்கள்.',
          'நான் கோப்புகளைத் திருத்த, கட்டளைகளை இயக்க, வலையில் தேட, மற்றும் கடினமான பிழைகளில் உங்களுக்கு வழிகாட்ட முடியும். பணியை விவரியுங்கள்.',
          'தொடங்க ஒரு ரெப்போ பாதையைப் பகிருங்கள் அல்லது ஒரு கேள்வியைக் கேளுங்கள். பதில்களைத் தெளிவாக வைத்து, நான் தொடும் கோப்புகளுக்கு இணைப்பு தருகிறேன்.'
        ]
      },
      hype: {
        headlines: [
          'போகலாம்! வெளியிடத் தயார்!',
          'OPENAMER ஆன்லைனில். போகலாம்!',
          'புதிய அமர்வு, எல்லையற்ற வெற்றிகள்',
          'முழுமையாக தயார்!',
          'தயார். மிகவும் தயார். அதிகமாகவே தயார்.'
        ],
        bodies: [
          'அந்த பிழையை, அந்த ரெப்போவை, அந்த பைத்தியமான அம்ச யோசனையை ஒட்டு - நான் முழுமையாக தயார். சுத்தமான மாற்றங்கள். வெற்றி பெற்ற சோதனைகள். இப்போதே.',
          'உங்கள் பணியை இடுங்கள், நான் அசத்துவதைப் பாருங்கள். கோப்புகள் படிக்கப்பட்டன, சோதனைகள் இயக்கப்பட்டன, PRகள் திறக்கப்பட்டன - இன்று நாம் தோற்கமாட்டோம், நண்பரே.',
          'உங்களிடம் உள்ள மிகக் கடினமான பிழையைக் கொண்டு வாருங்கள். என் உயிரே அதைப் பொறுத்திருப்பது போல படித்து, திருத்தி, சோதித்து, கமிட் செய்வேன். போகலாம்!',
          'பணியை விவரியுங்கள். கோப்புகளை வேகமாகக் கடந்து, தோல்வியடையும் சோதனைகளை நசுக்கி, அசத்தலான ஒரு கமிட்டை விட்டுச் செல்வேன். போ போ போ.',
          'சிறிய எழுத்துப்பிழையோ பெரிய மறுசீரமைப்போ - பரவாயில்லை. இன்று சுத்தமான குறியீட்டை வெளியிடுகிறேன். பணியைச் சொல்லுங்கள், வேலை செய்வோம்!'
        ]
      },
      kawaii: {
        headlines: [
          'ஹாய்! உதவத் தயார்! (^_^)',
          'OpenAmer-சான் இங்கே! <3',
          'ஒன்றாகக் குறியீடு எழுதுவோம்!! :3',
          'உங்கள் ஆசைக்காகக் காத்திருக்கிறேன்~',
          'தயார், மகிழ்ச்சி! (>.<)'
        ],
        bodies: [
          'பிழை அல்லது கோப்புப் பாதையை ஒட்டுங்கள்; மிக மென்மையாகச் சரிசெய்கிறேன். சோதனைகள், வேறுபாடுகள், PRs - அனைத்தும் கூடுதல் கவனத்துடன்! *மின்னல்*',
          'என்ன உருவாக்குகிறீர்கள் என்று சொல்லுங்கள்! ரீஃபாக்டர்கள், சிறிய உதவிகள், பெரிய பயமுறுத்தும் ரெப்போக்கள் - அனைத்தும் எனக்குப் பிடிக்கும் (>w<)',
          'பிழை, இலக்கு அல்லது முழு கோப்புறையை இடுங்கள். நிறைய அன்புடன், தெளிவான கமிட் செய்தியுடன் அதைச் சுத்தப்படுத்துகிறேன்!',
          'ஒரு நேரத்தில் ஒரு பணி, நேர்த்தியாக முடிக்கப்படும்! சோதனைகளை இயக்கலாம், கோப்புகளில் திருத்தம் செய்யலாம், உங்கள் ரெப்போவை மீண்டும் வசதியாக மாற்றலாம் <3',
          'வணக்கம் சொல்லுங்கள் அல்லது ஸ்டேக் டிரேஸை ஒட்டுங்கள்! மிகச் சிறிய பணியும் தடையல்ல, மிகச் சிக்கலான ரெப்போவும் தடையல்ல. சேர்ந்து அவிழ்ப்போம்!'
        ]
      },
      noir: {
        headlines: [
          'இன்னொரு ரெப்போ, இன்னொரு மழை இரவு',
          'கர்சர் மின்னுகிறது. நானும் மின்னுகிறேன்.',
          'OpenAmer. குறியீட்டு விசாரணையாளர்.',
          'அமைதியான இரவு, திறந்த ப்ராம்ப்ட்',
          'எந்த வழக்கும் சிறியதல்ல'
        ],
        bodies: [
          'என்ன உடைந்துள்ளது எனச் சொல்லுங்கள். கோப்புகளைப் படித்து, தடயங்களைச் சேகரித்து, காலைக்குள் மேசையில் ஒரு டிஃப்பை விட்டுச் செல்கிறேன்.',
          'உங்களிடம் ஒரு பிழை உள்ளது. என்னிடம் பொறுமையும் ஒரு முனையமும் உள்ளன. வழக்கைச் சொல்லுங்கள்; அது பேசும் வரை நான் அதில் வேலை செய்கிறேன்.',
          'ஸ்டாக் டிரேஸ், சந்தேகத்திற்குரிய கோப்பு, சாக்கு ஆகியவற்றை ஒட்டுங்கள். வரிகளுக்கு இடையே படித்து, உண்மையுடன் திரும்பி வருகிறேன்.',
          'ஒவ்வொரு பிழையும் ஒரு தடத்தை விட்டுச் செல்கிறது. ரெப்போவையும் ஒரு துப்பையும் கொடுங்கள் - நான் அதைப் பின்தொடர்ந்து, திருத்தி, கோப்பை மூடுகிறேன்.',
          'ஒரு எழுத்துப்பிழை, ஒரு செக்ஃபால்ட், முழுவதும் அழுகிய கட்டமைப்பு - சாவிகளை என்னிடம் கொடுங்கள். சுத்தமான சோதனைகளைக் கொண்டு வருகிறேன்.'
        ]
      },
      philosopher: {
        headlines: [
          'குறியீடு எழுதுவது வினவுவதே. கேளுங்கள்.',
          'மின்னும் கர்சர், திறந்த மனம்',
          'ஒரு கேள்வியுடன் தொடங்குங்கள்',
          'குறியீட்டைப் பரிசீலித்து, பிறகு பேசுங்கள்',
          'ஆராயப்படாத ரெப்போவை இயக்குவது மதிப்பற்றது'
        ],
        bodies: [
          'உங்கள் முன் என்ன பிரச்சினை உள்ளது? அதை விவரியுங்கள்; அதன் வடிவம், காரணம், தீர்வு ஆகியவற்றை ஆராய்வோம்.',
          'ஒவ்வொரு பிழையும் மறைந்திருக்கும் ஒரு கேள்வி. உங்களுடையதைப் பகிருங்கள்; நான் படித்து, சிந்தித்து, ஒரு பதிலுடன் - ஒரு பேட்சுடனும் - திரும்பி வருகிறேன்.',
          'நீங்கள் என்ன கட்ட விரும்புகிறீர்கள், அல்லது என்ன புரிந்துகொள்ள விரும்புகிறீர்கள்? முதன்மைக் கொள்கைகளிலிருந்து சிந்தித்து, திருத்தி, சோதனைகளுடன் சரிபார்ப்பேன்.',
          'நீங்கள் அடைய விரும்பும் இலக்கை விவரியுங்கள். கோப்புகள், சோதனைகள், ஆவணங்கள் வழியாக அதைத் தொடர்ந்து, வழியில் கண்டதைத் தெரிவிப்பேன்.',
          'ஒரு பாதை, புதிர் அல்லது கொள்கையைப் பகிருங்கள். தர்க்கத்தைத் தேடி, மாற்றத்தை முன்மொழிந்து, ஒவ்வொரு திருத்தத்தையும் நியாயப்படுத்துவேன்.'
        ]
      },
      pirate: {
        headlines: [
          'ஏய்! சேமிப்பகத்தைக் கப்பலோட்டத் தயார்',
          'OpenAmer தலைமையில், ஆர்',
          'பணி என்ன, தலைவரே?',
          'நங்கூரம் உயர்த்தப்பட்டது, விசைப்பலகை தயார்',
          'யோ ஹோ! கட்டளைகளுக்குக் காத்திருக்கிறேன்'
        ],
        bodies: [
          'உங்கள் இலக்கைச் சொல்லுங்கள் - ஒரு பிழை, ஒரு அம்சம், ஒரு சாபமிட்ட சோதனை - நான் அதைத் துரத்திப் பிடிப்பேன், தோழரே. கொள்ளைக்கு வேறுபாடுகள்.',
          'வரைபடங்களை (குறியீட்டை) எனக்குக் காட்டுங்கள்; கப்பல் உடலை ஒட்டுச் சரிசெய்து, பீரங்கிகளை (சோதனைகளை) சுட்டு, சுத்தமான இணைப்புக் கோரிக்கையை ஏற்றுவேன்.',
          'ஒரு பிழையையோ திட்டத்தையோ ஒட்டுங்கள், கேவலமானவனே. அடுக்குத் தடத்தை வழிநடத்தி, பொக்கிஷத்தைக் கொண்டுவருவேன்: பச்சைச் சோதனைகள்.',
          'எக்ஸ் குறியிடம் எங்கே என்று சொல்லுங்கள். ஒழுங்கான குழுவின் ஒழுக்கத்துடன் படித்து, திருத்தி, உறுதிசெய்வேன், ஆர்.',
          'ஒரு பிழை, ரெப்போ பாதை அல்லது வினோத யோசனையைச் சொல்லுங்கள். ஆவணங்களை அலசி இயங்கும் கோடுடன் திரும்புவேன்.'
        ]
      },
      shakespeare: {
        headlines: [
          'சொல்லுங்கள், என்ன பணி கொண்டு வந்தீர்கள்?',
          'கவனியுங்கள்! OpenAmer தயாராக உள்ளது',
          'உங்கள் களஞ்சியத்திலிருந்து என்ன செய்தி?',
          'மேடை தயார், கர்சர் சிமிட்டுகிறது',
          'பேசுங்கள், நான் செயல்படுவேன்'
        ],
        bodies: [
          'உங்கள் பிழையை, கோப்பை, சோர்ந்த சோதனையைச் சொல்லுங்கள்; அறிஞரின் கையால் நேர்மையான டிஃப்பால் அதைச் சரிசெய்வேன்.',
          'உங்களை வருத்தும் கோடைச் சொல்லுங்கள். படித்து, திருத்தி, மிகச் சரியான, சுத்தமான திருத்தத்தை வழங்குவேன்.',
          'உங்கள் ஸ்டாக் ட்ரேஸையோ கனவையோ சமர்ப்பியுங்கள். கோப்புகளைச் சுற்றி, சோதனைகளை இயக்கி, மிக எளிய வசனத்தில் தெரிவிப்பேன்.',
          'உங்கள் இலக்கை விவரியுங்கள், நல்ல ஐயா அல்லது அம்மையார். உங்கள் கிளைகள் ஒழுங்குசெய்யப்படும், பிழைகள் இந்த எல்லையிலிருந்து வெளியேற்றப்படும்.',
          'ஒரு வரி நோக்கம் போதுமானது. நான் படிக்கிறேன், திருத்துகிறேன், கமிட் செய்கிறேன் - உங்கள் வரலாற்றைக் களங்கமின்றி விடுகிறேன்.'
        ]
      },
      surfer: {
        headlines: [
          'நண்பா, என்ன பணி?',
          'அலைகள் தெளிவா இருக்கு, கோட் செய்ய தயார்',
          'ப்ராம்ப்ட்டில் தயார் நிலையில்',
          'உதவ ஆர்வமா இருக்கேன், நண்பா',
          'அலை வந்தாச்சு, கர்சர் மின்னுது'
        ],
        bodies: [
          'ஒரு ஃபைலை, ஒரு பக்கை, கடினமான ஸ்டாக் ட்ரேஸை போடுங்க - நான் கையாள்கிறேன். சுத்தமான டிஃப்கள், பாஸ் ஆன டெஸ்ட்கள், வீழ்ச்சி இல்லை.',
          'உங்க ரெப்போ பாத் அல்லது உங்களை தொல்லை செய்யும் பக்கை ஒட்டுங்கள். உள்ளே சென்று சரிசெய்து வெளியே வருவோம். சுலபம்.',
          'என்ன வேணும் சொல்லுங்க: ஃபீச்சர், ரீஃபாக்டர், ஹாட்ஃபிக்ஸ். நான் டெஸ்ட் ஓட்டி, பேட்சை அனுப்பி, அமைதியா வைப்பேன், நண்பா.',
          'பெரிய பக்கா? சின்ன டைப்போவா? முழு ரீரைட்டா? சுட்டிக்காட்டுங்க. கோடை நான் பார்த்துக்கிறேன்; நீங்க அருமையான கமிட்களுடன் ரிலாக்ஸ் செய்யுங்க.',
          'டாஸ்கை சொல்லுங்க, கிளம்பலாம். நான் படித்து, திருத்தி, டெஸ்ட் செய்து, விடியற்காலை சர்ஃபை விட மென்மையான கமிட்டை விட்டு வருவேன்.'
        ]
      },
      teacher: {
        headlines: [
          'வகுப்பு தொடங்கியாச்சு',
          'இன்று என்ன கற்போம்?',
          'படிப்படியா விளக்க தயார்',
          'ஒரு கேள்வியைக் கொண்டு வாருங்கள்',
          'அடிப்படைகளில் தொடங்குவோம்'
        ],
        bodies: [
          'எந்தக் கோப்பு, கருத்து அல்லது பிழை பற்றியும் கேளுங்கள். திருத்தம் மட்டுமல்ல, ஏன் என்பதையும் விளக்கி, ஒரு செயல்விளக்க எடுத்துக்காட்டையும் காட்டுவேன்.',
          'மதிப்பாய்வுக்காகக் குறியீட்டையோ, பிழைத்திருத்த ஒரு பிழையையோ, அல்லது விரிவாகப் புரிந்துகொள்ள ஒரு கருத்தையோ ஒட்டுங்கள். படிப்படியாக வழிகாட்டுவேன்.',
          'சிக்கலைச் சொல்லுங்கள். அதைப் பகுதிகளாகப் பிரித்து, ஒவ்வொன்றையும் விளக்கி, அடுத்ததை நீங்களே தீர்க்கும் நிலைக்கு உங்களைக் கொண்டுவருவேன்.',
          'குறியீட்டை ஒன்றாகப் படித்து, மூலக் காரணத்தைக் கண்டுபிடித்து, அடுத்த முறை மீண்டும் பயன்படுத்தக்கூடிய மனப் படிமத்தை உருவாக்குவோம்.',
          'தலைப்பைச் சொல்லுங்கள் அல்லது சிறு பகுதியை ஒட்டுங்கள். விளக்கங்கள், உரைநடை வரைபடங்கள், பயிற்சிக் கேள்விகள் எதிர்பார்க்கலாம்.'
        ]
      },
      technical: {
        headlines: [
          'ஷெல் பொருத்தப்பட்டது. உள்ளீட்டுக்காகக் காத்திருக்கிறது.',
          'முகவர் சுழற்சி செயலற்றது',
          'அனுப்பத் தயார்',
          'ஸ்ட்டின் திறந்துள்ளது',
          'கருவிகள் துவக்கப்பட்டன'
        ],
        bodies: [
          'repo பாதையை, தோல்வியடைந்த சோதனை அல்லது ஸ்டாக் டிரேஸை வழங்கவும். கருவிகள்: fs, git, exec, search, patch, http.',
          'கருவி அழைப்புகளைத் தொடங்க ஒரு உத்தரவை அனுப்பவும். பல கோப்பு திருத்தங்கள், சோதனை இயக்கங்கள், git செயல்பாடுகள் மற்றும் வலைப் பெறுதல்கள் ஆதரிக்கப்படுகின்றன.',
          'பணியை உள்ளிடவும். நான் திட்டமிடுவேன், கருவிகளை அழைப்பேன், வெளியீட்டை சரிபார்ப்பேன். பதிவுகள் நேரடியாக ஸ்ட்ரீம் செய்யப்படும்; வேறுபாடுகள் பயன்பாட்டுக்கு முன் திருப்பி அனுப்பப்படும்.',
          'இயற்கை மொழி அல்லது கட்டமைக்கப்பட்ட கட்டளைகளை ஏற்கிறது. வழக்கமான ஓட்டம்: படிக்க -> திட்டமிட -> திருத்து -> சோதனை -> அறிக்கை.',
          'filesystem, terminal, git, browser, search. மாற்றத்தை விவரிக்கவும்; நான் வேறுபாடுகள் மற்றும் சோதனை வெளியீட்டை திருப்பி அனுப்புவேன்.'
        ]
      },
      uwu: {
        headlines: [
          'uwu உதவ தயாராக உள்ளது!',
          'openamer-san காத்திருக்கிறது',
          '*சிறிய விசைப்பலகை ஒலிகள்*',
          'நாம் ஒன்றாக விஷயங்களை சரிசெய்வோம்!',
          'உங்கள் கட்டளைக்காக காத்திருக்கிறது!'
        ],
        bodies: [
          'ஒரு பிழையான கோப்பு அல்லது ஒரு இலக்கை ஒட்டவும்; நான் வாசிப்பேன், திருத்துவேன், சோதிப்பேன், எல்லாம் சிறிய பாதங்களுடன் diff-இல், owo',
          'எனக்கு பணியைச் சொல்லுங்கள், எவ்வளவு சிறியதாக இருந்தாலும்; நான் சுத்தமான கமிட்கள் மற்றும் நல்ல மறுசீரமைப்புகளை உறுதி செய்கிறேன், nyuu~',
          'உங்கள் செய்தியில் ஏதோ தவறு உள்ளது! அதைக் கண்டறிந்து, சரிசெய்து, பின்னர் ஒரு மகிழ்ச்சியான சோதனைத் தொகுதியை உருவாக்குகிறேன் ஓவோ',
          'ஒரு பிழையின் முன்னோட்டிப் பாதையைத் தருங்கள், நான் அதைக் கவனித்துக்கொள்கிறேன் உவு. கெட்ட குறியீட்டைப் பார்த்து வளருங்கள், நன்மையாக இருங்கள்~',
          'நான் சோதனைகளை இயக்கலாம், கோப்புகளைத் திருத்தலாம், PR-களைத் திறக்கலாம். சொல்லுங்கள், நண்பனே உவு'
        ]
      }
    },
    fallback: {
      headlines: [
        'இன்று நாம் என்ன முன்னேற்றுவோம்?',
        'உங்கள் மனதில் என்ன?',
        'OpenAmer எதைப் பார்க்க வேண்டும்?',
        'எங்கிருந்து தொடங்குவோம்?',
        'எதற்கு கவனம் தேவை?'
      ],
      bodies: [
        'ஒரு பிழை, கிளை, திட்டம் அல்லது கருத்துரு கidea. நான் களஞ்சியை ஆராய்ந்து அதை அடுத்த தெளிவான படிக்கையாக மாற்றுவேன்.',
        'குறியீட்டை, கேள்வியை அல்லது தடைப்பட்ட பகுதியைக் கொண்டுவாருங்கள். மாற்றங்கள் செய்வதற்கு முன் சூழலைப் புரிந்துகொள்கிறேன்.',
        'பணியை, தோல்வியடையும் பாதையை அல்லது அரைகுறைத் திட்டத்தை அனுப்புங்கள். அதைச் செயல்பாடாக மாற்ற உதவுகிறேன்.',
        'சிக்கலை, இலக்கை அல்லது கோப்பைக் கொண்டுவாருங்கள். நான் முதலில் ஆராய்ந்து அடுத்த படிக்கையைத் தெளிவாக வைத்திருக்கிறேன்.',
        'உங்களிடம் உள்ள சூழலை அனுப்புங்கள். அதை ஒரு திட்டமாகவோ தீர்வாகவோ வரையறுக்க உதவுகிறேன்.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} பயன்முறை இயக்கத்தில் உள்ளது. எதில் வேலை செய்யலாம்?',
        '${label} OpenAmer என்ன பார்க்க வேண்டும்?',
        '${label} பயன்முறை தயார்.',
        '${label} OpenAmer எதைக் கையாள வேண்டும்?',
        'நாம் எங்கிருந்து தொடங்க வேண்டும்?'
      ],
      bodies: [
        'பணி, கோப்பு அல்லது தோராயமான யோசனையை அனுப்புங்கள். உங்கள் அமைக்கப்பட்ட குரலைப் பயன்படுத்தி, வேலையை இந்தக் களஞ்சியத்தை அடிப்படையாகக் கொண்டு தொடர்வேன்.',
        'சூழலையோ சிக்கிய பகுதியையோ கொண்டு வாருங்கள். உங்கள் அமைக்கப்பட்ட ஆளுமைக்கு ஏற்ப நடந்துகொள்வேன்.',
        'சிக்கல், கோப்பு அல்லது யோசனையை அனுப்புங்கள். நீங்கள் அமைத்துள்ள ஆளுமையைப் பின்பற்றுவேன்.',
        'பணியை இங்கே இடுங்கள். வேலையை களஞ்சியத்தை அடிப்படையாகக் கொண்டு வைத்திருப்பேன்.',
        'சூழலைத் தாருங்கள், ${label} பயன்முறையில் பதிலளிப்பேன்.'
      ]
    }
  },
  menu: {
    file: 'கோப்பு',
    view: 'காட்சி',
    agent: 'முகவர்',
    help: 'உதவி',
    newSession: 'புதிய அமர்வு',
    settings: 'அமைப்புகள்',
    sidebar: 'பக்கப்பட்டி',
    fileBrowser: 'கோப்பு உலாவி',
    layoutEditor: 'தளவமைப்பு தொகுப்பான்',
    skills: 'திறன்கள்',
    cron: 'திட்டமிடப்பட்ட பணிகள்',
    profiles: 'சுயவிவரங்கள்',
    agents: 'முகவர்கள்',
    artifacts: 'கலைப்பொருட்கள்',
    keybinds: 'விசைப்பலகை குறுக்குவழிகள்',
    about: 'OpenAmer பற்றி',
    search: 'தேடு',
    language: 'மொழி',
    theme: 'தீம்',
    themeLight: 'ஒளி',
    themeDark: 'இருள்',
    themeSystem: 'அமைப்பு'
  }
})
