import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ho — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ho = defineLocale({
  fileMenu: {
    revealFileManager: 'Loko i feia i pulkeata',
    revealInSidebar: 'Nokegau i keia ai',
    copyPath: 'Kopia i roa',
    copyRelativePath: 'Kopia i roa i makirara',
    rename: 'Gorea…',
    delete: 'Momoi',
    renameTitle: 'Gorea',
    renameLabel: 'Norea baru',
    deleteBody: 'Ba bai moved kagoi — ita lokoini hine restore.',
    pathCopied: 'I roa i kopia',
    revealFinder: 'Vakaia long Finder',
    revealExplorer: 'Vakaia long File Explorer',
    deleteTitle: name => `${name} ke mitaeb?`
  },
  boot: {
    ready: 'OpenAmer Desktop i tai',
    steps: {
      connectingGateway: 'Hahura i live desktop gateway',
      loadingSettings: 'Load i OpenAmer settings',
      loadingSessions: 'Load i recent sessions',
      startingDesktopConnection: 'Start i desktop connection',
      startingOpenAmerDesktop: 'Start i OpenAmer Desktop…'
    },
    errors: {
      backgroundExited: 'OpenAmer background process i lasa.',
      backgroundExitedDuringStartup: 'OpenAmer background process i lasa while i start.',
      backendStopped: 'Backend i stop',
      desktopBootFailed: 'Desktop boot i mak-fail',
      gatewayConnectionLost: 'Connection i losa long gateway',
      gatewaySignInRequired: 'Gateway sign-in i tenegu',
      ipcBridgeUnavailable: 'Desktop IPC bridge i no available.'
    },
    failure: {
      title: 'OpenAmer i no start',
      description: 'Background gateway i no kamap. Kalabo i recovery step i paina. Tano i lasa i chat mo settings.',
      remoteTitle: 'Remote gateway sign-in i tenegu',
      remoteDescription:
        'I remote gateway session i expire. Sign in again long reconnect. Tano i lasa i chat mo settings.',
      retry: 'Try again',
      useLocalGateway: 'Yohota local gateway',
      back: 'Lohi',
      openLogs: 'Loko i logs',
      repairHint: 'Repair i run again installer, ka i take minutu hafu long machine baru.',
      signOutAndSignIn: 'Sign out tani sign in',
      remoteFailureHint: 'Check i gateway URL na sign-in long Gateway settings, o switch long local gateway.',
      hideRecentLogs: 'Hide i recent logs',
      showRecentLogs: 'Show i recent logs',
      signedInTitle: 'I signed in',
      signedInMessage: 'Reconnect long remote gateway…',
      signInIncompleteTitle: 'Pue kutu i-complete',
      signInIncompleteMessage: 'Windo apapu i-kumu para authentication i-finish.',
      signInFailed: 'Pue i-fail',
      signInToRemoteGateway: 'Pue long remote gateway',
      identityProvider: 'wosere provider long yu',
      repairInstall: 'Repairim install',
      gatewaySettings: 'Gateway set',
      remoteSignInHint: signInLabel =>
        `Save karel remote browser session se sign out kara, phir ${signInLabel} ke khola. Bundled backend me jais ke liye local gateway ke use kara.`,
      signInWithProvider: provider => `${provider} se sign in kara`
    },
    desktopBootFailedWithMessage: message => `Desktop boot fail bhelak: ${message}`
  },
  notifications: {
    hide: 'Goma',
    show: 'Hai',
    clearAll: 'Clear tupela',
    backendOutOfDateTitle: 'Backend i-old',
    backendOutOfDateMessage:
      'Backend long OpenAmer i-old long desktop build long yu, ka i-work gut. Update i-tokana hia.',
    installMethodUnsupportedTitle: 'Install method i-unsupported',
    updateReadyTitle: 'Update i-ready',
    seeWhatsNew: 'Hai nao i-new',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT i-need ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs i-reject API key (401).',
      gatewayAuthFailed: 'Gateway authentication i-fail — check API_SERVER_KEY long yu.',
      methodNotAllowed: 'Desktop backend i-reject request (405 Method Not Allowed). Toka restart OpenAmer Desktop.',
      microphonePermission: 'Microphone permission i-deny.',
      openaiRejectedApiKey: 'OpenAI i-reject API key.',
      openaiTtsNeedsKey: 'OpenAI TTS i-need VOICE_TOOLS_OPENAI_KEY na OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI API key ke reject karel (${status} invalid_api_key).`
    },
    voice: {
      configureSpeechToText: 'Configure speech-to-text para i-use voice mode.',
      microphoneAccessDenied: 'Microphone access i-deny.',
      microphoneConstraintsUnsupported: 'Device hia i-no support microphone constraints.',
      microphoneFailed: 'Microphone i-fail',
      microphoneInUse: 'Microphone i-use long app narapos.',
      microphonePermissionDenied: 'Microphone permission i-deny.',
      microphoneUnsupported: 'Runtime hia i-no support microphone recording.',
      noMicrophone: 'Microphone i-no find.',
      noSpeechDetected: 'Speech i-no detect',
      playbackFailed: 'Voice playback i-fail',
      recordingFailed: 'Voice recording i-fail',
      transcriptionFailed: 'Voice transcription i-fail',
      transcriptionUnavailable: 'Tok i no ken transkripsim long wanpela.',
      tryRecordingAgain: 'Trai long risit olsem.',
      unavailable: 'Tok i no stap',
      couldNotStartSession: 'Ino save startim voice session',
      microphoneStartFailed: 'Ino save startim mikrofon rekod.'
    },
    native: {
      approvalTitle: 'Nid mak',
      approveAction: 'Mak',
      rejectAction: 'Sutim',
      inputTitle: 'Nid putim toks',
      inputBody: 'OpenAmer i wait long yu long tok.',
      turnDoneTitle: 'OpenAmer i pinish.',
      turnDoneBody: 'Tok i redi.',
      turnErrorTitle: 'Wok i fail',
      backgroundDoneTitle: 'Bakhauvn wok i pinish',
      backgroundFailedTitle: 'Bakhauvn wok i fail',
      creditsTitle: 'Moni'
    },
    region: 'Notifikesen',
    dismiss: 'Lao notifikesen',
    details: 'Detail',
    copyDetail: 'Kopi detail',
    copyDetailFailed: 'Ino save kopi notifikesen detail',
    updateOpenAmer: 'Updateim OpenAmer',
    more: count => `${count} ʻē aʻe ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} hoʻohui hou${count === 1 ? '' : 's'} i loaʻa.`
  },
  billingBlock: {
    titleOpenamer: 'OpenAmer moni i pinis',
    fallbackMessage: 'Asidens bilong yu i no gat moni. Putim moni to wok gutpela.',
    openBilling: 'Lukim moni sin',
    addCredits: 'Putim moni',
    dismiss: 'Kanselim',
    titleProvider: provider => `Credit khatam bhelak — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Hideim hap soris',
    showSidebar: 'Showim hap soris',
    search: 'Findim',
    searchTitle: 'Findim sisen, luk, en wok',
    swapSidebarSides: 'Raitim hap soris',
    swapSidebarSidesTitle: 'Raitim hap bilong sisen en fail browser',
    hideRightSidebar: 'Hideim hap soris bilong longet',
    showRightSidebar: 'Showim hap soris bilong longet',
    muteHaptics: 'Kanselim vibresen',
    unmuteHaptics: 'Laitim vibresen',
    openSettings: 'Lukim setings',
    openStarmap: 'Lukim grafig bilong memori',
    openKeybinds: 'Mak bilong kibod',
    layoutEditor: 'Edita bilong luk',
    layoutEditorTitle: 'Edita bilong luk — ⌘-click i laitim luk',
    minimize: 'Laka',
    maximize: 'Gabu',
    closeWindow: 'Kloza'
  },
  keybinds: {
    title: 'Mak bilong kibod',
    search: 'Findim mak…',
    rebind: 'Senim mak',
    reset: 'Laitim long start',
    resetAll: 'Laitim olgeta',
    pressKey: 'Pusim ki…',
    actions: {
      'view.showTerminal': 'Halia makait terinial',
      'view.newTerminal': 'Terinial ninu',
      'view.nextTerminal': 'Terinial havi',
      'view.prevTerminal': 'Terinial mu',
      'view.closeTerminal': 'Ruki terinial',
      'view.terminalSelection': 'Ba seleksiyon terinial long writim',
      'view.closeTab': 'Ruki tab',
      'view.reopenTab': 'Tab ruki nabe',
      'view.flipPanes': 'Halia makait side i',
      'appearance.toggleMode': 'Halia makait mak / kemait',
      'profile.default': 'Halia profil default',
      'profile.switch.1': 'Halia profil 1',
      'profile.switch.2': 'Halia profil 2',
      'profile.switch.3': 'Halia profil 3',
      'profile.switch.4': 'Halia profil 4',
      'profile.switch.5': 'Halia profil 5',
      'profile.switch.6': 'Halia profil 6',
      'profile.switch.7': 'Halia profil 7',
      'profile.switch.8': 'Halia profil 8',
      'profile.switch.9': 'Halia profil 9',
      'profile.switch.10': 'Halia profil 10',
      'profile.switch.11': 'Halia profil 11',
      'profile.switch.12': 'Halia profil 12',
      'profile.switch.13': 'Halia profil 13',
      'profile.switch.14': 'Halia profil 14',
      'profile.switch.15': 'Halia profil 15',
      'profile.switch.16': 'Halia profil 16',
      'profile.switch.17': 'Halia profil 17',
      'profile.switch.18': 'Halia profil 18',
      'profile.next': 'Profil havi',
      'profile.prev': 'Profil mu',
      'profile.toggleAll': 'Halia makait mak profil hotu',
      'profile.create': 'Wokim profil',
      'composer.send': 'Ba mesej',
      'composer.newline': 'Halia lain ninu',
      'composer.steer': 'Halia turn i save long run',
      'composer.queue': 'Mesej mak i wait',
      'composer.sendQueued': 'Ba turn kyui havi',
      'composer.mention': 'Referim file, folder, URL',
      'composer.slash': 'Palette command slash',
      'session.focusSearch': 'Sip session',
      'session.togglePin': 'Pin / pin session',
      'workspace.newWorktree': 'Nau worktree',
      'composer.focus': 'Fokus composer',
      'composer.modelPicker': 'Opim model picker',
      'composer.voice': 'Stap / stop voice conversation',
      'view.showFiles': 'Sip file browser',
      'composer.help': 'Kwik help',
      'composer.cancel': 'Klus popover · cancel run',
      'keybinds.openPanel': 'Openim keyboard shortcuts',
      'nav.commandPalette': 'Openim command palette',
      'nav.commandCenter': 'Openim command center',
      'nav.settings': 'Openim settings',
      'nav.profiles': 'Tene profiles',
      'nav.skills': 'Tene skills',
      'nav.messaging': 'Tene messaging',
      'nav.artifacts': 'Tene artifacts',
      'nav.cron': 'Tene scheduled jobs',
      'nav.agents': 'Tene agents',
      'session.new': 'Nu session',
      'session.newTab': 'Nu session tab',
      'session.newWindow': 'Nu window',
      'session.next': 'After session',
      'session.prev': 'Before session',
      'session.slot.1': 'Change to recent session 1',
      'session.slot.2': 'Change to recent session 2',
      'session.slot.3': 'Change to recent session 3',
      'session.slot.4': 'Change to recent session 4',
      'session.slot.5': 'Change to recent session 5',
      'session.slot.6': 'Change to recent session 6',
      'session.slot.7': 'Change to recent session 7',
      'session.slot.8': 'Change to recent session 8',
      'session.slot.9': 'Change to recent session 9',
      'view.toggleSidebar': 'Lai sesyon sidebar',
      'view.toggleRightSidebar': 'Lai file browser',
      'view.toggleReview': 'Lai review pane',
      'composer.history': 'Sikl popup/history'
    },
    set: 'Set',
    categories: {
      profiles: 'Profil',
      navigation: 'Navigesen',
      composer: 'Kompoza',
      session: 'Sesyon',
      view: 'Vi'
    },
    subtitle: open => `Rebind kare khatir shortcut pe click kara · ${open} e panel ke phir se khola.`,
    conflictWith: label => `“${label}” se bhi bound hai`
  },
  common: {
    apply: 'Vakayaga',
    back: 'Buka',
    save: 'Vakabuka',
    saving: 'Vakabuka…',
    cancel: 'Vakatawa',
    change: 'Vakasobuya',
    choose: 'Drau',
    clear: 'Vakama',
    close: 'Vakam shut',
    collapse: 'Vakabundu',
    confirm: 'Vakaratini',
    connect: 'Vakabokoya',
    connecting: 'Vakabokoya…',
    continue: 'Vakacontinue',
    copied: 'Vakakopi',
    copy: 'Vakakopi',
    copyFailed: 'Vakakopi e lalawa',
    delete: 'Vakadelete',
    docs: 'Vakaturaga',
    done: 'Vakararawa',
    error: 'Vakayalatama',
    expand: 'Vakabundua',
    failed: 'E lalawa',
    formatJson: 'Vakaboko JSON',
    free: 'Vakamamaka',
    loading: 'Vakatload…',
    notSet: 'I korotaki',
    refresh: 'Vakabieuw',
    remove: 'Vakahemo',
    replace: 'Vakasobuya',
    retry: 'Vakabtry',
    run: 'Vakarun',
    send: 'Vakabena',
    set: 'Vakaseta',
    skip: 'Vakaskip',
    update: 'Vakabupdate',
    on: 'Vakatino',
    off: 'Vakashaut',
    tryHint: term => `“${term}” ke koshish kara`
  },
  settings: {
    plugins: {
      empty: 'No desktop plugin i stap long instal yet.',
      kinds: {
        bundled: 'i bundle',
        disk: 'i stap long disk',
        runtime: 'weia bilong run'
      },
      title: 'Desktap plagin',
      blurb:
        'UI ekstenshon we i laun bilong ap ya — bundled bilong build, o putim insait long desktop-plugins folder (including ones OpenAmer writes). Disabling i unloads a plugin live na survives restarts.',
      openFolder: 'Opin plagin folder',
      reveal: 'Reveal insait file manager',
      failed: 'Fail',
      count: n => `${n} hoʻokū`,
      rescan: 'Phir se scan kara',
      enable: 'Activate',
      disable: 'Deactivate',
      manage: 'Manija ejenta plugin'
    },
    notifications: {
      title: 'Ol notifikasin',
      intro:
        'Ol desktop notifikasin tru, i no semek long toast bilong app. Dispela i stap long device nomul — olgeta kompyuta i kenkeim seting bilong em.',
      enableAll: 'Enabel ol notifikasin',
      enableAllDesc: 'Nambala switch. Turn em off long makem ol notifikasin bai i no tok.',
      focusedHint: 'Completion alert i ken go tasol long OpenAmer i stap long background.',
      kinds: {
        approval: {
          label: 'Mi nid approve',
          description: 'Ol command i wait long yu approve o reject em.'
        },
        input: {
          label: 'Ol input i nid',
          description: 'OpenAmer i askim wanem o i nidim password o secret.'
        },
        turnDone: {
          label: 'Ol response i ready',
          description: 'Ol turn i finish long OpenAmer i stap long background.'
        },
        turnError: {
          label: 'Ol turn i fail',
          description: 'Ol turn i finish wantaim error.'
        },
        backgroundDone: {
          label: 'Ol background task i finish',
          description: 'Ol terminal command bilong background i finish.'
        },
        credits: {
          label: 'Ol credit alert',
          description: 'Credit access i pause o i start fesh again.'
        }
      },
      test: 'Sendim test notifikasin',
      testTitle: 'OpenAmer',
      testBody: 'Ol notifikasin i wok.',
      testSent:
        'Test i bin sen. Sapos i no lukim wanem, lukim permission bilong OS notification na Focus/Do Not Disturb.',
      testUnsupported: 'Dispela system i no ken supportim ol native notifikasin.',
      completionSoundTitle: 'Sound bilong finish',
      completionSoundDesc: 'Em i play long agent turn i finish. Choose preset na preview em hia.',
      completionSoundPreview: 'Showim first'
    },
    sections: {
      model: 'Samap bilong AI',
      chat: 'Paus bilong toktok',
      appearance: 'Luk bilong dispela',
      workspace: 'Work area',
      safety: 'Bekom safe',
      memory: 'Rok bilong memory na context',
      voice: 'Vois bilong maus',
      advanced: 'Orait'
    },
    searchPlaceholder: {
      about: 'Long OpenAmer Desktop',
      config: 'Lukim seting...',
      gateway: 'Koneksion bilong gateway...',
      keys: 'Pia API keys...',
      mcp: 'Pia MCP servers...',
      sessions: 'Pia archived sessions...'
    },
    gateway: {
      signOut: 'Lusim',
      authTitle: 'Oraitim',
      authSignedInPassword: 'Dispain gateway i gat username na password. Yu i sain tru; session i refresh long yu yet.',
      authSignedInOauth: 'Dispain gateway i gat OAuth. Yu i sain tru; session i refresh long yu yet.',
      authNeedsPassword: 'Dispain gateway i gat username na password. Sain long givim oraitim long ap dispain.',
      tokenTitle: 'Tokin session',
      tokenDesc:
        'Tokin session i gat dashboard, em i givim oraitim long REST na WebSocket. Lusim em i kwik, bai kisim tokin i save.',
      savedToken: 'i save',
      pasteSessionToken: 'Pistim tokin session',
      testRemote: 'Sain remote',
      saveForRestart: 'Save tru long restart wef bihain',
      saveAndReconnect: 'Save na connect tru',
      diagnostics: 'Sain na rait',
      diagnosticsDesc: 'Show `desktop.log` long file manager — em i helpim yu long taim gateway i no start.',
      incompleteTitle: 'Remote gateway i no kwik',
      incompleteSignIn: 'Putim remote URL na sain tru, bifo yu switch long remote.',
      incompleteToken: 'Putim remote URL na tokin session, bifo yu switch long remote.',
      incompleteSignInTest: 'Putim remote URL na sain tru, bifo yu testim.',
      incompleteTokenTest: 'Putim remote URL na tokin session, bifo yu testim.',
      enterUrlFirst: 'Putim remote URL moni.',
      restartingTitle: 'Gateway connection i start tru',
      savedTitle: 'Gateway settings i save',
      restartingMessage: 'OpenAmer Desktop i connect tru long settings i save — shell i stap kwik.',
      savedMessage: 'Save long restart wef bihain.',
      reachableTitle: 'Remote gateway i kam tru',
      signedOutTitle: 'Yu i lus',
      signedOutMessage: 'Session long remote gateway i lus.',
      failedLoad: 'Gateway settings i no load',
      signInFailed: 'Sain i no win',
      signOutFailed: 'Lusim i no win',
      testFailed: 'Sain remote i no win',
      applyFailed: 'Gateway settings i no apply',
      saveFailed: 'Gateway settings i no save',
      sshTitle: 'Connect tru long SSH',
      sshDesc:
        'OpenAmer i start long remote long SSH na i tunnel i kam long ap — yu no masi start o expose yu. Yu masi gat SSH oraitim wef key i wok long host.',
      sshTrustHint: 'Key host i show long first taim, em i trust na pin; change i kam bihain, em i no open.',
      sshHostDesc: '`user@host`, o `Host` alias long `~/.ssh/config`.',
      sshHostPick: 'Choose host…',
      unavailableTitle: 'Gateway setting i no available',
      unavailableDesc: 'Desktop IPC bridge i no expose gateway setting',
      title: 'Gateway connect',
      envOverride: 'env override i',
      intro:
        'OpenAmer Desktop i start local gateway. Use remote gateway if you want this app to control OpenAmer backend on another machine or behind proxy. Pick profile below to give it its own remote host.',
      appliesTo: 'Apply to',
      allProfiles: 'All profiles i',
      defaultConnection: 'Default connection for each profile without override',
      envOverrideTitle: 'Environment variables i control this desktop session',
      envOverrideDesc: 'Unset OPENAMER_DESKTOP_REMOTE_URL and OPENAMER_DESKTOP_REMOTE_TOKEN to use saved setting below',
      modeTitle: 'Connection mode i',
      localTitle: 'Local gateway i',
      localDesc: 'Start private OpenAmer backend on localhost. It is default and works offline.',
      inheritTitle: 'Use default gateway i',
      inheritDesc: 'Remove this profile override and use default connection.',
      remoteTitle: 'Remote gateway i',
      remoteDesc: 'Connect this desktop shell to remote OpenAmer backend.',
      remoteAuthHint: 'Hosted gateways use OAuth or username and password; self-hosted ones may use session token.',
      cloudTitle: 'OpenAmer Cloud i',
      cloudDesc: 'Sign in once to OpenAmer Cloud and pick agents on your account — no URL to paste.',
      loading: 'Loadim gateway settings...',
      cloudSignIn: 'Sip long OpenAmer Cloud',
      cloudSignedIn: 'Yu sip long OpenAmer Cloud',
      cloudNeedsSignIn: 'Sip long OpenAmer Cloud long findim agents long yu akaut.',
      cloudSignedInDesc: 'Yu sip long. Pik agent long below; session go refresh auto.',
      cloudAgentsTitle: 'Yu agents',
      cloudOrgPickerTitle: 'Pikim org',
      cloudOrgSelect: 'Pik',
      cloudLoadingAgents: 'Loadim yu agents…',
      cloudNoAgents: {
        before: 'No agents found long this akaut. Kreim one long',
        after: ', na refresh.',
        linkText: '`OpenAmer portal`'
      },
      cloudConnect: 'Go long',
      cloudConnecting: 'Go long…',
      cloudDiscoverFailed: 'No loadim yu OpenAmer Cloud agents',
      cloudConnectFailed: 'No go long that agent',
      sshPortTitle: 'Pōti',
      sshPortDesc: 'Blank = 22 o ~/.ssh/config port.',
      sshKeyTitle: 'Aidentiti file',
      sshKeyDesc: 'Praivet ki path. Blank = ssh-agent o ~/.ssh/config.',
      sshOpenAmerPathTitle: 'OpenAmer path (optonal)',
      sshOpenAmerPathDesc: 'Ful path to remote openamer binary. Blank = auto-detect mode.',
      sshOpenAmerPathPlaceholder: 'auto-detect mode',
      sshTestConnection: 'SSH Test',
      sshConnect: 'Konnect',
      sshButtonsHint: 'Save apli on next laun. Konnek rekonnek now.',
      sshIncompleteHost: 'Ent an SSH host bifor konnek.',
      sshErrUnreachable: 'No save reach that host over SSH. Sek the host, port, yu netwok.',
      sshErrAuth:
        'SSH autentifikesen fail. Loda yu ki into ssh-agent (ssh-add) o set an identiti file in ~/.ssh/config — OpenAmer ran ssh non-interactively.',
      sshErrHostKey:
        'Hoski CHANGED since yu last konnek. Verifai dis expected, then ran ssh-keygen -R <host> na rekonnek.',
      sshErrNotInstalled:
        'OpenAmer no installed on remote hos. Install it there (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) o set the OpenAmer path.',
      sshErrPlatform:
        'No save support remote platform. OpenAmer Desktop SSH mode supports Linux, macOS, and Windows remote hosts.',
      sshErrTimeout: 'SSH konnek timeout. Hos may be unreachable o asleep.',
      sshErrUpdateRequired: 'Update OpenAmer on remote hos bifor konnek with Desktop SSH.',
      sshErrUnknown: 'SSH konnek fail.',
      profileConnection: profile =>
        `Connection tabhi use hoyi jab “${profile}” active profile hoyi. Override hataye khatir Use default gateway chuna.`,
      cloudSignInTitle: '`OpenAmer Cloud`',
      cloudOrgChange: 'Org badla',
      cloudOrgRole: role => `Bhumika: ${role}`,
      cloudRefresh: 'Refresh kara',
      cloudSignInFailed: '`OpenAmer Cloud sign-in failed`',
      cloudSignedOutTitle: 'Signed out of `OpenAmer Cloud`',
      cloudSignedOutMessage: 'Cleared the `OpenAmer Cloud` session.',
      cloudConnectedTitle: 'Jura hai',
      cloudConnectedPill: 'Jura hai',
      cloudConnectedTo: name => `${name} se connected hai.`,
      cloudAgentProvisioning: 'Provisioning ho rahal hai…',
      cloudStatusLabel: status => `Ena kaha: ${status}`,
      remoteUrlTitle: 'URL daudau',
      remoteUrlDesc: 'Remote dashboard backend khatir Base URL. Path prefixes supported hai, jaise /openamer.',
      probing: 'Check karat hai ki e gateway kaise authenticate karela…',
      probeError: 'E gateway tak abhi nahi pahunchal. URL check kara — jab u respond kari tab auth method dikhai di.',
      signedIn: 'Sign-in ho gelak',
      signIn: 'Raka vareai',
      signInWith: provider => `${provider} se sign in kara`,
      authNeedsOauth: provider =>
        `E gateway OAuth use karela. E desktop app ke authorize kare khatir ${provider} se sign in kara.`,
      existingToken: value => `Tiketi vada noho ${value}`,
      openLogs: 'Logs khola',
      connectedTo: (baseUrl, version) => `${baseUrl} se connected hai${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Kompiuta nari tauna',
      sshHostPickTitle: 'Kompiuta nari tauna',
      sshHostPickDesc: '~/.ssh/config se Host alias, ya Custom chuna.',
      sshHostCustom: 'Custom (manually likha)…',
      sshUserTitle: 'Gaukaralaia tauna',
      sshUserDesc: 'Blank = ~/.ssh/config ya rauar current user.',
      sshUserPlaceholder: '~/.ssh/config se',
      sshReachable: (host, platform) => `Vareai diba: ${host} (${platform}) — OpenAmer davaria vadaeni`
    },
    nav: {
      notifications: 'Notifikasen',
      plugins: 'Plagin',
      providers: 'Wokmeri',
      providerAccounts: 'Ol buk',
      providerApiKeys: 'API kii',
      providerCustomEndpoints: 'Ol endpoint custom',
      gateway: 'Gateway system',
      apiKeys: 'Tools and keys',
      keybinds: 'Shortcut keyboard',
      keysTools: 'Wok',
      keysSettings: 'Setim',
      mcp: 'MCP system',
      archivedChats: 'Ol chat past',
      about: 'Info',
      billing: 'Pay',
      groups: {
        chat: 'Hereva bona haere',
        connect: 'Dala bona ki',
        behavior: 'Kara',
        surface: 'Interfeis',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Hedalai',
        language: 'Gado',
        pet: 'Hoa',
        theme: 'Tema'
      },
      modelViews: {
        main: 'Model badana',
        fallback: 'Model gwau',
        auxiliary: 'Model durua',
        subagents: 'Agent raro',
        moa: 'Agent huju'
      }
    },
    modeOptions: {
      light: {
        label: 'Lait',
        description: 'Bright desktap surfas'
      },
      dark: {
        label: 'Dok',
        description: 'Low-glare wokpleis'
      },
      system: {
        label: 'Sistem',
        description: 'Followim OS appearance'
      }
    },
    closeSettings: 'Tutu settings',
    exportConfig: 'Putim config',
    importConfig: 'Kamapim config',
    resetToDefaults: 'Resetim default',
    resetConfirm: 'Resetim ol setim OpenAmer default',
    exportFailed: 'Putim failed',
    resetFailed: 'Resetim failed',
    appearance: {
      intro:
        'Dispela desktop-only display preferences. Mode i control brightness; theme i control accent palette na chat surface styling.',
      colorMode: 'Kala Mod',
      colorModeDesc: 'Pik fixed mode or let OpenAmer follow yu system setting.',
      toolViewTitle: 'Tool Call Displei',
      toolViewDesc: 'Produk i hides raw tool payloads; Teknikal i shows full input/output.',
      uiScaleTitle: 'UI Skel',
      translucencyTitle: 'Wind Translucen',
      translucencyDesc: 'Luk yu desktop through the whole window. macOS and Windows only.',
      backdropTitle: 'Chat Bakdrop',
      backdropDesc: 'Ia liklik statue image behind the conversation.',
      embedsTitle: 'Inlaen Embeds',
      embedsDesc:
        'Rich previews i load from third-party sites (YouTube, X, …). Spel i show placeholder until you allow each one; Evri taim i load them automatically; Of i keep plain links.',
      embedsAsk: 'Spel',
      embedsAlways: 'Evri taim',
      embedsOff: 'Of',
      product: 'Produk',
      productDesc: 'Man-frendli tool activity with liklik summaries.',
      technical: 'Teknikal',
      technicalDesc: 'Put raw tool args/results and low-level details.',
      themeTitle: 'Them',
      themeDesc: 'Desktap paleti tasol. Mauket we yu choose em i apply long antap.',
      installTitle: 'Instal long VS Code',
      installDesc:
        'Paste Marketplace extension id (olsem `dracula-theme.theme-dracula`) long konvertim kol theme long desktap paleti.',
      installPlaceholder: '`publisher.extension`',
      installButton: 'Instal',
      installing: 'Instalim...',
      installError: 'No insave instalim theme ia.',
      removeTheme: 'Rimuvim theme',
      importedBadge: 'Importim',
      pet: {
        intro:
          'Adoptim wanpla animated petdex mascot we float long ap na reacts to we `OpenAmer` i wok - ranim taim tools execute, selpim taim success, sad long error.',
        restartHint:
          'Pets need quick restart - ap we ranim start bifo feature ia add. Kamaut na openim `OpenAmer`, then kam bak long hia.',
        scaleDesc: 'Resizim float mascot. Apply instan long evri ples.',
        roamDesc: 'Letim pet wandim window long wanpla taim yu no wok.',
        chooseTitle: 'Pikim wanpla pet',
        chooseDesc: 'Pikim wanpla instalim em (sapos need) na mekim em active.',
        searchPlaceholder: 'Lukim pets…',
        unreachable: 'Yu no save reachim petdex galleri. Sava konnekshin yu na openim gen pej bilong yu.',
        installedTag: 'Instaled',
        deleteBody: 'I deletim pet olgeta — no inap instaled gen.',
        deleteConfirm: 'Deletim',
        renameTitle: 'Namim gen pet',
        renamePlaceholder: 'Givim namu pet bilong yu',
        renameSave: 'Saveim',
        noneAvailable: 'No pets inap turnim on nau.',
        turnOnFailed: 'No inap turnim on pet.',
        turnOffFailed: 'No inap turnim off pet.',
        generatedTag: 'I pinis',
        title: 'Pū',
        on: 'I ka wā',
        off: 'I ʻole',
        scaleTitle: 'Lōʻihi',
        roamTitle: 'Raka lao',
        noMatch: query => `Kono pet "${query}" se match nahi karela.`,
        countCapped: (cap, total) => `${cap} / ${total} dekhawa jaat hai — khoje ke liye likha.`,
        count: n => `${n} ruma gau mauri${n === 1 ? '' : 's'}.`,
        uninstall: name => `${name} uninstall kara`,
        delete: name => `${name} mitaeb`,
        deleteTitle: name => `${name} mitaeb?`,
        rename: name => `${name} ke naam badla`,
        exportPet: name => `${name} siaia`,
        adoptFailed: slug => `${slug} ke adopt nahi karel payal`,
        uninstallFailed: slug => `${slug} uninstall nahi karel payal`,
        renameFailed: slug => `${slug} ke naam nahi badlel payal`,
        exportFailed: slug => `${slug} export nahi karel payal`
      },
      title: 'Lāhui',
      uiScaleDesc: (percent: number) =>
        `Pura app me text aur controls ke scale kara. Cmd/Ctrl +, - aur 0 bhi kaam karela. Abhi: ${percent}%.`,
      embedsReset: (count: number) => `Reset ${count} ${count === 1 ? 'service' : 'services'} ke allow karel`,
      themeProfileNote: profile => `${profile} profile khatir save karel — har profile apna theme rakhela.`,
      installed: name => `“${name}” install bhelak.`,
      themeDescriptions: {
        cyberpunk: 'Kākāri mārama i runga i te pango — tauranga matrix',
        ember: 'Whero me te para — te māramatanga o te puhanga',
        midnight: 'Kikorangi puri hōhonu me ngā tohu makariri',
        mono: 'Māhinara tītī — iti, arotake',
        openamer: 'Ngā neutrals karere me ngā tohu kikorangi OpenAmer',
        'openamer-2026': 'Ngā māhinara neutrals, ngā hohoko pango, te kaiwhaihere pill — te paerewa 2026',
        slate: 'Bulu-kolore slate — theme buatina developer'
      },
      themeSearchPlaceholder: 'Saka themes be VS Code Marketplace...',
      themeMarketplaceTag: 'Honi VS Code Marketplace'
    },
    about: {
      versionUnavailable: 'Vesion no inap',
      updates: 'Update',
      checkNow: 'Sava nau',
      checking: 'Sava…',
      seeWhatsNew: 'Lukim samting newi',
      updateNow: 'Update nau',
      releaseNotes: 'Release notis',
      onLatest: 'Yu stap wantaim laetim pesen.',
      installing: 'Update i wok installim nau.',
      cantUpdate: 'Buil ia ino save updateim itself long insit long app.',
      cantReach: 'Yumi ino save reachim update server.',
      tapCheck: "Tap 'Check now' long lukim update.",
      justNowSuffix: '· nau nau',
      automaticUpdates: 'Aotomatik update',
      automaticUpdatesDesc:
        'OpenAmer i save check update otomatik long background na yu save save taim update i ready.',
      never: 'sela',
      justNow: 'nau nau',
      heading: '`OpenAmer Desktop`',
      version: value => `Toana ${value}`,
      updateReady: count => `Naya update taiyar hai (${count} change${count === 1 ? '' : 's'} shamil hai).`,
      lastChecked: age => `Aakhri baar ${age} ke check karel`,
      branchCommit: (branch, commit) => `Auna ${branch} · Hamomokania ${commit}`,
      minAgo: count => `Miniti ${count} vadanai`,
      hoursAgo: count => `Hora ${count} vadanai`,
      daysAgo: count => `Dina ${count} vadanai`
    },
    config: {
      none: 'Nogat',
      noneParen: '(nogat)',
      builtinOnly: 'Built-in nomo',
      notSet: 'Ino set',
      commaSeparated: 'values separated by comma',
      loading: 'Loadim OpenAmer configuration...',
      emptyTitle: 'No gat samting long konfigure',
      emptyDesc: 'Sekshen ia ino gat adjustable settings.',
      failedLoad: 'Settingi sa alape',
      autosaveFailed: 'Auto save sa laipe',
      imported: 'Konfig sa impotim',
      invalidJson: 'Konfig JSON i no gude',
      keepAwakeTitle: 'Yapim komputa i no slip',
      keepAwakeDesc:
        'Stapim masin bilong yu i no slip, o taim bilong yu i go na taim bilong yu i save go. Screen i save dim.'
    },
    credentials: {
      pasteKey: 'Pasteim key',
      optional: 'I no need',
      enterValueFirst: 'Putim vali pastaim.',
      couldNotSave: 'No saveim kredensal.',
      remove: 'Rimove',
      getKey: 'Kiam key',
      saving: 'Saveim',
      pasteLabelKey: label => `${label} key paste kara`
    },
    envActions: {
      credentialActions: 'Aksin bilong kredensal',
      manageInKeys: 'Memanim long API Keys',
      docs: 'Dok',
      hideValue: 'Haidim vali',
      revealValue: 'Skrim vali',
      replace: 'Plesim',
      set: 'Setim',
      clear: 'Sip',
      actionsFor: label => `${label} khatir actions`
    },
    keys: {
      failedLoad: 'API keys loda fail',
      empty: 'Nating konfigur long katigori ia yet.',
      loading: 'Lod API keys na kredensial...'
    },
    mcp: {
      loading: 'Loda MCP servers...',
      failedLoad: 'MCP konfig loda fail',
      nameRequiredTitle: 'Nem i required',
      nameRequiredMessage: 'Giveim dis MCP server one config key.',
      objectRequired: 'Server konfig mas be JSON object',
      invalidJson: 'MCP JSON no gud',
      saveFailed: 'Save fail',
      removeFailed: 'Remove fail',
      gatewayUnavailableTitle: 'Gateway no available',
      gatewayUnavailableMessage: 'Reconnect gateway bifo reload MCP.',
      reloadedTitle: 'MCP tools loda gen',
      reloadedMessage: 'Niu tool skema apply long fresh turns.',
      reloadFailed: 'MCP reload fail',
      newServer: 'Niu server',
      reloading: 'Loda gen...',
      emptyDesc: 'Pandu server stdio ko HTTP long showim MCP tools.',
      disabled: 'No inap',
      editServer: 'Editim server',
      name: 'Nem',
      serverJson: 'Server data long JSON',
      remove: 'Tango',
      saveServer: 'Savim server',
      test: 'Testim konnekshon',
      testFailed: 'Konnekshon fail',
      tabCatalog: 'Katalog',
      catalogLoading: 'Loading MCP katalog...',
      catalogLoadFailed: 'MCP katalog fail long load',
      catalogEmpty: 'No katalog entries available.',
      catalogInstalled: 'Instaled',
      catalogEnabled: 'Enabel',
      catalogNeedsInstall: 'Nim need build',
      catalogEnvRequired: 'Putim ol needim valyu bifo yu install.',
      statusConnecting: 'Connectim...',
      statusNeedsAuth: 'Needim autentifiketi',
      statusOff: 'Of',
      allServers: 'Olgeta server',
      authenticatedTitle: 'Autentifiketi pinis',
      waitingForBrowser: 'Waitim browser...',
      authenticate: 'Autentifiketi',
      unsavedConnect: 'No save — save `mcp.json` bai connect.',
      noOutput: 'Output i no kamap yet.',
      savedTitle: 'MCP gaukara kompiuta atoa vadaeni',
      savedMessage: name => `MCP atoa lou murinai ${name} be gaukara baine kara.`,
      reload: 'MCP atoa lou',
      emptyTitle: 'MCP gaukara kompiuta lasi',
      testing: 'Tohoa noho...',
      testOk: count => `Kamo vadaeni — gaukara gaudia ${count}${count === 1 ? '' : 's'} be noho`,
      enableServer: name => `${name} hamatamaia`,
      disableServer: name => `${name} haorea`,
      serverEnabled: name => `${name} hamatamaia vadaeni — gaukara nega matamata dekenai baine gaukara.`,
      serverDisabled: name => `${name} haorea vadaeni — gaukara nega matamata dekenai baine gaukara lasi.`,
      toggleFailed: name => `ʻAʻole hiki ke hoʻololi i ${name}`,
      tabServers: 'Kūpuna',
      catalogInstall: 'Hoʻololi',
      catalogInstalling: 'Ke hoʻokō...',
      catalogInstallStarted: name => `Ke hoʻokō i ${name}... e pili ana i nā kumuhana hou i ka wā i hoʻopau ʻia.`,
      catalogInstallFailed: name => `ʻAʻole hiki ke hoʻokō i ${name}`,
      catalogEnvPrompt: name => `Hoʻopili i nā ʻikepili i ka ${name}`,
      capabilitySummary: (tools, prompts, resources) =>
        `Hoʻomālamalama i ${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')}`,
      statusError: 'Hōʻike',
      authenticatedMessage: (server, count) => `${server}: ʻUlu ʻUlu i ka ${count}`,
      enableTool: tool => `Hoʻomālamalama i ${tool}`,
      disableTool: tool => `Kāhuli i ${tool}`
    },
    model: {
      loading: 'Loadim model konfigurasi...',
      appliesDesc: 'Apply long new session. Useim model picker long composer bai swapim active chat.',
      applying: 'Applyim...',
      reasoningOff: 'Of',
      defaultsFailed: 'Fail long saveim model defaults',
      provider: 'Provida tauna',
      model: 'Haheitalai',
      defaultsLabel: 'Kava',
      reasoning: 'Laloa',
      auxiliaryTitle: 'Hapoi haheitalai',
      resetAllToMain: 'Reset ibounai badana dekenai',
      auxiliaryDesc:
        'Hapoi gaukara idia kava ai haheitalai badana dekenai idia gaukara. Gaukarana ta dekenai haheitalai gima ta atoa, unu amo kava do oi haidaua.',
      setToMain: 'Badana dekenai atoa',
      change: 'Haidau',
      autoUseMain: 'Sibona · haheitalai badana gaukaralaia',
      providerDefault: '(provida tauna ena kava)',
      fallbackAdd: 'Hapoi haboua',
      fallbackEmpty: 'Durua toto lasi — guna toto e gaukara, ia e dika neganai durua e tahua.',
      notInCatalog: 'inai henia tauna ena toto listi dekenai lasi — gaukara durua toto dekenai e lao diba.',
      tasks: {
        vision: {
          label: 'Itaia',
          hint: 'Toto ena anina tahua'
        },
        web_extract: {
          label: 'Uebu dekena abia',
          hint: 'Pepa herevana kwadogina'
        },
        compression: {
          label: 'Haboua kwadogina',
          hint: 'Hereva badina haboua kwadogina'
        },
        skills_hub: {
          label: 'Diba gaukarana gabuna',
          hint: 'Diba gaukarana tahua'
        },
        approval: {
          label: 'Abia dae',
          hint: 'Diba danai sibona abia dae'
        },
        mcp: {
          label: 'MCP',
          hint: 'MCP gau dalana'
        },
        title_generation: {
          label: 'Titel havaraia',
          hint: 'Sesen ladadia'
        },
        curator: {
          label: 'Gau naria',
          hint: 'Sikil karana ita lou'
        }
      },
      moaDesc:
        'Configure presets namuna models Mixture of Agents provider. Aggregator be model-ia — ia run every step tool loop be cost-ia go long provider.',
      staleAux: (count, names, provider) =>
        `${count} auxiliary task${count === 1 ? '' : 's'} (${names}) run yet long ${provider}, be sanda main model.`,
      otherProviders: 'provider ma haida',
      setDefault: 'Default e atoa',
      addPreset: 'Preset e rabahia',
      addReference: 'Reference model e rabahia',
      aggregator: 'E haboua tauna'
    },
    sessions: {
      clear: 'Sakar',
      notSet: 'No set',
      failedLoad: 'Ino save loadim archived sessions',
      unarchiveFailed: 'Unarchive i fail',
      deleteFailed: 'Delete i fail',
      updateDirFailed: 'Ino save updateim default directory',
      clearDirFailed: 'Ino save sakarim default directory',
      loading: 'Hereva hunidia abia noho…',
      archivedTitle: 'Hereva hunidia',
      archivedIntro:
        'Hereva hunidia be dekena list ena lalonai lasi, to edia sisia ibounai idia noho. Dekena list ena lalonai, Ctrl/⌘ negea noho bona hereva ta negea, ia hunia totona.',
      emptyArchivedTitle: 'Nothing is archived.',
      emptyArchivedDesc: 'Hereva ta hunia, iniseni e noho totona.',
      unarchive: 'Unarchive.',
      deletePermanently: 'Delete permanently.',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      restored: 'Restored.',
      deleteConfirm: title => `"${title}" duahia hanaihanai? Inai kara lou hamaoromaoro diba lasi.`,
      autoArchiveTitle: 'Automatically archive stale chats.',
      autoArchiveDesc:
        'Hereva negea lasi negana daudau idia hunia sibona. Hereva hahedinara idia hunia lasi, bona gau ta idia duahia lasi — hereva hunidia be iniseni sibona idia mai.',
      autoArchiveDaysLabel: 'Archive after.',
      autoArchiveDaysUnit: 'Days of inactivity.',
      autoArchiveFailed: 'Could not update auto-archive.',
      defaultDirTitle: 'Karai gau toredia gabuna guna',
      defaultDirDesc:
        'Hereva matamata be inai gabuna dekenai idia matama, gabuna idauna oi abia lasi neganai. Gabuna ta torea lasi, oi emu ruma gabuna gaukaralaia totona.',
      defaultDirUpdated:
        'Karai gau toredia gabuna guna idia ha matamata — hereva matamata ta hamatamaia (Ctrl/⌘+N), inai gabuna gaukaralaia totona',
      defaultsTo: label => `${label} gaukaralaia, gabuna idauna oi abia lasi neganai.`,
      change: 'Hamaidaua',
      choose: 'Abia'
    },
    toolsets: {
      loadingConfig: 'Loadingim configuration',
      savedTitle: 'Credential i save',
      removedTitle: 'Credential i remove',
      notSet: 'No set',
      selectedTitle: 'Provider i select',
      failedLoad: 'Tool configuration i fail load',
      noProviderOptions: 'Toolset ia i no gat provider options — enableim em, bai em wokim setup bilong yu yet.',
      noProviders: 'No providers i available long toolset ia.',
      ready: 'Redi',
      needsSignIn: 'Need sign-in',
      needsSetup: 'Need setup',
      openamerIncluded: 'I stap long `OpenAmer` subscription — sign in long `OpenAmer` Portal long activateim.',
      savedMessage: key => `${key} be matamata vada lao.`,
      removedMessage: key => `${key} vada kokia.`,
      failedSave: key => `${key} naria diba lasi`,
      failedRemove: key => `${key} kokia diba lasi`,
      failedReveal: key => `${key} hahedinaraia diba lasi`,
      removeConfirm: key => `${key} be .env amo kokia?`,
      set: 'Atoa',
      selectedMessage: provider => `${provider} be hari gaukara henia.`,
      failedSelect: provider => `${provider} abia diba lasi`,
      openamerAuthNeededTitle: 'Sign in to `OpenAmer` Portal',
      openamerAuthNeededMessage: provider =>
        `${provider} vada naria, to oi OpenAmer Portal lalonai raka vareai neganai ia gaukara henia.`,
      openamerAuthSignIn: 'Raka vareai',
      openamerAuthDoneTitle: '`OpenAmer` Portal connected',
      openamerAuthDoneMessage: 'Emu moni-henia murimuri daladia be hari idia gaukara.',
      openamerAuthFailed: '`OpenAmer` Portal sign-in did not complete',
      noApiKeyRequired: 'API ki be ura lasi.',
      postSetupHint: step =>
        `Murimuri dala inai be atoa negana tamona ura (${step}). Inai masini dekenai ia gaukara — miniti haida ia abia diba.`,
      postSetupInstalledHint: 'Vada atoa. Gau ta ia dika neganai sibona atoa gaukarana lou karaia.',
      postSetupRun: 'Atoa gaukarana karaia',
      postSetupRerun: 'Atoa gaukarana lou karaia',
      postSetupInstalled: 'Vada atoa',
      postSetupRunning: 'Hari atoa noho…',
      postSetupStarting: 'Hari matamaia…',
      postSetupCompleteTitle: 'Atoa gaukarana vada ore',
      postSetupCompleteMessage: step => `${step} vada atoa.`,
      postSetupErrorTitle: 'Atoa gaukarana vada ore, to dika haida idia noho',
      postSetupErrorMessage: step => `${step} log ke dekha.`,
      postSetupFailed: step => `${step} setup chalawe me galti bhel`,
      webSearchActive: backend => `E ʻimi: ${backend}`,
      webExtractActive: backend => `E ʻai: ${backend}`,
      webCapabilityUnset: 'Unset',
      webUseForSearch: 'Search',
      webUseForExtract: 'Extract',
      webUsedForSearch: 'Lus backend',
      webUsedForExtract: 'Kisim backend',
      webCapabilitySelectedMessage: (provider, capability) => `${provider} ese hari e biagua web ${capability}.`,
      failedSelectCapability: provider => `${provider} set kare me galti bhel`,
      loadingModels: 'I loadim model catalog...',
      modelSectionTitle: 'Modol',
      modelCount: count => `${count} modol${count === 1 ? '' : 's'}`,
      modelInUse: 'I usim nau',
      modelDefault: 'Guna dalana',
      modelInactiveHint: 'Select this backend first to modify its model.',
      modelSelectedTitle: 'Gaukara dalana abia vadaeni',
      modelSelectedMessage: model => `${model} be gaukara matamata ai gaukaralaia.`,
      failedSelectModel: model => `${model} abia diba lasi`,
      terminalBackend: {
        sectionTitle: 'Gaukara karaia gabuna',
        loading: 'Gaukara karaia gabudia tahua noho…',
        failedLoad: 'Oda henia gabudia abia diba lasi',
        ready: 'Tamatama',
        needsSetup: 'Hamatamaia be namo',
        unavailable: 'Abia diba lasi',
        inUse: 'Gaukaralaia noho',
        selectedTitle: 'Gaukara karaia gabuna abia vadaeni',
        selectedMessage: backend => `Terminal oda be hari ${backend} amo idia gaukara. Matamata sesen dekenai e kapa.`,
        failedSelect: backend => `Se abia ${backend}`,
        needsSetupHint: 'Inai backend o abia diba hari — oda be do idia kererea ela setup e dokona.'
      }
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    providers: {
      connectAccount: 'Akaunt ta konektima',
      haveApiKey: 'API ki ta oi de, a?',
      intro:
        'Sain in subskripsen ida — API ki ta kopi lasi. OpenAmer ese browser sain in oi totona e karaia, ina app lalonai.',
      connected: 'Konekti vadaeni',
      collapse: 'Koua',
      connectAnother: 'Provida ma ta konektima',
      otherProviders: 'Dusra provider ko',
      disconnect: 'Alag koro',
      disconnectInTerminal: 'Alag koro (terminal re hatao command calao)',
      removeConfirm: provider => `${provider} ke hatawa jaay?`,
      removeExternalGeneric: provider => `${provider} i mālama ʻia e kona ʻOihana ʻOihana — wehe i ia ma laila.`,
      removeKeyManaged: provider => `${provider} i hoʻonohonoho ʻia mai ka API key. Wahi i ia mai i nā API Key.`,
      removeTerminalConfirm: (provider, command) =>
        `${provider} ke todal jaay? E terminal me "${command}" chalaai ke credential ke saaf kari.`,
      removeTerminalRunning: provider => `Terminal me ${provider} disconnect chalaat hai…`,
      removedTitle: 'The account has been removed.',
      removedMessage: provider => `Ua wehe ʻia ka ${provider}.`,
      failedRemove: provider => `${provider} ke hatawal na gelak`,
      noProviderKeys: 'There are no provider API keys available.',
      searchKeys: 'Search for providers…',
      noKeysMatch: 'None of the providers match your search.',
      localEndpoint: {
        title: 'Pōhā / ʻOihana ʻokoʻa',
        description: 'Point `OpenAmer` at any OpenAI-compatible endpoint (Zyphra, vLLM, llama.cpp, Ollama, etc).'
      },
      loading: 'Provider ko load tai...'
    },
    customEndpoints: {
      title: 'Endpoint bema',
      delete: 'Endpoint ihua',
      emptyTitle: 'Endpoint bema lasi',
      emptyDesc: 'OpenAI idauna endpoint boho henuai.',
      providerId: "ID mombe'uha",
      endpointUrl: "URL mbypu'i",
      defaultModel: 'Model hanai',
      apiKey: 'API ki',
      useForNewChats: 'Hereva matamata totona',
      discover: 'Model davaria',
      newEndpoint: 'Niu temin'
    },
    computerUse: {
      checking: 'Hale Kōmputa Hiri sitasi…',
      installHint: 'Tena cua-draiva bēkana hali ki hiri hii masin.',
      screenRecording: 'Sikrin Rekōdi',
      driverHealth: 'Draiva helti',
      ready: 'Kōmputa Hiri i hos. Tambu aijent ki kiap aplikasin ta klik huli.'
    },
    uninstall: {
      dangerZone: 'Danja zōn',
      confirm: 'Konfirmi uninstalli',
      action: 'Uninstalli OpenAmer',
      guiTitle: 'Uninstalli Chat GUI nuri',
      guiDesc: 'Hire hii desk-top aplikasin. OpenAmer aijent, yau konfig, ta chat i nōti.',
      guiConsequence: 'desk-top Chat GUI (hii aplikasin ta data)',
      liteTitle: 'Uninstalli GUI + aijent, kip mi data',
      liteDesc: 'Hire aplikasin ta OpenAmer aijent, botu kip konfig, chat, ta sikrit ki futur reinstall.',
      liteConsequence: 'Chat GUI ta OpenAmer aijent (konfig, chat, ta sikrit i kip)',
      fullTitle: 'Uninstalli evriting',
      fullDesc: 'Hire aplikasin, aijent, ta evriting user data - konfig, chat, skedul job, sikrit, log.',
      fullConsequence: 'EVRITING - Chat GUI, OpenAmer aijent, ta evriting yau konfig, chat, sikrit, log'
    },
    billingUi: {
      threshold: 'Treshold',
      thresholdAria: 'Oto-rifil treshold',
      reloadTo: 'Rilōd ki',
      reloadToAria: 'Oto-rifil rilōd-ki kwanti',
      turnOffQuestion: 'Turi of oto-rifil?',
      turnOff: 'Turi of',
      disable: 'Disabl',
      openVerification: 'Whakatuwhera te whārangi whakamanatia',
      dismiss: 'Whakakore',
      waiting: 'Kei te tatari i te hono whakamanatia…',
      verifyToContinue: 'Whakamanatia kia haere tonu',
      openPortal: 'Whakatuwhera te pokapū',
      currentPlan: 'Te mahere o nāianei',
      scheduled: 'Kua whakaritea',
      downgrade: 'Whakaheke',
      backToBilling: 'Hoki ki te pūtea',
      plans: 'Ngā mahere',
      noPlans: 'Kāore he mahere e hāreri ana i tēnei wā.',
      tryAgain: 'Ngana anō'
    },
    memoryProvider: {
      loadFailed: error => `Kāore i te uta te ngātini o te kaiwhakawātea memory: ${error}`,
      retry: 'Ngana anō',
      loading: 'Kei te uta te ngātini o te kaiwhakawātea memory...',
      settingsTitle: label => `${label} ngātini`,
      pillSet: label => `${label} kua whakaputa`,
      pillUnset: label => `${label} kāore i whakaputa`,
      fullConfig: 'Te whiriwhiri katoa…'
    }
  },
  skills: {
    skillArchivedTitle: 'Abiltya i archiv',
    skillArchivedMessage: 'I restore long openamer curator restore.',
    hub: {
      searchPlaceholder: 'Painap abiltya hub',
      search: 'Painap',
      searching: 'I painap...',
      connectingHubs: 'I connect long abiltya hub...',
      connectedHubs: 'Hub i connect:',
      featured: 'Abiltya i choose',
      landingHint: 'Painap hub long lihio abiltya i ken instol long ofisiel indeks, GitHub, en komuniti lain.',
      noResults: 'Hati abiltya i no match long hub.',
      installed: 'I instol',
      install: 'Instol',
      installing: 'I instal...',
      uninstall: 'Uninstol',
      uninstalling: 'I uninstal...',
      updateAll: 'Updait abiltya i instol',
      updating: 'I updait...',
      preview: 'Previu',
      scan: 'Skan',
      scanning: 'I skan...',
      close: 'Klos',
      files: 'Fail',
      noReadme: 'Abiltya hia i no gat SKILL.md previu.',
      trust: {
        builtin: 'Nativ',
        trusted: 'Trustim',
        community: 'Komuniti'
      },
      verdictSafe: 'Makau',
      verdictCaution: 'Sere',
      verdictDangerous: 'Danijerous',
      policyAllow: 'Instol i allowed',
      policyAsk: 'Lihio mo instol',
      policyBlock: 'Polisini blokim instol',
      noFindings: 'Hadi sekuriti i no gat.',
      updateStarted: 'I updait abiltya i instol...',
      actionFailed: 'Aksen abiltya i fail',
      actionLog: 'Lok aksen',
      loadFailed: 'Abiltya hub i no load',
      previewFailed: 'Abiltya previu i fail',
      scanFailed: 'Sekuriti skan i fail',
      searchFailed: 'Painap hub i fail',
      resultCount: (count, ms) => `${count} phol${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Samay khatam bhel: ${sources}`,
      findings: count => `${count} khojā ${count === 1 ? '' : 's'}`,
      installStarted: name => `${name} install ho rahal hai...`,
      uninstallStarted: name => `${name} uninstall ho rahal hai...`
    },
    tabSkills: 'Diba',
    tabToolsets: 'Kara kohu',
    tabMcp: 'MCP',
    tabHub: 'Badina raba',
    all: 'Ibounai',
    searchSkills: 'Diba raba...',
    searchToolsets: 'Kara kohu raba...',
    refresh: 'Diba ha-mata',
    refreshing: 'Diba e ha-mata',
    loading: 'Diba gaudia atoa noho...',
    noSkillsTitle: 'Diba gau ta davaria lasi',
    noSkillsDesc: 'Tahua dalana habadaia o gau haida abia.',
    noToolsetsTitle: 'Kara gau habou ta davaria lasi',
    noToolsetsDesc: 'Tahua herevana habadaia.',
    noDescription: 'Hamaoro hereva lasi.',
    configured: 'Hegeregere atoa vadaeni',
    needsKeys: 'Ki idia ura',
    visionModelHint:
      'Itaia be oi ena heduru haheitalai ena hegeregere atoa gau emana — poto itaia diba haheitalai be unuseni abia, iniseni henia ta ta ena lasi.',
    visionModelLink: 'Itaia haheitalai abia Hegeregere atoa → Haheitalai ai',
    toolsetsEnabled: (enabled, total) => `${enabled}/${total} kara gau habou idia gaukara`,
    configureToolset: label => `${label} hegeregere atoa`,
    toggleToolset: label => `Banje ${label} zouti`,
    skillsLoadFailed: 'Konpetans pa t chaje',
    toolsetsRefreshFailed: 'Zouti pa t rafrechi',
    skillEnabled: 'Konpetans aktive',
    skillDisabled: 'Konpetans dezaktive',
    toolsetEnabled: 'Zouti aktive',
    toolsetDisabled: 'Zouti dezaktive',
    appliesToNewSessions: name => `${name} aplike pou nouvo sesyon.`,
    failedToUpdate: name => `Pa t kapab mete ajou ${name}`,
    sortMostUsed: 'Pi souvan itilize',
    sortAlpha: 'A–Z',
    sortMostUsedDesc: '↓ Pi souvan itilize',
    sortLeastUsedAsc: '↑ Sabse kam istemal',
    enableAll: 'Sabu ke chalu kara',
    disableAll: 'Sabu ke band kara',
    disableUnused: 'Na istemal hoke wala ke band kara',
    bulkUpdated: count => `Session matamata totona e haidini ${count} ${count === 1 ? 'item' : 'items'}.`,
    bulkNoChange: 'Kunu badlav naikhe.',
    usageCount: count => `istemal bhel ${count}×`,
    provenance: {
      agent: 'Sikhle',
      bundled: 'Bhitre thaka',
      hub: 'Kendra'
    },
    emptyNoneFound: noun => `Kunu ${noun} na milal`,
    emptyNothingMatches: query => `“${query}” se kunu na milat hai.`,
    emptyNoneAvailable: noun => `Abhi kunu ${noun} upalabdha naikhe.`,
    changesApplyNewSessions: 'Badlav nawa session me lagu hoi.',
    skillUpdated: 'Skill update bhel',
    edit: 'Badla',
    archive: 'Archive kara',
    tabPlugins: 'Plugin',
    searchPlugins: 'Saka plugin...',
    pluginsCount: n => `${n} plugin`,
    pluginsEmptyTitle: 'Sanda plugin be sanda',
    pluginsEmptyDesc: 'Instola wan long Git repozitori long uha — ejenta plugin be no-move ia ena ena',
    pluginsNoMatch: 'Sanda plugin be sanda long saka ia',
    pluginsLoadFailed: 'Plugin be no-load',
    pluginsInstall: 'Instal',
    pluginsInstallOk: name => `Plugin "${name}" instola pinisi`,
    pluginsInstallFailed: 'Instola be fail',
    pluginsInstallPlaceholder: 'owner/repo ia https://github.com/owner/repo',
    pluginsRescan: 'Saka orena',
    pluginsRescanFailed: 'Saka orena be fail',
    pluginsStatusDisabled: 'no-ena',
    pluginsStatusEnabled: 'ena',
    pluginsSearchFailed: 'GitHub saka be fail',
    pluginsDiscoverAction: query => `Saka GitHub long "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} repositori dekenai openamer-plugin e marka, "${query}" totona`,
    pluginsDiscoverEmpty: query =>
      `GitHub long "${query}" be sanda — saka be findi dauna repozitori be openamer-plugin topika be ena, ia GitHub saka be no-autentikeit be rate limit. Instola wan owner/repo long uha.`,
    pluginsStatusInactive: 'no-aktiva',
    pluginsToggleFailed: 'Plugin ena be no-senja'
  },
  commandCenter: {
    logSearchPlaceholder: 'Filtrisin log...',
    maintenance: {
      runOps: 'Diagnostik',
      doctor: 'Runa dokta',
      doctorDesc: 'Lukautim instal, konfigurasi na provider',
      securityAudit: 'Sekuriti audoit',
      securityAuditDesc: 'Scan konfigurasi na skill inap long seting bilong risk',
      backup: 'Luluim backup',
      backupDesc: 'Zip konfigurasi, memory, skill na sesion',
      debugShare: 'Share debug',
      debugShareDesc: 'Upload report we noredak na log, kisim link bilong harim (autodelete long 6 aua)',
      debugShareRunning: 'I upload debug report...',
      debugShareLinks: 'Link sharing',
      debugShareFailed: 'Share debug i no succeed',
      copyLink: 'Kopima link',
      linkCopied: 'Link i kopima',
      curator: 'Kurator bilong skill',
      curatorDesc: 'Review i go sinim na archiveim skill bilong agent i gat mak i no bin us',
      curatorPaused: 'I pau',
      curatorActive: 'I aktif',
      curatorDisabled: 'I no aktif',
      curatorNeverRan: 'I no run kamap',
      pause: 'Pausim',
      resume: 'Kontinuim',
      runNow: 'Runa nau',
      memoryData: 'Data bilong memory',
      memoryDataDesc: 'File memory i builtin i inject long sesionget',
      builtinMemory: 'builtin',
      memoryFile: 'Memory bilong agent (MEMORY.md)',
      userFile: 'Profil bilong user (USER.md)',
      empty: 'Bai',
      resetMemory: 'Hauim memory',
      resetUser: 'Hauim profil',
      resetAll: 'Hauim botu',
      resetFailed: 'Hauim memory i no succeed',
      running: 'I run...',
      viewLog: 'Log bilong aksion',
      curatorLastRun: when => `Hoʻohui mua i ka mau ${when}`,
      memoryProvider: name => `Kūlana maikaʻi: ${name}`,
      bytes: size => size,
      resetConfirm: target => `Kalo ${target}? Ia be no-ri-du.`,
      resetDone: files => `Kāhuli i ka mau ${files}.`,
      actionStarted: name => `${name} i start — i raitim log...`,
      actionFailed: name => `${name} no i start`
    },
    actionFailed: 'Kamby',
    actionStartedWaiting: "Iu ñembohovia, ñe'ẽ estado...",
    loadingStatus: 'Eñe estado...',
    recentLogs: 'Registros recientes',
    noLogs: 'Registros wáko cargados.',
    statSessions: 'Sesiones',
    statApiCalls: 'Llamadas API',
    statTokens: 'Tokens entrada/salida',
    statCost: 'Costo estimado',
    loadingUsage: 'Eñe uso...',
    retry: 'Reintentar',
    dailyTokens: 'Tokens por día',
    input: 'Entrada',
    output: 'Salida',
    noDailyActivity: 'Aktividad por día wáko.',
    topModels: 'Modelos principales',
    noModelUsage: 'Uso de modelos wáko che.',
    topSkills: 'Habilidades principales',
    noSkillActivity: 'Aktividad de habilidades wáko che.',
    logFile: 'Archivo de registro',
    logLevel: 'Nivel',
    close: 'Shut down command center',
    paletteTitle: 'Command menu',
    back: 'Rewind',
    searchPlaceholder: 'Search sessions, views, and operations',
    goTo: 'Navigate to',
    goToSession: 'Enter session',
    branches: 'Branch nodes',
    commands: 'Command directives',
    startInBranch: branch => `Niu konvasena long ${branch}`,
    commandCenter: 'Komanda Senta',
    appearance: 'Kara',
    settings: 'Taravatu',
    changeTheme: 'Haidau tema',
    changeColorMode: 'Haidau kala dalana…',
    pets: {
      title: 'Petu',
      placeholder: 'Vadia pets…',
      loading: 'Petdex galeri e hoadia…',
      error: 'Petdex galeri e davaria lasi.',
      staleBackend: 'Hamatama lou OpenAmer pets oi gaukaralaidia — backend na ina kara e guna.',
      empty: 'Pets e hegeregere lasi.',
      turnOff: 'Horoia',
      turnOn: 'Hahedinaraia',
      installed: 'Hoʻololi',
      generatedTag: 'Hōkā',
      adoptFailed: 'ʻAʻole hiki ke hoʻokō i kēlā ʻīlio.',
      toggleFailed: 'ʻAʻole hiki ke hoʻololi i ka ʻīlio.',
      noneAvailable: 'Aʻohe ʻīlio i loaʻa — koho i kekahi ma lalo e hoʻokō.'
    },
    generatePet: {
      title: 'Hōkā i ka ʻīlio',
      placeholder: 'Kākau i ka ʻīlio e hōkā i…',
      promptHint: 'Write a description, then press Enter to draft four looks.',
      readyHint: "Pūʻili i ka Pā'ū i ka pā'ū i kāu kākau.",
      generate: 'Hōkā',
      generating: 'Generating...',
      retry: 'E hoʻāʻo hou',
      hatch: 'Hāhā',
      spawning: 'Spawning...',
      hatching: 'Hatching your pet...',
      hatchingSub: 'Bringing it to life...',
      hatched: 'Ua hāhā!',
      hatchRow: (_state, done, total) => `Frame e doria ${done}, ${total} lalonai…`,
      hatchComposing: 'Piecing it together...',
      hatchSaving: 'Almost there...',
      namePlaceholder: 'Oiemu animal ena ladana',
      staleBackend: 'Update `OpenAmer` to generate pets.',
      backgroundHint: "You can close this — `OpenAmer` will notify you when it's done.",
      slowProviderHint: 'Ini be minuti haida iabia diba',
      remix: 'Kara lou',
      remixConfirmTitle: 'Ini toana kara lou?',
      remixConfirmBody:
        'Ini be draft matamata haida e karaia, ini dekena amo e hamatamaia. Ina be minuti haida iabia diba.',
      genericError: 'Karaia be dika — tamami lou o suggestion haida do abia.',
      referenceImageTooLarge: 'Reference laulau be bada herea. 16 MB henunai haida do gaukaralaia.',
      referenceImageInvalid: 'Ina reference laulau be duahia diba lasi. PNG, JPG, WebP, o GIF do tamami.',
      adopt: 'Abia',
      startOver: 'Hamatama lou'
    },
    installTheme: {
      title: 'Theme do hadihoa…',
      pageTitle: 'Hama atoa',
      placeholder: 'VS Code siaisiai gabuna ai tahua...',
      loading: 'Siaisiai gabuna ai tahua noho...',
      error: 'Siaisiai gabuna dekenai lao diba lasi.',
      empty: 'Hama hegeregere ta lasi.',
      install: 'Atoa',
      installing: 'Atoa noho...',
      installed: 'Atoa vadaeni',
      installs: count => `${count} atoa vadaeni`
    },
    settingsFields: 'Hama haidaua gabudia',
    mcpServers: 'MCP gaukara kompiutadia',
    archivedChats: 'Hereva hebou atoa vadaeni',
    sections: {
      maintenance: 'Joton',
      sessions: 'Seshan',
      system: 'Sistem',
      usage: 'Byabahar'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, backup, rakhwal, ar memory data',
      sessions: 'Seshan umul ar sambhal',
      system: 'Sthiti, log, ar sistem kam',
      usage: 'Token, kharcha, ar hunar kam samay bhar'
    },
    nav: {
      newChat: {
        title: 'Nawa seshan',
        detail: 'Nawa seshan suru'
      },
      settings: {
        title: 'Seting',
        detail: 'Configure `OpenAmer` desktop'
      },
      skills: {
        title: 'Samarthya',
        detail: 'Hunar, hathiyar, ar MCP server ko'
      },
      messaging: {
        title: 'Sandesh',
        detail: 'Telegram, Slack, Discord, ar aro tayar koa'
      },
      artifacts: {
        title: 'Banaua jinis ko',
        detail: 'Banaua output ko dekhoa'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Session panel',
        detail: 'Session ko khoja, pin koa, ar manage koa'
      },
      system: {
        title: 'Sistema panela',
        detail: 'Gateway halat, log, restart/update'
      },
      usage: {
        title: 'Khatir panel',
        detail: 'Token, kharcha, ar hunar kam'
      }
    },
    providerNavigate: 'Chalao',
    providerSessions: 'Gaukara negadia',
    refresh: 'Matamata karaia',
    refreshing: 'Matamata karaia noho...',
    noResults: 'Heisi bamona anina ta davaria lasi.',
    pinSession: 'Gaukara nega atoa daekau',
    unpinSession: 'Gaukara nega kokia daekau',
    exportSession: 'Gaukara nega siaia dorina',
    deleteSession: 'Gaukara nega haorea',
    noSessions: 'Gaukara nega ta lasi vadaeni.',
    gatewayRunning: 'Hereva siaia dalana ia gaukara noho',
    gatewayStopped: 'Hereva siaia dalana ia gini vadaeni',
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Gaukara negadia idia gaukara noho ${count}`,
    restartGateway: 'Hoʻololi i ka gateway',
    gatewayRestartFailed: 'ʻAʻole hiki ke hoʻomaka hou i ka gateway.',
    updateOpenAmer: 'Update `OpenAmer`',
    actionRunning: 'hālau',
    actionDone: 'maopopo',
    days: count => `${count}dina`,
    actualCost: cost => `ʻē aʻe ${cost}`,
    noUsage: period => `No-yusa long ${period} dina.`,
    actions: count => `${count} kara`
  },
  messaging: {
    search: 'Lukautim messaging...',
    loading: 'I load platform bilong messaging...',
    loadFailed: 'Platform bilong messaging i no load',
    states: {
      connected: 'Konek',
      connecting: 'Conectando',
      disabled: 'Deshabilitado',
      fatal: 'Kamby',
      gateway_stopped: 'Gateway de mensajería ohói',
      not_configured: 'Require configuración',
      pending_restart: 'Require reinicio',
      retrying: 'Reintentando',
      startup_failed: 'Inicio kamby'
    },
    unknown: 'Desconocido',
    hintPendingRestart: 'Reinicia el gateway desde la barra de estado para aplicar este cambio.',
    hintGatewayStopped: 'Inicia el gateway desde la barra de estado para conectarte.',
    credentialsSet: 'Credenciales fijadas',
    needsSetup: 'Require configuración',
    gatewayStopped: 'Gateway de mensajería ohói',
    getCredentials: 'Consigue tus credenciales',
    openSetupGuide: 'Abre la guía de configuración',
    required: 'Obligatorio',
    recommended: 'Recomendado',
    noTokenNeeded: 'Kóva plataforma wá require token ápe. Eguá la guía de configuración, ha luego habilítalo abajo.',
    advanced: count => `Hibora (${count})`,
    enabled: 'Aktiv',
    disabled: 'Deaktiv',
    unsavedChanges: 'Kambain i no save',
    saving: 'Storing data...',
    saveChanges: 'Modify entries',
    saved: 'Data saved',
    replaceValue: 'Replace existing value',
    openDocs: 'Open documentation',
    clearField: key => `Klinim ${key}`,
    enableAria: name => `Aktivim ${name}`,
    disableAria: name => `Deaktivim ${name}`,
    platformEnabled: name => `${name} i aktiv`,
    platformDisabled: name => `${name} i deaktiv`,
    restartToApply: 'This update starts after a gateway restart.',
    setupSaved: name => `${name} setap i save`,
    restartToReconnect: 'New credentials become effective after a gateway restart.',
    keyCleared: key => `${key} saaf kailak`,
    setupUpdated: name => `${name} setup update kailak.`,
    failedUpdate: name => `${name} update kare me fail`,
    failedSave: name => `${name} save kare me fail`,
    failedClear: key => `${key} saaf kare me fail`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Bot identifier',
        help: 'Create a bot with @BotFather, then paste the token it provides.',
        placeholder: 'Copy Telegram bot token'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'Permitted Telegram user IDs',
        help: 'Recommended. Comma-separated numeric IDs from @userinfobot. Without this, others can DM your bot.'
      },
      TELEGRAM_PROXY: {
        label: 'Proxy URL address',
        help: 'Required exclusively on networks where Telegram is blocked.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Get bot token from portal',
        help: 'Set up an application in the Discord Developer Portal, add a bot, then paste its token.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'Discord user IDs permitted',
        help: 'Sujhav. Comma-se alag Discord user ID.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Reply style selection',
        help: 'Select first, all, or off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Erran all Discord users',
        help: 'Development only. When true, everybody can DM the bot without an allowlist.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'Homa chanela ID',
        help: 'Channel for proactive bot messages (cron output, reminders)'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Home channel naam',
        help: 'Logs aur status output me home channel kar dikhaiyala naam.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Erran all iMessage users',
        help: 'Jab sach hoyi, BlueBubbles allowlist ke chhori.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Erran all Mattermost users'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Homa chanela'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Erran all QQ users'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'QQ homa chanela',
        help: 'Cron delivery ena default channel o grup.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'QQ ruma channel ena ladana'
      },
      SLACK_BOT_TOKEN: {
        label: 'Slack bot ena token',
        help: 'Employ the bot token from OAuth & Permissions after installing your Slack app.',
        placeholder: 'Slack bot token paseti'
      },
      SLACK_APP_TOKEN: {
        label: 'Slack ap token',
        help: 'Employ the app-level token required for Socket Mode.',
        placeholder: 'Slack app token paseti'
      },
      SLACK_ALLOWED_USERS: {
        label: 'permitted slack user ids',
        help: 'server url'
      },
      MATTERMOST_URL: {
        label: 'bot token',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'allowed user ids'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'recommended: comma-separated mattermost user ids.',
        help: 'homeserver url'
      },
      MATRIX_HOMESERVER: {
        label: 'access token',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'bot user id'
      },
      MATRIX_USER_ID: {
        label: 'allowed matrix user ids',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'allowed user ids',
        help: 'recommended: comma-separated user ids in @user:server format.'
      },
      SIGNAL_HTTP_URL: {
        label: 'signal bridge url',
        placeholder: 'http://127.0.0.1:8080',
        help: 'url of a running signal-cli rest bridge.'
      },
      SIGNAL_ACCOUNT: {
        label: 'phone number',
        help: 'the number registered with your signal-cli bridge.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'allowed signal users',
        help: 'recommended: comma-separated signal identifiers.'
      },
      WHATSAPP_ENABLED: {
        label: 'enable whatsapp bridge',
        help: 'set automatically by toggle below. leave alone unless you know you need it.'
      },
      WHATSAPP_MODE: {
        label: 'bridge mode'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Permitted WhatsApp users',
        help: 'Recommended: comma-separated phone numbers or WhatsApp IDs.'
      }
    },
    platformIntro: {}
  },
  cron: {
    failedSave: 'Cron job i no save',
    editTitle: 'I edit cron job',
    createTitle: 'Cron job baru',
    editDesc: 'I halai schedule, prompt, o delivery target. Changes i apply long next run.',
    createDesc: 'I set prompt i run automatic. Use cron syntax, o natural phrase tau i kikan “har mit 15 minit”.',
    nameLabel: 'Naga',
    namePlaceholder: 'Nius long morning',
    promptLabel: 'Hese',
    promptPlaceholder: 'I summarize unread Slack threads, o email mi long top 5...',
    frequencyLabel: 'Bainit',
    deliverLabel: 'Lasi ki',
    deliverNeedsHomeChannel: 'I set home channel orientu.',
    modelLabel: 'Modél',
    modelDefault: 'Defol (global modél)',
    customScheduleLabel: 'Schedule hapiu',
    customPlaceholder: '0 9 * * * o weekdays long 9am',
    customHint: 'Cron expression, o phrase tau i kikan “har aua” o “weekdays long 9am”.',
    optional: 'Lai man',
    promptRequired: 'Hese i man.',
    promptScheduleRequired: 'Hese i man, schedule tu i man.',
    scheduleRequired: 'Schedule i man.',
    scriptOnlyEditHint: 'Job script tasol (AI hese i no gat). Duru job:',
    saveChanges: 'I save changes',
    createAction: 'I halo cron',
    tabs: {
      jobs: 'Tudu',
      blueprints: 'Dadu'
    },
    blueprints: {
      tab: 'Dadu',
      startFrom: 'Start long',
      custom: 'Hapiu',
      subtitle: 'Automation i ready',
      dialogDesc: 'I input details, o i schedule.',
      scheduleIt: 'I schedule',
      scheduling: 'I schedule...',
      scheduled: 'Dadu i schedule',
      loading: 'I load dadu...',
      failedLoad: 'I no load dadu',
      emptyTitle: 'Dadu i no gat',
      emptyDesc: 'I no gat dadu automation long backend hia.'
    },
    close: 'Sivi cron',
    title: 'Vani eke taravatu',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Sesa cron vani...',
    loading: 'Cron vani loda...',
    states: {
      enabled: 'viriviri',
      scheduled: 'taravatu',
      running: 'lalokau',
      paused: 'tehutehu',
      disabled: 'virivirihenia',
      error: 'lele',
      completed: 'malo'
    },
    deliveryLabels: {
      local: 'Desitop ia',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel'
    },
    scheduleLabels: {
      daily: 'Dabana dabana',
      weekdays: 'Vani dina',
      weekly: 'Vani vamaha',
      monthly: 'Kwikwi vamaha',
      hourly: 'Aua vamaha',
      'every-15-minutes': 'Miniti 15 vamaha',
      custom: 'Kastom'
    },
    scheduleHints: {
      daily: 'Dabana taubada 9:00 AM',
      weekdays: 'Mande nai Faride 9:00 AM',
      weekly: 'Mande taubada 9:00 AM',
      monthly: 'The initial day of every month at 9:00 AM',
      hourly: 'At the very top of each hour',
      'every-15-minutes': 'Every fifteen minutes',
      custom: 'Cron notation or everyday words'
    },
    days: {
      '0': 'Sunday day',
      '1': 'Monday day',
      '2': 'Tuesday day',
      '3': 'Wednesday day',
      '4': 'Thursday day',
      '5': 'Friday day',
      '6': 'Saturday day',
      '7': 'Sunday day'
    },
    dayFallback: value => `dina ${value}`,
    everyDayAt: time => `Dabana taubada ${time}`,
    weekdaysAt: time => `Vani dina ${time}`,
    everyDayOfWeekAt: (day, time) => `Taubada ${day} na ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kwikwi dina ${dayOfMonth} na ${time}`,
    topOfHour: 'Start of each hour',
    everyHourAt: minute => `Aua taubada :${minute}`,
    newCron: 'Fresh cron',
    emptyDescNew:
      'Create a prompt to run on a cron expression; `OpenAmer` runs it and sends results to your selected destination.',
    emptyDescSearch: 'Attempt a wider search term.',
    emptyTitleNew: 'Currently no jobs scheduled.',
    emptyTitleSearch: 'No results found.',
    last: 'Previous entry:',
    next: 'Upcoming entry:',
    noRuns: 'None yet',
    manage: 'Dobu',
    showRuns: 'Display runs',
    hideRuns: 'Conceal runs',
    runHistory: 'Run log',
    actionsFor: title => `${title} lau lala`,
    actionsTitle: 'Cron job tasks',
    resume: 'Cron lau lala',
    pause: 'Cron hapu',
    resumeTitle: 'Lau lala',
    pauseTitle: 'Gini',
    triggerNow: 'Execute now',
    edit: 'Change cron',
    deleteTitle: 'Remove cron job?',
    deleteDescPrefix: 'Hada lala ',
    deleteDescSuffix: 'Permanently. It will stop firing immediately.',
    deleting: 'Hada...',
    resumed: 'Cron resumes',
    paused: 'Cron pauses',
    triggered: 'Cron triggers',
    deleted: 'Cron deletes',
    created: 'Cron job created',
    updated: 'Cron job updated',
    failedLoad: 'Cron lala lau lala',
    failedUpdate: 'Cron lala update lau lala',
    failedTrigger: 'Cron lala trigger lau lala',
    failedDelete: 'Cron lala hada lau lala'
  },
  artifacts: {
    search: 'I search artifacts...',
    refresh: 'I refresh artifacts',
    refreshing: 'Hahautimela ara',
    indexing: 'Indeximela ara sesen nau',
    tabAll: 'Bous',
    tabImages: 'Hahai',
    tabFiles: 'Fail',
    tabLinks: 'Link',
    noArtifactsTitle: 'Ara i no save',
    noArtifactsDesc: 'Hahai na fail kani iu hia hia, sesen i ken make.',
    failedLoad: 'Ara i no ken load',
    openFailed: 'Open i no ken succeed',
    itemsImage: 'hahai',
    itemsLink: 'link',
    itemsFile: 'fail',
    itemsGeneric: 'kai',
    zero: '0',
    colTitleLink: 'Naititi link',
    colTitleFile: 'Nem',
    colTitleDefault: 'Naititi / nem',
    colLocationLink: 'URL',
    colLocationFile: 'Lokolu',
    colLocationDefault: 'Lokalesen',
    colSession: 'Sesen',
    kindImage: 'hahai',
    kindFile: 'fail',
    chat: 'Torotoro',
    copyUrl: 'Kopi URL',
    copyPath: 'Kopi lokolu',
    rangeOf: (start, end, total) => `${start}-${end} ibounai ${total}`,
    goToPage: (itemLabel, page) => `Hea ${itemLabel} peji ${page}`,
    kindLink: 'koneka'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesen baru',
      skills: 'Kakali',
      messaging: 'Torotoro',
      artifacts: 'Ara'
    },
    searchAria: 'Findimela sesen',
    searchPlaceholder: 'Findimela sesen…',
    clearSearch: 'Kore find',
    results: 'Mambu',
    pinned: 'I pin',
    sessions: 'Sesen',
    cronJobs: 'Cron iau',
    groupAriaGrouped: 'Inauna sesen i list tupu',
    noMatch: query => `Sese sesona “${query}” lau lala.`,
    groupAriaUngrouped: 'Sesona workspace group',
    showProjects: 'Display projects',
    showSessions: 'Display sessions',
    groupTitleGrouped: 'Sesona ungroup',
    groupTitleUngrouped: 'Workspace group',
    allPinned: 'Hada lala. Chat unpin hei show recents.',
    shiftClickHint: 'Shift-click chat hei pin',
    noWorkspace: 'Workspace lau lala',
    noProject: 'Project lau lala',
    projectEmpty: 'Sesona lau lala yet',
    noSessions: 'No sessions pending',
    projects: {
      sectionLabel: 'Projek',
      newButton: 'Nupela projek',
      createTitle: 'Nupela projek',
      createDesc: 'Workspace name hei folder add.',
      renameTitle: 'Rename projek',
      addFolderTitle: 'Putim folda',
      namePlaceholder: 't.b. Skunkworks',
      foldersLabel: 'Folda',
      ideaLabel: 'Aidia',
      ideaPlaceholder: 'Project be wanaha? (saved to IDEA.md)',
      ideaGenerate: 'Generet aidia',
      ideaGenerating: 'Genereting…',
      ideaShuffle: 'Sofel templet',
      noFolders: 'Folder lau lala yet.',
      addFolder: 'Putim folda',
      primaryBadge: 'fes',
      removeFolder: 'Remuv',
      create: 'Kriet',
      menu: 'Projek aksin',
      menuRename: 'Haidaua ladana',
      menuAppearance: 'Luk',
      noColor: 'No kala',
      menuAddFolder: 'Putim folda',
      menuSetActive: 'Set aktif',
      menuDelete: 'Delet',
      reveal: 'Soim long folda',
      copyPath: 'Kopi pat',
      removeFromSidebar: 'Haitim long saidbar',
      createFailed: 'Project create lau lala',
      staleBackend: 'Update the OpenAmer backend hei project create — backend be old (Settings → Updates → Backend).',
      deleteConfirm: 'Hada saved project from OpenAmer. Files, git repos, and worktrees stay untouched.',
      startWork: 'Nupela woktri',
      newWorktreeTitle: 'Nupela woktri',
      newWorktreeDesc: 'Worktree branch name.',
      branchPlaceholder: 't.b. my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Serch branc…',
      baseBranchNone: 'Branch lau lala',
      startWorkFailed: 'Worktree create lau lala',
      convertBranch: 'Brensi ta haidaua…',
      convertBranchTitle: 'Brensi ta haidaua',
      convertBranchDesc: 'Kehoa checkout brensi, o free brensi ta ena worktree karaia.',
      convertBranchPlaceholder: 'Brensi tahua…',
      convertBranchInstead: 'Brensi ta ia noho haidaua',
      branchOpenExisting: 'kehoa',
      branchSwitchHome: 'Haidaua home',
      branchCreateWorktree: 'Worktree matamata',
      branchesLoading: 'Brensi e utumu…',
      noBranches: 'Brensi se davaria',
      removeWorktree: 'Kikiria worktree',
      removeWorktreeFailed: 'Worktree i no kiria (haduha i no kiria?)',
      removeWorktreeConfirm:
        'Remove it from git (delete worktree folder; branch stay), or hide lane from sidebar and keep worktree on disk.',
      removeWorktreeDirty:
        'This worktree has uncommitted changes. Force-remove it (discard those changes), or hide lane and keep it on disk.',
      forceRemove: 'Force kikiria',
      enter: label => `Hada ${label}`,
      reorder: label => `Sere ${label}`,
      toggle: label => `Toggle ${label} session`,
      back: 'Hada project'
    },
    newSessionIn: label => `New session long ${label}`,
    showMoreIn: (count, label) => `Hada ${count} moa long ${label}`,
    loading: 'Lodim…',
    loadMore: 'Load moa',
    loadCount: step => `Load ${step} moa`,
    row: {
      pin: 'Pinim',
      unpin: 'Anpinim',
      copyId: 'Kopi ID',
      export: 'Rosia',
      branchFrom: 'Branis',
      rename: 'Sutim nupela nem',
      archive: 'Arkaivim',
      newWindow: 'Nupela windo',
      hideTabBar: 'Haitim tab bar',
      openInNewTab: 'Hada long new tab',
      openInSplit: 'Hada long split',
      copyIdFailed: 'Session ID i no copy',
      actionsFor: title => `Action long ${title}`,
      sessionActions: 'Session action',
      sessionRunning: 'Session i run',
      needsInput: 'Input i hadu',
      waitingForAnswer: 'Waiting long answer',
      finishedUnread: 'Pinim — ino ridim',
      backgroundRunning: 'Background task i run',
      handoffOrigin: platform => `Hanovim long ${platform}`,
      ownedByProfile: profile => `Profail: ${profile}`,
      renamed: 'Rename hadu',
      renameFailed: 'Rename i no hadu',
      renameTitle: 'Nem session',
      renameDesc: 'Hada chat title. Leave empty for clear.',
      untitledPlaceholder: 'Session i no gat nem',
      untitledChat: id => `Toktok ${id}`,
      ageNow: 'Nau',
      ageDay: 'dina',
      ageHour: 'hora',
      ageMin: 'min'
    },
    dateDivider: {
      today: 'Bipo tude',
      yesterday: 'Asde',
      thisWeek: 'Bipo dispela wik',
      lastWeek: 'Laste wik',
      thisMonth: 'Bipo dispela mun'
    }
  },
  assistant: {
    thread: {
      branchNewChat: 'Bran i long new chat',
      dismissError: 'Hukim error',
      readAloudFailed: 'Lusim tok no inap',
      preparingAudio: 'Wokim audio...',
      stopReading: 'Stop tok',
      readAloud: 'Lusim tok',
      editMessage: 'Saposim mesij',
      expandMessage: 'Expandim mesij',
      scrollToBottom: 'Scroll long botom',
      restorePrevious: 'Bringim bekim checkpoint bifo',
      restoreCheckpoint: 'Bringim checkpoint bekim',
      restoreFromHere: 'Bringim checkpoint bekim — run long disprompt bilong disprompt',
      restoreTitle: 'Bringim bekim long disprompt?',
      restoreBody:
        'Everything long bihain long disprompt i removed long conversation, na disprompt i run again long hia.',
      restoreConfirm: 'Bringim bekim na run',
      restoreNext: 'Bringim checkpoint nait bekim',
      sendEdited: 'Saim mesij i bin saposim',
      attachingFile: 'Atach...',
      loadingSession: 'Loding sesen',
      showEarlier: 'Soim bipo mesij',
      loadingResponse: 'OpenAmer i loding wanpela ansa',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Tingting',
      today: time => `Tudei, ${time}`,
      yesterday: time => `Yesterdei, ${time}`,
      copy: 'Kopi',
      refresh: 'Refres',
      moreActions: 'Moa akisen',
      stop: 'Duru',
      goForward: 'Go forwad'
    },
    approval: {
      gatewayDisconnected: 'OpenAmer gateway i no connect',
      sendFailed: 'Inap givim appruval respon',
      command: 'Kansel',
      moreOptions: 'Appruval opsen oltap',
      allowSession: 'Appruim disprompt seson',
      alwaysAllowMenu: 'Always allow...',
      jumpToApproval: 'Appruval i nid',
      alwaysTitle: 'Always allow disprompt?',
      run: 'Rua',
      reject: 'Rijek',
      alwaysDescription: pattern =>
        `Dispela i putim “${pattern}” peten i go yu allowlis (~/.openamer/config.yaml). OpenAmer no bai askim gen long kamap olsem — long dispela sesen o eni futa wan.`,
      alwaysAllow: 'Oltaim allow'
    },
    clarify: {
      notReady: 'Clarify request i no redi yet',
      gatewayDisconnected: 'OpenAmer gateway i no connect',
      sendFailed: 'Inap givim clarify respon',
      loadingQuestion: 'Loading question...',
      other: 'Oltap (type answer bilong yu)',
      placeholder: 'Type answer bilong yu...',
      skip: 'Laua',
      skipped: 'Skipim',
      continueLabel: 'Kontinue',
      lateAnswer: (question, choice) => `Re: "${question}" — mi ansa: ${choice}`,
      lateAnswerTip: 'Draf dispela ansa olsem folo-ap mesij',
      lateAnswerHint: 'Dispela prompt i no mo wait. Pisim wanpela opsen i go drafim olsem folo-ap mesij.'
    },
    tool: {
      titles: {
        browser_fill: {
          pendingAction: 'Filim',
          done: 'Pepa ena gabu e hahonua',
          pending: 'Fom fildiva'
        },
        browser_navigate: {
          done: 'Bin opan pai',
          pending: 'Opem pai',
          pendingAction: 'Opem'
        },
        browser_snapshot: {
          done: 'Bin kisim pai snepshot',
          pending: 'Kisim pai snepshot',
          pendingAction: 'Kisim'
        },
        browser_take_screenshot: {
          done: 'Bin kisim screenshot',
          pending: 'Kisim screenshot',
          pendingAction: 'Kisim'
        },
        browser_type: {
          done: 'Bin raitim long pai',
          pending: 'Raitim long pai',
          pendingAction: 'Raitim'
        },
        clarify: {
          done: 'Bin askim mak',
          pending: 'Askim mak',
          pendingAction: 'Askim'
        },
        cronjob: {
          done: 'Wok cron',
          pending: 'Skedulim cron wok',
          pendingAction: 'Skedulim'
        },
        edit_file: {
          done: 'Bin editim fail',
          pending: 'Editim fail',
          pendingAction: 'Editim'
        },
        execute_code: {
          done: 'Bin runim kode',
          pending: 'Skriptim',
          pendingAction: 'Skriptim'
        },
        image_generate: {
          done: 'Bin kreate imaj',
          pending: 'Kreate imaj',
          pendingAction: 'Kreate'
        },
        list_files: {
          done: 'Bin listim fail',
          pending: 'Listim fail',
          pendingAction: 'Listim'
        },
        patch: {
          done: 'Bin patim fail',
          pending: 'Patim fail',
          pendingAction: 'Patim'
        },
        read_file: {
          done: 'Bin readim fail',
          pending: 'Readim fail',
          pendingAction: 'Readim'
        },
        search_files: {
          done: 'Bin painim fail',
          pending: 'Painim fail',
          pendingAction: 'Painim'
        },
        session_search_recall: {
          done: 'Ruki sesium sensa',
          pending: 'I ruki sesium sensa',
          pendingAction: 'I ruki'
        },
        terminal: {
          done: 'Tok i run',
          pending: 'I run tok',
          pendingAction: 'I run'
        },
        todo: {
          done: 'Bainim todo',
          pending: 'I bainim todo',
          pendingAction: 'I bainim'
        },
        vision_analyze: {
          done: 'Painim picta',
          pending: 'I painim picta',
          pendingAction: 'I painim'
        },
        web_extract: {
          done: 'Luki web page',
          pending: 'I luki web page',
          pendingAction: 'I luki'
        },
        web_search: {
          done: 'Ruki web',
          pending: 'I ruki web',
          pendingAction: 'I ruki'
        },
        write_file: {
          done: 'Bainim file',
          pending: 'I bainim file',
          pendingAction: 'I bainim'
        },
        browser_click: {
          done: 'Rau ena gau e botaia',
          pending: 'Rau ena gau e botaia noho',
          pendingAction: 'E botaia noho'
        }
      },
      code: 'Kode',
      copyCode: 'Kopi kod',
      renderingImage: 'Rendaring imej',
      copyOutput: 'Kopi autput',
      copyCommand: 'Kopi komanden',
      copyContent: 'Kopi konten',
      copyUrl: 'Kopi URL',
      copyResults: 'Kopi rezult',
      copyQuery: 'Kopi kwari',
      copyFile: 'Kopi fail',
      copyPath: 'Kopi pat',
      outputAlt: 'Tul autput',
      rawResponse: 'Ro ansa',
      copyActivity: 'Kopi aktiviti',
      recoveredOne: 'Rikava afta 1 fail step',
      recoveredMany: count => `Rikava afta ${count} fail steps`,
      failedOne: '1 step fail',
      failedMany: count => `${count} sitep dika`,
      statusRunning: 'Raning',
      statusError: 'Kerere',
      statusRecovered: 'Rikava',
      statusDone: 'Pinisi',
      actions: {
        read: 'Rit',
        reading: 'Riting',
        opened: 'Open',
        opening: 'Kehoa noho',
        failedToOpen: 'Kehoa se manoka',
        searched: 'E tahua',
        searching: 'Tahua noho',
        ran: 'E roho',
        running: 'Roho noho',
        ranCode: 'Kode e roho',
        runningCode: 'Skrip karaia'
      },
      prefixes: {
        browser: 'Uha itaia',
        web: 'Uha'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `E roho noho ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `E roho noho ${action.toLowerCase()}`
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'OpenAmer gateway i no gat connection',
    sudoSendFailed: 'No inap save sudo password',
    secretSendFailed: 'No inap save secret',
    sudoDesc: 'OpenAmer i need yu sudo password long mek privileged command. I send tasol long local agent yu.',
    secretTitle: 'Secret i mas',
    secretDesc: 'OpenAmer i need credential long kontinu.',
    sudoTitle: 'Adminisitreta paswot',
    sudoPlaceholder: 'sudo paswot',
    secretPlaceholder: 'sikret velu'
  },
  desktop: {
    audioReadFailed: 'No inap luki recorded audio',
    sessionUnavailable: 'Sesium i no available',
    createSessionFailed: 'No inap wokim sesium nupela',
    promptFailed: 'Prompt i fail',
    providerCredentialRequired: 'Taimaddi provider credential tasol long yu first message.',
    emptySlashCommand: 'Slash command i no gat samting',
    desktopCommands: 'Desktop tok',
    yoloArmed: 'YOLO i redy long chat',
    yoloOff: 'YOLO i dai',
    noClipboardImage: 'Nau image i stap long clipboard',
    clipboardPasteFailed: 'Paste long clipboard i g fail',
    dropFiles: 'Droim files',
    handoff: {
      pickPlatform: 'Makim destination',
      timedOut: 'Wait long gateway i g exceed taim. Em `openamer gateway` i run?',
      success: platform => `Iau ${platform} lau givela. Lau lala namo lau kamoi.`,
      systemNote: platform => `↻ Iau ${platform} lau givela — lau lala namo lau kamoi.`,
      failed: error => `Givela lau faila: ${error}`
    },
    yoloToggleFailed: 'No keke i vatia YOLO',
    unknownProfile: 'Profilu tia i tauta',
    setProfileFailed: 'No keke i vatia profilu',
    sttDisabled: 'Hire-to-text i ma kama i Seti.',
    stopFailed: 'No keke i vatia stop',
    regenerateFailed: 'No keke i vatia i generate futi',
    editFailed: 'No keke i vatia i vilia',
    resumeFailed: 'No keke i vatia i hore',
    resumeStrandedTitle: 'No keke i vatia i load session hootu',
    resumeStrandedBody:
      'Vokai session hootu i no keke, ai automatic retries i give up. I verify gateway i run, muri i try gen.',
    resumeRetry: 'Hore haere',
    nothingToBranch: 'Ma ada i branch',
    branchNeedsChat: 'I startu na i resume chat i vai, muri i branch.',
    sessionBusy: 'Session i mahi',
    branchStopCurrent: 'I stopu turn hootu, muri i branch chat hootu.',
    branchNoText: 'Ma ada text hootu i branch.',
    branchFailed: 'No keke i vatia i branch',
    deleteFailed: 'No keke i vatia i hama',
    archived: 'I kama i archive',
    archiveFailed: 'No keke i vatia i archive',
    cwdChangeFailed: 'No keke i vatia i vilia working directory',
    cwdStagedTitle: 'Working directory i stage',
    cwdStagedMessage: 'Restart OpenAmer Desktop na i apply working directory changes i session hootu i active.',
    modelSwitchFailed: 'No keke i vatia i switch model',
    sessionExported: 'Session i export',
    sessionExportFailed: 'No keke i vatia i export session',
    imageSaved: 'Image i save',
    downloadStarted: 'Download i start',
    restartToUseSaveImage: 'Restart OpenAmer Desktop na i use Hama Image.',
    restartToSaveImages: 'Restart OpenAmer Desktop na i save images',
    imageDownloadFailed: 'No keke i vatia i download image',
    openImage: 'Ruru image',
    downloadImage: 'Haka image',
    savingImage: 'Image i save',
    imagePreviewFailed: 'No keke i vatia i see image',
    imageAttach: 'Kone image',
    imageWriteFailed: 'No keke i vatia i rekohi image i disk.',
    imageAttachFailed: 'No keke i vatia i kone image',
    attachImages: 'Kone images',
    clipboard: 'Klipbod',
    skillCommandsAvailable: count => `${count} skil komanda i stap.`,
    warningLine: message => `waning: ${message}`,
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} long dispela sesen`,
    yoloTitle: 'YOLO',
    profileStatus: current =>
      `Purofail: ${current}. Yusa /purofail <nem> o "Nupela sesen" pikim long statim tok long narapela purofail.`,
    noProfileNamed: (target, available) => `Nogat purofail nem "${target}". I stap: ${available}`,
    newChatsProfile: name => `Nupela tok bai yusa purofail ${name}.`,
    branchTitle: n => `Draf: Branc #${n}`
  },
  errors: {
    genericFailure: 'Samting i gaba',
    boundaryTitle: 'Samting i lus long interface',
    boundaryDesc: 'View i hitim error i no expect. Em chats na settings i safe.',
    reloadWindow: 'Loadim window gen',
    openLogs: 'Openem logs'
  },
  ui: {
    search: {
      clear: 'Olukim search'
    },
    pagination: {
      label: 'Pajinasen',
      previous: 'Moa',
      previousAria: 'Go long pajina i moa',
      next: 'Orait',
      nextAria: 'Go long pajina i orait'
    },
    sidebar: {
      title: 'Saitbar',
      description: 'E showim mobile saitbar.',
      toggle: 'Saitim saitbar'
    }
  },
  language: {
    description: 'Pikim language bilong desktop interface.',
    saving: 'Saveim language…',
    searchPlaceholder: 'Sip languages…',
    label: 'Lang',
    saveError: 'Lang update no gude',
    switchTo: 'Switch lang',
    noResults: 'No lang found'
  },
  remoteDisplayBanner: {
    message: reason =>
      `Software rendering active hai — remote display milal (${reason}). Flickering ke roke khatir GPU acceleration band hai.`
  },
  starmap: {
    title: 'Memori Garafu',
    subtitle: (nodes, clusters) => `${nodes} diba gaudia, katigori ${clusters} lalonai`,
    close: 'Memory graph ke band kara',
    refresh: 'Refresh kara',
    memory: 'Laloa',
    filterAll: 'Sabu',
    filterUsed: 'Istemal bhel',
    filterLearned: 'Sikhle',
    viewGraph: 'Kiʻekiʻe',
    loadFailed: 'Memory graph load na gelak',
    loading: 'Load ho rahal hai…',
    emptyTitle: 'Abhi kunu na sikhle',
    emptyDesc: 'Jaisan OpenAmer raua kaam khatir skills aur memories banawai, u ehan dikhai.',
    share: 'Map share kara',
    shareHint:
      'E map ke share kare khatir code copy kara, ya load kare khatir paste kara. Eme khali layout hai, raua memory ya skill text naikhe.',
    shareTitle: 'Map import / export kara',
    sharePlaceholder: 'Map code paste kara…',
    copy: 'Map code copy kara',
    copied: 'Copy bhel!',
    importMap: 'Map import kara',
    importBtn: 'Load kara',
    importEmpty: 'Load kare khatir map code paste kara.',
    importSuccess: nodes => `${nodes} ${nodes === 1 ? 'node' : 'nodes'} wala map load bhel.`,
    importedBadge: 'mapa e hakaua mai',
    resetToMine: 'Return to my map'
  },
  agents: {
    close: 'Terminate agents',
    title: 'Create tree',
    subtitle: 'Display live subagent activity for the current turn.',
    emptyTitle: 'No live subagents exist.',
    emptyDesc: 'If a turn delegates work, child agents stream their progress here.',
    running: 'In progress',
    failed: 'Galti bhel',
    done: 'Complete',
    streaming: 'Ongoing streaming',
    files: 'File directory',
    moreFiles: count => `+${count} aur file`,
    delegation: index => `Delegesen ${index}`,
    workers: count => `${count} gaukara taudia`,
    workersActive: count => `${count} e gaukara noho`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} e gaukara noho`,
    failedCount: count => `${count} e hekure`,
    toolsCount: count => `${count} kara gaudia`,
    filesCount: count => `${count} faila`,
    updatedAgo: age => `apdeit ${age}`,
    ageNow: 'Now',
    ageSeconds: seconds => `${seconds} sekond gunana`,
    ageMinutes: minutes => `${minutes}miniti guna`,
    ageHours: hours => `${hours}aua guna`,
    ageDays: days => `${days}dina guna`,
    durationSeconds: seconds => `${seconds}sek`,
    durationMinutes: (minutes, seconds) => `${minutes}miniti ${seconds}sek`,
    tokens: value => `${value} token`
  },
  webhooks: {
    search: 'Search for webhooks...',
    loading: 'Webhooks e load no...',
    loadFailed: 'Webhooks e load lasi',
    subscriptions: (count: number) => `Subscription gaudia (${count})`,
    hint: 'When a subscription changes, it hot-reloads after the receiver starts. Disabled subscriptions reject incoming events.',
    empty: 'Webhook subscription gaudia lasi.',
    disabledTitle: 'Webhook risiva siahu henia lasi',
    disabledBody:
      'Webhooks are their own gateway platform. Enable them here to accept incoming HTTP events; chat channels are only required when a subscription delivers to Telegram, Discord, Slack, or another channel.',
    enable: 'Webhook gaudia siahu henia',
    enabling: 'Siahu henia noho...',
    enabled: (name: string) => `Siahu henia: "${name}"`,
    disabled: (name: string) => `Siahu henia lasi: "${name}"`,
    enableRow: 'Siahu henia',
    disableRow: 'Siahu henia lasi',
    delete: 'Ohoa',
    deleting: 'Ohoa noho...',
    deleted: 'Webhook ohoa vadaeni',
    deleteTitle: 'Kalo webhook',
    deleteDescPrefix: 'This will permanently remove the webhook.',
    deleteDescSuffix: 'This cannot be undone.',
    deleteFailed: (name: string) => `Kalo "${name}" be fail`,
    toggleFailed: (name: string) => `Apdeit "${name}" be fail`,
    newSubscription: 'Niu sabskripsiona',
    restarting: 'Getewe restarting...',
    restartNeeded: 'Webhook be ena, tasol getewe be restart be need ia risiva be kama onlain.',
    restartGateway: 'Restart getewe',
    restartingGateway: 'I restart...',
    restartFailed: (detail: string) => `Getewe restart be fail${detail}`,
    enabledRestarting: 'Webhook ena; getewe restarting...',
    all: '(harena)',
    deliverOnly: 'doreva tasol',
    createdTitle: 'Subscription nekenai',
    createdSecretHint: 'Kopi-a secret be nao — ta ta hida ia.',
    webhookUrl: 'URL bilong webhook',
    secretOnce: 'Secret (ta ta hida)',
    done: 'Lohi',
    fieldName: 'Heta',
    fieldNamePlaceholder: 't.b. github-push',
    fieldDescription: 'Deskripsen',
    fieldDescriptionPlaceholder: 'Webhook be aha ia lava (optional)',
    fieldEvents: 'Iventi',
    fieldEventsPlaceholder: 'comma-separated, leave empty for harena',
    fieldSkills: 'Sikili',
    fieldSkillsPlaceholder: 'koma-vanagi skil nem (opsinol)',
    fieldDeliver: 'Doreva long',
    fieldDeliverOnly: 'Doreva peilode tasol',
    fieldPrompt: 'Hamaoro',
    fieldPromptPlaceholder: 'Instructions for agent when webhook fire (optional)',
    nameRequired: 'Heta mustu',
    create: 'Meke',
    creating: 'Mekim...',
    created: 'Vani',
    createFailed: (detail: string) => `Failim long meke: ${detail}`,
    copy: 'Kopi',
    deliverOptions: {
      log: 'Tala',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Imel',
      github_comment: 'GitHub komet'
    }
  },
  profiles: {
    close: 'Pasim profail',
    nameHint: 'Smol leta, namba, haifen, na andaskoa. I mas stat long leta o namba.',
    title: 'Profail',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    search: 'Sarisim profail...',
    loading: 'Lodim profail...',
    newProfile: 'Nupela profail',
    allProfiles: 'Osea profail',
    showAllProfiles: 'Soim osea profail',
    switchToProfile: name => `Swin long ${name}`,
    manageProfiles: 'Menejem profail…',
    actionsFor: name => `Akisen long ${name}`,
    color: 'Kala…',
    colorFor: name => `Kala long ${name}`,
    setColor: color => `Setim kala ${color}`,
    autoColor: 'Otomatik',
    noProfiles: 'Nogat profail yet.',
    selectPrompt: 'Silim wanpela profail long lukim ol detel bilong en.',
    refresh: 'Refresim profail',
    refreshing: 'Refresim profail',
    default: 'defolt',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'Environ',
    defaultBadge: 'Dafot',
    rename: 'Nemim gen',
    renameMenu: 'Nemim gen…',
    editSoul: 'Editim SOUL.md…',
    copySetup: 'Kopi setap',
    copying: 'Kopim...',
    modelLabel: 'Modol',
    skillsLabel: 'Diba',
    notSet: 'Nogat set',
    soulDesc: 'Sistem prompt na persona insaitens i stap insait long dispela profail.',
    soulOptional: 'opsinol',
    soulPlaceholder: mode => `Sistem prompt / persona long dispela profail.
Marigi empiti long senim ${mode} defolt.`,
    soulPlaceholderCloned: 'klon',
    soulPlaceholderEmpty: 'empiti',
    unsavedChanges: 'Senjens i no sevim',
    loadingSoul: 'Lodim SOUL.md...',
    emptySoul: 'Empiti SOUL.md — statim raitim persona...',
    saving: 'Sevim...',
    saveSoul: 'Sevim SOUL.md',
    deleteTitle: 'Dilitim profail?',
    deleteDescPrefix: 'Dispela bai dilitim ',
    deleteDescMid: ' na kerea ia ',
    deleteDescSuffix: ' folida. Ia eke louvahu ta.',
    deleting: 'Kereva...',
    createDesc: 'Profaila eke OpenAmer vanagi taumata-gau: config, skills, na SOUL.md eke taubada.',
    nameLabel: 'Lahi',
    cloneFrom: 'Kopira mai',
    cloneFromNone: 'Taunada (malolo)',
    cloneFromDesc: 'Eke kopira config, skills, na SOUL.md mai profaila taumata-gau eke hirihirihenia.',
    cloneFromDefault: 'Kopira mai default',
    cloneFromDefaultDesc: 'Kopira config, skills, na SOUL.md mai lau default profaila.',
    invalidName: hint => `Lahi lelea. ${hint}`,
    nameRequired: 'Lahi eke lau egu.',
    creating: 'Bouva...',
    createAction: 'Boua profaila',
    renameTitle: 'Lahi vamaha profaila',
    renameDescPrefix: 'Lahi vamahava eke profaila folida na wrapper script taubada eke ',
    renameDescSuffix: '.',
    newNameLabel: 'Lahi vou',
    renaming: 'Lahi vamahava...',
    created: 'Profaila eke bouva',
    renamed: 'Profaila eke lahi vamahava',
    deleted: 'Profaila eke kereva',
    setupCopied: 'Setup komanda kopirava',
    soulSaved: 'SOUL.md eke mauva',
    failedLoad: 'Profaila eke loda ta eke lelea',
    failedDelete: 'Profaila kerea ta eke lelea',
    failedCopy: 'Setup komanda kopira ta eke lelea',
    failedLoadSoul: 'SOUL.md loda ta eke lelea',
    failedSaveSoul: 'SOUL.md mau ta eke lelea',
    failedCreate: 'Profaila bou ta eke lelea',
    failedRename: 'Profaila lahi vamaha ta eke lelea'
  },
  composer: {
    message: 'Lia',
    wakingProfile: profile => `Wekim ${profile}…`,
    placeholderStarting: 'Statim OpenAmer...',
    placeholderReconnecting: 'Konektim gen long OpenAmer…',
    placeholderFollowUp: 'Sendim bihain tok',
    newSessionPlaceholders: [
      'Wanem mipela i bilitim?',
      'Givim OpenAmer wanpela wok',
      'Wanem i stap long het bilong yu?',
      'Tokim wanem yu nidim',
      'Wanem mipela mas wokim?',
      'Askim samting',
      'Statim long wanpela gol'
    ],
    followUpPlaceholders: [
      'Sendim wanpela bihain tok',
      'Putim moa kontet',
      'Mekim gutpela request',
      'Wanem i kam bihain?',
      'Kipim i go',
      'Duahia lao',
      'Hamani o lao'
    ],
    startVoice: 'Hamataia gadona herevahereva',
    queueMessage: 'Hega sivarai',
    steer: 'Hahoa ina lao',
    stop: 'Doko',
    send: 'Siaia',
    speaking: 'E hereva noho',
    transcribing: 'E torea noho',
    thinking: 'Laloa',
    muted: 'Hunia',
    listening: 'Roha',
    muteMic: 'Mikrofon hadoko',
    unmuteMic: 'Mikrofon havara',
    stopListening: 'Roha hadoko bona sia',
    stopShort: 'Hadoko',
    endConversation: 'Gwau hereva dokona',
    endShort: 'Dokona',
    stopDictation: 'Hereva torea hadoko',
    transcribingDictation: 'Hereva torea e karaia',
    voiceDictation: 'Hereva torea',
    speakReplies: 'Ridi reply mga loudly',
    stopSpeakingReplies: 'Stop ridi reply mga loudly',
    lookupLoading: 'Hedaia…',
    lookupNoMatches: 'Sanda match be sanda.',
    lookupTry: 'Trai',
    lookupOr: 'na',
    commonCommands: 'Common command mga',
    hotkeys: 'Hotkey mga',
    helpFooter: 'open full panel · backspace dismiss',
    commandDescs: {
      '/help': 'full list of command + hotkey mga',
      '/clear': 'start new session',
      '/resume': 'resume prior session',
      '/details': 'kontrola transkrip detal levolo',
      '/copy': 'copy selection na last assistant message',
      '/quit': 'exit OpenAmer'
    },
    hotkeyDescs: {
      'composer.mention': 'reference file, folder, url, git',
      'composer.slash': 'slash komand palet',
      'composer.help': 'quick help (delete to dismiss)',
      'composer.sendNewline': 'sia · Shift+Enter line matamata',
      'composer.sendQueued': 'sia turn kuia iharuana',
      'keybinds.openPanel': 'all keyboard shortcut mga',
      'composer.cancel': 'koria popover · kansel run',
      'composer.history': 'sikel popover / histori'
    },
    attachUrlTitle: 'Attach URL wanara',
    attachUrlDesc: 'OpenAmer bai fetch page na include ia as context for this turn.',
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Include full URL, e.g. ',
    attach: 'Itaia',
    queued: count => `${count} Gari`,
    queuedPaused: count => `${count} Gari — gini`,
    attachmentOnly: 'Atasmen mo taun',
    emptyTurn: 'Taun kava',
    attachments: count => `${count} atasmen${count === 1 ? '' : 's'}`,
    editingInComposer: 'Composer lau edit',
    editingQueuedInComposer: 'Composer lau edit queued turn',
    queueEdit: 'Hamaoromaoroa',
    queueSendNext: 'Muri',
    queueSend: 'Siaia',
    queueDelete: 'Hohoa',
    queueResume: 'Hamatamaia lou',
    queueResumeTip: 'Paused by Stop — resume sending queued turn mga',
    queueStuckTitle: 'Queued message sanda send',
    queueStuckBody: 'Queued turn wanara keep failing to send. Ia still in queue — trai send ia again.',
    previewUnavailable: 'Preview sanda available',
    previewLabel: label => `Hera gunana ${label}`,
    couldNotPreview: label => `Sanda preview ${label}`,
    removeAttachment: label => `Kokia ${label}`,
    dictating: 'Diktei',
    preparingAudio: 'Audio e hadikaia',
    speakingResponse: 'Haere hereva',
    readingAloud: 'Duwahia boiboi',
    themeSuggestions: 'Desktop theme suggestion mga',
    noMatchingThemes: 'Sanda matching theme.',
    themeTryPre: 'Trai ',
    themeTryPost: '.',
    attachLabel: 'Hamatamaia',
    files: 'File mga…',
    folder: 'Folda…',
    images: 'Image mga…',
    pasteImage: 'Putim piksa',
    url: 'URL…',
    promptSnippets: 'Prompt snippet mga…',
    tipPre: 'Tits: taipim ',
    tipPost: ' to reference file mga inline.',
    snippetsTitle: 'Prompt snippet mga',
    snippetsDesc: 'Pick starter prompt to drop into composer.',
    dropFiles: 'Putim fail bilong atach',
    dropSession: 'Putim bilong linkim inina chat',
    snippets: {
      codeReview: {
        label: 'Kod riviu',
        description: 'Auditim inina senis long ol regresen, ol edge kes i lus, na ol test i no stap.',
        text: 'Plis riviu inina long ol bug, regresen, na ol test i no stap.'
      },
      implementationPlan: {
        label: 'Kara palani',
        description: 'Guna dala oi torea, kode oi dogo lasi, bena diff be tamona noho.',
        text: 'Bokoma kara palani kwikwik oi karaia, kode oi senis guna.'
      },
      explainThis: {
        label: 'Ina oi herevalaia',
        description: 'Seleksen kode be ede e karaia, oi herevalaia, bona fail badadia dekenai oi link.',
        text: 'Bokoma ina be ede e karaia oi herevalaia, bona fail badadia oi hadibaia.'
      }
    },
    promptLab: {
      title: 'Prompt lab',
      description: "Saka, lava topic, ia save'a prompts bilong you.",
      searchPlaceholder: 'Lava prompts',
      saved: 'Saved prompts',
      savedEmpty: 'Savaed prompts be sika',
      topicsTitle: 'Topics',
      showLess: 'Lava likitu',
      showMore: 'Lava moa',
      filterAll: 'Heda',
      filterCore: 'OpenAmer',
      filterOwn: 'Bilong au',
      empty: 'Sika prompt be lava',
      emptyHint: "Lava topic be sika ia klia'a search.",
      newPrompt: 'New prompt',
      newPromptTitle: 'Taituru',
      newPromptBody: 'Prompt teks be [placeholders]',
      savePrompt: 'Save prompt',
      cancelPrompt: 'Kansela',
      bookmark: 'Bookmark prompt',
      unsavePrompt: "Klia'a bookmark",
      removePrompt: 'Delete prompt',
      suggestedByCore: 'OpenAmer be suggest',
      createdByYou: 'You be create',
      insertHint: 'on a prompt inserts it into the composer',
      topics: {
        analyze: 'Analyze',
        ask: 'Keresere',
        assist: 'Helpim',
        followUp: 'Follow-up',
        code: 'Kod',
        create: 'Hadia',
        edit: 'Sere',
        learn: 'Learn',
        optimize: 'Optimize',
        personalize: 'Personalize',
        prepare: 'Prepare',
        troubleshoot: 'Troubleshoot'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Compare AI-assisted analysis with manual analysis for [purpose]: strengths, blind spots, and which method wins for which case.',
          title: 'Compare AI with manual analysis'
        },
        'compare-options': {
          body: 'List pros and cons of [Option A] and [Option B] for [project] against the same criteria, then recommend one with the reason.',
          title: 'Weigh options A and B'
        },
        'compare-history': {
          body: 'Compare how [projects or approaches] performed over [time range] and extract the lessons that still apply.',
          title: 'Compare past performance'
        },
        'summarize-differences': {
          body: 'Summarize the key differences between [tool 1] and [tool 2] for [use case] in a table: capability, cost, effort, risk.',
          title: 'Summarize tool differences'
        },
        'root-cause': {
          body: 'Analyze [symptom] and separate root cause from side effect. For each hypothesis name the check that would falsify it.',
          title: 'Separate cause from symptom'
        },
        'measure-claim': {
          body: 'My claim is [claim]. Define the exact measurement that would prove or disprove it, then run it and report the number.',
          title: 'Turn a claim into a measurement'
        },
        'clarify-scope': {
          body: 'Before you implement [task], ask me the five questions whose answers would most change the design.',
          title: 'Clarify before building'
        },
        'challenge-assumptions': {
          body: 'Lisia itaia be eguana plani ia hitoia be [area] longa. Markia aita be itaiia be true na aita be guess be.',
          title: 'Hidaia aita be hidden assumptions'
        },
        'whats-missing': {
          body: 'Aita be missing be [goal] be done? Name-ia gap longa evidence, tests, docs na error handling.',
          title: 'Aita be missing yet'
        },
        'decision-record': {
          body: 'Raita short decision record longa [decision]: context, options, choice, consequences, na aita be reverse-ia.',
          title: 'Raita decision record'
        },
        'second-opinion': {
          body: 'Act be skeptical reviewer longa [plan or code]. Aita be break first, na aita be cheapest guard?',
          title: 'Get second opinion'
        },
        'plan-my-day': {
          body: 'Sort open work longa project be impact na pick three aita be lau doa today, na reason longa aita.',
          title: 'Plan lau day'
        },
        'summarize-thread': {
          body: 'Summarize eguana conversation: decisions, open questions, na aita be happen next. Under 150 words.',
          title: 'Summarize eguana thread'
        },
        'draft-reply': {
          body: 'Draft reply longa [message] longa lau voice: short, factual, no filler. Name-ia one aita lau need yet.',
          title: 'Draft reply'
        },
        checklist: {
          body: 'Turn [goal] be ordered checklist with verification step longa item, na aita be mark done with evidence.',
          title: 'Turn eguana be checklist'
        },
        'meeting-notes': {
          body: 'Turn eguana notes be action items with owner na next step, na lisia aita be undecided yet.',
          title: 'Notes be actions'
        },
        'resume-work': {
          body: 'Read current state longa project na tell lau exactly aita be stop, aita be verified, na one next step.',
          title: 'Resume aita be stop'
        },
        'find-open-todos': {
          body: 'Search project longa TODO, FIXME na half-finished code, na rank-ia by risk.',
          title: 'Find open ends'
        },
        'recap-session': {
          body: 'Recap last session longa [topic]: aita be change longa disk, aita be claim only, na aita be need proof.',
          title: 'Recap last session'
        },
        'catch-up-changes': {
          body: 'Show lau aita be change longa repo since [date or commit] na separate behaviour changes from refactors na formatting.',
          title: 'Change namuna iaia'
        },
        'restore-context': {
          body: 'Repo na nota ituna ena [task] context namuna iaia: itaia itaia, test namuna, na eona eguana ia vara.',
          title: 'Context namuna namuna iaia'
        },
        'code-review': {
          body: 'Change namuna iaia regression, edge case na test namuna iaia. Report namuna severity, file na line ituna.',
          title: 'Code review'
        },
        'implementation-plan': {
          body: 'Code namuna iaia implementation plan namuna: file, change order, risk, na verify namuna.',
          title: 'Implementation plan'
        },
        'explain-this': {
          body: 'Itaia eona iaia na file namuna: entry point, data flow, na eona ia vara.',
          title: 'Code namuna explain namuna'
        },
        'write-tests': {
          body: 'Test namuna iaia, one fail namuna fix namuna. Run namuna na output namuna iaia.',
          title: 'Test namuna write namuna'
        },
        'find-bug': {
          body: 'Itaia ahuna [symptom] ia vara. One hypothesis namuna, prove namuna, na code namuna change namuna.',
          title: 'Bug namuna find namuna'
        },
        'tighten-diff': {
          body: 'Change namuna small diff namuna. List namuna eona ia vara.',
          title: 'Diff namuna small namuna'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, test na docs. File namuna name namuna iaia.',
          title: 'Feature scaffold namuna'
        },
        'write-readme': {
          body: 'README namuna write namuna: itaia itaia, run namuna, verify namuna, na limit namuna.',
          title: 'README write namuna'
        },
        'api-endpoint': {
          body: 'Endpoint namuna [resource] ituna: route, validation, error na test namuna. Pattern namuna follow namuna.',
          title: 'Endpoint add namuna'
        },
        'ui-component': {
          body: 'Build [component] primitive namuna: loading, empty, error na full state, na keyboard access.',
          title: 'UI component build namuna'
        },
        'sample-data': {
          body: 'Sample data namuna [entity] ituna: 20 rows edge case namuna.',
          title: 'Sample data generate namuna'
        },
        'rename-across': {
          body: 'Rename [old name] to [new name] everywhere it is used, including tests, docs and config. Show the list before editing.',
          title: 'Rename across the codebase'
        },
        'extract-function': {
          body: 'Extract [block] into a named function with a test. Keep behaviour identical and say why the name is right.',
          title: 'Extract a function'
        },
        'migrate-api': {
          body: 'Migrate [call site] to [new API]. List every behaviour difference and cover each one with a test.',
          title: 'Migrate to the new API'
        },
        'update-deps': {
          body: 'Update [dependency] to the newest compatible version, run the checks, and report what broke with the diff that fixed it.',
          title: 'Update dependencies'
        },
        'format-pass': {
          body: 'Run the formatter on [path] as a separate commit so the next real change is readable. Prove the diff is formatting only.',
          title: 'Formatter-only pass'
        },
        'tour-codebase': {
          body: 'Give me a reading tour of this codebase: the five files that explain most of it, in the right order, with one sentence each.',
          title: 'Tour the codebase'
        },
        'teach-concept': {
          body: 'Teach me [concept] starting from what I already know about [related thing], with one worked example and one trap.',
          title: 'Teach me the concept'
        },
        'trace-dataflow': {
          body: 'Trace [value] from where it enters the system to where it is stored and rendered. Name each hop by file and function.',
          title: 'Trace the data flow'
        },
        'quiz-me': {
          body: 'Quiz me on [topic] with five questions that get harder, then explain the ones I miss.',
          title: 'Quiz me'
        },
        'reading-list': {
          body: 'Give me a short reading list on [topic]: primary sources first, for each one what it answers and what it does not.',
          title: 'Curate a reading list'
        },
        'profile-hotpath': {
          body: 'Profile [path or function] and name the top three costs with numbers. Change nothing until the measurement is repeated.',
          title: 'Profile the hot path'
        },
        'reduce-tokens': {
          body: 'Cut the token cost of [prompt or request] by half without losing the parts that change the answer. Show the before and after.',
          title: 'Reduce token cost'
        },
        'cache-plan': {
          body: 'Design the cache for [call]: key, invalidation, staleness risk and the test that proves a stale read cannot happen.',
          title: 'Cache itatana'
        },
        'query-tuning': {
          body: 'Meika [query] moa moa be plan be itatana. Plan be itatana be, itatana be be stop.',
          title: 'Query tune meika'
        },
        'bundle-size': {
          body: 'Explain [bundle] be [size] grow be, remove it be behavior be itatana. Size difference itatana.',
          title: 'Bundle shrink meika'
        },
        'set-tone': {
          body: 'Now on [tone, e.g. blunt and short] be answer. Code be commits be English.',
          title: 'Tone set meika'
        },
        'set-format': {
          body: 'Result first be answer, then three lines. Preamble be summary be no.',
          title: 'Answer format set meika'
        },
        'define-boundaries': {
          body: 'Project rules remember: always [do this], never [do that]. No ask, apply.',
          title: 'Do be do not define meika'
        },
        'remember-context': {
          body: 'Durable context store: [fact]. Future sessions use, no ask.',
          title: 'Context remember meika'
        },
        'explain-my-style': {
          body: 'Last messages read be working style five points itatana, then change itatana.',
          title: 'Style read meika'
        },
        'release-checklist': {
          body: 'Release checklist write [version]: verify, ship, announce, rollback trigger.',
          title: 'Release checklist'
        },
        'migration-plan': {
          body: 'Migration plan write [change]: steps order, safe run twice, verify stage.',
          title: 'Migration plan'
        },
        'test-plan': {
          body: 'Test plan write [feature]: cases, one test, first write.',
          title: 'Test plan'
        },
        'risk-register': {
          body: 'Risks list [plan] be likelihood, impact, early signal.',
          title: 'Risk register'
        },
        'rollback-plan': {
          body: 'Rollback plan write [change]: steps back, data preserve, prove rollback.',
          title: 'Rollback plan'
        },
        'debug-repro': {
          body: 'Tang i smallest reproduction bilong [bug] na tingim i fail. No fix bifo i repro i reliable.',
          title: 'Tang i reproduction'
        },
        'read-stacktrace': {
          body: 'Read stack trace, name first frame bilong us, na tingim state code i i.',
          title: 'Read stack trace'
        },
        'flaky-test': {
          body: 'Find out why [test] i flaky: timing, shared state, or environment? Report evidence, then fix cause.',
          title: 'Tame flaky test'
        },
        'env-diff': {
          body: 'Compare environment bilong [thing] i wok, na environment i fail: versions, paths, env vars, permissions.',
          title: 'Compare environments'
        },
        'recover-state': {
          body: 'State i broken: [symptom]. Determine still intact, back up, then repair with one verifiable step at a time.',
          title: 'Recover broken state'
        }
      }
    }
  },
  statusStack: {
    agents: 'Kara taudia',
    background: count => `${count} Duria`,
    subagents: count => `${count} Kara tauna maragi${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Kara ${done}/${total}`,
    running: 'E karaia noho',
    stop: 'Doko',
    dismiss: 'Kwalia',
    exit: code => `Raka ${code}`,
    coding: {
      title: 'Gaukara au',
      noBranch: 'Bren lasi',
      detached: 'Kabua lasi',
      clean: 'Klin',
      changed: count => `${count} senis`,
      ahead: count => `${count} guna`,
      behind: count => `${count} muri`,
      review: 'Itaia',
      close: 'Koua',
      openChanges: 'Kehoa Senis',
      openFile: 'Kehoa Fail',
      stage: 'Orea',
      unstage: 'Orea lasi',
      stageAll: 'Orea ibounai',
      viewAsTree: 'Itaia au bamona',
      viewAsList: 'Itaia lisiti bamona',
      revert: 'Haloua',
      revertAll: 'Haloua ibounai',
      revertConfirm:
        'Botaia lasi ina fail ena haidau-gaudia bona haloua ia kominiti helagana dekenai? Ina be lasi do hanamoa lou.',
      revertAllConfirm:
        'Botaia lasi haidau-gaudia ibounai bona haloua fail-gaudia kominiti helagana dekenai? Ina be lasi do hanamoa lou.',
      staged: 'Orea vadaeni',
      noChanges: 'Haidau ta lasi',
      notRepo: 'Git repository be nao',
      noDiff: 'Diff be nao',
      scopeUncommitted: 'Komit lasi',
      scopeBranch: 'Rara',
      scopeLastTurn: 'Taun gabena',
      commit: 'Hama',
      commitAndPush: 'Hama na Avo',
      commitPlaceholder: 'Message (⌘↵ commit HeLa)',
      generateCommitMessage: 'Commit message hadamu',
      stopGenerating: 'Stop hadamu',
      createPr: 'Hamoa PR',
      openPr: 'Hama PR',
      ghMissing: 'GitHub CLI (gh) install HeLa sign in HeLa PR open HeLa',
      agentShip: 'OpenAmer PR open HeLa ask HeLa',
      agentShipPrompt:
        'Current changes review HeLa, conventional-commit message clear HeLa commit HeLa, branch push HeLa, pull request open HeLa.',
      newBranch: 'Branch foou',
      branchOffFrom: base => `Branch foou husi ${base}`,
      switchTo: branch => `Lau ${branch} lau`,
      switchFailed: branch => `Switch to ${branch} be nao`,
      worktrees: 'Pahi'
    }
  },
  updates: {
    stages: {
      idle: 'Ready be HeLa…',
      prepare: 'Ready be HeLa…',
      fetch: 'Download be ia…',
      pull: 'Lau be ia…',
      pydeps: 'Finishing be ia…',
      update: 'OpenAmer update be ia…',
      rebuild: 'Desktop app rebuild be ia…',
      restart: 'OpenAmer restart be ia…',
      done: 'Update be finish',
      manual: 'Hanai emu kompiuta hereva gabuna amo',
      guiSkew: 'Hanai kompiuta papa gaukara',
      error: 'Hanai e doko'
    },
    checking: 'Hanai e tahutahu…',
    checkFailedTitle: 'Hanai e itaia diba lasi',
    tryAgain: 'Tore lou',
    notAvailableTitle: 'Hanai lasi',
    unsupportedMessage: 'OpenAmer ena toana ina ese gaukara lalonai amo ia sibona ia hanai diba lasi.',
    connectionRetry: 'Emu Internet idoina itaia bona tore lou.',
    latestBody: 'Oi toana matamata gaukaralaia noho.',
    latestBodyBackend: 'Gaukara gabuna be toana matamata gaukaralaia noho.',
    allSetTitle: 'Oi hegaegae',
    availableTitle: 'Nua update i gat',
    availableBody: 'Nua versun OpenAmer i ready long install.',
    availableTitleBackend: 'Backend update i gat',
    availableBodyBackend: 'Nua versun bilong backend OpenAmer i ready long install.',
    availableBodyNoChangelog: 'Nua versun i ready. Release notes i no gat long dispela install type.',
    updateNow: 'Update naun',
    maybeLater: 'Mekim later',
    moreChanges: count => `+ ${count} plis change${count === 1 ? '' : 's'} i included.`,
    manualTitle: 'Update long terminal bilong yu',
    manualBody:
      'Yu install OpenAmer long command line, so updates i run long dispela too. Paste dispela long terminal bilong yu:',
    manualPickedUp: 'OpenAmer i pick up nua versun next time yu launch i.',
    guiSkewTitle: 'Update desktop app',
    guiSkewBody:
      'Backend ihauraia, toea desktop app paketi lasi troka. Atualiza ka instala fali OpenAmer desktop app (AppImage / .deb / .rpm) atu hanesan ho backend.',
    copy: 'Kopia',
    copied: 'Kopia ona',
    done: 'Hotu',
    applyingBody:
      'OpenAmer updater sei lao iha janela rasik no loke OpenAmer fali automaticamente bainhira hotu. Favor la loke OpenAmer rasik bainhira nia atualiza hela.',
    applyingBodyBackend:
      'Remote backend atualiza hela no sei hahú fali. OpenAmer sei liga fali automaticamente bainhira nia fila mai.',
    applyingClose: 'Janela ida-ne’e sei taka bainhira atualizasaun lao, depois OpenAmer sei loke fali mesak.',
    errorTitle: 'Atualizasaun la hotu',
    errorBody: 'La susar — laiha buat ida mak lakon. Ita bele koko fali agora.',
    notNow: 'La’ós agora',
    applyStatus: {
      preparing: 'Atualiza backend…',
      pulling: 'Backend atualiza hela…',
      restarting: 'Bekend be e kirapa lou noho, update baine load totona…',
      notAvailable: 'Update be inai bekend totona lasi.',
      failed: 'Bekend update be e dika.',
      noReturn: 'Bekend be lasi e giroa mai online. Update be reva lasi e oresti — bekend host ba itaia.'
    },
    appErrors: {
      updateLocked:
        'Update be e haorea: OpenAmer window ma ta o terminal openamer e gaukara noho be inai install e kehoa noho. Ba dobi bona ba dabu lou.',
      updateFailed: 'Update be lasi e oresti. Lalohadai basine — gau ta lasi e boio. Hari oi diba ba dabu lou.'
    }
  },
  install: {
    stageStates: {
      pending: 'E tari noho',
      running: 'E install noho',
      succeeded: 'Vadaeni',
      skipped: 'E rakatania',
      failed: 'E dika'
    },
    oneTimeTitle: 'OpenAmer be nega tamona install baine karaia.',
    unsupportedDesc: platform =>
      `Matai instalasi tuari haraga gaukara ${platform} ai. Terminal open eamu, kone baigea gaukara, emu app ena murimuri doho. Murimuri lau-lau ai, emu namona gaukara ena namona e atoa lasi.`,
    installCommand: 'Instalasi gaukara',
    copyCommand: 'Gaukara kopi e karaia',
    viewDocs: 'Instalasi pepa lalaua e itaia',
    installTo: 'Toi instalasi',
    retryAfterRun: 'Lau e karaia -- haida herea',
    setupChoiceTitle: 'OpenAmer Desktop e atoa',
    setupChoiceDesc:
      'Emu app e OpenAmer gateway be ida e hadibaia, gaukara e karaia gunana, a OpenAmer e kompiuta ida e atoa.',
    connectExistingTitle: 'OpenAmer gaukara gunana ida e hadibaia',
    connectExistingShort: 'Hanaia be ia',
    connectExistingDesc:
      'Hanaia remote backend be session token ia browser sign-in pinaia. Local install be itaia itaia.',
    installLocalTitle: 'Install OpenAmer local',
    installLocalDesc: 'Download OpenAmer, create Python environment, be run backend iha ina computer.',
    localStartUnavailable: 'Local installation be itaia itaia. Restart OpenAmer Desktop be try again.',
    remoteSetupTitle: 'Hanaia existing OpenAmer',
    remoteSetupDesc: 'Write gateway URL. OpenAmer Desktop be detect token ia browser sign-in.',
    remoteUrlTitle: 'Iduara URL',
    remoteUrlDesc: 'Use base URL OpenAmer gateway, include https:// be remote.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Gateway authentication e lau...',
    probeError: 'OpenAmer gateway be itaia itaia.',
    identityProvider: 'emu ideniti provaita',
    authTitle: 'Autentikesen',
    authNeedsOauth: provider => `Inai getwei testa karadia guna, ${provider} ida sign in.`,
    authSignedIn: 'Burausa sign-in e ore.',
    connected: 'E hokeda',
    signIn: 'Sain in',
    signInWith: provider => `${provider} ida sign in`,
    enterUrlFirst: 'Guna getwei URL do hano.',
    signInIncomplete: 'Autentikesen e ore guna, sign-in windo e koua.',
    tokenTitle: 'Sesen token',
    tokenDesc: 'Remot getwei .env fail ai sesen token pate.',
    pasteSessionToken: 'Sesen token pate',
    incompleteSignInTest: 'Vareai guna, oi do o totona inai OAuth-gated dala.',
    incompleteTokenTest: 'Vareai hebou token guna, oi do o totona inai dala.',
    testConnection: 'Totonai hetaha',
    testSucceeded: (baseUrl, version) => `O hetaha vadaeni ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Atai bona o hetaha lou',
    backToSetup: 'Lou',
    failedTitle: 'Installation vadaeni lasi.',
    settingUpTitle: 'OpenAmer Agent e atoa.',
    finishingTitle: 'E doko vadaeni.',
    failedDesc:
      'Install step ta vadaeni lasi. Windows dekenai, inai be do o vara bema ma ta OpenAmer CLI eiava desktop instance e rara. O hakaia OpenAmer instance ibounai e rara, bena o totona lou. O itaia hereva ibounai henunai eiava desktop log dekenai.',
    activeDesc:
      'Inai be setup ta huana. OpenAmer installer e koua dependency bona e atoa oi emu machine. Gabeai launch ibounai do o hakaia inai step.',
    progress: (completed, total) => `${completed} dekenai ${total} step vadaeni`,
    currentStage: stage => ` -- hari: ${stage}`,
    fetchingManifest: 'Instola ena manifest e abia noho...',
    error: 'Dika',
    hideOutput: 'Instola ena hereva hunia',
    showOutput: 'Instola ena hereva hahedinaraia',
    lines: count => `${count} lain${count === 1 ? '' : 's'}`,
    noOutput: 'Hari hereva lasi.',
    cancelling: 'E hadoko noho...',
    cancelInstall: 'Instola hadoko',
    transcriptSaved: 'Transkrip ibounai e seivi vadaeni dekenai',
    copiedOutput: 'E kopi vadaeni!',
    copyOutput: 'Kopi hereva',
    reloadRetry: 'Load lou, bena tau lou'
  },
  onboarding: {
    headerTitle: 'Oi setim OpenAmer Agent',
    headerDesc: 'Konek model ia henia ta, bena oi herevahereva. Abi hidi momo be klik tamona.',
    preparingInstall: 'OpenAmer be install ia doko. Inai be negana gunana dekenai minit tamona lalonai idia karaia.',
    starting: 'OpenAmer idia hamatama…',
    lookingUpProviders: 'Model ia henia idia tahua...',
    collapse: 'Koua',
    otherProviders: 'Model ia henia ma haida',
    haveApiKey: 'Lau dekenai API key ta ia noho',
    chooseLater: 'Lau do lau abi hidi model ia henia ta gabeai',
    recommended: 'Namona',
    connected: 'Konek vadaeni',
    featuredPitch: 'Subskripsen ta, 300+ modelo namo herea — OpenAmer ia goeva dalana e hariava',
    fireworksPitch: 'Model API direkt — Fireworks ia atoa modelo namo herea',
    openRouterPitch: 'Ki ta, handet modelo — default aukina',
    apiKeyOptions: {
      fireworks: {
        short: 'model API direkt',
        description: 'Diret akses Fireworks AI ia atoa modelo'
      },
      openrouter: {
        short: 'ki ta, modelo momo',
        description: 'Ki ta henunai handet modelo ia atoa. Default namo instal matamata totona.'
      },
      openai: {
        short: 'GPT klasi modelo',
        description: 'Diret akses OpenAI modelo'
      },
      gemini: {
        short: 'Gemini modelo',
        description: 'Diret akses Google Gemini modelo'
      },
      xai: {
        short: 'Grok modelo',
        description: 'xAI Grok model edia dala maorona.'
      },
      local: {
        short: 'sibona e hositia',
        description:
          'OpenAmer oi hakaudia local eiava sibona e hositia OpenAI-compatible endpoint (vLLM, llama.cpp, Ollama, ma haida) dekenai.'
      }
    },
    backToSignIn: 'Sign in dekenai lou',
    getKey: 'Key ta abia',
    replaceCurrent: 'Hari inai value toa',
    pasteApiKey: 'API key paste',
    localApiKeyPlaceholder: 'API key (optional — emu endpoint ese key ta e ura negana dekenai mo)',
    couldNotSave: 'Credential se diba rua.',
    connecting: 'E connect noho',
    update: 'Habadailaia',
    flowSubtitles: {
      pkce: 'Emu browser e keia sign in totona, bena iniseni dekenai e lao.',
      device_code: 'Eharoroma pajina ida verifikasaun iha ita-nia navegador — OpenAmer liga an rasik',
      external: 'Halo tama dala ida deit iha terminal, depois fila mai atu koalia'
    },
    startingSignIn: provider => `Hahu prosesu tama ba ${provider}...`,
    verifyingCode: provider => `Verifika ita-nia kódigu ho ${provider}...`,
    connectedProvider: provider => `${provider} liga ona`,
    connectedPicking: provider => `${provider} liga ona. Hili hela modelu padraun...`,
    signInFailed: 'La konsege tama. Koko fali.',
    pickDifferentProvider: "Hili fornese-na'in seluk",
    signInWith: provider => `Tama ho ${provider}`,
    openedBrowser: provider => `Ami loke ona ${provider} iha ita-nia navegador.`,
    authorizeThere: "Autoriza OpenAmer iha ne'ebá.",
    copyAuthCode: 'Kopia kódigu autorizasaun no tau iha okos.',
    pasteAuthCode: 'Paste authorization kod',
    reopenAuthPage: 'Re-open authorization peji',
    autoBrowser: provider =>
      `Mitaia ${provider} long browser bilu. Authorize OpenAmer long olia na yu connect automatic — lau copy ia paste`,
    reopenSignInPage: 'Re-open sign-in peji',
    waitingAuthorize: 'Waiti long yu authorize...',
    externalPending: provider =>
      `${provider} sign in long olia CLI. Run this command long terminal, na kam bek na pili "Lau sign in pinisi":`,
    signedIn: 'Lau sign in pinisi',
    deviceCodeOpened: provider => `Mitaia ${provider} long browser bilu. Put this kod long olia:`,
    reopenVerification: 'Re-open verification peji',
    copy: 'Kopi',
    defaultModel: 'Tumu modeli',
    freeTier: 'Fri tia',
    pro: 'Diba tauna',
    free: 'Davana',
    price: (input, output) => `${input} lalonai / ${output} muridiai Mtok ta ta`,
    change: 'Haidaua',
    startChatting: 'Hamatamaia',
    docs: provider => `${provider} dokumeni`
  },
  modelPicker: {
    title: 'Model haidaua',
    current: 'hari:',
    unknown: '(lasi dibaia)',
    search: 'Sibona provider bona model...',
    noModels: 'Model ta lasi.',
    addProvider: 'Provider ada',
    loadFailed: 'Model e load lasi',
    noAuthenticatedProviders: 'Provider e autentiket lasi.',
    pro: 'Puro',
    proNeedsSubscription: 'Model Pro be OpenAmer subscription davana e gadia.',
    free: 'Dohore',
    freeTier: 'Dohore tier',
    priceTitle: 'Input / Output davana token milioni ta ta',
    wasPrice: 'guna'
  },
  modelVisibility: {
    title: 'Model',
    search: 'Model davaria',
    noAuthenticatedProviders: 'Provider e autentiket lasi.',
    addProvider: 'Provider ba hadanu…'
  },
  shell: {
    windowControls: 'Matadia biagudia',
    paneControls: 'Pane biagudia',
    appControls: 'Aplikisen biagudia',
    modelMenu: {
      search: 'Model tahoa',
      noModels: 'Model ta se davaria',
      editModels: 'Model haidaua…',
      refreshModels: 'Model havaraia',
      fast: 'Haraka'
    },
    modelOptions: {
      noOptions: 'Ina model ena opsen ta lasi',
      options: 'Opsen',
      thinking: 'Laloa',
      fast: 'Haraka',
      effort: 'Siahu',
      minimal: 'Maragi',
      low: 'Diho',
      medium: 'Huanai',
      high: 'Daekau',
      xhigh: 'Daekau Herea',
      max: 'Bada Herea',
      ultra: 'Siahu Herea',
      updateFailed: 'Model opisen apdet se vara',
      fastFailed: 'Haraka mod apdet se vara'
    },
    gatewayMenu: {
      gateway: 'Dava',
      connected: 'Hedini',
      connecting: 'E hokahoka',
      offline: 'Hokahoka lasi',
      inferenceReady: 'Inferens bakabaka',
      inferenceNotReady: 'Inferens bakabaka lasi',
      checkingInference: 'E tahua inferens',
      disconnected: 'Se hokahoka',
      openSystem: 'Kehoa sistem panel',
      connection: label => `Hokahoka: ${label}`,
      recentActivity: 'Kara harihari',
      viewAllLogs: 'Itaia log ibouna →',
      messagingPlatforms: 'Platform mesen'
    },
    approvalMode: {
      title: 'Apruval mod',
      ariaLabel: mode => `Heabi dala: ${mode}`,
      manual: 'Ima',
      manualDescription: 'Noi guna kara heabi dekenai',
      smart: 'Aonega',
      smartDescription: 'Sibona laloa kara bona noi nega dekenai',
      off: 'Lasi',
      offDescription: 'Gaukara heabi noi lasi'
    },
    statusbar: {
      unknown: 'Diba lasi',
      restart: 'Matama lou',
      update: 'Matamataia',
      updateInProgress: 'Matamataia noho',
      commitsBehind: (count, branch) => `${count} komit${count === 1 ? '' : 's'} murinai ${branch}`,
      desktopVersion: version => `OpenAmer Desitopu v${version}`,
      backendVersion: version => `Beken v${version}`,
      clientLabel: version => `Klaien v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Remot: ${host}`,
      connectionCloud: host => `Klaud: ${host}`,
      connectionCloudTooltip: host => `OpenAmer Cloud longa ${host} itai-itai · kiki namuna manage`,
      connectionSshTooltip: host => `SSH longa ${host} itai-itai · kiki namuna manage`,
      connectionRemoteTooltip: host => `Remote backend ${host} itai-itai · kiki namuna manage`,
      backendLabel: version => `beken v${version}`,
      commit: sha => `komiti ${sha}`,
      branch: branch => `beranisi ${branch}`,
      closeCommandCenter: 'Tapa Command Center',
      openCommandCenter: 'Hua Command Center',
      showTerminal: 'Terminal haua',
      hideTerminal: 'Terminal hida',
      gateway: 'Dava',
      gatewayReady: 'Redii',
      gatewayNeedsSetup: 'setup be kiki',
      gatewayChecking: 'Sikene',
      gatewayConnecting: 'Konekte',
      gatewayOffline: 'Oflain',
      gatewayRestarting: 'Restati…',
      gatewayTitle: 'OpenAmer inferens geiti stetas',
      agents: 'Kara taudia',
      closeAgents: 'Tapa agents',
      openAgents: 'Hua agents',
      subagents: count => `${count} hapagen${count === 1 ? '' : 's'}`,
      failed: count => `${count} e kerere`,
      running: count => `${count} e rakatana`,
      cron: 'Nega',
      openCron: 'Hua cron jobs',
      webhooks: 'Webhook',
      openWebhooks: 'Hua webhooks',
      starmap: 'Memori Graf',
      openStarmap: 'Hua memory graph',
      turnRunning: 'Ran',
      currentTurnElapsed: 'Karent tan elapes',
      contextUsage: 'Kontekst yus',
      contextUsagePanel: {
        categories: {
          conversation: 'Herevahereva',
          mcp: 'MCP',
          memory: 'Laloa',
          rules: 'Rul',
          skills: 'Diba',
          subagent_definitions: 'Sab-ejen definisen',
          system_prompt: 'Sistem prompt',
          tool_definitions: 'Tul definisen'
        },
        empty: 'Context data be sanda',
        loading: 'Loding brokdaun…',
        percentFull: percent => `${percent}% Honu`,
        title: 'Kontekst Yus',
        tokenSummary: (used, max) => `${used} / ${max} Token`
      },
      openContextUsage: 'Hua context usage breakdown',
      session: 'Sesen',
      runtimeSessionElapsed: 'Rantaim sesen elapes',
      yoloOn: 'YOLO on — dangerous commands be auto-approve. Kiki namuna tapa. Shift+click namuna toggle global.',
      yoloOff: 'YOLO off — kiki namuna auto-approve dangerous commands. Shift+click namuna toggle global.',
      modelNone: 'sanda',
      noModel: 'Nogat model',
      switchModel: 'Swith model',
      openModelPicker: 'Hua model picker',
      modelPinned: 'you pin; new chats be use this, Settings default be sanda',
      modelTitle: (provider, model) => `Modol · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    }
  },
  rightSidebar: {
    aria: 'Rait saibaba',
    panelsAria: 'Rait saibaba panel',
    files: 'Fail sistem',
    terminal: 'Kompiuta dokona',
    noFolderSelected: 'Sanda folder select',
    changeCwdTitle: 'Senj woking direktori',
    remotePickerTitle: 'Chus remot foda',
    remotePickerDescription: 'Browse folders longa connected backend.',
    remotePickerSelect: 'Abia folder',
    folderTip: cwd => `${cwd} — Kiliki ba haidau folder`,
    openFolder: 'Kehoa folda',
    refreshTree: 'Hanamoa au',
    collapseAll: 'Kumua folda ibounai',
    previewUnavailable: 'Preview lasi',
    couldNotPreview: path => `Lasi diba preview ${path}`,
    noProjectTitle: 'Projek lasi',
    noProjectBody: 'Kehoa projek ta, ena fail ba itaia bona senis ba itaia.',
    noProjectOpen: 'Projek kehoa lasi',
    noDiffs: 'Dif lasi',
    unreadableTitle: 'Lasi duahia',
    unreadableBody: error => `Lasi diba duahia ina folda (${error}).`,
    emptyTitle: 'Kava',
    emptyBody: 'Ina folda be kava.',
    treeErrorTitle: 'Fail au dika',
    treeErrorBody: 'Fail au be ina folda ena hahedinaraia lalonai dika.',
    tryAgain: 'Hadu lou',
    loadingTree: 'Fail au e loadia noho',
    loadingFiles: 'Fail e loadia noho',
    terminalHide: 'Terminal hidia',
    terminalsAria: 'Terminal',
    terminalNew: 'Terminal matamata',
    terminalCloseOthers: 'Koua ma haida',
    terminalCloseAll: 'Koua ibounai',
    addToChat: 'Chat dekenai haboua'
  },
  preview: {
    tab: 'Itaia guna',
    closeTab: label => `Koua ${label}`,
    closeOthers: 'Koua ma haida',
    closeToRight: 'Koua idiba kahana',
    closeAll: 'Koua ibounai',
    closePane: 'Koua itaia guna pane',
    loading: 'Itaia guna e huaia',
    unavailable: 'Itaia guna se mia',
    opening: 'E kehoa...',
    hide: 'Hunia',
    openPreview: 'Kehoa itaia guna',
    openInBrowser: 'Kehoa browser lalonai',
    linkHint: 'Lahia ⌘/Ctrl-klik longa paragrafu hareke nian',
    sourceLineTitle: 'Klik atu hili · shift-klik atu aumenta · arrasta ba kompozitór',
    source: 'HUNAN',
    renderedPreview: 'PRÉVIA',
    diff: 'DIFERENSA',
    unknownSize: 'tamanhu la hatene',
    binaryTitle: 'Nee hanesan arkivu bináriu',
    binaryBody: label => `Haree ${label} bele hatudu testu ne’ebé labele lee.`,
    largeTitle: 'Arkivu ida nee boot',
    largeBody: (label, size) => `${label} mak ${size}. OpenAmer sei hatudu de’it KB 512 dahuluk.`,
    previewAnyway: 'Haree nafatin',
    truncated: 'Hatudu KB 512 dahuluk.',
    noInlineTitle: 'Lau idia i ruma',
    noInlineBody: mimeType => `${mimeType || 'This file type'} bele hela tuir hanesan kontestu.`,
    edit: 'Hadia',
    editing: 'Hadia hela',
    unsavedChanges: 'Mudansa seidauk rai',
    saveFailed: message => `La bele rai: ${message}`,
    diskChangedTitle: 'Arkivu muda iha disk',
    diskChangedBody:
      "Arkivu ida-ne'e muda desde ita loke. Hakerek fali ho ita-nia versaun, ka soe mudansa sira no lori fali?",
    overwrite: 'Hakerek fali',
    discardReload: 'Soe no lori fali',
    console: {
      deselect: 'Hili sai entrada',
      select: 'Hili entrada',
      copyFailed: 'Dia diba kopi console output',
      copyEntry: 'Kopi ina entri',
      sendEntry: 'Sia ina entri chat-ai',
      messages: count => `${count} console hereva`,
      resize: 'Habadaia itaia guna console',
      title: 'Itaia guna Console',
      selected: count => `${count} e filia`,
      sendToChat: 'Sia chat-ai',
      copySelected: 'Kopi e filia gauna clipboard-ai',
      copyAll: 'Kopi ibounai clipboard-ai',
      copy: 'Kopi',
      clear: 'Horeia',
      empty: 'Console message be lau ia.',
      promptHeader: 'Preview console ita:',
      sentTitle: 'Chat la ia',
      sentMessage: count => `${count} log entr${count === 1 ? 'y' : 'ies'} composer la ia`
    },
    web: {
      appFailedToBoot: 'Preview app boot lau ia',
      serverNotFound: 'Server lau ia',
      failedToLoad: 'Preview load lau ia',
      tryAgain: 'Haretaia moa',
      restarting: 'OpenAmer restartia hari...',
      askRestart: 'OpenAmer la server restartia',
      lookingRestart: taskId => `OpenAmer preview server restartia be ita hari (${taskId})`,
      restartingTitle: 'Preview server restartia hari',
      restartingMessage: 'OpenAmer elau ia gwau-gwau be. Preview console ita be progress ita.',
      startRestartFailed: message => `Server restart lau starti lau: ${message}`,
      restartFailed: 'Server restart lau kamai',
      hideConsole: 'Preview console hidi',
      showConsole: 'Preview console showi',
      hideDevTools: 'Preview DevTools hidi',
      openDevTools: 'Preview DevTools openi',
      finishedRestarting: message => `OpenAmer preview server restarti finishi ${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Server restart lau kamai: ${message}`,
      unknownError: 'error lau knowni',
      restartedTitle: 'Preview server restarti',
      reloadingNow: 'Preview reloading ia.',
      restartFailedTitle: 'Itaia guna hamata lou se vara',
      restartFailedMessage: 'OpenAmer na server hamata lou seia.',
      stillWorking:
        'OpenAmer na ḡaukarava noho, to hamata lou ena result na lasi. Server command na foreground ai e ḡaukarava diba.',
      workspaceReloading: 'Workspace na idau, itaia guna e load lou',
      fileChanged: url => `File na idau, itaia guna e load lou: ${url}`,
      filesChanged: (count, url) => `${count} file idau, itaia guna e load lou: ${url}`,
      watchFailed: message => `Itaia guna file na se itaia diba: ${message}`,
      moduleMimeDescription:
        'Module script idia dekenai MIME type kerere danu idia henia. Inai ena anina be static file server ese Vite/React app ia henia, project dev server ena gabu ai.',
      loadFailedConsole: (code, message) => `Load na boio${code ? ` (${code})` : ''}: ${message}`,
      unreachableDescription: 'Itaia guna page na se kovia diba.',
      openTarget: url => `Kehoa ${url}`,
      fallbackTitle: 'Itaia guna'
    }
  },
  zones: {
    showHeader: 'Hamoa hetu',
    hideHeader: 'Rumaia hetu',
    minimize: 'Hamanai',
    restore: 'Hagari',
    closeRunningTitle: 'Tauhia tab nekeneke?',
    closeRunningBody:
      'Hiri nekeneke (e aniani i lau input). E amoia tab ena — e badinaia progress na session, e diba ia e hamauri lou mai sidebar.',
    closeRunningConfirm: 'Amoia tab',
    closeOthers: 'Amoia tab ese',
    closeToRight: 'Amoia tab iena badina',
    closeAll: 'Amoia ibounai',
    newSessionTab: 'Tab session matamata',
    split: dir => `Hahani ${dir}`,
    move: dir => `Lau ${dir}`,
    dirUp: 'upu',
    dirDown: '라우',
    dirLeft: 'hata',
    dirRight: 'ata',
    pluginDisabled: pluginId => `Plugin "${pluginId}" i no longer work`,
    pluginDisabledBody: 'Settings → Plugins la go ia re-enable ia namo pane i kam bek.',
    missingPane: paneId => `pane i no save: ${paneId}`,
    editTitle: 'Lautu',
    editHint: 'Layout ta pili, ia pane lau zone ia zone la. Zone ta right-click namo split.',
    reset: 'Mata-mata',
    templates: 'Templet',
    custom: 'Kara',
    newGridLayout: 'Nupela grid lautu',
    saveCurrentAs: 'Sare naia lautu olsem templet',
    nameLayoutPlaceholder: 'Nem ia lautu…',
    deletePreset: name => `Delit ${name}`,
    zoneEditorTitle: 'Zon edita',
    editorHintPre: 'Kilik to split · ',
    editorHintPost: ' fulap lai · drai go zon i go join · drai shea edji i go saiz',
    templateColumns: 'Kolom',
    templateRows: 'Ro',
    templateGrid: 'Palanaiya',
    templatePriority: 'Praitioriti',
    zoneTag: index => `zona ${index}`,
    mergeZones: count => `Join ${count} zon`,
    customZoneName: count => `Kastom ${count}-zon`,
    layoutNamePlaceholder: fallback => `Lautu nem (${fallback})`,
    saveApply: 'Sare & aplai',
    notExpressible: 'dispela lautu i lok (pinwil) — no inap tok olsem nesti split yet',
    zoneCount: count => `${count} kahana`
  },
  menu: {
    file: 'Faila',
    view: 'Viu',
    agent: 'Agensi',
    help: 'Hanua',
    newSession: 'Niu sesona',
    settings: 'Seting',
    sidebar: 'Saitibara',
    fileBrowser: 'Faila brauza',
    layoutEditor: 'Leiaut edita',
    skills: 'Diba',
    cron: 'Jobu plan',
    profiles: 'Profila',
    agents: 'Ageni',
    artifacts: 'Karaia gaudia',
    keybinds: 'Kibodu sotakuta',
    about: 'OpenAmer be aha',
    search: 'Tahoa',
    language: 'Langua',
    theme: 'Tima',
    themeLight: 'Laita',
    themeDark: 'Daka',
    themeSystem: 'Sistem'
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent lala namo.',
          'Eda lau gawa namo?',
          'Kamoi namo.',
          'Yamu workspace, taone prompt namo.',
          'Lala namo.'
        ],
        bodies: [
          'Ask one question, paste one error, ia repo lau tohila. Iau code lau readia, tools lau runia, ia helpim iu shipia.',
          'Task lau tokia. Iau tools lau pickia, plan lau explainia, ia check namo risky steps.',
          'File path, traceback, ia idea lau dropia. Iau investigate, next steps lau suggestia, ia reversible lau keepia.',
          'Repo searchia, files editia, tests runia, PRs openia. Goal lau tokia ia mechanical parts lau handleia.',
          'Kau mai gaukaraka, nanona, bona gabu. Lau nanadiai hela, harau abia, bona nananasi aniani nega.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ edena gaukaraka ita gaukaraka hebou?',
          '*hekau* code gaukaraka haraga, nya',
          'mrrp! session hebou hemarai',
          'hudi ese olani, hudi ese kuku kunai',
          'nyaaa~ OpenAmer harana'
        ],
        bodies: [
          'file kopira, bug idia ai hudi daria, do repo henia mai. test hegeregere ese gaukaraka diba, bona diff namona helai, nyan~',
          'gaukaraka hereva. lau patch, test, bona PR ai gugu. ura bada - imports nega gaukaraka diba!',
          'goal henia, lau codebase laloka bada gaukaraka. duahi, hadi, run - hudi helai.',
          'error do plan kopira. lau debug, lau dibana: nega, bada, bona zoomie sia.',
          'hereva henia, lau oiemu files duahi, tests run, bona branch ai helai, commit namona idia.'
        ]
      },
      concise: {
        headlines: ['Haraga.', 'Rarahu hereva', 'Lao.', 'Lau rarahu.', 'Oiemu kara.'],
        bodies: [
          'Gwauraia kara. Lau karaia.',
          'Ataia kode, kerere, o gau ta. Haere kwadogi, haidini haraka.',
          'Mani. Lau duahia fail, karaia test, sia patch. Lasi hereva kava.',
          'Lain ta e henuava. Lau habaia neganai e auka.',
          'Oha, henanadai, o fail dalana. Lau karaia daha.'
        ]
      },
      creative: {
        headlines: [
          'Repo kava, cursor rarahu.',
          'Canvas matamata, compiler mavo.',
          'Ita karaia gau ta.',
          'Fail matamata, dala matamata',
          'Lauma vareai vadaeni'
        ],
        bodies: [
          'Dahaka ita ba karaia? Abi mai laloa ta, function dika ta, o nihi ta. Lau ese toana ba revarevaia.',
          'Mai lau dekenai lahi ta - feature ta, refactor ta, prototype kava ta - bona lau ese ba karaia code oi ba gabua.',
          'Herevaia gau oi se vara haria. Lau ese test, fail, bona API ba abi mai draft gabua ta.',
          'Abi mai laloa ta, dia spec. Ita ese prototype ba karaia haraka, murinai ba hamatamaia, bona hisi ai universe ba tore.',
          'Hereva mai lau dekenai dahaka oi tahua. Lau ese example ba remix, snippet ba hamaoroa, bona commit namo ba rakatania.'
        ]
      },
      helpful: {
        headlines: [
          'Lau hegaegae oi hegaegae neganai',
          'Hari lau ese oi ba durua dahaka dekenai?',
          'Ita ba hamata hari',
          'Hereva mai lau dekenai dahaka oi laloa',
          'Ola, OpenAmer inai'
        ],
        bodies: [
          'Gidala lau repo lau lea, test lau run, bug lau fix, lea PR lau writi. Lau lau helpim iu.',
          'File lau showi lau, error lau paste, lea iu buildi lau talitai. Lau lau go ahead.',
          'Try: diff lau review, test suite lau run, lea function lau explain. Code lau be any question lau ask.',
          'Lau file edit, command run, web search, lea bug ia hard lau helpim iu. Task lau talitai.',
          'Repo path lea question lau share lau start. Lau reply lau clear lea file lau touch lau link.'
        ]
      },
      hype: {
        headlines: [
          'GOOOO! SHIP LAU READY!',
          'OpenAmer ONLINE. LFG.',
          "Nao sesana, infinite W's",
          'DIALED IN',
          'Ready. Ready bada. Ready bada-bada.'
        ],
        bodies: [
          'Bug, repo, lea feature idea lau paste - LAU LOCKED IN. Clean diffs. Green tests. NOW.',
          'Task lau drop lea lau cook lau watch. File read, test run, PR open - ita NOT losing today, friend.',
          'Abia mai bug dika herea oi abia. Lau do duahia, patch, test, commit, lau mauri bamona. ITA LAO!',
          'Herevalaia gaukara. Lau do heau faila lalodiai, hapa test kerere, bona rakatania commit namo herea. Lao lao lao.',
          'Typo maragi o refactor bada - asi badina. Lau do sia kode goeva hari. Gwau gaukara bona ita gaukara.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! lau readi durua totona! (^_^)',
          'openamer-chan ia noho inai! <3',
          'ita kode tamona!! :3',
          'Lau e tataikini oi ura~',
          'readi bona namo! (>.<)'
        ],
        bodies: [
          'Paste bug o faila path bona lau do hanamoa namo herea. test, diff, PR - ibounai mai lalokau bada! *kila*',
          'Gwauraia lau oi karaia gauna! Lau ura refactor, helper maragi, bona repo bada garina ibounai (>w<)',
          'Atoria error, goal, o foda ibounai. Lau do hanamoa mai lalokau bada bona commit message goeva!',
          'Gaukara tamona, tamona, karaia goeva! Lau diba ron test, patch faila, bona repo oi dekenai namo lou <3',
          'e, eha, tau paste-a stack trace! Eha guba kiato, repo ta tanu, lahi. Itaia hamutuk ita lalaisim!'
        ]
      },
      noir: {
        headlines: [
          'Repo ida tan, kalan udan ida tan',
          'Cursor blink. Hau mos blink.',
          'OpenAmer. Kode investigadór.',
          'Kalan hakmatek, prompt loke',
          'Kazu kiato ida la iha'
        ],
        bodies: [
          'Hatete mai saida mak aat. Hau sei lee ficheiru sira, buka marka, no husik diff ida iha meja kalan aban.',
          "O iha bug ida. Hau iha pasiénsia no terminal ida. Hatete kazu ne'e, hau sei servisu to'o nia koalia.",
          "Tau stack trace, ficheiru ne'ebé suspetu, no alibi. Hau lee liafuan nia klaran no fila ho lia loos.",
          'Bug ida-idak husik dalan tuir. Fo mai repo no pista ida — hau sei tuir, halo patch, no taka ficheiru.',
          "Sala hakerek ida, segfault ida, ka arkitektura tomak ne'ebé aat — entrega xave sira mai hau. Hau sei lori fila teste moos."
        ]
      },
      philosopher: {
        headlines: [
          'Hakerek kode mak buka hatene. Husu.',
          'Blinkin cursor, mind open',
          'Start one question',
          'Look code, then talk',
          'Repo no check no worth run'
        ],
        bodies: [
          'What problem sit front you? Describe it, we check form, cause, solution.',
          'Every bug is question hide. Share yours; I read, think, give answer - patch.',
          'What you want build, or understand? I think from first, edit, test.',
          'Describe end you seek. I follow file, test, doc, report find.',
          'Share path, puzzle, principle. I trace logic, suggest change, justify edit.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Ready sail repo',
          'OpenAmer i lalo, arrr',
          "What be task, cap'n?",
          'Anka iabi, kibod dohore',
          'O! Oda e raroa'
        ],
        bodies: [
          'Hinga ena varavara - kerere, kohu, hetoho dika - oi gwauraia, lau ese bae tahu, hoa. Idau be ania.',
          'Mapa (kode) oi hedinara, lau ese ship kopi bae hanamoa, kanon (hetoho) bae tata, PR goeva bae abia.',
          'Kerere o palani oi atoa, hoa dika. Lau ese kerere ena dalana bae raka, bona kohu bae maila: hetoho girin.',
          'Oi gwauraia ede X ese gabu e tohotohoa. Lau ese bae duahia, bae hanamoa, bona bae komit, krew maoromaoro ena taravatu, O.',
          'Kerere, kode gabu dalana, o laloa dika oi atoa lau dekenai. Lau ese pepa bae ania, bona kode e gaukara bae maila.'
        ]
      },
      shakespeare: {
        headlines: [
          'Mani, dahaka gaukara oi maila?',
          'Aha! OpenAmer be dohore',
          'Dahaka sivarai oiemu kode gabu dekenai?',
          'Gabu be dohore, cursor e diho',
          'Oi hereva, bona lau bae kara'
        ],
        bodies: [
          'Tokim au bug, fail, testa, na au rahaba ia be sanda sanda.',
          'Givim nem ia kodu ia be kerekere au. Au rahaba, rahaba-nao, na meka ia be clean.',
          'Sanda stack trace be dream. Au rahaba fail, run testa, na tokim iu be plain.',
          'Tokim au goal, sir or madam. Branch be kure, bug be laua.',
          'Laini wan be sanda. Au rahaba, edit, commit - na history be clean.'
        ]
      },
      surfer: {
        headlines: [
          'Yo, wanem task?',
          'Waves clean, ready to code',
          'Stap long prompt',
          'Hamamas long helpim, brata',
          'Tide i go antap, cursor i blin'
        ],
        bodies: [
          'Sanda fail, bug, stack trace - au rahaba. Clean diffs, green tests, no wipeouts.',
          'Paste repo path be bug. Au paddle in, fix, paddle out. Easy.',
          'Tokim au vibe: feature, refactor, hotfix. Au run testa, ship patch, na keep it mellow, brah.',
          'Big bug? Little typo? Whole rewrite? Point. Au handle kodu; iu chill with rad commits.',
          "Nem task na we're off. Au rahaba, edit, test, na commit be smooth."
        ]
      },
      teacher: {
        headlines: [
          'Class i start nao',
          'Wanem bai mi learnim tuday?',
          'Larai long wokabautim yu',
          'Kirapim kesin',
          'Bai mi stat long besik'
        ],
        bodies: [
          'Ask about any file, concept, or error. Au explain why, na show example.',
          'Paste code, bug, or concept. Au guide iu step by step.',
          'Share problem. Au break ia, explain, na iu solve next one alone.',
          "We'll read kodu together, find root cause, na build mental model.",
          'Nem topic or paste snippet. Explanations, diagrams, na practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell i mau. Wetim input.',
          'Agent loop i stap',
          'Larai long dispatch',
          'Stdin i op',
          'Tools i init'
        ],
        bodies: [
          'Givim repo path, test i fail, o stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send prompt to trigger tool calls. Supports multi-file edits, test runs, git ops, and web fetches.',
          'Enter task. Au plan, call tools, verify output. Logs stream inline; diffs returned pre-apply.',
          'Akseptim natural language o structured commands. Flow tipik: raiti -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe change; au return diffs and test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu larai long helpim!',
          'openamer-san i lisen',
          '*saund keyboard liklik*',
          "wet's fixim samting togeda!",
          'weting yu command!'
        ],
        bodies: [
          'paste a buggy fiwe or a goaw~ au wead, patch, and test, aww with tiny pawprints on the diff owo',
          'teww me the task, no matter how smoww~ au pwomise cwean commits and gentwe refactors, nyuu~',
          'dwop yur ewwor message hewe! au find cuwpwit, fix it, and weave happy test suite behind me owo',
          'give me a wepo path ow a buggo and au take cawe of it uwu. gwr at bad code, kind to yu~',
          'au can wun tests, edit fiwes, and open pwease-wook PRs. just say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Wanem bai mi muvim tuday?',
        'Wanem i stap long mind bilong yu?',
        'Wanem OpenAmer bai lukim?',
        'Weh bai mi stat?',
        'Wanem i nidim attention?'
      ],
      bodies: [
        'Send bug, branch, plan, or rough idea. Au inspect repo na meka concrete step.',
        'Bring code, question, or stuck part. Au read room before making changes.',
        'Send task, failing path, or half-formed plan. Au help turn it into action.',
        'Bring problem, goal, or file. Au inspect first na keep next step concrete.',
        'Send context. Au help sort it into plan or fix.'
      ]
    },
    personaMode: {
      headlines: [
        '${label} mode ia on. Wantu ita work?',
        'Wanem ${label} OpenAmer i nidim long lukim?',
        '${label} mode ia ready.',
        'Dahaka be ${label} OpenAmer baine karaia?',
        'Ede ai baita hamata?'
      ],
      bodies: [
        'Siaia kara, file, o laloa kava. Lau be oi karaia vadaeni gadona baina gaukaralaia, bona kara be ina repo lalonai baina karaia.',
        'Mailaia sivarai o dika kahana. Lau be oi karaia vadaeni kara baina haidaua.',
        'Siaia dika, file, o laloa. Lau be oi karaia vadaeni kara baina murimuri.',
        'Kara ina ai atoa. Lau be kara be ina repo lalonai baina karaia.',
        'Henia lau sivarai, bona lau be ${label} dalanai baina haere.'
      ]
    }
  }
})
