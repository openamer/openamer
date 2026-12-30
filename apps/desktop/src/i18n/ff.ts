import { FIELD_DESCRIPTIONS, FIELD_LABELS } from '@/app/settings/constants'

import { defineLocale } from './define-locale'

// ff — generated from en.ts by scripts/i18n_write_locale.mjs.
// Every section of en.ts is present. Strings not yet translated keep their
// English text so the file stays type-correct and the UI never breaks.
export const ff = defineLocale({
  commandCenter: {
    sections: {
      system: 'Sistem',
      usage: 'Jumde',
      maintenance: 'Toppitagol',
      sessions: 'Sesiŋuuji'
    },
    sectionDescriptions: {
      maintenance: 'Diagnostik, backup, curator e data memori',
      sessions: 'Jokkondirde e njiyde sesyon',
      system: 'Status, logs e jokkondirde sistem',
      usage: 'Token, kosto e aktivite skill e wuro'
    },
    nav: {
      newChat: {
        title: 'Sesyon fof',
        detail: 'Hollu sesyon fof'
      },
      settings: {
        title: 'Jokkol',
        detail: 'Jokkondirde OpenAmer desktop'
      },
      skills: {
        title: 'Kawtal',
        detail: 'Skill, tool e MCP server'
      },
      messaging: {
        title: 'Jokkondirde',
        detail: 'Jokkondirde Telegram, Slack, Discord e ko honde'
      },
      artifacts: {
        title: 'Artefakt',
        detail: 'Jokkondirde output ngol'
      }
    },
    sectionEntries: {
      sessions: {
        title: 'Panel sesyon',
        detail: 'Jokkondirde, pin e njiyde sesyon'
      },
      system: {
        title: 'Panel sistem',
        detail: 'Status gateway, logs, restart/update'
      },
      usage: {
        title: 'Panel kuutorgol',
        detail: 'Tokkanuuji, njeenaari e golle baɗe'
      }
    },
    close: 'Uddit nokku yamiruuji',
    paletteTitle: 'Palet yamiruuji',
    back: 'Rutto',
    searchPlaceholder: 'Yiylo seese, nate, e golle',
    goTo: 'Yah to',
    goToSession: 'Yah to sees',
    branches: 'Caɗeele',
    commands: 'Yamiruuji',
    commandCenter: 'Nokku Yamiruuji',
    appearance: 'Peeñgol',
    settings: 'Teelte',
    changeTheme: 'Waylu mbaydi',
    changeColorMode: 'Waylu mbaydi noone…',
    pets: {
      title: 'Daabaaji',
      placeholder: 'Yiylo daabaaji…',
      loading: 'Hono loowde galle petdex…',
      error: 'Waawaano heɓde galle petdex.',
      staleBackend: 'Fuɗɗito OpenAmer ngam huutoraade daabaaji — backend oo ɓuri ɓooyde e ndee sifaa.',
      empty: 'Alaa daabaaji jahdi.',
      turnOff: 'Ñifu',
      turnOn: 'Huɓɓu',
      installed: 'Fiɓaama',
      generatedTag: 'Sosaa',
      adoptFailed: 'Waawaano jaɓde ndee daaba.',
      toggleFailed: 'Waawaano waylude ndee daaba.',
      noneAvailable: 'Alaa daabaaji — suɓo gootal les ngam fiɓde.'
    },
    generatePet: {
      title: 'Soso daaba',
      placeholder: 'Siforo daaba ngam sosde…',
      promptHint: 'Winndu sifaa, caggal ɗuum tiiƴ Enter ngam sosde mbaydi nayi.',
      readyHint: 'Tiiƴ Enter ngam sosde mbaydi nayi immorde e sifaa maa.',
      generate: 'Soso',
      generating: 'Hono sosde…',
      retry: 'Etu kadi',
      hatch: 'Boɓɓu',
      spawning: 'Hono jibinde…',
      hatching: 'Hono boɓɓude daaba maa…',
      hatchingSub: 'Hono wuurtinde nde…',
      hatched: 'Nde boɓɓii!',
      hatchComposing: 'Hono hawrude nde…',
      hatchSaving: 'Ina ɓadii…',
      namePlaceholder: 'Inndo daaba maa',
      staleBackend: 'Hesɓito OpenAmer ngam sosde daabaaji.',
      backgroundHint: 'Aɗa waawi uddude ɗum — OpenAmer hollit ma so ɗum gasii.',
      slowProviderHint: 'Ɗum waawi ƴettude minitooji seeɗa',
      remix: 'Senndito',
      remixConfirmTitle: 'Senndito ndee mbaydi?',
      remixConfirmBody: 'Ɗum sosa sosɗe kesi, huutoraade ndee wonde fuɗɗoode. Ɗum waawi ƴettude minitooji seeɗa.',
      genericError: 'Sosde yafii — etu kadi walla suɓo wasiya.',
      referenceImageTooLarge: 'Natal ceŋtungal ɓuri mawnude. Huutoro gootal ɗi les 16 MB.',
      referenceImageInvalid: 'Waawaano janngude ngal natal ceŋtungal. Etu PNG, JPG, WebP, walla GIF.',
      adopt: 'Jaɓ',
      startOver: 'Fuɗɗito kadi',
      hatchRow: (_state, done, total) => `Nataal lefol ${done} e ${total}…`
    },
    installTheme: {
      title: 'Fiɓ tema…',
      pageTitle: 'Sos tema',
      placeholder: 'Yiylo e VS Code Marketplace...',
      loading: 'Ina yiyloo Marketplace...',
      error: 'Haaɗaani e Marketplace.',
      empty: 'Alaa temaaji jahduɗi.',
      install: 'Sos',
      installing: 'Ina sosde...',
      installed: 'Sosiima',
      installs: count => `Aafɗe ${count}`
    },
    settingsFields: 'Geɗe teelte',
    mcpServers: 'Serbaaji MCP',
    archivedChats: 'Yeewtere danndaaɗe',
    providerNavigate: 'Yahde',
    providerSessions: 'Sesiŋuuji',
    refresh: 'Hesɓin',
    refreshing: 'Ina hesɓina...',
    noResults: 'Alaa njaltudi jahdundi.',
    pinSession: 'Liɓ sesiŋu',
    unpinSession: 'Ittu liɓde sesiŋu',
    exportSession: 'Yaltin sesiŋu',
    deleteSession: 'Momtu sesiŋu',
    noSessions: 'Alaa sesiŋuuji tawo.',
    gatewayRunning: 'Nelal ina doga',
    gatewayStopped: 'Nelal dariima',
    restartGateway: 'Fuɗɗito nelal',
    gatewayRestartFailed: 'Fuɗɗitagol nelal firmaani.',
    updateOpenAmer: 'Hesɓin OpenAmer',
    actionRunning: 'ina doga',
    actionDone: 'gasii',
    actionFailed: 'firimaani',
    actionStartedWaiting: 'Baɗgol fuɗɗiima, ina fawa darnde...',
    loadingStatus: 'Ina loosa darnde...',
    recentLogs: 'Loguuji ɓennuɗi',
    noLogs: 'Alaa loguuji loosaɗi tawo.',
    statSessions: 'Sesiŋuuji',
    statApiCalls: 'Noddaali API',
    statTokens: 'Tokkanuuji naatde/yaltde',
    maintenance: {
      memoryFile: 'Siftorde wakiili (MEMORY.md)',
      userFile: 'Profil kuutoro (USER.md)',
      empty: 'meere',
      resetMemory: 'Firlit siftorde',
      resetUser: 'Firlit profil',
      resetAll: 'Firlit ɗiɗi fof',
      resetFailed: 'Firlit siftorde yeddaani',
      running: 'Ina doga...',
      viewLog: 'Deftere gollal',
      runOps: 'Ƴeewndo',
      doctor: 'Dogin doktoor',
      doctorDesc: 'Nayndin cellal aafgol, config, e providooruuji',
      securityAudit: 'Ƴeewndo kisal',
      securityAuditDesc: 'Yiylo config e mbaawkaaji ngam reglaaji hulɓinɗi',
      backup: 'Sos ndeltaare',
      backupDesc: 'Zip config, ciifti, mbaawkaaji, e sessionuuji',
      debugShare: 'Lollu debug',
      debugShareDesc: 'Ƴoɓnu ɓataake ɓooyɗo + loguuji, heɓ jokkuɗi lollirɗi (ina momtoo e 6h)',
      debugShareRunning: 'Yübbinde raappooro debug...',
      debugShareLinks: 'Seŋondir jokkoli',
      debugShareFailed: 'Seŋondirgol debug hori',
      copyLink: 'Nokku jokkol',
      linkCopied: 'Jokkol nokkaama',
      curator: 'Toppitiiɗo gannde',
      curatorDesc: 'Ndaarugol ɓaawo ngal moofta gannde ɓooyɗe ɗe wakili taga',
      curatorPaused: 'Dartinaama',
      curatorActive: 'Gollotoo',
      curatorDisabled: 'Haɗaama',
      curatorLastRun: when => `Gollal cakkitiingal ${when}`,
      curatorNeverRan: 'Gollaani tawo',
      pause: 'Dartin',
      resume: 'Jokku',
      runNow: 'Gollu jooni',
      memoryData: 'Keɓe tesko',
      memoryDataDesc: 'Fiylaaji tesko ndernderɗe naawaaɗe e kala seɗɗa',
      memoryProvider: name => `Hokkoowo kuutorteeɗo: ${name}`,
      builtinMemory: 'ndernderi',
      bytes: size => size,
      resetConfirm: target => `Momtu ${target}? Ɗum waawaa artireede.`,
      resetDone: files => `${files} momtaama.`,
      actionStarted: name => `${name} fuɗɗi — ina rewinda e doggol binndanɗe...`,
      actionFailed: name => `${name} horiima fuɗɗaade`
    },
    startInBranch: branch => `Yeewtere hesere e ${branch}`,
    openamerActiveSessions: (version, count) => `OpenAmer ${version} · Naatɗe kuutorteeɗe ${count}`,
    days: count => `${count}ñ`,
    statCost: 'Kawgel njaram',
    actualCost: cost => `e goonga ${cost}`,
    loadingUsage: 'Loowgol huutoraade...',
    noUsage: period => `Alaa kuutorgol e ñalɗi ${period} ɓennuɗi ɗii.`,
    retry: 'Etu kadi',
    dailyTokens: 'Toke ñalnde',
    input: 'naatgol',
    output: 'yaltugol',
    noDailyActivity: 'Alaa golle ñalnde.',
    topModels: 'Modeluuji ɓurɗi',
    noModelUsage: 'Alaa huutoraade modeluuji haa jooni.',
    topSkills: 'Mbaawkaaji ɓurɗi',
    noSkillActivity: 'Alaa huutoraade mbaawkaaji haa jooni.',
    actions: count => `Baɗe ${count}`,
    logFile: 'Fiilde log',
    logLevel: 'Tolno',
    logSearchPlaceholder: 'Yeɓɓu layiije log...'
  },
  boot: {
    failure: {
      signInIncompleteTitle: 'ɗemude tawla',
      signInIncompleteMessage: 'Jangolgo ɗemude ɗinay no wonaɗe ɗemude ɗinay.',
      signInFailed: 'ɗemude tawla',
      signInToRemoteGateway: 'ɗemude ɗe gateway taaw',
      identityProvider: 'mboɗɗo idenntiɗe ɗe',
      title: 'OpenAmer a foti mibbi.',
      description:
        "Gateway ɗin ɓeɓe a yah'i toɗɗe mibbi. Yah'i ɓeɓe ɗin ɓeɓeɗol ɗin kaɗɗe. Mɓaɗɗe ɗin kaɗɗe a yah'i mɓaɗɗe ɗumɗeɗol ɗe ɗumɗeɗol.",
      remoteTitle: 'Golti ɗin gateway ɗumɗe midofi',
      remoteDescription:
        "Session ɗin gateway ɗumɗe a yah'i ɗumɗe. Golti ɗumɗe ɗin kunduɗol. Mɓaɗɗe ɗin kaɗɗe a yah'i mɓaɗɗe ɗumɗeɗol ɗe ɗumɗeɗol.",
      retry: "Yah'i ɗum",
      repairInstall: 'Install ɗin ɓeɓeɗol',
      useLocalGateway: 'Ɗum gateway ɗin ɗum',
      gatewaySettings: 'ɗumɗeɗol ɗin gateway',
      back: 'Yaw',
      openLogs: 'Logs ɗin ɓeɓeɗol',
      repairHint: "Repair a yah'i installer ɗumɗe ɗe a yah'i takki ɗumɗeɗol ɗin ɗumɗeɗol ɗin ɗumɗeɗol.",
      signOutAndSignIn: 'Golti ɗumɗe & golti',
      remoteFailureHint: 'ɗum URL ɗin gateway & golti ɗin ɗumɗeɗol ɗin gateway, o ɗum ɗin gateway ɗin ɗum.',
      hideRecentLogs: 'Logs ɗin ɓeɓe ɗin ɗumɗe',
      showRecentLogs: 'Logs ɗin ɓeɓe ɗin ɓeɓeɗol',
      signedInTitle: 'Golti ɗumɗe',
      signedInMessage: 'Kunduɗol ɗumɗe ɗin gateway ɗumɗe…',
      remoteSignInHint: signInLabel =>
        `Yaltata e naatal wanngorde woɗɗunde danndaande, caggal mum uddita ${signInLabel}. Huutoro damal nokkuure ngam waylude fayde e carwol caggal ngol waɗdaa heen.`,
      signInWithProvider: provider => `Naatir ${provider}`
    },
    errors: {
      gatewayConnectionLost: 'Kunduɗol nooti ɗin gateway',
      gatewaySignInRequired: 'Golti ɗin gateway midofi',
      ipcBridgeUnavailable: 'Desktop IPC bridge mibbi.',
      backgroundExited: 'Golle ɓaawo OpenAmer yalti.',
      backgroundExitedDuringStartup: 'Golle ɓaawo OpenAmer yalti e fuɗɗoode.',
      backendStopped: 'Backend darii',
      desktopBootFailed: 'Fuɗɗoode desktop yani'
    },
    ready: 'OpenAmer Desktop sellaama',
    steps: {
      connectingGateway: 'Ena seŋta e damal desktop live',
      loadingSettings: 'Ena loowa settaaɗe OpenAmer',
      loadingSessions: 'Ena loowa seɗɗaaji sakkooji',
      startingDesktopConnection: 'Ena fuɗɗoo seŋorde desktop',
      startingOpenAmerDesktop: 'Ena fuɗɗoo OpenAmer Desktop…'
    },
    desktopBootFailedWithMessage: message => `Hurmitugol biro woorii: ${message}`
  },
  notifications: {
    region: 'ɗemalɗe',
    hide: 'Yaw',
    show: 'Wonn',
    clearAll: 'Hakaɗe on',
    dismiss: 'Hakaɗe ɗemal',
    details: 'ɗemalɗe',
    copyDetail: 'Koppi ɗemal',
    copyDetailFailed: 'A yahɗe koppi ɗemal ɗemal.',
    backendOutOfDateTitle: 'Backend taawla',
    backendOutOfDateMessage:
      'OpenAmer backend ɗe mboɗɗo ɗe desktop build ɗinay, a yahɗe wonndu ɗemal. Yimɗe ɗe yimɗe ɗon.',
    installMethodUnsupportedTitle: 'Method install a yahɗe wonndu',
    updateOpenAmer: 'Yimɗe OpenAmer',
    updateReadyTitle: 'Yimɗe wonndu',
    seeWhatsNew: 'Wonn ɗemal taaw',
    errors: {
      elevenLabsNeedsKey: 'ElevenLabs STT ɗemal ELEVENLABS_API_KEY.',
      elevenLabsRejectedKey: 'ElevenLabs API-ɗe no wona (401).',
      gatewayAuthFailed: 'Gateway-ɗe no wona — Ɗemal API_SERVER_KEY-ɗe.',
      methodNotAllowed:
        'Backend desktop-ɗe no wona wanchiki ɗo (405 Method-ɗe ɗum wona). Yahaɗu ɗemal OpenAmer Desktop ɗum.',
      microphonePermission: 'Leɓɗe microphone-ɗe.',
      openaiRejectedApiKey: 'OpenAI API-ɗe no wona.',
      openaiTtsNeedsKey: 'OpenAI TTS mɓaɗɗe VOICE_TOOLS_OPENAI_KEY am OPENAI_API_KEY.',
      openaiRejectedApiKeyWithStatus: status => `OpenAI riiwii coktirgal API (${status} invalid_api_key).`
    },
    voice: {
      transcriptionUnavailable: 'Lamɗol ɓeɗɗe wonaa ɗum.',
      tryRecordingAgain: 'Yahude lamɗol ɗum.',
      unavailable: 'Lamɗol wonaa.',
      configureSpeechToText: 'Ɗemal speech-to-text ɗum voice mode.',
      couldNotStartSession: 'A yahɗe ɗemal voice session.',
      microphoneAccessDenied: 'Leɓɗe microphone-ɗe.',
      microphoneConstraintsUnsupported: 'Device ɗo ɗum ɗemal microphone-ɗe.',
      microphoneFailed: 'Microphone-ɗe no wona.',
      microphoneInUse: 'Microphone-ɗe ɗum yahɗe ɗe app ɗum.',
      microphonePermissionDenied: 'Leɓɗe microphone-ɗe.',
      microphoneStartFailed: 'A yahɗe ɗemal recording microphone-ɗe.',
      microphoneUnsupported: 'Runtime ɗo ɗum ɗemal recording microphone-ɗe.',
      noMicrophone: 'A yahɗe ɗemal microphone-ɗe.',
      noSpeechDetected: 'A yahɗe ɗemal speech.',
      playbackFailed: 'Playback voice-ɗe no wona.',
      recordingFailed: 'Recording voice-ɗe no wona.',
      transcriptionFailed: 'Transcription voice-ɗe no wona.'
    },
    native: {
      approvalTitle: 'Mboɗɗe wonaa.',
      approveAction: 'Mboɗe.',
      rejectAction: 'Hodiɗe.',
      inputTitle: 'Yimɗe wonaa.',
      inputBody: 'OpenAmer waɗɗe ɓeɗɗe ɗum.',
      turnDoneTitle: 'OpenAmer tawi.',
      turnDoneBody: 'ɓeɗɗe tawi.',
      turnErrorTitle: 'Hokki wonaa.',
      backgroundDoneTitle: 'Mballu ɗum tawi.',
      backgroundFailedTitle: 'Mballu ɗum wonaa.',
      creditsTitle: 'Krediti.'
    },
    more: count => `${count} goɗɗe ${count === 1 ? 'notification' : 'notifications'}`,
    updateReadyMessage: count => `${count} baylugol kesol${count === 1 ? '' : 's'} woodi.`
  },
  billingBlock: {
    titleOpenamer: 'Krediti OpenAmer wonaa.',
    fallbackMessage: 'Kontu ɗum krediti wonaa. Yimɗe krediti ɗum.',
    openBilling: 'Biling yimɗe.',
    addCredits: 'Yimɗe krediti.',
    dismiss: 'Hodi.',
    titleProvider: provider => `Kereediijo gasi — ${provider}`
  },
  titlebar: {
    hideSidebar: 'Saɗibar wonaa.',
    showSidebar: 'ɗemol sidiibol',
    search: 'Jangol',
    searchTitle: 'Jangol seɗɗe, ɗemngol, ɗe yimɗe',
    swapSidebarSides: 'Sawre sidiibol leydi',
    swapSidebarSidesTitle: 'Sawre seɗɗe ɗe ɓeɗgol file leydi',
    hideRightSidebar: 'Sawi sidiibol toɗbu',
    showRightSidebar: 'ɗemol sidiibol toɗbu',
    muteHaptics: 'Sawi leɓɗol',
    unmuteHaptics: 'ɗemol leɓɗol',
    openSettings: 'Walla laamuɗe',
    openStarmap: 'Walla mboɗum graph',
    openKeybinds: 'ɓeɗgol nder keyboard',
    layoutEditor: 'Wonndi layout',
    layoutEditorTitle: 'Editeur layout — ⌘-click artirta layout',
    minimize: 'Ustude',
    maximize: 'Mawndinde',
    closeWindow: 'Uddu'
  },
  keybinds: {
    title: 'ɓeɗgol nder keyboard',
    search: 'Jangol ɓeɗgol…',
    rebind: 'Yahde bind',
    reset: 'Yahde to default',
    resetAll: 'Yahde oon',
    pressKey: 'Ɗem ƴimɗe…',
    actions: {
      'session.prev': 'ɓeerol hirndi',
      'session.slot.1': 'Wonnol ɓeerol nder no 1',
      'session.slot.2': 'Wonnol ɓeerol nder no 2',
      'session.slot.3': 'Wonnol ɓeerol nder no 3',
      'session.slot.4': 'Wonnol ɓeerol nder no 4',
      'session.slot.5': 'Wonnol ɓeerol nder no 5',
      'session.slot.6': 'Wonnol ɓeerol nder no 6',
      'session.slot.7': 'Wonnol ɓeerol nder no 7',
      'session.slot.8': 'Wonnol ɓeerol nder no 8',
      'session.slot.9': 'Wonnol ɓeerol nder no 9',
      'session.focusSearch': 'Yimɗe ɓeerolɓe',
      'session.togglePin': 'Koy / koyɗe ɓeerol kaan',
      'workspace.newWorktree': 'Ɗemal no',
      'composer.focus': 'Composer ɗum',
      'composer.modelPicker': 'Model picker ɗum',
      'composer.voice': 'Ɗemal / wudi yimɗe ɓeerol',
      'view.toggleSidebar': 'Sidebar ɓeerolɓe ɗum',
      'view.toggleRightSidebar': 'Browser leydi ɗum',
      'view.toggleReview': 'Review pane ɗum',
      'view.showFiles': 'Yaw browser leydi',
      'keybinds.openPanel': 'Ɗemal ɓeɓanaɗe kiibo',
      'nav.commandPalette': 'Ɗemal kombol ndeɗe',
      'nav.commandCenter': 'Ɗemal fuul ndeɗe',
      'nav.settings': 'Ɗemal waddaɗe',
      'nav.profiles': 'Ɗemal laamɗoɓe',
      'nav.skills': 'Ɗemal mbalɗe',
      'nav.messaging': 'Ɗemal laamɗoɗe',
      'nav.artifacts': 'Ɗemal ɗumɗe',
      'nav.cron': 'Ɗemal tibaɗe ɗemli',
      'nav.agents': 'Ɗemal aajeɗe',
      'session.new': 'Ɗum oɗɗo',
      'session.newTab': 'Ɗum oɗɗo leeli',
      'session.newWindow': 'Jendiral oɗɗo',
      'session.next': 'Ɗum ƴimɗe',
      'view.showTerminal': 'Waylu terminal',
      'view.newTerminal': 'Terminal keso',
      'view.nextTerminal': 'Terminal garoowo',
      'view.prevTerminal': 'Terminal ɓennuɗo',
      'view.closeTerminal': 'Uddu terminal',
      'view.terminalSelection': 'Neldu cuɓal terminal to composer',
      'view.closeTab': 'Uddu tab',
      'view.reopenTab': 'Uddit kadi tab uddaaɗo',
      'view.flipPanes': 'Waylu geege sidebar',
      'appearance.toggleMode': 'Waylu jalbi / niɓɓi',
      'profile.default': 'Waylu to profil default',
      'profile.switch.1': 'Waylu to profil 1',
      'profile.switch.2': 'Waylu to profil 2',
      'profile.switch.3': 'Waylu to profil 3',
      'profile.switch.4': 'Waylu to profil 4',
      'profile.switch.5': 'Waylu to profil 5',
      'profile.switch.6': 'Waylu to profil 6',
      'profile.switch.7': 'Waylu to profil 7',
      'profile.switch.8': 'Waylu to profil 8',
      'profile.switch.9': 'Waylu to profil 9',
      'profile.switch.10': 'Waylu to profil 10',
      'profile.switch.11': 'Waylu to profil 11',
      'profile.switch.12': 'Waylu to profil 12',
      'profile.switch.13': 'Waylu to profil 13',
      'profile.switch.14': 'Waylu to profil 14',
      'profile.switch.15': 'Waylu to profil 15',
      'profile.switch.16': 'Waylu to profil 16',
      'profile.switch.17': 'Waylu to profil 17',
      'profile.switch.18': 'Waylu to profil 18',
      'profile.next': 'Profil garoowo',
      'profile.prev': 'Profil adiingo',
      'profile.toggleAll': 'Waylu yiyngo profillaaji fof',
      'profile.create': 'Sos profil',
      'composer.send': 'Neldu mesaas',
      'composer.newline': 'Naad linfol kesol',
      'composer.steer': 'Ɗoftin turn gollotoo',
      'composer.queue': 'Waɗ mesaas e doggol',
      'composer.sendQueued': 'Neldu turn garoowo e doggol',
      'composer.mention': 'Hollu faayilaaji, folderaaji, URL',
      'composer.slash': 'Palet yamiroore slash',
      'composer.help': 'Ballal jaawngal',
      'composer.history': 'Waylu popover / daartol',
      'composer.cancel': 'Uddu popover · haaytu golla'
    },
    set: 'wadda',
    categories: {
      composer: 'Mboɗo',
      profiles: 'Laamɗoɓe',
      session: 'Ɗum',
      navigation: 'Wallaɗe',
      view: 'Ŋal'
    },
    subtitle: open => `Dobo e codorɗo ngam waylude ɗum · ${open} udditata ngal alluwal kadi.`,
    conflictWith: label => `Jokkaama kadi e “${label}”`
  },
  settings: {
    plugins: {
      empty: 'Plugins desktop o wona taaɗe.',
      kinds: {
        bundled: 'o yahde',
        disk: 'leydi disk',
        runtime: 'leydi runtime'
      },
      title: 'Ɓeyditte desktop',
      blurb:
        'Ɓeyditte UI ɗe njolnaa e app oo — ɗe njaltinaa e build, walla ɗe keɓaa e dosiyee desktop-plugins (ina heen ɗe OpenAmer winndata). Ñifde ndee itta plugin gollotoongo e nder yonki, nde duumata kadi caggal restart.',
      openFolder: 'Uddit dosiyee plugins',
      rescan: 'Yiylo kadi',
      reveal: 'Hollu e maneejaar filde',
      enable: 'Huɓɓu',
      disable: 'Ñifu',
      failed: 'rentii',
      count: n => `${n} aafaama`,
      manage: 'Jeyndu plugin-ji agent en'
    },
    notifications: {
      title: 'Notifikasyonn',
      intro: 'Notifikasyonn desktop moodi, ɗemal toasts app. Moni o leydi device — computer ɓe o yahde settings ɓeɓe.',
      enableAll: 'Notifikasyonn o yahde.',
      enableAllDesc: 'Switch moodi. Wona notifikasyonn ɓeɓe o wona.',
      focusedHint: 'Alerts taaɗe o yahde ɗemal OpenAmer o leydi background.',
      kinds: {
        approval: {
          label: 'Approbation o yahde.',
          description: 'Komande o ɗumde o approve ɗemal reject ɗemal.'
        },
        input: {
          label: 'Input o yahde.',
          description: 'OpenAmer o yahde ɓeɓɓe ɗemal o yahde password ɗemal secret.'
        },
        turnDone: {
          label: 'Response o yahde.',
          description: 'Turn o taaɗe OpenAmer o leydi background.'
        },
        turnError: {
          label: 'Turn o wona.',
          description: 'Turn o taaɗe error.'
        },
        backgroundDone: {
          label: 'Task background o taaɗe.',
          description: 'Komande terminal background o taaɗe.'
        },
        credits: {
          label: 'Alerts credit.',
          description: 'Kujeri naɗɗe ɗum no wonaɗe ko tawi.'
        }
      },
      test: 'Wonndi notifikeesyon kono.',
      testTitle: 'OpenAmer',
      testBody: 'Notifikeesyon ɗum no waawla.',
      testSent: 'Kono wonndi. Ka mbaa mboa, yahndi notifikeesyon ɗum kaɗal ɗum OS ko Focus/Do Not Disturb.',
      testUnsupported: 'Leydi no wonndi notifikeesyon ɗum.',
      completionSoundTitle: 'Leydi ɗum',
      completionSoundDesc: 'O wonaɗe ka agent turn no wonaɗe. Yidi preset ko wonndi heɗe.',
      completionSoundPreview: 'Wonndi'
    },
    sections: {
      model: 'Modelu',
      chat: 'Ŋollde',
      appearance: 'Leydi',
      workspace: 'Leydi ɗum',
      safety: 'Amnadi',
      memory: 'Memory & leydi',
      voice: 'ɓeɓɓe',
      advanced: 'leydi'
    },
    searchPlaceholder: {
      config: 'Yahndi leydi...',
      about: 'Ko fayti e OpenAmer Desktop',
      gateway: 'Jokkondiral damal...',
      keys: 'Yiylo maɓalli API...',
      mcp: 'Yiylo serworaaji MCP...',
      sessions: 'Yiylo seppooji mooftaaɗi...'
    },
    nav: {
      providerApiKeys: 'Maɓalli API',
      providerCustomEndpoints: 'Ceŋorɗe keertiiɗe',
      gateway: 'Damal',
      apiKeys: 'Kuutooji & Maɓalli',
      keybinds: 'Laabi juutɗi keyboard',
      keysTools: 'Kuutooji',
      keysSettings: 'Teelte',
      archivedChats: 'Yeewtere mooftaaɗe',
      about: 'Ko fayti e',
      billing: 'Njoɓdi',
      notifications: 'Habaruuji',
      plugins: 'Ɓeyditte',
      providers: 'Jaɓɓooɓe',
      providerAccounts: 'Kontaaji',
      mcp: 'MCP',
      groups: {
        chat: 'Yeewtere & jaabawuuji',
        connect: 'Keɓal & soɓɓe',
        behavior: 'Jikku',
        surface: 'Yeeso',
        system: 'Sistem'
      },
      appearanceViews: {
        display: 'Hollirde',
        language: 'Ɗemngal',
        pet: 'Gondal',
        theme: 'Mbaadi'
      },
      modelViews: {
        main: 'Moodel mawngel',
        fallback: 'Moode lomtiiɗe',
        auxiliary: 'Moode ballooje',
        subagents: 'Ajooɓe lesɓe',
        moa: 'Jillondiral ajooɓe'
      }
    },
    modeOptions: {
      light: {
        label: 'Yaynde',
        description: 'Dowlaaji desktop jalɓuɗi'
      },
      dark: {
        label: 'Niɓre',
        description: 'Nokku gollorde ɓuuɓɗo'
      },
      system: {
        label: 'Sistem',
        description: 'Jokku mbaydi OS'
      }
    },
    appearance: {
      title: 'Mbaydi',
      intro:
        'Ɗee ko cuɓe hollirde desktop tan. Mbaydi ina toppitoo jalɓondiral; tiim ina toppitoo palette noone e mbaydi dow yeewtere.',
      colorMode: 'Mbaydi noone',
      colorModeDesc: 'Suɓo mbaydi feewnde walla accu OpenAmer jokku teelte sistem maa.',
      toolViewTitle: 'Kollirgol noddaango kuutol',
      toolViewDesc: 'Feewde ina suuɗa loowdi kuutooji ɗi mbaɗaa; Karallaagal ina hollita naatgol/yaltinol timmuɗo.',
      uiScaleTitle: 'Ɓettingol UI',
      translucencyTitle: 'Yaynorgal window',
      translucencyDesc: 'Yiylo desktop maa e windo fow. macOS e Windows tan.',
      backdropTitle: 'Ɓaawo yeewtere',
      backdropDesc: 'Natal sanamu ɓuuɗo caggal yeewtere nden.',
      embedsTitle: 'Naatnaaɗe nder layi',
      embedsDesc:
        'Ƴeewndooji jogiiɗi ina loowa e lowe goɗɗe (YouTube, X, …). Naamnu ina holli nokkuure haa a yamiri kala; Tuma fow ina loowa ɗi jaajɗe; Ñiftaa ina reena jokkorɗe laaɓɗe.',
      embedsAsk: 'Naamnu',
      embedsAlways: 'Tuma fow',
      embedsOff: 'Ñiftaa',
      product: 'Peñal',
      productDesc: 'Gollal kuutorɗe newaandi e yimɓe, e jaŋdeeji juutɗi.',
      technical: 'Karallaagal',
      technicalDesc: 'Naatnu jaaɗe e njeñtuuji kuutorɗe e bayle lesɗe.',
      themeTitle: 'Mbaadi',
      themeDesc: 'Palet desktop tan. Mbaadi suɓaaɗo nden ina ɓeydee e dow.',
      installTitle: 'Ɗaɓɓito e VS Code',
      installDesc:
        'Naatnu id extension Marketplace (yeru: dracula-theme.theme-dracula) ngam waylude mbaadi color mum wonde palet desktop.',
      installButton: 'Ɗaɓɓito',
      installing: 'Ina ɗaɓɓitoo…',
      installError: 'Waawaani ɗaɓɓitde ndee mbaadi.',
      removeTheme: 'Itta mbaadi',
      importedBadge: 'Naatnaaɗo',
      pet: {
        title: 'Ndiwri',
        intro:
          'Naatnu mascot petdex ɓamtaaɗo ɓuuɓi dow app o, ina jaabawi e ko OpenAmer gollata — ina doga tuma kuutorɗe gollotoo, ina weltora e moƴƴere, ina suna e bonɗe.',
        restartHint:
          'Ndiwri ina sokli fuɗɗitgol law — app nda gollata fuɗɗii ado ɓeydaade ndee feature. Yaltu e uddit OpenAmer kadi, refti artu ɗoo.',
        on: 'Golloo',
        off: 'Ñiftaa',
        scaleTitle: 'Njaajeendi',
        scaleDesc: 'Waylu njaajeendi mascot ɓuuɓɗo. Ina gollora kala nokku law.',
        roamTitle: 'Yiiloo',
        roamDesc: 'Accu ndiwri yiiloo e windo nden e hoore mum tuma ɗum ɗaɓɓaani.',
        chooseTitle: 'Suɓo ndiwri',
        chooseDesc: 'Suɓde gootal ina ɗaɓɓitoo nde (so ina sokli) e waɗa nde golloo.',
        searchPlaceholder: 'Yiylo ndiwri…',
        unreachable: 'Waawaani heɓde galerie petdex. Ƴeew jokkondiral maa e uddit kadi ndee hello.',
        installedTag: 'Ɗaɓɓitaaɗo',
        generatedTag: 'Sosaaɗo',
        deleteBody: 'Ndee itta ndiwri haa abada — nde waawaa ɗaɓɓiteede kadi.',
        deleteConfirm: 'Itta',
        renameTitle: 'Waylu innde ndiwri',
        renamePlaceholder: 'Inna daaba maa',
        renameSave: 'Danndu',
        noneAvailable: 'Alaa daabi ɗi mbaawi huɓɓineede jooni.',
        turnOnFailed: 'Waawaani huɓɓinde daaba oo.',
        turnOffFailed: 'Waawaani ñifde daaba oo.',
        noMatch: query => `Ala dabba galle jaaɓduɗo e "${query}".`,
        countCapped: (cap, total) => `Ina hollira ${cap} e nder ${total} — winndu ngam ustude limgal ngal.`,
        count: n => `${n} dabba galle${n === 1 ? '' : 's'}.`,
        uninstall: name => `Ittu ${name}`,
        delete: name => `Momtu ${name}`,
        deleteTitle: name => `Momtu ${name}?`,
        rename: name => `Innit ${name}`,
        exportPet: name => `Jaltin ${name}`,
        adoptFailed: slug => `Waawaa jaɓɓude ${slug}`,
        uninstallFailed: slug => `Waawaa ittude ${slug}`,
        renameFailed: slug => `Waawaa innitde ${slug}`,
        exportFailed: slug => `Waawaa jaltinde ${slug}`
      },
      uiScaleDesc: (percent: number) =>
        `Ɓeyda walla ustu binndi e kuutorɗe e jaaɓnirgal ngal fof. Cmd/Ctrl e +, - e 0 ina golla kadi. Jooni: ${percent}%.`,
      embedsReset: (count: number) => `Artir ${count} yamiraa ${count === 1 ? 'service' : 'services'}`,
      themeProfileNote: profile => `Danndaama e heftinirde ${profile} — kala heftinirde ina jogii mbaadi mum.`,
      installPlaceholder: 'bayyinoowo.jokkel',
      installed: name => `“${name}” aafaama.`,
      themeDescriptions: {
        cyberpunk: 'Neon haako e ɓaleejo — terminal matrix',
        ember: 'Crimson ɓuuɓɗo e bronze — mbaydi forge',
        midnight: 'Buluu-violet lugginiiɗo e maande ɓuuɓɗe',
        mono: 'Grayscale laaɓɗo — seeɗa e hakkille',
        openamer: 'Neutrals glass e maande buluu OpenAmer',
        'openamer-2026': 'Greys neutral, aksion kuɓeƴɓe, kompoziteer pill — standard 2026',
        slate: 'Ble slate cool — tema developper kufo',
        'openamer-2027': 'Kɓe yɗe yɓe, obsidian dark, one blue signal — the 2027 standard'
      },
      themeSearchPlaceholder: 'Ƭeɓɓe tema dalaɖa walla VS Code Marketplace…',
      themeMarketplaceTag: 'Kaɓɓe VS Code Marketplace'
    },
    closeSettings: 'Uddu teelte',
    exportConfig: 'Yaltin konfig',
    importConfig: 'Naad konfig',
    resetToDefaults: 'Rutlu to default',
    resetConfirm: 'Rutlu teelte fof to default OpenAmer?',
    exportFailed: 'Yaltin yani',
    resetFailed: 'Rutlugol yani',
    about: {
      versionUnavailable: 'Versiyon alaa',
      updates: 'Hesɗitinde',
      checkNow: 'Ƴeewndo jooni',
      checking: 'Ina ƴeewndoo…',
      seeWhatsNew: 'Yiy ko kesi',
      updateNow: 'Hesɗitin jooni',
      releaseNotes: 'Teskorɗe yaltinnde',
      onLatest: 'A woni e versiyon ɓurɗo kesi.',
      installing: 'Hesɗitinde ina waɗee jooni.',
      cantUpdate: 'Ngal mahdi waawaa hesɗitinde hoore mum e nder app oo.',
      cantReach: 'Min mbaawaani heɓde server hesɗitinde oo.',
      tapCheck: 'Dobo "Ƴeewndo jooni" ngam yiytude hesɗitinde.',
      justNowSuffix: '· jooni jooni',
      automaticUpdates: 'Hesɗitinde jaajotoonde',
      automaticUpdatesDesc:
        'OpenAmer ina ƴeewndoo hesɗitinde jaajotoonde e nder ɓaawo, kadi ina humpita ma so goɗnde heɓii.',
      never: 'haa abada',
      justNow: 'jooni jooni',
      heading: 'OpenAmer Tabalde',
      version: value => `Yamre ${value}`,
      updateReady: count => `Kesɗitinal kesal hebiima (${count} bayle${count === 1 ? '' : 's'} ina nder).`,
      lastChecked: age => `Ƴeewtaa sakket ${age}`,
      branchCommit: (branch, commit) => `Calal ${branch} · Danndugol ${commit}`,
      minAgo: count => `${count} hojomaaji ɓenni`,
      hoursAgo: count => `${count} waktuuji ɓenni`,
      daysAgo: count => `${count} balɗe ɓenni`
    },
    config: {
      none: 'Alaa',
      noneParen: '(alaa)',
      builtinOnly: 'Ko nder tan',
      notSet: 'Settaaka',
      commaSeparated: 'Njeñtuuji ceɗɗondirɗi e komma',
      loading: 'Ina loowa setaaji OpenAmer...',
      emptyTitle: 'Alaa ko settee',
      emptyDesc: 'Ngal taƴre alaa setaaji ɓe mbaawi wayleede.',
      failedLoad: 'Setaaji loowaani',
      autosaveFailed: 'Danndugol jaajotoonde falii',
      imported: 'Konfig naaƴaama',
      invalidJson: 'Konfig JSON mo moƴƴaani',
      keepAwakeTitle: 'Haɗu ordinateer ɗaanaade',
      keepAwakeDesc: 'Haɗu ndee masiin ɗaanaade ngam golle juutɗe walla jamma jokku. Ekraan ina waawi ɓuuɓde.'
    },
    credentials: {
      pasteKey: 'Ɗaɓɓitir sokkel',
      optional: 'Doole alaa',
      enterValueFirst: 'Naatnu njeñtal tawo.',
      couldNotSave: 'Waawaa danndude seedantaare.',
      remove: 'Ittu',
      getKey: 'Heɓo kiy',
      saving: 'Danndugol',
      pasteLabelKey: label => `Ɗakku caabi ${label}`
    },
    envActions: {
      credentialActions: 'Golle seedantaare',
      manageInKeys: 'Toppito e Keyji API',
      docs: 'Dokimaaɗe',
      hideValue: 'Suuɗu njaru',
      revealValue: 'Hollu njaru',
      replace: 'Waylu',
      set: 'Waɗ',
      clear: 'Momtu',
      actionsFor: label => `Baɗe ngam ${label}`
    },
    gateway: {
      loading: 'No loowa teelte damal...',
      unavailableTitle: 'Teelte damal keɓaaka',
      unavailableDesc: 'Ponto IPC deskop ngo hollataa teelte damal.',
      title: 'Jokkondiral damal',
      envOverride: 'Wayloore env',
      intro:
        'OpenAmer Deskop fuɗɗinoo damal mum nokkuure e defo. Huutoro damal woɗɗungal so a yiɗi ndee app toppita backend OpenAmer gollotooɗo tawo e masiŋ goɗɗo walla caggal proxy hoolnaaɗo. Suɓo profil les ɗoo ngam waɗde nde jogii host woɗɗungol mum.',
      appliesTo: 'Huutortoo e',
      allProfiles: 'Profilji fof',
      defaultConnection: 'Jokkondiral defo wonande profil kala ɗo alaa wayloore mum.',
      envOverrideTitle: 'Waylooji environ no toppitoo ndee seɗɗa deskop.',
      envOverrideDesc:
        'Momtu OPENAMER_DESKTOP_REMOTE_URL e OPENAMER_DESKTOP_REMOTE_TOKEN ngam huutoraade teelte danndaaɗe les ɗoo.',
      modeTitle: 'Mbaadi jokkondiral',
      localTitle: 'Damal nokkuure',
      localDesc: 'Fuɗɗin backend OpenAmer keeriɗo e localhost. Oo ko defo tee no golla e offline.',
      inheritTitle: 'Huutoro damal defo',
      inheritDesc: 'Ittu wayloore profil oo huutora jokkondiral defo.',
      remoteTitle: 'Damal woɗɗungal',
      remoteDesc: 'Jokku ndee shell deskop e backend OpenAmer woɗɗungal.',
      remoteAuthHint:
        'Damale jaɓɓaaɗe huutortoo OAuth walla innde kuutoro e finnde; ɗe jaɓɓaaɗe e maɓɓe ina mbaawi huutoraade token seɗɗa.',
      cloudDesc: 'Naatnu e OpenAmer Cloud gootal tee suɓo e agentji konte maa — alaa URL nde ɓeydata.',
      cloudSignIn: 'Naatnu e OpenAmer Cloud',
      cloudSignedIn: 'A naatii e OpenAmer Cloud',
      cloudNeedsSignIn: 'Naatnu e OpenAmer Cloud ngam tawaade agentji konte maa.',
      cloudSignedInDesc: 'A naatii. Suɓo agent les ɗoo; seɗɗa ndee hesɗitoto jaajde.',
      cloudAgentsTitle: 'Agentji maa',
      cloudOrgPickerTitle: 'Suɓo goomu',
      cloudOrgSelect: 'Suɓo',
      cloudOrgChange: 'Waylu fedde',
      cloudLoadingAgents: 'Hono loowaade wakillooji maa…',
      cloudNoAgents: {
        before: 'Alaa wakillooji ɗi tawaama e ndee konte. Sos gootol e nder',
        linkText: 'Portal OpenAmer',
        after: ', refti hesɗitin.'
      },
      cloudRefresh: 'Hesɗitin',
      cloudConnect: 'Jokkondir',
      cloudConnecting: 'Hono jokkondira…',
      cloudDiscoverFailed: 'Waawaani loowaade wakillooji OpenAmer Cloud maa',
      cloudConnectFailed: 'Waawaani jokkondirde e oon wakilli',
      cloudSignInFailed: 'Naatgol e OpenAmer Cloud falii',
      cloudSignedOutTitle: 'A yaltii e OpenAmer Cloud',
      cloudSignedOutMessage: 'Momtaama seesiyoŋ OpenAmer Cloud.',
      cloudConnectedTitle: 'Jokkondirii',
      cloudConnectedPill: 'Jokkondirii',
      cloudAgentProvisioning: 'Hono heblude…',
      remoteUrlTitle: 'URL woɗɗungel',
      remoteUrlDesc: 'URL base wonande ɓaawo dashboard woɗɗungel. Prefixe laabi ina mbaawi, misal /openamer.',
      probing: 'Hono ƴeewde no ndee gateway jaɓirta…',
      probeError: 'A waawaani yettaade ndee gateway tawo. Ƴeew URL ndee — laawol jaɓgol yaltoyi so nde jaabii.',
      signedIn: 'A naatii',
      signIn: 'Naatu',
      signOut: 'Yaltu',
      authTitle: 'Jaɓgol',
      authSignedInPassword: 'Ndee gateway huutortoo innde kuutoro e finnde. A naatii; seesiyoŋ o hesɗitoo e hoore mum.',
      authSignedInOauth: 'Ndee gateway huutortoo OAuth. A naatii; seesiyoŋ o hesɗitoo e hoore mum.',
      authNeedsPassword: 'Ndee gateway huutortoo innde kuutoro e finnde. Naatu ngam jaɓde ndee app desktop.',
      tokenTitle: 'Token seesiyoŋ',
      tokenDesc:
        'Token seesiyoŋ dashboard huutorteego ngam naatgol REST e WebSocket. Accu ɗum wooɗi ngam danndude token danndaaɗo.',
      savedToken: 'danndaaɗo',
      pasteSessionToken: 'Ɗemngo token seesiyoŋ',
      testRemote: 'Jarrib woɗɗere',
      saveForRestart: 'Danndu wonande fuɗɗitgol garowol',
      saveAndReconnect: 'Danndu e jokkondir kadi',
      diagnostics: 'Ƴeewndi',
      diagnosticsDesc: 'Hollu desktop.log e njuɓɓudi fiye maa — ina nafo so gateway falii fuɗɗaade.',
      openLogs: 'Uddit loguuji',
      incompleteTitle: 'Gateway woɗɗere timmaani',
      incompleteSignIn: 'Naatnu URL woɗɗungel e naatu ado waylude e woɗɗere.',
      sshErrUnreachable: 'A heɓaani host oo e SSH. Ƴeew host, port, e laylaytol maa.',
      sshErrAuth:
        'Jaɓgol SSH rewii. Loow key maa nder ssh-agent (ssh-add) walla waɗ IdentityFile nder ~/.ssh/config — OpenAmer ina doga ssh tawa wonaa hakkunde.',
      sshErrHostKey:
        'Key host oo WAYLII gila nde sosɗaa sakkitii. Tagngo ɗum ko eɗa teeŋti, refti dogu ssh-keygen -R <host> ndeen sos kadi.',
      sshErrNotInstalled:
        'OpenAmer heɓɓaani e host remote oo. Ɗoɓnu ɗum ton (curl -fsSL https://github.com/openamer/openamer/raw/main/scripts/install.sh | sh) walla waɗ laawol OpenAmer.',
      sshErrPlatform:
        'Platform remote oo wallaaka. Mode OpenAmer Desktop SSH ina walla host remote Linux, macOS, e Windows.',
      sshErrTimeout: 'Jokkondiral SSH timmii waktu. Host oo waawi wonde haaɓetaake walla ina ɗaanii.',
      sshErrUpdateRequired: 'Hesɓin OpenAmer e host remote oo ado jokkondirde e Desktop SSH.',
      sshErrUnknown: 'Jokkondiral SSH rewii.',
      incompleteToken: 'Naatnu URL remote e token session ado waylude e remote.',
      incompleteSignInTest: 'Naatnu URL remote e naatde ado jarrabde.',
      incompleteTokenTest: 'Naatnu URL remote e token session ado jarrabde.',
      enterUrlFirst: 'Naatnu URL remote ko adii.',
      restartingTitle: 'Jokkorde Gateway ina fuɗɗitoo',
      savedTitle: 'Teelte Gateway danndaama',
      restartingMessage: 'OpenAmer Desktop maa jokku e teelte danndaɗe — shell ina heddii golloo.',
      savedMessage: 'Danndaama ngam fuɗɗitagol garowol.',
      reachableTitle: 'Gateway remote ina heɓee',
      signedOutTitle: 'A yaltii',
      signedOutMessage: 'Sey Gateway remote momtaama.',
      failedLoad: 'Teelte Gateway loowaani',
      signInFailed: 'Naatgol waɗaani',
      signOutFailed: 'Yaltugol waɗaani',
      testFailed: 'Jarrabde Gateway remote waɗaani',
      applyFailed: 'Waawaani huutoraade teelte Gateway',
      saveFailed: 'Waawaani danndude teelte Gateway',
      sshTitle: 'Jokku e SSH',
      sshDesc:
        'OpenAmer ina fuɗɗinee e remote rewrude e SSH, ina tunnela e ndee app — alaa ko pot-ɗaa fuɗɗude walla feeñninde hoore-maa. Ina sokli naatgol SSH e key gollooɗo to host.',
      sshTrustHint: 'Key host araniyo feeñninaaɗo ina hoolaama, ina pinnaama; waylooji garooji ina udda.',
      sshHostDesc: 'user@host, walla alias Host iwde e ~/.ssh/config.',
      sshHostPick: 'Suɓo host…',
      sshHostPickDesc: 'Alias Host iwde e ~/.ssh/config, walla Custom ngam winndude ɗum.',
      sshHostCustom: 'Custom (naatnu e juuɗe)…',
      sshUserTitle: 'Kuutortooɗo',
      sshUserDesc: 'Meere = ~/.ssh/config walla kuutortooɗo maa jooni.',
      sshUserPlaceholder: 'iwde e ~/.ssh/config',
      sshPortDesc: 'Meere = 22 walla port ~/.ssh/config.',
      sshKeyTitle: 'Faylu identite',
      sshKeyDesc: 'Laawol key private. Meere = ssh-agent walla ~/.ssh/config.',
      sshOpenAmerPathTitle: 'Laawol OpenAmer (so yiɗɗaa)',
      sshOpenAmerPathDesc: 'Laawol timmungol e binary openamer remote. Meere = auto-detect.',
      sshTestConnection: 'Jarrab SSH',
      sshConnect: 'Jokku',
      sshButtonsHint: 'Danndude ina golloo e fuɗɗitagol garowol. Jokku ina jokku jooni.',
      sshIncompleteHost: 'Naatnu host SSH ado jokkude.',
      profileConnection: profile =>
        `Ceŋagol ngol huutortee tan so « ${profile} » woni sifforde hurmunde. Suɓo Huutoro damal woowaangal ngam momtude baylital mum.`,
      cloudTitle: 'OpenAmer Duule',
      cloudSignInTitle: 'OpenAmer Duule',
      cloudOrgRole: role => `Darnde: ${role}`,
      cloudConnectedTo: name => `Seŋii e ${name}.`,
      cloudStatusLabel: status => `Ngonka: ${status}`,
      signInWith: provider => `Seŋo e ${provider}`,
      authNeedsOauth: provider =>
        `Damal ngal huutortoo OAuth. Seŋo e ${provider} ngam yamirde ngal jaɓɓirgal ordinaateer.`,
      existingToken: value => `Seede goodɗo ${value}`,
      connectedTo: (baseUrl, version) => `Seŋii e ${baseUrl}${version ? ` · OpenAmer ${version}` : ''}`,
      sshHostTitle: 'Jaɓɓoowo',
      sshHostPickTitle: 'Jaɓɓoowo',
      sshPortTitle: 'Damal',
      sshOpenAmerPathPlaceholder: 'Heɓtinde hoore mum',
      sshReachable: (host, platform) => `Heɓotoo: ${host} (${platform}) — OpenAmer yiytaama`
    },
    keys: {
      loading: 'Ina loowa API keys e credentials...',
      failedLoad: 'Loowgol API keys rewii',
      empty: 'Alaa ko teelnaa e ndee cate tawo.'
    },
    mcp: {
      loading: 'Ina loowa MCP servers...',
      failedLoad: 'Loowgol config MCP rewii',
      nameRequiredTitle: 'Innde ina naamnaa',
      nameRequiredMessage: 'Hokku MCP server oo config key.',
      objectRequired: 'Config server ina foti wonde JSON object',
      invalidJson: 'MCP JSON moƴƴaani',
      saveFailed: 'Danndugol rewii',
      removeFailed: 'Ittugol rewii',
      gatewayUnavailableTitle: 'Gateway heɓetaake',
      gatewayUnavailableMessage: 'Sos gateway oo kadi ado loowde MCP.',
      reloadedTitle: 'Tools MCP loowaama kadi',
      reloadedMessage: 'Schema tools keso ina golla e turnuuji kesi.',
      reloadFailed: 'Loowgol MCP kadi rewii',
      savedTitle: 'MCP server danndaama',
      newServer: 'Server keso',
      reload: 'Loow MCP kadi',
      reloading: 'Ina loowa kadi...',
      emptyTitle: 'Alaa MCP servers',
      emptyDesc: 'Ɓeydu server stdio walla HTTP ngam hollirde tools MCP.',
      disabled: 'dartinaa',
      editServer: 'Waylu server',
      name: 'Innde',
      remove: 'Ittu',
      saveServer: 'Danndu server',
      test: 'Ƴeew jokkondiral',
      testing: 'Ina ƴeewa...',
      testFailed: 'Jokkondiral rewii',
      tabServers: 'Serveeruuji',
      savedMessage: name => `${name} huutortee caggal loowtagol MCP.`,
      serverJson: 'Sarwiis JSON',
      testOk: count => `Seŋii — ${count} kuutorgal${count === 1 ? '' : 's'} ena heɓoo`,
      enableServer: name => `Hurmin ${name}`,
      disableServer: name => `Dartin ${name}`,
      serverEnabled: name => `${name} hurminaama — huutortee e naatirɗe kese.`,
      serverDisabled: name => `${name} dartinaama — huutortee e naatirɗe kese.`,
      toggleFailed: name => `Waylugol ${name} woorii`,
      tabCatalog: 'Katalog',
      catalogLoading: 'Ina loowa katalog MCP...',
      catalogLoadFailed: 'Katalog MCP loowaani',
      catalogEmpty: 'Alaa ko heɓetee e katalog.',
      catalogInstalled: 'Fiɓɓaama',
      catalogEnabled: 'Gollinaama',
      catalogNeedsInstall: 'Ina sokli mahde',
      catalogInstall: 'Fiɓɓu',
      catalogInstalling: 'Ina fiɓɓa...',
      catalogInstallStarted: name => `Ena aafa ${name}... huutortee e naatirɗe kese so gasii.`,
      catalogInstallFailed: name => `Aafgol ${name} woorii`,
      catalogEnvPrompt: name => `${name} ena sokli humpito ceŋagol`,
      catalogEnvRequired: 'Naatnu totteeji sokli ɗii ado fiɓɓde.',
      capabilitySummary: (tools, prompts, resources) =>
        `${[`${tools} tools`, ...(prompts ? [`${prompts} prompts`] : []), ...(resources ? [`${resources} resources`] : [])].join(', ')} hurminaama`,
      statusConnecting: 'Ina jokkondira...',
      statusNeedsAuth: 'Ina sokli seedantaare',
      statusError: 'Juumre',
      statusOff: 'Ñifii',
      allServers: 'Serveeruuji fof',
      authenticatedTitle: 'Teeŋtinii',
      authenticatedMessage: (server, count) => `${server}: kuutorɗe ${count}`,
      waitingForBrowser: 'Ina habbii wanngorde...',
      authenticate: 'Teeŋtin',
      unsavedConnect: 'Danndaaka — danndu mcp.json ngam jokkondirde.',
      enableTool: tool => `Hurmin ${tool}`,
      disableTool: tool => `Dartin ${tool}`,
      noOutput: 'Alaa ko yalti tawo.'
    },
    model: {
      resetAllToMain: 'Rutta fof e mawɗo',
      auxiliaryDesc: 'Golle ballal ina kuutoroo model mawɗo e fuɗɗoode. Waɗ model keeriiɗo e kala golle ngam waylude.',
      setToMain: 'Waɗ e mawɗo',
      change: 'Waylu',
      autoUseMain: 'jaajinoo · huutoro model mawɗo',
      providerDefault: '(fuɗɗoode jaɓoowo)',
      fallbackAdd: 'Ɓeydu faawde',
      fallbackEmpty: 'Alaa modeluuji faawde — model fuɗɗoode huutortee so wonaa nde yani.',
      notInCatalog: 'wonaa e doggol model jaɓoowo oo — noddaali ina mbaawi faawde e deggere.',
      tasks: {
        vision: {
          label: "Yi'e",
          hint: 'Ƴeewndo natal'
        },
        web_extract: {
          label: 'Yaltinde web',
          hint: 'Uttugol hello'
        },
        compression: {
          label: 'Ɗippugol',
          hint: 'Ɗippugol kontekst'
        },
        skills_hub: {
          label: 'Sentral baɗe',
          hint: 'Yiylo baɗe'
        },
        approval: {
          label: 'Jaɓgol',
          hint: 'Jaɓgol jaajinoo e hakilo'
        },
        mcp: {
          hint: 'Ruttingol kuutorgal MCP',
          label: 'MCP'
        },
        title_generation: {
          label: 'Sosgol tiitoonde',
          hint: 'Tiitooɗe seeson'
        },
        curator: {
          label: 'Toppitiiɗo',
          hint: 'Ƴeewndo kuutoragol baɗe'
        }
      },
      loading: 'Ina loowa teelte modeel...',
      appliesDesc:
        'Ina nafoo e seɓe kesi. Huutora cuɓorde modeel wonnde e winndorde ngam waylude yeewtere gollotoonde law.',
      provider: 'Jaɓoowo',
      model: 'Modeel',
      applying: 'Ina huutora...',
      defaultsLabel: 'Killooji',
      reasoning: 'Hakkil',
      reasoningOff: 'Ñifii',
      defaultsFailed: 'Waɗaani danndude killooji modeel',
      auxiliaryTitle: 'Modeeli ballitooji',
      moaDesc:
        'Tey yee preset maɓɓeɗe ma fusi model dɔɔɓe teɓe Mixture of Agents. Aggregator ina eɓe model kuɗeɓe — ina run naasɓe step dɔɔɓe loop kuuɓe, ko most kos kaaɓɓe naɓɓeɓe provider dɔɔɓe.',
      staleAux: (count, names, provider) =>
        `${count} golle ballitooje ${count === 1 ? '' : 's'} (${names}) ina doga tawo e ${provider}, wonaa model maa mawɗo.`,
      otherProviders: 'provider dɔɔɓe',
      setDefault: 'Tey default',
      addPreset: 'Ɓeɓɓe preset',
      addReference: 'Ɓeɓɓe model manang',
      aggregator: 'Mooftoowo'
    },
    providers: {
      connectAccount: 'Jokkondir e konte',
      haveApiKey: 'A jogii API key wonki?',
      intro: 'Naatir e abonma — alaa API key ngam copy. OpenAmer ina waɗana ma naatgol e browser, ɗoo e app oo.',
      connected: 'Jokkondirii',
      collapse: 'Ɓoƴƴin',
      connectAnother: 'Jokkondir e jaɓoowo goo',
      otherProviders: 'Jaɓooɓe goɗɗe',
      disconnect: 'Taƴ',
      disconnectInTerminal: 'Taƴ (ina dogina yamiroore ittugol e terminal)',
      removedTitle: 'Konte ittaama',
      noProviderKeys: 'Alaa API key jaɓoowo woodi.',
      searchKeys: 'Yiylo jaɓooɓe…',
      noKeysMatch: 'Alaa jaɓoowo nanndi e yiylo maa.',
      localEndpoint: {
        title: 'Boɗɗe nokku / keeriiɗo',
        description: 'Hollu OpenAmer e boɗɗe kala jaɓɗe OpenAI (Zyphra, vLLM, llama.cpp, Ollama, ekn).'
      },
      loading: 'Ina loowa dokkooɓe...',
      removeConfirm: provider => `Momtu ${provider}?`,
      removeExternalGeneric: provider => `${provider} toppitaa ko e CLI mum — momtu ɗum toon.`,
      removeKeyManaged: provider => `${provider} teeltaa ko e helmere API. Momtu ɗum e Culle API.`,
      removeTerminalConfirm: (provider, command) =>
        `Taƴ seŋol ${provider}? Ɗum hurminat "${command}" e alluwal yamirooje ngam momtude humpito seŋorgo.`,
      removeTerminalRunning: provider => `Nana taƴa seŋol ${provider} e alluwal yamirooje…`,
      removedMessage: provider => `${provider} momtaama.`,
      failedRemove: provider => `Horiima momtude ${provider}`
    },
    toolsets: {
      openamerAuthSignIn: 'Naat',
      openamerAuthDoneTitle: 'OpenAmer Portal seŋii',
      openamerAuthDoneMessage: 'Backend abonema maa ngollii jooni.',
      openamerAuthFailed: 'Naatgol OpenAmer Portal timminaani',
      noApiKeyRequired: 'API key wonaa sokli.',
      postSetupInstalledHint: 'Ina waɗii. Waɗ setup kadi tan so huunde bonii.',
      postSetupRun: 'Waɗ setup',
      postSetupRerun: 'Waɗ setup kadi',
      postSetupInstalled: 'Ina waɗii',
      postSetupRunning: 'Ina waɗee…',
      postSetupStarting: 'Ina fuɗɗoo…',
      postSetupCompleteTitle: 'Setup timmii',
      postSetupErrorTitle: 'Setup timmii e juumle',
      webCapabilityUnset: 'Setaaka',
      webUseForSearch: 'Huutoro ngam yiylo',
      webUseForExtract: 'Huutoro ngam yaltinde',
      webUsedForSearch: 'Backend yiylo',
      webUsedForExtract: 'Backend yaltinde',
      loadingModels: 'Ina loowa katalog modele...',
      modelSectionTitle: 'Modele',
      modelInUse: 'Ina huutoree',
      modelDefault: 'ko adii',
      modelInactiveHint: 'Suɓo backend oo adii ngam waylude modele.',
      modelSelectedTitle: 'Modele suɓaama',
      terminalBackend: {
        sectionTitle: 'Backend gollal',
        loading: 'Ina ƴeewa backend gollal…',
        failedLoad: 'Waawaa loowde backend terminal',
        ready: 'Heerii',
        needsSetup: 'Ina sokli setup',
        unavailable: 'Alaa',
        inUse: 'Ina huutoree',
        selectedTitle: 'Backend suɓaama',
        needsSetupHint: 'A waawi suɓde backend oo jooni — yamirɗe ɗee mbaawaa gollaade haa setup timma.',
        selectedMessage: backend =>
          `Yamirooje ginorde yamirooje ena doga jooni rewrude e ${backend}. Ɗum kuutortee e naate kese.`,
        failedSelect: backend => `Horiima suɓaade ${backend}`
      },
      loadingConfig: 'Ina loowa konfiguraasiyoŋ',
      savedTitle: 'Seedantaagal danndaama',
      removedTitle: 'Seedantaagal momtaama',
      set: 'Settaama',
      notSet: 'Settaaka',
      selectedTitle: 'Dokkoowo suɓaama',
      failedLoad: 'Loowde konfiguraasiyoŋ kuutorgel waawaani',
      noProviderOptions: 'Kuutorgel ɗel alaa suɓe dokkooɓe — gollit ɗum, ɗum golloy e teelte maa jooni.',
      noProviders: 'Alaa dokkooɓe wonande kuutorgel ɗel jooni.',
      ready: 'Heerii',
      needsSignIn: 'Ina waɗɗi naatgol',
      needsSetup: 'Ina waɗɗi settaade',
      openamerIncluded: 'Ina heɓee e abonma OpenAmer — naat e OpenAmer Portal ngam gollitinde.',
      openamerAuthNeededTitle: 'Naat e OpenAmer Portal',
      savedMessage: key => `${key} hesɗitinaama.`,
      removedMessage: key => `${key} momtaama.`,
      failedSave: key => `Danndugol ${key} woorii`,
      failedRemove: key => `Momtugol ${key} woorii`,
      failedReveal: key => `Hollugol ${key} woorii`,
      removeConfirm: key => `Momtu ${key} e .env?`,
      selectedMessage: provider => `${provider} woni ko huutorteeɗo jooni.`,
      failedSelect: provider => `Suɓaade ${provider} woorii`,
      openamerAuthNeededMessage: provider =>
        `${provider} danndaama kono waawaa hurmindeede haa naat-ɗaa e Dammbugal OpenAmer.`,
      postSetupHint: step =>
        `Carwe caggal ɗee ena sokli aafgol gootol (${step}). Ena doga e ndee masiŋ — ena waawi juutde hojomaaji seeɗa.`,
      postSetupCompleteMessage: step => `${step} aafaama.`,
      postSetupErrorMessage: step => `Ƴeewto jaaynde ${step}.`,
      postSetupFailed: step => `Waawaa hurminde teeltol ${step}`,
      webSearchActive: backend => `Yiylo: ${backend}`,
      webExtractActive: backend => `Ittu: ${backend}`,
      webCapabilitySelectedMessage: (provider, capability) => `${provider} jooni ena toppitoo ${capability} geese.`,
      failedSelectCapability: provider => `Waawaa teeltaade ${provider}`,
      modelCount: count => `Misaal ${count}${count === 1 ? '' : 's'}`,
      modelSelectedMessage: model => `${model} kuutortee e naate kese.`,
      failedSelectModel: model => `Waawaa suɓaade ${model}`
    },
    sessions: {
      loading: 'Ina loowa waɗte danndaama…',
      archivedTitle: 'Waɗte danndaama',
      archivedIntro:
        'Yeewtee danndaama ina suuɗi e ɓalndu, kono ina jogii xibaaruuji mum fof. Ctrl/⌘-click yeewtere e ɓalndu ngam danndude nde.',
      emptyArchivedTitle: 'Alaa ko danndaama',
      emptyArchivedDesc: 'Danndu yeewtere ngam suuɗde nde ɗoo.',
      unarchive: 'Yaltin e danndorde',
      deletePermanently: 'Momtu haa abada',
      restored: 'Ruttitaama',
      autoArchiveTitle: 'Danndu jaajde yeewtee ɓooyɗe',
      autoArchiveDesc:
        'Danndu jaajde yeewtee ɗe memɗaa seeɗa. Yeewtee piinaaɗe danndaaka abada, hay huunde momtaaka — yeewtee danndaaɗe ɗoo tan njahi.',
      autoArchiveDaysLabel: 'Danndu ɓaawo',
      autoArchiveDaysUnit: 'balɗe ɗe huunde waɗaaka',
      autoArchiveFailed: 'Kesɗitinde danndu jaajde waawaani',
      defaultDirTitle: 'Direktori eɓɓoore tuugii',
      defaultDirDesc:
        'Waɗte kesi puɗɗotoo e dosol ngol so a suɓaani goɗɗum. Accu ɗum ko settaaka ngam huutoraade direktori galle maa.',
      defaultDirUpdated: 'Direktori eɓɓoore tuugii kesɗitaama — puɗɗo yeewtere kesere (Ctrl/⌘+N) ngam ɗum golloo.',
      change: 'Waylu',
      choose: 'Suɓo',
      clear: 'Momtu',
      notSet: 'Settaaka',
      failedLoad: 'Loowde waɗte danndaama waawaani',
      unarchiveFailed: 'Yaltin e danndorde waawaani',
      deleteFailed: 'Momtude waawaani',
      updateDirFailed: 'Kesɗitinde direktori tuugii waawaani',
      clearDirFailed: 'Momtude direktori tuugii waawaani',
      messages: count => `${count} ${count === 1 ? 'message' : 'messages'}`,
      deleteConfirm: title => `Momtu "${title}" haa abada? Ɗum waawaa firteede.`,
      defaultsTo: label => `Goowaaɗo mum ko ${label}.`
    },
    fieldLabels: FIELD_LABELS,
    fieldDescriptions: FIELD_DESCRIPTIONS,
    customEndpoints: {
      title: 'Taggoreeji cuɓaaɗi',
      delete: 'Momtu taggore',
      emptyTitle: 'Alaa taggoreeji cuɓaaɗi',
      emptyDesc: 'Ɓeydu taggore jaaɓndi e OpenAI ɗoo les',
      providerId: 'ID dokkoowo',
      endpointUrl: 'URL taggore',
      defaultModel: 'Moodel gonngal',
      apiKey: 'Sobbol API',
      useForNewChats: 'Huutora e yeewtere hesere',
      discover: 'Wade modɛl',
      newEndpoint: 'Endaapɔint kesi'
    },
    computerUse: {
      checking: 'Ɓooynta Ɓeŋn Computer Use…',
      installHint: 'Ɓiɲɲe backend cua-driver kaɓii hii ɗeƍɗe ndi màakinni.',
      screenRecording: 'Ɓoynta sikɛn',
      driverHealth: 'Teɲɲe driver',
      ready: 'Computer Use tɛɲɲi. Bii agent yiɲɲe ndi ɓooynta app e click fɔɲ.'
    },
    uninstall: {
      dangerZone: 'Zone danger',
      confirm: 'Jaɗɗɗe uninstall',
      action: 'Ittu OpenAmer',
      guiTitle: 'Uninstall Chat GUI ndi tan',
      guiDesc: 'Ɓiɲɲe app desktop hii. Agent OpenAmer, config maa, e chats maa diɲɲi.',
      guiConsequence: 'Chat GUI desktop (app hii e data maa)',
      liteTitle: 'Uninstall GUI + agent, kaɓii data maa',
      liteDesc: 'Ɓiɲɲe app e agent OpenAmer, amma kaɓii config, chats, e secrets maa ɗeƍɗe reinstall kuture.',
      liteConsequence: 'Chat GUI e agent OpenAmer (config, chats, e secrets diɲɲi)',
      fullTitle: 'Uninstall fulu',
      fullDesc: 'Ɓiɲɲe app, agent, e data user fulu - config, chats, baɗɗe scheduled, secrets, logs.',
      fullConsequence:
        'FULU - Chat GUI, agent OpenAmer, e config maa fulu, chats maa fulu, secrets maa fulu, e logs maa fulu'
    },
    billingUi: {
      threshold: 'Seɓɓere',
      thresholdAria: 'Seɓɓere auto-refill',
      reloadTo: 'Reload wata',
      reloadToAria: 'Wata reload auto-refill',
      turnOffQuestion: 'Ɓiɲɲe auto-refill?',
      turnOff: 'Ɓiɲɲe',
      disable: 'Daaƴto',
      openVerification: 'Uddit hello teeŋtinagol',
      dismiss: 'Hunto',
      waiting: 'Ina fadii jokkol teeŋtinagol…',
      verifyToContinue: 'Teeŋtin ngam jokkude',
      openPortal: 'Uddit damal',
      currentPlan: 'Peewel jooni',
      scheduled: 'Waɗaaɗo sahaa',
      downgrade: 'Jippinde',
      backToBilling: 'Rutto e njoɓdi',
      plans: 'Peeje',
      noPlans: 'Alaa peeje ɗe mbaɗɗaa waylude e majje jooni.',
      tryAgain: 'Eto kadi'
    },
    memoryProvider: {
      loadFailed: error => `Teelte jaaltinoowo ciftorgol loowaani: ${error}`,
      retry: 'Eto kadi',
      loading: 'Ina looɓa teelte jaaltinoowo ciftorgol...',
      settingsTitle: label => `Teelte ${label}`,
      pillSet: label => `${label} waɗaama`,
      pillUnset: label => `${label} waɗaaka`,
      fullConfig: 'Konfig timmuɗo…'
    }
  },
  fileMenu: {
    revealFileManager: 'Uddit folda jogiinde',
    revealInSidebar: 'Hollu e lekki fiilde',
    copyPath: 'Natto laawol',
    copyRelativePath: 'Natto laawol relatif',
    rename: 'Waylu innde…',
    delete: 'Momtu',
    renameTitle: 'Waylu innde',
    renameLabel: 'Innde hesere',
    deleteBody: 'Ɗum na ittoyee e Trash — a waawi artirde ɗum ton.',
    pathCopied: 'Laawol nattaama',
    revealFinder: 'Hollu nder Finder',
    revealExplorer: 'Hollu nder File Explorer',
    deleteTitle: name => `Momtu ${name}?`
  },
  language: {
    label: 'Ɗemngal',
    description: 'Suɓo ɗemngal ngal gisawal desktop.',
    saving: 'Ina danndi ɗemngal…',
    saveError: 'Hesɗitinde ɗemngal yani',
    switchTo: 'Waylu ɗemngal',
    searchPlaceholder: 'Yiylo ɗemɗe…',
    noResults: 'Alaa ɗemɗe heɓaaɗe'
  },
  common: {
    apply: 'Huutora',
    back: 'Rutto',
    save: 'Danndu',
    saving: 'Ina danndee…',
    cancel: 'Haaytu',
    change: 'Waylu',
    choose: 'Suɓo',
    clear: 'Momtu',
    close: 'Uddu',
    collapse: 'Uɗnu',
    confirm: 'Teeŋtin',
    connect: 'Seŋo',
    connecting: 'Ina seŋoo…',
    continue: 'Jokku',
    copied: 'Njaɓɓaama',
    copy: 'Njaɓɓu',
    copyFailed: 'Njaɓɓugol yani',
    delete: 'Momtu',
    docs: 'Dokimaaɗe',
    done: 'Timmi',
    error: 'Juumre',
    expand: 'Yaajnu',
    failed: 'Yani',
    formatJson: 'Mbaɗtu JSON',
    free: 'Felo',
    loading: 'Ina loowa…',
    notSet: 'Settaaka',
    refresh: 'Hesɓitin',
    remove: 'Ittu',
    replace: 'Lornu',
    retry: 'Eto kadi',
    run: 'Hurmin',
    send: 'Neldu',
    set: 'Setu',
    skip: 'Diw',
    update: 'Hesɓitu',
    on: 'Udditii',
    off: 'Daaƴii',
    tryHint: term => `Ƴeewndo “${term}”`
  },
  modelPicker: {
    search: 'Seɗɗita jaɓɓotooɓe e modele...',
    noModels: 'Alaa modele heɓaaɗe.',
    addProvider: 'Ɓeydu jaɓɓotoowo',
    loadFailed: 'Waawaa loowde modele',
    noAuthenticatedProviders: 'Alaa jaɓɓotooɓe seedinaaɓe.',
    proNeedsSubscription: 'Modele Pro ina keewi abonma OpenAmer yoɓaaɗo.',
    free: 'Yotto',
    freeTier: 'Dannge yotto',
    priceTitle: 'Njaram naatgol / yaltinol e miliyoŋ token',
    wasPrice: 'wonnoo',
    title: 'Waylu model',
    current: 'jooni:',
    unknown: '(anndaaka)',
    pro: 'Karallaagal'
  },
  modelVisibility: {
    title: 'Modele',
    search: 'Yiylo modele',
    noAuthenticatedProviders: 'Alaa jaɓɓotooɓe seedinaaɓe.',
    addProvider: 'Ɓeydu jaɓɓotoowo…'
  },
  shell: {
    windowControls: 'Kontorol windo',
    paneControls: 'Kontorol panel',
    appControls: 'Kontorol ñiiɓirde',
    modelMenu: {
      search: 'Yiylo modele',
      noModels: 'Alaa modele heɓaaɗe',
      editModels: 'Waylu Modele…',
      refreshModels: 'Hesɗitina Modele',
      fast: 'Yaɓɓu'
    },
    modelOptions: {
      noOptions: 'Alaa cuɓe e ndee modele',
      options: 'Cuɓe',
      thinking: 'Miijo',
      fast: 'Yaɓɓu',
      effort: 'Doole',
      minimal: 'Seeɗa',
      low: 'Les',
      medium: 'Hakkunde',
      high: 'Toowɗo',
      xhigh: 'Toowɗo sanne',
      max: 'Ɓurɗo',
      updateFailed: 'Hesɗitinde cuɓe modele yanii',
      fastFailed: 'Hesɗitinde mbaydi yaɓɓu yanii',
      ultra: 'Ɓurɗum'
    },
    gatewayMenu: {
      gateway: 'Laawol',
      connected: 'Jokkondirii',
      connecting: 'E jokkondira',
      offline: 'Alaa e laylaytol',
      inferenceReady: 'Teeŋgol heɓiima',
      inferenceNotReady: 'Teeŋgol heɓaani',
      checkingInference: 'Teeŋgol ina ƴeewee',
      disconnected: 'Taƴaama',
      openSystem: 'Uddit panel njuɓɓudi',
      connection: label => `Verbindung: ${label}`,
      recentActivity: 'Golle ɓennuɗe',
      viewAllLogs: 'Ndaar loguuji fof →',
      messagingPlatforms: 'Pulpit nelaaɗi'
    },
    statusbar: {
      openStarmap: 'Uddit graf memori',
      turnRunning: 'Ina doga',
      currentTurnElapsed: 'Jiiɓru jooni ɓennii',
      contextUsage: 'Kuutoragol konteks',
      contextUsagePanel: {
        categories: {
          conversation: 'Yewtere',
          memory: 'Memori',
          rules: 'Doosɗe',
          skills: 'Baŋeeji',
          subagent_definitions: 'Firooji soojaaɓe',
          system_prompt: 'Sakkitol siistem',
          tool_definitions: 'Firooji kuutorɗe',
          mcp: 'MCP'
        },
        empty: 'Alaa keɓe konteks haa jooni',
        loading: 'Ina loowa seerndugol…',
        title: 'Kuutoragol konteks',
        percentFull: percent => `${percent}% Heewi`,
        tokenSummary: (used, max) => `${used} / ${max} Tokenuuji`
      },
      openContextUsage: 'Uddit seerndugol kuutoragol konteks',
      session: 'Sesa',
      runtimeSessionElapsed: 'Sesa gollal ɓennii',
      yoloOn: 'YOLO ena golloo — ina jaɓa komandaaji bonɗi jaajotoo. Ñiiɓir ngam ñifde. Shift+click wayla ɗum e fof.',
      yoloOff: 'YOLO ñifii — ñiiɓir ngam jaɓde komandaaji bonɗi jaajotoo. Shift+click wayla ɗum e fof.',
      modelNone: 'walaa',
      noModel: 'model alaa',
      switchModel: 'Waylu model',
      openModelPicker: 'Uddit suɓorde model',
      modelPinned: 'a ñiiɓni ɗum; yeewtere keso huutortoo ɗum wonande default Teelte',
      unknown: 'anndaaka',
      restart: 'Fuɗɗito',
      update: 'Kesɗitina',
      updateInProgress: 'Kesɗitina ina yahra',
      commitsBehind: (count, branch) => `${count} bayle${count === 1 ? '' : 's'} caggal ${branch}`,
      desktopVersion: version => `OpenAmer Biro yamre ${version}`,
      backendVersion: version => `Gollirɗo caggal yamre ${version}`,
      clientLabel: version => `Client v${version}`,
      connectionSsh: host => `SSH: ${host}`,
      connectionRemote: host => `Goɗɗuɗo: ${host}`,
      connectionCloud: host => `Duulere: ${host}`,
      connectionCloudTooltip: host => `Verbunden mit OpenAmer Cloud unter ${host} · zum Verwalten klicken`,
      connectionSshTooltip: host => `Über SSH verbunden mit ${host} · zum Verwalten klicken`,
      connectionRemoteTooltip: host => `Verbunden mit Remote-Backend ${host} · zum Verwalten klicken`,
      backendLabel: version => `Backend v${version}`,
      commit: sha => `Commit ${sha}`,
      branch: branch => `Branch ${branch}`,
      closeCommandCenter: 'Uddu Nokku Yamiroore',
      openCommandCenter: 'Uddit Senta Yamiroore',
      showTerminal: 'Hollu Terminal',
      hideTerminal: 'Suuɗ Terminal',
      gateway: 'Damal',
      gatewayReady: 'hebilma',
      gatewayNeedsSetup: 'sokli hebilgol',
      gatewayChecking: 'ina ƴeewa',
      gatewayConnecting: 'ina jokkondira',
      gatewayOffline: 'al seŋngo',
      gatewayRestarting: 'ina fuɗɗitoo...',
      gatewayTitle: 'Ngonka damal inference OpenAmer',
      agents: 'Wakiiliiɓe',
      closeAgents: 'Uddu wakiiliiɓe',
      openAgents: 'Uddit wakiiliiɓe',
      subagents: count => `${count} balloowo les${count === 1 ? '' : 's'}`,
      failed: count => `${count} woorii`,
      running: count => `${count} ina yahra`,
      cron: 'Toppitoowo sahaa',
      openCron: 'Uddit golle cron',
      webhooks: 'Kewuuji web',
      openWebhooks: 'Uddit kewuuji web',
      starmap: 'Natal siftorde',
      modelTitle: (provider, model) => `Modila · ${provider}: ${model}`,
      providerModelTitle: (provider, model) => `${provider} · ${model}`
    },
    approvalMode: {
      title: 'Mbaadi jaɓgol',
      ariaLabel: mode => `Genehmigungsmodus: ${mode}`,
      manual: 'Juuɗe',
      manualDescription: 'Naamnu ado golle ɗe sokli jaɓgol',
      smart: 'Gannduɗo',
      smartDescription: "E hoore mum yi'ita golle, naamnu so ina sokli",
      off: 'Ñifaa',
      offDescription: 'Dog alaa naamnal jaɓgol'
    }
  },
  rightSidebar: {
    aria: 'Palal ñaamo',
    panelsAria: 'Panneeji palal ñaamo',
    files: 'Siistem fiilde',
    noFolderSelected: 'Alaa dosol suɓaaɗo',
    changeCwdTitle: 'Waylu dosol gollal',
    remotePickerTitle: 'Suɓo dosol woɗɗol',
    remotePickerDescription: 'Yiy dosooji e backend jokkondirɗo.',
    remotePickerSelect: 'Suɓo dosol',
    openFolder: 'Uddit dosol',
    refreshTree: 'Hesɓin lekki',
    collapseAll: 'Mutlin dosooji fof',
    previewUnavailable: 'Preview alaa',
    noProjectTitle: 'Alaa eɓɓo',
    noProjectBody: 'Uddit eɓɓo ngam yiyde fiilde mum e ƴeewde waylooji.',
    terminal: 'Ginorde yamirooje',
    folderTip: cwd => `${cwd} — dobo ngam waylude runngere`,
    couldNotPreview: path => `Vorschau für ${path} konnte nicht geladen werden`,
    noProjectOpen: 'Alaa eɓɓo udditaaɗo',
    noDiffs: 'Alaa ceerndi',
    unreadableTitle: 'Waawaa jaŋde',
    unreadableBody: error => `Dieser Ordner konnte nicht gelesen werden (${error}).`,
    emptyTitle: 'Alaa huunde',
    emptyBody: 'Ndee folda alaa huunde.',
    treeErrorTitle: 'Juumre lekki',
    treeErrorBody: 'Lekki piille heɓii juumre e ɓannginde ndee folda.',
    tryAgain: 'Etu kadi',
    loadingTree: 'Loowgol lekki piille',
    loadingFiles: 'Loowgol piille',
    terminalHide: 'Suuɗ terminal',
    terminalsAria: 'Terminaluuji',
    terminalNew: 'Terminal keso',
    terminalCloseOthers: 'Uddu goɗɗi',
    terminalCloseAll: 'Uddu fof',
    addToChat: 'Ɓeydu e yeewtere'
  },
  profiles: {
    allProfiles: 'Profilji fof',
    showAllProfiles: 'Hollu profilji fof',
    manageProfiles: 'Toppitu profilji…',
    color: 'Noone…',
    autoColor: 'Jaajotoo',
    noProfiles: 'Alaa profilji tawo.',
    selectPrompt: 'Suɓo profil ngam yiyde kabaruuji mum.',
    refresh: 'Hesɗitina profilji',
    refreshing: 'Ina hesɗitina profilji',
    defaultBadge: 'Fuɗɗoode',
    rename: 'Waylu innde',
    renameMenu: 'Waylu innde…',
    editSoul: 'Feewnu SOUL.md…',
    copySetup: 'Natto setar',
    copying: 'Ina natta...',
    modelLabel: 'Moodel',
    skillsLabel: 'Gannde',
    notSet: 'Setaaka',
    soulDesc: 'Sistem prompt e yamire neɗɗo ɗi mbaɗaa e nder profil nde.',
    soulOptional: 'Ko yiɗaa',
    soulPlaceholderCloned: 'Nattaama',
    soulPlaceholderEmpty: 'Alaa e mum',
    unsavedChanges: 'Wayla ɗi ndokkaaka',
    loadingSoul: 'Ina loowa SOUL.md...',
    emptySoul: 'SOUL.md alaa e mum — fuɗɗo winndude neɗɗo...',
    saving: 'Ina ndokka...',
    saveSoul: 'Ndokka SOUL.md',
    deleteTitle: 'Momtu profil?',
    deleteDescPrefix: 'Ɗum momtay',
    deleteDescMid: 'e itta',
    deleteDescSuffix: 'dosiyee nden. Ɗum waawaa ruttude.',
    deleting: 'Ina momta...',
    createDesc: 'Profilji ko taariindi OpenAmer ceertuɗi: setar, gannde e SOUL.md ceertuɗi.',
    nameLabel: 'Innde',
    cloneFrom: 'Natto ummoraade e',
    cloneFromNone: 'Alaa (boowal)',
    cloneFromDesc: 'Ina natta setar, gannde e SOUL.md immorde e profil suɓaaɗo.',
    cloneFromDefault: 'Natto ummoraade e default',
    close: 'Uddit porofilaaji',
    nameHint: 'Letraaji tokoosi, limle, hyphen, e underscore. Ina haani fuɗɗaade e letra walla limre.',
    title: 'Porofilaaji',
    search: 'Yiylo porofilaaji...',
    loading: 'Ina loowa porofilaaji...',
    newProfile: 'Porofil keso',
    count: count => `${count} ${count === 1 ? 'profile' : 'profiles'}`,
    switchToProfile: name => `Yah to ${name}`,
    actionsFor: name => `Baɗe ngam ${name}`,
    colorFor: name => `Goobu ngam ${name}`,
    setColor: color => `Suɓo goobu ${color}`,
    default: 'defo',
    skills: count => `${count} ${count === 1 ? 'skill' : 'skills'}`,
    env: 'taariindi',
    soulPlaceholder: mode => `Tinndinoore yuɓɓo / jikku ngal heftinirde.
Accu ɗum meho ngam reende goowaaɗo ${mode}.`,
    cloneFromDefaultDesc: 'Natto konfig, keɓe, e SOUL.md ummoraade e profil defo maa.',
    invalidName: hint => `Innde jaɓaaka. ${hint}`,
    nameRequired: 'Innde ina naamnii.',
    creating: 'Sosgol...',
    createAction: 'Sos profil',
    renameTitle: 'Waylu innde profil',
    renameDescPrefix: 'Waylugol innde hesɗitinta direktori profil e binndanɗe wrapper kala e nder',
    renameDescSuffix: '.',
    newNameLabel: 'Innde keso',
    renaming: 'Waylude innde...',
    created: 'Profil sosaa',
    renamed: 'Innde profil waylaama',
    deleted: 'Profil momtaama',
    setupCopied: 'Yamiroore setup nattaama',
    soulSaved: 'SOUL.md dannditaama',
    failedLoad: 'Waawaa loowde profiluuji',
    failedDelete: 'Waawaa momtude profil',
    failedCopy: 'Waawaa nattude yamiroore setup',
    failedLoadSoul: 'Waawaa loowde SOUL.md',
    failedSaveSoul: 'Waawaa danndude SOUL.md',
    failedCreate: 'Waawaa sosde profil',
    failedRename: 'Waawaa waylude innde profil'
  },
  cron: {
    deleteDescPrefix: 'Ɗum ittay',
    deleteDescSuffix: 'haa poomaa. Ngal dartoto fiyde law.',
    deleting: 'Ina itta...',
    resumed: 'Cron fuɗɗitaama',
    paused: 'Cron dartinaama',
    triggered: 'Cron fiytaama',
    deleted: 'Cron ittinaama',
    created: 'Cron sosaa',
    updated: 'Cron hesɗitinaama',
    failedLoad: 'Waawaani loowde golle cron',
    failedUpdate: 'Waawaani hesɗitinde golle cron',
    failedTrigger: 'Waawaani fiyde golle cron',
    failedDelete: 'Waawaani ittude golle cron',
    failedSave: 'Waawaani danndude golle cron',
    editTitle: 'Waylu golle cron',
    createTitle: 'Golle cron keso',
    editDesc: 'Hesɗitin eɓɓo, yamirde, walla nokku neldugol. Waylooji ina mbaɗee e doggol garngol.',
    createDesc: 'Eɓɓo yamirde ngam doggude jaajde. Huutoro sifaa cron walla konngol tago ngal wano "kala 15 minit".',
    nameLabel: 'Innde',
    namePlaceholder: 'Habaru subaka',
    promptLabel: 'Yamirde',
    promptPlaceholder: 'Waɗto koɗtol e ɗerewol Slack ɗe nanndaani, neldu mi imeel 5 ɓurɗe...',
    frequencyLabel: 'Ɗuɓɓo',
    deliverLabel: 'Neldu to',
    deliverNeedsHomeChannel: 'waɗ kanal galle adii',
    modelLabel: 'Moodel',
    modelDefault: 'Ko woni (moodel winndere)',
    customScheduleLabel: 'Eɓɓo keeriingo',
    customPlaceholder: '0 9 * * * walla balɗe golle e 9 subaka',
    customHint: 'Sifaa Cron, walla konngi wano "kala sahaa" walla "balɗe golle e 9 subaka".',
    optional: 'Ko cuɓaa',
    promptRequired: 'Yamirde ina sokli.',
    promptScheduleRequired: 'Yamirde e eɓɓo ina sokli.',
    scheduleRequired: 'Eɓɓo ina sokli.',
    scriptOnlyEditHint: 'Golle script tan (aldaa yamirde AI). ID golle:',
    saveChanges: 'Danndu waylooji',
    createAction: 'Sos cron',
    tabs: {
      jobs: 'Golle',
      blueprints: 'Pilanuuji'
    },
    blueprints: {
      tab: 'Pilanuuji',
      startFrom: 'Fuɗɗoo e',
      custom: 'Aada',
      subtitle: 'Otomatik kolte',
      dialogDesc: 'Naatnu humpito tee eɗɗo nde.',
      scheduleIt: 'Eɗɗo nde',
      scheduling: 'Eɗɗagol...',
      scheduled: 'Pewe eɗɗaama',
      loading: 'Loowgol peeje...',
      failedLoad: 'Loowde peeje jaɓaani',
      emptyTitle: 'Alaa peeje',
      emptyDesc: 'Alaa peewe otomaasiyoŋ e ndee ɓaawo.'
    },
    close: 'Uddu cron',
    title: 'Golle ɗe mbaɗata e sahaa',
    count: count => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    search: 'Yiylo golle cron...',
    loading: 'Loowde golle cron...',
    states: {
      enabled: 'Ina gollaa',
      scheduled: 'Ina e sahaa',
      running: 'ina doga',
      paused: 'dartinaama',
      disabled: 'ina ñifaa',
      error: 'Juumre',
      completed: 'Timmii'
    },
    deliveryLabels: {
      local: 'Deskop oo',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack',
      email: 'Iimeel'
    },
    scheduleLabels: {
      daily: 'Ñalnde kala',
      weekdays: 'Ñalɗi golle',
      weekly: 'Yontere kala',
      monthly: 'Lewru kala',
      hourly: 'Waktu kala',
      'every-15-minutes': 'Kala minit 15',
      custom: 'Feere'
    },
    scheduleHints: {
      daily: 'Ñalnde kala e 9:00 subaka',
      weekdays: 'Aaɓnde haa Jumaa e 9:00 subaka',
      weekly: 'Kala Aaɓnde e 9:00 subaka',
      monthly: 'Ñalawma gadano lewru kala e 9:00 subaka',
      hourly: 'E hoore waktu kala',
      'every-15-minutes': 'Kala minit 15',
      custom: 'Sintaksis Cron walla ɗemngal tago'
    },
    days: {
      '0': 'Ahati',
      '1': 'Atini',
      '2': 'Talaata',
      '3': 'Alarba',
      '4': 'Alhamisa',
      '5': 'Jumaa',
      '6': 'Asibti',
      '7': 'Ahati'
    },
    dayFallback: value => `ñalawma ${value}`,
    everyDayAt: time => `Kala ñalawma e ${time}`,
    weekdaysAt: time => `Ñalɗi golle e ${time}`,
    everyDayOfWeekAt: (day, time) => `Kala ${day} e ${time}`,
    monthlyOnDayAt: (dayOfMonth, time) => `Kala lewru ñalnde ${dayOfMonth} e waktu ${time}`,
    topOfHour: 'E hoore kala waktu',
    everyHourAt: minute => `Kala waktu e :${minute}`,
    newCron: 'Cron keso',
    emptyDescNew: 'Toɓɓin ɗaɗol ngam dogde e ɗaɗol Cron. OpenAmer dogata ɗum, neldat njeñtuɗi to nokku mo suɓotaa.',
    emptyDescSearch: 'Etaa ɗaɗol yiylo njaajngol.',
    emptyTitleNew: 'Alaa golle toɓɓinaaɗe haa jooni',
    emptyTitleSearch: 'Alaa nanndi',
    last: 'Cakkitiiɗo:',
    next: 'Aroowo:',
    noRuns: 'Alaa doggol haa jooni',
    manage: 'Toppitaa',
    showRuns: 'Hollu doggol',
    hideRuns: 'Suuɗ doggol',
    runHistory: 'Daartol doggol',
    actionsFor: title => `Baɗe ${title}`,
    actionsTitle: 'Golle cron',
    resume: 'Jokkude cron',
    pause: 'Dartinde cron',
    resumeTitle: 'Jokkude',
    pauseTitle: 'Dartinde',
    triggerNow: 'Fuɗɗin jooni',
    edit: 'Waylu cron',
    deleteTitle: 'Momtu gol cron?',
    runOk: 'Moƴƴi',
    runFailed: 'Ronkii'
  },
  composer: {
    urlPlaceholder: 'https://example.com/post',
    urlHintPre: 'Naatnu URL timmuɗo, yeru:',
    attach: 'Ɓoɗnu',
    attachmentOnly: 'Yiltal ɓoɗnaangal tan',
    emptyTurn: 'Yiltal meere',
    editingInComposer: 'Waylude e winndirde',
    editingQueuedInComposer: 'Waylude yiltal e doggol e winndirde',
    queueEdit: 'Waylu',
    queueSendNext: 'Jokkoy',
    queueSend: 'Neldu',
    queueDelete: 'Momtu',
    queueResume: 'Jokku',
    queueResumeTip: 'Dartinaama sabu Dartol — jokku neldugol yiltal ɗi ɗiɗaani',
    queueStuckTitle: 'Odal ɗiɗaangal neldaaka',
    queueStuckBody: 'Yiltal ɗiɗaangal luttiima e waasde neldugol. Ina heddii e doggol — eto neldugol nde kadi.',
    previewUnavailable: 'Yiytorde alaa',
    dictating: 'Diktaade',
    preparingAudio: 'Ina hebla senndol',
    speakingResponse: 'Ina haala jaabawol',
    readingAloud: 'Ina jannga haa nantee',
    themeSuggestions: 'Wasiyaaji theme desktop',
    noMatchingThemes: 'Alaa theme jahruɗe.',
    themeTryPre: 'Eto',
    themeTryPost: '.',
    attachLabel: 'Ɓoɗnu',
    files: 'Piilde…',
    folder: 'Folda…',
    images: 'Natal…',
    pasteImage: 'Ɗoƴƴu natal',
    promptSnippets: 'Ɗooɗe wasiyaaji…',
    tipPre: 'Wasiya: winndu',
    tipPost: 'ngam jaŋtaade piilde nder layru.',
    snippetsTitle: 'Ɗooɗe wasiyaaji',
    snippetsDesc: 'Suɓo wasiya fuɗɗorde ngam jolnude e winndirde.',
    dropFiles: 'Jolnu piilde ngam ɓoɗnude',
    dropSession: 'Jolnu ngam jokkude ndee yeewtere',
    snippets: {
      codeReview: {
        label: 'Ƴeewndo koode',
        description:
          'Ƴeewndo wayloore jooni ngam caɗeele jokkondirɗe, haalaaji keeriiɗi ɗi cifaa, e jarribooji ŋakkuɗi.',
        text: 'Tiiɗno ƴeew ndee ngam bongooji, caɗeele jokkondirɗe, e jarribooji ŋakkuɗi.'
      },
      implementationPlan: {
        label: 'Feere gollal',
        description: 'Waɗ laawol ado memde code ngam diff heddii e fokkus.',
        text: 'Tiiɗno waɗ feere gollal juutnde ado waylude code.'
      },
      explainThis: {
        label: 'Famnu ɗum',
        description: 'Famnu no code suɓaaɗo gollirta, jokkondir e filee teeŋtuɗe ɗee.',
        text: 'Tiiɗno famnu no ɗum gollirta, hollu lam filee teeŋtuɗe ɗee.'
      }
    },
    message: 'Nelal',
    wakingProfile: profile => `${profile} wird aufgeweckt…`,
    placeholderStarting: 'Fuɗɗoraade OpenAmer...',
    placeholderReconnecting: 'E jokkondirde kadi e OpenAmer...',
    placeholderFollowUp: 'Neldu jokkol',
    newSessionPlaceholders: [
      'Was bauen wir?',
      'Gib OpenAmer eine Aufgabe',
      'Was beschäftigt dich?',
      'Beschreibe, was du benötigst',
      'Was sollen wir angehen?',
      'Frage alles',
      'Beginne mit einem Ziel'
    ],
    followUpPlaceholders: [
      'Folgefrage senden',
      'Mehr Kontext hinzufügen',
      'Anfrage verfeinern',
      'Wie geht es weiter?',
      'Mach weiter',
      'Gehe einen Schritt weiter',
      'Anpassen oder fortfahren'
    ],
    startVoice: 'Fuɗɗu yeewtere daande',
    queueMessage: 'Neldu e doggol',
    steer: 'Arɗu gollal jooni',
    stop: 'Dartu',
    send: 'Neldu',
    speaking: 'E haalde',
    transcribing: 'E winndude haala',
    thinking: 'E miijude',
    muted: 'Deƴƴinaama',
    listening: 'E heɗaade',
    muteMic: 'Deƴƴin mikrofoon',
    unmuteMic: 'Uddit mikrofoon',
    stopListening: 'Dartu heɗaade, neldu',
    stopShort: 'Dartu',
    endConversation: 'Timmin yeewtere daande',
    endShort: 'Timmin',
    stopDictation: 'Dartin dikte',
    transcribingDictation: 'Winndude dikte',
    voiceDictation: 'Dikte e daande',
    speakReplies: 'Janngude jaabawuuji e daande',
    stopSpeakingReplies: 'Dartin janngude jaabawuuji e daande',
    lookupLoading: 'E ɗaɓɓude...',
    lookupNoMatches: 'Alaa ko nanndi.',
    lookupTry: 'Eto',
    lookupOr: 'walla',
    commonCommands: 'Yamiruuji ɓurɗi heewde',
    hotkeys: 'Kisiyeeji jaawɗi',
    helpFooter: 'uddita panel timmungal · backspace ina momta',
    commandDescs: {
      '/help': 'limtol timmungol yamiruuji + kisiyeeji jaawɗi',
      '/clear': 'fuɗɗo seɓu keso',
      '/resume': 'jokku seɓu ɓennungu',
      '/details': 'toppit tanngu tinndi binndol',
      '/copy': 'natto cuɓtagol walla nulal balloowo sakkiiɗo',
      '/quit': 'yaltu openamer'
    },
    hotkeyDescs: {
      'composer.mention': 'tuugnorgal piilaaɗi, dosiyeeji, urls, git',
      'composer.slash': 'palet yamiruuji slash',
      'composer.help': 'ndee ballal law (momtu ngam uddude)',
      'composer.sendNewline': 'neldu · Shift+Enter ngam linjel kesel',
      'composer.sendQueued': 'neldu laawol garngol e doggol',
      'keybinds.openPanel': 'laabi kiɓɓe fof',
      'composer.cancel': 'udd popover · haaytu doggol',
      'composer.history': 'tiindoo popover / daartol'
    },
    attachUrlTitle: 'Ɗaɓɓit URL',
    attachUrlDesc: 'OpenAmer maa wujju hello ngoo o naatna ɗum wonde jokkondiral ngam ndee laawol.',
    queued: count => `${count} E doggol`,
    queuedPaused: count => `${count} E doggol — dartinaama`,
    attachments: count => `${count} ɓeydital${count === 1 ? '' : 's'}`,
    previewLabel: label => `Yiytindo ${label}`,
    couldNotPreview: label => `Vorschau für ${label} konnte nicht geladen werden`,
    removeAttachment: label => `${label} entfernen`,
    url: 'URL…',
    promptLab: {
      title: 'Ɓaaɗo prompt',
      description: 'Ƭeɓɓe, wɗeeƃe topic, walla kaɓɓe ngaɗɓe prompt maaɗo.',
      searchPlaceholder: 'Ƭop prompt',
      saved: 'Prompt maaɗe',
      savedEmpty: 'Prompt maaɗe baɗo kɔn',
      topicsTitle: 'Topic',
      showLess: 'Ɓeeg kɔrɗe',
      showMore: 'Ɓeeg kɔnɗe',
      filterAll: 'Hepte',
      filterCore: 'OpenAmer',
      filterOwn: 'Ngaɗɓe',
      empty: 'Prompt baɗo fere',
      emptyHint: 'Ƃaaɗo topic kalɓe walla ɓeɓɓe ɬeɓɓe.',
      newPrompt: 'Prompt keset',
      newPromptTitle: 'Ɓiɓɓe',
      newPromptBody: 'Ndaw prompt eɓɓe [placeholders]',
      savePrompt: 'Kaɓɓe prompt',
      cancelPrompt: 'Aɓɓe',
      bookmark: 'Ɓiɓɓe prompt',
      unsavePrompt: 'Ɓeɓɓe ɓiɓɓe',
      removePrompt: 'Ɓeɓɓe prompt',
      suggestedByCore: 'Aɓɓude OpenAmer',
      createdByYou: 'Aɓɓude nga',
      insertHint: 'Ɓoɓɓeɓe prompt ɓeɓɓe ngaɗɓe eɓɓe composer',
      topics: {
        analyze: 'Ɲamɗe',
        ask: 'Enjam',
        assist: 'Wallu',
        followUp: 'Tawaaturo',
        code: 'Koodu',
        create: 'Mbinndu',
        edit: 'Sukkure',
        learn: 'Janngu',
        optimize: 'Yimmi',
        personalize: 'Sukkure ma',
        prepare: 'Yari',
        troubleshoot: 'Yarude'
      },
      prompts: {
        'compare-ai-vs-manual': {
          body: 'Comparison analysis AI e analysis gooto e gooto ngam [purpose]: mbeelu, ko nani, e nde mo woni mbeelu ngam kadi.',
          title: 'Comparison AI e analysis gooto e gooto'
        },
        'compare-options': {
          body: 'List mbeelu e kadi [Option A] e [Option B] ngam [project] e criteria gooto, nde a mbinndu nde mo woni mbeelu e sebbe',
          title: 'Comparison Option A e B'
        },
        'compare-history': {
          body: 'Comparison [projects or approaches] e [time range] e janngu nde woni mbeelu',
          title: 'Comparison performance kadi'
        },
        'summarize-differences': {
          body: 'Summarize difference [tool 1] e [tool 2] ngam [use case] e table: capability, cost, effort, risk.',
          title: 'Summarize difference tool'
        },
        'root-cause': {
          body: 'Analyze [symptom] e separate root cause e side effect. Ngam hypothesis man, mbinndu check nde mbeelu mo.',
          title: 'Separate cause e symptom'
        },
        'measure-claim': {
          body: 'Claim am woni [claim]. Define measurement nde mbeelu mo, nde a run mo e report number',
          title: 'Turn claim into measurement'
        },
        'clarify-scope': {
          body: 'Sana a implement [task], enjam am five questions nde answer man mbeelu design',
          title: 'Clarify sana a build'
        },
        'challenge-assumptions': {
          body: 'Liistee onnaa njaatittoo ngool plan ɗon e [area]. Maarkee onnaa ngaki onnaa ngaki njaatittoo.',
          title: 'Fasittoo njaatittoo ngaki'
        },
        'whats-missing': {
          body: "Ko honno mbeelu ngool [goal] ngam wonde 'done'? Liistee mbeelu e evidence, tests, docs e error handling onnaa onnaa.",
          title: 'Ko honno mbeelu'
        },
        'decision-record': {
          body: 'Woode decision record goni [decision]: context, options, choice, consequences, e ko foti fofte mbeelu.',
          title: 'Woode decision record'
        },
        'second-opinion': {
          body: 'Wonde reviewer ngaki [plan or code]. Honno foti fofte, e ko foti wonde guard ngaki?',
          title: 'Heɓu second opinion'
        },
        'plan-my-day': {
          body: 'Sortee open work e project ɗon e impact, e pickee three things ko njiɗaa wonde today, e reason ngaki.',
          title: 'Planee day am'
        },
        'summarize-thread': {
          body: 'Summarizee conversation ɗon: decisions, open questions, e ko foti wonde next. Keep it under 150 words.',
          title: 'Summarizee thread ɗon'
        },
        'draft-reply': {
          body: 'Draftee reply ngaki [message] e voice am: short, factual, no filler. Liistee one thing ko njiɗaa heɓu',
          title: 'Draftee reply'
        },
        checklist: {
          body: "Turnee [goal] into ordered checklist e verification step per item, ngam onnaa wonde 'done' so a heɓi evidence.",
          title: 'Turnee ɗum into checklist'
        },
        'meeting-notes': {
          body: 'Turnee notes ɗen into action items e owner e next step, then liistee ko foti wonde undecided.',
          title: 'Teskateeji waɗtee golle'
        },
        'resume-work': {
          body: 'Readee current state e project ɗon e tell am honno en stopii, ko honno verified, e single next step.',
          title: 'Resumee honno en stopii'
        },
        'find-open-todos': {
          body: 'Searchee project ɗon ngam TODO, FIXME e half-finished code paths, then rankee ɗen e risk.',
          title: 'Findee open ends'
        },
        'recap-session': {
          body: 'Recapee last session e [topic]: ko honno changeii e disk, ko honno claimed, e ko foti heɓu proof.',
          title: 'Recapee last session'
        },
        'catch-up-changes': {
          body: 'Show am ko changeii e repo ɗon since [date or commit] e separateee behaviour changes from refactors e formatting.',
          title: 'Hala mbeela'
        },
        'restore-context': {
          body: 'Sabaama context am ngam [task] haa repo e notes: ko woni, no mbeela, e honto woni ko mbeela.',
          title: 'Werndu context am'
        },
        'code-review': {
          body: 'Njaanu mbeela ngam njaanu ko mbeela, ko mbeela, e ko mbeela. Inyala mbeela haa file e line.',
          title: 'Njaanu code'
        },
        'implementation-plan': {
          body: 'Write mbeela plan ngam code: files, order mbeela, risks, e no mbeela.',
          title: 'Peewal huuɓnugol'
        },
        'explain-this': {
          body: 'Fassu no mbeela e honto files: entry point, data flow, e ko mbeela.',
          title: 'Fassu code on'
        },
        'write-tests': {
          body: 'Write tests ko mbeela, including ko mbeela. Run mbeela e show output.',
          title: 'Write tests ko mbeela'
        },
        'find-bug': {
          body: 'Honto [symptom] mbeela. Form hypothesis, prove e kill mbeela, e then change code.',
          title: 'Honto bug on'
        },
        'tighten-diff': {
          body: 'Reduce mbeela haa smallest diff ko mbeela. List ko mbeela e why.',
          title: 'Keep diff small'
        },
        'scaffold-feature': {
          body: 'Scaffold [feature] end to end: data model, entry point, tests e docs. Name every file.',
          title: 'Scaffold feature'
        },
        'write-readme': {
          body: 'Write README ngam project on: ko woni, no run mbeela, no verify mbeela, e limits.',
          title: 'Write README'
        },
        'api-endpoint': {
          body: 'Add endpoint ngam [resource]: route, validation, error cases e test. Follow patterns.',
          title: 'Add endpoint'
        },
        'ui-component': {
          body: 'Build [component] with primitives: states loading, empty, error e full, plus keyboard access.',
          title: 'Build UI component'
        },
        'sample-data': {
          body: 'Generate sample data ngam [entity]: 20 rows ko mbeela edge cases UI.',
          title: 'Sos keɓe misal'
        },
        'rename-across': {
          body: 'Ɓaatikal [old name] woy [new name] nderreɓe kulluɗe, soɗa e tees, dokuɗe ena konfig. Wannde listu nder lection eɓɓe.',
          title: 'Ɓaatikal nder kɔd bɛɛɓe'
        },
        'extract-function': {
          body: 'Ɓaatikal [block] eɓɓe funksɔn nde ɗaɗe, eɗaɗe test. Taa mbirndiɓe saɗa koola, kaɗa kamba ko woniɗi nde ɗaɗe.',
          title: 'Ɓaatikal funksɔn'
        },
        'migrate-api': {
          body: 'Ɓaatikal [call site] woy [new API]. Wannde liisa difereŋs mbirndiɓe, eɗaɗe test eɓɓe.',
          title: 'Ɓaatikal woy API mawaɗe'
        },
        'update-deps': {
          body: 'Ɓaatikal [dependency] woy wersiyon mawaɗe nde ɗaɗe, eɓɓe kontɓɔl, kaɗa kamba ko fiiɓe eɗaɗe difi nde ɗaɗe.',
          title: 'Ɓaatikal dipɛndansi'
        },
        'format-pass': {
          body: 'Eɓɓe formatir nder [path] eɓɓe komit mbeddɓe, soɗa mbarmuddiɓe mawaɗe ndiɓeɓe. Wannde difi ndiɓeɓe formatir laɓo.',
          title: 'Formatir laɓo'
        },
        'tour-codebase': {
          body: 'Emmoɗe nduro kɔd bɛɛɓe: file jiɓe ɓoƴɓe nde mbiɓeɓe koola, nder teere maɓɓe, eɗaɗe kɔɓe kula tokkɔ.',
          title: 'Nduro kɔd bɛɛɓe'
        },
        'teach-concept': {
          body: 'Waanɗe ɓe [concept] eɓɓe ko [related thing] nde mi don kaɗa, eɗaɗe misali eɓɓe eɗaɗe ɓoƴɓe.',
          title: 'Waanɗe ɓe konsepta'
        },
        'trace-dataflow': {
          body: 'Siiɗi [value] eɓɓe ko wande ndiɓe kaɓe siistɛm nder, ko wande ndiɓe eɓɓe mbinndɛ eɗaɗe ndiɓeɓe. Ɓaatikal nafanko kula eɗaɗe file eɗaɗe funksɔn.',
          title: 'Siiɗi mbudɓi data'
        },
        'quiz-me': {
          body: 'Ɓaatikal suɓe [topic] eɗaɗe biɣɣiɗe tabula ɓoƴɓe, mbarmudɓeɓe kamba toɓeɓe mi mbini.',
          title: 'Ɓaatikal suɓe'
        },
        'reading-list': {
          body: 'Emmoɗe nduro jooɓe nder [topic]: aseɓe mbiɓeɓe koola, eɓɓe kula ko mbiɓeɓe wannde faydɓe eɗaɗe ko wannde faydɓe.',
          title: 'Ɓaatikal nduro jooɓe'
        },
        'profile-hotpath': {
          body: 'Ɓaatikal profil [path or function], kaɗa kamba kɔnkan koola eɗaɗe lɔɔn. Taa fiiɓe mbarmudɓeɓe kaɗaɗeɓe.',
          title: 'Ɓaatikal profil paati ndiɓeɓe'
        },
        'reduce-tokens': {
          body: 'Ɓaatikal kɔnkan token nder [prompt or request] eɓɓe teere, soɗa mbarmudɓeɓe toɓeɓe jaɓɓe. Wannde kɔnkan eɗaɗe kɔnkan mbaɗe.',
          title: 'Ɓaatikal kɔnkan token'
        },
        'cache-plan': {
          body: 'Ɓaatikal kaɓe kaɓɓe [call]: ki, invalidasiyon, ɓoƴɓeɓe mbudɓi wula, eɗaɗe test nde wiɓeɓe ndiɓeɓe wula.',
          title: 'Wata cache'
        },
        'query-tuning': {
          body: 'Yaltire [query] e wonna plan ɗum foti e ɗum. So plan ɗum hebi, wolli e nattinu.',
          title: 'Yaltire query ɗum'
        },
        'bundle-size': {
          body: 'Wolu ko yaltini [bundle] ɗum [size] e jawu ɗum so a natti hebi. Wolli difference size ɗum.',
          title: 'Yaltire bundle ɗum'
        },
        'set-tone': {
          body: 'Haaba nattinu e [tone, e.g. blunt and short]. Hebi code e commits e English.',
          title: 'Setti tone ɗum'
        },
        'set-format': {
          body: 'Jawu e result ɗum foti, nde ɗum hebi lines tati. Haba preamble, haba summary e ɗum.',
          title: 'Setti format jawu ɗum'
        },
        'define-boundaries': {
          body: 'Haba rules ɗee e project ɗum: always [do this], never [do that]. Jawu ɗum so a natti hebi.',
          title: 'Setti do e do not'
        },
        'remember-context': {
          body: 'Setti ɗum e context: [fact]. Jawu ɗum e sessions ɗee so a natti hebi.',
          title: 'Haba context ɗum'
        },
        'explain-my-style': {
          body: 'Yannde messages am e wolli style jam am e points tati, nde ɗum wolli ko a natti setti.',
          title: 'Yannde style am'
        },
        'release-checklist': {
          body: 'Wolu release checklist [version]: ko verified, ko ships, ko announced, e rollback trigger.',
          title: 'Doggol ƴeewndi yaltinde'
        },
        'migration-plan': {
          body: 'Wolu migration plan [change]: order steps, ko runs twice safely, e how to verify stage beede.',
          title: 'Peewal jijjagol'
        },
        'test-plan': {
          body: 'Wolu test plan [feature]: cases ɗee, one test beede, e ko a natti wolu foti.',
          title: 'Peewal jarribugol'
        },
        'risk-register': {
          body: 'List risks [plan] e likelihood, impact e cheapest early signal beede.',
          title: 'Doggol baɗte'
        },
        'rollback-plan': {
          body: 'Wolu rollback plan [change]: steps back, ko data must be preserved, e how to prove rollback ɗum worked.',
          title: 'Peewal ruttagol'
        },
        'debug-repro': {
          body: 'Hinnu mawnnde mawnnde [bug] nde wari, hootu nde. Kemu mawnnde nde haa e mawnnde nde wari woni mawnnde.',
          title: 'Hinnu mawnnde'
        },
        'read-stacktrace': {
          body: 'Yannee stack trace on, hootu frame nde wari nde enon woni, hootu kadi mawnnde nde code on woni e jam on.',
          title: 'Yannee stack trace'
        },
        'flaky-test': {
          body: 'Hootu ko hanti [test] on wari: on timing woni, shared state walla environment? Hootu evidence on, kemu kadi ko hanti on.',
          title: 'Kemu test nde wari'
        },
        'env-diff': {
          body: 'Compare environment nde [thing] on wari e nde wari: versions, paths, env vars, permissions.',
          title: 'Niiɓndin nokkuuji'
        },
        'recover-state': {
          body: 'State on wari: [symptom]. Hootu ko woni mawnnde, hootu backup on, kemu kadi e mawnnde mawnnde nde enen hootu.',
          title: 'Kemu state nde wari'
        }
      }
    }
  },
  onboarding: {
    haveApiKey: 'Mi jogii sapoo API',
    chooseLater: 'Mi suɓay dokkoowo caggal',
    recommended: 'Wasiyaaɗo',
    connected: 'Jokkondirii',
    featuredPitch: 'Abonma gootol, modeluuji 300+ ɓurɗi yeeso — laawol wasiyaangol ngam huutoraade OpenAmer',
    fireworksPitch: 'API model direct — modeluuji ɓurɗi yeeso ɗi Fireworks jaɓɓotoo',
    openRouterPitch: 'Sapoo gootol, teemedere modeluuji — cuɓol tabiiɗol',
    apiKeyOptions: {
      fireworks: {
        short: 'API model direct',
        description: 'Keɓgol direct e modeluuji ɗi Fireworks AI jaɓɓotoo.'
      },
      openrouter: {
        short: 'sapoo gootol, modeluuji ɗuuɗɗi',
        description: 'Ina jaɓɓoo teemedere modeluuji ɓaawo sapoo gootol. Cuɓol tabiiɗol ngam naatgol kesol.'
      },
      openai: {
        short: 'Modeluuji darnde GPT',
        description: 'Keɓgol direct e modeluuji OpenAI.'
      },
      gemini: {
        short: 'Modeluuji Gemini',
        description: 'Keɓgol direct e modeluuji Google Gemini.'
      },
      xai: {
        short: 'Modeluuji Grok',
        description: 'Keɓgol direct e modeluuji xAI Grok.'
      },
      local: {
        short: 'Jaɓɓiiɗo hoore mum',
        description:
          'Feññin OpenAmer e endpoint local walla jaɓɓiiɗo hoore mum jahdiiɗo e OpenAI (vLLM, llama.cpp, Ollama, ekn).'
      }
    },
    backToSignIn: 'Rutto e naatgol',
    getKey: 'Heɓ sapoo',
    replaceCurrent: 'Waylu njeñtudi jooni',
    pasteApiKey: 'Ɓoɓɓu sapoo API',
    localApiKeyPlaceholder: 'Sapoo API (so yiɗaa — tan so endpoint maa ina naamnii gootol)',
    couldNotSave: 'Horiima danndude seedantaagal.',
    connecting: 'Ina jokkondira',
    update: 'Hesɓina',
    flowSubtitles: {
      pkce: 'Udditay browser maa ngam naatde, rewi heɓo ɗoo',
      device_code: 'Udditay hello seeditagol e browser maa — OpenAmer ina jokkondira e hoore mum',
      external: 'Naatde gootol e terminal maa, rewi rutto e yeewtere'
    },
    signInFailed: 'Naatgol yanii. Eto kadi.',
    pickDifferentProvider: 'Suɓo dokkoowo goɗɗo',
    authorizeThere: 'Haskino OpenAmer ɗon.',
    copyAuthCode: 'Natto kod yamiroore nden ɓoɓɓu ɗum les.',
    pasteAuthCode: 'Ɓoɓɓu kod yamiroore',
    reopenAuthPage: 'Uddit kadi hello yamiroore',
    reopenSignInPage: 'Uddit kadi hello naatgol',
    waitingAuthorize: 'Ina eɗɗii yo a yamir...',
    signedIn: 'Mi naatii',
    reopenVerification: 'Uddit kadi hello seeditagol',
    headerTitle: 'Haa min heblira ma e OpenAmer Agent',
    headerDesc: 'Soɓɓu jaɓɓoowo model ngam fuɗɗaade yeewtere. Ko ɓuri heewde e cuɓe ina ɗaɓɓi dobo gootol.',
    preparingInstall: 'OpenAmer ina timmina jogoragol. Ɗum ɓuri waɗde e les minit wootere e doggol adanngol.',
    starting: 'Fuɗɗagol OpenAmer...',
    lookingUpProviders: 'Ena yiylo jaɓɓooɓe...',
    collapse: 'Ɓoɓɓu',
    otherProviders: 'Jaɓɓooɓe goɗɗe',
    startingSignIn: provider => `Anmeldung für ${provider} wird gestartet...`,
    verifyingCode: provider => `Code wird mit ${provider} verifiziert...`,
    connectedProvider: provider => `${provider} seŋiima`,
    connectedPicking: provider => `${provider} seŋiima. Nana suɓoo jooporgal woowaangal...`,
    signInWith: provider => `Mit ${provider} anmelden`,
    openedBrowser: provider => `Wir haben ${provider} in deinem Browser geöffnet.`,
    autoBrowser: provider =>
      `Wir haben ${provider} in deinem Browser geöffnet. Autorisiere OpenAmer dort, und du wirst automatisch verbunden – es muss nichts kopiert oder eingefügt werden.`,
    externalPending: provider =>
      `${provider} ina seŋora CLI mum. Hurmin ndee yamiroore e konsol, caggal ɗuum artu suɓo "Mi seŋiima":`,
    deviceCodeOpened: provider => `Wir haben ${provider} in deinem Browser geöffnet. Gib dort diesen Code ein:`,
    copy: 'Natto',
    defaultModel: 'Model deftaangal',
    freeTier: 'Darnde meere',
    pro: 'Ceertuɗo',
    free: 'Meere',
    price: (input, output) => `${input} naatɗe / ${output} jaltɗe e Mtok`,
    change: 'Waylu',
    startChatting: 'Fuɗɗu',
    docs: provider => `${provider} dokumentaaji`
  },
  preview: {
    web: {
      restartingTitle: 'E fuɗɗitinde sarwiise yiytorde',
      restartingMessage: 'OpenAmer ina golla e ɓaawo. Ndaaru konsole yiytorde ngam yahrugol yeeso.',
      restartFailed: 'Fuɗɗitinde sarwiise waɗaani',
      hideConsole: 'Suuɗ konsole yiytorde',
      showConsole: 'Hollu konsole yiytorde',
      hideDevTools: 'Suuɗ DevTools yiytorde',
      openDevTools: 'Uddit DevTools yiytorde',
      unknownError: 'Juumre anndaaka',
      restartedTitle: 'Sarwiise yiytorde fuɗɗitinaama',
      reloadingNow: 'E loowtinde yiytorde jooni.',
      restartFailedTitle: 'Fuɗɗitinde yiytorde waɗaani',
      restartFailedMessage: 'OpenAmer waawaa fuɗɗitinde sarwiise.',
      stillWorking:
        'OpenAmer ina golla haa jooni, kono njeñtudi fuɗɗitinde ari hende. Yamiroore sarwiise ina waawi dogde e yeeso.',
      workspaceReloading: 'Nokku gollorde wayliima, e loowtinde yiytorde',
      moduleMimeDescription:
        'Scripte module ina newnee e MIME type nde moƴƴaani. Ɗum firti ko sarwiise fiilde statik ina newna app Vite/React, wonaa sarwiise dev project.',
      unreachableDescription: 'Hello yiytorde waawaano heɓeede.',
      fallbackTitle: 'Yiytorde',
      appFailedToBoot: 'App yiyngo waawaano fuɗɗaade',
      serverNotFound: 'Serveer heɓaaka',
      failedToLoad: 'Ndaarɗo loowaaka',
      tryAgain: 'Eto kadi',
      restarting: 'OpenAmer ina fuɗɗitoo...',
      askRestart: 'Mbola OpenAmer yo fuɗɗit serveer o',
      lookingRestart: taskId => `OpenAmer sucht nach einem Vorschau-Server zum Neustarten (${taskId})`,
      startRestartFailed: message => `Horiima fuɗɗude hurmitagol sarworde: ${message}`,
      finishedRestarting: message =>
        `OpenAmer gasnii hurmitinde sarworde yiytorde adan${message ? `: ${message}` : ''}`,
      failedRestarting: message => `Hurmitagol sarworde woorii: ${message}`,
      fileChanged: url => `Fiilde wayliima, yiytorde adan ina loowtee kadi: ${url}`,
      filesChanged: (count, url) => `Bayle piille ${count}, yiytorde adan ina loowtee kadi: ${url}`,
      watchFailed: message => `Horiima reende fiilde yiytorde adan: ${message}`,
      loadFailedConsole: (code, message) => `Loowgol woorii${code ? ` (${code})` : ''}: ${message}`,
      openTarget: url => `Uddit ${url}`
    },
    tab: 'Ndaaral',
    closeTab: label => `${label} schließen`,
    closeOthers: 'Uddu goɗɗi',
    closeToRight: 'Uddu to ñaamo',
    closeAll: 'Uddu fof',
    closePane: 'Uddu panel ndaaral',
    loading: 'Loowgol yiyngo',
    unavailable: 'Yiyngo alaa',
    opening: 'Udditgol...',
    hide: 'Suuɗ',
    openPreview: 'Uddit yiyngo',
    openInBrowser: 'Uddit e browser',
    linkHint: '⌘/Ctrl-click ngam pane yiyngo',
    sourceLineTitle: 'Ðaɓɓu ngam suɓaade · shift-click ngam yaajnaade · hiito to winndirde',
    source: 'IWDI',
    renderedPreview: 'YIYGO',
    diff: 'SEERNDI',
    unknownSize: 'Njaajeendi anndaaka',
    binaryTitle: "Ɗum wa'i wa fiylor binari",
    binaryBody: label => `Die Vorschau von ${label} kann unlesbaren Text enthalten.`,
    largeTitle: 'Fiylor oo mawni',
    largeBody: (label, size) => `${label} ko ${size}. OpenAmer maa hollu tan KB 512 gadanooji.`,
    previewAnyway: 'Yiygo hay e ɗum',
    truncated: 'Hollirde 512 KB arande.',
    noInlineTitle: 'Alaa yiyngo nder laawol',
    noInlineBody: mimeType => `${mimeType || 'This file type'} ena waawi haa jooni ɓeydeede ngam hokkude humpito.`,
    edit: 'Waylu',
    editing: 'Waylugol',
    unsavedChanges: 'Wayle ɗe danndaaka',
    saveFailed: message => `Speichern nicht möglich: ${message}`,
    diskChangedTitle: 'Fiil wayliima e disk',
    diskChangedBody:
      'Fiil oo wayliima gila nde uddituɗaa ɗum. Mbinndito ɗum e mbaydi maa, walla woppu wayle maa ndeen loowto?',
    overwrite: 'Mbinndito',
    discardReload: 'Woppu & loowto',
    console: {
      deselect: 'Momtu suɓagol naatgol',
      select: 'Suɓo naatgol',
      copyFailed: 'Waawaano nattoo yaltinnde konsol',
      copyEntry: 'Natto naatgol ngol',
      sendEntry: 'Neldu naatgol ngol e yeewtere',
      messages: count => `Ɓatakuuje konsol ${count}`,
      resize: 'Waylu ɗaɗol konsol yiyngo',
      title: 'Konsol Yiyngo',
      selected: count => `${count} cuɓaa`,
      sendToChat: 'Neldu e yeewtere',
      copySelected: 'Natto cuɓaaɗi e clipboard',
      copyAll: 'Natto fof e clipboard',
      copy: 'Natto',
      clear: 'Momtu',
      empty: 'Alaa neldaaɗi konsol tawo.',
      promptHeader: 'Konsol yiyngo:',
      sentTitle: 'Neldaama e yeewtere',
      sentMessage: count => `${count} naatgol log ${count === 1 ? 'y' : 'ies'} ɓeydaama e nokku winnditgol`
    }
  },
  zones: {
    showHeader: 'Hollu hoore',
    hideHeader: 'Suuɗ hoore',
    minimize: 'Seldu',
    restore: 'Rutti',
    closeRunningTitle: 'Uddu tab gollotoo?',
    closeRunningBody:
      'Yeewtere ndee ina golla haa jooni (woɓɓe ina ɗaminaa e naatgol maa). Uddugo tab suuɗii nde — seɓre ndee ina jogii yahrugol yeeso mayre, ina waawi udditeede kadi gila e bannge.',
    closeRunningConfirm: 'Uddu tab',
    closeOthers: 'Uddu goɗɗi',
    closeToRight: 'Uddu e ñaamo',
    closeAll: 'Uddu fof',
    newSessionTab: 'Tab seɓre hesere',
    dirUp: 'Toow',
    dirDown: 'Les',
    dirLeft: 'Nano',
    dirRight: 'Ñaamo',
    pluginDisabledBody: "Hollu nde kadi e Teeltol → Plugin'en ngam artirde pane ndee.",
    editTitle: 'Njaajeendi',
    editHint: 'Suɓo njaajeendi, walla sooɗ paneeji hakkunde nokkuuji. Klik ñaamo e nokku ngam seerndude.',
    reset: 'Ruttindir',
    templates: 'Modeluuji',
    custom: 'Keeriiɗo',
    newGridLayout: 'Njaajeendi grid hesere',
    saveCurrentAs: 'Danndu njaajeendi jooni ndee hono modelu',
    split: dir => `Seerndu ${dir}`,
    move: dir => `Dirnin ${dir}`,
    pluginDisabled: pluginId => `Seŋre "${pluginId}" daaƴaama`,
    missingPane: paneId => `alluwal ŋakkungal: ${paneId}`,
    nameLayoutPlaceholder: 'Noddir ndee njaatinde...',
    deletePreset: name => `Momtu ${name}`,
    zoneEditorTitle: 'Editoowo diiwaan',
    editorHintPre: 'dobo ngam seɓɓinde ·',
    editorHintPost: 'waylu linji · woɗɗina nder diiwaanji ngam hawtinde · woɗɗina keerol kawral ngam waylu ɓetee',
    templateColumns: 'Kolomji',
    templateRows: 'Laylayji',
    templateGrid: 'Griid',
    templatePriority: 'Fiɓnde',
    zoneTag: index => `nokkuure ${index}`,
    mergeZones: count => `Renndin nokkuuji ${count}`,
    customZoneName: count => `Nokkuuji ${count} keeriiɗi`,
    layoutNamePlaceholder: fallback => `Innde lelnannde (${fallback})`,
    saveApply: 'Danndu & huutin',
    notExpressible: 'ndee njaatinde ina hawtiri (pinwheel) — waawaa seedtaade hono seɓɓi nder nder tawo',
    zoneCount: count => `Nokkuuji ${count}`
  },
  skills: {
    tabSkills: 'Gannde',
    tabToolsets: 'Kaɓirɗe',
    tabHub: 'Yiylo Hub',
    all: 'Fof',
    searchSkills: 'Yiylo gannde...',
    searchToolsets: 'Yiylo kaɓirɗe...',
    tabMcp: 'MCP',
    refresh: 'Hesɓitin karamje',
    refreshing: 'Ina hesɓitina karamje',
    loading: 'Ina loowa baawɗe...',
    noSkillsTitle: 'Baawɗe njiyaaka',
    noSkillsDesc: 'Eto yiylo yaajɗo walla cate goɗɗe.',
    noToolsetsTitle: 'Kuutorɗe njiyaaka',
    noToolsetsDesc: 'Eto yiylo yaajɗo.',
    noDescription: 'Alaa sifaa.',
    configured: 'Keɓtinaa',
    needsKeys: 'Ina sokli cokkule',
    visionModelHint:
      'Yiyngo ina huutora teelte modul ballitooji maa — modul baawɗo natal ina suɓee ton, wonaa e kala dokkoowo ɗoo.',
    visionModelLink: 'Suɓo modul yiyngo e Teelte → Modul',
    toolsetsEnabled: (enabled, total) => `Deente kuutorɗe ${enabled}/${total} kurminaaɗe`,
    configureToolset: label => `Teeltu ${label}`,
    toggleToolset: label => `Hurmin walla ñif deental kuutorɗe ${label}`,
    skillsLoadFailed: 'Baawɗe loowaani',
    toolsetsRefreshFailed: 'Kuutorɗe hesɗitaani',
    skillEnabled: 'Baawɗe huɓɓinaa',
    skillDisabled: 'Baawɗe dartinaa',
    toolsetEnabled: 'Kuutorɗe huɓɓinaa',
    toolsetDisabled: 'Kuutorɗe dartinaa',
    appliesToNewSessions: name => `${name} huutortee ko e jokkondire kese.`,
    failedToUpdate: name => `Horiima hesɗitinde ${name}`,
    sortMostUsed: 'Ɓuri huutoreede',
    sortAlpha: '–',
    sortMostUsedDesc: '↓ Ɓuri huutoreede',
    sortLeastUsedAsc: '↑ Ɓuri seeɗa huutoreede',
    enableAll: 'Huuɓnu fof',
    disableAll: 'Haɗ fof',
    disableUnused: 'Haɗ ɗi huutoraaka',
    bulkUpdated: count => `Hesɗitinaama ${count} ${count === 1 ? 'item' : 'items'} ngam jokkondire kese.`,
    bulkNoChange: 'Alaa ko waylotoo.',
    usageCount: count => `huutoraama ${count}×`,
    provenance: {
      agent: 'Janngaama',
      bundled: 'Naatiiɗo',
      hub: 'Hakkunde'
    },
    emptyNoneFound: noun => `Alaa ${noun} yiytaa`,
    emptyNothingMatches: query => `Alaa ko nanndi e “${query}”.`,
    emptyNoneAvailable: noun => `Alaa ${noun} heɓotoo tawo.`,
    changesApplyNewSessions: 'Waylooji ɗii e dow seɗɗe keso.',
    skillUpdated: 'Baɗgal kesɗitaama',
    edit: 'Waylu',
    archive: 'Arsiif',
    skillArchivedTitle: 'Baɗgal arsiifaama',
    skillArchivedMessage: 'Ina waawi artireede e openamer curator restore.',
    hub: {
      searchPlaceholder: 'Yiylo hub baɗgal',
      search: 'Yiylo',
      searching: 'Ena yiyloo...',
      connectingHubs: 'Ena jokkondiri e hub baɗɗe...',
      connectedHubs: 'Hub jokkondirɗe:',
      featured: 'Baɗɗe cuɓaaɗe',
      landingHint: 'Yiylo hub ngam ƴeewde baɗɗe keɓotooɗe e index laawɗo, GitHub, e iwdi renndo.',
      noResults: 'Alaa baɗɗe jahduɗe e hub oo.',
      resultCount: (count, ms) => `${count} njaltudi${count === 1 ? '' : 's'}${ms !== null ? ` in ${ms}ms` : ''}`,
      timedOut: sources => `Sahaa gasii: ${sources}`,
      installed: 'Nastinaama',
      install: 'Nastinde',
      installing: 'Nastinay...',
      uninstall: 'Ittude',
      uninstalling: 'Ittay...',
      updateAll: 'Kesɗinol nastinaama',
      updating: 'Kesɗinay...',
      preview: 'Ndaartagol',
      scan: 'Yiylo',
      scanning: 'Yiylay...',
      close: 'Uddu',
      files: 'Piilde',
      noReadme: 'Ngol ganndal walaa ndaartagol SKILL.md.',
      trust: {
        builtin: 'Nder',
        trusted: 'Hoolnaaɗo',
        community: 'Renndo'
      },
      verdictSafe: 'Jam',
      verdictCaution: 'Hakkille',
      verdictDangerous: 'Bonɗo',
      policyAllow: 'Nastinde jaɓaama',
      policyAsk: 'Ƴeewndo ado fiɓde',
      policyBlock: 'Fiɓde haɗaama e sariya',
      findings: count => `${count} yiytaande${count === 1 ? '' : 's'}`,
      noFindings: 'Alaa ko tawaama e kisal',
      installStarted: name => `Nana aafa ${name}...`,
      uninstallStarted: name => `Nana momta ${name}...`,
      updateStarted: 'Hesɗitinde baɗe ɗe fiɓaa...',
      actionFailed: 'Gollal baɗal fiyi',
      actionLog: 'Deftere gollal',
      loadFailed: 'Hub baɗe fiyi loowde',
      previewFailed: 'Ndaarɗo baɗal fiyi',
      scanFailed: 'Ƴeewndo kisal fiyi',
      searchFailed: 'Yiylo hub fiyi'
    },
    tabPlugins: 'Plugin-ji',
    searchPlugins: 'Yarude plugin-ji...',
    pluginsCount: n => `${n} plugineeji`,
    pluginsEmptyTitle: 'Enen plugin woni',
    pluginsEmptyDesc: 'Install-en gooti haa Git repository ɗoo — plugin-ji agent en njaayni jooni haa woni enabled.',
    pluginsNoMatch: 'Enen plugin woni e yarude ɗoo',
    pluginsLoadFailed: 'Enen mawnude plugin-ji',
    pluginsInstall: 'Sobu',
    pluginsInstallOk: name => `Plugin "${name}" install-ii`,
    pluginsInstallFailed: 'Install-um njaayni',
    pluginsInstallPlaceholder: 'owner/repo walla https://github.com/owner/repo',
    pluginsRescan: 'Yarude tana',
    pluginsRescanFailed: 'Yarude tana njaayni',
    pluginsStatusDisabled: 'haɗaama',
    pluginsStatusEnabled: 'yolnaama',
    pluginsSearchFailed: 'Yarude GitHub njaayni',
    pluginsDiscoverAction: query => `Yarude GitHub ngam "${query}"`,
    pluginsDiscoverResults: (n, query) => `${n} reppoji maarkaaɗi openamer-plugin ngam "${query}"`,
    pluginsDiscoverEmpty: query =>
      `Enen woni e GitHub ngam "${query}" — yarude ɗoo woni repository-ji ɓe ɓeyli openamer-plugin topic, kadi yarude GitHub nde enen njaayni authentication woni rate limited. Install-en owner/repo ɗum e ɗoo.`,
    pluginsStatusInactive: 'gollataa',
    pluginsToggleFailed: 'Enen mawnude change-ude state plugin ɗum'
  },
  starmap: {
    viewGraph: 'Natal',
    loadFailed: 'Waawaa loowde natal siftorde',
    loading: 'Ina loowa…',
    emptyTitle: 'Alaa ko janngaama tawo',
    emptyDesc: 'Nde OpenAmer wona e mahde baŋŋe e siftorde ngam golle maa, ɗe feeñii ɗoo.',
    share: 'Lollir natal',
    shareHint:
      'Natto koodu ngam lollirde natal ngal, walla ɓoɗ goɗɗum ngam loowde. Ina waɗi tan peeñgol, wonaa siftorde walla binndi hunar maa.',
    shareTitle: 'Naddir / yaltin natal',
    sharePlaceholder: 'Ɓoɗ koodu natal…',
    copy: 'Natto koodu natal',
    copied: 'Nattaama!',
    importMap: 'Naddir natal',
    importBtn: 'Loow',
    importEmpty: 'Ɓoɗ koodu natal ngam loowde nde.',
    importedBadge: 'natal naddiraaɗo',
    resetToMine: 'Rutto e natal am',
    title: 'Natal Jaŋde',
    subtitle: (nodes, clusters) => `${nodes} kare e pelle ${clusters}`,
    close: 'Uddu natal jaŋde',
    refresh: 'Hesɗitinde',
    memory: 'Jaŋde',
    filterAll: 'Fof',
    filterUsed: 'Huutoraaɗo',
    filterLearned: 'Janngaaɗo',
    importSuccess: nodes => `Kaartal baɗngal ${nodes} ${nodes === 1 ? 'node' : 'nodes'} loowtaama.`
  },
  agents: {
    close: 'Uddit agenteeji',
    title: 'Leɗɗe jibinnde',
    subtitle: 'Golle agenteeji tokoosi e jooni e ndee yontere.',
    emptyTitle: 'Alaa agenteeji tokoosi e gollal',
    emptyDesc: 'So yontere nelii golle, agenteeji ɓiɗɓe ina njaarnoo yahrugol maɓɓe ɗoo.',
    running: 'Ina golla',
    failed: 'Firii',
    done: 'Timmi',
    streaming: 'Ina yaltina',
    files: 'Faayilaaji',
    ageNow: 'jooni',
    moreFiles: count => `+${count} piille goɗɗe`,
    delegation: index => `Jonnugol golle ${index}`,
    workers: count => `${count} gollooɓe`,
    workersActive: count => `${count} ina golla`,
    agentsCount: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    activeCount: count => `${count} ina golla`,
    failedCount: count => `${count} woorii`,
    toolsCount: count => `kuutorɗe ${count}`,
    filesCount: count => `piille ${count}`,
    updatedAgo: age => `hesɗitinaama ${age}`,
    ageSeconds: seconds => `sekonduuji ${seconds} ko adii`,
    ageMinutes: minutes => `hojomaaji ${minutes} ko adii`,
    ageHours: hours => `waktuuji ${hours} ko adii`,
    ageDays: days => `balɗe ${days} ko adii`,
    durationSeconds: seconds => `sekonduuji ${seconds}`,
    durationMinutes: (minutes, seconds) => `${minutes} hoj ${seconds} saa`,
    tokens: value => `${value} taƴe`
  },
  messaging: {
    search: 'Yiylo meseeji...',
    loading: 'Loowa nokkuuji meseeji...',
    loadFailed: 'Loowde nokkuuji meseeji yeddaani',
    states: {
      connected: 'Jokkondirii',
      connecting: 'Ina jokkondira',
      disabled: 'Ñifii',
      fatal: 'Juumre',
      gateway_stopped: 'Damal meseeji darii',
      not_configured: 'Ina sokli teelte',
      pending_restart: 'Ina sokli fuɗɗitgol',
      retrying: 'Ina etoo kadi',
      startup_failed: 'Fuɗɗitgol yeddaani'
    },
    unknown: 'Anndaaka',
    hintPendingRestart: 'Fuɗɗit damal ngal e doggol darnde ngam huutoraade mbayliigu nguu.',
    hintGatewayStopped: 'Fuɗɗit damal ngal e doggol darnde ngam jokkondirde.',
    credentialsSet: 'Seedanteeje taaɓtoraama',
    needsSetup: 'Ina sokli teelte',
    gatewayStopped: 'Damal meseeji darii',
    getCredentials: 'Heɓ ceɗe maa',
    openSetupGuide: 'Uddit gollornde teelte',
    required: 'Ina naamnii',
    recommended: 'Ina wasaa',
    noTokenNeeded: 'Nokku oo soklaani token ɗoo. Huutoro gollornde teelte dow, refti waɗ ɗum golloo les.',
    enabled: 'Gollii',
    disabled: 'Ñifii',
    unsavedChanges: 'Mbayliigu ɗii mooftaaka',
    saving: 'Ina moofta...',
    saveChanges: 'Mooftu mbayliigu',
    saved: 'Mooftaama',
    replaceValue: 'Wostu njeñgu jooni',
    openDocs: 'Uddit deftere',
    advanced: count => `Ɓeydaaɗo (${count})`,
    clearField: key => `Laɓɓin ${key}`,
    enableAria: name => `Hurmin ${name}`,
    disableAria: name => `Daaƴ ${name}`,
    platformEnabled: name => `${name} hurminaama`,
    platformDisabled: name => `${name} daaƴaama`,
    restartToApply: 'Ngal wayliti fuɗɗotoo caggal fuɗɗagol damal.',
    setupSaved: name => `Teeltol ${name} danndaama`,
    restartToReconnect: 'Seɗɗe kese fuɗɗotoo caggal fuɗɗagol damal.',
    keyCleared: key => `${key} laɓɓinaama`,
    setupUpdated: name => `Teeltal ${name} hesɗitinaama.`,
    failedUpdate: name => `Hesɗitinde ${name} woorii`,
    failedSave: name => `Danndude ${name} woorii`,
    failedClear: key => `Momtude ${key} woorii`,
    fieldCopy: {
      TELEGRAM_BOT_TOKEN: {
        label: 'Maande bot',
        help: 'Sosaa bot e @BotFather, caggal ɗum ɗaɓɓito token o rokki ma.',
        placeholder: 'Ɗaɓɓito token bot Telegram'
      },
      TELEGRAM_ALLOWED_USERS: {
        label: 'IDji kuutoroo Telegram jaɓaaɗi',
        help: 'Wasiyaa. IDji limooje ceɗtiiɗe e komma ummoraa @userinfobot. So wonaa ɗum, kala waawi neldee DM e bot maa.'
      },
      TELEGRAM_PROXY: {
        label: 'URL proxy',
        help: 'Ina haani tan e laylayti ɗo Telegram daaƴaa.'
      },
      DISCORD_BOT_TOKEN: {
        label: 'Token bot',
        help: 'Sosaa application e nder Discord Developer Portal, ɓeyduu bot, caggal ɗum ɗaɓɓito token mum.'
      },
      DISCORD_ALLOWED_USERS: {
        label: 'IDji kuutoroo Discord jaɓaaɗi',
        help: 'Wasiyaa. IDji kuutoroo Discord ceɗtiiɗe e komma.'
      },
      DISCORD_REPLY_TO_MODE: {
        label: 'Mbaadi jaabawol',
        help: 'arande, fow, maa off.'
      },
      DISCORD_ALLOW_ALL_USERS: {
        label: 'Jaɓ kala kuutoroo Discord',
        help: 'Tan ngam ƴellitaare. So goonga, kala waawi neldee DM e bot nde wonaa doggol jaɓgol.'
      },
      DISCORD_HOME_CHANNEL: {
        label: 'ID channel galle',
        help: 'Channel ɗo bot neldataaɗi konngol yeeso (cron output, teemol).'
      },
      DISCORD_HOME_CHANNEL_NAME: {
        label: 'Innde channel galle',
        help: 'Innde hollirnde ngam channel galle e nder logs e output status.'
      },
      BLUEBUBBLES_ALLOW_ALL_USERS: {
        label: 'Jaɓ kala kuutoroo iMessage',
        help: 'So goonga, diwt doggol jaɓgol BlueBubbles.'
      },
      MATTERMOST_ALLOW_ALL_USERS: {
        label: 'Jaɓ kuutorɓe Mattermost fof'
      },
      MATTERMOST_HOME_CHANNEL: {
        label: 'Kanal galle'
      },
      QQ_ALLOW_ALL_USERS: {
        label: 'Jaɓ kuutorɓe QQ fof'
      },
      QQBOT_HOME_CHANNEL: {
        label: 'Kanal galle QQ',
        help: 'Kanal walla fedde default ngam neldugol cron.'
      },
      QQBOT_HOME_CHANNEL_NAME: {
        label: 'Innde kanal galle QQ'
      },
      SLACK_BOT_TOKEN: {
        label: 'Token bot Slack',
        help: 'Huutoro token bot immorde e OAuth & Permissions caggal nde a installi app Slack maa.',
        placeholder: 'Ɗaɓɓu token bot Slack'
      },
      SLACK_APP_TOKEN: {
        label: 'Token app Slack',
        help: 'Huutoro token app-level ko ɗaɓɓi ngam Socket Mode.',
        placeholder: 'Ɗaɓɓu token app Slack'
      },
      SLACK_ALLOWED_USERS: {
        label: 'ID kuutorɓe Slack jaɓaaɗi',
        help: 'Wasiyaa. ID kuutorɓe Slack ceɗɗondirɗi e komaa.'
      },
      MATTERMOST_URL: {
        label: 'URL server',
        placeholder: 'https://mattermost.example.com'
      },
      MATTERMOST_TOKEN: {
        label: 'Token bot'
      },
      MATTERMOST_ALLOWED_USERS: {
        label: 'ID kuutorɓe jaɓaaɗi',
        help: 'Wasiyaa. ID kuutorɓe Mattermost ceɗɗondirɗi e komaa.'
      },
      MATRIX_HOMESERVER: {
        label: 'URL homeserver',
        placeholder: 'https://matrix.org'
      },
      MATRIX_ACCESS_TOKEN: {
        label: 'Token naatgol'
      },
      MATRIX_USER_ID: {
        label: 'ID kuutorto Bot',
        placeholder: '@openamer:example.org'
      },
      MATRIX_ALLOWED_USERS: {
        label: 'ID kuutorooɓe Matrix jaɓaaɓe',
        help: 'Wasiyaaɗum. ID kuutorooɓe pecciraaɗi e komma e mbaadi @user:server.'
      },
      SIGNAL_HTTP_URL: {
        label: 'URL pont Signal',
        placeholder: 'http://127.0.0.1:8080',
        help: 'URL pont REST signal-cli gollotoongal.'
      },
      SIGNAL_ACCOUNT: {
        label: 'Limoore telefon',
        help: 'Limoore winndaande e pont signal-cli maa.'
      },
      SIGNAL_ALLOWED_USERS: {
        label: 'Kuutorooɓe Signal jaɓaaɓe',
        help: 'Wasiyaaɗum. Identifikaatoruuji Signal pecciraaɗi e komma.'
      },
      WHATSAPP_ENABLED: {
        label: 'Gollin pont WhatsApp',
        help: 'Teelte ɗe les ɗoo eɗe waɗa ɗum jaajde. Woto memnu ɗum si a anndaa wonnde a sokli ɗum.'
      },
      WHATSAPP_MODE: {
        label: 'Mbaadi pont'
      },
      WHATSAPP_ALLOWED_USERS: {
        label: 'Kuutorooɓe WhatsApp jaɓaaɓe',
        help: 'Wasiyaaɗum. Limooje telefon walla ID WhatsApp pecciraaɗi e komma.'
      }
    },
    platformIntro: {}
  },
  webhooks: {
    restartNeeded: 'Webhooks ena golla, kono gateway ina haani fuɗɗitde kadi ado jaɓoowo waawi heɓde e internet.',
    restartGateway: 'Fuɗɗit gateway',
    restartingGateway: 'Ina fuɗɗitoo...',
    enabledRestarting: 'Webhooks ena golla; gateway ina fuɗɗitoo...',
    all: '(fof)',
    deliverOnly: 'neldu tan',
    createdTitle: 'Abonma sosaama',
    createdSecretHint: 'Natto asiira jooni — ina holliree tan laawol gootol.',
    webhookUrl: 'URL webhook',
    secretOnce: 'Asiira (holliraama laawol gootol)',
    done: 'Timmi',
    fieldName: 'Innde',
    fieldNamePlaceholder: 'yeru: github-push',
    fieldDescription: 'Sifaa',
    fieldDescriptionPlaceholder: 'Ko webhook oo gollata (so yiɗɗaa)',
    fieldEvents: 'Kewuuji',
    fieldEventsPlaceholder: 'seerndirɗe e komma; accu ɗum meere ngam fof',
    fieldSkills: 'Baɗeeji',
    fieldSkillsPlaceholder: 'inɗe baɗeeji seerndirɗe e komma (so yiɗɗaa)',
    fieldDeliver: 'Neldu to',
    fieldDeliverOnly: 'Neldu payload tan',
    fieldPrompt: 'Umroore',
    fieldPromptPlaceholder: 'Peeje wonande agent nde webhook oo hurmoo (so yiɗɗaa)',
    nameRequired: 'Innde ina haani',
    create: 'Sos',
    creating: 'Ina sosa...',
    created: 'Sosaama',
    copy: 'Natto',
    deliverOptions: {
      log: 'Dewtere',
      email: 'Iimeel',
      github_comment: 'Haala GitHub',
      telegram: 'Telegram',
      discord: 'Discord',
      slack: 'Slack'
    },
    search: 'Yiylo webhooks...',
    loading: 'E loowde webhooks...',
    loadFailed: 'Loowgol webhooks jaabaani',
    subscriptions: (count: number) => `Lulnaali (${count})`,
    hint: 'Waylooji abonnemaaji loowoto jaajde so jaɓoowo o golliima. Abonnemaaji ñifaaɗi ɗi njaɓaa kewuuji ɗi ngari.',
    empty: 'Alaa abonnemaaji webhook haa jooni.',
    disabledTitle: 'Jaɓoowo webhook ñifaama',
    disabledBody:
      'Webhooks ko platform gateway mum en. Huɗɗu ɗe ɗoo ngam jaɓɓaade kewuuji HTTP naatɗi; kanaluuji chat ina ngiɗaa tan so abonma waɗii neldugol to Telegram, Discord, Slack, walla kanal goɗngal.',
    enable: 'Huɗɗu webhooks',
    enabling: 'Huɗɗagol...',
    enabled: (name: string) => `Hurminaama: "${name}"`,
    disabled: (name: string) => `Daaƴaama: "${name}"`,
    enableRow: 'Huɗɗu',
    disableRow: 'Ñifu',
    delete: 'Momtu',
    deleting: 'Momtugol...',
    deleted: 'Webhook momtaama',
    deleteTitle: 'Momtu webhook',
    deleteDescPrefix: 'Ɗum momtay haa abada',
    deleteDescSuffix: '. Ɗum waawaa firteede.',
    deleteFailed: (name: string) => `Momtude "${name}" woorii`,
    toggleFailed: (name: string) => `Waawaa hesɗitinde "${name}"`,
    newSubscription: 'Abonma keso',
    restarting: 'Gateway ina fuɗɗita...',
    restartFailed: (detail: string) => `Waawaa hurmitinde dambugal${detail}`,
    createFailed: (detail: string) => `Waawaa sosde: ${detail}`
  },
  remoteDisplayBanner: {
    message: reason =>
      `Jaytingol huutoraade topirde ina hurmi — jaytirgal woɗɗungol yiytaama (${reason}). Yaawningol GPU daaƴaama ngam haɗde jalbugol.`
  },
  artifacts: {
    search: 'Yiylo geɗe...',
    refresh: 'Hesɗitin geɗe',
    refreshing: 'Hesɗitagol geɗe',
    indexing: 'Limtude geɗe sosiyoŋ sakkitiiɗe',
    tabAll: 'Fof',
    tabImages: 'Nate',
    tabFiles: 'Fiilooji',
    tabLinks: 'Jokkondire',
    noArtifactsTitle: 'Alaa geɗe tawaaka',
    noArtifactsDesc: 'Nate cosaaɗe e njaltudi fiilooji maa feeñ ɗoo so sosiyoŋuuji cosii ɗi.',
    failedLoad: 'Geɗe loowaaka',
    openFailed: 'Udditaaka',
    itemsImage: 'nate',
    itemsLink: 'jokkondire',
    itemsFile: 'fiilooji',
    itemsGeneric: 'geɗe',
    zero: '0',
    rangeOf: (start, end, total) => `${start}-${end} e ${total}`,
    goToPage: (itemLabel, page) => `Gehe zur Seite ${itemLabel} ${page}`,
    colTitleLink: 'Tiitoonde jokkol',
    colTitleFile: 'Innde',
    colTitleDefault: 'Tiitoonde / Innde',
    colLocationLink: 'URL',
    colLocationFile: 'Laawol',
    colLocationDefault: 'Nokku',
    colSession: 'Sesi',
    kindImage: 'natal',
    kindFile: 'fiɗel',
    kindLink: 'jokkorde',
    chat: 'Yeewtere',
    copyUrl: 'Natto URL',
    copyPath: 'Natto laawol'
  },
  sidebar: {
    nav: {
      'new-session': 'Sesi keso',
      skills: 'Baawɗe',
      messaging: 'Neldugol',
      artifacts: 'Artiifaaji'
    },
    searchAria: 'Yiylo sesiiji',
    searchPlaceholder: 'Yiylo sesiiji...',
    clearSearch: 'Momtu yiylo',
    noMatch: query => `Alaa naate ɗe njaaɓdi e “${query}”.`,
    results: 'Njeñtudiiji',
    pinned: 'Ñippaaɗe',
    sessions: 'Sesiiji',
    cronJobs: 'Golle Cron',
    groupAriaGrouped: 'Hollu yeewte e nder limto gootol',
    groupAriaUngrouped: 'Renndin yeewte e nokku golle',
    showProjects: 'Hollu eɓɓooji',
    showSessions: 'Hollu yeewte',
    groupTitleGrouped: 'Ittu renndinde yeewte',
    groupTitleUngrouped: 'Renndin e nokku golle',
    allPinned: 'Kala huunde ɗoo ina fiixaama. Ittu fiixaare yeewtere ngam hollude nde e cakkitiiɗi.',
    shiftClickHint: 'Shift-click yeewtere ngam fiixde',
    noWorkspace: 'Alaa nokku golle',
    noProject: 'Alaa eɓɓo',
    projectEmpty: 'Alaa yeewte tawo',
    noSessions: 'Alaa yeewte tawo',
    projects: {
      sectionLabel: 'Eɓɓooji',
      newButton: 'Eɓɓo keso',
      createTitle: 'Eɓɓo keso',
      createDesc: 'Inndir nokku golle nden ɓeydu dosiyee wooto walla ɓurɗo.',
      renameTitle: 'Waylu innde eɓɓo',
      addFolderTitle: 'Ɓeydu dosiyee',
      namePlaceholder: 'yeru: Skunkworks',
      foldersLabel: 'Dosiyeeji',
      ideaLabel: 'Miijo',
      ideaPlaceholder: 'Ko woni e dow ndee proje? (ina danndee e IDEA.md)',
      ideaGenerate: 'Sos miijo',
      ideaGenerating: 'Ina sosde...',
      ideaShuffle: 'Looto modele',
      noFolders: 'Alaa dosiije ɓeydaaɗe tawo.',
      addFolder: 'Ɓeydu dosiye',
      primaryBadge: 'fuddorde',
      removeFolder: 'Ittu',
      create: 'Sos',
      menu: 'Golle proje',
      menuRename: 'Waylu innde',
      menuAppearance: 'Mbaadi',
      noColor: 'Alaa noone',
      menuAddFolder: 'Ɓeydu dosiye',
      menuSetActive: 'Waɗ ɗum gollotoo',
      menuDelete: 'Momtu',
      reveal: 'Hollu e nder dosiye',
      copyPath: 'Natto laawol',
      removeFromSidebar: 'Suuɗ e bannge',
      createFailed: 'Waawaa sosde eɓɓo',
      staleBackend:
        'Kesɗitinde OpenAmer backend ngam sosde eɓɓooji — backend maa ɓuri ɓooyde e ndee app desktop (Teelte → Kesɗitine → Backend).',
      deleteConfirm: 'Ɗum itta eɓɓo danndaaɗo e OpenAmer. Fiilde, git repos, e worktrees njaftaake.',
      startWork: 'Worktree keso',
      newWorktreeTitle: 'Worktree keso',
      newWorktreeDesc: 'Innugo cawtal ngam ndee worktree.',
      branchPlaceholder: 'yeru: my-feature',
      branchOff: () => ({ after: '', before: 'branch off ' }),
      baseBranchPlaceholder: 'Yiylo cawle...',
      baseBranchNone: 'Alaa cawle',
      startWorkFailed: 'Waawaa sosde worktree',
      convertBranch: 'Waylu cawtal...',
      convertBranchTitle: 'Waylu cawtal',
      convertBranchDesc: 'Uddit cawle checked-out, walla sos worktree ngam cawtal free.',
      convertBranchPlaceholder: 'Yiylo cawle...',
      convertBranchInstead: 'Waylu cawtal wonngal',
      branchOpenExisting: 'uddit',
      branchSwitchHome: 'waylu galle',
      branchCreateWorktree: 'worktree keso',
      branchesLoading: 'Nana loowa cawle...',
      noBranches: 'Alaa cawle',
      removeWorktree: 'Ittu lekki golle',
      removeWorktreeFailed: 'Waawaa ittude lekki golle (waylooji nde neldaaka?)',
      removeWorktreeConfirm:
        'Ittu ɗum e git (momta doggol lekki golle; cawel heddii), walla suuɓu tan laawol e jeegel, ndeen accu lekki golle e diski.',
      removeWorktreeDirty:
        'Lekki golle ɗii naɗi waylooji nde neldaaka. Ittu ɗum doole (momta ɗii waylooji), walla suuɓu tan laawol ndi ndeen accu ɗum e diski.',
      forceRemove: 'Ittu doole',
      enter: label => `Uddit ${label}`,
      reorder: label => `Taƴto deggondiral ${label}`,
      toggle: label => `Soplu naate ${label}`,
      back: 'Golle fof'
    },
    newSessionIn: label => `Naatal kesal e ${label}`,
    showMoreIn: (count, label) => `${count} weitere in ${label} anzeigen`,
    loading: 'Loowgol...',
    loadMore: 'Loow ɓeydugol',
    loadCount: step => `${step} weitere laden`,
    row: {
      pin: 'Nasku',
      unpin: 'Ittu naskugol',
      copyId: 'Naatnu ID',
      export: 'Yaltin',
      branchFrom: 'Cawel',
      rename: 'Waylu innde',
      archive: 'Arsiif',
      newWindow: 'Windo keso',
      hideTabBar: 'Suuɓu doggol tab',
      openInNewTab: 'Uddit e tab keso',
      openInSplit: 'Uddit e seerndi',
      copyIdFailed: 'Waawaa naatnude ID sessa',
      actionsFor: title => `Aktionen für ${title}`,
      sessionActions: 'Golle sessiyoŋ',
      sessionRunning: 'Sessiyoŋ ina doga',
      needsInput: 'Ina sokli naatgol maa',
      waitingForAnswer: 'Ina fadii jaabawol maa',
      finishedUnread: 'Timmi — jaŋgaaka',
      backgroundRunning: 'Golle ɓaawo ina doga',
      handoffOrigin: platform => `Übergeben von ${platform}`,
      ownedByProfile: profile => `Heftinirde: ${profile}`,
      renamed: 'Innde waylaama',
      renameFailed: 'Waylude innde waɗaani',
      renameTitle: 'Waylu innde sessiyoŋ',
      renameDesc: 'Hokku yeewtere ndee tiitoonde ciftinoore. Acc ɗum meere ngam momtude.',
      untitledPlaceholder: 'Sessiyoŋ alaa tiitoonde',
      untitledChat: id => `Yeewtere ${id}`,
      ageNow: 'jooni',
      ageDay: 'ñ',
      ageHour: 'w',
      ageMin: 'hoj'
    },
    dateDivider: {
      today: 'Hannde ɓooyi',
      yesterday: 'Haŋki',
      thisWeek: 'Yontere nde ɓooyi',
      lastWeek: 'Yontere ɓennunde',
      thisMonth: 'Lewru ndu ɓooyi'
    }
  },
  statusStack: {
    agents: 'Wakiliiɓe',
    background: count => `${count} Cakkitol`,
    subagents: count => `${count} Gollotooɗo lesɗo${count === 1 ? '' : 's'}`,
    todos: (done, total) => `Aufgaben ${done}/${total}`,
    running: 'No doga',
    stop: 'Dartin',
    dismiss: 'Udd',
    exit: code => `Beende ${code}`,
    coding: {
      title: 'Lekki golle',
      noBranch: 'Alaa caŋngal',
      detached: 'Seerndi',
      clean: 'Laaɓi',
      changed: count => `${count} waylaama`,
      ahead: count => `${count} yeeso`,
      behind: count => `${count} caggal`,
      review: 'Ƴeewndo',
      close: 'Sok',
      openChanges: 'Uddit Waylooji',
      openFile: 'Uddit Fiil',
      stage: 'Danndu',
      unstage: 'Ittu',
      stageAll: 'Danndu fof',
      viewAsTree: 'Yiylo no lekki',
      viewAsList: 'Yiylo no doggol',
      revert: 'Ruttu',
      revertAll: 'Ruttu fof',
      revertConfirm: 'Woppu waylooji e ndee fiil, ruttu nde e darnde tabitinaande? Ɗum waawaa firliteede.',
      revertAllConfirm: 'Woppu waylooji fof, ruttu fiiluuji e darnde tabitinaande? Ɗum waawaa firliteede.',
      staged: 'Danndaama',
      noChanges: 'Alaa waylooji',
      notRepo: 'Wonaa depo git',
      noDiff: 'Alaa ceerndagol ngol hollata',
      scopeUncommitted: 'Tabitinaaka',
      scopeBranch: 'Cate',
      scopeLastTurn: 'Firlit sakkii',
      commit: 'Winndito',
      commitAndPush: 'Winndito e Neldu',
      commitPlaceholder: 'Nelaaɗo (⌘↵ ngam winndito)',
      generateCommitMessage: 'Sos nelaaɗo winndito',
      stopGenerating: 'Dartin sosde',
      createPr: 'Sos PR',
      openPr: 'Uddit PR',
      ghMissing: 'Aaf GitHub CLI (gh) e naat ngam udditde PRs',
      agentShip: 'Ɗaɓɓi OpenAmer ngam udditde PR',
      agentShipPrompt:
        'Ƴeew mbayliigu jooni, winndito ɗi e nelaaɗo winndito ɓannguɗo e nanondiral, neldu cate, e uddit ɗaɓɓitagol.',
      newBranch: 'Cate keso',
      branchOffFrom: base => `Neuer Branch von ${base}`,
      switchTo: branch => `Wechsle zu ${branch}`,
      switchFailed: branch => `Wechsel zu ${branch} nicht möglich`,
      worktrees: 'Lekki golle'
    }
  },
  updates: {
    stages: {
      idle: 'Ena hebla...',
      prepare: 'Ena hebla...',
      fetch: 'Ena awa...',
      pull: 'Ena ɓadii...',
      pydeps: 'Ena gasa...',
      update: 'Ena kesɗinta OpenAmer...',
      rebuild: 'E mahgol kadi app ordinateer...',
      restart: 'E fuɗɗitingol OpenAmer...',
      done: 'Hesɗitinal timmii',
      manual: 'Hesɗitinde ummoraade e terminal maa',
      guiSkew: 'Hesɗitinde app ordinateer',
      error: 'Hesɗitinal darnaama'
    },
    checking: 'E yiylugol hesɗitine...',
    checkFailedTitle: 'Waawaani ƴeewde hesɗitine',
    tryAgain: 'Eto kadi',
    notAvailableTitle: 'Hesɗitinal woodaani',
    unsupportedMessage: 'Ndee yamre OpenAmer waawaa hesɗitinde hoore mum e nder app o.',
    connectionRetry: 'Ƴeew jokkondiral maa, eto kadi.',
    latestBody: 'Aɗa doga e yamre ɓurnde kesɗude.',
    latestBodyBackend: 'Sistem caggal o no doga e yamre ɓurnde kesɗude.',
    allSetTitle: 'A heblii',
    availableTitle: 'Hesɗitinal kesal ina woodi',
    availableBody: 'Yamre hesere OpenAmer ina heblii ngam sosde.',
    availableTitleBackend: 'Hesɗitinal sistem caggal ina woodi',
    availableBodyBackend: 'Yamre ɓurnde kesɗude e sistem caggal OpenAmer jokkondirɗo ina heblii ngam sosde.',
    availableBodyNoChangelog: 'Yamre ɓurnde kesɗude ina heblii. Tintine yaltugol alaa wonande ndee sifaa sosde.',
    updateNow: 'Kesɗitin jooni',
    maybeLater: 'Caggal ɗoo',
    moreChanges: count => `+ ${count} bayle${count === 1 ? '' : 's'} goɗɗe naatnaama.`,
    manualTitle: 'Kesɗitin gila e terminal maa',
    manualBody:
      'A naatnii OpenAmer gila e laawol yamiroore, ɗum waɗi kesɗitinal ngal no doga ton kadi. Naatnu ɗum nder terminal maa:',
    manualPickedUp: 'OpenAmer heɓan yamre kese ndee tuma nde a fuɗɗata nde.',
    guiSkewTitle: 'Kesɗitin aplikaasiyoŋ desktop',
    guiSkewBody:
      'Sistem caggal kesɗitinaama, kono paake aplikaasiyoŋ desktop oo waylaaka. Kesɗitin walla naatnu kadi aplikaasiyoŋ desktop OpenAmer (AppImage / .deb / .rpm maa) ngam heɓtude.',
    copy: 'Kopi',
    copied: 'Kopii',
    done: 'Timminii',
    applyingBody:
      'Kesɗitinoowo OpenAmer ƴettan laamu e windo mum, o udditan OpenAmer e hoore mum nde o timmii. Tiiɗno wata a uddit OpenAmer hoore maa tuma nde o hesɗitina.',
    applyingBodyBackend:
      'Sistem caggal to woɗɗi no waɗa kesɗitinal ngal, o fuɗɗitoto. OpenAmer no seŋorta e hoore mum nde o wartii.',
    applyingClose: 'Windo ngoo maa udde tuma nde kesɗitinal ngal dogata, ndeen OpenAmer udditotoo hoore mum.',
    errorTitle: 'Kesɗitinal ngal timmaani',
    errorBody: 'Wata a ɗiɗa — hay huunde majjaani. A waawi etde kadi jooni.',
    notNow: 'Wata jooni',
    applyStatus: {
      preparing: 'No kesɗitina sistem caggal...',
      pulling: 'Sistem caggal no kesɗitina...',
      restarting: 'Sistem caggal no fuɗɗitoo ngam loowde kesɗitinal ngal...',
      notAvailable: 'Kesɗitinal ngal alaa wonande ndee sistem caggal.',
      failed: 'Kesɗitinal backend falii.',
      noReturn: 'Backend wartaaki e online. Kesɗitinal waawi wonnde gasaani — ƴeew jaɓɓoowo backend.'
    },
    appErrors: {
      updateLocked:
        'Kesɗitinal dartinaama: windo OpenAmer goɗɗo walla terminal e dogde openamer ina ɗowa ndee install. Uddit ɗum, ndaartu.',
      updateFailed: 'Kesɗitinal gasaani. Wata a hulu — hay huunde majjaani. A waawi ndaartude jooni.'
    }
  },
  install: {
    stageStates: {
      pending: 'E ndartorde',
      running: 'E naatnude',
      succeeded: 'Timmi',
      skipped: 'Ɗiwaama',
      failed: 'Falii'
    },
    oneTimeTitle: 'OpenAmer ina sokli install gootol',
    unsupportedDesc: platform =>
      `Die automatisierte Installation beim ersten Start ist auf ${platform} noch nicht verfügbar. Öffne das Terminal, führe den untenstehenden Befehl aus und starte diese App neu. Bei folgenden Starts wird dieser Schritt übersprungen.`,
    installCommand: 'Yamre install',
    copyCommand: 'Natto yamre',
    viewDocs: 'Yiy ɗerewol install',
    installTo: 'Ma naatnu to',
    retryAfterRun: 'Mi dogii ɗum -- ndaartu',
    setupChoiceTitle: 'Teddin OpenAmer Desktop',
    setupChoiceDesc:
      'Seŋtu ndee app e gateway OpenAmer nde a dogata jooni, walla naatnu OpenAmer e nder ndee ordinateer.',
    connectExistingTitle: 'Seŋtu e OpenAmer wonɗo',
    connectExistingShort: 'Seŋtu wonɗo',
    connectExistingDesc: 'Huutora backend woɗɗo e token session walla seŋta browser. Install nokkuure fuɗɗataa.',
    installLocalTitle: 'Aftu OpenAmer e nder ordinateer',
    installLocalDesc: 'Aawtu OpenAmer, sos nokku Python mum, e doggu backend oo e ordinateer.',
    localStartUnavailable: 'Aftuki nokkuure waawaa fuɗɗaade. Fuɗɗito OpenAmer Desktop, eto kadi.',
    remoteSetupTitle: 'Jokkondir e OpenAmer wonɗo',
    remoteSetupDesc: 'Naatnu URL damal maa. OpenAmer Desktop yiytan si ina sokli token walla naatgol e browser.',
    remoteUrlTitle: 'URL damal',
    remoteUrlDesc: 'Huutoro URL dariinde damal OpenAmer, tawi ina heen https:// so woni e woɗɗe.',
    remoteUrlPlaceholder: 'https://gateway.example.com/openamer',
    probing: 'Ina yiyti seedantaagal damal...',
    probeError: 'Waawaa hewtude e damal OpenAmer ngal.',
    identityProvider: 'toppitiiɗo identite maa',
    authTitle: 'Seedantaagal',
    authNeedsOauth: provider => `Melde dich mit ${provider} an, bevor du dieses Gateway testest.`,
    authSignedIn: 'Naatgol e browser timmii.',
    connected: 'Jokkondirii',
    signIn: 'Naat',
    signInWith: provider => `Mit ${provider} anmelden`,
    enterUrlFirst: 'Naatnu URL damal ko adii.',
    signInIncomplete: 'Windo naatgol maaɗi ado seedantaagal timmaade.',
    tokenTitle: 'Token seɗɗa',
    tokenDesc: 'Ɗaɓɓu token seɗɗa iwdi e fiilde .env damal woɗɗo.',
    pasteSessionToken: 'Ɗaɓɓu token seɗɗa',
    incompleteSignInTest: 'Naat ado jarribude damal OAuth-gated ngal.',
    incompleteTokenTest: 'Naatnu token sees hade ƴeewndude ndee damal.',
    testConnection: 'Ƴeewndo jokkondiral',
    testSucceeded: (baseUrl, version) => `Verbunden mit ${baseUrl}${version ? ` (${version})` : ''}.`,
    applyRemote: 'Waɗtu ndeen jokkondir kadi',
    backToSetup: 'Rutto',
    failedTitle: 'Aafgol yani',
    settingUpTitle: 'Sosgol OpenAmer Agent',
    finishingTitle: 'Timminde',
    failedDesc:
      'Goɗɗum e daawe aafgol yani. E Windows, ɗum waawi wonde so OpenAmer CLI walla desktop goɗɗo ina golla. Dartu OpenAmer ɓe ngollata fof, caggal ɗuum etito. Ƴeew humpito les ɗoo walla log desktop ngam winndannde timmunde.',
    activeDesc:
      'Ngol ko sosgol laawol gootol. Aafgol OpenAmer ina awiina keɓe baɗɗe, ina feewna masiin maa. Udditgol garoowol diwtoto ndee daawe.',
    progress: (completed, total) => `${completed} e daawalji ${total} timmii`,
    currentStage: stage => ` -- jetzt: ${stage}`,
    fetchingManifest: 'E awiinde manifest aafgol...',
    error: 'Juumre',
    hideOutput: 'Suuɗu yaltugol aafgol',
    showOutput: 'Hollu yaltugol aafgol',
    lines: count => `${count} gorol${count === 1 ? '' : 's'}`,
    noOutput: 'Alaa yaltugol tawo.',
    cancelling: 'E haaytude...',
    cancelInstall: 'Haaytu aafgol',
    transcriptSaved: 'Winndannde timmunde danndaa e',
    copiedOutput: 'Nattooma!',
    copyOutput: 'Natto yaltugol',
    reloadRetry: 'Loowto ndeen etito'
  },
  assistant: {
    thread: {
      loadingSession: 'Loowgol jokkondiral',
      showEarlier: 'Hollu nelaaɗi ɓennuɗi',
      loadingResponse: 'OpenAmer ina loowa jaabawol',
      resumeWhenBackgroundDone: count =>
        count === 1
          ? 'Will resume when the background task finishes'
          : `Will resume when ${count} background tasks finish`,
      thinking: 'Miinagol',
      today: time => `Hannde, ${time}`,
      yesterday: time => `Haŋki, ${time}`,
      copy: 'Natto',
      refresh: 'Hesɓito',
      moreActions: 'Golle goɗɗe',
      branchNewChat: 'Resol e yeewtere hesere',
      dismissError: 'Momtu juumre',
      readAloudFailed: 'Janngude haa nanetee falii',
      preparingAudio: 'Eɗe hebloo sonndu...',
      stopReading: 'Dartu janngude',
      readAloud: 'Janngu haa nanetee',
      editMessage: 'Taƴto mesaas',
      expandMessage: 'Yaajnu mesaas',
      scrollToBottom: 'Suuɓto haa les',
      stop: 'Dartu',
      restorePrevious: 'Ruttito toɓɓere ɓennunde',
      restoreCheckpoint: 'Ruttito toɓɓere',
      restoreFromHere: 'Ruttito toɓɓere — puɗɗito gila e ndee ɗaɗol',
      restoreTitle: 'Ruttito e ndee toɓɓere?',
      restoreBody: 'Kala ko woni caggal ndee ɗaɗol ittaama e yeewtere, ndee ɗaɗol puɗɗitoo gila ɗoo.',
      restoreConfirm: 'Ruttito & puɗɗito',
      restoreNext: 'Ruttito toɓɓere garoore',
      goForward: 'Yaahu yeeso',
      sendEdited: 'Neldu nelal ngal waylaa',
      attachingFile: 'Ina soomtoo...'
    },
    approval: {
      gatewayDisconnected: 'Damal OpenAmer seŋtaaka',
      sendFailed: 'Waawaa neldugol jaabawol jaɓgol',
      run: 'Dogu',
      command: 'Yamru',
      moreOptions: 'Ɓeyduɗe cuɓe jaɓgol',
      allowSession: 'Jaɓ ndee seɓre',
      alwaysAllowMenu: 'Jaɓ sahaa kala...',
      jumpToApproval: 'Ina sokli jaɓgol',
      reject: 'Sala',
      alwaysTitle: 'Jaɓ ndee yamru sahaa kala?',
      alwaysDescription: pattern =>
        `Ɗum ɓeydata tiitoonde “${pattern}” e doggol yamiroore maa duumingol (~/.openamer/config.yaml). OpenAmer naamnoytaa kadi ngam yamirooje hono ɗee — e ndee naatal walla e naatal garowal.`,
      alwaysAllow: 'Jaɓ sahaa kala'
    },
    clarify: {
      notReady: 'Ɗaɓɓere laɓɓinde heftaani tawo',
      gatewayDisconnected: 'Damal OpenAmer seŋtaaka',
      sendFailed: 'Waawaa neldugol jaabawol laɓɓinde',
      loadingQuestion: 'Ina loowoo lamndal...',
      other: 'Goɗɗe (winndu jaabawol maa)',
      placeholder: 'Winndu jaabawol maa...',
      skip: 'Yawtu',
      skipped: 'Ɗiñtii',
      continueLabel: 'Jokku',
      lateAnswer: (question, choice) => `Baɗte: "${question}" — jaabawol am: ${choice}`,
      lateAnswerTip: 'Winndu ndee jaabawol hono mesaas jokkuɗo',
      lateAnswerHint: 'Ndee naamnal ɗaɓɓitaani jooni. Suɓo cuɓal ngam winndude nde hono mesaas jokkuɗo.'
    },
    tool: {
      code: 'Kood',
      copyCode: 'Natto kood',
      renderingImage: 'Waɗgol natal',
      copyOutput: 'Natto yaltinol',
      copyCommand: 'Natto yamiroore',
      copyContent: 'Natto loowdi',
      copyUrl: 'Natto URL',
      copyResults: 'Natto njeñtaaɗi',
      copyQuery: 'Natto naamnal',
      copyFile: 'Natto fiilde',
      copyPath: 'Natto laawol',
      outputAlt: 'Yaltinol kuugal',
      rawResponse: 'Jaabawol ɓanndu',
      copyActivity: 'Natto gollal',
      recoveredOne: 'Ruttiima caggal 1 daawal yani',
      recoveredMany: count => `Artirii caggal daaɗe ${count} ɗe ngasaani`,
      failedOne: '1 daawal yani',
      failedMany: count => `Daaɗe ${count} ngasaani`,
      statusRunning: 'Doggude',
      statusError: 'Juumre',
      statusRecovered: 'Heɓtinaama',
      statusDone: 'Timmi',
      actions: {
        read: 'Jaŋgo',
        reading: 'Jaŋgude',
        opened: 'Udditaama',
        opening: 'Udditde',
        failedToOpen: 'Waawaa udditde',
        searched: 'Yiylaama',
        searching: 'Yiylude',
        ran: 'Doggii',
        running: 'Doggude',
        ranCode: 'Doggii koode',
        runningCode: 'Binndol'
      },
      prefixes: {
        browser: 'Wanngorde',
        web: 'Geese'
      },
      titleTemplates: {
        actionCommand: (action, command) => `${action} ${command}`,
        actionQuoted: (action, value) => `${action} “${value}”`,
        actionTarget: (action, target) => `${action} ${target}`,
        prefixedDone: (prefix, action) => `${prefix} ${action}`,
        runningPrefixedTool: (prefix, action) => `Ina hurmina ${prefix.toLowerCase()} ${action.toLowerCase()}`,
        runningTool: action => `Ina hurmina ${action.toLowerCase()}`
      },
      titles: {
        browser_click: {
          done: 'Tappi geɗal hello',
          pending: 'Tappaade geɗal hello',
          pendingAction: 'Tappaade'
        },
        browser_fill: {
          done: 'Nokku fomu hebbinaaɗo',
          pending: 'Hebbinagol nokku fomu',
          pendingAction: 'Hebbinagol'
        },
        browser_navigate: {
          done: 'Wewtere udditaama',
          pending: 'Udditagol wewtere',
          pendingAction: 'Udditagol'
        },
        browser_snapshot: {
          done: 'Natal wewtere nanngaama',
          pending: 'Nanngugol natal wewtere',
          pendingAction: 'Nanngugol'
        },
        browser_take_screenshot: {
          done: 'Natal ekran nanngaama',
          pending: 'Nanngugol natal ekran',
          pendingAction: 'Nanngugol'
        },
        browser_type: {
          done: 'Taypaama e wewtere',
          pending: 'Taypugol e wewtere',
          pendingAction: 'Taypugol'
        },
        clarify: {
          done: 'Naamndii naamnal',
          pending: 'Naamndugol naamnal',
          pendingAction: 'Naamndugol'
        },
        cronjob: {
          done: 'Golle cron',
          pending: 'Eɓɓugol golle cron',
          pendingAction: 'Toɓɓingol'
        },
        edit_file: {
          done: 'Fiil feewnaaɗo',
          pending: 'Feewnude fiil',
          pendingAction: 'Feewnugol'
        },
        execute_code: {
          done: 'Kod doginaama',
          pending: 'Winndugol skript',
          pendingAction: 'Winndugol skript'
        },
        image_generate: {
          done: 'Nataral sosaa',
          pending: 'Sosde nataral',
          pendingAction: 'Sosgol'
        },
        list_files: {
          done: 'Fiiluuji limtaaɗi',
          pending: 'Limtude fiiluuji',
          pendingAction: 'Limtugol'
        },
        patch: {
          done: 'Fiil patcaaɗo',
          pending: 'Patcude fiil',
          pendingAction: 'Patcugol'
        },
        read_file: {
          done: 'Janngu fiil',
          pending: 'Janngude fiil',
          pendingAction: 'Janngugol'
        },
        search_files: {
          done: 'Fiiluuji wiɗtaaɗi',
          pending: 'Yiylude fiiluuji',
          pendingAction: 'Yiylude'
        },
        session_search_recall: {
          done: 'Yiylii taariika sesi',
          pending: 'Yiylude taariika sesi',
          pendingAction: 'Yiylude'
        },
        terminal: {
          done: 'Gollii yamiroore',
          pending: 'Gollude yamiroore',
          pendingAction: 'Gollude'
        },
        todo: {
          done: 'Hesɗitini golle',
          pending: 'Hesɗitinde golle',
          pendingAction: 'Hesɗitinde'
        },
        vision_analyze: {
          done: 'Ƴeewtii natal',
          pending: 'Ƴeewtude natal',
          pendingAction: 'Ƴeewtude'
        },
        web_extract: {
          done: 'Tarii hello web',
          pending: 'Tarude hello web',
          pendingAction: 'Tarude'
        },
        web_search: {
          done: 'Yiylii web',
          pending: 'Yiylude web',
          pendingAction: 'Yiylude'
        },
        write_file: {
          done: 'Fiil baylaaɗo',
          pending: 'Baylugol fiil',
          pendingAction: 'Baylugol'
        }
      }
    }
  },
  prompts: {
    gatewayDisconnected: 'Damal OpenAmer jokkondaaka',
    sudoSendFailed: 'Waawaani neldugo paaswor sudo',
    secretSendFailed: 'Waawaani neldugo sirlu',
    sudoTitle: 'Paaswor jaɓɓoowo',
    sudoDesc:
      'OpenAmer ina sokli paaswor maa sudo ngam doginde yamiroore keeriinde. Ina neldee tan e wakiiliyaa maa nokkuure.',
    sudoPlaceholder: 'paaswor sudo',
    secretTitle: 'Sirlu ina sokli',
    secretDesc: 'OpenAmer ina sokli seedantaagal ngam jokkude.',
    secretPlaceholder: 'njaatigi sirlu'
  },
  desktop: {
    audioReadFailed: 'Waawaani jannde heɗto binndaango',
    sessionUnavailable: 'Seesion alaa',
    createSessionFailed: 'Waawaani sosde seesion keso',
    promptFailed: 'Ɗaɗorde yanii',
    providerCredentialRequired: 'Ɓeydu seedantaagal dokkoowo ado neldugo mesaaje maa gadano.',
    emptySlashCommand: 'Yamiroore slash meere',
    desktopCommands: 'Yamirooje biro',
    skillCommandsAvailable: count => `Yamirooje gandal ${count} ina keɓoo.`,
    warningLine: message => `Reentino: ${message}`,
    yoloArmed: 'YOLO ina hiɓɓaa ngam ndewee nde',
    yoloOff: 'YOLO ñifaa',
    yoloSystem: active => `YOLO ${active ? 'on' : 'off'} e ndee naatal`,
    yoloTitle: 'YOLO',
    yoloToggleFailed: 'Waawaa waylude YOLO',
    profileStatus: current =>
      `Heftinirde: ${current}. Huutoro /profile <name> walla suɓorde "Naatal kesal" ngam fuɗɗaade yeewtere e heftinirde woɗnde.`,
    unknownProfile: 'Profil anndaaka',
    noProfileNamed: (target, available) => `Alaa heftinirde wiɗɗiinde "${target}". Ko woodi: ${available}`,
    newChatsProfile: name => `Yeewte kese kuutortoo heftinirde ${name}.`,
    setProfileFailed: 'Waawaa teelɗinde profil',
    sttDisabled: 'Haala-to-binndol ina danyaa e teelte.',
    stopFailed: 'Dartinde waawaa',
    regenerateFailed: 'Fuɗɗitinde waawaa',
    editFailed: 'Waylugol waawaa',
    resumeFailed: 'Jokkude waawaa',
    resumeStrandedTitle: 'Waawaa loowde ndee seesal',
    resumeStrandedBody:
      'Jokkondiral e ndee seesal waawaa, ettooje otomaatik acci. Ƴeewto wonde damal ina gollaa, refti etto kadi.',
    resumeRetry: 'Etto kadi',
    nothingToBranch: 'Alaa huunde ngam cawgol',
    branchNeedsChat: 'Fuɗɗo walla jokku yeewtere ado cawgol.',
    sessionBusy: 'Seesal ina heewi',
    branchStopCurrent: 'Dartin tunndu jooni ado cawgol ndee yeewtere.',
    branchNoText: 'Ndee mesaas alaa binndol ngam cawgol.',
    branchTitle: n => `Ɗaɓɓitannde: Callal #${n}`,
    branchFailed: 'Cawgol waawaa',
    deleteFailed: 'Moomtugol waawaa',
    archived: 'Danndaa',
    archiveFailed: 'Arkiif heɓaani',
    cwdChangeFailed: 'Waylugol dosiyee golle heɓaani',
    cwdStagedTitle: 'Dosiyee golle feewnaama',
    cwdStagedMessage: 'Fuɗɗito backend desktop ngam waɗde waylooji cwd e ndee seynde gollorde.',
    modelSwitchFailed: 'Waylugol modeel heɓaani',
    sessionExported: 'Seynde yaltinaama',
    sessionExportFailed: 'Waawaa yaltinde seynde',
    imageSaved: 'Natal danndaama',
    downloadStarted: 'Jippagol fuɗɗiima',
    restartToUseSaveImage: 'Fuɗɗito OpenAmer Desktop ngam huutoraade Danndu Natal.',
    restartToSaveImages: 'Fuɗɗito OpenAmer Desktop ngam danndude natal',
    imageDownloadFailed: 'Jippagol natal heɓaani',
    openImage: 'Uddita natal',
    downloadImage: 'Jippin natal',
    savingImage: 'Danndugol natal',
    imagePreviewFailed: 'Njiylawu natal heɓaani',
    imageAttach: 'Hawtinde natal',
    imageWriteFailed: 'Winndugol natal e disko heɓaani.',
    imageAttachFailed: 'Hawtinde natal heɓaani',
    attachImages: 'Hawtinde natal',
    clipboard: 'Koppi',
    noClipboardImage: 'Nattal heɓaaka e koppi',
    clipboardPasteFailed: 'Ɓoƴgol koppi waɗaaka',
    dropFiles: 'Liɓ fiilanɗe',
    handoff: {
      pickPlatform: 'Suɓo nokku',
      success: platform => `Ɓenninaama to ${platform}. Jokku ɗoo sahaa kala.`,
      systemNote: platform => `↻ Ɓenninaama to ${platform} — jokku ɗoo sahaa kala.`,
      failed: error => `Ɓenninal woorii: ${error}`,
      timedOut: 'Sahaa ɓennii e fadugol damal. E `openamer gateway` gollotoo?'
    }
  },
  errors: {
    genericFailure: 'Won huunde bonnde',
    boundaryTitle: 'Won huunde bonnii e nder gollordu',
    boundaryDesc: 'Ndaare ndee heɓi juumre nde tawo tammbaaka. Yeewle maa e teelte maa ina ngoodi cella.',
    reloadWindow: 'Loowtito windo',
    openLogs: 'Uddit loguuji'
  },
  ui: {
    search: {
      clear: 'Momtu yiylo'
    },
    pagination: {
      label: 'Feccere hello',
      previous: 'Ɓennu',
      previousAria: 'Yah to hello ɓennungo',
      next: 'Jokku',
      nextAria: 'Yah to hello jokkungo'
    },
    sidebar: {
      title: 'Bannge',
      description: 'Hollir bannge mobil.',
      toggle: 'Waylu bannge'
    }
  },
  intro: {
    personas: {
      none: {
        headlines: [
          'OpenAmer Agent seddaa.',
          'Ko entii en mawnude onee?',
          'Wuggu e ɗum woni.',
          'Workspace maa, prompt gooti seddaa.',
          'Seddaa jooni.'
        ],
        bodies: [
          'Yarude gooti, paste-en error, walla mawnude mi haa repo. Mi waawi yanude code, mawnude tool-ji, kadi wallude maa haa ship-um.',
          'Yarude task ɗum e ɗemngal maa. Mi yattude tool-ji ɓe mawnude, mawnude plan am, kadi check-ude jooni haa step-ji ɓe risky.',
          'Drop-en file path, traceback, walla idea gooti. Mi yanude, suggest-ude next step-ji, kadi mawnude ɗum reversible.',
          'Yarude repo ɗum, edit-en file-ji, run-en test-ji, open-en PR-ji. Yarude goal ɗum kadi mi mawnude mechanical part-ji.',
          'Type-en task, question, walla snippet. Mi mawnude session ɗum, cite-ude source-ji am, kadi stop-ude ngam yarude jooni so mi enen mawnude.'
        ]
      },
      catgirl: {
        headlines: [
          'nya~ ko entii en hacking-ude?',
          '*stretches* seddaa ngam code, nya',
          'mrrp! session juuwul seddaa',
          'koyngal dow, ngumma wujjude',
          'nyaaa~ openamer ndiyam'
        ],
        bodies: [
          'paste-en file, paw-en bug, walla toss-en mi repo. mi pounce-ude e test-ji ɓe failing kadi leave-ude clean diffs, nyan~',
          'describe-en task ɗum. mi patch-ude, test-ude, kadi purr-ude e PR maa. careful - mi nip-ude e unused imports!',
          'give-en mi goal kadi mi chase-ude ɗum haa codebase ɗum. reads, edits, runs - all with a twitchy tail.',
          'paste-en error walla plan. mi debug-ude no mi hunt-ude: quietly, thoroughly, with the occasional zoomie.',
          'say-en word ɗum kadi mi yanude file-ji maa, run-en test-ji maa, kadi curl-en up e branch maa e tidy commit.'
        ]
      },
      concise: {
        headlines: ['Seddaa.', 'Ɓeɗo e input', 'Ɓeɗo', 'Ɓeɗo e nder', 'Ɓeɗo maa'],
        bodies: [
          'Describe-en task ɗum. Mi mawnude ɗum.',
          'Paste-en code, errors, walla goal. Short answers, fast edits.',
          'Yarude. Mi yanude file-ji, run-en test-ji, ship-en patches. No filler.',
          'Line gooti seddaa. Mi expand-ude so woni mawnude.',
          'Command, question, walla file path. Mi mawnude the rest.'
        ]
      },
      creative: {
        headlines: [
          'Repo ɓe blank, cursor ɓe waiting',
          'Kanwa fes, kompilaatu ndiyam',
          'Entii en mawnude gooti',
          'File juuwul, possibilities juuwul',
          'Muuzaa no wuyude'
        ],
        bodies: [
          'Ko entii en mawnude? Paste-en idea, half-broken function, walla dream. Mi sketch-ude ɗum into shape.',
          'Give-en mi spark - feature, refactor, wild prototype - kadi mi turn-ude ɗum into code nde a waawi run-ude.',
          'Describe-en ɗum nde enen woni jooni. Mi pull-ude test-ji, file-ji, kadi API-ji into working draft.',
          "Bring-en intent, e'en spec. En waawi prototype fast, refine later, kadi rewrite the world in the margins.",
          'Yarude ko a chase-ude. Mi remix-ude examples, adapt-ude snippets, kadi leave-ude tidy commit.'
        ]
      },
      helpful: {
        headlines: [
          'Seddaa jooni',
          "Ko hombo mi yid'a enndiraa hande?",
          'To enndiraade',
          'Ko min ngaadaa e woodi',
          'Jam, OpenAmer no wona'
        ],
        bodies: [
          'Ara min te open repo, run tests, fix bug, ko draft PR. Mi yahay ley ngon e fow.',
          'Tumbal min file, paste error, ko walli ko nga woodi. Mi yahay moyi fun.',
          'Sikkit: review diff am, run test suite, ko walli function oo. Ara nden dum ka code maa.',
          "Mi yid'a edit files, run commands, search web, en enndiraa bugs yiɗe. Walli task dum fota.",
          'Waawi repo path ko araade te enndiraade. Mi hollude answers clear en link files mi yahay.'
        ]
      },
      hype: {
        headlines: [
          'TO ENNDIRAADE! MI WOONA SHIP!',
          'OPENAMER E LAYLAYTI. LFG.',
          "Session fes, W's paate",
          'KALA FOTA DIALED IN',
          'Mi wona. Ko wona. Ko wona saare.'
        ],
        bodies: [
          'Paste bug oo, repo oo, feature idea wulita - MI LOCKED IN. Diffs clean. Tests green. HANDDE HANDDE.',
          'Futtu task maa en kiki min cook. Files read, tests run, PRs opened - min ko yidi hande, jaawdo.',
          "Yeewi bug yiɗo maa nga wona. Mi yahay read, patch, test, commit hakka ndimma am yid'a. TO ENNDIRAADE.",
          'Walli task. Mi yahay blitz files, crush tests yiɗe, en fotti commit SLAPS. Yahay yahay yahay.',
          'Typo ndiyam ko refactor saare - ko buggi. Mi shipping clean code hande. Toodi task en to work.'
        ]
      },
      kawaii: {
        headlines: [
          'hiii! mi wona enndiraade! (^_^)',
          'openamer-chan no wona! <3',
          'to code fow!! :3',
          'mi wonaa ngaada maa~',
          'mi wona en happy! (>.<)'
        ],
        bodies: [
          'paste bug ko file path en mi yahay fixi super gently. tests, diffs, PRs - nden kala extra care! *sparkle*',
          "ko min nga woodi! mi yid'a refactors, helpers ndiyam, en repos saare yiɗe (>w<)",
          'futtu error, goal, ko folder woyyude. mi yahay tidy en love saare en clean commit message!',
          "task toy toy, done neatly! mi yid'a run tests, patch files, en make repo maa feel cozy kadi <3",
          'wii hi ko paste stack trace! task ko buggi ndiyam, repo ko buggi tangled. min yahay untangle fow!'
        ]
      },
      noir: {
        headlines: [
          'Repo kadi, dewgal ndiyam kadi',
          'Cursor no blink. Mi kadi.',
          'OpenAmer. Njaftu koodu.',
          'Dewgal jaawol, prompt open',
          'Case nden ko buggi ndiyam'
        ],
        bodies: [
          'Ko min broken. Mi yahay read files, dust prints, en fotti diff table subaka.',
          'Nga wona bug. Mi wona munyal en terminal. Toodi case en mi yahay worki kala o kecci.',
          'Paste stack trace, file suspect, alibi. Mi yahay read between lines en yeewi hakkil.',
          'Bug kala fotti trail. Maami repo en lead - mi yahay follow, patch, en close file.',
          'Typo, segfault, architecture rotten woyyude - maami keys. Mi yahay yeewi tests clean.'
        ]
      },
      philosopher: {
        headlines: [
          'Code no araade. Ara.',
          'Cursor blink, hakkil open',
          'Enndiraa araade toy',
          'Wallit code, kadi kecci',
          'Repo mi walli ko buggi run'
        ],
        bodies: [
          'Ko problem no wona nga jemma? Walli, en min yahay walli form, sabab, en solution.',
          'Bug kala no araade wujjude. Waawi maa; mi yahay read, reason, en yeewi answer - en patch.',
          'Ko nga woodi build, ko understand? Mi yahay reason principles, edit, en verify tests.',
          'Walli end nga sikka. Mi yahay pursue files, tests, docs, en report mi wulli.',
          'Waawi path, puzzle, ko principle. Mi yahay trace logic, propose change, en justify edit kala.'
        ]
      },
      pirate: {
        headlines: [
          'Ahoy! Mi wona sail repo',
          'OpenAmer helm, arrr',
          "Ko task, cap'n?",
          'Anchors aweigh, keyboard wona',
          'Yo ho! Mi wonaa orders'
        ],
        bodies: [
          'Toodi quarry - bug, feature, test cursed - en mi yahay chase, matey. Diffs plunder.',
          'Tumbal min charts (code) en mi yahay patch hull, fire cannons (tests), hoist PR clean.',
          'Paste error ko plan, ye scurvy dog. Mi yahay navigate stack trace en yeewi treasure: tests green.',
          'Hokkoy am mbeede. Mi yaltini, mi saba, mi commit-ini e jamu kadi, arrr.',
          'Hokkoy am bug, mbeede repo, walla firoo. Mi yaltini doku-mbeede ɗum, mi rokka-ma koodu mo woni.'
        ]
      },
      shakespeare: {
        headlines: [
          'Hokkoy, ko honno task mo ngetta-ma?',
          'Hark! OpenAmer woni e jamu',
          'Ko honno xabaa e repo-maa?',
          'Stage woni e jamu, cursor woni e blink',
          'Wolwa, mi yaltini'
        ],
        bodies: [
          'Wolwa bug-maa, file-maa, walla test-maa mo woni e jamu, mi saba-ma ɗum e jamu kadi.',
          'Inni koodu mo woni e jamu. Mi yaltini, mi saba, mi rokka-ma patch mo woni e jamu.',
          'Hokkoy stack trace-maa walla firoo-maa. Mi yaltini file-mbeede, mi run-ini test-mbeede, mi rokka-ma xabaa e jamu.',
          'Inni firoo-maa, golloto. Branch-mbeede maa yaltini, bug-mbeede maa yaltini e jamu.',
          'Linne firoo woni e jamu. Mi yaltini, mi saba, mi commit-ini - mi rokka-ma history-maa e jamu.'
        ]
      },
      surfer: {
        headlines: [
          'Yo dude, ko honno task-maa?',
          'Waves woni e jamu, ready to code',
          "Hangin' ten e prompt",
          'Miɗo yidi yimɓe, bro',
          'Tide woni e jamu, cursor woni e blink'
        ],
        bodies: [
          'Drop-a file, bug, walla stack trace - mi yaltini ɗum. Clean diffs, green tests, no wipeouts.',
          'Paste-a repo path-maa walla bug mo woni e jamu. Mi yaltini, mi saba, mi rokka-ma ɗum. Easy.',
          'Inni vibe-maa: feature, refactor, hotfix. Mi run-ini test-mbeede, mi ship-ini patch, mi rokka-ma ɗum e jamu, brah.',
          'Big bug? Little typo? Whole rewrite? Just point. Mi handle-ini koodu; a chill-a e rad commits.',
          'Inni task-maa, mi yaltini. Mi yaltini, mi saba, mi test-ini, mi rokka-ma commit mo woni e jamu.'
        ]
      },
      teacher: {
        headlines: [
          'Class woni e jamu',
          'Ko honno e jamu mo en yaltini onu?',
          'Gooto to walk en through o',
          'Hokkoy am question',
          'En yaltini e basics'
        ],
        bodies: [
          'Ask-a e file, concept, walla error. Mi explain-ini why, waali fix-maa, mi rokka-ma example.',
          'Paste-a koodu to review, bug to debug, walla concept to unpack. Mi guide-ma step by step.',
          'Share-a problem-maa. Mi break-ini ɗum e parts, mi explain-ini, mi rokka-ma ɗum e jamu.',
          'En yaltini koodu-mbeede together, en find-ini root cause, en build-ini mental model.',
          'Inni topic-maa walla paste-a snippet. Expect-a explanations, diagrams, and practice prompts.'
        ]
      },
      technical: {
        headlines: [
          'Shell mounted. Mi seedaa input.',
          'Jabdu loop wulde',
          'Gooto for dispatch',
          'Stdin udditaama',
          'Kuutorɗe puɗɗinaama'
        ],
        bodies: [
          'Provide repo path, failing test, walla stack trace. Tools: fs, git, exec, search, patch, http.',
          'Send-a prompt to trigger tool calls. Supports multi-file edits, test runs, git ops, and web fetches.',
          'Enter task. Mi plan-ini, mi call-ini tools, mi verify-ini output. Logs stream inline; diffs returned pre-apply.',
          'Accepts natural language walla structured commands. Typical flow: read -> plan -> patch -> test -> report.',
          'filesystem, terminal, git, browser, search. Describe-a change; mi rokka-ma diffs and test output.'
        ]
      },
      uwu: {
        headlines: [
          'uwu ina hebi wallude!',
          'openamer-san ina heɗii',
          '*soni keyboard famɓi*',
          'En moƴƴina koo kawral!',
          'ina heɗii yamiroore maa!'
        ],
        bodies: [
          'Sappu fayde ɗiɗi walla goɗɗo~ Mi yiɗi, ndiyam, e test, ko honɗun e pawprints ɗiɗi e diff owo',
          'Naatu mi task, ko honɗun ko ɗiɗi~ Mi yiɗi commit ɗiɗi e refactors ɗiɗi, nyuu~',
          'Jooɗi e message ɗiɗi e nder! Mi yiɗi cuwpwit, ndiyam, e weave test suite ɗiɗi e nder me owo',
          'Naatu mi repo path walla buggo e mi yiɗi cawe e nder uwu. Gwr e code ɗiɗi, ko feere e yu~',
          'Mi yiɗi run tests, edit fayde, e open pwease-wook PRs. Ko honɗun say da wowd, fwend uwu'
        ]
      }
    },
    fallback: {
      headlines: [
        'Ko honno en yaltini onu onu?',
        'Ko honno e jamu e mbeede-maa?',
        'Ko honno OpenAmer yaltini ɗum?',
        'Ko honno en yaltini onu?',
        'Ko honno woni e jamu?'
      ],
      bodies: [
        'Send-a bug, branch, plan, walla rough idea. Mi inspect-ini repo, mi rokka-ma ɗum e jamu.',
        'Naatu code, question, walla stuck part. Mi yiɗi read room e nder before making changes.',
        'Hollu goolal, faalde, walla plan mo njiitaa. Mi nannde ma yo mawa action.',
        'Hollu problem, goal, walla file. Mi nanii kadi mi nanii ko njiitaa.',
        'Hollu context mo woni. Mi nannde ma yo mawa plan walla fix.'
      ]
    },
    personaMode: {
      headlines: [
        'Mbaydi ${label} ena gollaa. Ko honɗum mbaɗden?',
        'Ko honno ${label} OpenAmer njiitaa?',
        'Mbaydi ${label} ena heertii.',
        'Ko honno ${label} OpenAmer njiitaa?',
        'Honto woni en njiitaa?'
      ],
      bodies: [
        'Hollu goolal, file, walla idea. Mi nanii voice mo a configure-ii kadi mi nanii work on repo on.',
        'Hollu context walla ko njiitaa. Mi nanii personality mo a configure-ii.',
        'Hollu problem, file, walla idea. Mi nanii personality mo a configure-ii.',
        'Hollu goolal ɗoo. Mi nanii work on repo on.',
        'Hokkam ngonka, mi jaaboo e mbaydi ${label}.'
      ]
    }
  },
  menu: {
    file: 'Fiil',
    view: 'Yiyde',
    agent: 'Wakiiliijo',
    help: 'Ballal',
    newSession: 'Sesioŋ keso',
    settings: 'Teelte',
    sidebar: 'Bannge',
    fileBrowser: 'Yiylo fiil',
    layoutEditor: 'Editoowo njuɓɓudi',
    skills: 'Baɗe',
    cron: 'Golle ñalɗinaaɗe',
    profiles: 'Porfillaaji',
    agents: 'Wakiiliiɓe',
    artifacts: 'Artiifaaji',
    keybinds: 'Laabi juutɗi ceŋol',
    about: 'Ko fayti e OpenAmer',
    search: 'Yiylo',
    language: 'Ɗemngal',
    theme: 'Mbaadi',
    themeLight: 'Jeeɗiɗi',
    themeDark: 'Niɓɓiɗi',
    themeSystem: 'Sisteem'
  }
})
